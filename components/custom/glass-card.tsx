import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-white/[0.09] bg-white/[0.04]",
        "transition-[transform,border-color,box-shadow] duration-300",
        "hover:-translate-y-1 hover:border-[#7c6cf6]/45 hover:shadow-[0_20px_40px_-20px_rgba(124,108,246,0.35)]",
        className
      )}
    >
      {children}
    </div>
  );
}
