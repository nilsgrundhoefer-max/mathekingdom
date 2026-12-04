// Klasse 10, Kapitel 6 „Zufall und Wahrscheinlichkeit“ (ADR 0091): Kreisel und Ergebnistabelle als Bild.
// Grilling mit Nils, 2026-12-04:
// - Der Kreisel ist ein eigenes Zufallsgerät wie in der Abschlussprüfung 2023 (Pflichtteil A2 Nr. 5): ein Vieleck mit gleich großen Feldern,
//   das auf einer Kante liegen bleibt. Jedes Feld trägt ein Symbol und ist grau oder weiß. Er ist kein Glücksrad (kein Zeiger).
// - Die Ergebnistabelle zeigt alle Ergebnisse zweier Stufen: links die erste Stufe, oben die zweite. In jedem Feld steht die Summe
//   (zwei Würfel, „Augensummentabelle“), das Produkt oder die zweistellige Zahl (Rubbellos: Zehnerziffer links, Einerziffer oben).
//   Markierte Felder sind farbig hinterlegt und fett.
import { h, s } from './dom.js';

const punkt = (cx, cy, r, grad) => { const w = ((grad - 90) * Math.PI) / 180; return [cx + r * Math.cos(w), cy + r * Math.sin(w)]; };
const p2 = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
export const KREISELSYMBOLE = ['Kreis', 'Dreieck', 'Quadrat', 'Stern'];

// Ein Symbol mit der Mitte (x, y) und der halben Größe g.
function symbol(name, x, y, g) {
  if (name === 'Kreis') return s('circle', { cx: x.toFixed(2), cy: y.toFixed(2), r: g, class: 'kreiselsymbol' });
  if (name === 'Dreieck') return s('polygon', { points: [[x, y - g * 1.1], [x + g * 1.05, y + g * 0.8], [x - g * 1.05, y + g * 0.8]].map(p2).join(' '), class: 'kreiselsymbol' });
  if (name === 'Quadrat') return s('rect', { x: (x - g * 0.9).toFixed(2), y: (y - g * 0.9).toFixed(2), width: g * 1.8, height: g * 1.8, class: 'kreiselsymbol' });
  if (name === 'Stern') return s('polygon', { points: Array.from({ length: 10 }, (_, i) => punkt(x, y, i % 2 ? g * 0.5 : g * 1.25, i * 36)).map(p2).join(' '), class: 'kreiselsymbol' });
  return s('text', { x: x.toFixed(2), y: (y + 7).toFixed(2), 'text-anchor': 'middle', class: 'kreiseltext' }, String(name));
}

// ---------- Kreisel ----------
// b: { art: 'kreisel', kreisel: [{ name?, felder: [{ zeigt: 'Kreis' | 'Dreieck' | 'Quadrat' | 'Stern' | Text, grau? }] }] }
// Die Felder beginnen oben und laufen im Uhrzeigersinn. Alle Felder eines Kreisels sind gleich groß.
function einKreisel(k, x0, name) {
  const n = k.felder.length, r = 84, cx = x0 + 100, cy = 118, teile = [], schritt = 360 / n, start = -schritt / 2;
  const ecke = (i) => punkt(cx, cy, r, start + i * schritt);
  k.felder.forEach((f, i) => {
    teile.push(s('polygon', { points: [[cx, cy], ecke(i), ecke(i + 1)].map(p2).join(' '), class: `kreiselfeld${f.grau ? ' grau' : ''}` }));
    const [tx, ty] = punkt(cx, cy, r * (n === 3 ? 0.42 : n === 4 ? 0.5 : 0.58), start + (i + 0.5) * schritt);
    teile.push(symbol(f.zeigt, tx, ty, n >= 7 ? 8 : 10));
  });
  teile.push(s('polygon', { points: Array.from({ length: n }, (_, i) => ecke(i)).map(p2).join(' '), class: 'kreiselrand' }), s('circle', { cx, cy, r: 5, class: 'kreiselnabe' }));
  teile.push(s('text', { x: cx, y: 20, 'text-anchor': 'middle', class: 'kreiselname' }, name));
  return teile;
}
const feldWort = (f) => `${f.zeigt} ${f.grau ? 'grau' : 'weiß'}`;
export function kreiselSvg(b) {
  // Ein einzelner Kreisel heißt „Kreisel“, zwei heißen „Kreisel 1“ und „Kreisel 2“.
  const name = (k, i) => k.name ?? (b.kreisel.length > 1 ? `Kreisel ${i + 1}` : 'Kreisel');
  const breite = 200 * b.kreisel.length + 20 * (b.kreisel.length - 1);
  const lies = b.kreisel.map((k, i) => `${name(k, i)} mit ${k.felder.length} gleich großen Feldern: ${k.felder.map(feldWort).join(', ')}`).join('. ');
  return s('svg', { class: 'zufallsbild kreiselbild', viewBox: `0 0 ${breite} 214`, style: `max-width:${Math.round(breite * 1.1)}px`, role: 'img', 'aria-label': lies },
    b.kreisel.flatMap((k, i) => einKreisel(k, i * 220, name(k, i))));
}

// ---------- Ergebnistabelle ----------
// b: { art: 'ergebnistabelle', links: ['1', …], oben: ['1', …], zeichen: '+' | '·' | 'zahl', ecke?, markiert?: [[zeile, spalte], …] }
export const ergebnisWert = (zeichen, x, y) => (zeichen === '+' ? String(Number(x) + Number(y)) : zeichen === '·' ? String(Number(x) * Number(y)) : `${x}${y}`);
export function ergebnistabelle(b) {
  const markiert = new Set((b.markiert ?? []).map(([i, j]) => `${i}-${j}`));
  const was = b.zeichen === '+' ? 'Summen' : b.zeichen === '·' ? 'Produkte' : 'zweistellige Zahlen';
  const lies = `Tabelle aller ${b.links.length * b.oben.length} Ergebnisse (${was}). ${b.links.map((x, i) => `Zeile ${x}: ${b.oben.map((y, j) => `${ergebnisWert(b.zeichen, x, y)}${markiert.has(`${i}-${j}`) ? ' markiert' : ''}`).join(', ')}`).join('. ')}`;
  return h('figure', { class: 'datenbild ergebnisfigur', role: 'img', 'aria-label': lies },
    h('table', { class: 'aufgabentabelle ergebnistabelle', 'aria-hidden': 'true' },
      h('thead', {}, h('tr', {}, h('th', { class: 'ecke' }, b.ecke ?? (b.zeichen === 'zahl' ? '' : b.zeichen)), b.oben.map((y) => h('th', {}, String(y))))),
      h('tbody', {}, b.links.map((x, i) => h('tr', {}, h('th', {}, String(x)), b.oben.map((y, j) => h('td', { class: markiert.has(`${i}-${j}`) ? 'markiert' : null }, ergebnisWert(b.zeichen, x, y))))))));
}

export const ZUFALLSBILDER10 = { kreisel: (b) => h('figure', { class: 'datenbild zufallsfigur' }, kreiselSvg(b)), ergebnistabelle };
