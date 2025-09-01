import { FaGithub } from 'react-icons/fa6';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

const HeroSection = () => (
    <section className='w-full bg-gradient-to-b from-background to-muted py-12 md:py-24 lg:py-32 xl:py-48'>
        <div className='container px-4 md:px-6'>
            <div className='flex flex-col items-center space-y-4 text-center'>
                <div className='space-y-2'>
                    <h1 className='font-bold text-3xl tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none'>
                        Next15 Boilerplate
                    </h1>
                    <p className='mx-auto max-w-[700px] text-muted-foreground md:text-xl'>
                        A developer-friendly starter code for Next.js projects, built with Shadcn UI, Tailwind CSS,
                        TypeScript, and more.
                    </p>
                </div>
                <div className='flex flex-col gap-4 sm:flex-row'>
                    <Button
                        asChild
                        size='lg'
                    >
                        <Link
                            href='https://github.com/er-santosh/nextjs-boilerplate'
                            rel='noreferrer'
                            target='_blank'
                        >
                            <FaGithub className='mr-2 h-4 w-4' />
                            View on GitHub
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size='lg'
                        variant='outline'
                    >
                        <Link
                            href='https://github.com/er-santosh/nextjs-boilerplate'
                            rel='noreferrer'
                            target='_blank'
                        >
                            Documentation
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    </section>
);

export default HeroSection;
