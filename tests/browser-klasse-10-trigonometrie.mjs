// Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086) im echten Browser: Jede der 312 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da, keine Beschriftung ragt aus dem Bild, eine Heftaufgabe trägt das Heftband,
// jede Aufgabe trägt genau ein Band: „Taschenrechner erlaubt“ oder „Ohne Taschenrechner“, der erste typische Fehler gilt als falsch,
// und nach mehreren Schritten gilt ein Ergebnis, das 0,1 daneben liegt, als richtig.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-10-trigonometrie.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('10.1.'));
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
const zahlText = (x) => (typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : String(x).replace(/⁄/g, '/'));
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || document.querySelector('section.aufgabe')?.innerText.includes('Das stimmt noch nicht'));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

// Jede Beschriftung (Punktname, Länge, Winkel) liegt innerhalb ihres Bildes.
const beschriftungDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));

let figuren = 0, koerper = 0, kreise = 0, rechner = 0, heft = 0, falschGeprueft = 0, daneben = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.ok(await seite.locator('section.aufgabe [role="img"]').count() >= 1, `${auf.id}: Bild fehlt`);
    if (auf.bild.art === 'figur') figuren++;
    if (auf.bild.art === 'koerper') { koerper++; assert.equal(await seite.locator('section.aufgabe svg .hilfsdreieck').count(), (auf.bild.dreiecke ?? []).length, `${auf.id}: Hilfsdreieck`); }
  }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), 1, `${auf.id}: Band Taschenrechner`);
  assert.equal(await seite.locator('section.aufgabe .rechnerband.ohne').count(), auf.taschenrechner ? 0 : 1, `${auf.id}: Band „Ohne Taschenrechner“`);
  // ADR 0093: In Klasse 10 heißen die Bänder wie in der Prüfung „Mit Hilfsmitteln“ und „Ohne Hilfsmittel“.
  assert.match(await seite.locator('section.aufgabe .rechnerband').innerText(), auf.taschenrechner ? /^Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt/ : /^Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung/, `${auf.id}: Text des Bands`);
  if (['einheitskreis', 'sinuskurve'].includes(auf.bild?.art)) kreise++;
  if (auf.taschenrechner) rechner++;
  assert.ok(await beschriftungDrin(), `${auf.id}: Eine Beschriftung ragt aus dem Bild`);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'term'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (auf.format === 'zahl' && auf.toleranz) {
    await zeige(auf.id);
    const neben = (Number(String(auf.loesung).replace(',', '.')) + 0.1).toFixed(1).replace('.', ',');
    assert.equal(await antworte(auf, neben), true, `${auf.id}: ${neben} (0,1 daneben) gilt nicht als richtig`); daneben++;
  }
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat sieben Stationen.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '10a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="10.1"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 7);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 10 Kapitel 1 im Browser: ${aufgaben.length} Aufgaben gelöst, ${figuren} mit Figur, ${koerper} mit Körper, ${kreise} mit Einheitskreis oder Sinuskurve, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft, ${daneben} mit 0,1 daneben richtig.`);
