import Link from "next/link";
import VideoEmbed from "./VideoEmbed";
import type { PraxisBeispiel } from "@/data/praxis";
import { tx } from "@/lib/sprache";

/** Realer Fall zum Beruf – steht direkt unter dem Puzzle bzw. dem Ergebnis. */
export default function PraxisHinweis({ fall }: { fall: PraxisBeispiel }) {
  return (
    <section className="mt-14 max-w-[46rem] border-t-2 border-rule pt-8">
      <h2 className="font-display text-[1.9rem] text-ink">
        {fall.titel}
      </h2>
      <p className="mt-1 text-base font-semibold text-ink-2">
        {tx("Schon heute Realität ·", "Already real today ·")} {fall.ort}
      </p>
      <p className="prose-text mt-3 text-ink">{fall.teaser}</p>
      {fall.einordnung && (
                  <p className="mt-3 font-prose text-sm text-ink-2">
                    {tx("Einordnung:", "Context:")} {fall.einordnung}
                  </p>
                )}

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="border-l-2 border-ki pl-4">
          <h3 className="font-display text-sm font-semibold text-ki">
            {tx("Die Maschine", "The machine")}
          </h3>
          <p className="mt-1.5 font-prose text-[0.95rem] leading-snug text-ink">{fall.wasMachtDieKI}</p>
        </div>
        <div className="border-l-2 border-mensch pl-4">
          <h3 className="font-display text-sm font-semibold text-mensch">
            {tx("Der Mensch", "The person")}
          </h3>
          <p className="mt-1.5 font-prose text-[0.95rem] leading-snug text-ink">{fall.wasBleibtMenschlich}</p>
        </div>
      </div>

      {fall.video && (
        <div className="mt-6">
          <VideoEmbed {...fall.video} />
          {fall.video.hinweis && (
            <p className="mt-2 font-prose text-sm text-ink-2">{fall.video.hinweis}</p>
          )}
        </div>
      )}

      <p className="mt-6 font-prose text-[1.05rem] text-ink">{tx("„", "“")}{fall.diskussionsFrage}{tx("“", "”")}</p>

      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-prose text-[0.95rem]">
        <Link
          href={`/praxis#${fall.id}`}
          className="text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
        >
          {tx("Alle Praxisfälle ansehen →", "See all real cases →")}
        </Link>
        <a
          href={fall.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-ink"
        >
          {tx("Quelle:", "Source:")} {fall.medium} ↗
        </a>
      </p>
    </section>
  );
}
