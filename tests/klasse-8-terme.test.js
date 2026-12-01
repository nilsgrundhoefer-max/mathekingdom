// Klasse 8, Kapitel 1 „Terme und Gleichungen“ (ADR 0068): 7 Meilensteine und 4 Abstecher mit 18 Lernzielen und 432 Aufgaben.
// Neu sind die faktorisierte Form, umgestellte Formeln, Bruchgleichungen mit Teilen vor der Rechnung und Ungleichungen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeTerm } from '../src/schueler/term.js';
import { pruefeGleichung } from '../src/schueler/gleichung.js';
import { pruefeTerm8Aufgabe } from '../tools/pruefe-terme8.mjs';
import { musterEingabe8 } from './gleichung-muster.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-8.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const eins = pool.kapitel[0];
const kap1 = pool.aufgaben.filter((a) => a.id.startsWith('8.1.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const kopie = (a) => JSON.parse(JSON.stringify(a));

test('Der Jahresplan hat 7 Kapitel, Kapitel 1 hat 7 Meilensteine und 4 Abstecher mit 432 Aufgaben', () => {
  assert.equal(pool.klassenstufe, 8);
  assert.equal(pool.kapitel.length, 7);
  assert.equal(eins.titel, 'Terme und Gleichungen');
  assert.deepEqual(eins.unterkapitel.map((x) => x.id), ['8.1.1', '8.1.2', '8.1.3', '8.1.X1', '8.1.4', '8.1.X2', '8.1.5', '8.1.X3', '8.1.6', '8.1.X4', '8.1.7']);
  assert.equal(kap1.length, 432);
  const lernziele = eins.unterkapitel.flatMap((x) => x.lernziele);
  assert.equal(lernziele.length, 18);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

// Die Eingabe, die das Dashboard für die richtige Lösung abliefert.
function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'sachaufgabe': return a.teile.map((t) => (t.optionen ? t.optionen.filter((o) => o.richtig).map((o) => o.text) : String(t.loesung)));
    case 'gleichung': return musterEingabe8(a);
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap1) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.typischeFehler ?? []) {
      if (!['zahl', 'term', 'gleichung'].includes(a.format)) continue;
      const e = a.format === 'gleichung' ? L.pruefeAntwort({ ...a, weg: 'ergebnis', probe: undefined }, { ...musterEingabe8({ ...a, weg: 'ergebnis', probe: undefined }), x: String(f.wert) }) : L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Faktorisieren: Das Produkt zählt in jeder Reihenfolge, der ausmultiplizierte Term nicht', () => {
  const a = { format: 'term', loesung: '(x + 3) · (x − 3)', variablen: ['x'], form: 'faktorisiert', typischeFehler: [] };
  for (const t of ['(x + 3) · (x − 3)', '(x − 3) · (x + 3)', '(x-3)(x+3)']) assert.equal(pruefeTerm(a, t).richtig, true, t);
  assert.equal(pruefeTerm(a, 'x² − 9').richtig, false);
  const q = { format: 'term', loesung: '(x + 3)²', variablen: ['x'], form: 'faktorisiert', typischeFehler: [] };
  for (const t of ['(x + 3)²', '(x + 3) · (x + 3)', '(3 + x)²']) assert.equal(pruefeTerm(q, t).richtig, true, t);
  assert.equal(pruefeTerm(q, 'x² + 6x + 9').richtig, false);
});

test('Formel umstellen: Jeder gleichwertige Term zählt, große und kleine Buchstaben sind verschieden', () => {
  const a = { format: 'term', loesung: '(u − 2 · a) : 2', variablen: ['a', 'u'], form: 'formel', typischeFehler: [{ wert: 'u − 2 · a', fehlvorstellung: 'sach-schritt-vergessen' }] };
  for (const t of ['(u − 2 · a) : 2', 'u : 2 − a', 'b = (u − 2a) : 2']) assert.equal(pruefeTerm(a, t).richtig, true, t);
  assert.deepEqual(pruefeTerm(a, 'u − 2a'), { richtig: false, fehlvorstellung: 'sach-schritt-vergessen' });
  const f = { format: 'term', loesung: 'A : a', variablen: ['A', 'a'], form: 'formel', typischeFehler: [] };
  assert.equal(pruefeTerm(f, 'A : a').richtig, true);
  assert.equal(pruefeTerm(f, 'a : A').richtig, false);
  assert.equal(pruefeTerm(f, 'a : a').richtig, false);
});

test('Bruchgleichung: erst die ausgeschlossene Zahl, dann die Kette mit dem Nenner als Faktor', () => {
  const a = kap1.find((x) => x.id.startsWith('8.1.6-Q1-M-01'));
  const e = musterEingabe8(a);
  assert.deepEqual(pruefeGleichung(a, e), RICHTIG);
  const falsch = a.vorab[0].optionen.find((o) => !o.richtig);
  const r = pruefeGleichung(a, { ...e, vorab: [falsch.text] });
  assert.equal(r.richtig, false);
  assert.equal(r.teil, 'vorab');
  assert.equal(r.fehlvorstellung, falsch.fehlvorstellung);
});

test('Ungleichung: Zahl und Zeichen müssen stimmen, das nicht umgedrehte Zeichen ist ein typischer Fehler', () => {
  const a = kap1.find((x) => x.format === 'gleichung' && x.gedreht);
  const e = musterEingabe8(a), spiegel = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  assert.deepEqual(pruefeGleichung(a, e), RICHTIG);
  const r = pruefeGleichung(a, { ...e, zeichen: spiegel[a.zeichen] });
  assert.equal(r.richtig, false);
  assert.equal(r.fehlvorstellung, 'ungl-nicht-gedreht');
});

// Der Prüfer rechnet unabhängig vom Erzeuger nach. Hier werden Fehler eingebaut: Er muss sie melden.
const meldet = (a) => pruefeTerm8Aufgabe(a, pool.fehlvorstellungen).length > 0;
test('Der Prüfer nimmt alle Aufgaben an und meldet eine verfälschte Lösung', () => {
  for (const a of kap1) assert.deepEqual(pruefeTerm8Aufgabe(a, pool.fehlvorstellungen), [], a.id);
  const durch = [];
  let alle = 0;
  for (const original of kap1) {
    const a = kopie(original);
    if (a.format === 'gleichung') a.loesung = a.loesung === '1' ? '2' : '1';
    else if (a.format === 'zahl') a.loesung = Number.isFinite(Number(a.loesung)) ? Number(a.loesung) + 1 : '1';
    else if (a.format === 'term') a.loesung = `${a.loesung} + 1`;
    else if (a.format === 'auswahl' && !(a.nachweis ?? []).every((n) => n?.art === 'frei')) a.optionen.forEach((o) => { o.richtig = !o.richtig; });
    else continue;
    alle++;
    if (!meldet(a)) durch.push(a.id);
  }
  assert.ok(alle > 200, String(alle));
  assert.deepEqual(durch, []);
});

test('Im Termfeld ist „/“ hinter einer ganzen Zahl ein Bruchstrich, sonst ein Geteiltzeichen', async () => {
  const { saeubereTerm, liesTerm } = await import('../src/schueler/term.js');
  for (const [getippt, feld] of [['1/4x² + 3x + 9', '1⁄4x² + 3x + 9'], ['1/', '1⁄'], ['7/3', '7⁄3'], ['x/2', 'x:2'], ['12/x', '12:x'], ['(x+1)/2', '(x+1):2'], ['6x/3', '6x:3'], ['1,5/2', '1,5:2'], ['8/2/2', '8⁄2:2']]) assert.equal(saeubereTerm(getippt), feld, getippt);
  // Jede Lösung mit einem Bruch als Vorzahl lässt sich mit „/“ tippen und wird als richtig gewertet.
  const mitBruch = kap1.filter((a) => a.format === 'term' && /⁄/.test(a.loesung));
  assert.ok(mitBruch.length >= 3);
  for (const a of mitBruch) {
    const getippt = saeubereTerm(a.loesung.replace(/⁄/g, '/'));
    assert.ok(liesTerm(getippt), a.id);
    assert.deepEqual(L.pruefeAntwort(a, getippt), RICHTIG, a.id);
  }
});
