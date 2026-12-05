// Version 0.117 (ADR 0099): Bereich „Probeprüfung“ im Lehrer-Dashboard im echten Browser.
// Die Beispielklasse (5a) bekommt dafür die Probeprüfungen aus Klasse 10. Die Lehrkraft gibt Prüfung 2 frei; vier Kinder bekommen
// danach einen Stand: alles richtig, zwei Drittel richtig, schreibt noch A1, hat A1 abgegeben. Geprüft: Klassendatei, Tabelle,
// Schwächste Aufgaben (nur abgegebene Teile), Excel, „neu geben“, Druck, Beenden und „Frühere Probeprüfungen“.
// Aufruf: node tools/baue.mjs && node tests/browser-probepruefung-lehrer.mjs   (braucht Playwright; BILDER=<Ordner> für Fotos)
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import * as PP from '../src/gemeinsam/probepruefung.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const wurzel = new URL('../', import.meta.url);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
function muster(teil) {
  switch (teil.format) {
    case 'luecken': case 'tabelle': return Object.fromEntries(Object.entries(teil.luecken).map(([n, l]) => [n, String(l.loesung).replace('-', '−')]));
    case 'auswahl': return teil.optionen.filter((o) => o.richtig).map((o) => o.text);
    case 'bruch': return teil.loesung.replace('⁄', '/');
    case 'loesungen': return { anzahl: teil.loesungen.length, werte: [...teil.loesungen] };
    default: return teil.loesung;
  }
}

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
seite.on('dialog', (d) => d.accept());
await seite.addInitScript(() => {
  window.print = () => { window.gedruckt = (window.gedruckt ?? 0) + 1; };
  let pools;
  Object.defineProperty(window, 'MK_POOLS', { configurable: true, get: () => pools, set: (v) => { pools = v; if (v?.[10] && v[5]) { v[5].probepruefungen = v[10].probepruefungen; v[5].probezeiten = v[10].probezeiten; } } });
  const alt = Map.prototype.set;
  window.ablagen = new Set();
  Map.prototype.set = function setze(k, v) { if (typeof k === 'string' && k.endsWith('.json')) window.ablagen.add(this); return alt.call(this, k, v); };
});
await seite.goto(new URL('dist/Mathekingdom-Lehrer-ohne-Netz.html', wurzel).href);
await seite.click('#beispiel');
await seite.click('#kapitel-weiter');
await seite.click('[data-tab=probe]');
await seite.waitForSelector('#probe-freigabe');
const foto = (name) => (bilder ? seite.screenshot({ path: `${bilder}/${name}.png`, fullPage: true }) : null);
await foto('lehrer-probe-freigabe');
assert.equal(await seite.inputValue('#probe-min-a1'), '45');
assert.equal(await seite.inputValue('#probe-min-a2b'), '165');

// Freigeben: Prüfung 2, ohne Pause.
await seite.click('[data-probe-wahl=P2]');
await seite.fill('#probe-min-pause', '0');
await seite.click('#probe-freigeben');
await seite.waitForSelector('#probe-laeuft');
await seite.waitForFunction(() => [...window.ablagen].some((m) => (m.get('klassendatei.json') ?? '').includes('probepruefung')), null, { timeout: 15000 });
const kd = await seite.evaluate(() => [...window.ablagen].map((m) => m.get('klassendatei.json')).find((x) => x?.includes('probepruefung')));
const f = JSON.parse(JSON.parse(kd).inhalt).probepruefung;
assert.equal(f.pruefung, 'P2');
assert.deepEqual(f.minuten, { a1: 45, pause: 0, a2b: 165 });
assert.equal(f.a2bOffen, true);

// Vier Kinder schreiben.
const p2 = pool.probepruefungen[1];
const alle = p2.teile.flatMap((t) => t.aufgaben.flatMap((a) => a.teile.map((x) => ({ x, t: t.id }))));
const vor = (min) => new Date(Date.now() - min * 60000).toISOString();
const eintraege = [
  { pruefung: 'P2', beginn: vor(200), a1Ende: vor(160), a2Beginn: vor(140), ende: vor(10), antworten: Object.fromEntries(alle.map(({ x }) => [x.id, muster(x)])), wahl: ['B1', 'B2'] },
  { pruefung: 'P2', beginn: vor(200), a1Ende: vor(160), a2Beginn: vor(140), ende: vor(5), antworten: Object.fromEntries(alle.filter((_, i) => i % 3).map(({ x }) => [x.id, muster(x)])), wahl: ['B2', 'B3'] },
  { pruefung: 'P2', beginn: vor(30), antworten: Object.fromEntries(alle.filter(({ t }) => t === 'A1').map(({ x }) => [x.id, muster(x)])) },
  { pruefung: 'P2', beginn: vor(100), a1Ende: vor(60), antworten: Object.fromEntries(alle.filter(({ t }) => t === 'A1').slice(0, 4).map(({ x }) => [x.id, muster(x)])) },
];
const erwartet = PP.bewerte(p2, eintraege[1]);
await seite.evaluate(([fid, eintraege]) => {
  const maps = [...window.ablagen].filter((m) => m.has('klassendatei.json'));
  const codes = [...maps[0].keys()].filter((k) => /^5A-/.test(k)).slice(0, eintraege.length);
  codes.forEach((k, i) => { for (const m of maps) { const st = JSON.parse(m.get(k)); st.probepruefung = { [fid]: eintraege[i] }; st.geaendert = new Date().toISOString(); m.set(k, JSON.stringify(st)); } });
}, [f.id, eintraege]);
await seite.waitForSelector('[data-probe-kind] b', { timeout: 15000 });
const zeilen = await seite.$$eval('[data-probe-kind]', (z) => z.map((r) => [...r.cells].map((c) => c.innerText.trim())));
const mitStand = zeilen.filter((r) => r[1] !== 'noch nicht begonnen');
assert.equal(mitStand.length, 4);
const nach = Object.fromEntries(mitStand.map((r) => [r[1] + (r[5] === '50' ? '+' : ''), r]));
assert.deepEqual(nach['abgegeben+'].slice(2, 7), ['10', '20', '20', '50', 'B1, B2']);
assert.ok(mitStand.some((r) => r[1] === 'abgegeben' && r[5] === PP.punktText(erwartet.gesamt)), `zwei Drittel richtig: ${erwartet.gesamt}`);
// Wer noch in Teil A1 schreibt, zeigt keine Punkte, auch wenn alles richtig ist.
assert.deepEqual(nach['schreibt Teil A1'].slice(2, 6), ['–', '–', '–', '–']);
assert.equal(nach['darf Teil A2 und B beginnen'][2], '3,5');
const schwach = await seite.$$eval('#probe-schwach li', (l) => l.map((x) => x.innerText));
assert.equal(schwach.length, 5);
for (const s of schwach.filter((x) => x.includes('Teil A1'))) assert.match(s, /3 Kinder$/, 'A1-Mittel ohne das Kind, das noch schreibt');
assert.doesNotMatch(schwach.join(), /\d\.\d/, 'Kommazahlen mit Komma');
await seite.click('.probe-matrix summary');
assert.equal(await seite.$$eval('.probe-matrix tbody tr', (r) => r.length), 3);
await foto('lehrer-probe-ergebnisse');

const [datei] = await Promise.all([seite.waitForEvent('download'), seite.click('#probe-export')]);
assert.match(datei.suggestedFilename(), /^Mathekingdom_Probepruefung_P2_5a_\d{4}-\d\d-\d\d\.xlsx$/);

await seite.click('#probe-druck');
await seite.click('#probe-druck-loesung');
assert.equal(await seite.evaluate(() => window.gedruckt), 2);
assert.equal(await seite.$$eval('#mk-druck .druck-teil-block', (b) => b.length), 3);

// Neu geben: Das erste Kind beginnt wieder vorn.
const erstes = mitStand[0][0];
await seite.click(`tr:has(td:text-is("${erstes}")) [data-probe-neu]`);
await seite.waitForFunction((n) => [...document.querySelectorAll('[data-probe-kind]')].find((r) => r.cells[0].innerText.trim() === n)?.cells[1].innerText === 'noch nicht begonnen', erstes);

// Teil A2 und B zurückhalten und wieder freigeben.
await seite.click('#probe-a2b-zurueck');
await seite.waitForSelector('#probe-a2b-freigeben');
await seite.click('#probe-a2b-freigeben');
await seite.waitForSelector('#probe-a2b-zurueck');

// Beenden: Die Freigabe verschwindet aus der Klassendatei, die Ergebnisse bleiben sichtbar.
await seite.click('#probe-beenden');
await seite.waitForSelector('#probe-freigabe');
assert.match(await seite.$eval('#probe-frueher', (e) => e.innerText), /Probeprüfung 2, freigegeben am/);
assert.ok(await seite.$('#probe-ergebnisse'));
assert.equal(await seite.$$eval('[data-probe-neu]', (b) => b.length), 0, 'nach dem Ende kein „neu geben“');
await seite.waitForFunction(() => [...window.ablagen].every((m) => !(m.get('klassendatei.json') ?? '').includes('probepruefung')), null, { timeout: 15000 });
await foto('lehrer-probe-beendet');

assert.deepEqual(fehler, []);
await browser.close();
console.log('Lehrer-Dashboard Probeprüfung: Freigabe, Ergebnisse, Excel, Druck, neu geben, Beenden geprüft.');
