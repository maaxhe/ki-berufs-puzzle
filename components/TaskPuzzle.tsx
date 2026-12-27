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

type SlotMap = Record<string, ZoneId>;

const ZONE_NAME: Record<ZoneId, string> = {
  offen: "Noch nicht sortiert",
  mensch: "Bleibt beim Menschen",
  ki: "KI kann das übernehmen",
};

const screenReaderInstructions: ScreenReaderInstructions = {
  draggable:
    "Aufgabe mit den Pfeiltasten auf eine der beiden Spalten ziehen. Mit der Leertaste oder Enter aufnehmen und wieder ablegen, mit Escape abbrechen.",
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
  zurueckLabel = "Alle Berufe",
  vergleichHref = "/vergleich",
  vergleichLabel = "Berufe im Vergleich",
  appTitel = "KI-Berufs-Puzzle",
  puzzleBasePath = "/puzzle",
  naechstesLabel = "Nächster Beruf",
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
    setLiveMessage(`${taskTitle(String(active.id))} einsortiert bei „${ZONE_NAME[zone]}“.`);
  };

  const handleTaskTap = (taskId: string) => {
    const current = slots[taskId];
    if (current !== "offen") {
      setSlots((prev) => ({ ...prev, [taskId]: "offen" }));
      setSelectedId(null);
      setLiveMessage(`${taskTitle(taskId)} zurück zu „Noch nicht sortiert“.`);
      return;
    }
    setSelectedId((cur) => (cur === taskId ? null : taskId));
  };

  const handleZoneClick = (zone: ZoneId) => {
    if (!selectedId) return;
    setSlots((prev) => ({ ...prev, [selectedId]: zone }));
    setLiveMessage(`${taskTitle(selectedId)} einsortiert bei „${ZONE_NAME[zone]}“.`);
    setSelectedId(null);
  };

  const announcements: Announcements = {
    onDragStart({ active }) {
      return `${taskTitle(String(active.id))} aufgenommen.`;
    },
    onDragOver({ active, over }) {
      if (!over) return undefined;
      return `${taskTitle(String(active.id))} über „${ZONE_NAME[over.id as ZoneId]}“.`;
    },
    onDragEnd({ active, over }) {
      if (!over) return `${taskTitle(String(active.id))} nicht abgelegt.`;
      return `${taskTitle(String(active.id))} einsortiert bei „${ZONE_NAME[over.id as ZoneId]}“.`;
    },
    onDragCancel({ active }) {
      return `Verschieben von ${taskTitle(String(active.id))} abgebrochen.`;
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
          ? "Wer macht diese Aufgabe in Zukunft, Mensch oder KI? Entscheide Karte für Karte. Danach siehst du sofort, was das Modell dazu sagt."
          : "Zieh jede Aufgabe in die Spalte, die besser passt. Auf dem Handy kannst du auch erst die Aufgabe antippen und dann die Spalte."}
      </p>

      <div className="mt-6">
        <Legend />
      </div>

      <div className="mt-4 flex gap-1 text-sm" role="group" aria-label="Modus">
        {(
          [
            ["schnell", "Schnellrunde"],
            ["alle", "Alle Karten auf einmal"],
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
          <span className="font-semibold">So sortierst du auf dem Handy:</span>{" "}
          Entweder <span className="font-semibold">Karte antippen</span>, dann{" "}
          <span className="font-semibold">Spalte antippen</span>. Oder du ziehst die
          Karte direkt mit dem Finger in die Spalte.
        </p>
      )}

      {selectedId && (
        <p
          role="status"
          className="mt-6 rounded-[5px] border-2 border-rule bg-paper-2 px-3 py-2 text-sm text-ink"
        >
          Aufgabe ausgewählt. Tipp jetzt auf eine der beiden Spalten.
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
            title="Noch nicht sortiert"
            hint="Alle Aufgaben starten hier."
            count={tasksIn("offen").length}
            onZoneClick={() => handleZoneClick("offen")}
          >
            {tasksIn("offen").length === 0 ? (
              <p className="py-1 font-prose text-sm text-ink-2">
                Alles sortiert.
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
              title="Bleibt beim Menschen"
              hint="Präsenz, Beziehung, Urteil oder Verantwortung stehen im Mittelpunkt."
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
              title="KI kann das übernehmen"
              hint="Software kann große Teile davon heute schon erledigen."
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
            {zugeordnet} / {total} sortiert
          </span>
          <button
            type="button"
            disabled={!alleZugeordnet}
            onClick={() => setView("ergebnis")}
            className="ml-auto shrink-0 rounded-[7px] border-[3px] border-ink bg-ink px-5 py-2.5 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink disabled:cursor-not-allowed disabled:border-2 disabled:border-rule disabled:bg-transparent disabled:text-ink-2 sm:ml-0"
          >
            Ergebnis ansehen
          </button>
        </div>
      </div>
        </>
      )}

      {zusatz}

      <details className="mt-12 max-w-[46rem] border-t-2 border-rule pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink-2 hover:text-ink">
          Woher kommen die Werte?
        </summary>
        <div className="mt-4 space-y-4">
          <Disclaimer />
          <Quellen quellen={beruf.quellen} compact />
        </div>
      </details>
    </div>
  );
}
