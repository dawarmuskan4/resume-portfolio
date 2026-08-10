"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MultiSelectTech } from "@/components/custom/tech-multiselect";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SelectMonth, SelectYear } from "@/components/custom/month-year-selector";

export default function EditExperienceForm({ id }: { id: number }) {
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchExperience = async () => {
            const res = await fetch(`/api/experience/${id}`);
            const data = await res.json();

            const [startMonth, startYear] = data.startDate.split(" ");
            const [endMonth, endYear] = data.endDate.split(" ");

            setForm({
                name: data.name,
                position: data.position,
                description: data.description,
                startMonth,
                startYear,
                endMonth,
                endYear,
                techIds: data.techList.map((t: any) => t.id),
            });
            setLoading(false);
        };
        fetchExperience();
    }, [id]);

    const handleChange = (field: string, value: string) => {
        setForm({ ...form, [field]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const startDate = `${form.startMonth} ${form.startYear}`;
        const endDate = `${form.endMonth} ${form.endYear}`;

        await fetch(`/api/experience/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                ...form,
                startDate,
                endDate,
            }),
        });

        router.push("/studio/experience");
    };

    if (loading) return <div>Loading...</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Company Name"
            />
            <Input
                value={form.position}
                onChange={(e) => handleChange("position", e.target.value)}
                placeholder="Position"
            />
            <Textarea
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Description"
            />

            <div className="grid grid-cols-2 gap-2">
                <SelectMonth value={form.startMonth} onChange={(v) => handleChange("startMonth", v)} />
                <SelectYear value={form.startYear} onChange={(v) => handleChange("startYear", v)} />
                <SelectMonth value={form.endMonth} onChange={(v) => handleChange("endMonth", v)} />
                <SelectYear value={form.endYear} onChange={(v) => handleChange("endYear", v)} />
            </div>

            <MultiSelectTech
                selected={form.techIds}
                onChange={(techs: any) => setForm({ ...form, techIds: techs })}
            />

            <Button type="submit" className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white">Update Experience</Button>
        </form>
    );
}
