type RotatingBadgeProps = {
  href: string;
  text: string;
  target?: string;
  rel?: string;
};

export default function RotatingBadge({ href, text, target, rel }: RotatingBadgeProps) {
  const repeated = `${text} • `.repeat(4);
  const pathId = `badge-path-${text.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group relative flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-full"
      style={{ border: `1px solid var(--portfolio-surface-border)` }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        style={{ animation: "spinSlow 9s linear infinite" }}
      >
        <defs>
          <path id={pathId} d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="8.4" letterSpacing="1" fill="var(--portfolio-fg)">
          <textPath href={`#${pathId}`}>{repeated}</textPath>
        </text>
      </svg>
      <span
        aria-hidden
        className="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-transform duration-200 group-hover:scale-110"
        style={{ background: "var(--portfolio-accent)", color: "var(--portfolio-bg)" }}
      >
        ↗
      </span>
    </a>
  );
}
