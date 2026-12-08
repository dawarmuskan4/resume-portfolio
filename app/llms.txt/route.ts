import { education, experience, projects, toolkitGroups, contactInfo } from "@/lib/portfolio-content";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";

// llms.txt (https://llmstxt.org): a plain-markdown summary for AI answer engines, built from the same content as the page.
// Email and phone are left out on purpose.
export const dynamic = "force-static";

export function GET() {
  const body = [
    "# Muskan Dawar",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- Portfolio: ${SITE_URL}`,
    `- Résumé (PDF): ${SITE_URL}/Muskan-Dawar-Resume.pdf`,
    `- LinkedIn: ${contactInfo.linkedin}`,
    `- GitHub: ${contactInfo.github}`,
    `- Location: ${contactInfo.location}`,
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.role}, ${e.company} (${e.dates})`),
    "",
    "## Projects",
    ...projects.map((p) => `- ${p.title}: ${p.description}${p.link ? ` (${p.link})` : ""}`),
    "",
    "## Skills",
    ...toolkitGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`),
    "",
    "## Education",
    `- ${education.degree}, ${education.school} (${education.years}, ${education.gpa})`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
