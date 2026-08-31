"use client";

import { useState } from "react";
import { contactInfo } from "@/lib/portfolio-content";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function PortfolioMenu() {
  const [open, setOpen] = useState(false);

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

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="portfolio-menu-panel"
        className="font-heading fixed top-6 right-6 z-50 rounded-full px-5 py-2.5 text-xs font-black tracking-[0.04em] uppercase sm:top-8 sm:right-8"
        style={{ background: "var(--portfolio-fg)", color: "var(--portfolio-bg)" }}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id="portfolio-menu-panel"
          className="fixed top-20 right-6 z-40 flex w-[min(320px,calc(100vw-3rem))] flex-col gap-6 rounded-2xl p-7 shadow-2xl sm:top-24 sm:right-8"
          style={{ background: "var(--portfolio-surface)", color: "var(--portfolio-fg)" }}
        >
          <nav className="flex flex-col items-end gap-1.5">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-heading text-2xl font-black tracking-[-0.01em]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Muskan-Dawar-Resume.pdf"
              download="Muskan Dawar Resume.pdf"
              className="font-heading text-2xl font-black tracking-[-0.01em]"
              style={{ color: "var(--portfolio-accent)" }}
            >
              Résumé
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
