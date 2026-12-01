import "server-only";
import { cache } from "react";
import postgres from "postgres";

// Direkte Postgres-Verbindung (Supabase-Pooler) mit eigener Datenbank-Rolle,
// die nur die nh_-Tabellen sehen darf. So bleibt die App von anderen Daten im Projekt getrennt.
let sql: postgres.Sql | null = null;

export function db(): postgres.Sql {
  if (sql) return sql;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL fehlt");
  sql = postgres(url, { prepare: false, max: 3, idle_timeout: 20, ssl: url.includes("localhost") ? false : "require" });
  return sql;
}

export type Rolle = "admin" | "schueler";
export type Nutzer = {
  id: string;
  name: string;
  rolle: Rolle;
  klasse: string | null;
  passwort_hash: string | null;
  einladung: string | null;
  sitzung_version: number;
  erstellt: string;
};
export type Status = "offen" | "gemacht" | "sitzt" | "nochmal";
export const STATUS: Status[] = ["offen", "gemacht", "sitzt", "nochmal"];

const N = "id, name, rolle, klasse, passwort_hash, einladung, sitzung_version, erstellt";

async function eins(q: Promise<postgres.RowList<postgres.Row[]>>): Promise<Nutzer | null> {
  const r = await q;
  return (r[0] as Nutzer | undefined) ?? null;
}

/* ---------- Nutzer ---------- */
export const istUuid = (id: unknown): id is string => typeof id === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

/** Pro Anfrage nur einmal aus der Datenbank (Layout, Seite und Aktionen fragen oft denselben Nutzer ab). */
export const nutzerById = cache((id: string) =>
  istUuid(id) ? eins(db()`select ${db().unsafe(N)} from nh_nutzer where id = ${id}`) : Promise.resolve(null));
export const nutzerByName = (name: string) => eins(db()`select ${db().unsafe(N)} from nh_nutzer where name_klein = ${name.trim().toLowerCase()}`);
export const nutzerByEinladung = (token: string) => eins(db()`select ${db().unsafe(N)} from nh_nutzer where einladung = ${token}`);

export async function adminExistiert(): Promise<boolean> {
  const r = await db()`select 1 from nh_nutzer where rolle = 'admin' limit 1`;
  return r.length > 0;
}
export const schuelerListe = cache(async (): Promise<Nutzer[]> =>
  (await db()`select ${db().unsafe(N)} from nh_nutzer where rolle = 'schueler' order by name`) as unknown as Nutzer[]);

/* ---------- Anmelde-Sperre (nach vielen Fehlversuchen) ---------- */
export const MAX_VERSUCHE = 5;
export const SPERRE_MIN = 15;
/** Ist der Name gerade gesperrt? */
export async function gesperrt(id: string): Promise<boolean> {
  const r = await db()`select gesperrt_bis > now() as g from nh_nutzer where id = ${id}`;
  return !!r[0]?.g;
}
/** Fehlversuch zählen; nach MAX_VERSUCHE wird der Name SPERRE_MIN Minuten gesperrt. */
export async function fehlversuch(id: string) {
  await db()`
    update nh_nutzer set
      fehlversuche = case when fehlversuche + 1 >= ${MAX_VERSUCHE} then 0 else fehlversuche + 1 end,
      gesperrt_bis = case when fehlversuche + 1 >= ${MAX_VERSUCHE} then now() + make_interval(mins => ${SPERRE_MIN}) else gesperrt_bis end
    where id = ${id}`;
}
export async function versucheZuruecksetzen(id: string) {
  await db()`update nh_nutzer set fehlversuche = 0, gesperrt_bis = null where id = ${id} and (fehlversuche > 0 or gesperrt_bis is not null)`;
}
export async function nutzerAnlegen(d: { name: string; rolle: Rolle; klasse?: string | null; passwort_hash?: string | null; einladung?: string | null }): Promise<Nutzer> {
  const r = await db()`
    insert into nh_nutzer (name, rolle, klasse, passwort_hash, einladung)
    values (${d.name}, ${d.rolle}, ${d.klasse ?? null}, ${d.passwort_hash ?? null}, ${d.einladung ?? null})
    returning ${db().unsafe(N)}`;
  return r[0] as unknown as Nutzer;
}
export async function nutzerZugang(id: string, d: { passwort_hash: string | null; einladung: string | null }): Promise<Nutzer> {
  const r = await db()`
    update nh_nutzer set passwort_hash = ${d.passwort_hash}, einladung = ${d.einladung}, sitzung_version = sitzung_version + 1
    where id = ${id} returning ${db().unsafe(N)}`;
  return r[0] as unknown as Nutzer;
}
export async function schuelerEntfernen(id: string) {
  await db()`delete from nh_nutzer where id = ${id} and rolle = 'schueler'`;
}

/* ---------- Stand ---------- */
export const standVon = cache(async (nutzerId: string): Promise<Record<string, Status>> => {
  const rows = await db()`select aufgabe_id, status from nh_stand where nutzer_id = ${nutzerId}`;
  return Object.fromEntries(rows.map((r) => [r.aufgabe_id as string, r.status as Status]));
});
export async function setzeStand(nutzerId: string, aufgabeId: string, status: Status) {
  await db()`
    insert into nh_stand (nutzer_id, aufgabe_id, status) values (${nutzerId}, ${aufgabeId}, ${status})
    on conflict (nutzer_id, aufgabe_id) do update set status = excluded.status, geaendert = now()`;
}

/* ---------- Pins ---------- */
export async function pinsVon(nutzerId: string): Promise<string[]> {
  const rows = await db()`select aufgabe_id from nh_pins where nutzer_id = ${nutzerId} order by erstellt, aufgabe_id`;
  return rows.map((r) => r.aufgabe_id as string);
}
export async function pinne(nutzerId: string, ids: string[]) {
  if (!ids.length) return;
  // eine Abfrage statt einer pro Aufgabe; Reihenfolge bleibt über erstellt erhalten
  await db()`
    insert into nh_pins (nutzer_id, aufgabe_id, erstellt)
    select ${nutzerId}, a.id, now() + (a.nr * interval '1 millisecond')
    from unnest(${ids}::text[]) with ordinality as a(id, nr)
    on conflict do nothing`;
}
export async function entpinne(nutzerId: string, aufgabeId: string) {
  await db()`delete from nh_pins where nutzer_id = ${nutzerId} and aufgabe_id = ${aufgabeId}`;
}

/* ---------- Notizen ---------- */
export async function notizVon(nutzerId: string): Promise<string> {
  const r = await db()`select text from nh_notizen where nutzer_id = ${nutzerId}`;
  return (r[0]?.text as string) ?? "";
}
export async function setzeNotiz(nutzerId: string, text: string) {
  await db()`
    insert into nh_notizen (nutzer_id, text) values (${nutzerId}, ${text})
    on conflict (nutzer_id) do update set text = excluded.text, geaendert = now()`;
}

/* ---------- Leitfaden-Häkchen ---------- */
export async function hakenVon(nutzerId: string, utId: string): Promise<number[]> {
  const rows = await db()`select punkt from nh_leitfaden_haken where nutzer_id = ${nutzerId} and unterthema_id = ${utId}`;
  return rows.map((r) => r.punkt as number);
}
export async function setzeHaken(nutzerId: string, utId: string, punkt: number, an: boolean) {
  if (an) await db()`insert into nh_leitfaden_haken (nutzer_id, unterthema_id, punkt) values (${nutzerId}, ${utId}, ${punkt}) on conflict do nothing`;
  else await db()`delete from nh_leitfaden_haken where nutzer_id = ${nutzerId} and unterthema_id = ${utId} and punkt = ${punkt}`;
}
export async function loescheHaken(nutzerId: string, utId: string) {
  await db()`delete from nh_leitfaden_haken where nutzer_id = ${nutzerId} and unterthema_id = ${utId}`;
}

/* ---------- Stunden-Freigaben ---------- */
export type Freigabe = { stunde_id: string; loesungen: boolean };
export const freigabenVon = cache(async (nutzerId: string): Promise<Record<string, Freigabe>> => {
  const rows = (await db()`select stunde_id, loesungen from nh_freigaben where nutzer_id = ${nutzerId}`) as unknown as Freigabe[];
  return Object.fromEntries(rows.map((r) => [r.stunde_id, r]));
});
/** stufe: 0 = gesperrt, 1 = Aufgaben, 2 = Aufgaben + Lösungen */
export async function setzeFreigabe(nutzerId: string, stundeId: string, stufe: 0 | 1 | 2) {
  if (stufe === 0) await db()`delete from nh_freigaben where nutzer_id = ${nutzerId} and stunde_id = ${stundeId}`;
  else await db()`
    insert into nh_freigaben (nutzer_id, stunde_id, loesungen) values (${nutzerId}, ${stundeId}, ${stufe === 2})
    on conflict (nutzer_id, stunde_id) do update set loesungen = excluded.loesungen`;
}
