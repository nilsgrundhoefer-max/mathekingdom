// Aufgaben zu 10.5.2 „Quadratische Funktionen y = ax² + c“ (A1, A2) und 10.5.3 „Scheitelform und Normalform“ (S1, S2) nach ADR 0090.
// A1: y = ax² + c zuordnen, Wertetabelle, Öffnung, gestreckt und gestaucht. A2: Punktprobe, fehlende Koordinate (auch zwei Lösungen),
// a oder c aus einem Punkt. S1: Scheitelform ablesen, zeichnen, Gleichung aus dem Bild. S2: Normalform und Scheitelform umwandeln,
// fehlender Parameter aus einem Punkt.
// F und G wiederholen Klasse 9 Kapitel 5 mit den Mustern von dort (tools/aufgaben/9-5-*.mjs), M und E rechnen auf Prüfungsniveau
// (KV 58 bis 61, Prüfung 2023). y = a(x − d)² + e kommt nur auf E vor.

import { H, T, opt, wahl, zz, mische, kind, n2t, kn, MINUS, pt, P, par, y, gl, nf, pq, zahl, termGl, aw, zuordnen, einfach,
  WERT, GLEICH, PARAM, PAARE, FREI } from './9-5-gemeinsam.mjs';
import { mTabelle, mScheitel, mScheitelMarkieren, mZeichne, mKarten, mZuordnen, mGlAusBild, mPunktprobe, mPunkteWahl, mPunktAufParabel,
  mFehlendY, mFehlendX, mUrteilScheitel, bildVon } from './9-5-muster.mjs';
import { parabeln9 } from './9-5-parabeln.mjs';
import { formen9 } from './9-5-formen.mjs';
import { S, PQS } from './10-5-gemeinsam.mjs';

const A1 = '10.5.2-A1', A2 = '10.5.2-A2', S1 = '10.5.3-S1', S2 = '10.5.3-S2';
const VZ = 'koord-vorzeichen', DE = 'par-d-e-vertauscht', AB = 'par-a-breiter', MQ = 'par-minus-quadrat', SV = 'sach-schritt-vergessen', BM = 'binom-mittelglied', BV = 'binom-vorzeichen';

export function parabeln10() {
  // Die Muster aus Klasse 9 (ohne dass dort Aufgaben entstehen).
  const K = parabeln9(() => {}), F9 = formen9(() => {});

  // ================= A1: y = ax² + c =================
  // Punkte zu drei Parabeln zuordnen (KV: Gleichung und Wertetabelle zuordnen).
  const zuordnenPunkte = (n, as) => () => {
    const fs = mische(as).slice(0, 3).map((a, i) => par(a, 0, [-2, 1, 3, -1, 2][(i + zz(0, 4)) % 5]));
    if (new Set(fs.map(nf)).size !== 3) return null;
    const xs = [0, 1, 2], pk = (f) => xs.map((x) => pt(x, y(f, x))).join(', ');
    // Jede Punktreihe passt nur zu ihrer Gleichung.
    if (fs.some((f, i) => fs.some((g, j) => i !== j && xs.every((x) => y(g, x) === y(f, x))))) return null;
    return zuordnen(T(n, 'Ordne jeder Punktreihe die Gleichung der Parabel zu, auf der die Punkte liegen.'), fs.map((f) => [pk(f), gl(f)]),
      H(n, 'Der Punkt mit x = 0 liefert c. Der Punkt mit x = 1 liefert a + c.', 'Bei y = 2x² + 1 liegen (0|1), (1|3) und (2|9) auf der Parabel.', `Bei x = 0 ist y = c, bei x = 1 ist y = a + c.`),
      { nachweis: [...fs.flatMap((f) => xs.map((x) => WERT(f, x, y(f, x), null))), PAARE] });
  };
  S(A1, 'F', [mTabelle('F', K.zC('F')), mKarten('F', () => par(1, 0, zz(1, 3)), K.falscheC), mZuordnen('F', K.zC3('F')), mScheitel('F', K.zC('F'), { ausBild: true }),
    mZeichne('F', () => par(1, 0, zz(0, 3))), mGlAusBild('F', () => par(1, 0, zz(1, 4)))]);
  S(A1, 'G', [K.beschreibe('G', [2, 3, 0.5, -0.5, -2, -3]), mZuordnen('G', K.zA3('G', K.A_G)), mKarten('G', K.zA('G', K.A_G), K.falscheA), mTabelle('G', () => par(wahl([-1, 2, -2]), 0, zz(-3, 3))),
    mGlAusBild('G', () => par(wahl([-1, 2, -2, 3]), 0, zz(-2, 3)), { felder: ['a', 'e'], tipp: 'Lies zuerst c am Scheitel ab. Lies dann den y-Wert bei x = 1 ab: Er ist a + c.', beispiel: ['Scheitel (0|1), bei x = 1 ist y = 4: a = 3.'], schritt: (f) => `c = ${n2t(f.e)} und a = ${n2t(f.a)}.` }), K.urteilA('G')]);
  S(A1, 'M', [zuordnenPunkte('M', [2, -1, 0.5, 3, -2, -0.5]), K.amWeitesten('M'), K.aAusBild('M', [2, -2, 0.5, -0.5, 3]), mKarten('M', K.zA('M', K.A_M), K.falscheA),
    mTabelle('M', () => par(wahl([0.5, -0.5, 1.5, -1.5]), 0, wahl([-2, 1, 3])), { xs: [-3, -2, -1, 0, 1, 2, 3] }), K.aussagenA('M', false)]);
  S(A1, 'E', [zuordnenPunkte('E', [0.25, -0.25, 1.5, -1.5, 0.5, -3]), K.aAusBild('E', [0.25, -0.25, 1.5, -1.5, 0.5, -0.5]), K.bereichA('E'), K.urteilA('E'), mZuordnen('E', K.zA3('E', K.A_E)), K.aussagenA('E', true)]);

  // ================= A2: Punktprobe, fehlende Koordinaten, a und c =================
  S(A2, 'F', [mFehlendY('F', K.zC('F'), { x: () => zz(1, 4) }), mPunktprobe('F', K.zC('F'), { x: () => zz(1, 3) }), mPunktAufParabel('F', () => par(1, 0, zz(0, 3)), { x: () => zz(1, 2) }),
    mPunkteWahl('F', K.zC('F'), { xs: [0, 1, 2, 3] }), mFehlendY('F', () => par(1, 0, zz(0, 3)), { x: () => wahl([4, 5]) }), mPunktprobe('F', () => par(1, 0, zz(1, 4)), { x: () => zz(1, 3) })]);
  S(A2, 'G', [mFehlendY('G', K.zA2('G'), { x: () => wahl([-3, -2, -1, 2]), bild: true }), mPunktprobe('G', K.zA2('G'), { bild: true }), K.aBestimmen('G', false), mPunkteWahl('G', K.zA2('G'), { bild: true }),
    mFehlendX('G', () => par(wahl([2, -2, 3]), 0, zz(-2, 2)), { dx: [1, 2], bild: true }), K.urteilMinus('G')]);
  // M: P(▢|y) auf y = 0,5x² + c hat zwei Lösungen (KV 58).
  S(A2, 'M', [mFehlendX('M', () => par(0.5, 0, wahl([-2, 1, 2, 3])), { dx: [2, 4] }), K.aBestimmen('M', true), K.aUndC('M'), K.cBestimmen('M'), mPunktprobe('M', K.zA2('M'), { x: () => wahl([-2, 2, 4]) }), K.urteilA2('M')]);
  S(A2, 'E', [K.zweiPunkte('E'), mFehlendX('E', () => par(wahl([0.5, -0.5, 2, -2]), 0, wahl([-2, 1, 3])), { art: wahl([0, 2]), dx: [2, 4] }), K.aussagenA2('E'), K.aBestimmen('E', true), K.urteilA2E('E'), K.cBestimmen('E', 'zwei')]);

  // ================= S1: Scheitelform =================
  const zUnten = (n) => () => par(-1, n === 'G' ? wahl([-2, -1, 1, 2]) : wahl([-3, -2, -1, 1, 2, 3]), zz(1, 4));
  S(S1, 'F', [mScheitel('F', F9.zSg('F')), mScheitel('F', F9.zSg('F'), { ausBild: true }), mZeichne('F', F9.zSg('F')), mScheitelMarkieren('F', F9.zSg('F')), mZuordnen('F', F9.zS3('F')), mKarten('F', F9.zSg('F'), F9.falscheS)]);
  S(S1, 'G', [mScheitel('G', F9.zS('G')), mZeichne('G', zUnten('G')), mZuordnen('G', F9.zS3('G')), mGlAusBild('G', F9.zSg('G')), F9.achse('G'), mUrteilScheitel('G', F9.zS('G'))]);
  S(S1, 'M', [mScheitel('M', F9.zS('M')), mGlAusBild('M', () => par(wahl([1, -1]), wahl([-3, -2, 2, 3]), zz(-3, 3))), F9.beschreibeVerschiebung('M'), mZeichne('M', zUnten('M')), mKarten('M', F9.zSg('M'), F9.falscheS), F9.aussagenS('M', false)]);
  // E: y = a(x − d)² + e.
  S(S1, 'E', [mScheitel('E', F9.zV('E')), mGlAusBild('E', () => par(wahl([0.5, -0.5, 2, -2]), wahl([-2, -1, 1, 2]), zz(-3, 3))), mZeichne('E', F9.zeichneV('E')), mUrteilScheitel('E', F9.zV('E')), F9.aussagenV('E', true), F9.symmetriePunkte('E')]);

  // ================= S2: Normalform und Scheitelform =================
  // G: e aus einem Punkt der Parabel y = (x − d)² + e.
  const eAusPunkt = (n) => () => {
    const f = par(1, wahl([-3, -2, -1, 1, 2, 3]), zz(-4, 4)), x = f.d + wahl([-2, -1, 1, 2]), w = y(f, x);
    if (Math.abs(w) > 12) return null;
    return zahl(T(n, `Die Parabel y = (x ${f.d < 0 ? '+' : MINUS} ${n2t(Math.abs(f.d))})² + e geht durch den Punkt ${P('P', x, w)}.`, 'Bestimme e.'), f.e,
      [[w + (x - f.d) ** 2, VZ], [w, SV], [w - (x + f.d) ** 2, 'par-scheitel-vorzeichen']],
      H(n, 'Setze die Koordinaten von P ein. Rechne die Klammer aus und löse nach e auf.', ['P(3|7) und y = (x − 1)² + e: (3 − 1)² + e = 7, also 4 + e = 7 und e = 3.'], `(${n2t(x)} ${f.d < 0 ? '+' : MINUS} ${n2t(Math.abs(f.d))})² + e = ${n2t(w)}`),
      { nachweis: [WERT(f, x, w, null), PARAM(f, 'e')] });
  };
  // M und E: p und q aus der Scheitelform abgelesen (neue Fehlvorstellung).
  const pqFehler = (n) => () => {
    const f = par(1, wahl(n === 'E' ? [-6, -5, 5, 6] : [-4, -3, -2, 2, 3, 4]), wahl([-3, -2, -1, 1, 2, 4, 5])), [p, q] = pq(f), kd = kind();
    const falsch = par(1, f.d / 2, f.e - f.d * f.d / 4);
    if (q === f.e) return null;
    return aw(T(n, `${kd} soll die Parabel ${gl(f)} in der Normalform angeben und schreibt: „y = ${nf(falsch)}“.`, 'Beurteile das Ergebnis.'),
      [opt(`Falsch. Richtig ist y = ${nf(f)}.`, true), opt('Richtig. Man kann p und q direkt ablesen.', false, PQS), opt(`Falsch. Richtig ist y = ${nf(par(1, 0, f.d * f.d + f.e))}.`, false, BM), opt(`Falsch. Richtig ist y = ${nf(par(1, -f.d, f.e))}.`, false, BV)],
      H(n, 'Löse die Klammer mit der binomischen Formel auf: (x − d)² = x² − 2dx + d².', `(x ${f.d < 0 ? '+' : MINUS} ${n2t(Math.abs(f.d))})² = x² ${p < 0 ? MINUS : '+'} ${n2t(Math.abs(p))}x + ${n2t(f.d * f.d)}`),
      { nachweis: [GLEICH(gl(f).slice(4), f), FREI(`Die Normalform ist y = x² ${p < 0 ? MINUS : '+'} ${n2t(Math.abs(p))}x ${q < 0 ? MINUS : '+'} ${n2t(Math.abs(q))}.`)] });
  };
  S(S2, 'F', [F9.ausmultiplizieren('F', true), F9.scheitelBildNF('F'), mTabelle('F', F9.zN('F'), { form: 'normal' }), mPunktprobe('F', F9.zN('F'), { form: 'normal', x: () => zz(1, 3) }), mKarten('F', F9.zN('F'), F9.falscheN, { form: 'normal' }), F9.achsenpunkt('F')]);
  S(S2, 'G', [F9.ausmultiplizieren('G', false), F9.scheitelBildNF('G'), F9.ausScheitelNF('G'), mFehlendY('G', F9.zN('G'), { form: 'normal', x: () => wahl([-2, -1, 2, 3]), bild: true }), eAusPunkt('G'), mZuordnen('G', F9.zS3('G'), { form: 'normal', tipp: 'Rechne für jede Gleichung den y-Wert bei x = 0 aus. Suche diesen Punkt auf der y-Achse.' })]);
  S(S2, 'M', [F9.ergaenzeLuecken('M'), F9.nfTerm('M'), F9.qBestimmen('M'), F9.ergaenzeTerm('M'), F9.heftN1('M'), pqFehler('M')]);
  S(S2, 'E', [F9.ergaenzeTerm('E'), F9.pqAusScheitel('E'), F9.heftN1('E'), F9.fehlerzeile('E'), F9.nfTerm('E', wahl([2, -2, 0.5])), pqFehler('E')]);
}
