// Gemeinsame Bausteine für Klasse 8, Kapitel 4 „Lineare Gleichungssysteme“ (ADR 0071).
// Grilling mit Nils (2026-12-02): Die Gleichungen stehen untereinander mit (1) und (2), die Lösung ist ein Zahlenpaar (x; y), der
// Schnittpunkt heißt S(x|y). Kein L = {…}. F: natürliche Zahlen, immer mit Bild oder Wertetabelle, beide Gleichungen schon nach y aufgelöst.
// G: ganze Zahlen. M: erst umformen, Sachaufgaben. E: Brüche, Parameter, Fehlersuche, Begründungen.
// Der Rechenweg ist geführt: In Zeile 1 der Umformungskette steht die Gleichung, die beim Gleichsetzen, Einsetzen oder Addieren entsteht
// (Ansatz), dann wird sie gelöst, am Ende steht das Zahlenpaar. Gerechnet wird mit Brüchen aus ganzen Zahlen.

import { musterKette } from '../../tests/gleichung-muster.mjs';
import { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, zuordnen, H, S, einfach, zt, qt, kl, gl, rhs, pt, P, zahl, fl, luecken, lk, LK, wertetabelle, wbild, punkte, zeichne, karten, termGl, lueckenGl,
  sbild, ks, kbild, lbild, gerade, gitterpunkte, NAMEN, STILE, PKT, Q, q, plus, minus, mal, durch, neg, betrag, gleich, ganz, wert, fx, BEREICH, KLEIN, KLEIN_F, FREI, URTEIL } from './8-3-funktionen.mjs';
import { ohneUndefined } from './6-3-koerper.mjs';
import { teil, sach, teilWahl } from '../werkzeug.mjs';
import { mbBild, steigung, abschnitt, dt, kehr, rech, passt } from './8-3-funktionen.mjs';
export { teil, sach, teilWahl, mbBild, steigung, abschnitt, dt, kehr, rech, passt };
import { termWert } from '../../src/schueler/term.js';

export { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, zuordnen, H, S, einfach, zt, qt, kl, gl, rhs, pt, P, zahl, fl, luecken, lk, LK, wertetabelle, wbild, punkte, zeichne, karten, termGl, lueckenGl,
  sbild, ks, kbild, lbild, gerade, gitterpunkte, NAMEN, STILE, PKT, Q, q, plus, minus, mal, durch, neg, betrag, gleich, ganz, wert, fx, BEREICH, KLEIN, KLEIN_F, FREI, URTEIL, ohneUndefined };

// ---------- Terme und Gleichungen mit x und y ----------
// Ein Glied ist [Vorzahl, Variable]; die Variable '' ist eine Zahl ohne Variable. „3x − 2y + 5“, „−x + 4“, „1⁄2x“.
const gliedText = (k, v) => (v && gleich(betrag(k), 1) ? v : `${qt(betrag(k))}${v}`);
export function summe(glieder) {
  const g = glieder.filter(([k]) => q(k).z !== 0);
  if (!g.length) return '0';
  return g.map(([k, v], i) => (i === 0 ? `${q(k).z < 0 ? '−' : ''}${gliedText(k, v)}` : `${q(k).z < 0 ? '−' : '+'} ${gliedText(k, v)}`)).join(' ');
}
// Eine lineare Gleichung mit x und y: links und rechts stehen Glieder. Daraus folgen der Text und die Form a·x + b·y = c.
export function G(links, rechts) {
  const k = (v) => minus(links.filter((g) => g[1] === v).reduce((s, g) => plus(s, g[0]), Q(0)), rechts.filter((g) => g[1] === v).reduce((s, g) => plus(s, g[0]), Q(0)));
  return { text: `${summe(links)} = ${summe(rechts)}`, links: summe(links), rechts: summe(rechts), a: k('x'), b: k('y'), c: neg(k('')), L: links, R: rechts };
}
// Eine Seite mit eingesetzten Zahlen: „2 · 3 + 5“, „−(−2) + 4“. Und ihr Wert.
export function setze(glieder, x, y) {
  const g = glieder.filter(([k]) => q(k).z !== 0);
  if (!g.length) return '0';
  return g.map(([k, v], i) => { const val = v === 'x' ? x : v === 'y' ? y : null, m = q(k).z < 0, kb = betrag(k);
    const kern = v ? (gleich(kb, 1) ? (i === 0 && !m ? qt(val) : kl(val)) : `${qt(kb)} · ${kl(val)}`) : qt(kb);
    return i === 0 ? `${m ? '−' : ''}${kern}` : `${m ? '−' : '+'} ${kern}`; }).join(' ');
}
export const seitenwert = (glieder, x, y) => glieder.reduce((s, [k, v]) => plus(s, mal(k, v === 'x' ? x : v === 'y' ? y : 1)), Q(0));
// Die Seite, auf der gerechnet wird: Steht links nur y oder x, ist es die rechte.
export const rechenseite = (g) => (g.L.length === 1 && gleich(g.L[0][0], 1) && g.L[0][1] ? 'rechte' : 'linke');
export const einS = (g, x, y) => setze(rechenseite(g) === 'rechte' ? g.R : g.L, x, y);
export const wertS = (g, x, y) => seitenwert(rechenseite(g) === 'rechte' ? g.R : g.L, x, y);
export const yBei = (g, x) => durch(minus(g.c, mal(g.a, x)), g.b), xBei = (g, y) => durch(minus(g.c, mal(g.b, y)), g.a);
// Häufige Formen: y = mx + b, x = py + q, ax + by = c.
export const GY = (m, b) => G([[1, 'y']], [[m, 'x'], [b, '']]);
export const GX = (p, r) => G([[1, 'x']], [[p, 'y'], [r, '']]);
export const GS = (a, b, c) => G([[a, 'x'], [b, 'y']], [[c, '']]);
// Steigung und y-Achsenabschnitt der Geraden zu einer Gleichung (b ≠ 0).
export const mb = (g) => [neg(durch(g.a, g.b)), durch(g.c, g.b)];
export const erfuellt = (g, x, y) => gleich(plus(mal(g.a, x), mal(g.b, y)), g.c);
// Lösung des Systems: { art: 'eine', x, y }, { art: 'keine' } oder { art: 'unendlich' }.
export function loese(g1, g2) {
  const det = minus(mal(g1.a, g2.b), mal(g2.a, g1.b));
  if (det.z !== 0) return { art: 'eine', x: durch(minus(mal(g1.c, g2.b), mal(g2.c, g1.b)), det), y: durch(minus(mal(g1.a, g2.c), mal(g2.a, g1.c)), det) };
  const gleichC = gleich(mal(g1.a, g2.c), mal(g2.a, g1.c)) && gleich(mal(g1.b, g2.c), mal(g2.b, g1.c));
  return { art: gleichC ? 'unendlich' : 'keine' };
}
// Die beiden Gleichungen untereinander, wie sie im Auftrag stehen.
export const SYS = (g1, g2) => [`(1) ${g1.text}`, `(2) ${g2.text}`];
export const paar = (x, y) => `(${qt(x)}; ${qt(y)})`;
export const ANZAHL = { eine: 'genau eine Lösung', keine: 'keine Lösung', unendlich: 'unendlich viele Lösungen' };

// ---------- Bilder ----------
// Beide Geraden eines Systems im Koordinatensystem (g und h). Liefert null, wenn eine Gerade im Bild keine zwei Gitterpunkte hat.
export function sysBild(r, g1, g2, teile = {}) {
  const linien = [];
  for (const [i, g] of [g1, g2].entries()) { if (g == null) continue; const [m, b] = mb(g); if (gitterpunkte(m, b, r).length < 2) return null; linien.push(gerade(m, b, r, NAMEN[i], STILE[i])); }
  return kbild(r, { linien, ...teile });
}
export const imBild = (r, x, y, rand = 1) => ganz(x) && ganz(y) && q(x).z >= r.x0 + rand && q(x).z <= r.x1 - rand && q(y).z >= r.y0 + rand && q(y).z <= r.y1 - rand;
export const R = (n) => BEREICH[n];

// ---------- Systeme ziehen ----------
// Zwei Geraden y = m1·x + b1 und y = m2·x + b2 mit ganzzahligem Schnittpunkt. F: natürliche Zahlen, eine Gerade steigt schneller.
// o.bild: Beide Geraden und der Schnittpunkt passen ins Koordinatensystem der Stufe.
export function zweiGeraden(n, o = {}) {
  const r = o.bereich ?? R(n);
  return suche(() => {
    const x = n === 'F' ? zz(1, 5) : suche(() => zz(-4, 5), (v) => v !== 0 || o.nullOk);
    const m1 = n === 'F' ? zz(1, 3) : suche(() => zz(-3, 4), (v) => v !== 0), m2 = n === 'F' ? zz(0, 3) : suche(() => zz(-3, 4), (v) => v !== m1 && (v !== 0 || o.waagrecht));
    const y = n === 'F' ? zz(2, 9) : zz(-5, 7), b1 = y - m1 * x, b2 = y - m2 * x;
    return { x, y, m1: Q(m1), b1: Q(b1), m2: Q(m2), b2: Q(b2) };
  }, (v) => !gleich(v.m1, v.m2) && (n !== 'F' || (v.b1.z >= 0 && v.b2.z >= 0 && v.m2.z > 0)) && Math.abs(v.b1.z) <= 12 && Math.abs(v.b2.z) <= 12 && (o.ohneNull ? v.b1.z !== 0 && v.b2.z !== 0 : true)
    && (!o.bild || (imBild(r, v.x, v.y, 0) && gitterpunkte(v.m1, v.b1, r).length >= 3 && gitterpunkte(v.m2, v.b2, r).length >= 3 && Math.abs(v.b1.z) <= r.y1 && Math.abs(v.b2.z) <= r.y1 && v.b1.z >= r.y0 && v.b2.z >= r.y0)));
}

// ---------- Format „gleichung“ für Gleichungssysteme ----------
// Umformungen zur Auswahl auf G: alle Schritte der beiden Musterwege, dazu jeweils die Gegenrechnung.
const GEGEN = { '+': '−', '−': '+', '·': ':', ':': '·' };
const mitV = (text, v) => (v === 'x' ? text : String(text).replaceAll('x', v));
const mitX = (text, v) => (v === 'x' ? text : String(text).replaceAll(v, 'x'));
export function musterweg(gleichung, v = 'x', bleib = false) { return musterKette({ gleichung: mitX(gleichung, v) }, { bleib }).map((z) => ({ ...z, ...(z.links != null ? { links: mitV(z.links, v), rechts: mitV(z.rechts, v) } : {}), op: mitV(z.op, v) })); }
export function schritteFuer(gleichung, v = 'x') {
  const ops = [...new Set([false, true].flatMap((b) => musterweg(gleichung, v, b).map((z) => z.op).filter(Boolean)))];
  return [...new Set(ops.flatMap((o) => [o, `${GEGEN[o[0]]}${o.slice(1)}`]))].sort((a, b) => '+−·:'.indexOf(a[0]) - '+−·:'.indexOf(b[0]) || a.localeCompare(b));
}
// Aufgabe im Format „gleichung“ zu einem System.
// o: { ansatz (Gleichung mit einer Variable als Text), variable ('x' oder 'y'), weg ('kette', 'ergebnis' oder 'paar'), ansatzFehler [[Gleichung, Fehlvorstellung]],
//      paarFehler [[x, y, Fehlvorstellung]], punktprobe, vorab, fuer, aufstellen, antwort, kettentext, paartext, bild, nachweis, ohneSystem }
// Lösung einer Gleichung mit einer Variable (linear), als Bruch; null, wenn es keine eindeutige gibt.
export function wurzel(gleichung, v = 'x') {
  const [l, r] = gleichung.split(' = '), f = (t) => { const a = termWert(l, { [v]: t }), b = termWert(r, { [v]: t }); return a && b ? minus(Q(Number(a.z), Number(a.n)), Q(Number(b.z), Number(b.n))) : null; };
  const f0 = f('0'), f1 = f('1');
  if (!f0 || !f1 || gleich(f0, f1)) return null;
  return durch(f0, minus(f0, f1));
}
export function lgs(n, text, g1, g2, hilfen, o = {}) {
  const l = loese(g1, g2);
  if (l.art !== 'eine') throw new Error(`System ohne eindeutige Lösung: ${g1.text} und ${g2.text}`);
  const v = o.variable ?? 'x', u = v === 'x' ? 'y' : 'x', weg = o.weg ?? 'kette', sol = { x: l.x, y: l.y };
  if (o.ansatz && !gleich(wurzel(o.ansatz, v) ?? Q(99999), sol[v])) throw new Error(`Ansatz ${o.ansatz} hat nicht die Lösung ${v} = ${qt(sol[v])} (${g1.text}; ${g2.text})`);
  const pf = [...(o.paarFehler ?? []), [l.x, l.x, 'lgs-nur-eine-variable'], [l.y, l.y, 'lgs-nur-eine-variable']].filter(([x, y]) => !(gleich(x, l.x) && gleich(y, l.y)) && !(gleich(x, l.y) && gleich(y, l.x))).filter(([x, y], i, liste) => liste.findIndex(([a, b]) => gleich(a, x) && gleich(b, y)) === i).map(([x, y, fehlvorstellung]) => ({ wert: [qt(x), qt(y)], fehlvorstellung }));
  const kette = weg === 'kette' ? musterweg(o.ansatz, v) : null;
  // Ein Ansatz, der schon die Lösung ist („x = 5“), ist keine Rechnung: neu ziehen.
  if (weg === 'kette' && (kette.length < 2 || (n === 'G' && schritteFuer(o.ansatz, v).length < 2))) return null;
  const af = (o.ansatzFehler ?? []).filter(([gl]) => gl && wurzel(gl, v) && !gleich(wurzel(gl, v), sol[v])).filter(([gl], i, liste) => liste.findIndex(([x]) => x === gl) === i);
  const paartext = o.paartext ?? (weg === 'paar' ? undefined : `Berechne auch ${u}. Gib dann die Lösung als Zahlenpaar (x; y) an.`);
  return ohneUndefined({ format: 'gleichung', text, system: [g1.text, g2.text], gleichung: o.ansatz ?? g1.text, loesung: qt(sol[v]), variable: v === 'x' ? undefined : v, weg, tasten: ['x', 'y'],
    ...(weg === 'kette' ? { ansatz: true, zeilen: Math.min(8, kette.length), ...(n === 'G' ? { schritte: schritteFuer(o.ansatz, v) } : {}),
      ansatzFehler: af.map(([gleichung, fehlvorstellung]) => ({ gleichung, fehlvorstellung })), kettentext: o.kettentext } : {}),
    ...(weg === 'ergebnis' ? { ergebnistext: o.kettentext ?? `Löse die Gleichung ${o.ansatz}. Gib ${v} an.` } : {}),
    vorab: o.vorab, fuer: o.fuer, aufstellen: o.aufstellen,
    paar: { loesung: [qt(l.x), qt(l.y)], text: paartext, typischeFehler: pf },
    punktprobe: o.punktprobe ? true : undefined, antwort: o.antwort, typischeFehler: [], hilfen, bild: o.bild,
    nachweis: [{ art: 'system', gleichungen: [g1.text, g2.text], x: qt(l.x), y: qt(l.y), ziel: 'paar' }, ...(o.ansatz ? [{ art: 'ansatz', gleichung: o.ansatz, variable: v, wert: qt(sol[v]) }] : []), ...(o.nachweis ?? [])] });
}
// Auftrag mit den beiden Gleichungen in eigenen Zeilen: Sätze davor, (1), (2), Sätze danach.
export const mitSys = (n, vor, g1, g2, ...nach) => Z(vor ? S(n, ...[vor].flat()) : null, ...SYS(g1, g2), S(n, ...nach));
export const wahlteil = (text, richtig, falsche) => ({ art: 'wahl', text, optionen: mische([opt(richtig, true), ...falsche.map(([x, fv]) => opt(x, false, fv))]) });
export const antwort = (richtig, falsche) => ({ text: 'Wähle den passenden Antwortsatz.', optionen: mische([opt(richtig, true), ...falsche.map(([x, fv]) => opt(x, false, fv))]) });

// ---------- Ansätze der drei Verfahren ----------
const klammer = (text) => (/^[^ ]+$/.test(text) && !text.startsWith('−') ? text : `(${text})`);
// Gleichsetzen: Beide Gleichungen sind nach derselben Variable (oder demselben Term) aufgelöst.
export const gleichsetzen = (g1, g2) => `${g1.rechts} = ${g2.rechts}`;
// Einsetzen: Gleichung `auf` ist nach y (oder x) aufgelöst, ihr Term kommt in die andere Gleichung a·x + b·y = c.
// Liefert den Ansatz und die Fassung ohne Klammer (nur das erste Glied wird malgenommen).
export function einsetzen(auf, in_, v = 'y') {
  const u = v === 'y' ? 'x' : 'y', term = auf.rechts, kv = v === 'y' ? in_.b : in_.a, ku = v === 'y' ? in_.a : in_.b;
  // Der eingesetzte Term als Glieder: Vorzahl von u und Zahl.
  const tu = v === 'y' ? neg(durch(auf.a, auf.b)) : neg(durch(auf.b, auf.a)), tc = v === 'y' ? durch(auf.c, auf.b) : durch(auf.c, auf.a);
  const mitKlammer = gleich(kv, 1) ? klammer(term) : gleich(kv, -1) ? `− ${klammer(term)}` : `${q(kv).z < 0 ? '−' : '+'} ${qt(betrag(kv))} · ${klammer(term)}`;
  const vorn = summe([[ku, u]]), eins = gleich(kv, 1) || gleich(kv, -1);
  const links = ku.z === 0 ? mitKlammer.replace(/^\+ /, '').replace(/^− /, '−') : gleich(kv, 1) ? `${vorn} + ${mitKlammer}` : `${vorn} ${mitKlammer}`;
  return { ansatz: `${links} = ${qt(in_.c)}`,
    // Ohne Klammer: Nur das erste Glied des Terms bekommt die Vorzahl (und bei „−“ das Vorzeichen).
    ohneKlammer: tc.z !== 0 && !gleich(kv, 1) ? `${summe([[plus(ku, mal(kv, tu)), u], [tc, '']])} = ${qt(in_.c)}` : null,
    variable: u, eins };
}
// Addieren oder Subtrahieren: Die Vorzahlen von `weg` sind gleich (subtrahieren) oder entgegengesetzt (addieren).
// Liefert { art: 'plus' | 'minus', ansatz, variable } oder null.
export function addieren(g1, g2, weg = 'y') {
  const k1 = weg === 'y' ? g1.b : g1.a, k2 = weg === 'y' ? g2.b : g2.a, u = weg === 'y' ? 'x' : 'y', u1 = weg === 'y' ? g1.a : g1.b, u2 = weg === 'y' ? g2.a : g2.b;
  if (k1.z === 0) return null;
  const art = gleich(k1, neg(k2)) ? 'plus' : gleich(k1, k2) ? 'minus' : null;
  if (!art) return null;
  const f = art === 'plus' ? plus : minus, ku = f(u1, u2), c = f(g1.c, g2.c);
  if (ku.z === 0) return null;
  return { art, variable: u, ansatz: `${summe([[ku, u]])} = ${qt(c)}`, ku, c,
    // Beim Subtrahieren die rechten Seiten addiert, oder das Glied mit der zweiten Variable nicht richtig abgezogen.
    falschRechts: art === 'minus' ? `${summe([[ku, u]])} = ${qt(plus(g1.c, g2.c))}` : `${summe([[ku, u]])} = ${qt(minus(g1.c, g2.c))}`,
    falschLinks: art === 'minus' && plus(u1, u2).z !== 0 ? `${summe([[plus(u1, u2), u]])} = ${qt(c)}` : null };
}
// Eine Gleichung vervielfachen: jedes Glied mal k.
export const mal_ = (g, k) => GS(mal(g.a, k), mal(g.b, k), mal(g.c, k));

// ---------- Nachweise (tools/pruefe-lgs8.mjs rechnet sie unabhängig nach) ----------
// Das System hat die Lösung (x; y). ziel: 'paar', { luecken: [nx, ny] }, 'option', { nachfrage: true } oder null.
export const SYSTEM = (g1, g2, x, y, ziel = null) => ohneUndefined({ art: 'system', gleichungen: [g1.text, g2.text], x: qt(x), y: qt(y), ziel: ziel ?? undefined });
// Das Zahlenpaar erfüllt die Gleichung (oder nicht).
export const ERF = (g, x, y, ist = true, extra = {}) => ({ art: 'erfuellt', gleichung: g.text, x: qt(x), y: qt(y), ist, ...extra });
// Das System hat so viele Lösungen: 'eine', 'keine' oder 'unendlich'.
export const ANZ = (g1, g2, anzahl, extra = {}) => ({ art: 'anzahl', gleichungen: [g1.text, g2.text], anzahl, ...extra });
// Zwei Gleichungen beschreiben dieselben Zahlenpaare (umstellen, vervielfachen).
export const GLEICHE = (von, nach, extra = {}) => ({ art: 'gleichegleichung', von: typeof von === 'string' ? von : von.text, nach: typeof nach === 'string' ? nach : nach.text, ...extra });
// Die Geraden im Bild gehören zu den Gleichungen (in der Reihenfolge g, h).
export const BILDSYS = (g1, g2) => ohneUndefined({ art: 'bildsystem', gleichungen: [g1?.text, g2?.text].filter(Boolean) });
// Ein Zahlenwert, den der Prüfer durch Einsetzen bestätigt: term mit x und y an der Lösung des Systems.
export const AUSWERT = (term, x, y, wert_, ziel = 'loesung') => ({ art: 'auswert', term, x: qt(x), y: qt(y), wert: qt(wert_), ziel });
export const TEIL = (e) => ({ ...e, teil: true });
// Die richtige Antwort nennt den Ansatz mit dieser Lösung, die falschen Antworten nicht.
export const ANSATZOPT = (variable, wert_) => ({ art: 'ansatzoption', variable, wert: qt(wert_) });
// Welche Rechnung lässt die Variable wegfallen: 'plus' oder 'minus'.
export const WEGFALL = (g1, g2, weg, rechnung) => ({ art: 'wegfall', gleichungen: [g1.text, g2.text], weg, rechnung });
