// Aufgaben zu 9.3.4 „Strahlensätze“ (S1, S2) nach ADR 0080.
// S1: 1. Strahlensatz (Strecken auf den Strahlen ab S). S2: 2. Strahlensatz (die Parallelen) und Sachaufgaben.
// F und G nur V-Figur, X-Figur ab M. Die Namen „1. Strahlensatz“ und „2. Strahlensatz“ ab M, die Umkehrung nur auf E.
// Auf F gibt es den 2. Strahlensatz noch nicht: S2 übt dort Sachaufgaben mit Strecken auf den Strahlen.
// Typische Fehler: Abschnitt statt ganzer Strecke, Strahlensatz ohne Parallelen, addieren statt malnehmen, Verhältnis vertauscht.

import { S, H, Z, wahl, mische, kind, Er, luecken, tabelle, zl, lk, wahl1, opt, L, n2t, L1, rund,
  RG, WERT, MASS, STRAHL, FREI, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, fig, M, strahlenPunkte, strahlenFigur } from './9-3-gemeinsam.mjs';

const S1 = '9.3.4-S1', S2 = '9.3.4-S2';
const AD = 'aehnlich-addiert', KW = 'faktor-kehrwert', SA = 'strahlensatz-abschnitt', SP = 'strahlensatz-ohne-parallele', VV = 'verhaeltnis-vertauscht', SS = 'sach-schritt-vergessen', ME = 'massstab-einheit';
const sauber = (x, st = 1) => (Math.abs(rund(x * 10 ** st, 6) - Math.round(x * 10 ** st)) < 1e-9 ? rund(x, st) : null);
// V-Figur oder X-Figur mit SA = a, SB = b, SC = c, SD = d. masse: [[p, q, wert, einheit]]; wert als Text ist gesucht.
function bild(a, b, c, d, masse, { x = false, par = true, e = 'cm', winkel } = {}) {
  const P = strahlenPunkte({ a, b, c, d, winkel: winkel ?? wahl([28, 32, 36, 40]), dreh: wahl([0, 0, 8, -8]), x });
  return strahlenFigur(P, { x, par, masse: masse.map(([p, q, w]) => M(p, q, w, e)) });
}
const zt = (x) => n2t(x);

export function strahlen9() {
  // ================= S1: 1. Strahlensatz =================
  const hS1F = H('F', 'Zwei Strahlen beginnen in S. Sind AC und BD parallel, gilt: Ist SB doppelt so lang wie SA, dann ist auch SD doppelt so lang wie SC.',
    ['SA = 2 cm, SB = 4 cm: SB ist doppelt so lang. SC = 3 cm, also SD = 6 cm.', 'SA = 3 cm, SB = 9 cm: SB ist 3-mal so lang. SC = 2 cm, also SD = 6 cm.'],
    'Vergleiche SA und SB auf dem einen Strahl. Nimm SC auf dem anderen Strahl genauso oft.');
  S(S1, 'F', [
    () => { const a = wahl([2, 3, 4]), c = wahl([2, 3, 4, 5]), k = wahl([2, 3]); if (a === c) return null;
      return zl(Z('Die Strecken AC und BD sind parallel.', 'Wie lang ist SD?'), k * c, [[c + k * a - a, AD], [k * a, null]], hS1F,
        { einheit: 'cm', bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['S', 'D', '?']]), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3, 4]), c = wahl([2, 3, 5]); if (a === c) return null;
      return luecken(Z('Die Strecken AC und BD sind parallel.', 'SB = {{a}} cm', 'SB ist {{b}}-mal so lang wie SA.', 'Also ist SD = {{c}} cm.'), { a: lk(2 * a), b: lk(2, [[a, AD]]), c: lk(2 * c, [[c + a, AD]]) }, hS1F,
        { bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['A', 'B', a], ['S', 'C', c], ['S', 'D', 'x']]), nachweis: [MASS('S', 'B', 'a'), RG(`${a} · {{b}} = {{a}}`), MASS('S', 'D', 'c'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3, 4]), c = wahl([2, 3, 4, 5]); if (a === c) return null;
      return zl(Z('Die Strecken AC und BD sind parallel.', 'SA ist halb so lang wie SB.', 'Wie lang ist SC?'), c, [[4 * c, KW], [2 * c - a, AD]], hS1F,
        { einheit: 'cm', bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['S', 'B', 2 * a], ['S', 'D', 2 * c], ['S', 'C', '?']]), nachweis: [MASS('S', 'C'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3]), c = wahl([2, 3, 4]), k = wahl([2, 3]); if (a === c) return null;
      return tabelle(Z('Die Strecken AC und BD sind parallel.', 'Ergänze die Tabelle.'), ['Strecke in cm', 'bis A oder C', 'bis B oder D'], [['unterer Strahl', a, k * a], ['oberer Strahl', c, L('x')]],
        { x: lk(k * c, [[c + k * a - a, AD]]) }, hS1F, { bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['S', 'D', '?']]), nachweis: [MASS('S', 'D', 'x'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3, 4]), c = wahl([3, 4, 5]), k = 2; if (a === c) return null;
      return wahl1(Z('Die Strecken AC und BD sind parallel.', 'Welche Länge hat SD?'), `${k * c} cm`, [[`${c + a} cm`, AD], [`${k * a} cm`, null], [`${c + 1} cm`, AD]], hS1F,
        { bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['A', 'B', a], ['S', 'C', c], ['S', 'D', '?']]), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3]), c = wahl([2, 3, 4]), k = 3; if (a === c) return null;
      return zl(Z('Die Strecken AC und BD sind parallel.', 'Wie lang ist SB?'), k * a, [[a + k * c - c, AD]], hS1F,
        { einheit: 'cm', bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'C', c], ['S', 'D', k * c], ['S', 'B', '?']]), nachweis: [MASS('S', 'B'), STRAHL('S', 'A', 'C')] }); },
  ]);
  const hS1G = H('G', 'Sind AC und BD parallel, haben die Strecken auf beiden Strahlen das gleiche Verhältnis: SB : SA = SD : SC. Das gilt auch für die Abschnitte: AB : SA = CD : SC.',
    ['SA ist 4 cm lang, SB ist 6 cm lang. Es gilt 6 : 4 = 1,5. SC ist 3 cm lang, also ist SD 3 · 1,5 = 4,5 cm lang.', 'SA ist 2 cm lang, AB ist 3 cm lang. Es gilt 3 : 2 = 1,5. SC ist 4 cm lang, also ist CD 4 · 1,5 = 6 cm lang.'],
    'Berechne den Faktor auf dem Strahl, auf dem beide Strecken bekannt sind. Nimm die bekannte Strecke auf dem anderen Strahl damit mal.');
  S(S1, 'G', [
    () => { const a = wahl([2, 4, 6]), c = wahl([2, 3, 4, 5]), k = wahl([1.5, 2.5]); if (a === c) return null;
      return zl(Z('AC und BD sind parallel.', 'Berechne SD.'), L1(k * c), [[sauber(c + k * a - a), AD], [sauber(c / k), KW]], hS1G,
        { einheit: 'cm', bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['S', 'D', 'x']]), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 4]), c = wahl([2, 3, 5]), k = wahl([1.5, 2.5]); if (a === c) return null;
      return luecken(Z('AC und BD sind parallel.', 'SB : SA = {{a}}', 'SD = {{b}} cm'), { a: lk(L1(k), [[sauber(k * a - a), AD], [sauber(1 / k, 2), VV]]), b: lk(L1(k * c), [[sauber(c + k * a - a), AD]]) }, hS1G,
        { bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['S', 'D', 'x']]), nachweis: [RG(`${n2t(k * a)} : ${a} = {{a}}`), MASS('S', 'D', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, d, c] = wahl([[2, 3, 4], [4, 2, 3], [2, 1, 5], [4, 6, 2], [2, 5, 2], [4, 2, 5]]), e = c * d / a;
      return zl(Z('AC und BD sind parallel.', 'Berechne den Abschnitt CD.'), L1(e), [[sauber(d + c - a), AD], [sauber(c * a / d), KW]], hS1G,
        { einheit: 'cm', bild: bild(a, a + d, c, c + e, [['S', 'A', a], ['A', 'B', d], ['S', 'C', c], ['C', 'D', 'x']]), nachweis: [MASS('C', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3, 4]), c = wahl([3, 5, 6, 7]); if (a === c) return null;
      return zl(Z('AC und BD sind parallel.', 'Berechne SC.'), L1(c), [[sauber(4 * c), KW], [sauber(2 * c - a), AD]], hS1G,
        { einheit: 'cm', bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['S', 'B', 2 * a], ['S', 'D', 2 * c], ['S', 'C', 'x']]), nachweis: [MASS('S', 'C'), STRAHL('S', 'A', 'C')] }); },
    () => { const kk = kind(), [a, b, c, d] = wahl([[2, 4, 3, 5], [2, 5, 3, 6], [3, 5, 2, 4], [2, 4, 4, 7]]);
      return aw(Z('In der Figur sind AC und BD nicht parallel.', `${kk} rechnet trotzdem: SB : SA = SD : SC.`, 'Darf man das?'),
        [opt('Nein. Gleiche Verhältnisse gibt es nur bei parallelen Strecken AC und BD.', true), opt('Ja. Zwei Strahlen beginnen in S.', false, SP), opt('Ja. Die Strecken sehen fast parallel aus.', false, SP)], hS1G,
        { bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c], ['S', 'D', d]], { par: false }), nachweis: [STRAHL('S', 'A', 'C', false)] }); },
    () => { const [a, b, c] = wahl([[2, 3, 4], [4, 6, 2], [2, 5, 4], [4, 10, 2], [2, 3, 6], [4, 6, 6]]), d = c * b / a, kk = kind(), falsch = c + b - a;
      if (falsch === d) return null;
      return urteil(Z('AC und BD sind parallel.', `SA = ${a} cm, SB = ${b} cm und SC = ${c} cm.`, `${kk} sagt: „SD = ${falsch} cm, denn SB ist ${b - a} cm länger als SA.“`, 'Beurteile.'),
        falsch, d, AD, [[sauber(c * a / b), KW]], hS1G, { term: `${c} · ${b} : ${a}`, bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c]]), nachweis: [STRAHL('S', 'A', 'C')] }, 'cm'); },
  ]);
  const hS1M = H('M', '1. Strahlensatz: Werden zwei Strahlen von zwei Parallelen geschnitten, gilt SA : SB = SC : SD. Das gilt auch für die Abschnitte und bei der X-Figur.',
    'Stelle die Verhältnisgleichung mit der gesuchten Strecke auf. Löse sie nach der gesuchten Strecke auf.');
  S(S1, 'M', [
    () => { const a = wahl([2, 3, 4, 5]), c = wahl([2, 3, 4, 6]), k = wahl([1.5, 2, 0.8, 1.2, 2.5]); if (a === c) return null;
      return zl(Z('Die Geraden AC und BD sind parallel.', 'Berechne SD mit dem 1. Strahlensatz.'), L1(rund(k * c)), [[sauber(c + k * a - a), AD], [sauber(c / k), KW]], hS1M,
        { einheit: 'cm', bild: bild(a, rund(k * a), c, rund(k * c), [['S', 'A', a], ['S', 'B', rund(k * a)], ['S', 'C', c], ['S', 'D', 'x']], { x: true }), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, d, c] = wahl([[2, 3, 3], [4, 2, 5], [5, 3, 4], [2, 1.5, 4], [3, 1.5, 4], [4, 6, 3]]), e = rund(c * d / a), b = a + d;
      if (sauber(e) == null) return null;
      return luecken(Z('AC und BD sind parallel.', 'SB = {{a}} cm', 'Nach dem 1. Strahlensatz ist SD = {{b}} cm.'), { a: lk(L1(b), [[d, SA]]), b: lk(L1(rund(c + e)), [[sauber(e), SA], [sauber(c + d), AD]]) }, hS1M,
        { bild: bild(a, b, c, c + e, [['S', 'A', a], ['A', 'B', d], ['S', 'C', c], ['S', 'D', 'x']]), nachweis: [MASS('S', 'B', 'a'), MASS('S', 'D', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, b, c] = wahl([[3, 7.5, 4], [2, 5, 3], [4, 6, 5], [3, 4.5, 4], [4, 10, 3], [2, 7, 2]]), d = rund(c * b / a);
      return luecken(Z(`Im Heft: Zeichne zwei Strahlen, die in S beginnen. Trage auf dem ersten SA = ${n2t(a)} cm und SB = ${n2t(b)} cm ab, auf dem zweiten SC = ${c} cm.`, 'Zeichne durch A und C eine Gerade und durch B die Parallele dazu. Sie schneidet den zweiten Strahl in D.', 'Kontrollwert: SD = {{a}} cm'),
        { a: lk(L1(d), [[sauber(c + b - a), AD], [sauber(c * a / b), KW]]) }, hS1M, { nachweis: [RG(`${c} · ${n2t(b)} : ${n2t(a)} = {{a}}`)] }); },
    () => { const [a, d, c] = wahl([[4, 3, 5], [5, 2, 4], [2, 3, 1.4], [4, 1, 3.2], [5, 3, 2.5], [2, 1.2, 3]]), e = rund(c * d / a);
      if (sauber(e) == null) return null;
      return zl(Z('AC und BD sind parallel.', 'Berechne den Abschnitt CD.'), L1(e), [[sauber(d + c - a), AD], [sauber(c * a / d), KW]], hS1M,
        { einheit: 'cm', bild: bild(a, a + d, c, c + e, [['S', 'A', a], ['A', 'B', d], ['S', 'C', c], ['C', 'D', 'x']]), nachweis: [MASS('C', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, b, c] = wahl([[300, 450, 400], [200, 500, 300], [400, 600, 500], [250, 400, 500], [300, 500, 600]]), d = c * b / a;
      return luecken(Z('Zwei gerade Straßen beginnen an der Kreuzung S. Zwei Querwege zwischen den Straßen sind parallel.', `Auf der ersten Straße sind es ${a} m bis zum ersten und ${b} m bis zum zweiten Querweg.`, `Auf der zweiten Straße sind es ${c} m bis zum ersten Querweg.`, 'Entfernung auf der zweiten Straße bis zum zweiten Querweg: {{a}} m', 'Länge der zweiten Straße zwischen den Querwegen: {{b}} m'),
        { a: lk(d, [[c + b - a, AD]]), b: lk(d - c, [[b - a, SS], [d, SS]]) }, hS1M,
        { bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c], ['S', 'D', 'x']], { e: 'm' }), nachweis: [MASS('S', 'D', 'a'), RG(`{{a}} − ${c} = {{b}}`), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, b, c] = wahl([[2, 3, 4], [4, 5, 2], [2, 5, 3], [4, 6, 3], [3, 4.5, 2], [5, 4, 2.5]]), d = rund(c * b / a), falsch = rund(c * a / b), kk = kind();
      if (sauber(falsch) == null) return null;
      return urteil(Z('In der X-Figur sind AC und BD parallel.', `SA = ${n2t(a)} cm, SB = ${n2t(b)} cm und SC = ${n2t(c)} cm.`, `${kk} rechnet: SD = ${n2t(c)} · ${n2t(a)} : ${n2t(b)} = ${n2t(falsch)} cm.`, 'Beurteile.'),
        falsch, d, VV, [[sauber(c + b - a), AD]], hS1M, { term: `${n2t(c)} · ${n2t(b)} : ${n2t(a)}`, bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c]], { x: true }), nachweis: [STRAHL('S', 'A', 'C')] }, 'cm'); },
  ]);
  const hS1E = H('E', '1. Strahlensatz: SA : SB = SC : SD, auch für Abschnitte und die X-Figur. Umkehrung: Gilt SA : SB = SC : SD, dann sind AC und BD parallel. Für die Abschnitte allein gilt die Umkehrung nur, wenn du die Strecken ab S nimmst.');
  S(S1, 'E', [
    () => { const ja = wahl([true, false]), [a, b, c] = wahl([[2, 5, 4], [3, 4.5, 4], [4, 6, 6], [2, 3, 5], [4, 7, 4]]), d = ja ? rund(c * b / a) : rund(c * b / a) + wahl([0.5, -0.5]);
      const o = ja ? [opt(`Ja. ${n2t(b)} : ${n2t(a)} = ${n2t(d)} : ${n2t(c)}, nach der Umkehrung des 1. Strahlensatzes sind sie parallel.`, true), opt('Nein. Ohne Pfeile in der Zeichnung weiß man das nie.', false, SP), opt(`Nein. ${n2t(b)} − ${n2t(a)} ist nicht ${n2t(d)} − ${n2t(c)}.`, false, AD)]
        : [opt(`Nein. ${n2t(b)} : ${n2t(a)} ist nicht gleich ${n2t(d)} : ${n2t(c)}.`, true), opt('Ja. Die Strecken sehen parallel aus.', false, SP), opt('Ja. Zwei Strahlen von S werden immer von Parallelen geschnitten.', false, SP)];
      return aw(Z(`SA = ${n2t(a)} cm, SB = ${n2t(b)} cm, SC = ${n2t(c)} cm und SD = ${n2t(d)} cm.`, 'Sind AC und BD parallel? Begründe.'), o, hS1E,
        { bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c], ['S', 'D', d]], { par: false }), nachweis: [STRAHL('S', 'A', 'C', ja)] }); },
    () => { const [a, b, c] = wahl([[3, 4, 6], [4, 3, 6], [6, 4, 3], [3, 5, 4.5], [4, 6, 5]]), d = rund(c * b / a, 2);
      return luecken(Z(`Im Heft: Zeichne eine X-Figur mit Kreuzungspunkt S: SA = ${a} cm, SC = ${n2t(c)} cm, auf der anderen Seite von S liegt B mit SB = ${b} cm.`, 'Zeichne durch B die Parallele zu AC. Sie schneidet die Gerade durch C und S in D.', 'Kontrollwert: SD = {{a}} cm'),
        { a: lk(L1(d), [[sauber(c * a / b, 2), KW], [sauber(c + b - a, 2), AD]]) }, hS1E, { nachweis: [RG(`${n2t(c)} · ${b} : ${a} = {{a}}`)] }); },
    () => { const [x, d, c, e] = wahl([[4, 2, 6, 3], [3, 6, 2, 4], [6, 3, 4, 2], [2, 3, 4, 6], [5, 2, 7.5, 3], [4, 5, 2, 2.5]]);
      return zl(Z(`AC und BD sind parallel. Es gilt SA = x, AB = ${n2t(d)} cm, SC = ${n2t(c)} cm und CD = ${n2t(e)} cm.`, 'Berechne x.'), L1(x), [[sauber(d * e / c, 2), KW], [sauber(c + d - e, 2), AD]], hS1E,
        { einheit: 'cm', nachweis: [WERT(`${n2t(c)} · ${n2t(d)} : ${n2t(e)}`)] }); },
    () => { const kk = kind(), [a, b, c, d] = wahl([[2, 4, 3, 5], [3, 5, 2, 4], [2, 5, 3, 6], [3, 4, 4, 6]]), falsch = rund(c * b / a);
      return aw(Z(`SA = ${a} cm, SB = ${b} cm, SC = ${c} cm. Die Geraden AC und BD sind nicht parallel.`, `${kk} rechnet mit dem 1. Strahlensatz: SD = ${c} · ${b} : ${a} = ${n2t(falsch)} cm.`, 'Beurteile.'),
        [opt('Falsch. Ohne Parallelen gilt der Strahlensatz nicht. SD lässt sich so nicht berechnen.', true), opt('Richtig. Der Strahlensatz gilt für alle Strahlen.', false, SP),
          opt(`Falsch. Richtig ist SD = ${c} + ${b - a} = ${c + b - a} cm.`, false, AD), opt(`Falsch. Richtig ist SD = ${c} · ${a} : ${b} cm.`, false, VV)], hS1E,
        { bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c]], { par: false }), nachweis: [STRAHL('S', 'A', 'C', false), FREI(`SD ist ${d} cm, nicht ${n2t(falsch)} cm`)] }); },
    () => { const [a, b, c] = wahl([[2, 3, 4], [4, 6, 2], [2, 5, 4], [3, 4.5, 2], [4, 5, 2.4], [5, 3, 4]]), d = rund(c * b / a, 2);
      return luecken(Z('In der X-Figur sind AC und BD parallel.', `SA = ${n2t(a)} cm, SB = ${n2t(b)} cm, SC = ${n2t(c)} cm.`, 'SD = {{a}} cm', 'CD = {{b}} cm'),
        { a: lk(L1(d), [[sauber(c * a / b, 2), VV]]), b: lk(L1(rund(c + d, 2)), [[sauber(d - c, 2), SS], [sauber(d, 2), SS]]) }, hS1E,
        { bild: bild(a, b, c, d, [['S', 'A', a], ['S', 'B', b], ['S', 'C', c], ['S', 'D', 'x']], { x: true }), nachweis: [MASS('S', 'D', 'a'), MASS('C', 'D', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const liste = [['Der 1. Strahlensatz gilt auch für die Abschnitte: SA : AB = SC : CD.', true], ['Der 1. Strahlensatz gilt auch, wenn AC und BD nicht parallel sind.', false, SP],
      ['Gilt SA : SB = SC : SD, dann sind AC und BD parallel.', true], ['Gilt AB − SA = CD − SC, dann sind AC und BD parallel.', false, AD],
      ['Bei der X-Figur liegen A und B auf verschiedenen Seiten von S.', true], ['Bei der X-Figur gilt der 1. Strahlensatz nicht.', false, SP]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hS1E, { nachweis: [FREI('1. Strahlensatz und seine Umkehrung')] }); },
  ]);

  // ================= S2: 2. Strahlensatz und Sachaufgaben =================
  const hS2F = H('F', 'Zwei gerade Wege beginnen in S. Die Querwege sind parallel. Ist der Weg bis B doppelt so lang wie der Weg bis A, ist auch der Weg bis D doppelt so lang wie der Weg bis C.',
    ['S bis A 20 m, S bis B 40 m: doppelt so weit. S bis C 30 m, also S bis D 60 m.', 'S bis A 10 m, S bis B 30 m: 3-mal so weit. S bis C 20 m, also S bis D 60 m.'],
    'Vergleiche die beiden Wege auf der einen Seite. Nimm den Weg auf der anderen Seite genauso oft.');
  S(S2, 'F', [
    () => { const a = wahl([10, 20, 30]), c = wahl([20, 40, 50]), k = wahl([2, 3]); if (a === c) return null;
      return zl(Z('Zwei gerade Wege beginnen am Brunnen S.', 'Die Zäune AC und BD sind parallel.', 'Wie weit ist es von S bis D?'), k * c, [[c + k * a - a, AD]], hS2F,
        { einheit: 'm', bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['S', 'D', '?']], { e: 'm' }), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([10, 20]), c = wahl([20, 30, 40]); if (a === c) return null;
      return luecken(Z('Zwei gerade Wege beginnen am Brunnen S.', 'Die Zäune AC und BD sind parallel.', 'Der Weg bis B ist {{a}}-mal so lang wie der Weg bis A.', 'Von S bis D sind es {{b}} m.'), { a: lk(3, [[2 * a, AD]]), b: lk(3 * c, [[c + 2 * a, AD]]) }, hS2F,
        { bild: bild(a, 3 * a, c, 3 * c, [['S', 'A', a], ['S', 'B', 3 * a], ['S', 'C', c], ['S', 'D', '?']], { e: 'm' }), nachweis: [RG(`${a} · {{a}} = ${3 * a}`), MASS('S', 'D', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([10, 20, 30]), c = wahl([20, 40, 60]); if (a === c) return null;
      return zl(Z('Zwei gerade Rohre beginnen im Punkt S.', 'Die Stützen AC und BD sind parallel.', 'S bis A ist halb so lang wie S bis B.', 'Wie lang ist das Rohr von S bis C?'), c, [[4 * c, KW], [2 * c - a, AD]], hS2F,
        { einheit: 'cm', bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['S', 'B', 2 * a], ['S', 'D', 2 * c], ['S', 'C', '?']]), nachweis: [MASS('S', 'C'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([10, 20]), c = wahl([20, 30, 40]); if (a === c) return null;
      return tabelle(Z('Zwei gerade Wege beginnen am Brunnen S.', 'Die Zäune sind parallel.', 'Ergänze die Tabelle.'), ['Weg in m', 'bis zum ersten Zaun', 'bis zum zweiten Zaun', 'bis zum dritten Zaun'],
        [['unterer Weg', a, 2 * a, 3 * a], ['oberer Weg', c, L('x'), L('y')]], { x: lk(2 * c, [[c + a, AD]]), y: lk(3 * c, [[c + 2 * a, AD]]) }, hS2F,
        { bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['S', 'B', 2 * a], ['S', 'C', c]], { e: 'm' }), nachweis: [RG(`${c} · 2 = {{x}}`, `${c} · 3 = {{y}}`), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([10, 20, 30]), c = wahl([20, 40]), k = wahl([2, 3]); if (a === c) return null;
      return zl(Z('Zwei gerade Wege beginnen am Brunnen S.', 'Die Zäune AC und BD sind parallel.', 'Wie weit ist es auf dem oberen Weg von C bis D?'), k * c - c, [[k * c, SS], [k * a - a, null]], hS2F,
        { einheit: 'm', bild: bild(a, k * a, c, k * c, [['S', 'A', a], ['S', 'B', k * a], ['S', 'C', c], ['C', 'D', '?']], { e: 'm' }), nachweis: [MASS('C', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 3, 4]), c = wahl([3, 5, 6]); if (a === c) return null;
      return wahl1(Z('Eine Schaukel hat zwei Stangen.', 'Sie stoßen oben in S zusammen.', 'Die Querstangen AC und BD sind parallel.', 'Wie lang ist die Stange von S bis D?'), `${2 * c} dm`, [[`${c + a} dm`, AD], [`${2 * a} dm`, null], [`${c} dm`, KW]], hS2F,
        { bild: bild(a, 2 * a, c, 2 * c, [['S', 'A', a], ['S', 'B', 2 * a], ['S', 'C', c], ['S', 'D', '?']], { e: 'dm' }), nachweis: [MASS('S', 'D'), STRAHL('S', 'A', 'C')] }); },
  ]);
  const hS2G = H('G', 'Sind AC und BD parallel, gilt auch: BD : AC = SB : SA. Rechne immer mit den ganzen Strecken ab S, nicht mit dem Abschnitt AB.',
    ['SA ist 2 cm lang, SB ist 3 cm lang, AC ist 4 cm lang. Es gilt 3 : 2 = 1,5. BD ist 4 · 1,5 = 6 cm lang.', 'SA ist 4 cm lang, AB ist 2 cm lang, also ist SB 6 cm lang. AC ist 3 cm lang. Es gilt 6 : 4 = 1,5. BD ist 3 · 1,5 = 4,5 cm lang.'],
    'Berechne SB : SA. Nimm AC mit diesem Faktor mal.');
  S(S2, 'G', [
    () => { const a = wahl([2, 4]), k = wahl([1.5, 2.5]), p = wahl([2, 3, 4, 5]), c = wahl([3, 4]);
      return zl(Z('AC und BD sind parallel.', 'Berechne BD.'), L1(k * p), [[sauber(p + k * a - a), AD], [sauber(p / k), KW]], hS2G,
        { einheit: 'cm', bild: bildP(a, k * a, c, p, [['S', 'A', a], ['S', 'B', k * a], ['A', 'C', p], ['B', 'D', 'x']]), nachweis: [MASS('B', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const a = wahl([2, 4]), k = wahl([1.5, 2.5, 0.5]), p = wahl([2, 3, 4, 5]), c = wahl([3, 4]); if (k === 0.5 && a === 2) return null;
      return luecken(Z('AC und BD sind parallel.', 'SB : SA = {{a}}', 'BD = {{b}} cm'), { a: lk(L1(k), [[sauber(1 / k, 2), VV]]), b: lk(L1(k * p), [[sauber(p + k * a - a), AD]]) }, hS2G,
        { bild: bildP(a, k * a, c, p, [['S', 'A', a], ['S', 'B', k * a], ['A', 'C', p], ['B', 'D', 'x']]), nachweis: [RG(`${n2t(k * a)} : ${a} = {{a}}`), MASS('B', 'D', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const [s1, ab, h] = wahl([[2, 4, 1], [2, 1, 2], [4, 2, 2], [2, 3, 1], [3, 6, 1], [4, 6, 2]]), H0 = h * (s1 + ab) / s1;
      const P = { S: [0, 0], A: [s1, 0], B: [s1 + ab, 0], C: [s1, h], D: [s1 + ab, H0] };
      return zl(Z('Ein Stab AC und ein Baum BD stehen senkrecht.', 'Ihre Schatten enden im selben Punkt S.', `Der Stab ist ${h} m hoch.`, 'Berechne die Höhe des Baums.'), L1(H0), [[sauber(h * ab / s1), SA], [h + ab, AD]], hS2G,
        { einheit: 'm', bild: fig({ punkte: P, linien: [['S', 'B', {}], ['S', 'D', {}], ['A', 'C', { par: 1 }], ['B', 'D', { par: 1 }]], ohneName: ['S'], masse: [M('S', 'A', s1, 'm'), M('A', 'B', ab, 'm'), M('A', 'C', h, 'm'), M('B', 'D', 'h')] }),
          nachweis: [MASS('B', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const b = wahl([4, 6, 8]), q = wahl([3, 5, 7, 9]), c = wahl([3, 4]);
      return zl(Z('AC und BD sind parallel.', 'SA ist halb so lang wie SB.', 'Berechne AC.'), L1(q / 2), [[2 * q, KW], [sauber(q - b / 2), AD]], hS2G,
        { einheit: 'cm', bild: bildP(b / 2, b, c, q / 2, [['S', 'A', b / 2], ['S', 'B', b], ['B', 'D', q], ['A', 'C', 'x']]), nachweis: [MASS('A', 'C'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, d, p] = wahl([[2, 4, 3], [4, 2, 2], [2, 2, 3], [4, 4, 3], [2, 3, 4], [4, 6, 2]]), x = p * (a + d) / a; if (!Number.isInteger(2 * x)) return null;
      return wahl1(Z('AC und BD sind parallel.', 'Wie lang ist BD?'), `${n2t(x)} cm`, [[`${n2t(p * d / a)} cm`, SA], [`${p + d} cm`, AD], [`${n2t(p * a / (a + d))} cm`, KW]], hS2G,
        { bild: bildP(a, a + d, 3, p, [['S', 'A', a], ['A', 'B', d], ['A', 'C', p], ['B', 'D', 'x']]), nachweis: [MASS('B', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const [a, d, p] = wahl([[2, 4, 3], [4, 2, 2], [2, 2, 3], [4, 4, 3], [2, 3, 4], [4, 6, 2]]), x = p * (a + d) / a, falsch = p * d / a, kk = kind(); if (!Number.isInteger(2 * x) || x === falsch) return null;
      return urteil(Z('AC und BD sind parallel.', `SA = ${a} cm, AB = ${d} cm und AC = ${p} cm.`, `${kk} rechnet: BD = ${p} · ${d} : ${a} = ${n2t(falsch)} cm.`, 'Beurteile.'),
        falsch, x, SA, [[p + d, AD]], hS2G, { term: `${p} · (${a} + ${d}) : ${a}`, bild: bildP(a, a + d, 3, p, [['S', 'A', a], ['A', 'B', d], ['A', 'C', p]]), nachweis: [STRAHL('S', 'A', 'C')] }, 'cm'); },
  ]);
  const hS2M = H('M', '2. Strahlensatz: Werden zwei Strahlen von zwei Parallelen geschnitten, gilt BD : AC = SB : SA. Die Parallelen stehen immer mit den ganzen Strecken ab S im Verhältnis, auch bei der X-Figur.',
    'Suche die Parallelen und den Punkt S. Stelle die Verhältnisgleichung mit den ganzen Strecken ab S auf und löse sie.');
  S(S2, 'M', [
    () => { const a = wahl([2, 3, 4, 5]), k = wahl([1.5, 0.8, 1.2, 2]), p = wahl([2, 3, 4, 5]), c = wahl([3, 4]);
      return zl(Z('In der X-Figur sind AC und BD parallel.', 'Berechne BD mit dem 2. Strahlensatz.'), L1(rund(k * p)), [[sauber(p + k * a - a), AD], [sauber(p / k), KW]], hS2M,
        { einheit: 'cm', bild: bildP(a, rund(k * a), c, p, [['S', 'A', a], ['S', 'B', rund(k * a)], ['A', 'C', p], ['B', 'D', 'x']], { x: true }), nachweis: [MASS('B', 'D'), STRAHL('S', 'A', 'C')] }); },
    () => { const [s, p, q] = wahl([[20, 15, 36], [30, 12, 20], [24, 18, 30], [16, 12, 30], [40, 25, 45], [20, 16, 36]]), sb = s * q / p, x = sb - s;
      return zl(Z('Um die Breite AB eines Flusses zu bestimmen, steckt Lena am Ufer Stäbe ab. AC und BD sind parallel.', `Sie misst SA = ${s} m, AC = ${p} m und BD = ${q} m.`, 'Berechne die Breite AB des Flusses.'), L1(x), [[sauber(sb), SS], [q - p, AD]], hS2M,
        { einheit: 'm', bild: bildP(s, sb, s * 0.8, p, [['S', 'A', s], ['A', 'C', p], ['B', 'D', q], ['A', 'B', 'x']], { e: 'm', winkel: 30 }), nachweis: [MASS('A', 'B'), STRAHL('S', 'A', 'C')] }); },
    () => { const [g, e, t] = wahl([[6, 20, 10], [8, 40, 15], [12, 30, 10], [5, 25, 12], [9, 30, 20], [4, 16, 12]]), b = rund(g * 100 * t / (e * 100), 2);
      return luecken(Z(`Im Heft: Skizziere eine Lochkamera. Ein Baum ist ${g} m hoch und ${e} m vom Loch entfernt. Die Kamera ist ${t} cm tief.`, 'Berechne mit dem 2. Strahlensatz, wie hoch das Bild des Baums auf der Rückwand ist.', 'Kontrollwert: {{a}} cm'),
        { a: lk(L1(b), [[sauber(g * t / e * 100, 2), ME], [sauber(e * t / g, 2), KW]]) }, hS2M, { nachweis: [RG(`${g * 100} · ${t} : ${e * 100} = {{a}}`)] }); },
    () => { const [a, b, q] = wahl([[2, 5, 4], [4, 5, 3], [3, 4, 2], [5, 4, 2.4], [2, 3, 4.5], [4, 6, 4.5]]), p = rund(q * a / b), c = 3;
      if (sauber(p) == null) return null;
      return zl(Z('In der X-Figur sind AC und BD parallel.', 'Berechne AC.'), L1(p), [[sauber(q * b / a), KW], [sauber(q - b + a), AD]], hS2M,
        { einheit: 'cm', bild: bildP(a, b, c, p, [['S', 'A', a], ['S', 'B', b], ['B', 'D', q], ['A', 'C', 'x']], { x: true }), nachweis: [MASS('A', 'C'), STRAHL('S', 'A', 'C')] }); },
    () => { const [s1, ab, h] = wahl([[2, 6, 1.5], [3, 6, 1.2], [2, 3, 1.6], [4, 6, 1.8], [2, 8, 1.2], [3, 4.5, 1.6]]), sb = s1 + ab, H0 = rund(h * sb / s1);
      return luecken(Z(`Ein ${n2t(h)} m hoher Stab steht ${n2t(ab)} m vor einem Baum. Die Schattenspitzen von Stab und Baum fallen im Punkt S zusammen, ${s1} m hinter dem Stab.`, 'Entfernung von S bis zum Baum: {{a}} m', 'Höhe des Baums: {{b}} m'),
        { a: lk(L1(sb), [[ab, SA]]), b: lk(L1(H0), [[sauber(h * ab / s1), SA], [sauber(h + ab), AD]]) }, hS2M, { nachweis: [RG(`${s1} + ${n2t(ab)} = {{a}}`, `${n2t(h)} · {{a}} : ${s1} = {{b}}`)] }); },
    () => { const [a, d, p] = wahl([[2, 3, 4], [4, 2, 3], [5, 3, 4], [2, 1.5, 4], [4, 6, 2.5], [5, 2, 3]]), x = rund(p * (a + d) / a), falsch = rund(p * d / a), kk = kind();
      if (sauber(x) == null || sauber(falsch) == null) return null;
      return urteil(Z('AC und BD sind parallel.', `SA = ${n2t(a)} cm, AB = ${n2t(d)} cm und AC = ${n2t(p)} cm.`, `${kk} rechnet mit dem 2. Strahlensatz: BD : AC = AB : SA, also BD = ${n2t(falsch)} cm.`, 'Beurteile.'),
        falsch, x, SA, [[sauber(p + d), AD]], hS2M, { term: `${n2t(p)} · (${n2t(a)} + ${n2t(d)}) : ${n2t(a)}`, bild: bildP(a, a + d, 3, p, [['S', 'A', a], ['A', 'B', d], ['A', 'C', p]]), nachweis: [STRAHL('S', 'A', 'C')] }, 'cm'); },
  ]);
  const hS2E = H('E', '2. Strahlensatz: BD : AC = SB : SA, auch in der X-Figur. Steht eine Strecke ab S als Variable da, stelle die Verhältnisgleichung auf und löse sie nach der Variablen auf.');
  S(S2, 'E', [
    () => { const [a, b, p] = wahl([[3, 4, 6], [2, 5, 3], [3, 5, 4], [4, 3, 6], [3, 2, 4.5], [6, 4, 3]]), q = rund(p * b / a, 2), c = 3;
      return luecken(Z('In der X-Figur sind AC und BD parallel.', `SA = ${a} cm, SB = ${b} cm und AC = ${n2t(p)} cm.`, 'BD = {{a}} cm', 'AB = {{b}} cm'),
        { a: lk(L1(q), [[sauber(p * a / b, 2), KW]]), b: lk(a + b, [[Math.abs(b - a), SS]]) }, hS2E,
        { bild: bildP(a, b, c, p, [['S', 'A', a], ['S', 'B', b], ['A', 'C', p], ['B', 'D', 'x']], { x: true }), nachweis: [MASS('B', 'D', 'a'), MASS('A', 'B', 'b'), STRAHL('S', 'A', 'C')] }); },
    () => { const [s, p, q] = wahl([[12, 9, 15], [15, 6, 10], [20, 8, 18], [16, 10, 25], [18, 12, 20]]), x = rund(s * q / p - s, 2);
      return luecken(Z(`Im Heft: Um die Breite AB eines Flusses zu bestimmen, misst Ole am Ufer SA = ${s} m, AC = ${p} m und BD = ${q} m. AC und BD sind parallel.`, 'Zeichne eine Skizze im Maßstab 1 cm für 2 m und berechne die Breite des Flusses.', 'Kontrollwert: AB = {{a}} m'),
        { a: lk(L1(x), [[sauber(s * q / p, 2), SS], [q - p, AD]]) }, hS2E, { nachweis: [RG(`${s} · ${q} : ${p} − ${s} = {{a}}`)] }); },
    () => { const [p, q, d] = wahl([[4, 10, 9], [3, 6, 4], [2, 5, 6], [6, 9, 2], [4, 6, 3], [5, 8, 6]]), x = rund(p * d / (q - p), 2);
      if (sauber(x, 2) == null) return null;
      return zl(Z(`AC und BD sind parallel. Es gilt AC = ${p} cm, BD = ${q} cm, AB = ${d} cm und SA = x.`, 'Berechne x.'), L1(x), [[sauber(p * d / q, 2), SA], [sauber(d * q / p, 2), KW]], hS2E,
        { einheit: 'cm', nachweis: [WERT(`${p} · ${d} : (${q} − ${p})`), RG(`${q} : ${p} = (${n2t(x)} + ${d}) : ${n2t(x)}`)] }); },
    () => { const kk = kind(), [a, d, p] = wahl([[2, 3, 4], [4, 2, 3], [3, 3, 2], [2, 6, 3]]), falsch = rund(p * d / a, 2);
      return aw(Z('AC und BD sind parallel.', `SA = ${a} cm, AB = ${d} cm, AC = ${p} cm.`, `${kk} rechnet: BD : AC = AB : SA, also BD = ${n2t(falsch)} cm.`, 'Finde den Fehler.'),
        [opt('Beim 2. Strahlensatz gehören die Parallelen zu den ganzen Strecken ab S: BD : AC = SB : SA.', true), opt('Es fehlt nichts, die Rechnung stimmt.', false, SA),
          opt(`BD ist AC + AB = ${p + d} cm.`, false, AD), opt('Der 2. Strahlensatz gilt nur bei der X-Figur.', false, SP)], hS2E,
        { bild: bildP(a, a + d, 3, p, [['S', 'A', a], ['A', 'B', d], ['A', 'C', p]]), nachweis: [STRAHL('S', 'A', 'C'), FREI(`BD = ${n2t(rund(p * (a + d) / a, 2))} cm`)] }); },
    () => { const [b, t, h] = wahl([[2, 8, 30], [3, 6, 20], [1.5, 10, 45], [2.5, 8, 50], [4, 12, 60], [1.2, 6, 25]]), x = rund(h * t / b, 2);
      return zl(Z(`Mit einer Lochkamera wird ein Turm abgebildet. Die Kamera ist ${t} cm tief, das Bild des Turms ist ${n2t(b)} cm hoch.`, `Der Turm ist ${h} m hoch. Wie weit ist er vom Loch entfernt?`), L1(x), [[sauber(b * h / t, 2), KW], [sauber(h * t / b / 100, 2), ME]], hS2E,
        { einheit: 'm', nachweis: [WERT(`${h} · ${t} : ${n2t(b)}`)] }); },
    () => { const liste = [['Beim 2. Strahlensatz gilt BD : AC = SB : SA.', true], ['Beim 2. Strahlensatz gilt BD : AC = AB : SA.', false, SA],
      ['Der 2. Strahlensatz gilt auch ohne Parallelen.', false, SP], ['Der 2. Strahlensatz gilt auch bei der X-Figur.', true],
      ['Aus BD : AC = SB : SA folgt immer, dass AC und BD parallel sind.', false, SP], ['Für die Abschnitte gilt AB : CD = SA : SC.', true]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hS2E, { nachweis: [FREI('2. Strahlensatz: Parallelen zu den ganzen Strecken ab S; die Umkehrung gilt dafür nicht')] }); },
  ]);
}

// Strahlensatzfigur, wenn AC = p bekannt ist: Der Winkel zwischen den Strahlen ergibt sich aus SA = a, SC = c und AC = p.
// Für die Seite BD gilt dann BD = p · b : a; SD = c · b : a.
function bildP(a, b, c, p, masse, { x = false, e = 'cm', winkel } = {}) {
  // Der Winkel zwischen den Strahlen ist fest gewählt (höchstens so groß, dass AC = p möglich ist); SC folgt aus SA, AC und dem Winkel.
  const w0 = winkel ?? wahl([30, 35, 40]), w = Math.min(w0, (Math.asin(Math.min(1, (0.9 * p) / a)) * 180) / Math.PI), cc = scFuer(a, p, w);
  void c;
  const P = strahlenPunkte({ a, b, c: rund(cc, 4), d: rund((cc * b) / a, 4), winkel: w, dreh: wahl([0, 0, 6, -6]), x });
  return strahlenFigur(P, { x, masse: masse.map(([pp, q, v]) => M(pp, q, v, e)) });
}
// SC so, dass AC = p bei SA = a und dem Winkel w (Kosinussatz, die größere Lösung).
function scFuer(a, p, w) {
  const cw = Math.cos((w * Math.PI) / 180), disk = a * a * cw * cw - (a * a - p * p);
  return disk < 0 ? a : a * cw + Math.sqrt(disk);
}
void Er; void zt; void wahl1;
