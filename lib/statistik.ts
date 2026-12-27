/**
 * Anonyme Gesamtstatistik: Wie haben alle anderen eine Aufgabe sortiert, und
 * mit welcher vorgegebenen Begründung? Freitext gibt es bewusst nicht (die
 * Zielgruppe ist minderjährig, es soll nichts moderiert werden müssen).
 * Der Server speichert nur Summen. Was dieser Browser zuletzt geschickt hat,
 * merkt er sich selbst und schickt es beim nächsten Mal als „vorher“ mit.
 * Server: raumdienst/server.mjs (/statistik/<b|s>.<slug>).
 */
import type { UserZuordnung, Zuordnung } from "@/types";
import { tx } from "@/lib/sprache";

const BASE = process.env.NEXT_PUBLIC_RAUM_API ?? (process.env.NEXT_PUBLIC_GRUNDPFAD ? "/jobs-api" : "/raum-api"); // gleiche Herkunft, nginx reicht an den Raumdienst weiter

export interface Grund {
  id: string;
  label: string;
}

/** IDs müssen zu GRUENDE in raumdienst/server.mjs passen. */
export const GRUENDE: Record<Zuordnung, Grund[]> = {
  ki: [
    { id: "k-routine", label: tx("Immer gleicher Ablauf", "Always the same steps") },
    { id: "k-daten", label: tx("Viele Daten auswerten", "Lots of data to analyze") },
    { id: "k-schneller", label: tx("Geht schneller & billiger", "Faster & cheaper") },
    { id: "k-gibts-schon", label: tx("Gibt es schon als Tool", "Already exists as a tool") },
  ],
  mensch: [
    { id: "m-gefuehl", label: tx("Braucht Gefühl & Vertrauen", "Needs feeling & trust") },
    { id: "m-risiko", label: tx("Fehler wären zu riskant", "Mistakes would be too risky") },
    { id: "m-haftung", label: tx("Jemand muss verantworten", "Somebody has to be responsible") },
    { id: "m-haende", label: tx("Braucht Hände & Fingerspitzengefühl", "Needs hands & a fine touch") },
    { id: "m-einzelfall", label: tx("Jeder Fall ist anders", "Every case is different") },
  ],
};

export interface TaskStatistik {
  ki: number;
  mensch: number;
  gruende: Record<string, number>;
}

export interface Statistik {
  /** Anzahl Browser, die diese Einheit sortiert haben (inkl. dir). */
  n: number;
  tasks: Record<string, TaskStatistik>;
}

/** Ab so vielen Stimmen pro Aufgabe zeigen wir Prozentwerte statt „noch zu wenige“. */
export const MIN_STIMMEN = 5;

export type GrundWahl = Record<string, string>;

export function einheitKey(art: "beruf" | "studium", slug: string): string {
  return `${art === "beruf" ? "b" : "s"}.${slug}`;
}

export async function ladeStatistik(key: string): Promise<Statistik> {
  const res = await fetch(`${BASE}/statistik/${encodeURIComponent(key)}`);
  if (!res.ok) throw new Error(tx(`Fehler ${res.status}`, `Error ${res.status}`));
  return res.json();
}

interface Einsendung {
  z: Record<string, "k" | "m">;
  g: GrundWahl;
}

/** Ersatz, falls der Browser nichts speichern darf. */
const zuletztImSpeicher = new Map<string, Einsendung>();

function zuletztGesendet(key: string): Einsendung | null {
  try {
    const roh = localStorage.getItem(`gesendet:${key}`);
    if (roh) return JSON.parse(roh);
  } catch {
    /* privates Fenster o. Ä. */
  }
  return zuletztImSpeicher.get(key) ?? null;
}

function merkeGesendet(key: string, einsendung: Einsendung): void {
  zuletztImSpeicher.set(key, einsendung);
  try {
    localStorage.setItem(`gesendet:${key}`, JSON.stringify(einsendung));
  } catch {
    /* privates Fenster o. Ä. */
  }
}

/** Immer nur eine Einsendung gleichzeitig, sonst zögen zwei schnelle Klicks dasselbe „vorher“ ab. */
let warteschlange: Promise<unknown> = Promise.resolve();

/** Sendet die eigene Zuordnung (+ Begründungen). Erneutes Senden ersetzt die alte Einsendung. */
export function sendeStatistik(key: string, zuordnung: UserZuordnung, gruende: GrundWahl): Promise<Statistik> {
  const z: Einsendung["z"] = {};
  for (const [tid, wert] of Object.entries(zuordnung)) {
    if (wert === "ki" || wert === "mensch") z[tid] = wert === "ki" ? "k" : "m";
  }
  const senden = async (): Promise<Statistik> => {
    const res = await fetch(`${BASE}/statistik/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ z, g: gruende, vorher: zuletztGesendet(key) }),
    });
    if (!res.ok) throw new Error(tx(`Fehler ${res.status}`, `Error ${res.status}`));
    merkeGesendet(key, { z, g: gruende });
    return res.json();
  };
  const ergebnis = warteschlange.then(senden);
  warteschlange = ergebnis.catch(() => undefined);
  return ergebnis;
}

/** Gewählte Begründungen pro Einheit im Browser merken, damit sie nach Neuladen noch markiert sind. */
export function gemerkteGruende(key: string): GrundWahl {
  try {
    return JSON.parse(localStorage.getItem(`gruende:${key}`) ?? "{}");
  } catch {
    return {};
  }
}

export function merkeGruende(key: string, wahl: GrundWahl): void {
  try {
    localStorage.setItem(`gruende:${key}`, JSON.stringify(wahl));
  } catch {
    /* privates Fenster o. Ä. – dann eben nicht */
  }
}
