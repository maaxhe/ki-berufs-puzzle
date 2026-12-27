import type { Quelle } from "@/types";
import { tx } from "@/lib/sprache";

export default function Quellen({
  quellen,
  compact = false,
}: {
  quellen: Quelle[];
  compact?: boolean;
}) {
  if (quellen.length === 0) return null;

  return (
    <section className={compact ? undefined : "border-t-2 border-rule pt-6"}>
      <h2 className="font-display text-sm font-semibold text-ink">
        {tx("Datengrundlage", "Data behind this")}
      </h2>
      {!compact && (
        <p className="mt-1 font-prose text-[0.95rem] text-ink-2">
          {tx("Der Durchschnittswert dieses Berufs ist an diesen Studien und Tools kalibriert.", "The average for this job is calibrated against these studies and tools.")}
        </p>
      )}
      <ol
        className={`mt-2 space-y-1.5 font-prose text-[0.95rem] leading-relaxed text-ink ${
          compact ? "" : "list-inside list-decimal"
        }`}
      >
        {quellen.map((q) => (
          <li key={q.url}>
            <a
              href={q.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-akzent hover:text-akzent"
            >
              {q.label}
            </a>
            {q.wert && !compact && (
              <span className="text-ink-2">{tx(", Vergleichswert:", ", value for comparison:")} {q.wert}</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
