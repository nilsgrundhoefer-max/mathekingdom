// Gemeinsame Bausteine für Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086).
// Fragerunden mit Nils (2026-12-03): Klasse 10 bereitet auf die Abschlussprüfung vor (Maßstab: Haupttermin 2023).
// - Jede Aufgabe sagt, ob der Taschenrechner erlaubt ist (`taschenrechner: true` oder `false`, im Dashboard ein Band). Ohne Taschenrechner
//   sind nur Aufgaben zum Benennen und Aufstellen (Stil Pflichtteil A1); gerechnet wird ab F mit Taschenrechner.
// - Gerundet wird auf eine Stelle nach dem Komma (Längen, Flächen, Winkel), Werte von sin, cos und tan auf zwei Stellen. Nach mehreren
//   Schritten steht „Runde erst am Ende …“, und 0,1 daneben gilt als richtig (`toleranz`), wie in Klasse 9 Kapitel 4.
// - Staffel: F hat immer ein Bild, den rechten Winkel bei C, die Seiten a, b, c und einen Schritt. G dreht das Dreieck, rechnet in zwei
//   Schritten und hat Sachaufgaben mit Skizze. M rechnet mehrschrittig mit Teildreiecken und skizziert selbst. E hat Aufgaben so lang wie
//   im Wahlteil, mit Formvariablen, Fehlersuche und Begründungen.
// - Schreibweise: Auf F und G heißen die Seiten a, b, c. Ab M stehen Strecken mit Überstrich wie in der Prüfung („A̅B̅“).
// - Kein Sinussatz, kein Kosinussatz. Die Flächenformel A = ½ · b · c · sin α ab M.
//
// Nachweise (tools/pruefe-trig10.mjs misst und rechnet jeden nach, mit Rechnerzahlen im Gradmaß, tools/trig10.mjs):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung (auch mit „≈“); mit den Lösungen der Lücken eingesetzt stimmt sie.
// - wert { term, luecke? }: Die Lösung hat den Wert des Terms. runden { term, stellen, luecke? }: auf so viele Stellen gerundet.
// - mass { a, b, luecke? }: Die Strecke ab der Figur ist so lang wie die Lösung (im Maßstab der angeschriebenen Längen).
// - winkel { s, a, b, luecke? }: Der Winkel bei s zwischen s→a und s→b in der Figur ist die Lösung (in Grad).
// - inhalt { ecken, luecke? }, umfang { ecken, luecke? }: Flächeninhalt und Umfang eines Vielecks der Figur.
// - seite { s, r, rolle, a, b, t }: Im Dreieck mit dem rechten Winkel bei r ist die Strecke ab zum Winkel bei s die Hypotenuse, Gegenkathete
//   oder Ankathete; eine richtige Antwort nennt sie (t).
// - verhaeltnis { fkt, s, r, q, t }: Im Dreieck s, r, q (rechter Winkel bei r) ist sin, cos oder tan des Winkels bei s das Verhältnis t
//   („a : c“ mit Seitennamen der Figur oder „B̅C̅ : A̅B̅“), in der Figur nachgemessen; eine richtige Antwort nennt es.
// - koerper { von, bis, luecke? }: Länge einer Strecke im Körper. koerperwinkel { s, a, b, luecke? }: Winkel im Körper.
// - kreis { winkel, was, luecke? }: Am Einheitskreis: x (cos) oder y (sin) des Punkts zum Winkel; Punkte im Bild passen dazu.
// - urteil { behauptet, term }: „Stimmt.“ genau dann, wenn der behauptete Wert der (gerundete) Wert des Terms ist.
// - aussagen, paare, frei { grund }.

import { S as S9, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, L, figur, n2t, cm, L1, aw, aussagen, AUFTRAG_AUSSAGEN,
  drehe, spiegle, verschiebe, quader, pyramide, KS, KM, r1, ab1, klar, fern, rw, M, RECHT, dreieck, fl } from './9-4-gemeinsam.mjs';
import { sinG, cosG, tanG, asinG, acosG, atanG, runde } from '../trig10.mjs';

export { H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, opt, L, figur, n2t, cm, L1, aw, aussagen, AUFTRAG_AUSSAGEN,
  drehe, spiegle, verschiebe, quader, pyramide, KS, KM, r1, ab1, klar, fern, rw, M, RECHT, dreieck, fl, sinG, cosG, tanG, asinG, acosG, atanG, runde, zl };

// Jede Aufgabe trägt `taschenrechner` (true oder false). Fehlt es, rechnet die Aufgabe ohne Taschenrechner.
export function S(lernziel, niveau, plaetze) {
  S9(lernziel, niveau, plaetze.map((p) => () => { const a = p(); if (a && a.taschenrechner == null) a.taschenrechner = false; return a; }));
}

// ---------- Fehlvorstellungen ----------
export const KV = 'trig-kathete-vertauscht', BU = 'trig-bruch-umgedreht', FU = 'trig-falsch-umgestellt', UV = 'trig-umkehr-vergessen', BM = 'trig-bogenmass',
  OR = 'trig-ohne-rechten-winkel', HF = 'trig-hypotenuse-falsch', ZR = 'trig-zu-frueh-gerundet', VQ = 'trig-vorzeichen-quadrant', ZW = 'trig-zweiter-winkel';
export const WS = 'winkelsumme', HV = 'halbieren-vergessen', HS = 'hoehe-schraege-seite', GG = 'pyth-ganze-grundseite', RA = 'runden-abschneiden',
  SS = 'sach-schritt-vergessen', UF = 'umfang-flaeche-verwechselt', SF = 'sach-frage-verfehlt';

// ---------- Zahlen ----------
export const RUNDE = 'Runde auf eine Stelle nach dem Komma.';
export const RUNDE2 = 'Runde auf zwei Stellen nach dem Komma.';
export const ENDE = 'Runde erst am Ende auf eine Stelle nach dem Komma.';
export const GRAD_F = [25, 30, 35, 40, 50, 55, 60, 65];
export const GRAD_G = [22, 28, 32, 36, 38, 42, 48, 52, 58, 62];
export const GRAD_M = [23.5, 27.4, 31.6, 34.2, 38.5, 41.8, 46.3, 52.7, 56.4, 61.2];
// Klar entscheidbar gerundet (nicht dicht an einer Rundungsgrenze), auf st Stellen.
export const klarSt = (x, st) => Math.abs(((x * 10 ** st) % 1) - 0.5) > 0.06;
// Taschenrechner erlaubt / nicht erlaubt.
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);
export const OHNE = (a) => (a ? { ...a, taschenrechner: false } : a);
// Mehrere Schritte: 0,1 daneben gilt als richtig. Ohne Namen gilt es für die Zahl, sonst für die genannten Lücken.
export const TOL = (a, namen) => { if (!a) return a; if (namen) { for (const n of namen) a.luecken[n] = { ...a.luecken[n], toleranz: 0.1 }; } else a.toleranz = 0.1; return TR(a); };
// Zahl mit Taschenrechner, auf st Stellen gerundet. fehler: [[Wert, Fehlvorstellung]] (ungerundet; gerundet wird hier).
export function zr(text, x, fehler, hilfen, extra = {}, st = 1) {
  if (!klarSt(x, st)) return null;
  const l = runde(x, st), weit = st === 1 ? 0.25 : 0.025;
  const ab = Math.floor(x * 10 ** st + 1e-7) / 10 ** st;
  const f = [...(fehler ?? []).map(([w, fv]) => [w == null || !Number.isFinite(w) ? null : fernW(runde(w, st), l, weit), fv]), [ab === l ? null : fernW(ab, l, st === 1 ? 0.05 : 0.005), RA]];
  return TR(zl(text, L1(l), ft(f), hilfen, extra));
}
// Dasselbe nach mehreren Schritten (Toleranz 0,1).
export function zrm(text, x, fehler, hilfen, extra = {}) {
  const l = runde(x, 1), f = (fehler ?? []).map(([w, fv]) => [w == null || !Number.isFinite(w) ? null : fernW(runde(w, 1), l, 0.25), fv]);
  return TOL(zl(text, L1(l), ft(f), hilfen, extra));
}
// Lücke mit gerundeter Lösung.
export const lr = (x, fehler = [], st = 1) => { const l = runde(x, st); return lk(L1(l), ft(fehler.map(([w, fv]) => [w == null || !Number.isFinite(w) ? null : fernW(runde(w, st), l, st === 1 ? 0.25 : 0.025), fv]))); };
// Ein typischer Fehler darf nicht in der Toleranz der Lösung liegen; Fehler dürfen hier auch negativ sein (Einheitskreis).
export const fernW = (x, loesung, weit = 0.25) => (x == null || !Number.isFinite(x) || Math.abs(x - loesung) < weit || (x < 0 && loesung >= 0) ? null : x);
// Fehlerwerte als Text mit Komma und echtem Minus (wie das Kind sie tippt).
const ft = (f) => f.map(([w, fv]) => [w == null ? null : n2t(w), fv]);
export const pos = (x) => (Number.isFinite(x) && x > 0 ? x : null);

// ---------- Nachweise ----------
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const WERT = (t, luecke) => ({ art: 'wert', term: String(t), ...(luecke ? { luecke } : {}) });
export const RU = (t, luecke, stellen = 1) => ({ art: 'runden', term: String(t), stellen, ...(luecke ? { luecke } : {}) });
export const MASS = (a, b, luecke) => ({ art: 'mass', a, b, ...(luecke ? { luecke } : {}) });
export const WMASS = (s, a, b, luecke) => ({ art: 'winkel', s, a, b, ...(luecke ? { luecke } : {}) });
export const INH = (ecken, luecke) => ({ art: 'inhalt', ecken, ...(luecke ? { luecke } : {}) });
export const UMF = (ecken, luecke) => ({ art: 'umfang', ecken, ...(luecke ? { luecke } : {}) });
export const SEITE = (s, r, rolle, a, b, t) => ({ art: 'seite', s, r, rolle, a, b, t });
export const VERH = (fkt, s, r, q, t) => ({ art: 'verhaeltnis', fkt, s, r, q, t });
export const KOE = (von, bis, luecke) => ({ art: 'koerper', von, bis, ...(luecke ? { luecke } : {}) });
export const KWI = (s, a, b, luecke) => ({ art: 'koerperwinkel', s, a, b, ...(luecke ? { luecke } : {}) });
export const KREIS = (winkel, was, luecke, stellen = 2) => ({ art: 'kreis', winkel, was, stellen, ...(luecke ? { luecke } : {}) });
export const URT = (behauptet, t) => ({ art: 'urteil', behauptet: String(behauptet), term: String(t) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Texte ----------
export const g = (x) => `${n2t(x)}°`;
// Strecke mit Überstrich wie in der Prüfung (ab M): st('AB') ist „A̅B̅“.
export const st = (namen) => [...namen].sort().map((c) => `${c}̅`).join('');
export const GRIECH = { A: 'α', B: 'β', C: 'γ', D: 'δ', E: 'ε', P: 'φ', S: 'ε' };

// ---------- Figuren ----------
// Rechtwinkliges Dreieck mit der Hypotenuse c und dem Winkel alpha bei p; der rechte Winkel liegt bei r.
// Mit den Namen A, B, C liegt der rechte Winkel bei C, es gilt a = BC (Gegenkathete zu α), b = AC (Ankathete zu α).
export const rwHyp = (c, alpha, namen = ['A', 'B', 'C'], o = {}) => rw(c * cosG(alpha), c * sinG(alpha), namen, o);
// Dasselbe aus den beiden Katheten: an (am Winkel bei p) und ge (gegenüber).
export const rwKat = (an, ge, namen = ['A', 'B', 'C'], o = {}) => rw(an, ge, namen, o);
// Winkel in der Figur: Zahl (Größe) oder Name (gesucht).
export const WI = (s, a, b, wert, o = {}) => [s, a, b, typeof wert === 'number' ? { wert, ...o } : { n: wert, frage: true, ...o }];
// Winkel mit Namen, ohne Größe (nur benannt, zum Beispiel α).
export const WN = (s, a, b, n, o = {}) => [s, a, b, { n, ...o }];
// Drehungen für G (das Dreieck liegt nicht mehr auf der Grundseite).
export const drehG = () => wahl([25, -25, 40, 140, 155, 205, 115, -115, 90, 180]);
// Bild des Standarddreiecks: rechter Winkel bei C, Winkel α bei A. masse: Maße an den Seiten, winkel: weitere Winkel.
export function standard(E, { masse = [], winkel = [], seiten = {}, recht = 'C', ...rest } = {}) {
  return dreieck(E, { ecken: ['A', 'B', 'C'], recht, masse, winkel, seiten, ...rest });
}
// Seitennamen klein: die Seite gegenüber einer Ecke (A → a).
export const kleine = ([p, q, r]) => ({ [q + r]: p.toLowerCase(), [r + p]: q.toLowerCase(), [p + q]: r.toLowerCase() });
// Rechtwinkliges Dreieck pqr mit dem rechten Winkel bei r und dem Winkel bei p. an = Ankathete (r–p), ge = Gegenkathete (r–q).
// hyp, ank, geg: Maße an Hypotenuse, Ankathete, Gegenkathete (Zahl oder gesuchter Text). wp, wq: Winkel bei p und q
// (Zahl, gesuchter Name als Text, oder { n } für einen benannten, nicht gesuchten Winkel). seiten: Namen a, b, c an den Seiten (F und G).
export function rd(an, ge, { namen = ['A', 'B', 'C'], dreh = 0, spiegel = false, hyp, ank, geg, wp, wq, seiten = true, e = 'cm', ohneName = [], linien = [], punkte = {}, masse = [], winkel = [] } = {}) {
  const [p, q, r] = namen, E = { ...rw(an, ge, namen, { dreh, spiegel }), ...punkte };
  const m = [...(hyp != null ? [M(p, q, hyp, e)] : []), ...(ank != null ? [M(r, p, ank, e)] : []), ...(geg != null ? [M(r, q, geg, e)] : []), ...masse];
  const w = (s, a, b, x) => (x == null ? [] : typeof x === 'object' ? [[s, a, b, x]] : [WI(s, a, b, x)]);
  return dreieck(E, { ecken: [p, q, r], recht: r, masse: m, winkel: [...w(p, q, r, wp), ...w(q, r, p, wq), ...winkel], seiten: seiten ? kleine(namen) : {}, ohneName, linien });
}
// Dasselbe aus Hypotenuse und Winkel bei p.
export const rdH = (c, alpha, o = {}) => rd(c * cosG(alpha), c * sinG(alpha), o);

// Fehlersuche wie in Klasse 9, aber auch mit „Stimmt.“ als richtiger Antwort: Dann nennt die Antwort die geprüfte Rechnung.
// falsche: [[Wert, Fehlvorstellung]]. term: der Term, der den richtigen Wert hat (für den Prüfer, mit Taschenrechner gerundet).
export function ur(text, behauptet, richtig, fvStimmt, falsche, hilfen, { term, einheit = '', stellen = 1, ...extra } = {}) {
  const e = einheit ? (einheit === '°' ? '°' : ` ${einheit}`) : '';
  const t = (x) => `${n2t(runde(x, stellen))}${e}`;
  const stimmt = Math.abs(behauptet - richtig) < 1e-9;
  const f = falsche.filter(([x]) => x != null && Number.isFinite(x) && Math.abs(runde(x, stellen) - richtig) > 1e-9 && Math.abs(runde(x, stellen) - behauptet) > 1e-9);
  const nein = (x) => `Stimmt nicht. Richtig ist ${t(x)}.`;
  const o = stimmt ? [opt('Stimmt.', true), ...f.map(([x, fv]) => opt(nein(x), false, fv))] : [opt(nein(richtig), true), opt('Stimmt.', false, fvStimmt), ...f.map(([x, fv]) => opt(nein(x), false, fv))];
  return aw(text, o, hilfen, { ...extra, nachweis: [{ art: 'urteil', behauptet: n2t(behauptet), term: String(term), stellen, ...(stimmt ? { stimmt: true, behauptung: `${term} ≈ ${t(richtig)}` } : {}) }, ...(extra.nachweis ?? [])] });
}

// ---------- Einheitskreis und Sinuskurve (src/schueler/trigbilder.js) ----------
// Einheitskreis: Punkte auf dem Kreis zu Winkeln (Grad). kaestchen: Raster in Zehnteln. lot: Lote auf die Achsen. bogen: Winkelbogen.
export const einheitskreis = (punkte, { kaestchen = true, lot = true, bogen = true } = {}) => ({ art: 'einheitskreis', punkte: punkte.map(([n, winkel, o = {}]) => ({ n, winkel, ...o })), kaestchen, lot, bogen });
// Sinuskurve von 0° bis 360°: punkte [[x, Name?]] auf der Kurve, gerade: waagrechte Linie y = …
export const sinuskurve = ({ punkte = [], gerade = null, bis = 360 } = {}) => ({ art: 'sinuskurve', bis, punkte: punkte.map(([x, n, o = {}]) => ({ x, ...(n ? { n } : {}), ...o })), ...(gerade != null ? { gerade } : {}) });
