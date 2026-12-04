import type { ProjectEntry } from "@/lib/portfolio-content";

type PortfolioProjectsGridProps = {
  projects: ProjectEntry[];
};

const groups = ["Independent", "Anervea Data Labs", "United We Care"] as const;

// Grouped by where they were built. Within a group, cards stick a little lower than the previous one,
// so scrolling stacks them like a pile of felt swatches.
export default function PortfolioProjectsGrid({ projects }: PortfolioProjectsGridProps) {
  return (
    <div className="flex flex-col gap-20">
      {groups.map((group) => (
        <div key={group}>
          <h3 className="font-heading mb-6 text-[22px] font-bold" style={{ color: "var(--portfolio-accent)" }}>
            {group === "Independent" ? "On my own" : `At ${group}`}
          </h3>
          <div className="flex flex-col gap-6">
            {projects
              .filter((p) => p.group === group)
              .map((p, i) => (
                <article key={p.title} className="felt-card sticky p-7 sm:p-10" style={{ top: `${96 + i * 24}px` }}>
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="max-w-[720px]">
                      {p.kicker !== group && (
                        <div className="text-[14px] font-medium" style={{ color: "var(--portfolio-muted)" }}>
                          {p.kicker}
                        </div>
                      )}
                      <h4 className="font-heading mt-1 text-[26px] leading-tight font-bold sm:text-[30px]">{p.title}</h4>
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-5 py-2.5 text-[14.5px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                        style={{ background: "var(--portfolio-cyan)" }}
                      >
                        Open live project
                      </a>
                    )}
                  </div>
                  <p className="mt-5 max-w-[760px] text-[16px] leading-[1.7]" style={{ opacity: 0.86 }}>
                    {p.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
