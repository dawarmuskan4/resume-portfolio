"use client"

import { EditProjectModal } from '@/components/custom/edit-project-modal'
import ProjectCard from '@/components/custom/project-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { ArrowUpRightIcon, Loader2, PencilIcon, PlusIcon, TrashIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { toast } from 'sonner'
import { AddProjectForm } from '@/components/custom/add-project-form'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'


const queryClient = new QueryClient()

const fetchProjects = async () => {
    const res = await fetch("/api/projects")
    if (!res.ok) throw new Error("Failed to fetch projects")
    return res.json()
}

const ProjectsSection = () => {

    const [open, setOpen] = useState(false)
    const [deleteClicked, setDeleteClicked] = useState<{
        id: number | null,
        loading: boolean
    }>({
        id: null,
        loading: false
    })

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["projects"],
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        queryFn: fetchProjects,
    })

    const handleDelete = async (id: number) => {
        try {
            setDeleteClicked({
                id,
                loading: true
            })
            await fetch(`/api/projects/${id}`, {
                method: "DELETE"
            })
            refetch()
            toast.success("Project deleted successfully")
        } catch (error) {
            console.error("Error deleting project:", error)
            toast.error("Failed to delete project")
        } finally {
            setDeleteClicked({
                id: null,
                loading: false
            })
        }
    }

    const handleUpdate = async () => refetch()


    //  console.log("data =========> ", data)
    return (
        <ScrollArea className='h-full'>
            <div className="space-y-6 p-6 xl:p-12">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Projects</h1>
                    {
                        !isLoading && !error && (
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size={'lg'} className='btn w-max'>Add<span className='hidden md:inline'>&nbsp;Project</span> <PlusIcon className='w-4 h-4' /></Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add Project</DialogTitle>
                                    </DialogHeader>
                                    <AddProjectForm refetch={refetch} userId={4} setOpen={setOpen} />
                                </DialogContent>
                            </Dialog>
                        )
                    }


                </div>


                <div className="grid gap-4 max-w-5xl mx-auto my-12">
                    {isLoading ? (
                        <div className='flex justify-center items-center h-full w-full'>
                            <Loader2 className='w-4 h-4 animate-spin' />
                        </div>
                    ) : error ? (
                        <p>Error loading projects</p>
                    ) : (
                        data?.length > 0 ? (
                            data?.sort((a: any, b: any) => b.id - a.id).map((project: any) => (
                                <Card key={project.id}>
                                    <CardContent className="py-0 flex flex-col md:flex-row justify-between items-start relative">
                                        <div className="flex items-start gap-3">
                                            <Image src={project?.image} alt={project?.name} width={100} height={100} className='min-w-20 max-w-20 min-h-20 max-h-20 object-cover rounded-2xl' />
                                            <div className='flex flex-col gap-2'>
                                                <span className="inline-flex items-center rounded-full bg-purple-100/10 w-max px-1.5 py-0.5 text-xs font-medium text-purple-400 capitalize">{project?.type}</span>
                                                <h3 className="text-xl text-white font-semibold">{project?.title}</h3>
                                                <p className="text-sm text-muted-foreground">{project?.description}</p>
                                                <Link href={project?.link} target='_blank' rel='noopener noreferrer'>
                                                    <Button variant="outline" size={'sm'} className='btn w-max'>View Project <ArrowUpRightIcon className='w-4 h-4' /></Button>
                                                </Link>
                                            </div>
                                        </div>

                                        <div className='flex gap-2 pt-6 md:pt-0 w-full md:w-max'>
                                            <EditProjectModal deleteLoading={deleteClicked?.loading} project={project} onUpdate={handleUpdate} />

                                            <Button onClick={() => handleDelete(project?.id)} disabled={deleteClicked.loading} variant="destructive" className='btn flex-1 md:w-max'>
                                                {deleteClicked.id === project?.id && deleteClicked.loading && <Loader2 className='w-4 h-4 animate-spin' />} Delete <TrashIcon className='w-4 h-4' /></Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <Card>
                                <CardContent>
                                    <p className='text-center text-muted-foreground'>No projects found</p>
                                    <Button onClick={() => setOpen(true)} variant="outline" size={'sm'} className='btn w-max'>Add Project <PlusIcon className='w-4 h-4' /></Button>
                                </CardContent>
                            </Card>
                        )
                    )}
                </div>
            </div>
        </ScrollArea>
    )
}

export default function ProjectsPage() {
    return (
        <QueryClientProvider client={queryClient}>
            <ProjectsSection />
        </QueryClientProvider>
    )
}