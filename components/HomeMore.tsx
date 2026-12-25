import Image from "next/image";
import Link from "next/link";
import { calendar } from "@/content/notices";
import { contacts, about, living, parking, contact } from "@/content/pages";
import { ui } from "@/content/ui";
import { href, type L, type Lang, type PageKey } from "@/lib/i18n";
import { DateBlock } from "./NoticeList";
import { T } from "./T";

function Tile({ lang, page, title, text, image, className, ratio }: { lang: Lang; page: PageKey; title: L; text: L; image: string; className: string; ratio: string }) {
  return (
    <article className={`group relative ${className}`}>
      <div className={`relative overflow-hidden rounded-lg bg-salvia ${ratio}`}>
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 50rem, 100vw" className="object-cover" />
      </div>
      <h2 className="mt-5 font-display text-[1.75rem] leading-tight font-semibold">
        <Link href={href(lang, page)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{title[lang]}</Link>
      </h2>
      <p className="mt-2 max-w-[48ch]">{text[lang]}</p>
    </article>
  );
}

export function HomeMore({ lang }: { lang: Lang }) {
  return (
    <>
      <section className="wrap grid gap-x-8 gap-y-14 pb-20 lg:grid-cols-12 lg:pb-28">
        <Tile lang={lang} page="about" title={about.title} text={ui.aboutCard} image={about.image!} className="lg:col-span-7" ratio="aspect-[16/9]" />
        <Tile lang={lang} page="living" title={living.title} text={ui.livingCard} image={living.image!} className="lg:col-span-5" ratio="aspect-[16/9] lg:aspect-auto lg:h-[calc((100%-7.5rem))] lg:min-h-72" />
        <Tile lang={lang} page="parking" title={parking.title} text={ui.parkingCard} image={parking.image!} className="lg:col-span-5" ratio="aspect-[16/10]" />
        <div className="flex flex-col justify-between gap-10 rounded-lg bg-tegel p-7 text-natt md:p-10 lg:col-span-7">
          <div>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">{ui.contactCard[lang]}</h2>
            <dl className="mt-7 grid gap-7 sm:grid-cols-2">
              {[contacts.fault, contacts.emergency].map((c) => (
                <div key={c.tel}>
                  <dt className="text-lg font-semibold">{c.name[lang]}</dt>
                  <dd>
                    <a href={`tel:${c.tel.replace(/\D/g, "")}`} className="font-display text-[1.9rem] font-semibold whitespace-nowrap tabular-nums underline-offset-4 hover:underline">{c.tel}</a>
                    <span className="block"><T lang={lang}>{c.hours[lang]}</T></span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="flex flex-wrap gap-x-8 gap-y-2 text-lg font-semibold">
            <Link className="link" href={href(lang, "fault")}>{lang === "sv" ? "Se vad du kan göra själv" : "See what you can do yourself"}</Link>
            <Link className="link" href={href(lang, "contact")}>{contact.title[lang]}</Link>
          </p>
        </div>
      </section>

      <section className="bg-salvia py-16 lg:py-20">
        <div className="wrap">
          <h2 className="h2">{ui.calendar[lang]}</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {calendar.map((c) => (
              <li key={c.date} className="border-t-4 border-skog pt-4">
                <DateBlock date={c.date} lang={lang} />
                <p className="mt-3 text-lg leading-snug font-semibold"><T lang={lang}>{c.title[lang]}</T></p>
                <p>{c.place[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
