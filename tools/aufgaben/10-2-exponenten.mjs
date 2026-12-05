// Aufgaben zu 10.2.1 „Potenzen mit einer ganzen Zahl als Exponent“ (N1, N2) nach ADR 0087.
// N1: Potenzen mit negativem Exponenten als Bruch schreiben und berechnen, auch mit dem Exponenten 0.
// N2: Potenzen mit ganzem Exponenten vergleichen und ordnen, mit Vorzeichen, Klammern und Brüchen als Basis.

import { S, H, Z, zz, wahl, mische, kind, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, fz, hoch,
  NV, KV, NU, ME, VT, VZ, MK, KU, SU, VN, EA, P, BT, aus, RG, WERT, AUSSAGEN, PAARE, EXTREM, FREI, pterm, pwahl, kuerze } from './10-2-gemeinsam.mjs';

const N1 = '10.2.1-N1', N2 = '10.2.1-N2';

export function exponenten10() {
  // ================= N1: negativer Exponent, Exponent 0 =================
  const hF = H('F', 'Ein negativer Exponent heißt: 1 geteilt durch die Potenz. Die Zahl wird dadurch nicht negativ. Der Exponent 0 gibt immer 1.',
    ['2⁻³ = {1⁄2³} = 1⁄8. Im Nenner steht 2 · 2 · 2.', '3⁻² = {1⁄3²} = 1⁄9. Im Nenner steht 3 · 3.'],
    'Schreibe zuerst den Bruch mit der Potenz im Nenner. Rechne dann den Nenner aus.');
  S(N1, 'F', [
    () => { const b = wahl([2, 3, 5, 10]);
      return luecken(Z(`Von Zeile zu Zeile wird durch ${b} geteilt.`, `${b}³ = ${b ** 3}`, `${b}² = ${b ** 2}`, `${b}¹ = ${b}`, `Ergänze: ${b}⁰ = {{a}}`), { a: lk(1, [[0, NU], [b, ME]]) }, hF, { nachweis: RG(`${b}⁰ = {{a}}`) }); },
    () => { const [b, e] = wahl([[2, 2], [2, 3], [3, 2], [4, 2], [5, 2], [2, 4], [3, 3], [6, 2]]);
      return luecken(Z(`Im Nenner steht ${aus(b, e)}.`, `Ergänze: ${P(b, -e)} = ${BT(1, P(b, e))} = 1⁄{{n}}`), { n: lk(b ** e, [[b * e, ME]]) }, hF, { nachweis: RG(`${P(b, -e)} = 1⁄{{n}}`) }); },
    () => { const [b, e] = wahl([[3, 4], [2, 5], [5, 3], [7, 2], [4, 3], [6, 4], [10, 5]]);
      return luecken(Z('Schreibe als Potenz mit negativem Exponenten.', `Ergänze den Exponenten: ${BT(1, P(b, e))} = ${b}{{hoch}}`), { hoch: lk(-e, [[e, KV]]) }, hF, { nachweis: RG(`${BT(1, P(b, e))} = ${b}{{hoch}}`) }); },
    () => { const [b, e] = wahl([[4, 2], [3, 2], [2, 3], [5, 2], [2, 4], [10, 2]]);
      return wahl1(Z(`${P(b, -e)} heißt: 1 geteilt durch ${aus(b, e)}.`, `Kreuze den Wert von ${P(b, -e)} an.`), `1⁄${b ** e}`, [[zt(-(b ** e)), NV], [String(b ** e), KV]], hF, { nachweis: WERT(P(b, -e)) }); },
    () => { const e = zz(1, 4);
      return luecken(Z(`Im Nenner steht ${e === 1 ? '10' : aus(10, e)}.`, `Ergänze: ${P(10, -e)} = 1⁄{{n}}`, `Schreibe als Dezimalzahl: ${P(10, -e)} = {{a}}`), { n: lk(10 ** e, [[10 * e, ME]]), a: lk(`0,${'0'.repeat(e - 1)}1`, [[`0,${'0'.repeat(e)}1`, 'potenz-nullen'], [zt(-(10 ** e)), NV]]) }, hF, { nachweis: RG(`${P(10, -e)} = 1⁄{{n}}`, `${P(10, -e)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 4, 5]);
      return zuordnen('Ordne jeder Potenz ihren Wert zu.', [[P(b, -1), `1⁄${b}`], [P(b, -2), `1⁄${b * b}`], [P(b, 0), '1'], [P(b, 2), String(b * b)]].slice(0, 4), hF, { nachweis: PAARE }); },
  ]);
  const hG = H('G', 'Ein negativer Exponent heißt Kehrwert: 1 geteilt durch die Potenz mit positivem Exponenten. Das gilt auch für Variablen. Jede Zahl außer 0 hoch 0 ist 1.',
    ['4⁻² = {1⁄4²} = 1⁄16.', '{1⁄x³} = x⁻³.', '5⁻² = {1⁄5²} = 1⁄25.'],
    'Schreibe die Potenz als Bruch mit 1 im Zähler. Der Exponent im Nenner ist dann positiv.');
  S(N1, 'G', [
    () => { const [b, e] = wahl([[2, 3], [3, 2], [4, 2], [5, 2], [2, 4], [2, 5], [3, 3], [6, 2], [10, 3], [7, 2]]);
      return luecken(`Berechne: ${P(b, -e)} = {{z}}⁄{{n}}`, { z: lk(1, [[b, VT]]), n: lk(b ** e, [[b * e, ME]]) }, hG, { nachweis: RG(`${P(b, -e)} = {{z}}⁄{{n}}`) }); },
    () => { const v = wahl(['x', 'a', 'y', 'b']), e = zz(2, 9);
      return luecken(Z('Schreibe als Potenz mit negativem Exponenten.', `Ergänze den Exponenten: ${BT(1, P(v, e))} = ${v}{{hoch}}`), { hoch: lk(-e, [[e, KV]]) }, hG, { nachweis: RG(`${BT(1, P(v, e))} = ${v}{{hoch}}`) }); },
    () => { const [b, e] = wahl([[2, 3], [2, 2], [3, 2], [2, 4], [3, 3], [2, 5], [5, 2], [4, 3]]), w = b ** e, neg = e % 2 === 1;
      return wahl1(`Kreuze den Wert von ${P(-b, -e)} an.`, neg ? `−1⁄${w}` : `1⁄${w}`, [[neg ? `1⁄${w}` : `−1⁄${w}`, VZ], [neg ? zt(-w) : String(w), KV]], hG, { nachweis: WERT(P(-b, -e)) }); },
    () => { const b = zz(3, 9), c = zz(2, 9);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`${b}⁰ = 1`, true], [`${b}⁰ = 0`, false, NU], [`${b}¹ = ${b}`, true], [`${c}⁻¹ = −${c}`, false, NV]]), hG); },
    () => { const [n, b, e] = wahl([[125, 5, 3], [81, 3, 4], [32, 2, 5], [64, 4, 3], [1000, 10, 3], [49, 7, 2], [27, 3, 3], [16, 2, 4], [36, 6, 2], [128, 2, 7]]);
      return luecken(Z('Schreibe als Potenz mit negativem Exponenten.', `Ergänze den Exponenten: 1⁄${n} = ${b}{{hoch}}`), { hoch: lk(-e, [[e, KV], [-(n / b), ME]]) }, hG, { nachweis: RG(`1⁄${n} = ${b}{{hoch}}`) }); },
    () => { const [b, e] = wahl([[2, 3], [3, 2], [2, 4], [5, 2], [4, 2], [10, 2]]), k = kind(), art = wahl([0, 1]), falsch = art ? zt(-(b ** e)) : zt(-b * e);
      return urteil(rechnet(k, `${P(b, -e)} = ${falsch}`), P(b, -e), falsch, `1⁄${b ** e}`, false, NV, [[String(b ** e), KV], [art ? zt(-b * e) : zt(-(b ** e)), NV]], hG); },
  ]);
  const hM = H('M', 'Der Kehrwert eines Bruchs entsteht durch Vertauschen von Zähler und Nenner: (2⁄3)⁻¹ = 3⁄2. Eine Vorzahl ohne Exponenten bleibt, wo sie ist.',
    'Bilde zuerst den Kehrwert der Basis. Rechne dann mit dem positiven Exponenten weiter.');
  S(N1, 'M', [
    () => { const [a, b, e] = wahl([[2, 3, 2], [3, 4, 2], [2, 5, 2], [3, 5, 2], [2, 3, 3], [4, 5, 2], [3, 2, 3], [5, 2, 2]]);
      return luecken(`Berechne: (${a}⁄${b})${P('', -e)} = {{z}}⁄{{n}}`, { z: lk(b ** e, [[a ** e, KV], [b * e, ME]]), n: lk(a ** e, [[b ** e, KV], [a * e, ME]]) }, hM, { nachweis: RG(`(${a}⁄${b})${P('', -e)} = {{z}}⁄{{n}}`) }); },
    () => { const v = wahl(['x', 'a', 'y']), k = zz(2, 9), e = zz(2, 7);
      return pterm(Z('Schreibe ohne Bruch.', `${BT(k, P(v, e))}`), `${k}${P(v, -e)}`, [v], [[`${k}${P(v, e)}`, KV], [`(${k}${v})${P('', -e)}`, VN], [`${P(v, -e)}`, SSF]], hM, { aus: BT(k, P(v, e)) }); },
    () => { const [b, e, w] = wahl([['0,5', 2, 4], ['0,1', 3, 1000], ['0,2', 2, 25], ['0,5', 3, 8], ['0,1', 2, 100], ['0,25', 1, 4], ['0,2', 3, 125], ['0,1', 4, 10000]]);
      return zl(`Berechne ${b}${P('', -e)}.`, w, [[-w, NV]], hM, { nachweis: WERT(`${b}${P('', -e)}`) }); },
    () => { const [u, v] = wahl([['a', 'b'], ['x', 'y'], ['p', 'q']]), k = zz(2, 7), e = zz(2, 5), f = zz(2, 4);
      return pwahl(Z('Kreuze den Term ohne negativen Exponenten an.', `${k}${P(u, -e)}${P(v, f)}`), BT(`${k}${P(v, f)}`, P(u, e)), [[BT(P(v, f), `${k}${P(u, e)}`), VN], [BT(`${k}${P(u, e)}`, P(v, f)), KV], [`−${k}${P(u, e)}${P(v, f)}`, NV]], hM, { aus: `${k}${P(u, -e)}${P(v, f)}` }); },
    () => { const [b, e, f] = wahl([[2, 3, 2], [2, 2, 1], [3, 2, 1], [2, 4, 3], [2, 3, 1], [5, 2, 1], [2, 4, 2]]), [z, n] = kuerze(1 + b ** (e - f), b ** e);
      return luecken(Z('Berechne.', `${P(b, -e)} + ${P(b, -f)} = {{z}}⁄{{n}}`), { z: lk(z, [[2, SU]]), n: lk(n, [[b ** (e + f), SU], [2 * b ** e, SU]]) }, hM, { nachweis: RG(`${P(b, -e)} + ${P(b, -f)} = {{z}}⁄{{n}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['(1⁄2)⁻¹ = 2', true], ['5⁻¹ = −5', false, NV], ['(−3)⁻² = 1⁄9', true], ['0,1⁻² = 100', true], ['4⁻² = −16', false, NV], ['2⁻³ = −6', false, ME], ['(2⁄5)⁻¹ = 5⁄2', true], ['10⁻² = 0,02', false, ME]]).slice(0, 5), hM),
  ]);
  const hE = H('E', 'Ein negativer Exponent wechselt die Seite des Bruchstrichs: Was oben mit negativem Exponenten steht, steht unten mit positivem, und umgekehrt.');
  S(N1, 'E', [
    () => { const [u, v] = wahl([['x', 'y'], ['a', 'b'], ['p', 'q']]), e = zz(2, 6), f = zz(2, 6);
      if (e === f) return null;
      return pwahl(Z('Alle Variablen stehen für Zahlen, die nicht 0 sind.', `Kreuze den Term an, der zu ${BT(P(u, -e), P(v, -f))} gleichwertig ist.`), BT(P(v, f), P(u, e)), [[BT(P(u, e), P(v, f)), KV], [`${P(u, e)}${P(v, f)}`, KV], [BT(P(v, e), P(u, f)), VT], [`−${BT(P(u, e), P(v, f))}`, NV]], hE, { aus: BT(P(u, -e), P(v, -f)) }); },
    () => { const [a, b, w] = wahl([[2, 3, '1,2'], [4, 4, 2], [3, 6, 2], [2, 6, '1,5'], [4, 12, 3], [5, 20, 4], [6, 12, 4], [10, 10, 5], [2, 8, '1,6'], [6, 3, 2]]);
      return zl(`Berechne (${P(a, -1)} + ${P(b, -1)})⁻¹.`, w, [[a + b, SU], [zt(-(a + b)), NV]], hE, { nachweis: WERT(`(${P(a, -1)} + ${P(b, -1)})⁻¹`) }); },
    () => aussagen(Z('Die Variable a steht für eine positive Zahl.', 'Kreuze alle Aussagen an, die für jede solche Zahl stimmen.'), mische([[`a⁻¹ = ${BT(1, 'a')}`, true], ['a⁻² < 0', false, NV], ['a⁰ = 1', true], ['a⁻¹ < a', false, KV], ['(a⁻¹)⁻¹ = a', true], [`a⁻² = ${BT(1, 'a²')}`, true], ['a⁻² = −a²', false, NV]]).slice(0, 5), hE, { kompetenz: ['argumentieren'] }),
    () => { const k = kind(), b = wahl([2, 3, 4, 5]);
      return auswahl(Z(`${k} sagt: „Eine Potenz mit negativem Exponenten ist immer eine negative Zahl.“`, 'Beurteile die Aussage.'),
        [opt(`Das stimmt nicht. Ein Gegenbeispiel ist ${P(b, -1)} = 1⁄${b}.`, true), opt(`Das stimmt. Zum Beispiel ist ${P(b, -1)} = −${b}.`, false, NV), opt(`Das stimmt nicht. Ein Gegenbeispiel ist ${P(b, -1)} = ${b}.`, false, KV), opt(`Das stimmt. Zum Beispiel ist ${P(b, -2)} = −${b * b}.`, false, NV)], hE,
        { nachweis: FREI('Gegenbeispiel: Der Kehrwert einer positiven Zahl ist positiv'), kompetenz: ['argumentieren'] }); },
    () => { const [g, b, e] = wahl([[8, 2, 3], [9, 3, 2], [27, 3, 3], [4, 2, 2], [16, 2, 4], [25, 5, 2], [32, 2, 5], [125, 5, 3]]);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze die Potenz an, die zu ${BT(1, `${g}ⁿ`)} gleichwertig ist.`), P(b, `−${e}n`), [[P(b, `${e}n`), KV], [P(b, `n−${e}`), EA], [P(g, `−${e}n`), VT], [`−${P(b, `${e}n`)}`, NV]], hE, { aus: BT(1, `${g}ⁿ`) }); },
    () => { const b = wahl([2, 3]), t = [`(1⁄${b})⁻¹`, P(b, -3), `(−${b})⁻¹`, P(b + 1, -2)], was = wahl(['groesste', 'kleinste']);
      return wahl1(Z(`Vergleiche ${t.join(', ')}.`, `Kreuze die ${was === 'groesste' ? 'größte' : 'kleinste'} Zahl an.`), was === 'groesste' ? t[0] : t[2], t.filter((x) => x !== (was === 'groesste' ? t[0] : t[2])).map((x, i) => [x, i === 0 ? (was === 'groesste' ? KV : NV) : KV]), hE, { nachweis: EXTREM(was) }); },
  ]);

  // ================= N2: vergleichen, ordnen, Vorzeichen, Klammern, Brüche als Basis =================
  const h2F = H('F', 'Mit Klammer gehört das Minus zur Basis: (−3)² = 9. Ohne Klammer gehört der Exponent nur zur Zahl: −3² = −9. Bei einem Bruch potenzierst du Zähler und Nenner.',
    ['(−2)² = (−2) · (−2) = 4.', '−5² = −(5 · 5) = −25.', '(−4)² = (−4) · (−4) = 16.'],
    'Schreibe die Potenz als Malaufgabe aus. Achte darauf, ob das Minus in der Klammer steht.');
  S(N2, 'F', [
    () => { const b = wahl([2, 3, 5, 10]), [e, f] = wahl([[1, 2], [1, 3], [2, 3]]);
      return aussagen(Z(`${P(b, -e)} = 1⁄${b ** e} und ${P(b, -f)} = 1⁄${b ** f}.`, `Vergleiche ${P(b, -e)} und ${P(b, -f)}.`, 'Kreuze die richtige Aussage an.'), [[`${P(b, -e)} > ${P(b, -f)}`, true], [`${P(b, -e)} < ${P(b, -f)}`, false, KV], [`${P(b, -e)} = ${P(b, -f)}`, false, null]], h2F); },
    () => { const b = zz(2, 6), e = wahl([2, 3]);
      return luecken(`Ergänze: ${P(-b, e)} = ${aus(-b, e)} = {{a}}`, { a: lk((-b) ** e, [[-((-b) ** e), e % 2 ? VZ : KU], [-b * e, ME]]) }, h2F, { nachweis: RG(`${P(-b, e)} = {{a}}`) }); },
    () => { const b = zz(2, 9);
      return luecken(Z('Hier steht keine Klammer.', `Ergänze: −${b}² = −(${b} · ${b}) = {{a}}`), { a: lk(-(b * b), [[b * b, MK], [-2 * b, ME]]) }, h2F, { nachweis: RG(`−${b}² = {{a}}`) }); },
    () => wahl1(Z('10⁻¹ = 0,1 und 10⁻² = 0,01 und 10⁻³ = 0,001.', `Kreuze die ${'größte'} Zahl an.`), '10⁻¹', [['10⁻³', KV], ['10⁻²', null]], h2F, { nachweis: EXTREM('groesste') }),
    () => { const [z, n, e] = wahl([[1, 2, 2], [1, 3, 2], [2, 3, 2], [1, 2, 3], [3, 4, 2], [2, 5, 2], [1, 4, 2]]), b = `${z}⁄${n}`;
      return luecken(`Ergänze: (${b})${hoch(e)} = ${Array(e).fill(b).join(' · ')} = {{z}}⁄{{n}}`, { z: lk(z ** e, z * e !== z ** e ? [[z * e, ME]] : []), n: lk(n ** e, [[n * e, ME], [n, VN]]) }, h2F, { nachweis: RG(`(${b})${hoch(e)} = {{z}}⁄{{n}}`) }); },
    () => { const b = zz(2, 5);
      return zuordnen('Ordne jeder Potenz ihren Wert zu.', [[`(−${b})²`, String(b * b)], [`−${b}²`, zt(-b * b)], [P(b, -2), `1⁄${b * b}`]], h2F, { nachweis: PAARE }); },
  ]);
  const h2G = H('G', 'Bei gleicher Basis größer als 1 gilt: Je kleiner der Exponent, desto kleiner die Potenz. Eine negative Basis mit geradem Exponenten wird positiv, mit ungeradem negativ.',
    ['2⁻³ < 2⁻¹, denn 1⁄8 < 1⁄2.', '(−2)³ = −8 und (−2)⁴ = 16.', '3⁻² < 3⁻¹, denn 1⁄9 < 1⁄3.'],
    'Rechne jede Potenz einzeln aus. Vergleiche dann die Werte.');
  S(N2, 'G', [
    () => { const b = wahl([2, 3, 4, 5, 10]), e = zz(1, 3), f = e + zz(1, 2), dreh = wahl([true, false]), [x, y] = dreh ? [P(b, -f), P(b, -e)] : [P(b, -e), P(b, -f)];
      return aussagen(Z(`Vergleiche ${x} und ${y}.`, 'Kreuze die richtige Aussage an.'), [[`${x} ${dreh ? '<' : '>'} ${y}`, true], [`${x} ${dreh ? '>' : '<'} ${y}`, false, KV], [`${x} = ${y}`, false, null]], h2G); },
    () => { const b = zz(2, 5), e = wahl([2, 3, 4]);
      return zl(`Berechne ${P(-b, e)}.`, (-b) ** e, [[-((-b) ** e), e % 2 ? VZ : KU], [-b * e, ME]], h2G, { nachweis: WERT(P(-b, e)) }); },
    () => { const n = wahl([2, 3, 4, 5, 10]), e = wahl([2, 3]), w = n ** e;
      if (w > 125) return null;
      return luecken(Z('Der Kehrwert von 1⁄' + n + ' ist ' + n + '.', `Ergänze: (1⁄${n})${P('', -e)} = ${P(n, e)} = {{a}}`), { a: lk(w, [[-w, NV], [n * e, ME]]) }, h2G, { nachweis: RG(`(1⁄${n})${P('', -e)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 5, 10]), t = [P(b, -3), P(b, -1), P(b, 0)];
      return auswahl(Z(`Ordne ${mische(t).join(', ')} der Größe nach.`, 'Kreuze die richtige Reihenfolge an.'), [opt(`${t[0]} < ${t[1]} < ${t[2]}`, true), opt(`${t[2]} < ${t[1]} < ${t[0]}`, false, KV), opt(`${t[1]} < ${t[0]} < ${t[2]}`, false, NU)], h2G, { nachweis: AUSSAGEN }); },
    () => { const n = zz(2, 4);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`(−${n})² = ${n * n}`, true], [`−${n}² = ${n * n}`, false, MK], [`(−${n})³ = −${n ** 3}`, true], [`${n}⁻² = −${n * n}`, false, NV]]), h2G); },
    () => { const n = wahl([2, 3, 4, 5]), k = kind();
      return urteil(rechnet(k, `(1⁄${n})⁻² = 1⁄${n * n}`), `(1⁄${n})⁻²`, `1⁄${n * n}`, n * n, false, KV, [[`−1⁄${n * n}`, NV], [zt(-n * n), NV]], h2G); },
  ]);
  const h2M = H('M', 'Bestimme zuerst das Vorzeichen: gerader Exponent positiv, ungerader Exponent behält das Minus der Basis. Ein negativer Exponent dreht den Bruch um, das Vorzeichen bleibt.',
    'Bilde den Kehrwert der Basis und rechne mit dem positiven Exponenten. Setze am Ende das Vorzeichen.');
  S(N2, 'M', [
    () => { const [b, e, w] = wahl([['0,5', 2, 4], ['0,1', 3, -1000], ['0,2', 2, 25], ['0,5', 3, -8], ['0,1', 2, 100], ['0,25', 1, -4], ['0,1', 1, -10], ['0,5', 4, 16]]);
      return zl(`Berechne (−${b})${P('', -e)}.`, w, [[-w, VZ]], h2M, { nachweis: WERT(`(−${b})${P('', -e)}`) }); },
    () => { const [a, b, e] = wahl([[2, 3, 3], [1, 2, 3], [3, 4, 2], [2, 5, 2], [3, 2, 3], [2, 3, 2], [1, 3, 3]]), neg = e % 2 === 1, r = `${b ** e}⁄${a ** e}`, k = `${a ** e}⁄${b ** e}`;
      return wahl1(`Kreuze den Wert von (−${a}⁄${b})${P('', -e)} an.`, neg ? `−${r}` : r, [[neg ? r : `−${r}`, VZ], [neg ? `−${k}` : k, KV], [neg ? k : `−${k}`, KV]], h2M, { nachweis: WERT(`(−${a}⁄${b})${P('', -e)}`) }); },
    () => { const b = wahl([2, 3]), t = [`−${b}²`, `(−${b})⁻¹`, P(b, -2), `(1⁄${b})⁻²`];
      return auswahl(Z(`Ordne ${mische(t).join(', ')} der Größe nach.`, 'Kreuze die richtige Reihenfolge an.'), [opt(t.join(' < '), true), opt([t[1], t[0], t[2], t[3]].join(' < '), false, VZ), opt([t[0], t[1], t[3], t[2]].join(' < '), false, KV), opt([t[3], t[2], t[1], t[0]].join(' < '), false, KV)], h2M, { nachweis: AUSSAGEN }); },
    () => { const [a, b, e] = wahl([[2, 3, 2], [3, 4, 2], [2, 5, 2], [1, 2, 3], [2, 3, 3], [3, 5, 2], [1, 10, 3]]);
      return luecken(`Ergänze den Exponenten: (${a}⁄${b}){{hoch}} = ${b ** e}⁄${a ** e}`, { hoch: lk(-e, [[e, KV]]) }, h2M, { nachweis: RG(`(${a}⁄${b}){{hoch}} = ${b ** e}⁄${a ** e}`) }); },
    () => { const k = zz(1, 3), m = zz(2, 5), n = zz(2, 5), c = zz(3, 9), w = m + n * n - 1;
      return zl(`Berechne ${m * 2 ** k} · ${P(2, -k)} + ${P(-n, 2)} − ${c}⁰.`, w, [[w + 1, NU], [m - n * n - 1, VZ], [w + 1 - c, NU]], h2M, { nachweis: WERT(`${m * 2 ** k} · ${P(2, -k)} + ${P(-n, 2)} − ${c}⁰`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['(2⁄3)⁻¹ = 3⁄2', true], ['0,5⁻¹ < 0,5', false, KV], ['(−1)⁻⁵ = −1', true], ['−2⁻² = 1⁄4', false, MK], ['(1⁄10)⁻³ = 1000', true], ['(−2)⁻² < 0', false, KU], ['−(−3)⁻² < 0', true], ['(−1⁄2)⁻² = −4', false, KU]]).slice(0, 5), h2M),
  ]);
  const h2E = H('E', 'Trenne Vorzeichen und Betrag: Ein gerader Exponent macht jede Basis außer 0 positiv, ein ungerader behält das Vorzeichen. Der negative Exponent bildet nur den Kehrwert.');
  S(N2, 'E', [
    () => aussagen(Z('Die Variable a steht für eine positive Zahl.', 'Kreuze alle Aussagen an, die für jede solche Zahl stimmen.'), mische([['(−a)² = a²', true], ['(−a)³ = −a³', true], ['−a⁻² < 0', true], ['(−a)⁻² < 0', false, KU], ['a⁻¹ > a⁻²', false, KV], ['(−a)⁻¹ = −a⁻¹', true], ['(−a)⁻² = −a⁻²', false, KU]]).slice(0, 5), h2E, { kompetenz: ['argumentieren'] }),
    () => { const e = wahl([3, 5, 7, 9]), f = wahl([2, 4, 6, 8]), g = wahl([1, 3, 5]), w = -1 + 1 - 1;
      return zl(`Berechne (−1)${P('', -e)} + (−1)${P('', -f)} + (−1)${P('', -g)}.`, w, [[1, VZ], [-3, VZ], [3, VZ]], h2E, { nachweis: WERT(`(−1)${P('', -e)} + (−1)${P('', -f)} + (−1)${P('', -g)}`) }); },
    () => { const e = zz(2, 7), neg = e % 2 === 1;
      return pwahl(Z('Die Variable x steht für eine positive Zahl.', `Kreuze den Term an, der zu (−x)${P('', -e)} gleichwertig ist.`), neg ? `−${BT(1, P('x', e))}` : BT(1, P('x', e)), [[neg ? BT(1, P('x', e)) : `−${BT(1, P('x', e))}`, VZ], [neg ? `−${P('x', e)}` : P('x', e), KV], [neg ? P('x', e) : `−${P('x', e)}`, KV]], h2E, { aus: `(−x)${P('', -e)}` }); },
    () => { const k = kind(), b = wahl([2, 3, 5]);
      return auswahl(Z(`${k} sagt: „(−${b})ⁿ ist für jede natürliche Zahl n positiv.“`, 'Beurteile die Aussage.'),
        [opt(`Das stimmt nicht. Für ungerade n ist die Potenz negativ, zum Beispiel (−${b})³ = −${b ** 3}.`, true), opt('Das stimmt. Minus mal Minus ist immer Plus.', false, VZ), opt(`Das stimmt nicht. Die Potenz ist immer negativ, zum Beispiel (−${b})² = −${b * b}.`, false, VZ), opt(`Das stimmt. Zum Beispiel ist (−${b})² = ${b * b}.`, false, VZ)], h2E,
        { nachweis: FREI('Gegenbeispiel mit ungeradem Exponenten'), kompetenz: ['argumentieren'] }); },
    () => { const n = zz(2, 5);
      return luecken(Z(`Setze x = −${n} ein.`, 'x² = {{a}}', 'x³ = {{b}}', '−x² = {{c}}', 'x⁻² = 1⁄{{d}}'), { a: lk(n * n, [[-n * n, KU]]), b: lk(-(n ** 3), [[n ** 3, VZ]]), c: lk(-n * n, [[n * n, MK]]), d: lk(n * n, [[-n * n, KU]]) }, h2E, { nachweis: RG(`(−${n})² = {{a}}`, `(−${n})³ = {{b}}`, `−(−${n})² = {{c}}`, `(−${n})⁻² = 1⁄{{d}}`) }); },
    () => { const b = wahl([2, 3]), t = [`(−1⁄${b})⁻³`, `−${P(b, -3)}`, `(−${b})⁻²`, `−(1⁄${b})⁻²`], was = wahl(['kleinste', 'groesste']), r = was === 'kleinste' ? t[0] : t[2];
      return wahl1(Z(`Vergleiche ${t.join(', ')}.`, `Kreuze die ${was === 'groesste' ? 'größte' : 'kleinste'} Zahl an.`), r, t.filter((x) => x !== r).map((x) => [x, VZ]), h2E, { nachweis: EXTREM(was) }); },
  ]);
}
const SSF = 'sach-schritt-vergessen';
