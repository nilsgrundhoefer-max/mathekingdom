// Probeprüfung Klasse 10 (ADR 0099): Druckfassung für Papier, mit oder ohne Lösungen. Nutzen das Lehrer-Dashboard (Drucken)
// und tools/probe-pdf.mjs (PDF für die Projektdateien). Die Bilder zeichnet derselbe Baustein wie im Schüler-Dashboard;
// sie stehen deshalb in einem Element mit der Kennung „mathekingdom“, an der die Bildstile hängen.
import { h } from '../schueler/dom.js';
import { aufgabenBild } from '../schueler/aufgabenbilder.js';
import { datenTabelle } from '../schueler/datenbilder.js';
import * as PP from '../gemeinsam/probepruefung.js';

const LINIE = '__________';
const punkte = (x) => `${PP.punktText(x)} P.`;
// Der Auftrag eines Teils mit leeren Linien statt Lücken (oder mit den Lösungen in der Lösungsfassung).
function auftrag(teil, loesung) {
  const ersetze = (text) => text.split(/(\{\{\w+\}\})/).map((st) => {
    const m = st.match(/^\{\{(\w+)\}\}$/);
    if (!m) return st;
    const l = teil.luecken[m[1]];
    const w = String(l.loesung).replace(/^-/, '−');
    return loesung ? h('b', { class: 'druck-loesung' }, m[1].startsWith('hoch') ? h('sup', {}, w) : w) : m[1].startsWith('hoch') ? h('sup', {}, '____') : LINIE;
  });
  switch (teil.format) {
    case 'luecken': return h('p', { class: 'druck-text' }, ersetze(teil.text));
    case 'auswahl': return [h('p', { class: 'druck-text' }, teil.text), h('ul', { class: 'druck-optionen' }, teil.optionen.map((o) => h('li', { class: loesung && o.richtig ? 'druck-loesung' : '' }, loesung && o.richtig ? '☒ ' : '☐ ', o.text)))];
    case 'tabelle': return [h('p', { class: 'druck-text' }, teil.text), h('table', { class: 'druck-tabelle' },
      h('thead', {}, h('tr', {}, teil.tabelle.kopf.map((k) => h('th', {}, k)))),
      h('tbody', {}, teil.tabelle.zeilen.map((z) => h('tr', {}, z.map((c, i) => (typeof c === 'object' ? h('td', {}, loesung ? h('b', { class: 'druck-loesung' }, String(teil.luecken[c.luecke].loesung).replace(/^-/, '−')) : '') : h(i ? 'td' : 'th', {}, c)))))))];
    default: {
      const zeile = loesung ? h('b', { class: 'druck-loesung' }, PP.loesungAlsText(teil))
        : teil.format === 'loesungen' ? (teil.was === 'schnittpunkt' ? 'S₁( ____ | ____ )     S₂( ____ | ____ )' : 'x₁ = ________     x₂ = ________')
          : teil.format === 'term' ? `${teil.vor ?? ''} ____________________` : teil.format === 'bruch' ? 'Wahrscheinlichkeit: ________' : `Ergebnis: ________ ${teil.einheit ?? ''}`;
      return [h('p', { class: 'druck-text' }, teil.text), h('p', { class: 'druck-antwort' }, zeile)];
    }
  }
}
function aufgabe(a, loesung) {
  return h('section', { class: 'druck-aufgabe' },
    h('h3', {}, h('span', {}, `Aufgabe ${a.nr}`), h('span', { class: 'druck-punkte' }, punkte(a.punkte))),
    h('p', { class: 'druck-text' }, a.text),
    a.bild && h('div', { class: 'druck-bild' }, aufgabenBild(a.bild)),
    a.daten && h('div', { class: 'druck-bild' }, datenTabelle(a.daten)),
    a.teile.map((t) => h('div', { class: 'druck-teil' }, auftrag(t, loesung), h('span', { class: 'druck-punkte klein' }, punkte(PP.hoechstpunkteTeil(t))))),
    loesung && h('div', { class: 'druck-weg' }, h('b', {}, 'Lösungsweg'), h('ol', {}, a.loesungsweg.map((s) => h('li', {}, s)))));
}
const ZEITEN_TEXT = (m) => `Teil A1 ${m.a1} Minuten ohne Hilfsmittel, Abgabe. ${m.pause ? `Pause ${m.pause} Minuten. ` : ''}Teil A2 und Teil B zusammen ${m.a2b} Minuten mit Taschenrechner und Formelsammlung.`;

export function probeDruck(pruefung, { loesung = false, minuten = PP.STANDARD_MINUTEN, schule = 'Mathekingdom' } = {}) {
  return h('div', { id: 'mathekingdom', class: `probedruck${loesung ? ' mit-loesung' : ''}` },
    h('header', { class: 'druck-kopf' },
      h('p', { class: 'klein' }, `${schule} · Realschulabschluss Mathematik · Übung`),
      h('h1', {}, `${pruefung.titel}${loesung ? ': Lösungen' : ''}`),
      !loesung && h('p', { class: 'druck-name' }, 'Name: ______________________________     Klasse: ________     Datum: ______________'),
      h('p', {}, ZEITEN_TEXT(minuten)),
      h('p', {}, `Teil B: Bearbeiten Sie zwei der drei Wahlaufgaben B1, B2 und B3. Höchstens ${PP.MAX_PUNKTE} Punkte (A1 10, A2 20, B 20).`),
      !loesung && h('p', {}, 'Schreiben Sie Ihre Rechenwege auf ein eigenes Blatt. Runden Sie, wie es in der Aufgabe steht.')),
    pruefung.teile.map((t) => h('div', { class: 'druck-teil-block' },
      h('h2', {}, `${t.titel} · ${t.hilfsmittel ? 'mit Hilfsmitteln (Taschenrechner und Formelsammlung)' : 'ohne Hilfsmittel'}`),
      t.id === 'B' && h('p', { class: 'klein' }, 'Wahlaufgabe 1: B1a und B1b · Wahlaufgabe 2: B2a und B2b · Wahlaufgabe 3: B3a und B3b. Zwei Wahlaufgaben werden gewertet.'),
      t.aufgaben.map((a) => aufgabe(a, loesung)))));
}

export const PROBEDRUCK_STIL = `
#mathekingdom.probedruck { background: #fff !important; min-height: 0; border: 0; box-shadow: none; color: #222; font: 11pt/1.45 system-ui, -apple-system, "Segoe UI", sans-serif; max-width: 180mm; margin: 0 auto; padding: 0; }
.probedruck h1 { font-size: 18pt; margin: 2px 0 8px; }
.probedruck h2 { font-size: 13pt; margin: 0 0 10px; padding-bottom: 4px; border-bottom: 2px solid #333; }
.probedruck h3 { display: flex; justify-content: space-between; font-size: 11.5pt; margin: 0 0 6px; }
.probedruck .druck-kopf { margin-bottom: 14px; }
.probedruck .druck-name { margin: 12px 0; }
.probedruck .druck-teil-block { break-before: page; }
.probedruck .druck-teil-block:first-of-type { break-before: auto; }
.probedruck .druck-aufgabe { break-inside: auto; border: 1px solid #bbb; border-radius: 6px; padding: 10px 12px; margin: 0 0 10px; }
.probedruck .druck-text { white-space: pre-line; margin: 0 0 6px; }
.probedruck .druck-teil, .probedruck .druck-bild, .probedruck h3, .probedruck .druck-weg { break-inside: avoid; }
.probedruck h3, .probedruck .druck-aufgabe > .druck-text { break-after: avoid; }
.probedruck .druck-teil { position: relative; margin: 8px 0 0; padding-top: 6px; border-top: 1px dotted #bbb; padding-right: 50px; }
.probedruck .druck-teil > .druck-punkte { position: absolute; right: 0; top: 6px; }
.probedruck .druck-punkte { font-weight: 400; font-size: 9.5pt; color: #555; }
.probedruck .druck-optionen { list-style: none; padding: 0; margin: 4px 0; }
.probedruck .druck-optionen li { margin: 2px 0; }
.probedruck .druck-antwort { margin: 6px 0 2px; }
.probedruck .druck-bild { margin: 6px 0; }
.probedruck .druck-bild svg { max-width: 100%; height: auto; max-height: 62mm; width: auto; }
.probedruck .druck-tabelle { border-collapse: collapse; margin: 4px 0; }
.probedruck .druck-tabelle th, .probedruck .druck-tabelle td { border: 1px solid #888; padding: 3px 12px; min-width: 14mm; height: 7mm; text-align: center; }
.probedruck .druck-loesung { color: #1d5b18; }
.probedruck .druck-weg { margin-top: 8px; padding: 6px 10px; background: #f3f6ef; border-left: 3px solid #6b8f4e; font-size: 10pt; }
.probedruck .druck-weg ol { margin: 4px 0 0; padding-left: 1.3rem; }
`;
