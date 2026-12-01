// Klasse 7, Kapitel 7 „Prozente“ (ADR 0065): 6 Meilensteine mit je 2 Lernzielen und die Abstecher „Prozentband“ und „Rabatt, Skonto und Mehrwertsteuer“,
// alles für alle Stufen. Der Grundwert ist Pflicht, das Gerüst (Prozentband, Dreisatztabelle) nimmt von F nach E ab, und der Prüfer rechnet jede Aufgabe nach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(7), sechser = lies(6), fuenf = lies(5);
const index = L.indexiere(pool);
const sieben = pool.kapitel[6];
const kap7 = pool.aufgaben.filter((a) => a.id.startsWith('7.7.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const meldungen = (aendere) => {
  const kopie = structuredClone(pool);
  aendere(kopie.aufgaben);
  return pruefePool(kopie, [sechser, fuenf]).fehler;
};
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen, a.nachfrage, a.loesungsweg]);
const von = (lz) => kap7.filter((a) => a.lernziel === lz);
const alleLuecken = (a) => Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
const istBand = (a) => a.bild?.art === 'prozentband' || a.tabelle?.art === 'prozentband';
const GRUND = ['7.7.3-S1', '7.7.3-S2', '7.7.4-W1', '7.7.4-W2', '7.7.5-R1', '7.7.5-R2'];

test('Kapitel 7 hat 6 Meilensteine mit je 2 Lernzielen und 2 Abstecher, alles für alle Stufen, zusammen 336 Aufgaben', () => {
  assert.equal(sieben.titel, 'Prozente');
  assert.deepEqual(sieben.unterkapitel.map((x) => x.id), ['7.7.1', '7.7.2', '7.7.X1', '7.7.3', '7.7.4', '7.7.5', '7.7.6', '7.7.X2']);
  assert.deepEqual(sieben.unterkapitel.flatMap((x) => x.lernziele.map((l) => l.id.split('-')[1])), ['P1', 'P2', 'V1', 'V2', 'B1', 'S1', 'S2', 'W1', 'W2', 'R1', 'R2', 'D1', 'D2', 'A1']);
  assert.equal(kap7.length, 336);
  for (const x of sieben.unterkapitel) {
    assert.equal(x.lernziele.length, x.extra ? 1 : 2, x.id);
    assert.ok(!x.ab && !x.pflicht, `${x.id}: Das Kapitel ist für alle Stufen da, auch der Grundwert`);
    for (const l of x.lernziele) {
      assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
      assert.match(l.bp ?? '', /^3\.(1\.1 \(11\)|2\.1 \(4\)|2\.5 \(3\))/, l.id);
      assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel`);
    }
  }
  const vor = new Set(sieben.unterkapitel.flatMap((x) => x.lernziele.flatMap((l) => l.voraussetzungen ?? [])));
  for (const anfang of ['6.4.7-', '6.8.5-', '7.6.2-']) assert.ok([...vor].some((v) => v.startsWith(anfang)), `${anfang} ist Voraussetzung`);
});

test('Wörter nach Stufe: auf F „das Ganze“ und „der Teil“, Grundwert, Prozentwert und Prozentsatz ab G, Prozentpunkte nur E, nie „Prozentstreifen“ und keine Zinsen', () => {
  for (const a of kap7) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /Prozentstreifen|Zinsen|Zinssatz|Kapital|Promille|Wachstumsfaktor/, a.id);
    if (a.niveau === 'F') assert.doesNotMatch(t, /Grundwert|Prozentwert|Prozentsatz|Formel|Skonto|Mehrwertsteuer/, a.id);
    if (['F', 'G'].includes(a.niveau)) assert.doesNotMatch(t, /Skonto|Mehrwertsteuer|Zunahme|Abnahme|Mittelpunktswinkel/, a.id);
    if (a.niveau !== 'E') assert.doesNotMatch(t, /Prozentpunkt|Nettopreis|Bruttopreis|netto|brutto/i, a.id);
    assert.doesNotMatch(a.text, /\?/, `${a.id}: Auftrag als Frage`);
  }
  for (const n of ['G', 'M', 'E']) for (const w of ['Grundwert', 'Prozentwert', 'Prozentsatz']) assert.ok(kap7.some((a) => a.niveau === n && sichtbar(a).includes(w)), `${w} auf ${n}`);
  assert.ok(kap7.some((a) => a.niveau === 'F' && /das Ganze|vom Ganzen|Das Ganze/.test(sichtbar(a))), '„das Ganze“ auf F');
  assert.ok(kap7.filter((a) => /Prozentpunkt/.test(sichtbar(a))).length >= 4, 'Prozentpunkte auf E');
  const woerter = Object.fromEntries(sieben.unterkapitel.flatMap((x) => x.wortspeicher ?? []).map((w) => [w.wort, w.ab]));
  assert.equal(woerter['das Ganze'], 'F');
  assert.equal(woerter.Prozentband, 'F');
  for (const w of ['Grundwert', 'Prozentwert', 'Prozentsatz']) assert.equal(woerter[w], 'G', w);
  assert.equal(woerter.Skonto, 'M');
  assert.equal(woerter.Prozentpunkte, 'E');
});

test('Prozentsätze nach Stufe: F nur 10, 25, 50, 75 und 100 %, G dazu 1 bis 5 % und Vielfache von 5, über 100 % erst ab M, Kommazahlen erst ab M', () => {
  const saetze = (a) => [...sichtbar(a).matchAll(/(\d+(?:,\d+)?) %/g)].map((m) => Number(m[1].replace(',', '.')));
  for (const a of kap7) for (const p of [...a.text.matchAll(/(\d+(?:,\d+)?) %/g)].map((m) => Number(m[1].replace(',', '.')))) {
    if (a.niveau === 'F') assert.ok([10, 25, 50, 75, 100].includes(p), `${a.id}: ${p} % auf F`);
    if (a.niveau === 'G') assert.ok(p <= 100 && Number.isInteger(p) && (p <= 5 || p % 5 === 0), `${a.id}: ${p} % auf G`);
  }
  for (const n of ['M', 'E']) assert.ok(kap7.some((a) => a.niveau === n && saetze(a).some((p) => p > 100)), `über 100 % auf ${n}`);
  assert.ok(kap7.some((a) => a.niveau === 'M' && saetze(a).some((p) => ![10, 25, 50, 75, 100].includes(p) && p % 5 !== 0)), 'beliebige Prozentsätze auf M');
});

test('Gerüst in den Grundaufgaben: F mit Prozentband oder Dreisatztabelle in jeder Aufgabe, G in etwa der Hälfte, ab M frei', () => {
  for (const lz of GRUND) {
    const je = (n, f) => von(lz).filter((a) => a.niveau === n && f(a)).length;
    const geruest = (a) => istBand(a) || a.tabelle?.art === 'dreisatz';
    assert.equal(je('F', geruest), 6, `${lz}: Gerüst auf F`);
    assert.ok(je('F', istBand) >= 4, `${lz}: Prozentband auf F`);
    assert.ok(je('G', geruest) >= 3 && je('G', geruest) <= 4, `${lz}: Gerüst auf G in etwa der Hälfte`);
    assert.equal(je('M', geruest) + je('E', geruest), 0, `${lz}: ab M ohne Gerüst`);
  }
  assert.ok(kap7.some((a) => a.niveau === 'M' && /Formel/.test(sichtbar(a))), 'Formel ab M');
});

test('Prozentband: oben Prozent, unten die Größe, 0 % und 100 % stehen da, über 100 % erst ab M; jede Lücke wird nachgerechnet', () => {
  const baender = kap7.filter(istBand);
  assert.ok(baender.length >= 70, `nur ${baender.length} Prozentbänder`);
  for (const a of baender) {
    const b = a.bild?.art === 'prozentband' ? a.bild : a.tabelle;
    assert.ok(b.name.length > 2, a.id);
    const stellen = b.marken.map((m) => m.p);
    assert.deepEqual(stellen, [...stellen].sort((x, y) => x - y), `${a.id}: Marken von links nach rechts`);
    assert.ok(stellen.includes(0) && stellen.includes(100), `${a.id}: 0 % und 100 %`);
    assert.ok(Math.max(...stellen) <= (b.bis ?? 100), a.id);
    if ((b.bis ?? 100) > 100) assert.ok(['M', 'E'].includes(a.niveau), `${a.id}: über 100 % erst ab M`);
    if (a.tabelle) {
      const felder = b.marken.flatMap((m) => [m.o, m.u]).filter((c) => c && typeof c === 'object');
      assert.deepEqual(felder.map((f) => f.luecke).sort(), Object.keys(a.luecken).sort(), a.id);
      assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
    }
  }
  // Der Abstecher rechnet nur mit Längen (Jahresplan: „Anteile an Längenmaßen“).
  for (const a of von('7.7.X1-B1').filter(istBand)) assert.match((a.bild ?? a.tabelle).name, /Seil|Strecke|Band|Zaun|[Mm]auer|Länge|Weg/, a.id);
  const erste = baender.find((a) => a.tabelle && a.niveau === 'F');
  gemeldet(erste.id, (a) => { const n = Object.keys(a.luecken)[0]; a.luecken[n].loesung = Number(String(a.luecken[n].loesung).replace(',', '.')) + 1; }, 'falscher Wert am Prozentband');
});

test('Dreisatztabelle: F mit vorgegebenen Rechenpfeilen, G trägt Rechenpfeile selbst ein; beim Prozentsatz stehen die Prozente rechts', () => {
  const ds = kap7.filter((a) => a.tabelle?.art === 'dreisatz');
  assert.ok(ds.length >= 20, `nur ${ds.length} Dreisatztabellen`);
  for (const a of ds) {
    const t = a.tabelle, felder = (t.pfeile ?? []).flatMap((p) => [p.links, p.rechts]).filter((p) => typeof p === 'object');
    assert.equal(t.kopf.length, 2, a.id);
    assert.ok(t.kopf.includes('Prozent'), `${a.id}: Spalte Prozent`);
    assert.ok(['F', 'G'].includes(a.niveau), `${a.id}: Dreisatztabelle nur auf F und G`);
    if (a.niveau === 'F') { assert.equal(felder.length, 0, `${a.id}: Rechenpfeile auf F sind vorgegeben`); assert.equal(t.pfeile.length, t.zeilen.length - 1, a.id); }
    for (const f of felder) assert.ok(a.luecken[f.luecke], `${a.id}: Lücke ${f.luecke}`);
    assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
  }
  assert.ok(ds.some((a) => a.niveau === 'G' && a.tabelle.pfeile?.some((p) => typeof p.links === 'object')), 'Auf G werden Rechenpfeile eingetragen');
  for (const a of ds.filter((x) => x.lernziel.startsWith('7.7.3-'))) assert.equal(a.tabelle.kopf[1], 'Prozent', `${a.id}: Prozentsatz gesucht, Prozent rechts`);
  gemeldet(ds.find((a) => a.niveau === 'F').id, (a) => { const n = Object.keys(a.luecken).at(-1); a.luecken[n].loesung = Number(String(a.luecken[n].loesung).replace(',', '.')) + 1; }, 'falscher Dreisatz');
});

test('Über 100 %, Veränderung, mehrstufig und Werbung: Veränderung ab M, zwei Änderungen nacheinander und Prozentpunkte nur E', () => {
  for (const a of kap7.filter((x) => ['F', 'G'].includes(x.niveau))) assert.doesNotMatch(sichtbar(a), /steigt um \d+ %|sinkt um \d+ %|erhöht|vermehrt/, a.id);
  assert.ok(kap7.filter((a) => a.niveau === 'M' && /steigt|sinkt|erhöht|teurer|Zunahme|Abnahme/.test(sichtbar(a))).length >= 4, 'Veränderung auf M');
  const zwei = kap7.filter((a) => /noch einmal|danach|\d+ % der \p{L}+[^.]*\. \d+ % der/u.test(a.text) && /alter-grundwert/.test(JSON.stringify(a)));
  assert.ok(zwei.length >= 6, `nur ${zwei.length} Aufgaben mit zwei Änderungen`);
  for (const a of zwei) assert.equal(a.niveau, 'E', a.id);
  assert.ok(kap7.some((a) => a.niveau === 'E' && /Werbung|wirbt|Anzeige|Plakat/.test(sichtbar(a))), 'Werbeaussage auf E');
});

test('Runden: Gerundete Ergebnisse gibt es nur auf E, der Auftrag nennt die Stelle', () => {
  const rund = kap7.filter((a) => a.nachweis?.some((n) => n?.art === 'runden'));
  assert.ok(rund.length >= 10, `nur ${rund.length} gerundete Ergebnisse`);
  for (const a of rund) { assert.equal(a.niveau, 'E', a.id); if (a.format === 'zahl') assert.match(a.text, /Runde/, a.id); }
  for (const a of kap7.filter((x) => x.niveau !== 'E')) assert.doesNotMatch(a.text, /Runde |gerundet/, a.id);
});

test('Diagramme: Streifen-, Balken- und Kreisdiagramm aus Klasse 6, Winkel als Prozentsatz mal 3,6°, Zeichnen im Heft', () => {
  const d = [...von('7.7.6-D1'), ...von('7.7.6-D2')];
  for (const art of ['streifendiagramm', 'saeulen', 'kreisdiagramm']) assert.ok(d.filter((a) => a.bild?.art === art).length >= 5, art);
  for (const a of d.filter((x) => x.bild?.art === 'saeulen')) { assert.ok(a.bild.liegend, `${a.id}: Balken liegen`); for (const s of a.bild.saeulen) assert.ok(s.name.length <= 12, `${a.id}: „${s.name}“ ist zu lang für den Balken`); }
  const faerben = d.filter((a) => a.format === 'streifenfaerben');
  assert.equal(faerben.length, 3);
  for (const a of faerben) assert.equal(a.farben.reduce((s, f) => s + f.loesung, 0), a.streifen.kaestchen, a.id);
  assert.ok(von('7.7.6-D2').some((a) => /3,6/.test(sichtbar(a))), '1 % entspricht 3,6°');
  for (const a of d.filter((x) => /Zeichne/.test(x.text))) assert.ok(a.heftaufgabe, `${a.id}: Gezeichnet wird im Heft`);
  for (const a of von('7.7.6-D2').filter((x) => x.heftaufgabe)) assert.ok(['M', 'E'].includes(a.niveau), `${a.id}: Kreisdiagramm zeichnen ab M`);
});

test('Abstecher Rabatt: F und G nur Rabatt, M Skonto und Mehrwertsteuer mit 19 % und 7 %, E vom Bruttopreis zurück zum Nettopreis', () => {
  const a1 = von('7.7.X2-A1');
  for (const a of a1.filter((x) => ['F', 'G'].includes(x.niveau))) assert.match(sichtbar(a), /Rabatt|reduziert|Preisnachlass|billiger|günstiger/, a.id);
  const m = a1.filter((a) => a.niveau === 'M');
  assert.ok(m.some((a) => /Skonto/.test(sichtbar(a))) && m.some((a) => /Mehrwertsteuer/.test(sichtbar(a))));
  for (const a of a1.filter((x) => /Mehrwertsteuer/.test(x.text))) assert.match(a.text, /\b(19|7) %/, a.id);
  assert.ok(a1.some((a) => a.niveau === 'E' && /Nettopreis/.test(sichtbar(a)) && /Bruttopreis|mit Mehrwertsteuer/.test(sichtbar(a))), 'brutto zu netto auf E');
});

test('Heftaufgaben: S2 je 1 auf M und E, W2, R2 und D1 je 1 auf G, M und E, D2 je 2 auf M und E, A1 1 auf M, zusammen 16 mit Kontrollwert', () => {
  const heft = kap7.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 16);
  const je = (lz) => L.NIVEAUS.map((n) => heft.filter((a) => a.lernziel === lz && a.niveau === n).length);
  assert.deepEqual(je('7.7.3-S2'), [0, 0, 1, 1]);
  assert.deepEqual(je('7.7.4-W2'), [0, 1, 1, 1]);
  assert.deepEqual(je('7.7.5-R2'), [0, 1, 1, 1]);
  assert.deepEqual(je('7.7.6-D1'), [0, 1, 1, 1]);
  assert.deepEqual(je('7.7.6-D2'), [0, 0, 2, 2]);
  assert.deepEqual(je('7.7.X2-A1'), [0, 0, 1, 0]);
  for (const a of heft) {
    assert.match(a.text, /Im Heft: |in dein Heft/, a.id);
    assert.ok(['zahl', 'auswahl', 'luecken', 'tabelle'].includes(a.format), `${a.id}: kein Kontrollwert`);
  }
});

test('Kein neues Antwortformat: Das Kapitel kommt mit den vorhandenen Formaten aus', () => {
  assert.deepEqual([...new Set(kap7.map((a) => a.format))].sort(), ['auswahl', 'bruch', 'luecken', 'ordnen', 'streifenfaerben', 'tabelle', 'zahl', 'zuordnen']);
  assert.deepEqual([...new Set(kap7.map((a) => a.tabelle?.art).filter(Boolean))].sort(), ['dreisatz', 'prozentband']);
});

test('Die richtige Lösung jeder Aufgabe gilt als richtig, jeder typische Fehler als falsch; der Prüfer merkt falsche Ergebnisse', () => {
  for (const a of kap7) {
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
  const falsch = (a) => { a.loesung = typeof a.loesung === 'number' ? a.loesung + 1 : '999,5'; };
  for (const lz of ['7.7.3-S1', '7.7.4-W1', '7.7.5-R1']) gemeldet(von(lz).find((a) => a.format === 'zahl' && a.niveau === 'M' && a.nachweis.every((n) => typeof n === 'string')).id, falsch, 'falsches Ergebnis');
  // Vergleich „Wo ist der Anteil größer“: Die angekreuzte Antwort muss zum größten Wert gehören.
  const max = kap7.find((a) => a.format === 'auswahl' && a.nachweis.some((n) => n?.art === 'max'));
  gemeldet(max.id, (a) => { const r = a.optionen.findIndex((o) => o.richtig); a.optionen[r].richtig = false; a.optionen[(r + 1) % a.optionen.length].richtig = true; }, 'falsche Antwort beim Vergleich');
});

test('Neue Zusammenhänge: Keine Sachaufgabe mit Zahlen steht schon in Klasse 6 (Prozentschreibweise, Diagramme)', () => {
  const alt = new Set(sechser.aufgaben.filter((a) => /^6\.(4\.7|8\.[456])/.test(a.id)).map((a) => a.text));
  const sach = kap7.filter((a) => /\d/.test(a.text) && a.text.length > 40);
  assert.ok(sach.length >= 220, `nur ${sach.length} Aufgaben mit Zahlen im Text`);
  assert.deepEqual(sach.filter((a) => alt.has(a.text)).map((a) => a.id), []);
});

test('Die Fehlvorstellungen des Kapitels haben eine Beschreibung und kommen in Aufgaben vor', async () => {
  const { fehlvorstellungen } = await import('../tools/werkzeug.mjs');
  const text = JSON.stringify(kap7);
  for (const k of ['grundwert-prozentwert-vertauscht', 'prozentsatz-als-prozentwert', 'prozentpunkte-prozent', 'alter-grundwert', 'prozent-dezimal-stelle',
    'relativ-absolut-verwechselt', 'prozent-als-zaehler', 'prozent-als-grad', 'streifen-laenge-als-anteil', 'dreisatz-zwischenwert']) {
    assert.ok(fehlvorstellungen[k], k);
    assert.ok(text.includes(`"${k}"`), `${k} kommt in keiner Aufgabe vor`);
  }
});
