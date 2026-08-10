import PageHeading from '@/components/custom/page-heading'
import PageSection from '@/components/custom/section'
import prisma from '@/lib/prisma'
import React from 'react'


const ProjectsPage = async () => {
    const user = await prisma.user.findUnique({
        where: {
            email: "dawarmuskan4@gmail.com",
        }
    });

    const userProjectsDetails = await prisma.user.findUnique({
        where: { id: user?.id },
        include: {
            projects: {
                include: {
                    techList: true,
                }
            }
        },
    })

    const projects = userProjectsDetails?.projects;

    return (
        <div className="py-10">
            <PageHeading
                title="My Digital Toy Box 🕹️"
                description="Welcome to my playground! Here you'll find the cool things I've built, from web wonders to mobile experiments. Take a peek inside and see it in action!"
            />

            <PageSection
                title={"Crafted with Code ❤️"}
                variant={"projects"}
                data={projects}
            />
        </div>
    )
}

export default ProjectsPage