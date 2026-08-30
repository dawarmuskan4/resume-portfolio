import GlassCard from "./glass-card";
import type { ToolkitGroup } from "@/lib/portfolio-content";

type PortfolioToolkitGridProps = {
  groups: ToolkitGroup[];
  education: { degree: string; school: string; years: string; gpa: string };
};

export default function PortfolioToolkitGrid({ groups, education }: PortfolioToolkitGridProps) {
  return (
    <>
      <div className="mb-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <GlassCard key={group.title} className="p-[26px]">
            <div className="font-heading mb-3.5 text-[15px] font-bold">{group.title}</div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full px-2.5 py-1.5 font-mono text-[11.5px]"
                  style={{ border: "1px solid var(--portfolio-surface-border)" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="flex flex-wrap items-center justify-between gap-3 px-7 py-6">
        <div>
          <div className="font-heading text-base font-bold">{education.degree}</div>
          <div className="mt-1 text-[13px]" style={{ color: "var(--portfolio-muted)" }}>
            {education.school}
          </div>
        </div>
        <div
          className="flex items-center gap-3 font-mono text-[12.5px]"
          style={{ color: "var(--portfolio-muted)" }}
        >
          <span>{education.years}</span>
          <span>·</span>
          <span>{education.gpa}</span>
        </div>
      </GlassCard>
    </>
  );
}
