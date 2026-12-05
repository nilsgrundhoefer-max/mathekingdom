// Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087) im echten Browser: Jede der 264 Aufgaben wird im gebauten Schüler-Dashboard
// (Probeansicht des Aufgabentesters) bei 1366 Pixel Breite gezeigt und über die Oberfläche gelöst.
// Dazu: Nichts ragt über den Bildschirm, jedes Bild ist da, eine Heftaufgabe trägt das Heftband, jede Aufgabe trägt genau ein Band
// „Taschenrechner erlaubt“ oder „Ohne Taschenrechner“, ein Bruch als Exponent steht hochgestellt mit Bruchstrich, zwei Lücken für einen
// Bruch als Exponent stehen übereinander, die Term-Eingabe hat die Taste xʸ und macht aus „^“ Hochschrift, und der erste typische
// Fehler gilt als falsch.
// Aufruf: node tools/baue.mjs && node tests/browser-klasse-10-potenzen.mjs   (braucht Playwright; AB=Kennung beginnt bei dieser Aufgabe)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const wurzel = new URL('../', import.meta.url);
const pool = JSON.parse(readFileSync(new URL('aufgabenpool/klasse-10.json', wurzel), 'utf8'));
const alle = pool.aufgaben.filter((a) => a.id.startsWith('10.2.'));
const aufgaben = process.env.AB ? alle.slice(alle.findIndex((a) => a.id === process.env.AB)) : alle;
const breite = Number(process.env.BREITE ?? 1366);
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const TIEF = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const tief = (t) => [...t].map((c) => TIEF[c] ?? c).join('');
// So tippt ein Kind den Term auf der Tastatur: „x⁻³“ als „x^-3“, „x²⁄³“ als „x^(2/3)“.
const getippt = (t) => t.replace(new RegExp(`(⁻?[${HOCH}]+)⁄([${HOCH}]+)`, 'g'), (_, z, n) => `^(${tief(z)}/${tief(n)})`).replace(new RegExp(`⁻?[${HOCH}]+`, 'g'), (e) => `^${tief(e)}`);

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
const zahlText = (x) => (typeof x === 'number' ? String(x).replace('-', '−').replace('.', ',') : String(x).replace(/⁄/g, '/'));
const kreuze = (name, richtige) => seite.evaluate(([n, r]) => { for (const i of document.querySelectorAll(`form.antwort input[name="${n}"]`)) if (i.checked !== r.includes(i.value)) i.click(); }, [name, richtige]);
async function antworte(auf, falsch = null) {
  if (auf.format === 'zahl' || auf.format === 'dezimal') await seite.fill('input[name=zahl]', zahlText(falsch ?? auf.loesung));
  else if (auf.format === 'auswahl') await kreuze('option', auf.optionen.filter((o) => o.richtig).map((o) => o.text));
  else if (auf.format === 'luecken') { for (const [n, l] of Object.entries(auf.luecken)) await seite.fill(`input[name="luecke-${n}"]`, zahlText(l.loesung)); }
  else if (auf.format === 'zuordnen') { for (const p of auf.paare) await seite.selectOption(`select[name="paar-${p.links}"]`, p.rechts); }
  else if (auf.format === 'term') {
    // Tippen wie auf der Tastatur: Aus „^“ wird beim Tippen Hochschrift.
    await seite.fill('input[name=term]', '');
    await seite.locator('input[name=term]').pressSequentially(getippt(falsch ?? auf.loesung));
    assert.doesNotMatch(await seite.inputValue('input[name=term]'), /\^\d/, `${auf.id}: „^“ bleibt im Feld stehen`);
  } else throw new Error(`${auf.id}: Format ${auf.format} kennt dieser Test nicht`);
  await seite.click('#pruefen');
  await seite.waitForFunction(() => window.ergebnisse.length > 0 || /Das stimmt noch nicht|Fast richtig/.test(document.querySelector('section.aufgabe')?.innerText ?? ''));
  return seite.evaluate(() => (window.ergebnisse.length ? window.ergebnisse.at(-1).richtig : false));
}

let bilder = 0, rechner = 0, heft = 0, falschGeprueft = 0, hochbrueche = 0, bruchluecken = 0, terme = 0;
for (const auf of aufgaben) {
  if (process.env.LAUT) console.log(auf.id);
  await zeige(auf.id);
  assert.ok(await seite.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${auf.id}: Seite ist breiter als der Bildschirm`);
  if (auf.bild) { assert.ok(await seite.locator('section.aufgabe [role="img"], section.aufgabe table, section.aufgabe svg').count() >= 1, `${auf.id}: Bild fehlt`); bilder++; }
  assert.equal(await seite.locator('section.aufgabe .rechnerband').count(), 1, `${auf.id}: Band Taschenrechner`);
  assert.equal(await seite.locator('section.aufgabe .rechnerband.ohne').count(), auf.taschenrechner ? 0 : 1, `${auf.id}: Band „Ohne Taschenrechner“`);
  // ADR 0093: In Klasse 10 heißen die Bänder wie in der Prüfung „Mit Hilfsmitteln“ und „Ohne Hilfsmittel“.
  assert.match(await seite.locator('section.aufgabe .rechnerband').innerText(), auf.taschenrechner ? /^Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt/ : /^Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung/, `${auf.id}: Text des Bands`);
  if (auf.taschenrechner) rechner++;
  if (auf.heftaufgabe) { assert.ok(await seite.locator('section.aufgabe .heftband').count() >= 1, `${auf.id}: Heftband fehlt`); heft++; }
  // Ein Bruch als Exponent im Auftrag steht hochgestellt mit Bruchstrich, nicht als „¹⁄²“ in einer Zeile.
  if (new RegExp(`[0-9a-z)][⁻]?[${HOCH}]+⁄[${HOCH}]+`).test(auf.text)) {
    assert.ok(await seite.locator('section.aufgabe sup.hochbruch').count() >= 1, `${auf.id}: Bruch als Exponent nicht hochgestellt`); hochbrueche++;
  }
  if (/\{\{hoch\w*\}\}⁄\{\{hoch\w*\}\}/.test(auf.text)) {
    assert.equal(await seite.locator('section.aufgabe sup.hochbruchluecke input').count(), 2, `${auf.id}: Lücken für den Bruch als Exponent`); bruchluecken++;
  }
  // Keine Lücke bleibt als „{{…}}“ stehen, kein Bruchterm als „{…}“.
  assert.doesNotMatch(await seite.locator('section.aufgabe').innerText(), /\{\{|\}\}|\{[^}]*⁄/, `${auf.id}: Platzhalter im Text`);
  if (auf.format === 'term') {
    terme++;
    assert.equal(await seite.locator('section.aufgabe .hochtaste').count(), 1, `${auf.id}: Taste xʸ fehlt`);
    assert.ok(await seite.locator('section.aufgabe .termhinweis').count() >= 1, `${auf.id}: Hinweis zur Eingabe fehlt`);
  }
  assert.equal(await antworte(auf), true, `${auf.id}: Die richtige Lösung gilt nicht als richtig`);
  const f = ['zahl', 'dezimal', 'term'].includes(auf.format) ? auf.typischeFehler?.[0]?.wert : null;
  if (f != null) { await zeige(auf.id); assert.equal(await antworte(auf, f), false, `${auf.id}: Der typische Fehler ${JSON.stringify(f)} gilt als richtig`); falschGeprueft++; }
}
assert.deepEqual(fehler, []);

// Die Taste xʸ setzt „^“, die nächste Ziffer wird hochgestellt. Ein Term mit richtigem Wert, der nicht fertig ist, wird nachgebessert.
if (!process.env.AB) {
  const auf = alle.find((a) => a.format === 'term' && a.lernziel === '10.2.2-B1');
  await zeige(auf.id);
  await seite.fill('input[name=term]', '');
  await seite.locator('input[name=term]').pressSequentially('x');
  await seite.click('section.aufgabe .hochtaste');
  await seite.locator('input[name=term]').pressSequentially('-3');
  assert.equal(await seite.inputValue('input[name=term]'), 'x⁻³');
  // Die Region hat sechs Stationen.
  const k = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const fehlerK = [];
  k.on('pageerror', (e) => fehlerK.push(e.message));
  await k.goto(new URL('dist/Mathekingdom-ohne-Netz.html', wurzel).href);
  await k.fill('#code', '10a-eins');
  await k.click('#demo');
  await k.waitForSelector('.regionen');
  await k.click('[data-kapitel="10.2"]');
  await k.waitForSelector('svg.regionskarte');
  if (await k.locator('#einstieg-ueberspringen').count()) await k.click('#einstieg-ueberspringen');
  assert.equal(await k.locator('svg.regionskarte .meilenstein').count(), 6);
  assert.deepEqual(fehlerK, []);
}
await browser.close();
console.log(`Klasse 10 Kapitel 2 im Browser: ${aufgaben.length} Aufgaben gelöst, ${bilder} mit Bild, ${rechner} mit Taschenrechner-Band, ${heft} Heftaufgaben, ${terme} Term-Eingaben, ${hochbrueche} mit Bruch als Exponent, ${bruchluecken} mit Bruch-Lücken, ${falschGeprueft} typische Fehler geprüft.`);
