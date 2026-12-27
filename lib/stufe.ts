"use client";

import { useSyncExternalStore } from "react";
import { tx } from "@/lib/sprache";

export type Stufe = "unter" | "mittel" | "ober";
export const STUFEN: { id: Stufe; label: string }[] = [
  { id: "unter", label: tx("5 und 6", "10 to 12") },
  { id: "mittel", label: tx("7 bis 10", "12 to 16") },
  { id: "ober", label: tx("Oberstufe", "16 and up") },
];

/** Dieselbe Wahl wie auf coxilab.de. Sie bleibt nur in diesem Browser. */
const KEY = "coxilab-stufe";
const EVENT = "stufe-geaendert";
let gewaehlt: Stufe | null = null;

const gueltig = (v: string | null): v is Stufe => v === "unter" || v === "mittel" || v === "ober";

function lesen(): Stufe {
  if (gewaehlt) return gewaehlt;
  // Im Schülermodus (public/klasse.js) steht die Klasse fest.
  let v: string | null = window.coxStufe ?? new URLSearchParams(window.location.search).get("stufe");
  if (!gueltig(v)) {
    try {
      v = localStorage.getItem(KEY);
    } catch {
      v = null;
    }
  }
  return (gewaehlt = gueltig(v) ? v : "mittel");
}

export function setStufe(s: Stufe) {
  gewaehlt = s;
  try {
    localStorage.setItem(KEY, s);
  } catch {
    // Speicher gesperrt: Die Wahl gilt dann nur auf dieser Seite.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useStufe(): Stufe {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener(EVENT, cb);
      return () => window.removeEventListener(EVENT, cb);
    },
    lesen,
    () => "mittel",
  );
}
