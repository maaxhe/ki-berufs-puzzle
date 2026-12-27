"use client";

import { useMemo, useState } from "react";
import { berufe } from "@/data/berufe";
import { kiRisikoGesamt } from "@/lib/scoring";

type Regel = "beruf" | "aufgaben";
/** Wie viele Aufgaben über der Grenze liegen müssen, damit ein Beruf bei der zweiten Regel zählt. */
const ANTEIL = 0.7;

const BEISPIEL = berufe.find((b) => b.slug === "koch")!;

/** Erster Schritt: ein Beruf, seine Aufgaben und ihre Werte. Danach ist klar, was „von 100“ und „im Schnitt“ heißt. */
function EinBeruf() {
  const [tipp, setTipp] = useState(50);
  const [gezeigt, setGezeigt] = useState(false);
  const [offen, setOffen] = useState(BEISPIEL.tasks[0].id);
  const schnitt = kiRisikoGesamt(BEISPIEL.tasks);
  const abstand = Math.abs(tipp - schnitt);

  return (
    <section className="ein-beruf" aria-labelledby="ein-beruf">
      <div>
        <h3 id="ein-beruf">Zuerst ein einziger Beruf</h3>
        <p>
          Ein Koch oder eine Köchin macht an einem Tag ganz verschiedene Dinge. Für jede Aufgabe haben wir geschätzt, wie gut eine KI sie heute
          übernehmen kann: 0 heißt gar nicht, 100 heißt komplett. Diese Zahl nennen wir KI-Eignung.
        </p>
        <label className="regler">
          <span>
            Was glaubst du, wo liegt der ganze Beruf? <b className="tnum">{tipp} von 100</b>
          </span>
          <input type="range" min={0} max={100} step={5} value={tipp} disabled={gezeigt} onChange={(e) => setTipp(Number(e.target.value))} />
        </label>
        {gezeigt ? (
          <p role="status">
            <b>Im Schnitt sind es {schnitt}.</b> {abstand <= 7 ? "Du lagst ziemlich genau richtig." : `Du hast ${tipp} getippt.`} Die Zahl
            verrät aber wenig: Das Bestellen könnte eine KI fast allein, das Kochen kaum. Tipp eine Aufgabe an, dann steht da, warum.
          </p>
        ) : (
          <button type="button" className="aufdecken" onClick={() => setGezeigt(true)}>
            Werte aufdecken
          </button>
        )}
      </div>
      <ul>
        {BEISPIEL.tasks.map((t) => (
          <li key={t.id}>
            <button type="button" disabled={!gezeigt} aria-expanded={gezeigt && offen === t.id} onClick={() => setOffen(t.id)}>
              <span>{t.title}</span>
              <b className="tnum">{gezeigt ? t.kiEignung : "?"}</b>
              <i aria-hidden="true">
                <u style={{ width: gezeigt ? `${t.kiEignung}%` : 0 }} />
              </i>
            </button>
            {gezeigt && offen === t.id ? <p>{t.warum}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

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
        „KI bedroht jeden zweiten Beruf“: Solche Zahlen hängen daran, wie man zählt. Schau dir erst einen Beruf an, dann legst du die Regel für alle fest.
      </p>

      <EinBeruf />

      <h3 className="alle-berufe">Und jetzt alle 35</h3>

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
