// Was Schulküche und Bauernhof gemeinsam haben: Farben, Stellen im Bild, Gesichter und Hände.
import { A, F, INK, K, T, gruppe } from "./feder.js";

export const WEISS = "#fdfcf7";
export const ROT = "#c9473f";
export const ORANGE = "#e8633f";
export const GELB = "#e2b53f";
export const GRUEN = "#4f8a6d";
export const PETROL = "#5fa39a";
export const BLAU = "#3f6c96";
export const NACHT = "#1d2f4d";
export const HOLZ = "#8a5a34";
export const VIOLETT = "#7a66c2";
export const BLECH = "#c3ccd3";
export const BLECH_TIEF = "#94a3ad";

/** Zeichnet f an der Stelle (x, y), s-mal so groß. Ein negatives sx spiegelt. */
export const an = (x, y, s, f, dreh = 0, sx = s) => gruppe({ transform: `translate(${x} ${y}) rotate(${dreh}) scale(${sx} ${s})` }, f);

/** Augen und Mund. v schiebt den Blick zur Seite, zu = geschlossene Augen. */
export const gesicht = (x, y, { v = 0, mund = 1, zu = false, weit = 2.2 } = {}) => {
  for (const s of [-1, 1]) {
    if (zu) T(`M${x + s * weit + v - 1} ${y}q1 1 2 0`, 0.9);
    else F(K(x + s * weit + v, y, 0.8, 0.95), INK);
  }
  const m = y + 3.4;
  T(mund > 0 ? `M${x - 1.7 + v} ${m}q1.7 1.7 3.4 -.2` : mund < 0 ? `M${x - 1.6 + v} ${m + 1}q1.6 -1.5 3.2 0` : `M${x - 1.4 + v} ${m + 0.4}h2.8`, 0.95);
};
export const hand = (x, y, haut, r = 2.3) => F(K(x, y, r), haut);
export const schuh = (x, y, farbe = "#2a2f3a", r = 1) => F(`M${x - 2.6 * r} ${y - 3.6}H${x + 1.8 * r}L${x + 5.8 * r} ${y - 1.6}V${y}H${x - 2.6 * r}Z`, farbe);
export const kopf = (x, y, haut, b = 5.2, h = 6.2) => A(`M${x - b} ${y - 1}C${x - b} ${y - h - 1.6} ${x + b} ${y - h - 1.6} ${x + b} ${y - 1}C${x + b} ${y + h * 0.72} ${x + b * 0.6} ${y + h} ${x} ${y + h}S${x - b} ${y + h * 0.72} ${x - b} ${y - 1}Z`, haut);
/** Kleiner Bildschirm mit hellem Rahmen, Inhalt zeichnet f in 0..b mal 0..h. */
export const schirm = (x, y, b, h, f) =>
  an(x, y, 1, () => {
    A(`M0 0H${b}V${h}H0Z`, NACHT);
    F(`M3 3H${b - 3}V${h - 3}H3Z`, "#2f5f8a");
    f();
  });
/** Lichtkegel einer Kamera. */
export const kegel = (d) => F(d, "#f2d25a", 0.3);
