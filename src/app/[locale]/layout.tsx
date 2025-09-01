import '@/styles/globals.css';

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import type React from 'react';
import { Toaster } from 'sonner';

import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { createAlternates } from '@/lib/utils/metadata';
import { geistMono, geistSans, satoshi } from '@/styles/fonts';
import { TRPCReactProvider } from '@/trpc/react';
import { getUrl } from '@/trpc/shared';

type Params = { locale: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    return {
        title: 'Smart Clinic',
        metadataBase: new URL(getUrl()),
        alternates: createAlternates('/', locale)
    };
}

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<Params>;
}) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    setRequestLocale(locale);
    const messages = await getMessages({ locale });

    const fontClasses = cn(geistSans.variable, geistMono.variable, satoshi.variable, 'antialiased');

    return (
        <html
            lang={locale}
            suppressHydrationWarning
        >
            <body className={fontClasses}>
                <ThemeProvider
                    attribute='class'
                    defaultTheme='system'
                    disableTransitionOnChange
                    enableSystem
                >
                    <NextIntlClientProvider
                        locale={locale}
                        messages={messages}
                    >
                        <TRPCReactProvider>{children}</TRPCReactProvider>
                    </NextIntlClientProvider>
                </ThemeProvider>
                <Toaster />
            </body>
        </html>
    );
}
