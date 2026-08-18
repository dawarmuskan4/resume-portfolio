import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  variant: "solid" | "outline";
  download?: string;
  target?: string;
  rel?: string;
  className?: string;
};

export default function MagneticButton({
  children,
  href,
  variant,
  download,
  target,
  rel,
  className,
}: MagneticButtonProps) {
  return (
    <a
      href={href}
      download={download}
      target={target}
      rel={rel}
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-[15px] font-medium",
        "transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5",
        variant === "solid"
          ? "font-bold text-[#0a0b0e] hover:shadow-[0_12px_28px_-10px_rgba(124,108,246,0.55)]"
          : "border border-white/[0.18] text-[#f5f5f7] hover:shadow-[0_12px_28px_-10px_rgba(124,108,246,0.55)]",
        className
      )}
      style={
        variant === "solid"
          ? { background: "linear-gradient(135deg, #7c6cf6, #6a5af0)" }
          : undefined
      }
    >
      {children}
    </a>
  );
}
