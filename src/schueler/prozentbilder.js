// Klasse 7, Kapitel 7 „Prozente“ (ADR 0065): das Prozentband als Bild und als Eingabe.
// Grilling mit Nils, 2026-12-01:
// - Es heißt „Prozentband“, nicht „Prozentstreifen“. Das Band ist ein Rechenhilfsmittel und kein Diagramm.
// - Zwei Skalen: oben die Prozente von 0 % bis 100 % (ab M auch darüber hinaus), unten die Größe. Werte am selben Teilstrich gehören zusammen.
// - Lücken stehen an beiden Skalen. Als Bild zeigt das Band dort ein rotes Fragezeichen, als Eingabe ein Zahlfeld.
import { h } from './dom.js';

// Ein Wert an der Skala: Text, null (nur der Teilstrich) oder { luecke, einheit? }.
const wert = (c, feld) => (c == null ? null : typeof c === 'object' ? (feld ? feld(c.luecke, c.einheit ?? null, 'klein') : h('span', { class: 'frage' }, c.einheit ? `? ${c.einheit}` : '?')) : c);
const wort = (c) => (c == null ? '' : typeof c === 'object' ? `gesucht${c.einheit ? ` in ${c.einheit}` : ''}` : String(c));
const links = (b, p) => `left:${((p / (b.bis ?? 100)) * 100).toFixed(3)}%`;

// b: { bis?: 100, name: 'Länge', gefuellt?: 25, marken: [{ p, o, u }] }. p ist die Stelle in Prozent, o steht oben, u unten.
export function prozentBand(b, feld = null) {
  // Heißt die Skala schon wie die Einheit („Mitglieder“), steht an den Marken nur die Zahl: So bleibt auch im schmalen Fenster Platz.
  const knapp = (c) => (typeof c === 'string' && c.endsWith(` ${b.name}`) ? c.slice(0, -b.name.length - 1) : c && typeof c === 'object' && c.einheit === b.name ? { ...c, einheit: null } : c);
  const reihe = (seite) => h('div', { class: `pb-reihe ${seite === 'o' ? 'oben' : 'unten'}` }, b.marken.filter((m) => m[seite] != null).map((m) => h('span', { class: `pb-marke${typeof m[seite] === 'object' ? ' offen' : ''}`, style: links(b, m.p) }, wert(knapp(m[seite]), feld))));
  const band = h('div', { class: 'pb-band', 'aria-hidden': 'true' },
    b.gefuellt != null && h('span', { class: 'pb-fuellung', style: `width:${((b.gefuellt / (b.bis ?? 100)) * 100).toFixed(3)}%` }),
    (b.bis ?? 100) > 100 && h('span', { class: 'pb-ganz', style: links(b, 100) }),
    b.marken.map((m) => h('span', { class: `pb-strich${m.o == null && m.u == null ? ' klein' : ''}`, style: links(b, m.p) })));
  const lies = b.marken.filter((m) => m.o != null || m.u != null).map((m) => `${wort(m.o)} gehört zu ${wort(m.u)}`).join('; ');
  return h('div', { class: 'prozentband', role: 'group', 'aria-label': `Prozentband, oben Prozent, unten ${b.name}: ${lies}` },
    h('span', { class: 'pb-name' }, 'Prozent'), reihe('o'), h('span', {}), band, h('span', { class: 'pb-name' }, b.name), reihe('u'));
}
// b: { art: 'prozentband', … }
export function prozentbandBild(b) {
  const band = prozentBand(b);
  return h('figure', { class: 'datenbild prozentbandbild', role: 'img', 'aria-label': band.getAttribute('aria-label') }, band);
}

export const PROZENTBILDER = { prozentband: prozentbandBild };
