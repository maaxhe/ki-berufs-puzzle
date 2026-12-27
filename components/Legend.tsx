import { tx } from "@/lib/sprache";

/** Die zwei Pole, an denen im ganzen Tool sortiert wird. */
export default function Legend() {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-2 text-base">
      <div className="flex items-baseline gap-2">
        <span className="relative top-[1px] h-3.5 w-3.5 shrink-0 rounded-full bg-mensch" />
        <dt className="font-semibold text-ink">{tx("Mensch", "Human")}</dt>
        <dd className="text-ink-2">{tx("bleibt menschliche Arbeit", "remains human work")}</dd>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="relative top-[1px] h-3.5 w-3.5 shrink-0 rounded-[3px] bg-ki" />
        <dt className="font-semibold text-ink">{tx("KI", "AI")}</dt>
        <dd className="text-ink-2">{tx("kann das heute übernehmen", "can take this over today")}</dd>
      </div>
    </dl>
  );
}
