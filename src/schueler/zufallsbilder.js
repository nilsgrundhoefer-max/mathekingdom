// Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066): Glücksrad, Gefäß mit Kugeln, Würfel und Münzen als Bild.
// Grilling mit Nils, 2026-12-01:
// - Jede Kugel und jedes Feld trägt neben der Farbe einen Buchstaben oder eine Zahl. Niemand muss Farben unterscheiden können.
// - Glücksrad: Die Felder beginnen oben und laufen im Uhrzeigersinn. Ohne Winkel sind alle Felder gleich groß.
// - Das Bild zeigt genau so viele Kugeln, Felder und Augen, wie in der Aufgabe stehen. Der Prüfer zählt am Bild nach.
import { h, s } from './dom.js';

// Farbname → [Füllfarbe, Schriftfarbe, Buchstabe]. Die Buchstaben sind alle verschieden.
export const ZUFALLSFARBEN = {
  rot: ['#b4483c', '#fff', 'R'], blau: ['#3b6fb5', '#fff', 'B'], grün: ['#4f8a4a', '#fff', 'G'],
  weiß: ['#ffffff', '#2b2b2b', 'W'], lila: ['#8a5fa8', '#fff', 'L'], orange: ['#e8a33d', '#2b2b2b', 'O'],
};
const NEUTRAL = ['#fbf6e9', '#2b2b2b'];
// Ein Feld oder eine Kugel: Farbname (dann steht der Buchstabe darauf) oder ein freier Text wie „7“ (dann ist der Grund hell).
const aussehen = (x) => { const f = ZUFALLSFARBEN[x]; return f ? { fuell: f[0], schrift: f[1], text: f[2], wort: x } : { fuell: NEUTRAL[0], schrift: NEUTRAL[1], text: String(x), wort: String(x) }; };
const punkt = (cx, cy, r, grad) => { const w = ((grad - 90) * Math.PI) / 180; return [cx + r * Math.cos(w), cy + r * Math.sin(w)]; };
const anzahlen = (liste) => { const z = new Map(); for (const x of liste) z.set(x, (z.get(x) ?? 0) + 1); return [...z].map(([name, n]) => `${n}-mal ${name}`).join(', '); };

// ---------- Glücksrad ----------
// b: { art: 'gluecksrad', felder: [{ name, zeigt?, winkel? }] }. name ist ein Farbname oder ein Text. zeigt: Text im Feld, wenn er vom Namen abweicht.
// Ohne winkel sind alle Felder gleich groß; mit winkel ergeben die Winkel zusammen 360°.
export const radWinkel = (b) => b.felder.map((f) => f.winkel ?? 360 / b.felder.length);
export function gluecksradSvg(b, { klein = false } = {}) {
  const r = 110, cx = 130, cy = 138, winkel = radWinkel(b), teile = [];
  let start = 0;
  b.felder.forEach((f, i) => {
    const a = aussehen(f.name), ende = start + winkel[i], [x1, y1] = punkt(cx, cy, r, start), [x2, y2] = punkt(cx, cy, r, ende);
    teile.push(winkel[i] >= 360 ? s('circle', { cx, cy, r, fill: a.fuell, class: 'radfeld' })
      : s('path', { d: `M${cx} ${cy} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${winkel[i] > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`, fill: a.fuell, class: 'radfeld' }));
    const [tx, ty] = punkt(cx, cy, winkel[i] >= 360 ? 0 : r * 0.66, start + winkel[i] / 2);
    teile.push(s('text', { x: tx.toFixed(2), y: (ty + 7).toFixed(2), 'text-anchor': 'middle', fill: a.schrift, class: 'radtext' }, f.zeigt ?? a.text));
    start = ende;
  });
  teile.push(s('circle', { cx, cy, r, class: 'radrand' }), s('circle', { cx, cy, r: 7, class: 'radnabe' }));
  // Der Zeiger steht oben und zeigt nach unten auf das Rad.
  teile.push(s('path', { d: `M${cx - 11} 6 L${cx + 11} 6 L${cx} 30 Z`, class: 'radzeiger' }));
  const gleich = new Set(winkel.map((w) => w.toFixed(3))).size === 1;
  const lies = gleich ? anzahlen(b.felder.map((f) => aussehen(f.name).wort)) : b.felder.map((f, i) => `${aussehen(f.name).wort} mit ${Math.round(winkel[i])}°`).join(', ');
  return s('svg', { class: `zufallsbild gluecksrad${klein ? ' klein' : ''}`, viewBox: '0 0 260 256', role: 'img', 'aria-label': `Glücksrad mit ${b.felder.length} ${gleich ? 'gleich großen' : 'verschieden großen'} Feldern: ${lies}` }, teile);
}

// ---------- Gefäß mit Kugeln ----------
// b: { art: 'urne', gefaess?: 'Beutel', kugeln: ['rot', 'rot', 'blau', '7', …] } in der Reihenfolge, in der sie im Bild liegen.
export function urneSvg(b) {
  const n = b.kugeln.length, je = n <= 12 ? Math.min(n, 6) : n <= 20 ? 5 + (n > 15 ? 1 : 0) : 8, reihen = Math.ceil(n / je), d = 44, rand = 22;
  const breite = Math.max(je * d + 2 * rand, 200), hoehe = reihen * d + 2 * rand + 12, x0 = (breite - je * d) / 2, teile = [];
  teile.push(s('path', { d: `M10 12 L10 ${hoehe - 30} Q10 ${hoehe - 6} 34 ${hoehe - 6} L${breite - 34} ${hoehe - 6} Q${breite - 10} ${hoehe - 6} ${breite - 10} ${hoehe - 30} L${breite - 10} 12`, class: 'gefaess' }));
  b.kugeln.forEach((k, i) => {
    const a = aussehen(k), x = x0 + (i % je) * d + d / 2, y = 26 + Math.floor(i / je) * d + d / 2;
    teile.push(s('circle', { cx: x, cy: y, r: 18, fill: a.fuell, class: 'kugel' }), s('text', { x, y: y + 6, 'text-anchor': 'middle', fill: a.schrift, class: `kugeltext${a.text.length > 1 ? ' lang' : ''}` }, a.text));
  });
  return s('svg', { class: 'zufallsbild urne', viewBox: `0 0 ${breite} ${hoehe}`, style: `max-width:${breite}px`, role: 'img', 'aria-label': `${b.gefaess ?? 'Beutel'} mit ${n} Kugeln: ${anzahlen(b.kugeln.map((k) => aussehen(k).wort))}` }, teile);
}

// ---------- Würfel ----------
// b: { art: 'wuerfel', augen: [3, 5] } zeigt geworfene Würfel. { art: 'wuerfel', flaechen: ['rot', …] } zeigt die sechs Flächen eines Würfels nebeneinander.
const AUGEN = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
export function wuerfelSvg(b) {
  const g = 64, luecke = 14, teile = [];
  if (b.flaechen) {
    b.flaechen.forEach((f, i) => { const a = aussehen(f), x = 8 + i * (g + 6);
      teile.push(s('rect', { x, y: 8, width: g, height: g, rx: 8, fill: a.fuell, class: 'wuerfelflaeche' }), s('text', { x: x + g / 2, y: 8 + g / 2 + 9, 'text-anchor': 'middle', fill: a.schrift, class: 'flaechentext' }, a.text)); });
    return s('svg', { class: 'zufallsbild wuerfelbild flaechen', viewBox: `0 0 ${16 + 6 * (g + 6) - 6} ${g + 16}`, style: `max-width:${16 + 6 * (g + 6) - 6}px`, role: 'img', 'aria-label': `Die sechs Flächen des Würfels: ${anzahlen(b.flaechen.map((f) => aussehen(f).wort))}` }, teile);
  }
  b.augen.forEach((zahl, i) => { const x = 8 + i * (g + luecke);
    teile.push(s('rect', { x, y: 8, width: g, height: g, rx: 10, class: 'wuerfelflaeche weiss' }));
    for (const [px, py] of AUGEN[zahl]) teile.push(s('circle', { cx: x + 14 + px * 18, cy: 22 + py * 18, r: 6, class: 'auge' })); });
  const breite = 16 + b.augen.length * (g + luecke) - luecke;
  return s('svg', { class: 'zufallsbild wuerfelbild', viewBox: `0 0 ${breite} ${g + 16}`, style: `max-width:${breite}px`, role: 'img', 'aria-label': `${b.augen.length === 1 ? 'Ein Würfel zeigt' : `${b.augen.length} Würfel zeigen`} ${b.augen.join(' und ')}` }, teile);
}

// ---------- Münzen ----------
// b: { art: 'muenzen', seiten: ['Kopf', 'Zahl', 'Kopf'] }
export function muenzenSvg(b) {
  const d = 62, teile = [];
  b.seiten.forEach((seite, i) => { const x = 8 + i * (d + 10) + d / 2;
    teile.push(s('circle', { cx: x, cy: 8 + d / 2, r: d / 2, class: 'muenzrand' }), s('circle', { cx: x, cy: 8 + d / 2, r: d / 2 - 6, class: 'muenzinnen' }),
      s('text', { x, y: 8 + d / 2 + 6, 'text-anchor': 'middle', class: 'muenztext' }, seite)); });
  const breite = 16 + b.seiten.length * (d + 10) - 10;
  return s('svg', { class: 'zufallsbild muenzbild', viewBox: `0 0 ${breite} ${d + 16}`, style: `max-width:${breite}px`, role: 'img', 'aria-label': `${b.seiten.length === 1 ? 'Eine Münze zeigt' : `${b.seiten.length} Münzen zeigen`} ${b.seiten.join(', ')}` }, teile);
}

const rahmen = (svg) => h('figure', { class: 'datenbild zufallsfigur' }, svg);
export const ZUFALLSBILDER = { gluecksrad: (b) => rahmen(gluecksradSvg(b)), urne: (b) => rahmen(urneSvg(b)), wuerfel: (b) => rahmen(wuerfelSvg(b)), muenzen: (b) => rahmen(muenzenSvg(b)) };
