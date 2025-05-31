import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    const { pathname } = req.nextUrl;

    if (pathname === "/sign-in" && token?.role) {
        const url = req.nextUrl.clone();

        if (token.role === "ADMIN") {
            url.pathname = "/admin/dashboard";
        } else {
            url.pathname = "/dashboard";
        }

        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/sign-in"],
};
