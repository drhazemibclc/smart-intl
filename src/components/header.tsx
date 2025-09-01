'use client';

import { Building2, Globe, GraduationCap, Home, Menu, Phone, Settings, X } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Link, usePathname } from '@/i18n/navigation';

const Header = () => {
    const t = useTranslations('navigation');
    const headerT = useTranslations('header');
    const locale = useLocale();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigationItems = [
        { href: '/', label: t('home'), icon: Home },
        { href: '/about', label: t('about'), icon: Building2 },
        { href: '/services', label: t('services'), icon: Settings },
        { href: '/contact', label: t('contact'), icon: Phone }
    ];

    const languages = [
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'ar', name: 'العربية', flag: '🇸🇦' }
    ];

    const nextLanguage = languages.find(lang => lang.code !== locale);

    const handleLanguageChange = () => {
        // This will be handled by the Link component
        setIsMobileMenuOpen(false);
    };

    const isActive = (href: string) => {
        if (href === '/') {
            return pathname === '/' || pathname === `/${locale}`;
        }
        return pathname === href || pathname === `/${locale}${href}`;
    };

    return (
        <>
            {/* Header */}
            <header
                className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
                    isScrolled
                        ? 'border-gray-100 border-b bg-white/95 shadow-lg backdrop-blur-md'
                        : 'bg-white/90 backdrop-blur-sm'
                }`}
            >
                <div className='w-full px-6 sm:px-8 lg:px-12'>
                    <div className='flex h-28 items-center justify-between'>
                        {/* Logo and University Name */}
                        <div className='flex flex-shrink-0 items-center space-x-6'>
                            <div className='relative'>
                                <div className='flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white shadow-2xl'>
                                    <Image
                                        alt='HNU Logo'
                                        className='rounded-2xl'
                                        height={100}
                                        src='/logo.png'
                                        width={100}
                                    />
                                </div>
                                <div className='-top-3 -right-3 absolute h-6 w-6 animate-pulse rounded-full border-4 border-white bg-green-500 shadow-lg' />
                                <div className='-bottom-2 -left-2 absolute h-4 w-4 rounded-full border-2 border-white bg-blue-500 shadow-md' />
                            </div>
                            <div className='hidden sm:block'>
                                <h1 className='bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text font-bold text-3xl text-transparent leading-tight'>
                                    {headerT('university_name')}
                                </h1>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className='mx-8 hidden flex-1 items-center justify-center space-x-1 lg:flex'>
                            {navigationItems.map(item => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        className={`group relative flex-shrink-0 rounded-xl px-4 py-3 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 ${
                                            isActive(item.href)
                                                ? 'border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm'
                                                : 'text-gray-700 hover:text-blue-700'
                                        }`}
                                        href={item.href}
                                        key={item.href}
                                    >
                                        <div className='flex items-center space-x-2'>
                                            <Icon
                                                className={`h-4 w-4 transition-all duration-300 group-hover:scale-110 ${
                                                    isActive(item.href) ? 'text-blue-600' : 'text-gray-500'
                                                }`}
                                            />
                                            <span className='whitespace-nowrap font-medium text-sm'>{item.label}</span>
                                        </div>
                                        {isActive(item.href) && (
                                            <div className='-translate-x-1/2 absolute bottom-2 left-1/2 h-2 w-2 transform rounded-full bg-blue-600 shadow-sm' />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Right Section */}
                        <div className='flex flex-shrink-0 items-center space-x-4'>
                            {/* Language Toggle Button - Desktop */}
                            <Link
                                href={pathname}
                                locale={nextLanguage?.code || 'en'}
                                onClick={handleLanguageChange}
                            >
                                <Button
                                    className='hidden items-center space-x-3 rounded-xl border-2 border-gray-200 px-6 py-3 shadow-sm transition-all duration-300 hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md md:flex'
                                    size='lg'
                                    variant='outline'
                                >
                                    <Globe className='h-5 w-5 text-gray-600' />
                                    <span className='text-xl'>{nextLanguage?.flag}</span>
                                    <span className='font-semibold text-base text-gray-700'>
                                        {nextLanguage?.code.toUpperCase()}
                                    </span>
                                </Button>
                            </Link>

                            {/* Mobile Menu Button */}
                            <Sheet
                                onOpenChange={setIsMobileMenuOpen}
                                open={isMobileMenuOpen}
                            >
                                <SheetTrigger asChild>
                                    <Button
                                        className='h-12 w-12 rounded-xl p-3 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 lg:hidden'
                                        size='lg'
                                        variant='ghost'
                                    >
                                        <Menu className='h-6 w-6 text-gray-700' />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent
                                    className='w-full p-0 sm:w-[450px]'
                                    side='right'
                                >
                                    <div className='flex h-full flex-col'>
                                        {/* Header */}
                                        <SheetHeader className='border-gray-100 border-b px-8 py-6'>
                                            <div className='flex items-center justify-between'>
                                                <SheetTitle className='text-left font-bold text-gray-900 text-xl'>
                                                    {headerT('menu')}
                                                </SheetTitle>
                                                <Button
                                                    className='h-10 w-10 rounded-xl p-0 hover:bg-gray-100'
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    size='sm'
                                                    variant='ghost'
                                                >
                                                    <X className='h-5 w-5' />
                                                </Button>
                                            </div>
                                        </SheetHeader>

                                        {/* Navigation */}
                                        <div className='flex-1 px-8 py-8'>
                                            <nav className='space-y-3'>
                                                {navigationItems.map(item => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <Link
                                                            className={`flex items-center space-x-4 rounded-2xl p-5 transition-all duration-300 ${
                                                                isActive(item.href)
                                                                    ? 'border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm'
                                                                    : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700'
                                                            }`}
                                                            href={item.href}
                                                            key={item.href}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                            <div
                                                                className={`rounded-xl p-3 ${
                                                                    isActive(item.href)
                                                                        ? 'bg-blue-100 text-blue-600'
                                                                        : 'bg-gray-100 text-gray-600'
                                                                }`}
                                                            >
                                                                <Icon className='h-6 w-6' />
                                                            </div>
                                                            <span className='font-semibold text-xl'>{item.label}</span>
                                                            {isActive(item.href) && (
                                                                <div className='ml-auto h-3 w-3 rounded-full bg-blue-600 shadow-sm' />
                                                            )}
                                                        </Link>
                                                    );
                                                })}
                                            </nav>

                                            {/* Language Button */}
                                            <div className='mt-10 border-gray-100 border-t pt-8'>
                                                <h3 className='mb-6 font-semibold text-gray-500 text-sm uppercase tracking-wider'>
                                                    {headerT('language')}
                                                </h3>
                                                <Link
                                                    className='w-full'
                                                    href={pathname}
                                                    locale={nextLanguage?.code || 'en'}
                                                    onClick={() => {
                                                        handleLanguageChange();
                                                        setIsMobileMenuOpen(false);
                                                    }}
                                                >
                                                    <Button
                                                        className='h-auto w-full justify-start rounded-2xl border-2 p-5 hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50'
                                                        size='lg'
                                                        variant='outline'
                                                    >
                                                        <span className='mr-4 text-3xl'>{nextLanguage?.flag}</span>
                                                        <div className='text-left'>
                                                            <div className='font-semibold text-lg'>
                                                                {nextLanguage?.name}
                                                            </div>
                                                            <div className='font-medium text-sm opacity-90'>
                                                                {nextLanguage?.code.toUpperCase()}
                                                            </div>
                                                        </div>
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className='border-gray-100 border-t bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6'>
                                            <div className='text-center'>
                                                <div className='mb-3 flex items-center justify-center space-x-3'>
                                                    <div className='flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg'>
                                                        <GraduationCap className='h-4 w-4 text-white' />
                                                    </div>
                                                    <span className='font-bold text-gray-900 text-lg'>HNU</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </header>

            {/* Spacer to prevent content from going under fixed header */}
            <div className='h-28' />
        </>
    );
};

export default Header;
