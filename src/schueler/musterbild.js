// Klasse 10, Kapitel 7 „Fit für die Prüfung“ (ADR 0092): Plättchenmuster als Bild.
// Grilling mit Nils, 2026-12-04: wie in Teil A1 der Abschlussprüfung sind die ersten Figuren eines Musters gelegt, jede mit ihrer Nummer.
// b: { art: 'muster', figuren: [{ nr, felder: [[spalte, zeile], …] }] }. Die Figuren stehen nebeneinander auf einer gemeinsamen Grundlinie.
import { h, s } from './dom.js';

const K = 20, R = 7.5, LUECKE = 26, RAND = 8, SCHRIFT = 24;

export function musterSvg(b) {
  const masse = b.figuren.map((f) => ({ breite: Math.max(...f.felder.map((p) => p[0])) + 1, hoehe: Math.max(...f.felder.map((p) => p[1])) + 1 }));
  const hoehe = Math.max(...masse.map((m) => m.hoehe)) * K;
  const breite = masse.reduce((sum, m) => sum + Math.max(m.breite * K, 62), 0) + LUECKE * (b.figuren.length - 1) + 2 * RAND;
  const lies = `Muster aus Plättchen. ${b.figuren.map((f) => `Figur ${f.nr}: ${f.felder.length} Plättchen`).join(', ')}.`;
  let x0 = RAND;
  const teile = b.figuren.flatMap((f, i) => {
    const platz = Math.max(masse[i].breite * K, 62), links = x0 + (platz - masse[i].breite * K) / 2, oben = RAND + hoehe - masse[i].hoehe * K;
    const gruppe = [
      ...f.felder.map(([x, y]) => s('circle', { cx: links + x * K + K / 2, cy: oben + y * K + K / 2, r: R, class: 'plaettchen' })),
      s('text', { x: x0 + platz / 2, y: RAND + hoehe + SCHRIFT - 5, 'text-anchor': 'middle', class: 'mustername' }, `Figur ${f.nr}`),
    ];
    x0 += platz + LUECKE;
    return gruppe;
  });
  return s('svg', { class: 'musterbild', viewBox: `0 0 ${breite} ${hoehe + 2 * RAND + SCHRIFT}`, style: `max-width:${Math.round(breite * 1.25)}px`, role: 'img', 'aria-label': lies }, teile);
}

export const MUSTERBILDER = { muster: (b) => h('figure', { class: 'datenbild musterfigur' }, musterSvg(b)) };
