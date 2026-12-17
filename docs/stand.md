# Stand

## 2026-11-24: erste Version
- Anmeldung mit Name + Passwort. Niki legt Schüler an (nur Vorname), schickt Einladungslink, Schüler setzt Passwort selbst. Zurücksetzen = neuer Link, alte Sitzungen ungültig.
- Erstes Konto über `/einrichten` mit `SETUP_CODE`.
- Niki: Übersicht (Stand pro Schüler, offen, nochmal üben), Schülerseite (Einladungslink, Ampel pro Unterthema, Angepinntes, Notiz, Zugang), Bibliothek mit Leitfaden (Häkchen pro Schüler) und Aufgaben (auswählen → schicken / Arbeitsblatt). Oben „Für: …“ wählt den Schüler.
- Schüler: „Von Niki für dich“ (angepinnt), Fortschritt, alle Aufgaben durchklickbar.
- Aufgabenarten: ankreuzen (1 richtig), mehrfach (z. B. 2 aus 5), Zahl, aufdecken, Original (Bild).
- Stand pro Aufgabe: offen / gemacht / sitzt / nochmal üben. Richtige Selbstkontrolle → gemacht, falsche → nochmal.
- Arbeitsblatt `/blatt?ids=…`: A4, 3 Aufgaben pro Seite mit Platz zum Rechnen, Drucken/PDF über den Browser. Kein Lösungsblatt (Niki hat Lösungen in der App).
- Inhalt bisher: Integralrechnung, Unterthemen 0 (Ableiten) und 1 (Stammfunktion) mit Beispielaufgaben. Unterthemen sind ein Vorschlag, werden an die Pakete der Lehrerin angepasst.
- Getestet lokal mit Playwright gegen einen Test-Datenbank-Ersatz: Einrichten, Schüler anlegen, Einladung, Schicken, Selbstkontrolle, Falsch-Passwort, Rechte (Schüler kommt nicht auf Niki-Seiten), Passwort-Reset.

## 2026-11-24: Datenbank
- Supabase-Gratis erlaubt nur 2 aktive Projekte (Apply AI + Sponsoring). Entscheidung Niki: Tabellen `nh_*` ins **Apply-AI-Projekt** (`ebafsuieuwoftdhrkbax`).
- App verbindet sich per Postgres (`DATABASE_URL`, Pooler) als Rolle `nachhilfe_app`. Die Rolle hat nur Rechte auf die `nh_`-Tabellen (geprüft: kein Zugriff auf `jobs`). RLS an, Policies nur für diese Rolle, `anon`/`authenticated` haben keine Rechte.
- Lokal getestet gegen echtes Postgres 16 mit derselben Rolle: alle Abläufe grün.

## 2026-11-24: online
- Vercel-Projekt `nachhilfe-niki` (Team niki-bd01), Adresse **https://nachhilfe-niki.vercel.app**, Funktionen in dub1 (nahe Supabase eu-west-1). Pushes auf `main` gehen automatisch live.
- Umgebungsvariablen in Vercel: `DATABASE_URL` (Pooler **aws-1**-eu-west-1; aws-0 kennt das Projekt nicht), `SESSION_SECRET`, `SETUP_CODE`.

## 2026-11-24: Stundenblätter aus dem Unterricht
- 21 Stundenblätter (08.09.–18.11.) eingetragen in `src/content/unterricht-integral.ts`, Bilder gehören nach `private/unterricht/<datum>/` (leer-N.jpg, loesungen-N.jpg; aus den PDFs im Second Brain unter `Claude outputs/nachhilfe/unterlagen-integral/`, 100 dpi, JPEG q75).
- Unterthemen neu geordnet wie im Unterricht (int-0, 1, 7, 8, 3, 2, 4, 5, 6). Lösungsbilder (Dateiname beginnt mit `loesung`) sieht nur Niki, Schüler bekommen 404.
- Arbeitsblatt druckt Originale je Bild auf eigener Seite.

## 2026-11-25: Prüfung vor der ersten Stunde
- E2E lokal grün (Einrichten, Schülerin einladen, schicken, Autocheck, falsches Passwort, Rechte, Lösungsbilder 404 für Schüler, Passwort-Reset).
- Live: Sicherheits-Header da, /niki ohne Login → Anmelden. Alle 176 Bilder im Build der /datei-Route.
- Supabase: RLS an allen nh_-Tabellen, Policies nur für nachhilfe_app, anon/authenticated ohne Rechte, Rolle ohne Rechte auf fremde Tabellen.
- Schülerin „Hana“ (8. Klasse) direkt angelegt, Einladungslink an Niki gegeben. Nikis Admin-Konto fehlt noch (/einrichten mit SETUP_CODE).

## 2026-11-26: Leere Fassungen nachgeputzt
- Reste in den leeren Fassungen: farbig getippte Lösungstexte (rot/blau) und ein Handschrift-Bild (09.10., Integrationsregeln). Werden per Skript entfernt (farbige Textstellen schwärzen-frei löschen, reine Tinten-Bilder löschen), Graphen und Screenshots bleiben. Hochladen läuft über Nikis PC (Cloud-Sperre für Unterlagen der Lehrerin).

## Entscheidung Niki (26.11.): eigene Stundenblätter nicht in die App
- Die Blätter, die Niki für jede Stunde erstellt und ausgedruckt mitbringt, bleiben in Claude (Project Files), nicht in der App. Die App ist für Zusatzübungen, wenn Zeit bleibt.

## Geplant: Bereich „Schule“ für Hana
- Niki schickt Fotos/Scans aus Hanas Schulmappe (Aufgaben ihrer Lehrerin, Ziel Schularbeit, nicht Matura). Eigenes Thema getrennt von „Integralrechnung“ (Matura), z. B. `src/content/schule-hana.ts`, Aufgaben als Original (Bild), nur für Hana + Niki sichtbar. Wird angelegt, sobald die ersten Fotos da sind.

## 2026-11-29: Überarbeitung (Sicherheit, Tempo, Tests, Bedienung)
- **Sicherheit:** Anmelde-Sperre (5 falsche Passwörter → 15 Min. gesperrt; Spalten `fehlversuche`, `gesperrt_bis` in `nh_nutzer`, Migration `supabase/2026-11-29-anmelde-sperre.sql`, in Supabase schon eingespielt). Unbekannte Namen dauern gleich lang (verrät nicht, ob es den Namen gibt). Einrichtungs-Code zeitsicher verglichen. Alle Serveraktionen prüfen ihre Eingaben (IDs, Zahlen, Texte). Lösungsbild-Sperre unabhängig von Groß/Klein. Zusätzliche Header (HSTS, Permissions-Policy, CSP frame-ancestors). Supabase-Advisors: keine Funde zu `nh_`-Tabellen.
- **Tempo:** Anmeldung/Nutzer/Stand pro Anfrage nur einmal aus der Datenbank (React `cache`), Formeln je Aufgabe nur einmal gesetzt, Aufgaben-Nachschlagen per Map, Schicken in einer Abfrage statt einer pro Aufgabe, Bilder 7 Tage im Browser-Cache.
- **Bedienung:** Ist oben kein Schüler gewählt, gilt automatisch der erste (bei nur Hana nie wählen). Auswahlknopf heißt „Auswählen“ statt leerem Kreis. Kartenkopf am Handy aufgeräumt. Arbeitsblatt ohne „Name:“-Feld. Fehlermeldung, wenn Notiz/Schicken/Abhaken nicht gespeichert wurde (Abhaken springt dann zurück).
- **Tests:** `npm test` (Inhalte: IDs, Bilder vorhanden, Lösungsbilder richtig benannt, Formeln fehlerfrei, Ankreuz-Lösungen gültig) und `npm run test:e2e` (echter Browser + Postgres, braucht `TEST_DATABASE_URL`, leert die DB!). GitHub-Prüfung `.github/workflows/tests.yml` läuft bei jedem PR. Lint jetzt `eslint .` (`next lint` ist veraltet).

## Offen (nächste Schritte)
1. Niki richtet sein Konto ein und prüft ein Stundenblatt live.
2. Einzelne Pool-Aufgaben (151 mit Lösungen) als Original einbinden.
3. Buchaufgaben, sobald Niki sie schickt.

## 2026-11-29: Zusatzübungen Rechenregeln (online)
- 12 Aufgaben Integrationsregeln (`int-7-01` bis `int-7-12`: Regel erkennen, sin/cos, a^x, 1/x, f(kx), Fehler finden, Umformen, Umschreiben, Parameter, Punkt, Typ-1-Stil) und 5 zu Regeln des bestimmten Integrals (`int-2-01` bis `int-2-05`), alle mit Autokontrolle. Für Stunde 2 mit Hana, wenn nach den Ausdruckblättern Zeit bleibt.

## 2026-12-01: Stunden-Ansicht (Entscheidung vom 26.11. aufgehoben)
- Niki will seine Stundenblätter jetzt doch in der App: zeigen/projizieren statt ausdrucken. Schüler rechnet ins Heft, keine Eingabe in der App.
- Inhalte in `src/content/stunden.ts` (pro Stunde: Schüler, Nr, Datum, Titel, Seiten, Lösungen, optional Startseite + Hinweis). Bilder `private/stunden/<ordner>/seite-NN.jpg` / `loesung-NN.jpg` (pdftoppm 110 dpi, JPEG q72, aus den PDFs in den Project Files).
- Seite `/stunde/<id>`: Blätter Seite für Seite, Umschalter Aufgaben/Lösungen, Vollbild, Pfeiltasten, Tippen links/rechts, Taste L. Niki sieht immer alles.
- Freischalten pro Schüler: Gesperrt / Aufgaben / Mit Lösungen. Tabelle `nh_freigaben` (Migration `supabase/2026-12-01-stunden.sql`, in Supabase eingespielt). Bild-Route lässt Schüler nur Bilder freigeschalteter Stunden laden.
- Eingetragen: Hana Stunde 1 (26.11.), Stunde 2 (30.11.), Stunde 3 (03.12.: GeoGebra-Spickblatt S. 1, Stunde-2-Mappe ab A14, 6 Matura Flächeninhalt; Lösungen = Mappe 14–22 + Matura-Originallösungen; Leitfaden nur für Niki im Chat).
- Ablauf künftig: nach jeder Stunde mit Niki nachbesprechen, nächste Stunde anpassen und hier als neue Stunde eintragen.
- Schülerin „Neda“ (3a) angelegt, Einladungslink an Niki. Hana hat sich (Stand 01.12.) noch nicht angemeldet.
- Tests: `npm test` prüft Stunden (IDs, Bilder, Namen), E2E prüft Freischalten und Bildrechte.
- 2026-12-01: Hana Stunde 8 „Volumen und Substitution“ eingetragen (nach Matura-Mix/Fahrplan-Stunde 7), gesperrt. Stunden 4–7 folgen nach Nachbesprechungen.
- 2026-12-10: Hana Stunde 5 (Di 15.12.) „Weg, Geschwindigkeit, Beschleunigung mit GeoGebra“ eingetragen (`hana-5`, 14 Seiten: Spickblatt, 7 eigene Aufgaben in 4 Blöcken, Matura 1_1584, 1_524, 1_356, 1_892, 1_1462, Bonus 2_103, S. 13–14 Normalverteilung optional; 9 Lösungsseiten). Gesperrt, bis Niki freischaltet. PDFs in den Project Files `nachhilfe-hanna/stunde5/`.

## 2026-12-10: 3a eigenes Thema, Stunden für Gruppen
- Fehler behoben: Neda und Mirjeta (3a) sahen Hanas Integral-Stoff. Themen haben jetzt `klassen` (Schulstufe); Schüler sehen nur Themen ihrer Stufe (aus `klasse`, z. B. „3a“ → 3, „8. Klasse“ → 8; ohne Zahl alle). Gilt für „Für dich“, Bibliothek (fremdes Thema → 404), Schülerseite und Übersicht bei Niki, Bibliothek-Link folgt dem gewählten Schüler.
- Neues Thema `unterstufe-3` „Brüche und Flächen“ (`src/content/unterstufe3.ts`), 10 Kapitel nach den Stundenblättern der Professorin: Dezimalzahl/Bruch, Vorzeichen, Plus/Minus (gemischte Zahlen, kgV mit Primfaktoren), Mal/Durch, Doppelbrüche, Vorrangregeln, Vierecke, Flächenformeln/Umformen, Sachaufgaben mit Prozent, Vielecke. 35 Aufgaben, neue Stufe „Schularbeit-Niveau“.
- Stunden können mehreren Schülern gehören (`schueler: string[]`), Freischalten pro Schüler auf der Stundenseite.
- Eingetragen: 3a Stunde 2 (16.12.: Merkblatt Bruchrechnen + Arbeitsblatt Dezimalzahl/Brüche, 8 Blöcke) und Stunde 3 (Figuren und Flächen, ohne Datum). Beide gesperrt. PDFs in den Project Files `nachhilfe-3a/s3-*`, `s4-*`, Quellen im Second Brain `Claude outputs/nachhilfe/3a-s3-dezimal-brueche/`, `3a-s4-figuren/` (Generator mit `BLATT_STIL=schlicht`).

## 2026-12-10: „So geht's“ für die 3a
- Wunsch Niki: Erklärungen ganz einfach, Schritt für Schritt, zuerst vorgerechnete Beispiele, dann leichte Aufgaben. Unterthemen haben jetzt optional `erklaerung` (Schritte + vorgerechnete Beispiele mit Kommentar pro Zeile), sichtbar für Schüler oben bei den Aufgaben (Komponente `Erklaerung`, Beispiele aufklappbar, das erste offen).
- Inhalte für alle 10 Kapitel der 3a in `src/content/unterstufe3-erklaerungen.ts`, dazu 19 neue leichte Einstiegsaufgaben (stehen vor den bisherigen).
- 2026-12-11: Stoffblatt Schularbeit Fr 18.12. da (Differentialrechnung + Kurvendiskussion + Integral, keine Wirtschaft, nichts mit L, keine Normalverteilung). `hana-5` ohne Normalverteilung (12 Seiten, 8 Lösungen). Neu `hana-6` „Monotonie, Extremstellen, Krümmung, Wende- und Sattelstellen“ (9 Seiten: Spickblatt, Aufgaben 8–14, Matura 1_455, 1_406, 1_1780, 1_1260, 1_1559; 6 Lösungsseiten), gesperrt.

## 2026-12-17: Stunde 7 + Drehkörper-App
- Neu `hana-7` „Drehkörper: Volumen sehen, mit GeoGebra rechnen, Sachaufgaben“ (17.12., 6 Seiten: Spickblatt, Block 1 x-Achse, Block 2–3 y-Achse/zwei Kurven/Parameter, Block 4 Sachaufgaben Trinkglas, Sektglas, Salatschüssel, Eistüte, Fass, Selbstcheck; 2 Lösungsseiten). Für Hana freigeschaltet (Aufgaben, ohne Lösungen). Quelle: Second Brain `Claude outputs/nachhilfe/hanna-integral/stunde7/`.
- Stunden können `app: "drehkoerper"` haben → unter den Blättern erscheint `src/components/Drehkoerper.tsx`: 12 Vorlagen (Zylinder bis Fass, x- und y-Achse, mit Loch, stückweise), Regler Drehen / Scheiben / Füllen bis, Ziehen zum Drehen, Volumen + GeoGebra-Eingabe live. Nur Zeichnen im Browser (Canvas), keine Daten. Sichtbar nur mit Freigabe der Stunde.
