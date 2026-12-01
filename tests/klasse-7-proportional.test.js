// Klasse 7, Kapitel 6 „Proportional und antiproportional“ (ADR 0064): 5 Meilensteine mit je 2 Lernzielen und der Abstecher „Schätzen und Überschlagen“,
// alles für alle Stufen. Antiproportional ist Pflicht, das Gerüst nimmt von F nach E ab, und der Prüfer rechnet jede Aufgabe nach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';
import { ordneEin, zahlWert } from '../tools/pruefe-zuordnungen.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(7), sechser = lies(6), fuenf = lies(5);
const index = L.indexiere(pool);
const sechs = pool.kapitel[5];
const kap6 = pool.aufgaben.filter((a) => a.id.startsWith('7.6.'));
const RICHTIG = { richtig: true, fehlvorstellung: null };
const meldungen = (aendere) => {
  const kopie = structuredClone(pool);
  aendere(kopie.aufgaben);
  return pruefePool(kopie, [sechser, fuenf]).fehler;
};
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.hilfen, a.nachfrage, a.loesungsweg]);
const von = (lz) => kap6.filter((a) => a.lernziel === lz);
const alleLuecken = (a) => Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));

test('Kapitel 6 hat 5 Meilensteine mit je 2 Lernzielen und 1 Abstecher, alles für alle Stufen, zusammen 264 Aufgaben', () => {
  assert.equal(sechs.titel, 'Proportional und antiproportional');
  assert.deepEqual(sechs.unterkapitel.map((x) => x.id), ['7.6.1', '7.6.2', '7.6.X1', '7.6.3', '7.6.4', '7.6.5']);
  assert.deepEqual(sechs.unterkapitel.flatMap((x) => x.lernziele.map((l) => l.id.split('-')[1])), ['P1', 'P2', 'R1', 'R2', 'S1', 'A1', 'A2', 'U1', 'U2', 'D1', 'D2']);
  assert.equal(kap6.length, 264);
  for (const x of sechs.unterkapitel) {
    assert.equal(x.lernziele.length, x.extra ? 1 : 2, x.id);
    assert.ok(!x.ab && !x.pflicht, `${x.id}: Antiproportional und der Abstecher sind für alle Stufen da`);
    for (const l of x.lernziele) {
      assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
      assert.match(l.bp ?? '', /^3\.2\.4 \(\d\)/, l.id);
      assert.ok(l.merkzettel?.regel && l.merkzettel?.beispiel, `${l.id}: Merkzettel`);
    }
  }
  const vor = new Set(sechs.unterkapitel.flatMap((x) => x.lernziele.flatMap((l) => l.voraussetzungen ?? [])));
  assert.ok([...vor].some((v) => v.startsWith('6.7.')), 'Klasse 6 Kapitel 7 ist Voraussetzung');
});

test('Wörter nach Stufe: antiproportional und umgekehrter Dreisatz für alle, Produkt ab G, Quotient, quotientengleich und produktgleich ab M', () => {
  for (const a of kap6) {
    const t = sichtbar(a);
    assert.doesNotMatch(t, /Proportionalitätsfaktor|Ursprung|Koordinatensystem|Graph\b|Funktion|Hyperbel/, a.id);
    if (a.niveau === 'F') assert.doesNotMatch(t, /Produkt|Wertepaar|Einteilung|Kurve/, a.id);
    if (['F', 'G'].includes(a.niveau)) assert.doesNotMatch(t, /Quotient|quotientengleich|produktgleich/, a.id);
    assert.doesNotMatch(a.text, /\?/, `${a.id}: Auftrag als Frage`);
  }
  for (const n of L.NIVEAUS) {
    assert.ok(kap6.some((a) => a.niveau === n && /antiproportional/.test(sichtbar(a))), `antiproportional auf ${n}`);
    assert.ok(kap6.some((a) => a.niveau === n && /umgekehrten? Dreisatz/.test(sichtbar(a))), `umgekehrter Dreisatz auf ${n}`);
  }
  assert.ok(kap6.some((a) => /Nullpunkt/.test(sichtbar(a))));
  assert.ok(kap6.some((a) => /quotientengleich/.test(sichtbar(a))) && kap6.some((a) => /produktgleich/.test(sichtbar(a))));
  const woerter = Object.fromEntries(sechs.unterkapitel.flatMap((x) => x.wortspeicher ?? []).map((w) => [w.wort, w.ab]));
  assert.equal(woerter.antiproportional, 'F');
  assert.equal(woerter.Produkt, 'G');
  assert.equal(woerter.quotientengleich, 'M');
  assert.equal(woerter.produktgleich, 'M');
});

test('Schaubild: erster Quadrant, Achsennamen, Einteilung aus dem festen Vorrat, höchstens 14 Kästchen je Achse', () => {
  const alle = kap6.flatMap((a) => [a.bild?.art === 'gitter' && a.bild, a.format === 'gitter' && a.gitter, ...(a.optionen ?? []).map((o) => o.bild?.art === 'gitter' && o.bild)].filter(Boolean).map((g) => [a, g]));
  assert.ok(alle.length >= 50, `nur ${alle.length} Schaubilder`);
  for (const [a, g] of alle) {
    assert.ok(g.achsen && g.skala && !g.ursprung, a.id);
    for (const s of [g.skala.x, g.skala.y]) {
      assert.ok(s.name.length > 2, a.id);
      assert.ok([0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].includes(s.schritt), `${a.id}: Einteilung ${s.schritt}`);
    }
    assert.ok(g.b >= 3 && g.b <= 14 && g.h >= 3 && g.h <= 14, `${a.id}: Schaubild ${g.b} × ${g.h}`);
  }
  // Bildkarten sind klein: höchstens 8 Kästchen je Achse.
  for (const a of kap6) for (const o of a.optionen ?? []) if (o.bild?.art === 'gitter') assert.ok(o.bild.b <= 8 && o.bild.h <= 8, `${a.id}: Bildkarte ${o.bild.b} × ${o.bild.h}`);
});

test('Erkennen: In P1 ist etwa die Hälfte nicht proportional, in A1 etwa die Hälfte nicht antiproportional', () => {
  const art = (a) => {
    const n = a.nachweis?.find((x) => ['einordnung', 'bildart'].includes(x?.art));
    return n ? (n.art === 'bildart' ? n.ist : ordneEin(n.paare.map((p) => p.map(zahlWert)))) : null;
  };
  for (const [lz, ziel] of [['7.6.1-P1', 'prop'], ['7.6.3-A1', 'anti']]) {
    const erkennen = von(lz).filter((a) => art(a));
    const nicht = erkennen.filter((a) => art(a) !== ziel);
    assert.ok(erkennen.length >= 12, `${lz}: nur ${erkennen.length} Aufgaben mit Nachweis`);
    assert.ok(nicht.length >= erkennen.length / 3 && nicht.length <= erkennen.length * 2 / 3, `${lz}: ${nicht.length} von ${erkennen.length} sind nicht ${ziel}`);
  }
  assert.ok(von('7.6.1-P1').some((a) => /Grundgebühr|fester? Betrag|Rabatt|zum Preis von/.test(sichtbar(a))), 'Gegenbeispiel mit festem Betrag fehlt');
});

test('Entscheiden: In U2 und D2 kommen proportional, antiproportional und „keines von beiden“ je mehrfach vor', () => {
  for (const lz of ['7.6.4-U2', '7.6.5-D2']) {
    const zahl = { prop: 0, anti: 0, keines: 0 };
    for (const a of von(lz)) {
      const n = (a.nachweis ?? []).find((x) => ['einordnung', 'bildart', 'dreisatz', 'tabelle', 'tabwahl'].includes(x?.art));
      let art = n?.art === 'einordnung' ? ordneEin(n.paare.map((p) => p.map(zahlWert))) : n?.art === 'bildart' ? n.ist : n?.regel;
      if (!art) art = /[Kk]eines von beiden|weder proportional/.test(sichtbar(a)) ? 'keines' : /[Aa]ntiproportional/.test(JSON.stringify(a.optionen?.filter((o) => o.richtig) ?? '')) ? 'anti' : null;
      if (art === 'gerade' || art === 'sonst') art = 'keines';
      if (art in zahl) zahl[art]++;
    }
    for (const [k, n] of Object.entries(zahl)) assert.ok(n >= 4, `${lz}: nur ${n}-mal ${k}`);
  }
});

test('Punkte eintragen: F 2 Punkte, G 3, M 3 bis 4, E 4; bei antiproportional erst ab G und mit der Nachfrage zur Geraden', () => {
  const punkte = kap6.filter((a) => a.format === 'gitter');
  assert.equal(punkte.length, 8);
  for (const a of punkte) {
    assert.equal(a.eingabe, 'punkte', a.id);
    const n = a.loesung.length;
    assert.ok({ F: n === 2, G: n === 3, M: n >= 3 && n <= 4, E: n === 4 }[a.niveau], `${a.id}: ${n} Punkte`);
    for (const p of a.loesung) assert.ok(Number.isInteger(p[0]) && Number.isInteger(p[1]), `${a.id}: Punkt nicht auf einem Gitterpunkt`);
    const soll = a.loesung.map((p) => `(${p[0]}|${p[1]})`).join(' ');
    const ja = a.nachfrage?.optionen.find((o) => o.richtig).text, nein = a.nachfrage?.optionen.find((o) => !o.richtig).text;
    assert.deepEqual(L.pruefeAntwort(a, a.nachfrage ? `${soll} [${ja}]` : soll), RICHTIG, a.id);
    if (a.nachfrage) assert.equal(L.pruefeAntwort(a, `${soll} [${nein}]`).richtig, false, `${a.id}: falsche Nachfrage gilt als richtig`);
  }
  const anti = punkte.filter((a) => a.lernziel === '7.6.3-A2');
  assert.deepEqual(anti.map((a) => a.niveau), ['G', 'M', 'E']);
  for (const a of anti) { assert.match(a.nachfrage.text, /Geraden/, a.id); assert.equal(a.nachfrage.optionen.find((o) => o.richtig).text, 'Nein', a.id); }
  gemeldet(punkte[0].id, (a) => { a.loesung[0][1] += 1; }, 'Punkt neben dem Wertepaar');
});

test('Dreisatztabelle: F mit der Zeile „für 1“ und vorgegebenen Rechenpfeilen, G trägt die Rechenpfeile selbst ein, ab M ohne Gerüst', () => {
  const ds = kap6.filter((a) => a.tabelle?.art === 'dreisatz');
  assert.ok(ds.length >= 30, `nur ${ds.length} Dreisatztabellen`);
  for (const a of ds) {
    const t = a.tabelle, felder = (t.pfeile ?? []).flatMap((p) => [p.links, p.rechts]).filter((p) => typeof p === 'object');
    assert.equal(t.kopf.length, 2, a.id);
    if (a.niveau === 'F') { assert.equal(felder.length, 0, `${a.id}: Rechenpfeile auf F sind vorgegeben`); assert.equal(t.pfeile.length, t.zeilen.length - 1, a.id); if (!a.lernziel.startsWith('7.6.X1')) assert.match(String(t.zeilen[1][0]), /^1 /, `${a.id}: Zeile für 1`); }
    for (const f of felder) assert.ok(a.luecken[f.luecke], `${a.id}: Lücke ${f.luecke}`);
    assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
  }
  for (const lz of ['7.6.2-R1', '7.6.4-U1']) {
    assert.ok(ds.some((a) => a.lernziel === lz && a.niveau === 'G' && a.tabelle.pfeile?.some((p) => typeof p.links === 'object')), `${lz}: Auf G werden Rechenpfeile eingetragen`);
    assert.ok(von(lz).filter((a) => ['M', 'E'].includes(a.niveau) && a.format === 'zahl' && !a.bild).length >= 4, `${lz}: ab M ohne Gerüst`);
  }
  gemeldet(ds.find((a) => a.niveau === 'F' && a.lernziel === '7.6.2-R1').id, (a) => { const n = Object.keys(a.luecken).at(-1); a.luecken[n].loesung = Number(a.luecken[n].loesung) + 1; }, 'falscher Dreisatz');
});

test('Umgekehrter Dreisatz: Rechts steht die Gegenrechnung, und wer proportional rechnet, bekommt eine eigene Rückmeldung', () => {
  const anti = kap6.filter((a) => a.tabelle?.art === 'dreisatz' && a.lernziel === '7.6.4-U1' && a.niveau === 'F');
  assert.ok(anti.length >= 3);
  for (const a of anti) for (const p of a.tabelle.pfeile) {
    assert.notEqual(p.links[0], p.rechts[0], `${a.id}: ${p.links} und ${p.rechts}`);
    assert.equal(p.links.slice(1), p.rechts.slice(1), `${a.id}: dieselbe Zahl`);
  }
  const zahlen = von('7.6.4-U1').filter((a) => a.format === 'zahl');
  assert.ok(zahlen.some((a) => a.typischeFehler.some((f) => f.fehlvorstellung === 'anti-proportional-gerechnet')), 'proportional gerechnet fehlt als typischer Fehler');
  gemeldet(anti[0].id, (a) => { const n = Object.keys(a.luecken).at(-1); a.luecken[n].loesung = Number(a.luecken[n].loesung) + 1; }, 'falscher umgekehrter Dreisatz');
});

test('Wertetabellen liegen waagrecht, und der Prüfer rechnet jede Lücke nach', () => {
  const wt = kap6.filter((a) => a.tabelle?.art === 'werte');
  assert.ok(wt.length >= 30, `nur ${wt.length} Wertetabellen`);
  for (const a of wt) {
    assert.equal(a.tabelle.zeilen.length, 2, a.id);
    assert.ok(a.tabelle.zeilen.every((z) => typeof z[0] === 'string' && z.length === a.tabelle.zeilen[0].length), a.id);
    assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
  }
  const aendere = (a) => { const n = Object.keys(a.luecken)[0]; a.luecken[n].loesung = Number(String(a.luecken[n].loesung).replace(',', '.')) + 1; };
  gemeldet(wt.find((a) => a.lernziel === '7.6.1-P2' && a.nachweis.some((n) => n.regel === 'prop')).id, aendere, 'Lücke, die nicht proportional ist');
  gemeldet(wt.find((a) => a.lernziel === '7.6.3-A2' && a.nachweis.some((n) => n.regel === 'anti')).id, aendere, 'Lücke, die das Produkt ändert');
});

test('Zahlen: Alles geht auf, gerundet wird nur im Abstecher; auf F stehen ganze Zahlen oder Geld mit ,50', () => {
  for (const a of kap6) {
    if (!a.lernziel.startsWith('7.6.X1')) assert.doesNotMatch(sichtbar(a), /[Rr]unde |gerundet|[Üü]berschlag/, a.id);
    if (a.niveau === 'F' && !a.lernziel.startsWith('7.6.X1')) for (const m of a.text.matchAll(/\d+,(\d+)/g)) assert.equal(m[1], '50', `${a.id}: ${m[0]}`);
    if (a.format === 'zahl' && typeof a.loesung === 'string') assert.match(a.loesung, /^\d+,\d{1,3}$/, a.id);
  }
  assert.ok(von('7.6.X1-S1').filter((a) => /[Rr]unde|[Üü]berschl|[Ss]chätz/.test(sichtbar(a))).length >= 12);
});

test('Abstecher: Auf E sind 2 von 6 Aufgaben offen, im Heft, mit der Größenordnung als Auswahl', () => {
  const offen = von('7.6.X1-S1').filter((a) => a.heftaufgabe);
  assert.equal(offen.length, 2);
  for (const a of offen) { assert.equal(a.niveau, 'E', a.id); assert.equal(a.format, 'auswahl', a.id); assert.match(sichtbar(a), /Annahme/, a.id); }
});

test('Heftaufgaben: R2 und U1 je 1 auf G, M und E, A2 je 1 auf M und E, D1 je 2 auf M und E, S1 2 auf E, zusammen 14 mit Kontrollwert', () => {
  const heft = kap6.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 14);
  const je = (lz) => L.NIVEAUS.map((n) => heft.filter((a) => a.lernziel === lz && a.niveau === n).length);
  assert.deepEqual(je('7.6.2-R2'), [0, 1, 1, 1]);
  assert.deepEqual(je('7.6.4-U1'), [0, 1, 1, 1]);
  assert.deepEqual(je('7.6.3-A2'), [0, 0, 1, 1]);
  assert.deepEqual(je('7.6.5-D1'), [0, 0, 2, 2]);
  assert.deepEqual(je('7.6.X1-S1'), [0, 0, 0, 2]);
  for (const a of heft) {
    assert.match(a.text, /Im Heft: |in dein Heft/, a.id);
    assert.ok(['zahl', 'auswahl', 'luecken', 'tabelle'].includes(a.format), `${a.id}: kein Kontrollwert`);
  }
  // Die Kurve wird nur im Heft gezeichnet, und erst ab M.
  for (const a of kap6.filter((x) => /Zeichne[^.]*Kurve/.test(x.text))) { assert.ok(a.heftaufgabe, a.id); assert.ok(['M', 'E'].includes(a.niveau), a.id); }
});

test('Die richtige Lösung jeder Aufgabe gilt als richtig, jeder typische Fehler als falsch', () => {
  for (const a of kap6) {
    if (a.format === 'zahl') {
      assert.deepEqual(L.pruefeAntwort(a, String(a.loesung)), RICHTIG, a.id);
      for (const f of a.typischeFehler ?? []) assert.equal(L.pruefeAntwort(a, String(f.wert)).fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    } else if (a.format === 'auswahl') {
      assert.ok(a.optionen.some((o) => o.richtig), a.id);
      assert.equal(new Set(a.optionen.map((o) => o.text)).size, a.optionen.length, a.id);
    } else if (a.format === 'luecken' || a.format === 'tabelle') {
      assert.deepEqual(L.pruefeAntwort(a, alleLuecken(a)), RICHTIG, a.id);
    }
  }
  const z = kap6.find((a) => a.format === 'zahl' && a.nachweis?.some((n) => n?.art === 'dreisatz' && n.regel === 'anti'));
  gemeldet(z.id, (a) => { a.loesung = typeof a.loesung === 'number' ? a.loesung + 1 : '999,5'; }, 'falsches Ergebnis im umgekehrten Dreisatz');
});

test('Neue Zusammenhänge: Keine Sachaufgabe mit Zahlen steht schon in Klasse 6 Kapitel 7', () => {
  const alt = new Set(sechser.aufgaben.filter((a) => a.id.startsWith('6.7.')).map((a) => a.text));
  const sach = kap6.filter((a) => /\d/.test(a.text));
  assert.ok(sach.length >= 120, `nur ${sach.length} Aufgaben mit Zahlen im Text`);
  assert.deepEqual(sach.filter((a) => alt.has(a.text)).map((a) => a.id), []);
});

test('Die Fehlvorstellungen des Kapitels haben eine Beschreibung und kommen in Aufgaben vor', async () => {
  const { fehlvorstellungen } = await import('../tools/werkzeug.mjs');
  const text = JSON.stringify(kap6);
  for (const k of ['je-mehr-proportional', 'je-weniger-antiproportional', 'grundgebuehr-uebersehen', 'prop-addiert', 'dreisatz-falsch-herum', 'dreisatz-zwischenwert', 'anti-proportional-gerechnet',
    'prop-antiproportional-gerechnet', 'schaubild-achsen-vertauscht', 'einteilung-uebersehen', 'tabelle-falsche-zeile', 'ueberschlag-nicht-gerundet', 'annahme-unpassend', 'modell-ungeprueft']) {
    assert.ok(fehlvorstellungen[k], k);
    assert.ok(text.includes(`"${k}"`), `${k} kommt in keiner Aufgabe vor`);
  }
});
