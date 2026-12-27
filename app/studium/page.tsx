import type { Metadata } from "next";
import BerufListe from "@/components/BerufListe";
import Disclaimer from "@/components/Disclaimer";
import Legend from "@/components/Legend";
import { berufe } from "@/data/berufe";
import { studiengaenge } from "@/data/studiengaenge";
import {
  STUDIENGANG_KATEGORIE_LABELS,
  STUDIENGANG_KATEGORIE_REIHENFOLGE,
} from "@/types";
import type { StudiengangKategorie } from "@/types";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("KI-Studiengänge-Puzzle", "AI Degrees Puzzle"),
  description:
    tx("Sortier die typischen Aufgaben eines Studiengangs selbst: Was kann KI heute übernehmen, was bleibt beim Menschen? Welches Studium ist gut für eine KI-Zukunft gerüstet?", "Sort the typical tasks of a degree yourself: what can AI take over today, what stays with people? Which degree is well prepared for a future with AI?"),
};

export default function StudiumPage() {
  return (
    <div className="theme-studium mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <section className="max-w-[46rem]">
        <h1 className="max-w-[22ch] font-display text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-ink">
          {tx("Welches Studium hält KI stand?", "Which degree can hold its own against AI?")}
        </h1>
        <p className="prose-text mt-6 text-ink">
          {tx("Sortier die typischen Aufgaben eines Studiengangs und des Berufsfelds dahinter selbst in zwei Spalten: was KI heute übernehmen kann und was beim Menschen bleibt. Danach siehst du, wie gut dieser Studiengang für eine KI-Zukunft gerüstet ist.", "Sort the typical tasks of a degree and the field of work behind it into two columns yourself: what AI can take over today and what stays with people. Then you see how well this degree is prepared for a future with AI.")}
        </p>
        <div className="mt-7">
          <Legend />
        </div>
      </section>
      <div className="mt-12 max-w-[46rem]">
        <Disclaimer />
      </div>
      <BerufListe<StudiengangKategorie>
        berufe={studiengaenge}
        kategorieLabels={STUDIENGANG_KATEGORIE_LABELS}
        kategorieReihenfolge={STUDIENGANG_KATEGORIE_REIHENFOLGE}
        hrefBase="/studium"
        querverweis={{ einheiten: berufe, hrefBase: "/puzzle", label: tx("Berufen", "jobs") }}
        leerText={tx("Kein Studiengang gefunden. Versuch einen anderen Suchbegriff.", "No degree found. Try a different search term.")}
      />
    </div>
  );
}
