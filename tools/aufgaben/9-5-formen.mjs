// Aufgaben zu 9.5.3 „Die Scheitelform“ (S1, S2), 9.5.4 „Die Normalform“ (N1, N2) und zum Abstecher 9.5.X1 „y = a(x − d)² + e“ (V1), ADR 0082.
// S1: Scheitel ablesen und zeichnen. S2: Scheitelform aus Schaubild oder Scheitel aufstellen (Heftaufgaben auf M und E).
// N1: Normalform in Scheitelform (F liest den Scheitel ab, G multipliziert als Lücke aus, M ergänzt quadratisch mit geradem p und nutzt die
// Symmetrie, E ungerades p und Fehlersuche; Heftaufgaben auf M und E). N2: Normalform aus Scheitelform oder Punkten.
// V1: ablesen, zeichnen, a aus Scheitel und einem Punkt; „a ausklammern“ nur auf E.
// „Scheitelform“, „Normalform“ und „quadratische Ergänzung“ stehen erst ab M im Text; auf F und G heißt es „Gleichung“.

import { S as S9, H, T, Z, opt, wahl, zz, mische, n2t, kn, kx, MINUS, pt, P, par, y, gl, sf, nf, pq, koeff, ausPQ, pbild, NAMEN, zahl, luecken, LK, termGl, lueckenNF, lueckenS,
  aw, aussagen, einfach, WERT, GL, GLEICH, BILD, FREI, SCHEITEL, PARAM, FORM, nurGanz } from './9-5-gemeinsam.mjs';
import { bildVon, rech, HW, lueckenGl, mTabelle, mScheitel, mScheitelMarkieren, mZeichne, mKarten, mZuordnen, mGlAusBild, mWahlAusBild, mPunktprobe, mFehlendY, mUrteilScheitel, urteil } from './9-5-muster.mjs';

const S1 = '9.5.3-S1', S2 = '9.5.3-S2', N1 = '9.5.4-N1', N2 = '9.5.4-N2', V1 = '9.5.X1-V1';
const VZ = 'koord-vorzeichen', DE = 'par-d-e-vertauscht', SVZ = 'par-scheitel-vorzeichen', AB = 'par-a-breiter', MQ = 'par-minus-quadrat', SV = 'sach-schritt-vergessen';
const QS = 'par-q-scheitel', EA = 'par-ergaenzung-abziehen', BM = 'binom-mittelglied', BV = 'binom-vorzeichen', QE = 'quad-ergaenzung-falsch';
const ohne0 = (l) => l.filter((x) => x !== 0);
const vz = (x) => (x < 0 ? MINUS : '+');
const glied = (x) => `${vz(x)} ${n2t(Math.abs(x))}`;
// Glied mit x: „+ 4x“, „− x“.
const gx = (p) => `${vz(p)} ${Math.abs(p) === 1 ? '' : n2t(Math.abs(p))}x`;

// ---------- Parabeln ziehen ----------
const dVon = (n) => (n === 'F' ? zz(1, 4) : n === 'G' ? wahl(ohne0([-4, -3, -2, -1, 1, 2, 3, 4])) : n === 'M' ? wahl([-4, -3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3, 4]) : wahl([-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, -3, 2]));
const eVon = (n) => (n === 'F' ? zz(0, 4) : n === 'G' ? zz(-4, 4) : n === 'M' ? wahl([-4, -3.5, -2, -1.5, -1, 0, 1, 1.5, 2, 3, 4.5]) : wahl([-4.25, -2.25, -1.75, -1, 0.75, 1.25, 2, 3.5]));
const zS = (n) => () => par(1, dVon(n), eVon(n));
// Ganze Zahlen für Bilder und Zeichnungen (der Scheitel liegt auf einem Gitterpunkt).
const zSg = (n) => () => par(1, n === 'F' ? zz(1, 3) : wahl([-3, -2, -1, 1, 2, 3]), n === 'F' ? zz(0, 3) : zz(-3, 3));
const zS3 = (n) => () => { const ps = mische(n === 'F' ? [[1, 0], [2, 1], [3, 2], [1, 3], [2, 0], [3, 1]] : [[-2, 1], [1, -2], [2, 1], [-1, -2], [3, 0], [0, -3], [-3, 2]]).slice(0, 3); return ps.map(([d, e]) => par(1, d, e)); };
const zV = (n) => () => par(n === 'F' ? wahl([2, -1]) : n === 'G' ? wahl([-1, 2, -2, 0.5]) : wahl([-2, -0.5, 0.5, 2, 3, -3, 1.5]), n === 'F' ? zz(1, 3) : wahl([-2, -1, 1, 2, 3]), n === 'F' ? zz(0, 4) : zz(-3, 4));
const falscheS = (f) => [[par(f.a, -f.d, f.e), SVZ], [par(f.a, f.e, f.d), DE], [par(f.a, f.d, -f.e), VZ], [par(-f.a, f.d, f.e), MQ]];
// Die Scheitelform kurz beschrieben: „um 2 nach rechts und 3 nach unten“.
const verschiebung = (d, e) => [d ? `um ${n2t(Math.abs(d))} nach ${d > 0 ? 'rechts' : 'links'}` : null, e ? `um ${n2t(Math.abs(e))} nach ${e > 0 ? 'oben' : 'unten'}` : null].filter(Boolean).join(' und ');

export function formen9(S = S9) {
  // ---------- S1 ----------
  const achse = (n) => () => {
    const f = zS(n)();
    return luecken(Z(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Gib die Gleichung ihrer Symmetrieachse an.'), 'x = {{d}}'), { d: LK(f.d, [[-f.d, SVZ], [f.e, DE]]) },
      H(n, 'Die Symmetrieachse ist die senkrechte Gerade durch den Scheitelpunkt.', ['Bei y = (x − 4)² + 1 ist die Symmetrieachse x = 4.', 'Bei y = (x − 6)² + 2 ist die Symmetrieachse x = 6.'], `Der Scheitel ist ${P('S', f.d, f.e)}.`), { nachweis: [SCHEITEL(f, 'd')] });
  };
  const beschreibeVerschiebung = (n) => () => {
    const f = zS(n)();
    if (f.e === 0) return null;
    return aw(T(n, `Die Parabel zu ${gl(f)} entsteht aus der Normalparabel.`, 'Kreuze an, wie die Normalparabel verschoben wird.'),
      [opt(`${verschiebung(f.d, f.e)}`.replace(/^./, (c) => c.toUpperCase()) + '.', true), opt(`${verschiebung(-f.d, f.e)}`.replace(/^./, (c) => c.toUpperCase()) + '.', false, SVZ),
        opt(`${verschiebung(f.d, -f.e)}`.replace(/^./, (c) => c.toUpperCase()) + '.', false, VZ), opt(`${verschiebung(f.e, f.d)}`.replace(/^./, (c) => c.toUpperCase()) + '.', false, DE)],
      H(n, 'Die Zahl in der Klammer verschiebt nach links oder rechts, die Zahl dahinter nach oben oder unten.'), { nachweis: [SCHEITEL(f)] });
  };
  const symmetriePunkte = (n) => () => {
    const f = par(1, wahl([-2.5, -1.5, -1, 1.5, 2, 3]), wahl([-3, -1, 2])), dx = wahl([2, 3]), x1 = f.d - dx, x2 = f.d + dx, w = y(f, x1);
    return zahl(T(n, `Die Punkte ${P('P', x1, w)} und ${P('Q', x2, w)} liegen auf einer Parabel mit der Gleichung y = (x − d)² + e.`, 'Bestimme die x-Koordinate des Scheitelpunkts.'), f.d,
      [[(x2 - x1) / 2, 'sach-frage-verfehlt'], [x1 + x2, 'sach-schritt-vergessen'], [-f.d, SVZ]],
      H(n, 'Die beiden Punkte haben denselben y-Wert. Der Scheitel liegt genau in der Mitte zwischen ihnen.'), { nachweis: [WERT(f, x1, w, null), WERT(f, x2, w, null), SCHEITEL(f), PARAM(f, 'd')] });
  };
  const verschobenerScheitel = (n) => () => {
    const g = zS('G')(), k = wahl([-3, -2, 2, 3]), m = wahl([-4, -1, 2, 5]), f = par(1, g.d + k, g.e + m);
    return lueckenS(T(n, `Die Parabel ${NAMEN[0]} hat die Gleichung ${gl(g)}. Die Parabel ${NAMEN[1]} entsteht, wenn du ${NAMEN[0]} ${verschiebung(k, m)} verschiebst.`, `Gib den Scheitelpunkt von ${NAMEN[1]} an.`), f,
      [[g.d - k, SVZ], [g.d, SV]], [[g.e - m, VZ], [g.e, SV]], H(n, `Lies zuerst den Scheitel von ${NAMEN[0]} ab. Verschiebe dann den Scheitel.`), { nachweis: [SCHEITEL(g)] });
  };
  const aussagenS = (n, allgemein) => () => {
    const f = zSg('G')(), d = f.d, e = f.e;
    // Bei d = e stimmt auch die Aussage mit vertauschter Verschiebung (aufgefallen in Klasse 10 Kapitel 7, ADR 0092): neu ziehen.
    if (!allgemein && d === e) return null;
    const liste = mische(allgemein ? [
      ['Jede Parabel y = (x − d)² + e ist eine verschobene Normalparabel.', true],
      ['Bei y = (x + d)² + e mit positivem d liegt der Scheitel rechts von der y-Achse.', false, SVZ],
      ['Ist e negativ, hat die Parabel y = (x − d)² + e zwei Nullstellen.', true],
      ['Die Symmetrieachse von y = (x − d)² + e ist die Gerade x = e.', false, DE],
      ['Zwei Parabeln mit demselben Scheitel und a = 1 sind gleich.', true],
    ] : [
      [`Die Parabel ist symmetrisch zur Geraden x = ${n2t(d)}.`, true],
      [`Ihr Scheitel liegt bei ${pt(-d, e)}.`, false, SVZ],
      [`Ihr tiefster Punkt hat den y-Wert ${n2t(e)}.`, true],
      [`Sie ist die Normalparabel, ${verschiebung(e, d)} verschoben.`, false, DE],
      [`Sie geht durch den Punkt ${pt(d + 1, e + 1)}.`, true],
    ]).slice(0, 4);
    return aussagen(T(n, allgemein ? 'Kreuze alle richtigen Aussagen an.' : `Eine Parabel hat die Gleichung ${gl(f)}.`, allgemein ? null : 'Kreuze alle richtigen Aussagen an.'), liste,
      H(n, 'Lies den Scheitel ab. Probiere allgemeine Aussagen mit Zahlen aus.'), { nachweis: [FREI('Die Aussagen folgen aus dem Scheitel S(d|e) der Normalparabel.')] });
  };
  S(S1, 'F', [mScheitel('F', zSg('F')), mScheitel('F', zSg('F'), { ausBild: true }), mZeichne('F', zSg('F')), mScheitelMarkieren('F', zSg('F')), mZuordnen('F', zS3('F')), mKarten('F', zSg('F'), falscheS)]);
  S(S1, 'G', [mScheitel('G', zS('G')), mScheitelMarkieren('G', zSg('G')), mZuordnen('G', zS3('G')), mZeichne('G', zSg('G')), achse('G'), mUrteilScheitel('G', zS('G'))]);
  S(S1, 'M', [mScheitel('M', zS('M')), mKarten('M', zSg('M'), falscheS), beschreibeVerschiebung('M'), mZeichne('M', zSg('M')), mZuordnen('M', zS3('M')), aussagenS('M', false)]);
  S(S1, 'E', [mScheitel('E', zS('E')), symmetriePunkte('E'), mKarten('E', zSg('E'), falscheS), mUrteilScheitel('E', zS('E')), verschobenerScheitel('E'), aussagenS('E', true)]);

  // ---------- S2 ----------
  const ausScheitel = (n, a = 1) => () => {
    const f = par(a, (n === 'F' ? zSg('F') : zS(n))().d, (n === 'F' ? zSg('F') : zS(n))().e);
    const text = T(n, `Eine ${a === -1 ? 'nach unten geöffnete ' : ''}Normalparabel hat den Scheitelpunkt ${P('S', f.d, f.e)}.`, einfach(n) ? 'Ergänze ihre Gleichung.' : 'Gib ihre Gleichung in der Scheitelform an.');
    const tipp = H(n, 'Setze den Scheitel S(d|e) in y = (x − d)² + e ein. Ist d negativ, wird aus dem Minus ein Plus.', ['S(4|2): y = (x − 4)² + 2.', 'S(1|5): y = (x − 1)² + 5.'], `${gl(f)}.`);
    if (einfach(n)) return lueckenGl(text, f, ['d', 'e'], { d: [[Math.abs(f.e), DE]], e: [[Math.abs(f.d), DE]] }, tipp, { bild: bildVon(f), nachweis: [SCHEITEL(f)] });
    return termGl(text, f, [[par(a, -f.d, f.e), SVZ], [par(a, f.e, f.d), DE], [par(a, f.d, -f.e), VZ], ...(a === -1 ? [[par(1, f.d, f.e), MQ]] : [])], tipp, { nachweis: [SCHEITEL(f)] });
  };
  const verschiebeNormal = (n) => () => {
    const f = (n === 'F' ? zSg('F') : zS(n))();
    if (f.e === 0) return null;
    const text = T(n, `Die Normalparabel wird ${verschiebung(f.d, f.e)} ${n === 'F' ? 'geschoben' : 'verschoben'}.`, einfach(n) ? 'Ergänze die Gleichung der neuen Parabel.' : 'Gib die Gleichung der neuen Parabel in der Scheitelform an.');
    const tipp = H(n, 'Nach rechts heißt: Minus in der Klammer. Nach oben heißt: Plus hinter der Klammer.', ['2 nach rechts und 5 nach oben: y = (x − 2)² + 5.'], `Der neue Scheitel ist ${P('S', f.d, f.e)}.`);
    if (einfach(n)) return lueckenGl(text, f, ['d', 'e'], { d: [[Math.abs(f.e), DE]], e: [[Math.abs(f.d), DE]] }, tipp, { ...(n === 'F' ? { bild: bildVon(f) } : {}), nachweis: [SCHEITEL(f)] });
    return termGl(text, f, [[par(1, -f.d, f.e), SVZ], [par(1, f.e, f.d), DE], [par(1, f.d, -f.e), VZ]], tipp, { nachweis: [SCHEITEL(f)] });
  };
  const urteilAufstellen = (n) => () => {
    const f = zS(n)(), stimmt = zz(1, 4) === 1, g = stimmt ? f : par(1, -f.d, f.e);
    if (!stimmt && f.d === 0) return null;
    return urteil(n, `Die Normalparabel mit dem Scheitel ${P('S', f.d, f.e)} hat die Gleichung ${gl(g)}.`,
      stimmt ? `Das stimmt. In der Klammer steht x − d mit d = ${n2t(f.d)}.` : `Das stimmt nicht. Die Gleichung ist ${gl(f)}.`,
      [stimmt ? [`Das stimmt nicht. Die Gleichung ist ${gl(par(1, -f.d, f.e))}.`, SVZ] : ['Das stimmt.', SVZ], [`Das stimmt nicht. Die Gleichung ist ${gl(par(1, f.e, f.d))}.`, DE]],
      H(n, 'Setze den Scheitel in y = (x − d)² + e ein. Prüfe mit dem Scheitel: Für x = d ist die Klammer 0.', ['Bei S(5|1) heißt die Gleichung y = (x − 5)² + 1.', 'Bei S(−5|2) heißt die Gleichung y = (x + 5)² + 2.']), { nachweis: [SCHEITEL(f)] });
  };
  const heftS2 = (n) => () => {
    const f = n === 'M' ? zSg('M')() : par(-1, wahl([-2, -1, 1, 2, 3]), wahl([1, 2, 3, 4])), y0 = y(f, 0);
    return luecken(Z(`Im Heft: Zeichne die ${f.a === -1 ? 'nach unten geöffnete ' : ''}Normalparabel mit dem Scheitelpunkt ${P('S', f.d, f.e)} in ein Koordinatensystem.`,
      'Stelle ihre Gleichung in der Scheitelform auf und berechne den Punkt, in dem sie die y-Achse trifft.', 'Kontrollwert: (0|{{k}})'),
    { k: LK(y0, [[y(par(f.a, -f.d, f.e), 0) === y0 ? NaN : y(par(f.a, -f.d, f.e), 0), SVZ], [f.e, QS]]) },
    H(n, 'Setze den Scheitel in die Scheitelform ein. Setze dann x = 0 ein.', null, `${gl(f)}. Für x = 0: ${rech(f, 0)} = ${n2t(y0)}.`), { nachweis: [SCHEITEL(f), WERT(f, 0, y0, { luecke: 'k' })] });
  };
  const ausZweiPunkten = (n) => () => {
    const f = par(1, wahl([-2, -1, 1, 2, 3]), wahl([-4, -2, 1, 3])), dx = wahl([1, 2, 3]), w = y(f, f.d + dx);
    return termGl(T(n, `Eine Normalparabel geht durch die Punkte ${P('P', f.d - dx, w)} und ${P('Q', f.d + dx, w)}.`, 'Gib ihre Gleichung in der Scheitelform an.'), f,
      [[par(1, f.d, w), QS], [par(1, -f.d, f.e), SVZ], [par(1, f.d, w - dx), 'pyth-verdoppelt']],
      H(n, 'Der Scheitel liegt in der Mitte zwischen P und Q. Setze dann einen Punkt ein und rechne e aus.'), { nachweis: [WERT(f, f.d - dx, w, null), WERT(f, f.d + dx, w, null)] });
  };
  const aussagenS2 = (n) => () => {
    const d = wahl([2, 3]), e = wahl([-1, 4]);
    const liste = mische([
      ['Zu jedem Punkt S gibt es genau eine Normalparabel mit dem Scheitel S.', true],
      [`Die Parabel zu y = (x + ${d})² ${glied(e)} hat den Scheitel ${P('S', d, e)}.`, false, SVZ],
      ['Zu zwei Punkten mit demselben y-Wert kennt man die Symmetrieachse der Parabel.', true],
      [`Die Normalparabel mit dem Scheitel ${P('S', d, e)} geht durch ${pt(d + 2, e + 2)}.`, false, 'pyth-verdoppelt'],
      [`Die Normalparabel mit dem Scheitel ${P('S', d, e)} geht durch ${pt(d - 2, e + 4)}.`, true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Stelle zu jedem Scheitel die Scheitelform auf und mache die Punktprobe.'), { nachweis: [FREI('Die Normalparabel mit S(d|e) ist y = (x − d)² + e; 2² = 4.')] });
  };
  const wahlS = (f) => [[par(1, -f.d, f.e), SVZ], [par(1, f.e, f.d), DE], [par(1, f.d, -f.e), VZ]];
  S(S2, 'F', [mGlAusBild('F', zSg('F')), ausScheitel('F'), mWahlAusBild('F', zSg('F'), wahlS), mGlAusBild('F', () => par(1, zz(1, 4), 0), { felder: ['d'] }), verschiebeNormal('F'), mWahlAusBild('F', () => par(1, zz(1, 3), zz(1, 3)), wahlS)]);
  S(S2, 'G', [ausScheitel('G'), mWahlAusBild('G', zSg('G'), wahlS), verschiebeNormal('G'), mGlAusBild('G', zSg('G')), ausScheitel('G', -1), urteilAufstellen('G')]);
  S(S2, 'M', [ausScheitel('M'), mGlAusBild('M', zSg('M')), verschiebeNormal('M'), mWahlAusBild('M', zSg('M'), wahlS), heftS2('M'), urteilAufstellen('M')]);
  S(S2, 'E', [ausScheitel('E', -1), ausZweiPunkten('E'), heftS2('E'), urteilAufstellen('E'), mGlAusBild('E', () => par(wahl([1, -1]), wahl([-3, -2, 2, 3]), wahl([-3, -1, 2, 4]))), aussagenS2('E')]);

  // ---------- N1 ----------
  const zN = (n) => () => (n === 'F' ? par(1, zz(1, 3), zz(0, 3)) : n === 'G' ? par(1, wahl([-3, -2, -1, 1, 2, 3]), zz(-4, 4)) : n === 'M' ? par(1, wahl([-4, -3, -2, -1, 1, 2, 3, 4]), wahl([-5, -3, -2, -1, 1, 2, 4])) : par(1, wahl([-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]), wahl([-4.25, -2.25, -0.25, 0.75, 1.75])));
  const scheitelBildNF = (n) => () => {
    const f = zN(n)();
    return lueckenS(T(n, `Das Bild zeigt die Parabel zu ${gl(f, 'normal')}.`, 'Gib die Koordinaten des Scheitelpunkts an.'), f, [[-f.d, SVZ]], [[pq(f)[1], QS], [-f.e, VZ]],
      H(n, 'Suche den tiefsten Punkt der Parabel im Bild. Lies seine Koordinaten ab.', ['Liegt der tiefste Punkt bei x = 2 und y = 1, ist S(2|1).'], `Der Scheitel ist ${P('S', f.d, f.e)}.`), { bild: bildVon(f), nachweis: [SCHEITEL(f)] });
  };
  const ausmultiplizieren = (n, mitBild) => () => {
    const f = zN(n)(), [p, q] = pq(f);
    return lueckenNF(T(n, `${mitBild ? 'Das Bild zeigt die Parabel zu' : 'Eine Parabel hat die Gleichung'} ${gl(f)}.`, n === 'F' || n === 'G' ? 'Multipliziere die Klammer aus und ergänze.' : 'Gib die Normalform an.'), f,
      [[Math.abs(f.d), 'binom-mittelglied-halb']], [[f.e, BM], [Math.abs(f.d * f.d - f.e), BV], [f.d * f.d, SV]],
      H(n, einfach(n) ? 'Löse die Klammer auf: (x − d)² = x² − 2dx + d².' : 'Nutze die binomische Formel: (x − d)² = x² − 2dx + d².', ['(x − 4)² + 1 = x² − 8x + 16 + 1 = x² − 8x + 17.'], `${gl(f)} = x² ${gx(p)} ${glied(f.d * f.d)} ${glied(f.e)}.`.replace(/ \+ 0\./, '.')),
      { ...(mitBild ? { bild: bildVon(f) } : {}), nachweis: [GLEICH(sf(f), nf(f))] });
  };
  const ergaenzeLuecken = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f), h = p / 2;
    return lueckenGl(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Wandle sie mit der quadratischen Ergänzung in die Scheitelform um.'), f, ['d', 'e'],
      { d: [[Math.abs(p), QE], [Math.abs(h * h), QE]], e: [[Math.abs(q), QS], [Math.abs(q + h * h), EA]] },
      H(n, 'Ergänze (p : 2)² und ziehe es gleich wieder ab.', ['x² − 6x + 5 = x² − 6x + 9 − 9 + 5 = (x − 3)² − 4.'], `${nf(f)} = x² ${gx(p)} + ${n2t(h * h)} ${MINUS} ${n2t(h * h)} ${glied(q)} = ${sf(f)}.`), { nachweis: [GLEICH(nf(f), sf(f))] });
  };
  const ergaenzeTerm = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f), h = p / 2;
    return termGl(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Gib ihre Scheitelform an.'), f,
      [[par(1, f.d, q), QS], [par(1, f.d, q + h * h), EA], [par(1, -f.d, f.e), SVZ], [ausPQ(p / 2, q), QE]],
      H(n, 'Ergänze (p : 2)² und ziehe es wieder ab. Fasse dann zur Klammer zusammen.', null, `x² ${gx(p)} + ${n2t(h * h)} ${MINUS} ${n2t(h * h)} ${glied(q)} = ${sf(f)}.`), { nachweis: [GLEICH(nf(f), sf(f))] });
  };
  const scheitelAusNF = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f);
    return lueckenS(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Bestimme ihren Scheitelpunkt.'), f, [[-f.d, SVZ], [-p, QS]], [[q, QS], [q + (p / 2) ** 2, EA]],
      H(n, 'Wandle mit der quadratischen Ergänzung in die Scheitelform um. Lies dann den Scheitel ab.', null, `${gl(f, 'normal')} = ${sf(f)}.`), { nachweis: [SCHEITEL(f)] });
  };
  const mitteNullstellen = (n) => () => {
    const x1 = zz(-4, 2), x2 = x1 + 2 * zz(1, 3), d = (x1 + x2) / 2, f = par(1, d, -(((x2 - x1) / 2) ** 2));
    return zahl(T(n, `Die Parabel zu ${gl(f, 'normal')} hat die Nullstellen ${n2t(x1)} und ${n2t(x2)}.`, 'Bestimme die x-Koordinate des Scheitelpunkts.'), d,
      [[(x2 - x1) / 2, 'sach-frage-verfehlt'], [x1 + x2, SV], [-d, SVZ]], H(n, 'Die Parabel ist symmetrisch. Der Scheitel liegt genau in der Mitte zwischen den Nullstellen.', null, `(${n2t(x1)} + ${n2t(x2)}) : 2 = ${n2t(d)}.`),
      { bild: bildVon(f, { punkte: [{ n: 'N₁', x: x1, y: 0 }, { n: 'N₂', x: x2, y: 0 }] }), nachweis: [WERT(f, x1, 0, null), WERT(f, x2, 0, null), PARAM(f, 'd')] });
  };
  const heftN1 = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f);
    return luecken(Z(`Im Heft: Wandle ${gl(f, 'normal')} mit der quadratischen Ergänzung in die Scheitelform um.`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Kontrollwert: S({{x}}|{{y}})'),
      { x: LK(f.d, [[-f.d, SVZ]]), y: LK(f.e, [[q, QS], [q + (p / 2) ** 2, EA]]) }, H(n, 'Ergänze (p : 2)² und ziehe es wieder ab.', null, `x² ${gx(p)} + ${n2t((p / 2) ** 2)} ${MINUS} ${n2t((p / 2) ** 2)} ${glied(q)} = ${sf(f)}.`),
      { nachweis: [SCHEITEL(f, 'x', 'y'), GLEICH(nf(f), sf(f))] });
  };
  const fehlerzeile = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f), h = p / 2, art = wahl(['abziehen', 'haelfte', 'vorzeichen']);
    const zeilen = [`y = ${nf(f)}`, `y = x² ${gx(p)} + ${n2t(h * h)} ${MINUS} ${n2t(h * h)} ${glied(q)}`, `y = ${sf(f)}`];
    let falsch = 1;
    if (art === 'abziehen') zeilen[1] = `y = x² ${gx(p)} + ${n2t(h * h)} ${glied(q)}`, zeilen[2] = `y = ${sf(par(1, f.d, q))}`;
    if (art === 'haelfte') zeilen[1] = `y = x² ${gx(p)} + ${n2t(p * p)} ${MINUS} ${n2t(p * p)} ${glied(q)}`, zeilen[2] = `y = ${sf(par(1, -p, q - p * p))}`;
    if (art === 'vorzeichen') falsch = 2, zeilen[2] = `y = ${sf(par(1, -f.d, f.e))}`;
    const k = ['Zeile 1', 'Zeile 2', 'Zeile 3'];
    return aw(Z(`${wahl(['Lea', 'Tim', 'Ida', 'Max'])} wandelt in die Scheitelform um:`, ...zeilen.map((z, i) => `${k[i]}: ${z}`), 'Gib die Zeile mit dem ersten Fehler an.'),
      [opt(`In ${k[falsch]}.`, true), opt(`In ${k[falsch === 1 ? 2 : 1]}.`, false, art === 'vorzeichen' ? SVZ : art === 'abziehen' ? EA : QE), opt('Die Rechnung ist richtig.', false, art === 'vorzeichen' ? SVZ : art === 'abziehen' ? EA : QE)],
      H(n, 'Prüfe jede Zeile: Ergänzt wird (p : 2)², und es wird gleich wieder abgezogen. Prüfe am Ende das Vorzeichen in der Klammer.'), { nachweis: [GLEICH(nf(f), sf(f)), FREI(`Der Fehler steckt in Zeile ${falsch + 1}.`)] });
  };
  const qBeruehrt = (n) => () => {
    const p = wahl([-8, -6, -5, -3, 3, 4, 7, 10]), q = (p / 2) ** 2, f = ausPQ(p, q);
    return zahl(T(n, `Der Scheitelpunkt der Parabel y = x² ${gx(p)} + q soll auf der x-Achse liegen.`, 'Bestimme q.'), q, [[p * p, QE], [Math.abs(p / 2), QE], [-q, VZ]],
      H(n, 'Wandle in die Scheitelform um. Der y-Wert des Scheitels muss 0 sein.'), { nachweis: [SCHEITEL(f), { art: 'pq', f: nf(f), was: 'q' }] });
  };
  const aussagenN1 = (n) => () => {
    const p = wahl([-6, -4, 4, 8]), q = wahl([-3, 2, 5]);
    const liste = mische([
      ['Bei y = x² + px + q hat der Scheitelpunkt immer den x-Wert −p : 2.', true],
      ['Bei y = x² + px + q ist q der y-Wert des Scheitelpunkts.', false, QS],
      [`Die Parabel zu y = x² ${gx(p)} + ${n2t((p / 2) ** 2)} berührt die x-Achse.`, true],
      ['Ist p = 0, liegt der Scheitel auf der y-Achse.', true],
      [`Bei y = x² ${gx(p)} ${glied(q)} liegt der Scheitel bei x = ${n2t(-p)}.`, false, QE],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Wandle allgemein um: x² + px + q = (x + p : 2)² − (p : 2)² + q.'), { nachweis: [FREI('Aus x² + px + q = (x + p⁄2)² + q − (p⁄2)² folgt S(−p⁄2|q − (p⁄2)²).')] });
  };
  const urteilBinom = (n, art) => () => {
    const f = zN(n === 'E' ? 'M' : n)(), [p, q] = pq(f);
    if (f.d * f.d + f.e === 0) return null;
    if (art === 'mittel') return urteil(n, `${gl(f)} heißt ausmultipliziert y = x² ${glied(f.d * f.d + f.e)}.`, `Das stimmt nicht. Es fehlt das Glied mit x: y = ${nf(f)}.`,
      [['Das stimmt.', BM], [`Das stimmt nicht. Das Glied mit x hat das andere Vorzeichen: y = x² ${gx(-p)} ${glied(q)}.`.replace('+ 0.', '.'), BV]], H(n, 'Nutze die binomische Formel. (x − d)² hat drei Glieder.', ['(x − 5)² = x² − 10x + 25.', '(x + 6)² = x² + 12x + 36.']), { nachweis: [GLEICH(sf(f), nf(f))] });
    return urteil(n, `${gl(f)} heißt ausmultipliziert y = x² ${gx(-p)} ${glied(q)}.`, `Das stimmt nicht. Das Vorzeichen bei x ist falsch: y = ${nf(f)}.`,
      [['Das stimmt.', BV], [`Das stimmt nicht. Das Glied mit x fällt ganz weg: y = x² ${glied(f.d * f.d + f.e)}.`, BM]], H(n, '(x − d)² = x² − 2dx + d². Achte auf das Minus.', ['(x − 5)² = x² − 10x + 25.', '(x + 6)² = x² + 12x + 36.']), { nachweis: [GLEICH(sf(f), nf(f))] });
  };
  const falscheN = (f) => [[par(1, -f.d, f.e), SVZ], [par(1, f.d, pq(f)[1]), QS], [par(1, f.d, -f.e), VZ], [par(1, f.e, f.d), DE]];
  S(N1, 'F', [scheitelBildNF('F'), mTabelle('F', zN('F'), { form: 'normal' }), ausmultiplizieren('F', true), scheitelBildNF('F'), mZuordnen('F', () => [par(1, 1, 0), par(1, 2, 1), par(1, 3, 0)].map((f, i) => (i === 0 ? par(1, zz(1, 3), zz(0, 1)) : f)), { form: 'normal', tipp: 'Rechne für jede Gleichung den y-Wert bei x = 0 aus. Suche diesen Punkt im Bild.' }), mKarten('F', zN('F'), falscheN, { form: 'normal', tipp: 'Setze x = 0 ein. Dort trifft die Parabel die y-Achse.', schritt: (f) => `Für x = 0 ist y = ${n2t(y(f, 0))}.` })]);
  S(N1, 'G', [ausmultiplizieren('G', false), scheitelBildNF('G'), mZuordnen('G', zS3('G'), { form: 'normal', tipp: 'Rechne für jede Gleichung den y-Wert bei x = 0 aus. Suche diesen Punkt im Bild.' }), mTabelle('G', zN('G'), { form: 'normal' }), mWahlAusBild('G', zN('G'), falscheN, { form: 'normal', tipp: 'Lies den Punkt auf der y-Achse ab. Er gehört zur Zahl ohne x.' }), urteilBinom('G', 'mittel')]);
  S(N1, 'M', [ergaenzeLuecken('M'), ergaenzeTerm('M'), scheitelAusNF('M'), mitteNullstellen('M'), heftN1('M'), fehlerzeile('M')]);
  S(N1, 'E', [ergaenzeTerm('E'), scheitelAusNF('E'), heftN1('E'), fehlerzeile('E'), qBeruehrt('E'), aussagenN1('E')]);

  // ---------- N2 ----------
  const achsenpunkt = (n) => () => {
    const f = zN(n)(), q = y(f, 0);
    return luecken(Z(T(n, `Das Bild zeigt die Parabel zu ${gl(f, 'normal')}.`, 'Gib den Punkt an, in dem sie die y-Achse trifft.'), 'P(0|{{q}})'), { q: LK(q, [[f.e, QS], [-q, VZ]]) },
      H(n, 'Auf der y-Achse ist x = 0. Setze x = 0 ein oder lies im Bild ab.', ['Bei y = x² − 2x + 3 ist der Punkt P(0|3).'], `Für x = 0 ist y = ${n2t(q)}.`), { bild: bildVon(f), nachweis: [WERT(f, 0, q, { luecke: 'q' })] });
  };
  const ausScheitelNF = (n) => () => {
    const f = zN(n)(), [p, q] = pq(f);
    const text = T(n, `Eine Normalparabel hat den Scheitelpunkt ${P('S', f.d, f.e)}.`, einfach(n) ? 'Ergänze ihre Gleichung in der Form y = x² + px + q.' : 'Gib ihre Gleichung in der Normalform an.');
    const tipp = H(n, 'Stelle zuerst die Gleichung mit der Klammer auf. Multipliziere dann aus.', ['S(4|1): y = (x − 4)² + 1 = x² − 8x + 17.'], `${gl(f)} = ${nf(f)}.`);
    if (einfach(n)) return lueckenNF(text, f, [[Math.abs(f.d), 'binom-mittelglied-halb']], [[f.e, BM], [Math.abs(f.d * f.d - f.e), BV]], tipp, { bild: bildVon(f), nachweis: [SCHEITEL(f)] });
    return termGl(text, f, [[par(1, -f.d, f.e), SVZ], [par(1, f.d, f.e - f.d * f.d), BM]], tipp, { form: 'normal', nachweis: [SCHEITEL(f)] });
  };
  const nfTerm = (n, a = 1) => () => {
    const g = zN(n)(), f = par(a, g.d, g.e);
    return termGl(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, `Gib ihre Gleichung in der Form y = ${a === 1 ? 'x²' : 'ax²'} + ${a === 1 ? 'px + q' : 'bx + c'} an.`), f,
      [[par(a, f.d, f.e - a * f.d * f.d), BM], [par(a, -f.d, f.e), BV], ...(a !== 1 ? [[par(1, f.d, f.e + (a - 1) * f.d * f.d), 'binom-vorzahl-quadrat']] : [])],
      H(n, a === 1 ? 'Nutze die binomische Formel und fasse zusammen.' : 'Multipliziere zuerst die Klammer aus. Nimm dann jedes Glied mit a mal.', null, `${gl(f)} = ${nf(f)}.`), { form: 'normal', nachweis: [GLEICH(sf(f), nf(f))] });
  };
  const qBestimmen = (n, was = 'q') => () => {
    const f = n === 'G' ? par(1, wahl([-2, -1, 1, 2]), zz(-3, 3)) : zN('M')(), [p, q] = pq(f), x = wahl(n === 'G' ? [1, 2, 3] : [-2, -1, 1, 2, 3]), w = y(f, x);
    if (was === 'p' && x === 0) return null;
    if (was === 'q') return zahl(T(n, `Der Punkt ${P('P', x, w)} liegt auf der Parabel y = x² ${gx(p)} + q.`, 'Bestimme q.'), q,
      nurGanz(n, [[w - x * x - p, 'fkt-xy-vertauscht'], [w + x * x + p * x, VZ], [w - x * x, SV]].filter(([v]) => v !== q)),
      H(n, 'Setze die Koordinaten von P ein. Löse dann nach q auf.', ['P(1|5) und y = x² + 2x + q: 5 = 1 + 2 + q, also q = 2.'], `${n2t(w)} = ${kn(x)}² ${glied(p)} · ${kn(x)} + q, also q = ${n2t(q)}.`), { nachweis: [WERT(f, x, w, null), { art: 'pq', f: nf(f), was: 'q' }] });
    return zahl(T(n, `Der Punkt ${P('P', x, w)} liegt auf der Parabel y = x² + px ${glied(q)}.`, 'Bestimme p.'), p, [[(w - q) / x, SV], [(w - x * x + q) / x, VZ], [-p, VZ]],
      H(n, 'Setze die Koordinaten von P ein. Löse dann nach p auf.', null, `${n2t(w)} = ${n2t(x * x)} + p · ${kn(x)} ${glied(q)}, also p = ${n2t(p)}.`), { nachweis: [WERT(f, x, w, null), { art: 'pq', f: nf(f), was: 'p' }] });
  };
  const pqAusScheitel = (n) => () => {
    const f = zN('M')(), [p, q] = pq(f);
    return luecken(Z(T(n, `Die Parabel y = x² + px + q hat den Scheitelpunkt ${P('S', f.d, f.e)}.`, 'Bestimme p und q.'), 'p = {{p}}', 'q = {{q}}'),
      { p: LK(p, [[-p, SVZ], [f.d, QS]]), q: LK(q, [[f.e, QS], [f.e - f.d * f.d, BM]]) }, H(n, 'Stelle die Scheitelform auf und multipliziere aus.'), { nachweis: [{ art: 'pq', f: nf(f), was: 'p', luecke: 'p' }, { art: 'pq', f: nf(f), was: 'q', luecke: 'q' }, SCHEITEL(f)] });
  };
  const zweiPunkteNF = (n) => () => {
    const f = zN('M')(), [x1, x2] = mische([-2, -1, 1, 2, 3]).slice(0, 2), w1 = y(f, x1), w2 = y(f, x2);
    return termGl(T(n, `Die Punkte ${P('P', x1, w1)} und ${P('Q', x2, w2)} liegen auf einer Parabel y = x² + px + q.`, 'Bestimme ihre Gleichung in der Normalform.'), f,
      [[par(1, -f.d, f.e), SVZ], [par(1, f.d, -f.e), VZ]], H(n, 'Setze beide Punkte ein. Du bekommst zwei Gleichungen für p und q. Ziehe sie voneinander ab.'), { form: 'normal', nachweis: [WERT(f, x1, w1, null), WERT(f, x2, w2, null)] });
  };
  const symmetrieNF = (n) => () => {
    const f = par(1, wahl([-3, -2, -1, 1, 2, 3]), wahl([-4, -2, 1, 3])), q = y(f, 0), x2 = 2 * f.d;
    return termGl(T(n, `Eine Normalparabel geht durch ${P('P', 0, q)} und ${P('Q', x2, q)}.`, 'Gib ihre Gleichung in der Normalform an.'), f,
      [[par(1, -f.d, q - f.d * f.d), SVZ], [par(1, x2, q - x2 * x2), 'sach-frage-verfehlt']], H(n, 'P und Q haben denselben y-Wert. Der Scheitel liegt in der Mitte. Der Punkt P liefert q.'), { form: 'normal', nachweis: [WERT(f, 0, q, null), WERT(f, x2, q, null)] });
  };
  const aussagenN2 = (n) => () => {
    const d = wahl([2, 3]), e = wahl([-1, 2]);
    const liste = mische([
      ['Jede Normalparabel lässt sich in der Form y = x² + px + q schreiben.', true],
      ['Bei y = x² + px + q schneidet die Parabel die y-Achse im Punkt (0|q).', true],
      [`Die Normalform von y = (x − ${d})² ${glied(e)} ist y = x² ${glied(d * d + e)}.`, false, BM],
      [`Die Normalform von y = (x − ${d})² ${glied(e)} ist y = x² + ${2 * d}x ${glied(d * d + e)}.`, false, BV],
      ['Aus einem einzigen Punkt kann man p und q bestimmen.', false, SV],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Multipliziere die Scheitelform aus. Setze x = 0 ein.'), { nachweis: [FREI('(x − d)² + e = x² − 2dx + d² + e; für x = 0 ist y = q.')] });
  };
  S(N2, 'F', [ausmultiplizieren('F', true), achsenpunkt('F'), mTabelle('F', zN('F'), { form: 'normal' }), mPunktprobe('F', zN('F'), { form: 'normal', x: () => zz(1, 3) }), mKarten('F', zN('F'), falscheN, { form: 'normal', tipp: 'Setze x = 0 ein. Dort trifft die Parabel die y-Achse.', schritt: (f) => `Für x = 0 ist y = ${n2t(y(f, 0))}.` }), mFehlendY('F', zN('F'), { form: 'normal', x: () => zz(0, 4) })]);
  S(N2, 'G', [ausmultiplizieren('G', false), mFehlendY('G', zN('G'), { form: 'normal', x: () => wahl([-2, -1, 2, 3]), bild: true }), ausScheitelNF('G'), mPunktprobe('G', zN('G'), { form: 'normal', bild: true }), qBestimmen('G'), urteilBinom('G', 'mittel')]);
  S(N2, 'M', [nfTerm('M'), qBestimmen('M'), qBestimmen('M', 'p'), mFehlendY('M', zN('M'), { form: 'normal', x: () => wahl([-1.5, -0.5, 0.5, 2.5]) }), ausScheitelNF('M'), urteilBinom('M', 'vorzeichen')]);
  S(N2, 'E', [nfTerm('E', wahl([2, -2, 0.5, 3])), zweiPunkteNF('E'), pqAusScheitel('E'), aussagenN2('E'), symmetrieNF('E'), urteilBinom('E', wahl(['mittel', 'vorzeichen']))]);

  // ---------- V1 ----------
  const beschreibeV = (n) => () => {
    const f = zV(n)(), oben = f.a > 0, eng = Math.abs(f.a) > 1;
    if (Math.abs(f.a) === 1) return null;
    const t = (o, e, s) => `Scheitel ${P('S', s.d, s.e)}, nach ${o ? 'oben' : 'unten'} geöffnet, ${e ? 'gestreckt' : 'gestaucht'}.`;
    return aw(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Kreuze die passende Beschreibung an.'),
      [opt(t(oben, eng, f), true), opt(t(oben, !eng, f), false, AB), opt(t(!oben, eng, f), false, MQ), opt(t(oben, eng, par(1, -f.d, f.e)), false, SVZ)],
      H(n, 'Lies den Scheitel aus der Klammer und der Zahl dahinter ab. Die Zahl a vor der Klammer sagt, wie die Parabel geöffnet ist.', ['y = 3(x − 1)² + 2: S(1|2), nach oben geöffnet, gestreckt.', 'y = 4(x − 5)² + 6: S(5|6), nach oben geöffnet, gestreckt.'], `Hier ist a = ${n2t(f.a)}.`), { nachweis: [SCHEITEL(f), FORM(f)] });
  };
  const aAusScheitelPunkt = (n) => () => {
    const f = zV(n)(), dx = wahl(n === 'E' ? [2, 3] : [1, 2]), x = f.d + dx, w = y(f, x);
    if (!Number.isInteger(w * 2)) return null;
    return termGl(T(n, `Eine Parabel hat den Scheitelpunkt ${P('S', f.d, f.e)} und geht durch den Punkt ${P('P', x, w)}.`, 'Gib ihre Gleichung in der Form y = a(x − d)² + e an.'), f,
      [[par(w / (dx * dx), f.d, f.e), SV], [par((w - f.e) / dx, f.d, f.e), 'pyth-verdoppelt'], [par(f.a, -f.d, f.e), SVZ], [par(-f.a, f.d, f.e), MQ]],
      H(n, 'Setze den Scheitel ein: y = a(x − d)² + e. Setze dann P ein und rechne a aus.', ['S(1|2), P(3|10): 10 = a · 2² + 2, also a = 2.'], `${n2t(w)} = a · ${n2t(dx)}² ${glied(f.e)}, also a = ${n2t(f.a)}.`), { nachweis: [SCHEITEL(f), WERT(f, x, w, null)] });
  };
  const ausklammern = (n) => () => {
    const f = par(wahl([2, -2, 3, -1, 0.5]), wahl([-2, -1, 1, 2, 3]), wahl([-5, -3, -1, 2, 4])), [a, b, c] = koeff(f);
    return termGl(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Klammere a aus und gib die Gleichung in der Form y = a(x − d)² + e an.'), f,
      [[par(f.a, f.d, c - f.d * f.d), 'par-ergaenzung-abziehen'], [par(f.a, f.d, (c / f.a) - f.d * f.d), 'par-ergaenzung-abziehen'], [par(1, f.d, f.e), AB], [par(f.a, -f.d, f.e), SVZ]],
      H(n, `Klammere ${n2t(a)} bei den Gliedern mit x aus. Ergänze dann in der Klammer quadratisch. Beim Abziehen gilt der Faktor ${n2t(a)} mit.`), { nachweis: [GLEICH(nf(f), sf(f))] });
  };
  const urteilAusklammern = (n) => () => {
    const f = par(wahl([2, 3, -2]), wahl([-2, -1, 1, 2]), wahl([-3, 1, 4])), [, , c] = koeff(f), g = par(f.a, f.d, c - f.d * f.d);
    return urteil(n, `${gl(f, 'normal')} hat die Scheitelform ${gl(g)}.`, `Das stimmt nicht. Die Scheitelform ist ${gl(f)}.`,
      [['Das stimmt.', EA], [`Das stimmt nicht. Die Scheitelform ist ${gl(par(1, f.d, f.e))}.`, AB]],
      H(n, `Multipliziere ${gl(g)} zur Probe aus und vergleiche.`), { nachweis: [GLEICH(nf(f), sf(f))] });
  };
  const aussagenV = (n, allgemein) => () => {
    const f = zV('M')(), oben = f.a > 0;
    const liste = mische(allgemein ? [
      ['Parabeln mit demselben a haben dieselbe Form.', true],
      ['Bei y = a(x − d)² + e mit a < 0 ist e der größte y-Wert.', true],
      ['Bei y = a(x − d)² + e verschiebt a die Parabel nach oben.', false, AB],
      ['Die Parabeln zu y = 2(x − 1)² und y = (x − 1)² haben denselben Scheitel.', true],
      ['Bei y = −(x − d)² + e ist e der kleinste y-Wert.', false, MQ],
    ] : [
      [`Der Scheitel ist ${P('S', f.d, f.e)}.`, true],
      [`Die Parabel ist nach ${oben ? 'oben' : 'unten'} geöffnet.`, true],
      [`Die Parabel ist nach ${oben ? 'unten' : 'oben'} geöffnet.`, false, MQ],
      [`Die Parabel ist ${Math.abs(f.a) > 1 ? 'gestaucht' : 'gestreckt'}.`, false, AB],
      [`Der Scheitel ist ${P('S', -f.d, f.e)}.`, false, SVZ],
    ]).slice(0, 4);
    return aussagen(T(n, allgemein ? 'Kreuze alle richtigen Aussagen an.' : `Eine Parabel hat die Gleichung ${gl(f)}.`, allgemein ? null : 'Kreuze alle richtigen Aussagen an.'), liste,
      H(n, 'Lies a, d und e aus der Gleichung ab.'), { nachweis: [FREI('Bei y = a(x − d)² + e ist S(d|e) der Scheitel, a bestimmt Öffnung und Weite.')] });
  };
  const zV3 = (n) => () => { const as = mische(n === 'F' ? [2, -1, 1] : [2, -1, 0.5, -2]).slice(0, 3), ps = mische(n === 'F' ? [[1, 0], [2, 3], [3, 1], [1, 4]] : [[-2, 1], [1, -2], [2, 3], [-1, -1], [0, 2]]).slice(0, 3); return as.map((a, i) => par(a, ps[i][0], ps[i][1])); };
  const zVz = (n) => () => { const f = zV(n)(); return Number.isInteger(f.d) && Number.isInteger(f.e) ? f : null; };
  const zeichneV = (n) => () => { for (;;) { const f = zVz(n)(); if (f) return f; } };
  S(V1, 'F', [mScheitel('F', () => par(wahl([2, -1]), zz(1, 3), zz(0, 4))), mKarten('F', () => par(-1, zz(1, 3), zz(2, 4)), (f) => [[par(1, f.d, f.e), MQ], [par(-1, f.d, f.e - 2), VZ], [par(2, f.d, f.e), MQ]]), mTabelle('F', () => par(2, zz(1, 2), zz(0, 2))),
    mZeichne('F', () => wahl([par(2, zz(1, 3), zz(0, 2)), par(-1, zz(1, 3), zz(3, 4))])), mZuordnen('F', zV3('F')), mFehlendY('F', () => par(2, zz(1, 2), zz(0, 3)), { x: () => zz(0, 4) })]);
  S(V1, 'G', [mScheitel('G', zV('G')), beschreibeV('G'), mZuordnen('G', zV3('G')), mZeichne('G', zeichneV('G')), mGlAusBild('G', () => par(wahl([2, -1, -2]), wahl([-2, -1, 1, 2]), zz(-2, 3)), { felder: ['a', 'd', 'e'], tipp: 'Lies den Scheitel ab. Gehe dann vom Scheitel 1 nach rechts: So weit geht es nach oben oder unten, so groß ist a.', beispiel: ['Scheitel (1|2), 1 nach rechts und 3 nach oben: y = 3(x − 1)² + 2.'], schritt: (f) => `S${pt(f.d, f.e)} und a = ${n2t(f.a)}.` }), mUrteilScheitel('G', zV('G'))]);
  S(V1, 'M', [mScheitel('M', zV('M')), aAusScheitelPunkt('M'), mKarten('M', zeichneV('M'), (f) => [[par(1 / f.a, f.d, f.e), AB], [par(-f.a, f.d, f.e), MQ], [par(f.a, -f.d, f.e), SVZ]]), mZeichne('M', zeichneV('M')), mGlAusBild('M', () => par(wahl([2, -2, 0.5, -0.5]), wahl([-2, -1, 1, 2]), zz(-2, 3))), aussagenV('M', false)]);
  S(V1, 'E', [ausklammern('E'), aAusScheitelPunkt('E'), mGlAusBild('E', () => par(wahl([0.5, -0.5, 3, -3, 1.5]), wahl([-2, -1, 1, 2]), zz(-3, 3))), urteilAusklammern('E'), mKarten('E', zeichneV('E'), (f) => [[par(1 / f.a, f.d, f.e), AB], [par(-f.a, f.d, f.e), MQ], [par(f.a, f.e, f.d), DE]]), aussagenV('E', true)]);
  // Klasse 10 Kapitel 5 (ADR 0090) nutzt die Muster weiter: formen9(() => {}) liefert sie, ohne Aufgaben zu erzeugen.
  return { falscheS, aAusScheitelPunkt, achse, achsenpunkt, ausScheitel, ausScheitelNF, ausZweiPunkten, ausklammern, ausmultiplizieren, aussagenN1, aussagenN2, aussagenS, aussagenS2, aussagenV, beschreibeV, beschreibeVerschiebung, dVon, eVon, ergaenzeLuecken, ergaenzeTerm, falscheN, fehlerzeile, heftN1, heftS2, mitteNullstellen, nfTerm, pqAusScheitel, qBeruehrt, qBestimmen, scheitelAusNF, scheitelBildNF, symmetrieNF, symmetriePunkte, urteilAufstellen, urteilAusklammern, urteilBinom, verschiebeNormal, verschobenerScheitel, wahlS, zN, zS, zS3, zSg, zV, zV3, zVz, zeichneV, zweiPunkteNF };
}
