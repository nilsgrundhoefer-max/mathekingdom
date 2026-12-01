// Aufgaben zu 7.3.3 „Produkte und Quotienten“ (Lernziele P1, P2) nach ADR 0061.
// P1: Produkte vereinfachen (3 · 4x, 3a · 4b, x · x). P2: Quotienten (12x : 4, 12ab : 4a) und gemischte Aufgaben.
// Grilling mit Nils (2026-11-30): F rechnet am Bild mit Malpunkt, G mit einer Variable und natürlichen Zahlen, x² gibt es ab M
// (eigene Taste), x³ nur auf E. Negative Faktoren und Dezimalzahlen ab M, Brüche als Vorzahlen nur auf E.
// Typische Fehler: addiert statt multipliziert (3 · 4x = 7x), x · x = 2x, beim Teilen die Variable verloren (12x : 4 = 3).

import { S, H, Z, zz, wahl, kind, luecken, term, lk, t, tm, gw, fehlersuche, LUECKEN, SB, SBR, RB, mehr } from './7-3-terme.mjs';

const P1 = '7.3.3-P1', P2 = '7.3.3-P2';
const X = ['x'], AB = ['a', 'b'], XY = ['x', 'y'];
const AUS = (aus, verdeckt) => [{ art: 'term', aus, ...(verdeckt ? { verdeckt: true } : {}) }];
const rechnung = (name, von, nach) => Z(`${name} rechnet: ${von} = ${nach}.`, 'Beurteile die Rechnung.');
const reihen = (n, je) => SBR(...Array.from({ length: n }, () => [null, mehr(je, 'x')]));

export function produkte() {
  // ================= P1: Produkte =================
  const hF = H('F', 'Rechne die Zahlen miteinander mal. Das x bleibt stehen.', ['2 · 3 · x ist 6 · x. Das sind 2 Reihen mit je 3 Stücken x.', '2 · 4 · x ist 8 · x. Das sind 2 Reihen mit je 4 Stücken x.'], 'Zähle im Bild die Reihen und die Stücke in einer Reihe. Rechne beide Zahlen mal.');
  S(P1, 'F', [
    () => { const a = zz(2, 9);
      return gw(Z(`Das Rechteck ist ${a} hoch und x breit.`, 'Wähle den Term für den Flächeninhalt.'), 'bild', `${a} · x`, [[`${a} + x`, '1x1-addiert'], [`2 · x + ${2 * a}`, 'umfang-flaeche-verwechselt']], H('F', 'Der Flächeninhalt eines Rechtecks ist Höhe mal Breite.', ['Ein Rechteck ist 4 hoch und x breit. Sein Flächeninhalt ist 4 · x.', 'Ein Rechteck ist 10 hoch und x breit. Sein Flächeninhalt ist 10 · x.'], 'Schreibe die Höhe, das Zeichen · und die Breite.'), { bild: RB(a, ['x']) }); },
    () => { const a = zz(2, 5), b = zz(2, 3);
      return luecken(Z('Rechne die Zahlen aus.', `${a} · ${b} · x = {{a}} · x`), { a: lk(a * b, [[a + b, '1x1-addiert'], [Number(`${a}${b}`), 'term-aneinandergereiht']]) }, hF, { bild: reihen(b, a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3);
      return luecken(Z('Rechne die Zahlen aus.', `${a} · x · ${b} = {{a}} · x`), { a: lk(a * b, [[a + b, '1x1-addiert']]) }, H('F', 'Beim Malnehmen darfst du die Reihenfolge ändern. Rechne erst die Zahlen miteinander mal.', ['2 · x · 3 ist 6 · x.', '4 · x · 2 ist 8 · x.'], 'Stelle die Zahlen nach vorn. Rechne sie mal. Schreibe dann das x dahinter.'), { bild: reihen(b, a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), aus = `x · ${a} · ${b}`;
      if (a + b === a * b) return null;
      return gw(Z('Wähle den Term mit demselben Wert.', aus), aus, `${a * b} · x`, [[`${a + b} · x`, '1x1-addiert'], [`${a * b} + x`, 'term-aneinandergereiht']], hF, { bild: reihen(b, a) }); },
    () => { const a = zz(2, 4), b = zz(2, 3), k = kind();
      return luecken(Z('In einer Packung sind x Stifte.', `In einem Karton sind ${a} Packungen.`, `${k} kauft ${b} Kartons.`, 'Ergänze den Term für alle Stifte.', `${b} · ${a} · x = {{a}} · x`), { a: lk(a * b, [[a + b, '1x1-addiert']]) }, hF, { bild: reihen(b, a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), k = kind();
      if (a + b === a * b) return null;
      return fehlersuche(rechnung(k, `${b} · ${a} · x`, `${a + b} · x`), `${b} · ${a} · x`, `${a + b} · x`, `${a * b} · x`, '1x1-addiert', [[`${b}${a} · x`, 'term-aneinandergereiht']], hF, { bild: reihen(b, a) }); },
  ]);
  const hG = H('G', 'Rechne die Zahlen miteinander mal. Die Variable bleibt stehen.', ['3 · 2x = 6x, denn 3 · 2 = 6.', '5 · 2x = 10x, denn 5 · 2 = 10.'], 'Schreibe den Term mit Malpunkten. Stelle die Zahlen nach vorn und rechne sie mal.');
  S(P1, 'G', [
    () => { const a = zz(2, 9), b = zz(2, 9), aus = `${a} · ${b}x`;
      return term(Z('Schreibe als ein Produkt.', aus), t(a * b, 'x'), X, [[t(a + b, 'x'), '1x1-addiert'], [`${a}${b}x`, 'term-aneinandergereiht']], hG, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 9);
      return luecken(Z('Rechne die Zahlen aus.', `${a}x · ${b} = {{a}}x`), { a: lk(a * b, [[a + b, '1x1-addiert']]) }, hG, { nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), b = zz(2, 6);
      return term(Z(`Das Rechteck ist ${a} hoch und ${b}x breit.`, 'Gib den Flächeninhalt als Term an.'), t(a * b, 'x'), X, [[t(a + b, 'x'), '1x1-addiert'], [t(2 * b, 'x', 2 * a, ''), 'umfang-flaeche-verwechselt']], H('G', 'Der Flächeninhalt eines Rechtecks ist Höhe mal Breite.', ['Ein Rechteck ist 2 hoch und 5x breit. Sein Flächeninhalt ist 2 · 5x = 10x.', 'Ein Rechteck ist 10 hoch und 7x breit. Sein Flächeninhalt ist 10 · 7x = 70x.'], 'Schreibe Höhe mal Breite. Rechne dann die Zahlen mal.'), { bild: RB(a, [`${b}x`]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const a = zz(2, 5), b = zz(2, 5), c = zz(2, 3), aus = `${a} · x · ${b} · ${c}`;
      return term(Z('Schreibe als ein Produkt.', aus), t(a * b * c, 'x'), X, [[t(a + b + c, 'x'), '1x1-addiert'], [t(a * b, 'x'), 'sach-schritt-vergessen']], hG, { bild: RB(a, [`${b * c}x`]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = wahl([6, 10, 12]), k = kind();
      return term(Z(`In einer Kiste sind ${b} Flaschen.`, 'Jede Flasche kostet x Euro.', `${k} kauft ${a} Kisten.`, 'Gib den Preis in Euro als ein Produkt an.'), t(a * b, 'x'), X, [[t(a + b, 'x'), '1x1-addiert'], [t(b, 'x'), 'sach-schritt-vergessen']], hG, { bild: RB(a, [`${b}x`]), nachweis: AUS(`${a} · ${b} · x`, true) }); },
    () => { const a = zz(3, 9), b = zz(3, 9), k = kind();
      return fehlersuche(rechnung(k, `${a}x · ${b}`, t(a * b, 'x')), `${a}x · ${b}`, t(a * b, 'x'), t(a * b, 'x'), null, [[t(a + b, 'x'), '1x1-addiert'], [`${a}x + ${b}`, 'term-ungleichartig']], hG); },
  ]);
  const hM = H('M', 'Multipliziere erst die Zahlen (mit Vorzeichen), dann die Variablen. Gleiche Variablen ergeben ein Quadrat: x · x = x².', null, 'Sortiere: Zahlen nach vorn, dann die Variablen in der Reihenfolge des Alphabets.');
  S(P1, 'M', [
    () => { const a = zz(2, 9), b = zz(2, 9), aus = `${a}a · ${b}b`;
      return term(`Vereinfache: ${aus}`, `${a * b}ab`, AB, [[`${a + b}ab`, '1x1-addiert'], [`${a * b}a + b`, 'term-ungleichartig']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 9), aus = `(−${a}a) · (−${b}b)`;
      return term(`Vereinfache: ${aus}`, `${a * b}ab`, AB, [[`−${a * b}ab`, 'minus-mal-minus'], [`−${a + b}ab`, '1x1-addiert']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 6), aus = `${a}x · ${b}x`;
      return term(`Vereinfache: ${aus}`, `${a * b}x²`, X, [[`${a * b}x`, 'quadrat-verdoppelt'], [`${a + b}x²`, '1x1-addiert'], [`${2 * a * b}x`, 'quadrat-verdoppelt']], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = wahl([0.5, 1.5, 2.5]), b = wahl([2, 4, 6]), aus = `${String(a).replace('.', ',')}x · ${b}y`;
      return term(`Vereinfache: ${aus}`, `${a * b}xy`, XY, [[`${String(a + b).replace('.', ',')}xy`, '1x1-addiert'], [`${a * b * 10}xy`, 'sach-schritt-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5);
      return term('Gib den Flächeninhalt des Rechtecks als Term an und vereinfache.', `${a * b}x²`, X, [[`${a * b}x`, 'quadrat-verdoppelt'], [t(2 * a + 2 * b, 'x'), 'umfang-flaeche-verwechselt'], [`${a + b}x²`, '1x1-addiert']], H('M', 'Der Flächeninhalt ist Höhe mal Breite. Aus x · x wird x².', null, 'Schreibe Höhe mal Breite. Multipliziere erst die Zahlen, dann x · x.'), { hoch: 2, bild: RB(`${a}x`, [`${b}x`]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const a = zz(2, 5), b = zz(2, 5), k = kind();
      return fehlersuche(`${k} rechnet: ${a}a · ${b}a = ${a * b}a. Beurteile die Umformung.`, `${a}a · ${b}a`, `${a * b}a`, `${a * b}a²`, 'quadrat-verdoppelt', [[`${a + b}a²`, '1x1-addiert'], [`${2 * a * b}a`, 'quadrat-verdoppelt']], hM); },
  ]);
  const hE = 'Multipliziere Zahlen und Vorzeichen zuerst. Zähle dann, wie oft jede Variable als Faktor vorkommt: x · x² = x³.';
  S(P1, 'E', [
    () => { const n = wahl([2, 3, 4]), z = n === 2 ? 1 : wahl([1, n - 1]), k = zz(2, 4), aus = `${z}⁄${n}a · ${n * k}b`;
      return term(`Vereinfache: ${aus}`, `${z * k}ab`, AB, [[`${n * k}ab`, 'sach-schritt-vergessen'], [`${z * n * k}ab`, 'begriffe-verwechselt']], H('E', 'Bruch mal ganze Zahl: Kürze vor dem Multiplizieren.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), aus = `${a}x · ${b}x²`;
      return term(`Vereinfache: ${aus}`, `${a * b}x³`, X, [[`${a * b}x²`, 'sach-schritt-vergessen'], [`${a + b}x³`, '1x1-addiert'], [`${3 * a * b}x`, 'quadrat-verdoppelt']], H('E', hE), { hoch: 3, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 5), aus = `(−${a}a) · ${b}b · (−a)`;
      return term(`Vereinfache: ${aus}`, `${a * b}a²b`, AB, [[`−${a * b}a²b`, 'minus-mal-minus'], [`${a * b}ab`, 'sach-schritt-vergessen'], [`${2 * a * b}ab`, 'quadrat-verdoppelt']], H('E', hE), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 5);
      return term(`Ergänze den fehlenden Faktor: ${a}a · ▢ = ${a * b}a²b`, `${b}ab`, AB, [[`${b}a²b`, 'sach-schritt-vergessen'], [`${a * b}ab`, 'sach-schritt-vergessen'], [`${b}b`, 'quadrat-verdoppelt']], H('E', 'Rechne rückwärts: Teile die Zahl und nimm von jeder Variable so viele Faktoren weg, wie im bekannten Faktor stehen.'), { nachweis: AUS(`${a * b}a²b : ${a}a`, true) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), p = a * b * 2;
      return gw(`Wähle alle Terme, die zu ${p}xy gleichwertig sind.`, `${p}xy`, [`${a}x · ${2 * b}y`, `${b}y · ${2 * a}x`, `(−${2 * a}x) · (−${b}y)`], [[`${p}x + y`, 'term-ungleichartig'], [`${p / 2}x · ${p / 2}y`, '1x1-addiert'], [`(−${a}x) · ${2 * b}y`, 'minus-mal-minus']], H('E', 'Multipliziere jeden Term aus: erst die Zahlen mit Vorzeichen, dann die Variablen.')); },
    () => { const f = zz(2, 3), h = zz(2, 5);
      return term(`Ein Quader ist x cm breit, ${f}-mal so lang wie breit und ${h} cm hoch. Gib das Volumen in Kubikzentimetern als Term an und vereinfache.`, `${f * h}x²`, X, [[`${f * h}x`, 'quadrat-verdoppelt'], [t(f + 1, 'x', h, ''), '1x1-addiert'], [`${h}x²`, 'sach-schritt-vergessen']], H('E', 'Das Volumen eines Quaders ist Länge mal Breite mal Höhe. Schreibe erst die Länge als Term.'), { hoch: 2, nachweis: AUS(`x · ${f}x · ${h}`, true) }); },
  ]);

  // ================= P2: Quotienten und gemischte Aufgaben =================
  const hQF = H('F', 'Teile die Zahl vor dem x. Das x bleibt stehen.', ['6 · x : 2 ist 3 · x. Die 6 Stücke x werden auf 2 Reihen verteilt.', '8 · x : 2 ist 4 · x. Die 8 Stücke x werden auf 2 Reihen verteilt.'], 'Schau ins Bild: In jeder Reihe liegen gleich viele Stücke x. Zähle die Stücke in einer Reihe.');
  S(P2, 'F', [
    () => { const a = zz(2, 4), b = zz(2, 3);
      return luecken(Z('Teile die Zahl vor dem x.', `${a * b} · x : ${b} = {{a}} · x`), { a: lk(a, [[a * b - b, 'div-falsche-rechenart']]) }, hQF, { bild: reihen(b, a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), aus = `${a * b} · x : ${b}`;
      if (a * b - b === a) return null;
      return gw(Z('Wähle den Term mit demselben Wert.', aus), aus, `${a} · x`, [[`${a * b - b} · x`, 'div-falsche-rechenart'], [String(a), 'variable-als-gegenstand']], hQF, { bild: reihen(b, a) }); },
    () => { const a = zz(2, 4), b = zz(2, 3);
      return luecken(Z(`${b === 2 ? 'Zwei' : 'Drei'} Kinder teilen ${a * b} · x Karten gerecht auf.`, 'Ergänze den Term für ein Kind.', `${a * b} · x : ${b} = {{a}} · x`), { a: lk(a, [[a * b - b, 'div-falsche-rechenart'], [a * b, 'sach-schritt-vergessen']]) }, hQF, { bild: reihen(b, a), nachweis: LUECKEN }); },
    () => { const a = zz(2, 3), b = wahl([2, 4, 6]), c = 2;
      return luecken(Z('Rechne Schritt für Schritt.', `${a} · x · ${b} : ${c} = {{a}} · x : ${c} = {{b}} · x`), { a: lk(a * b, [[a + b, '1x1-addiert']]), b: lk((a * b) / c, [[a * b - c, 'div-falsche-rechenart']]) }, H('F', 'Rechne von links nach rechts: erst mal, dann geteilt. Das x bleibt stehen.', ['2 · x · 3 : 2 ist 6 · x : 2. Das ist 3 · x.', '4 · x · 5 : 2 ist 20 · x : 2. Das ist 10 · x.'], 'Rechne zuerst die beiden Zahlen mal. Teile dann das Ergebnis.'), { bild: reihen(2, Math.min((a * b) / c, 9)), nachweis: LUECKEN }); },
    () => { const a = zz(2, 3), b = zz(2, 3);
      return luecken(Z(`Ein Seil ist ${a * b} · x Meter lang.`, `Es wird in ${b} gleich lange Teile geschnitten.`, 'Ergänze den Term für die Länge von einem Teil.', `${a * b} · x : ${b} = {{a}} · x`), { a: lk(a, [[a * b - b, 'div-falsche-rechenart']]) }, hQF, { bild: SB(mehr(a * b, 'x'), `${a * b} · x`), nachweis: LUECKEN }); },
    () => { const a = zz(3, 4), b = zz(2, 3), k = kind();
      return fehlersuche(rechnung(k, `${a * b} · x : ${b}`, `${a * b - b} · x`), `${a * b} · x : ${b}`, `${a * b - b} · x`, `${a} · x`, 'div-falsche-rechenart', [[String(a), 'variable-als-gegenstand']], hQF, { bild: reihen(b, a) }); },
  ]);
  const hQG = H('G', 'Teile die Zahl vor der Variable. Die Variable bleibt stehen.', ['12x : 4 = 3x, denn 12 : 4 = 3.', '20x : 4 = 5x, denn 20 : 4 = 5.'], 'Schau nur auf die Zahlen und rechne die Geteiltaufgabe. Schreibe die Variable wieder dahinter.');
  S(P2, 'G', [
    () => { const a = zz(2, 9), b = zz(2, 9), aus = `${a * b}x : ${b}`;
      return term(Z('Schreibe den Quotienten kürzer.', aus), t(a, 'x'), X, [[t(a * b - b, 'x'), 'div-falsche-rechenart'], [String(a), 'variable-als-gegenstand']], hQG, { bild: a <= 4 && b <= 3 ? reihen(b, a) : null, nachweis: AUS(aus) }); },
    () => { const c = zz(2, 5), a = c * zz(1, 3), b = zz(2, 5);
      return luecken(Z('Rechne Schritt für Schritt.', `${a}x · ${b} : ${c} = {{a}}x : ${c} = {{b}}x`), { a: lk(a * b, [[a + b, '1x1-addiert']]), b: lk((a * b) / c, [[a * b - c, 'div-falsche-rechenart']]) }, H('G', 'Rechne von links nach rechts: erst mal, dann geteilt. Die Variable bleibt stehen.', ['2x · 6 : 3 = 12x : 3 = 4x.', '5x · 4 : 2 = 20x : 2 = 10x.'], 'Rechne zuerst das Produkt aus. Teile dann die Zahl vor der Variable.'), { bild: RB(b, [`${a}x`]), nachweis: LUECKEN }); },
    () => { const c = zz(2, 4), a = zz(2, 5), b = c * zz(1, 3), aus = `${a} · ${b}x : ${c}`;
      return term(Z('Schreibe den Term so kurz wie möglich.', aus), t((a * b) / c, 'x'), X, [[t(a * b, 'x'), 'sach-schritt-vergessen'], [t(a + b - c, 'x'), '1x1-addiert']], hQG, { bild: RB(a, [`${b}x`]), nachweis: AUS(aus) }); },
    () => { const n = zz(3, 5), a = zz(2, 9);
      return term(Z(`${['Drei', 'Vier', 'Fünf'][n - 3]} Freunde teilen ${n * a}x Euro gerecht auf.`, 'Gib den Anteil von einem Freund als Term an.'), t(a, 'x'), X, [[t(n * a - n, 'x'), 'div-falsche-rechenart'], [String(a), 'variable-als-gegenstand'], [t(n * a * n, 'x'), 'div-falsche-rechenart']], hQG, { bild: SB(mehr(n, `${a}x`), `${n * a}x`), nachweis: AUS(`${n * a}x : ${n}`, true) }); },
    () => { const c = zz(2, 5), q = zz(2, 4), b = zz(2, 3), aus = `${c * q}x : ${c} · ${b}`;
      if (q % b !== 0 || q / b === q * b) return null;
      return gw(Z('Wähle den Term mit demselben Wert.', aus), aus, t(q * b, 'x'), [[t(q / b, 'x'), 'klammer-falsch-gesetzt'], [t(q, 'x'), 'sach-schritt-vergessen']], H('G', 'Mal und geteilt rechnest du von links nach rechts.', ['12x : 3 · 2 = 4x · 2 = 8x.', '30x : 5 · 2 = 6x · 2 = 12x.'], 'Rechne erst die Geteiltaufgabe. Nimm das Ergebnis dann mal.')); },
    () => { const a = zz(2, 9), b = zz(2, 9), k = kind();
      return fehlersuche(rechnung(k, `${a * b}x : ${b}`, String(a)), `${a * b}x : ${b}`, String(a), t(a, 'x'), 'variable-als-gegenstand', [[t(a * b - b, 'x'), 'div-falsche-rechenart']], hQG); },
  ]);
  const hQM = H('M', 'Teile erst die Zahlen (mit Vorzeichen). Jede Variable im Teiler hebt dieselbe Variable im ersten Term auf.', null, 'Schreibe den ersten Term mit Malpunkten. Streiche, was im Teiler vorkommt, und teile die Zahlen.');
  S(P2, 'M', [
    () => { const a = zz(2, 9), b = zz(2, 6), aus = `${a * b}ab : (${b}a)`;
      return term(`Vereinfache: ${aus}`, `${a}b`, AB, [[`${a}ab`, 'sach-schritt-vergessen'], [`${a * b - b}b`, 'div-falsche-rechenart'], [`${a}a`, 'angaben-vertauscht']], hQM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 6), aus = `(−${a * b}xy) : (−${b}x)`;
      return term(`Vereinfache: ${aus}`, `${a}y`, XY, [[`−${a}y`, 'vorzeichen-division'], [`${a}xy`, 'sach-schritt-vergessen'], [`${a}x`, 'angaben-vertauscht']], hQM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 6), aus = `${a * b}x² : (${b}x)`;
      return term(`Vereinfache: ${aus}`, t(a, 'x'), X, [[`${a}x²`, 'sach-schritt-vergessen'], [String(a), 'variable-als-gegenstand'], [t(a * b - b, 'x'), 'div-falsche-rechenart']], H('M', 'x² ist x · x. Beim Teilen durch x bleibt ein x übrig.', null, 'Schreibe x² als x · x. Streiche ein x und teile die Zahlen.'), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const c = wahl([2, 4]), a = zz(2, 5), b = c * zz(1, 3), aus = `${a}a · ${b}b : ${c}`;
      return term(`Vereinfache: ${aus}`, `${(a * b) / c}ab`, AB, [[`${a * b}ab`, 'sach-schritt-vergessen'], [`${a + b - c}ab`, '1x1-addiert']], hQM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5);
      return term(`Ein Rechteck hat den Flächeninhalt ${a * b}ab und die Breite ${b}a. Gib die Länge als Term an.`, `${a}b`, AB, [[`${a}ab`, 'sach-schritt-vergessen'], [`${a * b * b}a²b`, 'div-falsche-rechenart'], [`${a * b - b}b`, 'div-falsche-rechenart']], H('M', 'Flächeninhalt geteilt durch Breite ergibt die Länge.', null, `Rechne ${a * b}ab : ${b}a. Teile erst die Zahlen, dann die Variablen.`), { nachweis: AUS(`${a * b}ab : ${b}a`, true) }); },
    () => { const a = zz(2, 9), b = zz(2, 6), k = kind();
      return fehlersuche(`${k} rechnet: ${a * b}xy : (${b}x) = ${a}xy. Beurteile die Umformung.`, `${a * b}xy : (${b}x)`, `${a}xy`, `${a}y`, 'sach-schritt-vergessen', [[`${a * b - b}y`, 'div-falsche-rechenart'], [`${a}x`, 'angaben-vertauscht']], hQM); },
  ]);
  S(P2, 'E', [
    () => { const n = wahl([2, 3, 4]), z = n === 2 ? 1 : wahl([1, n - 1]), m = 2, k = m * zz(1, 3), aus = `${z}⁄${n}x · ${n * k}y : ${m}`;
      return term(`Vereinfache: ${aus}`, `${(z * k) / m === 1 ? '' : (z * k) / m}xy`, XY, [[`${z * k}xy`, 'sach-schritt-vergessen'], [`${(n * k) / m}xy`, 'sach-schritt-vergessen']], H('E', 'Rechne von links nach rechts. Kürze den Bruch mit der ganzen Zahl, bevor du multiplizierst.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 6), aus = `(−${a * b}x²y) : (${b}xy)`;
      return term(`Vereinfache: ${aus}`, `−${a}x`, XY, [[`${a}x`, 'vorzeichen-division'], [`−${a}x²`, 'sach-schritt-vergessen'], [`−${a}xy`, 'sach-schritt-vergessen']], H('E', 'Schreibe x² als x · x. Jede Variable im Teiler hebt dieselbe Variable im ersten Term einmal auf.'), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 5), c = zz(2, 3), aus = `(${a * c}a · ${2 * b}b) : (${a}a · 2)`;
      return term(`Vereinfache: ${aus}`, `${c * b}b`, AB, [[`${c * b}ab`, 'sach-schritt-vergessen'], [`${2 * c * b}b`, 'sach-schritt-vergessen'], [`${c * b}a`, 'angaben-vertauscht']], H('E', 'Vereinfache erst beide Klammern zu je einem Produkt. Teile dann.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 6);
      return term(`Ergänze den fehlenden Term: ▢ : (${a}x) = ${b}xy`, `${a * b}x²y`, XY, [[`${a * b}xy`, 'quadrat-verdoppelt'], [`${b}y`, 'div-falsche-rechenart'], [`${a + b}x²y`, '1x1-addiert']], H('E', 'Die Umkehrung der Division ist die Multiplikation: Multipliziere das Ergebnis mit dem Teiler.'), { hoch: 2, nachweis: AUS(`${a}x · ${b}xy`, true) }); },
    () => { const a = zz(2, 6);
      return gw(`Wähle alle Terme, die zu ${a}x gleichwertig sind.`, `${a}x`, [`${2 * a}x² : (2x)`, `${a} · 4x : 4`, `(−${3 * a}x) : (−3)`], [[`${2 * a}x : (2x)`, 'variable-als-gegenstand'], [`${a * a}x : (${a}x)`, 'variable-als-gegenstand'], [`(−${2 * a}x) : 2`, 'vorzeichen-division']], H('E', 'Vereinfache jeden Term: erst die Zahlen mit Vorzeichen, dann die Variablen.')); },
    () => { const l = zz(2, 4), b = zz(2, 3), h = zz(2, 5);
      return term(`Ein Quader hat das Volumen ${l * b * h}a²b. Er ist ${l}a lang und ${b}a breit. Gib die Höhe als Term an.`, `${h}b`, AB, [[`${h}ab`, 'sach-schritt-vergessen'], [`${h}a²b`, 'sach-schritt-vergessen'], [`${l * b * h - l - b}b`, 'div-falsche-rechenart']], H('E', 'Volumen geteilt durch Grundfläche ergibt die Höhe. Berechne erst die Grundfläche als Term.'), { nachweis: AUS(`${l * b * h}a²b : (${l}a · ${b}a)`, true) }); },
  ]);
}
