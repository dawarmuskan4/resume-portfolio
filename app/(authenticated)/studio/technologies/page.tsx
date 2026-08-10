'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';
import { IconTrash } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from 'sonner';
import { Loader2, PlusIcon, TrashIcon } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UploadImage } from '@/components/custom/upload-image';

export default function TechnologiesPage() {
    const [techList, setTechList] = useState<any[] | null>(null);
    const [form, setForm] = useState({ name: '', image: '', type: '' });

    useEffect(() => {
        fetch('/api/tech')
            .then(res => res.json())
            .then(setTechList);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.name || !form.image || !form.type) {
            toast.error('Please fill in all fields');
            return;
        }

        const res = await fetch('/api/tech', {
            method: 'POST',
            body: JSON.stringify(form),
            headers: { 'Content-Type': 'application/json' },
        });
        const data = await res.json();
        setTechList((prev: any) => prev ? [...prev, data] : [data]);
        setForm({ name: '', image: '', type: '' });
    };

    const handleDelete = async (id: number) => {
        await fetch(`/api/tech/${id}`, { method: 'DELETE' });
        setTechList(prev => prev ? prev.filter(t => t.id !== id) : null);
    };

    return (
        <ScrollArea className='h-full'>
            <div className=" text-white space-y-6 p-6 xl:p-12">
                <div className='flex justify-between items-center  mb-6'>
                    <h1 className="text-2xl font-bold">Technologies</h1>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size={'lg'} className='btn w-max'>Add<span className='hidden md:inline'>&nbsp;Technology</span> <PlusIcon className='w-4 h-4' /></Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add Technology</DialogTitle>
                                <DialogDescription>
                                    Add a new technology to your portfolio.
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                                <div className="space-y-4">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        placeholder="Name"
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        className="mt-2"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="image">Image</Label>
                                    <Input
                                        placeholder="Image URL"
                                        value={form.image}
                                        onChange={e => setForm({ ...form, image: e.target.value })}
                                        className="mt-2"
                                    />
                                    <UploadImage onUpload={(url) => setForm({ ...form, image: url })} />
                                </div>
                                <div className="space-y-4">
                                    <Label htmlFor="type">Type</Label>
                                    <Input
                                        placeholder="Type (e.g., Frontend, Backend)"
                                        value={form.type}
                                        onChange={e => setForm({ ...form, type: e.target.value })}
                                        className="mt-2"
                                    />
                                </div>
                                <div className="flex justify-end mt-5">
                                    <Button type="submit" className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white ml-auto">
                                        Add Technology
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>




                {
                    techList ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4  gap-4 my-18">
                            {techList.map((tech: any) => (
                                <div key={tech.id} className="bg-neutral-900 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center gap-2 relative">
                                    <Image
                                        src={tech.image}
                                        width={64}
                                        height={64}
                                        alt={tech.name}
                                        className="rounded-2xl w-10 h-10 md:w-12 md:h-12 object-cover"
                                    />
                                    <div className='flex flex-col'>
                                        <p className="text-lg">{tech.name}</p>
                                        <p className="text-sm text-gray-400">{tech.type}</p>
                                    </div>
                                    <Button
                                        variant='destructive'
                                        onClick={() => handleDelete(tech.id)}
                                        size='icon'
                                        className="absolute top-2 right-2"
                                    >
                                        <TrashIcon className='w-4 h-4' />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className='flex justify-center items-center h-full w-full my-18'>
                            <Loader2 className='w-4 h-4 animate-spin' />
                        </div>
                    )
                }


            </div>
        </ScrollArea >

    );
}
