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
        "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-bold",
        "transition-transform duration-200 hover:-translate-y-0.5",
        variant === "outline" && "border",
        variant === "solid" && "pill-solid",
        className
      )}
      style={
        variant === "solid"
          ? { background: "var(--portfolio-accent)", color: "var(--portfolio-bg)" }
          : { borderColor: "var(--portfolio-fg)", color: "var(--portfolio-fg)" }
      }
    >
      {children}
    </a>
  );
}
