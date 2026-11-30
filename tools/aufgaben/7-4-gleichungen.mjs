// Gemeinsame Bausteine für Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062).
// Grilling mit Nils (2026-11-30): F rechnet mit natürlichen Zahlen bis 20, hat immer ein Bild (Waage oder Tabelle) und schreibt den Malpunkt
// aus (3 · x); auf F gibt es keine Umformungskette, nur Lücken und Auswahl. G: Variable auf einer Seite (beide Seiten nur an der Waage),
// ganze Lösungen, Probieren gleichwertig, Kette mit Auswahl der Umformung. M: beide Seiten, Klammern, negative und rationale Lösungen,
// jede Umformung selbst notiert, Probe. E: Fehleranalyse, Lösbarkeit, mehrschrittige Sachaufgaben.

import { gleichung, tabelle } from '../werkzeug.mjs';
import { zahlText } from '../../src/schueler/gleichung.js';
import { lkd } from './7-1-rational.mjs';
import { S, H, Z, zz, wahl, mische, kind, zweiKinder, opt, auswahl, luecken, zuordnen, sach, teil, lk, zt, t, tm, L } from './7-3-terme.mjs';

export { S, H, Z, zz, wahl, mische, kind, zweiKinder, opt, auswahl, luecken, zuordnen, sach, teil, lk, zt, t, tm, L };

const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
// Bruch als Text wie in der Lösung: ganze Zahl, endliche Dezimalzahl oder „7⁄3“.
export const qt = (z, n = 1) => { const g = ggt(z, n) * Math.sign(n); return zahlText({ z: z / g, n: n / g }); };
// Zahl in einer Rechnung: negative Zahl in Klammern.
export const kz = (n) => (n < 0 ? `(${zt(n)})` : String(n));
// Zahl als Text mit Komma (für Dezimalzahlen ab M).
export const dz = (x) => String(Math.round(x * 1000) / 1000).replace('-', '−').replace('.', ',');

// ---------- Gleichungen als Text ----------
// lin(3, 4) ist „3x + 4“, lin(3, 4, true) ist „3 · x + 4“ (Stufe F), lin(0, 7) ist „7“.
export const lin = (a, b, mal = false, v = 'x') => (a === 0 ? zt(b) : mal ? tm(a, v, b, '') : t(a, v, b, ''));
export const GL = (l, r) => `${l} = ${r}`;
// Lösung von a·x + b = c·x + d als Text.
export const loes = (a, b, c, d) => qt(d - b, a - c);

// ---------- Bilder ----------
// Waage: Stücke sind 'x', Zahlen, { weg: Stück } (auf beiden Seiten weggenommen) und Päckchen { paket: n, inhalt: [...] }.
export const W = (links, rechts) => ({ art: 'gleichungswaage', links, rechts });
export const X = (n) => Array(n).fill('x');
export const WEG = (st) => ({ weg: st });
export const PAK = (n, ...inhalt) => ({ paket: n, inhalt });
// Waage zu a·x + b = c·x + d (natürliche Zahlen).
export const waage = (a, b, c = 0, d = 0) => W([...X(a), ...(b ? [b] : [])], [...X(c), ...(d ? [d] : [])]);

// ---------- Aufgaben ----------
export const gl = gleichung;
// Ja oder Nein: Löst x die Gleichung? Zwei Antworten haben die falsche Richtung, eine davon mit Fehlvorstellung.
export function jaNein(text, gleichungText, x, ok, hilfen, extra = {}, gruende = {}) {
  const ja = gruende.ja ?? 'Ja. Beide Seiten sind gleich.', nein = gruende.nein ?? 'Nein. Die Seiten sind verschieden.';
  const optionen = ok ? [opt(ja, true), opt(nein, false), opt(gruende.falschNein ?? 'Nein. x muss so groß sein wie die rechte Seite.', false, gruende.fvNein ?? 'gl-seitenwert-statt-x')]
    : [opt(nein, true), opt(ja, false), opt(gruende.falschJa ?? 'Ja. Links und rechts stehen Zahlen.', false, gruende.fvJa)];
  const { verdeckt, ...rest } = extra;
  return auswahl(text, optionen, hilfen, { ...rest, nachweis: [{ art: 'einsetzen', gleichung: gleichungText, x: String(x), ...(verdeckt ? { verdeckt: true } : {}) }, ...(rest.nachweis ?? [])] });
}
// Auswahl der Lösung: Zahlen als Antworten (ohne Doppelte).
// `n.anzahl`: so viele falsche Antworten (F und G 2, M 3, E 4).
export function loesWahl(text, gleichungText, richtig, falsche, hilfen, extra = {}, n = {}) {
  const { anzahl = 2, ...rest } = n, gesehen = new Set([String(richtig)]);
  const f = falsche.filter(([w]) => w != null && !gesehen.has(String(w)) && gesehen.add(String(w))).slice(0, anzahl);
  if (f.length < Math.min(2, anzahl)) return null;
  return auswahl(text, [opt(String(richtig), true), ...f.map(([w, fv]) => opt(String(w), false, fv))], hilfen, { ...extra, nachweis: [{ art: 'loesung', gleichung: gleichungText, ...rest }, ...(extra.nachweis ?? [])] });
}
// Probiertabelle: oben x, darunter linke und rechte Seite. `offen` nennt je Zeile die Spalten mit Lücke ([links, rechts]).
export function probier(text, l, r, xs, f, g, offen, hilfen, extra = {}, fehler = () => []) {
  const lue = {};
  let k = 0;
  const zelle = (w, liste) => { const name = 'abcdefghijkl'[k++]; const [loesung, typischeFehler] = Number.isInteger(w) ? lk(w, liste) : lkd(w, liste); lue[name] = { loesung, typischeFehler }; return L(name); };
  const zl = xs.map((x, i) => (offen[0].includes(i) ? zelle(f(x), fehler(x, 'l')) : dz(f(x))));
  const zr = xs.map((x, i) => (offen[1].includes(i) ? zelle(g(x), fehler(x, 'r')) : dz(g(x))));
  return { format: 'tabelle', text, tabelle: { art: 'werte', kopf: [], zeilen: [['x', ...xs.map(dz)], [l, ...zl], [r, ...zr]] }, luecken: lue, hilfen, nachweis: [{ art: 'probiertabelle', gleichung: GL(l, r) }], ...extra };
}
// Tabelle zum Ablesen (Daten): oben x, darunter die Werte beider Seiten.
export const ablese = (l, r, xs, f, g) => ({ kopf: ['x', ...xs.map(dz)], zeilen: [[l, ...xs.map((x) => dz(f(x)))], [r, ...xs.map((x) => dz(g(x)))]] });
export { tabelle };
// Antwortsatz und „x steht für“ als Teile einer Gleichungsaufgabe.
export const wahlteil = (text, richtig, falsche) => ({ ...(text ? { text } : {}), optionen: mische([opt(richtig, true), ...falsche.map(([x, fv]) => opt(x, false, fv))]) });
