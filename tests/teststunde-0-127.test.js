// Version 0.127 (ADR 0108): Folgen der Teststunde vom 14.12.2026 (7a, Kapitel 7.2 „Dreiecke“).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { falscheTeile } from '../src/gemeinsam/statistik.js';
import { pruefeAntwort as pruefe } from '../src/schueler/logik.js';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-7.json', import.meta.url), 'utf8'));
const auf = (id) => pool.aufgaben.find((a) => a.id === id);
const PLANFIGUR = /^Zeichne (zuerst )?eine Planfigur/;

test('Export: Ordnen-Aufgaben nennen die hinterlegte Fehlvorstellung statt „unbekannt“', () => {
  const a = auf('7.2.4-K2-G-02');
  const falsch = [...a.loesung.slice(1), a.loesung[0]];
  const [teil] = falscheTeile(a, falsch);
  assert.equal(teil.fehlvorstellung, a.sonst);
  assert.equal(teil.erwartet, true);
  // Export und Schüler-Dashboard sagen dasselbe.
  assert.equal(pruefe(a, falsch).fehlvorstellung, teil.fehlvorstellung);
  assert.deepEqual(falscheTeile(a, a.loesung), []);
});

test('Steht die Planfigur als Bild über der Aufgabe, gibt es keine Karte „Planfigur zeichnen“', () => {
  const ordnen = pool.aufgaben.filter((a) => a.format === 'ordnen');
  const mitBild = ordnen.filter((a) => a.bild && /Planfigur/.test(a.text));
  assert.ok(mitBild.length >= 8, `nur ${mitBild.length} Aufgaben mit Planfigur gefunden`);
  for (const a of mitBild) {
    assert.ok(!a.karten.some((k) => PLANFIGUR.test(k)), a.id);
    assert.match(a.text, /Die Planfigur ist schon gezeichnet/, a.id);
    assert.equal(a.karten.length, a.loesung.length, a.id);
    assert.notDeepEqual(a.karten, a.loesung, a.id);
    assert.notDeepEqual(a.karten, [...a.loesung].reverse(), a.id);
    assert.ok(!/Zuerst kommt (immer )?die Planfigur|Nach der Planfigur/.test(Object.values(a.hilfen).join(' ')), a.id);
  }
  // Ohne Bild bleibt die Planfigur der erste Schritt.
  assert.match(auf('7.2.4-K2-M-04').loesung[0], PLANFIGUR);
});

test('Rechter Winkel: auf F und G mit „90°“, ab M nur das Quadrat', () => {
  const winkel = (a) => [a.bild, ...(a.teile ?? []).map((t) => t?.bild)].filter((b) => b?.art === 'figur').flatMap((b) => b.winkel ?? []).filter((w) => w.wert === 90 && !w.frage && !w.n);
  let fg = 0;
  for (const a of pool.aufgaben) for (const w of winkel(a)) {
    if (['F', 'G'].includes(a.niveau)) { assert.equal(w.grad, true, a.id); fg++; } else assert.equal(w.grad, undefined, a.id);
  }
  assert.ok(fg > 30);
  assert.match(auf('7.2.2-S1-G-01').hilfen.tipp, /rechten Winkel: 90°/);
});

test('Beweise ordnen: Die vertauschbaren Schritte sind so formuliert, dass nur eine Reihenfolge passt', () => {
  assert.match(auf('7.2.1-W1-E-06').loesung[1], /^Auch /);
  assert.match(auf('7.2.1-W2-E-06').loesung[1], /^Außerdem /);
  assert.match(auf('7.2.2-S2-E-06').loesung[2], /^Ebenso /);
  assert.match(auf('7.2.2-S2-E-06').loesung[3], /Mit den Wechselwinkeln folgt/);
  assert.match(auf('7.2.7-O1-E-06').loesung[1], /^Zeichne dann /);
});

test('Neue typische Fehler aus der Teststunde', () => {
  const e01 = auf('7.2.2-S2-E-01');
  assert.ok(e01.typischeFehler.some((f) => f.fehlvorstellung === 'sach-schritt-vergessen'));
  const m01 = auf('7.2.2-S2-M-01');
  assert.ok(m01.typischeFehler.some((f) => f.wert === 96 && f.fehlvorstellung === 'viereck-gegenueber-gleich'));
});
