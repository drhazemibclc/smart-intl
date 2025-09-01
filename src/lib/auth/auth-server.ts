import 'server-only';

import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { admin as adminPlugin, multiSession, twoFactor, username } from 'better-auth/plugins';
import { headers } from 'next/headers';

import { env } from '@/env';
import { db } from '@/server/db';

import { ac, allRoles } from './permissions';

/**
 * BetterAuth instance (server-side)
 */
export const auth = betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    basePath: '/api/auth',
    database: prismaAdapter(db, { provider: 'postgresql' }),
    trustedOrigins: [env.CORS_ORIGIN ?? env.BETTER_AUTH_URL ?? 'http://localhost:3000'],
    emailAndPassword: { enabled: true, verifyEmail: false },
    advanced: {
        defaultCookieAttributes: {
            sameSite: 'none',
            secure: process.env.NODE_ENV === 'production',
            httpOnly: true
        }
    },
    session: { cookieCache: { enabled: true, maxAge: 60 * 60 * 24 } },
    user: {
        additionalFields: {
            role: { type: 'string', input: false },
            password: { type: 'string', input: true }
        },
        changeEmail: { enabled: true },
        deleteUser: { enabled: true }
    },
    socialProviders: {
        github: { clientId: env.GITHUB_CLIENT_ID, clientSecret: env.GITHUB_CLIENT_SECRET }
    },
    plugins: [nextCookies(), multiSession(), username(), twoFactor(), adminPlugin({ ac, roles: allRoles })]
});

/**
 * Server-only session getter
 */
export async function getSession() {
    return auth.api.getSession({ headers: await headers() });
}

/**
 * Helper to safely get the user object
 */
export async function getUser() {
    const session = await getSession();
    return session?.user ?? null;
}

// Types
export type Session = typeof auth.$Infer.Session;
export type User = Session['user'];
export type Role = User['role'];
