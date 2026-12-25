/** Sätt NEXT_PUBLIC_LIVE=1 när sidan ska synas i Google. Tills dess är allt noindex. */
export const LIVE = process.env.NEXT_PUBLIC_LIVE === "1";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
/** Sätt till false för att dölja alla "(exempel)" och demoraden. */
export const SHOW_EXAMPLES = true;
