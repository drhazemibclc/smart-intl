'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEnvelope } from 'react-icons/fa6';

import CheckboxField from '@/components/common/form/checkbox-field';
import EmailField from '@/components/common/form/email-field';
import InputField from '@/components/common/form/input-field';
import PasswordField from '@/components/common/form/password-field';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { APP_ROUTES, DEFAULT_AUTHENTICATED_REDIRECT_ROUTE } from '@/constants/app-routes';
import { authClient } from '@/lib/auth-client';
import { cn } from '@/lib/utils';
import { type SignUpInput, SignUpSchema } from '@/schemas/auth';

interface SignUpFormProps {
    callbackUrl?: string;
}

export default function SignUpForm({ callbackUrl = DEFAULT_AUTHENTICATED_REDIRECT_ROUTE }: SignUpFormProps) {
    const [isLoading, setLoading] = useState(false);

    const form = useForm<SignUpInput>({
        resolver: zodResolver(SignUpSchema),
        defaultValues: {
            name: '',
            email: '',
            password: ''
        }
    });

    const onSubmit = async (values: SignUpInput) => {
        try {
            setLoading(true);

            await authClient.signUp.email(
                {
                    ...values,
                    callbackURL: callbackUrl
                },
                {
                    onError(context) {
                        const errorMessage = context.error.message || 'An unknown error occurred';

                        toast.error(errorMessage);
                    },
                    onSuccess() {
                        toast.success('Account created successfully!');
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
                <InputField
                    control={form.control}
                    label='Full Name'
                    name='name'
                />

                <EmailField
                    control={form.control}
                    label='Email'
                    name='email'
                />

                <PasswordField
                    control={form.control}
                    label='Password'
                    name='password'
                />

                <div className='flex items-center space-x-2'>
                    <CheckboxField
                        control={form.control}
                        label=''
                        name='agree_to_terms'
                    />
                    <Label
                        className={cn(
                            'font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                            { 'text-destructive': form.formState.errors.agree_to_terms }
                        )}
                        htmlFor='terms_and_conditions'
                    >
                        I agree the <Link href={'#'}>terms and conditions</Link>
                    </Label>
                </div>

                <Button
                    className='w-full'
                    isLoading={isLoading}
                    type='submit'
                >
                    <FaEnvelope className='mr-2 h-4 w-4' />
                    Create an account
                </Button>
            </form>

            <div className='text-center text-sm'>
                Already have an account?{' '}
                <Link
                    className='font-medium text-primary underline-offset-4 hover:underline'
                    href={APP_ROUTES.AUTH.SIGN_IN}
                >
                    Sign In
                </Link>
            </div>
        </Form>
    );
}
