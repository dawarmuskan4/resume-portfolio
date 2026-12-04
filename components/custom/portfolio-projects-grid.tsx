import type { ProjectEntry } from "@/lib/portfolio-content";

type PortfolioProjectsGridProps = {
  projects: ProjectEntry[];
};

const groups = ["Independent", "Anervea Data Labs", "United We Care"] as const;

// Stacked, numbered cards: each card sticks a little lower than the previous one,
// so scrolling stacks them on top of each other (motionsites-style).
export default function PortfolioProjectsGrid({ projects }: PortfolioProjectsGridProps) {
  return (
    <div className="flex flex-col gap-24">
      {groups.map((group) => (
        <div key={group}>
          <div
            className="mb-6 font-mono text-[12px] tracking-[0.1em] uppercase"
            style={{ color: "var(--portfolio-muted)" }}
          >
            {group}
          </div>
          <div className="flex flex-col gap-6">
            {projects
              .filter((p) => p.group === group)
              .map((p, i) => (
                <article
                  key={p.title}
                  className="sticky rounded-[32px] p-6 sm:p-9"
                  style={{
                    top: `${96 + i * 28}px`,
                    background: "var(--portfolio-bg)",
                    border: "1.5px solid var(--portfolio-fg)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-5">
                    <div className="flex items-center gap-6 sm:gap-9">
                      <span
                        className="font-heading text-6xl leading-none sm:text-7xl"
                        style={{ color: "var(--portfolio-fg)", opacity: 0.85 }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="font-mono text-[12px] tracking-[0.08em] uppercase">{p.kicker}</div>
                        <h3 className="font-heading mt-1.5 text-xl sm:text-2xl">{p.title}</h3>
                      </div>
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-5 py-2.5 font-mono text-[12px] tracking-[0.06em] uppercase"
                        style={{ border: "1.5px solid var(--portfolio-fg)" }}
                      >
                        Live project
                      </a>
                    )}
                  </div>
                  <div className="mt-7 grid gap-4 md:grid-cols-[1.4fr_1fr]">
                    <p
                      className="rounded-[24px] p-6 text-[15px] leading-[1.7]"
                      style={{
                        background: "var(--portfolio-surface)",
                        border: "1px solid var(--portfolio-surface-border)",
                      }}
                    >
                      {p.description}
                    </p>
                    <div
                      className="flex flex-wrap content-start gap-2 rounded-[24px] p-6"
                      style={{
                        background: "var(--portfolio-surface)",
                        border: "1px solid var(--portfolio-surface-border)",
                      }}
                    >
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full px-3 py-1.5 font-mono text-[12px]"
                          style={{
                            border: "1px solid var(--portfolio-surface-border)",
                            color: "var(--portfolio-accent)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
