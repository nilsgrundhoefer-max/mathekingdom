// Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066): 3 Meilensteine mit je 2 Lernzielen für alle Stufen und der Abstecher „Zwei Würfel“ nur für E.
// Wahrscheinlichkeiten stehen auf F und G als Bruch, das Gegenereignis kommt ab M, Mengenklammern nur auf E, und der Prüfer zählt jede Aufgabe nach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(7), sechser = lies(6), fuenf = lies(5);
const index = L.indexiere(pool);
const acht = pool.kapitel[7];
const kap8 = pool.aufgaben.filter((a) => a.id.startsWith('7.8.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const meldungen = (aendere) => {
  const kopie = structuredClone(pool);
  aendere(kopie.aufgaben);
  return pruefePool(kopie, [sechser, fuenf]).fehler;
};
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const sichtbar = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.karten ?? []), ...Object.values(a.hilfen ?? {})].join('\n');
const von = (lz) => kap8.filter((a) => a.lernziel === lz);
const alleLuecken = (a) => Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
const bilder = (a) => [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].filter(Boolean);

test('Kapitel 8 hat 3 Meilensteine mit je 2 Lernzielen für alle Stufen und den Abstecher „Zwei Würfel“ nur für E, zusammen 168 Aufgaben', () => {
  assert.equal(acht.titel, 'Wahrscheinlichkeit');
  assert.deepEqual(acht.unterkapitel.map((x) => x.id), ['7.8.1', '7.8.2', '7.8.3', '7.8.X1']);
  assert.deepEqual(acht.unterkapitel.flatMap((x) => x.lernziele.map((l) => l.id.split('-')[1])), ['Z1', 'Z2', 'L1', 'L2', 'N1', 'N2', 'K1']);
  assert.equal(kap8.length, 168);
  for (const x of acht.unterkapitel) for (const l of x.lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), x.extra ? [0, 0, 0, 24] : [6, 6, 6, 6], l.id);
    assert.match(l.bp ?? '', /^3\.2\.5 \(/, l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel`);
  }
  assert.equal(acht.unterkapitel[3].ab, 'E');
  const vor = new Set(acht.unterkapitel.flatMap((x) => x.lernziele.flatMap((l) => l.voraussetzungen ?? [])));
  for (const anfang of ['6.1.', '6.8.4-', '7.7.1-']) assert.ok([...vor].some((v) => v.startsWith(anfang)), `${anfang} ist Voraussetzung`);
});

test('Wörter nach Stufe: „Ergebnis“ ab F, „Ereignis“ und „Laplace“ ab G, „Gegenereignis“ und P(…) ab M, Mengenklammern und „Augensumme“ nur E', () => {
  for (const a of kap8) {
    const t = sichtbar(a).replace(/\{\{\w+\}\}/g, '');
    assert.doesNotMatch(t, /Baumdiagramm|Pfadregel|Erwartungswert|Ergebnismenge|Urne\b/, a.id);
    if (a.niveau === 'F') assert.doesNotMatch(t, /Ereignis|Laplace|relative Häufigkeit|Primzahl/, a.id);
    if (['F', 'G'].includes(a.niveau)) assert.doesNotMatch(t, /Gegenereignis|P\(/, a.id);
    if (a.niveau !== 'E') assert.doesNotMatch(t, /[{}]|Augensumme|Pasch|Zahlenpaar/, a.id);
    assert.doesNotMatch(a.text, /\?/, `${a.id}: Auftrag als Frage`);
  }
  assert.ok(kap8.some((a) => a.niveau === 'F' && /Ergebnis/.test(a.text)), '„Ergebnis“ auf F');
  for (const n of ['G', 'M', 'E']) assert.ok(kap8.some((a) => a.niveau === n && /Ereignis/.test(a.text)), `„Ereignis“ auf ${n}`);
  for (const n of ['M', 'E']) for (const w of [/Gegenereignis/, /P\(/]) assert.ok(kap8.some((a) => a.niveau === n && w.test(a.text)), `${w} auf ${n}`);
  assert.ok(kap8.filter((a) => a.niveau === 'E' && /\{\(?\d/.test(sichtbar(a))).length >= 6, 'Mengenschreibweise auf E');
  const woerter = Object.fromEntries(acht.unterkapitel.flatMap((x) => (x.wortspeicher ?? []).map((w) => [`${x.id} ${w.wort}`, w.ab])));
  assert.equal(woerter['7.8.1 Ergebnis'], 'F');
  assert.equal(woerter['7.8.1 Zufallsexperiment'], 'F');
  assert.equal(woerter['7.8.3 Ereignis'], 'G');
  assert.equal(woerter['7.8.2 Laplace-Experiment'], 'G');
  assert.equal(woerter['7.8.3 Gegenereignis'], 'M');
  assert.equal(woerter['7.8.3 Menge'], 'E');
});

test('Schreibweise: auf F und G steht die Wahrscheinlichkeit als Bruch, Dezimalzahl und Prozent kommen ab M, gerundet wird nur auf E', () => {
  for (const a of kap8.filter((x) => /^7\.8\.[23]-/.test(x.lernziel) && ['F', 'G'].includes(x.niveau))) {
    assert.doesNotMatch(sichtbar(a), /\d %|\d,\d/, `${a.id}: Prozent oder Dezimalzahl auf ${a.niveau}`);
    assert.notEqual(a.einheit, '%', a.id);
  }
  for (const a of kap8.filter((x) => x.format === 'bruch')) {
    assert.equal(a.gekuerzt, true, a.id);
    assert.deepEqual(L.pruefeAntwort(a, a.loesung), RICHTIG, a.id);
  }
  for (const n of ['M', 'E']) {
    assert.ok(kap8.some((a) => a.niveau === n && a.einheit === '%' && /Wahrscheinlichkeit|P\(/.test(a.text)), `Prozent auf ${n}`);
    assert.ok(kap8.some((a) => a.niveau === n && /als Dezimalzahl/.test(a.text)), `Dezimalzahl auf ${n}`);
  }
  for (const a of kap8.filter((x) => /Runde|gerundet/.test(x.text))) assert.equal(a.niveau, 'E', a.id);
  // Gerundete Prozentangaben: Auch der Wert mit einer Stelle nach dem Komma zählt (1⁄3 als 33 % und 33,3 %).
  const rund = kap8.filter((a) => a.auch);
  assert.ok(rund.length >= 4);
  for (const a of rund) {
    assert.equal(a.niveau, 'E', a.id);
    assert.match(a.text, /Runde auf ganze Prozent/, a.id);
    for (const w of [a.loesung, ...a.auch]) assert.deepEqual(L.pruefeAntwort(a, String(w)), RICHTIG, `${a.id}: ${w}`);
  }
});

test('Bilder: Jede Kugel und jedes Feld trägt eine Farbe mit Buchstaben oder eine Zahl; verschieden große Felder berechnet erst M', () => {
  const arten = new Set(kap8.flatMap((a) => bilder(a).map((b) => b.art)));
  assert.deepEqual([...arten].sort(), ['gluecksrad', 'muenzen', 'urne', 'wuerfel']);
  const FARBEN = ['rot', 'blau', 'grün', 'weiß', 'lila', 'orange'];
  const name = (x) => FARBEN.includes(x) || /^\d{1,2}$/.test(x);
  for (const a of kap8) for (const b of bilder(a)) {
    for (const x of [...(b.kugeln ?? []), ...(b.flaechen ?? []), ...(b.felder ?? []).map((f) => f.name)]) assert.ok(name(x), `${a.id}: ${x}`);
    if (b.art === 'urne') assert.ok(b.kugeln.length <= 24, a.id);
    if (b.art === 'gluecksrad') {
      assert.ok(b.felder.length <= 12, a.id);
      const winkel = b.felder.filter((f) => f.winkel != null);
      if (winkel.length) {
        assert.equal(winkel.reduce((s, f) => s + f.winkel, 0), 360, a.id);
        if (['F', 'G'].includes(a.niveau)) assert.equal(a.format, 'auswahl', `${a.id}: Mit verschieden großen Feldern rechnet erst M`);
      }
    }
  }
  for (const a of kap8.filter((x) => x.niveau === 'F')) assert.ok(a.bild || a.daten || a.tabelle || a.optionen?.some((o) => o.bild), `${a.id}: F ohne Bild`);
  assert.ok(kap8.some((a) => a.bild?.art === 'gluecksrad' && a.bild.felder.some((f) => f.winkel != null) && ['M', 'E'].includes(a.niveau) && a.format !== 'auswahl'), 'Winkel am Glücksrad ab M');
});

test('Versuchsreihen sind vorgegeben: Die Tabelle steht unter dem Text, es gibt keinen Simulator und kein neues Antwortformat', () => {
  assert.deepEqual([...new Set(kap8.map((a) => a.format))].sort(), ['auswahl', 'bruch', 'luecken', 'ordnen', 'tabelle', 'zahl', 'zuordnen']);
  assert.ok(kap8.every((a) => !a.tabelle?.art), 'nur die allgemeine Tabelle');
  const z2 = von('7.8.1-Z2');
  assert.ok(z2.filter((a) => a.daten).length >= 12);
  for (const a of z2.filter((x) => x.daten)) assert.ok(a.daten.zeilen.every((z) => z.length === a.daten.kopf.length), a.id);
});

test('Zählen durch Auflisten: G bis 12, M bis 24 Möglichkeiten; zwei Würfel mit 36 Ergebnissen nur im Abstecher auf E', () => {
  for (const a of von('7.8.1-Z1').filter((x) => x.format === 'zahl' && /Outfits|Becher|Ausrüstungen|Menüs/.test(x.text))) {
    if (a.niveau === 'G') assert.ok(a.loesung <= 12, a.id);
    if (a.niveau === 'M') assert.ok(a.loesung <= 24, a.id);
  }
  const x1 = von('7.8.X1-K1');
  assert.ok(x1.every((a) => a.niveau === 'E'));
  assert.ok(x1.filter((a) => /Zwei Würfel/.test(a.text)).length >= 16);
  assert.equal(x1.filter((a) => a.format === 'tabelle').length, 2);
  for (const a of x1.filter((x) => x.format === 'tabelle')) {
    assert.equal(a.tabelle.kopf.length, 7, a.id);
    assert.equal(a.tabelle.zeilen.length, 6, a.id);
    assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
  }
  assert.ok(kap8.filter((a) => a.lernziel !== '7.8.X1-K1' && /Zwei Würfel/.test(a.text)).every((a) => a.niveau === 'E'), 'zwei Würfel nur auf E');
});

test('Heftaufgaben: 10 mit Kontrollwert, nur auf M und E', () => {
  const heft = kap8.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 10);
  for (const a of heft) {
    assert.ok(['M', 'E'].includes(a.niveau), a.id);
    assert.match(a.text, /Im Heft: /, a.id);
    assert.ok(['zahl', 'auswahl', 'bruch', 'tabelle'].includes(a.format), `${a.id}: kein Kontrollwert`);
  }
  assert.equal(heft.filter((a) => a.lernziel === '7.8.X1-K1').length, 3);
});

test('Die richtige Lösung jeder Aufgabe gilt als richtig, jeder typische Fehler als falsch; der Prüfer merkt falsche Ergebnisse', () => {
  for (const a of kap8) {
    assert.ok(a.nachweis?.length, `${a.id}: Nachweis fehlt`);
    if (a.format === 'zahl' || a.format === 'bruch') {
      assert.deepEqual(L.pruefeAntwort(a, String(a.loesung)), RICHTIG, a.id);
      for (const f of a.typischeFehler ?? []) assert.equal(L.pruefeAntwort(a, String(f.wert)).fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    } else if (a.format === 'auswahl') {
      assert.ok(a.optionen.some((o) => o.richtig), a.id);
      assert.equal(new Set(a.optionen.map((o) => o.text)).size, a.optionen.length, a.id);
    } else if (a.format === 'luecken' || a.format === 'tabelle') {
      assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
    }
  }
  // Falsche Wahrscheinlichkeit: Der Prüfer zählt am Bild oder im Text nach.
  const lap = (form) => kap8.find((a) => a.format === form && a.nachweis.some((n) => n?.art === 'laplace' && !n.hilf));
  gemeldet(lap('bruch').id, (a) => { a.loesung = a.loesung === '1⁄7' ? '1⁄9' : '1⁄7'; }, 'falscher Bruch');
  gemeldet(lap('zahl').id, (a) => { a.loesung = typeof a.loesung === 'number' ? a.loesung + 1 : '0,999'; }, 'falsche Zahl');
  // Das Bild passt nicht mehr zur Aufgabe: eine Kugel zu viel.
  const urne = kap8.find((a) => a.bild?.art === 'urne' && a.nachweis.some((n) => n?.art === 'laplace'));
  gemeldet(urne.id, (a) => { a.bild.kugeln.push(a.bild.kugeln[0]); }, 'Kugel zu viel im Bild');
  // Faires Spiel: Die Antwort muss zum Nachzählen passen.
  const fair = kap8.find((a) => a.format === 'auswahl' && a.nachweis.some((n) => n?.art === 'fair' && !n.hilf && !n.als));
  gemeldet(fair.id, (a) => { const r = a.optionen.findIndex((o) => o.richtig); a.optionen[r].richtig = false; a.optionen[(r + 1) % a.optionen.length].richtig = true; }, 'falsches Urteil zum Spiel');
  // Menge bei zwei Würfeln: Ein fehlendes Zahlenpaar fällt auf.
  const menge = kap8.find((a) => a.nachweis.some((n) => n?.art === 'zweifach' && n.als === 'menge'));
  gemeldet(menge.id, (a) => { const o = a.optionen.find((x) => x.richtig); o.text = o.text.replace(/; \(\d\|\d\)\}$/, '}'); }, 'Zahlenpaar fehlt');
  // Stufenregeln: Gegenereignis auf G und Prozent auf F fallen auf.
  gemeldet(von('7.8.3-N1').find((a) => a.niveau === 'G').id, (a) => { a.text += '\nDenke an das Gegenereignis.'; }, 'Gegenereignis auf G');
  gemeldet(von('7.8.2-L1').find((a) => a.niveau === 'F').id, (a) => { a.text += '\nDas sind 50 %.'; }, 'Prozent auf F');
});

test('Die Fehlvorstellungen des Kapitels haben eine Beschreibung und kommen in Aufgaben vor', async () => {
  const { fehlvorstellungen } = await import('../tools/werkzeug.mjs');
  const text = JSON.stringify(kap8);
  for (const k of ['spielerfehlschluss', 'reihenfolge-ein-ergebnis', 'haeufigkeit-gleich-wahrscheinlichkeit', 'guenstig-durch-unguenstig', 'farben-statt-kugeln', 'felder-statt-groesse']) {
    assert.ok(fehlvorstellungen[k], k);
    assert.ok(text.includes(`"${k}"`), `${k} kommt in keiner Aufgabe vor`);
  }
});
