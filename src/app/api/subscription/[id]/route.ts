import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
    const subscription = await prisma.subscription.findUnique({
        where: { id: params.id },
        include: { member: true },
    })
    return NextResponse.json(subscription)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    const data = await req.json()

    const updated = await prisma.subscription.update({
        where: { id: params.id },
        data,
    })

    return NextResponse.json(updated)
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
    await prisma.subscription.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
}
