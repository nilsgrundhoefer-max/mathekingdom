// Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089): 5 Meilensteine und ein Abstecher mit 10 Lernzielen und 240 Aufgaben.
// Der Prüfer (tools/pruefe-exponential10.mjs) rechnet Zinsen, Wachstum, Schwellen („zum ersten Mal“) und Logarithmen mit dem eigenen
// Rechner (tools/exp10.mjs) nach und liest Werte an der Wachstumskurve ab. Hier: Aufbau, Heftaufgaben, Stufenregeln (F mit Tabelle oder
// Bild, Logarithmus und n-te Wurzel erst ab M, Wörter nach Stufe, nie „Wachstumsrate“, keine Funktionsschreibweise), jede Lösung richtig,
// jeder typische Fehler falsch, die Rundungstoleranz, der Rechner selbst, und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeExp10Aufgabe, schwelleVon, folgenArt, ketteStimmt, bildMaengel } from '../tools/pruefe-exponential10.mjs';
import { rechne, runde, expGleichungen } from '../tools/exp10.mjs';
import { kurvenWert } from '../src/schueler/wachstumsbilder.js';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const vier = pool.kapitel[3];
const kap4 = pool.aufgaben.filter((a) => a.id.startsWith('10.4.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
const nah = (x, y, eps = 1e-9) => Math.abs(x - y) <= eps * Math.max(1, Math.abs(y));
const kopie = (a) => JSON.parse(JSON.stringify(a));

test('Kapitel 4 hat 5 Meilensteine und einen Abstecher mit 10 Lernzielen und 240 Aufgaben', () => {
  assert.equal(vier.titel, 'Exponentialrechnung');
  assert.deepEqual(vier.unterkapitel.map((x) => x.id), ['10.4.1', '10.4.2', '10.4.3', '10.4.4', '10.4.X1', '10.4.5']);
  assert.deepEqual(vier.unterkapitel.map((x) => x.pflicht ?? null), [null, null, 'M', 'M', null, null]);
  assert.equal(kap4.length, 240);
  const lernziele = vier.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['Z1', 'Z2', 'J1', 'J2', 'W1', 'W2', 'L1', 'L2', 'H1', 'P1']);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel fehlt`);
    assert.ok(l.voraussetzungen.length >= 2, `${l.id}: Voraussetzungen fehlen`);
  }
});

test('10 Heftaufgaben: Z2, J2, W2, L2 und P1 je auf M und E, jede mit Kontrollwert', () => {
  const heft = kap4.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['J2E', 'J2M', 'L2E', 'L2M', 'P1E', 'P1M', 'W2E', 'W2M', 'Z2E', 'Z2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
  // Bei W2 wird im Heft ein Graph gezeichnet (Fragerunde Frage 12).
  for (const a of heft.filter((x) => kurz(x) === 'W2')) assert.match(a.text, /[Zz]eichne/, a.id);
});

test('Stufen: F mit Tabelle oder Bild, Logarithmus und n-te Wurzel erst ab M, Wörter nach Stufe', () => {
  let rechner = 0, ohne = 0;
  for (const a of kap4) {
    const t = alles(a);
    assert.equal(typeof a.taschenrechner, 'boolean', a.id);
    if (a.taschenrechner) rechner++; else ohne++;
    if (a.niveau === 'F') {
      assert.ok(a.bild || a.format === 'tabelle', `${a.id}: Tabelle oder Bild fehlt`);
      assert.notEqual(a.afb, 3, a.id);
      assert.doesNotMatch(t, /Abnahmefaktor|Anfangsbestand|lineares Wachstum|Exponentialgleichung/, a.id);
    }
    if ('FG'.includes(a.niveau)) {
      assert.doesNotMatch(t, /Logarithmus|log[₀-₉(]|[⁰¹²³⁴⁵⁶⁷⁸⁹]√/, a.id);
      if (a.format === 'auswahl') assert.ok(a.optionen.length <= 3, `${a.id}: mehr als 3 Antworten`);
    }
    if (a.format === 'auswahl') assert.ok(a.optionen.length <= { F: 3, G: 3, M: 4, E: 5 }[a.niveau], `${a.id}: zu viele Antworten`);
    if (/\bRunde\b/.test(a.text)) assert.ok(a.taschenrechner, `${a.id}: Runden ohne Taschenrechner`);
    assert.doesNotMatch(t, /Wachstumsrate|Halbwertszeit|Hochzahl|Grundzahl/, a.id);
    assert.doesNotMatch(t, /\b[fBN]\((?:x|t|n)\)/, `${a.id}: Funktionsschreibweise`);
    assert.doesNotMatch(a.text, /\?/, a.id);
  }
  assert.ok(rechner >= 90, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(ohne >= 90, `nur ${ohne} Aufgaben ohne Taschenrechner`);
  // Der Logarithmus kommt ab M wirklich vor, und zwar in 4.4, im Abstecher und in den Sachaufgaben.
  for (const lz of ['L1', 'L2', 'H1']) for (const n of ['M', 'E']) assert.ok(kap4.some((a) => kurz(a) === lz && a.niveau === n && /log[₀-₉(]/.test(JSON.stringify(a.nachweis) + alles(a))), `${lz} ${n} ohne Logarithmus`);
});

test('Bilder: Wachstumskurve, Wertetabelle und Säulendiagramm; jede Kurve bleibt im Bild', () => {
  const arten = new Map();
  for (const a of kap4.filter((x) => x.bild)) {
    arten.set(a.bild.art, (arten.get(a.bild.art) ?? 0) + 1);
    assert.deepEqual(bildMaengel(a.bild), [], a.id);
  }
  assert.deepEqual([...arten.keys()].sort(), ['saeulen', 'wachstum', 'wertetabellen']);
  assert.ok(arten.get('wachstum') >= 10, `nur ${arten.get('wachstum')} Wachstumskurven`);
  assert.ok(arten.get('saeulen') >= 6, `nur ${arten.get('saeulen')} Säulendiagramme`);
  // Auf M und E steht das Säulendiagramm in den langen Prüfungsaufgaben (wie Prüfung 2023, A2 Nr. 6).
  assert.ok(kap4.some((a) => kurz(a) === 'P1' && a.niveau === 'M' && a.bild?.art === 'saeulen' && Object.keys(a.luecken ?? {}).length === 3));
  assert.deepEqual(bildMaengel({ art: 'wachstum', x: { name: 'Zeit', max: 4 }, y: { name: 'Anzahl', max: 100, schritt: 25 }, kurven: [{ b0: 100, q: 2 }], punkte: [{ x: 3 }] }), ['der Punkt bei 3 liegt nicht im Bild']);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': case 'dezimal': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap4) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of ['zahl', 'dezimal'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
    for (const x of [...(a.typischeFehler ?? []), ...Object.values(a.luecken ?? {}).flatMap((l) => l.typischeFehler ?? []), ...(a.optionen ?? []).filter((o) => o.fehlvorstellung)]) assert.ok(x.fehlvorstellung in fv, `${a.id}: ${x.fehlvorstellung}`);
  }
});

test('„Runde …“: eine Einheit der letzten Stelle daneben gilt, deutlich daneben nicht', () => {
  let n = 0;
  for (const a of kap4.filter((x) => ['zahl', 'dezimal'].includes(x.format) && x.toleranz)) {
    n++;
    assert.match(a.text, /\bRunde\b/, a.id);
    const x = rechne(String(a.loesung)), t = (d) => String(runde(x + d * a.toleranz, 2)).replace('.', ',');
    assert.equal(L.pruefeAntwort(a, t(1)).richtig, true, `${a.id}: +1`);
    assert.equal(L.pruefeAntwort(a, t(-1)).richtig, true, `${a.id}: −1`);
    assert.equal(L.pruefeAntwort(a, t(3)).richtig, false, `${a.id}: +3`);
  }
  assert.ok(n >= 40, `nur ${n} gerundete Zahlaufgaben`);
});

test('Der neue Stoff kommt vor: jede neue Fehlvorstellung, Schwellen, Ablesen an der Kurve, linear oder exponentiell', () => {
  const benutzt = new Set(kap4.flatMap((a) => [...(a.typischeFehler ?? []), ...Object.values(a.luecken ?? {}).flatMap((l) => l.typischeFehler ?? []), ...(a.optionen ?? [])].map((x) => x.fehlvorstellung)));
  for (const id of ['exp-linear-gerechnet', 'exp-abnahme-faktor', 'exp-mal-n', 'exp-rueckwaerts-mal', 'exp-wurzel-geteilt', 'exp-schwelle-abgerundet', 'log-vertauscht', 'log-geteilt', 'log-basis-wert', 'halbwert-linear', 'verdopplung-hundert-durch-p', 'linear-exponentiell-verwechselt']) {
    assert.ok(id in fv, id);
    assert.ok(benutzt.has(id), `${id} wird nicht benutzt`);
  }
  const arten = (art) => kap4.filter((a) => (a.nachweis ?? []).some((n) => n.art === art)).length;
  assert.ok(arten('schwelle') >= 15, `${arten('schwelle')} Schwellen`);
  assert.ok(arten('ablesen') >= 6, `${arten('ablesen')} Ableseaufgaben`);
  assert.ok(arten('art') >= 4, `${arten('art')} Aufgaben „linear oder exponentiell“`);
  assert.ok(arten('urteil') >= 15, `${arten('urteil')} Fehlersuchen`);
});

test('Der Rechner liest Potenzen, Wurzeln und Logarithmen', () => {
  assert.ok(nah(rechne('614 · 1,1225⁵'), 614 * 1.1225 ** 5));
  assert.ok(nah(rechne('12 000 · 1,03¹⁰'), 12000 * 1.03 ** 10));
  assert.ok(nah(rechne('2⁻³'), 0.125));
  assert.ok(nah(rechne('0,5²⁰⁄⁸'), 0.5 ** 2.5));
  assert.ok(nah(rechne('⁵√32'), 2));
  assert.ok(nah(rechne('(⁴√(2431,01 : 2000) − 1) · 100'), ((2431.01 / 2000) ** 0.25 - 1) * 100));
  assert.ok(nah(rechne('∛27 + √16'), 7));
  assert.ok(nah(rechne('log₂(8)'), 3));
  assert.ok(nah(rechne('log(1000)'), 3));
  assert.ok(nah(rechne('log(2) : log(1,05)'), Math.log(2) / Math.log(1.05)));
  assert.ok(nah(rechne('log₂(0,5)'), -1));
  for (const t of ['log(0)', 'log₁(5)', '√(−4)', '2 +', 'x²', 'log 8', '']) assert.ok(Number.isNaN(rechne(t)), t);
  assert.equal(runde(2318.545, 2), 2318.55);
  assert.equal(runde(0.125, 2), 0.13);
});

test('Gleichungen in Texten: gelesen, mit Einheiten, „≈“ auf die Stellen der rechten Seite', () => {
  const eine = (t) => expGleichungen(t).map((g) => g.ok);
  assert.deepEqual(eine('K₅ = 2000 · 1,03⁵ ≈ 2318,55 €'), [true]);
  assert.deepEqual(eine('Zinsen: 800 · 3 : 100 = 24 €'), [true]);
  assert.deepEqual(eine('n = log(1,5) : log(1,05) ≈ 8,3'), [true]);
  assert.deepEqual(eine('n = log(1,5) : log(1,05) ≈ 8,5'), [false]);
  assert.deepEqual(eine('500 · 1,2³ = 860'), [false]);
  assert.deepEqual(eine('2ⁿ = 32'), []);
  assert.deepEqual(eine('4 · 1,5ⁿ − 10 = 50'), []);
  assert.equal(ketteStimmt('100 · 0,5 · 0,5 = 25'), true);
  assert.equal(ketteStimmt('1,02³⁵ ≈ 2,0'), true);
  assert.equal(ketteStimmt('1,02³⁵ = 2'), false);
  // Merkzettel: Jede Rechnung im Beispiel stimmt.
  for (const l of vier.unterkapitel.flatMap((u) => u.lernziele)) for (const g of expGleichungen(l.merkzettel.beispiel)) assert.ok(g.ok, `${l.id}: ${g.ganz}`);
});

test('Schwelle, Art einer Folge und Kurvenwert', () => {
  assert.equal(schwelleVon(1000, 1.05, 1500), 9);
  assert.equal(schwelleVon(100, 2, 800), 3);
  assert.equal(schwelleVon(100, 2, 800, true), 4);
  assert.equal(schwelleVon(800, 0.5, 100), 3);
  assert.equal(schwelleVon(800, 0.5, 100, true), 4);
  assert.equal(schwelleVon(100, 1.1, 200), 8);
  assert.equal(folgenArt([100, 150, 200, 250]), 'linear');
  assert.equal(folgenArt([200, 300, 450, 675]), 'exponentiell');
  assert.equal(folgenArt([800, 600, 450, 337.5]), 'exponentiell');
  assert.equal(folgenArt([1, 4, 9, 16]), 'keins');
  assert.equal(kurvenWert({ b0: 100, q: 2 }, 3), 800);
  assert.equal(kurvenWert({ b0: 400, d: 100 }, 3), 700);
});

test('Der Prüfer findet im Kapitel keinen Mangel und erkennt verfälschte Aufgaben', () => {
  for (const a of kap4) assert.deepEqual(pruefeExp10Aufgabe(a, fv), [], a.id);
  const finde = (bedingung, was) => { const a = kap4.find(bedingung); assert.ok(a, `keine Aufgabe für: ${was}`); return kopie(a); };
  const maengel = (a) => pruefeExp10Aufgabe(a, fv).join('\n');
  // Falsche Lösung bei einem Wert.
  { const a = finde((x) => x.format === 'zahl' && x.nachweis.some((n) => n.art === 'wert') && typeof x.loesung === 'number', 'wert'); a.loesung += 1; assert.match(maengel(a), /Nachweis wert/); }
  // „Zum ersten Mal“ abgerundet.
  { const a = finde((x) => x.format === 'zahl' && x.nachweis.some((n) => n.art === 'schwelle'), 'schwelle'); a.loesung -= 1; assert.match(maengel(a), /Nachweis schwelle/); }
  // An der Kurve falsch abgelesen.
  { const a = finde((x) => x.format === 'zahl' && x.nachweis.some((n) => n.art === 'ablesen'), 'ablesen'); a.loesung += 1; assert.match(maengel(a), /Nachweis ablesen/); }
  // Urteil vertauscht.
  { const a = finde((x) => x.nachweis.some((n) => n.art === 'urteil'), 'urteil'); for (const o of a.optionen) o.richtig = o.text === 'Stimmt.'; assert.match(maengel(a), /Nachweis urteil/); }
  // Linear und exponentiell vertauscht.
  { const a = finde((x) => x.nachweis.some((n) => n.art === 'art' && !n.nurWerte) && x.format === 'auswahl', 'art'); for (const o of a.optionen) o.richtig = !o.richtig; assert.match(maengel(a), /Nachweis art/); }
  // Lücke falsch.
  { const a = finde((x) => x.format === 'tabelle' && x.nachweis.some((n) => n.art === 'rechnung'), 'tabelle'); const k = Object.keys(a.luecken)[0]; a.luecken[k].loesung = rechne(String(a.luecken[k].loesung)) + 1; assert.match(maengel(a), /Nachweis rechnung stimmt nicht/); }
  // Regeln der Fragerunde.
  { const a = finde((x) => x.niveau === 'G' && x.format === 'zahl', 'G'); a.text += '\nNutze den Logarithmus.'; assert.match(maengel(a), /erst ab M/); }
  { const a = finde((x) => x.niveau === 'M', 'M'); a.text = a.text.replace(/$/, '\nDie Wachstumsrate ist groß.'); assert.match(maengel(a), /Wachstumsrate/); }
  { const a = finde((x) => x.niveau === 'F' && x.bild && x.format !== 'tabelle', 'F'); delete a.bild; assert.match(maengel(a), /Tabelle oder ein Bild/); }
  { const a = finde((x) => x.toleranz, 'Runde'); a.taschenrechner = false; assert.match(maengel(a), /nur mit Taschenrechner/); }
  { const a = finde((x) => x.toleranz, 'Toleranz'); delete a.toleranz; assert.match(maengel(a), /gehört eine Toleranz/); }
  { const a = finde((x) => x.heftaufgabe, 'Heft'); a.text = a.text.replace(/Kontrollwert/g, 'Wert'); assert.match(maengel(a), /Kontrollwert/); }
  { const a = finde((x) => x.format === 'zahl' && x.niveau === 'M', 'Funktion'); a.text += '\nEs gilt f(x) = 2.'; assert.match(maengel(a), /Funktionsschreibweise/); }
  { const a = finde((x) => x.bild?.art === 'wachstum', 'Bild'); a.bild.kurven[0].b0 = a.bild.y.max * 2; assert.match(maengel(a), /Bild:/); }
  { const a = finde((x) => x.format === 'zahl', 'Fehlvorstellung'); a.typischeFehler = [{ wert: 123456, fehlvorstellung: 'gibt-es-nicht' }]; assert.match(maengel(a), /unbekannte Fehlvorstellung/); }
});
