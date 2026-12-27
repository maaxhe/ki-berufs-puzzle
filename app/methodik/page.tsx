import type { Metadata } from "next";
import Link from "next/link";
import { STANDARD_QUELLEN } from "@/types";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Methodik | KI-Berufs-Puzzle", "Methods | AI Jobs Puzzle"),
  description:
    tx("Woher die KI-Werte im KI-Berufs-Puzzle kommen, wie sie zu lesen sind und was sie nicht bedeuten.", "Where the AI values in the AI Jobs Puzzle come from, how to read them and what they don't mean."),
};

const {
  freyOsborne,
  jobFuturomat,
  iabKurzbericht,
  ilo,
  wef,
  iabBetriebe,
  eloundou,
  clioLegal,
} = STANDARD_QUELLEN;

export default function MethodikPage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Alle Berufe", "All jobs")}
      </Link>

      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold tracking-[-0.015em] text-ink">
        {tx("Woher die Zahlen kommen", "Where the numbers come from")}
      </h1>

      <div className="prose-text mt-6 space-y-10 text-ink">
        <section className="space-y-3">
          <p>
            {tx("Jede Aufgabe in diesem Tool hat einen Wert zwischen 0 und 100. Er sagt: So stark könnte KI diese Aufgabe heute übernehmen oder unterstützen. 0 heißt nicht „KI kann gar nichts“, sondern: Präsenz, Beziehung, Urteil oder Verantwortung stehen im Mittelpunkt. 100 heißt nicht „der Beruf verschwindet“, sondern: Ein großer Teil der Aufgabe lässt sich unter guten Bedingungen digital erledigen.", "Every task in this tool has a value between 0 and 100. It says how far AI could take over or support this task today. 0 doesn't mean “AI can't do anything”. It means that presence, relationships, judgment or responsibility are at the center. 100 doesn't mean “the job disappears”. It means that a large part of the task can be done digitally under good conditions.")}
          </p>
          <p>
            {tx("Diese Einzelwerte sind meine Einschätzung, keine Messwerte und keine Prognose. Sie sollen im Workshop ein Gespräch anstoßen.", "These individual values are my own estimate. They aren't measurements or a forecast. They are meant to start a conversation in the workshop.")}
          </p>
          <p>
            {tx("Angezeigt wird die Zahl selbst bewusst nirgends. Niemand kann seriös zwischen „58 %“ und „62 %“ unterscheiden. Das wäre eine Präzision, die es nicht gibt. Statt einer Zahl siehst du deshalb ein Label wie „Eindeutig bei der KI“ oder „Echter Grenzfall“. Der Zahlenwert steckt nur noch intern dahinter, um Aufgaben zu sortieren und die 50-Punkte-Schwelle zwischen „Mensch“ und „KI“ zu ziehen.", "The number itself is deliberately never shown. Nobody can seriously tell “58%” from “62%”. That would be a precision that doesn't exist. So instead of a number you see a label such as “Clearly AI” or “A real borderline case”. The number only works in the background, to sort tasks and to draw the 50-point line between “human” and “AI”.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Die zwei Anker", "The two anchors")}
          </h2>
          <p>
            {tx("Damit die Werte nicht aus der Luft gegriffen sind, habe ich sie an zwei ernsthaften Quellen orientiert.", "So that the values aren't plucked out of thin air, I based them on two serious sources.")}
          </p>
          <p>
            <strong>Frey & Osborne (2013)</strong> {tx("aus Oxford haben für über 700 Berufe geschätzt, wie wahrscheinlich es ist, dass Computer den", "from Oxford estimated for more than 700 occupations how likely it is that computers will take over the")}{" "}
            <em>{tx("ganzen Beruf", "whole occupation")}</em>{tx(" übernehmen. Die Studie ist berühmt und wird viel kritisiert. Die Zahlen sind eher eine Obergrenze als eine Vorhersage.", ". The study is famous and much criticized. The numbers are an upper limit more than a prediction.")}
          </p>
          <p>
            {tx("Der", "The")} <strong>IAB Job-Futuromat</strong> {tx("misst etwas anderes: den", "by the German Institute for Employment Research measures something else: the")}{" "}
            <em>{tx("Anteil der Tätigkeiten", "share of tasks")}</em> {tx("eines deutschen Berufs, die sich technisch ersetzen ließen, zuletzt für 2022. Das passt besser auf deutsche Ausbildungsberufe.", "in a German occupation that could technically be replaced, most recently for 2022. That fits German training occupations better.")}
          </p>
          <p>
            {tx("Diese beiden Werte messen also nicht dasselbe und lassen sich nicht sauber verrechnen. Ich habe sie als Orientierungsrahmen genommen und daraus für jeden Beruf einen", "So these two values don't measure the same thing and can't be combined cleanly. I used them as a frame of reference and derived a")} <strong>{tx("didaktischen Richtwert", "teaching guide value")}</strong>{" "}
            {tx("abgeleitet. Ein begründetes Urteil, keine statistische Kombination. Den jeweiligen Vergleichswert der Studie findest du im Ergebnis unter „Datengrundlage“.", "for each job. It's a reasoned judgment, not a statistical combination. You'll find the study's value for comparison in the result under “Data behind this”.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Warum IT und Kreativberufe höher stehen, als die Studien sagen", "Why IT and creative jobs are higher than the studies say")}
          </h2>
          <p>
            {tx("Frey & Osborne haben 2013 gerechnet, lange vor ChatGPT. Softwareentwicklung stand bei ihnen bei 4 Prozent, Grafikdesign bei 8 Prozent. Das kann man heute nicht mehr ernst nehmen. Generative KI schreibt inzwischen große Teile des Alltagscodes und liefert Bildentwürfe im Sekundentakt. Für diese Berufe habe ich die Werte deshalb bewusst nach oben gezogen und im Ausblick erklärt, warum. Umgekehrt beim Berufskraftfahrer: Da war die alte Schätzung sehr hoch. Inzwischen fahren in Texas erste Lkw auf Fernstrecken ohne Fahrer:in, in Deutschland gibt es bisher nur eine Pilotstrecke von wenigen hundert Metern. Der Weg vom Pilotprojekt in den Alltag dauert länger, als viele erwartet haben.", "Frey & Osborne did their calculations in 2013, long before ChatGPT. They put software development at 4 percent and graphic design at 8 percent. You can't take that seriously today. Generative AI now writes large parts of everyday code and delivers image drafts by the second. So for these jobs I deliberately raised the values and explained why in the outlook. It's the other way around for truck drivers: the old estimate was very high. By now the first long-distance trucks are driving in Texas with no driver on board, while Germany so far only has a pilot route of a few hundred meters. The way from pilot project to everyday life takes longer than many expected.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Warum meine Werte oft von den Studien abweichen", "Why my values often differ from the studies")}
          </h2>
          <p>
            {tx("Frey & Osborne bewerten", "Frey & Osborne rate")} <em>{tx("ganze Berufe", "whole occupations")}</em> {tx("und sehen bei Kassierer:innen, Köch:innen oder Bürokräften Werte über 95 Prozent. Ich bewerte dagegen", "and see values above 95 percent for cashiers, cooks or office workers. I rate")} <em>{tx("einzelne Aufgaben", "individual tasks")}</em> {tx("und mittle sie. Weil fast jeder Beruf auch Anteile mit Beziehung, Handarbeit oder Verantwortung hat, landen die Durchschnitte oft deutlich darunter: Koch/Köchin liegt bei mir im mittleren Bereich, obwohl „Cooks, Restaurant“ bei Frey & Osborne 96 Prozent hat. Bei Landwirt:innen unterscheiden Frey & Osborne sogar zwischen den Betriebsleitungen (4,7 Prozent) und den Hilfskräften (87 Prozent). Mein Wert liegt dazwischen.", "and take the average. Because almost every job also has parts with relationships, manual work or responsibility, the averages often end up clearly lower: for me, cooks are in the middle, although “Cooks, Restaurant” has 96 percent in Frey & Osborne. For farmers, Frey & Osborne even distinguish between managers (4.7 percent) and farmworkers (87 percent). My value is in between.")}
          </p>
          <p>
            {tx("Die Werte aus dem IAB-Kurzbericht sind", "The values from the IAB report are")} <em>{tx("Berufssegmente", "segments of occupations")}</em>{tx(", keine einzelnen Berufe: Ich habe jeden Beruf dem Segment zugeordnet, in dem seine Berufshauptgruppe nach der Systematik der Bundesagentur für Arbeit liegt. Im Einzelfall kann ein Beruf trotzdem eher zu einem Nachbarsegment passen. Die Prozentzahlen selbst stammen aus dem Bericht (Stand 2022).", ", not individual jobs: I assigned each job to the segment its main group belongs to in the classification of the German employment agency. In individual cases, a job may still fit a neighboring segment better. The percentages themselves come from the report (as of 2022).")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("„Überraschend“, Studium und Beruf, „Dürfen“", "“Surprising”, degree and job, “being allowed”")}
          </h2>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              {tx("Aufgaben mit dem Vermerk", "Tasks marked")} <strong>{tx("Überraschend", "Surprising")}</strong> {tx("führen die Faustregel „Verwaltung = KI, Beziehung = Mensch“ in die Irre. Ein Chatbot kann freundlich auf eine wütende Mail antworten, ein Sonderfall im Papierkram scheitert dagegen oft an der Maschine.", "lead the rule of thumb “administration = AI, relationships = human” astray. A chatbot can write a friendly answer to an angry email, while a special case in the paperwork often defeats the machine.")}
            </li>
            <li>
              {tx("Bei Studiengängen steht an jeder Aufgabe, ob sie im", "For degrees, each task says whether it comes up during your")}{" "}
              <strong>{tx("Studium", "studies")}</strong> {tx("anfällt oder erst im", "or only in the")}{" "}
              <strong>{tx("Beruf danach", "job afterward")}</strong>{tx(". Beides verändert sich durch KI unterschiedlich schnell.", ". AI changes the two at different speeds.")}
            </li>
            <li>
              {tx("Aufgaben mit „… verantworten“ mischen zwei Dinge: was KI", "Tasks that are about being responsible for something mix two things: what AI")}{" "}
              <em>{tx("könnte", "could")}</em> {tx("und was sie", "do and what it")} <em>{tx("dürfte", "would be allowed")}</em>{tx(". Das ist dort bewusst so und in der Begründung ausdrücklich benannt. Hier steckt das „Dürfen“ im Wert.", " to do. That's deliberate there, and the explanation says so. This is where “being allowed” is part of the value.")}
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Technisch möglich heißt nicht: im Betrieb angekommen", "Technically possible doesn't mean it has arrived at work")}
          </h2>
          <p>{tx("„KI kann diese Aufgabe“ kann drei ganz verschiedene Dinge heißen:", "“AI can do this task” can mean three very different things:")}</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>{tx("Ein System kann die Aufgabe grundsätzlich ausführen.", "A system can do the task in principle.")}</li>
            <li>{tx("Es funktioniert zuverlässig in echten Situationen.", "It works reliably in real situations.")}</li>
            <li>
              {tx("Es wird in Betrieben schon eingesetzt und ist rechtlich erlaubt.", "Companies already use it, and it's legal.")}
            </li>
          </ul>
          <p>
            {tx("Ein Sprachmodell kann einen Pflegebericht formulieren. Das heißt noch nicht, dass er klinisch korrekt ist, dass sensible Daten so verarbeitet werden dürfen oder dass die Fachkraft überflüssig wird.", "A language model can write a nursing report. That doesn't yet mean that it's clinically correct, that sensitive data may be processed this way or that the nurse becomes redundant.")}
          </p>
          <p>
            {tx("In der Praxis nutzt in Deutschland derzeit etwa jeder vierte Betrieb generative KI. Stark steigend, aber sehr ungleich verteilt. Manche Branchen bauen ihre Abläufe schon um, andere probieren gerade erst.", "In practice, about one in four companies in Germany currently uses generative AI. The share is rising fast but very unevenly. Some industries are already rebuilding how they work, others are only starting to try things out.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Können heißt nicht Machen", "Being able to doesn't mean doing it")}
          </h2>
          <p>
            {tx("Das ist der wichtigste Punkt. Dass eine Aufgabe automatisierbar ist, entscheidet nicht, ob sie auch automatisiert wird. Dazwischen stehen: Kosten: Ein Mensch ist oft billiger oder flexibler. Recht: Manche Entscheidungen darf keine Software treffen. Verantwortung: Wenn etwas schiefgeht, muss jemand geradestehen. Und schlicht der Wunsch der Kundschaft, mit einem Menschen zu tun zu haben.", "This is the most important point. Whether a task can be automated doesn't decide whether it will be. In between are costs: a person is often cheaper or more flexible. The law: software isn't allowed to make some decisions. Responsibility: when something goes wrong, somebody has to answer for it. And simply customers' wish to deal with a person.")}
          </p>
          <p>
            {tx("Ein hoher Wert bedeutet also nicht „dieser Beruf verschwindet“. Er bedeutet: Die Arbeit verschiebt sich, weg von dem, was die KI übernimmt, hin zu dem, was sie nicht kann. Neue Aufgaben kommen dazu, andere fallen weg.", "So a high value doesn't mean “this job is disappearing”. It means the work is shifting, away from what AI takes over and toward what it can't do. New tasks are added, others fall away.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Wie dieses Tool entstanden ist", "How this tool was made")}
          </h2>
          <p>
            {tx("Dieses Tool wurde mit Unterstützung generativer KI entwickelt, bei Code, Textentwürfen, Struktur und einzelnen Formulierungen. Die Auswahl der Berufe und Aufgaben, die didaktische Gestaltung, die Quellenprüfung, die Einordnung und die Verantwortung für die Veröffentlichung liegen bei mir.", "This tool was developed with the support of generative AI, for code, text drafts, structure and individual wordings. Choosing the jobs and tasks, the teaching design, checking the sources, putting things in context and the responsibility for publishing are mine.")}
          </p>
          <p>
            {tx("Genau darum geht es im Workshop: KI kann Vorschläge machen. Menschen müssen Ziele setzen, Ergebnisse prüfen, den Kontext verstehen und geradestehen.", "That is exactly what the workshop is about: AI can make suggestions. People have to set goals, check results, understand the context and answer for it.")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Was dieses Tool nicht ist", "What this tool is not")}
          </h2>
          <p>
            {tx("Es ist keine Berufsberatung und keine Vorhersage deiner Zukunft. Die Werte sind grob, sie altern, und sie stehen hier vor allem, damit man im Workshop darüber streiten kann. Stand der Zahlen: 2025/2026.", "It isn't career counseling and it doesn't predict your future. The values are rough, they age, and they are here mainly so people can argue about them in a workshop. Numbers as of 2025/2026.")}
          </p>
          <p>
            {tx("Zur Einordnung der Studiengänge: Das IAB zählt zu den Expertenberufen meist solche mit mindestens vierjährigem Studium. Bachelor-Berufe fallen dort eher unter die Spezialistenberufe, für die der Durchschnittswert höher liegt. Die Orientierungswerte für Studiengänge sind deshalb eher vorsichtig niedrig angesetzt. Die Quellenwerte unter den Berufen (Frey & Osborne: Computerisierung ganzer Berufe in den USA 2013, IAB: technisch mögliche Teilaufgaben in Deutschland) sind nicht direkt mit dem Aufgabenwert vergleichbar. Abweichungen sind möglich und gewollt.", "A note on degrees: the IAB mostly counts jobs that need at least four years of study as expert occupations. Jobs after a bachelor's degree tend to fall under specialist occupations, which have a higher average. The guide values for degrees are therefore deliberately cautious and low. The source values under the jobs (Frey & Osborne: computerization of whole occupations in the US in 2013, IAB: technically possible partial tasks in Germany) can't be compared directly with the task value. Differences are possible and intended.")}
          </p>
          <p>
            {tx("Was mir beim Kalibrieren all dieser Aufgaben inhaltlich aufgefallen ist, z. B. dass ein Studium nicht automatisch sicherer vor KI ist als eine Ausbildung. Das steht auf der", "What I noticed while setting all these values, for example that a degree isn't automatically safer from AI than vocational training, is described on the")}{" "}
            <Link
              href="/erkenntnisse"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Erkenntnisse-Seite", "insights page")}
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2 border-t-2 border-rule pt-6">
          <h2 className="font-display text-sm font-semibold text-ink">{tx("Quellen", "Sources")}</h2>
          <ol className="mt-1 list-inside list-decimal space-y-1.5 text-[0.95rem] leading-relaxed">
            {[
              freyOsborne,
              jobFuturomat,
              iabKurzbericht,
              ilo,
              iabBetriebe,
              wef,
              eloundou,
              clioLegal,
            ].map(
              (q) => (
                <li key={q.url}>
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
                  >
                    {q.label}
                  </a>
                </li>
              ),
            )}
          </ol>
        </section>

        <section data-lehrkraft="" className="space-y-2 border-t-2 border-rule pt-6">
          <h2 className="font-display text-sm font-semibold text-ink">
            {tx("Für Lehrkräfte", "For teachers")}
          </h2>
          <p className="text-[0.95rem] leading-relaxed">
            {tx("Wer dieses Tool im Unterricht einsetzen will, findet auf der", "If you want to use this tool in class, you'll find a 45-minute plan, worksheets and the class results on the")}{" "}
            <Link
              href="/lehrkraefte"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              {tx("Lehrkräfte-Seite", "page for teachers")}
            </Link>{" "}
            {tx("einen Ablauf für 45 Minuten, Arbeitsblätter und die Klassenauswertung. Hintergrund und praktische Tipps gibt es in zwei Artikeln von mir:", ". I give background and practical tips in two articles (in German):")}{" "}
            <a
              lang="de"
              href="https://maximilianherrmann.com/blog/drei-bildungsauftraege-fuer-ki-im-unterricht.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              Drei Bildungsaufträge für KI im Unterricht
            </a>{" "}
            {tx("und", "and")}{" "}
            <a
              lang="de"
              href="https://maximilianherrmann.com/blog/welches-tool-fuer-ki-bildung-an-schulen-perfekt-geeignet-ist-und-wie-man-es-richtig-einsetzt.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/30 underline-offset-2 hover:text-akzent hover:decoration-akzent"
            >
              Welches Tool für KI-Bildung an Schulen perfekt geeignet ist
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
