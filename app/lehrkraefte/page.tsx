import type { Metadata } from "next";
import Link from "next/link";
import { berufe } from "@/data/berufe";
import { studiengaenge } from "@/data/studiengaenge";
import {
  KATEGORIE_LABELS,
  KATEGORIE_REIHENFOLGE,
  STUDIENGANG_KATEGORIE_LABELS,
  STUDIENGANG_KATEGORIE_REIHENFOLGE,
} from "@/types";

export const metadata: Metadata = {
  title: "Für Lehrkräfte | KI-Berufs-Puzzle",
  description:
    "Ablauf für 45 Minuten, Klassenauswertung per QR-Code und druckbare Arbeitsblätter zum KI-Berufs-Puzzle.",
};

const linkKlasse =
  "underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent";

export default function LehrkraeftePage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        Alle Berufe
      </Link>
      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold tracking-[-0.015em] text-ink">
        Für Lehrkräfte und Workshop-Leitungen
      </h1>

      <div className="prose-text mt-6 max-w-[46rem] space-y-10 text-ink">
        <section className="space-y-3">
          <p>
            Das Sortieren der 35 Berufe passt ab Klasse 8. Für jede Stufe gibt es
            auf der Startseite einen eigenen Einstieg: In Klasse 5 und 6 verteilt
            ihr die Arbeit in einer Schulküche und auf einem Bauernhof, in 7 bis
            10 sucht sich jede Person passende Berufe zum Sortieren, und in der
            Oberstufe baut ihr eine Schlagzeile und seht, wie sehr sie an der
            Rechenregel hängt.
          </p>
          <p>
            Niemand meldet sich an, und Namen werden nicht gespeichert. Alles
            läuft auch auf dem Handy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            Ablauf in 45 Minuten
          </h2>
          <ol className="ml-5 list-decimal space-y-2">
            <li>
              <strong>Einstieg (5 Min.):</strong> Frage in den Raum: „Welche
              Aufgabe in einem Beruf, den du kennst, würde eine KI zuerst
              übernehmen?“ Gib die Berufe an die Gruppen.
            </li>
            <li>
              <strong>Sortieren (15 Min.):</strong> Einzeln oder zu zweit am
              Handy, oder mit dem Arbeitsblatt auf Papier. Die Schüler:innen
              sortieren die Aufgaben in „Mensch“ und „KI“.
            </li>
            <li>
              <strong>Vergleichen (10 Min.):</strong> Jede Gruppe sieht das
              Ergebnis, dazu die Begründungen. Mit dem Klassenmodus seht ihr
              gemeinsam, wo die Klasse uneins ist.
            </li>
            <li>
              <strong>Diskutieren (10 Min.):</strong> Zu jedem Beruf gibt es
              Diskussionsfragen auf dem Arbeitsblatt. Besonders ergiebig sind
              die Aufgaben mit dem Vermerk „Überraschend“ (bei den Berufen).
            </li>
            <li>
              <strong>Transfer (5 Min.):</strong> Was heißt das für die eigene
              Berufswahl? Welche Stärken zählen künftig mehr?
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            Klassenauswertung per QR-Code
          </h2>
          <p>
            Erstelle auf der{" "}
            <Link href="/klasse" className={linkKlasse}>
              Klassenauswertung
            </Link>{" "}
            einen Raum und zeige den QR-Code. Die Schüler:innen scannen ihn,
            sortieren und ihr Ergebnis kommt automatisch bei dir an. Gespeichert
            werden die Zuordnung und eine zufällige Geräte-ID, keine Namen. Die
            Auswertung im Raum bleibt für dich einsehbar, wenn du den Raum mit
            einem Lehrkraft-Passwort übernimmst. Du siehst pro Aufgabe,
            wie viele für „KI“ oder „Mensch“ gestimmt haben und wo die Klasse
            am meisten auseinanderliegt. Räume verfallen nach 24 Stunden. Die anonyme Gesamtstatistik („Alle bisher“)
            bleibt bestehen, Details stehen in der{" "}
            <a href="https://coxilab.de/impressum/#puzzle" className={linkKlasse}>Datenschutzerklärung</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            Nachbesprechen mit Handzeichen
          </h2>
          <p>
            Das Puzzle fragt, was KI übernehmen <em>kann</em>. Ob sie es auch
            soll, ist Meinungssache. Dafür gibt es zu jedem Beruf eine Umfrage
            bei{" "}
            <a
              href="https://handzeichen.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkKlasse}
            >
              Handzeichen
            </a>
            , verlinkt unten auf jeder Berufsseite. Die Schüler:innen brauchen
            kein Konto und antworten ohne Namen. Am Ende fragt Handzeichen zusätzlich
            nach Alter und Geschlecht. Danach sehen sie, wie alle anderen
            abgestimmt haben, auch Klassen von anderen Schulen.
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>Fragen:</strong> drei Aufgaben aus dem Puzzle mit „KI,
              Mensch oder beide?“, eine Schätzung in Prozent, eine Rangfolge,
              eine Skala („Könntest du dir vorstellen, in diesem Beruf zu
              arbeiten?“) und eine Karte zur Zukunft des Berufs
            </li>
            <li>
              <strong>Am Beamer:</strong> Geh die Umfrage nach der Runde selbst
              bis zum Ende durch. Dort zeigt „Alle Ergebnisse ansehen“ alle
              Antworten auf einen Blick.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            Worauf ihr achten solltet
          </h2>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              Die Werte sind didaktische Schätzungen, keine Prognosen. Sie
              sollen Streit auslösen, nicht das Gespräch beenden. Mehr dazu auf der{" "}
              <Link href="/methodik" className={linkKlasse}>
                Methodik-Seite
              </Link>
              .
            </li>
            <li>
              „KI kann das“ heißt nicht „KI macht das“: Kosten, Recht,
              Verantwortung und Kundenwunsch entscheiden mit.
            </li>
            <li>
              Bei Berufen mit dem Vermerk „Überraschend“ lohnt es sich, die
              Faustregel „Verwaltung = KI, Beziehung = Mensch“ gemeinsam zu
              hinterfragen.
            </li>
          </ul>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="border-b-2 border-ink pb-2 font-display text-[1.4rem] font-semibold text-ink">
          Materialien pro Beruf
        </h2>
        <p className="prose-text mt-3 max-w-[46rem] text-ink">
          Zu jedem Beruf gibt es das Puzzle, ein druckbares Arbeitsblatt und
          eine Lösungs-Version mit Begründungen und allen Diskussionsfragen.
        </p>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {KATEGORIE_REIHENFOLGE.map((kat) => {
            const liste = berufe.filter((b) => b.kategorie === kat);
            if (liste.length === 0) return null;
            return (
              <div key={kat}>
                <h3 className="font-display text-sm font-semibold text-ink">
                  {KATEGORIE_LABELS[kat]}
                </h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {liste.map((b) => (
                    <li key={b.slug} className="leading-snug">
                      <span className="text-ink">{b.title}</span>
                      <br />
                      <span className="text-ink-2">
                        <Link href={`/puzzle/${b.slug}`} className={linkKlasse}>
                          Puzzle
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${b.slug}`}
                          className={linkKlasse}
                        >
                          Arbeitsblatt
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${b.slug}/loesung`}
                          className={linkKlasse}
                        >
                          Lösung
                        </Link>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="border-b-2 border-ink pb-2 font-display text-[1.4rem] font-semibold text-ink">
          Materialien pro Studiengang
        </h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {STUDIENGANG_KATEGORIE_REIHENFOLGE.map((kat) => {
            const liste = studiengaenge.filter((s) => s.kategorie === kat);
            if (liste.length === 0) return null;
            return (
              <div key={kat}>
                <h3 className="font-display text-sm font-semibold text-ink">
                  {STUDIENGANG_KATEGORIE_LABELS[kat]}
                </h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {liste.map((s) => (
                    <li key={s.slug} className="leading-snug">
                      <span className="text-ink">{s.title}</span>
                      <br />
                      <span className="text-ink-2">
                        <Link href={`/studium/${s.slug}`} className={linkKlasse}>
                          Puzzle
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${s.slug}`}
                          className={linkKlasse}
                        >
                          Arbeitsblatt
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${s.slug}/loesung`}
                          className={linkKlasse}
                        >
                          Lösung
                        </Link>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
