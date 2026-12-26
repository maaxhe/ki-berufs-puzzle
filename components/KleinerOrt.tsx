"use client";

import { useRef, useState } from "react";
import { orte } from "@/data/orte";
import OrtBild, { type Wer } from "./OrtBild";

const WER: { id: Wer; label: string }[] = [
  { id: "mensch", label: "Ein Mensch" },
  { id: "zusammen", label: "Beide zusammen" },
  { id: "maschine", label: "Eine Maschine" },
];
const ZAHL = ["keine", "eine", "zwei", "drei", "vier", "fünf", "alle sechs"];

/** Klasse 5 und 6: ein gezeichneter Ort mit sechs Aufgaben. Nichts ist richtig oder falsch, und nichts wird gespeichert. */
export default function KleinerOrt() {
  const [ortId, setOrtId] = useState(orte[0].id);
  const [wahlen, setWahlen] = useState<Record<string, Record<string, Wer>>>({});
  const [aktiv, setAktiv] = useState(0);
  const karte = useRef<HTMLDivElement>(null);

  const ort = orte.find((o) => o.id === ortId)!;
  const wahl = wahlen[ortId] ?? {};
  const station = ort.stationen[aktiv];
  const fertig = ort.stationen.every((s) => wahl[s.id]);
  const zahl = (w: Wer) => ort.stationen.filter((s) => wahl[s.id] === w).length;
  const naechste = ort.stationen.findIndex((s, i) => i !== aktiv && !wahl[s.id]);

  const gehe = (i: number) => {
    setAktiv(i);
    karte.current?.focus({ preventScroll: true });
  };

  return (
    <div>
      <h2 className="stufen-titel">Wer macht was?</h2>
      <p className="prose-text mt-3 text-ink">{ort.einstieg}</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Ort wählen">
        {orte.map((o) => (
          <button
            key={o.id}
            type="button"
            className="chip"
            aria-pressed={o.id === ortId}
            onClick={() => {
              setOrtId(o.id);
              setAktiv(0);
            }}
          >
            {o.name}
          </button>
        ))}
      </div>

      <div className="ort">
        <div className="ort-bild">
          <OrtBild ort={ort} wahl={wahl} />
          {ort.stationen.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="ort-punkt"
              data-fertig={wahl[s.id] ? "" : undefined}
              aria-current={i === aktiv ? "step" : undefined}
              aria-label={`${i + 1}: ${s.titel}`}
              style={{ left: `${s.punkt[0] / 7.2}%`, top: `${s.punkt[1] / 4}%` }}
              onClick={() => gehe(i)}
            >
              <span>{wahl[s.id] ? "✓" : i + 1}</span>
            </button>
          ))}
        </div>

        <div className="ort-karte" ref={karte} tabIndex={-1}>
          <h3>{station.titel}</h3>
          <p>{station.frage}</p>
          <div className="ort-wer" role="group" aria-label="Wer macht das?">
            {WER.map((w) => (
              <button
                key={w.id}
                type="button"
                data-wer={w.id}
                aria-pressed={wahl[station.id] === w.id}
                onClick={() => setWahlen((v) => ({ ...v, [ortId]: { ...wahl, [station.id]: w.id } }))}
              >
                {w.label}
              </button>
            ))}
          </div>
          <div role="status">
            {wahl[station.id] && <p className="ort-dazu">{station.dazu}</p>}
          </div>
          {wahl[station.id] && naechste >= 0 && (
            <button type="button" className="knopf" onClick={() => gehe(naechste)}>
              Nächste Aufgabe
            </button>
          )}
        </div>
      </div>

      {fertig && (
        <div className="ort-ende" role="status">
          <h3>{ort.id === "kueche" ? "So sieht eure Küche aus" : "So sieht euer Hof aus"}</h3>
          <p>
            Bei euch machen Menschen {ZAHL[zahl("mensch")]} der sechs Aufgaben allein und Maschinen {ZAHL[zahl("maschine")]}. Zusammen machen
            sie {ZAHL[zahl("zusammen")]}.
          </p>
          <p>
            <strong>Redet darüber:</strong> {ort.gespraech}
          </p>
          <button
            type="button"
            className="knopf hell"
            onClick={() => {
              setWahlen((v) => ({ ...v, [ortId]: {} }));
              setAktiv(0);
            }}
          >
            Noch einmal anders
          </button>
        </div>
      )}
    </div>
  );
}
