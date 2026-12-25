import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { SHOW_EXAMPLES } from "@/lib/site";

/** Skriver ut en text och byter § mot "(exempel)". */
export function T({ children, lang }: { children: string; lang: Lang }) {
  if (!children.includes("§")) return children;
  const text = children.replace(/\s*§/g, "");
  if (!SHOW_EXAMPLES) return text;
  return (
    <>
      {text} <span className="whitespace-nowrap font-normal opacity-75">{ui.example[lang]}</span>
    </>
  );
}

export const plain = (s: string) => s.replace(/\s*§/g, "");
