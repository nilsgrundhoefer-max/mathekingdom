// Automatische Prüfungen aus dem Audit aus Schülersicht der Klassen 8 bis 10 (ADR 0097).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lueckenLoesungstext } from '../src/schueler/luecken.js';
import { gliedere } from '../src/schueler/zahlenbilder.js';
import { hochzahl } from '../src/gemeinsam/meldungen.js';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pools = [5, 6, 7, 8, 9, 10].map(lies);
const aufgaben = pools.flatMap((p) => p.aufgaben);
const zeige = (liste) => `${liste.length} Funde:\n${liste.slice(0, 12).join('\n')}`;

test('S007: „Die Lösung ist: …“ zeigt bei Lückentexten jede Zeile mit Lücke ganz, auch mit Geteiltzeichen', () => {
  const funde = [];
  const wert = (a, n) => (n.startsWith('hoch') ? hochzahl(a.luecken[n].loesung) : gliedere(a.luecken[n].loesung));
  for (const a of aufgaben) {
    if (a.format !== 'luecken' || a.offen || a.datensatz || !a.text) continue;
    const loesung = lueckenLoesungstext(a);
    if (/^[\s=:+·]|^[−-](?![\d(\p{L}{])/u.test(loesung)) funde.push(`${a.id}: beginnt mit Rechenzeichen: ${loesung}`);
    for (const zeile of a.text.split('\n')) {
      if (!zeile.includes('{{')) continue;
      // Der Teil der Zeile ab dem letzten Satzende oder Doppelpunkt hinter einem Wort („Rechne: …“).
      const rest = zeile.split(/(?<=[.?!]|[^\s:]:)\s+(?=\S)/).filter((t) => t.includes('{{'));
      for (const r of rest) {
        const soll = r.replace(/\{\{(\w+)\}\}/g, (_, n) => wert(a, n)).replace(/[\s.]+$/, '');
        if (!loesung.includes(soll)) funde.push(`${a.id}: „${loesung}“ fehlt „${soll}“`);
      }
    }
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('S006: Bruch als Exponent geht mit den Bildschirmtasten, „:“ und „/“ gelten als Bruchstrich', async () => {
  const { saeuberePotenz, pruefePotenz } = await import('../src/schueler/potenz.js');
  // Wie im Feld: Nach jedem Tastendruck säubert die Eingabe den Text.
  const tippe = (tasten) => tasten.reduce((v, k) => saeuberePotenz(v + k), '');
  assert.equal(tippe(['a', '^', '(', '1', ':', '9', ')']), 'a¹⁄⁹');
  assert.equal(tippe(['a', '^', '(', '1', '/', '9', ')']), 'a¹⁄⁹');
  const auf = aufgaben.find((a) => a.id === '10.2.5-R1-E-02');
  assert.equal(pruefePotenz(auf, tippe([...'a^(1:9)'])).richtig, true);
});

test('S003, S005: Dezimalzahlen stehen mit Komma, nie mit Punkt („2.5 cm“, „1,0.8 mm³“)', () => {
  const OHNE = new Set(['bild', 'nachweis', 'id', 'lernziel', 'format', 'kompetenz', 'gitter', 'luecke', 'loesung', 'typischeFehler', 'wert']);
  function* texte(o, pfad = '') {
    if (typeof o === 'string') yield [pfad, o];
    else if (Array.isArray(o)) for (const v of o) yield* texte(v, pfad);
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!OHNE.has(k)) yield* texte(v, `${pfad}.${k}`);
  }
  const funde = [];
  for (const a of aufgaben) for (const [pfad, s] of texte(a)) {
    // Kennungen wie 9.7.3 sind erlaubt, Dezimalpunkte nicht.
    const m = s.match(/(?<![\d.])\d+\.\d+(?![.\d])|\d,\d+\.\d|\d\.\d+,\d/);
    if (m) funde.push(`${a.id}${pfad}: ${s.slice(Math.max(0, m.index - 30), m.index + 20)}`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('S004: Artikel vor Behältern passen („in einer Kiste“, nicht „in einem Kiste“)', () => {
  const funde = [];
  for (const a of aufgaben) if (/\b[Ii]n einem (Kiste|Schale|Dose|Urne|Box|Tüte|Truhe)\b|\b[Ii]n einer (Beutel|Sack|Topf|Eimer|Korb)\b/.test(JSON.stringify(a))) funde.push(a.id);
  assert.equal(funde.length, 0, zeige(funde));
});

test('S001, S002: Fragt eine Aufgabe nach Nullstelle, Fußpunkt oder Scheitel, liegt die Stelle mit einem Kästchen Rand im Gitter', () => {
  const funde = [];
  for (const a of aufgaben) {
    const b = a.bild;
    if (b?.art !== 'gitter' || !b.parabeln?.length) continue;
    const nachNull = /Nullstelle|am Boden|Fuß|Füße|breit|Ungleichung|Tor/.test(a.text), nachScheitel = /Scheitel|höchste|tiefste|hoch/.test(a.text);
    if (!nachNull && !nachScheitel) continue;
    const [ox, oy] = b.ursprung ?? [0, 0], x0 = -ox, x1 = b.b - ox, y0 = -oy, y1 = b.h - oy;
    for (const q of b.parabeln) {
      const stellen = [[q.d, q.e]];
      if (nachNull && q.e / q.a <= 0) { const w = Math.sqrt(-q.e / q.a); stellen.push([q.d - w, 0], [q.d + w, 0]); }
      const raus = stellen.filter(([x, y]) => x < x0 + 0.99 || x > x1 - 0.99 || y < y0 + 0.99 || y > y1 - 0.99);
      if (raus.length) funde.push(`${a.id}: Gitter x ${x0} bis ${x1}, y ${y0} bis ${y1}, außerhalb ${JSON.stringify(raus)}`);
    }
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('S020, S021: Zahl und Einheit sowie kurze Klammern brechen nicht um', async () => {
  const { bindeUmbrueche } = await import('../src/schueler/umbruch.js');
  const sichtbar = (t) => bindeUmbrueche(t).replace(/ /g, '_');
  assert.equal(sichtbar('Es kostet 306,25 € im Monat.'), 'Es kostet 306,25_€ im Monat.');
  assert.equal(sichtbar('y = (x − 3)² + 1'), 'y = (x_−_3)² + 1');
  assert.equal(sichtbar('3 cm und 62,8 cm², 5 Minuten'), '3_cm und 62,8_cm², 5 Minuten');
  assert.equal(sichtbar('(eine sehr lange Klammer mit vielen Worten)'), '(eine sehr lange Klammer mit vielen Worten)');
});

test('S031: Liter heißt „l“, nicht „ℓ“', () => {
  const funde = aufgaben.filter((a) => JSON.stringify(a).includes('ℓ')).map((a) => a.id);
  assert.equal(funde.length, 0, zeige(funde));
});

// ---------- Führung (Version 0.115) ----------
const L = await import('../src/schueler/logik.js');
const loes = (g = true) => ({ geloest: g, versuche: g ? 1 : 2, eingaben: [], fehlvorstellungen: [], hilfen: 0, dauer: 20 });

test('S014, S015: In einem Sternchen-Kapitel führt „Hier geht es weiter“ ein Silber-Kind ins Aktuelle Kapitel', () => {
  const pool = pools[4], index = L.indexiere(pool), code = '9A-WACK';
  const stand = L.neuerSpeicherstand(code, '9a', '2026-11-19T10:00:00Z');
  for (const id of ['9.2', '9.3', '9.5']) {
    const e = L.einstellungen({ tore: ['9.1', '9.2', '9.3', '9.4', '9.5'], aktuellesKapitel: id, zielniveaus: { [code]: 'G' } }, code, pool);
    const et = L.etappe(pool, index, stand, e);
    assert.equal(et?.kapitel.id, id);
    assert.ok(et.milestone && !et.milestone.extra, `${id}: kein Meilenstein auf dem Weg`);
    // S028: Der Zähler zählt nur den eigenen Weg, keine Abstecher.
    const k = pool.kapitel.find((x) => x.id === id);
    assert.equal(et.gesamt, k.unterkapitel.filter((u) => !u.extra).length);
  }
  // Klasse 6 Kapitel 10 (Marke `ab`, ADR 0060) bleibt unter E ein Abstecher.
  const k610 = pools[1].kapitel.find((k) => k.id === '6.10');
  L.indexiere(pools[1]);
  assert.ok(k610.unterkapitel.every((u) => L.istAbstecher(u, 'M')));
});

test('S030: Der Einstiegscheck schlägt höchstens das Zielniveau vor, darüber nur freiwillig', () => {
  assert.deepEqual(L.einstiegsVorschlag('M', 'G'), { krone: 'G', freiwillig: 'M' });
  assert.deepEqual(L.einstiegsVorschlag('G', 'G'), { krone: 'G', freiwillig: null });
  assert.deepEqual(L.einstiegsVorschlag('F', 'M'), { krone: 'F', freiwillig: null });
  assert.deepEqual(L.einstiegsVorschlag('E', null), { krone: 'E', freiwillig: null });
});

test('S037: Eine Aufgabe, deren Lösung heute zu sehen war, kommt heute nicht wieder, auch nicht in der Brücke', () => {
  const pool = pools[4], index = L.indexiere(pool), code = '9A-RAET';
  const lz = '9.1.1-P1', kandidaten = index.nach.get(`${lz}|G`) ?? [];
  assert.ok(kandidaten.length > 3, `${lz} hat zu wenige Aufgaben`);
  const t = '2026-11-19T10:00:00Z';
  for (let i = 0; i < 20; i++) {
    const stand = L.neuerSpeicherstand(code, '9a', '2026-11-18T10:00:00Z');
    const falsch = kandidaten[i % kandidaten.length];
    // Gestern waren alle anderen gelöst: Ohne Tagessperre käme die heute falsch gelöste Aufgabe als einzige ungelöste zuerst.
    for (const a of kandidaten) if (a !== falsch) L.verbuche(stand, a, loes(true), 'G', '2026-11-18T10:00:00Z', index);
    L.verbuche(stand, falsch, loes(false), 'G', t, index, { bruecke: true });
    for (let n = 0; n < 3; n++) {
      const a = L.naechsteAufgabe(index, stand, lz, 'G', Math.random, '2026-11-19T10:05:00Z');
      assert.notEqual(a.id, falsch.id);
      L.verbuche(stand, a, loes(true), 'G', '2026-11-19T10:05:00Z', index);
    }
    // Die Brücke nimmt sie heute auch nicht.
    const zweiter = L.neuerSpeicherstand(code, '9a', t);
    L.verbuche(zweiter, falsch, loes(false), 'G', t, index, { bruecke: true });
    const brueckeHeute = L.stelleBruecke(zweiter, index, { fuer: '9.1.2-Z1', zu: lz }, 'M', '2026-11-19T10:06:00Z', Math.random);
    assert.ok(!brueckeHeute.aufgaben.includes(falsch.id));
  }
});
