// Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079): die Eingabe für das Format „loesungen“.
// Zwei Felder für x₁ und x₂, darunter zwei Schalter: „Nur eine Lösung“ lässt ein Feld übrig, „Keine Lösung“ keines.
// Ein zweiter Druck auf denselben Schalter stellt die zwei Felder wieder her.
import { h } from './dom.js';
import { saeubereTerm } from './term.js';

// Klasse 9 Kapitel 5 (ADR 0082): Nullstellen (`was: 'nullstelle'`) mit eigenen Schaltern, Schnittpunkte (`was: 'schnittpunkt'`) mit zwei
// Feldern je Punkt: S₁(▢|▢) und S₂(▢|▢). Der Wert eines Punkts ist „x|y“.
const WOERTER = {
  nullstelle: { eine: 'Nur eine Nullstelle', keine: 'Keine Nullstelle', satz: 'Du sagst: Die Parabel hat keine Nullstelle.' },
  schnittpunkt: { eine: 'Nur ein Schnittpunkt', keine: 'Kein Schnittpunkt', satz: 'Du sagst: Es gibt keinen Schnittpunkt.' },
};
export function loesungenEingabe(auf, letzte, gesperrt) {
  if (auf.was === 'schnittpunkt') return punkteEingabe(auf, letzte, gesperrt);
  const e = letzte ?? {}, v = auf.variable ?? 'x', w = WOERTER[auf.was];
  let anzahl = e.anzahl === 0 || e.anzahl === 1 ? e.anzahl : 2, zuletzt = null;
  const zaehler = h('input', { type: 'hidden', name: 'lsg-anzahl', value: String(anzahl) });
  const feld = (i) => h('input', { name: `lsg-${i}`, class: 'termfeld lsgfeld', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, size: 9, disabled: gesperrt, value: e.werte?.[i] ?? '', 'aria-label': i === 0 ? 'Erste Lösung' : 'Zweite Lösung',
    onfocus: (ev) => { zuletzt = ev.target; },
    oninput: (ev) => { const f = ev.target, neu = saeubereTerm(f.value).replace(/[a-z²³()]/g, ''); if (neu !== f.value) { const ende = f.value.length - (f.selectionStart ?? f.value.length); f.value = neu; const p = Math.max(0, neu.length - ende); f.setSelectionRange?.(p, p); } } });
  const felder = [feld(0), feld(1)];
  const namen = [h('span', { class: 'termvor' }), h('span', { class: 'termvor' })];
  const zeilen = [0, 1].map((i) => h('span', { class: 'zahlfeld lsgzeile' }, namen[i], felder[i]));
  const keine = h('p', { class: 'lsgkeine' }, w?.satz ?? 'Du sagst: Die Gleichung hat keine Lösung.');
  const knopf = (n, text) => h('button', { type: 'button', class: 'schlicht lsgknopf', disabled: gesperrt, 'aria-pressed': 'false', onclick: () => setze(anzahl === n ? 2 : n) }, text);
  const knoepfe = [knopf(1, w?.eine ?? 'Nur eine Lösung'), knopf(0, w?.keine ?? 'Keine Lösung')];
  function setze(n) {
    anzahl = n; zaehler.value = String(n);
    zeilen[0].hidden = n === 0; zeilen[1].hidden = n < 2; keine.hidden = n !== 0;
    namen[0].textContent = n === 1 ? `${v} =` : `${v}₁ =`; namen[1].textContent = `${v}₂ =`;
    knoepfe[0].setAttribute('aria-pressed', String(n === 1)); knoepfe[1].setAttribute('aria-pressed', String(n === 0));
  }
  setze(anzahl);
  const ziel = () => (zuletzt && !zuletzt.closest('[hidden]') ? zuletzt : felder.find((f) => !f.closest('[hidden]')));
  const tippe = (t) => { const f = ziel(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a; f.value = f.value.slice(0, a) + t + f.value.slice(b); const p = a + t.length; f.focus(); f.setSelectionRange?.(p, p); };
  const loesche = () => { const f = ziel(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a, von = a === b ? Math.max(0, a - 1) : a; f.value = f.value.slice(0, von) + f.value.slice(b); f.focus(); f.setSelectionRange?.(von, von); };
  const taste = (text, tue, label) => h('button', { type: 'button', class: 'schlicht zeichentaste termtaste', disabled: gesperrt, 'aria-label': label, onmousedown: (ev) => ev.preventDefault(), onclick: tue }, text);
  // Die Taste √ gibt es nur, wo eine Lösung eine Wurzel enthält (Stufe E).
  const tasten = h('div', { class: 'zeichentasten', role: 'group', 'aria-label': 'Zeichen eintippen' },
    taste('−', () => tippe('−'), 'Zeichen minus'), auf.wurzel && taste('+', () => tippe('+'), 'Zeichen plus'), auf.wurzel && taste('√', () => tippe('√'), 'Zeichen Wurzel'), taste('⌫', loesche, 'Letztes Zeichen löschen'));
  return h('div', { class: 'loesungseingabe' }, zaehler, h('div', { class: 'lsgzeilen' }, zeilen, keine), tasten, h('div', { class: 'lsgknoepfe', role: 'group', 'aria-label': 'Anzahl der Lösungen' }, knoepfe));
}
function punkteEingabe(auf, letzte, gesperrt) {
  const e = letzte ?? {}, w = WOERTER.schnittpunkt;
  let anzahl = e.anzahl === 0 || e.anzahl === 1 ? e.anzahl : 2, zuletzt = null;
  const zaehler = h('input', { type: 'hidden', name: 'lsg-anzahl', value: String(anzahl) });
  const alt = (i, k) => String(e.werte?.[i] ?? '').split('|')[k] ?? '';
  const feld = (i, k) => h('input', { name: `lsg-${i}-${k}`, class: 'termfeld lsgfeld punktfeld', type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, size: 5, disabled: gesperrt, value: alt(i, k),
    'aria-label': `${k === 0 ? 'x-Koordinate' : 'y-Koordinate'} vom ${i === 0 ? 'ersten' : 'zweiten'} Schnittpunkt`, onfocus: (ev) => { zuletzt = ev.target; },
    oninput: (ev) => { const f = ev.target, neu = saeubereTerm(f.value).replace(/[a-z²³()|]/g, ''); if (neu !== f.value) { const ende = f.value.length - (f.selectionStart ?? f.value.length); f.value = neu; const p = Math.max(0, neu.length - ende); f.setSelectionRange?.(p, p); } } });
  const felder = [[feld(0, 0), feld(0, 1)], [feld(1, 0), feld(1, 1)]];
  const namen = [h('span', { class: 'termvor' }), h('span', { class: 'termvor' })];
  const zeilen = [0, 1].map((i) => h('span', { class: 'zahlfeld lsgzeile punktzeile' }, namen[i], felder[i][0], h('span', { class: 'termvor' }, '|'), felder[i][1], h('span', { class: 'termvor' }, ')')));
  const keine = h('p', { class: 'lsgkeine' }, w.satz);
  const knopf = (n, text) => h('button', { type: 'button', class: 'schlicht lsgknopf', disabled: gesperrt, 'aria-pressed': 'false', onclick: () => setze(anzahl === n ? 2 : n) }, text);
  const knoepfe = [knopf(1, w.eine), knopf(0, w.keine)];
  function setze(n) {
    anzahl = n; zaehler.value = String(n);
    zeilen[0].hidden = n === 0; zeilen[1].hidden = n < 2; keine.hidden = n !== 0;
    namen[0].textContent = n === 1 ? 'S(' : 'S₁('; namen[1].textContent = 'S₂(';
    knoepfe[0].setAttribute('aria-pressed', String(n === 1)); knoepfe[1].setAttribute('aria-pressed', String(n === 0));
  }
  setze(anzahl);
  const ziel = () => (zuletzt && !zuletzt.closest('[hidden]') ? zuletzt : felder.flat().find((f) => !f.closest('[hidden]')));
  const tippe = (t) => { const f = ziel(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a; f.value = f.value.slice(0, a) + t + f.value.slice(b); const p = a + t.length; f.focus(); f.setSelectionRange?.(p, p); };
  const loesche = () => { const f = ziel(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a, von = a === b ? Math.max(0, a - 1) : a; f.value = f.value.slice(0, von) + f.value.slice(b); f.focus(); f.setSelectionRange?.(von, von); };
  const taste = (text, tue, label) => h('button', { type: 'button', class: 'schlicht zeichentaste termtaste', disabled: gesperrt, 'aria-label': label, onmousedown: (ev) => ev.preventDefault(), onclick: tue }, text);
  const tasten = h('div', { class: 'zeichentasten', role: 'group', 'aria-label': 'Zeichen eintippen' }, taste('−', () => tippe('−'), 'Zeichen minus'), taste('⌫', loesche, 'Letztes Zeichen löschen'));
  return h('div', { class: 'loesungseingabe punkte' }, zaehler, h('div', { class: 'lsgzeilen' }, zeilen, keine), tasten, h('div', { class: 'lsgknoepfe', role: 'group', 'aria-label': 'Anzahl der Schnittpunkte' }, knoepfe));
}
export function liesLoesungenEingabe(formular) {
  const anzahl = Number(formular.elements['lsg-anzahl']?.value ?? 2);
  if (formular.elements['lsg-0-0']) {
    const paare = [0, 1].slice(0, anzahl).map((i) => [0, 1].map((k) => formular.elements[`lsg-${i}-${k}`]?.value.trim() ?? ''));
    return { eingabe: { anzahl, werte: paare.map((p) => p.join('|')) }, leer: paare.some((p) => p.some((x) => !x)) };
  }
  const werte = [0, 1].slice(0, anzahl).map((i) => formular.elements[`lsg-${i}`]?.value.trim() ?? '');
  return { eingabe: { anzahl, werte }, leer: werte.some((w) => !w) };
}
