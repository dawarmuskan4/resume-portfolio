// components/MultiSelectTech.tsx
"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";

interface MultiSelectTechProps {
    selected: number[];
    onChange: (techs: number[]) => void;
}

export function MultiSelectTech({ selected, onChange }: MultiSelectTechProps) {
    const [techList, setTechList] = useState<number[] | unknown[]>([]);
    const [search, setSearch] = useState("");
    const [newTech, setNewTech] = useState("");
    const [isDialogOpen, setDialogOpen] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        fetchTechs(controller);

        return () => controller.abort();
    }, []);


    const fetchTechs = async (controller: AbortController) => {
        try {
            const res = await fetch("/api/technologies/get", { signal: controller.signal });
            const techs = await res.json();
            const nonDuplicatedTech = new Set(techs);

            const uniqueTechs = Array.from(nonDuplicatedTech);
            setTechList(uniqueTechs);
        } catch (error) {
            console.error("Error fetching technologies:", error);
        }
    };

    const handleToggle = (tech: number) => {
        if (selected.includes(tech)) {
            onChange(selected.filter(t => t !== tech));
        } else {
            onChange([...selected, tech]);
        }
    };

    const handleAddTech = async () => {
        if (!newTech.trim()) return;

        const res = await fetch("/api/technologies/add", {
            method: "POST",
            body: JSON.stringify({ name: newTech, type: "Front-End", image: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/frontend/react.svg" }),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const created = await res.json();

        setTechList(prev => [...prev, created]);
        onChange([...selected, created.id]);
        setNewTech("");
        setDialogOpen(false);
    };

    const filteredTechs = techList.filter((t: any) => t.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="space-y-2">
            <Input
                placeholder="Search tech..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <ScrollArea className="h-40 border rounded-md p-2 space-y-1">
                {filteredTechs.map((tech: any) => (
                    <Badge
                        key={tech.id}
                        variant={selected.includes(tech.id) ? "default" : "outline"}
                        onClick={() => handleToggle(tech.id)}
                        className="cursor-pointer hover:opacity-80 mr-1"
                    >
                        {tech.name}
                    </Badge>
                ))}
            </ScrollArea>

            {!filteredTechs.includes(search) && search.trim() && (
                <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button type="button" variant="outline" className="w-full mt-2">
                            + Add {search} to technologies
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Technology</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-2">
                            <Label>Technology Name</Label>
                            <Input value={newTech} onChange={(e) => setNewTech(e.target.value)} placeholder="e.g. React Native" />
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddTech}>Add</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
