import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"

//Get profile
export async function GET(_: NextRequest) {
    const profile = await prisma.user.findUnique({
        where: { email: "dawarmuskan4@gmail.com" },
    });
    return NextResponse.json(profile);
}   

// Update profile
export async function PUT(req: NextRequest) {
    const formData = await req.formData();

    const email = formData.get("email") as string;
    const introduction = formData.get("introduction") as string;
    const image = formData.get("image") as string | null;

    const name = formData.get("name") as string;
    
    const updated = await prisma.user.update({
        where: { email },
        data: {
            name,
            introduction,
            image,
        },
    });

    return NextResponse.json(updated);
}