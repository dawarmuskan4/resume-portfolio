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
import PageLoader from "@/components/custom/page-loader";
import { ThemeToggle } from "@/components/custom/theme-toggle";
import { formatStat } from "@/lib/portfolio-motion";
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
      <PageLoader />
        <ScrollProgressBar />
        <PortfolioMenu />
        <ThemeToggle className="fixed top-6 right-[112px] z-50 rounded-full sm:top-8 sm:right-[132px]" />

        {/* HERO — felt avatar on a full-bleed cyan card */}
        <section className="relative z-1 mx-auto max-w-[1220px] px-6 pt-[92px] sm:pt-[104px] md:px-12">
          <div
            className="relative flex flex-col overflow-hidden rounded-[28px] shadow-[var(--portfolio-shadow)] md:min-h-[min(calc(100svh-140px),660px)] md:flex-row md:items-stretch"
            style={{ background: "linear-gradient(180deg, #00a5c4 0%, #00a6c5 55%, #00a7c5 100%)", color: "#fff" }}
          >
            {/* soft studio light, sits over the avatar too so both share one surface */}
            <div
              className="pointer-events-none absolute inset-0 z-[2]"
              style={{ background: "radial-gradient(ellipse 70% 60% at 72% 30%, rgba(255,255,255,0.10), transparent 60%), radial-gradient(ellipse 80% 70% at 0% 100%, rgba(0,40,60,0.28), transparent 70%)" }}
            />
            <div className="relative z-[3] flex flex-1 flex-col justify-center px-7 pt-6 pb-10 md:py-14 md:pr-4 md:pl-12">
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[14px] font-medium text-white">
                <span className="h-2 w-2 rounded-full" style={{ background: "var(--portfolio-blush)" }} />
                Senior Software Engineer in Pune, India
              </div>
              <h1 className="font-heading mb-6 animate-[fadeUp_0.7s_ease_both] text-[15vw] leading-[0.9] font-extrabold tracking-[-0.035em] hero-on-card sm:text-[11vw] md:text-[7vw] xl:text-[96px]">
                Muskan
                <br />
                Dawar
              </h1>
              <p className="mb-2 text-[18px] font-medium text-white/80">Hey, glad you stopped by.</p>
              <p className="mb-8 max-w-[460px] text-[22px] leading-[1.35] font-semibold sm:text-[26px]">
                I build fast React &amp; Next.js products and LLM-powered features. What are we building?
              </p>
              <div className="flex flex-col items-start gap-5">
                <a
                  href="#projects"
                  className="rounded-full bg-white px-7 py-3.5 text-[16px] font-bold text-[#063b45] shadow-[0_10px_28px_-10px_rgba(0,30,40,0.6)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  See my work
                </a>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold text-white/90">
                  <a href="#experience" className="underline-offset-4 hover:underline">Experience</a>
                  <a href="/Muskan-Dawar-Resume.pdf" download className="underline-offset-4 hover:underline">Resume (PDF)</a>
                  <a href={`mailto:${contactInfo.email}`} className="underline-offset-4 hover:underline">{contactInfo.email}</a>
                </div>
              </div>
            </div>
            <div className="relative z-[1] order-first mx-auto mt-6 h-[42vh] max-h-[460px] w-full md:order-none md:mx-0 md:mt-0 md:h-auto md:max-h-none md:w-[44%] md:self-stretch">
              <AvatarFigure className="absolute -bottom-3 left-1/2 h-full -translate-x-1/2 [mask-composite:intersect] [mask-image:linear-gradient(180deg,transparent,#000_9%,#000_80%,transparent),linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] md:h-[95%] md:[mask-image:linear-gradient(180deg,transparent,#000_9%),linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]" />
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

        {/* CONTACT — bookends the hero: same cyan card, same avatar */}
        <section id="contact" className="relative z-1 mx-auto max-w-[1220px] px-6 pt-[70px] pb-6 md:px-12">
          <div
            className="relative flex flex-col-reverse items-center overflow-hidden rounded-[28px] text-white shadow-[var(--portfolio-shadow)] md:flex-row md:items-stretch"
            style={{ background: "linear-gradient(180deg, #00a5c4 0%, #00a6c5 55%, #00a7c5 100%)" }}
          >
            <div className="relative z-[2] flex flex-1 flex-col justify-center px-7 pt-4 pb-12 md:py-16 md:pr-4 md:pl-12">
              <h2 className="hero-on-card font-heading mb-4 text-[44px] leading-[1.02] font-extrabold sm:text-[56px]">
                Let&apos;s build something.
              </h2>
              <p className="mb-8 max-w-[480px] text-[18px] leading-[1.6] text-white/85">
                Hiring, starting a project, or just curious how something works? Send me a note. I reply within a day or two.
              </p>
              <div className="flex max-w-[560px] flex-wrap gap-2.5">
                <a href={`mailto:${contactInfo.email}`} className="rounded-full bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#063b45] shadow-[0_6px_20px_-8px_rgba(0,30,40,0.5)] transition-transform duration-200 hover:-translate-y-0.5">
                  Email {contactInfo.email}
                </a>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#063b45] shadow-[0_6px_20px_-8px_rgba(0,30,40,0.5)] transition-transform duration-200 hover:-translate-y-0.5">
                  LinkedIn
                </a>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#063b45] shadow-[0_6px_20px_-8px_rgba(0,30,40,0.5)] transition-transform duration-200 hover:-translate-y-0.5">
                  GitHub
                </a>
                <a href={`tel:${contactInfo.phoneHref}`} className="rounded-full border border-white/60 px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:bg-white/10">
                  Call {contactInfo.phone}
                </a>
              </div>
              <div className="mt-8 text-[14px] text-white/70">Based in {contactInfo.location}</div>
            </div>
            <div className="relative h-[340px] w-full md:h-auto md:w-[38%]">
              <AvatarFigure className="absolute -bottom-3 left-1/2 h-full -translate-x-1/2 [mask-composite:intersect] [mask-image:linear-gradient(180deg,transparent,#000_10%),linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)] md:h-[92%]" />
            </div>
          </div>
        </section>

        <PortfolioFooter />
    </div>
  );
}
