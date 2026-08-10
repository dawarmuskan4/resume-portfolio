// app/api/get-user/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  const user = await prisma.user.findUnique({
    where: {
      email: email || "dawarmuskan4@gmail.com", // you can later pass this as query param
    },
  });

  return NextResponse.json(user);
}
