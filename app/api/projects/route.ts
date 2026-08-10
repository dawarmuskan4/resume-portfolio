//GET request to fetch all projects

import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"


//GET request to fetch all projects
export async function GET(_: NextRequest) {
    try {
        const projects = await prisma.project.findMany()
        return NextResponse.json(projects)
    } catch (error) {
        console.error("Error fetching projects:", error)
        return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
    }
}

// 🔼 POST: Add a new project
export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const project = await prisma.project.create({
            data: {
                title: data.title,
                description: data.description,
                link: data.link,
                image: data.image,
                type: data.type
            }
        })
        return NextResponse.json(project)
    } catch (error) {
        console.error("Error creating project:", error)
        return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
    }
}