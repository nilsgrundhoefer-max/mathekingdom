// Gemeinsame Bausteine für Klasse 8, Kapitel 2 „Umfang und Flächeninhalt“ (ADR 0069).
// Fragerunde mit Nils (2026-12-01): alle vier Stufen, auch wenn Klasse 6 Kapitel 10 dieselben Figuren schon auf E hatte.
// F zählt am Raster und rechnet mit ganzen Zahlen, immer mit Bild. G rechnet an der Skizze mit ganzen Zahlen. M rechnet mit
// Dezimalzahlen, gemischten Einheiten, rückwärts und mit der Höhe außerhalb. E rechnet mit Seiten als Termen, stellt Formeln um,
// begründet und sucht Fehler. Formeln mit Buchstaben stehen mit Bruchstrich und Hochzahl: A = a², A = {g·h⁄2}, A = {a+c⁄2} · h.
// Eine Rechnung mit Zahlen steht in einer Zeile: 6 cm · 4 cm : 2. Der Umfang kommt bei jeder Figur vor; schräge Seiten sind beschriftet.
// Bilder, Größen und Nachweise kommen aus Klasse 6 Kapitel 10 (6-10-flaechen.mjs): Längen in mm, Flächen in mm².

import { groesse, Q, T, mm, LF, ganz, figur, stueck, skizze, rasterBild, zz, wahl } from './6-10-flaechen.mjs';

export * from './6-10-flaechen.mjs';
export { S, H } from './7-3-terme.mjs';
export { gegeben, rueck, rueckFehler, klein, rechnungen, paare, FAKTOREN, FAKTOREN_RUECK, faktorAufgabe, MASSE, ALLE } from './6-10-formen.mjs';
export { rezept, fehlerVon, bildVon, ganzeRechnung } from './6-10-5-zusammengesetzt.mjs';
export { gl } from './7-4-gleichungen.mjs';
export { term } from '../werkzeug.mjs';

const ab = (n) => n === 'M' || n === 'E';
// Größe eingeben: Auf F und G steht die Einheit fest hinter dem Feld, ab M wählt das Kind sie.
export const fl = (n, text, wert, e, fehler, hilfen, extra) => groesse(text, 'flaeche', wert, Q(e), fehler, hilfen, { ...(ab(n) ? { einheiten: [Q(e), e, `${e}³`] } : {}), ...extra });
export const lg = (n, text, wert, e, fehler, hilfen, extra) => groesse(text, 'laenge', wert, e, fehler, hilfen, { ...(ab(n) ? { einheiten: [e, Q(e), `${e}³`] } : {}), ...extra });

export const FORMEL = { rechteck: 'A = a · b', quadrat: 'A = a²', dreieck: 'A = {g·h⁄2}', parallelogramm: 'A = g · h', trapez: 'A = {a+c⁄2} · h', drachen: 'A = {e·f⁄2}', raute: 'A = {e·f⁄2}' };
export const UF = 'umfang-flaeche-verwechselt', HV = 'halbieren-vergessen', HS = 'hoehe-schraege-seite', FV = 'formel-verwechselt', SV = 'sach-schritt-vergessen', US = 'umfang-seite-vergessen', HU = 'hoehe-im-umfang',
  FG = 'formel-gegenoperation', EN = 'einheiten-nicht-angeglichen', UZ = 'umrechnungszahl-flaeche', TS = 'trapez-nur-eine-seite', DS = 'diagonale-statt-seite', TV = 'teilflaeche-vergessen';
export const MASS = (groesseText, zahl) => ({ art: 'mass', groesse: groesseText, zahl: String(zahl) });
export const r1 = (x) => Math.round(x * 10) / 10;
export const lang = (x, f) => T(mm(x, f.e), f.e);
export const AT = (f) => T(f.A, Q(f.e));
export const gross = (s) => s[0].toUpperCase() + s.slice(1);
// Ohne Komma: Auf F stehen nur ganze Zahlen.
export const glatt = (...texte) => texte.every((t) => !/,/.test(String(t)));
export const dz = (x) => String(Math.round(x * 1000) / 1000).replace('-', '−').replace('.', ',');

// ---------- Figuren mit genauen Seiten (für den Umfang) ----------
// Rechtwinklige Dreiecke mit ganzen Seiten, nach der Höhe sortiert: [waagerecht, schräg].
export const NACH_HOEHE = { 3: [[4, 5]], 4: [[3, 5]], 5: [[12, 13]], 6: [[8, 10]], 8: [[6, 10], [15, 17]], 12: [[5, 13], [9, 15], [16, 20]], 15: [[8, 17], [20, 25]] };
const zweiBeine = (gleich, maxH = 12) => { const h = wahl(Object.keys(NACH_HOEHE).map(Number).filter((x) => x <= maxH && (gleich || NACH_HOEHE[x].length > 1))), l = NACH_HOEHE[h]; const a = wahl(l), b = gleich ? a : wahl(l.filter((x) => x !== a)); return { h, a, b }; };
// Zieht eine Figur, deren Seiten alle ein genaues Maß haben. art: Dreieck 'recht' | 'gleich' | 'spitz' | 'stumpf', Trapez 'recht' | 'gleich' | 'zwei'.
// k macht Dezimalzahlen (0,5 oder 1,5). Liefert die Figur wie `ziehe` mit `seiten` (Längen in der Einheit, in der Reihenfolge der Ecken) und `u` (mm).
export function ziehU(form, { art = 'recht', e = 'cm', k = 1, maxH = 12, maxB = 26 } = {}) {
  const R = (x) => r1(x * k);
  let p, sl = null;
  if (form === 'dreieck') {
    if (art === 'recht') { const { h, a } = zweiBeine(true, maxH); p = { g: R(a[0]), h: R(h), s: 0 }; sl = R(a[1]); }
    else if (art === 'gleich') { const { h, a } = zweiBeine(true, maxH); p = { g: R(2 * a[0]), h: R(h), s: R(a[0]) }; sl = R(a[1]); }
    else if (art === 'spitz') { const { h, a, b } = zweiBeine(false, maxH); p = { g: R(a[0] + b[0]), h: R(h), s: R(a[0]) }; sl = R(a[1]); }
    else { const { h, a, b } = zweiBeine(false, maxH), [nah, fern] = a[0] < b[0] ? [a, b] : [b, a]; p = { g: R(fern[0] - nah[0]), h: R(h), s: R(fern[0]) }; sl = R(fern[1]); }
  } else if (form === 'parallelogramm') { const { h, a } = zweiBeine(true, maxH); p = { g: R(a[0] + zz(2, 9)), h: R(h), s: R(a[0]) }; sl = R(a[1]); }
  else if (form === 'trapez') {
    const c = zz(2, 8);
    if (art === 'recht') { const { h, a } = zweiBeine(true, maxH); p = { a: R(c + a[0]), c: R(c), h: R(h), s: 0 }; sl = R(a[1]); }
    else if (art === 'gleich') { const { h, a } = zweiBeine(true, maxH); p = { a: R(c + 2 * a[0]), c: R(c), h: R(h), s: R(a[0]) }; sl = R(a[1]); }
    else { const { h, a, b } = zweiBeine(false, maxH); p = { a: R(a[0] + c + b[0]), c: R(c), h: R(h), s: R(a[0]) }; sl = R(a[1]); }
  } else throw new Error(`ziehU ${form}?`);
  const f = figur(form, p, e, art === 'stumpf' ? 'stumpf' : art === 'recht' ? 'recht' : 'spitz', sl), E = f.ecken;
  f.seiten = E.map((q, i) => { const w = E[(i + 1) % E.length]; return r1(Math.hypot(w[0] - q[0], w[1] - q[1])); });
  if (E.some((q, i) => { const w = E[(i + 1) % E.length], d = Math.hypot(w[0] - q[0], w[1] - q[1]); return Math.abs(d * 10 - Math.round(d * 10)) > 1e-6; })) return null;
  f.u = Math.round(f.seiten.reduce((s, x) => s + x, 0) * LF[e]);
  const xs = E.map((q) => q[0]), w = Math.max(...xs) - Math.min(...xs);
  if (!ganz(f.A) || w / p.h > 3.6 || p.h / w > 2.2 || w / k > maxB || /,\d{3}/.test(T(f.A, Q(e)))) return null;
  return f;
}
// Die Summe der Seiten als Rechnung: „8 cm + 5 cm + 5 cm = 18 cm“.
export const umfangRechnung = (f) => `${f.seiten.map((x) => lang(x, f)).join(' + ')} = ${T(f.u, f.e)}`;
export const umfangAusdruck = (f) => f.seiten.map((x) => lang(x, f)).join(' + ');
// Alle Seiten beschriftet, dazu (wenn gewünscht) die gestrichelte Höhe mit Maß. frage: Nummer der Seite mit Fragezeichen.
export function seitenStueck(f, { hoehe = false, frage = null, n = null } = {}) {
  const st = stueck(f, { zeige: hoehe ? ['h'] : [], hoehe, n });
  const E = f.ecken;
  st.masse = E.map((q, i) => ({ p: q, q: E[(i + 1) % E.length], ...(i === frage ? { frage: true } : { text: lang(f.seiten[i], f) }) }));
  return st;
}
export const seitenBild = (f, o) => skizze([seitenStueck(f, o)], f.e);
// Typische Fehler beim Umfang (mm): Höhe mitgezählt, eine Seite vergessen, Flächeninhalt.
export function umfangFehler(f) {
  const l = LF[f.e], liste = [];
  if (f.p.s !== 0) liste.push([f.u + f.p.h * l, HU]);
  liste.push([f.u - f.seiten.at(-1) * l, US], [f.u - f.seiten[0] * l, US]);
  if (f.form === 'parallelogramm') liste.push([f.u / 2, 'umfang-halb']);
  return liste.map(([w, fv]) => [r1(w), fv]).filter(([w]) => ganz(w) && w > 0 && w !== f.u);
}

// ---------- Rechteck und Quadrat ----------
export function rechteckBild(a, b, e, { raster = false, zeige = ['a', 'b'], frage = null, n = null, texte = {} } = {}) {
  const E = [[0, 0], [a, 0], [a, b], [0, b]], t = (name, x) => (name === frage ? { frage: true } : { text: texte[name] ?? T(mm(x, e), e) });
  const masse = [];
  if (zeige.includes('a') || frage === 'a') masse.push({ p: E[0], q: E[1], ...t('a', a) });
  if (zeige.includes('b') || frage === 'b') masse.push({ p: E[1], q: E[2], ...t('b', b) });
  const st = { ...(n ? { n } : {}), teile: [{ ecken: E }], hoehen: [], masse };
  return raster ? rasterBild([{ ...st, masse: [] }], e) : skizze([st], e);
}
