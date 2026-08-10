import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { SelectMonth } from "@/components/custom/month-year-selector";
import { SelectYear } from "@/components/custom/month-year-selector";
import { MultiSelectTech } from "@/components/custom/tech-multiselect";
import { Switch } from "../ui/switch";
import { ScrollArea } from "../ui/scroll-area";
import { PencilIcon } from "lucide-react";

interface Experience {
    id: number;
    name: string;
    position: string;
    description: string;
    startDate: string;
    endDate: string;
    techList: string[];
    isCurrent: boolean;
}

interface EditExperienceDialogProps {
    experience: Experience;
    onUpdate: (updated: Experience) => void;
    deleteLoading: boolean;
}

export function EditExperienceDialog({ experience, onUpdate, deleteLoading }: EditExperienceDialogProps) {
    const [open, setOpen] = useState(false);

    const [form, setForm] = useState({
        name: experience.name,
        position: experience.position,
        description: experience.description,
        startMonth: experience.startDate.split(" ")[0],
        startYear: experience.startDate.split(" ")[1],
        endMonth: experience.endDate.split(" ")[0],
        endYear: experience.endDate.split(" ")[1],
        techList: experience.techList.map((tech: any) => tech.id),
        isCurrent: experience.isCurrent ?? experience.endDate === " " ? true : false,
    });

    const handleSave = () => {
        onUpdate({
            id: experience.id,
            name: form.name,
            position: form.position,
            description: form.description,
            startDate: `${form.startMonth} ${form.startYear}`,
            endDate: `${form.endMonth} ${form.endYear}`,
            techList: form.techList,
            isCurrent: form.isCurrent,
        });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="btn flex-1 md:w-max" disabled={deleteLoading}>Edit <PencilIcon className="w-4 h-4" /></Button>
            </DialogTrigger>
            <DialogContent className="px-0">
                <ScrollArea className="h-[80dvh] px-5">
                    <DialogHeader>
                        <DialogTitle>Edit Experience</DialogTitle>
                    </DialogHeader>

                    <div className="grid gap-4 w-full mx-auto my-12">
                        <div className="space-y-2">
                            <Label>Name</Label>
                            <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                        </div>

                        <div className="space-y-2">
                            <Label>Position</Label>
                            <Input value={form.position} onChange={e => setForm(f => ({ ...f, position: e.target.value }))} />
                        </div>

                        <div className="space-y-2"    >
                            <Label>Description</Label>
                            <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                        </div>

                        <div className="flex gap-2">
                            <div className="flex-1">
                                <Label>Start Month</Label>
                                <SelectMonth value={form.startMonth} onChange={m => setForm(f => ({ ...f, startMonth: m }))} />
                            </div>
                            <div className="flex-1">
                                <Label>Start Year</Label>
                                <SelectYear value={form.startYear} onChange={y => setForm(f => ({ ...f, startYear: y }))} />
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <div className="flex-1">
                                <Label>End Month</Label>
                                <SelectMonth value={form.endMonth} onChange={m => setForm(f => ({ ...f, endMonth: m }))} />
                            </div>
                            <div className="flex-1">
                                <Label>End Year</Label>
                                <SelectYear value={form.endYear} onChange={y => setForm(f => ({ ...f, endYear: y }))} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Current Job</Label>
                            <Switch id="isCurrent" checked={form.isCurrent} onCheckedChange={c => setForm(f => ({ ...f, isCurrent: c }))} />
                        </div>

                        <div className="space-y-2">
                            <Label>Technologies</Label>
                            <MultiSelectTech
                                selected={form.techList}
                                onChange={techs => setForm(f => ({ ...f, techList: techs }))}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleSave} className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white mt-5 w-max">Update Experience</Button>
                    </DialogFooter>
                </ScrollArea>



            </DialogContent>
        </Dialog>
    );
}
