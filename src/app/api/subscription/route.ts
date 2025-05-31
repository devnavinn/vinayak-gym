import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

// GET all subscriptions
export async function GET() {
    const subscriptions = await prisma.subscription.findMany({
        include: { member: true },
    })
    return NextResponse.json(subscriptions)
}

// CREATE a subscription
export async function POST(req: NextRequest) {
    const body = await req.json()

    const newSub = await prisma.subscription.create({
        data: {
            memberId: body.memberId,
            startDate: new Date(body.startDate),
            endDate: new Date(body.endDate),
            plan: body.plan,
            amount: body.amount,
            status: body.status || 'ACTIVE',
        },
    })

    return NextResponse.json(newSub)
}
