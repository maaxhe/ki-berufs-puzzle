# KI-Berufs-Puzzle

Ein interaktives Werkzeug für Berufsorientierungs-Workshops (ab Klasse 8). Man
sortiert die Aufgaben eines Berufs selbst in zwei Spalten – *Mensch macht* und
*Maschine übernimmt* – und sieht danach, wie Arbeitsmarktforschung dieselben
Aufgaben einschätzt.

## Die Daten

Die KI-Eignungswerte sind ein **didaktisches Modell zur Diskussion, keine
Prognose**. Der Durchschnitt je Beruf ist grob an zwei realen Quellen kalibriert:

- Frey & Osborne (2013), *The Future of Employment* (Oxford Martin School) –
  Wahrscheinlichkeit der Computerisierung. Für IT- und Kreativberufe bewusst nach
  oben korrigiert, da die Schätzung vor generativer KI entstand.
- IAB Job-Futuromat / Grienberger, Matthes & Paulus – Substituierbarkeitspotenzial
  in Deutschland (Stand 2022, Kurzbericht 5|2024; im Tool als Berufssegment-Wert).

Die konkreten Vergleichswerte stehen im Tool bei jedem Beruf.

## Drei Stufen

`components/Stufe.tsx` zeigt auf der Startseite je Klasse einen eigenen Einstieg: 5/6 `KleinerOrt` (`data/orte.ts`, Bild in
`OrtBild.tsx`, gezeichnet in `components/papier/`), 7 bis 10 `Interessen` (`data/interessen.ts`), Oberstufe `Rechenregel`. Die Wahl liegt wie auf coxilab.de
nur im Browser (`coxilab-stufe`), `?stufe=unter|mittel|ober` geht vor. Nichts davon geht an den Server. Links für Schüler:innen nutzen `?k=f|w|s`: `public/klasse.js` sperrt dann Klassenwahl und Wege zu anderen Werkzeugen (gleiche Datei in allen Werkzeugen, erklärt in der README von coxilab).

Die Bilder sind Papierschnitt, dieselbe Technik wie auf den anderen Unterrichtsseiten von coxilab.de: `feder.js` und `leute.js`
stammen aus der gemeinsamen Vorlage, `kueche.js`, `hof.js` und `titelbild.js` gehören zum Puzzle. „Eine Maschine“ zeigt immer ein
Gerät, das es wirklich gibt (Melkroboter, Messfühler, Spülmaschine), nie eine Roboterfigur.

## Für Lehrkräfte

- `/lehrkraefte` – Ablauf für 45 Minuten und Materialübersicht
- `/arbeitsblatt/[slug]` (+ `/loesung`) – druckbare Arbeitsblätter, `noindex`
- `/klasse` – Klassenauswertung: Die Lehrkraft erstellt einen Raum (QR-Code),
  die Schüler:innen scannen ihn und ihr Ergebnis wird automatisch gesendet
  (`components/KlassencodeBox.tsx`, `lib/klassencode.ts`, nur die Zuordnung,
  keine Namen; Server in `raumdienst/`).

Datenschutz: Die Statistik „Alle bisher“ besteht nur aus Summen pro Aufgabe. Was
ein Browser zuletzt geschickt hat, merkt er sich selbst und schickt es als
`vorher` mit, damit ein zweiter Versuch nicht doppelt zählt. Räume verfallen nach
24 Stunden, und jeder Raum bekommt eine eigene Zufallsnummer.

Aufgaben mit `ueberraschend: true` führen die Faustregel „Verwaltung = KI,
Beziehung = Mensch“ in die Irre und werden im Ergebnis markiert. Bei
Studiengängen unterscheidet `kontext` zwischen Studium und Beruf danach.

## Zwei Sprachen

Alles gibt es auf Deutsch und auf Englisch, die englische Fassung unter `/en` (auf coxilab.de also `/jobs/en`).

- Neue Texte immer gleich in beiden Sprachen: `tx("deutsch", "english")` aus `lib/sprache.ts`. `npm test` findet deutsche Texte ohne `tx()`.
- Berufe, Studiengänge und Praxisfälle stehen deutsch in `data/*.ts`, die Übersetzungen als Wörterbuch (deutscher Satz: englischer Satz) in `data/en/`.
  Wer einen deutschen Satz ändert, ändert dort den Schlüssel mit, sonst meldet der Test ihn als fehlend.
- `npm run build` baut beide Fassungen: Englisch als fertige Seiten nach `public/en`, danach Deutsch. Beim Hochladen gehören `.next` und `public/en` zusammen,
  danach neu starten, denn Next liest `public` nur beim Start.
- Englisch allein ansehen: `NEXT_PUBLIC_SPRACHE=en npm run dev`.
- Die Wahl liegt nur im Browser (`coxilab-sprache`), dieselbe wie auf coxilab.de. Links für eine Klasse (`?k=`, `?raum=`) richten sich allein nach ihrer Adresse,
  gedruckte QR-Codes bleiben also deutsch. Umfragen bei Handzeichen und die Videos gibt es nur auf Deutsch, das steht dabei.

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build, beide Sprachen
npm test         # Raumdienst (speichert nur Summen, übersteht kaputte Anfragen) und Übersetzungen
```

Next.js (App Router) · TypeScript · Tailwind CSS · dnd-kit.

## Hochladen

coxilab.de/jobs läuft auf Maxims Server hinter nginx: die Seite als pm2-Prozess `jobs-coxilab`, der Raumdienst (`raumdienst/`) als `berufs-raum`.
Netlify (Projekt `ki-puzzle`, `netlify.toml`) baut bei jedem Merge zusätzlich eine eigene Fassung. coxilab.de ändert sich dadurch nicht.

1. `npm ci`, dann `npm test`, `npm run lint`, `npm run typecheck`. Schlägt etwas fehl, geht nichts hoch.
2. Mit den Umgebungsvariablen für coxilab.de (`BASE_PATH`, siehe `scripts/bauen.mjs`) bauen: `npm run build`.
3. `.next`, `public` (mit `public/en`), `package.json` und `package-lock.json` zusammen hochladen. Hat sich `package-lock.json` geändert,
   auf dem Server `npm ci --omit=dev`, sonst läuft dort die alte Next-Fassung weiter.
4. Neu starten. `raeume.json`, `statistik.json` und `lehrkraft-passwoerter.txt` auf dem Server nie überschreiben.
