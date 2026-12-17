import Link from "next/link";
import { notFound } from "next/navigation";
import { brauchtNutzer } from "@/lib/auth";
import { freigabenVon, nutzerByName } from "@/lib/db";
import { stunde } from "@/content/stunden";
import { FreigabeWahl, StundenAnzeige } from "@/components/Stunde";
import { Drehkoerper } from "@/components/Drehkoerper";

export default async function StundeSeite({ params }: { params: Promise<{ id: string }> }) {
  const ich = await brauchtNutzer();
  const { id } = await params;
  const s = stunde(id);
  if (!s) notFound();
  const istNiki = ich.rolle === "admin";

  let loesungen = s.loesungen;
  const schuelerListe: { id: string; name: string; stufe: number }[] = [];
  if (istNiki) {
    for (const name of s.schueler) {
      const n = await nutzerByName(name);
      if (!n || n.rolle !== "schueler") continue;
      const f = (await freigabenVon(n.id))[s.id];
      schuelerListe.push({ id: n.id, name: n.name, stufe: f ? (f.loesungen ? 2 : 1) : 0 });
    }
  } else {
    const f = (await freigabenVon(ich.id))[s.id];
    if (!s.schueler.includes(ich.name.trim().toLowerCase()) || !f) notFound();
    if (!f.loesungen) loesungen = [];
  }

  const schueler = schuelerListe.length === 1 ? schuelerListe[0] : null;

  return (
    <>
      <Link className="back" href={istNiki ? (schueler ? `/niki/schueler/${schueler.id}` : "/niki/schueler") : "/lernen"}>‹ {istNiki ? (schueler?.name ?? "Schüler") : "Für dich"}</Link>
      <div>
        <h1>Stunde {s.nr}{s.datum ? ` · ${s.datum}` : ""}</h1>
        <p className="sub">{s.titel}</p>
      </div>
      {istNiki && schuelerListe.length > 0 && (
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <h2>Für {schuelerListe.map((x) => x.name).join(" und ")} freischalten</h2>
          {schuelerListe.map((x) => (
            <div key={x.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {schuelerListe.length > 1 && <span className="note">{x.name}</span>}
              <FreigabeWahl schuelerId={x.id} stundeId={s.id} stufe={x.stufe} />
            </div>
          ))}
          <p className="note">Gesperrt: nur du siehst die Stunde. Aufgaben: sieht die Blätter. Mit Lösungen: dazu auch die Lösungen.</p>
        </div>
      )}
      <StundenAnzeige seiten={s.seiten} loesungen={loesungen} start={(s.start?.seite ?? 1) - 1} hinweis={s.start?.hinweis} />
      <p className="note">Blättern: auf die rechte oder linke Hälfte des Blatts tippen oder mit den Pfeiltasten.{loesungen.length ? " Taste L wechselt zu den Lösungen." : ""}</p>
      {s.app === "drehkoerper" && <Drehkoerper />}
    </>
  );
}
