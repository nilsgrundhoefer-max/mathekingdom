// Lehrer-Dashboard: Oberfläche. Die Auswertung steht in auswertung.js.
import stil from './stil.css';
import schuelerStil from '../schueler/stil.css';
import { h, s as svg } from '../schueler/dom.js';
import * as L from '../schueler/logik.js';
import * as S from '../schueler/speicher.js';
import * as A from './auswertung.js';
import * as K from '../gemeinsam/krypto.js';
import { xlsx } from './xlsx.js';
import { beispielklasse } from './beispiel.js';
import { NIVEAU_FARBE } from '../schueler/bilder.js';
import { versionsHinweis, versionstext, VERSION_STIL } from '../gemeinsam/version.js';
import * as P from '../gemeinsam/protokoll.js';
import * as B from '../gemeinsam/backup.js';
import * as M from '../gemeinsam/meldungen.js';
import * as SCH from '../gemeinsam/schule.js';
import { gemerkteOrdner, erlaube, zugriff, startwache, haengerText, ordnersaetze, stummText } from '../gemeinsam/gemerkt.js';
import { laufwerkSchild, LAUFWERK_STIL } from '../gemeinsam/laufwerke.js';
import * as PP from '../gemeinsam/probepruefung.js';
import { probeDruck, PROBEDRUCK_STIL } from './probedruck.js';

// Version 0.111 (ADR 0095): keine aufklappbaren Karten mehr. Was ein Bereich zeigt, steht offen da; Weiteres über „Ansicht anpassen“.
const LEHRERDATEN = 'lehrerdaten.json';
const CODE_DATEI = /^(\d{1,2}[A-Z]-[A-Z0-9]{4})\.json$/;
const BACKUP_ABSTAND = 60 * 60000;
const z = {
  lehrer: null, daten: null, klasse: null, ordner: null, pool: null, index: null,
  staende: [], unbekannt: [], warnungen: [], klassendateiText: null, aktualisiert: null, letztesBackup: null,
  ansicht: 'start', tab: 'stunde', ls: null, schueler: null, fehler: null, backups: null, backupGewaehlt: null,
  overlay: null, sitzplanOffen: false, sitzGewaehlt: null, gesehen: new Set(), akutOffen: new Set(), pfadKapitel: null,
  // Mit Schulverzeichnis (ADR 0024): { schueler, lehrer, kuerzel, verzeichnis, schuljahr }. Ohne: alte Lehrerdaten in einer Datei.
  schule: null, klasseText: null, alleCodes: [], andereOffen: [], wahl: null,
};
let wurzel, takt;

const jetzt = () => new Date().toISOString();
const uhr = (d) => new Date(d).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const kl = () => z.daten.klassen[z.klasse];
// Version 0.81 (ADR 0067): Ein Kapitel „nur anzeigen“ gilt für diese Sitzung der Lehrkraft und öffnet kein Tor.
const aktKap = () => z.nurAnzeigen ?? kl().einst.aktuellesKapitel;
const name = (code) => kl().namen[code] ?? code;
const ziel = (code) => kl().einst.zielniveaus[code] ?? L.STANDARD_ZIELNIVEAU;
// Version 0.119 (B16): Unter 100 % wird nie auf 100 gerundet (220 von 221 ist 99 %), über 0 nie auf 0.
const prozentZahl = (x) => { const r = Math.round(x * 100); return r === 100 && x < 1 ? 99 : r === 0 && x > 0 ? 1 : r; };
const prozent = (x) => (x == null ? '–' : `${prozentZahl(x)} %`);
const chip = (n) => h('span', { class: 'chip', style: `background:${NIVEAU_FARBE[n]}`, title: L.NIVEAU_NAMEN[n] }, n);
const aufgabentext = (id) => z.index.aufgabe.get(id)?.text.replace(/\{\{\w+\}\}/g, '▢') ?? id;
// Ersetzt Lernziel-Kennungen in Hinweistexten durch etwas Lesbares, z. B. „Subtrahieren S2“.
const lesbar = (text) => text.replace(/\d+\.\d+\.\w+-\w+/g, (id) => { const l = A.lernzieleMitAufgaben(z.pool, z.index).find((x) => x.id === id); return l ? `„${l.milestone} ${id.split('-').pop()}“` : id; });
const lernzieltext = (id) => A.lernzieleMitAufgaben(z.pool, z.index).find((l) => l.id === id)?.text ?? id;

// ---------- Gemerkte Ordner ----------
const gemerkt = gemerkteOrdner('mathekingdom-lehrer');
const merke = (schluessel, handle) => gemerkt.merke(schluessel, handle);
const erinnere = (schluessel) => gemerkt.hole(schluessel);
// Mit Schulverzeichnis zwei Ordnersätze, etwa Schule und zu Hause (Version 0.47, ADR 0040).
const saetze = ordnersaetze(gemerkt, ['schule-schueler', 'schule-lehrer']);

// ---------- Dateien ----------
// Ohne Schulverzeichnis steht alles in den Lehrerdaten. Mit Schulverzeichnis gehören Schlüssel und Protokoll der
// Lehrkraft (<Kürzel>/lehrer.json), Namensliste, PINs und Einstellungen der Klasse (Schuljahr/Klasse/klasse.json).
async function speichereLehrer() {
  if (!z.schule) return z.lehrer.schreibe(LEHRERDATEN, JSON.stringify(z.daten, null, 1));
  const ich = await z.schule.lehrer.unterordner(z.schule.kuerzel);
  await ich.schreibe(SCH.LEHRER_DATEI, JSON.stringify({ kuerzel: z.schule.kuerzel, schluessel: z.daten.schluessel, protokoll: z.daten.protokoll ?? [], meldungen: z.daten.meldungen ?? [], ansicht: z.daten.ansicht ?? {}, gesehen: z.daten.gesehen ?? {} }, null, 1));
}
const klasseImLehrerlaufwerk = async (klasse = z.klasse) => (await z.schule.lehrer.unterordner(z.schule.schuljahr)).unterordner(klasse);
// Hat eine andere Lehrkraft die Klassendaten inzwischen geändert, wird die Änderung auf ihre Fassung angewandt (ADR 0024).
async function speichereKlasse(tun) {
  const ort = await klasseImLehrerlaufwerk();
  if (tun) {
    const liegt = await ort.lies(SCH.KLASSE_DATEI);
    if (liegt && liegt !== z.klasseText) {
      try { const frisch = JSON.parse(liegt); tun(frisch); z.daten.klassen[z.klasse] = frisch; } catch { /* halb geschrieben: unsere Fassung gilt */ }
    }
  }
  const text = JSON.stringify(kl(), null, 1);
  await ort.schreibe(SCH.KLASSE_DATEI, text);
  z.klasseText = text;
}
async function speichereDaten(tun) {
  if (!z.schule) return speichereLehrer();
  if (z.klasse && kl()) await speichereKlasse(tun);
}
async function ladeKlasseNeu() {
  const t = await (await klasseImLehrerlaufwerk()).lies(SCH.KLASSE_DATEI);
  if (t && t !== z.klasseText) { try { z.daten.klassen[z.klasse] = JSON.parse(t); z.klasseText = t; } catch { /* beim nächsten Takt */ } }
}
const klassenSchluessel = () => [...SCH.schluesselDerKlasse(z.schule.verzeichnis, z.schule.schuljahr, z.klasse), z.daten.schluessel.oeffentlich];
// Betriebsprotokoll der Lehrkraft in den Lehrerdaten (ADR 0013). Ein Fehler beim Speichern darf hier nichts aufhalten.
function notiere(art, text, klasse) {
  P.trage((z.daten.protokoll ??= []), { t: jetzt(), art, text, ...(klasse ? { klasse } : {}) }, P.MAX_LEHRER);
  return speichereLehrer().catch(() => {});
}
async function schreibeKlassendatei() {
  if (await SCH.sorgePins(kl())) await speichereDaten();
  const text = await K.unterschreibe(SCH.klassendateiInhalt(z.klasse, kl(), jetzt()), z.daten.schluessel.privat);
  await z.ordner.schreibe(S.KLASSENDATEI, text);
  z.klassendateiText = text;
}
// Alles, was die Klassendatei schreibt oder prüft, läuft nacheinander durch diese Schlange. Sonst überholen sich
// ein Klick und das Neuladen alle 5 Sekunden, und das Dashboard hält seine eigene Datei für fremd verändert.
let schlange = Promise.resolve();
function inSchlange(tun) {
  const fertig = schlange.then(tun);
  schlange = fertig.catch(() => {});
  return fertig;
}
function aendere(tun) {
  tun(kl());
  schlange = schlange.then(async () => { await speichereDaten(tun); await schreibeKlassendatei(); male(); })
    .catch((e) => { z.fehler = `Speichern fehlgeschlagen: ${e.message}`; notiere('problem', `Speichern der Klassendatei oder Lehrerdaten fehlgeschlagen: ${e.message}`, z.klasse); male(); });
  return schlange;
}

async function oeffneLehrer(ablage) {
  z.lehrer = ablage;
  const text = await ablage.lies(LEHRERDATEN);
  z.daten = text ? JSON.parse(text) : { version: 1, schluessel: await K.erzeugeSchluessel(), klassen: {} };
  if (!text) await speichereDaten();
  if (!ablage.demo) {
    const e = P.starteintrag({ t: jetzt(), version: versionstext(), dashboard: window.MK_QUELLE ?? 'ohne-netz', grund: window.MK_GRUND, browser: P.browserName(navigator.userAgent) });
    await notiere(e.art, e.text);
  }
  // Kopie des gerade geladenen Dashboards für Tage ohne Internet (ADR 0011).
  if (window.MK_LEHRER_PAKET && !ablage.demo) await ablage.schreibe(`${S.SYSTEMORDNER}/lehrer-paket.js`, window.MK_LEHRER_PAKET)
    .catch((e) => notiere('problem', `Kopie des Dashboards aufs Lehrerlaufwerk fehlgeschlagen: ${e.message}`));
  z.ansicht = 'klassen'; z.fehler = null; male();
}

// Mit Schulverzeichnis (ADR 0024): Mathekingdom-Ordner auf beiden Tauschlaufwerken, Kürzel aus der Startdatei.
async function oeffneSchule(schueler, lehrer, kuerzel) {
  schritt('Schulverzeichnis auf dem Schülertauschlaufwerk lesen');
  const v = await SCH.ladeVerzeichnis(schueler, window.MK_SCHLUESSEL);
  if (v.status === 'fehlt') throw new Error('Im Mathekingdom-Ordner auf dem Schülertauschlaufwerk fehlt das Schulverzeichnis. Hat der Administrator die Schule schon eingerichtet?');
  if (v.status === 'ungueltig') throw new Error('Das Schulverzeichnis auf dem Schülertauschlaufwerk ist ungültig: Die Unterschrift des Administrators passt nicht.');
  if (!v.daten.lehrkraefte?.[kuerzel]) throw new Error(`Das Kürzel ${kuerzel} ist im Schulverzeichnis nicht angelegt. Frag deinen Administrator.`);
  schritt('deinen Schlüssel auf dem Lehrertauschlaufwerk lesen');
  const ichOrdner = await lehrer.ordner(kuerzel);
  const text = ichOrdner && await ichOrdner.lies(SCH.LEHRER_DATEI);
  if (!text) throw new Error(`Auf dem Lehrertauschlaufwerk fehlt der Ordner „${kuerzel}“ mit deinem Schlüssel. Hast du dort den Ordner „Mathekingdom“ gewählt?`);
  const ich = JSON.parse(text);
  Object.assign(z, { schule: { schueler, lehrer, kuerzel, verzeichnis: v.daten, schuljahr: v.daten.schuljahr }, lehrer, daten: { version: 2, schluessel: ich.schluessel, protokoll: ich.protokoll ?? [], meldungen: ich.meldungen ?? [], ansicht: ich.ansicht ?? {}, gesehen: ich.gesehen ?? {}, klassen: {} } });
  const e = P.starteintrag({ t: jetzt(), version: versionstext(), dashboard: window.MK_QUELLE ?? 'ohne-netz', grund: window.MK_GRUND, browser: P.browserName(navigator.userAgent) });
  await notiere(e.art, e.text);
  // Kopien für Tage ohne Internet: Lehrer-Dashboard aufs Lehrer-, Schüler-Dashboard aufs Schülertauschlaufwerk.
  schritt('Kopien der Dashboards auf die Tauschlaufwerke schreiben');
  if (window.MK_LEHRER_PAKET) await lehrer.schreibe(`${S.SYSTEMORDNER}/${S.KOPIE_LEHRER}`, window.MK_LEHRER_PAKET)
    .catch((f) => notiere('problem', `Kopie des Dashboards aufs Lehrertauschlaufwerk fehlgeschlagen: ${f.message}`));
  if (window.MK_SCHUELER_JS) await schueler.schreibe(`${S.SYSTEMORDNER}/${S.KOPIE_SCHUELER}`, window.MK_SCHUELER_JS)
    .catch((f) => notiere('problem', `Kopie des Schüler-Dashboards aufs Schülertauschlaufwerk fehlgeschlagen: ${f.message}`));
  z.ansicht = 'klassen'; z.fehler = null;
  // Die Liste der Klassen braucht nur, wer mehrere hat (ADR 0025).
  const meine = SCH.klassenDerLehrkraft(z.schule.verzeichnis, z.schule.schuljahr, kuerzel);
  if (meine.length === 1) return oeffneSchulklasse(meine[0]);
  male();
}
async function ladeVerzeichnisNeu() {
  const v = await SCH.ladeVerzeichnis(z.schule.schueler, window.MK_SCHLUESSEL);
  if (v.daten && v.status !== 'ungueltig') Object.assign(z.schule, { verzeichnis: v.daten, schuljahr: v.daten.schuljahr });
}
// Alle Codes des Schuljahrs: Der hintere Teil eines neuen Codes soll schulweit einmalig sein.
async function alleCodesImJahr() {
  const jahr = await z.schule.lehrer.ordner(z.schule.schuljahr);
  if (!jahr) return [];
  const codes = [];
  for (const k of await jahr.ordnernamen()) {
    const t = await (await jahr.ordner(k))?.lies(SCH.KLASSE_DATEI).catch(() => null);
    try { codes.push(...Object.keys(JSON.parse(t)?.namen ?? {})); } catch { /* keine Klassendaten */ }
  }
  return codes;
}
async function oeffneSchulklasse(klasse) {
  schritt(`Klasse ${klasse} öffnen`);
  await ladeVerzeichnisNeu();
  const ordner = await (await z.schule.schueler.unterordner(z.schule.schuljahr)).unterordner(klasse);
  z.klasse = null; // erst nach dem Laden der Klassendaten wieder schreiben
  const text = await (await klasseImLehrerlaufwerk(klasse)).lies(SCH.KLASSE_DATEI);
  if (text) { z.daten.klassen = { [klasse]: JSON.parse(text) }; z.klasseText = text; } else { z.daten.klassen = {}; z.klasseText = null; }
  Object.assign(z, { alleCodes: await alleCodesImJahr(), andereOffen: [], anwesendGeschrieben: 0 });
  await oeffneKlasse(klasse, ordner);
}

async function oeffneKlasse(klasse, ablage) {
  merkeZuletzt(klasse);
  if (ablage.name.toLowerCase() !== klasse) { z.fehler = `Der gewählte Ordner heißt „${ablage.name}“. Für die Klasse ${klasse} muss er „${klasse}“ heißen.`; return male(); }
  const stufe = parseInt(klasse, 10);
  schritt(`Aufgaben für Klasse ${stufe} laden`);
  const { pool, quelle: poolQuelle, grund: poolGrund } = await ladePool(ablage, stufe);
  if (poolGrund) notiere('problem', `Aufgaben für Klasse ${stufe} ${P.QUELLE_TEXT[poolQuelle] ?? 'nicht gefunden'}, Grund: ${poolGrund}`, klasse);
  if (!pool) { z.fehler = `Für Klasse ${stufe} gibt es noch keinen Aufgabenpool.`; return male(); }
  // Eine neue Klasse hat nur Tor 1 offen (ADR 0022).
  z.daten.klassen[klasse] ??= { namen: {}, notizen: {}, einst: { aktuellesKapitel: null, tore: [pool.kapitel[0].id], toreEinzeln: {}, spielpause: false, zielniveaus: {}, hilfe: {}, nachrichten: {}, sperren: {} } };
  const e = z.daten.klassen[klasse].einst;
  e.nachrichten ??= {}; e.sperren ??= {}; e.sonderauftraege ??= {};
  // Bestehende Klassen ohne Torfreigabe behalten genau die Tore, die bisher offen waren.
  if (!Array.isArray(e.tore)) e.tore = [...L.toreDerKlasse(e, pool)];
  e.toreEinzeln ??= {};
  Object.assign(z, { melden: null, meldungGesendet: null, overlay: null, sitzplanOffen: false, sitzGewaehlt: null, kindKapitel: null, gesehen: gesehenDerKlasse(klasse), akutOffen: new Set(), pfadKapitel: null, schnellOffen: null, zweitesGemeldet: false, nurAnzeigen: null, kapitelWahl: undefined });
  Object.assign(z, { klasse, ordner: ablage, pool, index: L.indexiere(pool), ansicht: 'klasse', fehler: null, warnungen: [], klassendateiText: null, schueler: null, ls: { art: 'klasse' } });
  // Kopien für den Unterricht ohne Internet. Ein Fehlschlag kommt nur ins Betriebsprotokoll und hält das Öffnen nicht auf.
  await ablage.schreibe(`${S.SYSTEMORDNER}/klasse-${stufe}.json`, JSON.stringify(pool))
    .catch((e) => notiere('problem', `Kopie der Aufgaben in den Klassenordner fehlgeschlagen: ${e.message}`, klasse));
  // Nur die alte Startdatei (bis 0.20) liest die Kopie im Klassenordner; im Schulbetrieb liegt sie im Mathekingdom-Ordner.
  if (window.MK_SCHUELER_JS && !z.schule) await ablage.schreibe(`${S.SYSTEMORDNER}/schueler-dashboard.js`, window.MK_SCHUELER_JS)
    .catch((e) => notiere('problem', `Kopie des Schüler-Dashboards in den Klassenordner fehlgeschlagen: ${e.message}`, klasse));
  clearInterval(takt);
  schritt(`Klassendatei ${klasse} schreiben`);
  await speichereDaten();
  await inSchlange(schreibeKlassendatei);
  schritt(`Speicherstände der Klasse ${klasse} lesen`);
  await lade();
  // Im Unterricht zuerst der Raum, sonst der Lernstand. Ohne Namensliste der Bereich Klasse.
  // Version 0.81 (ADR 0067): Zur Unterrichtszeit öffnet „Jetzt“ auch, bevor das erste Kind angemeldet ist.
  if (!Object.keys(kl().namen).length) z.abschnitt = 'schueler';
  // Version 0.111 (ADR 0095): Nach der Klassenwahl kommt die Kapitelwahl, danach immer die Stunde. Ohne Namensliste geht es nach Verwalten.
  z.tab = Object.keys(kl().namen).length ? 'stunde' : 'verwalten';
  z.kapitelWahl = Object.keys(kl().namen).length ? (aktKap() ?? null) : undefined;
  if (z.kapitelWahl !== undefined) z.ansicht = 'kapitel';
  clearInterval(takt);
  const frisch = async () => {
    const vorher = z.warnungen.length, vorherOffen = z.andereOffen.join();
    await lade();
    const fokus = document.activeElement?.tagName;
    // Eine neue Warnung wird sofort gezeigt. Sonst nur neu zeichnen, wo es nicht beim Tippen stört.
    if (z.warnungen.length > vorher || z.andereOffen.join() !== vorherOffen || (z.ansicht === 'klasse' && !z.tafel && ['stunde', 'auswerten', 'probe'].includes(z.tab) && fokus !== 'SELECT' && (!['INPUT', 'TEXTAREA'].includes(fokus) || document.activeElement.matches(HAELT_STAND)))) maleSanft();
  };
  // Dauert das Lesen im Netz länger als 5 Sekunden, wird der nächste Durchgang ausgelassen statt doppelt gestartet.
  let laeuft = false;
  takt = setInterval(async () => { if (laeuft) return; laeuft = true; try { await frisch(); } finally { laeuft = false; } }, 5000);
  // Im Hintergrund bremst der Browser die Uhr: beim Zurückkehren sofort neu lesen.
  document.onvisibilitychange = () => { if (!document.hidden && z.ansicht === 'klasse') frisch(); };
  male();
}

// Der neueste Aufgabenpool: online, sonst der in dieser Datei mitgelieferte, zuletzt die Kopie im Klassenordner.
async function ladePool(ablage, stufe) {
  let grund = null;
  if (window.MK_BASIS && !ablage.demo) {
    try {
      const antwort = await fetch(`${window.MK_BASIS}aufgabenpool/klasse-${stufe}.json`, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (antwort.ok) return { pool: await antwort.json(), quelle: 'online' };
      grund = P.fehlergrund(null, antwort.status);
    } catch (e) { grund = P.fehlergrund(e); /* weiter mit der mitgelieferten Fassung */ }
  }
  if (window.MK_POOLS?.[stufe]) return { pool: window.MK_POOLS[stufe], quelle: 'mitgeliefert', grund };
  try { return { pool: JSON.parse(await ablage.lies(`${S.SYSTEMORDNER}/klasse-${stufe}.json`)), quelle: 'klassenordner', grund }; } catch { return { pool: null, quelle: null, grund }; }
}

async function lade() {
  if (z.schule) { await inSchlange(ladeKlasseNeu); await anwesend().catch(() => {}); }
  const staende = [], unbekannt = [];
  for (const datei of await z.ordner.liste()) {
    const m = datei.match(CODE_DATEI);
    if (!m) continue;
    const roh = await z.ordner.lies(datei).catch(() => null);
    let stand = null;
    try { stand = JSON.parse(roh); } catch { /* halb geschriebene Datei: beim nächsten Takt wieder */ }
    if (!stand?.versuche) continue;
    (kl().namen[m[1]] ? staende : unbekannt).push({ code: m[1], stand, roh });
  }
  staende.sort((a, b) => name(a.code).localeCompare(name(b.code), 'de'));
  Object.assign(z, { staende, unbekannt, aktualisiert: new Date() });

  await inSchlange(pruefeKlassendatei);
  if (!z.letztesBackup || Date.now() - z.letztesBackup > BACKUP_ABSTAND) {
    await sichere().catch((e) => { z.letztesBackup = Date.now(); notiere('problem', `Stündliches Backup fehlgeschlagen: ${e.message}`, z.klasse); });
  }
}

// Wer hat die Klasse gerade noch offen? Jedes Dashboard hinterlässt alle halbe Minute eine kleine Datei (ADR 0024).
async function anwesend() {
  const ort = await klasseImLehrerlaufwerk();
  if (Date.now() - (z.anwesendGeschrieben ?? 0) > 30000) { await ort.schreibe(`offen-${z.schule.kuerzel}.json`, JSON.stringify({ t: jetzt() })); z.anwesendGeschrieben = Date.now(); }
  const andere = [];
  for (const datei of await ort.liste()) {
    const m = datei.match(/^offen-(.+)\.json$/);
    if (!m || m[1] === z.schule.kuerzel) continue;
    try { if (Date.now() - new Date(JSON.parse(await ort.lies(datei)).t) < 90000) andere.push(m[1]); } catch { /* egal */ }
  }
  z.andereOffen = andere.sort();
}

// Weicht die Klassendatei im Ordner von der zuletzt geschriebenen ab, wird sie wiederhergestellt. Gewarnt wird nur,
// wenn sie fehlt oder ihre Unterschrift nicht passt. Trägt sie die eigene Unterschrift, stammt sie von einem
// Lehrer-Dashboard: bei älterem Stand ein Überbleibsel, bei neuerem ein zweites geöffnetes Dashboard.
async function pruefeKlassendatei() {
  const liegt = await z.ordner.lies(S.KLASSENDATEI);
  let liegtNeu = false;
  if (z.klassendateiText && liegt !== z.klassendateiText) {
    const echt = !liegt ? null : z.schule ? await SCH.pruefeMitSchluesseln(liegt, klassenSchluessel()) : await K.pruefeUnterschrift(liegt, z.daten.schluessel.oeffentlich);
    if (echt && z.schule) {
      // Eine andere Lehrkraft der Klasse (oder der Administrator) hat geschrieben. Ihre Fassung gilt, die Klassendaten
      // sind eben schon neu gelesen. Nur eine ältere Fassung (wieder eingespielt) wird überschrieben.
      if (echt.stand >= (K.liesUngeprueft(z.klassendateiText)?.stand ?? '')) { z.klassendateiText = liegt; liegtNeu = true; }
    } else if (!echt) {
      // Mit Schulverzeichnis geht das nur ins Betriebsprotokoll für den Administrator: Die Lehrkraft kann nichts tun (ADR 0025).
      if (!z.schule) z.warnungen.unshift(`${uhr(Date.now())} Uhr: Die Klassendatei ${liegt ? 'wurde von außen verändert' : 'fehlte'}. Sie wurde wiederhergestellt.`);
      notiere('problem', liegt ? 'Klassendatei von außen verändert (Unterschrift passt nicht), wiederhergestellt' : 'Klassendatei fehlte im Klassenordner, neu geschrieben', z.klasse);
    } else if (echt.stand > (K.liesUngeprueft(z.klassendateiText)?.stand ?? '') && !z.zweitesGemeldet) {
      z.zweitesGemeldet = true;
      z.warnungen.unshift(`${uhr(Date.now())} Uhr: Ein zweites Lehrer-Dashboard schreibt in diese Klasse. Lass bitte nur eines offen, sonst überschreiben sie sich gegenseitig.`);
      notiere('problem', 'Ein zweites Lehrer-Dashboard schreibt in diese Klasse', z.klasse);
    }
    if (!liegtNeu) await schreibeKlassendatei();
  }
  // Antworten auf erledigte oder zurückgezogene Hilferufe entfernen.
  const hilfe = kl().einst.hilfe;
  let geaendert = false;
  for (const code of Object.keys(hilfe)) {
    const ruf = z.staende.find((s) => s.code === code)?.stand.hilferuf;
    if (!ruf || ruf.seit !== hilfe[code].zu) { delete hilfe[code]; geaendert = true; }
  }
  if (geaendert) { await speichereDaten(); await schreibeKlassendatei(); }
}

// ---------- Backup ----------
const backupOrdner = async () => (z.schule ? (await klasseImLehrerlaufwerk()).unterordner('backup') : (await z.lehrer.unterordner('backup')).unterordner(z.klasse));
async function sichere() {
  if (!z.staende.length) return;
  const d = new Date();
  await B.sichereKlasse({ klassenordner: z.ordner, backupOrdner: await backupOrdner(), staende: [...z.staende, ...z.unbekannt], jetzt: d,
    zusatz: z.schule ? { [SCH.KLASSE_DATEI]: JSON.stringify(kl()) } : { [LEHRERDATEN]: JSON.stringify(z.daten) } });
  z.letztesBackup = Date.now();
  kl().letztesBackup = d.toISOString();
  await speichereDaten();
}
async function stelleWiederHer(stempel, code) {
  await B.stelleStandWiederHer({ backupOrdner: await backupOrdner(), stempel, code, klassenordner: z.ordner });
  await lade();
  z.warnungen.unshift(`${uhr(Date.now())} Uhr: Speicherstand von ${name(code)} aus dem Backup ${stempel} wiederhergestellt.`);
  male();
}

// ---------- Herunterladen und Drucken ----------
function ladeHerunter(dateiname, inhalt, typ) {
  const url = URL.createObjectURL(new Blob([inhalt], { type: typ }));
  const a = h('a', { href: url, download: dateiname });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
const heute = () => new Date().toLocaleDateString('sv-SE');
function exportiereExcel() {
  const blaetter = A.berichtstabellen(z.staende, z.pool, z.index, kl().einst.zielniveaus, name, jetzt());
  ladeHerunter(`Mathekingdom_${z.klasse}_${heute()}.xlsx`, xlsx(blaetter), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
function drucke(...inhalt) {
  document.getElementById('mk-druck')?.remove();
  document.body.append(h('div', { id: 'mk-druck' }, inhalt));
  window.print();
}
function ladeStartdatei() {
  if (z.schule) return ladeHerunter('Mathekingdom.html', SCH.fuelleStartdatei(window.MK_STARTDATEI_SCHUELER, { SCHLUESSEL: z.schule.verzeichnis.admin, PFAD: z.schule.verzeichnis.pfade?.schueler || null }), 'text/html');
  ladeHerunter('Mathekingdom.html', window.MK_STARTDATEI.replace('/*SCHLUESSEL*/null', JSON.stringify(z.daten.schluessel.oeffentlich)), 'text/html');
}

// ---------- Rahmen ----------
// Version 0.81 (ADR 0067): Die Live-Ansicht läuft weiter, während ein Nachrichten- oder Sonderauftragsfeld offen ist.
// Offene Nachrichtenfelder, ihr Text, der Fokus und die Schreibmarke überstehen das Neuzeichnen.
const HAELT_STAND = '[data-nachricht], [data-sa-satz]';
function maleSanft() {
  const offen = [...document.querySelectorAll('details.nachricht[open]')].map((d) => d.dataset.nachrichtFeld);
  const texte = [...document.querySelectorAll('input[data-nachricht]')].filter((e) => e.value).map((e) => [e.dataset.ort, e.dataset.nachricht, e.value]);
  const a = document.activeElement?.matches?.(HAELT_STAND) ? document.activeElement : null;
  const fokus = a && { sel: a.dataset.nachricht ? `input[data-nachricht="${a.dataset.nachricht}"][data-ort="${a.dataset.ort}"]` : `input[data-sa-satz="${a.dataset.saSatz}"]`, von: a.selectionStart, bis: a.selectionEnd };
  const rollY = window.scrollY;
  // Version 0.116: Auch die Heatmap und die Klassenliste behalten beim Auffrischen ihre Rollposition.
  const rollen = [...document.querySelectorAll('.heatmap-rahmen, .schuelerliste-namen')].map((e, i) => [i, e.scrollTop, e.scrollLeft]);
  male();
  const neu = document.querySelectorAll('.heatmap-rahmen, .schuelerliste-namen');
  for (const [i, t, l] of rollen) if (neu[i]) { neu[i].scrollTop = t; neu[i].scrollLeft = l; }
  for (const feld of offen) for (const d of document.querySelectorAll(`details.nachricht[data-nachricht-feld="${feld}"]`)) d.open = true;
  for (const [ort, code, text] of texte) { const e = document.querySelector(`input[data-nachricht="${code}"][data-ort="${ort}"]`); if (e) e.value = text; }
  if (fokus) { const e = document.querySelector(fokus.sel); if (e) { e.focus({ preventScroll: true }); try { e.setSelectionRange(fokus.von, fokus.bis); } catch { /* kein Textfeld */ } } }
  if (Math.abs(window.scrollY - rollY) > 1) window.scrollTo(0, rollY);
}
function male() {
  const ansichten = { start, klassen, kapitel: kapitelSeite, klasse: klassenAnsicht };
  const gerollt = wurzel.querySelector('.overlay-inhalt')?.scrollTop;
  const inKlasse = z.ansicht === 'klasse' || z.ansicht === 'kapitel';
  wurzel.replaceChildren(...[
    // Version 0.111 (ADR 0095): Kopfleiste und Bereiche stehen fest oben, gerollt wird nur der Inhalt.
    h('div', { class: 'oben' },
      h('header', { class: 'kopf' }, h('strong', {}, 'Mathekingdom'), !inKlasse && h('span', {}, 'Lehrer-Dashboard'),
        inKlasse && z.klasse && h('button', { class: 'pille', id: 'klassenknopf', title: 'Andere Klasse wählen', onclick: () => { clearInterval(takt); z.ansicht = 'klassen'; z.overlay = null; male(); } }, `Klasse ${z.klasse} `, h('span', { 'aria-hidden': 'true' }, '▾')),
        z.ansicht === 'klasse' && kapitelKnopf(),
        z.ansicht === 'klasse' && spielpauseSchalter(),
        z.lehrer?.demo && h('span', { class: 'demo', title: 'Beispieldaten: nichts wird gespeichert' }, inKlasse ? 'Beispieldaten' : 'Beispieldaten: nichts wird gespeichert'),
        z.schule && !inKlasse && h('span', { class: 'demo' }, `${z.schule.kuerzel} · Schuljahr ${z.schule.schuljahr}`),
        inKlasse && z.schule && SCH.istTestklasse(z.schule.verzeichnis, z.schule.schuljahr, z.klasse) && h('span', { class: 'demo', id: 'testklasse' }, 'Testklasse: simulierte Schüler'),
        inKlasse && z.andereOffen.length > 0 && h('span', { class: 'demo', id: 'andere-offen' }, `Auch ${z.andereOffen.join(' und ')} ${z.andereOffen.length > 1 ? 'haben' : 'hat'} die Klasse gerade offen`),
        h('span', { class: 'luecke' }),
        z.ansicht === 'klasse' && h('span', { class: 'klein', id: 'aktualisiert' }, z.aktualisiert ? `aktualisiert ${z.aktualisiert.toLocaleTimeString('de-DE')}` : ''),
        z.ansicht === 'klasse' && h('button', { class: 'schlicht hell rund', id: 'erste-stunde', title: 'Erste Stunde mit dieser Klasse', 'aria-label': 'Erste Stunde mit dieser Klasse', onclick: () => { z.ersteStunde = true; male(); } }, '?'),
        z.schule && laufwerkSchild(laufwerkEintraege(), { offen: z.laufwerkPanel, umschalten: () => { z.laufwerkPanel = !z.laufwerkPanel; male(); }, waehle: andererOrdner })),
      z.ansicht === 'klasse' && h('nav', { class: 'tabs bereiche' }, bereiche().map(([id, titel]) => h('button', { class: z.tab === id ? 'aktiv' : '', 'data-tab': id,
        onclick: () => { z.tab = id; z.ansichtOffen = false; if (id === 'auswerten') z.ls = { art: 'klasse' }; if (id === 'verwalten') z.backups = null; male(); window.scrollTo?.(0, 0); } }, titel)))),
    z.fehler && h('div', { class: 'meldung fehler', role: 'alert' }, z.fehler),
    h('main', { class: `ansicht-${z.ansicht}${z.ansicht === 'klasse' ? ` bereich-${z.tab}` : ''}` }, ansichten[z.ansicht]()),
    z.ansicht === 'klasse' && z.overlay && kl().namen[z.overlay] && overlay(),
    z.ansicht === 'klasse' && z.tafel && tafelbildAnsicht(),
    z.ansicht === 'klasse' && z.ersteStunde && ersteStundeSeite(),
    z.ansicht === 'klasse' && z.melden && meldeDialog(),
    h('footer', { class: 'fuss' }, versionsHinweis('lehrkraft')),
  ].filter(Boolean));
  if (gerollt) { const o = wurzel.querySelector('.overlay-inhalt'); if (o) o.scrollTop = gerollt; }
}
// Das Aktuelle Kapitel steht oben als Knopf; ein Klick führt zurück zur Kapitelwahl.
function kapitelKnopf() {
  const id = aktKap(), i = z.pool.kapitel.findIndex((k) => k.id === id);
  return h('span', { class: 'reihe' },
    h('button', { class: 'pille', id: 'kapitelknopf', title: 'Aktuelles Kapitel ändern', onclick: () => { z.kapitelWahl = aktKap() ?? null; z.ansicht = 'kapitel'; z.overlay = null; male(); window.scrollTo?.(0, 0); } },
      h('span', { class: 'kaptitel' }, i >= 0 ? `Kap. ${i + 1} · ${z.pool.kapitel[i].titel}` : 'Kein Aktuelles Kapitel'), h('u', {}, 'ändern')),
    z.nurAnzeigen && h('span', { class: 'marke warn', id: 'nur-anzeigen' }, 'Nur Ansicht: Tor ist zu'));
}
// „Spielpause jetzt“ braucht man in der Stunde, deshalb steht er oben. Die Spielregel selbst liegt unter Verwalten › Spielregeln.
function spielpauseSchalter() {
  const e = kl().einst;
  if ((e.spielfreigabe ?? 'spielpause') === 'aus') return null;
  return h('label', { class: 'schalter' }, h('input', { id: 'spielpause', type: 'checkbox', checked: e.spielpause, onchange: (ev) => aendere((k) => { k.einst.spielpause = ev.target.checked; }) }), ' Spielpause jetzt');
}

function start() {
  if (window.MK_SCHULE) return startSchule();
  const knopf = h('button', { class: 'haupt', id: 'lehrerordner', onclick: async () => {
    try { const a = await S.waehleOrdner(); await merke('lehrer', a.handle); await oeffneLehrer(a); }
    catch (e) { if (e.name !== 'AbortError') { z.fehler = e.message; male(); } }
  } }, 'Ordner auf dem Lehrerlaufwerk wählen');
  const weiter = h('span', {});
  erinnere('lehrer').then((handle) => {
    if (handle) weiter.append(h('button', { class: 'haupt', id: 'weiter', onclick: async () => { if (await erlaube(handle)) oeffneLehrer(S.ordnerAblage(handle)); } }, `Weiter mit Ordner „${handle.name}“`));
  });
  return h('section', { class: 'karte schmal' },
    h('h1', {}, 'Willkommen'),
    h('p', {}, 'Wähle einen Ordner auf deinem Lehrerlaufwerk. Dort liegen die Namenslisten, dein Schlüssel für die Klassendateien und die Backups. Schüler dürfen auf diesen Ordner keinen Zugriff haben.'),
    S.kannOrdner() ? h('div', { class: 'reihe' }, weiter, knopf) : h('p', { class: 'fehlertext' }, 'Dieser Browser kann nicht in Ordnern speichern. Öffne die Datei bitte mit Edge oder Chrome.'),
    h('button', { class: 'schlicht', id: 'beispiel', onclick: starteBeispiel }, 'Mit einer Beispielklasse ausprobieren'));
}

// Erster Start mit Schulverzeichnis: Kürzel (aus der Startdatei), dann einmal die beiden Mathekingdom-Ordner.
// Danach sind sie gemerkt (Version 0.32): Hat der Browser die Erlaubnis noch, geht es ohne Zwischenschritt in die Klasse.
// Sonst zeigt eine Karte die hinterlegten Ordner; ein Klick darauf holt die Erlaubnis. Die Wahl kommt nur noch beim
// ersten Mal oder wenn ein Ordner fehlt oder falsch ist.
const LAUFWERK = { schueler: ['Schülertauschlaufwerk', () => window.MK_PFAD_SCHUELER], lehrer: ['Lehrertauschlaufwerk', () => window.MK_PFAD_LEHRER] };
const pfadText = (art) => (LAUFWERK[art][1]() ? ` (${LAUFWERK[art][1]()})` : '');
function bekanntesKuerzel() {
  let k = window.MK_KUERZEL ?? '';
  try { k ||= localStorage.getItem('mk-kuerzel') ?? ''; } catch { /* egal */ }
  return SCH.istKuerzel(k) ? k : '';
}
// Einen Mathekingdom-Ordner wählen und merken. Liefert true, wenn er passt.
async function waehleLaufwerk(art) {
  try {
    const gewaehlt = S.ordnerAblage(await window.showDirectoryPicker({ id: `mk-${art}`, mode: 'readwrite' }));
    const { wurzel: w } = await SCH.findeSchule(gewaehlt);
    if (!w) { z.fehler = `In diesem Ordner liegt kein eingerichtetes Mathekingdom. Wähle auf dem ${LAUFWERK[art][0]} den Ordner „Mathekingdom“${pfadText(art)}.`; male(); return false; }
    z.wahl[art] = w.handle; z.wahl.zeigeWahl = true; await saetze.merke(z.wahl.nr, `schule-${art}`, w.handle); z.fehler = null; male();
    return true;
  } catch (e) { if (e.name !== 'AbortError') { z.fehler = e.message; male(); } return false; }
}
// Hängt ein Schritt beim Öffnen (Version 0.46), etwa weil ein Tauschlaufwerk nicht erreichbar ist: Nach einer Weile
// kommt statt „Mathekingdom öffnet …“ die Wahl der Ordner mit dem Schritt, der klemmt.
let wache = null;
const schritt = (s) => wache?.schritt(s);
const neueWache = () => startwache(12000, (s) => {
  z.fehler = haengerText(s);
  if (z.ansicht === 'start') Object.assign(z.wahl, { geladen: true, geprueft: true, zeigeWahl: true });
  male();
});
async function oeffneGemerkteSchule(kuerzel, fragen = true) {
  wache ??= neueWache();
  try { return await oeffneGemerkteSchuleMitWache(kuerzel, fragen); } finally { wache?.fertig(); wache = null; }
}
async function oeffneGemerkteSchuleMitWache(kuerzel, fragen) {
  schritt('Zugriff auf die Ordner prüfen');
  try { localStorage.setItem('mk-kuerzel', kuerzel); } catch { /* egal */ }
  for (const art of ['schueler', 'lehrer']) {
    const stand = await zugriff(z.wahl[art], fragen);
    if (stand === 'stumm') {
      // Laufwerk nicht erreichbar (Version 0.47): nicht weiter fragen, sondern neu wählen lassen.
      z.fehler = `Das ${LAUFWERK[art][0]} antwortet gerade nicht (Ordner „${z.wahl[art].name}“). Prüfe, ob das Laufwerk verbunden ist, oder wähle hier einen anderen Ordner.`;
      z.wahl.zeigeWahl = true; male(); return false;
    }
    if (stand !== 'ja') {
      if (!fragen) return false;
      z.fehler = `Bitte erlaube den Zugriff auf das ${LAUFWERK[art][0]}. Klicke dazu noch einmal.`; male(); return false;
    }
  }
  try { await oeffneSchule(S.ordnerAblage(z.wahl.schueler), S.ordnerAblage(z.wahl.lehrer), kuerzel); await saetze.benutzt(z.wahl.nr); return true; }
  // Fehlt etwas oder ist ein Ordner falsch: zurück zur Wahl.
  catch (e) { z.fehler = e.message; z.wahl.zeigeWahl = true; male(); return false; }
}
function startSchule() {
  if (!z.wahl) {
    z.wahl = { schueler: null, lehrer: null, nr: 0, stumm: [], geladen: false, zeigeWahl: false, geprueft: false };
    wache = neueWache();
    saetze.finde().then(async ({ nr, ordner, stumm }) => {
      const s = ordner['schule-schueler'], l = ordner['schule-lehrer'];
      Object.assign(z.wahl, { schueler: z.wahl.schueler ?? s, lehrer: z.wahl.lehrer ?? l, nr, stumm, geladen: true });
      if (stumm.length) z.wahl.zeigeWahl = true;
      const k = bekanntesKuerzel();
      // Erlaubnis noch da: gleich hinein, ohne Zwischenschritt.
      if (k && s && l && !stumm.length) await oeffneGemerkteSchule(k, false);
      if (z.ansicht === 'start') { z.wahl.geprueft = true; male(); }
    }).catch((e) => { z.fehler = e.message; z.wahl.geprueft = true; z.wahl.zeigeWahl = true; male(); })
      .finally(() => { wache?.fertig(); wache = null; });
  }
  const kuerzel = bekanntesKuerzel();
  if (!z.wahl.geladen || (!z.wahl.geprueft && kuerzel && z.wahl.schueler && z.wahl.lehrer)) return h('section', { class: 'karte schmal' }, h('p', { class: 'klein' }, 'Mathekingdom öffnet …'));
  if (S.kannOrdner() && kuerzel && z.wahl.schueler && z.wahl.lehrer && !z.wahl.zeigeWahl) return hinterlegtKarte(kuerzel);

  const kuerzelFeld = !window.MK_KUERZEL && h('input', { id: 'kuerzel', type: 'text', value: kuerzel, size: 6, maxLength: 5, placeholder: 'z. B. NG' });
  const weiter = async () => {
    const k = (kuerzelFeld ? kuerzelFeld.value : window.MK_KUERZEL).trim().toUpperCase();
    if (!SCH.istKuerzel(k)) { z.fehler = 'Gib dein Kürzel ein, zum Beispiel NG.'; return male(); }
    await oeffneGemerkteSchule(k);
  };
  const zeile = (art) => h('li', {}, h('b', {}, LAUFWERK[art][0]), ' ',
    z.wahl[art] ? h('span', {}, `Ordner „${z.wahl[art].name}“ gemerkt `) : h('span', { class: 'klein' }, `Wähle den Ordner „Mathekingdom“${pfadText(art)}. `),
    h('button', { class: z.wahl[art] ? 'schlicht' : 'haupt', id: `wahl-${art}`, onclick: () => waehleLaufwerk(art) }, z.wahl[art] ? 'Anderen Ordner wählen' : 'Ordner wählen'));
  return h('section', { class: 'karte schmal' },
    h('h1', {}, 'Willkommen'),
    window.MK_KUERZEL ? h('p', {}, `Dein Kürzel: `, h('b', {}, window.MK_KUERZEL)) : h('p', {}, h('label', {}, 'Dein Kürzel ', kuerzelFeld)),
    !S.kannOrdner() ? h('p', { class: 'fehlertext' }, 'Dieser Browser kann nicht in Ordnern speichern. Öffne die Datei bitte mit Edge oder Chrome.')
      : h('div', {},
        z.wahl.stumm.length ? h('div', { class: 'meldung warnung', id: 'stumm' }, stummText(z.wahl.stumm, (a) => LAUFWERK[a.replace('schule-', '')][0]))
          : h('p', { class: 'klein' }, 'Nur beim ersten Mal: Wähle auf beiden Tauschlaufwerken den Ordner „Mathekingdom“. Danach merkt sich der Browser die Ordner.'),
        h('ul', { class: 'liste' }, zeile('schueler'), zeile('lehrer')),
        h('button', { class: 'haupt', id: 'weiter', disabled: !(z.wahl.schueler && z.wahl.lehrer), onclick: weiter }, 'Weiter')),
    h('button', { class: 'schlicht', id: 'beispiel', onclick: starteBeispiel }, 'Mit einer Beispielklasse ausprobieren'));
}
// Die Ordner sind hinterlegt, der Browser will nur noch einmal die Erlaubnis: Die ganze Karte ist der Klick dafür.
function hinterlegtKarte(kuerzel) {
  const los = () => oeffneGemerkteSchule(kuerzel);
  return h('section', { class: 'karte schmal hinterlegt', id: 'hinterlegt', role: 'button', tabIndex: 0, onclick: los, onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); los(); } } },
    h('h1', {}, 'Deine Laufwerke sind hinterlegt'),
    h('ul', { class: 'liste laufwerke' }, ['schueler', 'lehrer'].map((art) => h('li', {}, h('span', { class: 'haken' }, '✓'), h('b', {}, LAUFWERK[art][0]), ` · Ordner „${z.wahl[art].name}“`))),
    h('p', { class: 'zum-oeffnen' }, `Zum Öffnen klicken${window.MK_KUERZEL ? '' : ` (Kürzel ${kuerzel})`}`),
    h('p', { class: 'klein' }, 'Tipp: Fragt der Browser nach, wähle „Bei jedem Besuch zulassen“. Dann öffnet sich Mathekingdom künftig ohne diesen Schritt.'));
}
// Für das Schild oben rechts: Was beim Öffnen gefunden wurde (oeffneSchule bricht ab, wenn etwas fehlt).
function laufwerkEintraege() {
  const k = z.schule.kuerzel;
  return [
    { art: 'schueler', titel: 'Schülertauschlaufwerk', ordner: z.schule.schueler.name, funde: [{ text: 'Schulverzeichnis gefunden', ok: true }] },
    { art: 'lehrer', titel: 'Lehrertauschlaufwerk', ordner: z.schule.lehrer.name, funde: [{ text: `Ordner „${k}“ mit deinem Schlüssel gefunden`, ok: true }] },
  ];
}
// Anderen Ordner wählen: merken und neu starten, damit alles aus dem neuen Ordner kommt.
async function andererOrdner(art) {
  if (await waehleLaufwerk(art)) { clearInterval(takt); location.reload(); }
}

async function starteBeispiel() {
  const lehrer = S.speicherAblage('lehrer'), ordner = S.speicherAblage('5a');
  await oeffneLehrer(lehrer);
  const pool = window.MK_POOLS[5], bsp = beispielklasse(pool, L.indexiere(pool));
  z.daten.klassen['5a'] = { namen: bsp.namen, notizen: {}, einst: { aktuellesKapitel: '5.4', tore: ['5.1', '5.2', '5.3', '5.4'], toreEinzeln: {}, spielpause: false, zielniveaus: bsp.zielniveaus, hilfe: {}, nachrichten: {}, sperren: {} } };
  for (const { code, stand } of bsp.staende) await ordner.schreibe(`${code}.json`, JSON.stringify(stand));
  await oeffneKlasse('5a', ordner);
}

function klassen() {
  if (z.schule) return klassenSchule();
  const eingabe = h('input', { id: 'neue-klasse', type: 'text', placeholder: 'z. B. 5a', size: 6, maxLength: 3 });
  const oeffne = async (klasse) => {
    try {
      let handle = await erinnere(`klasse-${klasse}`);
      if (!handle || !(await erlaube(handle))) handle = (await S.waehleOrdner()).handle;
      await merke(`klasse-${klasse}`, handle);
      await oeffneKlasse(klasse, S.ordnerAblage(handle));
    } catch (e) { if (e.name !== 'AbortError') { z.fehler = e.message; male(); } }
  };
  const z0 = zuletzt(), wann = (k) => z0[`|${k}`] ?? '';
  const namen = Object.keys(z.daten.klassen).sort((a, b) => wann(b).localeCompare(wann(a)) || a.localeCompare(b));
  const info = (k) => {
    const d = z.daten.klassen[k], pool = window.MK_POOLS?.[parseInt(k, 10)];
    const i = pool?.kapitel.findIndex((x) => x.id === d.einst?.aktuellesKapitel) ?? -1;
    return { schueler: Object.keys(d.namen).length, kapitel: i >= 0 ? `Kap. ${i + 1} · ${pool.kapitel[i].titel}` : null };
  };
  return h('section', { class: 'klassenwahl-seite' },
    h('h1', {}, 'Welche Klasse unterrichtest du jetzt?'),
    h('p', { class: 'klein' }, 'Danach wählst du das Kapitel, an dem die Klasse gerade arbeitet.'),
    namen.length ? h('div', { class: 'klassenkarten' }, namen.map((k) => klassenKarte(k, info(k), false, oeffne))) : h('p', {}, 'Noch keine Klasse eingerichtet.'),
    h('h2', {}, 'Neue Klasse einrichten'),
    h('p', { class: 'klein' }, 'Gib den Namen der Klasse ein und wähle danach ihren Ordner auf dem Klassenlaufwerk. Der Ordner muss genauso heißen wie die Klasse.'),
    h('div', { class: 'reihe' }, eingabe, h('button', { class: 'haupt', id: 'klasse-anlegen', onclick: () => {
      const k = eingabe.value.trim().toLowerCase();
      if (!/^\d{1,2}[a-z]$/.test(k)) { z.fehler = 'Ein Klassenname sieht so aus: 5a.'; return male(); }
      oeffne(k);
    } }, 'Klassenordner wählen')));
}

// Version 0.111 (ADR 0095): Klassenwahl als Karten. Kapitel und Schülerzahl liest das Dashboard aus den Klassendaten nach,
// zuletzt geöffnete Klassen stehen vorn.
const ZULETZT = 'mk-zuletzt-klasse';
const zuletzt = () => { try { return JSON.parse(localStorage.getItem(ZULETZT) ?? '{}'); } catch { return {}; } };
function merkeZuletzt(klasse) { try { localStorage.setItem(ZULETZT, JSON.stringify({ ...zuletzt(), [`${z.schule?.kuerzel ?? ''}|${klasse}`]: jetzt() })); } catch { /* ohne Speicher */ } }
function klassenKarte(k, info, test, oeffne) {
  const z0 = zuletzt()[`${z.schule?.kuerzel ?? ''}|${k}`];
  return h('button', { class: 'klassenkarte', 'data-klasse': k, onclick: () => oeffne(k) },
    h('span', { class: 'reihe' }, h('b', {}, k), info?.schueler != null && h('span', { class: 'klein' }, `${info.schueler} Schüler`), test && h('span', { class: 'marke' }, 'Testklasse')),
    h('span', { class: 'klein' }, 'Aktuelles Kapitel'),
    h('span', { class: 'kapitelname' }, info === undefined ? '…' : info?.kapitel ?? 'noch keins gewählt'),
    h('span', { class: 'klein' }, z0 ? `zuletzt geöffnet ${new Date(z0).toLocaleString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}` : 'noch nicht geöffnet'));
}
function klassenSchule() {
  const v = z.schule.verzeichnis, jahr = z.schule.schuljahr;
  const z0 = zuletzt(), wann = (k) => z0[`${z.schule.kuerzel}|${k}`] ?? '';
  const meine = [...SCH.klassenDerLehrkraft(v, jahr, z.schule.kuerzel)].sort((a, b) => wann(b).localeCompare(wann(a)) || a.localeCompare(b));
  const oeffne = (k) => oeffneSchulklasse(k).catch((e) => { z.fehler = `Die Klasse ${k} ließ sich nicht öffnen: ${e.message}`; male(); });
  // Kapitel und Schülerzahl stehen in der Klassendatei auf dem Lehrertauschlaufwerk. Einmal je Anzeige nachlesen.
  z.klasseninfo ??= {};
  for (const k of meine) {
    if (k in z.klasseninfo) continue;
    z.klasseninfo[k] = undefined;
    klasseImLehrerlaufwerk(k).then((o) => o.lies(SCH.KLASSE_DATEI)).then((text) => {
      const d = text ? JSON.parse(text) : null;
      const pool = window.MK_POOLS?.[parseInt(k, 10)];
      const i = pool?.kapitel.findIndex((x) => x.id === d?.einst?.aktuellesKapitel) ?? -1;
      z.klasseninfo[k] = { schueler: d ? Object.keys(d.namen ?? {}).length : 0, kapitel: i >= 0 ? `Kap. ${i + 1} · ${pool.kapitel[i].titel}` : null };
    }).catch(() => { z.klasseninfo[k] = null; }).then(() => { if (z.ansicht === 'klassen') male(); });
  }
  return h('section', { class: 'klassenwahl-seite' },
    h('h1', {}, 'Welche Klasse unterrichtest du jetzt?'),
    h('p', { class: 'klein' }, `Schuljahr ${jahr}. Danach wählst du das Kapitel, an dem die Klasse gerade arbeitet. ${v.lehrkraefte?.[z.schule.kuerzel]?.admin ? 'Du hast Einblick in alle Klassen.' : 'Klassen legt der Administrator an und ordnet sie dir zu.'}`),
    meine.length ? h('div', { class: 'klassenkarten' }, meine.map((k) => klassenKarte(k, z.klasseninfo[k], v.klassen[jahr][k].test, oeffne))) : h('p', {}, 'Dir ist in diesem Schuljahr noch keine Klasse zugeordnet.'),
    h('div', { class: 'reihe' },
      h('button', { class: 'schlicht', id: 'verzeichnis-neu', onclick: async () => { await ladeVerzeichnisNeu(); z.klasseninfo = {}; male(); } }, 'Neu laden'),
      // Ohne Ordner, nichts wird gespeichert: Die Schule ist dafür ganz abgemeldet; zurück geht es über Neuladen der Seite.
      h('button', { class: 'link', id: 'beispiel', onclick: () => { clearInterval(takt); z.schule = null; z.laufwerkPanel = false; starteBeispiel(); } }, 'Mit einer Beispielklasse ausprobieren')));
}

// ---------- Kapitelwahl (Version 0.111, ADR 0095) ----------
// Nach der Klassenwahl legt die Lehrkraft das Aktuelle Kapitel fest. Bei den Kindern leuchtet sein Tor auf der Startseite.
const SIEGEL_ZUSTAENDE = new Set(['gefestigt', 'siegel', 'anlauf', 'aufzufrischen']);
function siegelAnteil(kapId) {
  const lz = A.lernzieleMitAufgaben(z.pool, z.index).filter((l) => l.kapitel === kapId);
  const kinder = angemeldet();
  if (!lz.length || !kinder.length) return 0;
  const zellen = A.lernzielmatrix(kinder, lz, kl().einst.zielniveaus).flatMap((r) => r.zellen);
  return zellen.filter((c) => SIEGEL_ZUSTAENDE.has(c.status)).length / zellen.length;
}
function kapitelSeite() {
  const e = kl().einst, tore = L.toreDerKlasse(e, z.pool);
  const wahl = z.kapitelWahl ?? null, k = z.pool.kapitel.find((x) => x.id === wahl), nr = z.pool.kapitel.indexOf(k) + 1;
  const zu = wahl && !tore.has(wahl);
  const weiter = (nurAnsehen) => {
    z.ansicht = 'klasse'; z.tab = 'stunde'; z.kapitelWahl = undefined;
    if (nurAnsehen) { z.nurAnzeigen = wahl; z.lsKapitel = null; return male(); }
    z.nurAnzeigen = null;
    if (wahl === e.aktuellesKapitel) return male();
    aendere((kk) => { kk.einst.aktuellesKapitel = wahl; if (!kk.einst.tore.includes(wahl)) kk.einst.tore = ordneTore([...kk.einst.tore, wahl]); });
  };
  return h('section', { class: 'kapitelwahl-seite' },
    h('div', { class: 'reihe kapitelwahl-kopf' },
      h('div', {}, h('h1', {}, `Woran arbeitet die ${z.klasse}?`),
        h('p', { class: 'klein' }, 'Das Aktuelle Kapitel leuchtet bei den Kindern auf der Startseite. Dort geht es für sie weiter.')),
      h('span', { class: 'rechts reihe' },
        zu && h('button', { class: 'schlicht', id: 'kapitel-nur-anzeigen', title: 'Du siehst das Kapitel im Dashboard. Für die Kinder ändert sich nichts.', onclick: () => weiter(true) }, 'Nur ansehen, Tor bleibt zu'),
        h('button', { class: 'haupt gross', id: 'kapitel-weiter', disabled: !wahl, onclick: () => weiter(false) }, !wahl ? 'Kapitel wählen' : zu ? `Tor öffnen und weiter mit Kapitel ${nr}` : `Weiter mit Kapitel ${nr}`))),
    zu && h('div', { class: 'meldung warnung', id: 'kapitel-frage', role: 'status' }, h('p', {}, h('b', {}, `Das Tor zu „${k.titel}“ ist für die Klasse noch zu. `), 'Mit „Weiter“ öffnet es sich für alle, und die Kinder können dort sofort arbeiten.')),
    h('div', { class: 'kapitelkarten', role: 'radiogroup', 'aria-label': 'Aktuelles Kapitel' }, z.pool.kapitel.map((kap, i) => {
      const offen = tore.has(kap.id), anteil = offen ? siegelAnteil(kap.id) : 0;
      return h('button', { class: `kapitelkarte${kap.id === wahl ? ' gewaehlt' : ''}`, role: 'radio', 'aria-checked': String(kap.id === wahl), 'data-kapitel-karte': kap.id, onclick: () => { z.kapitelWahl = kap.id; male(); } },
        h('span', { class: 'reihe' }, h('b', { class: 'nr' }, i + 1), h('span', { class: `marke ${offen ? 'gut' : ''}` }, offen ? 'Tor offen' : 'Tor zu'),
          kap.id === e.aktuellesKapitel && h('span', { class: 'bisher' }, 'bisher')),
        h('span', { class: 'titel' }, kap.titel),
        h('span', { class: 'balken-duenn' }, h('i', { style: `width:${Math.round(anteil * 100)}%` })),
        h('span', { class: 'klein' }, offen ? `${Math.round(anteil * 100)} % der Siegel in der Klasse` : 'noch zu'));
    })),
    !e.aktuellesKapitel && h('p', { class: 'klein' }, h('button', { class: 'link', id: 'kapitel-spaeter', onclick: () => { z.ansicht = 'klasse'; z.kapitelWahl = undefined; male(); } }, 'Ohne Aktuelles Kapitel weiter')));
}

// ---------- Klasse ----------
// Vier Bereiche statt vieler Reiter (ADR 0010). Jeder Bereich geht beim Anklicken in die Tiefe.
const BEREICHE = [['stunde', 'Stunde'], ['auswerten', 'Auswerten'], ['vorschau', 'Schülervorschau'], ['probe', 'Probeprüfung'], ['verwalten', 'Verwalten']];
function klassenAnsicht() {
  const inhalte = { stunde: bereichStunde, auswerten: lernstand, vorschau: bereichVorschau, probe: bereichProbe, verwalten: bereichVerwalten };
  if (z.tab === 'probe' && !hatProbe()) z.tab = 'stunde';
  return h('div', {},
    z.warnungen.length > 0 && h('div', { class: 'meldung warnung' }, h('ul', {}, z.warnungen.slice(0, 4).map((w) => h('li', {}, w))),
      h('button', { class: 'schlicht', onclick: () => { z.warnungen = []; male(); } }, 'Gelesen')),
    inhalte[z.tab]());
}

// ---------- Probeprüfung (Version 0.117, ADR 0099) ----------
// Nur in Klasse 10. Die Lehrkraft gibt eine der Prüfungen frei, stellt die Zeiten ein und sieht Punkte je Kind und je Aufgabe.
// Die Freigabe steht in der Klassendatei (`probepruefung`); frühere Freigaben bleiben in `probepruefungen` nur im Lehrer-Dashboard.
const hatProbe = () => (z.pool?.probepruefungen ?? []).length > 0;
const bereiche = () => BEREICHE.filter(([id]) => id !== 'probe' || hatProbe());
function bereichProbe() {
  const e = kl().einst, f = PP.gueltigeFreigabe(e.probepruefung, z.pool);
  const frueher = (e.probepruefungen ?? []).map((x) => PP.gueltigeFreigabe(x, z.pool)).filter(Boolean);
  const sicht = (z.probeSicht && frueher.find((x) => x.id === z.probeSicht)) || f || frueher.at(-1) || null;
  return h('div', { class: 'probe-lehrer' },
    f ? probeLaeuftKarte(f) : probeFreigabeKarte(),
    sicht && probeErgebnisKarte(sicht, sicht === f),
    frueher.length > 0 && h('section', { class: 'karte', id: 'probe-frueher' }, h('h2', {}, 'Frühere Probeprüfungen'),
      h('ul', { class: 'probe-liste' }, [...frueher].reverse().map((x) => h('li', {},
        `${PP.pruefungVon(z.pool, x).titel}, freigegeben am ${new Date(x.id).toLocaleDateString('de-DE')} `,
        x === sicht ? h('span', { class: 'marke' }, 'wird angezeigt') : h('button', { class: 'link', 'data-probe-sicht': x.id, onclick: () => { z.probeSicht = x.id; male(); } }, 'Ergebnisse ansehen'))))));
}
function probeDruckKnoepfe(pruefung, minuten) {
  return h('div', { class: 'reihe' },
    h('button', { class: 'schlicht', id: 'probe-druck', onclick: () => drucke(probeDruck(pruefung, { minuten })) }, 'Prüfung drucken'),
    h('button', { class: 'schlicht', id: 'probe-druck-loesung', onclick: () => drucke(probeDruck(pruefung, { minuten, loesung: true })) }, 'Lösungen drucken'));
}
function probeFreigabeKarte() {
  const form = (z.probeForm ??= { pruefung: z.pool.probepruefungen[0].id, minuten: { ...(z.pool.probezeiten ?? PP.STANDARD_MINUTEN) }, a2bOffen: true });
  const pruefung = z.pool.probepruefungen.find((p) => p.id === form.pruefung) ?? z.pool.probepruefungen[0];
  const minutenFeld = (teil, text, min) => h('label', { class: 'probe-minuten' }, text, ' ',
    h('input', { type: 'number', min, max: 600, id: `probe-min-${teil}`, value: form.minuten[teil], style: 'width:5em', oninput: (ev) => { form.minuten[teil] = Number(ev.target.value); } }), ' Min.');
  const freigeben = () => {
    const m = form.minuten, ok = (x, min) => Number.isFinite(x) && x >= min && x <= 600;
    if (!ok(m.a1, 1) || !ok(m.pause, 0) || !ok(m.a2b, 1)) { z.fehler = 'Bitte gültige Zeiten eintragen: Teil A1 und Teil A2/B mindestens 1 Minute, Pause 0 bis 600 Minuten.'; return male(); }
    z.fehler = null;
    aendere((k) => { k.einst.probepruefung = { id: jetzt(), pruefung: pruefung.id, minuten: { ...m }, a2bOffen: form.a2bOffen, neu: {} }; });
    z.probeSicht = null; z.probeForm = null;
  };
  return h('section', { class: 'karte', id: 'probe-freigabe' }, h('h2', {}, 'Probeprüfung freigeben'),
    h('p', {}, 'Ein ganzer Durchgang wie im Realschulabschluss: Teil A1 ohne Hilfsmittel, nach der Abgabe gesperrt, dann eine Pause, dann Teil A2 und Teil B (2 von 3 Wahlaufgaben). '
      + 'Die Kinder tippen nur Ergebnisse ein, den Rechenweg schreiben sie ins Heft. Während der Prüfung gibt es keine Rückmeldung, keinen Merkzettel und keine Münzen; die Prüfung zählt nicht für Kronen und Siegel.'),
    h('div', { class: 'umschalter', role: 'radiogroup', 'aria-label': 'Prüfung' }, z.pool.probepruefungen.map((p) =>
      h('button', { class: p === pruefung ? 'aktiv' : '', role: 'radio', 'aria-checked': String(p === pruefung), 'data-probe-wahl': p.id, onclick: () => { form.pruefung = p.id; male(); } }, p.titel))),
    h('div', { class: 'reihe probe-zeiten' }, minutenFeld('a1', 'Teil A1', 1), minutenFeld('pause', 'Pause', 0), minutenFeld('a2b', 'Teil A2 und B', 1)),
    h('p', { class: 'klein' }, `Vorgabe wie in der Prüfung: ${PP.STANDARD_MINUTEN.a1} + ${PP.STANDARD_MINUTEN.pause} + ${PP.STANDARD_MINUTEN.a2b} Minuten. Die Zeit läuft für jedes Kind ab seinem Start und weiter, auch wenn das Fenster zu ist; danach gilt der Teil als abgegeben.`),
    h('label', { class: 'schalter' }, h('input', { type: 'checkbox', id: 'probe-a2b-offen', checked: form.a2bOffen, onchange: (ev) => { form.a2bOffen = ev.target.checked; } }),
      ' Teil A2 und B gleich nach der Pause freigeben (sonst gibst du sie später frei, etwa an einem anderen Tag)'),
    h('div', { class: 'reihe' }, h('button', { class: 'haupt', id: 'probe-freigeben', onclick: freigeben }, `${pruefung.titel} freigeben`), probeDruckKnoepfe(pruefung, form.minuten)));
}
function probeLaeuftKarte(f) {
  const pruefung = PP.pruefungVon(z.pool, f), m = f.minuten;
  const beenden = () => {
    if (!confirm('Probeprüfung beenden? Kinder, die noch schreiben, kommen nicht mehr an die Prüfung. Die Ergebnisse bleiben unter „Frühere Probeprüfungen“.')) return;
    aendere((k) => { (k.einst.probepruefungen ??= []).push(k.einst.probepruefung); k.einst.probepruefung = null; });
    z.probeSicht = f.id;
  };
  return h('section', { class: 'karte', id: 'probe-laeuft' }, h('h2', {}, `${pruefung.titel} ist freigegeben`),
    h('p', {}, `Seit ${new Date(f.id).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} Uhr. Teil A1 ${m.a1} Min., Pause ${m.pause} Min., Teil A2 und B ${m.a2b} Min. Die Kinder finden die Prüfung im Schlossgarten.`),
    f.a2bOffen ? h('p', { class: 'klein' }, 'Teil A2 und B sind freigegeben: Nach der Pause können die Kinder weiterschreiben.')
      : h('p', {}, h('b', {}, 'Teil A2 und B sind noch zurückgehalten. '), 'Die Kinder warten nach Teil A1, bis du sie freigibst.'),
    h('div', { class: 'reihe' },
      !f.a2bOffen && h('button', { class: 'haupt', id: 'probe-a2b-freigeben', onclick: () => aendere((k) => { k.einst.probepruefung.a2bOffen = true; }) }, 'Teil A2 und B jetzt freigeben'),
      f.a2bOffen && h('button', { class: 'schlicht', id: 'probe-a2b-zurueck', onclick: () => aendere((k) => { k.einst.probepruefung.a2bOffen = false; }) }, 'Teil A2 und B zurückhalten'),
      h('button', { class: 'schlicht', id: 'probe-beenden', onclick: beenden }, 'Probeprüfung beenden'),
      probeDruckKnoepfe(pruefung, m)));
}
function probeErgebnisKarte(f, laufend) {
  const pruefung = PP.pruefungVon(z.pool, f);
  const staende = alleCodes().map((code) => ({ code, stand: z.staende.find((x) => x.code === code)?.stand ?? { code } }));
  const { zeilen, aufgaben } = PP.klassenErgebnis(pruefung, f, staende, jetzt());
  const zahl = (x) => (x == null || x === '' ? '–' : PP.punktText(x));
  const teil = (r, id) => (r.ergebnis && (id === 'A1' ? PP.a1Abgegeben(r.phase) : r.phase === 'fertig') ? r.ergebnis.teile[id].punkte : null);
  const fertig = zeilen.filter((r) => r.phase === 'fertig');
  const schnitt = fertig.length ? fertig.reduce((s, r) => s + r.ergebnis.gesamt, 0) / fertig.length : null;
  const neuGeben = (code) => {
    if (!confirm(`${name(code)} bekommt die Prüfung neu und beginnt wieder mit Teil A1. Das bisherige Ergebnis bleibt im Speicherstand, zählt hier aber nicht mehr.`)) return;
    aendere((k) => { (k.einst.probepruefung.neu ??= {})[code] = jetzt(); });
  };
  const schwach = aufgaben.filter((a) => a.anzahl > 0).sort((a, b) => a.anteil - b.anteil).slice(0, 5);
  const exportiere = () => ladeHerunter(`Mathekingdom_Probepruefung_${pruefung.id}_${z.klasse}_${heute()}.xlsx`, xlsx(PP.ergebnisTabellen(pruefung, f, staende, name, jetzt())), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const alle = pruefung.teile.flatMap((t) => t.aufgaben.map((a) => ({ a, t: t.id })));
  return h('section', { class: 'karte', id: 'probe-ergebnisse' },
    h('div', { class: 'reihe' }, h('h2', {}, `Ergebnisse: ${pruefung.titel}`), h('span', { class: 'luecke' }),
      h('button', { class: 'schlicht', id: 'probe-export', onclick: exportiere }, 'Als Excel speichern')),
    h('p', { class: 'klein' }, `${fertig.length} von ${zeilen.length} abgegeben${schnitt == null ? '' : `, im Mittel ${PP.punktText(Math.round(schnitt * 10) / 10)} von ${PP.MAX_PUNKTE} Punkten`}. Punkte vergibt die App nach den eingetippten Ergebnissen; den Rechenweg im Heft siehst du selbst an. Keine Note.`),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle probe-tabelle' },
      h('thead', {}, h('tr', {}, ['Name', 'Stand', 'A1 (10)', 'A2 (20)', 'B (20)', 'Gesamt (50)', 'Gewählt', ''].map((x) => h('th', {}, x)))),
      h('tbody', {}, zeilen.map((r) => h('tr', { 'data-probe-kind': r.code },
        h('td', {}, name(r.code)), h('td', {}, PP.PHASE_TEXT[r.phase]),
        h('td', { class: 'zahl' }, zahl(teil(r, 'A1'))), h('td', { class: 'zahl' }, zahl(teil(r, 'A2'))), h('td', { class: 'zahl' }, zahl(teil(r, 'B'))),
        h('td', { class: 'zahl' }, r.phase === 'fertig' ? h('b', {}, PP.punktText(r.ergebnis.gesamt)) : '–'),
        h('td', {}, r.phase === 'fertig' ? r.ergebnis.wahl.join(', ') : ''),
        h('td', {}, laufend && r.eintrag?.beginn && h('button', { class: 'link', 'data-probe-neu': r.code, onclick: () => neuGeben(r.code) }, 'neu geben'))))))),
    schwach.length > 0 && h('div', {}, h('h3', {}, 'Schwächste Aufgaben'),
      h('ul', { class: 'probe-liste', id: 'probe-schwach' }, schwach.map((a) => h('li', {}, h('b', {}, a.nr), ` (Teil ${a.pruefungsteil}): im Mittel ${PP.punktText(Math.round(a.mittel * 100) / 100)} von ${PP.punktText(a.max)} ${a.max === 1 ? 'Punkt' : 'Punkten'}, ${Math.round(a.anteil * 100)} %, ${a.anzahl} ${a.anzahl === 1 ? 'Kind' : 'Kinder'}`)))),
    fertig.length + zeilen.filter((r) => PP.a1Abgegeben(r.phase)).length > 0 && h('details', { class: 'probe-matrix' }, h('summary', {}, 'Punkte je Kind und Aufgabe'),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle probe-tabelle klein' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Name'), alle.map(({ a }) => h('th', { title: `${a.punkte} Punkte` }, a.nr)))),
        h('tbody', {}, zeilen.filter((r) => PP.a1Abgegeben(r.phase)).map((r) => h('tr', {}, h('td', {}, name(r.code)), alle.map(({ a, t }) => {
          const sichtbar = t === 'A1' || r.phase === 'fertig', zaehlt = !a.gruppe || r.ergebnis.wahl.includes(a.gruppe);
          return h('td', { class: 'zahl' }, sichtbar && zaehlt ? PP.punktText(r.ergebnis.aufgaben[a.nr].punkte) : '');
        }))))))));
}

// ---------- Schülervorschau (Version 0.112, ADR 0096) ----------
// Das echte Schüler-Dashboard als neutraler Probeschüler mit den Einstellungen dieser Klasse. Nichts wird gespeichert.
// Rechts der Rand: Lösung, typische Fehler, Kennung, Zahlen der Klasse und „Aufgabe melden“ zur Aufgabe, die gerade dran ist.
// Der Rahmen wird nur neu geladen, wenn die Lehrkraft das will (Zielniveau, „Neu starten“); der Rand malt sich allein neu.
const PROBE_CODE = (klasse) => `${klasse.toUpperCase()}-PROB`;
const sicherSkript = (text) => text.replace(/<\/script/gi, '<\\/script');
function vorschauRahmen() {
  const v = z.vor, gesperrt = z.schule?.verzeichnis.gesperrt ?? [];
  const daten = { klasse: z.klasse, code: PROBE_CODE(z.klasse), ziel: v.ziel, gesperrt, inhalt: SCH.klassendateiInhalt(z.klasse, kl(), jetzt()) };
  return h('iframe', { class: 'vorschau-rahmen', id: 'vorschau-rahmen', title: `Mathekingdom wie bei den Kindern der ${z.klasse}`,
    srcdoc: `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0"><div id="mathekingdom"></div>`
      + `<script>try { window.MK_POOLS = parent.MK_POOLS; } catch (e) {} window.MK_VORSCHAU = ${sicherSkript(JSON.stringify(daten))};</script><script>${sicherSkript(window.MK_SCHUELER_JS ?? '')}</script></body></html>` });
}
// Nachricht aus dem Rahmen: welche Ansicht, welche Aufgabe.
window.addEventListener?.('message', (ev) => {
  const d = ev.data?.mkVorschau;
  if (!d || !z.vor || ev.source !== wurzel?.querySelector('#vorschau-rahmen')?.contentWindow) return;
  // Version 0.116: Aus Auswerten geöffnet, springt die Vorschau gleich nach dem Laden zur Aufgabe.
  if (z.vor.start) { const k = z.vor.start; z.vor.start = null; zeigeImRahmen(k); }
  if (d.aufgabe !== z.vor.aufgabe) { z.vor.aufgabe = d.aufgabe; z.vor.melden = false; }
  z.vor.ansicht = d.ansicht;
  erneuereRand();
});
const zeigeImRahmen = (kennung) => wurzel.querySelector('#vorschau-rahmen')?.contentWindow?.postMessage({ mkVorschauAufgabe: kennung }, '*');
function erneuereRand() { wurzel.querySelector('#vorschau-rand')?.replaceWith(vorschauRand()); }

function anspringen() {
  const v = z.vor, alle = A.lernzieleMitAufgaben(z.pool, z.index);
  const kapitel = z.pool.kapitel.filter((k) => alle.some((l) => l.kapitel === k.id));
  v.sprung ??= { kapitel: aktKap() ?? kapitel[0]?.id, lernziel: null, niveau: v.ziel };
  const sp = v.sprung;
  if (!kapitel.some((k) => k.id === sp.kapitel)) sp.kapitel = kapitel[0]?.id;
  const lz = alle.filter((l) => l.kapitel === sp.kapitel);
  if (!lz.some((l) => l.id === sp.lernziel)) sp.lernziel = lz[0]?.id ?? null;
  const aufgaben = z.pool.aufgaben.filter((a) => a.lernziel === sp.lernziel && a.niveau === sp.niveau);
  const setze = (feld) => (ev) => { sp[feld] = ev.target.value; erneuereRand(); };
  return h('div', { class: 'teil', id: 'vorschau-sprung' }, h('h3', {}, 'Aufgabe direkt ansehen'),
    h('label', { class: 'klein' }, 'Kapitel', h('select', { id: 'sprung-kapitel', onchange: setze('kapitel') },
      kapitel.map((k) => h('option', { value: k.id, selected: k.id === sp.kapitel }, `${z.pool.kapitel.indexOf(k) + 1} · ${k.titel}`)))),
    h('label', { class: 'klein' }, 'Lernziel', h('select', { id: 'sprung-lernziel', onchange: setze('lernziel') },
      lz.map((l) => h('option', { value: l.id, selected: l.id === sp.lernziel, title: l.text }, `${kurzname(l)} · ${l.text}`)))),
    h('div', { class: 'reihe' }, h('span', { class: 'klein' }, 'Niveau'),
      h('div', { class: 'umschalter', role: 'group', 'aria-label': 'Niveau' }, L.NIVEAUS.map((n) => h('button', { class: sp.niveau === n ? 'aktiv' : '', 'aria-pressed': String(sp.niveau === n), 'data-sprung-niveau': n, onclick: () => { sp.niveau = n; erneuereRand(); } }, n)))),
    aufgaben.length ? h('div', { class: 'reihe sprung-aufgaben' }, aufgaben.map((a, i) => h('button', { class: `schlicht klein-knopf${a.id === v.aufgabe ? ' aktiv' : ''}`, 'data-sprung': a.id, title: a.id, onclick: () => zeigeImRahmen(a.id) }, `Aufgabe ${i + 1}`)))
      : h('p', { class: 'klein' }, 'Auf diesem Niveau gibt es zu diesem Lernziel keine Aufgaben.'),
    h('form', { class: 'reihe', onsubmit: (ev) => { ev.preventDefault(); const k = ev.target.elements.kennung.value.trim(); v.sprungFehler = z.index.aufgabe.has(k) ? null : `Die Kennung ${k || '(leer)'} steht nicht im Aufgabenpool der Klasse ${parseInt(z.klasse, 10)}.`; if (!v.sprungFehler) zeigeImRahmen(k); else erneuereRand(); } },
      h('input', { name: 'kennung', id: 'sprung-kennung', size: 16, placeholder: 'Kennung, z. B. 5.4.1-…' }), h('button', { class: 'schlicht klein-knopf', type: 'submit' }, 'Zeigen')),
    v.sprungFehler && h('p', { class: 'fehlertext klein' }, v.sprungFehler));
}

function vorschauAufgabe() {
  const v = z.vor, a = v.aufgabe && z.index.aufgabe.get(v.aufgabe);
  if (!a) return h('div', { class: 'teil', id: 'vorschau-aufgabe' }, h('h3', {}, 'Zur Aufgabe'),
    h('p', { class: 'klein' }, 'Öffne links eine Aufgabe oder wähle unten eine aus. Dann stehen hier Lösung, typische Fehler und die Zahlen der Klasse.'));
  const l = lernziel(a.lernziel);
  v.uebersicht ??= A.aufgabenUebersicht(z.staende, z.pool, z.index).aufgaben;
  const zahlen = v.uebersicht.find((x) => x.aufgabe === a.id);
  const fehler = (a.typischeFehler ?? []).map((x) => h('li', {}, h('b', {}, String(x.wert ?? x.werte ?? JSON.stringify(x.eingabe ?? ''))), ': ', z.pool.fehlvorstellungen?.[x.fehlvorstellung]?.beschreibung ?? x.fehlvorstellung ?? ''));
  const melden = v.melden && h('form', { class: 'vorschau-melden', id: 'vorschau-melden', onsubmit: async (ev) => {
    ev.preventDefault();
    const e = ev.target.elements;
    try {
      const neu = M.neueMeldung({ kennung: a.id, art: e.art.value, satz: e.satz.value, klasse: z.klasse, t: jetzt() });
      (z.daten.meldungen ??= []).push(neu);
      await speichereLehrer();
      v.melden = false; z.meldungGesendet = neu.kennung; erneuereRand();
      wurzel.querySelector('#meldungen')?.replaceWith(meldungenKarte());
    } catch (err) { v.meldeFehler = err.message; erneuereRand(); }
  } },
  h('label', { class: 'klein' }, 'Was stimmt nicht?', h('select', { name: 'art' }, Object.entries(M.ARTEN).map(([w, t]) => h('option', { value: w }, t)))),
  h('input', { name: 'satz', maxLength: M.MAX_SATZ, placeholder: 'Ein Satz dazu (freiwillig)' }),
  v.meldeFehler && h('p', { class: 'fehlertext klein' }, v.meldeFehler),
  h('div', { class: 'reihe' }, h('button', { class: 'haupt klein-knopf', type: 'submit', id: 'vorschau-melden-ok' }, 'Melden'),
    h('button', { class: 'schlicht klein-knopf', type: 'button', onclick: () => { v.melden = false; erneuereRand(); } }, 'Abbrechen')));
  return h('div', { class: 'teil', id: 'vorschau-aufgabe', 'data-kennung': a.id },
    h('div', { class: 'reihe' }, h('h3', {}, 'Zur Aufgabe'), h('code', { class: 'kennung', id: 'vorschau-kennung' }, a.id), gesperrt(a.id) && h('span', { class: 'marke schlecht' }, 'gesperrt')),
    h('p', { class: 'klein' }, l ? `${kurzname(l)} · ${l.text}` : a.lernziel, ' · ', chip(a.niveau)),
    h('p', { id: 'vorschau-loesung' }, h('b', {}, 'Lösung: '), loesungVon(a)),
    h('b', { class: 'klein' }, 'Typische Fehler'),
    fehler.length ? h('ul', { class: 'liste klein' }, fehler) : h('p', { class: 'klein' }, 'Keine hinterlegt.'),
    h('p', { class: 'klein', id: 'vorschau-klasse' }, zahlen?.bearbeitet
      ? `In der Klasse ${zahlen.bearbeitet}-mal bearbeitet, ${prozent(zahlen.quote)} im ersten Versuch richtig${zahlen.haeufigsteFalsche ? `, häufigste falsche Antwort ${zahlen.haeufigsteFalsche}` : ''}.`
      : 'In der Klasse noch nicht bearbeitet.'),
    z.meldungGesendet === a.id && h('p', { class: 'meldung warnung', id: 'meldung-gesendet' }, `Aufgabe ${a.id} gemeldet.`),
    melden || h('button', { class: 'schlicht klein-knopf', id: 'vorschau-melden-knopf', onclick: () => { v.melden = true; v.meldeFehler = null; erneuereRand(); } }, 'Aufgabe melden'));
}

function vorschauRand() {
  return h('aside', { class: 'vorschau-rand', id: 'vorschau-rand' }, vorschauAufgabe(), anspringen());
}

const neueVorschau = () => (z.vor ??= { ziel: L.STANDARD_ZIELNIVEAU, aufgabe: null, ansicht: null, randAus: false });
// Eine Aufgabe aus Auswerten in der Schülervorschau öffnen, mit Lösung und typischen Fehlern im Rand.
function inVorschau(kennung) { neueVorschau().start = kennung; z.tab = 'vorschau'; z.ansichtOffen = false; male(); window.scrollTo?.(0, 0); }
function bereichVorschau() {
  const v = neueVorschau();
  v.uebersicht = null;
  const neu = () => { v.aufgabe = null; v.melden = false; male(); };
  return h('div', {},
    h('div', { class: 'reihe vorschau-leiste' },
      h('span', {}, h('b', {}, `Probeschüler der ${z.klasse}`), h('span', { class: 'klein' }, ' · sieht, was die Kinder sehen: Aktuelles Kapitel, offene Tore, Meilensteine, Sperren. Nichts wird gespeichert.')),
      h('span', { class: 'rechts reihe' },
        h('label', { class: 'klein' }, 'Zielniveau ', h('select', { id: 'vorschau-ziel', onchange: (ev) => { v.ziel = ev.target.value; if (v.sprung) v.sprung.niveau = v.ziel; neu(); } },
          L.NIVEAUS.map((n) => h('option', { value: n, selected: v.ziel === n }, `${n} · ${L.NIVEAU_NAMEN[n]}`)))),
        h('button', { class: 'schlicht klein-knopf', id: 'vorschau-neu', title: 'Mit frischem Speicherstand und den aktuellen Einstellungen der Klasse', onclick: neu }, 'Neu starten'),
        h('button', { class: 'schlicht klein-knopf', id: 'vorschau-rand-knopf', 'aria-pressed': String(!v.randAus), onclick: (ev) => {
          v.randAus = !v.randAus; ev.target.closest('.bereich-vorschau, main')?.querySelector('.vorschau')?.classList.toggle('ohne-rand', v.randAus);
          ev.target.textContent = v.randAus ? 'Rand einblenden' : 'Rand ausblenden'; ev.target.setAttribute('aria-pressed', String(!v.randAus));
        } }, v.randAus ? 'Rand einblenden' : 'Rand ausblenden'))),
    h('div', { class: `vorschau${v.randAus ? ' ohne-rand' : ''}` }, vorschauRahmen(), vorschauRand()),
    z.schule && meldungenKarte());
}

// Version 0.81 (ADR 0067): Kurze Seite für die Vertretung und für die erste Stunde mit einer Klasse.
function ersteStundeSeite() {
  const zu = () => { z.ersteStunde = false; male(); };
  const gehe = (tab) => h('button', { class: 'link', 'data-erste-tab': tab, onclick: () => { z.ersteStunde = false; z.ansicht = 'klasse'; z.tab = tab; if (tab === 'auswerten') z.ls = { art: 'klasse' }; male(); } }, BEREICHE.find(([id]) => id === tab)[1]);
  const kap = z.pool.kapitel.find((k) => k.id === kl().einst.aktuellesKapitel);
  setTimeout(() => wurzel.querySelector('#erste-stunde-seite')?.focus());
  return h('div', { class: 'overlay', onclick: (ev) => { if (ev.target.classList.contains('overlay')) zu(); }, onkeydown: (ev) => { if (ev.key === 'Escape') zu(); } },
    h('div', { class: 'overlay-inhalt schmal erste-stunde', id: 'erste-stunde-seite', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Erste Stunde mit dieser Klasse', tabindex: -1 },
      h('div', { class: 'reihe overlay-kopf' }, h('h2', {}, `Erste Stunde mit der Klasse ${z.klasse}`), h('span', { class: 'rechts' }, h('button', { class: 'haupt', id: 'erste-stunde-zu', onclick: zu }, 'Schließen'))),
      h('p', {}, kap ? `Die Klasse arbeitet gerade am Kapitel „${kap.titel}“. ` : 'Für die Klasse ist kein Aktuelles Kapitel gewählt. ', 'Die Kinder arbeiten selbstständig im eigenen Tempo. Du musst nichts starten.'),
      h('ol', {},
        h('li', {}, h('b', {}, 'Vor der Stunde: '), 'Die Kinder brauchen ihren Code und ihre PIN. Beides steht unter ', gehe('verwalten'), ' auf der Seite „Schüler und Codes“, dort gibt es auch Kärtchen zum Ausdrucken.'),
        h('li', {}, h('b', {}, 'Während der Stunde: '), 'Bleib im Bereich ', gehe('stunde'), '. Links steht die Akut-Zone mit den Hilferufen, daneben der Klassenraum. Die Ansicht aktualisiert sich von selbst.'),
        h('li', {}, h('b', {}, 'Ein Kind ruft Hilfe: '), 'Klick auf „Ich komme“, dann sieht das Kind, dass du unterwegs bist. Danach „Erledigt“. Ein Ruf, der länger als 10 Minuten wartet, ist rot, ebenso einer, zu dem du seit 5 Minuten unterwegs bist. Wartende Rufe stehen oben.'),
        h('li', {}, h('b', {}, 'Ein Kind genauer ansehen: '), 'Klick auf den Namen. Im Fenster stehen die Notiz der Fachlehrkraft, die Aufgabe, an der das Kind gerade sitzt, und der Verlauf der Stunde. Dort kannst du auch eine kurze Nachricht schicken.'),
        h('li', {}, h('b', {}, 'Viele machen denselben Fehler: '), 'Unter den Impulsen schlägt das Dashboard eine Aufgabe für die Tafel vor. Das Tafelbild zeigt die Aufgabe und die häufigsten falschen Antworten ohne Namen.'),
        h('li', {}, h('b', {}, 'Nach der Stunde: '), 'Im Bereich ', gehe('stunde'), ' zeigt der Stundenverlauf, wer wie viel geschafft hat. Der Bereich ', gehe('auswerten'), ' zeigt, welche Lernziele sicher sind und wo es wackelt.')),
      h('p', { class: 'klein' }, 'Lass das Aktuelle Kapitel, die Tore und die Zielniveaus so, wie die Fachlehrkraft sie eingestellt hat. Alles andere kannst du gefahrlos ansehen.')));
}

// ---------- Stunde: Klassenraum und Akut-Zone ----------
const STATUS = {
  hilfe: ['Hilferuf', '✋'], blockiert: ['Blockiert', '!'], beobachten: ['Beobachten', '?'], laesstnach: ['Lässt nach', '↘'], flow: ['Im Flow', '✓'],
  arbeitet: ['Arbeitet', '›'], inaktiv: ['Inaktiv', 'z'], fehlt: ['Nicht da', '–'],
};
// Als erledigt abgehakte Rufe verschwinden sofort, auch wenn der Speicherstand des Schülers erst gleich nachzieht.
const erledigt = (code, seit) => kl().einst.hilfe[code]?.zu === seit && kl().einst.hilfe[code].status === 'erledigt';
// Version 0.119 (Lehrer-Audit 0.116, B22): Probe-Codes einer Testklasse zählen erst mit, wenn jemand damit angemeldet war.
// Vorher stehen sie nicht im Sitzplan und nicht in „heute aktiv“; unter Verwalten bleiben sie sichtbar.
const probeOhneStand = (code) => (kl().test?.probe ?? []).includes(code) && !z.staende.some((x) => x.code === code);
const alleCodes = () => Object.keys(kl().namen).filter((c) => !probeOhneStand(c)).sort((a, b) => name(a).localeCompare(name(b), 'de'));
function statusAller() {
  const m = new Map();
  for (const code of alleCodes()) {
    const stand = z.staende.find((x) => x.code === code)?.stand ?? null;
    let st = A.livestatus(stand, ziel(code), jetzt());
    if (st.status === 'hilfe' && erledigt(code, st.seit)) st = { ...st, status: 'arbeitet', text: 'Hilfe erledigt' };
    // Version 0.67 (ADR 0057): mit dem Aktuellen Kapitel fertig oder schon im nächsten Kapitel voraus.
    m.set(code, { ...st, stand, kapitel: stand ? L.kapitelMarke(z.pool, z.index, stand, L.einstellungen(kl().einst, code, z.pool)) : null });
  }
  return m;
}
const KAPITELMARKE = { fertig: ['fertig', 'Mit dem Aktuellen Kapitel fertig'], voraus: ['voraus', 'Mit dem Aktuellen Kapitel fertig und schon im nächsten Kapitel'] };

// Sitzplan: Reihenfolge der Plätze, zeilenweise. Liegt bei den Lehrerdaten.
function sitzplan() {
  const plan = (kl().sitzplan ??= { spalten: 6, plaetze: [] });
  plan.plaetze = plan.plaetze.map((c) => (c && kl().namen[c] ? c : null));
  for (const code of alleCodes()) {
    if (plan.plaetze.includes(code)) continue;
    const frei = plan.plaetze.indexOf(null);
    if (frei >= 0) plan.plaetze[frei] = code; else plan.plaetze.push(code);
  }
  return plan;
}
function sitzplanKarte(status) {
  const plan = sitzplan(), bearbeiten = z.sitzplanOffen;
  let plaetze = [...plan.plaetze];
  while (plaetze.length && plaetze.at(-1) === null) plaetze.pop();
  if (bearbeiten) { const voll = (Math.ceil(plaetze.length / plan.spalten) + 1) * plan.spalten; while (plaetze.length < voll) plaetze.push(null); }
  const tausche = async (i) => {
    if (z.sitzGewaehlt === null) { if (plaetze[i]) { z.sitzGewaehlt = i; male(); } return; }
    [plaetze[i], plaetze[z.sitzGewaehlt]] = [plaetze[z.sitzGewaehlt], plaetze[i]];
    plan.plaetze = plaetze; z.sitzGewaehlt = null;
    await speichereDaten(); male();
  };
  const zaehler = {};
  for (const st of status.values()) zaehler[st.status] = (zaehler[st.status] ?? 0) + 1;
  const fertig = [...status.values()].filter((st) => st.kapitel === 'fertig' || st.kapitel === 'voraus').length;
  return h('section', { class: 'karte' },
    h('div', { class: 'reihe' }, h('h2', {}, 'Klassenraum'),
      h('span', { class: 'legende' }, Object.entries(STATUS).filter(([id]) => zaehler[id]).map(([id, [titel, zeichen]]) => h('span', { class: `punkt ${id}` }, h('i', {}, zeichen), `${zaehler[id]} ${titel}`)),
        // Version 0.112: Wie viele Kinder mit dem Aktuellen Kapitel fertig sind, steht gleich oben (Schüler-Audit 8 bis 10, S034).
        // Version 0.119: kurz „★ N fertig“, damit die Legende bei 1366 px in einer Zeile bleibt (Lehrer-Audit 0.116, B11).
        fertig > 0 && h('span', { class: 'punkt kapitel-fertig', id: 'zaehler-fertig', title: `${fertig} mit dem Aktuellen Kapitel fertig oder schon im nächsten Kapitel` }, h('i', {}, '★'), `${fertig} fertig`)),
      h('span', { class: 'rechts reihe' }, jetztUmschalter(),
        bearbeiten && h('label', {}, 'Plätze pro Reihe ', h('select', { id: 'spalten', onchange: async (ev) => { plan.spalten = Number(ev.target.value); await speichereDaten(); male(); } },
          [3, 4, 5, 6, 7, 8].map((n) => h('option', { value: n, selected: n === plan.spalten }, n)))),
        h('button', { class: 'schlicht', id: 'sitzplan-bearbeiten', onclick: () => { z.sitzplanOffen = !bearbeiten; z.sitzGewaehlt = null; male(); } }, bearbeiten ? 'Fertig' : 'Sitzplan ändern'))),
    bearbeiten && h('p', { class: 'klein' }, 'Tippe erst auf einen Schüler und dann auf den Platz, an dem er sitzt. Die beiden Plätze werden getauscht.'),
    h('div', { class: `sitzplan ${bearbeiten ? 'bearbeiten' : ''}`, style: `grid-template-columns: repeat(${plan.spalten}, minmax(0, 1fr))` }, plaetze.map((code, i) => {
      if (!code) return bearbeiten ? h('button', { class: 'platz leer', 'data-platz': i, 'aria-label': 'Leerer Platz', onclick: () => tausche(i) }) : h('span', { class: 'platz leer' });
      const st = status.get(code), [titel, zeichen] = STATUS[st.status];
      return h('button', { class: `platz ${st.status}${z.sitzGewaehlt === i ? ' gewaehlt' : ''}`, 'data-platz': i, 'data-schueler': code, title: `${titel}: ${st.text}`,
        onclick: () => { if (bearbeiten) tausche(i); else { z.overlay = code; male(); } } },
        h('span', { class: 'zeichen', 'aria-hidden': 'true' }, zeichen), h('b', {}, name(code)), h('span', { class: 'was' }, st.text),
        st.kapitel && h('span', { class: `kapitelmarke ${st.kapitel}`, 'data-kapitelmarke': st.kapitel, title: KAPITELMARKE[st.kapitel][1] }, KAPITELMARKE[st.kapitel][0]),
        st.stand && aufgabenreihe(st.stand));
    })));
}

// Aufgaben von heute auf der Kachel (ADR 0053): Anzahl und die letzten acht als Kästchen mit dem Buchstaben der Niveaustufe.
// Grün und ein Haken heißt gelöst, rot und ein Punkt darunter heißt nicht gelöst, damit die Farbe nie allein trägt.
const AUFGABEN_AUF_KACHEL = 8;
function aufgabenreihe(stand) {
  const heute = A.heutigeAufgaben(stand, jetzt());
  const letzte = heute.slice(-AUFGABEN_AUF_KACHEL);
  return h('span', { class: 'unten' }, h('span', { class: 'heute', title: heute.length === 1 ? 'heute 1 Aufgabe' : `heute ${heute.length} Aufgaben` }, `heute ${heute.length}`),
    letzte.length > 0 && h('span', { class: 'aufgabenreihe', role: 'img', 'aria-label': `Letzte Aufgaben: ${letzte.map((x) => `${x.niveau} ${x.richtig ? 'gelöst' : 'nicht gelöst'}`).join(', ')}` },
      letzte.map((x) => h('i', { class: x.richtig ? 'richtig' : 'falsch', title: `${uhr(x.t)} · ${L.NIVEAU_NAMEN[x.niveau] ?? x.niveau} · ${x.richtig ? 'gelöst' : 'nicht gelöst'}` }, x.niveau))));
}
const anteilText = (q) => String(Math.round(q * 50) / 10).replace('.', ',');

function nachrichtFeld(code, ort = 'akut') {
  const sende = (text) => { if (text.trim()) aendere((k) => { k.einst.nachrichten[code] = { t: jetzt(), text: text.trim().slice(0, 200) }; }); };
  const eingabe = h('input', { type: 'text', placeholder: 'Eigene Nachricht', maxLength: 200, 'data-nachricht': code, 'data-ort': ort });
  const letzte = kl().einst.nachrichten[code];
  const gelesen = letzte && z.staende.find((x) => x.code === code)?.stand.gelesen === letzte.t;
  return h('details', { class: 'nachricht', 'data-nachricht-feld': `${ort}|${code}` }, h('summary', {}, 'Nachricht senden', letzte && h('span', { class: `marke ${gelesen ? 'gut' : 'warn'}` }, gelesen ? 'gelesen' : 'gesendet, noch nicht gelesen')),
    letzte && h('p', { class: 'klein' }, `Zuletzt um ${uhr(letzte.t)} Uhr: „${letzte.text}“`),
    h('div', { class: 'reihe' }, ['Schau dir das Beispiel-Kärtchen an.', 'Lies die Aufgabe noch einmal genau.', 'Komm bitte zu mir nach vorn.'].map((t) => h('button', { class: 'schlicht', onclick: () => sende(t) }, t))),
    h('div', { class: 'reihe' }, eingabe, h('button', { class: 'haupt', 'data-sende': code, onclick: () => sende(eingabe.value) }, 'Senden')));
}

// ---------- Sonderauftrag (ADR 0021) ----------
// Im Schülerprofil: ein Lernziel (Vorschlag: die schwächsten und ihre Voraussetzungen), eine Niveaustufe, 3 bis 5 Aufgaben.
const SATZ_VORLAGEN = ['Das schaffst du!', 'Damit kommst du bei deinem Lernziel weiter.', 'Eine kleine Herausforderung für dich.'];
const SA_STATUS = { gesendet: ['gesendet, noch nicht geöffnet', 'warn'], geoeffnet: ['geöffnet', 'warn'], erledigt: ['erledigt', 'gut'] };
function sonderauftragFeld(code) {
  const stand = z.staende.find((x) => x.code === code)?.stand ?? L.neuerSpeicherstand(code, z.klasse, jetzt());
  const auftrag = kl().einst.sonderauftraege?.[code] ?? null;
  const st = A.sonderauftragStand(stand, auftrag);
  const offen = st && st.status !== 'erledigt';
  const zieh = () => aendere((k) => { delete k.einst.sonderauftraege[code]; });
  const statusZeile = st && h('div', { class: 'sa-stand', id: 'sonderauftrag-stand' },
    h('p', {}, h('b', {}, 'Sonderauftrag: '), `${lernzieltext(auftrag.lernziel)}, Niveau ${auftrag.niveau}, ${auftrag.aufgaben.length} Aufgaben, Belohnung ${L.sonderauftragBelohnung(auftrag.belohnung)} Münzen, verschickt um ${uhr(auftrag.t)} Uhr. `,
      h('span', { class: `marke ${SA_STATUS[st.status][1]}` }, SA_STATUS[st.status][0]),
      st.status === 'geoeffnet' && ` ${st.erledigt} von ${st.gesamt} bearbeitet`,
      st.status === 'erledigt' && ` ${st.richtig} von ${st.gesamt} richtig`),
    st.fehlvorstellungen.length > 0 && h('p', { class: 'klein' }, `Typische Fehler dabei: ${st.fehlvorstellungen.map((f) => z.pool.fehlvorstellungen[f]?.beschreibung ?? f).join('; ')}`),
    offen && h('button', { class: 'schlicht', 'data-sa-zurueck': code, onclick: zieh }, 'Zurückziehen'));
  if (offen) return h('div', { class: 'sonderauftrag' }, statusZeile);
  // Zusammenstellen. Der Entwurf bleibt beim Neuzeichnen erhalten.
  const ziel = kl().einst.zielniveaus[code] ?? L.STANDARD_ZIELNIVEAU;
  // Lehrer-Audit 0.116 (B07, B08): Vorschlag aus dem Aktuellen Kapitel, fördern oder fordern.
  const vorschlag = A.sonderauftragVorschlag(stand, z.pool, z.index, kl().einst.aktuellesKapitel, ziel);
  const schwach = vorschlag.lernziele;
  const vor = vorschlag.art === 'foerdern' ? A.voraussetzungenVon(z.index, schwach).filter((id) => !vorschlag.aeltere.includes(id)) : [];
  if (z.sa?.code !== code) {
    z.sa = { code, offen: false, lernziel: schwach[0] ?? null, niveau: vorschlag.niveau, anzahl: 4, satz: '', aufgaben: null };
  }
  const sa = z.sa;
  const neu = () => { sa.aufgaben = null; male(); };
  const auswahl = sa.lernziel ? A.sonderauftragAufgaben(z.index, stand, sa.lernziel, sa.niveau, sa.anzahl) : null;
  if (auswahl && !sa.aufgaben) sa.aufgaben = auswahl.aufgaben;
  const alle = A.lernzieleMitAufgaben(z.pool, z.index);
  const tausche = (i) => {
    const frei = auswahl.vorrat.filter((id) => !sa.aufgaben.includes(id));
    if (!frei.length) return;
    sa.aufgaben = sa.aufgaben.map((id, j) => (j === i ? frei[0] : id));
    male();
  };
  const sende = () => {
    if (!sa.lernziel || !sa.aufgaben?.length) return;
    const t = jetzt();
    const eintrag = { id: t, t, lernziel: sa.lernziel, niveau: sa.niveau, aufgaben: [...sa.aufgaben], belohnung: L.sonderauftragBelohnung(kl().einst.sonderauftragBelohnung), ...(sa.satz.trim() && { satz: sa.satz.trim().slice(0, 200) }) };
    z.sa = null;
    aendere((k) => { (k.einst.sonderauftraege ??= {})[code] = eintrag; });
  };
  const option = (id, mark) => h('option', { value: id, selected: sa.lernziel === id }, `${mark}${lernzieltext(id)}`);
  return h('div', { class: 'sonderauftrag' }, statusZeile,
    h('details', { class: 'sonderauftrag', open: sa.offen, ontoggle: (ev) => { sa.offen = ev.target.open; } },
      h('summary', {}, st ? 'Neuen Sonderauftrag schicken' : 'Sonderauftrag schicken'),
      h('p', { class: 'klein' }, `3 bis 5 Aufgaben als Brief. Sind alle Aufgaben bearbeitet und mindestens die Hälfte richtig, gibt es ${L.sonderauftragBelohnung(kl().einst.sonderauftragBelohnung)} Münzen dazu. Die Belohnung stellst du unter Verwalten › Spielregeln ein.`),
      h('div', { class: 'reihe' },
        h('label', {}, 'Lernziel ', h('select', { 'data-sa-lernziel': code, onchange: (ev) => { sa.lernziel = ev.target.value || null; neu(); } },
          !sa.lernziel && h('option', { value: '' }, 'bitte wählen'),
          schwach.length > 0 && h('optgroup', { label: vorschlag.art === 'foerdern' ? 'Vorschlag: braucht hier Hilfe (Aktuelles Kapitel)' : `Vorschlag: eine Stufe höher, Niveau ${vorschlag.niveau} (Aktuelles Kapitel)` }, schwach.map((id) => option(id, ''))),
          vor.length > 0 && h('optgroup', { label: 'Voraussetzungen dazu' }, vor.map((id) => option(id, ''))),
          vorschlag.aeltere.length > 0 && h('optgroup', { label: 'Ältere Lücken' }, vorschlag.aeltere.filter((id) => !schwach.includes(id) && !vor.includes(id)).map((id) => option(id, ''))),
          // Die übrigen Lernziele nach Kapiteln, das Aktuelle Kapitel zuerst.
          [...z.pool.kapitel].sort((a, b) => (b.id === kl().einst.aktuellesKapitel) - (a.id === kl().einst.aktuellesKapitel)).map((k) => {
            const rest = alle.filter((l) => l.kapitel === k.id && !schwach.includes(l.id) && !vor.includes(l.id) && !vorschlag.aeltere.includes(l.id));
            return rest.length > 0 && h('optgroup', { label: kapitelTitel(k.id) }, rest.map((l) => option(l.id, `${l.milestone}: `)));
          }))),
        h('label', {}, 'Niveau ', h('select', { 'data-sa-niveau': code, onchange: (ev) => { sa.niveau = ev.target.value; neu(); } },
          L.NIVEAUS.map((n) => h('option', { value: n, selected: sa.niveau === n }, `${n}${n === ziel ? ' (Zielniveau)' : ''}`)))),
        h('label', {}, 'Aufgaben ', h('select', { 'data-sa-anzahl': code, onchange: (ev) => { sa.anzahl = Number(ev.target.value); neu(); } },
          [3, 4, 5].map((n) => h('option', { value: n, selected: sa.anzahl === n }, n))))),
      // Version 0.119 (Nachprüfung): Wer im Aktuellen Kapitel schon alles eine Stufe höher kann, liest das auch so.
      h('p', { class: 'klein', id: 'sa-vorschlag' }, !schwach.length ? (vorschlag.art === 'fordern'
        ? `${name(code).split(' ')[0]} hat im Aktuellen Kapitel alles auch auf Niveau ${vorschlag.niveau} geschafft. ${vorschlag.aeltere.length ? 'Unter „Ältere Lücken“ stehen Lernziele aus früheren Kapiteln. Sonst wähle' : 'Wähle'} ein Lernziel aus der Liste, oder biete die Rolle als Lernbegleiter an.`
        : 'Im Aktuellen Kapitel gibt es nichts vorzuschlagen. Wähle ein Lernziel aus der Liste.')
        : vorschlag.art === 'foerdern' ? 'Vorgeschlagen: das Lernziel im Aktuellen Kapitel, bei dem gerade am meisten Hilfe nötig ist.'
          : `Keine Schwäche im Aktuellen Kapitel. Vorgeschlagen: ein Lernziel des Kapitels auf Niveau ${vorschlag.niveau}, eine Stufe über dem Zielniveau.`),
      auswahl && auswahl.ungeloest < sa.anzahl && h('p', { class: 'klein warnhinweis', id: 'sa-knapp' },
        `Auf Niveau ${sa.niveau} hat ${name(code)} nur ${auswahl.ungeloest} ungelöste Aufgaben zu diesem Lernziel, der Rest wurde schon einmal gelöst und bringt nur 1 Münze.`,
        auswahl.nachbar && [' ', h('button', { class: 'link', 'data-sa-nachbar': auswahl.nachbar, onclick: () => { sa.niveau = auswahl.nachbar; neu(); } }, `Niveau ${auswahl.nachbar} hat genug.`)]),
      sa.aufgaben?.length > 0 && h('ol', { class: 'sa-aufgaben' }, sa.aufgaben.map((id, i) => h('li', {}, h('span', {}, aufgabentext(id)),
        auswahl.vorrat.length > sa.aufgaben.length && h('button', { class: 'schlicht', 'data-sa-tausche': i, onclick: () => tausche(i) }, 'Tauschen')))),
      h('div', { class: 'reihe' }, SATZ_VORLAGEN.map((t) => h('button', { class: `schlicht${sa.satz === t ? ' aktiv' : ''}`, onclick: () => { sa.satz = sa.satz === t ? '' : t; male(); } }, t))),
      h('div', { class: 'reihe' },
        h('input', { type: 'text', placeholder: 'Eigener Satz (freiwillig)', maxLength: 200, value: sa.satz, 'data-sa-satz': code, oninput: (ev) => { sa.satz = ev.target.value; } }),
        h('button', { class: 'haupt', 'data-sa-senden': code, disabled: !sa.aufgaben?.length, onclick: sende }, 'Sonderauftrag schicken'))));
}

// Version 0.81 (ADR 0067): Unter Last bleibt die Akut-Zone lesbar. Ab AKUT_EINZEILIG Einträgen ist jede Karte eine Zeile
// und klappt auf; „Ich komme“ bleibt in der Zeile. Rufe zur selben Aufgabe stehen zusammen, ein Ruf über
// RUF_LANG_MINUTEN Minuten ist rot und steht oben.
// Version 0.119 (ADR 0101): Wartende Rufe stehen vor denen, zu denen die Lehrkraft schon unterwegs ist. Wer nach
// UNTERWEGS_MINUTEN immer noch „unterwegs“ hat, rückt wieder nach oben und ist rot hervorgehoben.
const AKUT_EINZEILIG = 4, RUF_LANG_MINUTEN = 10, UNTERWEGS_MINUTEN = 5;
const unterwegsSeit = (code, st) => {
  const h0 = kl().einst.hilfe[code];
  if (st.status !== 'hilfe' || h0?.zu !== st.seit || h0.status !== 'unterwegs') return null;
  return h0.um ? Math.max(0, Math.floor((Date.parse(jetzt()) - Date.parse(h0.um)) / 60000)) : 0;
};
function akutZone(status) {
  const rang = ([code, st]) => {
    if (st.status !== 'hilfe') return 2;
    const u = unterwegsSeit(code, st);
    return u === null || u >= UNTERWEGS_MINUTEN ? 0 : 1;
  };
  const akut = [...status].filter(([code, st]) => st.status === 'hilfe' || (st.status === 'blockiert' && !z.gesehen.has(`${code}|${st.seit}`)))
    .sort((a, b) => rang(a) - rang(b) || (a[1].seit < b[1].seit ? -1 : 1));
  // Rufe zur selben Aufgabe rücken zum ältesten Ruf dieser Aufgabe auf.
  const jeAufgabe = new Map();
  for (const e of akut) if (e[1].status === 'hilfe' && e[1].aufgabe) jeAufgabe.set(e[1].aufgabe, [...(jeAufgabe.get(e[1].aufgabe) ?? []), e]);
  const gereiht = [], drin = new Set();
  for (const e of akut) {
    if (drin.has(e[0])) continue;
    const gruppe = e[1].status === 'hilfe' && e[1].aufgabe ? jeAufgabe.get(e[1].aufgabe) : [e];
    for (const g of gruppe) { gereiht.push([...g, gruppe.length > 1 ? gruppe : null]); drin.add(g[0]); }
  }
  const einzeilig = akut.length >= AKUT_EINZEILIG;
  const karte = ([code, st, gruppe]) => {
    const ruf = st.status === 'hilfe';
    const seitUnterwegs = unterwegsSeit(code, st);
    const unterwegs = seitUnterwegs !== null;
    const zulange = unterwegs && seitUnterwegs >= UNTERWEGS_MINUTEN;
    const lang = ruf && ((!unterwegs && st.minuten >= RUF_LANG_MINUTEN) || zulange);
    const lz = z.index.aufgabe.get(st.aufgabe)?.lernziel;
    const helfer = A.lernbegleiter(z.staende, lz, kl().einst.zielniveaus, jetzt(), code);
    const offen = !einzeilig || z.akutOffen.has(code);
    const erster = gruppe && gruppe[0][0] === code;
    return [erster && h('li', { class: 'ruf-gruppe', 'data-ruf-gruppe': st.aufgabe }, h('b', {}, `${gruppe.length} Hilferufe zur selben Aufgabe: `), aufgabentext(st.aufgabe), ' ', kennungMitMelden(st.aufgabe)),
      h('li', { class: `${ruf ? 'ruf' : 'blockiert'}${unterwegs ? ' unterwegs' : ''}${lang ? ' lang' : ''}${gruppe ? ' in-gruppe' : ''}`, 'data-akut': code },
        h('div', { class: 'akut-zeile' }, h('button', { class: 'link', title: name(code), onclick: () => { z.overlay = code; male(); } }, name(code)),
          h('span', { class: `marke ${ruf ? (lang ? 'schlecht' : 'warn') : 'schlecht'}` }, ruf ? (einzeilig ? `${st.minuten} min` : `Hilferuf seit ${st.minuten} min`) : st.text),
          zulange && h('span', { class: 'marke schlecht', 'data-unterwegs-lang': code }, `unterwegs seit ${seitUnterwegs} min`),
          ruf && st.anlass && L.HILFERUF_GRUENDE[st.anlass] && h('span', { class: `marke hilfegrund grund-${st.anlass}`, 'data-hilfegrund': st.anlass, title: L.HILFERUF_GRUENDE[st.anlass].kurz }, `${L.HILFERUF_GRUENDE[st.anlass].zeichen} ${L.HILFERUF_GRUENDE[st.anlass].kurz}`),
          h('span', { class: 'rechts reihe' },
            ruf && !unterwegs && h('button', { class: 'haupt', 'data-komme': code, onclick: () => aendere((k) => { k.einst.hilfe[code] = { zu: st.seit, status: 'unterwegs', um: jetzt() }; }) }, 'Ich komme'),
            ruf && h('button', { class: 'schlicht', 'data-erledigt': code, onclick: () => aendere((k) => { k.einst.hilfe[code] = { zu: st.seit, status: 'erledigt' }; }) }, 'Erledigt'),
            !ruf && h('button', { class: 'schlicht', 'data-kuemmere': code, onclick: () => { merkeGesehen(`${code}|${st.seit}`); male(); } }, 'Ich kümmere mich'),
            einzeilig && h('button', { class: 'schlicht', 'data-akut-mehr': code, 'aria-expanded': String(offen), onclick: () => { if (offen) z.akutOffen.delete(code); else z.akutOffen.add(code); male(); }, 'aria-label': offen ? `Weniger zu ${name(code)}` : `Mehr zu ${name(code)}`, title: offen ? 'Weniger' : 'Mehr: Aufgabe, Helfer, Nachricht' }, offen ? '▴' : '▾'))),
        offen && [
          st.aufgabe && !gruppe && h('div', {}, aufgabentext(st.aufgabe), ' ', kennungMitMelden(st.aufgabe)),
          st.kontext && h('div', { class: 'klein' }, st.kontext),
          helfer.length > 0 && h('div', { class: 'klein' }, `Könnte helfen: ${helfer.map(name).join(', ')}`),
          ruf && st.anlass === 'falsch' && st.aufgabe && z.schule && h('div', { class: 'reihe' }, h('button', { class: 'schlicht', 'data-ruf-melden': code, onclick: () => { z.melden = { kennung: st.aufgabe, art: '', satz: 'Aus einem Hilferuf: Ein Schüler hält die Aufgabe für falsch.' }; male(); } }, 'Als Aufgabenmeldung übernehmen')),
          nachrichtFeld(code)])];
  };
  return h('section', { class: 'karte akut-zone' },
    h('h2', {}, `Akut-Zone (${akut.length})`),
    akut.length === 0 ? h('p', { class: 'klein' }, 'Gerade braucht niemand Hilfe.') : h('ol', { class: `schlange${einzeilig ? ' einzeilig' : ''}` }, gereiht.map(karte)),
    abgelaufenZeile());
}
// Version 0.68 (ADR 0057): Hilferufe von gestern stehen nicht mehr in der Schlange, die Lehrkraft sieht sie aber noch.
function abgelaufenZeile() {
  const alte = A.abgelaufeneHilferufe(z.staende, jetzt());
  if (!alte.length) return null;
  const tag = (t) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' });
  return h('p', { class: 'klein abgelaufen', id: 'hilferufe-abgelaufen' }, h('b', {}, 'Abgelaufene Hilferufe: '),
    alte.map((r, i) => [i > 0 && ', ', h('button', { class: 'link', 'data-abgelaufen': r.code, onclick: () => { z.overlay = r.code; male(); } }, name(r.code)),
      ` (vom ${tag(r.seit)}${r.anlass && L.HILFERUF_GRUENDE[r.anlass] ? `, ${L.HILFERUF_GRUENDE[r.anlass].kurz}` : ''})`]),
    '. Ein Hilferuf gilt für den Tag.');
}

// Lehrer-Audit 0.116 (B02): „Gesehen“ und „Ich kümmere mich“ stehen in den Lehrerdaten, je Klasse mit dem Tag.
// So überstehen sie Neuladen und Klassenwechsel. Nach GESEHEN_TAGE Tagen fallen sie weg.
const GESEHEN_TAGE = 14;
function merkeGesehen(...schluessel) {
  const je = ((z.daten.gesehen ??= {})[z.klasse] ??= {});
  const heute = jetzt().slice(0, 10), grenze = new Date(Date.now() - GESEHEN_TAGE * 86400000).toISOString().slice(0, 10);
  for (const k of schluessel) { z.gesehen.add(k); je[k] = heute; }
  for (const [k, tag] of Object.entries(je)) if (tag < grenze) delete je[k];
  speichereLehrer().catch(() => {});
}
const gesehenDerKlasse = (klasse) => new Set(Object.keys(z.daten?.gesehen?.[klasse] ?? {}));
function impulse() {
  const gesehen = (schluessel) => h('button', { class: 'schlicht', onclick: () => { merkeGesehen(schluessel); male(); } }, 'Gesehen');
  const karten = [];
  for (const x of A.klasseHaengt(z.staende, z.index, 3, jetzt())) {
    if (z.gesehen.has(`lz|${x.lernziel}`)) continue;
    karten.push(h('li', {}, h('span', {}, h('b', {}, 'Mini-Workshop: '), `${x.codes.length} Schüler kommen hier gerade nicht weiter: ${lernzieltext(x.lernziel)} (${x.codes.map(name).join(', ')})`), gesehen(`lz|${x.lernziel}`)));
  }
  for (const x of A.fehlerHaeufung(z.staende, jetzt())) {
    if (z.gesehen.has(`fv|${x.fehlvorstellung}`)) continue;
    const tafel = A.tafelAufgabe(z.staende, x.fehlvorstellung, jetzt());
    karten.push(h('li', {}, h('span', {}, h('b', {}, 'Mini-Workshop: '), `${x.codes.length} Schüler machen denselben Fehler. ${z.pool.fehlvorstellungen[x.fehlvorstellung]?.beschreibung ?? x.fehlvorstellung} (${x.codes.map(name).join(', ')})`),
      tafel && h('button', { class: 'haupt', 'data-tafelbild': tafel, onclick: () => { z.tafel = { aufgabe: tafel }; male(); } }, 'Tafelbild zeigen'),
      gesehen(`fv|${x.fehlvorstellung}`)));
  }
  // Brücke (ADR 0014): wackelig in dieser Stunde, und eine Voraussetzung sitzt noch nicht.
  for (const x of A.brueckenImpulse(angemeldet(), z.index, jetzt())) {
    const schluessel = `bruecke|${x.code}|${x.lernziel}`;
    if (z.gesehen.has(schluessel)) continue;
    const zustand = { offen: 'nicht begonnen', begonnen: 'begonnen', wackelig: 'wackelig', aufzufrischen: 'aufzufrischen', unterziel: 'unter dem Ziel geschafft' };
    karten.push(h('li', { 'data-bruecke': x.code }, h('span', {}, h('b', {}, 'Brücke: '), `${name(x.code)} ist wackelig bei ${lesbar(x.lernziel)}. Voraussetzung: ${x.voraussetzungen.map((v) => `${lesbar(v.id)} (${zustand[v.zustand]})`).join(', ')}. `,
      x.genommen ? 'Die Brücke wurde schon gegangen. Ein kurzes Gespräch lohnt sich.' : 'Das Dashboard bietet dazu eine Brücke an. Ein Hinweis von dir kann helfen, sie zu nehmen.'),
    gesehen(schluessel)));
  }
  // Grundlage (ADR 0015): zum zweiten Mal von G auf die Grundlage zurückgefallen.
  for (const x of A.grundlagenHinweise(z.staende, z.index)) {
    const schluessel = `grundlage|${x.code}|${x.lernziel}|${x.mal}`;
    if (z.gesehen.has(schluessel)) continue;
    karten.push(h('li', { 'data-grundlage': x.code }, h('span', {}, h('b', {}, 'Grundlage: '), `${name(x.code)} übt bei ${lesbar(x.lernziel)} zum ${x.mal}. Mal die Grundlage${x.aktiv ? '' : ' und ist inzwischen zurück auf G'}. `,
      x.baustein ? `Baustein: ${x.baustein}. ` : '', 'Ein kurzes Gespräch oder Material zum Anfassen kann jetzt helfen.'),
    gesehen(schluessel)));
  }
  // Unter dem Ziel (ADR 0052): zum zweiten Mal nur unter dem Zielniveau geschafft. Die Führung schlägt das Lernziel nicht mehr vor.
  for (const { code, stand } of angemeldet()) {
    for (const [lz, u] of Object.entries(stand.unterZiel ?? {})) {
      if (u.mal < L.UNTER_ZIEL_HOECHSTENS || stand.lernziele[lz]) continue;
      const schluessel = `unterziel|${code}|${lz}`;
      if (z.gesehen.has(schluessel)) continue;
      karten.push(h('li', { 'data-unterziel': code }, h('span', {}, h('b', {}, 'Unter dem Ziel: '), `${name(code)} hat ${lesbar(lz)} zum ${u.mal}. Mal nur auf ${L.NIVEAU_NAMEN[u.niveau] ?? u.niveau} geschafft (Ziel ${ziel(code)}). `,
        'Die Aufgabenführung schlägt das Lernziel nicht mehr vor. Ob ein Gespräch, ein Sonderauftrag oder ein anderes Zielniveau hilft, entscheidest du.'), gesehen(schluessel)));
    }
  }
  // Lässt nach (ADR 0016): Ob eine Pause, ein Wechsel oder ein Gespräch hilft, entscheidet die Lehrkraft.
  for (const { code, stand } of angemeldet()) {
    const x = A.laesstNach(stand, jetzt());
    if (!x) continue;
    const schluessel = `nach|${code}|${x.anzahl}`;
    if (z.gesehen.has(schluessel)) continue;
    karten.push(h('li', { 'data-laesst-nach': code }, h('span', {}, h('b', {}, 'Lässt nach: '), `${name(code)} hat in den letzten zwei Wegstücken ${x.letzte.map((w) => `${w.richtig} von ${w.gesamt}`).join(' und ')} gelöst, vorher im Schnitt ${anteilText(x.schnitt)} von 5. `,
      'Vielleicht hilft eine kurze Pause, ein anderes Lernziel oder ein Gespräch.'), gesehen(schluessel)));
  }
  // Sonderauftrag erledigt (ADR 0021).
  for (const { code, stand } of z.staende) {
    const auftrag = kl().einst.sonderauftraege?.[code];
    const st = kl().namen[code] && A.sonderauftragStand(stand, auftrag);
    if (st?.status !== 'erledigt') continue;
    const schluessel = `sa|${code}|${auftrag.id}`;
    if (z.gesehen.has(schluessel)) continue;
    karten.push(h('li', { class: 'gut', 'data-sa-erledigt': code }, h('span', {}, h('b', {}, 'Sonderauftrag erledigt: '), `${name(code)} hat ${st.richtig} von ${st.gesamt} Aufgaben zu ${lesbar(auftrag.lernziel)} richtig gelöst.`),
      h('button', { class: 'schlicht', onclick: () => { z.overlay = code; male(); } }, 'Ansehen'), gesehen(schluessel)));
  }
  // Kapitel fertig (ADR 0057): Wer alle Pflicht-Meilensteine des Aktuellen Kapitels geschafft hat, bekommt keine neuen Aufgaben mehr daraus.
  {
    const fertig = z.staende.filter(({ code, stand }) => kl().namen[code] && L.kapitelMarke(z.pool, z.index, stand, L.einstellungen(kl().einst, code, z.pool)));
    const kap = z.pool.kapitel.findIndex((k) => k.id === kl().einst.aktuellesKapitel);
    const schluessel = `kapfertig|${kl().einst.aktuellesKapitel}|${fertig.length}`;
    if (fertig.length && kap >= 0 && !z.gesehen.has(schluessel)) {
      const voraus = kl().einst.vorausarbeiten !== false, naechstes = z.pool.kapitel[kap + 1];
      const geht = voraus && naechstes && naechstes.unterkapitel.some((u) => u.lernziele.some((l) => z.index.lernzielMitAufgaben.has(l.id)));
      const ausgelassen = A.ausgelasseneMeilensteine(fertig, z.pool.kapitel[kap], kl().einst.zielniveaus);
      karten.push(h('li', { class: 'gut', id: 'impuls-kapitel-fertig' }, h('span', {}, h('b', {}, 'Kapitel fertig: '),
        `${fertig.length === 1 ? '1 Kind ist' : `${fertig.length} Kinder sind`} mit Kapitel ${kap + 1} fertig (${fertig.map((x) => name(x.code)).join(', ')}). `,
        // Version 0.119 (B19): Ist das Tor zum nächsten Kapitel für die Klasse schon offen, ist das kein Vorausarbeiten mehr.
        geht && L.toreDerKlasse(kl().einst, z.pool).has(naechstes.id) ? `Sie können in Kapitel ${kap + 2} weiterarbeiten.`
          : geht ? `Sie dürfen in Kapitel ${kap + 2} vorausarbeiten.` : voraus ? 'Im nächsten Kapitel gibt es noch keine Aufgaben. Ein Sonderauftrag oder die Rolle als Lernbegleiter passt jetzt.'
          : 'Vorausarbeiten ist ausgeschaltet. Sie bekommen Rückblick, offene Lernziele und höhere Kronen angeboten.',
        // Version 0.80 (ADR 0067): ehrlich sagen, welcher Meilenstein für das Zielniveau nicht Pflicht war und unbearbeitet blieb.
        ...ausgelassen.map((x) => h('span', { class: 'klein', 'data-ausgelassen': x.id }, ` Nicht bearbeitet, weil erst ab ${L.KRONEN[x.pflicht]} Pflicht: „${x.titel}“ (${x.codes.map(name).join(', ')}).`))), gesehen(schluessel)));
    }
  }
  // Lehrer-Audit 0.116 (B02): Schnellläufer stehen zusammen in einer Sammelkarte, nur mit Meilensteinen des Aktuellen Kapitels,
  // je Kind eine Zeile (der zuletzt gemeisterte Meilenstein). Vorher gab es eine Karte je Kind und Meilenstein, bis zu 105 in einer Stunde.
  {
    const jeKind = new Map();
    for (const x of A.schnelllaeufer(z.staende, z.pool, z.index, kl().einst.zielniveaus, jetzt(), kl().einst.aktuellesKapitel)) {
      if (!kl().namen[x.code] || z.gesehen.has(`fertig|${x.code}|${x.milestone}|${x.zielniveau}`)) continue;
      const da = jeKind.get(x.code);
      jeKind.set(x.code, { ...x, alle: [...(da?.alle ?? []), x], ...(da && da.fertig > x.fertig && { titel: da.titel, fertig: da.fertig }) });
    }
    const kinder = [...jeKind.values()].sort((a, b) => name(a.code).localeCompare(name(b.code), 'de'));
    if (kinder.length) {
      const schluessel = kinder.flatMap((x) => x.alle.map((y) => `fertig|${y.code}|${y.milestone}|${y.zielniveau}`));
      const offen = z.schnellOffen ?? kinder.length <= 3;
      karten.push(h('li', { class: 'gut sammelkarte', id: 'impuls-schnelllaeufer' },
        h('details', { open: offen, ontoggle: (ev) => { z.schnellOffen = ev.target.open; } },
          h('summary', {}, h('b', {}, 'Schnellläufer: '), `${kinder.length === 1 ? '1 Kind hat' : `${kinder.length} Kinder haben`} in dieser Stunde einen Meilenstein im Kapitel gemeistert.`),
          h('ul', { class: 'schnell-liste' }, kinder.map((x) => h('li', { 'data-schnell': x.code },
            h('span', {}, h('b', {}, name(x.code)), ` „${x.titel}“${x.alle.length > 1 ? ` und ${x.alle.length - 1} weitere` : ''}, Zielniveau ${x.zielniveau}.`, x.naechstes ? '' : ' Knobelaufgabe oder Lernbegleiter?'),
            x.naechstes && h('button', { class: 'schlicht', 'data-anheben': x.code, onclick: () => aendere((k) => { k.einst.zielniveaus[x.code] = x.naechstes; }) }, `Zielniveau auf ${x.naechstes} anheben`))))),
        h('button', { class: 'schlicht', id: 'schnell-gesehen', onclick: () => { merkeGesehen(...schluessel); male(); } }, 'Gesehen')));
    }
  }
  for (const x of A.unterschaetzer(angemeldet(), z.pool, kl().einst.zielniveaus)) {
    const schluessel = `unter|${x.code}|${x.meilensteine.join(',')}`;
    if (z.gesehen.has(schluessel) || !x.naechstes) continue;
    karten.push(h('li', { class: 'gut' }, h('span', {}, h('b', {}, 'Selbsteinschätzung: '), `${name(x.code)} hat sich an den letzten ${x.meilensteine.length} Meilensteinen unterschätzt und jedes Mal ein höheres Niveau geschafft als gewählt.`),
      h('button', { class: 'haupt', 'data-anheben': x.code, onclick: () => aendere((k) => { k.einst.zielniveaus[x.code] = x.naechstes; }) }, `Zielniveau auf ${x.naechstes} anheben`),
      gesehen(schluessel)));
  }
  return karten.length > 0 && h('section', { class: 'karte' }, h('h2', {}, 'Impulse'), h('ul', { class: 'impulse' }, karten));
}

// Version 0.111 (ADR 0095): Bereich Stunde in drei Spalten: Akut-Zone, Klassenraum, Impulse. Bei 1366 × 768 passt eine
// Klasse mit 26 Kindern ohne Rollen; bei vielen Rufen rollt nur die Akut-Zone.
function bereichStunde() {
  const status = statusAller();
  if (!alleCodes().length) return h('section', { class: 'karte' }, h('p', {}, 'Lege zuerst unter „Verwalten“ die Namensliste an.'));
  const imp = impulse();
  const niemand = [...status.values()].every((st) => st.status === 'fehlt');
  return h('div', {},
    niemand && vorDerStunde(),
    h('div', { class: `stunde-raster${imp ? '' : ' ohne-impulse'}` },
      h('div', { class: 'stunde-akut' }, akutZone(status)),
      h('div', { class: 'stunde-raum' }, z.jetztAnsicht === 'verlauf' ? stundenverlauf() : sitzplanKarte(status)),
      imp && h('div', { class: 'stunde-impulse' }, imp)),
    z.unbekannt.length > 0 && h('div', { class: 'meldung warnung' }, `Im Klassenordner liegen Speicherstände mit Codes, die nicht in deiner Namensliste stehen: ${z.unbekannt.map((u) => u.code).join(', ')}.`));
}

// Version 0.111 (ADR 0095): Solange noch niemand arbeitet, steht oben, was für die Stunde eingestellt ist.
function vorDerStunde() {
  const e = kl().einst, k = z.pool.kapitel.find((x) => x.id === e.aktuellesKapitel), nr = z.pool.kapitel.indexOf(k) + 1;
  const tore = L.toreDerKlasse(e, z.pool).size;
  const spiele = { aus: 'aus', spielpause: 'nur in der Spielpause', verdient: 'verdient' }[e.spielfreigabe ?? 'spielpause'];
  const zu = (tab, abschnitt, text) => h('button', { class: 'link', onclick: () => { z.tab = tab; if (abschnitt) z.abschnitt = abschnitt; male(); } }, text);
  return h('section', { class: 'karte vor-der-stunde', id: 'vor-der-stunde' },
    h('div', { class: 'reihe' }, h('h2', {}, 'Vor der Stunde'), h('span', { class: 'klein' }, 'Noch arbeitet niemand. Sobald sich ein Kind anmeldet, erscheint es im Sitzplan.')),
    h('ul', { class: 'vor-liste' },
      h('li', {}, h('b', {}, 'Aktuelles Kapitel: '), k ? `Kap. ${nr} · ${k.titel}` : 'keins gewählt', ' ', h('button', { class: 'link', onclick: () => { z.kapitelWahl = e.aktuellesKapitel ?? null; z.ansicht = 'kapitel'; male(); } }, 'ändern')),
      h('li', {}, h('b', {}, 'Offene Tore: '), String(tore), ' ', zu('verwalten', 'kapitel', 'ansehen')),
      h('li', {}, h('b', {}, 'Spiele: '), spiele, ' ', zu('verwalten', 'spielregeln', 'ändern')),
      h('li', {}, h('b', {}, 'Codes und PINs: '), zu('verwalten', 'schueler', 'Liste und Kärtchen'))));
}

// ---------- Stundenverlauf (ADR 0053) ----------
function jetztUmschalter() {
  const knopf = (id, text) => h('button', { class: z.jetztAnsicht === id || (!z.jetztAnsicht && id === 'sitzplan') ? 'aktiv' : '', 'data-jetzt': id, 'aria-pressed': String((z.jetztAnsicht ?? 'sitzplan') === id),
    onclick: () => { z.jetztAnsicht = id; male(); } }, text);
  return h('div', { class: 'umschalter', role: 'group', 'aria-label': 'Ansicht' }, knopf('sitzplan', 'Sitzplan'), knopf('verlauf', 'Stundenverlauf'));
}
// Vier ruhige Blautöne von hell (F) nach dunkel (E), immer mit dem Buchstaben dazu.
const NIVEAU_TON = { F: '#84b9f3', G: '#338ced', M: '#1b64be', E: '#0e3d7e' };
const niveauLegende = () => h('ul', { class: 'nlegende', 'aria-label': 'Niveaustufen' },
  L.NIVEAUS.map((n) => h('li', {}, h('i', { class: `nk ${n}` }, n), L.NIVEAU_NAMEN[n])));
const tempoText = (t) => (t === null ? '' : String(Math.round(t * 10) / 10).replace('.', ','));
function stundenverlauf() {
  const staende = alleCodes().map((code) => ({ code, stand: z.staende.find((x) => x.code === code)?.stand ?? null }));
  const { ab, saeulen } = A.stundenSaeulen(staende.filter((x) => x.stand), jetzt());
  const tabelle = A.stundenTabelle(staende, jetzt());
  return h('div', { id: 'stundenverlauf' },
    h('section', { class: 'karte' },
      h('div', { class: 'reihe' }, h('h2', {}, 'Aufgaben der Klasse je fünf Minuten'), h('span', { class: 'rechts reihe' }, niveauLegende(), jetztUmschalter())),
      ab === null ? h('p', { class: 'klein' }, 'Heute hat noch niemand eine Aufgabe abgeschlossen.') : saeulenBild(saeulen)),
    h('section', { class: 'karte' },
      h('h2', {}, 'Wer wie viele Aufgaben auf welchem Niveau'),
      h('p', { class: 'klein' }, `Gelöst von bearbeitet in der laufenden Stunde (ab der ersten Aufgabe heute, höchstens ${A.STUNDE_MINUTEN} Minuten). Tempo: Aufgaben je ${A.TEMPO_MINUTEN} Minuten. Es sagt nichts über die Schwierigkeit; verglichen wird nur mit Kindern, die überwiegend auf derselben Niveaustufe arbeiten (ab ${A.TEMPO_GRUPPE} Kindern)`,
        tabelle.median !== null ? `. Median der Klasse: ${tempoText(tabelle.median)} Aufgaben je ${A.TEMPO_MINUTEN} Minuten.` : '.'),
      // Version 0.119 (B18): eigene Rollbox mit fester Kopfzeile, damit 26 Kinder die Seite nicht verlängern.
      h('div', { class: 'rollbar stundentabelle-rahmen', id: 'stundentabelle-rahmen' }, h('table', { class: 'tabelle stundentabelle' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Name'), L.NIVEAUS.map((n) => h('th', { class: 'zahl' }, h('i', { class: `nk ${n}` }, n))), h('th', { class: 'zahl' }, 'Gesamt'), h('th', { class: 'zahl' }, 'Tempo'), h('th', {}, ''))),
        h('tbody', {}, tabelle.zeilen.map((x) => h('tr', { 'data-stunde': x.code },
          h('td', {}, h('button', { class: 'link', onclick: () => { z.overlay = x.code; male(); } }, name(x.code))),
          L.NIVEAUS.map((n) => h('td', { class: 'zahl' }, x.je[n].bearbeitet ? `${x.je[n].geloest} von ${x.je[n].bearbeitet}` : '')),
          h('td', { class: 'zahl' }, x.bearbeitet ? `${x.geloest} von ${x.bearbeitet}` : h('span', { class: 'klein' }, 'noch keine')),
          h('td', { class: 'zahl' }, tempoText(x.tempo)),
          h('td', {}, x.raet ? h('span', { class: 'marke warn' }, 'rät vermutlich') : x.vergleich && h('span', { class: 'marke' }, x.vergleich === 'langsamer' ? `deutlich weniger Aufgaben als andere auf ${x.haupt}` : `deutlich mehr Aufgaben als andere auf ${x.haupt}`)))))))));
}
// Gestapelte Säulen, eine je fünf Minuten. Zwischen den Teilen bleibt eine schmale Fuge, jede Säule hat einen Hinweis beim Darüberfahren.
function saeulenBild(saeulen) {
  const B = 640, H = 200, links = 30, unten = 22, oben = 8;
  const max = Math.max(4, ...saeulen.map((s) => s.gesamt));
  const schritt = max <= 8 ? 2 : max <= 20 ? 5 : 10, spitze = Math.ceil(max / schritt) * schritt;
  const y = (n) => oben + (H - oben - unten) * (1 - n / spitze);
  const breite = (B - links) / saeulen.length, sb = Math.min(36, breite * 0.7);
  const titel = (text) => svg('title', {}, text);
  const linien = [];
  for (let n = 0; n <= spitze; n += schritt) {
    linien.push(svg('line', { x1: links, x2: B, y1: y(n), y2: y(n), class: n === 0 ? 'achse' : 'gitter' }), svg('text', { x: links - 6, y: y(n) + 4, 'text-anchor': 'end', class: 'beschriftung' }, String(n)));
  }
  const jedeWievielte = Math.ceil(saeulen.length / 8);
  const teile = saeulen.map((s, i) => {
    const x = links + i * breite + (breite - sb) / 2;
    let boden = 0;
    const stuecke = L.NIVEAUS.filter((n) => s.je[n]).map((n) => {
      const y0 = y(boden), y1 = y(boden + s.je[n]); boden += s.je[n];
      return svg('rect', { x, y: y1 + 1, width: sb, height: Math.max(0, y0 - y1 - 2), rx: 2, fill: NIVEAU_TON[n] });
    });
    const text = `${uhr(new Date(s.von).toISOString())} bis ${uhr(new Date(s.bis).toISOString())}: ${s.gesamt} Aufgaben, ${s.geloest} gelöst` + (s.gesamt ? ` (${L.NIVEAUS.filter((n) => s.je[n]).map((n) => `${n} ${s.je[n]}`).join(', ')})` : '');
    return svg('g', { class: 'saeule', 'data-saeule': i },
      svg('rect', { x: links + i * breite, y: oben, width: breite, height: H - oben - unten, class: 'treffer' }), stuecke, titel(text),
      i % jedeWievielte === 0 && svg('text', { x: x + sb / 2, y: H - 6, 'text-anchor': 'middle', class: 'beschriftung' }, uhr(new Date(s.von).toISOString())));
  });
  return h('div', { class: 'saeulenbild' }, svg('svg', { viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': `Aufgaben der Klasse je ${A.SAEULE_MINUTEN} Minuten, gestapelt nach Niveaustufe` }, linien, teile));
}
// Zeitleiste eines Schülers im Schülerfenster: jede Aufgabe ein Punkt in der Zeile ihrer Niveaustufe, gefüllt gelöst, hohl nicht gelöst.
function zeitleiste(code) {
  const stand = z.staende.find((x) => x.code === code)?.stand;
  const auf = A.stundenAufgaben(stand, jetzt());
  if (!auf.length) return h('div', { class: 'zeitleiste', id: 'zeitleiste' }, h('p', { class: 'klein' }, 'Heute noch keine Aufgabe abgeschlossen.'));
  const B = 640, H = 150, links = 40, rechts = 10, oben = 10, unten = 22;
  const ab = A.stundenBeginn(stand, jetzt()), bis = Math.max(new Date(jetzt()).getTime(), ab + 60000);
  const x = (t) => links + (B - links - rechts) * ((new Date(t).getTime() - ab) / (bis - ab));
  const zeile = (n) => oben + (H - oben - unten) * (1 - (L.NIVEAUS.indexOf(n) + 0.5) / L.NIVEAUS.length);
  const t = A.tempo(stand, jetzt());
  const marken = [];
  for (let m = 0; m <= (bis - ab) / 60000; m += 10) marken.push(svg('text', { x: x(ab + m * 60000), y: H - 6, 'text-anchor': 'middle', class: 'beschriftung' }, uhr(new Date(ab + m * 60000).toISOString())));
  return h('div', { class: 'zeitleiste', id: 'zeitleiste' },
    h('div', { class: 'reihe' }, h('h3', {}, 'Heute in dieser Stunde'),
      h('span', { class: 'klein' }, `${auf.length} ${auf.length === 1 ? 'Aufgabe' : 'Aufgaben'}: ${auf.slice(-8).map((v) => v.niveau).join(', ')}${auf.length > 8 ? ' (die letzten acht)' : ''} · ${auf.filter((v) => v.richtig).length} gelöst · Tempo ${tempoText(t)} je ${A.TEMPO_MINUTEN} Minuten`)),
    svg('svg', { viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': `Zeitleiste: ${auf.map((v) => `${v.niveau} ${v.richtig ? 'gelöst' : 'nicht gelöst'}`).join(', ')}` },
      L.NIVEAUS.map((n) => [svg('line', { x1: links, x2: B - rechts, y1: zeile(n), y2: zeile(n), class: 'gitter' }), svg('text', { x: links - 16, y: zeile(n) + 4, 'text-anchor': 'end', class: 'beschriftung' }, n)]),
      svg('polyline', { points: auf.map((v) => `${x(v.t)},${zeile(v.niveau)}`).join(' '), class: 'verlauf' }),
      auf.map((v, i) => svg('circle', { cx: x(v.t), cy: zeile(v.niveau), r: 6, class: v.richtig ? 'richtig' : 'falsch', fill: v.richtig ? NIVEAU_TON[v.niveau] : '#fff', stroke: NIVEAU_TON[v.niveau] },
        svg('title', {}, `Aufgabe ${i + 1}, ${uhr(v.t)}: ${L.NIVEAU_NAMEN[v.niveau] ?? v.niveau}, ${v.richtig ? 'gelöst' : 'nicht gelöst'}${v.lernziel ? ` · ${lesbar(v.lernziel)}` : ''}`))),
      marken),
    h('p', { class: 'klein' }, 'Gefüllter Punkt: gelöst. Hohler Punkt: nicht gelöst.'));
}

function zielWahl(code) {
  return h('select', { 'data-ziel': code, 'aria-label': 'Zielniveau', onchange: (ev) => aendere((k) => { if (ev.target.value === L.STANDARD_ZIELNIVEAU) delete k.einst.zielniveaus[code]; else k.einst.zielniveaus[code] = ev.target.value; }) },
    L.NIVEAUS.map((n) => h('option', { value: n, selected: ziel(code) === n }, `${n} · ${L.NIVEAU_NAMEN[n]}`)));
}
// Version 0.81 (ADR 0067): Die Notiz ist intern. Sie steht nur im Diagnosebericht, wenn die Lehrkraft das ankreuzt.
function druckeEinzelbericht(code) {
  const kap = kindKapitel();
  drucke(h('h1', {}, `${name(code)}, Klasse ${z.klasse}`), h('p', {}, `Diagnosebericht ${kap === JAHR ? 'zum ganzen Schuljahr' : `zu ${kapitelTitel(kap)}`}, Stand ${new Date().toLocaleDateString('de-DE')}`), einzelInhalt(code, true),
    z.notizDrucken && kl().notizen[code] && h('p', { class: 'bericht-notiz' }, h('b', {}, kl().notizVon?.[code] ? `Notiz (${kl().notizVon[code]}): ` : 'Notiz: '), kl().notizen[code]));
}
// Elternbericht: eine Seite in Alltagssprache, ohne Anforderungsbereiche und ohne die interne Notiz.
const ELTERN_KANN = 8, ELTERN_UEBT = 4;
function elternberichtInhalt(code) {
  const stand = z.staende.find((s) => s.code === code)?.stand, vorname = name(code).split(' ')[0];
  const kopf = [h('h1', {}, `${name(code)}, Klasse ${z.klasse}`), h('p', {}, `Rückmeldung zum Lernen in Mathematik, Stand ${new Date().toLocaleDateString('de-DE')}`)];
  if (!stand || !stand.versuche.length) return h('div', { class: 'elternbericht' }, kopf, h('p', {}, `${vorname} hat im Mathekingdom noch keine Aufgaben bearbeitet.`));
  const b = A.elternbericht(stand, z.pool, z.index);
  const ohneIch = (t) => t.replace(/^Ich kann /, '').replace(/\.$/, '');
  const liste = (texte, hoechstens) => [h('ul', {}, texte.slice(0, hoechstens).map((t) => h('li', {}, ohneIch(t)))),
    texte.length > hoechstens && h('p', { class: 'klein' }, `und ${texte.length - hoechstens} weitere`)];
  return h('div', { class: 'elternbericht', id: 'elternbericht' }, kopf,
    h('p', {}, 'Das Mathekingdom ist das Übungsprogramm unserer Klasse. Die Kinder üben dort im eigenen Tempo. Wer ein Thema sicher beherrscht, bekommt dafür ein Siegel.'),
    h('h2', {}, 'So hat ', vorname, ' gearbeitet'),
    h('p', {}, `${vorname} hat an ${b.tage} ${b.tage === 1 ? 'Tag' : 'Tagen'} geübt und dabei ${b.aufgaben} ${b.aufgaben === 1 ? 'Aufgabe' : 'Aufgaben'} bearbeitet. `,
      `${b.sofortRichtig} davon waren gleich beim ersten Versuch richtig, ${b.amEndeRichtig} am Ende richtig.`,
      b.kapitel.length > 0 && ` ${b.kapitel.length === 1 ? 'Thema' : 'Themen'}: ${b.kapitel.join(', ')}.`),
    h('h2', {}, 'Das kann ', vorname, ' schon sicher'),
    b.kann.length ? liste(b.kann, ELTERN_KANN) : h('p', {}, 'Noch ist kein Thema mit einem Siegel abgeschlossen. Das ist am Anfang eines Themas normal.'),
    h('h2', {}, 'Daran übt ', vorname, ' gerade'),
    b.uebt.length ? liste(b.uebt, ELTERN_UEBT) : h('p', {}, 'Gerade ist kein Thema offen.'),
    h('h2', {}, 'So können Sie unterstützen'),
    h('p', {}, `Lassen Sie sich von ${vorname} eine Aufgabe zeigen und den Rechenweg erklären. Wer etwas erklärt, lernt dabei am meisten. Fehler gehören zum Üben dazu. Bei Fragen sprechen Sie mich gern an.`));
}
const druckeElternbericht = (code) => drucke(elternberichtInhalt(code));
// Alle Elternberichte auf einmal (Nils, 05.12.2026, Lehrer-Audit 0.116 B01): Nie stehen zwei Kinder auf derselben Seite oder
// demselben Bogen. Jeder Bericht beginnt auf einer neuen Seite und hat eine leere Rückseite. So bekommt jedes Kind ein eigenes
// Blatt, gleich ob einseitig oder beidseitig gedruckt wird. Ein Elternbericht passt immer auf eine Seite (Test im Browser).
const alleElternberichte = (codes) => codes.flatMap((code) => [elternberichtInhalt(code), h('div', { class: 'leerseite', 'aria-hidden': 'true' })]);
// Knöpfe für die Berichte eines Kindes: Diagnosebericht (für Lehrkräfte) und Elternbericht.
function berichtKnoepfe(code, ort) {
  return [h('label', { class: 'klein schalter', title: 'Die Notiz ist intern. Ohne Haken steht sie nicht im Diagnosebericht.' },
    h('input', { type: 'checkbox', 'data-notiz-drucken': ort, checked: !!z.notizDrucken, onchange: (ev) => { z.notizDrucken = ev.target.checked; } }), ' mit Notiz'),
  h('button', { class: 'schlicht', ...(ort === 'seite' && { id: 'einzelbericht' }), 'data-diagnosebericht': ort, onclick: () => druckeEinzelbericht(code) }, 'Diagnosebericht als PDF'),
  h('button', { class: 'schlicht', 'data-elternbericht': ort, onclick: () => druckeElternbericht(code) }, 'Elternbericht als PDF')];
}
// Notiz zum Kind im Schülerfenster (Version 0.81): Eine Vertretung sieht sie dort, wo sie das Kind anklickt.
function notizZeile(code) {
  const text = kl().notizen[code]?.trim();
  return text ? h('p', { class: 'fenster-notiz', id: 'fenster-notiz' }, h('b', {}, kl().notizVon?.[code] ? `Notiz (${kl().notizVon[code]}): ` : 'Notiz: '), text) : null;
}
// Schülerfenster (Version 0.111, ADR 0095): rechts über dem Klassenraum, nur was in der Stunde zählt.
// Die ganze Auswertung des Kindes steht unter Auswerten.
function overlay() {
  const code = z.overlay;
  const zu = () => { z.overlay = null; male(); };
  const ganz = () => { z.overlay = null; z.tab = 'auswerten'; z.ls = { art: 'schueler', code }; male(); window.scrollTo?.(0, 0); };
  setTimeout(() => { const o = wurzel.querySelector('.overlay-inhalt'); if (o && !o.contains(document.activeElement)) o.focus({ preventScroll: true }); });
  return h('div', { class: 'overlay schuelerfenster', onclick: (ev) => { if (ev.target.classList.contains('overlay')) zu(); }, onkeydown: (ev) => { if (ev.key === 'Escape') zu(); } },
    h('div', { class: 'overlay-inhalt', role: 'dialog', 'aria-modal': 'true', 'aria-label': name(code), tabindex: -1 },
      h('div', { class: 'reihe overlay-kopf' }, h('h2', {}, name(code)), h('span', { class: 'klein' }, code),
        h('span', { class: 'rechts' }, h('button', { class: 'schlicht', id: 'overlay-zu', onclick: zu }, 'Schließen'))),
      h('div', { class: 'reihe' }, h('label', {}, 'Zielniveau ', zielWahl(code))),
      notizZeile(code),
      aktuelleAufgabe(code),
      zeitleiste(code),
      nachrichtFeld(code, 'fenster'),
      sonderauftragFeld(code),
      muenzgabenZeile(code),
      h('div', { class: 'reihe fenster-fuss' }, h('button', { class: 'haupt', id: 'ganze-auswertung', onclick: ganz }, 'Ganze Auswertung'), berichtKnoepfe(code, 'fenster'))));
}

// Münzgaben des Administrators (ADR 0027): nur zum Ansehen, damit sich niemand über einen Münzberg wundert.
function muenzgabenZeile(code) {
  const stand = z.staende.find((x) => x.code === code)?.stand;
  const liste = A.muenzgabenStand(stand, L.gueltigeMuenzgaben(kl().einst.muenzgaben?.[code]));
  if (!liste.length) return null;
  const tag = (t) => new Date(t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  return h('div', { class: 'muenzgaben', id: 'muenzgaben' },
    liste.map((g) => h('p', {}, h('b', {}, `Münzgabe +${g.muenzen}`), g.anKlasse && ' an die ganze Klasse', g.geoeffnet ? `, geöffnet am ${tag(g.geoeffnet)}` : `, noch nicht geöffnet (geschickt am ${tag(g.t)})`,
      g.satz && h('span', { class: 'klein' }, ` „${g.satz}“`))),
    h('p', { class: 'klein' }, 'Münzgaben schickt der Administrator. Du kannst sie nicht ändern.'));
}

// ---------- Aufgabenmeldungen (ADR 0025) ----------
// Die Lehrkraft meldet eine fehlerhafte Aufgabe an den Administrator. Er setzt den Stand und sperrt sie notfalls.
const gesperrt = (kennung) => Boolean(z.schule?.verzeichnis.gesperrt?.includes(kennung));
function kennungMitMelden(kennung) {
  return h('span', { class: 'kennung-zeile' }, h('code', { class: 'kennung' }, kennung),
    gesperrt(kennung) && h('span', { class: 'marke schlecht' }, 'gesperrt'),
    z.schule && h('button', { class: 'link klein', 'data-melden': kennung, onclick: (ev) => { ev.stopPropagation(); z.melden = { kennung, art: '', satz: '' }; male(); } }, 'Aufgabe melden'));
}
function aktuelleAufgabe(code) {
  const id = z.staende.find((s) => s.code === code)?.stand.aktiv?.aufgabe;
  if (!id) return null;
  // Version 0.116: Lösung und typische Fehler gibt es nicht hier am Platz, sondern mit einem Klick am Rand der Schülervorschau.
  return h('div', { class: 'karte aktuelle-aufgabe', id: 'aktuelle-aufgabe' }, h('span', { class: 'klein' }, 'Gerade bei: '), aufgabentext(id), ' ', kennungMitMelden(id), ' ',
    h('button', { class: 'link', id: 'aufgabe-in-vorschau', title: 'Öffnet die Aufgabe in der Schülervorschau, mit Lösung am Rand', onclick: () => { z.overlay = null; inVorschau(id); } }, 'in der Vorschau'));
}
async function ladeMeldungsStatus() {
  try { z.meldungsStatus = JSON.parse(await z.schule.lehrer.lies(M.STATUS_DATEI)) ?? {}; } catch { z.meldungsStatus = {}; }
}
function meldeDialog() {
  const m = z.melden, a = z.index.aufgabe.get(m.kennung.trim());
  const zu = () => { z.melden = null; male(); };
  const senden = async () => {
    try {
      const neu = M.neueMeldung({ ...m, klasse: z.klasse, t: jetzt() });
      (z.daten.meldungen ??= []).push(neu);
      await speichereLehrer();
      z.melden = null; z.meldungGesendet = neu.kennung; male();
    } catch (e) { m.fehler = e.message; male(); }
  };
  return h('div', { class: 'overlay', onclick: (ev) => { if (ev.target.classList.contains('overlay')) zu(); } },
    h('div', { class: 'overlay-inhalt schmal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Aufgabe melden', id: 'melde-dialog' },
      h('h2', {}, 'Aufgabe melden'),
      h('p', { class: 'klein' }, 'Die Meldung geht an den Administrator. Er prüft die Aufgabe, korrigiert sie und kann sie bis dahin für alle Schüler sperren.'),
      h('label', {}, 'Kennung ', h('input', { id: 'melde-kennung', type: 'text', size: 18, value: m.kennung, oninput: (ev) => { m.kennung = ev.target.value; } })),
      a ? h('p', { class: 'tafel-klein' }, aufgabentext(a.id), h('br'), h('span', { class: 'klein' }, `Lösung im Pool: ${loesungVon(a)}`)) : h('p', { class: 'klein' }, 'Diese Kennung steht nicht im Aufgabenpool. Prüfe, ob du sie richtig abgeschrieben hast.'),
      h('div', { class: 'reihe' }, Object.entries(M.ARTEN).map(([wert, text]) => h('label', { class: 'schalter' },
        h('input', { type: 'radio', name: 'melde-art', value: wert, checked: m.art === wert, onchange: () => { m.art = wert; if (m.fehler) { m.fehler = null; male(); } } }), ` ${text}`))),
      h('input', { id: 'melde-satz', type: 'text', maxLength: M.MAX_SATZ, placeholder: 'Was stimmt nicht? (ein Satz, freiwillig)', value: m.satz, oninput: (ev) => { m.satz = ev.target.value; }, style: 'width:100%' }),
      m.fehler && h('p', { class: 'fehlertext' }, m.fehler),
      h('div', { class: 'reihe' }, h('button', { class: 'haupt', id: 'melde-senden', onclick: senden }, 'Melden'), h('button', { class: 'schlicht', onclick: zu }, 'Abbrechen'))));
}
function meldungenKarte() {
  if (z.meldungsStatus === undefined) { z.meldungsStatus = null; ladeMeldungsStatus().then(() => wurzel.querySelector('#meldungen')?.replaceWith(meldungenKarte())); }
  const eigene = M.sammle({ [z.schule.kuerzel]: z.daten.meldungen ?? [] }, z.meldungsStatus ?? {}, z.schule.verzeichnis.gesperrt ?? []);
  return h('section', { class: 'karte', id: 'meldungen' }, h('div', { class: 'reihe' }, h('h2', {}, 'Aufgabenmeldungen'),
    h('button', { class: 'schlicht rechts', id: 'melden-frei', onclick: () => { z.melden = { kennung: '', art: '', satz: '' }; male(); } }, 'Aufgabe melden')),
    h('p', { class: 'klein' }, 'Ist eine Aufgabe fehlerhaft oder nicht lösbar, melde sie mit ihrer Kennung. Die Schüler sehen die Kennung klein unten links, du siehst sie hier, in der Akut-Zone und bei jedem Schüler. Der Administrator behebt die Aufgabe.'),
    z.meldungGesendet && h('p', { class: 'meldung warnung', id: 'meldung-gesendet' }, `Aufgabe ${z.meldungGesendet} gemeldet.`),
    eigene.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Kennung', 'Gemeldet', 'Was', 'Stand'].map((t) => h('th', {}, t)))),
      h('tbody', {}, eigene.map((g) => h('tr', {}, h('td', {}, h('code', { class: 'kennung' }, g.kennung)), h('td', {}, new Date(g.zuletzt).toLocaleDateString('de-DE')),
        h('td', {}, g.arten.map((x) => M.ARTEN[x]).join(', ')),
        h('td', {}, M.STATUS[g.status], g.gesperrt && [' ', h('span', { class: 'marke schlecht' }, 'gesperrt')])))))));
}

// ---------- Tafelbild (ADR 0014) ----------
// Vollbild für den Beamer: eine Aufgabe und die häufigsten falschen Antworten der Klasse, ohne Codes und Namen.
const loesungVon = M.loesungVon;
// Antworten der Kinder stehen mit Bindestrich im Speicherstand. An der Tafel steht ein echtes Minuszeichen.
const mitMinus = (t) => String(t).replace(/(^|[\s(=;:])-(?=[\d,a-zA-Z(])/g, '$1−');
// Lehrer-Audit 0.116 (B04): Die Aufgabe steht im Tafelbild so, wie das Schüler-Dashboard sie zeigt, nur zur Ansicht und ohne Eingabe.
// Sie läuft im Rahmen im Probemodus des Aufgabentesters (window.MK_PROBE) mit dem Zusatz window.MK_TAFEL. So sind Gitter,
// Tabellen, Zahlenstrahl, Zuordnen und jedes künftige Format vollständig da. Solange das Tafelbild offen ist, zeichnet das
// Dashboard nicht neu (frisch), sonst lüde der Rahmen alle 5 Sekunden neu.
function tafelRahmen(a) {
  return h('iframe', { class: 'tafel-rahmen', id: 'tafel-rahmen', title: 'Die Aufgabe, wie die Kinder sie sehen', tabindex: -1,
    srcdoc: `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0"><div id="mathekingdom"></div>`
      + `<script>try { window.MK_POOLS = parent.MK_POOLS; } catch (e) {} window.MK_TAFEL = true; window.MK_PROBE = ${sicherSkript(JSON.stringify(a.id))};</script><script>${sicherSkript(window.MK_SCHUELER_JS ?? '')}</script></body></html>` });
}
window.addEventListener?.('message', (ev) => {
  const hoehe = ev.data?.mkTafelHoehe, rahmen = wurzel?.querySelector('#tafel-rahmen');
  if (typeof hoehe === 'number' && rahmen && ev.source === rahmen.contentWindow) rahmen.style.height = `${Math.ceil(hoehe) + 4}px`;
});
function tafelbildAnsicht() {
  const t = z.tafel, a = z.index.aufgabe.get(t.aufgabe);
  const zu = () => { z.tafel = null; male(); };
  if (!a) { z.tafel = null; return null; }
  const bild = A.tafelbild(angemeldet(), a.id);
  const groesste = Math.max(1, ...bild.falsche.map((f) => f.anzahl));
  setTimeout(() => wurzel.querySelector('.tafelbild')?.focus());
  const loesung = h('p', { class: 'tafel-loesung', id: 'tafel-loesung-text', hidden: !t.loesung }, h('b', {}, 'Lösung: '), loesungVon(a));
  return h('div', { class: 'tafelbild', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Tafelbild', tabindex: -1, onkeydown: (ev) => { if (ev.key === 'Escape') zu(); } },
    h('div', { class: 'tafel-kopf' }, h('span', {}, `Aufgabe · ${lernzieltext(a.lernziel)}`),
      // Die Lösung wird ein- und ausgeblendet, ohne neu zu zeichnen: Der Rahmen mit der Aufgabe bleibt stehen.
      h('span', { class: 'rechts reihe' }, h('button', { class: 'schlicht', id: 'tafel-loesung', onclick: (ev) => { t.loesung = !t.loesung; loesung.hidden = !t.loesung; ev.target.textContent = t.loesung ? 'Lösung verbergen' : 'Lösung zeigen'; } }, t.loesung ? 'Lösung verbergen' : 'Lösung zeigen'),
        h('button', { class: 'haupt', id: 'tafel-zu', onclick: zu }, 'Schließen'))),
    tafelRahmen(a),
    loesung,
    h('h2', {}, 'Antworten aus der Klasse'),
    bild.falsche.length === 0 ? h('p', {}, 'Noch keine falschen Antworten.')
      : h('ul', { class: 'tafel-balken' }, bild.falsche.map((f) => h('li', {}, h('b', {}, mitMinus(f.antwort)), h('span', { class: 'spur' }, h('i', { style: `width:${Math.round((f.anzahl / groesste) * 100)}%` })), h('span', {}, `${f.anzahl}-mal`)))),
    h('p', { class: 'tafel-fuss' }, `${bild.richtig} von ${bild.bearbeitet} Bearbeitungen im ersten Versuch richtig.`),
    h('p', { class: 'tafel-frage' }, 'Wie könnte man auf diese Antworten kommen? Was wurde dabei gedacht?'));
}

// ---------- Meilensteine öffnen und sperren ----------
function meilensteineSperren() {
  const hatAufgaben = (u) => u.lernziele.some((l) => z.index.lernzielMitAufgaben.has(l.id));
  const kapitel = z.pool.kapitel.filter((k) => k.unterkapitel.some(hatAufgaben));
  const kap = kapitel.find((k) => k.id === (z.pfadKapitel ?? aktKap())) ?? kapitel[0];
  const codes = alleCodes();
  if (!kap || codes.length === 0) return null;
  const meilensteine = kap.unterkapitel.filter(hatAufgaben);
  const sperren = kl().einst.sperren;
  const zu = (st, code) => Boolean(sperren[st]?.includes(code));
  const setze = (st, wen, gesperrt) => aendere((k) => {
    const menge = new Set(k.einst.sperren[st] ?? []);
    for (const c of wen) { if (gesperrt) menge.add(c); else menge.delete(c); }
    if (menge.size) k.einst.sperren[st] = [...menge]; else delete k.einst.sperren[st];
  });
  const massenwahl = (st) => h('select', { 'data-masse': st.id, 'aria-label': `Aktion für ${st.titel}`, onchange: (ev) => {
    const [was, gruppe] = ev.target.value.split('|');
    if (was) setze(st.id, gruppe === 'alle' ? codes : codes.filter((c) => ziel(c) === gruppe), was === 'zu');
  } }, h('option', { value: '' }, 'Für mehrere …'), h('option', { value: 'auf|alle' }, 'Für alle öffnen'), h('option', { value: 'zu|alle' }, 'Für alle sperren'),
    L.NIVEAUS.flatMap((n) => [h('option', { value: `zu|${n}` }, `Für Zielniveau ${n} sperren`), h('option', { value: `auf|${n}` }, `Für Zielniveau ${n} öffnen`)]));
  return h('div', { class: 'teil', id: 'meilensteine-sperren' },
    h('h3', {}, 'Für einzelne Kinder sperren'),
    h('div', { class: 'reihe' },
      kapitel.length > 1 && h('label', {}, 'Kapitel ', h('select', { id: 'pfad-kapitel', onchange: (ev) => { z.pfadKapitel = ev.target.value; male(); } }, kapitel.map((k) => h('option', { value: k.id, selected: k.id === kap.id }, k.titel))))),
    erklaerung('Ein gesperrter Meilenstein trägt beim Kind ein Schloss; dort startet es keine Aufgaben.', '„Gemeistert“ setzt das Dashboard selbst, sobald alle Lernziele des Meilensteins erreicht sind.'),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle pfad' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Name'), h('th', {}, 'Ziel'), meilensteine.map((st) => h('th', {}, st.titel, st.ab && [' ', h('span', { class: 'niveaumarke', title: `Niveau-Meilenstein: Aufgaben nur ab ${L.KRONEN[st.ab]}. Für ein Zielniveau darunter ist er ein Abstecher.` }, `ab ${st.ab}`)],
        !st.ab && st.pflicht && [' ', h('span', { class: 'niveaumarke', title: `Pflicht ab ${L.KRONEN[st.pflicht]}: Aufgaben auf allen Stufen. Für ein Zielniveau darunter ist er ein freiwilliger Abstecher.` }, `Pflicht ab ${st.pflicht}`)], h('br'), massenwahl(st))))),
      h('tbody', {}, codes.map((code) => {
        const stand = z.staende.find((x) => x.code === code)?.stand;
        return h('tr', {}, h('td', {}, name(code)), h('td', {}, chip(ziel(code))), meilensteine.map((st) => {
          const gesperrt = zu(st.id, code);
          const status = stand ? L.milestoneStatus(z.index, stand, st) : 'offen';
          const erreicht = stand && status !== 'gemeistert' ? L.krone(z.index, stand, st) : null;
          const seitenweg = L.istNiveauAbstecher(st, ziel(code));
          return h('td', {}, h('button', { class: `sperre ${gesperrt ? 'zu' : status}`, 'data-sperre': `${st.id}|${code}`, 'aria-pressed': String(gesperrt), onclick: () => setze(st.id, [code], !gesperrt) },
            gesperrt ? '🔒 gesperrt' : seitenweg ? (status === 'gemeistert' ? `✓ Abstecher, Krone ${L.krone(z.index, stand, st) ?? st.ab ?? ziel(code)}` : status === 'begonnen' ? 'Abstecher, begonnen' : 'Abstecher')
              : status === 'gemeistert' ? '✓ gemeistert' : erreicht ? `${erreicht} erreicht, Ziel ${ziel(code)}` : status === 'begonnen' ? 'offen, begonnen' : 'offen'));
        }));
      })))));
}

// ---------- Ansicht (Version 0.35) ----------
// Jeder Bereich beantwortet eine Leitfrage. Feste Auswertungen beantworten sie und stehen hier nicht; die übrigen
// schaltet die Lehrkraft unter „Ansicht anpassen“ ein. Die Ansicht gilt für alle ihre Klassen und liegt in den Lehrerdaten.
const AUSWERTUNGEN = [
  { id: 'kompetenz-klasse', seite: 'klasse', titel: 'Kompetenzprofil der Klasse', wofuer: 'Welche prozessbezogenen Kompetenzen der Klasse liegen, etwa Argumentieren oder Modellieren, und welche noch nicht.' },
  { id: 'selbsteinschaetzung', seite: 'klasse', titel: 'Selbsteinschätzung', wofuer: 'Wer sich beim Start eines Meilensteins regelmäßig zu hoch oder zu niedrig einschätzt.' },
  { id: 'vorwissen', seite: 'klasse', titel: 'Vorwissen aus dem Einstiegscheck', wofuer: 'Wer im neuen Kapitel schneller vorangehen kann und wer vorher Grundlagen braucht.' },
  { id: 'heft-sicherheit', seite: 'klasse', titel: 'Heftcheck und Sicherheitsangabe', wofuer: 'Wer seine Ergebnisse nicht ins Heft schreibt und wer sich bei falschen Antworten trotzdem sicher ist.' },
  { id: 'niveau-quote', seite: 'lernziel', titel: 'Lösungsquote nach Niveau', wofuer: 'Ob das Lernziel auf einem Niveau deutlich schwerer fällt als auf den anderen.' },
  { id: 'schwierigste', seite: 'lernziel', titel: 'Schwierigste Aufgaben zu diesem Lernziel', wofuer: 'Welche Aufgaben dieses Lernziels sich für das Tafelbild eignen. Für alle Lernziele steht das unter „Aufgaben“.' },
  { id: 'meilensteine-schueler', seite: 'schueler', an: true, titel: 'Meilensteine', wofuer: 'Welches Niveau der Schüler je Meilenstein erreicht hat und was er sich beim Start zugetraut hat.' },
  { id: 'versuchsverlauf', seite: 'schueler', titel: 'Versuchsverlauf', wofuer: 'Was der Schüler bei den letzten 20 Aufgaben eingegeben hat, im ersten und im zweiten Versuch.' },
  { id: 'kompetenz-schueler', seite: 'schueler', titel: 'Kompetenzprofil', wofuer: 'Die prozessbezogenen Kompetenzen des Schülers im Vergleich zur Klasse.' },
  { id: 'afb-schueler', seite: 'schueler', titel: 'Lösungsquote nach Anforderungsbereich', wofuer: 'Ob der Schüler vor allem reproduziert oder auch Zusammenhänge herstellt und verallgemeinert.' },
  { id: 'hilfewirkung', seite: 'schueler', titel: 'Nutzung der Hilfekärtchen', wofuer: 'Welche Kärtchen der Schüler zieht und wie oft die Aufgabe danach gelöst ist.' },
  { id: 'niveauverlauf', seite: 'schueler', titel: 'Niveau der letzten Aufgaben', wofuer: 'Auf welchem Niveau der Schüler zuletzt gearbeitet hat und ob er auf- oder absteigt.' },
  { id: 'versuchsprotokoll', seite: 'schueler', titel: 'Versuchsprotokoll', wofuer: 'Jede einzelne Aufgabe des Schülers mit Zeit, Versuchen und Hilfekärtchen.' },
  { id: 'gruppen', seite: 'aufgaben', titel: 'Nach Gruppen', wofuer: 'Lösungsquoten zusammengefasst nach Anforderungsbereich, Aufgabentyp oder Niveau.' },
  { id: 'spalte-afb', seite: 'spalten', titel: 'Anforderungsbereich (AFB)', wofuer: 'Mit Filter nach AFB I, II und III.' },
  { id: 'spalte-typ', seite: 'spalten', titel: 'Aufgabentyp', wofuer: 'Mit Filter nach Aufgabentyp, etwa Lückentext oder Zahlenstrahl.' },
  { id: 'spalte-erster', seite: 'spalten', titel: 'Am Ende richtig', wofuer: 'Anteil der Bearbeitungen, die spätestens im zweiten Versuch stimmten.' },
  { id: 'spalte-abbrueche', seite: 'spalten', titel: 'Abgebrochen', wofuer: 'Wie oft Schüler die Aufgabe ohne Ergebnis verlassen haben.' },
  { id: 'spalte-zeit', seite: 'spalten', titel: 'Zeit pro Aufgabe', wofuer: 'Mittlere Bearbeitungszeit (Median).' },
];
const ANSICHT_SEITEN = { klasse: ['lernstand', 'Klassenseite'], lernziel: ['lernstand', 'Seite eines Lernziels'], schueler: ['lernstand', 'Seite eines Schülers, auch im Klassenraum'],
  aufgaben: ['aufgaben', 'Auswertungen'], spalten: ['aufgaben', 'Weitere Spalten in „Alle Aufgaben“'] };
// '*' gilt für alle Auswertungen ohne eigenen Eintrag (für Tests und „alles an“).
function an(id) {
  const a = z.daten?.ansicht ?? {};
  return id in a ? a[id] : '*' in a ? Boolean(a['*']) : Boolean(AUSWERTUNGEN.find((x) => x.id === id)?.an);
}
async function schalteAuswertung(id, wert) {
  (z.daten.ansicht ??= {})[id] = wert;
  male();
  try { await speichereLehrer(); } catch (e) { z.fehler = `Die Ansicht ließ sich nicht speichern: ${e.message}`; male(); }
}
const oeffneAnsicht = () => { z.ansichtOffen = true; male(); window.scrollTo?.(0, 0); };
const ansichtKnopf = () => h('button', { class: `schlicht${z.ansichtOffen ? ' aktiv' : ''}`, id: 'ansicht-anpassen', 'aria-expanded': String(Boolean(z.ansichtOffen)),
  onclick: () => { z.ansichtOffen = !z.ansichtOffen; male(); } }, 'Ansicht anpassen');
function ansichtTafel(bereich) {
  if (!z.ansichtOffen) return null;
  const seiten = Object.entries(ANSICHT_SEITEN).filter(([, [b]]) => b === bereich);
  return h('div', { class: 'ansichttafel', id: 'ansicht' },
    h('p', { class: 'klein' }, 'Was die Leitfrage dieses Bereichs beantwortet, steht immer da. Alles andere schaltest du hier ein. Die Ansicht gilt für alle deine Klassen. Berichte zum Drucken haben immer denselben Inhalt.'),
    h('div', { class: 'ansichtgruppen' }, seiten.map(([seite, [, titel]]) => h('fieldset', {}, h('legend', {}, titel),
      AUSWERTUNGEN.filter((a) => a.seite === seite).map((a) => h('label', { class: 'ansichtschalter' },
        h('input', { type: 'checkbox', 'data-auswertung': a.id, checked: an(a.id), onchange: (ev) => schalteAuswertung(a.id, ev.target.checked) }),
        h('span', {}, h('b', {}, a.titel), h('small', {}, a.wofuer))))))),
    h('button', { class: 'haupt', id: 'ansicht-fertig', onclick: () => { z.ansichtOffen = false; male(); } }, 'Fertig'));
}
// Unten im Bereich: wie viele Auswertungen dieser Seite ausgeblendet sind, damit nichts unauffindbar verschwindet.
function ausgeblendet(...seiten) {
  const n = AUSWERTUNGEN.filter((a) => seiten.includes(a.seite) && !an(a.id)).length;
  return n > 0 && h('p', { class: 'klein ausgeblendet', id: 'ausgeblendet' }, `${n} ${n === 1 ? 'Auswertung' : 'Auswertungen'} ausgeblendet · `,
    h('button', { class: 'link', onclick: oeffneAnsicht }, 'Ansicht anpassen'));
}

// ---------- Diagnose ----------
function balken(wert) {
  return h('span', { class: 'balken', title: prozent(wert) }, h('i', { style: `width:${Math.round((wert ?? 0) * 100)}%` }), h('b', {}, prozent(wert)));
}
// ---------- Lernstand: Klasse, darunter Lernziel, darunter Schüler ----------
// Vier Zustände je Lernziel und Schüler, jeder mit eigenem Zeichen, damit die Farbe nie allein trägt.
const ZUSTAND = {
  gefestigt: ['Gefestigt', '★'], siegel: ['Siegel', '✓'], anlauf: ['Siegel mit Anlauf', '◐'], aufzufrischen: ['Aufzufrischen', '↻'], unterziel: ['Unter dem Ziel geschafft', '↓'], wackelig: ['Wackelig', '!'], begonnen: ['Begonnen', '…'], offen: ['Nicht begonnen', '·'],
};
const ZUSTAND_TEXT = {
  gefestigt: 'Siegel und mindestens eine Woche später im Rückblick oder Seitenblick richtig gelöst', siegel: 'Lernziel erreicht', anlauf: 'Lernziel erreicht, aber weniger als zwei der Aufgaben im ersten Versuch richtig', aufzufrischen: 'Siegel vorhanden, aber im Rückblick falsch gelöst', unterziel: 'auf einer Krone unter dem Zielniveau geschafft, noch ohne Siegel', wackelig: 'begonnen, aber viele Fehlversuche oder Lösungsschritt-Kärtchen', begonnen: 'begonnen', offen: 'noch nicht begonnen',
};
const zustandLegende = (mitAbstecher = false) => h('ul', { class: 'zlegende', 'aria-label': 'Zeichenerklärung' },
  Object.entries(ZUSTAND).map(([id, [titel, zeichen]]) => h('li', {}, h('i', { class: `zelle ${id}` }, zeichen), titel)),
  // Version 0.119 (B13): Das Zeichen für Abstecher steht auch in der Zeichenerklärung, nicht nur im Hinweis.
  mitAbstecher && h('li', { 'data-legende': 'abstecher' }, h('i', { class: 'zelle abstecher' }, '↷'), 'Abstecher (über dem Zielniveau, freiwillig)'));
const gehe = (ls) => { z.ls = ls; male(); window.scrollTo?.(0, 0); };
const lernziel = (id) => A.lernzieleMitAufgaben(z.pool, z.index).find((l) => l.id === id);
const kurzname = (l) => `${l.milestone} ${l.id.split('-').pop()}`;
const angemeldet = () => alleCodes().map((code) => ({ code, stand: z.staende.find((x) => x.code === code)?.stand })).filter((x) => x.stand);

// Version 0.116 (ADR 0098): Auswerten hat oben eine feste Leiste mit drei Sichten (Klasse, Schüler, Aufgaben der Klasse),
// der Kapitelwahl, dem Ausdrucken und „Ansicht anpassen“. Ein Lernziel öffnet sich aus der Klasse heraus.
function lernstand() {
  if (alleCodes().length === 0) return h('section', { class: 'karte' }, h('p', {}, 'Lege zuerst unter „Verwalten“ die Namensliste an.'));
  const ls = (z.ls ??= { art: 'klasse' });
  if (ls.art === 'schueler') { if (!kl().namen[ls.code]) ls.code = alleCodes()[0]; z.lsCode = ls.code; }
  if (ls.art === 'lernziel' && !lernziel(ls.id)) ls.art = 'klasse';
  const sicht = ls.art === 'lernziel' ? 'klasse' : ls.art;
  const zuKind = () => gehe({ art: 'schueler', code: kl().namen[z.lsCode] ? z.lsCode : (angemeldet()[0]?.code ?? alleCodes()[0]) });
  const sichten = h('div', { class: 'umschalter sichten', role: 'group', 'aria-label': 'Sicht' },
    [['klasse', 'Klasse', 'auswerten-klasse', () => gehe({ art: 'klasse' })], ['schueler', 'Schüler', 'auswerten-schueler', zuKind], ['aufgaben', 'Aufgaben der Klasse', 'auswerten-aufgaben', () => gehe({ art: 'aufgaben' })]]
      .map(([art, text, id, tun]) => h('button', { id, class: sicht === art ? 'aktiv' : '', 'aria-pressed': String(sicht === art), onclick: tun }, text)));
  const kap = ls.art === 'klasse' ? lernstandKapitel(angemeldet()) : null;
  const pfad = ls.art === 'lernziel' && h('nav', { class: 'brotkrumen', 'aria-label': 'Ebene' },
    h('button', { class: 'link', onclick: () => gehe({ art: 'klasse' }) }, `Klasse ${z.klasse}`), h('span', {}, '›'), h('span', { class: 'aktiv' }, kurzname(lernziel(ls.id))));
  const leiste = h('div', { class: 'auswerten-leiste', id: 'auswerten-leiste' }, sichten, kap?.auswahl, pfad, h('span', { class: 'luecke' }),
    ls.art === 'klasse' && ausdruckLeiste(), ansichtKnopf());
  const tafel = ansichtTafel({ klasse: 'lernstand', lernziel: 'lernstand', schueler: 'lernstand', aufgaben: 'aufgaben' }[ls.art]);
  const inhalt = ls.art === 'aufgaben' ? aufgabenAuswertung() : ls.art === 'lernziel' ? lernstandLernziel(ls.id) : ls.art === 'schueler' ? lernstandSchueler(ls.code) : lernstandKlasse(kap);
  return h('div', { class: `auswerten sicht-${ls.art}` }, leiste, tafel, inhalt);
}
// Version 0.111 (ADR 0095): Berichte zur ganzen Klasse stehen hier, Berichte zu einem Kind bei diesem Kind.
function ausdruckLeiste() {
  const mitStand = alleCodes().filter((c) => z.staende.some((x) => x.code === c));
  return h('div', { class: 'reihe ausdrucken', role: 'group', 'aria-label': 'Ausdrucken' }, h('span', { class: 'klein' }, 'Ausdrucken:'),
    h('button', { class: 'schlicht', id: 'pdf', title: 'A4 quer, je Kapitel eine Tabelle. Kapitel mit vielen Lernzielen oder Kindern können über zwei Seiten gehen.', onclick: () => drucke(klassenbericht()) }, 'Klassenbericht'),
    h('button', { class: 'schlicht', id: 'alle-elternberichte', disabled: !mitStand.length, title: 'Je Kind ein Blatt: Vorderseite der Bericht, Rückseite leer. Ohne die interne Notiz.', onclick: () => drucke(...alleElternberichte(mitStand)) }, `Elternberichte (${mitStand.length}), je Kind ein Blatt`),
    h('button', { class: 'schlicht', id: 'excel', title: 'Rohdaten als Excel-Datei', onclick: exportiereExcel }, 'Excel'));
}

// Kennzahl: groß der Wert, darunter in Worten, was er bedeutet.
const kennzahl = (wert, titel, zusatz) => h('div', { class: 'kennzahl' }, h('b', {}, wert), h('span', {}, titel), zusatz && h('small', {}, zusatz));

// Welche Kapitel Heatmap und Balken zeigen: gewählt, sonst alle, in denen die Klasse schon gearbeitet hat.
function lernstandKapitel(staende) {
  const alle = A.lernzieleMitAufgaben(z.pool, z.index);
  const mitDaten = [...new Set(alle.filter((l) => staende.some(({ stand }) => stand.versuche.some((v) => v.lernziel === l.id))).map((l) => l.kapitel))];
  const kapitel = [...new Set(alle.map((l) => l.kapitel))];
  // Anfangs nur das Aktuelle Kapitel (0.35), sobald dort jemand gearbeitet hat; sonst die Kapitel, in denen gearbeitet wurde.
  const aktuell = aktKap();
  const wahl = z.lsKapitel ?? (mitDaten.includes(aktuell) || z.nurAnzeigen === aktuell ? aktuell : mitDaten.length ? 'daten' : 'alle');
  const zeige = wahl === 'alle' ? kapitel : wahl === 'daten' ? mitDaten : [wahl];
  const auswahl = h('label', { class: 'klein' }, 'Zeige ', h('select', { id: 'ls-kapitel', onchange: (ev) => { z.lsKapitel = ev.target.value; male(); } },
    mitDaten.length > 0 && h('option', { value: 'daten', selected: wahl === 'daten' }, 'Kapitel, in denen gearbeitet wurde'),
    h('option', { value: 'alle', selected: wahl === 'alle' }, 'Alle Kapitel'),
    kapitel.map((id) => h('option', { value: id, selected: wahl === id }, z.pool.kapitel.find((k) => k.id === id)?.titel ?? id))));
  return { lernziele: alle.filter((l) => zeige.includes(l.kapitel)), auswahl };
}

function lernstandKlasse(kap) {
  const alleZiele = A.lernzieleMitAufgaben(z.pool, z.index);
  const staende = angemeldet();
  const codes = alleCodes();
  if (staende.length === 0) return h('section', { class: 'karte' }, h('p', {}, 'Noch hat sich kein Schüler angemeldet. Sobald Schüler Aufgaben bearbeiten, erscheint hier der Lernstand.'));
  // Version 0.79 (ADR 0067): Die Kennzahlen beziehen sich auf die gezeigten Kapitel (anfangs das Aktuelle Kapitel),
  // die Zahl fürs Schuljahr steht klein dahinter. Abstecher zählen nicht als offene Siegel.
  const zellenJahr = A.lernzielmatrix(staende, alleZiele, kl().einst.zielniveaus).flatMap((m) => m.zellen).filter((c) => !c.abstecher || A.hatSiegel(c.status));
  const { lernziele } = kap ?? lernstandKapitel(staende);
  const zellen = A.lernzielmatrix(staende, lernziele.filter((l) => !z.index.meilensteinVon.get(l.id)?.extra), kl().einst.zielniveaus).flatMap((m) => m.zellen).filter((c) => !c.abstecher || A.hatSiegel(c.status));
  const siegelJahr = zellenJahr.filter((c) => A.hatSiegel(c.status)).length, anlauf = zellen.filter((c) => c.status === 'anlauf').length;
  const auff = staende.flatMap(({ code, stand }) => [...A.auffaelligkeiten(stand, ziel(code), jetzt()), ...A.pruefeStand(stand, ziel(code)).map((text) => ({ art: 'datei', text }))].map((a) => ({ code, ...a })));
  const filter = lernstandFilter(staende, lernziele, ['Alle', null]);
  const gezeigt = filter.aktiv ? staende.filter(({ code }) => filter.aktiv.treffer.has(code)) : staende;
  const matrix = A.lernzielmatrix(gezeigt, lernziele, kl().einst.zielniveaus);
  const matrixAlle = filter.aktiv ? A.lernzielmatrix(staende, lernziele, kl().einst.zielniveaus) : matrix;
  const sicht = z.lsSicht ?? 'lernziele';
  const ids = new Set(lernziele.map((l) => l.id));
  const versuche = staende.flatMap(({ stand }) => stand.versuche.filter((v) => A.gewertet(v) && ids.has(v.lernziel)));
  const ersterVersuch = versuche.filter(A.imErsten).length, amEnde = versuche.filter((v) => v.richtig).length;
  const istHeute = (t) => t && new Date(t).toLocaleDateString('sv-SE') === heute();
  const heuteAktiv = staende.filter(({ stand }) => istHeute(stand.aktiv?.seit) || stand.versuche.some((v) => istHeute(v.t))).length;
  const fehlen = codes.filter((c) => !staende.some((x) => x.code === c));
  // Häufigste typische Fehler der Klasse in den gezeigten Lernzielen: wie viele Schüler den Fehler gerade noch machen.
  const jeFehler = new Map();
  for (const { code, stand } of staende) {
    for (const f of A.fehlerStand(stand.versuche.filter((v) => ids.has(v.lernziel) && !v.einstieg), z.index).filter((x) => x.status === 'aktiv')) {
      if (!jeFehler.has(f.fehlvorstellung)) jeFehler.set(f.fehlvorstellung, []);
      jeFehler.get(f.fehlvorstellung).push(code);
    }
  }
  const fehlerKlasse = [...jeFehler].sort((a, b) => b[1].length - a[1].length).slice(0, 5);
  const aufgaben = A.aufgabenUebersicht(staende, z.pool, z.index).aufgaben.filter((a) => ids.has(a.lernziel));
  const ansehen = ansehenListe(aufgaben).slice(0, 3);
  const zuFilter = (id) => { z.lsFilter = id; z.lsSicht = 'lernziele'; male(); wurzel.querySelector('#wer-steht-wo')?.scrollIntoView?.({ block: 'start' }); };
  const wieder = lernziele.map((l, i) => ({ l, wackelig: matrixAlle.filter((m) => m.zellen[i].status === 'wackelig').length, siegel: matrixAlle.filter((m) => A.hatSiegel(m.zellen[i].status)).length }))
    .filter((x) => x.wackelig >= 2).sort((a, b) => b.wackelig - a.wackelig || a.siegel - b.siegel)[0];
  const tafel = ansehen.find(({ a }) => a.haeufigsteFalsche)?.a ?? ansehen[0]?.a;
  const namenListe = (treffer, n = 4) => { const alle = [...treffer.keys()].map(name).sort((a, b) => a.localeCompare(b, 'de')); return alle.slice(0, n).join(', ') + (alle.length > n ? ` und ${alle.length - n} weitere` : ''); };
  const vorschlag = (titel, kopf, text, knopf) => h('div', { class: 'vorschlag' }, h('small', {}, titel), h('b', {}, kopf), h('p', {}, text), knopf);
  const { hilfe, mehr } = filter.alle;
  return h('div', { class: 'auswerten-klasse' },
    // Version 0.116: oben in einer Zeile drei Vorschläge für die nächste Stunde und die Kennzahlen.
    h('div', { class: 'auswerten-kopf' },
      h('section', { class: 'karte', id: 'naechste-stunde' }, h('h2', {}, 'Für die nächste Stunde'),
        erklaerung('Drei Vorschläge aus den Daten der gezeigten Kapitel.', 'Mit allen wiederholen: das Lernziel, an dem die meisten Kinder gerade wackeln (ab zwei). Fördern und fordern: die Filter „Braucht viel Hilfe“ und „Kann mehr“. An die Tafel: eine Aufgabe, die viele nicht gelöst haben, möglichst mit einer häufigen falschen Antwort.'),
        h('div', { class: 'vorschlaege' },
          vorschlag('Mit allen wiederholen', wieder ? kurzname(wieder.l) : 'Nichts Dringendes',
            wieder ? `${wieder.l.text.replace(/[.:]$/, '')}: ${wieder.wackelig} von ${staende.length} wackeln.` : 'Bei keinem Lernziel wackeln gerade zwei oder mehr Kinder.',
            wieder && h('button', { class: 'link', id: 'vorschlag-lernziel', onclick: () => gehe({ art: 'lernziel', id: wieder.l.id }) }, 'Lernziel ansehen')),
          vorschlag('Fördern und fordern', `${hilfe.treffer.size} fördern · ${mehr.treffer.size} fordern`,
            [hilfe.treffer.size ? `Viel Hilfe: ${namenListe(hilfe.treffer)}.` : 'Niemand braucht gerade viel Hilfe.', ' ', mehr.treffer.size ? `Kann mehr: ${namenListe(mehr.treffer)}.` : ''],
            h('span', { class: 'reihe' }, h('button', { class: 'link', id: 'vorschlag-hilfe', onclick: () => zuFilter('hilfe') }, 'Förderliste'), mehr.treffer.size > 0 && h('button', { class: 'link', id: 'vorschlag-mehr', onclick: () => zuFilter('mehr') }, 'Wer kann mehr?'))),
          vorschlag('An die Tafel', tafel ? h('span', { class: 'tafeltext' }, aufgabentext(tafel.aufgabe)) : 'Noch keine Aufgabe',
            tafel ? `${prozent(tafel.quote)} im ersten Versuch richtig${tafel.haeufigsteFalsche ? `, oft „${tafel.haeufigsteFalsche}“ (${tafel.haeufigsteAnzahl}-mal)` : ''}.` : `Erst ab ${A.GENUG_KINDER} Kindern je Aufgabe; darunter sind es zu wenig Daten.`,
            tafel && h('span', { class: 'reihe' }, h('button', { class: 'link', id: 'vorschlag-tafel', 'data-tafelbild': tafel.aufgabe, onclick: () => { z.tafel = { aufgabe: tafel.aufgabe }; male(); } }, 'Tafelbild zeigen'),
              h('button', { class: 'link', 'data-vorschau-oeffnen': tafel.aufgabe, onclick: () => inVorschau(tafel.aufgabe) }, 'in der Vorschau'))))),
      h('section', { class: 'kennzahlen kompakt', id: 'kennzahlen-klasse' },
        kennzahl(`${zellen.filter((c) => A.hatSiegel(c.status)).length} von ${zellen.length}`, 'Siegel', `${anlauf ? `${anlauf} mit Anlauf · ` : ''}im Schuljahr ${siegelJahr}`),
        kennzahl(zellen.filter((c) => c.status === 'wackelig').length, 'wackelige Stellen', 'Kind × Lernziel'),
        kennzahl(prozent(versuche.length ? ersterVersuch / versuche.length : null), 'im ersten Versuch richtig', versuche.length ? `am Ende ${prozent(amEnde / versuche.length)} · ${versuche.length} Bearbeitungen` : 'noch keine Bearbeitungen'),
        kennzahl(`${heuteAktiv} von ${codes.length}`, 'heute aktiv', fehlen.length ? `${fehlen.length} noch nie angemeldet` : null))),
    h('div', { class: 'auswerten-mitte' },
      h('section', { class: 'karte', id: 'wer-steht-wo' },
        h('div', { class: 'reihe' }, h('h2', {}, 'Wer steht wo?'),
          h('div', { class: 'umschalter', role: 'group', 'aria-label': 'Heatmap zeigt' }, [['lernziele', 'nach Lernzielen'], ['fehler', 'nach typischen Fehlern']].map(([id, text]) =>
            h('button', { 'data-sicht': id, 'aria-pressed': String(sicht === id), onclick: () => { z.lsSicht = id; male(); } }, text))),
          h('span', { class: 'rechts' }, sicht === 'lernziele' ? zustandLegende(true) : fehlerLegende())),
        filter.leiste,
        sicht === 'lernziele'
          ? [erklaerung('Eine Zeile je Kind, eine Spalte je Lernziel. Ein Klick auf den Namen öffnet das Kind, auf das Lernziel die Einzelheiten.'), heatmap(matrix, lernziele, true)]
          : fehlerHeatmap(gezeigt, lernziele),
        fehlen.length > 0 && h('p', { class: 'klein' }, `Noch nicht angemeldet: ${fehlen.map(name).join(', ')}.`)),
      h('div', { class: 'auswerten-seite' },
        // Wen fördere ich? Ohne Filter die Auffälligkeiten, mit Filter die Gründe je Kind.
        h('section', { class: 'karte', id: 'foerderung' }, h('h2', {}, filter.aktiv ? filter.aktiv.titel : 'Auffälligkeiten'),
          filter.aktiv ? filter.gruende
            : auff.length === 0 ? h('p', { class: 'klein', id: 'auffaelligkeiten' }, 'Keine Auffälligkeiten.')
              : h('ul', { class: 'liste', id: 'auffaelligkeiten' }, auff.map((a) => h('li', {}, h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code: a.code }) }, name(a.code)), `: ${lesbar(a.text)}`)))),
        h('section', { class: 'karte', id: 'fehler-klasse' }, h('h2', {}, 'Häufigste typische Fehler'),
          fehlerKlasse.length === 0 ? h('p', { class: 'klein' }, 'Gerade macht niemand einen typischen Fehler, der noch nicht überwunden ist.')
            : [erklaerung('Wie viele Kinder den Fehler gerade machen.', 'Gezählt wird, wer den Fehler in mindestens zwei verschiedenen Aufgaben gezeigt und danach noch nicht überwunden hat.'),
              balkenListe(fehlerKlasse.map(([f, wer]) => ({ name: fehlerName(f), wert: wer.length, zusatz: `· ${wer.map(name).join(', ')}` })), { format: (x) => `${x} ${x === 1 ? 'Kind' : 'Kinder'}` })]),
        h('section', { class: 'karte', id: 'ansehen-klasse' }, h('h2', {}, 'Diese Aufgaben ansehen'),
          ansehen.length === 0 ? h('p', { class: 'klein' }, `Gerade fällt keine Aufgabe auf. Gezählt werden Aufgaben, die mindestens ${A.GENUG_KINDER} Kinder bearbeitet haben.`)
            : [erklaerung('Zum Prüfen markiert, nie gelöst oder besonders schwer.'),
              h('ul', { class: 'liste ansehen' }, ansehen.map(({ a, grund }) => h('li', { 'data-aufgabe': a.aufgabe }, aufgabentext(a.aufgabe), ' ', chip(a.niveau),
                h('span', { class: 'klein' }, ` · ${grund}, ${a.bearbeitet}-mal bearbeitet, ${prozent(a.quote)} im ersten Versuch richtig`), h('br'),
                tafelbildKnopf(a.aufgabe), ' · ', h('button', { class: 'link', 'data-vorschau-oeffnen': a.aufgabe, onclick: () => inVorschau(a.aufgabe) }, 'in der Vorschau öffnen'))))],
          h('button', { class: 'link', onclick: () => gehe({ art: 'aufgaben' }) }, 'Alle Aufgaben der Klasse')))),
    // Was wiederhole ich mit allen?
    h('section', { class: 'karte', id: 'wiederholen' }, h('h2', {}, 'Lernziele im Vergleich'),
      erklaerung('Wie viele Kinder bei jedem Lernziel wo stehen. Ein Klick zeigt die Einzelheiten.'),
      lernzielBalken(matrix, lernziele)),
    an('kompetenz-klasse') && h('section', { class: 'karte', id: 'kompetenz-klasse' }, h('h2', {}, 'Kompetenzprofil der Klasse'),
      erklaerung('Anteil der Aufgaben je Kompetenz, die im ersten Versuch ohne Hilfe richtig waren.', kompetenzErklaerung), kompetenzNetz(A.kompetenzProfil(versuche, z.index), null, 'Kompetenzprofil der Klasse')),
    an('selbsteinschaetzung') && selbsteinschaetzungKlasse(staende),
    an('vorwissen') && vorwissenKlasse(staende),
    an('heft-sicherheit') && heftUndSicherheitKlasse(staende),
    ausgeblendet('klasse'));
}

// Hoftitel (ADR 0023): wer gerade einen der fünf Titel trägt, mit Namen, Punkten und Niveaustufen.
function hoftitelKlasse(staende) {
  const an = kl().einst.ehrentafel !== false;
  const v = L.hoftitelVergabe(z.pool, z.index, staende.map(({ code, stand }) => ({ id: code, stand })));
  return h('section', { class: 'karte', id: 'hoftitel-lehrer' }, h('h2', {}, 'Hoftitel'),
    erklaerung(`${an ? 'Wer gerade welchen Titel trägt.' : 'Ausgeschaltet. Eingeschaltet sähe jeder dieser Schüler seinen Titel.'} Nur das Kind selbst sieht ihn, oben in seiner Kopfzeile.`,
      'Punkte: je Meilenstein die beste Krone (F 1, G 2, M 4, E 6), dazu 1 je Siegel; ein Titel erst ab einer Krone auf G. Die Werte kommen aus den Speicherständen der Schüler und sind deshalb nicht fälschungssicher.'),
    v.length === 0 ? h('p', { class: 'klein' }, 'Noch hat niemand eine Krone auf G oder besser.')
      : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Platz', 'Hoftitel', 'Name', 'Punkte', ...L.NIVEAUS, 'Siegel'].map((x) => h('th', {}, L.NIVEAUS.includes(x) ? chip(x) : x)))),
        h('tbody', {}, v.map((e) => h('tr', { 'data-ehre': e.id },
          h('td', { class: 'zahl' }, e.platz),
          h('td', {}, e.titel.name),
          h('td', {}, h('button', { class: 'link', onclick: () => { z.tab = 'auswerten'; gehe({ art: 'schueler', code: e.id }); } }, name(e.id))),
          h('td', { class: 'zahl' }, e.wert.punkte),
          L.NIVEAUS.map((n) => h('td', { class: 'zahl' }, e.wert.kronen[n])),
          h('td', { class: 'zahl' }, e.wert.siegel)))))));
}

// Vorwissen aus dem Einstiegscheck (ADR 0014): je Kapitel, in dem jemand ihn gemacht oder übersprungen hat.
function vorwissenKlasse(staende) {
  const kapitel = z.pool.kapitel.filter((k) => staende.some(({ stand }) => stand.einstieg?.[k.id]));
  if (kapitel.length === 0) return null;
  return h('section', { class: 'karte', id: 'vorwissen' }, h('h2', {}, 'Vorwissen aus dem Einstiegscheck'),
    h('p', { class: 'klein' }, 'Ergebnisse vor dem ersten Meilenstein eines Kapitels, je Meilenstein der Anteil gelöster Aufgaben (G und M, ohne Hilfen, ein Versuch). Sie zählen für kein Lernziel und für kein Siegel.'),
    kapitel.map((k) => {
      const v = A.vorwissen(staende, z.pool, k.id);
      const verteilung = L.NIVEAUS.filter((n) => v.empfehlungen[n]).map((n) => `${v.empfehlungen[n]} × ${n}`).join(', ');
      return h('div', { class: 'vorwissen-kapitel' }, h('h3', {}, k.titel),
        h('p', {}, `${v.fertig} ${v.fertig === 1 ? 'Schüler hat' : 'Schüler haben'} den Einstiegscheck gemacht${v.uebersprungen ? `, ${v.uebersprungen} übersprungen` : ''}.${verteilung ? ` Vorgeschlagenes Niveau: ${verteilung}.` : ''}`),
        v.meilensteine.length > 0 && balkenListe(v.meilensteine.map((m) => ({ name: m.titel, wert: m.quote ?? 0, zusatz: `${m.richtig} von ${m.gesamt}` })), { max: 1, format: prozent }));
    }));
}

// Heftcheck und Sicherheitsangabe der Klasse (ADR 0014). Die Sicherheitsangabe ist eine Probe: Nach etwa vier Wochen auswerten.
function heftUndSicherheitKlasse(staende) {
  const heft = staende.map(({ code, stand }) => ({ code, ...A.heftQuote(stand) })).filter((x) => x.gesamt > 0);
  const p = A.sicherheitsProfil(staende.flatMap(({ stand }) => stand.versuche));
  if (heft.length === 0 && p.gesamt === 0) return null;
  const summe = heft.reduce((n, x) => n + x.gesamt, 0), richtig = heft.reduce((n, x) => n + x.richtig, 0);
  const auffaellig = heft.filter((x) => x.gesamt >= 2 && x.quote < 0.7);
  const sicherFalsch = staende.map(({ code, stand }) => ({ code, n: A.sicherheitsProfil(stand.versuche).sicherFalsch })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 5);
  return h('section', { class: 'karte', id: 'heft-sicherheit' }, h('h2', {}, 'Heftcheck und Sicherheitsangabe'),
    heft.length > 0 && h('div', {}, h('h3', {}, 'Heftcheck'),
      h('p', {}, `${richtig} von ${summe} Heftchecks richtig (${prozent(richtig / summe)}).`),
      auffaellig.length > 0 && h('p', { class: 'klein' }, `Weniger als 70 % richtig: ${auffaellig.map((x) => `${name(x.code)} (${x.richtig} von ${x.gesamt})`).join(', ')}. Ein Blick ins Heft lohnt sich.`)),
    p.gesamt > 0 && h('div', {}, h('h3', {}, 'Sicherheitsangabe'),
      h('table', { class: 'tabelle vierfeld' },
        h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'im 1. Versuch richtig'), h('th', {}, 'nicht im 1. Versuch'))),
        h('tbody', {},
          h('tr', {}, h('th', {}, 'sicher'), h('td', { class: 'zahl' }, p.sicherRichtig), h('td', { class: 'zahl fehlertext' }, h('b', {}, p.sicherFalsch), ' sicher falsch')),
          h('tr', {}, h('th', {}, 'unsicher'), h('td', { class: 'zahl' }, p.unsicherRichtig), h('td', { class: 'zahl' }, p.unsicherFalsch)))),
      h('p', { class: 'klein' }, '„Sicher falsch“ ist das stärkste Zeichen einer Fehlvorstellung. „Unsicher richtig“ heißt oft: Das Wissen ist da, aber noch nicht gefestigt.'),
      p.fehler.length > 0 && h('p', { class: 'klein' }, h('b', {}, 'Häufigste Fehler bei „sicher falsch“: '), p.fehler.slice(0, 3).map((f) => `${z.pool.fehlvorstellungen[f.fehlvorstellung]?.beschreibung ?? f.fehlvorstellung} (${f.anzahl}-mal)`).join('; ')),
      sicherFalsch.length > 0 && h('p', { class: 'klein' }, h('b', {}, 'Am häufigsten sicher falsch: '), sicherFalsch.map((x) => `${name(x.code)} (${x.n})`).join(', '))));
}

// Heatmap Schüler × Lernziel, nach Meilensteinen gruppiert.
// Selbsteinschätzung je Schüler: erste Wahl am Meilenstein gegen das erste erreichte Niveau (ADR 0012).
function selbsteinschaetzungKlasse(staende) {
  const zeilen = staende.map(({ code, stand }) => ({ code, ...A.selbsteinschaetzung(stand, z.pool) })).filter((x) => x.liste.length > 0);
  return h('section', { class: 'karte', id: 'selbsteinschaetzung' }, h('h2', {}, 'Selbsteinschätzung'),
    h('p', { class: 'klein' }, `Beim ersten Start eines Meilensteins wählt jeder Schüler ein Niveau. Verglichen wird es mit dem Niveau, auf dem er dort zuerst alle Lernziele nachweist. Wer vorher absteigt, hat sich überschätzt. Eine Tendenz steht ab ${A.SELBSTEINSCHAETZUNG_AB} bewerteten Meilensteinen da.`),
    zeilen.length === 0 ? h('p', { class: 'klein' }, 'Noch hat niemand einen Meilenstein mit Niveauwahl begonnen.')
      : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Name', 'Selbsteinschätzung', 'unterschätzt', 'passend', 'überschätzt'].map((t) => h('th', {}, t)))),
        h('tbody', {}, zeilen.map((x) => h('tr', {}, h('td', {}, h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code: x.code }) }, name(x.code))),
          h('td', {}, x.tendenz ? h('b', {}, x.tendenz) : h('span', { class: 'klein' }, `noch zu wenig (${x.bewertet} von ${A.SELBSTEINSCHAETZUNG_AB})`)),
          h('td', { class: 'zahl' }, x.unter), h('td', { class: 'zahl' }, x.passend), h('td', { class: 'zahl' }, x.ueber)))))));
}

function heatmap(matrix, lernziele, klickbar) {
  const gruppen = [];
  for (const l of lernziele) { const g = gruppen.at(-1); if (g?.id === l.unterkapitel) g.anzahl++; else gruppen.push({ id: l.unterkapitel, titel: l.ab ? `${l.milestone} (ab ${L.KRONEN[l.ab]})` : l.pflicht ? `${l.milestone} (Pflicht ab ${L.KRONEN[l.pflicht]})` : l.milestone, anzahl: 1 }); }
  const zeilen = [...matrix].sort((a, b) => name(a.code).localeCompare(name(b.code), 'de'));
  const kopf = (l) => (klickbar ? h('button', { class: 'spalte', 'data-lernziel': l.id, title: l.text, onclick: () => gehe({ art: 'lernziel', id: l.id }) }, l.id.split('-').pop()) : l.id.split('-').pop());
  return h('div', { class: `rollbar${klickbar ? ' heatmap-rahmen' : ''}` }, h('table', { class: 'heatmap' },
    h('thead', {},
      h('tr', {}, h('th', {}, ''), gruppen.map((g) => h('th', { colSpan: g.anzahl, class: 'gruppe' }, g.titel)), h('th', {}, '')),
      h('tr', {}, h('th', { class: 'name' }, 'Name'), lernziele.map((l) => h('th', { class: 'kurz' }, kopf(l))), h('th', { class: 'summe' }, 'Siegel'))),
    h('tbody', {}, zeilen.map((zeile) => h('tr', {},
      h('th', { class: 'name', scope: 'row' }, klickbar ? h('button', { class: 'link', 'data-schueler-zeile': zeile.code, onclick: () => gehe({ art: 'schueler', code: zeile.code }) }, name(zeile.code)) : name(zeile.code)),
      zeile.zellen.map((c, i) => (c.abstecher && c.status === 'offen'
        ? h('td', { class: 'zelle abstecher', 'data-abstecher': lernziele[i].id, title: `${name(zeile.code)} · ${lernziele[i].text}: Abstecher. Über dem Zielniveau, zählt nicht für das Kapitel.` }, '↷')
        : h('td', { class: `zelle ${c.status}`, title: `${name(zeile.code)} · ${lernziele[i].text}: ${ZUSTAND_TEXT[c.status]}${c.abstecher ? ' (Abstecher, freiwillig)' : ''}${c.bearbeitet ? ` (${c.bearbeitet} Aufgaben, Fortschritt ${c.fortschritt} von 3)` : ''}` }, ZUSTAND[c.status][1]))),
      h('td', { class: 'summe' }, zeile.zellen.filter((c) => A.hatSiegel(c.status)).length))))));
}

// ---------- Lernen sichtbar machen (ADR 0017) ----------
// Filter über der Heatmap: alle, braucht viel Hilfe, überschätzt, unterschätzt. Unter der Leiste stehen die Gründe.
function lernstandFilter(staende, lernziele, ohneFilter = ['Alle', null]) {
  const ids = lernziele.map((l) => l.id);
  const hilfe = new Map(), ueber = new Map(), unter = new Map();
  const mehr = new Map(A.kannMehr(staende, z.pool, z.index, kl().einst.zielniveaus, jetzt(), ids).map((x) => [x.code, `${x.gruende.join('; ')} (Zielniveau ${x.zielniveau}, möglich wäre ${x.naechstes})`]));
  for (const { code, stand } of staende) {
    const viel = A.vielHilfe(stand, ids);
    if (viel.length) hilfe.set(code, viel.map((x) => `${kurzname(lernziel(x.lernziel))} (${x.mitHilfe} von ${x.letzte})`).join(', '));
    const d = A.diskrepanz(stand, z.pool);
    if (d.ueberschaetzt) ueber.set(code, d.gruende.ueber.join('; '));
    if (d.unterschaetzt) unter.set(code, d.gruende.unter.join('; '));
  }
  const filter = {
    hilfe: { titel: 'Braucht viel Hilfe', treffer: hilfe, erklaerung: 'Beispiel oder Lösungsschritt in mindestens der Hälfte der letzten 10 Aufgaben eines Lernziels (ab 4 Aufgaben). Der Tipp zählt nicht.' },
    ueber: { titel: 'Überschätzt sich', treffer: ueber, erklaerung: 'Mindestens 3-mal „sicher falsch“ in den letzten 20 Aufgaben, oder am Meilenstein eher zu hoch gewählt.' },
    unter: { titel: 'Unterschätzt sich', treffer: unter, erklaerung: 'Mindestens die Hälfte von mindestens 6 „unsicher“-Antworten im ersten Versuch richtig, oder am Meilenstein eher zu niedrig gewählt.' },
    mehr: { titel: 'Kann mehr', treffer: mehr, erklaerung: 'Dreimal in Folge am Meilenstein unterschätzt, oder die letzten zwei Meilensteine der gezeigten Kapitel auf dem Zielniveau mit mindestens 80 % im ersten Versuch gemeistert (je mindestens 6 Bearbeitungen). Wer vermutlich rät oder gerade an einem Lernziel wackelt, steht hier nicht.' },
  };
  if (!filter[z.lsFilter]) z.lsFilter = null;
  const aktiv = z.lsFilter ? filter[z.lsFilter] : null;
  const knopf = (id, text, n) => h('button', { 'data-filter': id ?? 'alle', 'aria-pressed': String((z.lsFilter ?? null) === id), onclick: () => { z.lsFilter = id; male(); } }, text, n != null && h('b', {}, ` ${n}`));
  const leiste = h('div', { class: 'filterleiste', id: 'ls-filter' },
    h('div', { class: 'umschalter', role: 'group', 'aria-label': 'Schüler filtern' },
      knopf(null, ohneFilter[0], ohneFilter[1]), Object.entries(filter).map(([id, f]) => knopf(id, f.titel, f.treffer.size))));
  // Version 0.116: Die Gründe stehen neben der Heatmap, die Knöpfe darüber.
  const gruende = aktiv && h('div', { class: 'filtergruende' }, erklaerung(aktiv.erklaerung),
    aktiv.treffer.size === 0 ? h('p', { class: 'klein' }, 'Niemand in der Klasse.')
      : h('ul', { class: 'liste' }, [...aktiv.treffer].sort((a, b) => name(a[0]).localeCompare(name(b[0]), 'de')).map(([code, grund]) =>
        h('li', {}, h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code }) }, name(code)), `: ${grund}`))),
    h('button', { class: 'link', onclick: () => { z.lsFilter = null; male(); } }, 'Filter aufheben'));
  return { aktiv, leiste, gruende, alle: filter };
}

const FEHLER_ZUSTAND = { aktiv: ['Aktiv', '!'], einmal: ['Bisher nur in einer Aufgabe', '?'], ueberwunden: ['Überwunden', '✓'], nie: ['Nie gezeigt', '·'] };
const fehlerLegende = () => h('ul', { class: 'zlegende', 'aria-label': 'Zeichenerklärung' },
  Object.entries(FEHLER_ZUSTAND).map(([id, [titel, zeichen]]) => h('li', {}, h('i', { class: `zelle fv-${id}` }, zeichen), titel)));
const fehlerName = (f) => z.pool.fehlvorstellungen[f]?.beschreibung ?? f;

// Heatmap Schüler × Fehlvorstellung (ADR 0017): Überwunden heißt drei richtige Aufgaben desselben Lernziels ohne den Fehler.
function fehlerHeatmap(staende, lernziele) {
  const m = A.fehlvorstellungsMatrix(staende, z.pool, lernziele.map((l) => l.id), z.index);
  if (m.spalten.length === 0) return h('p', { class: 'klein', id: 'fehler-heatmap' }, 'In diesen Kapiteln hat noch niemand einen typischen Fehler gemacht.');
  const zeilen = [...m.zeilen].sort((a, b) => name(a.code).localeCompare(name(b.code), 'de'));
  const zelle = (code, s, c) => {
    const art = c ? c.status : 'nie';
    const titel = `${name(code)} · ${fehlerName(s.fehlvorstellung)}: ${c ? `${FEHLER_ZUSTAND[art][0]} (${c.anzahl}-mal gezeigt)` : 'nie gezeigt'}`;
    return h('td', { class: `zelle fv-${art}`, title: titel }, FEHLER_ZUSTAND[art][1]);
  };
  return h('div', { id: 'fehler-heatmap' },
    erklaerung('Eine Zeile je Kind, eine Spalte je typischem Fehler, die häufigsten links.', 'Aktiv ist ein Fehler, wenn er in mindestens zwei verschiedenen Aufgaben vorkam; ein einzelnes Vorkommen steht als „?“. Überwunden ist er, wenn danach drei Aufgaben richtig waren, in denen genau dieser Fehler möglich gewesen wäre. Taucht er wieder auf, ist er wieder aktiv.'),
    h('div', { class: 'rollbar heatmap-rahmen' }, h('table', { class: 'heatmap fehlermap' },
      h('thead', {}, h('tr', {}, h('th', { class: 'name' }, 'Name'),
        m.spalten.map((s, i) => h('th', { class: 'kurz', title: fehlerName(s.fehlvorstellung) }, String(i + 1))), h('th', { class: 'summe' }, 'aktiv'))),
      h('tbody', {}, zeilen.map((zeile) => h('tr', {},
        h('th', { class: 'name', scope: 'row' }, h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code: zeile.code }) }, name(zeile.code))),
        zeile.zellen.map((c, i) => zelle(zeile.code, m.spalten[i], c)),
        h('td', { class: 'summe' }, zeile.zellen.filter((c) => c?.status === 'aktiv').length)))))),
    h('ol', { class: 'fehlerspalten klein' }, m.spalten.map((s) => h('li', {}, fehlerName(s.fehlvorstellung), h('span', { class: 'zahlen' }, ` · ${s.aktiv} aktiv, ${s.einmal} nur einmal, ${s.ueberwunden} überwunden`)))),
    m.nieGezeigt > 0 && h('p', { class: 'klein' }, `${m.nieGezeigt} weitere typische Fehler dieser Kapitel kamen in der Klasse noch nicht vor.`));
}

// Kompetenzprofil als Netzdiagramm (ADR 0017): fünf Achsen von 0 bis 100 %, der Schüler als Fläche,
// die Klasse als gestrichelte Linie zum Vergleich. Achsen mit weniger als 6 Aufgaben bleiben grau und ohne Punkt.
function kompetenzNetz(profil, vergleich = null, titel = 'Kompetenzprofil') {
  const R = 92, M = 150, reihe = A.KOMPETENZ_REIHE;
  const winkel = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / reihe.length;
  const punkt = (i, r) => [M + r * Math.cos(winkel(i)), M + r * Math.sin(winkel(i))].map((x) => Math.round(x * 10) / 10);
  const flaeche = (p) => reihe.map((k, i) => punkt(i, R * (p[k].quote ?? 0)).join(',')).join(' ');
  const name = (k) => z.pool.kompetenzen?.[k] ?? k;
  const kurz = { symbolisch: 'Symbolisch', 'probleme-loesen': 'Probleme lösen', modellieren: 'Modellieren', argumentieren: 'Argumentieren', kommunizieren: 'Kommunizieren' };
  const leer = reihe.every((k) => profil[k].quote == null);
  const bild = svg('svg', { viewBox: '-60 10 420 280', class: 'netz', role: 'img', 'aria-label': `${titel}: ${reihe.map((k) => `${name(k)} ${profil[k].quote == null ? 'noch zu wenig' : prozent(profil[k].quote)}`).join(', ')}` },
    [0.25, 0.5, 0.75, 1].map((f) => svg('polygon', { class: 'ring', points: reihe.map((_, i) => punkt(i, R * f).join(',')).join(' ') })),
    reihe.map((k, i) => svg('line', { class: `achse${profil[k].quote == null ? ' grau' : ''}`, x1: M, y1: M, x2: punkt(i, R)[0], y2: punkt(i, R)[1] })),
    vergleich && svg('polygon', { class: 'klasse', points: flaeche(vergleich) }),
    !leer && svg('polygon', { class: 'schueler', points: flaeche(profil) }),
    reihe.map((k, i) => profil[k].quote != null && svg('circle', { class: 'punkt', cx: punkt(i, R * profil[k].quote)[0], cy: punkt(i, R * profil[k].quote)[1], r: 5 },
      svg('title', {}, `${name(k)}: ${prozent(profil[k].quote)} (${profil[k].gut} von ${profil[k].bearbeitet} Aufgaben im ersten Versuch ohne Beispiel und Lösungsschritt)`))),
    reihe.map((k, i) => { const [x, y] = punkt(i, R + 20); return svg('text', { x, y, class: `beschriftung${profil[k].quote == null ? ' grau' : ''}`, 'text-anchor': x < M - 10 ? 'end' : x > M + 10 ? 'start' : 'middle', 'dominant-baseline': y < M - 10 ? 'auto' : y > M + 10 ? 'hanging' : 'middle' }, kurz[k]); }));
  return h('div', { class: 'kompetenzprofil' }, bild,
    h('table', { class: 'tabelle kompetenztabelle' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Kompetenz'), h('th', {}, vergleich ? 'Schüler' : 'Klasse'), vergleich && h('th', {}, 'Klasse'))),
      h('tbody', {}, reihe.map((k) => h('tr', {}, h('td', {}, name(k)),
        h('td', { class: 'zahl' }, profil[k].quote == null ? h('span', { class: 'klein' }, `noch zu wenig (${profil[k].bearbeitet})`) : prozent(profil[k].quote)),
        vergleich && h('td', { class: 'zahl' }, vergleich[k].quote == null ? '–' : prozent(vergleich[k].quote)))))),
    vergleich && h('p', { class: 'klein netzlegende' }, h('i', { class: 'muster schueler' }), ' Schüler ', h('i', { class: 'muster klasse' }), ' Klasse'));
}
const kompetenzErklaerung = `Anteil der Aufgaben je prozessbezogener Kompetenz, die im ersten Versuch ohne Beispiel und Lösungsschritt richtig waren, über das ganze Schuljahr. Unter ${A.KOMPETENZ_AB} Aufgaben bleibt die Achse grau.`;

const TREND_TEXT = { weniger: 'braucht weniger Hilfe', gleich: 'gleich', mehr: 'braucht mehr Hilfe' };
const hilfeAnteil = (x) => (x == null ? '–' : prozent(x));
// Hilfebedarf je Lernziel: Anteil mit Beispiel oder Lösungsschritt in der ersten und zweiten Hälfte der Aufgaben.
function hilfebedarfTabelle(zeilen, erste) {
  return h('div', { class: 'rollbar' }, h('table', { class: 'tabelle', id: 'hilfebedarf' },
    h('thead', {}, h('tr', {}, [erste, 'Aufgaben', 'Hilfe in den letzten 10', 'erste Hälfte', 'zweite Hälfte', 'Trend'].map((t) => h('th', {}, t)))),
    h('tbody', {}, zeilen.map((x) => h('tr', {}, h('td', {}, x.name, x.viel && h('span', { class: 'marke schlecht' }, 'viel Hilfe')),
      h('td', { class: 'zahl' }, x.bearbeitet), h('td', { class: 'zahl' }, `${x.mitHilfe} von ${x.letzte}`),
      h('td', { class: 'zahl' }, hilfeAnteil(x.vorher)), h('td', { class: 'zahl' }, hilfeAnteil(x.nachher)),
      h('td', {}, x.trend ? h('span', { class: `trend ${x.trend}` }, TREND_TEXT[x.trend]) : h('span', { class: 'klein' }, `ab ${L.HILFE_TREND_AB} Aufgaben`)))))));
}

// Gestapelte Balken je Lernziel: Siegel, begonnen, wackelig, nicht begonnen.
function lernzielBalken(matrix, lernziele) {
  const reihenfolge = ['gefestigt', 'siegel', 'anlauf', 'aufzufrischen', 'unterziel', 'begonnen', 'wackelig', 'offen'];
  return h('ul', { class: 'stapel' }, lernziele.map((l, i) => {
    const anzahl = Object.fromEntries(reihenfolge.map((s) => [s, matrix.filter((m) => m.zellen[i].status === s).length]));
    const gesamt = matrix.length || 1;
    return h('li', {}, h('button', { class: 'stapelzeile', 'data-lernziel-balken': l.id, onclick: () => gehe({ art: 'lernziel', id: l.id }) },
      h('span', { class: 'stapelname' }, h('small', {}, kurzname(l)), l.text),
      h('span', { class: 'stapelbalken', role: 'img', 'aria-label': reihenfolge.map((s) => `${anzahl[s]} ${ZUSTAND[s][0]}`).join(', ') },
        reihenfolge.filter((s) => anzahl[s]).map((s) => h('i', { class: `teil zelle ${s}`, style: `flex-grow:${anzahl[s] / gesamt}`, title: `${ZUSTAND[s][0]}: ${anzahl[s]}` }, anzahl[s] / gesamt >= 0.12 ? anzahl[s] : ''))),
      h('span', { class: 'stapelzahl' }, `${anzahl.gefestigt + anzahl.siegel + anzahl.anlauf + anzahl.aufzufrischen}/${matrix.length}`)));
  }));
}

// Einfache waagerechte Balken für eine Größe (eine Farbe, Wert daneben in Textfarbe).
function balkenListe(eintraege, { max = null, format = (x) => x } = {}) {
  const groesste = max ?? Math.max(1, ...eintraege.map((e) => e.wert));
  return h('ul', { class: 'balkenliste' }, eintraege.map((e) => h('li', {},
    h('span', { class: 'bname' }, e.name),
    h('span', { class: 'bspur' }, h('i', { style: `width:${Math.max(2, Math.round((e.wert / groesste) * 100))}%` })),
    h('span', { class: 'bwert' }, format(e.wert), e.zusatz && h('small', {}, ` ${e.zusatz}`)))));
}

function lernstandLernziel(id) {
  const l = lernziel(id);
  const staende = angemeldet();
  const v = staende.flatMap(({ stand }) => stand.versuche.filter((x) => x.lernziel === id));
  const st = A.lernzielStatistik(staende, [l])[0];
  const gruppen = { gefestigt: [], siegel: [], aufzufrischen: [], unterziel: [], wackelig: [], begonnen: [], offen: [] };
  for (const { code, stand } of staende) gruppen[A.lernzielZustand(stand, id)].push(code);
  const fehler = A.fehlerZuLernziel(staende, id).slice(0, 6);
  const nachNiveau = L.NIVEAUS.map((n) => { const x = v.filter((y) => y.niveau === n); return { n, bearbeitet: x.length, quote: x.length ? x.filter(A.imErsten).length / x.length : 0 }; }).filter((x) => x.bearbeitet);
  const audit = A.aufgabenAudit(staende, z.index, 2).filter((a) => a.lernziel === id).slice(0, 5);
  return h('div', {},
    h('section', { class: 'karte' }, h('p', { class: 'klein' }, `Meilenstein ${l.milestone}`), h('h2', {}, l.text),
      l.bp && h('p', { class: 'klein', id: 'bildungsplan' }, `Bildungsplan 2016, Standard ${l.bp}`), bautAufListe(id, staende)),
    h('section', { class: 'kennzahlen' },
      kennzahl(`${st.erreicht} von ${staende.length}`, 'mit Siegel'),
      kennzahl(prozent(st.quote), 'Lösungsquote', `im ersten Versuch · am Ende richtig ${prozent(st.amEnde)} · ${st.bearbeitet} Bearbeitungen`),
      kennzahl(st.zeitMedian == null ? '–' : `${st.zeitMedian} s`, 'Zeit pro Aufgabe', 'Median'),
      kennzahl(prozent(st.hilfenAnteil), 'mit Hilfekärtchen')),
    h('section', { class: 'karte' }, h('div', { class: 'reihe' }, h('h2', {}, 'Wer steht wo?'), h('span', { class: 'rechts' }, zustandLegende(true))),
      h('div', { class: 'vierspaltig' }, Object.entries(gruppen).map(([s, liste]) => h('div', { class: `gruppenliste ${s}` },
        h('h3', {}, h('i', { class: `zelle ${s}` }, ZUSTAND[s][1]), `${ZUSTAND[s][0]} (${liste.length})`),
        liste.length ? h('ul', {}, liste.map((c) => h('li', {}, h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code: c }) }, name(c))))) : h('p', { class: 'klein' }, 'niemand'))))),
    h('div', { class: 'zweispaltig' },
      h('section', { class: 'karte', id: 'fehler-lernziel' }, h('h2', {}, 'Häufigste typische Fehler'),
        fehler.length === 0 ? h('p', { class: 'klein' }, 'Noch keine typischen Fehler erkannt.')
          : balkenListe(fehler.map((f) => ({ name: z.pool.fehlvorstellungen[f.fehlvorstellung]?.beschreibung ?? f.fehlvorstellung, wert: f.anzahl, zusatz: `· ${f.schueler.length} Schüler` })), { format: (x) => `${x}-mal` })),
      an('niveau-quote') && h('section', { class: 'karte', id: 'niveau-quote' }, h('h2', {}, 'Lösungsquote nach Niveau'),
        nachNiveau.length === 0 ? h('p', { class: 'klein' }, 'Noch keine Aufgaben bearbeitet.')
          : balkenListe(nachNiveau.map((x) => ({ name: [chip(x.n), ` ${L.NIVEAU_NAMEN[x.n]}`], wert: x.quote, zusatz: `· ${x.bearbeitet} Bearbeitungen` })), { max: 1, format: prozent }))),
    (() => {
      const zeilen = staende.map(({ code, stand }) => ({ name: h('button', { class: 'link', onclick: () => gehe({ art: 'schueler', code }) }, name(code)), sortiert: name(code), ...L.hilfebedarf(stand, id) }))
        .filter((x) => x.bearbeitet > 0).sort((a, b) => Number(b.viel) - Number(a.viel) || a.sortiert.localeCompare(b.sortiert, 'de'));
      return zeilen.length > 0 && h('section', { class: 'karte' }, h('h2', {}, 'Hilfebedarf'),
        h('p', { class: 'klein' }, 'Wie oft jeder Schüler hier Beispiel oder Lösungsschritt aufgedeckt hat und ob es mit der Zeit weniger wird. Der Tipp zählt nicht, weil er sich von selbst öffnet.'),
        hilfebedarfTabelle(zeilen, 'Name'));
    })(),
    an('schwierigste') && audit.length > 0 && h('section', { class: 'karte', id: 'schwierigste' }, h('h2', {}, 'Schwierigste Aufgaben zu diesem Lernziel'),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Aufgabe', 'Niveau', 'AFB', 'Bearbeitet', 'Lösungsquote', 'Häufigste falsche Antwort'].map((t) => h('th', {}, t)))),
        h('tbody', {}, audit.map((a) => h('tr', {}, h('td', {}, aufgabentext(a.aufgabe), a.auffaellig && h('span', { class: 'marke schlecht' }, 'Prüfen'),
          h('button', { class: 'link', 'data-tafelbild': a.aufgabe, onclick: () => { z.tafel = { aufgabe: a.aufgabe }; male(); } }, ' Tafelbild')), h('td', {}, a.niveau && chip(a.niveau)),
          h('td', { class: 'zahl' }, ['', 'I', 'II', 'III'][a.afb] ?? ''), h('td', { class: 'zahl' }, a.bearbeitet), h('td', {}, balken(a.quote)),
          h('td', {}, a.haeufigsteFalsche ? `${a.haeufigsteFalsche} (${a.haeufigsteAnzahl}-mal)` : '–'))))))),
    ausgeblendet('lernziel'));
}

// Version 0.116 (ADR 0098): links die Klassenliste mit Suche, rechts das Kind. Die Berichte zum Kind stehen oben bei ihm.
function schuelerListe(code) {
  const suche = (z.lsSuche ?? '').toLowerCase();
  const passt = (c) => !suche || name(c).toLowerCase().includes(suche);
  const marke = (c) => {
    const stand = z.staende.find((x) => x.code === c)?.stand;
    if (!stand) return ['nie', 'nicht angemeldet', '–'];
    const n = A.auffaelligkeiten(stand, ziel(c), jetzt()).length;
    return n ? ['auffaellig', `${n} ${n === 1 ? 'Auffälligkeit' : 'Auffälligkeiten'}`, '!'] : null;
  };
  return h('nav', { class: 'karte schuelerliste', id: 'schuelerliste', 'aria-label': 'Schüler der Klasse' },
    h('input', { type: 'search', id: 'schueler-suche', placeholder: 'Name suchen', 'aria-label': 'Name suchen', value: z.lsSuche ?? '',
      oninput: (ev) => { z.lsSuche = ev.target.value; const s = z.lsSuche.toLowerCase(); for (const b of wurzel.querySelectorAll('[data-schueler-liste]')) b.hidden = Boolean(s) && !b.dataset.name.toLowerCase().includes(s); } }),
    h('div', { class: 'schuelerliste-namen' }, alleCodes().map((c) => { const m = marke(c); return h('button', { class: c === code ? 'aktiv' : '', 'data-schueler-liste': c, 'data-name': name(c), hidden: !passt(c), 'aria-current': c === code ? 'page' : null, onclick: () => gehe({ art: 'schueler', code: c }) },
      h('span', {}, name(c)), m && h('i', { class: `listenmarke ${m[0]}`, title: m[1], 'aria-label': m[1] }, m[2])); })));
}
function lernstandSchueler(code) {
  const notiz = h('textarea', { rows: 3, placeholder: z.schule ? 'Notiz, für alle Lehrkräfte der Klasse' : 'Notiz, nur für dich', value: kl().notizen[code] ?? '',
    onchange: (ev) => { const text = ev.target.value; aendere((k) => { k.notizen[code] = text; if (z.schule) (k.notizVon ??= {})[code] = z.schule.kuerzel; }); } });
  return h('div', { class: 'auswerten-schueler' },
    schuelerListe(code),
    h('div', { class: 'auswerten-kind' },
      h('section', { class: 'karte kindkopf' },
        h('div', { class: 'reihe' },
          h('h2', { id: 'kind-name' }, name(code)), h('span', { class: 'klein' }, code),
          h('label', { class: 'klein' }, 'Zielniveau ', zielWahl(code)),
          kindKapitelWahl(),
          h('span', { class: 'rechts reihe' }, berichtKnoepfe(code, 'seite'))),
        nachrichtFeld(code, 'seite')),
      einzelInhalt(code),
      h('section', { class: 'karte' }, h('h2', {}, 'Notiz'), notiz),
      ausgeblendet('schueler')));
}

// ---------- Aufgaben (0.35): Welche Aufgaben funktionieren nicht, und welche greife ich an der Tafel auf? ----------
// Oben die Aufgaben zum Ansehen, darunter alle Aufgaben mit sechs Spalten. Weitere Spalten und die Gruppen schaltet die Ansicht ein.
// Aufgabenmeldungen stehen oben, solange eine offen ist, sonst unten.
const tafelbildKnopf = (id) => h('button', { class: 'link', 'data-tafelbild': id, onclick: () => { z.tafel = { aufgabe: id }; male(); } }, 'Tafelbild');
// Spalten der Tabelle „Alle Aufgaben“: die ersten sechs immer, die übrigen nach der Ansicht.
const AUFGABEN_SPALTEN = [
  { titel: 'Aufgabe', zelle: (a) => h('td', {}, aufgabentext(a.aufgabe), a.auffaellig && h('span', { class: 'marke schlecht' }, 'Prüfen'), h('br'), kennungMitMelden(a.aufgabe)) },
  { titel: 'Lernziel', zelle: (a) => { const l = lernziel(a.lernziel); return h('td', { title: l?.text ?? '' }, l ? kurzname(l) : a.milestone?.titel ?? ''); } },
  { titel: 'Niveau', zelle: (a) => h('td', {}, chip(a.niveau)) },
  { titel: 'Bearbeitet', zelle: (a) => h('td', { class: 'zahl' }, a.bearbeitet) },
  { titel: 'Lösungsquote', zelle: (a) => h('td', {}, a.bearbeitet ? balken(a.quote) : '–') },
  { titel: 'Häufigste falsche Antwort', zelle: (a) => h('td', {}, a.haeufigsteFalsche ? `${a.haeufigsteFalsche} (${a.haeufigsteAnzahl}-mal)` : '–') },
  { id: 'spalte-afb', titel: 'AFB', zelle: (a) => h('td', { class: 'zahl' }, ['', 'I', 'II', 'III'][a.afb] ?? '') },
  { id: 'spalte-typ', titel: 'Typ', zelle: (a) => h('td', {}, A.FORMAT_NAMEN[a.format] ?? a.format) },
  { id: 'spalte-erster', titel: 'Am Ende richtig', zelle: (a) => h('td', { class: 'zahl' }, prozent(a.amEnde)) },
  { id: 'spalte-abbrueche', titel: 'Abgebrochen', zelle: (a) => h('td', { class: 'zahl' }, a.abbrueche || '–') },
  { id: 'spalte-zeit', titel: 'Zeit', zelle: (a) => h('td', { class: 'zahl' }, a.zeitMedian == null ? '–' : `${a.zeitMedian} s`) },
];
// Zum Ansehen: zum Prüfen markiert, bearbeitet und nie gelöst, dazu die fünf schwierigsten. Höchstens zehn.
// Lehrer-Audit 0.116 (B05): nur Aufgaben, die mindestens drei verschiedene Kinder bearbeitet haben.
function ansehenListe(alle) {
  const aufgaben = alle.filter(A.genugDaten);
  const gesehen = new Map();
  const nimm = (liste, grund) => { for (const a of liste) if (!gesehen.has(a.aufgabe)) gesehen.set(a.aufgabe, { a, grund }); };
  nimm(aufgaben.filter((a) => a.auffaellig), 'zum Prüfen markiert');
  nimm(A.aufgabenSicht(aufgaben, 'nieGeloest'), `von ${A.GENUG_KINDER} oder mehr Kindern bearbeitet, nie gelöst`);
  nimm(A.aufgabenSicht(aufgaben, 'schwierig').filter((a) => a.quote < 1).slice(0, 5), 'schwer');
  return [...gesehen.values()].slice(0, 10);
}
function aufgabenAuswertung() {
  if (z.staende.length === 0) return h('section', { class: 'karte' }, h('p', {}, 'Noch gibt es keine Daten. Sobald Schüler Aufgaben bearbeiten, erscheint hier die Auswertung.'));
  const u = A.aufgabenUebersicht(z.staende, z.pool, z.index);
  const f = (z.aufg ??= { sicht: 'schwierig', milestone: '', afb: '', format: '', niveau: '', alle: false, gruppe: 'afb' });
  // Ein Filter auf eine ausgeblendete Spalte gilt nicht weiter.
  if (!an('spalte-afb')) f.afb = '';
  if (!an('spalte-typ')) f.format = '';
  const setze = (feld) => (e) => { f[feld] = e.target.value; f.alle = false; male(); };
  const wahl = (feld, id, leer, optionen) => h('label', {}, h('span', { class: 'klein' }, leer[0]),
    h('select', { id, onchange: setze(feld) }, leer[1] && h('option', { value: '' }, leer[1]), optionen.map(([wert, text]) => h('option', { value: wert, selected: String(f[feld]) === String(wert) }, text))));
  const meilensteine = [...new Map(u.aufgaben.filter((a) => a.milestone).map((a) => [a.milestone.id, a.milestone.titel]))];
  const liste = A.aufgabenSicht(u.aufgaben, f.sicht, f);
  const sichtbar = f.alle ? liste : liste.slice(0, 20);
  const spalten = AUFGABEN_SPALTEN.filter((sp) => !sp.id || an(sp.id));
  const ansehen = ansehenListe(u.aufgaben);
  const bearbeitet = u.aufgaben.filter((a) => a.bearbeitet > 0).length;
  const GRUPPEN = { afb: ['Anforderungsbereich', 'AFB', u.afb, (g) => g.name], format: ['Aufgabentyp', 'Aufgabentyp', u.format, (g) => g.name],
    niveau: ['Niveau', 'Niveau', u.niveau, (g) => [chip(g.wert), ` ${L.NIVEAU_NAMEN[g.wert]}`]] };
  const [, erste, gruppe, zeige] = GRUPPEN[f.gruppe] ?? GRUPPEN.afb;
  return h('div', {},
    h('section', { class: 'karte', id: 'ansehen' }, h('h2', {}, 'Diese Aufgaben solltest du dir ansehen'),
      h('p', { class: 'klein', id: 'aufg-ueberblick' }, `${bearbeitet} von ${u.aufgaben.length} Aufgaben bearbeitet · ${A.aufgabenSicht(u.aufgaben, 'nieGeloest').length} nie gelöst · ${u.aufgaben.filter((a) => a.auffaellig).length} zum Prüfen markiert`),
      ansehen.length === 0 ? h('p', { class: 'klein' }, `Gerade fällt keine Aufgabe auf. Gezählt werden Aufgaben, die mindestens ${A.GENUG_KINDER} Kinder bearbeitet haben.`)
        : h('ul', { class: 'liste ansehen' }, ansehen.map(({ a, grund }) => h('li', { 'data-aufgabe': a.aufgabe },
          h('span', { class: `marke${grund === 'schwer' ? '' : ' schlecht'}` }, grund), ' ', aufgabentext(a.aufgabe), ' ', chip(a.niveau),
          h('span', { class: 'klein' }, ` · ${a.bearbeitet}-mal bearbeitet, ${prozent(a.quote)} im ersten Versuch richtig${a.haeufigsteFalsche ? `, oft „${a.haeufigsteFalsche}“` : ''} · `),
          tafelbildKnopf(a.aufgabe), ' · ', h('button', { class: 'link', 'data-vorschau-oeffnen': a.aufgabe, onclick: () => inVorschau(a.aufgabe) }, 'in der Vorschau öffnen'), ' ', kennungMitMelden(a.aufgabe))))),
    h('section', { class: 'karte', id: 'alle-aufgaben' }, h('h2', {}, 'Alle Aufgaben'),
      h('div', { class: 'filter' },
        wahl('sicht', 'aufg-sicht', ['Zeige', null], Object.entries(A.AUFGABEN_SICHTEN).map(([id, x]) => [id, x.titel])),
        wahl('milestone', 'aufg-meilenstein', ['Meilenstein', 'Alle Meilensteine'], meilensteine),
        wahl('niveau', 'aufg-niveau', ['Niveau', 'Alle'], L.NIVEAUS.map((n) => [n, `${n} · ${L.NIVEAU_NAMEN[n]}`])),
        an('spalte-afb') && wahl('afb', 'aufg-afb', ['AFB', 'Alle'], Object.entries(A.AFB_NAMEN)),
        an('spalte-typ') && wahl('format', 'aufg-format', ['Aufgabentyp', 'Alle'], u.format.map((g) => [g.wert, g.name]))),
      f.sicht === 'nie' && h('p', { class: 'klein' }, 'Gezeigt werden nur Aufgaben aus Lernzielen und Niveaustufen, an denen die Klasse schon gearbeitet hat. Sie hätten also drankommen können.'),
      liste.length === 0 ? h('p', { class: 'klein', id: 'aufg-leer' }, 'Keine Aufgabe passt zu dieser Auswahl.') : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle', id: 'aufg-liste' },
        h('thead', {}, h('tr', {}, spalten.map((sp) => h('th', {}, sp.titel)))),
        h('tbody', {}, sichtbar.map((a) => h('tr', { 'data-aufgabe': a.aufgabe }, spalten.map((sp) => sp.zelle(a))))))),
      liste.length > sichtbar.length && h('button', { class: 'schlicht', id: 'aufg-alle', onclick: () => { f.alle = true; male(); } }, `Alle ${liste.length} Aufgaben zeigen`)),
    an('gruppen') && h('section', { class: 'karte', id: 'gruppen' },
      h('div', { class: 'reihe' }, h('h2', {}, 'Nach Gruppen'),
        h('div', { class: 'umschalter', role: 'group', 'aria-label': 'Gruppiert nach' }, Object.entries(GRUPPEN).map(([id, [text]]) =>
          h('button', { 'data-gruppe': id, 'aria-pressed': String((f.gruppe ?? 'afb') === id), onclick: () => { f.gruppe = id; male(); } }, text)))),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle gruppen' },
        h('thead', {}, h('tr', {}, [erste, 'Aufgaben im Pool', 'davon bearbeitet', 'Bearbeitungen', 'Lösungsquote', 'Am Ende richtig', 'Abgebrochen', 'Zeit pro Aufgabe'].map((t) => h('th', {}, t)))),
        h('tbody', {}, gruppe.map((g) => h('tr', {}, h('td', {}, zeige(g)), h('td', { class: 'zahl' }, g.imPool), h('td', { class: 'zahl' }, g.genutzt), h('td', { class: 'zahl' }, g.bearbeitet),
          h('td', {}, g.bearbeitet ? balken(g.quote) : '–'), h('td', { class: 'zahl' }, prozent(g.amEnde)), h('td', { class: 'zahl' }, g.abbrueche || '–'),
          h('td', { class: 'zahl' }, g.zeitMedian == null ? '–' : `${g.zeitMedian} s`))))))),
    ausgeblendet('aufgaben', 'spalten'));
}

// ---------- Seite eines Schülers ----------
// Oben drei Kennzahlen, darunter der Weg über die Lernziele, dann Balken und Fehler. Das Protokoll ist zugeklappt.
function heftUndSicherText(stand) {
  const heft = A.heftQuote(stand), sicher = A.sicherheitsProfil(stand.versuche);
  return [heft.gesamt ? ` · Heftcheck ${heft.richtig} von ${heft.gesamt} richtig` : '', sicher.gesamt ? ` · ${sicher.sicherFalsch}-mal sicher falsch` : ''].join('');
}
// Der Diagnosebericht (PDF) zeigt immer dasselbe, unabhängig von der Ansicht. Ohne Kompetenzprofil, Nutzung der Hilfekärtchen
// und Hilfebedarf (0.35); Versuchsverlauf und Versuchsprotokoll waren nie darin.
const DIAGNOSEBERICHT = new Set(['meilensteine-schueler', 'afb-schueler', 'niveauverlauf']);
// Lehrer-Audit 0.116 (B06): Kindseite und Diagnosebericht zeigen ein Kapitel, anfangs das Aktuelle Kapitel, oder das ganze Schuljahr.
const JAHR = 'jahr';
function kindKapitel() {
  const da = new Set(A.lernzieleMitAufgaben(z.pool, z.index).map((l) => l.kapitel));
  const wahl = z.kindKapitel ?? aktKap();
  return wahl !== JAHR && da.has(wahl) ? wahl : JAHR;
}
const kapitelTitel = (id) => { const i = z.pool.kapitel.findIndex((k) => k.id === id); return i < 0 ? id : `Kapitel ${i + 1} · ${z.pool.kapitel[i].titel}`; };
function kindKapitelWahl() {
  const da = new Set(A.lernzieleMitAufgaben(z.pool, z.index).map((l) => l.kapitel)), wahl = kindKapitel();
  return h('label', { class: 'klein' }, 'Zeige ', h('select', { id: 'kind-kapitel', onchange: (ev) => { z.kindKapitel = ev.target.value; male(); } },
    z.pool.kapitel.filter((k) => da.has(k.id)).map((k) => h('option', { value: k.id, selected: wahl === k.id }, `${kapitelTitel(k.id)}${k.id === aktKap() ? ' (aktuell)' : ''}`)),
    h('option', { value: JAHR, selected: wahl === JAHR }, 'Ganzes Schuljahr')));
}
function einzelInhalt(code, fuerDruck = false) {
  const stand = z.staende.find((s) => s.code === code)?.stand;
  if (!stand) return h('section', { class: 'karte' }, h('p', {}, `${name(code)} hat sich noch nicht angemeldet.`));
  const k = A.kennzahlen(stand, ziel(code), jetzt());
  const auff = A.auffaelligkeiten(stand, ziel(code), jetzt());
  const maengel = A.pruefeStand(stand, ziel(code));
  const kap = kindKapitel();
  const alleZiele = A.lernzieleMitAufgaben(z.pool, z.index);
  const lernziele = kap === JAHR ? alleZiele : alleZiele.filter((l) => l.kapitel === kap);
  const imKapitel = new Set(lernziele.map((l) => l.id));
  // Siegel im Kapitel: Pflicht-Lernziele ohne Extra-Meilensteine; ein Abstecher zählt nur, wenn er ein Siegel hat (wie unter Auswerten › Klasse).
  const zellen = A.lernzielmatrix([{ code, stand }], lernziele.filter((l) => !z.index.meilensteinVon.get(l.id)?.extra), kl().einst.zielniveaus)[0].zellen.filter((c) => !c.abstecher || A.hatSiegel(c.status));
  const siegelKap = zellen.filter((c) => A.hatSiegel(c.status)).length;
  const protokoll = [...stand.versuche].reverse();
  const afb = A.afbProfil(stand, z.index), nutzung = A.hilfenNutzung(stand);
  const fehlerRang = { aktiv: 0, einmal: 1, ueberwunden: 2 };
  const fehler = A.fehlerStand(stand.versuche.filter((v) => !v.einstieg && imKapitel.has(v.lernziel)), z.index).sort((a, b) => fehlerRang[a.status] - fehlerRang[b.status] || b.anzahl - a.anzahl).slice(0, fuerDruck ? 4 : 8);
  const hilfe = lernziele.map((l) => ({ name: `${kurzname(l)} ${l.text}`, ...L.hilfebedarf(stand, l.id) })).filter((x) => x.bearbeitet >= L.HILFE_MIN);
  const d = A.diskrepanz(stand, z.pool);
  const zuletzt = k.minutenStill == null ? 'noch nie' : k.minutenStill < 2 ? 'gerade eben' : k.minutenStill < 60 ? `vor ${k.minutenStill} min` : new Date(k.letzteAktivitaet).toLocaleDateString('de-DE');
  const gruppen = [];
  for (const l of lernziele) { const g = gruppen.at(-1); if (g?.id === l.unterkapitel) g.ziele.push(l); else gruppen.push({ id: l.unterkapitel, titel: l.milestone, ziele: [l] }); }
  const quote = (x) => ({ wert: x.quote ?? 0, zusatz: x.quote == null ? `· zu wenig Daten (${x.bearbeitet} von ${A.URTEIL_AB} Bearbeitungen)` : `· ${x.bearbeitet} Bearbeitungen` });
  const zeigt = (id) => (fuerDruck ? DIAGNOSEBERICHT.has(id) : an(id));
  return h('div', { class: 'schuelerseite' },
    h('section', { class: 'kennzahlen' },
      kap === JAHR ? kennzahl(`${k.siegel} von ${lernziele.length}`, 'Siegel im Schuljahr', k.rang)
        : kennzahl(`${siegelKap} von ${zellen.length}`, 'Siegel im Kapitel', `${k.siegel} im Schuljahr · ${k.rang}`),
      kennzahl(ziel(code), 'Zielniveau', L.NIVEAU_NAMEN[ziel(code)]),
      kennzahl(zuletzt, 'zuletzt aktiv')),
    h('p', { class: 'klein nebenwerte' }, `${k.gewertet} Bearbeitungen · ${prozent(k.quote)} im ersten Versuch richtig · ${prozent(k.amEnde)} am Ende richtig · ${k.hilfekaertchen} Hilfekärtchen · ${k.hilferufe} Hilferufe · ${prozent(k.trainingAnteil)} Training`,
      heftUndSicherText(stand)),
    A.ersterDurchgang(stand, parseInt(z.klasse, 10)).map((a) => h('p', { class: 'erster-durchgang', id: 'erster-durchgang' }, h('b', {}, `Erster Durchgang Klasse ${a.stufe}: `),
      `${a.siegel} Siegel, ${a.bearbeitet} Aufgaben, davon ${a.geloest} gelöst${a.klasse ? `, in der Klasse ${a.klasse}` : ''}${a.schuljahr ? ` (${a.schuljahr})` : ''}, bis ${new Date(a.bis).toLocaleDateString('de-DE')}. `,
      h('span', { class: 'klein' }, 'Diese Siegel und Kronen liegen im Archiv; im zweiten Durchgang zählt nur Neues. Münzen, Wappen und Rang sind geblieben.'))),
    (d.ueberschaetzt || d.unterschaetzt) && h('p', { class: 'diskrepanz', id: 'diskrepanz' }, h('b', {}, 'Einschätzung passt nicht: '),
      [d.ueberschaetzt && `überschätzt sich (${d.gruende.ueber.join('; ')})`, d.unterschaetzt && `unterschätzt sich (${d.gruende.unter.join('; ')})`].filter(Boolean).join(' · ')),
    (auff.length > 0 || maengel.length > 0) && h('ul', { class: 'liste hinweise' }, auff.map((a) => h('li', {}, lesbar(a.text))), maengel.map((m) => h('li', { class: 'fehlertext' }, `Speicherstand passt nicht zum Protokoll: ${m}`))),
    h('section', { class: 'karte' }, h('div', { class: 'reihe' }, h('h2', {}, 'Weg über die Lernziele'), h('span', { class: 'rechts' }, zustandLegende())),
      h('div', { class: 'weg' }, gruppen.map((g) => h('div', { class: 'weggruppe' }, h('small', {}, g.titel),
        h('div', { class: 'wegzellen' }, g.ziele.map((l) => {
          const s = A.lernzielZustand(stand, l.id);
          const titel = `${l.text}: ${ZUSTAND_TEXT[s]}`;
          return fuerDruck ? h('i', { class: `zelle ${s}`, title: titel }, ZUSTAND[s][1])
            : h('button', { class: `zelle ${s}`, title: titel, 'aria-label': titel, onclick: () => gehe({ art: 'lernziel', id: l.id }) }, ZUSTAND[s][1]);
        })))))),
    // Fest: Weg, Typische Fehler, Hilfebedarf (0.35). Der Rest folgt der Ansicht; der Diagnosebericht hat festen Inhalt.
    h('div', { class: 'zweispaltig' },
      h('section', { class: 'karte', id: 'fehler-schueler' }, h('h2', {}, 'Typische Fehler'),
        fehler.length ? [balkenListe(fehler.map((f) => ({ name: [h('i', { class: `zelle fv-${f.status}`, title: FEHLER_ZUSTAND[f.status][0] }, FEHLER_ZUSTAND[f.status][1]), ' ', fehlerName(f.fehlvorstellung)], wert: f.anzahl, zusatz: f.status === 'ueberwunden' ? '· überwunden' : f.status === 'einmal' ? '· bisher nur in einer Aufgabe' : '' })), { format: (x) => `${x}-mal` }),
          h('p', { class: 'klein' }, 'Aktive Fehler oben: in mindestens zwei verschiedenen Aufgaben gezeigt. Überwunden heißt: danach drei Aufgaben richtig, in denen genau dieser Fehler möglich gewesen wäre.')]
          : h('p', { class: 'klein' }, 'Noch keine typischen Fehler erkannt.')),
      zeigt('niveauverlauf') && h('section', { class: 'karte', id: 'niveauverlauf' }, h('h2', {}, 'Niveau der letzten Aufgaben'),
        k.niveauverlauf.length ? h('p', { class: 'verlauf' }, k.niveauverlauf.slice(-40).map(chip)) : h('p', { class: 'klein' }, 'Noch keine Aufgaben.'),
        h('p', { class: 'klein' }, 'Links die älteren, rechts die neuesten Aufgaben.'))),
    !fuerDruck && hilfe.length > 0 && h('section', { class: 'karte' }, h('h2', {}, 'Hilfebedarf'),
      h('p', { class: 'klein' }, `Lernziele mit mindestens ${L.HILFE_MIN} Aufgaben: Wie oft Beispiel oder Lösungsschritt aufgedeckt wurden und ob es weniger wird.`),
      hilfebedarfTabelle(hilfe, 'Lernziel')),
    zeigt('meilensteine-schueler') && meilensteineVon(code, stand, kap),
    zeigt('versuchsverlauf') && versuchsverlaufKarte(stand),
    zeigt('kompetenz-schueler') && h('section', { class: 'karte', id: 'kompetenz-schueler' }, h('h2', {}, 'Kompetenzprofil'),
      h('p', { class: 'klein' }, kompetenzErklaerung),
      kompetenzNetz(A.kompetenzProfil(stand.versuche, z.index), A.kompetenzProfil(z.staende.flatMap((x) => x.stand.versuche), z.index), `Kompetenzprofil von ${name(code)}`)),
    h('div', { class: 'zweispaltig' },
      zeigt('afb-schueler') && h('section', { class: 'karte', id: 'afb-schueler' }, h('h2', {}, 'Lösungsquote nach Anforderungsbereich'),
        h('p', { class: 'klein' }, 'Im ersten Versuch richtig, über alle Niveaustufen.'),
        balkenListe([{ name: 'AFB I · Reproduzieren', ...quote(afb[1]) }, { name: 'AFB II · Zusammenhänge', ...quote(afb[2]) }, { name: 'AFB III · Verallgemeinern', ...quote(afb[3]) }], { max: 1, format: prozent })),
      zeigt('hilfewirkung') && h('section', { class: 'karte', id: 'hilfewirkung' }, h('h2', {}, 'Nutzung der Hilfekärtchen'),
        nutzung.mit === 0 ? h('p', { class: 'klein' }, `Noch kein Kärtchen gezogen (${nutzung.bearbeitet} Bearbeitungen).`)
          : [h('p', { class: 'klein' }, `Bei ${nutzung.mit} von ${nutzung.bearbeitet} Bearbeitungen wurde mindestens ein Kärtchen gezogen. Die Balken zeigen, wie oft die Aufgabe danach gelöst war. Das sagt nichts über die Wirkung: Ein Kärtchen zieht, wer schon feststeckt.`),
            balkenListe([['tipp', 'Tipp'], ['beispiel', 'Beispiel'], ['loesungsschritt', 'Lösungsschritt']].filter(([id]) => nutzung.je[id].gezogen > 0).map(([id, titel]) => ({ name: titel, wert: nutzung.je[id].danachGeloest / nutzung.je[id].gezogen, zusatz: `· ${nutzung.je[id].danachGeloest} von ${nutzung.je[id].gezogen} danach gelöst` })), { max: 1, format: prozent })])),
    zeigt('versuchsprotokoll') && h('section', { class: 'karte', id: 'versuchsprotokoll' }, h('h2', {}, `Versuchsprotokoll (${protokoll.length})`),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Wann', 'Aufgabe', 'Niveau', 'Gelöst', 'Versuche', 'Hilfekärtchen', 'Dauer', 'Erkannter Fehler'].map((t) => h('th', {}, t)))),
        h('tbody', {}, protokoll.map((v) => h('tr', {}, h('td', {}, new Date(v.t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })),
          h('td', {}, aufgabentext(v.aufgabe)), h('td', {}, chip(v.niveau)), h('td', {}, v.richtig ? 'ja' : 'nein'), h('td', { class: 'zahl' }, v.versuche), h('td', { class: 'zahl' }, v.hilfen),
          h('td', { class: 'zahl' }, `${v.dauer} s`), h('td', {}, (v.fehlvorstellungen ?? []).map((f) => z.pool.fehlvorstellungen[f]?.beschreibung ?? f).join(' ')))))))));
}
// Liste „baut auf“ (ADR 0017): Voraussetzungen mit Siegeln der Klasse, dazu was darauf aufbaut.
function bautAufListe(id, staende) {
  const b = A.bautAuf(z.pool, id);
  const mitSiegel = (lz) => staende.filter(({ stand }) => stand.lernziele[lz]).length;
  const eintrag = (x) => h('li', {}, z.index.lernzielMitAufgaben.has(x.id)
    ? [h('button', { class: 'link', onclick: () => gehe({ art: 'lernziel', id: x.id }) }, `${x.milestone}: ${x.text}`), h('span', { class: 'klein' }, ` · ${mitSiegel(x.id)} von ${staende.length} mit Siegel`)]
    : [`${x.milestone}: ${x.text}`, h('span', { class: 'klein' }, ' · noch ohne Aufgaben')]);
  return h('div', { class: 'bautauf', id: 'baut-auf' },
    h('div', {}, h('h3', {}, 'Baut auf'), b.auf.length ? h('ul', { class: 'liste' }, b.auf.map(eintrag)) : h('p', { class: 'klein' }, 'Nur auf Grundschulstoff.')),
    b.darauf.length > 0 && h('div', {}, h('h3', {}, 'Darauf baut auf'), h('ul', { class: 'liste' }, b.darauf.map(eintrag))));
}
// Versuchsverlauf (ADR 0017): die letzten 20 Aufgaben mit erstem und zweitem Versuch. Nur für die Lehrkraft.
const KARTEN_KURZ = { tipp: 'Tipp', beispiel: 'Beispiel', loesungsschritt: 'Lösungsschritt' };
function versuchsverlaufKarte(stand) {
  const verlauf = A.versuchsverlauf(stand, 20);
  if (verlauf.length === 0) return null;
  const richtigText = (v) => (v.richtig ? (v.zweiter == null ? 'richtig' : 'im 2. Versuch richtig') : 'nicht gelöst');
  return h('section', { class: 'karte', id: 'versuchsverlauf' }, h('h2', {}, 'Versuchsverlauf'),
    h('p', { class: 'klein' }, 'Die letzten 20 Aufgaben, neueste oben: was im ersten und im zweiten Versuch eingegeben wurde, welcher typische Fehler darin steckt und welche Hilfekärtchen offen waren.'),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle verlauf-tabelle' },
      h('thead', {}, h('tr', {}, ['Wann', 'Aufgabe', 'Niveau', '1. Versuch', '2. Versuch', 'Ergebnis', 'Erkannter Fehler', 'Hilfekärtchen'].map((t) => h('th', {}, t)))),
      h('tbody', {}, verlauf.map((v) => h('tr', { class: v.richtig ? '' : 'falsch' },
        h('td', {}, new Date(v.t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })),
        h('td', {}, aufgabentext(v.aufgabe), v.art && [' ', h('span', { class: 'marke' }, v.art)]), h('td', {}, chip(v.niveau)),
        h('td', { class: 'eingabe' }, v.erster || '–', v.sicher != null && h('small', {}, v.sicher ? ' (sicher)' : ' (unsicher)')),
        h('td', { class: 'eingabe' }, v.zweiter || '–'),
        h('td', {}, richtigText(v)),
        h('td', {}, v.fehlvorstellungen.map(fehlerName).join(' ') || '–'),
        h('td', {}, v.karten.map((k) => KARTEN_KURZ[k]).join(', ') || '–')))))));
}
// Meilensteine eines Schülers: erreichtes Niveau gegen Ziel, dazu die Selbsteinschätzung (ADR 0012).
function meilensteineVon(code, stand, kap = JAHR) {
  const se = new Map(A.selbsteinschaetzung(stand, z.pool).liste.map((x) => [x.meilenstein, x]));
  const zeilen = z.pool.kapitel.filter((k) => kap === JAHR || k.id === kap).flatMap((k) => k.unterkapitel).filter((u) => L.milestoneStatus(z.index, stand, u) !== 'leer')
    .map((u) => ({ u, status: L.milestoneStatus(z.index, stand, u), erreicht: L.krone(z.index, stand, u), e: se.get(u.id) }))
    .filter((x) => x.status !== 'offen' || x.e);
  if (zeilen.length === 0) return null;
  const zielN = ziel(code);
  return h('section', { class: 'karte', id: 'meilensteine-schueler' }, h('h2', {}, 'Meilensteine'),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Meilenstein', 'Erreicht', 'Ziel', 'Gewählt beim Start', 'Selbsteinschätzung'].map((t) => h('th', {}, t)))),
      h('tbody', {}, zeilen.map(({ u, status, erreicht, e }) => h('tr', {}, h('td', {}, u.titel, L.istNiveauAbstecher(u, zielN) && h('small', { class: 'zaehler' }, ' Abstecher, freiwillig')),
        h('td', {}, erreicht ? [chip(erreicht), status === 'gemeistert' ? ' gemeistert' : ` erreicht, Ziel ${L.stufeAb(zielN, u.ab)}`] : status === 'gemeistert' ? 'gemeistert' : 'begonnen'),
        h('td', {}, chip(L.stufeAb(zielN, u.ab))),
        h('td', {}, e ? chip(e.gewaehlt) : '–'),
        h('td', {}, e?.urteil ? `${A.URTEIL_TEXT[e.urteil]}${e.abstieg && !e.krone ? ' (selbst eine niedrigere Krone gewählt)' : ''}` : e ? 'noch offen' : '–')))))));
}
function klassenbericht() {
  const zeilen = A.berichtstabellen(z.staende, z.pool, z.index, kl().einst.zielniveaus, name, jetzt())[0].zeilen;
  const spalten = [0, 2, 4, 6, 7, 8, 10, 11, 12, 13];
  const lernziele = A.lernzieleMitAufgaben(z.pool, z.index);
  const bearbeitet = new Set(z.staende.flatMap(({ stand }) => stand.versuche.map((v) => v.lernziel)));
  const kapitelMitDaten = z.pool.kapitel.filter((k) => lernziele.some((l) => l.kapitel === k.id && bearbeitet.has(l.id)));
  return h('div', { class: 'quer' }, h('h1', {}, `Klassenbericht ${z.klasse}`), h('p', {}, `Stand: ${new Date().toLocaleString('de-DE')}`),
    h('table', { class: 'tabelle' }, h('thead', {}, h('tr', {}, spalten.map((i) => h('th', {}, zeilen[0][i])))), h('tbody', {}, zeilen.slice(1).map((r) => h('tr', {}, spalten.map((i) => h('td', {}, r[i])))))),
    h('h2', {}, 'Lernstand'), zustandLegende(),
    // Version 0.81 (ADR 0067): je Kapitel eine Tabelle, nur Kapitel mit Bearbeitungen. So passt jede Tabelle auf A4 quer.
    kapitelMitDaten.length === 0 && h('p', {}, 'Noch hat niemand Aufgaben bearbeitet.'),
    kapitelMitDaten.map((k) => { const lz = lernziele.filter((l) => l.kapitel === k.id); return h('div', { class: 'bericht-kapitel', 'data-bericht-kapitel': k.id }, h('h3', {}, k.titel),
      heatmap(A.lernzielmatrix(z.staende, lz, kl().einst.zielniveaus), lz, false),
      h('ul', { class: 'klein' }, lz.map((l) => h('li', {}, `${l.id.split('-').pop()} (${l.milestone}): ${l.text}`)))); }));
}

// ---------- Bereich Verwalten (Version 0.111, ADR 0095): fünf Seiten mit einer Liste links ----------
// Ein Satz sagt, wozu eine Einstellung da ist; der Rest steht hinter dem ⓘ.
function erklaerung(satz, mehr) {
  return h('div', { class: 'erklaerung klein' }, h('span', {}, satz),
    mehr && h('details', { class: 'info', open: Boolean(z.infoOffen?.[satz]), ontoggle: (ev) => { (z.infoOffen ??= {})[satz] = ev.target.open; } }, h('summary', { title: 'Mehr dazu', 'aria-label': 'Mehr dazu' }, 'i'), h('p', {}, mehr)));
}
const einstellung = (id, titel, satz, mehr, feld) => h('div', { class: 'einstellung', id }, h('div', {}, h('b', {}, titel), erklaerung(satz, mehr)), h('div', { class: 'feld' }, feld));
const haken = (id, an, setze) => h('input', { id, type: 'checkbox', checked: an, onchange: (ev) => aendere((k) => setze(k.einst, ev.target.checked)) });
function schuelerAbschnitt() {
  const liste = h('textarea', { id: 'namen', rows: 4, placeholder: 'Ein Name pro Zeile, zum Beispiel:\nLena Müller\nTim Schmidt' });
  const codes = Object.keys(kl().namen).sort((a, b) => name(a).localeCompare(name(b), 'de'));
  return h('div', {},
    h('section', { class: 'karte' }, h('h2', {}, 'Namensliste und Schülercodes'),
      erklaerung(z.schule ? 'Namen und PINs liegen auf dem Lehrertauschlaufwerk, für alle Lehrkräfte der Klasse.' : 'Namen und PINs bleiben in deinem Ordner auf dem Lehrerlaufwerk.',
        'Im Klassenordner der Schüler stehen nur die Codes und zu jeder PIN ein Prüfwert.'),
      codes.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Name', 'Schülercode', 'PIN', 'Zielniveau', '', ''].map((t) => h('th', {}, t)))),
        h('tbody', {}, codes.map((c) => h('tr', {}, h('td', {}, name(c)), h('td', { class: 'code' }, c), h('td', { class: 'code pin' }, kl().pins?.[c]?.pin ?? '…'),
          h('td', {}, zielWahl(c)),
          h('td', {}, h('button', { class: 'schlicht klein-knopf', 'data-neue-pin': c, onclick: () => { if (confirm(`Neue PIN für ${name(c)} vergeben? Die alte gilt dann nicht mehr.`)) aendere((k) => { delete k.pins[c]; }); } }, 'Neue PIN')),
          h('td', {}, h('button', { class: 'schlicht klein-knopf', onclick: () => { if (confirm(`${name(c)} aus der Namensliste entfernen? Der Speicherstand im Klassenordner bleibt liegen.`)) aendere((k) => { delete k.namen[c]; delete k.einst.zielniveaus[c]; }); } }, 'Entfernen'))))))),
      h('h3', {}, 'Schüler hinzufügen'), liste,
      h('div', { class: 'reihe' },
        h('button', { class: 'haupt', id: 'codes', onclick: () => aendere((k) => {
          for (const n of liste.value.split('\n').map((x) => x.trim()).filter(Boolean)) k.namen[A.erzeugeCode(z.klasse, [...Object.keys(k.namen), ...z.alleCodes])] = n;
        }) }, 'Codes erzeugen'),
        codes.length > 0 && h('button', { class: 'schlicht', id: 'kaertchen', onclick: () => drucke(h('div', { class: 'kaertchen' }, codes.map((c) => h('div', {}, h('small', {}, 'Mathekingdom · Dein Schülercode'), h('b', {}, c), h('small', {}, 'Deine PIN'), h('b', { class: 'pin' }, kl().pins?.[c]?.pin ?? ''), h('span', {}, name(c)))))) }, 'Code-Kärtchen drucken'))),
    h('section', { class: 'karte' }, h('h2', {}, 'Startdatei für die Schüler'),
      erklaerung('Diese Datei kommt einmal auf jedes Schülerlaufwerk.', z.schule ? 'Sie ist für alle Schüler der Schule gleich und enthält den öffentlichen Schlüssel des Administrators. Normalerweise verteilt sie der Administrator.' : 'Sie enthält deinen öffentlichen Schlüssel: Damit erkennen die Schüler-Dashboards, ob die Klassendatei wirklich von dir stammt.'),
      h('button', { class: 'haupt', id: 'startdatei', onclick: ladeStartdatei }, 'Startdatei herunterladen')));
}
function kapitelUndTore() {
  const teile = [meilensteinFreigabeKarte(), meilensteineSperren()].filter(Boolean);
  return h('div', {}, toreKarte(),
    teile.length > 0 && h('section', { class: 'karte', id: 'meilensteine-karte' }, h('h2', {}, 'Meilensteine'), teile));
}
function spielregeln() {
  const e = kl().einst;
  return h('div', {},
    h('section', { class: 'karte einstellungen' }, h('h2', {}, 'Spiele und Belohnung'),
      einstellung('spiele-karte', 'Spiele', 'Wann die Kinder Münzen für Minispiele einlösen dürfen.',
        'Die Rechenpause (Kopfrechen-Sprint, 20 Münzen) und Belohnungsspiele rein zum Spaß (Botenritt, Burgmauer, Steinmetz, Grenzlauf und Kellerjagd, je 100 Münzen, eine Runde von höchstens 3 Minuten). Bei „verdient“ geht die Rechenpause immer und ein Belohnungsspiel nach jedem vierten Wegstück, etwa alle 20 Minuten. „Spielpause jetzt“ schaltest du oben in der Leiste.',
        h('select', { id: 'spielfreigabe', onchange: (ev) => aendere((k) => { k.einst.spielfreigabe = ev.target.value; }) },
          Object.entries({ aus: 'aus', spielpause: 'nur in der Spielpause', verdient: 'verdient (nach 4 Wegstücken)' }).map(([w, t]) => h('option', { value: w, selected: (e.spielfreigabe ?? 'spielpause') === w }, t)))),
      einstellung('bestenliste-karte', 'Bestenliste', 'Die besten fünf der Woche in den Belohnungsspielen, nie mit Namen.',
        'Mit Wappen und einem Beinamen aus festen Bausteinen. Jeder Schüler kann sich ausblenden. Weil die Schüler ihren Speicherstand selbst schreiben, ist ein Bestwert nicht fälschungssicher.',
        haken('bestenliste', e.bestenliste !== false, (x, an) => { x.bestenliste = an; })),
      einstellung('hoftitel-karte', 'Hoftitel', 'Die fünf Besten des Schuljahrs sehen einen Titel, nur sie selbst.',
        'Klassenkönig, Herzog, Graf, Ritter, Knappe, nach Kronen und Siegeln. Die Mitschüler sehen ihn nicht. Wer gerade welchen Titel trägt, steht unten auf dieser Seite.',
        haken('hoftitel-schalter', e.ehrentafel !== false, (x, an) => { x.ehrentafel = an; })),
      einstellung('belohnung-karte', 'Belohnung für den Sonderauftrag', 'Münzen, wenn alle Aufgaben bearbeitet sind und mindestens die Hälfte richtig ist.',
        'Der Betrag gilt für alle Aufträge, die du ab jetzt in dieser Klasse schickst, und steht auf dem Brief. Bereits verschickte Aufträge behalten ihren Betrag. Zum Vergleich: Eine Aufgabe auf dem Zielniveau bringt 20 Münzen, der Wappenschrank eines Schuljahrs kostet etwa 5.000.',
        h('select', { id: 'sonderauftrag-belohnung', onchange: (ev) => aendere((k) => { k.einst.sonderauftragBelohnung = Number(ev.target.value); }) },
          L.SONDERAUFTRAG_BELOHNUNGEN.map((m) => h('option', { value: m, selected: L.sonderauftragBelohnung(e.sonderauftragBelohnung) === m }, `${m.toLocaleString('de-DE')} Münzen${m === L.SONDERAUFTRAG_BONUS ? ' (Standard)' : ''}`))))),
    h('section', { class: 'karte einstellungen', id: 'konzentration-karte' }, h('h2', {}, 'Rast und Ton'),
      einstellung('rast-zeile', 'Rast vorschlagen', 'Nach etwa 20 Minuten eine Minute Pause, die die Kinder überspringen können.', 'Die Schüler arbeiten in Wegstücken zu fünf Aufgaben. Die Rast kommt nach jedem vierten Wegstück am Tag.',
        haken('rast', e.rast !== false, (x, an) => { x.rast = an; })),
      einstellung('ton-zeile', 'Ton bei richtigen Aufgaben', 'Ein kurzer, leiser Klang, sinnvoll nur mit Kopfhörern.', null,
        haken('ton', Boolean(e.ton), (x, an) => { x.ton = an; }))),
    expeditionKarte(),
    angemeldet().length > 0 && hoftitelKlasse(angemeldet()));
}
function pruefungen() {
  const e = kl().einst;
  return h('div', {},
    h('section', { class: 'karte einstellungen' }, h('h2', {}, 'Vorausarbeiten und Sicherheitsangabe'),
      einstellung('voraus-karte', 'Vorausarbeiten', 'Wer mit dem Aktuellen Kapitel fertig ist, darf ein Kapitel weiter.',
        'Wer alle Pflicht-Meilensteine geschafft hat, sieht „Kapitel geschafft“ und bekommt keine alten Aufgaben mehr. Mit dieser Einstellung öffnet sich für diese Kinder das nächste Tor, höchstens ein Kapitel voraus, mit dem Einstiegscheck. Im Sitzplan steht dann „fertig“ oder „voraus“.',
        haken('vorausarbeiten', e.vorausarbeiten !== false, (x, an) => { x.vorausarbeiten = an; })),
      einstellung('sicherheitsangabe-karte', 'Sicherheitsangabe', 'Beim ersten Versuch sagen die Kinder, ob sie sicher sind.',
        'Ist eine sichere Antwort falsch, kommt sofort ein deutlicher Hinweis. Münzen ändern sich nicht. Die Auswertung „Heftcheck und Sicherheitsangabe“ schaltest du unter Auswerten über „Ansicht anpassen“ ein.',
        haken('sicherheitsangabe', Boolean(e.sicherheitsangabe), (x, an) => { x.sicherheitsangabe = an; }))),
    einstiegKarte());
}
// Ohne Schulverzeichnis gibt es keinen Administrator: Backup und Protokoll bleiben dann bei der Lehrkraft.
const sicherungAbschnitt = () => h('div', {}, sicherung(), protokollKarte());
const VERWALTEN = [['schueler', 'Schüler und Codes', schuelerAbschnitt], ['kapitel', 'Kapitel und Tore', kapitelUndTore], ['spielregeln', 'Spielregeln', spielregeln], ['pruefungen', 'Kapitelstart und Vorausarbeiten', pruefungen], ['sicherung', 'Backup und Protokoll', sicherungAbschnitt]];
function bereichVerwalten() {
  const seiten = VERWALTEN.filter(([id]) => id !== 'sicherung' || !z.schule);
  const aktiv = seiten.find(([id]) => id === z.abschnitt) ?? seiten[0];
  return h('div', { class: 'verwalten' },
    h('nav', { class: 'seitenliste abschnitte', 'aria-label': 'Verwalten' },
      seiten.map(([id, titel]) => h('button', { class: aktiv[0] === id ? 'aktiv' : '', 'data-abschnitt': id, 'aria-current': aktiv[0] === id ? 'page' : null, onclick: () => { z.abschnitt = id; z.backups = null; male(); window.scrollTo?.(0, 0); } }, titel)),
      h('p', { class: 'klein' }, 'Selten gebraucht. In der Stunde reicht der Bereich Stunde.')),
    h('div', { class: 'verwalten-inhalt' }, aktiv[2]()));
}

// ---------- Einstiegscheck (ADR 0014) ----------
// Freiwillig für die Schüler; die Lehrkraft kann ihn je Kapitel zur Pflicht machen.
// ---------- Torfreigabe (ADR 0022) ----------
// Liste Schüler × Tore: Die Zeile „ganze Klasse“ hakt alle an, einzeln kann man nur zusätzlich öffnen.
const ordneTore = (ids) => z.pool.kapitel.map((k) => k.id).filter((id) => ids.includes(id));
function toreKarte() {
  const e = kl().einst;
  const klasse = new Set(e.tore ?? []);
  const einzeln = (c) => new Set(e.toreEinzeln?.[c] ?? []);
  const codes = Object.keys(kl().namen).sort((a, b) => name(a).localeCompare(name(b), 'de'));
  const gearbeitet = (kapId, wer) => wer.filter((c) => z.staende.find((x) => x.code === c)?.stand?.versuche?.some((v) => L.kapitelVon(v.lernziel ?? '') === kapId)).length;
  const klassenHaken = (kapId, an) => {
    if (!an) {
      const betroffen = codes.filter((c) => !einzeln(c).has(kapId));
      const n = gearbeitet(kapId, betroffen);
      if (n > 0 && !confirm(`In diesem Kapitel haben schon ${n} Schüler gearbeitet. Tor trotzdem schließen? Siegel, Kronen und Münzen bleiben erhalten, das Tor ist für sie nur nicht mehr sichtbar.`)) return male();
    }
    aendere((k) => {
      const neu = new Set(k.einst.tore ?? []);
      if (an) neu.add(kapId); else neu.delete(kapId);
      k.einst.tore = ordneTore([...neu]);
      if (!an && k.einst.aktuellesKapitel === kapId) k.einst.aktuellesKapitel = null;
    });
  };
  const einzelHaken = (c, kapId, an) => {
    if (!an && gearbeitet(kapId, [c]) > 0 && !confirm(`${name(c)} hat in diesem Kapitel schon gearbeitet. Tor trotzdem schließen? Der Fortschritt bleibt erhalten.`)) return male();
    aendere((k) => {
      const neu = new Set(k.einst.toreEinzeln?.[c] ?? []);
      if (an) neu.add(kapId); else neu.delete(kapId);
      k.einst.toreEinzeln ??= {};
      if (neu.size) k.einst.toreEinzeln[c] = ordneTore([...neu]); else delete k.einst.toreEinzeln[c];
    });
  };
  const alleOeffnen = () => aendere((k) => { k.einst.tore = z.pool.kapitel.map((x) => x.id); });
  return h('section', { class: 'karte', id: 'tore-karte' }, h('h2', {}, 'Tore'),
    erklaerung('Die Kinder sehen nur offene Tore. Schließen nimmt niemandem Siegel, Kronen oder Münzen.',
      'Die Zeile „ganze Klasse“ öffnet ein Tor für alle. Einzelnen Schülern kannst du zusätzlich Tore öffnen (Haken mit Punkt). Ein neues Tor wird den Schülern beim nächsten Start einmal angekündigt.'),
    h('div', { class: 'reihe' }, h('button', { class: 'schlicht', id: 'alle-tore', disabled: klasse.size === z.pool.kapitel.length, onclick: alleOeffnen }, 'Alle Tore öffnen')),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle tore' },
      h('thead', {}, h('tr', {}, h('th', {}, ''), z.pool.kapitel.map((k, i) => h('th', { title: k.titel }, `Tor ${i + 1}`, h('br'), h('small', {}, k.titel))))),
      h('tbody', {},
        h('tr', { class: 'klassenzeile' }, h('th', {}, 'ganze Klasse'), z.pool.kapitel.map((k) => {
          const offen = codes.filter((c) => klasse.has(k.id) || einzeln(c).has(k.id)).length;
          return h('td', {}, h('label', { class: 'torhaken' }, h('input', { type: 'checkbox', 'data-tor-klasse': k.id, checked: klasse.has(k.id), onchange: (ev) => klassenHaken(k.id, ev.target.checked) })),
            codes.length > 0 && h('small', { class: 'zaehler' }, `${offen} von ${codes.length} offen`));
        })),
        codes.map((c) => h('tr', {}, h('th', {}, name(c)), z.pool.kapitel.map((k) => {
          if (klasse.has(k.id)) return h('td', {}, h('input', { type: 'checkbox', checked: true, disabled: true, title: 'für die ganze Klasse offen', 'data-tor': `${k.id}|${c}` }));
          const an = einzeln(c).has(k.id);
          return h('td', { class: an ? 'einzeln' : '' }, h('label', { class: 'torhaken', title: an ? 'einzeln geöffnet' : 'einzeln öffnen' },
            h('input', { type: 'checkbox', checked: an, 'data-tor': `${k.id}|${c}`, onchange: (ev) => einzelHaken(c, k.id, ev.target.checked) }), an && h('span', { class: 'punkt' }, '•')));
        })))))));
}

// ---------- Meilensteinfreigabe (ADR 0026) ----------
// Standard: alle Meilensteine eines Kapitels offen. Ausgeschaltet bleiben nur die angehakten offen; die übrigen liegen
// im Nebel und gehen für einen Schüler auf, sobald er alle angehakten gemeistert hat.
function meilensteinFreigabeKarte() {
  const e = kl().einst;
  const hatAufgaben = (u) => u.lernziele.some((l) => z.index.lernzielMitAufgaben.has(l.id));
  const kapitel = z.pool.kapitel.filter((k) => (e.tore ?? []).includes(k.id) && k.unterkapitel.some(hatAufgaben));
  if (!kapitel.length) return null;
  const kap = kapitel.find((k) => k.id === (z.freigabeKapitel ?? aktKap())) ?? kapitel[0];
  const frei = e.meilensteinFreigabe?.[kap.id];
  const beschraenkt = Array.isArray(frei);
  const meilensteine = kap.unterkapitel.filter(hatAufgaben);
  const codes = alleCodes();
  const offenFuer = (u) => codes.filter((c) => {
    const stand = z.staende.find((x) => x.code === c)?.stand ?? { versuche: [], lernziele: {} };
    const einst = { meilensteinFreigabe: e.meilensteinFreigabe, gesperrteMeilensteine: new Set(Object.entries(e.sperren ?? {}).filter(([, cs]) => cs.includes(c)).map(([m]) => m)) };
    return !L.imNebel(z.index, stand, kap, einst).has(u.id);
  }).length;
  const setze = (liste) => aendere((k) => {
    k.einst.meilensteinFreigabe ??= {};
    if (liste === null) delete k.einst.meilensteinFreigabe[kap.id];
    else k.einst.meilensteinFreigabe[kap.id] = kap.unterkapitel.map((u) => u.id).filter((id) => liste.includes(id));
  });
  const haken = (id, an) => { const neu = new Set(frei ?? []); if (an) neu.add(id); else neu.delete(id); setze([...neu]); };
  return h('div', { class: 'teil', id: 'meilenstein-freigabe' }, h('h3', {}, 'Alle offen oder nacheinander'),
    erklaerung('Normalerweise sind alle Meilensteine eines Kapitels offen. Ohne Haken bleiben nur die angehakten offen, die übrigen öffnen sich nacheinander.',
      'Die übrigen liegen für die Schüler im Nebel und öffnen sich für jeden Schüler einzeln, sobald er alle angehakten gemeistert hat. Ein Abstecher öffnet sich, wenn sein Meilenstein gemeistert ist. Was ein Schüler schon angefangen hat, bleibt für ihn offen.'),
    kapitel.length > 1 && h('label', {}, 'Kapitel ', h('select', { id: 'freigabe-kapitel', onchange: (ev) => { z.freigabeKapitel = ev.target.value; male(); } },
      kapitel.map((k) => h('option', { value: k.id, selected: k.id === kap.id }, k.titel)))),
    h('label', { class: 'schalter' }, h('input', { type: 'checkbox', id: 'alle-meilensteine', checked: !beschraenkt,
      onchange: (ev) => setze(ev.target.checked ? null : [meilensteine.find((u) => !u.extra)?.id].filter(Boolean)) }), ' Alle Meilensteine offen'),
    beschraenkt && h('ul', { class: 'liste' }, meilensteine.map((u) => h('li', {}, h('label', { class: 'schalter' },
      h('input', { type: 'checkbox', 'data-freigabe': u.id, checked: frei.includes(u.id), onchange: (ev) => haken(u.id, ev.target.checked) }),
      ` ${u.extra ? 'Abstecher: ' : ''}${u.titel}${u.ab ? ` (ab ${L.KRONEN[u.ab]}, darunter ein Abstecher)` : u.pflicht ? ` (Pflicht ab ${L.KRONEN[u.pflicht]}, darunter ein Abstecher)` : ''}`),
      codes.length > 0 && h('small', { class: 'zaehler' }, ` ${offenFuer(u)} von ${codes.length} offen`)))));
}

function einstiegKarte() {
  const pflicht = new Set(kl().einst.einstiegPflicht ?? []);
  const mit = z.pool.kapitel.filter((k) => k.unterkapitel.some((u) => u.lernziele.some((l) => z.index.lernzielMitAufgaben.has(l.id))));
  return h('section', { class: 'karte', id: 'einstieg-karte' }, h('h2', {}, 'Einstiegscheck'),
    erklaerung('Sechs bis acht Aufgaben vor dem ersten Meilenstein eines Kapitels, daraus ein Vorschlag für die Kronenwahl. Hier machst du ihn je Kapitel zur Pflicht.',
      'Es gibt keine Siegel und keine Münzen dafür. Ohne Pflicht dürfen die Kinder ihn überspringen. Das Ergebnis steht unter Auswerten in „Vorwissen aus dem Einstiegscheck“ (über „Ansicht anpassen“ einschalten).'),
    h('ul', { class: 'liste' }, mit.map((k) => h('li', {}, h('label', { class: 'schalter' },
      h('input', { type: 'checkbox', 'data-einstieg-pflicht': k.id, checked: pflicht.has(k.id), onchange: (ev) => aendere((kk) => {
        const neu = new Set(kk.einst.einstiegPflicht ?? []);
        if (ev.target.checked) neu.add(k.id); else neu.delete(k.id);
        kk.einst.einstiegPflicht = [...neu];
      }) }), ` ${k.titel}: Pflicht`)))));
}

// ---------- Expedition (ADR 0014) ----------
// Ein gemeinsames Ziel der Klasse. Die Schüler sehen den Stand der Klasse und nur ihren eigenen Beitrag.
const BELOHNUNG = { fahne: 'Expeditionsfahne fürs Wappen', spielpause: 'eine Spielpause' };
function expeditionKarte() {
  const ex = kl().einst.expedition;
  const datum = (t) => new Date(`${t}T12:00:00`).toLocaleDateString('de-DE');
  if (ex) {
    const st = A.expeditionUebersicht(angemeldet(), ex, jetzt());
    const anteil = Math.min(1, st.summe / ex.ziel);
    return h('section', { class: 'karte', id: 'expedition' }, h('h2', {}, 'Expedition'),
      h('p', {}, h('b', {}, `${st.summe} von ${ex.ziel} Expeditionszeichen`), ` bis zum ${datum(ex.bis)}. Belohnung: ${BELOHNUNG[ex.belohnung]}.`),
      h('span', { class: 'balken', title: prozent(anteil) }, h('i', { style: `width:${Math.round(anteil * 100)}%` }), h('b', {}, prozent(anteil))),
      st.geschafft ? h('p', { class: 'marke gut' }, ex.belohnung === 'spielpause' ? 'Geschafft! Die Klasse hat sich eine Spielpause verdient. Schalte sie oben ein, wenn es passt.' : 'Geschafft! Alle Schüler bekommen beim nächsten Öffnen die Expeditionsfahne.')
        : st.vorbei ? h('p', { class: 'fehlertext' }, 'Das Enddatum ist vorbei, das Ziel wurde nicht erreicht.') : null,
      h('p', { class: 'klein' }, 'Ein Zeichen gibt es für jedes neue Siegel und für jeden Tag, an dem ein Schüler einen Rückblick abschließt. Die Schüler sehen nur den Stand der Klasse und ihren eigenen Beitrag, nie die der anderen.'),
      h('details', {}, h('summary', {}, 'Beiträge der Schüler (nur für dich)'),
        h('ul', { class: 'liste' }, [...st.beitraege].sort((a, b) => b.zeichen - a.zeichen).map((b) => h('li', {}, `${name(b.code)}: ${b.zeichen}`)))),
      h('button', { class: 'schlicht', id: 'expedition-beenden', onclick: () => { if (confirm('Expedition beenden? Der Balken verschwindet bei allen Schülern.')) aendere((k) => { k.einst.expedition = null; }); } }, 'Expedition beenden'));
  }
  const in4Wochen = new Date(Date.now() + 28 * 86400000).toLocaleDateString('sv-SE');
  const zielFeld = h('input', { id: 'expedition-ziel', type: 'number', min: 1, value: Math.max(10, Object.keys(kl().namen).length * 4), style: 'width:6em' });
  const bisFeld = h('input', { id: 'expedition-bis', type: 'date', value: in4Wochen });
  const lohnFeld = h('select', { id: 'expedition-belohnung' }, Object.entries(BELOHNUNG).map(([id, text]) => h('option', { value: id }, text)));
  return h('section', { class: 'karte', id: 'expedition' }, h('h2', {}, 'Expedition'),
    erklaerung('Ein gemeinsames Ziel der Klasse: Jedes neue Siegel und jeder Rückblick bringt ein Zeichen.',
      'Höchstens ein Rückblick am Tag zählt. Jeder Schüler sieht den Stand der Klasse und seinen eigenen Beitrag, aber nicht den der anderen. Als Richtwert passen etwa vier Zeichen je Schüler in vier Wochen.'),
    h('div', { class: 'reihe' },
      h('label', {}, 'Ziel ', zielFeld, ' Zeichen'),
      h('label', {}, 'bis ', bisFeld),
      h('label', {}, 'Belohnung ', lohnFeld),
      h('button', { class: 'haupt', id: 'expedition-starten', onclick: () => {
        const ziel = parseInt(zielFeld.value, 10);
        if (!(ziel > 0) || !bisFeld.value) { z.fehler = 'Gib ein Ziel und ein Enddatum ein.'; return male(); }
        aendere((k) => { k.einst.expedition = { id: `ex-${Date.now().toString(36)}`, ziel, start: jetzt(), bis: bisFeld.value, belohnung: lohnFeld.value }; });
      } }, 'Expedition starten')));
}

// ---------- Betriebsprotokoll (ADR 0013) ----------
function protokollKarte() {
  const alle = P.sammle(z.staende, z.daten.protokoll, z.klasse, name);
  const nurProbleme = z.protokollNurProbleme ?? false;
  const zeilen = (nurProbleme ? alle.filter((e) => e.art === 'problem') : alle).slice(0, 100);
  const probleme = alle.filter((e) => e.art === 'problem').length;
  return h('section', { class: 'karte', id: 'protokoll' }, h('h2', {}, 'Protokoll'),
    erklaerung('Technische Ereignisse aus allen Speicherständen und von diesem Dashboard. Lerndaten stehen hier nicht.', 'Zum Beispiel woher das Dashboard geladen wurde, welche Version lief und was schiefging, etwa GitHub nicht erreichbar oder Speichern fehlgeschlagen.'),
    h('p', {}, alle.length ? `${alle.length} Einträge, davon ${probleme} Probleme.` : 'Noch keine Einträge.'),
    alle.length > 0 && h('div', { class: 'reihe' },
      h('label', {}, h('input', { type: 'checkbox', id: 'protokoll-probleme', checked: nurProbleme, onchange: (ev) => { z.protokollNurProbleme = ev.target.checked; document.getElementById('protokoll').replaceWith(protokollKarte()); } }), ' Nur Probleme'),
      h('button', { class: 'schlicht', id: 'protokoll-export', onclick: () => ladeHerunter(`Mathekingdom_Protokoll_${z.klasse}_${heute()}.txt`, P.alsText(alle, z.klasse, jetzt()), 'text/plain;charset=utf-8') }, 'Protokoll als Textdatei speichern')),
    zeilen.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Zeit', 'Wer', 'Art', 'Ereignis'].map((t) => h('th', {}, t)))),
      h('tbody', {}, zeilen.map((e) => h('tr', { class: e.art === 'problem' ? 'problem' : '' },
        h('td', { style: 'white-space:nowrap' }, new Date(e.t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })),
        h('td', { style: 'white-space:nowrap' }, e.wer), h('td', { class: e.art === 'problem' ? 'fehlertext' : '' }, P.ART_TEXT[e.art] ?? e.art), h('td', {}, e.text)))))),
    alle.length > zeilen.length && h('p', { class: 'klein' }, 'Gezeigt werden die neuesten 100. Die Textdatei enthält alle.'));
}

// ---------- Backup ----------
function sicherung() {
  if (z.backups === null) {
    // Nur diesen Teil nachzeichnen, damit angefangene Eingaben stehen bleiben.
    const platz = h('section', { class: 'karte' }, h('p', {}, 'Lade Backups …'));
    backupOrdner().then((o) => o.ordnernamen()).then((n) => { z.backups = n.sort().reverse(); if (platz.isConnected) platz.replaceWith(sicherung()); });
    return platz;
  }
  const letztes = kl().letztesBackup;
  const alt = letztes && Date.now() - new Date(letztes) > 7 * 86400000;
  const gewaehlt = z.backupGewaehlt ?? z.backups[0];
  return h('section', { class: 'karte' }, h('h2', {}, 'Backup'),
    h('p', {}, z.schule ? `Solange dieses Dashboard offen ist, werden alle Speicherstände, die Klassendatei und die Klassendaten stündlich in den Ordner „backup“ der Klasse auf dem Lehrertauschlaufwerk kopiert (${z.schule.schuljahr}/${z.klasse}/backup).` : 'Solange dieses Dashboard offen ist, werden alle Speicherstände, die Klassendatei und deine Lehrerdaten stündlich in den Ordner „backup“ auf deinem Lehrerlaufwerk kopiert.'),
    h('p', { class: alt ? 'fehlertext' : '' }, letztes ? `Letztes Backup: ${new Date(letztes).toLocaleString('de-DE')}${alt ? '. Das ist älter als eine Woche.' : ''}` : 'Es gibt noch kein Backup.'),
    h('button', { class: 'haupt', id: 'backup', onclick: async () => { await sichere(); z.backups = null; male(); } }, 'Jetzt sichern'),
    z.backups.length > 0 && h('div', {}, h('h3', {}, 'Einen Speicherstand wiederherstellen'),
      h('p', { class: 'klein' }, 'Der Speicherstand des Schülers im Klassenordner wird durch die gesicherte Fassung ersetzt. Der Schüler sollte dabei nicht angemeldet sein.'),
      h('div', { class: 'reihe' },
        h('label', {}, 'Backup vom ', h('select', { id: 'backup-wahl', onchange: (ev) => { z.backupGewaehlt = ev.target.value; } }, z.backups.map((b) => h('option', { value: b, selected: b === gewaehlt }, b.replace('_', ' um ').replace(/-(\d\d)$/, ':$1'))))),
        h('label', {}, 'Schüler ', h('select', { id: 'backup-schueler' }, Object.keys(kl().namen).sort((a, b) => name(a).localeCompare(name(b), 'de')).map((c) => h('option', { value: c }, name(c))))),
        h('button', { class: 'schlicht', id: 'wiederherstellen', onclick: async () => {
          const code = document.getElementById('backup-schueler').value, stempel = document.getElementById('backup-wahl').value;
          try { if (confirm(`Speicherstand von ${name(code)} auf das Backup ${stempel} zurücksetzen?`)) await stelleWiederHer(stempel, code); }
          catch { z.fehler = `In diesem Backup gibt es keinen Speicherstand von ${name(code)}.`; male(); }
        } }, 'Wiederherstellen'))));
}

// ---------- Start ----------
if (typeof document !== 'undefined') {
  wurzel = document.getElementById('mathekingdom-lehrer') ?? document.body.appendChild(h('div', { id: 'mathekingdom-lehrer' }));
  document.head.append(h('style', {}, schuelerStil.replace(/^body \{[^}]*\}$/m, '') + stil + VERSION_STIL + LAUFWERK_STIL + PROBEDRUCK_STIL));
  // Kam das Dashboard als Kopie vom Lehrerlaufwerk, ist der Ordner schon gewählt.
  if (window.MK_LEHRER_ORDNER) merke('lehrer', window.MK_LEHRER_ORDNER).then(() => oeffneLehrer(S.ordnerAblage(window.MK_LEHRER_ORDNER)))
    .catch((e) => { z.fehler = e.message; male(); });
  else male();
}
