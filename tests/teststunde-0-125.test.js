// Version 0.125 (ADR 0106): Folgen der Teststunden vom 09.12.2026 (5d, 6a).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { falscheTeile } from '../src/gemeinsam/statistik.js';
import { passendeKaestchen, gitterLoesung, pruefeGitter, alsEingabe } from '../src/schueler/geo.js';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-6.json', import.meta.url), 'utf8'));
const auf = (id) => pool.aufgaben.find((a) => a.id === id);

test('Export: Gitteraufgaben nennen die hinterlegte Fehlvorstellung statt „unbekannt“', () => {
  const a = auf('6.3.3-A2-G-01');
  const fehler = a.typischeFehler.find((f) => f.fehlvorstellung === 'riss-verwechselt').punkte;
  const [teil] = falscheTeile(a, alsEingabe(fehler));
  assert.equal(teil.fehlvorstellung, 'riss-verwechselt');
  assert.equal(teil.erwartet, true);
  // Verschoben im Gitter ist es derselbe Fehler.
  assert.equal(falscheTeile(a, alsEingabe(fehler.map(([x, y]) => [x + 1, y]))).at(0).fehlvorstellung, 'riss-verwechselt');
  const [anders] = falscheTeile(a, '(0|0)');
  assert.equal(anders.erwartet, false);
  assert.equal(anders.fehlvorstellung, undefined);
});

test('Würfelnetz ergänzen: Die Lösung zeigt alle passenden Kästchen, jedes wird angenommen', () => {
  const a = auf('6.3.1-Q2-G-02');
  const alle = passendeKaestchen(a);
  assert.deepEqual(alle.map(String).sort(), ['0,3', '0,4', '2,1', '3,1']);
  for (const p of alle) assert.equal(pruefeGitter(a, alsEingabe([p])).richtig, true);
  assert.equal(pruefeGitter(a, alsEingabe([[1, 5]])).richtig, false);
  assert.match(gitterLoesung(a), /eines der 4 Kästchen/);
  // Fehlen zwei Quadrate, bleibt es beim Beispiel.
  const zwei = pool.aufgaben.find((x) => x.bedingung?.art === 'netz' && x.bedingung.fehlt === 2);
  assert.deepEqual(passendeKaestchen(zwei), zwei.loesung);
});

test('Ansichten färben: Auf F und G sind die gesehenen Flächen farbig, bei „von vorne“ nennt der Tipp die Pfeilseite', () => {
  const bau = pool.aufgaben.filter((a) => a.lernziel === '6.3.3-A2' && a.bild?.form === 'wuerfelbau');
  for (const a of bau) {
    const frage = a.nachweis[0].von;
    if (['F', 'G'].includes(a.niveau) && ['vorne', 'oben'].includes(frage)) assert.equal(a.bild.blick, frage, a.id);
    else assert.equal(a.bild.blick, undefined, a.id);
    if (['F', 'G'].includes(a.niveau) && frage === 'vorne') assert.match(a.hilfen.tipp, /Pfeilseite/, a.id);
  }
});

test('Schrägbild im Heft: Die Kästchenzahl wird in drei Schritten erfragt', () => {
  for (const [id, wort] of [['6.3.2-S2-M-02', 'breit'], ['6.3.2-S2-M-05', 'hoch']]) {
    const a = auf(id);
    assert.equal(a.format, 'luecken', id);
    assert.equal(a.heftaufgabe, true, id);
    assert.match(a.text, new RegExp(`ganze Schrägbild ist \\{\\{w\\}\\} Kästchen ${wort}`));
    assert.equal(a.luecken.w.loesung, a.luecken.v.loesung + a.luecken.t.loesung, id);
  }
});
