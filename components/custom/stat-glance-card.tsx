"use client";

import { useEffect, useRef, useState } from "react";
import GlassCard from "./glass-card";
import { easeOutCubic, formatStat } from "@/lib/portfolio-motion";

type StatGlanceCardProps = {
  targets: { years: number; users: number; rerender: number };
};

const ROWS: Array<{ key: "years" | "users" | "rerender"; label: string }> = [
  { key: "years", label: "Years experience" },
  { key: "users", label: "Users served" },
  { key: "rerender", label: "Re-render reduction" },
];

export default function StatGlanceCard({ targets }: StatGlanceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState({ years: 0, users: 0, rerender: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const countUp = () => {
      const duration = 1200;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const e = easeOutCubic(p);
        setValues({
          years: targets.years * e,
          users: targets.users * e,
          rerender: targets.rerender * e,
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          countUp();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [targets]);

  return (
    <GlassCard className="p-[26px] backdrop-blur-[10px]">
      <div
        ref={ref}
        className="mb-[18px] font-mono text-xs tracking-[0.06em]"
        style={{ color: "rgba(245,245,247,0.5)" }}
      >
        AT A GLANCE
      </div>
      <div className="flex flex-col gap-4">
        {ROWS.map((row, i) => (
          <div key={row.key}>
            {i > 0 && <div className="mb-4 h-px bg-white/[0.08]" />}
            <div className="font-[Sora,sans-serif] text-[30px] font-bold" style={{ color: "#c9c2ff" }}>
              {formatStat(row.key, values[row.key])}
            </div>
            <div className="text-[12.5px]" style={{ color: "rgba(245,245,247,0.55)" }}>
              {row.label}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
