import Link from "next/link";
import { redirect } from "next/navigation";
import { brauchtNutzer } from "@/lib/auth";
import { freigabenVon, pinsVon, standVon } from "@/lib/db";
import { stundenVon } from "@/content/stunden";
import { themenFuer, aufgabe } from "@/content";
import { karte } from "@/lib/karten";
import { AufgabenListe } from "@/components/AufgabenListe";
import { UnterthemaListe } from "@/components/UnterthemaListe";

export default async function Lernen() {
  const ich = await brauchtNutzer();
  if (ich.rolle === "admin") redirect("/niki");
  const [stand, pins, fg] = await Promise.all([standVon(ich.id), pinsVon(ich.id), freigabenVon(ich.id)]);
  const stunden = stundenVon(ich.name).filter((s) => fg[s.id]).reverse();
  const karten = pins.map((id) => aufgabe(id)).filter((a) => !!a).map((a) => karte(a!, false));
  const offen = pins.filter((id) => (stand[id] ?? "offen") !== "sitzt").length;

  return (
    <>
      <div>
        <h1>Hallo {ich.name}</h1>
        <p className="sub">Rechne auf Papier oder mit GeoGebra und hake danach ab, wie es gelaufen ist.</p>
      </div>
      <div className="card">
        <div className="row between">
          <h2>Von Niki für dich</h2>
          <span className="note">{karten.length ? `${offen} offen` : ""}</span>
        </div>
        {!karten.length && <p className="sub">Gerade nichts. Niki schickt dir hier Aufgaben, wenn ihr was ausmacht.</p>}
      </div>
      {stunden.length > 0 && (
        <div className="card">
          <h2>Unsere Stunden</h2>
          <div className="list" style={{ marginTop: 6 }}>
            {stunden.map((st) => (
              <Link className="item" key={st.id} href={`/stunde/${st.id}`}>
                <span className="grow"><span><span className="t">Stunde {st.nr}</span><span className="d">{st.datum ? ` · ${st.datum}` : ""} · {st.titel}</span></span></span>
                {fg[st.id].loesungen && <span className="pill p-gemacht">mit Lösungen</span>}
                <span className="note">›</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      {karten.length > 0 && <AufgabenListe gruppen={[{ titel: "Angepinnt", karten }]} stand={stand} istNiki={false} />}
      {themenFuer(ich.klasse).map((t) => (
        <div className="card" key={t.id}>
          <div className="row between">
            <h2>{t.symbol} {t.name}</h2>
            <Link href={`/bibliothek/${t.id}`}>Alle Aufgaben ›</Link>
          </div>
          <UnterthemaListe thema={t} stand={stand} nurBereit />
        </div>
      ))}
    </>
  );
}
