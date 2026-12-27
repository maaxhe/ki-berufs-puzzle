import { EN, tx } from "@/lib/sprache";

/** Client für den kleinen Raumdienst (raumdienst/server.mjs). Ohne Raum bleibt alles wie bisher im Browser. */
const BASE = process.env.NEXT_PUBLIC_RAUM_API ?? (process.env.NEXT_PUBLIC_GRUNDPFAD ? "/jobs-api" : "/raum-api"); // gleiche Herkunft, nginx reicht an den Raumdienst weiter

/** Der Raumdienst antwortet auf Deutsch. */
const MELDUNGEN: Record<string, string> = {
  "zu schnell": "Too fast, please wait a moment",
  "zu viele Räume": "Too many rooms, please try again later",
  "Dienst ist voll": "The service is full right now",
  "kein freier Code": "No free room code right now",
  "Zu viele Versuche, bitte später noch einmal": "Too many tries, please try again later",
  "Anmeldung für Lehrkräfte ist nicht eingerichtet": "Teacher sign-in isn't set up",
  "Passwort stimmt nicht": "Wrong password",
  "Raumcode besteht aus 4 Zeichen": "A room code has 4 characters",
  "Raum nicht gefunden oder abgelaufen": "Room not found or expired",
  "ungültiger Code": "Invalid code",
  "Raum ist voll": "The room is full",
};

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const { error } = data as { error?: string };
    throw new Error((EN && error ? MELDUNGEN[error] : error) ?? tx(`Fehler ${res.status}`, `Error ${res.status}`));
  }
  return data as T;
}

/**
 * Zufallsnummer für genau einen Raum, damit erneutes Senden den Code ersetzt statt zu verdoppeln.
 * Jeder Raum bekommt eine neue, damit sich ein Gerät nicht über mehrere Räume wiedererkennen lässt.
 */
function raumNummer(raum: string): string {
  const neu = () => Array.from(crypto.getRandomValues(new Uint32Array(3)), (n) => n.toString(36)).join("");
  try {
    localStorage.removeItem("raum-client-id"); // frühere Nummer, die für alle Räume galt
    const gemerkt = JSON.parse(localStorage.getItem("raum-nummer") ?? "null") as { raum: string; nummer: string } | null;
    if (gemerkt?.raum === raum) return gemerkt.nummer;
    const nummer = neu();
    localStorage.setItem("raum-nummer", JSON.stringify({ raum, nummer }));
    return nummer;
  } catch {
    return neu();
  }
}

export const raumApi = {
  erstellen: () => call<{ code: string; hostKey: string }>("/raeume", { method: "POST" }),
  /** Lehrkraft übernimmt mit ihrem Passwort die Leitung eines Raums (legt ihn an, falls es ihn noch nicht gibt). */
  leiten: (raum: string, passwort: string) =>
    call<{ code: string; hostKey: string; neu: boolean }>(`/raeume/${encodeURIComponent(raum.trim().toUpperCase())}/leitung`, {
      method: "POST",
      body: JSON.stringify({ passwort }),
    }),
  senden: (raum: string, code: string) => {
    const r = raum.trim().toUpperCase();
    return call<{ ok: true }>(`/raeume/${encodeURIComponent(r)}/codes`, {
      method: "POST",
      body: JSON.stringify({ code, clientId: raumNummer(r) }),
    });
  },
  codes: (raum: string, hostKey: string) =>
    call<{ codes: string[]; count: number }>(`/raeume/${encodeURIComponent(raum)}/codes`, {
      headers: { "X-Host-Key": hostKey },
    }),
  info: (raum: string) => call<{ code: string; count: number; fokus: string | null }>(`/raeume/${encodeURIComponent(raum)}`),
  /** Lehrkraft: alle auf "b.slug"/"s.slug" festlegen, null hebt die Sperre auf. */
  fokus: (raum: string, hostKey: string, fokus: string | null) =>
    call<{ ok: true; fokus: string | null }>(`/raeume/${encodeURIComponent(raum)}/fokus`, {
      method: "POST",
      headers: { "X-Host-Key": hostKey },
      body: JSON.stringify({ fokus }),
    }),
};
