// Gemeinsame Bausteine für Klasse 8, Kapitel 1 „Terme und Gleichungen“ (ADR 0068).
// Fragerunde mit Nils (2026-12-01): F rechnet mit einer Variable und natürlichen Zahlen und hat immer ein Bild; es gibt dort nur Lücken,
// Auswahl, Zuordnen und Tabellen. G rechnet mit ganzen Zahlen und auch mit zwei Variablen (wie KV 16/17). Dezimalzahlen und Brüche als
// Ergebnis ab M, Brüche als Vorzahlen nur auf E. Auf allen Stufen steht 3x ohne Malpunkt, und x² kommt auf allen Stufen vor.
// Bruchterme stehen in geschweiften Klammern ohne Leerzeichen: {12⁄x+2}. Das Dashboard zeigt sie mit Bruchstrich.

export { S, H, Z, zz, wahl, mische, kind, zweiKinder, opt, auswahl, luecken, term, zuordnen, sach, teil, lk, zt, t, tf, T, gw, fehlersuche, FREI, LUECKEN, RB, FIG, RECHTECK, QUADRAT, wtab, ein, L, kz } from './7-3-terme.mjs';
export { gl, GL, lin, qt, dz, W, PAK, waage, jaNein, loesWahl, ablese, wahlteil } from './7-4-gleichungen.mjs';
export { lkd } from './7-1-rational.mjs';
export { Er } from '../werkzeug.mjs';
import { t } from './7-3-terme.mjs';

// Termfeld: oben die Breiten, links die Höhen, in den Feldern (wenn angegeben) die Flächen. „?“ markiert ein gesuchtes Feld.
export const TF = (oben, links, zellen) => ({ art: 'termfeld', oben: oben.map(String), links: links.map(String), ...(zellen ? { zellen } : {}) });
// Ungleichung an der Zahlengeraden: Grenze, Richtung der markierten Zahlen, voller Punkt (≤, ≥) oder leerer Kreis (<, >).
export const UB = (grenze, richtung, voll, breit = 5) => ({ art: 'ungleichungsbild', von: grenze - breit, bis: grenze + breit, grenze, richtung, voll });
// Bruchterm: bf(12, 'x + 2') ist {12⁄x+2}.
export const bf = (z, n) => `{${String(z).replace(/\s/g, '')}⁄${String(n).replace(/\s/g, '')}}`;
export const AUS = (aus, verdeckt) => [{ art: 'term', aus, ...(verdeckt ? { verdeckt: true } : {}) }];
// x² + bx + c als Text; p2(1, 6, 9) ist „x² + 6x + 9“, p2(4, −12, 9, 'a') ist „4a² − 12a + 9“.
export const p2 = (a, b, c, v = 'x') => t(a, `${v}²`, b, v, c, '');
// Klammer mit Variable und Zahl: kl(1, 3) ist „(x + 3)“, kl(2, −5) ist „(2x − 5)“.
export const kl = (a, b, v = 'x') => `(${t(a, v, b, '')})`;
export const X = ['x'], AB = ['a', 'b'], XY = ['x', 'y'];
export const rechnung = (name, von, nach) => `${name} rechnet: ${von} = ${nach}.\nBeurteile die Rechnung.`;
export const ganz = (w) => Number.isInteger(w);
