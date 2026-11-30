// Gemeinsame Bausteine für Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061).
// Grilling mit Nils (2026-11-30): F rechnet mit einer Variable und natürlichen Zahlen bis 20, hat immer ein Bild und schreibt den Malpunkt aus
// (3 · x). G ordnet Terme zu und rechnet mit natürlichen Zahlen. M stellt Terme selbst auf, rechnet mit mehreren Variablen, negativen Zahlen
// und Dezimalzahlen. E begründet, sucht Fehler und rechnet mit Brüchen als Vorzahlen und verschachtelten Klammern.
// Ein Term entsteht aus Gliedern [Vorzahl, Variablen]: t(3, 'x', -4, '') ist „3x − 4“, tm(3, 'x', 4, '') ist „3 · x + 4“ (Stufe F).

import { sechs, auswahl, luecken, term, zuordnen, sach, teil, opt, Z, h1, h2, h3, zz, wahl, mische, kind, zweiKinder, beispielVerraet, L } from '../werkzeug.mjs';
import { antwort, lk, zt, fl } from './7-1-rational.mjs';
import { gleichwertig, liesTerm } from '../../src/schueler/term.js';

export { auswahl, luecken, term, zuordnen, sach, teil, opt, Z, zz, wahl, mische, kind, zweiKinder, antwort, lk, zt, L, gleichwertig };

// ---------- Terme als Text ----------
const zs = (c) => String(Math.round(Math.abs(c) * 100) / 100).replace('.', ',');
const paare = (f) => { const g = []; for (let i = 0; i < f.length; i += 2) g.push([f[i], f[i + 1]]); return g; };
export function T(glieder, mal = false) {
  const g = glieder.filter(([c]) => c !== 0);
  if (!g.length) return '0';
  return g.map(([c, v], i) => {
    const koerper = v ? `${Math.abs(c) === 1 ? '' : `${zs(c)}${mal ? ' · ' : ''}`}${v}` : zs(c);
    return i === 0 ? `${c < 0 ? '−' : ''}${koerper}` : `${c < 0 ? '−' : '+'} ${koerper}`;
  }).join(' ');
}
export const t = (...f) => T(paare(f));
export const tm = (...f) => T(paare(f), true);
// Gleichartige Glieder zusammenfassen (Reihenfolge des ersten Auftretens).
export const fasse = (...f) => { const m = new Map(); for (const [c, v] of paare(f)) m.set(v, Math.round(((m.get(v) ?? 0) + c) * 100) / 100); return [...m].filter(([, c]) => c !== 0).map(([v, c]) => [c, v]); };
export const tf = (...f) => T(fasse(...f));
export const tfm = (...f) => T(fasse(...f), true);
// Negative Zahl in Klammern (beim Einsetzen und nach einem Rechenzeichen).
export const kz = (n) => (n < 0 ? `(${zt(n)})` : String(n));

// ---------- Bilder ----------
const stueck = (x) => (typeof x === 'object' && x.t ? x : typeof x === 'object' ? { ...stueck(x.weg), weg: true }
  : typeof x === 'number' ? { t: String(x), l: Math.round((1.3 + 0.12 * x) * 100) / 100, art: 'zahl' }
    : { t: x, l: /^[xa]$/.test(x) ? 3 : 2.4, art: /^[xa]$/.test(x) ? 'var' : 'var2' });
const reihe = (stuecke, gesamt, name) => ({ ...(name ? { name } : {}), stuecke: stuecke.map(stueck), ...(gesamt ? { gesamt } : {}) });
export const weg = (x) => ({ weg: x });
export const mehr = (n, x) => Array(n).fill(x);
// Wegnehmen am Streckenbild: Vom Ganzen (Beschriftung unter der Reihe) werden Stücke weggenommen, übrig bleibt der Rest.
export const REST = { t: 'Rest', l: 3.4, art: 'zahl' };
export const wegBild = (gesamt, ...teile) => SB([REST, ...teile.map(weg)], String(gesamt));
export const SB = (stuecke, gesamt, name) => ({ art: 'streckenbild', reihen: [reihe(stuecke, gesamt, name)] });
export const SBR = (...reihen) => ({ art: 'streckenbild', reihen: reihen.map(([name, stuecke, gesamt]) => reihe(stuecke, gesamt, name)) });
export const RB = (hoehe, teile, innen) => ({ art: 'rechteckbild', hoehe: String(hoehe), teile: teile.map((x, i) => ({ t: String(x), l: typeof x === 'number' ? Math.round((1.4 + 0.12 * x) * 100) / 100 : /^[xa]$/.test(x) ? 3 : 2.4, art: typeof x === 'number' ? 'zahl' : /^[xa]$/.test(x) ? 'var' : 'var2', ...(innen?.[i] ? { innen: innen[i] } : {}) })) });
export const PR = (innen, name = 'x', faerbung = 'keine') => ({ art: 'plattenrand', innen, name, faerbung });
export const FIG = (ecken, seiten) => ({ art: 'variablenfigur', ecken, seiten: seiten.map((s) => (s == null ? null : String(s))) });
export const RECHTECK = (a, b) => FIG([[0, 0], [5, 0], [5, 3], [0, 3]], [a, b, a, b]);
export const QUADRAT = (a) => FIG([[0, 0], [3, 0], [3, 3], [0, 3]], [a, a, a, a]);
export const DREIECK = (schenkel, basis) => FIG([[0, 0], [4, 0], [2, 3.5]], [basis, schenkel, schenkel]);
export const DREISEIT = (a, b, c) => FIG([[0, 0], [5, 0], [1.5, 3]], [a, b, c]);
// Treppe (L-Form): unten a, rechts b, dann die Stufe c und d, oben a − c (als Text e), links b + d (als Text f).
export const LFORM = (unten, rechts, stufe, hoch, oben, links) => FIG([[0, 0], [5, 0], [5, 1.6], [3, 1.6], [3, 3.4], [0, 3.4]], [unten, rechts, stufe, hoch, oben, links]);

// ---------- Hilfen ----------
// F und G: Tipp, Beispiel, Lösungsschritt. M: Tipp und Lösungsschritt. E: nur der Tipp.
// Das Beispiel darf eine Liste sein: Es gilt das erste, das die Aufgabe nicht vorrechnet.
export const H = (niveau, tipp, beispiel, schritt) => (niveau === 'F' || niveau === 'G' ? h3(tipp, beispiel, schritt) : niveau === 'M' ? h2(tipp, schritt) : h1(tipp));
export function S(lernziel, niveau, plaetze) {
  sechs(lernziel, niveau, plaetze.map((p) => () => {
    const a = p();
    if (!a) return a;
    const b = a.hilfen?.beispiel;
    if (Array.isArray(b)) a.hilfen = { ...a.hilfen, beispiel: b.find((x) => !beispielVerraet({ ...a, hilfen: { ...a.hilfen, beispiel: x } })) ?? b[0] };
    return a;
  }));
}

// ---------- Bausteine ----------
const ohneDoppelte = (optionen) => { const g = new Set(); return optionen.filter((o) => !g.has(o.text) && g.add(o.text)); };
const lesbar = (x) => Boolean(liesTerm(x));
// Auswahl: Welcher Term ist dem Ausgangsterm (oder dem Term des Bildes, zu = 'bild') gleichwertig?
// n: { verdeckt, fertig, fuer }. Mit `fertig` zählt nur der fertig vereinfachte Term, mit `fuer` nur die genannte Einsetzung.
export function gw(text, zu, richtig, falsche, hilfen, extra = {}, n = {}) {
  const r = [].concat(richtig), streng = zu !== 'bild' && !n.fertig && !n.fuer;
  const f = falsche.filter(([x]) => x != null && !(streng && lesbar(x) && gleichwertig(x, zu)));
  const o = ohneDoppelte([...r.map((x) => opt(x, true)), ...f.map(([x, fv]) => opt(x, false, fv))]);
  if (o.length < 3) return null;
  return auswahl(text, o, hilfen, { ...extra, ...(r.length > 1 ? { mehrfach: true } : {}), nachweis: [{ art: 'gleichwertig', zu, ...n }] });
}
// Fehlersuche: „Paul rechnet: 3 · (x + 4) = 3x + 4.“ Stimmt die Umformung? Eine ablehnende Antwort nennt den richtigen Term.
export function fehlersuche(text, von, nach, richtig, fvStimmt, falsche, hilfen, extra = {}, verdeckt = false) {
  const stimmt = gleichwertig(von, nach), nein = (x) => `Stimmt nicht. Richtig ist ${x}.`;
  const f = falsche.filter(([x]) => !gleichwertig(x, von) && !gleichwertig(x, nach));
  const o = ohneDoppelte(stimmt ? [opt('Stimmt.', true), ...f.map(([x, fv]) => opt(nein(x), false, fv))]
    : [opt(nein(richtig), true), opt('Stimmt.', false, fvStimmt), ...f.map(([x, fv]) => opt(nein(x), false, fv))]);
  if (o.length < 3) return null;
  return auswahl(text, o, hilfen, { ...extra, nachweis: [{ art: 'umformung', von, nach, ...(verdeckt ? { verdeckt: true } : {}) }] });
}
export const rechnet = (name, von, nach) => Z(`${name} rechnet: ${von} = ${nach}.`, 'Beurteile die Umformung.');
// Einsetzen als Nachweis.
export const ein = (termText, fuer, verdeckt) => ({ art: 'einsetzen', term: termText, fuer, ...(verdeckt ? { verdeckt: true } : {}) });
export const FREI = (grund) => [{ art: 'frei', grund }];
export const LUECKEN = [{ art: 'luecken' }];
// Wertetabelle: oben die eingesetzten Zahlen, unten die Werte. `offen` nennt die Spalten mit Lücke (unten), `obenOffen` die mit Lücke oben.
export function wtab(text, variable, termText, xs, f, offen, hilfen, extra = {}, obenOffen = [], fehler = () => []) {
  const namen = 'abcdefgh', lue = {};
  const zelle = (wert, name, liste) => { const [loesung, typischeFehler] = lk(wert, liste); lue[name] = { loesung, typischeFehler }; return L(name); };
  const oben = xs.map((x, i) => (obenOffen.includes(i) ? zelle(x, namen[i].toUpperCase(), []) : zt(x)));
  const unten = xs.map((x, i) => (offen.includes(i) ? zelle(f(x), namen[i], fehler(x)) : zt(f(x))));
  return { format: 'tabelle', text, tabelle: { art: 'werte', kopf: [], zeilen: [[variable, ...oben], [termText, ...unten]] }, luecken: lue, hilfen, nachweis: [{ art: 'wertetabelle', term: termText }], ...extra };
}
export { fl };
