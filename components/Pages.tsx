import Image from "next/image";
import Link from "next/link";
import type { Notice } from "@/content/notices";
import { kinds } from "@/content/notices";
import { about, brokers, contact, contacts, documents, fault, living, news, parking, privacy, type PageContent } from "@/content/pages";
import { ui } from "@/content/ui";
import { href, type L, type Lang, type PageKey } from "@/lib/i18n";
import { Faults } from "./Faults";
import { Icon } from "./Icons";
import { News } from "./News";
import { applies } from "./NoticeList";
import { T } from "./T";
import { Topics } from "./Topics";

export const contentFor: Record<PageKey, PageContent> = { news, about, living, parking, fault, contact, brokers, privacy };

function Top({ lang, c }: { lang: Lang; c: PageContent }) {
  return (
    <div className="bg-salvia text-skog">
      <div className={`wrap grid items-end gap-x-14 ${c.image ? "lg:grid-cols-[1fr_1.15fr]" : ""}`}>
        <div className="py-12 lg:py-20">
          <h1 className="font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.02em] text-balance hyphens-manual">{c.title[lang]}</h1>
          <p className="mt-5 max-w-[40ch] text-xl leading-normal">{c.intro[lang]}</p>
        </div>
        {c.image && (
          <div className="relative aspect-[16/10] self-end overflow-hidden rounded-t-lg max-lg:-mx-(--gutter) max-lg:rounded-none">
            <Image src={c.image} alt={c.alt?.[lang] ?? ""} fill preload sizes="(min-width: 1024px) 45rem, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}

function Facts({ lang, rows }: { lang: Lang; rows: [L, L][] }) {
  return (
    <dl className="mt-6 border-b border-skog/20">
      {rows.map(([k, v]) => (
        <div key={k.sv} className="grid gap-x-6 border-t border-skog/20 py-3.5 sm:grid-cols-[14rem_1fr]">
          <dt className="font-semibold">{k[lang]}</dt>
          <dd><T lang={lang}>{v[lang]}</T></dd>
        </div>
      ))}
    </dl>
  );
}

function Sections({ lang, c, note }: { lang: Lang; c: PageContent; note?: string }) {
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[15rem_minmax(0,46rem)]">
      <nav aria-labelledby="pa-sidan" className="self-start lg:sticky lg:top-8">
        <h2 id="pa-sidan" className="font-semibold">{ui.onPage[lang]}</h2>
        <ul className="mt-2">
          {c.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center underline-offset-4 hover:underline">{s.title[lang]}</a></li>)}
        </ul>
      </nav>
      <div className="space-y-16">
        {c.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-8">
            <h2 className="font-display text-3xl leading-tight font-semibold">{s.title[lang]}</h2>
            {s.body.map((b) => <p key={b.sv} className="mt-4 max-w-[65ch]"><T lang={lang}>{b[lang]}</T></p>)}
            {s.facts && <Facts lang={lang} rows={s.facts} />}
          </section>
        ))}
        {note && <p className="text-[0.98rem] text-text/80">{note}</p>}
      </div>
    </div>
  );
}

function Contact({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-x-16 gap-y-16 lg:grid-cols-2">
      <div>
        <ul className="border-b border-skog/20">
          {Object.values(contacts).map((c) => (
            <li key={c.name.sv} className="border-t border-skog/20 py-5">
              <h2 className="text-lg font-semibold">{c.name[lang]}</h2>
              {"tel" in c
                ? <a href={`tel:${c.tel.replace(/\D/g, "")}`} className="font-display text-3xl font-semibold tabular-nums underline-offset-4 hover:underline"><T lang={lang}>{`${c.tel} §`}</T></a>
                : <a href={`mailto:${c.email}`} className="link font-display text-xl font-semibold break-all sm:text-2xl">{c.email}</a>}
              <p className="mt-1"><T lang={lang}>{c.hours[lang]}</T></p>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-lg font-semibold">{ui.address[lang]}</h2>
        <address className="not-italic">BRF Lerduvan<br />Kulfångsgatan 4<br />136 67 Vendelsö</address>
        <p className="mt-6"><Link className="link text-lg font-semibold" href={href(lang, "fault")}>{fault.title[lang]}</Link></p>
      </div>
      <section id="dokument" className="scroll-mt-8">
        <h2 className="h2">{ui.documents[lang]}</h2>
        {documents.map((g) => (
          <div key={g.group.sv} className="mt-7">
            <h3 className="text-lg font-semibold">{g.group[lang]}</h3>
            <ul className="mt-2 grid gap-2">
              {g.items.map((d) => (
                <li key={d.title.sv} className="flex items-center gap-4 rounded-md bg-salvia px-4 py-3.5">
                  <Icon name="doc" className="size-7 shrink-0 text-skog" />
                  <span><span className="block font-semibold">{d.title[lang]}</span><span className="text-[0.98rem]"><T lang={lang}>{d.note[lang]}</T></span></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}

export function PageView({ lang, page, notices }: { lang: Lang; page: PageKey; notices: Notice[] }) {
  const c = contentFor[page];
  return (
    <>
      <Top lang={lang} c={c} />
      <div className="wrap py-14 lg:py-20">
        {page === "news" ? <News lang={lang} notices={notices} />
          : page === "living" ? <Topics lang={lang} topics={living.topics} />
          : page === "fault" ? <Faults lang={lang} />
          : page === "contact" ? <Contact lang={lang} />
          : <Sections lang={lang} c={c} note={page === "about" || page === "brokers" ? ui.checked[lang] : undefined} />}
      </div>
    </>
  );
}

export function NoticeView({ lang, n }: { lang: Lang; n: Notice }) {
  return (
    <article className="wrap py-12 lg:py-20">
      <p><Link href={href(lang, "news")} className="link font-semibold">{ui.back[lang]}</Link></p>
      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.25fr)_1fr]">
        <div>
          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-balance text-skog">{n.title[lang]}</h1>
          <dl className="mt-7 grid gap-4 rounded-lg bg-salvia p-6 sm:grid-cols-2">
            <div><dt className="font-semibold">{lang === "sv" ? "När" : "When"}</dt><dd className="text-lg">{n.when[lang]}</dd></div>
            <div><dt className="font-semibold">{ui.forHouse[lang]}</dt><dd className="text-lg">{applies(n, lang)}</dd></div>
          </dl>
          <p className="mt-8 max-w-[60ch] text-xl leading-normal"><T lang={lang}>{n.summary[lang]}</T></p>
          {n.body.map((b) => <p key={b.sv} className="mt-5 max-w-[65ch]"><T lang={lang}>{b[lang]}</T></p>)}
        </div>
        <div className="self-start">
          {n.image && <div className="relative mb-8 aspect-[3/2] overflow-hidden rounded-lg"><Image src={n.image} alt="" fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" /></div>}
          <h2 className="text-lg font-semibold">{lang === "sv" ? "Frågor om detta?" : "Questions about this?"}</h2>
          <p className="mt-1"><T lang={lang}>{`${contacts.fault.name[lang]}: ${contacts.fault.tel} §`}</T></p>
          <p className="mt-1 text-text/80">{kinds[n.kind][lang]}</p>
        </div>
      </div>
    </article>
  );
}
