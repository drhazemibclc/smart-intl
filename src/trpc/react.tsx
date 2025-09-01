'use client';

import { type QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchStreamLink, loggerLink } from '@trpc/client';
import { createTRPCReact } from '@trpc/react-query';
import type { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
import { useState } from 'react';

import type { AppRouter } from '@/server/api/root';

import { createQueryClient } from './query-client';
import { getUrl } from './shared';

let clientQueryClientSingleton: QueryClient | undefined;
const getQueryClient = () => {
    if (typeof window === 'undefined') {
        // Server: always make a new query client
        return createQueryClient();
    }
    // Browser: reuse singleton
    clientQueryClientSingleton ??= createQueryClient();
    return clientQueryClientSingleton;
};

export const trpc = createTRPCReact<AppRouter>();

export type RouterInputs = inferRouterInputs<AppRouter>;
export type RouterOutputs = inferRouterOutputs<AppRouter>;

export function TRPCReactProvider(props: { children: React.ReactNode }) {
    const queryClient = getQueryClient();

    const [trpcClient] = useState(() =>
        trpc.createClient({
            links: [
                loggerLink({
                    enabled: op =>
                        process.env.NODE_ENV === 'development'
                            ? op.direction === 'down' && op.result instanceof Error // dev: only errors
                            : op.direction === 'down' && op.result instanceof Error // prod: only errors
                }),
                httpBatchStreamLink({
                    url: `${getUrl()}/api/trpc`,
                    headers: () => {
                        const headers = new Headers();
                        headers.set('x-trpc-source', 'nextjs-react');
                        return headers;
                    }
                })
            ]
        })
    );

    return (
        <QueryClientProvider client={queryClient}>
            <trpc.Provider
                client={trpcClient}
                queryClient={queryClient}
            >
                {props.children}
            </trpc.Provider>
        </QueryClientProvider>
    );
}
