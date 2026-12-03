// Klasse 9, Kapitel 3 „Ähnlichkeit“ (ADR 0080): 4 Meilensteine und 1 Abstecher mit 9 Lernzielen und 216 Aufgaben.
// Der Prüfer (tools/pruefe-aehnlich9.mjs) misst die Figuren nach. Hier: Aufbau, Heftaufgaben, Stufenregeln, jede Lösung richtig,
// jeder typische Fehler falsch, und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeGitter } from '../src/schueler/geo.js';
import { pruefeAehnlich9Aufgabe } from '../tools/pruefe-aehnlich9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const drei = pool.kapitel[2];
const kap3 = pool.aufgaben.filter((a) => a.id.startsWith('9.3.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const pText = (pp) => pp.map(([x, y]) => `(${x}|${y})`).join(' ');

test('Kapitel 3 hat 4 Meilensteine und 1 Abstecher mit 9 Lernzielen und 216 Aufgaben', () => {
  assert.equal(drei.titel, 'Ähnlichkeit');
  assert.deepEqual(drei.unterkapitel.map((x) => x.id), ['9.3.1', '9.3.X1', '9.3.2', '9.3.3', '9.3.4']);
  assert.equal(kap3.length, 216);
  const lernziele = drei.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['V1', 'V2', 'Z1', 'H1', 'H2', 'D1', 'D2', 'S1', 'S2']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zehn Heftaufgaben: Z1, H2, D2, S1 und S2 je eine auf M und E, jede mit Kontrollwert', () => {
  const heft = kap3.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 10);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['D2E', 'D2M', 'H2E', 'H2M', 'S1E', 'S1M', 'S2E', 'S2M', 'Z1E', 'Z1M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.ok(/Kontrollwert|Gib die Koordinaten/.test(a.text), a.id);
  }
});

test('Stufen: Bilder auf F, Fachwörter ab M, die Umkehrung nur auf E, Lösungen auf F und G ganz oder mit ,5', () => {
  for (const a of kap3) {
    const alles = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].join('\n');
    if (a.niveau === 'F') assert.ok(a.bild || a.format === 'gitter', `${a.id}: Bild fehlt`);
    if ('FG'.includes(a.niveau)) assert.doesNotMatch(alles, /Strahlensatz|Ähnlichkeitsfaktor|Ähnlichkeitssatz|Streckzentrum|X-Figur/, a.id);
    if (a.niveau !== 'E') assert.doesNotMatch(alles, /Umkehrung/, a.id);
    const lsg = [...(a.format === 'zahl' ? [a.loesung] : []), ...Object.values(a.luecken ?? {}).map((l) => l.loesung)].map(String);
    if ('FG'.includes(a.niveau)) for (const t of lsg) assert.match(t, a.niveau === 'F' ? /^\d+$/ : /^−?\d+(,5)?$/, a.id);
    assert.doesNotMatch(alles, /Taschenrechner|Pythagoras/, a.id);
  }
});

test('Strahlensätze: F und G nur V-Figur, die X-Figur ab M', () => {
  const strahlen = kap3.filter((a) => a.lernziel.startsWith('9.3.4-') && a.bild?.art === 'figur');
  assert.ok(strahlen.length > 20);
  for (const a of strahlen) {
    const p = Object.fromEntries(a.bild.punkte.map((x) => [x.n, x.p]));
    if (!p.S || !p.A || !p.B) continue;
    const x = (p.A[0] - p.S[0]) * (p.B[0] - p.S[0]) + (p.A[1] - p.S[1]) * (p.B[1] - p.S[1]) < 0;
    if ('FG'.includes(a.niveau)) assert.equal(x, false, `${a.id}: X-Figur auf ${a.niveau}`);
  }
  assert.ok(strahlen.some((a) => a.niveau === 'M' && /X-Figur/.test(a.text)));
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'gitter': return pText(a.loesung);
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap3) {
    if (a.format === 'gitter') {
      assert.deepEqual(pruefeGitter(a, richtigeEingabe(a)), RICHTIG, a.id);
      for (const f of a.typischeFehler ?? []) assert.deepEqual(pruefeGitter(a, pText(f.punkte)), { richtig: false, fehlvorstellung: f.fehlvorstellung }, a.id);
      continue;
    }
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.format === 'zahl' ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Der Prüfer findet keine Mängel in den 216 Aufgaben', () => {
  for (const a of kap3) assert.deepEqual(pruefeAehnlich9Aufgabe(a, pool.fehlvorstellungen), [], a.id);
});

test('Der Prüfer misst nach: eine verfälschte Länge, ein falscher Winkel, ein falscher Satz, nicht parallele Strecken', () => {
  const mit = (art) => kap3.find((a) => (a.nachweis ?? []).some((n) => n.art === art) && (a.format === 'zahl' || art === 'satz' || art === 'strahlen'));
  const fv = pool.fehlvorstellungen;
  // Länge: Die Lösung weicht um ein Zehntel ab.
  const m = structuredClone(mit('mass'));
  m.loesung = Number(String(m.loesung).replace(',', '.')) * 1.1;
  assert.ok(pruefeAehnlich9Aufgabe(m, fv).some((x) => x.includes('Nachweis mass')));
  // Winkel: Die Lösung ist 5° zu groß.
  const w = structuredClone(mit('winkel'));
  w.loesung += 5;
  assert.ok(pruefeAehnlich9Aufgabe(w, fv).some((x) => x.includes('Nachweis winkel')));
  // Satz: Die richtige Antwort wird vertauscht.
  const s = structuredClone(mit('satz'));
  const r = s.optionen.findIndex((o) => o.richtig), f = s.optionen.findIndex((o) => !o.richtig);
  s.optionen[r].richtig = false; s.optionen[f].richtig = true;
  assert.ok(pruefeAehnlich9Aufgabe(s, fv).some((x) => x.includes('Nachweis satz')));
  // Strahlensatz: D wird verschoben, BD ist nicht mehr parallel zu AC.
  const p = structuredClone(mit('strahlen'));
  const D = p.bild.punkte.find((x) => x.n === 'D');
  D.p = [D.p[0] + 0.4, D.p[1]];
  assert.ok(pruefeAehnlich9Aufgabe(p, fv).some((x) => x.includes('Nachweis strahlen')));
});

test('Der Prüfer rechnet Gitterstreckungen nach', () => {
  const a = structuredClone(kap3.find((x) => (x.nachweis ?? []).some((n) => n.art === 'streckung')));
  assert.deepEqual(pruefeAehnlich9Aufgabe(a, pool.fehlvorstellungen), []);
  a.loesung = a.loesung.map(([x, y]) => [x + 1, y]);
  assert.ok(pruefeAehnlich9Aufgabe(a, pool.fehlvorstellungen).some((x) => x.includes('Nachweis streckung')));
});
