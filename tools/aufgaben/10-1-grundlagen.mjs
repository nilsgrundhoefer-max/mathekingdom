// Aufgaben zu 10.1.1 „Sinus. Kosinus. Tangens“ (S1, S2) und 10.1.2 „Berechnungen am rechtwinkligen Dreieck“ (R1, R2) nach ADR 0086.
// S1: Seiten benennen und Seitenverhältnisse aufstellen, ohne Taschenrechner (Stil Pflichtteil A1). S2: Werte und Winkel mit dem
// Taschenrechner. R1: Seiten berechnen. R2: Winkel berechnen und Sachaufgaben (Leiter, Rampe, Steigung in Prozent, Schatten, Seilbahn).
// F hat immer ein Bild mit dem rechten Winkel bei C und den Seiten a, b, c; G dreht und spiegelt das Dreieck; ab M stehen Strecken
// mit Überstrich, der rechte Winkel liegt an beliebiger Ecke.

import { zl as zl0, S, H, Z, wahl, mische, kind, luecken, tabelle, zuordnen, lk, opt, L, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, figur, M, RECHT, dreieck, rw,
  sinG, cosG, tanG, asinG, acosG, atanG, runde,
  KV, BU, FU, UV, BM, OR, HF, ZR, WS, SS, SF, RUNDE, RUNDE2, ENDE, GRAD_F, GRAD_G, GRAD_M, klarSt, TR, OHNE, TOL, zr, zrm, lr,
  RG, WERT, RU, MASS, WMASS, SEITE, VERH, AUSSAGEN, PAARE, FREI, g, st, GRIECH, WI, WN, rd, rdH, drehG, ur, pos } from './10-1-gemeinsam.mjs';

const S1 = '10.1.1-S1', S2 = '10.1.1-S2', R1 = '10.1.2-R1', R2 = '10.1.2-R2';
// Bogenmaß-Fehler: Der Rechner steht auf RAD und nimmt die Gradzahl als Bogenmaß.
const sinR = (w) => Math.sin(w), cosR = (w) => Math.cos(w), tanR = (w) => Math.tan(w);
const asinR = (x) => Math.asin(x), acosR = (x) => Math.acos(x), atanR = (x) => Math.atan(x);
const sp = () => wahl([true, false]);
// Dreiecke für M und E: [Ecke mit dem Winkel, zweite Ecke, Ecke mit dem rechten Winkel].
const NAMEN_M = [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['S', 'T', 'U']];
const wn = (p) => GRIECH[p] ?? 'φ';
const HYP_F = [5, 6, 7, 8, 9, 10, 12], KAT_F = [3, 4, 5, 6, 7, 8];
const ROLLEN = { hypotenuse: 'Hypotenuse', gegenkathete: 'Gegenkathete', ankathete: 'Ankathete' };

export function grundlagen10() {
  // ================= S1: Seiten benennen, Verhältnisse aufstellen (ohne Taschenrechner) =================
  const hS1F = H('F', 'Suche zuerst den rechten Winkel. Die Seite gegenüber ist die Hypotenuse. Die Ankathete liegt am Winkel an. Die Gegenkathete liegt ihm gegenüber.',
    ['Rechter Winkel bei C: Die Hypotenuse ist c. Zu α ist a die Gegenkathete und b die Ankathete.', 'Rechter Winkel bei C: Zu β ist b die Gegenkathete und a die Ankathete.'],
    'Zeige mit dem Finger auf den Winkel. Welche Seiten berühren ihn?');
  // Dreieck ABC mit dem rechten Winkel bei C, Winkel w bei A (oder B), Seitennamen a, b, c.
  const f1 = (o = {}) => rd(wahl(KAT_F) + 1, wahl(KAT_F), { spiegel: sp(), ...o });
  const SEITEN_F = { A: { hypotenuse: ['A', 'B', 'c'], gegenkathete: ['B', 'C', 'a'], ankathete: ['A', 'C', 'b'] }, B: { hypotenuse: ['A', 'B', 'c'], gegenkathete: ['A', 'C', 'b'], ankathete: ['B', 'C', 'a'] } };
  const seiteF = (ecke, rolle, dreh = 0) => {
    const [x, y, t] = SEITEN_F[ecke][rolle], w = ecke === 'A' ? 'α' : 'β', andere = ['a', 'b', 'c'].filter((s) => s !== t);
    const fv = (s) => (s === 'c' ? HF : rolle === 'hypotenuse' ? HF : KV);
    return aw(rolle === 'hypotenuse' ? 'Kreuze die Hypotenuse an.' : `Kreuze die ${ROLLEN[rolle]} zu ${w} an.`, [opt(`Seite ${t}`, true), ...andere.map((s) => opt(`Seite ${s}`, false, fv(s)))], hS1F,
      { bild: f1({ dreh, ...(ecke === 'A' ? { wp: { n: 'α' } } : { wq: { n: 'β' } }) }), nachweis: [SEITE(ecke, 'C', rolle, x, y, t)] });
  };
  S(S1, 'F', [
    () => OHNE(seiteF(wahl(['A', 'B']), 'hypotenuse')),
    () => OHNE(seiteF('A', 'gegenkathete')),
    () => OHNE(seiteF('A', 'ankathete')),
    () => OHNE(zuordnen(Z('Im Bild ist der Winkel α markiert.', 'Ordne jeder Seite ihren Namen zu.'), mische([['Seite c', 'Hypotenuse'], ['Seite a', 'Gegenkathete zu α'], ['Seite b', 'Ankathete zu α']]), hS1F,
      { bild: f1({ wp: { n: 'α' } }), nachweis: [PAARE, SEITE('A', 'C', 'hypotenuse', 'A', 'B', 'c'), SEITE('A', 'C', 'gegenkathete', 'B', 'C', 'a'), SEITE('A', 'C', 'ankathete', 'A', 'C', 'b')] })),
    () => { const [f, t, falsch] = wahl([['sin', 'a : c', [['b : c', KV], ['c : a', BU]]], ['cos', 'b : c', [['a : c', KV], ['c : b', BU]]], ['tan', 'a : b', [['b : a', BU], ['a : c', HF]]]]);
      return OHNE(aw(Z('Im Bild ist der Winkel α markiert.', `Kreuze an: ${f} α = …`), [opt(t, true), ...falsch.map(([x, fv]) => opt(x, false, fv))], hS1F, { bild: f1({ wp: { n: 'α' } }), nachweis: [VERH(f, 'A', 'C', 'B', t)] })); },
    () => OHNE(seiteF('B', wahl(['gegenkathete', 'ankathete']))),
  ]);
  const hS1G = H('G', 'sin = Gegenkathete : Hypotenuse. cos = Ankathete : Hypotenuse. tan = Gegenkathete : Ankathete. Geh immer vom Winkel aus, den du betrachtest.',
    ['Rechter Winkel bei C, Winkel β bei B: sin β = b : c, cos β = a : c, tan β = b : a.', 'Rechter Winkel bei C, Winkel α bei A: sin α = a : c, cos α = b : c.'],
    'Markiere den Winkel. Schreibe an jede Seite H, G oder A.');
  const g1 = (o = {}) => rd(wahl(KAT_F) + 1, wahl(KAT_F), { dreh: drehG(), spiegel: sp(), ...o });
  // Verhältnisse im Dreieck ABC (rechter Winkel bei C).
  const V = { A: { sin: 'a : c', cos: 'b : c', tan: 'a : b' }, B: { sin: 'b : c', cos: 'a : c', tan: 'b : a' } };
  const umgedreht = (t) => t.split(' : ').reverse().join(' : ');
  const verhG = (ecke, f) => { const w = ecke === 'A' ? 'α' : 'β', t = V[ecke][f], andere = Object.entries(V[ecke]).filter(([k]) => k !== f);
    return OHNE(aw(`Kreuze an: ${f} ${w} = …`, [opt(t, true), opt(umgedreht(t), false, BU), ...andere.map(([, x]) => opt(x, false, f === 'tan' || x.includes('c') !== t.includes('c') ? HF : KV))], hS1G,
      { bild: g1(ecke === 'A' ? { wp: { n: 'α' } } : { wq: { n: 'β' } }), nachweis: [VERH(f, ecke, 'C', ecke === 'A' ? 'B' : 'A', t)] })); };
  S(S1, 'G', [
    () => { const ecke = wahl(['A', 'B']), rolle = wahl(['gegenkathete', 'ankathete']), a = seiteF(ecke, rolle, drehG()); if (a) a.hilfen = hS1G; return OHNE(a); },
    () => verhG('B', wahl(['sin', 'cos'])),
    () => OHNE(zuordnen(Z('Im Bild ist der Winkel β markiert.', 'Ordne zu.'), mische([['sin β', 'b : c'], ['cos β', 'a : c'], ['tan β', 'b : a']]), hS1G,
      { bild: g1({ wq: { n: 'β' } }), nachweis: [PAARE, VERH('sin', 'B', 'C', 'A', 'b : c'), VERH('cos', 'B', 'C', 'A', 'a : c'), VERH('tan', 'B', 'C', 'A', 'b : a')] })),
    () => verhG('A', 'tan'),
    () => { const l = [['sin α = a : c', true], ['cos β = a : c', true], ['tan β = a : b', false, BU], ['sin β = a : c', false, KV]];
      return OHNE(aussagen(Z('Im Bild sind α und β markiert.', AUFTRAG_AUSSAGEN(l)), l, hS1G, { bild: g1({ wp: { n: 'α' }, wq: { n: 'β' } }), nachweis: [VERH('sin', 'A', 'C', 'B', 'a : c'), VERH('cos', 'B', 'C', 'A', 'a : c')] })); },
    () => { const kk = kind(), r = wahl(['A', 'B']), [p, q] = r === 'A' ? ['B', 'C'] : ['C', 'A'], hypName = r.toLowerCase();
      // Der rechte Winkel liegt hier nicht bei C: Die Hypotenuse ist die Seite gegenüber.
      const E = rw(wahl([5, 6, 7]), wahl([3, 4]), [p, q, r], { dreh: drehG() });
      return OHNE(aw(Z(`${kk} sagt: Die Seite c ist immer die Hypotenuse.`, 'Beurteile.'),
        [opt(`Stimmt nicht.\nHier liegt der rechte Winkel bei ${r}.\nDie Hypotenuse ist ${hypName}.`, true), opt('Stimmt.\nDie Seite c heißt in jedem Dreieck Hypotenuse.\nDas gilt immer.', false, HF), opt(`Stimmt nicht.\nDie Hypotenuse ist die kürzeste Seite.`, false, HF)], hS1G,
        { bild: dreieck(E, { ecken: ['A', 'B', 'C'], recht: r, seiten: { BC: 'a', CA: 'b', AB: 'c' } }), nachweis: [SEITE(p, r, 'hypotenuse', p, q, hypName)] })); },
  ]);
  const hS1M = H('M', 'Bestimme zuerst die Hypotenuse gegenüber vom rechten Winkel. Vom betrachteten Winkel aus: Ankathete liegt an, Gegenkathete liegt gegenüber.',
    'Schreibe an jede Seite H, G oder A. Stelle dann das Verhältnis auf.');
  // Dreieck p, q, r mit dem rechten Winkel bei r. Verhältnisse mit Überstrich.
  const vM = ([p, q, r]) => ({ sin: `${st(r + q)} : ${st(p + q)}`, cos: `${st(p + r)} : ${st(p + q)}`, tan: `${st(r + q)} : ${st(p + r)}` });
  const bildM = (namen, o = {}) => rd(wahl([5, 6, 7, 8]), wahl([3, 4, 5]), { namen, seiten: false, dreh: drehG(), spiegel: sp(), ...o });
  const KATETRI = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [1.5, 2, 2.5], [4.5, 6, 7.5]];
  S(S1, 'M', [
    () => { const n = wahl(NAMEN_M), w = wn(n[0]), f = wahl(['sin', 'cos', 'tan']), v = vM(n), t = v[f];
      return OHNE(aw(`Kreuze an: ${f} ${w} = …`, [opt(t, true), opt(umgedreht(t), false, BU), ...Object.entries(v).filter(([k]) => k !== f).map(([, x]) => opt(x, false, f === 'tan' || x.endsWith(st(n[0] + n[1])) ? KV : HF))], hS1M,
        { bild: bildM(n, { wp: { n: w } }), nachweis: [VERH(f, n[0], n[2], n[1], t)] })); },
    () => { const [ge, an, hy] = wahl(KATETRI), n = wahl(NAMEN_M), w = wn(n[0]);
      return OHNE(luecken(Z(`Berechne ohne Taschenrechner die Werte für den Winkel ${w}.`, `sin ${w} = {{s}}`, `cos ${w} = {{c}}`, `tan ${w} = {{t}}`), { s: lk(L1(runde(ge / hy, 3)), [[L1(runde(an / hy, 3)), KV], [L1(runde(hy / ge, 3)), BU]]), c: lk(L1(runde(an / hy, 3)), [[L1(runde(ge / hy, 3)), KV]]), t: lk(L1(runde(ge / an, 3)), [[L1(runde(an / ge, 3)), BU], [L1(runde(ge / hy, 3)), HF]]) }, hS1M,
        { bild: rd(an, ge, { namen: n, seiten: false, hyp: hy, ank: an, geg: ge, wp: { n: w }, dreh: drehG(), spiegel: sp() }), nachweis: [RG(`${n2t(ge)} : ${n2t(hy)} = {{s}}`, `${n2t(an)} : ${n2t(hy)} = {{c}}`, `${n2t(ge)} : ${n2t(an)} = {{t}}`), VERH('sin', n[0], n[2], n[1], `${st(n[2] + n[1])} : ${st(n[0] + n[1])}`)] })); },
    () => { const n = wahl(NAMEN_M.slice(3)), [p, q, r] = n, a = wn(p), b = wn(q), v = vM(n), v2 = vM([q, p, r]);
      const l = mische([[`sin ${a} = ${v.sin}`, true], [`cos ${b} = ${v2.cos}`, true], [`tan ${a} = ${umgedreht(v.tan)}`, false, BU], [`cos ${a} = ${v.sin}`, false, KV], [`sin ${b} = ${v.sin}`, false, KV]]).slice(0, 4);
      if (!l.some(([, ok]) => ok)) return null;
      return OHNE(aussagen(AUFTRAG_AUSSAGEN(l), l, hS1M, { bild: bildM(n, { wp: { n: a }, wq: { n: b } }), nachweis: [VERH('sin', p, r, q, v.sin), VERH('cos', q, r, p, v2.cos)] })); },
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, w = wn(p);
      return OHNE(zuordnen(Z(`Im Dreieck ist der Winkel ${w} markiert.`, 'Ordne jeder Strecke ihre Rolle zu.'), mische([[st(p + q), 'Hypotenuse'], [st(r + q), `Gegenkathete zu ${w}`], [st(p + r), `Ankathete zu ${w}`]]), hS1M,
        { bild: bildM(n, { wp: { n: w } }), nachweis: [PAARE, SEITE(p, r, 'hypotenuse', p, q, st(p + q)), SEITE(p, r, 'gegenkathete', r, q, st(r + q)), SEITE(p, r, 'ankathete', p, r, st(p + r))] })); },
    () => { const c = wahl(HYP_F), w = wahl(GRAD_G), rolle = wahl(['geg', 'ank']);
      const t = rolle === 'geg' ? `sin ${g(w)} = x : ${c}` : `cos ${g(w)} = x : ${c}`, falsch = rolle === 'geg' ? [[`cos ${g(w)} = x : ${c}`, KV], [`sin ${g(w)} = ${c} : x`, BU], [`tan ${g(w)} = x : ${c}`, HF]] : [[`sin ${g(w)} = x : ${c}`, KV], [`cos ${g(w)} = ${c} : x`, BU], [`tan ${g(w)} = x : ${c}`, HF]];
      return OHNE(aw('Kreuze die passende Gleichung für x an.', [opt(t, true), ...falsch.map(([x, fv]) => opt(x, false, fv))], hS1M,
        { bild: rdH(c, w, { namen: wahl(NAMEN_M), seiten: false, hyp: c, wp: w, [rolle]: 'x', dreh: drehG(), spiegel: sp() }), nachweis: [FREI(`x ist die ${rolle === 'geg' ? 'Gegenkathete' : 'Ankathete'} zu ${w}°, ${c} cm die Hypotenuse`)] })); },
    () => wahl([
      () => OHNE(aw(Z('Im rechtwinkligen Dreieck ist α ein spitzer Winkel.', 'Begründe: sin α ist immer kleiner als 1.'), [opt('Die Gegenkathete ist immer kürzer als die Hypotenuse.', true), opt('Die Hypotenuse ist kürzer als die Gegenkathete.', false, HF), opt('Die Gegenkathete ist immer kürzer als die Ankathete.', false, KV), opt('sin α ist ein Winkel, und Winkel sind kleiner als 1.', false, null)], hS1M, { nachweis: [FREI('Die Hypotenuse ist die längste Seite im rechtwinkligen Dreieck')] })),
      () => OHNE(aw(Z('Im rechtwinkligen Dreieck ist α ein spitzer Winkel.', 'Beurteile: tan α ist immer kleiner als 1.'), [opt('Stimmt nicht. Ist α größer als 45°, ist die Gegenkathete länger als die Ankathete. Dann ist tan α größer als 1.', true), opt('Stimmt. Die Hypotenuse ist die längste Seite.', false, HF), opt('Stimmt. Jedes Seitenverhältnis ist kleiner als 1.', false, BU)], hS1M, { nachweis: [FREI('tan 60° = √3 ist größer als 1')] })),
      () => OHNE(aw(Z('Im rechtwinkligen Dreieck sind α und β die spitzen Winkel.', 'Begründe: sin α = cos β.'), [opt('Die Gegenkathete von α ist die Ankathete von β. Die Hypotenuse ist dieselbe.', true), opt('α und β sind gleich groß.', false, KV), opt('Sinus und Kosinus sind in jedem rechtwinkligen Dreieck gleich groß, also auch hier.', false, KV)], hS1M, { nachweis: [FREI('Die Kathete gegenüber α liegt an β an')] })),
    ])(),
  ]);
  const hS1E = H('E', 'Sinus, Kosinus und Tangens gelten nur im rechtwinkligen Dreieck. Suche das Teildreieck mit dem rechten Winkel, in dem der Winkel liegt.');
  S(S1, 'E', [
    () => { const b = wahl([6, 7, 8]), w = wahl([50, 55, 60, 65]), c = wahl([8, 9, 10]), D = [b * cosG(w), 0], Cp = [b * cosG(w), b * sinG(w)];
      if (c < D[0] + 2) return null;
      const B = figur({ punkte: { A: [0, 0], B: [c, 0], C: Cp, D }, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D', { stil: 'hilfs' }]], winkel: [RECHT('D', 'B', 'C'), ['A', 'B', 'C', { n: 'α' }]] });
      return OHNE(aw('Kreuze an: sin α = …', [opt(`${st('CD')} : ${st('AC')}`, true), opt(`${st('CD')} : ${st('AB')}`, false, OR), opt(`${st('AD')} : ${st('AC')}`, false, KV), opt(`${st('BC')} : ${st('AB')}`, false, OR)], hS1E,
        { bild: B, nachweis: [VERH('sin', 'A', 'D', 'C', `${st('CD')} : ${st('AC')}`)] })); },
    () => { const k = wahl([1, 2, 3, 4]), a = 3 * k, b = 4 * k, c = 5 * k, h = 2.4 * k, ad = 3.2 * k;
      const E = { A: [0, 0], B: [c, 0], C: [ad, h], D: [ad, 0] };
      return OHNE(luecken(Z('Bestimme sin α im großen Dreieck ABC.', 'Berechne damit ohne Taschenrechner die Länge der Höhe ' + st('CD') + '.', 'sin α = {{s}}', `${st('CD')} = {{h}} cm`), { s: lk(0.6 === a / c ? '0,6' : n2t(a / c), [[n2t(b / c), KV], [n2t(runde(c / a, 3)), BU]]), h: lk(n2t(h), [[n2t(b * 0.8), KV], [n2t(a * 0.6), HF]]) }, hS1E,
        { bild: figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D', { stil: 'hilfs' }]], winkel: [RECHT('C', 'A', 'B'), RECHT('D', 'B', 'C'), ['A', 'B', 'C', { n: 'α' }]], masse: [M('A', 'B', c), M('B', 'C', a), M('A', 'C', b)] }),
          nachweis: [RG(`${a} : ${c} = {{s}}`, `${b} · {{s}} = {{h}}`), MASS('C', 'D', 'h')] })); },
    () => { const l = [['sin α = cos β', true], ['tan α = sin α : cos α', true], ['sin α + cos α = 1', false, null], ['sin α = sin β', false, KV], ['tan α · tan β = 1', true]];
      return OHNE(aussagen(Z('Im rechtwinkligen Dreieck ABC liegt der rechte Winkel bei C.', AUFTRAG_AUSSAGEN(l)), mische(l), hS1E, { bild: rd(wahl([5, 6, 7]), wahl([3, 4]), { seiten: true, wp: { n: 'α' }, wq: { n: 'β' }, dreh: drehG() }), nachweis: [AUSSAGEN, RG('sin 30° = cos 60°', 'tan 30° = sin 30° : cos 30°', 'tan 30° · tan 60° = 1')] })); },
    () => { const kk = kind(), n = wahl(NAMEN_M), [p, q, r] = n, w = wn(p), v = vM(n);
      return OHNE(aw(Z(`${kk} stellt für das Dreieck auf: tan ${w} = ${umgedreht(v.tan)}`, 'Beurteile.'), [opt(`Stimmt nicht. Richtig ist tan ${w} = ${v.tan}.`, true), opt('Stimmt.', false, BU), opt(`Stimmt nicht. Richtig ist tan ${w} = ${v.sin}.`, false, HF)], hS1E,
        { bild: bildM(n, { wp: { n: w } }), nachweis: [VERH('tan', p, r, q, v.tan)] })); },
    () => { const c = wahl([10, 20, 5, 15]), [s, co] = [0.6, 0.8];
      return OHNE(luecken(Z(`Im Dreieck ABC liegt der rechte Winkel bei C. Es gilt sin α = ${n2t(s)} und c = ${c} cm.`, 'Berechne ohne Taschenrechner:', 'a = {{a}} cm', 'b = {{b}} cm', 'tan α = {{t}}'), { a: lk(L1(runde(c * s, 3)), [[L1(runde(c * co, 3)), KV], [L1(runde(c / s, 3)), FU]]), b: lk(L1(runde(c * co, 3)), [[L1(runde(c * s, 3)), KV]]), t: lk(L1(runde(s / co, 3)), [[L1(runde(co / s, 3)), BU]]) }, hS1E,
        { nachweis: [RG(`${c} · ${n2t(s)} = {{a}}`, `{{a}}² + {{b}}² = ${c}²`, '{{a}} : {{b}} = {{t}}')] })); },
    () => OHNE(aw('Begründe: Für jeden spitzen Winkel α im rechtwinkligen Dreieck gilt (sin α)² + (cos α)² = 1.', [opt('(a : c)² + (b : c)² = (a² + b²) : c². Nach dem Satz des Pythagoras ist a² + b² = c², also ergibt sich 1.', true), opt('sin α + cos α = 1, also gilt das auch für die Quadrate.', false, null), opt('Es gilt sin α = cos α, also ist jeder Summand 1 : 2.', false, KV), opt('Der Taschenrechner zeigt für 30° genau 1 an. Ein Beispiel reicht als Begründung, also gilt es für jeden Winkel.', false, null)], hS1E, { nachweis: [RG('(sin 30°)² + (cos 30°)² = 1', '(sin 50°)² + (cos 50°)² = 1')] })),
  ]);

  // ================= S2: Werte und Winkel mit dem Taschenrechner =================
  const hS2F = H('F', 'Der Taschenrechner muss auf DEG stehen. Tippe sin, cos oder tan und dann den Winkel. Für einen Winkel tippst du SHIFT und dann sin, cos oder tan.',
    ['sin 30° = 0,5', 'cos 60° = 0,5'], 'Prüfe zuerst, ob oben im Display D oder DEG steht.');
  const wertF = (f, w, st2 = 2) => { const fk = { sin: sinG, cos: cosG, tan: tanG }[f], fr = { sin: sinR, cos: cosR, tan: tanR }[f], an = { sin: cosG, cos: sinG, tan: (x) => 1 / tanG(x) }[f];
    return zr(Z(`Berechne ${f} ${g(w)} mit dem Taschenrechner.`, st2 === 2 ? RUNDE2 : RUNDE), fk(w), [[fr(w), BM], [an(w), f === 'tan' ? BU : KV]], hS2F, { bild: rd(cosG(w) * 6, sinG(w) * 6, { wp: w, spiegel: sp() }), nachweis: [RU(`${f} ${g(w)}`, null, st2)] }, st2); };
  const winkelF = (f, x, hilfen, bild, extra = '') => { const fk = { sin: asinG, cos: acosG, tan: atanG }[f], fr = { sin: asinR, cos: acosR, tan: atanR }[f], an = { sin: acosG, cos: asinG, tan: (y) => atanG(1 / y) }[f];
    return zr(Z(`Es gilt ${f} α = ${n2t(x)}.`, `Berechne den Winkel α.${extra}`, RUNDE), fk(x), [[x, UV], [fr(x), BM], [an(x), KV]], hilfen, { einheit: '°', bild, nachweis: [RU(`${f}⁻¹(${n2t(x)})`)] }); };
  S(S2, 'F', [
    () => wertF('sin', wahl(GRAD_F)),
    () => wertF('cos', wahl(GRAD_F)),
    () => wertF('tan', wahl(GRAD_F.filter((w) => w !== 45))),
    () => { const ws = mische([20, 25, 35, 40, 50, 55, 65, 70]).slice(0, 3).sort((x, y) => x - y);
      return TR(tabelle(Z('Berechne mit dem Taschenrechner.', RUNDE2), ['Winkel', 'sin', 'cos'], ws.map((w, i) => [g(w), L(`s${i}`), L(`c${i}`)]),
        Object.fromEntries(ws.flatMap((w, i) => [[`s${i}`, lr(sinG(w), [[cosG(w), KV], [sinR(w), BM]], 2)], [`c${i}`, lr(cosG(w), [[sinG(w), KV], [cosR(w), BM]], 2)]])), hS2F,
        { bild: rd(6 * cosG(ws[1]), 6 * sinG(ws[1]), { wp: ws[1], spiegel: sp() }), nachweis: ws.flatMap((w, i) => [RU(`sin ${g(w)}`, `s${i}`, 2), RU(`cos ${g(w)}`, `c${i}`, 2)]) })); },
    () => { const [f, x] = wahl([['sin', 0.4], ['sin', 0.7], ['cos', 0.3], ['cos', 0.6], ['tan', 1.5], ['tan', 0.8], ['sin', 0.9]]);
      return winkelF(f, x, hS2F, rd(5, 5 * ({ sin: Math.tan(Math.asin(x)), cos: Math.tan(Math.acos(x)), tan: x }[f]), { wp: 'α', spiegel: sp() }), '\nTippe dazu SHIFT und dann ' + f + '.'); },
    () => { const w = wahl([30, 60]), r = n2t(runde(sinG(w), 2)), rad = n2t(runde(sinR(w), 2)), co = n2t(runde(cosG(w), 2));
      return TR(aw(`Kreuze den richtigen Wert für sin ${g(w)} an.`, [opt(r, true), opt(rad, false, BM), opt(co, false, KV)], hS2F, { bild: rd(6 * cosG(w), 6 * sinG(w), { wp: w }), nachweis: [RU(`sin ${g(w)}`, null, 2)] })); },
  ]);
  const hS2G = H('G', 'Wert berechnen: sin, cos oder tan und dann den Winkel tippen. Winkel berechnen: die Umkehrtaste sin⁻¹, cos⁻¹ oder tan⁻¹ nehmen. Der Rechner steht auf DEG.',
    ['tan 45° = 1', 'Aus cos α = 0,5 folgt α = cos⁻¹(0,5) = 60°.'], 'Für einen Winkel brauchst du SHIFT vor sin, cos oder tan.');
  S(S2, 'G', [
    () => { const a = wertF('sin', wahl(GRAD_G)); if (a) { a.hilfen = hS2G; delete a.bild; } return a; },
    () => { const a = wertF('cos', wahl(GRAD_G)); if (a) a.hilfen = hS2G; return a; },
    () => { const f = wahl(['cos', 'sin']), x = wahl([0.35, 0.45, 0.65, 0.85, 0.55]), w = f === 'sin' ? asinG(x) : acosG(x); return winkelF(f, x, hS2G, rd(5 * cosG(w), 5 * sinG(w), { wp: 'α', dreh: drehG() })); },
    () => { const ws = mische(GRAD_G).slice(0, 3).sort((x, y) => x - y);
      return TR(tabelle(Z('Berechne mit dem Taschenrechner.', RUNDE2), ['Winkel', 'tan'], ws.map((w, i) => [g(w), L(`t${i}`)]), Object.fromEntries(ws.map((w, i) => [`t${i}`, lr(tanG(w), [[tanR(w), BM], [1 / tanG(w), BU]], 2)])), hS2G,
        { nachweis: ws.map((w, i) => RU(`tan ${g(w)}`, `t${i}`, 2)) })); },
    () => winkelF('tan', wahl([1.8, 2.5, 0.6, 0.4, 3.2, 1.2]), hS2G, rd(4, 4, { wp: 'α', dreh: drehG() })),
    () => { const kk = kind(), w = wahl([40, 50, 70, 20, 35]), rad = runde(sinR(w), 4);
      return TR(aw(Z(`${kk} tippt sin ${w} und erhält ${n2t(rad)}.`, 'Beurteile.'), [opt(`Stimmt nicht.\nDer Rechner steht nicht auf DEG.\nRichtig ist sin ${g(w)} ≈ ${n2t(runde(sinG(w), 2))}.`, true), opt('Stimmt.\nDer Rechner rechnet immer richtig.\nDie Einstellung spielt keine Rolle.', false, BM), opt(`Stimmt nicht.\nRichtig ist sin ${g(w)} ≈ ${n2t(runde(cosG(w), 2))}.`, false, KV)], hS2G,
        { nachweis: [RU(`sin ${g(w)}`, null, 2), FREI(`sin ${w} im Bogenmaß ist ${n2t(rad)}`)] })); },
  ]);
  const hS2M = H('M', 'Wert: Funktion und Winkel tippen. Winkel: Umkehrtaste (SHIFT sin, cos oder tan) auf das Seitenverhältnis anwenden. Achte auf DEG für das Gradmaß.',
    'Tippe den Bruch in Klammern hinter die Umkehrtaste, zum Beispiel sin⁻¹(5 : 8).');
  S(S2, 'M', [
    () => { const w = wahl(GRAD_M), f = wahl(['sin', 'cos', 'tan']); const a = wertF(f, w); if (a) { a.hilfen = hS2M; delete a.bild; } return a; },
    () => { const [z, n] = wahl([[5, 8], [3, 7], [7, 9], [4, 11], [9, 13], [2, 9]]), f = wahl(['sin', 'cos']), x = z / n, fk = f === 'sin' ? asinG : acosG;
      return zr(Z(`In einem rechtwinkligen Dreieck gilt ${f} α = ${z} : ${n}.`, 'Berechne α.', RUNDE), fk(x), [[x, UV], [f === 'sin' ? acosG(x) : asinG(x), KV], [fk(n / z <= 1 ? n / z : 0.5), BU]], hS2M, { einheit: '°', nachweis: [RU(`${f}⁻¹(${z} : ${n})`)] }); },
    () => { const s = wahl([0.25, 0.35, 0.15, 0.45]), c = wahl([0.9, 0.75, 0.65, 0.55]), t = wahl([3, 2.4, 1.6, 4]);
      return TR(tabelle(Z('Berechne die Winkel.', RUNDE), ['Gleichung', 'Winkel'], [[`sin α = ${n2t(s)}`, L('a')], [`cos β = ${n2t(c)}`, L('b')], [`tan γ = ${n2t(t)}`, L('c')]],
        { a: lr(asinG(s), [[acosG(s), KV], [asinR(s), BM]]), b: lr(acosG(c), [[asinG(c), KV]]), c: lr(atanG(t), [[atanR(t), BM]]) }, hS2M, { nachweis: [RU(`sin⁻¹(${n2t(s)})`, 'a'), RU(`cos⁻¹(${n2t(c)})`, 'b'), RU(`tan⁻¹(${n2t(t)})`, 'c')] })); },
    () => { const [x, w1] = [wahl([7, 9, 12, 6.5]), wahl(GRAD_M)], [y, w2] = [wahl([8, 15, 4.5, 11]), wahl(GRAD_G)];
      if (!klarSt(x * cosG(w1), 1) || !klarSt(y / tanG(w2), 1)) return null;
      return TR(luecken(Z('Berechne.', RUNDE, `${n2t(x)} · cos ${g(w1)} ≈ {{p}}`, `${n2t(y)} : tan ${g(w2)} ≈ {{q}}`), { p: lr(x * cosG(w1), [[x * sinG(w1), KV], [x * cosR(w1), BM]]), q: lr(y / tanG(w2), [[y * tanG(w2), FU]]) }, hS2M,
        { nachweis: [RU(`${n2t(x)} · cos ${g(w1)}`, 'p'), RU(`${n2t(y)} : tan ${g(w2)}`, 'q')] })); },
    () => { const [s, c, t] = wahl([[0.8, 0.6, '1,33'], [0.6, 0.8, '0,75'], [0.28, 0.96, '0,29']]), w = asinG(s);
      return TR(luecken(Z(`Für einen spitzen Winkel α gilt sin α = ${n2t(s)}.`, 'Berechne zuerst α mit der Umkehrtaste. Berechne dann cos α und tan α.', RUNDE2, 'cos α ≈ {{c}}', 'tan α ≈ {{t}}'), { c: lr(c, [[1 - s, null], [s, KV]], 2), t: lr(s / c, [[c / s, BU]], 2) }, hS2M,
        { nachweis: [RU(`cos(sin⁻¹(${n2t(s)}))`, 'c', 2), RU(`tan(sin⁻¹(${n2t(s)}))`, 't', 2), FREI(`α ≈ ${n2t(runde(w, 1))}°, tan α ≈ ${t}`)] })); },
    () => { const [w1, w2] = wahl([[20, 40], [25, 50], [30, 60], [35, 70]]), kk = kind();
      return TR(aw(Z(`${kk} behauptet: sin ${g(w2)} = 2 · sin ${g(w1)}.`, 'Beurteile mit dem Taschenrechner.'), [opt(`Stimmt nicht. sin ${g(w2)} ≈ ${n2t(runde(sinG(w2), 2))}, aber 2 · sin ${g(w1)} ≈ ${n2t(runde(2 * sinG(w1), 2))}.`, true), opt('Stimmt. Der doppelte Winkel hat den doppelten Sinus.', false, null), opt(`Stimmt nicht. Es gilt sin ${g(w2)} = sin ${g(w1)} + 2.`, false, null)], hS2M, { nachweis: [RU(`sin ${g(w2)}`, null, 2)] })); },
  ]);
  const hS2E = H('E', 'Werte mit sin, cos, tan; Winkel mit der Umkehrtaste. Ohne Taschenrechner hilft das Bild: Bei gleicher Hypotenuse wird die Gegenkathete mit dem Winkel länger.');
  S(S2, 'E', [
    () => { const [z, n] = wahl([[7.5, 4.2], [6.3, 2.8], [3.6, 9.1], [11.4, 5.7]]), x = z / n;
      return zr(Z(`Es gilt tan α = ${n2t(z)} : ${n2t(n)}.`, 'Berechne α.', RUNDE), atanG(x), [[atanG(n / z), BU], [x, UV], [atanR(x), BM]], hS2E, { einheit: '°', nachweis: [RU(`tan⁻¹(${n2t(z)} : ${n2t(n)})`)] }); },
    () => { const w = wahl([35, 52, 18, 71, 44]);
      return TR(zl0(Z(`Berechne (sin ${g(w)})² + (cos ${g(w)})².`, 'Probiere es auch mit anderen Winkeln.'), 1, [[runde(sinG(w) + cosG(w), 2), null]], hS2E, { nachweis: [WERT(`(sin ${g(w)})² + (cos ${g(w)})²`)] })); },
    () => { const w = wahl([25, 32, 48, 61, 17]);
      return TR(zl0(Z(`Bestimme den spitzen Winkel α mit sin α = cos ${g(w)}.`, 'Nutze den Taschenrechner.'), 90 - w, [[w, KV], [180 - w, WS]], hS2E, { einheit: '°', nachweis: [WERT(`sin⁻¹(cos ${g(w)})`)] })); },
    () => { const [w1, w2] = wahl([[40, 50], [20, 70], [35, 55], [10, 30]]);
      return OHNE(aw(`Begründe ohne Taschenrechner: sin ${g(w2)} ist größer als sin ${g(w1)}.`, [opt('Zeichne zwei rechtwinklige Dreiecke mit gleicher Hypotenuse. Beim größeren Winkel ist die Gegenkathete länger, also ist der Sinus größer.', true), opt(`sin ${g(w2)} = sin ${g(w1)} + sin ${g(w2 - w1)}.`, false, null), opt('Der Sinus ist bei allen spitzen Winkeln gleich.', false, null), opt(`Beim größeren Winkel ist die Ankathete länger.`, false, KV)], hS2E, { nachweis: [FREI('Bei fester Hypotenuse wächst die Gegenkathete mit dem Winkel')] })); },
    () => { const xs = mische([0.2, 0.5, 0.9, 0.3, 0.75]).slice(0, 3);
      return TR(tabelle(Z('Berechne die Winkel α und β.', RUNDE), ['Wert', 'sin α = Wert', 'cos β = Wert'], xs.map((x, i) => [n2t(x), L(`s${i}`), L(`c${i}`)]),
        Object.fromEntries(xs.flatMap((x, i) => [[`s${i}`, lr(asinG(x), [[asinR(x), BM]])], [`c${i}`, lr(acosG(x), [[asinG(x), KV]])]])), hS2E, { nachweis: xs.flatMap((x, i) => [RU(`sin⁻¹(${n2t(x)})`, `s${i}`), RU(`cos⁻¹(${n2t(x)})`, `c${i}`)]) })); },
    () => { const kk = kind(), x = wahl([1.2, 1.5, 2]);
      return TR(aw(Z(`${kk} soll α mit sin α = ${n2t(x)} berechnen.`, 'Der Taschenrechner zeigt eine Fehlermeldung.', 'Beurteile.'), [opt('Der Rechner hat recht. Im rechtwinkligen Dreieck ist der Sinus nie größer als 1, denn die Gegenkathete ist kürzer als die Hypotenuse.', true), opt('Der Rechner steht falsch. Auf DEG klappt es, denn im Gradmaß gibt es zu jedem Wert einen Winkel mit diesem Sinus.', false, BM), opt(`Es gibt den Winkel. Man muss ${n2t(x)} : 100 tippen.`, false, null), opt('Es gibt den Winkel. Man muss cos⁻¹ nehmen.', false, KV)], hS2E, { nachweis: [FREI('Der Sinus eines Winkels liegt zwischen −1 und 1')] })); },
  ]);

  // ================= R1: Seiten berechnen =================
  const hR1F = H('F', 'Suche die Gleichung mit der gesuchten und einer bekannten Seite. Gegenkathete = Hypotenuse · sin α. Ankathete = Hypotenuse · cos α.',
    ['c = 8 cm, α = 30°: a = 8 · sin 30° = 4. Die Gegenkathete ist 4 cm lang.', 'b = 10 cm, α = 45°: a = 10 · tan 45° = 10. Die Gegenkathete ist 10 cm lang.'],
    'Tippe die Rechnung so in den Taschenrechner, wie sie dasteht.');
  // Dreieck ABC, rechter Winkel bei C, α bei A: a = BC (gegen), b = AC (an), c = AB (hyp).
  const r1 = (art, w, x, hilfen, { formel = true, dreh = 0, sp0 = sp(), text = null, e = 'cm' } = {}) => {
    // art: 'a_c' (a aus c), 'b_c', 'a_b' (a aus b), 'c_a', 'c_b', 'b_a'
    const daten = {
      a_c: [x * cosG(w), x * sinG(w), { hyp: x, geg: 'a' }, x * sinG(w), `a = ${n2t(x)} · sin ${g(w)}`, [[x * cosG(w), KV], [x / sinG(w), FU], [x * sinR(w), BM]], 'Gegenkathete a', ['B', 'C']],
      b_c: [x * cosG(w), x * sinG(w), { hyp: x, ank: 'b' }, x * cosG(w), `b = ${n2t(x)} · cos ${g(w)}`, [[x * sinG(w), KV], [x / cosG(w), FU], [x * cosR(w), BM]], 'Ankathete b', ['A', 'C']],
      a_b: [x, x * tanG(w), { ank: x, geg: 'a' }, x * tanG(w), `a = ${n2t(x)} · tan ${g(w)}`, [[x / tanG(w), FU], [x * sinG(w), HF], [x * tanR(w), BM]], 'Gegenkathete a', ['B', 'C']],
      b_a: [x / tanG(w), x, { geg: x, ank: 'b' }, x / tanG(w), `b = ${n2t(x)} : tan ${g(w)}`, [[x * tanG(w), FU], [x * cosG(w), HF]], 'Ankathete b', ['A', 'C']],
      c_a: [x / tanG(w), x, { geg: x, hyp: 'c' }, x / sinG(w), `c = ${n2t(x)} : sin ${g(w)}`, [[x * sinG(w), FU], [x / cosG(w), KV]], 'Hypotenuse c', ['A', 'B']],
      c_b: [x, x * tanG(w), { ank: x, hyp: 'c' }, x / cosG(w), `c = ${n2t(x)} : cos ${g(w)}`, [[x * cosG(w), FU], [x / sinG(w), KV]], 'Hypotenuse c', ['A', 'B']],
    }[art];
    const [an, ge, masse, loes, rech, fehler, name, [p, q]] = daten;
    return zr(text ?? Z(`Berechne die ${name}.`, formel ? `Rechne: ${rech}` : null, RUNDE), loes, fehler, hilfen,
      { einheit: e, bild: rd(an, ge, { ...masse, wp: w, dreh, spiegel: sp0, e }), nachweis: [RU(rech.split(' = ')[1]), MASS(p, q)] });
  };
  S(R1, 'F', [
    () => r1('a_c', wahl(GRAD_F), wahl(HYP_F), hR1F),
    () => r1('b_c', wahl(GRAD_F), wahl(HYP_F), hR1F),
    () => r1('a_b', wahl([25, 30, 35, 40, 50]), wahl(KAT_F), hR1F),
    () => { const w = wahl(GRAD_F), c = wahl(HYP_F), b = c * cosG(w);
      return TR(luecken(Z('Berechne die Ankathete b.', 'Ergänze zuerst die Rechnung.', `b = {{c}} · cos ${g(w)}`, RUNDE, 'b ≈ {{b}} cm'), { c: lk(c, []), b: lr(b, [[c * sinG(w), KV], [c / cosG(w), FU]]) }, hR1F,
        { bild: rd(c * cosG(w), c * sinG(w), { hyp: c, ank: 'b', wp: w, spiegel: sp() }), nachweis: [RU(`{{c}} · cos ${g(w)}`, 'b'), MASS('A', 'C', 'b')] })); },
    () => { const l = wahl([4, 5, 6, 3.5]), w = wahl([65, 70, 75]), x = l * sinG(w);
      return zr(Z(`Eine Leiter ist ${n2t(l)} m lang.`, `Sie steht im Winkel von ${g(w)} zum Boden.`, 'Berechne die Höhe an der Wand.', RUNDE), x, [[l * cosG(w), KV], [l / sinG(w), FU]], hR1F,
        { einheit: 'm', bild: rd(l * cosG(w), l * sinG(w), { hyp: l, geg: '?', wp: w, seiten: false, ohneName: ['A', 'B', 'C'], e: 'm' }), nachweis: [RU(`${n2t(l)} · sin ${g(w)}`), MASS('B', 'C')] }); },
    () => r1('c_a', wahl([30, 35, 40, 50, 55]), wahl(KAT_F), hR1F),
  ]);
  const hR1G = H('G', 'sin α = Gegenkathete : Hypotenuse, cos α = Ankathete : Hypotenuse, tan α = Gegenkathete : Ankathete. Steht die gesuchte Seite unten im Bruch, teilst du.',
    ['Ankathete 5 cm und Winkel 60°. Gesucht ist die Hypotenuse c. Rechne c = 5 : cos 60° = 10. Die Hypotenuse ist 10 cm lang.', 'c = 12 cm, α = 30°: a = 12 · sin 30° = 6. Die Seite a ist 6 cm lang.'],
    'Schreibe die Gleichung zuerst mit Buchstaben auf.');
  S(R1, 'G', [
    () => r1('a_c', wahl(GRAD_G), wahl(HYP_F), hR1G, { formel: false, dreh: drehG() }),
    () => r1('c_b', wahl(GRAD_G), wahl(KAT_F), hR1G, { formel: false, dreh: drehG() }),
    () => r1('b_a', wahl(GRAD_G), wahl(KAT_F), hR1G, { formel: false, dreh: drehG() }),
    () => { const w = wahl(GRAD_G), c = wahl(HYP_F), x = c * cosG(w);
      return zr(Z('Berechne die Seite a.', RUNDE), x, [[c * sinG(w), KV], [c / cosG(w), FU]], hR1G, { einheit: 'cm', bild: rd(c * cosG(w), c * sinG(w), { namen: ['B', 'A', 'C'], hyp: c, ank: 'a', wp: w, dreh: drehG(), spiegel: sp() }), nachweis: [RU(`${c} · cos ${g(w)}`), MASS('B', 'C')] }); },
    () => { const l = wahl([4, 5, 6, 8, 3.5]), w = wahl([4, 5, 6, 8]), x = l * sinG(w);
      return zr(Z(`Eine Rampe ist ${n2t(l)} m lang.`, `Ihr Steigungswinkel ist ${g(w)}.`, 'Berechne den Höhenunterschied.', RUNDE), x, [[l * cosG(w), KV], [l * tanG(w), HF]], hR1G, { einheit: 'm', nachweis: [RU(`${n2t(l)} · sin ${g(w)}`)] }); },
    () => { const kk = kind(), c = wahl(HYP_F), w = wahl(GRAD_G), richtig = runde(c * sinG(w), 1), falsch = runde(c / sinG(w), 1);
      return ur(Z(`${kk} rechnet: a = ${c} : sin ${g(w)} ≈ ${n2t(falsch)}`, 'Beurteile.'), falsch, richtig, FU, [[c * cosG(w), KV]], hR1G,
        { term: `${c} · sin ${g(w)}`, einheit: 'cm', taschenrechner: true, bild: rd(c * cosG(w), c * sinG(w), { hyp: c, geg: 'a', wp: w, dreh: drehG() }) }); },
  ]);
  const hR1M = H('M', 'Bestimme die Rolle der bekannten und der gesuchten Strecke zum gegebenen Winkel. Wähle die Funktion, in der beide vorkommen, und stelle nach der gesuchten Strecke um.',
    'Gleichung mit Buchstaben, dann umstellen, dann einsetzen.');
  const mBild = (n, an, ge, o) => rd(an, ge, { namen: n, seiten: false, dreh: drehG(), spiegel: sp(), ...o });
  S(R1, 'M', [
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, c = wahl([7.4, 8.6, 9.2, 6.5, 11.3]), w = wahl(GRAD_M);
      return zr(Z(`Berechne die Länge der Strecke ${st(r + q)}.`, RUNDE), c * sinG(w), [[c * cosG(w), KV], [c / sinG(w), FU]], hR1M, { einheit: 'cm', bild: mBild(n, c * cosG(w), c * sinG(w), { hyp: c, geg: '?', wp: w }), nachweis: [RU(`${n2t(c)} · sin ${g(w)}`), MASS(r, q)] }); },
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, b = wahl([5.2, 6.8, 4.5, 7.3]), w = wahl(GRAD_M);
      return zr(Z(`Berechne die Länge der Strecke ${st(p + q)}.`, RUNDE), b / cosG(w), [[b * cosG(w), FU], [b / sinG(w), KV]], hR1M, { einheit: 'cm', bild: mBild(n, b, b * tanG(w), { ank: b, hyp: '?', wp: w }), nachweis: [RU(`${n2t(b)} : cos ${g(w)}`), MASS(p, q)] }); },
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, c = wahl([9.5, 12.4, 10.8, 8.7]), w = wahl(GRAD_M);
      if (!klarSt(c * sinG(w), 1) || !klarSt(c * cosG(w), 1)) return null;
      return TR(luecken(Z('Berechne die Längen der beiden Katheten.', RUNDE, `${st(r + q)} ≈ {{x}} cm`, `${st(p + r)} ≈ {{y}} cm`), { x: lr(c * sinG(w), [[c * cosG(w), KV], [c / sinG(w), FU]]), y: lr(c * cosG(w), [[c * sinG(w), KV], [c / cosG(w), FU]]) }, hR1M,
        { bild: mBild(n, c * cosG(w), c * sinG(w), { hyp: c, wp: w }), nachweis: [RU(`${n2t(c)} · sin ${g(w)}`, 'x'), RU(`${n2t(c)} · cos ${g(w)}`, 'y'), MASS(r, q, 'x'), MASS(p, r, 'y')] })); },
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, b = wahl([4.6, 5.5, 7.2, 3.8]), w = wahl(GRAD_M);
      return zr(Z(`Berechne die Länge der Strecke ${st(r + q)}.`, RUNDE), b * tanG(w), [[b / tanG(w), FU], [b * sinG(w), HF]], hR1M, { einheit: 'cm', bild: mBild(n, b, b * tanG(w), { ank: b, geg: '?', wp: w }), nachweis: [RU(`${n2t(b)} · tan ${g(w)}`), MASS(r, q)] }); },
    () => { const l = wahl([45, 60, 80, 50]), w = wahl([48, 52, 56, 62]), hand = wahl([1.2, 1.5, 1.4]), x = l * sinG(w) + hand;
      return zrm(Z(`Eine Drachenschnur ist ${l} m lang und straff gespannt.`, `Sie bildet mit dem Boden einen Winkel von ${g(w)}.`, `Die Hand hält die Schnur ${n2t(hand)} m über dem Boden.`, 'Berechne, wie hoch der Drachen fliegt.', ENDE), x, [[l * sinG(w), SS], [l * cosG(w) + hand, KV]], hR1M, { einheit: 'm', nachweis: [RU(`${l} · sin ${g(w)} + ${n2t(hand)}`)] }); },
    () => { const s = wahl([18, 24, 30, 15]), w = wahl([32, 35, 38, 42]), h = s * tanG(w), grenze = wahl([Math.floor(h / 5) * 5, Math.ceil(h / 5) * 5]), kk = kind();
      if (Math.abs(h - grenze) < 0.6) return null;
      const hoeher = h > grenze;
      return TR(aw(Z(`Ein Turm wirft einen ${s} m langen Schatten. Die Sonnenstrahlen treffen unter ${g(w)} auf den Boden.`, `${kk} behauptet: Der Turm ist höher als ${grenze} m.`, 'Beurteile.'),
        [opt(`${hoeher ? 'Stimmt' : 'Stimmt nicht'}. Der Turm ist etwa ${n2t(runde(h, 1))} m hoch.`, true), opt(`${hoeher ? 'Stimmt nicht' : 'Stimmt'}. Der Turm ist etwa ${n2t(runde(s * sinG(w), 1))} m hoch.`, false, HF), opt(`${hoeher ? 'Stimmt nicht' : 'Stimmt'}. Der Turm ist etwa ${n2t(runde(s / tanG(w), 1))} m hoch.`, false, FU)], hR1M,
        { nachweis: [RU(`${s} · tan ${g(w)}`)] })); },
  ]);
  const hR1E = H('E', 'Zeichne eine Skizze mit dem rechtwinkligen Dreieck und ordne die Größen zu. Rechne mit ungerundeten Zwischenergebnissen und runde erst am Ende.');
  S(R1, 'E', [
    () => { const d = wahl([850, 1200, 640, 960]), w = wahl([18, 22, 26, 31]);
      return zr(Z(`Eine Seilbahn überwindet eine waagrechte Entfernung von ${d} m.`, `Das Seil steigt gleichmäßig unter ${g(w)} an.`, 'Berechne die Länge des Seils.', RUNDE), d / cosG(w), [[d * cosG(w), FU], [d / sinG(w), KV]], hR1E, { einheit: 'm', nachweis: [RU(`${d} : cos ${g(w)}`)] }); },
    () => { const d = wahl([12, 15, 9.5, 14]), w = wahl([24, 28, 33, 37]), u = 2 * (d * cosG(w) + d * sinG(w));
      return zrm(Z(`Die Diagonale eines Rechtecks ist ${n2t(d)} cm lang.`, `Sie bildet mit der längeren Seite einen Winkel von ${g(w)}.`, 'Berechne den Umfang des Rechtecks.', ENDE), u, [[d * cosG(w) + d * sinG(w), HF], [d * cosG(w) * d * sinG(w), 'umfang-flaeche-verwechselt']], hR1E, { einheit: 'cm', nachweis: [RU(`2 · (${n2t(d)} · cos ${g(w)} + ${n2t(d)} · sin ${g(w)})`)] }); },
    () => { const [rolle, f] = wahl([['Ankathete', 'cos'], ['Gegenkathete', 'sin']]);
      return OHNE(aw(Z(`Im Bild ist die Hypotenuse e lang, der Winkel heißt φ.`, `Kreuze den Term für die ${rolle} x an.`), [opt(`e · ${f} φ`, true), opt(`e · ${f === 'sin' ? 'cos' : 'sin'} φ`, false, KV), opt(`e : ${f} φ`, false, FU), opt(`e · tan φ`, false, HF)], hR1E,
        { bild: rd(6 * cosG(40), 6 * sinG(40), { namen: ['P', 'Q', 'R'], seiten: false, hyp: 'e', [rolle === 'Ankathete' ? 'ank' : 'geg']: 'x', wp: { n: 'φ' }, dreh: drehG() }), nachweis: [FREI(`x ist die ${rolle} zu φ, e die Hypotenuse`)] })); },
    () => { const kk = kind(), c = wahl([10, 12, 15, 8]), w = wahl([47, 53, 37, 43]), gr = runde(sinG(w), 1), falsch = c * gr, richtig = c * sinG(w);
      if (Math.abs(runde(falsch, 1) - runde(richtig, 1)) < 0.15) return null;
      return TR(aw(Z(`${kk} soll a = ${c} · sin ${g(w)} berechnen.`, `${kk} rundet zuerst sin ${g(w)} auf ${n2t(gr)} und erhält a = ${n2t(runde(falsch, 1))} cm.`, 'Beurteile.'),
        [opt(`Zu früh gerundet. Mit dem ganzen Wert im Rechner ist a ≈ ${n2t(runde(richtig, 1))} cm.`, true), opt('Alles richtig. Man darf jederzeit runden.', false, ZR), opt(`Falsch gerechnet. Richtig ist a = ${c} : sin ${g(w)} ≈ ${n2t(runde(c / sinG(w), 1))} cm.`, false, FU)], hR1E,
        { nachweis: [RU(`${c} · sin ${g(w)}`)] })); },
    () => { const km = wahl([3, 4, 2.5, 5]), w = wahl([9, 11, 12, 14]), h = km * 1000 * tanG(w);
      if (!klarSt(h, 1)) return null;
      return zr(Z(`Ein Flugzeug steigt nach dem Start gerade unter ${g(w)} an.`, `Es hat am Boden gemessen ${n2t(km)} km zurückgelegt.`, 'Berechne seine Höhe in Metern.', RUNDE), h, [[km * tanG(w), SF], [km * 1000 * sinG(w), HF]], hR1E, { einheit: 'm', nachweis: [RU(`${km * 1000} · tan ${g(w)}`)] }); },
    () => { const c = wahl([10, 20]), [w1, w2] = wahl([[30, 60], [20, 40], [25, 50]]);
      return TR(aw(Z(`Die Hypotenuse bleibt ${c} cm lang. Der Winkel α wird von ${g(w1)} auf ${g(w2)} verdoppelt.`, 'Beurteile: Die Gegenkathete wird doppelt so lang.'),
        [opt(`Stimmt nicht. Sie wächst von ${n2t(runde(c * sinG(w1), 1))} cm auf ${n2t(runde(c * sinG(w2), 1))} cm, also weniger als doppelt.`, true), opt('Stimmt. Doppelter Winkel heißt doppelte Seite.', false, null), opt(`Stimmt nicht. Sie bleibt gleich lang, denn c bleibt gleich.`, false, HF)], hR1E, { nachweis: [RU(`${c} · sin ${g(w2)}`)] })); },
  ]);

  // ================= R2: Winkel berechnen, Sachaufgaben =================
  const hR2F = H('F', 'Bilde das Verhältnis der beiden bekannten Seiten. Tippe dann SHIFT und sin, cos oder tan.',
    ['a = 4 cm, c = 8 cm: sin α = 4 : 8 = 0,5. sin⁻¹(0,5) = 30. Also ist α = 30°.', 'a = 5 cm, b = 5 cm: tan α = 5 : 5 = 1. tan⁻¹(1) = 45. Also ist α = 45°.'],
    'Welche zwei Seiten sind bekannt? Gegenkathete und Hypotenuse gehören zu sin.');
  const r2 = (f, an, ge, hilfen, { formel = true, dreh = 0, namen = ['A', 'B', 'C'], seiten = true, text = null } = {}) => {
    const hy = Math.hypot(an, ge), [p, q, r] = namen;
    const [z, n, masse] = { sin: [ge, hy, { geg: ge, hyp: hy }], cos: [an, hy, { ank: an, hyp: hy }], tan: [ge, an, { geg: ge, ank: an }] }[f];
    const x = z / n, w = { sin: asinG, cos: acosG, tan: atanG }[f](x), fehler = [[x, UV], [{ sin: acosG, cos: asinG, tan: (y) => atanG(1 / y) }[f](x), KV], [{ sin: asinR, cos: acosR, tan: atanR }[f](x), BM]];
    const zn = (v) => (Number.isInteger(v) || Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? n2t(v) : null);
    if (!zn(z) || !zn(n)) return null;
    return zr(text ?? Z('Berechne den Winkel α.', formel ? `Rechne: ${f} α = ${n2t(z)} : ${n2t(n)}` : null, RUNDE), w, fehler, hilfen,
      { einheit: '°', bild: rd(an, ge, { namen, seiten, ...masse, wp: 'α', dreh, spiegel: sp() }), nachweis: [RU(`${f}⁻¹(${n2t(z)} : ${n2t(n)})`), WMASS(p, q, r)] });
  };
  const hypGanz = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]];
  S(R2, 'F', [
    () => { const c = wahl([6, 8, 10, 12]), a = wahl([3, 4, 5, 7].filter((x) => x < c)); return r2('sin', Math.sqrt(c * c - a * a), a, hR2F); },
    () => { const c = wahl([6, 8, 10, 12]), b = wahl([3, 4, 5, 7].filter((x) => x < c)); return r2('cos', b, Math.sqrt(c * c - b * b), hR2F); },
    () => r2('tan', wahl([4, 5, 6, 7, 8]), wahl([3, 4, 5, 6, 7]), hR2F),
    () => { const w = wahl(GRAD_F);
      return OHNE(zl0(Z(`Der Winkel α ist ${g(w)} groß.`, 'Berechne den Winkel β.'), 90 - w, [[180 - w, WS], [180 - 90 - 2 * w > 0 ? 180 - 90 - 2 * w : null, null]], H('F', 'Im rechtwinkligen Dreieck sind α und β zusammen 90°.', ['α = 30°: β = 90° − 30° = 60°', 'α = 55°: β = 90° − 55° = 35°'], 'Rechne 90° minus α.'),
        { einheit: '°', bild: rd(6 * cosG(w), 6 * sinG(w), { wp: w, wq: 'β', spiegel: sp() }), nachweis: [RG(`90 − ${w} = ${90 - w}`), WMASS('B', 'C', 'A')] })); },
    () => { const l = wahl([4, 5, 6]), d = wahl([1.2, 1.5, 1.8, 1]), w = acosG(d / l);
      return zr(Z(`Eine Leiter ist ${l} m lang.`, `Unten steht sie ${n2t(d)} m von der Wand entfernt.`, 'Berechne den Winkel zwischen Leiter und Boden.', RUNDE), w, [[asinG(d / l), KV], [d / l, UV]], hR2F,
        { einheit: '°', bild: rd(d, Math.sqrt(l * l - d * d), { hyp: l, ank: d, wp: '?', seiten: false, ohneName: ['A', 'B', 'C'], e: 'm' }), nachweis: [RU(`cos⁻¹(${n2t(d)} : ${l})`), WMASS('A', 'B', 'C')] }); },
    () => { const [a, c, w] = wahl([[4, 8, 30], [5, 10, 30], [3, 6, 30], [6, 12, 30]]);
      return TR(luecken(Z('Berechne den Winkel α.', `sin α = ${a} : ${c} = {{q}}`, 'α = {{w}}°'), { q: lk('0,5', [['2', BU]]), w: lk(w, [['0,5', UV], [60, KV]]) }, hR2F,
        { bild: rd(Math.sqrt(c * c - a * a), a, { geg: a, hyp: c, wp: 'α', spiegel: sp() }), nachweis: [RG(`${a} : ${c} = {{q}}`, 'sin {{w}}° = {{q}}'), WMASS('A', 'B', 'C', 'w')] })); },
  ]);
  const hR2G = H('G', 'Zwei Seiten bekannt: Verhältnis bilden und die Umkehrtaste nehmen. Den zweiten spitzen Winkel bekommst du mit 90° minus dem ersten.',
    ['a = 3 cm, b = 4 cm: tan α = 3 : 4. Also α = tan⁻¹(0,75) ≈ 36,9°. β ≈ 90° − 36,9° = 53,1°.', 'a = 4 cm, c = 8 cm: sin α = 4 : 8 = 0,5. Also α = 30° und β = 60°.'],
    'Schreibe an die bekannten Seiten H, G oder A.');
  S(R2, 'G', [
    () => { const c = wahl([7, 9, 11, 13]), a = wahl([3, 4, 5, 6]); return r2('sin', Math.sqrt(c * c - a * a), a, hR2G, { formel: false, dreh: drehG() }); },
    () => { const hy = wahl([7, 9, 11, 8.5]), ge = wahl([3, 4, 5, 6]), an = Math.sqrt(hy * hy - ge * ge);
      return zr(Z('Berechne den Winkel β.', RUNDE), acosG(ge / hy), [[asinG(ge / hy), KV], [ge / hy, UV]], hR2G, { einheit: '°', bild: rd(an, ge, { geg: ge, hyp: hy, wq: 'β', dreh: drehG(), spiegel: sp() }), nachweis: [RU(`cos⁻¹(${n2t(ge)} : ${n2t(hy)})`), WMASS('B', 'C', 'A')] }); },
    () => { const a = wahl([3, 4, 5, 6, 7]), b = wahl([4, 5, 6, 8, 9]); if (a === b) return null;
      const al = atanG(a / b); if (!klarSt(al, 1)) return null;
      return TR(luecken(Z('Berechne beide spitzen Winkel.', RUNDE, 'α ≈ {{a}}°', 'β ≈ {{b}}°'), { a: lr(al, [[atanG(b / a), BU], [a / b, UV]]), b: lr(90 - al, [[180 - al, WS]]) }, hR2G,
        { bild: rd(b, a, { geg: a, ank: b, wp: 'α', wq: 'β', dreh: drehG(), spiegel: sp() }), nachweis: [RU(`tan⁻¹(${a} : ${b})`, 'a'), RU(`90 − tan⁻¹(${a} : ${b})`, 'b'), WMASS('A', 'B', 'C', 'a'), WMASS('B', 'C', 'A', 'b')] })); },
    () => r2('tan', wahl([4, 5, 6, 7, 8]), wahl([3, 5, 7, 9]), hR2G, { formel: false, dreh: drehG() }),
    () => { const l = wahl([6, 8, 5, 4]), h = wahl([0.5, 0.6, 0.4, 0.8]), w = asinG(h / l);
      return zr(Z(`Eine Rampe ist ${l} m lang.`, `Sie überwindet einen Höhenunterschied von ${n2t(h)} m.`, 'Berechne den Steigungswinkel.', RUNDE), w, [[atanG(h / l), HF], [h / l, UV], [acosG(h / l), KV]], hR2G, { einheit: '°', nachweis: [RU(`sin⁻¹(${n2t(h)} : ${l})`)] }); },
    () => { const kk = kind(), [x, w] = wahl([[0.6, asinG(0.6)], [0.8, asinG(0.8)], [0.3, asinG(0.3)]]), f = runde(sinG(x), 2);
      return TR(aw(Z(`${kk} rechnet: sin α = ${n2t(x)}, also α = sin ${n2t(x)} ≈ ${n2t(f)}°`, 'Beurteile.'), [opt(`Stimmt nicht.\nFür den Winkel braucht man die Umkehrtaste.\nRichtig ist α = sin⁻¹(${n2t(x)}) ≈ ${n2t(runde(w, 1))}°.`, true), opt('Stimmt.\nDer Sinuswert ist 0,3.\nBei kleinen Winkeln ist der Winkel genauso groß.\nAlso ist α = 0,3°.', false, UV), opt(`Stimmt nicht.\nRichtig ist α = ${n2t(x)}°.`, false, UV)], hR2G,
        { nachweis: [RU(`sin⁻¹(${n2t(x)})`)] })); },
  ]);
  const hR2M = H('M', 'Verhältnis der beiden bekannten Strecken bilden, Umkehrtaste anwenden. Steigung in Prozent ist Höhenunterschied durch waagrechte Strecke, also der Tangens des Steigungswinkels.',
    'Skizziere das rechtwinklige Dreieck und trage die bekannten Längen ein.');
  S(R2, 'M', [
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, an = wahl([6.4, 7.5, 5.8, 8.2]), ge = wahl([3.6, 4.1, 5.3, 2.9]), w = atanG(ge / an);
      return zr(Z(`Berechne die Größe des Winkels bei ${p}.`, RUNDE), w, [[atanG(an / ge), BU], [ge / an, UV]], hR2M, { einheit: '°', bild: mBild(n, an, ge, { ank: an, geg: ge, wp: '?' }), nachweis: [RU(`tan⁻¹(${n2t(ge)} : ${n2t(an)})`), WMASS(p, q, r)] }); },
    () => { const pr = wahl([12, 8, 15, 6, 20, 25]), w = atanG(pr / 100);
      return zr(Z(`Ein Verkehrsschild zeigt eine Steigung von ${pr} % an.`, 'Berechne den Steigungswinkel der Straße.', RUNDE), w, [[asinG(pr / 100), HF], [pr / 100, UV], [pr, null]], hR2M, { einheit: '°', nachweis: [RU(`tan⁻¹(${pr} : 100)`)] }); },
    () => { const m = wahl([1.8, 1.6, 1.75]), s = wahl([2.5, 3.2, 1.4, 4.1]), w = atanG(m / s);
      return zr(Z(`Ein ${n2t(m)} m großer Mensch wirft einen ${n2t(s)} m langen Schatten.`, 'Berechne den Winkel, unter dem die Sonnenstrahlen auf den Boden treffen.', RUNDE), w, [[atanG(s / m), BU], [asinG(m / Math.max(m, s) / 1.0001), HF]], hR2M, { einheit: '°', nachweis: [RU(`tan⁻¹(${n2t(m)} : ${n2t(s)})`)] }); },
    () => { const n = wahl(NAMEN_M), [p, q, r] = n, hy = wahl([9.4, 11.2, 7.8]), ge = wahl([4.3, 5.6, 3.9]), w = asinG(ge / hy);
      if (!klarSt(w, 1) || !klarSt(90 - w, 1)) return null;
      return TR(luecken(Z('Berechne die beiden spitzen Winkel.', RUNDE, `Winkel bei ${p}: {{a}}°`, `Winkel bei ${q}: {{b}}°`), { a: lr(w, [[acosG(ge / hy), KV], [ge / hy, UV]]), b: lr(90 - w, [[180 - w, WS]]) }, hR2M,
        { bild: mBild(n, Math.sqrt(hy * hy - ge * ge), ge, { hyp: hy, geg: ge }), nachweis: [RU(`sin⁻¹(${n2t(ge)} : ${n2t(hy)})`, 'a'), RU(`90 − sin⁻¹(${n2t(ge)} : ${n2t(hy)})`, 'b'), WMASS(p, q, r, 'a'), WMASS(q, r, p, 'b')] })); },
    () => { const d = wahl([1.2, 1.5, 0.9, 1.8]), h = wahl([450, 380, 520, 300]), w = atanG(h / (d * 1000)), s = Math.hypot(h, d * 1000);
      return TOL(luecken(Z(`Im Heft: Eine Seilbahn überwindet auf ${n2t(d)} km waagrechter Strecke ${h} m Höhenunterschied.`, 'Skizziere die Seilbahn als rechtwinkliges Dreieck.', 'Berechne den Steigungswinkel und die Länge des Seils.', ENDE, 'Kontrollwerte: α ≈ {{w}}°, Seil ≈ {{s}} m'),
        { w: lr(w, [[atanG(h / d), SF], [asinG(h / (d * 1000)), HF]]), s: lr(s, [[d * 1000 + h, null]]) }, hR2M, { nachweis: [RU(`tan⁻¹(${h} : ${d * 1000})`, 'w'), RU(`√(${h}² + ${d * 1000}²)`, 's')] }), ['w', 's']); },
    () => { const kk = kind();
      return TR(aw(Z('Ein Schild zeigt 100 % Steigung.', `${kk} sagt: Dann geht die Straße senkrecht nach oben.`, 'Beurteile.'), [opt('Stimmt nicht. 100 % heißt: Höhenunterschied und waagrechte Strecke sind gleich lang. tan α = 1, also α = 45°.', true), opt('Stimmt. 100 % ist die größte Steigung, die es gibt. Dann steht die Straße senkrecht, also ist α = 90°.', false, null), opt('Stimmt nicht. 100 % heißt sin α = 1, also α = 30°.', false, HF)], hR2M, { nachweis: [WERT('tan⁻¹(1)'), FREI('tan 45° = 1')] })); },
  ]);
  const hR2E = H('E', 'Übersetze die Situation in ein rechtwinkliges Dreieck. Steigung in Prozent ist der Tangens des Steigungswinkels. Rechne mit ungerundeten Zwischenergebnissen.');
  S(R2, 'E', [
    () => { const a = wahl([12, 15, 9, 18]), b = wahl([5, 7, 4, 8]), w = atanG(b / a);
      return zr(Z(`Ein Rechteck ist ${a} cm lang und ${b} cm breit.`, 'Berechne den Winkel zwischen der Diagonale und der längeren Seite.', RUNDE), w, [[atanG(a / b), BU], [b / a, UV]], hR2E, { einheit: '°', nachweis: [RU(`tan⁻¹(${b} : ${a})`)] }); },
    () => { const b = wahl([9, 10, 11, 12]), h = wahl([3.5, 4, 4.5, 5]), w = atanG(h / (b / 2)), s = Math.hypot(b / 2, h);
      return TOL(luecken(Z(`Im Heft: Ein Satteldach ist ${b} m breit, die Spitze liegt ${n2t(h)} m über der Dachkante in der Mitte.`, 'Skizziere den Querschnitt des Dachs.', 'Berechne den Neigungswinkel des Dachs und die Länge eines Dachbalkens bis zur Spitze.', ENDE, 'Kontrollwerte: α ≈ {{w}}°, Balken ≈ {{s}} m'),
        { w: lr(w, [[atanG(h / b), 'pyth-ganze-grundseite']]), s: lr(s, [[Math.hypot(b, h), 'pyth-ganze-grundseite']]) }, hR2E, { nachweis: [RU(`tan⁻¹(${n2t(h)} : (${b} : 2))`, 'w'), RU(`√((${b} : 2)² + ${n2t(h)}²)`, 's')] }), ['w', 's']); },
    () => { const pr = wahl([8, 6, 12, 10]), km = wahl([2, 1.5, 3]), w = atanG(pr / 100), h = km * 1000 * sinG(w);
      return TOL(luecken(Z(`Eine Bergstraße hat ${pr} % Steigung.`, 'Berechne den Steigungswinkel.', `Berechne dann den Höhenunterschied auf ${n2t(km)} km Fahrstrecke.`, ENDE, 'α ≈ {{w}}°', 'Höhenunterschied ≈ {{h}} m'), { w: lr(w, [[pr / 100, UV]]), h: lr(h, [[km * 1000 * pr / 100, HF]]) }, hR2E,
        { nachweis: [RU(`tan⁻¹(${pr} : 100)`, 'w'), RU(`${km * 1000} · sin(tan⁻¹(${pr} : 100))`, 'h')] }), ['w', 'h']); },
    () => { const [pr, w] = wahl([[50, 30], [100, 50], [20, 15]]);
      return TR(aw(`Begründe: Eine Straße mit ${pr} % Steigung hat einen Steigungswinkel unter ${g(w)}.`, [opt(`tan ${g(w)} ≈ ${n2t(runde(tanG(w), 2))} ist größer als ${n2t(pr / 100)}. Der Tangens wächst mit dem Winkel, also ist der Winkel kleiner als ${g(w)}.`, true), opt(`${pr} % von 90° sind ${n2t(pr * 0.9)}°.`, false, null), opt(`sin ${g(w)} ≈ ${n2t(runde(sinG(w), 2))}, also passt es.`, false, HF), opt('sin 30° = 0,5 und 50 % sind 0,5. Also ist der Steigungswinkel genau 30° und weder kleiner noch größer.', false, null)], hR2E, { nachweis: [RU(`tan ${g(w)}`, null, 2)] })); },
    () => { const [x, y] = wahl([[4, 3], [5, 2], [6, 5], [3, 7], [8, 3]]), w = atanG(y / x);
      return zr(Z(`Eine Gerade geht durch die Punkte (0|0) und (${x}|${y}).`, 'Berechne den Winkel zwischen der Geraden und der x-Achse.', RUNDE), w, [[atanG(x / y), BU], [y / x, UV]], hR2E, { einheit: '°', nachweis: [RU(`tan⁻¹(${y} : ${x})`)] }); },
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} berechnet beide spitzen Winkel im Dreieck ABC (rechter Winkel bei C) mit sin α = a : c und sin β = a : c.`, 'Beurteile.'),
        [opt('Stimmt nicht. Für β ist a die Ankathete, also cos β = a : c. Einfacher ist β = 90° − α.', true), opt('Stimmt. Beide Winkel liegen an der Hypotenuse, also gilt für β dieselbe Gleichung wie für α.', false, KV), opt('Stimmt nicht. Für β gilt sin β = c : a.', false, BU)], hR2E, { nachweis: [FREI('a liegt an β an')] })); },
  ]);
}
