import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ui } from "@/content/ui";
import { isLang, langs } from "@/lib/i18n";
import { LIVE, SHOW_EXAMPLES, SITE_URL } from "@/lib/site";
import "../globals.css";

const display = localFont({ src: "../fonts/Bitter.woff2", weight: "100 900", variable: "--font-bitter", display: "swap" });
const body = localFont({ src: "../fonts/SourceSans3.woff2", weight: "200 900", variable: "--font-source", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#173b2c" };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: lang === "sv" ? "BRF Lerduvan i Vendelsö, Haninge" : "BRF Lerduvan in Vendelsö, Haninge", template: "%s | BRF Lerduvan" },
    description: ui.heroText[lang],
    robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#innehall" className="absolute left-4 z-50 -translate-y-full bg-tegel px-5 py-3 font-semibold text-natt focus:translate-y-0">{ui.skip[lang]}</a>
        {SHOW_EXAMPLES && <p className="bg-tegel px-4 py-1.5 text-center text-[0.95rem] text-natt">{ui.demo[lang]}</p>}
        <Header lang={lang} />
        <main id="innehall">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
