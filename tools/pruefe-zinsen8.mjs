// Prüfprogramm für Klasse 8, Kapitel 5 „Prozente und Zinsen“ (ADR 0072).
// Format, Dreisatztabelle, Prozentband und jede Rechnung im Nachweis prüft der Prüfer der Klasse 7 (tools/pruefe-prozent.mjs).
// Hier stehen die Regeln dieses Kapitels: die Sprache der vier Stufen, der Hinweis auf den Taschenrechner ab M, das Bankjahr mit 360 Tagen
// und die Nachweise für Zinseszinsen. Zinseszinsen werden mit ganzen Zahlen beliebiger Länge nachgerechnet, nie mit Kommazahlen des Rechners.

import { pruefeProzentAufgabe, prozentHatBild, pGleichungen } from './pruefe-prozent.mjs';
import { zahlWert } from './pruefe-zuordnungen.mjs';

export const TASCHENRECHNER = 'Du darfst den Taschenrechner nutzen.';
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const DEZ = '(?:\\d{1,3}(?:\\u00a0\\d{3})+|\\d+)(?:,\\d+)?';
// Prozentsätze auf F: bequeme Sätze und die Summen und Reste, die bei einer Erhöhung oder Senkung entstehen.
const F_SAETZE = [0, 1, 2, 5, 10, 20, 25, 50, 75, 80, 90, 100, 110, 120, 125, 150];

// Tausendstel einer Zahl mit Komma als BigInt („2,5“ → 2500n). null, wenn sie mehr als drei Stellen hat.
function tausendstel(x) {
  const m = String(x).replace(/ /g, '').match(/^(\d+)(?:,(\d{1,3}))?$/);
  return m ? BigInt(m[1]) * 1000n + BigInt((m[2] ?? '').padEnd(3, '0')) : null;
}
// Kapital nach den Zinsfaktoren (1 + p/100) der Liste ps, auf Cent gerundet: [Cent, genau?].
function endkapital(k, ps) {
  let z = tausendstel(k), n = 1000n;
  for (const p of ps) { z *= 100000n + tausendstel(p); n *= 100000n; }
  const cent = (2n * z * 100n + n) / (2n * n);
  return [cent, (z * 100n) % n === 0n];
}
const cent = (x) => { const t = tausendstel(x); return t !== null && t % 10n === 0n ? t / 10n : null; };

function sprachMaengel(a) {
  const m = [], teile = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})], texte = teile.join('\n');
  const sichtbar = [a.text, ...(a.optionen ?? []).map((o) => o.text), JSON.stringify(a.bild ?? ''), JSON.stringify(a.tabelle ?? '')].join('\n');
  const FG = ['F', 'G'].includes(a.niveau);
  if (/Prozentstreifen|Tortendiagramm|Promille|Zinsfuß|Prozentfuß|Rendite|Verzinsung|Logarithmus|Lösungsmenge|p\. ?a\./i.test(texte)) m.push('Wort kommt in diesem Kapitel nicht vor (Zinsfuß, Rendite, Verzinsung, Promille, p. a.)');
  if (/,\d{5,}/.test(texte)) m.push('höchstens vier Stellen nach dem Komma');
  const prozente = [...sichtbar.matchAll(new RegExp(`(${DEZ}) %`, 'g'))].map((x) => zahlWert(x[1])).filter(Boolean).map((q) => q.z / q.n);
  if (a.niveau === 'F' && prozente.some((p) => !F_SAETZE.includes(p))) m.push(`auf F nur bequeme Prozentsätze (gefunden ${prozente.filter((p) => !F_SAETZE.includes(p)).join(', ')})`);
  if (FG && prozente.some((p) => !Number.isInteger(p))) m.push('Prozentsätze mit Komma gibt es erst ab M');
  if (a.niveau === 'F' && /\d,(?!50(?!\d))\d/.test(sichtbar)) m.push('auf F nur ganze Zahlen und Geld mit ,50');
  if (FG && /\b[Rr]unde\b|gerundet|ungefähr/.test(texte)) m.push('gerundet wird erst ab M');
  if (FG && /faktor|Zinsformel|q = |K₀|Kₙ/i.test(texte)) m.push('Wachstumsfaktor, Zinsfaktor und Formeln mit Buchstaben gibt es erst ab M');
  if (a.niveau !== 'E' && /Prozentpunkt|Dispo|überz/i.test(texte)) m.push('Prozentpunkte und der Dispokredit stehen nur auf E');
  if (a.niveau !== 'E' && new RegExp(`\\d\\. (?:${MONATE.join('|')})`).test(texte)) m.push('Tage zwischen zwei Daten zählt nur E');
  if (/\b365\b/.test(a.text) && !/\b360\b/.test(texte)) m.push('Wer 365 Tage nennt, nennt auch das Bankjahr mit 360 Tagen');
  // Taschenrechner (Grilling Q4): ab M steht der Hinweis in jeder Aufgabe, auf F und G nie.
  if (FG === a.text.includes(TASCHENRECHNER)) m.push(FG ? 'Taschenrechner erst ab M' : 'Ab M steht der Satz zum Taschenrechner in der Aufgabe');
  if (/(?<![A-Za-zÄÖÜäöüß])von (?:\d[\d, ]*)(?: \S+)? = /.test(texte)) m.push('„… von … = …“ ist keine Gleichung: Schreibe „sind“ oder die Rechnung');
  if (/\bZins\b/.test(texte)) m.push('Es heißt „Zinsen“ und „Zinssatz“, nicht „Zins“');
  return m;
}

// Wertetabelle als Bild (Guthaben Jahr für Jahr): zwei gleich lange Zeilen.
const bilder = {
  wertetabellen: (a, b) => (!b.tabellen?.length || b.tabellen.length > 2 || b.tabellen.some((t) => t.zeilen?.length !== 2 || t.zeilen[0].length !== t.zeilen[1].length || t.zeilen[0].length < 3 || t.zeilen[0].length > 6) ? ['Wertetabelle mit zwei gleich langen Zeilen und höchstens 5 Spalten'] : []),
};

const arten = {
  // Zinseszinsen: k wächst mit den Zinssätzen ps (oder n Jahre lang mit p) auf wert, gerundet auf Cent. Mit rueck ist k gesucht und wert gegeben.
  zinseszins(n, { a, M, trifft, bekannt, Q, schl }) {
    const ps = n.ps ?? Array(n.n).fill(n.p), soll = cent(n.wert);
    if (!ps.length || ps.length > 20 || ps.some((p) => tausendstel(p) === null) || tausendstel(n.k) === null || soll === null) { M('Nachweis zinseszins: Kapital, Zinssatz oder Wert nicht lesbar'); return; }
    const [ist, genau] = endkapital(n.k, ps);
    if (ist !== soll) { M(`Nachweis zinseszins: ${n.k} € werden zu ${String(ist).replace(/(\d\d)$/, ',$1')} €, nicht ${n.wert} €`); return; }
    if (!genau && ['F', 'G'].includes(a.niveau)) M('Nachweis zinseszins: Auf F und G gehen die Zinseszinsen auf Cent genau auf');
    if (!genau && !/Runde/.test(a.text) && !n.zwischen && !n.rueck) M('Nachweis zinseszins: Der Auftrag nennt die Rundungsstelle nicht');
    const w = (x) => zahlWert(String(x));
    for (const p of new Set(ps)) if (!bekannt.has(schl(w(p)))) M(`Nachweis zinseszins: Der Zinssatz ${p} % steht nicht in der Aufgabe`);
    if (n.n != null && n.n > 3 && !bekannt.has(schl(Q(n.n)))) M(`Nachweis zinseszins: ${n.n} Jahre stehen nicht in der Aufgabe`);
    const [gegeben, gesucht] = n.rueck ? [n.wert, n.k] : [n.k, n.wert];
    if (!bekannt.has(schl(w(gegeben)))) M(`Nachweis zinseszins: ${gegeben} € steht nicht in der Aufgabe und ist nicht nachgerechnet`);
    bekannt.add(schl(w(gesucht)));
    trifft(w(gesucht), n, { still: Boolean(n.still) });
  },
  // Schwelle: Nach n Jahren ist das Kapital zum ersten Mal mindestens ziel (bei p % Zinseszinsen).
  schwelle(n, { a, M, trifft, bekannt, Q, schl, belege }) {
    const ziel = cent(n.ziel);
    if (ziel === null || tausendstel(n.k) === null || tausendstel(n.p) === null || !(n.n >= 1 && n.n <= 40)) { M('Nachweis schwelle: nicht lesbar'); return; }
    const nach = (j) => endkapital(n.k, Array(j).fill(n.p))[0];
    if (!(nach(n.n) >= ziel && nach(n.n - 1) < ziel)) { M(`Nachweis schwelle: ${n.ziel} € sind nicht nach genau ${n.n} Jahren erreicht`); return; }
    for (const x of [n.k, n.p]) if (!bekannt.has(schl(zahlWert(String(x))))) M(`Nachweis schwelle: ${x} steht nicht in der Aufgabe`);
    bekannt.add(schl(Q(n.n)));
    if (a.format === 'auswahl') { if (a.optionen.filter((o) => o.richtig).every((o) => new RegExp(`(?<![\\d,])${n.n} Jahre`).test(o.text))) belege(); else M(`Nachweis schwelle: Die richtige Antwort nennt ${n.n} Jahre nicht`); return; }
    trifft(Q(n.n), n);
  },
  // Zinstage nach der Bankregel: jeder Monat 30 Tage. Die beiden Daten stehen als „12. März“ in der Aufgabe.
  tage(n, { a, M, trifft, bekannt, Q, schl }) {
    const [d1, m1] = n.von, [d2, m2] = n.bis, tage = (m2 - m1) * 30 + (Math.min(d2, 30) - Math.min(d1, 30));
    if (!(m1 >= 1 && m2 <= 12 && tage > 0)) { M('Nachweis tage: Die Daten liegen nicht im selben Jahr hintereinander'); return; }
    for (const [d, mo] of [n.von, n.bis]) if (!a.text.includes(`${d}. ${MONATE[mo - 1]}`)) M(`Nachweis tage: „${d}. ${MONATE[mo - 1]}“ steht nicht in der Aufgabe`);
    if (tage !== n.tage) { M(`Nachweis tage: Es sind ${tage} Zinstage, nicht ${n.tage}`); return; }
    bekannt.add(schl(Q(tage)));
    trifft(Q(tage), n, { still: true });
  },
};

const OPT = { sprache: sprachMaengel, bandUeber100: true, dreisatzFrei: true, rundenAb: ['M', 'E'], fest: [12, 30, 360], bilder, arten };

export function pruefeZins8Aufgabe(a, fehlvorstellungen) {
  const m = pruefeProzentAufgabe(a, fehlvorstellungen, OPT);
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es in diesem Kapitel auf M und E');
  return m;
}
export const zins8Gleichungen = pGleichungen;
export const zins8HatBild = (a) => prozentHatBild(a);
