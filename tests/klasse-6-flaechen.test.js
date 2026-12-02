// Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060): fünf Meilensteine, alle nur auf E. Dreieck, Parallelogramm, Trapez, Kreis
// und zusammengesetzte Figuren mit dem Bildmodell „vieleck“; gerechnet wird mit π ≈ 3,14, der Wert der π-Taste zählt auch.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeGroesse } from '../src/schueler/groessen.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(6), fuenf = lies(5);
const index = L.indexiere(pool);
const zehn = pool.kapitel.find((k) => k.id === '6.10');
const kap10 = pool.aufgaben.filter((a) => a.id.startsWith('6.10.'));
const CODE = '6A-K4M2';
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, [fuenf]).fehler; };
const finde = (liste, id) => liste.find((a) => a.id === id);
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(finde(l, id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen]);

test('Kapitel 10 hat 5 Meilensteine mit je 2 Lernzielen, alle nur auf E, zusammen 240 Aufgaben', () => {
  assert.equal(zehn.titel, 'Flächenberechnungen');
  assert.deepEqual(zehn.unterkapitel.map((x) => x.id), ['6.10.1', '6.10.2', '6.10.3', '6.10.4', '6.10.5']);
  assert.equal(kap10.length, 240);
  assert.ok(!pool.aufgaben.some((a) => a.id.startsWith('6.1.') && a.lernziel.startsWith('6.10')), 'Kapitel 1 und Kapitel 10 bleiben getrennt');
  for (const x of zehn.unterkapitel) {
    assert.equal(x.lernziele.length, 2, x.id);
    assert.equal(x.ab, 'E', x.id);
    for (const l of x.lernziele) {
      assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [0, 0, 0, 24], l.id);
      assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
    }
  }
});

test('Schreibweise: Formeln ohne Potenz und ohne Bruchstrich, Aufträge ohne Frage, höchstens zwei Nachkommastellen', () => {
  for (const a of kap10) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /r²|d²|π · r²|\bg · h \/ 2/, `${a.id}: Formel`);
    assert.doesNotMatch(a.text.replace(/„[^“]*“/g, ''), /\?/, `${a.id}: Auftrag als Frage`);
    assert.doesNotMatch(a.text, /\d,\d{3}/, `${a.id}: drei Nachkommastellen`);
  }
});

test('π: Jede Aufgabe, die mit π rechnet, nennt π ≈ 3,14; Größen-Aufgaben dazu haben eine Toleranz nach oben', () => {
  const mitPi = kap10.filter((a) => JSON.stringify(a.nachweis).includes('3,14'));
  assert.ok(mitPi.length >= 50);
  // Ein reiner Vergleich (doppelt, viermal so groß) hängt nicht von π ab.
  for (const a of mitPi.filter((x) => ['groesse', 'luecken', 'zahl'].includes(x.format))) assert.match(sichtbar(a), /3,14/, a.id);
  assert.ok(mitPi.filter((a) => a.toleranz > 0).length >= 30);
  for (const a of kap10.filter((x) => x.toleranz)) assert.match(a.text, /3,14/, a.id);
});

test('Die π-Taste zählt: 78,54 cm² ist bei der Lösung 78,5 cm² richtig, ein Wert darunter oder weit darüber nicht', () => {
  const a = { format: 'groesse', groesse: 'flaeche', loesung: 7850, einheit: 'cm²', toleranz: 10 };
  assert.equal(pruefeGroesse(a, '78,5 cm²').richtig, true);
  assert.equal(pruefeGroesse(a, '78,54 cm²').richtig, true);
  assert.equal(pruefeGroesse(a, '78,4 cm²').richtig, false);
  assert.equal(pruefeGroesse(a, '79 cm²').richtig, false);
  assert.equal(pruefeGroesse({ ...a, toleranz: undefined }, '78,54 cm²').richtig, false);
});

test('Heftband: Kreisaufgaben mit Rechnung und lange Rechnungen in 10.5 tragen „Rechne im Heft“, Zeichenaufträge gibt es nicht', () => {
  const heft = kap10.filter((a) => a.heftaufgabe);
  assert.ok(heft.length >= 50);
  for (const a of heft) assert.match(a.text, /Rechne im Heft/, a.id);
  for (const a of kap10) assert.doesNotMatch(a.text, /Zeichne/, a.id);
  assert.ok(heft.some((a) => a.lernziel.startsWith('6.10.4')) && heft.some((a) => a.lernziel.startsWith('6.10.5')));
});

test('Bilder: Raster und Skizze im Modell „vieleck“, Höhen gestrichelt mit rechtem Winkel', () => {
  const bilder = kap10.filter((a) => a.bild);
  assert.ok(bilder.length >= 120);
  for (const a of bilder) assert.equal(a.bild.art, 'vieleck', a.id);
  assert.ok(bilder.some((a) => a.bild.raster) && bilder.some((a) => a.bild.skizze));
  assert.ok(bilder.some((a) => a.bild.hoehen?.length));
});

test('Neue Fehlvorstellungen sind eingetragen und werden benutzt', () => {
  const benutzt = new Set(JSON.stringify(kap10).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['hoehe-schraege-seite', 'halbieren-vergessen', 'formel-verwechselt', 'trapez-nur-eine-seite', 'pi-vergessen', 'teilflaeche-vergessen', 'halbkreis-ganz']) {
    assert.ok(pool.fehlvorstellungen[id] ?? pool.fehlvorstellungen.find?.((f) => f.id === id), `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Tor: Kapitel 10 öffnet sich beim Vorausarbeiten nur mit Zielniveau E von selbst', () => {
  const ok = { geloest: true, versuche: 1, eingaben: [], fehlvorstellungen: [], hilfen: 0, karten: [], dauer: 20 };
  const neun = pool.kapitel.find((k) => k.id === '6.9');
  for (const ziel of ['M', 'E']) {
    const einst = L.einstellungen({ aktuellesKapitel: '6.9', tore: ['6.9'], zielniveaus: { [CODE]: ziel } }, CODE, pool);
    const stand = L.neuerSpeicherstand(CODE, '6a', '2026-11-19T10:00:00Z');
    const ids = neun.unterkapitel.filter((u) => !L.istAbstecher(u, ziel)).flatMap((u) => u.lernziele).map((l) => l.id);
    for (const lz of ids) for (const a of [...index.nach.get(`${lz}|${ziel}`)].sort((x, y) => y.afb - x.afb).slice(0, 3)) L.verbuche(stand, a, ok, ziel, '2026-11-26T09:00:00Z', index);
    assert.ok(L.kapitelStand(index, stand, neun, einst), `Kapitel 9 auf ${ziel} fertig`);
    assert.equal(L.vorausKapitel(pool, index, stand, einst), ziel === 'E' ? '6.10' : null, ziel);
  }
});

test('Der Prüfer meldet falsche Ergebnisse, falsche Kreise und Skizzen ohne Maße', () => {
  const groesse = kap10.find((a) => a.format === 'groesse' && a.lernziel === '6.10.1-D1' && a.bild);
  gemeldet(groesse.id, (a) => { a.loesung += 100; }, 'falsches Ergebnis');
  const kreis = kap10.find((a) => a.format === 'groesse' && a.lernziel === '6.10.4-K2' && a.toleranz);
  gemeldet(kreis.id, (a) => { a.loesung *= 2; }, 'falscher Kreis');
  const skizze = kap10.find((a) => a.bild && a.bild.skizze && a.bild.masse?.length && a.format === 'groesse');
  gemeldet(skizze.id, (a) => { a.bild.masse = []; a.bild.hoehen = (a.bild.hoehen ?? []).map((h) => ({ ...h, text: undefined })); }, 'Skizze ohne Maße');
});

test('Umfang statt Flächeninhalt: Der typische Fehler hat die Maßzahl des Umfangs in der Flächeneinheit', () => {
  // Parallelogramm mit g = 13 m, h = 12 m und der schrägen Seite 15 m: Umfang 56 m, als Fehler also 56 m² (früher 0,056 m²).
  const a = finde(kap10, '6.10.2-P1-E-09');
  assert.match(a.text, /g\s=\s13\sm und die Höhe h\s=\s12\sm/);
  assert.equal(a.typischeFehler.find((f) => f.fehlvorstellung === 'umfang-flaeche-verwechselt').wert, 56_000_000);
  // Kein solcher Fehlerwert liegt unter einem Hundertstel der Lösung.
  for (const x of kap10.filter((y) => y.format === 'groesse' && y.groesse === 'flaeche')) for (const f of x.typischeFehler ?? []) if (f.fehlvorstellung === 'umfang-flaeche-verwechselt') assert.ok(f.wert > x.loesung / 100, x.id);
});
