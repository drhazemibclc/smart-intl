import { postRouter } from '@/server/api/routers/post';
import { createCallerFactory, createTRPCRouter, protectedProcedure, publicProcedure } from '@/server/api/trpc';

import { adminRouter } from './routers/Admin.router';
import { appointmentRouter } from './routers/Appointment.router';
import { authRouter } from './routers/auth.route';
import { doctorRouter } from './routers/Doctor.router';
import { healthRouter } from './routers/Health';
import { medicalRecordsRouter } from './routers/MedicalRecords.router';
import { patientRouter } from './routers/Patient.router';
import { paymentsRouter } from './routers/Payment.router';
import { staffRouter } from './routers/Staff.router';
import { vitalSignsRouter } from './routers/VitalSigns.router';

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
    auth: authRouter,
    healthCheck: publicProcedure.query(() => {
        return 'OK';
    }),
    privateData: protectedProcedure.query(({ ctx }) => {
        return {
            message: 'This is private',
            user: ctx.session.user
        };
    }),
    vitalSigns: vitalSignsRouter,
    staff: staffRouter,
    payment: paymentsRouter,
    patient: patientRouter,
    medicalRecords: medicalRecordsRouter,
    doctor: doctorRouter,
    appointment: appointmentRouter,
    admin: adminRouter,
    health: healthRouter,
    post: postRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
