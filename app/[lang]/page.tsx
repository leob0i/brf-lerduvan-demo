import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/Home";
import { HomeMore } from "@/components/HomeMore";
import { getNotices } from "@/lib/cms";
import { isLang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}`, languages: { sv: "/sv", en: "/en", "x-default": "/sv" } } };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BRF Lerduvan",
    url: `${SITE_URL}/${lang}`,
    foundingDate: "1989",
    address: { "@type": "PostalAddress", streetAddress: "Kulfångsgatan 4", postalCode: "136 67", addressLocality: "Vendelsö", addressCountry: "SE" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Home lang={lang} notices={await getNotices()} />
      <HomeMore lang={lang} />
    </>
  );
}
