// Klasse 10, Kapitel 7 „Fit für die Prüfung“ (ADR 0092): 10 Meilensteine nach den Prüfungsteilen A1, A2 und B, 20 Lernziele, 480 Aufgaben.
// 453 Aufgaben kommen aus den Erzeugern anderer Kapitel und nennen ihre Quelle in `pruefer`; dort rechnet tools/pruefe-pool.mjs sie nach.
// Hier: Aufbau, Hilfsmittel (Teil A1 ohne, Teil A2 und B mit), Heftaufgaben, Quellen, jede Lösung richtig, die neuen Muster-Aufgaben
// und ihr Bild, und der Prüfer tools/pruefe-fit10.mjs erkennt absichtlich verfälschte Aufgaben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefeFit10Aufgabe, termWert, FIT10_OHNE } from '../tools/pruefe-fit10.mjs';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const sieben = pool.kapitel.find((k) => k.id === '10.7');
const kap7 = pool.aufgaben.filter((a) => a.lernziel.startsWith('10.7.'));
const lernziele = sieben.unterkapitel.flatMap((x) => x.lernziele);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const fv = pool.fehlvorstellungen;
const kurz = (a) => a.lernziel.split('-')[1];
const zahl = (x) => Number(String(x).replace(',', '.').replace('−', '-'));
const TEIL_A1 = ['K1', 'D1', 'Z1', 'T1', 'W1', 'B1', 'R1', 'Q1'];
const MIT = ['V1', 'Y1', 'L1', 'S1', 'O1', 'N1', 'I1', 'J1', 'P1', 'X1', 'C1', 'U1'];

test('Kapitel 7 hat 10 Meilensteine nach Prüfungsteilen mit 20 Lernzielen und 480 Aufgaben', () => {
  assert.equal(sieben.titel, 'Fit für die Prüfung');
  assert.deepEqual(sieben.unterkapitel.map((x) => x.id), Array.from({ length: 10 }, (_, i) => `10.7.${i + 1}`));
  assert.deepEqual(sieben.unterkapitel.map((x) => x.titel.split(':')[0]), ['Teil A1', 'Teil A1', 'Teil A1', 'Teil A1', 'Teil A2', 'Teil A2', 'Teil A2', 'Teil B', 'Teil B', 'Teil B']);
  assert.ok(sieben.unterkapitel.every((x) => !x.extra && !x.pflicht && x.lernziele.length === 2));
  assert.equal(kap7.length, 480);
  assert.deepEqual(lernziele.map((l) => l.id.split('-')[1]), [...TEIL_A1, ...MIT]);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.merkzettel.beispiel, `${l.id}: Merkzettel`);
    assert.ok(l.voraussetzungen.length, `${l.id}: Voraussetzungen`);
  }
});

test('Das zehnte Unterkapitel 10.7.10 wird nicht mit 10.7.1 verwechselt', () => {
  const zehn = kap7.filter((a) => a.lernziel.startsWith('10.7.10-')), eins = kap7.filter((a) => a.lernziel.startsWith('10.7.1-'));
  assert.equal(zehn.length, 48);
  assert.equal(eins.length, 48);
  assert.deepEqual([...new Set(zehn.map(kurz))], ['C1', 'U1']);
  assert.deepEqual([...new Set(eins.map(kurz))], ['K1', 'D1']);
  for (const a of kap7) assert.ok(a.id.startsWith(`${a.lernziel}-${a.niveau}-`), a.id);
});

test('Hilfsmittel: Teil A1 ohne Taschenrechner und ohne Formelsammlung, Teil A2 und B mit', () => {
  for (const a of kap7) {
    const ohne = FIT10_OHNE.test(a.lernziel);
    assert.equal(ohne, TEIL_A1.includes(kurz(a)), a.id);
    assert.equal(a.hilfsmittel, !ohne, a.id);
    assert.equal(typeof a.taschenrechner, 'boolean', a.id);
    if (ohne) { assert.equal(a.taschenrechner, false, a.id); assert.ok(!a.heftaufgabe, a.id); assert.doesNotMatch(a.text, /Runde auf/, a.id); }
  }
  assert.equal(kap7.filter((a) => a.hilfsmittel === false).length, 192);
  // Außerhalb von Kapitel 7 gibt es die Felder nicht.
  for (const a of pool.aufgaben) if (!a.lernziel.startsWith('10.7.')) assert.ok(a.hilfsmittel == null && a.pruefer == null, a.id);
});

test('Merkzettel: Teil A2 und B verweisen auf die Formelsammlung mit Seite, Teil A1 nicht; b und c statt p und q', () => {
  for (const l of lernziele) {
    const mit = MIT.includes(l.id.split('-')[1]);
    if (mit) assert.match(l.merkzettel.regel, /Formelsammlung: [^.]*ab Seite \d+/, l.id); else assert.doesNotMatch(l.merkzettel.regel, /Formelsammlung/, l.id);
  }
  assert.match(lernziele.find((l) => l.id === '10.7.6-L1').merkzettel.regel, /b und c heißen im Buch p und q/);
  for (const a of kap7) assert.doesNotMatch(a.text, /px \+ q|p-q-Formel/, a.id);
});

test('24 Heftaufgaben: je eine auf M und E in den zwölf Lernzielen von Teil A2 und B', () => {
  const heft = kap7.filter((a) => a.heftaufgabe);
  assert.deepEqual(heft.map((a) => `${kurz(a)}${a.niveau}`).sort(), MIT.flatMap((k) => [`${k}E`, `${k}M`]).sort());
  for (const a of heft) { assert.match(a.text, /^Im Heft:/, a.id); assert.equal(a.hilfsmittel, true, a.id); }
});

test('Quellen: 453 Aufgaben nennen in pruefer ein Lernziel außerhalb von Kapitel 7, 27 sind neu', () => {
  const bekannt = new Set([...pool.kapitel.flatMap((k) => k.unterkapitel.flatMap((u) => u.lernziele.map((l) => l.id))), ...(pool.vorstufe?.lernziele ?? []).map((l) => l.id)]);
  const mit = kap7.filter((a) => a.pruefer), ohne = kap7.filter((a) => !a.pruefer);
  assert.equal(mit.length, 453);
  for (const a of mit) {
    assert.ok(bekannt.has(a.pruefer.lernziel), `${a.id}: ${a.pruefer.lernziel}`);
    assert.ok(!a.pruefer.lernziel.startsWith('10.7.'), a.id);
    assert.ok(L.NIVEAUS.includes(a.pruefer.niveau), a.id);
    // Nie leichter gestellt als in der Quelle, außer E → M (die ganze Prüfung ist M) – und nie von F oder G nach E.
    const von = L.NIVEAUS.indexOf(a.pruefer.niveau), nach = L.NIVEAUS.indexOf(a.niveau);
    assert.ok(nach === von || (von === 3 && nach === 2) || (von === 1 && nach === 2 && !a.hilfsmittel) || (von === 2 && nach === 3), `${a.id}: ${a.pruefer.niveau} → ${a.niveau}`);
  }
  assert.equal(ohne.filter((a) => a.lernziel === '10.7.2-T1').length, 24);
  assert.deepEqual(ohne.filter((a) => a.lernziel !== '10.7.2-T1').map((a) => `${kurz(a)}${a.niveau}`).sort(), ['K1M', 'K1M', 'R1M']);
  // Die Quellen aus Klasse 8 und 9 stehen als Voraussetzung am Lernziel.
  for (const l of lernziele) for (const q of new Set(kap7.filter((a) => a.lernziel === l.id && a.pruefer && !a.pruefer.lernziel.startsWith('10.')).map((a) => a.pruefer.lernziel.replace(/-.*$/, '')))) {
    assert.ok(l.voraussetzungen.some((v) => v.startsWith(q.split('.').slice(0, 2).join('.'))), `${l.id}: Voraussetzung aus ${q} fehlt`);
  }
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': case 'bruch': return String(a.loesung);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    default: return null;
  }
}

test('Jede Aufgabe der gängigen Formate: Die Lösung gilt als richtig, jeder typische Fehler als falsch mit seiner Fehlvorstellung', () => {
  let geprueft = 0;
  for (const a of kap7) {
    const e = richtigeEingabe(a); if (e === null) continue;
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id); geprueft++;
    for (const f of ['zahl', 'bruch'].includes(a.format) ? a.typischeFehler ?? [] : []) {
      // Ein Rundungsfehler innerhalb der Toleranz gilt als richtig (wie im Quellkapitel).
      if (a.toleranz && Math.abs(zahl(f.wert) - zahl(a.loesung)) <= a.toleranz + 1e-9) continue;
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
  assert.ok(geprueft >= 440, `${geprueft} geprüft`);
});

const muster = kap7.filter((a) => a.lernziel === '10.7.2-T1');
const anzahl = ([c, a, b], n) => c * n * n + a * n + b;

test('Muster: Bild und Nachweis passen, F und G immer mit Bild, Terme ab G, quadratisch nur auf E, M kreuzt zwei gleichwertige Terme an', () => {
  for (const a of muster) {
    const nw = a.nachweis.find((x) => x.art === 'muster');
    assert.ok(nw, a.id);
    if (a.bild) {
      assert.equal(a.bild.art, 'muster', a.id);
      a.bild.figuren.forEach((f, i) => { assert.equal(f.nr, i + 1, a.id); assert.equal(f.felder.length, anzahl(nw.f, i + 1), `${a.id}: Figur ${i + 1}`); });
    }
    if ('FG'.includes(a.niveau)) assert.ok(a.bild, a.id);
    if (a.niveau === 'F') assert.doesNotMatch([a.text, ...(a.optionen ?? []).map((o) => o.text)].join('\n'), /\bn\b|Term/, a.id);
    if (nw.f[0]) assert.equal(a.niveau, 'E', a.id);
    assert.equal(a.taschenrechner, false, a.id);
  }
  assert.ok(muster.filter((a) => a.bild).length >= 18);
  const zwei = muster.filter((a) => a.niveau === 'M' && a.mehrfach);
  assert.ok(zwei.length >= 1);
  for (const a of zwei) {
    const nw = a.nachweis.find((x) => x.art === 'muster'), richtige = a.optionen.filter((o) => o.richtig);
    assert.equal(richtige.length, 2, a.id);
    assert.notEqual(richtige[0].text, richtige[1].text, a.id);
    for (const o of a.optionen) assert.equal([1, 2, 3, 7, 10].every((n) => termWert(o.text, n) === anzahl(nw.f, n)), Boolean(o.richtig), `${a.id}: ${o.text}`);
  }
});

test('termWert rechnet Terme mit n, Klammern, Punkt vor Strich und Quadrat', () => {
  assert.equal(termWert('2 · n + 3', 5), 13);
  assert.equal(termWert('3 + 2 · (n − 1)', 5), 11);
  assert.equal(termWert('(n + 1)²', 4), 25);
  assert.equal(termWert('n² + 2 · n', 3), 15);
  assert.equal(termWert('n · (n + 1)', 6), 42);
  assert.equal(termWert('12 : 4 · n', 2), 6);
  assert.equal(termWert('2n +', 2), null);
  assert.equal(termWert('2 · x', 2), null);
});

test('Der Prüfer findet keine Mängel in den 27 neuen Aufgaben', () => {
  for (const a of kap7.filter((x) => !x.pruefer)) assert.deepEqual(pruefeFit10Aufgabe(a, fv), [], a.id);
});

test('Der Prüfer rechnet nach: verfälschte Lösungen, Lücken, Antworten und Bilder der neuen Aufgaben fallen auf', () => {
  let zahlen = 0, luecken = 0, auswahl = 0, bilder = 0;
  for (const a of kap7.filter((x) => !x.pruefer)) {
    if (a.format === 'zahl') { const b = structuredClone(a); b.loesung += 1; assert.ok(pruefeFit10Aufgabe(b, fv).length > 0, a.id); zahlen++; }
    for (const name of Object.keys(a.luecken ?? {})) { const b = structuredClone(a); b.luecken[name].loesung += 1; assert.ok(pruefeFit10Aufgabe(b, fv).length > 0, `${a.id} Lücke ${name}`); luecken++; }
    if (a.format === 'auswahl' && !a.mehrfach) {
      const b = structuredClone(a), i = b.optionen.findIndex((o) => o.richtig), j = (i + 1) % b.optionen.length;
      delete b.optionen[i].richtig; b.optionen[i].fehlvorstellung = b.optionen[j].fehlvorstellung; b.optionen[j].richtig = true; delete b.optionen[j].fehlvorstellung;
      assert.ok(pruefeFit10Aufgabe(b, fv).length > 0, `${a.id} Auswahl`); auswahl++;
    }
    if (a.bild) { const b = structuredClone(a); b.bild.figuren[1].felder.pop(); assert.ok(pruefeFit10Aufgabe(b, fv).length > 0, `${a.id} Bild`); bilder++; }
  }
  assert.ok(zahlen >= 8 && luecken >= 3 && auswahl >= 4 && bilder >= 18, `${zahlen} Lösungen, ${luecken} Lücken, ${auswahl} Auswahlen, ${bilder} Bilder`);
  // Eine Aufgabe ohne pruefer außerhalb der Muster braucht den Nachweis fit.
  const fremd = structuredClone(kap7.find((a) => a.pruefer)); delete fremd.pruefer;
  assert.ok(pruefeFit10Aufgabe(fremd, fv).length > 0);
});

test('Neue Fehlvorstellungen haben einen Kindersatz und kommen bei den Mustern vor', () => {
  const neu = ['muster-nur-zuwachs', 'muster-vertauscht', 'muster-nur-erste-figur', 'muster-proportional'];
  const benutzt = new Set(muster.flatMap((a) => [...(a.typischeFehler ?? []), ...(a.optionen ?? []), ...Object.values(a.luecken ?? {}).flatMap((l) => l.typischeFehler ?? [])].map((x) => x.fehlvorstellung)).filter(Boolean));
  for (const id of neu) {
    assert.ok(fv[id]?.beschreibung && fv[id].hinweis && fv[id].kind, id);
    assert.match(fv[id].kind, /^Du /, id);
    assert.ok(benutzt.has(id), `${id} kommt nicht vor`);
  }
});
