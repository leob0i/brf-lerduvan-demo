export const langs = ["sv", "en"] as const;
export type Lang = (typeof langs)[number];
/** Text på båda språken. Tecknet § i en text visas som "(exempel)" på sidan. */
export type L = Record<Lang, string>;
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

export const pages = {
  news: { sv: "aktuellt", en: "news" },
  about: { sv: "om-foreningen", en: "about" },
  living: { sv: "boendeinformation", en: "living-here" },
  parking: { sv: "parkering", en: "parking" },
  fault: { sv: "felanmalan", en: "report-a-fault" },
  contact: { sv: "kontakt", en: "contact" },
  brokers: { sv: "for-maklare", en: "for-brokers" },
  privacy: { sv: "personuppgifter", en: "privacy" },
} as const;
export type PageKey = keyof typeof pages;

export const href = (lang: Lang, page?: PageKey, hash?: string) =>
  `/${lang}${page ? `/${pages[page][lang]}` : ""}${hash ? `#${hash}` : ""}`;

export const pageFromSlug = (lang: Lang, slug: string) =>
  (Object.keys(pages) as PageKey[]).find((k) => pages[k][lang] === slug);

/** Samma sida på det andra språket. */
export function switchPath(path: string, to: Lang) {
  const [, from, slug, ...rest] = path.split("/");
  if (!isLang(from ?? "") || !slug) return `/${to}`;
  const key = pageFromSlug(from as Lang, slug);
  return key ? ["", to, pages[key][to], ...rest].join("/") : `/${to}`;
}
