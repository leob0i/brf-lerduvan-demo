import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentFor, PageView } from "@/components/Pages";
import { getNotices } from "@/lib/cms";
import { href, isLang, langs, pageFromSlug, pages, type PageKey } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  langs.flatMap((lang) => (Object.keys(pages) as PageKey[]).map((k) => ({ lang, slug: pages[k][lang] })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = isLang(lang) ? pageFromSlug(lang, slug) : undefined;
  if (!isLang(lang) || !page) return {};
  return {
    title: contentFor[page].title[lang],
    description: contentFor[page].intro[lang],
    alternates: { canonical: href(lang, page), languages: { sv: href("sv", page), en: href("en", page), "x-default": href("sv", page) } },
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const page = isLang(lang) ? pageFromSlug(lang, slug) : undefined;
  if (!isLang(lang) || !page) notFound();
  return <PageView lang={lang} page={page} notices={await getNotices()} />;
}
