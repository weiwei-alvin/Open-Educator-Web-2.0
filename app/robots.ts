import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/course-units/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

export const dynamic = "force-static";
