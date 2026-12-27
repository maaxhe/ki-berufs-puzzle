import { EN } from "@/lib/sprache";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Dieselbe Wahl wie auf coxilab.de und in den anderen Werkzeugen (dort public/sprachwahl.js). */
const KEY = "coxilab-sprache";

/**
 * Läuft im <head> vor dem ersten Zeichnen. Wer Englisch gewählt hat, kommt von der deutschen Seite auf dieselbe englische,
 * ein Link mit ?lang=de zurück. Links für die Klasse richten sich nur nach ihrer Adresse, nicht nach einer alten Wahl
 * auf dem Gerät: Gedruckte QR-Codes bleiben deutsch.
 */
export const SPRACH_SCRIPT = `(function(){var EN=${EN},B=${JSON.stringify(BASE)},K="${KEY}",d=document.documentElement,zu=d.hasAttribute("data-schueler"),p=new URLSearchParams(location.search),l=p.get("lang"),w=l;
function lies(s){try{return window[s].getItem(K)}catch(e){return null}}
if(l==="de"||l==="en"){try{sessionStorage.setItem(K,l);if(!zu)localStorage.setItem(K,l)}catch(e){}}
else w=EN?"en":lies("sessionStorage")||(zu?null:lies("localStorage"));
if((w==="en")===EN||(EN&&w!=="de"))return;
p.delete("lang");var q=String(p),h=EN?B.replace(/\\/en$/,""):B+"/en",r=location.pathname.slice(B.length).replace(/^\\/$/,"");
location.replace((h+r||"/")+(q?"?"+q:"")+location.hash)})();`;

/** Knopf in der Leiste: dieselbe Seite in der anderen Sprache. */
export function wechsleSprache(neu: "de" | "en") {
  try {
    sessionStorage.setItem(KEY, neu);
    if (!document.documentElement.hasAttribute("data-schueler")) localStorage.setItem(KEY, neu);
  } catch {
    // Speicher gesperrt: Die Adresse sagt es dann allein.
  }
  const rest = window.location.pathname.slice(BASE.length).replace(/^\/$/, "");
  const start = EN ? BASE.replace(/\/en$/, "") : `${BASE}/en`;
  window.location.href = (start + rest || "/") + window.location.search + window.location.hash;
}

/** Wer hier Englisch liest, bekommt auch die anderen Werkzeuge auf Englisch. */
export function linkMitSprache(href: string): string {
  const url = new URL(href, window.location.href);
  if (!/^(rover\.)?coxilab\.de$/.test(url.hostname) || url.pathname.startsWith("/jobs") || url.searchParams.has("lang")) return href;
  if (url.pathname.startsWith("/dilemma/")) {
    if (!url.pathname.startsWith("/dilemma/en/")) url.pathname = url.pathname.replace("/dilemma/", "/dilemma/en/");
  } else url.searchParams.set("lang", "en");
  return url.href;
}
