import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
    locales: ['en', 'ar'], // <-- your supported locales
    defaultLocale: 'en'
});

export async function middleware(req: NextRequest) {
    // Handle internationalization only
    return intlMiddleware(req);
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
};
