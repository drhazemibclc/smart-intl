import { headers } from 'next/headers';
import type { NextRequest } from 'next/server';
import { cache } from 'react';

import { auth } from '../auth';
import { db } from '../db';

interface CreateContextOptions {
    headers: Headers;
    req: NextRequest;
}

export const createTRPCContext = cache(async (opts: CreateContextOptions) => {
    'use server';
    const session = await auth.api.getSession({
        headers: await headers()
    });

    return {
        ...opts,
        session,
        db
    };
});

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
