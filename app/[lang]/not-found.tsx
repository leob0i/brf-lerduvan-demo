import Link from "next/link";
import { ui } from "@/content/ui";

export default function NotFound() {
  return (
    <div className="wrap grid gap-10 py-20 md:grid-cols-2">
      {(["sv", "en"] as const).map((l) => (
        <div key={l} lang={l}>
          <h1 className="h2 text-skog">{ui.notFound[l]}</h1>
          <p className="mt-3">{ui.notFoundText[l]}</p>
          <p className="mt-5"><Link href={`/${l}`} className="link font-semibold">{ui.home[l]}</Link></p>
        </div>
      ))}
    </div>
  );
}
