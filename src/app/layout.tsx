import '@/styles/globals.css';

import type { Metadata } from 'next';

import { cn } from '@/lib/utils';
import { geistMono, geistSans, satoshi } from '@/styles/fonts';
import { TRPCReactProvider } from '@/trpc/react';

export const metadata: Metadata = {
    title: 'Smart Clinic',
    description: 'Your health, our priority.',
    icons: [{ rel: 'icon', url: '/favicon.ico' }]
};
type Props = {
    children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
    const fontClasses = cn(geistSans.variable, geistMono.variable, satoshi.variable, 'antialiased');

    return (
        <html
            lang='en'
            suppressHydrationWarning
        >
            <body className={fontClasses}>
                <TRPCReactProvider>{children}</TRPCReactProvider>
            </body>
        </html>
    );
}
