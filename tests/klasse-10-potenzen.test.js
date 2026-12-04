// Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087): 6 Unterkapitel mit 11 Lernzielen und 264 Aufgaben.
// Der Prüfer (tools/pruefe-potenzen10.mjs) rechnet jede Aufgabe mit src/schueler/potenz.js nach. Hier: Aufbau, Heftaufgaben, die Regeln
// aus der Fragerunde (Taschenrechner nur ab M in W2 und P1, Term-Eingabe ab M, Variablen im Exponenten nur auf E, Brüche als Exponent
// nur in 2.5 und 2.6, „Basis“ und „Exponent“), die Potenz-Eingabe mit der Taste xʸ, jede Lösung richtig, jeder typische Fehler falsch,
// und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { hochText, saeuberePotenz, liesPotenz, gleichwertigPotenz, pruefePotenz } from '../src/schueler/potenz.js';
import { pruefePotenz10Aufgabe, potenz10Gleichungen, ketteStimmt } from '../tools/pruefe-potenzen10.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const zwei = pool.kapitel[1];
const kap2 = pool.aufgaben.filter((a) => a.id.startsWith('10.2.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };

test('Kapitel 2 hat 6 Unterkapitel mit 11 Lernzielen und 264 Aufgaben', () => {
  assert.equal(zwei.titel, 'Potenzen');
  assert.deepEqual(zwei.unterkapitel.map((x) => x.id), ['10.2.1', '10.2.2', '10.2.3', '10.2.4', '10.2.5', '10.2.6']);
  assert.equal(kap2.length, 264);
  const lernziele = zwei.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['N1', 'N2', 'B1', 'B2', 'H1', 'H2', 'W1', 'W2', 'R1', 'R2', 'P1']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
  for (const l of lernziele) assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel`);
});

test('Acht Heftaufgaben auf M und E, jede mit Kontrollwert', () => {
  const heft = kap2.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['B2E', 'B2M', 'H2E', 'H2M', 'P1E', 'P1M', 'W2E', 'W2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
  }
});

test('Regeln der Fragerunde: Taschenrechner, Term-Eingabe, Variablen im Exponenten, Brüche als Exponent, Wörter', () => {
  const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  let mit = 0;
  for (const a of kap2) {
    const alles = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
    assert.equal(typeof a.taschenrechner, 'boolean', `${a.id}: taschenrechner`);
    if (a.taschenrechner) { mit++; assert.ok('ME'.includes(a.niveau) && /-(W2|P1)$/.test(a.lernziel), `${a.id}: Taschenrechner nur ab M in W2 und P1`); }
    if (/\bRunde\b/.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    if (a.format === 'term') { assert.ok('ME'.includes(a.niveau), `${a.id}: Term-Eingabe erst ab M`); assert.equal(a.form, 'potenz', a.id); assert.doesNotMatch(a.loesung, /[ⁿᵐᵏˣ]/, a.id); }
    if (/[ⁿᵐᵏˣ]/.test(alles)) assert.equal(a.niveau, 'E', `${a.id}: Variable im Exponenten`);
    if (new RegExp(`[${HOCH}]⁄[${HOCH}]`).test(alles) || /\{\{hoch\w*\}\}⁄/.test(a.text)) assert.match(a.lernziel, /^10\.2\.[56]-/, `${a.id}: Bruch als Exponent`);
    assert.doesNotMatch(alles, /Hochzahl|Grundzahl/, a.id);
    if (a.niveau === 'F') assert.notEqual(a.afb, 3, `${a.id}: AFB III auf F`);
    if ('FG'.includes(a.niveau)) assert.ok(!a.heftaufgabe, `${a.id}: Heftaufgabe auf ${a.niveau}`);
  }
  assert.equal(mit, 10, 'Aufgaben mit Taschenrechner');
  // Auf M und E in P1: je zwei Sachaufgaben mit Taschenrechner.
  for (const n of ['M', 'E']) assert.equal(kap2.filter((a) => a.lernziel === '10.2.6-P1' && a.niveau === n && a.taschenrechner).length, 2, n);
  // In 2.5 steht mit Variablen der Satz zu den positiven Zahlen.
  for (const a of kap2.filter((x) => x.lernziel.startsWith('10.2.5-') && x.format === 'term')) assert.match(a.text, /Alle Variablen stehen für positive Zahlen\./, a.id);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': case 'dezimal': case 'term': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap2) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of ['zahl', 'dezimal', 'term'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
    for (const [n, l] of Object.entries(a.luecken ?? {})) for (const f of l.typischeFehler ?? []) {
      const e = L.pruefeAntwort(a, { ...richtigeEingabe(a), [n]: String(f.wert) });
      assert.equal(e.richtig, false, `${a.id}: Lücke ${n} = ${f.wert}`);
    }
  }
});

test('Potenz-Eingabe: „^“ wird zur Hochschrift, auch mit Minus und Bruch', () => {
  assert.equal(hochText('−3'), '⁻³');
  assert.equal(saeuberePotenz('x^-3'), 'x⁻³');
  assert.equal(saeuberePotenz('x^12'), 'x¹²');
  assert.equal(saeuberePotenz('x^(1/2)'), 'x¹⁄²');
  assert.equal(saeuberePotenz('8x^(-2/3)'), '8x⁻²⁄³');
  assert.ok(liesPotenz('3x⁻²y⁵'));
  assert.ok(liesPotenz('{1⁄5³}'));
  assert.ok(liesPotenz('∛(x²)'));
  assert.equal(liesPotenz('x⁻'), null);
});

test('Potenzterme: gleichwertig heißt gleicher Wert für alle positiven Zahlen', () => {
  assert.ok(gleichwertigPotenz('x² · x³', 'x⁵'));
  assert.ok(gleichwertigPotenz('{1⁄x³}', 'x⁻³'));
  assert.ok(gleichwertigPotenz('√x · ∛x', 'x⁵⁄⁶'));
  assert.ok(gleichwertigPotenz('(2x²)³', '8x⁶'));
  assert.ok(!gleichwertigPotenz('x² · x³', 'x⁶'));
  assert.ok(!gleichwertigPotenz('(2x²)³', '2x⁶'));
  assert.ok(!gleichwertigPotenz('x⁻²', '−x²'));
});

test('Potenzterme: fertig ist, wenn jede Basis einmal vorkommt; ein negativer Exponent darf stehen bleiben', () => {
  const a = { format: 'term', form: 'potenz', loesung: '6x⁻²', variablen: ['x'], typischeFehler: [{ wert: '6x⁸', fehlvorstellung: 'pot-exponenten-multipliziert' }] };
  assert.deepEqual(pruefePotenz(a, '6x⁻²'), RICHTIG);
  assert.deepEqual(pruefePotenz(a, saeuberePotenz('6x^-2')), RICHTIG);
  assert.deepEqual(pruefePotenz(a, '6x² · x⁻⁴'), { richtig: false, fehlvorstellung: 'term-nicht-fertig', nachbessern: 'term-potenz' });
  assert.equal(pruefePotenz(a, '6x⁸').fehlvorstellung, 'pot-exponenten-multipliziert');
  assert.equal(pruefePotenz(a, '6x²').richtig, false);
  assert.ok(L.NACHBESSERN?.['term-potenz'] ?? true);
});

test('Der Prüfer findet keine Mängel in den 264 Aufgaben', () => {
  for (const a of kap2) assert.deepEqual(pruefePotenz10Aufgabe(a, pool.fehlvorstellungen), [], a.id);
});

test('Der Prüfer rechnet nach: Rechnung, Wert, Aussagen, wissenschaftliche Form, Stufenregeln', () => {
  const fv = pool.fehlvorstellungen;
  const mit = (art, filter = () => true) => structuredClone(kap2.find((a) => (a.nachweis ?? []).some((n) => n.art === art) && filter(a)));
  const r = mit('rechnung', (a) => a.format === 'luecken' && a.luecken.hoch && typeof a.luecken.hoch.loesung === 'number');
  r.luecken.hoch.loesung += 1;
  assert.ok(pruefePotenz10Aufgabe(r, fv).some((x) => x.includes('Nachweis rechnung')), 'rechnung');
  const w = mit('wert', (a) => a.format === 'term');
  w.loesung = `${w.loesung} · 2`;
  assert.ok(pruefePotenz10Aufgabe(w, fv).some((x) => x.includes('Nachweis wert')), 'wert');
  const s = mit('aussagen');
  s.optionen[0].richtig = !s.optionen[0].richtig;
  assert.ok(pruefePotenz10Aufgabe(s, fv).some((x) => x.includes('Nachweis aussagen')), 'aussagen');
  const f = mit('form', (a) => a.luecken?.a && a.luecken?.hoch);
  f.luecken.a.loesung = '25'; f.luecken.hoch.loesung -= 1;
  assert.ok(pruefePotenz10Aufgabe(f, fv).some((x) => x.includes('Nachweis form')), 'form');
  const g = structuredClone(kap2.find((a) => a.niveau === 'G' && a.format === 'luecken'));
  g.text += '\nRunde auf eine Stelle nach dem Komma.';
  assert.ok(pruefePotenz10Aufgabe(g, fv).some((x) => x.includes('gerundet')), 'Runden ohne Taschenrechner');
  const t = structuredClone(kap2.find((a) => a.niveau === 'F'));
  t.taschenrechner = true;
  assert.ok(pruefePotenz10Aufgabe(t, fv).some((x) => x.includes('Taschenrechner')), 'Taschenrechner auf F');
  const n = structuredClone(kap2.find((a) => a.niveau === 'M' && a.format === 'luecken'));
  n.text += '\nDie Variable n steht für eine natürliche Zahl: 2ⁿ.';
  assert.ok(pruefePotenz10Aufgabe(n, fv).some((x) => x.includes('Variablen im Exponenten')), 'Variable im Exponenten');
  const h = structuredClone(kap2.find((a) => a.lernziel === '10.2.1-N1' && a.niveau === 'M'));
  h.text += '\nDie Hochzahl ist negativ.';
  assert.ok(pruefePotenz10Aufgabe(h, fv).some((x) => x.includes('Basis und Exponent')), 'Wörter');
});

test('Gleichungen im Text werden mit Potenzen, Brüchen als Exponent und Wurzeln nachgerechnet', () => {
  assert.equal(ketteStimmt('5⁻² = {1⁄5²} = 1⁄25'), true);
  assert.equal(ketteStimmt('8²⁄³ = (∛8)² = 4'), true);
  assert.equal(ketteStimmt('(2 · 10³) · (4 · 10⁵) = 8 · 10⁸'), true);
  assert.equal(ketteStimmt('x¹⁄² · x¹⁄³ = x⁵⁄⁶'), true);
  assert.equal(ketteStimmt('2⁴² · 10⁻⁴ ≈ 4,4 · 10⁸'), true);
  assert.equal(ketteStimmt('2³ · 2⁴ = 2¹²'), false);
  assert.equal(ketteStimmt('3 · 10⁴ < 2 · 10⁵'), true);
  assert.ok(potenz10Gleichungen('Es gilt 3 · 10⁴ = 30 000.').every((g) => g.ok));
  assert.ok(potenz10Gleichungen('Denn 2⁻³ = −8.').some((g) => !g.ok));
  assert.deepEqual(potenz10Gleichungen('√(32 · ▢) − √25 = 3'), []);
});

test('Bilder nur, wo sie tragen: Stellenwerttafeln und ein Würfel, keine Bildpflicht auf F', () => {
  const mitBild = kap2.filter((a) => a.bild);
  assert.ok(mitBild.length >= 4, `${mitBild.length} Bilder`);
  assert.ok(mitBild.some((a) => a.lernziel === '10.2.4-W1'), 'Stellenwerttafel in 2.4');
  assert.ok(kap2.some((a) => a.niveau === 'F' && !a.bild), 'F ohne Bild');
});
