import { readFile } from "node:fs/promises";
import path from "node:path";
import { aktuellerNutzer } from "@/lib/auth";
import { freigabenVon } from "@/lib/db";
import { stundenVon } from "@/content/stunden";

// Originalaufgaben (Pool, Unterlagen) liegen in /private und sind nur angemeldet abrufbar.
const BASIS = path.join(process.cwd(), "private");
const TYPEN: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".pdf": "application/pdf" };

export async function GET(_: Request, { params }: { params: Promise<{ pfad: string[] }> }) {
  const n = await aktuellerNutzer();
  if (!n) return new Response("Nicht angemeldet", { status: 401 });
  const { pfad } = await params;
  if (n.rolle !== "admin") {
    if (pfad[0] === "stunden") {
      // Stundenblätter: nur, was Niki für diesen Schüler freigeschaltet hat (Lösungen nur mit Lösungs-Freigabe)
      const datei = pfad.join("/");
      const fg = await freigabenVon(n.id);
      const erlaubt = stundenVon(n.name).some((s) => fg[s.id] && (s.seiten.includes(datei) || (fg[s.id].loesungen && s.loesungen.includes(datei))));
      if (!erlaubt) return new Response("Nicht gefunden", { status: 404 });
    } else if (pfad.some((p) => p.toLowerCase().startsWith("loesung"))) {
      // Lösungsfassungen sonst nur für Niki
      return new Response("Nicht gefunden", { status: 404 });
    }
  }
  const ziel = path.resolve(BASIS, ...pfad);
  if (!ziel.startsWith(BASIS + path.sep)) return new Response("Nicht gefunden", { status: 404 });
  const typ = TYPEN[path.extname(ziel).toLowerCase()];
  if (!typ) return new Response("Nicht gefunden", { status: 404 });
  try {
    const daten = await readFile(ziel);
    return new Response(new Uint8Array(daten), { headers: { "content-type": typ, "cache-control": "private, max-age=604800", "x-content-type-options": "nosniff" } });
  } catch {
    return new Response("Nicht gefunden", { status: 404 });
  }
}
