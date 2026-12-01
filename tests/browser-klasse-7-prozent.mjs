// Klasse 7, Kapitel 7 „Prozente“ (ADR 0065) im echten Browser: Jede der 336 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1200 Pixel Breite gezeigt und über die Oberfläche gelöst, denn die Kinder arbeiten am PC.
// Die richtige Lösung gilt als richtig, bei Zahlen, Brüchen und gefärbten Streifen auch der erste typische Fehler als falsch.
// Prozentband: Oben stehen die Prozente, unten die Größe; keine Beschriftung überdeckt eine andere oder ragt aus dem Band.
// Dreisatztabelle: Auf F stehen die Rechenpfeile da, auf G trägt das Kind sie ein. Jede Heftaufgabe trägt das Heftband.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-7-prozent.mjs   (braucht Playwright; BILDER=Ordner speichert Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-7.json', wurzel), 'utf8'));
const aufgaben = pool.aufgaben.filter((a) => a.id.startsWith('7.7.'));
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const FOTOS = JSON.parse(process.env.FOTOS ?? 'null') ?? {};

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: bilder ? 2 : 1 });
const fehler = [];
seite.on('pageerror', (e) => fehler.push(e.message));
await seite.addInitScript(() => { window.MK_PROBE = true; window.ergebnisse = []; window.addEventListener('message', (ev) => { if (ev.data?.mkProbeErgebnis) window.ergebnisse.push(ev.data.mkProbeErgebnis); }); });
await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);

const zeige = async (id) => {
  await seite.evaluate((kennung) => { window.ergebnisse.length = 0; window.postMessage({ mkProbe: kennung }, '*'); }, id);
  await seite.waitForSelector(`section.aufgabe[data-aufgabe="${id}"]`);
};
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
const teileBruch = (text) => { const m = String(text).match(/^(\d+)⁄(\d+)$/); return { z: m[1], n: m[2] }; };
// Streifen färben über die Knöpfe: je Farbe so viele Kästchen, von links nach rechts.
async function faerbe(anzahlen) {
  let nr = 0;
  for (const [i, k] of anzahlen.entries()) {
    await seite.click(`section.aufgabe .farbknopf[data-farbe="${i}"]`);
    for (let j = 0; j < k; j++) await seite.click(`section.aufgabe .streifenkaestchen[data-nr="${nr++}"]`);
  }
}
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
  } else if (auf.format === 'streifenfaerben') await faerbe(falsch ?? auf.farben.map((f) => f.loesung));
  else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let falschGeprueft = 0, heft = 0, mitBild = 0, baender = 0, bandfelder = 0, pfeilfelder = 0, diagramme = 0, gefaerbt = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) {
    mitBild++;
    assert.ok(await seite.locator('section.aufgabe .bildrahmen svg, section.aufgabe .bildrahmen table, section.aufgabe .bildrahmen .dreisatz, section.aufgabe .bildrahmen .prozentband').count() >= 1, `${auf.id}: Bild fehlt`);
    if (['streifendiagramm', 'kreisdiagramm', 'saeulen'].includes(auf.bild.art)) diagramme++;
  }
  // Kein Bild ist breiter als die Karte, und keine Beschriftung ragt aus einem Diagramm.
  const draussen = await seite.evaluate(() => {
    const karte = document.querySelector('section.aufgabe').getBoundingClientRect(), aus = [];
    for (const el of document.querySelectorAll('section.aufgabe svg, section.aufgabe table, section.aufgabe .dreisatz, section.aufgabe .prozentband, section.aufgabe .faerbestreifen')) {
      const r = el.getBoundingClientRect();
      if (r.left < karte.left - 1 || r.right > karte.right + 1) aus.push(`${el.tagName} breiter als die Karte`);
      if (el.tagName.toLowerCase() === 'svg') for (const t of el.querySelectorAll('text')) { const b = t.getBoundingClientRect(); if (b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1)) aus.push(`„${t.textContent}“ ragt aus dem Bild`); }
    }
    return aus;
  });
  assert.deepEqual(draussen, [], auf.id);
  // Prozentband: oben und unten je eine Reihe; keine Marke überdeckt ihre Nachbarin, keine ragt aus dem Bild, der Name der Größe steht da.
  const band = auf.bild?.art === 'prozentband' ? auf.bild : auf.tabelle?.art === 'prozentband' ? auf.tabelle : null;
  if (band) {
    const eng = await seite.evaluate(() => {
      const aus = [], pb = document.querySelector('section.aufgabe .prozentband'), rahmen = pb.getBoundingClientRect();
      for (const reihe of pb.querySelectorAll('.pb-reihe')) {
        const k = [...reihe.querySelectorAll('.pb-marke')].map((m) => ({ t: m.textContent || 'Feld', r: m.getBoundingClientRect() })).sort((a, b) => a.r.left - b.r.left);
        for (const [i, m] of k.entries()) {
          if (m.r.left < rahmen.left - 1 || m.r.right > rahmen.right + 1) aus.push(`„${m.t}“ ragt aus dem Prozentband`);
          if (i && k[i - 1].r.right > m.r.left - 2) aus.push(`„${k[i - 1].t}“ und „${m.t}“ stoßen zusammen`);
        }
      }
      return aus;
    });
    assert.deepEqual(eng, [], auf.id);
    assert.equal(await seite.locator('section.aufgabe .prozentband .pb-reihe').count(), 2, `${auf.id}: zwei Reihen am Prozentband`);
    assert.deepEqual(await seite.locator('section.aufgabe .prozentband .pb-name').allInnerTexts(), ['Prozent', band.name], `${auf.id}: Namen am Prozentband`);
    const felder = await seite.locator('section.aufgabe .prozentband input').count();
    assert.equal(felder, auf.tabelle?.art === 'prozentband' ? Object.keys(auf.luecken).length : 0, `${auf.id}: Felder am Prozentband`);
    baender++; bandfelder += felder;
  }
  const heftband = await seite.locator('section.aufgabe #heftband').count();
  assert.equal(heftband, auf.heftaufgabe ? 1 : 0, `${auf.id}: Heftband ${heftband ? 'zu viel' : 'fehlt'}`);
  if (heftband) heft++;
  if (auf.tabelle?.art === 'dreisatz') {
    const felder = (auf.tabelle.pfeile ?? []).flatMap((p) => [p.links, p.rechts]).filter((p) => typeof p === 'object').length;
    assert.equal(await seite.locator('section.aufgabe .dreisatz .rechenpfeil input').count(), felder, `${auf.id}: Felder in den Rechenpfeilen`);
    assert.equal(await seite.locator('section.aufgabe .dreisatz .rechenpfeil').count(), (auf.tabelle.pfeile ?? []).length * 2, `${auf.id}: Rechenpfeile`);
    pfeilfelder += felder;
  }
  if (auf.format === 'streifenfaerben') assert.equal(await seite.locator('section.aufgabe .streifenkaestchen').count(), auf.streifen.kaestchen, `${auf.id}: Kästchen im Streifen`);
  if (bilder && FOTOS[auf.id]) await seite.locator('section.aufgabe').screenshot({ path: `${bilder}/${FOTOS[auf.id]}-1200.png` });
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'bruch', 'streifenfaerben'].includes(auf.format) ? auf.typischeFehler?.[0] : null;
  if (f) {
    await zeige(auf.id);
    assert.equal(await antworte(auf, f.wert ?? f.werte), false, `${auf.id}: Der typische Fehler ${f.wert ?? f.werte} gilt als richtig`);
    falschGeprueft++;
    if (auf.format === 'streifenfaerben') gefaerbt++;
  }
}
assert.equal(heft, aufgaben.filter((a) => a.heftaufgabe).length);
assert.ok(baender >= 60 && bandfelder >= 30 && pfeilfelder >= 20 && diagramme >= 30, `Prozentbänder ${baender}, Felder am Band ${bandfelder}, Felder in Rechenpfeilen ${pfeilfelder}, Diagramme ${diagramme}`);
assert.deepEqual(fehler, []);
await browser.close();
console.log(`Klasse 7 Kapitel 7 im Browser bei 1200 Pixel: ${aufgaben.length} Aufgaben gelöst, ${mitBild} mit Bild, ${baender} Prozentbänder mit ${bandfelder} Feldern, ${pfeilfelder} Felder in Rechenpfeilen, ${diagramme} Diagramme, ${gefaerbt} Streifen gefärbt, ${heft} Heftaufgaben mit Heftband und ${falschGeprueft} typische Fehler geprüft.`);
