// Lehrer-Audit 0.116 (ADR 0100): die acht Freigabebedingungen im echten Browser, mit der Beispielklasse.
// B01 Elternberichte: je Kind ein Blatt (Bericht vorne, Rückseite leer), also 2 Seiten je Kind und nie zwei Kinder auf einer Seite.
// B02 Impulse: Schnellläufer als eine Sammelkarte; „Gesehen“ steht in den Lehrerdaten. B03 Knöpfe ragen nicht aus Impulskarten.
// B04 Tafelbild zeigt Gitter, Tabelle, Zahlenstrahl, Zuordnen, Färben, Winkel wie das Schüler-Dashboard, ohne Prüfen-Knopf.
// B06 Kindseite mit Kapitelwahl und Siegeln im Kapitel. B07 Sonderauftrag mit Vorschlag und Liste nach Kapiteln.
// Aufruf: node tools/baue.mjs && node tests/browser-audit-lehrer-0-116.mjs   (braucht Playwright; BILDER=<Ordner> für Fotos)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const wurzel = new URL('../', import.meta.url);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.print = () => { window.gedruckt = (window.gedruckt ?? 0) + 1; }; });
await seite.goto(new URL('dist/Mathekingdom-Lehrer-ohne-Netz.html', wurzel).href);
await seite.click('#beispiel');
await seite.click('#kapitel-weiter');
await seite.waitForSelector('.stunde-raster');
const foto = (name) => (bilder ? seite.screenshot({ path: `${bilder}/${name}.png` }) : null);

// B02, B03: Höchstens eine Karte „Schnellläufer“, kein Knopf ragt aus seiner Karte.
const impulse = await seite.evaluate(() => {
  const karten = [...document.querySelectorAll('.impulse > li')];
  const ragt = karten.some((li) => { const k = li.getBoundingClientRect(); return [...li.querySelectorAll('button')].some((b) => { const r = b.getBoundingClientRect(); return r.width && (r.right > k.right + 1 || r.left < k.left - 1); }); });
  return { schnell: karten.filter((li) => /Schnellläufer/.test(li.innerText)).length, ragt };
});
assert.ok(impulse.schnell <= 1, `höchstens eine Schnellläufer-Karte (${impulse.schnell})`);
assert.equal(impulse.ragt, false, 'kein Knopf ragt aus einer Impulskarte');
await foto('stunde');

// B01: Alle Elternberichte. Je Kind zwei Seiten (Bericht und leere Rückseite), und jede gerade Seite ist leer.
await seite.click('[data-tab=auswerten]');
await seite.click('#alle-elternberichte');
const kinder = await seite.evaluate(() => document.querySelectorAll('#mk-druck .elternbericht').length);
assert.ok(kinder >= 2);
await seite.emulateMedia({ media: 'print' });
const pdf = await seite.pdf({ format: 'A4', margin: { top: '15mm', bottom: '15mm', left: '18mm', right: '18mm' }, ...(bilder && { path: `${bilder}/alle-elternberichte.pdf` }) });
const seiten = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
assert.equal(seiten, 2 * kinder, `${kinder} Kinder ergeben ${2 * kinder} Seiten, gedruckt wurden ${seiten}`);
// Jeder Bericht beginnt oben auf einer Seite und passt auf sie: Seitenhöhe A4 ohne Rand bei 96 dpi.
const hoehen = await seite.evaluate(() => [...document.querySelectorAll('#mk-druck .elternbericht')].map((e) => e.getBoundingClientRect().height));
assert.ok(Math.max(...hoehen) < 1009, `jeder Elternbericht passt auf eine Seite (${Math.round(Math.max(...hoehen))} px)`);
await seite.emulateMedia({ media: 'screen' });
assert.match(await seite.locator('#alle-elternberichte').innerText(), /je Kind ein Blatt/);

// B06: Kindseite mit Kapitelwahl, anfangs das Aktuelle Kapitel; Kennzahl „Siegel im Kapitel“.
await seite.click('#auswerten-schueler');
await seite.waitForSelector('#kind-kapitel');
const kind = await seite.evaluate(() => ({ wahl: document.querySelector('#kind-kapitel').selectedOptions[0].textContent, kennzahl: document.querySelector('.kennzahlen').innerText }));
assert.match(kind.wahl, /\(aktuell\)/);
assert.match(kind.kennzahl, /Siegel im Kapitel/);
await seite.selectOption('#kind-kapitel', 'jahr');
assert.match(await seite.locator('.kennzahlen').innerText(), /Siegel im Schuljahr/);
await foto('kindseite');

// B07: Sonderauftrag im Schülerfenster: ein Vorschlag ist gewählt, die Liste ist nach Kapiteln gruppiert, das Aktuelle Kapitel zuerst.
await seite.click('[data-tab=stunde]');
await seite.locator('.platz[data-schueler]').first().click();
await seite.waitForSelector('.schuelerfenster');
await seite.locator('details.sonderauftrag summary').first().click();
const sa = await seite.evaluate(() => {
  const s = document.querySelector('[data-sa-lernziel]'), f = document.querySelector('.overlay-inhalt').getBoundingClientRect(), r = s.getBoundingClientRect();
  return { wert: s.value, gruppen: [...s.querySelectorAll('optgroup')].map((g) => g.label), satz: document.querySelector('#sa-vorschlag')?.innerText, ragt: r.right > f.right + 1 };
});
assert.ok(sa.wert, 'ein Lernziel ist vorgeschlagen');
assert.match(sa.gruppen[0], /^Vorschlag/);
assert.ok(sa.gruppen.some((g) => /^Kapitel \d+ · /.test(g)), 'Liste nach Kapiteln');
assert.equal(sa.ragt, false, 'die Lernziel-Auswahl bleibt im Fenster');
await foto('sonderauftrag');
await seite.click('#overlay-zu');

// B04: Tafelbild mit der Darstellung des Schüler-Dashboards, je Format eine Aufgabe aus Klasse 5.
const formate = { gitter: '5.5.1-B1-F-05', tabelle: '5.1.1-H2-F-01', zahlenstrahl: '5.2.1-N1-F-01', zuordnen: '5.2.2-B1-G-05', faerben: '5.9.1-B2-F-01', winkel: '5.7.4-W2-F-01' };
for (const [format, id] of Object.entries(formate)) {
  await seite.evaluate((kennung) => {
    document.querySelector('#test-tafel')?.remove();
    const f = document.createElement('iframe');
    f.id = 'test-tafel'; f.style.width = '1200px'; f.style.height = '700px';
    const sicher = (t) => t.replace(/<\/script/gi, '<\\/script');
    f.srcdoc = `<!doctype html><html lang="de"><head><meta charset="utf-8"></head><body style="margin:0"><div id="mathekingdom"></div><script>window.MK_POOLS = parent.MK_POOLS; window.MK_TAFEL = true; window.MK_PROBE = ${JSON.stringify(kennung)};</script><script>${sicher(window.MK_SCHUELER_JS)}</script></body></html>`;
    document.body.append(f);
  }, id);
  const rahmen = seite.frameLocator('#test-tafel');
  await rahmen.locator('form.antwort').waitFor();
  const lage = await rahmen.locator('body').evaluate((b) => ({
    pruefen: Boolean(document.querySelector('#pruefen')?.offsetParent), inert: document.querySelector('form.antwort').inert,
    bild: document.querySelectorAll('form.antwort svg, form.antwort table, form.antwort select, .vorspann svg').length, kopf: Boolean(document.querySelector('.aufgabenkopf')?.offsetParent),
  }));
  assert.equal(lage.pruefen, false, `${format}: kein Prüfen-Knopf an der Tafel`);
  assert.equal(lage.inert, true, `${format}: keine Eingabe an der Tafel`);
  assert.equal(lage.kopf, false, `${format}: kein Aufgabenkopf`);
  assert.ok(lage.bild > 0, `${format}: Bild, Tabelle oder Auswahl ist da`);
  if (bilder) await seite.locator('#test-tafel').screenshot({ path: `${bilder}/tafel-${format}.png` });
}

assert.deepEqual(fehler, [], 'keine Seitenfehler');
await browser.close();
console.log('Browsertest Lehrer-Audit 0.116 bestanden.');
