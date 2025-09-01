// prisma/seeders/admin.ts
import 'dotenv/config';

import { faker } from '@faker-js/faker';
import { JOBTYPE, PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

import { generateId } from '@/lib/id';
import { auth } from '@/server/auth';

// ⚠️ If you want to use BetterAuth seeding, keep this, else remove
// import { auth } from "@/server/auth";

const db = new PrismaClient();

async function seed() {
    console.log('🌱 Starting admin seed process...');

    try {
        const adminEmail = process.env['ADMIN_EMAIL'] || 'clinysmar@gmail.com';
        const adminPassword = process.env['ADMIN_PASSWORD'] || 'Health24'; // plain for seeding
        const adminName = process.env['ADMIN_NAME'] || 'Hazem Ali';
        const adminPhone = '01003497579';

        // Optionally hash the password before storing
        const hashedPassword = await hash(adminPassword, 12);

        // 🛑 Clear only this admin user + doctor (safe)
        await db.doctor.deleteMany({ where: { email: adminEmail } });
        await db.user.deleteMany({ where: { email: adminEmail } });

        // If you want BetterAuth user creation:
        await auth.api.createUser({
            body: {
                name: adminName,
                email: adminEmail,
                password: adminPassword,
                role: 'admin'
            }
        });

        // Use UPSERT for safety (idempotent)
        const adminUser = await db.user.upsert({
            where: { email: adminEmail },
            update: {
                name: adminName,
                role: Role.ADMIN,
                updatedAt: new Date()
            },
            create: {
                id: generateId(),
                email: adminEmail,
                name: adminName,
                password: hashedPassword,
                role: Role.ADMIN,
                createdAt: new Date(),
                updatedAt: new Date(),
                emailVerified: true
            }
        });

        console.log(`👨‍💻 Admin user ready: ${adminUser.email}`);

        // Create or update linked doctor record
        await db.doctor.upsert({
            where: { id: adminUser.id },
            update: {
                specialization: 'Pediatrician',
                licenseNumber: 'HAZEM12345',
                phone: adminPhone,
                address: faker.location.streetAddress(),
                department: 'Pediatrics',
                img: faker.image.avatar(),
                colorCode: faker.color.rgb(),
                availabilityStatus: 'Available',
                type: JOBTYPE.FULL
            },
            create: {
                id: adminUser.id,
                userId: adminUser.id,
                email: adminEmail,
                name: adminName,
                specialization: 'Pediatrician',
                licenseNumber: 'HAZEM12345',
                phone: adminPhone,
                address: faker.location.streetAddress(),
                department: 'Pediatrics',
                img: faker.image.avatar(),
                colorCode: faker.color.rgb(),
                availabilityStatus: 'Available',
                type: JOBTYPE.FULL
            }
        });

        console.log('👨‍⚕️ Admin doctor profile ready');
    } catch (err) {
        console.error('❌ Seed process failed:', err);
        process.exit(1);
    } finally {
        await db.$disconnect();
        console.log('✅ Seed process finished.');
    }
}

seed();
