import 'server-only';

import { createHydrationHelpers } from '@trpc/react-query/rsc';
import { headers } from 'next/headers';
import { NextRequest } from 'next/server';
import { cache } from 'react';

import { Logger } from '@/server/api/common/logger';
import pc from '@/server/api/common/pc';
import { type Context, createTRPCContext } from '@/server/api/context';
import { appRouter } from '@/server/api/root';
import { createCallerFactory } from '@/server/api/trpc';
import { getUrl } from '@/trpc/shared';

import { createQueryClient } from './query-client';

export const getQueryClient = cache(createQueryClient);

const createContext = async (): Promise<Context> => {
    const heads = new Headers(await headers());
    heads.set('x-trpc-source', 'rsc');

    // Ensure getUrl() returns a valid URL string
    const url = getUrl();
    if (!url) {
        Logger.error(pc.red('❌ getUrl() returned an empty URL. Using fallback http://localhost:3000'));
    }

    const request = new Request(url || 'http://localhost:3000', { headers: heads });
    const nextRequest = new NextRequest(request);

    return createTRPCContext({
        headers: heads,
        req: nextRequest
    });
};

const createCaller = createCallerFactory(appRouter);

const caller = createCaller(() => createContext(), {
    onError: ({ path, error, type }) => {
        Logger.error(pc.red(`❌ tRPC failed on [${type} - ${path ?? '<no-path>'}]:`), error);
    }
});

export const { trpc: api, HydrateClient } = createHydrationHelpers<typeof appRouter>(caller, () => getQueryClient());
