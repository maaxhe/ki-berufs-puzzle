import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TaskPuzzle from "@/components/TaskPuzzle";
import PraxisHinweis from "@/components/PraxisHinweis";
import { studiengaenge, getStudiengang } from "@/data/studiengaenge";
import { praxisBeispiele } from "@/data/praxis";
import VerwandteBox from "@/components/VerwandteBox";
import { verwandtStudiengaenge } from "@/data/verwandt";
import { tx } from "@/lib/sprache";

export function generateStaticParams() {
  return studiengaenge.map((s) => ({ studiengang: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/studium/[studiengang]">): Promise<Metadata> {
  const { studiengang: slug } = await params;
  const studiengang = getStudiengang(slug);
  if (!studiengang)
    return { title: tx("Studiengang nicht gefunden | KI-Studiengänge-Puzzle", "Degree not found | AI Degrees Puzzle") };
  return {
    title: tx(`${studiengang.title} | KI-Studiengänge-Puzzle`, `${studiengang.title} | AI Degrees Puzzle`),
    description: tx(`${studiengang.shortDescription} Ordne die typischen Aufgaben von ${studiengang.title} zu: Was übernimmt KI, was bleibt menschlich?`, `${studiengang.shortDescription} Sort the typical tasks of ${studiengang.title}: what does AI take over, what stays human?`),
    alternates: { canonical: `/studium/${studiengang.slug}` },
  };
}

export default async function StudiumPuzzlePage({
  params,
}: PageProps<"/studium/[studiengang]">) {
  const { studiengang: slug } = await params;
  const studiengang = getStudiengang(slug);
  if (!studiengang) notFound();

  const praxisFaelle = praxisBeispiele.filter((p) =>
    p.studiengangSlugs?.includes(studiengang.slug),
  );

  return (
    <div className="theme-studium">
      <TaskPuzzle
        beruf={studiengang}
        alleBerufe={studiengaenge}
        zurueckHref="/studium"
        zurueckLabel={tx("Alle Studiengänge", "All degrees")}
        vergleichHref="/studium-vergleich"
        vergleichLabel={tx("Studiengänge im Vergleich", "Comparing degrees")}
        appTitel={tx("KI-Studiengänge-Puzzle", "AI Degrees Puzzle")}
        puzzleBasePath="/studium"
        naechstesLabel={tx("Nächster Studiengang", "Next degree")}
        zusatz={
          praxisFaelle.length > 0 && (
            <>
              {praxisFaelle.map((fall) => (
                <PraxisHinweis key={fall.id} fall={fall} />
              ))}
            </>
          )
        }
      />
      <VerwandteBox verwandte={verwandtStudiengaenge[studiengang.slug]} />
    </div>
  );
}
