// Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061): 5 Meilensteine, das Format „term“ mit der Rückmeldung „fast richtig“,
// vier Bilder für Terme und ein Prüfer, der jeden Term mit Zahlen nachrechnet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { liesTerm, polynom, polyText, gleichwertig, termWert, variablenVon, pruefeTerm, vereinfachtMangel, ausgeklammertMangel, NACHBESSERN_TERM } from '../src/schueler/term.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';
import { termHatBild } from '../tools/pruefe-terme.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(7), sechs = lies(6), fuenf = lies(5);
const index = L.indexiere(pool);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const drei = pool.kapitel[2];
const kap3 = pool.aufgaben.filter((a) => a.id.startsWith('7.3.'));
const terme = kap3.filter((a) => a.format === 'term');
const mangel = (text) => vereinfachtMangel(liesTerm(text));

test('Kapitel 3 hat 5 Meilensteine mit je 2 Lernzielen, zusammen 240 Aufgaben', () => {
  assert.equal(drei.titel, 'Rechnen mit Termen');
  assert.deepEqual(drei.unterkapitel.map((x) => x.id), ['7.3.1', '7.3.2', '7.3.3', '7.3.4', '7.3.5']);
  assert.equal(kap3.length, 240);
  for (const x of drei.unterkapitel) {
    assert.equal(x.lernziele.length, 2, x.id);
    for (const l of x.lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
  }
});

test('Terme lesen: Malpunkt, weggelassener Malpunkt, Hochzahlen, Dezimalzahlen und Brüche als Vorzahl', () => {
  assert.ok(gleichwertig('3 · x', '3x'));
  assert.ok(gleichwertig('x · 3', '3x'));
  assert.ok(gleichwertig('x · x', 'x²'));
  assert.ok(gleichwertig('2a · 3b', '6ab'));
  assert.ok(gleichwertig('3 · (x + 2)', '3x + 6'));
  assert.ok(gleichwertig('−(x − 4)', '4 − x'));
  assert.ok(gleichwertig('0,5x + 1,5x', '2x'));
  assert.ok(gleichwertig('1⁄2x + 1⁄2x', 'x'));
  assert.ok(gleichwertig('12x : 4', '3x'));
  assert.ok(gleichwertig('(6x + 9) : 3', '2x + 3'));
  assert.ok(!gleichwertig('3x + 4', '7x'));
  assert.ok(!gleichwertig('x²', '2x'));
  assert.ok(!gleichwertig('3 · (x + 2)', '3x + 2'));
  assert.ok(!gleichwertig('2x + 3y', '5xy'));
  // Ein Minus zwischen zwei Gliedern ist dasselbe wie das normale Minuszeichen der Tastatur.
  assert.ok(gleichwertig('5x - 2', '5x − 2'));
  assert.equal(polynom(liesTerm('3x +')), null);
  assert.equal(polynom(liesTerm('(3x + 2')), null);
  assert.deepEqual(variablenVon('2ab − 3x + 1'), ['a', 'b', 'x']);
});

test('Termwert: Für die Variable wird eingesetzt, negative Zahlen stehen dabei in Klammern', () => {
  const wert = (t, e) => { const q = termWert(t, e); return q.z / q.n; };
  assert.equal(wert('3x + 4', { x: 5 }), 19);
  assert.equal(wert('x²', { x: -3 }), 9);
  assert.equal(wert('0,5x', { x: '−3' }), -1.5);
  assert.equal(termWert('3x + y', { x: 1 }), null);
  assert.equal(wert('2 · (a − b)', { a: 7, b: 10 }), -6);
  assert.equal(wert('10 − 2x', { x: -4 }), 18);
});

test('Fertig vereinfacht: Klammern, Produkte, gleichartige Glieder und die Schreibweise', () => {
  for (const t of ['3x + 4', '5x − 2y + 1', '−x', 'x² + 2x', '6ab', '0,5x − 1', '7', 'x']) assert.equal(mangel(t), null, t);
  assert.equal(mangel('3 · (x + 2)'), 'klammer');
  assert.equal(mangel('2x · 3'), 'produkt');
  assert.equal(mangel('x · x'), 'produkt');
  assert.equal(mangel('3x + 2x'), 'zusammenfassen');
  assert.equal(mangel('3x + 4 + 2'), 'zusammenfassen');
  assert.equal(mangel('x · 3 + 1'), 'schreibweise');
  assert.equal(mangel('1x + 4'), 'schreibweise');
  assert.equal(mangel('3x + −2'), 'schreibweise');
  // Der Malpunkt und die Reihenfolge der Glieder sind erlaubt.
  assert.equal(mangel('3 · x + 4'), null);
  assert.equal(mangel('4 + 3x'), null);
  assert.equal(ausgeklammertMangel(liesTerm('3 · (x + 2)')), null);
  assert.equal(ausgeklammertMangel(liesTerm('3x + 6')), 'ausklammern');
  assert.equal(ausgeklammertMangel(liesTerm('2 · (2x + 4)')), 'ausklammern');
});

test('Polynom als Text: übliche Schreibweise mit der Zahl am Ende', () => {
  const text = (t, o) => polyText(polynom(liesTerm(t)), o);
  assert.equal(text('4 + 3x'), '3x + 4');
  assert.equal(text('2x − 5x'), '−3x');
  assert.equal(text('x · x + x'), 'x² + x');
  assert.equal(text('3x + 4', { mal: true }), '3 · x + 4');
  assert.equal(text('x − x'), '0');
});

test('Term-Aufgaben: Die Lösung ist richtig, jeder typische Fehler ist falsch und trägt seine Fehlvorstellung', () => {
  assert.ok(terme.length >= 90, `nur ${terme.length} Term-Aufgaben`);
  for (const a of terme) {
    assert.deepEqual(L.pruefeAntwort(a, a.loesung), RICHTIG, a.id);
    assert.deepEqual(L.pruefeAntwort(a, `u = ${a.loesung}`), RICHTIG, a.id);
    assert.equal(L.pruefeAntwort(a, '').richtig, false, a.id);
    for (const v of variablenVon(a.loesung)) assert.ok(a.variablen.includes(v), `${a.id}: Variable ${v} fehlt auf der Tastatur`);
    assert.ok(a.typischeFehler?.length >= 1, `${a.id}: kein typischer Fehler`);
    for (const f of a.typischeFehler) {
      const e = L.pruefeAntwort(a, f.wert);
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
      assert.ok(!e.nachbessern, `${a.id}: ${f.wert} wäre nur „fast richtig“`);
    }
  }
});

test('Fast richtig: Ein gleichwertiger, aber unfertiger Term kostet keinen Versuch und nennt den nächsten Schritt', () => {
  const streng = terme.filter((a) => !a.form), frei = terme.filter((a) => a.form === 'frei'), aus = terme.filter((a) => a.form === 'ausgeklammert');
  assert.ok(streng.length >= 50 && frei.length >= 5);
  assert.equal(aus.length, 2, 'Ausklammern gibt es nur in zwei Aufgaben');
  assert.ok(aus.every((a) => a.niveau === 'E' && a.lernziel === '7.3.5-D2'));
  for (const a of streng) {
    const e = pruefeTerm(a, `${a.loesung} + 0`);
    assert.equal(e.richtig, false, a.id);
    assert.equal(e.fehlvorstellung, 'term-nicht-fertig', a.id);
    assert.ok(NACHBESSERN_TERM[e.nachbessern]?.includes('keinen Versuch'), `${a.id}: ${e.nachbessern}`);
  }
  // Beim Aufstellen zählt jeder gleichwertige Term.
  for (const a of frei) assert.deepEqual(pruefeTerm(a, `(${a.loesung}) + 0`), RICHTIG, a.id);
  // Beim Ausklammern ist die ausmultiplizierte Form nur fast richtig.
  for (const a of aus) assert.equal(pruefeTerm(a, polyText(polynom(liesTerm(a.loesung)))).nachbessern, 'term-ausklammern', a.id);
  assert.equal(pruefeTerm(streng[0], '3x +').nachbessern, 'term-lesen');
  assert.ok(Object.values(NACHBESSERN_TERM).every((t) => t.includes('keinen Versuch')));
});

test('Staffel: F und G mit einer Variablen und ohne freie Terme auf F, Brüche und x³ nur auf E', () => {
  for (const a of kap3.filter((x) => x.niveau === 'F')) {
    assert.ok(termHatBild(a), `${a.id} ohne Bild oder Wertetabelle`);
    assert.notEqual(a.format, 'term', `${a.id}: freie Term-Eingabe auf F`);
  }
  for (const a of terme.filter((x) => x.niveau === 'G')) assert.ok(a.variablen.length <= 1, `${a.id}: ${a.variablen}`);
  for (const a of kap3.filter((x) => x.niveau !== 'E')) assert.doesNotMatch(JSON.stringify([a.text, a.optionen, a.loesung]), /³|⁄/, a.id);
  for (const a of kap3.filter((x) => ['F', 'G'].includes(x.niveau))) assert.doesNotMatch(JSON.stringify([a.text, a.optionen, a.loesung]), /²/, a.id);
  for (const a of kap3) assert.doesNotMatch(JSON.stringify([a.text, a.optionen, a.hilfen]), /Koeffizient/, a.id);
  // Jede Niveaugruppe auf G hat mindestens drei Bilder.
  for (const x of drei.unterkapitel) for (const l of x.lernziele) assert.ok(kap3.filter((a) => a.lernziel === l.id && a.niveau === 'G' && termHatBild(a)).length >= 3, l.id);
});

test('Heftaufgaben: nur in 3.4 und 3.5, auf M und E je eine von sechs', () => {
  const heft = kap3.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${a.lernziel}|${a.niveau}`).sort(), ['7.3.4-K1', '7.3.4-K2', '7.3.5-D1', '7.3.5-D2'].flatMap((l) => [`${l}|E`, `${l}|M`]).sort());
  for (const a of heft) assert.match(a.text, /Heft/, a.id);
});

test('Die neuen Fehlvorstellungen kommen vor und haben einen Hinweis für das Kind', () => {
  const neu = ['term-ungleichartig', 'minusklammer-halb', 'einsetzen-ohne-klammer', 'quadrat-verdoppelt', 'term-aneinandergereiht', 'variable-als-gegenstand'];
  const genutzt = new Set(kap3.flatMap((a) => [...(a.typischeFehler ?? []), ...(a.optionen ?? []), ...(a.teile ?? []).flatMap((t) => t.typischeFehler ?? [])].map((f) => f.fehlvorstellung).filter(Boolean)));
  for (const f of [...neu, 'term-nicht-fertig']) assert.ok(pool.fehlvorstellungen[f]?.hinweis, `${f}: kein Hinweis`);
  for (const f of neu) assert.ok(genutzt.has(f), `${f} kommt in keiner Aufgabe vor`);
});

test('Der Prüfer rechnet jeden Term nach: Eine falsche Lösung fällt auf', () => {
  const kopie = structuredClone(pool);
  const a = kopie.aufgaben.find((x) => x.id.startsWith('7.3.4') && x.format === 'term' && !x.form);
  a.loesung = `${a.loesung} + 1`;
  const { fehler } = pruefePool(kopie, [fuenf, sechs]);
  assert.ok(fehler.some((f) => f.startsWith(a.id)), `${a.id}: kein Fehler gemeldet`);
});

test('Der Prüfer rechnet jeden Term nach: Ein typischer Fehler, der richtig wäre, fällt auf', () => {
  const kopie = structuredClone(pool);
  const a = kopie.aufgaben.find((x) => x.id.startsWith('7.3.2') && x.format === 'term');
  a.typischeFehler[0].wert = `(${a.loesung}) · 1`;
  const { fehler } = pruefePool(kopie, [fuenf, sechs]);
  assert.ok(fehler.some((f) => f.startsWith(a.id)), `${a.id}: kein Fehler gemeldet`);
});

test('Der Prüfer liest den Term aus dem Bild: Ein falsches Stück im Streckenbild fällt auf', () => {
  const kopie = structuredClone(pool);
  const a = kopie.aufgaben.find((x) => x.id.startsWith('7.3.') && x.bild?.art === 'streckenbild' && x.nachweis?.some((n) => n.aus === 'bild' || n.zu === 'bild'));
  const st = a.bild.reihen[0].stuecke.find((x) => x.art === 'zahl' && !x.weg) ?? a.bild.reihen[0].stuecke[0];
  st.t = st.art === 'zahl' ? String(Number(st.t) + 1) : '7';
  const { fehler } = pruefePool(kopie, [fuenf, sechs]);
  assert.ok(fehler.some((f) => f.startsWith(a.id)), `${a.id}: kein Fehler gemeldet`);
});

test('Sprachregel: Auf F steht der Malpunkt im Term, das Wort dafür kommt aber nicht vor', () => {
  for (const a of kap3.filter((x) => x.niveau === 'F')) {
    assert.doesNotMatch(JSON.stringify([a.text, a.hilfen]), /Malpunkt|gleichartig|ausmultiplizier|Quotient|Wertetabelle/, a.id);
    assert.doesNotMatch(JSON.stringify([a.text, a.optionen, a.loesung]), /\d[a-z]\b/, `${a.id}: Term ohne Malpunkt`);
  }
});
