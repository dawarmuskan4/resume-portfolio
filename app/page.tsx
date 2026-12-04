// app/page.tsx
import { Archivo_Black, Playfair_Display, JetBrains_Mono } from "next/font/google";
import ScrollProgressBar from "@/components/custom/scroll-progress-bar";
import RevealSection from "@/components/custom/reveal-section";
import PortfolioMenu from "@/components/custom/portfolio-menu";
import PortfolioFooter from "@/components/custom/portfolio-footer";
import MagneticButton from "@/components/custom/magnetic-button";
import RotatingSubtitle from "@/components/custom/rotating-subtitle";
import RotatingBadge from "@/components/custom/rotating-badge";
import ExperienceTimeline from "@/components/custom/experience-timeline";
import PortfolioProjectsGrid from "@/components/custom/portfolio-projects-grid";
import PortfolioToolkitGrid from "@/components/custom/portfolio-toolkit-grid";
import ContactIconRow from "@/components/custom/contact-icon-row";
import MosaicPortrait from "@/components/custom/mosaic-portrait";
import PageLoader from "@/components/custom/page-loader";
import { ThemeToggle } from "@/components/custom/theme-toggle";
import { formatStat } from "@/lib/portfolio-motion";
import {
  heroTitles,
  heroParagraph,
  statTargets,
  experience,
  projects,
  toolkitGroups,
  education,
  contactInfo,
} from "@/lib/portfolio-content";

const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo-black" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], style: ["italic"], variable: "--font-playfair" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export default function HomePage() {
  return (
    <div
      id="top"
      className={`${archivoBlack.variable} ${playfair.variable} ${jetbrainsMono.variable} relative min-h-screen overflow-x-clip`}
      style={{ background: "var(--portfolio-bg)", color: "var(--portfolio-fg)" }}
    >
      <PageLoader />
      {/* vertical column grid, hairline dividers behind the hero */}
        <div
          className="pointer-events-none fixed inset-0 z-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, var(--portfolio-line) 0px, var(--portfolio-line) 1px, transparent 1px, transparent 120px)",
          }}
        />
        {/* oversized outline circle — decorative line art behind the headline */}
        <div
          className="pointer-events-none fixed top-[8%] right-[-10%] z-0 h-[560px] w-[560px] rounded-full"
          style={{ border: "2px solid var(--portfolio-line)", opacity: 0.5 }}
        />

        <ScrollProgressBar />
        <PortfolioMenu />
        <ThemeToggle className="fixed top-6 right-[112px] z-50 rounded-full sm:top-8 sm:right-[132px]" />

        {/* HERO */}
        <section className="relative z-1 mx-auto flex min-h-screen max-w-[1220px] flex-col justify-center px-6 pt-[140px] pb-[90px] md:px-12">
          <MosaicPortrait />
          <div
            className="mb-[22px] font-mono text-[13px] tracking-[0.08em]"
            style={{ color: "var(--portfolio-muted)" }}
          >
            {"// SENIOR SOFTWARE ENGINEER — PUNE, INDIA"}
          </div>
          <h1
            className="font-heading mb-6 animate-[fadeUp_0.7s_ease_both] text-[16vw] leading-[0.86] font-black tracking-[-0.02em] sm:text-[13vw] md:text-[10.5vw]"
          >
            Muskan
            <br />
            Dawar
          </h1>
          <RotatingSubtitle titles={heroTitles} />
          <p className="mb-9 max-w-[560px] text-[16.5px] leading-[1.7]" style={{ color: "var(--portfolio-fg)", opacity: 0.78 }}>
            {heroParagraph}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <MagneticButton href="#projects" variant="solid">
              View projects
            </MagneticButton>
            <MagneticButton href={`mailto:${contactInfo.email}`} variant="outline">
              Get in touch
            </MagneticButton>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline gap-3.5">
            <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
              01
            </span>
            <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">About me</h2>
          </RevealSection>
          <div className="grid items-start gap-14 md:grid-cols-[1.3fr_0.7fr]">
            <p className="max-w-[640px] text-[19px] leading-[1.7]" style={{ color: "var(--portfolio-fg)", opacity: 0.85 }}>
              {heroParagraph}
            </p>
            <div className="flex flex-col gap-5">
              {(["years", "users", "rerender"] as const).map((key) => (
                <div key={key}>
                  <div className="font-heading text-3xl font-black" style={{ color: "var(--portfolio-accent)" }}>
                    {formatStat(key, statTargets[key])}
                  </div>
                  <div className="text-[12.5px] tracking-[0.04em] uppercase" style={{ color: "var(--portfolio-muted)" }}>
                    {key === "years" ? "Years experience" : key === "users" ? "Users served" : "Re-render reduction"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline gap-3.5">
            <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
              02
            </span>
            <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">Where I&apos;ve worked</h2>
          </RevealSection>
          <ExperienceTimeline entries={experience} />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline justify-between gap-3.5">
            <div className="flex items-baseline gap-3.5">
              <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
                03
              </span>
              <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">Things I&apos;ve built</h2>
            </div>
            <RotatingBadge href={contactInfo.github} target="_blank" rel="noopener noreferrer" text="VIEW GITHUB" />
          </RevealSection>
          <PortfolioProjectsGrid projects={projects} />
        </section>

        {/* SKILLS */}
        <section id="skills" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline gap-3.5">
            <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
              04
            </span>
            <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">Skills</h2>
          </RevealSection>
          <PortfolioToolkitGrid groups={toolkitGroups} />
        </section>

        {/* EDUCATION */}
        <section id="education" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline gap-3.5">
            <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
              05
            </span>
            <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">Education</h2>
          </RevealSection>
          <div
            className="flex flex-wrap items-end justify-between gap-6 rounded-[32px] p-7 sm:p-10"
            style={{ border: "1.5px solid var(--portfolio-fg)" }}
          >
            <div className="max-w-[640px]">
              <div className="font-mono text-[12px] tracking-[0.08em] uppercase" style={{ color: "var(--portfolio-muted)" }}>
                {education.years}
              </div>
              <h3 className="font-heading mt-3 text-2xl leading-tight sm:text-3xl">{education.degree}</h3>
              <p className="mt-3 text-[15px]" style={{ color: "var(--portfolio-muted)" }}>
                {education.school}
              </p>
            </div>
            <div className="font-heading text-4xl sm:text-5xl" style={{ color: "var(--portfolio-accent)" }}>
              {education.gpa.replace("CGPA ", "")}
              <span className="ml-2 font-mono text-[12px] tracking-[0.08em] uppercase" style={{ color: "var(--portfolio-muted)" }}>
                CGPA
              </span>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[90px] md:px-12">
          <RevealSection className="mb-11 flex items-baseline gap-3.5">
            <span className="font-mono text-[13px]" style={{ color: "var(--portfolio-accent)" }}>
              06
            </span>
            <h2 className="font-heading text-4xl font-black tracking-[-0.02em]">Let&apos;s work together</h2>
          </RevealSection>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="max-w-[520px] text-[16.5px] leading-[1.7]" style={{ color: "var(--portfolio-fg)", opacity: 0.78 }}>
                Have a project, a role, or an idea in mind? Say hello — I'd love to hear about it.
              </p>
              <div className="mt-6 text-[13px]" style={{ color: "var(--portfolio-muted)" }}>
                {contactInfo.location}
              </div>
            </div>
            <ContactIconRow />
          </div>
        </section>

        <PortfolioFooter />
    </div>
  );
}
