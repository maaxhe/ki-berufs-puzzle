import { handzeichenUrl } from "@/lib/handzeichen";
import { tx } from "@/lib/sprache";

/** Verweis auf die Handzeichen-Umfrage zum Beruf: Meinung statt Einschätzung, mit den Antworten der anderen. */
export default function HandzeichenHinweis({ slug, title }: { slug: string; title: string }) {
  return (
    <section data-lehrkraft="" className="mt-14 max-w-[46rem] border-t-2 border-rule pt-8">
      <h2 className="font-display text-[1.9rem] text-ink">
        {tx("Was soll KI hier machen?", "What should AI do here?")}
      </h2>
      <p className="mt-1 text-base font-semibold text-ink-2">
        {tx("Umfrage bei Handzeichen", "Poll on Handzeichen (in German)")}
      </p>
      <p className="prose-text mt-3 text-ink">
        {tx("Im Puzzle geht es darum, was KI übernehmen kann. Ob sie es auch soll, ist eine andere Frage. In der Umfrage zu", "The puzzle is about what AI can take over. Whether it should is a different question. In the poll on")}{" "}
        {title} {tx("stimmst du anonym ab und siehst danach, wie die anderen geantwortet haben. Ohne Anmeldung, in ein paar Minuten.", "you vote anonymously and then see how the others answered. No sign-up, just a few minutes. The poll is in German.")}
      </p>
      <p className="mt-4 font-prose text-[0.95rem]">
        <a
          href={handzeichenUrl(slug)}
          target="_blank"
          rel="noopener"
          className="text-ink underline decoration-akzent decoration-2 underline-offset-4 hover:text-akzent"
        >
          {tx("Zur Umfrage ↗", "To the poll ↗")}
        </a>
      </p>
    </section>
  );
}
