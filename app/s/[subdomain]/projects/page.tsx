import PageHeading from '@/components/custom/page-heading'
import PageSection from '@/components/custom/section'
import React from 'react'

const projectsData = [
    {
        id: 1,
        title: "Organization Mobile Application",
        image: "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499466/mobile-app_obwtrs.png",
        type: "mobile",
        description: "Experience the future of communication with our cross-platform app. Featuring AI-powered chat, content suggestions, and expert booking, all in one place.",
        technologies: ["Expo", "Tailwind CSS", "TypeScript", "Zustand", "Clerk"],
        projectLink: "https://play.google.com/store/apps/details?id=com.UnitedFor.Her&hl=en",
    },
    {
        id: 2,
        title: "Programs Webapp",
        image: "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/program-webapp_dcabja.png",
        type: "web",
        description: "Find and join mentalhealth programs that fit your needs.",
        technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Zustand", "Shadcn UI"],
        projectLink: "https://programs.unitedwecare.com/",
    },
    {
        id: 3,
        title: "User Dashboard",
        image: "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/user-dashboard_wgduf0.png",
        type: "web",
        description: "Manage your settings and track your progress in one place.",
        technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Zustand", "Shadcn UI"],
        projectLink: "https://programs.unitedwecare.com/",
    },
    {
        id: 4,
        title: "AI Chat application",
        image: "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/ai-app_oac2kg.png",
        type: "web",
        description: "An LLM powered AI chat application trained on mental health data.",
        technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Zustand", "Shadcn UI"],
        projectLink: "https://chat.asksam.com.au/",
    },
    {
        id: 5,
        title: "Community Platform",
        image: "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499494/community-webapp_pxbmpz.png",
        type: "web",
        description: "A community platform for mental health professionals to connect with each other.",
        technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Zustand", "Shadcn UI"],
        projectLink: "https://community.unitedwecare.com/community",
    }
]

const ProjectsPage = () => {
    return (
        <div className="py-10">
            <PageHeading
                title="My Digital Toy Box 🕹️"
                description="Welcome to my playground! Here you'll find the cool things I've built, from web wonders to mobile experiments. Take a peek inside and see it in action!"
            />

            <PageSection
                title={"Crafted with Code ❤️"}
                variant={"projects"}
                data={projectsData}
            />
        </div>
    )
}

export default ProjectsPage