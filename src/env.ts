import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
    server: {
        DATABASE_URL: z.url(),
        BETTER_AUTH_URL: z.url(),
        BETTER_AUTH_SECRET: z.string(),
        GITHUB_CLIENT_ID: z.string(),
        NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
        GITHUB_CLIENT_SECRET: z.string(),
        CORS_ORIGIN: z.string().optional(),
        SENTRY_AUTH_TOKEN: z.string().optional(),
        SENTRY_ORG: z.string().optional(),
        SENTRY_PROJECT: z.string().optional()
    },
    client: {
        NEXT_PUBLIC_API_URL: z.url(),
        NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional()
    },
    runtimeEnv: {
        SENTRY_ORG: process.env['SENTRY_ORG'],
        SENTRY_PROJECT: process.env['SENTRY_PROJECT'],
        SENTRY_AUTH_TOKEN: process.env['SENTRY_AUTH_TOKEN'],
        NODE_ENV: process.env.NODE_ENV,
        NEXT_PUBLIC_SENTRY_DSN: process.env['NEXT_PUBLIC_SENTRY_DSN'],
        DATABASE_URL: process.env['DATABASE_URL'],
        BETTER_AUTH_URL: process.env['BETTER_AUTH_URL'],
        BETTER_AUTH_SECRET: process.env['BETTER_AUTH_SECRET'],
        GITHUB_CLIENT_ID: process.env['GITHUB_CLIENT_ID'],
        GITHUB_CLIENT_SECRET: process.env['GITHUB_CLIENT_SECRET'],
        CORS_ORIGIN: process.env['CORS_ORIGIN'],
        NEXT_PUBLIC_API_URL: process.env['NEXT_PUBLIC_API_URL']
    }
});
