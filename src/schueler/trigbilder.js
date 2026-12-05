// Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086): Einheitskreis und Graph der Sinusfunktion.
// - einheitskreis: { punkte: [{ n, winkel, zeige?, frage? }], kaestchen?: true (Raster in Zehnteln), lot?: true (Lote auf die Achsen),
//   bogen?: true (Winkelbogen ab der x-Achse, beschriftet mit `zeige`) }. Ein Punkt mit frage ist gesucht: rot, ohne Lote.
// - sinuskurve: { bis: 360, punkte: [{ x, n?, frage? }], gerade?: Zahl (waagrechte Linie bei diesem Wert) }.
// Raster und Achsen sind so fein, dass glatte Werte (0,5, 0,6, 0,8, Vielfache von 30°) abgelesen werden können.
import { s } from './dom.js';

const NACHT = '#2f4f7f';
const ROT = '#a3302a';
const RASTER = '#d6e0ec';
const LINIE = '#5b4632';
const rad = (g) => (g * Math.PI) / 180;
const Z = (x) => Math.round(x * 100) / 100;
const komma = (x) => String(Z(x)).replace('.', ',').replace(/^-/, '−');
const text = (x, y, inhalt, o = {}) => s('text', { x: Z(x), y: Z(y), 'text-anchor': o.anker ?? 'middle', 'font-size': o.groesse ?? 14, fill: o.farbe ?? LINIE, ...(o.fett ? { 'font-weight': 700 } : {}), ...(o.kursiv ? { 'font-style': 'italic' } : {}), class: o.klasse ?? 'trigtext' }, String(inhalt));
const rahmen = (b, h, titel, kinder, klasse) => s('svg', { class: `aufgabenbild trigbild ${klasse}`, viewBox: `0 0 ${b} ${h}`, width: b, height: h, role: 'img', 'aria-label': titel }, ...kinder);
const pfeil = (x1, y1, x2, y2) => { const w = Math.atan2(y2 - y1, x2 - x1), k = 8;
  return [s('line', { x1: Z(x1), y1: Z(y1), x2: Z(x2), y2: Z(y2), stroke: LINIE, 'stroke-width': 1.6 }),
    s('path', { d: `M${Z(x2)} ${Z(y2)} L${Z(x2 - k * Math.cos(w - 0.4))} ${Z(y2 - k * Math.sin(w - 0.4))} L${Z(x2 - k * Math.cos(w + 0.4))} ${Z(y2 - k * Math.sin(w + 0.4))} Z`, fill: LINIE })]; };

// ---------- Einheitskreis ----------
export function einheitskreis(b) {
  const R = 120, rand = 46, B = 2 * (R + rand), mx = B / 2, my = B / 2, X = (u) => mx + u * R, Y = (v) => my - v * R;
  const teile = [];
  if (b.kaestchen !== false) {
    for (let i = -10; i <= 10; i++) {
      const dick = i % 5 === 0;
      teile.push(s('line', { x1: X(i / 10), y1: Y(-1.05), x2: X(i / 10), y2: Y(1.05), stroke: RASTER, 'stroke-width': dick ? 1.3 : 0.8 }));
      teile.push(s('line', { x1: X(-1.05), y1: Y(i / 10), x2: X(1.05), y2: Y(i / 10), stroke: RASTER, 'stroke-width': dick ? 1.3 : 0.8 }));
    }
  }
  teile.push(...pfeil(X(-1.2), my, X(1.25), my), ...pfeil(mx, Y(-1.2), mx, Y(1.25)));
  teile.push(text(X(1.25) - 2, my + 20, 'x', { kursiv: true }), text(mx + 12, Y(1.25) + 6, 'y', { kursiv: true, anker: 'start' }));
  for (const v of [-1, -0.5, 0.5, 1]) {
    teile.push(s('line', { x1: X(v), y1: my - 4, x2: X(v), y2: my + 4, stroke: LINIE, 'stroke-width': 1.4 }), s('line', { x1: mx - 4, y1: Y(v), x2: mx + 4, y2: Y(v), stroke: LINIE, 'stroke-width': 1.4 }));
    teile.push(text(X(v) + (v === 1 ? 8 : v === -1 ? -8 : 0), my + 18, komma(v), { groesse: 13 }), text(mx - 8, Y(v) + 5, komma(v), { groesse: 13, anker: 'end' }));
  }
  teile.push(s('circle', { cx: mx, cy: my, r: R, fill: 'none', stroke: NACHT, 'stroke-width': 2.2 }));
  const punkte = b.punkte ?? [];
  punkte.forEach((p, i) => {
    const px = X(Math.cos(rad(p.winkel))), py = Y(Math.sin(rad(p.winkel))), farbe = p.frage ? ROT : NACHT;
    if (b.lot !== false && !p.frage) {
      teile.push(s('line', { x1: Z(px), y1: Z(py), x2: Z(px), y2: my, stroke: farbe, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));
      teile.push(s('line', { x1: Z(px), y1: Z(py), x2: mx, y2: Z(py), stroke: farbe, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));
    }
    teile.push(s('line', { x1: mx, y1: my, x2: Z(px), y2: Z(py), stroke: farbe, 'stroke-width': 2 }));
    if (b.bogen !== false && i === 0 && p.winkel > 0) {
      const r = 26, gross = p.winkel > 180 ? 1 : 0, ex = mx + r * Math.cos(rad(p.winkel)), ey = my - r * Math.sin(rad(p.winkel));
      teile.push(s('path', { d: `M${mx + r} ${my} A${r} ${r} 0 ${gross} 0 ${Z(ex)} ${Z(ey)}`, fill: 'none', stroke: ROT, 'stroke-width': 2 }));
      // Version 0.113 (ADR 0097, Audit 8–10 S011): Liegt die Mitte des Bogens nahe an einer Achse, steht die Winkelangabe in der Mitte eines
      // Viertels im Bogen. Sonst lag „215°“ auf der Achse und über der Achsenzahl „0,5“.
      if (p.zeige) { const mitte = p.winkel / 2, nahe = Math.abs(mitte - 90 * Math.round(mitte / 90)) < 20, viertel = [45, 135, 225, 315].filter((v) => v < p.winkel - 10);
        const wm = rad(nahe && viertel.length ? viertel.reduce((x, y) => (Math.abs(y - mitte) < Math.abs(x - mitte) ? y : x)) : mitte), rt = p.zeige.length > 2 ? 52 : 40; teile.push(text(mx + rt * Math.cos(wm), my - rt * Math.sin(wm) + 5, p.zeige, { farbe: ROT, fett: true, groesse: 15 })); }
    }
    teile.push(s('circle', { cx: Z(px), cy: Z(py), r: 4.5, fill: farbe }));
    // Version 0.113 (ADR 0097, Audit 8–10 S011): Auf der x-Achse rückt der Name schräg nach oben, weg von den Achsenzahlen „1“ und „−1“.
    const w = ((p.winkel % 360) + 360) % 360, nah = (g) => Math.abs(w - g) < 8 || Math.abs(w - g - 360) < 8;
    const richtung = rad(w + (nah(0) ? 30 : nah(180) ? -30 : 0));
    const nx = px + 16 * Math.cos(richtung), ny = py - 16 * Math.sin(richtung) + 5;
    teile.push(text(nx, ny, p.n, { fett: true, farbe, groesse: 16 }));
  });
  const lesen = punkte.map((p) => (p.frage ? `gesuchter Punkt ${p.n}` : `Punkt ${p.n}${p.zeige && p.zeige !== 'α' ? ` bei ${p.zeige}` : ''}`)).join(', ');
  return rahmen(B, B, `Einheitskreis mit Kästchen (ein Kästchen ist 0,1)${lesen ? `, ${lesen}` : ''}`, teile, 'einheitskreisbild');
}

// ---------- Sinuskurve ----------
export function sinuskurve(b) {
  const bis = b.bis ?? 360, k = 1.2, A = 100, links = 44, rechts = 34, oben = 34, unten = 34;
  const B = links + bis * k + rechts, H = oben + 2 * A + unten, X = (g) => links + g * k, Y = (v) => oben + A - v * A;
  const teile = [];
  for (let g = 0; g <= bis; g += 30) teile.push(s('line', { x1: X(g), y1: Y(1.08), x2: X(g), y2: Y(-1.08), stroke: RASTER, 'stroke-width': g % 90 === 0 ? 1.3 : 0.8 }));
  for (let i = -10; i <= 10; i++) teile.push(s('line', { x1: X(0), y1: Y(i / 10), x2: X(bis), y2: Y(i / 10), stroke: RASTER, 'stroke-width': i % 5 === 0 ? 1.3 : 0.6 }));
  teile.push(...pfeil(X(0) - 6, Y(0), X(bis) + 22, Y(0)), ...pfeil(X(0), Y(-1.12), X(0), Y(1.2)));
  teile.push(text(X(bis) + 18, Y(0) - 8, 'x', { kursiv: true }), text(X(0) + 10, Y(1.2) + 4, 'y', { kursiv: true, anker: 'start' }));
  // Winkel unter dem Raster, damit die Kurve keine Beschriftung kreuzt; auf der Achse kurze Striche.
  for (let g = 30; g <= bis; g += 30) teile.push(s('line', { x1: X(g), y1: Y(0) - 4, x2: X(g), y2: Y(0) + 4, stroke: LINIE, 'stroke-width': 1.4 }), text(X(g), Y(-1.08) + 17, `${g}°`, { groesse: g % 90 === 0 ? 13 : 11, fett: g % 90 === 0 }));
  for (const v of [-1, -0.5, 0.5, 1]) teile.push(text(X(0) - 6, Y(v) + 5, komma(v), { groesse: 13, anker: 'end' }));
  let d = '';
  for (let g = 0; g <= bis; g += 2) d += `${g ? 'L' : 'M'}${Z(X(g))} ${Z(Y(Math.sin(rad(g))))} `;
  teile.push(s('path', { d: d.trim(), fill: 'none', stroke: NACHT, 'stroke-width': 2.6 }));
  if (b.gerade != null) {
    teile.push(s('line', { x1: X(0), y1: Z(Y(b.gerade)), x2: X(bis), y2: Z(Y(b.gerade)), stroke: ROT, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' }));
    teile.push(text(X(bis) + 4, Y(b.gerade) + 5, komma(b.gerade), { farbe: ROT, fett: true, anker: 'start', groesse: 13 }));
  }
  for (const p of b.punkte ?? []) {
    const v = Math.sin(rad(p.x)), px = X(p.x), py = Y(v), farbe = p.frage ? ROT : NACHT;
    teile.push(s('line', { x1: Z(px), y1: Y(0), x2: Z(px), y2: Z(py), stroke: farbe, 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }));
    teile.push(s('circle', { cx: Z(px), cy: Z(py), r: 4.5, fill: farbe }));
    // Version 0.113 (ADR 0097, Audit 8–10 S011): Am Tiefpunkt steht der Name rechts über dem Punkt, nicht unten bei den Winkelzahlen.
    if (p.n) teile.push(v < -0.75 ? text(px + 9, py - 11, p.n, { fett: true, farbe, groesse: 15, anker: 'start' }) : text(px + (p.x >= bis - 10 ? -12 : 12), py + (v >= 0 ? -8 : 20), p.n, { fett: true, farbe, groesse: 15 }));
  }
  const lesen = [...(b.punkte ?? []).map((p) => `${p.n ? `Punkt ${p.n}` : 'Punkt'} bei ${p.x}°`), ...(b.gerade != null ? [`waagrechte Linie bei ${komma(b.gerade)}`] : [])];
  return rahmen(Math.ceil(B), H, `Graph der Sinusfunktion von 0° bis ${bis}°${lesen.length ? `, ${lesen.join(', ')}` : ''}`, teile, 'sinusbild');
}

export const TRIGBILDER = { einheitskreis, sinuskurve };
