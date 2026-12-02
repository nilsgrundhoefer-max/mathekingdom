// Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060) im echten Browser: Jede der 240 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1200 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, der erste typische Fehler als falsch. Bei Aufgaben mit π ≈ 3,14 gilt auch der Wert der π-Taste.
// Kein Bild ist breiter als die Karte, keine Beschriftung ragt hinaus. Heftaufgaben tragen das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-6-flaechen.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { schreibe, inGrundeinheit } from '../src/schueler/groessen.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-6.json', wurzel), 'utf8'));
const aufgaben = pool.aufgaben.filter((a) => a.id.startsWith('6.10.'));
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
// Beispielbilder für Nils: je eine typische Aufgabe der Bilder und Eingaben, die erste passende.
const MUSTER = [
  ['dreieck-raster', (a) => a.lernziel === '6.10.1-D1' && a.bild?.raster],
  ['dreieck-hoehe-skizze', (a) => a.lernziel === '6.10.1-D1' && a.bild?.skizze && a.format === 'groesse'],
  ['parallelogramm-skizze', (a) => a.lernziel === '6.10.2-P1' && a.bild?.skizze && a.format === 'groesse'],
  ['trapez-skizze', (a) => a.lernziel === '6.10.3-T1' && a.bild?.skizze && a.format === 'groesse'],
  ['trapez-rueckwaerts', (a) => a.lernziel === '6.10.3-T2' && a.bild?.skizze && a.format === 'luecken'],
  ['formel-begruenden', (a) => a.lernziel === '6.10.2-P1' && a.format === 'auswahl' && a.bild],
  ['kreis-umfang-heft', (a) => a.lernziel === '6.10.4-K1' && a.bild?.skizze && a.heftaufgabe],
  ['kreis-flaeche-raster', (a) => a.lernziel === '6.10.4-K2' && a.bild?.raster && a.heftaufgabe],
  ['kreisring', (a) => /Kreisring/.test(a.text)],
  ['zusammengesetzt-zerlegt', (a) => a.lernziel === '6.10.5-Z1' && a.bild?.skizze && a.format === 'luecken'],
  ['zusammengesetzt-halbkreis', (a) => a.lernziel === '6.10.5-Z2' && a.bild?.skizze && /Halbkreis/.test(a.text) && a.format === 'groesse'],
  ['fehlersuche', (a) => a.lernziel === '6.10.5-Z1' && /Prüfe die Rechnung/.test(a.text)],
];
const FOTOS = Object.fromEntries(MUSTER.map(([name, f]) => [aufgaben.find(f)?.id, name]).filter(([id]) => id));

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: bilder ? 2 : 1 });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.MK_PROBE = true; window.ergebnisse = []; window.addEventListener('message', (ev) => { if (ev.data?.mkProbeErgebnis) window.ergebnisse.push(ev.data.mkProbeErgebnis); }); });
await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);

const zeige = async (id) => {
  // Die alte Karte wird markiert. Sonst findet der Test bei derselben Aufgabe noch die alte Karte und füllt sie aus, bevor die neue kommt.
  await seite.evaluate((kennung) => { document.querySelector('section.aufgabe')?.setAttribute('data-alt', '1'); window.ergebnisse.length = 0; window.postMessage({ mkProbe: kennung }, '*'); }, id);
  await seite.waitForSelector(`section.aufgabe[data-aufgabe="${id}"]:not([data-alt])`);
};
const teileBruch = (text) => { const m = String(text).match(/^(−)?(?:(\d+)\D)?(\d+)⁄(\d+)$/); return { minus: Boolean(m[1]), g: m[2], z: m[3], n: m[4] }; };
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);

const groesse = async (auf, wert, einheit = auf.einheit) => {
  const [zahl, e] = typeof wert === 'string' ? [wert, einheit] : schreibe(wert, einheit, true).split(/\s(?=\S+$)/);
  await seite.fill('input[name=zahl]', zahl); if (auf.einheiten) await seite.selectOption('select[name=einheit]', e);
};
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', String(falsch ?? auf.loesung));
  else if (auf.format === 'groesse') await groesse(auf, falsch ?? auf.loesung);
  else if (auf.format === 'zahlenstrahl') await seite.click(`svg.zahlenstrahl [data-wert="${falsch ?? auf.loesung}"]`);
  else if (auf.format === 'bruch') {
    const b = teileBruch(falsch ?? auf.loesung);
    // Ohne Feld für die Ganzen tippt das Kind eine gemischte Zahl als unechten Bruch.
    if (!auf.gemischt && b.g) { b.z = String(Number(b.g) * Number(b.n) + Number(b.z)); b.g = undefined; }
    if (b.minus) await seite.click('.brucheingabe button.vorzeichen');
    if (auf.gemischt) await seite.fill('input[name=bruch-g]', b.g ?? '');
    await seite.fill('input[name=bruch-z]', b.z); await seite.fill('input[name=bruch-n]', b.n);
  } else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, String(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'ordnen') {
    for (const [platz, karte] of auf.loesung.entries()) for (let k = 0; k < auf.karten.length; k++) {
      const i = JSON.parse(await seite.inputValue('input[name=ordnung]')).indexOf(karte);
      if (i <= platz) break;
      await seite.click(`ol.ordnen li:nth-child(${i + 1}) button.links`);
    }
    if (await seite.evaluate(() => document.querySelector('input[name=ordnung]').dataset.bewegt !== '1')) { await seite.click('ol.ordnen li:nth-child(1) button.rechts'); await seite.click('ol.ordnen li:nth-child(2) button.links'); }
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

// Das Ergebnis mit der π-Taste, auf zwei Nachkommastellen in der Einheit der Aufgabe gerundet.
const mitTaste = (auf, faktor) => ((auf.loesung * faktor) / inGrundeinheit('1', auf.einheit)).toFixed(2).replace('.', ',');
let falschGeprueft = 0, heft = 0, taste = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  const draussen = await seite.evaluate(() => {
    const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
    for (const el of document.querySelectorAll('section.aufgabe svg, section.aufgabe table')) {
      const r = el.getBoundingClientRect();
      if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push(`${el.tagName} breiter als die Karte`);
      if (el.tagName.toLowerCase() === 'svg') for (const t of el.querySelectorAll('text')) { const b = t.getBoundingClientRect(); if (b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1)) aus.push(`„${t.textContent}“ ragt aus dem Bild`); }
    }
    return aus;
  });
  assert.deepEqual(draussen, [], auf.id);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  if (bilder && FOTOS[auf.id]) await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${FOTOS[auf.id]}-1200.png` });
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  // π-Taste: knapp über der Lösung (innerhalb der Toleranz) ist richtig, knapp darunter falsch.
  if (auf.format === 'groesse' && auf.toleranz) {
    await zeige(auf.id); assert.equal(await antworte(auf, mitTaste(auf, Math.PI / 3.14)), true, `${auf.id}: Der Wert der π-Taste gilt nicht als richtig`);
    await zeige(auf.id); assert.equal(await antworte(auf, mitTaste(auf, 1.01)), false, `${auf.id}: Ein zu großer Wert gilt als richtig`); taste++;
  }
  const f = ['zahl', 'groesse'].includes(auf.format) ? auf.typischeFehler?.[0] : null;
  if (f) { await zeige(auf.id); assert.equal(await antworte(auf, f.wert), false, `${auf.id}: Der typische Fehler ${f.wert} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);
await browser.close();
console.log(`Klasse 6 Kapitel 10 im Browser bei 1200 Pixel: ${aufgaben.length} Aufgaben gelöst, ${falschGeprueft} typische Fehler als falsch erkannt, ${heft} Heftaufgaben mit Heftband, ${taste} Aufgaben mit dem Wert der π-Taste geprüft.`);
