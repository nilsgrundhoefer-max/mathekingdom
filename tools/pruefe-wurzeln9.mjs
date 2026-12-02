// Prüfungen für Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078).
// Der Prüfer rechnet jede Aufgabe unabhängig vom Erzeuger nach, genau und ohne Kommazahlen des Rechners (tools/wurzel9.mjs).
// Er liest die Nachweise der Erzeuger (Liste in tools/aufgaben/9-1-gemeinsam.mjs) und prüft:
// - jede Rechnung im Auftrag und in den Lücken (eingesetzt), jede Aussage beim Ankreuzen, jedes Paar beim Zuordnen;
// - Terme mit Variablen durch Einsetzen vieler positiver Zahlen (Quadrat-, Kubik- und vierte Potenzen, auch Brüche);
// - die Term-Eingabe: Die Lösung wird so, wie sie dasteht, als richtig erkannt, jeder typische Fehler als Fehler;
// - Rundungen, Eingrenzungen, das Heron-Verfahren, wissenschaftliche und technische Schreibweise, rational und irrational;
// - die Regeln der Fragerunde: F immer mit Bild und ohne Anforderungsbereich III, keine negativen Zahlen auf F, Heftaufgaben nur auf
//   M und E, Variablen unter der Wurzel und „Nenner wurzelfrei“ nur auf E, dort mit dem Satz „Alle Variablen stehen für positive Zahlen.“
// tools/pruefe-pool.mjs ruft pruefeWurzel9Aufgabe für jede Aufgabe mit einem Lernziel 9.1.… auf, nach der allgemeinen Formatprüfung.

import { wert, gleich, naeherung, rational, gleichungen, R } from './wurzel9.mjs';
import { liesTerm, gleichwertig, pruefeTerm } from '../src/schueler/term.js';
import { pruefeAntwort } from '../src/schueler/logik.js';

export const istWurzel9Lernziel = (id) => id.startsWith('9.1.');
// Gleichungen im Text für die allgemeine Prüfung (tools/pruefe-pool.mjs): genau gerechnet, auch mit Wurzeln und Zehnerpotenzen.
// Gleichungen mit Einheiten („1 l = 1 dm³“) liest wurzel9 nicht und lässt sie aus; sie prüft der Nachweis.
export const wurzel9Gleichungen = (text) => gleichungen(text).map((g) => ({ ...g, groesse: true }));

const ALLE = 'Alle Variablen stehen für positive Zahlen.';
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const hochText = (n) => (n < 0 ? '⁻' : '') + [...String(Math.abs(n))].map((c) => HOCH[Number(c)]).join('');
const BILDER = ['lineal', 'rechtecke', 'wurzelwuerfel', 'leiter', 'quadrattafel', 'wurzelkarten', 'potenzreihe', 'quadratbild', 'tafel', 'bruch', 'ziffern', 'zahlTafel'];

// ---------- Einheiten ----------
// Vorsätze für Zehnerpotenzen (Z2): „0,25 mm“, „250 µm“, „2,5 · 10⁻⁴ m“. Ein Wert mit Einheit wird in die Grundeinheit umgerechnet.
const VORSATZ = { k: 3, M: 6, G: 9, T: 12, h: 2, d: -1, c: -2, m: -3, 'µ': -6, n: -9 };
const VORSATZWORT = { Kilo: '10³', Mega: '10⁶', Giga: '10⁹', Tera: '10¹²', Hekto: '10²', Dezi: '10⁻¹', Zenti: '10⁻²', Milli: '10⁻³', Mikro: '10⁻⁶', Nano: '10⁻⁹' };
function einheit(text) {
  const m = String(text).trim().match(/^(.*?)\s*([kMGThdcmµn]?)(m|g|s|B|l|W|Byte)([²³]?)$/);
  if (!m || !m[1] || /[A-Za-z]$/.test(m[1])) return null;
  const hoch = m[4] === '²' ? 2 : m[4] === '³' ? 3 : 1, e = (VORSATZ[m[2]] ?? 0) * hoch;
  return { zahl: m[1], grund: m[3] + m[4], e };
}

// ---------- Werte mit Variablen ----------
// Proben für Variablen: positive Zahlen, unter denen Quadrat-, Kubik- und vierte Wurzeln aufgehen.
// Steht im Auftrag nicht, dass die Variablen positiv sind, kommen negative Zahlen dazu.
const PROBEN = ['1', '4', '9', '16', '25', '64', '81', '256', '1⁄4', '1⁄16', '8', '27', '729', '4096', '1⁄8', '625'];
const NEGATIV = ['−1', '−2', '−3', '−1⁄2', '−8', '−27'];
// Variablen sind einzelne Kleinbuchstaben in einem Rechenausdruck (ohne die Einheit am Ende).
const VARIABLE = /[a-z]/g;
const variablenIn = (t) => [...new Set(String(t).match(VARIABLE) ?? [])];
const einsetzen = (t, bel) => String(t).replace(VARIABLE, (v) => (v in bel ? `(${bel[v]})` : v));
// Belegungen: jede Variable einzeln durch die Proben, mehrere Variablen versetzt.
function belegungen(vars, positiv) {
  if (!vars.length) return [{}];
  const proben = positiv ? PROBEN : [...PROBEN, ...NEGATIV];
  return proben.map((_, i) => Object.fromEntries(vars.map((v, j) => [v, proben[(i + 5 * j) % proben.length]])));
}
// Ein Ausdruck, vielleicht mit Einheit: { basis (ohne Einheit), e (Zehnerpotenz der Einheit), grund }.
const zerlegeEinheit = (s) => { const u = einheit(s); return u ? { basis: u.zahl, e: u.e, grund: u.grund } : { basis: String(s), e: 0, grund: null }; };
const auswerten = (x, bel) => { const w = wert(einsetzen(x.basis, bel)); return w && (x.e ? wert(`(${einsetzen(x.basis, bel)}) · 10${hochText(x.e)}`) : w); };
// Vergleich zweier Ausdrücke (auch mit Variablen) mit =, <, >, ≈, ≠. Liefert true, false oder null (nicht prüfbar).
function vergleiche(l, zeichen, r, positiv = true) {
  const L = zerlegeEinheit(l), Rr = zerlegeEinheit(r);
  if (L.grund && Rr.grund && L.grund !== Rr.grund) return false;
  const vars = variablenIn(`${L.basis} ${Rr.basis}`);
  let gepr = 0, immer = true;
  for (const bel of belegungen(vars, positiv)) {
    const a = { w: auswerten(L, bel) }, b = { w: auswerten(Rr, bel) };
    if (!a.w || !b.w) continue;
    gepr++;
    const x = naeherung(a.w), y = naeherung(b.w);
    let ok;
    if (zeichen === '=') ok = gleich(a.w, b.w);
    else if (zeichen === '≠') ok = !gleich(a.w, b.w);
    else if (zeichen === '<') ok = !gleich(a.w, b.w) && x < y;
    else if (zeichen === '>') ok = !gleich(a.w, b.w) && x > y;
    else if (zeichen === '≤') ok = gleich(a.w, b.w) || x < y;
    else if (zeichen === '≥') ok = gleich(a.w, b.w) || x > y;
    else { const stellen = (String(r).split(',')[1] ?? '').replace(/\D/g, '').length; ok = Math.abs(x - y) <= 0.5 * 10 ** -stellen + 1e-12; }
    if (!ok) { immer = false; if (!vars.length) break; }
  }
  if (vars.length && gepr < 3) return null;
  return gepr ? immer : null;
}

// ---------- Aussagen ----------
const PERIODE = '̅';
const istPi = (t) => /^π$/.test(String(t).trim());
// Wert einer Zahl, auch periodisch: 0,4̅ = 4⁄9, 0,1̅8̅ = 18⁄99, 0,23̅ = (23 − 2)⁄90.
function periodenWert(t) {
  const m = String(t).trim().match(/^(\d+),(\d*?)((?:\d̅)+)$/);
  if (!m) return null;
  const vor = m[2], per = m[3].replace(new RegExp(PERIODE, 'g'), '');
  const ganz = BigInt(m[1] + vor + per) - BigInt(m[1] + vor), n = BigInt('9'.repeat(per.length) + '0'.repeat(vor.length));
  return R(ganz, n);
}
// Stimmt die Aussage? true, false oder null (nicht lesbar).
export function aussageStimmt(text, positiv = true) {
  let t = String(text).trim().replace(/\.$/, '');
  if (t.startsWith(ALLE)) t = t.slice(ALLE.length).trim();
  let m;
  if ((m = t.match(/^(.+) gibt es nicht$/))) return wert(m[1]) === null && /√\(−/.test(m[1]);
  // Eine Quadratwurzel aus einer negativen Zahl gibt es nicht: Jede andere Aussage über sie ist falsch.
  if (/√\(−\d/.test(t)) return false;
  if ((m = t.match(/^(.+) ist eine (natürliche|ganze) Zahl$/))) {
    const q = m[1].includes(PERIODE) ? periodenWert(m[1]) : rational(wert(m[1]));
    return q ? q.n === 1n && (m[2] === 'ganze' || q.z >= 0n) : null;
  }
  if ((m = t.match(/^(.+) ist (ir)?rational$/))) {
    if (istPi(m[1])) return Boolean(m[2]);
    if (m[1].includes(PERIODE)) return !m[2] && periodenWert(m[1]) !== null;
    if (/^\d+⁄\d+$/.test(m[1].trim()) || /^\d+(,\d+)?$/.test(m[1].trim())) return !m[2];
    const w = wert(m[1]);
    if (!w) return null;
    return Boolean(rational(w)) === !m[2];
  }
  if ((m = t.match(/^(.+) liegt zwischen (.+) und (.+)$/))) {
    const a = vergleiche(m[2], '<', m[1], positiv), b = vergleiche(m[1], '<', m[3], positiv);
    return a === null || b === null ? null : a && b;
  }
  if ((m = t.match(/^(.+) ist dasselbe wie (.+)$/))) return istPi(m[1]) || istPi(m[2]) ? false : vergleiche(m[1], '=', m[2]);
  const teile = t.split(/ ([=<>≈≠≤≥]) /);
  if (teile.length < 3) return null;
  let ok = true;
  for (let i = 0; i + 2 < teile.length; i += 2) {
    const v = vergleiche(teile[i], teile[i + 1], teile[i + 2], positiv);
    if (v === null) return null;
    ok &&= v;
  }
  return ok;
}

// ---------- Lösungen ----------
const lsg = (l) => String(l.loesung);
function eingesetzt(text, a) {
  return String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => {
    const l = a.luecken?.[n];
    if (!l) return '?';
    return n.startsWith('hoch') ? hochText(Number(String(l.loesung).replace('−', '-'))) : lsg(l);
  });
}
// Die Werte der richtigen Antwort: Zahl, Term, Lücken oder angekreuzte Antworten.
function antworten(a) {
  if (a.format === 'zahl' || a.format === 'dezimal') return [String(a.loesung)];
  if (a.format === 'term') return [a.loesung];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => o.text);
  return [];
}
const zahlOhneEinheit = (t) => String(t).replace(/\s+(?:mm|cm|dm|km|m|g|kg|l|ml|s)[²³]?$/, '');
// Ist der Term fertig vereinfacht? Kein Quadratfaktor unter der Wurzel, keine Wurzel im Nenner, nur eine Wurzel je Glied.
function fertig(t) {
  const s = String(t);
  for (const m of s.matchAll(/√(\d+)/g)) { const n = Number(m[1]); for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false; }
  if (/√\(|:|⁄\s*√/.test(s)) return false;
  return !/√\d+\s*·?\s*√/.test(s);
}
const gerundet = (x, st) => Math.round(x * 10 ** st + 1e-9) / 10 ** st;
const zahlVon = (t) => Number(String(t).replace(/\s/g, '').replace('−', '-').replace(',', '.'));

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], opts = a.optionen ?? [], richtige = opts.filter((o) => o.richtig), falsche = opts.filter((o) => !o.richtig);
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'wert': {
        if (a.format === 'auswahl') {
          for (const o of richtige) if (vergleiche(zahlOhneEinheit(o.text), '=', n.term) !== true) m.push(`Nachweis wert: Die richtige Antwort „${o.text}“ hat nicht den Wert von ${n.term}`);
          const mitForm = (a.nachweis ?? []).some((x) => x.art === 'form' || x.art === 'fertig');
          for (const o of falsche) if (!mitForm && vergleiche(zahlOhneEinheit(o.text), '=', n.term) === true && !/Probe|Rechnung/.test(a.text)) m.push(`Nachweis wert: Die falsche Antwort „${o.text}“ hat auch den Wert von ${n.term}`);
          break;
        }
        for (const x of antworten(a)) if (vergleiche(x, '=', n.term) !== true) m.push(`Nachweis wert: Die Lösung ${x} hat nicht den Wert von ${n.term}`);
        if (!antworten(a).length) m.push('Nachweis wert ohne Lösung');
        break;
      }
      case 'rechnung':
        for (const z of n.zeilen) {
          const e = eingesetzt(z, a), seiten = e.split(' = ');
          if (seiten.length < 2) { m.push(`Nachweis rechnung: keine Gleichung: ${z}`); continue; }
          for (let i = 0; i + 1 < seiten.length; i++) { const v = vergleiche(seiten[i], '=', seiten[i + 1]); if (v !== true) m.push(`Nachweis rechnung: ${e} ${v === null ? 'lässt sich nicht nachrechnen' : 'stimmt nicht'}`); }
        }
        break;
      case 'zwischen': {
        const w = wert(n.term);
        if (!w) { m.push(`Nachweis zwischen: ${n.term} lässt sich nicht lesen`); break; }
        const st = n.stellen ?? 0, x = naeherung(w), unten = Math.floor(x * 10 ** st + 1e-12) / 10 ** st;
        if (gleich(w, wert(String(unten).replace('.', ',')))) { m.push(`Nachweis zwischen: ${n.term} ist selbst eine Grenze`); break; }
        const paar = [unten, gerundet(unten + 10 ** -st, st)];
        if (a.format === 'auswahl') {
          for (const o of richtige) { const g = o.text.match(/^(.+) und (.+)$/); if (!g || zahlVon(g[1]) !== paar[0] || zahlVon(g[2]) !== paar[1]) m.push(`Nachweis zwischen: ${n.term} liegt zwischen ${paar.join(' und ')}, nicht ${o.text}`); }
        } else {
          const l = [lsg(a.luecken?.a ?? {}), lsg(a.luecken?.b ?? {})].map(zahlVon);
          if (Math.abs(l[0] - paar[0]) > 1e-9 || Math.abs(l[1] - paar[1]) > 1e-9) m.push(`Nachweis zwischen: ${n.term} liegt zwischen ${paar.join(' und ')}`);
        }
        break;
      }
      case 'quadratnachbarn': {
        const k = Math.floor(Math.sqrt(n.zahl));
        if (k * k === n.zahl) { m.push('Nachweis quadratnachbarn: Die Zahl ist selbst eine Quadratzahl'); break; }
        if (zahlVon(lsg(a.luecken.a)) !== k * k || zahlVon(lsg(a.luecken.b)) !== (k + 1) ** 2) m.push(`Nachweis quadratnachbarn: ${n.zahl} liegt zwischen ${k * k} und ${(k + 1) ** 2}`);
        break;
      }
      case 'ganz': {
        const w = wert(n.term), k = Math.floor(naeherung(w) + 1e-12), soll = n.rest != null ? n.rest - k * k : k;
        if (zahlVon(a.loesung) !== soll) m.push(`Nachweis ganz: Die Lösung ist ${soll}`);
        break;
      }
      case 'naechste': {
        const x = naeherung(wert(n.term)), zahlen = opts.map((o) => zahlVon(o.text)), best = Math.min(...zahlen.map((z) => Math.abs(z - x)));
        for (const o of opts) if ((Math.abs(zahlVon(o.text) - x) === best) !== o.richtig) m.push(`Nachweis naechste: „${o.text}“ ist falsch eingestuft`);
        if (zahlen.filter((z) => Math.abs(z - x) === best).length !== 1) m.push('Nachweis naechste: Zwei Antworten liegen gleich nah');
        break;
      }
      case 'zwischenwahl':
        for (const o of opts) { const x = zahlVon(o.text), ok = x > n.von ** 2 && x < n.bis ** 2; if (ok !== o.richtig) m.push(`Nachweis zwischenwahl: „${o.text}“ ist falsch eingestuft`); }
        break;
      case 'runden': {
        const x = naeherung(wert(n.term)), soll = gerundet(x, n.stellen), hier = zahlVon(a.loesung);
        // Liegt die Wurzel zu nah an der Rundungsgrenze, ist die Aufgabe ohne Rechner nicht fair.
        if (Math.abs(hier - soll) > 1e-9) m.push(`Nachweis runden: ${n.term} gerundet ist ${soll}, nicht ${hier}`);
        if (Math.abs((x * 10 ** n.stellen) % 1 - 0.5) < 0.02) m.push(`Nachweis runden: ${n.term} liegt sehr nah an der Rundungsgrenze`);
        if (a.knapp && zahlVon(a.knapp) !== 10 ** -n.stellen) m.push('Nachweis runden: „knapp“ passt nicht zur Rundungsstelle');
        break;
      }
      case 'heron': {
        const st = n.stellen ?? 2, aw = zahlVon(n.a);
        if (a.format === 'tabelle') {
          const z = a.tabelle.zeilen, zelle = (c) => (typeof c === 'object' ? zahlVon(lsg(a.luecken[c.luecke])) : zahlVon(c));
          let [l, b] = [zelle(z[0][1]), zelle(z[0][2])];
          if (Math.abs(l * b - aw) > 1e-9) m.push(`Nachweis heron: Das Startrechteck hat nicht den Flächeninhalt ${n.a}`);
          for (let i = 1; i < z.length; i++) {
            l = gerundet((l + b) / 2, st);
            if (Math.abs(zelle(z[i][1]) - l) > 1e-9) m.push(`Nachweis heron: In Schritt ${i} ist die Länge ${l}`);
            if (z[i][2] !== '–') { b = gerundet(aw / l, st); if (Math.abs(zelle(z[i][2]) - b) > 1e-9) m.push(`Nachweis heron: In Schritt ${i} ist die Breite ${b}`); }
          }
        } else {
          let [l, b] = n.start.map(zahlVon);
          if (Math.abs(l * b - aw) > 1e-9) m.push(`Nachweis heron: Das Startrechteck hat nicht den Flächeninhalt ${n.a}`);
          for (let i = 0; i < n.schritte; i++) { l = gerundet((l + b) / 2, st); b = gerundet(aw / l, st); }
          if (Math.abs(zahlVon(a.loesung) - l) > 1e-9) m.push(`Nachweis heron: Nach ${n.schritte} Schritten ist die Länge ${l}`);
        }
        break;
      }
      case 'form': {
        const v = zahlVon(lsg(a.luecken?.a ?? { loesung: 'x' })), h = zahlVon(lsg(a.luecken?.hoch ?? { loesung: 'x' }));
        if (a.format === 'auswahl') {
          for (const o of opts) { const g = o.text.match(/^(\S+) · 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/); if (o.richtig && (!g || !formOk(n.welche, zahlVon(g[1]), g[2]))) m.push(`Nachweis form: „${o.text}“ ist nicht ${n.welche}`); }
        } else if (!formOk(n.welche, v, hochText(h))) m.push(`Nachweis form: ${v} · 10${hochText(h)} ist nicht ${n.welche}`);
        break;
      }
      case 'urteil': {
        // Lässt sich die Behauptung nicht ausrechnen (√13, ⁴√97), aber der Term, dann stimmt sie nicht: Der Wert des Terms ist rational.
        let stimmtEs = vergleiche(n.von, '=', n.behauptet);
        if (stimmtEs === null && wert(n.von) && rational(wert(n.von))) stimmtEs = false;
        if (stimmtEs === null) { m.push(`Nachweis urteil: ${n.von} lässt sich nicht nachrechnen`); break; }
        for (const o of opts) {
          const ja = /^Stimmt\.(\s|$)/.test(o.text), r = o.text.match(/Richtig ist (.+)\.$/);
          if (ja && o.richtig !== stimmtEs) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft');
          if (r && o.richtig && vergleiche(r[1], '=', n.von) !== true) m.push(`Nachweis urteil: Richtig ist nicht ${r[1]}`);
          if (r && !o.richtig && vergleiche(r[1], '=', n.von) === true) m.push(`Nachweis urteil: Die falsche Antwort nennt den richtigen Wert ${r[1]}`);
        }
        break;
      }
      case 'aussagen':
        for (const o of opts) { const s = aussageStimmt(o.text, /positiv|natürliche/.test(a.text) || !/Variable/.test(a.text)); if (s === null) m.push(`Nachweis aussagen: „${o.text}“ lässt sich nicht prüfen`); else if (s !== o.richtig) m.push(`Nachweis aussagen: „${o.text}“ ist falsch eingestuft`); }
        break;
      case 'paare': {
        // Mit `wurzel`: links ein Flächeninhalt, rechts die Seitenlänge des Quadrats.
        // Vorsätze als Wort (Kilo, Milli …) stehen für ihre Zehnerpotenz.
        const wort = (t) => VORSATZWORT[t] ?? t;
        const L = (p) => (n.wurzel ? `√(${zahlOhneEinheit(p.links)})` : wort(zahlOhneEinheit(p.links))), Rr = (p) => wort(zahlOhneEinheit(p.rechts));
        for (const p of a.paare ?? []) {
          if (vergleiche(L(p), '=', Rr(p)) !== true) m.push(`Nachweis paare: ${p.links} und ${p.rechts} passen nicht zusammen`);
          for (const q of a.paare) if (q !== p && vergleiche(L(p), '=', Rr(q)) === true) m.push(`Nachweis paare: ${p.links} passt auch zu ${q.rechts}`);
        }
        break;
      }
      case 'extrem': {
        const xs = opts.map((o) => naeherung(wert(o.text))), ziel = n.was === 'groesste' ? Math.max(...xs) : Math.min(...xs);
        opts.forEach((o, i) => { if ((xs[i] === ziel) !== o.richtig) m.push(`Nachweis extrem: „${o.text}“ ist falsch eingestuft`); });
        break;
      }
      case 'gleichwertig':
        for (const o of opts) { const v = vergleiche(o.text, '=', n.term); if (v === null) m.push(`Nachweis gleichwertig: „${o.text}“ lässt sich nicht lesen`); else if (v !== o.richtig) m.push(`Nachweis gleichwertig: „${o.text}“ ist falsch eingestuft`); }
        break;
      case 'rational':
        for (const o of opts) {
          let s = aussageStimmt(`${o.text} ist ${n.gesucht}`);
          if (s && n.zwischen) s = aussageStimmt(`${o.text} liegt zwischen ${n.zwischen[0]} und ${n.zwischen[1]}`);
          if (s === null) m.push(`Nachweis rational: „${o.text}“ lässt sich nicht prüfen`); else if (s !== o.richtig) m.push(`Nachweis rational: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      case 'periodisch': case 'abbrechend':
        for (const o of opts) if (o.text.includes(PERIODE) === (n.art === 'abbrechend') === o.richtig) m.push(`Nachweis ${n.art}: „${o.text}“ ist falsch eingestuft`);
        break;
      case 'periodebruch': {
        const q = periodenWert(n.zahl), z = BigInt(lsg(a.luecken.z)), nn = BigInt(lsg(a.luecken.n));
        if (!q || q.z !== z || q.n !== nn) m.push(`Nachweis periodebruch: ${n.zahl} ist ${q?.z}⁄${q?.n}`);
        break;
      }
      case 'quadratfaktor': {
        let g = 1;
        for (let k = 1; k * k <= n.zahl; k++) if (n.zahl % (k * k) === 0) g = k * k;
        for (const o of opts) if ((zahlVon(o.text) === g) !== o.richtig) m.push(`Nachweis quadratfaktor: „${o.text}“ ist falsch eingestuft`);
        for (const o of opts) { const x = zahlVon(o.text); if (!Number.isInteger(Math.sqrt(x)) || n.zahl % x !== 0) m.push(`Nachweis quadratfaktor: „${o.text}“ ist keine Quadratzahl, die ${n.zahl} teilt`); }
        break;
      }
      case 'fertig':
        for (const o of opts) {
          const gleichWert = vergleiche(o.text, '=', n.term) === true, ok = gleichWert && fertig(o.text);
          if (ok !== o.richtig) m.push(`Nachweis fertig: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}
function formOk(welche, v, hoch) {
  if (welche === 'wissenschaftlich') return v >= 1 && v < 10;
  const h = Number([...hoch].map((c) => (c === '⁻' ? '-' : HOCH.indexOf(c))).join(''));
  return h % 3 === 0 && Math.abs(v) >= 1 && Math.abs(v) < 1000;
}

// ---------- Format ----------
// Zahl, Lücken und Tabelle: ganze Zahlen (auch negativ, für Hochzahlen) oder Dezimalzahlen mit Komma. Auswahl und Zuordnen prüft
// die allgemeine Formatprüfung in tools/pruefe-pool.mjs.
const loesungOk = (x) => (typeof x === 'number' && Number.isInteger(x)) || (typeof x === 'string' && /^−?(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine ganze Zahl und keine Dezimalzahl`);
  const werte = (l?.typischeFehler ?? []).map((f) => zahlVon(f.wert));
  if (new Set(werte).size !== werte.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(typeof f.wert === 'number' && !Number.isInteger(f.wert) ? 'x' : f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine ganze Zahl und keine Dezimalzahl`);
    if (zahlVon(f.wert) === zahlVon(l.loesung)) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  if (a.format === 'zahl') { m.push(...fehlerMaengel(a, fv, 'Zahl')); if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt'); }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    // Die Lösung, so getippt, wie sie dasteht, muss das Dashboard als richtig erkennen (z. B. „0,00001“ mit fünf Nachkommastellen).
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((n) => [n, String(a.luecken[n].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  }
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen', 'term'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Term-Eingabe ----------
function termMaengel(a, fv) {
  const m = [];
  if (!liesTerm(a.loesung)) return ['Format term: Die Lösung lässt sich nicht lesen'];
  if (!a.wurzel) m.push('Format term: Die Taste √ fehlt (wurzel: true)');
  const vars = variablenIn(a.loesung);
  for (const v of vars) if (!(a.variablen ?? []).includes(v)) m.push(`Format term: Die Variable ${v} fehlt bei den Tasten`);
  const r = pruefeTerm(a, a.loesung);
  if (!r?.richtig || r.nachbessern) m.push(`Format term: Die Lösung ${a.loesung} wird nicht als richtig erkannt`);
  for (const f of a.typischeFehler ?? []) {
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
    if (gleichwertig(f.wert, a.loesung)) m.push(`typischer Fehler ${f.wert} ist gleichwertig zur Lösung`);
    const e = pruefeTerm(a, f.wert);
    if (e?.richtig) m.push(`typischer Fehler ${f.wert} wird als richtig erkannt`);
  }
  if (!fertig(a.loesung)) m.push(`Format term: Die Lösung ${a.loesung} ist nicht fertig vereinfacht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
function regelMaengel(a) {
  const m = [], texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts])].join('\n').replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄])-\d/.test(texte)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (a.niveau === 'F' && /(?<![\d⁰-⁹])−\s?\d|\(−/.test(texte.replace(/\d+ − \d/g, ''))) m.push('auf F gibt es keine negativen Zahlen');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  // Variablen unter einer Wurzel nur auf E, und dann mit dem Satz über positive Zahlen.
  const wurzelMitVariable = /[√∛]\(?[^)\s]*[a-z]/.test(texte.replace(/Alle Variablen.*\n?/, ''));
  if (wurzelMitVariable && a.niveau !== 'E') m.push('Variablen unter der Wurzel gibt es nur auf E');
  if (wurzelMitVariable && !a.text.startsWith(ALLE) && !/Die Zahl x ist positiv|natürliche Zahl|Die Zahl √/.test(a.text)) m.push(`Variablen unter der Wurzel: Der Auftrag beginnt mit „${ALLE}“`);
  if (/wurzelfrei/.test(texte) && a.niveau !== 'E') m.push('den Nenner wurzelfrei machen gibt es nur auf E');
  if (/Taschenrechner/.test(texte)) m.push('in diesem Kapitel gibt es keinen Taschenrechner');
  return m;
}
function bildMaengel(a) {
  const m = [];
  for (const b of [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].filter(Boolean)) if (!BILDER.includes(b.art)) m.push(`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`);
  const b = a.bild;
  if (b?.art === 'bruch' && b.figuren.some((f) => !Array.isArray(f.gefaerbt ?? []))) m.push('Bild bruch: gefaerbt ist die Liste der Nummern der Teile');
  if (b?.art === 'quadrattafel' && (b.bis - b.von > 11 || b.von < 0)) m.push('Bild quadrattafel: höchstens zwölf Spalten');
  if (b?.art === 'wurzelwuerfel' && b.teile > 6) m.push('Bild wurzelwuerfel: höchstens 6 kleine Würfel je Kante');
  if (b?.art === 'potenzreihe' && b.basis ** b.bis > 64) m.push('Bild potenzreihe: höchstens 64 Punkte je Stufe');
  if (b?.art === 'rechtecke' && b.figuren.some((f) => f.raster && (f.b > 20 || f.h > 20))) m.push('Bild rechtecke: höchstens 20 Kästchen je Seite');
  return m;
}

export function pruefeWurzel9Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen));
  if (a.format === 'term') m.push(...termMaengel(a, fehlvorstellungen));
  m.push(...regelMaengel(a), ...bildMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt/.test(z))) for (const g of gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  return m;
}
