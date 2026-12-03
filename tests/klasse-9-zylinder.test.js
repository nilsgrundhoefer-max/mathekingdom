// Klasse 9, Kapitel 7 „Zylinder. Pyramide“ (ADR 0084): 6 Meilensteine mit 12 Lernzielen und 288 Aufgaben.
// Der Prüfer (tools/pruefe-zylinder9.mjs) rechnet jeden Zylinder, jede Pyramide und jeden zusammengesetzten Körper selbst und misst
// die Körperbilder nach. Hier: Aufbau, Heftaufgaben, Stufenregeln (π ≈ 3,14 auf F und G, Taschenrechner und Runden nur auf M und E,
// Pyramiden nach Stufe, „Mantel“ statt „Mantelfläche“, „Seitenkante“ erst ab M), jede Lösung richtig, jeder typische Fehler falsch,
// die Rundungstoleranz, und der Prüfer erkennt absichtlich verfälschte Aufgaben und Bilder.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeZylinder9Aufgabe } from '../tools/pruefe-zylinder9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const sieben = pool.kapitel[6];
const kap7 = pool.aufgaben.filter((a) => a.id.startsWith('9.7.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',');
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');

test('Kapitel 7 hat 6 Meilensteine mit 12 Lernzielen und 288 Aufgaben', () => {
  assert.equal(sieben.titel, 'Zylinder. Pyramide');
  assert.deepEqual(sieben.unterkapitel.map((x) => x.id), ['9.7.1', '9.7.2', '9.7.3', '9.7.4', '9.7.5', '9.7.6']);
  assert.equal(kap7.length, 288);
  const lernziele = sieben.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['S1', 'S2', 'O1', 'O2', 'V1', 'V2', 'P1', 'P2', 'R1', 'R2', 'K1', 'K2']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('Zwölf Heftaufgaben: S1, S2, O1, P1 auf G und M, K1 und K2 auf M und E, jede mit Kontrollwert', () => {
  const heft = kap7.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 12);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['K1E', 'K1M', 'K2E', 'K2M', 'O1G', 'O1M', 'P1G', 'P1M', 'S1G', 'S1M', 'S2G', 'S2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
});

test('Stufen: F mit Bild, F und G ohne Taschenrechner und ohne Runden, Wörter und Pyramidenformen nach Stufe', () => {
  let rechner = 0, mit314 = 0;
  for (const a of kap7) {
    const t = alles(a), stufe = L.NIVEAUS.indexOf(a.niveau);
    if (a.niveau === 'F') assert.ok(a.bild || (a.optionen ?? []).some((o) => o.bild), `${a.id}: Bild fehlt`);
    if ('FG'.includes(a.niveau)) {
      assert.ok(!a.taschenrechner, `${a.id}: Taschenrechner auf ${a.niveau}`);
      assert.doesNotMatch(a.text, /^Runde /m, a.id);
      assert.doesNotMatch(t, /Seitenkante/, a.id);
      if (/3,14/.test(a.text)) mit314++;
    }
    if (/^Runde /m.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    if (a.taschenrechner) rechner++;
    assert.doesNotMatch(t, /Mantelfläche|Kegel|Kugel/, a.id);
    // Pyramiden: F quadratisch, G auch rechteckig, M auch dreieckig, E auch sechseckig.
    const grund = [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].filter((b) => b?.form === 'pyramide').map((b) => b.grund.length);
    for (const n of grund) assert.ok(n === 4 || (n === 3 && stufe >= 2) || (n === 6 && stufe === 3), `${a.id}: Grundfläche mit ${n} Ecken auf ${a.niveau}`);
    if (stufe < 2) assert.doesNotMatch(t, /dreieckige Pyramide|Dreieckshöhe/, a.id);
    if (stufe < 3) assert.doesNotMatch(t, /Sechseck/, a.id);
  }
  assert.ok(rechner >= 60, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(mit314 >= 35, `nur ${mit314} Aufgaben auf F und G nennen 3,14`);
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
  for (const a of kap7) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.format === 'zahl' ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Runden mit Taschenrechner: 0,1 daneben gilt, auch in den Kontrollwerten der Heftaufgaben', () => {
  const mit = kap7.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 30, `${mit.length} Zahlen mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    assert.ok(a.taschenrechner, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
  }
  const heft = kap7.find((a) => a.heftaufgabe && Object.values(a.luecken).some((l) => l.toleranz));
  const [name, l] = Object.entries(heft.luecken).find(([, x]) => x.toleranz);
  assert.equal(L.pruefeAntwort(heft, { ...richtigeEingabe(heft), [name]: text((zahl(l.loesung) + 0.1).toFixed(1)) }).richtig, true, heft.id);
  assert.equal(L.pruefeAntwort(heft, { ...richtigeEingabe(heft), [name]: text((zahl(l.loesung) + 0.7).toFixed(1)) }).richtig, false, heft.id);
});

test('Der Prüfer findet keine Mängel in den 288 Aufgaben', () => {
  for (const a of kap7) assert.deepEqual(pruefeZylinder9Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet nach: jede verfälschte Zahl und jede verfälschte Lücke fällt auf', () => {
  let zahlen = 0, luecken = 0;
  const daneben = (l) => text(Math.round((zahl(l) + Math.max(0.7, Math.abs(zahl(l)) * 0.05)) * 1000) / 1000);
  for (const a of kap7) {
    if (a.format === 'zahl') { const b = structuredClone(a); b.loesung = daneben(a.loesung); assert.ok(pruefeZylinder9Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) {
      const b = structuredClone(a); b.luecken[name].loesung = daneben(a.luecken[name].loesung);
      assert.ok(pruefeZylinder9Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++;
    }
  }
  assert.ok(zahlen >= 90 && luecken >= 150, `${zahlen} Zahlen, ${luecken} Lücken`);
});

test('Der Prüfer misst die Körperbilder: Zylinder, Pyramide und Netz passen zu ihren Maßen', () => {
  // Zylinder: Der gezeichnete Körper wird höher, die Beschriftung bleibt.
  const z = structuredClone(kap7.find((a) => a.lernziel.endsWith('V1') && a.bild?.form === 'bau' && a.bild.teile.length === 1 && a.bild.teile[0].form === 'zylinder' && a.bild.masse?.some((m) => m.t.startsWith('h_K ='))));
  z.bild.teile[0].h *= 2;
  assert.ok(pruefeZylinder9Aufgabe(z, fv).length > 0, `${z.id}: Zylinder`);
  // Pyramide: Die Grundkante wird länger gezeichnet.
  const p = structuredClone(kap7.find((a) => a.bild?.form === 'pyramide' && a.bild.masse?.some((m) => m.t.startsWith('a ='))));
  p.bild.grund = p.bild.grund.map(([x, y]) => [x * 2, y * 2]);
  assert.ok(pruefeZylinder9Aufgabe(p, fv).length > 0, `${p.id}: Pyramide`);
  // Netz: Das Mantelrechteck ist nur so lang wie der Durchmesser.
  const n = structuredClone(kap7.find((a) => a.bild?.art === 'netz' && a.bild.kreise?.length === 2));
  const r = n.bild.kreise[0].r;
  n.bild.flaechen[0].ecken = n.bild.flaechen[0].ecken.map(([x, y]) => [x > 0 ? 2 * r : x, y]);
  assert.ok(pruefeZylinder9Aufgabe(n, fv).length > 0, `${n.id}: Netz`);
});

test('Der Prüfer kennt die Stufenregeln: Taschenrechner auf G, Mantelfläche, Seitenkante auf G, Heftaufgabe auf F', () => {
  const g = structuredClone(kap7.find((a) => a.niveau === 'G' && a.format === 'zahl'));
  g.taschenrechner = true;
  assert.ok(pruefeZylinder9Aufgabe(g, fv).length > 0, 'Taschenrechner auf G');
  const m = structuredClone(kap7.find((a) => a.niveau === 'M'));
  m.text += '\nBerechne die Mantelfläche.';
  assert.ok(pruefeZylinder9Aufgabe(m, fv).some((x) => x.includes('Mantelfläche')), 'Mantelfläche');
  const s = structuredClone(kap7.find((a) => a.niveau === 'G'));
  s.text += '\nMiss die Seitenkante.';
  assert.ok(pruefeZylinder9Aufgabe(s, fv).some((x) => x.includes('Seitenkante')), 'Seitenkante auf G');
  const h = structuredClone(kap7.find((a) => a.heftaufgabe && a.niveau === 'G'));
  h.niveau = 'F';
  assert.ok(pruefeZylinder9Aufgabe(h, fv).length > 0, 'Heftaufgabe auf F');
});
