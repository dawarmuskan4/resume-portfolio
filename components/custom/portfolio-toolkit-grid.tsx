import type { ToolkitGroup } from "@/lib/portfolio-content";

type PortfolioToolkitGridProps = {
  groups: ToolkitGroup[];
};

// One endless row per skill group, alternating direction. Hovering a row pauses it; hovering a skill lights it up.
// Each row holds two identical copies so translateX(-100% - gap) loops seamlessly (keyframes `marquee` in globals.css).
export default function PortfolioToolkitGrid({ groups }: PortfolioToolkitGridProps) {
  return (
    <div className="relative left-1/2 flex w-screen -translate-x-1/2 flex-col gap-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {groups.map((group, i) => {
        // short groups repeat so one copy is always wider than the screen
        const items = Array.from({ length: Math.ceil(14 / group.items.length) }, () => group.items).flat();
        return (
          <div
            key={group.title}
            className="skill-row group flex overflow-hidden py-2 [--gap:1.25rem]"
            style={{ "--duration": `${30 + items.length * 2.2}s` } as React.CSSProperties}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className={`flex shrink-0 animate-marquee items-center gap-[var(--gap)] pr-[var(--gap)] group-hover:[animation-play-state:paused] ${
                  i % 2 ? "[animation-direction:reverse]" : ""
                }`}
              >
                <li
                  className="font-heading rounded-full px-5 py-2 text-[22px] font-bold whitespace-nowrap text-white sm:text-[26px]"
                  style={{ background: "var(--portfolio-cyan)" }}
                >
                  {group.title}
                </li>
                {items.map((item, k) => (
                  <li key={k} className="flex items-center gap-[var(--gap)]">
                    <span
                      className="font-heading cursor-default text-[30px] font-bold whitespace-nowrap transition-colors duration-200 hover:text-[var(--portfolio-cyan)] sm:text-[40px]"
                      style={{ color: "var(--portfolio-fg)" }}
                    >
                      {item}
                    </span>
                    <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--portfolio-blush)" }} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        );
      })}
    </div>
  );
}
