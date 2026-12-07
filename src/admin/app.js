// Administrator-Dashboard (ADR 0024, 0025): Einrichtung, Betrieb und Aufgabenpflege. Schuljahre, Klassen, Lehrkräfte und
// Schüler anlegen und löschen, Übernahme ins neue Schuljahr, Startdateien, Backups, Betriebsprotokoll.
// Lernstände sieht der Administrator im Lehrer-Dashboard.
import stil from '../lehrer/stil.css';
import { h } from '../schueler/dom.js';
import * as S from '../schueler/speicher.js';
import * as K from '../gemeinsam/krypto.js';
import * as SCH from '../gemeinsam/schule.js';
import * as P from '../gemeinsam/protokoll.js';
import * as B from '../gemeinsam/backup.js';
import * as M from '../gemeinsam/meldungen.js';
import * as ST from '../gemeinsam/statistik.js';
import * as AN from '../gemeinsam/aufgabenanalyse.js';
import * as L from '../schueler/logik.js';
import { erzeugeCode, FORMAT_NAMEN } from '../lehrer/auswertung.js';
import { gemerkteOrdner, zugriff, startwache, haengerText, ordnersaetze, gleicherOrdner, stummText } from '../gemeinsam/gemerkt.js';
import { versionsHinweis, versionstext, VERSION_STIL } from '../gemeinsam/version.js';
import { testklassenKarte, laufendeSimulation } from './testklasse.js';
import { aufgabentesterKarte, testerFortschritt, zeigeImTester, TESTER_STIL, ADMIN_MELDUNGEN } from './aufgabentester.js';
import { laufwerkSchild, LAUFWERK_STIL } from '../gemeinsam/laufwerke.js';
import { starteVerlauf } from '../gemeinsam/verlauf.js';

const gemerkt = gemerkteOrdner('mathekingdom-admin');
// Zwei Ordnersätze, etwa Schule und zu Hause (Version 0.47, ADR 0040).
const saetze = ordnersaetze(gemerkt, ['persoenlich', 'schueler', 'lehrer']);
const LAUFWERKE = {
  persoenlich: ['Dein persönliches Lehrerlaufwerk', 'Hier liegt dein Administrator-Schlüssel. Nur du darfst Zugriff haben.'],
  schueler: ['Schülertauschlaufwerk', 'Wähle den Ordner „Mathekingdom“ oder das Laufwerk; fehlt der Ordner, wird er angelegt.'],
  lehrer: ['Lehrertauschlaufwerk', 'Wähle den Ordner „Mathekingdom“ oder das Laufwerk; fehlt der Ordner, wird er angelegt.'],
};
const z = { seiten: {}, wahl: null, persoenlich: null, schueler: null, lehrer: null, admin: null, v: null, tab: 'uebersicht', jahr: null, betrieb: null, betriebLaedt: false, protokoll: { klasse: '', nurProbleme: true }, klasse: null, gabe: null, wechsel: null, uebernahme: null, fehler: null, hinweis: null };
let wurzel;
const jetzt = () => new Date().toISOString();

// ---------- Dateien ----------
const jahrOrdner = (ablage, jahr = z.jahr) => ablage.unterordner(jahr);
const klassenOrdner = async (ablage, klasse, jahr = z.jahr) => (await jahrOrdner(ablage, jahr)).unterordner(klasse);
async function speichereVerzeichnis() {
  z.v.stand = jetzt();
  const text = await K.unterschreibe(z.v, z.admin.schluessel.privat);
  await z.schueler.schreibe(SCH.VERZEICHNIS, text);
  await z.lehrer.schreibe(SCH.VERZEICHNIS, text);
}
async function ladeKlasse(klasse, jahr = z.jahr) {
  const t = await (await klassenOrdner(z.lehrer, klasse, jahr)).lies(SCH.KLASSE_DATEI);
  return t ? JSON.parse(t) : null;
}
// Klassendaten speichern und die Klassendatei für die Schüler neu unterschreiben (mit dem Administrator-Schlüssel).
async function speichereKlasse(klasse, daten, jahr = z.jahr) {
  await SCH.sorgePins(daten);
  await (await klassenOrdner(z.lehrer, klasse, jahr)).schreibe(SCH.KLASSE_DATEI, JSON.stringify(daten, null, 1));
  const text = await K.unterschreibe(SCH.klassendateiInhalt(klasse, daten, jetzt()), z.admin.schluessel.privat);
  await (await klassenOrdner(z.schueler, klasse, jahr)).schreibe(S.KLASSENDATEI, text);
}
async function alleCodes(jahr = z.jahr) {
  const codes = [];
  for (const k of Object.keys(z.v.klassen[jahr] ?? {})) codes.push(...Object.keys((await ladeKlasse(k, jahr))?.namen ?? {}));
  return codes;
}
const ersteTore = (klasse) => { const p = window.MK_POOLS?.[parseInt(klasse, 10)]; return p ? [p.kapitel[0].id] : []; };
async function legeKlasseAn(klasse, lehrkraefte = [], jahr = z.jahr) {
  (z.v.klassen[jahr] ??= {})[klasse] ??= { lehrkraefte };
  if (!(await ladeKlasse(klasse, jahr))) await speichereKlasse(klasse, SCH.neueKlassendaten(ersteTore(klasse)), jahr);
}

function ladeHerunter(dateiname, inhalt, typ) {
  const url = URL.createObjectURL(new Blob([inhalt], { type: typ }));
  const a = h('a', { href: url, download: dateiname });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function drucke(...inhalt) {
  document.getElementById('mk-druck')?.remove();
  document.body.append(h('div', { id: 'mk-druck' }, inhalt));
  window.print();
}
const schuelerStartdatei = () => SCH.fuelleStartdatei(window.MK_STARTDATEI_SCHUELER, { SCHLUESSEL: z.v.admin, PFAD: z.v.pfade?.schueler || null });
const lehrerStartdatei = (kuerzel) => SCH.fuelleStartdatei(window.MK_STARTDATEI_LEHRER, { SCHLUESSEL: z.v.admin, KUERZEL: kuerzel, PFAD_SCHUELER: z.v.pfade?.schueler || null, PFAD_LEHRER: z.v.pfade?.lehrer || null });

// Jede Aktion meldet Fehler oben und zeichnet neu.
const tue = (fn) => async (...a) => {
  let ok = true;
  try { z.fehler = null; await fn(...a); } catch (e) { ok = false; if (e.name !== 'AbortError') z.fehler = e.message; }
  // Nach einer gelungenen Handlung beginnen die Eingabefelder leer; nach einem Fehler bleibt das Eingetippte stehen.
  male(!ok);
};

// ---------- Start: drei Ordner, nur beim ersten Mal ----------
async function waehle(art) {
  const handle = await window.showDirectoryPicker({ id: `mk-admin-${art}`, mode: 'readwrite' });
  let ablage = S.ordnerAblage(handle);
  if (art === 'persoenlich') {
    if (await ablage.lies(SCH.VERZEICHNIS)) throw new Error('Das ist ein Mathekingdom-Ordner auf einem Tauschlaufwerk. Für den Schlüssel brauchst du einen Ordner, auf den nur du Zugriff hast.');
  } else ablage = await SCH.mathekingdomOrdner(ablage);
  for (const andere of Object.keys(LAUFWERKE)) {
    if (andere !== art && z.wahl[andere] && await gleicherOrdner(z.wahl[andere], ablage.handle)) throw new Error(`Diesen Ordner hast du schon für das ${LAUFWERKE[andere][0]} gewählt.`);
  }
  z.wahl[art] = ablage.handle; z.wahl.zeigeWahl = true; // wer selbst wählt, bleibt bei der Wahl
  await saetze.merke(z.wahl.nr, art, ablage.handle);
}
let wache = null;
const schritt = (s) => wache?.schritt(s);
async function weiter(fragen = true) {
  schritt('Zugriff auf die Ordner prüfen');
  for (const art of Object.keys(LAUFWERKE)) {
    const stand = await zugriff(z.wahl[art], fragen);
    if (stand === 'stumm') {
      // Laufwerk nicht erreichbar (Version 0.47): nicht weiter fragen, sondern neu wählen lassen.
      z.wahl.zeigeWahl = true;
      throw new Error(`${LAUFWERKE[art][0]} antwortet gerade nicht (Ordner „${z.wahl[art].name}“). Prüfe, ob das Laufwerk verbunden ist, oder wähle hier einen anderen Ordner.`);
    }
    if (stand !== 'ja') {
      if (!fragen) return false;
      throw new Error(`Bitte erlaube den Zugriff auf „${LAUFWERKE[art][0]}“. Klicke dazu noch einmal.`);
    }
  }
  const persoenlich = S.ordnerAblage(z.wahl.persoenlich), schueler = S.ordnerAblage(z.wahl.schueler), lehrer = S.ordnerAblage(z.wahl.lehrer);
  schritt('Schulverzeichnis auf dem Schülertauschlaufwerk lesen');
  const vorhanden = await schueler.lies(SCH.VERZEICHNIS);
  schritt('Administrator-Schlüssel im persönlichen Ordner lesen');
  let adminText = await persoenlich.lies(SCH.ADMIN_DATEI);
  if (!adminText) {
    // Beim Öffnen von selbst keine Rückfrage: Dann lieber die Wahl der Ordner zeigen.
    if (!fragen) { z.wahl.zeigeWahl = true; return false; }
    if (vorhanden) throw new Error(`Auf dem Schülertauschlaufwerk ist Mathekingdom schon eingerichtet, aber in deinem Ordner „${persoenlich.name}“ liegt kein Administrator-Schlüssel. Lege die Datei ${SCH.ADMIN_DATEI} des ersten Administrators dort hinein.`);
    if (!confirm('Hier gibt es noch keinen Administrator-Schlüssel. Neu anlegen und Mathekingdom für die Schule einrichten?')) return;
    adminText = JSON.stringify({ art: 'mathekingdom-admin', angelegt: jetzt(), schluessel: await K.erzeugeSchluessel() }, null, 1);
    await persoenlich.schreibe(SCH.ADMIN_DATEI, adminText);
  }
  const admin = JSON.parse(adminText);
  let v;
  schritt('Schulverzeichnis prüfen');
  if (vorhanden) {
    v = await K.pruefeUnterschrift(vorhanden, admin.schluessel.oeffentlich);
    if (!v) throw new Error('Das Schulverzeichnis passt nicht zu deinem Administrator-Schlüssel. Hast du die richtige Schlüsseldatei?');
  } else v = SCH.leeresVerzeichnis(admin.schluessel.oeffentlich, SCH.schuljahrAm(new Date()));
  Object.assign(z, { persoenlich, schueler, lehrer, admin, v, jahr: v.schuljahr });
  // Wann zuletzt eine Teststunde exportiert wurde (Version 0.59), für den Filter „seit dem letzten Export“.
  try { z.letzterExport = JSON.parse(await persoenlich.lies(EXPORT_DATEI) ?? 'null')?.t ?? null; } catch { z.letzterExport = null; }
  if (!vorhanden) { await jahrOrdner(schueler); await jahrOrdner(lehrer); await speichereVerzeichnis(); z.hinweis = `Mathekingdom ist eingerichtet, Schuljahr ${v.schuljahr}. Lege jetzt die Lehrkräfte an, dann die Klassen.`; z.tab = 'klassen'; z.seiten = { klassen: 'lehrkraefte' }; }
  // Kopie für Tage ohne Internet, damit Schüler-Startdateien auch dann starten.
  schritt('Kopie des Schüler-Dashboards aufs Schülertauschlaufwerk schreiben');
  if (window.MK_SCHUELER_JS) await schueler.schreibe(`${S.SYSTEMORDNER}/${S.KOPIE_SCHUELER}`, window.MK_SCHUELER_JS).catch(() => {});
  schritt('Laufwerke prüfen');
  z.laufwerke = await pruefeLaufwerke();
  await saetze.benutzt(z.wahl.nr);
  return true;
}
// Für das Schild oben rechts: Was auf den drei Laufwerken gefunden wurde.
async function pruefeLaufwerke() {
  const da = async (ablage, datei) => Boolean(await ablage.lies(datei).catch(() => null));
  return [
    { art: 'persoenlich', titel: 'Persönliches Lehrerlaufwerk', ordner: z.persoenlich.name, funde: [{ text: 'Administrator-Schlüssel gefunden', ok: await da(z.persoenlich, SCH.ADMIN_DATEI) }] },
    { art: 'schueler', titel: 'Schülertauschlaufwerk', ordner: z.schueler.name, funde: [{ text: 'Schulverzeichnis gefunden', ok: await da(z.schueler, SCH.VERZEICHNIS) }] },
    { art: 'lehrer', titel: 'Lehrertauschlaufwerk', ordner: z.lehrer.name, funde: [{ text: 'Schulverzeichnis gefunden', ok: await da(z.lehrer, SCH.VERZEICHNIS) }] },
  ];
}
// Ordner sind hinterlegt (Version 0.32): mit Erlaubnis gleich hinein, sonst die Karte, deren Klick die Erlaubnis holt.
// Geht etwas schief, kommt die Wahl der Ordner.
async function oeffneGemerkt(fragen) {
  wache ??= neueWache();
  try { z.fehler = null; if (await weiter(fragen)) return male(); }
  catch (e) { if (e.name !== 'AbortError') { z.fehler = e.message; if (!/erlaube/.test(e.message)) z.wahl.zeigeWahl = true; } }
  finally { wache?.fertig(); wache = null; }
  z.wahl.geprueft = true;
  male();
}
// Hängt ein Schritt (Version 0.46), kommt nach einer Weile die Wahl der Ordner mit dem Schritt, der klemmt.
const neueWache = () => startwache(12000, (s) => { if (!z.v) { z.fehler = haengerText(s); z.wahl.geprueft = true; z.wahl.zeigeWahl = true; male(); } });
async function andererOrdner(art) {
  try { await waehle(art); location.reload(); } catch (e) { if (e.name !== 'AbortError') { z.fehler = e.message; male(); } }
}

function start() {
  if (!z.wahl) {
    z.wahl = { persoenlich: null, schueler: null, lehrer: null, nr: 0, stumm: [], geladen: false, geprueft: false, zeigeWahl: false };
    wache = neueWache();
    saetze.finde().then(async ({ nr, ordner: { persoenlich: p, schueler: s, lehrer: l }, stumm }) => {
      z.wahl.persoenlich ??= p; z.wahl.schueler ??= s; z.wahl.lehrer ??= l; Object.assign(z.wahl, { nr, stumm, geladen: true });
      if (stumm.length) z.wahl.zeigeWahl = true;
      else if (p && s && l && S.kannOrdner()) return oeffneGemerkt(false);
      z.wahl.geprueft = true; male();
    }).catch((e) => { z.fehler = e.message; z.wahl.geprueft = true; z.wahl.zeigeWahl = true; male(); })
      .finally(() => { wache?.fertig(); wache = null; });
  }
  const alle = Object.keys(LAUFWERKE).every((a) => z.wahl[a]);
  if (!z.wahl.geprueft) return h('section', { class: 'karte schmal' }, h('p', { class: 'klein' }, 'Mathekingdom öffnet …'));
  if (alle && !z.wahl.zeigeWahl && S.kannOrdner()) {
    const los = () => oeffneGemerkt(true);
    return h('section', { class: 'karte schmal hinterlegt', id: 'hinterlegt', role: 'button', tabIndex: 0, onclick: los, onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); los(); } } },
      h('h1', {}, 'Deine Laufwerke sind hinterlegt'),
      h('ul', { class: 'liste laufwerke' }, Object.entries(LAUFWERKE).map(([art, [titel]]) => h('li', {}, h('span', { class: 'haken' }, '✓'), h('b', {}, titel), ` · Ordner „${z.wahl[art].name}“`))),
      h('p', { class: 'zum-oeffnen' }, 'Zum Öffnen klicken'),
      h('p', { class: 'klein' }, 'Tipp: Fragt der Browser nach, wähle „Bei jedem Besuch zulassen“. Dann öffnet sich Mathekingdom künftig ohne diesen Schritt.'));
  }
  return h('section', { class: 'karte schmal' },
    h('h1', {}, 'Mathekingdom einrichten'),
    !S.kannOrdner() ? h('p', { class: 'fehlertext' }, 'Dieser Browser kann nicht in Ordnern speichern. Öffne die Datei bitte mit Edge oder Chrome.')
      : h('div', {},
        z.wahl.stumm.length ? h('div', { class: 'meldung warnung', id: 'stumm' }, stummText(z.wahl.stumm, (a) => LAUFWERKE[a][0]))
          : h('p', { class: 'klein' }, 'Nur beim ersten Mal: drei Ordner wählen. Danach merkt sich der Browser sie.'),
        h('ul', { class: 'liste' }, Object.entries(LAUFWERKE).map(([art, [titel, text]]) => h('li', {},
          h('b', {}, titel), ' ', z.wahl[art] ? h('span', {}, `Ordner „${z.wahl[art].name}“ gemerkt `) : h('span', { class: 'klein' }, `${text} `),
          h('button', { class: z.wahl[art] ? 'schlicht' : 'haupt', id: `wahl-${art}`, onclick: tue(() => waehle(art)) }, z.wahl[art] ? 'Anderen Ordner wählen' : 'Ordner wählen')))),
        h('button', { class: 'haupt', id: 'weiter', disabled: !alle, onclick: tue(() => weiter()) }, 'Weiter')));
}

// ---------- Schuljahre und Klassen ----------
function schuljahrKarte() {
  const v = z.v;
  const neuFeld = h('input', { id: 'neues-schuljahr', type: 'text', size: 8, value: SCH.naechstesSchuljahr([...v.schuljahre].sort().at(-1)) });
  return h('section', { class: 'karte', id: 'schuljahr' }, h('h2', {}, 'Schuljahr'),
    h('p', {}, 'Aktuelles Schuljahr: ', h('b', { id: 'aktuelles-schuljahr' }, v.schuljahr), '. Darin arbeiten alle Schüler und Lehrkräfte. Ein anderes Schuljahr ansehen: oben in der Kopfleiste.'),
    h('div', { class: 'reihe' },
      z.jahr !== v.schuljahr && h('button', { class: 'haupt', id: 'schuljahr-wechseln', onclick: tue(async () => {
        if (!confirm(`Ab sofort arbeiten alle Schüler und Lehrkräfte im Schuljahr ${z.jahr}. Wechseln?`)) return;
        v.schuljahr = z.jahr; await speichereVerzeichnis(); z.hinweis = `Das aktuelle Schuljahr ist jetzt ${z.jahr}.`;
      }) }, `${z.jahr} zum aktuellen Schuljahr machen`)),
    h('div', { class: 'reihe' }, h('label', {}, 'Neues Schuljahr ', neuFeld), h('button', { class: 'schlicht', id: 'schuljahr-anlegen', onclick: tue(async () => {
      const j = neuFeld.value.trim();
      if (!SCH.istSchuljahr(j)) throw new Error('Ein Schuljahr sieht so aus: 2027-28.');
      if (!v.schuljahre.includes(j)) v.schuljahre.push(j);
      v.klassen[j] ??= {};
      await jahrOrdner(z.schueler, j); await jahrOrdner(z.lehrer, j);
      await speichereVerzeichnis();
      Object.assign(z, { jahr: j, klasse: null, hinweis: `Schuljahr ${j} angelegt. Es wird erst aktuell, wenn du es dazu machst.` });
    }) }, 'Anlegen')));
}

// Klassen (Version 0.121, ADR 0103): links die Liste der Klassen, rechts die Klassenseite mit allem zu einer Klasse.
// Testklassen stehen unter Teststunden, nicht hier.
const klassenDesJahres = () => Object.keys(z.v.klassen[z.jahr] ?? {}).filter((k) => !z.v.klassen[z.jahr][k].test).sort(SCH.vergleicheKlassen);
function klassenListe() {
  const v = z.v, klassen = klassenDesJahres();
  const eingabe = h('input', { id: 'neue-klasse', type: 'text', placeholder: 'z. B. 5a', size: 5, maxLength: 3 });
  return h('nav', { class: 'karte seitenliste klassenwahl', 'aria-label': 'Klassen' },
    h('div', { class: 'klein' }, `Klassen ${z.jahr}`),
    klassen.map((k) => h('button', { class: z.klasse === k ? 'aktiv' : '', 'data-klasse-wahl': k, onclick: () => { z.klasse = k; z.gabe = null; z.wechsel = null; male(); } },
      h('b', {}, k), h('span', { class: 'klein' }, ` ${(v.klassen[z.jahr][k].lehrkraefte ?? []).join(', ') || 'ohne Lehrkraft'}`))),
    !klassen.length && h('p', { class: 'klein' }, 'Noch keine Klassen.'),
    h('div', { class: 'reihe' }, eingabe, h('button', { class: 'haupt', id: 'klasse-anlegen', onclick: tue(async () => {
      const k = eingabe.value.trim().toLowerCase();
      if (!SCH.istKlasse(k)) throw new Error('Ein Klassenname sieht so aus: 5a.');
      if (v.klassen[z.jahr]?.[k]) throw new Error(`Die Klasse ${k} gibt es schon.`);
      await legeKlasseAn(k);
      await speichereVerzeichnis();
      Object.assign(z, { klasse: k, gabe: null, wechsel: null, hinweis: `Klasse ${k} angelegt. Ordne ihr eine Lehrkraft zu und trage die Namen ein.` });
    }) }, 'Anlegen')));
}
function klassenSeiteBereich() {
  const klassen = klassenDesJahres();
  if (!klassen.includes(z.klasse)) z.klasse = klassen[0] ?? null;
  return h('div', { class: 'klassen-raster' }, klassenListe(),
    z.klasse ? [h('div', { class: 'spalte' }, klassenKopf(z.klasse), namenKarte(), gefahrKlasse(z.klasse)), h('div', { class: 'spalte' }, klassenBetrieb(z.klasse))]
      : h('section', { class: 'karte' }, h('p', {}, Object.keys(z.v.lehrkraefte).length ? 'Lege links die erste Klasse an, etwa 5a.' : 'Lege zuerst unter „Lehrkräfte“ die Lehrkräfte an, dann hier die Klassen.')));
}
function klassenKopf(klasse) {
  const v = z.v, kuerzel = Object.keys(v.lehrkraefte).sort();
  const setzeLehrkraft = tue(async (k, an) => {
    const liste = new Set(v.klassen[z.jahr][klasse].lehrkraefte ?? []);
    if (an) liste.add(k); else liste.delete(k);
    v.klassen[z.jahr][klasse].lehrkraefte = [...liste].sort();
    // Erst neu unterschreiben, dann das Verzeichnis ändern: Sonst gilt die Klassendatei kurz nicht mehr.
    if (!an) await unterschreibeNeu([klasse], z.jahr);
    await speichereVerzeichnis();
  });
  return h('section', { class: 'karte', id: 'klassenkopf' }, h('div', { class: 'reihe' }, h('h2', { class: 'gross' }, `${v.klassen[z.jahr][klasse]?.test ? 'Testklasse' : 'Klasse'} ${klasse}`),
    h('span', { class: 'rechts reihe' }, h('span', { class: 'klein' }, 'Lehrkräfte'),
      kuerzel.length ? kuerzel.map((kz) => h('label', { class: 'schalter' },
        h('input', { type: 'checkbox', 'data-lehrkraft': `${klasse}|${kz}`, checked: (v.klassen[z.jahr][klasse].lehrkraefte ?? []).includes(kz), onchange: (ev) => setzeLehrkraft(kz, ev.target.checked) }), ` ${kz}`))
        : h('button', { class: 'schlicht', onclick: () => { geheZu('klassen', 'lehrkraefte'); male(); } }, 'Erst Lehrkräfte anlegen'))));
}
// Auflösen steht abgesetzt ganz unten (ADR 0103); die Daten löscht man danach unter „Aufgelöste“.
function gefahrKlasse(k) {
  return h('section', { class: 'karte gefahrzone' }, h('b', {}, 'Selten und endgültig'),
    h('div', { class: 'reihe' }, h('button', { class: 'schlicht gefahr', 'data-aufloesen': k, onclick: tue(async () => {
      if (!confirm(`Klasse ${k} auflösen? Sie verschwindet aus dem Schulverzeichnis, die Schüler können sich nicht mehr anmelden. Ihre Ordner bleiben liegen; du kannst sie wieder aufnehmen oder danach endgültig löschen.`)) return;
      delete z.v.klassen[z.jahr][k];
      z.klasse = null; z.testKlasse = null;
      await speichereVerzeichnis();
      geheZu('klassen', 'aufgeloest');
      z.hinweis = `Klasse ${k} aufgelöst. Hier kannst du sie wieder aufnehmen oder ihre Daten endgültig löschen.`;
    }) }, `Klasse ${k} auflösen`),
    h('span', { class: 'klein' }, 'Danach steht sie unter „Aufgelöste“; erst dort lassen sich ihre Daten löschen.')));
}
// Rechte Spalte der Klassenseite: Backup, Probleme, Feedbackabfrage und Nutzung dieser einen Klasse.
function klassenBetrieb(klasse) {
  if (z.jahr !== z.v.schuljahr) return h('section', { class: 'karte' }, h('p', { class: 'klein' }, `Backup, Probleme und Nutzung gibt es nur im aktuellen Schuljahr ${z.v.schuljahr}.`));
  return mitBetrieb((b) => {
    const k = b.klassen.find((x) => x.klasse === klasse);
    if (!k) return h('section', { class: 'karte' }, h('p', { class: 'klein' }, 'Die Klasse ist neu. ', neuLaden()));
    const probleme = problemeWoche(b, klasse);
    const n = ST.nutzung([{ ...k, staende: k.standListe }], jetzt(), 7).zeilen[0];
    return [
      h('section', { class: 'karte', id: 'klasse-backup' }, h('h3', {}, 'Backup'),
        h('p', { class: `klein${k.staende && backupAlt(k) ? ' fehlertext' : ''}` }, k.backups.length ? `Letztes ${B.lesbarerStempel(k.backups[0])} · ${k.backups.length} Stände` : 'Noch kein Backup.'),
        h('div', { class: 'reihe' }, sichernKnopf(k.klasse)),
        k.backups.length > 0 && wiederherstellen(k)),
      h('section', { class: 'karte', id: 'klasse-probleme' }, h('h3', {}, 'Probleme, 7 Tage ', probleme.length > 0 && h('span', { class: 'zaehler' }, String(probleme.length))),
        probleme.length ? h('ul', { class: 'liste klein' }, probleme.slice(0, 4).map((e) => h('li', {}, `${kurzeZeit(e.t)} · ${e.code ?? e.wer}: ${e.text}`))) : h('p', { class: 'klein' }, 'Keine.'),
        h('button', { class: 'schlicht', onclick: () => { geheZu('betrieb', 'protokoll'); z.protokoll = { klasse, nurProbleme: true }; male(); } }, 'Protokoll der Klasse')),
      h('section', { class: 'karte', id: 'klasse-feedback' }, h('h3', {}, 'Feedbackabfrage'), h('div', { class: 'reihe eng' }, feedbackSchalter(k))),
      n && h('section', { class: 'karte', id: 'klasse-nutzung' }, h('h3', {}, 'Nutzung, 7 Tage'),
        h('p', { class: 'klein' }, `${n.aktiv} von ${n.staende} Speicherständen aktiv · ${n.aufgaben} Aufgaben · ${prozent(n.quote)} gelöst · ${n.starts} Starts${n.ohneNetz ? ` · ${n.ohneNetz} nicht online` : ''}${n.versionen.length ? ` · ${haeufigste(n.versionen, 1)}` : ''}`)),
    ];
  });
}

function namenKarte(klasse = z.klasse) {
  const platz = h('section', { class: 'karte', id: 'namen-karte' }, h('p', {}, 'Lade …'));
  ladeKlasse(klasse).then((d) => {
    const daten = d ?? SCH.neueKlassendaten(ersteTore(klasse));
    const codes = Object.keys(daten.namen).sort((a, b) => daten.namen[a].localeCompare(daten.namen[b], 'de'));
    const liste = h('textarea', { id: 'namen', rows: 4, placeholder: 'Ein Name pro Zeile, zum Beispiel:\nLena Müller\nTim Schmidt' });
    const mehr = (c) => h('details', { class: 'mehr-menue' }, h('summary', { class: 'schlicht', 'data-mehr': c, 'aria-label': `Mehr zu ${daten.namen[c]}: Entfernen, Löschen` }, 'Mehr ▾'),
      h('div', { class: 'menue' },
        h('button', { class: 'schlicht', 'data-entfernen': c, onclick: tue(async () => {
          if (!confirm(`${daten.namen[c]} aus der Namensliste entfernen? Der Speicherstand bleibt liegen.`)) return;
          delete daten.namen[c]; delete daten.einst.zielniveaus?.[c]; await speichereKlasse(klasse, daten);
        }) }, 'Entfernen (Speicherstand bleibt)'),
        h('button', { class: 'schlicht gefahr', 'data-loeschen': c, onclick: tue(() => loescheSchueler(klasse, daten, c)) }, 'Endgültig löschen')));
    platz.replaceChildren(...[h('div', { class: 'reihe' }, h('h3', {}, `Schüler (${codes.length})`),
      codes.length > 0 && h('span', { class: 'rechts reihe' },
        h('button', { class: 'schlicht', id: 'kaertchen', onclick: () => drucke(h('div', { class: 'kaertchen' }, codes.map((c) => h('div', {}, h('small', {}, 'Mathekingdom · Dein Schülercode'), h('b', {}, c), h('small', {}, 'Deine PIN'), h('b', { class: 'pin' }, daten.pins?.[c]?.pin ?? ''), h('span', {}, daten.namen[c]))))) }, 'Code-Kärtchen drucken'),
        h('button', { class: 'schlicht', id: 'klassengabe', onclick: () => { z.gabe = { klasse: true, muenzen: 100 }; z.wechsel = null; male(); } }, 'Münzen an die ganze Klasse'))),
      erklaerung('Namen und PINs liegen auf dem Lehrertauschlaufwerk; die Lehrkräfte der Klasse sehen dieselbe Liste.', '„Entfernen“ unter „Mehr“ nimmt einen Schüler nur aus der Namensliste, sein Speicherstand bleibt. „Endgültig löschen“ löscht auch den Speicherstand und seine Backups, etwa bei einem Schulwechsel.'),
      z.gabe?.klasse && klassengabeKarte(klasse, daten),
      codes.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Name', 'Schülercode', 'PIN', ''].map((t) => h('th', {}, t)))),
        h('tbody', {}, codes.map((c) => [h('tr', {}, h('td', {}, daten.namen[c]), h('td', { class: 'code' }, c), h('td', { class: 'code pin' }, daten.pins?.[c]?.pin ?? '…'),
          h('td', { class: 'knoepfe' },
            h('button', { class: 'schlicht', 'data-neue-pin': c, onclick: tue(async () => {
              if (!confirm(`Neue PIN für ${daten.namen[c]} vergeben? Die alte gilt dann nicht mehr.`)) return;
              delete daten.pins[c]; await speichereKlasse(klasse, daten);
            }) }, 'Neue PIN'),
            h('button', { class: 'schlicht', 'data-muenzen': c, onclick: () => { z.gabe = { code: c, muenzen: 100 }; z.wechsel = null; male(); } }, 'Münzen'),
            h('button', { class: 'schlicht', 'data-wechseln': c, onclick: () => { z.wechsel = { code: c }; z.gabe = null; male(); } }, 'Klasse wechseln'),
            mehr(c))),
          z.wechsel?.code === c && daten.namen[c] && h('tr', { class: 'unterzeile' }, h('td', { colspan: 4 }, wechselKarte(klasse, daten))),
          z.gabe?.code === c && daten.namen[c] && h('tr', { class: 'unterzeile' }, h('td', { colspan: 4 }, gabeKarte(klasse, daten)))])))),
      h('h3', {}, 'Schüler hinzufügen'), liste,
      h('div', { class: 'reihe' },
        h('button', { class: 'haupt', id: 'codes', onclick: tue(async () => {
          const vergeben = await alleCodes();
          for (const n of liste.value.split('\n').map((x) => x.trim()).filter(Boolean)) { const c = erzeugeCode(klasse, vergeben); vergeben.push(c); daten.namen[c] = n; }
          await speichereKlasse(klasse, daten);
        }) }, 'Codes erzeugen'))].filter(Boolean));
  }).catch((e) => { platz.replaceChildren(h('p', { class: 'fehlertext' }, e.message)); });
  return platz;
}

// Erklärtext in einem Satz, der Rest hinter ⓘ (wie im Lehrer-Dashboard, Version 0.111).
function erklaerung(satz, mehr) {
  return h('div', { class: 'erklaerung klein' }, h('span', {}, satz),
    mehr && h('details', { class: 'info', open: Boolean(z.infoOffen?.[satz]), ontoggle: (ev) => { (z.infoOffen ??= {})[satz] = ev.target.open; } }, h('summary', { title: 'Mehr dazu', 'aria-label': 'Mehr dazu' }, 'i'), h('p', {}, mehr)));
}

async function ladeStand(klasse, code, jahr = z.jahr) {
  const ordner = await (await z.schueler.ordner(jahr))?.ordner(klasse);
  const t = ordner && await ordner.lies(`${code}.json`).catch(() => null);
  try { return t ? JSON.parse(t) : null; } catch { return null; }
}
const neueGabeId = () => `${jetzt()}-${Math.random().toString(36).slice(2, 6)}`;
async function schickeGabe(klasse, code, muenzen, satz) {
  if (!L.MUENZGABEN.includes(muenzen)) throw new Error('Diese Menge gibt es nicht.');
  const daten = await ladeKlasse(klasse);
  if (!daten?.namen[code]) throw new Error('Diesen Schüler gibt es in der Klasse nicht mehr.');
  ((daten.einst.muenzgaben ??= {})[code] ??= []).push({ id: neueGabeId(), t: jetzt(), muenzen, ...(satz ? { satz: satz.slice(0, 200) } : {}) });
  await speichereKlasse(klasse, daten);
  return daten;
}
// Münzgabe an die ganze Klasse (ADR 0041): jeder Schüler der Namensliste bekommt einen eigenen Brief mit eigener Kennung;
// `anKlasse` verbindet die Briefe, damit sie sich gemeinsam zurückziehen lassen.
async function schickeKlassengabe(klasse, muenzen, satz) {
  if (!L.MUENZGABEN.includes(muenzen)) throw new Error('Diese Menge gibt es nicht.');
  const daten = await ladeKlasse(klasse);
  const codes = Object.keys(daten?.namen ?? {});
  if (!codes.length) throw new Error('In dieser Klasse stehen noch keine Schüler.');
  const t = jetzt(), gruppe = neueGabeId();
  for (const code of codes) ((daten.einst.muenzgaben ??= {})[code] ??= []).push({ id: `${gruppe}-${code}`, t, muenzen, anKlasse: gruppe, ...(satz ? { satz: satz.slice(0, 200) } : {}) });
  await speichereKlasse(klasse, daten);
  return codes.length;
}
// Klassengaben mit ihrem Stand: je Gruppe wie viele Briefe geöffnet sind.
async function klassengaben(klasse, daten) {
  const gruppen = new Map();
  for (const [code, gaben] of Object.entries(daten.einst.muenzgaben ?? {})) for (const g of gaben) {
    if (!g.anKlasse) continue;
    if (!gruppen.has(g.anKlasse)) gruppen.set(g.anKlasse, { gruppe: g.anKlasse, t: g.t, muenzen: g.muenzen, satz: g.satz ?? '', briefe: [] });
    gruppen.get(g.anKlasse).briefe.push({ code, id: g.id });
  }
  for (const gr of gruppen.values()) for (const b of gr.briefe) b.offen = !L.geoeffneteMuenzgabe((await ladeStand(klasse, b.code)) ?? {}, b.id);
  return [...gruppen.values()].sort((a, b) => String(b.t).localeCompare(String(a.t)));
}
// Zieht alle noch ungeöffneten Briefe einer Klassengabe zurück; geöffnete gehören dem Schüler.
async function zieheKlassengabeZurueck(klasse, gruppe) {
  const daten = await ladeKlasse(klasse);
  let zurueck = 0;
  for (const [code, gaben] of Object.entries(daten?.einst.muenzgaben ?? {})) {
    const stand = (await ladeStand(klasse, code)) ?? {};
    const bleiben = gaben.filter((g) => g.anKlasse !== gruppe || L.geoeffneteMuenzgabe(stand, g.id));
    zurueck += gaben.length - bleiben.length;
    if (bleiben.length) daten.einst.muenzgaben[code] = bleiben; else delete daten.einst.muenzgaben[code];
  }
  await speichereKlasse(klasse, daten);
  return zurueck;
}
function klassengabeKarte(klasse, daten) {
  const g = z.gabe, anzahl = Object.keys(daten.namen).length;
  const satz = h('input', { type: 'text', id: 'gabe-satz', maxlength: 200, style: 'width: 100%; max-width: 560px', placeholder: 'Ein kurzer Satz, zum Beispiel: Für das Testen der neuen Spiele.', value: g.satz ?? '', oninput: (e) => { g.satz = e.target.value; } });
  const stufen = h('div', { class: 'reihe', role: 'radiogroup', 'aria-label': 'Münzen' }, L.MUENZGABEN.map((m) => h('label', { class: 'wahl' },
    h('input', { type: 'radio', name: 'gabe-muenzen', value: m, checked: g.muenzen === m, onchange: () => { g.muenzen = m; } }), ` ${m.toLocaleString('de-DE')}${m === 5000 ? ' (zum Testen)' : ''}`)));
  const liste = h('div', { id: 'klassengaben-liste' }, h('p', { class: 'klein' }, 'Lade …'));
  klassengaben(klasse, daten).then((gruppen) => {
    liste.replaceChildren(gruppen.length ? h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Geschickt', 'Münzen', 'Satz', 'Stand', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, gruppen.map((x) => {
        const offen = x.briefe.filter((b) => b.offen).length;
        return h('tr', { 'data-klassengabe': x.gruppe }, h('td', {}, datumZeit(x.t)), h('td', {}, `+${x.muenzen} je Schüler`), h('td', {}, x.satz),
          h('td', {}, `${x.briefe.length - offen} von ${x.briefe.length} geöffnet`),
          h('td', {}, offen ? h('button', { class: 'schlicht', 'data-klassengabe-zurueck': x.gruppe, onclick: tue(async () => {
            if (!confirm(`Die ${offen} ungeöffneten Briefe über je ${x.muenzen} Münzen zurückziehen? Geöffnete Briefe bleiben beim Schüler.`)) return;
            const n = await zieheKlassengabeZurueck(klasse, x.gruppe);
            z.hinweis = `${n} ${n === 1 ? 'Brief' : 'Briefe'} zurückgezogen.`;
          }) }, 'Ungeöffnete zurückziehen') : ''));
      }))) : h('p', { class: 'klein' }, 'Noch keine Münzgabe an die ganze Klasse.'));
  });
  return h('div', { class: 'karte innen', id: 'gabe-karte' },
    h('h3', {}, `Münzen schicken an die ganze Klasse ${klasse} (${anzahl} Schüler)`),
    h('p', { class: 'klein' }, 'Jeder Schüler der Namensliste bekommt einen eigenen Brief „Eine Gabe des Königs“, auch wer heute fehlt; er bekommt ihn beim nächsten Öffnen. Die Münzen gibt es beim Öffnen. Ungeöffnete Briefe kannst du alle auf einmal zurückziehen. Die Lehrkraft sieht die Gabe im Schülerprofil.'),
    stufen, satz,
    h('div', { class: 'reihe' },
      h('button', { class: 'haupt', id: 'klassengabe-schicken', onclick: tue(async () => {
        if (!confirm(`Je ${g.muenzen.toLocaleString('de-DE')} Münzen an alle ${anzahl} Schüler der Klasse ${klasse} schicken?`)) return;
        const n = await schickeKlassengabe(klasse, g.muenzen, (g.satz ?? '').trim());
        z.hinweis = `Je ${g.muenzen.toLocaleString('de-DE')} Münzen an ${n} Schüler der Klasse ${klasse} geschickt.`;
        g.satz = '';
      }) }, 'An alle schicken'),
      h('button', { class: 'schlicht', onclick: () => { z.gabe = null; male(); } }, 'Schließen')),
    h('h4', {}, 'Bisherige Gaben an die ganze Klasse'), liste);
}
async function zieheGabeZurueck(klasse, code, id) {
  const stand = await ladeStand(klasse, code);
  if (stand && L.geoeffneteMuenzgabe(stand, id)) throw new Error('Diese Gabe ist schon geöffnet. Die Münzen gehören jetzt dem Schüler.');
  const daten = await ladeKlasse(klasse);
  const liste = daten?.einst.muenzgaben?.[code];
  if (!liste) return;
  daten.einst.muenzgaben[code] = liste.filter((g) => g.id !== id);
  if (!daten.einst.muenzgaben[code].length) delete daten.einst.muenzgaben[code];
  await speichereKlasse(klasse, daten);
}
const datumZeit = (t) => new Date(t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
function gabeKarte(klasse, daten) {
  const g = z.gabe, name = daten.namen[g.code];
  const satz = h('input', { type: 'text', id: 'gabe-satz', maxlength: 200, style: 'width: 100%; max-width: 560px', placeholder: 'Ein kurzer Satz, zum Beispiel: Für deine Hilfe beim Aufräumen.', value: g.satz ?? '', oninput: (e) => { g.satz = e.target.value; } });
  const stufen = h('div', { class: 'reihe', role: 'radiogroup', 'aria-label': 'Münzen' }, L.MUENZGABEN.map((m) => h('label', { class: 'wahl' },
    h('input', { type: 'radio', name: 'gabe-muenzen', value: m, checked: g.muenzen === m, onchange: () => { g.muenzen = m; } }), ` ${m.toLocaleString('de-DE')}${m === 5000 ? ' (zum Testen)' : ''}`)));
  const liste = h('div', { id: 'gaben-liste' }, h('p', { class: 'klein' }, 'Lade …'));
  const gaben = daten.einst.muenzgaben?.[g.code] ?? [];
  ladeStand(klasse, g.code).then((stand) => {
    liste.replaceChildren(gaben.length ? h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Geschickt', 'Münzen', 'Satz', 'Stand', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, [...gaben].reverse().map((x) => {
        const offen = stand ? L.geoeffneteMuenzgabe(stand, x.id) : null;
        return h('tr', {}, h('td', {}, datumZeit(x.t)), h('td', {}, `+${x.muenzen}`), h('td', {}, x.satz ?? ''),
          h('td', {}, offen ? `geöffnet am ${datumZeit(offen.t)}` : 'noch nicht geöffnet'),
          h('td', {}, offen ? '' : h('button', { class: 'schlicht', 'data-zurueck': x.id, onclick: tue(async () => {
            if (!confirm(`Die Gabe über ${x.muenzen} Münzen an ${name} zurückziehen?`)) return;
            await zieheGabeZurueck(klasse, g.code, x.id);
            z.hinweis = 'Gabe zurückgezogen.';
          }) }, 'Zurückziehen')));
      }))) : h('p', { class: 'klein' }, 'Noch keine Münzgabe an diesen Schüler.'));
  });
  return h('div', { class: 'karte innen', id: 'gabe-karte' },
    h('h3', {}, `Münzen schicken an ${name} (${g.code})`),
    h('p', { class: 'klein' }, 'Der Schüler bekommt einen Brief „Eine Gabe des Königs“, ohne Absender, und die Münzen beim Öffnen. Zurückziehen geht nur, solange er ihn nicht geöffnet hat. Die Lehrkraft der Klasse sieht die Gabe im Schülerprofil.'),
    stufen, satz,
    h('div', { class: 'reihe' },
      h('button', { class: 'haupt', id: 'gabe-schicken', onclick: tue(async () => {
        await schickeGabe(klasse, g.code, g.muenzen, (g.satz ?? '').trim());
        z.hinweis = `${g.muenzen.toLocaleString('de-DE')} Münzen an ${name} geschickt.`;
        g.satz = '';
      }) }, 'Schicken'),
      h('button', { class: 'schlicht', onclick: () => { z.gabe = null; male(); } }, 'Schließen')),
    h('h4', {}, 'Bisherige Gaben'), liste);
}

// ---------- Schuljahreswechsel (ADR 0054) ----------
// Alle Klassen des aktuellen Schuljahrs in einer Tabelle: Vorschlag dieselbe Klasse eine Stufe höher, Ausnahmen je Schüler.
// Wer in derselben Stufe bleibt, wiederholt sie. Nach Klasse 10 wird niemand übernommen. Aktuell wird das neue Schuljahr
// erst mit einem eigenen Klick, wenn alles stimmt.
const klassenImJahr = (j) => Object.keys(z.v.klassen[j] ?? {}).filter((k) => !z.v.klassen[j][k].test).sort(SCH.vergleicheKlassen); // Testklassen nicht (ADR 0028)
const zielJahr = () => (z.jahr > z.v.schuljahr ? z.jahr : SCH.naechstesSchuljahr(z.v.schuljahr));
function uebernahmeKarte() {
  const v = z.v, von = v.schuljahr, nach = zielJahr();
  if (z.jahr < von || !klassenImJahr(von).length) return null;
  const u = z.uebernahme;
  if (!u) {
    return h('section', { class: 'karte', id: 'schuljahreswechsel' }, h('h2', {}, `Schuljahreswechsel von ${von} nach ${nach}`),
      h('p', { class: 'klein' }, `Alle Schüler wandern mit Münzen, Siegeln, Rang, Wappen, Versuchsprotokoll, PIN und Zielniveau in eine Klasse des Schuljahrs ${nach}. Aus 5A-K4M2 wird zum Beispiel 6A-K4M2. Vorgeschlagen ist dieselbe Klasse eine Stufe höher; Ausnahmen stellst du je Schüler ein. Wer in derselben Stufe bleibt, wiederholt sie: Siegel und Kronen dieser Stufe kommen ins Archiv. Die alten Ordner bleiben liegen.`),
      h('button', { class: 'haupt', id: 'uebernahme-start', onclick: tue(async () => {
        const klassen = {}, ziele = {}, herkunft = {};
        for (const k of klassenImJahr(von)) {
          const daten = await ladeKlasse(k, von);
          if (!daten || !Object.keys(daten.namen).length) continue;
          klassen[k] = daten;
          for (const c of Object.keys(daten.namen)) { ziele[c] = SCH.vorschlagNeuesJahr(k); herkunft[c] = k; }
        }
        if (!Object.keys(ziele).length) throw new Error(`Im Schuljahr ${von} stehen noch keine Schüler.`);
        z.uebernahme = { von, nach, klassen, ziele, herkunft, extra: [] };
      }) }, 'Schüler zuordnen'));
  }
  const vorhandene = Object.keys(v.klassen[u.nach] ?? {});
  const ziele = [...new Set([...vorhandene, ...Object.keys(u.klassen).map(SCH.vorschlagNeuesJahr).filter(Boolean), ...Object.keys(u.klassen), ...Object.values(u.ziele).filter(Boolean), ...u.extra])].sort(SCH.vergleicheKlassen);
  const wahl = (wert, attr, onchange) => h('select', { ...attr, onchange }, h('option', { value: '', selected: !wert }, 'nicht übernehmen'),
    ziele.map((k) => h('option', { value: k, selected: wert === k }, k)));
  const neuFeld = h('input', { id: 'uebernahme-neu', type: 'text', size: 5, placeholder: 'z. B. 6e' });
  const art = (c) => {
    const ziel = u.ziele[c], k = u.herkunft[c];
    if (!ziel) return SCH.stufe(k) >= SCH.LETZTE_STUFE ? 'verlässt die Schule (nach Klasse 10)' : 'wird nicht übernommen';
    if (SCH.wiederholteStufe(k, ziel, true)) return h('span', { class: 'marke warn' }, `wiederholt Klasse ${SCH.stufe(ziel)}`);
    return ziel === SCH.vorschlagNeuesJahr(k) ? '' : 'andere Klasse';
  };
  const anzahl = Object.values(u.ziele).filter(Boolean).length;
  return h('section', { class: 'karte', id: 'uebernahme' }, h('h2', {}, `Schuljahreswechsel von ${u.von} nach ${u.nach}`),
    h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
      h('thead', {}, h('tr', {}, ['Name', 'Bisher', 'Neue Klasse', ''].map((t) => h('th', {}, t)))),
      Object.keys(u.klassen).sort(SCH.vergleicheKlassen).map((k) => {
        const daten = u.klassen[k], codes = Object.keys(daten.namen).sort((a, b) => daten.namen[a].localeCompare(daten.namen[b], 'de'));
        return h('tbody', { 'data-von': k },
          h('tr', { class: 'gruppe' }, h('th', { colspan: 2 }, `Klasse ${k} (${codes.length})`),
            h('th', {}, h('label', { class: 'klein' }, 'alle nach ', wahl(codes.every((c) => u.ziele[c] === u.ziele[codes[0]]) ? u.ziele[codes[0]] : null, { 'data-klasse-ziel': k },
              (ev) => { for (const c of codes) u.ziele[c] = ev.target.value; male(); }))), h('th', {}, '')),
          codes.map((c) => h('tr', {}, h('td', {}, daten.namen[c]), h('td', { class: 'code' }, c),
            h('td', {}, wahl(u.ziele[c], { 'data-ziel': c }, (ev) => { u.ziele[c] = ev.target.value; male(); })), h('td', { class: 'klein' }, art(c)))));
      }))),
    h('div', { class: 'reihe' }, h('label', {}, 'Weitere Zielklasse ', neuFeld), h('button', { class: 'schlicht', onclick: () => {
      const k = neuFeld.value.trim().toLowerCase();
      if (SCH.istKlasse(k) && !ziele.includes(k)) { u.extra.push(k); male(); }
    } }, 'Hinzufügen')),
    h('p', { class: 'klein' }, `Fehlende Klassen legt Mathekingdom im Schuljahr ${u.nach} an, mit den Lehrkräften der bisherigen Klasse. Notizen, Sitzplan, Tore und das Aktuelle Kapitel beginnen neu.`),
    h('div', { class: 'reihe' },
      h('button', { class: 'haupt', id: 'uebernehmen', onclick: tue(fuehreUebernahmeAus) }, `${anzahl} Schüler übernehmen`),
      h('button', { class: 'schlicht', onclick: () => { z.uebernahme = null; male(); } }, 'Abbrechen')));
}
async function fuehreUebernahmeAus() {
  const u = z.uebernahme, v = z.v;
  if (!v.schuljahre.includes(u.nach)) v.schuljahre.push(u.nach);
  v.klassen[u.nach] ??= {};
  await jahrOrdner(z.schueler, u.nach); await jahrOrdner(z.lehrer, u.nach);
  const vergeben = await alleCodes(u.nach);
  const zielDaten = {}, neueCodes = [], schon = [], wiederholer = [];
  // Lehrkräfte der neuen Klasse: die der Klasse, aus der sie vorgeschlagen ist, sonst die der Herkunft des ersten Schülers.
  const lehrkraefteFuer = (ziel) => {
    const quelle = Object.keys(u.klassen).find((k) => SCH.vorschlagNeuesJahr(k) === ziel) ?? u.herkunft[Object.keys(u.ziele).find((c) => u.ziele[c] === ziel)];
    return [...(v.klassen[u.von][quelle]?.lehrkraefte ?? [])];
  };
  let anzahl = 0;
  for (const [code, ziel] of Object.entries(u.ziele)) {
    if (!ziel) continue;
    const k = u.herkunft[code], daten = u.klassen[k];
    // Schon übernommen (derselbe hintere Teil steht im neuen Schuljahr): nicht doppelt.
    if (vergeben.some((c) => SCH.codeEnde(c) === SCH.codeEnde(code))) { schon.push(daten.namen[code]); continue; }
    if (!zielDaten[ziel]) { await legeKlasseAn(ziel, lehrkraefteFuer(ziel), u.nach); zielDaten[ziel] = await ladeKlasse(ziel, u.nach); }
    const neu = SCH.codeFuerUebernahme(code, ziel, vergeben, erzeugeCode);
    vergeben.push(neu);
    if (SCH.codeEnde(neu) !== SCH.codeEnde(code)) neueCodes.push(`${daten.namen[code]}: ${neu}`);
    const d = zielDaten[ziel];
    d.namen[neu] = daten.namen[code];
    if (daten.pins?.[code]) (d.pins ??= {})[neu] = daten.pins[code];
    if (daten.einst?.zielniveaus?.[code]) d.einst.zielniveaus[neu] = daten.einst.zielniveaus[code];
    const wdh = SCH.wiederholteStufe(k, ziel, true);
    if (wdh) wiederholer.push(daten.namen[code]);
    const alt = await (await klassenOrdner(z.schueler, k, u.von)).lies(`${code}.json`);
    const zielOrdner = await klassenOrdner(z.schueler, ziel, u.nach);
    if (alt && !(await zielOrdner.lies(`${neu}.json`))) await zielOrdner.schreibe(`${neu}.json`, JSON.stringify(SCH.uebernimmStand(JSON.parse(alt), neu, ziel, jetzt(), { wiederholung: wdh, schuljahr: u.von })));
    anzahl++;
  }
  for (const [k, d] of Object.entries(zielDaten)) await speichereKlasse(k, d, u.nach);
  await speichereVerzeichnis();
  z.uebernahme = null; z.jahr = u.nach; z.klasse = null;
  z.hinweis = `${anzahl} Schüler übernommen.${wiederholer.length ? ` Wiederholen ihre Klassenstufe: ${wiederholer.join(', ')}.` : ''}${neueCodes.length ? ` Einen neuen Code bekamen, weil der alte schon vergeben war: ${neueCodes.join(', ')}.` : ''}${schon.length ? ` Schon übernommen waren: ${schon.join(', ')}.` : ''} Prüfe die Klassen und mache ${u.nach} dann oben zum aktuellen Schuljahr.`;
}

// ---------- Klassenwechsel im laufenden Schuljahr (ADR 0054) ----------
// Name, PIN, Speicherstand, Zielniveau und Notiz ziehen mit; der Code bekommt das neue Klassenkürzel. Die alte Datei
// wird erst gelöscht, wenn die neue geschrieben ist; die Backups der alten Klasse bleiben.
async function wechsleKlasse(klasse, code, ziel) {
  const quelle = await ladeKlasse(klasse), zielDaten = await ladeKlasse(ziel);
  if (!quelle?.namen[code]) throw new Error('Diesen Schüler gibt es in der Klasse nicht mehr.');
  if (!zielDaten) throw new Error(`Die Klasse ${ziel} gibt es nicht.`);
  const vergeben = (await alleCodes()).filter((c) => c !== code);
  const neu = SCH.codeFuerUebernahme(code, ziel, vergeben, erzeugeCode);
  const wdh = SCH.wiederholteStufe(klasse, ziel);
  const quellOrdner = await klassenOrdner(z.schueler, klasse), zielOrdner = await klassenOrdner(z.schueler, ziel);
  const alt = await quellOrdner.lies(`${code}.json`);
  if (alt) {
    await zielOrdner.schreibe(`${neu}.json`, JSON.stringify(SCH.uebernimmStand(JSON.parse(alt), neu, ziel, jetzt(), { wiederholung: wdh, schuljahr: z.jahr })));
    if (!(await zielOrdner.lies(`${neu}.json`))) throw new Error('Der Speicherstand ließ sich in der neuen Klasse nicht schreiben. Es wurde nichts geändert.');
  }
  const name = quelle.namen[code];
  SCH.zieheUm(quelle, zielDaten, code, neu);
  await speichereKlasse(ziel, zielDaten);
  await speichereKlasse(klasse, quelle);
  if (alt && neu !== code) await quellOrdner.entferne(`${code}.json`);
  return { name, neu, wdh };
}
function wechselKarte(klasse, daten) {
  const code = z.wechsel.code, name = daten.namen[code];
  const andere = Object.keys(z.v.klassen[z.jahr] ?? {}).filter((k) => k !== klasse).sort(SCH.vergleicheKlassen);
  const wahl = h('select', { id: 'wechsel-ziel' }, andere.map((k) => h('option', { value: k }, k)));
  const hinweis = h('p', { class: 'klein', id: 'wechsel-hinweis' });
  const zeigeHinweis = () => {
    const wdh = wahl.value && SCH.wiederholteStufe(klasse, wahl.value);
    hinweis.textContent = !wahl.value ? '' : wdh ? `${name} wechselt in eine niedrigere Klassenstufe und wiederholt Klasse ${wdh}: Siegel und Kronen der Klasse ${wdh} kommen ins Archiv, Münzen, Wappen und Rang bleiben.`
      : `${name} heißt danach ${SCH.codeInKlasse(code, wahl.value)}. PIN, Speicherstand, Zielniveau und Notiz ziehen mit; Sonderauftrag und Nachricht verfallen.`;
  };
  wahl.onchange = zeigeHinweis; zeigeHinweis();
  return h('div', { class: 'karte innen', id: 'wechsel-karte' },
    h('h3', {}, `${name} (${code}) wechselt die Klasse`),
    andere.length ? [h('div', { class: 'reihe' }, h('label', {}, 'Neue Klasse ', wahl),
      h('button', { class: 'haupt', id: 'wechsel-ausfuehren', onclick: tue(async () => {
        if (!confirm(`${name} in die Klasse ${wahl.value} verschieben? Am besten ist ${name} dabei nicht angemeldet.`)) return;
        const r = await wechsleKlasse(klasse, code, wahl.value);
        z.wechsel = null;
        z.hinweis = `${r.name} ist jetzt in der Klasse ${wahl.value} und meldet sich mit ${r.neu} an. Der alte Code führt beim nächsten Anmelden zum neuen.${r.wdh ? ` ${r.name} wiederholt Klasse ${r.wdh}.` : ''}`;
      }) }, 'Wechseln'),
      h('button', { class: 'schlicht', onclick: () => { z.wechsel = null; male(); } }, 'Abbrechen')), hinweis]
      : h('p', { class: 'klein' }, `Im Schuljahr ${z.jahr} gibt es keine andere Klasse.`));
}

// ---------- Lehrkräfte ----------
function lehrkraefte() {
  const v = z.v, kuerzel = Object.keys(v.lehrkraefte).sort();
  const eingabe = h('input', { id: 'neues-kuerzel', type: 'text', size: 6, maxLength: 5, placeholder: 'z. B. NG' });
  const loeschWahl = h('select', { id: 'lehrkraft-loeschen-wahl' }, h('option', { value: '' }, 'Kürzel wählen'), kuerzel.map((k) => h('option', { value: k }, k)));
  return h('section', { class: 'karte', id: 'lehrkraefte-karte' }, h('h2', {}, 'Lehrkräfte'),
    erklaerung('Jede Lehrkraft hat einen eigenen Schlüssel und eine eigene Startdatei; zugeordnet wird auf der Klassenseite.', `Schlüssel und Startdatei liegen im Ordner der Lehrkraft auf dem Lehrertauschlaufwerk (Mathekingdom/<Kürzel>/Mathekingdom-Lehrer.html). Mit „Einblick in alle Klassen“ öffnet eine Lehrkraft im Lehrer-Dashboard jede Klasse der Schule. Administrator wird man nur mit einer Kopie der Schlüsseldatei.`),
    kuerzel.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle', id: 'lehrkraefte' },
      h('thead', {}, h('tr', {}, ['Kürzel', 'Klassen im Schuljahr ' + v.schuljahr, 'Einblick in alle Klassen', ''].map((t) => h('th', {}, t)))),
      h('tbody', {}, kuerzel.map((k) => h('tr', {}, h('td', {}, h('b', {}, k)),
        h('td', {}, SCH.klassenDerLehrkraft({ ...v, lehrkraefte: { [k]: { ...v.lehrkraefte[k], admin: false } } }, v.schuljahr, k).join(', ') || '–'),
        h('td', {}, h('input', { type: 'checkbox', 'data-admin': k, checked: Boolean(v.lehrkraefte[k].admin), onchange: tue(async (ev) => {
          if (!ev.target.checked) await unterschreibeNeu(Object.keys(v.klassen[v.schuljahr] ?? {}), v.schuljahr);
          v.lehrkraefte[k].admin = ev.target.checked; await speichereVerzeichnis();
        }) })),
        h('td', { class: 'knoepfe' }, h('button', { class: 'schlicht', 'data-startdatei': k, onclick: () => ladeHerunter(`Mathekingdom-Lehrer-${k}.html`, lehrerStartdatei(k), 'text/html') }, 'Startdatei herunterladen'))))))),
    h('div', { class: 'reihe' }, eingabe, h('button', { class: 'haupt', id: 'lehrkraft-anlegen', onclick: tue(async () => {
      const k = eingabe.value.trim().toUpperCase();
      if (!SCH.istKuerzel(k)) throw new Error('Ein Kürzel besteht aus 2 bis 5 Buchstaben, zum Beispiel NG.');
      if (v.lehrkraefte[k]) throw new Error(`Das Kürzel ${k} gibt es schon.`);
      const ordner = await z.lehrer.unterordner(k);
      const vorhanden = await ordner.lies(SCH.LEHRER_DATEI);
      let oeffentlich;
      if (vorhanden) oeffentlich = JSON.parse(vorhanden).schluessel.oeffentlich;
      else {
        const schluessel = await K.erzeugeSchluessel();
        await ordner.schreibe(SCH.LEHRER_DATEI, JSON.stringify({ kuerzel: k, schluessel, protokoll: [] }, null, 1));
        oeffentlich = schluessel.oeffentlich;
      }
      v.lehrkraefte[k] = { oeffentlich, admin: false };
      await speichereVerzeichnis();
      await ordner.schreibe('Mathekingdom-Lehrer.html', lehrerStartdatei(k));
      z.hinweis = `Lehrkraft ${k} angelegt. Ihre Startdatei liegt im Ordner ${k} auf dem Lehrertauschlaufwerk.`;
    }) }, 'Lehrkraft anlegen')),
    kuerzel.length > 0 && h('div', { class: 'gefahrzone reihe' }, h('b', {}, 'Lehrkraft löschen'), loeschWahl,
      h('button', { class: 'schlicht gefahr', id: 'lehrkraft-loeschen', onclick: tue(async () => {
        if (!loeschWahl.value) throw new Error('Wähle zuerst das Kürzel der Lehrkraft.');
        await loescheLehrkraft(loeschWahl.value);
      }) }, 'Löschen'),
      h('span', { class: 'klein' }, 'Ihre Klassen werden neu unterschrieben; bestätigt wird durch Eintippen des Kürzels.')));
}

// ---------- Startdateien und Pfade ----------
function startdateien() {
  const v = z.v;
  const sp = h('input', { id: 'pfad-schueler', type: 'text', size: 28, value: v.pfade?.schueler ?? '', placeholder: 'z. B. S:\\Mathekingdom' });
  const lp = h('input', { id: 'pfad-lehrer', type: 'text', size: 28, value: v.pfade?.lehrer ?? '', placeholder: 'z. B. L:\\Mathekingdom' });
  return h('div', { class: 'zwei-spalten' },
    h('section', { class: 'karte', id: 'startdatei-schueler' }, h('h2', {}, 'Startdatei für die Schüler'),
      erklaerung('Eine Datei für alle Schüler, über alle Schuljahre; sie kommt einmal auf jedes Schülerlaufwerk.', 'Direkt vom Tauschlaufwerk starten soll niemand, weil dort jeder die Datei austauschen könnte. Die Startdateien der Lehrkräfte stehen unter Klassen › Lehrkräfte.'),
      h('div', { class: 'reihe' },
        h('button', { class: 'haupt', id: 'schueler-startdatei', onclick: () => ladeHerunter('Mathekingdom.html', schuelerStartdatei(), 'text/html') }, 'Herunterladen'),
        h('button', { class: 'schlicht', id: 'schueler-startdatei-ablegen', onclick: tue(async () => {
          await z.schueler.schreibe('Mathekingdom.html', schuelerStartdatei());
          z.hinweis = 'Die Startdatei liegt jetzt im Mathekingdom-Ordner auf dem Schülertauschlaufwerk. Lass sie die Schüler einmal auf ihr eigenes Laufwerk kopieren.';
        }) }, 'Zum Kopieren auf das Schülertauschlaufwerk legen'))),
    h('section', { class: 'karte' }, h('h2', {}, 'Pfade für die Hinweise'),
      erklaerung('Welchen Ordner man beim ersten Öffnen einer Startdatei wählen soll.', 'Den Zugriff selbst kann eine Datei nicht mitbringen; einmal wählt jeder den Ordner selbst. Nach einer Änderung hier müssen die Startdateien neu verteilt werden; die der Lehrkräfte erneuert das Dashboard selbst.'),
      h('div', { class: 'reihe' }, h('label', {}, 'Schülertauschlaufwerk ', sp)),
      h('div', { class: 'reihe' }, h('label', {}, 'Lehrertauschlaufwerk ', lp)),
      h('button', { class: 'haupt', id: 'pfade-speichern', onclick: tue(async () => {
        v.pfade = { schueler: sp.value.trim(), lehrer: lp.value.trim() };
        await speichereVerzeichnis();
        for (const k of Object.keys(v.lehrkraefte)) await (await z.lehrer.unterordner(k)).schreibe('Mathekingdom-Lehrer.html', lehrerStartdatei(k));
        z.hinweis = 'Pfade gespeichert. Die Lehrer-Startdateien in den Kürzel-Ordnern sind erneuert.';
      }) }, 'Speichern')));
}
function schluesselKarte() {
  return h('section', { class: 'karte eng', id: 'schluessel' }, h('h2', {}, 'Administrator-Schlüssel sichern'),
    erklaerung('Ohne diesen Schlüssel lässt sich das Schulverzeichnis nicht mehr ändern, und alle Startdateien müssten neu verteilt werden.', `Bewahre eine Kopie sicher auf. Ein weiterer Administrator legt die Datei ${SCH.ADMIN_DATEI} auf sein eigenes Lehrerlaufwerk.`),
    h('button', { class: 'schlicht', id: 'admin-sichern', onclick: () => ladeHerunter(SCH.ADMIN_DATEI, JSON.stringify(z.admin, null, 1), 'application/json') }, 'Schlüsseldatei herunterladen'));
}

// ---------- Löschen (ADR 0025) ----------
// Klassendateien mit dem Administrator-Schlüssel neu unterschreiben, bevor eine Lehrkraft ihr Recht verliert.
async function unterschreibeNeu(klassen, jahr) {
  for (const k of klassen) { const d = await ladeKlasse(k, jahr); if (d) await speichereKlasse(k, d, jahr); }
}
// Endgültig: Speicherstand und alle Backups dieses Schülers. Bestätigt wird durch Eintippen des Codes.
async function loescheSchueler(klasse, daten, code) {
  const eingabe = prompt(`${daten.namen[code]} endgültig löschen? Speicherstand und alle Backups dieses Schülers sind danach weg. Zum Bestätigen den Code ${code} eintippen:`);
  if (eingabe == null) return;
  if (eingabe.trim().toUpperCase() !== code) throw new Error('Der Code stimmt nicht. Es wurde nichts gelöscht.');
  const ordner = await (await z.schueler.ordner(z.jahr))?.ordner(klasse);
  if (ordner && (await ordner.liste()).includes(`${code}.json`)) await ordner.entferne(`${code}.json`);
  const backup = await (await (await z.lehrer.ordner(z.jahr))?.ordner(klasse))?.ordner('backup');
  if (backup) await B.loescheAusBackups(backup, code);
  const name = daten.namen[code];
  delete daten.namen[code]; delete daten.pins?.[code]; delete daten.einst.zielniveaus?.[code]; delete daten.notizen?.[code];
  await speichereKlasse(klasse, daten);
  z.hinweis = `${name} (${code}) ist gelöscht, mit Speicherstand und Backups.`;
}
async function loescheLehrkraft(k) {
  const v = z.v, jahr = v.schuljahr, klassen = v.klassen[jahr] ?? {};
  const eigene = Object.keys(klassen).filter((kl) => (klassen[kl].lehrkraefte ?? []).includes(k));
  const allein = eigene.filter((kl) => klassen[kl].lehrkraefte.length === 1);
  const warnung = allein.length ? ` Achtung: Sie ist die einzige Lehrkraft ${allein.length > 1 ? 'der Klassen' : 'der Klasse'} ${allein.join(', ')}. Ordne dort danach eine andere Lehrkraft zu.` : '';
  const eingabe = prompt(`Lehrkraft ${k} löschen? Ihr Schlüssel, ihr Protokoll und ihre Startdatei werden gelöscht; Namenslisten, Backups und Speicherstände ihrer Klassen bleiben.${warnung} Zum Bestätigen das Kürzel eintippen:`);
  if (eingabe == null) return;
  if (eingabe.trim().toUpperCase() !== k) throw new Error('Das Kürzel stimmt nicht. Es wurde nichts gelöscht.');
  await unterschreibeNeu(v.lehrkraefte[k].admin ? Object.keys(klassen) : eigene, jahr);
  delete v.lehrkraefte[k];
  for (const j of Object.keys(v.klassen)) for (const kl of Object.values(v.klassen[j])) if (kl.lehrkraefte?.includes(k)) kl.lehrkraefte = kl.lehrkraefte.filter((x) => x !== k);
  await speichereVerzeichnis();
  if (await z.lehrer.ordner(k)) await z.lehrer.entferne(k);
  z.hinweis = `Lehrkraft ${k} gelöscht.${eigene.length ? ` Die Klassendateien von ${eigene.join(', ')} sind neu unterschrieben.` : ''}${allein.length ? ` Ohne Lehrkraft: ${allein.join(', ')}.` : ''}`;
}
// Klassenordner im Schuljahr, die nicht (mehr) im Schulverzeichnis stehen.
async function aufgeloesteKlassen(jahr) {
  const namen = new Set();
  for (const ablage of [z.schueler, z.lehrer]) for (const n of (await (await ablage.ordner(jahr))?.ordnernamen()) ?? []) if (SCH.istKlasse(n)) namen.add(n);
  return [...namen].filter((k) => !z.v.klassen[jahr]?.[k]).sort(SCH.vergleicheKlassen);
}
function aufgeloesteKarte() {
  const jahr = z.jahr;
  const platz = h('section', { class: 'karte eng', id: 'aufgeloest' }, h('p', {}, 'Lese die Klassenordner …'));
  aufgeloesteKlassen(jahr).then((liste) => {
    if (!liste.length) return platz.replaceChildren(h('h2', {}, 'Aufgelöste Klassen'), h('p', { id: 'aufgeloest-leer' }, `Keine aufgelöste Klasse im Schuljahr ${jahr}.`));
    platz.replaceChildren(h('h2', {}, 'Aufgelöste Klassen'),
      h('p', { class: 'klein' }, 'Diese Ordner stehen nicht mehr im Schulverzeichnis. „Daten löschen“ entfernt sie auf beiden Tauschlaufwerken endgültig, mit Speicherständen, Namensliste und Backups.'),
      h('ul', { class: 'klassenliste' }, liste.map((k) => h('li', {}, h('b', {}, k),
        h('button', { class: 'schlicht', 'data-aufnehmen': k, onclick: tue(async () => {
          (z.v.klassen[jahr] ??= {})[k] = { lehrkraefte: [] };
          await speichereVerzeichnis();
          z.hinweis = `Klasse ${k} ist wieder im Schulverzeichnis. Ordne ihr eine Lehrkraft zu.`;
        }) }, 'Wieder aufnehmen'),
        h('button', { class: 'schlicht gefahr', 'data-daten-loeschen': k, onclick: tue(async () => {
          const eingabe = prompt(`Alle Daten der Klasse ${k} im Schuljahr ${jahr} endgültig löschen? Zum Bestätigen den Klassennamen ${k} eintippen:`);
          if (eingabe == null) return;
          if (eingabe.trim().toLowerCase() !== k) throw new Error('Der Klassenname stimmt nicht. Es wurde nichts gelöscht.');
          for (const ablage of [z.schueler, z.lehrer]) { const o = await ablage.ordner(jahr); if (o && await o.ordner(k)) await o.entferne(k); }
          z.hinweis = `Die Daten der Klasse ${k} sind gelöscht.`;
        }) }, 'Daten löschen')))));
  }).catch((e) => platz.replaceChildren(h('p', { class: 'fehlertext' }, e.message)));
  return platz;
}

// ---------- Betrieb: Backups und Betriebsprotokoll (ADR 0013, 0025) ----------
// Liest für das aktuelle Schuljahr alle Klassen: Speicherstände (für ihr Betriebsprotokoll), Namen und Backups,
// dazu das Protokoll jeder Lehrkraft.
async function ladeBetrieb() {
  const v = z.v, jahr = v.schuljahr, klassen = [], eintraege = [];
  const sJahr = await z.schueler.ordner(jahr), lJahr = await z.lehrer.ordner(jahr);
  for (const k of Object.keys(v.klassen[jahr] ?? {}).sort(SCH.vergleicheKlassen)) {
    const daten = await ladeKlasse(k, jahr).catch(() => null);
    const namen = daten?.namen ?? {};
    const ordner = sJahr && await sJahr.ordner(k);
    let staende = 0;
    const standListe = [];
    for (const datei of ordner ? await ordner.liste() : []) {
      const m = datei.match(B.CODE_DATEI);
      if (!m) continue;
      staende++;
      try {
        const stand = JSON.parse(await ordner.lies(datei));
        standListe.push({ code: m[1], stand });
        for (const e of stand.betrieb ?? []) eintraege.push({ ...e, klasse: k, code: m[1], wer: namen[m[1]] ? `${namen[m[1]]} (${m[1]})` : m[1] });
      } catch { /* halb geschrieben */ }
    }
    for (const [code, gaben] of Object.entries(daten?.einst?.muenzgaben ?? {})) for (const g of gaben)
      eintraege.push({ t: g.t, art: 'lehrkraft', text: `Münzgabe +${g.muenzen} Münzen an ${code}`, klasse: k, code, wer: 'Administrator' });
    const bo = lJahr && await (await lJahr.ordner(k))?.ordner('backup');
    klassen.push({ klasse: k, test: Boolean(v.klassen[jahr][k].test), lehrkraefte: v.klassen[jahr][k].lehrkraefte ?? [], namen, staende, standListe, feedback: daten?.einst?.feedback ?? null, backups: bo ? B.behalteneBackups(await bo.ordnernamen()) : [] });
  }
  const meldungen = {};
  for (const kz of Object.keys(v.lehrkraefte)) {
    try {
      const l = JSON.parse(await (await z.lehrer.ordner(kz))?.lies(SCH.LEHRER_DATEI));
      for (const e of l.protokoll ?? []) eintraege.push({ ...e, wer: `Lehrkraft ${kz}` });
      meldungen[kz] = (l.meldungen ?? []).filter((m) => !SCH.istTestklasse(v, jahr, m.klasse)); // Testklassen zählen nicht (ADR 0028)
    } catch { /* noch nie gestartet */ }
  }
  // Meldungen aus dem Aufgabentester (0.37) stehen beim Administrator selbst.
  try { const eigene = JSON.parse(await z.lehrer.lies(ADMIN_MELDUNGEN)); if (eigene?.length) meldungen.Administrator = eigene; } catch { /* noch keine */ }
  eintraege.sort((a, b) => (a.t < b.t ? 1 : a.t > b.t ? -1 : 0));
  let status = {};
  try { status = JSON.parse(await z.lehrer.lies(M.STATUS_DATEI)) ?? {}; } catch { /* noch keine */ }
  return { klassen, eintraege, meldungen, status, geladen: new Date() };
}
// Zeichnet `zeichne(betrieb)` erst, wenn die Daten da sind.
function mitBetrieb(zeichne, still = false) {
  if (z.betrieb) return zeichne(z.betrieb);
  if (!z.betriebLaedt) {
    z.betriebLaedt = true;
    ladeBetrieb().then((b) => { z.betrieb = b; }).catch((e) => { z.fehler = `Lesen der Klassenordner fehlgeschlagen: ${e.message}`; z.betrieb = { klassen: [], eintraege: [], meldungen: {}, status: {}, geladen: new Date() }; })
      .finally(() => { z.betriebLaedt = false; male(); });
  }
  return still ? h('span', { class: 'klein' }, 'Lese …') : h('section', { class: 'karte' }, h('p', {}, 'Lese alle Klassenordner …'));
}
const TAG = 86400000;
// Testklassen zählen nicht in Nutzungsstatistik und Auffällige Aufgaben (ADR 0028).
const echteKlassen = (b) => b.klassen.filter((k) => !k.test);
const backupAlt = (k) => !k.backups.length || Date.now() - B.backupZeit(k.backups[0]) > 7 * TAG;
const kurzeZeit = (t) => new Date(t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const neuLaden = () => h('button', { class: 'schlicht', id: 'betrieb-neu', onclick: () => { z.betrieb = null; male(); } }, 'Neu lesen');

// Die Übersicht (Version 0.121, ADR 0103): Kacheln mit Zahl und Sprung, darunter, was gerade fällig ist.
// Eine Kachel ohne Befund bleibt grau mit „✓ 0“ stehen, damit man sieht, dass geprüft wurde, und nichts springt.
const offeneMeldungen = (b) => M.sammle(b.meldungen, b.status, z.v.gesperrt ?? []).filter((g) => g.status === 'offen');
const offeneAuffaellige = (b) => auffaelligeVon(b).filter((x) => !(z.v.gesperrt ?? []).includes(x.aufgabe));
const problemeWoche = (b, klasse) => b.eintraege.filter((e) => e.art === 'problem' && Date.now() - new Date(e.t) < 7 * TAG && (!klasse || e.klasse === klasse));
const neuesFeedback = (b) => AN.feedbackAuswertung(b.klassen.map((k) => ({ klasse: k.klasse, staende: k.standListe })), z.letzterExport ? { seit: z.letzterExport } : {}).antworten;
function kachel(id, titel, zahl, text, knopf, ziel) {
  const ok = !zahl;
  return h('div', { class: `kachel${ok ? ' ok' : ''}`, id, 'data-zahl': String(zahl) },
    h('div', { class: 'kachel-titel' }, titel), h('div', { class: 'kachel-zahl' }, ok ? '✓ 0' : String(zahl)), h('div', { class: 'klein' }, text),
    !ok && knopf && h('button', { class: 'haupt', 'data-sprung': id, onclick: () => { ziel(); male(); window.scrollTo?.(0, 0); } }, knopf));
}
function uebersichtKarte() {
  return mitBetrieb((b) => {
    const woche = problemeWoche(b);
    const ohneBackup = echteKlassen(b).filter((k) => k.staende && backupAlt(k));
    const ohneLehrkraft = echteKlassen(b).filter((k) => !k.lehrkraefte.length);
    const ohneNamen = echteKlassen(b).filter((k) => !Object.keys(k.namen).length);
    const offen = offeneMeldungen(b), auffaellig = offeneAuffaellige(b), feedback = neuesFeedback(b);
    const lauf = laufendeSimulation();
    const monat = new Date().getMonth();
    const fortschritt = testerFortschritt(testerApi);
    const faellig = [
      ...ohneNamen.map((k) => h('li', {}, h('b', {}, `Klasse ${k.klasse} hat noch keine Namensliste. `), h('button', { class: 'schlicht', 'data-zur-klasse': k.klasse, onclick: () => { geheZu('klassen', 'klassen'); z.klasse = k.klasse; male(); } }, 'Namen eintragen'))),
      lauf && h('li', {}, h('b', {}, `Testklasse ${lauf} läuft. `), h('span', { class: 'klein' }, 'Die Simulation rechnet nur, solange dieses Fenster offen ist. '),
        h('button', { class: 'schlicht', onclick: () => { geheZu('teststunden', 'testklassen'); male(); } }, 'Zur Testklasse')),
      monat >= 6 && monat <= 8 && !z.v.schuljahre.some((j) => j > z.v.schuljahr) && h('li', { id: 'faellig-wechsel' }, h('b', {}, 'Der Schuljahreswechsel steht an. '),
        h('button', { class: 'schlicht', onclick: () => { geheZu('schule', 'schuljahr'); male(); } }, 'Neues Schuljahr anlegen')),
    ].filter(Boolean);
    return h('section', { id: 'uebersicht' },
      h('div', { class: 'reihe' }, h('h2', {}, 'Was jetzt Aufmerksamkeit braucht'),
        h('span', { class: 'klein' }, `Schuljahr ${z.v.schuljahr}: ${echteKlassen(b).length} Klassen, ${echteKlassen(b).reduce((n, k) => n + k.staende, 0)} Speicherstände, ${Object.keys(z.v.lehrkraefte).length} Lehrkräfte${b.klassen.length > echteKlassen(b).length ? `, dazu ${b.klassen.length - echteKlassen(b).length} Testklasse${b.klassen.length - echteKlassen(b).length > 1 ? 'n' : ''}` : ''}.`),
        h('span', { class: 'rechts' }, neuLaden())),
      h('div', { class: 'kacheln' },
        kachel('kachel-meldungen', 'Aufgabenmeldungen', offen.length, offen.length ? `${offen.length === 1 ? 'offene Meldung' : 'offene Meldungen'}: ${offen.slice(0, 3).map((g) => g.kennung).join(', ')}${offen.length > 3 ? ' …' : ''}` : 'Keine offene Meldung.', 'Ansehen', () => geheZu('aufgaben', 'meldungen')),
        kachel('kachel-auffaellig', 'Auffällige Aufgaben', auffaellig.length, auffaellig.length ? `${auffaellig.length === 1 ? 'auffällige Aufgabe' : 'auffällige Aufgaben'} nach den Antworten der Schüler.` : 'Keine Aufgabe fällt auf.', 'Ansehen', () => geheZu('aufgaben', 'auffaellig')),
        kachel('kachel-probleme', 'Technische Probleme', woche.length, woche.length ? `in den letzten 7 Tagen, zuletzt ${kurzeZeit(woche[0].t)} · ${woche[0].klasse ?? woche[0].wer}: ${woche[0].text}` : 'Keine in den letzten 7 Tagen.', 'Im Protokoll ansehen', () => { geheZu('betrieb', 'protokoll'); z.protokoll = { klasse: '', nurProbleme: true }; }),
        kachel('kachel-feedback', 'Neues Feedback', feedback, feedback ? `${feedback === 1 ? 'Antwort' : 'Antworten'} ${z.letzterExport ? 'seit dem letzten Export' : 'im Schuljahr'}.` : `Keine neue Antwort${z.letzterExport ? ' seit dem letzten Export' : ''}.`, 'Ansehen', () => { geheZu('teststunden', 'feedback'); const f = (z.analyse ??= { klasse: '', zeitraum: 'heute', datum: heuteTag(), abVersion: '' }); f.zeitraum = z.letzterExport ? 'export' : 'alles'; }),
        kachel('kachel-backups', 'Backups', ohneBackup.length, ohneBackup.length ? `Kein Backup in den letzten 7 Tagen: ${ohneBackup.map((k) => k.klasse).join(', ')}. Backups entstehen, solange ein Lehrer-Dashboard der Klasse offen ist.` : 'Jede Klasse mit Speicherständen hat ein Backup der letzten 7 Tage.', 'Ansehen', () => geheZu('betrieb', 'backups')),
        kachel('kachel-lehrkraft', 'Klassen ohne Lehrkraft', ohneLehrkraft.length, ohneLehrkraft.length ? ohneLehrkraft.map((k) => k.klasse).join(', ') : 'Jede Klasse hat eine Lehrkraft.', 'Zuordnen', () => { geheZu('klassen', 'klassen'); z.klasse = ohneLehrkraft[0].klasse; })),
      faellig.length > 0 && h('section', { class: 'karte', id: 'faellig' }, h('h2', {}, 'Gerade fällig'), h('ul', { class: 'liste' }, faellig)),
      fortschritt && h('section', { class: 'karte reihe', id: 'tester-stand' }, h('div', { style: 'flex:1' }, h('b', {}, 'Aufgabentester '), h('span', { class: 'klein' }, `${fortschritt.kontrolliert} von ${fortschritt.alle} Aufgaben kontrolliert`),
        h('div', { class: 'fortschritt', 'aria-hidden': 'true' }, h('span', { style: `width:${fortschritt.alle ? (100 * fortschritt.kontrolliert) / fortschritt.alle : 0}%` }))),
        h('button', { class: 'schlicht', onclick: () => { geheZu('aufgaben', 'tester'); male(); } }, 'Weiter kontrollieren')));
  });
}

// ---------- Nutzungsstatistik (ADR 0025): Nutzung und Technik, kein Lernstand, keine Namen ----------
const prozent = (q) => (q == null ? '–' : `${Math.round(q * 100)} %`);
const haeufigste = (liste, n = 2) => (liste.length ? liste.slice(0, n).map(([w, c]) => `${w} (${c})`).join(', ') + (liste.length > n ? ' …' : '') : '–');
function nutzungKarte() {
  return mitBetrieb((b) => {
    const tage = (z.nutzungTage ??= 7);
    const { zeilen, gesamt } = ST.nutzung(echteKlassen(b).map((k) => ({ ...k, staende: k.standListe })), jetzt(), tage);
    const zeile = (r, fett) => h('tr', { class: fett ? 'summe' : '', 'data-nutzung': r.klasse },
      h('td', {}, fett ? h('b', {}, 'Alle Klassen') : h('b', {}, r.klasse)),
      h('td', { class: 'zahl' }, `${r.aktiv} von ${r.staende}`), h('td', { class: 'zahl' }, String(r.aufgaben)), h('td', { class: 'zahl' }, prozent(r.quote)),
      h('td', { class: 'zahl' }, String(r.starts)), h('td', { class: `zahl${r.ohneNetz ? ' fehlertext' : ''}` }, String(r.ohneNetz)), h('td', { class: `zahl${r.probleme ? ' fehlertext' : ''}` }, String(r.probleme)),
      h('td', { class: 'klein' }, haeufigste(r.versionen)), h('td', { class: 'klein' }, haeufigste(r.browser)));
    const alteVersion = gesamt.versionen.length > 1 ? gesamt.versionen.slice(1).reduce((n, [, c]) => n + c, 0) : 0;
    return h('section', { class: 'karte', id: 'nutzung' }, h('div', { class: 'reihe' }, h('h2', {}, 'Nutzungsstatistik'), h('span', { class: 'rechts' }, neuLaden())),
      erklaerung('Wie Mathekingdom an der Schule genutzt wird und ob es technisch läuft, ohne Namen und ohne Lernstand.', 'Gezählt werden Speicherstände, keine Personen; Lernstände sehen die Lehrkräfte in ihrem Dashboard. „Nicht online“ heißt: gestartet aus einer Kopie oder der Datei ohne Netz, meist weil GitHub nicht erreichbar war. Version und Browser stammen vom jeweils letzten Start eines Speicherstands.'),
      h('div', { class: 'reihe' }, h('label', {}, 'Zeitraum ', h('select', { id: 'nutzung-tage', onchange: (ev) => { z.nutzungTage = Number(ev.target.value); male(); } },
        [[7, 'letzte 7 Tage'], [30, 'letzte 30 Tage'], [365, 'ganzes Schuljahr']].map(([w, t]) => h('option', { value: w, selected: tage === w }, t))))),
      !zeilen.length ? h('p', {}, 'Noch keine Klasse in diesem Schuljahr.') : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Klasse', 'Aktive Speicherstände', 'Aufgaben', 'Gelöst', 'Starts', 'Nicht online', 'Probleme', 'Version', 'Browser'].map((t) => h('th', {}, t)))),
        h('tbody', {}, zeilen.map((r) => zeile(r)), zeilen.length > 1 && zeile(gesamt, true)))),
      alteVersion > 0 && h('p', { class: 'klein', id: 'alte-version' }, `${alteVersion} Speicherstände starteten zuletzt nicht mit der häufigsten Version ${gesamt.versionen[0][0]}. Liegt im Klassenordner noch eine alte Kopie? Unter Schule › Startdateien und Pfade kannst du die Startdateien neu schreiben.`));
  });
}

const backupOrdnerVon = async (k, jahr = z.v.schuljahr) => (await klassenOrdner(z.lehrer, k, jahr)).unterordner('backup');
function sichernKnopf(klasse) {
  const jahr = z.v.schuljahr;
  return h('button', { class: 'schlicht', 'data-sichern': klasse, onclick: tue(async () => {
    const daten = await ladeKlasse(klasse, jahr);
    const r = await B.sichereKlasse({ klassenordner: await klassenOrdner(z.schueler, klasse, jahr), backupOrdner: await backupOrdnerVon(klasse), zusatz: daten ? { [SCH.KLASSE_DATEI]: JSON.stringify(daten) } : {} });
    z.betrieb = null; z.hinweis = `Klasse ${klasse} gesichert: ${r.anzahl} Speicherstände.`;
  }) }, 'Jetzt sichern');
}
function backupKarte() {
  return mitBetrieb((b) => {
    const jahr = z.v.schuljahr;
    return h('section', { class: 'karte', id: 'backups' }, h('div', { class: 'reihe' }, h('h2', {}, 'Backups'), h('span', { class: 'rechts' }, neuLaden())),
      erklaerung('Solange ein Lehrer-Dashboard offen ist, sichert es seine Klasse stündlich. Wiederhergestellt wird auf der Klassenseite.', `Die Stände liegen auf dem Lehrertauschlaufwerk unter ${jahr}/<Klasse>/backup. Je Klasse bleiben höchstens ${B.MAX_BACKUPS} Stände: der neueste und je der letzte der vier Tage davor, an denen gesichert wurde.`),
      b.klassen.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Klasse', 'Speicherstände', 'Letztes Backup', 'Stände', ''].map((t) => h('th', {}, t)))),
        h('tbody', {}, b.klassen.map((k) => h('tr', {}, h('td', {}, h('b', {}, k.klasse), k.test && h('span', { class: 'klein' }, ' Testklasse')), h('td', { class: 'zahl' }, String(k.staende)),
          h('td', { class: k.staende && backupAlt(k) ? 'fehlertext' : '' }, k.backups.length ? B.lesbarerStempel(k.backups[0]) : 'noch keins'),
          h('td', { class: 'zahl' }, String(k.backups.length)),
          h('td', { class: 'knoepfe' }, sichernKnopf(k.klasse),
            !k.test && k.backups.length > 0 && h('button', { class: 'schlicht', 'data-zur-klasse': k.klasse, onclick: () => { geheZu('klassen', 'klassen'); z.klasse = k.klasse; male(); } }, 'Wiederherstellen …'))))))));
  });
}
// Wiederherstellen auf der Klassenseite: ein Speicherstand oder die ganze Klasse aus einem Backup.
function wiederherstellen(klasse) {
  const jahr = z.v.schuljahr;
  const wahl = (z.wiederher ??= {});
  return h('details', { class: 'aufklappteil', id: 'wiederherstellen-karte', open: wahl.klasse === klasse.klasse, ontoggle: (ev) => { if (ev.target.open) wahl.klasse = klasse.klasse; } },
    h('summary', {}, 'Wiederherstellen …'),
    erklaerung('Ersetzt einen oder alle Speicherstände durch die gesicherte Fassung; die Schüler sollten dabei nicht angemeldet sein.', 'Bei der ganzen Klasse kommen auch Namensliste und Einstellungen aus dem Backup zurück.'),
    h('label', {}, 'Backup vom ', h('select', { id: 'backup-wahl' }, klasse.backups.map((s) => h('option', { value: s, selected: s === wahl.stempel }, B.lesbarerStempel(s))))),
    h('label', {}, 'Was ', h('select', { id: 'backup-schueler' }, h('option', { value: '' }, 'die ganze Klasse'),
      Object.keys(klasse.namen).sort((a, c) => klasse.namen[a].localeCompare(klasse.namen[c], 'de')).map((c) => h('option', { value: c }, `${klasse.namen[c]} (${c})`)))),
    h('button', { class: 'haupt', id: 'wiederherstellen', onclick: tue(async () => {
      const stempel = document.getElementById('backup-wahl').value, code = document.getElementById('backup-schueler').value;
      const zeit = B.lesbarerStempel(stempel), ziel = await klassenOrdner(z.schueler, klasse.klasse, jahr), bo = await backupOrdnerVon(klasse.klasse);
      if (code) {
        if (!confirm(`Speicherstand von ${klasse.namen[code]} auf das Backup vom ${zeit} zurücksetzen?`)) return;
        await B.stelleStandWiederHer({ backupOrdner: bo, stempel, code, klassenordner: ziel });
        z.hinweis = `Speicherstand von ${klasse.namen[code]} aus dem Backup vom ${zeit} wiederhergestellt.`;
      } else {
        if (!confirm(`Alle Speicherstände der Klasse ${klasse.klasse} auf das Backup vom ${zeit} zurücksetzen? Was seitdem gelöst wurde, geht verloren.`)) return;
        const r = await B.stelleKlasseWiederHer({ backupOrdner: bo, stempel, klassenordner: ziel });
        if (r.zusatz[SCH.KLASSE_DATEI]) await speichereKlasse(klasse.klasse, JSON.parse(r.zusatz[SCH.KLASSE_DATEI]), jahr);
        z.hinweis = `Klasse ${klasse.klasse} aus dem Backup vom ${zeit} wiederhergestellt: ${r.codes.length} Speicherstände.`;
      }
      z.wiederher = { klasse: klasse.klasse, stempel };
      z.betrieb = null;
    }) }, 'Wiederherstellen'));
}

function protokollKarte() {
  return mitBetrieb((b) => {
    const f = z.protokoll;
    const alle = b.eintraege.filter((e) => !f.klasse || e.klasse === f.klasse || (!e.klasse && f.klasse === '-'));
    const zeilen = (f.nurProbleme ? alle.filter((e) => e.art === 'problem') : alle).slice(0, 200);
    return h('section', { class: 'karte', id: 'protokoll' }, h('h2', {}, 'Betriebsprotokoll'),
      erklaerung('Technische Ereignisse aus allen Speicherständen und Lehrer-Dashboards, ohne Lerndaten.', 'Woher geladen wurde, welche Version, welcher Browser, und was schiefging, etwa GitHub nicht erreichbar, Speichern fehlgeschlagen oder eine von außen veränderte Klassendatei. Die Lehrkräfte sehen davon nur Warnungen, bei denen sie selbst etwas tun können.'),
      h('div', { class: 'reihe' },
        h('label', {}, 'Klasse ', h('select', { id: 'protokoll-klasse', onchange: (ev) => { f.klasse = ev.target.value; male(); } },
          h('option', { value: '' }, 'alle'), b.klassen.map((k) => h('option', { value: k.klasse, selected: f.klasse === k.klasse }, k.klasse)), h('option', { value: '-', selected: f.klasse === '-' }, 'ohne Klasse (Starts der Lehrkräfte)'))),
        h('label', { class: 'schalter' }, h('input', { type: 'checkbox', id: 'protokoll-probleme', checked: f.nurProbleme, onchange: (ev) => { f.nurProbleme = ev.target.checked; male(); } }), ' Nur Probleme'),
        alle.length > 0 && h('button', { class: 'schlicht', id: 'protokoll-export', onclick: () => ladeHerunter(`Mathekingdom_Protokoll_${f.klasse && f.klasse !== '-' ? f.klasse : 'Schule'}_${new Date().toLocaleDateString('sv-SE')}.txt`, P.alsText(alle.map((e) => ({ ...e, wer: e.code ?? e.wer })), f.klasse && f.klasse !== '-' ? f.klasse : null, jetzt()), 'text/plain;charset=utf-8') }, 'Als Textdatei speichern (nur Codes)')),
      h('p', {}, alle.length ? `${alle.length} Einträge, davon ${alle.filter((e) => e.art === 'problem').length} Probleme.` : 'Noch keine Einträge.'),
      zeilen.length > 0 && h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Zeit', 'Klasse', 'Wer', 'Art', 'Ereignis'].map((t) => h('th', {}, t)))),
        h('tbody', {}, zeilen.map((e) => h('tr', { class: e.art === 'problem' ? 'problem' : '' },
          h('td', { style: 'white-space:nowrap' }, kurzeZeit(e.t)), h('td', {}, e.klasse ?? '–'), h('td', { style: 'white-space:nowrap' }, e.wer),
          h('td', { class: e.art === 'problem' ? 'fehlertext' : '' }, P.ART_TEXT[e.art] ?? e.art), h('td', {}, e.text)))))),
      alle.length > zeilen.length && h('p', { class: 'klein' }, `Gezeigt werden die neuesten ${zeilen.length}. Die Textdatei enthält alle.`));
  });
}

// ---------- Aufgaben: Meldungen und Sperren (ADR 0025) ----------
// Die Aufgabe zu einer Kennung aus den mitgelieferten Pools.
function aufgabeZu(kennung) {
  for (const pool of Object.values(window.MK_POOLS ?? {})) { const a = pool.aufgaben.find((x) => x.id === kennung); if (a) return a; }
  return null;
}
async function setzeStatus(kennung, status) {
  let liste = {};
  try { liste = JSON.parse(await z.lehrer.lies(M.STATUS_DATEI)) ?? {}; } catch { /* neu */ }
  liste[kennung] = { status, t: jetzt() };
  await z.lehrer.schreibe(M.STATUS_DATEI, JSON.stringify(liste, null, 1));
}
async function setzeSperre(kennung, an) {
  const liste = new Set(z.v.gesperrt ?? []);
  if (an) liste.add(kennung); else liste.delete(kennung);
  z.v.gesperrt = [...liste].sort();
  await speichereVerzeichnis();
}
function meldungenKarte() {
  return mitBetrieb((b) => {
    const f = (z.meldungsFilter ??= { nurOffen: true });
    const alle = M.sammle(b.meldungen, b.status, z.v.gesperrt ?? []);
    const liste = f.nurOffen ? alle.filter((g) => g.status === 'offen') : alle;
    const kurz = (t) => (t.length > 90 ? `${t.slice(0, 88)} …` : t);
    return h('section', { class: 'karte', id: 'aufgabenmeldungen' }, h('div', { class: 'reihe' }, h('h2', {}, 'Aufgabenmeldungen'), h('span', { class: 'rechts' }, neuLaden())),
      erklaerung('Lehrkräfte melden fehlerhafte Aufgaben; bis die Korrektur da ist, kannst du die Aufgabe sperren.', 'Korrigiert wird die Aufgabe in ihrem Erzeuger; dafür kannst du die Meldungen als Text speichern und weitergeben. Eine gesperrte Aufgabe ersetzen die Schüler durch eine andere desselben Lernziels und Niveaus, Fehlversuche an ihr zählen nicht. Kommt nach „behoben“ eine neue Meldung, ist die Aufgabe wieder offen.'),
      h('div', { class: 'reihe' },
        h('label', { class: 'schalter' }, h('input', { type: 'checkbox', id: 'meldungen-offen', checked: f.nurOffen, onchange: (ev) => { f.nurOffen = ev.target.checked; male(); } }), ' Nur offene'),
        liste.length > 0 && h('button', { class: 'schlicht', id: 'meldungen-export', onclick: () => ladeHerunter(`Mathekingdom_Aufgabenmeldungen_${new Date().toLocaleDateString('sv-SE')}.txt`, M.alsText(liste, aufgabeZu, jetzt()), 'text/plain;charset=utf-8') }, 'Als Textdatei speichern')),
      !liste.length ? h('p', { id: 'meldungen-leer' }, alle.length ? 'Keine offenen Meldungen.' : 'Noch keine Aufgabe gemeldet.')
        : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
          h('thead', {}, h('tr', {}, ['Kennung', 'Aufgabe', 'Gemeldet', 'Stand', 'Gesperrt'].map((t) => h('th', {}, t)))),
          h('tbody', {}, liste.map((g) => {
            const a = aufgabeZu(g.kennung);
            return h('tr', { 'data-meldung': g.kennung }, h('td', {}, h('code', { class: 'kennung' }, g.kennung), imTester(g.kennung)),
              h('td', {}, a ? kurz(a.text.replace(/\{\{\w+\}\}/g, '▢').replace(/\s*\n\s*/g, ' ')) : h('span', { class: 'fehlertext' }, 'nicht im Pool'),
                a && h('div', { class: 'klein' }, `Lösung im Pool: ${M.loesungVon(a)}`),
                h('ul', { class: 'liste klein' }, g.meldungen.map((m) => h('li', {}, `${new Date(m.t).toLocaleDateString('de-DE')}, ${m.kuerzel}${m.klasse ? ` (${m.klasse})` : ''}: ${M.ARTEN[m.art] ?? m.art}${m.satz ? `. ${m.satz}` : ''}`)))),
              h('td', { class: 'zahl' }, String(g.meldungen.length)),
              h('td', {}, h('select', { 'data-status': g.kennung, onchange: tue(async (ev) => { await setzeStatus(g.kennung, ev.target.value); z.betrieb = null; }) },
                Object.entries(M.STATUS).map(([w, t]) => h('option', { value: w, selected: g.status === w }, t)))),
              h('td', {}, h('input', { type: 'checkbox', 'data-sperre': g.kennung, checked: g.gesperrt, onchange: tue(async (ev) => { await setzeSperre(g.kennung, ev.target.checked); }) })));
          })))));
  });
}
// ---------- Auffällige Aufgaben (ADR 0025) ----------
const allePoolAufgaben = () => Object.values(window.MK_POOLS ?? {}).flatMap((p) => p.aufgaben);
// Beschreibung einer Fehlvorstellung aus dem Pool, in dem sie steht (für den Export „Teststunde“, Version 0.54).
const fehlvorstellungZu = (id) => Object.values(window.MK_POOLS ?? {}).map((p) => p.fehlvorstellungen?.[id]).find(Boolean) ?? null;
const alleStaendeVon = (b) => echteKlassen(b).flatMap((k) => k.standListe ?? []);
function auffaelligeVon(b) { return (b.auffaellig ??= ST.auffaelligeAufgaben(alleStaendeVon(b), allePoolAufgaben())); }
function auffaelligKarte() {
  return mitBetrieb((b) => {
    const liste = auffaelligeVon(b), gesperrt = new Set(z.v.gesperrt ?? []);
    const kurz = (t) => (t.length > 90 ? `${t.slice(0, 88)} …` : t);
    return h('section', { class: 'karte', id: 'auffaellig' }, h('div', { class: 'reihe' }, h('h2', {}, `Auffällige Aufgaben (${liste.length})`), h('span', { class: 'rechts' }, neuLaden())),
      erklaerung('Aufgaben, die über alle Klassen an ihren Zahlen auffallen, ohne Namen. Auffällig heißt nicht fehlerhaft.', `Auffällig ist eine Aufgabe, wenn viele dieselbe falsche Antwort geben, die nicht als typischer Fehler hinterlegt ist (vielleicht stimmt die Lösung im Pool nicht), wenn sie viel seltener gelöst wird als die übrigen Aufgaben desselben Lernziels und Niveaus, oder wenn sie oft abgebrochen wird. Beurteilt wird erst ab ${ST.MINDESTENS} Bearbeitungen von mindestens ${ST.MIN_SCHUELER} Schülern. Sieh dir die Aufgabe an und sperre sie, wenn sie nicht stimmt.`),
      !liste.length ? h('p', { id: 'auffaellig-leer' }, 'Keine Aufgabe fällt auf.')
        : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
          h('thead', {}, h('tr', {}, ['Kennung', 'Aufgabe', 'Bearbeitet', 'Gelöst', 'Warum auffällig', 'Gesperrt'].map((t) => h('th', {}, t)))),
          h('tbody', {}, liste.map((x) => {
            const a = aufgabeZu(x.aufgabe);
            return h('tr', { 'data-auffaellig': x.aufgabe }, h('td', {}, h('code', { class: 'kennung' }, x.aufgabe), h('div', { class: 'klein' }, FORMAT_NAMEN[x.format] ?? x.format), imTester(x.aufgabe)),
              h('td', {}, a ? kurz(a.text.replace(/\{\{\w+\}\}/g, '▢').replace(/\s*\n\s*/g, ' ')) : '', a && h('div', { class: 'klein' }, `Lösung im Pool: ${M.loesungVon(a)}`)),
              h('td', { class: 'zahl' }, `${x.bearbeitet} (${x.schueler} Schüler)`), h('td', { class: 'zahl' }, prozent(x.quote)),
              h('td', {}, h('ul', { class: 'liste klein' }, x.gruende.map((g) => h('li', {}, g)))),
              h('td', {}, h('input', { type: 'checkbox', 'data-sperre-auffaellig': x.aufgabe, checked: gesperrt.has(x.aufgabe), onchange: tue(async (ev) => { await setzeSperre(x.aufgabe, ev.target.checked); }) })));
          })))));
  });
}
// ---------- Teststunde: Feedbackfragen und Aufgabenanalyse (ADR 0042) ----------
// Gemeinsamer Filter für Feedback, Aufgabenanalyse und Export: welche Klassen, welcher Tag.
// Version 0.59: Nach dem Auslesen wird nichts gelöscht. Stattdessen filtern „seit dem letzten Export“ und „ab Version“.
const heuteTag = () => L.tagVon(new Date().toISOString());
const EXPORT_DATEI = 'mathekingdom-letzter-export.json';
function analyseFilter(b) {
  const f = (z.analyse ??= { klasse: '', zeitraum: 'heute', datum: heuteTag(), abVersion: '' });
  if (f.zeitraum === 'export' && !z.letzterExport) f.zeitraum = 'alles';
  const klassen = f.klasse ? b.klassen.filter((k) => k.klasse === f.klasse) : echteKlassen(b);
  const zeitraum = f.zeitraum === 'alles' ? {} : f.zeitraum === 'export' ? { seit: z.letzterExport } : { tag: f.zeitraum === 'heute' ? heuteTag() : f.datum };
  if (f.abVersion) zeitraum.abVersion = f.abVersion;
  const datum = (tag) => new Date(`${tag}T12:00:00`).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const wann = zeitraum.tag ? `${f.zeitraum === 'heute' ? 'heute, ' : ''}${datum(zeitraum.tag)}` : zeitraum.seit ? `seit dem letzten Export (${new Date(zeitraum.seit).toLocaleString('de-DE')})` : 'das ganze Schuljahr';
  return { f, klassen, zeitraum, klassenText: f.klasse ? `Klasse ${f.klasse}${b.klassen.find((k) => k.klasse === f.klasse)?.test ? ' (Testklasse)' : ''}` : 'alle Klassen außer Testklassen',
    zeitraumText: `${wann}${f.abVersion ? `, nur Schüler-Dashboard ab Version ${f.abVersion}` : ''}` };
}
function teststundeKarte() {
  return mitBetrieb((b) => {
    const { f, klassen, zeitraum, klassenText, zeitraumText } = analyseFilter(b);
    const neu = () => male();
    const versionen = AN.vorkommendeVersionen(echteKlassen(b).concat(b.klassen.filter((k) => k.test)).map((k) => ({ klasse: k.klasse, staende: k.standListe })));
    const exportieren = tue(async () => {
      const analyse = AN.aufgabenanalyse(klassen.map((k) => ({ klasse: k.klasse, staende: k.standListe })), allePoolAufgaben(), zeitraum);
      const feedback = AN.feedbackAuswertung(klassen.map((k) => ({ klasse: k.klasse, staende: k.standListe })), zeitraum, allePoolAufgaben());
      const text = AN.teststundeMarkdown({ klassen: klassenText, zeitraum: zeitraumText, version: versionstext(), erstellt: new Date().toLocaleString('de-DE') }, analyse, feedback, aufgabeZu, fehlvorstellungZu);
      ladeHerunter(`Mathekingdom_Teststunde_${f.klasse || 'alle'}_${zeitraum.tag ?? (zeitraum.seit ? 'seit-export' : 'schuljahr')}${f.abVersion ? `_ab-${f.abVersion}` : ''}.md`, text, 'text/markdown;charset=utf-8');
      z.letzterExport = new Date().toISOString();
      try { await z.persoenlich.schreibe(EXPORT_DATEI, JSON.stringify({ t: z.letzterExport })); } catch { /* der Export selbst hat geklappt */ }
      z.hinweis = 'Teststunde exportiert. Die Datei enthält keine Namen und keine Schülercodes; du kannst sie so bei Claude hochladen. Gelöscht wird nichts: Mit „seit dem letzten Export“ siehst du beim nächsten Mal nur das Neue.';
    });
    // Fester Filter in der Leiste des Bereichs Teststunden (Version 0.121, ADR 0103): gilt für alle Unterseiten.
    return h('div', { class: 'teststunde-filter', id: 'teststunde', title: 'Feedback, Aufgabenanalyse und Export zeigen genau diese Stunde. Nach dem Export wird nichts gelöscht; „seit dem letzten Export“ zeigt nur, was danach dazukam.' },
      h('div', { class: 'reihe' },
        h('label', {}, 'Klasse ', h('select', { id: 'analyse-klasse', onchange: (e) => { f.klasse = e.target.value; neu(); } },
          h('option', { value: '', selected: !f.klasse }, 'alle Klassen außer Testklassen'),
          b.klassen.map((k) => h('option', { value: k.klasse, selected: f.klasse === k.klasse }, `${k.klasse}${k.test ? ' (Testklasse)' : ''}`)))),
        h('label', {}, 'Zeitraum ', h('select', { id: 'analyse-zeitraum', onchange: (e) => { f.zeitraum = e.target.value; neu(); } },
          [['heute', 'heute'], ['tag', 'ein Tag'], ...(z.letzterExport ? [['export', 'seit dem letzten Export']] : []), ['alles', 'ganzes Schuljahr']].map(([w, t]) => h('option', { value: w, selected: f.zeitraum === w }, t)))),
        f.zeitraum === 'tag' && h('input', { type: 'date', id: 'analyse-datum', value: f.datum, onchange: (e) => { f.datum = e.target.value || heuteTag(); neu(); } }),
        h('label', {}, 'Version ', h('select', { id: 'analyse-version', onchange: (e) => { f.abVersion = e.target.value; neu(); } },
          h('option', { value: '', selected: !f.abVersion }, 'alle Versionen'),
          versionen.map((ver) => h('option', { value: ver, selected: f.abVersion === ver }, `ab ${ver}`)))),
        h('button', { class: 'haupt', id: 'teststunde-export', onclick: exportieren }, 'Teststunde exportieren'), neuLaden()),
      h('div', { class: 'klein gezeigt' }, `Gezeigt: ${klassenText}, ${zeitraumText}. Der Export enthält Aufgabenanalyse und Feedback als eine Datei für Claude, ohne Namen und Schülercodes.`));
  }, true);
}
// Feedbackabfrage einer Klasse ein- und ausschalten (auf der Klassenseite und unter Teststunden › Feedback).
const stelleFeedback = (k, neu) => tue(async () => {
  const daten = await ladeKlasse(k.klasse);
  if (!daten) throw new Error(`Die Klasse ${k.klasse} ließ sich nicht lesen.`);
  const alt = daten.einst.feedback ?? { an: false, alle: L.FEEDBACK_STANDARD };
  daten.einst.feedback = { ...alt, ...neu };
  await speichereKlasse(k.klasse, daten);
  k.feedback = daten.einst.feedback;
  z.hinweis = `Feedbackfragen in Klasse ${k.klasse}: ${daten.einst.feedback.an ? `an, nach jeder ${daten.einst.feedback.alle}. Aufgabe` : 'aus'}.`;
});
const feedbackSchalter = (k) => [
  h('label', { class: 'schalter' }, h('input', { type: 'checkbox', 'data-feedback-an': k.klasse, checked: Boolean(k.feedback?.an), onchange: (e) => stelleFeedback(k, { an: e.target.checked })() }), ' an, nach jeder '),
  h('select', { 'data-feedback-alle': k.klasse, disabled: !k.feedback?.an, onchange: (e) => stelleFeedback(k, { alle: Number(e.target.value) })() },
    L.FEEDBACK_ABSTAENDE.map((n) => h('option', { value: n, selected: (k.feedback?.alle ?? L.FEEDBACK_STANDARD) === n }, `${n}.`))), ' Aufgabe'];
function feedbackKarte() {
  return mitBetrieb((b) => {
    const { klassen, zeitraum } = analyseFilter(b);
    const fb = AN.feedbackAuswertung(klassen.map((k) => ({ klasse: k.klasse, staende: k.standListe })), zeitraum);
    const balken = (zahlen) => {
      const summe = zahlen[0] + zahlen[1];
      return h('div', { class: 'fb-balken', 'aria-hidden': 'true' }, h('span', { class: 'eins', style: `width:${summe ? (100 * zahlen[0]) / summe : 0}%` }), h('span', { class: 'zwei', style: `width:${summe ? (100 * zahlen[1]) / summe : 0}%` }));
    };
    return h('section', { class: 'karte', id: 'feedback' }, h('h2', {}, 'Feedback der Schüler'),
      erklaerung('Nach jeder n-ten Aufgabe eine kurze Frage mit zwei Antworten; die Antworten siehst nur du, ohne Namen.', 'Nie mitten in einer Aufgabe, im Rückblick oder im Einstiegscheck. Der Schüler muss antworten, bekommt dafür aber nichts. Die Fragen kommen reihum.'),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle', id: 'feedback-einstellung' },
        h('thead', {}, h('tr', {}, ['Klasse', 'Abfrage', 'Nach jeder'].map((t) => h('th', {}, t)))),
        h('tbody', {}, b.klassen.map((k) => h('tr', { 'data-feedback-klasse': k.klasse }, h('td', {}, `${k.klasse}${k.test ? ' (Testklasse)' : ''}`),
          h('td', {}, h('label', { class: 'schalter' }, h('input', { type: 'checkbox', 'data-feedback-an': k.klasse, checked: Boolean(k.feedback?.an), onchange: (e) => stelleFeedback(k, { an: e.target.checked })() }), ' an')),
          h('td', {}, h('select', { 'data-feedback-alle': k.klasse, disabled: !k.feedback?.an, onchange: (e) => stelleFeedback(k, { alle: Number(e.target.value) })() },
            L.FEEDBACK_ABSTAENDE.map((n) => h('option', { value: n, selected: (k.feedback?.alle ?? L.FEEDBACK_STANDARD) === n }, `${n}. Aufgabe`))))))))),
      h('h3', {}, `Antworten (${fb.antworten})`),
      !fb.antworten ? h('p', { class: 'klein', id: 'feedback-leer' }, 'Im gewählten Zeitraum gibt es noch keine Antworten.')
        : h('table', { class: 'tabelle', id: 'feedback-antworten' },
          h('thead', {}, h('tr', {}, ['Frage', 'Antworten', ''].map((t) => h('th', {}, t)))),
          h('tbody', {}, fb.fragen.filter((x) => x.zahlen[0] + x.zahlen[1]).map((x) => h('tr', { 'data-frage': x.id }, h('td', {}, x.text),
            h('td', { class: 'zahl' }, `${x.antworten[0]} ${x.zahlen[0]} · ${x.antworten[1]} ${x.zahlen[1]}`), h('td', {}, balken(x.zahlen)))))));
  });
}
function aufgabenanalyseKarte() {
  return mitBetrieb((b) => {
    const { klassen, zeitraum } = analyseFilter(b);
    const an = AN.aufgabenanalyse(klassen.map((k) => ({ klasse: k.klasse, staende: k.standListe })), allePoolAufgaben(), zeitraum);
    const alle = Boolean(z.analyseAlle), zeilen = alle ? an.zeilen : an.zeilen.slice(0, 25);
    const p = (x) => (x == null ? '–' : `${Math.round(x * 100)} %`), s = (x) => (x == null ? '–' : `${Math.round(x)} s`);
    const kurz = (t) => { const x = t.replace(/\{\{\w+\}\}/g, '▢').replace(/\s*\n\s*/g, ' '); return x.length > 80 ? `${x.slice(0, 78)} …` : x; };
    return h('section', { class: 'karte', id: 'aufgabenanalyse' }, h('h2', {}, `Aufgabenanalyse (${an.zeilen.length} Aufgaben, ${an.auffaellig} auffällig)`),
      erklaerung(`Jede Aufgabe der gezeigten Stunde, ohne Namen: ${an.aktiv} von ${an.schueler} Schülern haben gearbeitet, ${an.bearbeitungen} Bearbeitungen.`, `Auffällig ist eine Aufgabe ab ${AN.MIN_BEARBEITUNGEN} Bearbeitungen von mindestens ${AN.MIN_SCHUELER} verschiedenen Schülern, wenn sie mindestens doppelt so lange dauert wie die übrigen Aufgaben ihres Lernziels und Niveaus, wenn sie deutlich seltener gelöst wird, wenn sie oft abgebrochen wird oder im Feedback oft „zu schwer“, „Text nicht verstanden“, „Eingeben hat nicht geklappt“ oder „Bild schlecht zu erkennen“ heißt.`),
      !an.zeilen.length ? h('p', { id: 'analyse-leer' }, 'Im gewählten Zeitraum wurde keine Aufgabe bearbeitet.')
        : h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
          h('thead', {}, h('tr', {}, ['Kennung', 'Aufgabe', 'Bearbeitet', 'Gelöst', '1. Versuch', 'Dauer', 'Vergleich', 'Hilfen', 'Abbrüche', 'Zu schwer', 'Auffällig'].map((t) => h('th', {}, t)))),
          h('tbody', {}, zeilen.map((x) => {
            const a = aufgabeZu(x.aufgabe);
            return h('tr', { 'data-analyse': x.aufgabe, class: x.gruende.length ? 'auffaellig' : '' }, h('td', {}, h('code', { class: 'kennung' }, x.aufgabe), imTester(x.aufgabe)),
              h('td', {}, a ? kurz(a.text) : '', x.falsch[0] && h('div', { class: 'klein' }, `Häufigste falsche Antwort: „${x.falsch[0][0]}“ (${x.falsch[0][1]})`)),
              h('td', { class: 'zahl' }, `${x.bearbeitet} (${x.schueler})`), h('td', { class: 'zahl' }, p(x.quote)), h('td', { class: 'zahl' }, p(x.ersterVersuch)),
              h('td', { class: 'zahl' }, s(x.dauer)), h('td', { class: 'zahl' }, s(x.vergleichDauer)), h('td', { class: 'zahl' }, x.hilfen == null ? '–' : x.hilfen.toFixed(1)),
              h('td', { class: 'zahl' }, String(x.abbrueche)), h('td', { class: 'zahl' }, x.zuSchwer.ja + x.zuSchwer.nein ? `${x.zuSchwer.ja} von ${x.zuSchwer.ja + x.zuSchwer.nein}` : '–'),
              h('td', {}, x.gruende.length ? h('ul', { class: 'liste klein' }, x.gruende.map((g) => h('li', {}, g))) : ''));
          })))),
      an.zeilen.length > 25 && h('button', { class: 'schlicht', id: 'analyse-alle', onclick: () => { z.analyseAlle = !alle; male(); } }, alle ? 'Nur die ersten 25 zeigen' : `Alle ${an.zeilen.length} Aufgaben zeigen`));
  });
}
function typenKarte() {
  return mitBetrieb((b) => {
    const typen = ST.jeAufgabentyp(alleStaendeVon(b), allePoolAufgaben(), auffaelligeVon(b), FORMAT_NAMEN);
    return h('section', { class: 'karte', id: 'aufgabentypen' }, h('h2', {}, 'Je Aufgabentyp'),
      erklaerung('Wie die Aufgabenformate im ganzen Schuljahr laufen.', 'Eine hohe Abbruchquote bei einem Format deutet eher auf ein Problem mit der Bedienung als mit einzelnen Aufgaben.'),
      h('div', { class: 'rollbar' }, h('table', { class: 'tabelle' },
        h('thead', {}, h('tr', {}, ['Aufgabentyp', 'Im Pool', 'Genutzt', 'Bearbeitungen', 'Gelöst', 'Abgebrochen', 'Auffällig'].map((t) => h('th', {}, t)))),
        h('tbody', {}, typen.map((t) => h('tr', { 'data-typ': t.format }, h('td', {}, t.name), h('td', { class: 'zahl' }, String(t.imPool)), h('td', { class: 'zahl' }, String(t.genutzt)),
          h('td', { class: 'zahl' }, String(t.bearbeitet)), h('td', { class: 'zahl' }, prozent(t.quote)),
          h('td', { class: `zahl${(t.abbruchquote ?? 0) >= 0.2 ? ' fehlertext' : ''}` }, prozent(t.abbruchquote)), h('td', { class: 'zahl' }, String(t.auffaellig))))))));
  });
}
function sperrenKarte() {
  const liste = z.v.gesperrt ?? [];
  const eingabe = h('input', { id: 'sperre-kennung', type: 'text', size: 18, placeholder: 'z. B. 5.3.1-K1-F-01' });
  return h('section', { class: 'karte', id: 'gesperrt' }, h('h2', {}, `Gesperrte Aufgaben (${liste.length})`),
    liste.length ? h('ul', { class: 'klassenliste' }, liste.map((k) => h('li', {}, h('code', { class: 'kennung' }, k), h('span', { class: 'klein' }, aufgabeZu(k)?.lernziel ?? 'nicht im Pool'),
      h('button', { class: 'schlicht', 'data-entsperren': k, onclick: tue(async () => { await setzeSperre(k, false); z.hinweis = `Aufgabe ${k} ist wieder frei.`; }) }, 'Wieder freigeben'))))
      : h('p', { class: 'klein' }, 'Keine Aufgabe gesperrt.'),
    h('div', { class: 'reihe' }, eingabe, h('button', { class: 'schlicht', id: 'sperren', onclick: tue(async () => {
      const k = eingabe.value.trim();
      if (!aufgabeZu(k)) throw new Error(`Die Kennung ${k || '(leer)'} steht nicht im Aufgabenpool.`);
      await setzeSperre(k, true);
      z.hinweis = `Aufgabe ${k} ist gesperrt. Die Schüler bekommen sie ab der nächsten Anmeldung nicht mehr.`;
    }) }, 'Aufgabe sperren')));
}

// ---------- Testklassen (ADR 0028) ----------
const testApi = { z, tue, male: () => male(), erklaerung, ladeKlasse, speichereKlasse, klassenOrdner, speichereVerzeichnis, alleCodes, drucke,
  klassenKopf, namenKarte, klassenBetrieb, gefahrKlasse };

// ---------- Aufgabentester (0.37) ----------
const testerApi = { z, tue, male: () => male(), jetzt, ladeHerunter, setzeSperre, erklaerung, formatName: (f) => FORMAT_NAMEN[f] ?? f,
  zurueck: (ziel) => { geheZu(ziel.tab, ziel.seite); male(); } };
// „Im Tester öffnen“ (ADR 0103): von Meldungen, Auffälligen und der Aufgabenanalyse direkt zur Aufgabe im Aufgabentester.
const imTester = (kennung) => aufgabeZu(kennung) && h('button', { class: 'schlicht klein-knopf', 'data-im-tester': kennung, onclick: () => {
  const titel = { meldungen: 'Meldungen', auffaellig: 'Auffällige', analyse: 'Aufgabenanalyse' };
  const seite = seiteVon(bereiche().find((b) => b.id === z.tab));
  zeigeImTester(z, kennung, { tab: z.tab, seite, titel: titel[seite] ?? 'zurück' });
  geheZu('aufgaben', 'tester'); male(); window.scrollTo?.(0, 0);
} }, 'Im Tester öffnen');

// ---------- Rahmen ----------
// Sechs Bereiche nach Häufigkeit, jeder mit Unterseiten in einer festen Leiste (Version 0.121, ADR 0103, ersetzt die
// fünf Bereiche aus ADR 0025). Aufgeklappt wird im Administrator-Dashboard nichts mehr.
const zahlen = () => {
  const b = z.betrieb;
  if (!b) return {};
  return { meldungen: offeneMeldungen(b).length, auffaellig: offeneAuffaellige(b).length, probleme: problemeWoche(b).length,
    backups: echteKlassen(b).filter((k) => k.staende && backupAlt(k)).length };
};
const testklassenDesJahres = () => Object.keys(z.v.klassen[z.jahr] ?? {}).filter((k) => z.v.klassen[z.jahr][k].test);
function bereiche() {
  const n = zahlen();
  return [
    { id: 'uebersicht', titel: 'Übersicht', seiten: [] },
    { id: 'aufgaben', titel: 'Aufgaben', zahl: (n.meldungen ?? 0) + (n.auffaellig ?? 0), seiten: [
      ['meldungen', 'Meldungen', n.meldungen, () => meldungenKarte()],
      ['auffaellig', 'Auffällige', n.auffaellig, () => auffaelligKarte()],
      ['tester', 'Aufgabentester', 0, () => aufgabentesterKarte(testerApi)],
      ['gesperrt', 'Gesperrte', -(z.v.gesperrt ?? []).length, () => sperrenKarte()]] },
    { id: 'teststunden', titel: 'Teststunden', seiten: [
      ['analyse', 'Aufgabenanalyse', 0, () => aufgabenanalyseKarte()],
      ['feedback', 'Feedback', 0, () => feedbackKarte()],
      ['typen', 'Je Aufgabentyp', 0, () => typenKarte()],
      ['testklassen', 'Testklassen', -testklassenDesJahres().length, () => testklassenKarte(testApi)]] },
    { id: 'klassen', titel: 'Klassen', seiten: [
      ['klassen', 'Klassen', -klassenDesJahres().length, () => klassenSeiteBereich()],
      ['lehrkraefte', 'Lehrkräfte', -Object.keys(z.v.lehrkraefte).length, () => lehrkraefte()],
      ['aufgeloest', 'Aufgelöste', 0, () => aufgeloesteKarte()]] },
    { id: 'betrieb', titel: 'Betrieb', zahl: n.probleme ?? 0, seiten: [
      ['nutzung', 'Nutzung', 0, () => nutzungKarte()],
      ['backups', 'Backups', n.backups, () => backupKarte()],
      ['protokoll', 'Protokoll', n.probleme, () => protokollKarte()]] },
    { id: 'schule', titel: 'Schule', seiten: [
      ['schuljahr', 'Schuljahr', 0, () => [schuljahrKarte(), uebernahmeKarte()]],
      ['startdateien', 'Startdateien und Pfade', 0, () => startdateien()],
      ['schluessel', 'Schlüssel', 0, () => schluesselKarte()]] },
  ];
}
// Positive Zahl: braucht Aufmerksamkeit (rot). Negative Zahl: nur ein Bestand (grau).
const zaehler = (n) => (n ? h('span', { class: `zaehler${n < 0 ? ' ruhig' : ''}` }, String(Math.abs(n))) : null);
function geheZu(tab, seite) {
  if (tab !== z.tab && tab !== 'schule') z.betrieb = null;
  z.tab = tab;
  if (seite) (z.seiten ??= {})[tab] = seite;
  z.hinweis = null;
}
const seiteVon = (b) => (z.seiten ??= {})[b.id] ?? b.seiten[0]?.[0];
// Das Suchfeld „Was willst du tun?“ (ADR 0103): findet jede Handlung und springt zur Unterseite.
const SUCHE = [
  ['Schüler hinzufügen, Codes erzeugen', 'klassen', 'klassen'], ['Neue PIN vergeben', 'klassen', 'klassen'], ['Code-Kärtchen drucken', 'klassen', 'klassen'],
  ['Münzen schicken', 'klassen', 'klassen'], ['Schüler in andere Klasse (Klassenwechsel)', 'klassen', 'klassen'], ['Schüler entfernen oder löschen', 'klassen', 'klassen'],
  ['Klasse anlegen', 'klassen', 'klassen'], ['Lehrkraft einer Klasse zuordnen', 'klassen', 'klassen'], ['Klasse auflösen', 'klassen', 'klassen'],
  ['Backup wiederherstellen', 'klassen', 'klassen'], ['Aufgelöste Klasse aufnehmen oder Daten löschen', 'klassen', 'aufgeloest'],
  ['Lehrkraft anlegen', 'klassen', 'lehrkraefte'], ['Lehrkraft löschen', 'klassen', 'lehrkraefte'], ['Startdatei einer Lehrkraft', 'klassen', 'lehrkraefte'], ['Einblick in alle Klassen', 'klassen', 'lehrkraefte'],
  ['Aufgabenmeldungen bearbeiten', 'aufgaben', 'meldungen'], ['Auffällige Aufgaben', 'aufgaben', 'auffaellig'], ['Aufgabentester', 'aufgaben', 'tester'],
  ['Aufgabe sperren oder freigeben', 'aufgaben', 'gesperrt'], ['Teststunde exportieren', 'teststunden', 'analyse'], ['Aufgabenanalyse', 'teststunden', 'analyse'],
  ['Feedbackfragen ein- und ausschalten', 'teststunden', 'feedback'], ['Je Aufgabentyp', 'teststunden', 'typen'], ['Testklasse anlegen, Simulation starten', 'teststunden', 'testklassen'],
  ['Nutzungsstatistik', 'betrieb', 'nutzung'], ['Backup jetzt sichern', 'betrieb', 'backups'], ['Betriebsprotokoll', 'betrieb', 'protokoll'],
  ['Neues Schuljahr anlegen', 'schule', 'schuljahr'], ['Schuljahreswechsel', 'schule', 'schuljahr'], ['Startdatei für die Schüler', 'schule', 'startdateien'],
  ['Pfade der Laufwerke', 'schule', 'startdateien'], ['Administrator-Schlüssel sichern', 'schule', 'schluessel'],
];
function suchfeld() {
  const finde = (text) => {
    const t = text.trim().toLowerCase();
    if (!t) return null;
    return SUCHE.find(([w]) => w.toLowerCase() === t) ?? SUCHE.find(([w]) => w.toLowerCase().includes(t)) ?? SUCHE.find(([w]) => t.split(/\s+/).every((x) => w.toLowerCase().includes(x)));
  };
  const springe = (ev) => {
    const treffer = finde(ev.target.value);
    if (!treffer) { if (ev.type === 'keydown') z.hinweis = `Zu „${ev.target.value}“ gibt es nichts. Versuche etwa „PIN“, „Backup“ oder „Startdatei“.`; else return; }
    else { geheZu(treffer[1], treffer[2]); z.hinweis = null; }
    ev.target.value = '';
    male(); window.scrollTo?.(0, 0);
  };
  return h('span', { class: 'suche' },
    h('input', { id: 'suche', type: 'search', list: 'suche-liste', placeholder: 'Was willst du tun? z. B. PIN, Backup, Startdatei', 'aria-label': 'Was willst du tun?', autocomplete: 'off',
      onchange: springe, onkeydown: (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); springe(ev); } } }),
    h('datalist', { id: 'suche-liste' }, SUCHE.map(([w]) => h('option', { value: w }))));
}
function kopfleiste() {
  const v = z.v, anderes = v && z.jahr !== v.schuljahr;
  return h('div', { class: 'oben' },
    h('header', { class: `kopf${anderes ? ' anderes-jahr' : ''}` }, h('strong', {}, 'Mathekingdom'), h('span', {}, 'Administrator'),
      v && h('label', { class: 'pille schuljahr', title: 'Welches Schuljahr du ansiehst und bearbeitest' }, 'Schuljahr ',
        h('select', { id: 'schuljahr-wahl', onchange: (ev) => { z.jahr = ev.target.value; z.klasse = null; z.uebernahme = null; z.hinweis = null; male(); } },
          [...v.schuljahre].sort().reverse().map((j) => h('option', { value: j, selected: j === z.jahr }, `${j}${j === v.schuljahr ? ' (aktuell)' : ''}`)))),
      anderes && h('span', { class: 'demo', id: 'anderes-jahr' }, `Du bearbeitest ${z.jahr}; aktuell ist ${v.schuljahr}.`),
      v && suchfeld(),
      h('span', { class: 'luecke' }),
      v && z.laufwerke && laufwerkSchild(z.laufwerke, { offen: z.laufwerkPanel, umschalten: () => { z.laufwerkPanel = !z.laufwerkPanel; male(); }, waehle: andererOrdner })),
    v && leisten());
}
function leisten() {
  const alle = bereiche(), b = alle.find((x) => x.id === z.tab) ?? alle[0], seite = seiteVon(b);
  return [
    h('nav', { class: 'tabs bereiche', 'aria-label': 'Bereiche' }, alle.map((x) => h('button', { class: x.id === b.id ? 'aktiv' : '', 'data-tab': x.id,
      onclick: () => { geheZu(x.id); male(); window.scrollTo?.(0, 0); } }, x.titel, zaehler(x.zahl)))),
    b.seiten.length > 0 && h('nav', { class: 'unterseiten', 'aria-label': `Unterseiten von ${b.titel}` },
      b.seiten.map(([id, titel, n]) => h('button', { class: id === seite ? 'aktiv' : '', 'data-seite': id, 'aria-current': id === seite ? 'page' : null,
        onclick: () => { (z.seiten ??= {})[b.id] = id; z.hinweis = null; male(); window.scrollTo?.(0, 0); } }, titel, zaehler(n))),
      b.id === 'teststunden' && ['analyse', 'feedback'].includes(seite) && teststundeKarte()),
  ];
}
function hauptansicht() {
  const b = bereiche().find((x) => x.id === z.tab) ?? bereiche()[0];
  if (!b.seiten.length) return uebersichtKarte();
  const seite = b.seiten.find(([id]) => id === seiteVon(b)) ?? b.seiten[0];
  return seite[3]();
}
// Beim Neuzeichnen (etwa wenn die Klassenordner fertig gelesen sind) bleiben Eingaben in Textfeldern und der Fokus erhalten.
function merkeEingaben() {
  const werte = [...wurzel.querySelectorAll('input[id]:not([type=checkbox]):not([type=radio]), textarea[id]')].filter((e) => e.value && e.value !== e.defaultValue).map((e) => [e.id, e.value]);
  return { werte, fokus: document.activeElement?.id || null };
}
function stelleEingabenHer({ werte, fokus }) {
  for (const [id, wert] of werte) { const e = document.getElementById(id); if (e && !e.value) e.value = wert; }
  if (fokus) document.getElementById(fokus)?.focus?.();
}
function male(behalten = true) {
  const gemerkt = behalten && wurzel.firstChild ? merkeEingaben() : null;
  wurzel.replaceChildren(...[
    kopfleiste(),
    z.fehler && h('div', { class: 'meldung fehler', role: 'alert' }, z.fehler),
    z.hinweis && h('div', { class: 'meldung warnung', id: 'hinweis' }, z.hinweis),
    h('main', { class: z.v ? `admin bereich-${z.tab}${z.tab === 'aufgaben' && z.seiten?.aufgaben === 'tester' ? ' breit' : ''}` : '' }, z.v ? hauptansicht() : start()),
    h('footer', { class: 'fuss' }, versionsHinweis('lehrkraft')),
  ].filter(Boolean));
  if (gemerkt) stelleEingabenHer(gemerkt);
  verlauf.merke();
}
// ---------- Browser-Zurück (Version 0.123, ADR 0104) ----------
// Bereich, Unterseite und gewählte Klasse sind Einträge im Browser-Verlauf; Zurück und Vor blättern darin.
// Der erste Eintrag ist die Übersicht; ein Zurück darüber hinaus fragt Chrome „Seite verlassen?“.
let verlauf = { merke() {} };
const adminStand = () => (z.v ? { tab: z.tab, seiten: { ...z.seiten }, klasse: z.klasse ?? null } : null);
function geheZuStand(s) {
  if (!z.v) return;
  geheZu(s?.tab ?? 'uebersicht');
  z.seiten = { ...(s?.seiten ?? z.seiten) };
  if (s && s.klasse !== undefined) { z.klasse = s.klasse; z.gabe = null; z.wechsel = null; }
  male();
  window.scrollTo?.(0, 0);
}

const ADMIN_STIL = `
#mathekingdom-lehrer .oben .unterseiten { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; background: #faf8f3; border-bottom: 1px solid var(--rand); padding: 6px 18px; }
#mathekingdom-lehrer .unterseiten > button { background: transparent; border: 1px solid transparent; border-radius: 99px; padding: 5px 14px; min-height: 34px; color: var(--nacht); font-weight: 600; }
#mathekingdom-lehrer .unterseiten > button:hover { background: #f0ebdd; }
#mathekingdom-lehrer .unterseiten > button.aktiv { background: #fff3cc; border-color: var(--nacht); }
#mathekingdom-lehrer .zaehler { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px; margin-left: 6px; border-radius: 99px; background: var(--schlecht); color: #fff; font-size: .72rem; font-weight: 700; vertical-align: 1px; }
#mathekingdom-lehrer .zaehler.ruhig { background: #e4dfd2; color: var(--tinte); }
#mathekingdom-lehrer .kopf.anderes-jahr { background: #6b4300; }
#mathekingdom-lehrer .kopf .pille.schuljahr { display: inline-flex; align-items: center; gap: 6px; color: #ffe08a; font-weight: 600; }
#mathekingdom-lehrer .kopf .pille.schuljahr select { font: inherit; font-weight: 600; border: 0; border-radius: 6px; padding: 2px 6px; color: var(--nacht); background: #fff; }
#mathekingdom-lehrer .kopf .suche { flex: 0 1 380px; min-width: 180px; }
#mathekingdom-lehrer .kopf .suche input { width: 100%; box-sizing: border-box; border: 0; border-radius: 8px; padding: 7px 10px; font: inherit; font-size: .92rem; }
#mathekingdom-lehrer .teststunde-filter { flex-basis: 100%; display: flex; flex-direction: column; gap: 2px; padding-top: 4px; border-top: 1px solid #ece8dd; }
#mathekingdom-lehrer .teststunde-filter .reihe { gap: 8px; }
#mathekingdom-lehrer .teststunde-filter .gezeigt { color: var(--grau); }
#mathekingdom-lehrer main.admin { max-width: 1400px; }
#mathekingdom-lehrer main.admin.breit { max-width: none; }
#mathekingdom-lehrer .seitenliste.klassenwahl #neue-testklasse { margin-top: 8px; text-align: center; border: 0; border-radius: 8px; background: var(--nacht); color: #fff; }
#mathekingdom-lehrer .simulation { border-left: 4px solid #c9c2b2; }
#mathekingdom-lehrer .simulation.laeuft { border-left-color: var(--gut); background: #f4faf3; }
#mathekingdom-lehrer .simulation h3 { margin: 0; }
#mathekingdom-lehrer .klein-knopf { display: block; margin-top: 4px; padding: 2px 8px; font-size: .8rem; white-space: nowrap; }
#mathekingdom-lehrer main.admin > section > h2:first-child, #mathekingdom-lehrer #uebersicht > .reihe h2 { margin: 0; }
#mathekingdom-lehrer .kacheln { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 12px 0 14px; }
#mathekingdom-lehrer .kachel { background: var(--karte); border: 1px solid #e3c46a; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
#mathekingdom-lehrer .kachel.ok { background: #f7f6f2; border-color: var(--rand); }
#mathekingdom-lehrer .kachel-titel { font-weight: 600; font-size: .92rem; color: var(--nacht); }
#mathekingdom-lehrer .kachel-zahl { font-size: 1.9rem; font-weight: 700; color: var(--nacht); line-height: 1.15; }
#mathekingdom-lehrer .kachel.ok .kachel-zahl { color: #7d8595; }
#mathekingdom-lehrer .kachel button { margin-top: 8px; }
#mathekingdom-lehrer .fortschritt { height: 10px; background: #eee9de; border-radius: 99px; overflow: hidden; margin-top: 8px; }
#mathekingdom-lehrer .fortschritt span { display: block; height: 100%; background: var(--gold); }
#mathekingdom-lehrer .klassen-raster { display: grid; grid-template-columns: 190px minmax(0, 1fr) 300px; gap: 14px; align-items: start; }
#mathekingdom-lehrer .klassen-raster .spalte { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
#mathekingdom-lehrer .klassen-raster .karte { margin: 0; }
#mathekingdom-lehrer .klassen-raster .spalte .karte h3 { margin: 0 0 6px; }
#mathekingdom-lehrer .klassenwahl.seitenliste { top: 150px; padding: 8px; }
#mathekingdom-lehrer .klassenwahl .reihe { margin-top: 8px; gap: 6px; flex-direction: column; align-items: stretch; }
#mathekingdom-lehrer .klassenwahl input { width: 100%; box-sizing: border-box; }
#mathekingdom-lehrer .seitenliste.klassenwahl .reihe button { text-align: center; border: 0; border-radius: 8px; background: var(--nacht); color: #fff; }
#mathekingdom-lehrer .reihe.eng { gap: 4px; flex-wrap: nowrap; white-space: nowrap; }
#mathekingdom-lehrer #klassenkopf { padding: 12px 18px; }
#mathekingdom-lehrer h2.gross { font-size: 1.4rem; margin: 0; }
#mathekingdom-lehrer .gefahrzone { border: 1px solid #e7b3ad; background: #fdf7f6; border-radius: 10px; padding: 10px 14px; margin-top: 14px; }
#mathekingdom-lehrer .gefahrzone > b { color: var(--schlecht); }
#mathekingdom-lehrer .knoepfe { white-space: nowrap; text-align: right; }
#mathekingdom-lehrer .knoepfe > * { margin-left: 4px; }
#mathekingdom-lehrer .knoepfe button, #mathekingdom-lehrer .mehr-menue summary { min-height: 32px; padding: 3px 10px; font-size: .88rem; }
#mathekingdom-lehrer .mehr-menue { display: inline-block; position: relative; }
#mathekingdom-lehrer .mehr-menue summary { list-style: none; display: inline-flex; align-items: center; cursor: pointer; border: 1px solid var(--rand); border-radius: 8px; background: #fff; color: var(--nacht); font-weight: 600; }
#mathekingdom-lehrer .mehr-menue summary::-webkit-details-marker { display: none; }
#mathekingdom-lehrer .mehr-menue .menue { position: absolute; right: 0; top: calc(100% + 4px); z-index: 6; background: #fff; border: 1px solid var(--rand); border-radius: 10px; padding: 6px; display: flex; flex-direction: column; gap: 4px; box-shadow: 0 6px 18px rgba(29,43,79,.16); }
#mathekingdom-lehrer .mehr-menue .menue button { margin: 0; text-align: left; white-space: nowrap; }
#mathekingdom-lehrer tr.unterzeile > td { background: #faf8f3; }
#mathekingdom-lehrer .aufklappteil { margin-top: 8px; }
#mathekingdom-lehrer .aufklappteil > summary { cursor: pointer; font-weight: 600; color: var(--nacht); }
#mathekingdom-lehrer .aufklappteil label { display: block; margin: 6px 0; }
#mathekingdom-lehrer .aufklappteil select { max-width: 100%; }
#mathekingdom-lehrer .zwei-spalten { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: start; }
#mathekingdom-lehrer .zwei-spalten > .karte { margin: 0; }
#mathekingdom-lehrer .karte.eng { max-width: 860px; }
@media (max-width: 1100px) {
  #mathekingdom-lehrer .klassen-raster { grid-template-columns: 170px minmax(0, 1fr); }
  #mathekingdom-lehrer .klassen-raster > .spalte:last-child { grid-column: 2; }
  #mathekingdom-lehrer .kacheln { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  #mathekingdom-lehrer .klassen-raster, #mathekingdom-lehrer .zwei-spalten, #mathekingdom-lehrer .kacheln { grid-template-columns: 1fr; }
  #mathekingdom-lehrer .klassen-raster > .spalte:last-child { grid-column: auto; }
  #mathekingdom-lehrer .klassenwahl.seitenliste { position: static; }
}
`;

if (typeof document !== 'undefined') {
  wurzel = document.getElementById('mathekingdom-lehrer') ?? document.body.appendChild(h('div', { id: 'mathekingdom-lehrer' }));
  document.head.append(h('style', {}, stil + VERSION_STIL + LAUFWERK_STIL + TESTER_STIL + ADMIN_STIL));
  male();
  verlauf = starteVerlauf({ schnappschuss: adminStand, zurueck: geheZuStand, vor: geheZuStand, angemeldet: () => Boolean(z.v) });
}
