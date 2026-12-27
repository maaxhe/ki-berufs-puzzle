// Baut beide Sprachen: erst Englisch als fertige Dateien nach public/en, dann die deutsche App. Aufruf: npm run build
// Umgebungsvariablen (BASE_PATH, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_PORTAL_URL) gelten für beide.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = fileURLToPath(new URL("..", import.meta.url));
const ziel = path.join(wurzel, "public/en");
const next = path.join(wurzel, "node_modules/next/dist/bin/next");

function baue(env) {
  const { status } = spawnSync(process.execPath, [next, "build"], { cwd: wurzel, stdio: "inherit", env: { ...process.env, ...env } });
  if (status !== 0) process.exit(status ?? 1);
}

// Vorher weg damit, sonst nähme der englische Bau die alte Fassung als Teil von public/ mit.
fs.rmSync(ziel, { recursive: true, force: true });
baue({ NEXT_PUBLIC_SPRACHE: "en" });
fs.renameSync(path.join(wurzel, ".next-en"), ziel);
baue({ NEXT_PUBLIC_SPRACHE: "de" });
