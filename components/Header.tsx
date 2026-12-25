"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/pages";
import { ui } from "@/content/ui";
import { href, langs, switchPath, type Lang } from "@/lib/i18n";
import { Icon } from "./Icons";
import { Dove } from "./Logo";

export function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(null); setMenu(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMenu(false); } };
    const click = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    addEventListener("keydown", key);
    addEventListener("click", click);
    return () => { removeEventListener("keydown", key); removeEventListener("click", click); };
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menu]);

  const other: Lang = lang === "sv" ? "en" : "sv";
  const close = () => { setOpen(null); setMenu(false); };
  const language = (
    <div className="flex items-center gap-1 text-[0.95rem]">
      {langs.map((l) => (
        <Link key={l} href={switchPath(path, l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}
          className={`flex min-h-11 items-center px-2 underline-offset-4 ${l === lang ? "font-semibold underline decoration-tegel decoration-2" : "text-white/80 hover:text-white hover:underline"}`}>
          {l === "sv" ? "Svenska" : "English"}
        </Link>
      ))}
    </div>
  );

  return (
    <header ref={ref} className="relative z-40 bg-skog text-white">
      <div className="wrap flex min-h-20 items-center justify-between gap-6 lg:min-h-24">
        <Link href={href(lang)} aria-label={`BRF Lerduvan. ${ui.home[lang]}`} className="flex items-center gap-3 py-2">
          <Dove className="w-11 shrink-0 lg:w-13" />
          <span>
            <span className="block font-display text-[1.45rem] leading-tight font-semibold lg:text-[1.7rem]">BRF Lerduvan</span>
            <span className="block text-sm whitespace-nowrap text-white/80 max-sm:hidden">{ui.tagline[lang]}</span>
          </span>
        </Link>

        <nav aria-label={ui.main[lang]} className="hidden items-center xl:flex">
          <ul className="flex items-center">
            {nav.map((n) => {
              const active = path.startsWith(href(lang, n.page));
              return (
                <li key={n.page} className="relative flex items-center">
                  <Link href={href(lang, n.page)} aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-md px-2.5 text-[1.06rem] font-medium whitespace-nowrap ${active ? "bg-salvia text-skog" : "hover:bg-white/10"}`}>
                    {n.label[lang]}
                  </Link>
                  {n.children && (
                    <>
                      <button type="button" aria-expanded={open === n.page} aria-label={`${ui.more[lang]} ${n.label[lang]}`}
                        onClick={() => setOpen(open === n.page ? null : n.page)}
                        className="-ml-1.5 grid size-8 place-items-center rounded-md hover:bg-white/10">
                        <Icon name="down" className={`size-4 transition-transform ${open === n.page ? "rotate-180" : ""}`} />
                      </button>
                      {open === n.page && (
                        <ul className="absolute top-full left-0 mt-2 w-64 rounded-md bg-papper py-2 text-text shadow-[0_18px_40px_-12px_rgb(16_42_31/0.5)]">
                          {n.children.map((c) => (
                            <li key={c.label.sv}>
                              <Link onClick={close} href={href(lang, c.page ?? n.page, c.hash)} className="block px-4 py-2.5 hover:bg-salvia">{c.label[lang]}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href={switchPath(path, other)} hrefLang={other} lang={other} className="ml-3 flex min-h-11 items-center border-l border-white/25 pl-5 whitespace-nowrap underline underline-offset-4 decoration-tegel decoration-2">
            {other === "sv" ? "Svenska" : "English"}
          </Link>
        </nav>

        <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobilmeny"
          className="min-h-11 rounded-md bg-salvia px-4 font-semibold text-skog xl:hidden">
          {menu ? ui.close[lang] : ui.menu[lang]}
        </button>
      </div>

      {menu && (
        <div id="mobilmeny" className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-skog pb-28 xl:hidden">
          <nav aria-label={ui.main[lang]} className="wrap">
            <ul>
              {nav.map((n) => (
                <li key={n.page} className="border-t border-white/20 py-3">
                  <Link onClick={close} href={href(lang, n.page)} className="flex min-h-11 items-center font-display text-2xl font-medium">{n.label[lang]}</Link>
                  {n.children && (
                    <ul>
                      {n.children.map((c) => (
                        <li key={c.label.sv}>
                          <Link onClick={close} href={href(lang, c.page ?? n.page, c.hash)} className="flex min-h-11 items-center text-lg text-white/85">{c.label[lang]}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="border-t border-white/20 py-4 text-lg">{language}</div>
          </nav>
        </div>
      )}
    </header>
  );
}
