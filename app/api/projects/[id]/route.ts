import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// 🔄 GET a Project
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await prisma.project.findUnique({
        where: { id: parseInt(id) }
    });
    return NextResponse.json(project);
}

// 🔄 UPDATE a Project
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const data = await req.json();

    try {
        const project = await prisma.project.update({
            where: { id: parseInt(id) },
            data: {
                title: data.title,
                description: data.description,
                link: data.link,
                image: data.image,
                type: data.type
            }
        })
        return NextResponse.json(project);
    } catch (error) {
        console.error("Error updating project:", error);
        return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
    }
}

// 🔄 DELETE a Project
export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await prisma.project.delete({
            where: { id: parseInt(id) }
        });
        return NextResponse.json({ message: "Project deleted successfully" });
    } catch (error) {
        console.error("Error deleting project:", error);
        return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
    }
}