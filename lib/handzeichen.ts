/**
 * Handzeichen-Mitmach-Umfrage je Beruf, in der Fassung für Klassen (puzzle-…, ohne Fragen nach Alter und Geschlecht).
 * Die ursprünglichen Decks (beruf-…) erzeugt scripts/handzeichen-decks.mjs aus data/berufe.ts,
 * der Handzeichen-Server legt sie unter dem festen Link an. Eigene Links bei Handzeichen haben höchstens
 * 40 Zeichen, deshalb sind drei Berufe gekürzt.
 */
const KURZ: Record<string, string> = {
  "elektroniker-energie-gebaeudetechnik": "elektroniker-gebaeudetechnik",
  "fachinformatiker-anwendungsentwicklung": "fachinformatiker-anwendung",
};

/** Name des ursprünglichen Decks mit Fragen nach Alter und Geschlecht. Nur noch für scripts/handzeichen-decks.mjs. */
export const altesDeck = (slug: string) => `beruf-${KURZ[slug] ?? slug}`;

export const handzeichenLink = (slug: string) => `puzzle-${slug === "fachinformatiker-systemintegration" ? "fachinformatiker-system" : (KURZ[slug] ?? slug)}`;

/** Mitmach-Ansicht: abstimmen und sehen, wie andere abgestimmt haben. */
export const handzeichenUrl = (slug: string) => `https://handzeichen.com/m/${handzeichenLink(slug)}`;
