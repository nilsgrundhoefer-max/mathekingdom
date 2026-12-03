// Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086): 7 Unterkapitel mit 13 Lernzielen und 312 Aufgaben.
// Der Prüfer (tools/pruefe-trig10.mjs) misst Figuren, Körper, Einheitskreis und Sinuskurve nach und rechnet jeden Wert mit
// dem Taschenrechner nach. Hier: Aufbau, Heftaufgaben, Regeln aus dem Grilling (Taschenrechner bei jeder Aufgabe angegeben,
// kein Sinussatz, kein Kosinussatz, Überstrich erst ab M, F immer mit Bild), jede Lösung richtig, jeder typische Fehler falsch,
// die Rundungstoleranz und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeTrig10Aufgabe, trig10Gleichungen } from '../tools/pruefe-trig10.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const eins = pool.kapitel[0];
const kap1 = pool.aufgaben.filter((a) => a.id.startsWith('10.1.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',').replace('-', '−');

test('Kapitel 1 hat 7 Unterkapitel mit 13 Lernzielen und 312 Aufgaben', () => {
  assert.equal(pool.klassenstufe, 10);
  assert.equal(eins.titel, 'Trigonometrie');
  assert.deepEqual(eins.unterkapitel.map((x) => x.id), ['10.1.1', '10.1.2', '10.1.3', '10.1.4', '10.1.5', '10.1.6', '10.1.7']);
  assert.equal(kap1.length, 312);
  const lernziele = eins.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['S1', 'S2', 'R1', 'R2', 'A1', 'A2', 'V1', 'V2', 'K1', 'K2', 'U1', 'U2', 'P1']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zwölf Heftaufgaben auf M und E, jede mit Kontrollwert', () => {
  const heft = kap1.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 12);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['A2E', 'A2M', 'K1E', 'K1M', 'K2E', 'K2M', 'P1E', 'P1M', 'R2E', 'R2M', 'V2E', 'V2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
  }
});

test('Regeln: Taschenrechner bei jeder Aufgabe angegeben, kein Sinussatz, Überstrich ab M, F mit Bild, kein Fragezeichen', () => {
  let ohne = 0;
  for (const a of kap1) {
    const alles = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].join('\n');
    assert.equal(typeof a.taschenrechner, 'boolean', `${a.id}: taschenrechner`);
    if (!a.taschenrechner) ohne++;
    if (/Runde/.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    assert.doesNotMatch(alles, /Sinussatz|Kosinussatz/, a.id);
    if ('FG'.includes(a.niveau)) assert.doesNotMatch(alles, /̅/, `${a.id}: Überstrich auf ${a.niveau}`);
    if (a.niveau === 'F') assert.ok(a.bild, `${a.id}: Bild fehlt`);
    if (a.niveau === 'F') assert.notEqual(a.afb, 3, `${a.id}: AFB III auf F`);
    assert.doesNotMatch(a.text, /\?/, a.id);
  }
  assert.ok(ohne >= 30, `nur ${ohne} Aufgaben ohne Taschenrechner`);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap1) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.format === 'zahl' ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Rundungstoleranz: Nach „Runde erst am Ende“ gilt 0,1 daneben als richtig, 0,2 daneben nicht', () => {
  const mit = kap1.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 20, `${mit.length} mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    assert.match(a.text, /Runde erst am Ende/, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    for (const d of [0.2, -0.2]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, false, `${a.id}: ${d}`);
  }
  for (const a of kap1.filter((x) => x.format === 'zahl' && !x.toleranz && /Runde auf eine Stelle/.test(x.text))) assert.equal(L.pruefeAntwort(a, text((zahl(a.loesung) + 0.1).toFixed(1))).richtig, false, a.id);
});

test('Der Prüfer findet keine Mängel in den 312 Aufgaben', () => {
  for (const a of kap1) assert.deepEqual(pruefeTrig10Aufgabe(a, pool.fehlvorstellungen), [], a.id);
});

test('Der Prüfer rechnet nach: gerundeter Wert, Länge in der Figur, Winkel im Körper, Einheitskreis, Stufenregeln', () => {
  const fv = pool.fehlvorstellungen;
  const mit = (art, filter = () => true) => structuredClone(kap1.find((a) => a.format === 'zahl' && (a.nachweis ?? []).some((n) => n.art === art) && filter(a)));
  const r = mit('runden', (a) => !a.toleranz && /eine Stelle/.test(a.text));
  r.loesung = text((zahl(r.loesung) + 0.1).toFixed(1));
  assert.ok(pruefeTrig10Aufgabe(r, fv).some((x) => x.includes('Nachweis runden')), 'runden');
  const k = mit('koerperwinkel', (a) => a.bild?.form === 'quader');
  k.bild.c += 2;
  assert.ok(pruefeTrig10Aufgabe(k, fv).length > 0, 'koerperwinkel');
  const e = mit('kreis');
  e.loesung = text(zahl(e.loesung) + 0.1);
  assert.ok(pruefeTrig10Aufgabe(e, fv).some((x) => x.includes('Nachweis kreis')), 'kreis');
  const g = structuredClone(kap1.find((a) => a.niveau === 'G' && a.taschenrechner === false));
  g.text += '\nRunde auf eine Stelle nach dem Komma.';
  assert.ok(pruefeTrig10Aufgabe(g, fv).length > 0, 'Runden ohne Taschenrechner');
  const s = structuredClone(kap1.find((a) => a.niveau === 'M'));
  s.text += '\nNutze den Sinussatz.';
  assert.ok(pruefeTrig10Aufgabe(s, fv).length > 0, 'Sinussatz');
});

test('Gleichungen im Text werden mit Sinus, Kosinus und Tangens nachgerechnet', () => {
  assert.ok(trig10Gleichungen('sin 30° = 0,5').every((g) => g.ok));
  assert.ok(trig10Gleichungen('tan 45° = 1').every((g) => g.ok));
  assert.ok(trig10Gleichungen('cos 60° = 0,6').some((g) => !g.ok));
  assert.ok(trig10Gleichungen('α = tan⁻¹(4 : 3) ≈ 53,1°').every((g) => g.ok));
});

test('Bilder: Einheitskreis und Sinuskurve kommen vor, Körper mit farbigem Hilfsdreieck und rechtem Winkel', () => {
  const arten = new Set(kap1.filter((a) => a.bild).map((a) => a.bild.art));
  for (const art of ['figur', 'koerper', 'einheitskreis', 'sinuskurve']) assert.ok(arten.has(art), art);
  for (const a of kap1.filter((x) => x.bild?.art === 'koerper' && 'FG'.includes(x.niveau) && x.bild.dreiecke)) assert.ok(a.bild.rechte?.length >= 1, `${a.id}: rechter Winkel`);
});
