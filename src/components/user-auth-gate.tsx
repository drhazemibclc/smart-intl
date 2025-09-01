import { headers } from 'next/headers';

import { auth } from '@/lib/auth/auth-server';

type UserGateProps = {
    children: (isAdministratorUser: boolean) => React.ReactNode;
};

export async function UserAuthGate({ children }: UserGateProps) {
    const session = await auth.api.getSession({
        headers: await headers()
    });
    const isAdministratorUser = !!session?.user;

    return <>{children(isAdministratorUser)}</>;
}
