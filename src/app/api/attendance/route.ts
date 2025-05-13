import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const { memberId } = await req.json();
    const today = new Date().toISOString().split('T')[0];

    const existing = await prisma.attendance.findFirst({
        where: {
            memberId,
            date: new Date(today),
        },
    });

    if (existing) {
        return NextResponse.json({ message: "Already marked for today" }, { status: 400 });
    }

    const record = await prisma.attendance.create({
        data: {
            memberId,
            date: new Date(today),
        },
    });

    return NextResponse.json(record);
}
