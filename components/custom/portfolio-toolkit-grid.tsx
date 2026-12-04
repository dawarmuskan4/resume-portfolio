import type { ToolkitGroup } from "@/lib/portfolio-content";

type PortfolioToolkitGridProps = {
  groups: ToolkitGroup[];
};

export default function PortfolioToolkitGrid({ groups }: PortfolioToolkitGridProps) {
  return (
    <>
      {/* numbered full-width rows, matching the project cards */}
      <div className="flex flex-col">
        {groups.map((group, i) => (
          <div
            key={group.title}
            className="group grid gap-5 border-t py-8 transition-colors md:grid-cols-[90px_0.8fr_1.6fr] md:items-start md:gap-8"
            style={{ borderColor: "var(--portfolio-fg)" }}
          >
            <span className="font-heading text-5xl leading-none" style={{ opacity: 0.85 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-xl sm:text-2xl">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full px-3.5 py-2 font-mono text-[12px] transition-colors hover:text-[var(--portfolio-bg)] hover:[background:var(--portfolio-accent)]"
                  style={{ border: "1px solid var(--portfolio-surface-border)" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="border-t" style={{ borderColor: "var(--portfolio-fg)" }} />
      </div>

    </>
  );
}
