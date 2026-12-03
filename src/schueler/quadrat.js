// Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079): das Format „loesungen“.
// Fragerunde mit Nils, 2026-12-03: Eine quadratische Gleichung hat keine, eine oder zwei Lösungen. Das Kind tippt x₁ und x₂ in zwei
// Felder, die Reihenfolge ist gleichgültig. Mit „Nur eine Lösung“ bleibt ein Feld, mit „Keine Lösung“ keines.
// Die Aufgabe: { loesungen: ['−5', '5'] (keine, eine oder zwei, als Text wie im Heft: „3“, „−2,5“, „7⁄2“, „−2 + √3“),
//   typischeFehler: [{ werte: [...], fehlvorstellung }], variable? (Standard x), wurzel? (Taste √ für Lösungen wie −2 + √3) }.
// Die Eingabe: { anzahl: 0 | 1 | 2, werte: [Text, Text] }.
// Klasse 9 Kapitel 5 (ADR 0082): Mit `was: 'nullstelle'` heißen die Schalter „Nur eine Nullstelle“ und „Keine Nullstelle“.
// Mit `was: 'schnittpunkt'` ist jede Lösung ein Punkt „x|y“ (zum Beispiel '2|−3'); das Kind tippt für jeden Punkt x und y in zwei Felder,
// die Schalter heißen „Nur ein Schnittpunkt“ und „Kein Schnittpunkt“. Ein Punkt zählt, wenn beide Koordinaten stimmen.
// Dieser Baustein kennt kein DOM. Ihn nutzen das Dashboard, die Auswertung und der Prüfer.
import { liesTerm, polynom, polyGleich, vereinfachtMangel, saeubereTerm } from './term.js';
import { lieszahl, zahlText } from './gleichung.js';

// Ein Wert, wie ihn das Kind tippt: eine Zahl (auch Bruch oder Dezimalzahl) oder ein Term aus Zahlen und Wurzeln.
// Liefert { p (genauer Wert), gekuerzt, mangel } oder null.
function lies(text, wurzel) {
  const t = String(text ?? '').trim().replace(/^[a-z]\s*[₁₂]?\s*=\s*/i, '');
  if (!t) return null;
  const z = lieszahl(t);
  if (z) return { p: polynom(liesTerm(zahlText(z.q))), gekuerzt: z.gekuerzt, mangel: null };
  const baum = liesTerm(saeubereTerm(t)), p = polynom(baum);
  if (!wurzel || !p || [...p.keys()].some((k) => k !== '' && !/^√\d+$/.test(k))) return null;
  return { p, gekuerzt: true, mangel: vereinfachtMangel(baum) };
}
const minus = (w) => ({ ...w, p: new Map([...w.p].map(([k, q]) => [k, { ...q, z: -q.z }])) });
// Ein Punkt „x|y“: beide Koordinaten gelesen; p ist dann ein Paar. Gleich sind zwei Punkte, wenn beide Koordinaten gleich sind.
function liesPunkt(text, wurzel) {
  const t = String(text ?? '').split('|');
  if (t.length !== 2) return null;
  const x = lies(t[0], wurzel), y = lies(t[1], wurzel);
  return x && y ? { p: [x.p, y.p], gekuerzt: x.gekuerzt && y.gekuerzt, mangel: x.mangel ?? y.mangel } : null;
}
const wertGleich = (a, b) => (Array.isArray(a) ? Array.isArray(b) && polyGleich(a[0], b[0]) && polyGleich(a[1], b[1]) : polyGleich(a, b));
const hat = (liste, w) => liste.some((x) => wertGleich(x.p, w.p));
const menge = (liste) => liste.reduce((m, w) => (hat(m, w) ? m : [...m, w]), []);
const gleicheMenge = (a, b) => a.length === b.length && a.every((w) => hat(b, w));
const liesFuer = (a) => (a.was === 'schnittpunkt' ? liesPunkt : lies);
export const loesungsWerte = (a) => (a.loesungen ?? []).map((t) => liesFuer(a)(t, true));

export function pruefeLoesungen(a, e) {
  e = e ?? {};
  const anzahl = e.anzahl === 0 || e.anzahl === 1 ? e.anzahl : 2;
  const roh = Array.from({ length: anzahl }, (_, i) => e.werte?.[i]);
  const ist = roh.map((t) => liesFuer(a)(t, Boolean(a.wurzel)));
  if (ist.some((w) => !w)) return { richtig: false, fehlvorstellung: null, nachbessern: a.was === 'schnittpunkt' ? 'lsg-lesen-punkt' : 'lsg-lesen' };
  const soll = loesungsWerte(a), I = menge(ist);
  if (gleicheMenge(I, soll)) {
    if (I.length < ist.length) return { richtig: false, fehlvorstellung: null, nachbessern: a.was === 'schnittpunkt' ? 'lsg-doppelt-punkt' : a.was === 'nullstelle' ? 'lsg-doppelt-nullstelle' : 'lsg-doppelt' };
    if (ist.some((w) => !w.gekuerzt)) return { richtig: false, fehlvorstellung: 'kuerzen-nicht-vollstaendig', nachbessern: 'kuerzen' };
    const mangel = ist.find((w) => w.mangel)?.mangel;
    if (mangel) return { richtig: false, fehlvorstellung: 'term-nicht-fertig', nachbessern: mangel === 'wurzel' ? 'term-wurzel' : 'lsg-ausrechnen' };
    return { richtig: true, fehlvorstellung: null };
  }
  const f = (a.typischeFehler ?? []).find((t) => gleicheMenge(I, menge(t.werte.map((x) => liesFuer(a)(x, true)))));
  if (f) return { richtig: false, fehlvorstellung: f.fehlvorstellung };
  if (a.was === 'schnittpunkt') {
    // Vertauschte Koordinaten sind ein eigener Fehler; nur ein Punkt von zwei ebenso.
    if (soll.length && gleicheMenge(I.map((w) => ({ ...w, p: [w.p[1], w.p[0]] })), soll)) return { richtig: false, fehlvorstellung: 'fkt-xy-vertauscht' };
    if (soll.length === 2 && I.length === 1 && hat(soll, I[0])) return { richtig: false, fehlvorstellung: 'par-schnitt-einer' };
    return { richtig: false, fehlvorstellung: null };
  }
  if (soll.length === 2 && I.length === 1 && hat(soll, I[0])) return { richtig: false, fehlvorstellung: 'quad-loesung-vergessen' };
  if (soll.length && gleicheMenge(I.map(minus), soll)) return { richtig: false, fehlvorstellung: 'quad-loesung-vorzeichen' };
  return { richtig: false, fehlvorstellung: null };
}
export const NACHBESSERN_LOESUNGEN = {
  'lsg-lesen': 'Das kann ich nicht als Zahl lesen. Schreibe in jedes Feld eine Zahl, zum Beispiel 4, −2,5 oder 7/2. Das kostet dich keinen Versuch.',
  'lsg-doppelt': 'In beiden Feldern steht dieselbe Zahl. Gibt es nur eine Lösung, tippe auf „Nur eine Lösung“. Das kostet dich keinen Versuch.',
  'lsg-ausrechnen': 'Fast richtig: Der Wert stimmt. Fasse deine Lösung noch zusammen. Das kostet dich keinen Versuch.',
  'lsg-lesen-punkt': 'Das kann ich nicht als Punkt lesen. Schreibe in jedes Feld eine Zahl, die x-Koordinate links und die y-Koordinate rechts. Das kostet dich keinen Versuch.',
  'lsg-doppelt-punkt': 'Du hast zweimal denselben Punkt eingetragen. Gibt es nur einen Schnittpunkt, tippe auf „Nur ein Schnittpunkt“. Das kostet dich keinen Versuch.',
  'lsg-doppelt-nullstelle': 'In beiden Feldern steht dieselbe Zahl. Gibt es nur eine Nullstelle, tippe auf „Nur eine Nullstelle“. Das kostet dich keinen Versuch.',
};
const TIEF = ['₁', '₂'];
const KEINE = { nullstelle: 'keine Nullstelle', schnittpunkt: 'kein Schnittpunkt' };
const punktAus = (w) => `(${String(w).split('|').map((t) => t.trim() || '?').join('|')})`;
const alsText = (v, werte, was) => (werte.length === 0 ? KEINE[was] ?? 'keine Lösung'
  : was === 'schnittpunkt' ? (werte.length === 1 ? `S${punktAus(werte[0])}` : werte.map((w, i) => `S${TIEF[i]}${punktAus(w)}`).join('; '))
    : werte.length === 1 ? `${v} = ${werte[0]}` : werte.map((w, i) => `${v}${TIEF[i]} = ${w}`).join('; '));
// Die Eingabe als lesbarer Text (Lehrer-Dashboard, Auswertung).
export function loesungenText(a, e) {
  if (!e) return '';
  const anzahl = e.anzahl === 0 || e.anzahl === 1 ? e.anzahl : 2;
  return alsText(a.variable ?? 'x', Array.from({ length: anzahl }, (_, i) => String(e.werte?.[i] ?? '').trim() || '?'), a.was);
}
// Die Lösung als Text: „x₁ = −5; x₂ = 5“, „x = 3“, „S₁(1|3); S₂(2|0)“ oder „keine Lösung“.
export const loesungenLoesung = (a) => alsText(a.variable ?? 'x', a.loesungen ?? [], a.was);
// Die richtige Eingabe (Tests, Prüfer).
export const musterLoesungen = (a) => ({ anzahl: a.loesungen.length, werte: [...a.loesungen] });
