import { contactInfo } from "@/lib/portfolio-content";

const LINKS = [
  {
    label: "Email",
    href: `mailto:${contactInfo.email}`,
    icon: (
      <path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    label: "Phone",
    href: `tel:${contactInfo.phoneHref}`,
    icon: (
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: contactInfo.linkedin,
    external: true,
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 10.5v6M8 7.75v.01M12.5 16.5v-3.5c0-1.1.7-2 2-2s2 .9 2 2v3.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    label: "GitHub",
    href: contactInfo.github,
    external: true,
    icon: (
      <path
        d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.8 2.4 6.9 5.8 8.1.4.1.6-.2.6-.4v-1.6c-2.4.5-2.9-1.1-2.9-1.1-.4-1-1-1.2-1-1.2-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.7.1-.6.3-1 .6-1.2-1.9-.2-4-1-4-4.2 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.4.9a8 8 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.3 0 3.2-2 4-3.9 4.2.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4 3.4-1.2 5.8-4.3 5.8-8.1 0-4.7-3.8-8.5-8.5-8.5Z"
        fill="currentColor"
        stroke="none"
      />
    ),
  },
];

export default function ContactIconRow() {
  return (
    <div className="flex flex-nowrap gap-3">
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          aria-label={link.label}
          title={link.label}
          className="flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-200 hover:-translate-y-0.5"
          style={{ border: "1px solid var(--portfolio-surface-border)", color: "var(--portfolio-fg)" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {link.icon}
          </svg>
        </a>
      ))}
    </div>
  );
}
