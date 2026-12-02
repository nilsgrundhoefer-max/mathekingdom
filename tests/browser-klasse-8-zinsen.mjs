// Klasse 8, Kapitel 5 „Prozente und Zinsen“ (ADR 0072) im echten Browser: Jede der 240 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, der erste typische Fehler als falsch. Kein Bild und keine Tabelle ist breiter als die Karte,
// keine Beschriftung ragt aus dem Bild, keine zwei Beschriftungen eines Prozentbands überdecken sich. Eine Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-8-zinsen.mjs
// (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe, BREITE=690 oder 600 prüft ein schmales Fenster; FOTOS=Ordner legt von jeder Aufgabe ein Bild ab)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-8.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('8.5.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);
if (process.env.FOTOS) mkdirSync(process.env.FOTOS, { recursive: true });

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
const zahlText = (x) => (typeof x === 'number' ? String(x).replace('.', ',') : String(x));
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0, heft = 0, bilder = 0, tabellen = 0, rechner = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  const draussen = await seite.evaluate(() => {
    const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
    for (const el of document.querySelectorAll('section.aufgabe svg, section.aufgabe table')) {
      // Eine breite Tabelle lässt sich im schmalen Fenster in ihrem Rahmen schieben; dann zählt der Rahmen.
      const r = (el.tagName === 'TABLE' && el.closest('.bildrahmen') || el).getBoundingClientRect();
      if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push(`${el.tagName} breiter als die Karte`);
      if (el.tagName.toLowerCase() !== 'svg') continue;
      const texte = [...el.querySelectorAll('text')].map((t) => [t.textContent, t.getBoundingClientRect()]).filter(([, b]) => b.width);
      for (const [s, b] of texte) if (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1) aus.push(`„${s}“ ragt aus dem Bild`);
      // Zwei Beschriftungen in derselben Zeile überdecken sich nicht.
      for (let i = 0; i < texte.length; i++) for (let j = i + 1; j < texte.length; j++) { const [s1, a] = texte[i], [s2, b] = texte[j];
        if (Math.abs(a.top - b.top) < 4 && a.left < b.right - 1 && b.left < a.right - 1) aus.push(`„${s1}“ und „${s2}“ überdecken sich`); }
    }
    // Zahlfelder liegen in der Karte und überdecken sich nicht.
    const felder = [...document.querySelectorAll('section.aufgabe input[type="text"], section.aufgabe input:not([type])')].map((x) => x.getBoundingClientRect()).filter((b) => b.width);
    for (const b of felder) if (b.left < karte.left - 1 || b.right > karte.right + 1) aus.push('Zahlfeld ragt aus der Karte');
    for (let i = 0; i < felder.length; i++) for (let j = i + 1; j < felder.length; j++) { const a = felder[i], b = felder[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) aus.push('Zwei Zahlfelder überdecken sich'); }
    return aus;
  });
  assert.deepEqual(draussen, [], auf.id);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe .bildrahmen svg, section.aufgabe .bildrahmen table, section.aufgabe figure').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  if (auf.format === 'tabelle') { assert.equal(await seite.locator('section.aufgabe input[name^="luecke-"]').count(), Object.keys(auf.luecken).length, `${auf.id}: Felder der Tabelle`); tabellen++; }
  if (auf.text.includes('Du darfst den Taschenrechner nutzen.')) { assert.ok((await seite.locator('section.aufgabe').innerText()).includes('Du darfst den Taschenrechner nutzen.'), `${auf.id}: Hinweis auf den Taschenrechner fehlt`); rechner++; }
  const band = await seite.locator('section.aufgabe #heftband').count();
  assert.equal(band, auf.heftaufgabe ? 1 : 0, `${auf.id}: Heftband ${band ? 'zu viel' : 'fehlt'}`);
  if (band) heft++;
  if (process.env.FOTOS) await seite.locator('section.aufgabe').screenshot({ path: `${process.env.FOTOS}/${auf.id}.png` });
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = auf.format === 'zahl' ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.equal(heft, aufgaben.filter((a) => a.heftaufgabe).length);
assert.deepEqual(fehler, []);

// Die Region hat fünf Stationen.
if (!process.env.AB) {
  assert.equal(heft, 10);
  assert.equal(rechner, 120);
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '8a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="8.5"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 5);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 8 Kapitel 5 im Browser bei ${breite} Pixel: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${tabellen} Tabellen ausgefüllt, ${falschGeprueft} typische Fehler als falsch erkannt, ${rechner} mit Hinweis auf den Taschenrechner, ${heft} Heftaufgaben mit Heftband.`);
