// Gemeinsame Bausteine für Klasse 9, Kapitel 3 „Ähnlichkeit“ (ADR 0080).
// Fragerunde mit Nils (2026-12-03): F arbeitet am Karogitter mit den Faktoren 2, 3 und 1⁄2 und zählt Kästchen. G nimmt Faktoren wie 1,5
// und 0,5, rechnet über „gleiches Verhältnis“ und entscheidet über die Winkel, ob zwei Figuren ähnlich sind. M stellt Verhältnisgleichungen
// auf und nutzt die Wörter Ähnlichkeitsfaktor, Streckzentrum und Strahlensatz. E rechnet mit Variablen, begründet, sucht Fehler und hat
// die Umkehrung des Strahlensatzes. Kein Taschenrechner, kein Satz des Pythagoras. Auf F und G sind die Ergebnisse ganz oder enden auf ,5,
// auf M haben sie höchstens eine Stelle nach dem Komma.
//
// Bilder: Karogitter (Bildart „gitter“) und die maßstabsgetreue Figur aus Klasse 7 (Bildart „figur“). Jede Länge, die an einer Figur
// steht, passt zu den Koordinaten; tools/pruefe-aehnlich9.mjs misst die Figur nach.
//
// Nachweise (tools/pruefe-aehnlich9.mjs):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung; mit den Lösungen der Lücken eingesetzt stimmt sie.
// - wert { term, luecke? }: Die Lösung (oder die Lücke) hat den Wert des Terms.
// - mass { a, b, luecke?, wort? }: Die Strecke ab in der Figur ist so lang wie die Lösung (gemessen im Maßstab der angeschriebenen Längen).
// - streckung { ecken, k, zentrum | anker, gesetzt }: Die Lösungspunkte im Gitter sind die Bilder der Ecken (ohne die gesetzten).
// - faktor { von, nach, luecke?, k? }: Die Gitterfigur `nach` ist die Figur `von`, mit dem Faktor k gestreckt (k ist die Lösung oder steht da).
// - figurwahl { von, kandidaten, richtig, k? }: Unter den Figuren ist genau die richtige ähnlich zu `von` (mit dem Faktor k).
// - aehnlich { f1, f2, ja, k? }: Die beiden Vielecke der Figur sind (nicht) ähnlich; die richtige Antwort beginnt mit „Ja“ oder „Nein“.
// - satz { t1, t2, satz }: Welche Angaben im Bild einen Ähnlichkeitssatz erfüllen (WW, sss, sws oder keiner).
// - winkelwahl { gegeben, kandidaten }: Dreiecke mit zwei Winkeln; ähnlich ist, wer dieselben drei Winkel hat.
// - ecken { t1, t2 }: Beim Zuordnen gehört jede Ecke zu der Ecke mit demselben Winkel.
// - strahlen { s, a, c, parallel }: Strahlensatzfigur: S, A, B und S, C, D liegen auf einer Linie, AC und BD sind (nicht) parallel.
// - gitterflaeche { figur, luecke }: Flächeninhalt einer Gitterfigur in Kästchen.
// - bildpunkt { p, z, k, lx, ly }: Die Koordinaten des Bildpunkts in den Lücken lx und ly.
// - zentrum { von, nach, k }: Der gesetzte Punkt ist das Zentrum, von dem aus `von` auf `nach` gestreckt wird.
// - gittermass { figur, was, luecke? }: Breite oder Höhe einer Gitterfigur in Kästchen.
// - winkel { s, a, b, luecke? }: Die Lösung ist der Winkel bei s zwischen a und b, in der Figur gemessen.
// - urteil { behauptet, term }: „Stimmt.“ ist genau dann richtig, wenn der behauptete Wert der Term ist.
// - aussagen, paare, frei { grund }.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, aussagen as aussagenRoh, opt, auswahl, B } from './9-1-gemeinsam.mjs';
import { Er, er, gitterPunkte as gitterPunkteRoh, L } from '../werkzeug.mjs';
import { figur, dreieckSss, dreieckWsw, dreieckSws } from './7-2-figur.mjs';

export { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, auswahl, B, Er, er, L, figur, dreieckSss, dreieckWsw, dreieckSws };

export const MINUS = '−';
// Zahl als Text mit Komma: n2t(1.5) ist „1,5“, n2t(-2) ist „−2“.
export const n2t = (x) => (typeof x === 'string' ? x : `${x < 0 ? MINUS : ''}${String(Math.round(Math.abs(x) * 1000) / 1000).replace('.', ',')}`);
export const kn = (x) => (x < 0 ? `(${n2t(x)})` : n2t(x));
export const cm = (x, e = 'cm') => `${n2t(x)} ${e}`;
// Lösung als Zahl oder Text mit Komma (wie das Kind sie tippt).
export const L1 = (x) => (Number.isInteger(x) ? x : n2t(x));
export const rund = (x, st = 3) => Math.round(x * 10 ** st) / 10 ** st;

// ---------- Nachweise ----------
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const WERT = (term, luecke) => ({ art: 'wert', term: String(term), ...(luecke ? { luecke } : {}) });
export const MASS = (a, b, luecke) => ({ art: 'mass', a, b, ...(luecke ? { luecke } : {}) });
export const STRECK = (ecken, k, { zentrum, anker, gesetzt = [] }) => ({ art: 'streckung', ecken, k, ...(zentrum ? { zentrum } : {}), ...(anker ? { anker } : {}), gesetzt });
export const FAKTOR = (von, nach, luecke, k) => ({ art: 'faktor', von, nach, ...(luecke ? { luecke } : {}), ...(k != null ? { k } : {}) });
export const FWAHL = (von, kandidaten, richtig, k) => ({ art: 'figurwahl', von, kandidaten, richtig, ...(k != null ? { k } : {}) });
export const AEHN = (f1, f2, ja, k) => ({ art: 'aehnlich', f1, f2, ja, ...(k != null ? { k } : {}) });
export const SATZ = (t1, t2, satz) => ({ art: 'satz', t1, t2, satz });
export const WWAHL = (gegeben, kandidaten) => ({ art: 'winkelwahl', gegeben, kandidaten });
export const ECKEN = (t1, t2) => ({ art: 'ecken', t1, t2 });
export const STRAHL = (s, a, c, parallel = true) => ({ art: 'strahlen', s, a, c, parallel });
export const GFL = (figur, luecke) => ({ art: 'gitterflaeche', figur, luecke });
export const BILDP = (p, z, k, lx = 'x', ly = 'y') => ({ art: 'bildpunkt', p, z, k, lx, ly });
export const ZENTRUM = (von, nach, k) => ({ art: 'zentrum', von, nach, k });
export const GMASS = (figur, was, luecke) => ({ art: 'gittermass', figur, was, ...(luecke ? { luecke } : {}) });
export const WMASS = (s, a, b, luecke) => ({ art: 'winkel', s, a, b, ...(luecke ? { luecke } : {}) });
export const URT = (behauptet, term) => ({ art: 'urteil', behauptet: String(behauptet), term: String(term) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Bausteine ----------
const ohneDoppelte = (optionen) => { const g = new Set(); return optionen.filter((o) => o && !g.has(o.text) && g.add(o.text)); };
// Auswahl ohne doppelte Antworten, mit mindestens drei Antworten und genau einer richtigen. Sonst null (neu ziehen).
export function aw(text, optionen, hilfen, extra) {
  const o = ohneDoppelte(optionen);
  return o.length < 3 || o.filter((x) => x.richtig).length !== 1 ? null : auswahl(text, o, hilfen, extra);
}
// Aussagen ankreuzen: [[Aussage, stimmt, Fehlvorstellung]].
export function aussagen(text, liste, hilfen, extra = {}) {
  const a = aussagenRoh(text, liste, hilfen, extra);
  if (a) a.nachweis = [AUSSAGEN, ...(extra.nachweis ?? []).filter((n) => n.art !== 'aussagen')];
  return a;
}
export const AUFTRAG_AUSSAGEN = (liste) => (liste.filter(([, ok]) => ok).length > 1 ? 'Kreuze alle richtigen Aussagen an.' : 'Kreuze die richtige Aussage an.');
// Fehlersuche: Antworten „Stimmt.“ oder „Stimmt nicht. Richtig ist …“. falsche: [[Wert, Fehlvorstellung]].
export function urteil(text, behauptet, richtig, fvStimmt, falsche, hilfen, { term, ...extra } = {}, einheit = '') {
  const e = einheit ? ` ${einheit}` : '';
  const nein = (x) => `Stimmt nicht. Richtig ist ${n2t(x)}${e}.`;
  const gleich = Math.abs(Number(behauptet) - Number(richtig)) < 1e-9;
  const f = falsche.filter(([x]) => x != null && Math.abs(x - richtig) > 1e-9 && Math.abs(x - behauptet) > 1e-9);
  const o = gleich ? [opt('Stimmt.', true), ...f.map(([x, fv]) => opt(nein(x), false, fv))] : [opt(nein(richtig), true), opt('Stimmt.', false, fvStimmt), ...f.map(([x, fv]) => opt(nein(x), false, fv))];
  return aw(text, o, hilfen, { ...extra, nachweis: [URT(n2t(behauptet), term ?? n2t(richtig)), ...(extra.nachweis ?? [])] });
}

// ---------- Karogitter ----------
// Rechteck mit der linken unteren Ecke p, Breite b und Höhe h (Ecken gegen den Uhrzeigersinn).
export const rechteck = (p, b, h) => [[p[0], p[1]], [p[0] + b, p[1]], [p[0] + b, p[1] + h], [p[0], p[1] + h]];
// Bild eines Punkts bei der Streckung von z aus mit dem Faktor k.
export const streck = (p, z, k) => [rund(z[0] + k * (p[0] - z[0])), rund(z[1] + k * (p[1] - z[1]))];
// Vergrößerung mit Anker: Die Ecke a wandert nach a2, alle anderen liegen k-mal so weit von a2 wie vorher von a.
export const anker = (p, a, a2, k) => [rund(a2[0] + k * (p[0] - a[0])), rund(a2[1] + k * (p[1] - a[1]))];
export const ganzzahlig = (punkte) => punkte.every((p) => Number.isInteger(p[0]) && Number.isInteger(p[1]));
export const imGitter = (punkte, b, h) => punkte.every((p) => p[0] >= 0 && p[1] >= 0 && p[0] <= b && p[1] <= h);
// Additiver Fehler: jede Seite um d Kästchen länger, gemessen von der Ankerecke aus (nur in Achsenrichtung).
export const addiert = (p, a, a2, d) => [a2[0] + (p[0] - a[0]) + Math.sign(p[0] - a[0]) * d, a2[1] + (p[1] - a[1]) + Math.sign(p[1] - a[1]) * d];
export const PN = ['A', 'B', 'C', 'D'];
export const PS = ['A′', 'B′', 'C′', 'D′'];
export const pt = (n, p, pos) => ({ n, x: p[0], y: p[1], ...(pos != null ? { pos } : {}) });
export const gitter = (b, h, teile) => B.gitter({ b, h, ...teile });
// Koordinaten als Text: (3|5), mit echtem Minus.
export const kt = (p) => `(${n2t(p[0])}|${n2t(p[1])})`;

// ---------- Figuren (maßstabsgetreu, Koordinaten in Längeneinheiten) ----------
const RZ = (x) => Math.round(x * 1000) / 1000;
export const verschiebe = (E, dx, dy) => Object.fromEntries(Object.entries(E).map(([n, p]) => [n, [RZ(p[0] + dx), RZ(p[1] + dy)]]));
export const skaliere = (E, k) => Object.fromEntries(Object.entries(E).map(([n, p]) => [n, [RZ(p[0] * k), RZ(p[1] * k)]]));
export const spiegle = (E) => Object.fromEntries(Object.entries(E).map(([n, p]) => [n, [RZ(-p[0]), RZ(p[1])]]));
export const drehe = (E, g) => { const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180); return Object.fromEntries(Object.entries(E).map(([n, p]) => [n, [RZ(c * p[0] - s * p[1]), RZ(s * p[0] + c * p[1])]])); };
export const umbenennen = (E, namen) => Object.fromEntries(Object.entries(E).map(([n, p]) => [namen[n] ?? n, p]));
const grenzen = (E) => { const xs = Object.values(E).map((p) => p[0]), ys = Object.values(E).map((p) => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
// Zweite Figur rechts neben die erste setzen (Abstand in Einheiten), unten bündig.
// Der Abstand wächst mit der Größe der Figuren (mindestens ein Drittel der größeren Ausdehnung), damit Punktnamen und Maße nicht aneinanderstoßen.
export function daneben(E1, E2, abstand = 0) {
  const g1 = grenzen(E1), g2 = grenzen(E2), d = Math.max(abstand, 1.2, Math.max(...[g1, g2].flatMap((g) => [g.x1 - g.x0, g.y1 - g.y0])) / 3);
  return verschiebe(E2, g1.x1 + d - g2.x0, g1.y0 - g2.y0);
}
export const abst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// Vieleck als Linien: ['A', 'B', 'C'] → AB, BC, CA.
export const kanten = (ecken, o = {}) => ecken.map((e, i) => [e, ecken[(i + 1) % ecken.length], o]);
// Eine Figur aus Vielecken: { punkte, vielecke: [[namen]], masse: [[a, b, t, o]], winkel: [[s, a, b, o]], linien, versteckt, titel }.
export function fig({ punkte, vielecke = [], linien = [], masse = [], winkel = [], versteckt, ohneName, pos, titel }) {
  return figur({ punkte, linien: [...vielecke.flatMap((v) => kanten(v)), ...linien], masse, winkel, versteckt, ohneName, pos, titel });
}
// Maß an einer Seite: Zahl mit Einheit oder gesucht (x, ?).
export const M = (a, b, wert, e = 'cm') => [a, b, typeof wert === 'number' ? cm(wert, e) : wert, typeof wert === 'number' ? {} : { frage: true }];
// Winkel mit Größe an einer Ecke (zwischen den Nachbarn n1 und n2).
export const WI = (s, n1, n2, wert) => [s, n1, n2, typeof wert === 'number' ? { wert } : { n: wert, frage: true }];

// Strahlensatzfigur. V-Figur: A und B auf dem ersten Strahl (SA = a, SB = b), C und D auf dem zweiten (SC = c, SD = d).
// X-Figur (x = true): B und D liegen auf der anderen Seite von S. `winkel` ist der Winkel zwischen den Strahlen, `dreh` die Lage.
// Mit d = c · b : a sind AC und BD parallel. `ueber` verlängert die Strahlen über B und D hinaus (versteckte Endpunkte).
export function strahlenPunkte({ a, b, c, d, winkel = 32, dreh = 0, x = false }) {
  const r = (g) => [Math.cos((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)];
  const u = r(dreh), v = r(dreh + winkel), sg = x ? -1 : 1;
  return { S: [0, 0], A: [RZ(a * u[0]), RZ(a * u[1])], B: [RZ(sg * b * u[0]), RZ(sg * b * u[1])], C: [RZ(c * v[0]), RZ(c * v[1])], D: [RZ(sg * d * v[0]), RZ(sg * d * v[1])] };
}
// Winkel zwischen den Strahlen so, dass AC die Länge p hat (Kosinussatz, nur zum Bauen der Figur).
export const winkelFuerAC = (a, c, p) => (Math.acos((a * a + c * c - p * p) / (2 * a * c)) * 180) / Math.PI;
// Die Strahlensatzfigur als Bild. masse: [[a, b, wert]] mit wert Zahl oder Text (gesucht). par: AC und BD tragen Pfeile.
export function strahlenFigur(P, { masse = [], x = false, par = true, ohneS = false, weiter = 0.18 } = {}) {
  const ende = (p) => [RZ(p[0] * (1 + weiter)), RZ(p[1] * (1 + weiter))];
  const punkte = { ...P, E1: ende(P.B), E2: ende(P.D), ...(x ? { E3: ende(P.A), E4: ende(P.C) } : {}) };
  const linien = x
    ? [['E3', 'E1', {}], ['E4', 'E2', {}], ['A', 'C', par ? { par: 1 } : {}], ['B', 'D', par ? { par: 1 } : {}]]
    : [['S', 'E1', {}], ['S', 'E2', {}], ['A', 'C', par ? { par: 1 } : {}], ['B', 'D', par ? { par: 1 } : {}]];
  // Ein Maß auf einem Strahl steht auf der Seite, die vom anderen Strahl weg zeigt (sonst läge es bei spitzem Winkel auf dem anderen Strahl).
  // seite +1 heißt links von a nach b (y nach oben).
  const seitlich = masse.map((m) => {
    const [a, b, , o = {}] = m, eins = ['S', 'A', 'B'], zwei = ['S', 'C', 'D'];
    const andere = eins.includes(a) && eins.includes(b) ? (x && [a, b].includes('B') ? 'D' : 'C') : zwei.includes(a) && zwei.includes(b) ? (x && [a, b].includes('D') ? 'B' : 'A') : null;
    if (!andere || o.seite != null || !P[a] || !P[b] || !P[andere]) return m;
    const d = [P[b][0] - P[a][0], P[b][1] - P[a][1]], q = [P[andere][0] - P[a][0], P[andere][1] - P[a][1]];
    // In der V-Figur bekommt jedes Maß auf einem Strahl eine Maßlinie. Liegen SA (oder AB) und SB auf demselben Strahl, steht SB eine Ebene
    // weiter außen: Sonst sähe die ganze Strecke SB aus wie der Abschnitt AB.
    const strahl = eins.includes(a) && eins.includes(b) ? eins : zwei, ganz = [a, b].includes('S') && [a, b].includes(strahl[2]);
    const kurz = masse.some(([u, v]) => strahl.includes(u) && strahl.includes(v) && !([u, v].includes('S') && [u, v].includes(strahl[2])));
    return [m[0], m[1], m[2], { ...o, seite: d[0] * q[1] - d[1] * q[0] > 0 ? -1 : 1, ...(x ? {} : { ebene: ganz && kurz ? 2 : 1 }) }];
  });
  // In der X-Figur steht der Name S im Winkel zwischen SB und SD: Die anderen drei Winkel bei S belegen die Maße auf SA und SC.
  const e = (n) => { const l = Math.hypot(P[n][0] - P.S[0], P[n][1] - P.S[1]); return [(P[n][0] - P.S[0]) / l, (P[n][1] - P.S[1]) / l]; };
  const pos = x && P.B && P.D ? { S: Math.round((Math.atan2(e('B')[1] + e('D')[1], e('B')[0] + e('D')[0]) * 180) / Math.PI) } : undefined;
  return figur({ punkte, linien, masse: seitlich, pos, versteckt: ['E1', 'E2', 'E3', 'E4'].filter((n) => punkte[n]), ohneName: ohneS ? ['S'] : [] });
}

// Ein typischer Fehler im Gitter muss sich eingeben lassen: lauter verschiedene Punkte, alle auf dem Blatt.
// (Ein doppelter Punkt würde beim zweiten Klick wieder gelöscht.)
export const gitterPunkte = (text, g, loesung, fehler, hilfen, extra) => gitterPunkteRoh(text, g, loesung, (fehler ?? []).filter(([pp]) =>
  new Set(pp.map(String)).size === pp.length && pp.every(([x, y]) => x >= 0 && y >= 0 && x <= g.b && y <= g.h)), hilfen, extra);
// Zwei Dreiecke nebeneinander: E1 und sein Bild mit dem Faktor k, gedreht und/oder gespiegelt, mit neuen Namen.
export function paar(E1, k, { dreh = 0, spiegel = false, namen = ['A′', 'B′', 'C′'], abstand = 0 } = {}) {
  let E = skaliere(E1, k);
  if (spiegel) E = spiegle(E);
  if (dreh) E = drehe(E, dreh);
  return daneben(E1, umbenennen(E, Object.fromEntries(Object.keys(E1).map((n, i) => [n, namen[i]]))), abstand);
}
