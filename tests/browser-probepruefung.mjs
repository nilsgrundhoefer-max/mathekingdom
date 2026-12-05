// Probeprüfung Klasse 10 (ADR 0099) im echten Browser: Das gebaute Schüler-Dashboard läuft als Schülervorschau mit einer
// freigegebenen Probeprüfung. Für jede der beiden Prüfungen: Teil A1 beginnen, alle Aufgaben mit der Musterlösung über die Oberfläche
// ausfüllen, abgeben, Teil A2 und B beginnen, ausfüllen, zwei Wahlaufgaben ankreuzen, abgeben. Erwartet werden 50 Punkte.
// Geprüft wird außerdem: Nichts ragt über den Bildschirm, jedes Bild ist da, keine Beschriftung ragt aus einem Bild, in Teil A1 steht
// das Band „Ohne Hilfsmittel“, in Teil A2 und B „Mit Hilfsmitteln“, vor der Abgabe gibt es keine Lösung und keine Punkte.
// Aufruf: node tools/baue.mjs && node tests/browser-probepruefung.mjs   (braucht Playwright; BREITE=690 für ein schmales Fenster, BILDER=Ordner für Bildschirmfotos)
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const breite = Number(process.env.BREITE ?? 1366);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const browser = await chromium.launch();
const minus = (x) => String(x).replace(/^-/, '−');

async function fuelle(seite, teil) {
  const f = `form.probe-teil[data-teil="${teil.id}"]`;
  switch (teil.format) {
    case 'luecken': case 'tabelle': for (const [n, l] of Object.entries(teil.luecken)) await seite.fill(`${f} input[name="luecke-${n}"]`, minus(l.loesung)); break;
    case 'bruch': { const [z, n] = teil.loesung.split('⁄'); await seite.fill(`${f} input[name=bruch-z]`, z); await seite.fill(`${f} input[name=bruch-n]`, n); break; }
    case 'auswahl': for (const o of teil.optionen.filter((x) => x.richtig)) await seite.locator(`${f} input[name=option]`).and(seite.locator(`[value="${o.text.replace(/"/g, '\\"')}"]`)).check(); break;
    case 'term': await seite.fill(`${f} input[name=term]`, teil.loesung); break;
    case 'zahl': await seite.fill(`${f} input[name=zahl]`, minus(teil.loesung)); break;
    case 'loesungen': {
      if (teil.loesungen.length === 1) await seite.click(`${f} .lsgknoepfe button:nth-child(1)`);
      for (const [i, w] of teil.loesungen.entries()) {
        if (teil.was === 'schnittpunkt') { const [x, y] = w.split('|'); await seite.fill(`${f} input[name="lsg-${i}-0"]`, x); await seite.fill(`${f} input[name="lsg-${i}-1"]`, y); }
        else await seite.fill(`${f} input[name="lsg-${i}"]`, w);
      }
      break;
    }
    default: throw new Error(`${teil.id}: Format ${teil.format}`);
  }
}
const allesDrin = (seite) => seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1 && [...document.querySelectorAll('.probe-aufgabe svg')].every((svg) => {
  const b = svg.getBoundingClientRect();
  return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.width === 0 || (r.left >= b.left - 1 && r.right <= b.right + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1); });
}));

for (const p of pool.probepruefungen) {
  const seite = await browser.newPage({ viewport: { width: breite, height: 900 } });
  const fehler = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  await seite.addInitScript((id) => { window.MK_VORSCHAU = { klasse: '10a', code: '10A-TEST', ziel: 'M', inhalt: { tore: [], probepruefung: { id: 'test', pruefung: id, minuten: { a1: 45, pause: 0, a2b: 165 } } } }; }, p.id);
  await seite.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await seite.click('#probe-start');
  await seite.click('#probe-a1-start');
  // Teil A1
  const [A1, A2, B] = p.teile;
  await seite.waitForSelector('.probe-aufgabe');
  assert.equal(await seite.locator('.probe-aufgabe').count(), A1.aufgaben.length, `${p.id}: Aufgaben in A1`);
  assert.equal(await seite.locator('.rechnerband.hilfsmittel.ohne').count(), 1, `${p.id}: Band ohne Hilfsmittel`);
  assert.equal(await seite.locator('.probe-loesung, .probe-weg').count(), 0, `${p.id}: keine Lösung vor der Abgabe`);
  assert.equal(await seite.locator('.probe-aufgabe .bildrahmen').count(), A1.aufgaben.filter((a) => a.bild).length + A1.aufgaben.filter((a) => a.daten).length, `${p.id}: Bilder in A1`);
  assert.ok(await allesDrin(seite), `${p.id}: In Teil A1 ragt etwas über den Rand`);
  if (bilder) await seite.screenshot({ path: `${bilder}/${p.id}-A1.png`, fullPage: true });
  for (const a of A1.aufgaben) for (const t of a.teile) await fuelle(seite, t);
  await seite.click('#probe-abgabe');
  await seite.click('#probe-abgabe-ja');
  await seite.click('#probe-a2-start');
  // Teil A2 und B
  await seite.waitForSelector('.probe-wahl');
  assert.equal(await seite.locator('.probe-aufgabe').count(), A2.aufgaben.length + B.aufgaben.length, `${p.id}: Aufgaben in A2 und B`);
  assert.equal(await seite.locator('.rechnerband.hilfsmittel:not(.ohne)').count(), 2, `${p.id}: Band mit Hilfsmitteln`);
  assert.ok(await allesDrin(seite), `${p.id}: In Teil A2 und B ragt etwas über den Rand`);
  if (bilder) await seite.screenshot({ path: `${bilder}/${p.id}-A2B.png`, fullPage: true });
  for (const a of [...A2.aufgaben, ...B.aufgaben.filter((x) => x.gruppe !== 'B2')]) for (const t of a.teile) await fuelle(seite, t);
  // Drei Haken gehen nicht: Der dritte bleibt leer.
  for (const g of ['B1', 'B3', 'B2']) await seite.click(`input[name=probe-wahl][value=${g}]`);
  assert.deepEqual(await seite.evaluate(() => [...document.querySelectorAll('input[name=probe-wahl]:checked')].map((x) => x.value)), ['B1', 'B3'], `${p.id}: höchstens zwei Wahlaufgaben`);
  await seite.click('#probe-abgabe');
  await seite.click('#probe-abgabe-ja');
  // Auswertung
  await seite.waitForSelector('#probe-summe');
  const summe = await seite.textContent('.probe-gesamt');
  assert.match(summe, /^50 von 50 Punkten/, `${p.id}: ${summe}`);
  assert.ok((await seite.locator('.probe-loesung').count()) > 0, `${p.id}: Lösungen nach der Abgabe`);
  const nichtVoll = await seite.evaluate(() => [...document.querySelectorAll(".probe-loesung:not(.voll)")].map((x) => x.closest("form").dataset.teil));
  assert.deepEqual(nichtVoll, [], `${p.id}: Alle Teile voll`);
  if (bilder) await seite.screenshot({ path: `${bilder}/${p.id}-Ergebnis.png`, fullPage: true });
  assert.deepEqual(fehler, [], `${p.id}: Programmfehler`);
  await seite.close();
  console.log(`${p.id}: A1, A2 und B ausgefüllt und abgegeben, 50 von 50 Punkten.`);
}
await browser.close();
