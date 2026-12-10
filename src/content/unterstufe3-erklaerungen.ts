import type { Erklaerung } from "./types";

const R = String.raw;

// „So geht's“ für die 3a: ganz einfach, Schritt für Schritt, zuerst vorgerechnete Beispiele.
// Schlüssel = Unterthema-ID aus unterstufe3.ts.
export const ERKLAERUNGEN: Record<string, Erklaerung> = {
  "u3-0": {
    schritte: [
      "Zähl die Stellen nach dem Komma.",
      "1 Stelle: unten steht 10. 2 Stellen: unten steht 100. 3 Stellen: unten steht 1000.",
      "Die Ziffern nach dem Komma kommen nach oben.",
      "Kürzen, so weit es geht.",
      "Umgekehrt (Bruch → Dezimalzahl): so erweitern, dass unten 10, 100 oder 1000 steht. Dann ablesen.",
    ],
    beispiele: [
      { aufgabe: R`\(0{,}25\) als Bruch`, weg: [
        { r: R`\(0{,}25=\dfrac{25}{100}\)`, w: "2 Stellen nach dem Komma, also Hundertstel" },
        { r: R`\(=\dfrac{1}{4}\)`, w: "oben und unten durch 25 kürzen" },
      ] },
      { aufgabe: R`\(0{,}6\) als Bruch`, weg: [
        { r: R`\(0{,}6=\dfrac{6}{10}\)`, w: "1 Stelle, also Zehntel" },
        { r: R`\(=\dfrac{3}{5}\)`, w: "durch 2 kürzen" },
      ] },
      { aufgabe: R`\(1{,}75\) als Bruch`, weg: [
        { r: R`\(1{,}75=1\dfrac{75}{100}\)`, w: "die 1 Ganze bleibt vorne stehen" },
        { r: R`\(=1\dfrac{3}{4}\)`, w: "durch 25 kürzen" },
      ] },
      { aufgabe: R`\(\dfrac{3}{5}\) als Dezimalzahl`, weg: [
        { r: R`\(\dfrac{3}{5}=\dfrac{6}{10}\)`, w: "oben und unten mal 2, damit unten 10 steht" },
        { r: R`\(=0{,}6\)`, w: "6 Zehntel" },
      ] },
    ],
  },
  "u3-1": {
    schritte: [
      "Schau auf das Rechenzeichen vor der Klammer und das Vorzeichen in der Klammer.",
      R`Gleiche Zeichen werden plus: \(+(+)\) und \(-(-)\) ergibt \(+\).`,
      R`Verschiedene Zeichen werden minus: \(+(-)\) und \(-(+)\) ergibt \(-\).`,
      "Klammer weglassen, dann ganz normal rechnen.",
    ],
    beispiele: [
      { aufgabe: R`\(\dfrac{3}{7}+\left(-\dfrac{1}{7}\right)\)`, weg: [
        { r: R`\(=\dfrac{3}{7}-\dfrac{1}{7}\)`, w: "plus und minus wird minus" },
        { r: R`\(=\dfrac{2}{7}\)` },
      ] },
      { aufgabe: R`\(\dfrac{1}{5}-\left(-\dfrac{2}{5}\right)\)`, weg: [
        { r: R`\(=\dfrac{1}{5}+\dfrac{2}{5}\)`, w: "minus und minus wird plus" },
        { r: R`\(=\dfrac{3}{5}\)` },
      ] },
      { aufgabe: R`\(-\dfrac{1}{9}-\left(+\dfrac{4}{9}\right)\)`, weg: [
        { r: R`\(=-\dfrac{1}{9}-\dfrac{4}{9}\)`, w: "minus und plus wird minus" },
        { r: R`\(=-\dfrac{5}{9}\)`, w: "zweimal Schulden: zusammenzählen, Minus bleibt" },
      ] },
    ],
  },
  "u3-2": {
    schritte: [
      "Vorzeichen zusammenfassen.",
      R`Dezimalzahlen in Brüche umwandeln (\(0{,}5=\tfrac12\)).`,
      R`Gemischte Zahlen umwandeln: Ganze mal Nenner plus Zähler, der Nenner bleibt. \(1\tfrac23=\tfrac{1\cdot3+2}{3}=\tfrac53\)`,
      "Gemeinsamen Nenner (kgV) suchen: Nimm den größten Nenner. Passt der andere hinein? Wenn nicht: nimm ihn mal 2, mal 3, … bis er passt.",
      "Erweitern: Was du unten malnimmst, nimmst du oben auch mal.",
      "Die Zahlen oben zusammenrechnen. Der Nenner bleibt gleich.",
      "Kürzen. Wenn oben mehr steht als unten: wieder als gemischte Zahl anschreiben.",
    ],
    beispiele: [
      { aufgabe: R`\(\dfrac{1}{4}+\dfrac{3}{8}\)`, weg: [
        { r: R`kgV \(=8\)`, w: "4 passt in 8 hinein" },
        { r: R`\(=\dfrac{2}{8}+\dfrac{3}{8}\)`, w: R`\(\tfrac14\): oben und unten mal 2` },
        { r: R`\(=\dfrac{5}{8}\)`, w: "oben zusammenzählen, unten bleibt 8" },
      ] },
      { aufgabe: R`kgV von 6 und 8`, weg: [
        { r: "8 : 6 geht nicht", w: "beim größten Nenner anfangen" },
        { r: "16 : 6 geht nicht", w: "8 mal 2" },
        { r: R`\(24:6=4\) geht`, w: "8 mal 3" },
        { r: "kgV = 24" },
      ] },
      { aufgabe: R`kgV von 18 und 24 (große Zahlen)`, weg: [
        { r: R`\(18=2\cdot3\cdot3\)`, w: "in kleinste Faktoren zerlegen" },
        { r: R`\(24=2\cdot2\cdot2\cdot3\)` },
        { r: R`kgV \(=2\cdot2\cdot2\cdot3\cdot3=72\)`, w: "jede Zahl so oft nehmen, wie sie höchstens vorkommt: dreimal die 2, zweimal die 3" },
      ] },
      { aufgabe: R`\(1\dfrac{2}{3}-\dfrac{5}{6}\)`, weg: [
        { r: R`\(=\dfrac{5}{3}-\dfrac{5}{6}\)`, w: R`gemischte Zahl: \(1\cdot3+2=5\)` },
        { r: R`\(=\dfrac{10}{6}-\dfrac{5}{6}\)`, w: R`kgV ist 6, \(\tfrac53\) mal 2 erweitern` },
        { r: R`\(=\dfrac{5}{6}\)` },
      ] },
      { aufgabe: R`\(\dfrac{5}{6}+\left(-\dfrac{3}{8}\right)\)`, weg: [
        { r: R`\(=\dfrac{5}{6}-\dfrac{3}{8}\)`, w: "plus und minus wird minus" },
        { r: R`\(=\dfrac{20}{24}-\dfrac{9}{24}\)`, w: R`kgV 24: \(\tfrac56\) mal 4, \(\tfrac38\) mal 3` },
        { r: R`\(=\dfrac{11}{24}\)` },
      ] },
    ],
  },
  "u3-3": {
    schritte: [
      "Vorzeichen zuerst: ein Minus → Ergebnis minus. Zwei Minus → Ergebnis plus.",
      "Gemischte Zahlen umwandeln.",
      "Mal: oben mal oben, unten mal unten. Kein gemeinsamer Nenner nötig!",
      "Vorher kürzen: eine Zahl oben und eine Zahl unten durch dieselbe Zahl teilen.",
      "Durch: den zweiten Bruch umdrehen (Kehrwert) und dann mal rechnen.",
    ],
    beispiele: [
      { aufgabe: R`\(\dfrac{2}{3}\cdot\dfrac{4}{5}\)`, weg: [
        { r: R`\(=\dfrac{2\cdot4}{3\cdot5}\)`, w: "oben mal oben, unten mal unten" },
        { r: R`\(=\dfrac{8}{15}\)` },
      ] },
      { aufgabe: R`\(\dfrac{3}{4}\cdot\dfrac{8}{9}\)`, weg: [
        { r: R`\(=\dfrac{3\cdot8}{4\cdot9}\)` },
        { r: R`\(=\dfrac{1\cdot2}{1\cdot3}\)`, w: "3 und 9 durch 3 kürzen, 8 und 4 durch 4 kürzen" },
        { r: R`\(=\dfrac{2}{3}\)` },
      ] },
      { aufgabe: R`\(\dfrac{2}{5}:\dfrac{3}{4}\)`, weg: [
        { r: R`\(=\dfrac{2}{5}\cdot\dfrac{4}{3}\)`, w: "zweiten Bruch umdrehen, aus : wird ·" },
        { r: R`\(=\dfrac{8}{15}\)` },
      ] },
      { aufgabe: R`\(\left(-1\dfrac{1}{2}\right)\cdot\dfrac{4}{9}\)`, weg: [
        { r: R`\(=-\dfrac{3}{2}\cdot\dfrac{4}{9}\)`, w: "ein Minus: Ergebnis ist negativ; gemischte Zahl umgewandelt" },
        { r: R`\(=-\dfrac{1\cdot2}{1\cdot3}\)`, w: "3 und 9 durch 3, 4 und 2 durch 2 kürzen" },
        { r: R`\(=-\dfrac{2}{3}\)` },
      ] },
    ],
  },
  "u3-4": {
    schritte: [
      "Der lange Bruchstrich heißt „dividiert durch“.",
      "Schreib es als oben : unten an.",
      "Dann wie bei Durch: zweiten Bruch umdrehen und mal rechnen.",
      "Abkürzung aus dem Unterricht: außen mal außen, durch innen mal innen.",
    ],
    beispiele: [
      { aufgabe: R`\(\dfrac{\;\dfrac{1}{2}\;}{\;\dfrac{3}{4}\;}\)`, weg: [
        { r: R`\(=\dfrac{1}{2}:\dfrac{3}{4}\)`, w: "langer Strich heißt durch" },
        { r: R`\(=\dfrac{1}{2}\cdot\dfrac{4}{3}=\dfrac{4}{6}\)`, w: "umdrehen, mal rechnen" },
        { r: R`\(=\dfrac{2}{3}\)`, w: "durch 2 kürzen" },
      ] },
      { aufgabe: R`Dasselbe mit der Abkürzung`, weg: [
        { r: R`\(\dfrac{1\cdot4}{2\cdot3}\)`, w: "außen stehen 1 und 4, innen 2 und 3" },
        { r: R`\(=\dfrac{4}{6}=\dfrac{2}{3}\)`, w: "gleiches Ergebnis" },
      ] },
      { aufgabe: R`\(\dfrac{\;\dfrac{2}{3}\;}{\;4\;}\)`, weg: [
        { r: R`\(=\dfrac{2}{3}:\dfrac{4}{1}\)`, w: R`eine ganze Zahl ist ein Bruch mit 1 unten: \(4=\tfrac41\)` },
        { r: R`\(=\dfrac{2}{3}\cdot\dfrac{1}{4}=\dfrac{2}{12}\)` },
        { r: R`\(=\dfrac{1}{6}\)` },
      ] },
    ],
  },
  "u3-5": {
    schritte: [
      "Klammern zuerst. Bei mehreren Klammern die innerste zuerst.",
      "Dann Punktrechnung: mal und durch.",
      "Zum Schluss Strichrechnung: plus und minus.",
      "Pro Zeile nur einen Schritt. Alles andere genau abschreiben.",
    ],
    beispiele: [
      { aufgabe: R`\(\dfrac{1}{2}+\dfrac{1}{2}\cdot\dfrac{2}{3}\)`, weg: [
        { r: R`\(=\dfrac{1}{2}+\dfrac{1}{3}\)`, w: R`Punkt vor Strich: zuerst \(\tfrac12\cdot\tfrac23=\tfrac13\)` },
        { r: R`\(=\dfrac{3}{6}+\dfrac{2}{6}=\dfrac{5}{6}\)` },
      ] },
      { aufgabe: R`\(\left(\dfrac{1}{2}+\dfrac{1}{4}\right)\cdot4\)`, weg: [
        { r: R`\(=\dfrac{3}{4}\cdot4\)`, w: R`Klammer zuerst: \(\tfrac24+\tfrac14=\tfrac34\)` },
        { r: R`\(=3\)` },
      ] },
      { aufgabe: R`\(\dfrac{3}{4}-\left[\dfrac{1}{2}-\dfrac{1}{4}\right]:2\)`, weg: [
        { r: R`\(=\dfrac{3}{4}-\dfrac{1}{4}:2\)`, w: R`Klammer: \(\tfrac24-\tfrac14=\tfrac14\)` },
        { r: R`\(=\dfrac{3}{4}-\dfrac{1}{8}\)`, w: R`Punkt: \(\tfrac14:2=\tfrac14\cdot\tfrac12=\tfrac18\)` },
        { r: R`\(=\dfrac{6}{8}-\dfrac{1}{8}=\dfrac{5}{8}\)`, w: "Strich zum Schluss" },
      ] },
    ],
  },
  "u3-6": {
    schritte: [
      "Quadrat: alle Seiten gleich, alle Winkel 90°. Diagonalen gleich lang, normal, halbieren einander.",
      "Rechteck: gegenüberliegende Seiten gleich, alle Winkel 90°. Diagonalen gleich lang und halbieren einander.",
      "Raute: alle Seiten gleich. Diagonalen stehen normal und halbieren einander.",
      "Parallelogramm: gegenüberliegende Seiten parallel und gleich lang. Diagonalen halbieren einander.",
      "Trapez: ein Paar parallele Seiten.",
      "Deltoid (Drachen): zwei Paar gleich lange Nachbarseiten. Diagonalen stehen normal.",
    ],
    beispiele: [
      { aufgabe: "Alle Seiten sind gleich lang, aber es gibt keine rechten Winkel. Welches Viereck?", weg: [
        { r: "Alle Seiten gleich → Quadrat oder Raute" },
        { r: "keine rechten Winkel → kein Quadrat" },
        { r: "Es ist eine Raute." },
      ] },
      { aufgabe: "Die Diagonalen sind gleich lang. Welche Vierecke kommen in Frage?", weg: [
        { r: "In der Liste oben nachschauen: „gleich lang“ steht bei Quadrat und Rechteck." },
        { r: "Quadrat oder Rechteck." },
      ] },
    ],
  },
  "u3-7": {
    schritte: [
      "Formel anschreiben.",
      "Zahlen einsetzen.",
      "Ausrechnen und die Einheit dazuschreiben (cm²).",
      "Umformen: Was neben der gesuchten Größe steht, kommt mit der Gegenrechnung auf die andere Seite: mal ↔ durch, plus ↔ minus.",
    ],
    beispiele: [
      { aufgabe: R`Rechteck: \(a=6\) cm, \(b=4\) cm`, weg: [
        { r: R`\(A=a\cdot b\)`, w: "Formel" },
        { r: R`\(A=6\cdot4\)`, w: "einsetzen" },
        { r: R`\(A=24\) cm²` },
      ] },
      { aufgabe: R`Trapez: \(a=8\) cm, \(c=4\) cm, \(h=3\) cm`, weg: [
        { r: R`\(A=\dfrac{(a+c)\cdot h}{2}\)` },
        { r: R`\(A=\dfrac{(8+4)\cdot3}{2}=\dfrac{12\cdot3}{2}\)`, w: "zuerst die Klammer" },
        { r: R`\(A=18\) cm²` },
      ] },
      { aufgabe: R`Rechteck: \(A=24\) cm², \(a=6\) cm. Wie lang ist \(b\)?`, weg: [
        { r: R`\(A=a\cdot b\;\;|:a\)`, w: R`neben \(b\) steht „mal \(a\)“, also durch \(a\)` },
        { r: R`\(b=\dfrac{A}{a}=\dfrac{24}{6}\)` },
        { r: R`\(b=4\) cm` },
      ] },
      { aufgabe: R`Dreieck: \(A=12\) cm², \(c=6\) cm. Wie groß ist \(h_c\)?`, weg: [
        { r: R`\(A=\dfrac{c\cdot h_c}{2}\;\;|\cdot2\)`, w: "der Bruchstrich ist „durch 2“, also mal 2" },
        { r: R`\(2A=c\cdot h_c\;\;|:c\)` },
        { r: R`\(h_c=\dfrac{2A}{c}=\dfrac{24}{6}=4\) cm` },
      ] },
    ],
  },
  "u3-8": {
    schritte: [
      "Langsam lesen, die Zahlen unterstreichen.",
      "Skizze machen und die Maße eintragen.",
      "Die Fläche in Figuren zerlegen, die du kennst.",
      "Was nicht dazugehört (Fenster, Tür), abziehen.",
      "Kosten = Fläche · Preis pro m².",
      R`Prozent: teurer → mal \(1{,}\ldots\) (10 % mehr = mal 1,1). Billiger → mal \(0{,}\ldots\) (25 % weniger = mal 0,75).`,
      "Antwortsatz schreiben.",
    ],
    beispiele: [
      { aufgabe: "Eine Wand ist 5 m breit und 3 m hoch. Die Tür ist 1 m breit und 2 m hoch. 1 m² streichen kostet 4 €. Was kostet das Streichen?", weg: [
        { r: R`Wand: \(5\cdot3=15\) m²` },
        { r: R`Tür: \(1\cdot2=2\) m²` },
        { r: R`Streichen: \(15-2=13\) m²`, w: "Tür wird nicht gestrichen" },
        { r: R`Kosten: \(13\cdot4=52\) €` },
        { r: "Das Streichen kostet 52 €." },
      ] },
      { aufgabe: "Ein Preis von 50 € wird um 10 % teurer.", weg: [
        { r: "100 % + 10 % = 110 % = 1,1" },
        { r: R`\(50\cdot1{,}1=55\) €` },
      ] },
      { aufgabe: "Ein Preis von 80 € wird um 25 % billiger.", weg: [
        { r: "100 % − 25 % = 75 % = 0,75" },
        { r: R`\(80\cdot0{,}75=60\) €` },
      ] },
    ],
  },
  "u3-9": {
    schritte: [
      "Fläche: die Figur in Rechtecke und Dreiecke zerschneiden.",
      "Jede Teilfläche ausrechnen, dann alles zusammenzählen.",
      "Winkelsumme: Ecken zählen, minus 2. So viele Dreiecke passen hinein.",
      "Anzahl Dreiecke mal 180°.",
    ],
    beispiele: [
      { aufgabe: "Winkelsumme im Fünfeck", weg: [
        { r: R`\(5-2=3\) Dreiecke`, w: "5 Ecken" },
        { r: R`\(3\cdot180^\circ=540^\circ\)` },
      ] },
      { aufgabe: "Hausform: Rechteck 4 m × 3 m, darauf ein Dreieck (Grundlinie 4 m, Höhe 2 m)", weg: [
        { r: R`Rechteck: \(4\cdot3=12\) m²` },
        { r: R`Dreieck: \(\dfrac{4\cdot2}{2}=4\) m²` },
        { r: R`zusammen: \(12+4=16\) m²` },
      ] },
    ],
  },
};
