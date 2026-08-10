'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MultiSelectTech } from "./tech-multiselect";

import { Switch } from "../ui/switch";
import { toast } from "sonner";
import { DialogFooter } from "../ui/dialog";

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 40 }, (_, i) => (currentYear - i).toString());

export function AddExperienceForm({ userId, setOpen }: { userId: number, setOpen: (open: boolean) => void }) {
    const [form, setForm] = useState({
        name: "",
        position: "",
        description: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
        techIds: [] as number[],
        isCurrent: false,
    });

    // console.log("userId =========> ", userId)

    const [loading, setLoading] = useState(false);

    const handleChange = (field: string, value: string | string[] | number[] | boolean) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const startDate = `${form.startMonth} ${form.startYear}`;
        const endDate = `${form.endMonth} ${form.endYear}`;

        // console.log("form ==============", form)

        const res = await fetch('/api/experience', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: form.name,
                position: form.position,
                description: form.description,
                startDate,
                endDate,
                techIds: form.techIds,
                userId: userId,
                isCurrent: form.isCurrent,
            }),
        });

        // console.log("res ==============", res)
        if (!res.ok) {
            toast.error("Failed to add experience")
            return
        } else {
            toast.success("Experience added successfully")
            setForm({
                name: "",
                position: "",
                description: "",
                startMonth: "",
                startYear: "",
                endMonth: "",
                endYear: "",
                techIds: [],
                isCurrent: false,
            });
            setOpen(false)
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 w-full mx-auto my-12">
            <div className="space-y-4">
                <Label>Name</Label>
                <Input value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
            </div>

            <div className="space-y-4">
                <Label>Position</Label>
                <Input value={form.position} onChange={(e) => handleChange("position", e.target.value)} />
            </div>

            <div className="space-y-4">
                <Label>Description</Label>
                <Textarea rows={3} value={form.description} onChange={(e) => handleChange("description", e.target.value)} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 w-full">
                    <Label>Start Month</Label>
                    <Select onValueChange={(value) => handleChange("startMonth", value)} value={form.startMonth}>
                        <SelectTrigger><SelectValue placeholder="Month" /></SelectTrigger>
                        <SelectContent>
                            {months.map(month => (
                                <SelectItem key={month} value={month}>{month}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-4 w-full">
                    <Label>Start Year</Label>
                    <Select onValueChange={(value) => handleChange("startYear", value)} value={form.startYear}>
                        <SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            {years.map(year => (
                                <SelectItem key={year} value={year}>{year}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-4 w-full">
                    <Label>End Month</Label>
                    <Select disabled={form.isCurrent} onValueChange={(value) => handleChange("endMonth", value)} value={form.endMonth}>
                        <SelectTrigger><SelectValue placeholder="Month" /></SelectTrigger>
                        <SelectContent>
                            {months.map(month => (
                                <SelectItem key={month} value={month}>{month}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-4 w-full">
                    <Label>End Year</Label>
                    <Select disabled={form.isCurrent} onValueChange={(value) => handleChange("endYear", value)} value={form.endYear}>
                        <SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            {years.map(year => (
                                <SelectItem key={year} value={year}>{year}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-4 w-full flex items-center gap-2">
                    <Label>Current Job</Label>
                    <Switch id="isCurrent" checked={form.isCurrent} onCheckedChange={(checked) => handleChange("isCurrent", checked)} />
                </div>
            </div>

            <div className="space-y-4 w-full">
                <Label>Technologies</Label>
                <MultiSelectTech
                    selected={form.techIds}
                    onChange={(val) => handleChange("techIds", val)}
                />
            </div>

            <DialogFooter className="">
                <Button type="submit" disabled={loading} className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white mt-5 w-max">
                    {loading ? "Saving..." : "Add Experience"}
                </Button>
            </DialogFooter>

        </form>
    );
}
