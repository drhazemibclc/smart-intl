'server-only';

import { headers } from 'next/headers';
import { cache } from 'react';

import { type auth, authServer } from '@/server/auth';

export const getSession = cache(async () => {
    return await authServer.getSession({ headers: await headers() });
});

// Types for session, user, and roles
export type Session = typeof auth.$Infer.Session;
export type User = Session['user'];
export type Role = User['role'];

// Expose BetterAuth API for server usage
export type { auth };
