import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as PP from '../src/gemeinsam/probepruefung.js';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const teileVon = (p) => p.teile.flatMap((t) => t.aufgaben.flatMap((a) => a.teile));
// Die Eingabe, die ein Kind mit der Musterlösung macht.
function muster(teil) {
  switch (teil.format) {
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(teil.luecken).map(([n, l]) => [n, String(l.loesung).replace('-', '−')]));
    case 'auswahl': return teil.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'bruch': return teil.loesung.replace('⁄', '/');
    case 'loesungen': return { anzahl: teil.loesungen.length, werte: [...teil.loesungen] };
    default: return teil.loesung;
  }
}
const freigabe = (extra = {}) => PP.gueltigeFreigabe({ id: 'f1', pruefung: 'P1', ...extra }, pool);

test('Probeprüfung: zwei Prüfungen im Pool, jede mit 50 Punkten', () => {
  assert.deepEqual(pool.probepruefungen.map((p) => p.id), ['P1', 'P2']);
  assert.deepEqual(pool.probezeiten, { a1: 45, pause: 20, a2b: 165 });
});

test('Probeprüfung: Musterlösung ergibt volle Punktzahl, leere Abgabe null Punkte', () => {
  for (const p of pool.probepruefungen) {
    const antworten = Object.fromEntries(teileVon(p).map((t) => [t.id, muster(t)]));
    for (const t of teileVon(p)) assert.equal(PP.punkteVonTeil(t, antworten[t.id]), PP.hoechstpunkteTeil(t), `${t.id} ${JSON.stringify(antworten[t.id])}`);
    const voll = PP.bewerte(p, { antworten, wahl: ['B1', 'B3'] });
    assert.equal(voll.gesamt, 50, p.id);
    assert.deepEqual(voll.teile, { A1: { punkte: 10, max: 10 }, A2: { punkte: 20, max: 20 }, B: { punkte: 20, max: 20 } });
    assert.equal(PP.bewerte(p, { antworten: {} }).gesamt, 0);
  }
});

test('Probeprüfung: Lücken zählen einzeln, Rundung innerhalb der Toleranz zählt', () => {
  const p = pool.probepruefungen[0], a21 = p.teile[1].aufgaben[0].teile[0];
  assert.equal(PP.punkteVonTeil(a21, { a: '7,1', b: '', c: '', d: '' }), 1);
  assert.equal(PP.punkteVonTeil(a21, { a: '7,0', b: '', c: '', d: '' }), 1);
  assert.equal(PP.punkteVonTeil(a21, { a: '9', b: '', c: '', d: '' }), 0);
  // Ein ungekürzter Bruch hat den richtigen Wert und zählt.
  const keks = p.teile[1].aufgaben[3].teile[0];
  assert.equal(PP.punkteVonTeil(keks, '20/132'), 1);
});

test('Probeprüfung: mehrere Lösungen geben anteilig Punkte', () => {
  const p = pool.probepruefungen[0], gl = p.teile[1].aufgaben[4].teile[0];
  assert.equal(PP.punkteVonTeil(gl, { anzahl: 2, werte: ['5', '−2'] }), 3);
  assert.equal(PP.punkteVonTeil(gl, { anzahl: 1, werte: ['5'] }), 1.5);
  assert.equal(PP.punkteVonTeil(gl, { anzahl: 2, werte: ['5', '7'] }), 0);
});

test('Probeprüfung: in Teil B zählen zwei Wahlaufgaben, ohne Wahl die besten', () => {
  const p = pool.probepruefungen[1], B = p.teile[2];
  const antworten = Object.fromEntries(B.aufgaben.filter((a) => a.gruppe !== 'B1').flatMap((a) => a.teile.map((t) => [t.id, muster(t)])));
  assert.deepEqual(PP.bewerte(p, { antworten }).wahl.sort(), ['B2', 'B3']);
  assert.equal(PP.bewerte(p, { antworten }).teile.B.punkte, 20);
  const nurB1 = PP.bewerte(p, { antworten, wahl: ['B1'] });
  assert.equal(nurB1.wahl[0], 'B1');
  assert.equal(nurB1.teile.B.punkte, 10);
});

test('Probeprüfung: Zeitablauf A1, Pause, A2 und B, Abgabe durch Zeitablauf', () => {
  const f = freigabe(), t0 = Date.parse('2027-03-01T08:00:00Z'), min = 60000;
  const e = { pruefung: 'P1', beginn: new Date(t0).toISOString(), antworten: {} };
  assert.equal(PP.phase(f, null, t0).name, 'bereit');
  assert.equal(PP.phase(f, e, t0 + 10 * min).name, 'a1');
  assert.equal(PP.phase(f, e, t0 + 50 * min).name, 'pause');
  assert.equal(PP.phase(f, e, t0 + 66 * min).name, 'weiter');
  assert.ok(PP.trageZeitNach(f, e, t0 + 66 * min));
  assert.equal(e.a1Ende, new Date(t0 + 45 * min).toISOString());
  e.a2Beginn = new Date(t0 + 70 * min).toISOString();
  assert.equal(PP.phase(f, e, t0 + 200 * min).name, 'a2b');
  assert.equal(PP.phase(f, e, t0 + 236 * min).name, 'fertig');
  assert.ok(PP.trageZeitNach(f, e, t0 + 300 * min));
  assert.equal(e.ende, new Date(t0 + 235 * min).toISOString());
  // Früh abgegeben: Die Pause beginnt mit der Abgabe. A2 und B zurückgehalten: warten.
  const g = freigabe({ a2bOffen: false, minuten: { a1: 45, pause: 0, a2b: 165 } });
  const e2 = { beginn: new Date(t0).toISOString(), a1Ende: new Date(t0 + 30 * min).toISOString() };
  assert.equal(PP.phase(g, e2, t0 + 31 * min).name, 'warten');
});

test('Probeprüfung: neu geben legt einen neuen Eintrag an', () => {
  const f = freigabe({ neu: { '10A-ABCD': 'x2' } });
  assert.equal(PP.schluessel(f, '10A-ABCD'), 'f1~x2');
  assert.equal(PP.schluessel(f, '10A-EFGH'), 'f1');
  assert.equal(PP.gueltigeFreigabe({ id: 'f', pruefung: 'P9' }, pool), null);
});

test('Probeprüfung: Klassenübersicht mit Mittelwerten je Aufgabe', () => {
  const p = pool.probepruefungen[0], f = freigabe();
  const antworten = Object.fromEntries(teileVon(p).map((t) => [t.id, muster(t)]));
  const fertig = { code: '10A-AAAA', stand: { code: '10A-AAAA', probepruefung: { f1: { beginn: '2027-03-01T08:00:00Z', ende: '2027-03-01T12:00:00Z', antworten, wahl: ['B1', 'B2'] } } } };
  const leer = { code: '10A-BBBB', stand: { code: '10A-BBBB', probepruefung: { f1: { beginn: '2027-03-01T08:00:00Z', ende: '2027-03-01T12:00:00Z', antworten: {}, wahl: ['B1', 'B2'] } } } };
  const nie = { code: '10A-CCCC', stand: { code: '10A-CCCC' } };
  const k = PP.klassenErgebnis(p, f, [fertig, leer, nie], '2027-03-02T08:00:00Z');
  assert.deepEqual(k.zeilen.map((z) => z.phase), ['fertig', 'fertig', 'bereit']);
  assert.equal(k.aufgaben.find((a) => a.nr === 'A1/1').anteil, 0.5);
  assert.equal(k.aufgaben.find((a) => a.nr === 'B3a').anzahl, 0);
});

test('Probeprüfung: Excel-Blätter zeigen nur abgegebene Teile', () => {
  const p = pool.probepruefungen[0], f = freigabe();
  const antworten = Object.fromEntries(teileVon(p).map((t) => [t.id, muster(t)]));
  const jetzt = '2026-12-05T12:00:00Z', vor = (m) => new Date(Date.parse(jetzt) - m * 60000).toISOString();
  const staende = [
    { code: 'X1', stand: { code: 'X1', probepruefung: { f1: { pruefung: 'P1', beginn: vor(200), a1Ende: vor(160), a2Beginn: vor(140), ende: vor(1), antworten, wahl: ['B1', 'B3'] } } } },
    { code: 'X2', stand: { code: 'X2', probepruefung: { f1: { pruefung: 'P1', beginn: vor(10), antworten } } } },
    { code: 'X3', stand: { code: 'X3' } },
  ];
  const [uebersicht, jeAufgabe, mittel] = PP.ergebnisTabellen(p, f, staende, (c) => `Kind ${c}`, jetzt);
  assert.deepEqual(uebersicht.zeilen[1], ['Kind X1', 'X1', 'abgegeben', 10, 20, 20, 50, 'B1, B3']);
  assert.deepEqual(uebersicht.zeilen[2].slice(2, 7), ['schreibt Teil A1', '', '', '', '']);
  assert.equal(uebersicht.zeilen[3][2], 'noch nicht begonnen');
  const b2 = jeAufgabe.zeilen[0].findIndex((x) => x.startsWith('B2a'));
  assert.equal(jeAufgabe.zeilen[1][b2], '', 'nicht gewählte Wahlaufgabe bleibt leer');
  assert.ok(mittel.zeilen.slice(1).every((z) => z[5] === (z[1] === 'B' && z[0].startsWith('B2') ? 0 : 1)), 'Mittel nur über abgegebene Teile');
});
