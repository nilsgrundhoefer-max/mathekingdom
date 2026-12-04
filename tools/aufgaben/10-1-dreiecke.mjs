// Aufgaben zu 10.1.3 „Berechnungen am allgemeinen Dreieck“ (A1, A2) und 10.1.4 „Trigonometrie in der Ebene“ (V1, V2) nach ADR 0086.
// A1: Ein Dreieck ohne rechten Winkel mit einer Höhe in zwei rechtwinklige Teildreiecke zerlegen. A2: Umfang und Flächeninhalt, ab M mit
// A = ½ · b · c · sin α. V1: gleichschenklige Dreiecke, Rechtecke, Rauten, Trapeze, regelmäßige Vielecke. V2: zusammengesetzte Figuren.
// Kein Sinussatz, kein Kosinussatz: Jede Rechnung läuft über rechtwinklige Teildreiecke.

import { S, H, Z, wahl, mische, kind, luecken, lk, opt, n2t, L1, aw, figur, M, RECHT, dreieck, drehe, spiegle,
  sinG, cosG, tanG, asinG, acosG, atanG, runde,
  KV, BU, FU, UV, OR, HF, ZR, WS, HV, HS, GG, SS, UF, SF, RUNDE, ENDE, GRAD_F, GRAD_G, GRAD_M, klarSt, TR, OHNE, TOL, zr, zrm, lr,
  RG, WERT, RU, MASS, WMASS, INH, UMF, FREI, g, st, WI, drehG, ur, fl } from './10-1-gemeinsam.mjs';

const A1 = '10.1.3-A1', A2 = '10.1.3-A2', V1 = '10.1.4-V1', V2 = '10.1.4-V2';
const sp = () => wahl([true, false]);
const NAME = (wert, name) => (typeof wert === 'number' ? { wert } : { n: wert, frage: wert === '?' || name === true });
// Maß mit Namen und Länge: „h = 4 cm“ (gilt als gegeben).
const MN = (a, b, name, wert, e = 'cm') => [a, b, `${name} = ${n2t(wert)} ${e}`, {}];
const MF = (a, b, t) => [a, b, t, { frage: true }];

// Allgemeines Dreieck ABC mit der Höhe CD: D liegt auf AB (oder bei stumpfem α auf der Verlängerung über A hinaus).
// Aus der Höhe h und den Winkeln α (bei A) und β (bei B). masse: Maße als [a, b, t, o]; winkel: { A, B, C } (Zahl oder Name).
function allg(h, al, be, { masse = [], winkel = {}, seiten = true, hoehe = true, dreh = 0, spiegel = false, ohneName = [], titel } = {}) {
  let E = { A: [-h / tanG(al), 0], B: [h / tanG(be), 0], C: [0, h], D: [0, 0] };
  if (spiegel) E = spiegle(E);
  if (dreh) E = drehe(E, dreh);
  const w = Object.entries(winkel).map(([s, x]) => { const [a, b] = { A: ['B', 'C'], B: ['C', 'A'], C: ['A', 'B'] }[s]; return [s, a, b, typeof x === 'object' ? x : NAME(x)]; });
  const sn = seiten ? { BC: 'a', CA: 'b', AB: 'c' } : {};
  const namen = (x, y) => sn[x + y] ?? sn[y + x];
  const m = masse.map((x) => (typeof x[2] === 'number' ? (namen(x[0], x[1]) ? MN(x[0], x[1], namen(x[0], x[1]), x[2], x[3]) : [x[0], x[1], `${n2t(x[2])} ${x[3] ?? 'cm'}`, {}]) : MF(x[0], x[1], x[2])));
  const nur = Object.entries(sn).filter(([k]) => !masse.some((x) => [x[0], x[1]].sort().join('') === [...k].sort().join(''))).map(([k, t]) => [k[0], k[1], t, {}]);
  return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ...(hoehe ? [['C', 'D', { stil: 'hilfs' }]] : [])], masse: [...m, ...nur], winkel: [...(hoehe ? [RECHT('D', 'B', 'C')] : []), ...w], ohneName: [...ohneName, ...(hoehe ? [] : ['D'])], versteckt: hoehe ? [] : ['D'], titel });
}
// Dasselbe aus der Seite b (= AC) und α: h = b · sin α.
const allgB = (b, al, be, o) => allg(b * sinG(al), al, be, o);
// Stumpfer Winkel α bei A: C liegt links über der Verlängerung von AB, die Höhe trifft die Verlängerung in D.
function stumpf(b, al, c, { masse = [], winkel = {} } = {}) {
  const E = { A: [0, 0], B: [c, 0], C: [b * cosG(al), b * sinG(al)], D: [b * cosG(al), 0] };
  const w = Object.entries(winkel).map(([s, x]) => { const [a, bb] = { A: ['B', 'C'], B: ['C', 'A'], C: ['A', 'B'] }[s]; return [s, a, bb, NAME(x)]; });
  return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'A', { stil: 'hilfs' }], ['C', 'D', { stil: 'hilfs' }]], masse: masse.map((x) => (typeof x[2] === 'number' ? [x[0], x[1], `${n2t(x[2])} cm`, {}] : MF(x[0], x[1], x[2]))), winkel: [RECHT('D', 'A', 'C'), ...w] });
}
// Gleichschenkliges Dreieck ABC mit der Basis AB, der Spitze C und der Höhe CD; Basiswinkel al.
function gleichschenklig(s, al, { masse = [], winkel = {}, dreh = 0, ohneName = [] } = {}) {
  const x = s * cosG(al), h = s * sinG(al);
  let E = { A: [-x, 0], B: [x, 0], C: [0, h], D: [0, 0] };
  if (dreh) E = drehe(E, dreh);
  const w = Object.entries(winkel).map(([k, v]) => { const [p, a, b] = { A: ['A', 'B', 'C'], B: ['B', 'C', 'A'], C: ['C', 'A', 'B'] }[k]; return [p, a, b, NAME(v)]; });
  return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C', { gleich: 1 }], ['C', 'A', { gleich: 1 }], ['C', 'D', { stil: 'hilfs' }]], masse: masse.map((m) => (typeof m[2] === 'number' ? [m[0], m[1], `${n2t(m[2])} cm`, {}] : MF(m[0], m[1], m[2]))), winkel: [RECHT('D', 'B', 'C'), ...w], ohneName });
}

export function dreiecke10() {
  // ================= A1: Dreieck mit der Höhe zerlegen =================
  const hA1F = H('F', 'Die Höhe h steht senkrecht auf der Seite c. So entstehen zwei rechtwinklige Teildreiecke. Rechne im Teildreieck, in dem der Winkel liegt.',
    ['b = 6 cm, α = 30°: h = 6 · sin 30° = 3. Die Höhe ist 3 cm lang.', 'a = 8 cm, β = 30°: h = 8 · sin 30° = 4. Die Höhe ist 4 cm lang.'],
    'Fahre mit dem Finger das Teildreieck mit dem Winkel nach.');
  const hb = () => [wahl(GRAD_F.filter((x) => x <= 60)), wahl([45, 50, 55, 60, 65])];
  S(A1, 'F', [
    () => { const b = wahl([5, 6, 7, 8, 9]), [al, be] = hb(), h = b * sinG(al);
      return zr(Z('Die Höhe h teilt das Dreieck in zwei Teildreiecke.', 'Berechne die Höhe h.', `Rechne: h = ${b} · sin ${g(al)}`, RUNDE), h, [[b * cosG(al), KV], [b / sinG(al), FU]], hA1F,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['C', 'D', 'h']], winkel: { A: al }, spiegel: sp() }), nachweis: [RU(`${b} · sin ${g(al)}`), MASS('C', 'D')] }); },
    () => { const b = wahl([5, 6, 7, 8, 9]), [al, be] = hb(), x = b * cosG(al);
      return zr(Z('Die Höhe teilt die Seite c in zwei Stücke.', 'Berechne das Stück x.', `Rechne: x = ${b} · cos ${g(al)}`, RUNDE), x, [[b * sinG(al), KV], [b / cosG(al), FU]], hA1F,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'D', 'x']], winkel: { A: al } }), nachweis: [RU(`${b} · cos ${g(al)}`), MASS('A', 'D')] }); },
    () => { const [al, be] = hb(); const al2 = wahl([35, 40, 50]);
      return OHNE(aw(Z('Die Höhe teilt das Dreieck in zwei Teildreiecke.', 'Kreuze das Teildreieck an, in dem der Winkel α liegt.'), [opt('Dreieck ADC', true), opt('Dreieck DBC', false, OR), opt('Dreieck ABC', false, OR)], hA1F,
        { bild: allg(4, al2, be, { winkel: { A: 'α' }, seiten: false }), nachweis: [FREI('α liegt an A, das rechtwinklige Teildreieck mit A ist ADC')] })); void al; },
    () => { const h = wahl([3, 4, 5, 6]), [al, be] = hb(), a = h / sinG(be);
      return zr(Z('Die Höhe h ist bekannt.', 'Berechne die Seite a.', `Rechne: a = ${h} : sin ${g(be)}`, RUNDE), a, [[h * sinG(be), FU], [h / cosG(be), KV]], hA1F,
        { einheit: 'cm', bild: allg(h, al, be, { masse: [['C', 'D', h], ['B', 'C', 'a']], winkel: { B: be } }), nachweis: [RU(`${h} : sin ${g(be)}`), MASS('B', 'C')] }); },
    () => { const h = wahl([3, 4, 5, 6]), [al, be] = hb(), y = h / tanG(be);
      return zr(Z('Die Höhe h ist bekannt.', 'Berechne das Stück y der Seite c.', RUNDE), y, [[h * tanG(be), FU], [h / sinG(be), HF]], hA1F,
        { einheit: 'cm', bild: allg(h, al, be, { masse: [['C', 'D', h], ['D', 'B', 'y']], winkel: { B: be } }), nachweis: [RU(`${h} : tan ${g(be)}`), MASS('D', 'B')] }); },
    () => { const a = wahl([6, 7, 8, 9]), [al, be] = hb(), h = a * sinG(be);
      return zr(Z('Berechne die Höhe h.', `Rechne: h = ${a} · sin ${g(be)}`, RUNDE), h, [[a * cosG(be), KV], [a / sinG(be), FU]], hA1F,
        { einheit: 'cm', bild: allg(h, al, be, { masse: [['B', 'C', a], ['C', 'D', 'h']], winkel: { B: be }, spiegel: sp() }), nachweis: [RU(`${a} · sin ${g(be)}`), MASS('C', 'D')] }); },
  ]);
  const hA1G = H('G', 'Rechne in zwei Schritten: Im ersten Teildreieck berechnest du die Höhe h. Im zweiten Teildreieck ist h dann eine bekannte Seite.',
    ['b = 8 cm, α = 30°, β = 45°: h = 8 · sin 30° = 4. Dann a = 4 : sin 45° ≈ 5,7. Die Seite a ist etwa 5,7 cm lang.'],
    'Berechne zuerst h im Teildreieck mit der bekannten Seite.');
  S(A1, 'G', [
    () => { const b = wahl([6, 7, 8, 9, 10]), al = wahl(GRAD_G.filter((x) => x < 55)), be = wahl([44, 52, 58, 62]), h = b * sinG(al), a = h / sinG(be);
      return TOL(luecken(Z('Berechne zuerst die Höhe h.', 'Berechne dann die Seite a.', ENDE, 'h ≈ {{h}} cm', 'a ≈ {{a}} cm'), { h: lr(h, [[b * cosG(al), KV]]), a: lr(a, [[h * sinG(be), FU], [h / cosG(be), KV]]) }, hA1G,
        { bild: allgB(b, al, be, { masse: [['C', 'A', b], ['C', 'D', 'h'], ['B', 'C', 'a']], winkel: { A: al, B: be }, dreh: drehG() }), nachweis: [RU(`${b} · sin ${g(al)}`, 'h'), RU(`${b} · sin ${g(al)} : sin ${g(be)}`, 'a'), MASS('C', 'D', 'h'), MASS('B', 'C', 'a')] }), ['h', 'a']); },
    () => { const b = wahl([6, 7, 8, 9]), al = wahl(GRAD_G.filter((x) => x < 55)), y = wahl([3, 4, 5]), h = b * sinG(al), be = atanG(h / y), c = b * cosG(al) + y;
      return zrm(Z('Das Stück y ist bekannt.', 'Berechne die Länge der Seite c.', ENDE), c, [[b * cosG(al), SS], [b * sinG(al) + y, KV]], hA1G,
        { einheit: 'cm', bild: allg(h, al, be, { masse: [['C', 'A', b], ['D', 'B', y], ['A', 'B', 'c']], winkel: { A: al } }), nachweis: [RU(`${b} · cos ${g(al)} + ${y}`), MASS('A', 'B')] }); },
    () => { const b = wahl([7, 8, 9, 10]), al = wahl([32, 38, 42, 48]), a = wahl([5, 6, 7]), h = b * sinG(al); if (h >= a - 0.3) return null; const be = asinG(h / a);
      return zrm(Z('Berechne zuerst die Höhe h.', 'Berechne dann den Winkel β.', ENDE), be, [[acosG(h / a), KV], [h / a, UV]], hA1G,
        { einheit: '°', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['B', 'C', a]], winkel: { A: al, B: 'β' } }), nachweis: [RU(`sin⁻¹(${b} · sin ${g(al)} : ${a})`), WMASS('B', 'C', 'A')] }); },
    () => { const a = wahl([6, 7, 8, 9]), al = wahl([40, 50, 60]), be = wahl(GRAD_G.filter((x) => x > 30)), h = a * sinG(be);
      return zr(Z('Berechne die Höhe h.', RUNDE), h, [[a * cosG(be), KV], [a / sinG(be), FU]], hA1G, { einheit: 'cm', bild: allg(h, al, be, { masse: [['B', 'C', a], ['C', 'D', 'h']], winkel: { B: be }, dreh: drehG() }), nachweis: [RU(`${a} · sin ${g(be)}`), MASS('C', 'D')] }); },
    () => { const s1 = wahl([12, 15, 18]), w1 = wahl([48, 52, 56]), w2 = wahl([62, 66, 70]), h = s1 * sinG(w1), s2 = h / sinG(w2);
      return TOL(luecken(Z('Zwei Seile halten einen senkrechten Mast.', `Das erste Seil ist ${s1} m lang und bildet mit dem Boden ${g(w1)}.`, `Das zweite Seil bildet mit dem Boden ${g(w2)}.`, 'Berechne die Höhe des Mastes und die Länge des zweiten Seils.', ENDE, 'Mast ≈ {{h}} m', 'zweites Seil ≈ {{s}} m'),
        { h: lr(h, [[s1 * cosG(w1), KV]]), s: lr(s2, [[h * sinG(w2), FU]]) }, hA1G,
        { bild: allg(h, w1, w2, { masse: [['C', 'A', s1, 'm'], ['C', 'D', '?'], ['B', 'C', '?']], winkel: { A: w1, B: w2 }, seiten: false, ohneName: ['A', 'B', 'C', 'D'] }), nachweis: [RU(`${s1} · sin ${g(w1)}`, 'h'), RU(`${s1} · sin ${g(w1)} : sin ${g(w2)}`, 's')] }), ['h', 's']); },
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} rechnet im Dreieck ohne rechten Winkel: sin α = a : c.`, 'Beurteile.'), [opt('Stimmt nicht.\nDas Dreieck hat keinen rechten Winkel.\nSinus gilt nur im rechtwinkligen Teildreieck: sin α = h : b.', true), opt('Stimmt.\na liegt dem Winkel α gegenüber.\nc ist die längste Seite.\nAlso gilt sin α = a : c auch hier.', false, OR), opt('Stimmt nicht.\nRichtig ist sin α = c : a.', false, BU)], hA1G,
        { bild: allg(4, 42, 64, { winkel: { A: 'α' } }), nachweis: [FREI('Im Dreieck ADC ist h die Gegenkathete zu α und b die Hypotenuse')] })); },
  ]);
  const hA1M = H('M', 'Zerlege das Dreieck mit einer Höhe so, dass ein bekannter Winkel und eine bekannte Seite im selben rechtwinkligen Teildreieck liegen. Nutze die Ergebnisse im zweiten Teildreieck.',
    'Zuerst die Höhe, dann die Abschnitte der Grundseite.');
  S(A1, 'M', [
    () => { const b = wahl([6.4, 7.5, 8.2, 5.8]), al = wahl(GRAD_M.filter((x) => x < 55)), be = wahl([58, 63, 67]), h = b * sinG(al);
      return zr(Z(`Berechne die Länge der Höhe ${st('CD')}.`, RUNDE), h, [[b * cosG(al), KV], [b / sinG(al), FU]], hA1M, { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['C', 'D', '?']], winkel: { A: al }, seiten: false, dreh: drehG() }), nachweis: [RU(`${n2t(b)} · sin ${g(al)}`), MASS('C', 'D')] }); },
    () => { const b = wahl([7, 8, 9, 10]), al = wahl(GRAD_M.filter((x) => x < 55)), be = wahl([48.5, 56.4, 62.3, 71.6]), c = b * cosG(al) + b * sinG(al) / tanG(be);
      return zrm(Z(`Berechne die Länge der Seite ${st('AB')}.`, ENDE), c, [[b * cosG(al), SS], [b * cosG(al) + b * sinG(al) * tanG(be), FU]], hA1M,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', '?']], winkel: { A: al, B: be }, seiten: false }), nachweis: [RU(`${b} · cos ${g(al)} + ${b} · sin ${g(al)} : tan ${g(be)}`), MASS('A', 'B')] }); },
    () => { const b = wahl([6, 7, 8]), al = wahl([38, 42, 47, 52]), c = wahl([9, 10, 11]), h = b * sinG(al), x = b * cosG(al); if (c - x < 2) return null; const a = Math.hypot(h, c - x), be = atanG(h / (c - x));
      return zrm(Z(`Gegeben sind ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und α = ${g(al)}.`, `Berechne die Länge der Seite ${st('BC')}.`, ENDE), a, [[Math.hypot(h, c), SS], [c - b, null]], hA1M,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c], ['B', 'C', '?']], winkel: { A: 'α' }, seiten: false }), nachweis: [RU(`√((${b} · sin ${g(al)})² + (${c} − ${b} · cos ${g(al)})²)`), MASS('B', 'C')] }); },
    () => { const b = wahl([5.6, 6.2, 7.4, 8.8]), al = wahl(GRAD_M.filter((x) => x < 60)), be = wahl([55, 64, 70]), x = b * cosG(al);
      return zr(Z(`Berechne die Länge der Strecke ${st('AD')}.`, RUNDE), x, [[b * sinG(al), KV], [b / cosG(al), FU]], hA1M, { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'D', '?']], winkel: { A: al }, seiten: false, dreh: drehG() }), nachweis: [RU(`${n2t(b)} · cos ${g(al)}`), MASS('A', 'D')] }); },
    () => { const b = wahl([6, 7, 8]), al = wahl([36, 41, 46, 53]), c = wahl([9, 10, 11]), h = b * sinG(al), x = b * cosG(al); if (c - x < 2) return null; const be = atanG(h / (c - x));
      return zrm(Z(`Gegeben sind ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und α = ${g(al)}.`, 'Berechne den Winkel β.', ENDE), be, [[atanG(h / c), SS], [atanG((c - x) / h), BU]], hA1M,
        { einheit: '°', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c]], winkel: { A: 'α', B: 'β' }, seiten: false }), nachweis: [RU(`tan⁻¹(${b} · sin ${g(al)} : (${c} − ${b} · cos ${g(al)}))`), WMASS('B', 'C', 'A')] }); },
    () => OHNE(aw(Z('Beurteile: In jedem Dreieck liegt die Höhe auf die Seite c innerhalb des Dreiecks.'), [opt('Stimmt nicht. Ist α oder β stumpf, trifft die Höhe die Verlängerung von c. Sie liegt dann außerhalb.', true), opt('Stimmt. Eine Höhe liegt immer im Dreieck.', false, null), opt('Stimmt nicht. Nur im rechtwinkligen Dreieck liegt die Höhe auf c innen, in allen anderen Dreiecken außen.', false, OR)], hA1M,
      { bild: stumpf(5, 120, 6, { winkel: { A: 'α' } }), nachweis: [FREI('Bei stumpfem α liegt der Fußpunkt D auf der Verlängerung von AB')] })),
  ]);
  const hA1E = H('E', 'Lege die Höhe so, dass rechtwinklige Teildreiecke mit bekannten Größen entstehen. Bei einem stumpfen Winkel liegt sie außerhalb, dann hilft der Nebenwinkel 180° − α.');
  S(A1, 'E', [
    () => { const b = wahl([5, 6, 7]), al = wahl([115, 120, 125, 130]), c = wahl([6, 7, 8]), h = b * sinG(180 - al);
      return zrm(Z(`Im Dreieck ABC ist α = ${g(al)} stumpf, ${st('AC')} = ${b} cm.`, `Berechne die Länge der Höhe ${st('CD')}.`, ENDE), h, [[b * sinG(al) * -1, null], [b * cosG(180 - al), KV], [b / sinG(180 - al), FU]], hA1E,
        { einheit: 'cm', bild: stumpf(b, al, c, { masse: [['A', 'C', b], ['C', 'D', '?']], winkel: { A: al } }), nachweis: [RU(`${b} · sin(180° − ${g(al)})`), MASS('C', 'D')] }); },
    () => { const c = wahl([10, 12, 9, 11]), al = wahl([35, 40, 45, 50]), be = wahl([55, 60, 65]), h = c / (1 / tanG(al) + 1 / tanG(be)), a = h / sinG(be);
      return TOL(luecken(Z(`Im Dreieck ABC ist ${st('AB')} = ${c} cm, α = ${g(al)} und β = ${g(be)}.`, `Berechne die Höhe ${st('CD')} und die Seite ${st('BC')}.`, `Tipp: ${st('AD')} = ${st('CD')} : tan α und ${st('DB')} = ${st('CD')} : tan β.`, ENDE, `${st('CD')} ≈ {{h}} cm`, `${st('BC')} ≈ {{a}} cm`),
        { h: lr(h, [[c * tanG(al) / 2, null], [c * sinG(al), OR]]), a: lr(a, [[h * sinG(be), FU]]) }, hA1E, { nachweis: [RU(`${c} : (1 : tan ${g(al)} + 1 : tan ${g(be)})`, 'h'), RU(`${c} : (1 : tan ${g(al)} + 1 : tan ${g(be)}) : sin ${g(be)}`, 'a')] }), ['h', 'a']); },
    () => { const d = wahl([40, 50, 60, 30]), w1 = wahl([28, 30, 32]), w2 = wahl([45, 48, 52]), h = d / (1 / tanG(w1) - 1 / tanG(w2));
      return zrm(Z(`Von einem Punkt P sieht man die Spitze eines Turms unter ${g(w1)} gegen die Waagrechte.`, `Geht man ${d} m auf den Turm zu, sind es ${g(w2)}.`, 'Berechne die Höhe des Turms (Augenhöhe vernachlässigt).', ENDE), h, [[d * tanG(w1), SS], [d * tanG(w2 - w1), null]], hA1E,
        { einheit: 'm', nachweis: [RU(`${d} : (1 : tan ${g(w1)} − 1 : tan ${g(w2)})`)] }); },
    () => OHNE(aw(Z('Im Dreieck ABC ist CD die Höhe auf die Seite c.', 'Begründe: b · sin α = a · sin β.'), [opt('Beide Seiten der Gleichung sind die Höhe: Im Teildreieck ADC ist h = b · sin α, im Teildreieck DBC ist h = a · sin β.', true), opt('Weil a = b ist, sind auch die Winkel gleich.', false, null), opt('Die Gleichung gilt nur, wenn das Dreieck rechtwinklig ist.', false, OR), opt('Weil sin α = cos β ist.', false, KV)], hA1E,
      { bild: allg(4, 48, 63, { winkel: { A: 'α', B: 'β' } }), nachweis: [FREI('h = b · sin α und h = a · sin β')] })),
    () => { const b = wahl([7, 8, 9]), al = wahl([38, 42, 46]), a = wahl([6, 6.5, 7.5]), h = b * sinG(al); if (h >= a - 0.4) return null; const be = asinG(h / a), ga = 180 - al - be;
      if (!klarSt(be, 1) || !klarSt(ga, 1)) return null;
      return TOL(luecken(Z(`Im spitzwinkligen Dreieck ABC sind ${st('AC')} = ${b} cm, ${st('BC')} = ${n2t(a)} cm und α = ${g(al)}.`, 'Berechne β und γ.', ENDE, 'β ≈ {{b}}°', 'γ ≈ {{g}}°'), { b: lr(be, [[acosG(h / a), KV]]), g: lr(ga, [[360 - al - be, WS]]) }, hA1E,
        { nachweis: [RU(`sin⁻¹(${b} · sin ${g(al)} : ${n2t(a)})`, 'b'), RU(`180 − ${al} − sin⁻¹(${b} · sin ${g(al)} : ${n2t(a)})`, 'g')] }), ['b', 'g']); },
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} kennt die Höhe h und den Winkel β.`, `${kk} rechnet für die Seite a: a = h : cos β.`, 'Beurteile.'), [opt('Stimmt nicht. Im Teildreieck DBC liegt h dem Winkel β gegenüber und a ist die Hypotenuse. Also a = h : sin β.', true), opt('Stimmt. Im Teildreieck DBC liegt h am Winkel β an und a ist die Hypotenuse. Also gilt a = h : cos β.', false, KV), opt('Stimmt nicht. Richtig ist a = h · sin β.', false, FU)], hA1E,
        { bild: allg(4, 50, 58, { winkel: { B: 'β' } }), nachweis: [FREI('Im Dreieck DBC ist h die Gegenkathete zu β')] })); },
  ]);

  // ================= A2: Umfang und Flächeninhalt =================
  const hA2F = H('F', 'Flächeninhalt eines Dreiecks: Grundseite mal Höhe durch 2. Die Höhe berechnest du vorher im rechtwinkligen Teildreieck.',
    ['c = 8 cm, h = 3 cm: A = 8 · 3 : 2 = 12. Der Flächeninhalt ist 12 cm².', 'c = 10 cm, h = 5 cm: A = 10 · 5 : 2 = 25. Der Flächeninhalt ist 25 cm².'],
    'Suche zuerst die Höhe, die senkrecht auf der Grundseite steht.');
  S(A2, 'F', [
    () => { const c = wahl([6, 8, 10, 12]), h = wahl([3.2, 4.5, 3.8, 5.4]), [al, be] = [wahl([40, 50, 55]), wahl([50, 60, 65])];
      const E = allg(h, al, be); const cc = h / tanG(al) + h / tanG(be); void E; void cc;
      return TR(zl1(Z('Die Höhe h ist bekannt.', 'Berechne den Flächeninhalt des Dreiecks.'), runde(c * h / 2, 2), [[c * h, HV]], hA2F,
        { einheit: 'cm²', bild: figur({ punkte: { A: [0, 0], B: [c, 0], C: [c * 0.4, h], D: [c * 0.4, 0] }, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D', { stil: 'hilfs' }]], winkel: [RECHT('D', 'B', 'C')], masse: [['A', 'B', `c = ${n2t(c)} cm`, {}], ['C', 'D', `h = ${n2t(h)} cm`, {}]] }), nachweis: [RG(`${c} · ${n2t(h)} : 2 = ${n2t(runde(c * h / 2, 2))}`), INH(['A', 'B', 'C'])] })); },
    () => { const b = wahl([5, 6, 7, 8]), al = wahl([35, 40, 50, 55]), be = wahl([55, 60, 65]), h = b * sinG(al);
      return zr(Z('Für den Flächeninhalt brauchst du die Höhe h.', 'Berechne die Höhe h.', `Rechne: h = ${b} · sin ${g(al)}`, RUNDE), h, [[b * cosG(al), KV], [b / sinG(al), FU]], hA2F,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['C', 'D', 'h']], winkel: { A: al } }), nachweis: [RU(`${b} · sin ${g(al)}`), MASS('C', 'D')] }); },
    () => { const [a, b, c] = wahl([[5, 6, 7], [6, 7, 8], [4, 6, 7], [5, 7, 9], [6, 8, 9]]), al = acosG((b * b + c * c - a * a) / (2 * b * c)), be = acosG((a * a + c * c - b * b) / (2 * a * c));
      return OHNE(zl1(Z('Alle drei Seiten sind bekannt.', 'Berechne den Umfang des Dreiecks.'), a + b + c, [[a + b, SS], [a * b * c, UF]], hA2F,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['B', 'C', a], ['C', 'A', b], ['A', 'B', c]], hoehe: false }), nachweis: [RG(`${a} + ${b} + ${c} = ${a + b + c}`), UMF(['A', 'B', 'C'])] })); },
    () => { const a = wahl([6, 7, 8, 9]), al = wahl([45, 50, 60]), be = wahl([40, 45, 50, 55]), h = a * sinG(be);
      return zr(Z('Berechne die Höhe h.', `Rechne: h = ${a} · sin ${g(be)}`, RUNDE), h, [[a * cosG(be), KV], [a / sinG(be), FU]], hA2F,
        { einheit: 'cm', bild: allg(h, al, be, { masse: [['B', 'C', a], ['C', 'D', 'h']], winkel: { B: be }, spiegel: sp() }), nachweis: [RU(`${a} · sin ${g(be)}`), MASS('C', 'D')] }); },
    () => { const b = wahl([5, 6, 7, 8]), al = wahl([35, 40, 45, 50]), be = wahl([55, 60, 65]), h = b * sinG(al), c = h / tanG(al) + h / tanG(be), cr = runde(c, 0);
      // Die Seite c ist eine ganze Zahl: Das Bild passt sie an.
      const be2 = atanG(h / (cr - h / tanG(al))), A = cr * h / 2;
      if (!klarSt(h, 1) || !klarSt(A, 1)) return null;
      return TOL(luecken(Z('Berechne zuerst die Höhe h.', 'Berechne dann den Flächeninhalt.', ENDE, 'h ≈ {{h}} cm', 'A ≈ {{A}} cm²'), { h: lr(h, [[b * cosG(al), KV]]), A: lr(A, [[cr * h, HV], [cr * b / 2, HS]]) }, hA2F,
        { bild: allgB(b, al, be2, { masse: [['C', 'A', b], ['A', 'B', cr], ['C', 'D', 'h']], winkel: { A: al } }), nachweis: [RU(`${b} · sin ${g(al)}`, 'h'), RU(`${cr} · ${b} · sin ${g(al)} : 2`, 'A'), INH(['A', 'B', 'C'], 'A')] }), ['h', 'A']); },
    () => { const [al, be] = [wahl([40, 50, 55]), wahl([55, 60, 70])];
      return OHNE(aw('Kreuze die Höhe zur Grundseite c an.', [opt('die gestrichelte Strecke h', true), opt('die Seite a', false, HS), opt('die Seite b', false, HS)], hA2F,
        { bild: allg(4, al, be, { masse: [['C', 'D', 'h']] }), nachweis: [FREI('h steht senkrecht auf c')] })); },
  ]);
  const hA2G = H('G', 'Flächeninhalt: A = c · h : 2. Die Höhe h berechnest du mit sin im Teildreieck. Umfang: alle drei Seiten addieren.',
    ['b = 6 cm, c = 10 cm, α = 30°: h = 6 · sin 30° = 3. A = 10 · 3 : 2 = 15. Der Flächeninhalt ist 15 cm².'],
    'Berechne zuerst die Höhe auf die Seite c.');
  S(A2, 'G', [
    () => { const b = wahl([6, 7, 8, 9]), c = wahl([9, 10, 11, 12]), al = wahl(GRAD_G.filter((x) => x < 60)), h = b * sinG(al), x = b * cosG(al); if (c - x < 2) return null; const be = atanG(h / (c - x)), A = c * h / 2;
      return zrm(Z(`Gegeben sind b = ${b} cm, c = ${c} cm und α = ${g(al)}.`, 'Berechne den Flächeninhalt des Dreiecks.', ENDE), A, [[c * h, HV], [b * c / 2, HS]], hA2G,
        { einheit: 'cm²', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c]], winkel: { A: al }, dreh: drehG() }), nachweis: [RU(`${c} · ${b} · sin ${g(al)} : 2`), INH(['A', 'B', 'C'])] }); },
    () => { const b = wahl([6, 7, 8]), c = wahl([9, 10, 12]), al = wahl(GRAD_G.filter((x) => x < 55)), h = b * sinG(al), x = b * cosG(al); if (c - x < 2 || !klarSt(h, 1)) return null; const be = atanG(h / (c - x)), A = c * h / 2;
      return TOL(luecken(Z('Berechne die Höhe h und den Flächeninhalt.', ENDE, 'h ≈ {{h}} cm', 'A ≈ {{A}} cm²'), { h: lr(h, [[b * cosG(al), KV]]), A: lr(A, [[c * h, HV], [b * c / 2, HS]]) }, hA2G,
        { bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c], ['C', 'D', 'h']], winkel: { A: al } }), nachweis: [RU(`${b} · sin ${g(al)}`, 'h'), RU(`${c} · ${b} · sin ${g(al)} : 2`, 'A'), INH(['A', 'B', 'C'], 'A')] }), ['h', 'A']); },
    () => { const c = wahl([8, 10, 12, 9]), al = wahl(GRAD_G), u = c + c * sinG(al) + c * cosG(al);
      return zrm(Z(`Ein rechtwinkliges Dreieck hat die Hypotenuse c = ${c} cm und α = ${g(al)}.`, 'Berechne den Umfang.', ENDE), u, [[c * sinG(al) + c * cosG(al), SS], [c * sinG(al) * c * cosG(al) / 2, UF]], hA2G, { einheit: 'cm', nachweis: [RU(`${c} + ${c} · sin ${g(al)} + ${c} · cos ${g(al)}`)] }); },
    () => { const a = wahl([6, 7, 8, 9]), al = wahl([45, 50, 60]), be = wahl(GRAD_G.filter((x) => x > 30)), h = a * sinG(be);
      return zr(Z('Berechne die Höhe h auf die Seite c.', RUNDE), h, [[a * cosG(be), KV], [a / sinG(be), FU]], hA2G, { einheit: 'cm', bild: allg(h, al, be, { masse: [['B', 'C', a], ['C', 'D', 'h']], winkel: { B: be }, dreh: drehG() }), nachweis: [RU(`${a} · sin ${g(be)}`), MASS('C', 'D')] }); },
    () => { const s1 = wahl([24, 30, 36]), s2 = wahl([40, 45, 50]), w = wahl([48, 55, 62, 70]), A = s1 * s2 * sinG(w) / 2;
      return zrm(Z('Ein Grundstück hat die Form eines Dreiecks.', `Zwei Seiten sind ${s1} m und ${s2} m lang.`, `Sie schließen einen Winkel von ${g(w)} ein.`, 'Berechne den Flächeninhalt.', ENDE), A, [[s1 * s2 / 2, HS], [s1 * s2 * sinG(w), HV]], hA2G, { einheit: 'm²', nachweis: [RU(`${s1} · ${s2} · sin ${g(w)} : 2`)] }); },
    () => { const kk = kind(), b = wahl([5, 6, 7]), c = wahl([8, 9, 10]), al = wahl([48, 52, 56]), A = c * b * sinG(al) / 2, x = b * cosG(al), h = b * sinG(al), be = atanG(h / (c - x));
      return TR(aw(Z(`${kk} rechnet: A = ${c} · ${b} : 2 = ${n2t(c * b / 2)}`, 'Beurteile.'), [opt(`Stimmt nicht.\n${b} cm ist nicht die Höhe.\nRichtig ist A ≈ ${n2t(runde(A, 1))} cm².`, true), opt('Stimmt.\nGrundseite mal Seite durch 2.', false, HS), opt(`Stimmt nicht.\nRichtig ist A = ${c} · ${b} = ${c * b} cm².`, false, HV)], hA2G,
        { bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c]], winkel: { A: al } }), nachweis: [RU(`${c} · ${b} · sin ${g(al)} : 2`), INH(['A', 'B', 'C'])] })); },
  ]);
  const hA2M = H('M', 'Flächeninhalt mit zwei Seiten und dem eingeschlossenen Winkel: A = ½ · b · c · sin α. Für den Umfang fehlende Seiten über die Teildreiecke berechnen.',
    'Prüfe, ob der Winkel zwischen den beiden bekannten Seiten liegt.');
  S(A2, 'M', [
    () => { const b = wahl([6.5, 7.2, 8.4, 5.8]), c = wahl([9.6, 10.5, 8.8]), al = wahl(GRAD_M), A = 0.5 * b * c * sinG(al), x = b * cosG(al), h = b * sinG(al); if (c - x < 1) return null; const be = atanG(h / (c - x));
      return zr(Z('Berechne den Flächeninhalt mit A = ½ · b · c · sin α.', RUNDE), A, [[b * c / 2, HS], [b * c * sinG(al), HV], [0.5 * b * c * cosG(al), KV]], hA2M,
        { einheit: 'cm²', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c]], winkel: { A: al }, hoehe: false, dreh: drehG() }), nachweis: [RU(`0,5 · ${n2t(b)} · ${n2t(c)} · sin ${g(al)}`), INH(['A', 'B', 'C'])] }); },
    () => { const c = wahl([7, 8, 9]), b = wahl([5, 6]), al = wahl([50, 55, 60, 45]), h = b * sinG(al), A = c * h / 2;
      return TOL(luecken(Z(`Im Heft: Zeichne das Dreieck ABC mit ${st('AB')} = ${c} cm, ${st('AC')} = ${b} cm und α = ${g(al)}.`, `Zeichne die Höhe ${st('CD')} ein und miss sie.`, 'Berechne die Höhe und den Flächeninhalt.', ENDE, `Kontrollwerte: ${st('CD')} ≈ {{h}} cm, A ≈ {{A}} cm²`),
        { h: lr(h, [[b * cosG(al), KV]]), A: lr(A, [[c * h, HV], [b * c / 2, HS]]) }, hA2M, { nachweis: [RU(`${b} · sin ${g(al)}`, 'h'), RU(`${c} · ${b} · sin ${g(al)} : 2`, 'A')] }), ['h', 'A']); },
    () => { const b = wahl([6, 7, 8]), c = wahl([9, 10, 11]), al = wahl([42, 48, 54]), h = b * sinG(al), x = b * cosG(al); if (c - x < 2) return null; const a = Math.hypot(h, c - x), u = a + b + c, be = atanG(h / (c - x));
      return zrm(Z(`Gegeben sind ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und α = ${g(al)}.`, 'Berechne den Umfang des Dreiecks.', ENDE), u, [[b + c + h, HS], [a + b, SS]], hA2M,
        { einheit: 'cm', bild: allgB(b, al, be, { masse: [['C', 'A', b], ['A', 'B', c]], winkel: { A: 'α' }, seiten: false }), nachweis: [RU(`√((${b} · sin ${g(al)})² + (${c} − ${b} · cos ${g(al)})²) + ${b} + ${c}`), UMF(['A', 'B', 'C'])] }); },
    () => { const b = wahl([5, 6, 7]), c = wahl([8, 9, 10]), al = wahl(GRAD_M), A = 0.5 * b * c * sinG(al);
      return zr(Z(`Ein Dreieck hat die Seiten ${st('AB')} = ${c} cm und ${st('AC')} = ${b} cm.`, `Sie schließen den Winkel α = ${g(al)} ein.`, 'Berechne den Flächeninhalt.', RUNDE), A, [[b * c / 2, HS], [b * c * sinG(al), HV]], hA2M, { einheit: 'cm²', nachweis: [RU(`0,5 · ${b} · ${c} · sin ${g(al)}`)] }); },
    () => { const b = wahl([6, 7, 8]), c = wahl([9, 10, 12]), A = wahl([18, 20, 24, 15]), x = 2 * A / (b * c); if (x >= 0.95) return null; const al = asinG(x);
      return zr(Z(`Ein spitzwinkliges Dreieck hat ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und den Flächeninhalt ${A} cm².`, 'Berechne den Winkel α.', RUNDE), al, [[asinG(A / (b * c)), HV], [x, UV], [acosG(x), KV]], hA2M, { einheit: '°', nachweis: [RU(`sin⁻¹(2 · ${A} : (${b} · ${c}))`)] }); },
    () => OHNE(aw(Z('Zwei Seiten eines Dreiecks sind fest: b = 6 cm und c = 8 cm.', 'Begründe, für welchen Winkel α der Flächeninhalt am größten ist.'), [opt('Für α = 90°, denn dann ist sin α = 1 und die Höhe ist die ganze Seite b.', true), opt('Für α = 45°, denn das ist die Mitte.', false, null), opt('Für α = 180°, denn dann ist das Dreieck am breitesten.', false, null), opt('Der Flächeninhalt ist für jeden Winkel gleich.', false, HS)], hA2M,
      { nachweis: [RG('0,5 · 6 · 8 · sin 90° = 24')] })),
  ]);
  const hA2E = H('E', 'A = ½ · b · c · sin α gilt auch für stumpfe Winkel. Rückwärts: Stelle die Formel nach der gesuchten Größe um. Für den Umfang fehlende Seiten über die Höhe berechnen.');
  S(A2, 'E', [
    () => { const b = wahl([5, 6, 7]), c = wahl([7, 8, 9]), al = wahl([110, 115, 125, 130]), A = 0.5 * b * c * sinG(al);
      return zr(Z(`Ein Dreieck hat ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und den stumpfen Winkel α = ${g(al)}.`, 'Berechne den Flächeninhalt.', RUNDE), A, [[b * c / 2, HS], [0.5 * b * c * Math.abs(cosG(al)), KV]], hA2E,
        { einheit: 'cm²', bild: stumpf(b, al, c, { masse: [['A', 'C', b], ['A', 'B', c]], winkel: { A: al } }), nachweis: [RU(`0,5 · ${b} · ${c} · sin ${g(al)}`)] }); },
    () => { const s1 = wahl([45, 52, 60]), s2 = wahl([70, 75, 80]), w = wahl([48, 56, 64]), h = s1 * sinG(w), x = s1 * cosG(w), a = Math.hypot(h, s2 - x), A = s2 * h / 2, u = s1 + s2 + a;
      return TOL(luecken(Z(`Im Heft: Ein dreieckiges Feld hat zwei Seiten von ${s1} m und ${s2} m, die einen Winkel von ${g(w)} einschließen.`, 'Skizziere das Feld mit einer passenden Höhe.', 'Berechne den Flächeninhalt und den Umfang.', ENDE, 'Kontrollwerte: A ≈ {{A}} m², u ≈ {{u}} m'),
        { A: lr(A, [[s1 * s2 / 2, HS]]), u: lr(u, [[s1 + s2 + h, HS]]) }, hA2E, { nachweis: [RU(`0,5 · ${s1} · ${s2} · sin ${g(w)}`, 'A'), RU(`${s1} + ${s2} + √((${s1} · sin ${g(w)})² + (${s2} − ${s1} · cos ${g(w)})²)`, 'u')] }), ['A', 'u']); },
    () => { const A = wahl([24, 30, 36]), b = wahl([6, 7, 8]), al = wahl([40, 50, 60, 35]), c = 2 * A / (b * sinG(al));
      return zrm(Z(`Ein Dreieck hat den Flächeninhalt ${A} cm², die Seite ${st('AC')} = ${b} cm und α = ${g(al)}.`, `Berechne die Länge der Seite ${st('AB')}.`, ENDE), c, [[A / (b * sinG(al)), HV], [2 * A * b * sinG(al), FU]], hA2E, { einheit: 'cm', nachweis: [RU(`2 · ${A} : (${b} · sin ${g(al)})`)] }); },
    () => OHNE(aw('Begründe die Formel A = ½ · b · c · sin α für ein spitzwinkliges Dreieck.', [opt('Die Höhe auf c ist h = b · sin α. Mit A = c · h : 2 folgt A = ½ · b · c · sin α.', true), opt('Die Höhe auf c ist h = b · cos α, also A = ½ · b · c · cos α.', false, KV), opt('Ein Dreieck ist ein halbes Rechteck mit den Seiten b und c.', false, HS), opt('sin α ist der Anteil des Rechtecks, den das Dreieck bedeckt.', false, null)], hA2E,
      { bild: allg(4, 50, 62, { winkel: { A: 'α' } }), nachweis: [FREI('h = b · sin α, A = c · h : 2')] })),
    () => { const b = wahl([6, 7, 8]), c = wahl([9, 10, 11]), al = wahl([44, 52, 58]), h = b * sinG(al), x = b * cosG(al); if (c - x < 2) return null; const a = Math.hypot(h, c - x), A = c * h / 2, u = a + b + c;
      return TOL(luecken(Z(`Ein Dreieck hat ${st('AC')} = ${b} cm, ${st('AB')} = ${c} cm und α = ${g(al)}.`, 'Berechne den Flächeninhalt und den Umfang.', ENDE, 'A ≈ {{A}} cm²', 'u ≈ {{u}} cm'), { A: lr(A, [[b * c / 2, HS]]), u: lr(u, [[b + c + h, HS]]) }, hA2E,
        { nachweis: [RU(`0,5 · ${b} · ${c} · sin ${g(al)}`, 'A'), RU(`${b} + ${c} + √((${b} · sin ${g(al)})² + (${c} − ${b} · cos ${g(al)})²)`, 'u')] }), ['A', 'u']); },
    () => { const kk = kind(), [w1, w2] = wahl([[30, 60], [25, 50], [20, 40]]);
      return TR(aw(Z(`${kk} behauptet: Verdoppelt man den Winkel α von ${g(w1)} auf ${g(w2)}, verdoppelt sich der Flächeninhalt.`, 'Die Seiten b und c bleiben gleich.', 'Beurteile.'), [opt(`Stimmt nicht. Der Flächeninhalt wächst mit sin α. sin ${g(w2)} ≈ ${n2t(runde(sinG(w2), 2))} ist weniger als 2 · sin ${g(w1)} ≈ ${n2t(runde(2 * sinG(w1), 2))}.`, true), opt('Stimmt. Der Flächeninhalt ist proportional zum Winkel.', false, null), opt('Stimmt nicht. Der Flächeninhalt bleibt gleich, weil b und c gleich bleiben.', false, HS)], hA2E,
        { nachweis: [RU(`sin ${g(w2)}`, null, 2)] })); },
  ]);

  // ================= V1: gleichschenklige Dreiecke, Vierecke, regelmäßige Vielecke =================
  const hV1F = H('F', 'Die Höhe im gleichschenkligen Dreieck halbiert die Basis. So entstehen zwei gleiche rechtwinklige Dreiecke. Rechne in einem davon.',
    ['Schenkel 10 cm, Basiswinkel 60°: halbe Basis = 10 · cos 60° = 5. Die halbe Basis ist 5 cm lang.', 'Schenkel 8 cm, Basiswinkel 30°: Höhe = 8 · sin 30° = 4. Die Höhe ist 4 cm lang.'],
    'Sieh dir nur die eine Hälfte des Dreiecks an.');
  const rechteck = (a, b, { masse = [], winkel = [], dreh = 0 } = {}) => { let E = { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }; if (dreh) E = drehe(E, dreh);
    return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C']], masse, winkel: [RECHT('B', 'A', 'C'), ...winkel] }); };
  S(V1, 'F', [
    () => { const s = wahl([6, 7, 8, 9, 10]), al = wahl(GRAD_F), x = s * cosG(al);
      return zr(Z('Das Dreieck ist gleichschenklig.', 'Berechne die halbe Basis x.', `Rechne: x = ${s} · cos ${g(al)}`, RUNDE), x, [[s * sinG(al), KV], [s / cosG(al), FU]], hV1F,
        { einheit: 'cm', bild: gleichschenklig(s, al, { masse: [['A', 'C', s], ['A', 'D', 'x']], winkel: { A: al } }), nachweis: [RU(`${s} · cos ${g(al)}`), MASS('A', 'D')] }); },
    () => { const s = wahl([6, 7, 8, 9, 10]), al = wahl(GRAD_F), h = s * sinG(al);
      return zr(Z('Das Dreieck ist gleichschenklig.', 'Berechne die Höhe h.', `Rechne: h = ${s} · sin ${g(al)}`, RUNDE), h, [[s * cosG(al), KV], [s / sinG(al), FU]], hV1F,
        { einheit: 'cm', bild: gleichschenklig(s, al, { masse: [['B', 'C', s], ['C', 'D', 'h']], winkel: { B: al } }), nachweis: [RU(`${s} · sin ${g(al)}`), MASS('C', 'D')] }); },
    () => { const d = wahl([8, 9, 10, 12]), al = wahl([25, 30, 35, 40]), a = d * cosG(al);
      return zr(Z('Im Rechteck ist die Diagonale eingezeichnet.', 'Berechne die Seite a.', `Rechne: a = ${d} · cos ${g(al)}`, RUNDE), a, [[d * sinG(al), KV], [d / cosG(al), FU]], hV1F,
        { einheit: 'cm', bild: rechteck(d * cosG(al), d * sinG(al), { masse: [['A', 'C', `${d} cm`, {}], ['A', 'B', 'a', { frage: true }]], winkel: [['A', 'B', 'C', { wert: al }]] }), nachweis: [RU(`${d} · cos ${g(al)}`), MASS('A', 'B')] }); },
    () => { const x = wahl([3, 4, 5, 6]), al = wahl(GRAD_F), h = x * tanG(al), s = x / cosG(al);
      return zr(Z('Das Dreieck ist gleichschenklig.', 'Berechne die Höhe h.', `Rechne: h = ${x} · tan ${g(al)}`, RUNDE), h, [[x / tanG(al), FU], [x * sinG(al), HF]], hV1F,
        { einheit: 'cm', bild: gleichschenklig(s, al, { masse: [['A', 'D', x], ['C', 'D', 'h']], winkel: { A: al } }), nachweis: [RU(`${x} · tan ${g(al)}`), MASS('C', 'D')] }); },
    () => { const s = wahl([6, 7, 8, 9]), al = wahl(GRAD_F), x = s * cosG(al);
      return TOL(luecken(Z('Das Dreieck ist gleichschenklig.', 'Berechne zuerst die halbe Basis.', 'Berechne dann die ganze Basis.', ENDE, 'halbe Basis ≈ {{x}} cm', 'Basis ≈ {{g}} cm'), { x: lr(x, [[s * sinG(al), KV]]), g: lr(2 * x, [[x, HV]]) }, hV1F,
        { bild: gleichschenklig(s, al, { masse: [['A', 'C', s]], winkel: { A: al } }), nachweis: [RU(`${s} · cos ${g(al)}`, 'x'), RU(`2 · ${s} · cos ${g(al)}`, 'g')] }), ['x', 'g']); },
    () => { const a = wahl([6, 8, 10]), al = wahl([25, 30, 35, 40]), b = a * tanG(al);
      return zr(Z('Im Rechteck ist die Diagonale eingezeichnet.', 'Berechne die Seite b.', `Rechne: b = ${a} · tan ${g(al)}`, RUNDE), b, [[a / tanG(al), FU], [a * sinG(al), HF]], hV1F,
        { einheit: 'cm', bild: rechteck(a, b, { masse: [['A', 'B', `${a} cm`, {}], ['B', 'C', 'b', { frage: true }]], winkel: [['A', 'B', 'C', { wert: al }]] }), nachweis: [RU(`${a} · tan ${g(al)}`), MASS('B', 'C')] }); },
  ]);
  const hV1G = H('G', 'Suche ein rechtwinkliges Dreieck in der Figur. In der Raute halbieren die Diagonalen die Winkel und stehen senkrecht. Im Trapez hilft die Höhe.',
    ['Raute mit a = 10 cm und α = 60°: Die halbe Diagonale ist 10 · cos 30° ≈ 8,7. Die ganze Diagonale ist etwa 17,3 cm lang.'],
    'Zeichne das rechtwinklige Dreieck farbig nach.');
  const raute = (a, al, { masse = [], winkel = [], dreh = 0 } = {}) => { const e = a * cosG(al / 2), f = a * sinG(al / 2); let E = { A: [-e, 0], B: [0, -f], C: [e, 0], D: [0, f], M: [0, 0] }; if (dreh) E = drehe(E, dreh);
    return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]], masse, winkel: [RECHT('M', 'C', 'D'), ...winkel] }); };
  const trapez = (a, s, al, { masse = [], winkel = [], dreh = 0 } = {}) => { const x = s * cosG(al), h = s * sinG(al); let E = { A: [0, 0], B: [a, 0], C: [a - x, h], D: [x, h], E: [x, 0] }; if (dreh) E = drehe(E, dreh);
    return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C', { gleich: 1 }], ['C', 'D'], ['D', 'A', { gleich: 1 }], ['D', 'E', { stil: 'hilfs' }]], masse, winkel: [RECHT('E', 'B', 'D'), ...winkel] }); };
  S(V1, 'G', [
    () => { const a = wahl([6, 7, 8, 9]), al = wahl([50, 60, 70, 80]), x = a * cosG(al / 2);
      return zr(Z('Die Diagonalen der Raute halbieren die Winkel.', 'Berechne die Strecke von A bis M.', RUNDE), x, [[a * cosG(al), HV], [a * sinG(al / 2), KV]], hV1G,
        { einheit: 'cm', bild: raute(a, al, { masse: [['A', 'D', `${a} cm`, {}], ['A', 'M', '?', { frage: true }]], winkel: [['A', 'B', 'D', { wert: al }]] }), nachweis: [RU(`${a} · cos ${g(al / 2)}`), MASS('A', 'M')] }); },
    () => { const a = wahl([10, 12, 14]), s = wahl([4, 5, 6]), al = wahl([50, 55, 60, 65]), h = s * sinG(al);
      return zr(Z('Das Trapez ist gleichschenklig.', 'Berechne die Höhe h.', RUNDE), h, [[s * cosG(al), KV], [s / sinG(al), FU]], hV1G,
        { einheit: 'cm', bild: trapez(a, s, al, { masse: [['A', 'D', `${s} cm`, {}], ['D', 'E', 'h', { frage: true }]], winkel: [['A', 'B', 'D', { wert: al }]] }), nachweis: [RU(`${s} · sin ${g(al)}`), MASS('D', 'E')] }); },
    () => { const a = wahl([6, 7, 8, 9]), al = wahl([50, 60, 70, 80]), e = 2 * a * cosG(al / 2);
      return zrm(Z('Die Diagonalen der Raute halbieren sich und die Winkel.', 'Berechne die Länge der Diagonale e von A nach C.', ENDE), e, [[a * cosG(al / 2), HV], [2 * a * cosG(al), HV]], hV1G,
        { einheit: 'cm', bild: raute(a, al, { masse: [['A', 'D', `${a} cm`, {}], ['A', 'C', 'e', { frage: true }]], winkel: [['A', 'B', 'D', { wert: al }]] }), nachweis: [RU(`2 · ${a} · cos ${g(al / 2)}`), MASS('A', 'C')] }); },
    () => { const h = wahl([4, 5, 6]), al = wahl(GRAD_G.filter((x) => x > 30)), s = h / sinG(al);
      return zr(Z('Das Dreieck ist gleichschenklig.', 'Berechne die Länge eines Schenkels.', RUNDE), s, [[h * sinG(al), FU], [h / cosG(al), KV]], hV1G,
        { einheit: 'cm', bild: gleichschenklig(s, al, { masse: [['C', 'D', h], ['B', 'C', '?']], winkel: { B: al }, dreh: drehG() }), nachweis: [RU(`${h} : sin ${g(al)}`), MASS('B', 'C')] }); },
    () => { const a = wahl([10, 12, 14]), s = wahl([4, 5]), al = wahl([50, 55, 60, 65]), c = a - 2 * s * cosG(al);
      return zrm(Z('Das Trapez ist gleichschenklig.', 'Berechne die Länge der oberen Seite.', ENDE), c, [[a - s * cosG(al), HV], [a - 2 * s * sinG(al), KV]], hV1G,
        { einheit: 'cm', bild: trapez(a, s, al, { masse: [['A', 'B', `${a} cm`, {}], ['A', 'D', `${s} cm`, {}], ['C', 'D', '?', { frage: true }]], winkel: [['A', 'B', 'D', { wert: al }]] }), nachweis: [RU(`${a} − 2 · ${s} · cos ${g(al)}`), MASS('C', 'D')] }); },
    () => { const kk = kind(), [b, s] = wahl([[10, 6], [8, 5], [12, 7], [10, 7]]), al = acosG(b / 2 / s);
      return TR(aw(Z(`Ein gleichschenkliges Dreieck hat die Basis ${b} cm und die Schenkel ${s} cm.`, `${kk} rechnet für den Basiswinkel: cos α = ${b} : ${s}`, 'Beurteile.'), [opt(`Stimmt nicht.\nDie Ankathete ist die halbe Basis.\nRichtig ist cos α = ${b / 2} : ${s}, also α ≈ ${n2t(runde(al, 1))}°.`, true), opt('Stimmt.\nDie Basis liegt am Basiswinkel an.\nDer Schenkel ist die Hypotenuse.\nAlso ist cos α richtig.', false, GG), opt(`Stimmt nicht.\nRichtig ist sin α = ${b / 2} : ${s}.`, false, KV)], hV1G,
        { bild: gleichschenklig(s, al, { masse: [['A', 'B', b], ['A', 'C', s]], winkel: { A: 'α' } }), nachweis: [RU(`cos⁻¹(${b / 2} : ${s})`)] })); },
  ]);
  const hV1M = H('M', 'Regelmäßiges n-Eck: Verbinde den Mittelpunkt mit zwei Nachbarecken. Der Mittelpunktswinkel ist 360° : n; die Höhe halbiert ihn und die Seite.',
    'Zeichne ein Bestimmungsdreieck und halbiere es.');
  const VIELECKE = [[5, 'Fünfeck'], [6, 'Sechseck'], [8, 'Achteck'], [10, 'Zehneck']];
  S(V1, 'M', [
    () => { const [n, name] = wahl(VIELECKE), s = wahl([4, 5, 6, 3.5]), r = s / 2 / sinG(180 / n);
      return zr(Z(`Ein regelmäßiges ${name} hat die Seitenlänge ${n2t(s)} cm.`, 'Berechne den Abstand einer Ecke vom Mittelpunkt (Umkreisradius).', RUNDE), r, [[s / sinG(180 / n), HV], [s / 2 / sinG(360 / n), HV], [s / 2 / cosG(180 / n), KV]], hV1M, { einheit: 'cm', nachweis: [RU(`${n2t(s)} : 2 : sin(180° : ${n})`)] }); },
    () => { const [n, name] = wahl(VIELECKE), s = wahl([4, 5, 6]), hi = s / 2 / tanG(180 / n), A = n * s * hi / 2;
      return zrm(Z(`Ein regelmäßiges ${name} hat die Seitenlänge ${s} cm.`, 'Berechne seinen Flächeninhalt.', ENDE), A, [[s * hi / 2, SS], [n * s * hi, HV]], hV1M, { einheit: 'cm²', nachweis: [RU(`${n} · ${s} · (${s} : 2 : tan(180° : ${n})) : 2`)] }); },
    () => { const b = wahl([8, 9.6, 10.4, 7.2]), s = wahl([6, 7, 8]), al = acosG(b / 2 / s);
      return zr(Z(`Ein gleichschenkliges Dreieck hat die Basis ${st('AB')} = ${n2t(b)} cm und die Schenkel ${n2t(s)} cm.`, 'Berechne den Basiswinkel.', RUNDE), al, [[acosG(Math.min(1, b / s)), GG], [asinG(b / 2 / s), KV]], hV1M,
        { einheit: '°', bild: gleichschenklig(s, al, { masse: [['A', 'B', b], ['A', 'C', s]], winkel: { A: '?' }, dreh: drehG() }), nachweis: [RU(`cos⁻¹(${n2t(b)} : 2 : ${s})`), WMASS('A', 'B', 'C')] }); },
    () => { const e = wahl([10, 12, 8, 14]), f = wahl([6, 7, 5, 9]), al = 2 * atanG(f / e); if (f >= e) return null;
      return zr(Z(`Eine Raute hat die Diagonalen e = ${e} cm und f = ${f} cm.`, 'Berechne den Innenwinkel an der Ecke, an der die Diagonale e beginnt.', RUNDE), al, [[atanG(f / e), HV], [2 * atanG(e / f), BU]], hV1M, { einheit: '°', nachweis: [RU(`2 · tan⁻¹(${f} : ${e})`)] }); },
    () => { const a = wahl([10, 12, 14]), s = wahl([4, 5, 6]), al = wahl([55, 60, 65, 70]), h = s * sinG(al), c = a - 2 * s * cosG(al), A = (a + c) / 2 * h;
      return zrm(Z(`Ein gleichschenkliges Trapez hat die Grundseite ${a} cm und die Schenkel ${s} cm.`, `Die Winkel an der Grundseite sind ${g(al)} groß.`, 'Berechne den Flächeninhalt.', ENDE), A, [[a * h, SS], [(a + c) * h, HV]], hV1M, { einheit: 'cm²', nachweis: [RU(`(${a} + ${a} − 2 · ${s} · cos ${g(al)}) : 2 · ${s} · sin ${g(al)}`)] }); },
    () => { const kk = kind(), [n, name] = wahl(VIELECKE.slice(0, 2));
      return OHNE(aw(Z(`Ein regelmäßiges ${name} hat den Mittelpunktswinkel 360° : ${n} = ${360 / n}°.`, `${kk} meint: Im rechtwinkligen Hilfsdreieck rechnet man mit ${360 / n}°.`, 'Beurteile.'), [opt(`Stimmt nicht. Die Höhe halbiert den Mittelpunktswinkel. Im Hilfsdreieck liegt ${180 / n}°.`, true), opt('Stimmt. Der Mittelpunktswinkel liegt im Hilfsdreieck.', false, HV), opt(`Stimmt nicht. Man rechnet mit 180° − ${360 / n}° = ${180 - 360 / n}°.`, false, WS)], hV1M, { nachweis: [RG(`360 : ${n} : 2 = ${180 / n}`)] })); },
  ]);
  const hV1E = H('E', 'Zerlege die Figur in rechtwinklige Dreiecke mit bekannten Größen. Im regelmäßigen n-Eck: halber Mittelpunktswinkel 180° : n und halbe Seite.');
  S(V1, 'E', [
    () => { const [n, name] = wahl(VIELECKE), r = wahl([5, 6, 8, 4.5]), s = 2 * r * sinG(180 / n);
      return zr(Z(`Ein regelmäßiges ${name} hat den Umkreisradius ${n2t(r)} cm.`, 'Berechne seine Seitenlänge.', RUNDE), s, [[r * sinG(180 / n), HV], [2 * r * sinG(360 / n), HV], [2 * r * cosG(180 / n), KV]], hV1E, { einheit: 'cm', nachweis: [RU(`2 · ${n2t(r)} · sin(180° : ${n})`)] }); },
    () => { const a = wahl([12, 14, 15]), h = wahl([4, 5]), al = wahl([50, 60, 70]), be = wahl([40, 45, 55]), c = a - h / tanG(al) - h / tanG(be);
      return zrm(Z(`Ein Trapez hat die Grundseite ${a} cm und die Höhe ${h} cm.`, `Die Winkel an der Grundseite sind ${g(al)} und ${g(be)}.`, 'Berechne die Länge der oberen Seite.', ENDE), c, [[a - h * tanG(al) - h * tanG(be), FU], [a - 2 * h / tanG(al), SS]], hV1E, { einheit: 'cm', nachweis: [RU(`${a} − ${h} : tan ${g(al)} − ${h} : tan ${g(be)}`)] }); },
    () => { const a = wahl([5, 6, 7, 8]), al = wahl([40, 50, 65, 75]), A = a * a * sinG(al);
      return zrm(Z(`Eine Raute hat die Seitenlänge ${a} cm und den Innenwinkel ${g(al)}.`, 'Berechne ihren Flächeninhalt.', ENDE), A, [[a * a, SS], [a * a * sinG(al) / 2, HV], [a * a * cosG(al), KV]], hV1E, { einheit: 'cm²', nachweis: [RU(`${a} · ${a} · sin ${g(al)}`)] }); },
    () => OHNE(aw('Begründe: Im regelmäßigen n-Eck mit dem Umkreisradius r ist jede Seite s = 2 · r · sin(180° : n).', [opt('Das Dreieck aus Mittelpunkt und zwei Nachbarecken ist gleichschenklig mit dem Winkel 360° : n. Die Höhe halbiert Winkel und Seite: s : 2 = r · sin(180° : n).', true), opt('Der Umfang ist 2 · r · π, also ist jede Seite ein Teil davon.', false, null), opt('Im Hilfsdreieck ist r die Gegenkathete zu 180° : n.', false, HF), opt('Weil der Mittelpunktswinkel 180° : n ist.', false, HV)], hV1E, { nachweis: [RG('2 · 1 · sin(180° : 6) = 1')] })),
    () => { const A = wahl([20, 24, 30, 36]), al = wahl([35, 40, 50, 55]), x = Math.sqrt(A / tanG(al)), gB = 2 * x;
      return zrm(Z(`Ein gleichschenkliges Dreieck hat den Flächeninhalt ${A} cm² und die Basiswinkel ${g(al)}.`, 'Berechne die Länge der Basis.', 'Tipp: Nenne die halbe Basis x. Dann ist die Höhe x · tan α.', ENDE), gB, [[x, HV], [2 * Math.sqrt(A * tanG(al)), FU]], hV1E, { einheit: 'cm', nachweis: [RU(`2 · √(${A} : tan ${g(al)})`)] }); },
    () => { const kk = kind(), d = 10;
      return TR(aw(Z(`Ein Rechteck hat die Diagonale ${d} cm. Der Winkel α zwischen Diagonale und langer Seite ändert sich.`, `${kk} behauptet: Der Flächeninhalt ist bei α = 45° am größten.`, 'Beurteile.'), [opt(`Stimmt. Es ist A = ${d} · cos α · ${d} · sin α. Bei 45° ist A = 50 cm², bei 30° nur etwa 43,3 cm².`, true), opt('Stimmt nicht. Bei 30° ist das Rechteck länger und hat mehr Fläche.', false, null), opt('Stimmt nicht. Der Flächeninhalt hängt nur von der Diagonale ab.', false, null)], hV1E,
        { nachweis: [RG(`${d} · cos 45° · ${d} · sin 45° = 50`, `${d} · cos 30° · ${d} · sin 30° ≈ 43,3`)] })); },
  ]);

  // ================= V2: zusammengesetzte Figuren =================
  const hV2F = H('F', 'Die Figur besteht aus zwei rechtwinkligen Dreiecken. Rechne zuerst in dem Dreieck, in dem zwei Größen bekannt sind.',
    ['Erstes Dreieck: Hypotenuse 8 cm, Winkel 30°. Die gemeinsame Seite ist 8 · sin 30° = 4. Sie ist 4 cm lang.'],
    'Welches Dreieck hat eine bekannte Seite und einen bekannten Winkel?');
  // Zwei rechtwinklige Dreiecke ADC und DBC mit der gemeinsamen Seite CD (wie das allgemeine Dreieck, nur ohne Namen a, b, c).
  const zwei = (h, al, be, o) => allg(h, al, be, { seiten: false, ...o });
  const haus = (b, w, s, al, { masse = [], winkel = [] } = {}) => { const hd = (b / 2) * tanG(al); const E = { A: [0, 0], B: [b, 0], C: [b, w], D: [0, w], S: [b / 2, w + hd], F: [b / 2, w] };
    void s; return figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['D', 'S'], ['S', 'C'], ['S', 'F', { stil: 'hilfs' }]], masse, winkel: [RECHT('F', 'C', 'S'), ...winkel], ohneName: ['A', 'B', 'C', 'D', 'S', 'F'] }); };
  S(V2, 'F', [
    () => { const s = wahl([6, 7, 8, 9]), al = wahl([35, 40, 45, 50]), be = wahl([55, 60, 65]), h = s * sinG(al);
      return zr(Z('Die Figur besteht aus zwei rechtwinkligen Dreiecken.', 'Berechne die gemeinsame Seite h.', `Rechne: h = ${s} · sin ${g(al)}`, RUNDE), h, [[s * cosG(al), KV], [s / sinG(al), FU]], hV2F,
        { einheit: 'cm', bild: zwei(h, al, be, { masse: [['A', 'C', s], ['C', 'D', 'h']], winkel: { A: al, B: be } }), nachweis: [RU(`${s} · sin ${g(al)}`), MASS('C', 'D')] }); },
    () => { const h = wahl([4, 5, 6]), al = wahl([35, 40, 45]), be = wahl([50, 55, 60, 65]), x = h / tanG(be);
      return zr(Z('Die gemeinsame Seite h ist schon bekannt.', 'Berechne im rechten Dreieck die Strecke x.', `Rechne: x = ${h} : tan ${g(be)}`, RUNDE), x, [[h * tanG(be), FU], [h / sinG(be), HF]], hV2F,
        { einheit: 'cm', bild: zwei(h, al, be, { masse: [['C', 'D', h], ['D', 'B', 'x']], winkel: { B: be } }), nachweis: [RU(`${h} : tan ${g(be)}`), MASS('D', 'B')] }); },
    () => { const b = wahl([8, 10, 12]), w = wahl([5, 6]), al = wahl([30, 35, 40, 45]), s = b / 2 / cosG(al), hd = b / 2 * tanG(al);
      return zr(Z('Das Haus hat ein Dach mit zwei gleich langen Seiten.', 'Berechne die Höhe des Dachs.', `Rechne: h = ${n2t(runde(s, 3))} · sin ${g(al)}`, RUNDE), hd, [[s * cosG(al), KV]], hV2F,
        { einheit: 'm', bild: haus(b, w, s, al, { masse: [['D', 'S', `${n2t(runde(s, 3))} m`, {}], ['F', 'S', 'h', { frage: true }]], winkel: [['D', 'C', 'S', { wert: al }]] }), nachweis: [RU(`${n2t(runde(s, 3))} · sin ${g(al)}`), MASS('F', 'S')] }); },
    () => { const a = wahl([6, 7, 8]), al = wahl([30, 35, 40]), d = a / cosG(al), al2 = wahl([25, 30, 35]);
      const E = { A: [0, 0], B: [a, 0], C: [a, a * tanG(al)] }, C = E.C, dir = [C[0] / d, C[1] / d], n = [-dir[1], dir[0]], e = d * tanG(al2), D = [C[0] + n[0] * e, C[1] + n[1] * e];
      return zr(Z('Das Viereck besteht aus zwei rechtwinkligen Dreiecken.', 'Berechne die Diagonale d.', `Rechne: d = ${a} : cos ${g(al)}`, RUNDE), d, [[a * cosG(al), FU], [a / sinG(al), KV]], hV2F,
        { einheit: 'cm', bild: figur({ punkte: { ...E, D }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C']], masse: [['A', 'B', `${a} cm`, {}], ['A', 'C', 'd', { frage: true }]], winkel: [RECHT('B', 'A', 'C'), RECHT('C', 'A', 'D'), ['A', 'B', 'C', { wert: al }]] }), nachweis: [RU(`${a} : cos ${g(al)}`), MASS('A', 'C')] }); },
    () => { const s = wahl([6, 7, 8]), al = wahl([35, 40, 45]), be = wahl([55, 60, 65]), h = s * sinG(al), x = h / tanG(be);
      return TOL(luecken(Z('Berechne zuerst im linken Dreieck die Seite h.', 'Berechne dann im rechten Dreieck die Strecke x.', ENDE, 'h ≈ {{h}} cm', 'x ≈ {{x}} cm'), { h: lr(h, [[s * cosG(al), KV]]), x: lr(x, [[h * tanG(be), FU]]) }, hV2F,
        { bild: zwei(h, al, be, { masse: [['A', 'C', s], ['C', 'D', 'h'], ['D', 'B', 'x']], winkel: { A: al, B: be } }), nachweis: [RU(`${s} · sin ${g(al)}`, 'h'), RU(`${s} · sin ${g(al)} : tan ${g(be)}`, 'x'), MASS('C', 'D', 'h'), MASS('D', 'B', 'x')] }), ['h', 'x']); },
    () => { const s = wahl([6, 7, 8]), al = wahl([35, 40, 45]), be = wahl([55, 60]);
      return OHNE(aw(Z('Die Figur besteht aus zwei rechtwinkligen Dreiecken.', 'Gesucht ist die Strecke x.', 'Kreuze an: Wo rechnest du zuerst'), [opt('im linken Dreieck', true), opt('im rechten Dreieck', false, SS), opt('im ganzen Dreieck', false, OR)], hV2F,
        { bild: zwei(s * sinG(al), al, be, { masse: [['A', 'C', s], ['D', 'B', 'x']], winkel: { A: al, B: be } }), nachweis: [FREI('Nur im linken Dreieck sind eine Seite und ein Winkel bekannt')] })); },
  ]);
  const hV2G = H('G', 'Rechne Schritt für Schritt: Was du im ersten Dreieck berechnest, ist im zweiten Dreieck bekannt. Runde erst ganz am Ende.',
    ['Erstes Dreieck: h = 8 · sin 30° = 4. Zweites Dreieck mit 45°: x = 4 : tan 45° = 4. Die Strecke x ist 4 cm lang.'],
    'Markiere die gemeinsame Seite der beiden Dreiecke.');
  S(V2, 'G', [
    () => { const s = wahl([6, 7, 8, 9]), al = wahl(GRAD_G.filter((x) => x < 55)), be = wahl([55, 62, 68]), h = s * sinG(al), t = h / sinG(be);
      return zrm(Z('Die Figur besteht aus zwei rechtwinkligen Dreiecken.', 'Berechne die Länge der Strecke t.', ENDE), t, [[h * sinG(be), FU], [s * sinG(be), SS]], hV2G,
        { einheit: 'cm', bild: zwei(h, al, be, { masse: [['A', 'C', s], ['B', 'C', 't']], winkel: { A: al, B: be }, dreh: drehG() }), nachweis: [RU(`${s} · sin ${g(al)} : sin ${g(be)}`), MASS('B', 'C')] }); },
    () => { const a = wahl([5, 6, 7]), al = wahl([28, 32, 36]), al2 = wahl([24, 30, 38]), d = a / cosG(al), e = d / cosG(al2);
      const C = [a, a * tanG(al)], dir = [C[0] / d, C[1] / d], n = [-dir[1], dir[0]], D = [C[0] + n[0] * d * tanG(al2), C[1] + n[1] * d * tanG(al2)];
      return zrm(Z('Das Viereck besteht aus zwei rechtwinkligen Dreiecken.', 'Berechne die Länge der Strecke von A nach D.', ENDE), e, [[d, SS], [a / cosG(al + al2), null]], hV2G,
        { einheit: 'cm', bild: figur({ punkte: { A: [0, 0], B: [a, 0], C, D }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C']], masse: [['A', 'B', `${a} cm`, {}], ['A', 'D', '?', { frage: true }]], winkel: [RECHT('B', 'A', 'C'), RECHT('C', 'A', 'D'), ['A', 'B', 'C', { wert: al }], ['A', 'C', 'D', { wert: al2 }]] }), nachweis: [RU(`${a} : cos ${g(al)} : cos ${g(al2)}`), MASS('A', 'D')] }); },
    () => { const b = wahl([8, 9, 10]), w = wahl([5, 5.5, 6]), al = wahl([30, 35, 40, 45]), hd = b / 2 * tanG(al), H0 = w + hd;
      return zrm(Z(`Ein Haus ist ${b} m breit.`, `Die Wände sind ${n2t(w)} m hoch.`, `Das Dach ist um ${g(al)} geneigt.`, 'Berechne die Höhe des ganzen Hauses.', ENDE), H0, [[hd, SS], [w + b * tanG(al), GG]], hV2G,
        { einheit: 'm', bild: haus(b, w, 0, al, { masse: [['A', 'B', `${b} m`, {}], ['B', 'C', `${n2t(w)} m`, {}]], winkel: [['D', 'C', 'S', { wert: al }]] }), nachweis: [RU(`${n2t(w)} + ${b} : 2 · tan ${g(al)}`)] }); },
    () => { const h = wahl([4, 5, 6]), al = wahl([40, 45, 50]), be = wahl(GRAD_G.filter((x) => x > 40)), t = h / sinG(be);
      return zr(Z('Die gemeinsame Seite h ist bekannt.', 'Berechne die Strecke t.', RUNDE), t, [[h * sinG(be), FU], [h / cosG(be), KV]], hV2G,
        { einheit: 'cm', bild: zwei(h, al, be, { masse: [['C', 'D', h], ['B', 'C', 't']], winkel: { B: be }, dreh: drehG() }), nachweis: [RU(`${h} : sin ${g(be)}`), MASS('B', 'C')] }); },
    () => { const s1 = wahl([5, 6]), s2 = wahl([8, 9, 10]), al = wahl([50, 55, 60]), q = s1 * sinG(al), x1 = s1 * cosG(al); if (s2 <= q + 1) return null; const x2 = Math.sqrt(s2 * s2 - q * q), l = x1 + x2;
      const E = { A: [0, 0], B: [x1, q], C: [l, 0], D: [x1, -q], M: [x1, 0] };
      return zrm(Z('Ein Drachen hat oben zwei kurze und unten zwei lange Seiten.', 'Die Querstange steht senkrecht auf der Längsstange.', 'Berechne die Länge der Querstange.', ENDE), 2 * q, [[q, HV], [2 * x1, KV]], hV2G,
        { einheit: 'cm', bild: figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]], masse: [['A', 'B', `${s1} cm`, {}], ['B', 'D', '?', { frage: true }]], winkel: [RECHT('M', 'C', 'B'), ['A', 'C', 'B', { wert: al }]], ohneName: ['M'] }), nachweis: [RU(`2 · ${s1} · sin ${g(al)}`), MASS('B', 'D')] }); },
    () => { const kk = kind(), s = wahl([6, 7, 8]), al = wahl([35, 40]), be = wahl([55, 60]), h = s * sinG(al), x = h / tanG(be), f = s / tanG(be);
      return ur(Z(`${kk} rechnet für x: x = ${s} : tan ${g(be)} ≈ ${n2t(runde(f, 1))}`, 'Beurteile.'), runde(f, 1), runde(x, 1), SS, [[h * tanG(be), FU]], hV2G,
        { term: `${s} · sin ${g(al)} : tan ${g(be)}`, einheit: 'cm', taschenrechner: true, bild: zwei(h, al, be, { masse: [['A', 'C', s], ['D', 'B', 'x']], winkel: { A: al, B: be } }) }); },
  ]);
  const hV2M = H('M', 'Suche eine Kette von rechtwinkligen Dreiecken: vom Bekannten zum Gesuchten. Notiere Zwischenergebnisse genauer, als das Endergebnis verlangt.',
    'Beschrifte die Teildreiecke mit Nummern und rechne in der Reihenfolge.');
  S(V2, 'M', [
    () => { const a = wahl([5.5, 6.4, 7.2]), al = wahl([31.5, 36.4, 28.6]), al2 = wahl([22.5, 34.2, 41.8]), d = a / cosG(al), e = d * tanG(al2);
      const C = [a, a * tanG(al)], dir = [C[0] / d, C[1] / d], n = [-dir[1], dir[0]], D = [C[0] + n[0] * e, C[1] + n[1] * e];
      return zrm(Z('Das Viereck ABCD hat bei B und C rechte Winkel.', `Berechne die Länge von ${st('CD')}.`, ENDE), e, [[a * tanG(al2), SS], [d * sinG(al2), HF]], hV2M,
        { einheit: 'cm', bild: figur({ punkte: { A: [0, 0], B: [a, 0], C, D }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }]], masse: [['A', 'B', `${n2t(a)} cm`, {}], ['C', 'D', '?', { frage: true }]], winkel: [RECHT('B', 'A', 'C'), RECHT('C', 'A', 'D'), ['A', 'B', 'C', { wert: al }], ['A', 'C', 'D', { wert: al2 }]] }), nachweis: [RU(`${n2t(a)} : cos ${g(al)} · tan ${g(al2)}`), MASS('C', 'D')] }); },
    () => { const a = wahl([60, 70, 80]), h = wahl([30, 35, 40]), al = wahl([60, 65, 70]), be = wahl([45, 50, 55]), c = a - h / tanG(al) - h / tanG(be), A = (a + c) / 2 * h;
      return TOL(luecken(Z(`Im Heft: Ein Grundstück hat die Form eines Trapezes. Die parallelen Seiten haben den Abstand ${h} m, die längere ist ${a} m lang.`, `Die Winkel an der längeren Seite sind ${g(al)} und ${g(be)}.`, 'Skizziere das Grundstück und berechne die kürzere parallele Seite und den Flächeninhalt.', ENDE, 'Kontrollwerte: kürzere Seite ≈ {{c}} m, A ≈ {{A}} m²'),
        { c: lr(c, [[a - h * tanG(al) - h * tanG(be), FU]]), A: lr(A, [[a * h, SS], [(a + c) * h, HV]]) }, hV2M, { nachweis: [RU(`${a} − ${h} : tan ${g(al)} − ${h} : tan ${g(be)}`, 'c'), RU(`(${a} + ${a} − ${h} : tan ${g(al)} − ${h} : tan ${g(be)}) : 2 · ${h}`, 'A')] }), ['c', 'A']); },
    () => { const s1 = wahl([5, 6]), s2 = wahl([9, 10, 11]), al = wahl([48, 55, 62]), q = s1 * sinG(al); if (s2 <= q + 1) return null; const be = asinG(q / s2), x1 = s1 * cosG(al), x2 = s2 * cosG(be);
      const E = { A: [0, 0], B: [x1, q], C: [x1 + x2, 0], D: [x1, -q], M: [x1, 0] };
      return zrm(Z('Ein Drachenviereck ABCD hat die Symmetrieachse AC.', `Berechne den Winkel ${'∢'}BCA.`, ENDE), be, [[asinG(q / s1), SS], [acosG(q / s2), KV]], hV2M,
        { einheit: '°', bild: figur({ punkte: E, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }], ['B', 'D', { stil: 'hilfs' }]], masse: [['A', 'B', `${s1} cm`, {}], ['B', 'C', `${s2} cm`, {}]], winkel: [RECHT('M', 'C', 'B'), ['A', 'C', 'B', { wert: al }], ['C', 'A', 'B', { n: '?', frage: true }]], ohneName: ['M'] }), nachweis: [RU(`sin⁻¹(${s1} · sin ${g(al)} : ${s2})`), WMASS('C', 'A', 'B')] }); },
    () => { const b = wahl([8, 9, 10]), w = wahl([5, 6]), al = wahl([32, 38, 42]), A = b * w + b * (b / 2 * tanG(al)) / 2;
      return zrm(Z(`Die Vorderseite eines Hauses besteht aus einem Rechteck (${b} m breit, ${w} m hoch) und einem gleichschenkligen Giebeldreieck.`, `Die Dachneigung ist ${g(al)}.`, 'Berechne den Flächeninhalt der Vorderseite.', ENDE), A, [[b * w, SS], [b * w + b * (b / 2 * tanG(al)), HV]], hV2M,
        { einheit: 'm²', nachweis: [RU(`${b} · ${w} + ${b} · ${b} : 2 · tan ${g(al)} : 2`)] }); },
    () => { const a = wahl([12, 14, 16]), h = wahl([4, 5]), al = wahl([55, 60, 65]), be = wahl([45, 50]), s1 = h / sinG(al), s2 = h / sinG(be), c = a - h / tanG(al) - h / tanG(be), u = a + c + s1 + s2;
      return zrm(Z(`Ein Trapez hat die Grundseite ${a} cm und die Höhe ${h} cm.`, `Die Winkel an der Grundseite sind ${g(al)} und ${g(be)}.`, 'Berechne den Umfang.', ENDE), u, [[a + c + 2 * h, HS], [a + s1 + s2, SS]], hV2M,
        { einheit: 'cm', nachweis: [RU(`${a} + (${a} − ${h} : tan ${g(al)} − ${h} : tan ${g(be)}) + ${h} : sin ${g(al)} + ${h} : sin ${g(be)}`)] }); },
    () => { const kk = kind();
      return OHNE(aw(Z('In einer Figur aus zwei rechtwinkligen Dreiecken ist die Strecke x gesucht.', `${kk} rundet das Zwischenergebnis h auf eine ganze Zahl und rechnet damit weiter.`, 'Beurteile.'), [opt('Ungünstig. Das Runden des Zwischenergebnisses verfälscht x. Man rechnet mit dem ungerundeten Wert weiter und rundet erst am Ende.', true), opt('Richtig. So wird die Rechnung einfacher und das Ergebnis bleibt gleich.', false, ZR), opt('Richtig. Zwischenergebnisse muss man immer auf ganze Zahlen runden, sonst wird die Rechnung zu ungenau und das Ergebnis falsch.', false, ZR)], hV2M, { nachweis: [FREI('Runden im Zwischenschritt führt zu einem Rundungsfehler im Endergebnis')] })); },
  ]);
  const hV2E = H('E', 'Zerlege die Figur in rechtwinklige Dreiecke und verknüpfe sie über gemeinsame Seiten. Stelle bei zwei Unbekannten eine Gleichung auf. Runde erst am Ende.');
  S(V2, 'E', [
    () => { const d = wahl([40, 50, 60]), w1 = wahl([24, 28, 32]), w2 = wahl([38, 42, 46]), h = d / (1 / tanG(w1) - 1 / tanG(w2)), aug = wahl([1.5, 1.6, 1.7]);
      return zrm(Z(`Ein Kirchturm wird vermessen. Von Punkt P sieht man die Spitze unter ${g(w1)}, ${d} m näher am Turm unter ${g(w2)}.`, `Das Messgerät steht ${n2t(aug)} m über dem Boden.`, 'Berechne die Höhe des Turms.', ENDE), h + aug, [[h, SS], [d * tanG(w1) + aug, null]], hV2E,
        { einheit: 'm', nachweis: [RU(`${d} : (1 : tan ${g(w1)} − 1 : tan ${g(w2)}) + ${n2t(aug)}`)] }); },
    () => { const AB = wahl([120, 150, 180]), al = wahl([42, 48, 54]), be = wahl([56, 62, 68]), h = AB / (1 / tanG(al) + 1 / tanG(be)), AC = h / sinG(al), BC = h / sinG(be);
      return TOL(luecken(Z(`Im Heft: Um die Breite eines Sees zu bestimmen, misst man am Ufer die Strecke ${st('AB')} = ${AB} m.`, `Ein Punkt C am anderen Ufer erscheint von A unter ${g(al)} und von B unter ${g(be)} zur Strecke ${st('AB')}.`, `Skizziere die Lage mit der Höhe von C auf ${st('AB')}. Berechne die Höhe und die Entfernung ${st('AC')}.`, ENDE, `Kontrollwerte: Höhe ≈ {{h}} m, ${st('AC')} ≈ {{a}} m`),
        { h: lr(h, [[AB * tanG(al) / 2, null], [AB * sinG(al), OR]]), a: lr(AC, [[BC, SS], [h * sinG(al), FU]]) }, hV2E, { nachweis: [RU(`${AB} : (1 : tan ${g(al)} + 1 : tan ${g(be)})`, 'h'), RU(`${AB} : (1 : tan ${g(al)} + 1 : tan ${g(be)}) : sin ${g(al)}`, 'a')] }), ['h', 'a']); },
    () => { const a = wahl([8, 9, 10]), b = wahl([5, 6]), c = wahl([3, 4]), w = atanG(b / a), w2 = atanG(c / a);
      return zrm(Z(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Von der Ecke A geht eine Strecke zur gegenüberliegenden langen Seite.`, `Sie trifft diese Seite ${c} cm vor der Ecke C.`, 'Berechne den Winkel zwischen dieser Strecke und der Diagonale AC.', ENDE), w - atanG(b / (a - c)) > 0 ? w - atanG(b / (a - c)) : atanG(b / (a - c)) - w, [[w2, SS], [w, SS]], hV2E,
        { einheit: '°', nachweis: [RU(`tan⁻¹(${b} : (${a} − ${c})) − tan⁻¹(${b} : ${a})`)] }); },
    () => OHNE(aw(Z('Eine Figur besteht aus zwei rechtwinkligen Dreiecken mit der gemeinsamen Seite h.', 'Bekannt sind nur die Winkel α und β an den Enden der Grundseite c und die Länge von c. Die Höhe h teilt c in zwei Stücke.', 'Begründe, wie man h trotzdem berechnen kann.'),
      [opt('Man drückt beide Grundseiten durch h aus (h : tan α und h : tan β). Ihre Summe ist bekannt, daraus ergibt sich eine Gleichung für h.', true), opt('Gar nicht. Man braucht in jedem rechtwinkligen Dreieck mindestens zwei Seiten. Hier ist in keinem Teildreieck eine Seite bekannt.', false, null), opt('Man teilt die Summe einfach in zwei gleiche Hälften.', false, null), opt('Man rechnet h = Summe · tan α.', false, SS)], hV2E, { nachweis: [FREI('c = h : tan α + h : tan β')] })),
    () => { const p = wahl([6, 7, 8]), q = wahl([9, 10]), r = wahl([5, 6]), s = wahl([7, 8]), w1 = wahl([50, 60, 70]), w2 = wahl([80, 95, 105]), A = 0.5 * p * q * sinG(w1) + 0.5 * r * s * sinG(w2);
      return zrm(Z('Ein Viereck wird durch eine Diagonale in zwei Dreiecke geteilt.', `Im ersten Dreieck schließen die Seiten ${p} cm und ${q} cm den Winkel ${g(w1)} ein.`, `Im zweiten Dreieck schließen die Seiten ${r} cm und ${s} cm den Winkel ${g(w2)} ein.`, 'Berechne den Flächeninhalt des Vierecks.', ENDE), A, [[0.5 * p * q * sinG(w1), SS], [p * q * sinG(w1) + r * s * sinG(w2), HV]], hV2E,
        { einheit: 'cm²', nachweis: [RU(`0,5 · ${p} · ${q} · sin ${g(w1)} + 0,5 · ${r} · ${s} · sin ${g(w2)}`)] }); },
    () => { const kk = kind(), s = wahl([8, 9, 10]), al = wahl([35, 40]), be = wahl([55, 60]), h = s * sinG(al), x = h / tanG(be), f = runde(h, 0) / tanG(be);
      if (Math.abs(runde(f, 1) - runde(x, 1)) < 0.15) return null;
      return ur(Z(`${kk} berechnet zuerst h = ${s} · sin ${g(al)} und rundet auf ${runde(h, 0)} cm.`, `Dann erhält ${kk} x = ${runde(h, 0)} : tan ${g(be)} ≈ ${n2t(runde(f, 1))} cm.`, 'Beurteile.'), runde(f, 1), runde(x, 1), ZR, [[h * tanG(be), FU]], hV2E,
        { term: `${s} · sin ${g(al)} : tan ${g(be)}`, einheit: 'cm', taschenrechner: true }); },
  ]);
}

// Zahl als Lösung ohne Rundung.
import { zl } from './10-1-gemeinsam.mjs';
function zl1(text, loesung, fehler, hilfen, extra) {
  const l = L1(loesung), f = fehler.filter(([x]) => x != null && Number.isFinite(x) && Math.abs(x - loesung) > 1e-9).map(([x, fv]) => [n2t(runde(x, 2)), fv]);
  return zl(text, l, f, hilfen, extra);
}
void lk; void mische; void WERT; void BU; void UF; void SF; void dreieck; void WI; void fl; void UV; void st; void sinG;
