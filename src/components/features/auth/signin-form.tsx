'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEnvelope } from 'react-icons/fa6';

import CheckboxField from '@/components/common/form/checkbox-field';
import EmailField from '@/components/common/form/email-field';
import PasswordField from '@/components/common/form/password-field';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { APP_ROUTES, DEFAULT_AUTHENTICATED_REDIRECT_ROUTE } from '@/constants/app-routes';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { type SignInInput, SignInSchema } from '@/schemas/auth';

interface SignInFormProps {
    callbackUrl?: string;
}

export default function SignInForm({ callbackUrl = DEFAULT_AUTHENTICATED_REDIRECT_ROUTE }: SignInFormProps) {
    const [isLoading, setLoading] = useState(false);

    const form = useForm<SignInInput>({
        resolver: zodResolver(SignInSchema),
        defaultValues: {
            email: '',
            password: '',
            remember_me: false
        }
    });

    const onSubmit = async (values: SignInInput) => {
        try {
            setLoading(true);

            await authClient.signIn.email(
                {
                    ...values,
                    rememberMe: values.remember_me,
                    callbackURL: callbackUrl
                },
                {
                    onError(context) {
                        const errorMessage = context.error.message || 'An unknown error occurred';

                        toast.error(errorMessage);
                    },
                    onSuccess() {
                        toast.success('Sign in successful');
                    }
                }
            );
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';

            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form {...form}>
            <form
                className='space-y-4'
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <EmailField
                    control={form.control}
                    label='Email'
                    name='email'
                />

                <div className='space-y-2'>
                    <div className='flex items-center justify-between'>
                        <Label htmlFor='password'>Password</Label>
                        <Link
                            className='font-medium text-primary text-sm underline-offset-4 hover:underline'
                            href={APP_ROUTES.AUTH.FORGOT_PASSWORD}
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <PasswordField
                        control={form.control}
                        name='password'
                    />
                    <CheckboxField
                        control={form.control}
                        label='Remember me'
                        name='remember_me'
                    />
                </div>

                <Button
                    className={cn('w-full')}
                    isLoading={isLoading}
                    type='submit'
                >
                    <FaEnvelope className='mr-2 h-4 w-4' />
                    Sign In with Email
                </Button>
            </form>

            <div className='text-center text-sm'>
                Don&apos;t have an account?{' '}
                <Link
                    className='font-medium text-primary underline-offset-4 hover:underline'
                    href={APP_ROUTES.AUTH.SIGN_UP}
                >
                    Sign Up
                </Link>
            </div>
        </Form>
    );
}
