import { getTranslations } from 'next-intl/server';

import { APIStatus } from '@/components/home/APIStatus';
import { ClinicPoster } from '@/components/home/ClinicPoster';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { FinalCTA } from '@/components/home/FinalCTA';
import { Footer } from '@/components/home/Footer';
import { Header } from '@/components/home/Header';
import { HeroSection } from '@/components/home/HeroSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { api } from '@/trpc/server';

export default async function HomePage() {
    const t = await getTranslations('HomePage');
    // Fetch translations and messages on the server
    // const messages = await getMessages();

    // Fetch API status on the server
    const data = await api.healthCheck();

    return (
        <main className='flex min-h-screen flex-col bg-gradient-to-b from-white via-slate-50 to-slate-100'>
            <Header />
            <HeroSection />

            {/* Clinic Poster Section */}
            <section className='container mx-auto max-w-5xl px-4 py-12'>
                <div className='rounded-2xl border bg-card/70 p-6 shadow-md backdrop-blur-sm'>
                    <ClinicPoster />

                    <div className='mt-8 rounded-xl border bg-white/90 p-6 shadow-sm'>
                        <h2 className='mb-4 font-semibold text-gray-800 text-xl tracking-tight'>
                            {t('apiStatus.title') || 'System Status'}
                        </h2>
                        <APIStatus
                            initialData={data}
                            translations={{
                                checking: t('apiStatus.checking') || 'Checking system status...',
                                connected: t('apiStatus.healthy') || 'All systems are operational.',
                                disconnected: t('apiStatus.unhealthy') || 'Some services are experiencing issues.'
                            }}
                        />
                    </div>
                </div>
            </section>

            <FeaturesSection />
            <TestimonialsSection />
            <FinalCTA />
            <Footer />
        </main>
    );
}
