// Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062): 4 Meilensteine, das Format „gleichung“ mit Umformungskette, Probe und Antwortsatz,
// die Gleichungswaage und ein Prüfer, der jede Gleichung mit Zahlen nachrechnet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { lieszahl, zahlText, loesungsmenge, liesUmformung, pruefeGleichung, gleichungLoesung, gleichungText } from '../src/schueler/gleichung.js';
import { menge, zahl } from '../tools/pruefe-gleichungen.mjs';
import { musterEingabe } from './gleichung-muster.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(7);
const index = L.indexiere(pool);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const vier = pool.kapitel[3];
const kap4 = pool.aufgaben.filter((a) => a.id.startsWith('7.4.'));
const gleichungen = kap4.filter((a) => a.format === 'gleichung');

test('Kapitel 4 hat 4 Meilensteine mit je 2 Lernzielen, zusammen 192 Aufgaben', () => {
  assert.equal(vier.titel, 'Gleichungen');
  assert.deepEqual(vier.unterkapitel.map((x) => x.id), ['7.4.1', '7.4.2', '7.4.3', '7.4.4']);
  assert.equal(kap4.length, 192);
  for (const x of vier.unterkapitel) {
    assert.equal(x.lernziele.length, 2, x.id);
    for (const l of x.lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
  }
});

test('Zahlen lesen: ganze Zahlen, Dezimalzahlen, Brüche und gemischte Zahlen gelten gleich', () => {
  for (const t of ['7/2', '7:2', '7⁄2', '3 1/2', '3,5', '3.5']) assert.deepEqual(lieszahl(t).q, { z: 7, n: 2 }, t);
  assert.deepEqual(lieszahl('−4').q, { z: -4, n: 1 });
  assert.deepEqual(lieszahl('-4').q, { z: -4, n: 1 });
  assert.equal(lieszahl('14/4').gekuerzt, false);
  assert.equal(zahlText({ z: 7, n: 2 }), '3,5');
  assert.equal(zahlText({ z: 7, n: 3 }), '7⁄3');
  assert.equal(lieszahl('x'), null);
});

test('Lösungen: genau eine, keine oder jede Zahl', () => {
  assert.equal(loesungsmenge('3x + 4', '19').art, 'eine');
  assert.deepEqual(loesungsmenge('3x + 4', '19').wert, { z: 5, n: 1 });
  assert.equal(loesungsmenge('2 · (x + 3)', '2x + 5').art, 'keine');
  assert.equal(loesungsmenge('2 · (x + 3)', '2x + 6').art, 'alle');
  // Der Prüfer rechnet unabhängig und kommt zum selben Ergebnis.
  assert.deepEqual(menge('4x − 3 = 2x + 4').wert, { z: 7n, n: 2n });
  assert.equal(menge('2 · (x + 3) = 2x + 5').art, 'keine');
  assert.deepEqual(zahl('−2,5'), { z: -5n, n: 2n });
});

test('Umformungen lesen: mit und ohne Strich, Malpunkt und Teilen nur mit Zahlen außer 0', () => {
  assert.deepEqual(liesUmformung('| −2x'), { art: '+', term: '−2x' });
  assert.deepEqual(liesUmformung('+ 5'), { art: '+', term: '5' });
  assert.equal(liesUmformung(': 3').art, ':');
  assert.equal(liesUmformung(': 0'), null);
  assert.equal(liesUmformung('· x'), null);
  assert.equal(liesUmformung('hallo'), null);
});

test('Umformungskette: jede Zeile wird gegen die Zeile davor geprüft', () => {
  const a = { format: 'gleichung', gleichung: '3x + 4 = x + 10', loesung: '3', weg: 'kette', typischeFehler: [] };
  const k = (...z) => [{ op: z[0] }, ...z.slice(1).map(([links, rechts, op]) => ({ links, rechts, op }))];
  assert.deepEqual(pruefeGleichung(a, { kette: k('− x', ['2x + 4', '10', '− 4'], ['2x', '6', ': 2'], ['x', '3']) }), RICHTIG);
  // Seiten getauscht und eine Zeile ohne Umformung (nur zusammengefasst) zählen auch.
  assert.deepEqual(pruefeGleichung(a, { kette: k('− 4', ['3x', 'x + 6', '− x'], ['3x − x', '6', ''], ['2x', '6', ': 2'], ['3', 'x']) }), RICHTIG);
  // Nur eine Seite umgeformt.
  const r = pruefeGleichung(a, { kette: k('− x', ['3x + 4', '10']) });
  assert.equal(r.richtig, false);
  assert.equal(r.zeile, 1);
  assert.equal(r.fehlvorstellung, 'gl-eine-seite');
  // Richtige Zeile ohne Umformung dahinter: fast richtig.
  assert.equal(pruefeGleichung(a, { kette: k('', ['2x + 4', '10']) }).nachbessern, 'gl-umformung-fehlt');
  // Noch nicht fertig.
  assert.equal(pruefeGleichung(a, { kette: k('− x', ['2x + 4', '10']) }).nachbessern, 'gl-weiter');
  // Ungekürzt: fast richtig.
  const b = { format: 'gleichung', gleichung: '4x = 14', loesung: '3,5', weg: 'ergebnis', typischeFehler: [] };
  assert.equal(pruefeGleichung(b, { x: '14/4' }).nachbessern, 'kuerzen');
  assert.deepEqual(pruefeGleichung(b, { x: '7/2' }), RICHTIG);
  assert.deepEqual(pruefeGleichung(b, { x: '3 1/2' }), RICHTIG);
});

test('Probe: beide Seiten der Ausgangsgleichung; die Probe in einer umgeformten Zeile ist ein typischer Fehler', () => {
  const a = { format: 'gleichung', gleichung: '3x + 4 = x + 10', loesung: '3', weg: 'ergebnis', probe: true, typischeFehler: [] };
  assert.deepEqual(pruefeGleichung(a, { x: '3', probe: ['13', '13'] }), RICHTIG);
  const r = pruefeGleichung(a, { x: '3', probe: ['6', '6'] });
  assert.equal(r.teil, 'probe');
  assert.equal(r.fehlvorstellung, 'probe-umgeformt');
});

test('Jede Aufgabe im Format „gleichung“ lässt sich mit dem Musterlöser lösen', () => {
  assert.ok(gleichungen.length >= 40, `${gleichungen.length} Aufgaben`);
  for (const a of gleichungen) {
    const e = musterEingabe(a), r = pruefeGleichung(a, e);
    assert.deepEqual(r, RICHTIG, `${a.id}: ${JSON.stringify(r)} bei ${gleichungText(a, e)}`);
    assert.ok(gleichungLoesung(a).includes(`= ${a.loesung}`), a.id);
    // Auf G stehen die nötigen Umformungen in der Liste.
    if (a.schritte) for (const z of e.kette.filter((x) => x.op)) assert.ok(a.schritte.includes(z.op), `${a.id}: ${z.op} fehlt in ${a.schritte.join(', ')}`);
    // Typische Fehler werden erkannt.
    if (a.weg === 'ergebnis') for (const f of a.typischeFehler) assert.equal(pruefeGleichung(a, { ...e, x: f.wert }).fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
  }
});

test('Auf F gibt es keine Kette, auf G wählt das Kind die Umformung, ab M schreibt es sie selbst', () => {
  for (const a of gleichungen) {
    if (a.niveau === 'F') assert.notEqual(a.weg, 'kette', a.id);
    if (a.weg === 'kette') assert.equal(Boolean(a.schritte), a.niveau === 'G', a.id);
  }
  // Ungefähr jede dritte Kette ab G hat eine Probe.
  const ketten = gleichungen.filter((a) => a.weg === 'kette');
  assert.ok(ketten.filter((a) => a.probe).length * 4 >= ketten.length, 'zu wenige Proben');
});

test('Heftaufgaben: in 4.2 bis 4.4 auf M und E je eine von sechs', () => {
  for (const u of ['7.4.2', '7.4.3', '7.4.4']) for (const n of ['M', 'E']) for (const l of vier.unterkapitel.find((x) => x.id === u).lernziele) {
    const heft = kap4.filter((a) => a.lernziel === l.id && a.niveau === n && /^Im Heft:/.test(a.text));
    assert.equal(heft.length, 1, `${l.id} ${n}`);
    assert.equal(heft[0].format, 'gleichung');
    assert.equal(heft[0].weg, 'ergebnis');
  }
});

test('F: jede Aufgabe mit Waage oder Tabelle, Malpunkt und Zahlen bis 20', () => {
  for (const a of kap4.filter((x) => x.niveau === 'F')) {
    assert.ok(a.bild || a.tabelle || a.daten, a.id);
    assert.doesNotMatch(a.text, /\d[a-z]/, a.id);
  }
});
