// Aufgaben zu 9.4.3 „Satz des Pythagoras in ebenen Figuren“ (P1, P2) und zum Abstecher „Formeln aufstellen“ (V1) nach ADR 0081.
// P1: Diagonalen und Höhen in Rechteck, Quadrat und gleichschenkligem Dreieck. P2: Umfang und Flächeninhalt, Sachaufgaben.
// V1: Formeln. F und G ordnen eine Formel zu und setzen ein; M nutzt d = a · √2 und h = (a : 2) · √3; E rechnet in Abhängigkeit von e.
// F und G: pythagoreische Zahlen, kein Taschenrechner, das Hilfsdreieck ist eingezeichnet. M und E: Taschenrechner, eine Stelle nach dem Komma;
// bei mehreren Schritten gilt 0,1 daneben als richtig. Typischer Fehler: die ganze statt der halben Grundseite.

import { S, H, Z, wahl, kind, luecken, tabelle, zuordnen, lk, zl, opt, L, n2t, L1, aw, urteil, figur,
  WE, KA, VD, WV, GG, SS, SF, UF, FV, TRIPEL_KOMMA, hyp, kat, r1, klar, RUNDE, ENDE, TR, TOL, fern, RG, WERT, RU, MASS, UMF, INH, PAARE, FREI,
  rw, M, RECHT, dreieck, zr, zrm, lr } from './9-4-gemeinsam.mjs';
import { wterm } from './9-1-gemeinsam.mjs';

const P1 = '9.4.3-P1', P2 = '9.4.3-P2', V1 = '9.4.X3-V1';
const gerundet = 'gerundet auf eine Stelle nach dem Komma';
// Rechteck ABCD (a nach rechts, b nach oben) mit der Diagonale AC. m: { a, b, d } Zahl, Text (gesucht) oder nichts.
function rechteck(a, b, m = {}, e = 'cm', diag = true) {
  const masse = [m.a != null && M('A', 'B', m.a, e), m.b != null && M('B', 'C', m.b, e), diag && m.d != null && M('A', 'C', m.d, e)].filter(Boolean);
  return figur({ punkte: { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'A', {}], ...(diag ? [['A', 'C', { stil: 'hilfs' }]] : [])], masse, winkel: [RECHT('B', 'A', 'C')] });
}
// Gleichschenkliges Dreieck ABC mit der Grundseite AB = g und der Höhe CF = h. m: { g, s, h, halb }.
function gleichsch(g, h, m = {}, e = 'cm') {
  const masse = [m.g != null && M('A', 'B', m.g, e, { seite: -1, ebene: m.halb != null ? 2 : 1 }), m.halb != null && M('F', 'B', m.halb, e), m.s != null && M('B', 'C', m.s, e), m.h != null && M('F', 'C', m.h, e)].filter(Boolean);
  return figur({ punkte: { A: [0, 0], B: [g, 0], C: [g / 2, h], F: [g / 2, 0] }, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'A', {}], ['C', 'F', { stil: 'hoehe' }]], masse, winkel: [RECHT('F', 'B', 'C')], ohneName: ['F'] });
}
// Raute mit den Diagonalen e (waagrecht) und f.
// Die Maße der Diagonalen stehen an eigenen Maßlinien außen, damit sie sich im Mittelpunkt nicht überdecken.
const raute = (e, f, m = {}) => figur({ punkte: { A: [-e / 2, 0], B: [0, -f / 2], C: [e / 2, 0], D: [0, f / 2], M: [0, 0], U1: [-e / 2, -f / 2], U2: [e / 2, -f / 2], R1: [e / 2, f / 2] }, versteckt: ['U1', 'U2', 'R1'], linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'A', {}], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]],
  masse: [m.e != null && M('U1', 'U2', m.e, 'cm', { ebene: 1 }), m.f != null && M('U2', 'R1', m.f, 'cm', { ebene: 1 }), m.a != null && M('A', 'D', m.a)].filter(Boolean), winkel: [RECHT('M', 'C', 'D')], ohneName: ['M'] });
// Trapez ABCD: a unten, c oben, Höhe h. Gleichschenklig oder (recht) mit rechtem Winkel bei A und D.
function trapez(a, c, h, m = {}, recht = false, e = 'cm') {
  const x = recht ? 0 : (a - c) / 2, P = { A: [0, 0], B: [a, 0], C: [x + c, h], D: [x, h], F: [x + c, 0] };
  const masse = [m.a != null && M('A', 'B', m.a, e, { seite: -1 }), m.c != null && M('D', 'C', m.c, e), m.s != null && M('B', 'C', m.s, e), m.h != null && M('F', 'C', m.h, e), m.d != null && M('A', 'D', m.d, e)].filter(Boolean);
  return figur({ punkte: P, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'A', {}], ['C', 'F', { stil: 'hoehe' }]], masse, winkel: [RECHT('F', 'B', 'C'), ...(recht ? [RECHT('A', 'B', 'D')] : [])], ohneName: ['F'] });
}
const RE_F = [[8, 6, 10], [4, 3, 5], [12, 5, 13], [12, 9, 15]], RE_G = [...RE_F, [15, 8, 17], [16, 12, 20]];
// Gleichschenklige Dreiecke [Grundseite, Schenkel, Höhe].
const GS_F = [[6, 5, 4], [8, 5, 3], [10, 13, 12], [12, 10, 8]], GS_G = [...GS_F, [16, 10, 6], [16, 17, 15], [24, 13, 5], [18, 15, 12]];

export function figuren9() {
  // ================= P1: Diagonalen und Höhen =================
  const hP1F = H('F', 'Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke. Die Diagonale ist die Hypotenuse, die Seiten des Rechtecks sind die Katheten.',
    ['Rechteck mit 4 cm und 3 cm: 16 + 9 = 25. Die Diagonale ist 5 cm lang.', 'Rechteck mit 12 cm und 5 cm: 144 + 25 = 169. Die Diagonale ist 13 cm lang.'],
    'Suche das rechtwinklige Dreieck im Bild. Welche Seite liegt dem rechten Winkel gegenüber?');
  S(P1, 'F', [
    () => { const [a, b, d] = wahl(RE_F);
      return zl('Wie lang ist die Diagonale d im Rechteck?', d, [[a + b, WE], [d * d, WV]], hP1F, { einheit: 'cm', bild: rechteck(a, b, { a, b, d: 'd' }), nachweis: [MASS('A', 'C')] }); },
    () => { const [a, b, d] = wahl(RE_F);
      return luecken(Z('Berechne die Diagonale d im Rechteck.', `d² = ${a}² + ${b}²`, 'd² = {{q}}', 'd = {{d}} cm'), { q: lk(d * d, [[2 * a + 2 * b, VD]]), d: lk(d, [[a + b, WE], [d * d, WV]]) }, hP1F, { bild: rechteck(a, b, { a, b, d: 'd' }), nachweis: [RG(`${a}² + ${b}² = {{q}}`, '{{d}}² = {{q}}'), MASS('A', 'C', 'd')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return zl(Z('Die Höhe h teilt das Dreieck in zwei rechtwinklige Dreiecke.', 'Wie lang ist die Höhe h?'), h, [[s - g / 2, WE], [h * h, WV]], hP1F, { einheit: 'cm', bild: gleichsch(g, h, { halb: g / 2, s, h: 'h' }), nachweis: [MASS('F', 'C')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return luecken(Z('Die Höhe h halbiert die Grundseite.', `Halbe Grundseite: ${g} : 2 = {{k}} cm`, `h² = ${s}² − ${g / 2}² = {{q}}`, 'h = {{h}} cm'), { k: lk(g / 2, [[g, GG]]), q: lk(h * h, [[s * s + (g * g) / 4, KA]]), h: lk(h, [[h * h, WV], [s - g / 2, WE]]) }, hP1F,
        { bild: gleichsch(g, h, { g, s, h: 'h' }), nachweis: [RG(`${g} : 2 = {{k}}`, `${s}² − {{k}}² = {{q}}`, '{{h}}² = {{q}}'), MASS('F', 'C', 'h')] }); },
    () => { const [a, b, d] = wahl(RE_F);
      return zl(Z('Die Diagonale und eine Seite sind bekannt.', 'Wie lang ist die Seite b?'), b, [[d - a, WE], [b * b, WV]], hP1F, { einheit: 'cm', bild: rechteck(a, b, { a, d, b: 'b' }), nachweis: [MASS('B', 'C')] }); },
    () => { const [a, b, d] = wahl([[4, 3, 5], [8, 6, 10], [12, 5, 13]]), was = wahl(['Ein Gartentor', 'Ein Holzrahmen', 'Ein Regal']);
      return zl(Z(`${was} ist ${a} m breit und ${b} m hoch.`, 'Eine schräge Latte von Ecke zu Ecke macht es stabil.', 'Wie lang ist die Latte?'), d, [[a + b, WE], [d * d, WV]], hP1F, { einheit: 'm', bild: rechteck(a, b, { a, b, d: '?' }, 'm'), nachweis: [MASS('A', 'C')] }); },
  ]);
  const hP1G = H('G', 'Rechteck: Die Diagonale ist die Hypotenuse. Gleichschenkliges Dreieck: Die Höhe halbiert die Grundseite. Im Hilfsdreieck sind die Höhe und die halbe Grundseite die Katheten, der Schenkel ist die Hypotenuse.',
    ['Grundseite 6 cm, Schenkel 5 cm: Die halbe Grundseite ist 3 cm. 25 − 9 = 16. Die Höhe ist 4 cm lang.', 'Grundseite 10 cm, Höhe 12 cm: Die halbe Grundseite ist 5 cm. 25 + 144 = 169. Der Schenkel ist 13 cm lang.'],
    'Halbiere zuerst die Grundseite. Rechne dann im rechtwinkligen Hilfsdreieck.');
  S(P1, 'G', [
    () => { const [g, s, h] = wahl(GS_G);
      return zl('Berechne die Höhe h im gleichschenkligen Dreieck.', h, [[Number.isInteger(kat(s, g)) ? kat(s, g) : null, GG], [s - g / 2, WE], [h * h, WV]], hP1G, { einheit: 'cm', bild: gleichsch(g, h, { g, s, h: 'h' }), nachweis: [MASS('F', 'C')] }); },
    () => { const [a, b, d] = wahl(RE_G);
      return luecken(Z('Berechne die Seite a im Rechteck.', `a² = ${d}² − ${b}² = {{q}}`, 'a = {{a}} cm'), { q: lk(a * a, [[d * d + b * b, KA]]), a: lk(a, [[d - b, WE], [a * a, WV]]) }, hP1G, { bild: rechteck(a, b, { b, d, a: 'a' }), nachweis: [RG(`${d}² − ${b}² = {{q}}`, '{{a}}² = {{q}}'), MASS('A', 'B', 'a')] }); },
    () => { const [g, s, h] = wahl(GS_G);
      return zl(Z('Im gleichschenkligen Dreieck sind die Grundseite und die Höhe bekannt.', 'Wie lang ist ein Schenkel s?'), s, [[Number.isInteger(hyp(g, h)) ? hyp(g, h) : null, GG], [g / 2 + h, WE], [g + h, WE]], hP1G, { einheit: 'cm', bild: gleichsch(g, h, { g, h, s: 's' }), nachweis: [MASS('B', 'C')] }); },
    () => { const [b, a, d] = wahl(TRIPEL_KOMMA);
      return zl('Wie lang ist die Diagonale d im Rechteck?', L1(d), [[a + b, WE]], hP1G, { einheit: 'cm', bild: rechteck(a, b, { a, b, d: 'd' }), nachweis: [MASS('A', 'C')] }); },
    () => { const [g, s, h] = wahl([[6, 5, 4], [8, 5, 3], [16, 10, 6], [12, 10, 8]]);
      return zl(Z(`Ein Zelt ist vorne ${g} m breit.`, `Jede schräge Zeltwand ist ${s} m lang.`, 'Wie hoch ist das Zelt in der Mitte?'), h, [[Number.isInteger(kat(s, g)) ? kat(s, g) : null, GG], [s - g / 2, WE]], hP1G, { einheit: 'm', bild: gleichsch(g, h, { g, s, h: '?' }, 'm'), nachweis: [MASS('F', 'C')] }); },
    () => { const [g, s, h] = wahl([[10, 13, 12], [12, 10, 8], [16, 17, 15], [18, 15, 12]]), kk = kind();
      return aw(Z(`Ein gleichschenkliges Dreieck hat die Grundseite ${g} cm und die Schenkel ${s} cm.`, `${kk} rechnet für die Höhe: ${s}² − ${g}² = ${s * s - g * g}`, 'Beurteile.'),
        [opt(`Falsch. Die Höhe halbiert die Grundseite. Richtig ist ${s * s} − ${(g * g) / 4} = ${h * h}, also ${h} cm.`, true), opt(`Richtig. Jetzt fehlt nur noch die Wurzel aus ${s * s - g * g}.`, false, GG), opt(`Falsch. Richtig ist ${s} − ${g / 2} = ${s - g / 2} cm.`, false, WE)], hP1G,
        { nachweis: [RG(`${s * s} − ${(g * g) / 4} = ${h * h}`, `${h}² = ${h * h}`, `(${g} : 2)² = ${(g * g) / 4}`)] }); },
  ]);
  const hP1M = H('M', 'Suche in der Figur ein rechtwinkliges Hilfsdreieck: Die Diagonale im Rechteck und im Quadrat ist eine Hypotenuse. Die Höhe im gleichschenkligen und im gleichseitigen Dreieck halbiert die Grundseite. In der Raute halbieren sich die Diagonalen und stehen senkrecht aufeinander.',
    'Skizziere das Hilfsdreieck mit seinen drei Seiten. Halbiere, wo nötig, und runde erst am Ende.');
  S(P1, 'M', [
    () => { const a = wahl([3, 4, 5, 6, 7, 8, 4.5]), x = a * Math.SQRT2;
      return zr(Z(`Ein Quadrat hat die Seitenlänge ${n2t(a)} cm.`, 'Berechne die Länge der Diagonale d.', RUNDE), x, [[2 * a, WE], [2 * a * a, WV]], hP1M, { einheit: 'cm', bild: rechteck(a, a, { a, d: 'd' }), nachweis: [RU(`√(${n2t(a)}² + ${n2t(a)}²)`), MASS('A', 'C')] }); },
    () => { const a = wahl([4, 5, 6, 7, 8, 9]), x = kat(a, a / 2); if (!klar(x)) return null;
      return zrm(Z(`Ein gleichseitiges Dreieck hat die Seitenlänge ${a} cm.`, 'Berechne die Höhe h.', ENDE), x, [[a / 2, SS], [hyp(a, a / 2), KA]], hP1M, { einheit: 'cm', bild: gleichsch(a, x, { g: a, s: a, h: 'h' }), nachweis: [RU(`√(${a}² − (${a} : 2)²)`), MASS('F', 'C')] }); },
    () => { const e = wahl([6, 8, 10, 12]), f = wahl([3, 5, 7, 9]), x = hyp(e / 2, f / 2); if (!klar(x) || f >= e || 2 * f < e) return null;
      return zrm(Z(`Eine Raute hat die Diagonalen e = ${e} cm und f = ${f} cm.`, 'Berechne die Seitenlänge a.', ENDE), x, [[hyp(e, f), GG], [e / 2 + f / 2, WE]], hP1M, { einheit: 'cm', bild: raute(e, f, { e, f, a: 'a' }), nachweis: [RU(`√((${e} : 2)² + (${f} : 2)²)`), MASS('B', 'C')] }); },
    () => { const a = wahl([4.5, 5.2, 6.4, 7.5, 3.6]), b = wahl([2.8, 3.5, 2.4, 4.2]), x = hyp(a, b); if (a <= b) return null;
      return zr(Z(`Ein Rechteck ist ${n2t(a)} cm lang und ${n2t(b)} cm breit.`, 'Berechne die Länge der Diagonale.', RUNDE), x, [[a + b, WE], [kat(a, b), KA]], hP1M, { einheit: 'cm', nachweis: [RU(`√(${n2t(a)}² + ${n2t(b)}²)`)] }); },
    () => { const g = wahl([5, 6, 7, 8]), s = wahl([5.5, 6.5, 7.5]), x = kat(s, g / 2); if (!(s > g / 2 + 1) || !klar(x)) return null;
      return TOL(luecken(Z(`Im Heft: Zeichne ein gleichschenkliges Dreieck mit der Grundseite ${g} cm und den Schenkeln ${n2t(s)} cm.`, 'Zeichne die Höhe auf die Grundseite ein. Berechne sie und miss nach.', ENDE, 'Kontrollwert: h ≈ {{h}} cm'), { h: lr(x, [[g < s ? kat(s, g) : null, GG], [s - g / 2, WE]]) }, hP1M, { nachweis: [RU(`√(${n2t(s)}² − (${g} : 2)²)`, 'h')] }), ['h']); },
    () => { const [a, c, s, h] = wahl([[10, 4, 5, 4], [14, 4, 13, 12], [16, 4, 10, 8], [11, 5, 5, 4], [20, 8, 10, 8]]);
      return zl(Z(`Ein gleichschenkliges Trapez hat die parallelen Seiten a = ${a} cm und c = ${c} cm. Die Schenkel sind ${s} cm lang.`, 'Berechne die Höhe h des Trapezes.'), h, [[s - (a - c) / 2, WE], [(a - c) / 2, SS], [h * h, WV]], hP1M,
        { einheit: 'cm', bild: trapez(a, c, h, { a, c, s, h: 'h' }), nachweis: [MASS('F', 'C'), WERT(`√(${s}² − ((${a} − ${c}) : 2)²)`)] }); },
  ]);
  const hP1E = H('E', 'Zerlege die Figur in rechtwinklige Dreiecke: Diagonalen und Höhen sind Hypotenusen oder Katheten. Genaue Ergebnisse bleiben als Wurzel stehen, zum Beispiel 6√2. Ist die Diagonale oder die Höhe gegeben, stellst du eine Gleichung für die Seite auf.');
  S(P1, 'E', [
    () => { const a = wahl([3, 5, 6, 7, 9, 10]);
      return wterm(Z(`Ein Quadrat hat die Seitenlänge ${a} cm.`, 'Gib die Länge der Diagonale in cm genau an.'), `${a}√2`, [[String(2 * a), WE], [String(2 * a * a), WV]], hP1E, { nachweis: [WERT(`√(${a}² + ${a}²)`)] }); },
    () => { const d = wahl([6, 8, 9, 10, 12, 15]), x = d / Math.SQRT2; if (!klar(x)) return null;
      return zr(Z(`Ein Quadrat hat eine ${d} cm lange Diagonale.`, 'Berechne die Seitenlänge.', RUNDE), x, [[d / 2, WE], [d * Math.SQRT2, KA], [(d * d) / 2, WV]], hP1E, { einheit: 'cm', nachweis: [RU(`√(${d}² : 2)`)] }); },
    () => { const [p, q, f] = wahl([[3, 8, 8], [2, 6, 6], [3, 7, 8], [4, 9, 6], [2, 7, 10]]), a = hyp(p, f / 2), b = hyp(q, f / 2); if (!klar(b) || !klar(a)) return null;
      const P = { A: [0, 0], B: [f / 2, -q], C: [0, -(p + q)], D: [-f / 2, -q], M: [0, -q], U1: [-f / 2, -(p + q)], U2: [f / 2, -(p + q)] };
      return TR(luecken(Z('Ein Drachenviereck hat eine Symmetrieachse.', `Die andere Diagonale ist ${f} cm lang und teilt die Symmetrieachse in ${q} cm und ${p} cm.`, `Kurze Seite: {{a}} cm, lange Seite: {{b}} cm (${gerundet})`), { a: lr(a, [[hyp(p, f), GG], [p + f / 2, WE]]), b: lr(b, [[hyp(q, f), GG], [q + f / 2, WE]]) }, hP1E,
        { bild: figur({ punkte: P, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'A', {}], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]], masse: [M('A', 'M', q), M('M', 'C', p), M('U1', 'U2', f, 'cm', { ebene: 1 })], winkel: [RECHT('M', 'A', 'B')], ohneName: ['M'], versteckt: ['U1', 'U2'] }), nachweis: [RU(`√(${p}² + (${f} : 2)²)`, 'a'), RU(`√(${q}² + (${f} : 2)²)`, 'b')] })); },
    () => { const h = wahl([5, 6, 7, 8, 9]), x = (2 * h) / Math.sqrt(3); if (!klar(x)) return null;
      return zr(Z(`Ein gleichseitiges Dreieck hat die Höhe ${h} cm.`, 'Berechne die Seitenlänge a.', RUNDE), x, [[2 * h, WE], [hyp(h, h / 2), SF], [h * Math.sqrt(3) / 2, KA]], hP1E, { einheit: 'cm', nachweis: [RU(`√(4 · ${h}² : 3)`), RG(`(√(4 · ${h}² : 3))² − (√(4 · ${h}² : 3) : 2)² = ${h}²`)] }); },
    () => { const a = wahl([4, 6, 8, 10, 12]);
      return wterm(Z(`Ein gleichseitiges Dreieck hat die Seitenlänge ${a} cm.`, 'Gib die Höhe in cm genau an.'), `${a / 2}√3`, [[`${a}√3`, GG], [String(a / 2), SS]], hP1E, { nachweis: [WERT(`√(${a}² − (${a} : 2)²)`)] }); },
    () => { const [a, c, s] = wahl([[12, 6, 7], [14, 6, 9], [10, 4, 6], [15, 5, 8]]), x = kat(s, (a - c) / 2), f = kat(s, a - c), kk = kind(); if (!klar(x) || !f || !klar(f)) return null;
      return TR(urteil(Z(`Ein gleichschenkliges Trapez hat die parallelen Seiten ${a} cm und ${c} cm und die Schenkel ${s} cm.`, `${kk} rechnet für die Höhe: √(${s}² − ${a - c}²) ≈ ${n2t(r1(f))}`, 'Beurteile. Die Antworten sind auf eine Stelle nach dem Komma gerundet.'), r1(f), r1(x), GG, [[s - (a - c) / 2, WE], [fern(r1(hyp(s, (a - c) / 2)), r1(x)), KA]], hP1E,
        { term: `√(${s}² − ((${a} − ${c}) : 2)²)`, bild: trapez(a, c, x, { a, c, s }) }, 'cm')); },
  ]);

  // ================= P2: Umfang und Flächeninhalt, Sachaufgaben =================
  const hP2F = H('F', 'Oft fehlt für den Umfang noch eine Seite. Berechne sie zuerst mit dem Satz des Pythagoras. Addiere dann alle Seiten.',
    ['Katheten 3 cm und 4 cm: Die Hypotenuse ist 5 cm lang. Umfang: 3 + 4 + 5 = 12 cm.', 'Katheten 6 cm und 8 cm: Die Hypotenuse ist 10 cm lang. Umfang: 6 + 8 + 10 = 24 cm.'],
    'Berechne zuerst die fehlende Seite. Für den Umfang zählst du alle Seiten zusammen.');
  const rwBild = (u, v, m, e = 'cm') => dreieck(rw(u, v), { recht: 'C', masse: m, ohneName: [] });
  const TF = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]], TG = [...TF, [8, 15, 17], [12, 16, 20]];
  S(P2, 'F', [
    () => { const [u, v, w] = wahl(TF);
      return luecken(Z('Berechne zuerst die Hypotenuse, dann den Umfang.', 'Hypotenuse: {{c}} cm', 'Umfang: {{u}} cm'), { c: lk(w, [[u + v, WE]]), u: lk(u + v + w, [[u + v, SS], [2 * u + 2 * v, WE]]) }, hP2F, { bild: rwBild(u, v, [M('C', 'A', u), M('B', 'C', v), M('A', 'B', 'c')]), nachweis: [MASS('A', 'B', 'c'), UMF(['A', 'B', 'C'], 'u')] }); },
    () => { const [u, v, w] = wahl(TF);
      return zl('Wie groß ist der Umfang des Dreiecks?', u + v + w, [[u + v, SS], [2 * (u + v), WE], [(u * v) / 2, UF]], hP2F, { einheit: 'cm', bild: rwBild(v, u, [M('C', 'A', v), M('B', 'C', u), M('A', 'B', '?')]), nachweis: [UMF(['A', 'B', 'C'])] }); },
    () => { const [a, b, d] = wahl(RE_F);
      return luecken(Z('Vom Rechteck sind eine Seite und die Diagonale bekannt.', 'Andere Seite: {{b}} cm', 'Umfang des Rechtecks: {{u}} cm'), { b: lk(b, [[d - a, WE]]), u: lk(2 * a + 2 * b, [[a + b, SS], [a + b + d, SF], [a * b, UF]]) }, hP2F, { bild: rechteck(a, b, { a, d, b: 'b' }), nachweis: [MASS('B', 'C', 'b'), UMF(['A', 'B', 'C', 'D'], 'u')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return luecken(Z('Die Höhe halbiert die Grundseite.', 'Halbe Grundseite: {{k}} cm', 'Ganze Grundseite: {{g}} cm', 'Umfang des Dreiecks: {{u}} cm'), { k: lk(g / 2, [[s - h, WE]]), g: lk(g), u: lk(g + 2 * s, [[g / 2 + 2 * s, GG], [g + s, SS]]) }, hP2F,
        { bild: gleichsch(g, h, { s, h }), nachweis: [RG(`${s}² − ${h}² = {{k}}²`, '2 · {{k}} = {{g}}'), UMF(['A', 'B', 'C'], 'u')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return luecken(Z('Berechne zuerst die Höhe, dann den Flächeninhalt.', 'Höhe: {{h}} cm', `Flächeninhalt: ${g} · Höhe : 2 = {{A}} cm²`), { h: lk(h, [[s - g / 2, WE]]), A: lk((g * h) / 2, [[g * h, FV], [g + 2 * s, UF]]) }, hP2F,
        { bild: gleichsch(g, h, { g, halb: g / 2, s, h: 'h' }), nachweis: [MASS('F', 'C', 'h'), INH(['A', 'B', 'C'], 'A')] }); },
    () => { const [u, v, w] = wahl([[9, 12, 15], [6, 8, 10], [5, 12, 13]]);
      return zl(Z('Ein Beet hat die Form eines rechtwinkligen Dreiecks.', 'Rundherum kommt ein Zaun.', 'Wie lang ist der Zaun?'), u + v + w, [[u + v, SS], [w, SF]], hP2F, { einheit: 'm', bild: rwBild(v, u, [M('C', 'A', v, 'm'), M('B', 'C', u, 'm'), M('A', 'B', '?', 'm')]), nachweis: [UMF(['A', 'B', 'C'])] }); },
  ]);
  const hP2G = H('G', 'Für Umfang und Flächeninhalt brauchst du alle nötigen Strecken. Berechne die fehlende Seite oder die Höhe mit dem Satz des Pythagoras. Rechne erst dann den Umfang oder den Flächeninhalt.',
    ['Rechteck mit Diagonale 10 cm und Seite 6 cm: Die andere Seite ist 8 cm lang. Flächeninhalt: 6 · 8 = 48 cm².', 'Gleichschenkliges Dreieck mit Grundseite 6 cm und Schenkel 5 cm: Die Höhe ist 4 cm. Flächeninhalt: 6 · 4 : 2 = 12 cm².'],
    'Schreibe auf, welche Strecke fehlt. Berechne sie im rechtwinkligen Hilfsdreieck.');
  S(P2, 'G', [
    () => { const [u, v, w] = wahl(TG);
      return zl('Berechne den Umfang des Dreiecks.', u + v + w, [[u + w, SS], [u + w + (Number.isInteger(hyp(u, w)) ? hyp(u, w) : u + w), KA]], hP2G, { einheit: 'cm', bild: rwBild(u, v, [M('C', 'A', u), M('A', 'B', w), M('B', 'C', '?')]), nachweis: [UMF(['A', 'B', 'C'])] }); },
    () => { const [a, b, d] = wahl(RE_G);
      return luecken(Z('Vom Rechteck sind eine Seite und die Diagonale bekannt.', 'Andere Seite: {{b}} cm', 'Flächeninhalt: {{A}} cm²'), { b: lk(b, [[d - a, WE]]), A: lk(a * b, [[a * d, SF], [2 * a + 2 * b, UF], [(a * b) / 2, FV]]) }, hP2G, { bild: rechteck(a, b, { a, d, b: 'b' }), nachweis: [MASS('B', 'C', 'b'), INH(['A', 'B', 'C', 'D'], 'A')] }); },
    () => { const [g, s, h] = wahl(GS_G);
      return luecken(Z('Berechne die Höhe und den Flächeninhalt des gleichschenkligen Dreiecks.', 'Höhe: {{h}} cm', 'Flächeninhalt: {{A}} cm²'), { h: lk(h, [[s - g / 2, WE]]), A: lk((g * h) / 2, [[g * h, FV], [(g * s) / 2, SF]]) }, hP2G, { bild: gleichsch(g, h, { g, s, h: 'h' }), nachweis: [MASS('F', 'C', 'h'), INH(['A', 'B', 'C'], 'A')] }); },
    () => { const [a, b, d] = wahl(RE_G);
      return zl(Z(`Ein Rechteck hat eine ${d} cm lange Diagonale.`, `Eine Seite ist ${b} cm lang.`, 'Berechne den Umfang.'), 2 * a + 2 * b, [[a + b, SS], [a + b + d, SF], [a * b, UF]], hP2G, { einheit: 'cm', nachweis: [WERT(`2 · √(${d}² − ${b}²) + 2 · ${b}`)] }); },
    () => { const [u, v, w] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
      return luecken(Z('Ein Sonnensegel hat die Form eines rechtwinkligen Dreiecks.', `Die beiden kurzen Seiten sind ${u} m und ${v} m lang.`, 'Der Rand bekommt einen Saum.', 'Länge des Saums: {{u}} m', 'Fläche des Segels: {{A}} m²'), { u: lk(u + v + w, [[u + v, SS]]), A: lk((u * v) / 2, [[u * v, FV], [(u * w) / 2, SF]]) }, hP2G,
        { nachweis: [RG(`${u} + ${v} + √(${u}² + ${v}²) = {{u}}`, `${u} · ${v} : 2 = {{A}}`)] }); },
    () => { const [a, c, h, s] = wahl([[9, 6, 4, 5], [10, 4, 8, 10], [12, 7, 12, 13], [14, 8, 8, 10], [11, 3, 6, 10]]);
      return zl(Z('Das Viereck hat zwei rechte Winkel.', 'Berechne seinen Umfang.'), a + c + h + s, [[a + c + h, SS], [a + c + 2 * h, SF], [((a + c) * h) / 2, UF]], hP2G, { einheit: 'cm', bild: trapez(a, c, h, { a, c, d: h }, true), nachweis: [UMF(['A', 'B', 'C', 'D'])] }); },
  ]);
  const hP2M = H('M', 'Bestimme zuerst alle fehlenden Strecken mit einem Hilfsdreieck. Rechne mit den ungerundeten Werten weiter. Umfang: alle Randstrecken addieren. Flächeninhalt: mit der passenden Formel und der Höhe.',
    'Skizziere die Figur mit dem Hilfsdreieck. Runde erst das Endergebnis.');
  // Version 0.119 (Lehrer-Audit 0.116, B15): Beim Drachen ist nur die Schnurlänge gefragt, der Tipp nennt keinen Flächeninhalt.
  const hP2MDrachen = H('M', 'Der Längsstab teilt den Drachen in rechtwinklige Dreiecke. Jedes Schnurstück ist eine Hypotenuse: Die Katheten sind ein Stück des Längsstabs und der halbe Querstab. Addiere alle vier Schnurstücke.',
    'Skizziere den Drachen mit beiden Stäben. Rechne mit den ungerundeten Werten weiter und runde erst das Endergebnis.');
  S(P2, 'M', [
    () => { const u = wahl([4, 5, 6, 7]), v = wahl([3, 5, 7, 8]), x = u + v + hyp(u, v); if (u === v || Number.isInteger(hyp(u, v)) || !klar(x)) return null;
      return zrm(Z('Berechne den Umfang des rechtwinkligen Dreiecks.', ENDE), x, [[u + v, SS], [hyp(u, v), SF], [(u * v) / 2, UF]], hP2M, { einheit: 'cm', bild: rwBild(u, v, [M('C', 'A', u), M('B', 'C', v)]), nachweis: [RU(`${u} + ${v} + √(${u}² + ${v}²)`), UMF(['A', 'B', 'C'])] }); },
    () => { const a = wahl([4, 5, 6, 8, 10]), h = kat(a, a / 2), x = (a * h) / 2; if (!klar(x)) return null;
      return zrm(Z(`Ein gleichseitiges Dreieck hat die Seitenlänge ${a} cm.`, 'Berechne seinen Flächeninhalt.', ENDE), x, [[a * h, FV], [h, SF], [(a * a) / 2, SS]], hP2M, { einheit: 'cm²', bild: gleichsch(a, h, { g: a, s: a }), nachweis: [RU(`${a} · √(${a}² − (${a} : 2)²) : 2`), INH(['A', 'B', 'C'])] }); },
    () => { const [a, c, h] = wahl([[8, 5, 4], [9, 5, 3], [10, 6, 5], [7.5, 4, 3], [12, 7, 4]]), s = hyp(a - c, h), x = a + c + h + s; if (Number.isInteger(s) || !klar(x)) return null;
      return zrm(Z('Das Trapez hat zwei rechte Winkel.', 'Berechne seinen Umfang.', ENDE), x, [[a + c + h, SS], [a + c + 2 * h, SF]], hP2M, { einheit: 'cm', bild: trapez(a, c, h, { a, c, d: h }, true), nachweis: [RU(`${n2t(a)} + ${c} + ${h} + √((${n2t(a)} − ${c})² + ${h}²)`), UMF(['A', 'B', 'C', 'D'])] }); },
    () => { const d = wahl([9, 10, 11, 12, 8]), a = wahl([4, 5, 6, 7]), b = kat(d, a), x = a * b; if (d - a < 2 || Number.isInteger(b) || !klar(x)) return null;
      return zrm(Z(`Ein Rechteck hat eine ${d} cm lange Diagonale. Eine Seite ist ${a} cm lang.`, 'Berechne den Flächeninhalt.', ENDE), x, [[b, SS], [a * d, SF], [(a * b) / 2, FV]], hP2M, { einheit: 'cm²', nachweis: [RU(`${a} · √(${d}² − ${a}²)`)] }); },
    () => { const [l, q, o] = wahl([[100, 60, 30], [90, 60, 30], [80, 50, 20], [120, 80, 40], [100, 70, 25]]), x = 2 * (hyp(o, q / 2) + hyp(l - o, q / 2)); if (!klar(x)) return null;
      return TOL(luecken(Z(`Im Heft: Ein Drachen hat einen ${l} cm langen Längsstab und einen ${q} cm langen Querstab. Der Querstab kreuzt den Längsstab senkrecht, ${o} cm unter der Spitze, und wird von ihm halbiert.`, 'Skizziere den Drachen. Um die vier Stabenden wird eine Schnur gespannt. Berechne ihre Länge.', ENDE, 'Kontrollwert: {{u}} cm'), { u: lr(x, [[hyp(o, q / 2) + hyp(l - o, q / 2), SS], [2 * (hyp(o, q) + hyp(l - o, q)), GG]]) }, hP2MDrachen,
        { nachweis: [RU(`2 · (√(${o}² + (${q} : 2)²) + √((${l} − ${o})² + (${q} : 2)²))`, 'u')] }), ['u']); },
    () => { const [g, s, h, w] = wahl([[6, 5, 4, 4], [8, 5, 3, 5], [12, 10, 8, 6], [10, 13, 12, 7], [6, 5, 4, 7]]);
      return luecken(Z(`Eine Hauswand ist ${g} m breit und bis zur Dachkante ${w} m hoch. Darüber liegt ein Giebel mit ${s} m langen Dachkanten.`, 'Höhe des Giebels: {{h}} m', 'Höhe des Hauses bis zur Spitze: {{H}} m', 'Fläche der ganzen Wand: {{A}} m²'), { h: lk(h, [[s - g / 2, WE]]), H: lk(w + h, [[w + s, SF]]), A: lk(g * w + (g * h) / 2, [[g * w + g * h, FV], [g * w, SS]]) }, hP2M,
        { bild: figur({ punkte: { A: [0, 0], B: [g, 0], C: [g, w], D: [g / 2, w + h], E: [0, w] }, linien: [['A', 'B', {}], ['B', 'C', {}], ['C', 'D', {}], ['D', 'E', {}], ['E', 'A', {}], ['E', 'C', { stil: 'hilfs' }]], masse: [M('A', 'B', g, 'm'), M('B', 'C', w, 'm'), M('C', 'D', s, 'm')], ohneName: ['A', 'B', 'C', 'D', 'E'] }), nachweis: [RG(`${s}² − (${g} : 2)² = {{h}}²`, `${w} + {{h}} = {{H}}`, `${g} · ${w} + ${g} · {{h}} : 2 = {{A}}`), INH(['A', 'B', 'C', 'D', 'E'], 'A')] }); },
  ]);
  const hP2E = H('E', 'Zerlege zusammengesetzte Figuren in Dreiecke und Rechtecke. Fehlende Höhen und Seiten liefert der Satz des Pythagoras. Ist der Flächeninhalt gegeben, rechnest du rückwärts zur Höhe und dann weiter.');
  S(P2, 'E', [
    () => { const e = wahl([8, 10, 12, 14]), f = wahl([5, 7, 9, 11]), x = 4 * hyp(e / 2, f / 2); if (!klar(x)) return null;
      return zrm(Z(`Eine Raute hat die Diagonalen ${e} cm und ${f} cm.`, 'Berechne ihren Umfang.', ENDE), x, [[hyp(e / 2, f / 2), SS], [4 * hyp(e, f), GG], [(e * f) / 2, UF]], hP2E, { einheit: 'cm', nachweis: [RU(`4 · √((${e} : 2)² + (${f} : 2)²)`)] }); },
    () => { const [a, c, s] = wahl([[11, 5, 6], [12, 6, 5], [10, 4, 7], [13, 7, 8], [9, 5, 6]]), h = kat(s, (a - c) / 2), x = ((a + c) / 2) * h; if (!klar(x)) return null;
      return zrm(Z('Berechne den Flächeninhalt des gleichschenkligen Trapezes.', ENDE), x, [[h, SS], [((a + c) / 2) * s, SF], [((a + c) / 2) * (kat(s, a - c) || s), GG]], hP2E, { einheit: 'cm²', bild: trapez(a, c, h, { a, c, s }), nachweis: [RU(`(${a} + ${c}) : 2 · √(${s}² − ((${a} − ${c}) : 2)²)`), INH(['A', 'B', 'C', 'D'])] }); },
    () => { const a = wahl([2, 3, 4, 5, 6]), h = kat(a, a / 2), x = 6 * ((a * h) / 2); if (!klar(x)) return null;
      return zrm(Z(`Ein regelmäßiges Sechseck besteht aus sechs gleichseitigen Dreiecken mit der Seitenlänge ${a} cm.`, 'Berechne den Flächeninhalt des Sechsecks.', ENDE), x, [[(a * h) / 2, SS], [6 * a * h, FV], [6 * a, UF]], hP2E, { einheit: 'cm²', nachweis: [RU(`6 · ${a} · √(${a}² − (${a} : 2)²) : 2`)] }); },
    () => { const [g, s, h] = wahl(GS_G);
      return zl(Z(`Ein gleichschenkliges Dreieck hat den Flächeninhalt ${(g * h) / 2} cm² und die Grundseite ${g} cm.`, 'Berechne die Länge eines Schenkels.'), s, [[h, SS], [Number.isInteger(hyp(g, h)) ? hyp(g, h) : null, GG], [h + g / 2, WE]], hP2E, { einheit: 'cm', nachweis: [WERT(`√((2 · ${(g * h) / 2} : ${g})² + (${g} : 2)²)`)] }); },
    () => { const g = wahl([3.6, 4.2, 4.8, 5.4]), s = wahl([3.5, 4.5, 5.5]), h = kat(s, g / 2), A = (g * h) / 2; if (!(s > g / 2 + 0.8) || !klar(h) || !klar(A)) return null;
      return TOL(luecken(Z(`Im Heft: Ein Sonnensegel hat die Form eines gleichschenkligen Dreiecks mit der Grundseite ${n2t(g)} m und den Schenkeln ${n2t(s)} m.`, 'Skizziere das Segel mit seiner Höhe. Berechne die Höhe und den Flächeninhalt.', ENDE, 'Kontrollwerte: h ≈ {{h}} m, A ≈ {{A}} m²'), { h: lr(h, [[g < s ? kat(s, g) : null, GG]]), A: lr(A, [[g * h, FV], [(g * s) / 2, SF]]) }, hP2E,
        { nachweis: [RU(`√(${n2t(s)}² − (${n2t(g)} : 2)²)`, 'h'), RU(`${n2t(g)} · √(${n2t(s)}² − (${n2t(g)} : 2)²) : 2`, 'A')] }), ['h', 'A']); },
    () => { const [u, v, w] = wahl([[5, 12, 13], [8, 15, 17], [9, 12, 15], [6, 8, 10]]), kk = kind();
      return urteil(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${u} cm und ${v} cm.`, `${kk} rechnet für den Umfang: ${u} + ${v} + ${u + v} = ${2 * (u + v)}`, 'Beurteile.'), 2 * (u + v), u + v + w, WE, [[u + v, SS], [(u * v) / 2, UF]], hP2E, { term: `${u} + ${v} + √(${u}² + ${v}²)` }, 'cm'); },
  ]);

  // ================= V1: Formeln aufstellen =================
  const hV1F = H('F', 'Eine Formel ist der Satz des Pythagoras mit den Buchstaben der Figur. Die Hypotenuse steht allein. Für die Buchstaben setzt du die Zahlen ein.',
    ['Rechteck mit a = 4 cm und b = 3 cm: d² = 4² + 3² = 25. Also ist d = 5 cm.', 'Rechteck mit a = 12 cm und b = 5 cm: d² = 12² + 5² = 169. Also ist d = 13 cm.'],
    'Suche das rechtwinklige Dreieck. Die Seite gegenüber vom rechten Winkel steht in der Formel allein.');
  const reBuch = (a, b) => rechteck(a, b, { a: 'a', b: 'b', d: 'd' });
  const namenlos = (b) => ({ ...b, masse: b.masse.map((m) => ({ ...m, frage: undefined })) });
  S(V1, 'F', [
    () => { const [a, b] = wahl(RE_F);
      return aw('Welche Formel passt zur Diagonale d im Rechteck?', [opt('d² = a² + b²', true), opt('d = a + b', false, WE), opt('d² = a² − b²', false, KA)], hV1F, { bild: namenlos(reBuch(a, b)), nachweis: [FREI('Die Diagonale ist die Hypotenuse im Dreieck ABC')] }); },
    () => { const [a, b, d] = wahl(RE_F);
      return luecken(Z('Für die Diagonale im Rechteck gilt d² = a² + b².', `Setze a = ${a} cm und b = ${b} cm ein.`, 'd² = {{q}}', 'd = {{d}} cm'), { q: lk(d * d, [[2 * a + 2 * b, VD]]), d: lk(d, [[a + b, WE], [d * d, WV]]) }, hV1F, { bild: namenlos(reBuch(a, b)), nachweis: [RG(`${a}² + ${b}² = {{q}}`, '{{d}}² = {{q}}')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return aw(Z('Im Dreieck sind zwei Seiten gleich lang.', 'Sie heißen s.', 'Die halbe Grundseite heißt k.', 'Welche Formel passt zur Höhe h?'), [opt('h² = s² − k²', true), opt('h² = s² + k²', false, KA), opt('h = s − k', false, WE)], hV1F,
        { bild: namenlos(gleichsch(g, h, { halb: 'k', s: 's', h: 'h' })), nachweis: [FREI('Der Schenkel ist die Hypotenuse, die Höhe eine Kathete')] }); },
    () => { const [g, s, h] = wahl(GS_F);
      return luecken(Z('Für die Höhe h im Dreieck gilt h² = s² − k².', `Setze s = ${s} cm und k = ${g / 2} cm ein.`, 'h² = {{q}}', 'h = {{h}} cm'), { q: lk(h * h, [[s * s + (g * g) / 4, KA]]), h: lk(h, [[s - g / 2, WE], [h * h, WV]]) }, hV1F,
        { bild: namenlos(gleichsch(g, h, { halb: 'k', s: 's', h: 'h' })), nachweis: [RG(`${s}² − ${g / 2}² = {{q}}`, '{{h}}² = {{q}}')] }); },
    () => { const [x, y, z] = [[3, 4, 5], [6, 8, 10], [12, 5, 13]];
      return tabelle(Z('Für die Diagonale im Rechteck gilt d² = a² + b².', 'Ergänze die Tabelle.'), ['a in cm', 'b in cm', 'd in cm'], [[x[0], x[1], L('p')], [y[0], y[1], L('q')], [z[0], z[1], L('r')]], { p: lk(x[2], [[7, WE]]), q: lk(y[2], [[14, WE]]), r: lk(z[2], [[17, WE]]) }, hV1F,
        { bild: namenlos(reBuch(4, 3)), nachweis: [RG('3² + 4² = {{p}}²', '6² + 8² = {{q}}²', '12² + 5² = {{r}}²')] }); },
    () => { const [a, h, l] = wahl([[3, 4, 5], [6, 8, 10], [9, 12, 15]]);
      return zl(Z('Eine Leiter mit der Länge s steht im Abstand a an der Wand.', 'Für die Höhe h gilt h² = s² − a².', `Wie groß ist h für s = ${l} m und a = ${a} m?`), h, [[l - a, WE], [h * h, WV]], hV1F,
        { einheit: 'm', bild: namenlos(dreieck(rw(a, h), { recht: 'C', masse: [M('C', 'A', 'a'), M('B', 'C', 'h'), M('A', 'B', 's')], ohneName: ['A', 'B', 'C'] })), nachweis: [WERT(`√(${l}² − ${a}²)`)] }); },
  ]);
  const hV1G = H('G', 'Stelle die Formel mit den Buchstaben der Figur auf: Die Hypotenuse steht allein. Suchst du eine Kathete, stellst du um: Kathete² = Hypotenuse² − andere Kathete².',
    ['Rechteck mit Diagonale d = 10 cm und Seite a = 6 cm: b² = d² − a² = 100 − 36 = 64. Also ist b = 8 cm.', 'Quadrat mit der Seite a = 3 cm: d² = a² + a² = 9 + 9 = 18.'],
    'Schreibe zuerst die Formel mit Buchstaben auf. Setze danach die Zahlen ein.');
  S(V1, 'G', [
    () => { const [a, b] = wahl(RE_G);
      return aw(Z('Im Rechteck sind die Diagonale d und die Seite a bekannt.', 'Welche Formel passt zur Seite b?'), [opt('b² = d² − a²', true), opt('b² = d² + a²', false, KA), opt('b = d − a', false, WE)], hV1G, { bild: namenlos(reBuch(a, b)), nachweis: [FREI('b ist eine Kathete, d die Hypotenuse')] }); },
    () => { const [x, y] = [wahl(RE_G.slice(0, 3)), wahl(RE_G.slice(3))];
      return tabelle(Z('Für die Seite b im Rechteck gilt b² = d² − a².', 'Ergänze die Tabelle.'), ['d in cm', 'a in cm', 'b² in cm²', 'b in cm'], [[x[2], x[0], L('p'), L('q')], [y[2], y[0], L('r'), L('s')]], { p: lk(x[1] * x[1], [[x[2] * x[2] + x[0] * x[0], KA]]), q: lk(x[1], [[x[2] - x[0], WE]]), r: lk(y[1] * y[1], [[y[2] * y[2] + y[0] * y[0], KA]]), s: lk(y[1], [[y[2] - y[0], WE]]) }, hV1G,
        { nachweis: [RG(`${x[2]}² − ${x[0]}² = {{p}}`, '{{q}}² = {{p}}', `${y[2]}² − ${y[0]}² = {{r}}`, '{{s}}² = {{r}}')] }); },
    () => zuordnen('Ordne jeder Strecke ihre Formel zu.', [['Diagonale d im Rechteck mit den Seiten a und b', 'd² = a² + b²'], ['Diagonale d im Quadrat mit der Seite a', 'd² = a² + a²'], ['Höhe h im gleichschenkligen Dreieck mit Schenkel s und halber Grundseite k', 'h² = s² − k²']], hV1G, { nachweis: [PAARE, FREI('Hypotenuse und Katheten in jeder Figur')] }),
    () => { const a = wahl([3, 4, 5, 6, 7, 10]);
      return zl(Z('Im Quadrat gilt für die Diagonale d² = a² + a².', `Wie groß ist d² für a = ${a} cm?`), 2 * a * a, [[4 * a, VD], [a * a, SS], [2 * a, WE]], hV1G, { einheit: 'cm²', bild: namenlos(rechteck(a, a, { a: 'a', d: 'd' })), nachweis: [WERT(`${a}² + ${a}²`)] }); },
    () => { const [l, b, d] = wahl([[12, 9, 15], [8, 6, 10], [12, 5, 13], [16, 12, 20]]);
      return luecken(Z('Ein rechteckiger Platz hat die Länge a und die Breite b.', 'Für den Weg d quer über den Platz gilt: d² = a² + b²', `Für a = ${l} m und b = ${b} m ist d = {{d}} m.`, 'Der Weg am Rand entlang ist {{r}} m lang.'), { d: lk(d, [[l + b, WE]]), r: lk(l + b, [[2 * l + 2 * b, SF]]) }, hV1G,
        { bild: namenlos(rechteck(l, b, { a: 'a', b: 'b', d: 'd' })), nachweis: [RG(`${l}² + ${b}² = {{d}}²`, `${l} + ${b} = {{r}}`)] }); },
    () => { const [g, s, h] = wahl([[12, 10, 8], [16, 10, 6], [10, 13, 12], [16, 17, 15]]), kk = kind();
      return aw(Z(`Im gleichschenkligen Dreieck ist s = ${s} cm und die ganze Grundseite ${g} cm lang.`, `${kk} setzt in h² = s² − k² ein: h² = ${s}² − ${g}²`, 'Beurteile.'),
        [opt(`Falsch. k ist die halbe Grundseite. Richtig ist h² = ${s}² − ${g / 2}² = ${h * h}, also h = ${h} cm.`, true), opt('Richtig. Die Grundseite wird ganz eingesetzt.', false, GG), opt(`Falsch. Richtig ist h = ${s} − ${g / 2} = ${s - g / 2} cm.`, false, WE)], hV1G,
        { bild: namenlos(gleichsch(g, h, { halb: 'k', s: 's', h: 'h' })), nachweis: [RG(`${s}² − ${g / 2}² = ${h * h}`, `${h}² = ${h * h}`)] }); },
  ]);
  const hV1M = H('M', 'Zwei Formeln aus dem Satz des Pythagoras: Im Quadrat mit der Seite a ist die Diagonale d = a · √2. Im gleichseitigen Dreieck mit der Seite a ist die Höhe h = (a : 2) · √3.',
    'Wähle die passende Formel und setze die Seitenlänge für die Variable ein.');
  S(V1, 'M', [
    () => { const a = wahl([3, 4, 6, 7, 8, 9, 11, 12]);
      return zr(Z('Im Quadrat gilt d = a · √2.', `Berechne die Diagonale für a = ${a} cm.`, RUNDE), a * Math.SQRT2, [[2 * a, WE], [2 * a * a, WV]], hV1M, { einheit: 'cm', bild: namenlos(rechteck(a, a, { a: 'a', d: 'd' })), nachweis: [RU(`${a} · √2`)] }); },
    () => { const a = wahl([4, 5, 6, 7, 8, 10, 12]);
      return zr(Z('Im gleichseitigen Dreieck gilt h = (a : 2) · √3.', `Berechne die Höhe für a = ${a} cm.`, RUNDE), (a / 2) * Math.sqrt(3), [[a * Math.sqrt(3), GG], [a / 2, SS]], hV1M, { einheit: 'cm', bild: namenlos(gleichsch(a, (a / 2) * Math.sqrt(3), { g: 'a', s: 'a', h: 'h' })), nachweis: [RU(`(${a} : 2) · √3`)] }); },
    () => aw(Z('Im Quadrat mit der Seite a gilt d² = a² + a² = 2 · a².', 'Welche Formel folgt daraus für die Diagonale d?'), [opt('d = a · √2', true), opt('d = 2 · a', false, WE), opt('d = a² · √2', false, WV), opt('d = a + √2', false, null)], hV1M, { nachweis: [RG('√(2 · 5²) = 5 · √2')] }),
    () => { const d = wahl([5, 6, 8, 9, 10, 12]), x = d / Math.SQRT2; if (!klar(x)) return null;
      return zr(Z('Im Quadrat gilt d = a · √2.', `Die Diagonale ist ${d} cm lang. Berechne die Seitenlänge a.`, RUNDE), x, [[d * Math.SQRT2, KA], [d / 2, WE]], hV1M, { einheit: 'cm', nachweis: [RU(`${d} : √2`)] }); },
    () => { const a = wahl([5, 6, 7, 8, 9]), x = (a / 2) * Math.sqrt(3); if (!klar(x)) return null;
      return TR(luecken(Z('Im Heft: Leite die Formel h = (a : 2) · √3 für die Höhe im gleichseitigen Dreieck her. Beginne mit h² = a² − (a : 2)².', `Zeichne dann ein gleichseitiges Dreieck mit a = ${a} cm und miss die Höhe.`, `Kontrollwert: h ≈ {{h}} cm (${gerundet})`), { h: lr(x, [[a * Math.sqrt(3), GG], [a / 2, SS]]) }, hV1M, { nachweis: [RU(`(${a} : 2) · √3`, 'h')] })); },
    () => aw(Z('Ein gleichseitiges Dreieck hat die Seite a und die Höhe h = (a : 2) · √3.', 'Welche Formel gilt für seinen Flächeninhalt A?'), [opt('A = (a² : 4) · √3', true), opt('A = (a² : 2) · √3', false, FV), opt('A = (a : 2) · √3', false, SF), opt('A = 3 · a', false, UF)], hV1M, { nachweis: [RG('4 · (4 : 2) · √3 : 2 = (4² : 4) · √3')] }),
  ]);
  const hV1E = H('E', 'In Abhängigkeit von e heißt: Das Ergebnis ist ein Term mit e. Rechne mit e wie mit einer Zahl: (3e)² = 9e². Ziehe die Wurzel so weit wie möglich: √(25e²) = 5e und √(2e²) = e√2.');
  const E1 = 'Die Variable e steht für eine positive Zahl.';
  S(V1, 'E', [
    () => { const [u, v, w] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
      return wterm(Z(`Ein rechtwinkliges Dreieck hat die Katheten ${u}e und ${v}e.`, E1, 'Gib die Länge der Hypotenuse in Abhängigkeit von e an.'), `${w}e`, [[`${u + v}e`, WE], [`${w * w}e`, WV]], hV1E, { variablen: ['e'], nachweis: [RG(`√(${u}² + ${v}²) = ${w}`), FREI(`√((${u}e)² + (${v}e)²) = ${w}e`)] }); },
    () => { const k = wahl([1, 2, 3, 5]), t = k === 1 ? 'e' : `${k}e`;
      return wterm(Z(`Ein Quadrat hat die Seitenlänge ${t}.`, E1, 'Gib die Länge der Diagonale in Abhängigkeit von e an.'), `${t}√2`, [[`${2 * k}e`, WE], [`${2 * k * k}e`, WV]], hV1E, { variablen: ['e'], nachweis: [RG(`√(${k}² + ${k}²) = ${k} · √2`), FREI(`√(2 · (${t})²) = ${t}√2`)] }); },
    () => { const [p, q, r] = wahl([[1, 2, 5], [1, 3, 10], [2, 3, 13], [1, 4, 17], [2, 5, 29]]), s = (k) => (k === 1 ? 'e' : `${k}e`);
      return wterm(Z(`Ein Rechteck hat die Seitenlängen ${s(p)} und ${s(q)}.`, E1, 'Gib die Länge der Diagonale in Abhängigkeit von e an.'), `e√${r}`, [[`${p + q}e`, WE], [`${r}e`, WV]], hV1E, { variablen: ['e'], bild: namenlos(rechteck(q, p, { a: s(q), b: s(p), d: 'd' })), nachweis: [RG(`${p}² + ${q}² = ${r}`), FREI(`√((${s(p)})² + (${s(q)})²) = e√${r}`)] }); },
    () => { const k = wahl([1, 2, 3, 4]), t = `${2 * k}e`;
      return wterm(Z(`Ein gleichseitiges Dreieck hat die Seitenlänge ${t}.`, E1, 'Gib die Höhe in Abhängigkeit von e an.'), `${k === 1 ? '' : k}e√3`, [[`${2 * k}e√3`, GG], [`${k}e`, SS]], hV1E, { variablen: ['e'], bild: namenlos(gleichsch(2, Math.sqrt(3), { g: t, s: t, h: 'h' })), nachweis: [RG(`√((2 · ${k})² − ${k}²) = ${k} · √3`), FREI(`√((${t})² − (${k}e)²) = ${k}e√3`)] }); },
    () => { const e = wahl([3, 4, 5, 6, 8]), x = e * Math.sqrt(3); if (!klar(x)) return null;
      return TOL(luecken(Z('Im Heft: Ein Würfel hat die Kantenlänge e. Stelle Formeln für die Diagonale einer Fläche und für die Raumdiagonale auf.', `Prüfe deine Formeln für e = ${e} cm.`, ENDE, 'Kontrollwerte: Diagonale der Fläche ≈ {{f}} cm, Raumdiagonale ≈ {{r}} cm'), { f: lr(e * Math.SQRT2, [[2 * e, WE]]), r: lr(x, [[3 * e, WE]]) }, hV1E, { nachweis: [RU(`${e} · √2`, 'f'), RU(`${e} · √3`, 'r')] }), ['f', 'r']); },
    () => aw(Z('Ein gleichseitiges Dreieck hat die Seitenlänge 2e.', 'Welcher Term gibt seinen Flächeninhalt an?'), [opt('e² · √3', true), opt('2e² · √3', false, FV), opt('e · √3', false, SF), opt('4e²', false, null), opt('6e', false, UF)], hV1E, { nachweis: [RG('2 · √3 : 2 = √3'), FREI('A = 2e · e√3 : 2 = e² · √3')] }),
  ]);
}
