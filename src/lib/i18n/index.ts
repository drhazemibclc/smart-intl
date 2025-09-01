// src/lib/i18n/index.ts
import siteConfig from '@/lib/config';

export type LocaleMessages = Record<string, string | Record<string, unknown>>;

/**
 * Dynamically loads locale messages for Next-Intl
 * @param locale - Locale code ('en', 'ar', etc.)
 * @returns JSON object containing messages for the locale
 */
export const loadLocaleDictionary = async (locale: string): Promise<LocaleMessages> => {
    // Default English messages
    if (locale === 'en') {
        const messages = await import('../../../messages/en.json');
        return messages.default;
    }

    // Supported locales in siteConfig
    if (siteConfig.locale.locales.includes(locale)) {
        try {
            const messages = await import(`../../messages/${locale}.json`);
            return messages.default;
        } catch (err) {
            console.warn(`Could not load messages for locale "${locale}"`, err);
            // fallback to English
            const messages = await import('../../../messages/en.json');
            return messages.default;
        }
    }

    throw new Error(`Unsupported locale: ${locale}`);
};
