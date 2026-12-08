import type { ToolkitGroup } from "@/lib/portfolio-content";

type PortfolioToolkitGridProps = {
  groups: ToolkitGroup[];
};

// One endless line of skill pills inside a felt card (same card as Education), each group led by
// its name in small muted text. Hover pauses it. Two identical copies so translateX(-100% - gap)
// loops seamlessly (keyframes `marquee` in globals.css). Skills already shown in an earlier group are skipped.
export default function PortfolioToolkitGrid({ groups }: PortfolioToolkitGridProps) {
  const seen = new Set<string>();
  const line = groups.map((g) => ({ title: g.title, items: g.items.filter((s) => !seen.has(s) && seen.add(s)) }));
  const count = seen.size;

  return (
    <div className="felt-card overflow-hidden py-7 sm:py-8">
      <div
        className="skill-row group flex [--gap:0.5rem] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
        style={{ "--duration": `${count * 2.4}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 animate-marquee items-center gap-[var(--gap)] pr-[var(--gap)] group-hover:[animation-play-state:paused]"
          >
            {line.map((g) => (
              <li key={g.title} className="flex items-center gap-[var(--gap)]">
                <span className="mr-1 ml-6 text-[13px] font-medium whitespace-nowrap first:ml-0" style={{ color: "var(--portfolio-muted)" }}>
                  {g.title}
                </span>
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="cursor-default rounded-full px-4 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-[var(--portfolio-cyan)] hover:text-white"
                    style={{ background: "var(--portfolio-chip)", color: "var(--portfolio-chip-fg)" }}
                  >
                    {s}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
