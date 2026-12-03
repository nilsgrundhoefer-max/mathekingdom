// Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079) im echten Browser: Jede der 240 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst. Neu ist das Format „loesungen“:
// zwei Felder für x₁ und x₂, die Schalter „Nur eine Lösung“ und „Keine Lösung“, die Taste √ auf Stufe E.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild und jede Tabelle ist da, ein Bruchterm ist gestapelt, eine Heftaufgabe trägt das
// Heftband, die vertauschte Reihenfolge der Lösungen gilt als richtig, der erste typische Fehler als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-9-quadrat.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-9.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('9.2.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: breite, height: 900 } });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.MK_PROBE = true; window.ergebnisse = []; window.addEventListener('message', (ev) => { if (ev.data?.mkProbeErgebnis) window.ergebnisse.push(ev.data.mkProbeErgebnis); }); });
await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);

const zeige = async (id) => {
  await seite.evaluate((kennung) => { window.ergebnisse.length = 0; window.postMessage({ mkProbe: kennung }, '*'); }, id);
  await seite.waitForSelector(`section.aufgabe[data-aufgabe="${id}"]`);
};
// So tippt ein Kind: Bruchstrich als „/“.
const tipp = (x) => String(x).replace(/⁄/g, '/');
const zahlText = (x) => tipp(typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : x);
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);

// Die Lösungen eintippen: erst die Anzahl mit den Schaltern wählen, dann die Felder füllen.
async function loesungen(werte) {
  const jetzt = Number(await seite.evaluate(() => document.querySelector('input[name="lsg-anzahl"]').value));
  if (werte.length !== jetzt) {
    if (jetzt !== 2) await seite.click(`.lsgknoepfe button[aria-pressed="true"]`);
    if (werte.length === 1) await seite.click('.lsgknoepfe button:nth-child(1)');
    if (werte.length === 0) await seite.click('.lsgknoepfe button:nth-child(2)');
  }
  for (const [i, w] of werte.entries()) await seite.fill(`input[name="lsg-${i}"]`, tipp(w));
}
async function fuelle(auf, falsch = null) {
  if (auf.format === 'loesungen') await loesungen(falsch ?? auf.loesungen);
  else if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
}
async function antworte(auf, falsch = null) {
  await fuelle(auf, falsch);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || document.querySelector('section.aufgabe')?.innerText.includes('Das stimmt noch nicht'));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

const BILDKLASSE = { termfeld: 'svg.termfeld', rechtecke: 'svg.wurzelbild', quadrattafel: 'svg.wurzelbild' };
let felder = 0, vertauscht = 0, falschGeprueft = 0, keine = 0, eine = 0, wurzeln = 0, heft = 0, tabellen = 0, brueche = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.ok(await seite.locator('section.aufgabe [role="img"], section.aufgabe table').count() >= 1, `${auf.id}: Bild fehlt`);
    if (BILDKLASSE[auf.bild.art]) assert.ok(await seite.locator(`section.aufgabe ${BILDKLASSE[auf.bild.art]}`).count() >= 1, `${auf.id}: Bild ${auf.bild.art} fehlt`);
  }
  if (auf.daten) { assert.ok(await seite.locator('section.aufgabe table').count() >= 1, `${auf.id}: Tabelle fehlt`); tabellen++; }
  if (/\{[^{}]*⁄/.test(auf.text)) { assert.ok(await seite.locator('section.aufgabe .termbruch').count() >= 1, `${auf.id}: Der Bruch ist nicht gestapelt`); brueche++; }
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  if (auf.format === 'loesungen') {
    felder++;
    assert.equal(await seite.locator('.loesungseingabe .lsgknoepfe button').count(), 2, `${auf.id}: Die Schalter fehlen`);
    assert.equal(await seite.locator('.loesungseingabe .zeichentasten button', { hasText: '√' }).count(), auf.wurzel ? 1 : 0, `${auf.id}: Taste √`);
    if (auf.wurzel) wurzeln++;
    if (auf.loesungen.length === 0) keine++;
    if (auf.loesungen.length === 1) eine++;
  }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  if (auf.format === 'loesungen' && auf.loesungen.length === 2) {
    await zeige(auf.id);
    assert.equal(await antworte(auf, [auf.loesungen[1], auf.loesungen[0]]), true, `${auf.id}: Die vertauschte Reihenfolge gilt nicht als richtig`);
    vertauscht++;
  }
  const f = auf.format === 'loesungen' ? auf.typischeFehler?.[0]?.werte : auf.format === 'zahl' ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Hat die Gleichung nur eine Lösung und steht sie in beiden Feldern, kostet das keinen Versuch: Das Kind soll „Nur eine Lösung“ wählen.
if (!process.env.AB) {
  const eins = alle.find((a) => a.format === 'loesungen' && a.loesungen.length === 1);
  await zeige(eins.id);
  await loesungen([eins.loesungen[0], eins.loesungen[0]]);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => document.querySelector('section.aufgabe')?.innerText.includes('In beiden Feldern steht dieselbe Zahl'));
  assert.equal(await seite.evaluate(() => window.ergebnisse.length), 0, 'Dieselbe Zahl in beiden Feldern kostet keinen Versuch');
  // Die Region hat sechs Stationen: vier Meilensteine und zwei Abstecher.
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '9a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="9.2"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 6);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 9 Kapitel 2 im Browser: ${aufgaben.length} Aufgaben gelöst, ${felder} mit Lösungsfeldern (${keine} ohne Lösung, ${eine} mit einer Lösung, ${wurzeln} mit Wurzeln, ${vertauscht} vertauscht geprüft), ${tabellen} mit Tabelle, ${brueche} mit Bruchterm, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
