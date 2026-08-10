"use client"

import React, { useState } from 'react'
import { toast } from 'sonner'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Button } from '../ui/button'
import { Loader2 } from 'lucide-react'
import { UploadImage } from './upload-image'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { DialogFooter } from '../ui/dialog'

export function AddProjectForm({ refetch, userId, setOpen }: { refetch: () => void, userId: number, setOpen: (open: boolean) => void }) {

    const [loading, setLoading] = useState(false)


    const [form, setForm] = useState({
        title: "",
        description: "",
        link: "",
        image: "",
        type: "web",
    })

    const handleChange = (field: string, value: string | string[]) => {
        setForm(prev => ({ ...prev, [field]: value }))
    }


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await fetch("/api/projects", {
                method: "POST",
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                throw new Error("Failed to add project")
            }
            setOpen(false)
            refetch()
        } catch (error) {
            console.error("Error adding project:", error)
            toast.error("Failed to add project")
        } finally {
            setLoading(false)
        }
    }

    const isDisabled = !form.title || !form.description || !form.link || !form.image || !form.type || loading

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => handleChange("title", e.target.value)} />
            </div>

            <div className="space-y-4">
                <Label>Description</Label>
                <Textarea rows={3} value={form.description} onChange={(e) => handleChange("description", e.target.value)} />
            </div>

            <div className="space-y-4">
                <Label>Link</Label>
                <Input value={form.link} onChange={(e) => handleChange("link", e.target.value)} />
            </div>

            <div className="space-y-4">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={(value) => handleChange("type", value)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="web">Web</SelectItem>
                        <SelectItem value="mobile">Mobile</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <UploadImage onUpload={(url) => handleChange("image", url)} />

            <DialogFooter>
                <Button type='submit' className='bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white mt-5 w-max' disabled={isDisabled}>
                    {loading && <Loader2 className='w-4 h-4 animate-spin' />} Add Project
                </Button>
            </DialogFooter>
        </form>
    )
}