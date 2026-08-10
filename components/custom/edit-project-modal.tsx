import React, { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { EllipsisIcon, Loader2, PencilIcon } from 'lucide-react'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { toast } from 'sonner'
import { Select, SelectValue, SelectContent, SelectItem, SelectTrigger } from '../ui/select'
import Image from 'next/image'
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '../ui/menubar'
import { UploadImage } from './upload-image'
import { ScrollArea } from '../ui/scroll-area'

export function EditProjectModal({ project, onUpdate, deleteLoading }: { project: any, onUpdate: () => void, deleteLoading: boolean }) {

    const [open, setOpen] = useState(false)

    const [form, setForm] = useState({
        title: project.title,
        description: project.description,
        link: project.link,
        image: project.image,
        type: project.type
    })

    const [originalForm] = useState({
        title: project.title,
        description: project.description,
        link: project.link,
        image: project.image,
        type: project.type
    })

    const [updateClicked, setUpdateClicked] = useState(false)

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setUpdateClicked(true)
        try {

            const response = await fetch(`/api/projects/${project.id}`, {
                method: "PUT",
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                throw new Error("Failed to update project")
            }

            toast.success("Project updated successfully")
            onUpdate()
            setOpen(false)
        } catch (error) {
            console.error("Error updating project:", error)
            toast.error("Failed to update project")
        } finally {
            setUpdateClicked(false)
        }
    }

    const handleClose = () => {
        setOpen(false)
        setForm(originalForm)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen} modal={true}>
            <DialogTrigger asChild>
                <Button disabled={deleteLoading} variant="outline"  className='btn flex-1 md:w-max'>Edit <PencilIcon className='w-4 h-4' /></Button>
            </DialogTrigger>

            <DialogContent className='px-0'>
                <ScrollArea className='h-[80dvh] px-5'>
                    <DialogHeader>
                        <DialogTitle>Edit Project</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSave} className="grid gap-4 w-full mx-auto my-12">
                        <div className="space-y-2">
                            <Label>Title</Label>
                            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                        </div>

                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={5} className='resize-none w-full' />
                        </div>

                        <div className="space-y-2">
                            <Label>Link</Label>
                            <Input value={form.link} onChange={e => setForm(f => ({ ...f, link: e.target.value }))} />
                        </div>

                        <div className="space-y-2 relative">
                            <Label>Image</Label>
                            <div className='flex flex-col gap-2 w-full'>
                                <Image src={form.image} alt={form.title} width={100} height={300} className='w-[100px] h-[300px] object-contain rounded-md mx-auto' />
                                <UploadImage image={form.image} onUpload={(url) => setForm(f => ({ ...f, image: url }))} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Type</Label>
                            <Select value={form.type} onValueChange={(value) => setForm(f => ({ ...f, type: value }))}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="web">Web</SelectItem>
                                    <SelectItem value="mobile">Mobile</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>


                        <DialogFooter>
                            <Button disabled={updateClicked} onClick={handleClose} type='button' variant="outline" className='btn w-max'>Cancel</Button>
                            <Button type='submit' disabled={updateClicked} className='bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white w-max'>
                                {updateClicked && <Loader2 className='w-4 h-4 animate-spin' />} Save
                            </Button>
                        </DialogFooter>
                    </form>
                </ScrollArea>

            </DialogContent>
        </Dialog>
    )
}