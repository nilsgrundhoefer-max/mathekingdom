// Gemeinsamer Aufbau für Browsertests mit Lehrkraft und Schülern (seit 0.120, ADR 0102). Den Einzelbetrieb des
// Lehrer-Dashboards gibt es nicht mehr; deshalb richtet hier das Administrator-Dashboard die Schule ein: Lehrkraft NG,
// Schüler-Startdatei, eine Klasse für NG. Drei Ordner im privaten Browser-Dateisystem spielen die Laufwerke: S (Schüler-
// tauschlaufwerk), L (Lehrertauschlaufwerk), P (persönliches Lehrerlaufwerk). Welcher Ordner im Auswahlfenster „gewählt“
// wird, steht in localStorage (`waehle`).
//
// Ergebnis: Die Lehrkraft hat die Klasse offen, ohne Namen und ohne Aktuelles Kapitel, unter Verwalten › Schüler und Codes (#namen).
// `klassenordner` ist der Klassenordner auf S (Speicherstände, Klassendatei), `klassendaten` der auf L (klasse.json, backup).
// Schüler öffnen `${basis}test-schule/Mathekingdom.html` (die Startdatei des Administrators) und wählen den Ordner S.
import { readFileSync } from 'node:fs';

export function schuljahr(d = new Date()) {
  const j = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1;
  return `${j}-${String((j + 1) % 100).padStart(2, '0')}`;
}

export async function richteSchuleEin(browser, { basis, wurzel, klasse = '5a', viewport = { width: 1400, height: 900 }, fehler = [], kontextOptionen = {} }) {
  const kontext = await browser.newContext({ viewport, ...kontextOptionen });
  // Karten in Lehrer- und Administrator-Dashboard sind anfangs zugeklappt (seit 0.32); hier ist alles offen.
  await kontext.addInitScript(() => { try { for (const n of ['lehrer', 'admin']) if (!localStorage.getItem(`mk-aufgeklappt-${n}`)) localStorage.setItem(`mk-aufgeklappt-${n}`, '{"*":true}'); } catch { /* about:blank */ } });
  // Die Startdateien laden Dashboard und Aufgaben „von GitHub“: hier aus dist/ und aufgabenpool/.
  await kontext.route(/github\.io/, (r) => {
    const datei = r.request().url().match(/dist\/(admin|lehrer|schueler)\.js$/)?.[1];
    if (datei) return r.fulfill({ body: readFileSync(new URL(`dist/${datei}.js`, wurzel), 'utf8'), contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } });
    const pool = r.request().url().match(/aufgabenpool\/(klasse-\d+\.json)$/)?.[1];
    if (pool) return r.fulfill({ body: readFileSync(new URL(`aufgabenpool/${pool}`, wurzel), 'utf8'), contentType: 'application/json', headers: { 'access-control-allow-origin': '*' } });
    return r.abort();
  });
  await kontext.addInitScript(() => {
    window.showDirectoryPicker = async () => {
      let o = await navigator.storage.getDirectory();
      for (const t of (localStorage.getItem('mk-test-wahl') ?? 'X').split('/')) o = await o.getDirectoryHandle(t, { create: true });
      return o;
    };
  });
  const waehle = (seite, pfad) => seite.evaluate((p) => localStorage.setItem('mk-test-wahl', p), pfad);
  const dateien = {};
  await kontext.route(/\/test-schule\//, (r) => r.fulfill({ body: dateien[r.request().url().split('/test-schule/')[1]], contentType: 'text/html' }));
  const jahr = schuljahr();
  const klassenordner = `S/Mathekingdom/${jahr}/${klasse}`, klassendaten = `L/Mathekingdom/${jahr}/${klasse}`;
  const lies = (seite, pfad) => seite.evaluate(async (pfad) => {
    let o = await navigator.storage.getDirectory();
    const teile = pfad.split('/');
    for (const t of teile.slice(0, -1)) o = await o.getDirectoryHandle(t);
    // Wird die Datei gerade geschrieben, scheitert das Lesen kurz: dann noch einmal versuchen.
    for (let i = 0; ; i++) {
      try { return await (await (await o.getFileHandle(teile.at(-1))).getFile()).text(); }
      catch (e) { if (i >= 20) throw e; await new Promise((r) => setTimeout(r, 50)); }
    }
  }, pfad);
  const schreibe = (seite, pfad, text) => seite.evaluate(async ([pfad, text]) => {
    let o = await navigator.storage.getDirectory();
    const teile = pfad.split('/');
    for (const t of teile.slice(0, -1)) o = await o.getDirectoryHandle(t, { create: true });
    const strom = await (await o.getFileHandle(teile.at(-1), { create: true })).createWritable();
    await strom.write(text); await strom.close();
  }, [pfad, text]);

  const admin = await kontext.newPage();
  admin.on('pageerror', (e) => fehler.push(`Admin: ${e.message}`));
  admin.on('dialog', (d) => d.accept());
  await admin.goto(`${basis}dist/Mathekingdom-Admin.html`);
  await admin.waitForSelector('#wahl-persoenlich');
  for (const [art, pfad] of [['persoenlich', 'P'], ['schueler', 'S'], ['lehrer', 'L']]) { await waehle(admin, pfad); await admin.click(`#wahl-${art}`); await admin.waitForSelector(`#wahl-${art}.schlicht`); }
  await admin.click('#weiter');
  await admin.waitForSelector('#neues-kuerzel');
  await admin.fill('#neues-kuerzel', 'NG'); await admin.click('#lehrkraft-anlegen'); await admin.waitForSelector('[data-admin="NG"]');
  await admin.click('[data-tab="schule"]'); await admin.click('[data-seite="startdateien"]');
  await admin.click('#schueler-startdatei-ablegen');
  await admin.waitForFunction(() => document.getElementById('hinweis')?.textContent.includes('kopieren'));
  await admin.click('[data-tab="klassen"]'); await admin.click('[data-seite="klassen"]');
  await admin.fill('#neue-klasse', klasse);
  await admin.click('#klasse-anlegen');
  await admin.waitForSelector(`[data-lehrkraft="${klasse}|NG"]`);
  await admin.check(`[data-lehrkraft="${klasse}|NG"]`);
  await admin.waitForFunction((k) => document.querySelector(`[data-lehrkraft="${k}|NG"]`)?.checked, klasse);
  dateien['Mathekingdom.html'] = await lies(admin, 'S/Mathekingdom/Mathekingdom.html');
  dateien['Lehrer-NG.html'] = await lies(admin, 'L/Mathekingdom/NG/Mathekingdom-Lehrer.html');
  const adminSchluessel = JSON.parse(JSON.parse(await lies(admin, 'S/Mathekingdom/schulverzeichnis.json')).inhalt).admin;
  await admin.close();

  const lehrer = await kontext.newPage();
  lehrer.on('pageerror', (e) => fehler.push(`Lehrer: ${e.message}`));
  lehrer.on('dialog', (d) => d.accept());
  await lehrer.goto(`${basis}test-schule/Lehrer-NG.html`);
  await lehrer.waitForSelector('#wahl-schueler');
  await waehle(lehrer, 'S/Mathekingdom'); await lehrer.click('#wahl-schueler'); await lehrer.waitForSelector('#wahl-schueler.schlicht');
  await waehle(lehrer, 'L'); await lehrer.click('#wahl-lehrer'); await lehrer.waitForSelector('#wahl-lehrer.schlicht');
  await lehrer.click('#weiter');
  // Ohne Namensliste öffnet die Klasse gleich unter Verwalten › Schüler und Codes (ADR 0095).
  await lehrer.waitForSelector('#namen', { timeout: 15000 });
  // Danach wählen Schüler das Schülertauschlaufwerk.
  await waehle(lehrer, 'S');
  return {
    kontext, lehrer, waehle, jahr, klassenordner, klassendaten, adminSchluessel,
    startdatei: `${basis}test-schule/Mathekingdom.html`,
    lies: (pfad, seite = lehrer) => lies(seite, pfad),
    schreibe: (pfad, text, seite = lehrer) => schreibe(seite, pfad, text),
  };
}
