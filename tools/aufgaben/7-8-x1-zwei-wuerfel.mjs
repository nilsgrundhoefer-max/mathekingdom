// Aufgaben zum Purpur-Abstecher 7.8.X1 „Zwei Würfel“ (Lernziel K1, nur E, 24 Aufgaben) nach ADR 0037 und ADR 0066.
// Zwei Zufallsgeräte nacheinander: alle Ergebnisse als Zahlenpaare zählen (6 · 6 = 36), Ereignisse als Menge schreiben.
// Gezählt wird in der Tabelle oder durch Auflisten. Kein Baumdiagramm, keine Pfadregeln.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs, H, FREI, URTEIL, MAX, rund1, tabelle, LU, Zl, Br, kurzBruch, menge, paare, passt2, paar, ZWEI } from './7-8-zufall.mjs';

const K1 = '7.8.X1-K1', RF = 'reihenfolge-ein-ergebnis';
const W = ['1', '2', '3', '4', '5', '6'], ALLE = paare(W, W);
const treffer = (r, a = W, b = W) => paare(a, b).filter((p) => passt2(r, p));
const QUOT = (z, n) => ({ art: 'quotient', z: String(z), n: String(n) });
const START = 'Zwei Würfel werden geworfen, ein roter und ein blauer.';
const hTab = () => H('E', 'Lege eine Tabelle mit 6 Zeilen und 6 Spalten an. Jedes Feld ist eines der 36 Ergebnisse.');

export function zweiWuerfel7() {
  const anzahl36 = () => { const [text, a, b] = wahl([[START, 6, 6], ['Ein Würfel wird zweimal geworfen. Die Reihenfolge der Würfe zählt.', 6, 6]]);
    return Zl(Z(text, 'Bestimme die Anzahl der möglichen Ergebnisse.'), a * b, null, [[12, 'sach-falsche-rechnung'], [21, RF], [11, 'sach-frage-verfehlt']], H('E', 'Zu jeder Augenzahl des ersten Würfels passt jede Augenzahl des zweiten Würfels.'), { nachweis: ['6 · 6 = 36'] }); };
  // Anzahl oder Wahrscheinlichkeit zu einer Regel. ohne: Zahl der Ergebnisse, wenn die Reihenfolge nicht beachtet wird.
  const ohneReihenfolge = (r) => new Set(treffer(r).map(([x, y]) => [x, y].sort().join())).size;
  const zaehle = (satz, r, { heft = false, extra = [] } = {}) => () => { const g = treffer(r).length;
    return Zl(Z(START, heft ? 'Im Heft: Lege die Tabelle mit allen 36 Ergebnissen an und markiere die günstigen Ergebnisse.' : null, `Bestimme die Anzahl der Ergebnisse ${satz}.`), g, null, [[ohneReihenfolge(r), RF], [36 - g, 'sach-frage-verfehlt'], [g + 1, 'liste-verzaehlt'], [g - 1, 'liste-verzaehlt'], ...extra], hTab(), { nachweis: [ZWEI(W, W, r, 'guenstig')] }); };
  const pBruch = (name, r, extra = []) => () => { const g = treffer(r).length;
    return Br(Z(START, `Bestimme P(${name}) als Bruch.`, 'Kürze vollständig.'), g, 36, [[ohneReihenfolge(r), 36, RF], [ohneReihenfolge(r), 21, RF], [36 - g, 36, 'sach-frage-verfehlt'], ...(g < 12 ? [[g, 12, 'sach-falsche-rechnung']] : []), ...extra], hTab(), { nachweis: [ZWEI(W, W, r, 'bruch')] }); };
  const summeAnzahl = () => { const s = wahl([4, 5, 6, 8, 9, 10]); return zaehle(`mit der Augensumme ${s}`, { summe: s })(); };
  const summeP = () => { const s = wahl([3, 4, 5, 6, 7, 8, 9, 10, 11]); return pBruch(`Augensumme ${s}`, { summe: s })(); };
  const produktAnzahl = () => { const p = wahl([4, 6, 12]); return zaehle(`mit dem Produkt ${p} der Augenzahlen`, { produkt: p })(); };
  const differenzP = () => { const d = wahl([1, 2, 3, 4]); return pBruch(`Unterschied der Augenzahlen ist ${d}`, { differenz: d })(); };
  const mindestensEine = () => { const x = wahl(W); return zaehle(`mit mindestens einer ${x}`, { mindestensEine: x }, { extra: [[12, 'sach-falsche-rechnung']] })(); };
  const keineP = () => { const x = wahl(W); return pBruch(`keine ${x}`, { keine: x }, [[5, 6, 'sach-schritt-vergessen'], [24, 36, 'sach-falsche-rechnung']])(); };
  const summeMenge = () => { const s = wahl([3, 4, 5, 10, 11]), r = { summe: s }, richtig = treffer(r), halb = richtig.filter(([x, y]) => Number(x) <= Number(y)), daneben = treffer({ summe: s + (s < 7 ? 1 : -1) }).slice(0, richtig.length), ohnePasch = richtig.filter(([x, y]) => x !== y);
    const falsch = [[halb, RF], [daneben, 'liste-verzaehlt'], [ohnePasch.length !== richtig.length ? ohnePasch : richtig.slice(1), 'liste-verzaehlt']].filter(([l], i, alle) => l.length && menge(l.map(paar)) !== menge(richtig.map(paar)) && alle.findIndex(([q]) => menge(q.map(paar)) === menge(l.map(paar))) === i);
    return auswahl(Z(START, 'Im Zahlenpaar steht zuerst der rote Würfel.', `Kreuze die Menge für das Ereignis „Augensumme ${s}“ an.`), [opt(menge(richtig.map(paar)), true), ...falsch.map(([l, f]) => opt(menge(l.map(paar)), false, f))], hTab(), { nachweis: [ZWEI(W, W, r, 'menge')] }); };
  // Tabelle mit Lücken: Augensumme oder Produkt.
  const tab = (art) => () => { const felder = suche(() => mische(ALLE).slice(0, 5), (l) => new Set(l.map(([x]) => x)).size >= 4 && new Set(l.map(([, y]) => y)).size >= 3), namen = 'abcde', wert = (x, y) => (art === 'summe' ? Number(x) + Number(y) : Number(x) * Number(y)), zeichen = art === 'summe' ? '+' : '·';
    const zeilen = W.map((x) => [x, ...W.map((y) => { const i = felder.findIndex(([p, q]) => p === x && q === y); return i >= 0 ? LU(namen[i]) : String(wert(x, y)); })]);
    const werte = Object.fromEntries(felder.map(([x, y], i) => [namen[i], [wert(x, y), [[art === 'summe' ? Number(x) * Number(y) : Number(x) + Number(y), 'sach-falsche-rechnung']], 0]]));
    return tabelle(Z(START, `Die Tabelle zeigt für jedes Ergebnis ${art === 'summe' ? 'die Augensumme' : 'das Produkt der Augenzahlen'}. Links steht der rote Würfel, oben der blaue.`, 'Ergänze die Tabelle.'), [zeichen, ...W], zeilen, werte, H('E', art === 'summe' ? 'Addiere die Augenzahl links und die Augenzahl oben.' : 'Nimm die Augenzahl links mal die Augenzahl oben.'), { nachweis: felder.map(([x, y]) => `${x} ${zeichen} ${y} = ${wert(x, y)}`) }); };
  const haeufigste = () => { const summen = suche(() => mische([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4), (l) => new Set(l.map((s) => treffer({ summe: s }).length)).size === 4), beste = [...summen].sort((x, y) => treffer({ summe: y }).length - treffer({ summe: x }).length)[0];
    return auswahl(Z(START, 'Kreuze die wahrscheinlichste dieser Augensummen an.'), summen.sort((x, y) => x - y).map((s) => opt(String(s), s === beste, s === Math.max(...summen) && s !== beste ? 'sach-frage-verfehlt' : undefined)), hTab(), { nachweis: [...summen.map((s) => ZWEI(W, W, { summe: s }, 'guenstig', { hilf: true })), MAX(Object.fromEntries(summen.map((s) => [String(s), String(treffer({ summe: s }).length)])))] }); };
  const verschieden = () => { const [x, y] = suche(() => [zz(1, 6), zz(1, 6)], ([p, q]) => p !== q), kn = kind();
    return auswahl(Z(START, `Im Zahlenpaar steht zuerst der rote Würfel. ${kn} sagt: „(${x}|${y}) und (${y}|${x}) sind dasselbe Ergebnis.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Bei (${x}|${y}) zeigt der rote Würfel die ${x}, bei (${y}|${x}) die ${y}.`, true), opt('Stimmt. Es sind beide Male dieselben zwei Augenzahlen.', false, RF), opt(`Stimmt. Die Augensumme ist beide Male ${x + y}.`, false, RF), opt('Falsch. Zwei Würfel zeigen nie verschiedene Augenzahlen.', false)],
      H('E', 'Die beiden Würfel sind verschieden. Achte darauf, welcher Würfel welche Augenzahl zeigt.'), { nachweis: [URTEIL(false), FREI('Die Würfel sind unterscheidbar: Die Reihenfolge im Zahlenpaar zählt.')] }); };
  const elftel = () => { const s = wahl([6, 7, 8]), g = treffer({ summe: s }).length, kn = kind();
    return auswahl(Z(START, `${kn} sagt: „Es gibt die 11 Augensummen von 2 bis 12. Also hat die Augensumme ${s} die Wahrscheinlichkeit 1⁄11.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Die Augensumme ${s} hat die Wahrscheinlichkeit ${kurzBruch(g, 36)}.`, true), opt('Stimmt. Bei 11 Augensummen hat jede die Wahrscheinlichkeit 1⁄11.', false, 'farben-statt-kugeln'), opt(`Falsch. Die Augensumme ${s} hat die Wahrscheinlichkeit 1⁄12.`, false, 'sach-falsche-rechnung'), opt('Stimmt. Jede Augensumme kommt in der Tabelle gleich oft vor.', false, 'farben-statt-kugeln')],
      H('E', 'Die Augensummen sind nicht gleich wahrscheinlich. Zähle in der Tabelle mit allen 36 Ergebnissen.'), { nachweis: [ZWEI(W, W, { summe: s }, 'bruch'), URTEIL(false)] }); };
  const prozent = () => { const [name, r] = wahl([['Augensumme mindestens 10', { summeMin: 10 }], ['Augensumme mindestens 9', { summeMin: 9 }], ['Augensumme höchstens 4', { summeMax: 4 }], ['Augensumme höchstens 5', { summeMax: 5 }], ['Augensumme 7', { summe: 7 }], ['Pasch', { pasch: true }]]), g = treffer(r).length, p = (g * 100) / 36, rund = Math.round(p + 1e-9);
    return Zl(Z(START, `Bestimme P(${name}) in Prozent.`, 'Runde auf ganze Prozent.'), rund, '%', [[g, 'relativ-absolut-verwechselt'], [100 - rund, 'sach-frage-verfehlt'], [Math.round((g * 100) / 12), 'sach-falsche-rechnung']], hTab(), { auch: [rund1(p)], nachweis: [ZWEI(W, W, r, 'prozent', { rund: 0 })] }); };
  // Andere Paare von Zufallsgeräten.
  const MW = ['Kopf', 'Zahl'];
  const muenzeWuerfel = () => { const seite = wahl(MW), [name, r2] = wahl([['eine 6', { gleich: '6' }], ['eine gerade Zahl', { gerade: true }], ['eine Zahl größer als 4', { groesser: 4 }], ['eine Primzahl', { prim: true }], ['eine 1', { gleich: '1' }]]), r = { und: [{ gleich: seite }, r2] }, g = treffer(r, MW, W).length;
    return Br(Z('Eine Münze und ein Würfel werden zusammen geworfen.', `Bestimme die Wahrscheinlichkeit für ${seite} und ${name} als Bruch.`, 'Kürze vollständig.'), g, 12, [[g, 6, 'sach-schritt-vergessen'], [1, 2, 'sach-schritt-vergessen'], [g, 8, 'sach-falsche-rechnung']], H('E', 'Schreibe alle Ergebnisse als Paare auf: (Kopf|1), (Kopf|2) und so weiter. Es sind 2 · 6 = 12.'), { nachweis: [ZWEI(MW, W, r, 'bruch')] }); };
  const zweiRaeder = () => { const k = wahl([3, 4, 5]), feld = Array.from({ length: k }, (_, i) => String(i + 1)), s = zz(3, 2 * k - 1), [name, r] = wahl([[`Summe ${s}`, { summe: s }], ['zwei gleiche Zahlen', { pasch: true }], ['beide Zahlen ungerade', { beide: { ungerade: true } }]]), g = treffer(r, feld, feld).length;
    return Br(Z(`Zwei Glücksräder werden gedreht. Jedes hat ${k} gleich große Felder mit den Zahlen von 1 bis ${k}.`, `Bestimme P(${name}) als Bruch.`, 'Kürze vollständig.'), g, k * k, [[g, 2 * k, 'sach-falsche-rechnung'], [k * k - g, k * k, 'sach-frage-verfehlt'], [1, k, 'sach-schritt-vergessen']], H('E', `Lege eine Tabelle mit ${k} Zeilen und ${k} Spalten an. Jedes Feld ist ein Ergebnis.`), { nachweis: [ZWEI(feld, feld, r, 'bruch')] }); };
  const dreiMuenzen = () => { const [name, g] = wahl([['dreimal Kopf', 1], ['dreimal Zahl', 1], ['dreimal dieselbe Seite', 2]]);
    return Br(Z('Eine Münze wird dreimal geworfen. Die Reihenfolge der Würfe zählt.', `Bestimme die Wahrscheinlichkeit für ${name} als Bruch.`, 'Kürze vollständig.'), g, 8, [[g, 6, 'sach-falsche-rechnung'], [g, 3, 'sach-falsche-rechnung'], [1, 2, 'sach-schritt-vergessen'], [g, 4, RF]], H('E', 'Zu jedem Wurf gibt es 2 Möglichkeiten. Schreibe alle Ergebnisse geordnet auf.'), { nachweis: ['2 · 2 · 2 = 8', ...(g === 2 ? ['1 + 1 = 2'] : []), QUOT(g, 8)] }); };

  sechs(K1, 'E', [
    anzahl36, summeAnzahl, tab('summe'), verschieden, summeP, mindestensEine,
    pBruch('Pasch', { pasch: true }), summeMenge, haeufigste, zaehle('mit einer Augensumme von höchstens 5', { summeMax: 5 }, { heft: true }), muenzeWuerfel, elftel,
    produktAnzahl, pBruch('beide Augenzahlen gerade', { beide: { gerade: true } }), tab('produkt'), zaehle('mit einer größeren Augenzahl auf dem roten Würfel', { ersterGroesser: true }, { heft: true }), zweiRaeder, prozent,
    dreiMuenzen, differenzP, pBruch('kein Pasch', { nicht: { pasch: true } }), zaehle('mit genau einer 6', { genauEine: '6' }, { heft: true }), summeMenge, keineP,
  ], 24);
}
