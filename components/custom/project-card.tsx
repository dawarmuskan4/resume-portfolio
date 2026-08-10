"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion } from "motion/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const ProjectCard = ({ data: { image, title, description, link, techList } }: any) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={link} target="_blank" rel="noopener noreferrer">
      <Card
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "group transition-all duration-500 ease-in-out transform rounded-3xl bg-white dark:bg-neutral-900 hover:shadow-xl hover:scale-[1.015] overflow-hidden border border-transparent hover:border-neutral-300 dark:hover:border-neutral-700 py-0 gap-0 h-full"
        )}
      >
        <CardHeader className="p-0 overflow-hidden">
          <div className="relative w-full aspect-[3/2] overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className={cn(
                "transition-transform duration-500 ease-in-out group-hover:scale-105 w-full h-full object-contain object-center aspect-[3/2] rounded-3xl bg-radial-[at_50%_25%] from-blue-400 to-indigo-700 dark:from-black dark:to-blue-900 p-3"
              )}
            />
          </div>
        </CardHeader>

        <CardContent
          className={cn(
            "px-4 py-3 transition-all duration-500 ease-in-out justify-around flex flex-col flex-1 gap-2",
            isHovered && "translate-y-[-4px]"
          )}
        >
          <CardTitle className="text-lg font-semibold">
            {title}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground mt-2">
            {description}
          </CardDescription>
          <CardFooter className="flex items-center px-0 py-0">
            {
              techList.map((item: any, i: number) => (
                <Tooltip
                  key={i}

                >
                  <TooltipTrigger asChild>
                    <div className="flex items-center justify-center rounded-full border text-xs text-neutral-500 border-neutral-200 dark:border-neutral-500 bg-neutral-100 dark:bg-neutral-700 -mr-2 hover:z-10">
                      <Image width={20} height={20} src={item.image} alt={item.name} className="w-6 h-6 object-cover rounded-full" />
                    </div>

                  </TooltipTrigger>
                  <TooltipContent>
                    {item.name}
                  </TooltipContent>

                </Tooltip>
              ))
            }
          </CardFooter>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProjectCard;
