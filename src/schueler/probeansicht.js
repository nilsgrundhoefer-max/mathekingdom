// Probeprüfung Klasse 10 (ADR 0099): die Ansicht im Schüler-Dashboard. Regeln und Punkte stehen in src/gemeinsam/probepruefung.js.
// Grilling mit Nils, 2026-12-05: ein eigener Modus außerhalb der Regionskarte, von der Lehrkraft freigegeben. Gesiezt wie im Original.
// Während der Prüfung gibt es keine Rückmeldung, keine Hilfen, keinen Merkzettel und keine Münzen. Die Kinder tragen nur Ergebnisse ein,
// der Rechenweg gehört aufs Papier. Innerhalb eines Prüfungsteils darf man zwischen den Aufgaben springen.
// Nach der Abgabe sehen die Kinder ihre Punkte, die richtigen Antworten und den Lösungsweg. Die Probeprüfung zählt nicht für Kronen und Siegel.
import { h } from './dom.js';
import { aufgabenBild } from './aufgabenbilder.js';
import { datenTabelle } from './datenbilder.js';
import * as PP from '../gemeinsam/probepruefung.js';

let api = null, uhr = null;
// Das Dashboard reicht seinen Zustand und seine Bausteine herein (kein Kreisimport mit app.js).
export function verbinde(werkzeug) { api = werkzeug; }

const z = () => api.z;
const freigabe = () => PP.gueltigeFreigabe(z().klassendatei?.probepruefung, z().pool);
const pruefung = (f = freigabe()) => PP.pruefungVon(z().pool, f);
const eintrag = (f = freigabe()) => PP.eintragVon(z().stand, f);
const uhrzeit = (ms) => new Date(ms).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const minuten = (ms) => { const m = Math.max(0, Math.ceil(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} Std. ${m % 60} Min.` : `${m} Min.`; };
// Kurze Rechnungen und Gleichungen bleiben beim Umbruch in einer Zeile (wie in den Aufgaben der Regionskarte).
const mitRechnungen = (text) => String(text).split('\n').flatMap((zeile, i) => [i > 0 && '\n', ...api.rechnungen(zeile, true).map((r) => (r.fest ? h('span', { class: 'rechnung' }, r.text) : r.text))]).filter((x) => x !== false);
const punkte = (x) => `${PP.punktText(x)} ${x === 1 ? 'Punkt' : 'Punkte'}`;

// Karte im Schlossgarten, solange eine Probeprüfung freigegeben ist.
export function probeKarte() {
  const f = freigabe(), p = f && pruefung(f);
  if (!p) return null;
  const e = eintrag(f), ph = PP.phase(f, e, Date.now());
  const satz = { bereit: 'Ihre Lehrkraft hat eine Probeprüfung freigegeben: ganzer Ablauf mit Teil A1, A2 und B.', a1: 'Teil A1 läuft.', pause: 'Pause nach Teil A1.',
    warten: 'Teil A1 ist abgegeben. Teil A2 und B gibt Ihre Lehrkraft später frei.', weiter: 'Teil A2 und B können beginnen.', a2b: 'Teil A2 und B laufen.', fertig: 'Abgegeben. Hier sehen Sie Ihre Punkte und die Lösungen.' }[ph.name];
  return h('div', { class: 'karte probe-karte', id: 'probe-karte' },
    h('div', {}, h('span', { class: 'klein' }, 'Probeprüfung'), h('h2', {}, p.titel), h('p', {}, satz)),
    h('button', { class: 'haupt', id: 'probe-start', onclick: () => api.zeige({ name: 'probe' }) }, ph.name === 'fertig' ? 'Ergebnis ansehen' : ph.name === 'bereit' ? 'Zur Probeprüfung' : 'Weiter'));
}

// ---------- Antworten sichern ----------
function sammle() {
  const e = eintrag();
  if (!e || e.ende) return;
  const p = pruefung(), teile = new Map(p.teile.flatMap((t) => t.aufgaben.flatMap((a) => a.teile)).map((x) => [x.id, x]));
  let neu = false;
  for (const form of document.querySelectorAll('#mathekingdom form.probe-teil:not(.gesperrt)')) {
    const teil = teile.get(form.dataset.teil);
    if (!teil) continue;
    const { eingabe } = api.liesEingabe(teil, form);
    if (JSON.stringify(e.antworten[teil.id] ?? null) !== JSON.stringify(eingabe ?? null)) { e.antworten[teil.id] = eingabe; neu = true; }
  }
  const wahl = [...document.querySelectorAll('#mathekingdom input[name=probe-wahl]:checked')].map((x) => x.value);
  if (document.querySelector('#mathekingdom .probe-wahl') && JSON.stringify(wahl) !== JSON.stringify(e.wahl ?? [])) { e.wahl = wahl; neu = true; }
  if (neu) { e.geaendert = new Date().toISOString(); api.geaendert(); }
}
// Bevor das Dashboard die Ansicht wechselt oder neu zeichnet.
export const sichere = () => { if (z().ansicht?.name === 'probe') sammle(); };

function neuZeichnen() { sammle(); api.zeige({ name: 'probe', bestaetigen: null }); window.scrollTo?.(0, 0); }
function setze(tun) { const e = eintrag(); tun(e); api.geaendert(); api.sofort(); neuZeichnen(); }

// Uhr: läuft jede Sekunde, gibt bei Zeitablauf ab und zeichnet neu.
function starteUhr(f) {
  clearInterval(uhr);
  uhr = setInterval(() => {
    if (z().ansicht?.name !== 'probe') { clearInterval(uhr); return; }
    const e = eintrag(f), ph = PP.phase(f, e, Date.now()), feld = document.getElementById('probe-uhr');
    if (feld && ph.bis) feld.textContent = minuten(ph.bis - Date.now());
    if (ph.name !== z().ansicht.phase) { sammle(); if (PP.trageZeitNach(f, e, Date.now())) { api.geaendert(); api.sofort(); } neuZeichnen(); }
  }, 1000);
}

// ---------- Ansicht ----------
export function probeAnsicht() {
  const f = freigabe(), p = f && pruefung(f);
  if (!p) return h('section', { class: 'karte' }, h('h1', {}, 'Probeprüfung'), h('p', {}, 'Im Moment ist keine Probeprüfung freigegeben.'),
    h('button', { class: 'haupt', onclick: () => api.zeige({ name: 'schlossgarten' }) }, 'Zum Schlossgarten'));
  let e = eintrag(f);
  if (PP.trageZeitNach(f, e, Date.now())) { api.geaendert(); api.sofort(); }
  const ph = PP.phase(f, e, Date.now());
  z().ansicht.phase = ph.name;
  starteUhr(f);
  const kopf = (titel, mitUhr) => h('div', { class: 'probe-kopf' }, h('div', {}, h('span', { class: 'klein' }, p.titel), h('h1', {}, titel)),
    mitUhr && ph.bis && h('div', { class: 'probe-zeit', role: 'timer' }, h('span', { class: 'klein' }, `Abgabe um ${uhrzeit(ph.bis)}`), h('b', { id: 'probe-uhr' }, minuten(ph.bis - Date.now()))));
  const teil = (id) => p.teile.find((t) => t.id === id);
  switch (ph.name) {
    case 'bereit': return h('section', { class: 'probepruefung' }, kopf('Probeprüfung', false), h('div', { class: 'karte probe-start' },
      h('p', {}, 'Die Probeprüfung läuft ab wie die Abschlussprüfung:'),
      h('ol', {},
        h('li', {}, h('b', {}, `Teil A1 (${f.minuten.a1} Minuten): `), 'ohne Hilfsmittel, also ohne Taschenrechner und ohne Formelsammlung. Danach geben Sie Teil A1 ab.'),
        f.minuten.pause > 0 && h('li', {}, h('b', {}, `Pause (${f.minuten.pause} Minuten)`)),
        h('li', {}, h('b', {}, `Teil A2 und Teil B (${f.minuten.a2b} Minuten): `), 'mit Taschenrechner und Formelsammlung. In Teil B wählen Sie zwei von drei Wahlaufgaben.')),
      h('p', {}, 'Rechnen Sie auf Papier. Hier tragen Sie nur Ihre Ergebnisse ein. Sie erfahren erst nach der Abgabe, was richtig ist.'),
      h('p', {}, 'Die Zeit läuft weiter, auch wenn Sie das Fenster schließen. Ist sie um, gilt der Teil als abgegeben.'),
      h('p', { class: 'klein' }, `Höchstens ${PP.MAX_PUNKTE} Punkte. Die Probeprüfung zählt nicht für Kronen und Siegel.`),
      h('div', { class: 'reihe' }, h('button', { class: 'haupt', id: 'probe-a1-start', onclick: () => {
        const neu = { pruefung: p.id, beginn: new Date().toISOString(), antworten: {}, wahl: [] };
        (z().stand.probepruefung ??= {})[PP.schluessel(f, z().stand.code)] = neu;
        api.geaendert(); api.sofort(); neuZeichnen();
      } }, 'Teil A1 beginnen'), h('button', { class: 'schlicht', onclick: () => api.zeige({ name: 'schlossgarten' }) }, 'Noch nicht'))));
    case 'a1': return pruefungsteil(p, [teil('A1')], ph, kopf('Teil A1', true), 'Teil A1 abgeben', 'Danach können Sie Teil A1 nicht mehr ändern.', () => setze((x) => { x.a1Ende = new Date().toISOString(); }));
    case 'pause': return h('section', { class: 'probepruefung' }, kopf('Pause', true), h('div', { class: 'karte' }, h('p', {}, 'Teil A1 ist abgegeben.'),
      h('p', {}, `Teil A2 und Teil B beginnen um ${uhrzeit(ph.bis)}. Legen Sie Taschenrechner und Formelsammlung bereit.`)), zurueck());
    case 'warten': return h('section', { class: 'probepruefung' }, kopf('Teil A1 ist abgegeben', false), h('div', { class: 'karte' }, h('p', {}, 'Teil A2 und Teil B gibt Ihre Lehrkraft später frei.')), zurueck());
    case 'weiter': return h('section', { class: 'probepruefung' }, kopf('Teil A2 und Teil B', false), h('div', { class: 'karte' },
      h('p', {}, `Sie haben ${f.minuten.a2b} Minuten Zeit. Taschenrechner und Formelsammlung sind erlaubt.`),
      h('p', {}, 'In Teil B bearbeiten Sie zwei der drei Wahlaufgaben B1, B2 und B3. Kreuzen Sie an, welche zwei zählen sollen.'),
      h('button', { class: 'haupt', id: 'probe-a2-start', onclick: () => setze((x) => { x.a2Beginn = new Date().toISOString(); }) }, 'Teil A2 und B beginnen')), zurueck());
    case 'a2b': return pruefungsteil(p, [teil('A2'), teil('B')], ph, kopf('Teil A2 und Teil B', true), 'Teil A2 und B abgeben', 'Danach können Sie nichts mehr ändern und sehen Ihre Punkte.', () => setze((x) => { x.ende = new Date().toISOString(); }));
    default: return auswertung(p, f, e);
  }
}
const zurueck = () => h('p', {}, h('button', { class: 'schlicht', onclick: () => api.zeige({ name: 'schlossgarten' }) }, '← Zum Schlossgarten'));

// Eine Prüfungsaufgabe: Nummer, Punkte, Text, Bild und darunter ihre Teile, jeder mit eigenem Formular.
function aufgabeKarte(a, antworten, gesperrt, nachher = null) {
  const teile = a.teile.map((teil, i) => {
    const [einleitung, rest] = teil.format === 'luecken' ? api.teileLueckentext(teil.text) : [null, null];
    const auf = rest ? { ...teil, text: rest } : teil;
    const felder = api.eingabefelder(auf, { eingaben: antworten[teil.id] != null ? [antworten[teil.id]] : [], reihenfolge: null }, gesperrt);
    for (const p of felder?.querySelectorAll?.('.optionen > p.klein') ?? []) p.remove(); // Der Auftrag sagt es schon, gesiezt.
    const text = (teil.format !== 'luecken' || einleitung) && h('p', { class: 'aufgabentext' }, mitRechnungen(einleitung ?? teil.text));
    const n = nachher?.teile[i];
    return h('form', { class: `antwort probe-teil${gesperrt ? ' gesperrt' : ''}`, 'data-teil': teil.id, onsubmit: (ev) => ev.preventDefault(),
      oninput: () => sammle(), onchange: () => sammle(), onclick: () => setTimeout(sammle) },
      text, felder,
      h('p', { class: 'teilpunkte klein' }, nachher ? `${PP.punktText(n)} von ${punkte(PP.hoechstpunkteTeil(teil))}` : `(${punkte(PP.hoechstpunkteTeil(teil))})`),
      nachher && h('div', { class: `probe-loesung${n === PP.hoechstpunkteTeil(teil) ? ' voll' : ''}` }, h('b', {}, 'Richtig: '), h('span', { class: 'mehrzeilig' }, PP.loesungAlsText(teil))));
  });
  return h('section', { class: 'karte probe-aufgabe', id: `probe-${a.nr.replace('/', '-')}`, 'data-nr': a.nr },
    h('h2', { class: 'probe-nr' }, `Aufgabe ${a.nr}`, h('span', { class: 'klein' }, nachher ? `${PP.punktText(nachher.punkte)} von ${punkte(a.punkte)}` : punkte(a.punkte))),
    h('p', { class: 'aufgabentext mehrzeilig' }, mitRechnungen(a.text)),
    a.bild && h('div', { class: 'bildrahmen zumtext' }, aufgabenBild(a.bild)),
    a.daten && h('div', { class: 'bildrahmen zumtext' }, datenTabelle(a.daten)),
    teile,
    nachher && h('details', { class: 'probe-weg' }, h('summary', {}, 'Lösungsweg'), h('ol', {}, a.loesungsweg.map((s) => h('li', {}, s)))));
}

function pruefungsteil(p, teile, ph, kopf, abgabeText, warnung, abgeben) {
  const e = eintrag(), bestaetigen = z().ansicht.bestaetigen;
  const alle = teile.flatMap((t) => t.aufgaben);
  const sprung = h('nav', { class: 'probe-sprung', 'aria-label': 'Zu einer Aufgabe springen' }, alle.map((a) => h('button', { type: 'button', class: 'schlicht',
    onclick: () => document.getElementById(`probe-${a.nr.replace('/', '-')}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }, a.nr)));
  const abschnitte = teile.map((t) => {
    if (t.id !== 'B') return h('div', { class: 'probe-abschnitt' }, teile.length > 1 && h('h2', { class: 'probe-teiltitel' }, t.titel), api.hilfsmittelband(t.hilfsmittel), t.aufgaben.map((a) => aufgabeKarte(a, e.antworten, false)));
    const gruppen = PP.WAHLGRUPPEN.map((g) => ({ g, aufgaben: t.aufgaben.filter((a) => a.gruppe === g) }));
    return h('div', { class: 'probe-abschnitt' }, h('h2', { class: 'probe-teiltitel' }, t.titel), api.hilfsmittelband(true),
      h('div', { class: 'karte probe-wahl', role: 'group', 'aria-label': 'Wahlaufgaben' }, h('p', {}, h('b', {}, 'Bearbeiten Sie zwei der drei Wahlaufgaben. '), 'Kreuzen Sie an, welche zwei zählen sollen.'),
        h('div', { class: 'reihe' }, gruppen.map(({ g }) => h('label', { class: 'option' }, h('input', { type: 'checkbox', name: 'probe-wahl', value: g, checked: (e.wahl ?? []).includes(g),
          onchange: (ev) => { const an = [...document.querySelectorAll('#mathekingdom input[name=probe-wahl]:checked')]; if (an.length > t.wahl) ev.target.checked = false; sammle(); } }), ` Wahlaufgabe ${g} zählt`)))),
      gruppen.map(({ g, aufgaben }) => h('div', { class: 'probe-gruppe' }, h('h3', {}, `Wahlaufgabe ${g}`), aufgaben.map((a) => aufgabeKarte(a, e.antworten, false)))));
  });
  const leiste = h('div', { class: 'probe-abgabe karte' }, bestaetigen
    ? [h('p', {}, h('b', {}, `${abgabeText}? `), warnung), h('div', { class: 'reihe' },
      h('button', { class: 'haupt', id: 'probe-abgabe-ja', onclick: () => { sammle(); abgeben(); } }, 'Ja, abgeben'),
      h('button', { class: 'schlicht', onclick: () => { sammle(); z().ansicht.bestaetigen = false; api.male(); } }, 'Weiterarbeiten'))]
    : [h('p', { class: 'klein' }, 'Ihre Eingaben werden laufend gespeichert. Sie können zwischen den Aufgaben springen.'),
      h('button', { class: 'haupt', id: 'probe-abgabe', onclick: () => { sammle(); z().ansicht.bestaetigen = true; api.male(); document.getElementById('probe-abgabe-ja')?.scrollIntoView({ block: 'center' }); } }, abgabeText)]);
  return h('section', { class: 'probepruefung' }, h('div', { class: 'probe-leiste' }, kopf, sprung), abschnitte, leiste);
}

function auswertung(p, f, e) {
  const erg = PP.bewerte(p, e);
  return h('section', { class: 'probepruefung' },
    h('div', { class: 'probe-kopf' }, h('div', {}, h('span', { class: 'klein' }, p.titel), h('h1', {}, 'Ihr Ergebnis'))),
    h('div', { class: 'karte probe-summe', id: 'probe-summe' },
      h('p', { class: 'probe-gesamt' }, h('b', {}, PP.punktText(erg.gesamt)), ` von ${erg.max} Punkten`),
      h('table', { class: 'probe-tabelle' }, h('tbody', {}, p.teile.map((t) => h('tr', {}, h('th', { scope: 'row' }, t.titel), h('td', {}, `${PP.punktText(erg.teile[t.id].punkte)} von ${erg.teile[t.id].max}`))))),
      h('p', { class: 'klein' }, `In Teil B zählen ${erg.wahl.map((g) => `Wahlaufgabe ${g}`).join(' und ')}.${erg.gewaehlt.length < 2 ? ' Sie haben nicht zwei angekreuzt, deshalb zählen die besten.' : ''}`),
      (e.a1Zeit || e.endeZeit) && h('p', { class: 'klein' }, 'Ein Teil wurde abgegeben, weil die Zeit um war.')),
    p.teile.map((t) => h('div', { class: 'probe-abschnitt' }, h('h2', { class: 'probe-teiltitel' }, t.titel),
      t.aufgaben.filter((a) => t.id !== 'B' || erg.wahl.includes(a.gruppe) || a.teile.some((x) => !PP.istLeer(e.antworten[x.id])))
        .map((a) => h('div', { class: t.id === 'B' && !erg.wahl.includes(a.gruppe) ? 'probe-zaehlt-nicht' : '' }, t.id === 'B' && !erg.wahl.includes(a.gruppe) && h('p', { class: 'klein' }, `Wahlaufgabe ${a.gruppe} zählt nicht.`),
          aufgabeKarte(a, e.antworten, true, erg.aufgaben[a.nr]))))),
    zurueck());
}
