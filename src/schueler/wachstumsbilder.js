// Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089): Wachstumskurve im Koordinatensystem, nur zum Ablesen.
// b: { art: 'wachstum', x: { name, max, schritt? }, y: { name, max, schritt, fein? },
//   kurven: [{ b0, q, n? } (exponentiell: b0 · q^x) | { b0, d, n? } (linear: b0 + d · x)],
//   punkte?: [{ x, kurve?, frage?, lot? }] (Punkt auf der Kurve; mit lot führen gestrichelte Linien zu den Achsen),
//   linien?: [{ y, t? }] (waagrechte Hilfslinie, zum Beispiel beim halben Anfangswert) }
// Das Raster ist so fein, dass die Werte an den markierten Stellen abgelesen werden können: senkrecht eine Linie je Schritt der
// x-Achse, waagrecht eine Linie je `fein` (sonst je `schritt`). Die Kurve endet am oberen Rand.
import { s } from './dom.js';

const FARBEN = ['#2f4f7f', '#2e6b3e', '#b5651d'];
const ROT = '#a3302a';
const RASTER = '#d6e0ec';
const LINIE = '#5b4632';
const Z = (x) => Math.round(x * 100) / 100;
const zahl = (x) => { const t = String(Math.round(x * 1000) / 1000).replace('.', ','); return x >= 10000 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : t; };
const text = (x, y, inhalt, o = {}) => s('text', { x: Z(x), y: Z(y), 'text-anchor': o.anker ?? 'middle', 'font-size': o.groesse ?? 13, fill: o.farbe ?? LINIE, ...(o.fett ? { 'font-weight': 700 } : {}), class: 'trigtext' }, String(inhalt));
const pfeil = (x1, y1, x2, y2) => { const w = Math.atan2(y2 - y1, x2 - x1), k = 8;
  return [s('line', { x1: Z(x1), y1: Z(y1), x2: Z(x2), y2: Z(y2), stroke: LINIE, 'stroke-width': 1.6 }),
    s('path', { d: `M${Z(x2)} ${Z(y2)} L${Z(x2 - k * Math.cos(w - 0.4))} ${Z(y2 - k * Math.sin(w - 0.4))} L${Z(x2 - k * Math.cos(w + 0.4))} ${Z(y2 - k * Math.sin(w + 0.4))} Z`, fill: LINIE })]; };

// Wert der Kurve k an der Stelle x.
export const kurvenWert = (k, x) => (k.q != null ? k.b0 * k.q ** x : k.b0 + k.d * x);

export function wachstumsbild(b) {
  const breit = 400, hoch = 260, yZahlen = Math.max(...[0, b.y.max].map((v) => zahl(v).length));
  const links = 22 + yZahlen * 7.5, rechts = 40, oben = 40, unten = 50;
  const B = links + breit + rechts, H = oben + hoch + unten;
  const X = (x) => links + (x / b.x.max) * breit, Y = (y) => oben + hoch - (y / b.y.max) * hoch;
  const xs = b.x.schritt ?? 1, fein = b.y.fein ?? b.y.schritt;
  const teile = [];
  for (let x = 0; x <= b.x.max + 1e-9; x += xs) teile.push(s('line', { x1: Z(X(x)), y1: Y(0), x2: Z(X(x)), y2: Y(b.y.max), stroke: RASTER, 'stroke-width': 1 }));
  for (let i = 0; i * fein <= b.y.max + 1e-9; i++) { const y = i * fein, dick = Math.abs(y / b.y.schritt - Math.round(y / b.y.schritt)) < 1e-9;
    teile.push(s('line', { x1: X(0), y1: Z(Y(y)), x2: X(b.x.max), y2: Z(Y(y)), stroke: RASTER, 'stroke-width': dick ? 1.3 : 0.7 })); }
  teile.push(...pfeil(X(0), Y(0), X(b.x.max) + 24, Y(0)), ...pfeil(X(0), Y(0), X(0), Y(b.y.max) - 22));
  teile.push(text(X(0) - 6, Y(b.y.max) - 26, b.y.name, { anker: 'start', fett: true }), text(X(b.x.max) + 26, Y(0) + 40, b.x.name, { anker: 'end', fett: true }));
  for (let x = 0; x <= b.x.max + 1e-9; x += xs) teile.push(s('line', { x1: Z(X(x)), y1: Y(0) - 4, x2: Z(X(x)), y2: Y(0) + 4, stroke: LINIE, 'stroke-width': 1.4 }), text(X(x), Y(0) + 19, zahl(x)));
  for (let y = b.y.schritt; y <= b.y.max + 1e-9; y += b.y.schritt) teile.push(s('line', { x1: X(0) - 4, y1: Z(Y(y)), x2: X(0) + 4, y2: Z(Y(y)), stroke: LINIE, 'stroke-width': 1.4 }), text(X(0) - 8, Y(y) + 5, zahl(y), { anker: 'end' }));
  for (const l of b.linien ?? []) {
    teile.push(s('line', { x1: X(0), y1: Z(Y(l.y)), x2: X(b.x.max), y2: Z(Y(l.y)), stroke: ROT, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' }));
    if (l.t) teile.push(text(X(b.x.max) - 4, Y(l.y) - 6, l.t, { farbe: ROT, fett: true, anker: 'end' }));
  }
  (b.kurven ?? []).forEach((k, i) => {
    const farbe = FARBEN[i % FARBEN.length];
    let d = '', letzter = null;
    for (let j = 0; j <= 200; j++) { const x = (j / 200) * b.x.max, y = kurvenWert(k, x); if (y > b.y.max * 1.0001 || y < 0) { if (d) break; continue; } d += `${d ? 'L' : 'M'}${Z(X(x))} ${Z(Y(y))} `; letzter = [x, y]; }
    teile.push(s('path', { d: d.trim(), fill: 'none', stroke: farbe, 'stroke-width': 2.6, ...(k.q == null ? { 'stroke-dasharray': '9 4' } : {}) }));
    if (k.n && letzter) { const obenRaus = letzter[0] < b.x.max - 1e-6; teile.push(text(X(letzter[0]) + (obenRaus ? 0 : 14), Y(letzter[1]) + (obenRaus ? -8 : 5), k.n, { fett: true, farbe, groesse: 16 })); }
  });
  for (const p of b.punkte ?? []) {
    const k = b.kurven[p.kurve ?? 0], y = kurvenWert(k, p.x), farbe = p.frage ? ROT : FARBEN[(p.kurve ?? 0) % FARBEN.length];
    if (p.lot) teile.push(s('line', { x1: Z(X(p.x)), y1: Y(0), x2: Z(X(p.x)), y2: Z(Y(y)), stroke: farbe, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }), s('line', { x1: X(0), y1: Z(Y(y)), x2: Z(X(p.x)), y2: Z(Y(y)), stroke: farbe, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }));
    teile.push(s('circle', { cx: Z(X(p.x)), cy: Z(Y(y)), r: 4.5, fill: farbe }));
  }
  const lesen = [
    ...(b.kurven ?? []).map((k) => `${k.n ? `Graph ${k.n}` : 'Graph'}: ${k.q != null ? (k.q > 1 ? 'steigt immer schneller' : 'fällt immer langsamer') : (k.d >= 0 ? 'steigt gleichmäßig' : 'fällt gleichmäßig')}, beginnt bei ${zahl(k.b0)}`),
    ...(b.punkte ?? []).filter((p) => !p.frage).map((p) => `Punkt bei ${zahl(p.x)} mit dem Wert ${zahl(Math.round(kurvenWert(b.kurven[p.kurve ?? 0], p.x) * 100) / 100)}`),
    ...(b.punkte ?? []).filter((p) => p.frage).map((p) => `gesuchter Wert bei ${zahl(p.x)}`),
    ...(b.linien ?? []).map((l) => `waagrechte Linie bei ${zahl(l.y)}`),
  ];
  return s('svg', { class: 'aufgabenbild trigbild wachstumsbild', viewBox: `0 0 ${Math.ceil(B)} ${H}`, width: Math.ceil(B), height: H, role: 'img', 'aria-label': `Koordinatensystem, nach rechts ${b.x.name}, nach oben ${b.y.name}. ${lesen.join('. ')}` }, ...teile);
}

export const WACHSTUMSBILDER = { wachstum: wachstumsbild };
