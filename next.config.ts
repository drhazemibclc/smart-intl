import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { env } from './src/env';

// 1️⃣ Create the next-intl plugin (pass only plugin options)
const withNextIntl = createNextIntlPlugin();

// 2️⃣ Next.js config
const nextConfig: NextConfig = {
    images: {
        dangerouslyAllowSVG: true,
        remotePatterns: [
            { protocol: 'https', hostname: 'academy-public.coinmarketcap.com' },
            { protocol: 'http', hostname: '127.0.0.1', port: '3000', pathname: '/**' },
            { protocol: 'https', hostname: 'coin-images.coingecko.com' },
            { protocol: 'https', hostname: 'placehold.co' }
        ],
        unoptimized: process.env.NODE_ENV === 'development'
    },
    output: 'standalone',
    eslint: { ignoreDuringBuilds: true },
    serverExternalPackages: ['@trpc/server'],
    reactStrictMode: true
};

// 3️⃣ Compose all plugins together, starting with the base config
const composedConfig = withSentryConfig(withNextIntl(nextConfig), {
    // Sentry options
    org: env.SENTRY_ORG,
    project: env.SENTRY_PROJECT,
    authToken: env.SENTRY_AUTH_TOKEN,
    widenClientFileUpload: true,
    reactComponentAnnotation: { enabled: true },
    disableLogger: true,
    automaticVercelMonitors: true
});

export default composedConfig;
