// Aufgaben zu 10.2.5 „Potenzen mit rationalen Exponenten“ (R1, R2) nach ADR 0087. Pflicht ab M.
// R1: Potenzen mit einem Bruch als Exponenten als Wurzel schreiben und berechnen, und umgekehrt.
// R2: Die Potenzgesetze auf Potenzen mit rationalen Exponenten anwenden.
// F rechnet nur mit ½ und ⅓ bei Quadrat- und Kubikzahlen, G mit Stammbrüchen 1⁄n, M mit m⁄n (auch negativ), E mit Variablen,
// geschachtelten Wurzeln und Dezimalzahlen als Exponenten. Alle Basen sind positiv.

import { S, H, Z, zz, wahl, mische, kind, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, ALLE,
  NV, KV, NU, EM, EA, ED, BM, VN, BE, WV, SU, ME, SS, NF, P, PB, BT, hx, hb, RG, WERT, PAARE, FREI, pterm, pwahl, kuerze } from './10-2-gemeinsam.mjs';

const R1 = '10.2.5-R1', R2 = '10.2.5-R2';
// Wurzel als Text: W(25) ist „√25“, W('x', 3) ist „∛x“, W('x²', 3) ist „∛(x²)“, W(16, 4) ist „⁴√16“.
const W = (r, n = 2) => { const t = String(r), innen = /^(\d+|[a-z])$/.test(t) ? t : `(${t})`; return n === 2 ? `√${innen}` : n === 3 ? `∛${innen}` : `${hx(n)}√${innen}`; };
// Potenz mit gekürztem Bruch als Exponenten; ein ganzer Exponent steht ohne Bruch: PQ('x', 3, 6) ist „x¹⁄²“, PQ('x', 4, 2) ist „x²“.
const PQ = (b, z, n) => { const [a, c] = kuerze(Math.abs(z), n), v = z < 0 ? -1 : 1; return c === 1 ? P(b, v * a) : PB(b, v * a, c); };
const ganz = (x) => (Number.isInteger(x) ? x : null);

export function rational10() {
  // ================= R1: Bruch als Exponent und Wurzel =================
  const hF = H('F', 'Hoch ½ heißt Quadratwurzel. Hoch ⅓ heißt Kubikwurzel. Suche die Zahl, die mit sich selbst multipliziert die Basis ergibt.',
    ['25¹⁄² = √25 = 5. Denn 5 · 5 = 25.', '8¹⁄³ = ∛8 = 2. Denn 2 · 2 · 2 = 8.', '49¹⁄² = √49 = 7. Denn 7 · 7 = 49.'],
    'Schreibe die Potenz zuerst als Wurzel. Suche dann die Zahl.');
  S(R1, 'F', [
    () => { const r = zz(2, 10), q = r * r;
      return luecken(Z('Hoch ½ heißt Quadratwurzel.', `Ergänze: ${PB(q, 1, 2)} = √${q} = {{a}}`), { a: lk(r, [[ganz(q / 2), BE]]) }, hF, { nachweis: RG(`${PB(q, 1, 2)} = √${q} = {{a}}`) }); },
    () => { const r = wahl([2, 3, 4, 5, 10]), q = r ** 3;
      return luecken(Z('Hoch ⅓ heißt Kubikwurzel.', `Ergänze: ${PB(q, 1, 3)} = ∛${q} = {{a}}`), { a: lk(r, [[ganz(q / 3), BE], [r * r, WV]]) }, hF, { nachweis: RG(`${PB(q, 1, 3)} = ∛${q} = {{a}}`) }); },
    () => { const q = wahl([5, 7, 10, 11, 13, 15]), n = wahl([2, 3]);
      return wahl1(Z(`Schreibe ${PB(q, 1, n)} als Wurzel.`, 'Kreuze die richtige Wurzel an.'), W(q, n), [[W(q, 5 - n), WV], [`${q}⁄${n}`, BE]], hF, { nachweis: WERT(PB(q, 1, n)) }); },
    () => { const q = wahl([3, 5, 6, 7, 10, 11]), n = wahl([2, 3]);
      return luecken(Z('Schreibe als Potenz.', `Ergänze den Exponenten: ${W(q, n)} = ${q}{{hochz}}⁄{{hochn}}`), { hochz: lk(1, [[n, WV]]), hochn: lk(n, [[1, WV], [5 - n, WV]]) }, hF, { nachweis: RG(`${W(q, n)} = ${q}{{hochz}}⁄{{hochn}}`) }); },
    () => { const r1 = wahl([2, 4, 6, 8, 10]), r2 = wahl([2, 3, 4, 5]), q1 = r1 * r1, q2 = r2 ** 3;
      return luecken(Z('Berechne zuerst beide Potenzen.', `${PB(q1, 1, 2)} + ${PB(q2, 1, 3)} = {{a}}`), { a: lk(r1 + r2, [[q1 / 2 + r2, BE]]) }, hF, { nachweis: RG(`${PB(q1, 1, 2)} + ${PB(q2, 1, 3)} = {{a}}`) }); },
    () => { const [a, b, c, d] = wahl([[2, 3, 5, 4], [3, 2, 6, 5], [5, 3, 7, 2], [4, 2, 9, 5], [6, 3, 8, 4]]);
      return zuordnen('Ordne jeder Potenz ihren Wert zu.', [[PB(a * a, 1, 2), String(a)], [PB(b ** 3, 1, 3), String(b)], [PB(c * c, 1, 2), String(c)], [PB(d ** 3, 1, 3), String(d)]], hF, { nachweis: PAARE }); },
  ]);
  const hG = H('G', 'Der Nenner im Exponenten ist der Wurzelexponent. Hoch ¼ heißt vierte Wurzel: Die gesuchte Zahl ergibt viermal mit sich selbst multipliziert die Basis.',
    ['16¹⁄⁴ = ⁴√16 = 2. Denn 2 · 2 · 2 · 2 = 16.', '32¹⁄⁵ = ⁵√32 = 2. Denn 2⁵ = 32.', '81¹⁄⁴ = ⁴√81 = 3. Denn 3⁴ = 81.'],
    'Schreibe die Potenz als Wurzel. Der Nenner wird zum Wurzelexponenten.');
  const NAME = { 2: '½', 3: '⅓', 4: '¼' };
  S(R1, 'G', [
    () => { const [q, n, r] = wahl([[16, 4, 2], [81, 4, 3], [32, 5, 2], [125, 3, 5], [1000, 3, 10], [64, 6, 2], [10000, 4, 10], [243, 5, 3]]);
      return luecken(`Berechne: ${PB(q, 1, n)} = {{a}}`, { a: lk(r, [[ganz(q / n), BE]]) }, hG, { nachweis: RG(`${PB(q, 1, n)} = {{a}}`) }); },
    () => { const q = wahl([3, 5, 7, 10, 12]), n = zz(4, 7);
      return luecken(Z('Schreibe als Potenz.', `Ergänze den Exponenten: ${W(q, n)} = ${q}{{hochz}}⁄{{hochn}}`), { hochz: lk(1, [[n, WV]]), hochn: lk(n, [[1, WV]]) }, hG, { nachweis: RG(`${W(q, n)} = ${q}{{hochz}}⁄{{hochn}}`) }); },
    () => { const n = wahl([2, 3, 4]), r = n === 4 ? wahl([2, 3]) : zz(2, 5);
      return wahl1(Z(`Eine Zahl hoch ${NAME[n]} ist ${r}.`, 'Kreuze die Zahl an.'), r ** n, [[n * r, BE], [n === 2 ? r ** 3 : r * r, WV]], hG, { nachweis: RG(`${PB(r ** n, 1, n)} = ${r}`) }); },
    () => { const v = wahl(['x', 'a', 'y', 'b']), n = zz(2, 6);
      return pwahl(Z(ALLE, `Schreibe ${W(v, n)} als Potenz.`, 'Kreuze die richtige Potenz an.'), PB(v, 1, n), [[P(v, n), BE], [P(v, -n), KV]], hG, { aus: W(v, n) }); },
    () => { const r1 = zz(2, 6), r2 = zz(2, 5);
      return luecken(Z('Berechne.', `${PB(r1 * r1, 1, 2)} · ${PB(r2 ** 3, 1, 3)} = {{a}}`), { a: lk(r1 * r2, [[r1 + r2, SU]]) }, hG, { nachweis: RG(`${PB(r1 * r1, 1, 2)} · ${PB(r2 ** 3, 1, 3)} = {{a}}`) }); },
    () => { const r = wahl([4, 6, 8, 10]), q = r * r, k = kind();
      return urteil(rechnet(k, `${PB(q, 1, 2)} = ${q / 2}`), PB(q, 1, 2), q / 2, r, false, BE, [[q * 2, BE]], hG); },
  ]);
  const hM = H('M', 'Rechne zuerst die Wurzel, dann die Potenz: Der Nenner ist der Wurzelexponent, der Zähler der Exponent. Ein Minus im Exponenten heißt Kehrwert.',
    'Schreibe die Potenz als Wurzel mit dem Nenner als Wurzelexponenten. Berechne zuerst die Wurzel und potenziere dann mit dem Zähler.');
  const MN = [[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [4, 3, 2, 8], [9, 3, 2, 27], [32, 2, 5, 4], [81, 3, 4, 27], [125, 2, 3, 25], [64, 2, 3, 16]];
  S(R1, 'M', [
    () => { const [q, z, n, w] = wahl(MN);
      return zl(`Berechne ${PB(q, z, n)}.`, w, [[ganz(q * z / n), BE]], hM, { nachweis: WERT(PB(q, z, n)) }); },
    () => { const [q, z, n, w] = wahl([[4, 1, 2, 2], [8, 1, 3, 2], [27, 2, 3, 9], [16, 3, 4, 8], [25, 1, 2, 5], [9, 3, 2, 27], [8, 2, 3, 4]]);
      return wahl1(`Kreuze den Wert von ${PB(q, -z, n)} an.`, `1⁄${w}`, [[zt(-w), NV], [String(w), KV], [`−1⁄${w}`, NV]], hM, { nachweis: WERT(PB(q, -z, n)) }); },
    () => { const v = wahl(['x', 'a', 'y']), [z, n] = wahl([[2, 3], [3, 4], [2, 5], [3, 2], [4, 3], [3, 5], [5, 2]]), t = W(`${v}${hx(z)}`, n);
      return pterm(Z(ALLE, 'Schreibe als Potenz mit einem Bruch als Exponenten.', t), PB(v, z, n), [v], [[PB(v, n, z), WV], [P(v, z * n), EM]], hM, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), [z, n] = wahl([[2, 3], [3, 4], [2, 5], [3, 2], [4, 3], [3, 5]]);
      return pwahl(Z(ALLE, `Schreibe ${PB(v, z, n)} als Wurzel.`, 'Kreuze den richtigen Term an.'), W(`${v}${hx(z)}`, n), [[W(`${v}${hx(n)}`, z), WV], [BT(P(v, z), n), BE], [BT(1, W(`${v}${hx(z)}`, n)), KV]], hM, { aus: PB(v, z, n) }); },
    () => { const [q, z, n, w] = wahl(MN), r = zz(2, 6);
      return luecken(Z('Berechne.', `${PB(q, z, n)} · ${PB(r * r, 1, 2)} = {{a}}`), { a: lk(w * r, [[w + r, SU]]) }, hM, { nachweis: RG(`${PB(q, z, n)} · ${PB(r * r, 1, 2)} = {{a}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['8²⁄³ = 4', true], ['4¹⁄² = 2', true], ['9¹⁄² = 4,5', false, BE], ['27⁻¹⁄³ = −3', false, NV], ['16³⁄⁴ = 12', false, BE], ['4³⁄² = 8', true], ['25⁻¹⁄² = 1⁄5', true], ['8¹⁄³ = ∛8', true]]).slice(0, 5), hM),
  ]);
  const hE = H('E', 'Schreibe jede Wurzel als Potenz mit einem Bruch als Exponenten. Bei einer Wurzel aus einer Wurzel werden die Exponenten multipliziert. Eine Dezimalzahl als Exponent schreibst du zuerst als Bruch: 0,5 ist ½.');
  S(R1, 'E', [
    () => { const [q, d, z, n, w] = wahl([[16, '0,5', 1, 2, 4], [81, '0,25', 1, 4, 3], [4, '1,5', 3, 2, 8], [16, '0,75', 3, 4, 8], [32, '0,2', 1, 5, 2], [100, '1,5', 3, 2, 1000], [9, '2,5', 5, 2, 243]]);
      return zl(Z('Schreibe den Exponenten zuerst als Bruch.', `Berechne ${q} hoch ${d}.`), w, [[ganz(q * z / n), BE]], hE, { nachweis: WERT(PB(q, z, n)) }); },
    () => { const v = wahl(['x', 'a', 'y']), [m, n] = wahl([[2, 3], [3, 2], [2, 2], [2, 4], [3, 3], [4, 2]]), t = W(W(v, m), n);
      return pterm(Z(ALLE, 'Schreibe als eine Potenz.', t), PB(v, 1, m * n), [v], [[PB(v, 1, m + n), EA], [P(v, m * n), KV], [m !== n ? PB(v, m, n) : null, WV]], hE, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), [z, n] = wahl([[1, 2], [1, 3], [2, 3], [3, 4], [3, 2], [1, 4]]), t = BT(1, W(z === 1 ? v : `${v}${hx(z)}`, n));
      return pterm(Z(ALLE, 'Schreibe als eine Potenz.', t), PB(v, -z, n), [v], [[PB(v, z, n), KV], [PQ(v, -n, z), WV]], hE, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a']), n = wahl([2, 3]), p = PB(v, 1, n), kette = Array(n).fill(p).join(' · ');
      return auswahl(Z(ALLE, `Begründe, warum ${p} = ${W(v, n)} gilt.`, 'Kreuze die richtige Begründung an.'),
        mische([opt(`Weil ${kette} = ${v}¹ = ${v} gilt.`, true), opt(`Weil ${p} der ${n === 2 ? 'halbe' : 'dritte'} Teil von ${v} ist.`, false, BE), opt(`Weil ${p} = ${BT(1, P(v, n))} gilt.`, false, KV), opt(`Weil ${kette} = ${PB(v, 1, n ** n)} gilt.`, false, EM)]), hE, { nachweis: FREI('Begründung mit dem Potenzgesetz für gleiche Basen') }); },
    () => { const [b, z, n, w] = wahl([['0,25', -1, 2, 2], ['0,04', -1, 2, 5], ['0,125', -1, 3, 2], ['0,01', -3, 2, 1000], ['0,001', -2, 3, 100], ['0,0001', -1, 4, 10]]);
      return zl(`Berechne ${b}${hb(z, n)}.`, w, [[-w, NV]], hE, { nachweis: WERT(`${b}${hb(z, n)}`) }); },
    () => { const [q, z, n, w] = wahl(MN), k = kind(), f = `${q * z}⁄${n}`;
      return urteil(rechnet(k, `${PB(q, z, n)} = ${f}`), PB(q, z, n), f, w, false, BE, [[`1⁄${w}`, KV], [q ** z, SS]], hE); },
  ]);

  // ================= R2: Potenzgesetze mit rationalen Exponenten =================
  const h2F = H('F', 'Die Regeln für Potenzen gelten auch für Brüche als Exponenten. Gleiche Basis: Die Exponenten werden addiert. Zwei Hälften sind ein Ganzes.',
    ['5¹⁄² · 5¹⁄² = 5¹ = 5. Denn ½ + ½ = 1.', '7¹⁄² · 7¹⁄² = 7¹ = 7. Denn ½ + ½ = 1.'],
    'Rechne zuerst mit den Exponenten. Schreibe dann die Potenz.');
  S(R2, 'F', [
    () => { const b = wahl([2, 3, 5, 6, 7, 10]);
      return luecken(Z('Die Exponenten werden addiert.', 'Zwei Hälften sind ein Ganzes.', `Ergänze: ${PB(b, 1, 2)} · ${PB(b, 1, 2)} = ${b}¹ = {{a}}`), { a: lk(b, [[b * b, BM]]) }, h2F, { nachweis: RG(`${PB(b, 1, 2)} · ${PB(b, 1, 2)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 4, 5, 6, 7]);
      return luecken(Z('Die Exponenten werden addiert.', 'Drei Drittel sind ein Ganzes.', `Ergänze: ${PB(b, 1, 3)} · ${PB(b, 1, 3)} · ${PB(b, 1, 3)} = {{a}}`), { a: lk(b, [[b ** 3, BM]]) }, h2F, { nachweis: RG(`${PB(b, 1, 3)} · ${PB(b, 1, 3)} · ${PB(b, 1, 3)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 5, 6, 7, 11]);
      return luecken(Z('Die Exponenten werden multipliziert.', 'Zwei mal ein halb ist 1.', `Ergänze: (${PB(b, 1, 2)})² = ${b}{{hoch}} = {{a}}`), { hoch: lk(1, [[2, SS]]), a: lk(b, [[b * b, SS]]) }, h2F, { nachweis: RG(`(${PB(b, 1, 2)})² = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const [a, b] = wahl([[4, 9], [2, 8], [3, 12], [2, 18], [4, 25], [5, 20], [2, 32]]), r = Math.sqrt(a * b);
      return luecken(Z('Der Exponent ist gleich.', 'Die Basen werden multipliziert.', `Ergänze: ${PB(a, 1, 2)} · ${PB(b, 1, 2)} = ${PB(a * b, 1, 2)} = {{a}}`), { a: lk(r, [[a * b / 2, BE]]) }, h2F, { nachweis: RG(`${PB(a, 1, 2)} · ${PB(b, 1, 2)} = ${PB(a * b, 1, 2)} = {{a}}`) }); },
    () => { const b = wahl([2, 3, 5, 10]), n = wahl([2, 3]), k = 2 * n;
      return luecken(Z('Die Exponenten werden multipliziert.', `Ergänze: (${PB(b, 1, n)})${hx(k)} = ${b}{{hoch}} = {{a}}`), { hoch: lk(2, [[k, SS]]), a: lk(b * b, [[b * 2, ME]]) }, h2F, { nachweis: RG(`(${PB(b, 1, n)})${hx(k)} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const [a, b, c, d] = wahl([[2, 3, 6, 5], [3, 5, 10, 7], [5, 2, 6, 3], [7, 6, 10, 2]]), w = c === 6 ? [4, 9] : [4, 25];
      return zuordnen('Ordne jedem Term seinen Wert zu.', [[`${PB(a, 1, 2)} · ${PB(a, 1, 2)}`, String(a)], [`(${PB(b, 1, 2)})²`, String(b)], [`${PB(w[0], 1, 2)} · ${PB(w[1], 1, 2)}`, String(c)], [`${PB(d, 1, 3)} · ${PB(d, 1, 3)} · ${PB(d, 1, 3)}`, String(d)]], h2F, { nachweis: PAARE }); },
  ]);
  const h2G = H('G', 'Gleiche Basis: Die Exponenten werden addiert oder subtrahiert. Potenz einer Potenz: Die Exponenten werden multipliziert. Rechne mit den Brüchen wie gewohnt.',
    ['x¹⁄² · x¹⁄² = x¹ = x.', '(a¹⁄³)⁶ = a². Denn 6 mal ein Drittel ist 2.', 'y¹⁄⁴ · y¹⁄⁴ = y¹⁄².'],
    'Rechne zuerst nur mit den Exponenten. Kürze den Bruch.');
  S(R2, 'G', [
    () => { const v = wahl(['x', 'a', 'y', 'b']), n = wahl([4, 6, 8, 10]);
      return luecken(Z(ALLE, `Ergänze und kürze: ${PB(v, 1, n)} · ${PB(v, 1, n)} = ${v}{{hochz}}⁄{{hochn}}`), { hochz: lk(1, [[2, NF]]), hochn: lk(n / 2, [[n, NF], [n * n, EM]]) }, h2G, { nachweis: RG(`${PB(v, 1, n)} · ${PB(v, 1, n)} = ${v}{{hochz}}⁄{{hochn}}`) }); },
    () => { const v = wahl(['x', 'a', 'y', 'b']), n = zz(2, 5), k = zz(2, 4);
      return luecken(Z(ALLE, `Ergänze den Exponenten: (${PB(v, 1, n)})${hx(k * n)} = ${v}{{hoch}}`), { hoch: lk(k, [[k * n, SS], [k * n * n, EM]]) }, h2G, { nachweis: RG(`(${PB(v, 1, n)})${hx(k * n)} = ${v}{{hoch}}`) }); },
    () => { const v = wahl(['x', 'a', 'y', 'b']), n = zz(2, 6);
      return luecken(Z(ALLE, `Es gilt ${v} = ${v}¹.`, `Ergänze: ${v} : ${PB(v, 1, n)} = ${v}{{hochz}}⁄{{hochn}}`), { hochz: lk(n - 1, [[1, SS], [n + 1, ED]]), hochn: lk(n, [[1, SS]]) }, h2G, { nachweis: RG(`${v} : ${PB(v, 1, n)} = ${v}{{hochz}}⁄{{hochn}}`) }); },
    () => { const v = wahl(['x', 'a', 'y', 'b']), [m, n] = wahl([[2, 3], [3, 2], [2, 4], [3, 3], [2, 5]]), t = `(${PB(v, 1, m)})${hb(1, n)}`;
      return pwahl(Z(ALLE, `Schreibe ${t} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), PB(v, 1, m * n), [[PB(v, 1, m + n), EA], [P(v, m * n), KV]], h2G, { aus: t }); },
    () => { const [a, b, n, r] = wahl([[2, 4, 3, 2], [3, 9, 3, 3], [4, 16, 3, 4], [2, 8, 4, 2], [3, 27, 4, 3], [5, 25, 3, 5], [2, 32, 3, 4]]);
      return luecken(Z('Der Exponent ist gleich.', `Berechne: ${PB(a, 1, n)} · ${PB(b, 1, n)} = ${PB(a * b, 1, n)} = {{a}}`), { a: lk(r, [[ganz(a * b / n), BE]]) }, h2G, { nachweis: RG(`${PB(a, 1, n)} · ${PB(b, 1, n)} = ${PB(a * b, 1, n)} = {{a}}`) }); },
    () => { const v = wahl(['x', 'a', 'y']), k = kind(), t = `${PB(v, 1, 2)} · ${PB(v, 1, 2)}`;
      return urteil(Z(ALLE, rechnet(k, `${t} = ${PB(v, 1, 4)}`)), t, PB(v, 1, 4), v, false, EM, [[P(v, 2), BM]], h2G); },
  ]);
  const h2M = H('M', 'Rechne mit den Exponenten wie mit Brüchen: Beim Addieren und Subtrahieren zuerst gleichnamig machen, beim Multiplizieren Zähler mal Zähler und Nenner mal Nenner. Kürze am Ende.',
    'Schreibe nur die Exponenten auf und rechne mit ihnen wie mit Brüchen. Schreibe das gekürzte Ergebnis als Exponenten an die Basis.');
  S(R2, 'M', [
    () => { const v = wahl(['x', 'a', 'y']), [m, n] = wahl([[2, 3], [2, 4], [3, 6], [2, 6], [3, 4], [4, 4], [2, 5]]), t = `${PB(v, 1, m)} · ${PB(v, 1, n)}`;
      return pterm(Z(ALLE, `Vereinfache ${t}.`), PQ(v, m + n, m * n), [v], [[PB(v, 1, m * n), EM], [PQ(v, 2, m + n), SU]], h2M, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), [z1, n1, z2, n2] = wahl([[3, 4, 1, 4], [5, 6, 1, 3], [2, 3, 1, 6], [1, 2, 1, 3], [1, 2, 3, 4], [1, 3, 1, 2], [3, 2, 1, 4]]), t = `${PB(v, z1, n1)} : ${PB(v, z2, n2)}`;
      return pterm(Z(ALLE, `Vereinfache ${t}.`), PQ(v, z1 * n2 - z2 * n1, n1 * n2), [v], [[PQ(v, z1 * n2, n1 * z2), ED], [PQ(v, z1 * n2 + z2 * n1, n1 * n2), EM]], h2M, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), [z, n, k] = wahl([[2, 3, -6], [-1, 2, 4], [3, 4, 2], [1, 3, -3], [-2, 3, 3], [3, 2, -2], [1, 4, -2]]), t = `(${PB(v, z, n)})${hx(k)}`;
      return pterm(Z(ALLE, `Vereinfache ${t}.`), PQ(v, z * k, n), [v], [[PQ(v, z + k * n, n), EA], [PQ(v, -z * k, n), KV]], h2M, { aus: t, hochbruch: true }); },
    () => { const [b, z1, n1, z2, n2] = wahl([[2, 1, 2, 3, 2], [3, 1, 2, 3, 2], [2, 1, 3, 5, 3], [4, 1, 4, 1, 4], [8, 1, 6, 1, 6], [5, 3, 2, 1, 2], [9, 1, 4, 1, 4], [27, 1, 6, 1, 6]]), w = Math.round(b ** (z1 / n1 + z2 / n2)), t = `${PB(b, z1, n1)} · ${PB(b, z2, n2)}`;
      return zl(`Berechne ${t}.`, w, [[b, SS], [b * b, BM]], h2M, { nachweis: WERT(t) }); },
    () => { const [k, n, r, vars] = wahl([[9, 2, 3, [['x', 4]]], [8, 3, 2, [['a', 6]]], [16, 4, 2, [['x', 8], ['y', 4]]], [27, 3, 3, [['a', 3], ['b', 6]]], [25, 2, 5, [['x', 6], ['y', 2]]], [4, 2, 2, [['a', 2], ['b', 8]]]]);
      const innen = `${k}${vars.map(([v, e]) => P(v, e)).join('')}`, t = `(${innen})${hb(1, n)}`, aussen = vars.map(([v, e]) => P(v, e / n)).join('');
      return pterm(Z(ALLE, `Vereinfache ${t}.`), `${r}${aussen}`, vars.map(([v]) => v), [[`${k}${aussen}`, VN], [`${r}${vars.map(([v, e]) => P(v, e)).join('')}`, SS]], h2M, { aus: t, hochbruch: true }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['x¹⁄² · x¹⁄² = x', true], ['x¹⁄² · x¹⁄³ = x¹⁄⁶', false, EM], ['(x¹⁄³)³ = x', true], ['x¹⁄² : x¹⁄² = 0', false, NU], ['(x⁶)¹⁄² = x³', true], ['x⁻¹⁄² = −√x', false, NV], ['x²⁄³ = ∛(x²)', true], ['x¹⁄² + x¹⁄² = x', false, SU]]).slice(0, 5), h2M),
  ]);
  const h2E = H('E', 'Schreibe zuerst alle Wurzeln als Potenzen. Wende dann die Potenzgesetze an und fasse die Exponenten als Brüche zusammen.');
  S(R2, 'E', [
    () => { const v = wahl(['x', 'a', 'y']), [m, n] = wahl([[2, 3], [2, 4], [3, 4], [3, 6], [2, 6], [2, 5]]), t = `${W(v, m)} · ${W(v, n)}`;
      return pterm(Z(ALLE, `Schreibe ${t} als eine Potenz.`), PQ(v, m + n, m * n), [v], [[PB(v, 1, m * n), EM], [PQ(v, 1, m + n), SU]], h2E, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), z = zz(1, 2), n = zz(2, 4), t = BT(P(v, z), W(v, n));
      return pterm(Z(ALLE, 'Schreibe als eine Potenz.', t), PQ(v, z * n - 1, n), [v], [[PQ(v, z * n + 1, n), EM], [PQ(v, z, n), ED]], h2E, { aus: t, hochbruch: true }); },
    () => { const [u, v] = wahl([['x', 'y'], ['a', 'b'], ['p', 'q']]), [z1, n1, z2, n2, k, d] = wahl([[1, 2, 2, 3, 6, 'u'], [1, 2, 1, 4, 4, 'u'], [3, 2, 1, 2, 2, 'u'], [1, 3, 2, 3, 3, 'v'], [1, 2, 3, 4, 4, 'v']]);
      const eu = z1 * k / n1, ev = z2 * k / n2, t = `(${PB(u, z1, n1)}${PB(v, z2, n2)})${hx(k)} : ${d === 'u' ? u : v}`;
      return pterm(Z(ALLE, `Vereinfache ${t}.`), `${P(u, eu - (d === 'u' ? 1 : 0))}${P(v, ev - (d === 'v' ? 1 : 0))}`, [u, v], [[`${P(u, eu)}${P(v, ev)}`, SS], [`${P(u, eu + (d === 'u' ? 1 : 0))}${P(v, ev + (d === 'v' ? 1 : 0))}`, ED]], h2E, { aus: t, hochbruch: true }); },
    () => { const v = wahl(['x', 'a', 'y']), k = kind(), [m, n] = wahl([[2, 3], [2, 4], [3, 4]]), t = `${W(v, m)} · ${W(v, n)}`;
      return urteil(Z(ALLE, rechnet(k, `${t} = ${W(v, m * n)}`)), t, W(v, m * n), PQ(v, m + n, m * n), false, EM, [[PQ(v, 2, m + n), SU], [PB(v, 1, m + n), EA], [P(v, m + n), KV]], h2E); },
    () => { const b = wahl([2, 3, 5, 10]), k = wahl([2, 3, 4]), t = `(${P(b, `${k}n`)})${hb(1, k)}`;
      return pwahl(Z('Die Variable n steht für eine natürliche Zahl.', `Kreuze den Term an, der zu ${t} gleichwertig ist.`), P(b, 'n'), [[P(b, `${k * k}n`), KV], [P(b, `${k}n`), SS], [P(b, `${k + 1}n`), EA]], h2E, { aus: t }); },
    () => { const v = wahl(['x', 'a']), [n, z] = wahl([[4, 2], [6, 2], [6, 3], [8, 4]]), t = W(`${v}${hx(z)}`, n), [kz, kn] = kuerze(z, n);
      return auswahl(Z(ALLE, `Begründe, warum ${t} = ${W(v, kn)} gilt.`, 'Kreuze die richtige Begründung an.'),
        mische([opt(`Weil ${PB(v, z, n)} = ${PB(v, kz, kn)} gilt. Der Bruch ${z}⁄${n} wird zu ${kz}⁄${kn} gekürzt.`, true), opt(`Weil ${PB(v, z, n)} = ${PB(v, n, z)} gilt.`, false, WV), opt(`Weil ${n} − ${z} = ${n - z} gilt. Der Wurzelexponent wird ${n - z}.`, false, ED), opt(`Weil sich Wurzel und Potenz immer aufheben.`, false, BE)]), h2E, { nachweis: FREI('Begründung mit dem gekürzten Exponenten') }); },
  ]);
}
