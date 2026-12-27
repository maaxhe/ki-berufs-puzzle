// Bauernhof aus Papier, 720 × 400. Jede Aufgabe hat einen eigenen Menschen und ein eigenes, echtes Gerät.
import { A, F, INK, K, P, R, T, muster } from "./feder.js";
import { BLAU, BLECH, BLECH_TIEF, GELB, GRUEN, HOLZ, NACHT, ORANGE, PETROL, ROT, VIOLETT, WEISS, an, gesicht, hand, kegel, kopf, schirm, schuh } from "./gemein.js";

const ROSA = "#e9a79b";
const kuhkopf = (fell, fleck) => {
  T("M-9 -11L-15 -15", 5, fell); T("M9 -11L15 -15", 5, fell);
  T("M-6 -14C-9 -18 -8 -21 -6 -22M6 -14C9 -18 8 -21 6 -22", 2.6, "#e8dcc0");
  A("M-9 -14C-5 -17 5 -17 9 -14L8 4H-8Z", fell);
  F("M1 -16C5 -17 8 -15 9 -13L8 -2C4 -2 1 -8 1 -16Z", fleck);
  A("M-9 3C-9 -2 9 -2 9 3C10 11 5 13 0 13S-10 11 -9 3Z", ROSA);
  F(K(-3.6, 5, 1.2, 1.6), "#8f4f47"); F(K(3.6, 5, 1.2, 1.6), "#8f4f47");
  F(K(-4.6, -7, 1.3, 1.6), INK); F(K(4.6, -7, 1.3, 1.6), INK);
};
/** Stehende Kuh, Hufe auf y = 0, Kopf rechts bei etwa (118, -66). */
const kuh = ({ fell = WEISS, fleck = "#33343c", kopfY = -64, halsband = false, flecken }) => {
  T("M24 -34L22 -2M88 -34L90 -2", 7, fleck);
  T("M4 -60C-4 -52 -2 -40 -5 -30", 2.4, fell); F(K(-5, -27, 3, 5), fleck);
  A("M4 -62C16 -70 80 -72 100 -68L116 -76L120 -56L104 -36C92 -26 74 -28 60 -27L22 -26C6 -28 0 -44 4 -62Z", fell);
  (flecken || (() => { F("M18 -66C32 -70 46 -66 44 -54S26 -40 18 -48S8 -62 18 -66Z", fleck); F("M66 -48C76 -56 90 -48 88 -38S72 -28 66 -34S60 -44 66 -48Z", fleck); }))();
  F("M34 -29C34 -18 54 -18 54 -29Z", ROSA); T("M39 -21v5M48 -21v5", 2.6, ROSA);
  T("M34 -32L32 -2M98 -40L100 -2", 7.6, fell); F(R(28, -5, 9, 5), INK); F(R(96, -5, 9, 5), INK);
  if (halsband) T("M100 -70L114 -48", 6, ROT);
  an(119, kopfY, 1, () => kuhkopf(fell, fleck), -6);
};

export function hof() {
  // Himmel, Sonne angeschnitten, Hügel in Schichten
  F(R(-4, -4, 728, 200), "#b9dcea");
  F(K(716, 8, 44), "#f0c44e");
  A("M-4 128C80 86 160 96 250 112S420 70 520 96S660 92 726 78V240H-4Z", "#9cc08c");
  for (const [x, y, r] of [[262, 104, 11], [280, 100, 14], [300, 104, 10], [668, 80, 9], [684, 76, 12]]) { T(`M${x} ${y}v${r + 6}`, 3, HOLZ); A(K(x, y - 4, r, r * 1.1), "#467a5e"); }
  A("M-4 172C120 128 260 150 380 156S600 120 726 138V260H-4Z", "#7fae5e");
  // Kornfeld
  A("M396 162C430 138 500 134 548 144L540 196C500 186 440 184 402 192Z", "#e6b84a");
  for (let i = 0; i < 13; i += 1) T(`M${408 + i * 10.4} ${188 - Math.sin(i / 4) * 4}l${(i % 3) - 1} ${-26 - (i % 4) * 4}`, 1.8, i % 2 ? "#b98a24" : "#f4d886");
  // Acker, rechts angeschnitten
  A("M548 170C610 156 680 154 726 158V262H512Z", "#8f5f3c");
  for (const [a, b] of [[182, 176], [200, 194], [220, 215], [242, 238]]) T(`M${552 - (a - 170) * 0.45} ${a}L726 ${b}`, 3, "#6f4628");
  // Wiese vorn
  A("M-4 236C160 222 380 246 520 236S680 246 726 240V404H-4Z", "#5f9a54");
  for (let i = 0; i < 26; i += 1) { const x = (i * 137) % 700; const y = 262 + ((i * 53) % 128); T(`M${x} ${y}l-2 -7M${x + 4} ${y}l1 -9`, 1.4, "#47803f"); }
  for (const [x, y] of [[372, 274], [20, 288], [398, 318], [346, 268], [12, 380], [392, 386]]) { F(K(x, y, 2.6), WEISS); F(K(x, y, 1), GELB); }
  // Stall, links angeschnitten
  A(R(-10, 88, 224, 156), "#b5432f");
  for (const x of [22, 52, 82, 112, 142, 172, 200]) T(`M${x} 92V242`, 1.2, "#8f2f24");
  F(P([-10, 142], [172, 140], [174, 244], [-10, 244]), "#4a2a24");
  F(P([-10, 226], [174, 228], [176, 246], [-10, 246]), "#d9a941");
  F(P([-10, 54], [70, 24], [146, 48], [222, 98], [-10, 98]), "#c9573f");
  A(P([-14, 96], [-14, 40], [70, 12], [150, 38], [232, 92], [222, 104], [146, 54], [70, 30], [-6, 60]), "#6d2f2a");
  A(R(52, 52, 38, 32), WEISS); F(R(57, 57, 28, 22), "#5f3b22"); F("M57 79C60 68 80 66 85 79Z", GELB);
  // Die Hofkatze wartet im Heu auf die Milch
  F("M62 80C60 70 64 66 63 59L67 62.4H73L77 59C76 66 80 70 78 80Z", "#d98a3c"); F(K(67.6, 67, 1.1, 1.4), INK); F(K(72.6, 67, 1.1, 1.4), INK); T("M69 70.2l1.1 1l1.1 -1M63.6 69.4l-4 -.8M76.4 69.4l4 -.8", 0.8);
  T("M174 140V244M-6 141H176", 6, WEISS);
  an(136, 238, 1.12, () => kuh({}), 0, -1.12);
  // Kranke Kuh auf der Weide, lässt den Kopf hängen
  an(236, 252, 1, () => kuh({ fell: "#c98a4c", fleck: "#f3e6cc", kopfY: -50 }));
  // Wolke mit Regen
  A("M424 40C420 24 440 14 452 22C460 8 486 10 490 24C506 20 516 34 508 44C500 52 434 54 424 40Z", "#8d9db0");
  A("M446 50C444 40 460 34 468 40C476 32 494 38 492 50Z", "#a9b6c4");
  T("M452 60l-5 13M472 62l-5 13M490 58l-5 13", 2.6, BLAU);
  // Traktor
  an(566, 226, 1.12, () => {
    F(R(66, -8, 14, 6), "#5c3a20");
    T("M100 -48V-72", 5, NACHT);
    A("M52 -50L108 -46C114 -44 116 -34 116 -22H52Z", ROT); F("M72 -40H110V-30H72Z", "#8f2f2b"); F(K(112, -40, 3), "#f0d27a");
    F(P([10, -88], [58, -88], [62, -36], [8, -36]), "#cfe6ee");
  });
}
/** Dach, Rahmen und Räder: vor dem, der in der Kabine sitzt. */
export function hofVorn() {
  an(566, 226, 1.12, () => {
    T("M12 -90L8 -34M58 -90L62 -34", 4.6, ROT); A(P([2, -98], [66, -98], [68, -88], [0, -88]), ROT);
    A("M2 -44H60V-20H4Z", ROT);
    A(K(24, -22, 26), "#2c3440"); F(K(24, -22, 15), GELB); F(K(24, -22, 5), "#8a5a34");
    for (let i = 0; i < 9; i += 1) { const w = (i / 9) * 6.28; T(`M${24 + Math.cos(w) * 20} ${-22 + Math.sin(w) * 20}L${24 + Math.cos(w) * 25} ${-22 + Math.sin(w) * 25}`, 2.4, "#55606e"); }
    A(K(100, -13, 15), "#2c3440"); F(K(100, -13, 8), GELB); F(K(100, -13, 3), "#8a5a34");
  });
  // Rübenbeet, rechts unten angeschnitten
  A(P([446, 290], [726, 284], [726, 406], [408, 406]), "#7d5233");
  for (const y of [324, 372]) T(`M${440 - (y - 290) * 0.33} ${y}L726 ${y - 2}`, 4, "#5f3b22");
  for (let r = 0; r < 2; r += 1) for (let i = 0; i < 6; i += 1) {
    const x = 454 + i * 52 - r * 14; const y = 324 + r * 48;
    if ((r + i * 2) % 5 === 3) an(x, y, 1, unkraut); else an(x, y, 1 + (i % 3) * 0.07, ruebe, (i % 3) * 5 - 5);
  }
  // Stroh, darauf die Mutterkuh und das Kalb
  A("M44 398C36 370 70 352 120 350S292 344 326 366S342 400 336 404H46Z", GELB);
  for (let i = 0; i < 22; i += 1) T(`M${64 + i * 12} ${372 + ((i * 7) % 26)}l${i % 2 ? 12 : -9} ${(i % 3) * 3 - 5}`, 1.8, i % 2 ? "#b98a24" : "#f4d886");
  an(84, 384, 1, () => {
    T("M4 -40C-10 -34 -10 -18 -18 -14", 2.6, "#5a3527"); F(K(-20, -12, 5, 3), "#3f241a");
    A("M2 -42C18 -58 70 -56 92 -46L108 -66L122 -58L118 -30C112 -8 96 0 80 0H16C-4 -2 -8 -26 2 -42Z", "#6b3f2c");
    F("M30 -50C44 -54 60 -50 56 -38S30 -28 24 -36S22 -48 30 -50Z", WEISS); T("M70 -2C84 -14 100 -12 112 -4", 7, "#5a3527"); T("M10 -2h28", 7, "#5a3527");
    an(120, -58, 0.95, () => kuhkopf("#6b3f2c", WEISS), 8);
  });
  // das Kalb, noch wacklig
  an(232, 392, 1, () => {
    T("M10 -26L2 -2M42 -26L52 -2", 5, "#5a3527");
    A("M4 -42C14 -48 40 -48 50 -44L54 -30C48 -20 14 -20 6 -24C2 -30 2 -38 4 -42Z", "#83503a"); F("M18 -46C26 -48 34 -44 30 -36S14 -36 14 -40S14 -45 18 -46Z", WEISS);
    T("M14 -24L16 -2M40 -24L38 -2", 5.4, "#83503a"); T("M4 -40C-2 -36 -2 -30 -4 -26", 2.4, "#5a3527");
    an(56, -48, 0.72, () => kuhkopf("#83503a", WEISS), 6);
  });
}
const ruebe = () => {
  T("M0 -6L-9 -22M0 -6L1 -26M0 -6L10 -20", 2, "#a83a62");
  A("M-9 -17C-18 -22 -16 -34 -10 -34S-4 -24 -7 -17Z", GRUEN); A("M9 -15C10 -24 18 -30 20 -24S16 -14 9 -15Z", GRUEN); A("M-1 -20C-8 -28 -4 -40 1 -40S10 -30 4 -20Z", "#62a35c");
  A("M-9 -4C-9 -12 9 -12 9 -4C8 0 -8 0 -9 -4Z", "#b8406c");
};
const unkraut = () => {
  T("M0 0V-26M0 -8L-9 -14M0 -12L9 -19M0 -18L-7 -25", 2.2, "#3c5a26");
  for (const [x, y] of [[-10, -15], [10, -20], [-8, -26], [0, -29]]) A(K(x, y, 4.4, 3.2), "#8a9a3c");
};

// ─── Menschen ────────────────────────────────────────────────────────────────
/** Bauer mit Schiebermütze auf dem Melkschemel, schaut nach links zur Kuh. */
const melker = () => {
  T("M-4 -18L-9 0M8 -18L12 0", 3, HOLZ); A(R(-9, -21, 22, 5), HOLZ);
  muster("M-6 -52C-2 -55 8 -54 11 -48C14 -38 14 -28 13 -20H-6C-9 -30 -9 -44 -6 -52Z", BLAU, "karo", { tinte: "#a9c4dc", weite: 5, dreh: 6 });
  T("M6 -22L-14 -24L-13 -4", 7.4, "#5c4a3c"); schuh(-14, 0, "#6b7f3a", -1.2);
  F(P([-18, -5], [-8, -5], [-8, -14], [-18, -14]), "#6b7f3a");
  T("M4 -48C-2 -40 -8 -37 -18 -37", 5.2, BLAU); hand(-20, -37, "#e2b08c", 2.6);
  T("M0 -53V-56", 4.6, "#e2b08c");
  kopf(-2, -62, "#e2b08c", 5.6, 6.6); gesicht(-2, -61, { v: -1.8 }); T("M-6 -55.6C-3 -53.8 1 -54 3 -58", 2.4, "#a8876a");
  A("M-13 -65C-8 -72 4 -73 5 -65L4 -62C0 -65 -6 -64 -13 -65Z", "#4c5a68");
};
/** Tierärztin mit langem Zopf und Stethoskop. */
const tieraerztin = () => {
  T("M-3 -26L-4 -4M4 -26L6 -4", 5.6, "#37507a"); schuh(-5, 0, "#6b7f3a", -1.2); schuh(5, 0, "#6b7f3a", 1.2);
  T("M9 -56C14 -48 12 -40 14 -34", 4, "#241a1c"); F(K(14, -33, 2), ROT);
  A("M-8 -50C-4 -53 5 -53 9 -50L11 -18H-9Z", WEISS); T("M.6 -50V-20", 0.9, "#8b9bb0"); F(R(3, -32, 6, 5), "#dfe6e6");
  T("M0 -51V-55", 4, "#c48c6a");
  kopf(0, -61, "#c48c6a", 5.2, 6.4); gesicht(0, -60.4, { v: -1.6, mund: 0 });
  A("M-5 -63C-5 -72 9 -72 9 -61C9 -57 8 -54 7 -53C5 -58 4 -62 1 -65C-1 -64 -3 -63 -5 -63Z", "#241a1c");
  T("M-5 -52C-4 -44 5 -44 5 -52M-1 -46C-4 -38 -14 -34 -21 -42", 1.5, NACHT);
  T("M-6 -48C-12 -42 -16 -41 -21 -44", 4.8, WEISS); hand(-22.6, -44.6, "#c48c6a", 2.4); T("M8 -48C13 -42 14 -36 10 -30", 4.8, WEISS); hand(9.4, -28.4, "#c48c6a", 2.3);
};
/** Traktorfahrer mit Latzhose und Kappe, nur bis zur Hüfte zu sehen. */
const fahrer = () => {
  A("M-10 -34C-6 -38 6 -38 9 -34L11 0H-11Z", GELB); F("M-5 -26H6V0H-6Z", BLAU); T("M-5 -26L-7 -36M6 -26L7 -36", 1.8, BLAU);
  T("M0 -36V-40", 4.4, "#875640"); kopf(1, -45, "#875640", 5.4, 6); gesicht(1, -44.4, { v: 1.6 });
  A("M-5 -47C-5 -56 7 -56 7 -48L14 -46.4C9 -45 0 -47 -5 -47Z", GRUEN);
  T("M7 -32C12 -26 16 -22 20 -22", 4.8, GELB); T("M18 -30L24 -14", 2.6, NACHT); hand(20.4, -22, "#875640", 2.4);
};
/** Alte Bäuerin im Regenmantel: prüft das Wetter, Hand über den Augen. */
const baeuerin = () => {
  T("M-3 -14L-4 -4M4 -14L5 -4", 5, "#4a4458"); schuh(-5, 0, ROT, -1.2); schuh(5, 0, ROT, 1.2); F(R(-8, -10, 8, 8), ROT); F(R(1, -10, 8, 8), ROT);
  A("M-7 -46C-4 -49 5 -49 8 -46L12 -12H-11Z", VIOLETT); T("M0 -46V-14", 0.9, INK, 0, 0.5); F(K(2.4, -36, 0.9), WEISS); F(K(2.4, -28, 0.9), WEISS);
  T("M8 -44C13 -36 12 -30 8 -27", 4.6, VIOLETT); hand(7, -26, "#f0cdb6", 2.3); T("M7 -26L3 -46", 1.4, "#b98a24"); F("M1 -44C0 -52 4 -54 5 -46Z", GELB);
  T("M0 -47V-51", 4, "#f0cdb6"); F(K(5.6, -61, 4), "#e6e8e8");
  kopf(-0.6, -57, "#f0cdb6", 5.2, 6.2); F("M-6 -58C-7 -67 5 -68 6 -58C4 -61 -2 -63 -6 -58Z", "#e6e8e8"); gesicht(-0.6, -56, { v: -1.4, mund: 0 });
  T("M-6 -45C-14 -46 -15 -54 -9 -59", 4.6, VIOLETT); T("M-9.6 -60L-2 -61", 3.2, "#f0cdb6");
};
/** Jäter mit Strohhut, auf den Knien im Beet. */
const jaeter = () => {
  T("M-6 -14L-2 -2L-20 -2", 7.4, "#5f6b7c"); T("M4 -14L10 -2L-6 -2", 7.4, "#4e5968"); schuh(-20, 1, "#5c3620", -1);
  A("M-8 -36C-3 -42 8 -40 10 -34L9 -10H-9C-10 -20 -10 -30 -8 -36Z", ORANGE); T("M-9 -26L10 -25M-9 -18L9 -17", 1.8, "#f3d9b0");
  T("M8 -34C16 -30 20 -24 24 -18", 5, ORANGE); hand(25, -16.6, "#a2694b", 2.5); T("M24 -18L36 -2", 2, HOLZ); A(P([32, -6], [40, -4], [38, 3], [33, 2]), BLECH);
  T("M-7 -33C-10 -24 -4 -18 4 -16", 5, ORANGE); hand(6, -15.4, "#a2694b", 2.4);
  T("M3 -39V-42", 4.2, "#a2694b"); kopf(5, -47, "#a2694b", 5.2, 6); gesicht(5, -45.6, { v: 1.4, mund: 1 }); F("M.6 -43C2 -39 8 -39 9.8 -43C8 -41.6 3 -41.6 .6 -43Z", "#241a1c");
  A("M-9 -50C-2 -53 12 -52 20 -47C12 -46 -2 -47 -9 -50Z", "#e6c169"); A("M-1 -50C-1 -60 11 -60 11 -49C7 -48.4 3 -48.8 -1 -50Z", "#e6c169"); T("M-1 -50.4C3 -49 7 -48.8 11 -49.4", 2, ROT);
};
/** Große Tochter mit Stirnlampe, kniet beim Kalb. */
const helferin = () => {
  T("M4 -16L8 -2L22 -2", 8, "#37507a"); T("M-4 -16L-12 -12L-11 -1", 8, "#2f4468"); schuh(20, 1, "#6b7f3a"); schuh(-10, 1, "#6b7f3a", -1.2);
  A("M-9 -40C-5 -44 5 -44 9 -40L9 -12H-8Z", PETROL); 
  T("M8 -58C14 -52 13 -44 15 -38", 4.4, "#8a3f24"); F(K(15.4, -37, 2), GELB);
  T("M-7 -38C-15 -32 -20 -31 -27 -34", 5, PETROL); hand(-29, -34.6, "#f0cdb6", 2.5); T("M7 -37C6 -28 -8 -24 -18 -25", 5, PETROL); hand(-20, -25, "#f0cdb6", 2.5);
  T("M0 -42V-46", 4.2, "#f0cdb6"); kopf(-1, -51, "#f0cdb6", 5.4, 6.2); gesicht(-1, -50, { v: -1.6 });
  A("M-6 -53C-7 -63 8 -63 8 -52C8 -49 7 -47 6 -46C4 -50 3 -54 0 -56C-2 -55 -4 -54 -6 -53Z", "#8a3f24"); T("M-6.4 -56.6L7.4 -57", 2, NACHT); A(K(-4, -57, 2.6), "#ffe58a");
};

// ─── Geräte ──────────────────────────────────────────────────────────────────
/** Melkroboter: ein Kasten mit Gelenkarm, der unter die Kuh greift. */
const melkroboter = () => {
  A(R(-4, -78, 36, 78, 3), BLECH); F(R(1, -72, 26, 18), NACHT); T("M4 -62l5 -5l4 6l4 -8l6 5", 1.6, "#8fd0a5"); F(K(7, -46, 2.6), "#8fd0a5"); F(K(16, -46, 2.6), ROT); F(R(0, -10, 28, 10), BLECH_TIEF);
  T("M-2 -34L-24 -46L-42 -12", 6.4, ORANGE); A(K(-24, -46, 5), NACHT); A(R(-54, -14, 20, 8), NACHT);
  T("M-51 -14v-8M-46 -14v-8M-41 -14v-8M-36 -14v-8", 2.8, WEISS);
};
/** Messhalsband der Kuh, dazu (ohne Tierärztin) die Anzeige am Weidezaun. */
const halsband = () => {
  T("M331 184L346 205", 7, VIOLETT); A(R(334, 193, 11, 11), NACHT); F(K(339.5, 198.5, 2.4), "#8fd0a5");
  T("M372 160q-4 -9 -13 -11M380 154q-6 -15 -21 -18", 2.4, WEISS);
};
const anzeige = () => {
  T("M392 262V196", 6, HOLZ);
  schirm(367, 162, 50, 36, () => { T("M8 13h11v9h11v6h12", 2.6, "#f2d25a"); });
};
/** Satellit und Empfänger auf dem Dach: Der Traktor hält die Spur allein. */
const satellit = () => {
  A("M590 114C590 102 612 102 612 114Z", WEISS);
  T("M612 96L634 50", 2.4, WEISS); 
  an(642, 34, 1, () => { A(R(-26, -7, 17, 14), BLAU); A(R(9, -7, 17, 14), BLAU); T("M-20 -7v14M-15 -7v14M15 -7v14M20 -7v14", 1, "#a9d3e6"); A(R(-8, -9, 16, 18), GELB); T("M-2 9L-5 15", 2.4, NACHT); }, -18);
};
/** Wetterstation am Feldrand. */
const wetterstation = () => {
  T("M0 0V-84", 4.4, NACHT); T("M-15 -84H15", 2.6, NACHT); A(K(-15, -84, 4.6), ROT); A(K(15, -84, 4.6), ROT); A(K(0, -86, 3.4), WEISS);
  schirm(-23, -66, 46, 36, () => { F(K(15, 17, 6.4, 5.4), WEISS); F(K(22, 16, 7, 6.4), WEISS); T("M14 25l-2 5M20 25l-2 5M26 25l-2 5", 1.8, "#8fc4e8"); T("M34 30V20M39 30V12", 3.2, "#f2d25a"); });
};
/** Feldroboter mit Solardach und Kamera: schaut jede Pflanze an. */
const feldroboter = () => {
  kegel(P([24, -36], [6, 26], [58, 26]));
  A(P([-46, -66], [40, -72], [44, -62], [-42, -56]), BLAU); T("M-24 -66l3 9M-2 -67l3 9M20 -69l3 9", 1.2, "#a9d3e6");
  T("M-30 -56V-20M30 -58V-20", 5, BLECH_TIEF); A(R(-38, -48, 76, 14), WEISS); F(R(-32, -44, 24, 5), ORANGE); A(K(24, -36, 6), NACHT); F(K(24, -36, 2.6), "#a9d3e6");
  for (const x of [-32, 32]) { A(K(x, -8, 13), "#2c3440"); F(K(x, -8, 5.6), BLECH); }
};
/** Stallkamera am Pfosten. */
const stallkamera = () => {
  kegel(P([72, 292], [330, 348], [318, 398], [112, 398]));
  T("M48 398V270", 6, HOLZ); A(P([44, 268], [74, 278], [68, 298], [40, 288]), WEISS); F(K(70, 289, 6), NACHT); F(K(49, 279, 2), ROT);
};

export const HOF = {
  melken: { ebene: 0, mensch: () => an(128, 250, 1.34, melker), maschine: () => an(136, 246, 1.05, melkroboter), zusammen: () => { an(130, 246, 1.0, melkroboter); an(192, 256, 1.4, bauerStehend); } },
  krank: { ebene: 0, mensch: () => an(396, 262, 1.44, tieraerztin), maschine: () => { halsband(); anzeige(); }, zusammen: () => { halsband(); an(396, 262, 1.44, tieraerztin); } },
  traktor: { ebene: 0, mensch: () => an(600, 184, 1.12, fahrer), maschine: satellit, zusammen: () => { satellit(); an(600, 184, 1.12, fahrer); } },
  ernte: { ebene: 0, mensch: () => an(482, 226, 1.36, baeuerin), maschine: () => an(486, 220, 1.05, wetterstation), zusammen: () => { an(516, 218, 1.05, wetterstation); an(466, 226, 1.36, baeuerin); } },
  unkraut: { ebene: 1, mensch: () => an(438, 386, 1.6, jaeter), maschine: () => an(462, 374, 1.25, feldroboter), zusammen: () => { an(637, 330, 1.05, feldroboter); an(438, 386, 1.55, jaeter); } },
  kalb: { ebene: 1, mensch: () => an(334, 392, 1.5, helferin), maschine: stallkamera, zusammen: () => { stallkamera(); an(334, 392, 1.5, helferin); } },
};
/** Derselbe Bauer wie auf dem Schemel, hier passt er nur auf. */
function bauerStehend() {
  T("M-3 -24L-4 -4M5 -24L6 -4", 6, "#5c4a3c"); schuh(-5, 0, "#6b7f3a", -1.2); schuh(5, 0, "#6b7f3a", 1.2);
  muster("M-8 -48C-4 -51 6 -51 9 -48C11 -40 11 -30 10 -21H-9C-10 -30 -10 -40 -8 -48Z", BLAU, "karo", { tinte: "#a9c4dc", weite: 5, dreh: 6 });
  T("M-7 -45C-13 -38 -12 -32 -4 -31", 5, BLAU); T("M8 -45C14 -38 13 -32 4 -29", 5, BLAU); hand(-3, -31, "#e2b08c", 2.4); hand(3, -28.6, "#e2b08c", 2.4);
  T("M0 -49V-53", 4.6, "#e2b08c"); kopf(-1, -59, "#e2b08c", 5.6, 6.6); gesicht(-1, -58, { v: -1.8 }); T("M-5 -52.6C-2 -50.8 2 -51 4 -55", 2.4, "#a8876a");
  A("M-12 -62C-7 -69 5 -70 6 -62L5 -59C1 -62 -5 -61 -12 -62Z", "#4c5a68");
}
