// Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063): das Haus der Vierecke als Bild.
// Grilling mit Nils, 2026-11-30:
// - Oben steht das Quadrat, unten das allgemeine Viereck. Ein Pfeil heißt „ist auch ein …“ und zeigt vom besonderen zum allgemeineren Viereck.
// - Das Trapez hat mindestens ein Paar paralleler Seiten, deshalb führt ein Pfeil vom Parallelogramm zum Trapez (wie in Klasse 5).
// - Ein Feld kann offen sein: Dann steht dort ein Fragezeichen, und die kleine Figur fehlt.
// b: { art: 'viereckhaus', offen?: [Name], markiert?: [[von, nach]] }
import { h, s } from './dom.js';

export const HAUSFELDER = ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'];
// Pfeile vom besonderen zum allgemeineren Viereck.
export const HAUSPFEILE = [['Quadrat', 'Rechteck'], ['Quadrat', 'Raute'], ['Rechteck', 'Parallelogramm'], ['Raute', 'Parallelogramm'], ['Raute', 'Drachenviereck'],
  ['Parallelogramm', 'Trapez'], ['Trapez', 'Viereck'], ['Drachenviereck', 'Viereck']];
const BREIT = 140, HOCH = 58, B = 340, H = 424;
// Linke obere Ecke jedes Feldes.
const ORT = { Quadrat: [100, 8], Rechteck: [10, 92], Raute: [190, 92], Parallelogramm: [10, 176], Drachenviereck: [190, 176], Trapez: [10, 260], Viereck: [100, 344] };
// Kleine Figur über dem Namen, in einem Feld von 44 mal 24 Pixeln.
const FORM = {
  Quadrat: [[10, 0], [34, 0], [34, 24], [10, 24]],
  Rechteck: [[2, 2], [42, 2], [42, 22], [2, 22]],
  Raute: [[22, 0], [40, 12], [22, 24], [4, 12]],
  Parallelogramm: [[10, 2], [44, 2], [34, 22], [0, 22]],
  Drachenviereck: [[22, 0], [36, 8], [22, 24], [8, 8]],
  Trapez: [[12, 2], [32, 2], [44, 22], [0, 22]],
  Viereck: [[6, 4], [36, 0], [44, 20], [14, 24]],
};
const Z = (x) => Math.round(x * 100) / 100;

export const hausText = (b) => `Haus der Vierecke: ${HAUSFELDER.map((n) => ((b.offen ?? []).includes(n) ? '?' : n)).join(', ')}. Ein Pfeil heißt „ist auch ein“.${(b.markiert ?? []).length ? ` Hervorgehoben: ${b.markiert.map(([von, nach]) => `${von} → ${nach}`).join(', ')}.` : ''}`;

function hausBild(b) {
  const offen = new Set(b.offen ?? []), markiert = (b.markiert ?? []).map((p) => p.join('>'));
  const svg = s('svg', { class: 'hausbild', viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': hausText(b) });
  svg.style.maxWidth = `${B * 1.15}px`;
  for (const [von, nach] of HAUSPFEILE) {
    const a = ORT[von], z = ORT[nach], hervor = markiert.includes(`${von}>${nach}`);
    // Der Pfeil geht von der Unterkante zur Oberkante. Liegen die Felder versetzt, startet und endet er ein Stück zur Seite.
    const dx = Math.sign(z[0] - a[0]), x1 = a[0] + BREIT / 2 + dx * 34, y1 = a[1] + HOCH + 2, x2 = z[0] + BREIT / 2 - dx * 34, y2 = z[1] - 3;
    const l = Math.hypot(x2 - x1, y2 - y1), e = [(x2 - x1) / l, (y2 - y1) / l], n = [-e[1], e[0]], k = hervor ? 11 : 9;
    const spitze = [[x2, y2], [x2 - k * e[0] + 0.5 * k * n[0], y2 - k * e[1] + 0.5 * k * n[1]], [x2 - k * e[0] - 0.5 * k * n[0], y2 - k * e[1] - 0.5 * k * n[1]]];
    svg.append(s('line', { x1: Z(x1), y1, x2: Z(x2 - 0.6 * k * e[0]), y2: Z(y2 - 0.6 * k * e[1]), class: `hauspfeil${hervor ? ' markiert' : ''}`, 'data-von': von, 'data-nach': nach }),
      s('polygon', { points: spitze.map((p) => `${Z(p[0])},${Z(p[1])}`).join(' '), class: `hausspitze${hervor ? ' markiert' : ''}` }));
  }
  for (const n of HAUSFELDER) {
    const [x, y] = ORT[n], leer = offen.has(n);
    svg.append(s('rect', { x, y, width: BREIT, height: HOCH, rx: 8, class: `hausfeld${leer ? ' offen' : ''}`, 'data-feld': n }));
    if (leer) { svg.append(s('text', { x: x + BREIT / 2, y: y + HOCH / 2 + 9, 'text-anchor': 'middle', class: 'hausfrage' }, '?')); continue; }
    svg.append(s('polygon', { points: FORM[n].map(([px, py]) => `${Z(x + BREIT / 2 - 22 + px)},${Z(y + 6 + py)}`).join(' '), class: 'hausform' }),
      s('text', { x: x + BREIT / 2, y: y + HOCH - 8, 'text-anchor': 'middle', class: 'hausname' }, n));
  }
  return h('figure', { class: 'datenbild hausfigur' }, svg, h('figcaption', { class: 'klein' }, 'Ein Pfeil heißt: „ist auch ein …“'));
}
export const VIERECKBILDER = { viereckhaus: hausBild };
