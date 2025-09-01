/* eslint-disable no-console */
import { DateTime } from 'luxon';

import pc from '@/server/api/common/pc';
import type { ILogger } from '@/types/logger';

export class Logger implements ILogger {
    constructor(readonly _context: string) {}

    // ===== INSTANCE METHODS =====
    log(...messages: unknown[]): void {
        Logger.logMessage('log', this._context, messages, pc.green);
    }

    debug(...messages: unknown[]): void {
        Logger.logMessage('debug', this._context, messages, pc.yellow);
    }

    error(...messages: unknown[]): void {
        Logger.logMessage('error', this._context, messages, pc.red);
    }

    info(...messages: unknown[]): void {
        Logger.logMessage('info', this._context, messages, pc.cyan);
    }

    // ===== STATIC METHODS =====
    public static log(context: string, ...messages: unknown[]): void {
        Logger.logMessage('log', context, messages, pc.green);
    }

    public static debug(context: string, ...messages: unknown[]): void {
        Logger.logMessage('debug', context, messages, pc.yellow);
    }

    public static error(context: string, ...messages: unknown[]): void {
        Logger.logMessage('error', context, messages, pc.red);
    }

    public static info(context: string, ...messages: unknown[]): void {
        Logger.logMessage('info', context, messages, pc.cyan);
    }

    private static logMessage(
        type: 'log' | 'debug' | 'info' | 'error',
        context: string,
        messages: unknown[],
        colorFn: (s: string) => string
    ): void {
        if (process.env.NODE_ENV !== 'production' || type !== 'debug') {
            const timestamp = DateTime.now().toLocaleString(DateTime.DATETIME_FULL);
            const prefix = colorFn(`[${type.toUpperCase()} - ${timestamp} - ${pc.yellow(context)}]:`);
            console[type === 'debug' ? 'log' : type](prefix, ...messages);
        }
    }
}
