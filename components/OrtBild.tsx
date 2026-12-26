import type { Ort } from "@/data/orte";

/** Tusche und Farben sind fest: Das Bild sieht in Hell und Dunkel gleich aus. */
const T = "#231c4a";
const strich = { stroke: T, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Kuh({ x, y, halsband = false, spiegeln = false }: { x: number; y: number; halsband?: boolean; spiegeln?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${spiegeln ? " scale(-1 1)" : ""}`} {...strich}>
      <path d="M8 44v26M20 46v24M62 46v24M74 44v26" fill="none" strokeWidth={6} />
      <path d="M2 14C-8 22-8 38-12 46" fill="none" />
      <path d="M4 12c10-8 58-10 70-2 8 6 8 28 0 36-14 6-58 6-70 0-8-8-8-26 0-34z" fill="#fff" />
      <path d="M18 9c12-4 22 2 20 12s-20 12-25 4-3-13 5-16zM52 30c8-5 20-2 21 6s-8 12-16 10-13-11-5-16z" fill={T} stroke="none" />
      <path d="M74 10l16-14c8-4 20 2 21 10l4 14c0 8-10 10-16 6l-16-2z" fill="#fff" />
      <path d="M92-4l-6-9M104-4l6-9" fill="none" />
      <path d="M101 14c8-3 14 0 14 6s-9 9-14 6-6-9 0-12z" fill="#f3b6b0" />
      <circle cx="99" cy="7" r="2.4" fill={T} stroke="none" />
      {halsband && <path d="M76 8l12 18" stroke="#ea425b" strokeWidth={6} />}
      <path d="M50 47c0 9 14 9 14 0z" fill="#f3b6b0" />
    </g>
  );
}

function Kueche() {
  return (
    <>
      <rect width="720" height="400" fill="#f6edda" />
      <path d="M0 262h720v138H0z" fill="#e2cfae" />
      <path d="M0 308h720M0 356h720M90 262l-50 138M210 262l-28 138M330 262l-8 138M450 262l14 138M570 262l36 138M680 262l56 138" stroke="#cdb68f" strokeWidth={2} fill="none" />
      <path d="M0 150h720" stroke="#e3d3b4" strokeWidth={2} />
      {/* Fenster */}
      <g {...strich}>
        <rect x="40" y="26" width="120" height="86" rx="6" fill="#bfe0f2" />
        <path d="M100 26v86M40 70h120" fill="none" />
        <path d="M34 114h132" strokeWidth={5} />
      </g>
      {/* Dunstabzug */}
      <path d="M206 0h64v42l26 34H180l26-34z" fill="#c9cfdb" {...strich} />
      {/* Allergie-Tafel */}
      <g {...strich}>
        <rect x="336" y="24" width="112" height="96" rx="6" fill="#3f6b57" />
        <path d="M352 46h30M352 64h44M352 82h36M352 100h26" stroke="#eaf3ec" fill="none" />
        <path d="M420 84c-9 0-13 8-10 15s17 8 21 1-1-16-11-16zM415 85c1-5 9-7 14-2" fill="#c98f4e" stroke="#eaf3ec" />
        <path d="M404 80l34 27" stroke="#ff9d8e" strokeWidth={4} />
      </g>
      {/* Regal */}
      <g {...strich}>
        <path d="M514 24h188v172H514z" fill="#d9a868" />
        <path d="M524 34h168v42H524zM524 86h168v44H524zM524 140h168v46H524z" fill="#a9763f" />
        <path d="M534 76V48h22v28zM560 76V44h22v32zM648 76V50h34v26z" fill="#f3d36b" />
        <path d="M536 130v-26h40v26zM582 130v-22h26v22z" fill="#ea8c6b" />
        <path d="M628 130c-6-18 4-26 14-26s22 8 16 26zM664 130c-4-14 3-20 10-20s14 6 11 20z" fill="#f4efe2" />
        <path d="M600 186v-32h20v32zM626 186v-32h20v32zM652 186v-32h20v32z" fill="#7fae52" />
      </g>
      {/* Zeile hinten */}
      <g {...strich}>
        <path d="M0 232h490v44H0z" fill="#fff" />
        <path d="M0 220h496v14H0z" fill="#b9b3d6" />
        <path d="M160 234v42M316 234v42" fill="none" />
        <rect x="176" y="242" width="124" height="28" rx="4" fill="#39325f" />
        <path d="M54 220h78l-6-9H60z" fill="#d9a868" />
        <path d="M66 210l26-6 4 6zM98 210l22-7 6 7z" fill="#ee8a3c" />
        <path d="M92 204l-6-5M120 203l7-4" stroke="#5c8f3a" strokeWidth={3} />
        <path d="M200 220v-26h72v26z" fill="#d6dbe6" />
        <path d="M196 194h80M200 204h-12M272 204h12" fill="none" />
        <path d="M222 184c-6-7 6-10 0-18M246 184c-6-7 6-10 0-18" stroke="#9b94bd" fill="none" />
        <path d="M352 220v-7h70v7z" fill="#fff" />
      </g>
      {/* Ausgabe vorn */}
      <g {...strich}>
        <path d="M108 346h236v54H108z" fill="#9a86dc" />
        <path d="M100 332h252v16H100z" fill="#efebfb" />
        <ellipse cx="206" cy="330" rx="26" ry="7" fill="#fff" />
        <path d="M190 328c4-10 28-10 32 0z" fill="#ee8a3c" />
        <ellipse cx="306" cy="330" rx="26" ry="7" fill="#fff" />
        <path d="M290 328c4-9 28-9 32 0z" fill="#7fae52" />
      </g>
      {/* Spülmaschine */}
      <g {...strich}>
        <path d="M520 296h150v104H520z" fill="#d6dbe6" />
        <path d="M534 318h122v82H534z" fill="#8fb9d6" />
        <path d="M534 308h30" fill="none" />
        <circle cx="650" cy="307" r="4" fill="#5cb68e" />
        <path d="M546 384a16 16 0 0 1 32 0zM586 384a16 16 0 0 1 32 0zM626 384a14 14 0 0 1 28 0z" fill="#fff" />
        <path d="M530 296c0-6 40-6 40 0M530 290c0-6 40-6 40 0M530 284c0-6 40-6 40 0" fill="#fff" />
      </g>
    </>
  );
}

function Hof() {
  return (
    <>
      <rect width="720" height="400" fill="#cfe6f5" />
      <circle cx="560" cy="48" r="24" fill="#f7d774" {...strich} />
      <path d="M346 62c0-15 22-20 29-8 9-9 27-2 25 9 13 1 13 18 0 18h-52c-14 0-15-18-2-19z" fill="#fff" {...strich} />
      <path d="M362 94l-5 12M382 94l-5 12" stroke="#4d8fbd" strokeWidth={3} strokeLinecap="round" />
      <path d="M180 170c90-60 210-56 300-22s170 6 240-14v120H180z" fill="#a9cf83" {...strich} />
      {/* Kornfeld */}
      <path d="M404 152c42-14 86-8 118 8l-8 34c-38-12-74-14-116-6z" fill="#efc75e" {...strich} />
      <path d="M416 184l4-22M434 180l4-24M452 180l3-26M470 181l2-26M488 184l1-24M504 188l1-22" stroke="#b98a24" strokeWidth={2.5} strokeLinecap="round" />
      {/* Acker */}
      <path d="M524 194c60-10 130-20 196-18v82H512z" fill="#a5754d" {...strich} />
      <path d="M560 206h160M548 224h172M536 242h184" stroke="#7d5433" strokeWidth={2.5} />
      <path d="M0 252h720v148H0z" fill="#8fbf68" />
      {/* Traktor */}
      <g transform="translate(566 160)" {...strich}>
        <path d="M4 30h34V4h36v26h34v24H4z" fill="#ea425b" />
        <path d="M44 10h24v20H44z" fill="#bfe0f2" />
        <path d="M94 30V12" fill="none" strokeWidth={5} />
        <circle cx="32" cy="56" r="20" fill="#39325f" />
        <circle cx="32" cy="56" r="8" fill="#f3d36b" />
        <circle cx="94" cy="62" r="13" fill="#39325f" />
        <circle cx="94" cy="62" r="5" fill="#f3d36b" />
      </g>
      {/* Stall */}
      <g {...strich}>
        <path d="M0 120l92-62 98 62v138H0z" fill="#c0573f" />
        <path d="M-6 126l98-68 104 68" fill="none" strokeWidth={8} />
        <path d="M20 156h146v102H20z" fill="#4c2a26" />
        <path d="M76 88h34v28H76z" fill="#f6edda" />
      </g>
      <Kuh x={62} y={184} />
      <path d="M118 250c-4 8-14 10-26 10" stroke="#d6dbe6" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Kuh x={290} y={184} halsband />
      {/* Box mit Kalb */}
      <g {...strich}>
        <path d="M120 392c10-26 190-26 212 0z" fill="#efc75e" />
        <Kuh x={214} y={312} spiegeln />
        <g transform="translate(238 342) scale(.5)">
          <Kuh x={0} y={0} />
        </g>
        <path d="M110 330v66M344 330v66M110 372h20M326 372h18" fill="none" stroke="#7d5433" strokeWidth={7} />
      </g>
      {/* Rüben */}
      <path d="M430 288h290v112H410z" fill="#a5754d" {...strich} />
      {[0, 1].map((r) =>
        [0, 1, 2, 3, 4].map((i) => {
          const x = 506 + i * 46 - r * 8;
          const y = 320 + r * 46;
          return (r + i * 2) % 5 === 3 ? (
            <path key={`${r}${i}`} d={`M${x} ${y + 6}v-26M${x} ${y - 6}l-10-8M${x} ${y - 2}l10-9M${x - 5} ${y - 20}h10`} {...strich} stroke="#3e5f20" fill="none" strokeWidth={3} />
          ) : (
            <g key={`${r}${i}`} {...strich}>
              <path d={`M${x} ${y - 6}c-16-4-14-18-8-18s8 8 8 12c0-8 0-16 5-18s14 14-5 24z`} fill="#5c9b3c" />
              <path d={`M${x - 9} ${y - 3}c0-6 18-6 18 0s-6 10-9 15c-3-5-9-9-9-15z`} fill="#d977b0" />
            </g>
          );
        }),
      )}
    </>
  );
}

export type Wer = "mensch" | "zusammen" | "maschine";

/** Mensch mit Schürze oder Roboter, gut 60 Einheiten hoch, Füße bei y = 0 (Rumpf endet hinter der Theke). */
function Figur({ x, y, wer }: { x: number; y: number; wer: Wer }) {
  const zwei = wer === "zusammen";
  return (
    <g transform={`translate(${x} ${y})`} {...strich}>
      <g className="ort-figur">
        {wer !== "maschine" && (
          <g transform={zwei ? "translate(-19 0)" : undefined}>
            <path d="M-17 34C-17 8-10 0 0 0s17 8 17 34z" fill="#f2a468" />
            <path d="M-8 34V14H8v20z" fill="#fff" />
            <circle cy="-13" r="13" fill="#f6d3b3" />
            <path d="M-13-14c0-20 26-20 26 0-8-1-14-3-18-7-1 4-4 6-8 7z" fill="#5a3a26" />
            <path d="M-4-8c2 3 6 3 8 0" fill="none" strokeWidth={2} />
          </g>
        )}
        {wer !== "mensch" && (
          <g transform={zwei ? "translate(19 0)" : undefined}>
            <path d="M-16 34V6a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v28z" fill="#86bcf0" />
            <path d="M-7 14H7" fill="none" />
            <rect x="-14" y="-27" width="28" height="24" rx="6" fill="#dcebf8" />
            <path d="M0-27v-8" fill="none" />
            <circle cy="-37" r="3" fill="#ea425b" />
            <circle cx="-5" cy="-16" r="2.6" fill={T} stroke="none" />
            <circle cx="5" cy="-16" r="2.6" fill={T} stroke="none" />
          </g>
        )}
      </g>
    </g>
  );
}

export default function OrtBild({ ort, wahl }: { ort: Ort; wahl: Record<string, Wer> }) {
  return (
    <svg viewBox="0 0 720 400" className="ort-svg" aria-hidden="true" focusable="false">
      {ort.id === "kueche" ? <Kueche /> : <Hof />}
      {ort.stationen.map((s) => wahl[s.id] && <Figur key={s.id + wahl[s.id]} x={s.figur[0]} y={s.figur[1]} wer={wahl[s.id]} />)}
    </svg>
  );
}
