// Prüfungen für Klasse 8, Kapitel 4 „Lineare Gleichungssysteme“ (ADR 0071).
// Der Prüfer rechnet jede Aufgabe unabhängig vom Erzeuger nach: Er liest die Gleichungen als Text, bestimmt ihre Vorzahlen durch Einsetzen,
// löst das System selbst und vergleicht mit Zahlenpaar, Lücken, Antworten, Bildern und Wertetabellen. Gerechnet wird mit Brüchen.
// Dazu kommen die Regeln aus der Fragerunde mit Nils (2026-12-02): Zahlenpaar (x; y), Schnittpunkt S(x|y), kein L = {…}, „Schnittpunkt“
// auf allen Stufen, F mit natürlichen Zahlen und ohne Umformungskette, G ohne Brüche, Punktprobe ab G, Heftaufgaben nur auf M und E.
// tools/pruefe-pool.mjs ruft pruefeLgs8Aufgabe für jede Aufgabe mit einem Lernziel 8.4.… auf.

import { termWert, liesTerm, gleichwertig } from '../src/schueler/term.js';
import { rGleichungen } from './pruefe-rational.mjs';
import { bildMaengel, fehlerMaengel, optionenMaengel, lies } from './pruefe-funktionen8.mjs';

// Rechnungen mit Zahlen. Bruchstücke aus Gleichungen mit Variablen („x + 5 = 2x + 4“) zählen nicht.
export const lgs8Gleichungen = (text) => {
  const t = String(text ?? '');
  return rGleichungen(t).filter((g) => {
    const i = t.indexOf(g.ganz);
    if (/^0 = −?\d+$/.test(g.ganz.trim())) return false; // „0 = 5“ ist in 4.6 eine Aussage, keine Rechnung
    if (i < 0) return true;
    return !/[xyab)]\s*$/.test(t.slice(0, i)) && !/^\s*[xyab(]/.test(t.slice(i + g.ganz.length)) && !/^\s*[+−·:]\s/.test(g.ganz);
  });
};
// Zählt auf F als Bild: die Wertetabelle zum Ausfüllen.
export const lgs8HatBild = (a) => a.tabelle?.art === 'werte';

// ---------- Brüche ----------
const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const d = ggT(z, n); return { z: z / d, n: n / d }; };
const plus = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n), minus = (a, b) => plus(a, Q(-b.z, b.n));
const mal = (a, b) => Q(a.z * b.z, a.n * b.n), durch = (a, b) => Q(a.z * b.n, a.n * b.z);
const gleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
const NULL = Q(0);
const zeige = (v) => (v ? (v.n === 1 ? String(v.z) : `${v.z}/${v.n}`) : '?');
const alsText = (v) => (v.n === 1 ? String(v.z) : `${v.z}/${v.n}`).replace('-', '−');

// ---------- Gleichungen lesen ----------
const tw = (text, x, y) => { const w = termWert(String(text), { x: alsText(x), y: alsText(y) }); return w ? Q(Number(w.z), Number(w.n)) : null; };
// „2x + 3y = 12“ als a·x + b·y = c. Liefert null, wenn die Gleichung nicht linear in x und y ist.
export function koeff(text) {
  const teile = String(text ?? '').split(' = ');
  if (teile.length !== 2) return null;
  const f = (x, y) => { const l = tw(teile[0], Q(x), Q(y)), r = tw(teile[1], Q(x), Q(y)); return l && r ? minus(l, r) : null; };
  const f00 = f(0, 0), f10 = f(1, 0), f01 = f(0, 1), f23 = f(2, 3);
  if (!f00 || !f10 || !f01 || !f23) return null;
  const a = minus(f10, f00), b = minus(f01, f00), c = Q(-f00.z, f00.n);
  if (!gleich(f23, plus(plus(mal(a, Q(2)), mal(b, Q(3))), f00))) return null;
  return { a, b, c };
}
const erfuellt = (k, x, y) => gleich(plus(mal(k.a, x), mal(k.b, y)), k.c);
function loese(k1, k2) {
  const det = minus(mal(k1.a, k2.b), mal(k2.a, k1.b));
  if (det.z !== 0) return { art: 'eine', x: durch(minus(mal(k1.c, k2.b), mal(k2.c, k1.b)), det), y: durch(minus(mal(k1.a, k2.c), mal(k2.a, k1.c)), det) };
  const gleichC = gleich(mal(k1.a, k2.c), mal(k2.a, k1.c)) && gleich(mal(k1.b, k2.c), mal(k2.b, k1.c));
  return { art: gleichC ? 'unendlich' : 'keine' };
}
const dieselbe = (k1, k2) => loese(k1, k2).art === 'unendlich' && (k1.a.z !== 0 || k1.b.z !== 0);
// Lösung einer Gleichung mit einer Variable.
function wurzel(text, v) {
  const teile = String(text ?? '').split(' = ');
  if (teile.length !== 2) return null;
  const f = (t) => { const e = { [v]: String(t) }, l = termWert(teile[0], e), r = termWert(teile[1], e); return l && r ? minus(Q(Number(l.z), Number(l.n)), Q(Number(r.z), Number(r.n))) : null; };
  const f0 = f(0), f1 = f(1);
  if (!f0 || !f1 || gleich(f0, f1)) return null;
  return durch(f0, minus(f0, f1));
}
const ANZAHL = { eine: 'genau eine Lösung', keine: 'keine Lösung', unendlich: 'unendlich viele Lösungen' };

// ---------- Format ----------
const gitterVon = (a) => (a.format === 'gitter' ? a.gitter : a.bild?.art === 'gitter' ? a.bild : null);
const wahlMaengel = (t, a, fv) => (t?.optionen ? optionenMaengel(t.optionen, a, fv, false) : ['Auswahlteil ohne Antworten']);
function gleichungMaengel(a, fv) {
  const m = [];
  if (a.system?.length !== 2 || a.system.some((g) => !koeff(g))) return ['Format gleichung: system mit zwei linearen Gleichungen in x und y'];
  if (!['kette', 'ergebnis', 'paar'].includes(a.weg)) m.push('Format gleichung: weg ist kette, ergebnis oder paar');
  if (a.paar?.loesung?.length !== 2 || a.paar.loesung.some((t) => !lies(t))) return [...m, 'Format gleichung: paar mit zwei Zahlen'];
  if (a.niveau === 'F' && a.weg === 'kette') m.push('auf F gibt es keine Umformungskette');
  if (a.niveau === 'F' && a.punktprobe) m.push('die Punktprobe als eigener Teil steht erst ab G');
  if (a.weg === 'kette') {
    if (!a.ansatz) m.push('Format gleichung: Die Kette beginnt mit dem Ansatz (ansatz: true)');
    if (!(a.zeilen >= 1 && a.zeilen <= 8)) m.push('Format gleichung: 1 bis 8 Zeilen');
    if (a.niveau === 'G' ? !(a.schritte?.length >= 2) : a.schritte) m.push('die Auswahl der Umformung gibt es nur auf G');
    for (const f of a.ansatzFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (gleich(wurzel(f.gleichung, a.variable ?? 'x'), lies(a.loesung))) m.push(`falscher Ansatz ${f.gleichung} hat die richtige Lösung`); }
  }
  if (a.weg !== 'paar') {
    const v = a.variable ?? 'x';
    if (!gleich(wurzel(a.gleichung, v), lies(a.loesung))) m.push(`Format gleichung: ${a.gleichung} hat nicht die Lösung ${v} = ${a.loesung}`);
    if (new RegExp(v === 'x' ? 'y' : 'x').test(a.gleichung)) m.push('Format gleichung: Der Ansatz enthält nur eine Variable');
  }
  if (a.weg === 'ergebnis' && !String(a.text).includes(a.gleichung) && !String(a.ergebnistext ?? '').includes(a.gleichung)) m.push('Format gleichung: Ohne Kette steht der Ansatz im Auftrag');
  for (const f of a.paar.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (f.wert?.length !== 2 || f.wert.every((t, i) => gleich(lies(t), lies(a.paar.loesung[i])))) m.push('Zahlenpaar: typischer Fehler ist gleich der Lösung'); }
  for (const t of a.vorab ?? []) m.push(...(t.art === 'wahl' ? wahlMaengel(t, a, fv) : ['Format gleichung: Vor der Rechnung steht nur eine Auswahl']));
  if (a.fuer) m.push(...wahlMaengel(a.fuer, a, fv));
  if (a.antwort) m.push(...wahlMaengel(a.antwort, a, fv));
  if (a.aufstellen) { if (!liesTerm(a.aufstellen.loesung)) m.push('Format gleichung: aufstellen ohne lesbaren Term'); for (const f of a.aufstellen.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (gleichwertig(f.wert, a.aufstellen.loesung)) m.push('aufstellen: typischer Fehler ist gleichwertig zur Lösung'); } }
  if ((a.vorab || a.aufstellen || a.fuer) && (a.niveau === 'F')) m.push('auf F hat die Aufgabe keine Teile vor der Rechnung');
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  switch (a.format) {
    case 'zahl': m.push(...fehlerMaengel(a, fv, 'Zahl')); break;
    case 'auswahl': m.push(...optionenMaengel(a.optionen, a, fv, a.mehrfach)); break;
    case 'luecken': {
      const namen = [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]);
      if (!namen.length) m.push('Format luecken ohne Lücke im Text');
      for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
      for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke im Text`);
      break;
    }
    case 'tabelle': {
      const t = a.tabelle;
      if (t?.art !== 'werte' || t.zeilen?.length !== 2 || t.zeilen[0].length !== t.zeilen[1].length || t.zeilen[0].length < 3) { m.push('Format tabelle: Wertetabelle mit zwei gleich langen Zeilen'); break; }
      const lk = t.zeilen.flat().filter((c) => typeof c === 'object' && c !== null).map((c) => c.luecke);
      if (!lk.length) m.push('Wertetabelle ohne Lücke');
      for (const n of lk) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
      break;
    }
    case 'gitter': {
      if (!['punkte', 'linie', 'linien'].includes(a.eingabe)) { m.push(`Format gitter: Eingabe ${a.eingabe} gibt es in diesem Kapitel nicht`); break; }
      const g = a.gitter, [ox, oy] = g.ursprung ?? [0, 0], drin = ([x, y]) => Number.isInteger(x) && Number.isInteger(y) && x >= -ox && x <= g.b - ox && y >= -oy && y <= g.h - oy;
      if (a.eingabe === 'punkte') {
        if (!a.loesung?.length || !a.loesung.every(drin)) m.push('Format gitter: Die Lösung sind Gitterpunkte im Bild');
        for (const f of a.typischeFehler ?? []) { if (!f.punkte?.every(drin)) m.push('typischer Fehler liegt nicht auf Gitterpunkten im Bild'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
      } else if (a.eingabe === 'linie') {
        if (!['gerade', 'parallel'].includes(a.bedingung?.art)) m.push('Format gitter: Bedingung gerade oder parallel');
        if (a.beispiel?.length !== 2 || !a.beispiel.every(drin)) m.push('Format gitter: Das Beispiel sind zwei Gitterpunkte im Bild');
        for (const f of a.typischeFehler ?? []) if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      } else {
        if (a.niveau === 'F' || a.niveau === 'G') m.push('zwei Geraden zeichnet das Kind erst ab M');
        if (a.bedingungen?.length !== 2 || a.bedingungen.some((b) => b?.art !== 'gerade' || !drin(b.a) || !drin(b.b))) m.push('Format gitter: zwei Bedingungen der Art gerade mit Gitterpunkten im Bild');
        if (a.beispiel?.length !== 2 || !a.beispiel.every((l) => l?.length === 2 && l.every(drin))) m.push('Format gitter: Das Beispiel sind zwei Geraden mit je zwei Gitterpunkten');
        for (const f of a.typischeFehler ?? []) if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      }
      if (a.nachfrage) m.push(...optionenMaengel(a.nachfrage.optionen, a, fv, false));
      break;
    }
    case 'term': {
      if (a.niveau === 'F' || a.niveau === 'G') m.push('die Term-Eingabe gibt es erst ab M');
      if (!liesTerm(a.loesung)) { m.push('Format term: Die Lösung lässt sich nicht lesen'); break; }
      if (a.form !== 'frei') m.push('Format term: In diesem Kapitel zählt jeder gleichwertige Term (form: frei)');
      for (const f of a.typischeFehler ?? []) { if (gleichwertig(f.wert, a.loesung)) m.push('typischer Fehler ist gleichwertig zur Lösung'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
      break;
    }
    case 'zuordnen':
      if (!(a.paare?.length >= 3) || a.paare.length > 5) m.push('Format zuordnen: drei bis fünf Paare');
      else if (new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Format zuordnen: Jede Seite kommt nur einmal vor');
      break;
    case 'sachaufgabe':
      if (!(a.teile?.length >= 2) || a.teile.length > 4) { m.push('Format sachaufgabe: zwei bis vier Teile'); break; }
      a.teile.forEach((t, i) => m.push(...(t.optionen ? optionenMaengel(t.optionen, a, fv, t.mehrfach) : fehlerMaengel(t, fv, `Teil ${i + 1}`))));
      break;
    case 'gleichung': m.push(...gleichungMaengel(a, fv)); break;
    default: m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  }
  return m;
}

// ---------- Sprache ----------
const alleTexte = (a) => [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.teile ?? []).flatMap((t) => [t.text, ...(t.optionen ?? []).map((o) => o.text)]), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), a.nachfrage?.text, ...(a.nachfrage?.optionen ?? []).map((o) => o.text),
  ...(a.vorab ?? []).flatMap((t) => [t.text, ...(t.optionen ?? []).map((o) => o.text)]), a.fuer?.text, ...(a.fuer?.optionen ?? []).map((o) => o.text), a.antwort?.text, ...(a.antwort?.optionen ?? []).map((o) => o.text), a.kettentext, a.ergebnistext, a.paar?.text, ...(a.system ?? []), ...Object.values(a.hilfen ?? {})].filter(Boolean);
function sprachMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau), alle = alleTexte(a).join('\n');
  if (/\bL\s*=\s*\{|Lösungsmenge/.test(alle)) m.push('keine Lösungsmenge L = {…}: Die Lösung ist ein Zahlenpaar (x; y)');
  if (/Kreuzung/.test(alle)) m.push('in Kapitel 4 heißt es auf allen Stufen „Schnittpunkt“, nicht „Kreuzung“');
  if (/\bf\(x\)|Graph|Ursprung/.test(alle)) m.push('nur y = mx + b, „Schaubild“ und „Nullpunkt“ (kein f(x), Graph, Ursprung)');
  if (/(?:Zahlenpaar|Lösung)(?:e|en|s)? \(−?\d+(?:[,⁄]\d+)?\|/.test(alle)) m.push('ein Zahlenpaar schreibt man (x; y), nur ein Punkt mit Namen hat den senkrechten Strich: S(x|y)');
  if (/[A-Z]\(−?\d+(?:[,⁄]\d+)?;/.test(alle)) m.push('ein Punkt mit Namen hat den senkrechten Strich: S(x|y)');
  if (/(?<![−\d,⁄])-\d/.test(alle)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (stufe === 0 && /−\d|\d,\d|⁄/.test(alle)) m.push('auf F stehen nur natürliche Zahlen (keine negativen Zahlen, Brüche und Dezimalzahlen)');
  if (stufe === 1 && /\d,\d|⁄/.test(alle)) m.push('auf G stehen nur ganze Zahlen (keine Brüche und Dezimalzahlen)');
  if (/\b1[xy]\b|\b0[xy]\b/.test(alle)) m.push('kein „1x“ und kein „0x“ in Texten');
  if (/\+ −|− −/.test(alle)) m.push('zwei Rechenzeichen stehen hintereinander');
  if (a.heftaufgabe && stufe < 2) m.push('Heftaufgaben stehen nur auf M und E');
  if (a.heftaufgabe && a.format !== 'zahl') m.push('eine Heftaufgabe hat einen Kontrollwert (Zahl)');
  if (a.heftaufgabe && !/^Im Heft:/.test(a.text)) m.push('der Auftrag einer Heftaufgabe beginnt mit „Im Heft:“');
  if (a.punktprobe && a.format === 'gleichung' && stufe < 1) m.push('die Punktprobe als eigener Teil steht erst ab G');
  return m;
}

// ---------- Nachweise ----------
const polaritaet = (text) => (/^(Nein|Falsch|Das stimmt nicht)/.test(text) ? false : /^(Ja|Richtig|Das stimmt)(?![a-zäöü])/.test(text) ? true : null);
function passtUrteil(a, soll) {
  if (a.format !== 'auswahl' || a.mehrfach) return [];
  const r = a.optionen.filter((o) => o.richtig).map((o) => polaritaet(o.text)).filter((p) => p != null);
  return r.some((p) => p !== soll) ? [`Nachweis: Die richtige Antwort sagt ${soll ? 'Nein' : 'Ja'}, gerechnet ist ${soll ? 'Ja' : 'Nein'}`] : [];
}
const zahlenIn = (text) => [...String(text).matchAll(/−?\d+(?:[,⁄]\d+)?/g)].map((x) => lies(x[0]));
const richtige = (a) => (a.optionen ?? []).filter((o) => o.richtig);
// Steht das Zahlenpaar (in dieser Reihenfolge) in einer richtigen Antwort?
const paarInText = (text, x, y) => { const z = zahlenIn(String(text).replace(/\(\d\)/g, '')); return z.some((v, i) => gleich(v, x) && gleich(z[i + 1], y)); };
function zielWert(a, ziel) {
  if (ziel === 'loesung') return a.format === 'term' ? (() => { const w = termWert(a.loesung, {}); return w ? Q(Number(w.z), Number(w.n)) : null; })() : lies(a.loesung);
  if (ziel?.luecke) return lies(a.luecken?.[ziel.luecke]?.loesung);
  if (ziel?.teil != null) return lies(a.teile?.[ziel.teil]?.loesung);
  return null;
}
const linieKoeff = (l) => { const [x1, y1] = l.a, [x2, y2] = l.b; return { a: Q(y2 - y1), b: Q(x1 - x2), c: Q((y2 - y1) * x1 + (x1 - x2) * y1) }; };
const bildLinien = (b) => (b?.linien ?? []).filter((l) => l.art === 'gerade' || l.art == null);
const linienPassen = (linien, ks) => linien.length === ks.length && ks.every((k, i) => dieselbe(k, linieKoeff(linien[i])));
function nachweisMaengel(a) {
  const m = [], nw = a.nachweis;
  if (!Array.isArray(nw) || !nw.length) return ['Nachweis fehlt'];
  const g = gitterVon(a);
  for (const e of nw) {
    if (typeof e === 'string') { const gl = lgs8Gleichungen(e); if (!gl.length) m.push(`Nachweis: keine Rechnung in „${e}“`); for (const x of gl) if (!x.ok) m.push(`Nachweis: Rechnung stimmt nicht: ${x.ganz}`); continue; }
    const ks = (e.gleichungen ?? (e.gleichung ? [e.gleichung] : [])).map(koeff);
    if (ks.some((k) => !k) && e.art !== 'ansatz') { m.push(`Nachweis ${e.art}: Gleichung nicht lesbar (${(e.gleichungen ?? [e.gleichung]).join('; ')})`); continue; }
    const X = e.x != null ? lies(e.x) : null, Y = e.y != null ? lies(e.y) : null;
    switch (e.art) {
      case 'frei': if (!e.grund) m.push('Nachweis frei ohne Grund'); break;
      case 'urteil': m.push(...passtUrteil(a, e.stimmt)); break;
      case 'system': {
        const l = loese(ks[0], ks[1]);
        if (l.art !== 'eine' || !gleich(l.x, X) || !gleich(l.y, Y)) { m.push(`Nachweis system: gerechnet ${l.art === 'eine' ? `(${zeige(l.x)}; ${zeige(l.y)})` : l.art}, angegeben (${e.x}; ${e.y})`); break; }
        if (a.system && (a.system[0] !== e.gleichungen[0] || a.system[1] !== e.gleichungen[1])) m.push('Nachweis system: Die Gleichungen sind nicht die der Aufgabe');
        const z = e.ziel;
        if (z === 'paar') { if (!gleich(lies(a.paar?.loesung?.[0]), l.x) || !gleich(lies(a.paar?.loesung?.[1]), l.y)) m.push(`Nachweis system: Das Zahlenpaar der Aufgabe ist nicht (${zeige(l.x)}; ${zeige(l.y)})`); }
        else if (z?.luecken) { if (!gleich(lies(a.luecken?.[z.luecken[0]]?.loesung), l.x) || !gleich(lies(a.luecken?.[z.luecken[1]]?.loesung), l.y)) m.push(`Nachweis system: Die Lücken nennen nicht (${zeige(l.x)}; ${zeige(l.y)})`); }
        else if (z === 'option') { if (!richtige(a).length || !richtige(a).every((o) => paarInText(o.text, l.x, l.y))) m.push(`Nachweis system: (${zeige(l.x)}; ${zeige(l.y)}) steht nicht in der richtigen Antwort`); }
        else if (z?.nachfrage) { const r = (a.nachfrage?.optionen ?? []).filter((o) => o.richtig); if (r.length !== 1 || !paarInText(r[0].text, l.x, l.y)) m.push(`Nachweis system: Die Nachfrage nennt nicht S(${zeige(l.x)}|${zeige(l.y)})`); }
        else if (z?.wert) { if (!gleich(lies(a.loesung), z.wert === 'x' ? l.x : l.y)) m.push(`Nachweis system: Die Lösung ist nicht der ${z.wert}-Wert ${zeige(z.wert === 'x' ? l.x : l.y)}`); }
        else if (z?.antwort) { const r = (a.antwort?.optionen ?? []).filter((o) => o.richtig); if (r.length !== 1) m.push('Nachweis system: Antwortsatz fehlt'); }
        break;
      }
      case 'ansatz': {
        const w = wurzel(e.gleichung, e.variable);
        if (!gleich(w, lies(e.wert))) { m.push(`Nachweis ansatz: ${e.gleichung} hat die Lösung ${zeige(w)}, angegeben ${e.wert}`); break; }
        if (a.gleichung !== e.gleichung) m.push('Nachweis ansatz: nicht die Gleichung der Aufgabe');
        const s = nw.find((x) => x?.art === 'system');
        if (!s || !gleich(lies(e.variable === 'y' ? s.y : s.x), w)) m.push('Nachweis ansatz: Die Lösung passt nicht zum Zahlenpaar');
        break;
      }
      case 'erfuellt': {
        const ist = erfuellt(ks[0], X, Y);
        if (ist !== (e.ist ?? true)) { m.push(`Nachweis erfuellt: (${e.x}; ${e.y}) ${ist ? 'löst' : 'löst nicht'} ${e.gleichung}`); break; }
        if (e.urteil) m.push(...passtUrteil(a, ist));
        if (e.ziel === 'x' || e.ziel === 'y') { if (!gleich(lies(a.loesung), e.ziel === 'x' ? X : Y)) m.push(`Nachweis erfuellt: Die Lösung ist nicht der ${e.ziel}-Wert ${e.ziel === 'x' ? e.x : e.y}`); }
        else if (e.ziel) { if (!gleich(zielWert(a, e.ziel), Y)) m.push(`Nachweis erfuellt: Die Lücke nennt nicht ${e.y}`); }
        break;
      }
      case 'keineloesung': if (erfuellt(ks[0], X, Y) && erfuellt(ks[1], X, Y)) m.push(`Nachweis keineloesung: (${e.x}; ${e.y}) löst beide Gleichungen`); break;
      case 'anzahl': {
        const l = loese(ks[0], ks[1]);
        if (l.art !== e.anzahl) { m.push(`Nachweis anzahl: gerechnet ${l.art}, angegeben ${e.anzahl}`); break; }
        if (e.ziel === 'option' && !richtige(a).every((o) => o.text.includes(ANZAHL[l.art]) || (e.wort && o.text.includes(e.wort)))) m.push(`Nachweis anzahl: Die richtige Antwort nennt nicht „${ANZAHL[l.art]}“`);
        if (e.ziel?.teil != null) { const r = (a.teile?.[e.ziel.teil]?.optionen ?? []).filter((o) => o.richtig); if (r.length !== 1 || !r[0].text.includes(ANZAHL[l.art])) m.push(`Nachweis anzahl: Teil ${e.ziel.teil + 1} nennt nicht „${ANZAHL[l.art]}“`); }
        if (e.ziel === 'antwort') { const r = (a.antwort?.optionen ?? []).filter((o) => o.richtig); if (r.length !== 1 || !r[0].text.includes(ANZAHL[l.art])) m.push(`Nachweis anzahl: Der Antwortsatz nennt nicht „${ANZAHL[l.art]}“`); }
        break;
      }
      case 'gleichegleichung': { const k1 = koeff(e.von), k2 = koeff(e.nach);
        if (!k1 || !k2) { m.push('Nachweis gleichegleichung: Gleichung nicht lesbar'); break; }
        if (dieselbe(k1, k2) !== (e.ist ?? true)) m.push(`Nachweis gleichegleichung: ${e.von} und ${e.nach} sind ${dieselbe(k1, k2) ? 'dieselbe Gerade' : 'verschiedene Geraden'}`);
        break; }
      case 'bildsystem': if (!g || !linienPassen(bildLinien(g).slice(0, ks.length), ks) || (e.genau !== false && bildLinien(g).length !== ks.length)) m.push('Nachweis bildsystem: Die Geraden im Bild passen nicht zu den Gleichungen'); break;
      case 'bildkarte': for (const o of a.optionen ?? []) { const passt = linienPassen(bildLinien(o.bild), ks); if (passt !== Boolean(o.richtig)) m.push(`Nachweis bildkarte: Bild ${o.text} ${passt ? 'passt' : 'passt nicht'} zu den Gleichungen`); } break;
      case 'kartenanzahl': for (const o of a.optionen ?? []) { const l = bildLinien(o.bild), art = l.length === 1 ? 'unendlich' : l.length === 2 ? loese(linieKoeff(l[0]), linieKoeff(l[1])).art : null; if ((art === e.anzahl) !== Boolean(o.richtig)) m.push(`Nachweis kartenanzahl: Bild ${o.text} zeigt ${art}`); } break;
      case 'bildanzahl': { const l = bildLinien(g), art = l.length === 1 ? 'unendlich' : l.length === 2 ? loese(linieKoeff(l[0]), linieKoeff(l[1])).art : null; if (art !== e.anzahl) m.push(`Nachweis bildanzahl: Das Bild zeigt ${art}, angegeben ${e.anzahl}`); break; }
      case 'tabellen': {
        const t = a.bild?.art === 'wertetabellen' ? a.bild.tabellen : null;
        if (!t || t.length !== ks.length) { m.push('Nachweis tabellen: Zu jeder Gleichung gehört eine Wertetabelle im Bild'); break; }
        t.forEach((tab, i) => tab.zeilen[0].slice(1).forEach((xt, j) => { const yt = tab.zeilen[1][j + 1]; if (yt === '?' || xt === '?') return; if (!erfuellt(ks[i], lies(xt), lies(yt))) m.push(`Nachweis tabellen: (${xt}; ${yt}) löst Gleichung (${i + 1}) nicht`); }));
        break;
      }
      case 'wertetab': {
        const t = a.tabelle, zelle = (c) => (typeof c === 'object' && c !== null ? lies(a.luecken?.[c.luecke]?.loesung) : lies(c));
        if (!t) { m.push('Nachweis wertetab: Tabelle fehlt'); break; }
        t.zeilen[0].slice(1).forEach((c, j) => { const x = zelle(c), y = zelle(t.zeilen[1][j + 1]); if (!x || !y || !erfuellt(ks[0], x, y)) m.push(`Nachweis wertetab: Spalte ${j + 1} löst ${e.gleichung} nicht`); });
        break;
      }
      case 'punktegl': if (!(a.loesung ?? []).length || !a.loesung.every(([x, y]) => erfuellt(ks[0], Q(x), Q(y)))) m.push(`Nachweis punktegl: Nicht jeder Punkt löst ${e.gleichung}`); break;
      case 'zeichnen': { const M = lies(e.m), B = lies(e.b), auf = ([x, y]) => gleich(plus(mal(M, Q(x)), B), Q(y));
        if (a.bedingung?.art !== 'gerade' || !auf(a.bedingung.a) || !auf(a.bedingung.b) || !a.beispiel.every(auf)) m.push('Nachweis zeichnen: Bedingung und Beispiel liegen nicht auf der Geraden');
        for (const f of a.typischeFehler ?? []) if (f.bedingung?.art === 'gerade' && auf(f.bedingung.a) && auf(f.bedingung.b)) m.push('Nachweis zeichnen: Ein typischer Fehler ist die richtige Gerade');
        break; }
      case 'linien': a.bedingungen.forEach((b, i) => { if (!erfuellt(ks[i], Q(b.a[0]), Q(b.a[1])) || !erfuellt(ks[i], Q(b.b[0]), Q(b.b[1])) || !a.beispiel[i].every(([x, y]) => erfuellt(ks[i], Q(x), Q(y)))) m.push(`Nachweis linien: Gerade ${i + 1} passt nicht zu ${e.gleichungen[i]}`); });
        for (const f of a.typischeFehler ?? []) if (ks.some((k) => dieselbe(k, linieKoeff(f.bedingung)))) m.push('Nachweis linien: Ein typischer Fehler ist eine richtige Gerade');
        break;
      case 'parallelzu': { const k = ks[0], l = a.bedingung;
        if (l?.art !== 'parallel' || !dieselbe(k, linieKoeff({ a: l.zu[0], b: l.zu[1] }))) { m.push('Nachweis parallelzu: Die Gerade im Bild passt nicht zur Gleichung'); break; }
        const kb = linieKoeff({ a: a.beispiel[0], b: a.beispiel[1] });
        if (loese(k, kb).art !== 'keine') m.push('Nachweis parallelzu: Das Beispiel ist nicht parallel');
        break; }
      case 'lueckengl': { const M = lies(e.m), B = lies(e.b), lm = lies(a.luecken?.m?.loesung), lb = a.luecken?.b ? lies(a.luecken.b.loesung) : NULL, minusB = /− \{\{b\}\}/.test(a.text);
        if (!gleich(lm, M) || !gleich(minusB ? Q(-lb.z, lb.n) : lb, B)) m.push(`Nachweis lueckengl: Die Lücken nennen nicht y = ${e.m}x + ${e.b}`);
        break; }
      case 'termgl': { const M = lies(e.m), B = lies(e.b), w0 = tw(a.loesung, Q(0), Q(0)), w1 = tw(a.loesung, Q(1), Q(0));
        if (!gleich(w0, B) || !gleich(w1, plus(M, B))) m.push(`Nachweis termgl: Die Lösung ist nicht ${e.m}x + ${e.b}`);
        break; }
      case 'auswert': { const w = tw(e.term, X, Y);
        if (!gleich(w, lies(e.wert))) { m.push(`Nachweis auswert: ${e.term} hat für (${e.x}; ${e.y}) den Wert ${zeige(w)}`); break; }
        if (e.ziel && e.ziel !== 'option' && !gleich(zielWert(a, e.ziel), w)) m.push(`Nachweis auswert: Die Lösung nennt nicht ${zeige(w)}`);
        if (e.ziel === 'option' && !richtige(a).every((o) => zahlenIn(o.text).some((v) => gleich(v, w)))) m.push(`Nachweis auswert: ${zeige(w)} steht nicht in der richtigen Antwort`);
        break; }
      case 'anzahlpaare': { let k = 0; for (let x = 1; x <= 200; x++) { const y = durch(minus(ks[0].c, mal(ks[0].a, Q(x))), ks[0].b); if (y.n === 1 && y.z >= 1) k++; }
        if (k !== e.anzahl || !gleich(lies(a.loesung), Q(k))) m.push(`Nachweis anzahlpaare: gezählt ${k}, angegeben ${e.anzahl}`);
        break; }
      case 'optionsysteme': for (const o of a.optionen ?? []) { const t = o.text.split(' und ').map(koeff); if (t.length !== 2 || t.some((k) => !k)) { m.push(`Nachweis optionsysteme: „${o.text}“ nicht lesbar`); continue; } const ok = e.anzahl ? loese(t[0], t[1]).art === e.anzahl : erfuellt(t[0], X, Y) && erfuellt(t[1], X, Y); if (ok !== Boolean(o.richtig)) m.push(`Nachweis optionsysteme: „${o.text}“ ist ${ok ? 'richtig' : 'falsch'}`); } break;
      case 'zuordnunganzahl': for (const p of a.paare ?? []) { const t = p.links.split(' und ').map(koeff); if (t.length !== 2 || t.some((k) => !k) || !p.rechts.includes(ANZAHL[loese(t[0], t[1]).art])) m.push(`Nachweis zuordnunganzahl: „${p.links}“ passt nicht zu „${p.rechts}“`); } break;
      case 'ansatzoption': { const kern = (t) => String(t).replace(/^.*(?:Richtig ist|richtig ist|:) /, '').replace(/\.$/, ''), W = lies(e.wert);
        for (const o of a.optionen ?? []) { if (polaritaet(o.text) === true && !/Richtig ist/.test(o.text)) continue; const w = wurzel(kern(o.text), e.variable); if (gleich(w, W) !== Boolean(o.richtig)) m.push(`Nachweis ansatzoption: „${o.text}“ hat ${gleich(w, W) ? 'die' : 'nicht die'} Lösung ${e.variable} = ${e.wert}`); }
        break; }
      case 'gleicheoption': { const kern = (t) => String(t).replace(/^.*(?:Richtig ist|richtig ist|:) /, '').replace(/\.$/, ''), k0 = koeff(e.von);
        for (const o of a.optionen ?? []) { if (polaritaet(o.text) === true && !/Richtig ist/.test(o.text)) continue; const k = koeff(kern(o.text)); if (!k) { m.push(`Nachweis gleicheoption: „${o.text}“ nicht lesbar`); continue; } if (dieselbe(k0, k) !== Boolean(o.richtig)) m.push(`Nachweis gleicheoption: „${o.text}“ ist ${dieselbe(k0, k) ? 'gleichwertig' : 'nicht gleichwertig'}`); }
        break; }
      case 'wegfall': { const [k1, k2] = ks, c1 = e.weg === 'y' ? k1.b : k1.a, c2 = e.weg === 'y' ? k2.b : k2.a, ist = c1.z === 0 ? null : gleich(c1, Q(-c2.z, c2.n)) ? 'plus' : gleich(c1, c2) ? 'minus' : null;
        if (ist !== e.rechnung) m.push(`Nachweis wegfall: ${e.weg} fällt bei ${ist ?? 'keiner Rechnung'} weg, angegeben ${e.rechnung}`);
        const r = richtige(a);
        if (a.format === 'auswahl' && e.ziel !== false && r.length === 1 && !new RegExp(ist === 'plus' ? '^Addi|addier|Additions' : '^Subtra|subtrahier|Subtraktions').test(r[0].text)) m.push('Nachweis wegfall: Die richtige Antwort nennt die andere Rechnung');
        break; }
      default: m.push(`Nachweis der Art ${e.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}

export function pruefeLgs8Aufgabe(a, fehlvorstellungen) {
  const m = formatMaengel(a, fehlvorstellungen);
  if (m.some((x) => /^Format/.test(x))) return m;
  m.push(...sprachMaengel(a));
  for (const b of [a.bild, a.format === 'gitter' ? { art: 'gitter', ...a.gitter } : null, ...(a.optionen ?? []).map((o) => o.bild)].filter(Boolean)) m.push(...bildMaengel(b, a.niveau).map((x) => `Bild: ${x}`));
  if ((a.optionen ?? []).some((o) => o.bild) && !(a.optionen ?? []).every((o) => o.bild)) m.push('Bildkarten: Jede Antwort braucht ein Bild');
  // Rechnungen ohne Variable im Auftrag stimmen, außer sie werden jemandem zugeschrieben, sollen geprüft werden oder sind eine Aussage wie 0 = 5.
  for (const zeile of [a.text, ...(a.teile ?? []).map((t) => t.text)].join('\n').split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|Beurteile|Prüfe|Fehler|entsteht|Aussage|Zeile/.test(z) && !/(?<![A-Za-zÄÖÜäöüß])[xyab](?![A-Za-zÄÖÜäöüß])/.test(z))) for (const gl of lgs8Gleichungen(zeile.replace(/\{\{\w+\}\}/g, '▢').replace(/\(\d\)/g, ''))) if (!gl.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${gl.ganz}`);
  m.push(...nachweisMaengel(a));
  return m;
}
