// src/providers/app-provider.tsx
import type { PropsWithChildren } from 'react';

import { LocaleProvider } from '@/providers/locale-provider';
import NotificationProvider from '@/providers/notification-provider';
import { ThemeProvider } from '@/providers/theme-provider';
import { TRPCReactProvider } from '@/trpc/react';

type AppProviderProps = PropsWithChildren<{
    locale: string;
    messages: Record<string, unknown>;
    timeZone?: string;
}>;

const AppProvider = ({ children, locale, messages, timeZone }: AppProviderProps) => (
    <TRPCReactProvider>
        <ThemeProvider>
            <LocaleProvider
                locale={locale}
                messages={messages}
                timeZone={timeZone}
            >
                <NotificationProvider>{children}</NotificationProvider>
            </LocaleProvider>
        </ThemeProvider>
    </TRPCReactProvider>
);

export default AppProvider;
