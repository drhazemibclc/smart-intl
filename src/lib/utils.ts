import { env } from 'node:process';

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const getLocalePath = (path: string, locale: string | string[] | undefined) => {
    const currentLocale = Array.isArray(locale) ? locale[0] : locale;
    if (currentLocale) {
        return `/${currentLocale}${path}`;
    }
    // Fallback to the path without locale if it's not present
    return path;
};

export function getBaseURL() {
    if (typeof window !== 'undefined') {
        return window.location.origin;
    }
    return env['NEXT_PUBLIC_SITE_URL'] ?? 'http://localhost:3000';
}

export function replaceUrlSize(url: string, size: '4x' | '2x' | 'thumbnail' | 'original' = '2x') {
    return url.replace(/(4x|3x|2x|thumbnail|original)$/i, size);
}

export function parseNickname(address: string, nickname?: string | null) {
    return nickname ?? `${address.substring(0, 8)}...`;
}

export function msToCountdown(ms: number) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const mimeTypes = {
    // Images
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    webp: 'image/webp',
    bmp: 'image/bmp',
    svg: 'image/svg+xml',

    // Videos
    mp4: 'video/mp4',
    webm: 'video/webm',
    ogg: 'video/ogg',
    mov: 'video/quicktime',
    avi: 'video/x-msvideo',
    mkv: 'video/x-matroska',
    m4v: 'video/x-m4v'
} as const;

export function getEdition(collectionNo: string) {
    const collection = Number(collectionNo);

    if (collection >= 101 && collection <= 108) {
        return '1st';
    }
    if (collection >= 109 && collection <= 116) {
        return '2nd';
    }
    if (collection >= 117 && collection <= 120) {
        return '3rd';
    }
    return null;
}
