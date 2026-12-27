import Link from "next/link";
import Wege from "@/components/Wege";
import BerufListe from "@/components/BerufListe";
import Disclaimer from "@/components/Disclaimer";
import Legend from "@/components/Legend";
import HeroZeichnung from "@/components/HeroZeichnung";
import Auswahl from "@/components/Auswahl";
import Stufe from "@/components/Stufe";
import Fahrplan from "@/components/Fahrplan";
import { berufe } from "@/data/berufe";
import { studiengaenge } from "@/data/studiengaenge";
import { KATEGORIE_LABELS, KATEGORIE_REIHENFOLGE } from "@/types";
import type { BerufKategorie } from "@/types";

export default function Home() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <section className="min-[56rem]:grid min-[56rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] min-[56rem]:items-center min-[56rem]:gap-12">
      <div className="max-w-[46rem]">
        <h1 className="max-w-[18ch] font-display text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-ink">
          Was kann KI in deinem Beruf? Und was bleibt menschlich?
        </h1>
        <p className="prose-text mt-6 text-ink">
          Probier es aus. Danach kannst du 35 Berufe selbst
          sortieren und siehst, wie Arbeitsmarktforschung dieselben Aufgaben
          einschätzt.
        </p>
      </div>
        <HeroZeichnung />
      </section>

      <Auswahl />

      <div id="probieren" className="scroll-mt-6">
        <Stufe />
      </div>

      <section className="mt-16 max-w-[46rem]" aria-labelledby="sortieren">
        <h2 id="sortieren" className="font-kopf text-[2rem] font-bold leading-none text-ink">
          Einen Beruf selbst sortieren
        </h2>
        <Wege />
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/praxis"
            className="font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
          >
            Schon heute Realität: Fälle aus der Praxis →
          </Link>
        </div>
        <div className="mt-7">
          <Legend />
        </div>
      </section>

      <div className="mt-12 max-w-[46rem]">
        <Disclaimer />
      </div>

      <section className="mt-14 max-w-[46rem]" aria-labelledby="ablauf">
        <h2 id="ablauf" className="font-kopf text-[2rem] font-bold leading-none text-ink">
          So läuft es ab
        </h2>
        <Fahrplan />
      </section>

      <div id="berufe" className="scroll-mt-6" />
      <BerufListe<BerufKategorie>
        berufe={berufe}
        kategorieLabels={KATEGORIE_LABELS}
        kategorieReihenfolge={KATEGORIE_REIHENFOLGE}
        hrefBase="/puzzle"
        querverweis={{ einheiten: studiengaenge, hrefBase: "/studium", label: "Studiengängen" }}
      />
    </div>
  );
}
