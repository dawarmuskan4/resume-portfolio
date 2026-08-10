import { cn } from '@/lib/utils';
import { ImageIcon, Loader2, UploadIcon } from 'lucide-react';
import React, { useRef, useState } from 'react'
import { Button } from '../ui/button';

export function UploadImage({ onUpload, image }: { onUpload: (url: string) => void, image?: string }) {
    
    const fileInputRef = useRef<HTMLInputElement>(null)
    
    const [loading, setLoading] = useState(false)
    const [preview, setPreview] = useState("")

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/cloudinary/upload", {
            method: "POST",
            body: formData,
        });

        const { url } = await res.json();

        setPreview(url);
        onUpload(url); // use this to update DB later
        setLoading(false);
    };

    return (
        <div className="space-y-4">
            <div className={cn(
                "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-12 w-full min-w-0 rounded-md border bg-transparent px-1 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-10 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                "w-full flex items-center"
            )}>
                <div className="px-4 flex items-center">
                    {
                        loading ? <Loader2 className='w-4 h-4 animate-spin' /> : <ImageIcon className='w-4 h-4' />
                    }
                    <p className="text-sm ml-3">{image ? image.split('/').pop() : preview ? preview.split('/').pop() : loading ? "Uploading..." : "Image"}</p>
                </div>
                {/* <label htmlFor="uploadFile1" className="bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium px-3 py-2.5 outline-none rounded-md cursor-pointer ml-auto w-max inline-flex items-center gap-2">
                    <UploadIcon className='w-4 h-4' />
                    Upload
                </label> */}
                <Button disabled={loading} size="lg" className='bg-gray-800 hover:bg-gray-700 text-white w-max ml-auto' onClick={(e) => {
                    e.preventDefault()
                    fileInputRef.current?.click()
                }}>Upload <UploadIcon className='w-4 h-4' /></Button>
                <input ref={fileInputRef} type="file" id='uploadFile1' className="hidden" onChange={handleFileUpload} />
            </div>
        </div>
    )
}