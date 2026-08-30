import { contactInfo } from "@/lib/portfolio-content";

export default function PortfolioFooter() {
  return (
    <footer
      className="relative z-1 mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-6 py-6 md:px-12"
      style={{ borderTop: "1px solid var(--portfolio-surface-border)" }}
    >
      <span className="font-mono text-[12.5px]" style={{ color: "var(--portfolio-muted)" }}>
        © 2026 Muskan Dawar
      </span>
      <div className="flex gap-5 text-sm">
        <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--portfolio-fg)" }}>
          LinkedIn
        </a>
        <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--portfolio-fg)" }}>
          GitHub
        </a>
      </div>
    </footer>
  );
}
