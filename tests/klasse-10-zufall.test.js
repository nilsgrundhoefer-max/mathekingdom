// Klasse 10, Kapitel 6 „Zufall und Wahrscheinlichkeit“ (ADR 0091): 5 Meilensteine mit 9 Lernzielen und 216 Aufgaben.
// Der Prüfer (tools/pruefe-zufall10.mjs) rechnet jede Wahrscheinlichkeit und jeden Erwartungswert genau mit Brüchen nach.
// Hier: Aufbau, Heftaufgaben, Stufenregeln der Fragerunde (Erwartungswert und Einsatz ab G, „gleichzeitig“ und Kreisel ab M,
// Taschenrechner ab M, gekürzter Bruch auf F und G, Geld nur in Schulkontexten, nie Urne, Lotto oder Casino), die neuen Bilder,
// jede Lösung richtig, jeder typische Fehler falsch, und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { ergebnisWert } from '../src/schueler/zufallsbilder10.js';
import { pruefeZufall10Aufgabe } from '../tools/pruefe-zufall10.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const sechs = pool.kapitel.find((k) => k.id === '10.6');
const kap6 = pool.aufgaben.filter((a) => a.id.startsWith('10.6.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',').replace('-', '−');
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');

test('Kapitel 6 hat 5 Meilensteine mit 9 Lernzielen und 216 Aufgaben', () => {
  assert.equal(sechs.titel, 'Zufall und Wahrscheinlichkeit');
  assert.deepEqual(sechs.unterkapitel.map((x) => x.id), ['10.6.1', '10.6.2', '10.6.3', '10.6.4', '10.6.5']);
  assert.ok(sechs.unterkapitel.every((x) => !x.extra && !x.pflicht));
  assert.equal(kap6.length, 216);
  const lernziele = sechs.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['L1', 'L2', 'Z1', 'Z2', 'O1', 'O2', 'W1', 'W2', 'P1']);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel.beispiel, `${l.id}: Merkzettel`);
    assert.ok(l.voraussetzungen.length, `${l.id}: Voraussetzungen`);
  }
  // Die Prüfung schreibt „Gewinn“, die Aufgaben „Auszahlung“: Der Merkzettel sagt es.
  assert.match(JSON.stringify(lernziele.filter((l) => /W1|W2|P1/.test(l.id)).map((l) => l.merkzettel)), /Prüfung[^"]*Gewinn/);
});

test('Acht Heftaufgaben: Z2, O1, W1 und P1 auf M und E, jede mit Kontrollwert', () => {
  const heft = kap6.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['O1E', 'O1M', 'P1E', 'P1M', 'W1E', 'W1M', 'Z2E', 'Z2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
});

test('Stufen: F mit Bild oder Tabelle, Brüche auf F und G, Taschenrechner und Prozent ab M, Wörter nach Stufe', () => {
  let brueche = 0, rechner = 0, erwartung = 0;
  for (const a of kap6) {
    const t = alles(a), stufe = L.NIVEAUS.indexOf(a.niveau);
    assert.equal(typeof a.taschenrechner, 'boolean', a.id);
    if (a.niveau === 'F') {
      assert.ok(a.bild || a.daten, `${a.id}: Bild oder Tabelle fehlt`);
      assert.notEqual(a.afb, 3, a.id);
      assert.doesNotMatch(t, /Erwartungswert|Einsatz|P\(|Produktregel|Summenregel/, a.id);
    }
    if (stufe <= 1) {
      assert.ok(!a.taschenrechner, `${a.id}: Taschenrechner auf ${a.niveau}`);
      assert.ok(!a.toleranz, `${a.id}: Toleranz auf ${a.niveau}`);
      assert.doesNotMatch(t, /gleichzeitig|Kreisel|Veranstalter|Ā/, a.id);
      assert.notEqual(a.bild?.art, 'kreisel', a.id);
      if (a.format === 'bruch') brueche++;
    }
    // „Gewinn“ als Geldbetrag steht ab M wie in der Prüfung (ADR 0093), auf F und G heißt es „Auszahlung“. Das Los, das gewinnt, ist ein anderes Wort.
    if ('FG'.includes(a.niveau) && /€/.test(a.text)) assert.doesNotMatch(a.text, /\bGewinn\b(?!plan)/, `${a.id}: „Gewinn“ erst ab M`);
    if (a.taschenrechner) rechner++;
    if (/Erwartungswert|im Durchschnitt/.test(t)) erwartung++;
    assert.doesNotMatch(t, /Urne|Lotto|Casino|Roulette|Spielautomat|Wette|Fakultät|Binomial|P\(E\)/, a.id);
  }
  assert.ok(brueche >= 40, `nur ${brueche} Brüche auf F und G`);
  assert.ok(rechner >= 8, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(erwartung >= 50, `nur ${erwartung} Aufgaben zum Erwartungswert`);
});

test('Geld nur in Schulkontexten: Jede Aufgabe mit Euro nennt Tombola, Schulfest oder einen ähnlichen Anlass, oder es ist Spielgeld', () => {
  const geld = kap6.filter((a) => /€|\bct\b|Cent/.test(a.text));
  assert.ok(geld.length >= 30, `${geld.length} Aufgaben mit Geld`);
  for (const a of geld) assert.match(a.text, /Tombola|Schulfest|Sommerfest|Tag der offenen Tür|Losbude|Lose?\b|Klassenkasse|Spende|Rubbellos|Basar|Förderverein|SMV|Spielgeld/, a.id);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': case 'bruch': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap6) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of ['zahl', 'bruch'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Brüche: Ungekürzt ist „fast richtig“ und kostet keinen Versuch', () => {
  const brueche = kap6.filter((a) => a.format === 'bruch' && a.loesung.includes('⁄'));
  assert.ok(brueche.length >= 50, `${brueche.length} Brüche`);
  for (const a of brueche) {
    const [z, n] = a.loesung.split('⁄').map(Number);
    const e = L.pruefeAntwort(a, `${3 * z}⁄${3 * n}`);
    assert.equal(e.richtig, false, a.id);
    assert.equal(e.nachbessern, 'kuerzen', a.id);
  }
});

test('Prozent mit Taschenrechner: 0,1 daneben gilt, 0,3 daneben nicht; ohne Taschenrechner keine Toleranz', () => {
  const mit = kap6.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 4, `${mit.length} Zahlen mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.ok('ME'.includes(a.niveau) && a.taschenrechner, a.id);
    assert.equal(a.toleranz, 0.1, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    assert.equal(L.pruefeAntwort(a, text((x + 0.3).toFixed(1))).richtig, false, a.id);
  }
});

test('Erwartungswert in Euro: negativ mit Minuszeichen, auf Cent genau', () => {
  const euro = kap6.filter((a) => a.format === 'zahl' && a.einheit === '€');
  assert.ok(euro.length >= 10, `${euro.length} Eurobeträge`);
  assert.ok(euro.some((a) => zahl(a.loesung) < 0), 'kein negativer Erwartungswert');
  for (const a of euro) {
    assert.ok(Number.isInteger(Math.round(zahl(a.loesung) * 1e6) / 1e4), `${a.id}: ${a.loesung} ist nicht auf Cent genau`);
    assert.doesNotMatch(String(a.loesung), /^-/, `${a.id}: Bindestrich statt Minus`);
  }
});

test('Neue Bilder: Kreisel nur ab M mit gleich großen Feldern, Ergebnistabelle markiert nur vorhandene Felder', () => {
  const kreisel = kap6.filter((a) => a.bild?.art === 'kreisel'), tabellen = kap6.filter((a) => a.bild?.art === 'ergebnistabelle');
  assert.ok(kreisel.length >= 8 && tabellen.length >= 10, `${kreisel.length} Kreisel, ${tabellen.length} Tabellen`);
  for (const a of kreisel) {
    assert.ok('ME'.includes(a.niveau), a.id);
    assert.doesNotMatch(a.text, /Glücksrad|Zeiger/, `${a.id}: Der Kreisel ist kein Glücksrad`);
    for (const k of a.bild.kreisel) assert.ok(k.felder.length >= 3 && k.felder.length <= 8 && k.felder.every((f) => f.zeigt), a.id);
  }
  for (const a of tabellen) {
    assert.ok(['+', '·', 'zahl'].includes(a.bild.zeichen), a.id);
    for (const [i, j] of a.bild.markiert ?? []) assert.ok(i < a.bild.links.length && j < a.bild.oben.length, a.id);
  }
  assert.equal(ergebnisWert('+', '3', '4'), '7');
  assert.equal(ergebnisWert('·', '3', '4'), '12');
  assert.equal(ergebnisWert('zahl', '6', '1'), '61');
});

test('Der Prüfer findet keine Mängel in den 216 Aufgaben', () => {
  for (const a of kap6) assert.deepEqual(pruefeZufall10Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet nach: jede verfälschte Lösung und Lücke fällt auf, vertauschte Antworten auch', () => {
  let zahlen = 0, luecken = 0, auswahl = 0;
  const daneben = (l) => (String(l).includes('⁄') ? String(l).replace(/^(−?)(\d+)/, (_, m, z) => `${m}${Number(z) + 1}`) : text(Math.round((zahl(l) + Math.max(1, Math.abs(zahl(l)) * 0.05)) * 1000) / 1000));
  for (const a of kap6) {
    if (['zahl', 'bruch'].includes(a.format)) { const b = structuredClone(a); b.loesung = daneben(a.loesung); assert.ok(pruefeZufall10Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) {
      const b = structuredClone(a); b.luecken[name].loesung = daneben(a.luecken[name].loesung);
      assert.ok(pruefeZufall10Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++;
    }
    // „nennt“ und „soll“ prüfen den Wert, nicht, in welcher Antwort er steht: Diese Aufgaben bleiben hier außen vor.
    if (a.format === 'auswahl' && !a.mehrfach && (a.nachweis ?? []).some((n) => !['frei', 'rechnung', 'aussagen'].includes(n.art)) && !(a.nachweis ?? []).some((n) => n.nennt || n.soll)) {
      const b = structuredClone(a), i = b.optionen.findIndex((o) => o.richtig);
      b.optionen[i].richtig = false; b.optionen[(i + 1) % b.optionen.length].richtig = true;
      assert.ok(pruefeZufall10Aufgabe(b, fv).length > 0, `${a.id} Auswahl`); auswahl++;
    }
  }
  assert.ok(zahlen >= 120 && luecken >= 70 && auswahl >= 25, `${zahlen} Lösungen, ${luecken} Lücken, ${auswahl} Auswahlen`);
});

test('Der Prüfer prüft die Bilder mit: ein verändertes Glücksrad, Gefäß oder ein veränderter Gewinnplan fällt auf', () => {
  let bilder = 0, plaene = 0;
  for (const a of kap6) {
    if (a.format === 'zahl' && (a.nachweis ?? []).some((x) => x.art === 'erwartung' && Array.isArray(x.x) && /^\d+$/.test(x.x[0]))) {
      const b = structuredClone(a), m = b.nachweis.find((x) => x.art === 'erwartung');
      m.x[0] = String(Number(m.x[0]) + 7);
      assert.ok(pruefeZufall10Aufgabe(b, fv).length > 0, `${a.id}: Gewinnplan`); plaene++;
    }
    if (a.bild?.art === 'urne' && ['zahl', 'bruch'].includes(a.format) && (a.nachweis ?? []).some((x) => x.art === 'ziehen')) {
      const b = structuredClone(a), m = b.nachweis.find((x) => x.art === 'ziehen');
      const k = Object.keys(m.kugeln ?? {})[0];
      if (k) { m.kugeln[k] += 5; assert.ok(pruefeZufall10Aufgabe(b, fv).length > 0, `${a.id}: Kugeln`); bilder++; }
    }
  }
  assert.ok(bilder >= 8 && plaene >= 15, `${bilder} Gefäße, ${plaene} Gewinnpläne`);
});

test('Neue Fehlvorstellungen haben einen Kindersatz und kommen in Kapitel 6 vor', () => {
  const neu = ['erw-ohne-einsatz', 'erw-ohne-wahrscheinlichkeit', 'gleichzeitig-ein-pfad', 'ohne-zuruecklegen-nur-zaehler', 'fair-gleiche-felder', 'laplace-immer'];
  const benutzt = new Set(kap6.flatMap((a) => [...(a.typischeFehler ?? []), ...(a.optionen ?? []), ...Object.values(a.luecken ?? {}).flatMap((l) => l.typischeFehler ?? [])].map((x) => x.fehlvorstellung)).filter(Boolean));
  for (const id of neu) {
    assert.ok(fv[id]?.beschreibung && fv[id].hinweis && fv[id].kind, id);
    assert.match(fv[id].kind, /^Du /, id);
    assert.ok(benutzt.has(id), `${id} kommt nicht vor`);
  }
});
