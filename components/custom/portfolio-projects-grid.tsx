import GlassCard from "./glass-card";
import type { ProjectEntry } from "@/lib/portfolio-content";

type PortfolioProjectsGridProps = {
  projects: ProjectEntry[];
};

export default function PortfolioProjectsGrid({ projects }: PortfolioProjectsGridProps) {
  return (
    <div className="grid gap-4.5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
      {projects.map((p) => (
        <GlassCard key={p.title} className="flex flex-col gap-3 p-[30px]">
          <div
            className="font-mono text-[11.5px] tracking-[0.06em] uppercase"
            style={{ color: "var(--portfolio-muted)" }}
          >
            {p.kicker}
          </div>
          <div className="font-heading text-[19px] font-bold">{p.title}</div>
          <p className="text-sm leading-[1.65]" style={{ color: "var(--portfolio-fg)", opacity: 0.8 }}>
            {p.description}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-1.5 font-mono text-[11.5px]"
                style={{
                  border: "1px solid var(--portfolio-surface-border)",
                  color: p.flagship ? "var(--portfolio-accent)" : "var(--portfolio-fg)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-[13.5px] font-semibold"
              style={{ color: "var(--portfolio-accent)" }}
            >
              View →
            </a>
          )}
        </GlassCard>
      ))}
    </div>
  );
}
