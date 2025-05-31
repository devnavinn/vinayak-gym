import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

// GET a single member
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
    const member = await prisma.member.findUnique({
        where: { id: params.id },
        include: { emergencyContact: true, subscription: true, attendance: true },
    })
    return NextResponse.json(member)
}

// UPDATE a member
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    const body = await req.json()

    const updatedMember = await prisma.member.update({
        where: { id: params.id },
        data: {
            ...body,
            dateOfBirth: new Date(body.dateOfBirth),
        },
    })

    return NextResponse.json(updatedMember)
}

// DELETE a member
export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
    await prisma.member.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
}
