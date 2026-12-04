// Aufgaben zu 10.4.4 „Exponentialgleichung. Logarithmus“ (L1, L2) und zum Abstecher „Verdopplungszeit und Halbwertzeit“ (H1) nach ADR 0089.
// L1: einfache Exponentialgleichungen lösen, der Logarithmus als gesuchter Exponent. L2: Sachaufgaben „Wann ist der Wert erreicht?“.
// H1: Verdopplungszeit und Halbwertzeit ablesen und berechnen.
// F und G lösen durch Probieren, mit einer Tabelle oder am Graphen; das Wort Logarithmus steht erst ab M. M rechnet n = log(c) : log(q)
// mit dem Taschenrechner. E verknüpft, vergleicht zwei Entwicklungen mit einer Tabelle (keine Gleichung mit zwei Potenzen), sucht Fehler und begründet.

import { S, TR, H, Z, wahl, kind, L, zg, zr, g, r, luecken, tabelle, aw, aussagen, urteil, heft, RG, WERT, SCHW, ABL, FREI,
  FO, SS, SF, EL, EA, EN, ES, LV, LG, LB, HL, VP, TZ, zt, eu, pz, pot, q, wtab, kurve, runde, klar, EINE, schwelle, lg } from './10-4-gemeinsam.mjs';

const L1 = '10.4.4-L1', L2 = '10.4.4-L2', H1 = '10.4.X1-H1';
const suche = (f, ok) => { for (let i = 0; i < 5000; i++) { const x = f(); if (ok(x)) return x; } throw new Error('Keine passenden Zahlen'); };
const TIEF = '₀₁₂₃₄₅₆₇₈₉';
const hochW = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
// „log₂(8)“, zur Basis 10 „log(1000)“.
const logt = (b, c) => `log${b === 10 ? '' : String(b).split('').map((x) => TIEF[x]).join('')}(${zt(c)})`;
// Tabelle der Potenzen einer Basis.
const ptab = (b, n = 5) => wtab(['Exponent n', ...Array.from({ length: n }, (_, i) => i + 1)], [`${b}ⁿ`, ...Array.from({ length: n }, (_, i) => zt(b ** (i + 1)))]);
// Der Bestand weicht an der Schwelle und im Schritt davor deutlich vom Ziel ab.
const deutlich = (b, f, ziel, n) => Math.abs(b * f ** n - ziel) > 0.02 * ziel && Math.abs(b * f ** (n - 1) - ziel) > 0.02 * ziel;

export function logarithmus10() {
  // ================= L1: Exponentialgleichung und Logarithmus =================
  const hF = H('F', 'Der Exponent sagt, wie oft die Zahl mit sich selbst malgenommen wird. Suche in der Tabelle.', ['2 · 2 · 2 = 8. Also ist 2 hoch 3 gleich 8.', '10 · 10 = 100. Also ist 10 hoch 2 gleich 100.'], 'Suche den Wert in der unteren Zeile der Tabelle. Lies darüber den Exponenten ab.');
  const POT = [[2, 3], [2, 4], [2, 5], [3, 3], [3, 4], [5, 3], [10, 3], [10, 4]];
  S(L1, 'F', [
    () => { const k = wahl([3, 4, 5]);
      return zg(Z('Die Tabelle zeigt die Potenzen von 2.', `Bestimme den Exponenten n in 2ⁿ = ${2 ** k}.`), k, [[2 ** k / 2, LG], [2 ** k * 2, LV]], hF, { bild: ptab(2), nachweis: [WERT(logt(2, 2 ** k))] }); },
    () => { const b = wahl([3, 10]), k = wahl([2, 3, 4]);
      return zg(Z(`Die Tabelle zeigt die Potenzen von ${b}.`, `Bestimme den Exponenten n in ${b}ⁿ = ${zt(b ** k)}.`), k, [[b ** k / b, LG], [b ** k * b, LV]], hF, { bild: ptab(b, b === 10 ? 4 : 5), nachweis: [WERT(logt(b, b ** k))] }); },
    () => { const [b, k] = wahl(POT);
      return luecken(Z(`Es ist ${Array(k).fill(b).join(' · ')} = ${zt(b ** k)}.`, 'Ergänze den Exponenten.', `${b} hoch {{a}} ist ${zt(b ** k)}.`), { a: g(k, [[b, LV], [b ** k / b, LG]]) }, hF, { bild: ptab(b, b === 10 ? 4 : 5), nachweis: [WERT(logt(b, b ** k), { luecke: 'a' }), RG(`${Array(k).fill(b).join(' · ')} = ${b ** k}`)] }); },
    () => { const [b, k] = wahl([[3, 4], [2, 5], [2, 4], [3, 3]]);
      return aw(Z(`Die Tabelle zeigt die Potenzen von ${b}.`, `Kreuze an, welche Zahl für n in ${b}ⁿ = ${b ** k} passt.`), String(k), [[String(b ** k / b), LG], [String(b), LV]], hF, { bild: ptab(b), nachweis: [WERT(logt(b, b ** k))] }); },
    () => { const b = wahl([5, 10, 20, 50]), k = wahl([3, 4, 5]);
      return zg(Z('Bakterien verdoppeln sich jede Stunde.', `Am Anfang sind es ${b}.`, `Gib an, nach wie vielen Stunden es ${zt(b * 2 ** k)} sind.`), k, [[k - 1, TZ], [k + 1, TZ], [2 ** k, SF]], H('F', 'Suche die Anzahl in der unteren Zeile der Tabelle. Lies darüber die Zeit ab.', 'Verdoppeln von 5 aus: 5 · 2 = 10. Dann 10 · 2 = 20.', 'Suche die Anzahl in der Tabelle. Die Zahl darüber ist die Zeit in Stunden.'),
        { einheit: 'h', bild: wtab(['Stunde', 0, 1, 2, 3, 4, 5], ['Anzahl', ...[0, 1, 2, 3, 4, 5].map((i) => zt(b * 2 ** i))]), nachweis: [WERT(`${logt(2, 2 ** k)}`), RG(`${b} · 2${hochW(k)} = ${b * 2 ** k}`)] }); },
    () => { const [a, b, c] = [wahl([2, 3]), wahl([4, 5]), wahl([2, 3, 4])];
      return tabelle(Z('Der Exponent sagt, wie oft die Zahl als Faktor vorkommt.', 'Ergänze die Exponenten.'), ['Gleichung', 'Exponent n'], [[`2ⁿ = ${2 ** a}`, L('a')], [`2ⁿ = ${2 ** b}`, L('b')], [`10ⁿ = ${zt(10 ** c)}`, L('c')]],
        { a: g(a, [[2 ** a / 2, LG]]), b: g(b, [[2 ** b / 2, LG]]), c: g(c, [[10 ** c / 10, LG]]) }, H('F', 'Der Exponent sagt, wie oft die Zahl mit sich selbst malgenommen wird. Bei 10 zählst du die Nullen.', ['2 · 2 · 2 = 8. Also ist 2 hoch 3 gleich 8.', '10 · 10 = 100. Also ist 10 hoch 2 gleich 100.'], 'Nimm die Zahl so oft mit sich selbst mal, bis der Wert erreicht ist. Zähle die Faktoren.'),
        { nachweis: [WERT(logt(2, 2 ** a), { luecke: 'a' }), WERT(logt(2, 2 ** b), { luecke: 'b' }), WERT(logt(10, 10 ** c), { luecke: 'c' })] }); },
  ]);

  const hG = H('G', 'Bei einer Exponentialgleichung steht die gesuchte Zahl im Exponenten. Probiere Exponenten aus.', ['2ⁿ = 32: 2 · 2 · 2 · 2 · 2 = 32. Also ist n = 5.', '5ⁿ = 25: 5 · 5 = 25. Also ist n = 2.'], 'Nimm die Basis so oft mit sich selbst mal, bis der Wert erreicht ist. Zähle die Faktoren.');
  S(L1, 'G', [
    () => { const [b, k] = wahl([[2, 6], [3, 4], [5, 3], [4, 3], [10, 5], [2, 7], [6, 3]]);
      return zg(Z(`Löse die Exponentialgleichung ${b}ⁿ = ${zt(b ** k)}.`), k, [[b ** k / b, LG], [b ** k * b, LV], [b, LV]], hG, { nachweis: [WERT(logt(b, b ** k))] }); },
    () => { const [f, n] = wahl([[1.2, 4], [1.3, 3], [1.15, 5], [1.25, 4]]);
      return zg(Z(`Die Tabelle zeigt gerundete Potenzen von ${zt(f)}.`, 'Gib an, für welches n die Potenz zum ersten Mal größer als 2 ist.'), n, [[n - 1, ES], [n + 1, TZ], [2, SF]], H('G', 'Gehe in der unteren Zeile von links nach rechts. Suche den ersten Wert über 2.', 'In der Zeile 1,5; 2,25; 3,38 ist 2,25 der erste Wert über 2. Er steht bei n = 2.', 'Suche in der unteren Zeile den ersten Wert über 2. Lies darüber n ab.'),
        { bild: wtab(['Exponent n', 1, 2, 3, 4, 5], [`${zt(f)}ⁿ`, ...[1, 2, 3, 4, 5].map((i) => zt(runde(f ** i, 2)))]), nachweis: [SCHW(1, f, 2, { strikt: true })] }); },
    () => { const [b, f, k] = wahl([[100, 3, 4], [50, 2, 5], [20, 5, 3], [5, 2, 6], [200, 3, 3], [30, 2, 4]]), was = f === 2 ? 'verdoppelt' : f === 3 ? 'verdreifacht' : 'verfünffacht';
      return zg(Z(`Ein Bestand von ${b} ${was} sich jede Woche.`, `Für die Zeit n gilt ${b} · ${f}ⁿ = ${zt(b * f ** k)}.`, 'Löse die Exponentialgleichung durch Probieren.'), k, [[(b * f ** k) / b / f, LG], [f ** k, SS], [k + 1, TZ]], H('G', 'Teile zuerst durch den Anfangsbestand. Dann steht die Potenz allein.', '10 · 2ⁿ = 80: 80 : 10 = 8. Aus 2ⁿ = 8 folgt n = 3.', 'Teile den Wert durch den Anfangsbestand. Probiere dann Exponenten aus.'),
        { nachweis: [WERT(`${logt(f, f ** k)}`), RG(`${b} · ${f}${hochW(k)} = ${b * f ** k}`)] }); },
    () => { const [b, k] = wahl([[2, 6], [3, 4], [2, 5], [5, 3]]);
      return aw(Z(`Kreuze die Lösung der Exponentialgleichung ${b}ⁿ = ${b ** k} an.`), `n = ${k}`, [[`n = ${b ** k / b}`, LG], [`n = ${b ** k - b}`, LV]], hG, { nachweis: [WERT(logt(b, b ** k)), RG(`${Array(k).fill(b).join(' · ')} = ${b ** k}`)] }); },
    () => { const b = wahl([50, 100, 200]), k = wahl([2, 3]);
      return zg(Z(`Das Bild zeigt den Bestand ${b} · 2ⁿ.`, `Lies die Lösung der Exponentialgleichung ${b} · 2ⁿ = ${b * 2 ** k} ab.`), k, [[k - 1, TZ], [k + 1, TZ], [2 ** k, SF]], H('G', 'Suche den Wert links auf der Achse. Gehe nach rechts zum Graphen und dann nach unten.', 'Suche links den Wert. Gehe waagrecht zum Graphen. Unten liest du n ab.', 'Gehe vom Wert waagrecht zum Graphen. Gehe dann senkrecht nach unten zur Achse.'),
        { bild: kurve(['Zeit n', 4], ['Bestand', b * 16, b * 4, b], [{ b0: b, q: 2 }]), nachweis: [ABL({ y: b * 2 ** k })] }); },
    () => { const [b, k] = wahl([[2, 5], [2, 4], [3, 3], [3, 4]]), kn = kind(), w = b ** k;
      return urteil(Z(`${kn} löst die Exponentialgleichung ${b}ⁿ = ${w}.`, `${kn} rechnet ${w} : ${b} = ${w / b} und schreibt n = ${w / b}.`, 'Beurteile die Lösung.'), logt(b, w), w / b, k, 0, '', LG, [[w - b, LV]], hG, { name: 'n', bild: ptab(b) }); },
  ]);

  const hM = H('M', 'Der Logarithmus ist der gesuchte Exponent: Aus qⁿ = c folgt n = log(c) : log(q).', 'Bringe die Potenz allein auf eine Seite. Rechne dann n = log(c) : log(q) mit dem Taschenrechner.');
  const hM0 = H('M', 'log₂(8) fragt: 2 hoch wie viel ist 8? Der Logarithmus ist der Exponent.', 'Schreibe den Wert als Potenz der Basis. Der Exponent ist der Logarithmus.');
  S(L1, 'M', [
    () => { const [b, k] = wahl([[2, 3], [2, 5], [3, 4], [5, 2], [10, 3], [4, 3], [2, 6], [10, 5]]);
      return zg(Z(`Berechne ${logt(b, b ** k)} ohne Taschenrechner.`), k, [[b ** k / b, LG], [b ** k * b, LV], [b, LV]], hM0, { nachweis: [WERT(logt(b, b ** k))] }); },
    () => { const x = suche(() => { const f = wahl([1.05, 1.2, 1.5, 2, 3, 0.8, 0.5]); return { f, c: f < 1 ? wahl([0.2, 0.1, 0.05, 0.01]) : wahl([5, 12, 20, 50, 150]) }; }, (y) => klar(lg(y.c, y.f), 1) && lg(y.c, y.f) > 1.5), c = x.c, n = lg(c, x.f);
      return zr([`Löse die Exponentialgleichung ${zt(x.f)}ⁿ = ${zt(c)} mit dem Logarithmus.`], n, 1, [[c / x.f, LG], [lg(x.f, c), LB], [c * x.f, LV]], hM, { nachweis: [WERT(`log(${zt(c)}) : log(${zt(x.f)})`, { stellen: 1 })] }); },
    () => { const x = suche(() => ({ b: wahl([40, 120, 250, 800]), f: wahl([1.04, 1.08, 1.15, 1.3]), c: wahl([2, 2.5, 3, 4, 6]) }), (y) => klar(lg(y.c, y.f), 1)), ziel = x.b * x.c, n = lg(x.c, x.f);
      return zr([`Löse die Exponentialgleichung ${x.b} · ${zt(x.f)}ⁿ = ${zt(ziel)}.`], n, 1, [[lg(ziel, x.f), SS], [x.c / x.f, LG], [lg(x.f, x.c), LB]], hM, { nachweis: [WERT(`log(${zt(ziel)} : ${x.b}) : log(${zt(x.f)})`, { stellen: 1 })] }); },
    () => { const [b, k] = wahl([[2, 5], [3, 4], [5, 3], [10, 4], [2, 6]]), c = b ** k;
      return aw(Z(`Es ist ${logt(b, c)} = ${k}.`, 'Kreuze die Potenz an, die dasselbe sagt.'), `${b}${hochW(k)} = ${zt(c)}`, [[`${k}${hochW(b)} = ${zt(c)}`, LV], [`${b} · ${k} = ${zt(c)}`, LG], [`${zt(c)}${hochW(k)} = ${b}`, LV]], hM0, { nachweis: [RG(`${b}${hochW(k)} = ${c}`), FREI('Der Logarithmus ist der Exponent, die Basis bleibt die Basis.')] }); },
    () => { const a = wahl([[2, 4], [2, 5], [2, 3]]), b = wahl([[3, 3], [3, 2], [5, 2]]), c = wahl([[10, 2], [10, 5], [10, 6]]), d = wahl([2, 3, 5, 10]);
      return tabelle(Z('Bestimme die Logarithmen ohne Taschenrechner.'), ['Logarithmus', 'Wert'], [[logt(a[0], a[0] ** a[1]), L('a')], [logt(b[0], b[0] ** b[1]), L('b')], [logt(c[0], c[0] ** c[1]), L('c')], [logt(d, 1), L('d')]],
        { a: g(a[1], [[a[0] ** a[1] / a[0], LG]]), b: g(b[1], [[b[0] ** b[1] / b[0], LG]]), c: g(c[1], [[c[0] ** c[1] / 10, LG]]), d: g(0, [[1, LV], [d, LV]]) }, hM0,
        { nachweis: [WERT(logt(a[0], a[0] ** a[1]), { luecke: 'a' }), WERT(logt(b[0], b[0] ** b[1]), { luecke: 'b' }), WERT(logt(c[0], c[0] ** c[1]), { luecke: 'c' }), WERT(logt(d, 1), { luecke: 'd' })] }); },
    () => aussagen(['Prüfe die Aussagen zum Logarithmus.'], [['log₂(8) = 3, denn 2³ = 8.', true], ['log(1000) = 3, denn 10³ = 1000.', true], [wahl(['log₂(16) = 8, denn 2 · 8 = 16.', 'log₃(27) = 9, denn 3 · 9 = 27.']), false, LG], [wahl(['log₃(9) = 27, denn 3 · 9 = 27.', 'log₂(4) = 16, denn 4² = 16.']), false, LV]], hM0,
      { nachweis: [RG('log₂(8) = 3', 'log(1000) = 3', 'log₂(16) = 4', 'log₃(27) = 3', 'log₃(9) = 2', 'log₂(4) = 2')] }),
  ]);

  const hE = H('E', 'Forme so um, dass die Potenz allein steht. Dann ist n = log(c) : log(q).');
  S(L1, 'E', [
    () => { const x = suche(() => ({ a: wahl([3, 4, 5, 8]), f: wahl([1.5, 2, 1.2, 3]), d: wahl([5, 10, 20]), c: wahl([50, 80, 120, 200]) }), (y) => klar(lg((y.c + y.d) / y.a, y.f), 1)), n = lg((x.c + x.d) / x.a, x.f);
      return zr([`Löse die Exponentialgleichung ${x.a} · ${zt(x.f)}ⁿ − ${x.d} = ${x.c}.`], n, 1, [[lg(x.c / x.a, x.f), SS], [lg(x.c + x.d, x.f), SS], [lg(x.f, (x.c + x.d) / x.a), LB]], hE, { nachweis: [WERT(`log((${x.c} + ${x.d}) : ${x.a}) : log(${zt(x.f)})`, { stellen: 1 })] }); },
    () => { const x = suche(() => ({ f: wahl([0.85, 0.9, 0.75, 0.6, 0.95]), c: wahl([0.5, 0.2, 0.1, 0.25, 0.05]) }), (y) => klar(lg(y.c, y.f), 1)), n = lg(x.c, x.f);
      return zr([`Löse die Exponentialgleichung ${zt(x.f)}ⁿ = ${zt(x.c)}.`], n, 1, [[lg(x.f, x.c), LB], [x.c / x.f, LG], [lg(x.c, 1 + (1 - x.f)), EA]], hE, { nachweis: [WERT(`log(${zt(x.c)}) : log(${zt(x.f)})`, { stellen: 1 })] }); },
    () => { const [b, c] = wahl([[2, 50], [2, 100], [3, 50], [2, 20], [3, 200], [5, 100]]), u = Math.floor(lg(c, b));
      return luecken(Z(`Schätze ${logt(b, c)} zuerst mit zwei Nachbarpotenzen ab. Berechne dann mit dem Taschenrechner.`, EINE, `{{a}} < ${logt(b, c)} < {{b}}`, `${logt(b, c)} ≈ {{c}}`), { a: g(u, [[b ** u, LV]]), b: g(u + 1, [[b ** (u + 1), LV]]), c: r(lg(c, b), 1, [[c / b, LG], [lg(b, c), LB]]) }, H('E', 'Suche die beiden Potenzen der Basis, zwischen denen der Wert liegt. Ihre Exponenten schließen den Logarithmus ein.'),
        { nachweis: [WERT(`log(${c}) : log(${b})`, { stellen: 1, luecke: 'c' }), RG(`${b}${hochW(u)} = ${b ** u}`, `${b}${hochW(u + 1)} = ${b ** (u + 1)}`), { art: 'frei', grund: `${c} liegt zwischen den beiden Nachbarpotenzen.`, luecken: ['a', 'b'] }] }); },
    () => { const x = suche(() => ({ b: wahl([200, 400, 500]), f: wahl([1.1, 1.2, 1.05]), c: wahl([2.5, 3, 4]) }), (y) => klar(lg(y.c, y.f), 1) && klar(lg(y.b * y.c, y.f), 1)), ziel = x.b * x.c, kn = kind(), falsch = runde(lg(ziel, x.f), 1);
      return urteil(Z(`${kn} löst ${x.b} · ${zt(x.f)}ⁿ = ${zt(ziel)} so: n = log(${zt(ziel)}) : log(${zt(x.f)}) ≈ ${zt(falsch)}.`, 'Beurteile die Lösung.'), `log(${zt(ziel)} : ${x.b}) : log(${zt(x.f)})`, falsch, lg(x.c, x.f), 1, '', SS, [[lg(x.f, x.c), LB], [x.c / x.f, LG], [lg(ziel, x.f) - x.b, SS]], hE, { name: 'n', taschenrechner: true }); },
    () => { const x = suche(() => ({ c: wahl([100, 200, 500, 1000]), b: wahl([2, 3]), k: wahl([4, 5, 6]) }), (y) => klar(lg(y.c, y.b), 1) && klar(y.c ** (1 / y.k), 1));
      return luecken(Z('Einmal ist der Exponent gesucht, einmal die Basis. Löse beide Gleichungen.', EINE, `${x.b}ⁿ = ${x.c} hat die Lösung n ≈ {{a}}`, `b${hochW(x.k)} = ${x.c} hat die positive Lösung b ≈ {{b}}`), { a: r(lg(x.c, x.b), 1, [[x.c ** (1 / x.b), LV], [x.c / x.b, LG]]), b: r(x.c ** (1 / x.k), 1, [[lg(x.c, x.k), LV], [x.c / x.k, LG]]) }, H('E', 'Steht die gesuchte Zahl im Exponenten, hilft der Logarithmus. Steht sie in der Basis, hilft die Wurzel.'),
        { nachweis: [WERT(`log(${x.c}) : log(${x.b})`, { stellen: 1, luecke: 'a' }), WERT(`${hochW(x.k)}√${x.c}`, { stellen: 1, luecke: 'b' })] }); },
    () => aussagen(['Prüfe die Aussagen zum Logarithmus.'], [['log₂(1) = 0, denn 2⁰ = 1.', true], ['log₂(0,5) = −1, denn 2⁻¹ = 0,5.', true], ['log(50) liegt zwischen 1 und 2.', true], ['Der Logarithmus zur Basis 2 von einer Zahl zwischen 0 und 1 ist positiv.', false, LV], ['log₂(10) = 5, denn 2 · 5 = 10.', false, LG]], hE,
      { nachweis: [RG('log₂(1) = 0', 'log₂(0,5) = −1', 'log(50) ≈ 1,7', 'log₂(10) ≈ 3,3')] }),
  ]);

  // ================= L2: Wann ist der Wert erreicht? =================
  const hLF = H('F', 'Gehe in der Tabelle von links nach rechts. Suche den ersten Wert, der passt.', ['100, 200, 400, 800: Der erste Wert über 300 ist 400.', '80, 40, 20, 10: Der erste Wert unter 30 ist 20.'], 'Suche in der unteren Zeile den ersten passenden Wert. Lies darüber die Zeit ab.');
  S(L2, 'F', [
    () => { const K = wahl([1000, 2000]), ziel = K * wahl([1.15, 1.25, 1.4, 1.5]), n = schwelle(K, 1.1, ziel, true), kn = kind();
      return zg(Z(`${kn} legt ${eu(K)} an.`, 'Jedes Jahr kommen 10 % Zinsen dazu.', `Gib an, nach wie vielen Jahren es zum ersten Mal mehr als ${eu(ziel)} sind.`), n, [[n - 1, ES], [n + 1, TZ]], hLF, { einheit: 'Jahre', bild: wtab(['Jahr', 0, 1, 2, 3, 4, 5], ['Guthaben in €', ...[0, 1, 2, 3, 4, 5].map((i) => zt(Math.round(K * 1.1 ** i)))]), nachweis: [SCHW(K, 1.1, ziel, { strikt: true })] }); },
    () => { const b = wahl([50, 100, 200]), k = wahl([2, 3, 4]);
      return zg(Z('Das Bild zeigt das Wachstum von Bakterien.', `Lies ab, nach wie vielen Stunden es ${zt(b * 2 ** k)} sind.`), k, [[k - 1, TZ], [k + 1, TZ]], H('F', 'Suche die Anzahl links auf der Achse. Gehe nach rechts zum Graphen und dann nach unten.', 'Suche links die Anzahl. Gehe waagrecht zum Graphen. Unten liest du die Zeit ab.', 'Gehe von der Anzahl waagrecht zum Graphen. Gehe dann senkrecht nach unten zur Achse.'),
        { einheit: 'h', bild: kurve(['Zeit in Stunden', 4], ['Anzahl', b * 16, b * 4, b], [{ b0: b, q: 2 }]), nachweis: [ABL({ y: b * 2 ** k })] }); },
    () => { const b = wahl([160, 320, 480]), ziel = b * wahl([0.4, 0.2, 0.1]), n = schwelle(b, 0.5, ziel, true);
      return zg(Z('Ein Medikament wird im Körper abgebaut.', 'Jede Stunde halbiert sich die Menge.', `Gib an, nach wie vielen Stunden es zum ersten Mal unter ${zt(ziel)} mg sind.`), n, [[n - 1, ES], [n + 1, TZ]], hLF, { einheit: 'h', bild: wtab(['Stunde', 0, 1, 2, 3, 4], ['Menge in mg', ...[0, 1, 2, 3, 4].map((i) => zt(b / 2 ** i))]), nachweis: [SCHW(b, 0.5, ziel, { strikt: true })] }); },
    () => { const b = wahl([5, 10, 15]), k = wahl([3, 4]);
      return zg(Z(`Seerosen bedecken ${b} m² von einem Teich.`, 'Die Fläche verdoppelt sich jede Woche.', `Der Teich ist ${b * 2 ** k} m² groß.`, 'Gib an, nach wie vielen Wochen der Teich ganz bedeckt ist.'), k, [[k - 1, TZ], [2 ** k, SF], [k + 1, TZ]], hLF, { einheit: 'Wochen', bild: wtab(['Woche', 0, 1, 2, 3, 4], ['Fläche in m²', ...[0, 1, 2, 3, 4].map((i) => b * 2 ** i)]), nachweis: [SCHW(b, 2, b * 2 ** k)] }); },
    () => { const K = wahl([800, 1600]), ziel = K * wahl([0.4, 0.2, 0.1875]), n = schwelle(K, 0.5, ziel, true);
      return zg(Z(`Ein Handy kostet neu ${eu(K)}.`, 'Jedes Jahr halbiert sich der Wert.', `Lies ab, nach wie vielen Jahren der Wert zum ersten Mal unter ${eu(ziel)} liegt.`), n, [[n - 1, ES], [n + 1, TZ]], H('F', 'Die rote Linie zeigt den Wert. Suche den ersten Punkt des Graphen unter der Linie.', 'Liegt der Graph bei 2 Jahren noch über der Linie, dann schau bei 3 Jahren.', 'Gehe Jahr für Jahr nach rechts. Suche das erste Jahr, in dem der Graph unter der roten Linie liegt.'),
        { einheit: 'Jahre', bild: kurve(['Zeit in Jahren', 5], ['Wert in €', K, K / 4, K / 8], [{ b0: K, q: 0.5 }], { linien: [{ y: ziel, t: eu(ziel) }] }), nachweis: [SCHW(K, 0.5, ziel, { strikt: true })] }); },
    () => { const b = wahl([100, 200, 300]), ziel = b * wahl([3, 5, 6, 10]), n = schwelle(b, 2, ziel, true);
      return aw(Z('Die Tabelle zeigt ein exponentielles Wachstum.', `Kreuze an, wann es zum ersten Mal mehr als ${zt(ziel)} sind.`), `nach ${n} Jahren`, [[`nach ${n - 1} Jahren`, ES], [`nach ${n + 1} Jahren`, TZ]], hLF, { bild: wtab(['Jahr', 0, 1, 2, 3, 4], ['Anzahl', ...[0, 1, 2, 3, 4].map((i) => zt(b * 2 ** i))]), nachweis: [SCHW(b, 2, ziel, { strikt: true })] }); },
  ]);

  const hLG = H('G', 'Bilde den Faktor q. Rechne Jahr für Jahr weiter, bis der Wert zum ersten Mal erreicht ist.', ['1000 und 10 % mehr: 1000 · 1,1 = 1100. Dann 1100 · 1,1 = 1210.', '1000 und 20 % weniger: 1000 · 0,8 = 800. Dann 800 · 0,8 = 640.'], 'Nimm den Bestand immer wieder mit q mal. Zähle die Schritte, bis der Wert erreicht ist.');
  const probe = (strikt, steigt) => suche(() => { const b = wahl([2000, 5000, 8000, 20000, 40000]), p = steigt ? wahl([10, 20, 25, 50]) : wahl([10, 20, 25, 30, 50]), f = steigt ? q(p) : 1 - p / 100, ziel = b * (steigt ? wahl([1.25, 1.5, 2, 2.5, 3]) : wahl([0.75, 0.6, 0.5, 0.4, 0.25])); return { b, p, f, ziel, n: schwelle(b, f, ziel, strikt) }; }, (y) => y.n >= 2 && y.n <= 5 && deutlich(y.b, y.f, y.ziel, y.n));
  S(L2, 'G', [
    () => { const K = wahl([2000, 4000, 6000]), p = wahl([5, 8]), f = q(p), ziel = K * wahl([1.12, 1.18, 1.2, 1.25]), n = schwelle(K, f, ziel, true), kn = kind();
      return zg(Z(`${kn} legt ${eu(K)} an.`, `Jedes Jahr kommen ${pz(p)} Zinsen dazu.`, `Gib an, nach wie vielen Jahren es zum ersten Mal mehr als ${eu(ziel)} sind.`), n, [[n - 1, ES], [n + 1, TZ]], hLG, { einheit: 'Jahre', bild: wtab(['Jahr', 0, 1, 2, 3, 4, 5], ['Guthaben in €', ...[0, 1, 2, 3, 4, 5].map((i) => zt(Math.round(K * f ** i)))]), nachweis: [SCHW(K, f, ziel, { strikt: true })] }); },
    () => { const x = probe(true, true), lin = Math.ceil(((x.ziel / x.b - 1) * 100) / x.p);
      return TR(zg(Z(`Eine Stadt hat ${zt(x.b)} Einwohner.`, `Sie wächst jedes Jahr um ${pz(x.p)}.`, `Es sollen zum ersten Mal mehr als ${zt(x.ziel)} Einwohner werden.`, 'Bestimme durch Probieren die Zahl der Jahre.'), x.n, [[x.n - 1, ES], [lin, EL], [x.n + 1, TZ]], hLG, { einheit: 'Jahre', nachweis: [SCHW(x.b, x.f, x.ziel, { strikt: true })] })); },
    () => { const x = probe(true, false);
      return TR(zg(Z(`Ein Auto kostet neu ${eu(x.b)}.`, `Es verliert jedes Jahr ${pz(x.p)} an Wert.`, `Der Wert soll zum ersten Mal unter ${eu(x.ziel)} liegen.`, 'Bestimme durch Probieren die Zahl der Jahre.'), x.n, [[x.n - 1, ES], [Math.ceil(((1 - x.ziel / x.b) * 100) / x.p), EL], [x.n + 1, TZ]], hLG, { einheit: 'Jahre', nachweis: [SCHW(x.b, x.f, x.ziel, { strikt: true })] })); },
    () => { const K = wahl([500, 800, 2000]), p = wahl([5, 10, 20]), ziel = K * 2;
      return aw(Z(`Ein Guthaben von ${eu(K)} wächst jedes Jahr um ${pz(p)}.`, `Gesucht ist die Zeit n bis ${eu(ziel)}.`, 'Kreuze die passende Exponentialgleichung an.'), `${K} · ${zt(q(p))}ⁿ = ${ziel}`, [[`${K} · ${zt(q(p))} · n = ${ziel}`, EN], [`${K} · ${zt(p / 100)}ⁿ = ${ziel}`, FO]], hLG, { nachweis: [RG(`1 + ${p} : 100 = ${zt(q(p))}`), FREI('Das Guthaben wird n-mal mit dem Faktor malgenommen und soll den Zielwert ergeben.')] }); },
    () => { const [b, p, ziel] = wahl([[400, 50, 1000], [200, 50, 600], [800, 50, 2500], [1000, 20, 1500], [500, 20, 800], [2000, 10, 2500]]), f = q(p), w = [1, 2, 3].map((i) => runde(b * f ** i, 2)), n = schwelle(b, f, ziel, true);
      return luecken(Z(`Ein Bestand von ${zt(b)} wächst jede Stunde um ${pz(p)}.`, 'Berechne die Bestände.', 'Nach 1 Stunde: {{a}}', 'Nach 2 Stunden: {{b}}', 'Nach 3 Stunden: {{c}}', `Mehr als ${zt(ziel)} sind es zum ersten Mal nach {{d}} Stunden.`), { a: g(w[0], [[b + p, EL]]), b: g(w[1], [[b + 2 * (w[0] - b), EL]]), c: g(w[2], [[b + 3 * (w[0] - b), EL]]), d: g(n, [[n - 1, ES], [n + 1, TZ]]) }, hLG,
        { taschenrechner: true, bild: wtab(['Stunde', 0, 1, 2, 3], ['Bestand', zt(b), '?', '?', '?']), nachweis: [RG(`${b} · ${zt(f)} = {{a}}`, `{{a}} · ${zt(f)} = {{b}}`, `{{b}} · ${zt(f)} = {{c}}`), SCHW(b, f, ziel, { strikt: true, luecke: 'd' })] }); },
    () => { const kn = kind(), K = wahl([1000, 2000]);
      return aw(Z(`${kn} legt ${eu(K)} zu 10 % Zinsen im Jahr an.`, `${kn} sagt: „Nach 10 Jahren ist es zum ersten Mal doppelt so viel.“`, 'Beurteile die Aussage mit der Tabelle.'), 'Stimmt nicht. Es dauert 8 Jahre.', [['Stimmt.', VP], ['Stimmt nicht. Es dauert 7 Jahre.', ES]], H('G', 'Die Zinsen werden jedes Jahr mehr. Suche in der Tabelle den ersten Wert über dem Doppelten.', '100 € und 10 % mehr: 100 · 1,1 = 110. Dann 110 · 1,1 = 121.', 'Rechne das Doppelte aus. Suche in der Tabelle den ersten Wert, der mindestens so groß ist.'),
        { bild: wtab(['Jahr', 6, 7, 8, 9, 10], ['Guthaben in €', ...[6, 7, 8, 9, 10].map((i) => zt(Math.round(K * 1.1 ** i)))]), nachweis: [SCHW(K, 1.1, 2 * K)] }); },
  ]);

  const hLM = H('M', 'Stelle die Gleichung B₀ · qⁿ = Bₙ auf. Teile durch B₀ und rechne n = log(Bₙ : B₀) : log(q).', 'Schreibe B₀, q und den Zielwert auf. Löse nach n auf. Bei „zum ersten Mal“ rundest du auf den vollen Zeitschritt auf.');
  const frage = (steigt) => suche(() => { const b = wahl([1500, 2400, 5000, 12000, 36000]), p = steigt ? wahl([2.5, 3, 4, 6, 7.5]) : wahl([4, 6, 8, 12, 15]), f = steigt ? q(p) : runde(1 - p / 100, 4), ziel = b * (steigt ? wahl([1.5, 1.8, 2, 2.5, 3]) : wahl([0.75, 0.6, 0.5, 0.4, 0.25])), n = lg(ziel / b, f); return { b, p, f, ziel, n }; }, (y) => klar(y.n, 1) && Math.abs(y.n - Math.round(y.n)) > 0.08);
  S(L2, 'M', [
    () => { const x = frage(true), kn = kind();
      return zr([`${kn} legt ${eu(x.b)} zu ${pz(x.p)} Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto.`, `Berechne mit dem Logarithmus, nach wie vielen Jahren ${eu(x.ziel)} erreicht sind.`], x.n, 1, [[((x.ziel / x.b - 1) * 100) / x.p, EL], [lg(x.f, x.ziel / x.b), LB], [x.ziel / x.b / x.f, LG]], hLM, { einheit: 'Jahre', nachweis: [WERT(`log(${zt(x.ziel)} : ${x.b}) : log(${zt(x.f)})`, { stellen: 1 })] }); },
    () => { const x = frage(true), n = Math.ceil(x.n);
      return TR(zg(Z(`Eine Stadt hat ${zt(x.b)} Einwohner. Die Zahl wächst jedes Jahr um ${pz(x.p)}.`, `Berechne, nach wie vielen vollen Jahren die Stadt zum ersten Mal mehr als ${zt(x.ziel)} Einwohner hat.`), n, [[n - 1, ES], [Math.ceil(((x.ziel / x.b - 1) * 100) / x.p), EL], [n + 1, TZ]], hLM, { einheit: 'Jahre', nachweis: [SCHW(x.b, x.f, x.ziel, { strikt: true })] })); },
    () => { const x = suche(() => ({ b: wahl([200, 300, 400, 500]), p: wahl([12, 15, 18, 20, 25]), ziel: wahl([20, 40, 50, 60]) }), (y) => { const n = lg(y.ziel / y.b, 1 - y.p / 100); return Math.abs(n - Math.round(n)) > 0.08; }), f = 1 - x.p / 100, n = Math.ceil(lg(x.ziel / x.b, f));
      return TR(zg(Z(`Im Blut sind ${x.b} mg eines Medikaments. Jede Stunde werden ${pz(x.p)} davon abgebaut.`, `Berechne, nach wie vielen vollen Stunden zum ersten Mal weniger als ${x.ziel} mg im Blut sind.`), n, [[n - 1, ES], [Math.ceil(((1 - x.ziel / x.b) * 100) / x.p), EL], [n + 1, TZ]], hLM, { einheit: 'h', nachweis: [SCHW(x.b, f, x.ziel, { strikt: true })] })); },
    () => { const p = wahl([3, 4, 5, 6]), c = wahl([2, 3, 4]), was = c === 2 ? 'verdoppelt' : c === 3 ? 'verdreifacht' : 'vervierfacht', f = q(p);
      return aw(Z(`Ein Kapital wird zu ${pz(p)} Zinsen im Jahr angelegt. Die Zinsen bleiben auf dem Konto.`, `Kreuze die Rechnung für die Zeit an, in der sich das Kapital ${was}.`), `log(${c}) : log(${zt(f)})`, [[`log(${zt(f)}) : log(${c})`, LB], [`${c} : ${zt(f)}`, LG], [`${(c - 1) * 100} : ${p}`, VP]], hLM, { taschenrechner: true, nachweis: [WERT(`log(${c}) : log(${zt(f)})`)] }); },
    () => { const x = frage(true), kn = kind();
      return luecken(heft(`${kn} legt ${eu(x.b)} zu ${pz(x.p)} Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto. ${kn} möchte ${eu(x.ziel)} erreichen.`, 'Stelle die Exponentialgleichung auf und löse sie mit dem Logarithmus. Schreibe einen Antwortsatz mit vollen Jahren.', EINE, 'Kontrollwert: n ≈ {{a}}', 'Volle Jahre: {{b}}'), { a: r(x.n, 1, [[((x.ziel / x.b - 1) * 100) / x.p, EL], [lg(x.f, x.ziel / x.b), LB]]), b: g(Math.ceil(x.n), [[Math.floor(x.n), ES]]) }, hLM,
        { nachweis: [WERT(`log(${zt(x.ziel)} : ${x.b}) : log(${zt(x.f)})`, { stellen: 1, luecke: 'a' }), SCHW(x.b, x.f, x.ziel, { luecke: 'b' })] }); },
    () => { const p = wahl([2, 3, 4]), kn = kind(), n = lg(0.5, 1 - p / 100), falsch = runde(lg(0.5, p / 100), 1);
      return urteil(Z(`Eine Stadt verliert jedes Jahr ${pz(p)} ihrer Einwohner. ${kn} berechnet, wann nur noch die Hälfte dort wohnt: n = log(0,5) : log(${zt(p / 100)}) ≈ ${zt(falsch)}.`, 'Beurteile die Rechnung.'), `log(0,5) : log(${zt(1 - p / 100)})`, falsch, n, 1, 'Jahre', FO, [[lg(2, 1 + p / 100), EA], [50 / p, HL]], hLM, { taschenrechner: true }); },
  ]);

  const hLE = H('E', 'Stelle für jede Entwicklung die Formel auf. Löse mit dem Logarithmus oder vergleiche zwei Entwicklungen mit einer Tabelle.');
  S(L2, 'E', [
    () => { const x = suche(() => ({ p: wahl([8, 12, 15, 18, 22]), c: wahl([3, 5, 10]) }), (y) => klar(lg(y.c, q(y.p)), 1)), was = x.c === 3 ? 'verdreifacht' : x.c === 5 ? 'verfünffacht' : 'verzehnfacht';
      return zr([`Ein Bestand wächst jeden Tag um ${pz(x.p)}.`, `Berechne, nach wie vielen Tagen er sich ${was} hat.`], lg(x.c, q(x.p)), 1, [[((x.c - 1) * 100) / x.p, EL], [lg(q(x.p), x.c), LB], [x.c / q(x.p), LG]], hLE, { einheit: 'Tage', nachweis: [WERT(`log(${x.c}) : log(${zt(q(x.p))})`, { stellen: 1 })] }); },
    () => { const x = frage(true), n = Math.ceil(x.n), kn = kind();
      return luecken(Z(`${kn} legt ${eu(x.b)} zu ${pz(x.p)} Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto. ${kn} möchte mindestens ${eu(x.ziel)} haben.`, 'Berechne die Zeit mit dem Logarithmus und das Guthaben nach den nötigen vollen Jahren.', 'Runde die Zeit auf eine Stelle nach dem Komma und das Guthaben auf Cent.', 'Zeit: n ≈ {{a}} Jahre', 'Nötige volle Jahre: {{b}}', 'Guthaben dann: {{c}} €'), { a: r(x.n, 1, [[((x.ziel / x.b - 1) * 100) / x.p, EL]]), b: g(n, [[n - 1, ES]]), c: r(x.b * x.f ** n, 2, [[x.b * x.f ** (n - 1), ES], [x.ziel, SS]]) }, hLE,
        { nachweis: [WERT(`log(${zt(x.ziel)} : ${x.b}) : log(${zt(x.f)})`, { stellen: 1, luecke: 'a' }), SCHW(x.b, x.f, x.ziel, { luecke: 'b' }), WERT(`${x.b} · ${pot(x.f, n)}`, { stellen: 2, luecke: 'c' })] }); },
    () => { const x = suche(() => { const a = wahl([40000, 50000, 64000]), b = a * wahl([1.2, 1.25, 1.5]), pa = wahl([1.5, 2, 2.5, 3]), pb = wahl([0.5, 1, 1.5]), f = q(pa) / (1 - pb / 100); return { a, b, pa, pb, f, n: schwelle(a, f, b, true) }; }, (y) => y.n >= 4 && y.n <= 15 && Math.abs(y.a * y.f ** y.n - y.b) > 0.004 * y.b && Math.abs(y.a * y.f ** (y.n - 1) - y.b) > 0.004 * y.b);
      return TR(zg(Z(`Stadt A hat ${zt(x.a)} Einwohner und wächst jedes Jahr um ${pz(x.pa)}. Stadt B hat ${zt(x.b)} Einwohner und schrumpft jedes Jahr um ${pz(x.pb)}.`, 'Bestimme mit einer Tabelle, nach wie vielen Jahren Stadt A zum ersten Mal mehr Einwohner hat als Stadt B.'), x.n, [[x.n - 1, ES], [x.n + 1, TZ], [Math.ceil(lg(x.b / x.a, q(x.pa))), SS]], hLE, { einheit: 'Jahre', nachweis: [SCHW(x.a, x.f, x.b, { strikt: true }), FREI('A überholt B, sobald der Bestand von A, mit dem Quotienten der beiden Faktoren hochgerechnet, den Bestand von B übertrifft.')] })); },
    () => { const p = wahl([3, 4, 5, 6]), f = q(p), d = Math.round(lg(2, f)), kn = kind(), w = lg(3, f);
      return urteil(Z(`Bei ${pz(p)} Zinseszinsen verdoppelt sich ein Kapital in etwa ${d} Jahren. ${kn} sagt: „Dann verdreifacht es sich in ${zt(d * 1.5)} Jahren.“`, 'Beurteile die Aussage.'), `log(3) : log(${zt(f)})`, d * 1.5, w, 1, 'Jahre', EL, [[d * 2, EL], [lg(1.5, f), SS]], hLE, { taschenrechner: true }); },
    () => { const x = suche(() => ({ b: wahl([300, 400, 500, 600]), p: wahl([14, 18, 22, 26]), ziel: wahl([40, 50, 60, 80]) }), (y) => { const n = lg(y.ziel / y.b, 1 - y.p / 100); return klar(n, 1) && Math.abs(n - Math.round(n)) > 0.08; }), f = 1 - x.p / 100, n = lg(x.ziel / x.b, f);
      return luecken(heft(`Im Blut sind ${x.b} mg eines Medikaments. Jede Stunde werden ${pz(x.p)} davon abgebaut. Das Medikament wirkt, solange mindestens ${x.ziel} mg im Blut sind.`, 'Stelle die Exponentialgleichung auf und löse sie. Gib an, in welcher vollen Stunde die Wirkung endet, und prüfe mit einer Wertetabelle.', EINE, 'Kontrollwert: n ≈ {{a}}', 'Weniger als die nötige Menge sind es zum ersten Mal nach {{b}} vollen Stunden.'), { a: r(n, 1, [[((1 - x.ziel / x.b) * 100) / x.p, EL], [lg(f, x.ziel / x.b), LB]]), b: g(Math.ceil(n), [[Math.floor(n), ES]]) }, hLE,
        { nachweis: [WERT(`log(${x.ziel} : ${x.b}) : log(${zt(f)})`, { stellen: 1, luecke: 'a' }), SCHW(x.b, f, x.ziel, { strikt: true, luecke: 'b' })] }); },
    () => aussagen(['Ein Bestand wächst jedes Jahr um 5 %.'], [['Von 100 auf 200 dauert es genauso lange wie von 200 auf 400.', true], ['Für die Zeit bis zur Verdopplung gilt n = log(2) : log(1,05) ≈ 14,2.', true], ['Zum ersten Mal mehr als das Doppelte ist nach 14 vollen Jahren da.', false, ES], ['Der Anfangsbestand spielt für die Zeit bis zur Verdopplung keine Rolle.', true], ['Bei 10 % Wachstum im Jahr dauert die Verdopplung genau halb so lange.', false, VP]], hLE,
      { taschenrechner: true, nachweis: [RG('log(2) : log(1,05) ≈ 14,2', 'log(2) : log(1,1) ≈ 7,3', '1,05¹⁴ ≈ 1,98', '1,05¹⁵ ≈ 2,08')] }),
  ]);

  // ================= H1: Verdopplungszeit und Halbwertzeit =================
  const hHF = H('F', 'Nach jeder Halbwertzeit ist noch die Hälfte da. Nach jeder Verdopplungszeit ist es doppelt so viel.', ['Halbieren von 80 aus: 80 · 0,5 = 40. Dann 40 · 0,5 = 20.', 'Verdoppeln von 30 aus: 30 · 2 = 60. Dann 60 · 2 = 120.'], 'Gehe in der Tabelle von Spalte zu Spalte. Halbiere oder verdopple bei jedem Schritt.');
  const EINH = [[20, 'Minuten', 'min'], [3, 'Stunden', 'h'], [5, 'Tagen', 'Tage'], [4, 'Stunden', 'h']];
  S(H1, 'F', [
    () => { const [T, lang, kurz] = wahl(EINH), b = wahl([50, 100, 300]);
      return zg(Z('Die Tabelle zeigt das Wachstum von Bakterien.', 'Gib die Verdopplungszeit an.'), T, [[2, SF], [3 * T, TZ]], H('F', 'Die Verdopplungszeit ist die Zeit, in der sich die Anzahl verdoppelt. Vergleiche zwei Nachbarn.', 'Von 100 auf 200 ist es doppelt so viel: 100 · 2 = 200.', 'Suche zwei Spalten, in denen sich die Anzahl verdoppelt. Lies ab, wie viel Zeit dazwischen liegt.'),
        { einheit: kurz, bild: wtab([`Zeit in ${lang}`, 0, T, 2 * T, 3 * T], ['Anzahl', b, b * 2, b * 4, b * 8]), nachweis: [RG(`${b} · 2 = ${b * 2}`, `${T} − 0 = ${T}`), { art: 'frei', grund: 'Von Spalte zu Spalte verdoppelt sich die Anzahl, dazwischen liegt immer die gleiche Zeit.', loesung: true }] }); },
    () => { const T = wahl([2, 3, 4]), b = wahl([400, 800]);
      return zg(Z('Das Bild zeigt den Abbau eines Stoffes.', 'Die rote Linie zeigt die Hälfte vom Anfang.', 'Lies die Halbwertzeit ab.'), T, [[2 * T, TZ], [b / 2, SF]], H('F', 'Die Halbwertzeit ist die Zeit, nach der noch die Hälfte da ist. Gehe an der roten Linie bis zum Graphen.', 'Die rote Linie trifft den Graphen. Unter diesem Punkt liest du die Zeit ab.', 'Gehe auf der roten Linie nach rechts bis zum Graphen. Gehe dann senkrecht nach unten zur Achse.'),
        { einheit: 'Tage', bild: kurve(['Zeit in Tagen', 4 * T, T], ['Menge in mg', b, b / 4, b / 8], [{ b0: b, q: 0.5 ** (1 / T) }], { linien: [{ y: b / 2, t: 'die Hälfte' }] }), nachweis: [ABL({ y: b / 2 })] }); },
    () => { const T = wahl([8, 6, 5]), b = wahl([80, 160, 240, 400]);
      return zg(Z(`Ein Stoff hat eine Halbwertzeit von ${T} Tagen.`, `Am Anfang sind es ${b} mg.`, `Berechne die Menge nach ${3 * T} Tagen.`), b / 8, [[b / 4, SS], [b / 6, EN], [b / 3, HL]], hHF, { einheit: 'mg', bild: wtab(['Zeit in Tagen', 0, T, 2 * T, 3 * T], ['Menge in mg', b, b / 2, '?', '?']), nachweis: [WERT(`${b} · 0,5³`)] }); },
    () => { const T = wahl([2, 3, 6]), b = wahl([25, 40, 150]);
      return tabelle(Z(`Die Verdopplungszeit ist ${T} Stunden.`, 'Ergänze die Tabelle.'), ['Zeit in Stunden', 'Anzahl'], [[0, b], [T, L('a')], [2 * T, L('b')], [3 * T, L('c')]], { a: g(b * 2, [[b + T, EL]]), b: g(b * 4, [[b * 3, EL]]), c: g(b * 8, [[b * 4, EL], [b * 6, EN]]) }, hHF, { nachweis: [RG(`${b} · 2 = {{a}}`, '{{a}} · 2 = {{b}}', '{{b}} · 2 = {{c}}')] }); },
    () => { const T = wahl([6, 4, 10]), b = wahl([200, 400, 600]);
      return zg(Z(`Ein Medikament hat eine Halbwertzeit von ${T} Stunden.`, `Am Anfang sind es ${b} mg.`, `Gib an, nach wie vielen Stunden noch ${b / 4} mg da sind.`), 2 * T, [[T * 1.5, HL], [3 * T, TZ], [T, SS]], hHF, { einheit: 'h', bild: wtab(['Zeit in Stunden', 0, T, '?'], ['Menge in mg', b, b / 2, b / 4]), nachweis: [RG(`${b} · 0,5 · 0,5 = ${b / 4}`, `2 · ${T} = ${2 * T}`), { art: 'frei', grund: 'Ein Viertel ist nach zwei Halbwertzeiten da.', loesung: true }] }); },
    () => { const T = wahl([5, 8, 30]);
      return aw(Z(`Ein Stoff hat eine Halbwertzeit von ${T} Jahren.`, `Kreuze an, wie viel nach ${2 * T} Jahren noch da ist.`), 'ein Viertel', [['nichts mehr', HL], ['die Hälfte', SS]], hHF, { bild: wtab(['Zeit in Jahren', 0, T, 2 * T], ['Anteil', '1', '1⁄2', '?']), nachweis: [RG('0,5 · 0,5 = 0,25'), FREI('Nach zwei Halbwertzeiten ist die Hälfte von der Hälfte da.')] }); },
  ]);

  const hHG = H('G', 'Zähle die Halbwertzeiten. Nach k Halbwertzeiten halbierst du k-mal.', ['3 Halbwertzeiten von 80 aus: 80 · 0,5 · 0,5 · 0,5 = 10.', '2 Verdopplungszeiten von 30 aus: 30 · 2 · 2 = 120.'], 'Teile die Zeit durch die Halbwertzeit. So oft halbierst du den Bestand.');
  S(H1, 'G', [
    () => { const T = wahl([4, 6, 12]), k = wahl([3, 4, 5]), b = wahl([64, 96, 160, 320]);
      return zg(Z(`Ein Stoff hat eine Halbwertzeit von ${T} Stunden.`, `Am Anfang sind es ${b} mg.`, `Berechne die Menge nach ${k * T} Stunden.`), b / 2 ** k, [[b / (2 * k), EN], [b / 2, SS], [b / k, HL]], hHG, { einheit: 'mg', nachweis: [WERT(`${b} · 0,5${hochW(k)}`)] }, 4); },
    () => { const T = wahl([2, 3, 5]);
      return zg(Z('Das Bild zeigt ein exponentielles Wachstum.', 'Lies die Verdopplungszeit ab.'), T, [[2 * T, TZ], [2, SF]], H('G', 'Suche links den doppelten Anfangsbestand. Gehe zum Graphen und dann nach unten.', 'Der Anfangsbestand ist 100. Das Doppelte ist 100 · 2 = 200.', 'Lies den Anfangsbestand ab und verdopple ihn. Lies am Graphen die Zeit zu diesem Wert ab.'),
        { einheit: 'Tage', bild: kurve(['Zeit in Tagen', 3 * T, T], ['Anzahl', 800, 200, 100], [{ b0: 100, q: 2 ** (1 / T) }]), nachweis: [ABL({ y: 200 })] }); },
    () => { const [T, ges, k] = wahl([[20, 2, 6], [30, 2, 4], [15, 1, 4], [20, 1, 3], [30, 3, 6]]), b = wahl([50, 100, 200]);
      return zg(Z(`Bakterien haben eine Verdopplungszeit von ${T} Minuten.`, `Am Anfang sind es ${b}.`, `Berechne die Anzahl nach ${ges} ${ges === 1 ? 'Stunde' : 'Stunden'}.`), b * 2 ** k, [[b * 2 * k, EN], [b * k, EL], [b * 2 ** (k - 1), SS]], H('G', 'Rechne die Zeit in Minuten um. Zähle dann die Verdopplungszeiten.', '2 Verdopplungszeiten von 30 aus: 30 · 2 · 2 = 120.', 'Teile die Minuten durch die Verdopplungszeit. So oft verdoppelst du die Anzahl.'), { nachweis: [WERT(`${b} · 2${hochW(k)}`), RG(`${ges} · 60 : ${T} = ${k}`)] }); },
    () => { const k = wahl([2, 3, 4, 5]);
      return zg(Z(`Von einem Stoff ist noch 1⁄${2 ** k} da.`, 'Gib an, wie viele Halbwertzeiten vergangen sind.'), k, [[2 ** k / 2, LG], [2 ** k, SF]], hHG, { nachweis: [WERT(logt(2, 2 ** k))] }); },
    () => { const T = wahl([30, 12, 8]), b = wahl([400, 800]), k = 3;
      return zg(Z(`Ein radioaktiver Stoff hat eine Halbwertzeit von ${T} Jahren.`, `Am Anfang sind es ${b} g.`, `Berechne, nach wie vielen Jahren noch ${b / 8} g da sind.`), k * T, [[2 * T, TZ], [T * 1.75, HL], [8 * T, LG]], hHG, { einheit: 'Jahre', bild: wtab(['Zeit in Jahren', 0, T, 2 * T, '?'], ['Menge in g', b, b / 2, b / 4, b / 8]), nachweis: [RG(`${b} · 0,5³ = ${b / 8}`, `3 · ${T} = ${3 * T}`), { art: 'frei', grund: 'Ein Achtel ist nach drei Halbwertzeiten da.', loesung: true }] }); },
    () => { const T = wahl([2, 3, 4]), kn = kind();
      return aw(Z(`Ein Stoff hat eine Halbwertzeit von ${T} Tagen.`, `${kn} sagt: „Nach ${2 * T} Tagen ist nichts mehr da.“`, 'Beurteile die Aussage mit dem Bild.'), 'Stimmt nicht. Es ist noch ein Viertel da.', [['Stimmt.', HL], ['Stimmt nicht. Es ist noch die Hälfte da.', SS]], hHG,
        { bild: kurve(['Zeit in Tagen', 4 * T, T], ['Menge in mg', 800, 200, 100], [{ b0: 800, q: 0.5 ** (1 / T) }]), nachweis: [RG('0,5² = 0,25'), FREI('Nach zwei Halbwertzeiten ist die Hälfte von der Hälfte da.')] }); },
  ]);

  const hHM = H('M', 'Verdopplungszeit: qⁿ = 2, also n = log(2) : log(q). Halbwertzeit: qⁿ = 0,5, also n = log(0,5) : log(q).', 'Bilde den Faktor q. Setze in n = log(2) : log(q) oder n = log(0,5) : log(q) ein.');
  S(H1, 'M', [
    () => { const p = suche(() => wahl([2, 3, 4, 5, 6, 8, 12, 15]), (y) => klar(lg(2, q(y)), 1));
      return zr([`Ein Bestand wächst jedes Jahr um ${pz(p)}.`, 'Berechne die Verdopplungszeit.'], lg(2, q(p)), 1, [[100 / p, VP], [2 / q(p), LG], [lg(q(p), 2), LB]], hHM, { einheit: 'Jahre', nachweis: [WERT(`log(2) : log(${zt(q(p))})`, { stellen: 1 })] }); },
    () => { const p = suche(() => wahl([4, 5, 8, 10, 12, 15, 20, 30]), (y) => klar(lg(0.5, 1 - y / 100), 1)), f = 1 - p / 100;
      return zr([`Ein Stoff zerfällt. Jeden Tag nimmt die Menge um ${pz(p)} ab.`, 'Berechne die Halbwertzeit.'], lg(0.5, f), 1, [[50 / p, HL], [lg(2, 1 + p / 100), EA], [lg(f, 0.5), LB]], hHM, { einheit: 'Tage', nachweis: [WERT(`log(0,5) : log(${zt(f)})`, { stellen: 1 })] }); },
    () => { const x = suche(() => ({ T: wahl([8, 6, 12, 30]), b: wahl([100, 250, 400]), t: wahl([10, 20, 15, 45, 50]) }), (y) => y.t % y.T !== 0 && klar(y.b * 0.5 ** (y.t / y.T), 1)), w = x.b * 0.5 ** (x.t / x.T);
      return zr([`Ein Stoff hat eine Halbwertzeit von ${x.T} Tagen. Am Anfang sind es ${x.b} mg.`, `Berechne die Menge nach ${x.t} Tagen.`], w, 1, [[x.b - (x.b / 2) * (x.t / x.T), HL], [x.b * 0.5 ** (x.T / x.t), LV], [x.b * 0.5 ** Math.floor(x.t / x.T), SS]], H('M', 'Nach t Tagen sind t : T Halbwertzeiten vergangen. Diese Zahl ist der Exponent von 0,5.', 'Teile die Zeit durch die Halbwertzeit. Rechne dann B₀ · 0,5 hoch dieses Ergebnis.'), { einheit: 'mg', nachweis: [WERT(`${x.b} · 0,5${hochW(x.t)}⁄${hochW(x.T)}`, { stellen: 1 })] }); },
    () => { const p = wahl([3, 4, 6, 8]), f = q(p);
      return aw(Z(`Ein Bestand wächst jedes Jahr um ${pz(p)}.`, 'Kreuze die Rechnung für die Verdopplungszeit an.'), `log(2) : log(${zt(f)})`, [[`log(${zt(f)}) : log(2)`, LB], [`100 : ${p}`, VP], [`2 : ${zt(f)}`, LG]], hHM, { taschenrechner: true, nachweis: [WERT(`log(2) : log(${zt(f)})`)] }); },
    () => { const [p1, p2] = wahl([[3, 6], [2, 4], [4, 8], [5, 10]]);
      return luecken(Z('Ein Kapital wird mit Zinseszinsen angelegt.', 'Berechne die Verdopplungszeit für beide Zinssätze.', EINE, `Bei ${pz(p1)}: {{a}} Jahre`, `Bei ${pz(p2)}: {{b}} Jahre`), { a: r(lg(2, q(p1)), 1, [[100 / p1, VP], [lg(q(p1), 2), LB]]), b: r(lg(2, q(p2)), 1, [[100 / p2, VP], [lg(2, q(p1)) / 2, EL]]) }, hHM,
        { nachweis: [WERT(`log(2) : log(${zt(q(p1))})`, { stellen: 1, luecke: 'a' }), WERT(`log(2) : log(${zt(q(p2))})`, { stellen: 1, luecke: 'b' })] }); },
    () => aussagen(['Prüfe die Aussagen zu Verdopplungszeit und Halbwertzeit.'], [['Nach 3 Halbwertzeiten ist noch ein Achtel da.', true], ['Nach 7 Halbwertzeiten ist weniger als 1 % da.', true], ['Bei 10 % Wachstum im Jahr ist die Verdopplungszeit 10 Jahre.', false, VP], ['Nach 2 Halbwertzeiten ist nichts mehr da.', false, HL]], hHM,
      { taschenrechner: true, nachweis: [RG('0,5³ = 0,125', '0,5⁷ = 0,0078125', 'log(2) : log(1,1) ≈ 7,3', '0,5² = 0,25')] }),
  ]);

  const hHE = H('E', 'Aus der Halbwertzeit T folgt der Faktor: qᵀ = 0,5, also ist q die T-te Wurzel aus 0,5.');
  S(H1, 'E', [
    () => { const T = suche(() => wahl([3, 4, 5, 6, 8, 12]), (y) => klar((1 - 0.5 ** (1 / y)) * 100, 1)), w = (1 - 0.5 ** (1 / T)) * 100;
      return zr([`Ein Stoff hat eine Halbwertzeit von ${T} Jahren.`, 'Berechne, um wie viel Prozent die Menge jedes Jahr abnimmt.'], w, 1, [[50 / T, HL], [0.5 ** (1 / T) * 100, SF], [(1 - 0.5 ** T) * 100, LV]], hHE, { einheit: '%', nachweis: [WERT(`(1 − ${hochW(T)}√0,5) · 100`, { stellen: 1 })] }); },
    () => { const T = suche(() => wahl([3, 4, 5, 7, 9, 14]), (y) => klar((2 ** (1 / y) - 1) * 100, 1)), w = (2 ** (1 / T) - 1) * 100;
      return zr([`Ein Bestand hat eine Verdopplungszeit von ${T} Tagen.`, 'Berechne, um wie viel Prozent er jeden Tag wächst.'], w, 1, [[100 / T, VP], [2 ** (1 / T) * 100, SF], [50 / T, HL]], hHE, { einheit: '%', nachweis: [WERT(`(${hochW(T)}√2 − 1) · 100`, { stellen: 1 })] }); },
    () => { const t = suche(() => wahl([1000, 1500, 2000, 3000, 4000]), (y) => klar(100 * 0.5 ** (y / 5730), 1));
      return luecken(Z('Kohlenstoff C-14 hat eine Halbwertzeit von 5730 Jahren. Mit ihm bestimmt man das Alter von Funden.', `Berechne, wie viel Prozent des C-14 nach ${t} Jahren noch da sind. Bestimme das Alter eines Fundes, in dem noch 25 % sind.`, EINE, `Nach ${t} Jahren: {{a}} %`, 'Alter bei 25 %: {{b}} Jahre'), { a: r(100 * 0.5 ** (t / 5730), 1, [[100 - (50 * t) / 5730, HL], [100 * 0.5 ** (5730 / t), LV]]), b: g(11460, [[8595, HL], [5730, SS], [22920, LG]]) }, hHE,
        { nachweis: [WERT(`100 · 0,5${hochW(t)}⁄⁵⁷³⁰`, { stellen: 1, luecke: 'a' }), RG('0,5² = 0,25', '2 · 5730 = {{b}}')] }); },
    () => aussagen(['Für einen Bestand gilt Bₙ = B₀ · qⁿ mit q > 1. Begründe mit der Gleichung B₀ · qⁿ = 2 · B₀.'], [['Die Verdopplungszeit hängt nicht vom Anfangsbestand ab.', true], ['Teilt man die Gleichung durch B₀, dann bleibt qⁿ = 2.', true], ['Wer den Anfangsbestand verdoppelt, halbiert die Verdopplungszeit.', false, SS], ['Die Verdopplungszeit hängt nur vom Wachstumsfaktor ab.', true], ['Bei halber Zunahme in Prozent ist die Verdopplungszeit genau doppelt so lang.', false, VP]], hHE,
      { taschenrechner: true, nachweis: [RG('log(2) : log(1,1) ≈ 7,3', 'log(2) : log(1,05) ≈ 14,2'), FREI('In qⁿ = 2 kommt der Anfangsbestand nicht mehr vor.')] }),
    () => { const x = suche(() => ({ t: wahl([6, 10, 12, 20]), rest: wahl([35, 40, 60, 70, 80]) }), (y) => klar((y.t * Math.log(0.5)) / Math.log(y.rest / 100), 1)), T = (x.t * Math.log(0.5)) / Math.log(x.rest / 100);
      return zr([`Von einem Stoff sind nach ${x.t} Tagen noch ${x.rest} % da. Er zerfällt exponentiell.`, 'Berechne die Halbwertzeit.'], T, 1, [[(x.t * 50) / (100 - x.rest), HL], [(x.t * Math.log(x.rest / 100)) / Math.log(0.5), LB], [x.t / 2, SS]], H('E', 'Für den Faktor je Tag gilt q hoch t = Rest. Die Halbwertzeit ist dann log(0,5) : log(q).'), { einheit: 'Tage', nachweis: [WERT(`${x.t} · log(0,5) : log(${zt(x.rest / 100)})`, { stellen: 1 })] }); },
    () => { const T = wahl([4, 5, 8]), kn = kind(), w = (1 - 0.5 ** (1 / T)) * 100;
      return urteil(Z(`Ein Medikament hat eine Halbwertzeit von ${T} Stunden. ${kn} sagt: „In ${T} Stunden werden 50 % abgebaut, also in jeder Stunde ${zt(50 / T)} %.“`, 'Beurteile die Aussage.'), `(1 − ${hochW(T)}√0,5) · 100`, 50 / T, w, 1, '%', HL, [[0.5 ** (1 / T) * 100, SF], [100 / T, VP], [(1 - 0.5 ** T) * 100, LV]], hHE, { taschenrechner: true }); },
  ]);
}
