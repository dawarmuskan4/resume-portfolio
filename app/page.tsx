// app/page.tsx
import { Bricolage_Grotesque, Playfair_Display, JetBrains_Mono } from "next/font/google";
import ScrollProgressBar from "@/components/custom/scroll-progress-bar";
import RevealSection from "@/components/custom/reveal-section";
import PortfolioMenu from "@/components/custom/portfolio-menu";
import PortfolioFooter from "@/components/custom/portfolio-footer";
import ExperienceTimeline from "@/components/custom/experience-timeline";
import PortfolioProjectsGrid from "@/components/custom/portfolio-projects-grid";
import PortfolioToolkitGrid from "@/components/custom/portfolio-toolkit-grid";
import SectionIntro from "@/components/custom/section-intro";
import AvatarFigure from "@/components/custom/avatar-figure";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import PageLoader from "@/components/custom/page-loader";
import { ThemeToggle } from "@/components/custom/theme-toggle";
import { formatStat } from "@/lib/portfolio-motion";
import { personJsonLd } from "@/lib/seo";
import {
  statTargets,
  experience,
  projects,
  toolkitGroups,
  education,
  contactInfo,
} from "@/lib/portfolio-content";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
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
      className={`${display.variable} ${playfair.variable} ${jetbrainsMono.variable} relative min-h-screen overflow-x-clip`}
      style={{ background: "var(--portfolio-bg)", color: "var(--portfolio-fg)" }}
    >
      {/* structured data for search and answer engines (Person / ProfilePage) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      <PageLoader />
        <ScrollProgressBar />
        <PortfolioMenu />
        <ThemeToggle className="fixed top-6 right-[112px] z-50 rounded-full sm:top-8 sm:right-[132px] md:right-8" />

        {/* HERO — avatar centred as the backdrop; huge name and the intro line layered over her */}
        <section className="relative z-1 mx-auto max-w-[1220px] px-6 pt-[96px] sm:pt-[108px] md:px-12">
          <div className="relative flex h-[min(calc(100svh-96px),820px)] min-h-[560px] flex-col items-center justify-end pb-[6vh] text-center">
            <div className="pointer-events-none absolute inset-0 z-0">
              <div
                className="absolute top-[4%] left-1/2 aspect-square w-[min(90vw,620px)] -translate-x-1/2 rounded-full opacity-45 blur-[90px]"
                style={{ background: "var(--portfolio-cyan)" }}
              />
              {/* mask on a plain wrapper: on the 3D avatar layer itself it leaves a hairline at the bottom edge */}
              <div className="absolute top-0 left-1/2 h-[92%] -translate-x-1/2 [mask-composite:intersect] [mask-image:linear-gradient(180deg,#000_58%,transparent_88%),linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
                <AvatarFigure src="/avatar-cutout.webp" className="h-full" />
              </div>
            </div>

            <div className="relative z-[2] flex flex-col items-center">
              <h1 className="font-heading animate-[fadeUp_0.7s_ease_both] text-[19vw] leading-[0.85] font-extrabold tracking-[-0.045em] uppercase md:text-[min(10.8vw,136px)] md:whitespace-nowrap">
                Muskan{" "}
                <span className="max-md:block" style={{ color: "var(--portfolio-accent)" }}>Dawar</span>
              </h1>
              <p className="mt-5 max-w-[560px] text-[19px] leading-[1.45] font-semibold sm:text-[22px]">
                I build fast React &amp; Next.js products and LLM-powered features.{" "}
                <span style={{ color: "var(--portfolio-muted)" }}>What are we building?</span>
              </p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative z-1 mx-auto max-w-[1220px] px-6 pt-[110px] pb-[70px] md:px-12">
          <SectionIntro title="About me" />
          <div className="grid items-start gap-10 md:grid-cols-[1.4fr_0.6fr] md:gap-14">
            <div className="flex max-w-[640px] flex-col gap-5 text-[18px] leading-[1.7]" style={{ opacity: 0.88 }}>
              <p className="font-heading text-[26px] leading-[1.3] font-bold" style={{ opacity: 1 }}>
                I care about the parts of front-end work users never see: state that stays predictable, screens that load
                fast, and components a team can reuse without asking me how they work.
              </p>
              <p>
                Most of my work has been in small teams, owning the front end from start to finish: two mobile apps and
                three web apps at Anervea, cross-platform React Native apps at United We Care, and now a large
                micro-frontend platform at Zensar.
              </p>
              <p>
                Lately that includes LLM features: multi-agent setups with SQL and RAG agents that let people ask
                questions of their own data. I judge the work by what changes for users, like cutting re-renders by about
                80% or taking an API call from 2 seconds to 300ms.
              </p>
            </div>
            <div className="felt-card flex flex-col gap-6 p-7">
              {(["years", "users", "rerender"] as const).map((key) => (
                <div key={key}>
                  <div className="font-heading text-[40px] leading-none font-extrabold" style={{ color: "var(--portfolio-accent)" }}>
                    {formatStat(key, statTargets[key])}
                  </div>
                  <div className="mt-1.5 text-[14.5px]" style={{ color: "var(--portfolio-muted)" }}>
                    {key === "years" ? "Years building for the web and mobile" : key === "users" ? "Users served" : "Fewer re-renders after a refactor"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[70px] md:px-12">
          <SectionIntro title="Experience" />
          <ExperienceTimeline entries={experience} />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[70px] md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-x-6">
            <SectionIntro title="Projects" />
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-13 rounded-full border-2 px-5 py-2.5 text-[14.5px] font-semibold transition-colors duration-200 hover:bg-[var(--portfolio-chip)]"
              style={{ borderColor: "var(--portfolio-cyan)", color: "var(--portfolio-accent)" }}
            >
              More on GitHub
            </a>
          </div>
          <PortfolioProjectsGrid projects={projects} />
        </section>

        {/* SKILLS */}
        <section id="skills" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[70px] md:px-12">
          <SectionIntro title="Skills" />
          <PortfolioToolkitGrid groups={toolkitGroups} />
        </section>

        {/* EDUCATION */}
        <section id="education" className="relative z-1 mx-auto max-w-[1220px] px-6 py-[70px] md:px-12">
          <SectionIntro title="Education" />
          <div className="felt-card flex flex-wrap items-end justify-between gap-6 p-7 sm:p-10">
            <div className="max-w-[640px]">
              <div className="text-[14.5px] font-medium" style={{ color: "var(--portfolio-muted)" }}>
                {education.years}
              </div>
              <h3 className="font-heading mt-2 text-[26px] leading-tight font-bold sm:text-[30px]">{education.degree}</h3>
              <p className="mt-2 text-[15.5px]" style={{ color: "var(--portfolio-muted)" }}>
                {education.school}
              </p>
            </div>
            <div className="text-right">
              <div className="font-heading text-[52px] leading-none font-extrabold" style={{ color: "var(--portfolio-accent)" }}>
                {education.gpa.replace("CGPA ", "")}
              </div>
              <div className="mt-1 text-[14px]" style={{ color: "var(--portfolio-muted)" }}>CGPA out of 10</div>
            </div>
          </div>
        </section>

        {/* CONTACT — themed card (same surface as About/Education); waving avatar right, cyan only as accent */}
        <section id="contact" className="relative z-1 mx-auto max-w-[1220px] px-6 pt-[70px] pb-6 md:px-12">
          <div className="felt-card relative flex flex-col-reverse items-center overflow-hidden md:flex-row md:items-stretch">
            <div className="relative z-[2] flex flex-1 flex-col justify-center px-7 pt-4 pb-12 md:py-16 md:pr-4 md:pl-12">
              <h2 className="font-heading mb-4 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] sm:text-[60px]">
                Let&apos;s build <span style={{ color: "var(--portfolio-accent)" }}>something.</span>
              </h2>
              <p className="mb-8 max-w-[480px] text-[18px] leading-[1.6]" style={{ color: "var(--portfolio-muted)" }}>
                Hiring, starting a project, or just curious how something works? Send me a note. I reply within a day or two.
              </p>
              {/* icon-only links: email and number stay out of the visible page text */}
              <div className="flex flex-wrap gap-3">
                {[
                  { href: `mailto:${contactInfo.email}`, label: "Email me", Icon: Mail, external: false },
                  { href: contactInfo.linkedin, label: "LinkedIn", Icon: Linkedin, external: true },
                  { href: contactInfo.github, label: "GitHub", Icon: Github, external: true },
                  { href: `tel:${contactInfo.phoneHref}`, label: "Call me", Icon: Phone, external: false },
                ].map(({ href, label, Icon, external }, i) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid h-14 w-14 place-items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5"
                    style={
                      i === 0
                        ? { background: "var(--portfolio-cyan)", color: "#fff", boxShadow: "0 10px 28px -10px rgba(0,120,140,0.7)" }
                        : { background: "var(--portfolio-chip)", color: "var(--portfolio-chip-fg)" }
                    }
                  >
                    <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                  </a>
                ))}
              </div>
              <div className="mt-8 text-[14px]" style={{ color: "var(--portfolio-muted)" }}>Based in {contactInfo.location}</div>
            </div>
            <div className="relative h-[360px] w-full md:h-auto md:min-h-[460px] md:w-[40%]">
              <div
                className="pointer-events-none absolute top-[12%] left-1/2 aspect-square w-[80%] -translate-x-1/2 rounded-full opacity-40 blur-[70px]"
                style={{ background: "var(--portfolio-cyan)" }}
              />
              {/* waving pose (Canva image-to-image from avatar.jpg), cut out; light right fade: the hand nearly touches that edge.
                  bottom-3: flush with the card's rounded clip, Chrome draws a 1px seam under it */}
              <div className="absolute bottom-3 left-1/2 h-full -translate-x-1/2 [mask-composite:intersect] [mask-image:linear-gradient(180deg,#000_78%,transparent_95%),linear-gradient(90deg,transparent,#000_14%,#000_99%,transparent)] md:h-[94%]">
                <div className="avatar-breathe h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/avatar-wave.webp" alt="" aria-hidden className="h-full w-auto max-w-none select-none" draggable={false} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <PortfolioFooter />
    </div>
  );
}
