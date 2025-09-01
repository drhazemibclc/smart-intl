import { redirect } from 'next/navigation';

import { getSession } from '@/lib/auth/auth-server';

export default async function DashboardPage() {
    const session = await getSession();

    if (!session?.user) {
        redirect('/en/login');
    }

    return (
        <div className='container mx-auto p-6'>
            <h1 className='mb-4 font-bold text-2xl'>Dashboard</h1>
            <p>Welcome, {session.user.email}</p>
        </div>
    );
}
