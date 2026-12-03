// Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079): 4 Meilensteine und 2 Abstecher mit 10 Lernzielen und 240 Aufgaben.
// Neu ist das Format „loesungen“ (src/schueler/quadrat.js): zwei Felder für x₁ und x₂, dazu „Nur eine Lösung“ und „Keine Lösung“.
// Der Prüfer (tools/pruefe-quadrat9.mjs) löst jede Gleichung selbst nach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeLoesungen, loesungenText, loesungenLoesung, musterLoesungen } from '../src/schueler/quadrat.js';
import { pruefeQuadrat9Aufgabe, loesungenVon, vorzahlen, loese, erfuellt, aussageStimmt } from '../tools/pruefe-quadrat9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const zwei = pool.kapitel[1];
const kap2 = pool.aufgaben.filter((a) => a.id.startsWith('9.2.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };

test('Kapitel 2 hat 4 Meilensteine und 2 Abstecher mit 10 Lernzielen und 240 Aufgaben', () => {
  assert.equal(zwei.titel, 'Quadratische Gleichungen');
  assert.deepEqual(zwei.unterkapitel.map((x) => x.id), ['9.2.1', '9.2.2', '9.2.3', '9.2.X1', '9.2.4', '9.2.X2']);
  assert.equal(kap2.length, 240);
  const lernziele = zwei.unterkapitel.flatMap((x) => x.lernziele);
  assert.equal(lernziele.length, 10);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zwölf Heftaufgaben, alle auf M und E, je Lernziel höchstens eine je Stufe', () => {
  const heft = kap2.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 12);
  assert.deepEqual([...new Set(heft.map((a) => a.niveau))].sort(), ['E', 'M']);
  assert.equal(new Set(heft.map((a) => `${a.lernziel}|${a.niveau}`)).size, 12);
  for (const a of heft) assert.match(a.text, /^Im Heft:/, a.id);
});

test('Stufen: F und G haben nur ganzzahlige Lösungen, Wurzeln als Lösung gibt es nur auf E', () => {
  for (const a of kap2.filter((x) => x.format === 'loesungen')) {
    if ('FG'.includes(a.niveau)) for (const w of a.loesungen) assert.match(w, /^−?\d+$/, a.id);
    if (a.niveau !== 'E') assert.ok(!a.wurzel && a.loesungen.every((w) => !w.includes('√')), a.id);
    if (a.loesungen.some((w) => w.includes('√'))) assert.equal(a.wurzel, true, a.id);
  }
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'loesungen': return musterLoesungen(a);
    case 'zahl': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap2) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.typischeFehler ?? []) {
      const eingabe = a.format === 'loesungen' ? { anzahl: f.werte.length, werte: f.werte } : a.format === 'zahl' ? String(f.wert) : null;
      if (eingabe == null) continue;
      const e = L.pruefeAntwort(a, eingabe);
      assert.equal(e.richtig, false, `${a.id}: ${JSON.stringify(f)}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${JSON.stringify(f)}`);
    }
  }
});

test('Lösungsfelder: Die Reihenfolge ist gleichgültig, Brüche und Dezimalzahlen gelten gleich', () => {
  const a = { format: 'loesungen', loesungen: ['3', '−2,5'], typischeFehler: [{ werte: ['−3', '2,5'], fehlvorstellung: 'quad-loesung-vorzeichen' }] };
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['3', '−2,5'] }), RICHTIG);
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['-2,5', '3'] }), RICHTIG);
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['x = 3', '−5/2'] }), RICHTIG);
  assert.equal(pruefeLoesungen(a, { anzahl: 2, werte: ['3', '−10/4'] }).nachbessern, 'kuerzen');
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['−3', '2,5'] }), { richtig: false, fehlvorstellung: 'quad-loesung-vorzeichen' });
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 1, werte: ['3'] }), { richtig: false, fehlvorstellung: 'quad-loesung-vergessen' });
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['3', '3'] }), { richtig: false, fehlvorstellung: 'quad-loesung-vergessen' });
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 0, werte: [] }), { richtig: false, fehlvorstellung: null });
  assert.equal(pruefeLoesungen(a, { anzahl: 2, werte: ['3', ''] }).nachbessern, 'lsg-lesen');
  assert.equal(pruefeLoesungen(a, { anzahl: 2, werte: ['3', 'drei'] }).nachbessern, 'lsg-lesen');
});

test('Lösungsfelder: keine und genau eine Lösung', () => {
  const keine = { format: 'loesungen', loesungen: [] };
  assert.deepEqual(pruefeLoesungen(keine, { anzahl: 0, werte: [] }), RICHTIG);
  assert.equal(pruefeLoesungen(keine, { anzahl: 1, werte: ['0'] }).richtig, false);
  const eine = { format: 'loesungen', loesungen: ['4'] };
  assert.deepEqual(pruefeLoesungen(eine, { anzahl: 1, werte: ['4'] }), RICHTIG);
  assert.equal(pruefeLoesungen(eine, { anzahl: 2, werte: ['4', '4'] }).nachbessern, 'lsg-doppelt');
  assert.deepEqual(pruefeLoesungen(eine, { anzahl: 1, werte: ['−4'] }), { richtig: false, fehlvorstellung: 'quad-loesung-vorzeichen' });
  assert.equal(pruefeLoesungen(eine, { anzahl: 2, werte: ['4', '−4'] }).richtig, false);
});

test('Lösungsfelder mit Wurzeln: Der genaue Wert zählt, die Wurzel muss fertig gezogen sein', () => {
  const a = { format: 'loesungen', wurzel: true, loesungen: ['4 + 3√2', '4 − 3√2'] };
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['4 − 3√2', '4 + 3√2'] }), RICHTIG);
  assert.deepEqual(pruefeLoesungen(a, { anzahl: 2, werte: ['3√2 + 4', '−3√2 + 4'] }), RICHTIG);
  assert.equal(pruefeLoesungen(a, { anzahl: 2, werte: ['4 + √18', '4 − √18'] }).nachbessern, 'term-wurzel');
  assert.equal(pruefeLoesungen(a, { anzahl: 2, werte: ['4 + 3√2', '4 + 3√2'] }).fehlvorstellung, 'quad-loesung-vergessen');
  // Ohne die Taste √ (Stufen F bis M) ist eine Wurzel keine lesbare Eingabe.
  assert.equal(pruefeLoesungen({ format: 'loesungen', loesungen: ['5', '−5'] }, { anzahl: 2, werte: ['√25', '−√25'] }).nachbessern, 'lsg-lesen');
});

test('Die Eingabe und die Lösung als Text', () => {
  const a = { format: 'loesungen', loesungen: ['5', '−5'] };
  assert.equal(loesungenLoesung(a), 'x₁ = 5; x₂ = −5');
  assert.equal(loesungenLoesung({ loesungen: ['3'] }), 'x = 3');
  assert.equal(loesungenLoesung({ loesungen: [] }), 'keine Lösung');
  assert.equal(loesungenText(a, { anzahl: 2, werte: ['5', ''] }), 'x₁ = 5; x₂ = ?');
  assert.equal(loesungenText(a, { anzahl: 0, werte: [] }), 'keine Lösung');
});

test('Der Prüfer löst Gleichungen selbst: quadratische, Bruch- und Wurzelgleichungen', () => {
  assert.equal(loese(vorzahlen('x² − 8x + 15 = 0')).length, 2);
  assert.equal(loese(vorzahlen('x² + 4x + 4 = 0')).length, 1);
  assert.equal(loese(vorzahlen('x² − 2x + 4 = 0')).length, 0);
  assert.equal(loese(vorzahlen('2x² = 8x + 6')).length, 2);
  assert.equal(erfuellt('{12⁄x} = x − 4', 'x', '6'), true);
  assert.equal(erfuellt('{12⁄x} = x − 4', 'x', '−2'), true);
  assert.equal(erfuellt('√(x + 12) = x', 'x', '4'), true);
  assert.equal(erfuellt('√(x + 12) = x', 'x', '−3'), false);
  assert.equal(loesungenVon({ gleichung: 'x² = 49' }).lsg.length, 2);
  assert.equal(loesungenVon({ gleichung: '√(x + 12) = x', quadriert: 'x + 12 = x²' }).schein.length, 1);
  assert.equal(loesungenVon({ gleichung: '{x²⁄x−8} = {64⁄x−8}', bruchfrei: 'x² = 64', mal: 'x − 8', verboten: ['8'] }).lsg.length, 1);
  assert.equal(aussageStimmt('x² − 3x − 4 = 0 hat zwei Lösungen'), true);
  assert.equal(aussageStimmt('x² + 36 = 0 hat genau eine Lösung'), false);
  assert.equal(aussageStimmt('(x − 6) · (x + 8) = 0 hat die Lösungen 6 und −8'), true);
  assert.equal(aussageStimmt('x² − 2x − 48 = 0 hat die Lösungen 6 und −8'), false);
});

test('Die Prüfung findet eine falsche Lösung, eine Scheinlösung und eine fehlende Lösung', () => {
  const kopie = (x) => JSON.parse(JSON.stringify(x));
  let geprueft = 0;
  for (const a of kap2.filter((x) => x.format === 'loesungen')) {
    assert.deepEqual(pruefeQuadrat9Aufgabe(a, pool.fehlvorstellungen), [], a.id);
    if (!a.loesungen.length || a.loesungen.some((w) => /[√,⁄]/.test(w))) continue;
    const falsch = kopie(a);
    falsch.loesungen[0] = String(Number(a.loesungen[0].replace('−', '-')) + 1).replace('-', '−');
    assert.notDeepEqual(pruefeQuadrat9Aufgabe(falsch, pool.fehlvorstellungen), [], `${a.id}: falsche Lösung nicht gemeldet`);
    if (a.loesungen.length === 2) {
      const fehlt = kopie(a);
      fehlt.loesungen.pop();
      assert.notDeepEqual(pruefeQuadrat9Aufgabe(fehlt, pool.fehlvorstellungen), [], `${a.id}: fehlende Lösung nicht gemeldet`);
    }
    geprueft++;
  }
  assert.ok(geprueft >= 40, `nur ${geprueft} Aufgaben verändert`);
  const zahl = kopie(kap2.find((x) => x.format === 'zahl' && typeof x.loesung === 'number' && x.id.includes('W1')));
  assert.deepEqual(pruefeQuadrat9Aufgabe(zahl, pool.fehlvorstellungen), []);
  zahl.loesung += 1;
  assert.notDeepEqual(pruefeQuadrat9Aufgabe(zahl, pool.fehlvorstellungen), []);
});
