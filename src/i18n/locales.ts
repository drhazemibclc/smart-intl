// src/i18n/locales.ts

const defaultLocaleConfig = {
    code: 'en',
    localName: 'English',
    name: 'English',
    langDir: 'ltr',
    dateFormat: 'MM/DD/YYYY',
    hrefLang: 'en',
    enabled: true,
    default: true
};

const locales = [
    defaultLocaleConfig,
    {
        code: 'ar',
        localName: 'العربية',
        name: 'Arabic',
        langDir: 'rtl', // Right-to-left for Arabic
        dateFormat: 'DD/MM/YYYY',
        hrefLang: 'ar',
        enabled: true,
        default: false
    }
];

// ✅ Enabled locales only
const availableLocales = locales.filter(locale => locale.enabled);

// ✅ List of codes like ["en", "ar"]
const availableLocaleCodes = availableLocales.map(locale => locale.code);

// ✅ Default locale (English)
const defaultLocale = availableLocales.find(locale => locale.default) || defaultLocaleConfig;

// ✅ Map for quick access { en: {...}, ar: {...} }
const availableLocalesMap = Object.fromEntries(locales.map(locale => [locale.code, locale]));

// ✅ All supported codes (enabled + disabled if any in future)
const allLocaleCodes = locales.map(locale => locale.code);

// ✅ Prefix strategy: "as-needed", "always", or "never"
const localePrefix = 'as-needed';

export { allLocaleCodes, availableLocaleCodes, availableLocales, availableLocalesMap, defaultLocale, localePrefix };
