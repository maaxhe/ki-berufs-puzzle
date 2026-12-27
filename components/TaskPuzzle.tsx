"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
  type ScreenReaderInstructions,
} from "@dnd-kit/core";
import type { PuzzleEinheit, UserZuordnung } from "@/types";
import DropZone, { type ZoneId } from "./DropZone";
import TaskCard from "./TaskCard";
import ErgebnisView from "./ErgebnisView";
import SchnellRunde from "./SchnellRunde";
import Disclaimer from "./Disclaimer";
import Quellen from "./Quellen";
import Legend from "./Legend";
import { tx } from "@/lib/sprache";

type SlotMap = Record<string, ZoneId>;

const ZONE_NAME: Record<ZoneId, string> = {
  offen: tx("Noch nicht sortiert", "Not sorted yet"),
  mensch: tx("Bleibt beim Menschen", "Stays with people"),
  ki: tx("KI kann das übernehmen", "AI can take this over"),
};

const screenReaderInstructions: ScreenReaderInstructions = {
  draggable:
    tx("Aufgabe mit den Pfeiltasten auf eine der beiden Spalten ziehen. Mit der Leertaste oder Enter aufnehmen und wieder ablegen, mit Escape abbrechen.", "Use the arrow keys to move a task to one of the two columns. Pick it up and put it down with the space bar or Enter, cancel with Escape."),
};

function DraggableTask({
  taskId,
  beruf,
  selected,
  onTap,
  animate,
  index,
}: {
  taskId: string;
  beruf: PuzzleEinheit;
  selected: boolean;
  onTap: () => void;
  animate: boolean;
  index: number;
}) {
  const task = beruf.tasks.find((t) => t.id === taskId)!;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: taskId,
  });

  return (
    <div
      className={animate ? "slip-in" : undefined}
      style={animate ? { animationDelay: `${index * 45}ms` } : undefined}
    >
      <TaskCard
        ref={setNodeRef}
        task={task}
        selected={selected}
        dragging={isDragging}
        onClick={(e) => {
          e.stopPropagation();
          onTap();
        }}
        {...attributes}
        {...listeners}
      />
    </div>
  );
}

export default function TaskPuzzle({
  beruf,
  alleBerufe,
  zurueckHref = "/",
  zurueckLabel = tx("Alle Berufe", "All jobs"),
  vergleichHref = "/vergleich",
  vergleichLabel = tx("Berufe im Vergleich", "Comparing jobs"),
  appTitel = tx("KI-Berufs-Puzzle", "AI Jobs Puzzle"),
  puzzleBasePath = "/puzzle",
  naechstesLabel = tx("Nächster Beruf", "Next job"),
  zusatz,
}: {
  beruf: PuzzleEinheit;
  alleBerufe: PuzzleEinheit[];
  /** Link zurück zur Übersichtsliste dieses Reiters. */
  zurueckHref?: string;
  zurueckLabel?: string;
  /** Link zur Vergleichsseite dieses Reiters. */
  vergleichHref?: string;
  vergleichLabel?: string;
  appTitel?: string;
  /** Basis-Route dieses Reiters für den "Nächster Beruf/Studiengang"-Link. */
  puzzleBasePath?: string;
  naechstesLabel?: string;
  /** Zusatzinhalt (z. B. Praxisfall), unter Puzzle und Ergebnis. */
  zusatz?: ReactNode;
}) {
  const storageKey = `puzzle:${beruf.slug}`;

  const [slots, setSlots] = useState<SlotMap>(() => {
    const initial: SlotMap = {};
    beruf.tasks.forEach((t) => {
      initial[t.id] = "offen";
    });
    return initial;
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [view, setView] = useState<"puzzle" | "ergebnis">("puzzle");
  const [modus, setModus] = useState<"schnell" | "alle">("schnell");
  const [restored, setRestored] = useState(false);
  const [justMounted, setJustMounted] = useState(true);

  // Zuordnung aus sessionStorage wiederherstellen (überlebt Reload). Bewusst
  // im Effect, damit Server- und Client-Render identisch mit "offen" starten.
  useEffect(() => {
    let restoredSlots: SlotMap | null = null;
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        const next: SlotMap = {};
        beruf.tasks.forEach((t) => {
          const v = parsed[t.id];
          next[t.id] = v === "ki" || v === "mensch" ? v : "offen";
        });
        restoredSlots = next;
      }
    } catch {
      // sessionStorage nicht verfügbar – ignorieren
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (restoredSlots) setSlots(restoredSlots);
    setRestored(true);
  }, [storageKey, beruf.tasks]);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(slots));
    } catch {
      // ignorieren
    }
  }, [slots, restored, storageKey]);

  // Der einmalige Ladeeffekt der Zettel läuft nur kurz nach dem Mounten.
  useEffect(() => {
    const t = window.setTimeout(() => setJustMounted(false), 700);
    return () => window.clearTimeout(t);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 8 },
    }),
    useSensor(KeyboardSensor),
  );

  const total = beruf.tasks.length;
  const zugeordnet = beruf.tasks.filter((t) => slots[t.id] !== "offen").length;
  const alleZugeordnet = zugeordnet === total;

  const tasksIn = (zone: ZoneId) =>
    beruf.tasks.filter((t) => slots[t.id] === zone);

  const [liveMessage, setLiveMessage] = useState("");

  const taskTitle = (taskId: string) =>
    beruf.tasks.find((t) => t.id === taskId)?.title ?? taskId;

  const handleDragStart = (event: DragStartEvent) =>
    setActiveId(String(event.active.id));

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;
    const zone = over.id as ZoneId;
    setSlots((prev) => ({ ...prev, [String(active.id)]: zone }));
    setSelectedId(null);
    setLiveMessage(tx(`${taskTitle(String(active.id))} einsortiert bei „${ZONE_NAME[zone]}“.`, `${taskTitle(String(active.id))} sorted into “${ZONE_NAME[zone]}”.`));
  };

  const handleTaskTap = (taskId: string) => {
    const current = slots[taskId];
    if (current !== "offen") {
      setSlots((prev) => ({ ...prev, [taskId]: "offen" }));
      setSelectedId(null);
      setLiveMessage(tx(`${taskTitle(taskId)} zurück zu „Noch nicht sortiert“.`, `${taskTitle(taskId)} moved back to “Not sorted yet”.`));
      return;
    }
    setSelectedId((cur) => (cur === taskId ? null : taskId));
  };

  const handleZoneClick = (zone: ZoneId) => {
    if (!selectedId) return;
    setSlots((prev) => ({ ...prev, [selectedId]: zone }));
    setLiveMessage(tx(`${taskTitle(selectedId)} einsortiert bei „${ZONE_NAME[zone]}“.`, `${taskTitle(selectedId)} sorted into “${ZONE_NAME[zone]}”.`));
    setSelectedId(null);
  };

  const announcements: Announcements = {
    onDragStart({ active }) {
      return tx(`${taskTitle(String(active.id))} aufgenommen.`, `Picked up ${taskTitle(String(active.id))}.`);
    },
    onDragOver({ active, over }) {
      if (!over) return undefined;
      return tx(`${taskTitle(String(active.id))} über „${ZONE_NAME[over.id as ZoneId]}“.`, `${taskTitle(String(active.id))} over “${ZONE_NAME[over.id as ZoneId]}”.`);
    },
    onDragEnd({ active, over }) {
      if (!over) return tx(`${taskTitle(String(active.id))} nicht abgelegt.`, `${taskTitle(String(active.id))} not dropped.`);
      return tx(`${taskTitle(String(active.id))} einsortiert bei „${ZONE_NAME[over.id as ZoneId]}“.`, `${taskTitle(String(active.id))} sorted into “${ZONE_NAME[over.id as ZoneId]}”.`);
    },
    onDragCancel({ active }) {
      return tx(`Verschieben von ${taskTitle(String(active.id))} abgebrochen.`, `Moving ${taskTitle(String(active.id))} canceled.`);
    },
  };

  const resetPuzzle = () => {
    const cleared: SlotMap = {};
    beruf.tasks.forEach((t) => {
      cleared[t.id] = "offen";
    });
    setSlots(cleared);
    setSelectedId(null);
    setView("puzzle");
  };

  const userZuordnung: UserZuordnung = useMemo(() => {
    const result: UserZuordnung = {};
    beruf.tasks.forEach((t) => {
      const slot = slots[t.id];
      if (slot === "ki" || slot === "mensch") result[t.id] = slot;
    });
    return result;
  }, [slots, beruf.tasks]);

  const activeTask = activeId
    ? beruf.tasks.find((t) => t.id === activeId)
    : undefined;

  if (view === "ergebnis") {
    return (
      <div className="mx-auto max-w-[64rem] px-4 py-14 sm:px-4 sm:py-16">
        <ErgebnisView
          beruf={beruf}
          userZuordnung={userZuordnung}
          alleBerufe={alleBerufe}
          onRetry={resetPuzzle}
          alleHref={zurueckHref}
          alleLabel={zurueckLabel}
          vergleichHref={vergleichHref}
          vergleichLabel={vergleichLabel}
          appTitel={appTitel}
          puzzleBasePath={puzzleBasePath}
          naechstesLabel={naechstesLabel}
          listeZugeklappt={modus === "schnell"}
        />
        {zusatz}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[64rem] px-4 pt-14 pb-10 sm:px-4 sm:pt-16">
      <Link
        href={zurueckHref}
        className="font-prose text-sm text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-akzent hover:decoration-akzent"
      >
        {zurueckLabel}
      </Link>

      <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.015em] text-ink">
        {beruf.title}
      </h1>
      <p className="prose-text mt-3 text-ink">
        {modus === "schnell"
          ? tx("Wer macht diese Aufgabe in Zukunft, Mensch oder KI? Entscheide Karte für Karte. Danach siehst du sofort, was das Modell dazu sagt.", "Who will do this task in the future, a person or AI? Decide card by card. Then you see right away what the model says.")
          : tx("Zieh jede Aufgabe in die Spalte, die besser passt. Auf dem Handy kannst du auch erst die Aufgabe antippen und dann die Spalte.", "Drag each task into the column that fits better. On a phone you can also tap the task first and then the column.")}
      </p>

      <div className="mt-6">
        <Legend />
      </div>

      <div className="mt-4 flex gap-1 text-sm" role="group" aria-label={tx("Modus", "Mode")}>
        {(
          [
            ["schnell", tx("Schnellrunde", "Quick round")],
            ["alle", tx("Alle Karten auf einmal", "All cards at once")],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={modus === id}
            onClick={() => {
              setModus(id);
              setSelectedId(null);
            }}
            className={`min-h-11 rounded-[7px] border-2 px-4 py-1.5 text-base font-semibold transition-colors ${
              modus === id
                ? "border-ink bg-ink text-paper"
                : "border-rule text-ink hover:border-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {modus === "alle" && (
        <p className="mt-4 max-w-[46rem] rounded-[5px] border-2 border-rule bg-paper-2 px-3 py-2.5 text-sm text-ink sm:hidden">
          <span className="font-semibold">{tx("So sortierst du auf dem Handy:", "How to sort on a phone:")}</span>{" "}
          {tx("Entweder", "Either")} <span className="font-semibold">{tx("Karte antippen", "tap a card")}</span>{tx(", dann", ", then")}{" "}
          <span className="font-semibold">{tx("Spalte antippen", "tap a column")}</span>{tx(". Oder du ziehst die Karte direkt mit dem Finger in die Spalte.", ". Or drag the card straight into the column with your finger.")}
        </p>
      )}

      {selectedId && (
        <p
          role="status"
          className="mt-6 rounded-[5px] border-2 border-rule bg-paper-2 px-3 py-2 text-sm text-ink"
        >
          {tx("Aufgabe ausgewählt. Tipp jetzt auf eine der beiden Spalten.", "Task selected. Now tap one of the two columns.")}
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>

      {modus === "schnell" ? (
        <SchnellRunde
          beruf={beruf}
          slots={slots}
          onAnswer={(taskId, zone) =>
            setSlots((prev) => ({ ...prev, [taskId]: zone }))
          }
          onFinish={() => setView("ergebnis")}
        />
      ) : (
        <>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        accessibility={{ announcements, screenReaderInstructions }}
      >
        <div className="mt-8 space-y-4">
          <DropZone
            id="offen"
            title={tx("Noch nicht sortiert", "Not sorted yet")}
            hint={tx("Alle Aufgaben starten hier.", "All tasks start here.")}
            count={tasksIn("offen").length}
            onZoneClick={() => handleZoneClick("offen")}
          >
            {tasksIn("offen").length === 0 ? (
              <p className="py-1 font-prose text-sm text-ink-2">
                {tx("Alles sortiert.", "Everything sorted.")}
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {tasksIn("offen").map((task, i) => (
                  <DraggableTask
                    key={task.id}
                    taskId={task.id}
                    beruf={beruf}
                    selected={selectedId === task.id}
                    onTap={() => handleTaskTap(task.id)}
                    animate={justMounted}
                    index={i}
                  />
                ))}
              </div>
            )}
          </DropZone>

          <div className="grid gap-4 md:grid-cols-2">
            <DropZone
              id="mensch"
              title={tx("Bleibt beim Menschen", "Stays with people")}
              hint={tx("Präsenz, Beziehung, Urteil oder Verantwortung stehen im Mittelpunkt.", "Presence, relationships, judgment or responsibility are at the center.")}
              count={tasksIn("mensch").length}
              onZoneClick={() => handleZoneClick("mensch")}
            >
              {tasksIn("mensch").map((task, i) => (
                <DraggableTask
                  key={task.id}
                  taskId={task.id}
                  beruf={beruf}
                  selected={selectedId === task.id}
                  onTap={() => handleTaskTap(task.id)}
                  animate={false}
                  index={i}
                />
              ))}
            </DropZone>

            <DropZone
              id="ki"
              title={tx("KI kann das übernehmen", "AI can take this over")}
              hint={tx("Software kann große Teile davon heute schon erledigen.", "Software can already do large parts of these today.")}
              count={tasksIn("ki").length}
              onZoneClick={() => handleZoneClick("ki")}
            >
              {tasksIn("ki").map((task, i) => (
                <DraggableTask
                  key={task.id}
                  taskId={task.id}
                  beruf={beruf}
                  selected={selectedId === task.id}
                  onTap={() => handleTaskTap(task.id)}
                  animate={false}
                  index={i}
                />
              ))}
            </DropZone>
          </div>
        </div>

        <DragOverlay>
          {activeTask ? (
            <TaskCard task={activeTask} className="rotate-[-2deg] shadow-none" />
          ) : null}
        </DragOverlay>
      </DndContext>

      <div className="sticky bottom-0 z-10 mt-12 -mx-5 border-t-2 border-rule bg-paper px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 sm:-mx-8 sm:px-8">
        <div className="flex items-center gap-4">
          <div className="relative hidden h-px flex-1 bg-rule sm:block">
            <span
              className="absolute inset-y-0 left-0 bg-ink transition-all"
              style={{ width: `${(zugeordnet / total) * 100}%` }}
            />
          </div>
          <span className="tnum shrink-0 text-sm text-ink-2">
            {zugeordnet} / {total} {tx("sortiert", "sorted")}
          </span>
          <button
            type="button"
            disabled={!alleZugeordnet}
            onClick={() => setView("ergebnis")}
            className="ml-auto shrink-0 rounded-[7px] border-[3px] border-ink bg-ink px-5 py-2.5 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink disabled:cursor-not-allowed disabled:border-2 disabled:border-rule disabled:bg-transparent disabled:text-ink-2 sm:ml-0"
          >
            {tx("Ergebnis ansehen", "See the result")}
          </button>
        </div>
      </div>
        </>
      )}

      {zusatz}

      <details className="mt-12 max-w-[46rem] border-t-2 border-rule pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink-2 hover:text-ink">
          {tx("Woher kommen die Werte?", "Where do the values come from?")}
        </summary>
        <div className="mt-4 space-y-4">
          <Disclaimer />
          <Quellen quellen={beruf.quellen} compact />
        </div>
      </details>
    </div>
  );
}
