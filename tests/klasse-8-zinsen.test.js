// Klasse 8, Kapitel 5 „Prozente und Zinsen“ (ADR 0072): 5 Meilensteine mit 10 Lernzielen und 240 Aufgaben.
// F rechnet am Prozentband, in der Dreisatztabelle oder in einer Tabelle, mit bequemen Sätzen und ganzen Euro. G rechnet mit ganzen
// Prozentsätzen. Ab M steht der Hinweis auf den Taschenrechner in der Aufgabe, es gibt Dezimalzahlen und gerundet wird auf Cent.
// Die Bank rechnet mit 30 Tagen im Monat und 360 Tagen im Jahr; nur E zählt die Zinstage zwischen zwei Daten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const fuenf = pool.kapitel.find((k) => k.id === '8.5');
const kap5 = pool.aufgaben.filter((a) => a.id.startsWith('8.5.'));
const lernziele = fuenf.unterkapitel.flatMap((x) => x.lernziele);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const TR = 'Du darfst den Taschenrechner nutzen.';
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen, a.tabelle, a.bild]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const hatBild = (a) => Boolean(a.bild || a.format === 'tabelle');

test('Kapitel 5 hat 5 Meilensteine mit 10 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(fuenf.titel, 'Prozente und Zinsen');
  assert.deepEqual(fuenf.unterkapitel.map((x) => x.id), ['8.5.1', '8.5.2', '8.5.3', '8.5.4', '8.5.5']);
  assert.equal(kap5.length, 240);
  assert.equal(lernziele.length, 10);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
  }
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap5) {
    const e = richtigeEingabe(a);
    assert.notEqual(e, null, `${a.id}: Format ${a.format}`);
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
    if (a.format !== 'zahl') continue;
    for (const f of a.typischeFehler ?? []) {
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Geld: „12,5“ und „12,50“ zählen beide, wenn die Lösung 12,50 € ist', () => {
  const geld = kap5.filter((a) => a.format === 'zahl' && a.einheit === '€' && /,\d0$/.test(String(a.loesung)));
  assert.ok(geld.length >= 5, `nur ${geld.length} Lösungen mit Endnull`);
  for (const a of geld) {
    assert.deepEqual(L.pruefeAntwort(a, String(a.loesung)), RICHTIG, a.id);
    assert.deepEqual(L.pruefeAntwort(a, String(a.loesung).replace(/0$/, '')), RICHTIG, `${a.id}: ohne Endnull`);
  }
});

test('Stufen: F immer mit Bild oder Tabelle und bequemen Sätzen, Komma-Prozentsätze und Runden erst ab M', () => {
  for (const a of kap5) {
    const prozente = [...sichtbar(a).matchAll(/(\d+(?:,\d+)?) %/g)].map((m) => Number(m[1].replace(',', '.')));
    if (a.niveau === 'F') {
      assert.ok(hatBild(a), `${a.id}: F ohne Bild`);
      assert.notEqual(a.afb, 3, `${a.id}: Anforderungsbereich III auf F`);
      for (const p of prozente) assert.ok([0, 1, 2, 5, 10, 20, 25, 50, 75, 80, 90, 100, 110, 120, 125, 150].includes(p), `${a.id}: ${p} % auf F`);
    }
    if (a.niveau === 'F' || a.niveau === 'G') {
      for (const p of prozente) assert.ok(Number.isInteger(p), `${a.id}: ${p} % unterhalb von M`);
      assert.doesNotMatch(sichtbar(a), /Runde|gerundet|faktor|Zinsformel|K₀|Kₙ/i, `${a.id}: Runden oder Faktor unterhalb von M`);
    }
    if (a.niveau !== 'E') assert.doesNotMatch(sichtbar(a), /Dispo|überzogen|\d\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)/, `${a.id}: Dispokredit oder Datum unterhalb von E`);
    assert.doesNotMatch(sichtbar(a), /Logarithmus|Zinsfuß|Rendite|Verzinsung|Promille|p\. ?a\./, a.id);
    assert.ok((a.optionen ?? []).length <= { F: 3, G: 3, M: 4, E: 5 }[a.niveau], `${a.id}: zu viele Antworten`);
  }
  for (const n of ['F', 'G']) for (const l of lernziele) assert.ok(kap5.filter((a) => a.lernziel === l.id && a.niveau === n).filter(hatBild).length >= 3, `${l.id} ${n}: zu wenige Bilder`);
});

test('Taschenrechner: Der Hinweis steht ab M in jeder Aufgabe vor dem Auftrag, auf F und G nie', () => {
  for (const a of kap5) {
    const ab = a.niveau === 'M' || a.niveau === 'E';
    assert.equal(a.text.includes(TR), ab, a.id);
    if (ab) assert.ok(a.text.split('\n').indexOf(TR) >= 1, `${a.id}: Der Hinweis steht nicht in einer eigenen Zeile nach der Lage`);
  }
});

test('Runden: Wer auf Cent runden muss, liest das im Auftrag; die abgeschnittene Zahl ist ein typischer Fehler', () => {
  const gerundet = kap5.filter((a) => (a.nachweis ?? []).some((n) => n?.art === 'runden' && !n.still));
  assert.ok(gerundet.length >= 4, `nur ${gerundet.length} gerundete Ergebnisse`);
  for (const a of gerundet) assert.match(a.text, /Runde auf (Cent|eine Stelle|zwei Stellen)/, a.id);
  assert.ok(kap5.some((a) => (a.typischeFehler ?? []).some((f) => f.fehlvorstellung === 'runden-abschneiden')), 'runden-abschneiden unbenutzt');
});

test('Bankjahr: 360 Tage im Jahr, 30 Tage im Monat; nur E zählt die Zinstage zwischen zwei Daten', () => {
  const tage = kap5.filter((a) => a.lernziel === '8.5.4-T2');
  for (const a of tage) assert.match(sichtbar(a), /360|30 Tagen/, `${a.id}: Die Aufgabe nennt die Bankregel nicht`);
  const daten = kap5.filter((a) => (a.nachweis ?? []).some((n) => n?.art === 'tage'));
  assert.ok(daten.length >= 4, `nur ${daten.length} Aufgaben mit zwei Daten`);
  for (const a of daten) assert.equal(a.niveau, 'E', a.id);
  for (const a of kap5.filter((x) => /\b365\b/.test(x.text))) assert.match(sichtbar(a), /\b360\b/, `${a.id}: 365 ohne 360`);
});

test('Zinseszinsen: Tabellen auf F und G gehen auf Cent auf, ab M steht qⁿ; rückwärts und Probieren nur auf E', () => {
  const zz = kap5.filter((a) => (a.nachweis ?? []).some((n) => n?.art === 'zinseszins'));
  assert.ok(zz.length >= 25, `nur ${zz.length} Aufgaben mit Zinseszins-Nachweis`);
  for (const a of kap5.filter((x) => (x.nachweis ?? []).some((n) => n?.art === 'schwelle' || n?.rueck))) assert.equal(a.niveau, 'E', a.id);
  for (const a of kap5.filter((x) => x.lernziel.startsWith('8.5.5') && x.niveau === 'F')) assert.match(sichtbar(a), /10 %|Tabelle/, `${a.id}: F rechnet mit 10 % oder liest die Tabelle`);
  assert.ok(kap5.some((a) => /Kₙ = K₀ · qⁿ/.test(JSON.stringify(a.hilfen))), 'Die Formel Kₙ = K₀ · qⁿ fehlt in den Hilfen');
});

test('Sprache: Zinsen, Zinssatz und Guthaben ab F, Kapital ab G, Zinsfaktor ab M, Dispokredit auf E', () => {
  const woerter = Object.fromEntries(fuenf.unterkapitel.flatMap((x) => (x.wortspeicher ?? []).map((w) => [w.wort, w.ab])));
  for (const w of ['Zinsen', 'Zinssatz', 'Guthaben', 'Rabatt', 'Zinseszinsen']) assert.equal(woerter[w], 'F', w);
  for (const w of ['Kapital', 'Kredit', 'Jahreszinsen', 'Monatszinsen', 'Tageszinsen', 'Anfangskapital', 'Endkapital']) assert.equal(woerter[w], 'G', w);
  for (const w of ['Wachstumsfaktor', 'Zinsformel', 'Bankjahr', 'Zinsfaktor', 'Laufzeit']) assert.equal(woerter[w], 'M', w);
  assert.equal(woerter.Dispokredit, 'E');
  for (const a of kap5.filter((x) => x.niveau === 'F')) assert.doesNotMatch(sichtbar(a), /Kapital|Kredit|Jahreszinsen|Prozentsatz|Grundwert/, `${a.id}: Wort oberhalb von F`);
  for (const a of kap5) assert.doesNotMatch(sichtbar(a), /\bZins\b/, `${a.id}: „Zins“ statt „Zinsen“`);
  for (const x of fuenf.unterkapitel) for (const n of ['F', 'G', 'M']) assert.ok((x.wortspeicher ?? []).some((w) => w.ab === n), `${x.id}: kein Wort auf ${n}`);
});

test('Heftband: je zweites Lernziel eine Heftaufgabe auf M und eine auf E', () => {
  const heft = kap5.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 10);
  for (const a of heft) { assert.match(a.text, /(^|\n)Im Heft: /, a.id); assert.equal(a.format, 'zahl', a.id); }
  for (const id of ['8.5.1-P2', '8.5.2-V2', '8.5.3-Z2', '8.5.4-T2', '8.5.5-J2']) assert.deepEqual(heft.filter((a) => a.lernziel === id).map((a) => a.niveau).sort(), ['E', 'M'], id);
});

test('Fehlvorstellungen: die sechs neuen sind eingetragen und werden benutzt', () => {
  const benutzt = new Set(JSON.stringify(kap5).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['zins-faktor-ohne-eins', 'zins-statt-endkapital', 'zins-zeit-vergessen', 'zins-monate-ohne-zwoelf', 'zins-tage-365', 'zins-zinseszins-linear']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsche Zinsen, falsches Endkapital, falsche Zinstage, fehlender Taschenrechner und F ohne Bild werden gemeldet', () => {
  const zinsen = kap5.find((a) => a.lernziel === '8.5.3-Z1' && a.niveau === 'M' && a.format === 'zahl');
  gemeldet(zinsen.id, (a) => { a.loesung = typeof a.loesung === 'number' ? a.loesung + 1 : `1${a.loesung}`; }, 'falsche Zinsen');
  gemeldet(zinsen.id, (a) => { a.text = a.text.replace(`${TR}\n`, ''); }, 'fehlender Hinweis auf den Taschenrechner');
  const ende = kap5.find((a) => a.lernziel === '8.5.5-J2' && a.niveau === 'M' && a.format === 'zahl' && a.nachweis.some((n) => n?.art === 'zinseszins' && !n.zwischen));
  gemeldet(ende.id, (a) => { const n = a.nachweis.find((x) => x?.art === 'zinseszins'); n.wert = `${n.wert.split(',')[0]}9`; a.loesung = n.wert; }, 'falsches Endkapital');
  const tage = kap5.find((a) => a.nachweis.some((n) => n?.art === 'tage') && a.einheit === 'Tage');
  gemeldet(tage.id, (a) => { a.loesung += 1; a.nachweis[0].tage += 1; }, 'falsche Zinstage');
  const f = kap5.find((a) => a.niveau === 'F' && a.bild && a.format === 'zahl');
  gemeldet(f.id, (a) => { delete a.bild; }, 'F ohne Bild');
  const g = kap5.find((a) => a.niveau === 'G' && a.lernziel === '8.5.3-Z1' && a.format === 'zahl' && !a.bild);
  gemeldet(g.id, (a) => { a.text = a.text.replace(/(\d+) %/, '$1,5 %'); }, 'Prozentsatz mit Komma auf G');
});
