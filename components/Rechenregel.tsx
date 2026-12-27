"use client";

import { useMemo, useState } from "react";
import { berufe } from "@/data/berufe";
import { kiRisikoGesamt } from "@/lib/scoring";
import { tx } from "@/lib/sprache";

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
        <h3 id="ein-beruf">{tx("Zuerst ein einziger Beruf", "First, a single job")}</h3>
        <p>
          {tx("Ein Koch oder eine Köchin macht an einem Tag ganz verschiedene Dinge. Für jede Aufgabe haben wir geschätzt, wie gut eine KI sie heute übernehmen kann: 0 heißt gar nicht, 100 heißt komplett. Diese Zahl nennen wir KI-Eignung.", "A cook does very different things in one day. For every task we estimated how well an AI can take it over today: 0 means not at all, 100 means completely. We call this number the AI score.")}
        </p>
        <label className="regler">
          <span>
            {tx("Was glaubst du, wo liegt der ganze Beruf?", "What do you think, where is the whole job?")} <b className="tnum">{tipp} {tx("von 100", "out of 100")}</b>
          </span>
          <input type="range" min={0} max={100} step={5} value={tipp} disabled={gezeigt} onChange={(e) => setTipp(Number(e.target.value))} />
        </label>
        {gezeigt ? (
          <p role="status">
            <b>{tx("Im Schnitt sind es", "The average is")} {schnitt}.</b> {abstand <= 7 ? tx("Du lagst ziemlich genau richtig.", "You were just about right.") : tx(`Du hast ${tipp} getippt.`, `You guessed ${tipp}.`)} {tx("Die Zahl verrät aber wenig: Das Bestellen könnte eine KI fast allein, das Kochen kaum. Tipp eine Aufgabe an, dann steht da, warum.", "But the number tells you little: an AI could almost do the ordering alone, but hardly the cooking. Tap a task to see why.")}
          </p>
        ) : (
          <button type="button" className="aufdecken" onClick={() => setGezeigt(true)}>
            {tx("Werte aufdecken", "Reveal the values")}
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
      <h2 className="stufen-titel">{tx("Mach deine eigene Schlagzeile", "Make your own headline")}</h2>
      <p className="prose-text mt-3 text-ink">
        {tx("„KI bedroht jeden zweiten Beruf“: Solche Zahlen hängen daran, wie man zählt. Schau dir erst einen Beruf an, dann legst du die Regel für alle fest.", "“AI threatens every second job”: numbers like this depend on how you count. First look at a single job, then set the rule for all of them.")}
      </p>

      <EinBeruf />

      <h3 className="alle-berufe">{tx("Und jetzt alle 35", "And now all 35")}</h3>

      <div className="regel">
        <div className="regel-links">
          <p className="schlagzeile" role="status">
            {n === 0 ? tx("KI bedroht keinen einzigen Beruf", "AI doesn't threaten a single job") : tx(`KI bedroht ${n} von ${liste.length} Berufen`, `AI threatens ${n} of ${liste.length} jobs`)}
            <span>{prozent} {tx("Prozent, sagt deine Regel", "percent, says your rule")}</span>
          </p>
          <fieldset>
            <legend>{tx("Wann zählt ein Beruf als bedroht?", "When does a job count as threatened?")}</legend>
            <label>
              <input type="radio" name="regel" checked={regel === "beruf"} onChange={() => setRegel("beruf")} />
              <span>{tx("Wenn der ganze Beruf im Schnitt über der Grenze liegt", "When the whole job is above the limit on average")}</span>
            </label>
            <label>
              <input type="radio" name="regel" checked={regel === "aufgaben"} onChange={() => setRegel("aufgaben")} />
              <span>{tx("Wenn mindestens 70 Prozent seiner Aufgaben darüber liegen", "When at least 70 percent of its tasks are above it")}</span>
            </label>
          </fieldset>
          <label className="regler">
            <span>
              {tx("Ab welcher KI-Eignung?", "From which AI score?")} <b className="tnum">{grenze} {tx("von 100", "out of 100")}</b>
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
                  aria-label={`${b.title}, ${b.zaehlt ? tx("zählt als bedroht", "counts as threatened") : tx("zählt nicht", "doesn't count")}`}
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
                <b>{auswahl.title}:</b> {tx("im Schnitt", "on average")} {auswahl.schnitt} {tx("von 100, und", "out of 100, and")} {auswahl.drueber} {tx("von", "of")} {auswahl.alle} {tx("Aufgaben liegen über deiner Grenze.", "tasks are above your limit.")}
              </>
            ) : (
              tx("Tipp ein Feld an, dann siehst du, welcher Beruf dahintersteckt.", "Tap a square to see which job is behind it.")
            )}
          </p>
        </div>
      </div>

      <div className="regel-info">
        <p>
          {tx("Den Streit gab es wirklich. Frey und Osborne kamen 2013 für die USA auf", "This argument really happened. For the US in 2013, Frey and Osborne arrived at")}{" "}
          <a href="https://www.oxfordmartin.ox.ac.uk/publications/the-future-of-employment-how-susceptible-are-jobs-to-computerisation">{tx("47 Prozent", "47 percent")}</a> {tx("der Arbeitsplätze mit hohem Risiko. Sie bewerteten ganze Berufe. Arntz, Gregory und Zierahn schauten 2016 auf die einzelnen Aufgaben und landeten im Schnitt von 21 Ländern bei", "of jobs at high risk. They rated whole occupations. In 2016, Arntz, Gregory and Zierahn looked at the individual tasks and, on average across 21 countries, arrived at")}{" "}
          <a href="https://www.zew.de/PU78037">{tx("9 Prozent", "9 percent")}</a>.
        </p>
        <p>
          <strong>{tx("Redet darüber:", "Talk about it:")}</strong> {tx("Welche Regel würde eine Zeitung nehmen, welche eine Gewerkschaft, welche eine KI-Firma? Und was fehlt in beiden Zahlen?", "Which rule would a newspaper use, which one a union, which one an AI company? And what is missing from both numbers?")}
        </p>
        <p className="hinweis">{tx("Die Werte für die 35 Berufe sind Schätzungen für den Unterricht, keine Prognose.", "The values for the 35 jobs are estimates for the classroom, not a forecast.")}</p>
      </div>
    </div>
  );
}
