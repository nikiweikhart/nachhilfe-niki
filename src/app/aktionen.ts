"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { nutzerAnlegen, nutzerZugang, schuelerEntfernen, nutzerById, nutzerByName, nutzerByEinladung, adminExistiert, setzeStand, pinne, entpinne, setzeNotiz, setzeHaken, loescheHaken, gesperrt, fehlversuch, versucheZuruecksetzen, istUuid, STATUS, type Status, setzeFreigabe } from "@/lib/db";
import { stunde } from "@/content/stunden";
import { anmelden, abmelden, aktuellerNutzer, brauchtAdmin, hashPasswort, pruefePasswort, neuesToken, setzeFuer, gleich } from "@/lib/auth";
import { aufgabe, unterthemaById } from "@/content";

export type Meldung = { fehler?: string; ok?: string } | null;

const warte = (ms: number) => new Promise((r) => setTimeout(r, ms));

function sauber(name: unknown): string {
  return String(name ?? "").trim().replace(/\s+/g, " ").slice(0, 40);
}
function passwortOk(pw: string): string | null {
  if (pw.length < 6) return "Das Passwort braucht mindestens 6 Zeichen.";
  if (pw.length > 100) return "Das Passwort ist zu lang.";
  return null;
}

/* ---------- Anmelden ---------- */
export async function anmeldenAktion(_: Meldung, fd: FormData): Promise<Meldung> {
  const name = sauber(fd.get("name"));
  const pw = String(fd.get("passwort") ?? "");
  const n = name && pw.length <= 100 ? await nutzerByName(name) : null;
  if (n && (await gesperrt(n.id))) {
    await warte(600);
    return { fehler: "Zu viele falsche Versuche. Warte ein paar Minuten und probier es dann nochmal." };
  }
  const ok = await pruefePasswort(pw, n?.passwort_hash ?? null);
  if (!n || !ok) {
    if (n) await fehlversuch(n.id);
    await warte(600);
    return { fehler: "Name oder Passwort stimmt nicht. Frag Niki, wenn du dein Passwort vergessen hast." };
  }
  await versucheZuruecksetzen(n.id);
  await anmelden(n);
  redirect(n.rolle === "admin" ? "/niki" : "/lernen");
}

export async function abmeldenAktion() {
  await abmelden();
  redirect("/anmelden");
}

/** Allererste Einrichtung: legt Nikis Konto an, nur solange es noch keinen Admin gibt. */
export async function einrichtenAktion(_: Meldung, fd: FormData): Promise<Meldung> {
  if (await adminExistiert()) return { fehler: "Ist schon eingerichtet. Bitte normal anmelden." };
  const code = String(fd.get("code") ?? "");
  if (!process.env.SETUP_CODE || !gleich(code, process.env.SETUP_CODE)) {
    await warte(600);
    return { fehler: "Der Einrichtungs-Code stimmt nicht." };
  }
  const name = sauber(fd.get("name"));
  const pw = String(fd.get("passwort") ?? "");
  if (!name) return { fehler: "Bitte einen Namen eingeben." };
  const p = passwortOk(pw);
  if (p) return { fehler: p };
  const n = await nutzerAnlegen({ name, rolle: "admin", passwort_hash: await hashPasswort(pw) });
  await anmelden(n);
  redirect("/niki");
}

/** Schüler öffnet Einladungslink und legt sein Passwort fest. */
export async function einladungAktion(_: Meldung, fd: FormData): Promise<Meldung> {
  const token = String(fd.get("token") ?? "").slice(0, 64);
  const pw = String(fd.get("passwort") ?? "");
  const pw2 = String(fd.get("passwort2") ?? "");
  const n = token ? await nutzerByEinladung(token) : null;
  if (!n) return { fehler: "Dieser Link gilt nicht mehr. Frag Niki nach einem neuen." };
  const p = passwortOk(pw);
  if (p) return { fehler: p };
  if (pw !== pw2) return { fehler: "Die beiden Passwörter sind nicht gleich." };
  const neu = await nutzerZugang(n.id, { passwort_hash: await hashPasswort(pw), einladung: null });
  await anmelden(neu);
  redirect(n.rolle === "admin" ? "/niki" : "/lernen");
}

/* ---------- Niki: Schüler verwalten ---------- */
export async function schuelerAnlegen(_: Meldung, fd: FormData): Promise<Meldung> {
  await brauchtAdmin();
  const name = sauber(fd.get("name"));
  const klasse = sauber(fd.get("klasse")) || null;
  if (!name) return { fehler: "Bitte einen Vornamen eingeben." };
  if (await nutzerByName(name)) return { fehler: `„${name}“ gibt es schon. Häng zum Beispiel den Anfangsbuchstaben vom Nachnamen an.` };
  const n = await nutzerAnlegen({ name, klasse, rolle: "schueler", einladung: neuesToken() });
  await setzeFuer(n.id);
  revalidatePath("/niki", "layout");
  redirect(`/niki/schueler/${n.id}`);
}

export async function passwortZuruecksetzen(id: string) {
  await brauchtAdmin();
  if (!istUuid(id)) return;
  const n = await nutzerById(id);
  if (!n || n.rolle !== "schueler") return;
  await nutzerZugang(id, { passwort_hash: null, einladung: neuesToken() });
  revalidatePath(`/niki/schueler/${id}`);
}

export async function schuelerLoeschen(id: string) {
  await brauchtAdmin();
  if (!istUuid(id)) return;
  await schuelerEntfernen(id);
  revalidatePath("/niki", "layout");
  redirect("/niki/schueler");
}

export async function fuerWaehlen(id: string) {
  await brauchtAdmin();
  const s = istUuid(id) ? await nutzerById(id) : null;
  if (!s || s.rolle !== "schueler") return;
  await setzeFuer(id);
  revalidatePath("/", "layout");
}

export async function notizSpeichern(id: string, text: string) {
  await brauchtAdmin();
  if (!istUuid(id) || typeof text !== "string") return;
  await setzeNotiz(id, text.slice(0, 5000));
}

/* ---------- Aufgaben ---------- */
/** Schüler setzt seinen eigenen Stand. Niki setzt den Stand des gewählten Schülers. */
export async function standSetzen(aufgabeId: string, status: Status, schuelerId?: string) {
  const n = await aktuellerNutzer();
  if (!n || !aufgabe(aufgabeId) || !STATUS.includes(status)) return;
  const ziel = n.rolle === "admin" ? schuelerId : n.id;
  if (!istUuid(ziel)) return;
  await setzeStand(ziel, aufgabeId, status);
  revalidatePath("/", "layout");
}

export async function schicken(schuelerId: string, ids: string[]) {
  await brauchtAdmin();
  if (!istUuid(schuelerId) || !Array.isArray(ids)) return;
  await pinne(schuelerId, [...new Set(ids)].filter((id) => typeof id === "string" && aufgabe(id)).slice(0, 200));
  revalidatePath("/", "layout");
}
export async function loesen(schuelerId: string, aufgabeId: string) {
  await brauchtAdmin();
  if (!istUuid(schuelerId) || typeof aufgabeId !== "string") return;
  await entpinne(schuelerId, aufgabeId);
  revalidatePath("/", "layout");
}

const hakenOk = (schuelerId: unknown, utId: unknown) => istUuid(schuelerId) && typeof utId === "string" && !!unterthemaById(utId);

export async function hakenSetzen(schuelerId: string, utId: string, punkt: number, an: boolean) {
  await brauchtAdmin();
  if (!hakenOk(schuelerId, utId) || !Number.isInteger(punkt) || punkt < 0 || punkt > 500) return;
  await setzeHaken(schuelerId, utId, punkt, an === true);
}
export async function hakenLoeschen(schuelerId: string, utId: string) {
  await brauchtAdmin();
  if (!hakenOk(schuelerId, utId)) return;
  await loescheHaken(schuelerId, utId);
  revalidatePath("/", "layout");
}

/* ---------- Stunden freischalten ---------- */
export async function freigabeSetzen(schuelerId: string, stundeId: string, stufe: number) {
  await brauchtAdmin();
  if (!istUuid(schuelerId) || !stunde(stundeId) || ![0, 1, 2].includes(stufe)) return;
  await setzeFreigabe(schuelerId, stundeId, stufe as 0 | 1 | 2);
  revalidatePath("/", "layout");
}
