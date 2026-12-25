import type { MetadataRoute } from "next";
import { getNotices } from "@/lib/cms";
import { href, langs, pages, type PageKey } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notices = await getNotices();
  return langs.flatMap((l) => [
    { url: `${SITE_URL}/${l}` },
    ...(Object.keys(pages) as PageKey[]).map((k) => ({ url: SITE_URL + href(l, k) })),
    ...notices.map((n) => ({ url: `${SITE_URL}${href(l, "news")}/${n.id}` })),
  ]);
}
