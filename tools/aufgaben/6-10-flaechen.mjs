// Gemeinsame Bausteine für Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060).
// Grilling mit Nils (2026-11-30): Das Kapitel trägt als Ganzes die Marke E, jedes Lernziel hat 24 Aufgaben nur auf E.
// Die Steigerung steckt in vier Blöcken zu je sechs Aufgaben: (1) Figur maßstäblich auf dem Raster, (2) Formel mit ganzen Zahlen
// an der Skizze, (3) Dezimalzahlen, gemischte Einheiten und Rückwärtsaufgaben, (4) Begründen, Fehlersuche und Sachaufgaben.
// Gerechnet wird mit ganzen Zahlen: jede Länge in Millimetern, jede Fläche in mm². Mit π ≈ 3,14 bleibt auch der Kreis ganzzahlig.
// Schreibweise ohne Hochzahl und ohne Bruchstrich: A = g · h : 2, A = (a + c) · h : 2, u = π · d, A = π · r · r.

import { zz, wahl, mische, Z, opt, auswahl, luecken, zuordnen, ordnen, kind, zweiKinder, groesse as groesseRoh, zahl as zahlRoh, fehlerliste } from '../werkzeug.mjs';
import { schreibe } from '../../src/schueler/groessen.js';
import { teilRand, teilPunkte, kreisPunkt } from '../../src/schueler/vieleckbilder.js';

export { zz, wahl, mische, Z, opt, auswahl, luecken, zuordnen, ordnen, kind, zweiKinder, kreisPunkt };

// ---------- Größen ----------
export const LF = { mm: 1, cm: 10, dm: 100, m: 1000 };
export const Q = (e) => `${e}²`;
// Text einer Größe aus ihrem Wert in mm oder mm²: T(675, 'cm²') ist „6,75 cm²“.
export const T = (wert, einheit) => schreibe(wert, einheit, true);
// Nur die Maßzahl, für Lücken: mz(675, 'cm²') ist „6,75“; eine ganze Zahl bleibt eine Zahl.
export const mz = (wert, einheit) => { const t = T(wert, einheit).replace(/[^\d,]/g, ''); return /^\d+$/.test(t) ? Number(t) : t; };
// Eine Länge aus der Einheit des Bildes in Millimeter (4,5 cm sind 45 mm).
export const mm = (x, e) => Math.round(x * LF[e]);
export const ganz = Number.isInteger;
export const hE = (tipp) => ({ tipp });
export const PI = '3,14';
// π ≈ 3,14 als ganze Rechnung: pi(x) ist 3,14 · x, wenn das aufgeht.
export const pi = (x) => (314 * x) / 100;

// Größe eingeben. fehler: [[wert in mm oder mm², fehlvorstellung]]. extra: { einheiten, verlangt, bild, nachweis, toleranz }
export const groesse = (text, art, wert, einheit, fehler, hilfen, extra) => groesseRoh(text, art, wert, einheit, (fehler ?? []).filter(([w]) => ganz(w)), hilfen, extra);
export const flaeche = (text, wert, e, fehler, hilfen, extra) => groesse(text, 'flaeche', wert, Q(e), fehler, hilfen, { einheiten: [Q(e), e, `${e}³`], ...extra });
export const laenge = (text, wert, e, fehler, hilfen, extra) => groesse(text, 'laenge', wert, e, fehler, hilfen, { einheiten: [e, Q(e), `${e}³`], ...extra });
export const zahl = (text, loesung, fehler, hilfen, extra) => zahlRoh(text, loesung, fehlerliste(loesung, fehler ?? []), hilfen, extra);
// Lücke: Lösung als Maßzahl (Zahl oder Text mit Komma), fehler: [[maßzahl, fehlvorstellung]]
export const lk = (loesung, fehler = []) => [loesung, fehler.filter(([w], i, l) => w != null && String(w) !== String(loesung) && l.findIndex(([x]) => String(x) === String(w)) === i).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }))];
// Wer mit der π-Taste rechnet, liegt bis zu 0,06 % über dem Ergebnis mit 3,14; dazu das Runden auf zwei Stellen der Einheit.
export const piToleranz = (wert, einheit) => Math.ceil(wert * 0.0006 + 0.005 * (/²$/.test(einheit) ? LF[einheit.slice(0, -1)] ** 2 : LF[einheit]));

// ---------- Nachweise (tools/pruefe-flaechen6.mjs rechnet sie unabhängig nach) ----------
// Was das Bild zeigt: Der Prüfer misst die Figur selbst aus (Flächeninhalt über die Ecken, Kreisteile mit 3,14).
export const NB = (was, wert, figur) => ({ art: 'bild', was, wert, ...(figur ? { figur } : {}) });
// Eine Figur aus dem Text: form und ihre Maße als Größentexte, was: 'inhalt' | 'umfang'.
export const NF = (form, masse, was, wert) => ({ art: 'formel', form, ...masse, was, wert });
export const FREI = (grund) => ({ art: 'frei', grund });
// Urteil über eine vorgerechnete Rechnung: stimmt sie, und welcher Wert ist richtig?
export const URTEIL = (stimmt, wert) => ({ art: 'urteil', stimmt, ...(wert ? { wert } : {}) });
// Alle Figuren des Bildes mit diesem Flächeninhalt sind anzukreuzen.
export const FIGUREN = (wert) => ({ art: 'figuren', was: 'inhalt', wert });
// Antworten der Form „g = 6 cm, h = 4 cm“: richtig sind die, deren Figur diesen Flächeninhalt hat.
export const PAARE = (form, wert, was = 'inhalt') => ({ art: 'paare', form, wert, was });
// Rückwärts: Die Formel stimmt mit dem gesuchten Maß; dieses Maß ist das Ergebnis.
export const NG = (form, masse, gesucht, wert, was = 'inhalt') => ({ art: 'formel', form, ...masse, was, wert, gesucht });
export const UM = (von, nach) => ({ art: 'umwandlung', von, nach });
// Wie sich der Flächeninhalt ändert: faktor 2 heißt „verdoppelt sich“.
export const FAKTOR = (faktor) => ({ art: 'faktor', faktor });

// ---------- Figuren ----------
// Ecken in der Einheit des Bildes, die Grundseite liegt unten auf der x-Achse.
export const ECKEN = {
  dreieck: ({ g, h, s }) => [[0, 0], [g, 0], [s, h]],
  parallelogramm: ({ g, h, s }) => [[0, 0], [g, 0], [g + s, h], [s, h]],
  trapez: ({ a, c, h, s }) => [[0, 0], [a, 0], [s + c, h], [s, h]],
  rechteck: ({ a, b }) => [[0, 0], [a, 0], [a, b], [0, b]],
};
export const NAME = {
  dreieck: { ein: 'ein Dreieck', das: 'das Dreieck', des: 'des Dreiecks', im: 'im Dreieck', pl: 'Dreiecke', pln: 'Dreiecken', alle: 'alle Dreiecke' },
  parallelogramm: { ein: 'ein Parallelogramm', das: 'das Parallelogramm', des: 'des Parallelogramms', im: 'im Parallelogramm', pl: 'Parallelogramme', pln: 'Parallelogrammen', alle: 'alle Parallelogramme' },
  trapez: { ein: 'ein Trapez', das: 'das Trapez', des: 'des Trapezes', im: 'im Trapez', pl: 'Trapeze', pln: 'Trapezen', alle: 'alle Trapeze' },
};
// Rechtwinklige Dreiecke mit ganzen Seiten: [waagerecht, senkrecht, schräg]. So hat die schräge Seite in der Skizze ein genaues Maß.
const TRIPEL = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]];
const rund1 = (x) => Math.round(x * 10) / 10;
// Flächeninhalt in mm² aus den Maßen in der Einheit e.
export function inhalt(form, p, e) {
  const f = LF[e] ** 2;
  if (form === 'dreieck') return (p.g * p.h * f) / 2;
  if (form === 'parallelogramm') return p.g * p.h * f;
  if (form === 'trapez') return ((p.a + p.c) * p.h * f) / 2;
  return p.a * p.b * f;
}
// Zieht eine Figur. o: { e, art: 'spitz' | 'recht' | 'stumpf', raster (kleine ganze Maße zum Abzählen), mal (Faktor für Dezimalzahlen: 0,5 oder 1,5), max }
// Liefert { form, e, p (Maße in der Einheit), ecken, A (mm²), sl (schräge Seite, falls genau), art }.
export function ziehe(form, o = {}) {
  const e = o.e ?? 'cm', art = o.art ?? 'spitz', k = o.mal ?? 1, R = (x) => rund1(x * k);
  let p, sl = null;
  if (o.raster) {
    if (form === 'dreieck') { const g = zz(3, 7), h = zz(2, 5); p = { g, h, s: art === 'recht' ? 0 : art === 'stumpf' ? g + zz(1, 2) : zz(1, g - 1) }; }
    if (form === 'parallelogramm') { const g = zz(3, 6), h = zz(2, 5); p = { g, h, s: art === 'stumpf' ? g + zz(1, 2) : zz(1, Math.min(3, g)) }; }
    if (form === 'trapez') { const c = zz(2, 5), h = zz(2, 4), s = art === 'recht' ? 0 : zz(1, 2); p = { a: s + c + (art === 'recht' ? zz(1, 3) : art === 'stumpf' ? 0 : zz(1, 2)), c, h, s }; }
  } else {
    const [dx, h, schraeg] = wahl(TRIPEL.filter((t) => t[1] <= (o.max ?? 12) && t[0] <= (o.max ?? 12)));
    if (form === 'dreieck') {
      if (art === 'recht') { p = { g: R(dx), h: R(h), s: 0 }; sl = R(schraeg); }
      else if (art === 'stumpf') p = { g: R(zz(4, 10)), h: R(h), s: 0 }, p.s = rund1(p.g + R(dx));
      else { p = { g: R(dx + zz(2, 8)), h: R(h), s: R(dx) }; sl = R(schraeg); }
    }
    if (form === 'parallelogramm') { p = { g: R(dx + zz(2, 9)), h: R(h), s: R(dx) }; sl = R(schraeg); }
    if (form === 'trapez') {
      const c = zz(2, 8);
      if (art === 'recht') { p = { a: R(c + dx), c: R(c), h: R(h), s: 0 }; sl = R(schraeg); }
      else { p = { a: R(dx + c + (art === 'stumpf' ? 0 : zz(1, 5))), c: R(c), h: R(h), s: R(dx) }; sl = R(schraeg); }
    }
  }
  const ecken = ECKEN[form](p), A = inhalt(form, p, e);
  const xs = ecken.map((q) => q[0]), w = Math.max(...xs) - Math.min(...xs);
  // Die Fläche geht in mm² auf, die Figur ist weder zu flach noch zu schmal.
  if (!ganz(A) || w / p.h > 4 || p.h / w > 2.5 || /,\d{3}/.test(T(A, Q(e)))) return null;
  return { form, e, p, ecken, A, sl, art };
}
// Eine Figur aus festen Maßen (in der Einheit e). sl: genaue schräge Seite, falls bekannt.
export function figur(form, p, e = 'cm', art = 'spitz', sl = null) {
  const q = form === 'rechteck' ? p : { s: 0, ...p };
  return { form, e, p: q, ecken: ECKEN[form](q), A: inhalt(form, q, e), sl, art };
}
// Die Rechnung zur Formel als Zeile für den Nachweis und für Antworten: „6 cm · 4 cm : 2“.
export function ausdruck(f, p = f.p) {
  const t = (x) => T(mm(x, f.e), f.e);
  if (f.form === 'dreieck') return `${t(p.g)} · ${t(p.h)} : 2`;
  if (f.form === 'parallelogramm') return `${t(p.g)} · ${t(p.h)}`;
  return `(${t(p.a)} + ${t(p.c)}) · ${t(p.h)} : 2`;
}
export const rechnung = (f) => `${ausdruck(f)} = ${T(f.A, Q(f.e))}`;
// Maße der Figur als Größentexte für den Nachweis NF.
export const masseVon = (f) => Object.fromEntries(Object.entries(f.p).filter(([n]) => n !== 's').map(([n, x]) => [n, T(mm(x, f.e), f.e)]));
// Typische Fehler beim Flächeninhalt: [[mm², fehlvorstellung]]. Der Umfang als Flächeninhalt eingetippt hat dieselbe Maßzahl wie der Umfang.
export function inhaltFehler(f) {
  const q = LF[f.e] ** 2, { p, sl } = f, l = [];
  if (f.form === 'dreieck') { l.push([p.g * p.h * q, 'halbieren-vergessen']); if (sl) l.push([(p.g * sl * q) / 2, 'hoehe-schraege-seite']); if (f.art === 'recht' && sl) l.push([(p.g + p.h + sl) * q, 'umfang-flaeche-verwechselt']); }
  if (f.form === 'parallelogramm') { if (sl) l.push([p.g * sl * q, 'hoehe-schraege-seite'], [2 * (p.g + sl) * q, 'umfang-flaeche-verwechselt']); l.push([(p.g * p.h * q) / 2, 'formel-verwechselt']); }
  if (f.form === 'trapez') { l.push([(p.a + p.c) * p.h * q, 'halbieren-vergessen'], [(p.a * p.h * q) / 2, 'trapez-nur-eine-seite'], [p.a * p.h * q, 'trapez-nur-eine-seite']); if (sl) l.push([((p.a + p.c) * sl * q) / 2, 'hoehe-schraege-seite']); }
  return l.map(([w, fv]) => [rund1(w), fv]).filter(([w]) => ganz(w) && w !== f.A);
}

// ---------- Stücke eines Bildes ----------
// Ein Stück ist eine Figur mit ihren Höhen, Maßen und Punkten in eigenen Koordinaten. bildAus setzt Stücke nebeneinander.
// zeige: Liste aus 'g', 'h', 's', 'a', 'c' (welche Maße beschriftet sind), frage: das gesuchte Maß (Fragezeichen),
// hoehe: false lässt die gestrichelte Höhe weg (am Raster sucht das Kind sie selbst), buchstaben: Namen statt Maße.
export function stueck(f, { zeige = [], frage = null, hoehe = true, buchstaben = false, namen = {}, n = null } = {}) {
  const { form, p, e } = f, E = f.ecken, hoehen = [], masse = [];
  const text = (name, x) => (name === frage ? { frage: true } : { text: buchstaben ? namen[name] ?? name : T(mm(x, e), e) });
  const will = (name) => zeige.includes(name) || name === frage || (name === 's' && zeige.includes('b'));
  const unten = form === 'trapez' ? 'a' : 'g';
  if (will(unten)) masse.push({ p: E[0], q: E[1], ...text(unten, p[unten]) });
  if (form === 'trapez' && will('c')) masse.push({ p: E[3], q: E[2], ...text('c', p.c) });
  // Die Höhe: von der Ecke oben links (im Dreieck von der Spitze) senkrecht auf die Grundseite. Bei s = 0 ist die linke Seite selbst die Höhe.
  const oben = form === 'dreieck' ? E[2] : E[E.length - 1];
  if (p.s === 0) { if (will('h')) masse.push({ p: E[0], q: oben, ...text('h', p.h) }); }
  else if (hoehe) hoehen.push({ p: oben, q: [oben[0], 0], an: [E[0], E[1]], ...(will('h') ? text('h', p.h) : {}) });
  // Die schräge Seite: links, beim rechtwinkligen Dreieck und Trapez rechts.
  const rechts = p.s === 0;
  if (will('s') && f.sl) masse.push({ p: rechts ? E[1] : E[0], q: rechts && form === 'trapez' ? E[2] : oben, ...text(form === 'dreieck' ? 's' : 'b', f.sl), ...(rechts ? {} : { seite: 1 }) });
  return { ...(n ? { n } : {}), teile: [{ ecken: E }], hoehen, masse };
}
const jedePunkt = (st, f) => ({ ...st,
  teile: st.teile.map((t) => (t.m ? { ...t, m: f(t.m) } : { ...t, ecken: t.ecken.map(f) })),
  ...(st.umriss ? { umriss: st.umriss.map((x) => (Array.isArray(x) ? x.map(f) : { ...x, m: f(x.m) })) } : {}),
  ...(st.trenn ? { trenn: st.trenn.map((x) => x.map(f)) } : {}),
  hoehen: (st.hoehen ?? []).map((h) => ({ ...h, p: f(h.p), q: f(h.q), ...(h.an ? { an: h.an.map(f) } : {}) })),
  masse: (st.masse ?? []).map((x) => ({ ...x, p: f(x.p), q: f(x.q) })),
  ...(st.punkte ? { punkte: st.punkte.map((x) => ({ ...x, p: f(x.p) })) } : {}),
  ...(st.pfeile ? { pfeile: st.pfeile.map((x) => x.map(f)) } : {}) });
export const schiebe = (st, dx, dy) => jedePunkt(st, ([x, y]) => [rund1(x + dx), rund1(y + dy)]);
// Spiegelt ein Stück an einer senkrechten Achse (nur Vielecke): Die Seite eines Maßes wechselt mit.
export function spiegle(st) {
  const xs = st.teile.flatMap(teilPunkte).map((q) => q[0]), w = Math.min(...xs) + Math.max(...xs);
  const g = jedePunkt(st, ([x, y]) => [rund1(w - x), y]);
  return { ...g, hoehen: g.hoehen.map((h) => ({ ...h, ...(h.seite ? { seite: -h.seite } : {}) })), masse: g.masse.map((x) => ({ ...x, ...(x.seite ? { seite: -x.seite } : {}) })) };
}
const ausdehnung = (st) => { const pk = [...st.teile.flatMap(teilPunkte), ...(st.hoehen ?? []).flatMap((h) => [h.p, h.q])]; const xs = pk.map((q) => q[0]), ys = pk.map((q) => q[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
// Setzt Stücke nebeneinander zu einem Bild. Auf dem Raster bleibt ringsum ein Feld frei, zwischen zwei Figuren zwei Felder.
// Liefert null, wenn das Raster zu groß würde (höchstens 17 Felder breit und 9 hoch).
export function bildAus(stuecke, { e = 'cm', raster = false } = {}) {
  const maße = stuecke.map(ausdehnung), breit = maße.reduce((s, a) => s + a.x1 - a.x0, 0);
  const luecke = raster ? 2 : rund1(Math.max(1, breit * 0.3));
  let x = raster ? 1 : 0;
  const gesetzt = stuecke.map((st, i) => { const a = maße[i], g = schiebe(st, x - a.x0, (raster ? 1 : 0) - a.y0); x = rund1(x + a.x1 - a.x0 + luecke); return g; });
  const b = { art: 'vieleck', einheit: e, figuren: gesetzt.map((st) => ({ ...(st.n ? { n: st.n } : {}), teile: st.teile, ...(st.umriss ? { umriss: st.umriss } : {}), ...(st.trenn?.length ? { trenn: st.trenn } : {}), ...(st.nummern ? { nummern: true } : {}) })) };
  const sammle = (name) => { const l = gesetzt.flatMap((st) => st[name] ?? []); if (l.length) b[name] = l; };
  sammle('hoehen'); sammle('masse'); sammle('punkte'); sammle('pfeile');
  if (raster) {
    b.raster = true; b.b = x - luecke + 1; b.h = Math.max(...maße.map((a) => a.y1 - a.y0)) + 2;
    const alle = b.figuren.flatMap((f) => f.teile.flatMap((t) => (t.m ? [t.m] : t.ecken)));
    if (b.b > 17 || b.h > 9 || alle.some(([px, py]) => !ganz(px * 2) || !ganz(py * 2))) return null;
  } else b.skizze = true;
  return JSON.parse(JSON.stringify(b));
}
export const rasterBild = (stuecke, e = 'cm') => bildAus(stuecke, { e, raster: true });
export const skizze = (stuecke, e = 'cm') => bildAus(stuecke, { e });

// ---------- Zusammengesetzte Figuren ----------
// Aus den Teilen entsteht der Umriss: Wo zwei Teile aneinanderstoßen, wird der Rand zur gestrichelten Zerlegungslinie.
// Stößt ein Loch an den Rand (ein Halbkreis ist aus einer Seite ausgeschnitten), fällt das gemeinsame Stück ganz weg.
export function verbund(teile, { nummern = false, zerlegt = true } = {}) {
  const feste = teile.filter((t) => t.stil !== 'geist'), umriss = [], trenn = [];
  const strecken = feste.flatMap((t, i) => teilRand(t).filter(Array.isArray).map((s) => ({ s, i, loch: t.stil === 'loch' })));
  const auf = ([a, b], q) => { const l2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2; if (Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) > 1e-6 * Math.sqrt(l2)) return null; return ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / l2; };
  const punkt = ([a, b], t) => [rund1(a[0] + t * (b[0] - a[0])), rund1(a[1] + t * (b[1] - a[1]))];
  for (const x of strecken) {
    const weg = [];
    for (const y of strecken) { if (y.i === x.i) continue;
      const t0 = auf(x.s, y.s[0]), t1 = auf(x.s, y.s[1]);
      if (t0 == null || t1 == null) continue;
      const von = Math.max(0, Math.min(t0, t1)), bis = Math.min(1, Math.max(t0, t1));
      if (bis - von > 1e-6) { weg.push([von, bis]); if (zerlegt && !x.loch && !y.loch && x.i < y.i) trenn.push([punkt(x.s, von), punkt(x.s, bis)]); } }
    weg.sort((p, q) => p[0] - q[0]);
    let t = 0;
    for (const [von, bis] of weg) { if (von - t > 1e-6) umriss.push([punkt(x.s, t), punkt(x.s, von)]); t = Math.max(t, bis); }
    if (1 - t > 1e-6) umriss.push([punkt(x.s, t), punkt(x.s, 1)]);
  }
  for (const t of feste) for (const s of teilRand(t)) if (!Array.isArray(s)) umriss.push(s);
  return { teile, umriss, trenn, hoehen: [], masse: [], ...(nummern ? { nummern: true } : {}) };
}
// Maß an einer Strecke eines Stücks.
export const mass = (p, q, text, extra = {}) => ({ p, q, ...(text == null ? { frage: true } : { text }), ...extra });
