import { TRPCError } from '@trpc/server';
import { z } from 'zod';

import { createTRPCRouter, publicProcedure } from '@/server/api/trpc'; // adjust import path
import { db } from '@/server/db';

// Input schema for pagination + search

const MAGIC_NUMBER_1 = 10; // default limit
const MAGIC_NUMBER_2 = 200; // success status

export const staffRouter = createTRPCRouter({
    getAllStaff: publicProcedure
        .input(
            z.object({
                page: z.union([z.string(), z.number()]).default(1),
                limit: z.union([z.string(), z.number()]).optional(),
                search: z.string().optional()
            })
        )
        .query(async ({ input }) => {
            try {
                const PAGE_NUMBER = Number(input.page) <= 0 ? 1 : Number(input.page);
                const LIMIT = Number(input.limit) || MAGIC_NUMBER_1;
                const SKIP = (PAGE_NUMBER - 1) * LIMIT;

                const [staff, totalRecords] = await Promise.all([
                    db.staff.findMany({
                        where: input.search
                            ? {
                                  OR: [
                                      {
                                          name: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      },
                                      {
                                          phone: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      },
                                      {
                                          email: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      }
                                  ]
                              }
                            : undefined,
                        skip: SKIP,
                        take: LIMIT
                    }),
                    db.staff.count({
                        where: input.search
                            ? {
                                  OR: [
                                      {
                                          name: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      },
                                      {
                                          phone: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      },
                                      {
                                          email: {
                                              contains: input.search,
                                              mode: 'insensitive'
                                          }
                                      }
                                  ]
                              }
                            : undefined
                    })
                ]);

                const totalPages = Math.ceil(totalRecords / LIMIT);

                return {
                    success: true,
                    data: staff,
                    totalRecords,
                    totalPages,
                    currentPage: PAGE_NUMBER,
                    status: MAGIC_NUMBER_2
                };
            } catch (error) {
                console.error('❌ getAllStaff error:', error);
                throw new TRPCError({
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Internal Server Error',
                    cause: error
                });
            }
        })
});
