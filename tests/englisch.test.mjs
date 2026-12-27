// Jeder Text braucht eine englische Fassung: die Datenlisten in data/en/*.json, alles andere als tx("deutsch", "english").
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const wurzel = fileURLToPath(new URL("..", import.meta.url));
const lies = (datei) => fs.readFileSync(path.join(wurzel, datei), "utf8");
const baum = (datei) => ts.createSourceFile(datei, lies(datei), ts.ScriptTarget.Latest, true, datei.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const FEST = /^(id|slug|kategorie|category|kontext|url|suchbegriffe|berufSlug|verwandteBerufSlugs|studiengangSlugs)$/;

/** Alle Texte unterhalb der Liste mit den Daten. */
function texte(datei) {
  const aus = new Set();
  const geh = (n) => {
    if (ts.isPropertyAssignment(n) && FEST.test(n.name.getText())) return;
    if (ts.isStringLiteralLike(n)) aus.add(n.text);
    ts.forEachChild(n, geh);
  };
  const listen = (n) => {
    if (ts.isVariableDeclaration(n) && /[dD]eutsch$/.test(n.name.getText())) geh(n.initializer);
    else ts.forEachChild(n, listen);
  };
  listen(baum(datei));
  return [...aus];
}

for (const name of ["berufe", "studiengaenge", "praxis"])
  test(`data/${name}.ts ist ganz übersetzt`, () => {
    const worte = JSON.parse(lies(`data/en/${name}.json`));
    const alle = texte(`data/${name}.ts`);
    assert.ok(alle.length > 200);
    assert.deepEqual(alle.filter((t) => !(t in worte)), [], `fehlt in data/en/${name}.json`);
    assert.deepEqual(Object.keys(worte).filter((t) => !alle.includes(t)), [], "steht nur noch im Wörterbuch");
  });

test("jeder Beruf und jeder Studiengang hat englische Suchwörter", () => {
  const such = JSON.parse(lies("data/en/suchbegriffe.json"));
  const slugs = ["berufe", "studiengaenge"].flatMap((n) => [...lies(`data/${n}.ts`).matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]));
  assert.deepEqual(slugs.filter((s) => !such[s]?.length), []);
});

/** Hinter einem Link mit lang="de" darf Deutsch stehen, das sind Titel deutscher Artikel. */
const alsDeutschMarkiert = (n) => ts.isJsxElement(n) && /\blang="de"/.test(n.openingElement.attributes.getText());

test("in den Seiten steht kein deutscher Text ohne tx()", () => {
  const dateien = ["app", "components", "lib", "types"].flatMap((o) =>
    fs.readdirSync(path.join(wurzel, o), { recursive: true }).map((d) => path.join(o, d)).filter((d) => /(?<!\.d)\.tsx?$/.test(d)),
  );
  const schluessel = /^[a-z0-9-]+$/;
  const deutsch = /[äöüßÄÖÜ„]|\b(und|oder|der|die|das|nicht|mit|für|eine?|ist|alle|Beruf|Mensch|KI)\b/;
  const offen = [];
  for (const datei of dateien) {
    const geh = (n) => {
      if (ts.isCallExpression(n) && n.expression.getText() === "tx") return;
      if (ts.isVariableDeclaration(n) && n.name.getText() === "MELDUNGEN") return; // deutsche Antworten des Raumdienstes als Schlüssel
      if (alsDeutschMarkiert(n) || ts.isImportDeclaration(n)) return;
      if ((ts.isStringLiteralLike(n) || ts.isJsxText(n)) && deutsch.test(n.text) && !schluessel.test(n.text) && !n.text.includes("Mähwin")) offen.push(`${datei}: ${n.text.trim().slice(0, 80)}`);
      ts.forEachChild(n, geh);
    };
    geh(baum(datei));
  }
  assert.deepEqual(offen, []);
});
