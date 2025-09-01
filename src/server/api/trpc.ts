// src/server/api/trpc.ts

import { initTRPC, TRPCError } from '@trpc/server';
import z, { ZodError } from 'zod';

import { transformer } from '@/trpc/shared';
import { checkRole } from '@/utils/roles';

import type { Context } from './context';

const t = initTRPC.context<Context>().create({
    transformer,
    errorFormatter({ shape, error }) {
        return {
            ...shape,
            data: {
                ...shape.data,
                zodError:
                    error.code === 'BAD_REQUEST' && error.cause instanceof ZodError
                        ? z.treeifyError(error.cause)
                        : null,
                message: error instanceof TRPCError ? error.message : 'An unexpected error occurred'
            }
        };
    }
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;

const timingMiddleware = t.middleware(async ({ next }) => {
    const _start = Date.now();
    if (t._config.isDev) {
        await new Promise(r => setTimeout(r, Math.floor(Math.random() * 400) + 100));
    }
    const result = await next();
    return result;
});

export const publicProcedure = t.procedure.use(timingMiddleware);

export const protectedProcedure = t.procedure.use(timingMiddleware).use(({ ctx, next }) => {
    if (!ctx.session?.session.userId) throw new TRPCError({ code: 'UNAUTHORIZED' });
    return next({
        ctx: { session: { ...ctx.session, user: ctx.session } }
    });
});

export const adminProcedure = t.procedure.use(timingMiddleware).use(async ({ next, ctx }) => {
    const userId = ctx.session?.user?.id;
    if (!userId || !(await checkRole(ctx.session, 'ADMIN'))) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'You must be an admin' });
    }
    return next({ ctx });
});
