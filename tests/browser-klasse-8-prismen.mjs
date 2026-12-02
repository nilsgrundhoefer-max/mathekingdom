// Klasse 8, Kapitel 6 „Prismen“ (ADR 0076) im echten Browser: Jede der 288 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, bei Zahl, Größe und Gitterpunkten auch der erste typische Fehler als falsch. Jede Heftaufgabe trägt das Heftband.
// Layout (Nils, 2026-11-21: „Achte besonders auf die korrekte Darstellung und das Layout der Aufgaben“): Kein Bild ragt aus der Karte,
// kein Maß ragt aus der Zeichnung, und keine zwei Maße in einem Körperbild oder Netz überdecken sich.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-8-prismen.mjs
// (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe, BREITE=690 prüft ein schmales Fenster, BILDER=Ordner speichert von jeder Aufgabe ein Bildschirmfoto)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { schreibe, artVon, inGrundeinheit } from '../src/schueler/groessen.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-8.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('8.6.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });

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
// Bildkarten verstecken ihr Eingabefeld; ein Klick auf die Karte setzt es.
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) (i.closest('label') ?? i).click(); }, [name, richtige]);
const tippe = async (auf, punkt) => {
  const svg = seite.locator('svg.gitterbild.eingabe');
  const ort = await svg.evaluate((el, [x, y, b, h]) => {
    const blatt = el.querySelector('.blatt'), u = Number(blatt.getAttribute('width')) / b, box = el.getBoundingClientRect(), k = box.width / el.viewBox.baseVal.width;
    return { x: (Number(blatt.getAttribute('x')) + x * u) * k, y: (Number(blatt.getAttribute('y')) + (h - y) * u) * k };
  }, [punkt[0], punkt[1], auf.gitter.b, auf.gitter.h]);
  await svg.click({ position: ort });
};
const groesse = async (auf, wert, einheit = auf.einheit) => {
  const [zahl, e] = schreibe(wert, einheit, true).split(/\s(?=\S+$)/);
  await seite.fill('input[name=zahl]', zahl); if (auf.einheiten) await seite.selectOption('select[name=einheit]', e);
};
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', String(falsch ?? auf.loesung).replace('.', ','));
  else if (auf.format === 'groesse') await groesse(auf, falsch ?? auf.loesung);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, String(l.loesung).replace('.', ',')); }
  else if (auf.format === 'gitter') { for (const p of falsch ?? (auf.eingabe === 'linie' ? auf.beispiel : auf.loesung)) await tippe(auf, p); }
  else if (auf.format === 'ordnen') {
    for (const [platz, karte] of auf.loesung.entries()) for (let k = 0; k < auf.karten.length; k++) {
      const i = JSON.parse(await seite.inputValue('input[name=ordnung]')).indexOf(karte);
      if (i <= platz) break;
      await seite.click(`ol.ordnen li:nth-child(${i + 1}) button.links`);
    }
    if (await seite.evaluate(() => document.querySelector('input[name=ordnung]').dataset.bewegt !== '1')) { await seite.click('ol.ordnen li:nth-child(1) button.rechts'); await seite.click('ol.ordnen li:nth-child(2) button.links'); }
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

const layout = [];
let falschGeprueft = 0, heft = 0, mitBild = 0, fast = 0, gitter = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    mitBild++;
    assert.ok(await seite.locator('section.aufgabe .bildrahmen svg, section.aufgabe .bildrahmen table').count() >= 1, `${auf.id}: Bild fehlt`);
    // Kein Maß und keine Kante ragt aus der Zeichnung, und das Bild passt in die Karte.
    const draussen = await seite.evaluate(() => {
      const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
      for (const svg of document.querySelectorAll('section.aufgabe .bildrahmen svg')) {
        const r = svg.getBoundingClientRect();
        if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push('Bild breiter als die Karte');
        for (const t of svg.querySelectorAll('text')) { const b = t.getBoundingClientRect(); if (b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1)) aus.push(`„${t.textContent}“ ragt aus dem Bild`); }
      }
      return aus;
    });
    assert.deepEqual(draussen, [], auf.id);
  }
  // Keine zwei Maße überdecken sich (im Aufgabenbild und in jeder Bildkarte).
  const ueber = await seite.evaluate(() => {
    const aus = [];
    for (const svg of document.querySelectorAll('section.aufgabe svg')) {
      const t = [...svg.querySelectorAll('text.masszahl')].map((x) => [x.textContent, x.getBoundingClientRect()]).filter(([, b]) => b.width);
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { const [a, b] = [t[i][1], t[j][1]]; if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) aus.push(`„${t[i][0]}“ und „${t[j][0]}“ überdecken sich`); }
    }
    // Keine Tabelle ist breiter als ihr Platz (sonst ist eine Spalte abgeschnitten).
    for (const t of document.querySelectorAll('section.aufgabe table.aufgabentabelle')) { const e = t.parentElement; if (t.getBoundingClientRect().width > e.clientWidth + 2) aus.push(`Tabelle ist ${Math.round(t.getBoundingClientRect().width)} px breit, Platz sind ${e.clientWidth} px`); }
    return aus;
  });
  for (const x of ueber) layout.push(`${auf.id}: ${x}`);
  if (auf.format === 'gitter') { gitter++; assert.equal(await seite.locator('section.aufgabe svg.gitterbild.eingabe').count(), 1, `${auf.id}: Gitter fehlt`); }
  const band = await seite.locator('section.aufgabe #heftband').count();
  assert.equal(band, auf.heftaufgabe ? 1 : 0, `${auf.id}: Heftband ${band ? 'zu viel' : 'fehlt'}`);
  if (band) heft++;
  if (auf.format === 'groesse') assert.equal(await seite.locator('section.aufgabe select[name=einheit]').count(), auf.einheiten ? 1 : 0, `${auf.id}: Einheitenwahl`);
  if (auf.format === 'auswahl' && auf.optionen.some((o) => o.bild)) assert.equal(await seite.locator('section.aufgabe form.antwort .optionen svg').count(), auf.optionen.length, `${auf.id}: Bildkarten`);
  if (bilder) await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${auf.id}.png` });
  // Verlangte Einheit: erst der richtige Wert in einer anderen Einheit, das gibt „Fast richtig“ und kein Ergebnis.
  if (auf.format === 'groesse' && auf.verlangt) {
    const andere = auf.einheiten.find((e) => e !== auf.einheit && artVon(e) === auf.groesse && inGrundeinheit(schreibe(auf.loesung, e, true).split(/\s(?=\S+$)/)[0], e) === auf.loesung);
    if (andere) {
      await groesse(auf, auf.loesung, andere);
      await seite.click('#pruefen');
      await seite.waitForFunction(() => document.querySelector('section.aufgabe')?.innerText.includes('Fast richtig'));
      assert.equal(await seite.evaluate(() => window.ergebnisse.length), 0, `${auf.id}: „Fast richtig“ hat einen Versuch gekostet`);
      fast++;
    }
  }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'groesse'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : auf.format === 'gitter' && auf.eingabe === 'punkte' ? auf.typischeFehler?.[0]?.punkte : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.equal(heft, aufgaben.filter((a) => a.heftaufgabe).length);
if (!process.env.AB) { assert.equal(heft, 16); assert.ok(fast >= 3, `nur ${fast} Aufgaben mit „Fast richtig“ geprüft`); assert.ok(gitter >= 25, `nur ${gitter} Gitteraufgaben`); }

assert.deepEqual(layout, [], 'Maße überdecken sich oder eine Tabelle ist zu breit');
assert.deepEqual(fehler, []);
await browser.close();
console.log(`Klasse 8 Kapitel 6 im Browser bei ${breite} Pixel: ${aufgaben.length} Aufgaben gelöst, ${mitBild} mit Bild, ${gitter} im Gitter, ${heft} Heftaufgaben mit Heftband, ${fast} mit „Fast richtig“ bei der Einheit, ${falschGeprueft} typische Fehler geprüft.`);
