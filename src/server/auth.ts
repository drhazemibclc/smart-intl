import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { admin as adminPlugin, multiSession, twoFactor } from 'better-auth/plugins';
import { username } from 'better-auth/plugins/username';

import { COOKIES } from '@/constants/cookies';
import { env } from '@/env';
import { ac, allRoles } from '@/lib/auth/permissions';
import db from '@/server/db';

import { getBaseURL } from '../lib/utils';

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export const auth = betterAuth({
    appName: 'Smart App',
    database: prismaAdapter(db, {
        provider: 'postgresql'
    }),
    plugins: [username(), adminPlugin({ ac, roles: allRoles }), multiSession(), twoFactor(), nextCookies()],
    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
        requireEmailVerification: false
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true
    },

    advanced: {
        cookiePrefix: COOKIES.SESSION_TOKEN_PREFIX,
        defaultCookieAttributes: {
            sameSite: 'none',
            secure: true,
            httpOnly: true
        }
    },
    baseURL: getBaseURL(),
    user: {
        additionalFields: {
            role: { type: 'string', input: false },
            password: { type: 'string', input: true },
            discord: {
                type: 'string',
                required: false,
                returned: true
            },
            twitter: {
                type: 'string',
                required: false,
                returned: true
            },
            showSocial: {
                type: 'boolean',
                required: false,
                defaultValue: false,
                returned: true
            }
        },
        changeEmail: { enabled: true },
        deleteUser: { enabled: true }
    },
    account: {
        accountLinking: {
            enabled: true,
            allowDifferentEmails: true
        }
    },
    session: {
        freshAge: 0,
        cookieCache: {
            enabled: true,
            maxAge: ONE_DAY_IN_SECONDS // 1 day
        }
    },
    socialProviders: {
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET
        },
        github: {
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET
        }
    },
    databaseHooks: {
        account: {
            create: {
                after: async account => {
                    // custom db hook to store social provider username when linking
                    if (account.providerId === 'credential') return;

                    const authContext = await auth.$context;
                    const provider = authContext.socialProviders.find(p => p.id === account.providerId);
                    const info = await provider?.getUserInfo({
                        accessToken: account.accessToken ?? undefined
                    });

                    await db.user.update({
                        where: {
                            id: account.userId
                        },
                        data: {
                            [account.providerId]:
                                account.providerId === 'discord' ? info?.data?.['name'] : info?.data?.['data']?.name
                        }
                    });
                }
            }
        }
    }
});

export const authServer = auth.api;
