// Klasse 8, Kapitel 3 „Lineare Funktionen“ (ADR 0070): 7 Meilensteine und 3 Abstecher mit 17 Lernzielen und 408 Aufgaben.
// F rechnet mit natürlichen Zahlen und immer am Bild, G mit ganzen Zahlen in vier Quadranten, M mit Bruchsteigungen und rückwärts,
// E begründet, sucht Fehler und beurteilt Modelle. Es heißt „Funktion“, „Schaubild“ und „Nullpunkt“, geschrieben wird nur y = mx + b.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const drei = pool.kapitel.find((k) => k.id === '8.3');
const kap3 = pool.aufgaben.filter((a) => a.id.startsWith('8.3.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.teile?.map((t) => t.text), a.hilfen]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const hatBild = (a) => Boolean(a.bild || a.format === 'gitter' || a.format === 'tabelle' || a.optionen?.some((o) => o.bild));

test('Kapitel 3 hat 7 Meilensteine und 3 Abstecher mit 17 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(drei.titel, 'Lineare Funktionen');
  assert.deepEqual(drei.unterkapitel.map((x) => x.id), ['8.3.1', '8.3.X1', '8.3.X2', '8.3.2', '8.3.3', '8.3.4', '8.3.5', '8.3.6', '8.3.7', '8.3.X3']);
  assert.equal(kap3.length, 408);
  const lernziele = drei.unterkapitel.flatMap((x) => x.lernziele);
  assert.equal(lernziele.length, 17);
  for (const x of drei.unterkapitel) assert.equal(x.lernziele.length, x.id.includes('X') ? 1 : 2, x.id);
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
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'sachaufgabe': return a.teile.map((t) => String(t.loesung));
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap3) {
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

test('Funktionsgleichung eintippen: jede gleichwertige Form zählt, auch die ungekürzte Bruchsteigung', () => {
  const terme = kap3.filter((a) => a.format === 'term');
  assert.ok(terme.length >= 35);
  for (const a of terme) { assert.ok(a.niveau === 'M' || a.niveau === 'E', `${a.id}: Term-Eingabe erst ab M`); assert.match(a.vor, /^[a-z] =$/, a.id); }
  const a = terme.find((x) => x.vor === 'y =' && /⁄\d+x [+−] \d/.test(x.loesung));
  const [m, b] = a.loesung.split(/ (?=[+−] )/);
  for (const e of [`${b.replace(/^\+ /, '')} + ${m}`, a.loesung.replace('x', ' · x'), `y = ${a.loesung}`, a.loesung.replace(/(\d+)⁄(\d+)/, (_, z, n) => `${z * 2}⁄${n * 2}`)]) assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, `${a.id}: ${e}`);
  for (const f of a.typischeFehler) assert.equal(L.pruefeAntwort(a, f.wert).richtig, false, `${a.id}: ${f.wert}`);
  // Auf F und G steht die Gleichung als Lücke da.
  assert.ok(kap3.filter((x) => x.format === 'luecken' && (x.niveau === 'F' || x.niveau === 'G') && /Gleichung|gleichung/.test(x.text)).length >= 20);
});

test('Stufen: F immer am Bild und mit natürlichen Zahlen, vier Quadranten erst ab G, m₁ · m₂ = −1 erst ab M', () => {
  for (const a of kap3) {
    if (a.niveau === 'F') {
      assert.ok(hatBild(a), `${a.id}: F ohne Bild`);
      assert.doesNotMatch(sichtbar(a), /−\d|\d,\d|⁄/, `${a.id}: negative Zahl, Dezimalzahl oder Bruch auf F`);
      assert.ok(!a.bild?.ursprung && !a.gitter?.ursprung, `${a.id}: vier Quadranten auf F`);
    }
    if (a.niveau === 'F' || a.niveau === 'G') {
      assert.doesNotMatch(a.text, /Schnittpunkt/, `${a.id}: „Schnittpunkt“ erst ab M`);
    }
    if (a.lernziel === '8.3.5-S2' && /= −1\b/.test(sichtbar(a))) assert.ok(a.niveau === 'M' || a.niveau === 'E', `${a.id}: Produkt der Steigungen erst ab M`);
  }
  for (const n of ['F', 'G']) for (const l of drei.unterkapitel.flatMap((x) => x.lernziele)) assert.ok((index.nach.get(`${l.id}|${n}`) ?? []).filter(hatBild).length >= 3, `${l.id} ${n}: zu wenige Bilder`);
  assert.ok(kap3.filter((a) => a.bild?.ursprung || a.gitter?.ursprung).length >= 60, 'Koordinatensystem mit vier Quadranten');
  assert.ok(kap3.filter((a) => a.bild?.skala || a.gitter?.skala).length >= 50, 'Schaubilder mit Größen an den Achsen');
});

test('Sprache: „Funktion“, „Schaubild“ und „Nullpunkt“; kein f(x), kein „Graph“, kein „Ursprung“', () => {
  for (const a of kap3) assert.doesNotMatch(sichtbar(a), /f\(x\)|Graph|Ursprung|Funktionsterm|Achsenabschnitt(?!\w)(?<!y-Achsenabschnitt)/, a.id);
  const woerter = Object.fromEntries(drei.unterkapitel.flatMap((x) => (x.wortspeicher ?? []).map((w) => [w.wort, w.ab])));
  for (const w of ['Funktion', 'Schaubild', 'Wertetabelle', 'Steigung', 'Gerade']) assert.equal(woerter[w], 'F', w);
  for (const w of ['Funktionsgleichung', 'Steigungsdreieck', 'y-Achsenabschnitt']) assert.ok(woerter[w], `${w} fehlt im Wortspeicher`);
  for (const x of drei.unterkapitel) for (const n of ['F', 'G', 'M']) assert.ok((x.wortspeicher ?? []).some((w) => w.ab === n), `${x.id}: kein Wort auf ${n}`);
});

test('Heftband: je Meilenstein-Lernziel eine Heftaufgabe auf M und eine auf E, keine im Abstecher', () => {
  const heft = kap3.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 28);
  for (const a of heft) assert.match(a.text, /Im Heft:/, a.id);
  for (const x of drei.unterkapitel) for (const l of x.lernziele) assert.deepEqual(heft.filter((a) => a.lernziel === l.id).map((a) => a.niveau).sort(), x.id.includes('X') ? [] : ['E', 'M'], l.id);
});

test('Bilder: Steigungsdreieck mit beiden Maßen, mehrere Geraden mit Namen, Geraden zeichnen über zwei Gitterpunkte', () => {
  const dreiecke = kap3.filter((a) => a.bild?.dreiecke?.length);
  assert.ok(dreiecke.length >= 15);
  for (const a of dreiecke) for (const d of a.bild.dreiecke) { assert.ok(d.dx !== 0 && Number.isInteger(d.dx) && Number.isInteger(d.dy), `${a.id}: Steigungsdreieck`); if (a.niveau === 'F') assert.ok(d.dx === 1 && d.dy > 0, `${a.id}: auf F 1 nach rechts und nach oben`); }
  assert.ok(kap3.some((a) => (a.bild?.linien ?? []).filter((l) => l.n).length >= 2), 'zwei Geraden mit Namen');
  const zeichnen = kap3.filter((a) => a.format === 'gitter' && a.eingabe === 'linie');
  assert.ok(zeichnen.length >= 25);
  for (const a of zeichnen) { assert.ok(a.bedingung && a.beispiel?.length === 2, a.id); assert.ok(a.gitter.achsen, `${a.id}: ohne Achsen`); }
  // Reine Funktionen stehen im Karogitter mit 1 Kästchen = 1, Sachaufgaben im Schaubild mit Größen im ersten Quadranten.
  for (const a of kap3) for (const g of [a.bild, a.gitter].filter((x) => x?.skala)) assert.ok(!g.ursprung, `${a.id}: Schaubild mit Größen außerhalb vom ersten Quadranten`);
});

test('Fehlvorstellungen: die zehn neuen sind eingetragen und werden benutzt', () => {
  const benutzt = new Set(JSON.stringify(kap3).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['fkt-steigung-kehrwert', 'fkt-steigung-vorzeichen', 'fkt-b-x-achse', 'fkt-senkrecht-nur-vorzeichen', 'fkt-grundgebuehr-vergessen', 'fkt-steigung-kaestchen', 'fkt-xy-vertauscht', 'fkt-m-b-vertauscht', 'fkt-mehrere-werte', 'fkt-schaubild-als-bild']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsche Steigung, falsche Gerade, falscher Wert und F ohne Bild werden gemeldet', () => {
  const luecke = kap3.find((a) => a.format === 'luecken' && a.lernziel === '8.3.4-L2' && a.niveau === 'G' && a.nachweis.some((n) => n.art === 'lueckengl'));
  gemeldet(luecke.id, (a) => { const l = Object.values(a.luecken)[0]; l.loesung += 1; }, 'falsche Zahl in der Lückengleichung');
  const gerade = kap3.find((a) => a.format === 'gitter' && a.eingabe === 'linie' && a.lernziel === '8.3.4-L1');
  gemeldet(gerade.id, (a) => { a.bedingung.b = [a.bedingung.b[0], a.bedingung.b[1] + 1]; a.beispiel = [a.bedingung.a, a.bedingung.b]; }, 'falsche Gerade');
  const wert = kap3.find((a) => a.format === 'zahl' && a.lernziel === '8.3.2-Q1' && a.niveau === 'M' && !a.heftaufgabe);
  gemeldet(wert.id, (a) => { a.loesung = Number(a.loesung) + 1; }, 'falscher Wert');
  const f = kap3.find((a) => a.niveau === 'F' && a.bild && a.format === 'zahl');
  gemeldet(f.id, (a) => { delete a.bild; }, 'F ohne Bild');
  const term = kap3.find((a) => a.format === 'term' && a.vor === 'y =' && a.nachweis.some((n) => n.art === 'termgl'));
  gemeldet(term.id, (a) => { a.loesung = `${a.loesung} + 1`; }, 'falsche Funktionsgleichung');
});
