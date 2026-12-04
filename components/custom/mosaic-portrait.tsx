"use client";

import { useEffect, useRef } from "react";

// Portrait built from small square tiles on a 2D canvas:
// 1. shrink the photo to cols×rows (one pixel = one tile), 2. drop the white backdrop,
// 3. tile brightness/size/opacity follow the pixel's luminance after local-contrast sharpening
// (bright tiles fill their cell so skin reads as a continuous surface), 4. tiles fly in, lean away from the cursor,
// and burst outward as the page scrolls.
const SRC = "/portrait.jpg";
const ASPECT = 1166 / 1349;
const COLS = 128;

type Tile = {
  hx: number; hy: number; sx: number; sy: number; ox: number; oy: number;
  qx: number; qy: number; s: number; al: number; col: string; delay: number; ph: number;
};

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  v = clamp((v - a) / (b - a));
  return v * v * (3 - 2 * v);
};

export default function MosaicPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dead = false; // stale (StrictMode / hot-reload) instances must not build or loop
    let img: HTMLImageElement | null = null;
    let tiles: Tile[] = [];
    let W = 0, H = 0, dpr = 1, t0 = 0, last = 0, raf = 0, scat = 0, visible = true;
    const ptr = { x: -9999, y: -9999 };

    function build() {
      if (dead || !img || !cv || !ctx) return;
      const r = cv.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      if (!W || !H) return;
      const dark = document.documentElement.classList.contains("dark");

      const ph = Math.min(H * 0.82, W * 0.8 / ASPECT);
      const pw = ph * ASPECT;
      const cell = pw / COLS;
      const cols = COLS, rows = Math.round(ph / cell);
      const bx = W * 0.5 - pw / 2, by = H * 0.12;

      const src = document.createElement("canvas");
      src.width = cols; src.height = rows;
      const g = src.getContext("2d", { willReadFrequently: true })!;
      g.imageSmoothingQuality = "high";
      g.drawImage(img, 0, 0, cols, rows);
      const d = g.getImageData(0, 0, cols, rows).data;

      // local contrast (unsharp mask): lifts eyes, brows, lips and hair strands out of flat tones
      const L = new Float32Array(cols * rows);
      for (let i = 0; i < L.length; i++) L[i] = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255;
      const blur = new Float32Array(L.length);
      const R = 3;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let acc = 0, n = 0;
          for (let yy = Math.max(0, y - R); yy <= Math.min(rows - 1, y + R); yy++)
            for (let xx = Math.max(0, x - R); xx <= Math.min(cols - 1, x + R); xx++) { acc += L[yy * cols + xx]; n++; }
          blur[y * cols + x] = acc / n;
        }
      }

      tiles = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const k0 = y * cols + x;
          const lum = clamp(L[k0] + 1.6 * (L[k0] - blur[k0]));
          // white backdrop is "not subject"; the key is how far below white the pixel is
          const min = Math.min(d[i], d[i + 1], d[i + 2]) / 255;
          let a = smooth(0.9, 0.7, min);
          const u = x / cols, v = y / rows;
          a *= smooth(0, 0.06, u) * smooth(0, 0.06, 1 - u) * (1 - 0.9 * smooth(0.7, 1, v));
          a *= 0.9 + 0.2 * Math.random();
          if (a < 0.16) continue;
          // real photo colour: sharpened, saturated, then lifted (more on dark so hair reads against black)
          const sharp = lum - L[k0];
          // dark: lift so hair reads on black; light: contrast around mid-grey so skin doesn't fade into the paper
          const ch = [d[i], d[i + 1], d[i + 2]].map((c) => {
            const v = L[k0] + 1.35 * (c / 255 - L[k0]) + sharp;
            return Math.round(255 * clamp(dark ? 0.06 + 1.12 * v : 0.5 + 1.25 * (v - 0.5) - 0.06));
          });
          const col = `rgb(${ch[0]},${ch[1]},${ch[2]})`;
          const hx = bx + x * cell, hy = by + y * cell;
          const ang = Math.random() * 6.283, dist = 60 + Math.random() * Math.max(W, H) * 0.45;
          const q = Math.random() * 6.283, qd = 80 + Math.random() * Math.max(W, H) * 0.5;
          tiles.push({
            hx, hy, sx: hx + Math.cos(ang) * dist, sy: hy + Math.sin(ang) * dist, ox: 0, oy: 0,
            qx: Math.cos(q) * qd, qy: Math.sin(q) * qd - Math.random() * H * 0.15,
            s: Math.max(1.2, cell * (dark ? 0.92 : 1.05) * Math.min(1, 0.55 + a)), // round dots, small gap between them
            al: Math.min(1, a * 1.4),
            col, delay: Math.random() * 700 + (y / rows) * 500, ph: Math.random() * 6.283,
          });
        }
      }
      t0 = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function frame(now: number) {
      raf = 0;
      if (dead || !ctx) return;
      const t = now - t0;
      const dt = Math.min(64, last ? now - last : 16.7);
      last = now;
      const k = 1 - Math.pow(0.88, dt / 16.7);
      const aim = calm ? 0 : clamp(window.scrollY / (H * 0.7));
      scat += (aim - scat) * k;
      const e = scat * scat * (3 - 2 * scat);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const rect = cv!.getBoundingClientRect();
      for (const o of tiles) {
        let p = clamp(((calm ? 9999 : t) - o.delay) / 1100);
        if (p <= 0) continue;
        p = 1 - Math.pow(1 - p, 4);
        const dx = o.hx - (ptr.x - rect.left), dy = o.hy - (ptr.y - rect.top);
        const d2 = dx * dx + dy * dy;
        let tx = 0, ty = 0;
        if (!calm && d2 < 8100) {
          const dd = Math.sqrt(d2) || 1, f = (1 - dd / 90) * 11;
          tx = (dx / dd) * f; ty = (dy / dd) * f;
        }
        o.ox += (tx - o.ox) * k; o.oy += (ty - o.oy) * k;
        const px = o.sx + (o.hx - o.sx) * p + o.ox + o.qx * e;
        const py = o.sy + (o.hy - o.sy) * p + o.oy + o.qy * e;
        if (px < -o.s || py < -o.s || px > W || py > H) continue;
        ctx.globalAlpha = o.al * p * (calm ? 1 : 0.84 + 0.16 * Math.sin(t * 0.0013 + o.ph)) * (1 - 0.85 * e);
        ctx.fillStyle = o.col;
        ctx.beginPath();
        ctx.arc(px + o.s / 2, py + o.s / 2, o.s / 2, 0, 6.283);
        ctx.fill();
      }
      const settled = calm && t > 50;
      if (visible && !settled) raf = requestAnimationFrame(frame);
    }

    const onMove = (ev: PointerEvent) => { ptr.x = ev.clientX; ptr.y = ev.clientY; };
    const wake = () => { if (visible && !raf) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); });
    io.observe(cv);
    const mo = new MutationObserver(build); // theme toggle repaints the tiles
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove);
    const ro = new ResizeObserver(build); // also retries if the canvas had no size when the photo loaded
    ro.observe(cv);

    const im = new Image();
    im.onload = () => { img = im; build(); };
    im.src = SRC;

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect(); mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 h-full w-full opacity-30 md:w-[52%] md:opacity-100"
    />
  );
}
