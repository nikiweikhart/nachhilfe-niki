// Inhalte liegen als Dateien im Repo (versioniert, Claude pflegt sie).
// In der Datenbank steht nur, was Schüler und Niki damit tun (Stand, Pins, Notizen).

export type Stufe = "Einstieg" | "Übung" | "Schularbeit-Niveau" | "Matura-Niveau";
export type Quelle =
  | "selbst gemacht"
  | "selbst gemacht im Matura-Stil"
  | "Matura-Aufgabenpool"
  | "Unterricht"
  | "Mathebuch";

/** Text mit Formeln: alles zwischen \( und \) wird als LaTeX gesetzt. */
export type MathText = string;

type Basis = {
  id: string; // global eindeutig, ändert sich nie (Fortschritt hängt daran)
  unterthema: string;
  typ: string; // Aufgabentyp: was die Aufgabe eigentlich verlangt
  stufe: Stufe;
  quelle: Quelle;
  frage: MathText;
  loesung: MathText;
  geogebra?: string; // optionaler Hinweis „So in GeoGebra“
  platz?: "klein" | "mittel" | "gross"; // Platz zum Rechnen auf dem Arbeitsblatt
};

export type Aufgabe =
  | (Basis & { art: "ankreuzen"; optionen: MathText[]; richtig: number[] }) // 1 richtig
  | (Basis & { art: "mehrfach"; optionen: MathText[]; richtig: number[] }) // mehrere richtig (z. B. 2 aus 5)
  | (Basis & { art: "zahl"; richtig: number; einheit?: string; label?: string })
  | (Basis & { art: "aufdecken" }) // auf Papier rechnen, Lösung aufdecken
  | (Basis & { art: "original"; bilder: string[]; loesungBilder?: string[] }); // Original als Bild (Pool, Unterricht), unverändert; Lösungsbilder nur für Niki

export type LeitfadenPhase = { phase: string; punkte: MathText[] };

/** Für Schüler sichtbar: So geht's, Schritt für Schritt, mit vorgerechneten Beispielen. */
export type Erklaerung = {
  schritte: MathText[];
  beispiele: { aufgabe: MathText; weg: { r: MathText; w?: MathText }[] }[];
};

export type Unterthema = {
  id: string;
  name: string;
  kurz: string;
  grundkompetenz?: string;
  bereit: boolean;
  leitfaden: LeitfadenPhase[];
  typischeFehler?: MathText;
  erklaerung?: Erklaerung;
};

export type Thema = {
  id: string;
  name: string;
  symbol: string;
  stufe: string; // z. B. „8. Klasse“
  klassen: number[]; // für welche Schulstufen (aus der Klasse des Schülers, z. B. „3a“ → 3)
  unterthemen: Unterthema[];
  aufgaben: Aufgabe[];
};
