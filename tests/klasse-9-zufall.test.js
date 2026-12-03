// Klasse 9, Kapitel 8 „Zufall und Wahrscheinlichkeit“ (ADR 0085): 4 Meilensteine mit 8 Lernzielen und 192 Aufgaben.
// Der Prüfer (tools/pruefe-zufall9.mjs) rechnet jede Wahrscheinlichkeit genau mit Brüchen nach und prüft die Baumdiagramme.
// Hier: Aufbau, Pflicht ab M für 8.3, Heftaufgaben, Stufenregeln (gekürzter Bruch auf F und G, Taschenrechner ab M, Runden nur auf E,
// Ā und „ohne Zurücklegen“ ab M, P(…) ab G, nie Urne, Fakultät oder Lotto), jede Lösung richtig, jeder typische Fehler falsch,
// ungekürzt ist „fast richtig“, und der Prüfer erkennt absichtlich verfälschte Aufgaben und Bäume.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeZufall9Aufgabe, rechneQ, zufall9Gleichungen } from '../tools/pruefe-zufall9.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const acht = pool.kapitel[7];
const kap8 = pool.aufgaben.filter((a) => a.id.startsWith('9.8.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const text = (x) => String(x).replace('.', ',');
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const alles = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat()].join('\n');

test('Kapitel 8 hat 4 Meilensteine mit 8 Lernzielen und 192 Aufgaben; 8.3 ist Pflicht ab M', () => {
  assert.equal(acht.titel, 'Zufall und Wahrscheinlichkeit');
  assert.deepEqual(acht.unterkapitel.map((x) => x.id), ['9.8.1', '9.8.2', '9.8.3', '9.8.4']);
  assert.deepEqual(acht.unterkapitel.map((x) => x.pflicht ?? null), [null, null, 'M', null]);
  assert.ok(acht.unterkapitel.every((x) => !x.extra && !x.ab));
  assert.equal(kap8.length, 192);
  const lernziele = acht.unterkapitel.flatMap((x) => x.lernziele);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), ['Z1', 'Z2', 'P1', 'P2', 'N1', 'N2', 'S1', 'S2']);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel.beispiel, `${l.id}: Merkzettel`);
    assert.ok(l.voraussetzungen.length, `${l.id}: Voraussetzungen`);
  }
});

test('Zehn Heftaufgaben: Z1, P1, P2, N2 und S2 auf M und E, jede mit Kontrollwert', () => {
  const heft = kap8.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), ['N2E', 'N2M', 'P1E', 'P1M', 'P2E', 'P2M', 'S2E', 'S2M', 'Z1E', 'Z1M']);
  for (const a of heft) {
    assert.match(a.text, /^Im Heft:/, a.id);
    assert.match(a.text, /Kontrollwert/, a.id);
    assert.equal(a.format, 'luecken', a.id);
  }
});

test('Stufen: F mit Bild oder Tabelle, Brüche auf F und G, Taschenrechner ab M, Runden nur auf E, Wörter nach Stufe', () => {
  let brueche = 0, rechner = 0, gerundet = 0, baeume = 0;
  for (const a of kap8) {
    const t = alles(a), stufe = L.NIVEAUS.indexOf(a.niveau);
    if (a.niveau === 'F') { assert.ok(a.bild || a.daten, `${a.id}: Bild oder Tabelle fehlt`); assert.notEqual(a.afb, 3, a.id); }
    if (stufe <= 1) {
      assert.ok(!a.taschenrechner, `${a.id}: Taschenrechner auf ${a.niveau}`);
      assert.doesNotMatch(t, /Ā|ohne Zurücklegen/, a.id);
      if (a.format === 'bruch') brueche++;
    }
    if (stufe === 0) assert.doesNotMatch(t, /P\(|Produktregel|Summenregel/, a.id);
    if (/Runde /.test(a.text)) { assert.equal(a.niveau, 'E', a.id); assert.ok(a.taschenrechner, a.id); gerundet++; }
    if (a.taschenrechner) rechner++;
    if (a.bild?.art === 'baum') baeume++;
    assert.doesNotMatch(t, /Urne|Fakultät|Lotto|Binomial|\d!|Pfadmultiplikationsregel|P\(E\)/, a.id);
  }
  assert.ok(brueche >= 30, `nur ${brueche} Brüche auf F und G`);
  assert.ok(rechner >= 25, `nur ${rechner} Aufgaben mit Taschenrechner`);
  assert.ok(gerundet >= 6, `nur ${gerundet} gerundete Aufgaben`);
  assert.ok(baeume >= 30, `nur ${baeume} Baumdiagramme`);
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': case 'bruch': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: throw new Error(a.format);
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  for (const a of kap8) {
    assert.deepEqual(L.pruefeAntwort(a, richtigeEingabe(a)), RICHTIG, a.id);
    for (const f of ['zahl', 'bruch'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      const e = L.pruefeAntwort(a, String(f.wert));
      assert.equal(e.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(e.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
});

test('Brüche: Ungekürzt ist „fast richtig“ und kostet keinen Versuch', () => {
  const brueche = kap8.filter((a) => a.format === 'bruch' && a.loesung.includes('⁄'));
  assert.ok(brueche.length >= 40, `${brueche.length} Brüche`);
  for (const a of brueche) {
    const [z, n] = a.loesung.split('⁄').map(Number);
    const e = L.pruefeAntwort(a, `${3 * z}⁄${3 * n}`);
    assert.equal(e.richtig, false, a.id);
    assert.equal(e.nachbessern, 'kuerzen', a.id);
  }
});

test('Runden auf E: 0,1 daneben gilt, 0,3 daneben nicht', () => {
  const mit = kap8.filter((a) => a.format === 'zahl' && a.toleranz);
  assert.ok(mit.length >= 6, `${mit.length} Zahlen mit Toleranz`);
  for (const a of mit) {
    const x = zahl(a.loesung);
    assert.equal(a.niveau, 'E', a.id);
    assert.equal(a.toleranz, 0.1, a.id);
    for (const d of [0.1, -0.1]) assert.equal(L.pruefeAntwort(a, text((x + d).toFixed(1))).richtig, true, `${a.id}: ${d}`);
    assert.equal(L.pruefeAntwort(a, text((x + 0.3).toFixed(1))).richtig, false, a.id);
  }
});

test('Der Prüfer findet keine Mängel in den 192 Aufgaben', () => {
  for (const a of kap8) assert.deepEqual(pruefeZufall9Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet genau mit Brüchen und Prozent', () => {
  assert.deepEqual(rechneQ('1 − 5⁄6 · 5⁄6'), { z: 11n, n: 36n });
  assert.deepEqual(rechneQ('(30 + 130) : (50 + 250)'), { z: 8n, n: 15n });
  assert.deepEqual(rechneQ('35 % · 24000'), { z: 8400n, n: 1n });
  assert.deepEqual(zufall9Gleichungen('3⁄5 · 2⁄4 = 3⁄10 und 2 · 3 = 7').map((g) => g.ok), [true, false]);
});

test('Der Prüfer rechnet nach: jede verfälschte Lösung, Lücke und richtige Antwort fällt auf', () => {
  let zahlen = 0, luecken = 0, auswahl = 0;
  const daneben = (l) => (String(l).includes('⁄') ? String(l).replace(/^(\d+)/, (z) => String(Number(z) + 1)) : text(Math.round((zahl(l) + Math.max(1, Math.abs(zahl(l)) * 0.05)) * 1000) / 1000));
  for (const a of kap8) {
    if (['zahl', 'bruch'].includes(a.format)) { const b = structuredClone(a); b.loesung = daneben(a.loesung); assert.ok(pruefeZufall9Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) {
      const b = structuredClone(a); b.luecken[name].loesung = daneben(a.luecken[name].loesung);
      assert.ok(pruefeZufall9Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++;
    }
    // Auswahl mit einem Nachweis, der rechnet oder liest: eine falsche Antwort als richtig markiert, fällt auf.
    if (a.format === 'auswahl' && !a.mehrfach && (a.nachweis ?? []).some((n) => !['frei', 'rechnung'].includes(n.art))) {
      const b = structuredClone(a), i = b.optionen.findIndex((o) => o.richtig);
      b.optionen[i].richtig = false; b.optionen[(i + 1) % b.optionen.length].richtig = true;
      assert.ok(pruefeZufall9Aufgabe(b, fv).length > 0, `${a.id} Auswahl`); auswahl++;
    }
  }
  assert.ok(zahlen >= 80 && luecken >= 40 && auswahl >= 25, `${zahlen} Lösungen, ${luecken} Lücken, ${auswahl} Auswahlen`);
});

test('Der Prüfer prüft die Bäume: Äste ergeben 1, Werte am Ende sind die Produkte, markierte Pfade gibt es', () => {
  const baeume = kap8.filter((a) => a.bild?.art === 'baum');
  let aeste = 0, werte = 0, markiert = 0;
  for (const a of baeume) {
    const erster = a.bild.aeste[0];
    if (typeof erster.p === 'string') { const b = structuredClone(a); b.bild.aeste[0].p = '1⁄99'; assert.ok(pruefeZufall9Aufgabe(b, fv).some((x) => /Baum|pfad|Pfad/.test(x)), `${a.id}: Ast`); aeste++; }
    if (a.bild.werte) { const b = structuredClone(a), k = Object.keys(b.bild.werte)[0]; b.bild.werte[k] = '1⁄99'; assert.ok(pruefeZufall9Aufgabe(b, fv).some((x) => /Wert/.test(x)), `${a.id}: Wert`); werte++; }
    if (a.bild.markiert?.length) { const b = structuredClone(a); b.bild.markiert = ['X-Y']; assert.ok(pruefeZufall9Aufgabe(b, fv).length > 0, `${a.id}: markiert`); markiert++; }
  }
  assert.ok(aeste >= 20 && werte >= 2 && markiert >= 5, `${aeste} Äste, ${werte} Werte, ${markiert} Markierungen`);
});

test('Leere Äste: Die Lücke (a) im Baum ergänzt die Geschwister zu 1', () => {
  const mit = kap8.filter((a) => (a.nachweis ?? []).some((n) => n.art === 'ast'));
  assert.ok(mit.length >= 2);
  for (const a of mit) {
    const b = structuredClone(a), name = Object.keys(b.luecken)[0];
    b.luecken[name].loesung = Number(b.luecken[name].loesung) + 1;
    assert.ok(pruefeZufall9Aufgabe(b, fv).some((x) => /ergeben zusammen nicht 1/.test(x)), a.id);
  }
});

test('Neue Fehlvorstellungen haben einen Kindersatz und kommen in Kapitel 8 vor', () => {
  const neu = ['pfad-addiert', 'pfade-multipliziert', 'aeste-nicht-eins', 'ohne-zuruecklegen-gleich', 'zaehlprinzip-addiert', 'mindestens-n-mal-p', 'gegenereignis-falsch', 'stichprobe-unpassend', 'hochrechnen-vertauscht'];
  const benutzt = new Set(kap8.flatMap((a) => [...(a.typischeFehler ?? []), ...(a.optionen ?? []), ...Object.values(a.luecken ?? {}).flatMap((l) => l.typischeFehler ?? [])].map((x) => x.fehlvorstellung)).filter(Boolean));
  for (const id of neu) {
    assert.ok(fv[id]?.beschreibung && fv[id].hinweis && fv[id].kind, id);
    assert.ok(benutzt.has(id), `${id} kommt nicht vor`);
  }
});
