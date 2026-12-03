// Klasse 9, Kapitel 4 „Satz des Pythagoras“ (ADR 0081): 4 Meilensteine und 3 Abstecher mit 11 Lernzielen und 264 Aufgaben.
// Der Prüfer (tools/pruefe-pythagoras9.mjs) misst Figuren und Körper nach und rechnet jede Wurzel genau. Hier: Aufbau, Heftaufgaben,
// Stufenregeln (Taschenrechner nur auf M und E), jede Lösung richtig, jeder typische Fehler falsch, die Rundungstoleranz,
// und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePythagoras9Aufgabe } from '../tools/pruefe-pythagoras9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const vier = pool.kapitel[3];
const kap4 = pool.aufgaben.filter((a) => a.id.startsWith('9.4.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',');

test('Kapitel 4 hat 4 Meilensteine und 3 Abstecher mit 11 Lernzielen und 264 Aufgaben', () => {
  assert.equal(vier.titel, 'Satz des Pythagoras');
  assert.deepEqual(vier.unterkapitel.map((x) => x.id), ['9.4.1', '9.4.X1', '9.4.X2', '9.4.2', '9.4.3', '9.4.4', '9.4.X3']);
  assert.equal(kap4.length, 264);
  const lernziele = vier.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['S1', 'S2', 'B1', 'U1', 'L1', 'L2', 'P1', 'P2', 'K1', 'K2', 'V1']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zwölf Heftaufgaben auf M und E, jede mit Kontrollwert', () => {
  const heft = kap4.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 12);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['B1E', 'B1M', 'K1E', 'K1M', 'K2E', 'L2E', 'L2M', 'P1M', 'P2E', 'P2M', 'V1E', 'V1M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
  }
});

test('Stufen: F und G ohne Taschenrechner mit ganzen Lösungen oder ,5; Fachwörter ab M; kein Kathetensatz, kein Kegel', () => {
  let rechner = 0;
  for (const a of kap4) {
    const alles = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].join('\n');
    if (a.niveau === 'F') assert.ok(a.bild, `${a.id}: Bild fehlt`);
    if ('FG'.includes(a.niveau)) {
      assert.ok(!a.taschenrechner, `${a.id}: Taschenrechner auf ${a.niveau}`);
      assert.doesNotMatch(alles, /Kathetenquadrat|Hypotenusenquadrat|Umkehrung|[Pp]ythagoreisch|Raumdiagonale|spitzwinklig|stumpfwinklig|Seitenhöhe|√|[Rr]unde /, a.id);
      const lsg = [...(a.format === 'zahl' ? [a.loesung] : []), ...Object.values(a.luecken ?? {}).map((l) => l.loesung)].map(String);
      for (const t of lsg) assert.match(t, a.niveau === 'F' ? /^\d+$/ : /^\d+(,5)?$/, a.id);
    }
    if (a.niveau !== 'E') assert.doesNotMatch(alles, /Seitenkante/, a.id);
    if (a.taschenrechner) rechner++;
    if (/Runde (erst am Ende )?auf/.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    assert.doesNotMatch(alles, /Kathetensatz|Höhensatz|Kegel|Volumen/, a.id);
  }
  assert.ok(rechner >= 50, `nur ${rechner} Aufgaben mit Taschenrechner`);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap4) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of ['zahl', 'term'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Rundungstoleranz: Nach mehreren Schritten gilt 0,1 daneben als richtig, 0,2 daneben nicht; nach einem Schritt nur der genaue Wert', () => {
  const mit = kap4.filter((a) => a.format === 'zahl' && a.toleranz), ohne = kap4.filter((a) => a.format === 'zahl' && a.taschenrechner && !a.toleranz);
  assert.ok(mit.length >= 20 && ohne.length >= 10, `${mit.length} mit, ${ohne.length} ohne Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    assert.match(a.text, /Runde erst am Ende/, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    for (const d of [0.2, -0.2]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, false, `${a.id}: ${d}`);
  }
  for (const a of ohne) assert.equal(L.pruefeAntwort(a, text((zahl(a.loesung) + 0.1).toFixed(1))).richtig, false, a.id);
  // Auch in Lücken (Kontrollwerte der Heftaufgaben).
  const heft = kap4.find((a) => a.heftaufgabe && Object.values(a.luecken).some((l) => l.toleranz));
  const [name, l] = Object.entries(heft.luecken).find(([, x]) => x.toleranz);
  const eingabe = { ...richtigeEingabe(heft), [name]: text((zahl(l.loesung) + 0.1).toFixed(1)) };
  assert.equal(L.pruefeAntwort(heft, eingabe).richtig, true, heft.id);
});

test('Der Prüfer findet keine Mängel in den 264 Aufgaben', () => {
  for (const a of kap4) assert.deepEqual(pruefePythagoras9Aufgabe(a, pool.fehlvorstellungen), [], a.id);
});

test('Der Prüfer misst und rechnet nach: Länge in der Figur, Strecke im Körper, gerundeter Wert, Zahlentripel, Stufenregeln', () => {
  const fv = pool.fehlvorstellungen;
  const mit = (art, format = 'zahl', filter = () => true) => structuredClone(kap4.find((a) => a.format === format && (a.nachweis ?? []).some((n) => n.art === art) && filter(a)));
  // Länge in der Figur: Die Lösung ist um 1 zu groß.
  const m = mit('mass', 'zahl', (a) => typeof a.loesung === 'number');
  m.loesung += 1;
  assert.ok(pruefePythagoras9Aufgabe(m, fv).some((x) => x.includes('Nachweis mass')), 'mass');
  // Strecke im Körper: Der Quader wird höher, die Lösung bleibt.
  const k = mit('koerper', 'zahl', (a) => a.bild.form === 'quader' && typeof a.loesung === 'number');
  k.bild.c += 2; k.bild.a += 1;
  assert.ok(pruefePythagoras9Aufgabe(k, fv).length > 0, 'koerper');
  // Runden: abgeschnitten statt gerundet.
  const r = mit('runden', 'zahl', (a) => !a.toleranz);
  r.loesung = text((zahl(r.loesung) + 0.1).toFixed(1));
  assert.ok(pruefePythagoras9Aufgabe(r, fv).some((x) => x.includes('Nachweis runden')), 'runden');
  // Tripel: 3, 4, 6 ist kein pythagoreisches Zahlentripel.
  const t = structuredClone(kap4.find((a) => (a.nachweis ?? []).some((n) => n.art === 'tripel' && n.recht)));
  const n = t.nachweis.find((x) => x.art === 'tripel' && x.recht);
  n.zahlen = [3, 4, 6];
  assert.ok(pruefePythagoras9Aufgabe(t, fv).some((x) => x.includes('Nachweis tripel')), 'tripel');
  // Stufenregeln: Taschenrechner auf G, Fachwort auf F.
  const g = structuredClone(kap4.find((a) => a.niveau === 'G'));
  g.taschenrechner = true;
  assert.ok(pruefePythagoras9Aufgabe(g, fv).length > 0, 'Taschenrechner auf G');
  const f = structuredClone(kap4.find((a) => a.niveau === 'F'));
  f.text += '\nDas ist die Raumdiagonale.';
  assert.ok(pruefePythagoras9Aufgabe(f, fv).length > 0, 'Fachwort auf F');
});

test('Körperbilder: Jedes Hilfsdreieck hat sein Zeichen für den rechten Winkel, F und G sehen es immer farbig', () => {
  const koerper = kap4.filter((a) => a.bild?.art === 'koerper');
  assert.ok(koerper.length >= 30, `${koerper.length} Körperbilder`);
  for (const a of koerper.filter((x) => 'FG'.includes(x.niveau))) {
    assert.equal(a.bild.dreiecke?.length, 1, `${a.id}: farbiges Dreieck`);
    assert.equal(a.bild.rechte?.length, 1, `${a.id}: rechter Winkel`);
  }
});
