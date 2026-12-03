// Klasse 9, Kapitel 6 „Kreis“ (ADR 0083): 4 Meilensteine und 1 Abstecher mit 9 Lernzielen und 216 Aufgaben.
// Der Prüfer (tools/pruefe-kreis9.mjs) rechnet jeden Kreis selbst und misst die Figuren am Bild nach. Hier: Aufbau, Heftaufgaben,
// Stufenregeln (π ≈ 3,14 auf F und G, Taschenrechner und Runden nur auf M und E), jede Lösung richtig, jeder typische Fehler falsch,
// die Rundungstoleranz mit dem Ergebnis für 3,14, und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeKreis9Aufgabe, kreis9Gleichungen, rechne } from '../tools/pruefe-kreis9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const sechs = pool.kapitel[5];
const kap6 = pool.aufgaben.filter((a) => a.id.startsWith('9.6.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',');
const fv = pool.fehlvorstellungen;

test('Kapitel 6 hat 4 Meilensteine und 1 Abstecher mit 9 Lernzielen und 216 Aufgaben', () => {
  assert.equal(sechs.titel, 'Kreis');
  assert.deepEqual(sechs.unterkapitel.map((x) => x.id), ['9.6.1', '9.6.2', '9.6.X1', '9.6.3', '9.6.4']);
  assert.equal(kap6.length, 216);
  const lernziele = sechs.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['U1', 'U2', 'K1', 'K2', 'N1', 'B1', 'B2', 'Z1', 'Z2']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zwölf Heftaufgaben auf M und E, jede mit Kontrollwert', () => {
  const heft = kap6.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 12);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['B1E', 'B1M', 'B2E', 'B2M', 'K2E', 'K2M', 'U2E', 'U2M', 'Z1E', 'Z1M', 'Z2E', 'Z2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
});

test('Stufen: F mit Bild, F und G ohne Taschenrechner und ohne Runden, Fachwörter ab ihrer Stufe, Vielfache von π nur auf E', () => {
  let rechner = 0, mit314 = 0;
  for (const a of kap6) {
    const alles = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
    if (a.niveau === 'F') { assert.ok(a.bild, `${a.id}: Bild fehlt`); assert.doesNotMatch(alles, /Kreisring|Mittelpunktswinkel|Kreisteil/, a.id); }
    if ('FG'.includes(a.niveau)) {
      assert.ok(!a.taschenrechner, `${a.id}: Taschenrechner auf ${a.niveau}`);
      assert.doesNotMatch(alles, /Bogenlänge|Teilfläche|^Runde |π-Taste/m, a.id);
      if (/3,14/.test(a.text)) mit314++;
    }
    if (a.niveau !== 'E') assert.doesNotMatch(alles, /\dπ|Vielfache[sn]? von π/, a.id);
    if (a.taschenrechner) rechner++;
    if (/Runde /.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    assert.doesNotMatch(alles, /Kreissektor|Sektor|Tortenstück/, a.id);
    if (a.bild) { assert.equal(a.bild.art, 'vieleck', a.id); assert.ok(!a.bild.skizze, `${a.id}: Das Bild ist maßstäblich`); }
  }
  assert.ok(rechner >= 60, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(mit314 >= 45, `nur ${mit314} Aufgaben auf F und G nennen 3,14`);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap6) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.format === 'zahl' ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('π-Taste und 3,14: Die Lösung ist mit der π-Taste gerundet, 0,1 daneben gilt, das Ergebnis mit 3,14 gilt auch', () => {
  const mit = kap6.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 45, `${mit.length} Zahlen mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    assert.match(a.text, /Runde /, a.id);
    assert.ok(a.taschenrechner, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    for (const w of a.auch ?? []) { assert.ok(Math.abs(zahl(w) - x) > 0.1, `${a.id}: „auch“ liegt in der Toleranz`); assert.equal(L.pruefeAntwort(a, String(w)).richtig, true, `${a.id}: ${w}`); }
  }
  assert.ok(mit.some((a) => a.auch?.length), 'mindestens eine Aufgabe hat ein eigenes Ergebnis für 3,14');
  // Auch in Lücken (Kontrollwerte der Heftaufgaben).
  const heft = kap6.find((a) => a.heftaufgabe && Object.values(a.luecken).some((l) => l.toleranz));
  const [name, l] = Object.entries(heft.luecken).find(([, x]) => x.toleranz);
  assert.equal(L.pruefeAntwort(heft, { ...richtigeEingabe(heft), [name]: text((zahl(l.loesung) + 0.1).toFixed(1)) }).richtig, true, heft.id);
  assert.equal(L.pruefeAntwort(heft, { ...richtigeEingabe(heft), [name]: text((zahl(l.loesung) + 0.7).toFixed(1)) }).richtig, false, heft.id);
});

test('Der Rechner des Prüfers: π, Wurzel, Quadrat, Bruchstrich, Einheiten', () => {
  assert.ok(Math.abs(rechne('2 · 3,14 · 5 cm', 3.14) - 31.4) < 1e-9);
  assert.ok(Math.abs(rechne('14π cm') - 14 * Math.PI) < 1e-9);
  assert.ok(Math.abs(rechne('(64 − 16π) cm²') - (64 - 16 * Math.PI)) < 1e-9);
  assert.ok(Math.abs(rechne('√(50 : π)') - Math.sqrt(50 / Math.PI)) < 1e-9);
  assert.ok(Math.abs(rechne('2√2') - 2 * Math.SQRT2) < 1e-9);
  assert.ok(Math.abs(rechne('22⁄7 · 14') - 44) < 1e-9);
  assert.equal(rechne('2 · r'), null);
  assert.deepEqual(kreis9Gleichungen('d = 4 cm: u = 3,14 · 4 cm = 12,56 cm.').map((g) => [g.ganz, g.ok]), [['3,14 · 4 = 12,56', true]]);
  assert.deepEqual(kreis9Gleichungen('A = 3,14 · 5² cm² = 78 cm²').map((g) => g.ok), [false]);
  assert.deepEqual(kreis9Gleichungen('π · 10² ≈ 314,2').map((g) => g.ok), [true]);
  assert.deepEqual(kreis9Gleichungen('u = 2 · π · r = π · d'), []);
});

test('Der Prüfer findet keine Mängel in den 216 Aufgaben', () => {
  for (const a of kap6) assert.deepEqual(pruefeKreis9Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet und misst nach: jede verfälschte Zahl, jede verfälschte Lücke und jedes vertauschte Paar fällt auf', () => {
  let zahlen = 0, luecken = 0, paare = 0, wahl = 0;
  const daneben = (l) => text(Math.round((zahl(l) + 0.7) * 1000) / 1000);
  for (const a of kap6) {
    if (a.format === 'zahl') { const b = structuredClone(a); b.loesung = daneben(a.loesung); assert.ok(pruefeKreis9Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) { const b = structuredClone(a); b.luecken[name].loesung = daneben(a.luecken[name].loesung); assert.ok(pruefeKreis9Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++; }
    if (a.format === 'zuordnen' && /^[rdα]|^\d+°$/.test(a.paare[0].links)) { const b = structuredClone(a); [b.paare[0].rechts, b.paare[1].rechts] = [b.paare[1].rechts, b.paare[0].rechts]; assert.ok(pruefeKreis9Aufgabe(b, fv).length > 0, a.id); paare++; }
    // Auswahl mit einem Nachweis, der rechnet oder misst: Die richtige Antwort wird vertauscht.
    if (a.format === 'auswahl' && !a.mehrfach && (a.nachweis ?? []).some((n) => ['kreis', 'figur', 'wert', 'urteil', 'anteil'].includes(n.art))) {
      const b = structuredClone(a), i = b.optionen.findIndex((o) => o.richtig), j = b.optionen.findIndex((o) => !o.richtig);
      b.optionen[i].richtig = false; b.optionen[j].richtig = true;
      assert.ok(pruefeKreis9Aufgabe(b, fv).length > 0, a.id); wahl++;
    }
  }
  assert.ok(zahlen >= 80 && luecken >= 120 && paare >= 4 && wahl >= 30, `${zahlen} Zahlen, ${luecken} Lücken, ${paare} Zuordnungen, ${wahl} Auswahlen`);
});

test('Der Prüfer misst die Bilder: Maß, Winkel, Bogen, Umfang und Flächeninhalt der Figur; Stufenregeln', () => {
  const mitBild = (f) => structuredClone(kap6.find((a) => a.bild && f(a)));
  // Maß: Der Radius im Bild wird länger, die Beschriftung bleibt.
  const m = mitBild((a) => a.bild.figuren[0].teile.length === 1 && a.bild.masse?.some((x) => x.text && x.linie));
  m.bild.figuren[0].teile[0].r *= 1.5; m.bild.masse.find((x) => x.text && x.linie).q[0] += 3;
  assert.ok(pruefeKreis9Aufgabe(m, fv).some((x) => x.includes('Maß')), 'Maß');
  // Winkel: Im Bild steht ein anderer Winkel als gezeichnet.
  const w = mitBild((a) => a.bild.winkel?.[0]?.text);
  w.bild.winkel[0].text = '77°';
  assert.ok(pruefeKreis9Aufgabe(w, fv).some((x) => x.includes('Winkel 77°')), 'Winkel');
  // Bogen: Die Länge am Bogen passt nicht zum Bild.
  const b = mitBild((a) => a.bild.boegen?.[0]?.text);
  b.bild.boegen[0].r *= 2;
  assert.ok(pruefeKreis9Aufgabe(b, fv).some((x) => x.includes('Bogen')), 'Bogen');
  // Figur: Das Rechteck wird breiter, die Lösung bleibt.
  for (const was of ['umfang', 'inhalt']) {
    const f = structuredClone(kap6.find((a) => a.format === 'zahl' && a.nachweis.some((n) => n.art === 'figur' && n.was === was) && a.bild.figuren[0].teile[0].ecken));
    for (const t of f.bild.figuren[0].teile) if (t.ecken) t.ecken = t.ecken.map(([x, y]) => [x * 2, y]);
    assert.ok(pruefeKreis9Aufgabe(f, fv).length > 0, `Figur ${was}`);
  }
  // Stufenregeln: Taschenrechner auf G, Fachwort auf F, Vielfaches von π auf M, Heftaufgabe auf G.
  const g = structuredClone(kap6.find((a) => a.niveau === 'G'));
  g.taschenrechner = true;
  assert.ok(pruefeKreis9Aufgabe(g, fv).some((x) => x.includes('Taschenrechner')), 'Taschenrechner auf G');
  const f = structuredClone(kap6.find((a) => a.niveau === 'F'));
  f.text += '\nDas ist ein Kreisring.';
  assert.ok(pruefeKreis9Aufgabe(f, fv).some((x) => x.includes('erst ab G')), 'Fachwort auf F');
  const v = structuredClone(kap6.find((a) => a.niveau === 'M' && a.format === 'auswahl'));
  v.optionen[0].text = '12π cm';
  assert.ok(pruefeKreis9Aufgabe(v, fv).some((x) => x.includes('nur auf E')), 'Vielfaches von π auf M');
  const s = structuredClone(kap6.find((a) => a.niveau === 'E'));
  s.text += '\nDas ist ein Kreissektor.';
  assert.ok(pruefeKreis9Aufgabe(s, fv).some((x) => x.includes('Kreisausschnitt')), 'Kreissektor');
});

test('Bilder: Kreisbogen und Mittelpunktswinkel kommen vor, zusammengesetzte Figuren haben Umriss und Zerlegungslinie', () => {
  const bilder = kap6.filter((a) => a.bild);
  assert.ok(bilder.length >= 110, `${bilder.length} Bilder`);
  assert.ok(bilder.filter((a) => a.bild.boegen?.length).length >= 10, 'Kreisbögen');
  assert.ok(bilder.filter((a) => a.bild.winkel?.length).length >= 20, 'Mittelpunktswinkel');
  const figuren = kap6.filter((a) => a.lernziel.startsWith('9.6.4') && a.nachweis.some((n) => n.art === 'figur'));
  assert.ok(figuren.length >= 30, `${figuren.length} gemessene Figuren`);
  for (const a of figuren.filter((x) => x.nachweis.some((n) => n.was === 'umfang'))) assert.ok(a.bild.figuren[0].umriss?.length || a.bild.figuren[0].teile.length === 1, `${a.id}: Umriss`);
});
