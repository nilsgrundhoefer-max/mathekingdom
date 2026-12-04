// Klasse 10, Kapitel 7 „Fit für die Prüfung“ (ADR 0092) im echten Browser: Jede der 480 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt (BREITE=690 oder 560 für schmale Fenster).
// Geprüft wird: Nichts ragt über den Bildschirm, jedes Bild ist da, das Muster passt in seine Karte, keine Beschriftung ragt aus dem Bild,
// jede Aufgabe trägt genau ein Hilfsmittel-Band (Teil A1 „Ohne Hilfsmittel“, Teil A2 und B „Mit Hilfsmitteln“), in Teil A1 gibt es
// neben der Aufgabe keinen Merkzettel, jede Heftaufgabe trägt das Heftband. Aufgaben der Formate Zahl, Bruch, Auswahl, Lücken, Tabelle
// und Zuordnen werden über die Oberfläche gelöst; die übrigen Formate (Gleichung, Lösungen, Gitter, Term, Boxplot) löst der Browsertest
// ihres Quellkapitels mit denselben Schablonen.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-10-fit.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.lernziel.startsWith('10.7.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);
const LOESBAR = ['zahl', 'bruch', 'auswahl', 'luecken', 'tabelle', 'zuordnen'];

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: breite, height: 900 } });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.MK_PROBE = true; window.ergebnisse = []; window.addEventListener('message', (ev) => { if (ev.data?.mkProbeErgebnis) window.ergebnisse.push(ev.data.mkProbeErgebnis); }); });
await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);

const zeige = async (id) => {
  await seite.evaluate((kennung) => { window.ergebnisse.length = 0; document.querySelector('section.aufgabe')?.removeAttribute('data-aufgabe'); window.postMessage({ mkProbe: kennung }, '*'); }, id);
  await seite.waitForSelector(`section.aufgabe[data-aufgabe="${id}"]`);
};
const zahlText = (x) => (typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : String(x).replace(/⁄/g, '/'));
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'bruch') { const [z, n = '1'] = String(falsch ?? auf.loesung).split('⁄'); await seite.fill('input[name=bruch-z]', z); await seite.fill('input[name=bruch-n]', n); }
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

const beschriftungDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));
// Das Muster passt in seine Karte, und es liegen so viele Plättchen wie im Pool.
const musterDrin = (plaettchen) => seite.evaluate((soll) => { const svg = document.querySelector('section.aufgabe svg.musterbild'); if (!svg) return false; const r = svg.getBoundingClientRect(), k = svg.closest('section.aufgabe').getBoundingClientRect(); return r.width > 50 && r.left >= k.left - 1 && r.right <= k.right + 1 && svg.querySelectorAll('circle.plaettchen').length === soll; }, plaettchen);

let bilder = 0, muster = 0, ohne = 0, mit = 0, heft = 0, geloest = 0, falschGeprueft = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe [role="img"], section.aufgabe .bildpaar, section.aufgabe table, section.aufgabe svg').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  if (auf.bild?.art === 'muster') { assert.ok(await musterDrin(auf.bild.figuren.reduce((s, f) => s + f.felder.length, 0)), `${auf.id}: Das Muster fehlt, ragt aus der Karte oder zeigt die falsche Zahl Plättchen`); muster++; }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), 1, `${auf.id}: genau ein Band`);
  assert.equal(await seite.locator('section.aufgabe .rechnerband.hilfsmittel').count(), 1, `${auf.id}: Hilfsmittel-Band`);
  const band = await seite.locator('section.aufgabe .rechnerband').innerText();
  if (auf.hilfsmittel) { assert.match(band, /Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt/, auf.id); mit++; } else {
    assert.match(band, /Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung/, auf.id);
    assert.equal(await seite.locator('section.aufgabe .rechnerband.ohne').count(), 1, auf.id);
    assert.equal(await seite.locator('details.merkzettel').count(), 0, `${auf.id}: Merkzettel in Teil A1 sichtbar`); ohne++;
  }
  assert.ok(await beschriftungDrin(), `${auf.id}: Eine Beschriftung ragt aus dem Bild`);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  if (!LOESBAR.includes(auf.format)) continue;
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`); geloest++;
  const f = auf.format === 'zahl' && !auf.toleranz ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat zehn Meilensteine, auch 10.7.10.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '10a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="10.7"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 10);
  assert.deepEqual(fehlerK, []);
  assert.equal(muster, 24 - alle.filter((a) => a.lernziel === '10.7.2-T1' && !a.bild).length);
  assert.equal(ohne, 192); assert.equal(mit, 288); assert.equal(heft, 24);
}
await browser.close();
console.log(`Klasse 10 Kapitel 7 im Browser (${breite} px): ${aufgaben.length} Aufgaben gezeigt, ${geloest} gelöst, ${bilder} mit Bild (${muster} Muster), ${ohne} ohne Hilfsmittel, ${mit} mit Hilfsmitteln, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
