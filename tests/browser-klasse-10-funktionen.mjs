// Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090) im echten Browser: Jede der 360 Aufgaben wird im gebauten
// Schüler-Dashboard (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst (BREITE=690 oder 560
// für kleine Fenster): Gerade und Parabel zeichnen, Punkte setzen, Gleichungssysteme mit Kette und Punktprobe, Lösungen und Schnittpunkte,
// offene Aufgaben und Zahlengeraden als Bildkärtchen. Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da und ragt nicht aus der
// Aufgabenkarte, keine Beschriftung ragt aus ihrem Bild, eine Heftaufgabe trägt das Heftband, jede Aufgabe trägt genau ein Band
// „Taschenrechner erlaubt“ oder „Ohne Taschenrechner“, und der erste typische Fehler gilt als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-10-funktionen.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { musterEingabeLgs } from './gleichung-muster.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('10.5.'));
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
const tipp = (x) => String(x).replace(/⁄/g, '/');
const zahlText = (x) => tipp(typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : x);
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
const waehle = (name, wert) => seite.evaluate(([n, w]) => { [...document.querySelectorAll(`form.antwort input[name="${n}"]`)].find((x) => x.value === w)?.click(); }, [name, wert]);
// Ein Gitterpunkt in Koordinaten der Aufgabe; der Nullpunkt liegt bei `ursprung`.
const tippe = async (auf, punkt) => {
  const svg = seite.locator('svg.gitterbild.eingabe');
  const [ux, uy] = auf.gitter.ursprung ?? [0, 0];
  const ort = await svg.evaluate((el, [x, y, h]) => {
    const blatt = el.querySelector('.blatt'), u = Number(blatt.getAttribute('height')) / h, box = el.getBoundingClientRect(), k = box.width / el.viewBox.baseVal.width;
    return { x: (Number(blatt.getAttribute('x')) + x * u) * k, y: (Number(blatt.getAttribute('y')) + (h - y) * u) * k };
  }, [punkt[0] + ux, punkt[1] + uy, auf.gitter.h]);
  await svg.click({ position: ort });
};
// Lösungen eintippen: erst die Anzahl mit den Schaltern wählen, dann die Felder füllen (Schnittpunkte: x und y je Punkt).
async function loesungen(auf, werte) {
  const jetzt = Number(await seite.evaluate(() => document.querySelector('input[name="lsg-anzahl"]').value));
  if (werte.length !== jetzt) {
    if (jetzt !== 2) await seite.click('.lsgknoepfe button[aria-pressed="true"]');
    if (werte.length === 1) await seite.click('.lsgknoepfe button:nth-child(1)');
    if (werte.length === 0) await seite.click('.lsgknoepfe button:nth-child(2)');
  }
  for (const [i, w] of werte.entries()) {
    if (auf.was === 'schnittpunkt') { const [x, y] = String(w).split('|'); await seite.fill(`input[name="lsg-${i}-0"]`, tipp(x)); await seite.fill(`input[name="lsg-${i}-1"]`, tipp(y)); }
    else await seite.fill(`input[name="lsg-${i}"]`, tipp(w));
  }
}
// Gleichungssystem: Vorabfragen, Ansatz und Kette, Zahlenpaar, Punktprobe, Antwortsatz.
async function kette(auf, k) {
  const n = k.length - 1;
  while (await seite.locator('ol.kette li.kettenzeile:not(.start)').count() < n) await seite.click('.kettenknoepfe button:first-child');
  const op = async (i, wert) => { if (auf.schritte) await seite.selectOption(`select[name="gl-op-${i}"]`, wert ?? ''); else await seite.fill(`input[name="gl-op-${i}"]`, wert ?? ''); };
  for (let i = 1; i <= n; i++) {
    await seite.fill(`input[name="gl-l-${i}"]`, tipp(k[i].links));
    await seite.fill(`input[name="gl-r-${i}"]`, tipp(k[i].rechts));
    if (i < n || k[i].op) await op(i, k[i].op);
  }
}
async function loeseSystem(auf, paar) {
  const e = musterEingabeLgs(auf);
  for (const [i, t] of (auf.vorab ?? []).entries()) { if (t.art === 'wahl') await waehle(`gl-vorab-${i}`, e.vorab[i]); else await seite.fill(`input[name="gl-vorab-${i}"]`, tipp(e.vorab[i])); }
  if (e.fuer) await waehle('gl-fuer', e.fuer);
  if (e.aufstellen) await seite.fill('input[name="gl-aufstellen"]', e.aufstellen);
  if (e.kette) await kette(auf, e.kette);
  else if (auf.weg === 'ergebnis') await seite.fill('input[name="gl-x"]', tipp(e.x));
  const [x, y] = paar ?? e.paar;
  await seite.fill('input[name="gl-paar-x"]', tipp(x));
  await seite.fill('input[name="gl-paar-y"]', tipp(y));
  if (e.punktprobe) for (const [i, w] of e.punktprobe.entries()) await seite.fill(`input[name="gl-pp-${i}"]`, tipp(w));
  if (e.antwort) await waehle('gl-antwort', e.antwort);
}
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else if (auf.format === 'loesungen') await loesungen(auf, falsch ?? auf.loesungen);
  else if (auf.format === 'gleichung') await loeseSystem(auf, falsch);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(falsch?.[n] ?? l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'gitter') {
    for (const p of falsch ?? auf.loesung ?? auf.beispiel) await tippe(auf, p);
    if (auf.nachfrage) await kreuze('nachfrage', [auf.nachfrage.optionen.find((o) => o.richtig).text]);
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}
// Jede Beschriftung liegt innerhalb ihres Bildes.
const beschriftungDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));

let bilder = 0, karten = 0, rechner = 0, heft = 0, falschGeprueft = 0, offen = 0, systeme = 0, gezeichnet = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    assert.ok(await seite.locator('section.aufgabe [role="img"], section.aufgabe svg, section.aufgabe figure').count() >= 1, `${auf.id}: Bild fehlt`); bilder++;
    const raus = await seite.evaluate(() => { const karte = document.querySelector('section.aufgabe').getBoundingClientRect(); return [...document.querySelectorAll('section.aufgabe svg, section.aufgabe figure')].map((b) => b.getBoundingClientRect()).filter((r) => r.left < karte.left - 1 || r.right > karte.right + 1).length; });
    assert.equal(raus, 0, `${auf.id}: Bild ragt aus der Karte`);
  }
  assert.ok(await beschriftungDrin(), `${auf.id}: Eine Beschriftung ragt aus dem Bild`);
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
  if (auf.format === 'gleichung') systeme++;
  if (auf.format === 'gitter' && auf.eingabe !== 'punkte') gezeichnet++;
  // Offene Aufgabe: Ein anderer passender Scheitel gilt auch, der Nullpunkt nicht.
  if (auf.offen) {
    offen++;
    await zeige(auf.id);
    assert.equal(await antworte(auf, { d: '0', e: '0' }), false, `${auf.id}: S(0|0) gilt als richtig`);
  }
  const f = ['zahl', 'term'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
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
  await k.click('[data-kapitel="10.5"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.ok(await k.locator('svg.regionskarte .meilenstein').count() >= 7);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 10 Kapitel 5 im Browser: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${karten} mit Bildkärtchen, ${systeme} Gleichungssysteme, ${gezeichnet} gezeichnet, ${offen} offene, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
