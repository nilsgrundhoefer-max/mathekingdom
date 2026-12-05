// Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090): 7 Meilensteine und 2 Abstecher mit 15 Lernzielen und 360 Aufgaben.
// F und G wiederholen Klasse 8 und 9, M und E rechnen auf Prüfungsniveau. Der Prüfer (tools/pruefe-funktionen10.mjs) gibt jede Aufgabe an
// den Prüfer der Geraden (Klasse 8), der Gleichungssysteme (Klasse 8) oder der Parabeln (Klasse 9) weiter und rechnet die neuen Nachweise
// (Abstand, Steigungswinkel, Dreiecksfläche, Ungleichung, offene Aufgabe) selbst nach. Hier: Aufbau, Heftaufgaben, Stufenregeln der
// Fragerunde, jede Lösung richtig, jeder typische Fehler falsch, offene Aufgaben, Ungleichungen, und der Prüfer erkennt verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { musterLoesungen } from '../src/schueler/quadrat.js';
import { gemeinsamePunkte, pruefeOffen } from '../src/schueler/offen.js';
import { ungleichungsText } from '../src/schueler/termbilder.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';
import { pruefeFunktion10Aufgabe, ungleichungsLoesung, liesBereich } from '../tools/pruefe-funktionen10.mjs';
import { musterEingabeLgs, musterEingabe8 } from './gleichung-muster.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(10), frueher = [5, 6, 7, 8, 9].map(lies);
const index = L.indexiere(pool);
const fuenf = pool.kapitel.find((k) => k.id === '10.5');
const kap5 = pool.aufgaben.filter((a) => a.id.startsWith('10.5.'));
const fv = pool.fehlvorstellungen;
const RICHTIG = { richtig: true, fehlvorstellung: null };
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
const kopie = (a) => structuredClone(a);
const maengel = (a) => pruefeFunktion10Aufgabe(a, fv).join('\n');

test('Kapitel 5 hat 7 Meilensteine und 2 Abstecher mit 15 Lernzielen und 360 Aufgaben', () => {
  assert.equal(fuenf.titel, 'Lineare und quadratische Funktionen');
  assert.deepEqual(fuenf.unterkapitel.map((x) => x.id), ['10.5.1', '10.5.2', '10.5.3', '10.5.4', '10.5.5', '10.5.X1', '10.5.X2', '10.5.6', '10.5.7']);
  assert.equal(kap5.length, 360);
  const lernziele = fuenf.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['L1', 'L2', 'A1', 'A2', 'S1', 'S2', 'Y1', 'Y2', 'N1', 'N2', 'R1', 'U1', 'B1', 'B2', 'P1']);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel fehlt`);
    assert.ok(l.voraussetzungen.length >= 2, `${l.id}: Voraussetzungen fehlen`);
  }
  // Die Prüfungsschreibweise steht im Merkzettel der Prüfungsaufgaben.
  assert.match(lernziele.find((l) => l.id === '10.5.7-P1').merkzettel.regel, /p und q oft b und c/);
});

test('12 Heftaufgaben: L2, S2, Y2, N2, B1 und P1 je auf M und E, jede mit Kontrollwert', () => {
  const heft = kap5.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['B1E', 'B1M', 'L2E', 'L2M', 'N2E', 'N2M', 'P1E', 'P1M', 'S2E', 'S2M', 'Y2E', 'Y2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
  }
});

test('Stufen: F mit Bild, Taschenrechner ab M, Wörter nach Stufe, nie f(x) und nie „Graph“', () => {
  let rechner = 0;
  for (const a of kap5) {
    const t = alles(a), parabel = !/^10\.5\.(1|4)-/.test(a.lernziel);
    assert.equal(typeof a.taschenrechner, 'boolean', a.id);
    if (a.taschenrechner) { rechner++; assert.ok('ME'.includes(a.niveau), `${a.id}: Taschenrechner auf ${a.niveau}`); }
    if (a.niveau === 'F') assert.ok(a.bild || a.gitter || a.format === 'tabelle' || (a.optionen ?? []).some((o) => o.bild), `${a.id}: Bild fehlt`);
    if ('FG'.includes(a.niveau)) {
      assert.doesNotMatch(t, /Scheitelform|Normalform|quadratische Ergänzung|Lösungsformel|Diskriminante|Berührpunkt/, a.id);
      if (parabel) assert.doesNotMatch(t, /Schnittpunkt/, a.id);
    }
    if (parabel && 'ME'.includes(a.niveau)) assert.doesNotMatch(t, /Kreuzung/, a.id);
    if (a.niveau !== 'E') assert.doesNotMatch(t, /Berührpunkt|berührt/, a.id);
    // Die Schreibweise der Prüfung y = x² + bx + c nur in 5.6 und 5.7 auf M und E.
    if (/(?<![a\d,])x² [+−] bx/.test(t)) assert.ok(/^10\.5\.[67]-/.test(a.lernziel) && 'ME'.includes(a.niveau), a.id);
    assert.doesNotMatch(t, /\bf\(x\)|\bGraph/, a.id);
    assert.doesNotMatch(a.text, /\?/, a.id);
  }
  assert.ok(rechner >= 8, `nur ${rechner} Aufgaben mit Taschenrechner`);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'gleichung': return a.lernziel.startsWith('10.5.4') ? musterEingabeLgs(a) : musterEingabe8(a);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'loesungen': return musterLoesungen(a);
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl als falsch mit seiner Fehlvorstellung', () => {
  let geprueft = 0;
  for (const a of kap5) {
    const e = richtigeEingabe(a); if (e === null) continue;
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
    geprueft++;
    if (!['zahl', 'term'].includes(a.format)) continue;
    for (const f of a.typischeFehler ?? []) {
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
  assert.ok(geprueft >= 320, `nur ${geprueft} Aufgaben geprüft`);
});

test('Offene Aufgaben (ab M, ADR 0093): Jeder Scheitel, der alle Bedingungen erfüllt, ist richtig', () => {
  const offen = kap5.filter((a) => a.offen);
  assert.ok(offen.length >= 2, `nur ${offen.length} offene Aufgaben`);
  for (const a of offen) {
    assert.ok(['M', 'E'].includes(a.niveau), a.id);
    assert.match(a.text, /^Gib /, a.id);
    const { d, e } = a.luecken;
    assert.deepEqual(L.pruefeAntwort(a, { d: String(d.loesung), e: String(e.loesung) }), RICHTIG, a.id);
    // Ein anderer passender Scheitel zählt auch: d verschieben ändert bei waagrechten Bedingungen nichts.
    if (a.offen.bedingungen.every((b) => b.k[0] === 0 && b.k[1] === 0)) assert.equal(L.pruefeAntwort(a, { d: String(Number(String(d.loesung).replace('−', '-')) + 7), e: String(e.loesung) }).richtig, true, a.id);
    // Der Nullpunkt erfüllt die Bedingungen nicht.
    assert.equal(L.pruefeAntwort(a, { d: '0', e: '0' }).richtig, false, a.id);
  }
  assert.equal(gemeinsamePunkte(1, 0, -1, [0, 0, 0]), 2);
  assert.equal(gemeinsamePunkte(1, 0, 0, [0, 0, 0]), 1);
  assert.equal(gemeinsamePunkte(-1, 2, 4, [0, 0, 4]), 1);
  assert.equal(gemeinsamePunkte(1, -2, -1, [0, 1, 0]), 0);
  assert.equal(gemeinsamePunkte(1, 3, 2, [1, -6, 11]), -1);
  const auf = { offen: { a: 1, bedingungen: [{ k: [0, 0, 0], anzahl: 0 }], fehlvorstellung: 'diskriminante-anzahl' } };
  assert.deepEqual(pruefeOffen(auf, { d: '−2', e: '0,5' }), RICHTIG);
  assert.deepEqual(pruefeOffen(auf, { d: '1', e: '−3' }), { richtig: false, fehlvorstellung: 'diskriminante-anzahl' });
  assert.deepEqual(pruefeOffen(auf, { d: '', e: '1' }), { richtig: false, fehlvorstellung: null });
});

test('Ungleichungen: Lösung über Nullstellen und Öffnung, zwei Grenzen, Sonderfälle', () => {
  const u1 = kap5.filter((a) => kurz(a) === 'U1');
  assert.ok(u1.every((a) => a.nachweis.some((n) => n.art === 'ungleichung')));
  assert.ok(u1.some((a) => a.optionen?.some((o) => o.bild?.art === 'ungleichungsbild' && o.bild.richtung === 'zwischen')), 'Zahlengerade zwischen');
  assert.ok(u1.some((a) => a.optionen?.some((o) => o.bild?.art === 'ungleichungsbild' && o.bild.richtung === 'aussen')), 'Zahlengerade außerhalb');
  for (const id of ['ungl-eine-grenze', 'ungl-falsche-seite']) assert.ok(u1.some((a) => JSON.stringify(a).includes(id)), id);
  const f = (a, b, c) => ({ a, b, c });
  assert.deepEqual(ungleichungsLoesung(f(1, -4, 3), '<'), { art: 'zwischen', grenzen: [1, 3], rand: false });
  assert.deepEqual(ungleichungsLoesung(f(1, -4, 3), '≥'), { art: 'aussen', grenzen: [1, 3], rand: true });
  assert.deepEqual(ungleichungsLoesung(f(-1, 0, 4), '>'), { art: 'zwischen', grenzen: [-2, 2], rand: false });
  assert.deepEqual(ungleichungsLoesung(f(1, 0, 1), '<'), { art: 'keine', grenzen: [], rand: false });
  assert.deepEqual(ungleichungsLoesung(f(1, -2, 1), '>'), { art: 'ausser', grenzen: [1], rand: false });
  assert.deepEqual(liesBereich('−1 < x < 3'), { art: 'zwischen', grenzen: [-1, 3], rand: false });
  assert.deepEqual(liesBereich('x ≤ 2 oder x ≥ 5'), { art: 'aussen', grenzen: [2, 5], rand: true });
  assert.deepEqual(liesBereich('Das stimmt nicht. Die Lösung ist x < 0 oder x > 6.'), { art: 'aussen', grenzen: [0, 6], rand: false });
  assert.equal(liesBereich('Keine Zahl erfüllt die Ungleichung.').art, 'keine');
  assert.equal(liesBereich('Das stimmt.'), null);
  assert.match(ungleichungsText({ von: -3, bis: 5, grenze: -1, grenze2: 3, richtung: 'zwischen', voll: false }), /zwischen −1 und 3.*leerer Kreis/);
  assert.match(ungleichungsText({ von: -3, bis: 5, grenze: -1, grenze2: 3, richtung: 'aussen', voll: true }), /links von −1 und rechts von 3.*voller Punkt/);
});

test('Der neue Stoff kommt vor: neue Fehlvorstellungen, Abstand, Winkel, Dreiecksfläche, kein Schnittpunkt, Berührpunkt', () => {
  const text = JSON.stringify(kap5);
  for (const id of ['ungl-eine-grenze', 'ungl-falsche-seite', 'par-mitte-nullstellen', 'par-pq-aus-scheitelform', 'abstand-ohne-wurzel', 'winkel-steigung-grad']) {
    assert.ok(id in fv, id);
    assert.ok(text.includes(`"${id}"`), `${id} wird nicht benutzt`);
  }
  const arten = (art) => kap5.filter((a) => (a.nachweis ?? []).some((n) => n.art === art)).length;
  assert.ok(arten('abstand') >= 4, `${arten('abstand')} Abstände`);
  assert.ok(arten('winkel') >= 2, `${arten('winkel')} Steigungswinkel`);
  assert.ok(arten('flaeche') >= 4, `${arten('flaeche')} Dreiecksflächen`);
  assert.ok(kap5.some((a) => kurz(a) === 'N2' && a.niveau === 'M' && /keinen Schnittpunkt/.test(a.text)), 'kein Schnittpunkt zeigen');
  assert.ok(kap5.some((a) => kurz(a) === 'N2' && a.niveau === 'E' && /Berührpunkt/.test(a.text)), 'Berührpunkt');
  assert.ok(kap5.some((a) => kurz(a) === 'P1' && /halbiert|gleich große Teile/.test(a.text)), 'Halbiert die Gerade das Dreieck');
  assert.ok(kap5.some((a) => kurz(a) === 'R1' && /grafisch/.test(a.text)), 'grafisch lösen');
});

test('Der Prüfer findet im Kapitel keinen Mangel', () => {
  for (const a of kap5) assert.deepEqual(pruefeFunktion10Aufgabe(a, fv), [], a.id);
  assert.deepEqual(pruefePool(pool, frueher).fehler, []);
});

test('Der Prüfer erkennt verfälschte Aufgaben', () => {
  const finde = (bedingung, was) => { const a = kap5.find(bedingung); assert.ok(a, `keine Aufgabe für: ${was}`); return kopie(a); };
  const mit = (art) => (x) => (x.nachweis ?? []).some((n) => n.art === art);
  // Abstand ohne Wurzel.
  { const a = finde((x) => mit('abstand')(x) && x.format === 'zahl', 'abstand'); a.loesung = Number(String(a.loesung).replace(',', '.')) + 1; assert.match(maengel(a), /Nachweis abstand/); }
  // Fläche verdoppelt.
  { const a = finde((x) => mit('flaeche')(x) && x.format === 'zahl', 'flaeche'); a.loesung = Number(a.loesung) * 2; assert.match(maengel(a), /Nachweis flaeche/); }
  // Ungleichung: falsche Seite als richtig markiert.
  { const a = finde((x) => mit('ungleichung')(x) && x.format === 'auswahl' && !x.optionen[0].bild && x.optionen.length >= 3, 'ungleichung'); for (const o of a.optionen) o.richtig = !o.richtig; assert.match(maengel(a), /Nachweis ungleichung/); }
  // Offene Aufgabe: Das Beispiel verletzt eine Bedingung.
  { const a = finde((x) => x.offen, 'offen'); a.luecken.d.loesung = 0; a.luecken.e.loesung = 0; assert.match(maengel(a), /offen:/); }
  // Offene Aufgabe auf M.
  { const a = finde((x) => x.offen, 'offen G'); a.niveau = 'G'; assert.match(maengel(a), /ab M/); }
  // Regeln der Fragerunde.
  { const a = finde((x) => x.taschenrechner && x.niveau === 'M', 'TR'); a.niveau = 'G'; assert.match(maengel(a), /Taschenrechner/); }
  { const a = finde((x) => typeof x.taschenrechner === 'boolean', 'TR fehlt'); delete a.taschenrechner; assert.match(maengel(a), /taschenrechner/); }
  { const a = finde((x) => x.heftaufgabe && kurz(x) === 'P1', 'Heft'); a.lernziel = '10.5.2-A1'; assert.match(maengel(a), /Heft/); }
  { const a = finde((x) => kurz(x) === 'N2' && x.niveau === 'M' && x.format === 'auswahl', 'Kreuzung'); a.text += '\nMarkiere die Kreuzung.'; assert.match(maengel(a), /Kreuzung/); }
  { const a = finde((x) => kurz(x) === 'A1' && x.niveau === 'G', 'Schnittpunkt auf G'); a.text += '\nGib den Schnittpunkt an.'; assert.match(maengel(a), /Schnittpunkt/); }
  { const a = finde((x) => kurz(x) === 'N1' && x.niveau === 'M', 'Berührpunkt auf M'); a.text += '\nGib den Berührpunkt an.'; assert.match(maengel(a), /Berühr/); }
  { const a = finde((x) => kurz(x) === 'S2' && x.niveau === 'M' && x.format === 'zahl', 'bx + c'); a.text += '\nSchreibe y = x² + bx + c.'; assert.match(maengel(a), /bx/); }
  { const a = finde((x) => x.niveau === 'M' && kurz(x) === 'L1', 'Graph'); a.text += '\nZeichne den Graph.'; assert.match(maengel(a), /Graph/); }
});
