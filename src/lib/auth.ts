import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),

    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                phone: { label: "Phone", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                const { phone, password } = credentials ?? {};
                if (!phone || !password) {
                    console.log("Missing credentials");
                    return null;
                }

                // Try finding user in admin or member
                const user =
                    (await prisma.admin.findUnique({ where: { phone } })) ||
                    (await prisma.member.findUnique({ where: { phone } }));

                if (!user) {
                    console.log("No user found");
                    return null;
                }

                const isValid = await bcrypt.compare(password, user.password);
                if (!isValid) {
                    console.log("Invalid password");
                    return null;
                }

                return {
                    id: user.id,
                    name: user.name,
                    phone: user.phone,
                    role: user.role ?? "MEMBER",
                };
            },
        }),
    ],

    pages: {
        signIn: "/sign-in",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.phone = user.phone;
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.sub!;
                session.user.role = token.role!;
                session.user.phone = token.phone!;
            }
            return session;
        },
    },

    session: {
        strategy: "jwt", // Using JWT for session strategy
    },

    secret: process.env.NEXTAUTH_SECRET, // This must be set in your .env
};
