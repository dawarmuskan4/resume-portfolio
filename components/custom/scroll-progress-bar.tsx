"use client";

import { useEffect, useRef } from "react";
import { computeScrollPercent } from "@/lib/portfolio-motion";

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const pct = computeScrollPercent(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      if (barRef.current) barRef.current.style.width = pct + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 z-70 h-[2px] w-0"
      style={{ background: "linear-gradient(90deg, #7c6cf6, #22d3ee)" }}
    />
  );
}
