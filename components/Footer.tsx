import Link from "next/link";
import { PuzzleSignet } from "@/components/Signet";
import { tx } from "@/lib/sprache";

const LINK =
  "inline-flex min-h-11 items-center text-ink underline decoration-ink/40 underline-offset-4 hover:bg-paper hover:decoration-ink";

export default function Footer() {
  return (
    <footer className="mt-20 rounded-t-[28px] border-t-2 border-rule bg-flaeche-tief">
      <div className="mx-auto max-w-[64rem] px-4 py-10 sm:px-4 sm:py-12">
        <p className="inline-flex items-center gap-2 text-base font-bold text-ink">
          <PuzzleSignet className="h-7 w-7 shrink-0" />
          {tx("KI-Berufs-Puzzle", "AI Jobs Puzzle")}
        </p>

        <nav className="mt-3 flex flex-wrap gap-x-6 gap-y-0 text-base" aria-label={tx("Seiten", "Pages")}>
          <Link href="/" className={LINK}>{tx("Alle Berufe", "All jobs")}</Link>
          <Link href="/vergleich" className={LINK}>{tx("Berufe im Vergleich", "Comparing jobs")}</Link>
          <Link href="/praxis" className={LINK}>{tx("Aus der Praxis", "Real cases")}</Link>
          <Link href="/studium" className={LINK}>{tx("Alle Studiengänge", "All degrees")}</Link>
          <Link href="/studium-vergleich" className={LINK}>{tx("Studiengänge im Vergleich", "Comparing degrees")}</Link>
          <Link href="/lehrkraefte" data-lehrkraft="" className={LINK}>{tx("Für Lehrkräfte", "For teachers")}</Link>
          <Link href="/methodik" className={LINK}>{tx("Methodik", "Methods")}</Link>
          <Link href="/entstehung" className={LINK}>{tx("Wie dieses Tool entstanden ist", "How this tool was made")}</Link>
        </nav>

        <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink">
          {tx("Ein Werkzeug für Berufsorientierungs-Workshops. Die KI-Werte sind didaktische Schätzungen zur Diskussion, keine Prognosen. Grob kalibriert an Frey & Osborne (2013) und dem IAB Job-Futuromat. Konzept und Kuration von", "A tool for career orientation workshops. The AI values are teaching estimates for discussion, not forecasts. Roughly calibrated against Frey & Osborne (2013) and the IAB Job-Futuromat. Concept and curation by")}{" "}
          <a
            href="https://maximilianherrmann.com/"
            className="underline decoration-ink/40 underline-offset-2 hover:decoration-ink"
          >
            Maximilian Herrmann
          </a>
          {tx("; Code, Texte und Recherche entstanden partnerschaftlich mithilfe von KI (Claude Code), nicht allein durch sie.", "; code, texts and research were made in partnership with AI (Claude Code), not by it alone.")}
        </p>

        <nav className="mt-6 flex flex-wrap gap-x-6 border-t-2 border-rule pt-3 text-base" aria-label="coxilab">
          <a href="https://coxilab.de/" data-lehrkraft="" className={LINK}>coxilab</a>
          <a href="https://coxilab.de/impressum/" className={LINK}>{tx("Impressum", "Legal notice")}</a>
          <a href="https://coxilab.de/impressum/#puzzle" className={LINK}>{tx("Datenschutz", "Privacy")}</a>
        </nav>
      </div>
    </footer>
  );
}
