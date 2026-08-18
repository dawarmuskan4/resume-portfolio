// app/page.tsx
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import ScrollProgressBar from "@/components/custom/scroll-progress-bar";
import RevealSection from "@/components/custom/reveal-section";
import PortfolioNav from "@/components/custom/portfolio-nav";
import PortfolioFooter from "@/components/custom/portfolio-footer";
import MagneticButton from "@/components/custom/magnetic-button";
import RotatingSubtitle from "@/components/custom/rotating-subtitle";
import StatGlanceCard from "@/components/custom/stat-glance-card";
import ExperienceAccordion from "@/components/custom/experience-accordion";
import PortfolioProjectsGrid from "@/components/custom/portfolio-projects-grid";
import PortfolioToolkitGrid from "@/components/custom/portfolio-toolkit-grid";
import PortfolioContactForm from "@/components/custom/portfolio-contact-form";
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

const sora = Sora({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-sora" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export default function HomePage() {
  return (
    <div
      id="top"
      className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} relative min-h-screen overflow-x-hidden`}
      style={
        {
          background: "#0a0b0e",
          color: "#f5f5f7",
          fontFamily: "var(--font-manrope), sans-serif",
          "--font-mono": "var(--font-jetbrains-mono)",
        } as React.CSSProperties
      }
    >
      {/* grid texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 120px)",
        }}
      />
      {/* ambient blobs */}
      <div
        className="pointer-events-none fixed -top-[120px] -right-[100px] z-0 h-[520px] w-[520px] animate-[blobMove_14s_ease-in-out_infinite] rounded-full blur-[20px]"
        style={{ background: "radial-gradient(circle, rgba(124,108,246,0.28), transparent 70%)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-[160px] -left-[120px] z-0 h-[480px] w-[480px] animate-[blobMove_16s_ease-in-out_infinite_2s] rounded-full blur-[20px]"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.16), transparent 70%)" }}
      />

      <ScrollProgressBar />
      <PortfolioNav />

      {/* HERO */}
      <section className="relative z-1 mx-auto max-w-[1220px] px-12 pt-[130px] pb-[90px]">
        <div className="grid items-end gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-[22px] font-mono text-[13px] tracking-[0.08em]" style={{ color: "#a9a0ff" }}>
              // FRONTEND ENGINEER — PUNE, INDIA
            </div>
            <h1
              className="mb-6 animate-[fadeUp_0.7s_ease_both] text-[88px] leading-[0.96] font-extrabold tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-sora), sans-serif" }}
            >
              Muskan
              <br />
              Dawar
            </h1>
            <RotatingSubtitle titles={heroTitles} />
            <p className="mb-9 max-w-[560px] text-[16.5px] leading-[1.7]" style={{ color: "rgba(245,245,247,0.72)" }}>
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
          </div>
          <StatGlanceCard targets={statTargets} />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative z-1 mx-auto max-w-[1220px] px-12 py-[90px]">
        <RevealSection className="mb-11 flex items-baseline gap-3.5">
          <span className="font-mono text-[13px]" style={{ color: "#a9a0ff" }}>
            01
          </span>
          <h2 className="text-4xl font-bold tracking-[-0.02em]" style={{ fontFamily: "var(--font-sora), sans-serif" }}>
            Where I&apos;ve worked
          </h2>
        </RevealSection>
        <ExperienceAccordion entries={experience} />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-1 mx-auto max-w-[1220px] px-12 py-[90px]">
        <RevealSection className="mb-11 flex items-baseline gap-3.5">
          <span className="font-mono text-[13px]" style={{ color: "#a9a0ff" }}>
            02
          </span>
          <h2 className="text-4xl font-bold tracking-[-0.02em]" style={{ fontFamily: "var(--font-sora), sans-serif" }}>
            Things I&apos;ve built
          </h2>
        </RevealSection>
        <PortfolioProjectsGrid projects={projects} />
      </section>

      {/* TOOLKIT */}
      <section id="toolkit" className="relative z-1 mx-auto max-w-[1220px] px-12 py-[90px]">
        <RevealSection className="mb-11 flex items-baseline gap-3.5">
          <span className="font-mono text-[13px]" style={{ color: "#a9a0ff" }}>
            03
          </span>
          <h2 className="text-4xl font-bold tracking-[-0.02em]" style={{ fontFamily: "var(--font-sora), sans-serif" }}>
            Skills &amp; tools
          </h2>
        </RevealSection>
        <PortfolioToolkitGrid groups={toolkitGroups} education={education} />
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-1 mx-auto max-w-[1220px] px-12 py-[90px]">
        <RevealSection className="mb-11 flex items-baseline gap-3.5">
          <span className="font-mono text-[13px]" style={{ color: "#a9a0ff" }}>
            04
          </span>
          <h2 className="text-4xl font-bold tracking-[-0.02em]" style={{ fontFamily: "var(--font-sora), sans-serif" }}>
            Let&apos;s work together
          </h2>
        </RevealSection>
        <div className="grid items-start gap-14 md:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-4.5 text-[15px]">
            <a href={`mailto:${contactInfo.email}`} style={{ color: "#f5f5f7" }}>
              {contactInfo.email}
            </a>
            <a href={`tel:${contactInfo.phoneHref}`} style={{ color: "#f5f5f7" }}>
              {contactInfo.phone}
            </a>
            <span style={{ color: "rgba(245,245,247,0.6)" }}>{contactInfo.location}</span>
            <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "#f5f5f7" }}>
              linkedin.com/in/dawarmuskan4
            </a>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: "#f5f5f7" }}>
              github.com/dawarmuskan4
            </a>
          </div>
          <PortfolioContactForm />
        </div>
      </section>

      <PortfolioFooter />
    </div>
  );
}
