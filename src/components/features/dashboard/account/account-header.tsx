import type { User } from 'better-auth';
import { LuCamera } from 'react-icons/lu';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getNameInitials } from '@/utils/get-name-initials';

interface AccountHeaderProps {
    user?: User | null;
}

export function AccountHeader({ user }: AccountHeaderProps) {
    return (
        <Card>
            <CardContent className='pt-6'>
                <div className='flex flex-col items-start gap-6 sm:flex-row sm:items-center'>
                    <div className='relative'>
                        <Avatar className='h-24 w-24 sm:h-32 sm:w-32'>
                            <AvatarImage
                                alt={user?.name}
                                src={user?.image || '/placeholder.svg'}
                            />
                            <AvatarFallback className='text-lg sm:text-xl'>
                                {getNameInitials(user?.name || '')}
                            </AvatarFallback>
                        </Avatar>
                        <Button
                            className='-bottom-2 -right-2 absolute h-8 w-8 rounded-full'
                            size='icon'
                            variant='outline'
                        >
                            <LuCamera className='h-4 w-4' />
                        </Button>
                    </div>

                    <div className='flex-1 space-y-2'>
                        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
                            <h1 className='font-bold text-2xl sm:text-3xl'>{user?.name}</h1>
                        </div>

                        <p className='text-muted-foreground'>{user?.email}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
