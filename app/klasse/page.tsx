import type { Metadata } from "next";
import Link from "next/link";
import KlasseAuswertung from "@/components/KlasseAuswertung";
import { tx } from "@/lib/sprache";

export const metadata: Metadata = {
  title: tx("Klassenauswertung | KI-Berufs-Puzzle", "Class results | AI Jobs Puzzle"),
  description:
    tx("Die Klasse per QR-Code einladen und gemeinsam auswerten: Wo ist sich die Klasse uneins? Ohne Konto, ohne Namen.", "Invite the class with a QR code and look at the results together: where does the class disagree? No account, no names."),
};

export default function KlassePage() {
  return (
    <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-20">
      <Link
        href="/lehrkraefte"
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {tx("Für Lehrkräfte", "For teachers")}
      </Link>
      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold tracking-[-0.015em] text-ink">
        {tx("Klassenauswertung", "Class results")}
      </h1>
      <p className="prose-text mt-3 max-w-[46rem] text-ink">
        {tx("Erstelle einen Raum und lass die Klasse den QR-Code scannen. Die Ergebnisse kommen automatisch hier an. Dann siehst du, wo die Klasse einig und wo sie gespalten ist. Namen speichert das Puzzle nicht, nur die Zuordnung mit einer zufälligen Geräte-ID.", "Create a room and have the class scan the QR code. The results arrive here automatically. Then you see where the class agrees and where it is split. The puzzle stores no names, only the sorting with a random device ID.")}
      </p>
      <div className="mt-10">
        <KlasseAuswertung />
      </div>
    </div>
  );
}
