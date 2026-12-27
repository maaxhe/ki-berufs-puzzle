// Schulküche aus Papier, 720 × 400. Jede Aufgabe hat einen eigenen Menschen und ein eigenes, echtes Gerät.
import { A, F, INK, K, P, R, T, W, muster } from "./feder.js";
import { mensch } from "./leute.js";
import { BLAU, BLECH, BLECH_TIEF, GELB, GRUEN, HOLZ, NACHT, ORANGE, PETROL, ROT, VIOLETT, WEISS, an, gesicht, hand, kegel, kopf, schirm, schuh } from "./gemein.js";

const moehre = (x, y, s = 1, dreh = 0) =>
  an(x, y, s, () => {
    T("M-1 -2L-9 -8M-1 -1L-11 -2M-1 0L-9 5", 2.2, GRUEN);
    A("M-2 -5C4 -7 18 -3 27 1C18 4 4 7 -2 5C-4 2 -4 -2 -2 -5Z", ORANGE);
    T("M5 -4v3M11 1v2.4M16 -2.4v2", 0.9, "#a83f22");
  }, dreh);
const teller = (x, y, r = 24, f) => {
  A(K(x, y, r, r * 0.3), WEISS);
  F(K(x, y, r * 0.66, r * 0.18), "#dfe6e6");
  if (f) f();
};

/** Alles, was immer da ist. */
export function kueche() {
  // Wand, oben Putz, unten Fliesen, jede einzeln geklebt
  F(R(-4, -4, 728, 264), "#8fc0b6");
  for (let i = 0; i < 14; i += 1) for (let j = 0; j < 2; j += 1) F(R(-10 + i * 40 + (j ? -14 : 0), 134 + j * 38, 37, 35), i * 3 + j * 5 === 17 || i * 2 + j === 19 ? "#f0c9a0" : "#f3efe2");
  // Boden: Schachbrett, von Hand ausgeschnitten
  F(R(-4, 250, 728, 154), "#e6cf9c");
  const reihe = [250, 278, 314, 360, 408];
  for (let r = 0; r < 4; r += 1)
    for (let i = -7; i < 8; i += 1) {
      if ((i + r) % 2 === 0) continue;
      const x = (k, y) => 400 + k * (52 + (y - 250) * 0.34);
      F(P([x(i, reihe[r]), reihe[r]], [x(i + 1, reihe[r]), reihe[r]], [x(i + 1, reihe[r + 1]), reihe[r + 1]], [x(i, reihe[r + 1]), reihe[r + 1]]), "#cf9f57");
    }

  // Fenster, vom Bildrand angeschnitten: draußen der Schulhof
  A(R(-12, 6, 142, 104), WEISS);
  F(R(-6, 13, 129, 90), "#a9d3e6");
  F("M-6 82C20 66 40 84 70 72S110 70 123 76V103H-6Z", GRUEN);
  F(K(96, 62, 18, 17), "#3d7058");
  F(R(93, 74, 5, 20), HOLZ);
  F(P([10, 92], [10, 58], [30, 44], [52, 58], [52, 92]), "#d98a5a");
  F(R(19, 64, 9, 10), WEISS);
  F(R(35, 64, 9, 10), WEISS);
  T("M60 12V104", 5, WEISS);
  T("M-8 54H124", 5, WEISS);

  // Dunstabzug, ragt von oben ins Bild
  A(P([262, -6], [316, -6], [318, 40], [350, 78], [348, 92], [226, 92], [225, 78], [260, 40]), BLECH);
  F(P([225, 78], [350, 78], [348, 92], [226, 92]), BLECH_TIEF);
  // Stange mit Töpfen
  T("M142 28H222", 4, NACHT);
  T("M160 28V46M200 28V40", 2, NACHT);
  A(K(160, 61, 16), "#46586b");
  F(K(160, 61, 11), "#5d7288");
  A("M190 40H211L208 66H193Z", ROT);

  // Tafel mit den Allergien, die durchgestrichene Nuss mit Kreide
  A(R(368, 16, 122, 98), "#a8764a");
  F(R(375, 23, 108, 84), "#2f5a4c");
  T("M386 38h30M386 53h40M386 68h26M386 83h36", 2.6, "#dfe9dd");
  A("M444 48C436 48 434 56 437 61C433 68 438 80 446 80S460 69 456 61C459 55 453 48 444 48Z", "#c98f4e");
  T("M439 61q7 4 16 0", 1.2, "#8a5a34");
  T("M428 84L464 44", 4, "#ee7466");

  // Vorratsregal, rechts angeschnitten
  A(R(546, 4, 190, 208), HOLZ);
  for (const y of [12, 78, 146]) F(R(555, y, 180, 58), "#5f3b22");
  [[562, 24, GELB], [588, 30, "#eaca72"], [612, 26, GELB]].forEach(([x, h, f]) => A(R(x, 70 - h, 22, h), f));
  F(R(566, 54, 14, 8), WEISS); F(R(592, 50, 14, 8), WEISS); F(R(616, 54, 14, 8), WEISS);
  A("M652 70C646 48 654 42 656 34H674C676 42 686 48 680 70Z", "#efe6d2"); T("M655 41h20", 2.4, ROT);
  A("M692 70V40H718V70Z", PETROL);
  A("M562 136V104H598V136Z", "#d98a5a"); A("M604 136V112H634V136Z", "#c97a4c"); T("M580 104v32M619 112v24", 1.4, "#8f4f2c");
  for (const [x, f] of [[644, GRUEN], [664, ROT], [684, GRUEN], [704, "#d9a441"]]) { A(R(x, 108, 16, 28), f); F(R(x + 1, 104, 14, 5), BLECH); F(R(x + 1, 117, 14, 9), WEISS); }
  A("M556 204L562 176H616L622 204Z", "#b98246"); [[570, 0], [584, -3], [598, 0], [608, 2]].forEach(([x, d]) => A(K(x, 173 + d, 9, 8), "#c9995c"));
  A("M632 204V182H662V204Z", GELB); A("M668 204V174C668 168 694 168 694 174V204Z", "#efe6d2");

}

/** Zeile mit Herd: verdeckt die hinteren Figuren bis zur Hüfte. */
export function kuecheVorn() {
  // Zeile hinten: Platte und Schränke
  A(R(-6, 214, 482, 48), VIOLETT);
  for (const x of [110, 224, 350]) T(`M${x} 218V260`, 1.8, "#57469c");
  for (const x of [54, 168, 396]) T(`M${x - 12} 229h24`, 3.4, "#e6dff8");
  F(R(230, 222, 114, 38), NACHT); for (const x of [250, 272, 294, 316]) F(K(x, 230, 4), WEISS); F(R(244, 240, 86, 16), "#e08a3c");
  A(R(-6, 204, 488, 13), "#d9a868");
  // Geschirrtuch, über die Kante gehängt
  muster("M351 203L379 204L382 250L366 246L350 252Z", WEISS, "karo", { tinte: ROT, weite: 7, dreh: 5 });
  // Möhren und Brett
  A(P([102, 205], [196, 204], [192, 197], [108, 198]), "#a8703c");
  moehre(162, 190, 1.2, 4); moehre(166, 180, 1, -9);
  // der große Suppentopf
  A("M250 156H336V200C336 206 250 206 250 200Z", ROT);
  F("M250 156H266V205C256 204 250 203 250 200Z", "#a93a34");
  T("M240 172h10M336 172h10", 6, "#7f2a27");
  A(K(293, 156, 45, 9), "#d9655b"); F(K(293, 157, 38, 6.4), "#efc063");
  F(K(276, 156, 5, 2.2), ORANGE); F(K(308, 159, 6, 2.2), GRUEN); F(K(296, 154, 4, 1.8), ORANGE);
  T("M282 140c-6 -9 6 -13 0 -24M306 138c-6 -9 6 -13 0 -22", 2.6, WEISS, 0, 0.75);
}
export function theke() {
  // Ausgabe vorn, links angeschnitten
  A(R(-8, 330, 366, 80), "#6a57b0");
  for (const x of [66, 142, 218, 294]) T(`M${x} 336V402`, 1.8, "#4d3d8c");
  A(R(-8, 318, 376, 15), WEISS);
  A(P([8, 319], [94, 319], [88, 304], [14, 304]), BLECH); F("M18 306C26 294 38 300 46 295S78 296 86 306Z", ORANGE); 
  A(P([250, 319], [330, 319], [324, 304], [256, 304]), BLECH); F("M260 306C268 293 280 300 290 294S314 297 320 306Z", "#7fae52");
}
export function kinder() {
  // Eine winkt der Köchin, einer schaut noch aufs Handy
  an(488, 378, 1.38, () => mensch(13, { hemd: PETROL, mund: 0 }));
  an(441, 386, 1.46, () => mensch(12, { hemd: ROT }), 0, -1.46);
  an(396, 397, 1.5, () => mensch(11, { hemd: GELB }), 0, -1.5);
}
export function spuele() {
  A(R(536, 312, 196, 96), BLECH);
  F(R(546, 330, 80, 74), "#a9b6bf"); F(R(634, 330, 92, 74), "#a9b6bf");
  T("M572 338h28M664 338h30", 3.4, "#6f808c");
  A(R(530, 300, 200, 14), "#e3e9ec");
  // schmutzige Teller, schief gestapelt
  for (let i = 0; i < 7; i += 1) A(K(700 + (i % 3) * 2 - (i % 2) * 3, 298 - i * 6, 24, 5), i % 2 ? WEISS : "#e9e2cf");
  F(K(700, 257, 12, 2.6), ORANGE);
}

// ─── Menschen, Füße auf (0, 0), etwa 70 hoch ─────────────────────────────────
const schuerze = (d, f = WEISS) => A(d, f);

/** Alter Koch, schwer, mit Schnauzer und schiefer Mütze: schneidet. */
const koch = () => {
  A("M-13 -46C-8 -50 9 -50 13 -46C18 -38 18 -26 16 -14H-16C-18 -26 -18 -38 -13 -46Z", "#e9e2d0");
  schuerze("M-9 -40H9L13 -14H-13Z", BLAU);
  T("M-9 -40L-6 -48M9 -40L6 -48", 1.8, BLAU);
  T("M-12 -43C-18 -36 -16 -30 -8 -28L4 -27", 6, "#e9e2d0"); hand(7, -27, "#e9bd9c", 3);
  kopf(1, -56, "#e9bd9c", 6.6, 7.2);
  F("M-5 -52.6C-3 -56 0 -55 1.4 -54C3 -55 6 -56 8 -52.6C5 -50.6 3 -51.6 1.4 -52.4C0 -51.6 -2 -50.6 -5 -52.6Z", "#8d8a85");
  F(K(-0.6, -57.6, 0.8, 1), INK); F(K(4.6, -57.6, 0.8, 1), INK);
  A("M-5.6 -61L-9 -72C-9 -79 -2 -79 0 -76C3 -81 10 -79 10 -74C14 -72 11 -66 8 -65L7.6 -61Z", WEISS); T("M-5.4 -62.4H7.6", 2.6, "#dcd6c6");
  // das Messer liegt vor dem Arm
  T("M13 -44C21 -42 24 -39 23 -36", 6, "#e9e2d0");
  A(P([25, -38], [49, -31], [46, -26.6], [25, -31]), "#e6edf0"); F(P([15, -39], [26, -38], [26, -32.6], [15, -34]), NACHT); hand(21, -35.8, "#e9bd9c", 3);
};
/** Lange, dünne Köchin mit rotem Tuch: kostet mit geschlossenen Augen. */
const kosterin = () => {
  A("M-8 -52C-4 -55 5 -55 8 -52C10 -42 9 -28 11 -10H-10C-9 -28 -10 -42 -8 -52Z", "#d8a03a");
  schuerze("M-5 -47H6L9 -10H-8Z");
  T("M-7 -50C-13 -42 -13 -34 -5 -30", 4.6, "#d8a03a"); hand(-3, -29.6, "#875640", 2.4);
  T("M0.4 -53V-57", 4.2, "#875640");
  F("M-6 -66C-13 -66 -14 -60 -11 -57L-5 -60Z", "#a93a34");
  kopf(1, -63, "#875640", 5, 6.4);
  A("M-5 -62C-7 -73 1 -76 5 -73C8 -72 8 -68 7 -66C2 -69 -3 -67 -5 -62Z", ROT);
  gesicht(1, -62, { v: 1.2, mund: 0, zu: true });
  T("M8 -49C17 -44 18 -51 13 -56", 4.6, "#d8a03a"); T("M4.8 -57.4L25 -63", 2.2, "#b98246"); F(K(5.4, -57.6, 2.6, 1.9), "#b98246"); hand(14, -59.6, "#875640", 2.5);
};
/** Kleiner Lagerist auf dem Tritt, Bleistift hinterm Ohr, Klemmbrett: zählt. */
const zaehler = () => {
  T("M-4 -26L-5 -4M4 -26L5 -4", 6, "#5c4a3c"); schuh(-6, 0); schuh(4, 0);
  A("M-8 -48C-4 -51 5 -51 8 -48L8 -23H-8Z", GRUEN); T("M0 -48V-24M-7 -34H-2M2 -34H7", 0.9, INK, 0, 0.45);
  T("M-7 -46C-13 -40 -11 -33 -3 -33", 4.8, GRUEN);
  A(P([-4, -42], [9, -40], [7, -24], [-6, -26]), "#c9995c"); F(P([-2.6, -39.6], [7.4, -38], [5.8, -26.6], [-4, -28]), WEISS); T("M-.4 -36.6l5 .7M-.9 -33.4l5 .7M-1.3 -30.4l3 .4", 0.8, INK, 0, 0.6); hand(-5, -32, "#efcdb4", 2.2);
  T("M0.4 -49V-53", 4, "#efcdb4");
  kopf(1, -59, "#efcdb4", 5.4, 6);
  F("M-5 -58C-7 -67 2 -69 6 -66C8 -64 7.4 -62 6.6 -60.6C3 -63.6 -1 -63.4 -3 -62.4L-3.4 -57Z", "#d6d9d8");
  gesicht(1, -58.4, { v: 1.6, mund: 0 }); T("M-6.4 -62.4L1 -60.4", 1.5, GELB);
  T("M7 -46C13 -46 17 -51 20 -58", 4.8, GRUEN); hand(20.8, -60, "#efcdb4", 2.2); T("M21 -61l2.4 -4", 1.7, "#efcdb4");
};
/** Junger Koch mit Brille und Rastazopf: liest an der Tafel nach. */
const leser = () => {
  A("M-8.4 -47C-5 -50 5 -50 8.4 -47L10 -12H-10Z", WEISS); T("M-2.6 -46V-14M2.6 -46V-14", 0.8, "#8b9bb0"); 
  schuerze("M-10 -28H10L11 -12H-11Z", ROT);
  T("M-7.6 -45C-14 -40 -14 -32 -8 -26", 4.8, WEISS); hand(-7, -24.4, "#a2694b", 2.4);
  T("M0 -48V-52", 4.2, "#a2694b");
  F("M-5 -62L-9 -44L-6 -43L-3 -56ZM-6 -60L-12 -47L-9 -45L-4 -54Z", "#241a1c");
  kopf(0, -58, "#a2694b", 5.4, 6.4);
  F("M-6 -57C-8 -68 0 -70 3 -68C8 -68 8 -61 6 -57C5 -61 3 -63 0 -63.4C-3 -63 -5 -61 -6 -57Z", "#241a1c");
  T(`${K(-1.6, -57.4, 2.1)}${K(4, -57.4, 2.1)}M.5 -57.6h1.4`, 0.9); F(K(-1.2, -57.8, 0.7), INK); F(K(4.4, -57.8, 0.7), INK); T("M0 -53.6h2.8", 0.95);
  T("M8 -45C16 -45 19 -52 17 -60", 4.8, WEISS); hand(16.6, -62, "#a2694b", 2.4); T("M16.6 -63l-.4 -4.6", 1.8, "#a2694b");
};
/** Breite Frau mit roten Locken und Kelle: teilt aus. */
const ausgeberin = () => {
  A("M-13 -45C-8 -49 8 -49 13 -45C18 -36 18 -24 17 -12H-17C-18 -24 -18 -36 -13 -45Z", PETROL);
  schuerze("M-9 -40C-4 -36 4 -36 9 -40L14 -12H-14Z");
  T("M-12 -42C-20 -35 -20 -27 -13 -23", 6, PETROL); hand(-11, -22, "#f0cdb6", 2.8);
  T("M0 -46V-50", 5, "#f0cdb6");
  for (const [x, y, r] of [[-7, -58, 5], [7.4, -58, 5], [-5, -64, 5], [5.4, -64.4, 5], [0, -67, 5], [-7.6, -53, 3.6], [8, -53, 3.6]]) F(K(x, y, r), "#b5532c");
  kopf(0, -57, "#f0cdb6", 6, 6.8); F(K(-3.8, -54, 1.4, 1), "#e58f7c", 0.6); F(K(4.6, -54, 1.4, 1), "#e58f7c", 0.6);
  gesicht(0, -57.4, { v: 0.5 });
  T("M12 -42C20 -39 23 -34 25 -31", 6, PETROL); T("M26 -33L40 -24", 2.2, BLECH_TIEF); A("M36 -26H47C47 -19 37 -19 36 -26Z", BLECH); F("M37 -26C39 -30 44 -30 46 -26Z", ORANGE); hand(26, -31.4, "#f0cdb6", 2.8);
};
/** Spüler mit Kopfhörern und gelben Handschuhen. */
const spueler = () => {
  A("M-9 -47C-5 -50 5 -50 9 -47L10 -14H-10Z", "#46586b");
  schuerze("M-6 -42H7L10 -14H-9Z", "#d98a5a");
  T("M0 -48V-52", 4.6, "#d99f78");
  kopf(0, -58, "#d99f78", 5.8, 6.6);
  F("M-6 -59C-7 -69 7 -69 6.4 -59L4.6 -62.6L1 -61.6L-3 -63Z", "#3a241c");
  T("M-6.4 -57C-8.6 -71 9 -71 6.8 -57", 1.8, ROT); A(K(-6.6, -56.6, 2, 3), ROT); A(K(7, -56.6, 2, 3), ROT);
  gesicht(0, -57.4, { mund: 1, v: 0.4 });
  A(K(13, -33, 10.5, 10), WEISS); F(K(13, -33, 6.6, 6.2), "#dfe6e6");
  T("M-8 -45C-15 -38 -12 -31 -5 -30", 4.8, "#46586b"); T("M-8 -30.6L4 -30", 5.6, GELB); hand(5.6, -30, GELB, 3);
  T("M8 -45C17 -44 23 -40 24 -35", 4.8, "#46586b"); T("M24.4 -37L22 -30", 5.6, GELB); hand(21.4, -29.4, GELB, 3);
};

// ─── Geräte, wie sie in Großküchen wirklich stehen. Unterkante auf (0, 0) ────
/** Gemüseschneider: oben Möhren rein, vorn Scheiben raus. */
const schneider = () => {
  A(R(-22, -44, 42, 44, 3), BLECH); F(R(-22, -10, 42, 10), BLECH_TIEF);
  moehre(-4, -72, 0.9, 82);
  A(P([-17, -66], [15, -66], [8, -44], [-10, -44]), "#e3e9ec");
  F(K(-8, -26, 8), WEISS); T("M-8 -33V-19M-15 -26H-1", 2, NACHT);
  A(P([10, -36], [30, -20], [30, -12], [10, -20]), "#e3e9ec");
  F(K(14, -40, 2.6), GRUEN);
  for (const [x, y] of [[36, -4], [43, -3], [31, -3], [39, -9], [48, -3]]) A(K(x, y, 4.4, 3.2), ORANGE);
};
/** Messfühler im Topf mit Anzeige. */
const messfuehler = (gespiegelt = false) => {
  T("M44 -44C40 -78 16 -80 6 -56", 2.4, NACHT); T("M44 -46V-30", 4, BLECH);
  A(R(-24, -58, 42, 58, 3), WEISS); F(R(-18, -52, 30, 20), NACHT);
  W(-3, -36.4, "0,8", 17, { fill: "#f2d25a", ...(gespiegelt ? { transform: "translate(-6 0) scale(-1 1)" } : {}) });
  T("M-17 -14h28", 3.2, BLECH); T("M-17 -14h17", 3.2, ROT); T("M-17 -24h16", 2, BLECH_TIEF);
};
/** Kamera an der Schiene, die das Regal abzählt. */
const regalkamera = () => {
  kegel(P([576, 24], [724, 76], [724, 138], [560, 138]));
  A(P([548, 12], [580, 18], [576, 34], [546, 27]), WEISS); F(K(574, 26, 5), NACHT); F(K(552, 18, 1.8), ROT);
  for (const [x, y] of [[568, 114], [609, 118], [641, 106], [681, 106]]) T(`M${x} ${y + 6}v-6h6M${x + 24} ${y + 6}v-6h-6`, 2, ROT);
};
const zaehlschirm = () => schirm(496, 146, 46, 34, () => { W(23, 24, "12", 21, { fill: WEISS }); });
/** Tablet, das die Liste mit den Tabletts abgleicht. */
const liste = () => {
  T("M0 0L-7 -12", 4, BLECH_TIEF); 
  an(-24, -62, 1, () => schirm(0, 0, 48, 54, () => {
    for (const [y, f] of [[12, "#8fd0a5"], [24, "#8fd0a5"], [36, "#ee7466"]]) { F(R(8, y - 3, 6, 6), f); T(`M19 ${y}h19`, 2.4, WEISS); }
  }), 5);
};
/** Ausgabeautomat mit drei Schächten. */
const automat = () => {
  A(R(-38, -76, 76, 14, 2), NACHT); A(R(-38, -64, 8, 64), BLECH_TIEF); A(R(30, -64, 8, 64), BLECH_TIEF);
  [[-19, ORANGE], [0, "#efe0b0"], [19, "#7fae52"]].forEach(([x, f]) => { A(P([x - 8, -62], [x + 8, -62], [x + 7, -38], [x + 3, -30], [x - 3, -30], [x - 7, -38]), "#dfeaf0"); F(P([x - 6.6, -54], [x + 6.6, -54], [x + 5.6, -39], [x + 2, -33], [x - 2, -33], [x - 5.6, -39]), f); });
  teller(0, -3, 27); F(K(-9, -6, 8, 4), ORANGE); F(K(8, -5, 8, 4), "#7fae52"); T("M0 -30V-9", 3, "#efe0b0"); F(K(0, -7, 6, 4), "#efe0b0");
  F(K(-28, -69, 2.4), "#8fd0a5");
};
/** Haubenspülmaschine, halb offen, Dampf quillt heraus. */
const spuelmaschine = () => {
  T("M-26 -92c-8 -8 6 -12 0 -20M2 -94c-8 -8 6 -12 0 -20", 3, WEISS, 0, 0.85);
  A(R(-44, -26, 88, 26), BLECH_TIEF); 
  F(R(-38, -56, 76, 34), "#33475e");
  for (let i = 0; i < 5; i += 1) A(K(-26 + i * 13, -31, 5.4, 13), WEISS);
  T("M-36 -20H36", 4, ROT);
  A(P([-46, -88], [46, -88], [48, -46], [-48, -46]), "#e3e9ec"); F(P([-46, -88], [46, -88], [46, -80], [-46, -80]), BLECH);
  T("M-26 -58H26", 4, NACHT); F(K(36, -70, 3), "#8fd0a5"); F(K(27, -70, 3), ROT);
};

/** Je Station: hinten (hinter der Zeile) oder vorn, und was bei Mensch, Maschine und beiden zusammen zu sehen ist. */
export const KUECHE = {
  schneiden: { ebene: 0, mensch: () => an(76, 241, 1.72, koch), maschine: () => an(66, 206, 1.12, schneider), zusammen: () => { an(92, 241, 1.72, koch); an(34, 206, 1, schneider); } },
  schmecken: { ebene: 0, mensch: () => an(224, 240, 1.56, kosterin), maschine: () => an(226, 206, 1.05, messfuehler), zusammen: () => { an(206, 240, 1.56, kosterin); an(362, 206, 0.86, () => messfuehler(true), 0, -0.86); } },
  allergie: { ebene: 0, mensch: () => an(412, 244, 1.62, leser), maschine: () => an(424, 206, 1.2, liste), zusammen: () => { an(398, 244, 1.62, leser); an(456, 206, 0.95, liste); } },
  zaehlen: { ebene: 0, mensch: () => { tritt(); an(516, 262, 1.62, zaehler); }, maschine: () => { regalkamera(); zaehlschirm(); }, zusammen: () => { regalkamera(); tritt(); an(516, 262, 1.62, zaehler); } },
  ausgeben: { ebene: 1, mensch: () => an(166, 366, 1.86, ausgeberin), maschine: () => an(172, 319, 1.15, automat), zusammen: () => { an(132, 366, 1.86, ausgeberin); an(212, 319, 0.9, automat); } },
  spuelen: { ebene: 1, mensch: () => an(620, 342, 1.72, spueler), maschine: () => an(608, 302, 1.02, spuelmaschine), zusammen: () => { an(574, 342, 1.72, spueler); an(646, 302, 0.8, spuelmaschine); } },
};
function tritt() {
  A(P([490, 262], [544, 262], [548, 284], [486, 284]), ROT);
  F(P([497, 268], [537, 268], [539, 284], [495, 284]), "#8f2f2b");
}
