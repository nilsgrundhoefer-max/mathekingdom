// Aufgaben zu 9.4.1 „Satz des Pythagoras“ (S1, S2) und zu den Abstechern „Beweisen“ (B1) und „Umkehrung“ (U1) nach ADR 0081.
// S1: Katheten und Hypotenuse erkennen, den Satz aufstellen. S2: die Quadrate über den Seiten berechnen.
// B1: Beweis. F und G zählen am Karogitter aus, M führt den Ergänzungsbeweis in Schritten, E rechnet mit (a + b)² und begründet.
// U1: Umkehrung. Knotenschnur und pythagoreische Zahlen; ab M spitzwinklig und stumpfwinklig über a² + b² und c².
// F: rechter Winkel bei C, Seiten a, b, c, immer ein Bild. G: das Dreieck ist gedreht, der rechte Winkel liegt auch bei A oder B.
// M: andere Namen, „Kathetenquadrat“ und „Hypotenusenquadrat“. E: Teildreiecke, Variablen, Fehlersuche, begründen.
// In 4.1 wird noch keine Wurzel gezogen, die nicht aufgeht: Der Taschenrechner kommt erst in 4.2.

import { S, H, Z, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, L, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, figur, dreieckSss,
  WE, HY, KA, VD, WV, OR, GG, TRIPEL_F, TRIPEL_G, TRIPEL_ALLE, TRIPEL_BILD, quad, TR, RG, WERT, DR, MASS, GQ, TRI, ART, FREI, PAARE, Er,
  rw, M, RECHT, dreieck, pythFigur, fl, gitter, strecke } from './9-4-gemeinsam.mjs';

const S1 = '9.4.1-S1', S2 = '9.4.1-S2', B1 = '9.4.X1-B1', U1 = '9.4.X2-U1';
const SFV = 'sach-frage-verfehlt', UFV = 'umfang-flaeche-verwechselt', SSV = 'sach-schritt-vergessen';
const SU = 'pyth-satz-umkehrung', BM = 'binom-mittelglied', WD = 'wenn-dann-umgekehrt', DU = 'dreiecksungleichung', AD = 'aehnlich-addiert', DA = 'dreieck-art';
const ABC = { BC: 'a', CA: 'b', AB: 'c' };
// Dreieck ABC mit dem rechten Winkel bei `recht`. u ist die Kathete nach rechts, v die Kathete nach oben (vor dem Drehen).
const NAMEN = { C: ['A', 'B', 'C'], A: ['B', 'C', 'A'], B: ['C', 'A', 'B'] };
const abc = (u, v, recht = 'C', o = {}) => rw(u, v, NAMEN[recht], o);
const bildABC = (u, v, recht = 'C', o = {}, extra = {}) => dreieck(abc(u, v, recht, o), { ecken: ['A', 'B', 'C'], recht, seiten: ABC, ...extra });
// Hypotenuse und Katheten nach der Lage des rechten Winkels.
const HYP = { C: 'c', A: 'a', B: 'b' }, KAT = { C: ['a', 'b'], A: ['b', 'c'], B: ['a', 'c'] };
const satz = (r) => `${KAT[r][0]}² + ${KAT[r][1]}² = ${HYP[r]}²`;
const drehG = () => wahl([25, -25, 40, 140, 155, 205, 115, -115]);
// Die drei Seiten mit Längen: [Kathete nach rechts, Kathete nach oben, Hypotenuse] an den richtigen Ecken.
const masse3 = (u, v, w, recht = 'C', e = 'cm') => { const [p, q, r] = NAMEN[recht]; return [M(r, p, u, e), M(r, q, v, e), M(p, q, w, e)]; };
const dreiF = () => wahl(TRIPEL_F), dreiG = () => wahl(TRIPEL_G);
// Dreieck mit drei Seitenlängen, maßgenau, ohne Zeichen für den rechten Winkel (zum Prüfen).
function sssBild(a, b, c, dreh = 0) {
  let E = dreieckSss(a, b, c);
  if (!E) return null;
  return figur({ punkte: E, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'A', {}]], masse: [M('B', 'C', a), M('C', 'A', b), M('A', 'B', c)] });
}
// Knotenschnur als Dreieck: Auf jeder Seite sitzen Knoten im Abstand 1.
function knotenBild(u, v, w) {
  const E = rw(u, v), punkte = { ...E }, ohne = [];
  const auf = (p, q, n, name) => { for (let i = 1; i < n; i++) { const k = `${name}${i}`; punkte[k] = [p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n]; ohne.push(k); } };
  auf(E.C, E.A, u, 'U'); auf(E.C, E.B, v, 'V'); auf(E.A, E.B, w, 'W');
  return figur({ punkte, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'A', {}]], ohneName: [...ohne, 'A', 'B', 'C'] });
}
// Karogitter mit dem Dreieck (Katheten a nach oben, b nach rechts) und den drei Quadraten 1, 2 und 3.
function dreiQuadrate(a, b, namen = ['1', '2', '3']) {
  return gitter(2 * a + b, a + 2 * b, { figuren: [
    { ecken: [[a, b], [a + b, b], [a, a + b]], stil: 'grund' },
    { n: namen[0], ecken: [[a, b], [a, a + b], [0, a + b], [0, b]], stil: 'netz' },
    { n: namen[1], ecken: [[a, b], [a + b, b], [a + b, 0], [a, 0]], stil: 'netz' },
    { n: namen[2], ecken: [[a + b, b], [2 * a + b, 2 * b], [2 * a, a + 2 * b], [a, a + b]], stil: 'netz' }] });
}
// Großes Quadrat mit der Seite a + b, darin das schräge Quadrat Q (vier gleiche Dreiecke in den Ecken).
const schraeg = (a, b, n = 'Q') => gitter(a + b, a + b, { figuren: [{ ecken: [[0, 0], [a + b, 0], [a + b, a + b], [0, a + b]], stil: 'leer' }, { n, ecken: [[a, 0], [a + b, a], [b, a + b], [0, b]], stil: 'netz' }] });
// Großes Quadrat mit der Seite a + b, darin die Quadrate 1 (Seite a) und 2 (Seite b) und zwei Rechtecke, jedes in zwei Dreiecke geteilt.
const gerade = (a, b) => gitter(a + b, a + b, { figuren: [{ ecken: [[0, 0], [a + b, 0], [a + b, a + b], [0, a + b]], stil: 'leer' },
  { n: '1', ecken: [[0, 0], [a, 0], [a, a], [0, a]], stil: 'netz' }, { n: '2', ecken: [[a, a], [a + b, a], [a + b, a + b], [a, a + b]], stil: 'netz' }],
linien: [strecke([a, 0], [a + b, a], 'hilfs'), strecke([0, a], [a, a + b], 'hilfs')] });
// Beweisfigur mit Buchstaben: großes Quadrat PQRS mit der Seite a + b und das innere Quadrat mit der Seite c.
function beweisFigur(a = 2, b = 3.4) {
  const s = a + b, P = { P: [0, 0], Q: [s, 0], R: [s, s], T: [0, s], K: [a, 0], L: [s, a], N: [b, s], O: [0, b] };
  return figur({ punkte: P, ohneName: Object.keys(P), linien: [['P', 'Q', {}], ['Q', 'R', {}], ['R', 'T', {}], ['T', 'P', {}], ['K', 'L', {}], ['L', 'N', {}], ['N', 'O', {}], ['O', 'K', {}]],
    masse: [['P', 'K', 'a'], ['K', 'Q', 'b'], ['Q', 'L', 'a'], ['L', 'R', 'b'], ['R', 'N', 'a'], ['N', 'T', 'b'], ['T', 'O', 'a'], ['O', 'P', 'b'], ['K', 'L', 'c'], ['L', 'N', 'c'], ['N', 'O', 'c'], ['O', 'K', 'c']], winkel: [RECHT('P', 'K', 'O'), RECHT('Q', 'L', 'K'), RECHT('R', 'N', 'L'), RECHT('T', 'O', 'N')] });
}
// Rechtwinkliges Dreieck ABC (rechter Winkel bei C) mit der Höhe h auf c: AD = q, DB = p.
function hoehenBild(u, v) {
  const E = rw(u, v), k = (u * u) / (u * u + v * v), D = [u + k * (0 - u), k * v];
  return figur({ punkte: { ...E, D }, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'A', {}], ['C', 'D', { stil: 'hoehe' }]], masse: [['A', 'D', 'q'], ['D', 'B', 'p'], ['B', 'C', 'a'], ['C', 'A', 'b'], ['C', 'D', 'h']], winkel: [RECHT('C', 'A', 'B'), RECHT('D', 'C', 'A')] });
}
const paarGanz = (a, b) => (a * b) % 2 === 0;

export function satz9() {
  // ================= S1: Katheten und Hypotenuse, den Satz aufstellen =================
  const hS1F = H('F', 'Die Hypotenuse liegt dem rechten Winkel gegenüber. Die beiden Katheten bilden den rechten Winkel.',
    ['Der rechte Winkel liegt bei C. Die Seite c liegt gegenüber. Also ist c die Hypotenuse.', 'Die Seiten a und b treffen sich im rechten Winkel. Also sind a und b die Katheten.'],
    'Suche das Zeichen für den rechten Winkel. Die Seite gegenüber ist die Hypotenuse.');
  S(S1, 'F', [
    () => { const [u, v] = dreiF();
      return aw('Welche Seite ist die Hypotenuse?', [opt('Seite c', true), opt('Seite a', false, HY), opt('Seite b', false, HY)], hS1F, { bild: bildABC(u, v), nachweis: [DR(['A', 'B', 'C'], 'C')] }); },
    () => { const [u, v] = dreiF();
      return aw('Welche Seiten sind die Katheten?', [opt('a und b', true), opt('a und c', false, HY), opt('b und c', false, HY)], hS1F, { bild: bildABC(v, u), nachweis: [DR(['A', 'B', 'C'], 'C')] }); },
    () => { const [u, v] = dreiF(), sp = wahl([true, false]);
      return aw('Welche Gleichung gilt in diesem Dreieck?', [opt('a² + b² = c²', true), opt('a² + c² = b²', false, HY), opt('a + b = c', false, WE)], hS1F, { bild: bildABC(u, v, 'C', { spiegel: sp }), nachweis: [DR(['A', 'B', 'C'], 'C')] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Lies die Längen im Bild ab.', 'Die Hypotenuse ist {{h}} cm lang.', 'Die Katheten sind {{k}} cm und {{l}} cm lang.'), { h: lk(w, [[u, HY], [v, HY]]), k: lk(v, [[w, HY]]), l: lk(u, [[w, HY]]) }, hS1F,
        { reihenfolgeEgal: ['k', 'l'], bild: dreieck(abc(u, v), { recht: 'C', masse: masse3(u, v, w) }), nachweis: [DR(['A', 'B', 'C'], 'C'), MASS('A', 'B', 'h'), MASS('B', 'C', 'k'), MASS('A', 'C', 'l')] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Setze die Längen aus dem Bild in den Satz des Pythagoras ein.', 'a² + b² = c²', '{{a}}² + {{b}}² = {{c}}²'), { a: lk(v, [[w, HY]]), b: lk(u, [[w, HY]]), c: lk(w, [[u + v, WE], [u, HY], [v, HY]]) }, hS1F,
        { reihenfolgeEgal: ['a', 'b'], bild: dreieck(abc(u, v), { recht: 'C', masse: masse3(u, v, w) }), nachweis: [RG('{{a}}² + {{b}}² = {{c}}²'), MASS('A', 'B', 'c')] }); },
    () => { const [u, v] = dreiF();
      return aw('Wo liegt die Hypotenuse?', [opt('gegenüber vom rechten Winkel', true), opt('am rechten Winkel', false, HY), opt('immer unten', false, HY)], hS1F, { bild: bildABC(u, v, 'C', { spiegel: true }), nachweis: [DR(['A', 'B', 'C'], 'C')] }); },
  ]);
  const hS1G = H('G', 'Suche zuerst den rechten Winkel. Die Seite gegenüber ist die Hypotenuse. Sie muss nicht c heißen und nicht unten liegen.',
    ['Der rechte Winkel liegt bei A. Gegenüber liegt die Seite a. Also gilt b² + c² = a².', 'Der rechte Winkel liegt bei B. Gegenüber liegt die Seite b. Also gilt a² + c² = b².'],
    'Die Hypotenuse steht in der Gleichung allein. Die Quadrate der beiden Katheten werden addiert.');
  S(S1, 'G', [
    () => { const [u, v] = dreiG(), r = wahl(['A', 'B', 'C']);
      return aw('Welche Seite ist die Hypotenuse?', [opt(`Seite ${HYP[r]}`, true), ...KAT[r].map((x) => opt(`Seite ${x}`, false, HY))], hS1G, { bild: bildABC(u, v, r, { dreh: drehG() }), nachweis: [DR(['A', 'B', 'C'], r)] }); },
    () => { const [u, v] = dreiG(), r = wahl(['A', 'B']);
      return aw('Welche Seiten sind die Katheten?', [opt(`${KAT[r][0]} und ${KAT[r][1]}`, true), opt(`${HYP[r]} und ${KAT[r][0]}`, false, HY), opt(`${HYP[r]} und ${KAT[r][1]}`, false, HY)], hS1G,
        { bild: bildABC(u, v, r, { dreh: drehG() }), nachweis: [DR(['A', 'B', 'C'], r)] }); },
    () => { const [u, v] = dreiG(), r = wahl(['A', 'B']), f = ['A', 'B', 'C'].filter((x) => x !== r);
      return aw('Welche Gleichung gilt in diesem Dreieck?', [opt(satz(r), true), opt(satz(f[0]), false, HY), opt(satz(f[1]), false, HY)], hS1G, { bild: bildABC(u, v, r, { dreh: drehG(), spiegel: wahl([true, false]) }), nachweis: [DR(['A', 'B', 'C'], r)] }); },
    () => { const [u, v, w] = dreiG(), r = wahl(['A', 'B', 'C']), [p, q] = NAMEN[r];
      return zl(Z('Lies ab.', 'Wie lang ist die Hypotenuse?'), w, [[u, HY], [v, HY]], hS1G, { einheit: 'cm', bild: dreieck(abc(u, v, r, { dreh: drehG() }), { ecken: ['A', 'B', 'C'], recht: r, masse: masse3(u, v, w, r) }), nachweis: [DR(['A', 'B', 'C'], r), MASS(p, q)] }); },
    () => { const [u, v, w] = dreiG(), r = wahl(['A', 'B']), [p, q] = NAMEN[r];
      return luecken(Z('Setze die Längen aus dem Bild ein.', 'Die Hypotenuse steht allein.', '{{a}}² + {{b}}² = {{c}}²'), { a: lk(u, [[w, HY]]), b: lk(v, [[w, HY]]), c: lk(w, [[u, HY], [v, HY], [u + v, WE]]) }, hS1G,
        { reihenfolgeEgal: ['a', 'b'], bild: dreieck(abc(u, v, r, { dreh: drehG() }), { ecken: ['A', 'B', 'C'], recht: r, masse: masse3(u, v, w, r) }), nachweis: [RG('{{a}}² + {{b}}² = {{c}}²'), MASS(p, q, 'c')] }); },
    () => { const [u, v] = dreiG(), r = wahl(['A', 'B']), kk = kind(), f = KAT[r].find((x) => x !== 'c');
      return aw(Z(`${kk} sagt: „Die Hypotenuse heißt immer c.“`, 'Beurteile mit dem Bild.'), [opt(`Falsch. Die Hypotenuse liegt dem rechten Winkel gegenüber. Hier ist es die Seite ${HYP[r]}.`, true), opt('Richtig. Die Seite c ist in jedem Dreieck die Hypotenuse.', false, HY), opt(`Falsch. Die Hypotenuse liegt am rechten Winkel. Hier ist es die Seite ${f}.`, false, HY)], hS1G,
        { bild: bildABC(u, v, r, { dreh: drehG() }), nachweis: [DR(['A', 'B', 'C'], r)] }); },
  ]);
  const hS1M = H('M', 'Die Hypotenuse liegt dem rechten Winkel gegenüber, die Katheten schließen ihn ein. Der Satz des Pythagoras: Kathetenquadrat plus Kathetenquadrat ist gleich Hypotenusenquadrat.',
    'Markiere den rechten Winkel. Schreibe die Seite gegenüber allein auf eine Seite der Gleichung.');
  const TRIOS = [['P', 'Q', 'R'], ['K', 'L', 'M'], ['R', 'S', 'T'], ['U', 'V', 'W'], ['D', 'E', 'F']];
  S(S1, 'M', [
    () => { const t = mische(wahl(TRIOS)), [u, v] = wahl(TRIPEL_BILD), [p, q, r] = t, namen = [...t].sort();
      return aw(`Welche Strecke ist im Dreieck ${namen.join('')} die Hypotenuse?`, [opt(p + q, true), opt(r + p, false, HY), opt(r + q, false, HY)].map((o) => ({ ...o, text: [...o.text].sort().join('') })), hS1M,
        { bild: dreieck(rw(u, v, t, { dreh: drehG() }), { ecken: t, recht: r }), nachweis: [DR(t, r)] }); },
    () => { const [x, y, z] = mische(wahl([['x', 'y', 'z'], ['u', 'v', 'w'], ['r', 's', 't'], ['e', 'f', 'g']])), [u, v] = wahl(TRIPEL_BILD), t = ['P', 'Q', 'R'];
      return aw('Welche Gleichung gilt in diesem Dreieck?', [opt(`${x}² + ${y}² = ${z}²`, true), opt(`${x}² + ${z}² = ${y}²`, false, HY), opt(`${y}² + ${z}² = ${x}²`, false, HY), opt(`${x} + ${y} = ${z}`, false, WE)], hS1M,
        { bild: dreieck(rw(u, v, t, { dreh: drehG(), spiegel: wahl([true, false]) }), { ecken: t, recht: 'R', seiten: { RP: x, RQ: y, PQ: z }, ohneName: t }), nachweis: [DR(t, 'R')] }); },
    () => { const [p, q, r] = wahl(TRIOS);
      // Version 0.124 (ADR 0105): Die Gleichungen mit Strecken stehen links, weil eine Ausklappliste keinen durchgehenden Überstrich zeichnen kann.
      return zuordnen(Z(`Im Dreieck ${p}${q}${r} liegt der rechte Winkel jedes Mal an einer anderen Ecke.`, 'Ordne jeder Gleichung die Lage des rechten Winkels zu.'),
        [[`${p}${q}² + ${p}${r}² = ${q}${r}²`, `rechter Winkel bei ${p}`], [`${p}${q}² + ${q}${r}² = ${p}${r}²`, `rechter Winkel bei ${q}`], [`${p}${r}² + ${q}${r}² = ${p}${q}²`, `rechter Winkel bei ${r}`]], hS1M, { nachweis: [FREI('Die Seite gegenüber vom rechten Winkel steht allein')] }); },
    () => { const [w, e] = wahl([['α', 'A'], ['β', 'B'], ['γ', 'C']]);
      return aw(Z(`Im Dreieck ABC ist ${w} = 90°.`, 'Welche Seite ist die Hypotenuse?'), [opt(HYP[e], true), ...KAT[e].map((x) => opt(x, false, HY))], hS1M, { nachweis: [FREI(`Der Winkel ${w} liegt bei ${e}, gegenüber liegt die Seite ${HYP[e]}`)] }); },
    () => { const [u, v] = wahl([[3, 4], [4, 3], [5, 12], [8, 6]]), links = wahl([true, false]);
      return aw(Z('Die Höhe h teilt das Dreieck ABC in zwei rechtwinklige Dreiecke.', `Welche Seite ist im Dreieck ${links ? 'ADC' : 'DBC'} die Hypotenuse?`),
        [opt(links ? 'b' : 'a', true), opt('h', false, HY), opt(links ? 'q' : 'p', false, HY), opt('c', false, HY)], hS1M, { bild: hoehenBild(u, v), nachweis: [DR(links ? ['A', 'D', 'C'] : ['D', 'B', 'C'], 'D')] }); },
    () => { const liste = [['Die Hypotenuse ist die längste Seite im rechtwinkligen Dreieck.', true], ['Die Katheten schließen den rechten Winkel ein.', true], ['Der Satz des Pythagoras gilt nur im rechtwinkligen Dreieck.', true],
      ['Jedes Dreieck hat eine Hypotenuse.', false, OR], ['Die Hypotenuse liegt am rechten Winkel.', false, HY], ['Die Hypotenuse ist so lang wie beide Katheten zusammen.', false, WE]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hS1M, { nachweis: [FREI('Begriffe am rechtwinkligen Dreieck')] }); },
  ]);
  const hS1E = H('E', 'Suche in der Figur jedes rechtwinklige Teildreieck einzeln. In jedem steht die Seite gegenüber vom rechten Winkel allein. Die Gleichung lässt sich nach jedem Quadrat auflösen.');
  S(S1, 'E', [
    () => { const [u, v] = wahl([[3, 4], [4, 3], [5, 12], [8, 6]]), links = wahl([true, false]);
      return aw(Z('Die Höhe h steht senkrecht auf c.', `Welche Gleichung gilt im Dreieck ${links ? 'ADC' : 'DBC'}?`),
        links ? [opt('q² + h² = b²', true), opt('q² + b² = h²', false, HY), opt('p² + h² = b²', false, HY), opt('a² + b² = c²', false, SFV)] : [opt('p² + h² = a²', true), opt('p² + a² = h²', false, HY), opt('q² + h² = a²', false, HY), opt('a² + b² = c²', false, SFV)], hS1E,
        { bild: hoehenBild(u, v), nachweis: [DR(links ? ['A', 'D', 'C'] : ['D', 'B', 'C'], 'D')] }); },
    () => { const s = wahl(['a', 'b']), t = s === 'a' ? 'b' : 'a';
      return aw(Z('Im Dreieck ABC gilt a² + b² = c².', `Löse die Gleichung nach ${s}² auf.`), [opt(`${s}² = c² − ${t}²`, true), opt(`${s}² = c² + ${t}²`, false, KA), opt(`${s}² = ${t}² − c²`, false, KA), opt(`${s} = c − ${t}`, false, WE)], hS1E, { nachweis: [FREI('Auf beiden Seiten wird das andere Kathetenquadrat abgezogen')] }); },
    () => { const [e, f] = wahl([[6, 8], [8, 6], [10, 6]]), P = { A: [-e / 2, 0], B: [0, -f / 2], C: [e / 2, 0], D: [0, f / 2], M: [0, 0] };
      return aw(Z('Die Raute hat die Seite a und die Diagonalen e und f.', 'Die Diagonalen halbieren sich und stehen senkrecht aufeinander.', 'Welche Gleichung gilt für die Seite a?'),
        [opt('(e : 2)² + (f : 2)² = a²', true), opt('e² + f² = a²', false, GG), opt('(e : 2)² + a² = (f : 2)²', false, HY), opt('e : 2 + f : 2 = a', false, WE)], hS1E,
        { bild: figur({ punkte: P, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'A', {}], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]], masse: [['A', 'B', 'a'], ['M', 'C', 'e : 2'], ['M', 'D', 'f : 2']], winkel: [RECHT('M', 'A', 'B')], ohneName: ['M'] }), nachweis: [DR(['A', 'B', 'M'], 'M')] }); },
    () => { const [x, y, z] = mische(['r', 's', 't']), [u, v] = wahl(TRIPEL_BILD), t = ['P', 'Q', 'R'], kk = kind();
      return aw(Z(`${kk} schreibt zu diesem Dreieck: ${x}² + ${z}² = ${y}².`, 'Beurteile.'), [opt(`Falsch. Richtig ist ${x}² + ${y}² = ${z}².`, true), opt(`Richtig. ${y} liegt dem rechten Winkel gegenüber.`, false, HY), opt(`Falsch. Richtig ist ${y}² + ${z}² = ${x}².`, false, HY), opt(`Falsch. Richtig ist ${x} + ${y} = ${z}.`, false, WE)], hS1E,
        { bild: dreieck(rw(u, v, t, { dreh: drehG(), spiegel: wahl([true, false]) }), { ecken: t, recht: 'R', seiten: { RP: x, RQ: y, PQ: z }, ohneName: t }), nachweis: [DR(t, 'R')] }); },
    () => { const [u, v] = wahl([[3, 4], [4, 3], [8, 6], [5, 12]]);
      return zuordnen(Z('Die Höhe h steht senkrecht auf c. Der rechte Winkel des großen Dreiecks liegt bei C.', 'Ordne jedem Dreieck seine Gleichung zu.'), [['Dreieck ADC', 'q² + h² = b²'], ['Dreieck DBC', 'p² + h² = a²'], ['Dreieck ABC', 'a² + b² = c²']], hS1E,
        { bild: hoehenBild(u, v), nachweis: [DR(['A', 'D', 'C'], 'D'), DR(['D', 'B', 'C'], 'D'), DR(['A', 'B', 'C'], 'C')] }); },
    () => { const liste = [['Aus a² + b² = c² folgt b² = c² − a².', true], ['Verdoppelt man alle drei Seiten, gilt der Satz weiter.', true], ['Die Hypotenuse ist kürzer als beide Katheten zusammen.', true],
      ['Aus a² + b² = c² folgt a + b = c.', false, WE], ['Die Hypotenuse kann so lang sein wie eine Kathete.', false, HY], ['Der Satz gilt in jedem Dreieck mit den Seiten a, b und c.', false, OR]], l = mische(liste).slice(0, 4);
      return aussagen(Z('Das Dreieck ABC hat den rechten Winkel bei C.', AUFTRAG_AUSSAGEN(l)), l, hS1E, { nachweis: [FREI('Folgerungen aus dem Satz des Pythagoras')] }); },
  ]);

  // ================= S2: Quadrate über den Seiten =================
  const hS2F = H('F', 'Über jeder Seite liegt ein Quadrat. Die beiden kleinen Quadrate über den Katheten sind zusammen so groß wie das große Quadrat über der Hypotenuse.',
    ['Die kleinen Quadrate haben 4 cm² und 9 cm². Zusammen sind das 13 cm². So groß ist das große Quadrat.', 'Eine Seite ist 5 cm lang. Das Quadrat darüber hat 5 · 5 = 25 cm².'],
    'Das Quadrat über einer Seite berechnest du mit Seite mal Seite. Addiere die beiden kleinen Quadrate.');
  const quadBild = (u, v, texte, gesucht, o = {}) => pythFigur(rw(u, v, ['A', 'B', 'C'], o), 'C', texte, { gesucht });
  S(S2, 'F', [
    () => { const [u, v, w] = dreiF();
      return zl('Wie groß ist das Quadrat über der Hypotenuse?', w * w, [[Math.abs(u * u - v * v), KA], [2 * u + 2 * v, VD]], hS2F, { einheit: 'cm²', bild: quadBild(u, v, { CA: fl(u * u), BC: fl(v * v), AB: '?' }, ['AB']), nachweis: [RG(`${u * u} + ${v * v} = ${w * w}`), WERT(`${u}² + ${v}²`)] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Berechne die drei Quadrate.', `Quadrat über a: ${v} · ${v} = {{a}} cm²`, `Quadrat über b: ${u} · ${u} = {{b}} cm²`, 'Quadrat über c: beide zusammen, also {{c}} cm²'),
        { a: lk(v * v, [[2 * v, VD]]), b: lk(u * u, [[2 * u, VD]]), c: lk(w * w, [[2 * w, VD], [2 * u + 2 * v, VD]]) }, hS2F,
        { bild: dreieck(rw(u, v), { recht: 'C', seiten: ABC, masse: [M('C', 'A', u), M('B', 'C', v)] }), nachweis: [RG(`${v} · ${v} = {{a}}`, `${u} · ${u} = {{b}}`, '{{a}} + {{b}} = {{c}}')] }); },
    () => { const [u, v, w] = dreiF();
      return zl('Wie groß ist das Quadrat über der Kathete a?', v * v, [[w * w + u * u, KA]], hS2F, { einheit: 'cm²', bild: quadBild(u, v, { CA: fl(u * u), BC: '?', AB: fl(w * w) }, ['BC']), nachweis: [RG(`${w * w} − ${u * u} = ${v * v}`), WERT(`${w}² − ${u}²`)] }); },
    () => { const [u, v, w] = dreiF();
      return tabelle('Ergänze die Tabelle.', ['Seite', 'Länge in cm', 'Quadrat in cm²'], [['a', v, L('a')], ['b', u, L('b')], ['c', w, L('c')]], { a: lk(v * v, [[2 * v, VD]]), b: lk(u * u, [[2 * u, VD]]), c: lk(w * w, [[2 * w, VD]]) }, hS2F,
        { bild: dreieck(rw(u, v), { recht: 'C', masse: masse3(u, v, w) }), nachweis: [RG(`${v}² = {{a}}`, `${u}² = {{b}}`, `${w}² = {{c}}`, '{{a}} + {{b}} = {{c}}')] }); },
    () => { const [u, v, w] = dreiF();
      return zl(Z('Die beiden kleinen Quadrate sind zusammen so groß wie das große Quadrat.', 'Wie lang ist die Hypotenuse c?'), w, [[w * w, WV], [u + v, WE]], hS2F,
        { einheit: 'cm', bild: quadBild(u, v, { CA: fl(u * u), BC: fl(v * v), AB: null }, [], {}), nachweis: [WERT(`√(${u * u} + ${v * v})`)] }); },
    () => { const [u, v, w] = dreiF();
      return aw('Welche Rechnung passt zum Bild?', [opt(`${v}² + ${u}² = ${w}²`, true), opt(`${v} + ${u} = ${w}`, false, WE), opt(`${v} · 2 + ${u} · 2 = ${w} · 2`, false, VD)], hS2F,
        { bild: quadBild(u, v, { CA: fl(u * u), BC: fl(v * v), AB: fl(w * w) }, []), nachweis: [RG(`${v}² + ${u}² = ${w}²`)] }); },
  ]);
  const hS2G = H('G', 'Die Quadrate über den Katheten sind zusammen so groß wie das Quadrat über der Hypotenuse. Suchst du das Quadrat über einer Kathete, ziehst du ab.',
    ['Katheten 6 cm und 8 cm: 36 + 64 = 100. Das Quadrat über der Hypotenuse hat 100 cm², die Hypotenuse ist 10 cm lang.', 'Hypotenuse 13 cm, Kathete 5 cm: 169 − 25 = 144. Das andere Quadrat hat 144 cm².'],
    'Quadriere die bekannten Seiten. Addiere für die Hypotenuse, ziehe ab für eine Kathete.');
  S(S2, 'G', [
    () => { const [u, v, w] = dreiG(), d = drehG();
      return zl('Wie groß ist das Quadrat über der Kathete b?', u * u, [[w * w + v * v, KA]], hS2G, { einheit: 'cm²', bild: quadBild(u, v, { CA: '?', BC: fl(v * v), AB: fl(w * w) }, ['CA'], { dreh: d }), nachweis: [WERT(`${w}² − ${v}²`)] }); },
    () => { const [u, v, w] = dreiG();
      return luecken(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${u} cm und ${v} cm.`, `${u}² + ${v}² = {{s}}`, 'Das Quadrat über der Hypotenuse hat {{q}} cm².', 'Die Hypotenuse ist {{c}} cm lang.'), { s: lk(u * u + v * v, [[2 * u + 2 * v, VD]]), q: lk(w * w, [[2 * w, VD]]), c: lk(w, [[u + v, WE], [w * w, WV]]) }, hS2G,
        { bild: dreieck(rw(u, v, ['A', 'B', 'C'], { dreh: drehG() }), { recht: 'C', masse: [M('C', 'A', u), M('B', 'C', v), M('A', 'B', 'c')] }), nachweis: [RG(`${u}² + ${v}² = {{s}}`, '{{s}} = {{q}}', '{{c}}² = {{q}}'), MASS('A', 'B', 'c')] }); },
    () => { const [u, v, w] = dreiG();
      return tabelle('Ergänze die Tabelle für das rechtwinklige Dreieck.', ['', 'Kathete', 'Kathete', 'Hypotenuse'], [['Länge in cm', u, v, L('c')], ['Quadrat in cm²', L('a'), L('b'), L('q')]],
        { a: lk(u * u, [[2 * u, VD]]), b: lk(v * v, [[2 * v, VD]]), q: lk(w * w, [[Math.abs(u * u - v * v), KA]]), c: lk(w, [[u + v, WE], [w * w, WV]]) }, hS2G, { nachweis: [RG(`${u}² = {{a}}`, `${v}² = {{b}}`, '{{a}} + {{b}} = {{q}}', '{{c}}² = {{q}}')] }); },
    () => { const [u, v, w] = dreiG();
      return zl(Z(`Die Quadrate über den Katheten haben ${u * u} cm² und ${v * v} cm².`, 'Wie lang ist die Hypotenuse?'), w, [[w * w, WV], [u + v, WE]], hS2G, { einheit: 'cm', bild: quadBild(u, v, { CA: fl(u * u), BC: fl(v * v), AB: null }, [], { dreh: drehG() }), nachweis: [WERT(`√(${u * u} + ${v * v})`)] }); },
    () => { const [u, v, w] = dreiG();
      return luecken(Z(`Das Quadrat über der Hypotenuse hat ${w * w} cm².`, `Eine Kathete ist ${u} cm lang.`, 'Quadrat über der anderen Kathete: {{q}} cm²', 'Länge der anderen Kathete: {{k}} cm'), { q: lk(v * v, [[w * w + u * u, KA], [w * w - u, VD]]), k: lk(v, [[v * v, WV]]) }, hS2G,
        { nachweis: [RG(`${w * w} − ${u}² = {{q}}`, '{{k}}² = {{q}}')] }); },
    () => { const [u, v, w] = dreiG(), kk = kind(), f = (u + v) * (u + v);
      return urteil(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${u} cm und ${v} cm.`, `${kk} rechnet für die Hypotenuse: ${u} + ${v} = ${u + v}.`, `${Er(kk)} sagt: „Das Quadrat über der Hypotenuse hat ${f} cm².“`, 'Beurteile.'), f, w * w, WE, [[2 * u + 2 * v, VD], [Math.abs(u * u - v * v), KA]], hS2G, { term: `${u}² + ${v}²` }, 'cm²'); },
  ]);
  const hS2M = H('M', 'Kathetenquadrat plus Kathetenquadrat ist gleich Hypotenusenquadrat. Für die Seitenlänge ziehst du am Ende die Wurzel.',
    'Schreibe auf, welche Quadrate bekannt sind. Addiere für das Hypotenusenquadrat, ziehe ab für ein Kathetenquadrat.');
  const KLEIN = [[1.5, 2, 2.5], [0.6, 0.8, 1], [0.3, 0.4, 0.5], [1.2, 1.6, 2], [0.9, 1.2, 1.5], [1.2, 0.5, 1.3]];
  S(S2, 'M', [
    () => { const [u, v, w] = wahl(KLEIN);
      return zl(Z(`Die Kathetenquadrate sind ${fl(quad(u))} und ${fl(quad(v))} groß.`, 'Wie groß ist das Hypotenusenquadrat?'), L1(quad(w)), [[Math.round(Math.abs(quad(u) - quad(v)) * 100) / 100 || null, KA]], hS2M, { einheit: 'cm²', nachweis: [WERT(`${n2t(quad(u))} + ${n2t(quad(v))}`)] }); },
    () => { const [u, v, w] = wahl(KLEIN);
      return luecken(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${n2t(u)} cm und ${n2t(v)} cm.`, 'Kathetenquadrate: {{a}} cm² und {{b}} cm²', 'Hypotenusenquadrat: {{q}} cm²', 'Hypotenuse: {{c}} cm'),
        { a: lk(L1(quad(u)), [[2 * u, VD]]), b: lk(L1(quad(v)), [[2 * v, VD]]), q: lk(L1(quad(w))), c: lk(L1(w), [[quad(w), WV], [u + v, WE]]) }, hS2M, { nachweis: [RG(`${n2t(u)}² = {{a}}`, `${n2t(v)}² = {{b}}`, '{{a}} + {{b}} = {{q}}', '{{c}}² = {{q}}')] }); },
    () => { const [u, v, w] = wahl(TRIPEL_G), o = wahl(['Beete', 'Terrassen', 'Wiesen']);
      return zl(Z(`Drei quadratische ${o} liegen an den Seiten eines rechtwinkligen Dreiecks.`, `Die beiden kleineren sind ${u * u} m² und ${v * v} m² groß.`, 'Wie lang ist eine Seite des größten Quadrats?'), w, [[w * w, WV], [u + v, WE]], hS2M,
        { einheit: 'm', bild: quadBild(u, v, { CA: fl(u * u, 'm'), BC: fl(v * v, 'm'), AB: '?' }, ['AB'], { dreh: wahl([0, 20, -20]) }), nachweis: [WERT(`√(${u * u} + ${v * v})`)] }); },
    () => { const [u, v, w] = wahl(TRIPEL_ALLE.slice(4)), ja = wahl([true, false]), c = ja ? w : w + wahl([1, -1]);
      return aw(Z(`Ein Dreieck hat die Seiten ${u} cm, ${v} cm und ${c} cm.`, 'Passen die Quadrate zum Satz des Pythagoras?'),
        ja ? [opt(`Ja. ${u * u} + ${v * v} = ${c * c}`, true), opt(`Nein. ${u} + ${v} ist nicht ${c}.`, false, WE), opt(`Nein. ${2 * u} + ${2 * v} ist nicht ${2 * c}.`, false, VD)]
          : [opt(`Nein. ${u * u} + ${v * v} = ${u * u + v * v}, aber ${c}² = ${c * c}.`, true), opt(`Ja. ${u} und ${v} sind kleiner als ${c}.`, false, OR), opt(`Ja. ${u * u} + ${v * v} ist ungefähr ${c * c}.`, false, OR)], hS2M, { nachweis: [TRI([u, v, c], ja)] }); },
    () => { const [u, v, w] = wahl(TRIPEL_ALLE);
      return luecken(Z(`Das Hypotenusenquadrat ist ${w * w} cm² groß, ein Kathetenquadrat ${u * u} cm².`, 'Das andere Kathetenquadrat: {{q}} cm²', 'Die Kathete dazu: {{k}} cm'), { q: lk(v * v, [[w * w + u * u, KA]]), k: lk(v, [[v * v, WV], [w - u, WE]]) }, hS2M, { nachweis: [RG(`${w * w} − ${u * u} = {{q}}`, '{{k}}² = {{q}}')] }); },
    () => aw(Z('In einem rechtwinkligen Dreieck werden beide Katheten verdoppelt.', 'Wie ändert sich das Hypotenusenquadrat?'), [opt('Es wird 4-mal so groß.', true), opt('Es wird doppelt so groß.', false, VD), opt('Es wird um 4 größer.', false, AD), opt('Es bleibt gleich.', false, null)].filter((o) => o), hS2M,
      { nachweis: [RG('(2 · 3)² + (2 · 4)² = 4 · (3² + 4²)')] }),
  ]);
  const hS2E = H('E', 'Rechne mit den Quadraten wie mit Größen: Kathetenquadrat plus Kathetenquadrat ist gleich Hypotenusenquadrat. Das gilt auch, wenn nur Summen oder Verhältnisse bekannt sind.');
  S(S2, 'E', [
    () => { const k = wahl([3, 4, 5, 6, 7, 8]);
      return zl(Z('Ein rechtwinkliges Dreieck hat zwei gleich lange Katheten.', `Das Hypotenusenquadrat ist ${2 * k * k} cm² groß.`, 'Wie groß ist jedes Kathetenquadrat?'), k * k, [[4 * k * k, KA], [2 * k * k, SFV]], hS2E, { einheit: 'cm²', nachweis: [WERT(`${2 * k * k} : 2`)] }); },
    () => { const [u, v, w] = wahl(TRIPEL_ALLE);
      return zl(Z(`Im rechtwinkligen Dreieck ist das Hypotenusenquadrat ${w * w} cm² groß. Eine Kathete ist ${u} cm lang.`, 'Wie lang ist die andere Kathete?'), v, [[v * v, WV], [w - u, WE], [w * w - u, VD]], hS2E, { einheit: 'cm', nachweis: [WERT(`√(${w * w} − ${u}²)`)] }); },
    () => { const [u, v, w] = wahl(TRIPEL_G), kk = kind(), f = 2 * u + 2 * v;
      return urteil(Z(`Die Katheten sind ${u} cm und ${v} cm lang.`, `${kk} rechnet für das Hypotenusenquadrat: ${u}² + ${v}² = ${2 * u} + ${2 * v} = ${f}.`, 'Beurteile.'), f, w * w, VD, [[(u + v) * (u + v), WE], [w, SFV]], hS2E, { term: `${u}² + ${v}²` }, 'cm²'); },
    () => aw(Z('Ein rechtwinkliges Dreieck hat zwei gleich lange Katheten a und die Hypotenuse c.', 'Welche Gleichung gilt?'), [opt('c² = 2 · a²', true), opt('c = 2 · a', false, WE), opt('c² = 4 · a²', false, VD), opt('c² = a²', false, HY)], hS2E, { nachweis: [RG('5² + 5² = 2 · 5²')] }),
    () => { const [u, v, w] = wahl(TRIPEL_BILD);
      return luecken(Z('Über den drei Seiten eines rechtwinkligen Dreiecks liegen Quadrate.', `Alle drei Quadrate sind zusammen ${2 * w * w} cm² groß.`, 'Hypotenusenquadrat: {{q}} cm²', 'Hypotenuse: {{c}} cm'), { q: lk(w * w, [[2 * w * w, SFV]]), c: lk(w, [[w * w, WV]]) }, hS2E,
        { bild: quadBild(u, v, { CA: null, BC: null, AB: null }, [], { dreh: wahl([0, 15, -15]) }), nachweis: [RG(`${2 * w * w} : 2 = {{q}}`, '{{c}}² = {{q}}')] }); },
    () => { const liste = [['Das Hypotenusenquadrat ist größer als jedes der beiden Kathetenquadrate.', true], ['Sind die Katheten gleich lang, ist das Hypotenusenquadrat doppelt so groß wie ein Kathetenquadrat.', true], ['Die drei Quadrate sind zusammen doppelt so groß wie das Hypotenusenquadrat.', true],
      ['Die Hypotenuse ist so lang wie beide Katheten zusammen.', false, WE], ['Halbiert man beide Katheten, halbiert sich das Hypotenusenquadrat.', false, VD], ['Das Hypotenusenquadrat ist so groß wie das Produkt der Katheten.', false, null]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hS2E, { nachweis: [FREI('Folgerungen für die Quadrate über den Seiten')] }); },
  ]);

  // ================= B1: Beweis =================
  const hB1F = H('F', 'Zähle die Kästchen in jedem Quadrat. Ein schräges Quadrat zählst du mit einem Trick: Zähle das große Quadrat außen herum und ziehe die vier Ecken ab.',
    ['Quadrat 1 hat 4 Kästchen, Quadrat 2 hat 9 Kästchen. Zusammen sind das 13 Kästchen.', 'Das große Quadrat hat 25 Kästchen. Die vier Ecken haben zusammen 12 Kästchen. Es bleiben 25 − 12 = 13 Kästchen.'],
    'Zähle zuerst die geraden Quadrate. Vergleiche dann mit dem schrägen Quadrat.');
  const PAARE_F = [[1, 2], [2, 3], [2, 2], [2, 4], [1, 4]], PAARE_G = [[1, 3], [2, 3], [3, 4], [2, 5], [1, 2], [2, 4], [3, 3]];
  S(B1, 'F', [
    () => { const [a, b] = wahl(PAARE_F.filter(([x, y]) => x !== y));
      return luecken(Z('Zähle die Kästchen.', 'Quadrat 1: {{a}} Kästchen', 'Quadrat 2: {{b}} Kästchen', 'Quadrat 1 und Quadrat 2 zusammen: {{s}} Kästchen'), { a: lk(a * a, [[2 * a, VD]]), b: lk(b * b, [[2 * b, VD]]), s: lk(a * a + b * b) }, hB1F,
        { bild: dreiQuadrate(a, b), nachweis: [GQ('1', 'a'), GQ('2', 'b'), RG('{{a}} + {{b}} = {{s}}')] }); },
    () => { const [a, b] = wahl(PAARE_F), s = a + b, d = (a * b) / 2;
      return luecken(Z('Das schräge Quadrat Q liegt in einem großen Quadrat.', 'Großes Quadrat: {{g}} Kästchen', `In jeder Ecke liegt ein Dreieck mit ${n2t(d)} Kästchen.`, 'Vier Dreiecke zusammen: {{v}} Kästchen', 'Quadrat Q: {{q}} Kästchen'), { g: lk(s * s, [[4 * s, UFV]]), v: lk(4 * d), q: lk(a * a + b * b, [[s * s - d, SSV]]) }, hB1F,
        { bild: schraeg(a, b), nachweis: [RG(`${s} · ${s} = {{g}}`, `4 · ${n2t(d)} = {{v}}`, '{{g}} − {{v}} = {{q}}'), GQ('Q', 'q')] }); },
    () => { const [a, b] = wahl(PAARE_F.filter(([x, y]) => x !== y));
      return zl(Z(`Quadrat 1 hat ${a * a} Kästchen, Quadrat 2 hat ${b * b} Kästchen.`, 'Quadrat 3 ist so groß wie beide zusammen.', 'Wie viele Kästchen hat Quadrat 3?'), a * a + b * b, [[Math.abs(b * b - a * a), KA], [(a + b) * (a + b), WE]], hB1F,
        { einheit: 'Kästchen', bild: dreiQuadrate(a, b), nachweis: [GQ('3')] }); },
    () => { const [a, b] = wahl(PAARE_F.filter(([x, y]) => x !== y));
      return tabelle('Zähle und ergänze die Tabelle.', ['Quadrat', '1', '2', '1 und 2 zusammen', '3'], [['Kästchen', L('a'), L('b'), L('s'), a * a + b * b]], { a: lk(a * a, [[2 * a, VD]]), b: lk(b * b, [[2 * b, VD]]), s: lk(a * a + b * b) }, hB1F,
        { bild: dreiQuadrate(a, b), nachweis: [GQ('1', 'a'), GQ('2', 'b'), GQ('3', 's')] }); },
    () => { const [a, b] = wahl(PAARE_F.filter(([x, y]) => x !== y));
      return aw('Was zeigt das Bild?', [opt('Quadrat 1 und Quadrat 2 sind zusammen so groß wie Quadrat 3.', true), opt('Quadrat 3 ist so groß wie Quadrat 2.', false, null), opt('Alle drei Quadrate sind gleich groß.', false, null)], hB1F,
        { bild: dreiQuadrate(a, b), nachweis: [RG(`${a * a} + ${b * b} = ${a * a + b * b}`), GQ('3'), FREI('Flächen der drei Quadrate')] }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 4], [3, 5], [2, 5]]), s = a + b;
      return luecken(Z('Das große Quadrat ist in zwei Quadrate und vier gleiche Dreiecke zerlegt.', `Das große Quadrat hat ${s * s} Kästchen.`, 'Quadrat 1: {{a}} Kästchen', 'Quadrat 2: {{b}} Kästchen', 'Die vier Dreiecke zusammen: {{v}} Kästchen'), { a: lk(a * a, [[2 * a, VD]]), b: lk(b * b, [[2 * b, VD]]), v: lk(2 * a * b, [[a * b, SSV]]) }, hB1F,
        { bild: gerade(a, b), nachweis: [GQ('1', 'a'), GQ('2', 'b'), RG(`${s * s} − {{a}} − {{b}} = {{v}}`)] }); },
  ]);
  const hB1G = H('G', 'Zwei gleich große Quadrate werden verschieden zerlegt. In beiden stecken dieselben vier Dreiecke. Was übrig bleibt, ist deshalb gleich groß: einmal das schräge Quadrat, einmal die zwei geraden Quadrate.',
    ['Großes Quadrat 49 Kästchen, vier Dreiecke zusammen 24 Kästchen: Das schräge Quadrat hat 49 − 24 = 25 Kästchen.', 'Die geraden Quadrate haben 9 und 16 Kästchen. Zusammen sind das auch 25 Kästchen.'],
    'Berechne das große Quadrat. Ziehe die vier Dreiecke ab.');
  S(B1, 'G', [
    () => { const [a, b] = wahl(PAARE_G), s = a + b;
      return luecken(Z('Das schräge Quadrat Q liegt in einem großen Quadrat.', 'Großes Quadrat: {{g}} Kästchen', 'Ein Dreieck in der Ecke: {{d}} Kästchen', 'Quadrat Q: {{q}} Kästchen'), { g: lk(s * s, [[4 * s, UFV]]), d: lk(L1((a * b) / 2), [[a * b, 'formel-verwechselt']]), q: lk(a * a + b * b, [[s * s - (a * b) / 2, SSV], [s * s - 4 * a * b > 0 ? s * s - 4 * a * b : null, 'formel-verwechselt']]) }, hB1G,
        { bild: schraeg(a, b), nachweis: [RG(`${s} · ${s} = {{g}}`, `${a} · ${b} : 2 = {{d}}`, '{{g}} − 4 · {{d}} = {{q}}'), GQ('Q', 'q')] }); },
    () => { const [a, b] = wahl(PAARE_G), s = a + b;
      return zl('Wie viele Kästchen hat das schräge Quadrat Q?', a * a + b * b, [[s * s, WE], [s * s - (a * b) / 2, SSV]], hB1G, { einheit: 'Kästchen', bild: schraeg(b, a), nachweis: [GQ('Q')] }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 4], [3, 5], [2, 5]]), s = a + b;
      return luecken(Z(`Das große Quadrat hat ${s * s} Kästchen.`, `Die vier Dreiecke haben zusammen ${2 * a * b} Kästchen.`, 'Rest im Bild: Quadrat 1 mit {{a}} Kästchen und Quadrat 2 mit {{b}} Kästchen', 'Mit den Dreiecken in den Ecken bleibt ein schräges Quadrat übrig.', 'Es hat {{q}} Kästchen.'), { a: lk(a * a, [[2 * a, VD]]), b: lk(b * b, [[2 * b, VD]]), q: lk(a * a + b * b, [[s * s, WE]]) }, hB1G,
        { bild: gerade(a, b), nachweis: [GQ('1', 'a'), GQ('2', 'b'), RG(`${s * s} − ${2 * a * b} = {{q}}`, '{{a}} + {{b}} = {{q}}')] }); },
    () => { const [a, b] = wahl(PAARE_G.filter(([x, y]) => x !== y && 2 * x + y <= 12));
      return zl(Z('Zähle die Quadrate 1 und 2 aus.', 'Wie viele Kästchen hat das Quadrat 3 über der Hypotenuse?'), a * a + b * b, [[(a + b) * (a + b), WE], [Math.abs(a * a - b * b), KA]], hB1G, { einheit: 'Kästchen', bild: dreiQuadrate(a, b), nachweis: [GQ('3')] }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 4], [3, 5], [2, 5]]);
      return aw(Z('Zwei gleich große Quadrate enthalten dieselben vier Dreiecke.', 'Im ersten bleibt das schräge Quadrat übrig.', 'Im zweiten bleiben die Quadrate 1 und 2 übrig.', 'Warum sind die Reste gleich groß?'),
        [opt('Von gleich großen Flächen wird gleich viel weggenommen. Die Reste sind gleich groß.', true), opt('Alle Quadrate in der Zeichnung sind gleich groß.', false, null), opt('Die Seite des schrägen Quadrats ist so lang wie beide anderen Seiten zusammen.', false, WE)], hB1G,
        { bild: gerade(a, b), nachweis: [FREI('Ergänzungsbeweis: gleiche Flächen, gleiche Teile weggenommen')] }); },
    () => { const [a, b] = wahl(PAARE_G.filter(([x, y]) => x !== y)), kk = kind();
      return aw(Z(`${kk} zählt bei einem Dreieck: ${a * a} + ${b * b} = ${a * a + b * b}`, `${kk} sagt: „Damit ist der Satz für alle rechtwinkligen Dreiecke bewiesen.“`, 'Beurteile.'),
        [opt('Falsch. Das Zählen zeigt den Satz nur für dieses eine Dreieck.', true), opt('Richtig. Ein Beispiel reicht als Beweis.', false, null), opt('Richtig. Der Satz gilt sogar in jedem Dreieck.', false, OR)], hB1G, { nachweis: [FREI('Ein Beispiel ist kein Beweis')] }); },
  ]);
  const hB1M = H('M', 'Ergänzungsbeweis: Ein Quadrat mit der Seite a + b enthält vier gleiche rechtwinklige Dreiecke und das Quadrat über c. Jedes Dreieck hat den Flächeninhalt a · b : 2.',
    'Berechne den Flächeninhalt des großen Quadrats auf zwei Arten und vergleiche.');
  S(B1, 'M', [
    () => aw(Z('Das große Quadrat enthält vier gleiche rechtwinklige Dreiecke mit den Katheten a und b.', 'Wie lang ist eine Seite des großen Quadrats?'), [opt('a + b', true), opt('c', false, HY), opt('a · b', false, null), opt('2 · c', false, null)], hB1M, { bild: beweisFigur(wahl([2, 2.4]), wahl([3.4, 3.8])), nachweis: [FREI('Jede Seite besteht aus einem Stück a und einem Stück b')] }),
    () => aw(Z('Die vier Dreiecke in den Ecken sind gleich groß.', 'Welchen Flächeninhalt hat eines davon?'), [opt('a · b : 2', true), opt('a · b', false, 'formel-verwechselt'), opt('a + b', false, UFV), opt('c²', false, null)], hB1M, { bild: beweisFigur(wahl([2.2, 2.6]), wahl([3.2, 3.6])), nachweis: [FREI('Rechtwinkliges Dreieck: Kathete mal Kathete durch 2')] }),
    () => { const [a, b] = wahl([[3, 4], [2, 5], [5, 12], [2, 3], [4, 6], [6, 8]]), s = a + b;
      return luecken(Z(`In der Beweisfigur ist a = ${a} cm und b = ${b} cm.`, 'Großes Quadrat: {{g}} cm²', 'Vier Dreiecke zusammen: {{v}} cm²', 'Quadrat über c: {{q}} cm²'), { g: lk(s * s, [[a * a + b * b, BM]]), v: lk(2 * a * b, [[4 * a * b, 'formel-verwechselt'], [(a * b) / 2, SSV]]), q: lk(a * a + b * b, [[s * s, WE]]) }, hB1M,
        { bild: beweisFigur(a, b), nachweis: [RG(`(${a} + ${b})² = {{g}}`, `4 · ${a} · ${b} : 2 = {{v}}`, '{{g}} − {{v}} = {{q}}', `${a}² + ${b}² = {{q}}`)] }); },
    () => aw('Welche Gleichung beschreibt die Zerlegung des großen Quadrats?', [opt('(a + b)² = 4 · a · b : 2 + c²', true), opt('(a + b)² = c²', false, WE), opt('a² + b² = 4 · c²', false, null), opt('(a + b)² = a · b : 2 + c²', false, SSV)], hB1M, { bild: beweisFigur(wahl([1.8, 2.5]), wahl([3.5, 4])), nachweis: [RG('(3 + 4)² = 4 · 3 · 4 : 2 + 5²')] }),
    () => { const [a, b] = wahl([[3, 4], [2, 5], [2, 4], [3, 5], [2, 6]]), s = a + b;
      return luecken(Z(`Im Heft: Zeichne ein Quadrat mit der Seitenlänge ${s} cm.`, `Markiere auf jeder Seite einen Punkt, immer ${a} cm von der Ecke entfernt und immer im Uhrzeigersinn weiter. Verbinde die vier Punkte.`, 'Berechne den Flächeninhalt des inneren Vierecks aus der Zerlegung.', 'Kontrollwerte: vier Dreiecke zusammen {{v}} cm², inneres Viereck {{q}} cm²'), { v: lk(2 * a * b, [[4 * a * b, 'formel-verwechselt']]), q: lk(a * a + b * b, [[s * s, WE]]) }, hB1M,
        { nachweis: [RG(`4 · ${a} · ${b} : 2 = {{v}}`, `${s}² − {{v}} = {{q}}`)] }); },
    () => aw(Z('Der Beweis endet mit diesen Zeilen:', '(a + b)² = 2ab + c²', 'a² + 2ab + b² = 2ab + c²', 'Welcher Schritt fehlt noch?'), [opt('Auf beiden Seiten 2ab abziehen: a² + b² = c²', true), opt('Auf beiden Seiten die Wurzel ziehen: a + b = c', false, WE), opt('Auf beiden Seiten durch 2ab teilen: a² + b² = c²', false, null), opt('Die Klammer weglassen: a² + b² = 2ab + c²', false, BM)], hB1M, { nachweis: [FREI('Äquivalenzumformung: 2ab auf beiden Seiten abziehen')] }),
  ]);
  const hB1E = H('E', 'Flächenbeweis: (a + b)² ist der Flächeninhalt des großen Quadrats. Es besteht aus vier Dreiecken mit zusammen 2ab und dem Quadrat c². Mit der binomischen Formel folgt a² + b² = c².');
  S(B1, 'E', [
    () => aw('Welcher Term ist gleich (a + b)²?', [opt('a² + 2ab + b²', true), opt('a² + b²', false, BM), opt('a² + ab + b²', false, 'binom-mittelglied-halb'), opt('2a + 2b', false, VD)], hB1E, { nachweis: [RG('(3 + 4)² = 3² + 2 · 3 · 4 + 4²')] }),
    () => aw(Z('Die vier Dreiecke der Beweisfigur haben die Katheten a und b.', 'Welchen Flächeninhalt haben sie zusammen?'), [opt('2ab', true), opt('4ab', false, 'formel-verwechselt'), opt('ab', false, SSV), opt('ab : 2', false, SSV)], hB1E, { bild: beweisFigur(wahl([2, 2.6]), wahl([3.3, 3.9])), nachweis: [RG('4 · 3 · 4 : 2 = 2 · 3 · 4')] }),
    () => zuordnen('Ordne jedem Term seine Bedeutung in der Beweisfigur zu.', [['(a + b)²', 'das große Quadrat'], ['c²', 'das innere Quadrat'], ['2ab', 'die vier Dreiecke zusammen'], ['a · b : 2', 'ein Dreieck']], hB1E, { bild: beweisFigur(wahl([2, 2.4]), wahl([3.4, 4])), nachweis: [PAARE, FREI('Terme und Flächen der Beweisfigur')] }),
    () => aw(Z('Das innere Viereck hat vier Seiten der Länge c.', 'Warum sind auch seine Winkel rechte Winkel?'), [opt('Die beiden spitzen Winkel eines Dreiecks sind zusammen 90° groß. An jeder Ecke bleiben 180° − 90° = 90°.', true), opt('Vier gleich lange Seiten ergeben immer ein Quadrat.', false, WD), opt('Das große Quadrat hat rechte Winkel, also auch das innere.', false, null)], hB1E, { bild: beweisFigur(wahl([1.8, 2.3]), wahl([3.6, 4.2])), nachweis: [RG('180 − 90 = 90'), FREI('Winkelsumme im rechtwinkligen Dreieck')] }),
    () => { const [a, b] = wahl([[2, 5], [3, 5], [2, 6], [3, 6], [4, 5]]), s = a + b;
      return luecken(Z(`Im Heft: Zeichne die Beweisfigur mit a = ${a} cm und b = ${b} cm. Schreibe den Beweis mit den Buchstaben a, b und c in vier Zeilen auf.`, 'Prüfe ihn an deiner Figur.', 'Kontrollwerte: großes Quadrat {{g}} cm², c² = {{q}} cm²'), { g: lk(s * s, [[a * a + b * b, BM]]), q: lk(a * a + b * b, [[s * s, WE], [s * s - a * b, 'binom-mittelglied-halb']]) }, hB1E,
        { nachweis: [RG(`(${a} + ${b})² = {{g}}`, `{{g}} − 2 · ${a} · ${b} = {{q}}`)] }); },
    () => { const kk = kind();
      return aw(Z(`${kk} schreibt den Beweis so auf:`, 'Zeile 1: (a + b)² = 2ab + c²', 'Zeile 2: a² + b² = 2ab + c²', 'Zeile 3: a² + b² − 2ab = c²', 'Beurteile.'), [opt('Zeile 2 ist falsch. Es fehlt das mittlere Glied 2ab.', true), opt('Zeile 1 ist falsch. Die vier Dreiecke haben zusammen 4ab.', false, 'formel-verwechselt'), opt('Alles ist richtig. So lautet der Satz des Pythagoras.', false, BM), opt('Zeile 3 ist falsch. Man muss die Wurzel ziehen.', false, WE)], hB1E, { nachweis: [FREI('(a + b)² = a² + 2ab + b²')] }); },
  ]);

  // ================= U1: Umkehrung =================
  const hU1F = H('F', 'Gilt für drei Seiten a² + b² = c², dann ist das Dreieck rechtwinklig. Nimm für c immer die längste Seite.',
    ['3, 4 und 5: 9 + 16 = 25 und 5² = 25. Das Dreieck ist rechtwinklig.', '4, 5 und 6: 16 + 25 = 41, aber 6² = 36. Das Dreieck ist nicht rechtwinklig.'],
    'Quadriere die beiden kürzeren Seiten und addiere. Vergleiche mit dem Quadrat der längsten Seite.');
  const NEIN_F = [[4, 5, 6], [5, 6, 8], [6, 7, 9], [4, 6, 7], [5, 7, 9]];
  S(U1, 'F', [
    () => { const [u, v, w] = wahl([[3, 4, 5], [4, 3, 5]]);
      return aw(Z('Eine Knotenschnur hat 12 gleiche Abstände.', 'Sie wird zu einem Dreieck mit den Seiten 3, 4 und 5 gespannt.', 'Was für ein Dreieck entsteht?'), [opt('ein rechtwinkliges Dreieck', true), opt('ein Dreieck mit drei gleich langen Seiten', false, DA), opt('ein Dreieck ohne rechten Winkel', false, null)], hU1F, { bild: knotenBild(u, v, w), nachweis: [TRI([3, 4, 5], true)] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Ist das Dreieck rechtwinklig?', 'Rechne nach.', `${u}² + ${v}² = {{s}}`, `${w}² = {{q}}`), { s: lk(u * u + v * v, [[2 * u + 2 * v, VD]]), q: lk(w * w, [[2 * w, VD]]) }, hU1F, { bild: sssBild(v, u, w), nachweis: [RG(`${u}² + ${v}² = {{s}}`, `${w}² = {{q}}`), TRI([u, v, w], true)] }); },
    () => { const ja = wahl([true, false]), [u, v, w] = ja ? dreiF() : wahl(NEIN_F);
      return aw('Ist das Dreieck rechtwinklig?', ja ? [opt(`Ja. ${u * u} + ${v * v} = ${w * w}`, true), opt(`Nein. ${u} + ${v} ist nicht ${w}.`, false, WE), opt('Nein. Es sieht nicht so aus.', false, null)]
        : [opt(`Nein. ${u * u} + ${v * v} = ${u * u + v * v}, aber ${w}² = ${w * w}.`, true), opt(`Ja. ${u} + ${v} ist größer als ${w}.`, false, DU), opt('Ja. Es sieht so aus.', false, OR)], hU1F, { bild: sssBild(v, u, w), nachweis: [TRI([u, v, w], ja)] }); },
    () => { const [u, v, w] = dreiF(), [x, y, z] = wahl(NEIN_F);
      return tabelle(Z('Ergänze die Tabelle.', 'Nur bei gleichen Ergebnissen ist das Dreieck rechtwinklig.'), ['Seiten in cm', 'Quadrate der kürzeren Seiten zusammen', 'Quadrat der längsten Seite'], [[`${u}, ${v}, ${w}`, L('a'), L('b')], [`${x}, ${y}, ${z}`, L('c'), L('d')]],
        { a: lk(u * u + v * v, [[2 * u + 2 * v, VD]]), b: lk(w * w, [[2 * w, VD]]), c: lk(x * x + y * y, [[2 * x + 2 * y, VD]]), d: lk(z * z, [[2 * z, VD]]) }, hU1F,
        { bild: sssBild(v, u, w), nachweis: [RG(`${u}² + ${v}² = {{a}}`, `${w}² = {{b}}`, `${x}² + ${y}² = {{c}}`, `${z}² = {{d}}`), TRI([u, v, w], true), TRI([x, y, z], false)] }); },
    () => { const [u, v, w] = wahl([[5, 12, 13], [6, 8, 10], [9, 12, 15]]);
      return aw(Z('Aus drei Stäben soll ein rechtwinkliges Dreieck werden.', `Zwei Stäbe sind ${u} cm und ${v} cm lang.`, 'Welcher dritte Stab passt als längste Seite?'), [opt(`${w} cm`, true), opt(`${u + v} cm`, false, WE), opt(`${w + 1} cm`, false, null)], hU1F,
        { bild: sssBild(v, u, w), nachweis: [TRI([u, v, w], true), TRI([u, v, w + 1], false)] }); },
    () => { const [n, u, v, w] = wahl([[12, 3, 4, 5], [24, 6, 8, 10], [30, 5, 12, 13]]);
      return zl(Z(`Eine Knotenschnur hat ${n} gleiche Abstände.`, `Zwei Seiten des Dreiecks sind ${u} und ${v} Abstände lang.`, 'Wie viele Abstände bleiben für die dritte Seite?'), w, [[u + v, WE], [n, SFV]], hU1F, { bild: knotenBild(u, v, w), nachweis: [RG(`${n} − ${u} − ${v} = ${w}`), TRI([u, v, w], true)] }); },
  ]);
  const hU1G = H('G', 'Gilt für drei Seiten a² + b² = c², dann ist das Dreieck rechtwinklig. Für c nimmst du die längste Seite, auch wenn sie zuerst genannt wird.',
    ['13, 5 und 12: Die längste Seite ist 13. 25 + 144 = 169 und 13² = 169. Das Dreieck ist rechtwinklig.', '7, 4 und 6: Die längste Seite ist 7. 16 + 36 = 52, aber 7² = 49. Das Dreieck ist nicht rechtwinklig.'],
    'Suche die längste Seite. Vergleiche ihr Quadrat mit der Summe der beiden anderen Quadrate.');
  const NEIN_G = [[4, 5, 6], [5, 6, 8], [7, 9, 12], [8, 14, 17], [6, 9, 11], [10, 12, 15]];
  S(U1, 'G', [
    () => { const ja = wahl([true, false]), [u, v, w] = ja ? dreiG() : wahl(NEIN_G);
      return aw(Z(`Ein Dreieck hat die Seiten ${u} cm, ${v} cm und ${w} cm.`, 'Ist es rechtwinklig?'), ja ? [opt(`Ja. ${u * u} + ${v * v} = ${w * w}`, true), opt(`Nein. ${u} + ${v} ist nicht ${w}.`, false, WE), opt(`Nein. ${2 * u} + ${2 * v} ist nicht ${2 * w}.`, false, VD)]
        : [opt(`Nein. ${u * u} + ${v * v} = ${u * u + v * v}, aber ${w}² = ${w * w}.`, true), opt(`Ja. ${u} + ${v} ist größer als ${w}.`, false, DU), opt(`Ja. ${u * u} + ${v * v} ist fast ${w * w}.`, false, OR)], hU1G, { bild: sssBild(v, u, w), nachweis: [TRI([u, v, w], ja)] }); },
    () => { const [u, v, w] = dreiG();
      return luecken(Z(`Ein Dreieck hat die Seiten ${u} cm, ${v} cm und ${w} cm.`, `${u}² + ${v}² = {{s}}`, `${w}² = {{q}}`, 'Beide Ergebnisse sind gleich.', 'Also ist das Dreieck rechtwinklig.'), { s: lk(u * u + v * v, [[2 * u + 2 * v, VD]]), q: lk(w * w, [[2 * w, VD]]) }, hU1G, { bild: sssBild(u, v, w), nachweis: [RG(`${u}² + ${v}² = {{s}}`, `${w}² = {{q}}`, '{{s}} = {{q}}')] }); },
    () => { const [u, v, w] = dreiG();
      return aw(Z(`Ein Dreieck hat die Seiten ${w} cm, ${u} cm und ${v} cm.`, 'Ist es rechtwinklig?'), [opt(`Ja. ${u}² + ${v}² = ${w}²`, true), opt(`Nein. ${w}² + ${u}² ist nicht ${v}².`, false, HY), opt(`Nein. ${w} + ${u} ist nicht ${v}.`, false, WE)], hU1G, { bild: sssBild(w, u, v), nachweis: [TRI([u, v, w], true)] }); },
    () => { const [u, v, w] = dreiG();
      return zl(Z(`Zwei Seiten eines Dreiecks sind ${u} cm und ${v} cm lang.`, 'Das Dreieck soll rechtwinklig sein.', 'Wie lang ist dann die dritte, längste Seite?'), w, [[u + v, WE], [w * w, WV]], hU1G, { einheit: 'cm', nachweis: [WERT(`√(${u}² + ${v}²)`)] }); },
    () => { const [u, v, w] = wahl([[60, 80, 100], [30, 40, 50], [90, 120, 150]]), wer = wahl(['Ein Maurer', 'Eine Schreinerin', 'Ein Fliesenleger']);
      return zl(Z(`${wer} prüft eine Ecke: Ist sie rechtwinklig?`, `Von der Ecke aus werden ${u} cm und ${v} cm markiert.`, 'Wie weit sind die Marken bei einem rechten Winkel voneinander entfernt?'), w, [[u + v, WE], [Math.abs(v - u), null]], hU1G, { einheit: 'cm', nachweis: [WERT(`√(${u}² + ${v}²)`)] }); },
    () => { const mal = wahl([true, false]), kk = kind(), [x, y, z] = mal ? [6, 8, 10] : [4, 5, 6];
      return aw(Z('Das Dreieck mit den Seiten 3 cm, 4 cm und 5 cm ist rechtwinklig.', mal ? `${kk} verdoppelt jede Seite: 6 cm, 8 cm und 10 cm.` : `${kk} macht jede Seite 1 cm länger: 4 cm, 5 cm und 6 cm.`, 'Ist das neue Dreieck auch rechtwinklig?'),
        mal ? [opt('Ja. 36 + 64 = 100', true), opt('Nein. Nur 3, 4 und 5 ergeben einen rechten Winkel.', false, null), opt('Nein. 6 + 8 ist nicht 10.', false, WE)]
          : [opt('Nein. 16 + 25 = 41, aber 6² = 36.', true), opt('Ja. Alle Seiten sind um gleich viel gewachsen.', false, AD), opt('Ja. 4 + 5 ist größer als 6.', false, DU)], hU1G, { nachweis: [TRI([x, y, z], mal)] }); },
  ]);
  const hU1M = H('M', 'Umkehrung: Gilt a² + b² = c², ist das Dreieck rechtwinklig. Ist c² größer als a² + b², ist es stumpfwinklig. Ist c² kleiner, ist es spitzwinklig. Dabei ist c die längste Seite.',
    'Berechne a² + b² und c² mit der längsten Seite c. Vergleiche die beiden Zahlen.');
  const ARTEN = { recht: 'rechtwinklig', spitz: 'spitzwinklig', stumpf: 'stumpfwinklig' };
  const artVon = (u, v, w) => (u * u + v * v === w * w ? 'recht' : u * u + v * v > w * w ? 'spitz' : 'stumpf');
  const SPITZ = [[5, 6, 7], [6, 7, 8], [7, 8, 10], [8, 9, 11], [9, 10, 12]], STUMPF = [[4, 5, 7], [5, 6, 9], [6, 8, 11], [5, 12, 14], [7, 9, 13]];
  S(U1, 'M', [
    () => { const [u, v, w] = wahl([...SPITZ, ...STUMPF]), art = artVon(u, v, w);
      return aw(Z(`Ein Dreieck hat die Seiten ${u} cm, ${v} cm und ${w} cm.`, 'Welche Art von Dreieck ist es?'), [opt(ARTEN[art], true), ...Object.keys(ARTEN).filter((k) => k !== art).map((k) => opt(ARTEN[k], false, k === 'recht' ? OR : DA))], hU1M, { nachweis: [ART([u, v, w], art)] }); },
    () => { const r = wahl(TRIPEL_ALLE.slice(3)), s = wahl(SPITZ), t = wahl(STUMPF), f = (x) => `${x[0]} cm, ${x[1]} cm, ${x[2]} cm`;
      return zuordnen('Ordne jedem Dreieck die passende Art zu.', [[f(r), 'rechtwinklig'], [f(s), 'spitzwinklig'], [f(t), 'stumpfwinklig']], hU1M, { nachweis: [ART(r, 'recht'), ART(s, 'spitz'), ART(t, 'stumpf')] }); },
    () => { const [u, v, w] = wahl(TRIPEL_ALLE.slice(6));
      return aw('Welche drei Zahlen sind pythagoreische Zahlen?', [opt(`${u}, ${v} und ${w}`, true), opt(`${u}, ${v} und ${u + v}`, false, WE), opt(`${u + 1}, ${v + 1} und ${w + 1}`, false, AD), opt(`${u}, ${v} und ${w + 2}`, false, null)], hU1M, { nachweis: [TRI([u, v, w], true), TRI([u + 1, v + 1, w + 1], false), TRI([u, v, w + 2], false)] }); },
    () => { const ja = wahl([true, false]), [u, v, w] = wahl([[1.5, 3.6, 3.9], [2.5, 6, 6.5], [1.6, 3, 3.4], [2.8, 4.5, 5.3]]), c = ja ? w : w + 0.1, s = quad(u) + quad(v);
      return TR(aw(Z(`Ein Dreieck hat die Seiten ${n2t(u)} cm, ${n2t(v)} cm und ${n2t(c)} cm.`, 'Ist es rechtwinklig?'), ja ? [opt(`Ja. ${n2t(quad(u))} + ${n2t(quad(v))} = ${n2t(quad(c))}`, true), opt(`Nein. ${n2t(u)} + ${n2t(v)} ist nicht ${n2t(c)}.`, false, WE), opt('Nein. Mit Kommazahlen gibt es keinen rechten Winkel.', false, null)]
        : [opt(`Nein. ${n2t(quad(u))} + ${n2t(quad(v))} = ${n2t(Math.round(s * 100) / 100)}, aber ${n2t(c)}² = ${n2t(quad(c))}.`, true), opt('Ja. Die Zahlen passen ungefähr.', false, OR), opt(`Ja. ${n2t(u)} + ${n2t(v)} ist größer als ${n2t(c)}.`, false, DU)], hU1M, { nachweis: [TRI([u, v, c], ja)] })); },
    () => { const [u, v, w] = wahl([[60, 80, 100], [90, 120, 150], [50, 120, 130]]), d = w + wahl([2, 3, -2]);
      return aw(Z(`Ein Fensterrahmen ist ${u} cm breit und ${v} cm hoch. Die Diagonale ist ${d} cm lang.`, 'Sind die Ecken des Rahmens rechtwinklig?'), [opt(`Nein. Bei rechten Winkeln wäre die Diagonale ${w} cm lang.`, true), opt(`Ja. ${d} cm ist länger als beide Seiten.`, false, OR), opt(`Nein. Die Diagonale müsste ${u + v} cm lang sein.`, false, WE), opt('Ja. Ein Rahmen mit vier Seiten hat immer rechte Winkel.', false, WD)], hU1M, { nachweis: [TRI([u, v, d], false), TRI([u, v, w], true)] }); },
    () => { const [u, v] = wahl([[4, 5], [5, 6], [6, 7]]), q = u * u + v * v, x = [...Array(u + v - 1 - v).keys()].map((i) => v + 1 + i).filter((z) => z * z > q)[0], sp = v + 1;
      if (!x || sp * sp >= q) return null;
      return aw(Z(`Ein Dreieck hat die Seiten ${u} cm und ${v} cm. Die dritte Seite x ist die längste.`, 'Für welche Länge x ist das Dreieck stumpfwinklig?'), [opt(`x = ${x} cm`, true), opt(`x = ${sp} cm`, false, DA), opt(`x = ${u + v} cm`, false, DU), opt(`x = ${u + v + 2} cm`, false, DU)], hU1M, { nachweis: [ART([u, v, x], 'stumpf'), ART([u, v, sp], 'spitz')] }); },
  ]);
  const hU1E = H('E', 'Satz: Wenn das Dreieck rechtwinklig ist, gilt a² + b² = c². Umkehrung: Wenn a² + b² = c² gilt, ist das Dreieck rechtwinklig. Für c² > a² + b² ist der Winkel gegenüber von c stumpf, für c² < a² + b² sind alle Winkel spitz.');
  S(U1, 'E', [
    () => { const [u, v, w] = wahl([[11, 60, 61], [20, 21, 29], [12, 35, 37], [9, 40, 41], [28, 45, 53]]), d = wahl([0, 1, -1]), c = w + d, art = artVon(u, v, c);
      return TR(aw(Z(`Ein Dreieck hat die Seiten ${u} cm, ${v} cm und ${c} cm.`, 'Welche Art von Dreieck ist es?'), [opt(ARTEN[art], true), ...Object.keys(ARTEN).filter((k) => k !== art).map((k) => opt(ARTEN[k], false, k === 'recht' ? OR : DA))], hU1E, { nachweis: [ART([u, v, c], art)] })); },
    () => { const [u, v, w] = wahl([[20, 21, 29], [12, 35, 37], [9, 40, 41], [11, 60, 61], [28, 45, 53]]);
      return TR(zl(Z(`Ein Dreieck hat die Seiten ${u} cm und ${v} cm.`, 'Wie lang muss die dritte Seite als Hypotenuse sein, damit es rechtwinklig ist?'), w, [[u + v, WE], [w * w, WV]], hU1E, { einheit: 'cm', nachweis: [WERT(`√(${u}² + ${v}²)`)] })); },
    () => aw(Z('Satz des Pythagoras: „Wenn ein Dreieck bei C rechtwinklig ist, dann gilt a² + b² = c².“', 'Wie lautet die Umkehrung?'), [opt('Wenn a² + b² = c² gilt, dann ist das Dreieck bei C rechtwinklig.', true), opt('Wenn ein Dreieck bei C rechtwinklig ist, dann gilt c² = a² + b².', false, SU), opt('Wenn ein Dreieck bei C nicht rechtwinklig ist, dann gilt a² + b² = c².', false, null), opt('Wenn a + b = c gilt, dann ist das Dreieck bei C rechtwinklig.', false, WE)], hU1E, { nachweis: [FREI('Bei der Umkehrung tauschen Voraussetzung und Behauptung die Plätze')] }),
    () => { const [u, v, w] = wahl(TRIPEL_ALLE.slice(2)), kk = kind();
      return aw(Z(`${kk} soll begründen, dass das Dreieck mit den Seiten ${u} cm, ${v} cm und ${w} cm rechtwinklig ist.`, 'Welche Begründung ist vollständig?'), [opt(`Es gilt ${u}² + ${v}² = ${w}². Nach der Umkehrung des Satzes des Pythagoras ist das Dreieck rechtwinklig.`, true), opt('Im Dreieck gilt der Satz des Pythagoras. Er gilt in jedem Dreieck.', false, OR), opt(`${u} + ${v} ist größer als ${w}. Also gibt es einen rechten Winkel.`, false, DU), opt(`Die Seite mit ${w} cm ist die längste. Also ist sie die Hypotenuse.`, false, SU)], hU1E, { nachweis: [TRI([u, v, w], true)] }); },
    () => { const [m, n] = wahl([[2, 1], [3, 2], [4, 1], [3, 1], [4, 3], [5, 2]]), a = m * m - n * n, b = 2 * m * n, c = m * m + n * n;
      return luecken(Z('Pythagoreische Zahlen lassen sich aus zwei natürlichen Zahlen m und n bauen:', 'a = m² − n², b = 2 · m · n und c = m² + n²', `Für m = ${m} und n = ${n}:`, 'a = {{a}}, b = {{b}}, c = {{c}}', 'Probe: a² + b² = {{q}}'), { a: lk(a, [[2 * m - 2 * n, VD]]), b: lk(b), c: lk(c, [[2 * m + 2 * n, VD]]), q: lk(c * c, [[a + b, null]]) }, hU1E,
        { nachweis: [RG(`${m}² − ${n}² = {{a}}`, `2 · ${m} · ${n} = {{b}}`, `${m}² + ${n}² = {{c}}`, '{{a}}² + {{b}}² = {{q}}', '{{c}}² = {{q}}')] }); },
    () => { const liste = [['Vielfache von pythagoreischen Zahlen sind wieder pythagoreische Zahlen.', true], ['Ist c² größer als a² + b², dann liegt der Seite c ein stumpfer Winkel gegenüber.', true], ['Ein Dreieck mit den Seiten 1 cm, 1 cm und √2 cm ist rechtwinklig.', true],
      ['Addiert man zu drei pythagoreischen Zahlen dieselbe Zahl, bleiben es pythagoreische Zahlen.', false, AD], ['Es gibt nur wenige pythagoreische Zahlen.', false, null], ['Ist c² kleiner als a² + b², dann ist das Dreieck stumpfwinklig.', false, DA]], l = mische(liste).slice(0, 4);
      return aussagen(Z('In einem Dreieck ist c die längste Seite.', AUFTRAG_AUSSAGEN(l)), l, hU1E, { nachweis: [FREI('Umkehrung des Satzes des Pythagoras')] }); },
  ]);
}
