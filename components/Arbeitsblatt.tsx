import Link from "next/link";
import type { PuzzleEinheit } from "@/types";
import { CATEGORY_LABELS } from "@/types";
import { istGrenzfall, konfidenzLabel, modellZuordnung } from "@/lib/scoring";
import { diskussionsfragen } from "@/lib/diskussion";
import { SITE_URL } from "@/lib/site";
import PrintButton from "./PrintButton";
import { tx } from "@/lib/sprache";

/**
 * Druckbares Arbeitsblatt zum Sortieren ohne Bildschirm. Die Lösungs-Variante
 * (für Lehrkräfte) zeigt zusätzlich Modell-Einschätzung und Begründung.
 */
export default function Arbeitsblatt({
  einheit,
  pfad,
  loesung = false,
}: {
  einheit: PuzzleEinheit;
  pfad: string;
  loesung?: boolean;
}) {
  const fragen = diskussionsfragen(einheit);
  return (
    <div className="blatt mx-auto my-8 max-w-[52rem] rounded-[5px] border-2 border-rule px-5 py-8 sm:px-8 print:my-0 print:max-w-none print:rounded-none print:border-0 print:px-0 print:py-0">
      <div className="mb-6 flex flex-wrap items-center gap-4 print:hidden">
        <PrintButton label={tx("Drucken / als PDF speichern", "Print / save as PDF")} />
        <Link
          href="/lehrkraefte"
          className="text-sm text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent"
        >
          {tx("Zurück zur Lehrkräfte-Seite", "Back to the page for teachers")}
        </Link>
        <Link
          href={loesung ? pfad : `${pfad}/loesung`}
          className="text-sm text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent"
        >
          {loesung ? tx("Zur Schüler:innen-Version", "To the student version") : tx("Zur Lösungs-Version", "To the version with answers")}
        </Link>
      </div>

      <header className="border-b-2 border-ink pb-3">
        <p className="text-sm text-ink-2">
          {tx("KI-Berufs-Puzzle · Arbeitsblatt", "AI Jobs Puzzle · Worksheet")}{loesung ? tx(" · Lösung für Lehrkräfte", " · Answers for teachers") : ""}
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink">
          {einheit.title}
        </h1>
        <p className="mt-1 font-prose text-[0.95rem] text-ink-2">
          {einheit.shortDescription}
        </p>
        {!loesung && (
          <p className="mt-4 text-sm text-ink">
            {tx("Name: ______________________   Datum: ______________", "Name: ______________________ \u00a0 Date: ______________")}
          </p>
        )}
      </header>

      <section className="mt-5">
        <h2 className="font-display text-lg font-semibold text-ink">
          {tx("1. Sortieren", "1. Sort")}
        </h2>
        <p className="mt-1 font-prose text-[0.95rem] text-ink">
          {tx("Wer kann diese Aufgabe", "Who can")} <strong>{tx("heute", "today")}</strong> {tx("übernehmen? Setze für jede Aufgabe ein Kreuz: beim", "take over this task? Put a cross for every task: under")} <strong>{tx("Menschen", "Human")}</strong> {tx("oder bei der", "or under")}{" "}
          <strong>{tx("KI", "AI")}</strong>{tx(". Du musst dich entscheiden. Aber du darfst unsicher sein.", ". You have to decide. But you may be unsure.")}
        </p>
        <table className="mt-3 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-ink">
              <th className="py-2 pr-3 font-semibold">{tx("Aufgabe", "Task")}</th>
              <th className="w-20 py-2 text-center font-semibold">{tx("Mensch", "Human")}</th>
              <th className="w-20 py-2 text-center font-semibold">{tx("KI", "AI")}</th>
              {loesung && (
                <th className="w-40 py-2 pl-3 font-semibold">{tx("Modell", "Model")}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {einheit.tasks.map((task) => {
              const modell = modellZuordnung(task);
              const grenz = istGrenzfall(task.kiEignung);
              return (
                <tr
                  key={task.id}
                  className="break-inside-avoid border-b-2 border-rule align-top"
                >
                  <td className="py-2.5 pr-3">
                    <span className="font-semibold text-ink">{task.title}</span>
                    <span className="ml-2 text-sm text-ink-2">
                      {CATEGORY_LABELS[task.category]}
                      {task.kontext === "studium" && tx(" · im Studium", " · during your studies")}
                      {task.kontext === "beruf" && tx(" · im Beruf danach", " · in the job afterward")}
                    </span>
                    <span className="block font-prose text-[0.9rem] text-ink-2">
                      {task.description}
                    </span>
                    {loesung && (
                      <span className="mt-1 block font-prose text-[0.9rem] text-ink">
                        {task.ueberraschend && (
                          <strong>{tx("Überraschend:", "Surprising:")} </strong>
                        )}
                        {task.warum}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 text-center text-lg">
                    {loesung && modell === "mensch" && !grenz ? "☒" : "☐"}
                  </td>
                  <td className="py-2.5 text-center text-lg">
                    {loesung && modell === "ki" && !grenz ? "☒" : "☐"}
                  </td>
                  {loesung && (
                    <td className="py-2.5 pl-3 text-sm text-ink-2">
                      {konfidenzLabel(task.kiEignung)}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="mt-6 break-inside-avoid">
        <h2 className="font-display text-lg font-semibold text-ink">
          {tx("2. Besprechen", "2. Discuss")}
        </h2>
        <ol className="mt-2 list-decimal space-y-3 pl-5 font-prose text-[0.95rem] text-ink">
          {fragen.slice(0, loesung ? fragen.length : 3).map((frage) => (
            <li key={frage}>
              {frage}
              {!loesung && (
                <span className="mt-2 block border-b-2 border-ink/40 pb-4" />
              )}
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-8 border-t-2 border-rule pt-3 text-sm text-ink-2">
        {tx("Die Werte sind didaktische Schätzungen zur Diskussion, keine Prognosen. Mehr unter", "The values are teaching estimates for discussion, not forecasts. More at")} {SITE_URL}
      </footer>
    </div>
  );
}
