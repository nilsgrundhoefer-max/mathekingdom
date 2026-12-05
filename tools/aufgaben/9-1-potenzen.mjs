// Aufgaben zu 9.1.1 „Potenzen“ (P1, P2) und 9.1.2 „Zehnerpotenzen“ (Z1, Z2) nach ADR 0078.
// P1: Produkte gleicher Faktoren als Potenz, Potenzen berechnen. P2: vergleichen, Vorzeichen und Klammern.
// Z1: große Zahlen, wissenschaftliche Schreibweise. Z2: kleine Zahlen, negative Hochzahlen bei 10, Vorsätze; technische Schreibweise ab M.
// Potenzgesetze sind kein Lernziel. Ab M gibt es nur 10³ · 10⁴ = 10⁷ (Hochzahlen addieren bei gleicher Basis 10).
// Die Zehnerpotenz-Eingabe hat zwei Felder: „{{a}} · 10{{hoch}}“. Die Hochzahl-Lücke steht hochgestellt.

import { S, H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, dz, pt, hoch, fz, WERT, RG, FORM, PAARE, MINUS } from './9-1-gemeinsam.mjs';

const P1 = '9.1.1-P1', P2 = '9.1.1-P2', Z1 = '9.1.2-Z1', Z2 = '9.1.2-Z2';
const EXTREM = (was) => [{ art: 'extrem', was }];
const GLEICHWERTIG = (t) => [{ art: 'gleichwertig', term: String(t) }];
// Zahl mit Komma aus Ziffern: m = 32, k = 1 heißt 3,2.
const mz = (m) => dz(m[0], m[1]);
// Wissenschaftliche Schreibweise einer ganzen Zahl n: [Vorzahl als Text, Hochzahl].
function wiss(n) { const s = String(n).replace(/0+$/, ''), e = String(n).length - 1; return [s.length > 1 ? `${s[0]},${s.slice(1)}` : s, e]; }

export function potenzen9() {
  // ================= P1: Potenzen schreiben und berechnen =================
  const hF = H('F', 'Eine Potenz ist eine kurze Malaufgabe mit gleichen Faktoren. Die Hochzahl sagt, wie oft der Faktor vorkommt.',
    ['2 · 2 · 2 = 2³ = 8. Die 2 kommt dreimal vor.', '10 · 10 = 10² = 100. Die 10 kommt zweimal vor.'],
    'Schau ins Bild. Zähle, wie oft du malnehmen musst. Rechne dann Schritt für Schritt.');
  S(P1, 'F', [
    () => { const n = zz(3, 9);
      return luecken(Z('Zähle die Kästchen im Quadrat.', `Ergänze: ${n} · ${n} = ${n}² = {{a}}`), { a: lk(n * n, [[2 * n, 'potenz-mal-exponent']]) }, hF, { bild: B.quadrat(n), nachweis: RG(`${n} · ${n} = {{a}}`) }); },
    () => { const n = zz(2, 5);
      return luecken(Z('Der große Würfel besteht aus kleinen Würfeln.', `Ergänze: ${n} · ${n} · ${n} = ${n}³ = {{a}}`), { a: lk(n ** 3, [[3 * n, 'potenz-mal-exponent']]) }, hF, { bild: B.wuerfel9(n), nachweis: RG(`${n}³ = {{a}}`) }); },
    () => { const k = zz(3, 5), aus = Array(k).fill(2).join(' · ');
      return luecken(Z('Die Punkte verdoppeln sich bei jeder Stufe.', `Ergänze: ${aus} = 2{{hoch}} = {{a}}`), { hoch: lk(k, [[2 ** k, 'potenz-vertauscht']]), a: lk(2 ** k, [[2 * k, 'potenz-mal-exponent']]) }, hF, { bild: B.potenzreihe(2, k), nachweis: RG(`${aus} = 2{{hoch}}`, `2{{hoch}} = {{a}}`) }); },
    () => { const n = zz(3, 8);
      return wahl1('Kreuze die Potenz zum Bild an.', `${n}²`, [[`2${hoch(n)}`, 'potenz-vertauscht'], [`${n}³`, null]], hF, { bild: B.quadrat(n), nachweis: WERT(n * n) }); },
    () => { const k = zz(3, 6), aus = Array(k).fill(10).join(' · ');
      return luecken(Z(`Ergänze: ${aus} = 10{{hoch}}`, 'Ergänze die Zahl: 10{{hoch2}} = {{a}}'), { hoch: lk(k, [[k + 1, 'potenz-nullen']]), hoch2: lk(k, [[k + 1, 'potenz-nullen']]), a: lk(10 ** k, [[10 * k, 'potenz-mal-exponent'], [10 ** (k + 1), 'potenz-nullen']]) }, hF, { bild: B.zahlTafel(10 ** k), nachweis: RG(`${aus} = 10{{hoch}}`, '10{{hoch2}} = {{a}}') }); },
    () => { const n = zz(4, 9);
      return luecken(Z(`Eine Patchworkdecke hat ${n} Reihen.`, `In jeder Reihe sind ${n} Stoffquadrate.`, `Berechne die Anzahl der Stoffquadrate: ${n}² = {{a}}`), { a: lk(n * n, [[2 * n, 'potenz-mal-exponent']]) }, hF, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: `${n} Quadrate`, links: `${n} Reihen` }), nachweis: RG(`${n}² = {{a}}`) }); },
  ]);
  const hG = H('G', 'Bei einer Potenz nimmst du die Basis so oft mit sich selbst mal, wie der Exponent sagt.',
    ['3⁴ = 3 · 3 · 3 · 3 = 81.', '5³ = 5 · 5 · 5 = 125.'], 'Schreibe die Potenz als Malaufgabe aus. Rechne dann von links nach rechts.');
  S(P1, 'G', [
    () => { const [b, e] = wahl([[2, 6], [2, 7], [3, 4], [3, 5], [4, 4], [5, 4], [6, 3], [7, 3]]);
      return zl(`Berechne ${b}${hoch(e)}.`, b ** e, [[b * e, 'potenz-mal-exponent'], [e ** b, 'potenz-vertauscht']], hG, { nachweis: WERT(`${b}${hoch(e)}`) }); },
    () => { const b = zz(2, 3), e = zz(4, 5), aus = Array(e).fill(b).join(' · ');
      return luecken(Z('Schreibe als Potenz.', `${aus} = {{b}}{{hoch}}`), { b: lk(b, [[e, 'potenz-vertauscht']]), hoch: lk(e, [[b, 'potenz-vertauscht'], [b * e, 'potenz-mal-exponent']]) }, hG, { bild: B.potenzreihe(b, b === 2 ? e : 3), nachweis: RG(`${aus} = {{b}}{{hoch}}`) }); },
    () => { const n = zz(3, 9);
      return zl(Z(`Eine Kiste hat die Form eines Würfels mit der Kante ${n} dm.`, 'Berechne das Volumen der Kiste in dm³.'), n ** 3, [[3 * n, 'potenz-mal-exponent'], [6 * n * n, 'volumen-oberflaeche-verwechselt']], hG, { einheit: 'dm³', bild: B.wuerfel9(0, `${n} dm`, 'V = ?'), nachweis: WERT(`${n}³`) }); },
    () => { const n = zz(11, 20);
      return zl(`Berechne ${n}².`, n * n, [[2 * n, 'potenz-mal-exponent']], hG, { bild: B.quadrattafel(n - 5 < 11 ? 11 : n - 5, n - 5 < 11 ? 16 : n, { offen: [n] }), nachweis: WERT(`${n}²`) }); },
    () => { const [a, b] = wahl([[2, 5], [3, 4], [2, 6], [3, 5], [2, 4], [4, 3]]), x = `${a}${hoch(b)}`, y = `${b}${hoch(a)}`;
      return aussagen(Z(`Vergleiche ${x} und ${y}.`, 'Kreuze die richtige Aussage an.'), [[`${x} > ${y}`, a ** b > b ** a], [`${x} < ${y}`, a ** b < b ** a, 'potenz-vertauscht'], [`${x} = ${y}`, a ** b === b ** a, 'potenz-vertauscht']], hG, { bild: B.potenzreihe(2, Math.min(5, Math.max(a, b))) }); },
    () => { const n = zz(3, 6), k = kind(), falsch = 3 * n;
      return urteil(rechnet(k, `${n}³ = ${falsch}`), `${n}³`, falsch, n ** 3, false, 'potenz-mal-exponent', [[n * n, null], [3 ** n, 'potenz-vertauscht']], hG, { bild: B.wuerfel9(n) }); },
  ]);
  const hM = H('M', 'Bei einer Potenz mit Dezimalzahl oder Bruch nimmst du die Basis so oft mal, wie der Exponent sagt. Beim Bruch potenzierst du Zähler und Nenner.',
    'Schreibe die Potenz als Produkt aus. Zähle am Ende die Stellen nach dem Komma.');
  S(P1, 'M', [
    () => { const [m, e] = wahl([[[2, 1], 3], [[3, 1], 3], [[12, 1], 2], [[5, 1], 3], [[15, 1], 2], [[4, 1], 3]]), b = mz(m), wert = m[0] ** e;
      return zl(`Berechne ${b}${hoch(e)}.`, dz(wert, e), [[dz(m[0] * e, 1), 'potenz-mal-exponent'], [dz(wert, e - 1), 'mal-komma-wie-plus']], hM, { nachweis: WERT(`${b}${hoch(e)}`) }); },
    () => { const [z, n] = wahl([[2, 3], [3, 4], [2, 5], [3, 5], [1, 4]]);
      return luecken(`Berechne: (${z}⁄${n})³ = {{z}}⁄{{n}}`, { z: lk(z ** 3, [[3 * z, 'potenz-mal-exponent']]), n: lk(n ** 3) }, hM, { nachweis: RG(`(${z}⁄${n})³ = {{z}}⁄{{n}}`) }); },
    () => { const [b, e] = wahl([[2, 7], [2, 9], [3, 5], [5, 4], [4, 5], [2, 10]]);
      return luecken(`Ergänze die Hochzahl: ${b}{{hoch}} = ${fz(b ** e)}`, { hoch: lk(e, [[b ** e / b, 'potenz-mal-exponent']]) }, hM, { nachweis: RG(`${b}{{hoch}} = ${fz(b ** e)}`) }); },
    () => { const [m, e] = wahl([[[5, 1], 4], [[2, 1], 4], [[3, 1], 4], [[1, 1], 5]]), b = mz(m), aus = Array(e).fill(b).join(' · ');
      return luecken(Z('Schreibe als Potenz und berechne.', `${aus} = ${b}{{hoch}} = {{a}}`), { hoch: lk(e), a: lk(dz(m[0] ** e, e), [[dz(m[0] * e, 1), 'potenz-mal-exponent']]) }, hM, { nachweis: RG(`${aus} = ${b}{{hoch}}`, `${b}{{hoch}} = {{a}}`) }); },
    () => { const s = zz(8, 12);
      return luecken(Z('In einer Nährlösung verdoppelt sich die Zahl der Bakterien jede Stunde.', `Am Anfang ist es 1 Bakterium. Berechne die Anzahl nach ${s} Stunden.`, `2{{hoch}} = {{a}}`), { hoch: lk(s), a: lk(2 ** s, [[2 * s, 'potenz-mal-exponent']]) }, hM, { nachweis: RG(`2{{hoch}} = {{a}}`, `2${hoch(s)} = {{a}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['2⁴ = 4²', true], ['2³ = 3²', false, 'potenz-vertauscht'], ['0,5² < 0,5', true], ['1¹⁰ = 10', false, 'potenz-mal-exponent'], ['0,1³ = 0,001', true], ['0,2² = 0,4', false, 'potenz-mal-exponent']]).slice(0, 5), hM),
  ]);
  const hE = H('E', 'Eine Potenz ist ein Produkt aus gleichen Faktoren. Setze Zahlen für Variablen in Klammern ein und rechne die Potenz vor dem Malnehmen.');
  S(P1, 'E', [
    () => { const x = zz(2, 4), a = zz(2, 5);
      return zl(`Berechne ${a}x³ für x = ${x}.`, a * x ** 3, [[(a * x) ** 3, 'klammer-ignoriert'], [a * 3 * x, 'potenz-mal-exponent']], hE, { nachweis: WERT(`${a} · ${x}³`) }); },
    () => { const [m, e] = wahl([[[2, 1], 3], [[3, 1], 3], [[5, 1], 3], [[1, 1], 5]]), b = `(${MINUS}${mz(m)})`;
      return zl(`Berechne ${b}${hoch(e)}.`, dz(-(m[0] ** e), e), [[dz(m[0] ** e, e), 'potenz-vorzeichen'], [dz(-m[0] * e, 1), 'potenz-mal-exponent']], hE, { nachweis: WERT(`${b}${hoch(e)}`) }); },
    () => { const [x, neg] = wahl([[7, false], [5, true], [9, false], [4, true], [6, false]]), v = neg ? -(x ** 3) : x ** 3;
      return zl(`Bestimme die Zahl x mit x³ = ${zt(v)}.`, neg ? -x : x, [[neg ? x : -x, 'potenz-vorzeichen'], [Math.round(v / 3), 'kubikwurzel-geteilt']], hE, { nachweis: RG(`(${zt(neg ? -x : x)})³ = ${zt(v)}`), kompetenz: ['probleme-loesen'] }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['(−1)¹⁰⁰ = 1', true], ['(−1)⁹⁹ = 1', false, 'potenz-vorzeichen'], ['2¹⁰ > 10³', true], ['(1⁄2)³ = 1⁄6', false, 'potenz-mal-exponent'], ['0,1⁴ = 0,0001', true], ['3⁴ = 4³', false, 'potenz-vertauscht']]), hE),
    () => { const s = zz(4, 6);
      return luecken(Z('Ein Quadrat aus Stoff wird in 4 gleiche Quadrate geschnitten.', 'Jedes neue Quadrat wird wieder in 4 Quadrate geschnitten.', `Berechne die Anzahl der Quadrate nach ${s} Schritten.`, '4{{hoch}} = {{a}}'), { hoch: lk(s), a: lk(4 ** s, [[4 * s, 'potenz-mal-exponent'], [s ** 4, 'potenz-vertauscht']]) }, hE, { nachweis: RG(`4{{hoch}} = {{a}}`, `4${hoch(s)} = {{a}}`) }); },
    () => { const [a, b] = wahl([[3, 4], [2, 5], [5, 2], [2, 3]]), k = kind();
      return urteil(Z(`${k} behauptet: ${a}${hoch(b)} = ${b}${hoch(a)}.`, 'Beurteile die Behauptung.'), `${a}${hoch(b)}`, `${b}${hoch(a)}`, a ** b, false, 'potenz-vertauscht', [[b ** a, 'potenz-vertauscht'], [a * b, 'potenz-mal-exponent']], hE); },
  ]);

  // ================= P2: vergleichen, Vorzeichen und Klammern =================
  const h2F = H('F', 'Was in der Klammer steht, rechnest du zuerst. Ohne Klammer gehört die Hochzahl nur zur Zahl davor.',
    ['(2 · 4)² = 8² = 64. Erst die Klammer.', '2 · 4² = 2 · 16 = 32. Erst die Potenz.', '(3 · 5)² = 15² = 225. Erst die Klammer.'], 'Schau ins Bild. Zähle die Kästchen. Rechne dann die Potenz aus.');
  S(P2, 'F', [
    () => { const [a, b] = wahl([[3, 4], [4, 5], [5, 6], [3, 5], [2, 4]]);
      return aussagen(Z(`Quadrat A hat ${a}² Kästchen.`, `Quadrat B hat ${b}² Kästchen.`, 'Kreuze die richtige Aussage an.'), [[`${a}² < ${b}²`, true], [`${a}² > ${b}²`, false, 'potenz-mal-exponent'], [`${a}² = ${b}²`, false, null]], h2F, { bild: B.rechtecke({ b: a, h: a, raster: true, name: 'A' }, { b, h: b, raster: true, name: 'B' }) }); },
    () => { const a = 2, b = zz(3, 4);
      return luecken(Z(`Im Bild links sind ${a} Quadrate mit ${b}² Kästchen.`, `Ergänze: ${a} · ${b}² = ${a} · {{a}} = {{b}}`), { a: lk(b * b, [[2 * b, 'potenz-mal-exponent']]), b: lk(a * b * b, [[(a * b) ** 2, 'klammer-ignoriert']]) }, h2F, { bild: B.rechtecke({ b, h: b, raster: true, name: 'A' }, { b, h: b, raster: true, name: 'B' }), nachweis: RG(`${b}² = {{a}}`, `${a} · ${b}² = {{b}}`) }); },
    () => { const a = 2, b = zz(2, 4);
      return luecken(Z(`Das Quadrat hat die Seite ${a} · ${b}.`, `Ergänze: (${a} · ${b})² = ${a * b}² = {{a}}`), { a: lk((a * b) ** 2, [[a * b * b, 'klammer-ignoriert'], [2 * a * b, 'potenz-mal-exponent']]) }, h2F, { bild: B.rechtecke({ b: a * b, h: a * b, raster: true, oben: `${a} · ${b}` }), nachweis: RG(`(${a} · ${b})² = {{a}}`) }); },
    () => { const k = zz(4, 5);
      return luecken(Z('Die Punkte verdoppeln sich bei jeder Stufe.', `Ergänze die letzte Stufe: 2${hoch(k)} = {{a}}`), { a: lk(2 ** k, [[2 * k, 'potenz-mal-exponent'], [k * k, 'potenz-vertauscht']]) }, h2F, { bild: B.potenzreihe(2, k, [k]), nachweis: RG(`2${hoch(k)} = {{a}}`) }); },
    () => aussagen(Z('Links sind 4² Kästchen.', 'Rechts sind 2⁴ Kästchen.', 'Kreuze die richtige Aussage an.'), [['4² = 2⁴', true], ['4² > 2⁴', false, 'potenz-vertauscht'], ['4² < 2⁴', false, 'potenz-vertauscht']], h2F, { bild: B.rechtecke({ b: 4, h: 4, raster: true, name: '4²' }, { b: 8, h: 2, raster: true, name: '2⁴' }) }),
    () => { const z = mische([[3, 2], [2, 3], [1, 5], [2, 2]]).slice(0, 3), t = z.map(([b, e]) => `${b}${hoch(e)}`), werte = z.map(([b, e]) => b ** e), max = Math.max(...werte);
      if (werte.filter((x) => x === max).length > 1) return null;
      return wahl1(Z(`Vergleiche ${t.join(', ')}.`, 'Kreuze die größte Zahl an.'), t[werte.indexOf(max)], t.filter((_, i) => werte[i] !== max).map((x) => [x, 'potenz-mal-exponent']), h2F, { bild: B.quadrattafel(1, 5), nachweis: EXTREM('groesste') }); },
  ]);
  const h2G = H('G', 'Mit Klammer wird das Minus mitgenommen: (−3)² = 9. Ohne Klammer gehört die Hochzahl nur zur Zahl: −3² = −9.',
    ['(−2)² = (−2) · (−2) = 4.', '−5² = −(5 · 5) = −25.'], 'Prüfe zuerst: Steht das Minus in der Klammer? Rechne dann die Potenz aus und setze das Vorzeichen.');
  S(P2, 'G', [
    () => { const n = zz(3, 9);
      return zl(`Berechne (−${n})².`, n * n, [[-(n * n), 'potenz-klammer-uebersehen'], [-2 * n, 'potenz-mal-exponent']], h2G, { bild: B.rechtecke({ b: n, h: n, raster: n <= 6, innen: `${n} · ${n}` }), nachweis: WERT(`(−${n})²`) }); },
    () => { const n = zz(3, 9);
      return zl(`Berechne −${n}².`, -(n * n), [[n * n, 'potenz-minus-ohne-klammer'], [-2 * n, 'potenz-mal-exponent']], h2G, { bild: B.rechtecke({ b: n, h: n, raster: n <= 6, innen: `${n} · ${n}` }), nachweis: WERT(`−${n}²`) }); },
    () => { const n = zz(2, 5);
      return zl(`Berechne (−${n})³.`, -(n ** 3), [[n ** 3, 'potenz-vorzeichen'], [-3 * n, 'potenz-mal-exponent']], h2G, { bild: B.wuerfel9(n), nachweis: WERT(`(−${n})³`) }); },
    () => { const a = zz(2, 3), b = zz(3, 5);
      return aussagen('Kreuze alle richtigen Aussagen an.', [[`${a} · ${b}² = ${a * b * b}`, true], [`(${a} · ${b})² = ${(a * b) ** 2}`, true], [`(${a} · ${b})² = ${a} · ${b}²`, false, 'klammer-ignoriert'], [`${a} · ${b}² = ${(a * b) ** 2}`, false, 'klammer-ignoriert']], h2G); },
    () => { const n = zz(3, 5);
      return luecken(Z(`In einer Kiste liegen ${n} Schachteln.`, `In jeder Schachtel sind ${n} Beutel.`, `In jedem Beutel sind ${n} Murmeln.`, `Berechne die Anzahl der Murmeln: ${n}{{hoch}} = {{a}}`), { hoch: lk(3, [[n, 'potenz-vertauscht']]), a: lk(n ** 3, [[3 * n, 'potenz-mal-exponent']]) }, h2G, { nachweis: RG(`${Array(3).fill(n).join(' · ')} = ${n}{{hoch}}`, `${n}{{hoch}} = {{a}}`) }); },
    () => { const n = zz(3, 7), k = kind();
      return urteil(rechnet(k, `−${n}² = ${n * n}`), `−${n}²`, n * n, zt(-(n * n)), false, 'potenz-minus-ohne-klammer', [[zt(-2 * n), 'potenz-mal-exponent'], [2 * n, 'potenz-mal-exponent']], h2G); },
  ]);
  const h2M = H('M', 'Eine negative Basis mit gerader Hochzahl gibt ein positives Ergebnis, mit ungerader Hochzahl ein negatives. Ohne Klammer gehört das Minus nicht zur Basis.',
    'Bestimme zuerst das Vorzeichen. Rechne dann den Betrag der Potenz aus.');
  S(P2, 'M', [
    () => { const [m, e] = wahl([[[5, 1], 2], [[3, 1], 2], [[12, 1], 2], [[2, 1], 4]]), b = mz(m);
      return zl(`Berechne (−${b})${hoch(e)}.`, dz(m[0] ** e, e), [[dz(-(m[0] ** e), e), 'potenz-klammer-uebersehen'], [dz(-m[0] * e, 1), 'potenz-mal-exponent']], h2M, { nachweis: WERT(`(−${b})${hoch(e)}`) }); },
    () => { const b = zz(2, 3), t = [`(−${b})⁴`, `−${b}⁴`, `(−${b})³`, `${b}³`], werte = [b ** 4, -(b ** 4), -(b ** 3), b ** 3];
      return wahl1(Z(`Vergleiche ${t.join(', ')}.`, 'Kreuze die größte Zahl an.'), t[0], [[t[1], 'potenz-vorzeichen'], [t[2], 'potenz-vorzeichen'], [t[3], null]], h2M, { nachweis: EXTREM('groesste')}); },
    () => { const [m, e] = wahl([[[2, 1], 3], [[1, 1], 3], [[3, 1], 3], [[5, 1], 3]]), b = mz(m);
      return zl(`Berechne (−${b})${hoch(e)}.`, dz(-(m[0] ** e), e), [[dz(m[0] ** e, e), 'potenz-vorzeichen'], [dz(-m[0] * e, 1), 'potenz-mal-exponent']], h2M, { nachweis: WERT(`(−${b})${hoch(e)}`) }); },
    () => { const n = zz(2, 4);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`−${n}² = (−${n})²`, false, 'potenz-vorzeichen'], [`(−${n})³ = −${n}³`, true], [`(−1)⁴ = 1`, true], [`−1⁴ = 1`, false, 'potenz-minus-ohne-klammer']]), h2M); },
    () => { const h = wahl([8, 16, 32]), s = zz(2, 3);
      return zl(Z(`Ein Ball fällt aus ${h} m Höhe.`, 'Nach jedem Aufprall springt er halb so hoch wie vorher.', `Berechne die Höhe nach dem ${s}. Aufprall: ${h} · 0,5${hoch(s)}`), h / 2 ** s, [[h / 2, null], [h - s, null]], h2M, { einheit: 'm', nachweis: WERT(`${h} · 0,5${hoch(s)}`) }); },
    () => { const n = zz(2, 3), e = wahl([4, 6]), k = kind();
      return urteil(rechnet(k, `(−${n})${hoch(e)} = −${n ** e}`), `(−${n})${hoch(e)}`, `−${n ** e}`, n ** e, false, 'potenz-klammer-uebersehen', [[zt(-n * e), 'potenz-mal-exponent']], h2M); },
  ]);
  const h2E = H('E', 'Achte auf Klammern: −a² ist −(a · a), (−a)² ist (−a) · (−a). Eine gerade Hochzahl macht jede Basis außer 0 positiv.');
  S(P2, 'E', [
    () => zl('Berechne (−1)²⁰²⁶ + (−1)²⁰²⁵ + (−1)².', 1, [[3, 'potenz-vorzeichen'], [-1, 'potenz-vorzeichen']], h2E, { nachweis: WERT('(−1)²⁰²⁶ + (−1)²⁰²⁵ + (−1)²') }),
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['(2⁄3)² < 2⁄3', true], ['(3⁄2)² < 3⁄2', false, 'mal-macht-groesser'], ['0,9² < 0,9', true], ['(1⁄2)² = 1⁄4', true], ['1,1² < 1,1', false, 'mal-macht-groesser']]), h2E),
    () => { const a = zz(2, 5);
      return luecken(Z(`Setze a = −${a} ein.`, '−a² = {{a}}', '(−a)² = {{b}}', 'a³ = {{c}}'), { a: lk(-(a * a), [[a * a, 'potenz-minus-ohne-klammer']]), b: lk(a * a, [[-(a * a), 'potenz-klammer-uebersehen']]), c: lk(-(a ** 3), [[a ** 3, 'potenz-vorzeichen']]) }, h2E, { nachweis: RG(`−(−${a})² = {{a}}`, `(−(−${a}))² = {{b}}`, `(−${a})³ = {{c}}`) }); },
    () => aussagen(Z('Die Variable a steht für eine Zahl, die nicht 0 ist.', 'Kreuze alle Aussagen an, die für jede solche Zahl stimmen.'), [['a² > 0', true], ['−a² < 0', true], ['a³ > 0', false, 'potenz-vorzeichen'], ['(−a)² = a²', true], ['(−a)³ = a³', false, 'potenz-vorzeichen']], h2E, { kompetenz: ['argumentieren'] }),
    () => { const n = zz(4, 6);
      return zl(Z('Lena erzählt ein Geheimnis an 3 Personen weiter.', 'Jede dieser Personen erzählt es an 3 neue Personen.', `Berechne, wie viele Personen es in der ${n}. Runde neu hören.`), 3 ** n, [[3 * n, 'potenz-mal-exponent'], [n ** 3, 'potenz-vertauscht']], h2E, { nachweis: WERT(`3${hoch(n)}`) }); },
    () => { const t = mische([['−2⁴', -16], ['(−2)³', -8], ['−(−3)²', -9], ['(−1)⁹⁹', -1]]), min = Math.min(...t.map((x) => x[1]));
      return wahl1(Z(`Vergleiche ${t.map((x) => x[0]).join(', ')}.`, 'Kreuze die kleinste Zahl an.'), t.find((x) => x[1] === min)[0], t.filter((x) => x[1] !== min).map((x) => [x[0], 'potenz-vorzeichen']), h2E, { nachweis: EXTREM('kleinste') }); },
  ]);

  // ================= Z1: große Zahlen =================
  const hZF = H('F', 'Bei 10 hoch einer Zahl schreibst du eine 1 und so viele Nullen, wie die Hochzahl sagt.',
    ['10³ = 1000. Das sind 3 Nullen.', '10² = 100. Das sind 2 Nullen.'], 'Schau in die Stellenwerttafel. Zähle die Nullen hinter der ersten Ziffer.');
  S(Z1, 'F', [
    () => { const k = zz(4, 6);
      return luecken(`Ergänze: 10${hoch(k)} = {{a}}`, { a: lk(10 ** k, [[10 * k, 'potenz-mal-exponent'], [10 ** (k + 1), 'potenz-nullen']]) }, hZF, { bild: B.zahlTafel(10 ** k), nachweis: RG(`10${hoch(k)} = {{a}}`) }); },
    () => { const k = zz(4, 6);
      return luecken(`Schreibe als Zehnerpotenz: ${fz(10 ** k)} = 10{{hoch}}`, { hoch: lk(k, [[k + 1, 'potenz-nullen'], [k - 1, 'potenz-nullen']]) }, hZF, { bild: B.zahlTafel(10 ** k), nachweis: RG(`${fz(10 ** k)} = 10{{hoch}}`) }); },
    () => { const m = zz(2, 9), k = zz(3, 4);
      return luecken(`Ergänze: ${m} · 10${hoch(k)} = ${m} · {{a}} = {{b}}`, { a: lk(10 ** k, [[10 * k, 'potenz-mal-exponent']]), b: lk(m * 10 ** k, [[m * 10 ** (k - 1), 'potenz-nullen'], [m * 10 ** (k + 1), 'potenz-nullen']]) }, hZF, { bild: B.zahlTafel(m * 10 ** k), nachweis: RG(`10${hoch(k)} = {{a}}`, `${m} · 10${hoch(k)} = {{b}}`) }); },
    () => { const m = zz(2, 9), k = zz(3, 5);
      return wahl1(`Kreuze die Zahl zu ${m} · 10${hoch(k)} an.`, fz(m * 10 ** k), [[fz(m * 10 ** (k - 1)), 'potenz-nullen'], [fz(m * 10 ** (k + 1)), 'potenz-nullen']], hZF, { bild: B.zahlTafel(m * 10 ** k), nachweis: WERT(`${m} · 10${hoch(k)}`) }); },
    () => { const m = wahl([2, 3, 4, 5, 6, 8]), n = m * 10000;
      return luecken(Z(`Ein Stadion hat ${fz(n)} Plätze.`, `Ergänze: ${fz(n)} = ${m} · 10{{hoch}}`), { hoch: lk(4, [[5, 'potenz-nullen'], [3, 'potenz-nullen']]) }, hZF, { bild: B.zahlTafel(n), nachweis: RG(`${fz(n)} = ${m} · 10{{hoch}}`) }); },
    () => { const ks = mische([2, 3, 4, 5, 6]).slice(0, 3);
      return zuordnen('Ordne jeder Zehnerpotenz die Zahl zu.', ks.map((k) => [`10${hoch(k)}`, fz(10 ** k)]), hZF, { bild: B.zahlTafel(10 ** Math.max(...ks)), nachweis: PAARE }); },
  ]);
  const hZG = H('G', 'Wissenschaftliche Schreibweise: eine Zahl von 1 bis unter 10 mal eine Zehnerpotenz. Die Hochzahl zählt, um wie viele Stellen das Komma wandert.',
    ['48 000 = 4,8 · 10⁴. Das Komma wandert 4 Stellen.', '6 100 000 = 6,1 · 10⁶. Das Komma wandert 6 Stellen.'], 'Setze das Komma hinter die erste Ziffer. Zähle die Stellen bis zum Ende der Zahl.');
  S(Z1, 'G', [
    () => { const [m, k] = [zz(11, 99), zz(4, 6)], n = m * 10 ** k, [v, e] = wiss(n);
      if (m % 10 === 0) return null;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${fz(n)} = {{a}} · 10{{hoch}}`), { a: lk(v, [[String(m), 'wissenschaftlich-vorzahl']]), hoch: lk(e, [[k, 'wissenschaftlich-vorzahl'], [e + 1, 'potenz-nullen']]) }, hZG, { bild: B.zahlTafel(n), nachweis: FORM('wissenschaftlich', `${fz(n)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(11, 99), k = zz(4, 6), v = dz(m, 1);
      if (m % 10 === 0) return null;
      return zl(`Schreibe ${v} · 10${hoch(k)} als Zahl.`, m * 10 ** (k - 1), [[m * 10 ** k, 'potenz-nullen'], [m * 10 ** (k - 2), 'potenz-nullen']], hZG, { nachweis: WERT(`${v} · 10${hoch(k)}`) }); },
    () => { const [was, n] = wahl([['Die Erde ist von der Sonne etwa', 150000000, 'km entfernt'], ['Der Mond ist von der Erde etwa', 384000, 'km entfernt'], ['Der Mars ist von der Sonne etwa', 228000000, 'km entfernt'], ['Der Jupiter ist von der Sonne etwa', 778000000, 'km entfernt']]).slice(0, 2), [v, e] = wiss(n);
      return luecken(Z(`${was} ${fz(n)} km entfernt.`, 'Schreibe die Zahl in wissenschaftlicher Schreibweise.', `${fz(n)} = {{a}} · 10{{hoch}}`), { a: lk(v, [[v.replace(',', ''), 'wissenschaftlich-vorzahl']]), hoch: lk(e, [[e + 1, 'potenz-nullen'], [e - 1, 'potenz-nullen']]) }, hZG, { bild: B.zahlTafel(n), nachweis: FORM('wissenschaftlich', `${fz(n)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(11, 99), k = zz(3, 5), n = m * 10 ** k, [v, e] = wiss(n);
      if (m % 10 === 0) return null;
      return wahl1(Z(`Schreibe ${fz(n)} in wissenschaftlicher Schreibweise.`, 'Kreuze die richtige Schreibweise an.'), `${v} · 10${hoch(e)}`, [[`${m} · 10${hoch(k)}`, 'wissenschaftlich-vorzahl'], [`${v} · 10${hoch(e - 1)}`, 'potenz-nullen']], hZG, { nachweis: [...WERT(n), { art: 'form', welche: 'wissenschaftlich' }] }); },
    () => { const a = zz(2, 9), b = zz(2, 9), k = zz(4, 6), x = `${a} · 10${hoch(k)}`, y = `${b} · 10${hoch(k - 1)}`;
      if (a * 10 === b) return null;
      return aussagen(Z(`Vergleiche ${x} und ${y}.`, 'Kreuze die richtige Aussage an.'), [[`${x} > ${y}`, a * 10 > b], [`${x} < ${y}`, a * 10 < b, 'vergleich-erste-ziffer'], [`${x} = ${y}`, false, 'potenz-nullen']], hZG, { bild: B.zahlenTafel([a * 10 ** k, b * 10 ** (k - 1)]) }); },
    () => { const m = zz(11, 99), k = zz(3, 5), v = dz(m, 1), n = m * 10 ** (k - 1), k2 = kind();
      if (m % 10 === 0) return null;
      return urteil(rechnet(k2, `${v} · 10${hoch(k)} = ${fz(m * 10 ** k)}`), `${v} · 10${hoch(k)}`, fz(m * 10 ** k), fz(n), false, 'potenz-nullen', [[fz(m * 10 ** (k - 2)), 'potenz-nullen']], hZG); },
  ]);
  const hZM = H('M', 'In der wissenschaftlichen Schreibweise steht vor der Zehnerpotenz eine Zahl von 1 bis unter 10. Bei 10³ · 10⁴ addierst du die Hochzahlen: 10³ · 10⁴ = 10⁷.',
    'Schreibe zuerst die Vorzahl mit dem Komma hinter der ersten Ziffer. Zähle dann, um wie viele Stellen das Komma gewandert ist.');
  S(Z1, 'M', [
    () => { const m = zz(101, 999), k = zz(6, 9), n = m * 10 ** k, [v, e] = wiss(n);
      if (m % 10 === 0) return null;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${fz(n)} = {{a}} · 10{{hoch}}`), { a: lk(v, [[String(m), 'wissenschaftlich-vorzahl']]), hoch: lk(e, [[k, 'wissenschaftlich-vorzahl'], [e + 1, 'potenz-nullen']]) }, hZM, { nachweis: FORM('wissenschaftlich', `${fz(n)} = {{a}} · 10{{hoch}}`) }); },
    () => { const a = zz(2, 4), b = zz(2, Math.floor(9 / a)), k = zz(2, 5), l = zz(3, 6);
      return luecken(`Berechne: (${a} · 10${hoch(k)}) · (${b} · 10${hoch(l)}) = {{a}} · 10{{hoch}}`, { a: lk(a * b, [[a + b, null]]), hoch: lk(k + l, [[k * l, 'potenz-mal-exponent']]) }, hZM, { nachweis: FORM('wissenschaftlich', `(${a} · 10${hoch(k)}) · (${b} · 10${hoch(l)}) = {{a}} · 10{{hoch}}`) }); },
    () => { const t = wahl([1000, 100, 10000]), e = String(t).length - 1;
      return luecken(Z('Licht legt in einer Sekunde etwa 300 000 km zurück.', `Im Heft: Berechne die Strecke in ${fz(t)} Sekunden mit Zehnerpotenzen.`, `Gib sie in wissenschaftlicher Schreibweise an: {{a}} · 10{{hoch}} km`), { a: lk(3, [[30, 'wissenschaftlich-vorzahl']]), hoch: lk(5 + e, [[5 * e, 'potenz-mal-exponent'], [4 + e, 'potenz-nullen']]) }, hZM, { nachweis: FORM('wissenschaftlich', `300 000 · ${fz(t)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(101, 999), k = zz(4, 6), v = dz(m, 2);
      if (m % 10 === 0) return null;
      return zl(`Schreibe ${v} · 10${hoch(k)} als Zahl.`, m * 10 ** (k - 2), [[m * 10 ** k, 'potenz-nullen'], [m * 10 ** (k - 1), 'potenz-nullen']], hZM, { nachweis: WERT(`${v} · 10${hoch(k)}`) }); },
    () => { const n = zz(2, 4), v = '9,5';
      return luecken(Z('Ein Lichtjahr ist etwa 9,5 · 10¹² km lang.', `Ein Stern ist ${n} Lichtjahre entfernt.`, 'Berechne die Entfernung in wissenschaftlicher Schreibweise: {{a}} · 10{{hoch}} km'), { a: lk(dz(95 * n, 2 + 0), [[dz(95 * n, 1), 'wissenschaftlich-vorzahl']]), hoch: lk(13, [[12, 'wissenschaftlich-vorzahl']]) }, hZM, { nachweis: FORM('wissenschaftlich', `${n} · ${v} · 10¹² = {{a}} · 10{{hoch}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['4,2 · 10⁶ > 9,8 · 10⁵', true], ['1,5 · 10⁸ < 9 · 10⁷', false, 'vergleich-erste-ziffer'], ['6 · 10⁴ = 0,6 · 10⁵', true], ['10³ · 10⁴ = 10¹²', false, 'potenz-mal-exponent'], ['2,5 · 10³ = 250', false, 'potenz-nullen']]), hZM),
  ]);
  const hZE = H('E', 'Bringe jede Zahl in die Form a · 10ⁿ mit 1 ≤ a < 10. Wird a zehnmal kleiner, wird die Hochzahl um 1 größer.');
  S(Z1, 'E', [
    () => { const m = zz(1, 9), k = zz(5, 9);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `0,${m} · 10${hoch(k)} = {{a}} · 10{{hoch}}`), { a: lk(m), hoch: lk(k - 1, [[k + 1, 'wissenschaftlich-vorzahl']]) }, hZE, { nachweis: FORM('wissenschaftlich', `0,${m} · 10${hoch(k)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(11, 99), k = zz(4, 7), aus = `${m * 10} · 10${hoch(k)}`;
      if (m % 10 === 0) return null;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${aus} = {{a}} · 10{{hoch}}`), { a: lk(dz(m, 1), [[String(m * 10), 'wissenschaftlich-vorzahl']]), hoch: lk(k + 2, [[k - 2, 'wissenschaftlich-vorzahl']]) }, hZE, { nachweis: FORM('wissenschaftlich', `${aus} = {{a}} · 10{{hoch}}`) }); },
    () => { const a = zz(4, 9), b = zz(2, 9), k = zz(3, 6), l = zz(3, 6);
      if (a * b < 10 || (a * b) % 10 === 0) return null;
      return luecken(`Berechne und schreibe wissenschaftlich: (${a} · 10${hoch(k)}) · (${b} · 10${hoch(l)}) = {{a}} · 10{{hoch}}`, { a: lk(dz(a * b, 1), [[String(a * b), 'wissenschaftlich-vorzahl']]), hoch: lk(k + l + 1, [[k + l, 'wissenschaftlich-vorzahl'], [k * l, 'potenz-mal-exponent']]) }, hZE, { nachweis: FORM('wissenschaftlich', `(${a} · 10${hoch(k)}) · (${b} · 10${hoch(l)}) = {{a}} · 10{{hoch}}`) }); },
    () => { const a = zz(2, 4), b = zz(3, 4), k = zz(4, 5), l = zz(5, 6), kd = kind(), von = `(${a} · 10${hoch(k)}) · (${b} · 10${hoch(l)})`;
      return urteil(rechnet(kd, `${von} = ${a * b} · 10${hoch(k * l)}`), von, `${a * b} · 10${hoch(k * l)}`, `${dz(a * b, 1)} · 10${hoch(k + l + 1)}`, false, 'potenz-mal-exponent', [[`${a * b} · 10${hoch(k + l + 1)}`, 'potenz-nullen'], [`${dz(a * b, 1)} · 10${hoch(k * l + 1)}`, 'potenz-mal-exponent']], hZE); },
    () => zl(Z('Die Sonne ist etwa 1,5 · 10⁸ km von der Erde entfernt.', 'Licht legt in einer Sekunde etwa 3 · 10⁵ km zurück.', 'Im Heft: Berechne mit Zehnerpotenzen, wie viele Sekunden das Licht von der Sonne zur Erde braucht.'), 500, [[50, 'potenz-nullen'], [5000, 'potenz-nullen']], hZE, { einheit: 's', nachweis: WERT('1,5 · 10⁸ : (3 · 10⁵)') }),
    () => { const [m, k] = wahl([[24, 6], [36, 5], [48, 7], [52, 4]]), z = `${dz(m, 1)} · 10${hoch(k)}`;
      return auswahl(`Kreuze alle Schreibweisen an, die denselben Wert haben wie ${z}.`, mische([opt(`${m} · 10${hoch(k - 1)}`, true), opt(`0,${m} · 10${hoch(k + 1)}`, true), opt(fz(m * 10 ** (k - 1)), true), opt(`${m * 10} · 10${hoch(k - 3)}`, false, 'potenz-nullen'), opt(`${m} · 10${hoch(k + 1)}`, false, 'wissenschaftlich-vorzahl')]), hZE, { mehrfach: true, nachweis: GLEICHWERTIG(z) }); },
  ]);

  // ================= Z2: kleine Zahlen =================
  const hYF = H('F', 'Beim Teilen durch 10 wandert das Komma eine Stelle nach links. Durch 1000 heißt: drei Stellen nach links.',
    ['1 : 10 = 0,1.', '1 : 100 = 0,01.'], 'Schau in die Stellenwerttafel. Schiebe die 1 so viele Stellen nach rechts, wie die Zahl Nullen hat.');
  const kt = (wert, stellen) => { const s = String(wert).padStart(stellen + 1, '0'); return B.kommaTafel(['E', 'z', 'h', 't', 'zt', 'ht'].slice(0, stellen + 1), s.split('').map(Number)); };
  S(Z2, 'F', [
    () => { const k = zz(2, 3), t = 10 ** k;
      return luecken(`Ergänze: 1 : ${fz(t)} = {{a}}`, { a: lk(dz(1, k), [[dz(1, k + 1), 'potenz-nullen'], [dz(1, k - 1), 'potenz-nullen']]) }, hYF, { bild: kt(1, k), nachweis: RG(`1 : ${fz(t)} = {{a}}`) }); },
    () => luecken(Z('Die Strecke von A bis B ist 1 mm lang.', 'Ein Millimeter ist der tausendste Teil von einem Meter.', 'Ergänze: 1 mm = {{a}} m'), { a: lk('0,001', [['0,01', 'potenz-nullen'], ['0,0001', 'potenz-nullen']]) }, hYF, { bild: B.lineal(0, 1, 30), nachweis: RG('1 : 1000 = {{a}}') }),
    () => wahl1(Z('Vergleiche 0,1 und 0,01 und 0,001.', 'Kreuze die kleinste Zahl an.'), '0,001', [['0,1', 'dezimal-mehr-ziffern'], ['0,01', 'dezimal-mehr-ziffern']], hYF, { bild: B.kommaTafel(['E', 'z', 'h', 't'], [0, 1, null, null], [[0, 0, 1, null], [0, 0, 0, 1]]), nachweis: EXTREM('kleinste') }),
    () => { const [g, e, f] = wahl([['1 kg', 'g', 1000], ['1 m', 'mm', 1000], ['1 km', 'm', 1000]]);
      return luecken(Z('Kilo heißt: mal 1000.', 'Milli heißt: durch 1000.', `Ergänze: ${g} = {{a}} ${e}`), { a: lk(f, [[100, 'umrechnungszahl'], [10, 'umrechnungszahl']]) }, hYF, { bild: B.zahlTafel(f), nachweis: RG(`1 · 1000 = {{a}}`) }); },
    () => { const z = zz(2, 9), f = 100;
      return luecken(Z(`Ein Haar ist 0,0${z} mm dick.`, `Unter dem Mikroskop sieht es ${f}-mal so dick aus.`, `Berechne: 0,0${z} · ${f} = {{a}}`), { a: lk(z, [[dz(z, 1), 'komma-falsche-richtung'], [z * 10, 'potenz-nullen']]) }, hYF, { bild: B.schiebeTafel(['E', 'z', 'h'], [0, 0, z], `· ${f}`), nachweis: RG(`0,0${z} · ${f} = {{a}}`) }); },
    () => { const k = zz(2, 4);
      return luecken(`Ergänze: ${dz(1, k)} = 1 : {{a}}`, { a: lk(10 ** k, [[10 ** (k - 1), 'potenz-nullen'], [10 ** (k + 1), 'potenz-nullen']]) }, hYF, { bild: kt(1, k), nachweis: RG(`${dz(1, k)} = 1 : {{a}}`) }); },
  ]);
  const hYG = H('G', 'Eine negative Hochzahl bei 10 heißt: so oft durch 10 teilen. 10⁻² = 1 : 100 = 0,01.',
    ['10⁻¹ = 0,1.', '4 · 10⁻² = 0,04.'], 'Die Hochzahl ohne Minus sagt, an welcher Stelle nach dem Komma die 1 steht.');
  S(Z2, 'G', [
    () => { const k = zz(3, 5);
      return luecken(`Schreibe als Dezimalzahl: 10⁻${hoch(k)} = {{a}}`, { a: lk(dz(1, k), [[zt(-(10 ** k)), 'hochzahl-negativ-minus'], [dz(1, k + 1), 'potenz-nullen']]) }, hYG, { bild: kt(1, k), nachweis: RG(`10⁻${hoch(k)} = {{a}}`) }); },
    () => { const k = zz(3, 4);
      return luecken(`Schreibe als Zehnerpotenz: ${dz(1, k)} = 10{{hoch}}`, { hoch: lk(-k, [[k, 'hochzahl-negativ-minus'], [-(k - 1), 'potenz-nullen'], [-(k + 1), 'potenz-nullen']]) }, hYG, { bild: kt(1, k), nachweis: RG(`${dz(1, k)} = 10{{hoch}}`) }); },
    () => { const m = zz(2, 9), k = zz(4, 6);
      return luecken(Z(`Eine Zelle ist ${dz(m, k)} m groß.`, 'Schreibe die Zahl in wissenschaftlicher Schreibweise.', `${dz(m, k)} = ${m} · 10{{hoch}}`), { hoch: lk(-k, [[k, 'hochzahl-negativ-minus'], [-(k - 1), 'potenz-nullen']]) }, hYG, { bild: kt(m, k), nachweis: RG(`${dz(m, k)} = ${m} · 10{{hoch}}`) }); },
    () => { const v = mische([['Kilo', '10³'], ['Milli', '10⁻³'], ['Mega', '10⁶'], ['Mikro', '10⁻⁶']]).slice(0, 3);
      return zuordnen('Ordne jedem Vorsatz die Zehnerpotenz zu.', v, hYG, { nachweis: PAARE }); },
    () => { const m = zz(11, 99), k = zz(4, 5), n = dz(m, k + 1);
      if (m % 10 === 0) return null;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${n} = {{a}} · 10{{hoch}}`), { a: lk(dz(m, 1), [[String(m), 'wissenschaftlich-vorzahl']]), hoch: lk(-k, [[k, 'hochzahl-negativ-minus'], [-(k + 1), 'wissenschaftlich-vorzahl']]) }, hYG, { bild: kt(m, k + 1), nachweis: FORM('wissenschaftlich', `${n} = {{a}} · 10{{hoch}}`) }); },
    () => { const k = zz(2, 4), kd = kind();
      return urteil(rechnet(kd, `10⁻${hoch(k)} = −${fz(10 ** k)}`), `10⁻${hoch(k)}`, `−${fz(10 ** k)}`, dz(1, k), false, 'hochzahl-negativ-minus', [[dz(1, k + 1), 'potenz-nullen']], hYG); },
  ]);
  const hYM = H('M', 'Technische Schreibweise: Die Hochzahl ist durch 3 teilbar und passt zu einem Vorsatz. Milli ist 10⁻³, Mikro 10⁻⁶, Nano 10⁻⁹.',
    'Verschiebe das Komma in Dreierschritten, bis vor dem Komma eine Zahl von 1 bis 999 steht. Zähle die Schritte für die Hochzahl.');
  S(Z2, 'M', [
    () => { const m = zz(11, 99);
      if (m % 10 === 0) return null;
      return luecken(Z('Schreibe in technischer Schreibweise.', `${dz(m, 3)} m = {{a}} · 10{{hoch}} m`), { a: lk(m, [[dz(m, 1), 'vorsatz-verwechselt']]), hoch: lk(-3, [[-2, 'potenz-nullen'], [3, 'hochzahl-negativ-minus']]) }, hYM, { nachweis: FORM('technisch', `${dz(m, 3)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(11, 99);
      if (m % 10 === 0) return null;
      return luecken(Z(`Ein Lichtblitz dauert ${dz(m, 7)} s.`, 'Gib die Zeit in technischer Schreibweise an.', '{{a}} · 10{{hoch}} s'), { a: lk(dz(m, 1), [[String(m), 'potenz-nullen']]), hoch: lk(-6, [[-7, 'potenz-nullen'], [-9, 'vorsatz-verwechselt']]) }, hYM, { nachweis: FORM('technisch', `${dz(m, 7)} = {{a}} · 10{{hoch}}`) }); },
    () => { const [g, f] = wahl([[2, 4], [1, 5], [4, 8], [3, 6]]);
      return zl(Z(`Eine Festplatte speichert ${g} · 10¹² Byte.`, `Ein Foto braucht ${f} · 10⁶ Byte.`, 'Berechne, wie viele Fotos auf die Festplatte passen.'), g * 10 ** 6 / f, [[g * 10 ** 2 / f, 'potenz-mal-exponent'], [g * 10 ** 18 / f, 'potenz-mal-exponent']], hYM, { nachweis: WERT(`${g} · 10¹² : (${f} · 10⁶)`) }); },
    () => { const m = zz(11, 99), k = zz(3, 5);
      if (m % 10 === 0) return null;
      return zl(`Schreibe ${dz(m, 1)} · 10⁻${hoch(k)} als Dezimalzahl.`, dz(m, k + 1), [[dz(m, k), 'potenz-nullen'], [zt(m * 10 ** (k - 1)), 'hochzahl-negativ-minus']], hYM, { nachweis: WERT(`${dz(m, 1)} · 10⁻${hoch(k)}`) }); },
    () => { const m = zz(101, 999);
      if (m % 10 === 0) return null;
      return luecken(Z(`Ein Sandkorn ist ${m} µm groß.`, 'Rechne in Meter um und schreibe technisch.', `${m} µm = {{a}} · 10{{hoch}} m`), { a: lk(m), hoch: lk(-6, [[-3, 'vorsatz-verwechselt'], [-9, 'vorsatz-verwechselt']]) }, hYM, { nachweis: FORM('technisch', `${m} µm = {{a}} · 10{{hoch}} m`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['1 mm = 10⁻³ m', true], ['1 µm = 10⁻⁶ m', true], ['1 nm = 10⁻⁶ m', false, 'vorsatz-verwechselt'], ['1 km = 10⁻³ m', false, 'hochzahl-negativ-minus'], ['1 ms = 10⁻³ s', true]]), hYM),
  ]);
  const hYE = H('E', 'Schreibe jede Zahl als a · 10ⁿ. Beim Malnehmen nimmst du die Vorzahlen mal und addierst die Hochzahlen, auch wenn sie negativ sind.');
  S(Z2, 'E', [
    () => { const m = zz(2, 9), k = zz(4, 6);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `0,0${m} · 10⁻${hoch(k)} = {{a}} · 10{{hoch}}`), { a: lk(m), hoch: lk(-(k + 2), [[-(k - 2), 'wissenschaftlich-vorzahl'], [k + 2, 'hochzahl-negativ-minus']]) }, hYE, { nachweis: FORM('wissenschaftlich', `0,0${m} · 10⁻${hoch(k)} = {{a}} · 10{{hoch}}`) }); },
    () => { const a = zz(2, 4), b = zz(2, 2), k = zz(2, 4), l = zz(3, 6);
      return luecken(`Berechne: (${a} · 10⁻${hoch(k)}) · (${b} · 10⁻${hoch(l)}) = {{a}} · 10{{hoch}}`, { a: lk(a * b, [[a + b, null]]), hoch: lk(-(k + l), [[k * l, 'potenz-mal-exponent'], [k + l, 'hochzahl-negativ-minus']]) }, hYE, { nachweis: FORM('wissenschaftlich', `(${a} · 10⁻${hoch(k)}) · (${b} · 10⁻${hoch(l)}) = {{a}} · 10{{hoch}}`) }); },
    () => { const [m, f, erg] = wahl([[12, 5000, '0,6'], [8, 2500, '0,2'], [15, 4000, '0,6'], [6, 5000, '0,3']]);
      return zl(Z(`Ein Virus ist ${dz(m, 1)} · 10⁻⁷ m groß.`, `Ein Mikroskop zeigt es ${fz(f)}-mal so groß.`, 'Berechne die Größe im Bild in Millimeter.'), erg, [[dz(Number(erg.replace(',', '')), 4), 'umrechnungszahl'], [erg.replace('0,', ''), 'potenz-nullen']], hYE, { einheit: 'mm', nachweis: WERT(`${dz(m, 1)} · 10⁻⁷ · ${f} · 1000`) }); },
    () => { const k = zz(2, 4), l = zz(3, 5), kd = kind(), von = `10⁻${hoch(k)} · 10⁻${hoch(l)}`;
      return urteil(rechnet(kd, `${von} = 10${hoch(k * l)}`), von, `10${hoch(k * l)}`, `10⁻${hoch(k + l)}`, false, 'potenz-mal-exponent', [[`10⁻${hoch(k * l)}`, 'potenz-mal-exponent'], [`10${hoch(k + l)}`, 'hochzahl-negativ-minus']], hYE); },
    () => { const t = mische([['3,2 · 10⁻⁵', 32], ['4 · 10⁻⁶', 4], ['0,5 · 10⁻⁵', 5], ['2 · 10⁻⁴', 200]]), min = Math.min(...t.map((x) => x[1]));
      return wahl1(Z(`Vergleiche ${t.map((x) => x[0]).join(', ')}.`, 'Kreuze die kleinste Zahl an.'), t.find((x) => x[1] === min)[0], t.filter((x) => x[1] !== min).map((x) => [x[0], 'vergleich-erste-ziffer']), hYE, { nachweis: EXTREM('kleinste') }); },
    () => auswahl('Kreuze alle Angaben an, die 0,25 mm bedeuten.', mische([opt('2,5 · 10⁻⁴ m', true), opt('250 µm', true), opt('25 · 10⁻³ m', false, 'potenz-nullen'), opt('0,25 · 10⁻³ km', false, 'vorsatz-verwechselt'), opt('2,5 · 10⁻² cm', true)]), hYE, { mehrfach: true, nachweis: GLEICHWERTIG('0,25 mm') }),
  ]);
}
