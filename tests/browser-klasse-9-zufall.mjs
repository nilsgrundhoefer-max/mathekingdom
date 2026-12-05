// Klasse 9, Kapitel 8 „Zufall und Wahrscheinlichkeit“ (ADR 0085) im echten Browser: Jede der 192 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt (BREITE=690 oder 560 für schmale Fenster) und über die Oberfläche gelöst.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild und jede Tabelle ist da, kein Baumdiagramm ragt aus seiner Karte, keine Beschriftung
// ragt aus dem Bild, ungekürzte Brüche sind „fast richtig“,
// jede Heftaufgabe trägt das Heftband, das Band „Taschenrechner erlaubt“ steht genau bei den Aufgaben mit Taschenrechner,
// der erste typische Fehler gilt als falsch, ein Ergebnis 0,1 daneben gilt als richtig.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-9-zufall.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-9.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('9.8.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: breite, height: 900 } });
// Version 0.112 (ADR 0096, Audit 8–10 S008): Im Audit lief der Test bei 9.8.2-P1-G-01 in die Zeitgrenze von 30 Sekunden, weil der Rechner
// nebenher Simulationen rechnete; einzeln läuft er durch. Die längere Zeitgrenze fängt einen ausgelasteten Rechner ab.
seite.setDefaultTimeout(90000);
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
  else if (auf.format === 'bruch') { const [z, n = '1'] = String(falsch ?? auf.loesung).split('⁄'); await seite.fill('input[name=bruch-z]', z); await seite.fill('input[name=bruch-n]', n); }
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

// Jede Beschriftung (Punktname, Länge, Winkel) liegt innerhalb ihres Bildes.
const beschriftungDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));

// Das Baumdiagramm passt in seine Aufgabenkarte.
const baumDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg.baumbild')].every((svg) => { const r = svg.getBoundingClientRect(), k = svg.closest('section.aufgabe').getBoundingClientRect(); return r.width > 50 && r.right <= k.right + 1 && r.left >= k.left - 1; }));

let bilder = 0, bildkarten = 0, rechner = 0, heft = 0, falschGeprueft = 0, daneben = 0, baeume = 0, tabellen = 0, ungekuerzt = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.ok(await seite.locator('section.aufgabe [role="img"], section.aufgabe .bildpaar').count() >= 1, `${auf.id}: Bild fehlt`);
    bilder++;
  }
  if (auf.bild?.art === 'baum') { assert.equal(await seite.locator('section.aufgabe svg.baumbild').count(), 1, `${auf.id}: Baum fehlt`); assert.ok(await baumDrin(), `${auf.id}: Der Baum ragt aus der Karte`); baeume++; }
  if (auf.daten) { assert.ok(await seite.locator('section.aufgabe table').count() >= 1, `${auf.id}: Tabelle fehlt`); tabellen++; }
  const karten = (auf.optionen ?? []).filter((o) => o.bild).length;
  if (karten) { assert.ok(await seite.locator('section.aufgabe form.antwort svg').count() >= karten, `${auf.id}: Bildkarte fehlt`); bildkarten++; }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), auf.taschenrechner ? 1 : 0, `${auf.id}: Band Taschenrechner`);
  if (auf.taschenrechner) rechner++;
  assert.ok(await beschriftungDrin(), `${auf.id}: Eine Beschriftung ragt aus dem Bild`);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'bruch'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (auf.format === 'bruch' && auf.loesung.includes('⁄')) {
    await zeige(auf.id);
    const [z, n] = auf.loesung.split('⁄').map(Number);
    assert.equal(await antworte(auf, `${2 * z}⁄${2 * n}`), false, `${auf.id}: ungekürzt gilt als richtig`);
    assert.match(await seite.locator('section.aufgabe').innerText(), /Fast richtig/, `${auf.id}: ungekürzt ist nicht „fast richtig“`); ungekuerzt++;
  }
  if (auf.format === 'zahl' && auf.toleranz) {
    await zeige(auf.id);
    const neben = (Number(String(auf.loesung).replace(',', '.')) + 0.1).toFixed(1).replace('.', ',');
    assert.equal(await antworte(auf, neben), true, `${auf.id}: ${neben} (0,1 daneben) gilt nicht als richtig`); daneben++;
  }
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat vier Meilensteine.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '9a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="9.8"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 4);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 9 Kapitel 8 im Browser (${breite} px): ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild (${baeume} Baumdiagramme), ${tabellen} mit Tabelle, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft, ${ungekuerzt} ungekürzt „fast richtig“, ${daneben} mit 0,1 daneben richtig.`);
