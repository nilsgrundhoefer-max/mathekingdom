// Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062) im echten Browser: Jede Aufgabe wird im gebauten Schüler-Dashboard (Probeansicht des
// Aufgabentesters) bei 420 Pixel Breite gezeigt und über die Oberfläche gelöst, Umformungsketten Zeile für Zeile wie der Musterlöser.
// Dazu: Nichts ragt über den Bildschirm, jede Waage ist da, bei „x = …“ gilt der erste typische Fehler als falsch, und eine richtige Zeile
// ohne Umformung dahinter ist „fast richtig“ und kostet keinen Versuch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-7-gleichungen.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { musterEingabe } from './gleichung-muster.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-7.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('7.4.'));
// AB=7.4.2-U2-E-06 beginnt bei dieser Aufgabe (zum Nachprüfen nach einer Änderung).
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const bilder = process.env.BILDER;
const breite = Number(process.env.BREITE ?? 420);
if (bilder) mkdirSync(bilder, { recursive: true });
const FOTOS = { '7.4.1-P1-F-01': 'waage-einsetzen-F', '7.4.1-P2-F-04': 'probiertabelle-F', '7.4.2-U1-F-01': 'waage-wegnehmen-F', '7.4.2-U1-G-01': 'kette-auswahl-G',
  '7.4.2-U2-M-01': 'kette-probe-M', '7.4.3-K1-F-01': 'waage-paeckchen-F', '7.4.3-K2-M-05': 'minusklammer-M', '7.4.4-S2-M-01': 'sachaufgabe-M', '7.4.4-S1-E-06': 'raetsel-E', '7.4.2-U2-E-06': 'loesbarkeit-E' };

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: breite, height: 900 }, deviceScaleFactor: bilder ? 2 : 1 });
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
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
const waehle = (name, wert) => seite.evaluate(([n, w]) => { const i = [...document.querySelectorAll(`form.antwort input[name="${n}"]`)].find((x) => x.value === w); i?.click(); }, [name, wert]);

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
    const e = musterEingabe(auf);
    if (e.fuer) await waehle('gl-fuer', e.fuer);
    if (e.aufstellen) await seite.fill('input[name="gl-aufstellen"]', e.aufstellen);
    if (e.kette) await kette(auf, e.kette);
    else await seite.fill('input[name="gl-x"]', tipp(falsch ?? e.x));
    if (e.probe) { await seite.fill('input[name="gl-probe-l"]', tipp(e.probe[0])); await seite.fill('input[name="gl-probe-r"]', tipp(e.probe[1])); }
    if (e.antwort) await waehle('gl-antwort', e.antwort);
  } else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, tipp(String(l.loesung).replace('-', '−').replace('.', ','))); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
}
async function antworte(auf, falsch = null) {
  await fuelle(auf, falsch);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || document.querySelector('section.aufgabe')?.innerText.includes('Das stimmt noch nicht'));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0, fastRichtig = 0, ketten = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild?.art === 'gleichungswaage') {
    assert.equal(await seite.locator('section.aufgabe svg.waagebild').count(), 1, `${auf.id}: Waage fehlt`);
    assert.ok(await seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg.waagebild')].every((b) => { const r = b.getBoundingClientRect(); return r.width > 60 && r.right <= window.innerWidth + 1; })), `${auf.id}: Waage ragt hinaus`);
  }
  if (auf.heftaufgabe) assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`);
  if (bilder && FOTOS[auf.id]) { await fuelle(auf); await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${FOTOS[auf.id]}-${breite}.png` }); await zeige(auf.id); }
  if (auf.weg === 'kette') {
    // Die Kette passt auf den Bildschirm, auch mit allen Zeilen.
    const k = musterEingabe(auf).kette;
    await kette(auf, k);
    assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Kette ist breiter als der Bildschirm`);
    // Eine richtige erste Zeile ohne Umformung dahinter: „Fast richtig“, kein Versuch.
    if (k[0].op && fastRichtig < 20) {
      await zeige(auf.id);
      await kette(auf, [{ op: '' }, { ...k[1], op: '' }]);
      if (auf.probe) { await seite.fill('input[name="gl-probe-l"]', '1'); await seite.fill('input[name="gl-probe-r"]', '1'); }
      if (auf.antwort) await waehle('gl-antwort', auf.antwort.optionen[0].text);
      await seite.click('#pruefen');
      await seite.waitForFunction(() => document.querySelector('section.aufgabe')?.innerText.includes('Fast richtig'));
      assert.equal(await seite.evaluate(() => window.ergebnisse.length), 0, `${auf.id}: „fast richtig“ zählt als Versuch`);
      fastRichtig++;
    }
    await zeige(auf.id);
    ketten++;
  }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = auf.format === 'gleichung' && auf.weg === 'ergebnis' ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat vier Meilensteine und keinen Abstecher.
{
  const k = await browser.newPage({ viewport: { width: 420, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '7a-vier');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="7.4"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 4);
  assert.equal(await k.locator('svg.regionskarte path.abstecher').count(), 0);
  if (bilder) await k.screenshot({ path: `${bilder}/regionskarte-kapitel-4-420.png` });
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 7 Kapitel 4 im Browser: ${aufgaben.length} Aufgaben gelöst, ${ketten} Umformungsketten Zeile für Zeile, ${falschGeprueft} typische Fehler geprüft, ${fastRichtig}-mal „fast richtig“.`);
