// Aufgaben zu 10.2.2 „Potenzen mit gleicher Basis“ (B1, B2) und 10.2.3 „Potenzen mit gleichem Exponenten“ (H1, H2) nach ADR 0087.
// B1: multiplizieren und dividieren. B2: potenzieren und die Regeln verbinden.
// H1: multiplizieren und dividieren bei gleichem Exponenten. H2: rückwärts nutzen, geschickt rechnen, die passende Regel wählen.
// F rechnet mit Zahlen und sieht das Produkt ausgeschrieben. G hat eine Variable als Basis und ganze Exponenten. Ab M Term-Eingabe.
// Heftaufgaben: B2 und H2 je eine auf M und E.

import { S, H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, fz,
  NU, EM, EA, ED, BM, UB, EX, VN, SU, KV, ME, VT, KI, SS, P, BT, aus, hx, RG, WERT, PAARE, FREI, pterm, pwahl, heft } from './10-2-gemeinsam.mjs';

const B1 = '10.2.2-B1', B2 = '10.2.2-B2', H1 = '10.2.3-H1', H2 = '10.2.3-H2';
const V = () => wahl(['x', 'a', 'y', 'b', 'p']);
const V2 = () => wahl([['a', 'b'], ['x', 'y'], ['p', 'q'], ['u', 'v']]);
const nicht0 = (von, bis) => { let n = 0; while (n === 0) n = zz(von, bis); return n; };

export function regeln10() {
  // ================= B1: gleiche Basis, multiplizieren und dividieren =================
  const hF = H('F', 'Gleiche Basis: Beim Malnehmen zählst du die Faktoren zusammen. Du addierst die Exponenten. Beim Teilen ziehst du die Exponenten ab.',
    ['2² · 2³ = (2 · 2) · (2 · 2 · 2) = 2⁵. Das sind 5 Faktoren.', '3² · 3⁴ = (3 · 3) · (3 · 3 · 3 · 3) = 3⁶. Das sind 6 Faktoren.'],
    'Schreibe beide Potenzen als Malaufgabe aus. Zähle dann alle Faktoren.');
  S(B1, 'F', [
    () => { const b = wahl([2, 3, 5, 7]), m = zz(2, 3), n = zz(2, 4);
      return luecken(Z('Zähle die Faktoren.', `Ergänze: ${P(b, m)} · ${P(b, n)} = (${aus(b, m)}) · (${aus(b, n)}) = ${b}{{hoch}}`), { hoch: lk(m + n, m * n !== m + n ? [[m * n, EM]] : []) }, hF, { nachweis: RG(`${P(b, m)} · ${P(b, n)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 4, 6, 10]), m = zz(2, 6), n = zz(3, 6);
      return luecken(Z('Die Basis bleibt.', 'Die Exponenten werden addiert.', `Ergänze: ${P(b, m)} · ${P(b, n)} = ${P(b, `${m}+${n}`)} = ${b}{{hoch}}`), { hoch: lk(m + n, [[m * n, EM]]) }, hF, { nachweis: RG(`${P(b, m)} · ${P(b, n)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 5]), n = zz(2, 3), m = n + zz(1, 3);
      return luecken(Z('Kürze gleiche Faktoren.', `Ergänze: ${P(b, m)} : ${P(b, n)} = ${BT(aus(b, m), aus(b, n))} = ${b}{{hoch}}`), { hoch: lk(m - n, [[m + n, ED], ...(m % n === 0 && m / n !== m - n ? [[m / n, ED]] : [])]) }, hF, { nachweis: RG(`${P(b, m)} : ${P(b, n)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([10, 2, 3, 5]), m = zz(2, 5), n = zz(3, 5);
      return pwahl(Z(`Schreibe ${P(b, m)} · ${P(b, n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b, m + n), [[P(b, m * n), EM], [P(b * b, m + n), BM]], hF, { aus: `${P(b, m)} · ${P(b, n)}` }); },
    () => { const [b, m, n] = wahl([[2, 3, 2], [2, 2, 4], [3, 2, 2], [2, 3, 3], [10, 2, 3], [10, 3, 3], [2, 2, 3]]);
      return luecken(Z('Addiere zuerst die Exponenten.', 'Rechne dann die Potenz aus.', `Ergänze: ${P(b, m)} · ${P(b, n)} = ${b}{{hoch}} = {{a}}`), { hoch: lk(m + n, m * n !== m + n ? [[m * n, EM]] : []), a: lk(b ** (m + n), [[b * (m + n), ME], ...(m * n !== m + n ? [[b ** (m * n), EM]] : [])]) }, hF, { nachweis: RG(`${P(b, m)} · ${P(b, n)} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 5, 10]), m = zz(2, 5), n = m + zz(1, 3);
      return luecken(Z('Die Basis bleibt.', 'Die Exponenten werden subtrahiert.', `Ergänze: ${P(b, m)} : ${P(b, n)} = ${P(b, `${m}−${n}`)} = ${b}{{hoch}}`), { hoch: lk(m - n, [[n - m, KV], [m + n, ED]]) }, hF, { nachweis: RG(`${P(b, m)} : ${P(b, n)} = ${b}{{hoch}}`) }); },
  ]);
  const hG = H('G', 'Gleiche Basis: Beim Multiplizieren werden die Exponenten addiert, beim Dividieren subtrahiert. Die Basis bleibt. Das gilt auch für negative Exponenten.',
    ['a⁵ · a⁻² = a³, denn 5 + (−2) = 3.', 'a⁷ : a³ = a⁴, denn 7 − 3 = 4.', 'b⁴ · b⁻¹ = b³, denn 4 + (−1) = 3.'],
    'Schreibe die Rechnung mit den Exponenten auf: plus beim Malnehmen, minus beim Teilen.');
  S(B1, 'G', [
    () => { const v = V(), m = zz(2, 9), n = -zz(1, 6);
      return luecken(`Ergänze den Exponenten: ${P(v, m)} · ${P(v, n)} = ${v}{{hoch}}`, { hoch: lk(m + n, [[m * n, EM], [m - n, KV]]) }, hG, { nachweis: RG(`${P(v, m)} · ${P(v, n)} = ${v}{{hoch}}`) }); },
    () => { const v = V(), n = zz(2, 5), m = n + zz(2, 6);
      return luecken(`Ergänze den Exponenten: ${P(v, m)} : ${P(v, n)} = ${v}{{hoch}}`, { hoch: lk(m - n, [[m + n, ED], ...(m % n === 0 && m / n !== m - n ? [[m / n, ED]] : [])]) }, hG, { nachweis: RG(`${P(v, m)} : ${P(v, n)} = ${v}{{hoch}}`) }); },
    () => { const v = V(), m = -zz(1, 5), n = -zz(2, 7);
      if (m === n) return null;
      return luecken(Z('Minus mal Minus: Aus „− (−5)“ wird „+ 5“.', `Ergänze den Exponenten: ${P(v, m)} : ${P(v, n)} = ${v}{{hoch}}`), { hoch: lk(m - n, [[m + n, ED], [n - m, VT]]) }, hG, { nachweis: RG(`${P(v, m)} : ${P(v, n)} = ${v}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 5, 7, 10]), m = -zz(2, 5), n = zz(3, 8);
      if (m + n === 0) return null;
      return pwahl(Z(`Schreibe ${P(b, m)} · ${P(b, n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b, m + n), [[P(b, m * n), EM], [P(b * b, m + n), BM], [P(b, n - m), KV]], hG, { aus: `${P(b, m)} · ${P(b, n)}` }); },
    () => { const v = V(), k = zz(2, 6), s = k + zz(2, 6);
      return luecken(`Ergänze den Exponenten: ${v}{{hoch}} · ${P(v, k)} = ${P(v, s)}`, { hoch: lk(s - k, [[s + k, ED], ...(s % k === 0 && s / k !== s - k ? [[s / k, EM]] : [])]) }, hG, { nachweis: RG(`${v}{{hoch}} · ${P(v, k)} = ${P(v, s)}`) }); },
    () => { const b = wahl([2, 3, 5]), m = zz(2, 4), n = zz(3, 5), k = kind();
      if (m * n === m + n) return null;
      return urteil(rechnet(k, `${P(b, m)} · ${P(b, n)} = ${P(b, m * n)}`), `${P(b, m)} · ${P(b, n)}`, P(b, m * n), P(b, m + n), false, EM, [[P(b * b, m + n), BM], [P(b * b, m * n), BM]], hG); },
  ]);
  const hM = H('M', 'Rechne Vorzahlen und Potenzen getrennt: Vorzahl mal Vorzahl, und für jede Basis die Exponenten addieren oder subtrahieren.',
    'Sortiere zuerst: Zahlen zu Zahlen, gleiche Basen zueinander. Fasse dann jede Basis einzeln zusammen.');
  S(B1, 'M', [
    () => { const v = V(), a = zz(2, 6), b = zz(2, 6), m = zz(2, 6), n = zz(2, 6);
      return pterm(`Vereinfache ${a}${P(v, m)} · ${b}${P(v, n)}.`, `${a * b}${P(v, m + n)}`, [v], [[`${a * b}${P(v, m * n)}`, EM], [`${a + b}${P(v, m + n)}`, SU]], hM, { aus: `${a}${P(v, m)} · ${b}${P(v, n)}` }); },
    () => { const v = V(), b = zz(2, 5), q = zz(2, 6), n = zz(2, 4), m = n + zz(2, 5);
      return pterm(`Vereinfache ${b * q}${P(v, m)} : ${b}${P(v, n)}.`, `${q}${P(v, m - n)}`, [v], [[`${q}${P(v, m + n)}`, ED], [`${b * q - b}${P(v, m - n)}`, SU], ...(m % n === 0 && m / n !== m - n ? [[`${q}${P(v, m / n)}`, ED]] : [])], hM, { aus: `${b * q}${P(v, m)} : ${b}${P(v, n)}` }); },
    () => { const [u, v] = V2(), m = zz(2, 5), n = zz(2, 5), i = -zz(1, 4), j = zz(2, 5);
      if (m + i === 0) return null;
      return pterm(`Vereinfache ${P(u, m)}${P(v, n)} · ${P(u, i)}${P(v, j)}.`, `${P(u, m + i)}${P(v, n + j)}`, [u, v], [[`${P(u, m * i)}${P(v, n * j)}`, EM], [`${P(u, m - i)}${P(v, n + j)}`, KV]], hM, { aus: `${P(u, m)}${P(v, n)} · ${P(u, i)}${P(v, j)}` }); },
    () => { const [u, v] = V2(), i = zz(2, 4), m = i + zz(2, 5), n = zz(1, 3), j = n + zz(1, 4);
      return pterm(Z('Vereinfache.', BT(`${P(u, m)}${P(v, n)}`, `${P(u, i)}${P(v, j)}`)), `${P(u, m - i)}${P(v, n - j)}`, [u, v], [[`${P(u, m - i)}${P(v, j - n)}`, KV], [`${P(u, m + i)}${P(v, n + j)}`, ED]], hM, { aus: BT(`${P(u, m)}${P(v, n)}`, `${P(u, i)}${P(v, j)}`) }); },
    () => { const b = wahl([2, 3]), m = zz(4, 6), n = -zz(2, 3), w = m + n + 1;
      return luecken(Z(`Denke daran: ${b} = ${b}¹.`, `Ergänze: ${P(b, m)} · ${P(b, n)} · ${b} = ${b}{{hoch}} = {{a}}`), { hoch: lk(w, [[w - 1, NU]]), a: lk(b ** w, [[b ** (w - 1), NU]]) }, hM, { nachweis: RG(`${P(b, m)} · ${P(b, n)} · ${b} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => aussagen(Z('Die Variable x steht für eine Zahl, die nicht 0 ist.', 'Kreuze alle richtigen Aussagen an.'), mische([['x³ · x⁴ = x⁷', true], ['x³ · x⁴ = x¹²', false, EM], ['x⁶ : x² = x³', false, ED], ['x⁵ : x⁵ = 1', true], ['x² · x⁻² = 0', false, NU], ['x · x = x²', true], ['x⁴ : x⁻¹ = x⁵', true], ['x⁴ : x⁻¹ = x³', false, KV]]).slice(0, 5), hM),
  ]);
  const hE = H('E', 'Die Regeln gelten auch, wenn im Exponenten eine Variable steht: Exponenten addieren beim Multiplizieren, subtrahieren beim Dividieren. Fasse die Exponenten wie Terme zusammen.');
  S(B1, 'E', [
    () => { const b = wahl([2, 3, 5, 7]), k = zz(2, 5);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze die Potenz an, die zu ${P(b, `${k}n`)} · ${P(b, 'n')} gleichwertig ist.`), P(b, `${k + 1}n`), [[P(b * b, `${k + 1}n`), BM], [P(b, `${k}n+1`), EA], [P(b, `${k - 1}n`), ED]], hE, { aus: `${P(b, `${k}n`)} · ${P(b, 'n')}` }); },
    () => { const v = V(), k = zz(2, 6);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze den Term an, der zu ${P(v, `n+${k}`)} : ${P(v, 'n')} gleichwertig ist.`), P(v, k), [[P(v, `2n+${k}`), ED], [P(v, `n+${k}`), SS], [P(v, 'n'), ED]], hE, { aus: `${P(v, `n+${k}`)} : ${P(v, 'n')}` }); },
    () => { const [u, v] = V2(), [z, n] = wahl([[6, 9], [4, 6], [10, 15], [6, 8], [9, 12], [8, 12]]), g = [2, 3, 4, 5].findLast((t) => z % t === 0 && n % t === 0), m = zz(4, 7), i = zz(1, 3), j = zz(1, 4), q = -zz(1, 3);
      return pterm(Z('Vereinfache.', BT(`${z}${P(u, m)}${P(v, q)}`, `${n}${P(u, i)}${P(v, j)}`)), `${z / g}⁄${n / g}${P(u, m - i)}${P(v, q - j)}`, [u, v], [[`${z / g}⁄${n / g}${P(u, m - i)}${P(v, q + j)}`, ED], [`${z / g}⁄${n / g}${P(u, m - i)}${P(v, j - q)}`, KV], [`${n / g}⁄${z / g}${P(u, m - i)}${P(v, q - j)}`, VT]], hE, { aus: BT(`${z}${P(u, m)}${P(v, q)}`, `${n}${P(u, i)}${P(v, j)}`) }); },
    () => { const k = kind(), m = zz(2, 4), n = zz(3, 5);
      return auswahl(Z(`${k} rechnet: ${P(-2, -m)} · ${P(-2, -n)} = ${BT(1, P(2, m * n))}.`, 'Kreuze an, was falsch ist und wie es richtig heißt.'),
        [opt(`Die Exponenten wurden multipliziert statt addiert. Richtig ist ${P(-2, -(m + n))}.`, true), opt('Die Rechnung stimmt.', false, EM), opt(`Die Basen wurden nicht multipliziert. Richtig ist ${P(4, -(m + n))}.`, false, BM), opt(`Die Exponenten wurden multipliziert statt subtrahiert. Richtig ist ${P(-2, n - m)}.`, false, ED)], hE,
        { nachweis: [...RG(`${P(-2, -m)} · ${P(-2, -n)} = ${P(-2, -(m + n))}`), ...FREI('Fehlersuche wie in KV 20')], kompetenz: ['argumentieren'] }); },
    () => { const b = wahl([2, 3]), m = zz(7, 10), n = -zz(2, 4), k = zz(2, 3), w = m + n - k;
      if (w < 1 || w > 5) return null;
      return zl(Z('Berechne.', BT(`${P(b, m)} · ${P(b, n)}`, P(b, k))), b ** w, [[b ** (m + n + k), ED], [b * w, ME]], hE, { nachweis: WERT(BT(`${P(b, m)} · ${P(b, n)}`, P(b, k))) }); },
    () => { const b = wahl([2, 3, 5]), h = nicht0(-4, 3), m = zz(2, 5), n = -zz(1, 3), s = h + m - n;
      return luecken(Z('Bestimme den Exponenten.', `${b}{{hoch}} · ${P(b, m)} : ${P(b, n)} = ${P(b, s)}`), { hoch: lk(h, [[s - m + n, KV], [s - m, SS]]) }, hE, { nachweis: RG(`${b}{{hoch}} · ${P(b, m)} : ${P(b, n)} = ${P(b, s)}`), kompetenz: ['probleme-loesen'] }); },
  ]);

  // ================= B2: potenzieren, Regeln verbinden =================
  const h2F = H('F', 'Eine Potenz hoch einen Exponenten: Du nimmst die Exponenten mal. (5²)³ heißt 5² · 5² · 5².',
    ['(2²)³ = 2² · 2² · 2² = 2⁶. Das sind 3 mal 2 Faktoren.', '(3²)² = 3² · 3² = 3⁴. Das sind 2 mal 2 Faktoren.'],
    'Schreibe die Klammer so oft hin, wie der äußere Exponent sagt. Zähle dann alle Faktoren.');
  S(B2, 'F', [
    () => { const b = wahl([2, 3, 5, 10]), m = zz(2, 4), n = zz(2, 3);
      if (m * n === m + n) return null;
      return luecken(Z('Zähle die Faktoren.', `Ergänze: (${P(b, m)})${hx(n)} = ${Array(n).fill(P(b, m)).join(' · ')} = ${b}{{hoch}}`), { hoch: lk(m * n, [[m + n, EA]]) }, h2F, { nachweis: RG(`(${P(b, m)})${hx(n)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 4, 7]), m = zz(2, 6), n = zz(2, 5);
      if (m * n === m + n) return null;
      return luecken(Z(`Rechne mit den Exponenten: ${m} · ${n}.`, `Ergänze: (${P(b, m)})${hx(n)} = ${b}{{hoch}}`), { hoch: lk(m * n, [[m + n, EA]]) }, h2F, { nachweis: RG(`(${P(b, m)})${hx(n)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([10, 2, 3, 5]), m = zz(2, 4), n = zz(3, 4);
      return pwahl(Z(`Schreibe (${P(b, m)})${hx(n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b, m * n), [[P(b, m + n), EA], [P(b, m ** n), VT]], h2F, { aus: `(${P(b, m)})${hx(n)}` }); },
    () => { const [b, m, n] = wahl([[2, 2, 3], [2, 3, 2], [3, 2, 2], [10, 2, 3], [10, 3, 2], [2, 2, 4]]);
      return luecken(Z('Multipliziere zuerst die Exponenten.', 'Rechne dann die Potenz aus.', `Ergänze: (${P(b, m)})${hx(n)} = ${b}{{hoch}} = {{a}}`), { hoch: lk(m * n, m + n !== m * n ? [[m + n, EA]] : []), a: lk(b ** (m * n), m + n !== m * n ? [[b ** (m + n), EA]] : [[b * m * n, ME]]) }, h2F, { nachweis: RG(`(${P(b, m)})${hx(n)} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 5, 10]);
      return zuordnen('Ordne jedem Term die Potenz zu.', [[`(${b}²)²`, P(b, 4)], [`${b}² · ${b}³`, P(b, 5)], [`(${b}³)²`, P(b, 6)]], h2F, { nachweis: PAARE }); },
    () => { const b = wahl([2, 3, 4, 5]), n = zz(2, 3), h = zz(2, 5);
      if (h * n === h + n) return null;
      return luecken(Z('Die Exponenten werden multipliziert.', `Ergänze den Exponenten: (${b}{{hoch}})${hx(n)} = ${P(b, h * n)}`), { hoch: lk(h, [[h * n - n, EA]]) }, h2F, { nachweis: RG(`(${b}{{hoch}})${hx(n)} = ${P(b, h * n)}`) }); },
  ]);
  const h2G = H('G', 'Beim Potenzieren einer Potenz werden die Exponenten multipliziert. Achte bei negativen Exponenten auf das Vorzeichen des Produkts.',
    ['(a⁴)³ = a¹², denn 4 · 3 = 12.', '(a⁻²)³ = a⁻⁶, denn (−2) · 3 = −6.', '(b³)⁵ = b¹⁵, denn 3 · 5 = 15.'],
    'Multipliziere die beiden Exponenten. Bestimme zuerst das Vorzeichen.');
  S(B2, 'G', [
    () => { const v = V(), m = zz(2, 7), n = zz(2, 6);
      if (m * n === m + n) return null;
      return luecken(`Ergänze den Exponenten: (${P(v, m)})${hx(n)} = ${v}{{hoch}}`, { hoch: lk(m * n, [[m + n, EA]]) }, h2G, { nachweis: RG(`(${P(v, m)})${hx(n)} = ${v}{{hoch}}`) }); },
    () => { const v = V(), m = -zz(2, 6), n = zz(2, 5);
      return luecken(`Ergänze den Exponenten: (${P(v, m)})${hx(n)} = ${v}{{hoch}}`, { hoch: lk(m * n, [[m + n, EA], [-m * n, KV]]) }, h2G, { nachweis: RG(`(${P(v, m)})${hx(n)} = ${v}{{hoch}}`) }); },
    () => { const v = V(), m = -zz(2, 5), n = -zz(2, 4);
      return luecken(Z('Minus mal Minus ergibt Plus.', `Ergänze den Exponenten: (${P(v, m)})${hx(n)} = ${v}{{hoch}}`), { hoch: lk(m * n, [[-m * n, KV], [m + n, EA]]) }, h2G, { nachweis: RG(`(${P(v, m)})${hx(n)} = ${v}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 5, 10]), m = -zz(1, 3), n = zz(2, 5);
      if (m + n === m * n) return null;
      return pwahl(Z(`Schreibe (${P(b, m)})${hx(n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b, m * n), [[P(b, m + n), EA], [P(b, -m * n), KV]], h2G, { aus: `(${P(b, m)})${hx(n)}` }); },
    () => { const v = V(), m = zz(2, 4), n = zz(2, 3), k = zz(2, 6);
      return luecken(Z('Rechne zuerst die Klammer.', `Ergänze: (${P(v, m)})${hx(n)} · ${P(v, k)} = ${v}{{hoch1}} · ${P(v, k)} = ${v}{{hoch2}}`), { hoch1: lk(m * n, m + n !== m * n ? [[m + n, EA]] : []), hoch2: lk(m * n + k, [[m * n * k, EM]]) }, h2G, { nachweis: RG(`(${P(v, m)})${hx(n)} = ${v}{{hoch1}}`, `(${P(v, m)})${hx(n)} · ${P(v, k)} = ${v}{{hoch2}}`) }); },
    () => { const b = wahl([2, 3, 5]), m = zz(2, 4), n = zz(3, 4), k = kind();
      return urteil(rechnet(k, `(${P(b, m)})${hx(n)} = ${P(b, m + n)}`), `(${P(b, m)})${hx(n)}`, P(b, m + n), P(b, m * n), false, EA, [[P(b, m ** n), VT]], h2G); },
  ]);
  const h2M = H('M', 'Der Exponent hinter der Klammer gilt für jeden Faktor in der Klammer, auch für die Vorzahl: (3x²)³ = 3³ · x⁶ = 27x⁶.',
    'Potenziere zuerst die Vorzahl. Multipliziere dann für jede Variable die Exponenten.');
  S(B2, 'M', [
    () => { const v = V(), [a, n] = wahl([[2, 3], [3, 2], [3, 3], [2, 4], [5, 2], [4, 2], [2, 5], [10, 3]]), m = zz(2, 5);
      return pterm(`Schreibe ohne Klammer: (${a}${P(v, m)})${hx(n)}`, `${a ** n}${P(v, m * n)}`, [v], [[`${a}${P(v, m * n)}`, VN], [`${a * n}${P(v, m * n)}`, ME], [`${a ** n}${P(v, m + n)}`, EA]], h2M, { aus: `(${a}${P(v, m)})${hx(n)}` }); },
    () => { const [u, v] = V2(), [a, n] = wahl([[2, 4], [2, 3], [3, 2], [3, 3], [5, 2]]), m = zz(2, 4);
      return pterm(`Schreibe ohne Klammer: (${a}${P(u, m)}${v})${hx(n)}`, `${a ** n}${P(u, m * n)}${P(v, n)}`, [u, v], [[`${a}${P(u, m * n)}${P(v, n)}`, VN], [`${a * n}${P(u, m * n)}${P(v, n)}`, ME], [`${a ** n}${P(u, m * n)}${v}`, VN]], h2M, { aus: `(${a}${P(u, m)}${v})${hx(n)}` }); },
    () => { const v = V(), m = -zz(2, 4), n = zz(2, 3), k = zz(5, 14);
      if (m * n + k === 0) return null;
      return pterm(`Vereinfache (${P(v, m)})${hx(n)} · ${P(v, k)}.`, P(v, m * n + k), [v], [[P(v, m + n + k), EA], [P(v, m * n * k), EM], [P(v, -m * n + k), KV]], h2M, { aus: `(${P(v, m)})${hx(n)} · ${P(v, k)}` }); },
    () => { const [u, v] = V2(), m = zz(2, 4), i = -zz(1, 3), n = -zz(2, 3);
      return pterm(`Schreibe ohne Klammer: (${P(u, m)}${P(v, i)})${hx(n)}`, `${P(u, m * n)}${P(v, i * n)}`, [u, v], [[`${P(u, m + n)}${P(v, i + n)}`, EA], [`${P(u, m * n)}${P(v, -i * n)}`, KV]], h2M, { aus: `(${P(u, m)}${P(v, i)})${hx(n)}` }); },
    () => { const a = wahl([2, 3]);
      return luecken(heft(`Vereinfache (${a}x²y)³ · (xy²)² Schritt für Schritt.`, 'Schreibe zu jedem Schritt die Regel dazu.', 'Setze dann x = 1 und y = 2 ein.', 'Kontrollwert: {{a}}'), { a: lk(a ** 3 * 2 ** 7, [[a * 2 ** 7, VN], [a ** 3 * 2 ** 5, EA]]) }, h2M, { nachweis: RG(`(${a} · 1² · 2)³ · (1 · 2²)² = {{a}}`, `${a ** 3} · 1⁸ · 2⁷ = {{a}}`) }); },
    () => aussagen(Z('Die Variable x steht für eine Zahl, die nicht 0 ist.', 'Kreuze alle richtigen Aussagen an.'), mische([['(x²)³ = x⁶', true], ['(x²)³ = x⁵', false, EA], ['(2x)³ = 2x³', false, VN], ['(x⁻¹)⁻¹ = x', true], ['(x³)² = (x²)³', true], ['(3x)² = 9x²', true], ['(x²)⁰ = 0', false, NU], ['(x⁻²)² = x⁰', false, EA]]).slice(0, 5), h2M),
  ]);
  const h2E = H('E', 'Arbeite von innen nach außen: erst Klammern potenzieren, dann gleiche Basen zusammenfassen. Ein Exponent mit Variable wird wie ein Term behandelt.');
  S(B2, 'E', [
    () => { const b = wahl([2, 3, 5]), k = zz(2, 4);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze die Potenz an, die zu (${P(b, 'n')})${hx(k)} · ${P(b, 'n')} gleichwertig ist.`), P(b, `${k + 1}n`), [[P(b, `2n+${k}`), EA], [P(b * b, `${k + 1}n`), BM], [P(b, `${k}n`), SS]], h2E, { aus: `(${P(b, 'n')})${hx(k)} · ${P(b, 'n')}` }); },
    () => { const v = V(), a = wahl([2, 3]), m = zz(2, 4), q = -zz(1, 3);
      return pterm(Z('Vereinfache.', BT(`(${a}${P(v, m)})²`, `${a * a}${P(v, q)}`)), P(v, 2 * m - q), [v], [[P(v, 2 * m + q), KV], [P(v, m + 2 - q), EA], [`1⁄${a}${P(v, 2 * m - q)}`, VN]], h2E, { aus: BT(`(${a}${P(v, m)})²`, `${a * a}${P(v, q)}`) }); },
    () => { const [u, v] = V2(), m = zz(2, 4), i = -zz(1, 3), p = -zz(1, 2), q = zz(1, 3), e = m * 2 + p * 3, f = i * 2 + q * 3;
      if (e === 0 || f === 0) return null;
      return pterm(`Vereinfache (${P(u, m)}${P(v, i)})² · (${P(u, p)}${P(v, q)})³.`, `${P(u, e)}${P(v, f)}`, [u, v], [[`${P(u, m + 2 + p + 3)}${P(v, i + 2 + q + 3)}`, EA], [`${P(u, m * 2 * p * 3)}${P(v, i * 2 * q * 3)}`, EM]], h2E, { aus: `(${P(u, m)}${P(v, i)})² · (${P(u, p)}${P(v, q)})³` }); },
    () => { const [m, n] = wahl([[2, 3], [2, 4], [3, 4], [2, 5], [3, 5]]);
      return auswahl(Z(`Begründe, warum (${P('a', m)})${hx(n)} = (${P('a', n)})${hx(m)} gilt.`, 'Kreuze die richtige Begründung an.'),
        [opt(`Beide Terme sind ${P('a', m * n)}, denn ${m} · ${n} = ${n} · ${m}.`, true), opt(`Beide Terme sind ${P('a', m + n)}, denn ${m} + ${n} = ${n} + ${m}.`, false, EA), opt(`Das gilt nicht. (${P('a', m)})${hx(n)} = ${P('a', m ** n)} und (${P('a', n)})${hx(m)} = ${P('a', n ** m)}.`, false, VT), opt('Das gilt nur für a = 1.', false, UB)], h2E,
        { nachweis: [...RG(`(${P('a', m)})${hx(n)} = (${P('a', n)})${hx(m)}`, `(${P('a', m)})${hx(n)} = ${P('a', m * n)}`), ...FREI('Begründung mit dem Vertauschen der Faktoren')], kompetenz: ['argumentieren'] }); },
    () => { const b = wahl([2, 3]), [m, n, k, i, j] = wahl([[3, 4, -5, 2, 3], [2, 5, -3, 3, 2], [4, 3, -6, 2, 2], [3, 3, -2, 2, 2], [2, 6, -4, 2, 3]]), w = m * n + k - i * j;
      const t = BT(`(${P(b, m)})${hx(n)} · ${P(b, k)}`, `(${P(b, i)})${hx(j)}`);
      return luecken(heft('Vereinfache den Bruch Schritt für Schritt zu einer Potenz.', t, `Kontrollwert: ${b}{{hoch}} = {{a}}`), { hoch: lk(w, [[m + n + k - i - j, EA]]), a: lk(b ** w, [[b * w, ME]]) }, h2E, { nachweis: RG(`${t} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const v = V(), h = nicht0(-4, 4), n = zz(2, 3), k = nicht0(-3, 5), s = h * n + k;
      return luecken(Z('Bestimme den Exponenten.', `(${v}{{hoch}})${hx(n)} · ${P(v, k)} = ${P(v, s)}`), { hoch: lk(h, [[s - k - n, EA], [s - k, SS]]) }, h2E, { nachweis: RG(`(${v}{{hoch}})${hx(n)} · ${P(v, k)} = ${P(v, s)}`), kompetenz: ['probleme-loesen'] }); },
  ]);

  // ================= H1: gleicher Exponent, multiplizieren und dividieren =================
  const h3F = H('F', 'Gleicher Exponent: Du nimmst die Basen mal und lässt den Exponenten stehen. Beim Teilen teilst du die Basen.',
    ['2² · 5² = (2 · 5) · (2 · 5) = 10².', '6² : 3² = (6 : 3)² = 2².', '4² · 5² = (4 · 5) · (4 · 5) = 20².'],
    'Bilde Paare aus je einem Faktor der ersten und der zweiten Potenz. Rechne ein Paar aus.');
  S(H1, 'F', [
    () => { const [a, b] = wahl([[2, 5], [2, 3], [3, 4], [2, 4], [5, 4], [3, 5]]), n = zz(2, 3);
      return luecken(Z('Bilde Paare.', `Ergänze: ${P(a, n)} · ${P(b, n)} = ${Array(n).fill(`(${a} · ${b})`).join(' · ')} = {{b}}${hx(n)}`), { b: lk(a * b, [[a + b, SU]]) }, h3F, { nachweis: RG(`${P(a, n)} · ${P(b, n)} = {{b}}${hx(n)}`) }); },
    () => { const [a, b] = wahl([[4, 3], [2, 6], [5, 2], [3, 3], [2, 4], [5, 4], [2, 3]]);
      return luecken(Z('Der Exponent bleibt.', `Ergänze: ${a}² · ${b}² = (${a} · ${b})² = {{b}}² = {{a}}`), { b: lk(a * b, [[a + b, SU]]), a: lk((a * b) ** 2, [[2 * a * b, ME], [(a + b) ** 2, SU]]) }, h3F, { nachweis: RG(`${a}² · ${b}² = {{b}}²`, `{{b}}² = {{a}}`) }); },
    () => { const [a, b] = wahl([[6, 2], [8, 4], [9, 3], [10, 2], [12, 3], [10, 5], [12, 4], [15, 5]]), n = zz(2, 4);
      return luecken(Z('Der Exponent bleibt.', `Ergänze: ${P(a, n)} : ${P(b, n)} = (${a} : ${b})${hx(n)} = {{b}}${hx(n)}`), { b: lk(a / b, [[a - b, SU]]) }, h3F, { nachweis: RG(`${P(a, n)} : ${P(b, n)} = {{b}}${hx(n)}`) }); },
    () => { const [a, b] = wahl([[2, 5], [4, 5], [2, 3], [3, 5], [2, 7]]), n = zz(3, 6);
      return pwahl(Z(`Schreibe ${P(a, n)} · ${P(b, n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(a * b, n), [[P(a * b, 2 * n), EX], [P(a + b, n), SU]], h3F, { aus: `${P(a, n)} · ${P(b, n)}` }); },
    () => { const [a, b, n] = wahl([[5, 2, 2], [5, 2, 3], [2, 5, 4], [4, 25, 2], [50, 2, 2], [20, 5, 2], [5, 20, 3]]);
      return luecken(Z('Rechne geschickt.', `Ergänze: ${P(a, n)} · ${P(b, n)} = {{b}}${hx(n)} = {{a}}`), { b: lk(a * b, [[a + b, SU]]), a: lk((a * b) ** n, [[a * b * n, ME]]) }, h3F, { bild: (a * b) ** n >= 1000 ? B.zahlTafel((a * b) ** n) : null, nachweis: RG(`${P(a, n)} · ${P(b, n)} = {{b}}${hx(n)}`, `{{b}}${hx(n)} = {{a}}`) }); },
    () => { const [a, b] = wahl([[8, 4], [9, 3], [10, 2], [12, 3], [20, 4], [12, 4], [10, 5], [6, 2]]), n = zz(2, 3), q = a / b;
      return luecken(Z('Teile zuerst die Basen.', `Ergänze: ${P(a, n)} : ${P(b, n)} = {{b}}${hx(n)} = {{a}}`), { b: lk(q, [[a - b, SU]]), a: lk(q ** n, q * n !== q ** n ? [[q * n, ME]] : []) }, h3F, { nachweis: RG(`${P(a, n)} : ${P(b, n)} = {{b}}${hx(n)}`, `{{b}}${hx(n)} = {{a}}`) }); },
  ]);
  const h3G = H('G', 'Gleicher Exponent: Die Basen werden multipliziert oder dividiert, der Exponent bleibt. Rückwärts gilt: Ein Exponent hinter der Klammer gehört zu jedem Faktor.',
    ['2³ · 5³ = 10³.', '(3a)² = 3² · a² = 9a².', '4³ · 5³ = 20³.'],
    'Prüfe zuerst, ob die Exponenten gleich sind. Rechne dann nur mit den Basen.');
  S(H1, 'G', [
    () => { const v = V(), [a, n] = wahl([[3, 2], [2, 3], [5, 2], [2, 4], [4, 2], [3, 3], [10, 2]]);
      return luecken(Z('Der Exponent gehört zu jedem Faktor in der Klammer.', `Ergänze: (${a}${v})${hx(n)} = ${P(a, n)} · ${P(v, n)} = {{a}}${P(v, n)}`), { a: lk(a ** n, [[a * n, ME], [a, VN]]) }, h3G, { nachweis: RG(`(${a}${v})${hx(n)} = {{a}}${P(v, n)}`) }); },
    () => { const [a, b] = wahl([[20, 5], [12, 4], [18, 6], [30, 6], [24, 8], [15, 3], [28, 7]]), n = zz(3, 6);
      return luecken(`Ergänze: ${P(a, n)} : ${P(b, n)} = {{b}}{{hoch}}`, { b: lk(a / b, [[a - b, SU]]), hoch: lk(n, [[0, EX], [1, EX]]) }, h3G, { nachweis: RG(`${P(a, n)} : ${P(b, n)} = {{b}}{{hoch}}`) }); },
    () => { const [a, b] = wahl([[2, 5], [4, 5], [2, 3], [5, 6], [4, 25]]), n = -zz(2, 4);
      return luecken(Z('Die Regel gilt auch für negative Exponenten.', `Ergänze: ${P(a, n)} · ${P(b, n)} = {{b}}{{hoch}}`), { b: lk(a * b, [[a + b, SU]]), hoch: lk(n, [[2 * n, EX], [n * n, EX]]) }, h3G, { nachweis: RG(`${P(a, n)} · ${P(b, n)} = {{b}}{{hoch}}`) }); },
    () => { const [u, v] = V2(), n = zz(3, 7);
      return pwahl(Z(`Schreibe ${P(u, n)} · ${P(v, n)} mit einer Klammer.`, 'Kreuze den richtigen Term an.'), `(${u}${v})${hx(n)}`, [[`(${u}${v})${hx(2 * n)}`, EX], [`(${u} + ${v})${hx(n)}`, SU]], h3G, { aus: `${P(u, n)} · ${P(v, n)}` }); },
    () => { const [a, b] = wahl([[15, 5], [12, 4], [18, 6], [20, 4], [14, 7], [20, 10], [18, 9]]), n = wahl([2, 3]), q = a / b;
      return zl(Z('Teile zuerst die Basen.', `Berechne ${P(a, n)} : ${P(b, n)}.`), q ** n, [[q, SS], ...(q * n !== q ** n ? [[q * n, ME]] : []), [(a - b) ** n, SU]], h3G, { nachweis: WERT(`${P(a, n)} : ${P(b, n)}`) }); },
    () => { const [a, b] = wahl([[2, 5], [4, 5], [2, 3], [3, 4]]), n = zz(3, 4), k = kind();
      return urteil(rechnet(k, `${P(a, n)} · ${P(b, n)} = ${P(a * b, 2 * n)}`), `${P(a, n)} · ${P(b, n)}`, P(a * b, 2 * n), P(a * b, n), false, EX, [[P(a + b, n), SU], [P(a * b, n * n), EX]], h3G); },
  ]);
  const h3M = H('M', 'Ein Exponent hinter der Klammer gilt für Zähler und Nenner und für jeden Faktor. Passen die Basen gut zusammen, rechne erst die Basen und dann die Potenz.',
    'Suche Basen, deren Produkt oder Quotient eine einfache Zahl ist, zum Beispiel 10 oder 1.');
  S(H1, 'M', [
    () => { const v = V(), [a, n] = wahl([[4, 3], [5, 3], [6, 2], [2, 6], [3, 4], [7, 2], [2, 5]]);
      return pterm(`Schreibe ohne Klammer: (${a}${v})${hx(n)}`, `${a ** n}${P(v, n)}`, [v], [[`${a}${P(v, n)}`, VN], [`${a * n}${P(v, n)}`, ME]], h3M, { aus: `(${a}${v})${hx(n)}` }); },
    () => { const v = V(), [a, n] = wahl([[3, 2], [2, 3], [2, 4], [5, 2], [4, 2], [10, 3], [3, 3]]);
      return pterm(Z('Schreibe ohne Klammer.', `(${BT(v, a)})${hx(n)}`), `1⁄${a ** n}${P(v, n)}`, [v], [[`1⁄${a}${P(v, n)}`, VN], [`1⁄${a * n}${P(v, n)}`, ME]], h3M, { aus: `(${BT(v, a)})${hx(n)}` }); },
    () => { const [a, b, n, w] = wahl([['2,5', 4, 3, 1000], ['0,5', 20, 4, 10000], ['1,25', 8, 2, 100], ['0,2', 50, 3, 1000], ['0,25', 4, 7, 1], ['1,5', 2, 4, 81], ['0,5', 6, 3, 27], ['2,5', 2, 3, 125]]);
      return zl(Z('Rechne geschickt.', `Berechne ${a}${hx(n)} · ${P(b, n)}.`), w, [[w * 10, 'potenz-nullen'], ...(w > 10 ? [[w / 10, 'potenz-nullen']] : [])], h3M, { nachweis: WERT(`${a}${hx(n)} · ${P(b, n)}`) }); },
    () => { const [g, a] = wahl([[12, 3], [18, 2], [20, 4], [15, 3], [14, 2], [30, 5], [21, 7], [24, 6]]), n = zz(3, 7);
      return luecken(Z('Zerlege die Basis in zwei Faktoren.', `Ergänze: ${P(g, n)} = ${P(a, n)} · {{b}}{{hoch}}`), { b: lk(g / a, [[g - a, SU]]), hoch: lk(n, [[1, EX]]) }, h3M, { nachweis: RG(`${P(g, n)} = ${P(a, n)} · {{b}}{{hoch}}`) }); },
    () => { const [a, b, q] = wahl([['0,5', 6, 3], ['0,5', 4, 2], ['0,2', 10, 2], ['0,25', 8, 2], ['0,5', 10, 5], ['0,2', 15, 3], ['0,1', 20, 2]]), n = zz(2, 3);
      return luecken(Z('Berechne.', `${a}${hx(-n)} · ${P(b, -n)} = {{z}}⁄{{n}}`), { z: lk(1, [[q ** n, KV]]), n: lk(q ** n, [[1, KV], ...(q * n !== q ** n ? [[q * n, ME]] : [])]) }, h3M, { nachweis: RG(`${a}${hx(-n)} · ${P(b, -n)} = {{z}}⁄{{n}}`) }); },
    () => aussagen(Z('Alle Variablen stehen für Zahlen, die nicht 0 sind.', 'Kreuze alle richtigen Aussagen an.'), mische([['a³ · b³ = (ab)³', true], ['a³ · b³ = (ab)⁶', false, EX], ['a³ + b³ = (a + b)³', false, SU], [`${BT('a⁴', 'b⁴')} = (${BT('a', 'b')})⁴`, true], ['(2a)³ = 2a³', false, VN], ['a² · b³ = (ab)⁵', false, UB], ['(3a)² = 9a²', true], ['(ab)⁻² = a⁻²b⁻²', true]]).slice(0, 5), h3M),
  ]);
  const h3E = H('E', 'Das Gesetz für gleiche Exponenten gilt auch mit Variablen im Exponenten und in beide Richtungen. Fasse zuerst Basen mit gleichem Exponenten zusammen und kürze dann.');
  S(H1, 'E', [
    () => { const [a, b] = wahl([[2, 5], [2, 3], [4, 5], [3, 5], [2, 7]]);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze die Potenz an, die zu ${P(a, 'n')} · ${P(b, 'n')} gleichwertig ist.`), P(a * b, 'n'), [[P(a * b, '2n'), EX], [P(a + b, 'n'), SU], [P(a * b, 'n+n'), EX]], h3E, { aus: `${P(a, 'n')} · ${P(b, 'n')}` }); },
    () => { const v = V(), [a, b] = wahl([[2, 5], [4, 5], [2, 10], [5, 4]]), n = 3, c = a * b, w = c ** n / c ** 2;
      return pterm(`Vereinfache (${a}${v})³ · (${b}${v})³ : (${c}${v})².`, `${w}${P(v, 4)}`, [v], [[`${w}${P(v, 7)}`, ED], [`${w}${P(v, 1)}`, EX], [P(v, 4), VN]], h3E, { aus: `(${a}${v})³ · (${b}${v})³ : (${c}${v})²` }); },
    () => { const [t, w] = wahl([['0,125⁴ · 8⁴ + 4⁻² · 8²', 5], ['0,5⁶ · 2⁶ + 3⁻² · 6²', 5], ['0,25³ · 4³ + 2⁻³ · 6³', 28], ['0,2⁵ · 5⁵ + 5⁻² · 10²', 5], ['1,5⁴ · 2⁴ − 3⁻³ · 9³', 54], ['2,5² · 4² − 2⁻⁴ · 8⁴', -156]]);
      return zl(Z('Rechne geschickt.', `Berechne ${t}.`), w, [[w + 1, NU], [w - 1, NU]], h3E, { nachweis: WERT(t) }); },
    () => { const k = kind(), [a, m, b, n] = wahl([[2, 3, 3, 4], [2, 4, 3, 2], [2, 2, 5, 3], [3, 2, 2, 5]]);
      return auswahl(Z(`${k} sagt: „${P(a, m)} · ${P(b, n)} = ${P(a * b, m + n)}.“`, 'Beurteile die Aussage.'),
        [opt(`Das stimmt nicht. Weder die Basis noch der Exponent ist gleich. Richtig ist ${a ** m} · ${b ** n} = ${fz(a ** m * b ** n)}.`, true), opt('Das stimmt. Die Basen werden multipliziert und die Exponenten addiert.', false, UB), opt(`Das stimmt nicht. Richtig ist ${P(a * b, m * n)}.`, false, UB), opt(`Das stimmt nicht. Richtig ist ${P(a + b, m + n)}.`, false, SU)], h3E,
        { nachweis: [...RG(`${P(a, m)} · ${P(b, n)} = ${a ** m * b ** n}`), ...FREI('kein Potenzgesetz passt')], kompetenz: ['argumentieren'] }); },
    () => { const [a, b, n, mal] = wahl([[5, 2, 3, true], [6, 3, 4, false], [5, 4, 2, true], [8, 2, 3, false], [3, 2, 4, true], [10, 5, 5, false], [25, 4, 2, true], [9, 3, 3, false]]), r = mal ? (a * b) ** n : (a / b) ** n;
      return luecken(Z('Bestimme die Basis.', `{{b}}${hx(n)} ${mal ? '·' : ':'} ${P(b, n)} = ${fz(r)}`), { b: lk(a, [[mal ? a * b : a / b, SS]]) }, h3E, { nachweis: RG(`{{b}}${hx(n)} ${mal ? '·' : ':'} ${P(b, n)} = ${fz(r)}`), kompetenz: ['probleme-loesen'] }); },
    () => aussagen(Z('Die Variable n steht für eine natürliche Zahl.', 'Kreuze alle Aussagen an, die für jede solche Zahl stimmen.'), mische([['2ⁿ · 3ⁿ = 6ⁿ', true], ['2ⁿ · 2ⁿ = 4ⁿ', true], ['2ⁿ + 2ⁿ = 2ⁿ⁺¹', true], ['2ⁿ · 3ⁿ = 6²ⁿ', false, EX], ['6ⁿ : 2ⁿ = 3', false, EX], ['2ⁿ + 3ⁿ = 5ⁿ', false, SU], ['10ⁿ : 5ⁿ = 2ⁿ', true]]).slice(0, 5), h3E, { kompetenz: ['argumentieren'] }),
  ]);

  // ================= H2: rückwärts, geschickt rechnen, die passende Regel wählen =================
  const h4F = H('F', 'Prüfe zuerst: Ist die Basis gleich oder der Exponent? Gleiche Basis: Exponenten addieren. Gleicher Exponent: Basen malnehmen. 2 · 5 = 10 macht das Rechnen leicht.',
    ['2³ · 5³ = 10³ = 1000.', '2³ · 2² = 2⁵ = 32.', '2² · 5² = 10² = 100.'],
    'Unterstreiche, was gleich ist: die Basis oder der Exponent.');
  S(H2, 'F', [
    () => { const n = zz(2, 6);
      return luecken(Z('Rechne geschickt: 2 · 5 = 10.', `Ergänze: ${P(2, n)} · ${P(5, n)} = ${P(10, n)} = {{a}}`), { a: lk(10 ** n, [[10 * n, ME], [10 ** (n + 1), 'potenz-nullen']]) }, h4F, { bild: B.zahlTafel(10 ** n), nachweis: RG(`${P(2, n)} · ${P(5, n)} = {{a}}`) }); },
    () => { const gleich = wahl(['basis', 'exponent']), b = wahl([2, 3, 4, 5]), c = b + zz(1, 3), m = zz(2, 5), n = m + zz(1, 3), t = gleich === 'basis' ? `${P(b, m)} · ${P(b, n)}` : `${P(b, m)} · ${P(c, m)}`;
      return auswahl(`Kreuze an, was bei ${t} gleich ist.`, [opt('die Basis', gleich === 'basis', UB), opt('der Exponent', gleich === 'exponent', UB), opt('nichts', false, UB)].map((o) => (o.richtig ? { text: o.text, richtig: true } : o)), h4F, { nachweis: FREI('gleiche Basis oder gleicher Exponent, am Term abzulesen') }); },
    () => { const [g, a] = wahl([[6, 2], [10, 2], [12, 3], [15, 3], [20, 4], [14, 7], [6, 3]]), n = zz(2, 4);
      return luecken(Z(`${g} = ${a} · ${g / a}`, `Ergänze: ${P(g, n)} = ${P(a, n)} · {{b}}${hx(n)}`), { b: lk(g / a, [[g - a, SU]]) }, h4F, { nachweis: RG(`${P(g, n)} = ${P(a, n)} · {{b}}${hx(n)}`) }); },
    () => { const gleich = wahl(['basis', 'exponent']), b = wahl([2, 3, 4]), m = zz(2, 3), n = zz(3, 4);
      if (gleich === 'basis') return pwahl(Z(`Schreibe ${P(b, m)} · ${P(b, n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b, m + n), [[P(b * b, m + n), BM], [P(b, m * n), EM]], h4F, { aus: `${P(b, m)} · ${P(b, n)}` });
      return pwahl(Z(`Schreibe ${P(b, n)} · ${P(5, n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(b * 5, n), [[P(b * 5, 2 * n), EX], [P(b + 5, n), SU]], h4F, { aus: `${P(b, n)} · ${P(5, n)}` }); },
    () => { const [a, b, n] = wahl([[5, 2, 3], [25, 4, 2], [50, 2, 2], [20, 5, 3], [5, 2, 4], [2, 50, 3], [4, 25, 3]]);
      return zl(Z('Rechne geschickt.', `Berechne ${P(a, n)} · ${P(b, n)}.`), (a * b) ** n, [[a * b * n, ME], [(a * b) ** n * 10, 'potenz-nullen']], h4F, { bild: B.zahlTafel((a * b) ** n), nachweis: WERT(`${P(a, n)} · ${P(b, n)}`) }); },
    () => { const b = wahl([2, 3]), c = b === 2 ? 5 : 2;
      return zuordnen('Ordne jedem Term die Potenz zu.', [[`${b}³ · ${b}²`, P(b, 5)], [`${b}³ · ${c}³`, P(b * c, 3)], [`(${b}³)²`, P(b, 6)]], h4F, { nachweis: PAARE }); },
  ]);
  const h4G = H('G', 'Die Potenzgesetze gelten in beide Richtungen. Sie gelten nur für Mal und Geteilt, und nur bei gleicher Basis oder gleichem Exponenten.',
    ['x⁶ = x² · x⁴, denn 2 + 4 = 6.', 'x¹² = (x³)⁴, denn 3 · 4 = 12.', 'x⁸ = x³ · x⁵, denn 3 + 5 = 8.'],
    'Frage dich: Welche Rechnung mit den Exponenten ergibt den Exponenten auf der anderen Seite?');
  S(H2, 'G', [
    () => { const [u, v] = V2(), art = wahl([0, 1]), n = zz(3, 6), m = n + zz(1, 3);
      const t = art ? `${P(u, n)} · ${P(v, n)}` : `${P(u, m)} · ${P(u, n)}`;
      return auswahl(`Kreuze die passende Regel für ${t} an.`, [opt('Basen multiplizieren und den Exponenten behalten', art === 1, UB), opt('Exponenten addieren und die Basis behalten', art === 0, UB), opt('Exponenten multiplizieren und die Basis behalten', false, EM)].map((o) => (o.richtig ? { text: o.text, richtig: true } : o)), h4G, { nachweis: FREI('Regelwahl: gleiche Basis oder gleicher Exponent') }); },
    () => { const [a, b, n, w] = wahl([['0,5', 2, 4, 1], ['0,2', 5, 3, 1], ['0,25', 4, 5, 1], ['0,1', 10, 6, 1], ['0,5', 20, 3, 1000], ['0,2', 50, 2, 100], ['0,5', 4, 3, 8], ['0,25', 8, 2, 4]]);
      return zl(Z('Rechne geschickt.', `Berechne ${a}${hx(n)} · ${P(b, n)}.`), w, [[w === 1 ? 0 : w * 10, w === 1 ? NU : 'potenz-nullen']], h4G, { nachweis: WERT(`${a}${hx(n)} · ${P(b, n)}`) }); },
    () => { const v = V(), k = zz(2, 5), s = k + zz(2, 6);
      return luecken(Z('Schreibe als Produkt von zwei Potenzen mit gleicher Basis.', `Ergänze den Exponenten: ${P(v, s)} = ${P(v, k)} · ${v}{{hoch}}`), { hoch: lk(s - k, [[s + k, ED], ...(s % k === 0 && s / k !== s - k ? [[s / k, EM]] : [])]) }, h4G, { nachweis: RG(`${P(v, s)} = ${P(v, k)} · ${v}{{hoch}}`) }); },
    () => { const v = V(), k = zz(2, 5), h = zz(2, 5);
      if (k * h === k + h) return null;
      return luecken(Z('Schreibe als Potenz einer Potenz.', `Ergänze den Exponenten: ${P(v, k * h)} = (${P(v, k)}){{hoch}}`), { hoch: lk(h, [[k * h - k, EA]]) }, h4G, { nachweis: RG(`${P(v, k * h)} = (${P(v, k)}){{hoch}}`) }); },
    () => { const [a, b] = wahl([[2, 5], [2, 3], [3, 5], [3, 4]]), m = zz(2, 4), n = m + zz(1, 2);
      return wahl1('Kreuze den Term an, zu dem kein Potenzgesetz passt.', `${P(a, m)} · ${P(b, n)}`, [[`${P(a, m)} · ${P(a, n)}`, UB], [`${P(a, m)} · ${P(b, m)}`, UB]], h4G, { nachweis: FREI('weder gleiche Basis noch gleicher Exponent') }); },
    () => { const b = wahl([2, 3]), n = zz(2, 4), k = kind(), w = 2 * b ** n;
      return urteil(rechnet(k, `${P(b, n)} + ${P(b, n)} = ${P(b, 2 * n)}`), `${P(b, n)} + ${P(b, n)}`, P(b, 2 * n), w, false, SU, [[b ** n, SS], [P(b, n * n), SU]], h4G); },
  ]);
  const h4M = H('M', 'Schreibe Zahlen als Potenzen derselben Basis: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³. Dann passen die Gesetze für gleiche Basen. Bei Plus hilft Ausklammern: 2³ + 2³ = 2 · 2³.',
    'Suche die gemeinsame Basis und schreibe jede Zahl als Potenz dieser Basis.');
  S(H2, 'M', [
    () => { const n = zz(4, 8), k = n - zz(1, 3);
      return zl(Z('Rechne geschickt.', `Berechne ${P(2, n)} · ${P(5, n)} : ${P(10, k)}.`), 10 ** (n - k), [[10 ** (n + k > 9 ? 9 : n + k), ED], [10 * (n - k), ME]], h4M, { nachweis: WERT(`${P(2, n)} · ${P(5, n)} : ${P(10, k)}`) }); },
    () => { const [g, b, e] = wahl([[8, 2, 3], [4, 2, 2], [16, 2, 4], [32, 2, 5], [9, 3, 2], [27, 3, 3], [25, 5, 2]]), k = zz(3, 8);
      return pterm(`Schreibe als eine Potenz mit der Basis ${b}: ${g} · ${P(b, k)}`, P(b, e + k), [], [[P(g * b, k), BM], [P(b, e * k), EM], [P(b, k + 1), SS]], h4M, { aus: `${g} · ${P(b, k)}` }); },
    () => { const [g, b, e] = wahl([[9, 3, 2], [27, 3, 3], [81, 3, 4], [4, 2, 2], [8, 2, 3], [16, 2, 4], [25, 5, 2], [100, 10, 2], [1000, 10, 3]]), k = wahl([2, 3, 4, 5, -2, -3]);
      if (e + k === e * k) return null;
      return pterm(`Schreibe als eine Potenz mit der Basis ${b}: ${P(g, k)}`, P(b, e * k), [], [[P(b, e + k), EA], [P(b, k), SS]], h4M, { aus: P(g, k) }); },
    () => { const [g, m, b, n] = wahl([[4, 5, 2, 8], [8, 3, 2, 7], [9, 3, 3, 4], [27, 2, 3, 5], [25, 3, 5, 4], [16, 2, 2, 6], [4, 6, 2, 9], [9, 4, 3, 6]]), w = g ** m / b ** n;
      return luecken(heft(`Schreibe ${P(g, m)} als Potenz mit der Basis ${b}.`, `Berechne dann ${P(g, m)} : ${P(b, n)}.`, 'Kontrollwert: {{a}}'), { a: lk(w, [[(g / b) ** (m > n ? m - n : 1), UB]]) }, h4M, { nachweis: RG(`${P(g, m)} : ${P(b, n)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 4, 5]), n = zz(2, 6);
      return luecken(Z(`Hier stehen ${b} gleiche Summanden.`, `Ergänze: ${Array(b).fill(P(b, n)).join(' + ')} = ${b} · ${P(b, n)} = ${b}{{hoch}}`), { hoch: lk(n + 1, [[b * n, SU], [n, SS]]) }, h4M, { nachweis: RG(`${Array(b).fill(P(b, n)).join(' + ')} = ${b}{{hoch}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['2⁵ · 5⁵ = 10⁵', true], ['2³ + 2⁴ = 2⁷', false, SU], ['4³ = 2⁶', true], ['6⁴ = 2⁴ · 3⁴', true], ['2³ · 3² = 6⁵', false, UB], ['(2 + 3)² = 2² + 3²', false, SU], ['9⁵ = 3¹⁰', true], ['8² = 2⁵', false, EA]]).slice(0, 5), h4M),
  ]);
  const h4E = H('E', 'Zerlege jede Basis in Primfaktoren oder schreibe sie als Potenz einer gemeinsamen Basis. Kürze dann Potenzen mit gleicher Basis.');
  S(H2, 'E', [
    () => { const [g, b, e] = wahl([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [25, 5, 2]]), [h, f] = wahl([[b ** 2, 2], [b ** 3, 3], [b, 1]]);
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze die Potenz mit der Basis ${b} an, die zu ${P(g, 'n')} · ${h} gleichwertig ist.`), P(b, `${e}n+${f}`), [[P(b, `n+${f}`), SS], [P(b, `${e * f}n`), EM], [P(b, `${e + f}n`), EA]], h4E, { aus: `${P(g, 'n')} · ${h}` }); },
    () => { const [t, w] = wahl([['{6⁵ · 10⁴⁄15⁴ · 4⁴}', 6], ['{12³ · 5³⁄6³ · 10²}', 10], ['{4⁶ · 5⁵⁄2¹⁰ · 10⁵}', '0,125'], ['{9³ · 2⁶⁄6⁶}', 1], ['{15⁴ · 2⁵⁄6⁴ · 5⁴}', 2], ['{8⁴ · 3⁵⁄6⁵ · 4³}', 2], ['{10⁶ · 3³⁄15³ · 2⁶}', 125]]);
      return zl(Z('Zerlege die Basen und kürze.', `Berechne ${t}.`), w, typeof w === 'number' ? [[w * 10, 'potenz-nullen'], [0, NU]] : [[8, KV]], h4E, { nachweis: WERT(t) }); },
    () => { const v = V(), k = wahl([3, 4, 5]), q = -zz(1, 3), w = 2 ** k / 4;
      return pterm(Z('Vereinfache.', BT(`(2${v})${hx(k)} · ${P(v, q)}`, `4${v}`)), `${w}${P(v, k + q - 1)}`, [v], [[`1⁄2${P(v, k + q - 1)}`, VN], [`${w}${P(v, k + q)}`, NU], [`${w}${P(v, k - q - 1)}`, KV]], h4E, { aus: BT(`(2${v})${hx(k)} · ${P(v, q)}`, `4${v}`) }); },
    () => { const b = wahl([2, 3]);
      return auswahl(Z(b === 2 ? 'Begründe, warum 2ⁿ + 2ⁿ = 2ⁿ⁺¹ gilt.' : 'Begründe, warum 3ⁿ + 3ⁿ + 3ⁿ = 3ⁿ⁺¹ gilt.', 'Kreuze die richtige Begründung an.'),
        [opt(b === 2 ? 'Es gilt 2ⁿ + 2ⁿ = 2 · 2ⁿ. Und 2¹ · 2ⁿ = 2ⁿ⁺¹.' : 'Es gilt 3ⁿ + 3ⁿ + 3ⁿ = 3 · 3ⁿ. Und 3¹ · 3ⁿ = 3ⁿ⁺¹.', true), opt('Beim Addieren gleicher Potenzen wird der Exponent um 1 größer. Das gilt für jede Basis.', false, SU), opt(`Das gilt nicht. Richtig ist ${b === 2 ? '2ⁿ + 2ⁿ = 4ⁿ' : '3ⁿ + 3ⁿ + 3ⁿ = 9ⁿ'}.`, false, SU), opt(`Das gilt nicht. Richtig ist ${b === 2 ? '2ⁿ + 2ⁿ = 2²ⁿ' : '3ⁿ + 3ⁿ + 3ⁿ = 3³ⁿ'}.`, false, SU)], h4E,
        { nachweis: [...RG(b === 2 ? '2ⁿ + 2ⁿ = 2ⁿ⁺¹' : '3ⁿ + 3ⁿ + 3ⁿ = 3ⁿ⁺¹'), ...FREI('Begründung über gleiche Summanden')], kompetenz: ['argumentieren'] }); },
    () => { const k = wahl([2, 3, 5]), e = zz(2, 4), v = V();
      return luecken(Z(`Ein Würfel hat die Kantenlänge ${k}${P(v, e)}.`, `Bestimme das Volumen: V = {{a}}${v}{{hoch1}}`, `Bestimme den Oberflächeninhalt: O = {{b}}${v}{{hoch2}}`), { a: lk(k ** 3, [[k, VN], [3 * k, ME]]), hoch1: lk(3 * e, [[e + 3, EA]]), b: lk(6 * k * k, [[k * k, SS], [6 * k, VN]]), hoch2: lk(2 * e, [[e + 2, EA]]) }, h4E,
        { bild: B.wuerfel9(0, `${k}${P(v, e)}`, 'V = ?'), nachweis: RG(`(${k}${P(v, e)})³ = {{a}}${v}{{hoch1}}`, `6 · (${k}${P(v, e)})² = {{b}}${v}{{hoch2}}`) }); },
    () => { const [g, m, h, n, b] = wahl([[4, 5, 8, 3, 2], [9, 4, 27, 2, 3], [8, 4, 16, 2, 2], [25, 3, 125, 2, 5], [4, 7, 32, 2, 2], [27, 3, 9, 4, 3]]), e = Math.round(Math.log(g) / Math.log(b)), f = Math.round(Math.log(h) / Math.log(b)), w = e * m - f * n;
      return luecken(heft(`Schreibe ${P(g, m)} und ${P(h, n)} als Potenzen mit der Basis ${b}.`, `Vereinfache dann ${P(g, m)} : ${P(h, n)} zu einer Potenz.`, `Kontrollwert: ${b}{{hoch}}`), { hoch: lk(w, [[m - n, SS], [e * m + f * n, ED]]) }, h4E, { nachweis: RG(`${P(g, m)} : ${P(h, n)} = ${b}{{hoch}}`) }); },
  ]);
}
