// Aufgaben zu 9.5.1 „Die quadratische Funktion y = x² + c“ (P1, P2) und 9.5.2 „Die quadratische Funktion y = ax² + c“ (A1, A2) nach ADR 0082.
// P1: Normalparabel und y = x² + c zeichnen und zuordnen. P2: Punktprobe und fehlende Koordinaten.
// A1: Wie a die Parabel streckt, staucht oder nach unten öffnet. A2: Punktprobe bei y = ax² + c und a aus einem Punkt.
// F: immer ein Bild, ganze Zahlen, y-Werte ab 0. Auf F heißt „gestreckt“ noch „enger“, „gestaucht“ „weiter“ und „nach unten geöffnet“
// „nach unten offen“; in 9.5.2 zeigt F auch Parabeln mit a = −1, 2 und 0,5, gerechnet wird mit ganzen Zahlen.
// G: negative Zahlen, a = −1, 2 und 0,5. M: Dezimalzahlen, Rückwärtsaufgaben. E: Parameter, Fehlersuche, Begründen.

import { S as S9, H, T, opt, wahl, zz, mische, n2t, kn, MINUS, pt, P, par, y, gl, sf, pbild, NAMEN, zahl, termGl, aw, aussagen, auswahl, einfach,
  WERT, GL, BILD, FREI, PARAM, FORM, nurGanz } from './9-5-gemeinsam.mjs';
import { bildVon, rech, rechnung, HW, lueckenGl, mTabelle, mScheitel, mZeichne, mKarten, mZuordnen, mGlAusBild, mPunktprobe, mPunkteWahl, mPunktAufParabel,
  mFehlendY, mFehlendX, mUrteilScheitel, urteil } from './9-5-muster.mjs';

const P1 = '9.5.1-P1', P2 = '9.5.1-P2', A1 = '9.5.2-A1', A2 = '9.5.2-A2';
const VZ = 'koord-vorzeichen', DE = 'par-d-e-vertauscht', AB = 'par-a-breiter', MQ = 'par-minus-quadrat', SV = 'sach-schritt-vergessen';
const ob = (c) => (c < 0 ? 'unten' : 'oben');

// ---------- Parabeln ziehen ----------
const cVon = (n) => (n === 'F' ? zz(0, 4) : n === 'G' ? wahl([-4, -3, -2, -1, 1, 2, 3, 4]) : wahl([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]));
const zC = (n) => () => par(1, 0, cVon(n));
const zC3 = (n) => () => { const cs = mische(n === 'F' ? [0, 1, 2, 3, 4] : [-4, -3, -2, -1, 0, 1, 2, 3]).slice(0, 3); return cs.map((c) => par(1, 0, c)); };
const A_G = [-1, 2, -2, 0.5], A_M = [0.5, -0.5, 2, -2, 3, -3, 1.5, -1.5, 0.25], A_E = [0.25, -0.25, 0.5, -0.5, 1.5, -1.5, 3, -3, 4];
const zA = (n, as) => () => par(wahl(as), 0, n === 'F' ? zz(0, 3) : zz(-3, 3));

// ---------- 9.5.1-P1 ----------
// y = x² + c aus Punkten der Parabel (ab M ohne Bild).
const glAusPunkten = (n) => () => {
  const f = zC(n)(), xs = mische([-2, -1, 1, 2, 3]).slice(0, 2).sort((u, v) => u - v);
  return termGl(T(n, `Die Punkte ${xs.map((x) => pt(x, y(f, x))).join(' und ')} liegen auf einer Parabel mit der Gleichung y = x² + c.`, 'Gib die Gleichung der Parabel an.'), f,
    [[par(1, 0, -f.e), VZ], [par(1, 0, y(f, xs[0])), SV], [par(1, f.e, 0), DE]],
    H(n, 'Setze einen Punkt in y = x² + c ein und rechne c aus. Prüfe mit dem zweiten Punkt.', ['(2|7) und y = x² + c: 7 = 4 + c, also c = 3.'], `${n2t(y(f, xs[0]))} = ${kn(xs[0])}² + c, also c = ${n2t(f.e)}.`), { nachweis: xs.map((x) => WERT(f, x, y(f, x), null)) });
};
// Die Normalparabel (oder y = x² + c) um k nach oben oder unten verschieben.
const verschieben = (n, start) => () => {
  const c0 = start ? cVon(n) : 0, k = wahl([1, 2, 3, 4, 5]) * wahl([1, -1]), f = par(1, 0, c0 + k), alt = par(1, 0, c0);
  if (f.e === 0 || (n === 'F' && f.e < 0)) return null;
  const vorher = start ? `Die Parabel zu ${gl(alt)} wird um ${Math.abs(k)} nach ${ob(k)} verschoben.` : `Die Normalparabel wird um ${Math.abs(k)} nach ${ob(k)} verschoben.`;
  const hilfen = H(n, 'Beim Verschieben nach oben addierst du zu y die Zahl. Beim Verschieben nach unten ziehst du sie ab.', ['Die Normalparabel 5 nach oben verschoben: y = x² + 5.'], `${n2t(c0)} ${k < 0 ? MINUS : '+'} ${Math.abs(k)} = ${n2t(f.e)}, also ${gl(f)}.`);
  if (einfach(n)) return lueckenGl(T(n, vorher, 'Ergänze die Gleichung der neuen Parabel.'), f, ['e'], { e: [[Math.abs(c0 - k), VZ]] }, hilfen);
  return termGl(T(n, vorher, 'Gib die Gleichung der neuen Parabel an.'), f, [[par(1, 0, c0 - k), VZ], [par(1, k, c0), DE], [par(1, -k, c0), DE]], hilfen);
};
// E: Die Parabel p₂ entsteht aus der gezeichneten p₁ durch Verschieben.
const verschiebenBild = (n) => () => {
  const g = zC('G')(), k = wahl([2, 3, 4, 5]) * wahl([1, -1]), f = par(1, 0, g.e + k), bild = pbild([[g, NAMEN[0]]]);
  if (!bild || f.e === 0) return null;
  return termGl(T(n, `Das Bild zeigt die Parabel ${NAMEN[0]}. Die Parabel ${NAMEN[1]} entsteht, wenn du ${NAMEN[0]} um ${Math.abs(k)} nach ${ob(k)} verschiebst.`, `Gib die Gleichung von ${NAMEN[1]} an.`), f,
    [[par(1, 0, g.e - k), VZ], [par(1, 0, k), SV], [par(1, -k, g.e), DE]], H(n, `Lies zuerst den Scheitelpunkt von ${NAMEN[0]} ab. Verschiebe ihn dann.`), { bild, nachweis: [BILD(g, NAMEN[0])] });
};
// Aussagen über eine Parabel y = x² + c.
const aussagenC = (n) => () => {
  const c = wahl([-5, -4, -3, -2, 2, 3, 4, 5]), f = par(1, 0, c), C = Math.abs(c);
  const liste = mische([
    [`Sie ist die Normalparabel, um ${C} nach ${ob(c)} verschoben.`, true],
    [`Sie ist die Normalparabel, um ${C} nach ${c < 0 ? 'rechts' : 'links'} verschoben.`, false, DE],
    [`Ihr Scheitelpunkt ist ${P('S', 0, c)}.`, true],
    [`Ihr Scheitelpunkt ist ${P('S', c, 0)}.`, false, DE],
    [c < 0 ? 'Sie hat zwei Nullstellen.' : 'Sie hat keine Nullstelle.', true],
    [c < 0 ? 'Sie hat keine Nullstelle.' : 'Sie hat zwei Nullstellen.', false, 'par-nullstelle-y'],
    [`Sie geht durch den Punkt ${pt(1, 1 - c)}.`, false, VZ],
  ]).slice(0, 4);
  return aussagen(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Kreuze alle richtigen Aussagen an.'), liste,
    H(n, 'Lies den Scheitelpunkt ab. Überlege, ob der Scheitel über oder unter der x-Achse liegt.'), { nachweis: [FREI('Jede Aussage folgt aus dem Scheitel S(0|c) der Parabel y = x² + c.')] });
};
const aussagenCAllgemein = (n) => () => {
  const c = wahl([2, 3, 4, 5]);
  const liste = mische([
    ['Jede Parabel y = x² + c ist symmetrisch zur y-Achse.', true],
    ['Ist c größer als 0, hat die Parabel y = x² + c keine Nullstelle.', true],
    ['Ist c kleiner als 0, hat die Parabel y = x² + c genau eine Nullstelle.', false, 'diskriminante-anzahl'],
    [`Die Parabeln zu y = x² + ${c} und y = x² ${MINUS} ${c} haben einen gemeinsamen Punkt.`, false, DE],
    [`Bei y = x² ${MINUS} ${c} liegt der Scheitel bei (${MINUS}${c}|0).`, false, DE],
    ['Zwei verschiedene Parabeln y = x² + c haben nie einen gemeinsamen Punkt.', true],
  ]).slice(0, 4);
  return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Probiere jede Aussage mit einer Zahl für c aus. Skizziere die Parabeln.'), { nachweis: [FREI('Die Parabeln y = x² + c sind verschobene Normalparabeln mit dem Scheitel S(0|c).')] });
};
const urteilVerschiebung = (n) => () => {
  const c = wahl([-4, -3, -2, 2, 3, 4]), C = Math.abs(c), wie = wahl(['richtig', 'seite', 'falsch']);
  const satz = `Die Parabel zu ${gl(par(1, 0, c))} ist die Normalparabel, um ${C} nach ${wie === 'richtig' ? ob(c) : wie === 'seite' ? (c < 0 ? 'rechts' : 'links') : ob(-c)} verschoben.`;
  const richtig = wie === 'richtig' ? `Das stimmt. Der Scheitel ist ${P('S', 0, c)}.` : `Das stimmt nicht. Sie ist um ${C} nach ${ob(c)} verschoben.`;
  return urteil(n, satz, richtig, [
    wie !== 'richtig' ? ['Das stimmt.', wie === 'seite' ? DE : VZ] : [`Das stimmt nicht. Sie ist um ${C} nach ${c < 0 ? 'rechts' : 'links'} verschoben.`, DE],
    [`Das stimmt nicht. Sie ist um ${C} nach ${ob(-c)} verschoben.`, VZ], wie !== 'seite' ? [`Das stimmt nicht. Sie ist um ${C} nach ${c < 0 ? 'rechts' : 'links'} verschoben.`, DE] : null,
  ].filter((x) => x && x[0] !== richtig), H(n, 'Die Zahl hinter x² verschiebt nach oben oder unten. Nach links oder rechts verschiebt nur eine Zahl in der Klammer.', ['y = x² + 5 ist um 5 nach oben verschoben.', 'y = x² − 6 ist um 6 nach unten verschoben.'], `Der Scheitel ist ${P('S', 0, c)}.`), { nachweis: [FREI(`Der Scheitel von y = x² + c ist S(0|c).`)] });
};
const falscheC = (f) => [[par(1, 0, -f.e), VZ], [par(1, f.e, 0), DE], [par(1, -f.e, 0), DE], [par(1, 0, f.e + 1), 'sach-falsche-rechnung']];

export function parabeln9(S = S9) {
  // ---------- P1 ----------
  S(P1, 'F', [mTabelle('F', zC('F')), mScheitel('F', zC('F'), { ausBild: false }), mZeichne('F', () => par(1, 0, zz(0, 3))), mGlAusBild('F', () => par(1, 0, zz(1, 4))), mZuordnen('F', zC3('F')), mKarten('F', () => par(1, 0, zz(1, 3)), falscheC)]);
  S(P1, 'G', [mTabelle('G', zC('G')), mScheitel('G', zC('G')), mZuordnen('G', zC3('G')), mZeichne('G', () => par(1, 0, wahl([-4, -3, -2, -1, 1, 2]))), verschieben('G', false), urteilVerschiebung('G')]);
  S(P1, 'M', [mTabelle('M', () => par(1, 0, wahl([-2.5, -1.5, 0.5, 1.5, 2.5])), { xs: [-2, -1, -0.5, 0, 0.5, 1, 2] }), mGlAusBild('M', zC('M')), verschieben('M', true), mZeichne('M', zC('M')), mKarten('M', zC('M'), falscheC), aussagenC('M')]);
  S(P1, 'E', [mZuordnen('E', zC3('E')), glAusPunkten('E'), verschiebenBild('E'), urteilVerschiebung('E'), mKarten('E', zC('E'), falscheC), aussagenCAllgemein('E')]);

  // ---------- P2 ----------
  const cBestimmen = (n, art = 'c') => () => {
    const f = zC(n)(), x = wahl(n === 'M' || n === 'E' ? [-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3] : [-3, -2, -1, 1, 2, 3]), w = y(f, x);
    if (art === 'c') return zahl(T(n, `Der Punkt ${P('P', x, w)} liegt auf der Parabel y = x² + c.`, 'Bestimme c.'), f.e, nurGanz(n, [[w + x * x, VZ], [w - 2 * x, 'pyth-verdoppelt'], [x * x - w, VZ]]),
      H(n, 'Setze die Koordinaten von P in y = x² + c ein. Löse dann nach c auf.', ['P(2|7): 7 = 2² + c, also c = 7 − 4 = 3.'], `${n2t(w)} = ${kn(x)}² + c, also c = ${n2t(w)} ${MINUS} ${n2t(x * x)} = ${n2t(f.e)}.`), { nachweis: [WERT(f, x, w, null), PARAM(f, 'e')] });
    // Zwei Schritte: c bestimmen, dann einen neuen y-Wert berechnen.
    const x2 = wahl([-4, -3, 3, 4].filter((v) => Math.abs(v) !== Math.abs(x))), w2 = y(f, x2);
    return zahl(T(n, `Die Parabel y = x² + c geht durch den Punkt ${P('P', x, w)}.`, `Berechne den y-Wert der Parabel an der Stelle x = ${n2t(x2)}.`), w2, [[x2 * x2 + w, SV], [x2 * x2, SV], [x2 * x2 - f.e, VZ]],
      H(n, 'Bestimme zuerst c mit dem Punkt P. Setze dann den neuen x-Wert ein.'), { nachweis: [WERT(f, x, w, null), WERT(f, x2, w2)] });
  };
  const urteilEinsetzen = (n) => () => {
    const c = wahl([-5, -3, -1, 1, 3, 5]), x = wahl([-3, -1]), f = par(1, 0, c), w = y(f, x), falsch = -x * x + c;
    return urteil(n, `Der Punkt ${P('P', x, w)} liegt nicht auf der Parabel zu ${gl(f)}. Denn ${MINUS}${-x}² ${c < 0 ? MINUS : '+'} ${Math.abs(c)} = ${n2t(falsch)}.`,
      `Das stimmt nicht. P liegt auf der Parabel. Denn (${n2t(x)})² ${c < 0 ? MINUS : '+'} ${Math.abs(c)} = ${n2t(w)}.`,
      [['Das stimmt. P liegt nicht auf der Parabel.', MQ], [`Das stimmt nicht. P liegt auf der Parabel. Denn ${n2t(x * 2)} ${c < 0 ? MINUS : '+'} ${Math.abs(c)} = ${n2t(2 * x + c)}.`, 'pyth-verdoppelt']],
      H(n, 'Setze negative Zahlen in Klammern ein. (−3)² ist 9, nicht −9.', ['(−2)² = 4.'], `(${n2t(x)})² = ${n2t(x * x)}.`), { nachweis: [WERT(f, x, w, null)] });
  };
  const aussagenPunkt = (n) => () => {
    const c = wahl([-4, -2, 1, 3]), f = par(1, 0, c), x = wahl([2, 3]), w = y(f, x);
    const liste = mische([
      [`Liegt ${P('P', x, w)} auf der Parabel, dann liegt auch ${P('Q', -x, w)} auf der Parabel.`, true],
      [`Zu jedem y-Wert über ${n2t(c)} gibt es genau zwei Punkte auf der Parabel.`, true],
      [`Zum y-Wert ${n2t(c)} gibt es zwei Punkte auf der Parabel.`, false, 'quad-loesung-vergessen'],
      [`Zum y-Wert ${n2t(c - 1)} gibt es zwei Punkte auf der Parabel.`, false, 'quad-negativ-geloest'],
      [`Der Punkt ${pt(w, x)} liegt auf der Parabel.`, y(f, w) === x, 'fkt-xy-vertauscht'],
    ]).slice(0, 4);
    return aussagen(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Die Parabel ist symmetrisch zur y-Achse. Ihr tiefster Punkt ist der Scheitel.'), { nachweis: [FREI('Die Parabel y = x² + c ist symmetrisch zur y-Achse und hat den tiefsten Punkt S(0|c).')] });
  };
  S(P2, 'F', [mFehlendY('F', zC('F'), { x: () => zz(1, 4) }), mPunktprobe('F', zC('F'), { x: () => zz(1, 3) }), mFehlendY('F', () => par(1, 0, zz(0, 3)), { x: () => wahl([5, 6]) }), mPunktAufParabel('F', () => par(1, 0, zz(0, 3)), { x: () => zz(1, 2) }), mPunkteWahl('F', zC('F'), { xs: [0, 1, 2, 3] }), mPunktprobe('F', () => par(1, 0, zz(1, 4)), { x: () => zz(1, 3) })]);
  S(P2, 'G', [mFehlendY('G', zC('G'), { x: () => wahl([-3, -2, -1]), bild: true }), mPunktprobe('G', zC('G'), { bild: true }), mPunkteWahl('G', zC('G')), mFehlendY('G', zC('G'), { x: () => wahl([-5, -4, 4, 5]) }), mFehlendX('G', zC('G'), { bild: true }), urteilEinsetzen('G')]);
  S(P2, 'M', [mPunktprobe('M', () => par(1, 0, wahl([-2.5, -1.5, 1.5, 2.5])), { x: () => wahl([-2, -1, 1, 3]) }), mFehlendX('M', () => par(1, 0, wahl([-3.5, -2.5, 1.5, 2.5]))), cBestimmen('M'), mFehlendY('M', zC('M'), { x: () => wahl([-1.5, -0.5, 0.5, 2.5]) }), mPunkteWahl('M', () => par(1, 0, wahl([-1.5, 0.5, 2.5]))), urteilEinsetzen('M')]);
  S(P2, 'E', [mFehlendY('E', () => par(1, 0, wahl([-6.25, -2.25, 1.75, 3.5])), { x: () => wahl([-2.5, -1.5, 1.5, 3.5]) }), cBestimmen('E'), mFehlendX('E', zC('E'), { art: wahl([0, 1, 2]) }), aussagenPunkt('E'), cBestimmen('E', 'zwei'), urteilEinsetzen('E')]);

  // ---------- A1 ----------
  // Bild mit der Normalparabel p₁ und der Parabel p₂ zu y = ax²: Welche ist enger (gestreckt)?
  const vergleich = (n) => () => {
    const a = wahl(n === 'F' ? [2, 3, 0.5] : [2, 3, 0.5, -2, -0.5]), f = par(a, 0, 0), g = par(1, 0, 0), bild = pbild([[g, NAMEN[0]], [f, NAMEN[1]]]);
    if (!bild) return null;
    const eng = Math.abs(a) > 1, F_ = n === 'F';
    const richtig = F_ ? `${NAMEN[1]} ist ${eng ? 'enger' : 'weiter'} als die Normalparabel.` : `${NAMEN[1]} ist ${eng ? 'gestreckt' : 'gestaucht'}.`;
    const falsch = F_ ? `${NAMEN[1]} ist ${eng ? 'weiter' : 'enger'} als die Normalparabel.` : `${NAMEN[1]} ist ${eng ? 'gestaucht' : 'gestreckt'}.`;
    return aw(T(n, `Das Bild zeigt die Normalparabel ${NAMEN[0]} und die Parabel ${NAMEN[1]} zu ${gl(f)}.`, 'Kreuze die richtige Aussage an.'),
      [opt(richtig, true), opt(falsch, false, AB), opt(F_ ? `${NAMEN[1]} ist genauso weit wie die Normalparabel.` : `${NAMEN[1]} ist eine Normalparabel.`, false, AB)],
      H(n, 'Vergleiche die Punkte bei x = 1: Die Normalparabel hat dort den y-Wert 1.', ['Bei y = 4x² ist der y-Wert bei x = 1 gleich 4. Die Parabel steigt schneller.'], `Bei x = 1 hat ${NAMEN[1]} den y-Wert ${n2t(a)}.`), { bild, nachweis: [BILD(g, NAMEN[0]), BILD(f, NAMEN[1]), FORM(f)] });
  };
  // Beschreibung von y = ax² + c ankreuzen.
  const beschreibe = (n, as) => () => {
    const f = par(wahl(as), 0, n === 'F' ? zz(0, 3) : zz(-3, 3)), oben = f.a > 0, eng = Math.abs(f.a) > 1;
    const t = (o, e) => (n === 'F' ? `Sie ist nach ${o ? 'oben' : 'unten'} offen und ${e ? 'enger' : 'weiter'} als die Normalparabel.` : `Sie ist nach ${o ? 'oben' : 'unten'} geöffnet und ${e ? 'gestreckt' : 'gestaucht'}.`);
    return aw(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Kreuze die passende Beschreibung an.'),
      [opt(t(oben, eng), true), opt(t(oben, !eng), false, AB), opt(t(!oben, eng), false, MQ), ...(n === 'M' || n === 'E' ? [opt(t(!oben, !eng), false, MQ)] : [])],
      H(n, 'Das Vorzeichen von a sagt, ob die Parabel nach oben oder unten geht. Ist a ohne Vorzeichen größer als 1, ist sie enger.', ['y = 3x²: a = 3 ist positiv und größer als 1.'], `Hier ist a = ${n2t(f.a)}.`),
      { ...(n === 'F' ? { bild: bildVon(f) } : {}), nachweis: [FORM(f)] });
  };
  const zA3 = (n, as) => () => { const a3 = mische(as).slice(0, 3), cs = mische(n === 'F' ? [0, 1, 2, 3] : [-3, -2, -1, 0, 1, 2, 3]); return a3.map((a, i) => par(a, 0, cs[i])); };
  const falscheA = (f) => [[par(1 / f.a, 0, f.e), AB], [par(-f.a, 0, f.e), MQ], [par(f.a, 0, -f.e), VZ], [par(1, 0, f.e), AB]];
  const urteilA = (n) => () => {
    const a = wahl([0.5, 0.25, 2, 3, -0.5, -3]), stimmt = wahl([true, false]), eng = Math.abs(a) > 1, sagt = stimmt === eng ? 'gestreckt' : 'gestaucht';
    const richtig = stimmt ? `Das stimmt. ${eng ? `Die y-Werte sind ${n2t(Math.abs(a))}-mal so groß wie bei der Normalparabel.` : 'Die y-Werte sind kleiner als bei der Normalparabel.'}` : `Das stimmt nicht. Sie ist ${eng ? 'gestreckt' : 'gestaucht'}.`;
    return urteil(n, `Die Parabel zu ${gl(par(a, 0, 0))} ist ${sagt}.`, richtig,
      [stimmt ? [`Das stimmt nicht. Sie ist ${eng ? 'gestaucht' : 'gestreckt'}.`, AB] : ['Das stimmt.', AB], [`Das stimmt nicht. Sie ist nach ${a > 0 ? 'unten' : 'oben'} geöffnet und eine Normalparabel.`, MQ]],
      H(n, 'Rechne den y-Wert bei x = 1 aus und vergleiche mit der Normalparabel.', ['Bei y = 4x² ist bei x = 1 der y-Wert 4, bei der Normalparabel 1.'], `Bei x = 1 ist y = ${n2t(a)}.`), { nachweis: [FORM(par(a, 0, 0))] });
  };
  const amWeitesten = (n) => () => {
    const as = mische(A_M).slice(0, 4);
    if (new Set(as.map(Math.abs)).size !== 4) return null;
    const weit = as.reduce((m, a) => (Math.abs(a) < Math.abs(m) ? a : m)), eng = as.reduce((m, a) => (Math.abs(a) > Math.abs(m) ? a : m));
    return aw(T(n, 'Kreuze die Gleichung an, deren Parabel am stärksten gestaucht ist.'), as.map((a) => opt(gl(par(a, 0, 0)), a === weit, a === weit ? undefined : a === eng ? AB : a < 0 && as.includes(-a) ? MQ : undefined)),
      H(n, 'Gestaucht heißt: weiter als die Normalparabel. Je näher a bei 0 liegt, desto weiter ist die Parabel.'), { nachweis: as.map((a) => FORM(par(a, 0, 0))) });
  };
  const aussagenA = (n, allgemein) => () => {
    const a = wahl([2, 3, 4]), b = wahl([0.5, 0.25]);
    const liste = mische(allgemein ? [
      ['Ist a negativ, ist die Parabel y = ax² nach unten geöffnet.', true],
      ['Je größer a ist, desto enger ist die Parabel y = ax².', false, AB],
      [`Die Parabeln zu y = ${n2t(b)}x² und y = ${MINUS}${n2t(b)}x² sind gleich weit.`, true],
      ['Jede Parabel y = ax² geht durch den Punkt (1|a).', true],
      ['Für a zwischen 0 und 1 ist die Parabel y = ax² gestreckt.', false, AB],
      ['Die Parabel y = −x² geht durch den Punkt (2|4).', false, MQ],
    ] : [
      [`Die Parabel zu y = ${a}x² ist gestreckt.`, true],
      [`Die Parabel zu y = ${MINUS}${a}x² ist gestaucht.`, false, AB],
      [`Die Parabel zu y = ${n2t(b)}x² ist gestaucht.`, true],
      [`Die Parabel zu y = ${MINUS}x² geht durch den Punkt (2|4).`, false, MQ],
      [`Die Parabel zu y = ${a}x² geht durch den Punkt (1|${a}).`, true],
      [`Die Parabel zu y = ${n2t(b)}x² ist enger als die Normalparabel.`, false, AB],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Rechne für jede Parabel den y-Wert bei x = 1 oder x = 2 aus und vergleiche mit der Normalparabel.'), { nachweis: [FREI('Die Aussagen folgen aus y = a · 1² = a und y = a · 2² = 4a.')] });
  };
  const bereichA = (n) => () => {
    const fall = wahl([[true, true], [true, false], [false, true], [false, false]]), [unten, eng] = fall;
    const t = (u, e) => (u ? (e ? 'a < −1' : '−1 < a < 0') : (e ? 'a > 1' : '0 < a < 1'));
    return aw(T(n, `Die Parabel y = ax² soll nach ${unten ? 'unten' : 'oben'} geöffnet und ${eng ? 'gestreckt' : 'gestaucht'} sein.`, 'Kreuze an, für welche Werte von a das gilt.'),
      [opt(t(unten, eng), true), opt(t(unten, !eng), false, AB), opt(t(!unten, eng), false, MQ), opt(t(!unten, !eng), false, MQ)],
      H(n, 'Das Vorzeichen von a bestimmt die Öffnung. Der Betrag von a bestimmt, ob sie gestreckt oder gestaucht ist.'), { nachweis: [FREI('Nach unten geöffnet für a < 0, gestreckt für |a| > 1.')] });
  };
  const aAusBild = (n, as) => () => {
    const f = par(wahl(as), 0, zz(-2, 2)), x1 = Number.isInteger(f.a) ? 1 : 2, bild = bildVon(f, { punkte: [{ n: 'P', x: x1, y: y(f, x1) }] });
    if (!bild || !Number.isInteger(y(f, x1))) return null;
    return termGl(T(n, 'Das Bild zeigt eine Parabel mit der Gleichung y = ax² + c.', 'Gib ihre Gleichung an.'), f, [[par(1 / f.a, 0, f.e), AB], [par(-f.a, 0, f.e), MQ], [par(y(f, x1), 0, f.e), SV], [par(f.a, 0, -f.e), VZ]],
      H(n, 'Lies c am Scheitel ab. Lies dann den Punkt P ab und setze ihn ein.', ['P(2|5) und c = 1: 5 = a · 4 + 1, also a = 1.'], `c = ${n2t(f.e)}. ${n2t(y(f, x1))} = a · ${x1 * x1} ${f.e < 0 ? MINUS : '+'} ${Math.abs(f.e)}, also a = ${n2t(f.a)}.`), { bild, nachweis: [BILD(f)] });
  };
  S(A1, 'F', [mKarten('F', () => par(-1, 0, zz(1, 4)), (f) => [[par(1, 0, f.e), MQ], [par(2, 0, f.e), MQ]], { tipp: 'Prüfe zuerst den Scheitelpunkt. Ein Minus vor x² heißt: Die Parabel ist nach unten offen.' }),
    vergleich('F'), mZuordnen('F', () => mische([par(1, 0, zz(0, 2)), par(-1, 0, zz(3, 4)), par(2, 0, zz(0, 1))]), { tipp: 'Ein Minus vor x² heißt: nach unten offen. Eine 2 vor x² macht die Parabel enger.' }),
    mTabelle('F', () => wahl([par(2, 0, zz(0, 3)), par(3, 0, 0), par(-1, 0, 9)])), mKarten('F', () => par(2, 0, zz(0, 2)), (f) => [[par(0.5, 0, f.e), AB], [par(1, 0, f.e), AB], [par(-2, 0, f.e), MQ]], { tipp: 'Rechne den y-Wert bei x = 1 aus. Suche diesen Punkt im Bild.' }),
    beschreibe('F', [2, 3, -2, -3])]);
  S(A1, 'G', [beschreibe('G', [2, 3, 0.5, -0.5, -2, -3]), mZuordnen('G', zA3('G', A_G)), mKarten('G', zA('G', A_G), falscheA), mTabelle('G', () => par(wahl([-1, 2, -2]), 0, zz(-3, 3))), mGlAusBild('G', () => par(wahl([-1, 2, -2, 3]), 0, zz(-2, 3)), { felder: ['a', 'e'], tipp: 'Lies zuerst c am Scheitel ab. Lies dann den y-Wert bei x = 1 ab: Er ist a + c.', beispiel: ['Scheitel (0|1), bei x = 1 ist y = 4: a = 3.'], schritt: (f) => `c = ${n2t(f.e)} und a = ${n2t(f.a)}.` }), urteilA('G')]);
  S(A1, 'M', [beschreibe('M', A_M), mZuordnen('M', zA3('M', A_M)), amWeitesten('M'), mKarten('M', zA('M', A_M), falscheA), aAusBild('M', [2, -2, 0.5, -0.5, 3]), aussagenA('M', false)]);
  S(A1, 'E', [mZuordnen('E', zA3('E', A_E)), aAusBild('E', [0.25, -0.25, 1.5, -1.5, 0.5, -0.5]), bereichA('E'), urteilA('E'), mKarten('E', zA('E', A_E), falscheA), aussagenA('E', true)]);

  // ---------- A2 ----------
  const zA2 = (n) => () => (n === 'F' ? wahl([par(2, 0, zz(0, 2)), par(3, 0, zz(0, 1)), par(-1, 0, zz(9, 10))]) : n === 'G' ? par(wahl([-1, 2, -2, 3]), 0, zz(-3, 3)) : par(wahl([0.5, -0.5, 1.5, 2, -2, 0.25]), 0, wahl([-2.5, -1, 0, 1, 2.5])));
  const aBestimmen = (n, mitC) => () => {
    const a = wahl(n === 'G' ? [-2, -1, 2, 3, 4] : n === 'M' ? [0.5, -0.5, 1.5, 2, 3, -3] : [0.25, -0.25, 0.75, 1.25, -1.5, 2.5]), c = mitC ? wahl([-3, -2, -1, 1, 2, 3]) : 0, f = par(a, 0, c);
    const x = wahl(n === 'G' ? [-3, -2, -1, 1, 2, 3] : [-4, -2, 2, 4]), w = y(f, x);
    if (!Number.isInteger(w) && n !== 'E') return null;
    const gleichung = mitC ? `y = ax² ${c < 0 ? MINUS : '+'} ${Math.abs(c)}` : 'y = ax²';
    return zahl(T(n, `Der Punkt ${P('P', x, w)} liegt auf der Parabel ${gleichung}.`, 'Bestimme a.'), a,
      nurGanz(n, [[w / (2 * x), 'pyth-verdoppelt'], [w * x * x, 'formel-gegenoperation'], ...(mitC ? [[w / (x * x), SV], [(w + c) / (x * x), VZ]] : [[-a, MQ]])]).filter(([v]) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9),
      H(n, 'Setze die Koordinaten von P ein. Löse dann nach a auf.', mitC ? ['P(2|9) auf y = ax² + 1: 9 = a · 4 + 1, also a = 8 : 4 = 2.'] : ['P(2|12) auf y = ax²: 12 = a · 4, also a = 12 : 4 = 3.'],
        `${n2t(w)} = a · ${n2t(x * x)}${mitC ? ` ${c < 0 ? MINUS : '+'} ${Math.abs(c)}` : ''}, also a = ${n2t(w - c)} : ${n2t(x * x)} = ${n2t(a)}.`), { nachweis: [WERT(f, x, w, null), PARAM(f, 'a')] });
  };
  const aUndC = (n) => () => {
    const f = par(wahl([0.5, -0.5, 2, -2, 1.5, 3]), 0, wahl([-4, -2, -1, 1, 3])), x = wahl([2, 4]), w = y(f, x);
    if (!Number.isInteger(w)) return null;
    return termGl(T(n, `Eine Parabel hat den Scheitelpunkt ${P('S', 0, f.e)} und geht durch den Punkt ${P('P', x, w)}.`, 'Gib ihre Gleichung in der Form y = ax² + c an.'), f, [[par(w / (x * x), 0, f.e), SV], [par((w - f.e) / x, 0, f.e), 'pyth-verdoppelt'], [par((w + f.e) / (x * x), 0, f.e), VZ]],
      H(n, 'Der Scheitel liefert c. Setze dann P ein und rechne a aus.', ['S(0|1) und P(2|9): 9 = a · 4 + 1, also a = 2.'], `${n2t(w)} = a · ${x * x} ${f.e < 0 ? MINUS : '+'} ${Math.abs(f.e)}, also a = ${n2t(f.a)}.`), { nachweis: [WERT(f, x, w, null), WERT(f, 0, f.e, null)] });
  };
  const zweiPunkte = (n) => () => {
    const f = par(wahl([0.5, -0.5, 2, -2, 1.5, -1.5, 3]), 0, wahl([-4, -3, -1, 1, 2, 5])), [x1, x2] = mische([1, 2, 3, 4]).slice(0, 2).sort((u, v) => u - v);
    const w1 = y(f, x1), w2 = y(f, x2);
    if (![w1, w2].every((v) => Math.abs(v * 2 - Math.round(v * 2)) < 1e-9)) return null;
    return termGl(T(n, `Die Punkte ${P('P', x1, w1)} und ${P('Q', x2, w2)} liegen auf einer Parabel y = ax² + c.`, 'Bestimme ihre Gleichung.'), f, [[par(w1 / (x1 * x1), 0, 0), SV], [par(f.a, 0, -f.e), VZ], [par(-f.a, 0, f.e), MQ]],
      H(n, 'Ziehe die beiden Gleichungen voneinander ab. Dann fällt c weg.'), { nachweis: [WERT(f, x1, w1, null), WERT(f, x2, w2, null)] });
  };
  const urteilA2 = (n) => () => {
    const a = wahl([2, 3, -2, 0.5]), c = wahl([1, 2, 3, -1]), x = 2, f = par(a, 0, c), w = y(f, x);
    return urteil(n, `Der Punkt ${P('P', x, w)} liegt auf y = ax² ${c < 0 ? MINUS : '+'} ${Math.abs(c)}. Also ist a = ${n2t(w)} : 4 = ${n2t(w / 4)}.`,
      `Das stimmt nicht. ${n2t(w)} ${c < 0 ? '+' : MINUS} ${Math.abs(c)} = ${n2t(w - c)} und ${n2t(w - c)} : 4 = ${n2t(a)}. Also ist a = ${n2t(a)}.`,
      [['Das stimmt.', SV], [`Das stimmt nicht. Es ist a = ${n2t(w)} : 2 = ${n2t(w / 2)}.`, 'pyth-verdoppelt']],
      H(n, `Setze P ein: ${n2t(w)} = a · 4 ${c < 0 ? MINUS : '+'} ${Math.abs(c)}. Ziehe zuerst c ab.`), { nachweis: [WERT(f, x, w, null), PARAM(f, 'a')] });
  };
  const urteilMinus = (n) => () => {
    const c = wahl([0, 1, 2, 5]), x = wahl([-3, -1]), f = par(-1, 0, c), w = y(f, x), sagt = x * x + c;
    return urteil(n, `Der Punkt ${P('P', x, sagt)} liegt auf der Parabel zu ${gl(f)}.`, `Das stimmt nicht. Denn ${rech(f, x)} = ${n2t(w)}.`,
      [['Das stimmt.', MQ], [`Das stimmt nicht. Denn ${n2t(2 * x)}${c ? ` + ${c}` : ''} = ${n2t(2 * x + c)}.`, 'pyth-verdoppelt']],
      H(n, `Bei ${gl(f)} rechnest du zuerst x² und setzt dann das Minus davor.`, ['Bei y = −x² und x = −4: −(−4)² = −16.'], `${rech(f, x)} = ${n2t(w)}.`), { nachweis: [WERT(f, x, w, null)] });
  };
  const urteilA2E = (n) => () => {
    const satz = wahl([
      ['Jede Parabel y = ax² geht durch den Punkt (1|a).', 'Das stimmt. Denn a · 1² = a.', [['Das stimmt nicht. Sie geht durch (a|1).', 'fkt-xy-vertauscht'], ['Das stimmt nur für positive a.', MQ]]],
      ['Jede Parabel y = ax² geht durch den Punkt (2|2a).', 'Das stimmt nicht. Sie geht durch (2|4a), denn a · 2² = 4a.', [['Das stimmt. Denn a · 2 = 2a.', 'pyth-verdoppelt'], ['Das stimmt nur für positive a.', MQ]]],
      ['Die Parabeln zu y = ax² und y = −ax² gehen durch (−1|a).', 'Das stimmt nicht. Nur y = ax² geht durch (−1|a), denn a · (−1)² = a.', [['Das stimmt. Denn −a · (−1)² = a.', MQ], ['Das stimmt. Beide sind gleich weit.', AB]]],
    ]);
    return urteil(n, satz[0], satz[1], satz[2], H(n, 'Setze den x-Wert in y = ax² ein und rechne mit a weiter.'), { nachweis: [FREI('Eingesetzt: a · 1² = a, a · 2² = 4a und −a · (−1)² = −a.')] });
  };
  const aussagenA2 = (n) => () => {
    const a = wahl([2, 3]), c = wahl([-2, 1]);
    const liste = mische([
      [`Liegt P(2|${4 * a + c}) auf y = ${a}x² ${c < 0 ? MINUS : '+'} ${Math.abs(c)}, so liegt auch Q(−2|${4 * a + c}) darauf.`, true],
      ['Durch zwei Punkte mit verschiedenen x-Werten über 0 geht genau eine Parabel y = ax² + c.', true],
      [`Die Parabel y = ${MINUS}${a}x² ${c < 0 ? MINUS : '+'} ${Math.abs(c)} erreicht y-Werte über ${n2t(c)}.`, false, MQ],
      [`Für jedes a geht y = ax² + ${Math.abs(c)} durch (0|${Math.abs(c)}).`, true],
      ['Aus einem einzigen Punkt kann man a und c von y = ax² + c bestimmen.', false, SV],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Prüfe jede Aussage mit einer Probe oder mit der Symmetrie zur y-Achse.'), { nachweis: [FREI('Symmetrie zur y-Achse, Scheitel S(0|c) und zwei Gleichungen für zwei Unbekannte.')] });
  };
  S(A2, 'F', [mFehlendY('F', zA2('F'), { x: () => zz(1, 3) }), mPunktprobe('F', zA2('F'), { x: () => zz(1, 2) }), mTabelle('F', () => wahl([par(2, 0, zz(0, 2)), par(-1, 0, 9), par(3, 0, 0)])), mPunktAufParabel('F', () => par(2, 0, zz(0, 1)), { x: () => wahl([1, 2]) }),
    mGlAusBild('F', () => par(wahl([2, 3]), 0, 0), { felder: ['a'], tipp: 'Lies den y-Wert bei x = 1 ab. Er ist die Zahl vor x².', beispiel: ['Bei x = 1 ist y = 4: y = 4x².'], schritt: (f) => `Bei x = 1 ist y = ${n2t(f.a)}.` }), mFehlendY('F', () => par(-1, 0, zz(9, 10)), { x: () => zz(1, 3) })]);
  S(A2, 'G', [mFehlendY('G', zA2('G'), { x: () => wahl([-3, -2, -1, 2]), bild: true }), mPunktprobe('G', zA2('G')), aBestimmen('G', false), mTabelle('G', zA2('G')), mFehlendX('G', () => par(wahl([2, -2, 3]), 0, zz(-2, 2)), { dx: [1, 2], bild: true }), urteilMinus('G')]);
  S(A2, 'M', [mPunktprobe('M', zA2('M'), { x: () => wahl([-2, 2, 4]) }), aBestimmen('M', true), mFehlendX('M', () => par(wahl([0.5, 2, -0.5]), 0, wahl([-2, 1, 3])), { dx: [2, 4] }), mFehlendY('M', zA2('M'), { x: () => wahl([-3, -1, 1.5, 3]) }), aUndC('M'), urteilA2('M')]);
  S(A2, 'E', [aBestimmen('E', false), zweiPunkte('E'), mFehlendX('E', () => par(wahl([0.5, -0.5, 2, -2]), 0, wahl([-2, 1, 3])), { art: wahl([0, 2]), dx: [2, 4] }), aussagenA2('E'), aBestimmen('E', true), urteilA2E('E')]);
  // Klasse 10 Kapitel 5 (ADR 0090) nutzt die Muster weiter: parabeln9(() => {}) liefert sie, ohne Aufgaben zu erzeugen.
  return { A_G, A_M, A_E, falscheC, aAusBild, aBestimmen, aUndC, amWeitesten, aussagenA, aussagenA2, aussagenC, aussagenCAllgemein, aussagenPunkt, bereichA, beschreibe, cBestimmen, cVon, falscheA, glAusPunkten, urteilA, urteilA2, urteilA2E, urteilEinsetzen, urteilMinus, urteilVerschiebung, vergleich, verschieben, verschiebenBild, zA, zA2, zA3, zC, zC3, zweiPunkte };
}
