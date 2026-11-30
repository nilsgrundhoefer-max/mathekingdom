// Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063) im echten Browser: Jede Aufgabe wird im gebauten Schüler-Dashboard (Probeansicht des Aufgabentesters)
// bei 420 Pixel Breite gezeigt und über die Oberfläche gelöst. Die richtige Lösung gilt als richtig, bei Zahl und Gitter der erste typische Fehler als falsch.
// Dazu: Nichts ragt über den Bildschirm, jede Figur und jedes Haus der Vierecke ist da, jede Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-7-vierecke.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos, BREITE=1200 für den PC)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { musterEingabe } from './gleichung-muster.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-7.json', wurzel), 'utf8'));
const aufgaben = pool.aufgaben.filter((a) => a.id.startsWith('7.5.'));
const bilder = process.env.BILDER;
const breite = Number(process.env.BREITE ?? 420);
if (bilder) mkdirSync(bilder, { recursive: true });
const FOTOS = (process.env.FOTOS ?? '').split(',').filter(Boolean);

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
const text = (x) => String(x).replace('.', ',');
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
const waehle = (name, wert) => seite.evaluate(([n, w]) => { [...document.querySelectorAll(`form.antwort input[name="${n}"]`)].find((x) => x.value === w)?.click(); }, [name, wert]);
const tippe = async (auf, punkt) => {
  const svg = seite.locator('svg.gitterbild.eingabe');
  const ort = await svg.evaluate((el, [x, y, h]) => {
    const blatt = el.querySelector('.blatt'), u = Number(blatt.getAttribute('height')) / h, box = el.getBoundingClientRect(), k = box.width / el.viewBox.baseVal.width;
    return { x: (Number(blatt.getAttribute('x')) + x * u) * k, y: (Number(blatt.getAttribute('y')) + (h - y) * u) * k };
  }, [punkt[0], punkt[1], auf.gitter.h]);
  await svg.click({ position: ort });
};

async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', text(falsch ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, text(l.loesung)); }
  else if (auf.format === 'gitter') { for (const p of falsch ?? auf.loesung) await tippe(auf, p); }
  else if (auf.format === 'gleichung') {
    const e = musterEingabe(auf);
    if (e.aufstellen) await seite.fill('input[name="gl-aufstellen"]', e.aufstellen);
    await seite.fill('input[name="gl-x"]', text(falsch ?? e.x));
    if (e.antwort) await waehle('gl-antwort', e.antwort);
  } else if (auf.format === 'ordnen') {
    for (const [platz, karte] of auf.loesung.entries()) for (let k = 0; k < auf.karten.length; k++) {
      const i = JSON.parse(await seite.inputValue('input[name=ordnung]')).indexOf(karte);
      if (i <= platz) break;
      await seite.click(`ol.ordnen li:nth-child(${i + 1}) button.links`);
    }
    if (await seite.evaluate(() => document.querySelector('input[name=ordnung]').dataset.bewegt !== '1')) { await seite.click('ol.ordnen li:nth-child(1) button.rechts'); await seite.click('ol.ordnen li:nth-child(2) button.links'); }
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || document.querySelector('section.aufgabe')?.innerText.includes('Das stimmt noch nicht'));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild?.art === 'figur') assert.equal(await seite.locator('section.aufgabe svg.figurbild').count(), 1, `${auf.id}: Figur fehlt`);
  if (auf.bild?.art === 'viereckhaus') {
    assert.equal(await seite.locator('section.aufgabe svg.hausbild').count(), 1, `${auf.id}: Haus der Vierecke fehlt`);
    assert.equal(await seite.locator('section.aufgabe svg.hausbild rect.hausfeld').count(), 7, `${auf.id}: Das Haus hat nicht 7 Felder`);
  }
  if (auf.heftaufgabe) assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`);
  if (auf.format === 'ordnen') assert.ok(await seite.evaluate(() => [...document.querySelectorAll('ol.ordnen li')].every((li) => li.scrollWidth <= li.clientWidth + 1)), `${auf.id}: Karte ragt hinaus`);
  if (bilder && (!FOTOS.length || FOTOS.includes(auf.id))) await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${auf.id}-${breite}.png` });
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = auf.format === 'gitter' ? auf.typischeFehler?.[0]?.punkte : ['zahl', 'gleichung'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);
await browser.close();
console.log(`Klasse 7 Kapitel 5 im Browser: ${aufgaben.length} Aufgaben gelöst, ${falschGeprueft} typische Fehler geprüft.`);
