// Klasse 8, Kapitel 1 „Terme und Gleichungen“ (ADR 0068) im echten Browser: Jede Aufgabe wird im gebauten Schüler-Dashboard (Probeansicht
// des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst: Teile vor der Rechnung, Umformungsketten Zeile für
// Zeile, Ungleichungen mit Zeichenwahl, faktorisierte Terme und umgestellte Formeln. Dazu: Nichts ragt über den Bildschirm, jedes Bild
// ist da, eine Heftaufgabe trägt das Heftband, und bei Zahl, Term und „x = …“ gilt der erste typische Fehler als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-8-terme.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { musterEingabe8 } from './gleichung-muster.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-8.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('8.1.'));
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
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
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

const BILDKLASSE = { termfeld: 'svg.termfeld', ungleichungsbild: 'svg.ungleichungsbild', gleichungswaage: 'svg.waagebild' };
let falschGeprueft = 0, ketten = 0, vorab = 0, ungleichungen = 0, heft = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.ok(await seite.locator('section.aufgabe [role="img"]').count() >= 1, `${auf.id}: Bild fehlt`);
    if (BILDKLASSE[auf.bild.art]) assert.equal(await seite.locator(`section.aufgabe ${BILDKLASSE[auf.bild.art]}`).count(), 1, `${auf.id}: Bild ${auf.bild.art} fehlt`);
  }
  if (/\{[^{}]*⁄/.test(auf.anzeige ?? '')) assert.ok(await seite.locator('section.aufgabe .termbruch').count() >= 1, `${auf.id}: Der Bruch ist nicht gestapelt`);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  if (auf.weg === 'kette') ketten++;
  if (auf.vorab) vorab++;
  if (auf.zeichen) ungleichungen++;
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = (auf.format === 'gleichung' && auf.weg === 'ergebnis') || auf.format === 'zahl' || auf.format === 'term' ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat elf Stationen: sieben Meilensteine und vier Abstecher. Mit einem Zielniveau unter M kommen die vier Einheiten „Pflicht ab M“ als Abstecher dazu.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '8a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="8.1"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 11);
  const abstecher = await k.locator('svg.regionskarte path.abstecher').count();
  assert.ok(abstecher === 4 || abstecher === 8, `Abstecher: ${abstecher}`);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 8 Kapitel 1 im Browser: ${aufgaben.length} Aufgaben gelöst, ${ketten} Umformungsketten, ${vorab} mit Teilen vor der Rechnung, ${ungleichungen} Ungleichungen, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
