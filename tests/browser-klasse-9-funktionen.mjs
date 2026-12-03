// Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082) im echten Browser: Jede der 360 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst: Nullstellen und Schnittpunkte über
// die Lösungsfelder (Schnittpunkte mit je zwei Feldern), Punkte auf der Parabel und Parabeln zeichnen durch Tippen ins Koordinatensystem.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da, jede Parabel ist gezeichnet, keine Beschriftung ragt aus dem Bild,
// eine Heftaufgabe trägt das Heftband, das Band „Taschenrechner erlaubt“ steht genau bei den Aufgaben mit Taschenrechner,
// der erste typische Fehler gilt als falsch, und eine Parabel durch falsche Punkte gilt als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-9-funktionen.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-9.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('9.5.'));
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
// Die Lösungen eintippen: erst die Anzahl mit den Schaltern wählen, dann die Felder füllen (Schnittpunkte: x und y je Punkt).
async function loesungen(auf, werte) {
  const jetzt = Number(await seite.evaluate(() => document.querySelector('input[name="lsg-anzahl"]').value));
  if (werte.length !== jetzt) {
    if (jetzt !== 2) await seite.click(`.lsgknoepfe button[aria-pressed="true"]`);
    if (werte.length === 1) await seite.click('.lsgknoepfe button:nth-child(1)');
    if (werte.length === 0) await seite.click('.lsgknoepfe button:nth-child(2)');
  }
  for (const [i, w] of werte.entries()) {
    if (auf.was === 'schnittpunkt') { const [x, y] = String(w).split('|'); await seite.fill(`input[name="lsg-${i}-0"]`, tipp(x)); await seite.fill(`input[name="lsg-${i}-1"]`, tipp(y)); }
    else await seite.fill(`input[name="lsg-${i}"]`, tipp(w));
  }
}
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'term') await seite.fill('input[name=term]', falsch ?? auf.loesung);
  else if (auf.format === 'loesungen') await loesungen(auf, falsch ?? auf.loesungen);
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken' || auf.format === 'tabelle') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'gitter') { for (const p of falsch ?? auf.loesung ?? auf.beispiel) await tippe(auf, p); }
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}
// Fünf Punkte, die zu keiner passenden Parabel gehören: der letzte Punkt des Beispiels ein Kästchen höher oder tiefer.
const daneben = (auf) => { const b = auf.beispiel.map((p) => [...p]), q = b.at(-1), o = auf.gitter.ursprung ?? [0, 0]; q[1] += q[1] + o[1] + 1 <= auf.gitter.h ? 1 : -1; return b; };

// Jede Beschriftung liegt innerhalb ihres Bildes.
const beschriftungDrin = () => seite.evaluate(() => [...document.querySelectorAll('section.aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));

let bilder = 0, parabeln = 0, gezeichnet = 0, punkte = 0, rechner = 0, heft = 0, falschGeprueft = 0, schnitt = 0, nullst = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe [role="img"]').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  const soll = (auf.bild?.parabeln ?? []).length + (auf.format === 'gitter' ? (auf.gitter.parabeln ?? []).length : 0);
  if (soll) { assert.equal(await seite.locator('section.aufgabe svg .parabel').count(), soll, `${auf.id}: Parabeln im Bild`); parabeln += soll; }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), auf.taschenrechner ? 1 : 0, `${auf.id}: Band Taschenrechner`);
  if (auf.taschenrechner) rechner++;
  assert.ok(await beschriftungDrin(), `${auf.id}: Eine Beschriftung ragt aus dem Bild`);
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  if (auf.was === 'schnittpunkt') schnitt++;
  if (auf.was === 'nullstelle') nullst++;
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  if (auf.format === 'gitter' && auf.eingabe === 'parabel') {
    gezeichnet++;
    await zeige(auf.id);
    assert.equal(await antworte(auf, daneben(auf)), false, `${auf.id}: Eine Parabel durch falsche Punkte gilt als richtig`);
  }
  if (auf.format === 'gitter' && auf.eingabe === 'punkte') punkte++;
  const f = auf.format === 'loesungen' ? auf.typischeFehler?.[0]?.werte : ['zahl', 'term'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert
    : auf.format === 'gitter' && auf.eingabe === 'punkte' ? auf.typischeFehler?.find((t) => t.punkte.length === auf.loesung.length)?.punkte : null;
  // Beim Punkte-Antippen prüft das Dashboard erst, wenn so viele Punkte gesetzt sind wie gesucht; ein Fehler mit weniger Punkten bleibt ungeprüft.
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Region hat acht Stationen: sieben Meilensteine und einen Abstecher.
if (!process.env.AB) {
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '9a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="9.5"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 8);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 9 Kapitel 5 im Browser: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${parabeln} Parabeln gezeichnet gesehen, ${gezeichnet} Parabeln selbst gezeichnet, ${punkte} Punkte getippt, ${nullst} Nullstellen- und ${schnitt} Schnittpunktaufgaben, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${falschGeprueft} typische Fehler geprüft.`);
