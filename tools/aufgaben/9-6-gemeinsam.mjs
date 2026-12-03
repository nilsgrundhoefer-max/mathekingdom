// Gemeinsame Bausteine für Klasse 9, Kapitel 6 „Kreis“ (ADR 0083).
// Fragerunde mit Nils (2026-12-03): F hat immer ein Bild, die Formel steht als Lückentext da, gerechnet wird mit ganzen Zahlen.
// G wechselt zwischen Radius und Durchmesser, rechnet mit Dezimalzahlen und rückwärts in gelenkten Schritten. M rechnet rückwärts frei,
// in zwei Schritten, mit gemischten Einheiten und in Sachaufgaben. E sucht Fehler, begründet und rechnet mit Variablen.
// π: F und G rechnen ohne Taschenrechner mit π ≈ 3,14 und runden Zahlen, das Ergebnis ist genau. M und E rechnen mit Taschenrechner
// und π-Taste (`taschenrechner: true`) und runden auf eine Stelle nach dem Komma; 0,1 daneben gilt als richtig (`toleranz`), und das
// Ergebnis mit π ≈ 3,14 gilt auch (`auch`), wenn es weiter weg liegt. Vielfache von π („25π cm²“) gibt es nur auf E.
//
// Bilder: das Vieleckbild aus Klasse 6 Kapitel 10 (Bildart „vieleck“), maßstäblich in der Einheit der Aufgabe. Neu sind der farbige
// Kreisbogen (`boegen`) und der Mittelpunktswinkel (`winkel`).
//
// Nachweise (tools/pruefe-kreis9.mjs rechnet und misst jeden nach, ohne etwas aus den Erzeugern zu benutzen):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung; mit den Lösungen der Lücken eingesetzt stimmt sie (auf F und G mit π = 3,14).
// - kreis { was, r?, d?, u?, A?, R?, alpha?, b?, mal?, luecke?, genau? }: Die Lösung ist diese Größe des Kreises, vom Prüfer selbst gerechnet.
// - figur { was: 'umfang' | 'inhalt', mal?, luecke? }: Umfang oder Flächeninhalt der Figur im Bild, vom Prüfer am Bild gemessen.
// - wert { term, luecke? }: Die Lösung hat den Wert des Terms (auf M und E gerundet).
// - urteil { behauptet, term }: „Stimmt.“ ist genau dann richtig, wenn der behauptete Wert der Term ist.
// - anteil { alpha }: Die richtige Antwort nennt den Anteil am Kreis, der zum Winkel gehört.
// - aussagen, paare, frei { grund }.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, Er, er, L, n2t, cm, L1, rund,
  aw, aussagen, AUFTRAG_AUSSAGEN, urteil } from './9-3-gemeinsam.mjs';
import { r1, TR } from './9-4-gemeinsam.mjs';
import { verbund } from './6-10-flaechen.mjs';

export { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, Er, er, L, n2t, cm, L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR };

// ---------- Fehlvorstellungen ----------
export const RD = 'radius-durchmesser', PV = 'pi-vergessen', UF = 'umfang-flaeche-verwechselt', HG = 'halbkreis-ganz', QD = 'kreis-quadrat-doppelt',
  PQ = 'kreis-pi-quadriert', AV = 'kreis-anteil-vergessen', A180 = 'kreis-anteil-180', RV = 'kreis-radien-vergessen', RDF = 'kreisring-differenz',
  WV = 'kreis-wurzel-vergessen', UP = 'kreis-u-durch-pi', IL = 'kreis-innere-linien', SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', EV = 'einheit-verlangt';

// ---------- Zahlen ----------
export const PI = Math.PI;
// Rechnung mit π ≈ 3,14 ohne Rechnerfehler: p3(10) ist 31,4.
export const p3 = (x) => rund(3.14 * x, 4);
export const MIT314 = 'Rechne mit π ≈ 3,14.';
export const RUNDE = 'Runde auf eine Stelle nach dem Komma.';
export const fl = (x, e = 'cm') => `${n2t(x)} ${e}²`;
export const grad = (x) => `${n2t(x)}°`;
// Zahl auf M und E: f rechnet mit dem übergebenen π. Lösung mit der π-Taste gerundet, das Ergebnis mit 3,14 gilt auch.
// fehler: [[Zahl oder Funktion von π, Fehlvorstellung]]; ein Fehler nahe an einer der beiden Lösungen fällt weg.
function piWert(f, fehler = []) {
  const l = r1(f(PI)), alt = r1(f(3.14));
  const fern = (w) => (w == null || !Number.isFinite(w) || w <= 0 || Math.abs(w - l) < 0.25 || Math.abs(w - alt) < 0.25 ? null : w);
  return { l, auch: Math.abs(alt - l) > 0.1 + 1e-9 ? [L1(alt)] : null, fehler: fehler.map(([g, fv]) => [fern(r1(typeof g === 'function' ? g(PI) : g)), fv]) };
}
export function zp(text, f, fehler, hilfen, extra = {}) {
  const w = piWert(f, fehler);
  return TR(zl(text, L1(w.l), w.fehler, hilfen, { toleranz: 0.1, ...(w.auch ? { auch: w.auch } : {}), ...extra }));
}
// Lücke auf M und E mit π: LP(f, fehler). lueckenP setzt Toleranz und „auch“ in die Lücke.
export const LP = (f, fehler) => ({ pi: piWert(f, fehler) });
const fuelle = (a, werte) => {
  for (const [n, w] of Object.entries(werte)) if (w?.pi) a.luecken[n] = { ...a.luecken[n], toleranz: 0.1, ...(w.pi.auch ? { auch: w.pi.auch } : {}) };
  return TR(a);
};
const roh = (werte) => Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, w?.pi ? lk(L1(w.pi.l), w.pi.fehler) : w]));
export const lueckenP = (text, werte, hilfen, extra) => fuelle(luecken(text, roh(werte), hilfen, extra), werte);
export const tabelleP = (text, kopf, zeilen, werte, hilfen, extra) => fuelle(tabelle(text, kopf, zeilen, roh(werte), hilfen, extra), werte);

// ---------- Nachweise ----------
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const KR = (was, geg, luecke, o = {}) => ({ art: 'kreis', was, ...geg, ...(luecke ? { luecke } : {}), ...o });
export const FIG = (was, luecke, o = {}) => ({ art: 'figur', was, ...(luecke ? { luecke } : {}), ...o });
export const WERT = (t, luecke) => ({ art: 'wert', term: String(t), ...(luecke ? { luecke } : {}) });
export const URT = (behauptet, t) => ({ art: 'urteil', behauptet: String(behauptet), term: String(t) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Bilder ----------
const RZ = (x) => Math.round(x * 1000) / 1000;
export const kp = (m, r, g) => [RZ(m[0] + r * Math.cos((g * Math.PI) / 180)), RZ(m[1] + r * Math.sin((g * Math.PI) / 180))];
const txt = (name, x, e, frage) => (frage ? { frage: true } : { text: name ? `${name} = ${cm(x, e)}` : cm(x, e) });
// Kreis mit Radius r (in der Einheit e). zeige: 'r', 'd' oder 'rd'; frage: 'r' oder 'd' (Fragezeichen statt Maß); namen: „r = 5 cm“ statt „5 cm“.
export function kreisBild(r, e = 'cm', { zeige = 'r', frage = null, namen = false, punkt = true } = {}) {
  const m = [r, r], masse = [];
  if (zeige.includes('d')) masse.push({ p: [0, r], q: [2 * r, r], ...txt(namen ? 'd' : null, 2 * r, e, frage === 'd'), linie: true, bei: zeige === 'rd' ? 0.26 : 0.3, seite: 1 });
  if (zeige.includes('r')) { const w = zeige === 'rd' ? 55 : 0; masse.push({ p: m, q: kp(m, r, w), ...txt(namen ? 'r' : null, r, e, frage === 'r'), linie: true, seite: 1, bei: 0.55 }); }
  return { art: 'vieleck', einheit: e, figuren: [{ teile: [{ m, r }] }], masse, ...(punkt ? { punkte: [{ p: m, n: 'M' }] } : {}) };
}
// Kreis auf dem Raster: ein Feld ist 1 Einheit breit, ringsum bleibt ein Feld frei.
export function rasterKreis(r, e = 'cm', { zeige = null } = {}) {
  const m = [r + 1, r + 1], masse = [];
  if (zeige === 'r') masse.push({ p: m, q: [m[0] + r, m[1]], linie: true });
  if (zeige === 'd') masse.push({ p: [1, m[1]], q: [m[0] + r, m[1]], linie: true });
  return { art: 'vieleck', einheit: e, raster: true, b: 2 * r + 2, h: 2 * r + 2, figuren: [{ teile: [{ m, r }] }], ...(masse.length ? { masse } : {}), punkte: [{ p: m, n: 'M' }] };
}
// Zwei Kreise nebeneinander (für Vergleiche), mit Namen A und B.
export function zweiKreise(r1_, r2_, e = 'cm', zeige = 'r') {
  const h = Math.max(r1_, r2_), m1 = [r1_, h], m2 = [RZ(2 * r1_ + Math.max(r1_, r2_) * 0.7 + r2_), h];
  const linie = (m, r) => (zeige === 'd' ? { p: [m[0] - r, m[1]], q: [m[0] + r, m[1]], text: cm(2 * r, e), linie: true, bei: 0.3, seite: -1 } : { p: m, q: [m[0] + r, m[1]], text: cm(r, e), linie: true, seite: 1 });
  return { art: 'vieleck', einheit: e, figuren: [{ n: 'A', teile: [{ m: m1, r: r1_ }] }, { n: 'B', teile: [{ m: m2, r: r2_ }] }], masse: [linie(m1, r1_), linie(m2, r2_)] };
}
// Kreisring: äußerer Radius R, innerer Radius r.
export function ringBild(R, r, e = 'cm', { namen = true, frage = null } = {}) {
  const m = [R, R];
  return { art: 'vieleck', einheit: e, figuren: [{ teile: [{ m, r: R }, { m, r, stil: 'loch' }] }],
    masse: [{ p: m, q: kp(m, R, 25), ...txt(namen ? 'R' : null, R, e, frage === 'R'), linie: true, seite: 1, bei: 0.5 + r / (2 * R) }, { p: m, q: kp(m, r, 205), ...txt(namen ? 'r' : null, r, e, frage === 'r'), linie: true, seite: 1, bei: 1.9 }], punkte: [{ p: m }] };
}
// Kreisausschnitt mit dem Radius r und dem Mittelpunktswinkel alpha, oben in der Mitte. Der ganze Kreis ist gestrichelt angedeutet (kreis: false lässt ihn weg).
// rText/winkelText/bogenText: true (Maß), 'frage' (Fragezeichen) oder false; flaeche: false färbt nicht (nur der Bogen zählt).
export function ausschnittBild(r, alpha, e = 'cm', { rText = true, winkelText = true, bogenText = false, bogen = null, kreis = true, namen = false, start = null } = {}) {
  const m = [r, r], von = start ?? 90 - alpha / 2, bis = von + alpha, masse = [], b = { art: 'vieleck', einheit: e };
  b.figuren = [{ teile: [...(kreis ? [{ m, r, stil: 'geist' }] : []), { m, r, von, bis }] }];
  if (rText) masse.push({ p: m, q: kp(m, r, von), ...txt(namen ? 'r' : null, r, e, rText === 'frage'), ...(alpha > 180 ? { seite: -1 } : {}) });
  if (masse.length) b.masse = masse;
  if (winkelText) b.winkel = [{ m, von, bis, r, ...(winkelText === 'frage' ? { frage: true } : { text: grad(alpha) }) }];
  if (bogenText || bogen != null) b.boegen = [{ m, r, von, bis, ...(bogenText === 'frage' ? { frage: true } : bogen != null ? { text: cm(bogen, e) } : {}) }];
  return b;
}
// Zusammengesetzte Figur: teile wie im Vieleckbild (Ecken oder Kreisteile mit m, r, von, bis; stil 'loch' für ein Loch).
// Wo zwei Teile aneinanderstoßen, wird der Rand zur gestrichelten Zerlegungslinie. masse: [mass(p, q, 'Text')].
export function figurBild(teile, masse = [], e = 'cm', { zerlegt = true, punkte = null } = {}) {
  const v = verbund(teile, { zerlegt });
  return JSON.parse(JSON.stringify({ art: 'vieleck', einheit: e, figuren: [{ teile: v.teile, umriss: v.umriss, ...(v.trenn.length ? { trenn: v.trenn } : {}) }], ...(masse.length ? { masse } : {}), ...(punkte ? { punkte } : {}) }));
}
export const mass = (p, q, x, e = 'cm', o = {}) => ({ p, q, ...(x == null ? { frage: true } : { text: typeof x === 'number' ? cm(x, e) : x }), ...o });
export const rechteck = (x, y, b, h) => ({ ecken: [[x, y], [x + b, y], [x + b, y + h], [x, y + h]] });
export const halb = (m, r, von, o = {}) => ({ m, r, von, bis: von + 180, ...o });
export const viertel = (m, r, von, o = {}) => ({ m, r, von, bis: von + 90, ...o });
