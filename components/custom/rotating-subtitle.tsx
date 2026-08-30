"use client";

import { useEffect, useState } from "react";

type RotatingSubtitleProps = {
  titles: string[];
  intervalMs?: number;
};

export default function RotatingSubtitle({ titles, intervalMs = 2600 }: RotatingSubtitleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % titles.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [titles.length, intervalMs]);

  return (
    <h2
      className="font-serif-accent mb-[26px] min-h-[30px] text-[26px]"
      style={{ color: "var(--portfolio-accent)" }}
    >
      {titles[index]}
    </h2>
  );
}
