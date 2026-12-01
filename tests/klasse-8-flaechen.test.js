// Klasse 8, Kapitel 2 „Umfang und Flächeninhalt“ (ADR 0069): 5 Meilensteine und 2 Abstecher mit 12 Lernzielen und 288 Aufgaben.
// Alle vier Stufen: F am Raster und mit ganzen Zahlen, G an der Skizze, M mit Dezimalzahlen und rückwärts, E mit Termen und Begründungen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const zwei = pool.kapitel.find((k) => k.id === '8.2');
const kap2 = pool.aufgaben.filter((a) => a.id.startsWith('8.2.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);

test('Kapitel 2 hat 5 Meilensteine und 2 Abstecher mit 12 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(zwei.titel, 'Umfang und Flächeninhalt');
  assert.deepEqual(zwei.unterkapitel.map((x) => x.id), ['8.2.1', '8.2.2', '8.2.3', '8.2.X1', '8.2.4', '8.2.X2', '8.2.5']);
  assert.equal(kap2.length, 288);
  const lernziele = zwei.unterkapitel.flatMap((x) => x.lernziele);
  assert.equal(lernziele.length, 12);
  for (const x of zwei.unterkapitel) assert.equal(x.lernziele.length, x.id.includes('X') ? 1 : 2, x.id);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
  }
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap2) {
    const e = richtigeEingabe(a); if (e === null) continue;
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
    if (a.format !== 'zahl') continue;
    for (const f of a.typischeFehler ?? []) {
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Stufen: F immer mit Bild und ohne Komma, G ohne Komma, Einheit wählen erst ab M', () => {
  for (const a of kap2) {
    if (a.niveau === 'F') assert.ok(a.bild, `${a.id}: F ohne Bild`);
    if (a.niveau === 'F' || a.niveau === 'G') {
      // Auf G darf nur eine falsche Antwort zum Ankreuzen eine Dezimalzahl sein (halbiert statt geteilt).
      assert.doesNotMatch(a.niveau === 'F' ? sichtbar({ ...a, hilfen: null }) : a.text, /\d,\d/, `${a.id}: Dezimalzahl auf ${a.niveau}`);
      assert.ok(!a.einheiten, `${a.id}: Einheit wählen auf ${a.niveau}`);
    }
  }
  assert.ok(kap2.filter((a) => a.niveau === 'F' && a.bild.raster).length >= 30, 'F zählt am Raster');
  assert.ok(kap2.filter((a) => a.niveau === 'M' && a.einheiten).length >= 20);
  assert.ok(kap2.some((a) => a.niveau === 'E' && a.format === 'term') && !kap2.some((a) => a.niveau !== 'E' && a.format === 'term'), 'Terme nur auf E');
});

test('Schreibweise: Formeln mit Buchstaben stehen mit Bruchstrich und Hochzahl, „Drachen“ steht nie allein', () => {
  for (const a of kap2) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /\b[a-h] · [a-h] : 2\b|\(a \+ c\) · h : 2/, `${a.id}: Formel mit „: 2“`);
    assert.doesNotMatch(t, /Drachen(?!viereck)/, `${a.id}: Drachen`);
    assert.doesNotMatch(a.text, /Zeichne|Falte /, `${a.id}: Zeichen- oder Faltauftrag`);
    assert.doesNotMatch(a.text, /\d,\d{3}/, `${a.id}: drei Nachkommastellen`);
  }
  assert.ok(kap2.some((a) => sichtbar(a).includes('A = a²')) && kap2.some((a) => sichtbar(a).includes('{g·h⁄2}')) && kap2.some((a) => sichtbar(a).includes('{a+c⁄2} · h')) && kap2.some((a) => sichtbar(a).includes('{e·f⁄2}')));
  for (const a of kap2.filter((x) => /Mittellinie/.test(sichtbar(x)))) assert.equal(a.niveau, 'E', `${a.id}: Mittellinie nur auf E`);
  for (const a of kap2.filter((x) => /\b(ha|a)\b²?/.test(x.text.replace(/\b[aA] =|Seite a|\ba (·|\+|und|=)|[,(] a\b/g, '')) && /\d (a|ha)\b/.test(x.text))) assert.ok(a.niveau === 'M' || a.niveau === 'E', `${a.id}: a und ha erst ab M`);
});

test('Heftband: nur längere Rechnungen auf M und E, je Lernziel zwei', () => {
  const heft = kap2.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 24);
  for (const a of heft) { assert.match(a.text, /Rechne im Heft/, a.id); assert.ok(a.niveau === 'M' || a.niveau === 'E', a.id); }
  for (const l of zwei.unterkapitel.flatMap((x) => x.lernziele)) assert.equal(heft.filter((a) => a.lernziel === l.id).length, 2, l.id);
});

test('Bilder: Modell „vieleck“ als Raster, Skizze und Koordinatensystem; unzerlegte Figuren verraten die Zerlegung nicht', () => {
  const bilder = kap2.filter((a) => a.bild);
  assert.ok(bilder.length >= 170);
  for (const a of bilder) assert.equal(a.bild.art, 'vieleck', a.id);
  const ks = bilder.filter((a) => a.bild.achsen);
  assert.ok(ks.length >= 12);
  for (const a of ks) assert.ok(a.lernziel === '8.2.5-V2' && a.bild.raster, a.id);
  // Eine Höhe ohne gezeichnete Grundseite trägt kein Zeichen für den rechten Winkel, und die Teile haben eine Farbe.
  for (const a of bilder) for (const f of a.bild.figuren) {
    if (!(a.bild.hoehen ?? []).some((h) => h.winkel === false)) continue;
    assert.ok(!f.trenn?.length, `${a.id}: Trennlinie`);
    assert.equal(new Set(f.teile.filter((t) => !t.stil).map((t) => t.farbe)).size, 1, `${a.id}: mehrere Farben`);
  }
  // Beim Drachenviereck und bei der Raute liegen die Maße der Diagonalen auf den Diagonalen.
  assert.ok(bilder.some((a) => a.lernziel === '8.2.X1-K1' && a.bild.masse?.some((m) => m.linie === 'diagonale')));
});

test('Umfang kommt bei jeder Figur vor; neue Fehlvorstellungen sind eingetragen und werden benutzt', () => {
  for (const x of zwei.unterkapitel.filter((u) => u.id !== '8.2.X2')) assert.ok(kap2.some((a) => a.lernziel.startsWith(x.id) && /Umfang/.test(a.text)), `${x.id}: kein Umfang`);
  const benutzt = new Set(JSON.stringify(kap2).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['umfang-seite-vergessen', 'hoehe-im-umfang', 'diagonale-statt-seite', 'falten-lage-vergessen', 'koordinate-statt-laenge']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsches Ergebnis, falscher Umfang und Skizze ohne Maße werden gemeldet', () => {
  const inhalt = kap2.find((a) => a.format === 'groesse' && a.groesse === 'flaeche' && a.lernziel === '8.2.4-T1' && a.bild);
  gemeldet(inhalt.id, (a) => { a.loesung += 100; }, 'falsches Ergebnis');
  const umfang = kap2.find((a) => a.format === 'groesse' && a.groesse === 'laenge' && /Umfang/.test(a.text) && a.lernziel === '8.2.2-D1');
  gemeldet(umfang.id, (a) => { a.loesung += 10; }, 'falscher Umfang');
  const skizze = kap2.find((a) => a.bild?.skizze && a.bild.masse?.length && a.format === 'groesse' && a.lernziel === '8.2.3-P1');
  gemeldet(skizze.id, (a) => { a.bild.masse = []; a.bild.hoehen = (a.bild.hoehen ?? []).map((h) => ({ ...h, text: undefined })); }, 'Skizze ohne Maße');
});
