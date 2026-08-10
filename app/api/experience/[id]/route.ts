import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";



// 🔄 GET an Experience
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;
  const experience = await prisma.experience.findUnique({
    where: { id: parseInt(id) },
    include: { techList: true },
  });
  return NextResponse.json(experience);
}

// 🔄 UPDATE an Experience
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await req.json();

  //console.log("Incoming update data:", data);

  try {
    const experience = await prisma.experience.update({
      where: { id: parseInt(id) },
      data: {
        name: data.name,
        position: data.position,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        techList: {
          // Reset and connect by ID
          set: data.techList.map((techId: number) => ({ id: techId })),
        },
      },
      include: {
        techList: true,
      },
    });

    return NextResponse.json(experience);
  } catch (err) {
    console.error("Error updating experience:", err);
    return NextResponse.json(
      { error: "Failed to update experience" },
      { status: 500 }
    );
  }
}

// ❌ DELETE an Experience
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.experience.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: "Experience deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/experience/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete experience" },
      { status: 500 }
    );
  }
}

// 🔼 POST: Add a new experience
export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

   // console.log("Incoming new experience:", data);

    const experience = await prisma.experience.create({
      data: {
        name: data.name,
        position: data.position,
        description: data.description,
        startDate: data.startDate,
        endDate: data.isCurrent ? null : data.endDate, // handle "Present"
        isCurrent: data.isCurrent || false,
        techList: {
          connect: data.techIds.map((id: string) => ({ id: parseInt(id) })),
        },
      },
      include: {
        techList: true,
      },
    });

    return NextResponse.json(experience);
  } catch (err) {
    console.error("POST /api/experience error:", err);
    return NextResponse.json(
      { error: "Failed to create experience" },
      { status: 500 }
    );
  }
}
