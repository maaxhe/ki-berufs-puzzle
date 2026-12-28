// Kleiner Raumdienst für das KI-Berufs-Puzzle: Schüler:innen schicken ihren Klassencode in einen Raum,
// die Lehrkraft sieht alle Codes live. Keine Namen, keine Konten, Räume verfallen nach 24 h.
// Dazu eine dauerhafte, anonyme Statistik: Wie haben alle anderen eine Aufgabe sortiert, und mit welcher
// vorgegebenen Begründung? Gespeichert werden nur Summen pro Aufgabe, keine Geräte-ID und kein Zeitpunkt.
// Läuft ohne Abhängigkeiten (Node >= 18). Start: PORT=3070 node server.mjs
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";

const PORT = Number(process.env.PORT || 3070);
const DATA_FILE = process.env.DATA_FILE || new URL("./raeume.json", import.meta.url).pathname;
const STATS_FILE = process.env.STATS_FILE || new URL("./statistik.json", import.meta.url).pathname;
const ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  "https://jobs.coxilab.de,https://future.maximilianherrmann.com,http://localhost:3000"
).split(",");
// Lehrkraft-Passwörter: eine Zeile pro Passwort (Leerzeilen und #-Kommentare werden ignoriert). Wer eines kennt,
// kann die Leitung eines beliebigen Raums übernehmen, z. B. wenn ein anderes Tool den Raum samt QR-Code schon
// angelegt hat. Die Datei wird bei jeder Anmeldung neu gelesen: Passwörter lassen sich ohne Neustart ändern.
const PASSWORT_FILE = process.env.PASSWORT_FILE || new URL("./lehrkraft-passwoerter.txt", import.meta.url).pathname;
const lehrkraftPasswoerter = () => {
  const ausEnv = (process.env.LEHRKRAFT_PASSWOERTER || "").split(",");
  let ausDatei = [];
  try {
    ausDatei = fs.readFileSync(PASSWORT_FILE, "utf8").split("\n");
  } catch {
    /* keine Datei: nur die Umgebungsvariable zählt */
  }
  return [...ausEnv, ...ausDatei].map((p) => p.trim()).filter((p) => p.length >= 8 && !p.startsWith("#"));
};
const RAUM_RE = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/;
const TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ROOMS = 500;
const MAX_CODES = 300;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const FOKUS_RE = /^[bs]\.[a-z0-9-]{1,60}$/;
const CODE_RE = /^[bs]\.[a-z0-9-]{1,60}\.\d{1,2}\.[0-9a-z]{1,20}$/;

/** @type {Map<string, {code:string, hostKey:string, createdAt:number, fokus?:string|null, codes: Map<string,string>}>} */
const rooms = new Map();

try {
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  for (const r of raw) rooms.set(r.code, { ...r, codes: new Map(r.codes) });
} catch (e) {
  // Lässt sich die Datei nicht lesen, bleibt sie als raeume.json.kaputt-ZEIT liegen und wird nicht überschrieben
  if (e.code !== "ENOENT") {
    fs.renameSync(DATA_FILE, `${DATA_FILE}.kaputt-${Date.now()}`);
    console.error(`${DATA_FILE} ließ sich nicht lesen: ${e.message}`);
  }
}
const save = () => {
  try {
    // Erst in eine Temp-Datei, dann umbenennen: Ein Absturz mitten im Schreiben zerstört die Räume nicht
    fs.writeFileSync(`${DATA_FILE}.tmp`, JSON.stringify([...rooms.values()].map((r) => ({ ...r, codes: [...r.codes] }))));
    fs.renameSync(`${DATA_FILE}.tmp`, DATA_FILE);
  } catch (e) {
    console.error("save failed", e.message);
  }
};
const sweep = () => {
  const now = Date.now();
  for (const [k, r] of rooms) if (now - r.createdAt > TTL_MS) rooms.delete(k);
};
setInterval(() => (sweep(), save()), 10 * 60 * 1000).unref();

// ─── Statistik ────────────────────────────────────────────────────────────────
// Vorgegebene Begründungen (müssen zu lib/statistik.ts passen). k- = für „KI“, m- = für „Mensch“.
const GRUENDE = new Set([
  "k-routine", "k-daten", "k-schneller", "k-gibts-schon",
  "m-gefuehl", "m-risiko", "m-haftung", "m-haende", "m-einzelfall",
]);
const TASK_RE = /^[a-z0-9-]{1,40}$/;
const MAX_TASKS = 40;
const MAX_EINHEITEN = 2000;

/** @typedef {{ki:number, mensch:number, gruende: Record<string, number>}} Summe */
/** @typedef {{z: Record<string,"k"|"m">, g: Record<string,string>}} Einsendung */
/** @type {Map<string, {n:number, tasks: Record<string, Summe>}>} */
const stats = new Map();

/** Zählt eine Einsendung dazu (um = 1) oder nimmt sie wieder heraus (um = -1). Unter 0 geht keine Summe. */
const zaehle = (summen, { z, g }, um) => {
  for (const [tid, v] of Object.entries(z)) {
    if (!Object.hasOwn(summen.tasks, tid)) {
      if (um < 0 || Object.keys(summen.tasks).length >= MAX_TASKS) continue;
      summen.tasks[tid] = { ki: 0, mensch: 0, gruende: {} };
    }
    const t = summen.tasks[tid];
    const seite = v === "k" ? "ki" : "mensch";
    t[seite] = Math.max(0, t[seite] + um);
    if (g[tid]) t.gruende[g[tid]] = Math.max(0, (t.gruende[g[tid]] || 0) + um);
  }
};

/** Lässt nur gültige Zuordnungen und passende Begründungen durch. */
const pruefe = (roh) => {
  const z = {};
  const g = {};
  if (roh?.z && typeof roh.z === "object") {
    for (const [tid, v] of Object.entries(roh.z).slice(0, MAX_TASKS)) {
      if (TASK_RE.test(tid) && (v === "k" || v === "m")) z[tid] = v;
    }
  }
  if (roh?.g && typeof roh.g === "object") {
    for (const [tid, v] of Object.entries(roh.g).slice(0, MAX_TASKS)) {
      // Begründung muss zur gewählten Seite passen (k- zu KI, m- zu Mensch).
      if (Object.hasOwn(z, tid) && GRUENDE.has(v) && v[0] === z[tid]) g[tid] = v;
    }
  }
  return { z, g };
};

let alteStatistik = false;
try {
  const raw = JSON.parse(fs.readFileSync(STATS_FILE, "utf8"));
  for (const [einheit, wert] of Object.entries(raw)) {
    if (typeof wert.n === "number") {
      stats.set(einheit, wert);
      continue;
    }
    // Früher stand hier eine Zeile pro Gerät (gehashte ID, Antworten, Zeitpunkt). Davon bleiben nur die Summen.
    alteStatistik = true;
    const summen = { n: 0, tasks: {} };
    for (const einsendung of Object.values(wert)) {
      summen.n += 1;
      zaehle(summen, pruefe(einsendung), 1);
    }
    stats.set(einheit, summen);
  }
} catch (e) {
  // Eine kaputte Datei nicht stillschweigend überschreiben, sonst wären alle Summen weg.
  if (e.code !== "ENOENT") throw e;
}
let statsDirty = false;
const saveStats = (sync = false) => {
  if (!statsDirty) return;
  statsDirty = false;
  const json = JSON.stringify(Object.fromEntries(stats));
  // Erst in eine Temp-Datei, dann umbenennen: Ein Absturz mitten im Schreiben zerstört die Statistik nicht.
  const tmp = `${STATS_FILE}.tmp`;
  try {
    if (sync) {
      fs.writeFileSync(tmp, json);
      fs.renameSync(tmp, STATS_FILE);
    } else {
      fs.writeFile(tmp, json, (e) => (e ? console.error("stats save failed", e.message) : fs.rename(tmp, STATS_FILE, () => {})));
    }
  } catch (e) {
    console.error("stats save failed", e.message);
  }
};
if (alteStatistik) {
  // Sofort umschreiben, damit die alten Geräte-IDs nicht länger auf der Platte liegen.
  statsDirty = true;
  saveStats(true);
}
setInterval(saveStats, 30 * 1000).unref();
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => (saveStats(true), save(), process.exit(0)));

const summenVon = (einheit) => stats.get(einheit) ?? { n: 0, tasks: {} };

const hits = new Map();
const limited = (ip, key, max, windowMs) => {
  const k = `${key}:${ip}`;
  const now = Date.now();
  const list = (hits.get(k) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(k, list);
  return list.length > max;
};
setInterval(() => hits.clear(), 60 * 60 * 1000).unref();

const newCode = () => {
  for (let i = 0; i < 50; i += 1) {
    let c = "";
    for (let j = 0; j < 4; j += 1) c += ALPHABET[crypto.randomInt(ALPHABET.length)];
    if (!rooms.has(c)) return c;
  }
  return null;
};

const send = (res, status, body, origin) => {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (origin && ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Vary"] = "Origin";
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
};
const readBody = (req) =>
  new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => {
      data += c;
      if (data.length > 16384) req.destroy();
    });
    req.on("end", () => {
      try {
        const v = JSON.parse(data || "{}");
        resolve(v && typeof v === "object" ? v : {});
      } catch {
        resolve({});
      }
    });
  });
const sameKey = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

const bearbeite = async (req, res) => {
  const origin = req.headers.origin;
  const ip = String(req.headers["x-real-ip"] || req.socket.remoteAddress);
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": origin && ORIGINS.includes(origin) ? origin : "",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type,X-Host-Key",
      Vary: "Origin",
    });
    return res.end();
  }
  // „//“ und andere kaputte Adressen: Ohne diese Prüfung wirft new URL
  if (!URL.canParse(req.url || "/", "http://x")) return send(res, 400, { error: "ungültige Adresse" }, origin);
  const url = new URL(req.url || "/", "http://x");
  const parts = url.pathname.split("/").filter(Boolean); // ["raeume", CODE, "codes"]
  sweep();

  if (url.pathname === "/health") return send(res, 200, { ok: true, rooms: rooms.size, einheiten: stats.size }, origin);

  // Statistik: /statistik/<b|s>.<slug>
  if (parts[0] === "statistik" && parts.length === 2) {
    const einheit = parts[1];
    if (!FOKUS_RE.test(einheit)) return send(res, 400, { error: "ungültige Einheit" }, origin);
    if (req.method === "GET") return send(res, 200, summenVon(einheit), origin);
    if (req.method === "POST") {
      if (limited(ip, "stats", 120, 10 * 60 * 1000)) return send(res, 429, { error: "zu schnell" }, origin);
      const body = await readBody(req);
      const neu = pruefe(body);
      if (Object.keys(neu.z).length === 0) return send(res, 400, { error: "keine Zuordnung" }, origin);
      // Der Browser merkt sich selbst, was er zuletzt geschickt hat, und schickt es als „vorher“ mit.
      // So ersetzt ein zweiter Versuch den ersten, ohne dass der Server jemanden wiedererkennen muss.
      const vorher = pruefe(body.vorher);
      let summen = stats.get(einheit);
      if (!summen) {
        if (stats.size >= MAX_EINHEITEN) return send(res, 503, { error: "Dienst ist voll" }, origin);
        stats.set(einheit, (summen = { n: 0, tasks: {} }));
      }
      if (Object.keys(vorher.z).length > 0 && summen.n > 0) zaehle(summen, vorher, -1);
      else summen.n += 1;
      zaehle(summen, neu, 1);
      statsDirty = true;
      return send(res, 200, summen, origin);
    }
  }

  if (parts[0] !== "raeume") return send(res, 404, { error: "not found" }, origin);

  if (req.method === "POST" && parts.length === 1) {
    if (limited(ip, "create", 10, 60 * 60 * 1000)) return send(res, 429, { error: "zu viele Räume" }, origin);
    if (rooms.size >= MAX_ROOMS) return send(res, 503, { error: "Dienst ist voll" }, origin);
    const code = newCode();
    if (!code) return send(res, 503, { error: "kein freier Code" }, origin);
    const room = { code, hostKey: crypto.randomBytes(16).toString("hex"), createdAt: Date.now(), codes: new Map() };
    rooms.set(code, room);
    save();
    return send(res, 201, { code, hostKey: room.hostKey }, origin);
  }

  // Lehrkraft übernimmt mit ihrem Passwort die Leitung eines Raums. Gibt es den Raum noch nicht, wird er angelegt.
  if (req.method === "POST" && parts[2] === "leitung" && parts.length === 3) {
    // Eng begrenzt, damit sich das Passwort nicht durchprobieren lässt.
    if (limited(ip, "leitung", 8, 10 * 60 * 1000)) return send(res, 429, { error: "Zu viele Versuche, bitte später noch einmal" }, origin);
    const body = await readBody(req);
    const passwoerter = lehrkraftPasswoerter();
    if (passwoerter.length === 0) return send(res, 503, { error: "Anmeldung für Lehrkräfte ist nicht eingerichtet" }, origin);
    const eingabe = String(body.passwort || "");
    // Alle Passwörter prüfen, nicht beim ersten Treffer abbrechen.
    const stimmt = passwoerter.map((p) => sameKey(eingabe, p)).some(Boolean);
    if (!stimmt) return send(res, 403, { error: "Passwort stimmt nicht" }, origin);
    const code = (parts[1] || "").toUpperCase();
    if (!RAUM_RE.test(code)) return send(res, 400, { error: "Raumcode besteht aus 4 Zeichen" }, origin);
    let r = rooms.get(code);
    let neu = false;
    if (!r) {
      if (rooms.size >= MAX_ROOMS) return send(res, 503, { error: "Dienst ist voll" }, origin);
      r = { code, hostKey: crypto.randomBytes(16).toString("hex"), createdAt: Date.now(), codes: new Map() };
      rooms.set(code, r);
      neu = true;
      save();
    }
    return send(res, neu ? 201 : 200, { code, hostKey: r.hostKey, neu }, origin);
  }

  const room = rooms.get((parts[1] || "").toUpperCase());
  if (!room) return send(res, 404, { error: "Raum nicht gefunden oder abgelaufen" }, origin);

  // Schüler:in schickt Klassencode. clientId = Zufallsnummer nur für diesen Raum, damit erneutes Senden desselben Berufs ersetzt statt verdoppelt.
  if (req.method === "POST" && parts[2] === "codes") {
    if (limited(ip, "submit", 60, 10 * 60 * 1000)) return send(res, 429, { error: "zu schnell" }, origin);
    const body = await readBody(req);
    const code = String(body.code || "").trim();
    const clientId = String(body.clientId || "").slice(0, 40);
    if (!CODE_RE.test(code) || !clientId) return send(res, 400, { error: "ungültiger Code" }, origin);
    // Schlüssel = Browser + Beruf/Studiengang: Eine neue Bewertung desselben Berufs ersetzt die alte, andere Berufe kommen dazu.
    const key = `${clientId}:${code.split(".").slice(0, 2).join(".")}`;
    if (!room.codes.has(key) && room.codes.size >= MAX_CODES) return send(res, 409, { error: "Raum ist voll" }, origin);
    room.codes.set(key, code);
    save();
    return send(res, 201, { ok: true }, origin);
  }

  // Lehrkraft liest alle Codes (nur mit Host-Key).
  if (req.method === "GET" && parts[2] === "codes") {
    if (!sameKey(req.headers["x-host-key"] || "", room.hostKey)) return send(res, 403, { error: "Host-Key nötig" }, origin);
    return send(res, 200, { codes: [...room.codes.values()], count: room.codes.size }, origin);
  }

  // Lehrkraft sperrt alle auf einen Beruf/Studiengang (fokus = "b.slug" / "s.slug") oder hebt die Sperre auf (null).
  if (req.method === "POST" && parts[2] === "fokus") {
    if (!sameKey(req.headers["x-host-key"] || "", room.hostKey)) return send(res, 403, { error: "Host-Key nötig" }, origin);
    const body = await readBody(req);
    const fokus = body.fokus == null ? null : String(body.fokus);
    if (fokus !== null && !FOKUS_RE.test(fokus)) return send(res, 400, { error: "ungültiger Fokus" }, origin);
    room.fokus = fokus;
    save();
    return send(res, 200, { ok: true, fokus }, origin);
  }

  // Schüler:in prüft, ob der Raum existiert und ob die Lehrkraft gesperrt hat.
  if (req.method === "GET" && parts.length === 2) return send(res, 200, { code: room.code, count: room.codes.size, fokus: room.fokus ?? null }, origin);

  return send(res, 404, { error: "not found" }, origin);
};
// Ein Fehler in einer Anfrage darf nie den ganzen Dienst beenden, sonst fliegen alle Klassen aus ihren Räumen
http
  .createServer((req, res) =>
    bearbeite(req, res).catch((e) => {
      console.error(e);
      if (res.headersSent) res.end();
      else send(res, 500, { error: "Serverfehler" });
    }),
  )
  .listen(PORT, "127.0.0.1", () => console.log(`berufs-raum on :${PORT}`));
