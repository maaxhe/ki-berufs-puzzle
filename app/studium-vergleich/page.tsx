import type { Metadata } from "next";
import Link from "next/link";
import { studiengaenge } from "@/data/studiengaenge";
import { kiRisikoGesamt, risikoStufeInListe } from "@/lib/scoring";
import { STUFE_TEXT } from "@/types";
import Disclaimer from "@/components/Disclaimer";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Studiengänge im Vergleich | KI-Studiengänge-Puzzle", "Comparing degrees | AI Degrees Puzzle"),
  description:
    tx("Alle Studiengänge sortiert danach, wie stark das Modell ihre Aufgaben heute der KI zutraut.", "All degrees sorted by how much of their work the model trusts AI to do today."),
};

const STUFE_FARBE: Record<string, string> = {
  "eindeutig-mensch": "bg-mensch",
  "eher-mensch": "bg-mensch/60",
  gemischt: "bg-ink-2",
  "eher-ki": "bg-ki/60",
  "eindeutig-ki": "bg-ki",
};

export default function StudiumVergleichPage() {
  const sortiert = [...studiengaenge]
    .map((s) => ({ studiengang: s, risiko: kiRisikoGesamt(s.tasks) }))
    .sort((a, b) => b.risiko - a.risiko);
  const alleWerte = sortiert.map((s) => s.risiko);

  return (
    <div className="theme-studium mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-16">
      <Link
        href="/studium"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Alle Studiengänge", "All degrees")}
      </Link>

      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-ink">
        {tx("Studiengänge im Vergleich", "Comparing degrees")}
      </h1>
      <p className="prose-text mt-3 max-w-[46rem] text-ink">
        {tx("Über alle Aufgaben gemittelt: Wie stark tendiert das Modell je Studiengang Richtung KI oder Richtung Mensch? Ganz oben stehen die Studiengänge, die am stärksten KI-nah eingeschätzt werden, ganz unten die menschlichsten.", "Averaged over all tasks: does the model lean toward AI or toward people for each degree? At the top are the degrees rated closest to AI, at the bottom the most human ones.")}
      </p>

      <div className="mt-8 max-w-[46rem]">
        <Disclaimer />
      </div>

      <ol className="mt-10 space-y-3">
        {sortiert.map(({ studiengang, risiko }, i) => (
          <li key={studiengang.slug}>
            <Link
              href={`/studium/${studiengang.slug}`}
              className="group flex flex-wrap items-center gap-x-4 gap-y-2 border-b-2 border-rule py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span className="tnum w-6 shrink-0 text-right text-sm text-ink-2">
                {i + 1}.
              </span>
              <span className="min-w-0 flex-1 font-display text-[0.95rem] font-semibold leading-snug text-ink transition-colors group-hover:text-akzent sm:w-56 sm:flex-none">
                {studiengang.title}
              </span>
              <span className="shrink-0 text-sm font-semibold text-ink sm:w-44">
                {STUFE_TEXT[risikoStufeInListe(risiko, alleWerte)]}
              </span>
              <span className="relative order-4 h-2 w-full basis-full bg-paper-2 sm:order-none sm:h-2.5 sm:w-auto sm:basis-auto sm:flex-1">
                <span
                  className={`absolute inset-y-0 left-0 ${STUFE_FARBE[risikoStufeInListe(risiko, alleWerte)]}`}
                  style={{ width: `${risiko}%` }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
