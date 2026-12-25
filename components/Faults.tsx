"use client";
import { useState } from "react";
import { contacts, faults } from "@/content/pages";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./Icons";
import { T } from "./T";

export function Faults({ lang }: { lang: Lang }) {
  const [id, setId] = useState(faults[0].id);
  const f = faults.find((x) => x.id === id)!;
  const c = f.who ? contacts[f.who] : undefined;
  const tel = c && "tel" in c ? c.tel : undefined;
  return (
    <div>
      <p className="mb-10 inline-block rounded-md bg-larm px-5 py-3 text-lg font-semibold text-white">{ui.fire[lang]}</p>
      <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-14">
        <fieldset>
          <legend className="mb-3 font-display text-2xl font-semibold">{ui.what[lang]}</legend>
          <div className="grid gap-2">
            {faults.map((x) => (
              <label key={x.id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border-2 border-skog/25 px-4 text-lg has-checked:border-skog has-checked:bg-salvia has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-tegel">
                <input type="radio" name="fel" checked={x.id === id} onChange={() => setId(x.id)} className="size-5 accent-skog" />
                {x.label[lang]}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="self-start rounded-lg bg-skog p-7 text-white md:p-10">
          <h2 className="font-display text-3xl leading-tight font-semibold text-balance md:text-4xl">{f.title[lang]}</h2>
          <ol className="mt-6 space-y-4 text-lg">
            {f.steps.map((s, i) => (
              <li key={s.sv} className="flex gap-4">
                <span className="font-display text-2xl leading-snug font-semibold text-tegel tabular-nums">{i + 1}</span>
                <span className="max-w-[52ch] pt-0.5"><T lang={lang}>{s[lang]}</T></span>
              </li>
            ))}
          </ol>
          {c && tel && (
            <a href={`tel:${tel.replace(/\D/g, "")}`} className="mt-8 inline-flex items-center gap-4 rounded-md bg-tegel px-6 py-4 text-natt">
              <Icon name="phone" className="size-7" />
              <span>
                <span className="block font-semibold">{c.name[lang]}</span>
                <span className="block font-display text-2xl font-semibold tabular-nums"><T lang={lang}>{`${tel} §`}</T></span>
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
