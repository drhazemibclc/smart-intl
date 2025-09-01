// src/server/api/routers/health.ts

import { createTRPCRouter, publicProcedure } from '../trpc';

export const healthRouter = createTRPCRouter({
    healthCheck: publicProcedure.query(async () => {
        try {
            // Example: check database connection or external services
            const dbStatus = true; // replace with real DB check if needed
            const externalAPIStatus = true; // replace with real API check

            const healthy = dbStatus && externalAPIStatus;

            return {
                healthy,
                services: {
                    database: dbStatus ? 'ok' : 'down',
                    externalAPI: externalAPIStatus ? 'ok' : 'down'
                }
            };
        } catch (_err) {
            return {
                healthy: false,
                services: {
                    database: 'down',
                    externalAPI: 'down'
                }
            };
        }
    })
});
