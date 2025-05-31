import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            role: string;
            phone: string;
        } & DefaultSession["user"];
    }

    interface User extends DefaultUser {
        id: string;
        role: string;
        phone: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        sub?: string;  // This is usually the user ID, keep it optional because NextAuth sets it
        id?: string;
        role?: string;
        phone?: string;
    }
}
