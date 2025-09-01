import { faker } from '@faker-js/faker';
import { createSeedClient } from '@snaplet/seed';

const seed = await createSeedClient();

// Reset DB before seeding
await seed.$resetDatabase();

// --- Admin user ---
await seed.user(x =>
    x(1, {
        id: 'admin_user',
        name: 'Hazem Ali',
        email: 'admin@clinic.com',
        emailVerified: true,
        role: 'ADMIN'
    })
);

// --- Doctors ---
await seed.doctor(x =>
    x(5, ctx => ({
        id: `staff_${ctx.index + 1}`,
        name: faker.person.fullName(),
        email: faker.internet.email(),
        specialization: faker.helpers.arrayElement(['Pediatrics', 'Neonatology', 'Immunology']),
        licenseNumber: faker.string.alphanumeric(8),
        phone: faker.phone.number(),
        address: faker.location.streetAddress(),
        department: 'Pediatrics'
    }))
);

// --- Staff ---
await seed.staff(x =>
    x(5, ctx => ({
        id: `staff_${ctx.index + 1}`,
        name: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        department: faker.helpers.arrayElement(['Reception', 'Nursing', 'Billing']),
        role: 'STAFF'
    }))
);

// --- Patients ---
await seed.patient(x =>
    x(5, ctx => ({
        id: `staff_${ctx.index + 1}`,
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        dateOfBirth: faker.date.birthdate({ min: 0, max: 15, mode: 'age' }),
        gender: faker.helpers.arrayElement(['MALE', 'FEMALE']),
        phone: faker.phone.number(),
        email: faker.internet.email(),
        address: faker.location.streetAddress(),
        bloodGroup: faker.helpers.arrayElement(['A+', 'O+', 'B+', 'AB+'])
    }))
);

// --- Services ---
await seed.services(x =>
    x(6, _i => ({
        serviceName: faker.helpers.arrayElement([
            'General Consultation',
            'Vaccination',
            'Lab Test',
            'Follow-up',
            'Growth Check',
            'Emergency Visit'
        ]),
        description: faker.lorem.sentence(),
        price: faker.number.float({ min: 50, max: 300, fractionDigits: 2 })
    }))
);

// --- Appointments ---
await seed.appointment(x =>
    x(20, _i => ({
        appointmentDate: faker.date.soon({ days: 30 }),
        time: faker.date.soon({ days: 1 }).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: faker.helpers.arrayElement(['PENDING', 'SCHEDULED', 'CANCELLED', 'COMPLETED']),
        type: faker.helpers.arrayElement(['Check-up', 'Consultation', 'Vaccination']),
        note: faker.lorem.sentence()
    }))
);

// --- Immunizations ---
await seed.immunization(x =>
    x(10, _i => ({
        vaccine: faker.helpers.arrayElement(['MMR', 'DTP', 'Polio', 'Hepatitis B']),
        date: faker.date.past({ years: 1 }),
        dose: faker.helpers.arrayElement(['1st', '2nd', 'Booster']),
        lotNumber: faker.string.alphanumeric(10)
    }))
);

// --- WHO Growth Standards ---
await seed.wHOGrowthStandard(x =>
    x(50, _i => ({
        ageInMonths: faker.number.int({ min: 0, max: 60 }),
        gender: faker.helpers.arrayElement(['MALE', 'FEMALE']),
        measurementType: faker.helpers.arrayElement(['WFA', 'HFA', 'HcFA']),
        lValue: faker.number.float(),
        mValue: faker.number.float(),
        sValue: faker.number.float(),
        sd0: 0,
        sd1neg: -1,
        sd1pos: 1,
        sd2neg: -2,
        sd2pos: 2,
        sd3neg: -3,
        sd3pos: 3
    }))
);

console.log('🌱 Database seeded successfully!');
process.exit();
