// Aufgaben zu 9.7.4 „Pyramide. Oberflächeninhalt“ (P1 Netz und Oberflächeninhalt, P2 Seitenhöhe über den Satz des Pythagoras und rückwärts)
// und 9.7.5 „Pyramide. Volumen“ (R1 Volumen mit dem Umfüllversuch, R2 rückwärts und Vergleich mit dem Prisma) nach ADR 0084.
// Pyramiden: F quadratisch, G auch rechteckig, M auch dreieckig (die Dreieckshöhe der Grundfläche ist gegeben), E auch sechseckig.
// F und G rechnen genau (ganzzahlige Steigungsdreiecke), M und E mit Taschenrechner, sobald eine Wurzel vorkommt.

import { S, H, Z, L, zz, wahl, mische, kind, luecken, tabelle, lk, zl, wahl1, opt, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR, RUNDE, ENDE,
  RG, WERT, FREI, bildkarten, q4, vol, fl, SS, SF, LI, VO, PP, EV, DV, SV, KH, DG, ED, GS, HF, KA, PW, FD, TRIPEL, RECHT, zt, lueckenT, lr, PYR,
  pyrBild, pyrNetz, quadrat, rechteckG, sechseck, bau, quaT, pyrT, verschiebeG, ms } from './9-7-gemeinsam.mjs';

const P1 = '9.7.4-P1', P2 = '9.7.4-P2', R1 = '9.7.5-R1', R2 = '9.7.5-R2';
const W3 = Math.sqrt(3);
const dreieckG = (a) => { const t = Math.round(((a * W3) / 2) * 1000) / 1000; return [[a / 2, 0], [a, t], [0, t]]; };
const sechsG = (a) => (3 * W3 * a * a) / 2;
// Netz mit einem fehlenden oder falschen Teil (Fehlerbilder für die Bildauswahl).
const ohneDreieck = (n) => ({ ...n, flaechen: n.flaechen.slice(0, 4), masse: [], linien: undefined });
function mitRechtecken(n) {
  const q = n.flaechen[0].ecken, A = q[1][0], H2 = A * 0.8;
  return { ...n, masse: [], linien: undefined, flaechen: [n.flaechen[0], { ecken: [[0, 0], [A, 0], [A, -H2], [0, -H2]] }, { ecken: [[A, 0], [A + H2, 0], [A + H2, A], [A, A]] }, { ecken: [[A, A], [A, A + H2], [0, A + H2], [0, A]] }, { ecken: [[0, A], [-H2, A], [-H2, 0], [0, 0]] }] };
}
// Umfüllversuch: links ein Quader (Prisma), rechts eine Pyramide mit derselben Grundfläche und derselben Höhe.
function umfuell(a, h, e = 'cm', masse = true) {
  const g = a * 0.6;
  return bau([quaT(0, 0, 0, a, a, h), pyrT(verschiebeG(quadrat(a), a + g, 0), 0, h)], masse ? [ms([0, 0, 0], [a, 0, 0], `a = ${n2t(a)} ${e}`), ms([a + g + a, 0, 0], [a + g + a, 0, h], `h = ${n2t(h)} ${e}`)] : [], e,
    { namen: [{ p: [a / 2, 0, -a * 0.6], t: 'Prisma' }, { p: [a + g + a / 2, 0, -a * 0.6], t: 'Pyramide' }] });
}

export function pyramide9() {
  // ================= P1: Netz und Oberflächeninhalt =================
  const hP1F = H('F', 'Das Netz einer quadratischen Pyramide besteht aus einem Quadrat und vier gleichen Dreiecken. Ein Dreieck: a · h_s : 2. Mantel M = 4 Dreiecke. O = G + M.',
    ['a = 6 cm, h_s = 5 cm: Dreieck 6 · 5 : 2 = 15 cm². M = 4 · 15 cm² = 60 cm². G = 36 cm². O = 96 cm².', 'a = 4 cm, h_s = 3 cm: Dreieck 6 cm², M = 24 cm², G = 16 cm², O = 40 cm².'],
    'Rechne zuerst ein Seitendreieck aus. Nimm es dann mal 4.');
  S(P1, 'F', [
    () => { const a = wahl([4, 6, 8, 10]), hs = wahl([3, 5, 6, 7]), D = (a * hs) / 2;
      return luecken(Z('Das Bild zeigt das Netz einer quadratischen Pyramide.', `Ein Seitendreieck: ${a} cm · ${hs} cm : 2 = {{d}} cm²`, 'Mantel: M = 4 · Seitendreieck = {{m}} cm²', `Grundfläche: G = ${a} cm · ${a} cm = {{g}} cm²`, 'O = G + M = {{o}} cm²'),
        { d: lk(L1(D), [[a * hs, DG]]), m: lk(L1(4 * D), [[D, ED], [4 * a * hs, DG]]), g: lk(a * a, [[4 * a, SS]]), o: lk(L1(a * a + 4 * D), [[4 * D, SS], [a * a + D, ED]]) }, hP1F,
        { bild: pyrNetz(a, hs), nachweis: [RG(`${a} · ${hs} : 2 = {{d}}`, '4 · {{d}} = {{m}}', `${a} · ${a} = {{g}}`, '{{g}} + {{m}} = {{o}}'), PYR('O', { grund: 'quadrat', a, hs }, 'o')] }); },
    () => aw(Z('Aus welchen Flächen besteht das Netz einer quadratischen Pyramide?'),
      [opt('Aus einem Quadrat und vier Dreiecken.', true), opt('Aus einem Quadrat und einem Dreieck.', false, ED), opt('Aus zwei Quadraten und vier Dreiecken.', false, PP)], hP1F,
      { bild: pyrNetz(4, 4, 'cm', { zeige: [] }), nachweis: [FREI('Grundfläche und vier Seitendreiecke.')] }),
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 4));
      return luecken(Z('Berechne den Mantel der Pyramide.', `M = 4 · ${a} cm · ${hs} cm : 2 = {{m}} cm²`), { m: lk(2 * a * hs, [[4 * a * hs, DG], [2 * a * hK, KH], [(a * hs) / 2, ED]]) }, hP1F,
        { bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hs'] }), nachweis: [RG(`4 · ${a} · ${hs} : 2 = {{m}}`), PYR('M', { grund: 'quadrat', a, hs }, 'm')] }); },
    () => { const a = wahl([3, 4]), hs = wahl([3, 4]), n = pyrNetz(a, hs, 'cm', { zeige: [] });
      return bildkarten(Z('Welches Bild ist das Netz einer quadratischen Pyramide?', 'Kreuze es an.'), [[n, true], [ohneDreieck(n), false, ED], [mitRechtecken(n), false, PP]], hP1F,
        { nachweis: [FREI('Nur das Netz mit einem Quadrat und vier Dreiecken lässt sich zu einer Pyramide falten.')] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 5)), O = a * a + 2 * a * hs;
      return zl(Z('Berechne den Oberflächeninhalt der Pyramide.'), O, [[a * a + 2 * a * hK, KH], [a * a + (a * hs) / 2, ED], [a * a + 4 * a * hs, DG], [2 * a * hs, SS]], hP1F,
        { einheit: 'cm²', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'] }), nachweis: [PYR('O', { grund: 'quadrat', a, hs })] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 4));
      return zl(Z(`Ein Pyramidenzelt hat eine quadratische Grundfläche mit a = ${a} m.`, `Die Seitenhöhe ist h_s = ${hs} m.`, 'Wie viel Stoff braucht man für die vier Seitenwände?'), 2 * a * hs,
        [[4 * a * hs, DG], [(a * hs) / 2, ED], [a * a + 2 * a * hs, SF]], hP1F, { einheit: 'm²', bild: pyrBild(quadrat(a), hK, 'm', { zeige: ['a', 'hs'] }), nachweis: [PYR('M', { grund: 'quadrat', a, hs })] }); },
  ]);
  const hP1G = H('G', 'Quadratische Pyramide: M = 4 · a · h_s : 2 = 2 · a · h_s. Rechteckige Pyramide: zwei Paare gleicher Dreiecke mit verschiedenen Seitenhöhen. O = G + M.',
    ['a = 2,5 cm, h_s = 4 cm: M = 2 · 2,5 · 4 = 20 cm², G = 6,25 cm², O = 26,25 cm².', 'a = 6 cm, b = 4 cm, h_s zu a = 5 cm, h_s zu b = 6 cm: M = 2 · 6 · 5 : 2 + 2 · 4 · 6 : 2 = 54 cm².'],
    'Bei der rechteckigen Pyramide gehört zu jeder Grundkante ihre eigene Seitenhöhe.');
  S(P1, 'G', [
    () => { const [a, b, hK, hA, hB] = wahl(RECHT), M = a * hA + b * hB;
      return luecken(Z('Berechne den Oberflächeninhalt der rechteckigen Pyramide.', `Zwei Dreiecke an a: 2 · ${a} cm · ${hA} cm : 2 = {{x}} cm²`, `Zwei Dreiecke an b: 2 · ${b} cm · ${hB} cm : 2 = {{y}} cm²`, 'G = {{g}} cm²', 'O = {{o}} cm²'),
        { x: lk(a * hA, [[a * hB, SF]]), y: lk(b * hB, [[b * hA, SF]]), g: lk(a * b, [[2 * (a + b), SS]]), o: lk(a * b + M, [[M, SS], [a * b + 2 * a * hA, SF]]) }, hP1G,
        { bild: pyrBild(rechteckG(a, b), hK, 'cm', { zeige: ['a', 'b', 'hs', 'hs2'] }), nachweis: [RG(`2 · ${a} · ${hA} : 2 = {{x}}`, `2 · ${b} · ${hB} : 2 = {{y}}`, `${a} · ${b} = {{g}}`, '{{g}} + {{x}} + {{y}} = {{o}}'), PYR('O', { grund: 'rechteck', a, b, hsA: hA, hsB: hB }, 'o')] }); },
    () => { const a = wahl([1.5, 2.5, 3.5, 4.5]), hs = wahl([2, 4, 6]);
      return zl(Z(`Eine quadratische Pyramide hat a = ${n2t(a)} cm und h_s = ${hs} cm.`, 'Berechne den Oberflächeninhalt.'), L1(q4(a * a + 2 * a * hs)), [[q4(a * a + 4 * a * hs), DG], [q4(a * a + (a * hs) / 2), ED], [q4(2 * a * hs), SS]], hP1G,
        { einheit: 'cm²', nachweis: [PYR('O', { grund: 'quadrat', a, hs })] }); },
    () => { const a = wahl([3, 4, 5]), hs = wahl([4, 5, 6]);
      return luecken(Z('Im Heft: Zeichne das Netz einer quadratischen Pyramide.', `Es ist a = ${a} cm und h_s = ${hs} cm.`, 'Zeichne das Quadrat und an jede Seite ein Dreieck mit der Höhe h_s.', 'Kontrollwert: M = {{m}} cm²', 'Kontrollwert: O = {{o}} cm²'),
        { m: lk(2 * a * hs, [[4 * a * hs, DG], [(a * hs) / 2, ED]]), o: lk(a * a + 2 * a * hs, [[2 * a * hs, SS]]) }, hP1G,
        { nachweis: [PYR('M', { grund: 'quadrat', a, hs }, 'm'), PYR('O', { grund: 'quadrat', a, hs }, 'o'), FREI('Das Netz zeichnet das Kind im Heft; geprüft werden Mantel und Oberflächeninhalt.')] }); },
    () => aw(Z('Welche Formel ergibt den Mantel einer quadratischen Pyramide?'),
      [opt('M = 2 · a · h_s', true), opt('M = 4 · a · h_s', false, DG), opt('M = a · h_s : 2', false, ED), opt('M = 2 · a · h_K', false, KH)], hP1G,
      { bild: pyrBild(quadrat(6), 4, 'cm', { zeige: ['a', 'hK', 'hs'] }), nachweis: [FREI('Vier Dreiecke mit a · h_s : 2 ergeben 2 · a · h_s.')] }),
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 6)), kk = kind(), falsch = 2 * a * hK;
      return urteil(Z(`${kk} berechnet den Mantel der Pyramide im Bild:`, `M = 2 · ${a} cm · ${hK} cm = ${falsch} cm²`, 'Beurteile die Rechnung.'), falsch, 2 * a * hs, KH, [[4 * a * hs, DG]], hP1G,
        { bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'] }), term: `2 · ${a} · ${hs}` }, 'cm²'); },
    () => { const [x, y] = mische([[6, 5], [5, 6], [8, 3], [3, 8], [4, 9], [9, 4]].filter(([p, q]) => true)).slice(0, 1)[0], a = Math.max(x, y), b = Math.min(x, y);
      return aw(Z(`Pyramide A hat a = ${a} cm und h_s = ${b} cm.`, `Pyramide B hat a = ${b} cm und h_s = ${a} cm.`, 'Welche hat den größeren Oberflächeninhalt?'),
        [opt(`A: Beide Mäntel sind ${2 * a * b} cm², aber die Grundfläche von A ist größer.`, true), opt('Beide sind gleich groß: Es kommen dieselben Zahlen vor.', false, SS), opt('B: Ihre Seitenhöhe ist größer.', false, SF)], hP1G,
        { nachweis: [RG(`${a} · ${a} + 2 · ${a} · ${b} = ${a * a + 2 * a * b}`, `${b} · ${b} + 2 · ${b} · ${a} = ${b * b + 2 * a * b}`)] }); },
  ]);
  const hP1M = H('M', 'O = G + M. Dreieckige Grundfläche: G = a · h_g : 2 (h_g ist die Dreieckshöhe). Fehlt h_s, rechne sie mit dem Satz des Pythagoras: h_s² = h_K² + (a : 2)².',
    'Rechne mit ungerundeten Zwischenergebnissen weiter.');
  S(P1, 'M', [
    () => { const a = wahl([4, 6, 8]), hg = r1((a * W3) / 2), hs = wahl([5, 7, 9]);
      return luecken(Z(`Eine dreieckige Pyramide hat als Grundfläche ein gleichseitiges Dreieck mit a = ${a} cm und der Dreieckshöhe h_g = ${n2t(hg)} cm.`, `Ihre Seitenhöhe ist h_s = ${hs} cm.`, 'G = {{g}} cm²', 'M = {{m}} cm²', 'O = {{o}} cm²'),
        { g: lk(L1(q4((a * hg) / 2)), [[q4(a * hg), DG]]), m: lk(L1(q4((3 * a * hs) / 2)), [[q4(2 * a * hs), SF], [q4((a * hs) / 2), ED]]), o: lk(L1(q4((a * hg) / 2 + (3 * a * hs) / 2)), [[q4((3 * a * hs) / 2), SS]]) }, hP1M,
        { bild: pyrBild(dreieckG(a), wahl([5, 6]), 'cm', { zeige: ['a'] }), nachweis: [RG(`${a} · ${n2t(hg)} : 2 = {{g}}`, `3 · ${a} · ${hs} : 2 = {{m}}`, '{{g}} + {{m}} = {{o}}'), PYR('O', { grund: 'dreieck', a, hg, hs }, 'o')] }); },
    () => { const [a, hK, hs] = wahl([[5, 6, 6.5], [7, 12, 12.5], [9, 6, 7.5], [3, 2, 2.5]]);
      return luecken(Z(`Im Heft: Zeichne das Netz einer quadratischen Pyramide mit a = ${a} cm und h_K = ${hK} cm.`, 'Berechne zuerst die Seitenhöhe h_s. Sie ist die Höhe der Dreiecke im Netz.', 'Kontrollwert: h_s = {{s}} cm', 'Kontrollwert: M = {{m}} cm²'),
        { s: lk(L1(hs), [[L1(r1(Math.hypot(hK, a))), GS], [hK, KH]]), m: lk(L1(2 * a * hs), [[2 * a * hK, KH], [4 * a * hs, DG]]) }, hP1M,
        { taschenrechner: true, nachweis: [PYR('hs', { grund: 'quadrat', a, hK }, 's'), PYR('M', { grund: 'quadrat', a, hK }, 'm'), FREI('Das Netz zeichnet das Kind im Heft; geprüft werden h_s und der Mantel.')] }); },
    () => { const a = wahl([5, 6, 7, 9]), hK = zz(5, 12), hs = Math.hypot(hK, a / 2);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, 'Berechne den Oberflächeninhalt.', ENDE), a * a + 2 * a * hs, [[a * a + 2 * a * hK, KH], [a * a + 2 * a * Math.hypot(hK, a), GS], [2 * a * hs, SS]], hP1M,
        { einheit: 'cm²', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK'] }), nachweis: [PYR('O', { grund: 'quadrat', a, hK })] }); },
    () => { const liste = mische([['Die Seitenhöhe steht senkrecht auf einer Grundkante.', true], ['Für den Mantel braucht man die Körperhöhe.', false, KH], ['Eine dreieckige Pyramide hat einen Mantel aus drei Dreiecken.', true],
      ['Der Oberflächeninhalt ist der Mantel ohne die Grundfläche.', false, SS], ['Bei einer rechteckigen Pyramide gibt es zwei verschiedene Seitenhöhen.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hP1M, { nachweis: [FREI('Mantel aus Dreiecken mit der Seitenhöhe; O = G + M.')] }); },
    () => { const a = wahl([6, 8, 10]), b = wahl([4, 5]), hK = wahl([5, 6, 7]), hA = Math.hypot(hK, b / 2), hB = Math.hypot(hK, a / 2);
      return lueckenT(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und h_K = ${hK} cm.`, ENDE, 'h_s zur Kante a: {{x}} cm', 'h_s zur Kante b: {{y}} cm', 'O = {{o}} cm²'),
        { x: lr(hA, [[Math.hypot(hK, a / 2), SF], [Math.hypot(hK, b), GS]]), y: lr(hB, [[Math.hypot(hK, b / 2), SF], [Math.hypot(hK, a), GS]]), o: lr(a * b + a * hA + b * hB, [[a * hA + b * hB, SS], [a * b + 2 * a * hA, SF]]) }, hP1M,
        { bild: pyrBild(rechteckG(a, b), hK, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'a' }, 'x'), PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'b' }, 'y'), PYR('O', { grund: 'rechteck', a, b, hK }, 'o')] }); },
    () => { const a = wahl([30, 34, 35]), hK = wahl([20, 21, 22]), hs = Math.hypot(hK, a / 2);
      return zt(Z(`Eine Glaspyramide hat eine quadratische Grundfläche mit a = ${a} m und ist ${hK} m hoch.`, 'Die vier Seiten sind aus Glas. Wie viel Glas ist das?', RUNDE), 2 * a * hs, [[2 * a * hK, KH], [a * a + 2 * a * hs, SF], [4 * a * hs, DG]], hP1M,
        { einheit: 'm²', nachweis: [PYR('M', { grund: 'quadrat', a, hK })] }); },
  ]);
  const hP1E = H('E', 'O = G + M. Sechseck: G = 6 gleichseitige Dreiecke, G = 3 · √3 · a² : 2; M = 6 · a · h_s : 2. Quadrat: O = a² + 2 · a · h_s.');
  S(P1, 'E', [
    () => { const a = wahl([3, 4, 5]), hs = wahl([8, 9, 10]);
      return zt(Z(`Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und die Seitenhöhe h_s = ${hs} cm.`, 'Berechne den Oberflächeninhalt.', RUNDE), sechsG(a) + 3 * a * hs,
        [[3 * a * hs, SS], [sechsG(a) + 6 * a * hs, DG], [sechsG(a) + (a * hs) / 2, ED]], hP1E, { einheit: 'cm²', bild: pyrBild(sechseck(a), 1.5 * a, 'cm', { zeige: ['a'] }), nachweis: [PYR('O', { grund: 'sechseck', a, hs })] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL), kk = kind(), falsch = a * a + (a * hs) / 2;
      return urteil(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, `${kk} rechnet: O = ${a}² + ${a} · ${hs} : 2 = ${n2t(falsch)} cm²`, 'Beurteile die Rechnung.'), falsch, a * a + 2 * a * hs, ED, [[a * a + 4 * a * hs, DG]], hP1E,
        { term: `${a}² + 2 · ${a} · ${hs}` }, 'cm²'); },
    () => wahl1(Z('Eine quadratische Pyramide hat die Grundkante a und die Seitenhöhe h_s.', 'Welcher Term gibt den Oberflächeninhalt an?'), 'a² + 2 · a · h_s',
      [['a² + 4 · a · h_s', DG], ['a² + a · h_s : 2', ED], ['2 · a² + 2 · a · h_s', SS], ['4 · a · h_s', SS]], hP1E, { nachweis: [FREI('G = a², vier Dreiecke a · h_s : 2.')] }),
    () => { const a = 230, hK = 147, hs = Math.hypot(hK, a / 2);
      return zt(Z(`Die Cheopspyramide hatte eine quadratische Grundfläche mit a = ${a} m und war ${hK} m hoch.`, 'Wie groß war ihr Mantel in Quadratmetern?', RUNDE), 2 * a * hs, [[2 * a * hK, KH], [2 * a * Math.hypot(hK, a), GS], [a * a + 2 * a * hs, SF]], hP1E,
        { einheit: 'm²', bild: pyrBild(quadrat(a), hK, 'm', { zeige: ['a', 'hK'] }), nachweis: [PYR('M', { grund: 'quadrat', a, hK })] }); },
    () => { const a = wahl([8, 10, 12]), b = wahl([5, 6]), hK = wahl([4, 6, 7]), hA = Math.hypot(hK, b / 2), hB = Math.hypot(hK, a / 2);
      return zt(Z(`Ein Turmdach ist eine rechteckige Pyramide mit a = ${a} m, b = ${b} m und h_K = ${hK} m.`, 'Wie viele Quadratmeter Dachfläche hat es?', ENDE), a * hA + b * hB,
        [[a * hB + b * hA, SF], [(a + b) * hK, KH], [2 * a * hA, SF]], hP1E, { einheit: 'm²', bild: pyrBild(rechteckG(a, b), hK, 'm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('M', { grund: 'rechteck', a, b, hK })] }); },
    () => { const liste = mische([['Verdoppelt man a und h_s, wird der Mantel viermal so groß.', true], ['Verdoppelt man nur h_s, verdoppelt sich der Oberflächeninhalt.', false, SS],
      ['Verdoppelt man nur h_s, verdoppelt sich der Mantel.', true], ['Eine Pyramide mit größerer Körperhöhe hat bei gleicher Grundfläche den größeren Mantel.', true]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hP1E, { nachweis: [FREI('M = 2 · a · h_s; G hängt nicht von h_s ab; größere h_K gibt größere h_s.')] }); },
  ]);

  // ================= P2: Seitenhöhe mit dem Satz des Pythagoras, rückwärts =================
  const hP2F = H('F', 'h_K, die halbe Grundkante a : 2 und h_s bilden ein rechtwinkliges Dreieck. h_s ist die längste Seite: h_s² = h_K² + (a : 2)².',
    ['a = 6 cm, h_K = 4 cm: a : 2 = 3 cm. h_s² = 16 + 9 = 25, h_s = 5 cm.', 'a = 16 cm, h_K = 6 cm: a : 2 = 8 cm. h_s² = 36 + 64 = 100, h_s = 10 cm.'], 'Halbiere zuerst die Grundkante.');
  S(P2, 'F', [
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 6));
      return luecken(Z('Berechne die Seitenhöhe h_s.', 'a : 2 = {{h}} cm', `h_s² = ${hK}² + (a : 2)² = {{q}}`, 'h_s = {{s}} cm'),
        { h: lk(a / 2, [[a, GS]]), q: lk(hs * hs, [[hK * hK + a * a, GS]]), s: lk(hs, [[hs * hs, PW], [hK + a / 2, KA]]) }, hP2F,
        { bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs', dreieck: true }), nachweis: [RG(`${a} : 2 = {{h}}`, `${hK} · ${hK} + {{h}} · {{h}} = {{q}}`, '{{s}} · {{s}} = {{q}}'), PYR('hs', { grund: 'quadrat', a, hK }, 's')] }); },
    () => aw(Z('Im Bild ist ein rechtwinkliges Dreieck gefärbt.', 'Welche Seite ist die längste Seite (Hypotenuse)?'),
      [opt('Die Seitenhöhe h_s', true), opt('Die Körperhöhe h_K', false, HF), opt('Die halbe Grundkante', false, HF)], hP2F,
      { bild: pyrBild(quadrat(6), 4, 'cm', { zeige: ['hK', 'hs'], dreieck: true }), nachweis: [FREI('h_s liegt dem rechten Winkel gegenüber.')] }),
    () => aw(Z('Aus welchen Strecken besteht das gefärbte Dreieck?'),
      [opt('h_K, h_s und a : 2', true), opt('h_K, h_s und a', false, GS), opt('a, a : 2 und h_s', false, GS)], hP2F,
      { bild: pyrBild(quadrat(8), 3, 'cm', { zeige: ['hK', 'hs'], dreieck: true }), nachweis: [FREI('Der Fußpunkt von h_s ist die Mitte der Grundkante: Die Kathete ist a : 2.')] }),
    () => { const a = wahl([4, 5, 6, 8]), hs = wahl([3, 5, 7, 10]);
      return luecken(Z(`Eine quadratische Pyramide hat a = ${a} cm und den Mantel M = ${2 * a * hs} cm².`, `h_s = M : (2 · a) = ${2 * a * hs} : ${2 * a} = {{s}} cm`), { s: lk(hs, [[2 * hs, DG], [hs / 2, ED]]) }, hP2F,
        { bild: pyrBild(quadrat(a), 1.2 * a, 'cm', { zeige: ['a'] }), nachweis: [RG(`${2 * a * hs} : ${2 * a} = {{s}}`), PYR('hs-aus-M', { grund: 'quadrat', a, M: 2 * a * hs }, 's')] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 7));
      return zl(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, 'Wie lang ist die Seitenhöhe h_s?'), hs, [[hK + a / 2, KA], [r1(Math.hypot(hK, a)), GS], [hs * hs, PW]], hP2F,
        { einheit: 'cm', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs', dreieck: true }), nachweis: [PYR('hs', { grund: 'quadrat', a, hK })] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 6));
      return luecken(Z('Berechne die Körperhöhe h_K.', `h_K² = ${hs}² − (${a} : 2)² = {{q}}`, 'h_K = {{h}} cm'), { q: lk(hK * hK, [[hs * hs + (a * a) / 4, HF]]), h: lk(hK, [[hK * hK, PW], [hs - a / 2, KA]]) }, hP2F,
        { bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hK', dreieck: true }), nachweis: [RG(`${hs} · ${hs} − ${a / 2} · ${a / 2} = {{q}}`, '{{h}} · {{h}} = {{q}}'), PYR('hK', { grund: 'quadrat', a, hs }, 'h')] }); },
  ]);
  const hP2G = H('G', 'h_s² = h_K² + (a : 2)². Umgekehrt: h_K² = h_s² − (a : 2)². Rückwärts aus dem Mantel: h_s = M : (2 · a).',
    ['a = 12 cm, h_K = 8 cm: h_s² = 64 + 36 = 100, h_s = 10 cm.', 'a = 10 cm, h_s = 13 cm: h_K² = 169 − 25 = 144, h_K = 12 cm.'], 'Zeichne das Dreieck aus h_K, a : 2 und h_s heraus.');
  S(P2, 'G', [
    () => { const [a, hK, hs] = wahl(TRIPEL);
      return zl(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, 'Berechne die Seitenhöhe.'), hs, [[hK + a / 2, KA], [r1(Math.hypot(hK, a)), GS]], hP2G,
        { einheit: 'cm', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs', dreieck: true }), nachweis: [PYR('hs', { grund: 'quadrat', a, hK })] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL);
      return zl(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, 'Berechne die Körperhöhe.'), hK, [[r1(Math.hypot(hs, a / 2)), HF], [hs - a / 2, KA]], hP2G,
        { einheit: 'cm', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hK', dreieck: true }), nachweis: [PYR('hK', { grund: 'quadrat', a, hs })] }); },
    () => { const [a, b, hK, hA, hB] = wahl(RECHT);
      return luecken(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und h_K = ${hK} cm.`, 'Seitenhöhe zur Kante a: {{x}} cm', 'Seitenhöhe zur Kante b: {{y}} cm'),
        { x: lk(hA, [[hB, SF]]), y: lk(hB, [[hA, SF]]) }, hP2G,
        { bild: pyrBild(rechteckG(a, b), hK, 'cm', { zeige: ['a', 'b', 'hK', 'hs', 'hs2'], frage: 'hs', werte: {} }), nachweis: [PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'a' }, 'x'), PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'b' }, 'y')] }); },
    () => { const a = wahl([4, 6, 8]), hs = wahl([5, 7, 9]), O = a * a + 2 * a * hs;
      return luecken(Z(`Eine quadratische Pyramide hat a = ${a} cm und O = ${O} cm².`, 'M = O − G = {{m}} cm²', 'h_s = M : (2 · a) = {{s}} cm'), { m: lk(2 * a * hs, [[O - 4 * a, SS]]), s: lk(hs, [[2 * hs, DG], [hs / 2, ED]]) }, hP2G,
        { nachweis: [RG(`${O} − ${a} · ${a} = {{m}}`, `{{m}} : (2 · ${a}) = {{s}}`), PYR('hs-aus-O', { grund: 'quadrat', a, O }, 's')] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 6)), kk = kind(), falsch = r1(Math.hypot(hK, a));
      return urteil(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, `${kk} rechnet: h_s² = ${hK}² + ${a}², also h_s ≈ ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'), falsch, hs, GS, [[hK + a / 2, KA]], hP2G,
        { bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK'], dreieck: true }), term: `√(${hK}² + (${a} : 2)²)` }, 'cm'); },
    () => { const kk = kind();
      return aw(Z(`${kk} sagt: „Bei einer flachen Pyramide kann die Seitenhöhe kürzer sein als die Körperhöhe.“`, 'Beurteile.'),
        [opt('Falsch. h_s ist die Hypotenuse im Dreieck mit h_K, also immer länger als h_K.', true), opt('Richtig. Bei flachen Pyramiden ist h_K länger.', false, HF), opt('Falsch. h_s und h_K sind immer gleich lang.', false, KH)], hP2G,
        { bild: pyrBild(quadrat(8), 3, 'cm', { zeige: ['hK', 'hs'], dreieck: true }), nachweis: [FREI('Die Hypotenuse ist länger als jede Kathete.')] }); },
  ]);
  const hP2M = H('M', 'h_s² = h_K² + (a : 2)². Seitenkante: s² = h_s² + (a : 2)². Rückwärts: h_s = M : (2 · a), a = M : (2 · h_s).', 'Rechne mit dem Taschenrechner und runde erst am Ende.');
  S(P2, 'M', [
    () => { const a = zz(4, 12), hK = zz(5, 14);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, 'Berechne die Seitenhöhe.', RUNDE), Math.hypot(hK, a / 2), [[Math.hypot(hK, a), GS], [hK + a / 2, KA], [hK * hK + (a * a) / 4, PW]], hP2M,
        { einheit: 'cm', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs' }), nachweis: [PYR('hs', { grund: 'quadrat', a, hK })] }); },
    () => { const a = zz(4, 12), hs = zz(a, 16);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, 'Berechne die Körperhöhe.', RUNDE), Math.sqrt(hs * hs - (a * a) / 4), [[Math.hypot(hs, a / 2), HF], [Math.sqrt(hs * hs - a * a), GS], [hs - a / 2, KA]], hP2M,
        { einheit: 'cm', nachweis: [PYR('hK', { grund: 'quadrat', a, hs })] }); },
    () => { const a = wahl([8, 10, 12]), hs = wahl([9, 11, 13]), M = 2 * a * hs;
      return lueckenT(Z(`Eine quadratische Pyramide hat a = ${a} cm und M = ${M} cm².`, 'h_s = {{s}} cm', 'h_K ≈ {{h}} cm', RUNDE), { s: lk(hs, [[2 * hs, DG]]), h: lr(Math.sqrt(hs * hs - (a * a) / 4), [[Math.hypot(hs, a / 2), HF], [Math.sqrt(hs * hs - a * a), GS]]) }, hP2M,
        { nachweis: [PYR('hs-aus-M', { grund: 'quadrat', a, M }, 's'), PYR('hK', { grund: 'quadrat', a, hs }, 'h')] }, ['h']); },
    () => { const a = zz(4, 10), hs = zz(6, 14);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, 'Berechne die Seitenkante s.', RUNDE), Math.hypot(hs, a / 2), [[Math.hypot(hs, a), GS], [hs + a / 2, KA]], hP2M,
        { einheit: 'cm', bild: pyrBild(quadrat(a), Math.sqrt(hs * hs - (a * a) / 4), 'cm', { zeige: ['a', 'hs', 's'], frage: 's', werte: { hs } }), nachweis: [PYR('s', { grund: 'quadrat', a, hs })] }); },
    () => { const a = wahl([3, 4, 5, 6]), hs = wahl([5, 7, 8]), M = 2 * a * hs;
      return zl(Z(`Eine quadratische Pyramide hat h_s = ${hs} cm und den Mantel M = ${M} cm².`, 'Wie lang ist die Grundkante a?'), a, [[M / hs, DG], [M / (4 * hs), SS]], hP2M,
        { einheit: 'cm', nachweis: [PYR('a-aus-M', { grund: 'quadrat', hs, M })] }); },
    () => { const a = wahl([5, 6, 7]), hK = wahl([6, 8, 9]), hs = Math.hypot(hK, a / 2), k = wahl([10, 15]);
      return zt(Z(`Ein Turmdach ist eine quadratische Pyramide mit a = ${a} m und h_K = ${hK} m.`, `Für den Verschnitt kommen ${k} % mehr Schieferplatten dazu.`, 'Wie viele Quadratmeter Schiefer braucht man?', ENDE), 2 * a * hs * (1 + k / 100),
        [[2 * a * hs, SS], [2 * a * hK * (1 + k / 100), KH], [(a * a + 2 * a * hs) * (1 + k / 100), SF]], hP2M,
        { einheit: 'm²', bild: pyrBild(quadrat(a), hK, 'm', { zeige: ['a', 'hK'] }), nachweis: [PYR('M', { grund: 'quadrat', a, hK }, null, { mal: 1 + k / 100 })] }); },
  ]);
  const hP2E = H('E', 'h_s² = h_K² + (a : 2)², s² = h_K² + (d : 2)² mit der Diagonale d = a · √2. Sechseck: Abstand Mitte–Kante a · √3 : 2.');
  S(P2, 'E', [
    () => { const a = zz(4, 10), hK = zz(6, 14), s = Math.sqrt(hK * hK + (a * a) / 2);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${hK} cm.`, 'Berechne die Seitenkante s.', RUNDE), s, [[Math.hypot(hK, a / 2), FD], [Math.hypot(hK, a), GS], [Math.sqrt(hK * hK + 2 * a * a), FD]], hP2E,
        { einheit: 'cm', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 's'], frage: 's' }), nachweis: [PYR('s', { grund: 'quadrat', a, hK })] }); },
    () => { const a = wahl([8, 10, 12]), b = wahl([5, 6, 7]), hK = wahl([6, 9, 11]);
      return lueckenT(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und h_K = ${hK} cm.`, 'Berechne beide Seitenhöhen.', RUNDE, 'h_s zur Kante a: {{x}} cm', 'h_s zur Kante b: {{y}} cm'),
        { x: lr(Math.hypot(hK, b / 2), [[Math.hypot(hK, a / 2), SF], [Math.hypot(hK, b), GS]]), y: lr(Math.hypot(hK, a / 2), [[Math.hypot(hK, b / 2), SF], [Math.hypot(hK, a), GS]]) }, hP2E,
        { bild: pyrBild(rechteckG(a, b), hK, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'a' }, 'x'), PYR('hs', { grund: 'rechteck', a, b, hK, seite: 'b' }, 'y')] }); },
    () => { const a = wahl([3, 4, 5]), hK = wahl([6, 8, 9]);
      return zt(Z(`Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und h_K = ${hK} cm.`, 'Berechne die Seitenhöhe.', RUNDE), Math.hypot(hK, (a * W3) / 2), [[Math.hypot(hK, a / 2), GS], [Math.hypot(hK, a), FD]], hP2E,
        { einheit: 'cm', bild: pyrBild(sechseck(a), hK, 'cm', { zeige: ['a', 'hK'] }), nachweis: [PYR('hs', { grund: 'sechseck', a, hK })] }); },
    () => { const a = wahl([6, 8, 10]), hs = wahl([9, 11, 13]), M = 2 * a * hs, hK = Math.sqrt(hs * hs - (a * a) / 4);
      return lueckenT(Z(`Eine quadratische Pyramide hat a = ${a} cm und M = ${M} cm².`, 'Berechne ihr Volumen.', ENDE, 'h_s = {{s}} cm', 'h_K ≈ {{h}} cm', 'V ≈ {{v}} cm³'),
        { s: lk(hs, [[2 * hs, DG]]), h: lr(hK, [[Math.hypot(hs, a / 2), HF]]), v: lr((a * a * hK) / 3, [[a * a * hK, DV], [(a * a * hs) / 3, SV]]) }, hP2E,
        { nachweis: [PYR('hs-aus-M', { grund: 'quadrat', a, M }, 's'), PYR('hK', { grund: 'quadrat', a, hs }, 'h'), PYR('V', { grund: 'quadrat', a, hs }, 'v')] }, ['h', 'v']); },
    () => { const [a, hK, hs] = wahl(TRIPEL), kk = kind(), falsch = hs - a / 2;
      return urteil(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, `${kk} rechnet: h_K = ${hs} cm − ${a / 2} cm = ${falsch} cm`, 'Beurteile die Rechnung.'), falsch, hK, KA, [[r1(Math.hypot(hs, a / 2)), HF]], hP2E,
        { term: `√(${hs}² − ${a / 2}²)` }, 'cm'); },
    () => wahl1(Z('Eine quadratische Pyramide hat die Grundkante a und die Körperhöhe h_K.', 'Welcher Term gibt die Seitenhöhe an?'), 'h_s = √(h_K² + (a : 2)²)',
      [['h_s = √(h_K² + a²)', GS], ['h_s = h_K + a : 2', KA], ['h_s = √(h_K² − (a : 2)²)', HF]], hP2E, { nachweis: [FREI('Rechtwinkliges Dreieck mit den Katheten h_K und a : 2.')] }),
  ]);

  // ================= R1: Volumen =================
  const hR1F = H('F', 'Eine Pyramide hat ein Drittel des Volumens eines Prismas mit gleicher Grundfläche und gleicher Höhe: V = G · h_K : 3.',
    ['a = 3 cm, h_K = 4 cm: G = 9 cm². V = 9 cm² · 4 cm : 3 = 12 cm³.', 'a = 6 cm, h_K = 5 cm: G = 36 cm². V = 36 · 5 : 3 = 60 cm³.'], 'Rechne zuerst die Grundfläche aus.');
  S(R1, 'F', [
    () => { const a = wahl([3, 4, 6]), h = wahl([3, 6]);
      return luecken(Z('Die Pyramide wird mit Wasser gefüllt und in das Prisma geschüttet.', 'Beide haben dieselbe Grundfläche und dieselbe Höhe.', 'Nach {{n}} Füllungen ist das Prisma voll.', `Das Prisma fasst ${a * a * h} cm³.`, 'Die Pyramide fasst {{v}} cm³.'),
        { n: lk(3, [[2, DV], [1, DV]]), v: lk((a * a * h) / 3, [[a * a * h, DV]]) }, hR1F,
        { bild: umfuell(a, h), nachweis: [WERT(3, 'n'), PYR('V', { grund: 'quadrat', a, hK: h }, 'v')] }); },
    () => { const a = wahl([3, 6]), h = wahl([2, 4, 5, 7]), G = a * a;
      return luecken(Z('Berechne das Volumen der Pyramide.', `G = ${a} cm · ${a} cm = {{g}} cm²`, `V = G · ${h} cm : 3 = {{v}} cm³`), { g: lk(G, [[4 * a, SS]]), v: lk((G * h) / 3, [[G * h, DV]]) }, hR1F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [RG(`${a} · ${a} = {{g}}`, `{{g}} · ${h} : 3 = {{v}}`), PYR('V', { grund: 'quadrat', a, hK: h }, 'v')] }); },
    () => aw(Z('Welche Formel gilt für das Volumen einer Pyramide?'), [opt('V = G · h_K : 3', true), opt('V = G · h_K', false, DV), opt('V = G · h_s : 3', false, SV)], hR1F,
      { bild: pyrBild(quadrat(6), 4, 'cm', { zeige: ['hK', 'hs'] }), nachweis: [FREI('Drei Pyramiden füllen ein Prisma mit gleicher Grundfläche und Höhe.')] }),
    () => { const V = wahl([30, 45, 60, 72, 90]);
      return zl(Z(`Ein Prisma hat das Volumen ${V} cm³.`, 'Eine Pyramide hat dieselbe Grundfläche und dieselbe Höhe.', 'Wie groß ist ihr Volumen?'), V / 3, [[V, DV], [3 * V, PP], [V / 2, DV]], hR1F,
        { einheit: 'cm³', bild: umfuell(3, 4, 'cm', false), nachweis: [WERT(`${V} : 3`)] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 4));
      return zl(Z('Berechne das Volumen der Pyramide.'), (a * a * hK) / 3, [[a * a * hK, DV], [(a * a * hs) / 3, SV], [a * a * hs, DV]], hR1F,
        { einheit: 'cm³', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'] }), nachweis: [PYR('V', { grund: 'quadrat', a, hK })] }); },
    () => { const a = wahl([3, 6]), h = wahl([4, 5, 8]);
      return zl(Z(`Ein Turmdach ist eine quadratische Pyramide mit a = ${a} m und h_K = ${h} m.`, 'Wie groß ist der Raum unter dem Dach?'), (a * a * h) / 3, [[a * a * h, DV], [a * h, SS]], hR1F,
        { einheit: 'm³', bild: pyrBild(quadrat(a), h, 'm', { zeige: ['a', 'hK'] }), nachweis: [PYR('V', { grund: 'quadrat', a, hK: h })] }); },
  ]);
  const hR1G = H('G', 'V = G · h_K : 3. Rechteck: G = a · b. Nimm immer die Körperhöhe h_K, nie die Seitenhöhe h_s.',
    ['a = 6 cm, b = 4 cm, h_K = 5 cm: G = 24 cm², V = 24 · 5 : 3 = 40 cm³.', 'a = 1,5 cm, h_K = 4 cm: G = 2,25 cm², V = 2,25 · 4 : 3 = 3 cm³.'], 'Prüfe zuerst, welche Höhe die Körperhöhe ist.');
  S(R1, 'G', [
    () => { const a = wahl([4, 5, 6, 8]), b = wahl([3, 6]), h = wahl([4, 5, 7]);
      return zl(Z('Berechne das Volumen der rechteckigen Pyramide.'), (a * b * h) / 3, [[a * b * h, DV], [(a * a * h) / 3, SF]], hR1G,
        { einheit: 'cm³', bild: pyrBild(rechteckG(a, b), h, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('V', { grund: 'rechteck', a, b, hK: h })] }); },
    () => { const a = wahl([1.5, 2.5, 3.5]), h = wahl([3, 6, 12]), G = q4(a * a);
      return luecken(Z(`Eine quadratische Pyramide hat a = ${n2t(a)} cm und h_K = ${h} cm.`, 'G = {{g}} cm²', 'V = {{v}} cm³'), { g: lk(L1(G), [[4 * a, SS]]), v: lk(L1(q4((G * h) / 3)), [[q4(G * h), DV]]) }, hR1G,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [RG(`${n2t(a)} · ${n2t(a)} = {{g}}`, `{{g}} · ${h} : 3 = {{v}}`), PYR('V', { grund: 'quadrat', a, hK: h }, 'v')] }); },
    () => { const [a, hK, hs] = wahl(TRIPEL.filter(([x, y]) => (x * x * y) % 3 === 0));
      return zl(Z('Berechne das Volumen der Pyramide.'), (a * a * hK) / 3, [[(a * a * hs) / 3, SV], [a * a * hK, DV]], hR1G,
        { einheit: 'cm³', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hK', 'hs'] }), nachweis: [PYR('V', { grund: 'quadrat', a, hK })] }); },
    () => { const z = mische([[30, 4], [24, 5], [45, 2], [60, 3]]).slice(0, 3);
      return tabelle(Z('Prisma und Pyramide haben jeweils dieselbe Grundfläche und dieselbe Höhe.', 'Ergänze die Tabelle.'), ['G', 'h', 'V Prisma', 'V Pyramide'],
        z.map(([G, h], i) => [`${G} cm²`, `${h} cm`, i === 2 ? L('p') : `${G * h} cm³`, L('abc'[i])]),
        { a: lk((z[0][0] * z[0][1]) / 3, [[z[0][0] * z[0][1], DV]]), b: lk((z[1][0] * z[1][1]) / 3, [[z[1][0] * z[1][1], DV]]), p: lk(z[2][0] * z[2][1], [[(z[2][0] * z[2][1]) / 3, DV]]), c: lk((z[2][0] * z[2][1]) / 3, [[z[2][0] * z[2][1], DV]]) }, hR1G,
        { nachweis: z.map(([G, h], i) => WERT(`${G} · ${h} : 3`, 'abc'[i])).concat([WERT(`${z[2][0]} · ${z[2][1]}`, 'p')]) }); },
    () => { const a = wahl([3, 6, 9]), h = wahl([4, 5, 8]), kk = kind(), falsch = a * a * h;
      return urteil(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, `${kk} rechnet: V = ${a} · ${a} · ${h} = ${falsch} cm³`, 'Beurteile die Rechnung.'), falsch, falsch / 3, DV, [[3 * falsch, DV]], hR1G,
        { term: `${a} · ${a} · ${h} : 3` }, 'cm³'); },
    () => aw(Z('Ein Quader und eine Pyramide haben dieselbe Grundfläche und dasselbe Volumen.', 'Was gilt für die Höhen?'),
      [opt('Die Pyramide ist dreimal so hoch wie der Quader.', true), opt('Beide sind gleich hoch.', false, DV), opt('Der Quader ist dreimal so hoch wie die Pyramide.', false, PP)], hR1G,
      { nachweis: [FREI('G · h_Q = G · h_P : 3, also h_P = 3 · h_Q.')] }),
  ]);
  const hR1M = H('M', 'V = G · h_K : 3. Dreieck: G = a · h_g : 2. Ist nur h_s gegeben, rechne zuerst h_K mit dem Satz des Pythagoras. 1 dm³ = 1 l, 1 cm³ = 1 ml.', 'Kläre zuerst, welche Höhen gegeben sind.');
  S(R1, 'M', [
    () => { const a = wahl([4, 6, 8]), hg = r1((a * W3) / 2), h = wahl([6, 9, 12]);
      return zl(Z(`Eine dreieckige Pyramide hat als Grundfläche ein gleichseitiges Dreieck mit a = ${a} cm und h_g = ${n2t(hg)} cm.`, `Sie ist h_K = ${h} cm hoch.`, 'Berechne das Volumen.'), L1(q4((a * hg * h) / 6)),
        [[q4((a * hg * h) / 2), DV], [q4((a * hg * h) / 3), DG]], hR1M, { einheit: 'cm³', bild: pyrBild(dreieckG(a), h * 0.6, 'cm', { zeige: ['a'] }), nachweis: [PYR('V', { grund: 'dreieck', a, hg, hK: h })] }); },
    () => { const a = zz(4, 10), hs = zz(8, 14), hK = Math.sqrt(hs * hs - (a * a) / 4);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, 'Berechne das Volumen.', ENDE), (a * a * hK) / 3, [[(a * a * hs) / 3, SV], [a * a * hK, DV]], hR1M,
        { einheit: 'cm³', bild: pyrBild(quadrat(a), hK, 'cm', { zeige: ['a', 'hs'], werte: { hs } }), nachweis: [PYR('V', { grund: 'quadrat', a, hs })] }); },
    () => { const a = wahl([6, 9, 12]), h = wahl([10, 15, 20]);
      return zl(Z(`Ein Parfümflakon ist eine quadratische Glaspyramide mit innen a = ${a} cm und h_K = ${h} cm.`, 'Wie viele Liter passen hinein?'), L1(q4((a * a * h) / 3000)), [[(a * a * h) / 3, LI], [L1(q4((a * a * h) / 1000)), DV]], hR1M,
        { einheit: 'l', nachweis: [PYR('V', { grund: 'quadrat', a, hK: h }, null, { mal: 0.001 })] }); },
    () => { const liste = mische([['Eine Pyramide hat ein Drittel des Volumens eines Prismas mit gleicher Grundfläche und Höhe.', true], ['Für das Volumen braucht man die Seitenhöhe.', false, SV],
      ['Verdoppelt man die Körperhöhe, verdoppelt sich das Volumen.', true], ['Zwei Pyramiden mit gleicher Grundfläche haben immer gleiches Volumen.', false, SS]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hR1M, { nachweis: [FREI('V = G · h_K : 3.')] }); },
    () => { const a = wahl([2, 3, 4]), h = wahl([1.5, 3, 4.5]);
      return zl(Z(`Ein Pyramidenzelt hat eine quadratische Grundfläche mit a = ${a} m und ist ${n2t(h)} m hoch.`, 'Wie viel Luft ist darin?'), L1(q4((a * a * h) / 3)), [[L1(q4(a * a * h)), DV], [L1(q4(2 * a * h)), VO]], hR1M,
        { einheit: 'm³', nachweis: [PYR('V', { grund: 'quadrat', a, hK: h })] }); },
    () => { const [a, h] = wahl([[3, 6], [6, 9], [6, 12], [9, 12], [3, 12]]), VP = (a * a * h) / 3, VW = a ** 3;
      return aw(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, `Ein Würfel hat die Kante ${a} cm.`, 'Vergleiche die Volumen.'),
        [opt(`Pyramide ${VP} cm³, Würfel ${VW} cm³: ${VP > VW ? 'Die Pyramide' : VP < VW ? 'Der Würfel' : 'Keiner'} hat mehr.`, true), opt(`Pyramide ${a * a * h} cm³, Würfel ${VW} cm³: ${a * a * h > VW ? 'Die Pyramide' : 'Der Würfel'} hat mehr.`, false, DV),
          opt('Der Würfel hat immer das dreifache Volumen.', false, SS)], hR1M,
        { nachweis: [RG(`${a} · ${a} · ${h} : 3 = ${VP}`, `${a} · ${a} · ${a} = ${VW}`)] }); },
  ]);
  const hR1E = H('E', 'V = G · h_K : 3. Sechseck: G = 3 · √3 · a² : 2. Aus h_s: h_K² = h_s² − (Abstand Mitte–Kante)².');
  S(R1, 'E', [
    () => { const a = wahl([3, 4, 5]), h = wahl([7, 9, 10]);
      return zt(Z(`Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und h_K = ${h} cm.`, 'Berechne das Volumen.', RUNDE), (sechsG(a) * h) / 3, [[sechsG(a) * h, DV], [(6 * a * a * h) / 3, SS]], hR1E,
        { einheit: 'cm³', bild: pyrBild(sechseck(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [PYR('V', { grund: 'sechseck', a, hK: h })] }); },
    () => zl(Z('Die Cheopspyramide hatte eine quadratische Grundfläche mit a = 230 m und war 147 m hoch.', 'Wie groß war ihr Volumen?'), 2592100, [[7776300, DV], [230 * 230, SS]], hR1E,
      { einheit: 'm³', bild: pyrBild(quadrat(230), 147, 'm', { zeige: ['a', 'hK'] }), nachweis: [PYR('V', { grund: 'quadrat', a: 230, hK: 147 })] }),
    () => { const [a, b, hK, hA] = wahl(RECHT);
      return luecken(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und zur Kante a die Seitenhöhe ${hA} cm.`, 'h_K = {{h}} cm', 'V = {{v}} cm³'),
        { h: lk(hK, [[r1(Math.sqrt(hA * hA - (a * a) / 4)), SF], [hA - b / 2, KA]]), v: lk((a * b * hK) / 3, [[(a * b * hA) / 3, SV], [a * b * hK, DV]]) }, hR1E,
        { bild: pyrBild(rechteckG(a, b), hK, 'cm', { zeige: ['a', 'b', 'hs'] }), nachweis: [PYR('hK', { grund: 'rechteck', a, b, hsA: hA }, 'h'), PYR('V', { grund: 'rechteck', a, b, hK }, 'v')] }); },
    () => aw(Z('Warum hat eine Pyramide ein Drittel des Volumens eines Prismas mit gleicher Grundfläche und gleicher Höhe?'),
      [opt('Beim Umfüllen füllt der Inhalt von drei Pyramiden genau das Prisma.', true), opt('Weil eine Pyramide drei Ecken mehr hat.', false), opt('Weil die Seitenhöhe ein Drittel der Körperhöhe ist.', false, SV), opt('Weil eine Pyramide die halbe Grundfläche hat.', false, DV)], hR1E,
      { bild: umfuell(3, 4, 'cm', false), nachweis: [FREI('Der Umfüllversuch zeigt: dreimal die Pyramide füllt das Prisma.')] }),
    () => { const a = zz(4, 10), hs = zz(9, 15), hK = Math.sqrt(hs * hs - (a * a) / 4), kk = kind(), falsch = r1((a * a * hs) / 3);
      return TR(urteil(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_s = ${hs} cm.`, `${kk} rechnet: V = ${a}² · ${hs} : 3 = ${n2t(falsch)} cm³`, 'Beurteile die Rechnung.'), falsch, r1((a * a * hK) / 3), SV, [[r1(a * a * hK), DV]], hR1E,
        { term: `${a}² · √(${hs}² − ${n2t(a / 2)}²) : 3` }, 'cm³')); },
    () => { const liste = mische([['Verdoppelt man a, wird das Volumen viermal so groß.', true], ['Verdoppelt man a und h_K, wird das Volumen sechsmal so groß.', false, SS],
      ['Verdoppelt man h_K, verdoppelt sich das Volumen.', true], ['Halbiert man a, wird das Volumen halb so groß.', false, SS]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hR1E, { nachweis: [FREI('V = a² · h_K : 3: a geht quadratisch ein, h_K einfach; beide verdoppelt ergibt das Achtfache.')] }); },
  ]);

  // ================= R2: rückwärts und Vergleich mit dem Prisma =================
  const hR2F = H('F', 'V = G · h_K : 3. Rückwärts: h_K = 3 · V : G und G = 3 · V : h_K.',
    ['V = 20 cm³, G = 12 cm²: h_K = 3 · 20 : 12 = 5 cm.', 'V = 30 cm³, h_K = 9 cm: G = 3 · 30 : 9 = 10 cm².'], 'Nimm das Volumen zuerst mal 3.');
  S(R2, 'F', [
    () => { const G = wahl([6, 9, 12, 15]), h = wahl([2, 4, 5, 7]), V = (G * h) / 3;
      return luecken(Z(`Eine Pyramide hat V = ${V} cm³ und G = ${G} cm².`, `h_K = 3 · ${V} : ${G} = {{h}} cm`), { h: lk(h, [[V / G, DV]]) }, hR2F, { bild: pyrBild(rechteckG(4, 3), 5, 'cm', { zeige: ['hK'], frage: 'hK' }), nachweis: [RG(`3 · ${V} : ${G} = {{h}}`), PYR('hK-aus-V', { G, V }, 'h')] }); },
    () => { const V = wahl([30, 45, 60]);
      return aw(Z(`Ein Prisma hat V = ${V} cm³.`, 'Eine Pyramide hat dieselbe Grundfläche und Höhe.', 'Welches Volumen hat sie?'), [opt(`${V / 3} cm³`, true), opt(`${V} cm³`, false, DV), opt(`${3 * V} cm³`, false, PP)], hR2F,
        { bild: umfuell(3, 4, 'cm', false), nachweis: [WERT(`${V} : 3`)] }); },
    () => { const G = wahl([8, 10, 15, 20]), h = wahl([3, 6, 9]), V = (G * h) / 3;
      return luecken(Z(`Eine Pyramide hat V = ${V} cm³ und h_K = ${h} cm.`, `G = 3 · ${V} : ${h} = {{g}} cm²`), { g: lk(G, [[V / h, DV]]) }, hR2F, { bild: pyrBild(rechteckG(4, 3), h, 'cm', { zeige: ['hK'] }), nachweis: [RG(`3 · ${V} : ${h} = {{g}}`), PYR('G-aus-V', { hK: h, V }, 'g')] }); },
    () => aw(Z('Von einer Pyramide kennt man V und G.', 'Welche Rechnung ergibt h_K?'), [opt('h_K = 3 · V : G', true), opt('h_K = V : G', false, DV), opt('h_K = 3 · V · G', false, SS)], hR2F,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: ['hK'], frage: 'hK' }), nachweis: [FREI('V = G · h_K : 3 nach h_K umgestellt.')] }),
    () => { const a = wahl([3, 4, 6]), h = wahl([3, 6, 9]), V = (a * a * h) / 3;
      return zl(Z(`Eine quadratische Pyramide hat a = ${a} cm und V = ${V} cm³.`, 'Wie hoch ist sie?'), h, [[V / (a * a), DV], [(3 * V) / a, SS]], hR2F,
        { einheit: 'cm', bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], frage: 'hK' }), nachweis: [PYR('hK-aus-V', { grund: 'quadrat', a, V })] }); },
    () => { const G = wahl([10, 15, 20]), hq = wahl([2, 3, 4]), V = G * hq;
      return luecken(Z(`Ein Quader und eine Pyramide haben beide G = ${G} cm² und V = ${V} cm³.`, 'Der Quader ist {{q}} cm hoch.', 'Die Pyramide ist {{p}} cm hoch.'), { q: lk(hq, [[3 * hq, PP]]), p: lk(3 * hq, [[hq, DV]]) }, hR2F,
        { bild: bau([quaT(0, 0, 0, 5, G / 5, hq), pyrT(verschiebeG(rechteckG(5, G / 5), 8, 0), 0, 3 * hq)], [], 'cm', { namen: [{ p: [2.5, 0, -1.5], t: 'Quader' }, { p: [10.5, 0, -1.5], t: 'Pyramide' }] }), nachweis: [RG(`${V} : ${G} = {{q}}`, `3 · ${V} : ${G} = {{p}}`)] }); },
  ]);
  const hR2G = H('G', 'h_K = 3 · V : G. Quadrat: G = a², Rechteck: G = a · b. Gleiche Grundfläche und gleiches Volumen: Die Pyramide ist dreimal so hoch wie das Prisma.',
    ['V = 48 cm³, a = 4 cm: G = 16 cm², h_K = 3 · 48 : 16 = 9 cm.', 'V = 40 cm³, a = 6 cm, b = 5 cm: G = 30 cm², h_K = 4 cm.'], 'Rechne zuerst G aus.');
  S(R2, 'G', [
    () => { const G = wahl([2.5, 7.5, 12.5]), h = wahl([6, 12]), V = q4((G * h) / 3);
      return zl(Z(`Eine Pyramide hat V = ${n2t(V)} cm³ und G = ${n2t(G)} cm².`, 'Wie hoch ist sie?'), h, [[q4(V / G), DV]], hR2G, { einheit: 'cm', bild: pyrBild(rechteckG(4, 3), 5, 'cm', { zeige: ['hK'], frage: 'hK' }), nachweis: [PYR('hK-aus-V', { G, V })] }); },
    () => { const a = wahl([4, 5, 6]), b = wahl([2, 3]), h = wahl([3, 6, 9]), V = (a * b * h) / 3;
      return zl(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und V = ${V} cm³.`, 'Berechne die Körperhöhe.'), h, [[V / (a * b), DV], [(3 * V) / (a * a), SF]], hR2G,
        { einheit: 'cm', bild: pyrBild(rechteckG(a, b), h, 'cm', { zeige: ['a', 'b', 'hK'], frage: 'hK' }), nachweis: [PYR('hK-aus-V', { grund: 'rechteck', a, b, V })] }); },
    () => { const G = wahl([12, 16, 20]), hp = wahl([2, 4, 5]);
      return luecken(Z(`Ein Prisma ist ${hp} cm hoch und hat G = ${G} cm².`, 'Eine Pyramide mit derselben Grundfläche hat dasselbe Volumen.', 'V = {{v}} cm³', 'Die Pyramide ist {{h}} cm hoch.'),
        { v: lk(G * hp, [[(G * hp) / 3, DV]]), h: lk(3 * hp, [[hp, DV]]) }, hR2G, { nachweis: [RG(`${G} · ${hp} = {{v}}`, `3 · {{v}} : ${G} = {{h}}`)] }); },
    () => { const z = mische([[12, 5], [9, 4], [15, 2], [18, 6]]).slice(0, 3);
      return tabelle(Z('Ergänze die Tabelle für drei Pyramiden.'), ['G', 'h_K', 'V'], [[`${z[0][0]} cm²`, `${z[0][1]} cm`, L('a')], [`${z[1][0]} cm²`, L('b'), `${(z[1][0] * z[1][1]) / 3} cm³`], [L('c'), `${z[2][1]} cm`, `${(z[2][0] * z[2][1]) / 3} cm³`]],
        { a: lk((z[0][0] * z[0][1]) / 3, [[z[0][0] * z[0][1], DV]]), b: lk(z[1][1], [[z[1][1] / 3, DV]]), c: lk(z[2][0], [[z[2][0] / 3, DV]]) }, hR2G,
        { nachweis: [WERT(`${z[0][0]} · ${z[0][1]} : 3`, 'a'), WERT(z[1][1], 'b'), WERT(z[2][0], 'c')] }); },
    () => { const G = wahl([4, 5, 8]), h = wahl([3, 6, 9]), V = (G * h) / 3, kk = kind(), falsch = q4(V / G);
      return urteil(Z(`Eine Pyramide hat V = ${V} cm³ und G = ${G} cm².`, `${kk} rechnet: h_K = ${V} : ${G} = ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'), falsch, h, DV, [[3 * V * G, SS]], hR2G, { term: `3 · ${V} : ${G}`, bild: pyrBild(rechteckG(4, 3), 5, 'cm', { zeige: ['hK'], frage: 'hK' }) }, 'cm'); },
    () => aw(Z('Eine Pyramide ist doppelt so hoch wie ein Prisma mit derselben Grundfläche.', 'Vergleiche die Volumen.'),
      [opt('Die Pyramide hat zwei Drittel des Prismavolumens.', true), opt('Die Pyramide hat das doppelte Volumen.', false, DV), opt('Beide haben dasselbe Volumen.', false, SS)], hR2G,
      { nachweis: [FREI('G · 2h : 3 = 2/3 · G · h.')] }),
  ]);
  const hR2M = H('M', 'h_K = 3 · V : G, G = 3 · V : h_K. Quadrat: a = √G. 1 l ist 1 dm³ oder 1000 cm³.', 'Stelle die Formel zuerst um, dann rechne die Einheiten passend um.');
  S(R2, 'M', [
    () => { const h = zz(5, 15), V = zz(60, 400);
      return zt(Z(`Eine quadratische Pyramide ist h_K = ${h} cm hoch und hat V = ${V} cm³.`, 'Wie lang ist die Grundkante?', RUNDE), Math.sqrt((3 * V) / h), [[(3 * V) / h, PW], [Math.sqrt(V / h), DV]], hR2M,
        { einheit: 'cm', nachweis: [PYR('a-aus-V', { grund: 'quadrat', hK: h, V })] }); },
    () => { const G = wahl([100, 150, 200, 250]), l = wahl([1, 2, 3]);
      return zl(Z(`Ein Gefäß hat die Form einer Pyramide (Spitze nach unten) mit G = ${G} cm².`, `Es fasst ${l} Liter.`, 'Wie tief ist es?'), (3 * l * 1000) / G, [[(3 * l) / G, LI], [(l * 1000) / G, DV]], hR2M,
        { einheit: 'cm', nachweis: [PYR('hK-aus-V', { G, V: l * 1000 })] }); },
    () => { const a = wahl([4, 6, 8]), hg = r1((a * W3) / 2), h = wahl([6, 9]), V = q4((a * hg * h) / 6);
      return zl(Z(`Eine dreieckige Pyramide hat V = ${n2t(V)} cm³.`, `Ihre Grundfläche ist ein gleichseitiges Dreieck mit a = ${a} cm und h_g = ${n2t(hg)} cm.`, 'Wie hoch ist sie?'), h, [[q4((V * 2) / (a * hg)), DV], [q4((3 * V) / (a * hg)), DG]], hR2M,
        { einheit: 'cm', nachweis: [PYR('hK-aus-V', { grund: 'dreieck', a, hg, V })] }); },
    () => { const liste = mische([['Aus V und G erhält man h_K mit h_K = 3 · V : G.', true], ['Aus V und h_K erhält man a mit a = 3 · V : h_K.', false, PW], ['Aus V und h_K erhält man a mit a = √(3 · V : h_K).', true],
      ['Aus V und G erhält man h_K mit h_K = V : G.', false, DV]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hR2M, { nachweis: [FREI('V = a² · h_K : 3 nach h_K und a umgestellt.')] }); },
    () => { const a = wahl([3, 4, 5]), h = wahl([4, 6]);
      return zt(Z(`Ein Quader hat eine quadratische Grundfläche mit a = ${a} cm und ist ${h} cm hoch.`, 'Eine gleich hohe quadratische Pyramide hat dasselbe Volumen.', 'Wie lang ist ihre Grundkante?', RUNDE), a * W3, [[3 * a, PW], [a, DV]], hR2M,
        { einheit: 'cm', nachweis: [PYR('a-aus-V', { grund: 'quadrat', hK: h, V: a * a * h })] }); },
    () => { const V = wahl([12, 18, 24]), a = wahl([4, 6]);
      return zl(Z(`Sand wird zu einer Pyramide mit quadratischer Grundfläche aufgeschüttet: a = ${a} m.`, `Es sind ${V} m³ Sand.`, 'Wie hoch wird die Pyramide?'), L1(q4((3 * V) / (a * a))), [[L1(q4(V / (a * a))), DV], [L1(q4((3 * V) / a)), SS]], hR2M,
        { einheit: 'm', nachweis: [PYR('hK-aus-V', { grund: 'quadrat', a, V })] }); },
  ]);
  const hR2E = H('E', 'O = G + M, M = 2 · a · h_s, h_K² = h_s² − (a : 2)², V = G · h_K : 3. Umgestellt: h_K = 3 · V : a², a = √(3 · V : h_K).');
  S(R2, 'E', [
    () => { const [a, hK, hs] = wahl(TRIPEL.slice(0, 6)), O = a * a + 2 * a * hs;
      return luecken(Z(`Eine quadratische Pyramide hat O = ${O} cm² und G = ${a * a} cm².`, 'a = {{a}} cm', 'M = {{m}} cm²', 'h_s = {{s}} cm', 'h_K = {{h}} cm', 'V = {{v}} cm³'),
        { a: lk(a, [[a * a / 2, SS]]), m: lk(2 * a * hs, [[O, SS]]), s: lk(hs, [[2 * hs, DG]]), h: lk(hK, [[hs - a / 2, KA]]), v: lk(L1(q4((a * a * hK) / 3)), [[a * a * hK, DV], [L1(q4((a * a * hs) / 3)), SV]]) }, hR2E,
        { nachweis: [WERT(`√${a * a}`, 'a'), RG(`${O} − ${a * a} = {{m}}`, `{{m}} : (2 · {{a}}) = {{s}}`, '{{h}} · {{h}} + ({{a}} : 2) · ({{a}} : 2) = {{s}} · {{s}}', `${a * a} · {{h}} : 3 = {{v}}`), PYR('V', { grund: 'quadrat', a, hs }, 'v')] }); },
    () => { const h = zz(2, 6), V = zz(5, 40);
      return zt(Z(`Eine quadratische Pyramide ist ${h} m hoch und hat V = ${V} m³.`, 'Wie lang ist die Grundkante in Zentimetern?', RUNDE), 100 * Math.sqrt((3 * V) / h), [[Math.sqrt((3 * V) / h), EV], [100 * Math.sqrt(V / h), DV]], hR2E,
        { einheit: 'cm', nachweis: [PYR('a-aus-V', { grund: 'quadrat', hK: h, V }, null, { mal: 100 })] }); },
    () => wahl1(Z('Eine quadratische Pyramide hat die Grundkante a und das Volumen V.', 'Welcher Term gibt die Körperhöhe an?'), 'h_K = 3 · V : a²', [['h_K = V : (3 · a²)', DV], ['h_K = 3 · V : a', SS], ['h_K = V : a²', DV]], hR2E,
      { nachweis: [FREI('V = a² · h_K : 3 nach h_K umgestellt.')] }),
    () => aw(Z('Ein Würfel lässt sich in drei gleiche Pyramiden zerlegen. Jede hat eine Würfelfläche als Grundfläche und die Spitze in derselben Würfelecke.', 'Was folgt daraus?'),
      [opt('Jede Pyramide hat a² · a : 3 Volumen, passend zu V = G · h_K : 3.', true), opt('Jede Pyramide hat das Volumen a³.', false, DV), opt('Jede Pyramide hat das Volumen a² · a : 6.', false, SS), opt('Die Pyramiden sind verschieden groß.', false)], hR2E,
      { nachweis: [FREI('Drei gleiche Teile von a³: jeweils a³ : 3 = G · h_K : 3 mit G = a² und h_K = a.')] }),
    () => { const h = zz(4, 12), V = zz(50, 300), kk = kind(), falsch = r1((3 * V) / h);
      return TR(urteil(Z(`Eine quadratische Pyramide hat h_K = ${h} cm und V = ${V} cm³.`, `${kk} rechnet für die Grundkante: a = 3 · ${V} : ${h} ≈ ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'), falsch, r1(Math.sqrt((3 * V) / h)), PW, [[r1(Math.sqrt(V / h)), DV]], hR2E,
        { term: `√(3 · ${V} : ${h})` }, 'cm')); },
    () => { const a = wahl([2, 3, 4, 5]);
      return aw(Z(`Eine quadratische Pyramide und ein Würfel mit der Kante ${a} cm haben dieselbe Grundfläche und dasselbe Volumen.`, 'Wie hoch ist die Pyramide?'),
        [opt(`${3 * a} cm`, true), opt(`${a} cm`, false, DV), opt(`${n2t(r1(a / 3))} cm`, false, PP), opt(`${a * a * a} cm`, false, SS)], hR2E, { nachweis: [WERT(`3 · ${a} · ${a} · ${a} : (${a} · ${a})`)] }); },
  ]);
}
