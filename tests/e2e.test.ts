// Ende-zu-Ende-Test im echten Browser gegen eine lokale Test-Datenbank.
// Start: TEST_DATABASE_URL=postgres://… npm run test:e2e  (Datenbank wird dabei geleert!)
// Ohne TEST_DATABASE_URL wird der Test übersprungen.
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { spawn, type ChildProcess } from "node:child_process";
import { readFileSync } from "node:fs";
import postgres from "postgres";
import type { Browser, Page } from "playwright";
import { THEMEN } from "@/content";

const URL_DB = process.env.TEST_DATABASE_URL;
const PORT = 3100;
const BASIS = `http://localhost:${PORT}`;
const CODE = "test-code-123";
const APP_PW = "app-test-pw";

const t = THEMEN[0];
const ut = t.unterthemen.find((u) => u.bereit && t.aufgaben.some((a) => a.unterthema === u.id && a.art !== "original"))!;
const orig = t.aufgaben.find((a) => a.art === "original" && a.loesungBilder?.length) as Extract<(typeof t.aufgaben)[number], { art: "original" }>;

let server: ChildProcess;
let browser: Browser;
let appUrl = "";

async function datenbankNeu() {
  const sql = postgres(URL_DB!, { onnotice: () => {} });
  await sql.unsafe(`drop table if exists nh_freigaben, nh_leitfaden_haken, nh_notizen, nh_pins, nh_stand, nh_nutzer cascade`);
  await sql.unsafe(`do $$ begin if exists (select from pg_roles where rolname = 'nachhilfe_app') then
    execute 'revoke all on schema public from nachhilfe_app'; execute 'drop role nachhilfe_app'; end if; end $$`);
  await sql.unsafe(readFileSync("supabase/schema.sql", "utf8"));
  await sql.unsafe(readFileSync("supabase/rolle.sql", "utf8").replace("<<PASSWORT>>", APP_PW));
  await sql.end();
  const u = new URL(URL_DB!);
  u.username = "nachhilfe_app";
  u.password = APP_PW;
  appUrl = u.toString();
}

async function warteAufServer() {
  for (let i = 0; i < 120; i++) {
    try { if ((await fetch(`${BASIS}/anmelden`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server startet nicht");
}

async function anmelden(p: Page, name: string, pw: string) {
  await p.goto(`${BASIS}/anmelden`);
  await p.getByLabel("Vorname").fill(name);
  await p.getByLabel("Passwort").fill(pw);
  await p.getByRole("button", { name: "Anmelden" }).click();
}

describe.skipIf(!URL_DB)("Ende-zu-Ende", () => {
  let niki: Page;
  let hana: Page;
  let einladung = "";

  beforeAll(async () => {
    await datenbankNeu();
    server = spawn("npx", ["next", "start", "-p", String(PORT)], {
      env: { ...process.env, DATABASE_URL: appUrl, SESSION_SECRET: "x".repeat(40), SETUP_CODE: CODE, NODE_ENV: "production" },
      stdio: "ignore",
    });
    await warteAufServer();
    const { chromium } = await import("playwright");
    browser = await chromium.launch();
    niki = await (await browser.newContext()).newPage();
    hana = await (await browser.newContext()).newPage();
  });

  afterAll(async () => {
    await browser?.close();
    server?.kill();
  });

  it("ohne Konto führt die Startseite zum Einrichten; falscher Code wird abgelehnt", async () => {
    await niki.goto(BASIS);
    expect(niki.url()).toContain("/einrichten");
    await niki.getByLabel("Einrichtungs-Code").fill("falsch");
    await niki.getByLabel("Passwort").fill("geheim123");
    await niki.getByRole("button", { name: "Einrichten" }).click();
    await niki.getByText("Der Einrichtungs-Code stimmt nicht.").waitFor();
  });

  it("Niki richtet sein Konto ein", async () => {
    await niki.getByLabel("Einrichtungs-Code").fill(CODE);
    await niki.getByLabel("Passwort").fill("geheim123");
    await niki.getByRole("button", { name: "Einrichten" }).click();
    await niki.waitForURL(/\/niki$/);
    await niki.getByRole("heading", { name: "Hallo Niki" }).waitFor();
  });

  it("Niki legt Hana an und bekommt einen Einladungslink", async () => {
    await niki.goto(`${BASIS}/niki/schueler`);
    await niki.getByLabel("Vorname").fill("Hana");
    await niki.getByRole("button", { name: "Hinzufügen" }).click();
    await niki.waitForURL(/\/niki\/schueler\/[0-9a-f-]{36}$/);
    einladung = await niki.getByLabel("Einladungslink").inputValue();
    expect(einladung).toMatch(/\/einladung\/[\w-]+$/);
  });

  it("Niki schickt Hana eine Aufgabe", async () => {
    await niki.goto(`${BASIS}/bibliothek/${t.id}/${ut.id}?ansicht=aufgaben`);
    await niki.getByLabel("Aufgabe auswählen").first().click();
    await niki.getByRole("button", { name: "An Hana schicken" }).click();
    await niki.getByText("1 Aufgabe an Hana geschickt").waitFor();
  });

  it("Hana öffnet den Link, setzt ihr Passwort und sieht die Aufgabe", async () => {
    await hana.goto(einladung);
    await hana.getByLabel("Passwort", { exact: true }).fill("hana123");
    await hana.getByLabel("Passwort wiederholen").fill("hana123");
    await hana.getByRole("button", { name: "Los geht's" }).click();
    await hana.waitForURL(/\/lernen$/);
    await hana.getByText("1 offen").waitFor();
    // Link gilt danach nicht mehr
    const p = await (await browser.newContext()).newPage();
    await p.goto(einladung);
    expect(await p.content()).toContain("gilt nicht mehr");
  });

  it("Hana hakt ab, der Stand bleibt nach dem Neuladen", async () => {
    await hana.getByRole("button", { name: "sitzt", exact: true }).first().click();
    await hana.waitForTimeout(800);
    await hana.reload();
    await hana.getByText("0 offen").waitFor();
  });

  it("Rechte: Hana kommt nicht auf Nikis Seiten und sieht keine Lösungsbilder", async () => {
    await hana.goto(`${BASIS}/niki`);
    expect(hana.url()).toContain("/lernen");
    await hana.goto(`${BASIS}/blatt?ids=${ut.id}`);
    expect(hana.url()).toContain("/lernen");
    const leer = await hana.request.get(`${BASIS}/datei/${orig.bilder[0]}`);
    expect(leer.status()).toBe(200);
    const loes = await hana.request.get(`${BASIS}/datei/${orig.loesungBilder![0]}`);
    expect(loes.status()).toBe(404);
    const gross = await hana.request.get(`${BASIS}/datei/${orig.loesungBilder![0].replace("loesungen", "Loesungen")}`);
    expect(gross.status()).toBe(404);
    const raus = await hana.request.get(`${BASIS}/datei/..%2Fpackage.json`);
    expect(raus.status()).toBe(404);
  });

  it("ohne Anmeldung gibt es keine Dateien und keine Seiten", async () => {
    const r = await fetch(`${BASIS}/datei/${orig.bilder[0]}`);
    expect(r.status).toBe(401);
    const p = await (await browser.newContext()).newPage();
    await p.goto(`${BASIS}/niki`);
    expect(p.url()).toContain("/anmelden");
  });

  it("Niki sieht Hanas Lösungsbild und ein Arbeitsblatt ohne Namensfeld", async () => {
    const loes = await niki.request.get(`${BASIS}/datei/${orig.loesungBilder![0]}`);
    expect(loes.status()).toBe(200);
    const id = t.aufgaben.find((a) => a.unterthema === ut.id && a.art !== "original")!.id;
    await niki.goto(`${BASIS}/blatt?ids=${id}`);
    await niki.getByRole("button", { name: /Drucken/ }).waitFor();
    expect(await niki.content()).not.toContain("Name:");
  });

  it("Stunden: gesperrt unsichtbar, freigeschaltet ohne Lösungen, dann mit Lösungen", async () => {
    const seite = "stunden/hana-2/seite-01.jpg", loes = "stunden/hana-2/loesung-01.jpg";
    // gesperrt: Hana sieht nichts
    expect((await hana.request.get(`${BASIS}/datei/${seite}`)).status()).toBe(404);
    expect((await hana.goto(`${BASIS}/stunde/hana-2`))!.status()).toBe(404);
    // Niki öffnet die Stunde über Hanas Seite und schaltet die Aufgaben frei
    await niki.goto(`${BASIS}/niki/schueler`);
    await niki.getByRole("link", { name: /Hana/ }).click();
    await niki.getByRole("link", { name: /Stunde 2/ }).click();
    await niki.waitForURL(/\/stunde\/hana-2$/);
    await niki.getByText("Seite 1 von 14").waitFor();
    await niki.getByRole("button", { name: "Weiter ›" }).click();
    await niki.getByText("Seite 2 von 14").waitFor();
    await niki.getByRole("tab", { name: "Lösungen" }).click();
    await niki.getByText("Seite 1 von 35").waitFor();
    await niki.getByRole("button", { name: "Aufgaben", exact: true }).last().click();
    await niki.waitForTimeout(800);
    expect((await hana.request.get(`${BASIS}/datei/${seite}`)).status()).toBe(200);
    expect((await hana.request.get(`${BASIS}/datei/${loes}`)).status()).toBe(404);
    expect((await hana.request.get(`${BASIS}/datei/stunden/hana-1/seite-01.jpg`)).status()).toBe(404);
    await hana.goto(`${BASIS}/lernen`);
    await hana.getByRole("link", { name: /Stunde 2/ }).click();
    await hana.getByText("Seite 1 von 14").waitFor();
    expect(await hana.getByRole("tab", { name: "Lösungen" }).count()).toBe(0);
    // mit Lösungen
    await niki.getByRole("button", { name: "Mit Lösungen" }).click();
    await niki.waitForTimeout(800);
    expect((await hana.request.get(`${BASIS}/datei/${loes}`)).status()).toBe(200);
    await hana.reload();
    await hana.getByRole("tab", { name: "Lösungen" }).waitFor();
  });

  it("nach 5 falschen Passwörtern ist die Anmeldung kurz gesperrt", async () => {
    const p = await (await browser.newContext()).newPage();
    for (let i = 0; i < 5; i++) {
      await anmelden(p, "Hana", "falsch" + i);
      await p.getByText("Name oder Passwort stimmt nicht").waitFor();
    }
    await anmelden(p, "Hana", "hana123");
    await p.getByText("Zu viele falsche Versuche").waitFor();
    expect(p.url()).toContain("/anmelden");
  });

  it("Passwort zurücksetzen meldet Hana überall ab", async () => {
    await niki.goto(`${BASIS}/niki/schueler`);
    await niki.getByRole("link", { name: /Hana/ }).click();
    await niki.getByRole("button", { name: "Passwort zurücksetzen" }).click();
    await niki.getByLabel("Einladungslink").waitFor();
    await hana.goto(`${BASIS}/lernen`);
    expect(hana.url()).toContain("/anmelden");
  });
});
