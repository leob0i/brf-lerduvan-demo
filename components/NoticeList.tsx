import Link from "next/link";
import { houses } from "@/content/houses";
import { kinds, type Notice } from "@/content/notices";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { T } from "./T";

export const concerns = (n: Notice, house: string) => !house || n.houses.length === 0 || n.houses.includes(house);

export function applies(n: Notice, lang: Lang) {
  if (!n.houses.length) return ui.allHouses[lang];
  return (["Kulfångsgatan", "Vendelsövägen"] as const)
    .map((s) => [s, houses.filter((h) => h.street === s && n.houses.includes(h.id)).map((h) => h.no)] as const)
    .filter(([, no]) => no.length)
    .map(([s, no]) => `${s} ${no.join(", ")}`)
    .join("; ");
}

export function DateBlock({ date, lang }: { date: string; lang: Lang }) {
  const d = new Date(`${date}T12:00:00Z`);
  const month = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", { month: "short", timeZone: "UTC" }).format(d).replace(".", "");
  return (
    <time dateTime={date} className="block w-16 shrink-0 text-skog">
      <span className="block font-display text-[2.6rem] leading-none font-semibold tabular-nums">{d.getUTCDate()}</span>
      <span className="block text-lg leading-tight">{month}</span>
    </time>
  );
}

export function NoticeRow({ n, lang }: { n: Notice; lang: Lang }) {
  return (
    <li className="group relative flex gap-5 border-t border-skog/20 py-6">
      <DateBlock date={n.date} lang={lang} />
      <div className="min-w-0">
        <h3 className="font-display text-[1.35rem] leading-snug font-semibold text-balance">
          <Link href={`${href(lang, "news")}/${n.id}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{n.title[lang]}</Link>
        </h3>
        <p className="mt-1.5 max-w-[62ch]"><T lang={lang}>{n.summary[lang]}</T></p>
        <p className="mt-2 text-[0.98rem] text-text/80">{kinds[n.kind][lang]}. {ui.forHouse[lang]} {applies(n, lang) === ui.allHouses[lang] ? ui.allHouses[lang].toLowerCase() : applies(n, lang)}.</p>
      </div>
    </li>
  );
}
