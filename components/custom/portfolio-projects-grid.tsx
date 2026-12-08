"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type WheelEvent } from "react";
import type { ProjectEntry } from "@/lib/portfolio-content";

type PortfolioProjectsGridProps = {
  projects: ProjectEntry[];
};

// Photo-stack carousel: the active project sits in front, in focus; the ones before it peek out
// on the left, the ones after it on the right, each tilted like a loose photograph.
// It loops (after the last comes the first) and advances on its own every AUTO_MS,
// pausing on hover, focus, drag, off-screen, and under reduced motion.
// All cards share one grid cell, so the stack is as tall as the tallest card (no measuring).
const AUTO_MS = 5000;

export default function PortfolioProjectsGrid({ projects }: PortfolioProjectsGridProps) {
  const [active, setActive] = useState(0);
  const [dx, setDx] = useState(0); // live drag offset in px
  const downX = useRef<number | null>(null);
  const moved = useRef(false);
  const wheel = useRef({ sum: 0, lock: 0 });
  const n = projects.length;
  const go = (i: number) => setActive(((i % n) + n) % n);
  // signed distance from the active card around the loop, in -floor(n/2)..ceil(n/2)-1
  const dist = (i: number, a: number) => ((i - a + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

  // a card that wraps from one side to the other must not slide across the stack
  const prevActive = useRef(active);
  useEffect(() => {
    prevActive.current = active;
  }, [active]);

  // autoplay
  const stack = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.4 });
    if (stack.current) io.observe(stack.current);
    return () => io.disconnect();
  }, []);
  const playing = !hovered && !focused && !dx && onScreen && !reduced;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => !document.hidden && setActive((a) => (a + 1) % n), AUTO_MS);
    return () => clearTimeout(t);
  }, [playing, active, n]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };
  // drag the stack itself: cards follow the pointer, release past 70px flips to the next/previous
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    downX.current = e.clientX;
    moved.current = false;
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (downX.current === null) return;
    const x = e.clientX - downX.current;
    if (!moved.current && Math.abs(x) > 6) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (moved.current) setDx(x);
  };
  const onUp = () => {
    if (downX.current === null) return;
    downX.current = null;
    if (Math.abs(dx) > 70) go(active + (dx < 0 ? 1 : -1));
    setDx(0);
  };
  // a drag should not also count as a click on a card or link
  const onClickCapture = (e: React.MouseEvent) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
      moved.current = false;
    }
  };
  // trackpad: two-finger horizontal swipe, one card per gesture
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const now = Date.now();
    if (now < wheel.current.lock) return;
    wheel.current.sum += e.deltaX;
    if (Math.abs(wheel.current.sum) > 60) {
      go(active + (wheel.current.sum > 0 ? 1 : -1));
      wheel.current = { sum: 0, lock: now + 600 };
    }
  };

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={onKey}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-10">
        <div
          ref={stack}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className={`mx-auto grid w-[min(620px,80vw)] touch-pan-y select-none ${dx ? "cursor-grabbing" : "cursor-grab"}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClickCapture={onClickCapture}
          onWheel={onWheel}
          onDragStart={(e) => e.preventDefault()}
        >
          {projects.map((p, i) => {
            const d = dist(i, active);
            const far = Math.abs(d);
            const jump = Math.abs(d - dist(i, prevActive.current)) > 1;
            const tilt = d === 0 ? 0 : i % 2 ? 2.5 : -2.5;
            return (
              <article
                key={p.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                onClick={d !== 0 ? () => go(i) : undefined}
                className={`[grid-area:1/1] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${dx ? "transition-none" : jump ? "transition-opacity duration-700" : "transition-[transform,filter,opacity] duration-700"} ${d !== 0 ? "cursor-pointer" : ""}`}
                style={{
                  transform: `translateX(calc(${d * 24}% + ${d === 0 ? dx : dx * 0.35}px)) scale(${1 - far * 0.1}) rotate(${tilt + (d === 0 ? dx * 0.015 : 0)}deg)`,
                  zIndex: n - far,
                  filter: d === 0 ? "none" : `blur(${far * 1.2}px) saturate(0.6) brightness(0.96)`,
                  opacity: far > 2 ? 0 : 1,
                }}
              >
                {/* inert on the contents only: hides links from Tab, but the card still takes the click */}
                <div inert={d !== 0}>
                  <Photo p={p} />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-6">
        <Arrow dir={-1} onClick={() => go(active - 1)} />
        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.title}
              aria-label={`Show ${p.title.split(" — ")[0]}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className="relative h-2.5 overflow-hidden rounded-full transition-all duration-500 motion-reduce:transition-none"
              style={{ width: i === active ? 36 : 10, background: i === active ? "color-mix(in srgb, var(--portfolio-cyan) 35%, transparent)" : "var(--portfolio-line)" }}
            >
              {/* fills up until the next card comes in */}
              {i === active && (
                <span
                  key={`${active}-${playing}`}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: "var(--portfolio-cyan)",
                    width: reduced ? "100%" : undefined,
                    animation: reduced ? undefined : `dotFill ${AUTO_MS}ms linear forwards ${playing ? "running" : "paused"}`,
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <Arrow dir={1} onClick={() => go(active + 1)} />
      </div>
    </div>
  );
}

// A project as a photograph: white border, cyan "print" with the name, caption below.
function Photo({ p }: { p: ProjectEntry }) {
  const [name, subtitle] = p.title.split(" — ");
  const where = p.group === "Independent" ? p.kicker : p.group;
  return (
    <div className="felt-card p-3 sm:p-4" style={{ background: "var(--portfolio-surface)" }}>
      <div
        className="relative flex min-h-[230px] flex-col justify-end rounded-[20px] p-6 sm:min-h-[260px] sm:p-8"
        style={{ background: "var(--portfolio-chip)" }}
      >
        <div className="absolute top-6 left-6 text-[14px] font-semibold sm:top-8 sm:left-8" style={{ color: "var(--portfolio-chip-fg)" }}>{where}</div>
        {p.stat && (
          <div className="absolute top-5 right-5 rounded-2xl px-4 py-2.5 text-right sm:top-7 sm:right-7" style={{ background: "var(--portfolio-surface)" }}>
            <div className="font-heading text-[24px] leading-none font-extrabold whitespace-nowrap sm:text-[28px]" style={{ color: "var(--portfolio-accent)" }}>{p.stat.value}</div>
            <div className="mt-1 text-[12px]" style={{ color: "var(--portfolio-muted)" }}>{p.stat.label}</div>
          </div>
        )}
        <h3 className="font-heading text-[32px] leading-[1.05] font-bold sm:text-[44px]">{name}</h3>
        {subtitle && <div className="mt-2 text-[15px] font-medium sm:text-[16px]" style={{ color: "var(--portfolio-muted)" }}>{subtitle}</div>}
      </div>
      <div className="px-3 pt-6 pb-3 sm:px-4">
        <p className="text-[15.5px] leading-[1.7]" style={{ opacity: 0.86 }}>
          {p.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {p.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto rounded-full px-5 py-2.5 text-[14.5px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
              style={{ background: "var(--portfolio-cyan)" }}
            >
              Open live project
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      aria-label={dir < 0 ? "Previous project" : "Next project"}
      onClick={onClick}
      className="grid h-12 w-12 place-items-center rounded-full border transition-[opacity,transform] duration-200 hover:-translate-y-0.5"
      style={{ borderColor: "var(--portfolio-line)", color: "var(--portfolio-fg)" }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={dir < 0 ? "M11 3 5 9l6 6" : "M7 3l6 6-6 6"} />
      </svg>
    </button>
  );
}
