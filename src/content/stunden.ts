// Stunden-Ansicht: Nikis Stundenblätter pro Schüler zum Zeigen statt Ausdrucken.
// Bilder liegen unter private/stunden/<ordner>/seite-NN.jpg bzw. loesung-NN.jpg (aus den PDFs in den Project Files).
// Lösungen sieht ein Schüler nur, wenn Niki sie für diese Stunde freigibt. IDs nie ändern.

export type Stunde = {
  id: string;
  schueler: string[]; // Vornamen klein, z. B. ["hana"]; Gruppe: mehrere Namen
  nr: number;
  titel: string;
  datum?: string; // z. B. „26.11.“
  seiten: string[];
  loesungen: string[];
  start?: { seite: number; hinweis: string }; // Seite (ab 1), bei der die Ansicht aufgeht
  app?: "drehkoerper"; // interaktive Ansicht unter den Blättern
};

const nn = (i: number) => String(i).padStart(2, "0");
const seiten = (ordner: string, von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, k) => `stunden/${ordner}/seite-${nn(von + k)}.jpg`);
const loesungen = (ordner: string, von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, k) => `stunden/${ordner}/loesung-${nn(von + k)}.jpg`);

export const STUNDEN: Stunde[] = [
  {
    id: "hana-1", schueler: ["hana"], nr: 1, datum: "26.11.",
    titel: "Ableiten, Integrieren von Hand, bestimmtes Integral",
    seiten: seiten("hana-1", 1, 5), loesungen: loesungen("hana-1", 1, 5),
  },
  {
    id: "hana-2", schueler: ["hana"], nr: 2, datum: "30.11.",
    titel: "Integrationsregeln, Fläche oder Integral",
    seiten: seiten("hana-2", 1, 14), loesungen: loesungen("hana-2", 1, 35),
  },
  {
    id: "hana-3", schueler: ["hana"], nr: 3, datum: "03.12.",
    titel: "GeoGebra, Mappe ab Aufgabe 14, Matura Flächeninhalt",
    // GeoGebra-Spickblatt, Stunde-2-Mappe (Aufgaben 13–22), 6 Matura-Aufgaben Flächeninhalt (1_525, 1_380, 1_751, 1_703, 1_1285, Bonus 1_1309)
    seiten: [...seiten("hana-3", 1, 1), ...seiten("hana-2", 9, 12), ...seiten("hana-3", 2, 7)],
    // Lösungen Mappe 14–22, dann Original-Lösungen der Matura-Aufgaben (Leitfaden nur im Chat für Niki)
    loesungen: loesungen("hana-3", 1, 12),
    start: { seite: 1, hinweis: "Zuerst GeoGebra-Spickblatt, dann Mappe ab Aufgabe 14 (nächste Seite), danach Matura" },
  },
  {
    id: "hana-5", schueler: ["hana"], nr: 5, datum: "15.12.",
    titel: "Weg, Geschwindigkeit, Beschleunigung mit GeoGebra",
    // Spickblatt, 7 eigene Aufgaben in 4 Blöcken, Matura 1_1584, 1_524, 1_356, 1_892, 1_1462, Bonus 2_103 (Normalverteilung raus: nicht auf der Schularbeit)
    seiten: seiten("hana-5", 1, 12),
    // eigene Lösungen (S. 1), dann Original-Lösungen der Matura-Aufgaben (Leitfaden nur im Chat für Niki)
    loesungen: loesungen("hana-5", 1, 8),
    start: { seite: 1, hinweis: "Zuerst das Spickblatt, dann Block 1–4, danach Matura" },
  },
  {
    id: "hana-6", schueler: ["hana"], nr: 6, datum: "15./17.12.",
    titel: "Monotonie, Extremstellen, Krümmung, Wende- und Sattelstellen",
    // Spickblatt, eigene Aufgaben 8–14 in 4 Blöcken, Matura 1_455, 1_406, 1_1780, 1_1260, 1_1559 (Schularbeit Fr 18.12.)
    seiten: seiten("hana-6", 1, 9),
    loesungen: loesungen("hana-6", 1, 6),
    start: { seite: 1, hinweis: "Zuerst das Spickblatt, dann Aufgabe 8–14, danach Matura" },
  },
  {
    id: "hana-7", schueler: ["hana"], nr: 7, datum: "17.12.",
    titel: "Drehkörper: Volumen sehen, mit GeoGebra rechnen, Sachaufgaben",
    // Spickblatt, Block 1–3 (x-Achse, y-Achse, 2 Kurven/Parameter), Block 4 Sachaufgaben (Glas, Sektglas, Salatschüssel, Eistüte, Fass). Drehkörper-App darunter.
    seiten: seiten("hana-7", 1, 6), loesungen: loesungen("hana-7", 1, 2),
    start: { seite: 1, hinweis: "Zuerst das Spickblatt, dabei unten die Drehkörper-App ausprobieren" },
    app: "drehkoerper",
  },
  {
    id: "hana-8", schueler: ["hana"], nr: 8,
    titel: "Volumen (Drehkörper, Querschnitte) und Substitution",
    // nach dem Matura-Mix (Fahrplan Stunde 7). Lösungen ohne Nikis Erklärseiten (nur im Chat).
    seiten: seiten("hana-8", 1, 5), loesungen: loesungen("hana-8", 1, 5),
  },
  {
    id: "3a-2", schueler: ["neda", "mirjeta"], nr: 2, datum: "16.12.",
    titel: "Dezimalzahl und Bruch, Bruchrechnen Schritt für Schritt",
    // Merkblatt (Seiten 1–2), dann Arbeitsblatt in 8 Blöcken. Lösungen = Arbeitsblatt.
    seiten: seiten("3a-2", 1, 8), loesungen: loesungen("3a-2", 1, 8),
  },
  {
    id: "3a-3", schueler: ["neda", "mirjeta"], nr: 3,
    titel: "Figuren und Flächen (Training Schularbeit)",
    seiten: seiten("3a-3", 1, 4), loesungen: loesungen("3a-3", 1, 3),
  },
];

const STUNDE = new Map(STUNDEN.map((s) => [s.id, s]));
export const stunde = (id: string) => STUNDE.get(id);
export const stundenVon = (name: string) => STUNDEN.filter((s) => s.schueler.includes(name.trim().toLowerCase())).sort((a, b) => a.nr - b.nr);
