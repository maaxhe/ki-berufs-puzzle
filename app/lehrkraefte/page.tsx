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
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Für Lehrkräfte | KI-Berufs-Puzzle", "For teachers | AI Jobs Puzzle"),
  description:
    tx("Ablauf für 45 Minuten, Klassenauswertung per QR-Code und druckbare Arbeitsblätter zum KI-Berufs-Puzzle.", "A 45-minute plan, class results by QR code and printable worksheets for the AI Jobs Puzzle."),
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
        {tx("Alle Berufe", "All jobs")}
      </Link>
      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold tracking-[-0.015em] text-ink">
        {tx("Für Lehrkräfte und Workshop-Leitungen", "For teachers and workshop leaders")}
      </h1>

      <div className="prose-text mt-6 max-w-[46rem] space-y-10 text-ink">
        <section className="space-y-3">
          <p>
            {tx("Das Sortieren der 35 Berufe passt ab Klasse 8. Für jede Stufe gibt es auf der Startseite einen eigenen Einstieg: In Klasse 5 und 6 verteilt ihr die Arbeit in einer Schulküche und auf einem Bauernhof, in 7 bis 10 sucht sich jede Person passende Berufe zum Sortieren, und in der Oberstufe baut ihr eine Schlagzeile und seht, wie sehr sie an der Rechenregel hängt.", "Sorting the 35 jobs works from about age 13. The start page has its own way in for each age group: from 10 to 12 you share out the work in a school kitchen and on a farm, from 12 to 16 everyone finds jobs that suit them and sorts those, and from 16 you build a headline and see how much it depends on the way of counting.")}
          </p>
          <p>
            {tx("Niemand meldet sich an, und Namen werden nicht gespeichert. Alles läuft auch auf dem Handy.", "Nobody signs up, and no names are stored. Everything also works on a phone.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Ablauf in 45 Minuten", "A 45-minute plan")}
          </h2>
          <ol className="ml-5 list-decimal space-y-2">
            <li>
              <strong>{tx("Einstieg (5 Min.):", "Warm-up (5 min):")}</strong> {tx("Frage in den Raum: „Welche Aufgabe in einem Beruf, den du kennst, würde eine KI zuerst übernehmen?“ Gib die Berufe an die Gruppen.", "Ask the class: “Which task in a job you know would an AI take over first?” Hand out the jobs to the groups.")}
            </li>
            <li>
              <strong>{tx("Sortieren (15 Min.):", "Sorting (15 min):")}</strong> {tx("Einzeln oder zu zweit am Handy, oder mit dem Arbeitsblatt auf Papier. Die Schüler:innen sortieren die Aufgaben in „Mensch“ und „KI“.", "Alone or in pairs on a phone, or with the worksheet on paper. The students sort the tasks into “human” and “AI”.")}
            </li>
            <li>
              <strong>{tx("Vergleichen (10 Min.):", "Comparing (10 min):")}</strong> {tx("Jede Gruppe sieht das Ergebnis, dazu die Begründungen. Mit dem Klassenmodus seht ihr gemeinsam, wo die Klasse uneins ist.", "Each group sees its result along with the reasons. In class mode you see together where the class disagrees.")}
            </li>
            <li>
              <strong>{tx("Diskutieren (10 Min.):", "Discussing (10 min):")}</strong> {tx("Zu jedem Beruf gibt es Diskussionsfragen auf dem Arbeitsblatt. Besonders ergiebig sind die Aufgaben mit dem Vermerk „Überraschend“ (bei den Berufen).", "The worksheet has discussion questions for every job. The tasks marked “Surprising” are especially worth talking about (in the jobs).")}
            </li>
            <li>
              <strong>{tx("Transfer (5 Min.):", "Transfer (5 min):")}</strong> {tx("Was heißt das für die eigene Berufswahl? Welche Stärken zählen künftig mehr?", "What does this mean for your own choice of career? Which strengths will count more in the future?")}
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Klassenauswertung per QR-Code", "Class results by QR code")}
          </h2>
          <p>
            {tx("Erstelle auf der", "Create a room on the")}{" "}
            <Link href="/klasse" className={linkKlasse}>
              {tx("Klassenauswertung", "class results page")}
            </Link>{" "}
            {tx("einen Raum und zeige den QR-Code. Die Schüler:innen scannen ihn, sortieren und ihr Ergebnis kommt automatisch bei dir an. Gespeichert werden die Zuordnung und eine zufällige Geräte-ID, keine Namen. Die Auswertung im Raum bleibt für dich einsehbar, wenn du den Raum mit einem Lehrkraft-Passwort übernimmst. Du siehst pro Aufgabe, wie viele für „KI“ oder „Mensch“ gestimmt haben und wo die Klasse am meisten auseinanderliegt. Räume verfallen nach 24 Stunden. Die anonyme Gesamtstatistik („Alle bisher“) bleibt bestehen, Details stehen in der", "and show the QR code. The students scan it and sort, and their results reach you automatically. What is stored is the sorting and a random device ID, no names. You can still open the room's results later if you take over the room with a teacher password. For each task you see how many voted for “AI” or “human” and where the class is furthest apart. Rooms expire after 24 hours. The anonymous overall statistics (“Everyone so far”) stay. Details are in the")}{" "}
            <a href="https://coxilab.de/impressum/#puzzle" className={linkKlasse}>{tx("Datenschutzerklärung", "privacy notice")}</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Nachbesprechen mit Handzeichen", "Follow-up with Handzeichen")}
          </h2>
          <p>
            {tx("Das Puzzle fragt, was KI übernehmen", "The puzzle asks what AI")} <em>{tx("kann", "can")}</em>{tx(". Ob sie es auch soll, ist Meinungssache. Dafür gibt es zu jedem Beruf eine Umfrage bei", " take over. Whether it should is a matter of opinion. So for every job there is a poll on")}{" "}
            <a
              href="https://handzeichen.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkKlasse}
            >
              Handzeichen
            </a>
            {tx(", verlinkt unten auf jeder Berufsseite. Die Schüler:innen brauchen kein Konto und antworten ohne Namen. Am Ende fragt Handzeichen zusätzlich nach Alter und Geschlecht. Danach sehen sie, wie alle anderen abgestimmt haben, auch Klassen von anderen Schulen.", ", linked at the bottom of each job page (the polls are in German). The students need no account and answer without names. At the end, Handzeichen also asks for age and gender. Then they see how everyone else voted, including classes from other schools.")}
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>{tx("Fragen:", "Questions:")}</strong> {tx("drei Aufgaben aus dem Puzzle mit „KI, Mensch oder beide?“, eine Schätzung in Prozent, eine Rangfolge, eine Skala („Könntest du dir vorstellen, in diesem Beruf zu arbeiten?“) und eine Karte zur Zukunft des Berufs", "three tasks from the puzzle with “AI, human or both?”, an estimate in percent, a ranking, a scale (“Could you imagine working in this job?”) and a card about the future of the job")}
            </li>
            <li>
              <strong>{tx("Am Beamer:", "On the projector:")}</strong> {tx("Geh die Umfrage nach der Runde selbst bis zum Ende durch. Dort zeigt „Alle Ergebnisse ansehen“ alle Antworten auf einen Blick.", "After the round, go through the poll to the end yourself. There, “Alle Ergebnisse ansehen” shows all answers at a glance.")}
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Worauf ihr achten solltet", "What to look out for")}
          </h2>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              {tx("Die Werte sind didaktische Schätzungen, keine Prognosen. Sie sollen Streit auslösen, nicht das Gespräch beenden. Mehr dazu auf der", "The values are teaching estimates, not forecasts. They are meant to start arguments, not to end the conversation. More on the")}{" "}
              <Link href="/methodik" className={linkKlasse}>
                {tx("Methodik-Seite", "methods page")}
              </Link>
              .
            </li>
            <li>
              {tx("„KI kann das“ heißt nicht „KI macht das“: Kosten, Recht, Verantwortung und Kundenwunsch entscheiden mit.", "“AI can do it” doesn't mean “AI does it”: costs, law, responsibility and what customers want all play a part.")}
            </li>
            <li>
              {tx("Bei Berufen mit dem Vermerk „Überraschend“ lohnt es sich, die Faustregel „Verwaltung = KI, Beziehung = Mensch“ gemeinsam zu hinterfragen.", "For jobs marked “Surprising”, it's worth questioning the rule of thumb “administration = AI, relationships = human” together.")}
            </li>
          </ul>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="border-b-2 border-ink pb-2 font-display text-[1.4rem] font-semibold text-ink">
          {tx("Materialien pro Beruf", "Materials for each job")}
        </h2>
        <p className="prose-text mt-3 max-w-[46rem] text-ink">
          {tx("Zu jedem Beruf gibt es das Puzzle, ein druckbares Arbeitsblatt und eine Lösungs-Version mit Begründungen und allen Diskussionsfragen.", "For every job there is the puzzle, a printable worksheet and a version with answers, reasons and all discussion questions.")}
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
                          {tx("Arbeitsblatt", "Worksheet")}
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${b.slug}/loesung`}
                          className={linkKlasse}
                        >
                          {tx("Lösung", "Answers")}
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
          {tx("Materialien pro Studiengang", "Materials for each degree")}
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
                          {tx("Arbeitsblatt", "Worksheet")}
                        </Link>
                        {" · "}
                        <Link
                          href={`/arbeitsblatt/${s.slug}/loesung`}
                          className={linkKlasse}
                        >
                          {tx("Lösung", "Answers")}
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
