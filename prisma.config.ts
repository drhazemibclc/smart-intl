import 'dotenv/config';

import path from 'node:path';

import type { PrismaConfig } from 'prisma';

export default {
    schema: path.join('prisma', 'schema.prisma'),
    migrations: {
        path: path.join('prisma', 'migrations'),
        seed: 'bunx tsx ./prisma/seed/seed.ts'
    }
} satisfies PrismaConfig;
