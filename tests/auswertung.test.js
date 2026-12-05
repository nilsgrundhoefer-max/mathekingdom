import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../src/schueler/logik.js';
import * as A from '../src/lehrer/auswertung.js';
import * as K from '../src/gemeinsam/krypto.js';

const pool = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-5.json', import.meta.url), 'utf8'));
const index = L.indexiere(pool);
const JETZT = '2026-11-17T10:30:00Z';
const neu = (code = '5A-AAAA') => L.neuerSpeicherstand(code, '5a', '2026-11-17T10:00:00Z');
const aufgaben = (lz, n) => index.nach.get(`${lz}|${n}`);
const b = (extra = {}) => ({ geloest: true, versuche: 1, eingaben: ['1'], fehlvorstellungen: [], hilfen: 0, dauer: 30, ...extra });
const S2 = '5.3.3-S2';

test('Schülercodes: richtiges Format, eindeutig, ohne verwechselbare Zeichen', () => {
  const codes = [];
  for (let i = 0; i < 200; i++) codes.push(A.erzeugeCode('5a', codes));
  assert.equal(new Set(codes).size, 200);
  for (const c of codes) { assert.ok(L.leseCode(c), c); assert.doesNotMatch(c.slice(3), /[01OIL]/); }
});

test('Kennzahlen eines Schülers', () => {
  const stand = neu();
  const g = aufgaben(S2, 'G'), f = aufgaben(S2, 'F');
  L.verbuche(stand, g[0], b({ dauer: 20 }), 'G', '2026-11-17T10:05:00Z');
  L.verbuche(stand, g[1], b({ geloest: false, versuche: 2, hilfen: 2, dauer: 60, fehlvorstellungen: ['sub-uebertrag-vergessen'] }), 'G', '2026-11-17T10:10:00Z');
  L.verbuche(stand, f[0], b({ hilfen: 3, dauer: 40 }), 'G', '2026-11-17T10:20:00Z');
  stand.geaendert = '2026-11-17T10:20:05Z';
  const k = A.kennzahlen(stand, 'G', JETZT);
  assert.equal(k.bearbeitet, 3);
  assert.equal(k.geloest, 2);
  assert.equal(k.tipp, 2); assert.equal(k.beispiel, 2); assert.equal(k.loesungsschritt, 1);
  assert.equal(k.hilfekaertchen, 5);
  assert.equal(k.zeitMedian, 40);
  assert.equal(Math.round(k.trainingAnteil * 100), 33);
  assert.equal(k.minutenStill, 10);
  assert.deepEqual(k.niveauverlauf, ['G', 'G', 'F']);
});

test('Auffälligkeiten: inaktiv, Raten, Training, viel Arbeit ohne Erfolg', () => {
  const stand = neu();
  const f = aufgaben(S2, 'F'), g = aufgaben(S2, 'G');
  for (let i = 0; i < 6; i++) L.verbuche(stand, f[i], b({ geloest: false, dauer: 3 }), 'G', '2026-11-17T10:05:00Z');
  for (let i = 0; i < 3; i++) L.verbuche(stand, g[i], b({ geloest: false }), 'G', '2026-11-17T10:06:00Z');
  stand.geaendert = '2026-11-17T10:06:00Z';
  // Version 0.79: „keine Eingabe“ gehört in den Bereich Jetzt und steht nur auf Wunsch dabei.
  assert.deepEqual(A.auffaelligkeiten(stand, 'G', JETZT).map((x) => x.art).sort(), ['ohne-erfolg', 'raten', 'training']);
  const arten = A.auffaelligkeiten(stand, 'G', JETZT, true).map((x) => x.art);
  assert.deepEqual(arten.sort(), ['inaktiv', 'ohne-erfolg', 'raten', 'training']);
  assert.deepEqual(A.auffaelligkeiten(neu(), 'G', JETZT), []);
});

test('Veränderter Speicherstand fällt auf', () => {
  const stand = neu();
  for (const a of aufgaben(S2, 'G').slice(0, 3)) L.verbuche(stand, a, b(), 'G', JETZT);
  assert.deepEqual(A.pruefeStand(stand, 'G'), []);
  stand.muenzen = 9999;
  stand.lernziele['5.3.3-S5'] = { erreichtAm: JETZT };
  assert.equal(A.pruefeStand(stand, 'G').length, 2);
});

test('Lernzielmatrix und Statistik der Klasse', () => {
  const eins = neu('5A-AAAA'), zwei = neu('5A-BBBB');
  for (const a of aufgaben(S2, 'G').slice(0, 3)) L.verbuche(eins, a, b(), 'G', JETZT);
  L.verbuche(zwei, aufgaben(S2, 'G')[0], b({ geloest: false, fehlvorstellungen: ['sub-uebertrag-vergessen'] }), 'G', JETZT);
  const staende = [{ code: '5A-AAAA', stand: eins }, { code: '5A-BBBB', stand: zwei }];
  const lernziele = A.lernzieleMitAufgaben(pool, index);
  assert.equal(lernziele.length, 125);
  const spalte = lernziele.findIndex((l) => l.id === S2);
  const matrix = A.lernzielmatrix(staende, lernziele, {});
  assert.equal(matrix[0].zellen[spalte].status, 'siegel');
  assert.equal(matrix[1].zellen[spalte].status, 'begonnen');
  assert.equal(matrix[1].zellen[0].status, 'offen');
  const st = A.lernzielStatistik(staende, lernziele)[spalte];
  assert.equal(st.bearbeitet, 4); assert.equal(st.quote, 0.75); assert.equal(st.erreicht, 1); assert.equal(st.schueler, 2);
  const fehler = A.fehlerStatistik(staende);
  assert.deepEqual(fehler, [{ fehlvorstellung: 'sub-uebertrag-vergessen', anzahl: 1, schueler: [{ code: '5A-BBBB', anzahl: 1 }] }]);
  assert.equal(A.aufgabenStatistik(staende, 2)[0].quote, 0.5);
});

test('Hilfe-Warteschlange: Reihenfolge nach Eingang, gleiche Lernziele werden gezählt', () => {
  const a = neu('5A-AAAA'), c = neu('5A-CCCC'), d = neu('5A-DDDD');
  L.rufeHilfe(a, aufgaben(S2, 'G')[0].id, '2026-11-17T10:20:00Z');
  L.rufeHilfe(c, aufgaben(S2, 'F')[1].id, '2026-11-17T10:10:00Z');
  const schlange = A.warteschlange([{ code: '5A-AAAA', stand: a }, { code: '5A-CCCC', stand: c }, { code: '5A-DDDD', stand: d }], index, JETZT);
  assert.deepEqual(schlange.map((r) => r.code), ['5A-CCCC', '5A-AAAA']);
  assert.equal(schlange[0].wartetMinuten, 20);
  assert.equal(schlange[0].gleiche, 2);
});

test('Klasse hängt: mehrere Schüler scheitern gerade am selben Lernziel', () => {
  const staende = ['5A-AAAA', '5A-BBBB', '5A-CCCC'].map((code) => {
    const stand = neu(code);
    for (const a of aufgaben(S2, 'G').slice(0, 2)) L.verbuche(stand, a, b({ geloest: false }), 'G', JETZT);
    return { code, stand };
  });
  assert.deepEqual(A.klasseHaengt(staende, index), [{ lernziel: S2, codes: ['5A-AAAA', '5A-BBBB', '5A-CCCC'] }]);
  assert.deepEqual(A.klasseHaengt(staende.slice(0, 2), index), []);
});

test('Berichtstabellen: acht Blätter, Namen aus der Namensliste', () => {
  const stand = neu();
  L.verbuche(stand, aufgaben(S2, 'G')[0], b(), 'G', JETZT);
  const blaetter = A.berichtstabellen([{ code: '5A-AAAA', stand }], pool, index, {}, () => 'Lena Muster', JETZT);
  assert.deepEqual(blaetter.map((x) => x.name), ['Übersicht', 'Lernzielmatrix', 'Lernziele', 'Typische Fehler', 'Aufgaben-Audit', 'Versuchsprotokoll', 'Nach AFB, Typ, Niveau', 'Alle Aufgaben']);
  assert.equal(blaetter[0].zeilen[1][0], 'Lena Muster');
  assert.equal(blaetter[5].zeilen.length, 2);
  for (const blatt of blaetter) for (const zeile of blatt.zeilen) assert.equal(zeile.length, blatt.zeilen[0].length, blatt.name);
});

test('Signatur: echte Klassendatei wird angenommen, veränderte abgelehnt', async () => {
  const schluessel = await K.erzeugeSchluessel();
  const datei = await K.unterschreibe({ klasse: '5a', aktuellesKapitel: '5.3' }, schluessel.privat);
  assert.deepEqual(await K.pruefeUnterschrift(datei, schluessel.oeffentlich), { klasse: '5a', aktuellesKapitel: '5.3' });
  assert.equal(await K.pruefeUnterschrift(datei.replace('5.3', '5.9'), schluessel.oeffentlich), null);
  assert.equal(await K.pruefeUnterschrift('{"aktuellesKapitel":"5.9"}', schluessel.oeffentlich), null);
  const fremd = await K.erzeugeSchluessel();
  assert.equal(await K.pruefeUnterschrift(datei, fremd.oeffentlich), null);
  assert.deepEqual(K.liesUngeprueft(datei), { klasse: '5a', aktuellesKapitel: '5.3' });
});

test('Live-Status: Hilferuf, blockiert, beobachten, im Flow, inaktiv, nicht da', () => {
  const g = aufgaben(S2, 'G');
  const mit = (tun) => { const st = neu(); tun(st); st.geaendert ??= JETZT; return A.livestatus(st, 'G', JETZT); };
  assert.equal(A.livestatus(null, 'G', JETZT).status, 'fehlt');
  assert.equal(mit((st) => { st.geaendert = '2026-11-16T10:00:00Z'; }).status, 'fehlt');
  assert.equal(mit((st) => { st.geaendert = JETZT; }).status, 'inaktiv');
  // drei richtige in Folge
  assert.equal(mit((st) => { for (let i = 0; i < 3; i++) L.verbuche(st, g[i], b(), 'G', '2026-11-17T10:2' + (i + 7) + ':00Z'); st.geaendert = JETZT; }).status, 'flow');
  // Version 0.79: Still ist, wer seit fünf Minuten nichts eingegeben hat, auch wenn der Stand gerade gespeichert wurde.
  assert.equal(mit((st) => { for (let i = 0; i < 3; i++) L.verbuche(st, g[i], b(), 'G', '2026-11-17T10:2' + i + ':00Z'); st.geaendert = JETZT; }).status, 'inaktiv');
  // Raten geht vor „kommt nicht weiter“: drei schnelle falsche Aufgaben.
  const raet = mit((st) => { for (let i = 0; i < 3; i++) L.verbuche(st, g[i], b({ geloest: false, versuche: 2, dauer: 8 }), 'G', '2026-11-17T10:2' + (i + 7) + ':00Z'); st.geaendert = JETZT; });
  assert.equal(raet.status, 'beobachten');
  assert.equal(raet.text, 'rät vermutlich');
  // Zweiter Versuch richtig: im Flow nur mit dem ersten Versuch.
  assert.equal(mit((st) => { for (let i = 0; i < 3; i++) L.verbuche(st, g[i], b({ versuche: 2 }), 'G', '2026-11-17T10:2' + (i + 7) + ':00Z'); st.geaendert = JETZT; }).status, 'arbeitet');
  // zwei ungelöste Aufgaben mit je zwei Versuchen: vier Fehlversuche in Folge
  const rot = mit((st) => { for (let i = 0; i < 2; i++) L.verbuche(st, g[i], b({ geloest: false, versuche: 2 }), 'G', '2026-11-17T10:2' + i + ':00Z'); st.geaendert = JETZT; });
  assert.equal(rot.status, 'blockiert');
  assert.equal(rot.fehlversuche, 4);
  // seit sechs Minuten an derselben Aufgabe
  assert.equal(mit((st) => { st.aktiv = { aufgabe: g[0].id, seit: '2026-11-17T10:24:00Z', fehlversuche: 0, hilfen: 0 }; }).status, 'blockiert');
  // Tipp gezogen
  const gelb = mit((st) => { st.aktiv = { aufgabe: g[0].id, seit: '2026-11-17T10:29:00Z', fehlversuche: 1, hilfen: 1 }; });
  assert.equal(gelb.status, 'beobachten');
  assert.match(gelb.kontext, /1 Hilfekärtchen gezogen, 1 Fehlversuch seit der letzten richtigen Aufgabe/);
  // Der Tipp, der von selbst aufgeht, ist kein gezogenes Kärtchen.
  const auto = mit((st) => { st.aktiv = { aufgabe: g[0].id, seit: '2026-11-17T10:29:00Z', fehlversuche: 1, hilfen: 1, tippVonSelbst: true }; });
  assert.equal(auto.status, 'arbeitet');
  assert.doesNotMatch(auto.kontext, /Hilfekärtchen/);
  // Hilferuf geht vor
  const ruf = mit((st) => { L.rufeHilfe(st, g[0].id, '2026-11-17T10:27:00Z'); });
  assert.equal(ruf.status, 'hilfe');
  assert.equal(ruf.minuten, 3);
  // alte Fehlversuche von gestern machen niemanden rot
  assert.notEqual(mit((st) => { for (let i = 0; i < 2; i++) L.verbuche(st, g[i], b({ geloest: false, versuche: 2 }), 'G', '2026-11-16T10:2' + i + ':00Z'); st.aktiv = { aufgabe: g[2].id, seit: '2026-11-17T10:29:30Z' }; }).status, 'blockiert');
});

test('Impulse: Lernbegleiter, Fehlerhäufung, Schnellläufer', () => {
  const g = aufgaben(S2, 'G');
  const gut = neu('5A-GUTE');
  for (let i = 0; i < 3; i++) L.verbuche(gut, g[i], b(), 'G', '2026-11-17T10:2' + (i + 7) + ':00Z');
  gut.geaendert = JETZT;
  assert.ok(gut.lernziele[S2]);
  const schwach = neu('5A-HILF');
  const staende = [{ code: '5A-GUTE', stand: gut }, { code: '5A-HILF', stand: schwach }];
  assert.deepEqual(A.lernbegleiter(staende, S2, {}, JETZT, '5A-HILF'), ['5A-GUTE']);
  assert.deepEqual(A.lernbegleiter(staende, S2, {}, JETZT, '5A-GUTE'), []);

  const drei = ['5A-AAAA', '5A-BBBB', '5A-CCCC'].map((code) => {
    const st = neu(code);
    L.verbuche(st, g[0], b({ geloest: false, versuche: 2, fehlvorstellungen: ['sub-uebertrag-vergessen'] }), 'G', '2026-11-17T10:20:00Z');
    return { code, stand: st };
  });
  assert.deepEqual(A.fehlerHaeufung(drei, JETZT), [{ fehlvorstellung: 'sub-uebertrag-vergessen', codes: ['5A-AAAA', '5A-BBBB', '5A-CCCC'] }]);
  assert.deepEqual(A.fehlerHaeufung(drei.slice(0, 2), JETZT), []);

  // Station Subtrahieren ganz abgeschlossen
  const fertig = neu('5A-FERT');
  for (const kurz of ['S1', 'S2', 'S3', 'S4', 'S5']) for (let i = 0; i < 3; i++) L.verbuche(fertig, aufgaben(`5.3.3-${kurz}`, 'G')[i], b(), 'G', '2026-11-17T10:15:00Z');
  const lauf = A.schnelllaeufer([{ code: '5A-FERT', stand: fertig }, ...staende], pool, index, { '5A-FERT': 'G' }, JETZT);
  assert.equal(lauf.length, 1);
  assert.deepEqual([lauf[0].code, lauf[0].milestone, lauf[0].naechstes], ['5A-FERT', '5.3.3', 'M']);
  // Lehrer-Audit 0.116 (B02): nur Meilensteine des Aktuellen Kapitels.
  assert.equal(A.schnelllaeufer([{ code: '5A-FERT', stand: fertig }], pool, index, { '5A-FERT': 'G' }, JETZT, '5.3').length, 1);
  assert.equal(A.schnelllaeufer([{ code: '5A-FERT', stand: fertig }], pool, index, { '5A-FERT': 'G' }, JETZT, '5.1').length, 0);
});

test('Anforderungsbereiche, Wirkung der Hilfen und Aufgaben-Audit', () => {
  assert.ok(pool.aufgaben.every((a) => [1, 2, 3].includes(a.afb)));
  assert.ok(pool.aufgaben.some((a) => a.afb === 3));
  const stand = neu();
  const g = aufgaben(S2, 'G');
  L.verbuche(stand, g[0], b(), 'G', JETZT);
  L.verbuche(stand, g[1], b({ geloest: false, versuche: 2, hilfen: 1, eingaben: ['77', '77'] }), 'G', JETZT);
  const profil = A.afbProfil(stand, index);
  // Version 0.79: unter sechs Bearbeitungen keine Quote.
  assert.deepEqual(profil[1], { bearbeitet: 2, quote: null });
  assert.equal(profil[3].quote, null);
  for (let i = 2; i < 6; i++) L.verbuche(stand, g[i], b({ versuche: i === 5 ? 2 : 1 }), 'G', JETZT);
  assert.deepEqual(A.afbProfil(stand, index)[index.aufgabe.get(g[0].id).afb].bearbeitet >= 1, true);
  const n = A.hilfenNutzung(stand);
  assert.equal(n.mit, 1); assert.equal(n.danachGeloest, 0);
  assert.deepEqual(n.je.tipp, { gezogen: 1, danachGeloest: 0 });
  // Lösungsquote: erster Versuch, „am Ende richtig“ daneben.
  const kz = A.kennzahlen(stand, 'G', JETZT);
  assert.equal(kz.quote, 4 / 6); assert.equal(kz.amEnde, 5 / 6);

  const staende = ['5A-AAAA', '5A-BBBB', '5A-CCCC'].map((code) => {
    const st = neu(code);
    L.verbuche(st, g[0], b({ geloest: false, versuche: 2, eingaben: ['77', '77'] }), 'G', JETZT);
    st.abbrueche.push({ t: JETZT, aufgabe: g[0].id, fehlversuche: 1, hilfen: 0 });
    return { code, stand: st };
  });
  // Version 0.79: „Prüfen“ erst ab fünf Bearbeitungen.
  assert.equal(A.aufgabenAudit(staende, index)[0].auffaellig, false);
  staende[0].stand.versuche.push({ ...staende[0].stand.versuche[0] }, { ...staende[0].stand.versuche[0] });
  const [a] = A.aufgabenAudit(staende, index);
  assert.equal(a.aufgabe, g[0].id);
  assert.equal(a.quote, 0);
  assert.equal(a.abbrueche, 3);
  assert.equal(a.abbruchquote, 3 / 8);
  assert.equal(a.haeufigsteFalsche, '77');
  assert.equal(a.haeufigsteAnzahl, 10);
  assert.equal(a.auffaellig, true);
});

test('Klassendatei: gesperrte Stationen und Nachricht je Schüler', () => {
  const e = L.einstellungen({ sperren: { '5.3.3': ['5A-AAAA'], '5.4.5': ['5A-BBBB'] }, nachrichten: { '5A-AAAA': { t: JETZT, text: 'Komm bitte nach vorn.' } } }, '5A-AAAA', pool);
  assert.deepEqual([...e.gesperrteMeilensteine], ['5.3.3']);
  assert.equal(e.nachricht.text, 'Komm bitte nach vorn.');
  assert.equal(L.einstellungen(null, '5A-AAAA', pool).gesperrteMeilensteine.size, 0);
});

test('PIN: vier Ziffern, Prüfwert statt PIN, falsche PIN fällt durch', async () => {
  for (let i = 0; i < 50; i++) assert.match(K.neuePin(), /^\d{4}$/);
  const eintrag = await K.pinEintrag('4711');
  assert.deepEqual(Object.keys(eintrag).sort(), ['salz', 'wert']);
  assert.ok(!JSON.stringify(eintrag).includes('4711'));
  assert.equal(await K.pruefePin('4711', eintrag), true);
  assert.equal(await K.pruefePin(' 4711 ', eintrag), true);
  assert.equal(await K.pruefePin('4712', eintrag), false);
  assert.equal(await K.pruefePin('', eintrag), false);
  assert.notEqual((await K.pinEintrag('4711')).wert, eintrag.wert); // eigenes Salz je Schüler
  assert.deepEqual(L.einstellungen({ pins: { '5A-AAAA': eintrag } }, '5A-AAAA', pool).pin, eintrag);
  assert.equal(L.einstellungen({ pins: {} }, '5A-AAAA', pool).pin, null);
});

test('Auswertung nach AFB, Aufgabentyp und Linie, Sichten auf einzelne Aufgaben', () => {
  const g = aufgaben(S2, 'G');
  const eins = neu('5A-AAAA'), zwei = neu('5A-BBBB');
  L.verbuche(eins, g[0], b(), 'G', JETZT);
  L.verbuche(zwei, g[0], b(), 'G', JETZT);
  L.verbuche(eins, g[1], b({ geloest: false, versuche: 2, eingaben: ['1', '2'] }), 'G', JETZT);
  zwei.abbrueche.push({ t: JETZT, aufgabe: g[2].id, fehlversuche: 0, hilfen: 0 });
  const u = A.aufgabenUebersicht([{ code: '5A-AAAA', stand: eins }, { code: '5A-BBBB', stand: zwei }], pool, index);
  assert.equal(u.aufgaben.length, pool.aufgaben.length);
  // Gruppen: Summen stimmen mit dem Pool und den Bearbeitungen überein.
  for (const gruppen of [u.afb, u.format, u.niveau]) {
    assert.equal(gruppen.reduce((s, x) => s + x.imPool, 0), pool.aufgaben.length);
    assert.equal(gruppen.reduce((s, x) => s + x.bearbeitet, 0), 3);
    assert.equal(gruppen.reduce((s, x) => s + x.abbrueche, 0), 1);
  }
  const linieG = u.niveau.find((x) => x.wert === 'G');
  assert.deepEqual([linieG.genutzt, linieG.bearbeitet, Math.round(linieG.quote * 100), linieG.abbruchquote], [2, 3, 67, 0.25]);
  assert.equal(u.niveau.find((x) => x.wert === 'E').quote, null);
  assert.equal(u.format.find((x) => x.wert === g[0].format).name, A.FORMAT_NAMEN[g[0].format]);
  // Sichten
  const ids = (sicht, filter) => A.aufgabenSicht(u.aufgaben, sicht, filter).map((a) => a.aufgabe);
  assert.deepEqual(ids('geloest'), [g[0].id]);
  assert.deepEqual(ids('schwierig'), [g[1].id, g[0].id]);
  // Lehrer-Audit 0.116 (B05): „nie gelöst“ erst ab drei verschiedenen Kindern. Hier hat nur eines die Aufgabe bearbeitet.
  assert.deepEqual(ids('nieGeloest'), []);
  assert.equal(u.aufgaben.find((a) => a.aufgabe === g[1].id).kinder, 1);
  assert.equal(u.aufgaben.find((a) => a.aufgabe === g[0].id).kinder, 2);
  assert.deepEqual([A.genugDaten({ kinder: 2 }), A.genugDaten({ kinder: 3 })], [false, true]);
  assert.deepEqual(ids('abgebrochen'), [g[2].id]);
  // Nie bearbeitet: nur aus Lernziel und Linie, an denen gearbeitet wurde, und ohne die abgebrochene Aufgabe.
  assert.deepEqual(ids('nie'), g.slice(3).map((a) => a.id).sort());
  assert.deepEqual(ids('bearbeitet', { niveau: 'E' }), []);
  assert.deepEqual(ids('bearbeitet', { milestone: '5.3.3', afb: g[0].afb, format: g[0].format }).includes(g[0].id), true);
});

test('Lernzielstand: offen, begonnen, wackelig, Siegel; Bereich beim Öffnen', () => {
  const stand = neu();
  assert.equal(A.lernzielZustand(stand, S2), 'offen');
  const g = aufgaben(S2, 'G');
  L.verbuche(stand, g[0], b({ geloest: false }), 'G', JETZT);
  assert.equal(A.lernzielZustand(stand, S2), 'begonnen');
  for (const a of g.slice(1, 4)) L.verbuche(stand, a, b({ geloest: false }), 'G', JETZT);
  assert.equal(A.lernzielZustand(stand, S2), 'wackelig', 'vier Aufgaben, keine gelöst');
  const zwei = neu();
  for (const a of g.slice(0, 2)) L.verbuche(zwei, a, b({ hilfen: 3, karten: L.KARTEN }), 'G', JETZT);
  assert.equal(A.lernzielZustand(zwei, S2), 'wackelig', 'zweimal Lösungsschritt');
  zwei.lernziele[S2] = { erreichtAm: JETZT };
  assert.equal(A.lernzielZustand(zwei, S2), 'siegel');
  assert.equal(A.jemandAktiv([{ code: 'x', stand }], '2026-11-17T10:35:00Z'), true);
  assert.equal(A.jemandAktiv([{ code: 'x', stand }], '2026-11-17T11:30:00Z'), false);
});

test('Selbsteinschätzung: Tendenz ab drei Meilensteinen, Impuls nach dreimal unterschätzt', () => {
  const stand = neu();
  const meilensteine = pool.kapitel[2].unterkapitel.filter((u) => u.lernziele.every((l) => !index.lernzielMitAufgaben.has(l.id) || aufgaben(l.id, 'M')?.length));
  const geschafft = (u, gewaehlt, niveau, t) => {
    L.merkeWahl(stand, index, u, gewaehlt, t);
    for (const l of u.lernziele.filter((x) => index.lernzielMitAufgaben.has(x.id))) {
      for (const a of [...aufgaben(l.id, niveau)].sort((x, y) => y.afb - x.afb).slice(0, 3)) L.verbuche(stand, a, b(), 'M', t, index);
    }
  };
  geschafft(meilensteine[0], 'G', 'M', '2026-11-17T10:01:00Z');
  geschafft(meilensteine[1], 'G', 'M', '2026-11-17T10:02:00Z');
  let se = A.selbsteinschaetzung(stand, pool);
  assert.equal(se.tendenz, null, 'erst ab drei bewerteten Meilensteinen');
  assert.equal(se.liste[0].urteil, 'unterschaetzt');
  assert.deepEqual(A.unterschaetzer([{ code: '5A-AAAA', stand }], pool, {}), []);
  geschafft(meilensteine[2], 'F', 'M', '2026-11-17T10:03:00Z');
  se = A.selbsteinschaetzung(stand, pool);
  assert.equal(se.tendenz, 'eher zu niedrig');
  const impuls = A.unterschaetzer([{ code: '5A-AAAA', stand }], pool, {});
  assert.equal(impuls.length, 1);
  assert.equal(impuls[0].naechstes, 'E');
});

test('Lernzielstand: Siegel mit Fehler im Rückblick ist aufzufrischen und zählt weiter als Siegel', () => {
  const stand = { lernziele: { 'x-1': { erreichtAm: '2026-11-01T10:00:00Z' } }, versuche: [], rueckblick: { 'x-1': { stufe: 0, aufzufrischen: true } } };
  assert.equal(A.lernzielZustand(stand, 'x-1'), 'aufzufrischen');
  assert.ok(A.hatSiegel('aufzufrischen'));
  stand.rueckblick['x-1'].aufzufrischen = false;
  assert.equal(A.lernzielZustand(stand, 'x-1'), 'siegel');
});

test('Sicherheitsprofil und Tafelbild: Vierfeldertafel und häufigste erste falsche Antworten', () => {
  const v = (aufgabe, sicher, richtig, versuche, eingaben, fehlvorstellungen = []) => ({ aufgabe, sicher, richtig, versuche, eingaben, fehlvorstellungen });
  const a = { code: 'A', stand: { versuche: [v('x', true, true, 1, ['5']), v('x', true, false, 2, ['7', '8'], ['f1'])] } };
  const b = { code: 'B', stand: { versuche: [v('x', false, true, 2, ['7', '5'], ['f1']), v('y', undefined, true, 1, ['1'])] } };
  const p = A.sicherheitsProfil([...a.stand.versuche, ...b.stand.versuche]);
  assert.deepEqual([p.gesamt, p.sicherRichtig, p.sicherFalsch, p.unsicherRichtig, p.unsicherFalsch], [3, 1, 1, 0, 1]);
  assert.deepEqual(p.fehler, [{ fehlvorstellung: 'f1', anzahl: 1 }]);
  assert.equal(A.tafelAufgabe([a, b], 'f1'), 'x');
  assert.deepEqual(A.tafelbild([a, b], 'x'), { bearbeitet: 3, richtig: 1, falsche: [{ antwort: '7', anzahl: 2 }] });
  assert.deepEqual(A.heftQuote({ heftchecks: [{ richtig: true }, { richtig: false }] }), { gesamt: 2, richtig: 1, quote: 0.5 });
});

test('Vorwissen: Anteil gelöster Einstiegsaufgaben je Meilenstein, Empfehlungen und Übersprungene', () => {
  const kapitel = pool.kapitel.find((k) => k.id === '5.3');
  const a = neu('5A-AAAA'), c = neu('5A-CCCC');
  const e = L.stelleEinstieg(a, index, kapitel, JETZT);
  for (const id of [...e.aufgaben]) L.trageEinstiegEin(a, '5.3', index.aufgabe.get(id), { geloest: true, eingaben: [], fehlvorstellungen: [], dauer: 5 }, JETZT);
  L.ueberspringeEinstieg(c, '5.3', JETZT);
  const v = A.vorwissen([{ code: 'a', stand: a }, { code: 'c', stand: c }], pool, '5.3');
  assert.equal(v.fertig, 1);
  assert.equal(v.uebersprungen, 1);
  assert.deepEqual(v.empfehlungen, { M: 1 }, 'ohne Fehler wird Gold empfohlen, nie Purpur (ADR 0041)');
  assert.ok(v.meilensteine.length >= 3);
  assert.ok(v.meilensteine.every((m) => m.quote === 1));
  assert.equal(v.meilensteine.reduce((n, m) => n + m.gesamt, 0), e.aufgaben.length);
  // Einstiegsaufgaben machen kein Lernziel „begonnen“.
  assert.ok(e.aufgaben.every((id) => A.lernzielZustand(a, index.aufgabe.get(id).lernziel) === 'offen'));
});

test('Brücken-Impuls: wackelig in dieser Stunde und eine Voraussetzung ohne Siegel', () => {
  const stand = neu();
  const g = aufgaben(S2, 'G');
  for (let i = 0; i < 4; i++) L.verbuche(stand, g[i], b({ geloest: false, versuche: 2 }), 'G', '2026-11-17T10:10:00Z');
  const liste = A.brueckenImpulse([{ code: '5A-AAAA', stand }], index, JETZT);
  assert.equal(liste.length, 1);
  assert.equal(liste[0].lernziel, S2);
  assert.equal(liste[0].genommen, false);
  assert.ok(liste[0].voraussetzungen.some((v) => v.zustand === 'offen'));
  assert.deepEqual(A.brueckenImpulse([{ code: '5A-AAAA', stand }], index, '2026-11-17T14:00:00Z'), [], 'nur in der laufenden Stunde');
});

test('Grundlagen-Hinweis: erst ab dem zweiten Mal, mit dem Baustein des Lernziels', () => {
  const einmal = neu('5A-AAAA'), zweimal = neu('5A-BBBB');
  einmal.grundlage = { [S2]: { aktiv: true, ab: 0, mal: 1, t: JETZT } };
  zweimal.grundlage = { [S2]: { aktiv: false, ab: 0, mal: 2, t: JETZT, zurueckAb: 8 }, '5.3.2-A2': { aktiv: true, ab: 0, mal: 1, t: JETZT } };
  const hinweise = A.grundlagenHinweise([{ code: '5A-AAAA', stand: einmal }, { code: '5A-BBBB', stand: zweimal }, { code: '5A-CCCC', stand: neu('5A-CCCC') }], index);
  assert.equal(hinweise.length, 1);
  assert.deepEqual({ ...hinweise[0], baustein: undefined }, { code: '5A-BBBB', lernziel: S2, mal: 2, aktiv: false, baustein: undefined });
  assert.match(hinweise[0].baustein, /Entbündeln/);
});

test('Lässt nach: die letzten zwei Wegstücke von heute deutlich unter dem Schnitt davor (ADR 0016)', () => {
  const tag = L.tagVon(JETZT);
  const mit = (quoten) => ({ ...neu(), wegstuecke: quoten.map((richtig) => ({ t: JETZT, bis: JETZT, tag, richtig, gesamt: 5, muenzen: 0 })) });
  assert.equal(A.laesstNach(mit([5, 1]), JETZT), null, 'erst ab drei Wegstücken');
  assert.ok(A.laesstNach(mit([5, 4, 2, 2]), JETZT));
  assert.equal(A.laesstNach(mit([5, 4, 2, 4]), JETZT), null, 'nur ein schwaches Wegstück');
  assert.equal(A.laesstNach(mit([4, 3, 3]), JETZT), null, 'nicht deutlich genug');
  const gestern = mit([5, 5, 1, 1]);
  gestern.wegstuecke.forEach((w) => { w.tag = '2026-11-16'; });
  assert.equal(A.laesstNach(gestern, JETZT), null, 'nur heute zählt');
  // Im Live-Status: arbeitet sonst unauffällig, also „lässt nach“.
  const stand = mit([5, 5, 2, 2]);
  const g = aufgaben(S2, 'G');
  L.verbuche(stand, g[0], b(), 'G', '2026-11-17T10:29:00Z');
  stand.geaendert = '2026-11-17T10:29:30Z';
  assert.equal(A.livestatus(stand, 'G', JETZT).status, 'laesstnach');
});

test('Hilferuf-Grund: Warteschlange und Live-Status nennen den Anlass (ADR 0041)', () => {
  const a = neu('5A-AAAA');
  L.rufeHilfe(a, index.aufgaben?.[0]?.id ?? 'x', JETZT, 'schwer');
  const [ruf] = A.warteschlange([{ code: '5A-AAAA', stand: a }], index, JETZT);
  assert.equal(ruf.anlass, 'schwer');
  const st = A.livestatus(a, 'M', JETZT);
  assert.equal(st.status, 'hilfe');
  assert.match(st.text, /zu schwer/);
});

// ---------- Version 0.79 (ADR 0067) ----------
test('Überwunden zählt nur Aufgaben, bei denen die Fehlvorstellung hinterlegt ist', () => {
  const alle = aufgaben(S2, 'G').concat(aufgaben(S2, 'F'), aufgaben(S2, 'M'));
  const fv = L.fehlvorstellungenDer(alle.find((a) => L.fehlvorstellungenDer(a).size)).values().next().value;
  const mit = alle.filter((a) => L.fehlvorstellungenDer(a).has(fv)), ohne = alle.filter((a) => !L.fehlvorstellungenDer(a).has(fv));
  assert.ok(mit.length >= 4 && ohne.length >= 3, `${mit.length} mit, ${ohne.length} ohne`);
  const v = (a, richtig, t) => ({ aufgabe: a.id, lernziel: S2, richtig, versuche: 1, fehlvorstellungen: richtig ? [] : [fv], t });
  const liste = [v(mit[0], false, '2026-11-17T10:00:00Z'), ...ohne.slice(0, 3).map((a, i) => v(a, true, `2026-11-17T10:0${i + 1}:00Z`))];
  assert.equal(L.fehlvorstellungsStand(liste, index)[0].status, 'aktiv', 'unpassende Aufgaben überwinden nichts');
  assert.equal(L.fehlvorstellungsStand(liste)[0].status, 'ueberwunden', 'ohne Index gilt die alte Zählung');
  liste.push(...mit.slice(1, 4).map((a, i) => v(a, true, `2026-11-17T10:1${i}:00Z`)));
  assert.equal(L.fehlvorstellungsStand(liste, index)[0].status, 'ueberwunden');
  // Für die Lehrkraft: einmal gezeigt ist noch kein aktiver Fehler.
  assert.equal(A.fehlerStand([liste[0]], index)[0].status, 'einmal');
  assert.equal(A.fehlerStand([liste[0], v(mit[1], false, '2026-11-17T10:30:00Z')], index)[0].status, 'aktiv');
});

test('„Kommen hier nicht weiter“ wertet nur die laufende Stunde', () => {
  const staende = ['5A-AAAA', '5A-BBBB', '5A-CCCC'].map((code) => {
    const stand = neu(code);
    for (const a of aufgaben(S2, 'G').slice(0, 3)) L.verbuche(stand, a, b({ geloest: false, versuche: 2 }), 'G', '2026-11-17T10:10:00Z');
    return { code, stand };
  });
  assert.equal(A.klasseHaengt(staende, index, 3, JETZT).length, 1);
  assert.deepEqual(A.klasseHaengt(staende, index, 3, '2026-11-18T10:30:00Z'), []);
});

test('Kann mehr: wer rät oder schon auf E steht, fehlt', () => {
  const stand = neu();
  assert.deepEqual(A.kannMehr([{ code: stand.code, stand }], pool, index, { standard: 'G' }, JETZT), []);
  assert.deepEqual(A.kannMehr([{ code: stand.code, stand }], pool, index, { standard: 'E' }, JETZT), []);
});

test('Ausgelassene Meilensteine: „Pflicht ab M“ ohne Bearbeitung bei Zielniveau darunter (0.80)', () => {
  const pool6 = JSON.parse(readFileSync(new URL('../aufgabenpool/klasse-6.json', import.meta.url), 'utf8'));
  const kap3 = pool6.kapitel.find((k) => k.id === '6.3'), kap7 = pool6.kapitel.find((k) => k.id === '6.7');
  const staende = [{ code: '6A-AAAA', stand: L.neuerSpeicherstand('6A-AAAA', '6a', JETZT) }, { code: '6A-BBBB', stand: L.neuerSpeicherstand('6A-BBBB', '6a', JETZT) }];
  const ziele = { '6A-AAAA': 'G', '6A-BBBB': 'M' };
  const liste = A.ausgelasseneMeilensteine(staende, kap3, ziele);
  assert.deepEqual(liste.map((x) => x.id), ['6.3.2', '6.3.3']);
  assert.deepEqual(liste[0].codes, ['6A-AAAA']);
  // Der Dreisatz ist seit 0.80 für alle Pflicht.
  assert.equal(kap7.unterkapitel.find((u) => u.id === '6.7.6').pflicht, undefined);
  assert.deepEqual(A.ausgelasseneMeilensteine(staende, kap7, ziele), []);
});

// Version 0.81 (ADR 0067)
test('Unterrichtszeit: Montag bis Freitag von 7 bis 16 Uhr', () => {
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 1, 7, 0)), true);   // Dienstag
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 1, 15, 59)), true);
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 1, 16, 0)), false);
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 1, 6, 59)), false);
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 5, 10, 0)), false); // Samstag
  assert.equal(A.istUnterrichtszeit(new Date(2026, 11, 6, 10, 0)), false); // Sonntag
});

test('Elternbericht: Zahlen statt Quoten, Siegel als „kann“, begonnene Lernziele als „übt“', () => {
  const stand = neu('5A-AAAA');
  for (const a of aufgaben(S2, 'G').slice(0, 3)) L.verbuche(stand, a, b(), 'G', JETZT);
  const anderes = A.lernzieleMitAufgaben(pool, index).find((l) => l.kapitel === '5.3' && l.id !== S2);
  L.verbuche(stand, aufgaben(anderes.id, 'G')[0], b({ geloest: false, versuche: 2 }), 'G', JETZT);
  const e = A.elternbericht(stand, pool, index);
  assert.deepEqual({ tage: e.tage, aufgaben: e.aufgaben, sofortRichtig: e.sofortRichtig, amEndeRichtig: e.amEndeRichtig }, { tage: 1, aufgaben: 4, sofortRichtig: 3, amEndeRichtig: 3 });
  assert.deepEqual(e.kapitel, [pool.kapitel.find((k) => k.id === '5.3').titel]);
  assert.deepEqual(e.kann, [A.lernzieleMitAufgaben(pool, index).find((l) => l.id === S2).text]);
  assert.deepEqual(e.uebt, [anderes.text]);
  assert.ok(!JSON.stringify(e).match(/AFB|Anforderungsbereich|Notiz/));
});
