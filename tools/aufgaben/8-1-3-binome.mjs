// Aufgaben zu 8.1.3 „Binomische Formeln“ (Lernziele B1, B2) und zum Abstecher „Binomische Formeln am Rechteck“ (R1) nach ADR 0068.
// B1: erste und zweite binomische Formel. B2: dritte binomische Formel und erkennen, welche Formel passt.
// R1: die Formeln an Flächen zeigen und begründen. F arbeitet am Quadrat aus vier Feldern oder mit einer Wertetabelle.
// Typische Fehler: Das mittlere Glied fehlt ((x + 3)² = x² + 9) oder ist nur halb so groß; bei (x − 3)² steht am Ende −9;
// bei (2x + 3)² wird die Vorzahl nicht quadriert.

import { zahl } from '../werkzeug.mjs';
import { S, H, Z, zz, kind, opt, auswahl, luecken, term, zuordnen, lk, t, gw, fehlersuche, FREI, LUECKEN, TF, AUS, X, AB, rechnung, p2, wtab, QUADRAT, RECHTECK } from './8-1-terme.mjs';

const B1 = '8.1.3-B1', B2 = '8.1.3-B2', R1 = '8.1.X1-R1';
const ABC = ['a', 'b', 'c'];
const MG = 'binom-mittelglied', MH = 'binom-mittelglied-halb', BV = 'binom-vorzeichen', VQ = 'binom-vorzahl-quadrat', FV = 'binom-formel-verwechselt';
const QF = (a, v = 'x', p = 1) => { const s = p === 1 ? v : `${p}${v}`; return TF([s, a], [s, a]); };
const QFV = (a) => TF(['x', a], ['x', a], [['x²', `${a}x`], [`${a}x`, `${a * a}`]]);
const k2 = (n) => String(n).replace('.', ',');
// Tabelle zum Vergleichen: Das Produkt (x + a) · (x − a) und x² für einige x.
const D3 = (a, p = 1) => { const xs = [a + 1, a + 2, 10].filter((x, i, l) => l.indexOf(x) === i); return { kopf: ['x', ...xs.map(String)], zeilen: [[`(${p === 1 ? '' : p}x + ${a}) · (${p === 1 ? '' : p}x − ${a})`, ...xs.map((x) => String((p * x + a) * (p * x - a)))], [p === 1 ? 'x²' : `${p * p}x²`, ...xs.map((x) => String(p * p * x * x))]] }; };

export function binome8() {
  // ================= B1: erste und zweite binomische Formel =================
  const hF = H('F', 'Erste binomische Formel: Das Quadrat hat vier Felder. Zwei Felder sind gleich groß.', ['(x + 1)² = x² + 2x + 1. Die Felder sind x², x, x und 1.', '(x + 10)² = x² + 20x + 100. Die Felder sind x², 10x, 10x und 100.'], 'Schau ins Bild: Zähle die beiden gleichen Felder zusammen. Das Feld unten rechts ist Zahl mal Zahl.');
  S(B1, 'F', [
    () => { const a = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer.', `(x + ${a})² = x² + {{a}}x + {{b}}`), { a: lk(2 * a, [[a, MH]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, hF, { bild: QFV(a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer.', `(x + ${a})² = x² + 2 · ${a} · x + ${a}² = x² + {{a}}x + {{b}}`), { a: lk(2 * a, [[a, MH]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, hF, { bild: QF(a), nachweis: LUECKEN }); },
    () => { const a = zz(3, 9), aus = `(x + ${a})²`;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, p2(1, 2 * a, a * a), [[`x² + ${a * a}`, MG], [p2(1, a, a * a), MH]], hF, { bild: QF(a) }, { fertig: true }); },
    () => { const a = zz(2, 5), xs = [a, a + 1, a + 2, 10];
      return wtab(Z('Die zweite binomische Formel hat ein Minus in der Klammer.', `Berechne die Werte von (x − ${a})².`, 'Rechne erst die Klammer aus.'), 'x', `(x − ${a})²`, xs, (x) => (x - a) ** 2, [1, 2, 3], H('F', 'Rechne erst die Klammer aus. Nimm das Ergebnis dann mit sich selbst mal.', ['Für x = 7 und (x − 2)² rechnest du 7 − 2 = 5 und dann 5 · 5 = 25.', 'Für x = 10 und (x − 1)² rechnest du 10 − 1 = 9 und dann 9 · 9 = 81.'], 'Setze die Zahl für x ein. Rechne die Klammer aus und dann das Quadrat.'), {}, [], (x) => [[2 * (x - a), 'quadrat-verdoppelt'], [x * x - a * a, BV]]); },
    () => { const a = zz(1, 5);
      return luecken(Z('Schreibe ohne Klammer.', `(2x + ${a})² = {{a}}x² + {{b}}x + {{c}}`), { a: lk(4, [[2, VQ]]), b: lk(4 * a, [[2 * a, MH]]), c: lk(a * a, [[2 * a, 'quadrat-verdoppelt']].filter(([w]) => w !== a * a)) }, hF, { bild: TF(['2x', a], ['2x', a], [['?', `${2 * a}x`], [`${2 * a}x`, '?']]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), k = kind(), von = `(x + ${a})²`, falsch = `x² + ${a * a}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, p2(1, 2 * a, a * a), MG, [[p2(1, a, a * a), MH]], hF, { bild: QF(a) }); },
  ]);
  const hG = H('G', 'Erste Formel: (a + b)² = a² + 2ab + b². Zweite Formel: (a − b)² = a² − 2ab + b². Das letzte Glied ist immer plus.', ['(x + 5)² = x² + 10x + 25 und (x − 5)² = x² − 10x + 25.', '(x + 10)² = x² + 20x + 100 und (x − 10)² = x² − 20x + 100.'], 'Schreibe auf, was a und was b ist. Berechne dann a², 2ab und b² einzeln.');
  S(B1, 'G', [
    () => { const a = zz(2, 12), aus = `(x + ${a})²`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), p2(1, 2 * a, a * a), X, [[`x² + ${a * a}`, MG], [p2(1, a, a * a), MH], [p2(1, 2 * a, 2 * a), 'quadrat-verdoppelt']], hG, { hoch: 2, bild: QF(a), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12), aus = `(x − ${a})²`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), p2(1, -2 * a, a * a), X, [[p2(1, -2 * a, -a * a), BV], [`x² − ${a * a}`, MG], [`x² + ${a * a}`, MG], [p2(1, -a, a * a), MH]], hG, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = a + zz(1, 4);
      return zuordnen(Z('Ordne jedem Produkt den passenden Term zu.'), [[`(x + ${a})²`, p2(1, 2 * a, a * a)], [`(x − ${a})²`, p2(1, -2 * a, a * a)], [`(x + ${b})²`, p2(1, 2 * b, b * b)], [`(x − ${b})²`, p2(1, -2 * b, b * b)]], hG, { nachweis: [{ art: 'paare' }] }); },
    () => { const a = zz(1, 6), aus = `(2x + ${a})²`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), p2(4, 4 * a, a * a), X, [[p2(2, 4 * a, a * a), VQ], [`4x² + ${a * a}`, MG], [p2(4, 2 * a, a * a), MH]], H('G', 'Bei (2x + 3)² ist das erste Glied 2x. Sein Quadrat ist 2x · 2x = 4x².', ['(2x + 5)² = 4x² + 20x + 25.', '(3x + 1)² = 9x² + 6x + 1.'], 'Schau ins Bild: Das Feld oben links ist 2x mal 2x. Die beiden gleichen Felder zählst du zusammen.'), { hoch: 2, bild: QF(a, 'x', 2), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `(x + ${a})²`;
      return term(Z(`Ein Quadrat hat die Seitenlänge x + ${a}.`, 'Gib den Flächeninhalt an.', 'Schreibe den Term ohne Klammer.'), p2(1, 2 * a, a * a), X, [[`x² + ${a * a}`, MG], [t(4, 'x', 4 * a, ''), 'umfang-flaeche-verwechselt'], [p2(1, a, a * a), MH]], hG, { hoch: 2, bild: QUADRAT(`x + ${a}`), nachweis: AUS(aus, true) }); },
    () => { const a = zz(2, 9), k = kind(), von = `(x − ${a})²`, falsch = p2(1, -2 * a, -a * a);
      return fehlersuche(rechnung(k, von, falsch), von, falsch, p2(1, -2 * a, a * a), BV, [[`x² − ${a * a}`, MG], [p2(1, -a, a * a), MH]], hG); },
  ]);
  const hM = H('M', 'Bestimme zuerst a und b. Beim Quadrieren von 3x wird auch die 3 quadriert: (3x)² = 9x².', null, 'Schreibe a² und b² auf, dann das mittlere Glied 2ab. Bei der zweiten Formel ist nur das mittlere Glied negativ.');
  S(B1, 'M', [
    () => { const p = zz(2, 5), a = zz(1, 7), aus = `(${p}x − ${a})²`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, p2(p * p, -2 * p * a, a * a), X, [[p2(p, -2 * p * a, a * a), VQ], [p2(p * p, -2 * p * a, -a * a), BV], [`${p * p}x² + ${a * a}`, MG], [p2(p * p, -p * a, a * a), MH]], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), q = zz(2, 5), aus = `(${p}a + ${q}b)²`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, t(p * p, 'a²', 2 * p * q, 'ab', q * q, 'b²'), AB, [[t(p * p, 'a²', q * q, 'b²'), MG], [t(p, 'a²', 2 * p * q, 'ab', q, 'b²'), VQ], [t(p * p, 'a²', p * q, 'ab', q * q, 'b²'), MH]], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(3, 12);
      return luecken(Z('Ergänze die fehlenden Zahlen.', `(x − {{a}})² = x² − ${2 * a}x + {{b}}`), { a: lk(a, [[2 * a, MH]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, H('M', 'Das mittlere Glied ist 2ab. Teile seine Vorzahl durch 2, dann hast du b.', null, 'Halbiere die Vorzahl von x. Quadriere das Ergebnis für das letzte Glied.'), { nachweis: LUECKEN }); },
    () => { const h = zz(0, 3) + 0.5, aus = `(x + ${k2(h)})²`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, t(1, 'x²', 2 * h, 'x', h * h, ''), X, [[t(1, 'x²', h * h, ''), MG], [t(1, 'x²', h, 'x', h * h, ''), MH], [t(1, 'x²', 2 * h, 'x', 2 * h, ''), 'quadrat-verdoppelt']], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 5), a = zz(2, 7), aus = `(${p}x − ${a})²`;
      return term(`Im Heft: Schreibe auf, was a und was b ist, und multipliziere mit der binomischen Formel aus: ${aus}. Gib das Ergebnis hier als Term ein.`, p2(p * p, -2 * p * a, a * a), X, [[p2(p, -2 * p * a, a * a), VQ], [p2(p * p, -2 * p * a, -a * a), BV], [`${p * p}x² − ${a * a}`, MG]], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 5), a = zz(1, 6), k = kind(), von = `(${p}x + ${a})²`, falsch = p2(p, 2 * p * a, a * a);
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, p2(p * p, 2 * p * a, a * a), VQ, [[`${p * p}x² + ${a * a}`, MG], [p2(p * p, p * a, a * a), MH]], hM); },
  ]);
  const hE = H('E', 'Jedes Binom lässt sich als a + b oder a − b lesen. Schreibe a und b mit ihren Vorzeichen und Vorzahlen auf, bevor du die Formel anwendest.');
  S(B1, 'E', [
    () => { const a = zz(2, 8), aus = `(1⁄2x + ${a})²`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, `1⁄4x² + ${a}x + ${a * a}`, X, [[`1⁄2x² + ${a}x + ${a * a}`, VQ], [`1⁄4x² + ${a * a}`, MG], [`1⁄4x² + ${2 * a}x + ${a * a}`, 'verteilung-halb']], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), a = zz(1, 6), aus = `(−${p}x − ${a})²`;
      return term(`Multipliziere mit einer binomischen Formel aus: ${aus}`, p2(p * p, 2 * p * a, a * a), X, [[p2(p * p, -2 * p * a, a * a), 'vorzeichen-vergessen'], [p2(-p * p, -2 * p * a, -a * a), 'minus-mal-minus'], [p2(p * p, 2 * p * a, -a * a), BV]], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `(x + ${a})² − (x − ${a})²`;
      return term(`Vereinfache so weit wie möglich: ${aus}`, t(4 * a, 'x'), X, [['0', 'minusklammer-halb'], [t(4 * a, 'x', 2 * a * a, ''), 'minusklammer-halb'], [t(2 * a * a, ''), MG]], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const k = kind();
      return auswahl(`${k} behauptet: „(a − b)² und (b − a)² sind gleichwertig.“ Wähle die richtige Beurteilung.`, [opt('Stimmt. Beide Terme ergeben a² − 2ab + b².', true), opt('Stimmt nicht. (b − a)² ergibt b² − 2ab − a².', false, BV), opt('Stimmt nicht. Beim Vertauschen ändert sich das Vorzeichen des Ergebnisses.', false, 'vorzeichen-vergessen'), opt('Stimmt nur für a = b.', false)], H('E', 'Wende die zweite binomische Formel auf beide Terme an und vergleiche die Ergebnisse Glied für Glied.'), { nachweis: FREI('(b − a)² = b² − 2ab + a² = (a − b)²') }); },
    () => { const a = zz(2, 7); let b = zz(2, 7); if (b === a) b += 1; const aus = `(x + ${a})² + (x − ${b})²`;
      return term(`Im Heft: Multipliziere beide Quadrate aus und fasse dann zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, p2(2, 2 * a - 2 * b, a * a + b * b), X, [[p2(2, 2 * a - 2 * b, a * a - b * b), BV], [`2x² + ${a * a + b * b}`, MG], [p2(2, 2 * a + 2 * b, a * a + b * b), 'vorzeichen-vergessen']], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 6), a = zz(2, 7);
      return luecken(Z('Ergänze die fehlenden Zahlen. Alle Zahlen sind positiv.', `({{a}}x − ${a})² = ${p * p}x² − {{b}}x + ${a * a}`), { a: lk(p, [[p * p, VQ]]), b: lk(2 * p * a, [[p * a, MH]]) }, H('E', 'Die Vorzahl von x² ist das Quadrat der gesuchten Vorzahl. Das mittlere Glied ist 2ab.'), { nachweis: LUECKEN }); },
  ]);

  // ================= B2: dritte binomische Formel, Formel erkennen =================
  const h3F = H('F', 'Dritte binomische Formel: Die Klammern sind gleich bis auf das Rechenzeichen. Dann bleibt x² minus Zahl mal Zahl.', ['(x + 2) · (x − 2) = x² − 4.', '(x + 10) · (x − 10) = x² − 100.'], 'Schau in die Tabelle: Vergleiche die beiden Zeilen. Das Produkt ist immer um dieselbe Zahl kleiner als x².');
  S(B2, 'F', [
    () => { const a = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer.', `(x + ${a}) · (x − ${a}) = x² − {{a}}`), { a: lk(a * a, [[2 * a, 'quadrat-verdoppelt'], [a, MH]]) }, h3F, { daten: D3(a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), xs = [a, a + 1, a + 2, 10], tt = `(x + ${a}) · (x − ${a})`;
      return wtab(Z(`Berechne die Werte von ${tt}.`, 'Rechne erst beide Klammern aus.'), 'x', tt, xs, (x) => (x + a) * (x - a), [1, 2, 3], H('F', 'Rechne erst beide Klammern aus. Nimm die Ergebnisse dann mal.', ['Für x = 7 sind die Klammern 9 und 5. Das Produkt ist 9 · 5 = 45.', 'Für x = 10 sind die Klammern 11 und 9. Das Produkt ist 11 · 9 = 99.'], 'Setze die Zahl für x ein. Rechne die erste Klammer aus, dann die zweite. Nimm beide mal.'), {}, [], (x) => [[x * x + a * a, BV], [(x - a) ** 2, FV]]); },
    () => { const a = zz(2, 9), aus = `(x + ${a}) · (x − ${a})`;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, `x² − ${a * a}`, [[`x² + ${a * a}`, BV], [p2(1, -2 * a, a * a), FV]], h3F, { daten: D3(a) }, { fertig: true }); },
    () => { const a = zz(2, 9), art = zz(0, 1), aus = art ? `(x + ${a}) · (x + ${a})` : `(x + ${a})²`;
      return auswahl(Z('Wähle die passende binomische Formel.', aus), [opt('Erste Formel: Zweimal dieselbe Klammer mit Plus.', true), opt('Zweite Formel: Zweimal dieselbe Klammer mit Minus.', false, FV), opt('Dritte Formel: Eine Klammer mit Plus und eine mit Minus.', false, FV)], H('F', 'Schau auf die Rechenzeichen in den Klammern. Daran erkennst du die Formel.', ['(x + 5) · (x + 5): zweimal Plus, also die erste Formel.', '(x + 1) · (x − 1): einmal Plus und einmal Minus, also die dritte Formel.'], 'Vergleiche die beiden Klammern. Prüfe dann die Rechenzeichen.'), { bild: QF(a), nachweis: FREI('zweimal dieselbe Klammer mit Plus') }); },
    () => { const a = zz(1, 5);
      return luecken(Z('Schreibe ohne Klammer.', `(2x + ${a}) · (2x − ${a}) = {{a}}x² − {{b}}`), { a: lk(4, [[2, VQ]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']].filter(([w]) => w !== a * a)) }, H('F', 'Dritte binomische Formel: Es bleibt das erste Glied mal sich selbst minus die Zahl mal sich selbst.', ['(2x + 2) · (2x − 2) = 4x² − 4.', '(3x + 10) · (3x − 10) = 9x² − 100.'], 'Schau in die Tabelle: Das Produkt ist immer um dieselbe Zahl kleiner als die zweite Zeile.'), { daten: D3(a, 2), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), k = kind(), von = `(x + ${a}) · (x − ${a})`, falsch = `x² + ${a * a}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `x² − ${a * a}`, BV, [[p2(1, -2 * a, a * a), FV]], h3F, { daten: D3(a) }); },
  ]);
  const h3G = H('G', 'Dritte Formel: (a + b) · (a − b) = a² − b². Die mittleren Glieder heben sich auf.', ['(x + 5) · (x − 5) = x² − 25.', '(x + 10) · (x − 10) = x² − 100.'], 'Prüfe erst: Sind die Klammern gleich bis auf das Rechenzeichen? Dann rechne a² minus b².');
  S(B2, 'G', [
    () => { const a = zz(2, 12), aus = `(x + ${a}) · (x − ${a})`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), `x² − ${a * a}`, X, [[`x² + ${a * a}`, BV], [p2(1, -2 * a, a * a), FV], [p2(1, 2 * a, -a * a), FV], [`x² − ${2 * a}`, 'quadrat-verdoppelt']], h3G, { hoch: 2, daten: D3(a), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 12), aus = `(${a} + x) · (${a} − x)`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), `${a * a} − x²`, X, [[`x² − ${a * a}`, 'angaben-vertauscht'], [`${a * a} + x²`, BV], [`${a * a} − ${2 * a}x + x²`, FV]], h3G, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9);
      return zuordnen(Z('Ordne jedem Produkt den passenden Term zu.'), [[`(x + ${a})²`, p2(1, 2 * a, a * a)], [`(x − ${a})²`, p2(1, -2 * a, a * a)], [`(x + ${a}) · (x − ${a})`, `x² − ${a * a}`]], H('G', 'Schau auf die Rechenzeichen in den Klammern: zweimal Plus, zweimal Minus oder gemischt.', ['(x + 5)² hat ein mittleres Glied mit Plus. (x + 5) · (x − 5) hat kein mittleres Glied.', '(x − 1)² hat ein mittleres Glied mit Minus. (x + 1) · (x − 1) hat kein mittleres Glied.'], 'Entscheide bei jedem Produkt zuerst, welche Formel passt. Suche dann den Term.'), { nachweis: [{ art: 'paare' }] }); },
    () => { const a = zz(1, 7), p = zz(2, 3), aus = `(${p}x + ${a}) · (${p}x − ${a})`;
      return term(Z('Multipliziere mit der binomischen Formel aus.', aus), `${p * p}x² − ${a * a}`, X, [[`${p}x² − ${a * a}`, VQ], [`${p * p}x² + ${a * a}`, BV], [p2(p * p, -2 * p * a, a * a), FV]], h3G, { hoch: 2, daten: D3(a, p), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `(x − ${a}) · (x − ${a})`;
      return auswahl(Z('Wähle die passende binomische Formel.', aus), [opt('Zweite Formel: (a − b)² = a² − 2ab + b²', true), opt('Erste Formel: (a + b)² = a² + 2ab + b²', false, FV), opt('Dritte Formel: (a + b) · (a − b) = a² − b²', false, FV)], H('G', 'Schau auf die Rechenzeichen in den Klammern. Zweimal dieselbe Klammer ist ein Quadrat.', ['(x − 5) · (x − 5) ist (x − 5)². Das ist die zweite Formel.', '(x + 1) · (x − 1) hat Plus und Minus. Das ist die dritte Formel.'], 'Vergleiche die beiden Klammern. Sind sie genau gleich oder nur fast gleich?'), { nachweis: FREI('zweimal dieselbe Klammer mit Minus: zweite Formel') }); },
    () => { const a = zz(2, 9), k = kind(), von = `(x + ${a}) · (x − ${a})`, falsch = p2(1, -2 * a, a * a);
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `x² − ${a * a}`, FV, [[`x² + ${a * a}`, BV], [p2(1, 2 * a, -a * a), FV]], h3G, { daten: D3(a) }); },
  ]);
  const h3M = H('M', 'Dritte Formel: (a + b) · (a − b) = a² − b². Quadriere beide Glieder vollständig, auch die Vorzahl.', null, 'Schreibe a und b auf. Prüfe, ob die Klammern sich nur im Rechenzeichen unterscheiden. Rechne dann a² − b².');
  S(B2, 'M', [
    () => { const p = zz(2, 6), a = zz(1, 9), aus = `(${p}x + ${a}) · (${p}x − ${a})`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, `${p * p}x² − ${a * a}`, X, [[`${p}x² − ${a * a}`, VQ], [`${p * p}x² + ${a * a}`, BV], [p2(p * p, -2 * p * a, a * a), FV]], h3M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 5), q = zz(2, 5), aus = `(${p}a − ${q}b) · (${p}a + ${q}b)`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, t(p * p, 'a²', -q * q, 'b²'), AB, [[t(p, 'a²', -q, 'b²'), VQ], [t(p * p, 'a²', q * q, 'b²'), BV], [t(p * p, 'a²', -2 * p * q, 'ab', q * q, 'b²'), FV]], h3M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), zu = `(${a} − x) · (x + ${a})`;
      return gw(`Wähle den Term, der zu ${zu} gleichwertig ist.`, zu, `${a * a} − x²`, [[`x² − ${a * a}`, 'angaben-vertauscht'], [`${a * a} + x²`, BV], [`${a * a} − ${2 * a}x + x²`, FV]], H('M', 'Ordne die Glieder in den Klammern so, dass beide mit derselben Zahl beginnen.', null, 'Schreibe x + a als a + x. Lies dann a und b der dritten Formel ab.')); },
    () => { const h = zz(0, 3) + 0.5, aus = `(x + ${k2(h)}) · (x − ${k2(h)})`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, t(1, 'x²', -h * h, ''), X, [[t(1, 'x²', h * h, ''), BV], [t(1, 'x²', -2 * h, ''), 'quadrat-verdoppelt'], [t(1, 'x²', -2 * h, 'x', h * h, ''), FV]], h3M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 7); let b = zz(2, 7); if (b === a) b += 1; const aus = `(x + ${a})² + (x + ${b}) · (x − ${b})`;
      return term(`Im Heft: Notiere zu jedem Produkt die passende binomische Formel und vereinfache: ${aus}. Gib das Ergebnis hier als Term ein.`, p2(2, 2 * a, a * a - b * b), X, [[p2(2, 2 * a, a * a + b * b), BV], [t(2, 'x²', a * a - b * b, ''), MG]], h3M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), k = kind();
      return auswahl(`${k} fragt: „Warum hat (x + ${a}) · (x − ${a}) kein Glied mit x?“ Wähle die richtige Begründung.`, [opt(`Beim Ausmultiplizieren entstehen −${a}x und +${a}x. Diese Glieder heben sich auf.`, true), opt('Bei der dritten Formel wird nur erstes mal erstes und zweites mal zweites gerechnet.', false, 'summen-teilprodukt-vergessen'), opt(`Die Glieder ${a}x und ${a}x ergeben zusammen ${2 * a}x und werden weggelassen.`, false, FV), opt('Plus mal Minus ergibt null.', false, 'minus-mal-minus')], H('M', 'Multipliziere das Produkt Glied für Glied aus und schreibe alle vier Teilprodukte auf.', null, 'Schau auf die beiden mittleren Teilprodukte und ihre Vorzeichen.'), { nachweis: FREI(`x² − ${a}x + ${a}x − ${a * a} = x² − ${a * a}`) }); },
  ]);
  const h3E = H('E', 'Prüfe zuerst, ob sich die Faktoren nur in einem Vorzeichen unterscheiden. Manchmal musst du Glieder umordnen oder −1 ausklammern, damit du die Formel erkennst.');
  S(B2, 'E', [
    () => { const a = zz(2, 9), aus = `(1⁄2x + ${a}) · (1⁄2x − ${a})`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, `1⁄4x² − ${a * a}`, X, [[`1⁄2x² − ${a * a}`, VQ], [`1⁄4x² + ${a * a}`, BV], [`1⁄4x² − ${a}x + ${a * a}`, FV]], h3E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), aus = `(−x + ${a}) · (−x − ${a})`;
      return term(`Multipliziere mit der binomischen Formel aus: ${aus}`, `x² − ${a * a}`, X, [[`−x² − ${a * a}`, 'minus-mal-minus'], [`x² + ${a * a}`, BV], [`${a * a} − x²`, 'angaben-vertauscht']], h3E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 7), b = zz(2, 6), aus = `(x + ${a}) · (x − ${a}) − (x − ${b})²`;
      return term(`Im Heft: Multipliziere beide Produkte aus, setze das zweite in eine Klammer und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, t(2 * b, 'x', -(a * a + b * b), ''), X, [[t(-2 * b, 'x', b * b - a * a, ''), 'minusklammer-halb'], [t(2 * b, 'x', b * b - a * a, ''), 'minusklammer-halb'], [t(-(a * a + b * b), ''), MG]], h3E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 7), b = a + 1;
      return auswahl('Bei drei der Produkte passt eine binomische Formel. Wähle das Produkt, bei dem keine binomische Formel passt.', [opt(`(x + ${a}) · (x − ${b})`, true), opt(`(x + ${a}) · (${a} + x)`, false, FV), opt(`(${a} − x) · (${a} + x)`, false, FV), opt(`(x − ${b}) · (x − ${b})`, false, FV)], H('E', 'Eine binomische Formel passt nur, wenn beide Faktoren aus denselben zwei Gliedern bestehen. Die Reihenfolge der Glieder darf verschieden sein.'), { nachweis: FREI(`${a} und ${b} sind verschieden`) }); },
    () => { const a = zz(2, 9), aus = `(x + ${a})² − (x + ${a}) · (x − ${a})`;
      return term(`Vereinfache so weit wie möglich: ${aus}`, t(2 * a, 'x', 2 * a * a, ''), X, [[t(2 * a, 'x'), 'minusklammer-halb'], [t(2 * a * a, ''), MG], [t(2 * a, 'x', -2 * a * a, ''), BV]], h3E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 6), a = zz(2, 9);
      return luecken(Z('Ergänze die fehlenden Zahlen. Alle Zahlen sind positiv.', `({{a}}x + ${a}) · ({{b}}x − ${a}) = ${p * p}x² − {{c}}`), { a: lk(p, [[p * p, VQ]]), b: lk(p, [[p * p, VQ]]), c: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, H('E', 'Bei der dritten Formel stehen in beiden Klammern dieselben Glieder. Die Vorzahl von x² ist ein Quadrat.'), { nachweis: LUECKEN }); },
  ]);
}

export function binomRechteck8() {
  // ================= R1: binomische Formeln am Rechteck =================
  const hF = H('F', 'Das Quadrat mit der Seite x + 3 besteht aus vier Feldern. Jedes Feld ist Höhe mal Breite.', ['Seite x + 1: Die Felder sind x², x, x und 1.', 'Seite x + 10: Die Felder sind x², 10x, 10x und 100.'], 'Schau ins Bild: Rechne für jedes Feld Höhe mal Breite. Zwei Felder sind gleich groß.');
  S(R1, 'F', [
    () => { const a = zz(2, 9);
      return luecken(Z(`Das Quadrat hat die Seitenlänge x + ${a}.`, 'Ergänze die Flächeninhalte der Felder.', 'Feld oben rechts: {{a}}x', 'Feld unten links: {{b}}x', 'Feld unten rechts: {{c}}'), { a: lk(a, [[2 * a, 'quadrat-verdoppelt']]), b: lk(a, [[2 * a, 'quadrat-verdoppelt']]), c: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, hF, { bild: TF(['x', a], ['x', a], [['x²', '?'], ['?', '?']]), nachweis: FREI(`Felder ${a}x, ${a}x und ${a * a}`) }); },
    () => { const a = zz(2, 9);
      return luecken(Z('Fasse die vier Felder zusammen.', `(x + ${a})² = x² + ${a}x + ${a}x + ${a * a} = x² + {{a}}x + ${a * a}`), { a: lk(2 * a, [[a, MH], [a * a, '1x1-addiert']]) }, hF, { bild: QFV(a), nachweis: LUECKEN }); },
    () => { const a = zz(3, 9);
      return gw(Z('Wähle den Term für den Flächeninhalt des ganzen Quadrats.'), 'bild', p2(1, 2 * a, a * a), [[`x² + ${a * a}`, MG], [t(4, 'x', 4 * a, ''), 'umfang-flaeche-verwechselt']], hF, { bild: QFV(a) }, { fertig: true }); },
    () => { const a = zz(2, 9);
      return luecken(Z('Zwei Felder im Quadrat sind gleich groß.', 'Rechne beide zusammen.', `${a}x + ${a}x = {{a}}x`), { a: lk(2 * a, [[a * a, '1x1-addiert'], [a, MH]]) }, hF, { bild: QFV(a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return luecken(Z(`Das Quadrat hat die Seitenlänge 10 + ${a}.`, 'Berechne den Flächeninhalt mit den vier Feldern.', `(10 + ${a})² = 100 + {{a}} + {{b}} + {{c}} = {{d}}`), { a: lk(10 * a, [[10 + a, '1x1-addiert']]), b: lk(10 * a, [[10 + a, '1x1-addiert']]), c: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]), d: lk((10 + a) ** 2, [[100 + a * a, MG], [100 + 10 * a + a * a, MH]]) }, H('F', 'Auch mit Zahlen hat das Quadrat vier Felder. Rechne jedes Feld aus und zähle alle zusammen.', ['(10 + 1)² = 100 + 10 + 10 + 1 = 121.', '(20 + 1)² = 400 + 20 + 20 + 1 = 441.'], 'Schau ins Bild: Rechne für jedes Feld Höhe mal Breite. Addiere dann alle vier Zahlen.'), { bild: TF(['10', a], ['10', a], [['100', '?'], ['?', '?']]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), k = kind();
      return auswahl(Z(`${k} sagt: Das ganze Quadrat ist so groß wie x² und ${a * a} zusammen.`, 'Beurteile die Aussage.'), [opt(`Stimmt nicht. Es fehlen zwei Felder mit je ${a}x.`, true), opt('Stimmt.', false, MG), opt(`Stimmt nicht. Es fehlt ein Feld mit ${a}x.`, false, MH)], hF, { bild: QFV(a), nachweis: FREI(`(x + ${a})² = x² + ${2 * a}x + ${a * a}`) }); },
  ]);
  const hG = H('G', 'Das Quadrat mit der Seite a + b hat vier Teilflächen: a², b² und zweimal ab.', ['Seite x + 5: Die Teilflächen sind x², 5x, 5x und 25.', 'Seite x + 10: Die Teilflächen sind x², 10x, 10x und 100.'], 'Schreibe in jedes Feld seinen Flächeninhalt. Addiere dann alle Teilflächen.');
  S(R1, 'G', [
    () => { const a = zz(2, 9);
      return luecken(Z('Das Quadrat hat vier Teilflächen.', 'Ergänze die Rechnung.', `(x + ${a})² = x² + {{a}} · ${a}x + {{b}}`), { a: lk(2, [[1, MH]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, hG, { bild: QF(a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6);
      return luecken(Z('Das große Quadrat hat die Seitenlänge x.', `Das Feld oben links hat die Seitenlänge x − ${a}.`, 'Ergänze seinen Flächeninhalt.', `(x − ${a})² = x² − {{a}}x + {{b}}`), { a: lk(2 * a, [[a, MH]]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, H('G', 'Vom großen Quadrat x² gehen zwei Streifen weg. Das kleine Quadrat in der Ecke wurde dabei doppelt abgezogen.', ['(x − 1)² = x² − 2x + 1.', '(x − 10)² = x² − 20x + 100.'], 'Ziehe von x² zweimal den Streifen ab. Addiere dann das kleine Quadrat einmal wieder.'), { bild: TF([`x − ${a}`, a], [`x − ${a}`, a], [['?', `${a}x − ${a * a}`], [`${a}x − ${a * a}`, `${a * a}`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), aus = `(x + ${a}) · (x − ${a})`;
      return term(Z(`Ein Rechteck ist x + ${a} lang und x − ${a} breit.`, 'Gib den Flächeninhalt an.', 'Schreibe den Term ohne Klammer.'), `x² − ${a * a}`, X, [[`x² + ${a * a}`, BV], [t(4, 'x'), 'umfang-flaeche-verwechselt'], [p2(1, -2 * a, a * a), FV]], H('G', 'Flächeninhalt ist Länge mal Breite. Hier passt die dritte binomische Formel.', ['(x + 5) · (x − 5) = x² − 25.', '(x + 10) · (x − 10) = x² − 100.'], 'Schreibe erst das Produkt mit beiden Klammern auf. Wende dann die Formel an.'), { hoch: 2, bild: RECHTECK(`x + ${a}`, `x − ${a}`), nachweis: AUS(aus, true) }); },
    () => { const a = zz(1, 9);
      return luecken(Z(`Das Quadrat hat die Seitenlänge 20 + ${a}.`, 'Berechne den Flächeninhalt mit den Teilflächen.', `(20 + ${a})² = 400 + 2 · {{a}} + {{b}} = {{c}}`), { a: lk(20 * a, [[20 + a, '1x1-addiert']]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']].filter(([w]) => w !== a * a)), c: lk((20 + a) ** 2, [[400 + a * a, MG], [400 + 20 * a + a * a, MH]]) }, H('G', 'Auch mit Zahlen hat das Quadrat vier Teilflächen. Zwei davon sind gleich groß.', ['(20 + 1)² = 400 + 2 · 20 + 1 = 441.', '(10 + 2)² = 100 + 2 · 20 + 4 = 144.'], 'Rechne erst eine der beiden gleichen Teilflächen aus. Nimm sie mal 2 und addiere alles.'), { bild: TF(['20', a], ['20', a]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return auswahl(Z('Wähle die binomische Formel zum Bild.'), [opt('Erste Formel: (a + b)² = a² + 2ab + b²', true), opt('Zweite Formel: (a − b)² = a² − 2ab + b²', false, FV), opt('Dritte Formel: (a + b) · (a − b) = a² − b²', false, FV)], hG, { bild: QFV(a), nachweis: FREI('Quadrat mit der Seite x + Zahl: erste Formel') }); },
    () => { const a = zz(2, 9);
      return auswahl(Z(`Begründe am Bild: (x + ${a})² ist nicht x² + ${a * a}.`, 'Wähle die passende Begründung.'), [opt(`Es fehlen die beiden Felder mit je ${a}x.`, true), opt(`Es fehlt ein Feld mit ${a}x.`, false, MH), opt('Das Bild zeigt nur ein Beispiel.', false)], hG, { bild: QF(a), nachweis: FREI(`(x + ${a})² = x² + ${2 * a}x + ${a * a}`) }); },
  ]);
  const hM = H('M', 'Ein Beweis am Bild gilt für alle Seitenlängen: Die ganze Fläche ist die Summe der Teilflächen.', null, 'Beschrifte jede Teilfläche mit ihrem Flächeninhalt. Vergleiche die Summe mit der Formel.');
  S(R1, 'M', [
    () => term('Das Quadrat hat die Seitenlänge a + b. Gib den Flächeninhalt als Summe der Teilflächen an und fasse zusammen.', 'a² + 2ab + b²', AB, [['a² + b²', MG], ['a² + ab + b²', MH], ['4a + 4b', 'umfang-flaeche-verwechselt']], hM, { hoch: 2, bild: TF(['a', 'b'], ['a', 'b']), nachweis: [{ art: 'term', aus: 'bild' }] }),
    () => { const a = zz(2, 7), aus = `(x − ${a})²`;
      return term(`Das große Quadrat hat die Seitenlänge x. Gib den Flächeninhalt des Feldes mit dem Fragezeichen ohne Klammer an.`, p2(1, -2 * a, a * a), X, [[p2(1, -2 * a, -a * a), BV], [`x² − ${a * a}`, MG], [p2(1, -a, a * a), MH]], H('M', 'Das Feld ist ein Quadrat mit der Seitenlänge x minus Streifenbreite. Vom großen Quadrat gehen zwei Streifen weg, die sich in der Ecke überlappen.', null, 'Ziehe von x² beide Streifen ab. Das kleine Eckquadrat hast du dann doppelt abgezogen: Addiere es einmal.'), { hoch: 2, bild: TF([`x − ${a}`, a], [`x − ${a}`, a], [['?', `${a}x − ${a * a}`], [`${a}x − ${a * a}`, `${a * a}`]]), nachweis: AUS(aus, true) }); },
    () => { const a = zz(2, 7);
      return luecken(Z('Das Feld oben links entsteht, wenn du vom großen Quadrat x² die drei anderen Felder abziehst. Ergänze.', `(x − ${a})² = x² − 2 · {{a}} · (x − ${a}) − {{b}}`), { a: lk(a, [[2 * a, 'quadrat-verdoppelt']]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']]) }, hM, { bild: TF([`x − ${a}`, a], [`x − ${a}`, a], [['?', `${a}x − ${a * a}`], [`${a}x − ${a * a}`, `${a * a}`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9);
      return zahl(`Ein Quadrat hat die Seitenlänge x. Eine Seite wird um ${a} verlängert, die andere um ${a} verkürzt. Bestimme, um wie viel der Flächeninhalt kleiner wird.`, a * a, [{ wert: 2 * a, fehlvorstellung: 'quadrat-verdoppelt' }, { wert: 0, fehlvorstellung: 'umfang-flaeche-verwechselt' }], H('M', 'Der neue Flächeninhalt ist (x + a) · (x − a). Vergleiche ihn mit x².', null, 'Wende die dritte binomische Formel an. Lies ab, was von x² abgezogen wird.'), { nachweis: [`x² − (x + ${a}) · (x − ${a}) = ${a * a}`] }); },
    () => term('Im Heft: Zeichne ein Quadrat mit der Seitenlänge a + b und beschrifte die vier Teilflächen. Gib hier den Flächeninhalt als Summe ohne Klammer an.', 'a² + 2ab + b²', AB, [['a² + b²', MG], ['a² + ab + b²', MH]], hM, { hoch: 2, nachweis: AUS('(a + b)²', true) }),
    () => auswahl('Wähle die Begründung, die als Beweis für (a + b)² = a² + 2ab + b² gilt.', [opt('Das Quadrat mit der Seite a + b besteht aus den Teilflächen a², b² und zweimal ab. Das gilt für alle positiven Längen a und b.', true), opt('Für a = 1 und b = 2 stimmt die Formel, denn 9 = 1 + 4 + 4.', false), opt('(a + b)² ist dasselbe wie a² + b², und 2ab kommt als Rand dazu.', false, MG), opt('Die Formel wurde an vielen Zahlen ausprobiert und hat immer gestimmt.', false)], hM, { bild: TF(['a', 'b'], ['a', 'b'], [['a²', 'ab'], ['ab', 'b²']]), nachweis: FREI('Zerlegung in Teilflächen gilt für alle a und b') }),
  ]);
  const hE = H('E', 'Zerlege die Fläche in Teilflächen oder lege sie um. Ein Beweis muss für alle Längen gelten, nicht nur für ein Beispiel.');
  S(R1, 'E', [
    () => { const p = zz(2, 3);
      return term(`Das Quadrat hat die Seitenlänge ${p}a + b. Gib den Flächeninhalt als Summe ohne Klammer an und fasse zusammen.`, `${p * p}a² + ${2 * p}ab + b²`, AB, [[`${p * p}a² + b²`, MG], [`${p}a² + ${2 * p}ab + b²`, VQ], [`${p * p}a² + ${p}ab + b²`, MH]], hE, { hoch: 2, bild: TF([`${p}a`, 'b'], [`${p}a`, 'b']), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => term('Das Quadrat hat die Seitenlänge a + b + c. Gib den Flächeninhalt als Summe ohne Klammer an und fasse zusammen.', 'a² + b² + c² + 2ab + 2ac + 2bc', ABC, [['a² + b² + c²', MG], ['a² + b² + c² + ab + ac + bc', MH]], hE, { hoch: 2, bild: TF(['a', 'b', 'c'], ['a', 'b', 'c']), nachweis: [{ art: 'term', aus: 'bild' }] }),
    () => term('Aus einem Quadrat mit der Seitenlänge a wird in einer Ecke ein Quadrat mit der Seitenlänge b herausgeschnitten. Die Restfläche wird zu einem Rechteck umgelegt. Gib den Flächeninhalt des Rechtecks als Produkt an.', '(a + b) · (a − b)', AB, [['(a − b)²', FV], ['(a − b) · (a − b)', FV]], H('E', 'Die Restfläche ist a² − b². Schneide den schmalen Streifen ab und lege ihn an die lange Seite: Welche Seitenlängen hat das Rechteck?'), { form: 'faktorisiert', hoch: 2, bild: TF(['a − b', 'b'], ['a − b', 'b'], [['', ''], ['', 'b²']]), nachweis: AUS('a² − b²', true) }),
    () => auswahl('Die zweite binomische Formel soll an einem Quadrat mit der Seitenlänge a begründet werden, von dem zwei Streifen der Breite b abgezogen werden. Wähle die richtige Begründung.', [opt('Von a² werden zwei Streifen mit je ab abgezogen. Das Eckquadrat b² wurde dabei doppelt abgezogen und wird einmal wieder addiert.', true), opt('Von a² werden zwei Streifen mit je ab abgezogen. Das Eckquadrat b² wurde noch nicht abgezogen und wird zusätzlich abgezogen.', false, BV), opt('Von a² wird ein Streifen mit ab abgezogen und das Eckquadrat b² addiert.', false, MH), opt('Von a² wird nur das Eckquadrat b² abgezogen.', false, MG)], hE, { bild: TF(['a − b', 'b'], ['a − b', 'b']), nachweis: FREI('(a − b)² = a² − 2ab + b²') }),
    () => luecken(Z('Ergänze die Zahl.', '(a + b)² − (a − b)² = {{a}}ab'), { a: lk(4, [[2, MH], [0, 'minusklammer-halb']]) }, H('E', 'Wende auf beide Quadrate die passende Formel an. Achte auf das Minus vor der zweiten Klammer.'), { bild: TF(['a', 'b'], ['a', 'b'], [['a²', 'ab'], ['ab', 'b²']]), nachweis: LUECKEN }),
    () => { const a = zz(2, 9), aus = `(x + ${a})² − x²`;
      return term(`Ein Quadrat mit der Seitenlänge x wird auf jeder Seite um ${a} länger. Gib als Term an, um wie viel der Flächeninhalt wächst.`, t(2 * a, 'x', a * a, ''), X, [[`${a * a}`, MG], [t(a, 'x', a * a, ''), MH], [t(4 * a, ''), 'umfang-flaeche-verwechselt']], hE, { hoch: 2, bild: TF(['x', a], ['x', a]), nachweis: AUS(aus, true) }); },
  ]);
}
