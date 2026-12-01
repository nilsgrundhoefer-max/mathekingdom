// Aufgaben zu 7.6.1 „Proportionale Zuordnungen“ (Lernziele P1, P2) nach ADR 0015 und ADR 0064.
// P1: an Tabelle, Text und Schaubild erkennen, ob eine Zuordnung proportional ist. Die Hälfte der Erkenn-Aufgaben ist nicht proportional
// (Grundgebühr, „3 zum Preis von 2“, Körpergröße und Alter, Gerade neben dem Nullpunkt, Linie mit Knick).
// P2: Wertetabellen ergänzen und die Zuordnung im Schaubild darstellen (Punkte eintragen). F verdoppelt und halbiert, G rechnet bis zum
// Zehnfachen und mit Cent, M rechnet über den Wert für 1 mit Dezimalzahlen und gleicht Einheiten an, E ergänzt in beiden Zeilen und rückwärts.

import { zz, wahl, mische, Z, opt, auswahl, kind, sechs, H, FREI, E, t, g, zahl, luecken, lk, LK, wertetabelle, wbild, sbild, achsen, punkteEintragen, karten, TAB, DS, EIN, ABL, PKT, WERT, URTEIL, KARTE, paarText,
  kp, f7, je7, achsenFuer, propBild, festBild, knickBild, P_GELD, P_BURG, P_LINIE, P_STUECK } from './7-6-zuordnungen.mjs';

const P1 = '7.6.1-P1', P2 = '7.6.1-P2';
const PROP = 'Die Zuordnung ist proportional.', NICHT = 'Die Zuordnung ist nicht proportional.';
const WENN = { prop: PROP, gerade: NICHT, sonst: NICHT };
// Wertepaare [x, y] in Tausendsteln. fest: ein fester Betrag, der dazukommt (dann ist die Zuordnung nicht proportional).
const paareVon = (j, xs, fest = 0) => xs.map((x) => [E(x), Math.round(x * j) + fest]);
const tab = (k, paare, n) => ({ ...(n ? { n } : {}), namen: [k.xn, k.yn], paare: paarText(paare, f7(k)) });
const PT = (k, paare) => paarText(paare, f7(k));
const fest = (k, n) => (k.geld ? wahl(n === 'F' ? [1000, 2000] : [500, 1500, 2500]) : k.yGanz || k.ye === 'g' || k.ye === 'ml' || k.ye === 'km' ? wahl([5000, 10000, 20000]) : wahl([1000, 2000, 3000]));
// Körpergröße nach Alter: wächst, aber nicht proportional.
const wachstum = () => { const alter = [3, 6, 12], start = zz(94, 99); return alter.map((a, i) => [E(a), E(start + [0, 20, 52][i] + zz(0, 3))]); };
const ALTER = { xn: 'Alter in Jahren', yn: 'Größe in cm' };

export function proportional7() {
  // ================= P1: proportionale Zuordnungen erkennen =================
  // Tabelle prüfen und entscheiden.
  const entscheide = (n, namen, xs, prop, mitBed = false) => () => { const k = kp(namen), paare = paareVon(je7(k, n), xs, prop ? 0 : fest(k, n));
    return auswahl(Z(mitBed && prop ? k.bed : null, n === 'F' ? 'Prüfe die Zahlen in der Tabelle.' : 'Prüfe die Wertepaare in der Tabelle.', 'Entscheide.'), [opt(PROP, prop, prop ? undefined : 'je-mehr-proportional'), opt(NICHT, !prop)],
      H(n, 'Proportional heißt: Zum Doppelten gehört das Doppelte.', 'Bei „3 → 12“ und „6 → 24“ gehört zum Doppelten das Doppelte.', `Vergleiche die Spalten für ${t(paare[0][0])} und ${t(paare[1][0])}.`), { bild: wbild(tab(k, paare)), nachweis: [EIN(PT(k, paare), { prop: PROP, keines: NICHT })] }); };
  // Zwei oder drei Tabellen: Genau eine ist proportional.
  const waehle = (n, namen, xs, anzahl) => () => { const k = kp(namen), j = je7(k, n), namenT = mische(['A', 'B', 'C'].slice(0, anzahl));
    const tabs = [paareVon(j, xs), paareVon(j, xs, fest(k, n)), xs.map((x, i) => [E(x), Math.round(xs[0] * j) + i * fest(k, 'F')])].slice(0, anzahl).map((p, i) => ({ n: namenT[i], p }));
    if (tabs.slice(1).some((x) => JSON.stringify(x.p) === JSON.stringify(tabs[0].p)) || (anzahl === 3 && JSON.stringify(tabs[1].p) === JSON.stringify(tabs[2].p))) return null;
    const sortiert = [...tabs].sort((p, q) => p.n.localeCompare(q.n)), optionen = sortiert.map((x) => opt(`Tabelle ${x.n}`, x === tabs[0], x === tabs[0] ? undefined : 'je-mehr-proportional'));
    return { ...auswahl(Z(n === 'F' || n === 'G' ? null : k.bed, 'Kreuze die proportionale Zuordnung an.'), optionen,
      H(n, 'In der richtigen Tabelle gehört zum Doppelten das Doppelte.', 'Bei „3 → 12“ und „6 → 24“ gehört zum Doppelten das Doppelte.', `Vergleiche in jeder Tabelle die Spalten für ${xs[0]} und ${xs[1]}.`),
      { bild: wbild(...sortiert.map((x) => tab(k, x.p, `Tabelle ${x.n}`))), nachweis: [{ art: 'tabwahl', regel: 'prop' }] }), optionen }; };
  // Aussage beurteilen.
  const urteil = (n, namen, xs, prop) => () => { const k = kp(namen), paare = paareVon(je7(k, n), xs, prop ? 0 : fest(k, n)), kn = kind(), f1 = f7(k);
    return auswahl(Z(`${kn} sagt: „Die Zuordnung ist proportional.“`, 'Beurteile die Aussage mit der Tabelle.'), [opt(prop ? 'Stimmt. Zum Doppelten gehört immer das Doppelte.' : `Falsch. Zu ${t(paare[1][0])} gehört nicht das Doppelte von ${f1(paare[0][1])}.`, true), opt(prop ? `Falsch. Zu ${t(paare[1][0])} gehört nicht das Doppelte von ${f1(paare[0][1])}.` : 'Stimmt. Zum Doppelten gehört immer das Doppelte.', false), opt(prop ? 'Falsch. Die Werte werden immer größer.' : 'Stimmt. Beide Werte werden größer.', false, prop ? undefined : 'je-mehr-proportional')],
      H(n, 'Bei proportionalen Zuordnungen gehört zum Doppelten das Doppelte.', 'Bei „3 → 12“ und „6 → 24“ gehört zum Doppelten das Doppelte.', `Verdopple ${f1(paare[0][1])} und vergleiche mit der Tabelle.`), { bild: wbild(tab(k, paare)), nachweis: [EIN(PT(k, paare), null, { ist: prop ? 'prop' : 'keines' }), URTEIL(prop)] }); };
  // Schaubild prüfen. art: 'prop', 'fest' (Gerade neben dem Nullpunkt) oder 'knick'.
  const bildVon = (n, namen, art, xmax = 4) => { const k = kp(namen), j = je7(k, n === 'F' ? 'F' : 'G'), fb = art === 'fest' ? wahl([1, 2]) : 0;
    const a0 = achsenFuer(k, art === 'knick' ? j / 2 : j, art === 'knick' ? xmax * 2.5 : xmax, { sx: 1000 });
    if (!a0 || (n === 'F' && a0.y[1] % 1000 !== 0)) return null;
    const fw = fb * a0.y[1], a = art === 'fest' ? achsen(a0.x, [a0.y[0], a0.y[1], a0.h + fb > 10 ? 2 : a0.y[2], a0.y[3]], a0.b, a0.h + fb) : a0;
    if (a.h > 14) return null;
    return { k, j, a, bild: art === 'prop' ? propBild(k, a, j, xmax) : art === 'fest' ? festBild(k, a, j, xmax, fw) : knickBild(achsen(a.x, a.y, xmax + 1, a.h), j / 2, xmax) }; };
  const erkenne = (n, namen, art) => () => { const b = bildVon(n, namen, art); if (!b) return null;
    const ist = art === 'prop' ? 'prop' : art === 'fest' ? 'gerade' : 'sonst';
    return auswahl(Z('Prüfe das Schaubild.', 'Entscheide.'), [opt(PROP, art === 'prop', art === 'prop' ? undefined : 'je-mehr-proportional'), opt(NICHT, art !== 'prop')],
      H(n, b.k.stueck ? 'Proportional heißt: Die Punkte liegen auf einer Geraden durch den Nullpunkt.' : 'Proportional heißt: Die Linie ist eine Gerade durch den Nullpunkt.', 'Der Nullpunkt ist der Punkt (0|0) unten links.', art === 'knick' ? 'Achte auf den Knick in der Linie.' : 'Lege ein Lineal an und schau auf den Nullpunkt.'), { bild: b.bild, nachweis: [{ art: 'bildart', ist, wenn: WENN }] }); };
  const begruende = (n, namen, art) => () => { const b = bildVon(n, namen, art); if (!b || b.k.stueck) return null;
    const ist = art === 'prop' ? 'prop' : art === 'fest' ? 'gerade' : 'sonst';
    const richtig = art === 'prop' ? 'Proportional. Die Linie ist eine Gerade durch den Nullpunkt.' : art === 'fest' ? 'Nicht proportional. Die Gerade geht nicht durch den Nullpunkt.' : 'Nicht proportional. Die Linie hat einen Knick.';
    const falsch = [art === 'prop' ? opt('Nicht proportional. Die Gerade berührt die Achse nach oben.', false) : opt('Proportional. Die Linie steigt.', false, 'je-mehr-proportional'), art === 'fest' ? opt('Proportional. Die Linie ist gerade.', false, 'je-mehr-proportional') : opt('Nicht proportional. Die Linie steigt zu steil.', false), art === 'knick' ? opt('Proportional. Die Linie beginnt im Nullpunkt.', false, 'je-mehr-proportional') : opt('Nicht proportional. Die Achsen haben verschiedene Einteilungen.', false)];
    return auswahl(Z('Prüfe das Schaubild.', n === 'G' ? 'Kreuze die richtige Begründung an.' : 'Entscheide und begründe.'), [opt(richtig, true), ...falsch],
      H(n, 'Proportional heißt: Die Linie ist eine Gerade durch den Nullpunkt.', 'Beides muss stimmen: gerade und durch den Nullpunkt.', 'Prüfe zuerst den Nullpunkt und dann die ganze Linie.'), { bild: b.bild, nachweis: [{ art: 'bildart', ist }, FREI('Begründung: Gerade durch den Nullpunkt')] }); };
  // Text: Welche Zuordnung ist proportional? Die Bedingung steht im Text.
  const TEXTE = [['Anzahl der Kinokarten → Preis\nJede Karte kostet gleich viel.', true], ['Zeit → Strecke eines Zugs\nDer Zug fährt immer gleich schnell.', true], ['Gewicht der Tomaten → Preis\nJedes Kilogramm kostet gleich viel.', true], ['Arbeitszeit → Lohn\nJede Stunde wird gleich bezahlt.', true], ['Anzahl der Karren → Anzahl der Steine\nJeder Karren bringt gleich viele Steine.', true],
    ['Alter eines Kindes → Körpergröße', false], ['Fahrstrecke im Taxi → Preis\nEs gibt eine Grundgebühr.', false, 'grundgebuehr-uebersehen'], ['Anzahl der Hefte → Preis\nAb 10 Heften wird jedes Heft billiger.', false], ['Zeit → Höhe einer Sonnenblume', false], ['Anzahl der Fahrten → Preis\nDazu kommt einmal der Preis für den Ausweis.', false, 'grundgebuehr-uebersehen'], ['Seitenlänge eines Quadrats → Flächeninhalt', false]];
  const situation = (n, mehrfach = false) => () => { const ja = mische(TEXTE.filter((s) => s[1])).slice(0, mehrfach ? 2 : 1), nein = mische(TEXTE.filter((s) => !s[1] && (n !== 'G' || !/Quadrat/.test(s[0])))).slice(0, mehrfach ? 3 : n === 'G' ? 2 : 3);
    return auswahl(Z(mehrfach ? 'Kreuze alle proportionalen Zuordnungen an.' : 'Kreuze die proportionale Zuordnung an.'), mische([...ja, ...nein]).map(([text, r, fv]) => opt(n === 'G' ? text : text.replace('\n', ' '), r, r ? undefined : fv ?? 'je-mehr-proportional')),
      H(n, 'Frage dich: Gehört zum Doppelten immer das Doppelte?', 'Ein fester Betrag oder ein Rabatt stört.', 'Suche die Zuordnung, bei der für jede Einheit gleich viel dazukommt.'), { mehrfach: mehrfach || undefined, nachweis: [FREI('Sachlogik: proportional nur, wenn jede Einheit gleich viel beiträgt')] }); };
  // Grundgebühr in der Tabelle: Aussage beurteilen.
  const tarif = (n) => () => { const gb = wahl([2, 3, 5]), je = wahl([2, 3, 4]), xs = [1, 2, 4], paare = xs.map((x) => [E(x), E(gb + je * x)]), kn = kind(), was = wahl([['Ein Tretboot kostet', 'Zeit in h'], ['Ein Leihrad kostet', 'Zeit in h'], ['Eine Kegelbahn kostet', 'Zeit in h']]);
    return auswahl(Z(`${was[0]} ${gb} € Grundgebühr.`, `Dazu kommen ${je} € für jede Stunde.`, `${kn} sagt: „Die Zuordnung ist proportional.“`, 'Beurteile die Aussage mit der Tabelle.'), [opt(`Falsch. Zu 2 h gehört nicht das Doppelte von ${gb + je} €.`, true), opt('Stimmt. Jede Stunde kostet gleich viel.', false, 'grundgebuehr-uebersehen'), opt('Stimmt. Beide Werte werden größer.', false, 'je-mehr-proportional')],
      H(n, 'Prüfe: Gehört zum Doppelten das Doppelte?', 'Die Grundgebühr wird nur einmal bezahlt.', `Verdopple ${gb + je} € und vergleiche mit dem Preis für 2 h.`), { bild: wbild({ namen: [was[1], 'Preis in €'], paare: paarText(paare) }), nachweis: [EIN(paarText(paare), null, { ist: 'keines' }), URTEIL(false)] }); };
  sechs(P1, 'F', [entscheide('F', P_GELD, [1, 2, 4], true, true), entscheide('F', P_GELD, [1, 2, 4], false), erkenne('F', P_LINIE, 'prop'), waehle('F', P_GELD, [2, 4, 8], 2), urteil('F', ['zug', 'tonne'], [1, 2, 4], false), erkenne('F', ['zug', 'tonne', 'stoff'], 'fest')]);
  sechs(P1, 'G', [
    entscheide('G', P_GELD, [2, 4, 8], true),
    tarif('G'),
    erkenne('G', P_STUECK, 'fest'),
    waehle('G', P_GELD, [2, 4, 6], 3),
    situation('G'),
    // „3 zum Preis von 2“: ein Angebot macht die Zuordnung nicht proportional.
    () => { const k = kp('saft', 'kino'), p = wahl(k.je.F), paare = [[1000, p], [2000, 2 * p], [3000, 2 * p]], kn = kind();
      return auswahl(Z(`Angebot: 3 ${k.xe} zum Preis von 2.`, `${kn} sagt: „Die Zuordnung ist proportional.“`, 'Beurteile die Aussage mit der Tabelle.'), [opt(`Falsch. 3 ${k.xe} kosten nicht das Dreifache von ${g(p)} €.`, true), opt('Stimmt. Zum Doppelten gehört das Doppelte.', false, 'je-mehr-proportional'), opt('Stimmt. Ein Angebot ändert nichts.', false)],
        H('G', 'Prüfe auch das Dreifache.', 'Zum Dreifachen gehört bei proportionalen Zuordnungen das Dreifache.', `Rechne 3 · ${g(p)} € und vergleiche mit der Tabelle.`), { bild: wbild(tab(k, paare)), nachweis: [EIN(PT(k, paare), null, { ist: 'keines' }), URTEIL(false)] }); },
  ]);
  // Ab M: mit dem Quotienten prüfen.
  const quot = (k, [x, y]) => `${f7(k)(y)} ${k.ye} : ${t(x)}`;
  const mitQuotient = (n, namen, xs, prop, preise = null) => () => { const k = kp(namen), j = preise ? wahl(preise) : je7(k, n), paare = paareVon(j, xs, prop ? 0 : fest(k, n)), f1 = f7(k);
    const q = paare.map(([x, y]) => (y * 1000) / x);
    if (q.some((v) => !Number.isInteger(v) || (k.geld && v % 10))) return null;
    return auswahl(Z('Prüfe die Tabelle mit dem Quotienten.', 'Entscheide und begründe.'), [opt(prop ? `Proportional. Die Wertepaare sind quotientengleich: immer ${f1(q[0])}.` : `Nicht proportional. Die Quotienten sind verschieden: ${f1(q[0])} und ${f1(q[1])}.`, true), opt(prop ? 'Nicht proportional. Die Werte in der zweiten Zeile sind keine Vielfachen.' : `Proportional. Die Wertepaare sind quotientengleich: immer ${f1(q[0])}.`, false, prop ? undefined : 'je-mehr-proportional'), opt('Proportional. Beide Werte werden größer.', false, 'je-mehr-proportional'), opt(`Nicht proportional. Zu ${t(paare[0][0])} gehört nicht ${t(paare[0][0])}.`, false)],
      H(n, 'Teile in jeder Spalte den zweiten Wert durch den ersten.', `Rechne ${quot(k, paare[0])} und ${quot(k, paare[1])}. Sind die Quotienten gleich, ist die Zuordnung proportional.`), { bild: wbild(tab(k, paare)), nachweis: [...paare.slice(0, 2).map((p, i) => `${f1(p[1])} : ${t(p[0])} = ${f1(q[i])}`), EIN(PT(k, paare), null, { ist: prop ? 'prop' : 'keines' }), FREI('Die richtige Antwort nennt die berechneten Quotienten')] }); };
  // Zwei Linien in einem Schaubild.
  const zweiLinien = (n, welche) => () => { const m = wahl([2, 3]), c = wahl([2, 4]), a = achsen(['Zeit in h', 1000], ['Kosten in €', 2000], 5, (4 * m + c) / 2 + 2), [was, A, B] = wahl([['zwei Kanuverleihen', 'A', 'B'], ['zwei Kletterhallen', 'A', 'B'], ['zwei Parkhäusern', 'A', 'B']]);
    const linien = { beideProp: [[[0, 0], [4000, E(4 * m)]], [[0, 0], [4000, E(4 * (m - 1))]]], nurA: [[[0, 0], [4000, E(4 * m)]], [[0, E(c)], [4000, E(c + 4 * (m - 1))]]], nurB: [[[0, E(c)], [4000, E(c + 4 * m)]], [[0, 0], [4000, E(4 * (m - 1))]]] }[welche];
    const text = { beideProp: 'Beide Zuordnungen sind proportional.', nurA: 'Nur die Zuordnung A ist proportional.', nurB: 'Nur die Zuordnung B ist proportional.' };
    return auswahl(Z(`Das Schaubild zeigt die Kosten bei ${was} A und B.`, 'Entscheide, welche Zuordnung proportional ist.'), [opt(text.beideProp, welche === 'beideProp', welche === 'beideProp' ? undefined : 'je-mehr-proportional'), opt(text.nurA, welche === 'nurA'), opt(text.nurB, welche === 'nurB'), opt('Keine der beiden Zuordnungen ist proportional.', false)],
      H(n, 'Prüfe für jede Gerade, ob sie durch den Nullpunkt geht.', 'Eine Gerade, die an der Achse nach oben über dem Nullpunkt beginnt, zeigt einen festen Betrag.'), { bild: sbild(a, { zuege: [{ punkte: linien[0], n: A }, { punkte: linien[1], n: B, stil: 'zweite' }] }),
        nachweis: [ABL(0, linien[0][0][1] / 1000, { zug: 0, hilf: true }), ABL(0, linien[1][0][1] / 1000, { zug: 1, hilf: true }), FREI('proportional ist genau die Gerade, die im Nullpunkt beginnt')] }); };
  sechs(P1, 'M', [
    // Quotienten berechnen.
    () => { const k = kp(P_GELD), j = je7(k, 'M'), xs = mische([2, 3, 4, 5, 6, 8]).slice(0, 2).sort((p, q) => p - q), paare = paareVon(j, xs);
      return luecken(Z(k.bed, 'Berechne für beide Wertepaare den Quotienten.', `${quot(k, paare[0])} = {{a}} €`, `${quot(k, paare[1])} = {{b}} €`), { a: lk(j, [[paare[0][1], 'dreisatz-zwischenwert']], g), b: lk(j, [[paare[1][1], 'dreisatz-zwischenwert']], g) },
        H('M', 'Der Quotient ist der Preis für 1.', `Teile den Preis durch die erste Größe: ${quot(k, paare[0])}.`), { bild: wbild(tab(k, paare)), nachweis: [`${quot(k, paare[0])} = ${g(j)} €`] }); },
    mitQuotient('M', P_GELD, [2, 4, 5], true),
    mitQuotient('M', ['zug', 'tonne', 'reis'], [2, 4, 5], false),
    begruende('M', P_LINIE, 'fest'),
    // Mengenrabatt: Ab 10 Stück wird es billiger.
    () => { const k = kp('saft', 'kino'), j = wahl(k.name === 'saft' ? [1200, 1600] : [7000, 8000]), ab = k.name === 'saft' ? 200 : 1000, paare = [[2000, 2 * j], [5000, 5 * j], [10000, 10 * (j - ab)]], kn = kind();
      return auswahl(Z(`${kn} sagt: „Zu 10 gehört ${g(paare[2][1])} €. Die Zuordnung ist proportional.“`, 'Beurteile die Aussage mit dem Quotienten.'), [opt(`Falsch. Für 2 und 5 ist der Quotient ${g(j)}, für 10 aber ${g(j - ab)}.`, true), opt(`Stimmt. Der Quotient ist immer ${g(j)}.`, false, 'je-mehr-proportional'), opt('Stimmt. Zum Fünffachen von 2 gehört das Fünffache.', false), opt('Falsch. Der Preis wird bei 10 kleiner als bei 5.', false)],
        H('M', 'Berechne für jede Spalte den Quotienten.', `Rechne ${g(paare[2][1])} € : 10 und vergleiche mit den anderen Quotienten.`), { bild: wbild(tab(k, paare)), nachweis: [`${g(paare[0][1])} € : 2 = ${g(j)} €`, `${g(paare[2][1])} € : 10 = ${g(j - ab)} €`, EIN(PT(k, paare), null, { ist: 'keines' }), URTEIL(false)] }); },
    situation('M'),
  ]);
  sechs(P1, 'E', [
    mitQuotient('E', ['tomaten', 'trauben', 'diesel', 'stoff'], [1.5, 2.5, 4], true, [1200, 1600, 2400, 2800]),
    mitQuotient('E', ['zug', 'tonne'], [1.5, 2.5, 4], false, [8000, 12000, 20000]),
    situation('E', true),
    // Fehlersuche: Ein Wertepaar passt nicht zur proportionalen Zuordnung.
    () => { const k = kp(P_GELD), j = je7(k, 'M'), xs = [2, 3, 5, 8], i = zz(1, 3), paare = paareVon(j, xs), falsch = paare.map((p, n) => (n === i ? [p[0], p[1] + wahl([250, 500, 750])] : p));
      return zahl(Z(`${k.bed} In der Tabelle ist ein Preis falsch.`, 'Bestimme den richtigen Preis für das falsche Wertepaar.'), paare[i][1], '€', [[falsch[i][1], 'je-mehr-proportional'], [j, 'dreisatz-zwischenwert']],
        H('E', 'Berechne für jede Spalte den Quotienten. Eine Spalte weicht ab.'), { bild: wbild(tab(k, falsch)), nachweis: [`${g(paare[0][1])} € : ${xs[0]} = ${g(j)} €`, `${xs[i]} · ${g(j)} € = ${g(paare[i][1])} €`, WERT(g(paare[i][1]))] }, g); },
    zweiLinien('E', wahl(['nurA', 'nurB'])),
    // Quadrat und Würfel: Umfang ist proportional zur Seitenlänge, der Flächeninhalt nicht.
    () => { const xs = [1, 2, 3, 5], [na, nb] = mische(['A', 'B']), fak = wahl([[3, 'gleichseitigen Dreiecken', 'Umfang in cm'], [4, 'Quadraten', 'Umfang in cm'], [6, 'regelmäßigen Sechsecken', 'Umfang in cm']]);
      const tabs = [{ n: na, namen: ['Seitenlänge in cm', fak[2]], paare: xs.map((x) => [x, fak[0] * x]), r: true }, { n: nb, namen: ['Seitenlänge in cm', 'Umfang plus 2 cm'], paare: xs.map((x) => [x, fak[0] * x + 2]), r: false }].sort((p, q) => p.n.localeCompare(q.n)), rA = tabs.find((x) => x.r).n;
      return auswahl(Z(`Die Tabellen gehören zu ${fak[1]}.`, 'Entscheide, welche Zuordnung proportional ist, und begründe.'), [opt(`Nur Tabelle ${rA}. Der Quotient ist immer ${fak[0]}.`, true), opt(`Nur Tabelle ${rA === 'A' ? 'B' : 'A'}. Der zweite Wert wächst immer um ${fak[0]}.`, false, 'prop-addiert'), opt('Beide. In beiden Tabellen werden die Werte größer.', false, 'je-mehr-proportional'), opt('Keine. Bei Figuren gibt es keine proportionale Zuordnung.', false)],
        H('E', 'Berechne in beiden Tabellen die Quotienten der Wertepaare.'), { bild: wbild(...tabs.map((x) => ({ n: `Tabelle ${x.n}`, namen: x.namen, paare: x.paare }))), nachweis: [`${fak[0] * 2} : 2 = ${fak[0]}`, `${fak[0] * 3} : 3 = ${fak[0]}`, EIN(xs.map((x) => [String(x), String(fak[0] * x)]), null, { ist: 'prop' }), EIN(xs.map((x) => [String(x), String(fak[0] * x + 2)]), null, { ist: 'keines' }), FREI('Umfang ist ein Vielfaches der Seitenlänge, mit festem Zuschlag nicht mehr')] }); },
  ]);

  // ================= P2: Wertetabellen ergänzen und im Schaubild darstellen =================
  const ergaenze = (n, namen, xsWahl, offenY, offenX = [], preise = null) => () => { const k = kp(namen), j = preise ? wahl(preise) : je7(k, n), xs = wahl(xsWahl), paare = paareVon(j, xs), f1 = f7(k), geg = xs.findIndex((_, i) => !offenY.includes(i) && !offenX.includes(i));
    if (paare.some(([x, y]) => !Number.isInteger(y) || (k.geld && y % 10 !== 0) || (k.yGanz && y % 1000) || (k.stueck && x % 1000)) || (n === 'F' && paare.some(([, y]) => y % 500 !== 0))) return null;
    const [xg, yg] = paare[geg];
    const spalten = paare.map(([x, y], i) => [offenX.includes(i) ? LK(`x${i}`, x, [[y, 'schaubild-achsen-vertauscht']]) : t(x), offenY.includes(i) ? LK(`y${i}`, y, [[yg + (x - xg), 'prop-addiert'], [Math.round((yg * xg) / x), 'prop-antiproportional-gerechnet'], ...(x !== 1000 ? [[j, 'dreisatz-zwischenwert']] : [])], f1) : f1(y)]);
    const erste = offenY[0] ?? offenX[0], fak = paare[erste][0] / xg;
    const schritt = Number.isInteger(fak) ? `${t(paare[erste][0])} ist das ${fak === 2 ? 'Doppelte' : fak === 3 ? 'Dreifache' : `${fak}-Fache`} von ${t(xg)}. Rechne ${f1(yg)} ${k.ye} · ${fak}.` : Number.isInteger(1 / fak) ? `${t(paare[erste][0])} ist ${1 / fak === 2 ? 'die Hälfte' : `der ${1 / fak}. Teil`} von ${t(xg)}. Rechne ${f1(yg)} ${k.ye} : ${1 / fak}.` : `Berechne zuerst den Wert für 1: ${f1(yg)} ${k.ye} : ${t(xg)}.`;
    return wertetabelle(Z(k.bed, 'Ergänze die Tabelle.'), [k.xn, k.yn], spalten,
      H(n, n === 'F' ? 'Zum Doppelten gehört das Doppelte. Zur Hälfte gehört die Hälfte.' : 'Rechne in beiden Zeilen mit derselben Zahl mal oder geteilt.', 'Aus „3 → 12“ wird „6 → 24“ und „1 → 4“.', schritt), { nachweis: [TAB('prop')] }); };
  // Punkte aus einer Tabelle ins Schaubild eintragen.
  const eintragen = (n, namen, xmax, xsWahl, ausText = false, opts = {}) => () => { const k = kp(namen), j = opts.preise ? wahl(Array.isArray(opts.preise) ? opts.preise : opts.preise[k.name]) : je7(k, n), a = achsenFuer(k, j, xmax, opts);
    if (!a || (n === 'F' && a.y[1] % 1000 !== 0)) return null;
    const xs = wahl(xsWahl), paare = xs.map((x) => [E(x), Math.round(x * j)]), f1 = f7(k), nf = n === 'F' ? null : { text: 'Liegen die Punkte auf einer Geraden durch den Nullpunkt?', optionen: [opt('Ja', true), opt('Nein', false)] };
    const fehler = [[paare.map(([x, y]) => [y, x]), 'schaubild-achsen-vertauscht'], [paare.map(([x, y]) => [x, (y / a.y[1]) * 1000 === y ? y : (y * a.y[1]) / 1000]), 'einteilung-uebersehen']];
    const text = ausText ? Z(k.bed, k.geg(1000, j), `Trage die Punkte für ${xs.slice(0, -1).map((x) => t(E(x))).join(', ')} und ${k.kurz(E(xs.at(-1)))} ein.`) : Z('Die Tabelle zeigt eine proportionale Zuordnung.', n === 'F' ? 'Trage zu jeder Spalte einen Punkt ein.' : `Trage die ${xs.length === 3 ? 'drei' : 'vier'} Wertepaare als Punkte ein.`);
    return punkteEintragen(text, a, paare, fehler, H(n, 'Gehe zuerst nach rechts bis zum ersten Wert. Gehe dann nach oben bis zum zweiten Wert.', 'Für „3 → 12“ gehst du bis zur 3 nach rechts und bis zur 12 nach oben.', ausText ? `Berechne zuerst die Werte. Beginne mit ${k.kurz(E(xs[0]))}.` : `Beginne mit ${t(paare[0][0])} nach rechts und ${f1(paare[0][1])} nach oben.`),
      { bild: ausText ? null : wbild({ namen: [k.xn, k.yn], paare: paarText(paare, f1) }), nachfrage: nf, nachweis: [...(ausText ? paare.map(([x, y]) => `${t(x)} · ${f1(j)} = ${f1(y)}`) : []), PKT(paarText(paare, f1), { frei: ausText })] }); };
  // Tabelle aus dem Schaubild ergänzen.
  const tabelleAusBild = (n, namen, xmax, xs, opts = {}) => () => { const k = kp(namen), j = je7(k, n), a = achsenFuer(k, j, xmax, opts);
    if (!a || (n === 'F' && a.y[1] % 1000 !== 0)) return null;
    return wertetabelle(Z(k.bed, 'Lies die Werte am Schaubild ab und ergänze die Tabelle.'), [k.xn, k.yn], xs.map((x) => [t(E(x)), LK(`y${x}`.replace('.', '_'), Math.round(x * j), [[E(x), 'schaubild-achsen-vertauscht'], [(Math.round(x * j) / a.y[1]) * 1000, 'einteilung-uebersehen']], f7(k))]),
      H(n, `Gehe für jeden Wert nach rechts und dann hoch ${k.stueck ? 'zum Punkt' : 'zur Geraden'}.`, 'Links an der Achse liest du den zweiten Wert ab.', `Beginne mit ${k.kurz(E(xs[0]))}.`), { bild: propBild(k, a, j, xmax), nachweis: [TAB('bild')] }); };
  sechs(P2, 'F', [
    ergaenze('F', P_GELD, [[1, 2, 4]], [1, 2]),
    ergaenze('F', ['zug', 'tonne', 'karren'], [[2, 4, 8]], [1, 2]),
    eintragen('F', ['saft', 'karren', 'kino'], 5, [[1, 3], [2, 4], [2, 5], [3, 4]]),
    ergaenze('F', ['saft', 'kino', 'drucker'], [[1, 2, 3, 5], [1, 2, 4, 5]], [1, 2, 3]),
    ergaenze('F', ['tomaten', 'trauben', 'fackeln'], [[1, 2, 4]], [0, 2]),
    tabelleAusBild('F', ['zug', 'tonne', 'tomaten'], 5, [1, 2, 4]),
  ]);
  sechs(P2, 'G', [
    ergaenze('G', P_GELD, [[1, 2, 5, 10]], [1, 2, 3]),
    ergaenze('G', ['zug', 'tonne', 'drucker'], [[2, 4, 6, 10]], [1, 2, 3]),
    eintragen('G', ['saft', 'karren', 'reis', 'kino'], 6, [[1, 3, 5], [2, 4, 6], [2, 3, 5]], false, { preise: { saft: [1000, 2000], kino: [5000, 10000], karren: [20000, 40000], reis: [50000, 100000] } }),
    ergaenze('G', ['tomaten', 'trauben', 'stoff'], [[5, 1, 10, 3]], [1, 2, 3]),
    ergaenze('G', ['saft', 'kino'], [[1, 3, 6, 9]], [1, 2], [3]),
    eintragen('G', ['saft', 'karren', 'kino'], 6, [[2, 4, 5], [1, 3, 6]], true, { preise: { saft: [1000, 2000], kino: [5000, 10000], karren: [20000, 40000], reis: [50000, 100000] } }),
  ]);
  sechs(P2, 'M', [
    ergaenze('M', P_GELD, [[4, 1, 3, 10]], [1, 2, 3]),
    ergaenze('M', ['tomaten', 'trauben', 'diesel', 'stoff'], [[4, 2, 6, 10]], [1, 2, 3]),
    eintragen('M', ['tomaten', 'trauben'], 4, [[0.5, 2, 3.5], [1, 1.5, 3, 4], [0.5, 1.5, 2.5]], false, { sx: 500, preise: [2000, 4000] }),
    ergaenze('M', ['zug', 'tonne', 'lohn'], [[2, 1, 3, 5]], [1, 2], [3]),
    // Einheiten angleichen: Die Tabelle rechnet in Gramm, der Preis gilt für 1 kg.
    () => { const j = wahl([2800, 3600, 5200, 6800]), xs = [1000, 500, 250, 1500], sorte = wahl(['Bergkäse', 'Walnüsse', 'Heidelbeeren']);
      return wertetabelle(Z(`1 kg ${sorte} kostet ${g(j)} €. Jedes Gramm kostet gleich viel.`, 'Ergänze die Tabelle. Achte auf die Einheit.'), ['Gewicht in g', 'Preis in €'], xs.map((x, i) => [String(x), i === 0 ? g(j) : LK(`y${i}`, (x * j) / 1000, [[x * j, 'einheiten-nicht-angeglichen'], [j + (x - 1000), 'prop-addiert']], g)]),
        H('M', '1 kg sind 1000 g.', `500 g sind die Hälfte von 1000 g. Rechne ${g(j)} € : 2.`), { nachweis: [TAB('prop')] }); },
    ergaenze('M', ['tomaten', 'trauben', 'zug'], [[4, 6, 10, 1.5]], [1, 2], [3], [2400, 2800, 3200]),
  ]);
  sechs(P2, 'E', [
    ergaenze('E', ['tomaten', 'trauben', 'diesel'], [[2.5, 1, 4, 7.5]], [1, 2, 3], [], [1200, 1600, 2400, 2800]),
    ergaenze('E', ['zug', 'tonne'], [[1.5, 0.5, 2.5, 4]], [1, 2], [3], [8000, 12000, 60000, 80000]),
    eintragen('E', ['tomaten', 'trauben'], 4, [[0.5, 1.5, 2.5, 4], [1, 2.5, 3, 3.5]], true, { sx: 500, preise: [2000, 4000] }),
    // Nur ein Wertepaar ist sicher: über einen gemeinsamen Teiler ergänzen.
    () => { const k = kp(P_GELD), j = je7(k, 'M'), xs = [6, 9, 15, 21], paare = paareVon(j, xs), kn = kind();
      if (paare.some(([, y]) => y % 10) || k.stueck === undefined && false) return null;
      return wertetabelle(Z(`${k.bed} ${kn} hat nur das erste Wertepaar sicher: ${k.geg(...paare[0])}`, 'Ergänze die Tabelle über einen gemeinsamen Teiler.'), [k.xn, k.yn], [[t(paare[0][0]), g(paare[0][1])], ['3', LK('y1', 3 * j, [[j, 'dreisatz-zwischenwert']], g)], ...paare.slice(1).map(([x, y], i) => [t(x), LK(`y${i + 2}`, y, [[paare[0][1] + (x - 6000), 'prop-addiert']], g)])],
        H('E', 'Alle Werte der ersten Zeile lassen sich durch dieselbe Zahl teilen. Rechne zuerst auf diesen gemeinsamen Teiler zurück.'), { nachweis: [TAB('prop')] }); },
    ergaenze('E', ['tonne', 'zug', 'stoff'], [[2.5, 5, 7.5, 12.5]], [1, 3], [2], [2400, 3200, 8000, 12000]),
    // Zwei Einheiten: Minuten und Stunden.
    () => { const j = wahl([90, 120, 150, 180]), xs = [60, 20, 40, 100], paare = xs.map((x) => [E(x), (E(j) * x) / 60]);
      if (paare.some(([, y]) => !Number.isInteger(y))) return null;
      return wertetabelle(Z(`Ein Zug fährt gleichmäßig ${j} km in einer Stunde.`, 'Ergänze die Tabelle.'), ['Zeit in min', 'Strecke in km'], [[String(xs[0]), LK('y0', paare[0][1], [[E(j) * 60, 'einheiten-nicht-angeglichen']])], [String(xs[1]), LK('y1', paare[1][1], [])], [String(xs[2]), LK('y2', paare[2][1], [])], [LK('x3', paare[3][0], [[E(j), 'schaubild-achsen-vertauscht']]), t(paare[3][1])]],
        H('E', 'Eine Stunde hat 60 Minuten. Rechne von dort auf einen gemeinsamen Teiler der Zeiten zurück.'), { nachweis: [TAB('prop')] }); },
  ]);
}
