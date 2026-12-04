// Klasse 10, Kapitel 3 „Körper“ (ADR 0088): 8 Meilensteine und ein Abstecher mit 16 Lernzielen und 384 Aufgaben.
// Der Prüfer (tools/pruefe-koerper10.mjs) rechnet jeden Kegel, jede Kugel, jedes Prisma, jede Pyramide und jeden zusammengesetzten Körper
// selbst und misst die Bilder nach. Hier: Aufbau, Heftaufgaben, Stufenregeln (Taschenrechner und π-Taste ab F, F mit Bild und Formel im
// Auftrag, Wörter nach Stufe, „Mantel“ statt „Mantelfläche“), jede Lösung richtig, jeder typische Fehler falsch, die Rundungstoleranz
// mit dem Ergebnis für π ≈ 3,14, und der Prüfer erkennt absichtlich verfälschte Aufgaben und Bilder.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeKoerper10Aufgabe, kegelWert, kugelWert, prismaWert, koerperWert } from '../tools/pruefe-koerper10.mjs';
import { rechne } from '../tools/trig10.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const drei = pool.kapitel[2];
const kap3 = pool.aufgaben.filter((a) => a.id.startsWith('10.3.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',');
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
const nah = (x, y) => Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y));

test('Kapitel 3 hat 8 Meilensteine und einen Abstecher mit 16 Lernzielen und 384 Aufgaben', () => {
  assert.equal(drei.titel, 'Körper');
  assert.deepEqual(drei.unterkapitel.map((x) => x.id), ['10.3.1', '10.3.2', '10.3.3', '10.3.4', '10.3.X1', '10.3.5', '10.3.6', '10.3.7', '10.3.8']);
  assert.equal(kap3.length, 384);
  const lernziele = drei.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['Z1', 'Z2', 'Y1', 'Y2', 'K1', 'K2', 'V1', 'V2', 'C1', 'U1', 'U2', 'O1', 'O2', 'T1', 'T2', 'P1']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('14 Heftaufgaben: Z2, Y2, K1, V2, O2, T2 und P1 je auf M und E, jede mit Kontrollwert', () => {
  const heft = kap3.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 14);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['K1E', 'K1M', 'O2E', 'O2M', 'P1E', 'P1M', 'T2E', 'T2M', 'V2E', 'V2M', 'Y2E', 'Y2M', 'Z2E', 'Z2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
});

test('Stufen: F mit Bild und ohne Anforderungsbereich III, Taschenrechner ab F, Wörter nach Stufe', () => {
  let rechner = 0, ohne = 0;
  for (const a of kap3) {
    const t = alles(a);
    assert.equal(typeof a.taschenrechner, 'boolean', a.id);
    if (a.taschenrechner) rechner++; else ohne++;
    if (a.niveau === 'F') {
      assert.ok(a.bild || (a.optionen ?? []).some((o) => o.bild), `${a.id}: Bild fehlt`);
      assert.notEqual(a.afb, 3, a.id);
      assert.doesNotMatch(t, /Achsenschnitt/, a.id);
    }
    if ('FG'.includes(a.niveau)) {
      assert.doesNotMatch(t, /Kreisausschnitt|Mittelpunktswinkel|Öffnungswinkel|Dichte|Cavalieri(?! sind)/, a.id);
      if (a.format === 'auswahl') assert.ok(a.optionen.length <= 3, `${a.id}: mehr als 3 Antworten`);
    }
    if (/Runde/.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    assert.doesNotMatch(t, /Mantelfläche/, a.id);
    assert.doesNotMatch(a.text, /\?/, a.id);
  }
  assert.ok(rechner >= 200, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(ohne >= 60, `nur ${ohne} Aufgaben ohne Taschenrechner`);
  const fMitPi = kap3.filter((a) => a.niveau === 'F' && a.format === 'zahl' && (a.nachweis ?? []).some((n) => ['kegel', 'kugel'].includes(n.art) && 'MOV'.includes(n.was)));
  assert.ok(fMitPi.length >= 8, `${fMitPi.length} F-Aufgaben zu Kegel und Kugel mit Formel`);
  for (const a of fMitPi) assert.match(a.text, /π/, `${a.id}: Formel fehlt im Auftrag`);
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
  for (const a of kap3) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of a.format === 'zahl' ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Runden mit Taschenrechner: 0,1 daneben gilt, das Ergebnis mit π ≈ 3,14 gilt auch', () => {
  const mit = kap3.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 120, `${mit.length} Zahlen mit Toleranz`);
  let auch = 0;
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    assert.ok(a.taschenrechner, a.id);
    assert.match(a.text, /Runde/, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    if (!(a.auch ?? []).length) assert.equal(L.pruefeAntwort(a, text((x + 0.7).toFixed(1))).richtig, false, `${a.id}: 0,7 daneben`);
    for (const y of a.auch ?? []) { assert.equal(L.pruefeAntwort(a, String(y)).richtig, true, `${a.id}: ${y}`); auch++; }
  }
  assert.ok(auch >= 15, `nur ${auch} Ergebnisse mit 3,14`);
});

test('Der Prüfer findet keine Mängel in den 384 Aufgaben', () => {
  for (const a of kap3) assert.deepEqual(pruefeKoerper10Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet nach: jede verfälschte Zahl und jede verfälschte Lücke fällt auf', () => {
  let zahlen = 0, luecken = 0;
  const daneben = (l) => text(Math.round((zahl(l) + Math.max(0.7, Math.abs(zahl(l)) * 0.05)) * 1000) / 1000);
  for (const a of kap3) {
    if (a.format === 'zahl') { const b = structuredClone(a); b.loesung = daneben(a.loesung); assert.ok(pruefeKoerper10Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) {
      const b = structuredClone(a); b.luecken[name].loesung = daneben(a.luecken[name].loesung);
      assert.ok(pruefeKoerper10Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++;
    }
  }
  assert.ok(zahlen >= 150 && luecken >= 90, `${zahlen} Zahlen, ${luecken} Lücken`);
});

test('Der Prüfer rechnet Kegel, Kugel, Prisma und zusammengesetzte Körper selbst', () => {
  const P = Math.PI;
  assert.ok(nah(kegelWert({ was: 's', r: 3, h: 4 }, P), 5));
  assert.ok(nah(kegelWert({ was: 'M', r: 3, h: 4 }, P), 15 * P));
  assert.ok(nah(kegelWert({ was: 'O', r: 3, s: 5 }, P), 24 * P));
  assert.ok(nah(kegelWert({ was: 'V', d: 6, h: 4 }, P), 12 * P));
  assert.ok(nah(kegelWert({ was: 'alpha', r: 3, s: 5 }, P), 216));
  assert.ok(nah(kegelWert({ was: 'h', r: 3, V: 12 * P }, P), 4));
  assert.ok(nah(kegelWert({ was: 'oeffnung', r: 1, h: 1 }, P), 90));
  assert.ok(nah(kugelWert({ was: 'V', r: 3 }, P), 36 * P));
  assert.ok(nah(kugelWert({ was: 'O', d: 6 }, P), 36 * P));
  assert.ok(nah(kugelWert({ was: 'r', V: 36 * P }, P), 3));
  assert.ok(nah(kugelWert({ was: 'O', r: 3, halb: true, kreis: true }, P), 27 * P));
  assert.ok(nah(kugelWert({ was: 'V', r: 3, innen: 2 }, P), (4 / 3) * P * 19));
  assert.ok(nah(prismaWert({ was: 'V', grund: [[0, 0], [6, 0], [0, 8]], h: 10 }), 240));
  assert.ok(nah(prismaWert({ was: 'O', grund: [[0, 0], [6, 0], [0, 8]], h: 10 }), 288));
  assert.ok(nah(rechne('∛27 + √16'), 7));
  // Silo: Zylinder mit Halbkugel. Die Klebefläche zählt nicht, der Boden schon.
  const silo = { teile: [{ form: 'zylinder', m: [0, 0], z: 0, r: 2, h: 5 }, { form: 'halbkugel', m: [0, 0], z: 5, r: 2 }] };
  assert.ok(nah(koerperWert(silo, 'V', P), 20 * P + (16 / 3) * P));
  assert.ok(nah(koerperWert(silo, 'O', P), 4 * P + 20 * P + 8 * P));
  assert.ok(nah(koerperWert(silo, 'O', P, { ohneBoden: true }), 28 * P));
  // Würfel mit Bohrung: Zwei Kreise fehlen, die Wand der Bohrung kommt dazu.
  const loch = { teile: [{ form: 'quader', x: 0, y: 0, z: 0, a: 6, b: 6, c: 6 }, { form: 'zylinder', m: [3, 3], z: 0, r: 1, h: 6, loch: true }] };
  assert.ok(nah(koerperWert(loch, 'V', P), 216 - 6 * P));
  assert.ok(nah(koerperWert(loch, 'O', P), 216 - 2 * P + 12 * P));
  // Zylinder mit ausgefrästem Kegel.
  const rest = { teile: [{ form: 'zylinder', m: [0, 0], z: 0, r: 3, h: 4 }, { form: 'kegel', m: [0, 0], z: 0, r: 3, h: 4, kopf: true, innen: true }] };
  assert.ok(nah(koerperWert(rest, 'V', P), 24 * P));
  assert.ok(nah(koerperWert(rest, 'O', P), 9 * P + 24 * P + 15 * P));
});

test('Der Prüfer misst die Bilder: Kegel, Kugel, Bau und Kegelnetz passen zu ihren Maßen', () => {
  const k = structuredClone(kap3.find((a) => kurz(a) === 'V1' && a.bild?.form === 'bau' && a.bild.teile.length === 1 && a.bild.teile[0].form === 'kegel' && a.format === 'zahl'));
  k.bild.teile[0].h *= 2;
  assert.ok(pruefeKoerper10Aufgabe(k, fv).length > 0, `${k.id}: Kegel`);
  const u = structuredClone(kap3.find((a) => kurz(a) === 'U1' && a.bild?.teile?.[0]?.form === 'kugel' && a.bild.masse?.some((m) => /^r = \d/.test(m.t))));
  u.bild.masse = u.bild.masse.map((m) => ({ ...m, bis: [m.bis[0] * 2, m.bis[1], m.bis[2]] }));
  assert.ok(pruefeKoerper10Aufgabe(u, fv).length > 0, `${u.id}: Kugel`);
  const t = structuredClone(kap3.find((a) => kurz(a) === 'T1' && (a.nachweis ?? []).some((n) => n.art === 'koerper')));
  t.bild.teile[0].r *= 2;
  assert.ok(pruefeKoerper10Aufgabe(t, fv).length > 0, `${t.id}: Bau`);
  const n = structuredClone(kap3.find((a) => a.bild?.art === 'netz' && a.bild.sektoren?.length === 1 && a.bild.kreise?.length === 1));
  n.bild.kreise[0].r *= 0.5;
  assert.ok(pruefeKoerper10Aufgabe(n, fv).some((x) => x.includes('Bogen')), `${n.id}: Netz`);
  const p = structuredClone(kap3.find((a) => a.bild?.form === 'prisma' && a.bild.grund && a.bild.masse?.length));
  p.bild.grund = p.bild.grund.map(([x, y]) => [x * 2, y * 2]);
  assert.ok(pruefeKoerper10Aufgabe(p, fv).length > 0, `${p.id}: Prisma`);
});

test('Der Prüfer kennt die Regeln der Fragerunde', () => {
  const m = structuredClone(kap3.find((a) => a.niveau === 'M'));
  m.text += '\nBerechne die Mantelfläche.';
  assert.ok(pruefeKoerper10Aufgabe(m, fv).some((x) => x.includes('Mantelfläche')), 'Mantelfläche');
  const g = structuredClone(kap3.find((a) => a.niveau === 'G'));
  g.text += '\nBeachte die Dichte.';
  assert.ok(pruefeKoerper10Aufgabe(g, fv).some((x) => x.includes('Dichte')), 'Dichte auf G');
  const f = structuredClone(kap3.find((a) => a.niveau === 'F' && a.bild));
  delete f.bild;
  assert.ok(pruefeKoerper10Aufgabe(f, fv).some((x) => x.includes('Bild')), 'F ohne Bild');
  const fo = structuredClone(kap3.find((a) => a.niveau === 'F' && a.format === 'zahl' && (a.nachweis ?? []).some((n) => n.art === 'kegel' && n.was === 'V')));
  fo.text = fo.text.split('\n').filter((z) => !/π/.test(z)).join('\n');
  assert.ok(pruefeKoerper10Aufgabe(fo, fv).some((x) => x.includes('Formel')), 'F ohne Formel');
  const h = structuredClone(kap3.find((a) => a.heftaufgabe));
  h.lernziel = '10.3.5-U1';
  assert.ok(pruefeKoerper10Aufgabe(h, fv).some((x) => x.includes('Heftaufgaben')), 'Heftaufgabe bei U1');
  const r = structuredClone(kap3.find((a) => a.format === 'zahl' && a.toleranz));
  r.text = r.text.replace(/Runde[^\n]*/g, 'Gib das Ergebnis an.');
  assert.ok(pruefeKoerper10Aufgabe(r, fv).some((x) => x.includes('Toleranz')), 'Toleranz ohne Runde');
  const t = structuredClone(kap3.find((a) => a.taschenrechner));
  delete t.taschenrechner;
  assert.ok(pruefeKoerper10Aufgabe(t, fv).some((x) => x.includes('Taschenrechner')), 'Taschenrechner fehlt');
});
