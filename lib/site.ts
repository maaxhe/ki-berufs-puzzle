/**
 * Öffentliche Basis-URL (inkl. Unterpfad, falls vorhanden) für Sitemap, Canonicals, Open-Graph-Links und den Raum-QR-Code.
 * Die englische Fassung liegt darunter in /en, ihr QR-Code führt deshalb auch die Klasse auf die englischen Seiten.
 */
export const SITE_URL_DE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://coxilab.de/jobs";
export const SITE_URL = process.env.NEXT_PUBLIC_SPRACHE === "en" ? `${SITE_URL_DE}/en` : SITE_URL_DE;
