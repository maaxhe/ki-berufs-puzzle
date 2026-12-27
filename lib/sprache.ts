/**
 * Deutsch oder Englisch steht beim Bauen fest: `npm run build` baut beide Fassungen, die englische liegt unter /en
 * (siehe README, „Zwei Sprachen“). Texte stehen als tx("deutsch", "english") direkt an ihrer Stelle.
 */
export const EN = process.env.NEXT_PUBLIC_SPRACHE === "en";

export const tx = <T, U>(de: T, en: U): T | U => (EN ? en : de);

type Woerter = Record<string, string> | null;

/** Große Datenlisten: ersetzt jeden Text, der im Wörterbuch steht (data/en/). Ohne Wörterbuch bleibt alles, wie es ist. */
export function uebersetzt<T>(wert: T, woerter: Woerter): T {
  if (!woerter) return wert;
  if (typeof wert === "string") return (woerter[wert] ?? wert) as T;
  if (Array.isArray(wert)) return wert.map((w) => uebersetzt(w, woerter)) as T;
  if (wert && typeof wert === "object")
    return Object.fromEntries(Object.entries(wert).map(([k, w]) => [k, FEST.has(k) ? w : uebersetzt(w, woerter)])) as T;
  return wert;
}

/** Diese Felder sind Schlüssel und keine Texte. */
const FEST = new Set(["id", "slug", "kategorie", "category", "kontext", "url", "suchbegriffe", "berufSlug", "verwandteBerufSlugs", "studiengangSlugs"]);
