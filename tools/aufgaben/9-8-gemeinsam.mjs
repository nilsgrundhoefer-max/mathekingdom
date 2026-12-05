// Gemeinsame Bausteine für Klasse 9, Kapitel 8 „Zufall und Wahrscheinlichkeit“ (ADR 0085).
// Fragerunde mit Nils (2026-12-03), „Alle wie empfohlen“:
// - Baumdiagramm: F liest einen fertigen Baum mit gleich wahrscheinlichen Ästen ab und zählt. G rechnet zweistufig mit der Produktregel und
//   ergänzt fehlende Äste. M rechnet zwei- und dreistufig, mit der Summenregel und ohne Zurücklegen. E rechnet rückwärts, sucht Fehler,
//   begründet und nutzt den verkürzten Baum. Ohne Zurücklegen erst ab M.
// - Schreibweise: F und G geben Wahrscheinlichkeiten als vollständig gekürzten Bruch an (ungekürzt ist „fast richtig“) und rechnen ohne
//   Taschenrechner. Ab M auch Dezimalzahl und Prozent mit Taschenrechner (`taschenrechner: true`); gerundet wird nur auf E (Toleranz 0,1).
// - Wörter: Baumdiagramm, Stufe, Pfad, Ast ab F; Produktregel, Summenregel, Pfadregeln und P(…) ab G; Gegenereignis im Kapitel 8.3 ab F,
//   die Schreibweise Ā ab M. Ereignisse heißen A und B, nie E (das ist eine Niveaustufe).
// - Zählen: kein Ausrufezeichen für Fakultäten, kein Binomialkoeffizient, kein Lotto, kein Glücksspiel um Geld. Kein Simulator: Versuchsreihen
//   stehen als Tabelle da.
//
// Bild „baum“ (src/schueler/baumbilder.js): { art: 'baum', aeste: [{ n, p?, kinder? }], ende?, werte?, markiert? }.
//   n ist der Name am Ende des Astes, p die Wahrscheinlichkeit am Ast: Text („2⁄5“, „0,4“), { luecke, nenner? } (im Bild „(a)“) oder fehlt.
//   ende: am Ende jedes Pfads steht das Ergebnis. werte: { Pfad: Text } am Ende. markiert: Pfade, die farbig hervorgehoben sind.
//   Pfade heißen nach ihren Ästen, mit „-“ verbunden („R-B“).
//
// Nachweise (tools/pruefe-zufall9.mjs rechnet jeden genau mit Brüchen nach, ohne etwas aus den Erzeugern zu benutzen):
// - wert { term, luecke?, als?, rund? }: Die Lösung hat den Wert des Terms (als Bruch, Dezimalzahl oder in Prozent; gerundet auf `rund` Stellen).
// - pfad { pfade, luecke?, als?, rund? }: Die Lösung ist die Summe der Produkte entlang dieser Pfade im Baum des Bildes.
// - anzahl { faktoren, luecke?, blaetter? }: Die Lösung ist das Produkt der Faktoren; mit `blaetter` hat der Baum im Bild so viele Pfade.
// - pfadzahl { pfade, luecke? }: Die Lösung ist die Anzahl dieser Pfade, und es gibt sie alle im Baum.
// - rechnung { zeilen }: Jede Zeile stimmt, wenn die Lösungen der Lücken eingesetzt sind.
// - urteil { behauptet, term }: „Stimmt.“ ist genau dann richtig, wenn der behauptete Wert der Wert des Terms ist.
// - anteil { teil, ganz, von, luecke? }: Hochrechnen: teil von ganz ist der Anteil, die Lösung ist dieser Anteil von `von`.
// - rueckfang { markiert, fang, darin, luecke? }: Rückfangmethode: markiert · fang : darin.
// - aussagen, paare, frei { grund }.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, auswahl, aw, aussagen, AUFTRAG_AUSSAGEN, TR, L1, n2t } from './9-6-gemeinsam.mjs';
import { bruch, L } from '../werkzeug.mjs';
import { daten, saeulen } from './6-8-daten.mjs';

export { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, auswahl, aw, aussagen, AUFTRAG_AUSSAGEN, TR, L1, n2t, L, daten, saeulen };

// ---------- Fehlvorstellungen ----------
export const PA = 'pfad-addiert', PM = 'pfade-multipliziert', AN = 'aeste-nicht-eins', OZ = 'ohne-zuruecklegen-gleich', ZA = 'zaehlprinzip-addiert',
  NP = 'mindestens-n-mal-p', GF = 'gegenereignis-falsch', SU = 'stichprobe-unpassend', HV = 'hochrechnen-vertauscht',
  RE = 'reihenfolge-ein-ergebnis', SP = 'spielerfehlschluss', HW = 'haeufigkeit-gleich-wahrscheinlichkeit', GU = 'guenstig-durch-unguenstig',
  SF = 'sach-frage-verfehlt', SS = 'sach-schritt-vergessen', PD = 'prozent-dezimal-stelle', RA = 'relativ-absolut-verwechselt';

// ---------- Brüche ----------
export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a) || 1);
export const q = (z, n = 1) => { const g = ggt(z, n); return [z / g, n / g]; };
export const mal = (...l) => l.reduce((x, y) => q(x[0] * y[0], x[1] * y[1]), [1, 1]);
export const plus = (...l) => l.reduce((x, y) => q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), [0, 1]);
export const minus = (x, y) => q(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
export const eins = (x) => minus([1, 1], x);
export const wert = (x) => x[0] / x[1];
export const bt = (z, n) => `${z}⁄${n}`;
export const qt = (x) => (x[1] === 1 ? String(x[0]) : bt(x[0], x[1]));
// Dezimalzahl oder Prozent als Text mit Komma (höchstens sechs Stellen).
export const dt = (x) => n2t(Math.round(x * 1e6) / 1e6);
export const r1 = (x) => Math.round(x * 10 + 1e-9) / 10;
export const pz = (x) => Math.round(x * 100 * 1e6) / 1e6; // Anteil → Prozentzahl
export const hoch = (x, k) => Array(k).fill(x).join(' · ');

// Wahrscheinlichkeit als vollständig gekürzter Bruch. fehler: [[[z, n], fv]]; Fehler mit dem Wert der Lösung fallen weg.
export function Br(text, x, fehler, hilfen, extra) {
  const l = qt(x), f = (fehler ?? []).filter(([y]) => y && y[0] >= 0 && y[1] > 0 && Math.abs(wert(y) - wert(x)) > 1e-12).map(([y, fv]) => [qt(q(...y)), fv]);
  const seen = new Set();
  return { ...bruch(text, l, f.filter(([w]) => !seen.has(w) && seen.add(w)), hilfen, extra), gekuerzt: true };
}
// Dezimalzahl oder Prozent ab M. fehler: [[Zahl, fv]], Werte nahe an der Lösung fallen weg.
export function Dz(text, v, fehler, hilfen, extra = {}, einheit = null) {
  const f = (fehler ?? []).filter(([w]) => w != null && Number.isFinite(w) && w >= 0 && Math.abs(w - v) > 1e-9).map(([w, fv]) => [L1(Math.round(w * 1e6) / 1e6), fv]);
  return TR(zl(text, L1(Math.round(v * 1e6) / 1e6), f, hilfen, { ...(einheit ? { einheit } : {}), ...extra }));
}
// Gerundet (nur E): auf eine Stelle nach dem Komma, Toleranz 0,1.
export function Rd(text, v, fehler, hilfen, extra = {}, einheit = null) {
  const l = r1(v), f = (fehler ?? []).filter(([w]) => w != null && Number.isFinite(w) && w >= 0 && Math.abs(r1(w) - l) > 0.25).map(([w, fv]) => [L1(r1(w)), fv]);
  return TR(zl(text, L1(l), f, hilfen, { toleranz: 0.1, ...(einheit ? { einheit } : {}), ...extra }));
}
// Natürliche Zahl.
export const Nz = (text, v, fehler, hilfen, extra) => zl(text, v, (fehler ?? []).filter(([w]) => Number.isInteger(w) && w >= 0 && w !== v), hilfen, extra);

// ---------- Nachweise ----------
export const WERT = (term, luecke, o = {}) => ({ art: 'wert', term: String(term), ...(luecke ? { luecke } : {}), ...o });
export const PFAD = (pfade, luecke, o = {}) => ({ art: 'pfad', pfade, ...(luecke ? { luecke } : {}), ...o });
export const ANZ = (faktoren, luecke, o = {}) => ({ art: 'anzahl', faktoren, ...(luecke ? { luecke } : {}), ...o });
export const PZAHL = (pfade, luecke) => ({ art: 'pfadzahl', pfade, ...(luecke ? { luecke } : {}) });
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const URT = (behauptet, term) => ({ art: 'urteil', behauptet: String(behauptet), term: String(term) });
export const ANTEIL = (teil, ganz, von, luecke) => ({ art: 'anteil', teil, ganz, von, ...(luecke ? { luecke } : {}) });
export const RUECK = (markiert, fang, darin, luecke) => ({ art: 'rueckfang', markiert, fang, darin, ...(luecke ? { luecke } : {}) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// Fehlersuche mit Brüchen oder Zahlen: Antworten „Stimmt.“ oder „Stimmt nicht. Richtig ist …“. Werte als fertige Texte.
// richtig, behauptet: Texte; falsche: [[Text, fv]].
export function urteilT(text, behauptet, richtig, term, fvStimmt, falsche, hilfen, extra = {}) {
  const gleich = behauptet === richtig, nein = (x) => `Stimmt nicht. Richtig ist ${x}.`;
  const o = gleich ? [opt('Stimmt.', true), ...falsche.map(([x, fv]) => opt(nein(x), false, fv))]
    : [opt(nein(richtig), true), opt('Stimmt.', false, fvStimmt), ...falsche.filter(([x]) => x !== behauptet && x !== richtig).map(([x, fv]) => opt(nein(x), false, fv))];
  return aw(text, o, hilfen, { ...extra, nachweis: [URT(behauptet, term), ...(extra.nachweis ?? [])] });
}

// ---------- Baumdiagramm ----------
// Ein Ast: name, Wahrscheinlichkeit (Bruch [z, n], Text oder null) und die Kinder.
const pText = (p) => (p == null ? undefined : typeof p === 'string' || typeof p === 'object' && !Array.isArray(p) ? p : qt(p));
// Baum aus Stufen. stufe(pfad) gibt die Äste nach dem bisherigen Pfad: [[name, p], …]. tiefe: Anzahl der Stufen.
export function baumAus(stufe, tiefe, o = {}) {
  const bau = (pfad) => (pfad.length === tiefe ? undefined : stufe(pfad).map(([n, p]) => ({ n, ...(pText(p) != null ? { p: pText(p) } : {}), ...(pfad.length + 1 < tiefe ? { kinder: bau([...pfad, n]) } : {}) })));
  return { art: 'baum', aeste: bau([]), ...(o.ende === false ? {} : { ende: true }), ...(o.werte ? { werte: o.werte } : {}), ...(o.markiert ? { markiert: o.markiert } : {}) };
}
// Alle Pfade eines Baums als [[Namen], Wahrscheinlichkeit als Bruch oder null].
export function pfadeVon(b) {
  const aus = [];
  const geh = (aeste, namen, p) => { for (const a of aeste) { const x = typeof a.p === 'string' && /^\d+⁄\d+$/.test(a.p) ? a.p.split('⁄').map(Number) : null, np = p && x ? mal(p, x) : null; if (a.kinder) geh(a.kinder, [...namen, a.n], np); else aus.push([[...namen, a.n], np]); } };
  geh(b.aeste, [], [1, 1]);
  return aus;
}
export const key = (namen) => namen.join('-');
// Gleiche Stufen mit Zurücklegen: geraet [[name, p], …], k Stufen.
export const baumMit = (geraet, k, o) => baumAus(() => geraet, k, o);
// Ohne Zurücklegen: anzahl { R: 4, B: 3 }, k Züge. Kugeln, die nicht mehr da sind, haben keinen Ast mehr.
export function ohneStufe(anzahl) {
  return (pfad) => { const rest = { ...anzahl }; for (const n of pfad) rest[n] -= 1; const alle = Object.values(rest).reduce((s, x) => s + x, 0);
    return Object.entries(rest).filter(([, k]) => k > 0).map(([n, k]) => [n, q(k, alle)]); };
}
// Wahrscheinlichkeit eines Pfades ohne Zurücklegen.
export function pOhne(anzahl, pfad) { const rest = { ...anzahl }; let p = [1, 1]; for (const n of pfad) { const alle = Object.values(rest).reduce((s, x) => s + x, 0); if (!rest[n]) return [0, 1]; p = mal(p, [rest[n], alle]); rest[n] -= 1; } return p; }
export function pMit(geraet, pfad) { const m = Object.fromEntries(geraet); return mal(...pfad.map((n) => m[n])); }
// Alle Pfade aus Namen der Stufen (für Ereignisse).
export const alleFolgen = (namen, k) => (k === 0 ? [[]] : alleFolgen(namen, k - 1).flatMap((f) => namen.map((n) => [...f, n])));
// Rechnung eines Pfades als Text: „2⁄5 · 3⁄4“ (ohne Kürzen, so wie am Ast).
export const pfadRechnung = (ps) => ps.map((p) => (typeof p === 'string' ? p : bt(p[0], p[1]))).join(' · ');
// Ast mit Lücke: im Bild „(a)“, eingegeben wird der Zähler über dem Nenner.
export const LUECKE = (luecke, nenner) => ({ luecke, ...(nenner ? { nenner } : {}) });

// ---------- Kontexte ----------
// Farben mit Namen im Baum (Anfangsbuchstabe) und Wörtern im Text.
export const FARBE = { R: ['rot', 'rote', 'Rot'], B: ['blau', 'blaue', 'Blau'], G: ['grün', 'grüne', 'Grün'], W: ['weiß', 'weiße', 'Weiß'] };
export const kugelText = (anzahl) => Object.entries(anzahl).map(([f, k]) => `${k} ${FARBE[f][1]}`).join(' und ');
// Version 0.113 (ADR 0097, Audit 8–10 S004): mit Artikel, sonst stand „In einem Kiste“ da.
export const GEFAESS = ['einem Beutel', 'einer Schale', 'einer Kiste'];
export const BURG = ['In der Schatzkammer der Burg', 'Im Burgkeller', 'Auf dem Burgfest'];
