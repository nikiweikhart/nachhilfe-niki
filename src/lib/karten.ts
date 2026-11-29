import type { Aufgabe } from "@/content/types";
import type { KartenDaten } from "@/components/AufgabeKarte";
import { mathHtml } from "./math";

// Formeln setzen (KaTeX) kostet Zeit. Inhalte ändern sich nur mit neuem Build, daher einmal pro Aufgabe merken.
const merk = new Map<string, KartenDaten>();

export function karte(a: Aufgabe, istNiki = false): KartenDaten {
  const k = `${istNiki ? 1 : 0}:${a.id}`;
  let d = merk.get(k);
  if (!d) merk.set(k, (d = baue(a, istNiki)));
  return d;
}

function baue(a: Aufgabe, istNiki: boolean): KartenDaten {
  const basis = {
    id: a.id, typ: a.typ, stufe: a.stufe, quelle: a.quelle, art: a.art,
    frage: mathHtml(a.frage), loesung: mathHtml(a.loesung), geogebra: a.geogebra,
  };
  switch (a.art) {
    case "ankreuzen":
    case "mehrfach":
      return { ...basis, optionen: a.optionen.map(mathHtml), richtig: a.richtig };
    case "zahl":
      return { ...basis, richtig: a.richtig, label: a.label ? mathHtml(a.label) : undefined, einheit: a.einheit };
    case "original":
      return { ...basis, bilder: a.bilder, loesungBilder: istNiki ? a.loesungBilder : undefined };
    default:
      return basis;
  }
}
