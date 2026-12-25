"use client";
import { houses } from "@/content/houses";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./Icons";

export function HouseSelect({ lang, value, onChange }: { lang: Lang; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-semibold">{ui.which[lang]}</span>
      <span className="relative block w-full sm:w-72">
        <select value={value} onChange={(e) => onChange(e.target.value)}
          className="min-h-13 w-full appearance-none rounded-md border-2 border-skog bg-papper py-2 pr-11 pl-4 text-lg text-text">
          <option value="">{ui.allHouses[lang]}</option>
          {(["Kulfångsgatan", "Vendelsövägen"] as const).map((s) => (
            <optgroup key={s} label={s}>
              {houses.filter((h) => h.street === s).map((h) => <option key={h.id} value={h.id}>{`${s} ${h.no}`}</option>)}
            </optgroup>
          ))}
        </select>
        <Icon name="down" className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-skog" />
      </span>
    </label>
  );
}
