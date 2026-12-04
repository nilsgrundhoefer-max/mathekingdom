// Klasse 10, Kapitel 3 „Körper“ (ADR 0088) im echten Browser: Jede der 384 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da (auch die Bilder in den Antwortkärtchen), eine Heftaufgabe trägt das Heftband,
// jede Aufgabe trägt genau ein Band „Taschenrechner erlaubt“ oder „Ohne Taschenrechner“, das Ergebnis mit π ≈ 3,14 gilt auch, und der
// erste typische Fehler gilt als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-10-koerper.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('10.3.'));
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
const zahlText = (x) => (typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : String(x));
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
async function antworte(auf, wert = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(wert ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let bilder = 0, karten = 0, rechner = 0, heft = 0, falschGeprueft = 0, auch = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe svg').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  const mitBild = (auf.optionen ?? []).filter((o) => o.bild).length;
  if (mitBild) { assert.ok(await seite.locator('section.aufgabe form.antwort svg').count() >= mitBild, `${auf.id}: Bild in einer Antwort fehlt`); karten++; }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), 1, `${auf.id}: Band Taschenrechner`);
  assert.equal(await seite.locator('section.aufgabe .rechnerband.ohne').count(), auf.taschenrechner ? 0 : 1, `${auf.id}: Band „Ohne Taschenrechner“`);
  // ADR 0093: In Klasse 10 heißen die Bänder wie in der Prüfung „Mit Hilfsmitteln“ und „Ohne Hilfsmittel“.
  assert.match(await seite.locator('section.aufgabe .rechnerband').innerText(), auf.taschenrechner ? /^Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt/ : /^Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung/, `${auf.id}: Text des Bands`);
  if (auf.taschenrechner) rechner++;
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  assert.doesNotMatch(await seite.locator('section.aufgabe').innerText(), /\{\{|\}\}/, `${auf.id}: Platzhalter im Text`);
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  if (auf.format === 'zahl' && auf.auch?.length) { await zeige(auf.id); assert.equal(await antworte(auf, auf.auch[0]), true, `${auf.id}: Das Ergebnis mit 3,14 gilt nicht`); auch++; }
  const f = auf.format === 'zahl' ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region zeigt ihre Stationen.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '10a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="10.3"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.ok(await k.locator('svg.regionskarte .meilenstein').count() >= 8);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 10 Kapitel 3 im Browser: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${karten} mit Bildkärtchen, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${auch} Ergebnisse mit 3,14, ${falschGeprueft} typische Fehler geprüft.`);
