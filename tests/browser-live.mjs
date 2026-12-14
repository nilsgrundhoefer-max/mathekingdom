// Version 0.81 (ADR 0067): Bereich „Jetzt“ unter Last im echten Browser, bei 1366 × 768, 1920 × 1080 und 1280 × 800 (Beamer).
// Acht Hilferufe in der Beispielklasse: einzeilige Akut-Karten neben dem Klassenraum, Rufe zur selben Aufgabe gebündelt,
// lange Rufe rot, ein offenes Nachrichtenfeld übersteht das Auffrischen. Dazu Kapitelrückfrage, „Erste Stunde“, Notiz im
// Schülerfenster, Elternbericht, Diagnosebericht ohne Notiz, Klassenbericht quer und das Bild im Tafelbild.
// Aufruf: node tools/baue.mjs && node tests/browser-live.mjs   (braucht Playwright; BILDER=<Ordner> für Fotos)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const wurzel = new URL('../', import.meta.url);
const bilder = process.env.BILDER;
if (bilder) mkdirSync(bilder, { recursive: true });
const browser = await chromium.launch();

// Die Beispielklasse liegt nur im Arbeitsspeicher. Beim ersten Schreiben bekommen sieben Kinder einen Hilferuf dazu:
// zwei warten länger als 10 Minuten, drei rufen zur selben Aufgabe (einer Aufgabe mit Bild).
const mitHilferufen = () => {
  window.print = () => { window.gedruckt = (window.gedruckt ?? 0) + 1; };
  const alt = Map.prototype.set, fertig = new Set();
  Map.prototype.set = function setze(k, v) {
    if (typeof k === 'string' && /^5A-.*\.json$/.test(k) && typeof v === 'string' && !fertig.has(k)) {
      fertig.add(k);
      const st = JSON.parse(v), n = fertig.size;
      if (n <= 7 && st.versuche?.length) {
        const gemeinsam = window.MK_POOLS[5].aufgaben.find((a) => a.bild).id;
        st.hilferuf = { seit: new Date(Date.now() - [14, 12, 8, 6, 4, 3, 1][n - 1] * 60000).toISOString(), aufgabe: n >= 3 && n <= 5 ? gemeinsam : st.versuche.at(-1).aufgabe, anlass: n === 2 ? 'falsch' : 'verstehe' };
        st.geaendert = new Date().toISOString();
        v = JSON.stringify(st);
      }
    }
    return alt.call(this, k, v);
  };
};

for (const [breite, hoehe] of [[1366, 768], [1920, 1080], [1280, 800]]) {
  const seite = await browser.newPage({ viewport: { width: breite, height: hoehe } });
  const fehler = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  await seite.addInitScript(mitHilferufen);
  await seite.goto(new URL('dist/Mathekingdom-Lehrer-ohne-Netz.html', wurzel).href);
  await seite.click('#beispiel');
  await seite.click('#kapitel-weiter'); // seit 0.111 erst die Kapitelwahl
  await seite.waitForSelector('.schlange.einzeilig li');
  const foto = (name) => (bilder ? seite.screenshot({ path: `${bilder}/${name}-${breite}.png` }) : null);
  await foto('jetzt');

  // Layout: zwei Spalten, nichts ragt über, keine waagerechte Rollleiste, die ersten Rufe ohne Rollen sichtbar.
  const lage = await seite.evaluate(() => {
    const r = (q) => document.querySelector(q).getBoundingClientRect();
    const zeilen = [...document.querySelectorAll('.akut-zone li[data-akut]')].map((li) => {
      const a = li.getBoundingClientRect(), knoepfe = [...li.querySelectorAll('.akut-zeile button')].map((b) => b.getBoundingClientRect());
      return { hoehe: a.height, ragt: knoepfe.some((b) => b.right > a.right + 1 || b.left < a.left - 1), name: li.querySelector('.akut-zeile .link').scrollWidth <= li.querySelector('.akut-zeile .link').clientWidth + 1 };
    });
    return { links: r('.stunde-akut'), rechts: r('.stunde-raum'), akut: r('.akut-zone'), breit: document.documentElement.scrollWidth, zeilen,
      gruppe: document.querySelector('.ruf-gruppe')?.innerText, inGruppe: document.querySelectorAll('li.in-gruppe').length, lang: document.querySelectorAll('li.lang').length,
      ersteLang: document.querySelector('.akut-zone li[data-akut]').classList.contains('lang') };
  });
  assert.equal(lage.breit, breite, `keine waagerechte Rollleiste bei ${breite}`);
  assert.ok(lage.akut.right <= lage.rechts.left, `Akut-Zone und Klassenraum nebeneinander bei ${breite}`);
  assert.ok(Math.abs(lage.links.top - lage.rechts.top) < 2);
  assert.equal(lage.zeilen.length, 8);
  assert.ok(lage.zeilen.every((x) => x.hoehe <= 52), `einzeilige Karten bei ${breite}: ${lage.zeilen.map((x) => Math.round(x.hoehe))}`);
  assert.ok(lage.zeilen.every((x) => !x.ragt), `kein Knopf ragt über die Karte bei ${breite}`);
  assert.ok(lage.zeilen.every((x) => x.name), `Namen ungekürzt bei ${breite}`);
  assert.match(lage.gruppe, /^3 Hilferufe zur selben Aufgabe:/);
  assert.equal(lage.inGruppe, 3);
  assert.equal(lage.lang, 2);
  assert.ok(lage.ersteLang, 'der längste Ruf steht oben');
  assert.match(await seite.innerText('.akut-zone li.lang .marke'), /^14 min$/);

  if (breite === 1366) {
    // Aufklappen, Nachricht tippen, Auffrischen abwarten: Text und Schreibmarke bleiben, die Zeit läuft weiter.
    await seite.locator('[data-akut-mehr]').first().click();
    assert.equal(await seite.locator('[data-akut-mehr]').first().getAttribute('aria-expanded'), 'true');
    const feld = seite.locator('.akut-zone details.nachricht').first();
    await feld.locator('summary').click();
    await feld.locator('input[data-nachricht]').fill('Ich komme gle');
    const vorher = await seite.innerText('#aktualisiert');
    await seite.waitForFunction((v) => document.querySelector('#aktualisiert').innerText !== v, vorher, { timeout: 20000 });
    assert.deepEqual(await seite.evaluate(() => ({ text: document.activeElement?.value, offen: document.querySelector('.akut-zone details.nachricht').open })), { text: 'Ich komme gle', offen: true });
    await foto('akut-offen');
    await seite.locator('[data-akut-mehr]').first().click();

    // Kapitelwahl (seit 0.111 eigener Schritt): Ein Kapitel mit geschlossenem Tor zeigt den Hinweis. „Nur ansehen“ öffnet kein Tor, „Weiter“ schon.
    const kapitel = () => seite.innerText('#kapitelknopf .kaptitel');
    const waehle = async (id) => { await seite.click('#kapitelknopf'); await seite.click(`[data-kapitel-karte="${id}"]`); };
    await waehle('5.6');
    assert.match(await seite.innerText('#kapitel-frage'), /Das Tor zu „.+“ ist für die Klasse noch zu/);
    assert.match(await seite.innerText('#kapitel-weiter'), /^Tor öffnen und weiter mit Kapitel 6$/);
    await foto('kapitelfrage');
    await seite.click('[data-kapitel-karte="5.4"]');
    assert.equal(await seite.locator('#kapitel-frage').count(), 0);
    await seite.click('#kapitel-weiter');
    assert.match(await kapitel(), /^Kap\. 4/);
    await waehle('5.6');
    await seite.click('#kapitel-nur-anzeigen');
    assert.equal(await seite.innerText('#nur-anzeigen'), 'Nur Ansicht: Tor ist zu');
    assert.match(await kapitel(), /^Kap\. 6/);
    await seite.click('[data-tab=verwalten]');
    await seite.click('[data-abschnitt=kapitel]');
    assert.equal(await seite.isChecked('[data-tor-klasse="5.6"]'), false, 'kein Tor dazugekommen');
    await waehle('5.6');
    await seite.click('#kapitel-weiter');
    await seite.waitForSelector('#nur-anzeigen', { state: 'detached' });
    await seite.click('[data-tab=verwalten]');
    assert.equal(await seite.isChecked('[data-tor-klasse="5.6"]'), true);
    await waehle('5.4'); // offenes Tor: kein Hinweis
    assert.equal(await seite.locator('#kapitel-frage').count(), 0);
    await seite.click('#kapitel-weiter');

    // Erste Stunde mit dieser Klasse: hinter dem Fragezeichen in der Kopfzeile.
    await seite.click('#erste-stunde');
    assert.match(await seite.innerText('#erste-stunde-seite'), /Erste Stunde mit der Klasse 5a[\s\S]*Vor der Stunde[\s\S]*Während der Stunde[\s\S]*Nach der Stunde/);
    await foto('erste-stunde');
    await seite.click('#erste-stunde-seite [data-erste-tab=stunde]');
    assert.equal(await seite.locator('#erste-stunde-seite').count(), 0);
    assert.equal(await seite.locator('[data-tab=stunde].aktiv').count(), 1);

    // Notiz: auf der Schülerseite schreiben, im Schülerfenster unter „Jetzt“ lesen.
    const code = await seite.locator('.akut-zone li[data-akut]').first().getAttribute('data-akut');
    await seite.click('[data-tab=auswerten]');
    await seite.locator(`[data-schueler-zeile="${code}"]`).first().click();
    await seite.locator('textarea[placeholder^=Notiz]').fill('Braucht die Lupe und sitzt vorn.');
    await seite.locator('textarea[placeholder^=Notiz]').dispatchEvent('change');
    await seite.click('[data-tab=stunde]');
    await seite.locator(`.akut-zone li[data-akut="${code}"] .akut-zeile .link`).click();
    assert.match(await seite.innerText('#fenster-notiz'), /Notiz: Braucht die Lupe und sitzt vorn\./);
    await foto('fenster-notiz');

    // Berichte: Diagnosebericht ohne Notiz, mit Haken mit Notiz. Elternbericht ohne Notiz und ohne Anforderungsbereiche.
    const druck = () => seite.evaluate(() => document.querySelector('#mk-druck').innerText);
    await seite.click('[data-diagnosebericht=fenster]');
    assert.doesNotMatch(await druck(), /Lupe/);
    await seite.check('[data-notiz-drucken=fenster]');
    await seite.click('[data-diagnosebericht=fenster]');
    assert.match(await druck(), /Notiz: Braucht die Lupe/);
    await seite.click('[data-elternbericht=fenster]');
    const eltern = await druck();
    assert.match(eltern, /Rückmeldung zum Lernen in Mathematik[\s\S]*hat an \d+ Tagen? geübt und dabei \d+ Aufgaben bearbeitet[\s\S]*schon sicher[\s\S]*So können Sie unterstützen/);
    assert.doesNotMatch(eltern, /Lupe|AFB|Anforderungsbereich|Zielniveau|Fehlvorstellung|%/);
    assert.equal(await seite.evaluate(() => window.gedruckt), 3);
    await seite.emulateMedia({ media: 'print' });
    if (bilder) await seite.pdf({ path: `${bilder}/elternbericht.pdf`, format: 'A4', margin: { top: '15mm', bottom: '15mm', left: '18mm', right: '18mm' } });
    const hoch = await seite.evaluate(() => document.querySelector('#mk-druck .elternbericht').getBoundingClientRect().height);
    assert.ok(hoch < 960, `Elternbericht passt auf eine Seite (${Math.round(hoch)} px)`);
    await seite.emulateMedia({ media: 'screen' });
    await seite.click('#overlay-zu');

    // Klassenbericht: je Kapitel mit Bearbeitungen eine Tabelle, keine ist breiter als A4 quer (277 mm bei 10 mm Rand).
    await seite.click('[data-tab=auswerten]'); // seit 0.111 Knopfleiste „Ausdrucken“ unter Auswerten › Klasse
    await seite.click('#pdf');
    await seite.emulateMedia({ media: 'print' });
    await seite.setViewportSize({ width: 1047, height: 740 }); // 277 mm bei 96 dpi
    const kb = await seite.evaluate(() => ({ kapitel: document.querySelectorAll('#mk-druck .quer [data-bericht-kapitel]').length, breit: Math.max(...[...document.querySelectorAll('#mk-druck table')].map((t) => t.getBoundingClientRect().right)) }));
    assert.ok(kb.kapitel >= 1);
    assert.ok(kb.breit <= 1048, `Klassenbericht passt in die Breite (${Math.round(kb.breit)} px)`);
    if (bilder) await seite.pdf({ path: `${bilder}/klassenbericht.pdf`, preferCSSPageSize: true });
    await seite.emulateMedia({ media: 'screen' });
    await seite.setViewportSize({ width: breite, height: hoehe });

    // Tafelbild: Eine Aufgabe mit Bild zeigt ihr Bild auch an der Tafel.
    // Seit 0.126 (ADR 0107) öffnet sich das Tafelbild aus Auswerten › Klasse, nicht mehr aus der Stunde.
    await seite.locator('#naechste-stunde [data-tafelbild], #ansehen-klasse [data-tafelbild]').first().click();
    await seite.waitForSelector('.tafelbild');
    // Seit dem Lehrer-Audit 0.116 (B04) steht die Aufgabe im Rahmen, so wie das Schüler-Dashboard sie zeigt, ohne Prüfen-Knopf.
    const rahmen = seite.frameLocator('#tafel-rahmen');
    await rahmen.locator('form.antwort').waitFor();
    assert.equal(await rahmen.locator('#pruefen').isVisible(), false);
    await foto('tafelbild');
    await seite.click('#tafel-zu');
  }
  assert.deepEqual(fehler, [], `Seitenfehler bei ${breite}`);
  await seite.close();
}
await browser.close();
console.log('Browsertest Live-Ansicht bestanden.');
