import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoticeView } from "@/components/Pages";
import { plain } from "@/components/T";
import { getNotice, getNotices } from "@/lib/cms";
import { href, isLang, langs, pages } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string; id: string }> };

export const dynamicParams = false;
export async function generateStaticParams() {
  const all = await getNotices();
  return langs.flatMap((lang) => all.map((n) => ({ lang, slug: pages.news[lang] as string, id: n.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const n = await getNotice(id);
  if (!isLang(lang) || !n) return {};
  return {
    title: n.title[lang],
    description: plain(n.summary[lang]),
    alternates: { canonical: `${href(lang, "news")}/${id}`, languages: { sv: `${href("sv", "news")}/${id}`, en: `${href("en", "news")}/${id}` } },
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug, id } = await params;
  const n = await getNotice(id);
  if (!isLang(lang) || slug !== pages.news[lang] || !n) notFound();
  return <NoticeView lang={lang} n={n} />;
}
