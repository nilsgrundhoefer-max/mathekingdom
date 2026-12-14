// Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063): 3 Meilensteine und 2 Abstecher für alle Stufen, das Haus der Vierecke als Bild,
// Pfeilspitzen für parallele Seiten, Winkel als Terme im Gleichungsformat und Zeichnen im Heft mit Kontrollwert.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeGitter, alsEingabe } from '../src/schueler/geo.js';
import { pruefeGleichung } from '../src/schueler/gleichung.js';
import { HAUSFELDER, HAUSPFEILE, hausText } from '../src/schueler/viereckbilder.js';
import { viereckArt, hausBildMaengel, parMaengel, viereckSprachMaengel, VIERECK_SONDER } from '../tools/pruefe-vierecke.mjs';
import { musterEingabe } from './gleichung-muster.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-7.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const fuenf = pool.kapitel[4];
const kap5 = pool.aufgaben.filter((a) => a.id.startsWith('7.5.'));

test('Kapitel 5 hat 3 Meilensteine mit je 2 Lernzielen und 2 Abstecher für alle Stufen, zusammen 192 Aufgaben', () => {
  assert.equal(fuenf.titel, 'Vierecke');
  assert.deepEqual(fuenf.unterkapitel.map((x) => x.id), ['7.5.1', '7.5.X1', '7.5.2', '7.5.3', '7.5.X2']);
  assert.equal(kap5.length, 192);
  for (const x of fuenf.unterkapitel) {
    assert.equal(x.lernziele.length, x.extra ? 1 : 2, x.id);
    assert.ok(!x.ab && !x.pflicht, `${x.id}: Die Abstecher sind für alle Stufen da`);
    for (const l of x.lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
  }
});

test('Das Haus der Vierecke: Pfeile vom besonderen zum allgemeineren Viereck, das Trapez einschließend', () => {
  assert.equal(HAUSFELDER.length, 7);
  assert.ok(HAUSPFEILE.some(([von, nach]) => von === 'Parallelogramm' && nach === 'Trapez'), 'Jedes Parallelogramm ist auch ein Trapez');
  assert.ok(!HAUSPFEILE.some(([von]) => von === 'Viereck'), 'Vom allgemeinen Viereck geht kein Pfeil aus');
  for (const [von, nach] of HAUSPFEILE) assert.ok(HAUSFELDER.indexOf(von) < HAUSFELDER.indexOf(nach), `${von} → ${nach}`);
  const haeuser = kap5.filter((a) => a.bild?.art === 'viereckhaus');
  assert.ok(haeuser.length >= 10, `nur ${haeuser.length} Aufgaben mit Haus`);
  assert.ok(haeuser.every((a) => a.lernziel === '7.5.X1-H1'));
  for (const a of haeuser) assert.deepEqual(hausBildMaengel(a.bild), [], a.id);
  assert.match(hausText({ art: 'viereckhaus', offen: ['Raute'] }), /Quadrat, Rechteck, \?, Parallelogramm/);
  assert.notDeepEqual(hausBildMaengel({ art: 'viereckhaus', offen: ['Fünfeck'] }), []);
  assert.notDeepEqual(hausBildMaengel({ art: 'viereckhaus', markiert: [['Rechteck', 'Quadrat']] }), []);
});

test('Der Prüfer erkennt jedes besondere Viereck an seinen Ecken', () => {
  const art = (...p) => viereckArt(p).genau;
  assert.equal(art([0, 0], [3, 0], [3, 3], [0, 3]), 'Quadrat');
  assert.equal(art([0, 0], [5, 0], [5, 3], [0, 3]), 'Rechteck');
  assert.equal(art([0, 0], [5, 0], [8, 4], [3, 4]), 'Raute');
  assert.equal(art([0, 0], [6, 0], [8, 4], [2, 4]), 'Parallelogramm');
  assert.equal(art([0, 0], [2, 2], [0, 7], [-2, 2]), 'Drachenviereck');
  assert.equal(art([0, 0], [6, 0], [4, 3], [2, 3]), 'gleichschenkliges Trapez');
  assert.equal(art([0, 0], [6, 0], [4, 3], [1, 3]), 'Trapez');
  assert.equal(art([0, 0], [6, 0], [5, 3], [1, 4]), 'Viereck');
});

test('Figuren: Jede Figur mit Namen hat genau die Form, die der Nachweis nennt, parallele Seiten tragen Pfeilspitzen paarweise', () => {
  const mitForm = kap5.filter((a) => a.nachweis?.some((n) => n.art === 'viereckfigur'));
  assert.ok(mitForm.length >= 40, `nur ${mitForm.length} Aufgaben mit geprüfter Figur`);
  const mitPfeilen = kap5.filter((a) => a.bild?.linien?.some((l) => l.par));
  assert.ok(mitPfeilen.length >= 12, `nur ${mitPfeilen.length} Bilder mit Pfeilspitzen`);
  for (const a of mitPfeilen) assert.deepEqual(parMaengel(a.bild), [], a.id);
  // Eine einzelne Pfeilspitze ohne Partner und zwei „parallele“ Seiten, die es nicht sind, fallen auf.
  const b = structuredClone(mitPfeilen[0].bild);
  b.linien.find((l) => l.par).par = 3;
  assert.notDeepEqual(parMaengel(b), []);
});

test('Winkel: Im Bild stehen die wahren Winkel, die vier Winkel sind zusammen 360°', () => {
  const zahlen = kap5.filter((a) => /^7\.5\.2-/.test(a.lernziel) && a.bild?.art === 'figur' && a.bild.winkel?.length === 4 && new Set(a.bild.winkel.map((w) => w.s)).size === 4 && a.bild.winkel.every((w) => w.wert != null && 'ABCD'.includes(w.a) && 'ABCD'.includes(w.b)));
  assert.ok(zahlen.length >= 15, `nur ${zahlen.length} Vierecke mit vier Winkeln`);
  for (const a of zahlen) assert.equal(a.bild.winkel.reduce((s, w) => s + w.wert, 0), 360, a.id);
  const eingedrueckt = kap5.filter((a) => a.bild?.winkel?.some((w) => w.ueber));
  assert.ok(eingedrueckt.length >= 2 && eingedrueckt.every((a) => a.niveau === 'E'), 'Das eingedrückte Viereck gibt es nur auf E');
});

test('Winkel als Terme: Die Gleichung wird aufgestellt und gelöst, die Musterlösung gilt, der typische Fehler nicht', () => {
  const terme = kap5.filter((a) => a.format === 'gleichung');
  assert.ok(terme.length >= 3);
  for (const a of terme) {
    assert.equal(a.niveau, 'E', a.id);
    assert.equal(a.bild?.art, 'figur', a.id);
    assert.ok(a.aufstellen, `${a.id}: Die Gleichung wird selbst aufgestellt`);
    assert.equal(pruefeGleichung(a, musterEingabe(a)).richtig, true, a.id);
    for (const f of a.typischeFehler ?? []) assert.equal(pruefeGleichung(a, { ...musterEingabe(a), x: f.wert }).richtig, false, `${a.id}: ${f.wert}`);
  }
});

test('Heftaufgaben: nur in 5.3 und X2 ab G, mit Heftband, Planfigur und Kontrollwert auf 2 mm oder 2° genau', () => {
  const heft = kap5.filter((a) => a.heftaufgabe);
  assert.ok(heft.length >= 18, `nur ${heft.length} Heftaufgaben`);
  for (const a of heft) {
    assert.match(a.lernziel, /^7\.5\.(3|X2)-/, a.id);
    assert.notEqual(a.niveau, 'F', a.id);
    assert.match(a.text, /^Im Heft: /, a.id);
    assert.equal(a.toleranz, 2, a.id);
    assert.equal(a.bild?.art, 'figur', a.id);
    for (const d of [-2, 0, 2]) assert.equal(L.pruefeAntwort(a, String(a.loesung + d)).richtig, true, `${a.id} ${d}`);
    for (const d of [-3, 3]) assert.equal(L.pruefeAntwort(a, String(a.loesung + d)).richtig, false, `${a.id} ${d}`);
  }
  for (const lz of ['7.5.3-Z1', '7.5.3-Z2', '7.5.X2-R1']) for (const n of ['G', 'M', 'E']) assert.ok(heft.filter((a) => a.lernziel === lz && a.niveau === n).length >= 2, `${lz} ${n}`);
  assert.ok(heft.filter((a) => a.lernziel.startsWith('7.5.3')).every((a) => a.bild.titel === 'Planfigur'));
  // Der Prüfer zeichnet nach: Ein falscher Kontrollwert fällt auf.
  const a = structuredClone(heft.find((x) => x.nachweis.some((n) => n.art === 'heftviereck')));
  const n = a.nachweis.find((x) => x.art === 'heftviereck');
  assert.equal(VIERECK_SONDER.heftviereck(n, a) ?? null, null);
  a.loesung += 5;
  assert.equal(typeof VIERECK_SONDER.heftviereck(n, a), 'string');
});

test('Gitteraufgaben: Die fehlende Ecke wird angenommen, der typische Fehler erkannt', () => {
  const gitter = kap5.filter((a) => a.format === 'gitter');
  assert.ok(gitter.length >= 10, `nur ${gitter.length} Gitteraufgaben`);
  for (const a of gitter) {
    assert.equal(a.eingabe, 'punkte', a.id);
    assert.deepEqual(pruefeGitter(a, alsEingabe(a.loesung)), RICHTIG, a.id);
    assert.equal(pruefeGitter(a, '').richtig, false, a.id);
    for (const f of a.typischeFehler ?? []) assert.deepEqual(pruefeGitter(a, alsEingabe(f.punkte)), { richtig: false, fehlvorstellung: f.fehlvorstellung }, a.id);
  }
});

// Seit 0.127 (ADR 0108): Steht die Planfigur als Bild über der Aufgabe, ist sie keine Karte mehr; sonst steht sie am Anfang.
test('Konstruktionsschritte ordnen: Nur die richtige Reihenfolge zählt, die Planfigur steht am Anfang oder schon im Bild', () => {
  const ordnen = kap5.filter((a) => a.format === 'ordnen');
  assert.ok(ordnen.length >= 5);
  for (const a of ordnen) {
    assert.deepEqual(L.pruefeAntwort(a, a.loesung), RICHTIG, a.id);
    assert.equal(L.pruefeAntwort(a, [...a.loesung].reverse()).richtig, false, a.id);
    if (a.bild) assert.ok(!a.karten.some((k) => /Planfigur/.test(k)) && /Die Planfigur ist schon gezeichnet/.test(a.text), a.id);
    else assert.match(a.loesung[0], /Planfigur/, a.id);
  }
});

test('Sprache: „Drachenviereck“ statt „Drachen“, e und f erst ab M, auf F hat jede Aufgabe ein Bild, kein Auftrag endet als Frage', () => {
  for (const a of kap5) {
    const texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {}).flat().map(String), ...(a.karten ?? [])];
    assert.deepEqual(viereckSprachMaengel(a, texte), [], a.id);
    assert.ok(!/\?\s*$/.test(a.text), `${a.id}: Auftrag endet mit Fragezeichen`);
    if (['F', 'G'].includes(a.niveau)) assert.ok(!/Diagonalen? [ef]\b|\b[ef] = /.test(a.text), `${a.id}: e und f erst ab M`);
  }
  for (const a of kap5.filter((x) => x.niveau === 'F')) assert.ok(a.bild || a.gitter, `${a.id} ohne Bild`);
  assert.notDeepEqual(viereckSprachMaengel({ id: 'x' }, ['Der Drachen hat eine Symmetrieachse.']), []);
});

// Version 0.83 (Meldungen vom 01.12.2026): Steckbriefe sind Mehrfachauswahlen (alle Namen, die sicher passen), und jede Diagonale e oder f wird mit ihren Endpunkten genannt.
test('Steckbriefe: Richtig sind alle Namen, die sicher passen, also der engste Name und jeder allgemeinere', () => {
  const briefe = kap5.filter((a) => a.nachweis?.some((n) => n.art === 'steckbrief'));
  assert.ok(briefe.length >= 5, `nur ${briefe.length} Steckbriefe`);
  for (const a of briefe) {
    assert.match(a.text, /nur das( bekannt)?:\n/, `${a.id}: Der Text sagt, dass nur diese Eigenschaften bekannt sind`);
    assert.match(a.text.replace(/\n/g, ' '), /alle Namen an, die sicher passen|Kreuze alle Namen an\. Sie müssen sicher passen|alle Namen, die sicher passen/, a.id);
    assert.equal(a.mehrfach, true, a.id);
    assert.ok(a.optionen.some((o) => !o.richtig), `${a.id}: Mindestens eine Antwort ist falsch`);
    assert.ok(!/Zwei Seiten sind parallel/.test(a.text), `${a.id}: „Zwei Seiten sind parallel“ ist mehrdeutig`);
    assert.equal(VIERECK_SONDER.steckbrief(a.nachweis.find((n) => n.art === 'steckbrief'), a) ?? null, null, a.id);
  }
  const quadrat = kap5.find((a) => a.id === '7.5.1-V2-M-01'), n = quadrat.nachweis.find((x) => x.art === 'steckbrief');
  assert.deepEqual(n.merkmale, ['dHalb', 'dGleich', 'dSenk']);
  assert.deepEqual(quadrat.optionen.filter((o) => o.richtig).map((o) => o.text).sort(), ['Parallelogramm', 'Quadrat', 'Raute', 'Rechteck']);
  assert.deepEqual(quadrat.optionen.filter((o) => !o.richtig).map((o) => o.text), ['Trapez mit genau einem Paar paralleler Seiten']);
  // Die alte Einfachauswahl mit „Quadrat“ als einziger Lösung lehnt der Prüfer ab: Auch Raute, Rechteck und Parallelogramm passen sicher.
  const alt = { ...quadrat, mehrfach: false, optionen: quadrat.optionen.map((o) => ({ ...o, richtig: o.text === 'Quadrat' })) };
  assert.match(VIERECK_SONDER.steckbrief(n, alt), /Mehrfachauswahl/);
  assert.match(VIERECK_SONDER.steckbrief(n, { ...alt, mehrfach: true }), /falsch eingestuft/);
  const trapez = kap5.find((a) => a.id === '7.5.1-V1-M-02');
  assert.match(trapez.text, /genau ein Paar paralleler Seiten/);
  assert.deepEqual(trapez.optionen.filter((o) => o.richtig).map((o) => o.text), ['Trapez']);
});

test('Diagonalen e und f: Der Text nennt die Endpunkte, ein bloßes „Es ist e = …“ gibt es nicht', () => {
  for (const a of kap5) {
    const texte = [a.text, ...(a.karten ?? []), ...Object.values(a.hilfen ?? {})].join(' ');
    assert.ok(!/Diagonalen? [ef]\b(?! und f schneiden)/.test(texte), `${a.id}: Diagonale e oder f ohne Endpunkte`);
    if (/\b[ef] = \d/.test(a.text)) assert.match(a.text, /Diagonale (AC hat die Länge e|BD die Länge f)/, a.id);
  }
  assert.match(kap5.find((a) => a.id === '7.5.1-V2-M-03').text, /Die Diagonale AC hat die Länge e = \d+ cm\. Berechne die Länge der Strecke BM\./);
});
