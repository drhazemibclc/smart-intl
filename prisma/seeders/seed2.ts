// prisma/seed.ts

import { faker } from '@faker-js/faker';
import { AppointmentStatus, Gender, JOBTYPE, PaymentMethod, PaymentStatus, PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    // ─── Create Admin User ───────────────────────────────────────────
    const adminUser = await prisma.user.create({
        data: {
            id: faker.string.uuid(),
            name: 'Hazem Ali',
            email: 'admin@clinic.com',
            emailVerified: true,
            createdAt: new Date(),
            updatedAt: new Date(),
            role: Role.ADMIN,
            password: faker.internet.password()
        }
    });

    console.log('👨‍💻 Admin created:', adminUser.email);

    // ─── Create Doctors ──────────────────────────────────────────────
    const doctors = await Promise.all(
        Array.from({ length: 3 }).map(async _ => {
            const user = await prisma.user.create({
                data: {
                    id: faker.string.uuid(),
                    name: faker.person.fullName(),
                    email: faker.internet.email(),
                    emailVerified: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    role: Role.DOCTOR,
                    password: faker.internet.password()
                }
            });

            return prisma.doctor.create({
                data: {
                    id: faker.string.uuid(),
                    email: user.email,
                    name: user.name,
                    userId: user.id,
                    specialization: faker.helpers.arrayElement(['Pediatrics', 'Neonatology', 'General Practice']),
                    licenseNumber: faker.string.alphanumeric(10),
                    phone: faker.phone.number(),
                    department: faker.helpers.arrayElement(['Outpatient', 'NICU', 'Emergency']),
                    type: faker.helpers.arrayElement([JOBTYPE.FULL, JOBTYPE.PART])
                }
            });
        })
    );

    console.log(`👨‍⚕️ ${doctors.length} doctors created`);

    // ─── Create Staff ────────────────────────────────────────────────
    const staff = await Promise.all(
        Array.from({ length: 5 }).map(async () => {
            const user = await prisma.user.create({
                data: {
                    id: faker.string.uuid(),
                    name: faker.person.fullName(),
                    email: faker.internet.email(),
                    emailVerified: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    role: Role.STAFF,
                    password: faker.internet.password()
                }
            });

            return prisma.staff.create({
                data: {
                    id: faker.string.uuid(),
                    email: user.email,
                    name: user.name,
                    userId: user.id,
                    role: Role.STAFF,
                    phone: faker.phone.number(),
                    address: faker.location.streetAddress(),
                    department: faker.helpers.arrayElement(['Reception', 'Lab', 'Pharmacy'])
                }
            });
        })
    );

    console.log(`👩‍💼 ${staff.length} staff created`);

    // ─── Create Patients ─────────────────────────────────────────────
    const patients = await Promise.all(
        Array.from({ length: 10 }).map(async () => {
            const user = await prisma.user.create({
                data: {
                    id: faker.string.uuid(),
                    name: faker.person.fullName(),
                    email: faker.internet.email(),
                    emailVerified: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    role: Role.PATIENT,
                    password: faker.internet.password()
                }
            });

            return prisma.patient.create({
                data: {
                    id: faker.string.uuid(),
                    firstName: faker.person.firstName(),
                    lastName: faker.person.lastName(),
                    userId: user.id,
                    dateOfBirth: faker.date.birthdate({ min: 0, max: 10, mode: 'age' }),
                    gender: faker.helpers.arrayElement([Gender.MALE, Gender.FEMALE]),
                    phone: faker.phone.number(),
                    email: user.email,
                    address: faker.location.streetAddress(),
                    emergencyContactName: faker.person.fullName(),
                    emergencyContactNumber: faker.phone.number()
                }
            });
        })
    );

    console.log(`👶 ${patients.length} patients created`);

    // ─── Create Appointments ─────────────────────────────────────────
    for (let i = 0; i < 20; i++) {
        await prisma.appointment.create({
            data: {
                patientId: faker.helpers.arrayElement(patients).id,
                doctorId: faker.helpers.arrayElement(doctors).id,
                appointmentDate: faker.date.soon({ days: 30 }),
                time: faker.helpers.arrayElement(['09:00', '11:30', '14:00']),
                status: faker.helpers.arrayElement(Object.values(AppointmentStatus)),
                type: faker.helpers.arrayElement(['Consultation', 'Follow-up', 'Vaccination']),
                note: faker.lorem.sentence()
            }
        });
    }

    console.log('📅 20 appointments created');

    // ─── Create Payments ─────────────────────────────────────────────
    for (let i = 0; i < 15; i++) {
        const patient = faker.helpers.arrayElement(patients);
        const appointment = await prisma.appointment.findFirst({
            where: { patientId: patient.id }
        });

        if (appointment) {
            await prisma.payment.create({
                data: {
                    patientId: patient.id,
                    appointmentId: appointment.id,
                    billDate: faker.date.recent(),
                    paymentDate: faker.date.recent(),
                    discount: faker.number.float({ min: 0, max: 50 }),
                    totalAmount: faker.number.float({ min: 200, max: 2000 }),
                    amountPaid: faker.number.float({ min: 100, max: 2000 }),
                    paymentMethod: faker.helpers.arrayElement(Object.values(PaymentMethod)),
                    status: faker.helpers.arrayElement(Object.values(PaymentStatus))
                }
            });
        }
    }

    console.log('💳 Payments created');

    console.log('✅ Seeding finished.');
}

// ─── Services ───────────────────────────────────────────────
console.log('🛠️ Services created');

// ─── Medical Records + Diagnosis + Prescription ─────────────
for (const appointment of await prisma.appointment.findMany()) {
    const record = await prisma.medicalRecords.create({
        data: {
            patientId: appointment.patientId,
            appointmentId: appointment.id,
            doctorId: appointment.doctorId,
            treatmentPlan: faker.lorem.paragraph(),
            prescriptions: faker.lorem.words(3),
            notes: faker.lorem.sentence()
        }
    });

    await prisma.diagnosis.create({
        data: {
            patientId: appointment.patientId,
            doctorId: appointment.doctorId,
            medicalId: record.id,
            symptoms: faker.lorem.words(5),
            diagnosis: faker.helpers.arrayElement(['Flu', 'Asthma', 'Bronchitis', 'Otitis media']),
            prescribedMedications: faker.lorem.words(3),
            followUpPlan: 'Follow-up in 1 week'
        }
    });

    await prisma.prescription.create({
        data: {
            medicalRecordId: record.id,
            doctorId: appointment.doctorId,
            patientId: appointment.patientId,
            medicationName: faker.helpers.arrayElement(['Amoxicillin', 'Paracetamol', 'Salbutamol']),
            dosage: '250mg',
            frequency: '3 times/day',
            duration: '7 days',
            instructions: 'Take with food'
        }
    });
}
console.log('📋 Medical records, diagnoses, and prescriptions created');

// ─── Encounters + VitalSigns ────────────────────────────────
for (const patient of await prisma.patient.findMany()) {
    const record = await prisma.medicalRecords.findFirst({ where: { patientId: patient.id } });
    if (!record) continue;

    const doctor = await prisma.doctor.findFirst();
    if (!doctor) continue;

    const encounter = await prisma.encounter.create({
        data: {
            patientId: patient.id,
            doctorId: doctor.id,
            type: 'Consultation',
            diagnosis: faker.lorem.word(),
            treatment: faker.lorem.sentence(),
            medicalId: record.id
        }
    });

    await prisma.vitalSigns.create({
        data: {
            patientId: patient.id,
            medicalId: record.id,
            encounterId: encounter.id,
            height: faker.number.float({ min: 50, max: 150 }),
            weight: faker.number.float({ min: 5, max: 40 }),
            temperature: faker.number.float({ min: 36, max: 39 }),
            systolic: faker.number.int({ min: 90, max: 120 }),
            diastolic: faker.number.int({ min: 60, max: 80 }),
            heartRate: faker.number.int({ min: 80, max: 140 }),
            respiratoryRate: faker.number.int({ min: 20, max: 40 }),
            oxygenSaturation: faker.number.int({ min: 90, max: 100 })
        }
    });
}
console.log('👨‍⚕️ Encounters + vitals created');

// ─── Immunizations ─────────────────────────────────────────
for (const patient of await prisma.patient.findMany()) {
    const staffMember = await prisma.staff.findFirst();
    await prisma.immunization.create({
        data: {
            patientId: patient.id,
            vaccine: faker.helpers.arrayElement(['BCG', 'HepB', 'MMR', 'Polio']),
            date: faker.date.past({ years: 1 }),
            dose: faker.helpers.arrayElement(['1st', '2nd', 'Booster']),
            administeredByStaffId: staffMember?.id,
            notes: 'No adverse effects'
        }
    });
}
console.log('💉 Immunizations created');

// ─── Growth Charts ─────────────────────────────────────────
for (const patient of await prisma.patient.findMany()) {
    await prisma.growthChart.create({
        data: {
            patientId: patient.id,
            age: faker.number.int({ min: 0, max: 60 }),
            height: faker.number.float({ min: 50, max: 120 }),
            weight: faker.number.float({ min: 3, max: 20 }),
            headCircumference: faker.number.float({ min: 30, max: 50 })
        }
    });
}
console.log('📈 Growth charts created');

// ─── Feeding Logs ──────────────────────────────────────────
for (const patient of await prisma.patient.findMany()) {
    await prisma.feedingLog.create({
        data: {
            patientId: patient.id,
            type: faker.helpers.arrayElement(['BREAST', 'FORMULA', 'MIXED']),
            duration: faker.number.int({ min: 5, max: 30 }),
            amount: faker.number.float({ min: 30, max: 120 }),
            breast: faker.helpers.arrayElement(['Left', 'Right', 'Both']),
            notes: faker.lorem.sentence()
        }
    });
}
console.log('🍼 Feeding logs created');

// ─── Notifications ────────────────────────────────────────
for (const user of await prisma.user.findMany({ take: 10 })) {
    await prisma.notification.create({
        data: {
            userId: user.id,
            title: 'Appointment Reminder',
            message: 'You have an appointment tomorrow at 10:00 AM',
            type: 'APPOINTMENT_REMINDER'
        }
    });
}
console.log('🔔 Notifications created');

// ─── Reminders ────────────────────────────────────────────
for (const appt of await prisma.appointment.findMany({ take: 10 })) {
    await prisma.reminder.create({
        data: {
            appointmentId: appt.id,
            method: 'SMS',
            sentAt: faker.date.recent(),
            status: 'SENT'
        }
    });
}
console.log('📱 Reminders created');

// ─── Lab Tests ────────────────────────────────────────────
for (const record of await prisma.medicalRecords.findMany({ take: 10 })) {
    await prisma.labTest.create({
        data: {
            recordId: record.id,
            testDate: faker.date.recent(),
            result: faker.helpers.arrayElement(['Normal', 'High', 'Low']),
            status: 'Completed',
            notes: 'Sample processed successfully'
        }
    });
}
console.log('🧪 Lab tests created');

// ─── Billing ──────────────────────────────────────────────
for (const appt of await prisma.appointment.findMany({ take: 10 })) {
    await prisma.billing.create({
        data: {
            patientId: appt.patientId,
            appointmentId: appt.id,
            amount: faker.number.float({ min: 200, max: 1500 }),
            status: faker.helpers.arrayElement(['PENDING', 'PAID']),
            insurance: faker.company.name(),
            insuranceId: faker.string.alphanumeric(8),
            serviceDate: appt.appointmentDate,
            dueDate: faker.date.soon({ days: 30 })
        }
    });
}
console.log('💵 Billing created');

// ─── WHO Growth Standards ─────────────────────────────────
await prisma.wHOGrowthStandard.createMany({
    data: [
        {
            ageInMonths: 0,
            gender: 'MALE',
            measurementType: 'WFA',
            lValue: -0.3521,
            mValue: 3.3464,
            sValue: 0.14602,
            sd0: 3.3,
            sd1neg: 2.5,
            sd1pos: 4.1,
            sd2neg: 2.0,
            sd2pos: 4.5,
            sd3neg: 1.5,
            sd3pos: 5.0
        }
    ]
});
console.log('📊 WHO growth standards seeded');
main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async e => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
