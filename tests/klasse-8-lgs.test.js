// Klasse 8, Kapitel 4 „Lineare Gleichungssysteme“ (ADR 0071): 6 Meilensteine mit 12 Lernzielen und 288 Aufgaben.
// Die Gleichungen stehen mit (1) und (2) untereinander, die Lösung ist ein Zahlenpaar (x; y), der Schnittpunkt heißt S(x|y).
// Der Rechenweg ist geführt: Ansatz in Zeile 1 der Umformungskette, dann lösen, dann das Zahlenpaar, bei Bedarf die Punktprobe.
// F rechnet mit natürlichen Zahlen und immer am Bild oder an der Wertetabelle, G mit ganzen Zahlen, M formt erst um und löst
// Sachaufgaben, E rechnet mit Brüchen, Parametern und sucht Fehler.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import { pruefePool } from '../tools/pruefe-pool.mjs';
import { musterEingabeLgs } from './gleichung-muster.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pool = lies(8), frueher = [lies(5), lies(6), lies(7)];
const index = L.indexiere(pool);
const vier = pool.kapitel.find((k) => k.id === '8.4');
const kap4 = pool.aufgaben.filter((a) => a.id.startsWith('8.4.'));
const systeme = kap4.filter((a) => a.format === 'gleichung');
const lernziele = vier.unterkapitel.flatMap((x) => x.lernziele);
const RICHTIG = { richtig: true, fehlvorstellung: null };
const sichtbar = (a) => JSON.stringify([a.text, a.optionen?.map((o) => o.text), a.teile?.map((t) => t.text), a.hilfen, a.kettentext, a.paar?.text]);
const meldungen = (aendere) => { const kopie = structuredClone(pool); aendere(kopie.aufgaben); return pruefePool(kopie, frueher).fehler; };
const gemeldet = (id, aendere, was) => assert.ok(meldungen((l) => aendere(l.find((a) => a.id === id))).some((x) => x.startsWith(id)), `${id}: ${was} nicht gemeldet`);
const hatBild = (a) => Boolean(a.bild || a.format === 'gitter' || a.format === 'tabelle' || a.tabelle || a.optionen?.some((o) => o.bild));

test('Kapitel 4 hat 6 Meilensteine mit 12 Lernzielen, je 6 Aufgaben auf F, G, M und E', () => {
  assert.equal(vier.titel, 'Lineare Gleichungssysteme');
  assert.deepEqual(vier.unterkapitel.map((x) => x.id), ['8.4.1', '8.4.2', '8.4.3', '8.4.4', '8.4.5', '8.4.6']);
  assert.equal(kap4.length, 288);
  assert.equal(lernziele.length, 12);
  for (const l of lernziele) {
    assert.deepEqual(L.NIVEAUS.map((n) => (index.nach.get(`${l.id}|${n}`) ?? []).length), [6, 6, 6, 6], l.id);
    assert.ok(l.merkzettel?.regel && l.grundlage, l.id);
  }
});

function richtigeEingabe(a) {
  switch (a.format) {
    case 'zahl': return String(a.loesung);
    case 'gleichung': return musterEingabeLgs(a);
    case 'auswahl': return a.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(a.luecken).map(([n, l]) => [n, String(l.loesung)]));
    case 'zuordnen': return Object.fromEntries(a.paare.map((p) => [p.links, p.rechts]));
    case 'sachaufgabe': return a.teile.map((t) => (t.optionen ? t.optionen.filter((o) => o.richtig).map((o) => o.text) : String(t.loesung)));
    default: return null;
  }
}

test('Jede Aufgabe: Die Lösung gilt als richtig, jeder typische Fehler einer Zahl als falsch mit seiner Fehlvorstellung', () => {
  let geprueft = 0;
  for (const a of kap4) {
    const e = richtigeEingabe(a); if (e === null) continue;
    assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, a.id);
    geprueft++;
    if (a.format !== 'zahl') continue;
    for (const f of a.typischeFehler ?? []) {
      const r = L.pruefeAntwort(a, String(f.wert));
      assert.equal(r.richtig, false, `${a.id}: ${f.wert}`);
      assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.wert}`);
    }
  }
  assert.ok(geprueft >= 260, `nur ${geprueft} Aufgaben geprüft`);
});

test('Geführter Rechenweg: Ansatz in Zeile 1, auch als Vielfaches; ein falscher Ansatz nennt seine Fehlvorstellung', () => {
  const ketten = systeme.filter((a) => a.weg === 'kette');
  assert.ok(ketten.length >= 55, `nur ${ketten.length} Umformungsketten`);
  for (const a of ketten) {
    assert.ok(a.ansatz && a.system?.length === 2 && a.paar?.loesung.length === 2, a.id);
    assert.notEqual(a.niveau, 'F', `${a.id}: Umformungskette auf F`);
    assert.equal(Boolean(a.schritte), a.niveau === 'G', `${a.id}: Auf G wählt das Kind die Umformung`);
    for (const f of a.ansatzFehler) {
      const e = musterEingabeLgs(a), [l, r] = f.gleichung.split(' = ');
      e.kette = [{ op: '' }, { links: l, rechts: r, op: '' }];
      const erg = L.pruefeAntwort(a, e);
      assert.equal(erg.richtig, false, `${a.id}: ${f.gleichung}`);
      assert.equal(erg.fehlvorstellung, f.fehlvorstellung, `${a.id}: ${f.gleichung}`);
    }
  }
  // Wer die Gleichung zum Additionsverfahren mit (−1) malgenommen aufschreibt, liegt richtig.
  const a = ketten.find((x) => /^−?\d*x = −?\d+$/.test(x.gleichung) && x.niveau === 'M');
  const e = musterEingabeLgs(a), [l, r] = a.gleichung.split(' = '), um = (t) => (t.startsWith('−') ? t.slice(1) : `−${t}`);
  e.kette[1] = { ...e.kette[1], links: um(l), rechts: um(r), op: e.kette[1].op.replace(/: \(?(−?)(\d+)\)?/, (_, m, z) => (m ? `: ${z}` : `: (−${z})`)) };
  assert.deepEqual(L.pruefeAntwort(a, e), RICHTIG, `${a.id}: Vielfaches des Ansatzes`);
});

test('Zahlenpaar und Punktprobe: vertauscht und nur eine Variable werden erkannt, die Punktprobe braucht vier richtige Werte', () => {
  for (const a of systeme) {
    const [x, y] = a.paar.loesung;
    if (x !== y) { const r = L.pruefeAntwort(a, { ...musterEingabeLgs(a), paar: [y, x] }); assert.equal(r.richtig, false, a.id); assert.equal(r.fehlvorstellung, 'lgs-paar-vertauscht', a.id); }
    for (const f of a.paar.typischeFehler) { const r = L.pruefeAntwort(a, { ...musterEingabeLgs(a), paar: f.wert }); assert.equal(r.richtig, false, a.id); assert.equal(r.fehlvorstellung, f.fehlvorstellung, `${a.id}: (${f.wert})`); }
  }
  const proben = systeme.filter((a) => a.punktprobe);
  assert.ok(proben.length >= 35, `nur ${proben.length} Punktproben`);
  for (const a of proben) {
    assert.notEqual(a.niveau, 'F', `${a.id}: Punktprobe auf F`);
    const e = musterEingabeLgs(a); e.punktprobe[3] = `${e.punktprobe[3]}1`;
    const r = L.pruefeAntwort(a, e);
    assert.equal(r.richtig, false, a.id);
    assert.equal(r.teil, 'punktprobe', a.id);
  }
  // In den drei Verfahren steht die Punktprobe ab G bei zwei von sechs Aufgaben je Stufe.
  for (const l of lernziele.filter((x) => /^8\.4\.[345]-/.test(x.id))) for (const n of ['G', 'M', 'E']) assert.ok((index.nach.get(`${l.id}|${n}`) ?? []).map((id) => pool.aufgaben.find((a) => a.id === (id.id ?? id))).filter((a) => a?.punktprobe).length >= 2, `${l.id} ${n}: zu wenige Punktproben`);
});

test('Stufen: F immer mit Bild oder Wertetabelle und natürlichen Zahlen, G mit ganzen Zahlen, Brüche als Lösung erst auf E', () => {
  for (const a of kap4) {
    if (a.niveau === 'F') {
      assert.ok(hatBild(a), `${a.id}: F ohne Bild`);
      assert.doesNotMatch(sichtbar(a), /−\d|\d,\d|⁄/, `${a.id}: negative Zahl, Dezimalzahl oder Bruch auf F`);
      assert.ok(!a.bild?.ursprung && !a.gitter?.ursprung, `${a.id}: vier Quadranten auf F`);
    }
    // Bruchsteigungen kennt M aus Kapitel 3; die Lösungen der Gleichungssysteme sind bis M ganze Zahlen.
    if (a.niveau === 'G') assert.doesNotMatch(sichtbar(a), /⁄/, `${a.id}: Bruch auf G`);
    if (a.niveau !== 'E' && a.paar) assert.doesNotMatch(a.paar.loesung.join(' '), /⁄|,/, `${a.id}: Bruch als Lösung unterhalb von E`);
    if (a.format === 'gitter' && a.eingabe === 'linien') assert.ok(a.niveau === 'M' || a.niveau === 'E', `${a.id}: beide Geraden zeichnen erst ab M`);
    assert.ok((a.optionen ?? []).length <= { F: 3, G: 3, M: 4, E: 5 }[a.niveau], `${a.id}: zu viele Antworten`);
  }
  for (const n of ['F', 'G']) for (const l of lernziele) assert.ok(kap4.filter((a) => a.lernziel === l.id && a.niveau === n).filter(hatBild).length >= 3, `${l.id} ${n}: zu wenige Bilder`);
  assert.ok(kap4.filter((a) => a.format === 'gitter' && a.eingabe === 'linien').length >= 4, 'beide Geraden zeichnen');
  assert.ok(kap4.filter((a) => a.fuer && a.antwort).length >= 10, 'Sachaufgaben mit Festlegung von x und y und mit Antwortsatz');
});

test('Sprache: Zahlenpaar (x; y), Schnittpunkt S(x|y), drei Fälle der Lösungsvielfalt; kein L = {…}', () => {
  for (const a of kap4) {
    assert.doesNotMatch(sichtbar(a), /L = \{|Lösungsmenge|f\(x\)|Graph|Ursprung|Kreuzung/, a.id);
    assert.doesNotMatch(sichtbar(a), /(Zahlenpaar|Lösung) \(−?\d+\|/, `${a.id}: Zahlenpaar mit Strich statt Semikolon`);
  }
  const vielfalt = kap4.filter((a) => a.lernziel.startsWith('8.4.6'));
  for (const wort of ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen']) assert.ok(vielfalt.filter((a) => sichtbar(a).includes(wort)).length >= 15, wort);
  for (const a of vielfalt.filter((x) => x.niveau === 'F' || x.niveau === 'G')) assert.doesNotMatch(sichtbar(a), /identisch|Aussage/, `${a.id}: „identisch“ und „wahre Aussage“ erst ab M`);
  const woerter = Object.fromEntries(vier.unterkapitel.flatMap((x) => (x.wortspeicher ?? []).map((w) => [w.wort, w.ab])));
  for (const w of ['Zahlenpaar', 'Gleichungssystem', 'Schnittpunkt', 'gleichsetzen', 'einsetzen', 'addieren', 'parallel']) assert.equal(woerter[w], 'F', w);
  for (const w of ['Punktprobe', 'Gleichsetzungsverfahren', 'Einsetzungsverfahren', 'Additionsverfahren', 'Subtraktionsverfahren', 'Lösungsvielfalt']) assert.equal(woerter[w], 'G', w);
  for (const x of vier.unterkapitel) for (const n of ['F', 'G', 'M']) assert.ok((x.wortspeicher ?? []).some((w) => w.ab === n), `${x.id}: kein Wort auf ${n}`);
});

test('Heftband: je Lernziel eine Heftaufgabe auf M und eine auf E, mit Kontrollwert', () => {
  const heft = kap4.filter((a) => a.heftaufgabe);
  assert.equal(heft.length, 24);
  for (const a of heft) { assert.match(a.text, /^Im Heft:/, a.id); assert.equal(a.format, 'zahl', a.id); }
  for (const l of lernziele) assert.deepEqual(heft.filter((a) => a.lernziel === l.id).map((a) => a.niveau).sort(), ['E', 'M'], l.id);
});

test('Fehlvorstellungen: die acht neuen sind eingetragen und werden benutzt', () => {
  const benutzt = new Set(JSON.stringify(kap4).match(/"fehlvorstellung":"[^"]+"/g).map((x) => x.split('"')[3]));
  for (const id of ['lgs-nur-eine-variable', 'lgs-nur-eine-gleichung', 'lgs-einsetzen-ohne-klammer', 'lgs-subtraktion-vorzeichen', 'lgs-eine-seite-vervielfacht', 'lgs-parallel-unendlich', 'lgs-paar-vertauscht', 'lgs-gleichsetzen-falsch']) {
    assert.ok(pool.fehlvorstellungen[id]?.hinweis, `${id} fehlt`);
    assert.ok(benutzt.has(id), `${id} unbenutzt`);
  }
});

test('Der Prüfer rechnet nach: falsches Zahlenpaar, falscher Ansatz, falsche Zahl der Lösungen und F ohne Bild werden gemeldet', () => {
  const kette = systeme.find((a) => a.weg === 'kette' && a.lernziel === '8.4.3-K1' && a.niveau === 'M');
  gemeldet(kette.id, (a) => { a.paar.loesung = [a.paar.loesung[0], `${a.paar.loesung[1]}1`]; }, 'falsches Zahlenpaar');
  gemeldet(kette.id, (a) => { a.gleichung = a.gleichung.replace(/ = /, ' + 1 = '); }, 'falscher Ansatz');
  const anzahl = kap4.find((a) => a.lernziel === '8.4.6-L1' && a.niveau === 'G' && a.format === 'auswahl' && a.nachweis.some((n) => n.art === 'anzahl' && n.ziel === 'option'));
  gemeldet(anzahl.id, (a) => { const r = a.optionen.findIndex((o) => o.richtig); a.optionen[r].richtig = false; a.optionen[(r + 1) % a.optionen.length].richtig = true; }, 'falsche Zahl der Lösungen');
  const f = kap4.find((a) => a.niveau === 'F' && a.bild && a.format === 'luecken');
  gemeldet(f.id, (a) => { delete a.bild; }, 'F ohne Bild');
});
