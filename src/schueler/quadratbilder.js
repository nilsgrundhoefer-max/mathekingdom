// Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079): die Eingabe für das Format „loesungen“.
// Zwei Felder für x₁ und x₂, darunter zwei Schalter: „Nur eine Lösung“ lässt ein Feld übrig, „Keine Lösung“ keines.
// Ein zweiter Druck auf denselben Schalter stellt die zwei Felder wieder her.
import { h } from './dom.js';
import { saeubereTerm } from './term.js';

export function loesungenEingabe(auf, letzte, gesperrt) {
  const e = letzte ?? {}, v = auf.variable ?? 'x';
  let anzahl = e.anzahl === 0 || e.anzahl === 1 ? e.anzahl : 2, zuletzt = null;
  const zaehler = h('input', { type: 'hidden', name: 'lsg-anzahl', value: String(anzahl) });
  const feld = (i) => h('input', { name: `lsg-${i}`, class: 'termfeld lsgfeld', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, size: 9, disabled: gesperrt, value: e.werte?.[i] ?? '', 'aria-label': i === 0 ? 'Erste Lösung' : 'Zweite Lösung',
    onfocus: (ev) => { zuletzt = ev.target; },
    oninput: (ev) => { const f = ev.target, neu = saeubereTerm(f.value).replace(/[a-z²³()]/g, ''); if (neu !== f.value) { const ende = f.value.length - (f.selectionStart ?? f.value.length); f.value = neu; const p = Math.max(0, neu.length - ende); f.setSelectionRange?.(p, p); } } });
  const felder = [feld(0), feld(1)];
  const namen = [h('span', { class: 'termvor' }), h('span', { class: 'termvor' })];
  const zeilen = [0, 1].map((i) => h('span', { class: 'zahlfeld lsgzeile' }, namen[i], felder[i]));
  const keine = h('p', { class: 'lsgkeine' }, 'Du sagst: Die Gleichung hat keine Lösung.');
  const knopf = (n, text) => h('button', { type: 'button', class: 'schlicht lsgknopf', disabled: gesperrt, 'aria-pressed': 'false', onclick: () => setze(anzahl === n ? 2 : n) }, text);
  const knoepfe = [knopf(1, 'Nur eine Lösung'), knopf(0, 'Keine Lösung')];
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
export function liesLoesungenEingabe(formular) {
  const anzahl = Number(formular.elements['lsg-anzahl']?.value ?? 2);
  const werte = [0, 1].slice(0, anzahl).map((i) => formular.elements[`lsg-${i}`]?.value.trim() ?? '');
  return { eingabe: { anzahl, werte }, leer: werte.some((w) => !w) };
}
