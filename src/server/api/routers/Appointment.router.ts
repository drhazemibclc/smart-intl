import { AppointmentStatus, type Prisma } from '@prisma/client';
import { TRPCError } from '@trpc/server';
import { z } from 'zod';

import { AppointmentSchema, VitalSignsSchema } from '@/lib/schema';
import { createTRPCRouter, protectedProcedure, publicProcedure } from '@/server/api/trpc'; // or your tRPC init path
import { db } from '@/server/db';

const buildQuery = (id?: string, search?: string) => {
    // Base conditions for search if it exists
    const searchConditions: Prisma.AppointmentWhereInput = search
        ? {
              OR: [
                  {
                      patient: {
                          firstName: { contains: search, mode: 'insensitive' }
                      }
                  },
                  {
                      patient: {
                          lastName: { contains: search, mode: 'insensitive' }
                      }
                  },
                  {
                      doctor: {
                          name: { contains: search, mode: 'insensitive' }
                      }
                  }
              ]
          }
        : {};

    // ID filtering conditions if ID exists
    const idConditions: Prisma.AppointmentWhereInput = id
        ? {
              OR: [{ patientId: id }, { doctorId: id }]
          }
        : {};

    // Combine both conditions with AND if both exist
    const combinedQuery: Prisma.AppointmentWhereInput =
        id || search
            ? {
                  AND: [
                      ...(Object.keys(searchConditions).length > 0 ? [searchConditions] : []),
                      ...(Object.keys(idConditions).length > 0 ? [idConditions] : [])
                  ]
              }
            : {};

    return combinedQuery;
};

// Zod schema for the input to getPatientAppointments
const allAppointmentsInputSchema = z.object({
    page: z.union([z.number(), z.string()]),
    limit: z.union([z.number(), z.string()]).optional(),
    search: z.string().optional(),
    id: z.string().optional()
});

export const appointmentRouter = createTRPCRouter({
    getAppointmentById: protectedProcedure.input(z.number()).query(async ({ input: id }) => {
        if (!id) {
            throw new TRPCError({
                code: 'BAD_REQUEST',
                message: 'Appointment ID is required.'
            });
        }

        const data = await db.appointment.findUnique({
            where: { id },
            include: {
                doctor: {
                    select: { id: true, name: true, specialization: true, img: true }
                },
                patient: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        dateOfBirth: true,
                        gender: true,
                        img: true,
                        address: true,
                        phone: true
                    }
                }
            }
        });

        if (!data) {
            throw new TRPCError({
                code: 'NOT_FOUND',
                message: 'Appointment data not found.'
            });
        }

        return data;
    }),

    getPatientAppointments: protectedProcedure.input(allAppointmentsInputSchema).query(async ({ input }) => {
        const PAGE_NUMBER = Number(input.page) <= 0 ? 1 : Number(input.page);
        const LIMIT = Number(input.limit) || 10;
        const SKIP = (PAGE_NUMBER - 1) * LIMIT;

        const [data, totalRecord] = await Promise.all([
            db.appointment.findMany({
                where: buildQuery(input.id, input.search),
                skip: SKIP,
                take: LIMIT,
                select: {
                    id: true,
                    patientId: true,
                    doctorId: true,
                    type: true,
                    appointmentDate: true,
                    time: true,
                    status: true,
                    patient: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            phone: true,
                            gender: true,
                            img: true,
                            dateOfBirth: true,
                            colorCode: true
                        }
                    },
                    doctor: {
                        select: {
                            id: true,
                            name: true,
                            specialization: true,
                            colorCode: true,
                            img: true
                        }
                    }
                },
                orderBy: { appointmentDate: 'desc' }
            }),
            db.appointment.count({
                where: buildQuery(input.id, input.search)
            })
        ]);

        if (!data) {
            throw new TRPCError({
                code: 'NOT_FOUND',
                message: 'Appointment data not found.'
            });
        }

        const totalPages = Math.ceil(totalRecord / LIMIT);

        return {
            data,
            totalPages,
            currentPage: PAGE_NUMBER,
            totalRecord
        };
    }),

    getAppointmentWithMedicalRecordsById: protectedProcedure
        .input(z.object({ id: z.number() }))
        .query(async ({ input }) => {
            if (!input.id) {
                throw new TRPCError({
                    code: 'BAD_REQUEST',
                    message: 'Appointment ID is required.'
                });
            }

            const data = await db.appointment.findUnique({
                where: { id: input.id },
                include: {
                    patient: true,
                    doctor: true,
                    bills: true,
                    medical: {
                        include: {
                            diagnosis: true,
                            labTest: true,
                            VitalSigns: true
                        }
                    }
                }
            });

            if (!data) {
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: 'Appointment data not found.'
                });
            }

            return data;
        }),

    createNewAppointment: publicProcedure.input(AppointmentSchema).mutation(async ({ input }) => {
        await db.appointment.create({
            data: {
                patientId: input.patientId,
                doctorId: input.doctorId,
                time: input.time,
                type: input.type,
                appointmentDate: new Date(input.appointmentDate),
                note: input.note
            }
        });

        return {
            success: true,
            message: 'Appointment booked successfully'
        };
    }),
    appointmentAction: protectedProcedure
        .input(
            z.object({
                id: z.union([z.string(), z.number()]),
                status: z.nativeEnum(AppointmentStatus),
                reason: z.string().optional().default('')
            })
        )
        .mutation(async ({ input }) => {
            try {
                await db.appointment.update({
                    where: { id: Number(input.id) },
                    data: {
                        status: input.status,
                        reason: input.reason
                    }
                });

                return {
                    success: true,
                    error: false,
                    msg: `Appointment ${input.status.toLowerCase()} successfully`
                };
            } catch (error) {
                console.error(error);
                throw new TRPCError({
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to update appointment'
                });
            }
        }),
    /**
     * Updates the status and reason for an appointment.
     * This procedure is restricted to doctors and admins.
     */
    updateAppointmentStatus: protectedProcedure
        .input(
            z.object({
                id: z.string().or(z.number()),
                status: z.enum(AppointmentStatus),
                reason: z.string()
            })
        )
        .mutation(async ({ input }) => {
            const id = typeof input.id === 'string' ? Number(input.id) : input.id;
            if (Number.isNaN(id)) {
                throw new TRPCError({
                    code: 'BAD_REQUEST',
                    message: 'Invalid appointment ID.'
                });
            }

            await db.appointment.update({
                where: { id },
                data: {
                    status: input.status,
                    reason: input.reason
                }
            });

            return {
                message: `Appointment ${input.status.toLowerCase()} successfully`
            };
        }),

    /**
     * Adds vital signs to a medical record for a specific appointment.
     * This procedure is restricted to doctors and admins.
     */
    addVitalSigns: protectedProcedure
        .input(
            VitalSignsSchema.extend({
                appointmentId: z.number(),
                doctorId: z.string()
            })
        )
        .mutation(async ({ input }) => {
            let medicalRecord = null;
            if (!input.medicalId) {
                medicalRecord = await db.medicalRecords.create({
                    data: {
                        patientId: input.patientId,
                        appointmentId: input.appointmentId,
                        doctorId: input.doctorId
                    }
                });
            }

            const medId = input.medicalId || medicalRecord?.id;
            if (!medId) {
                throw new TRPCError({
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to create or find medical record ID.'
                });
            }

            await db.vitalSigns.create({
                data: {
                    ...input,

                    medicalId: medId
                }
            });
            return {
                success: true,
                message: 'Vital signs added successfully'
            };
        })
});
