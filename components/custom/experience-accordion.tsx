"use client";

import { useState } from "react";
import GlassCard from "./glass-card";
import { nextActiveIndex } from "@/lib/portfolio-motion";
import type { ExperienceEntry } from "@/lib/portfolio-content";

type ExperienceAccordionProps = {
  entries: ExperienceEntry[];
};

export default function ExperienceAccordion({ entries }: ExperienceAccordionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3.5">
      {entries.map((job, i) => {
        const isOpen = activeIndex === i;
        const panelId = `experience-panel-${i}`;
        return (
          <GlassCard key={job.company} className="overflow-hidden">
            <button
              onClick={() => setActiveIndex((current) => nextActiveIndex(current, i))}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full cursor-pointer items-center justify-between gap-5 px-7 py-6.5 text-left"
            >
              <div className="flex flex-wrap items-baseline gap-4">
                <span className="font-mono text-xs" style={{ color: "var(--portfolio-muted)" }}>
                  {job.index}
                </span>
                <span className="font-heading text-xl font-bold">{job.role}</span>
                <span className="text-sm" style={{ color: "var(--portfolio-muted)" }}>
                  {job.company}
                </span>
              </div>
              <div className="flex flex-shrink-0 items-center gap-4.5">
                <span
                  className="font-mono text-[12.5px] whitespace-nowrap"
                  style={{ color: "var(--portfolio-muted)" }}
                >
                  {job.dates}
                </span>
                <span
                  className="flex h-6.5 w-6.5 items-center justify-center rounded-full text-[15px] transition-transform duration-300"
                  style={{
                    color: "var(--portfolio-accent)",
                    border: "1px solid var(--portfolio-surface-border)",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </div>
            </button>
            <div
              id={panelId}
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows] duration-350 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden">
                <ul
                  className="mx-7 mb-7 flex max-w-[720px] flex-col gap-2.5 pl-4.5 text-[14.5px] leading-[1.65]"
                  style={{ color: "var(--portfolio-fg)", opacity: 0.85 }}
                >
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
