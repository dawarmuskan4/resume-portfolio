import type { ExperienceEntry } from "@/lib/portfolio-content";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

// Single column: dates and location in a narrow left rail, role and bullets on the right.
// The rail line and dots mark the sequence; on mobile the rail stacks above each entry.
export default function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <ol className="relative">
      {entries.map((job, i) => {
        const [company, location] = job.company.split(" · ");
        return (
          <li key={job.company} className="relative grid gap-x-12 pb-12 last:pb-0 md:grid-cols-[220px_1fr]">
            {/* rail: line + dot (desktop) */}
            {i < entries.length - 1 && (
              <span aria-hidden className="absolute top-3 bottom-0 left-[236px] hidden w-0.5 md:block" style={{ background: "var(--portfolio-line)" }} />
            )}
            <span
              aria-hidden
              className="absolute top-1.5 left-[229px] hidden h-4 w-4 rounded-full md:block"
              style={{ background: i === 0 ? "var(--portfolio-cyan)" : "var(--portfolio-bg)", boxShadow: "0 0 0 2px var(--portfolio-cyan), 0 0 0 6px var(--portfolio-bg)" }}
            />
            <div className="mb-3 md:mb-0 md:pt-0.5">
              <div className="text-[15px] font-semibold" style={{ color: "var(--portfolio-fg)" }}>{job.dates}</div>
              {location && <div className="mt-0.5 text-[14px]" style={{ color: "var(--portfolio-muted)" }}>{location}</div>}
            </div>
            <div className="md:pl-8">
              <h3 className="font-heading text-[24px] leading-tight font-bold">{job.role}</h3>
              <div className="mt-1 mb-4 text-[16px] font-semibold" style={{ color: "var(--portfolio-accent)" }}>{company}</div>
              <ul className="flex max-w-[680px] list-disc flex-col gap-2 pl-4.5 text-[15.5px] leading-[1.65] marker:text-[var(--portfolio-cyan)]" style={{ opacity: 0.86 }}>
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
