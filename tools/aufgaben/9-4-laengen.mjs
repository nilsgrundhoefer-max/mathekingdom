// Aufgaben zu 9.4.2 „Länge von Hypotenuse und Kathete berechnen“ (L1, L2) nach ADR 0081.
// L1: Hypotenuse und Kathete berechnen. L2: Entfernungen im Koordinatensystem und Sachaufgaben.
// F und G rechnen ohne Taschenrechner mit pythagoreischen Zahlen. F sucht meist die Hypotenuse, die Formel steht als Lückentext da.
// G sucht auch die Kathete, das Dreieck ist gedreht. M und E rechnen mit Taschenrechner und runden auf eine Stelle nach dem Komma;
// E gibt Längen auch genau mit Wurzel an. Im Koordinatensystem ist auf F und G das Hilfsdreieck eingezeichnet (1. Quadrant),
// M arbeitet in allen vier Quadranten, E berechnet Umfänge und prüft Dreiecke.

import { S, H, Z, wahl, kind, luecken, tabelle, lk, zl, opt, L, n2t, L1, aw, urteil, figur, kt,
  WE, HY, KA, VD, WV, GG, KO, SS, SF, TRIPEL_F, TRIPEL_G, TRIPEL_KOMMA, hyp, kat, r1, klar, RUNDE, ENDE, TR, TOL, fern, RG, WERT, RU, DR, MASS, ABST, FREI,
  rw, M, RECHT, dreieck, koordBild, zr, zrm, lr } from './9-4-gemeinsam.mjs';
import { wterm, zerlege, kw } from './9-1-gemeinsam.mjs';

const L1Z = '9.4.2-L1', L2Z = '9.4.2-L2';
const drehG = () => wahl([25, -25, 40, 140, 155, 205, 115, -115]);
const dreiF = () => wahl(TRIPEL_F), dreiG = () => wahl(TRIPEL_G);
// Dreieck ABC, rechter Winkel bei C: b = AC = u (nach rechts), a = BC = v (nach oben), c = AB.
const bild = (u, v, masse, o = {}, e = {}) => dreieck(rw(u, v, ['A', 'B', 'C'], o), { recht: 'C', masse, ...e });
const ohneNamen = { ohneName: ['A', 'B', 'C'] };
// Sachbild: Wand (senkrecht), Boden (waagrecht) und die schräge Strecke.
const sachBild = (boden, wand, gesucht, e = 'm') => dreieck(rw(boden, wand), { recht: 'C', masse: [M('C', 'A', gesucht === 'boden' ? '?' : boden, e), M('B', 'C', gesucht === 'wand' ? '?' : wand, e), M('A', 'B', gesucht === 'schraeg' ? '?' : Math.round(Math.hypot(boden, wand) * 100) / 100, e)], ...ohneNamen });
const P2 = (p, q) => [Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])];
const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
// Zwei Punkte im 1. Quadranten mit den Unterschieden dx und dy.
function zweiPunkte(dx, dy) {
  const x = wahl([1, 2]), y = wahl([1, 2]), steigt = wahl([true, true, false]);
  return steigt ? [[x, y], [x + dx, y + dy]] : [[x, y + dy], [x + dx, y]];
}
const kleineTripel = () => wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [12, 5, 13]]);

export function laengen9() {
  // ================= L1: Hypotenuse und Kathete berechnen =================
  const hL1F = H('F', 'Hypotenuse gesucht: Quadriere beide Katheten und addiere. Ziehe dann die Wurzel.',
    ['Katheten 3 cm und 4 cm: 9 + 16 = 25. Die Wurzel aus 25 ist 5. Die Hypotenuse ist 5 cm lang.', 'Katheten 6 cm und 8 cm: 36 + 64 = 100. Die Wurzel aus 100 ist 10. Die Hypotenuse ist 10 cm lang.'],
    'Rechne Kathete mal Kathete für beide Katheten. Addiere. Welche Zahl mal sich selbst ergibt die Summe?');
  S(L1Z, 'F', [
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Berechne die Hypotenuse c.', `c² = ${v}² + ${u}²`, 'c² = {{s}}', 'c = {{c}} cm'), { s: lk(u * u + v * v, [[2 * u + 2 * v, VD], [u + v, WE]]), c: lk(w, [[w * w, WV], [u + v, WE]]) }, hL1F,
        { bild: bild(u, v, [M('C', 'A', u), M('B', 'C', v), M('A', 'B', 'c')]), nachweis: [RG(`${v}² + ${u}² = {{s}}`, '{{c}}² = {{s}}'), MASS('A', 'B', 'c')] }); },
    () => { const [u, v, w] = dreiF();
      return zl('Wie lang ist die Hypotenuse c?', w, [[u + v, WE], [w * w, WV], [2 * u + 2 * v, VD]], hL1F, { einheit: 'cm', bild: bild(v, u, [M('C', 'A', v), M('B', 'C', u), M('A', 'B', 'c')]), nachweis: [MASS('A', 'B')] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Berechne die Hypotenuse c.', `${u}² = {{a}}`, `${v}² = {{b}}`, 'Summe: {{s}}', 'c = {{c}} cm'), { a: lk(u * u, [[2 * u, VD]]), b: lk(v * v, [[2 * v, VD]]), s: lk(w * w), c: lk(w, [[w * w, WV], [u + v, WE]]) }, hL1F,
        { bild: bild(u, v, [M('C', 'A', u), M('B', 'C', v), M('A', 'B', 'c')], { spiegel: true }), nachweis: [RG(`${u}² = {{a}}`, `${v}² = {{b}}`, '{{a}} + {{b}} = {{s}}', '{{c}}² = {{s}}')] }); },
    () => { const [u, v, w] = dreiF();
      return zl(Z('Die Katheten sind bekannt.', 'Berechne die Hypotenuse c.'), w, [[u + v, WE], [w * w, WV]], hL1F, { einheit: 'm', bild: bild(u, v, [M('C', 'A', u, 'm'), M('B', 'C', v, 'm'), M('A', 'B', 'c', 'm')], { spiegel: true }), nachweis: [MASS('A', 'B')] }); },
    () => { const [u, v, w] = dreiF();
      return luecken(Z('Hier ist die Kathete a gesucht.', 'Deshalb ziehst du ab.', `a² = ${w}² − ${u}²`, 'a² = {{d}}', 'a = {{a}} cm'), { d: lk(v * v, [[w * w + u * u, KA], [2 * w - 2 * u, VD]]), a: lk(v, [[v * v, WV], [w - u, WE]]) }, hL1F,
        { bild: bild(u, v, [M('C', 'A', u), M('A', 'B', w), M('B', 'C', 'a')]), nachweis: [RG(`${w}² − ${u}² = {{d}}`, '{{a}}² = {{d}}'), MASS('B', 'C', 'a')] }); },
    () => { const [u, v, w] = dreiF(), [x, y, z] = wahl(TRIPEL_F.filter((t) => t[0] !== u));
      return tabelle(Z('Im Bild siehst du das erste Dreieck.', 'Ergänze die Tabelle.'), ['Dreieck', 'Kathete', 'Kathete', 'Summe der Quadrate', 'Hypotenuse'], [['1', `${u} cm`, `${v} cm`, L('s'), L('c')], ['2', `${x} cm`, `${y} cm`, L('t'), L('d')]],
        { s: lk(w * w, [[2 * u + 2 * v, VD]]), c: lk(w, [[u + v, WE]]), t: lk(z * z, [[2 * x + 2 * y, VD]]), d: lk(z, [[x + y, WE]]) }, hL1F,
        { bild: bild(u, v, [M('C', 'A', u), M('B', 'C', v), M('A', 'B', 'c')]), nachweis: [RG(`${u}² + ${v}² = {{s}}`, '{{c}}² = {{s}}', `${x}² + ${y}² = {{t}}`, '{{d}}² = {{t}}')] }); },
  ]);
  const hL1G = H('G', 'Hypotenuse gesucht: Quadrate der Katheten addieren, dann die Wurzel ziehen. Kathete gesucht: vom Quadrat der Hypotenuse das Quadrat der anderen Kathete abziehen, dann die Wurzel ziehen.',
    ['Hypotenuse 13 cm, Kathete 5 cm: 169 − 25 = 144. Die Wurzel aus 144 ist 12. Die andere Kathete ist 12 cm lang.', 'Hypotenuse 10 cm, Kathete 6 cm: 100 − 36 = 64. Die Wurzel aus 64 ist 8. Die andere Kathete ist 8 cm lang.'],
    'Suche zuerst die Hypotenuse. Ist sie gesucht, addierst du. Ist sie bekannt, ziehst du ab.');
  S(L1Z, 'G', [
    () => { const [u, v, w] = dreiG();
      return zl('Wie lang ist die Kathete b?', u, [[r1(hyp(w, v)) === hyp(w, v) ? hyp(w, v) : null, KA], [w - v, WE], [u * u, WV]], hL1G, { einheit: 'cm', bild: bild(u, v, [M('B', 'C', v), M('A', 'B', w), M('C', 'A', 'b')], { dreh: drehG() }), nachweis: [MASS('A', 'C')] }); },
    () => { const [u, v, w] = dreiG();
      return luecken(Z('Berechne die Kathete a.', `a² = ${w}² − ${u}²`, 'a² = {{d}}', 'a = {{a}} cm'), { d: lk(v * v, [[w * w + u * u, KA], [2 * w - 2 * u, VD]]), a: lk(v, [[v * v, WV], [w - u, WE]]) }, hL1G,
        { bild: bild(u, v, [M('C', 'A', u), M('A', 'B', w), M('B', 'C', 'a')], { dreh: drehG(), spiegel: true }), nachweis: [RG(`${w}² − ${u}² = {{d}}`, '{{a}}² = {{d}}'), MASS('B', 'C', 'a')] }); },
    () => { const [d, h, l] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [1.5, 2, 2.5], [2.5, 6, 6.5]]);
      return zl(Z(`Eine Leiter ist ${n2t(l)} m lang.`, `Sie steht unten ${n2t(d)} m von der Wand entfernt.`, 'Wie hoch reicht die Leiter an der Wand?'), L1(h), [[l - d, WE]], hL1G,
        { einheit: 'm', bild: sachBild(d, h, 'wand'), nachweis: [MASS('B', 'C'), WERT(`√(${n2t(l)}² − ${n2t(d)}²)`)] }); },
    () => { const [u, v, w] = wahl(TRIPEL_KOMMA);
      return zl('Wie lang ist die Hypotenuse c?', L1(w), [[u + v, WE]], hL1G, { einheit: 'cm', bild: bild(v, u, [M('C', 'A', v), M('B', 'C', u), M('A', 'B', 'c')], { dreh: drehG() }), nachweis: [MASS('A', 'B'), WERT(`√(${n2t(u)}² + ${n2t(v)}²)`)] }); },
    () => { const [u, v, w] = wahl([[60, 80, 100], [30, 40, 50], [50, 120, 130], [90, 120, 150]]), kk = kind();
      return luecken(Z(`Ein Sportplatz ist ${v} m lang und ${u} m breit.`, `${kk} läuft quer über den Platz von Ecke zu Ecke.`, 'Länge der Abkürzung: {{d}} m', 'Am Rand entlang wären es {{r}} m.', 'Die Abkürzung spart {{s}} m.'), { d: lk(w, [[u + v, WE]]), r: lk(u + v, [[2 * u + 2 * v, SF]]), s: lk(u + v - w) }, hL1G,
        { bild: sachBild(v, u, 'schraeg'), nachweis: [MASS('A', 'B', 'd'), RG(`${u} + ${v} = {{r}}`, '{{r}} − {{d}} = {{s}}')] }); },
    () => { const [u, v, w] = dreiG(), kk = kind();
      return aw(Z(`Die Hypotenuse ist ${w} cm lang, eine Kathete ${u} cm.`, `${kk} rechnet für die andere Kathete: ${w}² + ${u}² = ${w * w + u * u}`, 'Beurteile.'),
        [opt(`Falsch. Eine Kathete ist kürzer als die Hypotenuse. Richtig ist ${w * w} − ${u * u} = ${v * v}, also ${v} cm.`, true), opt(`Richtig. Jetzt fehlt nur noch die Wurzel aus ${w * w + u * u}.`, false, KA), opt(`Falsch. Richtig ist ${w} − ${u} = ${w - u} cm.`, false, WE)], hL1G,
        { bild: bild(u, v, [M('C', 'A', u), M('A', 'B', w), M('B', 'C', '?')], { dreh: drehG() }), nachweis: [RG(`${w * w} − ${u * u} = ${v * v}`, `${v}² = ${v * v}`), MASS('B', 'C')] }); },
  ]);
  const hL1M = H('M', 'Hypotenuse: c = √(a² + b²). Kathete: a = √(c² − b²). Mit dem Taschenrechner tippst du zuerst die Summe oder die Differenz der Quadrate und ziehst dann die Wurzel.',
    'Entscheide zuerst, ob die Hypotenuse oder eine Kathete gesucht ist. Runde erst das Endergebnis.');
  const NAMEN_M = [['P', 'Q', 'R'], ['K', 'L', 'M'], ['R', 'S', 'T'], ['U', 'V', 'W']];
  S(L1Z, 'M', [
    () => { const u = wahl([4, 5, 6, 7, 3.5, 4.2]), v = wahl([2, 3, 5, 2.5, 6]), [p, q, r] = wahl(NAMEN_M); if (u === v || Math.max(u, v) > 2.4 * Math.min(u, v)) return null;
      return zr(Z(`Berechne die Länge der Strecke ${p}${q}.`, RUNDE), hyp(u, v), [[u + v, WE], [u * u + v * v, WV], [kat(Math.max(u, v), Math.min(u, v)), KA]], hL1M,
        { einheit: 'cm', bild: dreieck(rw(u, v, [p, q, r], { dreh: drehG() }), { recht: r, masse: [M(r, p, u), M(r, q, v), M(p, q, 'x')] }), nachweis: [RU(`√(${n2t(u)}² + ${n2t(v)}²)`), MASS(p, q)] }); },
    () => { const w = wahl([9, 10, 11, 12, 8.5, 7.4]), u = wahl([4, 5, 6, 3.5, 6.2]), [p, q, r] = wahl(NAMEN_M); if (w - u < 2 || kat(w, u) > 2.4 * u || u > 2.4 * kat(w, u)) return null;
      return zr(Z(`Berechne die Länge der Strecke ${q}${r}.`, RUNDE), kat(w, u), [[hyp(w, u), KA], [w - u, WE], [w * w - u * u, WV]], hL1M,
        { einheit: 'cm', bild: dreieck(rw(u, kat(w, u), [p, q, r], { dreh: drehG() }), { recht: r, masse: [M(r, p, u), M(p, q, w), M(r, q, 'x')] }), nachweis: [RU(`√(${n2t(w)}² − ${n2t(u)}²)`), MASS(q, r)] }); },
    () => { const b = wahl([8, 9, 10, 11, 12]), h = wahl([2.5, 3, 3.5, 4, 4.5]), x = hyp(b / 2, h);
      if (!klar(x)) return null;
      return zrm(Z(`Ein Haus ist ${b} m breit. Die Dachspitze liegt in der Mitte, ${n2t(h)} m über der Dachkante.`, 'Wie lang ist ein Dachbalken von der Dachkante bis zur Spitze?', ENDE), x, [[hyp(b, h), GG], [b / 2 + h, WE]], hL1M,
        { einheit: 'm', bild: figur({ punkte: { A: [0, 0], B: [b, 0], S: [b / 2, h], F: [b / 2, 0] }, linien: [['A', 'B', {}], ['B', 'S', {}], ['S', 'A', {}], ['S', 'F', { stil: 'hilfs' }]], masse: [M('A', 'B', b, 'm'), M('F', 'S', h, 'm', { seite: 1 }), M('A', 'S', '?', 'm')], winkel: [RECHT('F', 'A', 'S')], ohneName: ['A', 'B', 'S', 'F'] }), nachweis: [RU(`√((${b} : 2)² + ${n2t(h)}²)`), MASS('A', 'S')] }); },
    () => { const w = wahl([7, 8, 9, 10, 12]), u = wahl([3, 4, 5, 6]), q = w * w - u * u; if (w - u < 2 || !klar(Math.sqrt(q))) return null;
      return TR(luecken(Z(`Im rechtwinkligen Dreieck ist die Hypotenuse c = ${w} cm und die Kathete a = ${u} cm.`, 'b² = c² − a²', 'b² = {{d}}', `b ≈ {{b}} cm (${RUNDE.replace('Runde', 'gerundet').replace('.', '')})`), { d: lk(q, [[w * w + u * u, KA], [2 * w - 2 * u, VD]]), b: lr(Math.sqrt(q), [[hyp(w, u), KA], [w - u, WE]]) }, hL1M,
        { nachweis: [RG(`${w}² − ${u}² = {{d}}`), RU(`√(${w}² − ${u}²)`, 'b')] })); },
    () => { const [b, h] = wahl([[53, 30], [60, 34], [71, 40], [89, 50], [35, 20], [48, 27]]), cm = hyp(b, h), zoll = cm / 2.54;
      if (!klar(zoll)) return null;
      return TOL(luecken(Z(`Ein Bildschirm ist ${b} cm breit und ${h} cm hoch.`, 'Die Größe eines Bildschirms ist die Länge seiner Diagonale in Zoll. 1 Zoll sind 2,54 cm.', ENDE, 'Diagonale: {{z}} Zoll'), { z: lr(zoll, [[cm, SS], [(b + h) / 2.54, WE]]) }, hL1M,
        { nachweis: [RU(`√(${b}² + ${h}²) : 2,54`, 'z')] }), ['z']); },
    () => { const [u, v] = wahl([[6, 5], [7, 4], [8, 3], [5, 4], [9, 5]]), kk = kind(), x = hyp(u, v);
      if (!klar(x)) return null;
      return TR(urteil(Z(`Die Katheten sind ${u} cm und ${v} cm lang.`, `${kk} rechnet für die Hypotenuse: √(${u}² + ${v}²) = ${u} + ${v} = ${u + v}`, 'Beurteile. Die Antworten sind auf eine Stelle nach dem Komma gerundet.'), u + v, r1(x), WE, [[u * u + v * v, WV], [fern(r1(kat(u, v)), r1(x)), KA]], hL1M, { term: `√(${u}² + ${v}²)` }, 'cm')); },
  ]);
  const hL1E = H('E', 'Zerlege die Figur in rechtwinklige Dreiecke und rechne Schritt für Schritt. Genaue Längen bleiben als Wurzel stehen: √50 = 5√2. Mit einer Variablen stellst du zuerst die Gleichung a² + b² = c² auf.');
  S(L1Z, 'E', [
    () => { const u = wahl([2, 3, 4, 5, 6]), v = wahl([2, 3, 4, 5, 6, 8]), q = u * u + v * v, [k, r] = zerlege(q); if (r === 1 || k === 1) return null;
      return wterm(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${u} cm und ${v} cm.`, 'Gib die Länge der Hypotenuse in cm genau an.', 'Ziehe die Wurzel so weit wie möglich.'), kw(k, r), [[String(u + v), WE], [String(q), WV]], hL1E, { nachweis: [WERT(`√(${u}² + ${v}²)`)] }); },
    () => { const u = wahl([2, 3, 4]), v = wahl([2, 3, 5]), w = wahl([2, 4, 6]), ac = hyp(u, v), x = hyp(ac, w), n = [-v / ac, u / ac];
      if (!klar(x) || Number.isInteger(ac)) return null;
      return zrm(Z('Die Figur besteht aus zwei rechtwinkligen Dreiecken.', 'Berechne die Länge der Strecke AD.', ENDE), x, [[ac, SS], [u + v + w, WE], [hyp(u, w), SF]], hL1E,
        { einheit: 'cm', bild: figur({ punkte: { A: [0, 0], B: [u, 0], C: [u, v], D: [u + n[0] * w, v + n[1] * w] }, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'A', {}], ['C', 'D', {}], ['D', 'A', {}]], masse: [M('A', 'B', u), M('B', 'C', v), M('C', 'D', w), M('D', 'A', 'x')], winkel: [RECHT('B', 'A', 'C'), RECHT('C', 'A', 'D')] }), nachweis: [RU(`√(${u}² + ${v}² + ${w}²)`), MASS('A', 'D'), DR(['A', 'B', 'C'], 'B'), DR(['A', 'C', 'D'], 'C')] }); },
    () => { const c = wahl([6, 8, 10, 12, 14, 9]), x = c / Math.SQRT2;
      if (!klar(x)) return null;
      return zr(Z(`Ein rechtwinkliges Dreieck hat zwei gleich lange Katheten. Die Hypotenuse ist ${c} cm lang.`, 'Wie lang ist eine Kathete?', RUNDE), x, [[c / 2, WE], [c * c / 2, WV], [c * Math.SQRT2, KA]], hL1E, { einheit: 'cm', nachweis: [RU(`√(${c}² : 2)`)] }); },
    () => aw(Z('In einem rechtwinkligen Dreieck werden beide Katheten verdoppelt.', 'Wie ändert sich die Länge der Hypotenuse?'), [opt('Sie wird doppelt so lang, denn √(4a² + 4b²) = 2 · √(a² + b²).', true), opt('Sie wird 4-mal so lang, denn die Quadrate werden 4-mal so groß.', false, WV), opt('Sie wird um 2 länger.', false, 'aehnlich-addiert'), opt('Sie wird √2-mal so lang.', false, null)], hL1E, { nachweis: [RG('√(6² + 8²) = 2 · √(3² + 4²)')] }),
    () => { const [b, a, d] = wahl([[6, 8, 2], [8, 15, 2], [10, 24, 2], [5, 12, 1], [7, 24, 1], [9, 12, 3], [9, 40, 1]]);
      return zl(Z(`In einem rechtwinkligen Dreieck ist eine Kathete ${b} cm lang.`, `Die Hypotenuse ist ${d} cm länger als die andere Kathete a.`, 'Berechne a.'), a, [[b - d, WE], [a + d, SF]], hL1E, { einheit: 'cm', nachweis: [RG(`${a}² + ${b}² = (${a} + ${d})²`), FREI(`a² + ${b}² = (a + ${d})² hat die Lösung a = ${a}`)] }); },
    () => { const [w, u] = wahl([[8, 5], [9, 4], [10, 7], [7, 3], [11, 6]]), kk = kind(), x = kat(w, u), f = hyp(w, u);
      if (!klar(x) || !klar(f)) return null;
      return TR(urteil(Z(`Die Hypotenuse ist ${w} cm lang, eine Kathete ${u} cm.`, `${kk} rechnet für die andere Kathete: √(${w}² + ${u}²) ≈ ${n2t(r1(f))}`, 'Beurteile. Die Antworten sind auf eine Stelle nach dem Komma gerundet.'), r1(f), r1(x), KA, [[w - u, WE], [w * w - u * u, WV]], hL1E, { term: `√(${w}² − ${u}²)` }, 'cm')); },
  ]);

  // ================= L2: Entfernungen im Koordinatensystem, Sachaufgaben =================
  const hL2F = H('F', 'Die Entfernung von zwei Punkten ist die Hypotenuse im Hilfsdreieck. Die Katheten liest du am Gitter ab: so viele Kästchen nach rechts und so viele nach oben.',
    ['3 Kästchen nach rechts und 4 nach oben: 9 + 16 = 25. Die Entfernung ist 5.', '6 Kästchen nach rechts und 8 nach oben: 36 + 64 = 100. Die Entfernung ist 10.'],
    'Zähle die Kästchen an beiden Katheten. Rechne dann wie im rechtwinkligen Dreieck.');
  const kb = (P, Q, o = {}) => koordBild([['P', P], ['Q', Q]], { hilfe: true, ...o });
  S(L2Z, 'F', [
    () => { const [dx, dy] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return luecken(Z('Zähle am Hilfsdreieck.', 'Die waagrechte Kathete ist {{x}} Kästchen lang.', 'Die senkrechte Kathete ist {{y}} Kästchen lang.'), { x: lk(dx, [[dy, 'begriffe-verwechselt'], [Math.max(P[0], Q[0]), KO]]), y: lk(dy, [[dx, 'begriffe-verwechselt'], [Math.max(P[1], Q[1]), KO]]) }, hL2F,
        { bild: kb(P, Q), nachweis: [RG(`${Math.max(P[0], Q[0])} − ${Math.min(P[0], Q[0])} = {{x}}`, `${Math.max(P[1], Q[1])} − ${Math.min(P[1], Q[1])} = {{y}}`)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return zl(Z('An den Katheten steht ihre Länge in Kästchen.', 'Wie weit ist P von Q entfernt?'), d, [[dx + dy, WE], [d * d, WV]], hL2F, { einheit: 'Kästchen', bild: kb(P, Q, { masse: true }), nachweis: [ABST(P, Q)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return luecken(Z('Berechne die Entfernung von P und Q.', `${dx}² + ${dy}² = {{s}}`, 'Entfernung: {{d}} Kästchen'), { s: lk(d * d, [[2 * dx + 2 * dy, VD]]), d: lk(d, [[dx + dy, WE], [d * d, WV]]) }, hL2F,
        { bild: kb(P, Q, { masse: true }), nachweis: [RG(`${dx}² + ${dy}² = {{s}}`), ABST(P, Q, 'd')] }); },
    () => { const [dx, dy, d] = wahl([[6, 8, 10], [8, 6, 10], [12, 5, 13], [9, 12, 15]]), [P, Q] = zweiPunkte(dx, dy);
      return zl('Wie lang ist die Strecke PQ?', d, [[dx + dy, WE], [d * d, WV]], hL2F, { einheit: 'Kästchen', bild: kb(P, Q, { masse: true }), nachweis: [ABST(P, Q)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return zl(Z('Zähle zuerst die Kästchen an den Katheten.', 'Wie weit ist P von Q entfernt?'), d, [[dx + dy, WE], [d * d, WV], [Math.max(dx, dy), SS]], hL2F, { einheit: 'Kästchen', bild: kb(P, Q), nachweis: [ABST(P, Q)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return zl(Z('Auf der Schatzkarte ist ein Kästchen 1 m lang.', 'Der Baum steht bei P.', 'Der Schatz liegt bei Q.', 'Wie weit ist der Schatz vom Baum entfernt?'), d, [[dx + dy, WE], [d * d, WV]], hL2F, { einheit: 'm', bild: kb(P, Q, { masse: true }), nachweis: [ABST(P, Q)] }); },
  ]);
  const hL2G = H('G', 'Die Katheten des Hilfsdreiecks sind die Unterschiede der Koordinaten: x-Wert minus x-Wert und y-Wert minus y-Wert. Die Entfernung ist die Hypotenuse.',
    ['P(1|2) und Q(4|6): 4 − 1 = 3 und 6 − 2 = 4. Dann 9 + 16 = 25. Die Entfernung ist 5.', 'P(2|1) und Q(8|9): 8 − 2 = 6 und 9 − 1 = 8. Dann 36 + 64 = 100. Die Entfernung ist 10.'],
    'Berechne zuerst die beiden Unterschiede. Quadriere sie, addiere und ziehe die Wurzel.');
  S(L2Z, 'G', [
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return zl(Z(`Die Punkte sind P${kt(P)} und Q${kt(Q)}.`, 'Berechne die Entfernung von P und Q.'), d, [[dx + dy, WE], [d * d, WV]], hL2G, { einheit: 'Kästchen', bild: kb(P, Q), nachweis: [ABST(P, Q)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy);
      return luecken(Z(`Die Punkte sind P${kt(P)} und Q${kt(Q)}.`, 'Unterschied der x-Werte: {{x}}', 'Unterschied der y-Werte: {{y}}', 'Entfernung: {{d}} Kästchen'), { x: lk(dx, [[P[0] + Q[0], KO]]), y: lk(dy, [[P[1] + Q[1], KO]]), d: lk(d, [[dx + dy, WE], [d * d, WV]]) }, hL2G,
        { bild: kb(P, Q), nachweis: [RG(`${Math.max(P[0], Q[0])} − ${Math.min(P[0], Q[0])} = {{x}}`, `${Math.max(P[1], Q[1])} − ${Math.min(P[1], Q[1])} = {{y}}`), ABST(P, Q, 'd')] }); },
    () => { const [dx, dy, d] = wahl([[6, 8, 10], [8, 6, 10], [12, 5, 13], [5, 12, 13], [9, 12, 15]]);
      return zl(Z(`Zwei Punkte sind ${d} Kästchen voneinander entfernt.`, `Der Unterschied ihrer x-Werte ist ${dx}.`, 'Wie groß ist der Unterschied ihrer y-Werte?'), dy, [[d - dx, WE], [d * d - dx * dx, WV]], hL2G, { einheit: 'Kästchen', nachweis: [WERT(`√(${d}² − ${dx}²)`)] }); },
    () => { const [dx, dy, d] = wahl([[6, 8, 10], [8, 6, 10], [12, 5, 13], [9, 12, 15]]), [P, Q] = zweiPunkte(dx, dy);
      return zl(Z(`Die Punkte sind P${kt(P)} und Q${kt(Q)}.`, 'Wie lang ist die Strecke PQ?'), d, [[dx + dy, WE], [d * d, WV], [P[0] + Q[0] === d ? null : P[0] + Q[0], KO]], hL2G, { einheit: 'Kästchen', bild: kb(P, Q), nachweis: [ABST(P, Q)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy), m = wahl([10, 20, 100]);
      return luecken(Z(`Auf einer Karte ist ein Kästchen ${m} m lang.`, 'Die Schule liegt bei P.', 'Das Schwimmbad liegt bei Q.', 'Entfernung auf der Karte: {{k}} Kästchen', 'Entfernung in Wirklichkeit: {{w}} m'), { k: lk(d, [[dx + dy, WE]]), w: lk(d * m, [[(dx + dy) * m, WE], [d, SS]]) }, hL2G,
        { bild: kb(P, Q), nachweis: [ABST(P, Q, 'k'), RG(`{{k}} · ${m} = {{w}}`)] }); },
    () => { const [dx, dy, d] = kleineTripel(), [P, Q] = zweiPunkte(dx, dy), kk = kind();
      return urteil(Z(`Die Punkte sind P${kt(P)} und Q${kt(Q)}.`, `${kk} sagt: „Die Entfernung ist ${dx} + ${dy} = ${dx + dy} Kästchen.“`, 'Beurteile.'), dx + dy, d, WE, [[d * d, WV]], hL2G, { term: `√(${dx}² + ${dy}²)`, bild: kb(P, Q), nachweis: [ABST(P, Q)] }, 'Kästchen'); },
  ]);
  const hL2M = H('M', 'Entfernung von zwei Punkten: Bilde die Unterschiede der x-Werte und der y-Werte. Sie sind die Katheten eines Hilfsdreiecks. Achte bei negativen Koordinaten auf das Vorzeichen: Von −2 bis 3 sind es 5.',
    'Skizziere das Hilfsdreieck. Rechne Entfernung = √(Unterschied x² + Unterschied y²).');
  const punkteM = () => { const P = [wahl([-4, -3, -2, -1]), wahl([-3, -2, 1, 2])], Q = [wahl([1, 2, 3, 4]), wahl([-2, -1, 3, 4])]; return [P, Q]; };
  const koFehler = (P, Q) => hyp(Math.abs(Math.abs(Q[0]) - Math.abs(P[0])), Math.abs(Math.abs(Q[1]) - Math.abs(P[1])));
  S(L2Z, 'M', [
    () => { const [P, Q] = punkteM(), [dx, dy] = P2(P, Q), d = dist(P, Q); if (Number.isInteger(d) || !dy) return null;
      return zr(Z('Berechne die Entfernung der Punkte A und B.', RUNDE), d, [[dx + dy, WE], [koFehler(P, Q), KO], [dx * dx + dy * dy, WV]], hL2M, { bild: koordBild([['A', P], ['B', Q]]), nachweis: [ABST(P, Q), RU(`√(${dx}² + ${dy}²)`)] }); },
    () => { const [P, Q] = punkteM(), [dx, dy] = P2(P, Q), d = dist(P, Q); if (Number.isInteger(d) || !dy || !klar(d)) return null;
      return TR(luecken(Z(`Gegeben sind A${kt(P)} und B${kt(Q)}.`, 'Unterschied der x-Werte: {{x}}', 'Unterschied der y-Werte: {{y}}', `Entfernung: {{d}} (${RUNDE.replace('Runde', 'gerundet').replace('.', '')})`), { x: lk(dx, [[Math.abs(Math.abs(Q[0]) - Math.abs(P[0])), KO]]), y: lk(dy, [[Math.abs(Math.abs(Q[1]) - Math.abs(P[1])), KO]]), d: lr(d, [[dx + dy, WE], [koFehler(P, Q), KO]]) }, hL2M,
        { bild: koordBild([['A', P], ['B', Q]]), nachweis: [RG(`${n2t(Q[0])} − ${P[0] < 0 ? `(${n2t(P[0])})` : P[0]} = {{x}}`), ABST(P, Q, 'd')] })); },
    () => { const [P, Q] = punkteM(), [dx, dy] = P2(P, Q), d = dist(P, Q); if (Number.isInteger(d) || !dy || !klar(d)) return null;
      return TR(luecken(Z(`Im Heft: Zeichne ein Koordinatensystem mit der Einheit 1 cm und trage A${kt(P)} und B${kt(Q)} ein.`, 'Zeichne das Hilfsdreieck ein und berechne die Länge der Strecke AB. Miss zur Kontrolle nach.', `Kontrollwert: AB ≈ {{d}} cm (${RUNDE.replace('Runde', 'gerundet').replace('.', '')})`), { d: lr(d, [[dx + dy, WE], [koFehler(P, Q), KO]]) }, hL2M, { nachweis: [RU(`√(${dx}² + ${dy}²)`, 'd'), ABST(P, Q, 'd')] })); },
    () => { const [P, Q] = punkteM(), [dx, dy] = P2(P, Q), d = dist(P, Q); if (Number.isInteger(d) || !dy) return null;
      return zr(Z(`Gegeben sind P${kt(P)} und Q${kt(Q)}.`, 'Berechne die Länge der Strecke PQ.', RUNDE), d, [[dx + dy, WE], [koFehler(P, Q), KO], [dx * dx + dy * dy, WV]], hL2M, { nachweis: [ABST(P, Q), RU(`√(${dx}² + ${dy}²)`)] }); },
    () => { const h = wahl([5, 6, 7, 8]), a = wahl([3, 3.5, 4, 4.5, 2.5]), z = wahl([0.5, 0.8, 1]), x = hyp(h, a) + z;
      if (!klar(x)) return null;
      return zrm(Z(`Ein Mast wird mit einem Seil abgespannt. Das Seil ist in ${h} m Höhe am Mast befestigt und ${n2t(a)} m vom Mast entfernt im Boden verankert.`, `Für die Knoten kommen ${n2t(z)} m dazu.`, 'Wie lang muss das Seil sein?', ENDE), x, [[hyp(h, a), SS], [h + a + z, WE]], hL2M,
        { einheit: 'm', bild: sachBild(a, h, 'schraeg'), nachweis: [RU(`√(${h}² + ${n2t(a)}²) + ${n2t(z)}`)] }); },
    () => { const [A, B] = wahl([[[3, 4], [-2, -5]], [[-4, 3], [5, -1]], [[6, -8], [-7, 7]], [[-3, -4], [2, 5]]]), dA = Math.hypot(...A), dB = Math.hypot(...B);
      return TR(aw(Z(`Gegeben sind A${kt(A)} und B${kt(B)}.`, 'Welcher Punkt liegt näher am Nullpunkt?'), [opt(`A, denn A ist ${n2t(dA)} und B etwa ${n2t(r1(dB))} vom Nullpunkt entfernt.`, true), opt(`B, denn ${n2t(B[0])} und ${n2t(B[1])} sind kleiner als ${n2t(A[0])} und ${n2t(A[1])}.`, false, KO), opt(`B, denn A ist ${Math.abs(A[0]) + Math.abs(A[1])} und B nur ${n2t(r1(dB))} entfernt.`, false, WE)], hL2M,
        { bild: koordBild([['A', A], ['B', B]], { verbinden: [] }), nachweis: [RG(`√(${Math.abs(A[0])}² + ${Math.abs(A[1])}²) = ${dA}`, `√(${Math.abs(B[0])}² + ${Math.abs(B[1])}²) ≈ ${n2t(r1(dB))}`)] })); },
  ]);
  const hL2E = H('E', 'Jede Seite eines Vielecks im Koordinatensystem ist die Hypotenuse eines Hilfsdreiecks. Für den Umfang berechnest du jede Seite einzeln. Ob ein Dreieck gleichschenklig oder rechtwinklig ist, zeigen die Quadrate der Seitenlängen.');
  const dreiE = () => { const A = [wahl([-3, -2, -1]), wahl([-2, -1])], B = [A[0] + wahl([4, 5, 6]), A[1] + wahl([0, 1, 2])], C = [A[0] + wahl([1, 2, 3]), A[1] + wahl([3, 4, 5])]; return [A, B, C]; };
  const q2 = (p, q) => (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2;
  const dreiBild = (A, B, C) => koordBild([['A', A], ['B', B], ['C', C]], { verbinden: [[0, 1], [1, 2], [2, 0]] });
  S(L2Z, 'E', [
    () => { const [A, B] = punkteM(), [dx, dy] = P2(A, B), d = dist(A, B); if (Number.isInteger(d) || !dy) return null;
      return zr(Z(`Berechne die Entfernung der Punkte A${kt(A)} und B${kt(B)}.`, RUNDE), d, [[dx + dy, WE], [koFehler(A, B), KO], [dx * dx + dy * dy, WV]], hL2E, { nachweis: [ABST(A, B)] }); },
    () => { const [A, B, C] = dreiE(), u = dist(A, B) + dist(B, C) + dist(C, A); if (!klar(u)) return null;
      return zrm(Z('Berechne den Umfang des Dreiecks ABC.', ENDE), u, [[dist(A, B) + dist(B, C), SS], [P2(A, B)[0] + P2(A, B)[1] + P2(B, C)[0] + P2(B, C)[1] + P2(C, A)[0] + P2(C, A)[1], WE]], hL2E,
        { bild: dreiBild(A, B, C), nachweis: [RU(`√${q2(A, B)} + √${q2(B, C)} + √${q2(C, A)}`), FREI('Umfang als Summe der drei Entfernungen')] }); },
    () => { const [p, q] = wahl([[4, 2], [3, 1], [5, 1], [4, 1], [5, 2]]), A = [wahl([-3, -2, -1]), wahl([-2, -1])], B = [A[0] + p, A[1] + q], C = [A[0] + q, A[1] + p];
      return aw(Z('Das Dreieck ABC ist gleichschenklig.', 'Welche beiden Seiten sind gleich lang?'), [opt('AB und AC', true), opt('AB und BC', false, null), opt('AC und BC', false, null)], hL2E,
        { bild: dreiBild(A, B, C), nachweis: [RG(`${p}² + ${q}² = ${q}² + ${p}²`), FREI(`AB² = AC² = ${p * p + q * q}, BC² = ${q2(B, C)}`)] }); },
    () => { const [[p, q], [r, s]] = wahl([[[4, 2], [-1, 2]], [[3, 1], [-1, 3]], [[2, 4], [-2, 1]], [[4, 1], [-1, 4]], [[3, 3], [-1, 1]]]), A = [wahl([-1, 0, 1]), wahl([-2, -1])], B = [A[0] + p, A[1] + q], C = [A[0] + r, A[1] + s];
      const ab = q2(A, B), ac = q2(A, C), bc = q2(B, C);
      return aw('Ist das Dreieck ABC rechtwinklig? Begründe mit den Quadraten der Seitenlängen.', [opt(`Ja, bei A. Es gilt AB² + AC² = BC², denn ${ab} + ${ac} = ${bc}.`, true), opt(`Ja, bei B. Es gilt AB² + BC² = AC², denn ${ab} + ${bc} = ${ac}.`, false, HY), opt(`Nein. ${ab} + ${bc} ist nicht ${ac}.`, false, HY), opt('Nein. Keine Seite liegt auf einer Gitterlinie.', false, null)], hL2E,
        { bild: dreiBild(A, B, C), nachweis: [RG(`${ab} + ${ac} = ${bc}`, `${p}² + ${q}² = ${ab}`, `${Math.abs(r)}² + ${s}² = ${ac}`), FREI('AB und AC stehen senkrecht aufeinander')] }); },
    () => { const [A, B, C] = dreiE(), u = dist(A, B) + dist(B, C) + dist(C, A); if (!klar(u)) return null;
      return TOL(luecken(Z(`Im Heft: Zeichne das Dreieck mit A${kt(A)}, B${kt(B)} und C${kt(C)} in ein Koordinatensystem mit der Einheit 1 cm.`, 'Berechne die drei Seitenlängen und den Umfang. Miss zur Kontrolle nach.', ENDE, 'Kontrollwert: u ≈ {{u}} cm'), { u: lr(u, [[dist(A, B) + dist(B, C), SS]]) }, hL2E, { nachweis: [RU(`√${q2(A, B)} + √${q2(B, C)} + √${q2(C, A)}`, 'u')] }), ['u']); },
    () => { const [dx, dy, d] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), P = [wahl([-2, -1, 1, 2]), wahl([-3, -1, 2])];
      return zl(Z(`Der Punkt P${kt(P)} ist vom Punkt Q(x|${n2t(P[1] + dy)}) genau ${d} Einheiten entfernt.`, 'Q liegt rechts von P.', 'Bestimme x.'), P[0] + dx, [[P[0] - dx, SF], [dx, SS], [P[0] + d - dy, WE]], hL2E, { nachweis: [RG(`√((${P[0] + dx} − ${P[0] < 0 ? `(${n2t(P[0])})` : P[0]})² + ${dy}²) = ${d}`)] }); },
  ]);
}
