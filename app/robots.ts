import type { MetadataRoute } from "next";
import { LIVE, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return LIVE ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
