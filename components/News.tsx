"use client";
import type { Notice } from "@/content/notices";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { HouseSelect } from "./HouseSelect";
import { concerns, NoticeRow } from "./NoticeList";
import { useHouse } from "./useHouse";

export function News({ lang, notices }: { lang: Lang; notices: Notice[] }) {
  const [house, choose] = useHouse();
  const list = notices.filter((n) => concerns(n, house));
  return (
    <div className="max-w-3xl">
      <HouseSelect lang={lang} value={house} onChange={choose} />
      <ul className="mt-10 border-b border-skog/20">{list.map((n) => <NoticeRow key={n.id} n={n} lang={lang} />)}</ul>
      {!list.length && <p>{ui.none[lang]}</p>}
    </div>
  );
}
