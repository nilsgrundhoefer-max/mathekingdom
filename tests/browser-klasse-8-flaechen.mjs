// Klasse 8, Kapitel 2 „Umfang und Flächeninhalt“ (ADR 0069) im echten Browser: Jede der 288 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, der erste typische Fehler als falsch. Kein Bild ist breiter als die Karte, keine Beschriftung
// ragt hinaus, das Koordinatensystem hat seine Achsen, eine Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-8-flaechen.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { musterEingabe8 } from './gleichung-muster.mjs';
import { schreibe } from '../src/schueler/groessen.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-8.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('8.2.'));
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
const waehle = (name, wert) => seite.evaluate(([n, w]) => { [...document.querySelectorAll(`form.antwort input[name="${n}"]`)].find((x) => x.value === w)?.click(); }, [name, wert]);

async function kette(auf, k) {
  const n = k.length - 1;
  while (await seite.locator('ol.kette li.kettenzeile:not(.start)').count() < n) await seite.click('.kettenknoepfe button:first-child');
  const op = async (i, wert) => { if (auf.schritte) await seite.selectOption(`select[name="gl-op-${i}"]`, wert ?? ''); else await seite.fill(`input[name="gl-op-${i}"]`, wert ?? ''); };
  await op(0, k[0].op);
  for (let i = 1; i <= n; i++) {
    await seite.fill(`input[name="gl-l-${i}"]`, tipp(k[i].links));
    await seite.fill(`input[name="gl-r-${i}"]`, tipp(k[i].rechts));
    if (i < n || k[i].op) await op(i, k[i].op);
  }
}
async function fuelle(auf, falsch = null) {
  if (auf.format === 'gleichung') {
    const e = musterEingabe8(auf);
    for (const [i, t] of (auf.vorab ?? []).entries()) { if (t.art === 'wahl') await waehle(`gl-vorab-${i}`, e.vorab[i]); else await seite.fill(`input[name="gl-vorab-${i}"]`, tipp(e.vorab[i])); }
    if (e.fuer) await waehle('gl-fuer', e.fuer);
    if (e.aufstellen) await seite.fill('input[name="gl-aufstellen"]', e.aufstellen);
    if (e.kette) await kette(auf, e.kette);
    else { if (auf.zeichen) await seite.selectOption('select[name="gl-zeichen"]', e.zeichen); await seite.fill('input[name="gl-x"]', tipp(falsch ?? e.x)); }
    if (e.probe) { await seite.fill('input[name="gl-probe-l"]', tipp(e.probe[0])); await seite.fill('input[name="gl-probe-r"]', tipp(e.probe[1])); }
    if (e.antwort) await waehle('gl-antwort', e.antwort);
  } else if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'groesse') {
    const [zahl, e] = schreibe(falsch ?? auf.loesung, auf.einheit, true).split(/\s(?=\S+$)/);
    await seite.fill('input[name=zahl]', zahl); if (auf.einheiten) await seite.selectOption('select[name=einheit]', e);
  } else if (auf.format === 'ordnen') {
    for (const [platz, karte] of auf.loesung.entries()) for (let k = 0; k < auf.karten.length; k++) {
      const i = JSON.parse(await seite.inputValue('input[name=ordnung]')).indexOf(karte);
      if (i <= platz) break;
      await seite.click(`ol.ordnen li:nth-child(${i + 1}) button.links`);
    }
    if (await seite.evaluate(() => document.querySelector('input[name=ordnung]').dataset.bewegt !== '1')) { await seite.click('ol.ordnen li:nth-child(1) button.rechts'); await seite.click('ol.ordnen li:nth-child(2) button.links'); }
  } else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
}
async function antworte(auf, falsch = null) {
  await fuelle(auf, falsch);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0, heft = 0, achsen = 0, bilder = 0;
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
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe [role="img"]').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  if (auf.bild?.achsen) { assert.ok(await seite.locator('section.aufgabe svg .achse').count() >= 2, `${auf.id}: Achsen fehlen`); achsen++; }
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = (auf.format === 'gleichung' && auf.weg === 'ergebnis') || ['zahl', 'term', 'groesse'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat sieben Stationen: fünf Meilensteine und zwei Abstecher.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '8a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="8.2"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 7);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 8 Kapitel 2 im Browser: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${achsen} im Koordinatensystem, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
