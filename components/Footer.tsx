import Link from "next/link";
import { contacts, nav } from "@/content/pages";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { Dove } from "./Logo";
import { T } from "./T";

const Tree = ({ x, h }: { x: number; h: number }) => (
  <path d={`M${x} ${60 - h}l${h * 0.17} ${h * 0.34}h-${h * 0.07}l${h * 0.13} ${h * 0.28}h-${h * 0.08}l${h * 0.12} ${h * 0.26}h-${h * 0.54}l${h * 0.12}-${h * 0.26}h-${h * 0.08}l${h * 0.13}-${h * 0.28}h-${h * 0.07}ZM${x - 1} ${60 - h * 0.12}h2V60h-2Z`} />
);

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="mt-auto bg-skog text-white">
      <div className="wrap grid gap-10 pt-14 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Dove className="w-14" />
          <p className="mt-4 max-w-[24ch] font-display text-2xl leading-snug font-medium">{ui.footer[lang]}</p>
          <p className="mt-4 text-white/80">Kulfångsgatan 4, 136 67 Vendelsö<br />Org.nr 716420-4740</p>
        </div>
        <ul className="-my-1.5">
          {nav.map((n) => <li key={n.page}><Link className="inline-block py-1.5 underline-offset-4 hover:underline" href={href(lang, n.page)}>{n.label[lang]}</Link></li>)}
          <li><Link className="inline-block py-1.5 underline-offset-4 hover:underline" href={href(lang, "privacy")}>{lang === "sv" ? "Personuppgifter" : "Privacy"}</Link></li>
        </ul>
        <dl className="space-y-3">
          {[contacts.fault, contacts.emergency].map((c) => (
            <div key={c.tel}>
              <dt className="text-white/80">{c.name[lang]}</dt>
              <dd className="text-xl font-semibold"><a href={`tel:${c.tel.replace(/\D/g, "")}`} className="underline-offset-4 hover:underline"><T lang={lang}>{`${c.tel} §`}</T></a></dd>
            </div>
          ))}
        </dl>
      </div>
      <svg viewBox="0 0 1200 62" className="block w-full fill-[#2b5140]" aria-hidden="true" preserveAspectRatio="xMidYMax slice" height="70">
        <path d="M0 58c200-6 420-4 620-2s400 4 580-2v8H0Z" />
        {[60, 92, 118, 700, 1010, 1052, 1086, 1130].map((x, i) => <Tree key={x} x={x} h={34 + ((i * 13) % 20)} />)}
        <path fillRule="evenodd" d="M790 60V30l24-13 24 13v-9l26-14 26 14v11l22-11 22 11v28ZM802 36v6h7v-6Zm16 0v6h7v-6Zm-16 12v6h7v-6Zm16 0v6h7v-6Zm32-22v6h8v-6Zm18 0v6h8v-6Zm-18 13v6h8v-6Zm18 0v6h8v-6Zm32 0v6h7v-6Zm14 0v6h7v-6Z" />
      </svg>
    </footer>
  );
}
