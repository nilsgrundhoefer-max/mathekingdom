// Klasse 8, Kapitel 7 „Daten“ (ADR 0077): 4 Meilensteine und 1 Abstecher mit 9 Lernzielen und 216 Aufgaben.
// Neu sind Modalwert (ab G), Klassen (ab M), Liniendiagramm, irreführende Diagramme, Quartile, Quartilsabstand (ab M) und Boxplots.
// Quartil: Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte. Boxplot zeichnen heißt: fünf Striche an eine Skala setzen.
// Der Prüfer (tools/pruefe-daten.mjs) rechnet jede Kenngröße, jeden Boxplot und jeden abgelesenen Wert nach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { zentralwert, haelften, unteresQuartil, oberesQuartil, quartilsabstand, modalwert, fuenfWerte, pruefeBoxplot, leseBoxplot, boxplotLoesung, pruefeDatensatz } from '../src/schueler/daten.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const sieben = pool.kapitel.find((k) => k.id === '8.7');
const kap7 = pool.aufgaben.filter((a) => a.id.startsWith('8.7.'));
const lernziele = sieben.unterkapitel.flatMap((x) => x.lernziele);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen, a.tabelle, a.daten, a.paare, a.karten]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const hatBild = (a) => Boolean(a.bild || a.daten || a.urliste || a.tabelle || a.format === 'boxplot' || a.format === 'ordnen');
const bilder = kap7.flatMap((a) => (a.bild?.art === 'bildpaar' ? a.bild.bilder.map((x) => x.bild) : [a.bild])).filter(Boolean);

test('Kapitel 7 hat 4 Meilensteine und 1 Abstecher mit 9 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(sieben.titel, 'Daten');
  assert.deepEqual(sieben.unterkapitel.map((x) => x.id), ['8.7.1', '8.7.X1', '8.7.2', '8.7.3', '8.7.4']);
  assert.deepEqual(lernziele.map((l) => l.id), ['8.7.1-D1', '8.7.1-D2', '8.7.X1-S1', '8.7.2-V1', '8.7.2-V2', '8.7.3-Q1', '8.7.3-Q2', '8.7.4-B1', '8.7.4-B2']);
  assert.equal(kap7.length, 216);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
  }
  assert.equal(pool.aufgaben.length, 2160);
});

test('Quartile: Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte, bei gerader Anzahl liegen die Hälften nebeneinander', () => {
  assert.deepEqual(haelften([7, 1, 5, 3, 9, 11, 13]), [[1, 3, 5], [9, 11, 13]]);
  assert.deepEqual(fuenfWerte([7, 1, 5, 3, 9, 11, 13]), [1, 3, 7, 11, 13]);
  assert.deepEqual(haelften([2, 4, 6, 8, 10, 12, 14, 16]), [[2, 4, 6, 8], [10, 12, 14, 16]]);
  assert.deepEqual(fuenfWerte([2, 4, 6, 8, 10, 12, 14, 16]), [2, 5, 9, 13, 16]);
  assert.deepEqual(fuenfWerte([4, 8, 1, 6, 9]), [1, 2.5, 6, 8.5, 9]);
  assert.equal(quartilsabstand([2, 4, 6, 8, 10, 12, 14, 16]), 8);
  assert.equal(unteresQuartil([5, 1, 3, 2, 4, 6]), 2);
  assert.equal(oberesQuartil([5, 1, 3, 2, 4, 6]), 5);
  assert.equal(zentralwert([5, 1, 3, 2, 4, 6]), 3.5);
  assert.equal(modalwert([3, 5, 5, 7, 3, 5]), 5);
  assert.equal(modalwert([3, 3, 5, 5]), null, 'zwei gleich häufige Werte: kein Modalwert');
});

test('Boxplot zeichnen: fünf Striche, Komma oder Punkt, vertauschte Quartile werden erkannt, fehlende Striche zählen nicht', () => {
  const a = { format: 'boxplot', loesung: [2, 4.5, 6, 8, 14], typischeFehler: [{ werte: [2, 8, 6, 4.5, 14], fehlvorstellung: 'quartile-vertauscht' }] };
  assert.deepEqual(pruefeBoxplot(a, '2;4,5;6;8;14'), RICHTIG);
  assert.deepEqual(pruefeBoxplot(a, '2;4.5;6;8;14'), RICHTIG);
  assert.deepEqual(pruefeBoxplot(a, '2;8;6;4,5;14'), { richtig: false, fehlvorstellung: 'quartile-vertauscht' });
  assert.deepEqual(pruefeBoxplot(a, '2;5;6;8;14'), { richtig: false, fehlvorstellung: null });
  assert.equal(pruefeBoxplot(a, '2;-;6;8;14').richtig, false);
  assert.equal(pruefeBoxplot(a, '').richtig, false);
  assert.deepEqual(leseBoxplot('2;-;6'), [2, null, 6, null, null]);
  assert.equal(boxplotLoesung(a), 'Minimum 2, unteres Quartil 4,5, Zentralwert 6, oberes Quartil 8, Maximum 14');
  assert.deepEqual(L.pruefeAntwort(a, '2;4,5;6;8;14'), RICHTIG);
});

test('Datensatz erfinden: Modalwert und Quartile als Bedingung, jede passende Reihe ist richtig', () => {
  const a = { format: 'luecken', luecken: Object.fromEntries('abcdefg'.split('').map((n) => [n, { loesung: 0 }])), datensatz: { anzahl: 7, von: 0, bis: 200, minimum: 11, unteresQuartil: 20, zentralwert: 22, oberesQuartil: 27, maximum: 39 } };
  const gib = (l) => Object.fromEntries('abcdefg'.split('').map((n, i) => [n, String(l[i])]));
  assert.deepEqual(pruefeDatensatz(a, gib([11, 20, 21, 22, 23, 27, 39])), RICHTIG);
  assert.deepEqual(pruefeDatensatz(a, gib([39, 27, 26, 22, 20, 20, 11])), RICHTIG, 'Reihenfolge egal');
  assert.equal(pruefeDatensatz(a, gib([11, 19, 21, 22, 23, 27, 39])).richtig, false);
  const m = { format: 'luecken', luecken: Object.fromEntries('abcde'.split('').map((n) => [n, { loesung: 0 }])), datensatz: { anzahl: 5, von: 0, bis: 50, modalwert: 7, zentralwert: 10 } };
  assert.deepEqual(pruefeDatensatz(m, { a: '7', b: '7', c: '10', d: '12', e: '14' }), RICHTIG);
  assert.equal(pruefeDatensatz(m, { a: '7', b: '8', c: '10', d: '12', e: '14' }).richtig, false);
});

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap7) {
    const e = a.format === 'zahl' ? String(a.loesung).replace('.', ',') : a.format === 'auswahl' ? a.optionen.filter((o) => o.richtig).map((o) => o.text)
      : a.format === 'boxplot' ? a.loesung.join(';') : a.format === 'ordnen' ? a.loesung : a.format === 'zuordnen' ? Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]))
        : Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung).replace('.', ',')]));
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
    if (a.format === 'zahl') for (const f of a.typischeFehler ?? []) { const r = L.pruefeAntwort(a, String(f.wert).replace('.', ',')); assert.equal(r.richtig, false, `${a.id}: ${f.wert}`); assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`); }
    if (a.format === 'boxplot') for (const f of a.typischeFehler ?? []) assert.deepEqual(L.pruefeAntwort(a, f.werte.join(';')), { richtig: false, fehlvorstellung: f.fehlvorstellung }, a.id);
    if (a.format === 'auswahl') assert.ok(a.optionen.length <= { F: 3, G: 3, M: 4, E: 5 }[a.niveau], `${a.id}: zu viele Optionen`);
  }
});

test('Stufen: F immer mit Bild oder Daten und ohne AFB III; Datenmenge wächst mit der Stufe; Kommazahlen erst ab M', () => {
  const MAX = { F: 9, G: 15, M: 20, E: 30 };
  for (const a of kap7) {
    if (a.niveau === 'F') { assert.ok(hatBild(a), `${a.id}: F ohne Bild`); assert.ok(a.afb < 3, `${a.id}: AFB III auf F`); }
    if (a.urliste && !a.nachweis?.some((n) => n.art === 'zaehlen' || n.art === 'haeufigkeit' || n.art === 'klasse')) assert.ok(a.urliste.length <= MAX[a.niveau], `${a.id}: ${a.urliste.length} Werte auf ${a.niveau}`);
    if (a.format === 'boxplot') { assert.equal(a.loesung.length, 5, a.id); assert.ok(a.loesung.every((w, i) => i === 0 || w >= a.loesung[i - 1]), a.id); assert.ok(a.loesung[0] >= a.skala.von && a.loesung[4] <= a.skala.bis, a.id); }
    if (a.format === 'boxplot' && (a.niveau === 'F' || a.niveau === 'G')) assert.ok(a.loesung.every(Number.isInteger), `${a.id}: halber Wert auf ${a.niveau}`);
  }
  // Bilder gibt es auch auf M und E, wo sie zur Aufgabe passen (Nils, 2026-12-02).
  for (const l of ['8.7.X1-S1', '8.7.2-V1', '8.7.2-V2', '8.7.4-B1', '8.7.4-B2']) for (const n of ['M', 'E']) assert.ok(kap7.filter((a) => a.lernziel === l && a.niveau === n && a.bild).length >= 2, `${l}: auf ${n} zu wenige Bilder`);
  assert.ok(kap7.filter((a) => (a.niveau === 'M' || a.niveau === 'E') && a.bild).length >= 45);
});

test('Wörter: Diagramm statt Schaubild, Kenngröße statt Kennwert, kein Median; Modalwert ab G, Quartilsabstand und Klasse ab M, Ausreißer nur E', () => {
  const ab = { Modalwert: 'G', Quartilsabstand: 'M', Ausreißer: 'E', Klassenbreite: 'M', Viertel: 'G' };
  for (const a of kap7) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /Schaubild|Kennwert|Median|Durchschnitt|Tortendiagramm|Whisker|Taschenrechner|Interquartil/, a.id);
    for (const [wort, stufe] of Object.entries(ab)) if (t.includes(wort)) assert.ok('FGME'.indexOf(a.niveau) >= 'FGME'.indexOf(stufe), `${a.id}: ${wort} vor ${stufe}`);
    if (a.niveau === 'F' || a.niveau === 'G') assert.doesNotMatch(t, /\bKlassen?\b/, `${a.id}: „Klasse“ vor M`);
    assert.doesNotMatch(a.text.replace(/„[^“]*“/g, ''), /\?/, `${a.id}: Auftrag als Frage`);
  }
  for (const wort of ['Modalwert', 'Quartilsabstand', 'Ausreißer', 'Rangliste', 'Boxplot', 'Antenne', 'Liniendiagramm', 'unteres Quartil', 'oberes Quartil']) assert.ok(kap7.some((a) => sichtbar(a).includes(wort)), `${wort} kommt nicht vor`);
});

test('Heftaufgaben: 14 mit Heftband, nur auf M und E, eingegeben wird ein Kontrollwert', () => {
  const heft = kap7.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 14);
  const zahl = (l, n) => heft.filter((a) => a.lernziel === l && a.niveau === n).length;
  for (const l of ['8.7.1-D1', '8.7.X1-S1', '8.7.3-Q2']) assert.deepEqual(['F', 'G', 'M', 'E'].map((n) => zahl(l, n)), [0, 0, 1, 1], l);
  for (const l of ['8.7.2-V2', '8.7.4-B2']) assert.deepEqual(['F', 'G', 'M', 'E'].map((n) => zahl(l, n)), [0, 0, 2, 2], l);
  for (const a of heft) { assert.match(a.text, /Im Heft: /, a.id); assert.ok(['zahl', 'luecken', 'auswahl'].includes(a.format), `${a.id}: Heftaufgabe ohne Kontrollwert`); }
  for (const a of kap7) if (/Im Heft/.test(a.text)) assert.ok(a.heftaufgabe, `${a.id}: „Im Heft“ ohne Heftband`);
});

test('Bilder und Eingaben: Liniendiagramm, Boxplot, Rangliste, Symbolbild, Bildpaar; 14-mal Boxplot zeichnen', () => {
  const zahl = (art) => bilder.filter((b) => b.art === art).length;
  assert.ok(zahl('liniendiagramm') >= 20 && zahl('boxplot') >= 25 && zahl('rangliste') >= 15 && zahl('saeulen') >= 15, JSON.stringify(['liniendiagramm', 'boxplot', 'rangliste', 'saeulen'].map(zahl)));
  assert.ok(kap7.some((a) => a.bild?.art === 'symbolbild') && kap7.some((a) => a.bild?.art === 'bildpaar'));
  assert.equal(kap7.filter((a) => a.format === 'boxplot').length, 14);
  assert.ok(kap7.filter((a) => a.format === 'boxplot').every((a) => a.lernziel === '8.7.4-B2'));
  for (const a of kap7) for (const b of a.bild?.art === 'bildpaar' ? a.bild.bilder.map((x) => x.bild) : [a.bild]) if (b?.ab || b?.teilung) assert.equal(a.lernziel, '8.7.2-V2', `${a.id}: täuschende Achse nur bei „Diagramme beurteilen“`);
});

test('Sprache: jede Aufgabe hat einen Operator, die neuen Fehlvorstellungen sind im Katalog und werden benutzt', () => {
  for (const a of kap7) assert.match(a.text, /(^|\n)(Kreuze|Gib|Zähle|Berechne|Ergänze|Fülle|Tippe|Zeichne|Beurteile|Bestimme|Lies|Ordne|Finde|Trage|Schreibe|Im Heft)/, `${a.id}: Operator fehlt`);
  const benutzt = new Set(JSON.stringify(kap7).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['quartile-vertauscht', 'quartil-zentralwert-mitgezaehlt', 'quartil-unsortiert', 'quartilsabstand-spannweite', 'boxplot-laenge-anzahl', 'boxplot-strich-mittelwert', 'modalwert-haeufigkeit', 'klasse-grenze', 'bildsymbol-flaeche', 'prozentpunkte-prozent', 'stichprobe-einseitig']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis && pool.fehlvorstellungen[id]?.kind, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsches Quartil, falscher Boxplot, falsch abgelesener Wert, Median und zu frühes Wort werden gemeldet', () => {
  const q = kap7.find((a) => a.lernziel === '8.7.3-Q2' && a.format === 'zahl' && a.nachweis?.some((n) => n.art === 'kenngroesse'));
  gemeldet(q.id, (a) => { a.loesung += 1; }, 'falsches Quartil');
  const b = kap7.find((a) => a.format === 'boxplot' && a.niveau === 'G' && a.nachweis?.some((n) => n.art === 'fuenf' && !n.gegeben));
  gemeldet(b.id, (a) => { a.loesung[1] += 1; }, 'falscher Boxplot');
  const lesen = kap7.find((a) => a.lernziel === '8.7.4-B1' && a.niveau === 'F' && a.format === 'zahl');
  gemeldet(lesen.id, (a) => { a.loesung += 1; }, 'falsch abgelesener Wert');
  const f = kap7.find((a) => a.niveau === 'F' && a.lernziel === '8.7.3-Q1');
  gemeldet(f.id, (a) => { a.text = a.text.replace('Zentralwert', 'Median') + '\nDer Median ist gesucht.'; }, 'Median');
  gemeldet(f.id, (a) => { a.text += '\nGib den Quartilsabstand an.'; }, 'Quartilsabstand auf F');
  const mitBild = kap7.find((a) => a.niveau === 'F' && a.lernziel === '8.7.4-B1');
  gemeldet(mitBild.id, (a) => { delete a.bild; }, 'F ohne Bild');
});
