// Gemeinsame Bausteine für Klasse 9, Kapitel 4 „Satz des Pythagoras“ (ADR 0081).
// Fragerunde mit Nils (2026-12-03): F hat immer ein Bild, der rechte Winkel liegt bei C, die Seiten heißen a, b und c; gesucht ist meist
// die Hypotenuse, die Formel steht als Lückentext da. G sucht auch die Kathete, das Dreieck ist gedreht. M hat andere Seitennamen,
// Dezimalzahlen und zwei Schritte. E findet Teildreiecke selbst, rechnet mit Variablen, sucht Fehler und begründet.
// Taschenrechner: F und G rechnen ohne ihn, nur mit pythagoreischen Zahlen (3-4-5, 5-12-13, 8-15-17 und Vielfache, auf G auch 1,5-2-2,5).
// Auf M und E ist er erlaubt (`taschenrechner: true`, im Dashboard das Band „Taschenrechner erlaubt“); gerundet wird auf eine Stelle nach
// dem Komma. Bei einem Schritt zählt nur der genau gerundete Wert, bei mehreren Schritten gilt 0,1 daneben als richtig (`toleranz`),
// und im Auftrag steht „Runde erst am Ende“.
//
// Bilder: die maßstabsgetreue Figur (Bildart „figur“, neu mit gefärbten Flächen für die Quadrate über den Seiten), das Karogitter
// (Koordinatensystem, Quadrate zum Auszählen) und der Körper im Schrägbild (neu mit Strecken, Hilfspunkten und Hilfsdreieck).
//
// Nachweise (tools/pruefe-pythagoras9.mjs misst und rechnet jeden nach):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung; mit den Lösungen der Lücken eingesetzt stimmt sie genau.
// - wert { term, luecke? }: Die Lösung hat genau den Wert des Terms (auch mit Wurzel).
// - runden { term, stellen, luecke? }: Die Lösung ist der Term, auf so viele Stellen nach dem Komma gerundet.
// - dreieck { ecken, recht }: Das Dreieck der Figur hat seinen rechten Winkel bei `recht` (oder keinen: recht = null).
// - mass { a, b, luecke? }: Die Strecke ab der Figur ist so lang wie die Lösung (im Maßstab der angeschriebenen Längen und Flächen).
// - quadrat { ecken, luecke? }: Der Flächeninhalt des Vielecks der Figur ist die Lösung.
// - umfang { ecken, luecke? }, inhalt { ecken, luecke? }: Umfang und Flächeninhalt eines Vielecks der Figur.
// - abstand { p, q, luecke? }: Entfernung zweier Punkte im Koordinatensystem.
// - gitterquadrat { figur, luecke? }: Flächeninhalt einer Gitterfigur in Kästchen.
// - koerper { von, bis, luecke? }: Länge der Strecke im Körper, aus seinen Maßen gerechnet.
// - tripel { zahlen, recht }: a² + b² = c² gilt (nicht) für die drei Zahlen; „Ja“ oder „Nein“ in der richtigen Antwort passt dazu.
// - art { zahlen, was }: Das Dreieck mit diesen Seiten ist rechtwinklig, spitzwinklig oder stumpfwinklig.
// - urteil { behauptet, term }: „Stimmt.“ ist genau dann richtig, wenn der behauptete Wert der Term ist.
// - aussagen, paare, frei { grund }.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, B, Er, er, L, figur, n2t, kn, cm, L1, rund,
  aw, aussagen, AUFTRAG_AUSSAGEN, urteil, drehe, spiegle, verschiebe, skaliere, pt, kt, abst, dreieckSss, dreieckWsw } from './9-3-gemeinsam.mjs';
import { term } from '../werkzeug.mjs';

export { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, B, Er, er, L, figur, n2t, kn, cm, L1, rund,
  aw, aussagen, AUFTRAG_AUSSAGEN, urteil, drehe, spiegle, verschiebe, skaliere, pt, kt, abst, dreieckSss, dreieckWsw, term };

// ---------- Fehlvorstellungen ----------
export const WE = 'pyth-wurzel-einzeln', HY = 'pyth-hypotenuse-falsch', KA = 'pyth-kathete-addiert', VD = 'pyth-verdoppelt', WV = 'pyth-wurzel-vergessen',
  OR = 'pyth-ohne-rechten-winkel', GG = 'pyth-ganze-grundseite', FD = 'pyth-flaechendiagonale', KO = 'pyth-koord-addiert';
export const SS = 'sach-schritt-vergessen', UF = 'umfang-flaeche-verwechselt', RA = 'runden-abschneiden', FG = 'falsch-gerundet', SF = 'sach-frage-verfehlt', FV = 'formel-verwechselt';

// ---------- Zahlen ----------
// Pythagoreische Zahlen [Kathete, Kathete, Hypotenuse]. F: Quadratzahlen bis 15² (und Zehnerzahlen), G: bis 20² und ,5-Zahlen.
export const TRIPEL_F = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
export const TRIPEL_G = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
export const TRIPEL_KOMMA = [[1.5, 2, 2.5], [2.5, 6, 6.5], [4.5, 6, 7.5], [7.5, 10, 12.5], [3.5, 12, 12.5]];
// Für Bilder: Dreiecke, die nicht zu schmal sind.
export const TRIPEL_BILD = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [20, 21, 29], [15, 20, 25], [10, 24, 26]];
export const TRIPEL_ALLE = [...TRIPEL_G, [7, 24, 25], [20, 21, 29], [15, 20, 25], [10, 24, 26], [9, 40, 41], [12, 35, 37]];
export const hyp = (a, b) => Math.hypot(a, b);
export const kat = (c, a) => Math.sqrt(c * c - a * a);
// Auf eine Stelle nach dem Komma gerundet (kaufmännisch, ohne Rechnerfehler bei ,x5).
export const r1 = (x, st = 1) => (Number.isFinite(x) ? Math.round(x * 10 ** st + 1e-7) / 10 ** st : null);
// Abgeschnitten statt gerundet; null, wenn es dasselbe ist.
export const ab1 = (x, st = 1) => { const a = Math.floor(x * 10 ** st + 1e-7) / 10 ** st; return a === r1(x, st) ? null : a; };
// Liegt x deutlich neben einer Rundungsgrenze? (Sonst entscheidet die dritte Stelle, und Zwischenrunden kippt das Ergebnis.)
export const klar = (x, st = 1) => { const f = Math.abs(((x * 10 ** st) % 1) - 0.5); return f > 0.06; };
export const istGanz = (x) => Math.abs(x - Math.round(x)) < 1e-9;
export const quad = (x) => rund(x * x, 4);
export const RUNDE = 'Runde auf eine Stelle nach dem Komma.';
export const ENDE = 'Runde erst am Ende auf eine Stelle nach dem Komma.';
// Taschenrechner erlaubt (M und E).
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);
// Mehrere Schritte: 0,1 daneben gilt als richtig. Ohne Namen gilt es für die Zahl, sonst für die genannten Lücken.
export const TOL = (a, namen) => { if (!a) return a; if (namen) { for (const n of namen) a.luecken[n] = { ...a.luecken[n], toleranz: 0.1 }; } else a.toleranz = 0.1; return TR(a); };
// Ein typischer Fehler darf nicht in der Toleranz der Lösung liegen: fern(x, lösung) gibt x oder null.
export const fern = (x, loesung, weit = 0.25) => (x == null || !Number.isFinite(x) || x <= 0 || Math.abs(x - loesung) < weit ? null : x);

// ---------- Nachweise ----------
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const WERT = (t, luecke) => ({ art: 'wert', term: String(t), ...(luecke ? { luecke } : {}) });
export const RU = (t, luecke, stellen = 1) => ({ art: 'runden', term: String(t), stellen, ...(luecke ? { luecke } : {}) });
export const DR = (ecken, recht) => ({ art: 'dreieck', ecken, recht });
export const MASS = (a, b, luecke) => ({ art: 'mass', a, b, ...(luecke ? { luecke } : {}) });
export const QU = (ecken, luecke) => ({ art: 'quadrat', ecken, ...(luecke ? { luecke } : {}) });
export const UMF = (ecken, luecke) => ({ art: 'umfang', ecken, ...(luecke ? { luecke } : {}) });
export const INH = (ecken, luecke) => ({ art: 'inhalt', ecken, ...(luecke ? { luecke } : {}) });
export const ABST = (p, q, luecke) => ({ art: 'abstand', p, q, ...(luecke ? { luecke } : {}) });
export const GQ = (f, luecke) => ({ art: 'gitterquadrat', figur: f, ...(luecke ? { luecke } : {}) });
export const KOE = (von, bis, luecke) => ({ art: 'koerper', von, bis, ...(luecke ? { luecke } : {}) });
export const TRI = (zahlen, recht) => ({ art: 'tripel', zahlen, recht });
export const ART = (zahlen, was) => ({ art: 'art', zahlen, was });
export const URT = (behauptet, t) => ({ art: 'urteil', behauptet: String(behauptet), term: String(t) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Figuren ----------
const RZ = (x) => Math.round(x * 1000) / 1000;
// Rechtwinkliges Dreieck: rechter Winkel bei r, die Kathete r–p läuft nach rechts (Länge kw), die Kathete r–q nach oben (Länge ks).
// Mit den Namen A, B, C liegt der rechte Winkel bei C, es gilt b = AC = kw und a = BC = ks, und A, B, C laufen gegen den Uhrzeigersinn.
export function rw(kw, ks, [p, q, r] = ['A', 'B', 'C'], { dreh = 0, spiegel = false } = {}) {
  let E = { [p]: [kw, 0], [q]: [0, ks], [r]: [0, 0] };
  if (spiegel) E = spiegle(E);
  if (dreh) E = drehe(E, dreh);
  return E;
}
// Maß an einer Strecke: Zahl mit Einheit oder gesucht (Text wie „c“ oder „x“).
export const M = (a, b, wert, e = 'cm', o = {}) => [a, b, typeof wert === 'number' ? cm(wert, e) : wert, typeof wert === 'number' ? o : { frage: true, ...o }];
export const RECHT = (s, a, b) => [s, a, b, { wert: 90 }];
export const WI = (s, a, b, wert) => [s, a, b, typeof wert === 'number' ? { wert } : { n: wert, frage: true }];
// Dreieck als Bild. ecken: die drei Namen; recht: Ecke mit dem Zeichen für den rechten Winkel; seiten: { 'AB': 'c' } Namen an den Seiten;
// masse: [M(…)]; dazu weitere Punkte, Linien, Winkel und Flächen.
export function dreieck(E, { ecken = Object.keys(E).slice(0, 3), recht = null, seiten = {}, masse = [], winkel = [], linien = [], flaechen = [], versteckt = [], ohneName = [], pos, titel } = {}) {
  const [a, b, c] = ecken, n = (x, y) => seiten[x + y] ?? seiten[y + x];
  const rest = (x) => ecken.filter((y) => y !== x), gleich = (m, x, y) => (m[0] === x && m[1] === y) || (m[0] === y && m[1] === x);
  // Der Name einer Seite steht in ihrer Mitte (wie ein Maß). Hat die Seite auch eine Länge, steht dort „a = 3 cm“.
  const mitNamen = masse.map((m) => (n(m[0], m[1]) && !m[3]?.frage ? [m[0], m[1], `${n(m[0], m[1])} = ${m[2]}`, m[3] ?? {}] : m));
  const nurNamen = [[a, b], [b, c], [c, a]].filter(([x, y]) => n(x, y) && !masse.some((m) => gleich(m, x, y))).map(([x, y]) => [x, y, n(x, y), {}]);
  return figur({ punkte: E, linien: [[a, b, {}], [b, c, {}], [c, a, {}], ...linien],
    masse: [...mitNamen, ...nurNamen], winkel: [...(recht ? [RECHT(recht, ...rest(recht))] : []), ...winkel], flaechen, versteckt, ohneName, pos, titel });
}
// Quadrat über der Strecke pq, auf der Seite, die vom Punkt `gegen` weg zeigt. Liefert die zwei neuen Ecken und die Fläche.
export function quadratUeber(E, p, q, gegen, name, t, o = {}) {
  const P = E[p], Q = E[q], G = E[gegen], d = [Q[0] - P[0], Q[1] - P[1]];
  let nv = [-d[1], d[0]];
  if (nv[0] * (G[0] - P[0]) + nv[1] * (G[1] - P[1]) > 0) nv = [-nv[0], -nv[1]];
  const n1 = `${name}1`, n2 = `${name}2`;
  return { punkte: { [n1]: [RZ(Q[0] + nv[0]), RZ(Q[1] + nv[1])], [n2]: [RZ(P[0] + nv[0]), RZ(P[1] + nv[1])] }, flaeche: { ecken: [p, q, n1, n2], ...(t ? { t } : {}), ...o } };
}
// Das Dreieck mit den drei Quadraten über seinen Seiten. texte: { 'BC': '9 cm²', 'AC': '16 cm²', 'AB': '?' }; ein Text mit „?“ oder ein
// einzelner Buchstabe mit ² gilt als gesucht, wenn er in `gesucht` steht.
export function pythFigur(E, recht, texte, { gesucht = [], seiten = {}, masse = [] } = {}) {
  const ecken = Object.keys(E).slice(0, 3), paare = [[ecken[0], ecken[1], ecken[2]], [ecken[1], ecken[2], ecken[0]], [ecken[2], ecken[0], ecken[1]]];
  const punkte = { ...E }, flaechen = [], versteckt = [];
  paare.forEach(([p, q, g], i) => {
    if (!(p + q in texte) && !(q + p in texte)) return;
    const t = texte[p + q] ?? texte[q + p];
    const qd = quadratUeber(E, p, q, g, `Q${i}`, t ?? undefined, { farbe: i, ...(gesucht.includes(p + q) || gesucht.includes(q + p) ? { frage: true } : {}) });
    Object.assign(punkte, qd.punkte); versteckt.push(...Object.keys(qd.punkte)); flaechen.push(qd.flaeche);
  });
  return dreieck(punkte, { ecken, recht, seiten, masse, flaechen, versteckt });
}
// Fläche als Text: „25 cm²“.
export const fl = (x, e = 'cm') => `${n2t(x)} ${e}²`;

// ---------- Karogitter und Koordinatensystem ----------
export const gitter = (b, h, teile) => B.gitter({ b, h, ...teile });
export const strecke = (a, b, stil, n) => ({ ...(n ? { n } : {}), a, b, art: 'strecke', ...(stil ? { stil } : {}) });
// Koordinatensystem mit den Punkten P und Q (Namen n1, n2). hilfe: das rechtwinklige Hilfsdreieck ist eingezeichnet.
// Mit negativen Koordinaten liegt der Nullpunkt in der Mitte (vier Quadranten).
export function koordBild(punkte, { hilfe = false, linien = [], verbinden = [[0, 1]], masse = false } = {}) {
  const xs = punkte.map((p) => p[1][0]), ys = punkte.map((p) => p[1][1]);
  const neg = Math.min(...xs, ...ys) < 0;
  const x0 = neg ? Math.min(-2, Math.min(...xs) - 1) : 0, y0 = neg ? Math.min(-2, Math.min(...ys) - 1) : 0, x1 = Math.max(...xs) + 1, y1 = Math.max(...ys) + 1;
  const g = { b: x1 - x0, h: y1 - y0, achsen: true, ...(neg ? { ursprung: [-x0, -y0] } : {}), punkte: punkte.map(([n, p]) => pt(n, p)), linien: [...verbinden.map(([i, j]) => strecke(punkte[i][1], punkte[j][1])), ...linien] };
  if (hilfe) {
    const [, p] = punkte[0], [, q] = punkte[1], e = [q[0], p[1]];
    g.linien.push(strecke(p, e, 'hilfs'), strecke(e, q, 'hilfs'));
    g.rechte = [{ p: e, u: [p[0] - e[0], 0], v: [0, q[1] - e[1]] }];
    if (masse) g.texte = [{ x: (p[0] + e[0]) / 2, y: p[1] - 0.45, t: String(Math.abs(q[0] - p[0])) }, { x: e[0] + (q[0] > p[0] ? 0.45 : -0.45), y: (e[1] + q[1]) / 2, t: String(Math.abs(q[1] - p[1])) }];
  }
  const { b, h, ...teile } = g;
  return gitter(b, h, teile);
}

// ---------- Körper ----------
// Quader mit Länge a (nach rechts), Tiefe b (nach hinten) und Höhe c. Ecken unten ABCD (vorne links beginnend), oben EFGH.
export const quader = (a, b, c, o = {}) => ({ art: 'koerper', form: 'quader', a, b, c, namen: true, ...o });
// Quadratische Pyramide mit der Grundkante a und der Höhe h. Ecken ABCD und Spitze S; M ist der Mittelpunkt der Grundfläche.
export const pyramide = (a, h, o = {}) => ({ art: 'koerper', form: 'pyramide', n: 4, r: RZ(a / Math.SQRT2), h, namen: true, ...o });
// Strecke im Körper: gesucht (Text wie „d“) oder mit Länge.
export const KS = (von, bis, wert, e = 'cm', o = {}) => ({ von, bis, ...(wert == null ? {} : typeof wert === 'number' ? { t: cm(wert, e) } : { t: wert, frage: true }), ...o });
export const KM = (von, bis, wert, e = 'cm', o = {}) => ({ von, bis, t: typeof wert === 'number' ? cm(wert, e) : wert, ...o });

// ---------- Bausteine ----------
// Zahl mit Taschenrechner, auf eine Stelle gerundet. fehler: [[Wert, Fehlvorstellung]] (ungerundet; gerundet wird hier).
export function zr(text, x, fehler, hilfen, extra = {}) {
  if (!klar(x)) return null;
  const l = r1(x), f = [...(fehler ?? []).map(([w, fv]) => [w == null ? null : fern(r1(w), l), fv]), [fern(ab1(x), l, 0.05), RA]];
  return TR(zl(text, L1(l), f, hilfen, extra));
}
// Dasselbe nach mehreren Schritten (Toleranz 0,1).
export function zrm(text, x, fehler, hilfen, extra = {}) {
  const l = r1(x), f = (fehler ?? []).map(([w, fv]) => [w == null ? null : fern(r1(w), l), fv]);
  return TOL(zl(text, L1(l), f, hilfen, extra));
}
// Lücke mit gerundeter Lösung.
export const lr = (x, fehler = []) => { const l = r1(x); return lk(L1(l), fehler.map(([w, fv]) => [w == null ? null : fern(r1(w), l), fv])); };
