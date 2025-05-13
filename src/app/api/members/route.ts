import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

// GET all members
export async function GET() {
    const members = await prisma.member.findMany({
        include: { emergencyContact: true, subscription: true, attendance: true },
    })
    return NextResponse.json(members)
}

// CREATE new member
export async function POST(req: NextRequest) {
    const body = await req.json()

    const newMember = await prisma.member.create({
        data: {
            firstName: body.firstName,
            surname: body.surname,
            address: body.address,
            postcode: body.postcode,
            mobileNumber: body.mobileNumber,
            dateOfBirth: new Date(body.dateOfBirth),
            email: body.email,
            age: body.age,
            gender: body.gender,
            weight: body.weight,
            height: body.height,
            disability: body.disability || false,
            membershipNumber: body.membershipNumber,
            paymentType: body.paymentType,
            shift: body.shift,
            emergencyContact: {
                create: {
                    name: body.emergencyContact.name,
                    mobile: body.emergencyContact.mobile,
                    relationship: body.emergencyContact.relationship,
                },
            },
        },
    })

    return NextResponse.json(newMember)
}
