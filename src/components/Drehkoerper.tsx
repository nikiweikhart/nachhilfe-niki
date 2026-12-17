"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Drehkörper zum Anschauen: Fläche unter dem Graphen um die x- oder y-Achse drehen,
// als Körper oder als Scheiben (Münzen), Volumen live dazu. Nur Zeichnen, keine Daten.

type Fn = (x: number) => number;
type Vorlage = {
  id: string; name: string; achse: "x" | "y";
  f: Fn; g?: Fn; a: number; b: number;
  einheit?: string; // z. B. "cm" → Volumen in cm³
  // Formel-Teile für die Anzeige (u = obere Grenze in x)
  integrand: string; // was unter dem Integral steht (x-Achse: f(x)², y-Achse: x² durch y)
  gg: (a: string, u: string) => string; // GeoGebra-Eingabe
  text: string;
};

const r1 = (z: number) => Math.round(z * 100) / 100;
const zahl = (z: number, st = 2) => z.toLocaleString("de-AT", { maximumFractionDigits: st, minimumFractionDigits: 0 });

const VORLAGEN: Vorlage[] = [
  { id: "zylinder", name: "Zylinder", achse: "x", f: () => 3, a: 0, b: 4, integrand: "3²", gg: (a, u) => `pi*Integral(3^2, ${a}, ${u})`, text: "f(x) = 3 ist waagrecht. Gedreht entsteht ein Zylinder mit r = 3." },
  { id: "kegel", name: "Kegel", achse: "x", f: (x) => x / 2, a: 0, b: 4, integrand: "(x/2)²", gg: (a, u) => `pi*Integral((x/2)^2, ${a}, ${u})`, text: "f(x) = x/2: Die Fläche ist ein Dreieck, gedreht ein liegender Kegel." },
  { id: "wurzel", name: "Wurzel", achse: "x", f: (x) => Math.sqrt(Math.max(x, 0)), a: 0, b: 4, integrand: "(√x)² = x", gg: (a, u) => `pi*Integral(sqrt(x)^2, ${a}, ${u})`, text: "f(x) = √x: eine Art Patrone. Das Quadrat hebt die Wurzel auf." },
  { id: "stumpf", name: "Kegelstumpf", achse: "x", f: (x) => 0.5 * x + 1, a: 0, b: 4, integrand: "(0.5x + 1)²", gg: (a, u) => `pi*Integral((0.5x+1)^2, ${a}, ${u})`, text: "f(x) = 0,5x + 1: Kegel mit abgeschnittener Spitze (wie ein Kübel)." },
  { id: "kugel", name: "Kugel", achse: "x", f: (x) => Math.sqrt(Math.max(9 - x * x, 0)), a: -3, b: 3, integrand: "9 − x²", gg: (a, u) => `pi*Integral(9 - x^2, ${a}, ${u})`, text: "f(x) = √(9 − x²) ist ein Halbkreis. Gedreht: Kugel mit r = 3." },
  { id: "ring", name: "Mit Loch (2 Kurven)", achse: "x", f: (x) => Math.sqrt(Math.max(x, 0)), g: (x) => x / 2, a: 0, b: 4, integrand: "(√x)² − (x/2)²", gg: (a, u) => `pi*Integral(sqrt(x)^2 - (x/2)^2, ${a}, ${u})`, text: "Fläche zwischen √x (außen) und x/2 (innen). Der Körper hat innen ein Loch: großer Körper minus Loch." },
  { id: "schuessel", name: "Schüssel (y-Achse)", achse: "y", f: (x) => x * x, a: 0, b: 2, integrand: "y", gg: (a, u) => `pi*Integral(x, ${a}, ${u})`, text: "f(x) = x² dreht sich um die y-Achse. Radius = x, also x² = y. Grenzen sind y-Werte!" },
  { id: "glas", name: "Trinkglas", achse: "x", f: (x) => 3 + 0.02 * x * x, a: 0, b: 12, einheit: "cm", integrand: "(3 + 0.02x²)²", gg: (a, u) => `pi*Integral((3+0.02x^2)^2, ${a}, ${u})`, text: "Glas liegt auf der Seite: x = Höhe vom Boden (cm), r(x) = 3 + 0,02x² = Innenradius. Mit „Füllen bis“ siehst du, wie viel bei welcher Höhe drin ist." },
  { id: "sekt", name: "Sektglas (Kegel)", achse: "x", f: (x) => x / 4, a: 0, b: 12, einheit: "cm", integrand: "(x/4)²", gg: (a, u) => `pi*Integral((x/4)^2, ${a}, ${u})`, text: "Spitzes Glas, 12 cm hoch, oben Radius 3 cm. Halb hoch gefüllt ist nur 1/8 drin!" },
  { id: "eis", name: "Eistüte", achse: "x", f: (x) => (x <= 9 ? x / 3 : Math.sqrt(Math.max(9 - (x - 9) ** 2, 0))), a: 0, b: 12, einheit: "cm", integrand: "p(x)²", gg: (a, u) => `p(x) = Wenn(x <= 9, x/3, sqrt(9 - (x-9)^2))\npi*Integral(p(x)^2, ${a}, ${u})`, text: "Zwei Stücke: Tüte (Kegel, 0–9 cm) und Eiskugel oben (Halbkugel, 9–12 cm). Jedes Stück eigenes Integral, dann addieren." },
  { id: "fass", name: "Fass", achse: "x", f: (x) => 30 - (x * x) / 150, a: -40, b: 40, einheit: "cm", integrand: "(30 − x²/150)²", gg: (a, u) => `pi*Integral((30 - x^2/150)^2, ${a}, ${u})`, text: "Liegendes Fass, 80 cm lang, Mitte bei x = 0. In der Mitte Radius 30 cm, am Rand weniger." },
  { id: "salat", name: "Salatschüssel (y-Achse)", achse: "y", f: (x) => (x * x) / 10, a: 0, b: 10, einheit: "cm", integrand: "10y", gg: (a, u) => `pi*Integral(10x, ${a}, ${u})`, text: "Querschnitt y = x²/10 (cm), Schüssel 10 cm hoch. Umformen: x² = 10y." },
];

type Poly = { pts: [number, number][]; z: number; fill: string; stroke?: string };

export function Drehkoerper() {
  const [vid, setVid] = useState("kegel");
  const v = VORLAGEN.find((x) => x.id === vid)!;
  const [winkel, setWinkel] = useState(360);
  const [scheiben, setScheiben] = useState(0);
  const [bis, setBis] = useState(1); // Anteil von [a; b]
  const [blick, setBlick] = useState({ yaw: -0.55, pitch: 0.35 });
  const cv = useRef<HTMLCanvasElement>(null);
  const zieh = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => { setBis(1); setScheiben(0); setWinkel(360); }, [vid]);

  const u = v.a + (v.b - v.a) * bis;

  // Volumen: x-Achse π∫(f² − g²) dx, y-Achse π∫ x² dy = π∫ x² f'(x) dx
  const volumen = useMemo(() => {
    const n = 600, h = (u - v.a) / n;
    let s = 0;
    for (let i = 0; i <= n; i++) {
      const x = v.a + i * h;
      let w: number;
      if (v.achse === "x") w = v.f(x) ** 2 - (v.g ? v.g(x) ** 2 : 0);
      else { const d = 1e-4; w = x * x * (v.f(x + d) - v.f(x - d)) / (2 * d); }
      s += w * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2);
    }
    return Math.PI * s * h / 3;
  }, [v, u]);

  const scheibenSumme = useMemo(() => {
    if (!scheiben) return 0;
    let s = 0;
    if (v.achse === "x") {
      const d = (u - v.a) / scheiben;
      for (let i = 0; i < scheiben; i++) { const m = v.a + (i + 0.5) * d; s += Math.PI * (v.f(m) ** 2 - (v.g ? v.g(m) ** 2 : 0)) * d; }
    } else {
      const y0 = v.f(v.a), y1 = v.f(u), d = (y1 - y0) / scheiben;
      for (let i = 0; i < scheiben; i++) { const r = umkehr(v, y0 + (i + 0.5) * d, u); s += Math.PI * r * r * d; }
    }
    return s;
  }, [v, u, scheiben]);

  useEffect(() => {
    const c = cv.current; if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    const ctx = c.getContext("2d")!; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    zeichne(ctx, W, H, v, u, winkel * Math.PI / 180, scheiben, blick);
  }, [v, u, winkel, scheiben, blick]);

  useEffect(() => {
    const neu = () => setBlick((b) => ({ ...b }));
    window.addEventListener("resize", neu);
    return () => window.removeEventListener("resize", neu);
  }, []);

  const unten = r1(v.achse === "x" ? v.a : v.f(v.a)), oben = r1(v.achse === "x" ? u : v.f(u));
  const e3 = v.einheit ? ` ${v.einheit}³` : "";
  const liter = v.einheit === "cm" ? ` ≈ ${zahl(volumen / 1000, 3)} Liter` : "";
  const sGG = v.gg(zahl(unten).replace(",", "."), zahl(oben).replace(",", "."));

  return (
    <div className="card dk">
      <h2>Drehkörper anschauen</h2>
      <div className="dk-wahl">
        {VORLAGEN.map((x) => (
          <button key={x.id} className={`chip ${x.id === vid ? "on" : ""}`} onClick={() => setVid(x.id)}>{x.name}</button>
        ))}
      </div>
      <p className="note">{v.text}</p>
      <canvas
        ref={cv} className="dk-bild" aria-label={`Drehkörper ${v.name}`}
        onPointerDown={(e) => { zieh.current = { x: e.clientX, y: e.clientY }; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => {
          if (!zieh.current) return;
          const dx = e.clientX - zieh.current.x, dy = e.clientY - zieh.current.y;
          zieh.current = { x: e.clientX, y: e.clientY };
          setBlick((b) => ({ yaw: b.yaw + dx * 0.01, pitch: Math.max(-1.4, Math.min(1.4, b.pitch + dy * 0.01)) }));
        }}
        onPointerUp={() => { zieh.current = null; }}
      />
      <p className="note" style={{ textAlign: "center", marginTop: -4 }}>Mit dem Finger oder der Maus ziehen, um den Körper zu drehen.</p>
      <div className="dk-regler">
        <label>Drehen <b>{winkel}°</b><input type="range" min={0} max={360} step={5} value={winkel} onChange={(e) => setWinkel(+e.target.value)} /></label>
        <label>Scheiben <b>{scheiben || "aus"}</b><input type="range" min={0} max={40} step={1} value={scheiben} onChange={(e) => setScheiben(+e.target.value)} /></label>
        <label>{v.einheit ? "Füllen bis" : "Obere Grenze"} <b>{v.achse === "x" ? `x = ${zahl(r1(u))}` : `y = ${zahl(r1(v.f(u)))}`}</b><input type="range" min={0.05} max={1} step={0.01} value={bis} onChange={(e) => setBis(+e.target.value)} /></label>
      </div>
      <div className="dk-formel">
        <div>V = π · ∫<sub>{zahl(unten)}</sub><sup>{zahl(oben)}</sup> {v.integrand} d{v.achse === "x" ? "x" : "y"} ≈ <b>{zahl(volumen)}{e3}</b>{liter}</div>
        {scheiben > 0 && <div className="note">{scheiben} Scheiben zusammen: {zahl(scheibenSumme)}{e3} – je mehr Scheiben, desto näher am Integral.</div>}
        <div className="note">GeoGebra: <code style={{ whiteSpace: "pre-wrap" }}>{sGG}</code></div>
      </div>
    </div>
  );
}

// x zu einer Höhe y (f steigend auf [a; u])
function umkehr(v: Vorlage, y: number, u: number) {
  let lo = v.a, hi = u;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (v.f(m) < y) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

function zeichne(ctx: CanvasRenderingContext2D, W: number, H: number, v: Vorlage, u: number, ang: number, nS: number, blick: { yaw: number; pitch: number }) {
  const dunkel = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const fg = dunkel ? "#f2f2f5" : "#1d1d1f", mut = dunkel ? "#5a5a62" : "#b8b8c0";
  ctx.clearRect(0, 0, W, H);

  // Punkt der Kurve (s = Stelle x, r = Radius/Abstand) bei Drehwinkel t → Welt (X, Y, Z)
  const P = (x: number, fx: number, t: number): [number, number, number] =>
    v.achse === "x" ? [x, fx * Math.cos(t), fx * Math.sin(t)] : [x * Math.cos(t), fx, x * Math.sin(t)];

  // Ausdehnung für Mittelpunkt und Maßstab
  let R = 0, y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i <= 100; i++) { const x = v.a + (v.b - v.a) * i / 100, y = v.f(x); R = Math.max(R, Math.abs(y), Math.abs(x)); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const mx = v.achse === "x" ? (v.a + v.b) / 2 : 0, my = v.achse === "x" ? 0 : (y0 + y1) / 2;
  const ext = v.achse === "x" ? Math.max(v.b - v.a, 2 * Math.max(Math.abs(y0), Math.abs(y1))) : Math.max(2 * Math.max(Math.abs(v.a), Math.abs(v.b)), y1 - y0);
  const s = Math.min(W, H) * 0.78 / ext;
  const cy = Math.cos(blick.yaw), sy = Math.sin(blick.yaw), cp = Math.cos(blick.pitch), sp = Math.sin(blick.pitch);
  const proj = ([X, Y, Z]: [number, number, number]): [number, number, number] => {
    X -= mx; Y -= my;
    const x1 = X * cy + Z * sy, z1 = -X * sy + Z * cy;
    const y2 = Y * cp - z1 * sp, z2 = Y * sp + z1 * cp;
    const k = 1 / (1 - z2 / (ext * 4));
    return [W / 2 + x1 * s * k, H / 2 - y2 * s * k, z2];
  };

  const polys: Poly[] = [];
  const licht = (a: [number, number, number], b: [number, number, number], c: [number, number, number]) => {
    const u1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], u2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u1[1] * u2[2] - u1[2] * u2[1], u1[2] * u2[0] - u1[0] * u2[2], u1[0] * u2[1] - u1[1] * u2[0]];
    const l = Math.hypot(n[0], n[1], n[2]) || 1;
    return Math.abs((n[0] * -0.4 + n[1] * 0.6 + n[2] * 0.7) / l);
  };
  const quad = (pts3: [number, number, number][], farbe: [number, number], alpha: number, stroke?: string) => {
    const pr = pts3.map(proj);
    const hell = licht(pts3[0], pts3[1], pts3[2]);
    polys.push({ pts: pr.map((p) => [p[0], p[1]]), z: pr.reduce((t, p) => t + p[2], 0) / pr.length, fill: `hsla(${farbe[0]}, ${farbe[1]}%, ${35 + hell * 40}%, ${alpha})`, stroke });
  };

  const fl = (x: number, inner: boolean) => (inner ? v.g!(x) : v.f(x));
  if (nS === 0) {
    // Körper: Mantel aus Vierecken
    const nu = 48, nt = Math.max(1, Math.round(48 * ang / (2 * Math.PI)));
    for (const inner of v.g ? [false, true] : [false]) {
      for (let i = 0; i < nu; i++) {
        const xa = v.a + (u - v.a) * i / nu, xb = v.a + (u - v.a) * (i + 1) / nu;
        for (let j = 0; j < nt; j++) {
          const ta = ang * j / nt, tb = ang * (j + 1) / nt;
          quad([P(xa, fl(xa, inner), ta), P(xb, fl(xb, inner), ta), P(xb, fl(xb, inner), tb), P(xa, fl(xa, inner), tb)], inner ? [30, 70] : [212, 80], 0.82);
        }
      }
    }
  } else {
    // Scheiben (Münzen): Zylinder mit Radius in der Mitte des Streifens
    const nt = 28;
    for (let i = 0; i < nS; i++) {
      let lo: number, hi: number, r: number, ri = 0;
      if (v.achse === "x") { const d = (u - v.a) / nS; lo = v.a + i * d; hi = lo + d; const m = (lo + hi) / 2; r = v.f(m); ri = v.g ? v.g(m) : 0; }
      else { const ya = v.f(v.a), d = (v.f(u) - ya) / nS; lo = ya + i * d; hi = lo + d; r = umkehr(v, (lo + hi) / 2, u); }
      const Q = (h: number, rr: number, t: number): [number, number, number] => (v.achse === "x" ? [h, rr * Math.cos(t), rr * Math.sin(t)] : [rr * Math.cos(t), h, rr * Math.sin(t)]);
      const ntA = Math.max(1, Math.round(nt * ang / (2 * Math.PI)));
      for (let j = 0; j < ntA; j++) {
        const ta = ang * j / ntA, tb = ang * (j + 1) / ntA;
        quad([Q(lo, r, ta), Q(hi, r, ta), Q(hi, r, tb), Q(lo, r, tb)], [212, 80], 0.9, "rgba(0,0,0,0.08)");
        for (const h of [lo, hi]) quad([Q(h, ri, ta), Q(h, r, ta), Q(h, r, tb), Q(h, ri, tb)], [212, 70], 0.9, "rgba(0,0,0,0.08)");
      }
    }
  }

  // Achsen
  const linie = (a: [number, number, number], b: [number, number, number], farbe: string, w = 1, dash: number[] = []) => {
    const p = proj(a), q = proj(b); ctx.strokeStyle = farbe; ctx.lineWidth = w; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]);
  };
  const L = ext * 0.62;
  const ax: [number, number, number][][] = v.achse === "x"
    ? [[[Math.min(v.a, 0) - ext * 0.08, 0, 0], [v.b + ext * 0.12, 0, 0]], [[0, -L, 0], [0, L, 0]]]
    : [[[-L, 0, 0], [L, 0, 0]], [[0, Math.min(y0, 0) - ext * 0.05, 0], [0, y1 + ext * 0.12, 0]]];
  linie(ax[0][0], ax[0][1], mut, 1); linie(ax[1][0], ax[1][1], mut, 1);

  polys.sort((p, q) => p.z - q.z);
  for (const p of polys) {
    ctx.beginPath(); p.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    ctx.fillStyle = p.fill; ctx.fill();
    if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = 0.5; ctx.stroke(); }
  }

  // Drehachse kräftig + Beschriftung
  linie(ax[v.achse === "x" ? 0 : 1][0], ax[v.achse === "x" ? 0 : 1][1], fg, 1.6);
  ctx.fillStyle = fg; ctx.font = "13px -apple-system, system-ui, sans-serif";
  const ex = proj(ax[0][1]), ey = proj(ax[1][1]);
  ctx.fillText("x", ex[0] + 4, ex[1] + 4); ctx.fillText("y", ey[0] + 4, ey[1] - 2);

  // Die Fläche, die sich dreht (bei Winkel 0) und der Graph
  ctx.beginPath();
  const n = 80;
  for (let i = 0; i <= n; i++) { const x = v.a + (u - v.a) * i / n; const p = proj(P(x, v.f(x), 0)); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
  if (v.achse === "x") {
    for (let i = n; i >= 0; i--) { const x = v.a + (u - v.a) * i / n; const p = proj(P(x, v.g ? v.g(x) : 0, 0)); ctx.lineTo(p[0], p[1]); }
  } else {
    const p1 = proj([0, v.f(u), 0]), p0 = proj([0, v.f(v.a), 0]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p0[0], p0[1]);
  }
  ctx.closePath(); ctx.fillStyle = "rgba(230, 90, 40, 0.28)"; ctx.fill();
  const kurve = (fn: Fn, von: number, nach: number, farbe: string) => {
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { const x = von + (nach - von) * i / n; const p = proj(P(x, fn(x), 0)); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
    ctx.strokeStyle = farbe; ctx.lineWidth = 2.5; ctx.stroke();
  };
  kurve(v.f, v.a, v.b, "#e0561f");
  if (v.g) kurve(v.g, v.a, v.b, "#b07a00");
}
