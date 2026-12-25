"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { houseName, houses } from "@/content/houses";
import { kinds, type Notice } from "@/content/notices";
import { ui } from "@/content/ui";
import { href, type Lang, type PageKey } from "@/lib/i18n";
import { HouseSelect } from "./HouseSelect";
import { Icon, type IconName } from "./Icons";
import { concerns, NoticeRow } from "./NoticeList";
import { T } from "./T";
import { useHouse } from "./useHouse";

const quick: { icon: IconName; page: PageKey; hash?: string; label: keyof typeof labels }[] = [
  { icon: "wrench", page: "fault", label: "fault" },
  { icon: "car", page: "parking", label: "parking" },
  { icon: "drop", page: "living", hash: "vatten", label: "water" },
  { icon: "doc", page: "contact", hash: "dokument", label: "rules" },
];
const labels = {
  fault: { sv: "Felanmälan", en: "Report a fault" },
  parking: { sv: "Parkering & garage", en: "Parking & garage" },
  water: ui.water,
  rules: ui.rules,
};

export function Home({ lang, notices }: { lang: Lang; notices: Notice[] }) {
  const [house, choose] = useHouse();
  const [evening, setEvening] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const relevant = notices.filter((n) => concerns(n, house));
  const specific = relevant.filter((n) => n.houses.length > 0);
  const featured = notices.find((n) => n.featured);
  const rest = relevant.filter((n) => n !== featured).slice(0, 4);
  const count = lang === "sv"
    ? `${relevant.length} meddelanden gäller ${houseName(house)}${specific.length ? `, varav ${specific.length} bara ditt hus eller din gata` : ""}.`
    : `${relevant.length} notices apply to ${houseName(house)}${specific.length ? `, ${specific.length} of them only to your building or street` : ""}.`;

  return (
    <>
      <section className={`hero relative overflow-hidden transition-colors duration-1000 ${evening ? "bg-natt text-white" : "bg-salvia text-skog"}`}>
        <div className="wrap relative z-20 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-10 md:pt-12">
          <h1 className="hero-title font-display font-semibold">{ui.heroTitle[lang]}</h1>
          <p className="max-w-[36ch] text-xl leading-snug">{ui.heroText[lang]}</p>
        </div>

        <div className="model relative z-10">
          <Image src="/bilder/omrade-dag.webp" alt={ui.heroAlt[lang]} fill preload quality={85} sizes="(min-width: 1024px) 100vw, 170vw" className="object-contain" />
          {(evening || loaded) && (
            <Image src="/bilder/omrade-kvall.webp" alt="" fill quality={85} loading="eager" sizes="(min-width: 1024px) 100vw, 170vw" onLoad={() => setLoaded(true)}
              className={`object-contain transition-opacity duration-1000 ${evening && loaded ? "opacity-100" : "opacity-0"}`} />
          )}
          <ul className="max-md:hidden">
            {houses.map((h) => {
              const on = h.id === house;
              return (
                <li key={h.id} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${h.x}%`, top: `${h.y}%`, zIndex: on ? 5 : 1 }}>
                  <button type="button" aria-pressed={on} aria-label={`${h.street} ${h.no}`} onClick={() => choose(on ? "" : h.id)}
                    className={`pin ${on ? "pin-on" : ""}`}>
                    {on ? `${h.street} ${h.no}` : h.no}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="wrap controls relative z-20 pb-8 lg:pb-10">
          <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
            <HouseSelect lang={lang} value={house} onChange={choose} />
            <button type="button" aria-pressed={evening} onClick={() => setEvening(!evening)}
              className={`flex min-h-13 items-center gap-2.5 rounded-md px-5 text-lg font-semibold ${evening ? "bg-tegel text-natt" : "bg-skog text-white"}`}>
              <Icon name="lamp" />{evening ? ui.lightsOff[lang] : ui.lightsOn[lang]}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 max-w-[44ch] text-lg leading-snug">
            {house ? <a href="#aktuellt" className="link font-semibold">{count}</a> : <span className="text-base opacity-80"><T lang={lang}>{ui.illustration[lang]}</T></span>}
          </p>
        </div>
      </section>

      <section id="aktuellt" className="wrap grid scroll-mt-6 gap-x-14 gap-y-12 py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:py-24">
        <div className="min-w-0">
          <h2 className="h2">{ui.newsTitle[lang]}</h2>
          <p className="mt-3 text-xl">{ui.newsText[lang]}</p>

          {featured && (
            <article className="group relative mt-9 grid overflow-hidden rounded-lg bg-salvia md:grid-cols-[1.05fr_1fr]">
              <div className="relative min-h-64">
                <Image src={featured.image!} alt="" fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <p className="font-semibold text-mossa">{kinds[featured.kind][lang]}</p>
                <h3 className="mt-1 font-display text-[1.75rem] leading-tight font-semibold text-balance hyphens-auto">
                  <Link href={`${href(lang, "news")}/${featured.id}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{featured.title[lang]}</Link>
                </h3>
                <p className="mt-3"><T lang={lang}>{featured.summary[lang]}</T></p>
                <p className="mt-3 font-semibold">{featured.when[lang]}</p>
              </div>
            </article>
          )}

          <ul className="mt-8 border-b border-skog/20">{rest.map((n) => <NoticeRow key={n.id} n={n} lang={lang} />)}</ul>
          <p className="mt-6"><Link href={href(lang, "news")} className="link text-lg font-semibold">{ui.allNews[lang]}</Link></p>
        </div>

        <aside aria-labelledby="snabb" className="self-start lg:sticky lg:top-8">
          <h2 id="snabb" className="font-display text-2xl font-semibold">{ui.quick[lang]}</h2>
          <ul className="mt-4 overflow-hidden rounded-lg bg-skog text-white">
            {quick.map((q) => (
              <li key={q.label} className="border-white/15 not-first:border-t">
                <Link href={href(lang, q.page, q.hash)} className="flex min-h-17 items-center gap-4 px-5 text-lg font-semibold hover:bg-white/10">
                  <Icon name={q.icon} className="size-7 text-tegel" />{labels[q.label][lang]}<Icon name="chevron" className="ml-auto size-5" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
