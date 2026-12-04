"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const duration = 3600;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setPct(Math.round((1 - Math.pow(1 - p, 2)) * 100)); // ease-out: slows near 100
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDone(true);
        setTimeout(() => setHide(true), 900);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (hide) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[200] flex items-end justify-end p-8 transition-opacity duration-[900ms]"
      style={{
        background: "var(--portfolio-bg)",
        opacity: done ? 0 : 1,
        pointerEvents: done ? "none" : "auto",
      }}
    >
      <span
        className="font-heading text-[15vw] leading-none font-black sm:text-[8vw]"
        style={{ color: "var(--portfolio-fg)" }}
      >
        {pct}%
      </span>
    </div>
  );
}
