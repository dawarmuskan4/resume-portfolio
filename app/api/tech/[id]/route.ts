// /app/api/tech/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deleted = await prisma.techList.delete({
    where: { id: parseInt(id) },
  });

  return NextResponse.json(deleted);
}
