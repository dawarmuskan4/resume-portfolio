"use client";
import React, { FC } from "react";

import { motion } from "motion/react";

interface SectionHeadingProps {
  value: string;
}

const SectionHeading: FC<SectionHeadingProps> = ({ value }) => {
  return (
    <motion.div
    initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    transition={{
      type: "spring",
      stiffness: 400,
      damping: 20,
      delay: 0.3, // feel free to tweak
    }}
    viewport={{ once: true }}

      className="relative inset-0 h-full w-max px-2 py-1 scale-[1.04] bg-neutral-100 dark:bg-neutral-800"
      style={{ opacity: 1 }}
    >
      <div className="absolute -top-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -top-px -right-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -bottom-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>
      <div className="absolute -right-px -bottom-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700"></div>

      <h2 className="text-sm font-semibold">{value}</h2>
    </motion.div>
  );
};

export default SectionHeading;
