"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { contactInfo } from "@/lib/portfolio-content";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Sections in page order; education has no link, so while it's in view nothing is highlighted.
const SPY_IDS = ["about", "experience", "projects", "skills", "education", "contact"];

// Scroll-spy: the section whose top has passed 40% of the viewport is "current". Hero = none.
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      // last section bottoms out: at the very end of the page, the last one wins
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atEnd ? SPY_IDS[SPY_IDS.length - 1] : current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return active;
}

export default function PortfolioMenu() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <>
      <a
        href="#top"
        aria-label="Muskan Dawar — home"
        className="font-heading fixed top-6 left-6 z-50 text-[28px] leading-none font-black tracking-[-0.03em] lowercase sm:top-8 sm:left-8"
        style={{ color: "var(--portfolio-fg)" }}
      >
        md<span style={{ color: "var(--portfolio-accent)" }}>.</span>
      </a>

      {/* desktop: inline navbar; the Menu button below takes over on small screens */}
      <nav
        aria-label="Sections"
        className="fixed top-8 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1.5 shadow-[var(--portfolio-shadow)] backdrop-blur-md md:flex"
        style={{ background: "color-mix(in srgb, var(--portfolio-surface) 75%, transparent)", border: "1px solid var(--portfolio-surface-border)" }}
      >
        {LINKS.map((link) => {
          const on = active === link.href.slice(1);
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={on ? "location" : undefined}
              className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 ${on ? "text-white" : "hover:bg-[var(--portfolio-chip)]"}`}
              style={on ? { background: "var(--portfolio-cyan)" } : undefined}
            >
              {link.label}
            </a>
          );
        })}
        <span className="mx-1 h-5 w-px" style={{ background: "var(--portfolio-surface-border)" }} />
        <a
          href="/Muskan-Dawar-Resume.pdf"
          download="Muskan Dawar Resume.pdf"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors hover:bg-[var(--portfolio-chip)]"
        >
          Résumé <Download className="h-3.5 w-3.5" strokeWidth={2.5} />
        </a>
      </nav>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="portfolio-menu-panel"
        className="font-heading fixed top-6 right-6 z-50 rounded-full px-5 py-2.5 text-xs font-black tracking-[0.04em] uppercase sm:top-8 sm:right-8 md:hidden"
        style={{ background: "var(--portfolio-fg)", color: "var(--portfolio-bg)" }}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id="portfolio-menu-panel"
          className="fixed top-20 right-6 z-40 flex md:hidden w-[min(320px,calc(100vw-3rem))] flex-col gap-6 rounded-2xl p-7 shadow-2xl sm:top-24 sm:right-8"
          style={{ background: "var(--portfolio-surface)", color: "var(--portfolio-fg)" }}
        >
          <nav className="flex flex-col items-end gap-1.5">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href.slice(1) ? "location" : undefined}
                className="font-heading text-2xl font-black tracking-[-0.01em]"
                style={active === link.href.slice(1) ? { color: "var(--portfolio-accent)" } : undefined}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Muskan-Dawar-Resume.pdf"
              download="Muskan Dawar Resume.pdf"
              className="font-heading inline-flex items-center gap-2 text-2xl font-black tracking-[-0.01em]"
            >
              Résumé <Download className="h-5 w-5" strokeWidth={2.5} />
            </a>
          </nav>
          <div
            className="flex items-center justify-end gap-4 pt-5 text-xs font-medium tracking-[0.02em] uppercase"
            style={{ borderTop: "1px solid var(--portfolio-surface-border)" }}
          >
            <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      )}
    </>
  );
}
