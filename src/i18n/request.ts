import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

import siteConfig from '@/lib/config';

// Stronger type for messages
export type LocaleMessages = Record<string, string | Record<string, unknown>>;

// Explicitly load only supported locales
const loadLocaleDictionary = async (locale: string): Promise<LocaleMessages> => {
    switch (locale) {
        case 'en': {
            const messages = await import('../../messages/en.json');
            return messages.default;
        }
        case 'ar': {
            const messages = await import('../../messages/ar.json');
            return messages.default;
        }
        default:
            throw new Error(`Unsupported locale: ${locale}`);
    }
};

export default getRequestConfig(async ( ) => {
    const store = await cookies();
    const locale = store.get('locale')?.value || 'en';

    // const locale = hasLocale(routing.locales, requested) ? requested : locale;

    const messages = await loadLocaleDictionary(locale);

    return {
        messages,
        timeZone: siteConfig.locale.timeZone,
        locale
    };
});
