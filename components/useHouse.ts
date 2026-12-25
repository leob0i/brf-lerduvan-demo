"use client";
import { useEffect, useState } from "react";
import { houses } from "@/content/houses";

/** Valt hus. Sparas bara i besökarens egen webbläsare. */
export function useHouse() {
  const [house, set] = useState("");
  useEffect(() => {
    try {
      const v = localStorage.getItem("hus") ?? "";
      if (houses.some((h) => h.id === v)) set(v);
    } catch {}
  }, []);
  const choose = (v: string) => {
    set(v);
    try { if (v) localStorage.setItem("hus", v); else localStorage.removeItem("hus"); } catch {}
  };
  return [house, choose] as const;
}
