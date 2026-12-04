// Prüfungen für Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087).
// Der Prüfer rechnet jede Aufgabe unabhängig vom Erzeuger nach. Er liest Potenzterme mit src/schueler/potenz.js (derselben Lesart wie das
// Dashboard) und vergleicht mit Rechnerzahlen: Zahlen direkt, Terme mit Variablen durch Einsetzen von vier Belegungen positiver Zahlen.
// Er liest die Nachweise der Erzeuger (Liste in tools/aufgaben/10-2-gemeinsam.mjs) und prüft:
// - jede Rechnung im Auftrag und in den Lücken (eingesetzt), jede Aussage beim Ankreuzen, jedes Paar beim Zuordnen;
// - die Eingabe: Die Lösung wird so, wie sie dasteht, als richtig erkannt, jeder typische Fehler als Fehler mit seiner Fehlvorstellung;
// - die Regeln der Fragerunde: Taschenrechner angegeben und nur ab M in 2.4 und 2.6, Term-Eingabe erst ab M, Variablen im Exponenten nur
//   auf E, Brüche als Exponent nur in 2.5 und 2.6, dort mit Variablen der Satz „Alle Variablen stehen für positive Zahlen.“,
//   „Basis“ und „Exponent“ statt „Grundzahl“ und „Hochzahl“, Heftaufgaben nur auf M und E und mit Kontrollwert.
// tools/pruefe-pool.mjs ruft pruefePotenz10Aufgabe für jede Aufgabe mit einem Lernziel 10.2.… auf, nach der allgemeinen Formatprüfung.

import { liesPotenz, rechne, BELEGUNGEN, nah, hochText } from '../src/schueler/potenz.js';
import { pruefeAntwort } from '../src/schueler/logik.js';

export const istPotenz10Lernziel = (id) => id.startsWith('10.2.');
const ALLE = 'Alle Variablen stehen für positive Zahlen.';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵏˣ';
const BILDER = ['ziffern', 'zahlTafel', 'potenzreihe', 'wurzelwuerfel', 'leiter', 'rechtecke', 'quadrattafel', 'stellenwerttafel', 'tafel'];

// ---------- Vergleichen ----------
const baum = (t) => liesPotenz(String(t).replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, ''));
const hatVariable = (b) => Boolean(b) && (b.t === 'var' || ['a', 'b', 'e', 'l', 'r'].some((k) => typeof b[k] === 'object' && hatVariable(b[k])));
// Stellen und Einheit der rechten Seite einer Näherung: „≈ 1,3 · 10⁶“ ist auf 0,05 · 10⁶ genau.
function genauigkeit(r) {
  const m = String(r).replace(/\s/g, '').match(new RegExp(`^−?(\\d+)(?:,(\\d+))?(?:·10([${SUP}]+))?$`));
  if (!m) return null;
  const e = m[3] ? rechne(liesPotenz(`10${m[3]}`)) : 1;
  return 0.5 * 10 ** -(m[2] ?? '').length * e;
}
// Vergleich zweier Ausdrücke mit =, <, >, ≠, ≤, ≥, ≈. Liefert true, false oder null (nicht lesbar).
export function vergleiche(l, zeichen, r) {
  const L = baum(l), R = baum(r);
  if (!L || !R) return null;
  const vars = hatVariable(L) || hatVariable(R);
  let ok = true;
  for (const bel of vars ? BELEGUNGEN : [BELEGUNGEN[0]]) {
    const x = rechne(L, bel), y = rechne(R, bel);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    const gleich = nah(x, y) || (x === 0 && y === 0);
    if (zeichen === '=') ok &&= gleich;
    else if (zeichen === '≠') ok &&= !gleich;
    else if (zeichen === '<') ok &&= !gleich && x < y;
    else if (zeichen === '>') ok &&= !gleich && x > y;
    else if (zeichen === '≤') ok &&= gleich || x < y;
    else if (zeichen === '≥') ok &&= gleich || x > y;
    else { const g = genauigkeit(r); if (g == null) return null; ok &&= Math.abs(x - y) <= g * (1 + 1e-9); }
  }
  return ok;
}
// Eine Kette „a = b = c“ oder „a < b < c“. true, false oder null.
export function ketteStimmt(text) {
  const teile = String(text).trim().replace(/\.$/, '').split(/ ([=<>≈≠≤≥]) /);
  if (teile.length < 3) return null;
  let ok = true;
  for (let i = 0; i + 2 < teile.length; i += 2) { const v = vergleiche(teile[i], teile[i + 1], teile[i + 2]); if (v === null) return null; ok &&= v; }
  return ok;
}
const wert = (t) => { const b = baum(t); return b && !hatVariable(b) ? rechne(b) : NaN; };

// ---------- Gleichungen in Texten ----------
// Findet Rechnungen in einem Text („5⁻² = {1⁄5²} = 1⁄25“, „x² · x³ = x⁵“, „3,2 · 10⁵ = 320 000“). Ein Stück gehört zur Rechnung, wenn es
// eine Zahl, eine einzelne Variable, ein Potenzterm oder ein Rechenzeichen ist. Wörter beenden die Rechnung. Was sich nicht lesen lässt
// (Einheiten, Lücken), wird nicht geprüft.
const STUECK = new RegExp(`^(?:[+−·:]|[(]*−?(?:\\d[\\d,⁄]*|[a-z](?![a-z]))(?:[\\d,⁄a-z${SUP}⁄(){}√∛∜−+:·]*)|[(]*[√∛∜{][\\d,⁄a-z${SUP}⁄(){}√∛∜−+:·]*|[${SUP}]+√[\\d,⁄a-z(){}]+)$`);
const istWort = (w) => /[a-zäöüß]{2}/i.test(w.replace(/[^a-zäöüßA-ZÄÖÜ]/g, '').length > 1 ? (w.match(/[a-zäöüßA-ZÄÖÜ]{2,}/)?.[0] ?? '') : '');
// Einzelne Buchstaben, die Einheiten sind (m, s, g, l, t, h), gehören nicht zur Rechnung.
const istStueck = (w) => !/^[msglth][.,;]?$/.test(w) && STUECK.test(w) && (!istWort(w) || /[\d⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿᵐᵏ{(]/.test(w));
export function potenz10Gleichungen(text) {
  const ergebnis = [], gesehen = new Set(), einsetzung = /Setze|[Ff]ür [a-z] = /.test(String(text ?? ''));
  for (const zeile of String(text ?? '').split('\n')) {
    // Eine Zeile mit einem Kästchen (▢) ist eine Gleichung mit Lücke und wird nicht nachgerechnet.
    if (zeile.includes('▢')) continue;
    // Tausenderlücken schließen, damit „320 000“ ein Stück bleibt.
    const w = zeile.replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '').split(' ');
    for (let i = 0; i < w.length; i++) {
      if (!/^[=≈]$/.test(w[i])) continue;
      let a = i, b = i;
      while (a > 0 && (istStueck(w[a - 1]) || /^[=≈]$/.test(w[a - 1]))) a--;
      const ende = (x) => x.replace(/[.,;:!?“]+$/, '');
      while (b + 1 < w.length && (istStueck(ende(w[b + 1])) || /^[=≈]$/.test(w[b + 1]))) { b++; if (ende(w[b]) !== w[b]) break; }
      i = b;
      const stuecke = w.slice(a, b + 1); stuecke[stuecke.length - 1] = ende(stuecke.at(-1));
      while (stuecke.length && /^[+−·:=≈]$/.test(stuecke[0])) stuecke.shift();
      while (stuecke.length && /^[+−·:=≈]$/.test(stuecke.at(-1))) stuecke.pop();
      const ganz = stuecke.join(' ').replace(/ /g, ' ');
      if (!/ [=≈] /.test(ganz) || gesehen.has(ganz)) continue;
      gesehen.add(ganz);
      // „x = −2“ ist eine Einsetzung, keine Rechnung. Nach „Setze … ein“ gelten Gleichungen mit Variablen nur für die eingesetzte Zahl.
      const seiten = ganz.split(/ [=≈] /);
      if (seiten.some((x) => /^[a-z]$/.test(x)) || (einsetzung && /[a-z]/.test(ganz))) continue;
      const ok = ketteStimmt(ganz);
      if (ok === null) continue;
      ergebnis.push({ ganz, seiten: ganz.split(/ [=≈] /), ok, groesse: true });
    }
  }
  return ergebnis;
}

// ---------- Lösungen ----------
const zahlText = (x) => String(x);
function eingesetzt(text, a) {
  return String(text)
    .replace(/\{\{(hoch\w*)\}\}⁄\{\{(hoch\w*)\}\}/g, (_, z, n) => `${hochText(zahlText(a.luecken?.[z]?.loesung ?? '?'))}⁄${hochText(zahlText(a.luecken?.[n]?.loesung ?? '?'))}`)
    .replace(/\{\{(\w+)\}\}/g, (_, n) => { const l = a.luecken?.[n]; if (!l) return '?'; return n.startsWith('hoch') ? hochText(zahlText(l.loesung)) : zahlText(l.loesung); });
}
// Die Werte der richtigen Antwort: Zahl, Term oder angekreuzte Antworten.
function antworten(a) {
  if (a.format === 'zahl' || a.format === 'dezimal') return [String(a.loesung)];
  if (a.format === 'term') return [a.loesung];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => o.text);
  return [];
}
const ohneEinheit = (t) => String(t).replace(/\s+(?:mm|cm|dm|km|m|µm|nm|g|kg|t|l|ml|s|h|Jahre|Tage|Stück)[²³]?$/, '');
const urteilWert = (t) => t.match(/Richtig ist (.+)\.$/)?.[1] ?? null;

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], opts = a.optionen ?? [];
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) { const t = eingesetzt(z, a), ok = ketteStimmt(t); if (ok === null) m.push(`Nachweis rechnung: nicht lesbar: ${t}`); else if (!ok) m.push(`Nachweis rechnung stimmt nicht: ${t}`); }
        if (!(n.zeilen ?? []).length) m.push('Nachweis rechnung ohne Zeile');
        break;
      case 'wert': {
        const aw = antworten(a);
        if (!aw.length) { m.push('Nachweis wert ohne Lösung'); break; }
        for (const t of aw) { const ok = vergleiche(ohneEinheit(t), '=', n.term); if (ok === null) m.push(`Nachweis wert: nicht lesbar: ${t} = ${n.term}`); else if (!ok) m.push(`Nachweis wert: ${t} ist nicht ${n.term}`); }
        if (a.format === 'auswahl') for (const o of opts.filter((x) => !x.richtig)) if (vergleiche(ohneEinheit(o.text), '=', n.term) === true) m.push(`Nachweis wert: Die falsche Antwort ${o.text} hat den richtigen Wert`);
        break;
      }
      case 'runden': {
        const w = wert(n.term), soll = Math.round(w * 10 ** n.stellen + 1e-9) / 10 ** n.stellen;
        if (!Number.isFinite(w)) { m.push(`Nachweis runden: ${n.term} lässt sich nicht rechnen`); break; }
        for (const t of antworten(a)) if (!nah(wert(ohneEinheit(t)), soll)) m.push(`Nachweis runden: ${n.term} ist gerundet ${soll}, nicht ${t}`);
        break;
      }
      case 'urteil': {
        const stimmt = vergleiche(n.von, '=', n.behauptet);
        if (stimmt === null) { m.push(`Nachweis urteil: nicht lesbar: ${n.von} = ${n.behauptet}`); break; }
        if (Boolean(n.stimmt) !== stimmt) m.push('Nachweis urteil: Die Angabe „stimmt“ passt nicht zur Behauptung');
        for (const o of opts) {
          if (/^Stimmt\.(\s|$)/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = urteilWert(o.text);
          if (x == null) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const v = vergleiche(x, '=', n.von);
          if (v === null) { m.push(`Nachweis urteil: „${o.text}“ nicht lesbar`); continue; }
          if ((v && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'aussagen':
        for (const o of opts) { const v = ketteStimmt(o.text.replace(/^[^:]*[^ :]: /, '')); if (v === null) m.push(`Nachweis aussagen: nicht lesbar: ${o.text}`); else if (v !== o.richtig) m.push(`Nachweis aussagen: „${o.text}“ ist falsch eingestuft`); }
        if (a.format !== 'auswahl') m.push('Nachweis aussagen nur beim Ankreuzen');
        break;
      case 'paare':
        for (const p of a.paare ?? []) { const v = vergleiche(ohneEinheit(p.links), '=', ohneEinheit(p.rechts)); if (v === null) m.push(`Nachweis paare: nicht lesbar: ${p.links} = ${p.rechts}`); else if (!v) m.push(`Nachweis paare: ${p.links} ist nicht ${p.rechts}`); }
        // Kein Wert darf zu zwei linken Seiten passen.
        for (const p of a.paare ?? []) for (const q of a.paare ?? []) if (p !== q && vergleiche(ohneEinheit(p.links), '=', ohneEinheit(q.rechts)) === true) m.push(`Nachweis paare: ${p.links} passt auch zu ${q.rechts}`);
        if (a.format !== 'zuordnen') m.push('Nachweis paare nur beim Zuordnen');
        break;
      case 'form': {
        const v = wert(a.luecken?.a?.loesung);
        if (!(Math.abs(v) >= 1 && Math.abs(v) < 10)) m.push(`Nachweis form: Die Vorzahl ${a.luecken?.a?.loesung} liegt nicht zwischen 1 und 10`);
        break;
      }
      case 'extrem': {
        const w = opts.map((o) => wert(ohneEinheit(o.text)));
        if (w.some((x) => !Number.isFinite(x))) { m.push('Nachweis extrem: Antwort nicht lesbar'); break; }
        const ziel = n.was === 'groesste' ? Math.max(...w) : Math.min(...w);
        if (w.filter((x) => nah(x, ziel)).length !== 1) m.push('Nachweis extrem: Der größte oder kleinste Wert kommt mehrfach vor');
        opts.forEach((o, i) => { if (nah(w[i], ziel) !== o.richtig) m.push(`Nachweis extrem: „${o.text}“ ist falsch eingestuft`); });
        break;
      }
      case 'ordnung': {
        const namen = [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]), w = namen.map((k) => wert(a.luecken[k].loesung));
        if (w.some((x) => !Number.isFinite(x)) || w.some((x, i) => i && !(w[i - 1] < x))) m.push('Nachweis ordnung: Die Lücken stehen nicht der Größe nach');
        break;
      }
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}

// ---------- Format ----------
const zahlOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!zahlOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => String(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!zahlOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl`);
    if (nah(wert(String(f.wert)), wert(String(l.loesung)))) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  if (a.format === 'zahl' || a.format === 'dezimal') {
    m.push(...fehlerMaengel(a, fv, 'Zahl'));
    if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    for (const f of a.typischeFehler ?? []) { const e = pruefeAntwort(a, String(f.wert)); if (e.richtig || e.fehlvorstellung !== f.fehlvorstellung) m.push(`Format: Der typische Fehler ${f.wert} wird nicht erkannt`); }
  }
  if (a.format === 'luecken') {
    const namen = [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((n) => [n, String(a.luecken[n].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
  }
  if (a.format === 'term') {
    if (a.form !== 'potenz') m.push('Format term: In diesem Kapitel gilt form „potenz“');
    if (!liesPotenz(a.loesung)) m.push(`Format term: Die Lösung ${a.loesung} ist nicht lesbar`);
    if (!pruefeAntwort(a, a.loesung).richtig) m.push('Format term: Die getippte Lösung wird nicht als richtig erkannt');
    // Getippt mit „^“ wie auf der Tastatur.
    const getippt = a.loesung.replace(new RegExp(`([${SUP}]+)⁄([${SUP}]+)`, 'g'), (_, z, n) => `^(${tief(z)}/${tief(n)})`).replace(new RegExp(`[${SUP}]+`, 'g'), (e) => `^${tief(e)}`);
    if (!/[ⁿᵐᵏˣ]/.test(a.loesung) && !pruefeAntwort(a, getippt).richtig) m.push(`Format term: Die mit „^“ getippte Lösung ${getippt} wird nicht als richtig erkannt`);
    const w = (a.typischeFehler ?? []).map((f) => f.wert);
    if (new Set(w).size !== w.length) m.push('Format term: typischer Fehler doppelt');
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      const e = pruefeAntwort(a, f.wert);
      if (e.richtig || e.nachbessern || e.fehlvorstellung !== f.fehlvorstellung) m.push(`Format term: Der typische Fehler ${f.wert} wird nicht erkannt`);
    }
    for (const v of new Set(a.loesung.match(/[a-z]/g) ?? [])) if (!(a.variablen ?? []).includes(v)) m.push(`Format term: Die Taste für ${v} fehlt`);
  }
  if (a.format === 'auswahl') {
    for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
    if (!a.optionen.some((o) => o.richtig)) m.push('Format auswahl: keine richtige Antwort');
  }
  if (!['zahl', 'dezimal', 'luecken', 'auswahl', 'zuordnen', 'term'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}
const TIEF = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ⁿ': 'n', 'ᵐ': 'm', 'ᵏ': 'k', 'ˣ': 'x' };
const tief = (t) => [...t].map((c) => TIEF[c] ?? c).join('');

// ---------- Regeln der Fragerunde ----------
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).flat(), ...(a.format === 'term' ? [a.loesung] : [])].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe sagt, ob der Taschenrechner erlaubt ist (taschenrechner: true oder false)');
  if (a.taschenrechner && (!['M', 'E'].includes(a.niveau) || !/^10\.2\.(4-W2|6-P1)$/.test(a.lernziel))) m.push('den Taschenrechner gibt es nur ab M in W2 und P1');
  if (/\bRunde\b/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (a.heftaufgabe && !/Kontrollwert/.test(a.text)) m.push('eine Heftaufgabe nennt einen Kontrollwert');
  if (a.format === 'term' && !['M', 'E'].includes(a.niveau)) m.push('die Term-Eingabe gibt es erst ab M');
  if (/[ⁿᵐᵏˣ]/.test(sicht) && a.niveau !== 'E') m.push('Variablen im Exponenten gibt es nur auf E');
  if (a.format === 'term' && /[ⁿᵐᵏˣ]/.test(a.loesung)) m.push('Variablen im Exponenten nur als Auswahl oder Lücke');
  const hochbruch = new RegExp(`[${SUP}]⁄[${SUP}]`).test(sicht) || /\{\{hoch\w*\}\}⁄\{\{hoch/.test(a.text);
  if (hochbruch && !/^10\.2\.[56]-/.test(a.lernziel)) m.push('Brüche als Exponent gibt es nur in 2.5 und 2.6');
  if (hochbruch && ['F', 'G'].includes(a.niveau) && /[⁰¹²³⁴⁵⁶⁷⁸⁹]⁄(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]{2,}|[⁰¹⁶⁷⁸⁹])/.test(sicht) && a.niveau === 'F') m.push('auf F nur ½ und ⅓ als Exponent');
  if (hochbruch && a.format === 'term' && !a.hochbruch) m.push('Term-Eingabe mit Bruch als Exponent braucht hochbruch: true');
  if (/^10\.2\.5-/.test(a.lernziel) && /[a-z](?:[⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+⁄|\{\{hoch)|[√∛∜][a-z(]/.test(a.text) && !a.text.includes(ALLE)) m.push(`mit Variablen steht in 2.5 der Satz „${ALLE}“`);
  if (/Hochzahl|Grundzahl/.test(sicht)) m.push('ab Klasse 10 heißt es Basis und Exponent');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild && !BILDER.includes(a.bild.art)) m.push(`Bild der Art ${a.bild.art} gibt es in diesem Kapitel nicht`);
  return m;
}

export function pruefePotenz10Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält|tippt|Zeile \d|Prüfe|Beurteile/.test(z))) for (const g of potenz10Gleichungen(/Setze/.test(text) ? `Setze\n${zeile}` : zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of potenz10Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  for (const h of Object.values(a.hilfen ?? {}).flat()) for (const g of potenz10Gleichungen(h)) if (!g.ok) m.push(`Gleichung in der Hilfe stimmt nicht: ${g.ganz}`);
  return m;
}
