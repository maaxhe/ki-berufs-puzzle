// Kaputte Anfragen und kaputte Datendateien beim Raumdienst. Die Prüfung selbst steht in robust.mjs.
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { behaeltDaten, uebersteht } from "./robust.mjs";

const server = {
  skript: path.join(path.dirname(fileURLToPath(import.meta.url)), "../raumdienst/server.mjs"),
  gesund: "/health",
  env: (_, ordner) => ({ DATA_FILE: path.join(ordner, "raeume.json"), STATS_FILE: path.join(ordner, "statistik.json"), LEHRKRAFT_PASSWOERTER: "nur-im-test" }),
};

test("kaputte Anfragen beenden den Raumdienst nicht", () =>
  uebersteht(server, ["/raeume", "/raeume/ABCD/leitung", "/statistik/b.koch"], async ({ port }) => {
    const { code, hostKey } = await fetch(`http://127.0.0.1:${port}/raeume`, { method: "POST" }).then((r) => r.json());
    return [`/raeume/${code}/codes`, { weg: `/raeume/${code}/fokus`, kopf: { "X-Host-Key": hostKey } }];
  }));
test("kaputte Datendateien gehen nicht verloren", () => behaeltDaten(server, ["raeume.json", "statistik.json"]));
