import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
    const admin = await prisma.admin.findUnique({ where: { id: params.id } })
    return NextResponse.json(admin)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    const data = await req.json()
    const updatedAdmin = await prisma.admin.update({
        where: { id: params.id },
        data,
    })
    return NextResponse.json(updatedAdmin)
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
    await prisma.admin.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
}
