// Aufgaben zu 9.3.2 „Ähnliche Figuren“ (H1, H2) und 9.3.3 „Ähnlichkeitssätze für Dreiecke“ (D1, D2) nach ADR 0080.
// H1: ähnliche Figuren erkennen und begründen. H2: Seiten in ähnlichen Figuren berechnen.
// D1: erkennen, welcher Ähnlichkeitssatz passt (F und G nur „zwei gleiche Winkel“, M erkennt alle drei, E begründet sss und sws).
// D2: Seiten in ähnlichen Dreiecken berechnen, auch in Sachaufgaben (Schatten, Daumensprung, Leiter, Zelt).
// Bilder: F und G in gleicher Lage, M gedreht, E gespiegelt. Jede Figur ist maßstabsgetreu, tools/pruefe-aehnlich9.mjs misst nach.

import { S, H, Z, zz, wahl, mische, kind, Er, luecken, tabelle, zuordnen, zl, lk, wahl1, opt, L, n2t, kn, L1, rund,
  RG, WERT, MASS, FAKTOR, FWAHL, AEHN, SATZ, WWAHL, ECKEN, FREI, URT, GMASS, WMASS, aw, aussagen, AUFTRAG_AUSSAGEN, urteil,
  rechteck, gitter, fig, M, WI, paar, skaliere, spiegle, drehe, verschiebe, umbenennen, daneben, dreieckSss, dreieckWsw, dreieckSws } from './9-3-gemeinsam.mjs';

const H1 = '9.3.2-H1', H2 = '9.3.2-H2', D1 = '9.3.3-D1', D2 = '9.3.3-D2';
const AD = 'aehnlich-addiert', FK = 'flaeche-faktor-k', KW = 'faktor-kehrwert', WV = 'winkel-mitvergroessert', GF = 'aehnlich-gleiche-form';
const EZ = 'ecken-falsch-zugeordnet', KV = 'kongruenz-verwechselt', DW = 'drei-winkel-eindeutig', SS = 'sach-schritt-vergessen', ME = 'massstab-einheit';
const G18 = 18;
const N1 = ['A', 'B', 'C'], N2 = ['A′', 'B′', 'C′'], R1 = ['A', 'B', 'C', 'D'], R2 = ['A′', 'B′', 'C′', 'D′'];
// Dreiecke mit ganzen Seiten [a, b, c] (a = BC, b = CA, c = AB), keine gleich langen Seiten.
const SSS = [[4, 5, 6], [3, 4, 5], [5, 6, 7], [4, 6, 7], [3, 5, 6], [4, 5, 7], [5, 7, 8], [4, 6, 8], [3, 5, 7]];
// Winkelpaare α, β für Dreiecke aus Winkeln (γ = 180° − α − β), alle drei verschieden.
const WINKEL = [[40, 60], [50, 70], [45, 75], [35, 65], [55, 70], [40, 75], [50, 60], [30, 80], [65, 45], [70, 40]];
const gamma = ([a, b]) => 180 - a - b;
const DREH = [70, 110, 150, 200, 250, 290];
// Saubere Zahl: höchstens `st` Stellen nach dem Komma, sonst null (dann fällt der Fehlerwert weg).
const sauber = (x, st = 1) => (Math.abs(rund(x * 10 ** st, 6) - Math.round(x * 10 ** st)) < 1e-9 ? rund(x, st) : null);
// Rechteck als Punkte A, B, C, D (gegen den Uhrzeigersinn).
const rechteckE = (l, b) => ({ A: [0, 0], B: [l, 0], C: [l, b], D: [0, b] });
// Dreieck aus Seiten, Masse an allen drei Seiten (oder nur an den genannten). n: Namen der Ecken.
const mS = (n, [a, b, c], welche = 'abc', frage = {}) => [
  ...(welche.includes('c') ? [M(n[0], n[1], frage.c ?? c)] : []), ...(welche.includes('a') ? [M(n[1], n[2], frage.a ?? a)] : []), ...(welche.includes('b') ? [M(n[2], n[0], frage.b ?? b)] : []),
];
const mal = (s, k) => s.map((x) => rund(x * k));
const winkelText = (w) => `${w}°`;

export function aehnlich9() {
  // ================= H1: ähnliche Figuren erkennen und begründen =================
  const hH1F = H('F', 'Ähnliche Figuren haben dieselbe Form. Jede Seite der großen Figur ist gleich oft so lang wie die entsprechende Seite der kleinen Figur.',
    ['Rechteck 2 Kästchen breit und 1 Kästchen hoch, Rechteck 4 Kästchen breit und 2 Kästchen hoch: Beide Seiten sind doppelt so lang. Die Rechtecke sind ähnlich.',
      'Rechteck 3 Kästchen breit und 1 Kästchen hoch, Rechteck 4 Kästchen breit und 2 Kästchen hoch: Beide Seiten sind 1 Kästchen länger. Die Rechtecke sind nicht ähnlich.'],
    'Zähle die Breite und die Höhe in beiden Figuren. Prüfe, ob beide Seiten gleich oft so lang sind.');
  S(H1, 'F', [
    () => { const b = zz(1, 3), h = zz(1, 3), k = wahl([2, 3]); if (b === h || k * h > 9 || b + 3 + k * b > 17) return null;
      const F = rechteck([1, 1], b, h), G = rechteck([b + 3, 1], k * b, k * h);
      return luecken(Z('Die Rechtecke F und G sind ähnlich.', 'F ist {{a}} Kästchen breit und {{b}} Kästchen hoch.', 'G ist {{c}} Kästchen breit und {{d}} Kästchen hoch.', 'Jede Seite von G ist {{e}}-mal so lang wie die entsprechende Seite von F.'),
        { a: lk(b), b: lk(h), c: lk(k * b), d: lk(k * h), e: lk(k, [[k * b - b, AD]]) }, hH1F,
        { bild: gitter(G18, Math.max(6, k * h + 2), { figuren: [{ n: 'F', ecken: F }, { n: 'G', ecken: G }] }),
          nachweis: [GMASS('F', 'breite', 'a'), GMASS('F', 'hoehe', 'b'), GMASS('G', 'breite', 'c'), GMASS('G', 'hoehe', 'd'), FAKTOR('F', 'G', 'e')] }); },
    () => { const [b, h] = wahl([[2, 1], [1, 2]]), F = [[1, 8], [1 + b, 8], [1, 8 + h]];
      const kand = mische([['gut', [[0, 0], [2 * b, 0], [0, 2 * h]]], ['plus', [[0, 0], [b + 2, 0], [0, h + 2]]], ['breit', [[0, 0], [2 * b, 0], [0, h]]]]);
      const xs = [1, 7, 13], figuren = kand.map(([, e], i) => ({ n: String(i + 1), ecken: e.map(([x, y]) => [x + xs[i], y + 1]) }));
      const fv = { plus: AD, breit: GF }, ok = (w) => w === 'gut';
      if (b === h) return null;
      return aw(Z('Welches Dreieck ist ähnlich zum Dreieck F?', 'Kreuze an.'), kand.map(([w], i) => opt(`Dreieck ${i + 1}`, ok(w), fv[w])), hH1F,
        { bild: gitter(G18, 11, { figuren: [{ n: 'F', ecken: F }, ...figuren] }), nachweis: [FWAHL('F', ['1', '2', '3'], String(kand.findIndex(([w]) => w === 'gut') + 1), 2)] }); },
    () => { const b = zz(1, 3), h = zz(1, 3), ja = wahl([true, false]), k = 2, d = wahl([1, 2]); if (b === h) return null;
      const F = rechteck([1, 1], b, h), G = ja ? rechteck([b + 3, 1], k * b, k * h) : rechteck([b + 3, 1], b + d, h + d);
      const o = ja ? [opt('Ja. Breite und Höhe sind beide doppelt so lang.', true), opt('Nein. Ähnliche Figuren sind gleich groß.', false, KV), opt('Nein. G ist breiter als F.', false)]
        : [opt(`Nein. Breite und Höhe sind beide ${d} Kästchen länger. Sie sind nicht gleich oft so lang.`, true), opt(`Ja. Beide Seiten sind ${d} Kästchen länger.`, false, AD), opt('Ja. Beide Figuren sind Rechtecke.', false, GF)];
      return aw(Z('Sind die Rechtecke F und G ähnlich?', 'Kreuze an.'), o, hH1F,
        { bild: gitter(G18, 8, { figuren: [{ n: 'F', ecken: F }, { n: 'G', ecken: G }] }), nachweis: [AEHN('F', 'G', ja, ja ? k : undefined)] }); },
    () => { const [al, be] = wahl(WINKEL), E1 = dreieckWsw(3, al, be), E = { ...E1, ...paar(E1, 2) };
      return zl(Z('Das Dreieck A′B′C′ ist eine Vergrößerung von ABC mit dem Faktor 2.', 'Wie groß ist der Winkel α′?'), al, [[2 * al < 180 ? 2 * al : null, WV], [be, null]], hH1F,
        { einheit: '°', bild: fig({ punkte: E, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('A′', 'B′', 'C′', 'α′')] }), nachweis: [WMASS('A′', 'B′', 'C′')] }); },
    () => { const b = zz(1, 3), h = zz(1, 3), k = wahl([2, 3]); if (b === h || k * h > 9) return null;
      return zl(Z('Das Rechteck G ist ähnlich zum Rechteck F.', `G ist ${k * b} Kästchen breit.`, 'Wie viele Kästchen ist G hoch?'), k * h, [[h + k * b - b, AD], [k * b, GF]], hH1F,
        { bild: gitter(12, 6, { figuren: [{ n: 'F', ecken: rechteck([1, 1], b, h) }] }), nachweis: [GMASS('F', 'breite'), RG(`${k * b} : ${b} = ${k}`), WERT(`${h} · ${k}`)] }); },
    () => { const b = zz(1, 3), h = zz(1, 3), k = wahl([2, 3]); if (b === h) return null;
      const t = (x, y) => `${x} Kästchen breit und ${y} Kästchen hoch`;
      return aw(Z('Welches Rechteck ist ähnlich zum Rechteck F?'), [opt(t(k * b, k * h), true), opt(t(b + 2, h + 2), false, AD), opt(t(k * b, h), false, GF)], hH1F,
        { bild: gitter(10, 6, { figuren: [{ n: 'F', ecken: rechteck([1, 1], b, h) }] }), nachweis: [GMASS('F', 'breite'), { art: 'rechteckwahl', l: b, b: h }] }); },
  ]);
  const hH1G = H('G', 'Ähnliche Figuren haben gleich große Winkel, und alle Seiten sind mit demselben Faktor malgenommen. Die Seitenverhältnisse sind dann gleich.',
    ['Rechteck 4 cm und 6 cm, Rechteck 6 cm und 9 cm: 6 : 4 = 1,5 und 9 : 6 = 1,5. Die Rechtecke sind ähnlich.',
      'Rechteck 2 cm und 6 cm, Rechteck 4 cm und 8 cm: 4 : 2 = 2, aber 8 : 6 ist nicht 2. Die Rechtecke sind nicht ähnlich.'],
    'Teile jede Seite der zweiten Figur durch die entsprechende Seite der ersten. Vergleiche die Ergebnisse.');
  S(H1, 'G', [
    () => { const [l, b] = wahl([[4, 2], [4, 6], [6, 4], [2, 4], [6, 2], [8, 4]]), k = wahl([1.5, 0.5]), ja = wahl([true, false]), d = 2;
      const E1 = rechteckE(l, b), l2 = ja ? k * l : l + d, b2 = ja ? k * b : b + d;
      const P2 = daneben(E1, umbenennen(rechteckE(l2, b2), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 1.2);
      const o = ja ? [opt(`Ja. Beide Seiten sind mit ${n2t(k)} malgenommen.`, true), opt('Nein. Ähnliche Figuren sind gleich groß.', false, KV), opt('Nein. Die Seiten sind verschieden lang.', false)]
        : [opt('Nein. Die Seiten sind nicht mit demselben Faktor malgenommen.', true), opt(`Ja. Beide Seiten sind ${d} cm länger.`, false, AD), opt('Ja. Alle Winkel sind 90°.', false, GF)];
      return aw(Z('Sind die beiden Rechtecke ähnlich?', 'Kreuze an.'), o, hH1G,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l), M('B', 'C', b), M('A′', 'B′', l2), M('B′', 'C′', b2)] }), nachweis: [AEHN(R1, R2, ja, ja ? k : undefined)] }); },
    () => { const b1 = wahl([2, 4]), r = wahl([1.5, 2, 2.5]), k = wahl([1.5, 2]), l1 = r * b1, l2 = k * l1, b2 = k * b1; if (!Number.isInteger(2 * l2)) return null;
      const E1 = rechteckE(l1, b1), P2 = daneben(E1, umbenennen(rechteckE(l2, b2), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 1.2);
      return luecken(Z('Berechne für beide Rechtecke das Seitenverhältnis lange Seite : kurze Seite.', 'ABCD: {{a}}', 'A′B′C′D′: {{b}}', 'Die Seitenverhältnisse sind gleich.', 'Die Rechtecke sind ähnlich.'),
        { a: lk(L1(r), [[L1(rund(1 / r, 3)), 'verhaeltnis-vertauscht'], [L1(l1 - b1), AD]]), b: lk(L1(r), [[L1(rund(1 / r, 3)), 'verhaeltnis-vertauscht'], [L1(l2 - b2), AD]]) }, hH1G,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l1), M('B', 'C', b1), M('A′', 'B′', l2), M('B′', 'C′', b2)] }),
          nachweis: [RG(`${n2t(l1)} : ${b1} = {{a}}`, `${n2t(l2)} : ${n2t(b2)} = {{b}}`), AEHN(R1, R2, true, k)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), ja = wahl([true, false]), be2 = be + wahl([-10, 10]), k = 1.5;
      const E1 = dreieckWsw(3, al, be), E2 = ja ? paar(E1, k) : daneben(E1, umbenennen(dreieckWsw(4.5, al, be2), { A: 'A′', B: 'B′', C: 'C′' }), 1.2), ga2 = ja ? ga : 180 - al - be2;
      const o = ja ? [opt(`Ja. Auch bei ABC ist der Winkel bei C ${ga}° groß. Alle Winkel sind gleich.`, true), opt('Nein. Die gleichen Winkel liegen an verschiedenen Ecken.', false, EZ), opt('Nein. A′B′C′ ist größer als ABC.', false, KV)]
        : [opt(`Nein. Bei ABC ist der Winkel bei C ${ga}° groß, bei A′B′C′ ${ga2}°.`, true), opt('Ja. Ein Winkel ist gleich groß, das reicht.', false, GF), opt('Ja. A′B′C′ ist eine Vergrößerung.', false, GF)];
      return aw(Z('Sind die Dreiecke ABC und A′B′C′ ähnlich?', 'Berechne zuerst die fehlenden Innenwinkel.'), o, hH1G,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('A′', 'B′', 'C′', al), WI('C′', 'A′', 'B′', ga2)] }), nachweis: [AEHN(N1, N2, ja), RG(`180 − ${al} − ${be} = ${ga}`)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), k = wahl([1.5, 0.5]), E1 = dreieckWsw(4, al, be), E2 = paar(E1, k);
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Berechne den Winkel γ′.'), ga, [[180 - al, SS], [rund(ga * k), WV]], hH1G,
        { einheit: '°', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('C′', 'A′', 'B′', 'γ′')] }), nachweis: [WMASS('C′', 'A′', 'B′'), RG(`180 − ${al} − ${be} = ${ga}`)] }); },
    () => { const [l, b] = wahl([[6, 4], [4, 2], [8, 6], [6, 2], [8, 4], [4, 6]]), k = wahl([1.5, 2.5]), t = (x, y) => `${n2t(x)} cm lang und ${n2t(y)} cm breit`, d = k * b - b;
      if (rund((l + d) / b) === rund(l / b)) return null;
      return aw(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, 'Welches Rechteck ist ähnlich dazu?'), [opt(t(k * l, k * b), true), opt(t(l + d, k * b), false, AD), opt(t(k * l, b), false, GF)], hH1G,
        { nachweis: [{ art: 'rechteckwahl', l, b }, RG(`${n2t(k * l)} : ${l} = ${n2t(k)}`, `${n2t(k * b)} : ${b} = ${n2t(k)}`)] }); },
    () => { const v = wahl(['rechteck', 'raute', 'quadrat']), kk = kind();
      const text = { rechteck: 'Alle Rechtecke sind ähnlich, denn alle Winkel sind 90°.', raute: 'Alle Rauten sind ähnlich, denn alle Seiten sind gleich lang.', quadrat: 'Alle Quadrate sind ähnlich, denn alle Winkel sind 90° und alle Seiten sind gleich lang.' }[v];
      const o = { rechteck: [opt('Falsch. Auch die Seiten müssen das gleiche Verhältnis haben. Gegenbeispiel: 2 cm und 1 cm gegen 2 cm und 2 cm.', true), opt('Richtig. Gleiche Winkel reichen immer.', false, GF), opt('Falsch. Rechtecke sind nie ähnlich.', false)],
        raute: [opt('Falsch. Auch die Winkel müssen gleich groß sein. Eine schmale Raute ist nicht ähnlich zu einem Quadrat.', true), opt('Richtig. Gleiche Seitenverhältnisse reichen immer.', false, GF), opt('Falsch. Rauten sind nie ähnlich.', false)],
        quadrat: [opt('Richtig. Bei zwei Quadraten sind alle Winkel gleich, und alle Seiten sind mit demselben Faktor malgenommen.', true), opt('Falsch. Quadrate müssen gleich groß sein.', false, KV), opt('Falsch. Ein großes Quadrat hat eine andere Form.', false, WV)] }[v];
      return aw(Z(`${kk} sagt: „${text}“`, 'Beurteile die Aussage.'), o, hH1G, { nachweis: [FREI('ähnlich heißt: gleiche Winkel und gleiche Seitenverhältnisse')] }); },
  ]);
  const hH1M = H('M', 'Zwei Figuren sind ähnlich, wenn entsprechende Winkel gleich groß sind und alle entsprechenden Seiten dasselbe Verhältnis haben. Dieses Verhältnis ist der Ähnlichkeitsfaktor k.',
    'Ordne die Seiten nach der Länge. Teile jede Seite der Bildfigur durch die entsprechende Seite der Originalfigur.');
  S(H1, 'M', [
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5, 1.2, 2]), E1 = dreieckSss(...s), E2 = paar(E1, k, { dreh: wahl(DREH) });
      return zl(Z('Das Dreieck A′B′C′ ist ähnlich zu ABC.', 'Bestimme den Ähnlichkeitsfaktor k von ABC nach A′B′C′.'), L1(k), [[sauber(1 / k), KW], [sauber(k * s[2] - s[2]), AD]], hH1M,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), ...mS(N2, mal(s, k))] }), nachweis: [AEHN(N1, N2, true, k), WERT(`${n2t(k * s[2])} : ${s[2]}`)] }); },
    () => { const [l, b, d] = wahl([[4, 6, 2], [6, 4, 3], [4, 2, 2], [6, 8, 3], [8, 6, 4], [4, 10, 2]]), k = wahl([1.5, 2.5]), ja = wahl([true, false]);
      const l2 = ja ? k * l : l + d, b2 = ja ? k * b : b + d, E1 = rechteckE(l, b), P2 = daneben(E1, drehe(umbenennen(rechteckE(l2, b2), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), wahl([90, 270])), 1.2);
      const o = ja ? [opt(`Ja. ${n2t(l2)} : ${l} = ${n2t(k)} und ${n2t(b2)} : ${b} = ${n2t(k)}.`, true), opt('Nein. Das zweite Rechteck ist gedreht.', false, EZ), opt(`Nein. Die Seiten sind um ${n2t(l2 - l)} cm und ${n2t(b2 - b)} cm länger.`, false, AD)]
        : [opt(`Nein. ${n2t(l2)} : ${l} und ${n2t(b2)} : ${b} sind verschieden.`, true), opt(`Ja. Beide Seiten sind ${d} cm länger.`, false, AD), opt('Ja. Alle Winkel sind 90°.', false, GF)];
      return aw(Z('Sind die beiden Rechtecke ähnlich? Begründe.'), o, hH1M,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l), M('B', 'C', b), M('A′', 'B′', l2), M('B′', 'C′', b2)] }), nachweis: [AEHN(R1, R2, ja, ja ? k : undefined)] }); },
    () => { const liste = [['Alle Quadrate sind ähnlich.', true], ['Alle Rechtecke sind ähnlich.', false, GF], ['Alle gleichseitigen Dreiecke sind ähnlich.', true],
      ['Ähnliche Figuren haben gleich große Winkel.', true], ['Beim Vergrößern mit k werden auch die Winkel k-mal so groß.', false, WV], ['Alle Rauten sind ähnlich.', false, GF],
      ['Kongruente Figuren sind ähnlich mit dem Ähnlichkeitsfaktor k = 1.', true]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hH1M, { nachweis: [FREI('ähnlich: gleiche Winkel, gleiche Seitenverhältnisse')] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5, 1.2]), E1 = dreieckSss(...s), E2 = paar(E1, k, { dreh: wahl(DREH) }), s2 = mal(s, k);
      return luecken(Z('Berechne die Verhältnisse der entsprechenden Seiten.', 'A′B′ : AB = {{a}}', 'B′C′ : BC = {{b}}', 'C′A′ : CA = {{c}}', 'Alle drei sind gleich, also sind die Dreiecke ähnlich.'),
        { a: lk(L1(k), [[sauber(1 / k), KW]]), b: lk(L1(k), [[sauber(1 / k), KW]]), c: lk(L1(k), [[sauber(1 / k), KW]]) }, hH1M,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), ...mS(N2, s2)] }),
          nachweis: [RG(`${n2t(s2[2])} : ${s[2]} = {{a}}`, `${n2t(s2[0])} : ${s[0]} = {{b}}`, `${n2t(s2[1])} : ${s[1]} = {{c}}`), AEHN(N1, N2, true, k)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), k = wahl([1.5, 0.5, 2]), E1 = dreieckWsw(4, al, be), E2 = paar(E1, k, { dreh: wahl(DREH) });
      return zl(Z('Das Dreieck A′B′C′ ist ähnlich zu ABC.', 'Bestimme den Winkel bei C′.'), ga, [[rund(k * ga), WV], [180 - al, SS]], hH1M,
        { einheit: '°', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('C′', 'A′', 'B′', 'γ′')] }), nachweis: [WMASS('C′', 'A′', 'B′')] }); },
    () => { const [l, b, d] = wahl([[3, 5, 3], [2, 4, 2], [4, 5, 4], [2, 5, 2], [5, 2, 5], [4, 10, 4]]), kk = kind(), q1 = (l + d) / l, q2 = (b + d) / b;
      return aw(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit. Ein zweites ist ${l + d} cm lang und ${b + d} cm breit.`, `${kk} sagt: „Die Rechtecke sind ähnlich, denn jede Seite ist um ${d} cm länger.“`, 'Beurteile.'),
        [opt(`Falsch. ${l + d} : ${l} = ${n2t(q1)}, aber ${b + d} : ${b} = ${n2t(q2)}. Die Verhältnisse sind verschieden.`, true), opt(`Richtig. Jede Seite ist um ${d} cm länger.`, false, AD),
          opt('Richtig. Beide Figuren sind Rechtecke.', false, GF), opt('Falsch. Ähnliche Figuren sind immer gleich groß.', false, KV)], hH1M,
        { nachweis: [RG(`${l + d} : ${l} = ${n2t(q1)}`, `${b + d} : ${b} = ${n2t(q2)}`)] }); },
  ]);
  const hH1E = H('E', 'Ähnliche Figuren: entsprechende Winkel gleich groß, alle Seitenverhältnisse gleich. Bei gespiegelten Figuren ordnest du die Ecken über die gleich großen Winkel zu, nicht über die Lage im Bild.');
  S(H1, 'E', [
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), k = wahl([1.5, 0.5, 2]), perm = mische(['D', 'E', 'F']); if (perm.join('') === 'DEF') return null;
      const E1 = dreieckWsw(4, al, be), E2 = paar(E1, k, { spiegel: true, dreh: wahl([0, 60, 120]), namen: perm }), wi = [al, be, ga];
      return zuordnen(Z('Die Dreiecke ABC und DEF sind ähnlich. Das zweite ist gespiegelt.', 'Ordne jeder Ecke von ABC die entsprechende Ecke von DEF zu.'),
        N1.map((n, i) => [`Ecke ${n}`, `Ecke ${perm[i]}`]), hH1E,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, perm], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('C', 'A', 'B', ga), ...perm.map((n, i) => WI(n, perm[(i + 1) % 3], perm[(i + 2) % 3], wi[i]))] }),
          nachweis: [ECKEN(N1, perm)] }); },
    () => { const [l, b, s] = wahl([[4, 6, 12], [4, 6, 9], [2, 5, 10], [4, 10, 6], [6, 8, 12], [6, 9, 12], [4, 5, 10]]), x1 = s * b / l, x2 = s * l / b;
      return luecken(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, `Ein ähnliches Rechteck hat eine Seite mit ${s} cm.`, 'Gib beide Möglichkeiten für die andere Seite an.', '{{a}} cm oder {{b}} cm'),
        { a: lk(L1(rund(x1)), [[s + b - l, AD]]), b: lk(L1(rund(x2)), [[s + l - b, AD]]) }, hH1E,
        { reihenfolgeEgal: ['a', 'b'], nachweis: [RG(`${s} : ${l} · ${b} = ${n2t(x1)}`, `${s} : ${b} · ${l} = ${n2t(x2)}`), { art: 'menge', terme: [`${s} : ${l} · ${b}`, `${s} : ${b} · ${l}`], luecken: ['a', 'b'] }] }); },
    () => { const p = wahl([4, 5, 6]), q = wahl([2, 3]), k = wahl([1.5, 2, 2.5, 3]), x = p * k;
      return zl(Z(`Die Rechtecke mit den Seiten x und ${n2t(q * k)} cm sowie ${p} cm und ${q} cm sind ähnlich.`, `Die Seite x entspricht der Seite mit ${p} cm.`, 'Berechne x.'), L1(x), [[sauber(p / k, 2), KW], [sauber(p + q * k - q), AD]], hH1E,
        { einheit: 'cm', nachweis: [WERT(`${p} · ${n2t(q * k)} : ${q}`)] }); },
    () => { const [b, c] = wahl([[3, 4], [2, 4], [3, 5], [4, 5]]), a1 = wahl([40, 50, 60]), a2 = a1 + wahl([20, 30]), kk = kind();
      const E1 = dreieckSws(b, c, a1), E2 = daneben(E1, umbenennen(spiegle(dreieckSws(2 * b, 2 * c, a2)), { A: 'D', B: 'E', C: 'F' }), 1.2);
      return aw(Z(`${kk} sagt: „Die Dreiecke sind ähnlich, denn zwei Seiten sind doppelt so lang.“`, 'Beurteile die Aussage.'),
        [opt('Falsch. Der Winkel zwischen den beiden Seiten ist verschieden groß.', true), opt('Richtig. Zwei gleiche Seitenverhältnisse reichen immer.', false, KV),
          opt('Falsch. Gespiegelte Dreiecke sind nie ähnlich.', false, EZ), opt('Richtig. Das zweite Dreieck ist eine Vergrößerung.', false, GF)], hH1E,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, ['D', 'E', 'F']], masse: [M('C', 'A', b), M('A', 'B', c), M('F', 'D', 2 * b), M('D', 'E', 2 * c)], winkel: [WI('A', 'B', 'C', a1), WI('D', 'E', 'F', a2)] }),
          nachweis: [AEHN(N1, ['D', 'E', 'F'], false)] }); },
    () => { const liste = [['Bei ähnlichen Rechtecken haben auch die Diagonalen das gleiche Verhältnis wie die Seiten.', true], ['Zwei Rauten mit gleichen Seitenverhältnissen sind immer ähnlich.', false, GF],
      ['Zwei gleichschenklige Dreiecke mit gleich großem Winkel an der Spitze sind ähnlich.', true], ['Zwei rechtwinklige Dreiecke sind immer ähnlich.', false, GF],
      ['Ein Rechteck, das kein Quadrat ist, ist nie ähnlich zu einem Quadrat.', true], ['Wird eine Figur gespiegelt und vergrößert, ist sie nicht mehr ähnlich.', false, EZ]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hH1E, { nachweis: [FREI('ähnlich: gleiche Winkel und gleiche Seitenverhältnisse, Spiegeln ändert das nicht')] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 2]), ja = wahl([true, false]), perm = mische(['D', 'E', 'F']), s2 = ja ? mal(s, k) : [k * s[0], k * s[1], k * s[2] + 1];
      const E1 = dreieckSss(...s), E2 = daneben(E1, umbenennen(drehe(spiegle(dreieckSss(...s2)), wahl([0, 30, 60])), { A: perm[0], B: perm[1], C: perm[2] }), 1.2);
      const o = ja ? [opt(`Ja. Ordnet man die Seiten nach der Länge, sind alle drei Verhältnisse ${n2t(k)}.`, true), opt('Nein. Das zweite Dreieck ist gespiegelt.', false, EZ), opt('Nein. Die Seiten sind um verschiedene Längen größer.', false, AD), opt('Ja. Beide Dreiecke haben drei Seiten.', false, GF)]
        : [opt(`Nein. ${n2t(s2[0])} : ${s[0]} und ${n2t(s2[2])} : ${s[2]} sind verschieden.`, true), opt('Ja. Das zweite Dreieck ist gespiegelt, das ändert nichts.', false, GF), opt(`Ja. Alle Seiten sind ungefähr ${n2t(k)}-mal so lang.`, false, GF), opt('Nein. Gespiegelte Dreiecke sind nie ähnlich.', false, EZ)];
      return aw(Z('Sind die Dreiecke ABC und DEF ähnlich? Begründe.'), o, hH1E,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, perm], masse: [...mS(N1, s), ...mS(perm, s2)] }), nachweis: [AEHN(N1, perm, ja, ja ? k : undefined)] }); },
  ]);

  // ================= H2: Seiten in ähnlichen Figuren berechnen =================
  const hH2F = H('F', 'Bei ähnlichen Figuren ist jede Seite gleich oft so lang wie die entsprechende Seite. Finde zuerst heraus, wie oft. Nimm dann die anderen Seiten genauso oft.',
    ['Seite 2 cm wird 4 cm, also doppelt so lang. Seite 3 cm wird dann 6 cm.', 'Seite 6 cm wird 3 cm, also halb so lang. Seite 4 cm wird dann 2 cm.'],
    'Vergleiche zwei entsprechende Seiten. Nimm die gesuchte Seite genauso oft.');
  S(H2, 'F', [
    () => { const s = wahl(SSS), k = wahl([2, 3]); if (s[2] > 6) return null; const E1 = dreieckSss(...s), E2 = paar(E1, k);
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Wie lang ist die Seite B′C′?'), k * s[0], [[s[0] + k * s[2] - s[2], AD]], hH2F,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), M('A′', 'B′', k * s[2]), M('B′', 'C′', '?')] }), nachweis: [MASS('B′', 'C′')] }); },
    () => { const [l, b] = wahl([[3, 2], [4, 2], [2, 3], [4, 3], [3, 1]]), k = wahl([2, 3]); const E1 = rechteckE(l, b), P2 = daneben(E1, umbenennen(rechteckE(k * l, k * b), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 1.2);
      return luecken(Z('Die Rechtecke sind ähnlich.', 'A′B′ ist {{a}}-mal so lang wie AB.', 'Also ist B′C′ = {{b}} cm.'), { a: lk(k, [[k * l - l, AD]]), b: lk(k * b, [[b + k * l - l, AD]]) }, hH2F,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l), M('B', 'C', b), M('A′', 'B′', k * l), M('B′', 'C′', '?')] }), nachweis: [RG(`${l} · {{a}} = ${k * l}`), MASS('B′', 'C′', 'b')] }); },
    () => { const s = mal(wahl(SSS.filter((x) => x[2] <= 6)), 2), E1 = dreieckSss(...s), E2 = paar(E1, 0.5);
      return zl(Z('Das Dreieck A′B′C′ ist ähnlich zu ABC.', 'Es ist halb so groß.', 'Wie lang ist die Seite C′A′?'), s[1] / 2, [[s[1] - s[2] / 2, AD], [2 * s[1], KW]], hH2F,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), M('A′', 'B′', s[2] / 2), M('C′', 'A′', '?')] }), nachweis: [MASS('C′', 'A′')] }); },
    () => { const s = wahl(SSS.filter((x) => x[2] <= 6)), k = wahl([2, 3]), E1 = dreieckSss(...s);
      return tabelle(Z(`Das Dreieck ABC wird mit dem Faktor ${k} vergrößert.`, 'Das neue Dreieck ist ähnlich.', 'Ergänze die Seiten des neuen Dreiecks.'), ['Seite', 'AB', 'BC', 'CA'], [['ABC in cm', s[2], s[0], s[1]], ['neues Dreieck in cm', k * s[2], L('a'), L('b')]],
        { a: lk(k * s[0], [[s[0] + k, AD]]), b: lk(k * s[1], [[s[1] + k, AD]]) }, hH2F,
        { bild: fig({ punkte: E1, vielecke: [N1], masse: mS(N1, s) }), nachweis: [RG(`${s[0]} · ${k} = {{a}}`, `${s[1]} · ${k} = {{b}}`)] }); },
    () => { const [b, h] = wahl([[10, 15], [9, 13], [10, 13], [8, 12], [6, 9]]), k = wahl([2, 3]); const E1 = rechteckE(b, h), P2 = daneben(E1, umbenennen(rechteckE(k * b, k * h), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 2);
      return zl(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Ein Poster ist ähnlich zum Foto und ${k * b} cm breit.`, 'Wie hoch ist das Poster?'), k * h, [[h + k * b - b, AD], [k * b, GF]], hH2F,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', b), M('B', 'C', h), M('A′', 'B′', k * b), M('B′', 'C′', '?')], ohneName: [...R1, ...R2], titel: null }), nachweis: [MASS('B′', 'C′')] }); },
    () => { const [l, b] = wahl([[2, 3], [3, 2], [2, 1], [4, 3], [3, 4]]), k = 2; const E1 = rechteckE(l, b), P2 = daneben(E1, umbenennen(rechteckE(k * l, k * b), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 1.2);
      return wahl1(Z('Die Rechtecke sind ähnlich.', 'Wie lang ist x?'), `${k * b} cm`, [[`${b + k * l - l} cm`, AD], [`${b} cm`, KV], [`${k * l} cm`, GF]], hH2F,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l), M('B', 'C', b), M('A′', 'B′', k * l), M('B′', 'C′', 'x')] }), nachweis: [MASS('B′', 'C′')] }); },
  ]);
  const hH2G = H('G', 'Bei ähnlichen Figuren haben entsprechende Seiten das gleiche Verhältnis. Den Faktor findest du so: Seite der neuen Figur geteilt durch die entsprechende Seite der alten Figur.',
    ['Seite 4 cm wird 6 cm: 6 : 4 = 1,5. Seite 6 cm wird 6 · 1,5 = 9 cm.', 'Seite 8 cm wird 4 cm: 4 : 8 = 0,5. Seite 6 cm wird 6 · 0,5 = 3 cm.'],
    'Teile die bekannte neue Seite durch die entsprechende alte Seite. Nimm die gesuchte alte Seite mit diesem Faktor mal.');
  S(H2, 'G', [
    () => { const s = wahl(SSS), k = wahl([1.5, 0.5, 2.5]); if (k === 2.5 && s[2] > 6) return null; const E1 = dreieckSss(...s), E2 = paar(E1, k);
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Berechne die Länge der Seite C′A′.'), L1(k * s[1]), [[sauber(s[1] + k * s[2] - s[2]), AD], [sauber(s[1] / k), KW]], hH2G,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), M('A′', 'B′', k * s[2]), M('C′', 'A′', '?')] }), nachweis: [MASS('C′', 'A′')] }); },
    () => { const [l, b] = wahl([[4, 2], [4, 6], [6, 4], [2, 4], [6, 2], [8, 6]]), k = wahl([1.5, 0.5]), E1 = rechteckE(l, b), P2 = daneben(E1, umbenennen(rechteckE(k * l, k * b), { A: 'A′', B: 'B′', C: 'C′', D: 'D′' }), 1.2);
      return luecken(Z('Die Rechtecke sind ähnlich.', 'Faktor: {{a}}', 'B′C′ = {{b}} cm'), { a: lk(L1(k), [[sauber(1 / k), KW], [sauber(k * l - l), AD]]), b: lk(L1(k * b), [[sauber(b + k * l - l), AD]]) }, hH2G,
        { bild: fig({ punkte: { ...E1, ...P2 }, vielecke: [R1, R2], masse: [M('A', 'B', l), M('B', 'C', b), M('A′', 'B′', k * l), M('B′', 'C′', '?')] }), nachweis: [RG(`${n2t(k * l)} : ${l} = {{a}}`, `${b} · {{a}} = {{b}}`), MASS('B′', 'C′', 'b')] }); },
    () => { const s = mal(wahl(SSS), 2), E1 = dreieckSss(...s), E2 = paar(E1, 0.5);
      return luecken(Z('Das Dreieck A′B′C′ ist ähnlich zu ABC.', 'B′C′ = {{a}} cm', 'C′A′ = {{b}} cm'), { a: lk(s[0] / 2, [[s[0] - s[2] / 2, AD], [2 * s[0], KW]]), b: lk(s[1] / 2, [[s[1] - s[2] / 2, AD], [2 * s[1], KW]]) }, hH2G,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), M('A′', 'B′', s[2] / 2), M('B′', 'C′', 'x'), M('C′', 'A′', 'y')] }), nachweis: [MASS('B′', 'C′', 'a'), MASS('C′', 'A′', 'b')] }); },
    () => { const [b, h, b2] = wahl([[10, 15, 15], [10, 13, 15], [8, 12, 12], [6, 9, 9], [10, 15, 25], [8, 10, 12], [4, 6, 10]]), x = h * b2 / b;
      return zl(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Es wird ähnlich vergrößert auf ${b2} cm Breite.`, 'Berechne die neue Höhe.'), L1(x), [[h + b2 - b, AD], [sauber(h * b / b2), KW]], hH2G,
        { einheit: 'cm', nachweis: [WERT(`${h} · ${b2} : ${b}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5]), s2 = mal(s, k);
      return tabelle(Z('Die Dreiecke 1 und 2 sind ähnlich.', 'Ergänze die Tabelle.'), ['Seite', 'a', 'b', 'c'], [['Dreieck 1 in cm', s[0], L('x'), s[2]], ['Dreieck 2 in cm', n2t(s2[0]), n2t(s2[1]), L('y')]],
        { x: lk(s[1], [[sauber(s2[1] * k), KW]]), y: lk(L1(s2[2]), [[sauber(s[2] + s2[0] - s[0]), AD]]) }, hH2G,
        { nachweis: [RG(`${n2t(s2[0])} : ${s[0]} = ${n2t(k)}`, `${n2t(s2[1])} : ${n2t(k)} = {{x}}`, `${s[2]} · ${n2t(k)} = {{y}}`)] }); },
    () => { const [l, b, l2] = wahl([[4, 6, 6], [4, 2, 6], [6, 4, 9], [2, 6, 3], [8, 6, 12], [4, 10, 6]]), x = b * l2 / l, kk = kind();
      return urteil(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, `Ein ähnliches Rechteck ist ${l2} cm lang.`, `${kk} sagt: „Es ist ${b + l2 - l} cm breit.“`, `${Er(kk)} rechnet: ${l} + ${l2 - l} = ${l2} und ${b} + ${l2 - l} = ${b + l2 - l}.`, 'Beurteile.'),
        b + l2 - l, x, AD, [[sauber(b * l / l2), KW]], hH2G, { term: `${b} · ${l2} : ${l}` }, 'cm'); },
  ]);
  const hH2M = H('M', 'Bei ähnlichen Figuren gilt: Bildseite = k · Originalseite. Stelle mit entsprechenden Seiten eine Verhältnisgleichung auf und löse sie.',
    'Bestimme k aus zwei entsprechenden Seiten. Rechne dann die gesuchte Seite mit k aus.');
  S(H2, 'M', [
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5, 1.2]), E1 = dreieckSss(...s), E2 = paar(E1, k, { dreh: wahl(DREH) }), rueck = wahl([true, false]), s2 = mal(s, k);
      const masse = rueck ? [...mS(N1, s, 'ac'), M('C', 'A', 'x'), ...mS(N2, s2)] : [...mS(N1, s), ...mS(N2, s2, 'c'), M('B′', 'C′', 'x')];
      const loes = rueck ? s[1] : s2[0];
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Berechne x.'), L1(loes), rueck ? [[sauber(s2[1] * k), KW]] : [[sauber(s[0] + s2[2] - s[2]), AD], [sauber(s[0] / k), KW]], hH2M,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse }), nachweis: [rueck ? MASS('C', 'A') : MASS('B′', 'C′')] }); },
    () => { const [b, h, B] = wahl([[30, 20, 2.4], [40, 30, 2], [50, 30, 2.5], [40, 25, 1.6], [60, 45, 2.4], [20, 15, 1.2]]), H0 = rund(h * B / b);
      return zl(Z(`Ein Modellzelt ist vorne ${b} cm breit und ${h} cm hoch.`, `Das echte Zelt ist ähnlich und ${n2t(B)} m breit.`, 'Berechne die Höhe des echten Zelts in Metern.'), L1(H0), [[L1(rund(H0 * 100)), ME], [sauber(h / 100 + B - b / 100), AD]], hH2M,
        { einheit: 'm', nachweis: [WERT(`${h} · ${n2t(B)} : ${b}`)] }); },
    () => { const s = wahl(SSS.filter((x) => x[2] <= 7)), k = wahl([1.5, 0.5, 2.5]);
      return luecken(Z(`Im Heft: Zeichne ein Dreieck ABC mit a = ${s[0]} cm, b = ${s[1]} cm und c = ${s[2]} cm.`, `Zeichne ein ähnliches Dreieck A′B′C′ mit dem Ähnlichkeitsfaktor k = ${n2t(k)}.`, 'Kontrollwert: c′ = {{a}} cm'),
        { a: lk(L1(k * s[2]), [[sauber(s[2] + k), AD], [sauber(s[2] / k), KW]]) }, hH2M, { nachweis: [RG(`${s[2]} · ${n2t(k)} = {{a}}`)] }); },
    () => { const [b, h, b2] = wahl([[9, 13, 22.5], [10, 15, 25], [10, 13, 15], [6, 8, 15], [12, 18, 30], [8, 11, 12]]), x = rund(h * b2 / b);
      if (sauber(x) == null) return null;
      return zl(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Ein ähnliches Poster ist ${n2t(b2)} cm breit.`, 'Berechne die Höhe des Posters.'), L1(x), [[sauber(h + b2 - b), AD], [sauber(h * b / b2), KW]], hH2M,
        { einheit: 'cm', nachweis: [WERT(`${h} · ${n2t(b2)} : ${b}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5]), lang = k * Math.max(...s), u = rund(k * (s[0] + s[1] + s[2]));
      return zl(Z(`Ein Dreieck hat die Seiten ${s[0]} cm, ${s[1]} cm und ${s[2]} cm.`, `Ein ähnliches Dreieck hat als längste Seite ${n2t(lang)} cm.`, 'Berechne den Umfang des ähnlichen Dreiecks.'), L1(u),
        [[sauber(s[0] + s[1] + s[2] + 3 * (lang - Math.max(...s))), AD], [s[0] + s[1] + s[2], SS]], hH2M, { einheit: 'cm', nachweis: [WERT(`(${s[0]} + ${s[1]} + ${s[2]}) · ${n2t(lang)} : ${Math.max(...s)}`)] }); },
    () => { const [l, b, l2] = wahl([[6, 4, 3], [8, 6, 4], [10, 6, 5], [9, 6, 6], [12, 8, 9], [10, 4, 4]]), x = rund(b * l2 / l), kk = kind(), falsch = rund(b * l / l2);
      return urteil(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit. Es wird ähnlich verkleinert, die neue Länge ist ${l2} cm.`, `${kk} rechnet: ${l} : ${l2} = ${n2t(l / l2)}, also neue Breite ${b} · ${n2t(l / l2)} = ${n2t(falsch)} cm.`, 'Beurteile.'),
        falsch, x, KW, [[sauber(b - (l - l2)), AD]], hH2M, { term: `${b} · ${l2} : ${l}` }, 'cm'); },
  ]);
  const hH2E = H('E', 'Ordne entsprechende Seiten über die Länge oder die gleich großen Winkel zu. Dann gilt a′ : a = b′ : b = c′ : c = k. Rechne mit Brüchen, wenn k nicht glatt aufgeht.');
  S(H2, 'E', [
    () => { const s = mal(wahl(SSS.filter((x) => x[2] <= 6)), 3), k = wahl([4 / 3, 2 / 3, 5 / 3]), s2 = mal(s, k), perm = mische(['D', 'E', 'F']);
      const E1 = dreieckSss(...s), E2 = daneben(E1, umbenennen(drehe(spiegle(dreieckSss(...s2)), wahl([0, 40, 80])), { A: perm[0], B: perm[1], C: perm[2] }), 1.2);
      return luecken(Z('Die Dreiecke ABC und DEF sind ähnlich. DEF ist gespiegelt.', `${perm[1]}${perm[2]} = {{a}} cm`, `${perm[2]}${perm[0]} = {{b}} cm`),
        { a: lk(s2[0], [[s[0] + s2[2] - s[2], AD]]), b: lk(s2[1], [[s[1] + s2[2] - s[2], AD]]) }, hH2E,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, perm], masse: [...mS(N1, s), M(perm[0], perm[1], s2[2]), M(perm[1], perm[2], 'x'), M(perm[2], perm[0], 'y')] }),
          nachweis: [MASS(perm[1], perm[2], 'a'), MASS(perm[2], perm[0], 'b')] }); },
    () => { const [l, b, L2] = wahl([[8, 5, 12], [6, 4, 15], [10, 4, 15], [8, 6, 10], [12, 5, 18], [6, 5, 9]]), x = rund(b * L2 / l, 2);
      return luecken(Z(`Im Heft: Zeichne ein Rechteck, das ${l} cm lang und ${b} cm breit ist.`, `Zeichne daneben ein ähnliches Rechteck, dessen lange Seite ${L2} cm lang ist.`, 'Kontrollwert: Die kurze Seite ist {{a}} cm lang.'),
        { a: lk(L1(x), [[b + L2 - l, AD], [sauber(b * l / L2, 2), KW]]) }, hH2E, { nachweis: [RG(`${b} · ${L2} : ${l} = {{a}}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 4 / 3, 0.5]), s2 = mal(s, k); if (s2.some((x) => sauber(x, 2) == null)) return null;
      return zl(Z(`Dreieck 1 hat die Seiten ${s[0]} cm, ${s[1]} cm und x.`, `Dreieck 2 hat die Seiten ${n2t(s2[0])} cm, ${n2t(s2[1])} cm und ${n2t(s2[2])} cm.`, 'Die Dreiecke sind ähnlich, die Seiten entsprechen sich in dieser Reihenfolge. Berechne x.'),
        s[2], [[sauber(s2[2] * k, 2), KW], [sauber(s2[2] - (s2[0] - s[0]), 2), AD]], hH2E, { einheit: 'cm', nachweis: [WERT(`${n2t(s2[2])} · ${s[0]} : ${n2t(s2[0])}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2, 2.5]), kk = kind(), falsch = rund(k * s[0]), richtig = rund(k * s[1]);
      return urteil(Z('Die Dreiecke ABC und DEF sind ähnlich. A entspricht F, B entspricht E und C entspricht D.', `Es gilt AB = ${s[2]} cm, BC = ${s[0]} cm, CA = ${s[1]} cm und FE = ${n2t(k * s[2])} cm.`, `${kk} sagt: „DF = ${n2t(falsch)} cm.“`, 'Beurteile.'),
        falsch, richtig, EZ, [[sauber(s[1] + k * s[2] - s[2]), AD]], hH2E, { term: `${n2t(k * s[2])} : ${s[2]} · ${s[1]}` }, 'cm'); },
    () => { const [u1, u2, A1] = wahl([[12, 30, 6], [10, 20, 4], [12, 18, 8], [15, 45, 9], [8, 20, 4], [9, 27, 3]]), k = u2 / u1, A2 = rund(A1 * k * k, 2);
      return zl(Z(`Zwei Dreiecke sind ähnlich. Ihre Umfänge sind ${u1} cm und ${u2} cm.`, `Das kleine Dreieck hat den Flächeninhalt ${A1} cm².`, 'Berechne den Flächeninhalt des großen Dreiecks.'), L1(A2), [[sauber(A1 * k, 2), FK], [A1 + u2 - u1, AD]], hH2E,
        { einheit: 'cm²', nachweis: [WERT(`${A1} · (${u2} : ${u1}) · (${u2} : ${u1})`)] }); },
    () => { const [b, h, B, Hh] = wahl([[10, 15, 50, 70], [10, 15, 40, 60], [9, 13, 45, 65], [13, 18, 39, 50], [10, 13, 30, 40]]), ja = B / b === Hh / h;
      const o = ja ? [opt(`Ja. ${B} : ${b} = ${n2t(B / b)} und ${Hh} : ${h} = ${n2t(Hh / h)}. Das Poster ist ähnlich zum Foto.`, true), opt('Nein. Ein Poster ist viel größer als ein Foto.', false, KV), opt(`Nein. ${B} − ${b} und ${Hh} − ${h} sind verschieden.`, false, AD)]
        : [opt(`Nein. ${B} : ${b} = ${n2t(B / b)}, aber ${h} · ${n2t(B / b)} = ${n2t(h * B / b)} und nicht ${Hh}.`, true), opt('Ja. Beide sind Rechtecke.', false, GF), opt(`Ja. ${Hh} : ${B} ist ungefähr ${h} : ${b}.`, false), opt(`Nein. ${B} − ${b} und ${Hh} − ${h} sind verschieden.`, false, AD)];
      return aw(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Es soll ohne Rand und ohne Abschneiden auf ein Poster mit ${B} cm Breite und ${Hh} cm Höhe.`, 'Geht das? Begründe.'), o, hH2E,
        { nachweis: [RG(`${b} · ${n2t(B / b)} = ${B}`, `${h} · ${n2t(B / b)} = ${n2t(h * B / b)}`)] }); },
  ]);

  // ================= D1: Ähnlichkeitssätze =================
  // Zwei Dreiecke mit Angaben für einen Satz. Bei ja sind sie ähnlich (Faktor k), sonst nicht. o: { dreh, spiegel }.
  function satzBild(satz, ja, { dreh = 0, spiegel = false, namen = N2 } = {}) {
    const k = wahl([1.5, 2, 0.5, 2.5]);
    if (satz === 'WW') {
      // Ohne Längen im Bild ist das zweite Dreieck höchstens 1,6-mal so groß (oder 0,7-mal so klein), damit die Winkelgrößen im kleineren Platz haben.
      const w = wahl(WINKEL), [al, be] = w, be2 = ja ? be : be + wahl([-10, 10]), kw = k > 1 ? Math.min(k, 1.6) : Math.max(k, 0.7);
      const E1 = dreieckWsw(4, al, be); let E2 = dreieckWsw(4 * kw, al, be2); if (spiegel) E2 = spiegle(E2); if (dreh) E2 = drehe(E2, dreh);
      E2 = daneben(E1, umbenennen(E2, { A: namen[0], B: namen[1], C: namen[2] }), 1.2);
      const zweite = wahl([[1, 2], [0, 2], [0, 1]]), w2 = [al, be2, 180 - al - be2], n = (i) => [namen[i], namen[(i + 1) % 3], namen[(i + 2) % 3]];
      // Ist das erste Dreieck flach, stehen die Winkelgrößen an A und B zu dicht: Dann zeigt es die Winkel bei A und C.
      const flach = E1.C[1] < 3;
      return { k: kw, E: { ...E1, ...E2 }, winkel: [WI('A', 'B', 'C', al), flach ? WI('C', 'A', 'B', 180 - al - be) : WI('B', 'C', 'A', be), ...zweite.map((i) => WI(...n(i), w2[i]))], masse: [] };
    }
    if (satz === 'sss') {
      const s = wahl(SSS), s2 = ja ? mal(s, k) : [k * s[0], k * s[1], k * s[2] + 1];
      const E1 = dreieckSss(...s); let E2 = dreieckSss(...s2); if (spiegel) E2 = spiegle(E2); if (dreh) E2 = drehe(E2, dreh);
      E2 = daneben(E1, umbenennen(E2, { A: namen[0], B: namen[1], C: namen[2] }), 1.2);
      return { k, E: { ...E1, ...E2 }, winkel: [], masse: [...mS(N1, s), ...mS(namen, s2)] };
    }
    const [b, c] = wahl([[3, 4], [2, 4], [3, 5], [4, 5], [2, 3]]), al = wahl([40, 50, 60, 70, 80]), al2 = ja ? al : al + wahl([-15, 15]);
    const E1 = dreieckSws(b, c, al); let E2 = dreieckSws(k * b, k * c, al2); if (spiegel) E2 = spiegle(E2); if (dreh) E2 = drehe(E2, dreh);
    E2 = daneben(E1, umbenennen(E2, { A: namen[0], B: namen[1], C: namen[2] }), 1.2);
    return { k, E: { ...E1, ...E2 }, winkel: [WI('A', 'B', 'C', al), WI(namen[0], namen[1], namen[2], al2)], masse: [M('A', 'B', c), M('C', 'A', b), M(namen[0], namen[1], k * c), M(namen[2], namen[0], k * b)] };
  }
  const SATZ_TEXT = { WW: 'Ähnlichkeitssatz WW: zwei gleich große Winkel', sss: 'Ähnlichkeitssatz sss: alle drei Seitenverhältnisse gleich', sws: 'Ähnlichkeitssatz sws: zwei Seitenverhältnisse und der Winkel dazwischen gleich', keiner: 'Die Dreiecke sind nicht ähnlich.' };
  const satzOptionen = (richtig) => Object.entries(SATZ_TEXT).map(([s, t]) => opt(t, s === richtig, s === richtig ? undefined : s === 'keiner' ? GF : KV));

  const hD1F = H('F', 'Zwei Dreiecke sind ähnlich, wenn zwei Winkel gleich groß sind. Dann ist auch der dritte Winkel gleich groß.',
    ['Dreieck 1 hat 50° und 60°. Dreieck 2 hat auch 50° und 60°. Die Dreiecke sind ähnlich.', 'Dreieck 1 hat 40° und 80°. Dreieck 2 hat 40° und 70°. Die Dreiecke sind nicht ähnlich.'],
    'Vergleiche die Winkel der beiden Dreiecke. Prüfe, ob zwei Winkel gleich groß sind.');
  S(D1, 'F', [
    () => { const w = wahl(WINKEL), [al, be] = w, k = wahl([2, 0.5]), E1 = dreieckWsw(4, al, be), E2 = paar(E1, k);
      return aw(Z('Sind die Dreiecke ABC und A′B′C′ ähnlich?'), [opt('Ja. Zwei Winkel sind gleich groß.', true), opt('Nein. Die Dreiecke sind verschieden groß.', false, KV), opt('Nein. Alle Seiten müssen gleich lang sein.', false)], hD1F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('A′', 'B′', 'C′', al), WI('B′', 'C′', 'A′', be)] }), nachweis: [AEHN(N1, N2, true)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), E1 = dreieckWsw(4, al, be), E2 = paar(E1, 2);
      return luecken(Z('Berechne den dritten Winkel in beiden Dreiecken.', 'γ = {{a}}°', 'γ′ = {{b}}°', 'Alle drei Winkel sind gleich.', 'Die Dreiecke sind ähnlich.'), { a: lk(ga, [[180 - al, SS]]), b: lk(ga, [[180 - al, SS], [2 * ga < 180 ? 2 * ga : null, WV]]) }, hD1F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('C', 'A', 'B', 'γ'), WI('A′', 'B′', 'C′', al), WI('B′', 'C′', 'A′', be), WI('C′', 'A′', 'B′', 'γ′')] }),
          nachweis: [RG(`180 − ${al} − ${be} = {{a}}`), WMASS('C', 'A', 'B', 'a'), WMASS('C′', 'A′', 'B′', 'b')] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, be2 = be + wahl([-10, 10]), E1 = dreieckWsw(4, al, be), E2 = daneben(E1, umbenennen(dreieckWsw(8, al, be2), { A: 'A′', B: 'B′', C: 'C′' }), 1.2);
      return aw(Z('Sind die Dreiecke ABC und A′B′C′ ähnlich?'), [opt('Nein. Nur ein Winkel ist gleich groß.', true), opt('Ja. Ein gleicher Winkel reicht.', false, GF), opt('Ja. Beide Dreiecke haben drei Ecken.', false, GF)], hD1F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('A′', 'B′', 'C′', al), WI('B′', 'C′', 'A′', be2)] }), nachweis: [AEHN(N1, N2, false)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, E1 = dreieckWsw(4, al, be), t = (x, y) => `ein Dreieck mit ${x}° und ${y}°`;
      return aw(Z('Welches Dreieck ist ähnlich zum Dreieck ABC?'), [opt(t(al, be), true), opt(t(al, be + 10), false, GF), opt(t(al + 10, be + 10), false, GF)], hD1F,
        { bild: fig({ punkte: E1, vielecke: [N1], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be)] }), nachweis: [WWAHL([al, be], 'optionen')] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), E1 = dreieckWsw(4, al, be), E2 = paar(E1, 2);
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Wie groß ist der Winkel β′?'), be, [[180 - al - ga === be ? null : 0, null], [2 * be < 180 ? 2 * be : null, WV]], hD1F,
        { einheit: '°', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('C', 'A', 'B', ga), WI('B′', 'C′', 'A′', 'β′')] }), nachweis: [WMASS('B′', 'C′', 'A′'), RG(`180 − ${al} − ${ga} = ${be}`)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, k = wahl([2, 3]), E1 = dreieckWsw(3, al, be), E2 = paar(E1, k);
      return wahl1(Z(`Das Dreieck A′B′C′ ist ${k}-mal so groß wie ABC und ähnlich dazu.`, 'Wie groß ist der Winkel α′?'), `${al}°`, [[k * al < 180 ? `${k * al}°` : null, WV], [`${180 - al}°`, SS], [`${al + k}°`, AD]], hD1F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('A′', 'B′', 'C′', 'α′')] }), nachweis: [WMASS('A′', 'B′', 'C′')] }); },
  ]);
  const hD1G = H('G', 'Stimmen zwei Dreiecke in zwei Winkeln überein, sind sie ähnlich. Den dritten Winkel berechnest du mit der Winkelsumme 180°.',
    ['Dreieck 1: 40° und 60°, also 80°. Dreieck 2: 60° und 80°. Beide haben 40°, 60° und 80°. Sie sind ähnlich.', 'Dreieck 1: 50° und 70°, also 60°. Dreieck 2: 50° und 50°, also 80°. Sie sind nicht ähnlich.'],
    'Berechne in jedem Dreieck den dritten Winkel. Vergleiche dann alle drei Winkel.');
  S(D1, 'G', [
    () => { const ja = wahl([true, false]), b = satzBild('WW', ja);
      const o = ja ? [opt('Ja. Alle drei Innenwinkel stimmen überein.', true), opt('Nein. Die Winkel stehen an verschiedenen Ecken.', false, EZ), opt('Nein. Die Dreiecke sind verschieden groß.', false, KV)]
        : [opt('Nein. Die Innenwinkel stimmen nicht überein.', true), opt('Ja. Ein Winkel ist gleich groß, das reicht.', false, GF), opt('Ja. Beide Dreiecke sind spitzwinklig.', false, GF)];
      return aw(Z('Sind die Dreiecke ABC und A′B′C′ ähnlich?', 'Berechne die fehlenden Winkel.'), o, hD1G,
        { bild: fig({ punkte: b.E, vielecke: [N1, N2], winkel: b.winkel }), nachweis: [AEHN(N1, N2, ja)] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), E1 = dreieckWsw(4, al, be), t = (x, y) => `ein Dreieck mit ${x}° und ${y}°`;
      return aw(Z('Welches Dreieck ist ähnlich zum Dreieck ABC?'), [opt(t(be, ga), true), opt(t(al, be + 10), false, GF), opt(t(ga, ga), false, GF)], hD1G,
        { bild: fig({ punkte: E1, vielecke: [N1], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be)] }), nachweis: [WWAHL([al, be], 'optionen')] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), E1 = dreieckWsw(4, al, be), E2 = paar(E1, wahl([1.5, 0.5]));
      return luecken(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'γ = {{a}}°', 'β′ = {{b}}°'), { a: lk(ga, [[180 - al, SS]]), b: lk(be, [[180 - ga, SS]]) }, hD1G,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('C', 'A', 'B', 'γ'), WI('C′', 'A′', 'B′', ga), WI('B′', 'C′', 'A′', 'β′')] }),
          nachweis: [RG(`180 − ${al} − ${be} = {{a}}`), WMASS('C', 'A', 'B', 'a'), WMASS('B′', 'C′', 'A′', 'b')] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), E1 = dreieckWsw(4, al, be), E2 = paar(E1, wahl([1.5, 0.5]));
      return zl(Z('Die Dreiecke ABC und A′B′C′ sind ähnlich.', 'Berechne den Winkel β′.'), be, [[180 - al, SS]], hD1G,
        { einheit: '°', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('C', 'A', 'B', ga), WI('B′', 'C′', 'A′', 'β′')] }), nachweis: [WMASS('B′', 'C′', 'A′')] }); },
    () => { const [al, be] = wahl(WINKEL), t = wahl([0.4, 0.5, 0.6]), E = dreieckWsw(6, al, be), D = [rund(E.C[0] + t * (E.A[0] - E.C[0])), rund(E.C[1] + t * (E.A[1] - E.C[1]))], F = [rund(E.C[0] + t * (E.B[0] - E.C[0])), rund(E.C[1] + t * (E.B[1] - E.C[1]))];
      return aw(Z('Die Strecke DE ist parallel zu AB.', 'Warum sind die Dreiecke ABC und DEC ähnlich?'),
        [opt('Beide haben den Winkel bei C. Die Winkel bei A und bei D sind Stufenwinkel an Parallelen, also gleich groß.', true), opt('DE ist kürzer als AB.', false, GF),
          opt('Alle Dreiecke mit einer gemeinsamen Ecke sind ähnlich.', false, GF), opt('Die Seiten von DEC sind um gleich viel kürzer.', false, AD)], hD1G,
        { bild: fig({ punkte: { ...E, D, E: F }, vielecke: [N1], linien: [['D', 'E', { par: 1 }], ['A', 'B', { par: 1 }]] }), nachweis: [AEHN(N1, ['D', 'E', 'C'], true, t)] }); },
    () => { const v = wahl(['recht', 'gleichschenklig', 'stumpf']), kk = kind();
      const t = { recht: ['Zwei rechtwinklige Dreiecke sind immer ähnlich, sie haben ja beide 90°.', 'Gegenbeispiel: 90° und 30° gegen 90° und 45°.'],
        gleichschenklig: ['Zwei gleichschenklige Dreiecke sind immer ähnlich, sie haben ja beide zwei gleiche Winkel.', 'Gegenbeispiel: 70° und 70° gegen 50° und 50°.'],
        stumpf: ['Zwei stumpfwinklige Dreiecke mit 120° sind immer ähnlich.', 'Gegenbeispiel: 120° und 40° gegen 120° und 20°.'] }[v];
      return aw(Z(`${kk} sagt: „${t[0]}“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es müssen zwei Winkel übereinstimmen. ${t[1]}`, true), opt('Richtig. Ein gleicher Winkel reicht.', false, GF),
        opt('Richtig. Solche Dreiecke haben immer dieselbe Form.', false, GF), opt('Falsch. Solche Dreiecke sind nie ähnlich.', false)], hD1G, { nachweis: [FREI('WW braucht zwei gleich große Winkel; das Gegenbeispiel hat verschiedene dritte Winkel')] }); },
  ]);
  const hD1M = H('M', 'Ähnlichkeitssätze: WW heißt zwei gleich große Winkel. sss heißt alle drei Seitenverhältnisse gleich. sws heißt zwei Seitenverhältnisse gleich und der Winkel dazwischen gleich groß.',
    'Schau, welche Angaben in beiden Dreiecken stehen: Winkel oder Seiten. Prüfe dann die Winkel oder die Verhältnisse.');
  S(D1, 'M', [
    () => { const satz = wahl(['WW', 'sss', 'sws']), b = satzBild(satz, true, { dreh: wahl(DREH) });
      return aw(Z('Die Dreiecke sind ähnlich.', 'Mit welchem Ähnlichkeitssatz kannst du das begründen?'), satzOptionen(satz), hD1M,
        { bild: fig({ punkte: b.E, vielecke: [N1, N2], winkel: b.winkel, masse: b.masse }), nachweis: [SATZ(N1, N2, satz)] }); },
    () => { const satz = wahl(['WW', 'sss', 'sws']), ja = wahl([true, false]), b = satzBild(satz, ja, { dreh: wahl(DREH) });
      return aw(Z('Sind die Dreiecke ähnlich? Wähle die passende Begründung.'), satzOptionen(ja ? satz : 'keiner'), hD1M,
        { bild: fig({ punkte: b.E, vielecke: [N1, N2], winkel: b.winkel, masse: b.masse }), nachweis: [SATZ(N1, N2, ja ? satz : 'keiner')] }); },
    () => { const w = wahl(WINKEL), [al, be] = w, ga = gamma(w), k = wahl([1.5, 2.5, 0.5, 2]), E1 = dreieckWsw(4, al, be), E2 = paar(E1, k, { dreh: wahl(DREH) });
      return luecken(Z('Die Dreiecke ABC und A′B′C′ sind nach dem Ähnlichkeitssatz WW ähnlich.', 'Ähnlichkeitsfaktor von ABC nach A′B′C′: k = {{a}}', 'β′ = {{b}}°'),
        { a: lk(L1(k), [[sauber(1 / k), KW], [sauber(4 * k - 4), AD]]), b: lk(be, [[rund(be * k), WV]]) }, hD1M,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], winkel: [WI('A', 'B', 'C', al), WI('B', 'C', 'A', be), WI('A′', 'B′', 'C′', al), WI('C′', 'A′', 'B′', ga), WI('B′', 'C′', 'A′', 'β′')], masse: [M('A', 'B', 4), M('A′', 'B′', 4 * k)] }),
          nachweis: [WERT(`${n2t(4 * k)} : 4`, 'a'), WMASS('B′', 'C′', 'A′', 'b'), SATZ(N1, N2, 'WW')] }); },
    () => { const [b, c] = wahl([[3, 4], [2, 4], [3, 5], [4, 5], [2, 3]]), al = wahl([40, 50, 60, 70]), k = wahl([1.5, 2.5, 0.5]), E1 = dreieckSws(b, c, al), E2 = paar(E1, k, { dreh: wahl(DREH) });
      return luecken(Z('Prüfe den Ähnlichkeitssatz sws.', 'A′B′ : AB = {{a}}', 'C′A′ : CA = {{b}}', 'Der Winkel dazwischen ist in beiden Dreiecken {{c}}° groß.'),
        { a: lk(L1(k), [[sauber(1 / k), KW]]), b: lk(L1(k), [[sauber(1 / k), KW]]), c: lk(al, [[rund(al * k), WV]]) }, hD1M,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [M('A', 'B', c), M('C', 'A', b), M('A′', 'B′', k * c), M('C′', 'A′', k * b)], winkel: [WI('A', 'B', 'C', al), WI('A′', 'B′', 'C′', al)] }),
          nachweis: [RG(`${n2t(k * c)} : ${c} = {{a}}`, `${n2t(k * b)} : ${b} = {{b}}`), WMASS('A′', 'B′', 'C′', 'c'), SATZ(N1, N2, 'sws')] }); },
    () => { const [al, be] = wahl(WINKEL), [cd, ca] = wahl([[2, 5], [3, 5], [2, 4], [4, 5], [3, 6]]), E = dreieckWsw(6, al, be), t = cd / ca;
      const D = [rund(E.C[0] + t * (E.A[0] - E.C[0])), rund(E.C[1] + t * (E.A[1] - E.C[1]))], F = [rund(E.C[0] + t * (E.B[0] - E.C[0])), rund(E.C[1] + t * (E.B[1] - E.C[1]))];
      const P = { A: E.A, B: E.B, C: E.C, D, E: F }, sk = ca / abstC(E);
      return zl(Z('DE ist parallel zu AB.', 'Die Dreiecke DEC und ABC sind ähnlich. Bestimme den Ähnlichkeitsfaktor k von DEC nach ABC.'), L1(rund(ca / cd)), [[sauber(cd / ca), KW], [ca - cd, AD]], hD1M,
        { bild: fig({ punkte: skaliere(P, sk), vielecke: [N1], linien: [['D', 'E', { par: 1 }], ['A', 'B', { par: 1 }]], masse: [M('C', 'D', cd), M('C', 'A', ca)] }),
          nachweis: [AEHN(['D', 'E', 'C'], N1, true, rund(ca / cd)), WERT(`${ca} : ${cd}`)] }); },
    () => aw(Z('Warum reichen bei Dreiecken schon zwei gleich große Winkel für die Ähnlichkeit?'),
      [opt('Wegen der Winkelsumme 180° ist dann auch der dritte Winkel gleich groß.', true), opt('Weil dann auch zwei Seiten gleich lang sind.', false, KV),
        opt('Weil alle Dreiecke ähnlich sind.', false, GF), opt('Weil drei gleiche Winkel ein Dreieck eindeutig festlegen.', false, DW)], hD1M, { nachweis: [FREI('Winkelsumme im Dreieck')] }),
  ]);
  const hD1E = H('E', 'WW: zwei Winkel gleich. sss: a′ : a = b′ : b = c′ : c. sws: zwei Seitenverhältnisse gleich und der eingeschlossene Winkel gleich. Bei gespiegelten Dreiecken ordnest du über Winkel oder Seitenlängen zu.');
  S(D1, 'E', [
    () => { const satz = wahl(['WW', 'sss', 'sws']), ja = wahl([true, true, false]), b = satzBild(satz, ja, { spiegel: true, dreh: wahl([0, 40, 80]), namen: ['D', 'E', 'F'] });
      return aw(Z('Sind die Dreiecke ABC und DEF ähnlich? Wähle die passende Begründung.'), satzOptionen(ja ? satz : 'keiner'), hD1E,
        { bild: fig({ punkte: b.E, vielecke: [N1, ['D', 'E', 'F']], winkel: b.winkel, masse: b.masse }), nachweis: [SATZ(N1, ['D', 'E', 'F'], ja ? satz : 'keiner')] }); },
    () => { const [b, c] = wahl([[4, 6], [6, 8], [3, 5], [4, 10], [6, 9]]), k = wahl([1.5, 2.5, 0.5, 4 / 3]), al = wahl([45, 55, 65]);
      if (sauber(k * c, 2) == null || sauber(k * b, 2) == null) return null;
      return luecken(Z(`Dreieck ABC: b = ${b} cm, c = ${c} cm, α = ${al}°.`, `Dreieck DEF: e = ${n2t(rund(k * b))} cm, f = ${n2t(rund(k * c))} cm, δ = ${al}°.`, 'Begründe mit dem Ähnlichkeitssatz sws, dass die Dreiecke ähnlich sind.', 'e : b = {{a}}', 'f : c = {{b}}', 'Beide Verhältnisse sind gleich, und der Winkel zwischen den Seiten ist gleich groß.'),
        { a: lk(L1(rund(k, 4)), [[sauber(1 / k, 2), KW]]), b: lk(L1(rund(k, 4)), [[sauber(1 / k, 2), KW]]) }, hD1E,
        { nachweis: [RG(`${n2t(rund(k * b))} : ${b} = {{a}}`, `${n2t(rund(k * c))} : ${c} = {{b}}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2, 2.5]), [al, be] = wahl(WINKEL), ga = 180 - al - be, [b, c] = wahl([[3, 4], [4, 6], [2, 5]]), w = wahl([40, 50, 70]);
      const paare = [[`${s.join(' cm, ')} cm und ${mal(s, k).map(n2t).join(' cm, ')} cm`, 'sss'], [`${al}° und ${be}° sowie ${be}° und ${ga}°`, 'WW'],
        [`b = ${b} cm, c = ${c} cm, α = ${w}° sowie e = ${n2t(k * b)} cm, f = ${n2t(k * c)} cm, δ = ${w}°`, 'sws']];
      return zuordnen(Z('Ordne jedem Paar von Dreiecken den passenden Ähnlichkeitssatz zu.'), paare, hD1E, { nachweis: [{ art: 'satzpaare', zeilen: paare.map(([l, r]) => `${r}: ${l}`) }] }); },
    () => { const [b, c] = wahl([[4, 6], [3, 5], [4, 5], [6, 8]]), k = wahl([1.5, 2]), be = wahl([30, 35, 40]), kk = kind();
      return aw(Z(`Dreieck ABC: b = ${b} cm, c = ${c} cm, β = ${be}°.`, `Dreieck DEF: e = ${n2t(k * b)} cm, f = ${n2t(k * c)} cm, ε = ${be}°.`, `${kk} sagt: „Die Dreiecke sind nach sws ähnlich.“`, 'Beurteile.'),
        [opt('Falsch. β liegt nicht zwischen b und c. sws passt hier nicht.', true), opt('Richtig. Zwei Seitenverhältnisse und ein Winkel reichen immer.', false, KV),
          opt('Falsch. Bei sws müssen alle drei Seiten gleich lang sein.', false, KV), opt('Richtig. Die Seiten sind alle mit demselben Faktor malgenommen.', false, GF)], hD1E,
        { nachweis: [FREI('Der Winkel zwischen b und c ist α, nicht β'), RG(`${n2t(k * b)} : ${b} = ${n2t(k)}`, `${n2t(k * c)} : ${c} = ${n2t(k)}`)] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5]), s2 = mal(s, k);
      return zl(Z(`Die Dreiecke mit den Seiten ${n2t(s2[0])} cm, ${n2t(s2[1])} cm, ${n2t(s2[2])} cm und ${s[0]} cm, ${s[1]} cm, x sind nach sss ähnlich.`, 'Die Seiten entsprechen sich in dieser Reihenfolge. Berechne x.'),
        s[2], [[sauber(s2[2] * k), KW], [sauber(s2[2] - (s2[0] - s[0])), AD]], hD1E, { einheit: 'cm', nachweis: [WERT(`${n2t(s2[2])} · ${s[0]} : ${n2t(s2[0])}`)] }); },
    () => { const liste = [['Stimmen zwei Winkel überein, ist auch der dritte gleich groß.', true], ['Zwei gleichschenklige Dreiecke sind immer ähnlich.', false, GF],
      ['Bei sws muss der gleiche Winkel zwischen den beiden Seiten liegen.', true], ['Drei gleiche Winkel legen ein Dreieck eindeutig fest.', false, DW],
      ['Zwei rechtwinklige Dreiecke mit einem gleichen spitzen Winkel sind ähnlich.', true], ['Zwei gleichseitige Dreiecke sind nur ähnlich, wenn sie gleich groß sind.', false, KV]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hD1E, { nachweis: [FREI('Ähnlichkeitssätze WW, sss, sws')] }); },
  ]);

  // ================= D2: Seiten in ähnlichen Dreiecken, Sachaufgaben =================
  // Schatten: Stab PQ mit Schatten PR, Baum UV mit Schatten UW, beide senkrecht auf dem Boden, Sonnenstrahlen parallel.
  const schatten = (h, s, H0, S0, frage) => {
    const P = { P: [0, 0], Q: [0, h], R: [s, 0] }, U = { U: [s + 1.5, 0], V: [s + 1.5, H0], W: [s + 1.5 + S0, 0] };
    return fig({ punkte: { ...P, ...U }, vielecke: [['P', 'Q', 'R'], ['U', 'V', 'W']], ohneName: ['P', 'Q', 'R', 'U', 'V', 'W'],
      masse: [M('P', 'Q', h, 'm'), M('P', 'R', s, 'm'), frage === 'H' ? M('U', 'V', 'h') : M('U', 'V', H0, 'm'), frage === 'S' ? M('U', 'W', 's') : M('U', 'W', S0, 'm')],
      winkel: [WI('P', 'R', 'Q', 90), WI('U', 'W', 'V', 90)] });
  };
  const hD2F = H('F', 'Ähnliche Dreiecke: Ist eine Seite doppelt so lang, sind alle Seiten doppelt so lang.',
    ['Stab 1 m, Schatten 2 m: Der Schatten ist doppelt so lang wie der Stab.', 'Kleines Dreieck 3 cm hoch, großes Dreieck 3-mal so groß: Es ist 9 cm hoch.'],
    'Finde heraus, wie oft die bekannte Seite in die große Seite passt. Nimm die gesuchte Seite genauso oft.');
  S(D2, 'F', [
    () => { const [h, s] = wahl([[1, 2], [2, 3], [1, 3], [2, 2]]), k = wahl([2, 3]);
      return zl(Z('Ein Stab und ein Baum werfen zur selben Zeit Schatten.', 'Die beiden Dreiecke sind ähnlich.', `Der Schatten des Baums ist ${k}-mal so lang wie der Schatten des Stabs.`, 'Wie hoch ist der Baum?'), k * h, [[h + k * s - s, AD], [k * s, GF]], hD2F,
        { einheit: 'm', bild: schatten(h, s, k * h, k * s, 'H'), nachweis: [MASS('U', 'V')] }); },
    () => { const [a, b] = wahl([[3, 4], [2, 3], [4, 3], [2, 5], [3, 2]]), k = wahl([2, 3]), E1 = { A: [0, 0], B: [a, 0], C: [0, b] }, E2 = paar(E1, k);
      return zl(Z('Die rechtwinkligen Dreiecke sind ähnlich.', 'Wie lang ist x?'), k * b, [[b + k * a - a, AD]], hD2F,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [M('A', 'B', a), M('A', 'C', b), M('A′', 'B′', k * a), M('A′', 'C′', 'x')], winkel: [WI('A', 'B', 'C', 90), WI('A′', 'B′', 'C′', 90)] }), nachweis: [MASS('A′', 'C′')] }); },
    () => { const [a, b] = wahl([[8, 6], [6, 4], [4, 6], [8, 4], [6, 8]]), E1 = { A: [0, 0], B: [a, 0], C: [0, b] }, E2 = paar(E1, 0.5);
      return luecken(Z('Das kleine Dreieck ist ähnlich zum großen und halb so groß.', 'A′B′ = {{a}} cm', 'A′C′ = {{b}} cm'), { a: lk(a / 2, [[2 * a, KW]]), b: lk(b / 2, [[2 * b, KW]]) }, hD2F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [M('A', 'B', a), M('A', 'C', b), M('A′', 'B′', 'x'), M('A′', 'C′', 'y')], winkel: [WI('A', 'B', 'C', 90), WI('A′', 'B′', 'C′', 90)] }),
          nachweis: [MASS('A′', 'B′', 'a'), MASS('A′', 'C′', 'b')] }); },
    () => { const s = wahl([2, 3]), [x, y] = mische([2, 3, 4]).slice(0, 2);
      return tabelle(Z(`Ein Stab ist 1 m hoch und wirft ${s} m Schatten.`, 'Zur selben Zeit werfen andere Stäbe Schatten.', 'Die Dreiecke sind ähnlich.', 'Ergänze die Tabelle.'), ['Höhe in m', 1, x, y], [['Schatten in m', s, L('a'), L('b')]],
        { a: lk(x * s, [[x + s - 1, AD]]), b: lk(y * s, [[y + s - 1, AD]]) }, hD2F, { bild: schatten(1, s, x, x * s, 'keiner'), nachweis: [RG(`${x} · ${s} = {{a}}`, `${y} · ${s} = {{b}}`)] }); },
    () => { const [g, h] = wahl([[4, 3], [6, 4], [4, 2], [6, 2], [2, 2]]), k = wahl([2, 3]);
      // Im kleinen Zelt ist neben der Höhe kein Platz für das Maß: Es steht an einer Maßlinie rechts daneben, mit einer Hilfslinie von der Spitze.
      const E1 = { A: [0, 0], B: [g, 0], C: [g / 2, h], H: [g / 2, 0] }, R = { R: [g + 0.6, 0], T: [g + 0.6, h] };
      const E2 = daneben({ ...E1, ...R }, umbenennen(skaliere(E1, k), { A: 'A′', B: 'B′', C: 'C′', H: 'H′' }), 1.2);
      return zl(Z('Das Modell eines Zelts und das echte Zelt sind vorne ähnliche Dreiecke.', `Das echte Zelt ist ${k}-mal so groß.`, 'Wie hoch ist das echte Zelt?'), k * h, [[h + k * g - g, AD]], hD2F,
        { einheit: 'dm', bild: fig({ punkte: { ...E1, ...R, ...E2 }, vielecke: [N1, N2], linien: [['C', 'H', { stil: 'hoehe' }], ['C', 'T', { stil: 'hilfs' }], ['C′', 'H′', { stil: 'hoehe' }]], ohneName: ['H', 'H′'], versteckt: ['R', 'T'],
          masse: [M('A', 'B', g, 'dm'), [...M('R', 'T', h, 'dm').slice(0, 3), { ebene: 1, seite: -1 }], M('A′', 'B′', k * g, 'dm'), M('H′', 'C′', 'h')] }), nachweis: [MASS('H′', 'C′')] }); },
    () => { const [a, b] = wahl([[3, 5], [3, 4], [4, 3], [4, 5]]), k = 3, E1 = { A: [0, 0], B: [a, 0], C: [0, b] }, E2 = paar(E1, k);
      return wahl1(Z('Die rechtwinkligen Dreiecke sind ähnlich.', 'Wie lang ist die Seite A′C′?'), `${k * b} cm`, [[`${b + k * a - a} cm`, AD], [`${k * a} cm`, GF], [`${b} cm`, KV]], hD2F,
        { bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [M('A', 'B', a), M('A', 'C', b), M('A′', 'B′', k * a), M('A′', 'C′', '?')], winkel: [WI('A', 'B', 'C', 90), WI('A′', 'B′', 'C′', 90)] }), nachweis: [MASS('A′', 'C′')] }); },
  ]);
  const hD2G = H('G', 'Bei ähnlichen Dreiecken haben entsprechende Seiten das gleiche Verhältnis. Bestimme den Faktor aus zwei entsprechenden Seiten.',
    ['Stab 2 m, Schatten 4 m. Baumschatten 9 m: 9 : 4 = 2,25. Der Baum ist 2 · 2,25 = 4,5 m hoch.', 'Kleines Dreieck 4 cm und 6 cm. Großes Dreieck 6 cm und x: 6 : 4 = 1,5, x = 6 · 1,5 = 9 cm.'],
    'Teile den Schatten des Baums durch den Schatten des Stabs. Nimm die Höhe des Stabs mit diesem Faktor mal.');
  S(D2, 'G', [
    () => { const [h, s, S0] = wahl([[2, 3, 12], [2, 4, 15], [2, 4, 9], [3, 4, 10], [2, 3, 7.5], [2, 4, 11]]), H0 = rund(h * S0 / s);
      return zl(Z(`Ein Stab ist ${h} m hoch und wirft einen ${s} m langen Schatten.`, `Ein Baum wirft zur selben Zeit einen ${n2t(S0)} m langen Schatten.`, 'Berechne die Höhe des Baums.'), L1(H0), [[sauber(h + S0 - s), AD], [sauber(s * S0 / h), KW]], hD2G,
        { einheit: 'm', bild: schatten(h, s, H0, S0, 'H'), nachweis: [MASS('U', 'V'), WERT(`${h} · ${n2t(S0)} : ${s}`)] }); },
    () => { const [a, b] = wahl([[4, 6], [2, 3], [4, 3], [6, 4], [2, 5]]), k = wahl([1.5, 2.5]), E1 = { A: [0, 0], B: [a, 0], C: [0, b] }, E2 = paar(E1, k);
      return zl(Z('Die rechtwinkligen Dreiecke sind ähnlich.', 'Berechne x.'), L1(k * b), [[sauber(b + k * a - a), AD], [sauber(b / k), KW]], hD2G,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [M('A', 'B', a), M('A', 'C', b), M('A′', 'B′', k * a), M('A′', 'C′', 'x')], winkel: [WI('A', 'B', 'C', 90), WI('A′', 'B′', 'C′', 90)] }), nachweis: [MASS('A′', 'C′')] }); },
    () => { const [cd, ca, ab, bc] = wahl([[3, 6, 8, 7], [2, 4, 6, 5], [2, 6, 9, 7], [4, 6, 6, 5], [3, 6, 10, 8], [2, 5, 5, 6]]), E = dreieckSss(bc, ca, ab), t = cd / ca, DE = rund(t * ab);
      const P = { ...E, D: [rund(E.C[0] + t * (E.A[0] - E.C[0])), rund(E.C[1] + t * (E.A[1] - E.C[1]))], E: [rund(E.C[0] + t * (E.B[0] - E.C[0])), rund(E.C[1] + t * (E.B[1] - E.C[1]))] };
      return luecken(Z('DE ist parallel zu AB.', 'Die Dreiecke DEC und ABC sind ähnlich.', 'Faktor von DEC nach ABC: {{a}}', 'AB = {{b}} cm'), { a: lk(L1(rund(ca / cd)), [[sauber(cd / ca), KW], [ca - cd, AD]]), b: lk(L1(ab), [[sauber(DE + ca - cd), AD]]) }, hD2G,
        { bild: fig({ punkte: P, vielecke: [N1], linien: [['D', 'E', { par: 1 }], ['A', 'B', { par: 1 }]], masse: [M('C', 'D', cd), M('C', 'A', ca), M('D', 'E', DE), M('A', 'B', 'x')] }),
          nachweis: [WERT(`${ca} : ${cd}`, 'a'), MASS('A', 'B', 'b')] }); },
    () => { const [b, h, B] = wahl([[40, 30, 2], [40, 30, 3], [20, 15, 3], [40, 25, 2], [60, 45, 2], [30, 25, 3]]), H0 = rund(h * B / b);
      if (sauber(H0) == null || !Number.isInteger(2 * H0)) return null;
      return zl(Z(`Ein Modellzelt ist vorne ${b} cm breit und ${h} cm hoch.`, `Das echte Zelt ist ähnlich und ${B} m breit.`, 'Berechne die Höhe des echten Zelts in Metern.'), L1(H0), [[L1(rund(H0 * 100)), ME], [sauber(B - (b - h) / 100), AD]], hD2G,
        { einheit: 'm', nachweis: [WERT(`${h} · ${B} : ${b}`)] }); },
    () => { const [f, o, h] = wahl([[2, 4, 1], [3, 6, 2], [2, 8, 2], [4, 6, 3], [2, 6, 3], [4, 8, 2]]), x = rund(f * (o - h) / o);
      if (!Number.isInteger(2 * x)) return null;
      const P = { F: [f, 0], W: [0, 0], T: [0, o], Q: [0, h], X: [x, h] };
      return zl(Z('Eine Leiter lehnt an einer Wand.', `Ihr Fuß steht ${f} m von der Wand entfernt.`, `Oben berührt sie die Wand in ${o} m Höhe.`, `Ein Kind steht auf der Leiter in ${h} m Höhe.`, 'Wie weit ist das Kind waagerecht von der Wand entfernt?'), L1(x), [[sauber(f * h / o), KW], [sauber(f - h), AD]], hD2G,
        { einheit: 'm', bild: fig({ punkte: P, linien: [['W', 'T', { stil: 'dick' }], ['W', 'F', {}], ['F', 'T', {}], ['Q', 'X', { stil: 'hilfs' }]], ohneName: ['W', 'T', 'F', 'Q', 'X'],
          masse: [M('W', 'F', f, 'm'), M('W', 'T', o, 'm'), M('W', 'Q', h, 'm'), M('Q', 'X', 'x')] }), nachweis: [MASS('Q', 'X'), WERT(`${f} · (${o} − ${h}) : ${o}`)] }); },
    () => { const [h, s, S0] = wahl([[2, 3, 12], [1, 2, 7], [2, 4, 9], [1, 3, 7.5], [2, 3, 7.5]]), H0 = rund(h * S0 / s), kk = kind(), falsch = rund(h + S0 - s);
      return urteil(Z(`Ein Stab ist ${h} m hoch und wirft ${s} m Schatten.`, `Ein Baum wirft zur selben Zeit ${n2t(S0)} m Schatten.`, `${kk} sagt: „Der Baum ist ${n2t(falsch)} m hoch.“`, `${Er(kk)} sagt: „Sein Schatten ist ja ${n2t(S0 - s)} m länger.“`, 'Beurteile.'),
        falsch, H0, AD, [[sauber(s * S0 / h), KW]], hD2G, { term: `${h} · ${n2t(S0)} : ${s}` }, 'm'); },
  ]);
  const hD2M = H('M', 'Suche in der Situation zwei ähnliche Dreiecke. Stelle mit entsprechenden Seiten eine Verhältnisgleichung auf.',
    'Schreibe: gesuchte Seite : bekannte Seite = entsprechende Seite : entsprechende Seite. Löse nach der gesuchten Seite auf.');
  S(D2, 'M', [
    () => { const [h, s, S0] = wahl([[1.8, 2.4, 12], [1.6, 2, 7.5], [1.5, 2, 9], [1.8, 1.2, 6], [1.6, 2.4, 9], [1.5, 2.5, 8]]), H0 = rund(h * S0 / s);
      if (sauber(H0) == null) return null;
      return zl(Z(`Eine Person ist ${n2t(h)} m groß und wirft einen ${n2t(s)} m langen Schatten.`, `Ein Turm wirft zur selben Zeit einen ${n2t(S0)} m langen Schatten.`, 'Berechne die Höhe des Turms.'), L1(H0), [[sauber(h + S0 - s), AD], [sauber(s * S0 / h), KW]], hD2M,
        { einheit: 'm', nachweis: [WERT(`${n2t(h)} · ${n2t(S0)} : ${n2t(s)}`)] }); },
    () => { const j = wahl([15, 25, 40, 32, 18, 22]);
      return zl(Z('Beim Daumensprung schaust du mit ausgestrecktem Arm abwechselnd mit dem linken und dem rechten Auge über den Daumen.', 'Der Arm ist 60 cm lang, die Augen sind 6 cm voneinander entfernt.', `Am Ziel springt der Daumen um ${j} m.`, 'Berechne die Entfernung zum Ziel.'), j * 10, [[L1(j / 10), KW], [j + 54, AD]], hD2M,
        { einheit: 'm', nachweis: [WERT(`${j} · 60 : 6`)] }); },
    () => { const [h, s, S0] = wahl([[2, 3, 9], [2, 1, 4], [1, 2, 7], [2, 4, 9], [1.5, 2, 6]]), H0 = rund(h * S0 / s);
      if (sauber(H0) == null) return null;
      return luecken(Z(`Im Heft: Zeichne die Situation im Maßstab 1 cm für 1 m. Ein Stab ist ${n2t(h)} m hoch und wirft ${s} m Schatten. Ein Baum wirft zur selben Zeit ${S0} m Schatten.`, 'Miss die Höhe des Baums und rechne nach.', 'Kontrollwert: Der Baum ist {{a}} m hoch.'),
        { a: lk(L1(H0), [[sauber(h + S0 - s), AD]]) }, hD2M, { nachweis: [WERT(`${n2t(h)} · ${S0} : ${s}`, 'a')] }); },
    () => { const s = wahl(SSS), k = wahl([1.5, 2.5, 0.5, 1.2]), E1 = dreieckSss(...s), E2 = paar(E1, k, { dreh: wahl(DREH) }), s2 = mal(s, k);
      return zl(Z('Die Dreiecke sind ähnlich.', 'Berechne x.'), L1(s2[1]), [[sauber(s[1] + s2[2] - s[2]), AD], [sauber(s[1] / k), KW]], hD2M,
        { einheit: 'cm', bild: fig({ punkte: { ...E1, ...E2 }, vielecke: [N1, N2], masse: [...mS(N1, s), M('A′', 'B′', s2[2]), M('C′', 'A′', 'x')], winkel: [] }), nachweis: [MASS('C′', 'A′')] }); },
    () => { const [b, h, b2] = wahl([[2.4, 1.6, 1.8], [3, 2, 1.5], [2.4, 1.8, 1.6], [3.6, 2.4, 1.5], [2, 1.5, 1.6], [3, 1.8, 2]]), h2 = rund(h * b2 / b);
      if (sauber(h2) == null) return null;
      return luecken(Z(`Ein Zelt ist vorne ein Dreieck: ${n2t(b)} m breit und ${n2t(h)} m hoch.`, `Ein Kinderzelt ist ähnlich und ${n2t(b2)} m breit.`, 'Höhe des Kinderzelts: {{a}} m', 'Es ist {{b}} m niedriger als das große Zelt.'),
        { a: lk(L1(h2), [[sauber(h - (b - b2)), AD]]), b: lk(L1(rund(h - h2)), [[sauber(b - b2), AD]]) }, hD2M, { nachweis: [RG(`${n2t(h)} · ${n2t(b2)} : ${n2t(b)} = {{a}}`, `${n2t(h)} − {{a}} = {{b}}`)] }); },
    () => { const [f, o, h] = wahl([[2, 4, 1], [3, 6, 2], [2, 5, 2], [4, 5, 1], [3, 5, 2], [1.5, 6, 2]]), x = rund(f * (o - h) / o), kk = kind(), falsch = rund(f * h / o);
      if (sauber(x) == null || sauber(falsch) == null || x === falsch) return null;
      return urteil(Z(`Eine Leiter lehnt an einer Wand. Ihr Fuß steht ${n2t(f)} m von der Wand entfernt, oben berührt sie die Wand in ${o} m Höhe.`, `Auf der Leiter ist in ${h} m Höhe eine Sprosse.`, `${kk} rechnet den waagerechten Abstand der Sprosse von der Wand: ${n2t(f)} · ${h} : ${o} = ${n2t(falsch)} m.`, 'Beurteile.'),
        falsch, x, KW, [[sauber(f - h), AD]], hD2M, { term: `${n2t(f)} · (${o} − ${h}) : ${o}` }, 'm'); },
  ]);
  const hD2E = H('E', 'Suche ähnliche Dreiecke: gleiche Winkel durch Parallelen, rechte Winkel oder einen gemeinsamen Winkel. Stelle dann eine Verhältnisgleichung auf, auch mit Variablen.');
  S(D2, 'E', [
    () => { const [h, s, S0] = wahl([[1.5, 2, 5], [1.8, 2.4, 10], [1.6, 1.2, 4.5], [1.2, 1.6, 6], [1.5, 2.5, 6]]), H0 = rund(h * S0 / s, 2);
      return zl(Z(`Eine ${n2t(h)} m große Person wirft einen ${n2t(s)} m langen Schatten.`, `Ein Mast wirft zur selben Zeit einen ${n2t(S0)} m langen Schatten.`, 'Berechne die Höhe des Masts.'), L1(H0), [[sauber(h + S0 - s, 2), AD], [sauber(s * S0 / h, 2), KW]], hD2E,
        { einheit: 'm', nachweis: [WERT(`${n2t(h)} · ${n2t(S0)} : ${n2t(s)}`)] }); },
    () => { const [f, o, l] = wahl([[2, 6, 1], [3, 6, 1], [2, 4, 0.5], [4, 6, 1], [3, 9, 1]]), y = rund(o * l / f, 2);
      return luecken(Z(`Im Heft: Eine Leiter lehnt an einer Wand. Ihr Fuß steht ${f} m von der Wand entfernt, oben berührt sie die Wand in ${o} m Höhe.`, `Ein Ball liegt unter der Leiter, ${n2t(l)} m vom Fuß der Leiter entfernt.`, 'Zeichne die Situation im Maßstab 1 cm für 1 m und berechne, wie hoch die Leiter über dem Ball ist.', 'Kontrollwert: {{a}} m'),
        { a: lk(L1(y), [[sauber(o * (f - l) / f, 2), KW], [sauber(o - l, 2), AD]]) }, hD2E, { nachweis: [RG(`${o} · ${n2t(l)} : ${f} = {{a}}`)] }); },
    () => { const [h, s, d] = wahl([[1.8, 2, 4], [1.5, 1, 3], [1.6, 2, 3], [1.8, 3, 2], [1.5, 2, 6], [1.6, 1, 4]]), H0 = rund(h * (d + s) / s, 2), kk = kind();
      return zl(Z(`${kk} ist ${n2t(h)} m groß und steht ${d} m von einer Straßenlaterne entfernt.`, `${Er(kk)} wirft einen ${s} m langen Schatten.`, 'Berechne die Höhe der Laterne.'), L1(H0), [[sauber(h * d / s, 2), SS], [sauber(h + d, 2), AD]], hD2E,
        { einheit: 'm', nachweis: [WERT(`${n2t(h)} · (${d} + ${s}) : ${s}`)] }); },
    () => aw(Z('Ein Stab und ein Baum werfen zur selben Zeit Schatten.', 'Warum sind die beiden Schattendreiecke ähnlich?'),
      [opt('Stab und Baum stehen senkrecht, und die Sonnenstrahlen sind parallel. Zwei Winkel stimmen überein (WW).', true), opt('Stab und Baum sind gleich hoch.', false, KV),
        opt('Die Schatten sind um gleich viel länger als die Höhen.', false, AD), opt('Alle rechtwinkligen Dreiecke sind ähnlich.', false, GF)], hD2E,
      { bild: schatten(1, 2, 3, 6, 'keiner'), nachweis: [FREI('rechter Winkel am Boden und gleicher Einfallswinkel der Sonne')] }),
    () => { const [g, h, d] = wahl([[8, 3, 2], [6, 4, 3], [8, 5, 2], [10, 4, 5], [4, 3, 2], [6, 5, 4]]), x = rund(h * (g + d) / g, 3);
      if (sauber(x, 2) == null) return null;
      return zl(Z(`Ein Dachgiebel ist ein Dreieck: ${g} m breit und ${h} m hoch.`, `Ein ähnlicher Giebel ist um ${d} m breiter.`, 'Berechne seine Höhe.'), L1(x), [[h + d, AD], [sauber(h * g / (g + d), 2), KW]], hD2E,
        { einheit: 'm', nachweis: [WERT(`${h} · (${g} + ${d}) : ${g}`)] }); },
    () => { const [h, s, d] = wahl([[1.8, 2, 4], [1.5, 1, 3], [1.6, 2, 3], [1.5, 2, 6], [1.6, 1, 4]]), H0 = rund(h * (d + s) / s, 2), kk = kind(), falsch = rund(h * d / s, 2);
      return urteil(Z(`Eine Person ist ${n2t(h)} m groß und steht ${d} m von einer Laterne entfernt. Ihr Schatten ist ${s} m lang.`, `${kk} rechnet die Höhe der Laterne: ${n2t(h)} · ${d} : ${s} = ${n2t(falsch)} m.`, 'Beurteile.'),
        falsch, H0, SS, [[sauber(h + d, 2), AD]], hD2E, { term: `${n2t(h)} · (${d} + ${s}) : ${s}` }, 'm'); },
  ]);
}

const abst2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const abstC = (E) => abst2(E.A, E.C);
void kn; void winkelText; void zz; void Er; void verschiebe; void GMASS; void FWAHL; void URT; void tabelle;
