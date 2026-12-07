// Version 0.123 (ADR 0104): Browser-Zurück bleibt in der App. Schüler: wie der Zurück-Knopf eine Ebene höher, der Knopf steht
// in der Mitte der Aufgaben-Kopfzeile. Lehrkraft und Administrator: echter Verlauf. Ganz oben fragt Chrome „Seite verlassen?“.
// Aufruf: node tools/baue.mjs && node tests/browser-zurueck.mjs   (braucht Playwright; BILDER=<Ordner> für Fotos)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const wurzel = new URL('../', import.meta.url);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const server = createServer((req, res) => {
  try {
    const pfad = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
    res.setHeader('content-type', pfad.endsWith('.html') ? 'text/html; charset=utf-8' : pfad.endsWith('.js') ? 'text/javascript' : 'application/json');
    res.end(readFileSync(new URL(pfad, wurzel)));
  } catch { res.statusCode = 404; res.end(); }
}).listen(0);
const basis = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();
const fehler = [];
const foto = async (seite, name) => { if (bilder) await seite.screenshot({ path: `${bilder}/${name}.png` }); };
// Browser-Zurück wie mit dem Pfeil. Innerhalb der App bleibt die Seite dieselbe, es gibt kein Laden.
const zurueck = async (seite) => { await seite.evaluate(() => history.back()); await seite.waitForTimeout(150); };
const vorwaerts = async (seite) => { await seite.evaluate(() => history.forward()); await seite.waitForTimeout(150); };
// Zurück, bis Chrome „Seite verlassen?“ fragt. Die Frage wird abgelehnt, die App bleibt offen.
async function bisZurRueckfrage(seite, hoechstens = 80) {
  let gefragt = false;
  const merke = (d) => { if (d.type() === 'beforeunload') { gefragt = true; d.dismiss(); } };
  seite.on('dialog', merke);
  for (let i = 0; i < hoechstens && !gefragt; i++) await zurueck(seite);
  seite.off('dialog', merke);
  return gefragt;
}

// ---------- 1. Schüler: Zurück-Knopf in der Mitte, Browser-Zurück eine Ebene höher ----------
for (const breite of [1366, 1024]) {
  const seite = await browser.newPage({ viewport: { width: breite, height: 700 } });
  seite.on('pageerror', (e) => fehler.push(`Schüler: ${e.message}`));
  await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await seite.fill('#code', '5a-test');
  await seite.click('#demo');
  await seite.waitForSelector('.regionen');
  await seite.click('[data-kapitel="5.3"]');
  await seite.waitForSelector('svg.regionskarte');
  await seite.click('#aufbrechen');
  await seite.waitForSelector('section.aufgabe');
  const knopf = await seite.locator('#zurueck').boundingBox();
  const mitte = knopf.x + knopf.width / 2;
  assert.ok(Math.abs(mitte - breite / 2) < 30, `Zurück-Knopf mittig bei ${breite} px (Mitte ${Math.round(mitte)})`);
  assert.ok(knopf.x > 200, 'links oben liegt nichts unter dem Zurück-Pfeil des Browsers');
  const wegstueck = await seite.locator('#wegstueck').boundingBox();
  assert.ok(wegstueck.x + wegstueck.width < knopf.x, 'Wegstück links vom Zurück-Knopf');
  await foto(seite, `schueler-aufgabe-${breite}`);
  // Browser-Zurück: Aufgabe → Regionskarte (Meilenstein) → Schlossgarten, dort bleibt es stehen.
  const vorher = seite.url();
  await zurueck(seite);
  await seite.waitForSelector('svg.regionskarte');
  assert.equal(await seite.locator('section.aufgabe').count(), 0);
  await zurueck(seite);
  await seite.waitForSelector('.regionen');
  await zurueck(seite);
  assert.equal(await seite.locator('.regionen').count(), 1, 'im Schlossgarten bleibt Zurück stehen');
  assert.equal(seite.url(), vorher, 'die Seite wurde nie verlassen');
  // Vor tut nichts: keine alte Aufgabe.
  await vorwaerts(seite); await vorwaerts(seite);
  assert.equal(await seite.locator('section.aufgabe').count(), 0, 'Vor bringt keine alte Aufgabe zurück');
  assert.equal(await seite.locator('.regionen').count(), 1);
  if (breite === 1366) {
    // Zurück-Knopf in der App und danach Browser-Zurück: wieder eine Ebene höher, nie zurück in die Aufgabe.
    await seite.click('[data-kapitel="5.3"]'); await seite.waitForSelector('svg.regionskarte');
    await seite.click('#aufbrechen'); await seite.waitForSelector('section.aufgabe');
    await seite.click('#zurueck'); await seite.waitForSelector('svg.regionskarte');
    await zurueck(seite); await seite.waitForSelector('.regionen');
    assert.equal(await seite.locator('section.aufgabe').count(), 0);
    // Wappen-Ansicht → Schlossgarten.
    await seite.click('#wappen-knopf'); await seite.waitForSelector('.werkbank');
    await zurueck(seite); await seite.waitForSelector('.regionen');
    // Sind alle Einträge aufgebraucht, fragt Chrome vor dem Verlassen.
    assert.ok(await bisZurRueckfrage(seite), 'ganz oben fragt Chrome „Seite verlassen?“');
    assert.equal(await seite.locator('.regionen').count(), 1, 'nach „Bleiben“ ist das Kind noch angemeldet');
  }
  await seite.close();
}

// ---------- 2. Schüler-App eingebettet (Schülervorschau, Aufgabentester): kein eigener Verlauf ----------
{
  const seite = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  seite.on('pageerror', (e) => fehler.push(`Lehrer: ${e.message}`));
  await seite.goto(new URL('dist/Mathekingdom-Lehrer-ohne-Netz.html', wurzel).href);
  await seite.click('#beispiel');
  await seite.click('#kapitel-weiter');
  await seite.waitForSelector('[data-tab=stunde].aktiv');
  const laenge = () => seite.evaluate(() => history.length);

  // ---------- 3. Lehrkraft: Bereiche, Schülerfenster, Kapitelwahl ----------
  await seite.click('[data-tab=auswerten]'); await seite.waitForSelector('[data-tab=auswerten].aktiv');
  await zurueck(seite); await seite.waitForSelector('[data-tab=stunde].aktiv');
  await vorwaerts(seite); await seite.waitForSelector('[data-tab=auswerten].aktiv');
  await zurueck(seite); await seite.waitForSelector('[data-tab=stunde].aktiv');
  // Schülerfenster: Zurück schließt es zuerst. Auf und wieder zu per Knopf legt keinen Eintrag an.
  await seite.locator('[data-platz][data-schueler]').first().click();
  await seite.waitForSelector('.schuelerfenster');
  await foto(seite, 'lehrer-schuelerfenster');
  await zurueck(seite);
  assert.equal(await seite.locator('.schuelerfenster').count(), 0, 'Zurück schließt das Schülerfenster');
  assert.equal(await seite.locator('[data-tab=stunde].aktiv').count(), 1);
  // Schülervorschau: Die eingebettete Schüler-App legt keinen eigenen Verlauf an.
  await seite.click('[data-tab=vorschau]'); await seite.waitForSelector('[data-tab=vorschau].aktiv');
  const rahmen = seite.frameLocator('#vorschau-rahmen');
  await rahmen.locator('.regionen').waitFor();
  const vorVorschau = await laenge();
  await rahmen.locator('.region').first().click();
  await rahmen.locator('svg.regionskarte').waitFor();
  assert.equal(await laenge(), vorVorschau, 'die Schülervorschau legt keine Einträge an');
  await zurueck(seite); await seite.waitForSelector('[data-tab=stunde].aktiv');
  // Ganz oben ist die Klassenwahl, dann fragt Chrome.
  await zurueck(seite); await zurueck(seite);
  await seite.waitForSelector('[data-klasse], #beispiel, .klassenwahl, .klassen', { timeout: 3000 }).catch(() => {});
  assert.equal(await seite.locator('.bereiche').count(), 0, 'oben steht die Klassen- bzw. Kapitelwahl');
  assert.ok(await bisZurRueckfrage(seite), 'Lehrkraft: ganz oben fragt Chrome');
  await seite.close();
}

// ---------- 4. Administrator: Bereich, Unterseite, Klasse ----------
{
  const kontext = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  // Die Startdatei lädt das Dashboard „von GitHub“: hier aus dist/.
  await kontext.route(/github\.io/, (r) => {
    const datei = r.request().url().match(/dist\/(admin|lehrer|schueler)\.js$/)?.[1];
    if (datei) return r.fulfill({ body: readFileSync(new URL(`dist/${datei}.js`, wurzel), 'utf8'), contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } });
    const pool = r.request().url().match(/aufgabenpool\/(klasse-\d+\.json)$/)?.[1];
    if (pool) return r.fulfill({ body: readFileSync(new URL(`aufgabenpool/${pool}`, wurzel), 'utf8'), contentType: 'application/json', headers: { 'access-control-allow-origin': '*' } });
    return r.abort();
  });
  await kontext.addInitScript(() => {
    window.showDirectoryPicker = async () => {
      let o = await navigator.storage.getDirectory();
      for (const t of (localStorage.getItem('mk-test-wahl') ?? 'X').split('/')) o = await o.getDirectoryHandle(t, { create: true });
      return o;
    };
  });
  const admin = await kontext.newPage();
  admin.on('pageerror', (e) => fehler.push(`Admin: ${e.message}`));
  admin.on('dialog', (d) => { if (d.type() !== 'beforeunload') d.accept(); });
  await admin.goto(`${basis}dist/Mathekingdom-Admin.html`);
  await admin.waitForSelector('#wahl-persoenlich');
  for (const [art, pfad] of [['persoenlich', 'P'], ['schueler', 'S'], ['lehrer', 'L']]) {
    await admin.evaluate((p) => localStorage.setItem('mk-test-wahl', p), pfad);
    await admin.click(`#wahl-${art}`); await admin.waitForSelector(`#wahl-${art}.schlicht`);
  }
  await admin.click('#weiter');
  await admin.waitForSelector('#neues-kuerzel');
  const aktiv = () => admin.evaluate(() => [document.querySelector('.bereiche .aktiv')?.dataset.tab, document.querySelector('.unterseiten .aktiv')?.dataset.seite ?? null].join('/'));
  const start = await aktiv();
  await admin.click('[data-tab="schule"]'); await admin.click('[data-seite="startdateien"]');
  assert.equal(await aktiv(), 'schule/startdateien');
  await admin.click('[data-tab="betrieb"]');
  const betrieb = await aktiv();
  await zurueck(admin); assert.equal(await aktiv(), 'schule/startdateien');
  await zurueck(admin); assert.match(await aktiv(), /^schule\//);
  await zurueck(admin); assert.equal(await aktiv(), start);
  await vorwaerts(admin); await vorwaerts(admin); await vorwaerts(admin);
  assert.equal(await aktiv(), betrieb, 'Vor geht wieder vorwärts');
  assert.ok(await bisZurRueckfrage(admin), 'Administrator: ganz oben fragt Chrome');
  assert.equal(await aktiv(), 'uebersicht/', 'der erste Eintrag ist die Übersicht');
  await kontext.close();
}

await browser.close();
server.close();
assert.deepEqual(fehler, []);
console.log('Browser-Zurück: Schüler, Lehrkraft und Administrator in Ordnung.');
