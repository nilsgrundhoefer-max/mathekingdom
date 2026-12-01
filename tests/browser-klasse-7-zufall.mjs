// Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066) im echten Browser: Jede der 168 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1200 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, bei Zahlen und Brüchen auch der erste typische Fehler als falsch.
// Bilder: Das Glücksrad zeigt so viele Felder, das Gefäß so viele Kugeln wie in der Aufgabe; jede Beschriftung liegt im Bild,
// und keine zwei Beschriftungen überdecken sich. Jede Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-7-zufall.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-7.json', wurzel), 'utf8'));
const aufgaben = pool.aufgaben.filter((a) => a.id.startsWith('7.8.'));
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const FOTOS = JSON.parse(process.env.FOTOS ?? 'null') ?? {};
const BREITE = Number(process.env.BREITE ?? 1200);

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: BREITE, height: 900 }, deviceScaleFactor: bilder ? 2 : 1 });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.MK_PROBE = true; window.ergebnisse = []; window.addEventListener('message', (ev) => { if (ev.data?.mkProbeErgebnis) window.ergebnisse.push(ev.data.mkProbeErgebnis); }); });
await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);

const zeige = async (id) => {
  // Die alte Karte wird markiert: So wartet der Test sicher auf die neu gezeichnete, auch wenn dieselbe Aufgabe noch einmal kommt.
  await seite.evaluate((kennung) => { window.ergebnisse.length = 0; document.querySelector('section.aufgabe')?.setAttribute('data-alt', '1'); window.postMessage({ mkProbe: kennung }, '*'); }, id);
  await seite.waitForSelector(`section.aufgabe[data-aufgabe="${id}"]:not([data-alt])`);
};
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
const teileBruch = (text) => { const m = String(text).match(/^(\d+)⁄(\d+)$/); return { z: m[1], n: m[2] }; };
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', String(falsch ?? auf.loesung));
  else if (auf.format === 'bruch') { const b = teileBruch(falsch ?? auf.loesung); await seite.fill('input[name=bruch-z]', b.z); await seite.fill('input[name=bruch-n]', b.n); }
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, String(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'ordnen') {
    for (const [platz, karte] of auf.loesung.entries()) for (let k = 0; k < auf.karten.length; k++) {
      const i = JSON.parse(await seite.inputValue('input[name=ordnung]')).indexOf(karte);
      if (i <= platz) break;
      await seite.click(`ol.ordnen li:nth-child(${i + 1}) button.links`);
    }
    if (await seite.evaluate(() => document.querySelector('input[name=ordnung]').dataset.bewegt !== '1')) { await seite.click('ol.ordnen li:nth-child(1) button.rechts'); await seite.click('ol.ordnen li:nth-child(2) button.links'); }
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''), null, { timeout: 8000 }).catch(async (e) => { throw new Error(`${auf.id}: keine Rückmeldung nach dem Prüfen (${falsch ?? 'richtige Lösung'}): ${(await seite.evaluate(() => document.body.innerText)).slice(0, 700)}`, { cause: e }); });
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0, heft = 0, raeder = 0, gefaesse = 0, wuerfel = 0, muenzen = 0, karten = 0, tabellen = 0, auchGeprueft = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  // Kein Bild ist breiter als die Karte, keine Beschriftung ragt aus dem Bild, keine zwei Beschriftungen überdecken sich.
  const draussen = await seite.evaluate(() => {
    const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
    for (const el of document.querySelectorAll('section.aufgabe svg, section.aufgabe table')) {
      const r = el.getBoundingClientRect();
      if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push(`${el.tagName} breiter als die Karte`);
      if (el.tagName.toLowerCase() !== 'svg') continue;
      if (el.classList.contains('zufallsbild') && (!el.getAttribute('aria-label') || /undefined|NaN/.test(el.outerHTML))) aus.push('Zufallsbild ohne Beschreibung oder mit undefined');
      const texte = [...el.querySelectorAll('text')].map((t) => ({ t: t.textContent, b: t.getBoundingClientRect() })).filter((x) => x.b.width);
      for (const { t, b } of texte) if (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1) aus.push(`„${t}“ ragt aus dem Bild`);
      for (const [i, x] of texte.entries()) for (const y of texte.slice(i + 1)) if (x.b.left < y.b.right - 1 && y.b.left < x.b.right - 1 && x.b.top < y.b.bottom - 1 && y.b.top < x.b.bottom - 1) aus.push(`„${x.t}“ und „${y.t}“ überdecken sich`);
    }
    return aus;
  });
  assert.deepEqual(draussen, [], auf.id);
  const b = auf.bild;
  if (b?.art === 'gluecksrad') { raeder++; assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.gluecksrad .radfeld').count(), b.felder.length, `${auf.id}: Felder am Glücksrad`); assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.gluecksrad .radtext').count(), b.felder.length, `${auf.id}: Beschriftungen am Glücksrad`); }
  if (b?.art === 'urne') { gefaesse++; assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.urne .kugel').count(), b.kugeln.length, `${auf.id}: Kugeln im Gefäß`); assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.urne text').count(), b.kugeln.length, `${auf.id}: Beschriftungen der Kugeln`); }
  if (b?.art === 'wuerfel') { wuerfel++; assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.wuerfelbild .wuerfelflaeche').count(), (b.flaechen ?? b.augen).length, `${auf.id}: Würfelflächen`); }
  if (b?.art === 'muenzen') { muenzen++; assert.equal(await seite.locator('section.aufgabe .bildrahmen svg.muenzbild .muenzrand').count(), b.seiten.length, `${auf.id}: Münzen`); }
  const mitKarten = (auf.optionen ?? []).filter((o) => o.bild);
  if (mitKarten.length) { karten++; assert.equal(await seite.locator('section.aufgabe form.antwort svg.gluecksrad').count(), mitKarten.length, `${auf.id}: Bildkarten`); }
  if (auf.format === 'tabelle') { tabellen++; assert.equal(await seite.locator('section.aufgabe table input').count(), Object.keys(auf.luecken).length, `${auf.id}: Felder in der Tabelle`); }
  if (auf.daten) assert.equal(await seite.locator('section.aufgabe table').count() >= 1, true, `${auf.id}: Datentabelle fehlt`);
  const heftband = await seite.locator('section.aufgabe #heftband').count();
  assert.equal(heftband, auf.heftaufgabe ? 1 : 0, `${auf.id}: Heftband ${heftband ? 'zu viel' : 'fehlt'}`);
  if (heftband) heft++;
  if (bilder && FOTOS[auf.id]) await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${FOTOS[auf.id]}-${BREITE}.png` });
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'bruch'].includes(auf.format) ? auf.typischeFehler?.[0] : null;
  if (f) {
    await zeige(auf.id);
    assert.equal(await antworte(auf, f.wert), false, `${auf.id}: Der typische Fehler ${f.wert} gilt als richtig`);
    falschGeprueft++;
  }
  // Gerundete Prozentangabe: Auch der Wert mit einer Stelle nach dem Komma zählt.
  for (const w of auf.auch ?? []) { await zeige(auf.id); assert.equal(await antworte(auf, w), true, `${auf.id}: ${w} gilt nicht als richtig`); auchGeprueft++; }
}
assert.equal(heft, aufgaben.filter((a) => a.heftaufgabe).length);
assert.ok(raeder >= 25 && gefaesse >= 10 && wuerfel >= 6 && muenzen >= 2 && karten >= 2 && tabellen >= 4, `Glücksräder ${raeder}, Gefäße ${gefaesse}, Würfel ${wuerfel}, Münzen ${muenzen}, Bildkarten ${karten}, Tabellen ${tabellen}`);
assert.deepEqual(fehler, []);
await browser.close();
console.log(`Klasse 7 Kapitel 8 im Browser bei ${BREITE} Pixel: ${aufgaben.length} Aufgaben gelöst, ${raeder} Glücksräder, ${gefaesse} Gefäße mit Kugeln, ${wuerfel} Würfelbilder, ${muenzen} Münzbilder, ${karten} Aufgaben mit Bildkarten, ${tabellen} Tabellen, ${heft} Heftaufgaben mit Heftband, ${falschGeprueft} typische Fehler und ${auchGeprueft} gerundete Werte geprüft.`);
