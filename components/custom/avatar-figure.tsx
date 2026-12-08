"use client";

import { useEffect, useRef } from "react";

// 3D avatar (public/avatar.jpg, 1024×1280) that turns toward the cursor, follows it with its eyes
// and breathes. Eyes: each opening gets an eye-white patch, and a circular copy of the
// original iris slides inside it. Coordinates below are in source-image pixels.
const IMG = { w: 1024, h: 1280, src: "/avatar.jpg" };
// Eye openings measured on the image: centre (cx, cy) and half-size (hw, hh).
// Each eye is a soft-edged copy of its own region that slides a few pixels toward the cursor,
// so whites and iris keep the render's own colours. MOVE_* are percent of the eye box at full deflection.
const EYES = [
  { cx: 421, cy: 401, hw: 41, hh: 14 },
  { cx: 591, cy: 386, hw: 40, hh: 16 },
];
const MOVE_X = 7.5, MOVE_Y = 4;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

// src: same 1024×1280 framing, so EYES still line up (avatar-cutout.webp = cyan keyed out).
export default function AvatarFigure({ className = "", src = IMG.src }: { className?: string; src?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const aim = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // eyes sit ~35% down the image; aim relative to that point, saturating ~half a screen away
      const span = Math.max(320, window.innerWidth * 0.45);
      aim.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / span));
      aim.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.35)) / span));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { aim.x = 0; aim.y = 0; if (!raf) raf = requestAnimationFrame(tick); };
    function tick() {
      cur.x += (aim.x - cur.x) * 0.09;
      cur.y += (aim.y - cur.y) * 0.09;
      el!.style.setProperty("--ax", cur.x.toFixed(4));
      el!.style.setProperty("--ay", cur.y.toFixed(4));
      raf = Math.abs(aim.x - cur.x) + Math.abs(aim.y - cur.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    }
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`[perspective:1200px] ${className}`} aria-hidden>
      <div className="avatar-breathe h-full w-full">
        <div
          className="relative h-full w-full origin-bottom will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--ax, 0) * 10px), calc(var(--ay, 0) * 6px), 0) rotateY(calc(var(--ax, 0) * 7deg)) rotateX(calc(var(--ay, 0) * -4deg))",
            aspectRatio: `${IMG.w} / ${IMG.h}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="absolute inset-0 h-full w-full select-none" draggable={false} />
          {EYES.map((e, k) => (
            <div
              key={k}
              className="absolute overflow-hidden"
              style={{
                left: pct(e.cx - e.hw, IMG.w), top: pct(e.cy - e.hh, IMG.h),
                width: pct(2 * e.hw, IMG.w), height: pct(2 * e.hh, IMG.h),
                maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)",
              }}
            >
              <div
                className="absolute inset-0"
                style={{ transform: `translate(calc(var(--ax, 0) * ${MOVE_X}%), calc(var(--ay, 0) * ${MOVE_Y}%))` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src} alt="" draggable={false} className="absolute max-w-none"
                  style={{
                    width: pct(IMG.w, 2 * e.hw), height: pct(IMG.h, 2 * e.hh),
                    left: `-${pct(e.cx - e.hw, 2 * e.hw)}`, top: `-${pct(e.cy - e.hh, 2 * e.hh)}`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
