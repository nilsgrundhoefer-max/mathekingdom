// Klasse 8, Kapitel 6 „Prismen“ (ADR 0076): 5 Meilensteine und 2 Abstecher mit 12 Lernzielen und 288 Aufgaben.
// F rechnet immer mit Bild, mit ganzen Zahlen und ohne Formel. G rechnet mit O = 2 · G + M und V = G · h_K. M hat Trapez, Parallelogramm,
// zusammengesetzte Grundflächen, Kommazahlen und Einheiten. E rechnet rückwärts, sucht Fehler und begründet.
// Nur gerade Prismen, schräge Seiten sind gegeben, alles geht auf, kein Taschenrechner. 16 Heftaufgaben mit Kontrollwert.
// Der Prüfer (tools/pruefe-prismen8.mjs) rechnet jedes Prisma selbst nach, faltet jedes Netz und bestimmt im Schrägbild die verdeckten Kanten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeGroesse, schreibe } from '../src/schueler/groessen.js';
import { pruefeGitter, alsEingabe } from '../src/schueler/geo.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';
import { faltetZu } from '../tools/pruefe-prismen8.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const sechs = pool.kapitel.find((k) => k.id === '8.6');
const kap6 = pool.aufgaben.filter((a) => a.id.startsWith('8.6.'));
const lernziele = sechs.unterkapitel.flatMap((x) => x.lernziele);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen, a.tabelle]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const hatBild = (a) => Boolean(a.bild || a.gitter || a.optionen?.some((o) => o.bild));
const istPrisma = (b) => b?.art === 'koerper' && b.form === 'prisma' && Array.isArray(b.grund);

test('Kapitel 6 hat 5 Meilensteine und 2 Abstecher mit 12 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(sechs.titel, 'Prismen');
  assert.deepEqual(sechs.unterkapitel.map((x) => x.id), ['8.6.1', '8.6.2', '8.6.3', '8.6.X1', '8.6.4', '8.6.5', '8.6.X2']);
  assert.equal(kap6.length, 288);
  assert.equal(lernziele.length, 12);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
  }
});

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl oder Größe als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap6) {
    if (a.format === 'groesse') {
      assert.deepEqual(pruefeGroesse(a, schreibe(a.loesung, a.einheit, true)), RICHTIG, a.id);
      for (const f of a.typischeFehler ?? []) { const r = pruefeGroesse(a, schreibe(f.wert, a.einheit, true)); assert.equal(r.richtig, false, `${a.id}: ${f.wert}`); if (!a.verlangt) assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`); }
    } else if (a.format === 'gitter') {
      assert.deepEqual(pruefeGitter(a, alsEingabe(a.eingabe === 'linie' ? a.beispiel : a.loesung)), RICHTIG, a.id);
      assert.equal(pruefeGitter(a, '').richtig, false, a.id);
      for (const f of a.typischeFehler ?? []) if (f.punkte) assert.equal(pruefeGitter(a, alsEingabe(f.punkte)).richtig, false, a.id);
    } else {
      const e = a.format === 'zahl' ? String(a.loesung) : a.format === 'auswahl' ? a.optionen.filter((o) => o.richtig).map((o) => o.text) : Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
      assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
      if (a.format === 'zahl') for (const f of a.typischeFehler ?? []) { const r = L.pruefeAntwort(a, String(f.wert)); assert.equal(r.richtig, false, `${a.id}: ${f.wert}`); assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`); }
    }
  }
});

test('Stufen: F immer mit Bild, ohne Komma, ohne Formel mit Buchstaben und mit fester Einheit; G ohne Komma; Umrechnen erst ab M', () => {
  for (const a of kap6) {
    if (a.niveau === 'F') { assert.ok(hatBild(a), `${a.id}: F ohne Bild`); assert.doesNotMatch(sichtbar(a), /[OMV] = [A-Za-z2]/, `${a.id}: Formel auf F`); assert.ok(!a.einheiten, `${a.id}: Einheit wählen auf F`); assert.ok(a.afb < 3, `${a.id}: AFB III auf F`); }
    if (a.niveau === 'F' || a.niveau === 'G') assert.doesNotMatch(sichtbar(a), /\d,\d/, `${a.id}: Kommazahl auf ${a.niveau}`);
    if (a.verlangt) assert.ok(a.niveau !== 'F', `${a.id}: verlangte Einheit auf F`);
    if (/\d[ \u00a0]m?l(?![a-zäöü])|Liter/.test(a.text)) assert.ok(a.niveau !== 'F', `${a.id}: Liter auf F`);
  }
  for (const l of lernziele) assert.ok(kap6.filter((a) => a.lernziel === l.id && a.niveau === 'G' && hatBild(a)).length >= 3, `${l.id}: auf G zu wenige Bilder`);
  assert.ok(kap6.some((a) => sichtbar(a).includes('O = 2 · G + M')) && kap6.some((a) => sichtbar(a).includes('M = u · h_K')) && kap6.some((a) => sichtbar(a).includes('V = G · h_K')));
});

test('Absprachen: kein Taschenrechner, kein Runden, kein Pythagoras, höchstens zwei Stellen nach dem Komma, „Körperhöhe“ statt „Höhe des Prismas“', () => {
  for (const a of kap6) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /Taschenrechner|Runde|gerundet|Pythagoras|Wurzel|Rauminhalt/, a.id);
    assert.doesNotMatch(t, /,\d{3}/, `${a.id}: drei Nachkommastellen`);
    assert.doesNotMatch(t, /Höhe des Prismas|Prismenhöhe/, a.id);
    if (/schief/.test(t)) assert.ok(a.lernziel.startsWith('8.6.1') && a.niveau === 'E', `${a.id}: schiefes Prisma`);
  }
});

test('Heftaufgaben: 16 mit Heftband, frei gezeichnet wird im Heft, eingegeben wird ein Kontrollwert', () => {
  const heft = kap6.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 16);
  const zahl = (l, n) => heft.filter((a) => a.lernziel === l && a.niveau === n).length;
  for (const l of ['8.6.2-N2', '8.6.4-S2']) assert.deepEqual(['F', 'G', 'M', 'E'].map((n) => zahl(l, n)), [0, 2, 2, 2], l);
  for (const l of ['8.6.3-O2', '8.6.5-V2']) assert.deepEqual(['F', 'G', 'M', 'E'].map((n) => zahl(l, n)), [0, 0, 1, 1], l);
  for (const a of heft) assert.ok(['zahl', 'groesse'].includes(a.format), `${a.id}: Heftaufgabe ohne Kontrollwert`);
  for (const a of kap6) if (/Zeichne/.test(a.text) && !a.heftaufgabe) assert.equal(a.format, 'gitter', `${a.id}: Zeichnen ohne Heft nur im Gitter`);
});

test('Bilder: Prismen mit beliebiger Grundfläche, Netze, Gitter; in der App wird ergänzt (Netzfläche, Kante, Ecken)', () => {
  const prismen = kap6.flatMap((a) => [a.bild, ...(a.optionen ?? []).map((o) => o.bild)]).filter(istPrisma);
  assert.ok(prismen.length >= 130, `nur ${prismen.length} Prismenbilder`);
  for (const n of [3, 4, 5, 6, 8]) assert.ok(prismen.some((b) => b.grund.length === n), `kein Prisma mit ${n} Ecken`);
  assert.ok(prismen.some((b) => b.liegend === false) && prismen.some((b) => b.karo) && prismen.some((b) => b.hoehen?.some((h) => !h.t)), 'stehend, mit Kästchen, mit Trennlinie');
  for (const b of prismen.filter((x) => x.karo)) assert.ok(b.grund.every((p) => p.every(Number.isInteger)), 'Kästchen nur bei ganzen Maßen');
  const gitter = kap6.filter((a) => a.format === 'gitter');
  assert.ok(gitter.length >= 25);
  assert.ok(gitter.some((a) => a.verbinden) && gitter.some((a) => a.eingabe === 'linie') && gitter.some((a) => a.eingabe === 'punkte' && !a.verbinden));
  const netze = kap6.flatMap((a) => [a.bild, ...(a.optionen ?? []).map((o) => o.bild)]).filter((b) => b?.art === 'netz');
  assert.ok(netze.length >= 40, `nur ${netze.length} Netze`);
});

test('Netze nachfalten: Band- und Sternnetz falten zum Prisma, gespiegelte oder auf derselben Seite liegende Grundflächen nicht', () => {
  const grund = [[0, 0], [4, 0], [0, 3]], h = 2;
  const band = [[[0, 0], [4, 0], [4, 2], [0, 2]], [[4, 0], [9, 0], [9, 2], [4, 2]], [[9, 0], [12, 0], [12, 2], [9, 2]]];
  const unten = [[0, 0], [4, 0], [0, -3]], oben = [[0, 2], [4, 2], [0, 5]], obenGespiegelt = [[0, 2], [4, 2], [4, 5]], untenZwei = [[4, 0], [9, 0], [6.56, -1.92]];
  assert.equal(faltetZu([...band, unten, oben], grund, h), true);
  assert.equal(faltetZu([...band, unten, obenGespiegelt], grund, h), false, 'gespiegelte Grundfläche');
  assert.equal(faltetZu([...band, unten, untenZwei], grund, h), false, 'beide Grundflächen auf derselben Seite');
  assert.equal(faltetZu([...band, unten], grund, h), false, 'eine Fläche fehlt');
});

test('Sprache: Wörter stehen erst ab ihrer Stufe, jede Aufgabe hat einen Operator, neue Fehlvorstellungen werden benutzt', () => {
  const ab = { Papierstreifen: 'G', Teilkörper: 'G', Tiefenkante: 'M', Querschnitt: 'M', Aussparung: 'M', regelmäßig: 'M' };
  for (const a of kap6) for (const [wort, stufe] of Object.entries(ab)) if (sichtbar(a).includes(wort)) assert.ok('FGME'.indexOf(a.niveau) >= 'FGME'.indexOf(stufe), `${a.id}: ${wort} vor ${stufe}`);
  for (const a of kap6) assert.match(a.text, /(^|\n)(Kreuze|Gib|Zähle|Berechne|Ergänze|Fülle|Tippe|Zeichne|Beurteile|Bestimme|Im Heft)/, `${a.id}: Operator fehlt`);
  const benutzt = new Set(JSON.stringify(kap6).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['prisma-grundflaeche-vergessen', 'prisma-mantel-teil', 'prisma-hoehe-verwechselt', 'prisma-grundflaeche-unten', 'prisma-dreieck-halb', 'prisma-netz-gespiegelt', 'prisma-klebeflaeche']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis && pool.fehlvorstellungen[id]?.kind, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsches Volumen, falsches Maß am Bild, vollständiges Netz, falsche Kante und Formel auf F werden gemeldet', () => {
  const vol = kap6.find((a) => a.lernziel === '8.6.5-V1' && a.niveau === 'G' && a.format === 'groesse' && a.bild);
  gemeldet(vol.id, (a) => { a.loesung += 1000; }, 'falsches Volumen');
  gemeldet(vol.id, (a) => { a.bild.masse[0].t = '99 cm'; }, 'falsches Maß am Bild');
  const ober = kap6.find((a) => a.lernziel === '8.6.3-O1' && a.niveau === 'M' && a.format === 'groesse' && a.bild);
  gemeldet(ober.id, (a) => { a.loesung += 100; }, 'falscher Oberflächeninhalt');
  const netz = kap6.find((a) => a.format === 'gitter' && a.verbinden);
  gemeldet(netz.id, (a) => { a.gitter.figuren.push({ ecken: a.loesung, stil: 'netz' }); }, 'vollständiges Netz');
  const kante = kap6.find((a) => a.format === 'gitter' && a.eingabe === 'linie');
  gemeldet(kante.id, (a) => { a.bedingung.b = [a.bedingung.b[0] + 1, a.bedingung.b[1]]; }, 'falsche Kante');
  const verdeckt = kap6.find((a) => a.lernziel === '8.6.4-S1' && a.format === 'zahl' && a.bild?.art === 'gitter' && /gestrichelt|verdeckt/.test(a.text));
  gemeldet(verdeckt.id, (a) => { a.bild.linien.forEach((l) => { l.stil = 'kante'; }); }, 'verdeckte Kante durchgezogen');
  const f = kap6.find((a) => a.niveau === 'F' && a.lernziel === '8.6.5-V1');
  gemeldet(f.id, (a) => { a.hilfen.tipp = 'Rechne V = G · h_K.'; }, 'Formel auf F');
  gemeldet(f.id, (a) => { a.text = `Nutze den Taschenrechner.\n${a.text}`; }, 'Taschenrechner');
});
