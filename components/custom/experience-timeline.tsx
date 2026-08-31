import GlassCard from "./glass-card";
import type { ExperienceEntry } from "@/lib/portfolio-content";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

export default function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      <div
        className="absolute top-0 bottom-0 left-[15px] w-px md:left-1/2 md:-translate-x-1/2"
        style={{ background: "var(--portfolio-surface-border)" }}
      />
      <div className="flex flex-col gap-10">
        {entries.map((job, i) => {
          const onRight = i % 2 === 1;
          return (
            <div key={job.company} className="grid grid-cols-[32px_1fr] gap-x-6 md:grid-cols-[1fr_32px_1fr] md:gap-x-10">
              <div
                className="col-start-1 mt-1.5 h-3.5 w-3.5 justify-self-center rounded-full md:col-start-2"
                style={{ background: "var(--portfolio-accent)", boxShadow: "0 0 0 4px var(--portfolio-bg)" }}
              />
              <div className={`col-start-2 ${onRight ? "md:col-start-3" : "md:col-start-1"}`}>
                <ExperienceCard job={job} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ExperienceCard({ job }: { job: ExperienceEntry }) {
  return (
    <GlassCard className="p-6">
      <div className="mb-1 flex flex-wrap items-baseline gap-3">
        <span className="font-mono text-xs" style={{ color: "var(--portfolio-muted)" }}>
          {job.index}
        </span>
        <span className="font-heading text-xl font-bold">{job.role}</span>
      </div>
      <div className="mb-3 flex flex-wrap items-baseline gap-3 text-sm" style={{ color: "var(--portfolio-muted)" }}>
        <span>{job.company}</span>
        <span className="font-mono text-[12.5px] whitespace-nowrap">{job.dates}</span>
      </div>
      <ul
        className="flex flex-col gap-2 pl-4.5 text-[14.5px] leading-[1.65]"
        style={{ color: "var(--portfolio-fg)", opacity: 0.85 }}
      >
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </GlassCard>
  );
}
