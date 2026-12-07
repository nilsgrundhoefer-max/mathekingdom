// Strecken mit Überstrich in Klasse 9 (ADR 0105): ab M wie in Klasse 10 mit durchgehendem Strich, F und G ohne,
// keine Strecke in einer Ausklappliste, Geraden und Figurnamen ohne Strich. Der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { UEBER, mitStrich, ohneUeberstrich, ueberstrichMaengel, mitStrecken9 } from '../tools/ueberstrich.mjs';
import { pruefePythagoras9Aufgabe } from '../tools/pruefe-pythagoras9.mjs';
import { pruefeAehnlich9Aufgabe } from '../tools/pruefe-aehnlich9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const finde = (id) => pool.aufgaben.find((a) => a.id === id);

test('Kein Mangel beim Überstrich in Klasse 9', () => {
  const maengel = pool.aufgaben.flatMap((a) => ueberstrichMaengel(a).map((m) => `${a.id}: ${m}`));
  assert.deepEqual(maengel, []);
});

test('Ab M stehen Strecken mit Strich, F und G ohne', () => {
  const mit = pool.aufgaben.filter((a) => mitStrecken9(a.lernziel) && JSON.stringify(a).includes(UEBER));
  assert.ok(mit.length >= 35, `nur ${mit.length} Aufgaben mit Strich`);
  assert.ok(mit.every((a) => ['M', 'E'].includes(a.niveau)));
  assert.deepEqual(finde('9.4.1-S1-M-01').optionen.map((o) => o.text), ['L̅M̅', 'K̅L̅', 'K̅M̅']);
});

test('Schreibweise: jedes Zeichen der Strecke mit Strich, Figurnamen, Winkel, Geraden und „WW“ ohne', () => {
  assert.equal(mitStrich('Im Dreieck ABC ist AB = 5 cm.'), 'Im Dreieck ABC ist A̅B̅ = 5 cm.');
  assert.equal(mitStrich('A′B′ : AB im Dreieck A′B′C′'), 'A̅′̅B̅′̅ : A̅B̅ im Dreieck A′B′C′');
  assert.equal(mitStrich('Die Geraden AC und BD sind parallel. SD = 3 cm'), 'Die Geraden AC und BD sind parallel. S̅D̅ = 3 cm');
  assert.equal(mitStrich('∢ABC, Ähnlichkeitssatz WW, Punkt S'), '∢ABC, Ähnlichkeitssatz WW, Punkt S');
  assert.equal(ohneUeberstrich('A̅′̅B̅′̅ = 4 cm'), 'A′B′ = 4 cm');
});

test('Der Prüfer erkennt fehlende und falsche Striche', () => {
  const m = finde('9.4.1-S1-M-01');
  assert.deepEqual(pruefePythagoras9Aufgabe(m, pool.fehlvorstellungen), []);
  const ohne = ohneUeberstrich(m);
  assert.ok(pruefePythagoras9Aufgabe(ohne, pool.fehlvorstellungen).some((x) => /ab M steht jede Strecke mit Überstrich/.test(x)));
  const f = structuredClone(pool.aufgaben.find((a) => a.lernziel.startsWith('9.3.4') && a.niveau === 'F'));
  f.text = `${f.text}\nA̅B̅`;
  assert.ok(pruefeAehnlich9Aufgabe(f, pool.fehlvorstellungen).some((x) => /erst ab M/.test(x)));
  const z = structuredClone(finde('9.4.1-S1-M-03'));
  assert.equal(z.format, 'zuordnen');
  z.paare = z.paare.map((p) => ({ links: p.rechts, rechts: p.links }));
  assert.ok(ueberstrichMaengel(z).some((x) => /Ausklappliste/.test(x)));
});
