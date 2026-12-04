"use client";

import { useEffect, useRef, useState } from "react";
import type { ExperienceEntry } from "@/lib/portfolio-content";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Slow eased scroll (browser smooth-scroll is too quick); resolves when finished.
function scrollToCenter(el: HTMLElement, duration = 1600) {
  return new Promise<void>((resolve) => {
    const from = window.scrollY;
    const to = from + el.getBoundingClientRect().top - (window.innerHeight - el.offsetHeight) / 2;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo(0, from + (to - from) * ease(t));
      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}

// Entries appear one by one: the next hidden entry reveals once it scrolls into view,
// then the page smooth-scrolls to centre it. Each entry reveals once, so scrolling is never trapped.
export default function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  const [shown, setShown] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    if (shown >= entries.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(entries.length);
      return;
    }
    const check = () => {
      const el = refs.current[shown];
      if (!el || busy.current) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.75) {
        busy.current = true;
        setShown(shown + 1);
        setTimeout(async () => {
          await scrollToCenter(el);
          busy.current = false;
          window.dispatchEvent(new Event("scroll")); // let the next entry check
        }, 700);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => window.removeEventListener("scroll", check);
  }, [shown, entries.length]);

  return (
    <div className="relative">
      <div
        className="absolute top-0 bottom-0 left-[15px] w-px md:left-1/2 md:-translate-x-1/2"
        style={{ background: "var(--portfolio-line)", width: 2 }}
      />
      <div className="flex flex-col gap-10">
        {entries.map((job, i) => {
          const onRight = i % 2 === 1;
          return (
            <div
              key={job.company}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`grid transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                i < shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              } grid grid-cols-[32px_1fr] gap-x-6 md:grid-cols-[1fr_32px_1fr] md:gap-x-10`}
            >
              <div
                className="col-start-1 mt-7 h-4 w-4 justify-self-center rounded-full md:col-start-2"
                style={{ background: "var(--portfolio-cyan)", boxShadow: "0 0 0 5px var(--portfolio-bg), 0 0 0 7px var(--portfolio-line)" }}
              />
              <div className={`col-start-2 ${onRight ? "md:col-start-3" : "md:col-start-1"}`}>
                <ExperienceCard job={job} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ExperienceCard({ job }: { job: ExperienceEntry }) {
  return (
    <div className="felt-card p-7">
      <h3 className="font-heading text-[22px] leading-tight font-bold">{job.role}</h3>
      <div className="mt-1.5 mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14.5px]" style={{ color: "var(--portfolio-muted)" }}>
        <span className="font-semibold" style={{ color: "var(--portfolio-accent)" }}>{job.company}</span>
        <span className="whitespace-nowrap">{job.dates}</span>
      </div>
      <ul className="flex list-disc flex-col gap-2 pl-4.5 text-[15px] leading-[1.65] marker:text-[var(--portfolio-cyan)]" style={{ color: "var(--portfolio-fg)", opacity: 0.86 }}>
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
