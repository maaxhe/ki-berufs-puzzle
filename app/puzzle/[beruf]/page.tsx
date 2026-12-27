import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HandzeichenHinweis from "@/components/HandzeichenHinweis";
import PraxisHinweis from "@/components/PraxisHinweis";
import TaskPuzzle from "@/components/TaskPuzzle";
import { berufe, getBeruf } from "@/data/berufe";
import { praxisBeispiele } from "@/data/praxis";
import VerwandteBox from "@/components/VerwandteBox";
import { verwandtBerufe } from "@/data/verwandt";
import { tx } from "@/lib/sprache";

export function generateStaticParams() {
  return berufe.map((beruf) => ({ beruf: beruf.slug }));
}

export const dynamicParams = false;

/** Berufe, bei denen Roboter und autonome Maschinen konkret eine Rolle spielen. */
const ROBOTER_BERUFE = ["industriemechaniker", "berufskraftfahrer", "pflegefachkraft", "landwirt", "kfz-mechatroniker"];

export async function generateMetadata({
  params,
}: PageProps<"/puzzle/[beruf]">): Promise<Metadata> {
  const { beruf: slug } = await params;
  const beruf = getBeruf(slug);
  if (!beruf) return { title: tx("Beruf nicht gefunden | KI-Berufs-Puzzle", "Job not found | AI Jobs Puzzle") };
  return {
    title: tx(`${beruf.title} | KI-Berufs-Puzzle`, `${beruf.title} | AI Jobs Puzzle`),
    description: tx(`${beruf.shortDescription} Ordne die Aufgaben selbst zu: Was übernimmt KI, was bleibt menschlich?`, `${beruf.shortDescription} Sort the tasks yourself: what does AI take over, what stays human?`),
    alternates: { canonical: `/puzzle/${beruf.slug}` },
  };
}

export default async function PuzzlePage({
  params,
}: PageProps<"/puzzle/[beruf]">) {
  const { beruf: slug } = await params;
  const beruf = getBeruf(slug);
  if (!beruf) notFound();

  const passendesPraxisBeispiel = praxisBeispiele.find((p) => p.berufSlug === beruf.slug);

  return (
    <>
      <TaskPuzzle
        beruf={beruf}
        alleBerufe={berufe}
        zusatz={
          <>
            {passendesPraxisBeispiel && <PraxisHinweis fall={passendesPraxisBeispiel} />}
            <HandzeichenHinweis slug={beruf.slug} title={beruf.title} />
          </>
        }
      />
      <VerwandteBox verwandte={verwandtBerufe[beruf.slug]} />

      {ROBOTER_BERUFE.includes(beruf.slug) && (
        <aside data-lehrkraft="" className="mx-auto mb-10 max-w-3xl px-4">
          <div className="rounded-[5px] border-2 border-black/10 p-4 text-sm dark:border-white/15">
            <p className="font-semibold">{tx("Wie lernen Roboter eigentlich?", "How do robots actually learn?")}</p>
            <p className="mt-1 opacity-80">
              {tx("Im Reward Rover trainierst du selbst einen kleinen Roboter mit Belohnung und Strafe. So lernen auch echte Roboter laufen und greifen.", "In Reward Rover you train a small robot yourself with reward and punishment. Real robots learn to walk and grasp this way too.")}
            </p>
            <a
              href="https://rover.coxilab.de"
              target="_blank"
              rel="noopener"
              className="mt-2 inline-block underline underline-offset-2"
            >
              {tx("Reward Rover ausprobieren →", "Try Reward Rover →")}
            </a>
          </div>
        </aside>
      )}
    </>
  );
}
