import MagneticButton from "./magnetic-button";

const LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export default function PortfolioNav() {
  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4.5 backdrop-blur-[14px] md:px-12"
      style={{ background: "rgba(10,11,14,0.72)" }}
    >
      <a href="#top" className="font-heading text-lg font-bold tracking-[-0.01em] text-[#f5f5f7]">
        Muskan Dawar
      </a>
      <div className="flex items-center gap-8.5 text-sm">
        <div className="hidden items-center gap-8.5 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} style={{ color: "rgba(245,245,247,0.8)" }}>
              {link.label}
            </a>
          ))}
        </div>
        <MagneticButton
          href="/Muskan-Dawar-Resume.pdf"
          download="Muskan Dawar Resume.pdf"
          variant="outline"
          className="px-4.5 py-2.25 text-[13.5px]"
        >
          Résumé
        </MagneticButton>
      </div>
    </nav>
  );
}
