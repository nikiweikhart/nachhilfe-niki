import Link from "next/link";
import { notFound } from "next/navigation";
import { brauchtNutzer } from "@/lib/auth";
import { freigabenVon, nutzerByName } from "@/lib/db";
import { stunde } from "@/content/stunden";
import { FreigabeWahl, StundenAnzeige } from "@/components/Stunde";

export default async function StundeSeite({ params }: { params: Promise<{ id: string }> }) {
  const ich = await brauchtNutzer();
  const { id } = await params;
  const s = stunde(id);
  if (!s) notFound();
  const istNiki = ich.rolle === "admin";

  let loesungen = s.loesungen;
  let schueler: { id: string; name: string; stufe: number } | null = null;
  if (istNiki) {
    const n = await nutzerByName(s.schueler);
    if (n && n.rolle === "schueler") {
      const f = (await freigabenVon(n.id))[s.id];
      schueler = { id: n.id, name: n.name, stufe: f ? (f.loesungen ? 2 : 1) : 0 };
    }
  } else {
    const f = (await freigabenVon(ich.id))[s.id];
    if (s.schueler !== ich.name.trim().toLowerCase() || !f) notFound();
    if (!f.loesungen) loesungen = [];
  }

  return (
    <>
      <Link className="back" href={istNiki ? (schueler ? `/niki/schueler/${schueler.id}` : "/niki/schueler") : "/lernen"}>‹ {istNiki ? (schueler?.name ?? "Schüler") : "Für dich"}</Link>
      <div>
        <h1>Stunde {s.nr}{s.datum ? ` · ${s.datum}` : ""}</h1>
        <p className="sub">{s.titel}</p>
      </div>
      {istNiki && schueler && (
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <h2>Für {schueler.name} freischalten</h2>
          <FreigabeWahl schuelerId={schueler.id} stundeId={s.id} stufe={schueler.stufe} />
          <p className="note">Gesperrt: nur du siehst die Stunde. Aufgaben: {schueler.name} sieht die Blätter. Mit Lösungen: dazu auch die Lösungen.</p>
        </div>
      )}
      <StundenAnzeige seiten={s.seiten} loesungen={loesungen} start={(s.start?.seite ?? 1) - 1} hinweis={s.start?.hinweis} />
      <p className="note">Blättern: auf die rechte oder linke Hälfte des Blatts tippen oder mit den Pfeiltasten.{loesungen.length ? " Taste L wechselt zu den Lösungen." : ""}</p>
    </>
  );
}
