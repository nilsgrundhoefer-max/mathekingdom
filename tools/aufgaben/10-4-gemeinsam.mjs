// Gemeinsame Bausteine für Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089).
// Fragerunde mit Nils (2026-12-04, „Alle wie empfohlen“):
// - 10 Lernziele: 4.1 Z1, Z2 (Zinsen); 4.2 J1, J2 (Zinseszinsen); 4.3 W1, W2 (Wachstum und Abnahme, Pflicht ab M); 4.4 L1, L2
//   (Exponentialgleichung und Logarithmus, Pflicht ab M); Abstecher H1 (Verdopplungszeit und Halbwertzeit); 4.5 P1 (Prüfungsaufgaben).
// - Staffel: F hat immer eine Tabelle oder ein Bild, rechnet mit den Faktoren 2, ½ und mit 10 % und bekommt q im Auftrag genannt.
//   G bildet q selbst und rechnet bis etwa 5 Schritte. M rechnet frei, auch rückwärts (Anfangswert, q über die n-te Wurzel).
//   E verknüpft mehrere Schritte, vergleicht zwei Entwicklungen, sucht Fehler und begründet.
// - Formel: Geld Kₙ = K₀ · qⁿ, Wachstum Bₙ = B₀ · qⁿ. Keine Funktionsschreibweise.
// - Logarithmus erst ab M: ohne Taschenrechner einfache Werte (log₂(8) = 3), mit Taschenrechner n = log(c) : log(q). F und G lösen
//   Exponentialgleichungen durch Probieren oder mit einer Tabelle. Keine Logarithmengesetze, keine Gleichung mit zwei Potenzen.
// - Taschenrechner ab F, sobald Potenzen oder Logarithmen gerechnet werden (`taschenrechner: true`). Geld wird auf Cent gerundet, sonst auf
//   eine Stelle nach dem Komma, Anzahlen auf ganze Zahlen. Wo „Runde …“ steht, gilt eine Einheit der letzten Stelle daneben als richtig
//   (`toleranz`). Bei „zum ersten Mal“ zählt das volle Jahr.
// - Wörter: exponentielles Wachstum, exponentielle Abnahme, Wachstumsfaktor, Verdopplungszeit, Halbwertzeit ab F; Abnahmefaktor,
//   Anfangsbestand, lineares Wachstum, Exponentialgleichung ab G; Logarithmus ab M. Nie „Wachstumsrate“.
//
// Nachweise (tools/pruefe-exponential10.mjs rechnet jeden nach, mit tools/exp10.mjs und ohne etwas aus den Erzeugern):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung (auch mit „≈“); mit den Lösungen der Lücken eingesetzt stimmt sie.
// - wert { term, stellen?, luecke? }: Die Lösung (Zahl, Lücke oder richtige Antwort) hat den Wert des Terms, auf `stellen` gerundet.
// - schwelle { b0, q, ziel, strikt?, luecke? }: Die Lösung ist die kleinste ganze Zahl n ≥ 1, für die b0 · qⁿ das Ziel erreicht
//   (bei q > 1 mindestens, bei q < 1 höchstens; mit strikt: mehr als oder weniger als).
// - ablesen { x, kurve?, luecke? } und { y, kurve?, luecke? }: Der Wert der Kurve im Bild an der Stelle x, oder die Stelle zum Wert y.
// - urteil { term, behauptet, stellen? }: „Stimmt.“ ist genau dann richtig, wenn der Term (gerundet) den behaupteten Wert hat.
// - art { was: 'linear' | 'exponentiell' | 'keins', werte }: Die Folge der Werte wächst linear (gleiche Differenz), exponentiell
//   (gleicher Quotient) oder gar nicht regelmäßig; die richtige Antwort nennt genau diese Art.
// - aussagen, paare, frei { grund }.

import { S as S9, H, Z, zz, wahl, mische, kind, luecken as lueckenRoh, zuordnen, wahl1, opt, auswahl, hoch } from './9-1-gemeinsam.mjs';
import { tabelle as tabelleRoh, L, zweiKinder, zahl as zahlRoh, dezimal } from '../werkzeug.mjs';
import { rechne, runde } from '../exp10.mjs';

export { H, Z, zz, wahl, mische, kind, zuordnen, wahl1, opt, auswahl, L, zweiKinder, rechne, runde };

// Jede Aufgabe trägt `taschenrechner`. Fehlt es, rechnet die Aufgabe ohne Taschenrechner.
export function S(lernziel, niveau, plaetze) {
  S9(lernziel, niveau, plaetze.map((p) => () => { const a = p(); if (a && a.taschenrechner == null) a.taschenrechner = false; return a; }));
}
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);

// ---------- Fehlvorstellungen ----------
export const FO = 'zins-faktor-ohne-eins', ZE = 'zins-statt-endkapital', ZV = 'zins-zeit-vergessen', ZM = 'zins-monate-ohne-zwoelf', ZT = 'zins-tage-365', ZL = 'zins-zinseszins-linear',
  PD = 'prozent-dezimal-stelle', PW = 'prozentsatz-als-prozentwert', GW = 'grundwert-prozentwert-vertauscht', AG = 'alter-grundwert', PP = 'prozentpunkte-prozent',
  SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', RA = 'runden-abschneiden', TZ = 'tabelle-falsche-zeile';
export const EL = 'exp-linear-gerechnet', EA = 'exp-abnahme-faktor', EN = 'exp-mal-n', ER = 'exp-rueckwaerts-mal', EW = 'exp-wurzel-geteilt', ES = 'exp-schwelle-abgerundet',
  LV = 'log-vertauscht', LG = 'log-geteilt', LB = 'log-basis-wert', HL = 'halbwert-linear', VP = 'verdopplung-hundert-durch-p', LE = 'linear-exponentiell-verwechselt';

// ---------- Zahlen als Text ----------
export const MINUS = '−';
const gruppe = (ganz) => (ganz.length >= 5 ? ganz.replace(/\B(?=(\d{3})+$)/g, ' ') : ganz);
// Zahl mit Komma, höchstens st Stellen, Endnullen fallen weg: zt(1234.5) ist „1234,5“, zt(12000) ist „12 000“.
export function zt(x, st = 4) {
  if (typeof x === 'string') return x;
  const r = runde(Math.abs(x), st), [g, n = ''] = String(r).includes('e') ? [r.toFixed(st)] : String(r).split('.');
  return `${x < 0 && r !== 0 ? MINUS : ''}${gruppe(g)}${n ? `,${n}` : ''}`;
}
// Geld: ganze Euro ohne Komma, sonst immer zwei Stellen: eu(2420) ist „2420 €“, eu(2318.5) ist „2318,50 €“.
export function geld(x) {
  const r = runde(x, 2);
  if (Number.isInteger(r)) return gruppe(String(r));
  const [g, n] = r.toFixed(2).split('.');
  return `${gruppe(g)},${n}`;
}
export const eu = (x) => `${geld(x)} €`;
export const pz = (p) => `${zt(p)} %`;
// Lösung, wie das Kind sie tippt: ganze Zahl als Zahl, sonst Text mit Komma (ohne Lücken).
export const LZ = (x, st = 4) => { const r = runde(x, st); return Number.isInteger(r) ? r : String(r).replace('.', ',').replace('-', MINUS); };
// Potenz als Text: pot('1,05', 8) ist „1,05⁸“.
export const pot = (b, e) => `${typeof b === 'number' ? zt(b) : b}${e < 0 ? '⁻' : ''}${hoch(Math.abs(e))}`;
export const q = (p) => runde(1 + p / 100, 6);
export const jahre = (n) => (n === 1 ? '1 Jahr' : `${n} Jahren`);
export const Jahre = (n) => (n === 1 ? '1 Jahr' : `${n} Jahre`);

// ---------- Texte zum Runden ----------
export const CENT = 'Runde auf Cent.';
export const EINE = 'Runde auf eine Stelle nach dem Komma.';
export const GANZ = 'Runde auf eine ganze Zahl.';
const RUNDSATZ = { 2: CENT, 1: EINE, 0: GANZ };
const TOL = { 2: 0.01, 1: 0.1, 0: 1 };

// ---------- Fehlerwerte ----------
// Ein Fehlerwert fällt weg, wenn er keine positive Zahl ist oder zu nah an der Lösung liegt (innerhalb der dreifachen Toleranz).
function fehlerliste(loesung, fehler, st, weit) {
  const g = new Set([String(LZ(loesung, st))]);
  return (fehler ?? []).map(([w, fv]) => [w == null || !Number.isFinite(w) || w <= 0 || Math.abs(runde(w, st) - runde(loesung, st)) <= weit + 1e-9 ? null : LZ(w, st), fv])
    .filter(([w, fv]) => w != null && fv && !g.has(String(w)) && g.add(String(w))).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
}
const alsZahl = (text, loesung, f, hilfen, extra) => (typeof loesung === 'number' && f.every((x) => typeof x.wert === 'number') ? zahlRoh(text, loesung, f, hilfen, extra) : dezimal(text, typeof loesung === 'number' ? String(loesung) : loesung, f, hilfen, extra));

// ---------- Bausteine ----------
// Genaue Zahl (ohne Runden). st: Stellen, auf die die Lösung höchstens geschrieben wird.
export function zg(text, x, fehler, hilfen, extra = {}, st = 2) {
  if (Math.abs(runde(x, st) - x) > 1e-7) throw new Error(`Die Lösung ${x} geht nicht auf ${st} Stellen auf: ${text}`);
  return alsZahl(text, LZ(x, st), fehlerliste(x, fehler, Math.max(st, 4), 0), hilfen, extra);
}
// Gerundete Zahl mit Taschenrechner: Der Auftrag bekommt den Satz zum Runden, eine Einheit der letzten Stelle daneben gilt.
export function zr(zeilen, x, st, fehler, hilfen, extra = {}) {
  const text = Z(...(Array.isArray(zeilen) ? zeilen : [zeilen]), RUNDSATZ[st]);
  return TR({ ...alsZahl(text, LZ(x, st), fehlerliste(x, fehler, st, 3 * TOL[st]), hilfen, extra), toleranz: TOL[st] });
}
// Lücke: g(x) genau, r(x, st) gerundet mit Toleranz.
export const g = (x, fehler = [], st = 2) => { if (Math.abs(runde(x, st) - x) > 1e-7) throw new Error(`Die Lücke ${x} geht nicht auf ${st} Stellen auf`); return { loesung: LZ(x, st), typischeFehler: fehlerliste(x, fehler, Math.max(st, 4), 0) }; };
export const r = (x, st, fehler = []) => ({ loesung: LZ(x, st), typischeFehler: fehlerliste(x, fehler, st, 3 * TOL[st]), toleranz: TOL[st] });
const setze = (a, werte) => { for (const [n, w] of Object.entries(werte)) a.luecken[n] = { loesung: w.loesung, typischeFehler: w.typischeFehler, ...(w.toleranz ? { toleranz: w.toleranz } : {}) }; return Object.values(werte).some((w) => w.toleranz) ? TR(a) : a; };
export const luecken = (text, werte, hilfen, extra) => setze(lueckenRoh(text, Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, [w.loesung, w.typischeFehler]])), hilfen, extra), werte);
export const tabelle = (text, kopf, zeilen, werte, hilfen, extra) => setze(tabelleRoh(text, kopf, zeilen, Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, [w.loesung, w.typischeFehler]])), hilfen, extra), werte);
// Auswahl mit genau einer richtigen Antwort: [[Text, Fehlvorstellung]] sind die falschen. Doppelte fallen weg.
export function aw(text, richtig, falsche, hilfen, extra) {
  const g2 = new Set([String(richtig)]);
  const o = [opt(String(richtig), true), ...falsche.filter(([x]) => x != null && !g2.has(String(x)) && g2.add(String(x))).map(([x, fv]) => opt(String(x), false, fv))];
  return o.length < 3 ? null : auswahl(text, o, hilfen, extra);
}
// Aussagen ankreuzen: [[Aussage, stimmt, Fehlvorstellung]].
export function aussagen(zeilen, liste, hilfen, extra = {}) {
  const g2 = new Set(), o = liste.filter(([x]) => !g2.has(x) && g2.add(x)).map(([x, ok, fv]) => opt(x, ok, ok ? undefined : fv));
  const n = o.filter((x) => x.richtig).length;
  if (o.length < 3 || n < 1) return null;
  return auswahl(Z(...zeilen, n > 1 ? 'Kreuze alle richtigen Aussagen an.' : 'Kreuze die richtige Aussage an.'), o, hilfen, { ...extra, ...(n > 1 ? { mehrfach: true } : {}), nachweis: [...(extra.nachweis ?? []), AUSSAGEN] });
}
// Fehlersuche: Antworten „Stimmt.“ oder „Stimmt nicht. Richtig sind …“. falsche: [[Wert, Fehlvorstellung]]; die Behauptung ist immer falsch.
// Mit extra.name („q“) heißt es „Richtig ist q = …“.
export function urteil(text, term, behauptet, richtig, st, einheit, fvStimmt, falsche, hilfen, extra = {}) {
  const { name, ...rest } = extra;
  extra = rest;
  const f = (x) => (einheit === '€' ? eu(x) : `${zt(runde(x, st))}${einheit ? ` ${einheit}` : ''}`), nein = (x) => (name ? `Stimmt nicht. Richtig ist ${name} = ${f(x)}.` : `Stimmt nicht. Richtig ${einheit === '€' || Math.abs(x - 1) > 1e-9 ? 'sind' : 'ist'} ${f(x)}.`);
  const g2 = new Set([f(richtig), f(behauptet)]);
  const o = [opt(nein(richtig), true), opt('Stimmt.', false, fvStimmt), ...falsche.filter(([x]) => x != null && Number.isFinite(x) && x > 0 && !g2.has(f(x)) && g2.add(f(x))).map(([x, fv]) => opt(nein(x), false, fv))];
  if (o.length < 3) return null;
  return auswahl(text, o, hilfen, { ...extra, nachweis: [...(extra.nachweis ?? []), { art: 'urteil', term: String(term), behauptet: LZ(behauptet, st), stellen: st }] });
}
// Heftaufgabe: Der Auftrag beginnt mit „Im Heft:“ und nennt Kontrollwerte als Lücken.
export const heft = (...zeilen) => Z(`Im Heft: ${zeilen[0]}`, ...zeilen.slice(1));

// ---------- Nachweise ----------
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const WERT = (term, o = {}) => ({ art: 'wert', term: String(term), ...o });
export const SCHW = (b0, qq, ziel, o = {}) => ({ art: 'schwelle', b0, q: qq, ziel, ...o });
export const ABL = (o) => ({ art: 'ablesen', ...o });
export const ART = (was, werte) => ({ art: 'art', was, werte });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Bilder ----------
// Wertetabelle als Bild: zwei Zeilen, links der Name. Ein „?“ ist das gesuchte Feld.
export const wtab = (oben, unten, n = null) => ({ art: 'wertetabellen', tabellen: [{ ...(n ? { n } : {}), zeilen: [oben.map((x) => (typeof x === 'number' ? zt(x) : x)), unten.map((x) => (typeof x === 'number' ? zt(x) : x))] }] });
export const wtabs = (...tabellen) => ({ art: 'wertetabellen', tabellen: tabellen.map(([n, oben, unten]) => ({ n, zeilen: [oben.map((x) => (typeof x === 'number' ? zt(x) : x)), unten.map((x) => (typeof x === 'number' ? zt(x) : x))] })) });
// Wachstumskurve (src/schueler/wachstumsbilder.js).
export const kurve = (x, y, kurven, o = {}) => ({ art: 'wachstum', x: { name: x[0], max: x[1], ...(x[2] ? { schritt: x[2] } : {}) }, y: { name: y[0], max: y[1], schritt: y[2], ...(y[3] ? { fein: y[3] } : {}) }, kurven, ...o });
// Säulendiagramm (wie in Klasse 5 Kapitel 1).
export const saeulen = (titel, einheit, max, schritt, werte, o = {}) => ({ art: 'saeulen', titel, einheit, max, schritt, ...o, saeulen: werte.map(([name, wert]) => ({ name, wert })) });

// ---------- Rechnen ----------
export const wachse = (b0, qq, n) => b0 * qq ** n;
// Kleinste ganze Zahl n ≥ 1, für die b0 · qⁿ das Ziel erreicht.
export function schwelle(b0, qq, ziel, strikt = false) {
  for (let n = 1; n <= 500; n++) { const w = b0 * qq ** n; if (qq > 1 ? (strikt ? w > ziel + 1e-9 : w >= ziel - 1e-9) : (strikt ? w < ziel - 1e-9 : w <= ziel + 1e-9)) return n; }
  return null;
}
export const lg = (c, b) => Math.log(c) / Math.log(b);
// Liegt x deutlich neben einer Rundungsgrenze der Stelle st?
export const klar = (x, st) => Math.abs(((Math.abs(x) * 10 ** st) % 1) - 0.5) > 0.08;
// Sparen: die drei Sätze, mit denen eine Zinseszins-Aufgabe beginnt.
export const an = (kn, K, p) => [`${kn} legt ${eu(K)} an.`, `Die Bank zahlt ${pz(p)} Zinsen im Jahr.`, 'Die Zinsen bleiben auf dem Konto.'];
