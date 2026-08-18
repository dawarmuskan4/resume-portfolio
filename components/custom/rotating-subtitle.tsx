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
      className="mb-[26px] min-h-[30px] font-mono text-[22px] font-medium"
      style={{ color: "#c9c2ff" }}
    >
      {titles[index]}
    </h2>
  );
}
