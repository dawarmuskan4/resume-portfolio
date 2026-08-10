"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const VerticalListItem = ({
  data: { name, institution, position, description, degree, techList, startDate, endDate, startYear, endYear }, index
}: any) => {
  return (
    <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        type: "tween",
        stiffness: 400,
        damping: 20,
        duration: 0.5, // set a fixed duration
        delay: index === 1 ? index * 0.6 : index * 0.5, // delay based on duration
      }}
      viewport={{ once: true, amount: 0.5, margin: "200px" }}
      className="flex flex-col justify-between md:flex-row md:items-start">
      <div className="max-w-[80%]">
        <h2 className="font-medium text-neutral-900 dark:text-neutral-100">
          {name || institution}
        </h2>
        <div className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center">
          <p className="text-sm text-neutral-800 dark:text-neutral-200">
            {position || degree}
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {startDate || startYear} - {endDate || endYear}
          </p>
        </div>
        <p className="text-sm text-neutral-500">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {techList?.slice(0, 4).map((item: any, i: number) => (
            <Tooltip
              key={i}

            >
              <TooltipTrigger asChild>
                <div className="flex items-center justify-center rounded-full border text-xs text-neutral-500 border-neutral-500 bg-neutral-100 dark:bg-neutral-700 -mr-3 hover:z-10">
                  <Image width={20} height={20} src={item.image} alt={item.name} className="w-6 h-6 object-cover rounded-full" />
                </div>

              </TooltipTrigger>
              <TooltipContent>
                {item.name}
              </TooltipContent>

            </Tooltip>
          ))}
          {techList?.length > 4 && (
            <Tooltip>

              <TooltipTrigger asChild>
                <div className="flex items-center justify-center rounded-full px-2 border text-xs text-neutral-500 border-neutral-200 dark:border-neutral-500 bg-neutral-100 dark:bg-neutral-700 -mr-3 hover:z-10 cursor-default">
                  <span className="text-sm text-neutral-500 dark:text-neutral-300">+{techList?.length - 4} more</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {techList?.slice(4).map((item: any, i: number) => (
                  <div key={i}>{item.name}</div>
                ))}
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default VerticalListItem;
