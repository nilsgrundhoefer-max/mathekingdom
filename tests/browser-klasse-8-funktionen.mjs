// Klasse 8, Kapitel 3 „Lineare Funktionen“ (ADR 0070) im echten Browser: Jede der 408 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, der erste typische Fehler als falsch. Kein Bild ist breiter als die Karte, keine Beschriftung
// ragt hinaus. Punkte und Geraden werden im Koordinatensystem angetippt, auch links und unterhalb vom Nullpunkt.
// Bildkarten mit Koordinatensystem stehen ganz in ihrer Karte. Eine Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-8-funktionen.mjs
// (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe, BREITE=690 oder 600 prüft ein schmales Fenster; bei 600 ist die Aufgabenkarte 560 Pixel breit)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-8.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('8.3.'));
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
// Ein Gitterpunkt in Koordinaten der Aufgabe; der Nullpunkt liegt bei vier Quadranten mitten im Blatt.
const tippe = async (auf, punkt) => {
  const svg = seite.locator('svg.gitterbild.eingabe');
  const [ux, uy] = auf.gitter.ursprung ?? [0, 0];
  const ort = await svg.evaluate((el, [x, y, h]) => {
    const blatt = el.querySelector('.blatt'), u = Number(blatt.getAttribute('height')) / h, box = el.getBoundingClientRect(), k = box.width / el.viewBox.baseVal.width;
    return { x: (Number(blatt.getAttribute('x')) + x * u) * k, y: (Number(blatt.getAttribute('y')) + (h - y) * u) * k };
  }, [punkt[0] + ux, punkt[1] + uy, auf.gitter.h]);
  await svg.click({ position: ort });
};
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'sachaufgabe') { for (const [i, t] of auf.teile.entries()) await seite.fill(`input[name="teil-${i}"]`, zahlText(t.loesung)); }
  else if (auf.format === 'gitter') {
    for (const p of falsch ?? auf.loesung ?? auf.beispiel) await tippe(auf, p);
    if (auf.nachfrage) await kreuze('nachfrage', [auf.nachfrage.optionen.find((o) => o.richtig).text]);
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}
// Eine Gerade, die sicher nicht passt: dieselben Punkte, der zweite um ein Kästchen nach oben oder unten verschoben.
const daneben = (auf) => { const [p, q] = auf.beispiel, o = auf.gitter.ursprung ?? [0, 0], y = q[1] + o[1] + 1 <= auf.gitter.h ? q[1] + 1 : q[1] - 1; return [p, [q[0], y]]; };

let falschGeprueft = 0, heft = 0, bilder = 0, bildkarten = 0, geraden = 0, quadranten = 0, dreiecke = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  const draussen = await seite.evaluate(() => {
    const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
    for (const el of document.querySelectorAll('section.aufgabe svg, section.aufgabe table')) {
      // Eine breite Wertetabelle lässt sich im schmalen Fenster in ihrem Rahmen schieben; dann zählt der Rahmen.
      const r = (el.tagName === 'TABLE' && el.closest('.bildrahmen') || el).getBoundingClientRect();
      if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push(`${el.tagName} breiter als die Karte`);
      // Eine Bildkarte hält ihr Bild ganz in sich.
      const k = el.closest('.kartenbild')?.getBoundingClientRect();
      if (k && (r.left < k.left - 1 || r.right > k.right + 1)) aus.push('Bild ragt aus seiner Bildkarte');
      if (el.tagName.toLowerCase() === 'svg') for (const t of el.querySelectorAll('text')) { const b = t.getBoundingClientRect(); if (b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1)) aus.push(`„${t.textContent}“ ragt aus dem Bild`); }
    }
    return aus;
  });
  assert.deepEqual(draussen, [], auf.id);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe .bildrahmen svg, section.aufgabe .bildrahmen table').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  if (auf.bild?.dreiecke?.length) { assert.ok(await seite.locator('section.aufgabe svg .steigungsdreieck').count() >= 1, `${auf.id}: Steigungsdreieck fehlt`); dreiecke++; }
  // Schaubild einer Situation: Beide Achsennamen stehen im Bild.
  for (const g of [auf.bild?.art === 'gitter' && auf.bild, auf.format === 'gitter' && auf.gitter].filter((x) => x?.skala)) {
    const texte = await seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg.gitterbild text')].map((t) => t.textContent));
    for (const n of [g.skala.x.name, g.skala.y.name]) assert.ok(texte.includes(n), `${auf.id}: Achsenname „${n}“ fehlt im Schaubild`);
  }
  if (auf.format === 'auswahl' && auf.optionen.some((o) => o.bild)) { assert.equal(await seite.locator('section.aufgabe form.antwort .kartenbild svg').count(), auf.optionen.length, `${auf.id}: Bildkarten`); bildkarten++; }
  const band = await seite.locator('section.aufgabe #heftband').count();
  assert.equal(band, auf.heftaufgabe ? 1 : 0, `${auf.id}: Heftband ${band ? 'zu viel' : 'fehlt'}`);
  if (band) heft++;
  if (auf.format === 'gitter' && auf.gitter.ursprung) quadranten++;
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'term'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
  if (auf.format === 'gitter' && auf.eingabe === 'linie' && !auf.nachfrage) {
    await zeige(auf.id);
    assert.equal(await antworte(auf, daneben(auf)), false, `${auf.id}: Eine Gerade daneben gilt als richtig`);
    geraden++;
  }
}
assert.equal(heft, aufgaben.filter((a) => a.heftaufgabe).length);
assert.deepEqual(fehler, []);

// Die Region hat zehn Stationen: sieben Meilensteine und drei Abstecher.
if (!process.env.AB) {
  assert.ok(bildkarten >= 10 && geraden >= 25 && quadranten >= 20 && dreiecke >= 15, `Bildkarten ${bildkarten}, Geraden ${geraden}, vier Quadranten ${quadranten}, Steigungsdreiecke ${dreiecke}`);
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '8a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="8.3"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 10);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 8 Kapitel 3 im Browser bei ${breite} Pixel: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${dreiecke} mit Steigungsdreieck, ${bildkarten} mit Bildkarten, ${quadranten} Eingaben in vier Quadranten, ${geraden} Geraden daneben und ${falschGeprueft} typische Fehler geprüft, ${heft} Heftaufgaben.`);
