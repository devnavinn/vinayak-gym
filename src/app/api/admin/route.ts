import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'

// GET all admins
export async function GET() {
  const admins = await prisma.admin.findMany()
  return NextResponse.json(admins)
}

// CREATE admin
export async function POST(req: NextRequest) {
  const body = await req.json()
  const hashedPassword = await bcrypt.hash(body.password, 10)

  const newAdmin = await prisma.admin.create({
    data: {
      name: body.name,
      email: body.email,
      password: hashedPassword,
      role: body.role || 'ADMIN',
    },
  })

  return NextResponse.json(newAdmin)
}
