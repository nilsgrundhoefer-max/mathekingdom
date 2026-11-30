// Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061) im echten Browser: Jede Aufgabe wird im gebauten Schüler-Dashboard (Probeansicht des Aufgabentesters)
// bei 420 Pixel Breite gezeigt und über die Oberfläche gelöst. Die richtige Lösung gilt als richtig, bei Termen der erste typische Fehler als falsch.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da, ein unfertiger Term ist „fast richtig“ und kostet keinen Versuch,
// und die Tasten der Term-Eingabe schreiben ins Feld.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-7-terme.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-7.json', wurzel), 'utf8'));
const aufgaben = pool.aufgaben.filter((a) => a.id.startsWith('7.3.'));
const bilder = process.env.BILDER;
const breite = Number(process.env.BREITE ?? 420);
if (bilder) mkdirSync(bilder, { recursive: true });
const FOTOS = { '7.3.1-V1-F-04': 'reihen-zuordnen-F', '7.3.1-V1-G-04': 'term-aufstellen-G', '7.3.1-V2-F-03': 'wertetabelle-F', '7.3.2-A1-F-01': 'streckenbild-F',
  '7.3.2-A2-M-01': 'umfang-figur-M', '7.3.3-P1-F-01': 'rechteckbild-F', '7.3.4-K1-G-01': 'klammer-wegnehmen-G', '7.3.4-K2-M-05': 'heftaufgabe-M', '7.3.5-D1-F-01': 'ausmultiplizieren-F', '7.3.5-D2-E-01': 'ausklammern-E' };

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

async function fuelle(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', text(falsch ?? auf.loesung));
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, text(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'sachaufgabe') {
    for (const [i, t] of auf.teile.entries()) { if (t.optionen) await kreuze(`teil-${i}`, t.optionen.filter((o) => o.richtig).map((o) => o.text)); else await seite.fill(`input[name="teil-${i}"]`, text(t.loesung)); }
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
}
async function antworte(auf, falsch = null) {
  await fuelle(auf, falsch);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || document.querySelector('section.aufgabe')?.innerText.includes('Das stimmt noch nicht'));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

const KLASSE = { streckenbild: 'svg.streckenbild', rechteckbild: 'svg.rechteckbild', plattenrand: 'svg.plattenbild', variablenfigur: 'svg.variablenfigur' };
let falschGeprueft = 0, fastRichtig = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.equal(await seite.locator(`section.aufgabe ${KLASSE[auf.bild.art]}`).count(), 1, `${auf.id}: Bild ${auf.bild.art} fehlt`);
    assert.ok(await seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg.termbild')].every((b) => { const r = b.getBoundingClientRect(); return r.width > 60 && r.right <= window.innerWidth + 1; })), `${auf.id}: Bild ragt hinaus`);
  }
  if (auf.heftaufgabe) assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`);
  if (bilder && FOTOS[auf.id]) { await fuelle(auf); await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${FOTOS[auf.id]}-${breite}.png` }); await zeige(auf.id); }
  if (auf.format === 'term') {
    // Das Feld zeigt auch einen langen Term ganz, ohne dass er im Feld verschoben wird.
    await seite.fill('input[name=term]', auf.loesung);
    assert.ok(await seite.evaluate(() => { const f = document.querySelector('input[name=term]'); return f.scrollWidth <= f.clientWidth + 1 && f.getBoundingClientRect().right <= window.innerWidth; }), `${auf.id}: Der Term ${auf.loesung} passt nicht ins Feld`);
    await seite.fill('input[name=term]', '');
    // Die Tastenleiste zeigt die Variablen der Aufgabe und schreibt ins Feld.
    assert.equal(await seite.locator('.termeingabe button.variable').count(), auf.variablen.length, `${auf.id}: Variablentasten`);
    await seite.locator('.termeingabe button.variable').first().click();
    await seite.locator('.termeingabe button[aria-label="Zeichen plus"]').click();
    assert.equal(await seite.inputValue('input[name=term]'), `${auf.variablen[0]}+`, `${auf.id}: Tasten schreiben nicht`);
    await seite.locator('.termeingabe button[aria-label="Letztes Zeichen löschen"]').click();
    assert.equal(await seite.inputValue('input[name=term]'), auf.variablen[0], `${auf.id}: Löschtaste`);
    if (!auf.form) {
      // Gleichwertig, aber nicht fertig: Rückmeldung „Fast richtig“, kein Ergebnis, kein Versuch.
      await seite.fill('input[name=term]', `${auf.loesung} + 0`);
      await seite.click('#pruefen');
      await seite.waitForFunction(() => document.querySelector('section.aufgabe')?.innerText.includes('Fast richtig'));
      assert.equal(await seite.evaluate(() => window.ergebnisse.length), 0, `${auf.id}: „fast richtig“ zählt als Versuch`);
      fastRichtig++;
    }
  }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['term', 'zahl'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat fünf Meilensteine und keinen Abstecher.
{
  const k = await browser.newPage({ viewport: { width: 420, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '7a-drei');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="7.3"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 5);
  assert.equal(await k.locator('svg.regionskarte path.abstecher').count(), 0);
  if (bilder) await k.screenshot({ path: `${bilder}/regionskarte-kapitel-3-420.png` });
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 7 Kapitel 3 im Browser: ${aufgaben.length} Aufgaben gelöst, ${falschGeprueft} typische Fehler geprüft, ${fastRichtig}-mal „fast richtig“.`);
