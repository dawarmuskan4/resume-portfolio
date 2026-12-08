import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Public portfolio only; the CMS (studio, sign-in), API and subdomain pages stay out of search.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/studio", "/sign-in", "/s/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
