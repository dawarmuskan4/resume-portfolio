import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const techs = await prisma.techList.findMany();
  return NextResponse.json(techs.map((t) => t));
}
