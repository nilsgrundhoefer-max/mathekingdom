// Aufgaben zu 8.1.4 „Faktorisieren mit binomischen Formeln“ (Lernziele P1, P2) und zum Abstecher „Rechentricks“ (T1) nach ADR 0068.
// P1: eine Summe mit einer binomischen Formel als Produkt schreiben. P2: erst ausklammern, dann faktorisieren; fehlende Glieder ergänzen.
// T1: mit den binomischen Formeln geschickt im Kopf rechnen. F schreibt „als Produkt“; das Wort faktorisieren gibt es ab G.
// Typische Fehler: Das letzte Glied wird nicht als Quadrat gelesen (x² + 6x + 9 = (x + 9)²); die falsche Formel wird gewählt;
// nach dem Ausklammern wird nicht weiter faktorisiert.

import { zahl as zahlRoh } from '../werkzeug.mjs';
import { D } from './7-1-rational.mjs';
import { S, H, Z, zz, kind, opt, auswahl, luecken, term, zuordnen, lk, lkd, gw, fehlersuche, FREI, LUECKEN, TF, AUS, X, XY, AB, rechnung, p2, t } from './8-1-terme.mjs';

const P1 = '8.1.4-P1', P2 = '8.1.4-P2', T1 = '8.1.X2-T1';
const MG = 'binom-mittelglied', MH = 'binom-mittelglied-halb', BV = 'binom-vorzeichen', VQ = 'binom-vorzahl-quadrat', FV = 'binom-formel-verwechselt', NF = 'term-nicht-faktorisiert';
// Zahl als Lösung: typische Fehler, die der Lösung gleichen oder doppelt sind, entfallen.
const zahl = (text, loesung, fehler, hilfen, extra) => zahlRoh(text, loesung, fehler.filter((f, i, l) => f.wert !== loesung && f.wert >= 0 && l.findIndex((x) => x.wert === f.wert) === i), hilfen, extra);
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const k2 = (n) => String(n).replace('.', ',');
// Quadrat mit gesuchter Seite: Die Flächen stehen in den Feldern.
const QS = (a, p = 1) => TF(['?', '?'], ['?', '?'], [[p === 1 ? 'x²' : `${p * p}x²`, `${p * a}x`], [`${p * a}x`, `${a * a}`]]);
// Tabelle zur dritten Formel: x² − a² und die beiden Faktoren.
const D3F = (a) => { const xs = [a + 1, a + 2, 10].filter((x, i, l) => l.indexOf(x) === i); return { kopf: ['x', ...xs.map(String)], zeilen: [[`x² − ${a * a}`, ...xs.map((x) => String(x * x - a * a))], [`x + ${a}`, ...xs.map((x) => String(x + a))], [`x − ${a}`, ...xs.map((x) => String(x - a))]] }; };
const DREI = (c, a) => TF(['?', '?', '?'], [c], [[`${c}x²`, `${2 * c * a}x`, `${c * a * a}`]]);

const teilerfremd = (a, b) => { while (b) [a, b] = [b, a % b]; return a === 1; };

export function faktorisieren8() {
  // ================= P1: mit einer binomischen Formel als Produkt schreiben =================
  const hF = H('F', 'Du schreibst die Summe als Produkt. Das Quadrat im Bild zeigt dir die Seitenlänge.', ['x² + 2x + 1 = (x + 1)². Die Seite des Quadrats ist x + 1.', 'x² + 20x + 100 = (x + 10)². Die Seite des Quadrats ist x + 10.'], 'Schau ins Bild: Das Feld unten rechts ist Zahl mal Zahl. Welche Zahl mal sich selbst passt?');
  S(P1, 'F', [
    () => { const a = zz(2, 9);
      return luecken(Z('Schreibe als Produkt.', `${p2(1, 2 * a, a * a)} = (x + {{a}})²`), { a: lk(a, [[a * a, MG], [2 * a, MH]]) }, hF, { bild: QS(a), nachweis: LUECKEN }); },
    () => { const a = zz(3, 9), zu = p2(1, 2 * a, a * a);
      return gw(Z('Schreibe als Produkt.', zu), zu, `(x + ${a})²`, [[`(x + ${a * a})²`, MG], [`(x + ${2 * a})²`, MH]], hF, { bild: QS(a) }, { produkt: true }); },
    () => { const a = zz(2, 9);
      return luecken(Z('Schreibe als Produkt.', `x² − ${a * a} = (x + {{a}}) · (x − {{b}})`), { a: lk(a, [[a * a, MG]]), b: lk(a, [[a * a, MG]]) }, H('F', 'Dritte binomische Formel rückwärts: x² minus Zahl mal Zahl wird zu zwei Klammern, eine mit Plus und eine mit Minus.', ['x² − 4 = (x + 2) · (x − 2).', 'x² − 100 = (x + 10) · (x − 10).'], 'Schau in die Tabelle: Die zweite Zeile mal die dritte Zeile ergibt die erste Zeile. Welche Zahl mal sich selbst ergibt die Zahl hinter dem Minus?'), { daten: D3F(a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), zu = `x² − ${a * a}`;
      return gw(Z('Schreibe als Produkt.', zu), zu, `(x + ${a}) · (x − ${a})`, [[`(x − ${a})²`, FV], [`(x + ${a})²`, FV]], H('F', 'Dritte binomische Formel rückwärts: x² minus Zahl mal Zahl wird zu zwei Klammern, eine mit Plus und eine mit Minus.', ['x² − 4 = (x + 2) · (x − 2).', 'x² − 100 = (x + 10) · (x − 10).'], 'Schau in die Tabelle: Die zweite Zeile mal die dritte Zeile ergibt die erste Zeile.'), { daten: D3F(a) }, { produkt: true }); },
    () => { const a = zz(1, 5);
      return luecken(Z('Schreibe als Produkt.', `${p2(4, 4 * a, a * a)} = ({{a}}x + {{b}})²`), { a: lk(2, [[4, VQ]]), b: lk(a, [[a * a, MG]].filter(([w]) => w !== a)) }, H('F', 'Auch 4x² ist ein Quadrat: 2x mal 2x. Das Quadrat im Bild zeigt dir die Seitenlänge.', ['4x² + 8x + 4 = (2x + 2)².', '9x² + 6x + 1 = (3x + 1)².'], 'Schau ins Bild: Das Feld oben links ist 4x². Welcher Term mal sich selbst ergibt 4x²?'), { bild: QS(a, 2), nachweis: LUECKEN }); },
    () => { const a = zz(3, 9), k = kind(), von = p2(1, 2 * a, a * a), falsch = `(x + ${a * a})²`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `(x + ${a})²`, MG, [[`(x + ${2 * a})²`, MH]], hF, { bild: QS(a) }); },
  ]);
  const hG = H('G', 'Faktorisieren: Prüfe das erste und das letzte Glied. Sind beide Quadrate, kann eine binomische Formel passen.', ['x² + 10x + 25 = (x + 5)² und x² − 25 = (x + 5) · (x − 5).', 'x² − 20x + 100 = (x − 10)² und x² − 100 = (x + 10) · (x − 10).'], 'Schreibe auf, was a und was b ist. Prüfe dann, ob das mittlere Glied 2ab ist oder ganz fehlt.');
  S(P1, 'G', [
    () => { const a = zz(2, 12), aus = p2(1, 2 * a, a * a);
      return term(Z('Faktorisiere mit einer binomischen Formel.', aus), `(x + ${a})²`, X, [[`(x + ${a * a})²`, MG], [`(x + ${2 * a})²`, MH], [`(x − ${a})²`, 'vorzeichen-vergessen'], [`(x + ${a}) · (x − ${a})`, FV]], hG, { form: 'faktorisiert', hoch: 2, bild: QS(a), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12), aus = p2(1, -2 * a, a * a);
      return term(Z('Faktorisiere mit einer binomischen Formel.', aus), `(x − ${a})²`, X, [[`(x + ${a})²`, 'vorzeichen-vergessen'], [`(x + ${a}) · (x − ${a})`, FV], [`(x − ${a * a})²`, MG], [`(x − ${2 * a})²`, MH]], hG, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12), aus = `x² − ${a * a}`;
      return term(Z('Faktorisiere mit einer binomischen Formel.', aus), `(x + ${a}) · (x − ${a})`, X, [[`(x − ${a})²`, FV], [`(x + ${a})²`, FV], [`(x + ${a * a}) · (x − ${a * a})`, MG]], hG, { form: 'faktorisiert', hoch: 2, daten: D3F(a), nachweis: AUS(aus) }); },
    () => { const a = zz(3, 12);
      return luecken(Z('Ergänze die fehlenden Zahlen.', `x² + {{a}}x + ${a * a} = (x + {{b}})²`), { a: lk(2 * a, [[a, MH], [a * a, MG]]), b: lk(a, [[a * a, MG]]) }, hG, { bild: TF(['x', '?'], ['x', '?'], [['x²', '?'], ['?', `${a * a}`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return zuordnen(Z('Ordne jeder Summe das passende Produkt zu.'), [[p2(1, 2 * a, a * a), `(x + ${a})²`], [p2(1, -2 * a, a * a), `(x − ${a})²`], [`x² − ${a * a}`, `(x + ${a}) · (x − ${a})`]], hG, { nachweis: [{ art: 'paare' }] }); },
    () => { const a = zz(2, 9);
      return auswahl(Z('Zwei der Terme lassen sich mit einer binomischen Formel faktorisieren.', 'Wähle den Term, bei dem das nicht geht.'), [opt(`x² + ${a * a}`, true), opt(`x² − ${a * a}`, false, FV), opt(p2(1, 2 * a, a * a), false, FV)], H('G', 'Zu einer Summe aus zwei Quadraten gibt es keine binomische Formel. Es fehlt das mittlere Glied.', ['x² − 25 passt zur dritten Formel. x² + 25 passt zu keiner Formel.', 'x² − 100 passt zur dritten Formel. x² + 100 passt zu keiner Formel.'], 'Prüfe jeden Term: Hat er drei Glieder mit dem mittleren Glied 2ab? Oder zwei Quadrate mit Minus dazwischen?'), { nachweis: FREI('Summe zweier Quadrate ohne mittleres Glied') }); },
  ]);
  const hM = H('M', 'Prüfe zuerst das erste und das letzte Glied: Sind beide Quadrate? Das mittlere Glied entscheidet über die Formel.', null, 'Ziehe aus dem ersten und dem letzten Glied die Wurzel im Kopf: Das sind a und b. Vergleiche 2ab mit dem mittleren Glied.');
  S(P1, 'M', [
    () => { const p = zz(2, 5), a = zz(1, 7), aus = p2(p * p, 2 * p * a, a * a);
      if (teilerfremd(p, a) === false) return null; // sonst ließe sich noch eine Zahl ausklammern
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(${p}x + ${a})²`, X, [[`(${p * p}x + ${a})²`, VQ], [`(${p}x + ${a * a})²`, MG], [`(${p}x + ${a}) · (${p}x − ${a})`, FV]], hM, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 6), a = zz(1, 9), aus = `${p * p}x² − ${a * a}`;
      if (teilerfremd(p, a) === false) return null; // sonst ließe sich noch eine Zahl ausklammern
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(${p}x + ${a}) · (${p}x − ${a})`, X, [[`(${p}x − ${a})²`, FV], [`(${p * p}x + ${a}) · (${p * p}x − ${a})`, VQ], [`(${p}x + ${a})²`, FV]], hM, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const q = zz(2, 6), aus = t(1, 'a²', -2 * q, 'ab', q * q, 'b²');
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(a − ${q}b)²`, AB, [[`(a + ${q}b)²`, 'vorzeichen-vergessen'], [`(a + ${q}b) · (a − ${q}b)`, FV], [`(a − ${q * q}b)²`, MG]], hM, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const h = zz(0, 2) + 0.5, aus = `x² − ${k2(h * h)}`;
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(x + ${k2(h)}) · (x − ${k2(h)})`, X, [[`(x − ${k2(h)})²`, FV], [`(x + ${k2(h)})²`, FV]], H('M', 'Auch Dezimalzahlen können Quadrate sein: 0,25 = 0,5 · 0,5 und 2,25 = 1,5 · 1,5.', null, 'Suche die Dezimalzahl, die mit sich selbst multipliziert das letzte Glied ergibt. Wende dann die dritte Formel an.'), { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 5), a = zz(2, 7), aus = p2(p * p, -2 * p * a, a * a);
      return term(`Im Heft: Prüfe erst das erste und das letzte Glied, dann das mittlere Glied. Faktorisiere: ${aus}. Gib das Ergebnis hier als Produkt ein.`, `(${p}x − ${a})²`, X, [[`(${p}x + ${a})²`, 'vorzeichen-vergessen'], [`(${p}x + ${a}) · (${p}x − ${a})`, FV], [`(${p * p}x − ${a})²`, VQ]], hM, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), k = kind();
      return auswahl(`${k} rechnet: x² + ${2 * a + 2}x + ${a * a} = (x + ${a})². Beurteile die Rechnung.`, [opt(`Stimmt nicht. Das mittlere Glied müsste ${2 * a}x sein, also passt keine binomische Formel.`, true), opt(`Stimmt. ${a * a} ist das Quadrat von ${a}.`, false, MG), opt(`Stimmt nicht. Richtig ist (x + ${a + 1})².`, false, MH), opt(`Stimmt nicht. Richtig ist (x + ${a}) · (x − ${a}).`, false, FV)], H('M', 'Eine binomische Formel passt nur, wenn alle drei Glieder stimmen. Multipliziere das Produkt zur Kontrolle wieder aus.', null, 'Berechne 2ab aus den beiden Quadraten und vergleiche mit dem mittleren Glied.'), { nachweis: FREI(`(x + ${a})² = x² + ${2 * a}x + ${a * a}`) }); },
  ]);
  const hE = H('E', 'Lies jedes Glied als Quadrat oder als doppeltes Produkt. Auch Brüche, Produkte von Variablen und ganze Klammern können a oder b sein.');
  S(P1, 'E', [
    () => { const a = zz(2, 8), aus = `1⁄4x² + ${a}x + ${a * a}`;
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(1⁄2x + ${a})²`, X, [[`(1⁄4x + ${a})²`, VQ], [`(1⁄2x + ${a}) · (1⁄2x − ${a})`, FV]], hE, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `x²y² − ${a * a}`;
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(xy + ${a}) · (xy − ${a})`, XY, [[`(xy − ${a})²`, FV], [`(x + ${a}) · (y − ${a})`, 'summen-teilprodukt-vergessen']], hE, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(1, 5), b = a + zz(1, 4), aus = `(x + ${a})² − ${b * b}`;
      return term(`Im Heft: Faktorisiere mit der dritten binomischen Formel und fasse in den Klammern zusammen: ${aus}. Gib das Ergebnis hier als Produkt ein.`, `(x + ${a + b}) · (x − ${b - a})`, X, [[`(x − ${b - a})²`, FV], [`(x + ${a + b}) · (x + ${b - a})`, 'vorzeichen-vergessen']], H('E', 'Hier ist a die ganze Klammer und b eine Zahl. Setze beides in (a + b) · (a − b) ein und fasse dann in jeder Klammer zusammen.'), { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5);
      return auswahl('Kreuze alle Terme an, die sich mit einer binomischen Formel faktorisieren lassen.', [opt(p2(4, -4 * a, a * a), true), opt('x² − 1', true), opt('x² + x + 1⁄4', true), opt(`x² + ${a * a}`, false, FV), opt(p2(1, 2 * a, -a * a), false, BV), opt(p2(1, 2 * a, a * a + 1), false, MG)], hE, { mehrfach: true, nachweis: FREI(`(2x − ${a})², (x + 1) · (x − 1), (x + 1⁄2)²`) }); },
    () => { const p = zz(2, 4), q = zz(2, 5), aus = t(p * p, 'a²', -2 * p * q, 'ab', q * q, 'b²');
      if (ggt(p, q) !== 1) return null;
      return term(`Faktorisiere mit einer binomischen Formel: ${aus}`, `(${p}a − ${q}b)²`, AB, [[`(${p}a + ${q}b)²`, 'vorzeichen-vergessen'], [`(${p}a + ${q}b) · (${p}a − ${q}b)`, FV], [`(${p * p}a − ${q * q}b)²`, VQ]], hE, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), k = kind();
      return auswahl(`${k} rechnet: ${p2(1, -2 * a, -a * a)} = (x − ${a})². Beurteile die Rechnung.`, [opt(`Stimmt nicht. Das letzte Glied müsste +${a * a} sein, also passt keine binomische Formel.`, true), opt(`Stimmt. Das mittlere Glied ist −2 · x · ${a}.`, false, BV), opt(`Stimmt nicht. Richtig ist (x + ${a}) · (x − ${a}).`, false, FV), opt(`Stimmt nicht. Richtig ist (x + ${a})².`, false, 'vorzeichen-vergessen')], hE, { nachweis: FREI(`(x − ${a})² = ${p2(1, -2 * a, a * a)}`) }); },
  ]);

  // ================= P2: ausklammern und faktorisieren, Glieder ergänzen =================
  const h2F = H('F', 'Bei einem Quadrat sind zwei Felder gleich groß. Das Feld unten rechts ist Zahl mal Zahl.', ['x² + 2x + 1 = (x + 1)². Die Felder sind x², x, x und 1.', 'x² + 20x + 100 = (x + 10)². Die Felder sind x², 10x, 10x und 100.'], 'Schau ins Bild: Rechne das Feld mit dem Fragezeichen aus. Es ist Höhe mal Breite.');
  S(P2, 'F', [
    () => { const a = zz(2, 9);
      return luecken(Z('Ergänze das letzte Glied.', `x² + ${2 * a}x + {{a}} = (x + ${a})²`), { a: lk(a * a, [[2 * a, 'quadrat-verdoppelt'], [a, MH]]) }, h2F, { bild: TF(['x', a], ['x', a], [['x²', `${a}x`], [`${a}x`, '?']]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return luecken(Z('Ergänze das mittlere Glied.', `x² + {{a}}x + ${a * a} = (x + ${a})²`), { a: lk(2 * a, [[a, MH], [a * a, MG]]) }, h2F, { bild: TF(['x', a], ['x', a], [['x²', '?'], ['?', `${a * a}`]]), nachweis: LUECKEN }); },
    () => { const c = zz(2, 5), a = zz(1, 4);
      return luecken(Z(`Schreibe ${c} vor die Klammer.`, `${p2(c, 2 * c * a, c * a * a)} = ${c} · (x² + {{a}}x + {{b}})`), { a: lk(2 * a, [[2 * c * a, 'verteilung-halb']]), b: lk(a * a, [[c * a * a, 'verteilung-halb']]) }, H('F', 'Steckt eine Zahl in jedem Glied, kommt sie vor die Klammer. Jedes Glied wird durch sie geteilt.', ['2x² + 4x + 2 = 2 · (x² + 2x + 1).', '5x² + 10x + 5 = 5 · (x² + 2x + 1).'], 'Schau ins Bild: Die Höhe ist die Zahl vor der Klammer. Teile jede Fläche durch die Höhe.'), { bild: DREI(c, a), nachweis: LUECKEN }); },
    () => { const c = zz(2, 5), a = zz(2, 9);
      return luecken(Z('Schreibe die Klammer als Quadrat.', `${c} · (${p2(1, 2 * a, a * a)}) = ${c} · (x + {{a}})²`), { a: lk(a, [[a * a, MG], [2 * a, MH]]) }, h2F, { bild: TF(['?', '?'], ['?', '?'], [['x²', `${a}x`], [`${a}x`, `${a * a}`]]), nachweis: LUECKEN }); },
    () => { const c = zz(2, 4), a = zz(2, 5), zu = p2(c, 2 * c * a, c * a * a);
      return gw(Z('Schreibe als Produkt.', zu), zu, `${c} · (x + ${a})²`, [[`${c} · (x + ${a * a})²`, MG], [`(${c}x + ${a})²`, VQ]], H('F', 'Schreibe erst die gemeinsame Zahl vor die Klammer. Schreibe die Klammer dann als Quadrat.', ['2x² + 4x + 2 = 2 · (x² + 2x + 1) = 2 · (x + 1)².', '5x² + 10x + 5 = 5 · (x² + 2x + 1) = 5 · (x + 1)².'], 'Schau ins Bild: Teile jede Fläche durch die Höhe. Was übrig bleibt, schreibst du als Quadrat.'), { bild: DREI(c, a) }, { produkt: true }); },
    () => { const a = zz(2, 9), xs = [a + 1, a + 2, 10].filter((x, i, l) => l.indexOf(x) === i);
      return luecken(Z('Ergänze die fehlende Zahl.', `x² − {{a}} = (x + ${a}) · (x − ${a})`), { a: lk(a * a, [[2 * a, 'quadrat-verdoppelt'], [a, MH]]) }, H('F', 'Dritte binomische Formel: Es bleibt x² minus Zahl mal Zahl.', ['(x + 2) · (x − 2) = x² − 4.', '(x + 10) · (x − 10) = x² − 100.'], 'Schau in die Tabelle: Das Produkt ist immer um dieselbe Zahl kleiner als x².'), { daten: { kopf: ['x', ...xs.map(String)], zeilen: [[`(x + ${a}) · (x − ${a})`, ...xs.map((x) => String(x * x - a * a))], ['x²', ...xs.map((x) => String(x * x))]] }, nachweis: LUECKEN }); },
  ]);
  const h2G = H('G', 'Klammere zuerst eine gemeinsame Zahl aus. Faktorisiere danach die Klammer mit einer binomischen Formel.', ['2x² + 12x + 18 = 2 · (x² + 6x + 9) = 2 · (x + 3)².', '3x² − 12 = 3 · (x² − 4) = 3 · (x + 2) · (x − 2).'], 'Suche die größte Zahl, die in allen Gliedern steckt. Prüfe dann in der Klammer das erste und das letzte Glied.');
  const hErg = (n) => H(n, 'Das mittlere Glied ist 2ab. Das letzte Glied ist b².', ['x² + 10x + 25 = (x + 5)². Die Hälfte von 10 ist 5, und 5 · 5 = 25.', 'x² + 20x + 100 = (x + 10)². Die Hälfte von 20 ist 10, und 10 · 10 = 100.'], 'Halbiere die Zahl vor x: Das ist b. Nimm b mit sich selbst mal für das letzte Glied.');
  S(P2, 'G', [
    () => { const c = zz(2, 5), a = zz(2, 6);
      return luecken(Z('Klammere erst aus.', 'Faktorisiere dann die Klammer.', `${p2(c, 2 * c * a, c * a * a)} = ${c} · (x² + {{a}}x + {{b}}) = ${c} · (x + {{c}})²`), { a: lk(2 * a, [[2 * c * a, 'verteilung-halb']]), b: lk(a * a, [[c * a * a, 'verteilung-halb']]), c: lk(a, [[a * a, MG]]) }, h2G, { bild: DREI(c, a), nachweis: LUECKEN }); },
    () => { const c = zz(2, 6), a = zz(2, 7), aus = `${c}x² − ${c * a * a}`;
      return term(Z('Klammere erst aus.', 'Faktorisiere dann die Klammer.', aus), `${c} · (x + ${a}) · (x − ${a})`, X, [[`${c} · (x − ${a})²`, FV], [`${c} · (x + ${c * a * a}) · (x − ${c * a * a})`, 'verteilung-halb']], h2G, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12);
      return luecken(Z('Ergänze die fehlenden Zahlen.', `x² + ${2 * a}x + {{a}} = (x + {{b}})²`), { a: lk(a * a, [[2 * a, 'quadrat-verdoppelt'], [4 * a * a, MH]]), b: lk(a, [[2 * a, MH]]) }, hErg('G'), { bild: TF(['x', '?'], ['x', '?'], [['x²', `${a}x`], [`${a}x`, '?']]), nachweis: LUECKEN }); },
    () => { const c = zz(2, 5), a = zz(2, 6), aus = p2(c, 2 * c * a, c * a * a);
      return term(Z('Klammere erst aus.', 'Faktorisiere dann die Klammer.', aus), `${c} · (x + ${a})²`, X, [[`(${c}x + ${a})²`, VQ], [`${c} · (x + ${a * a})²`, MG], [`${c} · (x + ${a}) · (x − ${a})`, FV]], h2G, { form: 'faktorisiert', hoch: 2, bild: DREI(c, a), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12);
      return luecken(Z('Ergänze die fehlenden Zahlen.', `x² − {{a}}x + ${a * a} = (x − {{b}})²`), { a: lk(2 * a, [[a, MH], [a * a, MG]]), b: lk(a, [[a * a, MG]]) }, hErg('G'), { nachweis: LUECKEN }); },
    () => { const c = zz(2, 4), a = zz(2, 5), k = kind(), von = p2(c, 2 * c * a, c * a * a), falsch = `${c} · (x + ${a * a})²`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `${c} · (x + ${a})²`, MG, [[`(${c}x + ${a})²`, VQ]], h2G); },
  ]);
  const h2M = H('M', 'Erst ausklammern, dann faktorisieren: Ein Produktterm ist erst fertig, wenn sich keine Klammer weiter zerlegen lässt.', null, 'Klammere den größten gemeinsamen Faktor aus. Prüfe dann die Klammer auf eine binomische Formel.');
  S(P2, 'M', [
    () => { const c = zz(2, 6), a = zz(2, 7), aus = p2(c, -2 * c * a, c * a * a);
      return term(`Klammere aus und faktorisiere: ${aus}`, `${c} · (x − ${a})²`, X, [[`${c} · (x + ${a})²`, 'vorzeichen-vergessen'], [`${c} · (x + ${a}) · (x − ${a})`, FV], [`(${c}x − ${a})²`, VQ]], h2M, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const c = zz(2, 7), aus = `${c}a² − ${c}b²`;
      return term(`Klammere aus und faktorisiere: ${aus}`, `${c} · (a + b) · (a − b)`, AB, [[`${c} · (a − b)²`, FV], [`(${c}a + b) · (${c}a − b)`, VQ]], h2M, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 6), a = zz(1, 7);
      return luecken(Z('Ergänze die fehlenden Zahlen. Alle Zahlen sind positiv.', `{{a}}x² + ${2 * p * a}x + ${a * a} = ({{b}}x + ${a})²`), { a: lk(p * p, [[p, VQ], [2 * p, 'quadrat-verdoppelt']]), b: lk(p, [[2 * p, MH]]) }, H('M', 'Das mittlere Glied ist 2ab. Kennst du b, kannst du a berechnen.', null, 'Teile die Vorzahl des mittleren Glieds durch 2 und durch b. Quadriere das Ergebnis für das erste Glied.'), { nachweis: LUECKEN }); },
    () => { const u = 2 * zz(0, 3) + 1;
      return luecken(Z('Ergänze die fehlenden Zahlen.', `x² + ${u}x + {{a}} = (x + {{b}})²`), { a: lkd(D(u * u * 25, 2), [[D(u * 10, 1), MH]]), b: lkd(D(u * 5, 1), [[u, MH]]) }, H('M', 'Das mittlere Glied ist 2ab. Bei einer ungeraden Vorzahl ist b eine Dezimalzahl.', null, 'Halbiere die Vorzahl von x: Das ist b. Quadriere b für das letzte Glied.'), { nachweis: LUECKEN }); },
    () => { const c = zz(2, 5), a = zz(2, 6), aus = p2(c, -2 * c * a, c * a * a);
      return term(`Im Heft: Klammere zuerst aus und faktorisiere dann. Schreibe beide Schritte auf: ${aus}. Gib das Ergebnis hier als Produkt ein.`, `${c} · (x − ${a})²`, X, [[`${c} · (x + ${a})²`, 'vorzeichen-vergessen'], [`${c} · (x + ${a}) · (x − ${a})`, FV]], h2M, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const c = zz(2, 5), a = zz(2, 6);
      return auswahl(`Der Summenterm ${c}x² − ${c * a * a} soll vollständig faktorisiert werden. Wähle den passenden Produktterm.`, [opt(`${c} · (x + ${a}) · (x − ${a})`, true), opt(`${c} · (x² − ${a * a})`, false, NF), opt(`(${c}x + ${c * a}) · (x − ${a})`, false, NF), opt(`${c} · (x − ${a})²`, false, FV)], H('M', 'Vollständig faktorisiert heißt: Keine Klammer lässt sich weiter zerlegen, und aus keiner Klammer lässt sich noch eine Zahl ausklammern.', null, 'Prüfe bei jedem Term jede Klammer: Passt noch eine binomische Formel? Steckt noch eine gemeinsame Zahl darin?'), { nachweis: FREI(`${c} ausklammern, dann dritte binomische Formel`) }); },
  ]);
  const h2E = H('E', 'Klammere zuerst alles aus, was in jedem Glied steckt, auch Variablen oder −1. Untersuche danach jede Klammer auf eine binomische Formel.');
  S(P2, 'E', [
    () => { const a = zz(2, 9), aus = `x³ − ${a * a}x`;
      return term(`Faktorisiere vollständig: ${aus}`, `x · (x + ${a}) · (x − ${a})`, X, [[`x · (x − ${a})²`, FV], [`x · (x + ${a * a}) · (x − ${a * a})`, MG]], h2E, { form: 'faktorisiert', hoch: 3, nachweis: AUS(aus) }); },
    () => { const c = zz(2, 5), a = zz(2, 5), aus = `${c}a²b − ${c * a * a}b`;
      return term(`Faktorisiere vollständig: ${aus}`, `${c}b · (a + ${a}) · (a − ${a})`, AB, [[`${c}b · (a − ${a})²`, FV], [`${c} · (ab + ${a}) · (ab − ${a})`, 'verteilung-halb']], h2E, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 5), q = zz(2, 6);
      if (p === q) return null;
      return luecken(Z('Ergänze die fehlenden Zahlen. Alle Zahlen sind positiv.', `{{a}}x² − ${2 * p * q}xy + ${q * q}y² = ({{b}}x − {{c}}y)²`), { a: lk(p * p, [[p, VQ]]), b: lk(p, [[p * p, VQ]]), c: lk(q, [[q * q, VQ]]) }, H('E', 'Das letzte Glied liefert b. Aus dem mittleren Glied 2ab berechnest du dann a.'), { nachweis: LUECKEN }); },
    () => { const a = zz(1, 5), b = a + zz(1, 4), aus = `${p2(1, 2 * a, a * a)} − ${b * b}`;
      return term(`Im Heft: Faktorisiere in zwei Schritten: ${aus}. Schreibe erst die ersten drei Glieder als Quadrat. Gib das Ergebnis hier als Produkt ein.`, `(x + ${a + b}) · (x − ${b - a})`, X, [[`(x + ${a})² − ${b * b}`, NF], [`(x − ${b - a})²`, FV]], H('E', 'Nach dem ersten Schritt steht dort eine Differenz aus zwei Quadraten. Dazu passt die dritte binomische Formel.'), { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `−x² + ${2 * a}x − ${a * a}`;
      return term(`Klammere −1 aus und faktorisiere: ${aus}`, `−(x − ${a})²`, X, [[`(x − ${a})²`, 'vorzeichen-vergessen'], [`−(x + ${a})²`, 'vorzeichen-vergessen'], [`−(x + ${a}) · (x − ${a})`, FV]], h2E, { form: 'faktorisiert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const k = kind();
      return auswahl(`${k} behauptet: „Die Differenz der Quadrate von zwei aufeinanderfolgenden natürlichen Zahlen ist immer ungerade.“ Wähle die Begründung, die für alle Zahlen gilt.`, [opt('(n + 1)² − n² = (n + 1 + n) · (n + 1 − n) = 2n + 1. Das ist für jedes n ungerade.', true), opt('5² − 4² = 9 und 9 ist ungerade. Also stimmt es immer.', false), opt('(n + 1)² − n² = 1. Das ist ungerade.', false, MG), opt('Die Behauptung stimmt nicht, denn 6² − 4² = 20 ist gerade.', false)], H('E', 'Schreibe die beiden Zahlen als n und n + 1. Faktorisiere die Differenz der Quadrate mit der dritten binomischen Formel.'), { nachweis: FREI('(n + 1)² − n² = 2n + 1') }); },
  ]);
}

export function rechentricks8() {
  // ================= T1: geschickt rechnen =================
  const ZT = (k, e) => TF([10 * k, e], [10 * k, e]);
  const muster = (k) => ({ kopf: ['Aufgabe', ...[k - 1, k, k + 1].map((i) => `${10 * i - 1} · ${10 * i + 1}`)], zeilen: [['Quadrat der Zehnerzahl', ...[k - 1, k, k + 1].map((i) => String(100 * i * i))], ['Ergebnis', ...[k - 1, k].map((i) => String(100 * i * i - 1)), '?']] });
  const hF = H('F', 'Zerlege die Zahl in eine Zehnerzahl und einen kleinen Rest. Das Quadrat hat dann vier Felder.', ['21² = (20 + 1)² = 400 + 40 + 1 = 441.', '12² = (10 + 2)² = 100 + 40 + 4 = 144.'], 'Schau ins Bild: Rechne die vier Felder aus. Zwei Felder sind gleich groß.');
  S(T1, 'F', [
    () => { const k = zz(2, 5), e = zz(1, 3);
      return luecken(Z('Rechne mit der ersten binomischen Formel.', `${10 * k + e}² = (${10 * k} + ${e})² = ${100 * k * k} + {{a}} + ${e * e} = {{b}}`), { a: lk(20 * k * e, [[10 * k * e, MH]]), b: lk((10 * k + e) ** 2, [[100 * k * k + e * e, MG], [100 * k * k + 10 * k * e + e * e, MH]]) }, hF, { bild: ZT(k, e), nachweis: LUECKEN }); },
    () => { const k = zz(2, 6), e = zz(1, 4);
      return luecken(Z('Zerlege die Zahl.', `${10 * k + e}² = ({{a}} + ${e})²`), { a: lk(10 * k) }, hF, { bild: TF(['?', e], ['?', e], [[`${100 * k * k}`, `${10 * k * e}`], [`${10 * k * e}`, `${e * e}`]]), nachweis: LUECKEN }); },
    () => { const k = zz(2, 4), e = zz(1, 3), tt = `(${10 * k} + ${e})²`;
      return auswahl(Z('Rechne mit den vier Feldern.', `Wähle den Wert von ${tt}.`), [opt(String((10 * k + e) ** 2), true), opt(String(100 * k * k + e * e), false, MG), opt(String(100 * k * k + 10 * k * e + e * e), false, MH)], hF, { bild: ZT(k, e), nachweis: [{ art: 'zahlwahl', term: tt }] }); },
    () => { const k = zz(3, 6);
      return luecken(Z('Rechne mit der dritten binomischen Formel.', `${10 * k - 1} · ${10 * k + 1} = (${10 * k} − 1) · (${10 * k} + 1) = ${100 * k * k} − {{a}} = {{b}}`), { a: lk(1, [[2, 'quadrat-verdoppelt']]), b: lk(100 * k * k - 1, [[100 * k * k + 1, BV]]) }, H('F', 'Liegen zwei Zahlen gleich weit von einer Zehnerzahl weg, hilft die dritte binomische Formel.', ['9 · 11 = (10 − 1) · (10 + 1) = 100 − 1 = 99.', '19 · 21 = (20 − 1) · (20 + 1) = 400 − 1 = 399.'], 'Schau in die Tabelle: Das Ergebnis ist immer um 1 kleiner als das Quadrat der Zehnerzahl.'), { daten: muster(k), nachweis: LUECKEN }); },
    () => { const k = zz(2, 5), e = zz(1, 3);
      return luecken(Z('Rechne mit der zweiten binomischen Formel.', `${10 * k - e}² = (${10 * k} − ${e})² = ${100 * k * k} − {{a}} + ${e * e} = {{b}}`), { a: lk(20 * k * e, [[10 * k * e, MH]]), b: lk((10 * k - e) ** 2, [[100 * k * k - e * e, MG], [100 * k * k - 20 * k * e - e * e, BV]]) }, H('F', 'Zweite binomische Formel: Das mittlere Glied wird abgezogen, das letzte Glied wird addiert.', ['19² = (20 − 1)² = 400 − 40 + 1 = 361.', '9² = (10 − 1)² = 100 − 20 + 1 = 81.'], 'Schau in die Tabelle: Rechne das mittlere Feld aus. Es ist 2 mal Zehnerzahl mal Rest.'), { daten: { kopf: ['erstes Glied', 'mittleres Glied', 'letztes Glied'], zeilen: [[`${10 * k} · ${10 * k} = ${100 * k * k}`, `2 · ${10 * k} · ${e} = ?`, `${e} · ${e} = ${e * e}`]] }, nachweis: LUECKEN }); },
    () => { const k = zz(2, 5), n = kind();
      return auswahl(Z(`${n} rechnet: ${10 * k + 1}² = ${100 * k * k} + 1 = ${100 * k * k + 1}.`, 'Beurteile die Rechnung.'), [opt(`Stimmt nicht. Es fehlen zwei Felder mit je ${10 * k}.`, true), opt('Stimmt.', false, MG), opt(`Stimmt nicht. Es fehlt ein Feld mit ${10 * k}.`, false, MH)], hF, { bild: ZT(k, 1), nachweis: FREI(`${10 * k + 1}² = ${(10 * k + 1) ** 2}`) }); },
  ]);
  const hG = H('G', 'Zerlege die Zahl in eine runde Zahl und einen kleinen Rest. Rechne dann mit der passenden binomischen Formel.', ['21² = (20 + 1)² = 400 + 40 + 1 = 441.', '19 · 21 = (20 − 1) · (20 + 1) = 400 − 1 = 399.'], 'Schreibe a und b auf. Berechne a², 2ab und b² einzeln und setze sie zusammen.');
  S(T1, 'G', [
    () => { const k = zz(3, 9), e = zz(1, 3), z = 10 * k + e;
      return zahl(Z('Rechne mit der ersten binomischen Formel.', `${z}² = (${10 * k} + ${e})²`), z * z, [{ wert: 100 * k * k + e * e, fehlvorstellung: MG }, { wert: 100 * k * k + 10 * k * e + e * e, fehlvorstellung: MH }], hG, { bild: ZT(k, e), nachweis: [`(${10 * k} + ${e})² = ${z * z}`] }); },
    () => { const k = zz(3, 9), e = zz(1, 3), z = 10 * k - e;
      return zahl(Z('Rechne mit der zweiten binomischen Formel.', `${z}² = (${10 * k} − ${e})²`), z * z, [{ wert: 100 * k * k - e * e, fehlvorstellung: MG }, { wert: 100 * k * k - 20 * k * e - e * e, fehlvorstellung: BV }, { wert: 100 * k * k - 10 * k * e + e * e, fehlvorstellung: MH }], hG, { nachweis: [`(${10 * k} − ${e})² = ${z * z}`] }); },
    () => { const k = zz(3, 9), e = zz(2, 3);
      return zahl(Z('Rechne mit der dritten binomischen Formel.', `${10 * k - e} · ${10 * k + e} = (${10 * k} − ${e}) · (${10 * k} + ${e})`), 100 * k * k - e * e, [{ wert: 100 * k * k + e * e, fehlvorstellung: BV }, { wert: 100 * k * k - 2 * e, fehlvorstellung: 'quadrat-verdoppelt' }, { wert: (10 * k - e) ** 2, fehlvorstellung: FV }], hG, { daten: muster(k), nachweis: [`(${10 * k} − ${e}) · (${10 * k} + ${e}) = ${100 * k * k - e * e}`] }); },
    () => { const e = zz(1, 4), f = zz(1, 3), g = zz(2, 4);
      return luecken(Z('Zerlege geschickt.', `${50 + e}² = (50 + {{a}})²`, `${100 - f}² = (100 − {{b}})²`, `${50 - g} · ${50 + g} = (50 − {{c}}) · (50 + {{d}})`), { a: lk(e), b: lk(f), c: lk(g), d: lk(g) }, hG, { nachweis: LUECKEN }); },
    () => { const k = zz(2, 6), e = zz(1, 2), z = 10 * k + e;
      return zahl(Z(`Ein quadratischer Platz hat die Seitenlänge ${z} m.`, 'Berechne den Flächeninhalt geschickt.'), z * z, [{ wert: 100 * k * k + e * e, fehlvorstellung: MG }, { wert: 4 * z, fehlvorstellung: 'umfang-flaeche-verwechselt' }], hG, { einheit: 'm²', bild: ZT(k, e), nachweis: [`(${10 * k} + ${e})² = ${z * z}`] }); },
    () => { const k = zz(3, 8), e = zz(2, 3);
      return auswahl(Z(`Du rechnest ${10 * k - e} · ${10 * k + e} im Kopf.`, 'Wähle die beste Zerlegung.'), [opt(`(${10 * k} − ${e}) · (${10 * k} + ${e})`, true), opt(`(${10 * k - 10} + ${10 - e}) · (${10 * k} + ${e})`, false), opt(`(${10 * k} − ${e})²`, false, FV)], H('G', 'Liegen beide Zahlen gleich weit von einer runden Zahl weg, passt die dritte binomische Formel.', ['19 · 21 = (20 − 1) · (20 + 1) = 400 − 1 = 399.', '28 · 32 = (30 − 2) · (30 + 2) = 900 − 4 = 896.'], 'Suche die runde Zahl genau in der Mitte der beiden Zahlen.'), { nachweis: FREI('dritte binomische Formel mit der Zahl in der Mitte') }); },
  ]);
  const hM = H('M', 'Ein Rechenvorteil entsteht, wenn a eine runde Zahl ist und b klein. Wähle danach die Formel.', null, 'Zerlege die Zahlen, bestimme a und b und setze in die passende Formel ein. Rechne die Glieder einzeln.');
  S(T1, 'M', [
    () => { const e = zz(2, 6), z = 100 + e;
      return zahl(`Berechne geschickt mit einer binomischen Formel: ${z}²`, z * z, [{ wert: 10000 + e * e, fehlvorstellung: MG }, { wert: 10000 + 100 * e + e * e, fehlvorstellung: MH }], hM, { nachweis: [`(100 + ${e})² = ${z * z}`] }); },
    () => { const e = zz(1, 4), z = 100 - e;
      return zahl(`Berechne geschickt mit einer binomischen Formel: ${z}²`, z * z, [{ wert: 10000 - e * e, fehlvorstellung: MG }, { wert: 10000 - 200 * e - e * e, fehlvorstellung: BV }, { wert: 10000 - 100 * e + e * e, fehlvorstellung: MH }], hM, { nachweis: [`(100 − ${e})² = ${z * z}`] }); },
    () => { const h = zz(1, 3) * 100, e = zz(2, 5);
      return zahl(`Berechne geschickt mit einer binomischen Formel: ${h - e} · ${h + e}`, h * h - e * e, [{ wert: h * h + e * e, fehlvorstellung: BV }, { wert: (h - e) ** 2, fehlvorstellung: FV }, { wert: h * h - 2 * e, fehlvorstellung: 'quadrat-verdoppelt' }], hM, { nachweis: [`(${h} − ${e}) · (${h} + ${e}) = ${h * h - e * e}`] }); },
    () => { const k = zz(4, 9), e = zz(2, 4);
      return zahl(`Berechne geschickt mit einer binomischen Formel: ${10 * k - e} · ${10 * k + e}`, 100 * k * k - e * e, [{ wert: 100 * k * k + e * e, fehlvorstellung: BV }, { wert: (10 * k - e) ** 2, fehlvorstellung: FV }], hM, { nachweis: [`(${10 * k} − ${e}) · (${10 * k} + ${e}) = ${100 * k * k - e * e}`] }); },
    () => { const m = zz(3, 8) * 10, e = zz(1, 3);
      return luecken(Z('Nutze die dritte binomische Formel rückwärts. Ergänze.', `${m + e}² − ${m - e}² = (${m + e} + ${m - e}) · (${m + e} − ${m - e}) = {{a}} · {{b}} = {{c}}`), { a: lk(2 * m), b: lk(2 * e, [[e, MH]]), c: lk(4 * m * e, [[2 * m * e, MH]]) }, H('M', 'Eine Differenz aus zwei Quadraten ist das Produkt aus Summe und Differenz der beiden Zahlen.', null, 'Rechne erst die Summe in der ersten Klammer, dann die Differenz in der zweiten. Multipliziere beide.'), { nachweis: LUECKEN }); },
    () => { const k = zz(3, 9), e = zz(2, 3), n = kind(), a = 10 * k;
      return auswahl(`${n} rechnet: ${a - e}² = ${a}² − ${e}² = ${a * a - e * e}. Beurteile die Rechnung.`, [opt(`Stimmt nicht. Es fehlt das mittlere Glied: ${a - e}² = ${a * a} − ${2 * a * e} + ${e * e} = ${(a - e) ** 2}.`, true), opt('Stimmt. Das ist die dritte binomische Formel.', false, FV), opt(`Stimmt nicht. Richtig ist ${a * a} − ${2 * a * e} − ${e * e} = ${a * a - 2 * a * e - e * e}.`, false, BV), opt(`Stimmt nicht. Richtig ist ${a * a} − ${a * e} + ${e * e} = ${a * a - a * e + e * e}.`, false, MH)], H('M', 'Eine Differenz in der Klammer wird mit der zweiten binomischen Formel quadriert. Die dritte Formel braucht zwei verschiedene Klammern.', null, 'Schreibe das Quadrat als Produkt aus zwei gleichen Klammern. Entscheide dann, welche Formel passt.'), { nachweis: FREI(`(${a} − ${e})² = ${(a - e) ** 2}`) }); },
  ]);
  const hE = H('E', 'Suche eine Zerlegung, bei der a² im Kopf geht. Auch eine Differenz von Quadraten lässt sich als Produkt schneller rechnen.');
  S(T1, 'E', [
    () => { const e = zz(2, 6), z = 1000 - e;
      return zahl(`Berechne geschickt mit einer binomischen Formel: ${z}²`, z * z, [{ wert: 1000000 - e * e, fehlvorstellung: MG }, { wert: 1000000 - 2000 * e - e * e, fehlvorstellung: BV }], hE, { nachweis: [`(1000 − ${e})² = ${z * z}`] }); },
    () => { const m = 50, e = zz(11, 19);
      return zahl(`Berechne geschickt, ohne die Quadrate einzeln auszurechnen: ${m + e}² − ${m - e}²`, 4 * m * e, [{ wert: 2 * m * e, fehlvorstellung: MH }, { wert: 4 * e * e, fehlvorstellung: FV }], hE, { nachweis: [`(${m + e} + ${m - e}) · (${m + e} − ${m - e}) = ${4 * m * e}`] }); },
    () => { const k = zz(2, 6), e = zz(2, 4);
      return luecken(Z('Zerlege so, dass die dritte binomische Formel passt. Ergänze.', `${10 * k + e} · ${10 * k - e} = (${10 * k} + {{a}}) · (${10 * k} − {{b}}) = {{c}}`), { a: lk(e), b: lk(e), c: lk(100 * k * k - e * e, [[100 * k * k + e * e, BV]]) }, hE, { nachweis: LUECKEN }); },
    () => { const k = zz(3, 9) * 10;
      return zahl(`Die Quadratzahl ${k}² = ${k * k} ist bekannt. Bestimme damit ${k + 1}², ohne neu zu multiplizieren.`, (k + 1) ** 2, [{ wert: k * k + 1, fehlvorstellung: MG }, { wert: k * k + k + 1, fehlvorstellung: MH }], H('E', 'Schreibe die neue Zahl als Summe aus der bekannten Zahl und 1. Die erste binomische Formel zeigt, was zur bekannten Quadratzahl dazukommt.'), { nachweis: [`${k * k} + 2 · ${k} + 1 = ${(k + 1) ** 2}`] }); },
    () => { const s = zz(4, 9) * 10, e = zz(2, 4);
      return zahl(`Ein quadratisches Grundstück hat die Seitenlänge ${s} m. Es wird an einer Seite um ${e} m verlängert und an der anderen um ${e} m verkürzt. Berechne den neuen Flächeninhalt geschickt.`, s * s - e * e, [{ wert: s * s, fehlvorstellung: 'umfang-flaeche-verwechselt' }, { wert: s * s + e * e, fehlvorstellung: BV }], hE, { einheit: 'm²', nachweis: [`(${s} + ${e}) · (${s} − ${e}) = ${s * s - e * e}`] }); },
    () => { const n = kind();
      return auswahl(`${n} behauptet: „Jede ungerade Zahl ab 3 lässt sich als Differenz von zwei Quadratzahlen schreiben.“ Wähle die richtige Beurteilung.`, [opt('Stimmt. Denn (n + 1)² − n² = 2n + 1, und so entsteht jede ungerade Zahl ab 3.', true), opt('Stimmt, denn 9 − 4 = 5.', false), opt('Stimmt nicht. Die Zahl 7 ist keine Differenz von zwei Quadratzahlen.', false), opt('Stimmt nur, wenn die ungerade Zahl selbst eine Quadratzahl ist.', false)], H('E', 'Untersuche die Differenz der Quadrate von zwei aufeinanderfolgenden Zahlen n und n + 1. Ein einzelnes Beispiel reicht als Begründung nicht.'), { nachweis: FREI('(n + 1)² − n² = 2n + 1') }); },
  ]);
}
