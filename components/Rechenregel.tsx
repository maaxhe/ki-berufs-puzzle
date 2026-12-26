"use client";

import { useMemo, useState } from "react";
import { berufe } from "@/data/berufe";
import { kiRisikoGesamt } from "@/lib/scoring";

type Regel = "beruf" | "aufgaben";
/** Wie viele Aufgaben über der Grenze liegen müssen, damit ein Beruf bei der zweiten Regel zählt. */
const ANTEIL = 0.7;

/** Oberstufe: dieselben 35 Berufe, zwei Zählweisen, ein Regler. Die Schlagzeile hängt an der Regel. */
export default function Rechenregel() {
  const [regel, setRegel] = useState<Regel>("beruf");
  const [grenze, setGrenze] = useState(50);
  const [offen, setOffen] = useState<string | null>(null);

  const liste = useMemo(
    () =>
      berufe
        .map((b) => ({
          slug: b.slug,
          title: b.title,
          schnitt: kiRisikoGesamt(b.tasks),
          anteil: b.tasks.filter((t) => t.kiEignung >= grenze).length / b.tasks.length,
          drueber: b.tasks.filter((t) => t.kiEignung >= grenze).length,
          alle: b.tasks.length,
        }))
        .map((b) => ({ ...b, zaehlt: regel === "beruf" ? b.schnitt >= grenze : b.anteil >= ANTEIL }))
        .sort((x, y) => y.schnitt - x.schnitt),
    [grenze, regel],
  );
  const n = liste.filter((b) => b.zaehlt).length;
  const prozent = Math.round((100 * n) / liste.length);
  const auswahl = liste.find((b) => b.slug === offen);

  return (
    <div>
      <h2 className="stufen-titel">Mach deine eigene Schlagzeile</h2>
      <p className="prose-text mt-3 text-ink">
        „KI bedroht jeden zweiten Beruf“: Solche Zahlen hängen daran, wie man zählt. Hier sind 35 Berufe, und du legst die Regel fest.
      </p>

      <div className="regel">
        <div className="regel-links">
          <p className="schlagzeile" role="status">
            {n === 0 ? "KI bedroht keinen einzigen Beruf" : `KI bedroht ${n} von ${liste.length} Berufen`}
            <span>{prozent} Prozent, sagt deine Regel</span>
          </p>
          <fieldset>
            <legend>Wann zählt ein Beruf als bedroht?</legend>
            <label>
              <input type="radio" name="regel" checked={regel === "beruf"} onChange={() => setRegel("beruf")} />
              <span>Wenn der ganze Beruf im Schnitt über der Grenze liegt</span>
            </label>
            <label>
              <input type="radio" name="regel" checked={regel === "aufgaben"} onChange={() => setRegel("aufgaben")} />
              <span>Wenn mindestens 70 Prozent seiner Aufgaben darüber liegen</span>
            </label>
          </fieldset>
          <label className="regler">
            <span>
              Ab welcher KI-Eignung? <b className="tnum">{grenze} von 100</b>
            </span>
            <input type="range" min={30} max={80} step={5} value={grenze} onChange={(e) => setGrenze(Number(e.target.value))} />
          </label>
        </div>
        <div>
          <ul className="felder">
            {liste.map((b) => (
              <li key={b.slug}>
                <button
                  type="button"
                  data-zaehlt={b.zaehlt ? "" : undefined}
                  aria-pressed={offen === b.slug}
                  aria-label={`${b.title}, ${b.zaehlt ? "zählt als bedroht" : "zählt nicht"}`}
                  onClick={() => setOffen(offen === b.slug ? null : b.slug)}
                >
                  {b.zaehlt ? "!" : ""}
                </button>
              </li>
            ))}
          </ul>
          <p className="feld-text" aria-live="polite">
            {auswahl ? (
              <>
                <b>{auswahl.title}:</b> im Schnitt {auswahl.schnitt} von 100, und {auswahl.drueber} von {auswahl.alle} Aufgaben liegen über deiner
                Grenze.
              </>
            ) : (
              "Tipp ein Feld an, dann siehst du, welcher Beruf dahintersteckt."
            )}
          </p>
        </div>
      </div>

      <div className="regel-info">
        <p>
          Den Streit gab es wirklich. Frey und Osborne kamen 2013 für die USA auf{" "}
          <a href="https://www.oxfordmartin.ox.ac.uk/publications/the-future-of-employment-how-susceptible-are-jobs-to-computerisation">47 Prozent</a> der Arbeitsplätze mit hohem Risiko. Sie
          bewerteten ganze Berufe. Arntz, Gregory und Zierahn schauten 2016 auf die einzelnen Aufgaben und landeten im Schnitt von 21 Ländern bei{" "}
          <a href="https://www.zew.de/PU78037">9 Prozent</a>.
        </p>
        <p>
          <strong>Redet darüber:</strong> Welche Regel würde eine Zeitung nehmen, welche eine Gewerkschaft, welche eine KI-Firma? Und was fehlt in
          beiden Zahlen?
        </p>
        <p className="hinweis">Die Werte für die 35 Berufe sind Schätzungen für den Unterricht, keine Prognose.</p>
      </div>
    </div>
  );
}
