// /app/api/tech/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const techList = await prisma.techList.findMany();
  return NextResponse.json(techList);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, image, type } = body;

  const newTech = await prisma.techList.create({
    data: { name, image, type },
  });

  return NextResponse.json(newTech);
}
