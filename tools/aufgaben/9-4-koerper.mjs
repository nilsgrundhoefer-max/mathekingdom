// Aufgaben zu 9.4.4 „Satz des Pythagoras in Körpern“ (K1, K2) nach ADR 0081.
// K1: Diagonalen im Würfel und Quader. F rechnet die Flächendiagonale im farbigen Dreieck, G die Strecke quer durch den Quader gelenkt in
// zwei Schritten (3-4-12: erst 5, dann 13), M die Raumdiagonale frei, E Raumdiagonale genau, Kantenmittelpunkte und das Dreieck im Würfel.
// K2: Strecken in der quadratischen Pyramide und Sachaufgaben. F und G rechnen im eingezeichneten Dreieck aus Höhe, halber Grundkante und
// der Strecke s auf der Seitenfläche; das Wort Seitenhöhe kommt ab M, die Seitenkante auf E. Kein Kegel, kein Volumen.
// F und G: pythagoreische Zahlen, kein Taschenrechner. M und E: Taschenrechner, eine Stelle nach dem Komma.

import { S, H, Z, wahl, kind, luecken, lk, zl, opt, n2t, L1, aw, urteil,
  WE, HY, KA, VD, WV, GG, FD, SS, SF, FV, TRIPEL_KOMMA, hyp, kat, r1, klar, RUNDE, ENDE, TR, TOL, fern, RG, WERT, RU, KOE, FREI,
  quader, pyramide, KS, KM, zr, zrm, lr } from './9-4-gemeinsam.mjs';
import { wterm } from './9-1-gemeinsam.mjs';

const K1 = '9.4.4-K1', K2 = '9.4.4-K2';
const ganz = (x) => (Number.isInteger(x) ? x : null);
const GERUNDET = 'Beurteile. Die Antworten sind auf eine Stelle nach dem Komma gerundet.';
// Quader mit dem farbigen Dreieck in einer Fläche: [Anfang der Diagonale, Ecke mit dem rechten Winkel, Ende der Diagonale, dritte Kante].
const FL = { vorne: ['B', 'A', 'E', ['B', 'C']], boden: ['A', 'B', 'C', ['C', 'G']], rechts: ['B', 'C', 'G', ['A', 'B']] };
// m: { k1, k2, d, k3 } Zahl, Text (gesucht) oder nichts. k1 und k2 sind die Katheten, k3 ist die dritte Kante.
function qFl(a, b, c, wo, m = {}, e = 'cm') {
  const [p, q, r, dritte] = FL[wo];
  return quader(a, b, c, { dreiecke: [[p, q, r]], strecken: [KS(p, r, m.d ?? null, e, wo === 'vorne' ? { seite: -1 } : {})], rechte: [{ s: q, a: p, b: r }],
    masse: [m.k1 != null && KM(p, q, m.k1, e), m.k2 != null && KM(q, r, m.k2, e), m.k3 != null && KM(dritte[0], dritte[1], m.k3, e)].filter(Boolean) });
}
// Quader mit dem Dreieck ACG: Diagonale im Boden, Höhe und die Strecke quer durch den Körper.
const qRaum = (a, b, c, m = {}, e = 'cm') => quader(a, b, c, { dreiecke: [['A', 'C', 'G']], strecken: [KS('A', 'C', m.f ?? null, e, { stil: 'hilfs' }), KS('A', 'G', m.d ?? null, e)],
  rechte: [{ s: 'C', a: 'A', b: 'G' }], masse: [KM('A', 'B', a, e), KM('B', 'C', b, e), KM('C', 'G', c, e)] });
// Quadratische Pyramide mit dem Dreieck aus halber Grundkante MN, Höhe MS und der Strecke NS auf der Seitenfläche. m: { a, k, h, s }.
const pyr = (a, h, m = {}, e = 'cm') => pyramide(a, h, { hilfspunkte: { M: ['A', 'C'], N: ['B', 'C'] }, hilfsnamen: { M: 200, N: 0 }, dreiecke: [['M', 'N', 'S']],
  strecken: [KS('M', 'N', m.k ?? null, e, { stil: 'hilfs', seite: -1 }), KS('M', 'S', m.h ?? null, e, { stil: 'hilfs' }), KS('N', 'S', m.s ?? null, e)],
  rechte: [{ s: 'M', a: 'N', b: 'S' }], masse: m.a != null ? [KM('A', 'B', m.a, e)] : [] });
// Dasselbe mit dem Dreieck aus halber Diagonale MC, Höhe MS und der Seitenkante CS.
const pyrKante = (a, h, m = {}, e = 'cm') => pyramide(a, h, { hilfspunkte: { M: ['A', 'C'] }, hilfsnamen: { M: 200 }, dreiecke: [['M', 'C', 'S']],
  strecken: [KS('M', 'C', null, e, { stil: 'hilfs' }), KS('M', 'S', m.h ?? null, e, { stil: 'hilfs' }), KS('C', 'S', m.s ?? null, e)],
  rechte: [{ s: 'M', a: 'C', b: 'S' }], masse: m.a != null ? [KM('A', 'B', m.a, e)] : [] });

// Flächen [lange Kante, kurze Kante, Diagonale].
const FL_F = [[4, 3, 5], [8, 6, 10], [12, 5, 13], [12, 9, 15]], FL_G = [...FL_F, [15, 8, 17], [16, 12, 20]];
// Quader [a, b, c, Diagonale im Boden, Strecke quer durch den Körper].
const QUADER = [[3, 4, 12, 5, 13], [4, 3, 12, 5, 13], [12, 9, 8, 15, 17], [12, 16, 15, 20, 25], [9, 12, 20, 15, 25]];
// Pyramiden [Grundkante, Höhe, Strecke auf der Seitenfläche].
// Mit Maßen an allen drei Seiten des Hilfsdreiecks bleibt nur bei Höhe : Grundkante = 2 : 3 genug Platz im Bild.
const PY_F = [[6, 4, 5], [12, 8, 10], [18, 12, 15], [24, 16, 20]], PY_G = [...PY_F, [30, 20, 25]], PY_AH = [...PY_F, [10, 12, 13], [16, 15, 17]];

export function koerper9() {
  // ================= K1: Diagonalen in Würfel und Quader =================
  const hK1F = H('F', 'Die Flächendiagonale teilt eine Fläche des Quaders in zwei rechtwinklige Dreiecke. Die Flächendiagonale ist die Hypotenuse, zwei Kanten sind die Katheten.',
    ['Fläche mit 4 cm und 3 cm: 16 + 9 = 25. Die Flächendiagonale ist 5 cm lang.', 'Fläche mit 12 cm und 5 cm: 144 + 25 = 169. Die Flächendiagonale ist 13 cm lang.'],
    'Sieh dir das farbige Dreieck an. Welche zwei Kanten bilden den rechten Winkel?');
  S(K1, 'F', [
    () => { const [a, c, d] = wahl(FL_F), b = wahl([3, 4, 5]);
      return zl('Wie lang ist die Flächendiagonale d?', d, [[a + c, WE], [d * d, WV]], hK1F, { einheit: 'cm', bild: qFl(a, b, c, 'vorne', { k1: a, k2: c, d: 'd' }), nachweis: [KOE('B', 'E')] }); },
    () => { const [a, b, d] = wahl(FL_F), c = wahl([3, 4, 5]);
      return luecken(Z('Das farbige Dreieck liegt im Boden des Quaders.', `d² = ${a}² + ${b}²`, 'd² = {{q}}', 'd = {{d}} cm'), { q: lk(d * d, [[2 * a + 2 * b, VD]]), d: lk(d, [[a + b, WE], [d * d, WV]]) }, hK1F,
        { bild: qFl(a, b, c, 'boden', { k1: a, k2: b, d: 'd' }), nachweis: [RG(`${a}² + ${b}² = {{q}}`, '{{d}}² = {{q}}'), KOE('A', 'C', 'd')] }); },
    () => { const [a, c] = wahl(FL_F), b = wahl([4, 6, 7].filter((x) => x !== c && x !== a));
      return aw('Welche Rechnung passt zur Flächendiagonale d?', [opt(`d² = ${a}² + ${c}²`, true), opt(`d = ${a} + ${c}`, false, WE), opt(`d² = ${a}² + ${b}²`, false, FV)], hK1F,
        { bild: qFl(a, b, c, 'vorne', { k1: a, k2: c, k3: b, d: 'd' }), nachweis: [FREI('Im farbigen Dreieck ABE sind die Kanten AB und AE die Katheten')] }); },
    () => { const [b, c, d] = wahl([[4, 3, 5], [8, 6, 10], [6, 8, 10], [12, 5, 13]]), a = wahl([6, 8, 10]);
      return zl(Z('Das farbige Dreieck liegt in der rechten Fläche.', 'Wie lang ist die Flächendiagonale d?'), d, [[b + c, WE], [d * d, WV]], hK1F, { einheit: 'cm', bild: qFl(a, b, c, 'rechts', { k1: b, k2: c, d: 'd' }), nachweis: [KOE('B', 'G')] }); },
    () => { const [a, c, d] = wahl(FL_F), b = wahl([3, 4, 5]);
      return zl(Z('Die Flächendiagonale und eine Kante sind bekannt.', 'Wie hoch ist der Quader?'), c, [[d - a, WE], [ganz(hyp(d, a)), KA]], hK1F, { einheit: 'cm', bild: qFl(a, b, c, 'vorne', { k1: a, k2: '?', d }), nachweis: [KOE('A', 'E')] }); },
    () => { const [a, c, d] = wahl(FL_F), b = wahl([3, 4, 5]);
      return zl(Z(`Eine Kiste ist ${a} dm lang und ${c} dm hoch.`, 'Vorne klebt ein Band von Ecke zu Ecke.', 'Wie lang ist das Band?'), d, [[a + c, WE], [d * d, WV]], hK1F, { einheit: 'dm', bild: qFl(a, b, c, 'vorne', { k1: a, k2: c, d: '?' }, 'dm'), nachweis: [KOE('B', 'E')] }); },
  ]);
  const hK1G = H('G', 'Für die Strecke von A nach G rechnest du zweimal. Erst im Boden: Die Strecke von A nach C ist die Hypotenuse. Dann im farbigen Dreieck: Jetzt ist die Strecke von A nach C eine Kathete.',
    ['Quader mit 3 cm, 4 cm und 12 cm: Im Boden ist 9 + 16 = 25, also 5 cm. Dann 25 + 144 = 169, also 13 cm.'],
    'Rechne zuerst die Strecke von A nach C im Boden aus.');
  S(K1, 'G', [
    () => { const [a, c, d] = wahl(FL_G), b = wahl([3, 4, 5]);
      return zl(Z(`Die Flächendiagonale ist ${d} cm lang.`, 'Berechne die Länge der Kante a.'), a, [[d - c, WE], [ganz(hyp(d, c)), KA]], hK1G, { einheit: 'cm', bild: qFl(a, b, c, 'vorne', { k1: 'a', k2: c, d }), nachweis: [KOE('A', 'B')] }); },
    () => { const [a, b, c, f, r] = wahl(QUADER);
      return luecken(Z('Die Strecke von A nach G geht quer durch den Quader.', `Im Boden: ${a}² + ${b}² = {{q}}`, 'Strecke von A nach C: {{f}} cm', `Im farbigen Dreieck: AC² + ${c}² = {{p}}`, 'Strecke von A nach G: {{r}} cm'),
        { q: lk(f * f, [[2 * a + 2 * b, VD]]), f: lk(f, [[a + b, WE], [f * f, WV]]), p: lk(r * r, [[f + c * c, WV]]), r: lk(r, [[f + c, WE], [r * r, WV]]) }, hK1G,
        { bild: qRaum(a, b, c), nachweis: [RG(`${a}² + ${b}² = {{q}}`, '{{f}}² = {{q}}', `{{f}}² + ${c}² = {{p}}`, '{{r}}² = {{p}}'), KOE('A', 'G', 'r')] }); },
    () => { const [a, b, c, f, r] = wahl(QUADER);
      return zl(Z('Berechne die Länge der Strecke von A nach G.', 'Rechne zuerst die Strecke von A nach C aus.'), r, [[f, FD], [a + b + c, WE], [f + c, WE]], hK1G, { einheit: 'cm', bild: qRaum(a, b, c), nachweis: [KOE('A', 'G')] }); },
    () => { const [b, a, d] = wahl(TRIPEL_KOMMA.filter(([u, v]) => v / u < 2.5));
      return zl('Wie lang ist die Flächendiagonale d im Boden?', L1(d), [[a + b, WE]], hK1G, { einheit: 'cm', bild: qFl(a, b, 3, 'boden', { k1: a, k2: b, d: 'd' }), nachweis: [KOE('A', 'C')] }); },
    () => { const [a, b, c, f, r] = wahl(QUADER);
      return luecken(Z(`Eine Kiste ist ${a} dm lang, ${b} dm breit und ${c} dm hoch.`, 'Ein Stab reicht von der Ecke A bis zur Ecke G.', 'Diagonale im Boden: {{f}} dm', 'Länge des Stabs: {{r}} dm'),
        { f: lk(f, [[a + b, WE]]), r: lk(r, [[f + c, WE], [a + b + c, WE]]) }, hK1G, { bild: qRaum(a, b, c, {}, 'dm'), nachweis: [KOE('A', 'C', 'f'), KOE('A', 'G', 'r')] }); },
    () => { const [a, b, c, f, r] = wahl(QUADER), kk = kind();
      return aw(Z(`${kk} rechnet für die Strecke von A nach G:`, `${a}² + ${b}² = ${f * f}, also ${f} cm.`, 'Beurteile.'),
        [opt(`Falsch. Das ist erst die Strecke von A nach C. Mit der Höhe sind es ${r} cm.`, true), opt('Richtig. Die Rechnung ist fertig.', false, FD), opt(`Falsch. Richtig ist ${a} + ${b} + ${c} = ${a + b + c} cm.`, false, WE)], hK1G,
        { bild: qRaum(a, b, c), nachweis: [RG(`${f}² + ${c}² = ${r}²`)] }); },
  ]);
  const hK1M = H('M', 'Die Flächendiagonale liegt in einer Fläche, die Raumdiagonale geht quer durch den Körper. Für die Raumdiagonale rechnest du zweimal: erst die Diagonale im Boden, dann das Dreieck mit der Höhe. Kurz: d² = a² + b² + c².',
    'Skizziere das Hilfsdreieck flach. Bei der Raumdiagonale sind die Katheten die Diagonale im Boden und die Höhe.');
  S(K1, 'M', [
    () => { const a = wahl([3, 4, 5, 6, 7, 8]);
      return zr(Z(`Ein Würfel hat die Kantenlänge ${a} cm.`, 'Berechne die Länge einer Flächendiagonale.', RUNDE), a * Math.SQRT2, [[2 * a, WE], [a * Math.sqrt(3), FD]], hK1M,
        { einheit: 'cm', bild: qFl(a, a, a, 'vorne', { k1: a, k2: a, d: 'd' }), nachweis: [RU(`√(${a}² + ${a}²)`), KOE('B', 'E')] }); },
    () => { const a = wahl([6, 7, 8, 9]), b = wahl([3, 4, 5]), c = wahl([2, 3, 4, 5]), x = hyp(hyp(a, b), c); if (!klar(x)) return null;
      return zrm(Z('Berechne die Raumdiagonale d des Quaders.', ENDE), x, [[hyp(a, b), FD], [a + b + c, WE]], hK1M, { einheit: 'cm', bild: qRaum(a, b, c, { d: 'd' }), nachweis: [RU(`√(${a}² + ${b}² + ${c}²)`), KOE('A', 'G')] }); },
    () => { const a = wahl([4, 5, 6, 7, 8, 9]), x = a * Math.sqrt(3); if (!klar(x)) return null;
      return zrm(Z(`Ein Würfel hat die Kantenlänge ${a} cm.`, 'Berechne die Raumdiagonale.', ENDE), x, [[a * Math.SQRT2, FD], [3 * a, WE]], hK1M, { einheit: 'cm', nachweis: [RU(`√(${a}² + ${a}² + ${a}²)`)] }); },
    () => { const a = wahl([6.5, 7.2, 8.4]), b = wahl([4, 5]), c = wahl([3, 4, 5]);
      return zr(Z(`Ein Quader ist ${n2t(a)} cm lang, ${b} cm breit und ${c} cm hoch.`, 'Berechne die Flächendiagonale der vorderen Fläche.', RUNDE), hyp(a, c), [[hyp(a, b), FV], [a + c, WE]], hK1M,
        { einheit: 'cm', bild: qFl(a, b, c, 'vorne', { k1: a, k2: c, k3: b, d: 'd' }), nachweis: [RU(`√(${n2t(a)}² + ${c}²)`), KOE('B', 'E')] }); },
    () => { const [a, b, c] = wahl([[6, 4, 3], [7, 4, 3], [6, 5, 4], [8, 4, 3]]), x = hyp(hyp(a, b), c); if (!klar(x)) return null;
      return TOL(luecken(Z(`Im Heft: Zeichne das Schrägbild eines Quaders mit a = ${a} cm, b = ${b} cm und c = ${c} cm.`, 'Zeichne die Raumdiagonale und ihr Hilfsdreieck ein. Berechne die Raumdiagonale.', ENDE, 'Kontrollwert: d ≈ {{d}} cm'),
        { d: lr(x, [[hyp(a, b), FD], [a + b + c, WE]]) }, hK1M, { nachweis: [RU(`√(${a}² + ${b}² + ${c}²)`, 'd')] }), ['d']); },
    () => { const [a, b, c] = wahl([[80, 60, 50], [100, 60, 40], [90, 70, 40], [120, 50, 40]]), f = hyp(a, b), x = hyp(f, c), l = Math.round((f + x) / 2); if (l <= f + 1 || l >= x - 1) return null;
      return TR(aw(Z(`Eine Kiste ist innen ${a} cm lang, ${b} cm breit und ${c} cm hoch.`, `Passt ein ${l} cm langer gerader Stab hinein?`, 'Die Längen sind auf eine Stelle nach dem Komma gerundet.'),
        [opt(`Ja. Die Raumdiagonale ist ${n2t(r1(x))} cm lang.`, true), opt(`Nein. Die längste Strecke ist die Diagonale im Boden mit ${n2t(r1(f))} cm.`, false, FD), opt(`Nein. Die längste Kante ist nur ${a} cm lang.`, false, SF)], hK1M,
        { nachweis: [RG(`√(${a}² + ${b}² + ${c}²) ≈ ${n2t(r1(x))}`)] })); },
  ]);
  const hK1E = H('E', 'Suche das rechtwinklige Dreieck im Körper und zeichne es flach. Bei Mittelpunkten von Kanten sind die Katheten halbe Kanten oder Strecken in einer Fläche. Genaue Ergebnisse bleiben als Wurzel stehen: Im Würfel mit der Kante a ist die Raumdiagonale a√3.');
  S(K1, 'E', [
    () => { const a = wahl([2, 3, 4, 5, 6, 7]);
      return wterm(Z(`Ein Würfel hat die Kantenlänge ${a} cm.`, 'Gib die Länge der Raumdiagonale in cm genau an.'), `${a}√3`, [[`${a}√2`, FD], [String(3 * a), WE]], hK1E, { nachweis: [WERT(`√(${a}² + ${a}² + ${a}²)`)] }); },
    () => { const d = wahl([11, 12, 13, 14]), a = wahl([6, 7, 8]), b = wahl([4, 5, 6]), q = d * d - a * a - b * b, x = Math.sqrt(q); if (q < 9 || !klar(x) || Number.isInteger(x)) return null;
      return zrm(Z(`Ein Quader ist ${a} cm lang und ${b} cm breit. Seine Raumdiagonale ist ${d} cm lang.`, 'Berechne die Höhe des Quaders.', ENDE), x, [[kat(d, a), SS], [hyp(hyp(a, b), d), KA]], hK1E, { einheit: 'cm', nachweis: [RU(`√(${d}² − ${a}² − ${b}²)`)] }); },
    () => { const a = wahl([4, 5, 6, 7, 8]), x = 3 * a * Math.SQRT2; if (!klar(x)) return null;
      return zrm(Z(`Im Würfel mit der Kantenlänge ${a} cm bilden die Ecken A, C und F ein Dreieck.`, 'Berechne den Umfang dieses Dreiecks.', ENDE), x, [[3 * a, FV], [a * Math.SQRT2, SF], [2 * a * Math.SQRT2 + a, SS]], hK1E,
        { einheit: 'cm', bild: quader(a, a, a, { dreiecke: [['A', 'C', 'F']], strecken: [KS('A', 'C'), KS('C', 'F'), KS('A', 'F')], masse: [KM('A', 'B', a)] }), nachweis: [RU(`3 · √(${a}² + ${a}²)`)] }); },
    () => { const a = wahl([8, 10, 12]), b = wahl([4, 6]), c = wahl([4, 6, 8]), x = hyp(hyp(a / 2, b), c / 2); if (!klar(x)) return null;
      return zrm(Z('M ist der Mittelpunkt der Kante AB, N der Mittelpunkt der Kante CG.', 'Berechne die Länge der Strecke MN.', ENDE), x, [[hyp(hyp(a, b), c), SS], [hyp(a / 2, b), FD]], hK1E,
        { einheit: 'cm', bild: quader(a, b, c, { hilfspunkte: { M: ['A', 'B'], N: ['C', 'G'] }, hilfsnamen: { M: 90, N: 0 }, strecken: [KS('M', 'N')], masse: [KM('A', 'B', a), KM('B', 'C', b), KM('A', 'E', c)] }),
          nachweis: [RU(`√((${a} : 2)² + ${b}² + (${c} : 2)²)`), KOE('M', 'N')] }); },
    () => { const [a, b, c] = wahl([[8, 6, 5], [9, 6, 4], [10, 7, 5], [12, 5, 4]]), f = hyp(a, b), x = hyp(f, c); if (!klar(x) || !klar(f)) return null;
      return TOL(luecken(Z(`Im Heft: Ein Quader hat die Kanten a = ${a} cm, b = ${b} cm und c = ${c} cm.`, 'Berechne die drei verschiedenen Flächendiagonalen und die Raumdiagonale. Begründe: Die Raumdiagonale ist länger als jede Flächendiagonale.', ENDE, 'Kontrollwerte: längste Flächendiagonale ≈ {{f}} cm, Raumdiagonale ≈ {{r}} cm'),
        { f: lr(f, [[hyp(a, c), SF], [a + b, WE]]), r: lr(x, [[a + b + c, WE]]) }, hK1E, { nachweis: [RU(`√(${a}² + ${b}²)`, 'f'), RU(`√(${a}² + ${b}² + ${c}²)`, 'r')] }), ['f', 'r']); },
    () => { const a = wahl([4, 5, 6, 7, 8]), f = a * Math.SQRT2, x = a * Math.sqrt(3), kk = kind(); if (!klar(x) || !klar(f)) return null;
      return TR(urteil(Z(`Ein Würfel hat die Kantenlänge ${a} cm.`, `${kk} rechnet für die Raumdiagonale: √(${a}² + ${a}²) ≈ ${n2t(r1(f))}`, GERUNDET), r1(f), r1(x), FD, [[3 * a, WE], [fern(2 * a, r1(x)), VD]], hK1E,
        { term: `√(${a}² + ${a}² + ${a}²)` }, 'cm')); },
  ]);

  // ================= K2: Strecken in der Pyramide, Sachaufgaben =================
  const hK2F = H('F', 'Im Körper steckt ein rechtwinkliges Dreieck. Es ist farbig. Die Seite gegenüber vom rechten Winkel ist die Hypotenuse.',
    ['Katheten 3 cm und 4 cm: 9 + 16 = 25. Die Hypotenuse ist 5 cm lang.', 'Hypotenuse 13 cm, Kathete 5 cm: 169 − 25 = 144. Die andere Kathete ist 12 cm lang.'],
    'Suche den rechten Winkel im farbigen Dreieck. Welche Seite liegt gegenüber?');
  S(K2, 'F', [
    () => { const [a, h, s] = wahl(PY_F), k = a / 2;
      return zl(Z('Im Bild siehst du eine Pyramide.', 'Das farbige Dreieck ist rechtwinklig.', 'Wie lang ist die Strecke s?'), s, [[k + h, WE], [s * s, WV]], hK2F, { einheit: 'cm', bild: pyr(a, h, { k, h, s: 's' }), nachweis: [KOE('N', 'S')] }); },
    () => { const [a, h, s] = wahl(PY_F), k = a / 2;
      return luecken(Z('Berechne die Strecke s in der Pyramide.', `s² = ${k}² + ${h}²`, 's² = {{q}}', 's = {{s}} cm'), { q: lk(s * s, [[2 * k + 2 * h, VD]]), s: lk(s, [[k + h, WE], [s * s, WV]]) }, hK2F,
        { bild: pyr(a, h, { k, h, s: 's' }), nachweis: [RG(`${k}² + ${h}² = {{q}}`, '{{s}}² = {{q}}'), KOE('N', 'S', 's')] }); },
    () => { const [a, h] = wahl(PY_F);
      return aw(Z('Das farbige Dreieck in der Pyramide ist rechtwinklig.', 'Welche Seite ist die Hypotenuse?'), [opt('die Strecke von N nach S', true), opt('die Strecke von M nach S', false, HY), opt('die Strecke von M nach N', false, HY)], hK2F,
        { bild: pyr(a, h), nachweis: [FREI('Der rechte Winkel liegt bei M, gegenüber liegt die Strecke NS')] }); },
    () => { const [a, h, s] = wahl([[6, 4, 5], [12, 8, 10]]), k = a / 2;
      return zl(Z('Ein Zelt hat die Form einer Pyramide.', `Die Stange in der Mitte ist ${h} m hoch.`, `Vom Fuß der Stange bis zum Rand sind es ${k} m.`, 'Wie lang ist die Strecke s auf der Zeltwand?'), s, [[k + h, WE], [s * s, WV]], hK2F,
        { einheit: 'm', bild: pyr(a, h, { k, h, s: 's' }, 'm'), nachweis: [KOE('N', 'S')] }); },
    () => { const [a, h, s] = wahl(PY_F), k = a / 2;
      return zl(Z('Die Höhe h ist eine Kathete im farbigen Dreieck.', 'Wie hoch ist die Pyramide?'), h, [[s - k, WE], [ganz(hyp(s, k)), KA]], hK2F, { einheit: 'cm', bild: pyr(a, h, { k, s, h: 'h' }), nachweis: [KOE('M', 'S')] }); },
    () => { const [b, c, d] = wahl([[8, 6, 10], [12, 9, 15], [8, 15, 17]]);
      return zl(Z(`Ein Schrank ist ${b} dm tief und ${c} dm hoch.`, 'An der rechten Seite läuft ein Kabel von Ecke zu Ecke.', 'Wie lang ist das Kabel?'), d, [[b + c, WE], [d * d, WV]], hK2F,
        { einheit: 'dm', bild: qFl(10, b, c, 'rechts', { k1: b, k2: c, d: '?' }, 'dm'), nachweis: [KOE('B', 'G')] }); },
  ]);
  const hK2G = H('G', 'In der Pyramide bilden die Höhe und die halbe Grundkante den rechten Winkel. Die Strecke s auf der Seitenfläche ist die Hypotenuse.',
    ['Grundkante 6 cm, Höhe 4 cm: Die halbe Grundkante ist 3 cm. 9 + 16 = 25, also s = 5 cm.'],
    'Halbiere zuerst die Grundkante.');
  S(K2, 'G', [
    () => { const [a, h, s] = wahl(PY_AH), k = a / 2;
      return luecken(Z(`Die Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.`, 'Halbe Grundkante: {{k}} cm', 'Strecke s: {{s}} cm'), { k: lk(k, [[a, GG]]), s: lk(s, [[k + h, WE], [ganz(hyp(a, h)), GG]]) }, hK2G,
        { bild: pyr(a, h, { a, h, s: 's' }), nachweis: [RG(`${a} : 2 = {{k}}`), KOE('N', 'S', 's')] }); },
    () => { const [a, h, s] = wahl(PY_G), k = a / 2;
      return zl(Z('Die Strecke s und die halbe Grundkante sind bekannt.', 'Wie hoch ist die Pyramide?'), h, [[s - k, WE], [ganz(hyp(s, k)), KA]], hK2G, { einheit: 'cm', bild: pyr(a, h, { k, s, h: 'h' }), nachweis: [KOE('M', 'S')] }); },
    () => { const [a, h, s] = wahl(PY_G);
      return zl(Z(`Die Pyramide hat die Grundkante ${a} cm.`, `Die Strecke s ist ${s} cm lang.`, 'Berechne die Höhe h der Pyramide.'), h, [[s > a ? ganz(kat(s, a)) : null, GG], [s - a / 2, WE]], hK2G, { einheit: 'cm', bild: pyr(a, h, { a, s, h: 'h' }), nachweis: [KOE('M', 'S')] }); },
    () => { const [a, b, d] = wahl([[12, 5, 13], [8, 6, 10], [12, 9, 15], [15, 8, 17]]);
      return zl(Z(`Ein Aquarium ist ${a} dm lang und ${b} dm breit.`, 'Ein Stab liegt am Boden von Ecke zu Ecke.', 'Wie lang ist der Stab?'), d, [[a + b, WE], [d * d, WV]], hK2G, { einheit: 'dm', nachweis: [WERT(`√(${a}² + ${b}²)`)] }); },
    () => { const [a, h, s] = wahl(PY_AH);
      return luecken(Z('Ein Dach hat die Form einer Pyramide.', `Die Grundkante ist ${a} m lang.`, `Das Dach ist ${h} m hoch.`, 'Strecke s auf der Dachfläche: {{s}} m', 'Unterschied zwischen s und der Höhe: {{u}} m'),
        { s: lk(s, [[ganz(hyp(a, h)), GG], [a / 2 + h, WE]]), u: lk(s - h, [[s, SF]]) }, hK2G, { bild: pyr(a, h, { a, h, s: 's' }, 'm'), nachweis: [KOE('N', 'S', 's'), RG(`{{s}} − ${h} = {{u}}`)] }); },
    () => { const [a, h, s] = wahl(PY_AH), k = a / 2, kk = kind();
      return aw(Z(`Die Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.`, `${kk} rechnet für die Strecke s: ${a}² + ${h}² = ${a * a + h * h}`, 'Beurteile.'),
        [opt(`Falsch. Im Dreieck steht die halbe Grundkante. Richtig ist ${k * k} + ${h * h} = ${s * s}, also ${s} cm.`, true), opt(`Richtig. Jetzt fehlt nur noch die Wurzel aus ${a * a + h * h}.`, false, GG), opt(`Falsch. Richtig ist ${k} + ${h} = ${k + h} cm.`, false, WE)], hK2G,
        { bild: pyr(a, h, { a, h, s: 's' }), nachweis: [RG(`${k}² + ${h}² = ${s}²`)] }); },
  ]);
  const hK2M = H('M', 'In der quadratischen Pyramide bilden die Höhe h, die halbe Grundkante und die Seitenhöhe ein rechtwinkliges Dreieck. Der rechte Winkel liegt in der Mitte der Grundfläche, die Seitenhöhe ist die Hypotenuse.',
    'Skizziere das Hilfsdreieck flach. Trage die Höhe, die halbe Grundkante und die Seitenhöhe ein.');
  S(K2, 'M', [
    () => { const a = wahl([6, 8, 10]), h = wahl([5, 7, 9, 11]); if (h > 1.4 * a) return null;
      return zr(Z(`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.`, 'Berechne die Seitenhöhe s.', RUNDE), hyp(a / 2, h), [[hyp(a, h), GG], [a / 2 + h, WE]], hK2M,
        { einheit: 'cm', bild: pyr(a, h, { a, h, s: 's' }), nachweis: [RU(`√((${a} : 2)² + ${h}²)`), KOE('N', 'S')] }); },
    () => { const a = wahl([8, 10]), s = wahl([7, 9, 11]), x = kat(s, a / 2); if (s < a / 2 + 2 || s > 1.15 * a) return null;
      return zr(Z(`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Seitenhöhe ${s} cm.`, 'Berechne die Höhe h der Pyramide.', RUNDE), x, [[s > a ? kat(s, a) : null, GG], [hyp(s, a / 2), KA], [s - a / 2, WE]], hK2M,
        { einheit: 'cm', bild: pyr(a, x, { a, s, h: 'h' }), nachweis: [RU(`√(${s}² − (${a} : 2)²)`), KOE('M', 'S')] }); },
    () => { const a = wahl([4, 6, 8]), h = wahl([3, 5, 7]), s = hyp(a / 2, h), x = (a * s) / 2; if (!klar(x)) return null;
      return zrm(Z(`Ein Turmdach ist eine quadratische Pyramide mit der Grundkante ${a} m und der Höhe ${h} m.`, 'Jede der vier Dachflächen ist ein Dreieck. Berechne den Flächeninhalt einer Dachfläche.', ENDE), x, [[s, SS], [(a * h) / 2, FV], [a * s, FV]], hK2M,
        { einheit: 'm²', nachweis: [RU(`${a} · √((${a} : 2)² + ${h}²) : 2`)] }); },
    () => { const h = wahl([1.8, 2, 2.1, 2.2]), t = wahl([0.5, 0.6, 0.8]);
      return zr(Z(`Ein Schrank ist ${n2t(h)} m hoch und ${n2t(t)} m tief.`, 'Beim Aufstellen wird er über eine Kante gekippt. Dann zählt die Diagonale der Seitenwand.', 'Berechne ihre Länge.', RUNDE), hyp(h, t), [[h + t, WE]], hK2M,
        { einheit: 'm', nachweis: [RU(`√(${n2t(h)}² + ${n2t(t)}²)`)] }); },
    () => { const s = wahl([9, 10, 11, 13]), h = wahl([6, 7, 8]), x = 2 * kat(s, h); if (!klar(x) || Number.isInteger(kat(s, h))) return null;
      return zrm(Z(`Eine quadratische Pyramide ist ${h} cm hoch. Ihre Seitenhöhe ist ${s} cm lang.`, 'Berechne die Grundkante.', ENDE), x, [[kat(s, h), SS], [2 * hyp(s, h), KA]], hK2M, { einheit: 'cm', nachweis: [RU(`2 · √(${s}² − ${h}²)`)] }); },
    () => { const a = wahl([30, 34, 36]), h = wahl([20, 21, 22]), x = 2 * hyp(a / 2, h); if (!klar(x)) return null;
      return zrm(Z('Die Glaspyramide vor einem Museum ist quadratisch.', `Ihre Grundkante ist ${a} m lang, ihre Höhe ${h} m.`, 'Ein Fensterputzer steigt von der Mitte einer Grundkante gerade zur Spitze und wieder zurück.', 'Wie lang ist sein Weg?', ENDE), x, [[hyp(a / 2, h), SF], [2 * hyp(a, h), GG]], hK2M,
        { einheit: 'm', nachweis: [RU(`2 · √((${a} : 2)² + ${h}²)`)] }); },
  ]);
  const hK2E = H('E', 'Seitenhöhe und Seitenkante gehören zu verschiedenen Dreiecken: Die Seitenhöhe bildet mit der Höhe und der halben Grundkante ein Dreieck, die Seitenkante mit der Höhe und der halben Diagonale der Grundfläche. Die halbe Diagonale im Quadrat mit der Seite a ist (a : 2) · √2.');
  S(K2, 'E', [
    () => { const a = wahl([5, 7, 9]), h = wahl([6.5, 7.5, 8.5]);
      return zr(Z(`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${n2t(h)} cm.`, 'Berechne die Seitenhöhe.', RUNDE), hyp(a / 2, h), [[hyp(a, h), GG], [a / 2 + h, WE]], hK2E, { einheit: 'cm', nachweis: [RU(`√((${a} : 2)² + ${n2t(h)}²)`)] }); },
    () => { const a = wahl([4, 6, 8, 10]), h = wahl([5, 7, 9]), x = Math.sqrt(h * h + (a * a) / 2); if (!klar(x) || h < 0.8 * a) return null;
      return zrm(Z('Berechne die Seitenkante s der Pyramide.', ENDE), x, [[hyp(a / 2, h), SF], [hyp(a, h), GG]], hK2E, { einheit: 'cm', bild: pyrKante(a, h, { a, h, s: 's' }), nachweis: [RU(`√(${h}² + ${a}² : 2)`), KOE('C', 'S')] }); },
    () => { const a = wahl([6, 8, 10]), s = wahl([9, 10, 12, 13]), q = s * s - (a * a) / 2, x = Math.sqrt(q); if (q < 9 || !klar(x)) return null;
      return zrm(Z(`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Seitenkante ${s} cm.`, 'Berechne die Höhe der Pyramide.', ENDE), x, [[kat(s, a / 2), SF], [s > a ? kat(s, a) : null, GG]], hK2E, { einheit: 'cm', nachweis: [RU(`√(${s}² − ${a}² : 2)`)] }); },
    () => { const k = wahl([2, 3, 4, 5, 6]), a = 2 * k;
      return wterm(Z(`Alle acht Kanten einer quadratischen Pyramide sind ${a} cm lang.`, 'Gib die Höhe der Pyramide in cm genau an.'), `${k}√2`, [[`${k}√3`, SF], [`${a}√2`, GG]], hK2E, { nachweis: [WERT(`√(${a}² − ${a}² : 2)`)] }); },
    () => { const [a, s] = wahl([[3, 2.5], [3, 3], [3, 3.5], [4, 3.5], [4, 4.5]]), h = Math.sqrt(s * s - (a * a) / 2), hs = kat(s, a / 2); if (!klar(h) || !klar(hs)) return null;
      return TOL(luecken(Z(`Im Heft: Ein Zelt hat die Form einer quadratischen Pyramide mit der Grundkante ${a} m. Die vier Zeltstangen liegen an den Seitenkanten und sind je ${n2t(s)} m lang.`, 'Skizziere das Zelt mit beiden Hilfsdreiecken. Berechne die Höhe des Zelts und die Seitenhöhe einer Zeltwand.', ENDE, 'Kontrollwerte: Höhe ≈ {{h}} m, Seitenhöhe ≈ {{s}} m'),
        { h: lr(h, [[s > a ? kat(s, a) : null, GG]]), s: lr(hs, [[hyp(s, a / 2), KA]]) }, hK2E, { nachweis: [RU(`√(${n2t(s)}² − ${a}² : 2)`, 'h'), RU(`√(${n2t(s)}² − (${a} : 2)²)`, 's')] }), ['h', 's']); },
    () => { const a = wahl([6, 8, 10]), h = wahl([5, 7, 9]), f = hyp(a / 2, h), x = Math.sqrt(h * h + (a * a) / 2), kk = kind(); if (!klar(x) || !klar(f) || Math.abs(r1(f) - r1(x)) < 0.3) return null;
      return TR(urteil(Z(`Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.`, `${kk} rechnet für die Seitenkante: √(${h}² + ${a / 2}²) ≈ ${n2t(r1(f))}`, GERUNDET), r1(f), r1(x), SF, [[fern(r1(hyp(a, h)), r1(x)), GG], [h + a / 2, WE]], hK2E,
        { term: `√(${h}² + ${a}² : 2)` }, 'cm')); },
  ]);
}
