import { defaultShouldDehydrateQuery, QueryClient } from '@tanstack/react-query';
import SuperJSON from 'superjson';

export const createQueryClient = () =>
    new QueryClient({
        logger: {
            log: (..._args: unknown[]) => {
                // no-op (silence normal logs)
            },
            warn: (...args: unknown[]) => console.warn('[RQ]', ...args),
            error: (err: unknown) => {
                console.error('[RQ ERROR]', err);
            }
        },
        defaultOptions: {
            queries: {
                staleTime: 30 * 1000, // 30s
                gcTime: 5 * 60 * 1000, // 5min
                retry: 1,
                refetchOnWindowFocus: false
            },
            mutations: {
                retry: false
            },
            dehydrate: {
                serializeData: SuperJSON.serialize,
                shouldDehydrateQuery: query => defaultShouldDehydrateQuery(query) || query.state.status === 'pending'
            },
            hydrate: {
                deserializeData: SuperJSON.deserialize
            }
        }
    });
