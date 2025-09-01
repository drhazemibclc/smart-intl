'use client';

import { Toaster } from 'sonner';

import { TOAST_DURATION_MS } from '@/constants/ui';

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: Readonly<AuthLayoutProps>) {
    return (
        <>
            {children}
            <Toaster
                closeButton
                expand={false}
                position={'bottom-right'}
                toastOptions={{
                    duration: TOAST_DURATION_MS
                }}
                visibleToasts={1}
            />
        </>
    );
}
