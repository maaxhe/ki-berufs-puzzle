import type { Metadata } from "next";
import Link from "next/link";
import VideoEmbed from "@/components/VideoEmbed";
import { praxisBeispiele as unsortiert, praxisKategorien } from "@/data/praxis";
import { getBeruf } from "@/data/berufe";
import { getStudiengang } from "@/data/studiengaenge";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Schon heute Realität: reale KI- und Roboter-Fälle aus der Praxis", "Already real today: AI and robots in everyday work"),
  description:
    tx("Von REWE in Ahlen bis zur Arztpraxis: Wo Roboter und KI in Deutschland schon heute mitarbeiten. Und was trotzdem menschlich bleibt.", "From a supermarket in Ahlen to the doctor's office: where robots and AI already work alongside people in Germany. And what stays human anyway."),
};

// Nach Kategorie gruppiert, innerhalb der Kategorie bleibt die Reihenfolge aus den Daten.
const praxisBeispiele = praxisKategorien.flatMap((k) => unsortiert.filter((b) => b.kategorie === k.id));

export default function PraxisPage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Alle Berufe", "All jobs")}
      </Link>

      <header className="mt-4 max-w-[46rem]">
        <h1 className="font-display text-[clamp(2.1rem,5vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-ink">
          {tx("Schon heute Realität", "Already real today")}
        </h1>
        <p className="prose-text mt-6 text-ink">
          {tx("Über KI wird oft geredet, als wäre sie eine Prognose für später. Dabei rollen in deutschen Supermärkten längst Serviceroboter, scannen Algorithmen Verträge und federn Exoskelette schwere Lasten ab. In der Medizin und Forschung helfen KI-Systeme beim Lesen von Gewebeschnitten, Röntgenbildern und Proteinen.", "People often talk about AI as if it were a forecast for later. Meanwhile, service robots have long been rolling through German supermarkets, algorithms scan contracts and exoskeletons cushion heavy loads. In medicine and research, AI systems help to read tissue sections, X-rays and proteins.")}
        </p>
        <p className="prose-text mt-3 text-ink-2">
          {praxisBeispiele.length} {tx("Fälle in", "cases in")} {praxisKategorien.length} {tx("Bereichen. Bei jedem dieselbe Frage wie im Puzzle: Was übernimmt die Maschine? Und wo bleibt der Mensch?", "areas. Each with the same question as in the puzzle: what does the machine take over? And where do people stay? The videos and most of the sources are in German.")}
        </p>
        <nav aria-label={tx("Kategorien", "Categories")} className="mt-8 border-t-2 border-rule pt-4">
          <ul className="grid gap-x-8 gap-y-5 font-prose text-sm sm:grid-cols-2">
            {praxisKategorien.map((k) => {
              const faelle = praxisBeispiele.filter((b) => b.kategorie === k.id);
              return (
                <li key={k.id}>
                  <a
                    href={`#kategorie-${k.id}`}
                    className="font-display text-[0.95rem] font-semibold text-ink underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
                  >
                    {k.titel} <span className="tnum font-normal text-ink-2">({faelle.length})</span>
                  </a>
                  <p className="mt-0.5 text-ink-2">
                    {faelle.map((b, i) => (
                      <span key={b.id}>
                        {i > 0 && " · "}
                        <a
                          href={`#${b.id}`}
                          className="underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
                        >
                          {b.berufTitel.split(" & ")[0].split(" (")[0]}
                        </a>
                      </span>
                    ))}
                  </p>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <div className="mt-6">
        {praxisBeispiele.map((bsp, idx) => {
          const kat = praxisKategorien.find((k) => k.id === bsp.kategorie)!;
          const neueKategorie = idx === 0 || praxisBeispiele[idx - 1].kategorie !== bsp.kategorie;
          return (
          <div key={bsp.id}>
            {neueKategorie && (
              <div id={`kategorie-${kat.id}`} className="scroll-mt-20 border-t-2 border-ink pt-10">
                <h2 className="font-display text-[clamp(1.3rem,2.5vw,1.7rem)] font-semibold text-ink">{kat.titel}</h2>
                <p className="mt-1 font-prose text-sm text-ink-2">{kat.beschreibung}</p>
              </div>
            )}
          <article
            id={bsp.id}
            className="scroll-mt-20 border-t-2 border-rule py-12 sm:py-14"
          >
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <p className="font-prose text-sm text-ink-2">
                  {bsp.berufTitel}
                  <span className="mx-2">·</span>
                  {bsp.ort}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.1] text-ink">
                  {bsp.titel}
                </h3>
                <p className="prose-text mt-4 text-ink">{bsp.teaser}</p>
                {bsp.einordnung && (
                  <p className="mt-3 font-prose text-sm text-ink-2">
                    {tx("Einordnung:", "Context:")} {bsp.einordnung}
                  </p>
                )}
                <p className="mt-4 font-prose text-sm text-ink-2">
                  {tx("Quelle:", "Source:")}{" "}
                  <a
                    href={bsp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/20 underline-offset-2 hover:text-ink"
                  >
                    {bsp.medium} ↗
                  </a>
                </p>
              </div>

              <div className="space-y-5">
                {bsp.video && (
                  <div>
                    <VideoEmbed {...bsp.video} />
                    {bsp.video.hinweis && (
                      <p className="mt-2 font-prose text-sm text-ink-2">{bsp.video.hinweis}</p>
                    )}
                  </div>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border-l-2 border-ki pl-4">
                    <h3 className="font-display text-sm font-semibold text-ki">
                      {tx("Die Maschine", "The machine")}
                    </h3>
                    <p className="mt-2 font-prose text-[0.95rem] leading-snug text-ink">
                      {bsp.wasMachtDieKI}
                    </p>
                  </div>
                  <div className="border-l-2 border-mensch pl-4">
                    <h3 className="font-display text-sm font-semibold text-mensch">
                      {tx("Der Mensch", "The person")}
                    </h3>
                    <p className="mt-2 font-prose text-[0.95rem] leading-snug text-ink">
                      {bsp.wasBleibtMenschlich}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <blockquote>
                <p className="font-display text-[0.7rem] font-semibold text-ink-2">
                  {tx("Zum Diskutieren", "To discuss")}
                </p>
                <p className="mt-1 font-prose text-[1.1rem] leading-snug text-ink">
                  {bsp.diskussionsFrage}
                </p>
              </blockquote>
              {(
                <div className="flex flex-col gap-1.5 lg:items-end lg:justify-end">
                  {bsp.berufSlug ? (
                    <Link
                      href={`/puzzle/${bsp.berufSlug}`}
                      className="font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
                    >
                      {tx("Diesen Beruf selbst sortieren →", "Sort this job yourself →")}
                    </Link>
                  ) : bsp.verwandteBerufSlugs?.length ? (
                    bsp.verwandteBerufSlugs.map((slug) => {
                      const b = getBeruf(slug);
                      return (
                        b && (
                          <Link
                            key={slug}
                            href={`/puzzle/${slug}`}
                            className="font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
                          >
                            {tx("Ähnlicher Beruf zum Sortieren:", "Similar job to sort:")} {b.title} →
                          </Link>
                        )
                      );
                    })
                  ) : (
                    <Link
                      href="/"
                      className="font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
                    >
                      {tx("Alle Job-Quizze ansehen →", "See all jobs to sort →")}
                    </Link>
                  )}
                  {bsp.studiengangSlugs?.map((slug) => {
                    const sg = getStudiengang(slug);
                    return (
                      sg && (
                        <Link
                          key={slug}
                          href={`/studium/${slug}`}
                          className="font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
                        >
                          {tx("Passendes Studium:", "Matching degree:")} {sg.title} →
                        </Link>
                      )
                    );
                  })}
                </div>
              )}
            </div>
          </article>
          </div>
          );
        })}
      </div>

      <aside className="border-t-2 border-rule pt-10">
        <p className="prose-text max-w-[46rem] text-ink">
          {tx("Kennst du ein Beispiel aus deiner Region? Den Bäcker mit Teig-Scanner, die Zahnarztpraxis mit 3D-Druck, den Rettungsdienst mit KI-EKG? Echte Fälle machen Berufsorientierung lebendig.", "Do you know an example from your area? The baker with a dough scanner, the dentist with a 3D printer, the ambulance service with an AI ECG? Real cases bring career orientation to life.")}
        </p>
        <Link
          href="/"
          className="mt-4 inline-block font-prose text-[1.02rem] text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
        >
          {tx("Zurück zu allen Berufen →", "Back to all jobs →")}
        </Link>
      </aside>
    </div>
  );
}
