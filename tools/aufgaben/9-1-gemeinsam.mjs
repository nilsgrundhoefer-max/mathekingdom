// Gemeinsame Bausteine für Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078).
// Fragerunde mit Nils (2026-12-02): F hat immer ein Bild und rechnet mit natürlichen Zahlen (Quadratzahlen bis 15², Kubikzahlen bis 5³,
// Zehnerpotenzen bis 10⁶). G rechnet mit ganzen Zahlen und negativer Basis, Quadratzahlen bis 20², negative Hochzahlen nur bei 10.
// M nimmt Dezimalzahlen und Brüche dazu und rechnet rückwärts. E rechnet mit Variablen, mehrschrittig, sucht Fehler und begründet.
// Kein Taschenrechner. Die Wurzel ist immer positiv. Wurzeln stehen im Text mit Wurzelzeichen: „√50“, „√(9⁄16)“, „∛27“, „⁴√16“.
//
// Nachweise (tools/pruefe-wurzeln9.mjs rechnet jeden nach, genau und ohne Kommazahlen des Rechners):
// - wert { term }: Die Lösung (Zahl, Term oder richtige Antwort) hat den Wert des Terms.
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung; mit den Lösungen der Lücken eingesetzt stimmt sie.
// - zwischen { term }: Die Lücken a und b sind die ganzen Zahlen direkt unter und über dem Term.
// - runden { term, stellen }: Die Lösung ist der Term, auf so viele Stellen nach dem Komma gerundet.
// - form { welche }: Die Lücken a (Vorzahl) und hoch (Hochzahl) sind wissenschaftlich (1 ≤ a < 10) oder technisch (Hochzahl durch 3 teilbar).
// - urteil { von, behauptet }: „Stimmt.“ ist genau dann richtig, wenn von = behauptet; sonst nennt die richtige Antwort den Wert von `von`.
// - aussagen: Jede Antwort ist eine Aussage; sie ist genau dann richtig, wenn sie stimmt.
// - paare: Links und rechts hat jedes Paar denselben Wert.
// - heron { a }: Die Tabelle folgt dem Heron-Verfahren für die Wurzel aus a.
// - frei { grund }: nur, wo sich nichts nachrechnen lässt.

import { sechs, zahl, dezimal, luecken, auswahl, opt, term, tabelle, zuordnen, Z, zz, wahl, mische, kind, B, h1, h2, h3, hoch, beispielVerraet, fz } from '../werkzeug.mjs';

export { zahl, dezimal, luecken, auswahl, opt, term, tabelle, zuordnen, Z, zz, wahl, mische, kind, B, hoch, fz };

// Hilfen: F und G Tipp, Beispiel, Lösungsschritt; M Tipp und Lösungsschritt (H('M', tipp, schritt)); E nur der Tipp.
// Das Beispiel darf eine Liste sein: Es gilt das erste, das die Aufgabe nicht vorrechnet.
export const H = (niveau, tipp, beispiel, schritt) => (niveau === 'F' || niveau === 'G' ? h3(tipp, beispiel, schritt) : niveau === 'M' ? h2(tipp, schritt ?? beispiel) : h1(tipp));
export function S(lernziel, niveau, plaetze) {
  sechs(lernziel, niveau, plaetze.map((p) => () => {
    const a = p();
    if (!a) return a;
    // Zuordnen: Der Nachweis nennt jedes Paar als Gleichung (die allgemeine Prüfung sucht die Zahlen jedes Paars darin).
    if (a.format === 'zuordnen') a.nachweis = (a.nachweis ?? []).map((n) => (n.art === 'paare' ? { ...n, zeilen: a.paare.map((p) => `${p.links} = ${p.rechts}`) } : n));
    const b = a.hilfen?.beispiel;
    if (Array.isArray(b)) a.hilfen = { ...a.hilfen, beispiel: b.find((x) => !beispielVerraet({ ...a, hilfen: { ...a.hilfen, beispiel: x } })) ?? b[0] };
    return a;
  }));
}

// ---------- Zahlen als Text ----------
export const MINUS = '−';
// Ganze Zahl mit Minuszeichen und Tausenderlücke: zt(-1200) ist „−1200“, zt(320000) ist „320 000“.
export const zt = (n) => (n < 0 ? MINUS + fz(-n) : fz(n));
// Dezimalzahl aus ganzer Zahl und Stellen: dz(49, 2) ist „0,49“, dz(-325, 1) ist „−32,5“. Endnullen fallen weg.
export function dz(z, stellen = 0) {
  const neg = z < 0, a = String(Math.abs(z)).padStart(stellen + 1, '0');
  let ganz = a.slice(0, a.length - stellen), nach = stellen ? a.slice(-stellen) : '';
  nach = nach.replace(/0+$/, '');
  return `${neg ? MINUS : ''}${fz(Number(ganz))}${nach ? `,${nach}` : ''}`;
}
// Potenz als Text: pt(2, 5) ist „2⁵“, pt(-3, 2) ist „(−3)²“, pt(10, -3) ist „10⁻³“.
export const pt = (b, e) => `${b < 0 ? `(${zt(b)})` : String(b)}${e < 0 ? '⁻' : ''}${hoch(Math.abs(e))}`;
// Wurzel als Text: w(50) ist „√50“, w('9⁄16') ist „√(9⁄16)“, w(27, 3) ist „∛27“, w(16, 4) ist „⁴√16“.
export const w = (r, n = 2) => { const t = String(r), innen = /^\d+$/.test(t) ? t : `(${t})`; return n === 2 ? `√${innen}` : n === 3 ? `∛${innen}` : `${hoch(n)}√${innen}`; };
// k√r als Text, ohne Vorzahl 1: kw(5, 2) ist „5√2“, kw(1, 3) ist „√3“.
export const kw = (k, r) => (k === 1 ? `√${r}` : k === -1 ? `${MINUS}√${r}` : `${zt(k)}√${r}`);
// Bruch mit Bruchstrich.
export const br = (z, n) => `${z}⁄${n}`;
export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
// Größte Quadratzahl als Faktor: zerlege(50) ist [5, 2] (50 = 5² · 2).
export function zerlege(n) { let k = 1; for (let i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i; return [k, n / (k * k)]; }
export const quadratfrei = (n) => zerlege(n)[0] === 1;
export const QUADRATFREI = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];

// ---------- Nachweise ----------
export const WERT = (t) => [{ art: 'wert', term: String(t) }];
export const RG = (...zeilen) => [{ art: 'rechnung', zeilen }];
export const ZW = (t) => [{ art: 'zwischen', term: String(t) }];
export const RU = (t, stellen) => [{ art: 'runden', term: String(t), stellen }];
export const FORM = (welche, ...zeilen) => [{ art: 'form', welche }, ...(zeilen.length ? RG(...zeilen) : [])];
export const UR = (von, behauptet) => [{ art: 'urteil', von: String(von), behauptet: String(behauptet) }];
export const AUSSAGEN = [{ art: 'aussagen' }];
export const PAARE = [{ art: 'paare' }];
export const HERON = (a) => [{ art: 'heron', a }];
export const FREI = (grund) => [{ art: 'frei', grund }];

// ---------- Bausteine ----------
const ohneDoppelte = (optionen) => { const g = new Set(); return optionen.filter((o) => !g.has(o.text) && g.add(o.text)); };
// Lücke: [Lösung, [[Fehlerwert, Fehlvorstellung]]]; doppelte und richtige Fehlerwerte fallen weg.
// Ein Fehlerwert mit Nachkommastellen steht als Text mit Komma da („4,5“), wie das Kind ihn tippt.
const komma = (x) => (typeof x === 'number' && !Number.isInteger(x) ? String(Number(x.toFixed(6))).replace('.', ',') : x);
export const lk = (loesung, fehler = []) => { const g = new Set([String(loesung)]); return [loesung, fehler.map(([x, fv]) => [komma(x), fv]).filter(([x, fv]) => x != null && fv && !g.has(String(x)) && g.add(String(x))).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }))]; };
// Zahl als Lösung: ganze Zahl (Zahl) oder Dezimalzahl (Text mit Komma). Fehler als [[Wert, Fehlvorstellung]].
export function zl(text, loesung, fehler, hilfen, extra) {
  const g = new Set([String(loesung)]), f = (fehler ?? []).map(([x, fv]) => [komma(x), fv]).filter(([x, fv]) => x != null && fv && !g.has(String(x)) && g.add(String(x)));
  if (typeof loesung === 'number' && f.every(([x]) => typeof x === 'number')) return zahl(text, loesung, f.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })), hilfen, extra);
  const txt = (x) => (typeof x === 'number' ? `${x < 0 ? MINUS : ''}${String(Math.abs(x)).replace('.', ',')}` : String(x));
  return dezimal(text, txt(loesung), f.map(([x, fv]) => [txt(x), fv]), hilfen, extra);
}
// Auswahl mit genau einer richtigen Antwort, die Fehler als [[Text, Fehlvorstellung]]. Weniger als drei Antworten: null.
export function wahl1(text, richtig, falsche, hilfen, extra) {
  const o = ohneDoppelte([opt(String(richtig), true), ...falsche.filter(([x]) => x != null && String(x) !== String(richtig)).map(([x, fv]) => opt(String(x), false, fv))]);
  if (o.length < 3) return null;
  return auswahl(text, o, hilfen, extra);
}
// Aussagen ankreuzen: [[Aussage, stimmt, Fehlvorstellung]].
export function aussagen(text, liste, hilfen, extra = {}) {
  const o = ohneDoppelte(liste.map(([x, ok, fv]) => opt(x, ok, ok ? undefined : fv)));
  const r = o.filter((x) => x.richtig).length;
  if (o.length < 3 || r < 1) return null;
  return auswahl(text, o, hilfen, { ...extra, ...(r > 1 ? { mehrfach: true } : {}), nachweis: AUSSAGEN });
}
// Fehlersuche: „Tom rechnet: √9 + √16 = √25 = 5.“ Antworten: „Stimmt.“ oder „Stimmt nicht. Richtig ist 7.“
export function urteil(text, von, behauptet, richtigWert, stimmt, fvStimmt, falsche, hilfen, extra = {}) {
  const nein = (x) => `Stimmt nicht. Richtig ist ${x}.`;
  const f = falsche.filter(([x]) => x != null && String(x) !== String(richtigWert) && String(x) !== String(behauptet));
  const o = ohneDoppelte(stimmt ? [opt('Stimmt.', true), ...f.map(([x, fv]) => opt(nein(x), false, fv))]
    : [opt(nein(richtigWert), true), opt('Stimmt.', false, fvStimmt), ...f.map(([x, fv]) => opt(nein(x), false, fv))]);
  if (o.length < 3) return null;
  // Bei „Stimmt.“ bekommt die richtige Antwort einen kurzen Grund (tools/begruende.mjs): die geprüfte Gleichung.
  return auswahl(text, o, hilfen, { ...extra, nachweis: [{ ...UR(von, behauptet)[0], ...(stimmt ? { stimmt: true, behauptung: `${von} = ${behauptet}` } : {}) }] });
}
export const rechnet = (name, rechnung) => Z(`${name} rechnet: ${rechnung}.`, 'Beurteile die Rechnung.');
// Term mit Wurzel in der Term-Eingabe (Taste √). `form`: ohne Angabe muss der Term fertig vereinfacht sein.
export const wterm = (text, loesung, fehler, hilfen, extra = {}) => term(text, loesung, extra.variablen ?? [], fehler, hilfen, { wurzel: true, ...extra, variablen: undefined });
