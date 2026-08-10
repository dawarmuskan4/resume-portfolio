import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const techs = await prisma.techList.findMany();
  return NextResponse.json(techs.map((t) => t.name));
}

export async function POST(req: NextRequest) {
  const { name, image, type } = await req.json();

  const existing = await prisma.techList.findFirst({ where: { name } });

  if (existing) {
    return NextResponse.json(existing.name);
  }

  const created = await prisma.techList.create({ data: { name, image, type } });
  return NextResponse.json(created.name);
}
