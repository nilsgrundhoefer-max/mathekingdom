// Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082): 7 Meilensteine und 1 Abstecher mit 15 Lernzielen und 360 Aufgaben.
// Der Prüfer (tools/pruefe-parabeln9.mjs) rechnet jede Parabel nach. Hier: Aufbau, Heftaufgaben, Stufenregeln der Fragerunde
// (F mit Bild und a = 1 bis auf 9.5.2, Taschenrechner nur in 9.5.7 auf M und E, nie f(x)), jede Lösung richtig, jeder typische Fehler
// falsch, die Rundungstoleranz, und der Prüfer erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { musterLoesungen } from '../src/schueler/quadrat.js';
import { pruefeParabel9Aufgabe, aussageStimmt, fn } from '../tools/pruefe-parabeln9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const fuenf = pool.kapitel[4];
const kap5 = pool.aufgaben.filter((a) => a.id.startsWith('9.5.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',').replace('-', '−');
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})].join('\n');

test('Kapitel 5 hat 7 Meilensteine und 1 Abstecher mit 15 Lernzielen und 360 Aufgaben', () => {
  assert.equal(fuenf.titel, 'Quadratische Funktionen');
  assert.deepEqual(fuenf.unterkapitel.map((x) => x.id), ['9.5.1', '9.5.2', '9.5.3', '9.5.4', '9.5.X1', '9.5.5', '9.5.6', '9.5.7']);
  assert.ok(fuenf.unterkapitel.find((u) => u.id === '9.5.X1').extra);
  assert.equal(kap5.length, 360);
  const lernziele = fuenf.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['P1', 'P2', 'A1', 'A2', 'S1', 'S2', 'N1', 'N2', 'V1', 'Z1', 'Z2', 'K1', 'K2', 'D1', 'D2']);
  for (const l of lernziele) assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
});

test('14 Heftaufgaben, je eine auf M und E in S2, N1, Z1, Z2, K1, D1 und D2, jede mit Kontrollwert', () => {
  const heft = kap5.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${a.lernziel.split('-')[1]}${a.niveau}`).sort(), ['D1E', 'D1M', 'D2E', 'D2M', 'K1E', 'K1M', 'N1E', 'N1M', 'S2E', 'S2M', 'Z1E', 'Z1M', 'Z2E', 'Z2M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
  }
});

test('Stufen: F mit Bild, ganze Zahlen auf F und G, Taschenrechner nur in 9.5.7 auf M und E, nie f(x), Schnittpunkt erst ab M', () => {
  for (const a of kap5) {
    const t = alles(a);
    if (a.niveau === 'F') {
      assert.ok(a.bild || a.gitter || (a.optionen ?? []).some((o) => o.bild), `${a.id}: Bild fehlt`);
      assert.notEqual(a.afb, 3, a.id);
      assert.doesNotMatch(t, /\d,\d/, `${a.id}: Dezimalzahl auf F`);
    }
    if ('FG'.includes(a.niveau)) {
      assert.doesNotMatch(t, /Schnittpunkt|Scheitelform|Normalform|Lösungsformel|Diskriminante|Modellgrenzen/, a.id);
      const lsg = [...(a.format === 'zahl' ? [a.loesung] : []), ...Object.values(a.luecken ?? {}).map((l) => l.loesung), ...(a.loesungen ?? [])].map(String);
      for (const x of lsg) assert.match(x, /^[−-]?\d+$/, a.id);
    }
    if (a.taschenrechner) assert.ok(a.lernziel.startsWith('9.5.7-') && 'ME'.includes(a.niveau), a.id);
    assert.doesNotMatch(t, /\bf\(x\)/, a.id);
  }
  assert.ok(kap5.filter((a) => a.taschenrechner).length >= 5);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'term': return a.loesung;
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'loesungen': return musterLoesungen(a);
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap5.filter((x) => x.format !== 'gitter')) {
    const e = L.pruefeAntwort(a, richtigeEingabe(a));
    assert.equal(e.richtig, true, a.id);
    for (const f of ['zahl', 'term'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Schnittpunkte und Nullstellen: Reihenfolge egal, ein vergessener Wert ist ein typischer Fehler', () => {
  const s = kap5.find((a) => a.format === 'loesungen' && a.was === 'schnittpunkt' && a.loesungen.length === 2);
  assert.deepEqual(L.pruefeAntwort(s, { anzahl: 2, werte: [s.loesungen[1], s.loesungen[0]] }), RICHTIG, s.id);
  assert.equal(L.pruefeAntwort(s, { anzahl: 1, werte: [s.loesungen[0]] }).richtig, false, s.id);
  const n = kap5.find((a) => a.format === 'loesungen' && a.was === 'nullstelle' && a.loesungen.length === 2);
  assert.deepEqual(L.pruefeAntwort(n, { anzahl: 2, werte: [n.loesungen[1], n.loesungen[0]] }), RICHTIG, n.id);
});

test('Rundungstoleranz in 9.5.7: 0,1 daneben gilt als richtig, 0,2 daneben nicht', () => {
  const mit = kap5.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 2, `${mit.length} mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.toleranz, 0.1, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    for (const d of [0.2, -0.2]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, false, `${a.id}: ${d}`);
  }
});

test('Der Prüfer findet keine Mängel in den 360 Aufgaben', () => {
  for (const a of kap5) assert.deepEqual(pruefeParabel9Aufgabe(a, pool.fehlvorstellungen), [], a.id);
});

test('Der Prüfer rechnet nach: Scheitel, Wert, Nullstellen, Schnittpunkte, Bild, Bildkarte, Zeichnen, Stufenregeln', () => {
  const fv = pool.fehlvorstellungen;
  const mit = (art, filter = () => true) => structuredClone(kap5.find((a) => (a.nachweis ?? []).some((n) => n.art === art) && filter(a)));
  const meldet = (a, wort) => pruefeParabel9Aufgabe(a, fv).some((x) => x.includes(wort));
  // Scheitel in der Lücke um 1 verschoben.
  const s = mit('scheitel', (a) => a.nachweis.some((n) => n.lx));
  const n = s.nachweis.find((x) => x.lx);
  s.luecken[n.lx].loesung = zahl(s.luecken[n.lx].loesung) + 1;
  assert.ok(meldet(s, 'scheitel'), 'scheitel');
  // Wert: Die Lösung ist um 1 zu groß.
  const w = mit('wert', (a) => a.format === 'zahl' && a.nachweis.some((x) => x.ziel === 'loesung'));
  w.loesung = text(zahl(w.loesung) + 1);
  assert.ok(meldet(w, 'Nachweis wert'), 'wert');
  // Nullstellen: Eine Nullstelle mit falschem Vorzeichen.
  const z = mit('nullst', (a) => a.format === 'loesungen' && a.loesungen.length === 2 && a.loesungen.every((x) => zahl(x) !== 0));
  z.loesungen = [text(-zahl(z.loesungen[0])), z.loesungen[1]];
  assert.ok(meldet(z, 'nullst'), 'nullst');
  // Schnittpunkte: Der Nachweis nennt einen Punkt, der auf keiner Linie liegt.
  const k = mit('schnitt', (a) => a.format === 'loesungen');
  k.nachweis.find((x) => x.art === 'schnitt').punkte[0][1] = '99';
  assert.ok(meldet(k, 'schnitt'), 'schnitt');
  // Bild: Die Parabel im Bild ist um 1 nach oben gerückt.
  const b = mit('bild', (a) => a.bild?.parabeln?.length === 1);
  b.bild.parabeln[0].e += 1;
  assert.ok(meldet(b, 'Nachweis bild'), 'bild');
  // Bildkarte: Die richtige Karte zeigt eine andere Parabel.
  const c = mit('karte');
  c.optionen.find((o) => o.richtig).bild.parabeln[0].d += 1;
  assert.ok(meldet(c, 'Nachweis karte'), 'karte');
  // Zeichnen: Ein Punkt des Beispiels liegt neben der Parabel.
  const g = mit('zeichnen');
  g.beispiel[0] = [g.beispiel[0][0], g.beispiel[0][1] + 1];
  assert.ok(meldet(g, 'Nachweis zeichnen'), 'zeichnen');
  // Stufenregeln: Taschenrechner auf G, f(x) im Text, Heftaufgabe auf F.
  const t = structuredClone(kap5.find((a) => a.niveau === 'G'));
  t.taschenrechner = true;
  assert.ok(meldet(t, 'Taschenrechner'), 'Taschenrechner auf G');
  const f = structuredClone(kap5.find((a) => a.niveau === 'F'));
  f.text += '\nDie Funktion heißt f(x) = x².';
  assert.ok(meldet(f, 'f(x)'), 'f(x)');
  const h = structuredClone(kap5.find((a) => a.niveau === 'F'));
  h.heftaufgabe = true;
  assert.ok(meldet(h, 'Heftaufgaben'), 'Heft auf F');
});

test('Aussagen über Parabeln werden nachgerechnet', () => {
  const f = fn('(x − 2)² − 1');
  assert.equal(aussageStimmt('Sie hat zwei Nullstellen.', f), true);
  assert.equal(aussageStimmt('Ihr Scheitelpunkt ist S(2|−1).', f), true);
  assert.equal(aussageStimmt('Ihr Scheitelpunkt ist S(−2|−1).', f), false);
  assert.equal(aussageStimmt('Sie geht durch den Punkt (3|0).', f), true);
  assert.equal(aussageStimmt('Die Parabel zu y = x² − 6x + 9 berührt die x-Achse.', null), true);
  assert.equal(aussageStimmt('Die Parabeln zu y = x² + 2 und y = x² − 2 haben einen gemeinsamen Punkt.', null), false);
  assert.equal(aussageStimmt('Jede Parabel y = ax² geht durch den Punkt (1|a).', null), 'allgemein');
});
