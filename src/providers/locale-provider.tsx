// src/providers/locale-provider.tsx
import { NextIntlClientProvider } from 'next-intl';
import type { FC, PropsWithChildren } from 'react';

type LocaleProviderProps = PropsWithChildren<{
    locale: string;
    messages: Record<string, unknown>;
    timeZone?: string;
}>;

export const LocaleProvider: FC<LocaleProviderProps> = ({ children, locale, messages, timeZone }) => {
    return (
        <NextIntlClientProvider
            locale={locale}
            messages={messages}
            timeZone={timeZone}
        >
            {children}
        </NextIntlClientProvider>
    );
};
