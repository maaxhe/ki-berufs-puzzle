/** Client für den kleinen Raumdienst (raumdienst/server.mjs). Ohne Raum bleibt alles wie bisher im Browser. */
const BASE = process.env.NEXT_PUBLIC_RAUM_API ?? (process.env.NEXT_PUBLIC_BASE_PATH ? "/jobs-api" : "/raum-api"); // gleiche Herkunft, nginx reicht an den Raumdienst weiter

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Fehler ${res.status}`);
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
