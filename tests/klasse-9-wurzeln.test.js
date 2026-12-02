// Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078): 7 Meilensteine und 2 Abstecher mit 16 Lernzielen und 384 Aufgaben.
// Neu sind die Taste √ in der Term-Eingabe, Wurzeln als eigener Faktor im Term und die genaue Nachrechnung mit Wurzeln (tools/wurzel9.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeTerm } from '../src/schueler/term.js';
import { wert, istGleich, rational, naeherung } from '../tools/wurzel9.mjs';
import { aussageStimmt, pruefeWurzel9Aufgabe } from '../tools/pruefe-wurzeln9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const eins = pool.kapitel[0];
const kap1 = pool.aufgaben.filter((a) => a.id.startsWith('9.1.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };

test('Der Jahresplan hat 8 Kapitel, Kapitel 1 hat 7 Meilensteine und 2 Abstecher mit 384 Aufgaben', () => {
  assert.equal(pool.klassenstufe, 9);
  assert.equal(pool.kapitel.length, 8);
  assert.equal(eins.titel, 'Potenzen. Wurzeln');
  assert.deepEqual(eins.unterkapitel.map((x) => x.id), ['9.1.1', '9.1.2', '9.1.3', '9.1.4', '9.1.X1', '9.1.X2', '9.1.5', '9.1.6', '9.1.7']);
  assert.equal(kap1.length, 384);
  const lernziele = eins.unterkapitel.flatMap((x) => x.lernziele);
  assert.equal(lernziele.length, 16);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap1) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    if (!['zahl', 'term'].includes(a.format)) continue;
    for (const f of a.typischeFehler ?? []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Genaue Werte: Wurzeln werden teilweise gezogen, höhere Wurzeln und Brüche gehen auch', () => {
  assert.ok(istGleich('√50', '5√2'));
  assert.ok(istGleich('⁵√32', '2'));
  assert.ok(istGleich('∛27 + √(9⁄16)', '3,75'));
  assert.ok(istGleich('√2 · √3', '√6'));
  assert.ok(istGleich('3√2 + 5√2', '√128'));
  assert.ok(!istGleich('√9 + √16', '√25'));
  assert.equal(rational(wert('√2')), null);
  assert.deepEqual(rational(wert('√(0,49)')), { z: 7n, n: 10n });
  assert.ok(Math.abs(naeherung(wert('√2')) - Math.SQRT2) < 1e-12);
});

test('Term mit Wurzel: Der fertige Term zählt, √50 statt 5√2 ist „Fast richtig“, √25 = 5 bleibt Rechnen', () => {
  const a = { format: 'term', loesung: '5√2', variablen: [], typischeFehler: [{ wert: '25√2', fehlvorstellung: 'wurzel-nicht-fertig' }] };
  assert.deepEqual(pruefeTerm(a, '5√2'), RICHTIG);
  assert.deepEqual(pruefeTerm(a, '5 · √2'), RICHTIG);
  assert.equal(pruefeTerm(a, '√50').nachbessern, 'term-wurzel');
  assert.deepEqual(pruefeTerm(a, '25√2'), { richtig: false, fehlvorstellung: 'wurzel-nicht-fertig' });
  const v = { format: 'term', loesung: '4x', variablen: ['x'], typischeFehler: [] };
  assert.deepEqual(pruefeTerm(v, '√16 · x'.replace('√16 · ', '4')), RICHTIG);
  assert.equal(pruefeTerm(v, '√16x').richtig, false);
});

test('Aussagen werden genau nachgerechnet', () => {
  assert.equal(aussageStimmt('√2 · √3 = √6'), true);
  assert.equal(aussageStimmt('√9 + √16 = √25'), false);
  assert.equal(aussageStimmt('√(8 · 2) ist rational.'), true);
  assert.equal(aussageStimmt('√12 ist rational.'), false);
});

test('Die Prüfung findet eine falsche Lösung', () => {
  const a = JSON.parse(JSON.stringify(kap1.find((x) => x.format === 'zahl' && typeof x.loesung === 'number')));
  assert.deepEqual(pruefeWurzel9Aufgabe(a, pool.fehlvorstellungen), []);
  a.loesung += 1;
  assert.notDeepEqual(pruefeWurzel9Aufgabe(a, pool.fehlvorstellungen), []);
});
