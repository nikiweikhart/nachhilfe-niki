import "server-only";
import { brauchtNutzer, fuerId } from "./auth";
import { nutzerById, schuelerListe, type Nutzer } from "./db";

/** Wer angemeldet ist und um welchen Schüler es gerade geht (bei Niki: Auswahl oben, bei Schülern: sie selbst). */
export async function kontext(): Promise<{ ich: Nutzer; istNiki: boolean; schueler: Nutzer | null }> {
  const ich = await brauchtNutzer();
  if (ich.rolle !== "admin") return { ich, istNiki: false, schueler: ich };
  return { ich, istNiki: true, schueler: await gewaehlterSchueler() };
}

/** Der oben gewählte Schüler. Ist keiner gewählt, gilt automatisch der erste (bei nur einem Schüler muss Niki nie wählen). */
export async function gewaehlterSchueler(): Promise<Nutzer | null> {
  const id = await fuerId();
  const s = id ? await nutzerById(id) : null;
  if (s && s.rolle === "schueler") return s;
  return (await schuelerListe())[0] ?? null;
}
