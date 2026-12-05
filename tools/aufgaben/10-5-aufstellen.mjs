// Klasse 10, Kapitel 5 (ADR 0090): 5.6 Funktionsgleichungen aufstellen.
// B1: Gleichungen von Geraden und Parabeln aus Punkten (Punkt einsetzen, zwei Punkte ergeben ein Gleichungssystem für p und q).
// B2: Parabeln mit der Symmetrie aufstellen (Mitte zwischen den Nullstellen, Spiegelpunkte, Wertetabelle).
// Auf M und E steht auch die Schreibweise der Prüfung y = x² + bx + c. Offene Aufgaben „Gib eine Parabel an, die …“ nur auf E.
// Viele Muster kommen aus Klasse 9 Kapitel 5 (9-5-formen.mjs, 9-5-parabeln.mjs, 9-5-nullstellen.mjs), ohne dass dort Aufgaben entstehen.

import { H, T, Z, opt, wahl, zz, mische, kind, n2t, kn, MINUS, P, par, ger, y, gl, nf, pq, pbild, bereichFuer, zahl, luecken, LK, lueckenS, termGl,
  aussagen, einfach, wertetabelle, FREI, NULLST, WERT, SCHEITEL, PARAM, GL } from './9-5-gemeinsam.mjs';
import { bildVon, urteil, mGlAusBild, mScheitel } from './9-5-muster.mjs';
import { formen9 } from './9-5-formen.mjs';
import { parabeln9 } from './9-5-parabeln.mjs';
import { nullstellen9 } from './9-5-nullstellen.mjs';
import { S, OFFEN, MN } from './10-5-gemeinsam.mjs';

const B1 = '10.5.6-B1', B2 = '10.5.6-B2';
const VZ = 'koord-vorzeichen', XY = 'fkt-xy-vertauscht', SV = 'sach-schritt-vergessen', SVZ = 'par-scheitel-vorzeichen';
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const glied = (x) => `${x < 0 ? MINUS : '+'} ${n2t(Math.abs(x))}`;
const ausNull = (r, s, a = 1) => par(a, (r + s) / 2, r6(-a * ((s - r) / 2) ** 2));
const PQ = (f, was, luecke) => ({ art: 'pq', f: nf(f), was, ...(luecke ? { luecke } : {}) });
// Offene Aufgabe: Das Kind gibt den Scheitel S(d|e) einer Parabel mit festem a an (src/schueler/offen.js).
const offenAufgabe = (n, text, a, bedingungen, [d, e], hilfen, fv) => luecken(Z(text, 'S({{d}}|{{e}})'), { d: LK(d), e: LK(e) }, hilfen,
  { offen: { a, bedingungen, ...(fv ? { fehlvorstellung: fv } : {}) }, nachweis: [OFFEN] });

export function aufstellen10() {
  const F9 = formen9(() => {}), K = parabeln9(() => {}), N = nullstellen9(() => {});

  // ================= B1: aus Punkten =================
  // Gerade durch zwei Punkte: y = {{m}}x ± {{b}}.
  const geradeZwei = (n) => () => {
    const m = n === 'F' ? wahl([1, 2, 3]) : n === 'G' ? wahl([-3, -2, -1, 1, 2, 3]) : wahl([0.5, -0.5, 1.5, -1.5, 2, -3]), b = n === 'F' ? zz(1, 3) : wahl([-4, -3, -2, -1, 1, 2, 3, 4]);
    const x1 = n === 'F' ? zz(0, 1) : n === 'G' ? zz(-2, 1) : wahl([-2, 0, 2]), x2 = x1 + (Number.isInteger(m) ? wahl([1, 2]) : 2), w1 = y(ger(m, b), x1), w2 = y(ger(m, b), x2);
    if (n === 'F' && (w1 < 0 || w2 > 9)) return null;
    const g = ger(m, b), zeile = `y = {{m}}x ${b < 0 ? MINUS : '+'} {{b}}`, r = bereichFuer([[x1, w1], [x2, w2], [0, b]]);
    const bild = einfach(n) ? r && pbild([[g, 'g']], { r, punkte: [{ n: 'A', x: x1, y: w1 }, { n: 'B', x: x2, y: w2 }] }) : undefined;
    if (einfach(n) && !bild) return null;
    return luecken(Z(T(n, `Die Gerade g geht durch die Punkte ${P('A', x1, w1)} und ${P('B', x2, w2)}.`, 'Bestimme ihre Gleichung.'), zeile),
      { m: LK(m, [[r6(1 / m), XY], [-m, VZ]]), b: LK(Math.abs(b), [[w1, SV]]) },
      H(n, 'Berechne zuerst die Steigung m: Unterschied der y-Werte geteilt durch den Unterschied der x-Werte. Setze dann einen Punkt ein.', ['A(1|3) und B(2|5): m = (5 − 3) : (2 − 1) = 2. Aus 2 · 1 + b = 3 folgt b = 1.', 'A(0|1) und B(1|4): m = (4 − 1) : (1 − 0) = 3. b = 1.'], `m = (${n2t(w2)} ${MINUS} ${kn(w1)}) : (${n2t(x2)} ${MINUS} ${kn(x1)}) = ${n2t(m)}.`),
      { ...(bild ? { bild } : {}), nachweis: [GL(g, zeile)] });
  };
  // y = x² + c durch einen Punkt (F, mit Bild).
  const cAusPunkt = (n) => () => {
    const c = zz(0, 3), f = par(1, 0, c), x = zz(1, 2), w = y(f, x), b = bildVon(f, { punkte: [{ n: 'P', x, y: w }] });
    if (!b) return null;
    return zahl(T(n, 'Das Bild zeigt eine Parabel mit der Gleichung y = x² + c.', `Sie geht durch den Punkt ${P('P', x, w)}.`, 'Bestimme c.'), c, [[w, SV], [w + x * x, VZ]],
      H(n, 'Setze die Koordinaten von P ein. Rechne dann c aus.', ['P(2|7): 2² + c = 7, also 4 + c = 7 und c = 3.', 'P(1|3): 1² + c = 3, also c = 2.'], `${n2t(x)}² + c = ${n2t(w)}`), { bild: b, nachweis: [WERT(f, x, w, null), PARAM(f, 'e')] });
  };
  // q am Punkt auf der y-Achse ablesen (F).
  const qAblesen = (n) => () => {
    const f = par(1, zz(1, 2), zz(0, 2)), [p, q] = pq(f), r = bereichFuer([[f.d, f.e], [f.d - 1, y(f, f.d - 1)], [f.d + 1, y(f, f.d + 1)], [0, q]]);
    const b = r && pbild([[f]], { r, namen: false, punkte: [{ n: 'P', x: 0, y: q }] });
    if (!b) return null;
    return zahl(T(n, `Das Bild zeigt die Parabel y = x² ${glied(p)}x + q.`, 'Sie trifft die y-Achse im Punkt P.', 'Bestimme q.'), q, [[f.e, 'par-q-scheitel'], [f.d, XY]],
      H(n, 'Auf der y-Achse ist x = 0. Dann bleibt nur q übrig.', ['Trifft die Parabel die y-Achse bei (0|5), ist q = 5.'], `Für x = 0 ist y = q = ${n2t(q)}.`), { bild: b, nachweis: [WERT(f, 0, q, null), PQ(f, 'q')] });
  };
  // Zwei Punkte, einer auf der y-Achse (G, geführt).
  const pqGefuehrt = (n) => () => {
    const f = par(1, wahl([-2, -1, 1, 2]), zz(-3, 2)), [p, q] = pq(f), x1 = wahl([1, 2, -1]), w1 = y(f, x1), b = bildVon(f, { punkte: [{ n: 'A', x: 0, y: q }, { n: 'B', x: x1, y: w1 }] });
    if (!b) return null;
    return luecken(Z(T(n, `Die Parabel y = x² + px + q geht durch ${P('A', 0, q)} und ${P('B', x1, w1)}.`, 'Bestimme p und q.'), 'Setze A ein: q = {{q}}', `Setze B ein: ${kn(x1)}² + p · ${kn(x1)} + q = ${n2t(w1)}`, 'Also ist p = {{p}}.'),
      { q: LK(q, [[0, XY]]), p: LK(p, [[-p, VZ], [r6((w1 - q) / x1), SV]]) },
      H(n, 'Der Punkt auf der y-Achse liefert q. Setze dann B ein und rechne p aus.', ['A(0|3) und B(1|0): q = 3. 1 + p + 3 = 0, also p = −4.'], `${n2t(x1 * x1)} + p · ${kn(x1)} ${glied(q)} = ${n2t(w1)}, also p = ${n2t(p)}.`),
      { bild: b, nachweis: [PQ(f, 'q', 'q'), PQ(f, 'p', 'p'), WERT(f, x1, w1, null)] });
  };
  // Prüfungsschreibweise y = x² + bx + c durch zwei Punkte (M, E).
  const bcZwei = (n) => () => {
    const f = n === 'E' ? ausNull(zz(-4, 1), zz(2, 5)) : par(1, wahl([-3, -2, -1, 1, 2, 3]), zz(-4, 3)), [b, c] = pq(f);
    const [x1, x2] = n === 'E' ? [nullstellenEine(f), wahl([-2, -1, 1, 3])] : mische([-2, -1, 1, 2, 3]).slice(0, 2), w1 = y(f, x1), w2 = y(f, x2);
    if (x1 === x2 || x1 === 0 || x2 === 0 || b === 0) return null;
    const satz = n === 'E' ? `Die Parabel y = x² + bx + c hat die Nullstelle ${n2t(x1)} und geht durch ${P('P', x2, w2)}.` : `Die Parabel y = x² + bx + c geht durch ${P('A', x1, w1)} und ${P('B', x2, w2)}.`;
    return luecken(Z(T(n, satz, 'Bestimme b und c.'), 'b = {{b}}', 'c = {{c}}'), { b: LK(b, [[-b, VZ]]), c: LK(c, [[-c, VZ], [w1, SV]]) },
      H(n, 'Setze beide Punkte ein. Du erhältst zwei Gleichungen mit b und c. Ziehe sie voneinander ab, dann fällt c weg.', null, `Die Gleichung ist y = ${nf(f)}.`),
      { nachweis: [PQ(f, 'p', 'b'), PQ(f, 'q', 'c'), WERT(f, x1, w1, null), WERT(f, x2, w2, null)] });
  };
  const nullstellenEine = (f) => { const w = Math.sqrt(-f.e / f.a); return r6(f.d + wahl([-1, 1]) * w); };
  // Heftaufgabe: Gleichungssystem für p und q (M), dazu der Scheitelpunkt (E).
  const heftB1 = (n) => () => {
    const f = par(1, wahl([-3, -2, -1, 1, 2, 3]), zz(-4, 3)), [x1, x2] = mische([-3, -2, -1, 1, 2, 3]).slice(0, 2).sort((u, v) => u - v), w1 = y(f, x1), w2 = y(f, x2), [p, q] = pq(f);
    if (p === 0) return null;
    if (n === 'M') return luecken(Z(`Im Heft: Die Parabel y = x² + px + q geht durch ${P('A', x1, w1)} und ${P('B', x2, w2)}.`, 'Stelle das Gleichungssystem für p und q auf und löse es. Gib die Gleichung der Parabel an.', 'Kontrollwert: p = {{p}} und q = {{q}}'),
      { p: LK(p, [[-p, VZ]]), q: LK(q, [[-q, VZ]]) }, H(n, 'Setze A und B ein. Ziehe die Gleichungen voneinander ab, dann fällt q weg.', null, `Die Gleichung ist y = ${nf(f)}.`),
      { nachweis: [PQ(f, 'p', 'p'), PQ(f, 'q', 'q'), WERT(f, x1, w1, null), WERT(f, x2, w2, null)] });
    return luecken(Z(`Im Heft: Die Parabel y = x² + bx + c geht durch ${P('A', x1, w1)} und ${P('B', x2, w2)}.`, 'Bestimme b und c. Wandle die Gleichung dann in die Scheitelform um.', 'Kontrollwert: S({{x}}|{{y}})'),
      { x: LK(f.d, [[-f.d, SVZ]]), y: LK(f.e, [[-f.e, VZ]]) }, H(n, 'Löse das Gleichungssystem für b und c. Nutze dann die quadratische Ergänzung.'),
      { nachweis: [SCHEITEL(f, 'x', 'y'), WERT(f, x1, w1, null), WERT(f, x2, w2, null)] });
  };
  // Fehler beim Einsetzen beurteilen: x und y vertauscht (M).
  const urteilEinsetzen = (n) => () => {
    const q = wahl([-3, -2, -1, 1, 2]), x = zz(2, 3), w = zz(5, 9);
    if (w === x) return null;
    const p = r6((w - x * x - q) / x);
    if (!Number.isInteger(p * 2)) return null;
    const f = par(1, r6(-p / 2), r6(q - (p * p) / 4));
    return urteil(n, `Ich setze ${P('P', x, w)} in y = x² + px ${glied(q)} ein: ${n2t(x)} = ${n2t(w)}² + p · ${n2t(w)} ${glied(q)}.`, `Das stimmt nicht. x und y sind vertauscht. Richtig ist ${n2t(x)}² + p · ${n2t(x)} ${glied(q)} = ${n2t(w)}.`,
      [['Das stimmt.', XY], [`Das stimmt nicht. Richtig ist ${n2t(x)}² + p ${glied(q)} = ${n2t(w)}.`, SV]], H(n, 'Der erste Wert im Punkt ist x, der zweite ist y.'), { nachweis: [WERT(f, x, w, null), FREI(`P(${n2t(x)}|${n2t(w)}) heißt x = ${n2t(x)} und y = ${n2t(w)}.`)] });
  };
  // Gerade durch den Scheitel und den Schnittpunkt mit der y-Achse (E).
  const geradeScheitelY = (n) => () => {
    const f = par(1, wahl([-3, -2, -1, 1, 2, 3]), zz(-4, 3)), [p, q] = pq(f), m = r6((f.e - q) / f.d), g = ger(m, q), zeile = `y = {{m}}x ${q < 0 ? MINUS : '+'} {{b}}`;
    if (q === 0) return null;
    return luecken(Z(T(n, `Die Gerade g geht durch den Scheitelpunkt der Parabel y = ${nf(f)} und durch den Punkt, in dem die Parabel die y-Achse schneidet.`, 'Bestimme die Gleichung von g.'), zeile),
      { m: LK(m, [[-m, VZ], [r6(1 / m), XY]]), b: LK(Math.abs(q), [[Math.abs(f.e), SV]]) }, H(n, 'Bestimme den Scheitel mit der quadratischen Ergänzung und den Punkt (0|q). Berechne dann die Steigung.'),
      { nachweis: [GL(g, zeile), SCHEITEL(f), WERT(f, 0, q, null)] });
  };
  // Offen (ab M, ADR 0093: Wahlteil B der Prüfung): eine nach oben geöffnete Normalparabel mit Bedingungen.
  const offenB1 = (n) => () => {
    const art = wahl(['band', 'gerade']);
    if (art === 'band') {
      const h = wahl([2, 3, 4]), e = -zz(1, h - 1), d = zz(-3, 3);
      return offenAufgabe(n, `Gib den Scheitelpunkt einer nach oben geöffneten Normalparabel an, die die x-Achse zweimal schneidet und die Gerade y = ${MINUS}${h} nicht schneidet.`, 1,
        [{ k: [0, 0, 0], anzahl: 2 }, { k: [0, 0, -h], anzahl: 0 }], [d, e], H(n, `Der Scheitel muss unter der x-Achse und über der Geraden y = ${MINUS}${h} liegen.`, null, 'Wähle den y-Wert des Scheitels passend. Der x-Wert ist dann frei.'), 'diskriminante-anzahl');
    }
    const d = wahl([-3, -2]), e = -1;
    return offenAufgabe(n, 'Gib den Scheitelpunkt einer nach oben geöffneten Normalparabel an, die die x-Achse zweimal schneidet und die Gerade y = x nicht schneidet.', 1,
      [{ k: [0, 0, 0], anzahl: 2 }, { k: [0, 1, 0], anzahl: 0 }], [d, e], H(n, 'Setze die Parabel mit y = x gleich. Die Diskriminante muss negativ sein. Der Scheitel liegt unter der x-Achse.', null, 'Probiere einen Scheitel links unter dem Nullpunkt, zum Beispiel mit e = −1. Prüfe dann mit der Diskriminante, dass y = x nicht geschnitten wird.'), 'diskriminante-anzahl');
  };
  // Offen (E, schwerer als die Prüfung): keine Normalparabel, a ist vorgegeben.
  const offenB1E = (n) => () => {
    const a = wahl([2, 0.5]), d = a === 2 ? wahl([-3, -2]) : -4, e = -1;
    return offenAufgabe(n, `Gib den Scheitelpunkt einer Parabel mit der Gleichung y = ${n2t(a)}(x − d)² + e an, die die x-Achse zweimal schneidet und die Gerade y = x nicht schneidet.`, a,
      [{ k: [0, 0, 0], anzahl: 2 }, { k: [0, 1, 0], anzahl: 0 }], [d, e], H(n, 'Setze die Parabel mit y = x gleich. Die Diskriminante muss negativ sein. Der Scheitel liegt unter der x-Achse.'), 'diskriminante-anzahl');
  };

  S(B1, 'F', [mGlAusBild('F', F9.zSg('F')), geradeZwei('F'), cAusPunkt('F'), qAblesen('F'), geradeZwei('F'), cAusPunkt('F')]);
  S(B1, 'G', [F9.qBestimmen('G'), geradeZwei('G'), pqGefuehrt('G'), K.aBestimmen('G', false), pqGefuehrt('G'), mGlAusBild('G', F9.zSg('G'))]);
  S(B1, 'M', [F9.zweiPunkteNF('M'), bcZwei('M'), K.aUndC('M'), heftB1('M'), offenB1('M'), urteilEinsetzen('M')]);
  S(B1, 'E', [F9.aAusScheitelPunkt('E'), bcZwei('E'), offenB1E('E'), heftB1('E'), geradeScheitelY('E'), K.zweiPunkte('E')]);

  // ================= B2: Symmetrie =================
  // Scheitel in der Mitte zwischen den Nullstellen (F: Bild).
  const mitteNS = (n) => () => {
    const r = n === 'F' ? zz(0, 2) : zz(-5, 1), s = r + 2 * (n === 'F' ? zz(1, 2) : zz(1, 3)), a = n === 'G' ? wahl([1, -1]) : 1, f = ausNull(r, s, a);
    if (r === 0 || s === 0) return null; // Ein Punktname im Nullpunkt stößt an die Achsenzahlen.
    const b = bildVon(f, { punkte: [{ n: 'N₁', x: r, y: 0 }, { n: 'N₂', x: s, y: 0 }] });
    if (!b || (n === 'F' && f.e < -4)) return null;
    return lueckenS(T(n, `Das Bild zeigt eine Parabel mit den Nullstellen ${n2t(r)} und ${n2t(s)}.`, 'Der Scheitelpunkt liegt in der Mitte darüber oder darunter.', 'Gib seine Koordinaten an.'), f,
      [[(s - r) / 2, MN], [r, MN]], [[-f.e, VZ], [f.d, XY]],
      H(n, 'Die Mitte zwischen den Nullstellen ist (x₁ + x₂) : 2. Lies dort den y-Wert ab.', ['Nullstellen 1 und 5: Die Mitte ist (1 + 5) : 2 = 3.', 'Nullstellen 0 und 4: Die Mitte ist (0 + 4) : 2 = 2.'], `(${n2t(r)} + ${kn(s)}) : 2 = ${n2t(f.d)}.`), { bild: b });
  };
  // Spiegelpunkt: gleicher y-Wert auf der anderen Seite des Scheitels.
  const spiegel = (n) => () => {
    const a = n === 'F' ? 1 : wahl([1, -1]), d = n === 'F' ? zz(2, 3) : zz(-2, 2), e = n === 'F' ? zz(0, 2) : zz(-3, 3), f = par(a, d, e), dx = wahl([1, 2]), x1 = d - dx, w = y(f, x1), x2 = d + dx;
    if (n === 'F' && (x1 < 0 || w > 7)) return null;
    const b = bildVon(f, { punkte: [{ n: 'S', x: d, y: e }, { n: 'P', x: x1, y: w }] });
    if (!b) return null;
    return luecken(Z(T(n, `Der Punkt ${P('P', x1, w)} liegt auf der Parabel mit dem Scheitelpunkt ${P('S', d, e)}.`, 'Der Punkt Q liegt auch auf der Parabel und hat denselben y-Wert.', 'Ergänze die Koordinaten von Q.'), `Q({{x}}|${n2t(w)})`),
      { x: LK(x2, [[x1, SV], [-x1, VZ], [d + dx + 1, MN]]) },
      H(n, 'Die Parabel ist links und rechts vom Scheitel gleich. P liegt ein Stück links vom Scheitel, Q genauso weit rechts.', ['S(3|1) und P(1|5): P liegt 2 links von S. Q liegt 2 rechts von S, also Q(5|5).', 'S(2|0) und P(1|1): P liegt 1 links von S. Q liegt 1 rechts von S, also Q(3|1).', 'S(4|2) und P(2|6): P liegt 2 links von S. Q liegt 2 rechts von S, also Q(6|6).'], `P liegt ${n2t(dx)} links vom Scheitel.`),
      { bild: b, nachweis: [WERT(f, x2, w, { luecke: 'x' }, 'x'), WERT(f, x1, w, null)] });
  };
  // Fehlender Wert in der Wertetabelle.
  const tabelleSym = (n) => () => {
    const a = einfach(n) ? 1 : wahl([1, -1, 2]), d = n === 'F' ? zz(1, 2) : zz(-2, 2), e = n === 'F' ? zz(0, 2) : zz(-3, 3), f = par(a, d, e), xs = [d - 2, d - 1, d, d + 1, d + 2];
    if (n === 'F' && xs[0] < 0) return null;
    return wertetabelle(T(n, `Die Tabelle gehört zu einer Parabel mit dem Scheitelpunkt ${P('S', d, e)}.`, 'Ergänze die fehlenden y-Werte.'), f, xs, [3, 4], [[(x) => y(f, x) + 1, SV], [(x) => y(f, 2 * d - x + 1), MN]],
      H(n, 'Links und rechts vom Scheitel wiederholen sich die y-Werte.', ['Scheitel bei x = 2: Bei x = 1 und x = 3 steht derselbe y-Wert.'], `Bei x = ${n2t(d + 1)} steht dasselbe wie bei x = ${n2t(d - 1)}.`), { bild: einfach(n) ? bildVon(f) : undefined });
  };
  // Normalform aus den Nullstellen mit b und c (M).
  const bcNull = (n) => () => {
    const r = zz(-5, 2), s = r + zz(1, 6), f = ausNull(r, s), [b, c] = pq(f);
    if (r * s === 0 || b === 0) return null;
    return luecken(Z(T(n, `Die Parabel y = x² + bx + c hat die Nullstellen ${n2t(r)} und ${n2t(s)}.`, 'Bestimme b und c.'), 'b = {{b}}', 'c = {{c}}'),
      { b: LK(b, [[-b, VZ]]), c: LK(c, [[-c, VZ]]) }, H(n, 'Schreibe y = (x − x₁)(x − x₂) und multipliziere aus.', null, `y = (x ${glied(-r)})(x ${glied(-s)}) = ${nf(f)}.`),
      { nachweis: [PQ(f, 'p', 'b'), PQ(f, 'q', 'c'), NULLST(f, [r, s])] });
  };
  // a aus den Nullstellen und einem Punkt (M).
  const aAusNS = (n) => () => {
    const r = zz(-3, 1), s = r + wahl([2, 4]), a = wahl([-2, -1, -0.5, 0.5, 2]), f = ausNull(r, s, a), x0 = s + 1, w = y(f, x0);
    return zahl(T(n, `Eine Parabel hat die Nullstellen ${n2t(r)} und ${n2t(s)} und geht durch ${P('P', x0, w)}.`, 'Ihre Gleichung hat die Form y = a(x − x₁)(x − x₂).', 'Bestimme a.'), a,
      [[-a, VZ], [w, SV], [r6(1 / a), XY]], H(n, 'Setze die Nullstellen ein. Setze dann P ein und löse nach a auf.', null, `${n2t(w)} = a · (${n2t(x0)} ${glied(-r)}) · (${n2t(x0)} ${glied(-s)}).`),
      { nachweis: [NULLST(f, [r, s]), WERT(f, x0, w, null), PARAM(f, 'a')] });
  };
  // Fehler: halber Abstand statt Mitte (M, E).
  const urteilMitte = (n) => () => {
    const r = wahl([-4, -3, -2, -1, 1, 2]), s = r + 2 * zz(2, 4), d = (r + s) / 2, falsch = (s - r) / 2;
    if (falsch === d || falsch === r || falsch === s) return null;
    const f = ausNull(r, s);
    return urteil(n, `Die Parabel hat die Nullstellen ${n2t(r)} und ${n2t(s)}. Ihr Scheitelpunkt liegt also bei x = ${n2t(falsch)}.`, `Das stimmt nicht. Die Mitte ist (${n2t(r)} + ${kn(s)}) : 2 = ${n2t(d)}.`,
      [['Das stimmt.', MN], [`Das stimmt nicht. Der Scheitelpunkt liegt bei x = ${n2t(s)}.`, MN]], H(n, 'Der Scheitel liegt in der Mitte zwischen den Nullstellen. Bilde den Mittelwert.'),
      { nachweis: [NULLST(f, [r, s]), PARAM(f, 'd')] });
  };
  // Zweite Nullstelle und q aus Nullstelle und Symmetrieachse (E).
  const zweiteNS = (n) => () => {
    const r = zz(-4, 3), d = wahl([-2.5, -1.5, -1, 0.5, 1, 2]), s = 2 * d - r, f = ausNull(Math.min(r, s), Math.max(r, s)), [, q] = pq(f);
    if (r === s || s === 0 || r === 0) return null;
    return luecken(Z(T(n, `Die Parabel y = x² + px + q hat die Nullstelle ${n2t(r)} und die Symmetrieachse x = ${n2t(d)}.`, 'Bestimme die zweite Nullstelle und q.'), 'zweite Nullstelle: {{s}}', 'q = {{q}}'),
      { s: LK(s, [[d + (d - r) / 2, MN], [-r, VZ]]), q: LK(q, [[-q, VZ]]) }, H(n, 'Die zweite Nullstelle liegt genauso weit von der Symmetrieachse entfernt wie die erste.'),
      { nachweis: [NULLST(f, [r, s]), WERT(f, s, 0, { luecke: 's' }, 'x'), PQ(f, 'q', 'q')] });
  };
  // Offen: nach unten geöffnete Parabel. M (ADR 0093, Wahlteil B): Normalparabel, die eine waagrechte Gerade nicht schneidet.
  // E: berührt die Gerade („berührt“ nur auf E), mit vorgegebenem a ≠ −1.
  const offenB2 = (n) => () => {
    const h = wahl([2, 3, 4]), d = zz(-3, 3);
    if (n !== 'E') return offenAufgabe(n, `Gib den Scheitelpunkt einer nach unten geöffneten Normalparabel an, die die Gerade y = ${h} nicht schneidet und die x-Achse zweimal schneidet.`, -1,
      [{ k: [0, 0, h], anzahl: 0 }, { k: [0, 0, 0], anzahl: 2 }], [d, 1], H(n, `Der Scheitel ist der höchste Punkt der Parabel. Er muss über der x-Achse und unter der Geraden y = ${h} liegen.`, null, `Wähle für den Scheitel einen y-Wert zwischen 0 und ${h}. Der x-Wert ist frei.`), 'diskriminante-anzahl');
    const a = wahl([-2, -0.5]);
    return offenAufgabe(n, `Gib den Scheitelpunkt einer Parabel mit der Gleichung y = ${n2t(a)}(x − d)² + e an, die die Gerade y = ${h} berührt und die x-Achse zweimal schneidet.`, a,
      [{ k: [0, 0, h], anzahl: 1 }, { k: [0, 0, 0], anzahl: 2 }], [d, h], H(n, `Eine nach unten geöffnete Parabel berührt y = ${h} genau in ihrem Scheitel.`), 'diskriminante-anzahl');
  };
  const aussagenB2 = (n) => () => {
    const liste = mische([
      ['Haben zwei Punkte einer Parabel denselben y-Wert, liegt der Scheitel in der Mitte zwischen ihren x-Werten.', true],
      ['Die Symmetrieachse einer Parabel ist eine waagrechte Gerade.', false, 'par-d-e-vertauscht'],
      ['Mit den Nullstellen 2 und 8 liegt der Scheitel bei x = 3.', false, MN],
      ['Eine Parabel ohne Nullstellen hat trotzdem eine Symmetrieachse.', true],
      ['Zu den Nullstellen 1 und 5 gehören unendlich viele Parabeln.', true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Skizziere zu jeder Aussage eine Parabel.'),
      { nachweis: [FREI('Die Symmetrieachse ist die senkrechte Gerade x = d durch den Scheitel; y = a(x − 1)(x − 5) hat für jedes a ≠ 0 die Nullstellen 1 und 5.')] });
  };

  S(B2, 'F', [mitteNS('F'), spiegel('F'), mScheitel('F', F9.zSg('F'), { ausBild: true }), tabelleSym('F'), mitteNS('F'), spiegel('F')]);
  S(B2, 'G', [mitteNS('G'), spiegel('G'), tabelleSym('G'), F9.achse('G'), mitteNS('G'), spiegel('G')]);
  S(B2, 'M', [N.ausNullstellen('M', 'normal'), aAusNS('M'), offenB2('M'), F9.symmetriePunkte('M'), bcNull('M'), urteilMitte('M')]);
  S(B2, 'E', [F9.ausZweiPunkten('E'), offenB2('E'), urteilMitte('E'), zweiteNS('E'), N.ausNullstellen('E', 'faktor'), aussagenB2('E')]);
}
