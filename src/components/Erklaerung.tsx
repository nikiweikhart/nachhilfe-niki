import type { Erklaerung as E } from "@/content/types";
import { M } from "./M";

/** „So geht's“: Schritte und vorgerechnete Beispiele, ganz oben bei den Aufgaben. */
export function Erklaerung({ e }: { e: E }) {
  return (
    <div className="card erkl">
      <h2>So geht&apos;s</h2>
      <ol className="erkl-schritte">
        {e.schritte.map((s, i) => <li key={i}><M t={s} /></li>)}
      </ol>
      <h3>Vorgerechnet</h3>
      {e.beispiele.map((b, i) => (
        <details key={i} className="erkl-bsp" open={i === 0}>
          <summary>Beispiel {i + 1}: <M t={b.aufgabe} /></summary>
          <div className="erkl-weg">
            {b.weg.map((z, k) => (
              <div key={k} className="erkl-zeile">
                <M t={z.r} className="erkl-r" />
                {z.w && <M t={z.w} className="erkl-w" />}
              </div>
            ))}
          </div>
        </details>
      ))}
      <p className="note">Schau dir die Beispiele an, dann rechne unten die Aufgaben. Fang oben bei „Einstieg“ an.</p>
    </div>
  );
}
