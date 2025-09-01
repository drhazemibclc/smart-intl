/**=// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // Clear existing data (be careful in production!)
    await clearDatabase();

    // Create roles and base users
    await createUsersAndRoles();

    // Create services
    await createServices();

    // Create doctors with working days
    await createDoctors();

    // Create staff members
    await createStaff();

    // Create patients with medical data
    await createPatients();

    // Create appointments
    await createAppointments();

    // Create medical records and related data
    await createMedicalData();

    // Create billing and payment records
    await createBillingRecords();

    // Create growth standards data
    await createWHOGrowthStandards();

    console.log('✅ Seed completed successfully!');
}

async function clearDatabase() {
    const tables = [
        'twoFactor',
        'who_growth_standards',
        'prescriptions',
        'services',
        'diagnosis',
        'notification',
        'billing',
        'feedingLog',
        'growthChart',
        'immunization',
        'vitalSigns',
        'encounter',
        'medicalRecords',
        'labTest',
        'patientBills',
        'reminder',
        'payment',
        'appointment',
        'workingDays',
        'staff',
        'doctor',
        'patient',
        'verification',
        'account',
        'session',
        'user',
        'post'
    ];

    for (const table of tables) {
        await prisma.$executeRawUnsafe(`DELETE FROM "${table}";`);
    }
    console.log('🧹 Cleared existing data');
}

async function createUsersAndRoles() {
    // Create admin user
    const adminPassword = await hash('admin123', 12);
    const adminUser = await prisma.user.create({
        data: {
            id: 'user_admin_001',
            name: 'Clinic Administrator',
            email: 'admin@smartclinic.com',
            emailVerified: true,
            createdAt: new Date(),
            updatedAt: new Date(),
            username: 'admin',
            displayUsername: 'admin',
            role: 'ADMIN',
            password: adminPassword,
            twoFactorEnabled: false,
            banned: false
        }
    });

    // Create several patient users
    const patientUsers = await Promise.all([
        prisma.user.create({
            data: {
                id: 'user_patient_001',
                name: 'Emma Johnson',
                email: 'emma.johnson@example.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'emmaj',
                displayUsername: 'EmmaJ',
                role: 'PATIENT',
                password: await hash('patient123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        }),
        prisma.user.create({
            data: {
                id: 'user_patient_002',
                name: 'Noah Williams',
                email: 'noah.williams@example.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'noahw',
                displayUsername: 'NoahW',
                role: 'PATIENT',
                password: await hash('patient123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        }),
        prisma.user.create({
            data: {
                id: 'user_patient_003',
                name: 'Olivia Brown',
                email: 'olivia.brown@example.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'oliviab',
                displayUsername: 'OliviaB',
                role: 'PATIENT',
                password: await hash('patient123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        })
    ]);

    console.log(`👥 Created ${patientUsers.length + 1} users`);
}

async function createServices() {
    const services = await Promise.all([
        prisma.services.create({
            data: {
                serviceName: 'General Consultation',
                description: 'Routine pediatric check-up',
                price: 50.0,
                category: 'CONSULTATION',
                duration: 30,
                isAvailable: true
            }
        }),
        prisma.services.create({
            data: {
                serviceName: 'Vaccination',
                description: 'Child immunization',
                price: 35.0,
                category: 'VACCINATION',
                duration: 15,
                isAvailable: true
            }
        }),
        prisma.services.create({
            data: {
                serviceName: 'Blood Test',
                description: 'Complete blood count test',
                price: 25.0,
                category: 'LAB_TEST',
                duration: 20,
                isAvailable: true
            }
        }),
        prisma.services.create({
            data: {
                serviceName: 'Growth Monitoring',
                description: 'Height and weight tracking',
                price: 20.0,
                category: 'DIAGNOSIS',
                duration: 15,
                isAvailable: true
            }
        })
    ]);

    console.log(`🏥 Created ${services.length} services`);
}

async function createDoctors() {
    // Create doctor users first
    const doctorUsers = await Promise.all([
        prisma.user.create({
            data: {
                id: 'user_doctor_001',
                name: 'Dr. Sarah Miller',
                email: 'sarah.miller@smartclinic.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'drsarah',
                displayUsername: 'DrSarah',
                role: 'DOCTOR',
                password: await hash('doctor123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        }),
        prisma.user.create({
            data: {
                id: 'user_doctor_002',
                name: 'Dr. James Wilson',
                email: 'james.wilson@smartclinic.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'drjames',
                displayUsername: 'DrJames',
                role: 'DOCTOR',
                password: await hash('doctor123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        })
    ]);

    // Create doctor profiles
    const doctors = await Promise.all([
        prisma.doctor.create({
            data: {
                id: 'doc_001',
                email: 'sarah.miller@smartclinic.com',
                name: 'Dr. Sarah Miller',
                userId: 'user_doctor_001',
                specialization: 'Pediatrics',
                licenseNumber: 'MD123456',
                phone: '+1234567890',
                address: '123 Medical Ave, Cityville',
                department: 'Pediatrics',
                type: 'FULL',
                role: 'DOCTOR',
                colorCode: '#4F46E5',
                availabilityStatus: 'AVAILABLE'
            }
        }),
        prisma.doctor.create({
            data: {
                id: 'doc_002',
                email: 'james.wilson@smartclinic.com',
                name: 'Dr. James Wilson',
                userId: 'user_doctor_002',
                specialization: 'Pediatric Cardiology',
                licenseNumber: 'MD654321',
                phone: '+1987654321',
                address: '456 Health St, Townsville',
                department: 'Cardiology',
                type: 'FULL',
                role: 'DOCTOR',
                colorCode: '#10B981',
                availabilityStatus: 'AVAILABLE'
            }
        })
    ]);

    // Create working days for doctors
    const workingDays = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    for (const doctor of doctors) {
        for (const day of days) {
            workingDays.push(
                prisma.workingDays.create({
                    data: {
                        doctorId: doctor.id,
                        day,
                        startTime: '09:00',
                        closeTime: '17:00'
                    }
                })
            );
        }
    }

    await Promise.all(workingDays);
    console.log(`👨‍⚕️ Created ${doctors.length} doctors with working schedules`);
}

async function createStaff() {
    // Create staff users first
    const staffUsers = await Promise.all([
        prisma.user.create({
            data: {
                id: 'user_staff_001',
                name: 'Lisa Taylor',
                email: 'lisa.taylor@smartclinic.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'lisat',
                displayUsername: 'LisaT',
                role: 'STAFF',
                password: await hash('staff123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        }),
        prisma.user.create({
            data: {
                id: 'user_staff_002',
                name: 'Michael Chen',
                email: 'michael.chen@smartclinic.com',
                emailVerified: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                username: 'michaelc',
                displayUsername: 'MichaelC',
                role: 'STAFF',
                password: await hash('staff123', 12),
                twoFactorEnabled: false,
                banned: false
            }
        })
    ],
      console.log(`🏥 Created ${services.length} services`);
);

    // Create staff profiles
    const staffMembers = await Promise.all([
        prisma.staff.create({
            data: {
                id: 'staff_001',
                email: 'lisa.taylor@smartclinic.com',
                name: 'Lisa Taylor',
                userId: 'user_staff_001',
                phone: '+1122334455',
                address: '789 Office Rd, Cityville',
                department: 'Administration',
                role: 'STAFF',
                status: 'ACTIVE',
                hireDate: new Date('2022-01-15'),
                salary: 45000.0,
                colorCode: '#F59E0B'
            }
        }),
        prisma.staff.create({
            data: {
                id: 'staff_002',
                email: 'michael.chen@smartclinic.com',
                name: 'Michael Chen',
                userId: 'user_staff_002',
                phone: '+1555666777',
                address: '321 Admin St, Townsville',
                department: 'Nursing',
                role: 'STAFF',
                status: 'ACTIVE',
                hireDate: new Date('2021-08-10'),
                salary: 52000.0,
                colorCode: '#EF4444'
            }
        })
    ]);

    console.log(`👩‍💼 Created ${staffMembers.length} staff members`);
}

async function createPatients() {
    const patients = await Promise.all([
        prisma.patient.create({
            data: {
                id: 'pat_001',
                firstName: 'Emma',
                lastName: 'Johnson',
                userId: 'user_patient_001',
                dateOfBirth: new Date('2018-05-12'),
                gender: 'FEMALE',
                phone: '+1234567890',
                email: 'emma.johnson@example.com',
                address: '123 Main St, Cityville',
                emergencyContactName: 'John Johnson',
                emergencyContactNumber: '+1098765432',
                relation: 'Father',
                bloodGroup: 'A+',
                allergies: 'Peanuts, Penicillin',
                medicalConditions: 'Asthma',
                role: 'PATIENT',
                colorCode: '#3B82F6'
            }
        }),
        prisma.patient.create({
            data: {
                id: 'pat_002',
                firstName: 'Noah',
                lastName: 'Williams',
                userId: 'user_patient_002',
                dateOfBirth: new Date('2019-08-23'),
                gender: 'MALE',
                phone: '+1987654321',
                email: 'noah.williams@example.com',
                address: '456 Oak St, Townsville',
                emergencyContactName: 'Sarah Williams',
                emergencyContactNumber: '+1029384756',
                relation: 'Mother',
                bloodGroup: 'O+',
                allergies: 'None',
                medicalConditions: 'None',
                role: 'PATIENT',
                colorCode: '#8B5CF6'
            }
        }),
        prisma.patient.create({
            data: {
                id: 'pat_003',
                firstName: 'Olivia',
                lastName: 'Brown',
                userId: 'user_patient_003',
                dateOfBirth: new Date('2020-02-15'),
                gender: 'FEMALE',
                phone: '+1654321890',
                email: 'olivia.brown@example.com',
                address: '789 Pine St, Villagetown',
                emergencyContactName: 'Robert Brown',
                emergencyContactNumber: '+1056473829',
                relation: 'Father',
                bloodGroup: 'B+',
                allergies: 'Dairy',
                medicalConditions: 'Eczema',
                role: 'PATIENT',
                colorCode: '#EC4899'
            }
        })
    ]);

    console.log(`👶 Created ${patients.length} patients`);
}

async function createAppointments() {
    const appointments = await Promise.all([
        prisma.appointment.create({
            data: {
                patientId: 'pat_001',
                doctorId: 'doc_001',
                serviceId: 1,
                appointmentDate: new Date('2023-10-15T10:00:00Z'),
                time: '10:00 AM',
                status: 'COMPLETED',
                type: 'Regular Checkup',
                note: 'Annual physical examination'
            }
        }),
        prisma.appointment.create({
            data: {
                patientId: 'pat_002',
                doctorId: 'doc_002',
                serviceId: 2,
                appointmentDate: new Date('2023-10-16T14:30:00Z'),
                time: '2:30 PM',
                status: 'COMPLETED',
                type: 'Vaccination',
                note: 'MMR vaccine scheduled'
            }
        }),
        prisma.appointment.create({
            data: {
                patientId: 'pat_003',
                doctorId: 'doc_001',
                serviceId: 1,
                appointmentDate: new Date('2023-10-20T11:15:00Z'),
                time: '11:15 AM',
                status: 'SCHEDULED',
                type: 'Consultation',
                note: 'Follow-up for eczema treatment'
            }
        })
    ]);

    console.log(`📅 Created ${appointments.length} appointments`);
}

async function createMedicalData() {
    // Create medical records
    const medicalRecords = await Promise.all([
        prisma.medicalRecords.create({
            data: {
                patientId: 'pat_001',
                appointmentId: 1,
                doctorId: 'doc_001',
                treatmentPlan: 'Continue with inhaler as needed. Schedule follow-up in 6 months.',
                prescriptions: 'Albuterol inhaler',
                notes: 'Patient shows improvement in asthma symptoms. Lungs clear.'
            }
        }),
        prisma.medicalRecords.create({
            data: {
                patientId: 'pat_002',
                appointmentId: 2,
                doctorId: 'doc_002',
                treatmentPlan: 'Monitor for any vaccine reactions. Next vaccination due in 6 months.',
                prescriptions: 'None',
                notes: 'Patient tolerated vaccine well. No immediate adverse reactions.'
            }
        })
    ]);

    // Create prescriptions
    const prescriptions = await Promise.all([
        prisma.prescription.create({
            data: {
                medicalRecordId: medicalRecords[0].id,
                doctorId: 'doc_001',
                patientId: 'pat_001',
                medicationName: 'Albuterol',
                dosage: '2 puffs',
                frequency: 'As needed for wheezing',
                duration: 'Ongoing',
                instructions: 'Use at first sign of breathing difficulty',
                status: 'active'
            }
        })
    ]);

    // Create vital signs
    const vitalSigns = await Promise.all([
        prisma.vitalSigns.create({
            data: {
                patientId: 'pat_001',
                medicalId: medicalRecords[0].id,
                height: 105.5,
                weight: 18.2,
                temperature: 37.0,
                systolic: 95,
                diastolic: 60,
                heartRate: 88,
                respiratoryRate: 20,
                oxygenSaturation: 98
            }
        }),
        prisma.vitalSigns.create({
            data: {
                patientId: 'pat_002',
                medicalId: medicalRecords[1].id,
                height: 92.3,
                weight: 14.5,
                temperature: 36.8,
                systolic: 90,
                diastolic: 55,
                heartRate: 92,
                respiratoryRate: 22,
                oxygenSaturation: 99
            }
        })
    ]);

    // Create growth chart entries
    const growthCharts = await Promise.all([
        prisma.growthChart.create({
            data: {
                patientId: 'pat_001',
                date: new Date('2023-10-15'),
                age: 65, // months
                height: 105.5,
                weight: 18.2,
                headCircumference: 48.5,
                percentileHeight: 75,
                percentileWeight: 70,
                percentileHead: 80
            }
        }),
        prisma.growthChart.create({
            data: {
                patientId: 'pat_002',
                date: new Date('2023-10-16'),
                age: 50, // months
                height: 92.3,
                weight: 14.5,
                headCircumference: 47.2,
                percentileHeight: 60,
                percentileWeight: 55,
                percentileHead: 65
            }
        })
    ]);

    console.log(
        `🏥 Created medical data: ${medicalRecords.length} records, ${prescriptions.length} prescriptions, ${vitalSigns.length} vital signs, ${growthCharts.length} growth charts`
    );
}

async function createBillingRecords() {
    const payments = await Promise.all([
        prisma.payment.create({
            data: {
                patientId: 'pat_001',
                appointmentId: 1,
                billDate: new Date('2023-10-15'),
                paymentDate: new Date('2023-10-15'),
                discount: 0,
                totalAmount: 50.0,
                amountPaid: 50.0,
                paymentMethod: 'CARD',
                status: 'PAID',
                receiptNumber: 1001
            }
        }),
        prisma.payment.create({
            data: {
                patientId: 'pat_002',
                appointmentId: 2,
                billDate: new Date('2023-10-16'),
                paymentDate: new Date('2023-10-16'),
                discount: 0,
                totalAmount: 35.0,
                amountPaid: 35.0,
                paymentMethod: 'CASH',
                status: 'PAID',
                receiptNumber: 1002
            }
        })
    ]);

    console.log(`💰 Created ${payments.length} payment records`);
}

async function createWHOGrowthStandards() {
    // Sample WHO growth standard data for boys (0-24 months)
    const whoStandards = [];

    for (let ageInMonths = 0; ageInMonths <= 24; ageInMonths++) {
        // Weight-for-age data (simplified)
        whoStandards.push(
            prisma.wHOGrowthStandard.create({
                data: {
                    ageInMonths,
                    gender: 'MALE',
                    measurementType: 'WFA',
                    lValue: -0.3521,
                    mValue: 7.4325 + ageInMonths * 0.6, // Simplified calculation
                    sValue: 0.08217,
                    sd0: 7.4325 + ageInMonths * 0.6,
                    sd1neg: 6.6525 + ageInMonths * 0.54,
                    sd1pos: 8.2125 + ageInMonths * 0.66,
                    sd2neg: 5.8725 + ageInMonths * 0.48,
                    sd2pos: 8.9925 + ageInMonths * 0.72,
                    sd3neg: 5.0925 + ageInMonths * 0.42,
                    sd3pos: 9.7725 + ageInMonths * 0.78
                }
            })
        );

        // Height-for-age data (simplified)
        whoStandards.push(
            prisma.wHOGrowthStandard.create({
                data: {
                    ageInMonths,
                    gender: 'MALE',
                    measurementType: 'HFA',
                    lValue: 1.0,
                    mValue: 50.0 + ageInMonths * 2.5, // Simplified calculation
                    sValue: 0.0372,
                    sd0: 50.0 + ageInMonths * 2.5,
                    sd1neg: 48.0 + ageInMonths * 2.4,
                    sd1pos: 52.0 + ageInMonths * 2.6,
                    sd2neg: 46.0 + ageInMonths * 2.3,
                    sd2pos: 54.0 + ageInMonths * 2.7,
                    sd3neg: 44.0 + ageInMonths * 2.2,
                    sd3pos: 56.0 + ageInMonths * 2.8
                }
            })
        );
    }

    await Promise.all(whoStandards);
    console.log('📊 Created WHO growth standards data');
}

main()
    .catch(e => { 
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    })**/
