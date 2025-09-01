import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

import { routing } from '@/i18n/routing';

export default getRequestConfig(async ({ locale }) => {
    type Locale = (typeof routing.locales)[number];

    // Validate that the incoming `locale` parameter is valid
    if (!locale || !routing.locales.includes(locale as Locale)) notFound();

    return {
        locale,
        messages: (await import(`./messages/${locale}.json`)).default
    };
});
