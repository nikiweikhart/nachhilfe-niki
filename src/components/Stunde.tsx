"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { freigabeSetzen } from "@/app/aktionen";

const src = (b: string) => `/datei/${b}`;

/** Blätter einer Stunde Seite für Seite, mit Vollbild zum Projizieren. */
export function StundenAnzeige({ seiten, loesungen, start, hinweis }: { seiten: string[]; loesungen: string[]; start: number; hinweis?: string }) {
  const [modus, setModus] = useState<"a" | "l">("a");
  const [pos, setPos] = useState({ a: Math.min(Math.max(start, 0), seiten.length - 1), l: 0 });
  const [voll, setVoll] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const liste = modus === "a" ? seiten : loesungen;
  const i = pos[modus];

  const gehe = useCallback((d: number) => setPos((p) => ({ ...p, [modus]: Math.min(Math.max(p[modus] + d, 0), liste.length - 1) })), [modus, liste.length]);

  useEffect(() => {
    const taste = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); gehe(1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); gehe(-1); }
      if (e.key.toLowerCase() === "l" && loesungen.length) setModus((m) => (m === "a" ? "l" : "a"));
    };
    const fs = () => setVoll(!!document.fullscreenElement);
    window.addEventListener("keydown", taste);
    document.addEventListener("fullscreenchange", fs);
    return () => { window.removeEventListener("keydown", taste); document.removeEventListener("fullscreenchange", fs); };
  }, [gehe, loesungen.length]);

  // nächste Seite schon laden, damit das Blättern sofort geht
  useEffect(() => { if (liste[i + 1]) { const im = new Image(); im.src = src(liste[i + 1]); } }, [liste, i]);

  const vollbild = () => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen?.());

  return (
    <div ref={box} className={`stunde ${voll ? "voll" : ""}`}>
      <div className="stunde-leiste">
        {loesungen.length > 0 ? (
          <div className="seg" role="tablist">
            <button role="tab" aria-selected={modus === "a"} className={modus === "a" ? "on" : ""} onClick={() => setModus("a")}>Aufgaben</button>
            <button role="tab" aria-selected={modus === "l"} className={modus === "l" ? "on" : ""} onClick={() => setModus("l")}>Lösungen</button>
          </div>
        ) : <span />}
        <span className="note">Seite {i + 1} von {liste.length}</span>
        <button className="btn ghost" onClick={vollbild}>{voll ? "Vollbild beenden" : "Vollbild"}</button>
      </div>
      {hinweis && modus === "a" && i === start && <p className="stunde-hinweis">{hinweis}</p>}
      <div className="stunde-blatt" onClick={(e) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); gehe(e.clientX - r.left > r.width / 2 ? 1 : -1); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src(liste[i])} alt={`${modus === "a" ? "Aufgaben" : "Lösungen"}, Seite ${i + 1}`} />
      </div>
      <div className="stunde-leiste">
        <button className="btn ghost" onClick={() => gehe(-1)} disabled={i === 0}>‹ Zurück</button>
        <button className="btn" onClick={() => gehe(1)} disabled={i === liste.length - 1}>Weiter ›</button>
      </div>
    </div>
  );
}

const STUFEN = ["Gesperrt", "Aufgaben", "Mit Lösungen"];

/** Niki: Stunde für den Schüler freischalten (0 = gesperrt, 1 = Aufgaben, 2 = mit Lösungen). */
export function FreigabeWahl({ schuelerId, stundeId, stufe }: { schuelerId: string; stundeId: string; stufe: number }) {
  const [wert, setWert] = useState(stufe);
  const [laeuft, start] = useTransition();
  const [fehler, setFehler] = useState(false);
  useEffect(() => setWert(stufe), [stufe]);
  const setze = (s: number) => {
    const vorher = wert;
    setWert(s); setFehler(false);
    start(async () => {
      try { await freigabeSetzen(schuelerId, stundeId, s); } catch { setWert(vorher); setFehler(true); }
    });
  };
  return (
    <div className="row">
      <div className="seg" aria-busy={laeuft}>
        {STUFEN.map((t, s) => (
          <button key={t} className={wert === s ? "on" : ""} onClick={() => setze(s)} disabled={laeuft}>{t}</button>
        ))}
      </div>
      {fehler && <span className="note" style={{ color: "var(--danger)" }}>Nicht gespeichert, bitte nochmal.</span>}
    </div>
  );
}
