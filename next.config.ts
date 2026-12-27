import type { NextConfig } from "next";

// BASE_PATH: nur gesetzt, wenn die App unter einem Unterpfad läuft (z. B. /jobs auf future.maximilianherrmann.com).
// Auch auf coxilab.de läuft sie unter /jobs. Lokal bleibt die Variable leer.
const grundpfad = process.env.BASE_PATH || "";

// Zwei Sprachen: scripts/bauen.mjs baut erst die englische Fassung als fertige Dateien nach public/en, dann die deutsche App, die sie mit ausliefert.
const en = process.env.NEXT_PUBLIC_SPRACHE === "en";
const basePath = (en ? `${grundpfad}/en` : grundpfad) || undefined;

const nextConfig: NextConfig = {
  basePath,
  // Der Raumdienst liegt für beide Sprachen an derselben Stelle, lib/raumApi.ts fragt deshalb nach dem Pfad ohne /en.
  env: { NEXT_PUBLIC_BASE_PATH: basePath ?? "", NEXT_PUBLIC_GRUNDPFAD: grundpfad },
  // Unter Unterpfad hinter nginx: Bilder direkt ausliefern, der Next-Bildoptimierer findet sie dort nicht.
  images: { unoptimized: !!basePath },
  turbopack: {
    root: __dirname,
  },
  ...(en
    ? { output: "export", distDir: ".next-en" }
    : {
        // Das Impressum liegt zentral auf coxilab.de (gilt für coxilab.de, dilemma und jobs).
        // Quelle explizit mit basePath, damit auch /jobs/impressum auf future.maximilianherrmann.com greift.
        async redirects() {
          return [
            {
              source: `${grundpfad}/impressum`,
              destination: "https://coxilab.de/impressum/",
              basePath: false,
              permanent: false,
            },
            {
              source: `${grundpfad}/datenschutz`,
              destination: "https://coxilab.de/impressum/#puzzle",
              basePath: false,
              permanent: false,
            },
          ];
        },
        // Das Vorschaubild hat dort keine Dateiendung.
        async headers() {
          return [{ source: "/en/opengraph-image", headers: [{ key: "Content-Type", value: "image/png" }] }];
        },
        // Die englischen Seiten sind Dateien in public/en: /en/klasse ist dort klasse.html.
        async rewrites() {
          return [
            { source: "/en", destination: "/en/index.html" },
            { source: "/en/:pfad*", destination: "/en/:pfad*.html" },
          ];
        },
      }),
};

export default nextConfig;
