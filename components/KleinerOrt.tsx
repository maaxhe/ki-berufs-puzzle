"use client";

import { useRef, useState } from "react";
import { orte } from "@/data/orte";
import OrtBild, { type Wer } from "./OrtBild";
import { tx } from "@/lib/sprache";

const WER: { id: Wer; label: string }[] = [
  { id: "mensch", label: tx("Ein Mensch", "A person") },
  { id: "zusammen", label: tx("Beide zusammen", "Both together") },
  { id: "maschine", label: tx("Eine Maschine", "A machine") },
];
const ZAHL = tx(["keine", "eine", "zwei", "drei", "vier", "fünf", "alle sechs"], ["none", "one", "two", "three", "four", "five", "all six"]);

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
      <h2 className="stufen-titel">{tx("Wer macht was?", "Who does what?")}</h2>
      <p className="prose-text mt-3 text-ink">{ort.einstieg}</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={tx("Ort wählen", "Choose a place")}>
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
          <div className="ort-wer" role="group" aria-label={tx("Wer macht das?", "Who does this?")}>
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
              {tx("Nächste Aufgabe", "Next task")}
            </button>
          )}
        </div>
      </div>

      {fertig && (
        <div className="ort-ende" role="status">
          <h3>{ort.id === "kueche" ? tx("So sieht eure Küche aus", "This is your kitchen") : tx("So sieht euer Hof aus", "This is your farm")}</h3>
          <p>
            {tx("Bei euch machen Menschen", "In your version, people do")} {ZAHL[zahl("mensch")]} {tx("der sechs Aufgaben allein und Maschinen", "of the six tasks alone and machines")} {ZAHL[zahl("maschine")]}{tx(". Zusammen machen sie", ". Together they do")} {ZAHL[zahl("zusammen")]}.
          </p>
          <p>
            <strong>{tx("Redet darüber:", "Talk about it:")}</strong> {ort.gespraech}
          </p>
          <button
            type="button"
            className="knopf hell"
            onClick={() => {
              setWahlen((v) => ({ ...v, [ortId]: {} }));
              setAktiv(0);
            }}
          >
            {tx("Noch einmal anders", "Try it another way")}
          </button>
        </div>
      )}
    </div>
  );
}
