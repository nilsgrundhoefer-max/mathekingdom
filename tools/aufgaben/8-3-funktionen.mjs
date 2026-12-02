// Gemeinsame Bausteine für Klasse 8, Kapitel 3 „Lineare Funktionen“ (ADR 0070).
// Grilling mit Nils (2026-12-02): Funktion heißt die eindeutige Zuordnung, geschrieben wird nur y = mx + b, nie f(x). Das Bild heißt
// weiter „Schaubild“. F: m und b natürliche Zahlen, Steigungsdreieck „1 nach rechts“, immer mit Bild. G: ganze Zahlen, auch negativ,
// vier Quadranten. M: Steigung als Bruch, rückwärts, Sachkontexte. E: begründen, Fehlersuche, Parameter.
// Reine Funktionen stehen im Karogitter mit zwei Achsen (1 Kästchen = 1 Einheit), Sachaufgaben im Schaubild mit Größen an den Achsen.
// Gerechnet wird mit Brüchen aus ganzen Zahlen: Q(z, n).

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, term, zuordnen } from '../werkzeug.mjs';
import { H, ohneUndefined } from './6-3-koerper.mjs';

export { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, term, zuordnen, H };

// ---------- Brüche ----------
const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const d = ggT(z, n); return { z: z / d, n: n / d }; };
export const q = (x) => (typeof x === 'number' ? Q(x) : x);
export const plus = (a, b) => Q(q(a).z * q(b).n + q(b).z * q(a).n, q(a).n * q(b).n);
export const minus = (a, b) => plus(a, Q(-q(b).z, q(b).n));
export const mal = (a, b) => Q(q(a).z * q(b).z, q(a).n * q(b).n);
export const durch = (a, b) => Q(q(a).z * q(b).n, q(a).n * q(b).z);
export const gleich = (a, b) => q(a).z === q(b).z && q(a).n === q(b).n;
export const ganz = (a) => q(a).n === 1;
export const wert = (a) => q(a).z / q(a).n;
export const neg = (a) => Q(-q(a).z, q(a).n);
export const betrag = (a) => Q(Math.abs(q(a).z), q(a).n);
// y = m · x + b
export const fx = (m, b, x) => plus(mal(m, x), b);

// ---------- Schreibweise ----------
// Minus ist immer „−“ (U+2212), der Bruchstrich „⁄“ (U+2044).
export const zt = (k) => (k < 0 ? `−${-k}` : String(k));
export const qt = (a) => { const x = q(a); return x.n === 1 ? zt(x.z) : `${x.z < 0 ? '−' : ''}${Math.abs(x.z)}⁄${x.n}`; };
// In einer Rechnung steht eine negative Zahl nach einem Rechenzeichen in Klammern.
export const kl = (a) => (q(a).z < 0 ? `(${qt(a)})` : qt(a));
// Dezimalschreibweise für Halbe, Viertel und Zehntel („1,5“).
export const dt = (a) => { const x = q(a); return x.n === 1 ? zt(x.z) : `${x.z < 0 ? '−' : ''}${(Math.abs(x.z) / x.n).toString().replace('.', ',')}`; };
export const mx = (m) => { const x = q(m); return x.n === 1 && Math.abs(x.z) === 1 ? (x.z < 0 ? '−x' : 'x') : `${qt(x)}x`; };
// Rechte Seite der Funktionsgleichung: „2x + 3“, „−x − 2“, „1⁄2x“, „4“.
export const rhs = (m, b) => (q(m).z === 0 ? qt(b) : q(b).z === 0 ? mx(m) : `${mx(m)} ${q(b).z < 0 ? '−' : '+'} ${qt(betrag(b))}`);
export const gl = (m, b) => `y = ${rhs(m, b)}`;
// Rechnung zum Einsetzen: „2 · 3 + 1“, „−1⁄2 · (−4) − 3“.
export const rech = (m, b, x) => `${qt(m)} · ${kl(x)}${q(b).z === 0 ? '' : ` ${q(b).z < 0 ? '−' : '+'} ${qt(betrag(b))}`}`;
export const pt = (x, y) => `(${qt(x)}|${qt(y)})`;
export const P = (n, x, y) => `${n}${pt(x, y)}`;

// ---------- Zahlen nach Niveaustufe ----------
const BRUCH_M = [[1, 2], [1, 3], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [5, 2], [2, 5], [3, 5]];
// Steigung: F 1 bis 3 (mit `gross` bis 4), G ganze Zahlen ohne 0, M und E auch Brüche. art 'bruch' erzwingt einen Bruch, 'ganz' eine ganze Zahl.
export function steigung(n, { art = null, positiv = false, gross = false } = {}) {
  if (n === 'F') return Q(wahl(gross ? [1, 2, 3, 4] : [1, 2, 3]));
  const v = positiv ? 1 : wahl([1, 1, -1]);
  if (n === 'G' || art === 'ganz') return Q(v * wahl([1, 2, 3, 4]));
  if (art === 'bruch' || zz(1, 4) > 1) { const [z, nn] = wahl(BRUCH_M); return Q(v * z, nn); }
  return Q(v * wahl([1, 2, 3]));
}
export const abschnitt = (n, { nichtNull = false } = {}) => suche(() => (n === 'F' ? zz(0, 5) : zz(-4, 4)), (b) => !nichtNull || b !== 0);

// ---------- Koordinatensystem ----------
// bereich: { x0, x1, y0, y1 } in Einheiten. F: nur der erste Quadrant.
export const BEREICH = { F: { x0: 0, x1: 8, y0: 0, y1: 10 }, G: { x0: -5, x1: 5, y0: -5, y1: 5 }, M: { x0: -6, x1: 6, y0: -6, y1: 6 }, E: { x0: -6, x1: 6, y0: -6, y1: 6 } };
export const KLEIN = { x0: -4, x1: 4, y0: -4, y1: 4 };
export const KLEIN_F = { x0: 0, x1: 6, y0: 0, y1: 8 };
export const ks = (r, teile = {}) => ohneUndefined({ b: r.x1 - r.x0, h: r.y1 - r.y0, achsen: true, ...(r.x0 || r.y0 ? { ursprung: [-r.x0, -r.y0] } : {}), ...teile });
export const kbild = (r, teile = {}) => ({ art: 'gitter', ...ks(r, teile) });
// Gitterpunkte der Geraden y = mx + b im Bereich.
export function gitterpunkte(m, b, r) {
  const pts = [];
  for (let x = r.x0; x <= r.x1; x++) { const y = fx(m, b, x); if (ganz(y) && y.z >= r.y0 && y.z <= r.y1) pts.push([x, y.z]); }
  return pts;
}
// Passt die Gerade ins Bild? Mindestens `min` Gitterpunkte, und der y-Achsenabschnitt liegt im Bild.
export const passt = (m, b, r, min = 3) => gitterpunkte(m, b, r).length >= min && ganz(b) && q(b).z >= r.y0 && q(b).z <= r.y1 && r.x0 <= 0;
// Gerade als Linie im Bild: durch zwei Gitterpunkte, die weit auseinander liegen.
export function gerade(m, b, r, name = null, stil = null) {
  const pts = gitterpunkte(m, b, r);
  if (pts.length < 2) throw new Error(`Gerade ${gl(m, b)} hat im Bild keine zwei Gitterpunkte`);
  return ohneUndefined({ n: name ?? undefined, a: pts[0], b: pts.at(-1), art: 'gerade', stil: stil ?? 'farbe' });
}
// Steigungsdreieck an der Geraden: beginnt am Gitterpunkt mit x = von, geht `dx` nach rechts. Maße: 'beide', 'frage' (Höhe gesucht) oder 'ohne'.
export function dreieck(m, b, von, dx, masse = 'beide') {
  const y0 = fx(m, b, von), dy = mal(m, dx);
  if (!ganz(y0) || !ganz(dy)) throw new Error('Steigungsdreieck liegt nicht auf Gitterpunkten');
  return ohneUndefined({ a: [von, y0.z], dx, dy: dy.z, tx: masse === 'ohne' ? undefined : String(dx), ty: masse === 'ohne' ? undefined : masse === 'frage' ? '?' : String(Math.abs(dy.z)) });
}
// Ein Platz für das Steigungsdreieck: ganz im Bild, nicht an der y-Achse, möglichst rechts vom Nullpunkt. Sonst null.
export function dreieckPlatz(m, b, r, dx = q(m).n) {
  const pts = gitterpunkte(m, b, r).filter(([x]) => { const y1 = fx(m, b, x + dx); return x + dx <= r.x1 - 1 && ganz(y1) && y1.z >= r.y0 && y1.z <= r.y1; });
  const rechts = pts.filter(([x]) => x >= 1), links = pts.filter(([x]) => x + dx <= -1);
  return (rechts.length ? rechts[0] : links.at(-1))?.[0] ?? null;
}
// Neben der y-Achse und unter der x-Achse stehen die Zahlen der Achsen: Der Name weicht dort zur anderen Seite aus.
export const PKT = (n, x, y, pos) => ohneUndefined({ n, x, y, pos: pos ?? (x === -1 ? (y === -1 ? 'lu' : 'lo') : y === -1 ? 'ru' : undefined) });

// ---------- Schaubild mit Größen (erster Quadrant) ----------
// a: { xn, yn, sx, sy, b, h }: Achsennamen mit Einheit, Wert eines Kästchens, Breite und Höhe in Kästchen. Punkte und Züge in Einheiten.
const jede = (zellen) => (zellen > 10 ? 2 : undefined);
const stellen = (s) => (Number.isInteger(s) ? 0 : 1);
export const skala = (a) => ({ x: ohneUndefined({ name: a.xn, schritt: a.sx, jede: jede(a.b), stellen: stellen(a.sx) }), y: ohneUndefined({ name: a.yn, schritt: a.sy, jede: jede(a.h), stellen: stellen(a.sy) }) });
export const sgitter = (a, teile = {}) => ohneUndefined({ b: a.b, h: a.h, achsen: true, skala: skala(a), ...teile });
export const zelle = (a, [x, y]) => [x / a.sx, y / a.sy];
export function sbild(a, { punkte = [], zuege = [] } = {}) {
  return { art: 'gitter', ...sgitter(a, { ...(punkte.length ? { punkte: punkte.map((p) => { const [x, y] = zelle(a, p); return { x, y }; }) } : {}),
    ...(zuege.length ? { zuege: zuege.map((z) => ohneUndefined({ ...z, punkte: z.punkte.map((p) => zelle(a, p)) })) } : {}) }) };
}
// Einteilung der Achse: der kleinste erlaubte Schritt, mit dem `max` in höchstens `zellen` Kästchen passt.
export const SCHRITTE = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
export const schritt = (max, zellen = 10, teiler = 1) => SCHRITTE.find((s) => max / s <= zellen && teiler % s === 0 || (max / s <= zellen && teiler === 1)) ?? null;

// ---------- Formate ----------
const mit = (extra) => Object.fromEntries(Object.entries(extra ?? {}).filter(([, x]) => x != null));
// Typische Fehler [[wert, fehlvorstellung]]: ganze Zahlen, nie die Lösung, nie doppelt.
export const fl = (loesung, liste) => (liste ?? []).filter(([w], i, l) => Number.isInteger(w) && w !== loesung && l.findIndex(([x]) => x === w) === i).map(([w, fehlvorstellung]) => ({ wert: w, fehlvorstellung }));
export const zahl = (text, loesung, einheit, fehler, hilfen, extra) => ({ format: 'zahl', text, loesung, ...(einheit ? { einheit } : {}), typischeFehler: fl(loesung, fehler), hilfen, ...mit(extra) });
export const lk = (loesung, fehler) => ({ loesung, typischeFehler: fl(loesung, fehler) });
export const luecken = (text, werte, hilfen, extra) => ({ format: 'luecken', text, luecken: Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, typeof w === 'object' ? w : lk(w)])), hilfen, ...mit(extra) });
// Wertetabelle zum Ergänzen: spalten [[x, y]], ein Wert ist eine Zahl (Text) oder LK(name, loesung, fehler).
export const LK = (name, loesung, fehler) => ({ name, loesung, fehler });
export function wertetabelle(text, namen, spalten, hilfen, extra) {
  const werte = {}, zl = (c) => { if (typeof c !== 'object') return typeof c === 'number' ? zt(c) : String(c); werte[c.name] = lk(c.loesung, c.fehler); return { luecke: c.name }; };
  const zeilen = [[namen[0], ...spalten.map((s) => zl(s[0]))], [namen[1], ...spalten.map((s) => zl(s[1]))]];
  return { format: 'tabelle', text, tabelle: { art: 'werte', kopf: [], zeilen }, luecken: werte, hilfen, ...mit(extra) };
}
// Wertetabelle als Bild: tabs [{ n?, namen, paare }].
export const wbild = (...tabs) => ({ art: 'wertetabellen', tabellen: tabs.map((x) => ohneUndefined({ n: x.n, zeilen: [[x.namen[0], ...x.paare.map((p) => (typeof p[0] === 'number' ? zt(p[0]) : String(p[0])))], [x.namen[1], ...x.paare.map((p) => (typeof p[1] === 'number' ? zt(p[1]) : String(p[1])))]] })) });
// Punkte setzen. fehler: [[punkte, fehlvorstellung]]; was außerhalb liegt oder der Lösung gleicht, entfällt.
const schl = (l) => JSON.stringify([...l].map((p) => p.join()).sort());
export function punkte(text, gitter, loesung, fehler, hilfen, extra) {
  const [ox, oy] = gitter.ursprung ?? [0, 0], drin = ([x, y]) => Number.isInteger(x) && Number.isInteger(y) && x >= -ox && x <= gitter.b - ox && y >= -oy && y <= gitter.h - oy;
  const tf = (fehler ?? []).filter(([pp]) => pp.every(drin) && schl(pp) !== schl(loesung)).filter(([pp], i, l) => l.findIndex(([x]) => schl(x) === schl(pp)) === i).map(([pp, fehlvorstellung]) => ({ punkte: pp, fehlvorstellung }));
  return { format: 'gitter', eingabe: 'punkte', text, gitter, loesung, typischeFehler: tf, hilfen, ...mit(extra) };
}
// Gerade zeichnen: zwei Gitterpunkte antippen. Richtig ist jedes Paar auf y = mx + b. fehler: [[m, b, fehlvorstellung]].
export function zeichne(text, r, teile, m, b, fehler, hilfen, extra) {
  const pts = gitterpunkte(m, b, r);
  if (pts.length < 2) return null;
  const bed = (mm, bb) => { const pp = gitterpunkte(mm, bb, r); return pp.length >= 2 ? { art: 'gerade', a: pp[0], b: pp.at(-1) } : null; };
  const tf = (fehler ?? []).filter(([mm, bb]) => !(gleich(mm, m) && gleich(bb, b)) && bed(mm, bb)).filter(([mm, bb], i, l) => l.findIndex(([x, y]) => gleich(x, mm) && gleich(y, bb)) === i).map(([mm, bb, fehlvorstellung]) => ({ bedingung: bed(mm, bb), fehlvorstellung }));
  return { format: 'gitter', eingabe: 'linie', linie: 'gerade', text, gitter: ks(r, teile), bedingung: bed(m, b), beispiel: [pts[0], pts.at(-1)], typischeFehler: tf, hilfen, ...mit({ ...extra, nachweis: [{ art: 'zeichnen', m: qt(m), b: qt(b) }, ...(extra?.nachweis ?? [])] }) };
}
// Bildkarten: liste [[name, bild, richtig, fehlvorstellung?]], in der Reihenfolge der Namen.
export const karten = (text, liste, hilfen, extra) => ({ ...auswahl(text, [opt('x', true), opt('y')], hilfen, extra), optionen: [...liste].sort((p, r) => p[0].localeCompare(r[0])).map(([n, bild, richtig, fv]) => ({ ...opt(n, Boolean(richtig), fv), bild })) });
// Funktionsgleichung mit Lücken: „y = ▢x + ▢“. Ein negatives b steht als „− ▢“ mit positiver Lücke.
export function lueckenGl(text, m, b, fehlerM, fehlerB, hilfen, extra) {
  const mm = q(m).z, bb = q(b).z, zeile = bb === 0 && extra?.ohneB ? 'y = {{m}}x' : `y = {{m}}x ${bb < 0 ? '−' : '+'} {{b}}`;
  const { ohneB, ...rest } = extra ?? {};
  return luecken(Z(text, zeile), { m: lk(mm, fehlerM), ...(zeile.includes('{{b}}') ? { b: lk(Math.abs(bb), fehlerB) } : {}) }, hilfen, { ...rest, nachweis: [{ art: 'lueckengl', m: qt(m), b: qt(b) }, ...(rest.nachweis ?? [])] });
}
// Funktionsgleichung als Term: „y =“ steht fest, jede gleichwertige rechte Seite zählt. fehler: [[m, b, fehlvorstellung]].
export const termGl = (text, m, b, fehler, hilfen, extra) => term(text, rhs(m, b), ['x'], (fehler ?? []).filter(([mm, bb]) => !(q(mm).z === 0 && q(bb).z === 0)).map(([mm, bb, fv]) => [rhs(mm, bb), fv]), hilfen,
  { form: 'frei', vor: 'y =', ...extra, nachweis: [{ art: 'termgl', m: qt(m), b: qt(b) }, ...(extra?.nachweis ?? [])] });
// Eine Zahl als Term (Bruch oder Dezimalzahl erlaubt, ungekürzt zählt): die Steigung.
export const termZahl = (text, vor, loesung, fehler, hilfen, extra) => term(text, qt(loesung), [], (fehler ?? []).map(([w, fv]) => [qt(w), fv]), hilfen, { form: 'frei', vor, ...extra });

// ---------- Nachweise (tools/pruefe-funktionen8.mjs rechnet sie unabhängig nach) ----------
export const FREI = (grund) => ({ art: 'frei', grund });
export const URTEIL = (stimmt) => ({ art: 'urteil', stimmt });
// y = m · x + b hat an der Stelle x den Wert y. gesucht: 'y', 'x', 'm' oder 'b'; ziel: 'loesung', { luecke }, { teil }, 'option' oder null (Hilfswert).
export const WERT = (m, b, x, y, gesucht = 'y', ziel = 'loesung') => ohneUndefined({ art: 'wert', m: qt(m), b: qt(b), x: qt(x), y: qt(y), gesucht, ziel: ziel ?? undefined });
// Die Gerade mit dem Namen n (oder die einzige) im Bild ist y = mx + b.
export const BILD = (m, b, n = null) => ohneUndefined({ art: 'bildgerade', m: qt(m), b: qt(b), n: n ?? undefined });
// Die Steigung zwischen zwei Punkten.
export const STEIG = (p, r, m, ziel = 'loesung') => ohneUndefined({ art: 'steigung', p, q: r, m: qt(m), ziel: ziel ?? undefined });
// Die Gerade durch zwei Punkte hat die Gleichung y = mx + b.
export const DURCH = (p, r, m, b) => ({ art: 'durch', p, q: r, m: qt(m), b: qt(b) });
export const PAR = (m1, m2, ist = true) => ({ art: 'parallel', m1: qt(m1), m2: qt(m2), ist });
export const SENK = (m1, m2, ist = true) => ({ art: 'senkrecht', m1: qt(m1), m2: qt(m2), ist });
// Punkte setzen: genau diese Punkte, wahlweise auf y = mx + b.
export const PUNKTE = (paare, m = null, b = null) => ohneUndefined({ art: 'punkte', paare, m: m == null ? undefined : qt(m), b: b == null ? undefined : qt(b) });
// Die Wertetabelle (mit eingesetzten Lösungen) folgt y = mx + b.
export const TAB = (m, b) => ({ art: 'tabelle', m: qt(m), b: qt(b) });
// Ablesen am Schaubild: Der Punkt (x|y) in Einheiten liegt auf dem Zug mit der Nummer `zug` oder ist eingezeichnet.
export const ABL = (x, y, extra = {}) => ({ art: 'ablesen', x, y, ...extra });
// Eindeutigkeit: Die Wertepaare sind eine Funktion (oder nicht).
export const EIND = (paare, ist) => ({ art: 'eindeutig', paare, ist });
export const liegt = (m, b, x, y, ist) => ({ art: 'liegt', m: qt(m), b: qt(b), x: qt(x), y: qt(y), ist });

// ---------- Einfache Sprache ----------
// Auf F und G steht jeder Satz in einer eigenen Zeile, ab M stehen die Sätze hintereinander.
export const S = (n, ...saetze) => saetze.filter(Boolean).join(n === 'F' || n === 'G' ? '\n' : ' ');
export const einfach = (n) => n === 'F' || n === 'G';

// ---------- Geraden ziehen ----------
// m und b, die als Gerade ins Bild passen (mindestens `min` Gitterpunkte, y-Achsenabschnitt im Bild).
export const mbBild = (n, o = {}, r = BEREICH[n], min = 3) => suche(() => [steigung(n, o), Q(o.b ?? abschnitt(n, o))], ([m, b]) => passt(m, b, r, min));
export const mbFrei = (n, o = {}) => [steigung(n, o), Q(o.b ?? abschnitt(n, o))];
// Bild mit einer Geraden.
export const lbild = (r, m, b, teile = {}) => kbild(r, { linien: [gerade(m, b, r)], ...teile });
export const NAMEN = ['g', 'h', 'k'], STILE = ['farbe', 'zweite', 'dritte'];
// Bild mit bis zu drei Geraden g, h, k: liste [[m, b]].
export const lbilder = (r, liste, teile = {}) => kbild(r, { linien: liste.map(([m, b], i) => gerade(m, b, r, NAMEN[i], STILE[i])), ...teile });
export const kehr = (m) => Q(q(m).n, q(m).z);

// Ein Beispiel im Hilfekärtchen darf die Aufgabe nicht vorrechnen: Das erste Beispiel, in dem nicht alle Zahlen der Aufgabe stehen.
export const fremdesBeispiel = (zahlen, kandidaten) => { const z = [...new Set(zahlen.map((x) => String(Math.abs(x))))];
  return kandidaten.find((k) => { const im = new Set(k.match(/\d+/g)); return !z.every((x) => im.has(x)); }) ?? kandidaten[0]; };
