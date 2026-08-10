// File: app/api/experience/route.ts

import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// GET all experiences
export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      include: {
        techList: true,
      },
      orderBy: {
        startDate: 'desc'
      }
    })
    return NextResponse.json(experiences)
  } catch (error) {
    console.error("Error fetching experiences:", error)
    return NextResponse.json({ error: 'Failed to fetch experiences' }, { status: 500 })
  }
}

// POST a new experience
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, position, startDate, endDate, isCurrent, description, techIds } = body

    const experience = await prisma.experience.create({
      data: {
        name,
        position,
        startDate,
        endDate,
        isCurrent,
        description,
        techList: {
          connect: techIds.map((id: number) => ({ id }))
        }
      },
      include: {
        techList: true,
      }
    })

    return NextResponse.json(experience)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 })
  }
}
