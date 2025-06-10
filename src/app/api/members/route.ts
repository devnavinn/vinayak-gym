import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client"; // ✅ import Prisma for QueryMode enum
import { z } from "zod";
import bcrypt from 'bcrypt';
const memberSchema = z.object({
    name: z.string().min(1),
    address: z.string().min(1),
    postcode: z.string().optional(),
    phone: z.string().min(8),
    password: z.string().min(6),
    dateOfBirth: z.string(),
    email: z.string().email().optional(),
    age: z.number().min(0),
    gender: z.enum(["MALE", "FEMALE", "OTHER"]),
    weight: z.number().optional(),
    height: z.number().optional(),
    disability: z.boolean().default(false),
    documents: z.string().optional(),
    membershipNumber: z.string().min(1),
    paymentType: z.enum(["CASH", "CARD", "ONLINE"]),
    shift: z.string().optional(),
});

export async function GET(req: NextRequest) {
    const { searchParams } = req.nextUrl;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search")?.toLowerCase() || "";

    const skip = (page - 1) * limit;

    const where: Prisma.MemberWhereInput = search
        ? {
            OR: [
                {
                    name: {
                        contains: search,
                        mode: Prisma.QueryMode.insensitive, // ✅ correct type
                    },
                },
                {
                    email: {
                        contains: search,
                        mode: Prisma.QueryMode.insensitive, // ✅ correct type
                    },
                },
                {
                    phone: {
                        contains: search,
                    },
                },
            ],
        }
        : {};

    const [members, total] = await Promise.all([
        prisma.member.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                createdAt: "desc",
            },
        }),
        prisma.member.count({ where }),
    ]);

    return NextResponse.json({
        members,
        total,
        page,
        totalPages: Math.ceil(total / limit),
    });
}

export async function POST(req: Request) {
    const body = await req.json();

    const parse = memberSchema.safeParse(body);

    if (!parse.success) {
        return NextResponse.json({ error: parse.error.format() }, { status: 400 });
    }

    try {
        // Hash the password before saving
        const hashedPassword = await bcrypt.hash(parse.data.password, 10); // 10 = salt rounds

        const member = await prisma.member.create({
            data: {
                ...parse.data,
                password: hashedPassword, // store the hashed password
                dateOfBirth: new Date(parse.data.dateOfBirth),
            },
        });

        return NextResponse.json({ member });
    } catch (err) {
        return NextResponse.json(
            { error: 'Member creation failed', details: err },
            { status: 500 }
        );
    }
}