import type { Thema } from "./types";
import { unterrichtIntegral } from "./unterricht-integral";

const R = String.raw;

// Unterthemen sind ein erster Vorschlag. Sobald die Unterlagen der Lehrerin gesichtet sind,
// werden sie an ihre Pakete angepasst. IDs nie ändern, nur neue anhängen.
export const integral: Thema = {
  id: "integral",
  name: "Integralrechnung",
  symbol: "∫",
  stufe: "8. Klasse",
  klassen: [8],
  unterthemen: [
    {
      id: "int-0",
      name: "Ableiten auffrischen",
      kurz: "Grundlage fürs Integrieren",
      grundkompetenz: "AN 3.3",
      bereit: true,
      leitfaden: [
        {
          phase: "Kurz",
          punkte: [
            R`Potenzregel: \((x^n)' = n\cdot x^{n-1}\)`,
            "Faktor bleibt stehen, Summe gliedweise, Zahl allein fällt weg",
            "Zwei, drei Aufgaben rechnen lassen. Sitzt es, gleich weiter zum Integrieren",
          ],
        },
      ],
    },
    {
      id: "int-1",
      name: "Stammfunktion & unbestimmtes Integral",
      kurz: "Ableiten rückwärts, + C, Rechenregeln",
      grundkompetenz: "AN 4.1",
      bereit: true,
      leitfaden: [
        {
          phase: "Einstieg",
          punkte: [
            "Ableitung = Steigung. Potenzregel wiederholen: Hochzahl nach vorne, minus 1",
            "Frage stellen: „Was muss ich ableiten, damit 2x rauskommt?“",
            "Integrieren = Ableiten rückwärts. Begriff Stammfunktion einführen",
          ],
        },
        {
          phase: "Erklären",
          punkte: [
            R`Warum + C: \(x^2\), \(x^2+1\), \(x^2-5\) haben dieselbe Ableitung`,
            R`In GeoGebra zeigen: \(f(x)=x^2+c\) mit Schieberegler, alle gleich steil, nur verschoben`,
            "Potenzregel rückwärts: Hochzahl plus 1, durch die neue Hochzahl teilen",
            "Probe immer durch Ableiten, so ist sie nie unsicher",
            R`Faktor bleibt, Summe gliedweise, Zahl allein: \(\int 5\,dx = 5x\)`,
            R`Brüche und Wurzeln umschreiben: \(\tfrac{1}{x^2}=x^{-2}\), \(\sqrt{x}=x^{1/2}\)`,
          ],
        },
        {
          phase: "Üben",
          punkte: [
            "Einstieg-Aufgaben gemeinsam, dann Übung allein rechnen lassen, nur zuschauen",
            "Wenn es schnell geht: eine Aufgabe auf Matura-Niveau zeigen",
          ],
        },
        {
          phase: "Abschluss",
          punkte: [
            "„Was nimmst du heute mit?“ in einem Satz sagen lassen",
            "Hausübung auswählen und schicken",
            "Fotos von Buchaufgaben und Schularbeitsstoff erbitten",
          ],
        },
      ],
      typischeFehler: R`ableiten statt integrieren · + C vergessen · durch die alte Hochzahl teilen · bei \(\int 5\,dx\) das x vergessen · \(\int \tfrac1x\,dx\) mit der Potenzregel versuchen (ist \(\ln|x|\))`,
    },
    {
      id: "int-7",
      name: "Integrationsregeln",
      kurz: "Potenz-, Faktor-, Summenregel, Exponential- und Winkelfunktionen",
      grundkompetenz: "AN 4.2",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          R`Potenzregel: \(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\) für \(n\neq-1\)`,
          R`Sonderfall \(\int \frac1x\,dx=\ln|x|+C\)`,
          R`\(\int e^x\,dx=e^x+C\), \(\int \sin x\,dx=-\cos x+C\), \(\int \cos x\,dx=\sin x+C\)`,
          "Konstanter Faktor bleibt, Summen gliedweise",
          "Formelsammlung zeigen: wo die Regeln stehen",
        ]},
        { phase: "Üben", punkte: ["Stundenblatt gemeinsam, Poolaufgaben AN 4.2 allein", "Probe immer durch Ableiten"] },
      ],
    },
    {
      id: "int-8",
      name: "Graphisch integrieren",
      kurz: "Vom Graphen von f auf den Graphen der Stammfunktion schließen",
      grundkompetenz: "AN 3.3",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          "f ist die Steigung von F: wo f > 0, steigt F; wo f < 0, fällt F",
          "Nullstelle von f mit Vorzeichenwechsel = Extremstelle von F",
          "Extremstelle von f = Wendestelle von F",
          "In GeoGebra: Integral(f) zeichnen lassen und vergleichen",
        ]},
        { phase: "Üben", punkte: ["Graphen-Zuordnungen aus dem Stundenblatt", "Typische Matura-Frage: Aussagen über F aus dem Graphen von f"] },
      ],
    },
    {
      id: "int-3",
      name: "Fläche unter dem Graphen, Ober- und Untersumme",
      kurz: "Fläche mit Rechtecken annähern",
      grundkompetenz: "AN 4.1",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          "Fläche mit Rechtecken annähern: Untersumme ≤ Fläche ≤ Obersumme",
          "Mehr Rechtecke → genauer; Grenzwert = bestimmtes Integral",
          "Bei monoton steigender Funktion: links = Untersumme, rechts = Obersumme",
        ]},
        { phase: "Üben", punkte: ["Untersumme mit 4 Rechtecken händisch", "Poolaufgaben AN 4.1"] },
      ],
    },
    {
      id: "int-2",
      name: "Bestimmtes Integral & Hauptsatz",
      kurz: "F(b) − F(a) und was es bedeutet",
      grundkompetenz: "AN 4.2",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          R`Hauptsatz: \(\int_a^b f(x)\,dx = F(b)-F(a)\)`,
          "Bestimmtes Integral ≠ Fläche, wenn f unter der x-Achse liegt (Fläche zählt dann negativ)",
          "In GeoGebra: Integral(f, a, b)",
        ]},
        { phase: "Üben", punkte: ["Stundenblatt, dann Poolaufgaben AN 4.1/4.2"] },
      ],
    },
    {
      id: "int-4",
      name: "Flächen berechnen",
      kurz: "unter der Kurve, zwischen zwei Kurven",
      grundkompetenz: "AN 4.3",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          "Immer zuerst skizzieren (GeoGebra): wo liegt die Fläche, wo sind Nullstellen?",
          "Teile unter der x-Achse getrennt berechnen und Betrag nehmen",
          R`Zwischen zwei Kurven: \(\int_a^b (oben - unten)\,dx\), Grenzen = Schnittpunkte`,
        ]},
        { phase: "Üben", punkte: ["Stundenblatt Fläche zwischen zwei Graphen", "Poolaufgaben AN 4.3 (Flächen)"] },
      ],
    },
    {
      id: "int-5",
      name: "Anwendungen",
      kurz: "Weg, Wassermenge, Kosten, Arbeit",
      grundkompetenz: "AN 4.3",
      bereit: true,
      leitfaden: [
        { phase: "Erklären", punkte: [
          "Integral einer Änderungsrate = Gesamtänderung (Geschwindigkeit → Weg, Zufluss → Wassermenge, Grenzkosten → Kosten)",
          "Einheiten mitdenken: m/s mal s = m",
          R`Physik: Arbeit \(W=\int F(s)\,ds\)`,
          "In Worten deuten üben: „Was bedeutet das Integral im Kontext?“",
        ]},
        { phase: "Üben", punkte: ["Poolaufgaben Anwendungen 1 und 2", "Physik: Arbeit"] },
      ],
    },
    {
      id: "int-6",
      name: "Matura-Mix",
      kurz: "Kompetenzcheck und gemischte Poolaufgaben",
      grundkompetenz: "AN 3–AN 4.3",
      bereit: true,
      leitfaden: [
        { phase: "Ablauf", punkte: [
          "Unter Zeitdruck rechnen lassen wie bei der Matura",
          "Danach Fehler sortieren: welches Unterthema wackelt? Dort nochmal üben",
        ]},
      ],
    },
  ],
  aufgaben: [
    ...unterrichtIntegral,
    {
      id: "int-0-01", unterthema: "int-0", typ: "Potenzregel", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist die Ableitung von \(f(x)=x^3\)?`,
      optionen: [R`\(3x^2\)`, R`\(x^2\)`, R`\(3x^3\)`, R`\(\tfrac{x^4}{4}\)`], richtig: [0],
      loesung: R`Hochzahl 3 nach vorne, Hochzahl minus 1: \(f'(x)=3x^2\).`,
    },
    {
      id: "int-0-02", unterthema: "int-0", typ: "Summen und Faktoren", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Bilde die Ableitung von \(f(x)=4x^3-2x^2+7x-5\).`,
      loesung: R`\(f'(x)=12x^2-4x+7\). Die \(-5\) fällt weg.`, platz: "klein",
    },
    {
      id: "int-1-01", unterthema: "int-1", typ: "Ableiten rückwärts denken", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Welche Funktion hat die Ableitung \(2x\)?`,
      optionen: [R`\(x^2\)`, R`\(2\)`, R`\(2x^2\)`, R`\(x\)`], richtig: [0],
      loesung: R`\((x^2)'=2x\). Also ist \(x^2\) eine Stammfunktion von \(2x\).`,
    },
    {
      id: "int-1-02", unterthema: "int-1", typ: "Ableiten rückwärts denken", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Welche Funktion hat die Ableitung \(3x^2\)?`,
      optionen: [R`\(x^3\)`, R`\(6x\)`, R`\(3x^3\)`, R`\(x^2\)`], richtig: [0],
      loesung: R`\((x^3)'=3x^2\).`,
    },
    {
      id: "int-1-03", unterthema: "int-1", typ: "Warum + C?", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "mehrfach", frage: R`Welche Funktionen haben alle die Ableitung \(2x\)? Kreuze alle richtigen an.`,
      optionen: [R`\(x^2\)`, R`\(x^2+1\)`, R`\(x^2-5\)`, R`\(2x^2\)`], richtig: [0, 1, 2],
      loesung: R`Eine Zahl fällt beim Ableiten weg. Deshalb schreibt man \(x^2+C\).`,
      geogebra: "f(x)=x^2+c eingeben, Schieberegler für c anlegen und bewegen",
    },
    {
      id: "int-1-04", unterthema: "int-1", typ: "Potenzregel rückwärts", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Berechne \(\int x^4\,dx\).`,
      loesung: R`\(\int x^4\,dx=\frac{x^5}{5}+C\). Probe: \(\left(\frac{x^5}{5}\right)'=x^4\)`, platz: "klein",
    },
    {
      id: "int-1-05", unterthema: "int-1", typ: "Rechenregeln", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Berechne \(\int (6x^2-4x+5)\,dx\).`,
      loesung: R`\(2x^3-2x^2+5x+C\). Gliedweise: \(6\cdot\frac{x^3}{3}\), \(4\cdot\frac{x^2}{2}\), \(5x\).`, platz: "mittel",
    },
    {
      id: "int-1-06", unterthema: "int-1", typ: "Umschreiben", stufe: "Übung", quelle: "selbst gemacht",
      art: "aufdecken", frage: R`Berechne \(\int \frac{1}{x^2}\,dx\).`,
      loesung: R`\(\frac1{x^2}=x^{-2}\), also \(\frac{x^{-1}}{-1}+C=-\frac1x+C\).`, platz: "mittel",
    },
    {
      id: "int-1-07", unterthema: "int-1", typ: "Stammfunktion durch einen Punkt", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", label: "C =", frage: R`\(F(x)=x^2+C\) ist eine Stammfunktion von \(f(x)=2x\). Es gilt \(F(1)=5\). Wie groß ist \(C\)?`,
      richtig: 4, loesung: R`\(1^2+C=5\), also \(C=4\).`, platz: "klein",
    },
    {
      id: "int-1-08", unterthema: "int-1", typ: "Stammfunktion erkennen (Typ 1)", stufe: "Matura-Niveau", quelle: "selbst gemacht im Matura-Stil",
      art: "mehrfach", frage: R`Gegeben ist \(f(x)=3x^2+2\). Kreuze die beiden Funktionen an, die Stammfunktionen von \(f\) sind.`,
      optionen: [R`\(F_1(x)=x^3+2x\)`, R`\(F_2(x)=6x\)`, R`\(F_3(x)=x^3+2x+7\)`, R`\(F_4(x)=3x^3+2x\)`, R`\(F_5(x)=x^3+2\)`], richtig: [0, 2],
      loesung: R`Ableiten zur Probe: \(F_1'=F_3'=3x^2+2\). \(F_5'=3x^2\), da fehlt die 2.`,
      geogebra: "Ableitung(F_1) eingeben und mit f vergleichen",
    },
    {
      id: "int-7-01", unterthema: "int-7", typ: "Regel erkennen", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Welche Regel wurde verwendet? \(\int 5x^2\,dx=5\cdot\frac{x^3}{3}+C\)`,
      optionen: [R`Faktorregel + Potenzregel`, R`Summenregel`, R`Regel für \(e^x\)`, R`Regel für \(f(k\cdot x)\)`], richtig: [0],
      loesung: R`Die Zahl 5 wird vor das Integral gezogen (Faktorregel), dann Potenzregel.`,
    },
    {
      id: "int-7-02", unterthema: "int-7", typ: "Stammfunktion von sin/cos", stufe: "Einstieg", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int \sin(x)\,dx\)?`,
      optionen: [R`\(-\cos(x)+C\)`, R`\(\cos(x)+C\)`, R`\(-\sin(x)+C\)`, R`\(\sin(x)+C\)`], richtig: [0],
      loesung: R`\((-\cos(x))'=\sin(x)\), also \(-\cos(x)+C\).`,
    },
    {
      id: "int-7-03", unterthema: "int-7", typ: "Stammfunktion von a hoch x", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int 3^x\,dx\)?`,
      optionen: [R`\(\frac{3^x}{\ln(3)}+C\)`, R`\(\ln(3)\cdot 3^x+C\)`, R`\(\frac{3^{x+1}}{x+1}+C\)`, R`\(3^x+C\)`], richtig: [0],
      loesung: R`Regel: \(\int a^x\,dx=\frac{a^x}{\ln(a)}+C\), also \(\frac{3^x}{\ln(3)}+C\).`,
    },
    {
      id: "int-7-04", unterthema: "int-7", typ: "Sonderfall 1/x", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int \frac{4}{x}\,dx\)?`,
      optionen: [R`\(4\ln|x|+C\)`, R`\(-\frac{4}{x^2}+C\)`, R`\(\frac{4x^0}{0}+C\)`, R`\(4x+C\)`], richtig: [0],
      loesung: R`\(4\cdot\int\frac1x\,dx=4\ln|x|+C\). Die Potenzregel geht hier nicht (Hochzahl \(-1\)).`,
    },
    {
      id: "int-7-05", unterthema: "int-7", typ: "Regel f(kx)", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int e^{3x}\,dx\)?`,
      optionen: [R`\(\frac{1}{3}e^{3x}+C\)`, R`\(3e^{3x}+C\)`, R`\(e^{3x}+C\)`, R`\(\frac{e^{3x+1}}{3x+1}+C\)`], richtig: [0],
      loesung: R`Innen steht \(3x\), also mal \(\frac13\): \(\frac13 e^{3x}+C\). Probe: ableiten gibt \(e^{3x}\).`,
    },
    {
      id: "int-7-06", unterthema: "int-7", typ: "Regel f(kx)", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int \cos(2x)\,dx\)?`,
      optionen: [R`\(\frac{1}{2}\sin(2x)+C\)`, R`\(2\sin(2x)+C\)`, R`\(-\frac{1}{2}\sin(2x)+C\)`, R`\(\sin(2x)+C\)`], richtig: [0],
      loesung: R`\(\frac12\sin(2x)+C\). Probe: \(\left(\frac12\sin(2x)\right)'=\frac12\cdot 2\cos(2x)=\cos(2x)\).`,
    },
    {
      id: "int-7-07", unterthema: "int-7", typ: "Fehler finden", stufe: "Übung", quelle: "selbst gemacht",
      art: "mehrfach", frage: R`Kreuze die beiden richtigen Rechnungen an.`,
      optionen: [R`\(\int 4x\,dx=2x^2+C\)`, R`\(\int x^3\,dx=3x^2+C\)`, R`\(\int \sin(x)\,dx=\cos(x)+C\)`, R`\(\int (x^2+1)\,dx=\frac{x^3}{3}+x+C\)`, R`\(\int 6\,dx=0+C\)`], richtig: [0, 3],
      loesung: R`\(\int x^3\,dx=\frac{x^4}{4}+C\) (nicht \(3x^2\), das wäre abgeleitet). \(\int 6\,dx=6x+C\). \(\int\sin(x)\,dx=-\cos(x)+C\).`,
    },
    {
      id: "int-7-08", unterthema: "int-7", typ: "Erst umformen", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int x\cdot(x+2)\,dx\)?`,
      optionen: [R`\(\frac{x^3}{3}+x^2+C\)`, R`\(\frac{x^2}{2}\cdot\left(\frac{x^2}{2}+2x\right)+C\)`, R`\(x^2+2x+C\)`, R`\(2x+2+C\)`], richtig: [0],
      loesung: R`Erst ausmultiplizieren: \(x^2+2x\), dann \(\frac{x^3}{3}+x^2+C\).`,
    },
    {
      id: "int-7-09", unterthema: "int-7", typ: "Umschreiben", stufe: "Übung", quelle: "selbst gemacht",
      art: "ankreuzen", frage: R`Was ist \(\int \sqrt{x}\,dx\)?`,
      optionen: [R`\(\frac{2}{3}x^{\frac{3}{2}}+C\)`, R`\(\frac{1}{2\sqrt{x}}+C\)`, R`\(\frac{3}{2}x^{\frac{3}{2}}+C\)`, R`\(x\sqrt{x}+C\)`], richtig: [0],
      loesung: R`\(\sqrt x=x^{\frac12}\), also \(\frac{x^{\frac32}}{\frac32}+C=\frac23 x^{\frac32}+C\).`,
    },
    {
      id: "int-7-10", unterthema: "int-7", typ: "Parameter bestimmen", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`\(F(x)=4x^5+2x+1\) ist eine Stammfunktion von \(f(x)=b\cdot x^4+2\). Wie groß ist \(b\)?`,
      richtig: 20, label: "b =",
      loesung: R`\(F'(x)=20x^4+2\), also \(b=20\).`,
    },
    {
      id: "int-7-11", unterthema: "int-7", typ: "Stammfunktion durch einen Punkt", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`\(F(x)=x^3-2x^2+x+C\) ist eine Stammfunktion von \(f(x)=3x^2-4x+1\). Der Graph von \(F\) geht durch \(P(1\,|\,3)\). Wie groß ist \(C\)?`,
      richtig: 3, label: "C =",
      loesung: R`\(F(1)=1-2+1+C=C=3\).`,
    },
    {
      id: "int-7-12", unterthema: "int-7", typ: "Regeln für f(kx) (Typ 1)", stufe: "Matura-Niveau", quelle: "selbst gemacht im Matura-Stil",
      art: "mehrfach", frage: R`\(f\) hat die Stammfunktion \(F\), \(b\neq0\) ist eine Zahl. Kreuze die beiden richtigen Gleichungen an.`,
      optionen: [R`\(\int f(b x)\,dx=\frac{1}{b}F(x)+C\)`, R`\(\int b\,f(x)\,dx=b\,F(x)+C\)`, R`\(\int f(b x)\,dx=b\,F(x)+C\)`, R`\(\int b\,f(x)\,dx=\frac{1}{b}F(b x)+C\)`, R`\(\int f(b x)\,dx=\frac{1}{b}F(b x)+C\)`], richtig: [1, 4],
      loesung: R`Faktor bleibt stehen: \(\int b\,f(x)\,dx=b\,F(x)+C\). Innen \(b\cdot x\): mal \(\frac1b\) und \(F(b\cdot x)\).`,
    },
    {
      id: "int-2-01", unterthema: "int-2", typ: "Regeln für das bestimmte Integral", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`Es gilt \(\int_0^4 f(x)\,dx=6\). Berechne \(\int_0^4 3\cdot f(x)\,dx\).`,
      richtig: 18,
      loesung: R`Faktor vor das Integral: \(3\cdot 6=18\).`,
    },
    {
      id: "int-2-02", unterthema: "int-2", typ: "Regeln für das bestimmte Integral", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`Es gilt \(\int_0^4 f(x)\,dx=6\). Berechne \(\int_4^0 f(x)\,dx\).`,
      richtig: -6,
      loesung: R`Grenzen getauscht, Vorzeichen dreht sich: \(-6\).`,
    },
    {
      id: "int-2-03", unterthema: "int-2", typ: "Regeln für das bestimmte Integral", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`Es gilt \(\int_0^4 f(x)\,dx=6\) und \(\int_0^2 f(x)\,dx=2\). Berechne \(\int_2^4 f(x)\,dx\).`,
      richtig: 4,
      loesung: R`\(\int_0^2+\int_2^4=\int_0^4\), also \(6-2=4\).`,
    },
    {
      id: "int-2-04", unterthema: "int-2", typ: "Regeln für das bestimmte Integral", stufe: "Übung", quelle: "selbst gemacht",
      art: "zahl", frage: R`Es gilt \(\int_0^4 f(x)\,dx=6\). Berechne \(\int_0^4 (f(x)+2)\,dx\).`,
      richtig: 14,
      loesung: R`\(6+\int_0^4 2\,dx=6+8=14\). Die 2 wird über die Breite 4 integriert, nicht einfach dazugezählt.`,
    },
    {
      id: "int-2-05", unterthema: "int-2", typ: "Regeln für das bestimmte Integral (Typ 1)", stufe: "Matura-Niveau", quelle: "selbst gemacht im Matura-Stil",
      art: "mehrfach", frage: R`Kreuze die beiden Gleichungen an, die für jede Funktion \(f\) stimmen.`,
      optionen: [R`\(\int_0^2 (f(x)+1)\,dx=\int_0^2 f(x)\,dx+1\)`, R`\(\int_0^2 5 f(x)\,dx=5\int_0^2 f(x)\,dx\)`, R`\(\int_0^2 f(x)\,dx=\int_2^0 f(x)\,dx\)`, R`\(\int_0^1 f(x)\,dx+\int_1^2 f(x)\,dx=\int_0^2 f(x)\,dx\)`, R`\(\int_0^2 x f(x)\,dx=x\int_0^2 f(x)\,dx\)`], richtig: [1, 3],
      loesung: R`Richtig: Faktorregel und Zusammensetzen der Intervalle. \(\int_0^2 (f+1)\,dx=\int_0^2 f\,dx+2\), nicht \(+1\).`,
    },
  ],
};
