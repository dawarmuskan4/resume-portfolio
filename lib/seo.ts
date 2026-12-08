import { contactInfo, education, experience, toolkitGroups } from "@/lib/portfolio-content";

// Canonical origin. Set NEXT_PUBLIC_SITE_URL when a custom domain is added.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://resume-portfolio-olive-six.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Muskan Dawar";
export const SITE_TITLE = "Muskan Dawar — Senior Software Engineer (React, Next.js & AI)";
export const SITE_DESCRIPTION =
  "Muskan Dawar is a Senior Software Engineer in Pune, India with 3+ years building fast React, Next.js and React Native products and LLM-powered features such as RAG and multi-agent systems.";

// Email and phone deliberately left out of everything machine-readable.
const current = experience[0];
const [employer] = current.company.split(" · ");

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/avatar.jpg`,
    jobTitle: current.role,
    description: SITE_DESCRIPTION,
    worksFor: { "@type": "Organization", name: employer },
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school.split(",")[0] },
    knowsAbout: toolkitGroups.flatMap((g) => g.items),
    sameAs: [contactInfo.linkedin, contactInfo.github],
  },
};
