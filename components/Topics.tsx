"use client";
import { useEffect, useState } from "react";
import type { Topic } from "@/content/pages";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./Icons";
import { plain, T } from "./T";

export function Topics({ lang, topics }: { lang: Lang; topics: Topic[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!topics.some((t) => t.id === id)) return;
      setQ("");
      setOpen((o) => [...new Set([...o, id])]);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, [topics]);

  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const sorted = [...topics].sort((a, b) => a.title[lang].localeCompare(b.title[lang], lang));
  const hits = sorted.filter((t) => {
    const hay = `${t.title[lang]} ${t.words} ${plain(t.body.map((b) => b[lang]).join(" "))}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });

  return (
    <div className="max-w-3xl">
      <label className="relative block">
        <span className="sr-only">{ui.search[lang]}</span>
        <Icon name="search" className="absolute top-1/2 left-4 size-6 -translate-y-1/2 text-skog" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ui.search[lang]}
          className="min-h-15 w-full rounded-md border-2 border-skog bg-white pr-4 pl-13 text-lg placeholder:text-text/70" />
      </label>
      <p className="sr-only" aria-live="polite">{q && `${hits.length}`}</p>
      <div className="mt-8 border-b border-skog/20">
        {hits.map((t) => {
          const on = open.includes(t.id) || (words.length > 0 && hits.length <= 2);
          return (
            <section key={t.id} id={t.id} className="scroll-mt-6 border-t border-skog/20">
              <h2>
                <button type="button" aria-expanded={on} aria-controls={`${t.id}-svar`}
                  onClick={() => setOpen(on ? open.filter((x) => x !== t.id) : [...open, t.id])}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-3 text-left font-display text-[1.4rem] font-semibold">
                  {t.title[lang]}
                  <Icon name="plus" className={`size-6 shrink-0 text-mossa transition-transform ${on ? "rotate-45" : ""}`} />
                </button>
              </h2>
              <div id={`${t.id}-svar`} hidden={!on} className="space-y-3 pr-10 pb-6">
                {t.body.map((b) => <p key={b.sv} className="max-w-[65ch]"><T lang={lang}>{b[lang]}</T></p>)}
              </div>
            </section>
          );
        })}
      </div>
      {!hits.length && <p className="mt-6 text-lg">{ui.noHits[lang]}</p>}
    </div>
  );
}
