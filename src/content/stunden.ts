// Stunden-Ansicht: Nikis Stundenblätter pro Schüler zum Zeigen statt Ausdrucken.
// Bilder liegen unter private/stunden/<ordner>/seite-NN.jpg bzw. loesung-NN.jpg (aus den PDFs in den Project Files).
// Lösungen sieht ein Schüler nur, wenn Niki sie für diese Stunde freigibt. IDs nie ändern.

export type Stunde = {
  id: string;
  schueler: string; // Vorname klein, z. B. „hana“
  nr: number;
  titel: string;
  datum?: string; // z. B. „26.11.“
  seiten: string[];
  loesungen: string[];
  start?: { seite: number; hinweis: string }; // Seite (ab 1), bei der die Ansicht aufgeht
};

const nn = (i: number) => String(i).padStart(2, "0");
const seiten = (ordner: string, von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, k) => `stunden/${ordner}/seite-${nn(von + k)}.jpg`);
const loesungen = (ordner: string, von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, k) => `stunden/${ordner}/loesung-${nn(von + k)}.jpg`);

export const STUNDEN: Stunde[] = [
  {
    id: "hana-1", schueler: "hana", nr: 1, datum: "26.11.",
    titel: "Ableiten, Integrieren von Hand, bestimmtes Integral",
    seiten: seiten("hana-1", 1, 5), loesungen: loesungen("hana-1", 1, 5),
  },
  {
    id: "hana-2", schueler: "hana", nr: 2, datum: "30.11.",
    titel: "Integrationsregeln, Fläche oder Integral",
    seiten: seiten("hana-2", 1, 14), loesungen: loesungen("hana-2", 1, 35),
  },
  {
    id: "hana-3", schueler: "hana", nr: 3, datum: "03.12.",
    titel: "Weiter ab Aufgabe 13, dann Flächeninhalt (Matura)",
    seiten: seiten("hana-2", 9, 14), loesungen: loesungen("hana-2", 16, 35),
    start: { seite: 1, hinweis: "Weiter bei Aufgabe 13" },
  },
];

const STUNDE = new Map(STUNDEN.map((s) => [s.id, s]));
export const stunde = (id: string) => STUNDE.get(id);
export const stundenVon = (name: string) => STUNDEN.filter((s) => s.schueler === name.trim().toLowerCase()).sort((a, b) => a.nr - b.nr);
