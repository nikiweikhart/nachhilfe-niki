import type { Aufgabe, Thema, Unterthema } from "./types";
import { integral } from "./integral";

export const THEMEN: Thema[] = [integral];

export const ALLE_AUFGABEN: Aufgabe[] = THEMEN.flatMap((t) => t.aufgaben);

// Nachschlagen per Map statt jedes Mal die ganze Liste durchzugehen
const AUFGABE = new Map(ALLE_AUFGABEN.map((a) => [a.id, a]));
const THEMA_VON = new Map(THEMEN.flatMap((t) => t.aufgaben.map((a) => [a.id, t] as const)));
const UNTERTHEMA = new Map(THEMEN.flatMap((t) => t.unterthemen.map((u) => [u.id, u] as const)));

export function thema(id: string): Thema | undefined {
  return THEMEN.find((t) => t.id === id);
}

export function unterthema(themaId: string, utId: string): Unterthema | undefined {
  return thema(themaId)?.unterthemen.find((u) => u.id === utId);
}

export function unterthemaById(utId: string): Unterthema | undefined {
  return UNTERTHEMA.get(utId);
}

export function aufgabe(id: string): Aufgabe | undefined {
  return AUFGABE.get(id);
}

export function themaVonAufgabe(id: string): Thema | undefined {
  return THEMA_VON.get(id);
}

export const STUFEN = ["Einstieg", "Übung", "Matura-Niveau"] as const;
