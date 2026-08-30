import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn("rounded-[14px] transition-transform duration-300 hover:-translate-y-1", className)}
      style={{
        background: "var(--portfolio-surface)",
        border: "1px solid var(--portfolio-surface-border)",
      }}
    >
      {children}
    </div>
  );
}
