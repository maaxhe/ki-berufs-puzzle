"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { PuzzleEinheit, UserZuordnung } from "@/types";
import {
  grenzfaelleAnzahl,
  istGrenzfall,
  kiRisikoGesamt,
  konfidenzLabel,
  modellZuordnung,
  naechsterBerufSlug,
  richtigeAnzahl,
  risikoStufeInListe,
  treffergenauigkeit,
} from "@/lib/scoring";
import { CATEGORY_LABELS, STUFE_TEXT } from "@/types";
import { erstelleErgebnisBild } from "@/lib/shareImage";
import RiskGauge from "./RiskGauge";
import Disclaimer from "./Disclaimer";
import Quellen from "./Quellen";
import KlassencodeBox from "./KlassencodeBox";
import {
  GRUENDE,
  MIN_STIMMEN,
  einheitKey,
  gemerkteGruende,
  ladeStatistik,
  merkeGruende,
  sendeStatistik,
  type GrundWahl,
  type Statistik,
} from "@/lib/statistik";
import { tx } from "@/lib/sprache";

const ZONE_TEXT: Record<"ki" | "mensch", string> = {
  ki: tx("KI", "AI"),
  mensch: tx("Mensch", "Human"),
};

export default function ErgebnisView({
  beruf,
  userZuordnung,
  alleBerufe,
  onRetry,
  alleHref = "/",
  alleLabel = tx("Alle Berufe", "All jobs"),
  vergleichHref = "/vergleich",
  vergleichLabel = tx("Berufe im Vergleich", "Comparing jobs"),
  appTitel = tx("KI-Berufs-Puzzle", "AI Jobs Puzzle"),
  puzzleBasePath = "/puzzle",
  naechstesLabel = tx("Nächster Beruf", "Next job"),
  listeZugeklappt = false,
}: {
  beruf: PuzzleEinheit;
  userZuordnung: UserZuordnung;
  alleBerufe: PuzzleEinheit[];
  onRetry: () => void;
  alleHref?: string;
  alleLabel?: string;
  vergleichHref?: string;
  vergleichLabel?: string;
  appTitel?: string;
  puzzleBasePath?: string;
  naechstesLabel?: string;
  /** Aufgabenliste einklappen (z. B. nach der Schnellrunde, die jede Aufgabe schon aufgedeckt hat). */
  listeZugeklappt?: boolean;
}) {
  const total = beruf.tasks.length;
  const grenzfaelle = grenzfaelleAnzahl(beruf.tasks);
  const eindeutig = total - grenzfaelle;
  const richtig = richtigeAnzahl(userZuordnung, beruf.tasks);
  const genauigkeit = treffergenauigkeit(userZuordnung, beruf.tasks);
  const risiko = kiRisikoGesamt(beruf.tasks);
  const alleWerte = alleBerufe.map((b) => kiRisikoGesamt(b.tasks));
  const stufe = risikoStufeInListe(risiko, alleWerte);
  const nextSlug = naechsterBerufSlug(beruf.slug, alleBerufe);
  const abweichungen = eindeutig - richtig;
  const userMaschine = beruf.tasks.filter(
    (t) => userZuordnung[t.id] === "ki",
  ).length;
  const userPct = total === 0 ? 0 : Math.round((userMaschine / total) * 100);

  const groessteAbweichung = beruf.tasks
    .filter(
      (t) =>
        !istGrenzfall(t.kiEignung) && userZuordnung[t.id] !== modellZuordnung(t),
    )
    .sort((a, b) => Math.abs(b.kiEignung - 50) - Math.abs(a.kiEignung - 50))[0];

  // „So haben andere sortiert“ + vorgegebene Begründungen (anonym, siehe lib/statistik.ts)
  const statKey = einheitKey(
    puzzleBasePath === "/studium" ? "studium" : "beruf",
    beruf.slug,
  );
  const [statistik, setStatistik] = useState<Statistik | null>(null);
  const [statFehler, setStatFehler] = useState(false);
  const [grundWahl, setGrundWahl] = useState<GrundWahl>(() => {
    if (typeof window === "undefined") return {};
    // Nur Gründe behalten, die noch zur aktuellen Zuordnung passen.
    return Object.fromEntries(
      Object.entries(gemerkteGruende(statKey)).filter(([tid, gid]) => {
        const z = userZuordnung[tid];
        return z && gid.startsWith(z === "ki" ? "k-" : "m-");
      }),
    );
  });
  const sendeTimer = useRef<number | null>(null);
  const hatZuordnung = Object.values(userZuordnung).some(
    (z) => z === "ki" || z === "mensch",
  );

  useEffect(() => {
    let aktiv = true;
    const anfrage = hatZuordnung
      ? sendeStatistik(statKey, userZuordnung, grundWahl)
      : ladeStatistik(statKey);
    anfrage
      .then((s) => aktiv && setStatistik(s))
      .catch(() => aktiv && setStatFehler(true));
    return () => {
      aktiv = false;
    };
    // Bewusst nur beim Anzeigen des Ergebnisses senden; Gründe gehen über waehleGrund raus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statKey, userZuordnung]);

  useEffect(
    () => () => {
      if (sendeTimer.current) window.clearTimeout(sendeTimer.current);
    },
    [],
  );

  const waehleGrund = (taskId: string, grundId: string) => {
    const neu = { ...grundWahl };
    if (neu[taskId] === grundId) delete neu[taskId];
    else neu[taskId] = grundId;
    setGrundWahl(neu);
    merkeGruende(statKey, neu);
    if (sendeTimer.current) window.clearTimeout(sendeTimer.current);
    sendeTimer.current = window.setTimeout(() => {
      sendeStatistik(statKey, userZuordnung, neu)
        .then(setStatistik)
        .catch(() => setStatFehler(true));
    }, 500);
  };

  const [exportStatus, setExportStatus] = useState<
    "idle" | "geteilt" | "heruntergeladen" | "kopiert" | "fehler"
  >("idle");

  const zusammenfassungText = () => {
    const zeilen = beruf.tasks.map((task) => {
      const deine = userZuordnung[task.id];
      const modell = modellZuordnung(task);
      const grenz = istGrenzfall(task.kiEignung);
      const ok = deine === modell;
      const marker = grenz ? "•" : ok ? "✓" : "✗";
      return tx(`${marker} ${task.title}: du „${deine ? ZONE_TEXT[deine] : "—"}“, Modell „${ZONE_TEXT[modell]}“. ${konfidenzLabel(task.kiEignung)}`, `${marker} ${task.title}: you “${deine ? ZONE_TEXT[deine] : "—"}”, model “${ZONE_TEXT[modell]}”. ${konfidenzLabel(task.kiEignung)}`);
    });
    return [
      `${appTitel}: ${beruf.title}`,
      tx(`${richtig} von ${eindeutig} eindeutigen Aufgaben stimmten mit dem Modell überein (${genauigkeit}%).`, `${richtig} of ${eindeutig} clear tasks matched the model (${genauigkeit}%).`) +
        (grenzfaelle > 0
          ? ` ${tx(`${
              grenzfaelle === 1
                ? "1 weitere Aufgabe war ein echter Grenzfall"
                : `${grenzfaelle} weitere Aufgaben waren echte Grenzfälle`
            }. Grenzfälle zählen nicht als richtig oder falsch.`, `${
              grenzfaelle === 1
                ? "1 more task was a real borderline case"
                : `${grenzfaelle} more tasks were real borderline cases`
            }. Borderline cases don't count as right or wrong.`)}`
          : ""),
      tx(`Eigene Einschätzung: ${userMaschine} von ${total} Aufgaben bei der KI. Modell insgesamt: ${STUFE_TEXT[stufe]}.`, `Your own rating: ${userMaschine} of ${total} tasks with AI. The model overall: ${STUFE_TEXT[stufe]}.`),
      "",
      ...zeilen,
      "",
      typeof window !== "undefined"
        ? `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${puzzleBasePath}/${beruf.slug}`
        : `${puzzleBasePath}/${beruf.slug}`,
    ].join("\n");
  };

  const zuruecksetzenNach = (status: typeof exportStatus, ms = 2500) => {
    setExportStatus(status);
    window.setTimeout(() => setExportStatus("idle"), ms);
  };

  const handleExport = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${puzzleBasePath}/${beruf.slug}`
        : `${puzzleBasePath}/${beruf.slug}`;
    const kurztext = tx(`${richtig} von ${eindeutig} eindeutigen Aufgaben stimmten mit dem Modell überein. Modell insgesamt: ${STUFE_TEXT[stufe]}.`, `${richtig} of ${eindeutig} clear tasks matched the model. The model overall: ${STUFE_TEXT[stufe]}.`);
    // Das Bild soll den Beruf/Studiengang selbst einordnen (wie stark KI-
    // betroffen, was menschlich bleibt) statt das persönliche Sortier-
    // ergebnis der/des Teilenden – also der erste Satz vom Ausblick statt
    // der eigenen Trefferquote.
    const ersterAusblickSatz =
      beruf.zukunftsausblick.match(/^.*?[.!?](?=\s|$)/)?.[0] ??
      beruf.zukunftsausblick;

    // 1. Bild erzeugen – geht das schief (sehr alter Browser o. Ä.), auf
    // reinen Text zurückfallen statt komplett zu scheitern.
    let bild: Blob | null = null;
    try {
      const root = getComputedStyle(document.documentElement);
      const lesen = (name: string, fallback: string) => {
        const wert = root.getPropertyValue(name).trim();
        return wert || fallback;
      };
      bild = await erstelleErgebnisBild({
        appTitel,
        titel: beruf.title,
        stufeText: STUFE_TEXT[stufe],
        saetze: [
          ersterAusblickSatz,
          tx(`Menschlich bleibt wichtig: ${beruf.tippsMenschlich[0]}`, `What stays important for people: ${beruf.tippsMenschlich[0]}`),
          beruf.tippsMenschlich[1],
        ],
        risiko,
        url,
        farben: {
          paper: lesen("--color-paper", "#f5f4f1"),
          ink: lesen("--color-ink", "#262019"),
          inkMuted: lesen("--color-ink-2", "#6a6258"),
          rule: lesen("--color-rule", "#ddd6c9"),
          menschWash: lesen("--color-mensch-wash", "#efe1dc"),
          kiWash: lesen("--color-ki-wash", "#e7eaea"),
          accent: lesen("--color-mensch", "#8a3a2c"),
        },
      });
    } catch {
      bild = null;
    }

    const titel = `${appTitel}: ${beruf.title}`;

    if (bild) {
      const datei = new File([bild], tx(`ki-berufs-puzzle-${beruf.slug}.png`, `ai-jobs-puzzle-${beruf.slug}.png`), {
        type: "image/png",
      });
      try {
        if (
          navigator.canShare &&
          navigator.canShare({ files: [datei] }) &&
          navigator.share
        ) {
          await navigator.share({ files: [datei], title: titel, text: kurztext });
          zuruecksetzenNach("geteilt");
          return;
        }
      } catch {
        // Abgebrochen oder nicht unterstützt – Download versuchen.
      }
      try {
        const objektUrl = URL.createObjectURL(bild);
        const a = document.createElement("a");
        a.href = objektUrl;
        a.download = tx(`ki-berufs-puzzle-${beruf.slug}.png`, `ai-jobs-puzzle-${beruf.slug}.png`);
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objektUrl);
        zuruecksetzenNach("heruntergeladen");
        return;
      } catch {
        // Auch das ging schief – auf Text-Teilen zurückfallen.
      }
    }

    const text = zusammenfassungText();
    try {
      if (navigator.share) {
        await navigator.share({ title: titel, text });
        return;
      }
    } catch {
      // Nutzer:in hat Teilen abgebrochen – dann Zwischenablage versuchen.
    }
    try {
      await navigator.clipboard.writeText(text);
      zuruecksetzenNach("kopiert");
    } catch {
      zuruecksetzenNach("fehler");
    }
  };

  return (
    <div className="space-y-14">
      <header>
        <p className="font-prose text-sm text-ink-2">
          {tx("Ergebnis:", "Result:")} {beruf.title}
        </p>
        <p className="mt-3 font-display text-[clamp(1.8rem,4.5vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink">
          {tx("", "You sorted ")}
          <span className="tnum">{richtig}</span> {tx("von", "of")}{" "}
          <span className="tnum">{eindeutig}</span> {tx("eindeutigen Aufgaben hast du wie das Modell sortiert.", "clear tasks the way the model did.")}
        </p>
        <p className="prose-text mt-3 text-ink">
          {abweichungen === 0
            ? tx("Bei keiner eindeutigen Aufgabe lagst du anders.", "You didn't differ on any clear task.")
            : tx(`Bei ${abweichungen} ${
                abweichungen === 1 ? "eindeutigen Aufgabe" : "eindeutigen Aufgaben"
              } lagst du anders.`, `You differed on ${abweichungen} ${
                abweichungen === 1 ? "clear task" : "clear tasks"
              }.`)}{" "}
          {tx("Übereinstimmung:", "Agreement:")} <span className="tnum">{genauigkeit}%</span>.
          {grenzfaelle > 0 && (
            <>
              {" "}
              {grenzfaelle === 1
                ? tx("1 weitere Aufgabe war ein echter Grenzfall", "1 more task was a real borderline case")
                : tx(`${grenzfaelle} weitere Aufgaben waren echte Grenzfälle`, `${grenzfaelle} more tasks were real borderline cases`)}
              {tx(". Grenzfälle zählen wir gar nicht erst als richtig oder falsch, denn da ist beides gut vertretbar.", ". We don't count borderline cases as right or wrong at all, because both answers make sense there.")}
            </>
          )}
        </p>
      </header>

      <section>
        <RiskGauge
          value={risiko}
          compareValue={userPct}
          modelLabel={STUFE_TEXT[stufe]}
          userLabel={STUFE_TEXT[risikoStufeInListe(userPct, alleWerte)]}
          size="lg"
        />
        <p className="prose-text mt-3 text-ink">
          {tx("Du hast", "You gave")} <span className="tnum">{userMaschine}</span> {tx("von", "of")}{" "}
          <span className="tnum">{total}</span> {tx("Aufgaben der KI zugeordnet. Über alle Aufgaben gemittelt schätzt das Modell", "tasks to AI. Averaged over all tasks, the model rates")}{" "}
          <span className="font-semibold">{beruf.title}</span> {tx("als", "as")}{" "}
          <span className="font-semibold">{tx("", "“")}{STUFE_TEXT[stufe]}{tx("", "”")}</span>{" "}
          {tx("ein, im Vergleich zu den anderen Berufen.", "compared with the other jobs.")}
        </p>
        <p className="mt-4 border-l-2 border-akzent pl-4 font-prose text-[0.95rem] leading-relaxed text-ink-2">
          {tx("„KI kann das“ heißt nicht „KI macht das“. Ob eine Aufgabe wirklich automatisiert wird, hängt an Kosten, Recht und Verantwortung. Und daran, ob Menschen das überhaupt wollen. Meist verschwindet nicht der Beruf, sondern der Aufgabenmix verschiebt sich.", "“AI can do it” doesn't mean “AI does it”. Whether a task is really automated depends on costs, law and responsibility. And on whether people want that at all. Usually the job doesn't disappear, the mix of tasks shifts.")}
        </p>
      </section>

      {groessteAbweichung && (
        <section className="max-w-[46rem] rounded-[5px] border-2 border-miss/40 bg-miss-wash p-4">
          <p className="text-sm font-semibold text-miss">
            {tx("Deine größte Abweichung", "Where you differed most")}
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-ink">
            {groessteAbweichung.title}
          </p>
          <p className="mt-1 text-sm text-ink">
            {tx("Du:", "You:")} {ZONE_TEXT[userZuordnung[groessteAbweichung.id]]} {tx("· Modell:", "· Model:")}{" "}
            {ZONE_TEXT[modellZuordnung(groessteAbweichung)]}
          </p>
          <p className="mt-1.5 font-prose text-[0.95rem] leading-relaxed text-ink-2">
            {groessteAbweichung.warum}
          </p>
        </section>
      )}

      <details open={!listeZugeklappt} className="group">
        <summary className="flex cursor-pointer list-none items-baseline justify-between border-b-2 border-ink pb-2">
          <h2 className="font-display text-[1.4rem] font-semibold text-ink">
            {tx("Aufgabe für Aufgabe", "Task by task")}
          </h2>
          <span className="text-sm text-ink-2 group-open:hidden">
            {tx(`Alle ${total} anzeigen`, `Show all ${total}`)}{!statFehler && tx(" · mit „Wie andere sortiert haben“", " · with “How others sorted”")}
          </span>
        </summary>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ok">
            <span aria-hidden="true">✓</span>
            <span className="tnum">{richtig}</span> {tx("übereinstimmend", "same as you")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-miss">
            <span aria-hidden="true">✗</span>
            <span className="tnum">{abweichungen}</span> {tx("anders eingeschätzt", "rated differently")}
          </span>
          {grenzfaelle > 0 && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink-2">
              <span aria-hidden="true">•</span>
              <span className="tnum">{grenzfaelle}</span> {grenzfaelle === 1 ? tx("Grenzfall", "borderline case") : tx("Grenzfälle", "borderline cases")} {tx("(zählt nicht)", "(doesn't count)")}
            </span>
          )}
        </div>

        {!statFehler && (
          <p className="mt-3 max-w-[46rem] text-sm leading-relaxed text-ink-2">
            {tx("Die Spalte „Alle bisher“ zeigt, wie alle Menschen sortiert haben, die dieses Puzzle schon gemacht haben", "The column “Everyone so far” shows how everyone who has done this puzzle sorted")}
            {statistik && statistik.n > 0 && (
              <>
                {" "}
                (<span className="tnum">{statistik.n.toLocaleString(tx("de-DE", "en-US"))}</span>{" "}
                {statistik.n === 1 ? tx("Person", "person") : tx("Personen", "people")})
              </>
            )}
            {tx(". Deine Zuordnung und deine Gründe zählen anonym mit: ohne Namen, ohne Konto, ohne Freitext.", ". Your sorting and your reasons count anonymously: no name, no account, no free text.")}
          </p>
        )}

        <ul className="mt-4 space-y-2.5">
          {beruf.tasks.map((task) => {
            const deine = userZuordnung[task.id];
            const modell = modellZuordnung(task);
            const grenz = istGrenzfall(task.kiEignung);
            const ok = deine === modell;
            // Grenzfälle sind bewusst neutral (grau) statt rot/grün – hier
            // gibt es keine "richtige" Antwort, die man verfehlen könnte.
            const status: "ok" | "miss" | "grenzfall" = grenz
              ? "grenzfall"
              : ok
                ? "ok"
                : "miss";
            const STATUS_STYLE = {
              ok: "border-ok/40 bg-ok-wash",
              miss: "border-miss/40 bg-miss-wash",
              grenzfall: "border-rule bg-paper-2",
            } as const;
            const STATUS_TEXT_COLOR = {
              ok: "text-ok",
              miss: "text-miss",
              grenzfall: "text-ink-2",
            } as const;
            const STATUS_ICON = { ok: "✓", miss: "✗", grenzfall: "•" } as const;
            const taskStat = statistik?.tasks[task.id];
            const stimmen = statistik
              ? (taskStat?.ki ?? 0) + (taskStat?.mensch ?? 0)
              : null;
            const kiPct =
              taskStat && stimmen
                ? Math.round((taskStat.ki / stimmen) * 100)
                : 0;
            const STATUS_LABEL = {
              ok: tx("stimmt überein", "matches"),
              miss: "anders",
              grenzfall: tx("Grenzfall", "Borderline case"),
            } as const;
            return (
              <li
                key={task.id}
                className={`rounded-[5px] border-2 p-3.5 ${STATUS_STYLE[status]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[0.95rem] font-semibold leading-snug text-ink">
                    {task.title}
                    <span className="ml-2 text-sm font-normal text-ink-2">
                      {CATEGORY_LABELS[task.category]}
                      {task.kontext === "studium" && tx(" · im Studium", " · during your studies")}
                      {task.kontext === "beruf" && tx(" · im Beruf danach", " · in the job afterward")}
                    </span>
                    {task.ueberraschend && (
                      <span className="ml-2 rounded-[5px] bg-paper px-1.5 py-0.5 text-sm font-semibold text-ink-2 ring-1 ring-rule">
                        {tx("Überraschend", "Surprising")}
                      </span>
                    )}
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold ${STATUS_TEXT_COLOR[status]}`}
                  >
                    <span aria-hidden="true">{STATUS_ICON[status]}</span>
                    <span className="hidden sm:inline">
                      {STATUS_LABEL[status]}
                    </span>
                  </span>
                </div>

                <div
                  className={`mt-2.5 grid gap-3 text-sm ${statFehler ? "grid-cols-2" : "grid-cols-3"}`}
                >
                  <span>
                    <span className="block text-sm text-ink-2">{tx("Deine Wahl", "Your choice")}</span>
                    <span
                      className={
                        status === "miss"
                          ? "font-semibold text-miss"
                          : "text-ink"
                      }
                    >
                      {deine ? ZONE_TEXT[deine] : "—"}
                    </span>
                  </span>
                  <span>
                    <span className="block text-sm text-ink-2">{tx("Modell", "Model")}</span>
                    <span className="text-ink">{ZONE_TEXT[modell]}</span>
                  </span>
                  {!statFehler && (
                    <span>
                      <span className="block text-sm text-ink-2">
                        {tx("Alle bisher", "Everyone so far")}
                      </span>
                      {stimmen === null ? (
                        <span className="text-ink-2">…</span>
                      ) : stimmen < MIN_STIMMEN ? (
                        <span className="text-sm text-ink-2">
                          {tx("noch zu wenige", "too few so far")}
                        </span>
                      ) : (
                        <span className="text-ink">
                          <span className="tnum font-semibold">{kiPct}%</span>{" "}
                          {tx("KI", "AI")}
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 border-t-2 border-ink/10 pt-2.5 font-prose text-[0.95rem] text-ink-2">
                  {konfidenzLabel(task.kiEignung)}
                </p>
                <p className="mt-1.5 font-prose text-[0.95rem] leading-relaxed text-ink-2">
                  {task.warum}
                </p>

                {deine && !statFehler && (
                  <div className="mt-3 border-t-2 border-ink/10 pt-2.5">
                    <p className="text-sm text-ink-2">
                      {tx("Warum hast du „", "Why did you choose “")}{ZONE_TEXT[deine]}{tx("“ gewählt?", "”?")}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {GRUENDE[deine].map((g) => {
                        const aktiv = grundWahl[task.id] === g.id;
                        const anzahl = taskStat?.gruende[g.id] ?? 0;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            aria-pressed={aktiv}
                            onClick={() => waehleGrund(task.id, g.id)}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-[7px] border-2 px-3 py-1 text-sm transition-colors ${
                              aktiv
                                ? "border-ink bg-ink text-paper"
                                : "border-rule bg-paper text-ink hover:border-ink"
                            }`}
                          >
                            {g.label}
                            {anzahl > 0 && (
                              <span
                                className={`tnum ${aktiv ? "text-paper/70" : "text-ink-2"}`}
                              >
                                {anzahl}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </details>

      <section className="max-w-[46rem]">
        <h2 className="font-display text-[1.4rem] font-semibold text-ink">
          {tx("Wie es weitergeht", "Where this is heading")}
        </h2>
        <p className="prose-text mt-2 text-ink">{beruf.zukunftsausblick}</p>
      </section>

      <section className="max-w-[46rem]">
        <h2 className="font-display text-[1.4rem] font-semibold text-ink">
          {tx("Was menschlich wichtig bleibt", "What stays important for people")}
        </h2>
        <ul className="prose-text mt-2 space-y-1.5 text-ink">
          {beruf.tippsMenschlich.map((tipp) => (
            <li key={tipp} className="flex gap-2.5">
              <span className="relative top-[0.55em] h-2 w-2 shrink-0 rounded-full bg-akzent" />
              <span>{tipp}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="max-w-[46rem] space-y-8">
        <Quellen quellen={beruf.quellen} />
        <Disclaimer />
      </div>

      <KlassencodeBox
        einheit={beruf}
        userZuordnung={userZuordnung}
        art={puzzleBasePath === "/studium" ? "studium" : "beruf"}
      />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-rule pt-6 text-sm">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent hover:decoration-akzent"
        >
          {tx("Nochmal sortieren", "Sort again")}
        </button>
        <Link
          href={alleHref}
          className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent hover:decoration-akzent"
        >
          {alleLabel}
        </Link>
        <Link
          href={vergleichHref}
          className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent hover:decoration-akzent"
        >
          {vergleichLabel}
        </Link>
        {nextSlug && (
          <Link
            href={`${puzzleBasePath}/${nextSlug}`}
            className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:text-akzent hover:decoration-akzent"
          >
            {naechstesLabel}
          </Link>
        )}
        <button
          type="button"
          onClick={handleExport}
          className="ml-auto inline-flex items-center gap-2 rounded-[7px] border-2 border-ink px-4 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <line
              x1="5"
              y1="10"
              x2="15"
              y2="5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="5"
              y1="10"
              x2="15"
              y2="15"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <rect
              x="1.5"
              y="7.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <rect
              x="12.5"
              y="1.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <rect
              x="12.5"
              y="11.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          {exportStatus === "geteilt"
            ? tx("Geteilt ✓", "Shared ✓")
            : exportStatus === "heruntergeladen"
              ? tx("Bild gespeichert ✓", "Image saved ✓")
              : exportStatus === "kopiert"
                ? tx("In Zwischenablage kopiert ✓", "Copied to the clipboard ✓")
                : exportStatus === "fehler"
                  ? tx("Teilen fehlgeschlagen", "Sharing failed")
                  : tx("Ergebnis teilen", "Share result")}
        </button>
      </div>
    </div>
  );
}
