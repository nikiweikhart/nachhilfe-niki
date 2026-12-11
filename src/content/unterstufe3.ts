import type { Aufgabe, Thema } from "./types";
import { ERKLAERUNGEN } from "./unterstufe3-erklaerungen";

const R = String.raw;

// 3. Klasse (Neda, Mirjeta): Stoff zur Schularbeit, aufgebaut nach den Stundenblättern
// der Professorin (22.10.–19.11.): Rechnen in Q (Brüche), dann Vierecke, Flächen, Vielecke.
// Niveau wie die späteren Schulaufgaben. IDs nie ändern, nur neue anhängen.
const basis: Thema = {
  id: "unterstufe-3",
  name: "Brüche und Flächen",
  symbol: "½",
  stufe: "3. Klasse",
  klassen: [3],
  unterthemen: [
    {
      id: "u3-0",
      name: "Dezimalzahl und Bruch",
      kurz: "0,25 = ¼ und zurück",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            R`Stellenwerte laut lesen: \(0{,}25\) = „25 Hundertstel“ = \(\tfrac{25}{100}\), dann kürzen: \(\tfrac{1}{4}\)`,
            "Eine Stelle nach dem Komma = Zehntel, zwei = Hundertstel, drei = Tausendstel",
            R`Bruch → Dezimalzahl: auf 10, 100 oder 1000 erweitern (\(\tfrac{3}{5}=\tfrac{6}{10}=0{,}6\)) oder Zähler durch Nenner dividieren`,
            R`Gemischt: \(1{,}6 = 1\tfrac{6}{10} = 1\tfrac{3}{5}\)`,
          ],
        },
        {
          phase: "Auswendig",
          punkte: [R`\(0{,}5=\tfrac12\), \(0{,}25=\tfrac14\), \(0{,}75=\tfrac34\), \(0{,}2=\tfrac15\), \(0{,}125=\tfrac18\), \(0{,}1=\tfrac1{10}\)`],
        },
      ],
      typischeFehler: R`\(0{,}25=\tfrac{1}{25}\) oder vergessen zu kürzen.`,
    },
    {
      id: "u3-1",
      name: "Vorzeichen und Rechenzeichen",
      kurz: "Zuerst zusammenfassen: + − wird −",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            "Immer als Erstes: Rechenzeichen und Vorzeichen zusammenfassen, Klammer weg",
            R`Gleiche Zeichen → plus: \(+(+)\), \(-(-)\). Verschiedene → minus: \(+(-)\), \(-(+)\)`,
            R`Beispiel: \(\tfrac{2}{3}-\left(-\tfrac{1}{6}\right) = \tfrac{2}{3}+\tfrac{1}{6}\)`,
            "Wie bei den ganzen Zahlen, nur mit Brüchen",
          ],
        },
      ],
    },
    {
      id: "u3-2",
      name: "Plus und Minus mit Brüchen",
      kurz: "Gemischte Zahlen umwandeln, kgV, gleicher Nenner",
      bereit: true,
      leitfaden: [
        {
          phase: "Reihenfolge",
          punkte: [
            "1. Vorzeichen zusammenfassen",
            R`2. Dezimalzahlen in Brüche: \(0{,}5=\tfrac12\)`,
            R`3. Gemischte Zahlen in unechte Brüche: \(1\tfrac34 = \tfrac{1\cdot4+3}{4}=\tfrac74\)`,
            "4. kgV der Nenner suchen, alle Brüche erweitern",
            "5. Zähler zusammenrechnen, Nenner bleibt",
            "6. Kürzen, wenn möglich als gemischte Zahl anschreiben",
          ],
        },
        {
          phase: "kgV finden",
          punkte: [
            "Kleine Nenner: Vielfache des größten Nenners durchgehen, bis der andere hineinpasst (8, 16, 24 → 24 passt auch für 12)",
            R`Große Nenner: Primfaktoren. \(18=2\cdot3\cdot3\), \(24=2\cdot2\cdot2\cdot3\). Jeden Faktor so oft nehmen, wie er höchstens vorkommt: \(2\cdot2\cdot2\cdot3\cdot3=72\)`,
            "Teilt ein Nenner den anderen, ist der größere schon das kgV",
          ],
        },
      ],
      typischeFehler: "Nenner addieren; beim Erweitern nur den Nenner ändern; Ganze bei gemischten Zahlen vergessen.",
    },
    {
      id: "u3-3",
      name: "Mal und Durch mit Brüchen",
      kurz: "Vorher kürzen, Division = mal Kehrwert",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            "Vorzeichen zuerst bestimmen (gerade Anzahl Minus → plus)",
            "Gemischte Zahlen umwandeln. Kein gleicher Nenner nötig",
            "Zähler mal Zähler, Nenner mal Nenner. Vor dem Multiplizieren über Kreuz kürzen",
            R`Dividieren = mit dem Kehrwert multiplizieren: \(\tfrac{9}{11}:\tfrac{6}{7}=\tfrac{9}{11}\cdot\tfrac{7}{6}\)`,
            R`Ganze Zahl als Bruch: \(3=\tfrac31\), Kehrwert \(\tfrac13\)`,
          ],
        },
      ],
      typischeFehler: "Kehrwert vom ersten statt vom zweiten Bruch; gemischte Zahl nicht umgewandelt.",
    },
    {
      id: "u3-4",
      name: "Doppelbrüche",
      kurz: "Außenglieder : Innenglieder",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            "Der lange Bruchstrich ist ein Divisionszeichen: oben : unten",
            R`Regel der Professorin: Produkt der Außenglieder durch Produkt der Innenglieder: \(\dfrac{\tfrac45}{\tfrac{8}{15}}=\dfrac{4\cdot15}{5\cdot8}\)`,
            "Gemischte Zahlen vorher umwandeln, ganze Zahl als Bruch mit Nenner 1",
          ],
        },
      ],
    },
    {
      id: "u3-5",
      name: "Vorrangregeln",
      kurz: "Klammer vor Punkt vor Strich",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            "Klammern zuerst (innen nach außen), dann Punkt- vor Strichrechnung",
            "Bei jedem Schritt nur das rechnen, was dran ist, den Rest unverändert abschreiben",
            "Zwischenschritte immer anschreiben, untereinander mit = am Anfang",
            "Taschenrechner: Bruchtaste zur Kontrolle zeigen",
          ],
        },
      ],
      typischeFehler: "Strichrechnung vor Punktrechnung; Minus vor der Klammer vergessen.",
    },
    {
      id: "u3-6",
      name: "Vierecke und ihre Eigenschaften",
      kurz: "Diagonalen, Seiten, parallel",
      bereit: true,
      leitfaden: [
        {
          phase: "Überblick",
          punkte: [
            "Quadrat, Rechteck, Raute, Parallelogramm, Trapez, Deltoid nebeneinander skizzieren",
            "Für jedes prüfen: Diagonalen halbieren einander? gleich lang? normal? Alle Seiten gleich? Gegenüberliegende Seiten parallel?",
            "Merken: Raute und Quadrat haben normale Diagonalen, Rechteck und Quadrat gleich lange",
          ],
        },
      ],
    },
    {
      id: "u3-7",
      name: "Flächenformeln und Umformen",
      kurz: "A berechnen, Formel nach a, c oder h umformen",
      bereit: true,
      leitfaden: [
        {
          phase: "Formeln",
          punkte: [
            R`Rechteck \(A=a\cdot b\), Quadrat \(A=a^2\), Parallelogramm \(A=a\cdot h_a\)`,
            R`Raute und Deltoid \(A=\tfrac{e\cdot f}{2}\), Dreieck \(A=\tfrac{c\cdot h_c}{2}\), Trapez \(A=\tfrac{(a+c)\cdot h}{2}\)`,
          ],
        },
        {
          phase: "Umformen",
          punkte: [
            "Umkehroperation auf beiden Seiten: was mal steht, wird dividiert; was durch steht, wird multipliziert",
            R`Trapez: \(A=\tfrac{(a+c)\cdot h}{2}\;\big|\cdot2\;\Rightarrow\;2A=(a+c)\cdot h\;\big|:(a+c)\;\Rightarrow\;h=\tfrac{2A}{a+c}\)`,
            R`Weiter nach \(a\): \(a=\tfrac{2A}{h}-c\)`,
            "Erst Formel umformen, dann Zahlen einsetzen, Einheit nicht vergessen",
          ],
        },
      ],
    },
    {
      id: "u3-8",
      name: "Sachaufgaben Flächen und Prozent",
      kurz: "Fassade, Dach, Kosten, Prozent",
      bereit: true,
      leitfaden: [
        {
          phase: "Vorgehen",
          punkte: [
            "Skizze machen, Maße eintragen, Fläche in bekannte Figuren zerlegen",
            "Flächen, die wegfallen (Fenster, Solarkollektor), abziehen",
            "Kosten = Fläche · Preis pro m², Preis pro m² = Kosten : Fläche",
            R`Prozent: 6 % teurer → mal \(1{,}06\) (100 % + 6 %), 5 % billiger → mal \(0{,}95\)`,
            "Antwortsatz schreiben, auf Cent runden",
          ],
        },
      ],
    },
    {
      id: "u3-9",
      name: "Vielecke",
      kurz: "Zerlegen, Winkelsumme",
      bereit: true,
      leitfaden: [
        {
          phase: "Erklären",
          punkte: [
            "Fläche: in Dreiecke und besondere Vierecke zerlegen, Teilflächen addieren",
            "Winkelsumme: von einer Ecke alle Diagonalen ziehen, Dreiecke zählen (immer Eckenzahl − 2), mal 180°",
            R`\(n\)-Eck: \((n-2)\cdot180^\circ\). Sechseck: \(4\cdot180^\circ=720^\circ\)`,
          ],
        },
      ],
    },
  ],
  aufgaben: [
    // Dezimalzahl und Bruch
    {
      id: "u3-0-01", unterthema: "u3-0", typ: "Dezimalzahl als Bruch", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Welcher Bruch ist gleich \(0{,}25\)?`,
      optionen: [R`\(\tfrac{1}{4}\)`, R`\(\tfrac{1}{25}\)`, R`\(\tfrac{2}{5}\)`, R`\(\tfrac{25}{10}\)`], richtig: [0],
      loesung: R`\(0{,}25=\tfrac{25}{100}=\tfrac{1}{4}\) (durch 25 gekürzt).`,
    },
    {
      id: "u3-0-02", unterthema: "u3-0", typ: "Dezimalzahl als Bruch", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Schreib als gekürzten Bruch: a) \(0{,}5\)  b) \(0{,}75\)  c) \(0{,}2\)  d) \(0{,}125\)  e) \(1{,}6\)`,
      loesung: R`a) \(\tfrac12\)  b) \(\tfrac{75}{100}=\tfrac34\)  c) \(\tfrac{2}{10}=\tfrac15\)  d) \(\tfrac{125}{1000}=\tfrac18\)  e) \(1\tfrac{6}{10}=1\tfrac35=\tfrac85\)`, platz: "mittel",
    },
    {
      id: "u3-0-03", unterthema: "u3-0", typ: "Bruch als Dezimalzahl", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Schreib als Dezimalzahl: a) \(\tfrac{3}{5}\)  b) \(\tfrac{7}{20}\)  c) \(\tfrac{3}{8}\)  d) \(2\tfrac{1}{4}\)`,
      loesung: R`a) \(\tfrac{6}{10}=0{,}6\)  b) \(\tfrac{35}{100}=0{,}35\)  c) \(3:8=0{,}375\)  d) \(2{,}25\)`, platz: "mittel",
    },
    {
      id: "u3-0-04", unterthema: "u3-0", typ: "Gleiche Zahlen erkennen", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "mehrfach", frage: R`Kreuze die beiden Zahlen an, die gleich \(0{,}75\) sind.`,
      optionen: [R`\(\tfrac{3}{4}\)`, R`\(\tfrac{7}{5}\)`, R`\(\tfrac{75}{100}\)`, R`\(0{,}7\)`, R`\(\tfrac{15}{25}\)`], richtig: [0, 2],
      loesung: R`\(\tfrac34=\tfrac{75}{100}=0{,}75\). \(\tfrac{15}{25}=0{,}6\), \(\tfrac75=1{,}4\).`,
    },
    // Vorzeichen
    {
      id: "u3-1-01", unterthema: "u3-1", typ: "Zeichen zusammenfassen", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`\(\tfrac{1}{2}-\left(-\tfrac{3}{4}\right)\) ist dasselbe wie …`,
      optionen: [R`\(\tfrac12+\tfrac34\)`, R`\(\tfrac12-\tfrac34\)`, R`\(-\tfrac12-\tfrac34\)`, R`\(-\tfrac12+\tfrac34\)`], richtig: [0],
      loesung: R`Minus und Minus wird Plus.`,
    },
    {
      id: "u3-1-02", unterthema: "u3-1", typ: "Zeichen zusammenfassen und rechnen", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\left(+\tfrac{2}{5}\right)-\left(-\tfrac{1}{5}\right)+\left(-\tfrac{4}{5}\right)\)`,
      loesung: R`\(=\tfrac25+\tfrac15-\tfrac45=-\tfrac15\)`, platz: "klein",
    },
    {
      id: "u3-1-03", unterthema: "u3-1", typ: "Zeichen zusammenfassen und rechnen", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\left(-\tfrac{5}{6}\right)-\left(+\tfrac{1}{6}\right)-\left(-\tfrac{2}{3}\right)\)`,
      loesung: R`\(=-\tfrac56-\tfrac16+\tfrac46=-\tfrac26=-\tfrac13\)`, platz: "mittel",
    },
    // Plus/Minus
    {
      id: "u3-2-01", unterthema: "u3-2", typ: "kgV", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "zahl", label: "kgV =", frage: R`Bestimme das kleinste gemeinsame Vielfache von 8 und 12.`,
      richtig: 24, loesung: R`Vielfache von 12: 12, 24 – und 24 ist durch 8 teilbar. kgV = 24.`, platz: "klein",
    },
    {
      id: "u3-2-02", unterthema: "u3-2", typ: "kgV mit Primfaktoren", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", label: "kgV =", frage: R`Bestimme das kgV von 18 und 24 mit Primfaktoren.`,
      richtig: 72, loesung: R`\(18=2\cdot3\cdot3\), \(24=2\cdot2\cdot2\cdot3\). kgV \(=2\cdot2\cdot2\cdot3\cdot3=72\).`, platz: "klein",
    },
    {
      id: "u3-2-03", unterthema: "u3-2", typ: "Gemischte Zahl umwandeln", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Schreib als unechten Bruch: a) \(1\tfrac{3}{4}\)  b) \(2\tfrac{2}{5}\)  c) \(3\tfrac{5}{6}\)`,
      loesung: R`a) \(\tfrac{4+3}{4}=\tfrac74\)  b) \(\tfrac{10+2}{5}=\tfrac{12}{5}\)  c) \(\tfrac{18+5}{6}=\tfrac{23}{6}\)`, platz: "klein",
    },
    {
      id: "u3-2-04", unterthema: "u3-2", typ: "Gemischt mit Dezimalzahl", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(2\tfrac{1}{6}-\left(+3\tfrac{3}{4}\right)+(-0{,}5)\)`,
      loesung: R`\(=\tfrac{13}{6}-\tfrac{15}{4}-\tfrac12=\tfrac{26}{12}-\tfrac{45}{12}-\tfrac{6}{12}=-\tfrac{25}{12}=-2\tfrac{1}{12}\)`, platz: "mittel",
    },
    {
      id: "u3-2-05", unterthema: "u3-2", typ: "Großer gemeinsamer Nenner", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\tfrac{5}{12}+\left(-\tfrac{7}{18}\right)-\left(-1\tfrac{1}{8}\right)\)`,
      loesung: R`kgV(12, 18, 8) = 72. \(=\tfrac{30}{72}-\tfrac{28}{72}+\tfrac{81}{72}=\tfrac{83}{72}=1\tfrac{11}{72}\)`, platz: "mittel",
    },
    // Mal/Durch
    {
      id: "u3-3-01", unterthema: "u3-3", typ: "Kehrwert", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist der Kehrwert von \(-2\tfrac{1}{3}\)?`,
      optionen: [R`\(-\tfrac{3}{7}\)`, R`\(-\tfrac{7}{3}\)`, R`\(\tfrac{3}{7}\)`, R`\(-\tfrac{1}{3}\)`], richtig: [0],
      loesung: R`\(-2\tfrac13=-\tfrac73\), Kehrwert \(-\tfrac37\). Das Vorzeichen bleibt.`,
    },
    {
      id: "u3-3-02", unterthema: "u3-3", typ: "Multiplizieren mit Kürzen", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\left(-1\tfrac{1}{5}\right)\cdot\left(+\tfrac{5}{9}\right)\)`,
      loesung: R`\(=-\tfrac65\cdot\tfrac59=-\tfrac{2\cdot1}{1\cdot3}=-\tfrac23\)`, platz: "klein",
    },
    {
      id: "u3-3-03", unterthema: "u3-3", typ: "Dividieren gemischter Zahlen", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\left(-3\tfrac{3}{4}\right):\left(-2\tfrac{1}{2}\right)\)`,
      loesung: R`\(=\tfrac{15}{4}:\tfrac52=\tfrac{15}{4}\cdot\tfrac25=\tfrac{3\cdot1}{2\cdot1}=\tfrac32=1\tfrac12\)`, platz: "mittel",
    },
    {
      id: "u3-3-04", unterthema: "u3-3", typ: "Dezimalzahl dividieren", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`\((-0{,}6):\tfrac{3}{10}\)`,
      richtig: -2, loesung: R`\(=-\tfrac35\cdot\tfrac{10}{3}=-2\)`, platz: "klein",
    },
    // Doppelbrüche
    {
      id: "u3-4-01", unterthema: "u3-4", typ: "Doppelbruch", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\dfrac{\;\dfrac{3}{4}\;}{\;\dfrac{9}{8}\;}\)`,
      loesung: R`\(=\tfrac{3\cdot8}{4\cdot9}=\tfrac{1\cdot2}{1\cdot3}=\tfrac23\)`, platz: "klein",
    },
    {
      id: "u3-4-02", unterthema: "u3-4", typ: "Doppelbruch mit gemischten Zahlen", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\dfrac{\;2\dfrac{1}{3}\;}{\;1\dfrac{3}{4}\;}\)`,
      loesung: R`\(=\dfrac{\tfrac73}{\tfrac74}=\tfrac{7\cdot4}{3\cdot7}=\tfrac43=1\tfrac13\)`, platz: "mittel",
    },
    {
      id: "u3-4-03", unterthema: "u3-4", typ: "Doppelbruch mit ganzer Zahl", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\dfrac{\;-\dfrac{5}{6}\;}{\;10\;}\)`,
      loesung: R`\(=-\tfrac56\cdot\tfrac1{10}=-\tfrac{1}{12}\)`, platz: "klein",
    },
    // Vorrangregeln
    {
      id: "u3-5-01", unterthema: "u3-5", typ: "Was zuerst?", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was rechnest du bei \(\tfrac12+\tfrac13\cdot\tfrac34\) zuerst?`,
      optionen: [R`\(\tfrac13\cdot\tfrac34\)`, R`\(\tfrac12+\tfrac13\)`, "Egal, von links nach rechts"], richtig: [0],
      loesung: "Punkt vor Strich.",
    },
    {
      id: "u3-5-02", unterthema: "u3-5", typ: "Punkt vor Strich", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(\tfrac{3}{4}-\tfrac{1}{2}\cdot\left(-1\tfrac{1}{3}\right)\)`,
      loesung: R`\(=\tfrac34+\tfrac12\cdot\tfrac43=\tfrac34+\tfrac23=\tfrac{9}{12}+\tfrac{8}{12}=\tfrac{17}{12}=1\tfrac{5}{12}\)`, platz: "mittel",
    },
    {
      id: "u3-5-03", unterthema: "u3-5", typ: "Eckige Klammer", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "zahl", frage: R`\(\left[\left(-\tfrac{2}{3}\right)+1\tfrac{1}{2}\right]:\left(-\tfrac{5}{12}\right)\)`,
      richtig: -2, loesung: R`Klammer: \(-\tfrac46+\tfrac96=\tfrac56\). Dann \(\tfrac56:\left(-\tfrac{5}{12}\right)=\tfrac56\cdot\left(-\tfrac{12}{5}\right)=-2\)`, platz: "mittel",
    },
    {
      id: "u3-5-04", unterthema: "u3-5", typ: "Alles gemischt", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`\(2\tfrac{1}{4}-0{,}5\cdot\left[\tfrac{1}{3}-\left(-1\tfrac{2}{3}\right)\right]\)`,
      loesung: R`Klammer: \(\tfrac13+\tfrac53=2\). Dann \(0{,}5\cdot2=1\). \(\tfrac94-1=\tfrac54=1\tfrac14\)`, platz: "gross",
    },
    // Vierecke
    {
      id: "u3-6-01", unterthema: "u3-6", typ: "Diagonalen normal", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "mehrfach", frage: "Bei welchen beiden Vierecken stehen die Diagonalen immer normal aufeinander?",
      optionen: ["Quadrat", "Rechteck", "Raute", "Parallelogramm", "allgemeines Trapez"], richtig: [0, 2],
      loesung: "Quadrat und Raute (auch das Deltoid).",
    },
    {
      id: "u3-6-02", unterthema: "u3-6", typ: "Viereck erkennen", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: "Die Diagonalen sind gleich lang und halbieren einander, stehen aber nicht normal aufeinander. Welches Viereck ist das?",
      optionen: ["Rechteck", "Quadrat", "Raute", "Deltoid"], richtig: [0],
      loesung: "Rechteck. Beim Quadrat wären sie zusätzlich normal.",
    },
    {
      id: "u3-6-03", unterthema: "u3-6", typ: "Eigenschaften Parallelogramm", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "mehrfach", frage: "Kreuze die beiden Aussagen an, die für jedes Parallelogramm gelten.",
      optionen: ["Einander gegenüberliegende Seiten sind parallel", "Die Diagonalen sind gleich lang", "Die Diagonalen halbieren einander", "Alle Seiten sind gleich lang", "Die Diagonalen stehen normal aufeinander"], richtig: [0, 2],
      loesung: "Parallele Gegenseiten, Diagonalen halbieren einander. Der Rest gilt nur für Sonderfälle.",
    },
    // Flächenformeln
    {
      id: "u3-7-01", unterthema: "u3-7", typ: "Fläche Raute", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "zahl", einheit: "cm²", frage: R`Raute mit \(e=8\) cm und \(f=5\) cm. Berechne den Flächeninhalt.`,
      richtig: 20, loesung: R`\(A=\tfrac{e\cdot f}{2}=\tfrac{8\cdot5}{2}=20\) cm²`, platz: "klein",
    },
    {
      id: "u3-7-02", unterthema: "u3-7", typ: "Fläche Trapez", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", einheit: "cm²", frage: R`Trapez mit \(a=9\) cm, \(c=5\) cm, \(h=4\) cm. Berechne den Flächeninhalt.`,
      richtig: 28, loesung: R`\(A=\tfrac{(9+5)\cdot4}{2}=28\) cm²`, platz: "klein",
    },
    {
      id: "u3-7-03", unterthema: "u3-7", typ: "Formel umformen", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Die Trapezformel \(A=\tfrac{(a+c)\cdot h}{2}\) wird nach \(h\) umgeformt. Was ist richtig?`,
      optionen: [R`\(h=\tfrac{2A}{a+c}\)`, R`\(h=\tfrac{A}{2(a+c)}\)`, R`\(h=2A-a-c\)`, R`\(h=\tfrac{a+c}{2A}\)`], richtig: [0],
      loesung: R`Mal 2: \(2A=(a+c)\cdot h\). Durch \((a+c)\): \(h=\tfrac{2A}{a+c}\).`,
    },
    {
      id: "u3-7-04", unterthema: "u3-7", typ: "Höhe aus der Fläche", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "zahl", einheit: "cm", label: "h =", frage: R`Ein Trapez hat \(A=45\) cm², \(a=11\) cm und \(c=7\) cm. Forme die Formel um und berechne \(h\).`,
      richtig: 5, loesung: R`\(h=\tfrac{2A}{a+c}=\tfrac{90}{18}=5\) cm`, platz: "mittel",
    },
    {
      id: "u3-7-05", unterthema: "u3-7", typ: "Seite aus der Fläche", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Schreib eine Formel für den Flächeninhalt eines Trapezes an. Forme um und drück \(a\) und \(c\) aus.`,
      loesung: R`\(A=\tfrac{(a+c)\cdot h}{2}\Rightarrow a=\tfrac{2A}{h}-c\), \(c=\tfrac{2A}{h}-a\)`, platz: "mittel",
    },
    // Sachaufgaben
    {
      id: "u3-8-01", unterthema: "u3-8", typ: "Trapez im Alltag", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", einheit: "m²", frage: "Ein Beet hat die Form eines Trapezes. Die parallelen Seiten sind 6 m und 4 m lang, ihr Abstand ist 3 m. Berechne die Fläche.",
      richtig: 15, loesung: R`\(A=\tfrac{(6+4)\cdot3}{2}=15\) m²`, platz: "klein",
    },
    {
      id: "u3-8-02", unterthema: "u3-8", typ: "Prozent: billiger", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", einheit: "€", frage: "Der Quadratmeterpreis für Dachziegel liegt bei 45 €. Er sinkt um 5 %. Berechne den neuen Quadratmeterpreis.",
      richtig: 42.75, loesung: R`\(45\cdot0{,}95=42{,}75\) €`, platz: "klein",
    },
    {
      id: "u3-8-03", unterthema: "u3-8", typ: "Fassade mit Kosten und Prozent", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "aufdecken", frage: "Eine Hausfassade besteht aus einem Rechteck (8 m breit, 5 m hoch) und einem dreieckigen Giebel darüber (Grundlinie 8 m, Höhe 3 m). Die 4 Fenster (je 1,2 m × 1 m) werden nicht gestrichen. a) Berechne die zu streichende Fläche. b) Ein m² kostet 3,50 €. Berechne die Kosten. c) Der Preis steigt um 6 %. Berechne den neuen Preis.",
      loesung: R`a) \(8\cdot5+\tfrac{8\cdot3}{2}-4\cdot1{,}2=40+12-4{,}8=47{,}2\) m²  b) \(47{,}2\cdot3{,}5=165{,}20\) €  c) \(165{,}20\cdot1{,}06=175{,}11\) €`, platz: "gross",
    },
    // Vielecke
    {
      id: "u3-9-01", unterthema: "u3-9", typ: "Winkelsumme", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "zahl", einheit: "°", frage: "Bestimme die Winkelsumme im Sechseck.",
      richtig: 720, loesung: R`4 Dreiecke: \(4\cdot180^\circ=720^\circ\)`, platz: "klein",
    },
    {
      id: "u3-9-02", unterthema: "u3-9", typ: "Vieleck aus Winkelsumme", stufe: "Schularbeit-Niveau", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Ein Vieleck hat die Winkelsumme \(1080^\circ\). Welches Vieleck ist es?`,
      optionen: ["Achteck", "Sechseck", "Siebeneck", "Zehneck"], richtig: [0],
      loesung: R`\(1080:180=6\) Dreiecke, Eckenzahl \(6+2=8\).`,
    },
    {
      id: "u3-9-03", unterthema: "u3-9", typ: "Vieleck zerlegen", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", einheit: "m²", frage: "Ein Grundstück besteht aus einem Rechteck (12 m × 8 m) und einem rechtwinkligen Dreieck, das an der 12-m-Seite anliegt (Katheten 12 m und 5 m). Berechne die Fläche.",
      richtig: 126, loesung: R`\(12\cdot8+\tfrac{12\cdot5}{2}=96+30=126\) m²`, platz: "mittel",
    },
  ],
};

// Leichte Einstiegsaufgaben direkt nach den vorgerechneten Beispielen (Wunsch Niki 10.12.).
const einstieg: Aufgabe[] = [
  { id: "u3-0-05", unterthema: "u3-0", typ: "Zehntel und Hundertstel", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`Schreib als Bruch: a) \(0{,}3\)  b) \(0{,}07\)  c) \(0{,}9\)  d) \(0{,}01\)`,
    loesung: R`a) \(\tfrac{3}{10}\)  b) \(\tfrac{7}{100}\)  c) \(\tfrac{9}{10}\)  d) \(\tfrac{1}{100}\)`, platz: "klein" },
  { id: "u3-0-06", unterthema: "u3-0", typ: "Dezimalzahl als Bruch", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "ankreuzen", frage: R`Welcher Bruch ist gleich \(0{,}5\)?`,
    optionen: [R`\(\tfrac{1}{2}\)`, R`\(\tfrac{1}{5}\)`, R`\(\tfrac{5}{1}\)`, R`\(\tfrac{2}{5}\)`], richtig: [0],
    loesung: R`\(0{,}5=\tfrac{5}{10}=\tfrac12\)` },
  { id: "u3-1-04", unterthema: "u3-1", typ: "Zeichen zusammenfassen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\tfrac{4}{9}+\left(-\tfrac{1}{9}\right)\)`,
    loesung: R`\(=\tfrac49-\tfrac19=\tfrac39=\tfrac13\)`, platz: "klein" },
  { id: "u3-1-05", unterthema: "u3-1", typ: "Zeichen zusammenfassen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\left(-\tfrac{2}{7}\right)-\left(-\tfrac{5}{7}\right)\)`,
    loesung: R`\(=-\tfrac27+\tfrac57=\tfrac37\)`, platz: "klein" },
  { id: "u3-2-06", unterthema: "u3-2", typ: "Ein Nenner passt in den anderen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\tfrac{1}{2}+\tfrac{1}{4}\)`,
    loesung: R`\(=\tfrac24+\tfrac14=\tfrac34\)`, platz: "klein" },
  { id: "u3-2-07", unterthema: "u3-2", typ: "Ein Nenner passt in den anderen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\tfrac{2}{3}-\tfrac{1}{6}\)`,
    loesung: R`\(=\tfrac46-\tfrac16=\tfrac36=\tfrac12\)`, platz: "klein" },
  { id: "u3-2-08", unterthema: "u3-2", typ: "kgV", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", label: "kgV =", frage: "Bestimme das kgV von 4 und 6.",
    richtig: 12, loesung: "6 geht nicht durch 4, 12 schon: kgV = 12.", platz: "klein" },
  { id: "u3-3-05", unterthema: "u3-3", typ: "Mal rechnen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\tfrac{1}{2}\cdot\tfrac{3}{5}\)`,
    loesung: R`\(=\tfrac{1\cdot3}{2\cdot5}=\tfrac{3}{10}\)`, platz: "klein" },
  { id: "u3-3-06", unterthema: "u3-3", typ: "Durch rechnen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\tfrac{1}{3}:\tfrac{1}{2}\)`,
    loesung: R`\(=\tfrac13\cdot\tfrac21=\tfrac23\)`, platz: "klein" },
  { id: "u3-4-04", unterthema: "u3-4", typ: "Doppelbruch", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\dfrac{\;\dfrac{1}{3}\;}{\;\dfrac{2}{3}\;}\)`,
    loesung: R`\(=\tfrac13\cdot\tfrac32=\tfrac{3}{6}=\tfrac12\)`, platz: "klein" },
  { id: "u3-4-05", unterthema: "u3-4", typ: "Doppelbruch mit ganzer Zahl", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(\dfrac{\;\dfrac{3}{5}\;}{\;3\;}\)`,
    loesung: R`\(=\tfrac35\cdot\tfrac13=\tfrac{3}{15}=\tfrac15\)`, platz: "klein" },
  { id: "u3-5-05", unterthema: "u3-5", typ: "Punkt vor Strich", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "aufdecken", frage: R`\(1-\tfrac{1}{2}\cdot\tfrac{1}{2}\)`,
    loesung: R`\(=1-\tfrac14=\tfrac34\)`, platz: "klein" },
  { id: "u3-5-06", unterthema: "u3-5", typ: "Klammer zuerst", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", frage: R`\(\left(\tfrac{1}{3}+\tfrac{2}{3}\right)\cdot5\)`,
    richtig: 5, loesung: R`Klammer: \(\tfrac33=1\), dann \(1\cdot5=5\)`, platz: "klein" },
  { id: "u3-6-04", unterthema: "u3-6", typ: "Viereck erkennen", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "ankreuzen", frage: "Welches Viereck hat genau ein Paar parallele Seiten?",
    optionen: ["Trapez", "Rechteck", "Raute", "Quadrat"], richtig: [0],
    loesung: "Das Trapez. Die anderen haben zwei Paar parallele Seiten." },
  { id: "u3-7-06", unterthema: "u3-7", typ: "Fläche Rechteck", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", einheit: "cm²", frage: R`Rechteck mit \(a=7\) cm und \(b=3\) cm. Berechne den Flächeninhalt.`,
    richtig: 21, loesung: R`\(A=7\cdot3=21\) cm²`, platz: "klein" },
  { id: "u3-7-07", unterthema: "u3-7", typ: "Seite aus der Fläche", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", einheit: "cm", label: "b =", frage: R`Rechteck mit \(A=40\) cm² und \(a=8\) cm. Wie lang ist \(b\)?`,
    richtig: 5, loesung: R`\(b=\tfrac{A}{a}=\tfrac{40}{8}=5\) cm`, platz: "klein" },
  { id: "u3-8-04", unterthema: "u3-8", typ: "Kosten", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", einheit: "€", frage: "Ein Boden ist 4 m lang und 5 m breit. 1 m² Boden kostet 10 €. Was kostet der ganze Boden?",
    richtig: 200, loesung: R`\(4\cdot5=20\) m², \(20\cdot10=200\) €`, platz: "klein" },
  { id: "u3-8-05", unterthema: "u3-8", typ: "Prozent: teurer", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", einheit: "€", frage: "Ein Preis von 40 € wird um 10 % teurer. Wie hoch ist der neue Preis?",
    richtig: 44, loesung: R`\(40\cdot1{,}1=44\) €`, platz: "klein" },
  { id: "u3-9-04", unterthema: "u3-9", typ: "Winkelsumme", stufe: "Einstieg", quelle: "selbst gemacht",
    art: "zahl", einheit: "°", frage: "Bestimme die Winkelsumme im Viereck.",
    richtig: 360, loesung: R`\(4-2=2\) Dreiecke, \(2\cdot180^\circ=360^\circ\)`, platz: "klein" },
];

export const unterstufe3: Thema = {
  ...basis,
  unterthemen: basis.unterthemen.map((u) => ({ ...u, erklaerung: ERKLAERUNGEN[u.id] })),
  // Einstieg zuerst, innerhalb einer Stufe die neuen leichten Aufgaben vor den alten
  aufgaben: [...einstieg, ...basis.aufgaben],
};
