// Prüfprogramm für Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066).
// Es zählt jede Aufgabe unabhängig vom Erzeuger nach: Das Zufallsgerät liest es aus dem Bild (Kugeln, Felder, Flächen) oder aus dem Text
// (Würfel, Münze, „von 1 bis 20“), das Ereignis wertet es mit einer eigenen Fassung der Regeln aus, und die Wahrscheinlichkeit bildet es
// als Bruch aus ganzen Zahlen. Relative Häufigkeiten liest es aus der Datentabelle. Jede Rechnung im Nachweis wird nachgerechnet.
// Dazu die Stufenregeln für Wörter: „Ereignis“ und „Laplace“ ab G, „Gegenereignis“ und P(…) ab M, Mengenklammern nur E, auf F und G nur Brüche.

import { zahlWert } from './pruefe-zuordnungen.mjs';
import { pGleichungen, pRechne } from './pruefe-prozent.mjs';

const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const d = ggT(z, n); return { z: z / d, n: n / d }; };
const gleich = (x, y) => Boolean(x && y) && x.z === y.z && x.n === y.n;
const kleiner = (x, y) => x.z * y.n < y.z * x.n;
const schl = (q) => `${q.z}/${q.n}`;
const zeige = (q) => (q ? (q.n === 1 ? String(q.z) : `${q.z}⁄${q.n}`) : '?');
const BRUCH = /^(\d+)⁄(\d+)$/;
const bruchWert = (s) => { const m = String(s ?? '').trim().match(BRUCH); return m && Number(m[2]) > 0 ? Q(Number(m[1]), Number(m[2])) : null; };
const wertVon = (x) => bruchWert(x) ?? zahlWert(x);
const NUM = '(?:\\d+⁄\\d+|\\d+(?:,\\d+)?)';
const alleZahlen = (text) => [...String(text ?? '').matchAll(new RegExp(`(?<![\\d,⁄])${NUM}(?![⁄\\d])`, 'g'))].map((m) => wertVon(m[0])).filter(Boolean);
const polaritaet = (text) => (/^(Falsch|Nein|Stimmt nicht|Nicht fair|Unfair)(?![a-zäöü])/.test(text) ? false : /^(Stimmt|Ja|Richtig|Fair)(?![a-zäöü])/.test(text) ? true : null);
const FARBEN = { rot: 'Rot', blau: 'Blau', grün: 'Grün', weiß: 'Weiß', lila: 'Lila', orange: 'Orange' };
const nenne = (x) => FARBEN[x] ?? String(x);
const sortiert = (l) => [...l].map(String).sort().join('|');

// ---------- Regeln (eigene Fassung, unabhängig vom Erzeuger) ----------
const PRIMZAHLEN = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]);
function trifftZu(r, x) {
  const v = Number(x), [k] = Object.keys(r), w = r[k];
  switch (k) {
    case 'gleich': return String(x) === String(w);
    case 'in': return w.some((y) => String(y) === String(x));
    case 'gerade': return Number.isInteger(v) && v % 2 === 0;
    case 'ungerade': return Number.isInteger(v) && v % 2 !== 0;
    case 'prim': return PRIMZAHLEN.has(v);
    case 'groesser': return v > w;
    case 'kleiner': return v < w;
    case 'mindestens': return v >= w;
    case 'hoechstens': return v <= w;
    case 'vielfaches': return Number.isInteger(v / w);
    case 'teiler': return Number.isInteger(w / v);
    case 'nicht': return !trifftZu(w, x);
    case 'oder': return w.some((q) => trifftZu(q, x));
    default: return null;
  }
}
function trifftZu2(r, [x, y]) {
  const a = Number(x), b = Number(y), [k] = Object.keys(r), w = r[k];
  switch (k) {
    case 'summe': return a + b === w;
    case 'summeMin': return a + b >= w;
    case 'summeMax': return a + b <= w;
    case 'pasch': return String(x) === String(y);
    case 'produkt': return a * b === w;
    case 'differenz': return Math.abs(a - b) === w;
    case 'mindestensEine': return String(x) === String(w) || String(y) === String(w);
    case 'keine': return String(x) !== String(w) && String(y) !== String(w);
    case 'genauEine': return (String(x) === String(w)) !== (String(y) === String(w));
    case 'beide': return trifftZu(w, x) && trifftZu(w, y);
    case 'summeGerade': return (a + b) % 2 === 0;
    case 'summeUngerade': return (a + b) % 2 !== 0;
    case 'produktGerade': return (a * b) % 2 === 0;
    case 'produktUngerade': return (a * b) % 2 !== 0;
    case 'ersterGroesser': return a > b;
    case 'und': return trifftZu(w[0], x) && trifftZu(w[1], y);
    case 'nicht': return !trifftZu2(w, [x, y]);
    default: return null;
  }
}
// Wort, das zur Regel im Text stehen muss.
function regelWort(r) {
  const [k] = Object.keys(r), w = r[k];
  switch (k) {
    case 'gleich': return new RegExp(FARBEN[w] ? `${w}|${FARBEN[w]}` : `(?<![\\d,])${String(w).replace(/[|()]/g, '\\$&')}(?![\\d,])`);
    case 'in': return new RegExp(w.map((x) => (FARBEN[x] ? `(?:${x}|${FARBEN[x]})` : `(?<![\\d,])${x}(?![\\d,])`)).join('[\\s\\S]*'));
    case 'gerade': return /(?<!un)gerade/i;
    case 'ungerade': return /ungerade/i;
    case 'prim': return /Primzahl/;
    case 'groesser': return new RegExp(`größer als ${w}(?!\\d)`);
    case 'kleiner': return new RegExp(`kleiner als ${w}(?!\\d)`);
    case 'mindestens': return new RegExp(`mindestens (?:eine |die )?${w}(?!\\d)`, 'i');
    case 'hoechstens': return new RegExp(`höchstens (?:eine |die )?${w}(?!\\d)`, 'i');
    case 'vielfaches': return new RegExp(`Vielfache[sn]? von ${w}(?!\\d)`);
    case 'teiler': return new RegExp(`Teiler von ${w}(?!\\d)`);
    case 'nicht': return /nicht|kein|Gegenereignis|allen anderen/;
    case 'oder': return /oder/;
    default: return null;
  }
}

// ---------- Zufallsgerät ----------
const istPaarListe = (l) => Array.isArray(l) && l.length > 0 && l.every((x) => Array.isArray(x) && x.length === 2 && typeof x[1] === 'number');
const namenVon = (l) => (istPaarListe(l) ? l.map((x) => x[0]) : l);
// Vergleicht die Ergebnisliste eines Nachweises mit dem Gerät im Bild oder im Text.
function geraetMaengel(a, liste) {
  const m = [], b = a.bild, text = a.text, namen = namenVon(liste), reihe = (k) => Array.from({ length: k }, (_, i) => String(i + 1));
  if (!Array.isArray(liste) || liste.length < 2) return ['Nachweis: Das Zufallsgerät hat weniger als zwei Ergebnisse'];
  if (b?.art === 'urne') { if (sortiert(b.kugeln) !== sortiert(namen)) m.push('Nachweis: Die Ergebnisse passen nicht zu den Kugeln im Bild'); }
  else if (b?.art === 'gluecksrad') {
    const mitWinkel = b.felder.some((f) => f.winkel != null);
    if (mitWinkel !== istPaarListe(liste)) m.push('Nachweis: Ergebnisse mit Winkeln gehören genau zum Glücksrad mit verschieden großen Feldern');
    else if (mitWinkel ? sortiert(b.felder.map((f) => `${f.name}:${f.winkel}`)) !== sortiert(liste.map(([x, w]) => `${x}:${w}`)) : sortiert(b.felder.map((f) => f.name)) !== sortiert(namen)) m.push('Nachweis: Die Ergebnisse passen nicht zu den Feldern im Bild');
  } else if (b?.art === 'wuerfel' && b.flaechen) { if (sortiert(b.flaechen) !== sortiert(namen)) m.push('Nachweis: Die Ergebnisse passen nicht zu den Flächen des Würfels'); }
  else if (b?.art === 'muenzen') { if (sortiert(namen) !== sortiert(['Kopf', 'Zahl'])) m.push('Nachweis: Eine Münze hat die Ergebnisse Kopf und Zahl'); }
  else {
    const bis = text.match(/von 1 bis (\d+)/), farbig = namen.every((x) => FARBEN[x]);
    if (bis) { if (sortiert(namen) !== sortiert(reihe(Number(bis[1])))) m.push(`Nachweis: Die Ergebnisse sind nicht die Zahlen von 1 bis ${bis[1]}`); }
    else if (/Würfel|würfel/.test(text) && !farbig) { if (sortiert(namen) !== sortiert(reihe(6))) m.push('Nachweis: Ein Würfel hat die Ergebnisse 1 bis 6'); }
    else if (/Münze|Münzwurf/.test(text)) { if (sortiert(namen) !== sortiert(['Kopf', 'Zahl'])) m.push('Nachweis: Eine Münze hat die Ergebnisse Kopf und Zahl'); }
    else if (farbig) {
      // Ohne Bild stehen die Anzahlen jeder Farbe im Text (oder sind gesucht: dann nennt der Nachweis `offen`).
      const zahlen = alleZahlen(text).map(schl);
      for (const f of new Set(namen)) { const k = namen.filter((x) => x === f).length; if (!zahlen.includes(schl(Q(k)))) m.push(`Nachweis: ${k}-mal ${f} steht nicht im Text`); }
    } else m.push('Nachweis: Das Zufallsgerät ist weder im Bild noch im Text zu erkennen');
  }
  return m;
}
const gewicht = (liste, test) => (istPaarListe(liste) ? [liste.filter(([x]) => test(x)).reduce((s, [, w]) => s + w, 0), liste.reduce((s, [, w]) => s + w, 0)] : [liste.filter(test).length, liste.length]);
const mengeText = (l) => `{${l.join('; ')}}`;

// ---------- Format ----------
const loesungOk = (x) => typeof x === 'number' ? Number.isInteger(x) && x >= 0 : /^\d+,\d{1,3}$/.test(String(x));
function fehlerMaengel(l, fv, was = 'Lösung') {
  const m = [];
  if (!loesungOk(l.loesung)) m.push(`${was} ist keine Zahl mit höchstens drei Stellen nach dem Komma: ${l.loesung}`);
  const lw = zahlWert(l.loesung), werte = (l.typischeFehler ?? []).map((f) => zahlWert(f.wert));
  if (werte.some((w) => !w)) m.push(`${was}: typischer Fehler ist keine Zahl`);
  else if (new Set(werte.map(schl)).size !== werte.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l.typischeFehler ?? []) {
    if (lw && gleich(zahlWert(f.wert), lw)) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  for (const w of l.auch ?? []) if (!zahlWert(w)) m.push(`${was}: „auch“ ist keine Zahl`);
  return m;
}
const tabellenLuecken = (t) => (t?.zeilen ?? []).flat().filter((c) => typeof c === 'object' && c !== null).map((c) => c.luecke);
const lueckenNamen = (a) => [...[...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]), ...tabellenLuecken(a.tabelle)];
const FORMATE = ['zahl', 'luecken', 'tabelle', 'auswahl', 'bruch', 'zuordnen', 'ordnen'];
function formatMaengel(a, fv) {
  const m = [];
  if (!FORMATE.includes(a.format)) return [`Format ${a.format} gibt es in diesem Kapitel nicht`];
  if (a.format === 'zahl') m.push(...fehlerMaengel(a, fv));
  if (a.format === 'bruch') {
    const w = bruchWert(a.loesung);
    if (!w || schl(w) !== String(a.loesung).replace('⁄', '/') || !a.gekuerzt) m.push(`Lösung ist kein vollständig gekürzter Bruch: ${a.loesung}`);
    if (w && kleiner(Q(1), w)) m.push('Eine Wahrscheinlichkeit ist höchstens 1');
    const gesehen = new Set();
    for (const f of a.typischeFehler ?? []) { const x = bruchWert(f.wert);
      if (!x) m.push(`typischer Fehler ist kein Bruch: ${f.wert}`); else { if (gleich(x, w)) m.push('typischer Fehler ist gleich der Lösung'); if (gesehen.has(schl(x))) m.push('typischer Fehler doppelt'); gesehen.add(schl(x)); }
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
  }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = lueckenNamen(a), keys = Object.keys(a.luecken ?? {});
    if (!keys.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length || namen.length !== keys.length || namen.some((n) => !keys.includes(n))) m.push('Format: Lücken im Text oder in der Tabelle passen nicht zu den Lösungen');
    for (const [n, l] of Object.entries(a.luecken ?? {})) m.push(...fehlerMaengel(l, fv, `Lücke ${n}`));
    if (a.format === 'tabelle') { const t = a.tabelle;
      if (t?.art) m.push(`Tabelle der Art ${t.art} gibt es in diesem Kapitel nicht`);
      else if (!t?.kopf?.length || t.zeilen.some((z) => z.length !== t.kopf.length)) m.push('Tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
      else if (t.kopf.length > 7) m.push('Tabelle: höchstens 7 Spalten'); }
  }
  if (a.format === 'auswahl') {
    const o = a.optionen ?? [], richtige = o.filter((x) => x.richtig).length;
    if (o.length < 2 || o.length > MAX_OPTIONEN[a.niveau] + (a.mehrfach ? 1 : 0)) m.push(`Format: ${o.length} Antworten (2 bis ${MAX_OPTIONEN[a.niveau]})`);
    if (a.mehrfach ? richtige < 1 || richtige === o.length : richtige !== 1) m.push('Format: Anzahl der richtigen Antworten');
    if (new Set(o.map((x) => x.text)).size !== o.length) m.push('Format: Antwort doppelt');
    for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`Antwort „${x.text}“: Fehlvorstellung unbekannt oder an der richtigen Antwort`);
    if (o.some((x) => x.bild) && !o.every((x) => x.bild?.art === 'gluecksrad')) m.push('Bildkarten: Jede Antwort zeigt ein Glücksrad');
  }
  if (a.format === 'zuordnen') { const p = a.paare ?? [];
    if (p.length < 3 || p.length > 5) m.push(`Zuordnen: ${p.length} Paare (3 bis 5)`);
    if (new Set(p.map((x) => x.links)).size !== p.length || new Set(p.map((x) => x.rechts)).size !== p.length) m.push('Zuordnen: Karte doppelt'); }
  if (a.format === 'ordnen') {
    if ((a.loesung ?? []).length < 3 || a.loesung.length > 5) m.push(`Ordnen: ${a.loesung?.length} Karten (3 bis 5)`);
    if (new Set(a.loesung).size !== a.loesung.length || [...a.karten].sort().join('|') !== [...a.loesung].sort().join('|')) m.push('Ordnen: Karten und Lösung passen nicht zusammen'); }
  return m;
}

// ---------- Bilder ----------
const istName = (x) => typeof x === 'string' && (x in FARBEN || /^\d{1,2}$/.test(x));
export function zufallBildMaengel(a, b) {
  const m = [];
  if (b.art === 'gluecksrad') {
    const f = b.felder ?? [], mitWinkel = f.filter((x) => x.winkel != null).length;
    if (f.length < 2 || f.length > 12) m.push(`Glücksrad mit ${f.length} Feldern (2 bis 12)`);
    if (f.some((x) => !istName(x.name))) m.push('Glücksrad: Jedes Feld trägt eine Farbe oder eine Zahl');
    if (mitWinkel && mitWinkel !== f.length) m.push('Glücksrad: Entweder hat jedes Feld einen Winkel oder keines');
    if (mitWinkel) { if (f.reduce((s, x) => s + x.winkel, 0) !== 360) m.push('Glücksrad: Die Winkel ergeben nicht 360°'); if (f.some((x) => x.winkel < 30 || !Number.isInteger(x.winkel))) m.push('Glücksrad: Jedes Feld hat mindestens 30° und ganze Grad'); if (new Set(f.map((x) => x.winkel)).size === 1) m.push('Glücksrad: Gleich große Felder stehen ohne Winkel da'); }
    if (!mitWinkel && f.length > 1 && f.every((x, i) => x.name === f[(i + 1) % f.length].name)) m.push('Glücksrad: Alle Felder sind gleich');
  } else if (b.art === 'urne') {
    const k = b.kugeln ?? [];
    if (k.length < 2 || k.length > 24) m.push(`Gefäß mit ${k.length} Kugeln (2 bis 24)`);
    if (k.some((x) => !istName(x))) m.push('Gefäß: Jede Kugel trägt eine Farbe oder eine Zahl');
    if (a.niveau === 'F' && k.length > 12) m.push('Gefäß: auf F höchstens 12 Kugeln');
  } else if (b.art === 'wuerfel') {
    if (b.flaechen ? b.flaechen.length !== 6 || b.flaechen.some((x) => !istName(x)) : !(b.augen?.length >= 1 && b.augen.length <= 3 && b.augen.every((x) => Number.isInteger(x) && x >= 1 && x <= 6))) m.push('Würfel: sechs Flächen oder ein bis drei Augenzahlen von 1 bis 6');
  } else if (b.art === 'muenzen') {
    if (!(b.seiten?.length >= 1 && b.seiten.length <= 4 && b.seiten.every((x) => ['Kopf', 'Zahl'].includes(x)))) m.push('Münzen: ein bis vier Münzen mit Kopf oder Zahl');
  } else m.push(`Bild ${b.art} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Sprache ----------
function sprachMaengel(a) {
  const m = [], ohneLuecken = (s) => String(s ?? '').replace(/\{\{\w+\}\}/g, '');
  const texte = [ohneLuecken(a.text), ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].join('\n');
  if (/Baumdiagramm|Pfadregel|Erwartungswert|Ergebnismenge|Ergebnisraum|Urne\b/.test(texte)) m.push('Wort kommt in diesem Kapitel nicht vor (Baumdiagramm, Pfadregel, Erwartungswert, Ergebnismenge, Urne)');
  if (/\?/.test(ohneLuecken(a.text))) m.push('Der Auftrag ist keine Frage');
  if (a.niveau === 'F' && /Ereignis|Laplace|relative Häufigkeit|absolute Häufigkeit|Primzahl|Vielfache|Teiler/.test(texte)) m.push('auf F kein „Ereignis“, „Laplace“, „relative Häufigkeit“, „Primzahl“');
  if (['F', 'G'].includes(a.niveau) && /Gegenereignis|\bP\(/.test(texte)) m.push('Gegenereignis und P(…) gibt es erst ab M');
  if (a.niveau !== 'E' && /[{}]/.test(texte)) m.push('Mengenklammern gibt es nur auf E');
  if (a.niveau !== 'E' && /\b[Rr]unde\b|gerundet/.test(texte)) m.push('gerundet wird nur auf E');
  if (['F', 'G'].includes(a.niveau) && /^7\.8\.[23]-/.test(a.lernziel) && /\d %|\d,\d/.test(texte)) m.push('auf F und G stehen Wahrscheinlichkeiten als Bruch, nicht in Prozent oder als Dezimalzahl');
  if (['F', 'G'].includes(a.niveau) && a.bild?.art === 'gluecksrad' && a.bild.felder.some((f) => f.winkel != null) && a.format !== 'auswahl') m.push('Mit verschieden großen Feldern rechnet erst M');
  if (/,\d{4,}/.test(texte)) m.push('höchstens drei Stellen nach dem Komma');
  return m;
}

// ---------- Nachweise ----------
const FEST = [1, 2, 3, 4, 6, 10, 36, 100, 360].map((x) => Q(x));
function gezeigt(a) {
  const liste = [...alleZahlen(a.text), ...(a.optionen ?? []).flatMap((o) => alleZahlen(o.text)), ...FEST];
  const strings = (x) => (x == null ? [] : typeof x === 'string' ? [x] : typeof x === 'number' ? [String(x).replace('.', ',')] : Array.isArray(x) ? x.flatMap(strings) : typeof x === 'object' ? Object.entries(x).filter(([k]) => !['art', 'luecke'].includes(k)).flatMap(([, v]) => strings(v)) : []);
  for (const quelle of [a.tabelle, a.daten, a.paare, a.karten]) for (const s of strings(quelle)) liste.push(...alleZahlen(s));
  // Was am Bild gezählt werden kann: alle Kugeln, Felder oder Flächen und die Anzahl je Farbe.
  const teile = a.bild?.kugeln ?? a.bild?.flaechen ?? a.bild?.felder?.map((f) => f.name);
  if (teile) { liste.push(Q(teile.length), Q(new Set(teile).size)); for (const f of new Set(teile)) { const k = teile.filter((x) => x === f).length; liste.push(Q(k), Q(teile.length - k)); } }
  for (const f of a.bild?.felder ?? []) if (f.winkel != null) liste.push(Q(f.winkel));
  return new Set(liste.map(schl));
}
function nachweisMaengel(a) {
  const m = [], M = (x) => m.push(x), nachweis = a.nachweis ?? [];
  if (!nachweis.length) return ['Nachweis fehlt'];
  const bekannt = gezeigt(a), optionen = a.optionen ?? [], richtige = optionen.filter((o) => o.richtig), offen = new Set(Object.keys(a.luecken ?? {}));
  const alles = [a.text, ...optionen.map((o) => o.text), ...(a.karten ?? []), ...(a.paare ?? []).map((p) => p.links)].join('\n');
  let belegt = false;
  const hat = (o, w, text) => (text ? o.text.includes(text) : false) || alleZahlen(o.text).some((z) => gleich(z, w));
  const trifft = (w, n, { text = null, still = false } = {}) => {
    if (n.zwischen) { bekannt.add(schl(w)); return; }
    if (n.luecke) { if (!gleich(w, wertVon(a.luecken?.[n.luecke]?.loesung))) M(`Nachweis ${n.art ?? 'Rechnung'}: Lücke ${n.luecke} ist ${a.luecken?.[n.luecke]?.loesung}, nachgezählt ${zeige(w)}`); else { offen.delete(n.luecke); belegt = true; } return; }
    if (a.format === 'zahl') { if (gleich(w, wertVon(a.loesung))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die Lösung ist ${a.loesung}, nachgezählt ${zeige(w)}`); return; }
    if (a.format === 'bruch') { if (gleich(w, bruchWert(a.loesung))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die Lösung ist ${a.loesung}, nachgezählt ${zeige(w)}`); return; }
    if (a.format === 'luecken' || a.format === 'tabelle') { const k = [...offen].find((x) => gleich(w, wertVon(a.luecken[x].loesung))); if (k) { offen.delete(k); belegt = true; } else if (!still) M(`Nachweis ${n.art}: Keine offene Lücke hat den Wert ${zeige(w)}`); return; }
    if (a.format === 'auswahl') { if (richtige.length && richtige.every((o) => hat(o, w, text))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die richtige Antwort nennt ${text ?? zeige(w)} nicht`); }
  };
  // Wert in der verlangten Schreibweise: Bruch, Dezimalzahl, Prozent.
  const als = (q, n) => (n.als === 'prozent' ? Q(q.z * 100, q.n) : q);
  const runde = (q, n) => { if (n.rund == null) return q; const f = 10 ** n.rund; if (a.niveau !== 'E' && (q.z * f) % q.n !== 0) M('Nachweis: Gerundet wird erst auf E'); return Q(Math.round((q.z * f) / q.n + 1e-9), f); };
  const wahrscheinlich = (g, mo, n) => {
    if (n.als === 'guenstig') { trifft(Q(g), n); return; }
    if (n.als === 'moeglich') { trifft(Q(mo), n); return; }
    if (!['bruch', 'dezimal', 'prozent'].includes(n.als)) { M(`Nachweis ${n.art}: unbekannte Schreibweise ${n.als}`); return; }
    if (['F', 'G'].includes(a.niveau) && n.als !== 'bruch') M(`Nachweis ${n.art}: Auf F und G steht die Wahrscheinlichkeit als Bruch`);
    const q = runde(als(Q(g, mo), n), n);
    if (n.als === 'bruch' && a.format === 'auswahl') { trifft(q, n, { text: `${q.z}⁄${q.n}` }); return; }
    trifft(q, n, { text: n.als === 'prozent' ? `${String(q.z / q.n).replace('.', ',')} %` : null, still: Boolean(n.still) });
    if (a.format === 'zahl' && a.auch) for (const w of a.auch) { const x = zahlWert(w), genau = als(Q(g, mo), n); if (!x || Math.abs(x.z / x.n - genau.z / genau.n) > 0.5) M(`Nachweis ${n.art}: „auch ${w}“ ist kein gerundeter Wert der Lösung`); }
  };
  for (const n of nachweis) {
    if (typeof n === 'string') {
      const gl = pGleichungen(n);
      if (gl.length !== 1 || gl[0].ganz.length < n.trim().length - 1) { M(`Nachweis: „${n}“ ist keine Gleichung`); continue; }
      if (!gl[0].ok) { M(`Nachweis: Gleichung stimmt nicht: ${n}`); continue; }
      for (const z of alleZahlen(gl[0].seiten[0])) if (!bekannt.has(schl(z))) M(`Nachweis: ${zeige(z)} in „${n}“ steht nicht in der Aufgabe`);
      for (const s of gl[0].seiten) for (const z of [...alleZahlen(s), pRechne(s)].filter(Boolean)) bekannt.add(schl(z));
      const letzte = gl[0].seiten.at(-1);
      for (const w of [pRechne(letzte), ...alleZahlen(letzte)].filter(Boolean)) trifft(w, { art: 'Rechnung' }, { still: true });
      continue;
    }
    switch (n?.art) {
      case 'laplace': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        const namen = namenVon(n.ergebnisse);
        if (namen.some((x) => trifftZu(n.regel, x) === null)) { M('Nachweis laplace: unbekannte Regel'); break; }
        const [g, mo] = gewicht(n.ergebnisse, (x) => trifftZu(n.regel, x));
        if (!n.ohneWort && !regelWort(n.regel)?.test(alles)) M(`Nachweis laplace: Das Ereignis ${JSON.stringify(n.regel)} steht nicht im Text`);
        if ('nicht' in n.regel && ['F', 'G'].includes(a.niveau)) M('Nachweis laplace: Das Gegenereignis gibt es erst ab M');
        bekannt.add(schl(Q(g))); bekannt.add(schl(Q(mo))); bekannt.add(schl(Q(g, mo))); bekannt.add(schl(Q(g * 100, mo)));
        if (n.hilf) break;
        // Sicher, möglich oder unmöglich: Die richtige Antwort beginnt mit dem passenden Wort.
        if (n.als === 'stufe') { const soll = g === 0 ? /^Unmöglich/ : g === mo ? /^Sicher/ : /^Möglich/; if (a.format === 'auswahl' && richtige.length === 1 && soll.test(richtige[0].text)) belegt = true; else M(`Nachweis laplace: ${g} von ${mo} günstig, die richtige Antwort passt nicht dazu`); break; }
        wahrscheinlich(g, mo, n); break;
      }
      // Bildkarten mit Glücksrädern: Genau die richtige Karte hat die verlangte Wahrscheinlichkeit.
      case 'karte': {
        const soll = wertVon(n.wert);
        if (!soll || !a.text.includes(n.wert)) { M('Nachweis karte: Der verlangte Wert steht nicht im Text'); break; }
        if (!regelWort(n.regel)?.test(a.text)) M(`Nachweis karte: Das Ereignis ${JSON.stringify(n.regel)} steht nicht im Text`);
        const p = (o) => { const f = o.bild?.felder ?? []; return f.length && !f.some((x) => x.winkel != null) ? Q(f.filter((x) => trifftZu(n.regel, x.name)).length, f.length) : null; };
        if (a.format !== 'auswahl' || optionen.some((o) => !p(o))) { M('Nachweis karte: Jede Antwort zeigt ein Glücksrad mit gleich großen Feldern'); break; }
        if (optionen.every((o) => gleich(p(o), soll) === o.richtig)) belegt = true; else M(`Nachweis karte: Nicht genau die richtige Karte hat die Wahrscheinlichkeit ${n.wert}`);
        break;
      }
      // Anteil von einer Anzahl: Beide Zahlen stehen in der Aufgabe.
      case 'anteil': {
        const von = wertVon(n.von), p = wertVon(n.p);
        if (!von || !p || !a.text.includes(n.von) || !a.text.includes(n.p)) { M('Nachweis anteil: Anzahl oder Wahrscheinlichkeit steht nicht im Text'); break; }
        trifft(Q(von.z * p.z, von.n * p.n), n); break;
      }
      // Bildkarten: Genau die richtigen Karten zeigen ein Glücksrad mit gleich großen Feldern.
      case 'gleichgross': {
        if (a.format !== 'auswahl' || optionen.some((o) => o.bild?.art !== 'gluecksrad')) { M('Nachweis gleichgross: Jede Antwort zeigt ein Glücksrad'); break; }
        if (optionen.every((o) => o.bild.felder.every((f) => f.winkel == null) === o.richtig)) belegt = true; else M('Nachweis gleichgross: Nicht genau die richtigen Karten haben gleich große Felder');
        break;
      }
      // Mehrfachauswahl: Jede Antwort ist ein Ergebnis; angekreuzt sind genau die günstigen.
      case 'treffer': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (!regelWort(n.regel)?.test(a.text)) M(`Nachweis treffer: Das Ereignis ${JSON.stringify(n.regel)} steht nicht im Text`);
        if (a.format !== 'auswahl' || optionen.some((o) => !n.ergebnisse.map(nenne).includes(o.text))) { M('Nachweis treffer: Jede Antwort ist ein mögliches Ergebnis'); break; }
        if (optionen.every((o) => trifftZu(n.regel, n.ergebnisse.find((x) => nenne(x) === o.text)) === o.richtig)) belegt = true; else M('Nachweis treffer: Angekreuzt sind nicht genau die günstigen Ergebnisse');
        break;
      }
      // Die richtige Antwort nennt genau die günstigen Ergebnisse (mit gegen: die des Gegenereignisses).
      case 'liste': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (!regelWort(n.regel)?.test(a.text)) M(`Nachweis liste: Das Ereignis ${JSON.stringify(n.regel)} steht nicht im Text`);
        if (n.gegen && (['F', 'G'].includes(a.niveau) || !/Gegenereignis/.test(a.text))) M('Nachweis liste: Das Gegenereignis steht ab M und im Text');
        const soll = [...new Set(n.ergebnisse)].filter((x) => trifftZu(n.regel, x) !== Boolean(n.gegen)).map(nenne).join(', ');
        if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text === soll && optionen.filter((o) => o.text === soll).length === 1) belegt = true; else M(`Nachweis liste: Die richtige Antwort ist nicht „${soll}“`);
        break;
      }
      // Zuordnen: Zu jeder Beschreibung links gehören rechts genau ihre günstigen Ergebnisse.
      case 'paarliste': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (a.format !== 'zuordnen' || a.paare.length !== Object.keys(n.regeln ?? {}).length) { M('Nachweis paarliste: je Paar eine Regel'); break; }
        for (const p of a.paare) { const r = n.regeln[p.links]; if (!r) { M(`Nachweis paarliste: keine Regel für „${p.links}“`); continue; }
          if (!regelWort(r)?.test(p.links)) M(`Nachweis paarliste: „${p.links}“ passt nicht zur Regel`);
          const soll = [...new Set(n.ergebnisse)].filter((x) => trifftZu(r, x)).map(nenne).join(', ');
          if (p.rechts !== soll) M(`Nachweis paarliste: Zu „${p.links}“ gehören ${soll}, nicht ${p.rechts}`); }
        belegt = true; break;
      }
      // Auswahl: Jede Antwort ist eine Beschreibung; richtig ist genau die, deren günstige Ergebnisse die genannte Liste sind.
      case 'beschreibung': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        const soll = sortiert(n.liste ?? []), gezeigteZahlen = alleZahlen(a.text).map(schl);
        for (const x of n.liste ?? []) if (!gezeigteZahlen.includes(schl(Q(Number(x))))) M(`Nachweis beschreibung: ${x} steht nicht im Text`);
        if (a.format !== 'auswahl' || optionen.some((o) => !n.regeln?.[o.text])) { M('Nachweis beschreibung: je Antwort eine Regel'); break; }
        for (const o of optionen) if (!regelWort(n.regeln[o.text])?.test(o.text)) M(`Nachweis beschreibung: „${o.text}“ passt nicht zur Regel`);
        if (optionen.every((o) => (sortiert([...new Set(n.ergebnisse)].filter((x) => trifftZu(n.regeln[o.text], x))) === soll) === o.richtig)) belegt = true; else M('Nachweis beschreibung: Nicht genau die richtige Antwort beschreibt die Ergebnisse');
        break;
      }
      // Faire Regel: Richtig ist genau die Antwort, bei der die Hälfte aller Ergebnisse günstig ist.
      case 'haelfte': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (a.format !== 'auswahl' || !/fair/.test(a.text)) { M('Nachweis haelfte: Auswahl zu einem fairen Spiel'); break; }
        const zahl = (o) => (n.regeln ? (n.regeln[o.text] ? n.ergebnisse.filter((x) => trifftZu(n.regeln[o.text], x)).length : null) : n.ergebnisse.filter((x) => alleZahlen(o.text).some((z) => gleich(z, Q(Number(x))))).length);
        if (optionen.some((o) => zahl(o) === null)) { M('Nachweis haelfte: je Antwort eine Regel'); break; }
        if (n.regeln) for (const o of optionen) if (!regelWort(n.regeln[o.text])?.test(o.text)) M(`Nachweis haelfte: „${o.text}“ passt nicht zur Regel`);
        if (optionen.every((o) => (2 * zahl(o) === n.ergebnisse.length) === o.richtig)) belegt = true; else M('Nachweis haelfte: Nicht genau die richtige Antwort macht das Spiel fair');
        break;
      }
      // Bruch aus zwei nachgerechneten Zahlen.
      case 'quotient': {
        const z = wertVon(n.z), nn = wertVon(n.n);
        if (!z || !nn || !bekannt.has(schl(z)) || !bekannt.has(schl(nn))) { M(`Nachweis quotient: ${n.z} oder ${n.n} ist nicht nachgerechnet`); break; }
        const q = Q(z.z * nn.n, z.n * nn.z); bekannt.add(schl(q));
        trifft(n.als === 'prozent' ? Q(q.z * 100, q.n) : q, n, { text: `${q.z}⁄${q.n}` }); break;
      }
      // Zuordnen: Zu jedem Ereignis links gehört rechts seine Wahrscheinlichkeit.
      case 'paarweise': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (a.format !== 'zuordnen' || a.paare.length !== Object.keys(n.regeln ?? {}).length) { M('Nachweis paarweise: je Paar eine Regel'); break; }
        for (const p of a.paare) { const r = n.regeln[p.links]; if (!r) { M(`Nachweis paarweise: keine Regel für „${p.links}“`); continue; }
          const [g, mo] = gewicht(n.ergebnisse, (x) => trifftZu(r, x)), soll = Q(g, mo);
          if (g > 0 && !regelWort(r)?.test(p.links)) M(`Nachweis paarweise: „${p.links}“ passt nicht zur Regel`);
          if (!gleich(wertVon(p.rechts), soll)) M(`Nachweis paarweise: „${p.links}“ hat die Wahrscheinlichkeit ${zeige(soll)}, nicht ${p.rechts}`); }
        belegt = true; break;
      }
      case 'verschiedene': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        const versch = [...new Set(n.ergebnisse)];
        if (n.als === 'anzahl') { trifft(Q(versch.length), n); break; }
        if (n.als === 'liste') {
          const soll = sortiert(versch.map(nenne)), lies = (o) => sortiert(o.text.split(', '));
          if (a.format !== 'auswahl' || richtige.length !== 1 || lies(richtige[0]) !== soll) M('Nachweis verschiedene: Die richtige Antwort nennt nicht genau alle Ergebnisse');
          else if (optionen.some((o) => !o.richtig && lies(o) === soll)) M('Nachweis verschiedene: Eine falsche Antwort nennt auch alle Ergebnisse'); else belegt = true;
          break;
        }
        if (n.als === 'moeglich') { if (a.format === 'auswahl' && optionen.every((o) => versch.map(nenne).includes(o.text) === o.richtig)) belegt = true; else M('Nachweis verschiedene: Angekreuzt sind nicht genau die möglichen Ergebnisse'); break; }
        M(`Nachweis verschiedene: unbekannt ${n.als}`); break;
      }
      case 'zweifach': {
        if (!Array.isArray(n.a) || !Array.isArray(n.b) || n.a.length < 2 || n.b.length < 2) { M('Nachweis zweifach: zwei Geräte mit mindestens zwei Ergebnissen'); break; }
        const reihe6 = sortiert(['1', '2', '3', '4', '5', '6']);
        if (/zwei Würfel|Würfel wird zweimal|Zwei Würfel|beiden Würfel/.test(a.text) && (sortiert(n.a) !== reihe6 || sortiert(n.b) !== reihe6)) M('Nachweis zweifach: Zwei Würfel haben je die Ergebnisse 1 bis 6');
        const alle = n.a.flatMap((x) => n.b.map((y) => [x, y]));
        if (alle.some((p) => trifftZu2(n.regel, p) === null)) { M('Nachweis zweifach: unbekannte Regel'); break; }
        const guenstig = alle.filter((p) => trifftZu2(n.regel, p));
        bekannt.add(schl(Q(guenstig.length))); bekannt.add(schl(Q(alle.length)));
        if (n.hilf) break;
        if (n.als === 'menge') { const soll = mengeText(guenstig.map(([x, y]) => `(${x}|${y})`)); if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text === soll) belegt = true; else M(`Nachweis zweifach: Die richtige Antwort ist nicht ${soll}`); break; }
        wahrscheinlich(guenstig.length, alle.length, n); break;
      }
      case 'menge': {
        const gm = geraetMaengel(a, n.ergebnisse);
        if (gm.length) { gm.forEach(M); break; }
        if (a.niveau !== 'E') M('Nachweis menge: Mengenschreibweise nur auf E');
        const soll = mengeText([...new Set(n.ergebnisse)].filter((x) => trifftZu(n.regel, x)).map(nenne));
        if (!regelWort(n.regel)?.test(a.text)) M(`Nachweis menge: Das Ereignis ${JSON.stringify(n.regel)} steht nicht im Text`);
        if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text === soll) belegt = true; else M(`Nachweis menge: Die richtige Antwort ist nicht ${soll}`);
        break;
      }
      case 'fair': {
        const zwei = Array.isArray(n.zwei), alle = zwei ? n.zwei[0].flatMap((x) => n.zwei[1].map((y) => [x, y])) : n.ergebnisse;
        if (!zwei) { const gm = geraetMaengel(a, n.ergebnisse); if (gm.length) { gm.forEach(M); break; } }
        const stand = Object.entries(n.spieler ?? {}).map(([name, r]) => [name, zwei ? alle.filter((p) => trifftZu2(r, p)).length : gewicht(alle, (x) => trifftZu(r, x))[0]]);
        if (stand.length !== 2) { M('Nachweis fair: genau zwei Spieler'); break; }
        for (const [, k] of stand) bekannt.add(schl(Q(k)));
        const gesamt = zwei ? alle.length : gewicht(alle, () => true)[1];
        bekannt.add(schl(Q(gesamt)));
        for (const [name] of stand) if (!a.text.includes(name)) M(`Nachweis fair: ${name} steht nicht im Text`);
        if (n.hilf) break;
        if (n.als) { const s = stand.find(([name]) => name === n.als.spieler); if (!s) { M('Nachweis fair: Spieler unbekannt'); break; } wahrscheinlich(s[1], gesamt, { ...n, als: n.als.form }); break; }
        const fair = stand[0][1] === stand[1][1], vorn = stand[0][1] > stand[1][1] ? stand[0][0] : stand[1][0];
        if (a.format !== 'auswahl' || richtige.length !== 1) { M('Nachweis fair: Auswahl mit einer richtigen Antwort'); break; }
        const pol = polaritaet(richtige[0].text);
        if (pol !== fair) { M(`Nachweis fair: Das Spiel ist ${fair ? 'fair' : 'nicht fair'} (${stand.map(([x, k]) => `${x}: ${k}`).join(', ')})`); break; }
        if (!fair && !richtige[0].text.includes(vorn)) { M(`Nachweis fair: Die richtige Antwort nennt ${vorn} nicht als bevorzugt`); break; }
        belegt = true; break;
      }
      case 'haeufigkeit': {
        const zeilen = a.daten?.zeilen ?? [], z = zeilen.find((x) => x[0] === n.name), gesamt = zeilen.reduce((s, x) => s + Number(x[1]), 0);
        if (!z || !Number.isInteger(gesamt) || gesamt <= 0) { M(`Nachweis haeufigkeit: ${n.name} steht nicht in der Datentabelle`); break; }
        if (!a.text.includes(n.name)) M(`Nachweis haeufigkeit: ${n.name} steht nicht im Text`);
        if (a.text.match(/(\d+)-mal/) && Number(a.text.match(/(\d+)-mal/)[1]) !== gesamt) M(`Nachweis haeufigkeit: Die Tabelle hat zusammen ${gesamt}, der Text nennt ${a.text.match(/(\d+)-mal/)[1]}`);
        const q = Q(Number(z[1]), gesamt);
        if (!['bruch', 'dezimal', 'prozent'].includes(n.als)) { M('Nachweis haeufigkeit: Schreibweise fehlt'); break; }
        trifft(runde(als(q, n), n), n); break;
      }
      case 'runden': {
        const genau = pRechne(n.rechnung), w = wertVon(n.wert);
        if (!genau || !w) { M('Nachweis runden: Rechnung oder Wert nicht lesbar'); break; }
        for (const z of alleZahlen(n.rechnung)) if (!bekannt.has(schl(z))) M(`Nachweis runden: ${zeige(z)} steht nicht in der Aufgabe`);
        const f = 10 ** n.stellen, soll = Math.round((genau.z * f) / genau.n + 1e-9) / f;
        if (Math.abs(soll - w.z / w.n) > 1e-9) { M(`Nachweis runden: ${n.rechnung} ist gerundet ${String(soll).replace('.', ',')}, nicht ${n.wert}`); break; }
        if (a.niveau !== 'E' && (genau.z * f) % genau.n !== 0) M('Nachweis runden: Gerundet wird erst auf E');
        bekannt.add(schl(w));
        trifft(w, n, { text: n.wert, still: Boolean(n.still) }); break;
      }
      case 'max': {
        const e = Object.entries(n.werte ?? {}).map(([k, v]) => [k, alleZahlen(v)[0] ?? null]);
        if (e.length < 2 || e.some(([, w]) => !w)) { M('Nachweis max: mindestens zwei lesbare Werte'); break; }
        for (const [k, w] of e) if (!bekannt.has(schl(w))) M(`Nachweis max: ${zeige(w)} für ${k} ist nicht nachgerechnet`);
        const sort = [...e].sort((x, y) => (kleiner(x[1], y[1]) ? -1 : kleiner(y[1], x[1]) ? 1 : 0)), bester = n.min ? sort[0] : sort.at(-1), zweiter = n.min ? sort[1] : sort.at(-2);
        if (gleich(bester[1], zweiter[1])) { M('Nachweis max: Zwei Werte sind gleich groß'); break; }
        if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text.startsWith(bester[0])) belegt = true; else M(`Nachweis max: Die richtige Antwort beginnt nicht mit „${bester[0]}“`);
        break;
      }
      case 'ordnung': {
        if (a.format !== 'ordnen') { M('Nachweis ordnung: nur beim Ordnen'); break; }
        const w = a.loesung.map((x) => wertVon(n.werte?.[x]));
        if (w.some((x) => !x)) { M('Nachweis ordnung: Eine Karte hat keinen Wert'); break; }
        if (w.some((x, i) => i > 0 && !kleiner(w[i - 1], x))) M('Nachweis ordnung: Die Lösung ist nicht aufsteigend geordnet');
        for (const [k, v] of Object.entries(n.werte)) if (!bekannt.has(schl(wertVon(v)))) M(`Nachweis ordnung: ${v} für ${k} ist nicht nachgezählt`);
        belegt = true; break;
      }
      case 'wert': { const w = wertVon(n.wert); if (!w) { M('Nachweis wert: keine Zahl'); break; } if (!bekannt.has(schl(w))) M(`Nachweis wert: ${n.wert} ist nicht nachgerechnet`); trifft(w, n); break; }
      case 'urteil': {
        const pol = optionen.map((o) => polaritaet(o.text));
        if (!pol.some((p) => p !== null)) { M('Nachweis urteil: keine Antwort mit „Stimmt“ oder „Falsch“'); break; }
        if (!richtige.some((o) => polaritaet(o.text) === n.stimmt)) M('Nachweis urteil: Keine richtige Antwort passt zum Urteil');
        belegt = true; break;
      }
      case 'frei': if (!n.grund && !n.text) M('Nachweis frei: Grund fehlt'); belegt = true; break;
      default: M(`Nachweis: unbekannte Art ${n?.art}`);
    }
  }
  if (a.format === 'luecken') for (const x of pGleichungen(a.text.replace(/\{\{(\w+)\}\}/g, (_, k) => String(a.luecken?.[k]?.loesung ?? '?')))) if (!x.ok) M(`Lückentext: Gleichung stimmt nicht: ${x.ganz}`);
  if (offen.size) M(`Nachweis: Lücke ${[...offen].join(', ')} ist nicht nachgerechnet`);
  if (optionen.some((o) => /^(Stimmt|Falsch)/.test(o.text)) && !nachweis.some((n) => n?.art === 'urteil')) M('Antworten mit „Stimmt“ oder „Falsch“ brauchen ein Urteil im Nachweis');
  if (!belegt) M('Nachweis: Die Lösung ist nicht nachgerechnet');
  return m;
}

export function pruefeZufallAufgabe(a, fehlvorstellungen) {
  const m = [], f = formatMaengel(a, fehlvorstellungen);
  m.push(...f);
  if (f.some((x) => /^Format/.test(x))) return m;
  m.push(...sprachMaengel(a));
  if (a.bild) m.push(...zufallBildMaengel(a, a.bild).map((x) => `Bild: ${x}`));
  for (const o of a.optionen ?? []) if (o.bild) m.push(...zufallBildMaengel(a, o.bild).map((x) => `Bildkarte ${o.text}: ${x}`));
  if (a.heftaufgabe && ['F', 'G'].includes(a.niveau)) m.push('Heftaufgaben gibt es in diesem Kapitel erst ab M');
  m.push(...nachweisMaengel(a));
  return m;
}
// Zählt als Bild: Datentabelle einer Versuchsreihe, Tabelle zum Ergänzen, Bildkarten.
export const zufallHatBild = (a) => Boolean(a.daten) || (a.format === 'tabelle' && Boolean(a.tabelle?.kopf)) || Boolean(a.optionen?.some((o) => o.bild));
