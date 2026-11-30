// Aufgaben zu 7.3.4 „Klammern auflösen“ (Lernziele K1, K2) nach ADR 0061.
// K1: Plus- und Minusklammern auflösen. K2: Klammern auflösen und zusammenfassen.
// Grilling mit Nils (2026-11-30): F und G schreiben die Zwischenschritte als Lücken oder wählen aus, die Wörter Plusklammer, Minusklammer
// und auflösen gibt es ab G. M rechnet mit negativen Zahlen, mehreren Variablen und Dezimalzahlen, E mit verschachtelten Klammern und Brüchen.
// Auf M und E ist je eine von sechs Aufgaben eine Heftaufgabe (Rechenweg im Heft, Ergebnis im Dashboard).
// Typischer Fehler: Bei einer Minusklammer wechselt nur das erste Zeichen (10 − (x + 3) = 10 − x + 3).

import { S, H, Z, zz, kind, opt, auswahl, luecken, term, zuordnen, lk, t, tm, gw, fehlersuche, FREI, LUECKEN, SB, wegBild, mehr, weg } from './7-3-terme.mjs';
import { Er } from '../werkzeug.mjs';

const K1 = '7.3.4-K1', K2 = '7.3.4-K2';
const X = ['x'], AB = ['a', 'b'], XY = ['x', 'y'];
const AUS = (aus, verdeckt) => [{ art: 'term', aus, ...(verdeckt ? { verdeckt: true } : {}) }];
const rechnung = (name, von, nach) => Z(`${name} rechnet: ${von} = ${nach}.`, 'Beurteile die Rechnung.');
const k2 = (n) => String(n).replace('.', ',');

export function klammern() {
  // ================= K1: Klammern auflösen =================
  const hPlusF = H('F', 'Steht ein Plus vor der Klammer, darfst du die Klammer einfach weglassen.', ['2 + (x + 5) ist dasselbe wie 2 + x + 5.', '6 + (x + 1) ist dasselbe wie 6 + x + 1.'], 'Schreibe den Term noch einmal ab. Lass dabei nur die Klammer weg.');
  const hMinusF = H('F', 'Steht ein Minus vor der Klammer, wird alles in der Klammer weggenommen.', ['10 − (x + 3) ist dasselbe wie 10 − x − 3. Das x und die 3 werden weggenommen.', '15 − (x + 4) ist dasselbe wie 15 − x − 4. Das x und die 4 werden weggenommen.'], 'Schau ins Bild: Jedes Stück mit Strich wird weggenommen. Vor jedem dieser Stücke steht ein Minus.');
  S(K1, 'F', [
    () => { const a = zz(2, 9), b = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer.', `${a} + (x + ${b}) = ${a} + x + {{a}}`), { a: lk(b, [[a + b, 'sach-schritt-vergessen']]) }, hPlusF, { bild: SB([a, 'x', b]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9), aus = `${a} · x + (${b} · x + ${c})`;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, `${a} · x + ${b} · x + ${c}`, [[`${a} · x − ${b} · x − ${c}`, 'add-subtrahiert'], [`${a} · x + ${b} · x`, 'sach-schritt-vergessen']], hPlusF, { bild: SB([...mehr(a + b, 'x'), c]) }); },
    () => { const b = zz(2, 3), c = zz(2, 3), a = b + c + zz(1, 3), aus = `${a} · x − (${b} · x + ${c} · x)`;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, `${a} · x − ${b} · x − ${c} · x`, [[`${a} · x − ${b} · x + ${c} · x`, 'minusklammer-halb'], [`${a} · x + ${b} · x + ${c} · x`, 'sub-addiert']], hMinusF, { bild: SB([...mehr(a - b - c, 'x'), ...mehr(b + c, weg('x'))]) }); },
    () => { const b = zz(2, 6), a = b + zz(4, 9), aus = `${a} − (x + ${b})`;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, `${a} − x − ${b}`, [[`${a} − x + ${b}`, 'minusklammer-halb'], [`${a} + x + ${b}`, 'sub-addiert']], hMinusF, { bild: wegBild(a, 'x', b) }); },
    () => { const b = zz(2, 6), a = b + zz(4, 9);
      return luecken(Z('Schreibe ohne Klammer.', `${a} − (x + ${b}) = ${a} − x − {{a}}`), { a: lk(b, [[a - b, 'sach-schritt-vergessen']]) }, hMinusF, { bild: wegBild(a, 'x', b), nachweis: LUECKEN }); },
    () => { const b = zz(2, 6), a = b + zz(4, 9), k = kind();
      return fehlersuche(rechnung(k, `${a} − (x + ${b})`, `${a} − x + ${b}`), `${a} − (x + ${b})`, `${a} − x + ${b}`, `${a} − x − ${b}`, 'minusklammer-halb', [[`${a} + x + ${b}`, 'sub-addiert']], hMinusF, { bild: wegBild(a, 'x', b) }); },
  ]);
  const hPlusG = H('G', 'Eine Plusklammer darfst du einfach weglassen. Die Zeichen in der Klammer bleiben gleich.', ['5x + (2x + 3) = 5x + 2x + 3.', '8x + (x + 6) = 8x + x + 6.'], 'Schreibe den Term noch einmal ab. Lass dabei nur die Klammer weg.');
  const hMinusG = H('G', 'Bei einer Minusklammer dreht sich jedes Zeichen in der Klammer um: Aus + wird −, aus − wird +.', ['10x − (3x + 2) = 10x − 3x − 2.', '10x − (3x − 2) = 10x − 3x + 2.'], 'Vor dem ersten Glied in der Klammer steht ein unsichtbares Plus. Drehe jedes Zeichen in der Klammer um.');
  S(K1, 'G', [
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9), aus = `${a}x + (${b}x + ${c})`;
      return gw(Z('Löse die Plusklammer auf.', aus), aus, `${a}x + ${b}x + ${c}`, [[`${a}x − ${b}x − ${c}`, 'add-subtrahiert'], [`${a}x + ${b}x − ${c}`, 'add-subtrahiert']], hPlusG, { bild: SB([...mehr(a + b, 'x'), c]) }); },
    () => { const b = zz(2, 5), a = b + zz(2, 6), c = zz(2, 9), aus = `${a}x − (${b}x + ${c})`;
      return gw(Z('Löse die Minusklammer auf.', aus), aus, `${a}x − ${b}x − ${c}`, [[`${a}x − ${b}x + ${c}`, 'minusklammer-halb'], [`${a}x + ${b}x + ${c}`, 'sub-addiert']], hMinusG, { bild: wegBild(`${a}x`, `${b}x`, c) }); },
    () => { const b = zz(2, 5), a = b + zz(2, 6), c = zz(2, 9), aus = `${a}x − (${b}x − ${c})`;
      return gw(Z('Löse die Minusklammer auf.', aus), aus, `${a}x − ${b}x + ${c}`, [[`${a}x − ${b}x − ${c}`, 'minusklammer-halb'], [`${a}x + ${b}x − ${c}`, 'sub-addiert']], hMinusG); },
    () => { const a = zz(6, 15), b = zz(2, 5);
      return zuordnen('Ordne jedem Term den Term ohne Klammer zu.', [[`${a} + (x + ${b})`, `${a} + x + ${b}`], [`${a} − (x + ${b})`, `${a} − x − ${b}`], [`${a} − (x − ${b})`, `${a} − x + ${b}`]], hMinusG, { nachweis: [{ art: 'paare' }] }); },
    () => { const v = zz(2, 5), b = zz(2, 5), a = v + b + zz(2, 9);
      return luecken(Z(`Rechne beide Terme für x = ${v} aus.`, `${a} − (${v} + ${b}) = {{a}}`, `${a} − ${v} − ${b} = {{b}}`), { a: lk(a - v - b, [[a - v + b, 'klammer-ignoriert']]), b: lk(a - v - b, [[a - v + b, 'sub-addiert']]) }, H('G', 'Rechne im ersten Term zuerst die Klammer aus. Rechne im zweiten Term von links nach rechts.', ['20 − (4 + 6) = 20 − 10 = 10. Und 20 − 4 − 6 = 10.', '30 − (5 + 5) = 30 − 10 = 20. Und 30 − 5 − 5 = 20.'], 'Beide Terme haben denselben Wert. So siehst du: Die Klammer ist richtig aufgelöst.'), { bild: wegBild(a, 'x', b), nachweis: LUECKEN }); },
    () => { const b = zz(2, 5), a = b + zz(3, 9), c = zz(2, 9), k = kind(), von = `${a}x − (${b}x + ${c})`;
      return fehlersuche(rechnung(k, von, `${a}x − ${b}x + ${c}`), von, `${a}x − ${b}x + ${c}`, `${a}x − ${b}x − ${c}`, 'minusklammer-halb', [[`${a}x + ${b}x + ${c}`, 'sub-addiert']], hMinusG, { bild: wegBild(`${a}x`, `${b}x`, c) }); },
  ]);
  const hM = H('M', 'Plusklammer: Klammer weglassen. Minusklammer: Jedes Vorzeichen in der Klammer wechselt (Zeichenwechsel).', null, 'Schreibe vor das erste Glied in der Klammer sein Vorzeichen. Löse dann die Klammer auf und ändere bei einem Minus davor jedes Zeichen.');
  S(K1, 'M', [
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), aus = `${a}a + (${b}b − ${c})`;
      return term(`Löse die Klammer auf: ${aus}`, t(a, 'a', b, 'b', -c, ''), AB, [[t(a, 'a', -b, 'b', c, ''), 'add-subtrahiert'], [t(a, 'a', b, 'b', c, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), aus = `${a}a − (${b}b + ${c})`;
      return term(`Löse die Klammer auf: ${aus}`, t(a, 'a', -b, 'b', -c, ''), AB, [[t(a, 'a', -b, 'b', c, ''), 'minusklammer-halb'], [t(a, 'a', b, 'b', c, ''), 'sub-addiert']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), aus = `${a}x − (−${b}y + ${c})`;
      return term(`Löse die Klammer auf: ${aus}`, t(a, 'x', b, 'y', -c, ''), XY, [[t(a, 'x', -b, 'y', -c, ''), 'minus-minus-uebersehen'], [t(a, 'x', b, 'y', c, ''), 'minusklammer-halb']], hM, { nachweis: AUS(aus) }); },
    () => auswahl('Wähle die Regel für das Auflösen einer Minusklammer.', [opt('Jedes Vorzeichen in der Klammer wechselt.', true), opt('Nur das erste Vorzeichen in der Klammer wechselt.', false, 'minusklammer-halb'), opt('Kein Vorzeichen wechselt, die Klammer fällt einfach weg.', false, 'klammer-ignoriert'), opt('Nur das letzte Vorzeichen in der Klammer wechselt.', false, 'minusklammer-halb')], H('M', 'Ein Minus vor der Klammer heißt: Die ganze Klammer wird abgezogen.', null, 'Prüfe mit Zahlen: 10 − (4 + 3) ist 3. Welche Regel ergibt ebenfalls 3?'), { nachweis: FREI('Minusklammer: 10 − (4 + 3) = 10 − 4 − 3') }),
    () => { const a = zz(2, 6), b = zz(2, 6), c = zz(2, 6), d = zz(2, 9), aus = `−(${a}a − ${b}b) + (${c}ab − ${d})`;
      return term(`Im Heft: Löse beide Klammern Schritt für Schritt auf: ${aus}. Gib das Ergebnis hier als Term ein.`, t(-a, 'a', b, 'b', c, 'ab', -d, ''), AB, [[t(-a, 'a', -b, 'b', c, 'ab', -d, ''), 'minusklammer-halb'], [t(a, 'a', -b, 'b', c, 'ab', -d, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), k = kind(), von = `${a}a − (${b}b − ${c})`;
      return fehlersuche(`${k} rechnet: ${von} = ${t(a, 'a', -b, 'b', -c, '')}. Beurteile die Umformung.`, von, t(a, 'a', -b, 'b', -c, ''), t(a, 'a', -b, 'b', c, ''), 'minusklammer-halb', [[t(a, 'a', b, 'b', -c, ''), 'sub-addiert'], [t(a, 'a', b, 'b', c, ''), 'sub-addiert']], hM); },
  ]);
  const hE = 'Löse verschachtelte Klammern von innen nach außen auf. Bei jedem Minus vor einer Klammer wechseln alle Vorzeichen in dieser Klammer.';
  S(K1, 'E', [
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), d = zz(2, 9), aus = `${a}x − (${b}y − (${c} − ${d}xy))`;
      return term(`Löse die Klammern auf: ${aus}`, t(a, 'x', -b, 'y', -d, 'xy', c, ''), XY, [[t(a, 'x', -b, 'y', d, 'xy', -c, ''), 'minusklammer-halb'], [t(a, 'x', -b, 'y', d, 'xy', c, ''), 'minusklammer-halb'], [t(a, 'x', b, 'y', -d, 'xy', c, ''), 'vorzeichen-vergessen']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), b = zz(2, 5), c = zz(2, 9), d = b + zz(1, 5), aus = `−(−${a}a + ${b}) − (${c}b − ${d})`;
      return term(`Löse die Klammern auf und fasse die Zahlen zusammen: ${aus}`, t(a, 'a', -c, 'b', d - b, ''), AB, [[t(-a, 'a', -c, 'b', d - b, ''), 'minus-minus-uebersehen'], [t(a, 'a', -c, 'b', -(b + d), ''), 'minusklammer-halb'], [t(a, 'a', c, 'b', d - b, ''), 'vorzeichen-vergessen']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const c = zz(5, 20), aus = `${c} − (a − b)`;
      return gw(`Wähle alle Terme, die zu ${aus} gleichwertig sind.`, aus, [`${c} − a + b`, `${c} + b − a`, `${c} − (−b + a)`], [[`${c} − a − b`, 'minusklammer-halb'], [`${c} + (a − b)`, 'sub-addiert'], [`${c} − (b − a)`, 'vorzeichen-vergessen']], H('E', 'Löse in jedem Term die Klammer auf und vergleiche Glied für Glied mit Vorzeichen.')); },
    () => { const a = zz(4, 9), b = zz(2, 9), c = zz(2, 9);
      return term(`Ergänze den Term in der Minusklammer: ${a}x − ${b}y + ${c} = ${a}x − (▢)`, t(b, 'y', -c, ''), XY, [[t(b, 'y', c, ''), 'minusklammer-halb'], [t(-b, 'y', c, ''), 'vorzeichen-vergessen']], H('E', 'Beim Setzen einer Minusklammer wechseln die Vorzeichen genauso wie beim Auflösen. Prüfe durch Auflösen.'), { nachweis: AUS(`${a}x − (${a}x − ${b}y + ${c})`, true) }); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 9), d = zz(2, 9), aus = `${a}a − (${b}b − (${c}ab − ${d}))`;
      return term(`Im Heft: Löse die Klammern von innen nach außen auf: ${aus}. Gib das Ergebnis hier als Term ein.`, t(a, 'a', -b, 'b', c, 'ab', -d, ''), AB, [[t(a, 'a', -b, 'b', -c, 'ab', d, ''), 'minusklammer-halb'], [t(a, 'a', -b, 'b', c, 'ab', d, ''), 'minusklammer-halb']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const b = zz(2, 5), v = zz(2, 4), a = v + b + zz(2, 9);
      return auswahl(`Begründe mit einem Zahlenbeispiel, warum ${a} − (x + ${b}) und ${a} − x + ${b} nicht gleichwertig sind.`, [opt(`Für x = ${v} gilt ${a} − (${v} + ${b}) = ${a - v - b}, aber ${a} − ${v} + ${b} = ${a - v + b}. Es wird die ganze Summe abgezogen.`, true), opt(`Für x = ${v} gilt ${a} − (${v} + ${b}) = ${a - v + b} und ${a} − ${v} + ${b} = ${a - v + b}. Die Terme sind doch gleichwertig.`, false, 'klammer-ignoriert'), opt('Die Terme sind gleichwertig, denn eine Klammer darf man immer weglassen.', false, 'minusklammer-halb'), opt(`Die Terme sind nicht gleichwertig, denn richtig ist ${a} + x + ${b}.`, false, 'sub-addiert')], H('E', 'Ein einziges Gegenbeispiel zeigt, dass zwei Terme nicht gleichwertig sind. Rechne die Klammer zuerst aus.'), { nachweis: FREI(`${a} − (${v} + ${b}) = ${a - v - b}, ${a} − ${v} + ${b} = ${a - v + b}`) }); },
  ]);

  // ================= K2: Klammern auflösen und zusammenfassen =================
  S(K2, 'F', [
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `${a} · x + (${b} · x + ${c}) = ${a} · x + ${b} · x + ${c} = {{a}} · x + {{b}}`), { a: lk(a + b, [[a + b + c, 'term-ungleichartig']]), b: lk(c, [[a + b + c, 'term-ungleichartig']]) }, hPlusF, { bild: SB([...mehr(a + b, 'x'), c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 9), b = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `${a} + (x + ${b}) = x + {{a}}`), { a: lk(a + b, [[b, 'sach-schritt-vergessen']]) }, hPlusF, { bild: SB([a, 'x', b]), nachweis: LUECKEN }); },
    () => { const b = zz(2, 3), c = zz(2, 3), a = b + c + zz(1, 3);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `${a} · x − (${b} · x + ${c} · x) = ${a} · x − ${b} · x − ${c} · x = {{a}} · x`), { a: lk(a - b - c, [[a - b + c, 'minusklammer-halb']]) }, hMinusF, { bild: SB([...mehr(a - b - c, 'x'), ...mehr(b + c, weg('x'))]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 9), aus = `${a} · x + (x + ${c})`;
      return gw(Z('Schreibe ohne Klammer und fasse zusammen.', aus), aus, tm(a + 1, 'x', c, ''), [[tm(a, 'x', c, ''), 'variable-als-gegenstand'], [tm(a + 1 + c, 'x'), 'term-ungleichartig']], hPlusF, { bild: SB([...mehr(a + 1, 'x'), c]) }, { fertig: true }); },
    () => { const b = zz(2, 6), a = b + zz(4, 9);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `${a} − (x + ${b}) = {{a}} − x`), { a: lk(a - b, [[a + b, 'minusklammer-halb']]) }, hMinusF, { bild: wegBild(a, 'x', b), nachweis: LUECKEN }); },
    () => { const b = zz(2, 6), a = b + zz(5, 14), k = kind();
      if (a > 20) return null;
      return luecken(Z(`${k} hat ${a} Euro.`, `${Er(k)} kauft ein Heft für x Euro und einen Stift für ${b} Euro.`, 'Ergänze den Term für den Rest.', `${a} − (x + ${b}) = {{a}} − x`), { a: lk(a - b, [[a + b, 'minusklammer-halb']]) }, hMinusF, { bild: wegBild(a, 'x', b), nachweis: LUECKEN }); },
  ]);
  const hG2 = H('G', 'Löse erst die Klammer auf. Fasse dann gleichartige Glieder zusammen.', ['9x − (4x + 2) = 9x − 4x − 2 = 5x − 2.', '7x − (2x + 6) = 7x − 2x − 6 = 5x − 6.'], 'Bei einem Plus vor der Klammer bleiben die Zeichen. Bei einem Minus dreht sich jedes Zeichen um. Fasse danach zusammen.');
  S(K2, 'G', [
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9), aus = `${a}x + (${b}x + ${c})`;
      return term(Z('Löse die Klammer auf und fasse zusammen.', aus), t(a + b, 'x', c, ''), X, [[t(a + b + c, 'x'), 'term-ungleichartig'], [t(a, 'x', c, ''), 'sach-schritt-vergessen']], hG2, { bild: SB([...mehr(a + b, 'x'), c]), nachweis: AUS(aus) }); },
    () => { const b = zz(2, 5), a = b + zz(2, 6), c = zz(2, 9), aus = `${a}x − (${b}x + ${c})`;
      return term(Z('Löse die Klammer auf und fasse zusammen.', aus), t(a - b, 'x', -c, ''), X, [[t(a - b, 'x', c, ''), 'minusklammer-halb'], [t(a + b, 'x', c, ''), 'sub-addiert']], hG2, { bild: wegBild(`${a}x`, `${b}x`, c), nachweis: AUS(aus) }); },
    () => { const b = zz(2, 5), a = b + zz(2, 6), c = zz(2, 9), aus = `${a}x − (${b}x − ${c})`;
      return term(Z('Löse die Klammer auf und fasse zusammen.', aus), t(a - b, 'x', c, ''), X, [[t(a - b, 'x', -c, ''), 'minusklammer-halb'], [t(a + b, 'x', -c, ''), 'sub-addiert']], hG2, { nachweis: AUS(aus) }); },
    () => { const b = zz(2, 4), a = b + zz(2, 5), d = zz(2, 5), c = d + zz(1, 6);
      return luecken(Z('Löse die Klammer auf und fasse zusammen.', `${a}x + ${c} − (${b}x + ${d}) = ${a}x + ${c} − ${b}x − {{a}} = {{b}}x + {{c}}`), { a: lk(d), b: lk(a - b, [[a + b, 'sub-addiert']]), c: lk(c - d, [[c + d, 'minusklammer-halb']]) }, hG2, { nachweis: LUECKEN }); },
    () => { const p = zz(2, 4), f = zz(5, 9), g = wahl2(p, f), k = kind();
      return term(Z(`${k} hat ${g} Euro.`, `${Er(k)} kauft x Hefte zu je ${p} Euro und ein Buch für ${f} Euro.`, 'Gib den Rest in Euro als Term an.', 'Schreibe den Term ohne Klammer.'), `${g - f} − ${p}x`, X, [[`${g + f} − ${p}x`, 'minusklammer-halb'], [`${g - f} + ${p}x`, 'sub-addiert'], [`${g - f - p}x`, 'term-ungleichartig']], H('G', 'Vom Geld wird alles abgezogen, was gekauft wird. Das ist eine Minusklammer.', ['20 − (3x + 5) = 20 − 3x − 5 = 15 − 3x.', '50 − (4x + 10) = 50 − 4x − 10 = 40 − 4x.'], 'Schreibe erst den Term mit Klammer. Löse die Klammer auf. Fasse dann die Zahlen zusammen.'), { bild: wegBild(g, `${p}x`, f), nachweis: AUS(`${g} − (${p}x + ${f})`, true) }); },
    () => { const b = zz(2, 5), a = b + zz(2, 6), c = zz(2, 9), k = kind(), von = `${a}x − (${b}x + ${c})`;
      return fehlersuche(rechnung(k, von, t(a - b, 'x', c, '')), von, t(a - b, 'x', c, ''), t(a - b, 'x', -c, ''), 'minusklammer-halb', [[t(a + b, 'x', c, ''), 'sub-addiert']], hG2, { bild: wegBild(`${a}x`, `${b}x`, c) }); },
  ]);
  const hM2 = H('M', 'Löse erst alle Klammern auf (Minusklammer: Zeichenwechsel). Fasse dann gleichartige Glieder zusammen.', null, 'Schreibe nach dem Auflösen alle Glieder mit Vorzeichen in eine Zeile. Sortiere sie dann nach Variablen.');
  S(K2, 'M', [
    () => { const a = zz(2, 6), b = zz(2, 6), d = zz(2, 6), c = zz(2, 9), aus = `${a}a + (${b}b − a) − (${d}b − ${c})`;
      if (b === d) return null;
      return term(`Löse die Klammern auf und fasse zusammen: ${aus}`, t(a - 1, 'a', b - d, 'b', c, ''), AB, [[t(a - 1, 'a', b - d, 'b', -c, ''), 'minusklammer-halb'], [t(a - 1, 'a', b + d, 'b', c, ''), 'sub-addiert'], [t(a + 1, 'a', b - d, 'b', c, ''), 'add-subtrahiert']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), c = a + zz(1, 5), d = zz(6, 9), aus = `−(${a}x − ${b}) + (${c}x − ${d})`;
      return term(`Löse die Klammern auf und fasse zusammen: ${aus}`, t(c - a, 'x', b - d, ''), X, [[t(c - a, 'x', -(b + d), ''), 'minusklammer-halb'], [t(c + a, 'x', b - d, ''), 'vorzeichen-vergessen'], [t(c - a, 'x', d - b, ''), 'vorzeichen-vergessen']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5) + 0.5, b = zz(1, 2) + 0.5, c = 0.5, d = zz(2, 6), aus = `${k2(a)}x − (${k2(b)}x − ${k2(c)}) + ${d}`;
      return term(`Löse die Klammer auf und fasse zusammen: ${aus}`, t(a - b, 'x', c + d, ''), X, [[t(a - b, 'x', d - c, ''), 'minusklammer-halb'], [t(a + b, 'x', c + d, ''), 'sub-addiert']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6), aus = `${a}a − (−${b}a + ${c}b) − b`;
      return term(`Löse die Klammer auf und fasse zusammen: ${aus}`, t(a + b, 'a', -(c + 1), 'b'), AB, [[t(a - b, 'a', -(c + 1), 'b'), 'minus-minus-uebersehen'], [t(a + b, 'a', c - 1, 'b'), 'minusklammer-halb'], [t(a + b, 'a', -c, 'b'), 'variable-als-gegenstand']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(5, 9), b = zz(2, 4), c = zz(2, 4), d = zz(5, 9), aus = `(${a}x − ${b}y) − (${c}x − ${d}y) + (x − y)`;
      return term(`Im Heft: Löse die Klammern auf und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, t(a - c + 1, 'x', d - b - 1, 'y'), XY, [[t(a - c + 1, 'x', -(b + d + 1), 'y'), 'minusklammer-halb'], [t(a + c + 1, 'x', d - b - 1, 'y'), 'sub-addiert'], [t(a - c, 'x', d - b, 'y'), 'variable-als-gegenstand']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(5, 9), b = zz(2, 4), c = zz(2, 6), k = kind(), von = `${a}a − (${b}a − ${c}b) − b`;
      return fehlersuche(`${k} rechnet: ${von} = ${t(a - b, 'a', -(c + 1), 'b')}. Beurteile die Umformung.`, von, t(a - b, 'a', -(c + 1), 'b'), t(a - b, 'a', c - 1, 'b'), 'minusklammer-halb', [[t(a + b, 'a', c - 1, 'b'), 'sub-addiert'], [t(a - b, 'a', c, 'b'), 'variable-als-gegenstand']], hM2); },
  ]);
  S(K2, 'E', [
    () => { const a = zz(5, 9), b = zz(2, 4), c = zz(2, 9), aus = `${a}x − (${b}x − (${c} − x))`;
      return term(`Löse die Klammern auf und fasse zusammen: ${aus}`, t(a - b - 1, 'x', c, ''), X, [[t(a - b + 1, 'x', -c, ''), 'minusklammer-halb'], [t(a - b + 1, 'x', c, ''), 'minusklammer-halb'], [t(a + b - 1, 'x', c, ''), 'sub-addiert']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const c = zz(2, 6), d = zz(1, c - 1), f = zz(2, 4), aus = `1⁄2a − (3⁄2a − ${c}) + (${f}a − ${d})`;
      return term(`Löse die Klammern auf und fasse zusammen: ${aus}`, t(f - 1, 'a', c - d, ''), ['a'], [[t(f - 1, 'a', -(c + d), ''), 'minusklammer-halb'], [t(f + 2, 'a', c - d, ''), 'sub-addiert'], [t(f - 1, 'a', d - c, ''), 'vorzeichen-vergessen']], H('E', 'Löse erst die Klammern auf. Fasse dann die Brüche vor a zusammen: 1⁄2 − 3⁄2 = −1.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 5), aus = `x² − (${b}x − ${a}x²) − (x² − x)`;
      return term(`Löse die Klammern auf und fasse zusammen: ${aus}`, `${a}x² − ${b - 1}x`, X, [[`−${a}x² − ${b + 1}x`, 'minusklammer-halb'], [`${a}x² − ${b + 1}x`, 'minusklammer-halb'], [`${a + 2}x² − ${b - 1}x`, 'sub-addiert']], H('E', 'Glieder mit x² und Glieder mit x fasst du getrennt zusammen. Achte bei beiden Minusklammern auf jedes Vorzeichen.'), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(6, 9), b = zz(2, a - 2), c = zz(2, 9);
      return term(`Ergänze den Term in der Klammer: ${a}x − (▢) = ${b}x + ${c}`, t(a - b, 'x', -c, ''), X, [[t(a - b, 'x', c, ''), 'minusklammer-halb'], [t(a + b, 'x', c, ''), 'sub-addiert']], H('E', 'Überlege, was von dem ersten Glied abgezogen werden muss. Prüfe dein Ergebnis durch Auflösen der Klammer.'), { nachweis: AUS(`${a}x − (${b}x + ${c})`, true) }); },
    () => { const a = zz(3, 6), b = zz(2, 5), c = zz(2, 5), aus = `${a}a − (${b}b − (${c}a − (b − a)))`;
      return term(`Im Heft: Löse die Klammern von innen nach außen auf und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, t(a + c + 1, 'a', -(b + 1), 'b'), AB, [[t(a + c - 1, 'a', -(b - 1), 'b'), 'minusklammer-halb'], [t(a - c - 1, 'a', -(b + 1), 'b'), 'minusklammer-halb'], [t(a + c + 1, 'a', -(b - 1), 'b'), 'minusklammer-halb']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const a = zz(3, 6), c = zz(2, 9), aus = `${a}x − (x − ${c})`;
      return gw(`Wähle alle Terme, die zu ${aus} gleichwertig sind.`, aus, [t(a - 1, 'x', c, ''), `${a}x − x + ${c}`, `${c} − (−${a - 1}x)`], [[t(a - 1, 'x', -c, ''), 'minusklammer-halb'], [`${a}x − x − ${c}`, 'minusklammer-halb'], [t(a + 1, 'x', -c, ''), 'sub-addiert']], H('E', 'Löse in jedem Term die Klammer auf, fasse zusammen und vergleiche.')); },
  ]);
}
// Geldbetrag, der für mindestens fünf Hefte und das Buch reicht (Zehnerzahl).
function wahl2(p, f) { return Math.ceil((5 * p + f + 1) / 10) * 10; }
