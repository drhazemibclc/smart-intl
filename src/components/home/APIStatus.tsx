// components/home/APIStatus.tsx
'use client';

import { useEffect } from 'react';

import { trpc } from '@/trpc/react';

interface APIStatusProps {
    initialData: string; // The `initialData` prop should directly match the query's return type
    translations: {
        checking: string;
        connected: string;
        disconnected: string;
    };
}

export function APIStatus({ initialData, translations }: APIStatusProps) {
    const { data, isLoading, refetch } = trpc.healthCheck.useQuery(undefined, {
        // Pass the initialData string directly here
        initialData,
        staleTime: Number.POSITIVE_INFINITY
    });

    useEffect(() => {
        const interval = setInterval(() => {
            refetch();
        }, 30000);
        return () => clearInterval(interval);
    }, [refetch]);

    const statusText = isLoading ? translations.checking : data ? translations.connected : translations.disconnected;
    const statusColor = isLoading ? 'bg-yellow-500' : data ? 'bg-green-500' : 'bg-red-500';

    return (
        <div className='flex items-center gap-2'>
            <span className={`h-3 w-3 rounded-full ${statusColor}`} />
            <span className='text-muted-foreground text-sm'>{statusText}</span>
        </div>
    );
}
