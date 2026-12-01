// Prüfungen für Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060).
// Der Prüfer rechnet unabhängig von den Erzeugern und vom Dashboard: Er misst jede Figur im Bild selbst aus (Vielecke über ihre Ecken,
// Kreisteile mit π ≈ 3,14), rechnet die Formeln der Nachweise nach und vergleicht beides mit Lösung, Antworten und Beschriftung.
// Gerechnet wird wie in Kapitel 6 mit Brüchen in Millimetern (tools/pruefe-quader.mjs liest Größen und Gleichungen).
// tools/pruefe-pool.mjs ruft pruefeFlaechen6Aufgabe für jede Aufgabe mit einem Lernziel 6.10.… auf.

import { EINHEITEN } from '../src/schueler/groessen.js';
import { qRechne, qGleichungen } from './pruefe-quader.mjs';

const LAENGE = { mm: 1, cm: 10, dm: 100, m: 1000 };
const DIM = { laenge: 1, flaeche: 2 };
const NUM = '(?:\\d{1,3}(?:\\u00a0\\d{3})+|\\d+)(?:,\\d+)?';
const UNIT = '(?:mm|cm|dm|m)²?(?![A-Za-zÄÖÜäöüß²³])';
const GROESSE = new RegExp(`${NUM}(?:[ \\u00a0]${UNIT})?`, 'g');
const gleich = (x, y) => Boolean(x && y) && x.dim === y.dim && x.z * y.n === y.z * x.n;
const W = (z, n = 1, dim = 0) => ({ z, n, dim });
const wert = (x) => x.z / x.n;
const nah = (x, y, tol = 1e-6) => Math.abs(x - y) <= tol;
const lies = (t) => qRechne(String(t ?? '').replace(/[.!]$/, ''));
const groessenIn = (text) => [...String(text ?? '').matchAll(GROESSE)].map((m) => qRechne(m[0])).filter(Boolean);
// Auch Ar und Hektar (nur in Umwandlungen): Wert in mm².
const flaecheAus = (text) => { const m = String(text).replace(/(?<=\d)[\s\u00a0\u202f](?=\d{3})/g, '').replace(/[\u00a0\u202f]/g, ' ').match(/^(\d+(?:,\d+)?) (mm²|cm²|dm²|m²|a|ha)$/); if (!m) return null; const [g, k = ''] = m[1].split(','); return W(Number(g + k) * EINHEITEN[m[2]][1], 10 ** k.length, 2); };

// ---------- Figuren ausmessen ----------
const istKreisteil = (t) => t.m != null;
const winkel = (t) => (t.von == null ? 360 : t.bis - t.von);
const schuh = (e) => Math.abs(e.reduce((s, p, i) => { const q = e[(i + 1) % e.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// Flächeninhalt eines Teils in Quadrateinheiten des Bildes. Der Kreis wird wie im Unterricht mit 3,14 gerechnet.
const teilInhalt = (t) => (istKreisteil(t) ? (3.14 * t.r * t.r * winkel(t)) / 360 : schuh(t.ecken));
export const figurInhalt = (f) => f.teile.reduce((s, t) => s + (t.stil === 'geist' ? 0 : t.stil === 'loch' ? -teilInhalt(t) : teilInhalt(t)), 0);
const abstand = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
// Umfang einer einfachen Figur (ein Teil): Vieleck als Summe der Seiten, Kreis als 3,14 · d.
const figurUmfang = (f) => { const t = f.teile.filter((x) => x.stil !== 'geist'); if (t.length !== 1) return null; return istKreisteil(t[0]) ? (winkel(t[0]) === 360 ? 3.14 * 2 * t[0].r : null) : t[0].ecken.reduce((s, p, i) => s + abstand(p, t[0].ecken[(i + 1) % t[0].ecken.length]), 0); };
const figurVon = (b, n) => (n ? b.figuren.find((f) => f.n === n) : b.figuren.length === 1 ? b.figuren[0] : null);
// Größe im Bild als Zahl in mm oder mm².
function bildWert(b, was, n) {
  const f = figurVon(b, n), l = LAENGE[b.einheit];
  if (!f || !l) return null;
  if (was === 'inhalt') return figurInhalt(f) * l * l;
  if (was === 'umfang') { const u = figurUmfang(f); return u == null ? null : u * l; }
  return null;
}

export function vieleckBildMaengel(b) {
  const m = [], l = LAENGE[b.einheit];
  if (b.art !== 'vieleck') return [`unbekanntes Bild ${b.art}`];
  if (!l) return ['Einheit des Bildes fehlt'];
  if (Boolean(b.raster) === Boolean(b.skizze)) m.push('das Bild ist entweder ein Raster oder eine Skizze');
  if (!Array.isArray(b.figuren) || b.figuren.length < 1 || b.figuren.length > 4) return [...m, 'ein bis vier Figuren'];
  if (b.figuren.length > 1 && b.figuren.some((f) => !/^[A-Z]$/.test(f.n ?? ''))) m.push('mehrere Figuren brauchen Namen (ein Großbuchstabe)');
  if (new Set(b.figuren.map((f) => f.n)).size !== b.figuren.length) m.push('Figurname doppelt');
  const punkte = [];
  for (const f of b.figuren) {
    if (!Array.isArray(f.teile) || !f.teile.length) { m.push('Figur ohne Teile'); continue; }
    for (const t of f.teile) {
      if (istKreisteil(t)) { if (!(t.r > 0) || ![90, 180, 360].includes(winkel(t))) m.push('Kreisteil: Radius positiv, ganzer Kreis, Halbkreis oder Viertelkreis'); punkte.push([t.m[0] - t.r, t.m[1] - t.r], [t.m[0] + t.r, t.m[1] + t.r]); }
      else { if (!Array.isArray(t.ecken) || t.ecken.length < 3 || schuh(t.ecken) < 1e-9) m.push('Vieleck ohne Fläche'); punkte.push(...(t.ecken ?? [])); }
      if (t.stil && !['geist', 'loch'].includes(t.stil)) m.push(`unbekannter Stil ${t.stil}`);
    }
    if (!(figurInhalt(f) > 0)) m.push('Figur ohne Flächeninhalt');
    if (f.teile.filter((t) => t.stil !== 'geist').length > 1 && !f.umriss?.length) m.push('zusammengesetzte Figur ohne Umriss');
  }
  if (b.raster) {
    if (!Number.isInteger(b.b) || !Number.isInteger(b.h) || b.b < 4 || b.b > 17 || b.h < 3 || b.h > 9) m.push('Raster ist 4 bis 17 Felder breit und 3 bis 9 hoch');
    // Vielecke haben ihre Ecken auf Gitterpunkten, ein Kreis darf seinen Mittelpunkt in der Mitte eines Kästchens haben.
    for (const f of b.figuren) for (const t of f.teile) for (const p of istKreisteil(t) ? [t.m.map((x) => x * 2), [t.r * 2, 0]] : t.ecken) if (!p.every(Number.isInteger)) m.push('am Raster liegen die Ecken auf Gitterpunkten');
    if (punkte.some(([x, y]) => x < 0.5 - 1e-9 || y < 0.5 - 1e-9 || x > b.b - 0.5 + 1e-9 || y > b.h - 0.5 + 1e-9)) m.push('Figur berührt den Rand des Rasters');
  } else {
    const xs = punkte.map((p) => p[0]), ys = punkte.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (w / h > 6 || h / w > 3) m.push('die Skizze ist zu lang und schmal');
    if (![...(b.masse ?? []), ...(b.hoehen ?? [])].some((x) => x.text || x.frage)) m.push('eine Skizze braucht Maße');
  }
  // Die Höhe steht senkrecht auf ihrer Seite, ihr Fußpunkt liegt auf der Seite oder ihrer Verlängerung.
  for (const h of b.hoehen ?? []) {
    if (!h.an) { m.push('Höhe ohne Seite'); continue; }
    const [a, c] = h.an, d = [c[0] - a[0], c[1] - a[1]], v = [h.p[0] - h.q[0], h.p[1] - h.q[1]];
    if (!nah(d[0] * v[0] + d[1] * v[1], 0) || abstand(h.p, h.q) < 1e-9) m.push('Höhe steht nicht senkrecht auf ihrer Seite');
    if (!nah(d[0] * (h.q[1] - a[1]) - d[1] * (h.q[0] - a[0]), 0)) m.push('Fußpunkt der Höhe liegt nicht auf der Seite');
  }
  // Jedes Maß mit Einheit passt zur Länge seiner Strecke (schräge Seiten auf eine Stelle nach dem Komma).
  // Eine Diagonale darf ohne Maß gezeichnet sein (Klasse 8, ADR 0069).
  const beschriftet = [...(b.masse ?? []).filter((x) => x.text || x.frage || x.linie !== 'diagonale'), ...(b.hoehen ?? []).filter((h) => h.text || h.frage)];
  if (b.achsen && !b.raster) m.push('ein Koordinatensystem ist ein Raster');
  for (const x of beschriftet) {
    if (!x.frage && !x.text) { m.push('Maß ohne Text'); continue; }
    const g = x.text ? qRechne(x.text.replace(/^[a-zA-Z] = /, '')) : null;
    if (x.text && !g && !/^[a-zA-Z]$/.test(x.text)) m.push(`Maß „${x.text}“ ist weder eine Länge noch ein Buchstabe`);
    if (g && (g.dim !== 1 || !nah(wert(g), abstand(x.p, x.q) * l, 0.05 * l + 1e-6))) m.push(`Maß „${x.text}“ passt nicht zur Strecke (${abstand(x.p, x.q)} ${b.einheit})`);
  }
  if (beschriftet.filter((x) => x.frage).length > 1) m.push('höchstens ein Fragezeichen im Bild');
  return m;
}
// Längen, die das Bild zeigt: beschriftete Maße; am Raster lässt sich jede Länge in ganzen und halben Kästchen abzählen.
function bildBekannt(b) {
  const liste = [...(b.masse ?? []), ...(b.hoehen ?? [])].filter((x) => x.text).map((x) => qRechne(x.text.replace(/^[a-zA-Z] = /, ''))).filter(Boolean);
  if (b.raster) for (let k = 1; k <= 34; k++) liste.push(W(k * LAENGE[b.einheit], 2, 1));
  return liste;
}

// ---------- Formeln ----------
const MASSNAMEN = ['g', 'h', 'a', 'b', 'c', 'r', 'd', 'e', 'f'];
function formelWert(e) {
  const g = (n) => { const w = qRechne(e[n]); if (!w || w.dim !== 1) throw new Error(`Maß ${n} fehlt`); return wert(w); };
  const r = () => (e.r != null ? g('r') : g('d') / 2);
  if (e.was === 'inhalt') switch (e.form) {
    case 'dreieck': return (g('g') * g('h')) / 2;
    case 'parallelogramm': return g('g') * g('h');
    case 'trapez': return ((g('a') + g('c')) * g('h')) / 2;
    case 'rechteck': return g('a') * g('b');
    case 'quadrat': return g('a') * g('a');
    case 'kreis': return 3.14 * r() * r();
    case 'halbkreis': return (3.14 * r() * r()) / 2;
    case 'viertelkreis': return (3.14 * r() * r()) / 4;
    case 'drachen': case 'raute': return (g('e') * g('f')) / 2;
    default: throw new Error(`unbekannte Form ${e.form}`);
  }
  if (e.was === 'umfang') switch (e.form) {
    case 'rechteck': return 2 * (g('a') + g('b'));
    case 'quadrat': return 4 * g('a');
    case 'parallelogramm': return 2 * (g('g') + g('b'));
    case 'dreieck': return g('a') + g('b') + g('c');
    case 'trapez': return g('a') + g('b') + g('c') + g('d');
    case 'drachen': return 2 * (g('a') + g('b'));
    case 'raute': return 4 * g('a');
    case 'kreis': return 3.14 * 2 * r();
    default: throw new Error(`kein Umfang für ${e.form}`);
  }
  throw new Error(`unbekannte Frage ${e.was}`);
}

// ---------- Format ----------
const MAX_OPTIONEN = 5, MAX_JE_STUFE = { F: 3, G: 3, M: 4, E: 5 };
function fehlerMaengel(liste, loesung, fv) {
  const m = [], werte = (liste ?? []).map((f) => String(f.wert));
  if (new Set(werte).size !== werte.length) m.push('typischer Fehler doppelt');
  for (const f of liste ?? []) { if (String(f.wert) === String(loesung)) m.push('typischer Fehler ist gleich der Lösung'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
  return m;
}
const lueckenNamen = (a) => [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]);
function formatMaengel(a, fv, o = {}) {
  const m = [], max = o.stufen ? MAX_JE_STUFE[a.niveau] : MAX_OPTIONEN;
  if (!o.stufen && a.niveau !== 'E') m.push('Kapitel 10 hat nur Aufgaben auf E');
  switch (a.format) {
    case 'groesse': {
      if (!DIM[a.groesse]) return [`Größenart ${a.groesse} gibt es in diesem Kapitel nicht`];
      if (!Number.isInteger(a.loesung) || a.loesung <= 0) m.push('Lösung ist keine positive ganze Zahl in mm oder mm²');
      if (EINHEITEN[a.einheit]?.[0] !== a.groesse) m.push('Einheit passt nicht zur Größenart');
      const e = a.einheiten ?? [];
      // Klasse 8 (ADR 0069): Auf F und G steht die Einheit fest hinter dem Feld, ab M wählt das Kind sie.
      if (o.stufen && ['F', 'G'].includes(a.niveau)) { if (a.einheiten) m.push('auf F und G wählt das Kind die Einheit nicht'); }
      else if (!e.includes(a.einheit) || new Set(e).size !== e.length || e.length < 2 || !e.some((x) => EINHEITEN[x]?.[0] !== a.groesse)) m.push('Einheiten zur Wahl: die richtige, keine doppelt, mindestens eine einer anderen Größenart');
      if (a.verlangt && !new RegExp(`in ${a.einheit}(?![²³a-z])`).test(a.text)) m.push('verlangte Einheit steht nicht im Text');
      if (a.toleranz != null && (!(a.toleranz > 0) || a.toleranz > a.loesung * 0.0007 + 0.005 * (EINHEITEN[a.einheit]?.[1] ?? 0) + 1 || !/π ≈ 3,14/.test(a.text))) m.push('Toleranz nur für Aufgaben mit π ≈ 3,14, und klein');
      for (const f of a.typischeFehler ?? []) if (a.toleranz && f.wert > a.loesung && f.wert <= a.loesung + a.toleranz) m.push('typischer Fehler liegt in der Toleranz');
      m.push(...fehlerMaengel(a.typischeFehler, a.loesung, fv));
      break;
    }
    case 'zahl':
      if (!(Number.isInteger(a.loesung) && a.loesung >= 0) && !/^\d+,\d{1,2}$/.test(String(a.loesung))) m.push('Lösung ist keine natürliche Zahl und keine Dezimalzahl');
      m.push(...fehlerMaengel(a.typischeFehler, a.loesung, fv));
      break;
    case 'auswahl': {
      const o = a.optionen ?? [], richtig = o.filter((x) => x.richtig).length;
      if (o.length < 3 || o.length > (a.mehrfach ? 6 : max)) m.push(`Auswahl mit ${o.length} Antworten`);
      if (a.mehrfach ? richtig < 1 || richtig === o.length : richtig !== 1) m.push(a.mehrfach ? 'Mehrfachauswahl braucht richtige und falsche Antworten' : 'genau eine Antwort ist richtig');
      if (new Set(o.map((x) => x.text)).size !== o.length) m.push('Antwort doppelt');
      for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`Fehlvorstellung ${x.fehlvorstellung} an richtiger Antwort oder unbekannt`);
      if (a.mehrfach && !/alle/.test(a.text)) m.push('Mehrfachauswahl: Der Auftrag sagt „alle“');
      break;
    }
    case 'luecken': {
      const namen = lueckenNamen(a);
      if (!namen.length || new Set(namen).size !== namen.length || namen.join() !== Object.keys(a.luecken ?? {}).join()) m.push('Lücken im Text und Lösungen passen nicht zusammen');
      for (const [n, l] of Object.entries(a.luecken ?? {})) { if (!(Number.isInteger(l.loesung) && l.loesung >= 0) && !/^\d+,\d{1,2}$/.test(String(l.loesung))) m.push(`Lücke ${n}: keine Zahl`); m.push(...fehlerMaengel(l.typischeFehler, l.loesung, fv)); }
      for (const n of a.reihenfolgeEgal ?? []) if (!(n in (a.luecken ?? {}))) m.push('reihenfolgeEgal nennt eine unbekannte Lücke');
      break;
    }
    case 'zuordnen':
      if ((a.paare ?? []).length < 3 || new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Zuordnen: mindestens drei Paare, nichts doppelt');
      break;
    case 'ordnen':
      if ((a.karten ?? []).length < 3 || [...a.karten].sort().join() !== [...(a.loesung ?? [])].sort().join() || a.karten.join() === a.loesung.join()) m.push('Ordnen: mindestens drei Karten, gemischt');
      break;
    default: return [`Format ${a.format} gibt es in diesem Kapitel nicht`];
  }
  return m;
}

// ---------- Sprache ----------
// Grilling mit Nils (2026-11-30): keine Hochzahl außer in Einheiten (r · r statt r²), kein Bruchstrich, höchstens zwei Stellen nach dem Komma,
// π steht immer als „π ≈ 3,14“ im Auftrag, zwischen Zahl und Einheit ein Leerzeichen.
function sprachMaengel(a, o = {}) {
  const m = [], texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})], alle = texte.join('\n');
  // Klasse 8 (ADR 0069) schreibt Formeln mit Hochzahl und Bruchstrich: A = a², A = {g·h⁄2}.
  if (!o.stufen && /(?<!mm|cm|dm|m)[²³]/.test(alle)) m.push('Hochzahl nur in Einheiten (r · r statt r²)');
  if (!o.stufen && /⁄/.test(alle)) m.push('kein Bruchstrich in Kapitel 10 (g · h : 2)');
  if (/\d,\d{3}/.test(alle)) m.push('höchstens zwei Stellen nach dem Komma');
  if (/\d(?:mm|cm|dm|m)\b/.test(alle)) m.push('zwischen Zahl und Einheit steht ein Leerzeichen');
  if (/π|3,14/.test(a.text + JSON.stringify(a.nachweis ?? '')) && !/π ≈ 3,14/.test(a.text) && a.format !== 'auswahl') m.push('Aufgaben mit π nennen „π ≈ 3,14“ im Auftrag');
  if (/Pi\b/.test(alle)) m.push('die Kreiszahl steht als π');
  return m;
}

// ---------- Nachweis ----------
const KONSTANTE = (w, a) => w.dim === 0 && ((w.n === 1 && (w.z <= 20 || [100, 180, 360, 1000, 10000].includes(w.z))) || (w.z === 157 && w.n === 50) || groessenIn(a.text).some((x) => gleich(x, w)));
const polaritaet = (text) => (/^(Die Rechnung stimmt nicht|Die Aussage stimmt nicht|Stimmt nicht|Nein)\b/.test(text) ? false : /^(Die Rechnung stimmt|Die Aussage stimmt|Stimmt|Ja)\b/.test(text) ? true : null);
const WORT = { 0.25: /ein Viertel|viertelt/, 0.5: /halbiert|halb so groß/, 1: /bleibt gleich|gleich groß/, 2: /verdoppelt|doppelt so groß/, 3: /verdreifacht|dreimal so groß/, 4: /vervierfacht|viermal so groß/, 6: /versechsfacht|sechsmal so groß/, 8: /achtmal so groß/, 9: /verneunfacht|neunmal so groß/ };

function nachweisMaengel(a, o = {}) {
  const m = [], n = a.nachweis;
  if (!Array.isArray(n) || !n.length) return ['Nachweis fehlt'];
  const b = a.bild?.art === 'vieleck' ? a.bild : null;
  const bekannt = [...[a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).map((p) => p.links)].flatMap(groessenIn), ...(b ? bildBekannt(b) : []), ...[...a.text.matchAll(/\d+(?:,\d+)?[ \u00a0](?:a|ha)(?![a-zäöü])/g)].map((x) => flaecheAus(x[0])).filter(Boolean)];
  const ergebnisse = [];
  let letzter = null;
  const kennt = (w) => bekannt.some((x) => gleich(x, w)) || ergebnisse.some((x) => gleich(x, w)) || KONSTANTE(w, a);
  const arten = new Set(n.map((e) => (typeof e === 'string' ? 'rechnung' : e?.art)));
  for (const e of n) {
    if (typeof e === 'string') {
      const seiten = e.split(' = ');
      if (seiten.length < 2) { m.push(`Nachweis ist keine Gleichung: ${e}`); continue; }
      const werte = seiten.map(qRechne);
      if (werte.some((w) => !w) || !werte.every((w) => gleich(w, werte[0]))) { m.push(`Gleichung im Nachweis stimmt nicht: ${e}`); continue; }
      for (const s of seiten.slice(0, -1)) for (const w of groessenIn(s)) if (!kennt(w)) m.push(`Nachweis: ${wert(w)} (${['Zahl', 'mm', 'mm²'][w.dim] ?? w.dim}) in „${e}“ ist weder gegeben noch berechnet`);
      ergebnisse.push(...werte); letzter = werte.at(-1);
    } else if (e?.art === 'bild') {
      if (!b) { m.push('Nachweis nennt ein Bild, die Aufgabe hat keins'); continue; }
      const ist = bildWert(b, e.was, e.figur), soll = qRechne(e.wert);
      if (ist == null || !soll || soll.dim !== DIM[e.was === 'inhalt' ? 'flaeche' : 'laenge'] || !nah(ist, wert(soll), 1e-6 * Math.max(1, ist))) m.push(`Bild: ${e.was}${e.figur ? ` von ${e.figur}` : ''} ist ${ist}, der Nachweis nennt ${e.wert}`);
      else { ergebnisse.push(soll); letzter = soll; }
    } else if (e?.art === 'formel') {
      try {
        const ist = formelWert(e), soll = qRechne(e.wert);
        if (!soll || !nah(ist, wert(soll), 1e-6 * Math.max(1, ist))) m.push(`Formel ${e.form}: ${e.was} ist ${ist}, der Nachweis nennt ${e.wert}`);
        else if (e.gesucht) {
          // Rückwärts: Der Flächeninhalt ist gegeben, das gesuchte Maß ist das Ergebnis.
          for (const k of MASSNAMEN) if (e[k] != null && k !== e.gesucht && !kennt(qRechne(e[k]))) m.push(`Formel ${e.form}: Maß ${k} = ${e[k]} ist weder gegeben noch berechnet`);
          if (!kennt(soll)) m.push(`Formel ${e.form}: ${e.wert} ist weder gegeben noch berechnet`);
          if (e[e.gesucht] == null) m.push(`Formel ${e.form}: gesuchtes Maß ${e.gesucht} fehlt`); else { letzter = qRechne(e[e.gesucht]); ergebnisse.push(letzter); }
        } else { for (const k of MASSNAMEN) if (e[k] != null && !kennt(qRechne(e[k]))) m.push(`Formel ${e.form}: Maß ${k} = ${e[k]} ist weder gegeben noch berechnet`); ergebnisse.push(soll); letzter = soll; }
      } catch (x) { m.push(`Formel: ${x.message}`); }
    } else if (e?.art === 'umwandlung') {
      const von = flaecheAus(e.von), nach = flaecheAus(e.nach);
      if (!von || !nach || !gleich(von, nach)) m.push(`Umwandlung stimmt nicht: ${e.von} = ${e.nach}`);
      else if (!kennt(von)) m.push(`Umwandlung: ${e.von} ist weder gegeben noch berechnet`);
      else { ergebnisse.push(nach); letzter = nach; }
    } else if (e?.art === 'mass' && o.stufen) {
      // Klasse 8: die Maßzahl einer Größe als Zahl, um mit Preisen oder Stückzahlen weiterzurechnen („13,5 m²“ wird 13,5).
      const g = qRechne(e.groesse) ?? flaecheAus(e.groesse), z = qRechne(String(e.zahl));
      if (!g || !z || z.dim !== 0 || String(e.groesse).replace(/[\s\u00a0\u202f]/g, '').replace(/(mm|cm|dm|m|a|ha)²?$/, '') !== String(e.zahl).replace(/[\s\u00a0\u202f]/g, '')) m.push(`Maßzahl ${e.zahl} passt nicht zu ${e.groesse}`);
      else if (!kennt(g)) m.push(`Maßzahl: ${e.groesse} ist weder gegeben noch berechnet`);
      else { ergebnisse.push(z); letzter = z; }
    } else if (e?.art === 'frei') { if (!e.grund) m.push('freier Nachweis ohne Grund'); }
    else if (!['urteil', 'figuren', 'paare', 'faktor'].includes(e?.art)) m.push(`unbekannter Nachweis ${JSON.stringify(e)}`);
  }
  if (m.length) return m;
  const finde = (art) => n.find((e) => e?.art === art);
  // Mit Bild misst der Prüfer nach; ohne Bild rechnet er die Formel selbst.
  if (b && !arten.has('bild') && !arten.has('figuren') && !arten.has('frei') && !['zuordnen', 'ordnen'].includes(a.format)) m.push('Aufgabe mit Bild: Der Nachweis misst das Bild nicht nach');
  if (!b && ['groesse', 'zahl', 'luecken'].includes(a.format) && !arten.has('formel') && !arten.has('frei')) m.push('Aufgabe ohne Bild: Der Nachweis rechnet keine Formel nach');
  switch (a.format) {
    case 'groesse': if (!letzter || !gleich(letzter, W(a.loesung, 1, DIM[a.groesse]))) m.push(`Lösung ${a.loesung} ist nicht das Ergebnis des Nachweises (${letzter ? wert(letzter) : 'kein Ergebnis'})`); break;
    case 'zahl': if (!letzter || !gleich(letzter, qRechne(String(a.loesung)))) m.push(`Lösung ${a.loesung} ist nicht das Ergebnis des Nachweises`); break;
    case 'luecken': {
      // Jede Lücke mit der Einheit dahinter ist eine Größe aus dem Nachweis oder aus dem Bild; jede Gleichung im ausgefüllten Text stimmt.
      for (const x of a.text.matchAll(new RegExp(`\\{\\{(\\w+)\\}\\}(?:[ \\u00a0](${UNIT}))?`, 'g'))) {
        const w = qRechne(`${a.luecken[x[1]].loesung}${x[2] ? ` ${x[2]}` : ''}`);
        if (!w || !(ergebnisse.some((y) => gleich(y, w)) || (b && bildBekannt(b).some((y) => gleich(y, w))) || bekannt.some((y) => gleich(y, w)))) m.push(`Lücke ${x[1]}: ${a.luecken[x[1]].loesung} steht nicht im Nachweis`);
      }
      const voll = a.text.replace(/\{\{(\w+)\}\}/g, (_, k) => a.luecken[k]?.loesung ?? '?');
      for (const g of qGleichungen(voll)) if (!g.ok) m.push(`ausgefüllter Lückentext: ${g.ganz} stimmt nicht`);
      break;
    }
    case 'auswahl': {
      const u = finde('urteil'), fg = finde('figuren'), pa = finde('paare'), fk = finde('faktor');
      if (u) {
        for (const o of a.optionen) { const p = polaritaet(o.text); if (p === true && o.richtig !== u.stimmt) m.push('Urteil und Antwort „stimmt“ passen nicht zusammen'); if (p === null && !arten.has('frei')) m.push(`Antwort ohne Urteil: ${o.text}`); }
        if (u.wert) {
          const soll = qRechne(u.wert);
          if (!soll || (letzter && !gleich(soll, letzter))) m.push('Urteil nennt einen anderen Wert als der Nachweis');
          for (const o of a.optionen.filter((x) => polaritaet(x.text) === false)) { const hat = groessenIn(o.text).some((w) => gleich(w, soll)); if (hat !== o.richtig) m.push(`Antwort „${o.text}“: richtiger Wert und Kennzeichen passen nicht zusammen`); }
        }
      } else if (fg) {
        const soll = qRechne(fg.wert);
        for (const o of a.optionen) { const ist = b ? bildWert(b, 'inhalt', o.text) : null; if (ist == null || !soll) { m.push(`Antwort ${o.text} ist keine Figur des Bildes`); continue; } if (nah(ist, wert(soll), 1e-6 * ist) !== o.richtig) m.push(`Figur ${o.text}: Flächeninhalt ${ist} mm² und Kennzeichen passen nicht zusammen`); }
        if (!groessenIn(a.text).some((w) => gleich(w, soll))) m.push('gesuchter Flächeninhalt steht nicht im Text');
      } else if (pa) {
        const soll = qRechne(pa.wert);
        for (const o of a.optionen) {
          const masse = Object.fromEntries([...o.text.matchAll(new RegExp(`([a-z]) = (${NUM}[ \\u00a0]${UNIT})`, 'g'))].map((x) => [x[1], x[2]]));
          try { const ist = formelWert({ form: pa.form, was: pa.was ?? 'inhalt', ...masse }); if (nah(ist, wert(soll), 1e-6 * ist) !== o.richtig) m.push(`Antwort „${o.text}“: Wert ${ist} und Kennzeichen passen nicht zusammen`); } catch (x) { m.push(`Antwort „${o.text}“: ${x.message}`); }
        }
      } else if (fk) {
        if (!WORT[fk.faktor]) m.push(`Faktor ${fk.faktor} hat kein Wort`);
        else for (const o of a.optionen) if (WORT[fk.faktor].test(o.text) !== o.richtig) m.push(`Antwort „${o.text}“ passt nicht zum Faktor ${fk.faktor}`);
        if (letzter && !(letzter.dim === 0 && nah(wert(letzter), fk.faktor))) m.push('Faktor ist nicht das Ergebnis des Nachweises');
      } else if (!arten.has('frei')) {
        // Antworten sind Größen oder Rechnungen: Richtig ist genau, was den Wert des Nachweises hat.
        if (!letzter) m.push('Auswahl ohne Ergebnis im Nachweis');
        else for (const o of a.optionen) { const w = lies(o.text.replace(/^[A-Za-z] = /, '')); if (!w) { m.push(`Antwort „${o.text}“ lässt sich nicht rechnen`); continue; } if (gleich(w, letzter) !== o.richtig) m.push(`Antwort „${o.text}“: Wert und Kennzeichen passen nicht zusammen`); }
      }
      break;
    }
    case 'zuordnen':
      for (const p of a.paare) {
        const rechts = lies(p.rechts), istFigur = b && figurVon(b, p.links) && /^[A-Z]$/.test(p.links);
        const links = istFigur ? W(Math.round(bildWert(b, 'inhalt', p.links) * 1000), 1000, 2) : lies(p.links);
        if (!rechts || !links || !gleich({ ...links, z: links.z, n: links.n }, rechts)) if (!arten.has('frei')) m.push(`Paar ${p.links} → ${p.rechts} stimmt nicht`);
      }
      break;
    case 'ordnen': {
      if (o.stufen && arten.has('frei')) break;
      const werte = a.loesung.map((k) => (b && /^[A-Z]$/.test(k) ? bildWert(b, 'inhalt', k) : (() => { const w = lies(k); return w ? wert(w) : null; })()));
      const ab = /Beginne mit de[mr] größten/.test(a.text);
      if (werte.some((w) => w == null) || !werte.every((w, i) => i === 0 || (ab ? w < werte[i - 1] - 1e-6 : w > werte[i - 1] + 1e-6))) m.push('Reihenfolge der Lösung ist nicht nach dem Flächeninhalt geordnet');
      break;
    }
    default:
  }
  return m;
}

export const f6Gleichungen = qGleichungen;
// `o.stufen`: Klasse 8 Kapitel 2 (ADR 0069) hat Aufgaben auf allen vier Stufen und schreibt Formeln mit Hochzahl und Bruchstrich.
export function pruefeFlaechen6Aufgabe(a, fehlvorstellungen, o = {}) {
  const m = formatMaengel(a, fehlvorstellungen, o);
  if (m.some((x) => /^Format|^Größenart/.test(x))) return m;
  m.push(...sprachMaengel(a, o));
  if (a.bild) m.push(...vieleckBildMaengel(a.bild).map((x) => `Bild: ${x}`));
  if (m.some((x) => /^Bild: /.test(x))) return m;
  m.push(...nachweisMaengel(a, o));
  return m;
}
