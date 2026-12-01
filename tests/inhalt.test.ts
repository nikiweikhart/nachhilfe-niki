// Prüft die Inhalte in src/content: findet kaputte IDs, Bilder und Formeln, bevor sie live gehen.
import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import katex from "katex";
import { ALLE_AUFGABEN, THEMEN, aufgabe, themaVonAufgabe, unterthemaById } from "@/content";
import { mathHtml } from "@/lib/math";
import { karte } from "@/lib/karten";
import { fortschritt, lampe } from "@/lib/fortschritt";

const formeln = (t: string) => [...t.matchAll(/\\\(([\s\S]*?)\\\)/g)].map((m) => m[1]);
function texte(a: (typeof ALLE_AUFGABEN)[number]): string[] {
  const t = [a.frage, a.loesung];
  if (a.art === "ankreuzen" || a.art === "mehrfach") t.push(...a.optionen);
  if (a.art === "zahl" && a.label) t.push(a.label);
  return t;
}

describe("Inhalte", () => {
  it("Aufgaben-IDs sind eindeutig", () => {
    const ids = ALLE_AUFGABEN.map((a) => a.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it("Unterthemen-IDs sind eindeutig und jede Aufgabe gehört zu einem Unterthema ihres Themas", () => {
    for (const t of THEMEN) {
      const uids = t.unterthemen.map((u) => u.id);
      expect(new Set(uids).size).toBe(uids.length);
      for (const a of t.aufgaben) expect(uids, a.id).toContain(a.unterthema);
    }
  });

  it("Ankreuz-Aufgaben haben gültige richtige Antworten", () => {
    for (const a of ALLE_AUFGABEN) {
      if (a.art !== "ankreuzen" && a.art !== "mehrfach") continue;
      expect(a.richtig.length, a.id).toBeGreaterThan(0);
      if (a.art === "ankreuzen") expect(a.richtig.length, a.id).toBe(1);
      for (const r of a.richtig) expect(r >= 0 && r < a.optionen.length, a.id).toBe(true);
      expect(new Set(a.richtig).size, a.id).toBe(a.richtig.length);
    }
  });

  it("Zahl-Aufgaben haben eine endliche Lösung", () => {
    for (const a of ALLE_AUFGABEN) if (a.art === "zahl") expect(Number.isFinite(a.richtig), a.id).toBe(true);
  });

  it("alle Bilder liegen in private/ und Lösungsbilder heißen loesung…", () => {
    for (const a of ALLE_AUFGABEN) {
      if (a.art !== "original") continue;
      expect(a.bilder.length, a.id).toBeGreaterThan(0);
      for (const b of a.bilder) {
        expect(existsSync(path.join("private", b)), b).toBe(true);
        expect(path.basename(b).toLowerCase().startsWith("loesung"), `Leere Fassung darf nicht loesung… heißen: ${b}`).toBe(false);
      }
      for (const b of a.loesungBilder ?? []) {
        expect(existsSync(path.join("private", b)), b).toBe(true);
        expect(path.basename(b).toLowerCase().startsWith("loesung"), `Lösungsbild muss loesung… heißen (sonst sehen es Schüler): ${b}`).toBe(true);
      }
    }
  });

  it("alle Formeln lassen sich fehlerfrei setzen", () => {
    const fehler: string[] = [];
    const pruefe = (wo: string, t: string) => {
      for (const f of formeln(t)) {
        try { katex.renderToString(f, { throwOnError: true }); } catch (e) { fehler.push(`${wo}: ${f} → ${(e as Error).message}`); }
      }
      const auf = (t.match(/\\\(/g) ?? []).length, zu = (t.match(/\\\)/g) ?? []).length;
      if (auf !== zu) fehler.push(`${wo}: \\( und \\) passen nicht zusammen`);
    };
    for (const a of ALLE_AUFGABEN) texte(a).forEach((t) => pruefe(a.id, t));
    for (const t of THEMEN) for (const u of t.unterthemen) {
      u.leitfaden.forEach((p) => p.punkte.forEach((x) => pruefe(`${u.id} Leitfaden`, x)));
      if (u.typischeFehler) pruefe(`${u.id} typische Fehler`, u.typischeFehler);
    }
    expect(fehler).toEqual([]);
  });

  it("Nachschlagen findet jede Aufgabe und ihr Thema", () => {
    for (const a of ALLE_AUFGABEN) {
      expect(aufgabe(a.id)).toBe(a);
      expect(themaVonAufgabe(a.id)?.aufgaben).toContain(a);
      expect(unterthemaById(a.unterthema)).toBeDefined();
    }
    expect(aufgabe("gibt-es-nicht")).toBeUndefined();
  });
});

describe("Formeln und Karten", () => {
  it("Text außerhalb von Formeln wird entschärft (kein HTML einschleusbar)", () => {
    expect(mathHtml('<script>alert(1)</script> & "x"')).toBe("&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;x&quot;");
    expect(mathHtml("a \\(x^2\\) b")).toContain("katex");
  });

  it("Schüler bekommen keine Lösungsbilder mitgeschickt", () => {
    for (const a of ALLE_AUFGABEN) {
      if (a.art !== "original") continue;
      expect(karte(a, false).loesungBilder).toBeUndefined();
      if (a.loesungBilder?.length) expect(karte(a, true).loesungBilder).toEqual(a.loesungBilder);
    }
  });
});

describe("Fortschritt", () => {
  const t = THEMEN[0];
  const u = t.unterthemen.find((x) => x.bereit && t.aufgaben.some((a) => a.unterthema === x.id))!;
  const ids = t.aufgaben.filter((a) => a.unterthema === u.id).map((a) => a.id);

  it("zählt richtig und färbt die Ampel", () => {
    expect(lampe(u, fortschritt(t, u, {}))).toBe("var(--idle)");
    const alle = Object.fromEntries(ids.map((id) => [id, "sitzt" as const]));
    expect(fortschritt(t, u, alle)).toMatchObject({ sitzt: ids.length, gesamt: ids.length });
    expect(lampe(u, fortschritt(t, u, alle))).toBe("var(--ok)");
    expect(lampe(u, fortschritt(t, u, { ...alle, [ids[0]]: "nochmal" }))).toBe("var(--warn)");
  });
});

describe("Stunden", () => {
  it("IDs eindeutig, Bilder vorhanden, Lösungen heißen loesung…, Start im Rahmen", async () => {
    const { STUNDEN } = await import("@/content/stunden");
    expect(new Set(STUNDEN.map((s) => s.id)).size).toBe(STUNDEN.length);
    for (const s of STUNDEN) {
      expect(s.seiten.length, s.id).toBeGreaterThan(0);
      for (const b of [...s.seiten, ...s.loesungen]) {
        expect(b.startsWith("stunden/"), b).toBe(true);
        expect(existsSync(path.join("private", b)), b).toBe(true);
      }
      for (const b of s.seiten) expect(path.basename(b).startsWith("loesung"), b).toBe(false);
      for (const b of s.loesungen) expect(path.basename(b).startsWith("loesung"), b).toBe(true);
      if (s.start) expect(s.start.seite >= 1 && s.start.seite <= s.seiten.length, s.id).toBe(true);
    }
  });
});
