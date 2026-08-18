"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isInRevealZone } from "@/lib/portfolio-motion";
import { cn } from "@/lib/utils";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
};

export default function RevealSection({ children, className }: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      if (isInRevealZone(rect.top, rect.bottom, window.innerHeight)) {
        el.classList.add("is-visible");
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div ref={ref} data-reveal="" className={cn(className)}>
      {children}
    </div>
  );
}
