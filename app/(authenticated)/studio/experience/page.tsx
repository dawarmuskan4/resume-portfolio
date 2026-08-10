"use client"


import { QueryClientProvider, useQuery, QueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { AddExperienceForm } from "@/components/custom/add-experience-form";
import { EditExperienceDialog } from "@/components/custom/edit-experience-modal";
import { useState } from "react";
import { Loader2, PlusIcon, TrashIcon } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

const queryClient = new QueryClient()

const fetchExperiences = async () => {
    const res = await fetch("/api/experience");

    ///console.log("res =========> ", res)
    if (!res.ok) throw new Error("Failed to fetch experiences");
    return res.json();
};

const fetchUserData = async () => {
    const res = await fetch("/api/get-user?email=dawarmuskan4@gmail.com");
    if (!res.ok) throw new Error("Failed to fetch user data");
    return res.json();
};

function ExperienceSection() {
    const [open, setOpen] = useState(false)
    const [deleteLoading, setDeleteLoading] = useState<{
        id: number | null,
        loading: boolean
    }>({
        id: null,
        loading: false
    })

    //Cache the data
    const { data, isLoading, error } = useQuery({
        queryKey: ["experiences"],
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        queryFn: fetchExperiences,
    });

    //Cache the user data
    const { data: userData, isLoading: userDataLoading } = useQuery({
        queryKey: ["userData"],
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        queryFn: fetchUserData,
    });



    // console.log("data =========> ", data)

    const handleUpdate = async (updatedData: any) => {

        //PUT request to update the experience
        const res = await fetch(`/api/experience/${updatedData.id}`, {
            method: "PUT",
            body: JSON.stringify(updatedData),
        })

        if (!res.ok) throw new Error("Failed to update experience")
        await res.json()
        // console.log("updatedExperience =========> ", updatedExperience)

        //Refetch the data
        queryClient.invalidateQueries({ queryKey: ["experiences"] })
    }

    const handleDelete = async (id: number) => {
        setDeleteLoading({
            id,
            loading: true
        })
        const res = await fetch(`/api/experience/${id}`, {
            method: "DELETE",
        })
        if (!res.ok) throw new Error("Failed to delete experience")
        queryClient.invalidateQueries({ queryKey: ["experiences"] })
        setDeleteLoading({
            id: null,
            loading: false
        })
    }

    return (
        <ScrollArea className='h-full'>
            <div className="space-y-6 p-6 xl:p-12">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Experience</h1>
                    {
                        !isLoading && !userDataLoading && userData?.id && (
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size={'lg'} className='btn w-max'>Add<span className='hidden md:inline'>&nbsp;Experience</span> <PlusIcon className='w-4 h-4' /></Button>
                                </DialogTrigger>

                                <DialogContent className="px-0 w-max">

                                    <ScrollArea className="h-screen md:h-[70vh] px-5 md:max-w-2xl">
                                        <DialogHeader className="pt-10 md:pt-0">
                                            <DialogTitle>Add New Experience</DialogTitle>
                                        </DialogHeader>
                                        <AddExperienceForm userId={userData?.id} setOpen={setOpen} />
                                    </ScrollArea>
                                </DialogContent>

                            </Dialog>
                        )
                    }

                </div>

                <div className="grid gap-4 max-w-5xl mx-auto my-12">
                    {isLoading || userDataLoading ? (
                        <div className='flex justify-center items-center h-full w-full'>
                            <Loader2 className='w-4 h-4 animate-spin' />
                        </div>
                    ) : error ? (
                        <p>Error loading experiences</p>
                    ) : (
                        data?.sort((a: any, b: any) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()).map((exp: any) => (
                            <Card key={exp.id} className="">
                                <CardContent className="px-4">
                                    <div className="flex flex-col md:flex-row justify-between items-start relative">
                                        <div>
                                            <h3 className="text-lg font-semibold">{exp.name}</h3>
                                            <p className="text-md text-neutral-100">{exp.position}</p>
                                            <p className="text-md text-neutral-400">{exp.startDate} – {exp.endDate === " " || exp.isCurrent ? "Present" : exp.endDate}</p>
                                            <p className="mt-2 text-sm text-neutral-300">{exp.description}</p>
                                            <div className="gap-2 mt-5 flex-wrap hidden md:flex">
                                                {exp.techList.map((tech: any) => (
                                                    <Badge variant="outline" key={tech.id} className="rounded-full pr-3 py-2">
                                                        <Image src={tech.image} alt={tech.name} width={22} height={22} className="rounded-full" />
                                                        {tech.name}
                                                    </Badge>
                                                ))}
                                            </div>
                                            <div className="mt-4 flex flex-wrap gap-2 md:hidden">
                                                {exp.techList?.slice(0, 4).map((item: any, i: number) => (
                                                    <Popover
                                                        key={i}

                                                    >
                                                        <PopoverTrigger asChild>
                                                            <div className="flex items-center justify-center rounded-full border text-xs text-neutral-500 border-neutral-500 bg-neutral-700 -mr-3 hover:z-10">
                                                                <Image width={35} height={35} src={item.image} alt={item.name} className="w-9 h-9 object-cover rounded-full" />
                                                            </div>

                                                        </PopoverTrigger>
                                                        <PopoverContent>
                                                            {item.name}
                                                        </PopoverContent>

                                                    </Popover>
                                                ))}
                                                {exp.techList?.length > 4 && (
                                                    <Popover>

                                                        <PopoverTrigger asChild>
                                                            <div className="flex items-center justify-center rounded-full px-2 border text-xs text-neutral-500 border-neutral-500 bg-neutral-700 -mr-3 hover:z-10 cursor-default">
                                                                <span className="text-sm text-neutral-300">+{exp.techList?.length - 4} more</span>
                                                            </div>
                                                        </PopoverTrigger>
                                                        <PopoverContent>
                                                            {exp.techList?.slice(4).map((item: any, i: number) => (
                                                                <div key={i}>{item.name}</div>
                                                            ))}
                                                        </PopoverContent>
                                                    </Popover>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 pt-6 md:pt-0 w-full md:w-max">
                                            <EditExperienceDialog deleteLoading={deleteLoading?.loading} experience={exp} onUpdate={handleUpdate} />
                                            <Button variant="destructive" className="btn flex-1 md:w-max" onClick={() => handleDelete(exp.id)} disabled={deleteLoading.loading}>
                                                {deleteLoading.id === exp.id && deleteLoading.loading && <Loader2 className="w-4 h-4 animate-spin" />} Delete <TrashIcon className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </ScrollArea>
    );
}


export default function ExperiencePage() {
    return (
        <QueryClientProvider client={queryClient}>
            <ExperienceSection />
        </QueryClientProvider>
    )
}
