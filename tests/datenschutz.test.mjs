// Prüft das Versprechen aus der Datenschutzerklärung: Der Raumdienst speichert dauerhaft nur Summen.
import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SERVER = fileURLToPath(new URL("../raumdienst/server.mjs", import.meta.url));

const freierPort = () =>
  new Promise((ok) => {
    const s = net.createServer().listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });

async function starte(t, statistik) {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "puzzle-"));
  const datei = path.join(ordner, "statistik.json");
  if (statistik !== undefined) fs.writeFileSync(datei, statistik);
  const port = await freierPort();
  const kind = spawn(process.execPath, [SERVER], {
    env: { ...process.env, PORT: port, STATS_FILE: datei, DATA_FILE: path.join(ordner, "raeume.json") },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const ende = new Promise((ok) => kind.once("exit", ok));
  const stopp = async () => (kind.kill("SIGTERM"), ende);
  t.after(async () => (await stopp(), fs.rmSync(ordner, { recursive: true, force: true })));
  const bereit = await Promise.race([new Promise((ok) => kind.stdout.once("data", () => ok(true))), ende.then(() => false)]);
  const sende = async (body) => {
    const r = await fetch(`http://127.0.0.1:${port}/statistik/b.baecker`, { method: "POST", body: JSON.stringify(body) });
    return { status: r.status, body: await r.json() };
  };
  return { bereit, datei, sende, stopp };
}

test("zweiter Versuch ersetzt den ersten, gespeichert werden nur Summen", async (t) => {
  const s = await starte(t);
  const erst = { z: { teig: "m", kasse: "k" }, g: { teig: "m-haende" } };
  await s.sende({ ...erst, clientId: "geheime-id", vorher: null });
  await s.sende({ z: { teig: "k" }, g: { teig: "k-routine" } });
  const { body } = await s.sende({ z: { teig: "k", kasse: "k" }, g: {}, vorher: erst });
  const soll = {
    n: 2,
    tasks: {
      teig: { ki: 2, mensch: 0, gruende: { "m-haende": 0, "k-routine": 1 } },
      kasse: { ki: 1, mensch: 0, gruende: {} },
    },
  };
  assert.deepEqual(body, soll);
  await s.stopp();
  assert.deepEqual(JSON.parse(fs.readFileSync(s.datei, "utf8")), { "b.baecker": soll });
});

test("alte Datei mit Geräte-IDs wird beim Start sofort zu Summen", async (t) => {
  const s = await starte(
    t,
    JSON.stringify({
      "b.baecker": {
        aaaabbbbccccddddeeeeffff: { z: { teig: "m" }, g: { teig: "m-haende" }, t: 1790000000000 },
        ffffeeeeddddccccbbbbaaaa: { z: { teig: "k" }, g: {}, t: 1790000000001 },
      },
    }),
  );
  assert.deepEqual(JSON.parse(fs.readFileSync(s.datei, "utf8")), {
    "b.baecker": { n: 2, tasks: { teig: { ki: 1, mensch: 1, gruende: { "m-haende": 1 } } } },
  });
});

test("Unsinn zählt nicht, und keine Summe fällt unter null", async (t) => {
  const s = await starte(t);
  assert.equal((await s.sende({ z: { teig: "x", "Mein Name": "k" } })).status, 400);
  await s.sende({ z: { teig: "k" } });
  const { body } = await s.sende({ z: { teig: "k" }, g: { teig: "freier Text" }, vorher: { z: { teig: "m", neu: "k" } } });
  assert.deepEqual(body, { n: 1, tasks: { teig: { ki: 2, mensch: 0, gruende: {} } } });
});

test("eine kaputte Datei wird nicht überschrieben", async (t) => {
  const s = await starte(t, "{kaputt");
  assert.equal(s.bereit, false);
  assert.equal(fs.readFileSync(s.datei, "utf8"), "{kaputt");
});
