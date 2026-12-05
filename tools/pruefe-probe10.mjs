// Prüfer der Probeprüfungen Klasse 10 (ADR 0099). Rechnet jede Lösung unabhängig aus dem Nachweis nach,
// prüft die Punkte (A1 10, A2 20, jede Wahlaufgabe 5 + 5) und die Figuren.
// Aufruf: node tools/pruefe-probe10.mjs [aufgabenpool/klasse-10.json]; ohne Datei werden die Prüfungen frisch erzeugt.
import { readFileSync } from 'node:fs';
import { rechne as rechneTrig } from './trig10.mjs';
import { rechne as rechneExp } from './exp10.mjs';
import { figurBildMaengel } from './pruefe-dreiecke.mjs';
import { fuenfWerte, zentralwert } from '../src/schueler/daten.js';
import { probepruefungen, PROBE_ZEITEN } from './probepruefung-10.mjs';

const datei = process.argv[2];
const pruefungen = datei ? JSON.parse(readFileSync(datei, 'utf8')).probepruefungen : probepruefungen();
const maengel = [];
const fehler = (wo, text) => maengel.push(`${wo}: ${text}`);

// Term mit Komma, Minuszeichen, Wurzeln, Winkelfunktionen und hochgestellten Zahlen ausrechnen.
const HOCH = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
export function wert(term) {
  const t = String(term);
  let w = rechneTrig(t);
  if (!Number.isFinite(w)) w = rechneExp(t);
  if (!Number.isFinite(w) && /[⁴-⁹]/.test(t)) w = rechneTrig(t.replace(/([\d,]+)([⁴-⁹])/g, (_, b, e) => `(${Array(HOCH[e]).fill(b).join(' · ')})`));
  return w;
}
// Zahl aus einer Lösung: 18, '0,5', '−0,27', '5⁄33'.
export function zahl(x) {
  if (typeof x === 'number') return x;
  const s = String(x).trim().replace(/−/g, '-').replace(/\s/g, '');
  const b = s.match(/^(-?\d+)⁄(\d+)$/);
  if (b) return Number(b[1]) / Number(b[2]);
  return Number(s.replace(',', '.'));
}
const stellenVon = (x) => (typeof x === 'string' && x.includes(',') ? x.split(',')[1].length : 0);
const rund = (x, st) => Math.round(x * 10 ** st + 1e-9 * Math.sign(x)) / 10 ** st;
// Term in x (Polynom) an einer Stelle ausrechnen.
const komma = (x) => `(${x < 0 ? '−' : ''}${String(Math.abs(x)).replace('.', ',')})`;
const anStelle = (term, x, name = 'x') => wert(String(term).replace(new RegExp(name, 'g'), komma(x)));
const nah = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const istGleich = (term, f, xs = [-2, -0.5, 0, 1, 3]) => xs.every((x) => nah(anStelle(term, x), f(x)));
const punkt = (s) => s.split('|').map(zahl);
const loeseQuadrat = (a, b, c) => {
  if (Math.abs(a) < 1e-12) return [-c / b];
  const d = b * b - 4 * a * c;
  if (d < -1e-9) return [];
  if (Math.abs(d) < 1e-9) return [-b / (2 * a)];
  return [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)];
};
const gleicheMengen = (ist, soll) => ist.length === soll.length && soll.every((s) => ist.some((i) => (Array.isArray(s) ? s.every((v, k) => nah(v, i[k], 1e-6)) : nah(s, i, 1e-6))));
const LUECKE = /\{\{(\w+)\}\}/g;
const lueckenIm = (teil) => {
  if (teil.format === 'tabelle') return teil.tabelle.zeilen.flat().filter((z) => z && typeof z === 'object').map((z) => z.luecke);
  return [...String(teil.text).matchAll(LUECKE)].map((m) => m[1]);
};
const FORMATE = new Set(['zahl', 'luecken', 'auswahl', 'term', 'loesungen', 'bruch', 'tabelle']);

// Sollwert eines Teils oder einer Lücke.
function soll(teil, luecke) {
  if (luecke) return teil.luecken[luecke].loesung;
  return teil.loesung;
}
// Gerundeter Vergleich: der nachgerechnete Wert gerundet auf die Stellen der Lösung (oder `stellen`) gleich der Lösung.
function vergleiche(wo, sollwert, istwert, stellen) {
  const st = stellen ?? stellenVon(sollwert);
  const s = zahl(sollwert);
  if (!Number.isFinite(istwert)) return fehler(wo, `Nachweis nicht berechenbar (Lösung ${sollwert})`);
  if (typeof sollwert === 'string' && sollwert.includes('⁄')) { if (!nah(s, istwert, 1e-9)) fehler(wo, `Lösung ${sollwert}, nachgerechnet ${istwert}`); return; }
  if (!nah(rund(istwert, st), s, 1e-9)) fehler(wo, `Lösung ${sollwert}, nachgerechnet ${istwert.toFixed(st + 3)} (gerundet ${rund(istwert, st)})`);
}

// Fünf Kennwerte eines Boxplots aus der Rangliste.
const fuenf = (l) => fuenfWerte([...l].sort((a, b) => a - b));

function pruefeNachweis(wo, teil, n, aufgabe) {
  const sw = n.luecke ? soll(teil, n.luecke) : soll(teil);
  const w = n.luecke ? `${wo} Lücke ${n.luecke}` : wo;
  if (n.luecke && !teil.luecken?.[n.luecke]) return fehler(w, 'Nachweis zu einer Lücke, die es nicht gibt');
  if (n.term != null && n.ungleich == null && !n.vergleich) vergleiche(w, sw, wert(n.term), n.stellen);
  if (n.ungleich != null && nah(wert(n.term), n.ungleich)) fehler(w, 'Behauptung sollte falsch sein, stimmt aber');
  if (n.vergleich) { const v = zahl(sw); for (const x of n.vergleich) if (!(wert(x) < v)) fehler(w, `${x} ist nicht kleiner als ${v}`); }
  if (n.muster) {
    const figuren = aufgabe.bild?.figuren ?? [];
    figuren.forEach((f, i) => { if (f.felder.length !== n.muster[i]) fehler(w, `Muster ${f.nr} hat ${f.felder.length} Plättchen, erwartet ${n.muster[i]}`); });
    if (n.formeln) for (const o of teil.optionen) {
      const term = n.formeln[o.text];
      if (!term) { fehler(w, `keine Formel zu „${o.text}“`); continue; }
      const passt = n.muster.every((s, i) => nah(anStelle(term, i + 1, 'n'), s));
      if (passt !== o.richtig) fehler(w, `Formel „${o.text}“ passt ${passt ? '' : 'nicht '}zum Muster, ist aber als ${o.richtig ? 'richtig' : 'falsch'} markiert`);
    }
  }
  if (n.fuenf) {
    const f = fuenf(n.fuenf), gleich = f.every((x, i) => nah(x, n.plot[i]));
    if (gleich === Boolean(n.falsch)) fehler(w, `Rangliste ergibt ${f.join(', ')}, Boxplot ${n.plot.join(', ')}`);
    if (!n.falsch && aufgabe.bild?.art === 'boxplot' && !aufgabe.bild.plots.some((p) => p.werte.every((x, i) => nah(x, n.plot[i])))) fehler(w, 'Boxplot fehlt im Bild');
  }
  if (n.zentralwert && !nah(zentralwert([...n.zentralwert].sort((a, b) => a - b)), n.gleich)) fehler(w, 'Zentralwert stimmt nicht');
  if (n.parabel) { const { d, e } = n.parabel; if (!istGleich(n.gleich, (x) => (x - d) ** 2 + e)) fehler(w, `${n.gleich} hat nicht den Scheitel (${d}|${e})`); if (teil.format === 'term' && teil.loesung !== n.gleich) fehler(w, 'Lösung und Nachweis verschieden'); }
  if (n.gerade) { for (const [x, y] of n.gerade) if (!nah(anStelle(n.gleich, x), y)) fehler(w, `${n.gleich} geht nicht durch (${x}|${y})`); if (teil.loesung !== n.gleich) fehler(w, 'Lösung und Nachweis verschieden'); }
  if (n.durch) {
    for (const [x, y] of n.durch) if (!nah(anStelle(n.gleich, x), y)) fehler(w, `${n.gleich} geht nicht durch (${x}|${y})`);
    const a = (anStelle(n.gleich, 1) + anStelle(n.gleich, -1) - 2 * anStelle(n.gleich, 0)) / 2;
    if (!nah(a, 1)) fehler(w, `${n.gleich} ist keine nach oben geöffnete Normalparabel`);
    if (teil.loesung !== n.gleich) fehler(w, 'Lösung und Nachweis verschieden');
  }
  if (n.schnitt) {
    const [a, b, c] = n.schnitt.f, [m, t] = n.schnitt.g;
    const xs = loeseQuadrat(a, b - m, c - t), pk = xs.map((x) => [x, m * x + t]);
    const sollP = n.punkte ?? teil.loesungen.map(punkt);
    if (!gleicheMengen(pk, sollP)) fehler(w, `Schnittpunkte ${pk.map((p) => p.join('|')).join(', ')}, erwartet ${sollP.map((p) => p.join('|')).join(', ')}`);
  }
  if (n.gleichung) {
    const [l, r] = n.gleichung.split('=');
    const f = (x) => anStelle(l, x) - anStelle(r, x);
    const c = f(0), a = (f(1) + f(-1) - 2 * c) / 2, b = (f(1) - f(-1)) / 2;
    if (!nah(f(2), 4 * a + 2 * b + c)) fehler(w, 'Gleichung ist nicht quadratisch');
    if (!gleicheMengen(loeseQuadrat(a, b, c), teil.loesungen.map(zahl))) fehler(w, `Lösungen ${loeseQuadrat(a, b, c).join(', ')}, erwartet ${teil.loesungen.join(', ')}`);
  }
  if (n.raute) {
    const [A, B, C, D] = n.raute, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const s = [d(A, B), d(B, C), d(C, D), d(D, A)];
    const ist = s.every((x) => nah(x, s[0])), richtig = teil.optionen.find((o) => o.richtig).text.startsWith('Stimmt.');
    if (ist !== richtig) fehler(w, `Viereck ist ${ist ? '' : 'keine '}Raute`);
  }
  if (n.lgs) for (const g of n.lgs) { const [l, r] = g.split('='); const sub = (s) => wert(s.replace(/x/g, komma(n.x)).replace(/y/g, komma(n.y))); if (!nah(sub(l), sub(r))) fehler(w, `(${n.x}|${n.y}) erfüllt ${g} nicht`); }
  if (n.lgs) { if (!nah(zahl(teil.luecken.a.loesung), n.x) || !nah(zahl(teil.luecken.b.loesung), n.y)) fehler(w, 'Lösung und Nachweis verschieden'); }
  if (n.erstes) { const { start, q, grenze, jahr } = n.erstes; let j = jahr, v = start; while (v <= grenze) { v *= q; j++; } vergleiche(w, sw, j); }
  if (n.potenz) { const e = zahl(sw); if (!nah(n.potenz.faktor * 10 ** e, n.potenz.links, 1e-12)) fehler(w, `${n.potenz.faktor} · 10^${e} ist nicht ${n.potenz.links}`); }
  if (n.nullstellen) for (const [name, [a, b, c]] of Object.entries(n.nullstellen)) { const zwei = b * b - 4 * a * c > 0; if (zwei !== (name === n.zwei)) fehler(w, `${name} hat ${zwei ? 'zwei' : 'nicht zwei'} Nullstellen`); }
}

// Strecken und Winkel aus der Figur gegen die Lücken.
function pruefeFigur(wo, teil, bild) {
  if (!teil.figur || bild?.art !== 'figur') return;
  const P = Object.fromEntries(bild.punkte.map((p) => [p.n, p.p]));
  for (const [l, f] of Object.entries(teil.figur)) {
    const s = zahl(teil.luecken[l].loesung);
    let ist;
    if (Array.isArray(f)) ist = Math.hypot(P[f[0]][0] - P[f[1]][0], P[f[0]][1] - P[f[1]][1]);
    else { const v = (a) => [P[a][0] - P[f.s][0], P[a][1] - P[f.s][1]], a = v(f.a), b = v(f.b); ist = Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; }
    if (Math.abs(ist - s) > 0.06) fehler(`${wo} Lücke ${l}`, `Figur zeigt ${ist.toFixed(2)}, Lösung ${s}`);
  }
}

function punkteVon(teil) {
  if (teil.format === 'luecken' || teil.format === 'tabelle') return Object.values(teil.luecken).reduce((s, l) => s + (l.punkte ?? 0), 0);
  return teil.punkte ?? 0;
}

const ids = new Set();
for (const p of pruefungen) {
  const summe = {};
  for (const t of p.teile) {
    summe[t.id] = 0;
    for (const a of t.aufgaben) {
      const wo = `${p.id} ${a.nr}`;
      let ap = 0;
      if (!a.loesungsweg?.length) fehler(wo, 'kein Lösungsweg');
      if (!a.text) fehler(wo, 'kein Text');
      if (a.bild?.art === 'figur') for (const m of figurBildMaengel(a.bild)) fehler(wo, m);
      if (a.bild?.art === 'boxplot' && !(a.bild.skala?.fein > 0 && a.bild.skala?.schritt > 0)) fehler(wo, 'Boxplot-Skala braucht schritt und fein');
      if (/Sie\b/.test(a.text) === false && !a.teile.some((x) => /Sie\b/.test(x.text))) fehler(wo, 'Aufgabe ist nicht gesiezt');
      if (/\b(du|dein|deine|berechne|gib)\b/i.test([a.text, ...a.teile.map((x) => x.text)].join(' '))) fehler(wo, 'Du-Form statt Sie');
      for (const teil of a.teile) {
        const tw = `${wo} (${teil.id})`;
        if (ids.has(teil.id)) fehler(tw, 'Kennung doppelt'); ids.add(teil.id);
        if (!FORMATE.has(teil.format)) fehler(tw, `Format ${teil.format} unbekannt`);
        if (teil.hilfsmittel !== t.hilfsmittel || teil.taschenrechner !== t.hilfsmittel) fehler(tw, 'Hilfsmittel passen nicht zum Prüfungsteil');
        const tp = punkteVon(teil);
        if (!(tp > 0) || tp * 4 !== Math.round(tp * 4)) fehler(tw, `Punkte ${tp}`);
        ap += tp;
        if (teil.luecken) {
          const im = lueckenIm(teil), def = Object.keys(teil.luecken);
          if (im.length !== def.length || !def.every((x) => im.includes(x))) fehler(tw, `Lücken im Text ${im.join(',')} passen nicht zu ${def.join(',')}`);
          for (const [n, l] of Object.entries(teil.luecken)) if (!(l.punkte > 0)) fehler(tw, `Lücke ${n} ohne Punkte`);
        }
        if (teil.format === 'auswahl' && teil.optionen.filter((o) => o.richtig).length < 1) fehler(tw, 'keine richtige Option');
        if (teil.format === 'auswahl' && !teil.mehrfach && teil.optionen.filter((o) => o.richtig).length !== 1) fehler(tw, 'Einfachauswahl mit mehreren richtigen Optionen');
        const nachweise = teil.nachweis ?? [];
        if (!nachweise.length) fehler(tw, 'kein Nachweis');
        if (teil.luecken) for (const n of Object.keys(teil.luecken)) if (!nachweise.some((x) => x.luecke === n || x.lgs)) fehler(tw, `Lücke ${n} ohne Nachweis`);
        for (const n of nachweise) pruefeNachweis(tw, teil, n, a);
        pruefeFigur(tw, teil, a.bild);
      }
      if (!nah(ap, a.punkte)) fehler(wo, `Punkte der Teile ${ap}, angegeben ${a.punkte}`);
      if (t.id === 'B' && a.punkte !== 5) fehler(wo, 'Wahlaufgabe hat nicht 5 Punkte');
      summe[t.id] += a.punkte;
    }
    if (t.id === 'B') {
      const gruppen = [...new Set(t.aufgaben.map((a) => a.gruppe))];
      if (gruppen.join() !== 'B1,B2,B3') fehler(`${p.id} B`, `Gruppen ${gruppen.join()}`);
      for (const g of gruppen) if (t.aufgaben.filter((a) => a.gruppe === g).length !== 2) fehler(`${p.id} ${g}`, 'nicht genau zwei Teile a und b');
      if (t.wahl !== 2) fehler(`${p.id} B`, 'Wahl nicht 2 von 3');
    }
  }
  const sollSumme = { A1: 10, A2: 20, B: 30 };
  for (const [k, v] of Object.entries(sollSumme)) if (!nah(summe[k], v)) fehler(p.id, `Teil ${k} hat ${summe[k]} Punkte, verlangt ${v}`);
}
if (PROBE_ZEITEN.a1 + PROBE_ZEITEN.a2b !== 210) fehler('Zeiten', 'Arbeitszeit nicht 210 Minuten');

if (maengel.length) { console.error(`Probeprüfungen: ${maengel.length} Mängel\n${maengel.join('\n')}`); process.exit(1); }
console.log(`Probeprüfungen: ${pruefungen.length} Prüfungen, ${[...ids].length} Teile, alles nachgerechnet.`);
