"use client"

import Image from 'next/image'
import React, { useEffect, useState } from 'react'

import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { updateProfile } from './actions';
import { Button } from '@/components/ui/button';
import { UploadImage } from '@/components/custom/upload-image';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface User {
    id: string;
    name: string;
    email: string;
    image: string;
    introduction: string;
    resendApiKey: string | null;
    resendFromEmail: string | null;
    resendToEmail: string | null;
}

const queryClient = new QueryClient()

const fetchProfile = async () => {
    const res = await fetch("/api/profile");
    if (!res.ok) throw new Error("Failed to fetch profile");
    return res.json();
}

const ProfileSection = () => {
    const [isUpdating, setIsUpdating] = useState(false)
    const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null)

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["profile"],
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        queryFn: fetchProfile,
    })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsUpdating(true)
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        // Combine first and last name back to "name"
        const firstName = formData.get("first-name") as string;
        const lastName = formData.get("last-name") as string;
        const fullName = `${firstName} ${lastName}`;

        const introduction = formData.get("introduction") as string;
        const email = data?.email as string;
        formData.delete("first-name");
        formData.delete("last-name");
        formData.set("name", fullName);
        formData.set("introduction", introduction);
        formData.set("email", email);

        // Set updated image if new one was uploaded
        if (uploadedImageUrl) {
            formData.set("image", uploadedImageUrl);
        } else {
            formData.set("image", data?.image);
        }

        // console.log("formData =========> ", formData)
        try {
            await fetch("/api/profile", {
                method: "PUT",
                body: formData,
            })
            refetch()
            toast.success("Profile updated successfully")
        } catch (error) {
            console.error("error =========> ", error)
            toast.error("Failed to update profile")
        } finally {
            setIsUpdating(false)
        }
    }
    //console.log("data =========> ", data)

    return (
        <div className='p-6 xl:p-12'>
            <h1 className="text-2xl font-bold">My Profile</h1>

            {isLoading ? (
                <div className='flex justify-center items-center h-full w-full'>
                    <Loader2 className='w-4 h-4 animate-spin' />
                </div>
            ) : error ? <p>Error: {error.message}</p> : (
                <form onSubmit={handleSubmit} className='my-12 max-w-5xl mx-auto md:bg-neutral-900 rounded-3xl p-4 md:p-8'>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                        <div className="col-span-full flex flex-col md:flex-row items-center gap-8">
                            <Image
                                width={100}
                                height={100}
                                alt=""
                                src={uploadedImageUrl || data?.image || ""}
                                className="size-24 flex-none rounded-lg bg-gray-800 object-cover"
                            />
                            <div className='hidden'>
                                <button
                                    type="button"
                                    className="rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white/20"
                                >
                                    Change avatar
                                </button>
                                <p className="mt-2 text-xs/5 text-gray-400">JPG, GIF or PNG. 1MB max.</p>
                            </div>
                            <UploadImage image={uploadedImageUrl || data?.image || ""} onUpload={(url) => setUploadedImageUrl(url)} />
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="first-name" className="block text-sm/6 font-medium text-white">
                                First name
                            </label>
                            <div className="mt-2">
                                <input
                                    id="first-name"
                                    name="first-name"
                                    type="text"
                                    autoComplete="given-name"
                                    defaultValue={data?.name?.split(" ")[0] || ""}
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="last-name" className="block text-sm/6 font-medium text-white">
                                Last name
                            </label>
                            <div className="mt-2">
                                <input
                                    id="last-name"
                                    name="last-name"
                                    type="text"
                                    autoComplete="family-name"
                                    defaultValue={data?.name?.split(" ")[1] || ""}
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                            </div>
                        </div>

                        <div className="col-span-full">
                            <label htmlFor="email" className="block text-sm/6 font-medium text-white">
                                Email address
                            </label>
                            <div className="mt-2">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    disabled
                                    value={data?.email || ""}
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:bg-neutral-700"
                                />
                            </div>
                        </div>

                        <div className="col-span-full">
                            <label htmlFor="introduction" className="block text-sm/6 font-medium text-white">
                                Introduction
                            </label>
                            <textarea
                                id="introduction"
                                name="introduction"
                                rows={3}
                                defaultValue={data?.introduction || ""}
                                className="mt-2 block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:bg-neutral-700"
                            />
                        </div>



                    </div>

                    <div className="mt-8 flex">
                        <Button
                            variant={'default'}
                            type="submit"
                            disabled={isUpdating}
                            size={'lg'}
                            className="w-32 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white ml-auto"
                        >
                            {isUpdating ? <Loader2 className='w-4 h-4 animate-spin' /> : null}
                            Save
                        </Button>
                    </div>
                </form>
            )}



        </div>
    )
}

export default function ProfilePage() {
    return (
        <QueryClientProvider client={queryClient}>
            <ProfileSection />
        </QueryClientProvider>
    )
}