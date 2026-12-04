// Aufgaben zu 10.1.5 „Trigonometrie im Raum“ (K1, K2) nach ADR 0086.
// K1: Quader, quadratische Pyramide und Kegel: Höhen, Kanten und Neigungswinkel in rechtwinkligen Hilfsdreiecken.
// K2: Prismen (Dach, Keil, Haus), Gräben im Querschnitt, Schnittflächen im Quader und zusammengesetzte Körper.
// Der Kegel erscheint als Schnitt durch die Spitze (Figur), alle eckigen Körper als Schrägbild mit farbigem Hilfsdreieck.

import { S, H, Z, wahl, kind, luecken, opt, n2t, cm, aw, figur, RECHT, quader, KS, KM,
  sinG, cosG, tanG, atanG, acosG, runde,
  KV, BU, FU, HF, ZR, WS, HV, HS, GG, SS, UF, SF, RUNDE, ENDE, GRAD_F, GRAD_G, GRAD_M, TR, OHNE, TOL, zr, zrm, lr,
  RU, MASS, WMASS, FREI, KOE, KWI, g, st, WI, ur } from './10-1-gemeinsam.mjs';

const K1 = '10.1.5-K1', K2 = '10.1.5-K2';
const RZ = (x) => Math.round(x * 1000) / 1000;
const W2 = Math.SQRT2;

// ---------- Bilder ----------
// Winkel im Körper: Zahl (gegeben), Name (gesucht) oder { n } (nur benannt).
const KW = (s, a, b, w) => ({ s, a, b, ...(typeof w === 'number' ? { wert: w } : typeof w === 'object' ? w : { n: w, frage: true }) });
const pyr4 = (a, h, o = {}) => ({ art: 'koerper', form: 'pyramide', grund: [[0, 0], [a, 0], [a, a], [0, a]], h, namen: true, ...o });
// Pyramide mit dem Dreieck MNS (M Mitte der Grundfläche, N Mitte der Kante BC, rechter Winkel bei M). Neigungswinkel der Seitenfläche bei N.
const pyrF = (a, h, { k, hh, hs, kante, w, e = 'cm' } = {}) => pyr4(a, h, { hilfspunkte: { M: ['A', 'C'], N: ['B', 'C'] }, hilfsnamen: { M: 200, N: 0 }, dreiecke: [['M', 'N', 'S']],
  strecken: [KS('M', 'N', k ?? null, e, { stil: 'hilfs' }), KS('M', 'S', hh ?? null, e, { stil: 'hilfs' }), KS('N', 'S', hs ?? null, e)], rechte: [{ s: 'M', a: 'N', b: 'S' }],
  masse: kante != null ? [KM('A', 'B', kante, e)] : [], ...(w != null ? { winkel: [KW('N', 'M', 'S', w)] } : {}) });
// Pyramide mit dem Dreieck MCS (halbe Diagonale, Höhe, Seitenkante). Winkel der Seitenkante bei C.
const pyrK = (a, h, { mc, hh, s, kante, w, e = 'cm' } = {}) => pyr4(a, h, { hilfspunkte: { M: ['A', 'C'] }, hilfsnamen: { M: 200 }, dreiecke: [['M', 'C', 'S']],
  strecken: [KS('M', 'C', mc ?? null, e, { stil: 'hilfs' }), KS('M', 'S', hh ?? null, e, { stil: 'hilfs' }), KS('C', 'S', s ?? null, e)], rechte: [{ s: 'M', a: 'C', b: 'S' }],
  masse: kante != null ? [KM('A', 'B', kante, e)] : [], ...(w != null ? { winkel: [KW('C', 'M', 'S', w)] } : {}) });
// Quader mit dem Dreieck ACG (Diagonale der Grundfläche, Kante CG, Raumdiagonale). Winkel bei A.
const qACG = (a, b, c, { d, raum, kanten = true, w, e = 'cm' } = {}) => quader(a, b, c, { dreiecke: [['A', 'C', 'G']],
  strecken: [KS('A', 'C', d ?? null, e, { stil: 'hilfs' }), KS('A', 'G', raum ?? null, e)], rechte: [{ s: 'C', a: 'A', b: 'G' }],
  masse: kanten ? [KM('A', 'B', a, e), KM('B', 'C', b, e), KM('C', 'G', c, e)] : [KM('C', 'G', c, e)], ...(w != null ? { winkel: [KW('A', 'C', 'G', w)] } : {}) });
// Quader mit der farbigen Fläche ABGH (schräg durch den Körper). Winkel bei B in der rechten Seitenfläche.
const qSchnitt = (a, b, c, { masse = [], w, bg, e = 'cm' } = {}) => quader(a, b, c, { dreiecke: [['A', 'B', 'G'], ['A', 'G', 'H']],
  strecken: [KS('B', 'G', bg ?? null, e)], rechte: [{ s: 'C', a: 'B', b: 'G' }], masse, ...(w != null ? { winkel: [KW('B', 'C', 'G', w)] } : {}) });
// Prismen liegend: Die Grundfläche steht vorn in wahrer Größe, die Länge l läuft nach hinten.
const prisma = (grund, l, o = {}) => ({ art: 'koerper', form: 'prisma', grund: grund.map(([u, v]) => [RZ(u), RZ(v)]), h: l, namen: true, ...o });
// Dach: Dreieck ABC vorn (A, B unten, C oben), M Mitte von AB.
const dach = (b, hd, l, o = {}) => prisma([[0, 0], [b, 0], [b / 2, hd]], l, { namen: ['A', 'B'], hilfspunkte: { M: ['A', 'B'] }, hilfsnamen: { M: 270 }, dreiecke: [['A', 'M', 'C']], rechte: [{ s: 'M', a: 'B', b: 'C' }], ...o });
// Keil: rechtwinkliges Dreieck ABC vorn, rechter Winkel bei A, Winkel bei B.
const keil = (l, h, t, o = {}) => prisma([[0, 0], [l, 0], [0, h]], t, { namen: ['A', 'B', 'C'], ...o });
// Haus: Fünfeck ABCDE vorn (Wand bis C und E, First D), N Mitte von CE.
const haus = (b, w, hd, l, o = {}) => prisma([[0, 0], [b, 0], [b, w], [b / 2, w + hd], [0, w]], l, { namen: false, hilfspunkte: { _N: ['C', 'E'] }, dreiecke: [['C', '_N', 'D']], rechte: [{ s: '_N', a: 'C', b: 'D' }], ...o });
// Kegel als Schnitt durch die Spitze: Dreieck ABS mit der Höhe MS.
const kegel = (r, h, { masse = [], winkel = [] } = {}) => figur({ punkte: { A: [-r, 0], B: [r, 0], S: [0, h], M: [0, 0] },
  linien: [['A', 'B'], ['B', 'S'], ['S', 'A'], ['M', 'S', { stil: 'hilfs' }]], masse, winkel: [RECHT('M', 'B', 'S'), ...winkel], ohneName: ['M'] });
// Graben im Querschnitt: Sohle AB (u), oben DC, Tiefe t, jede Böschung x breit. Q liegt über B.
const graben = (u, t, x, { masse = [], winkel = [] } = {}) => figur({ punkte: { D: [0, t], A: [x, 0], B: [x + u, 0], C: [2 * x + u, t], Q: [x + u, t] },
  linien: [['D', 'A'], ['A', 'B'], ['B', 'C'], ['D', 'C'], ['B', 'Q', { stil: 'hilfs' }]], masse, winkel: [RECHT('Q', 'B', 'C'), ...winkel] });
// Maße in Figuren.
const FM = (a, b, name, wert, e = 'cm') => [a, b, `${name} = ${n2t(wert)} ${e}`, {}];
const FZ = (a, b, wert, e = 'cm') => [a, b, cm(wert, e), {}];
const FQ = (a, b, t) => [a, b, t, { frage: true }];

const QUADER = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];

export function raum10() {
  // ================= K1: Quader, Pyramide, Kegel =================
  const hK1F = H('F', 'Suche im Körper das farbige rechtwinklige Dreieck. Bestimme darin Ankathete, Gegenkathete und Hypotenuse zum Winkel.',
    ['Am rechten Winkel liegen 3 cm und 4 cm. α = tan⁻¹(4 : 3) ≈ 53,1°. Der Winkel ist etwa 53,1° groß.', 'Am rechten Winkel liegen 5 cm und 12 cm. α = tan⁻¹(12 : 5) ≈ 67,4°. Der Winkel ist etwa 67,4° groß.'],
    'Fahre mit dem Finger das farbige Dreieck nach.');
  S(K1, 'F', [
    () => { const a = wahl([6, 8, 10]), h = wahl([4, 5, 7, 9]), al = atanG(h / (a / 2));
      return zr(Z('Das farbige Dreieck hat bei M einen rechten Winkel.', 'Berechne den Winkel α.', `Rechne: α = tan⁻¹(${h} : ${a / 2})`, RUNDE), al, [[atanG(a / 2 / h), KV], [atanG(h / a), HV]], hK1F,
        { einheit: '°', bild: pyrF(a, h, { k: a / 2, hh: h, w: 'α' }), nachweis: [RU(`tan⁻¹(${h} : ${a / 2})`), KWI('N', 'M', 'S')] }); },
    () => { const [a, b, d] = wahl(QUADER), c = wahl([4, 6, 7, 9]), al = atanG(c / d);
      return zr(Z('Das farbige Dreieck hat bei C einen rechten Winkel.', 'Berechne den Winkel α.', `Rechne: α = tan⁻¹(${c} : ${d})`, RUNDE), al, [[atanG(d / c), KV], [atanG(c / a), SS]], hK1F,
        { einheit: '°', bild: qACG(a, b, c, { d, kanten: false, w: 'α' }), nachweis: [RU(`tan⁻¹(${c} : ${d})`), KWI('A', 'C', 'G')] }); },
    () => { const a = wahl([6, 8, 10]), al = wahl([50, 55, 60, 65]), h = (a / 2) * tanG(al), s = h / sinG(al);
      return zr(Z('Die Höhe der Pyramide ist bekannt.', 'Berechne die Strecke s.', `Rechne: s = ${n2t(runde(h, 1))} : sin ${g(al)}`, RUNDE), runde(h, 1) / sinG(al), [[runde(h, 1) * sinG(al), FU], [runde(h, 1) / cosG(al), KV]], hK1F,
        { einheit: 'cm', bild: pyr4(RZ(runde(h, 1) / tanG(al) * 2), runde(h, 1), { hilfspunkte: { M: ['A', 'C'], N: ['B', 'C'] }, hilfsnamen: { M: 200, N: 0 }, dreiecke: [['M', 'N', 'S']],
          strecken: [KS('M', 'N', null, 'cm', { stil: 'hilfs', seite: -1 }), KS('M', 'S', runde(h, 1), 'cm', { stil: 'hilfs' }), KS('N', 'S', 's')], rechte: [{ s: 'M', a: 'N', b: 'S' }], winkel: [KW('N', 'M', 'S', al)] }),
        nachweis: [RU(`${n2t(runde(h, 1))} : sin ${g(al)}`), KOE('N', 'S')] }); void s; },
    () => { const [a, b, d] = wahl(QUADER), al = wahl(GRAD_F), c = d * tanG(al); if (c < 2 || c > 14) return null;
      return zr(Z('Die Strecke von A bis C ist bekannt.', 'Berechne die Höhe c des Quaders.', `Rechne: c = ${d} · tan ${g(al)}`, RUNDE), c, [[d * sinG(al), KV], [d / tanG(al), FU]], hK1F,
        { einheit: 'cm', bild: quader(a, b, RZ(c), { dreiecke: [['A', 'C', 'G']], strecken: [KS('A', 'C', d, 'cm', { stil: 'hilfs' }), KS('A', 'G'), KS('C', 'G', 'c')], rechte: [{ s: 'C', a: 'A', b: 'G' }], winkel: [KW('A', 'C', 'G', al)] }),
          nachweis: [RU(`${d} · tan ${g(al)}`), KOE('C', 'G')] }); },
    () => { const s = wahl([8, 9, 10, 12]), al = wahl([50, 55, 60, 65, 70]), h = s * sinG(al), r = s * cosG(al);
      return zr(Z('Das Bild zeigt einen Schnitt durch die Spitze eines Kegels.', 'Berechne die Höhe h des Kegels.', `Rechne: h = ${s} · sin ${g(al)}`, RUNDE), h, [[s * cosG(al), KV], [s / sinG(al), FU]], hK1F,
        { einheit: 'cm', bild: kegel(r, h, { masse: [FM('A', 'S', 's', s), FQ('M', 'S', 'h')], winkel: [WI('A', 'B', 'S', al)] }), nachweis: [RU(`${s} · sin ${g(al)}`), MASS('M', 'S')] }); },
    () => { const [a, b, d] = wahl(QUADER), c = wahl([4, 6, 7]);
      return OHNE(aw(Z('Im Quader ist ein Dreieck gefärbt.', 'Kreuze die Gegenkathete zum Winkel α an.'), [opt('Die Kante von C bis G', true), opt('Die Strecke von A bis C', false, KV), opt('Die Strecke von A bis G', false, HF)], hK1F,
        { bild: qACG(a, b, c, { kanten: false, w: { n: 'α' } }), nachweis: [FREI('Im Dreieck ACG liegt der rechte Winkel bei C, gegenüber von α liegt CG')] })); void d; },
  ]);

  const hK1G = H('G', 'Suche ein rechtwinkliges Dreieck im Körper. Oft fehlt eine Seite. Berechne sie zuerst. Das geht als halbe Kante oder mit dem Satz des Pythagoras.',
    ['Pyramide mit a = 6 cm und h = 4 cm: Die halbe Kante ist 3 cm. α = tan⁻¹(4 : 3) ≈ 53,1°. Der Neigungswinkel ist etwa 53,1° groß.',
      'Pyramide mit a = 10 cm und h = 12 cm: Die halbe Kante ist 5 cm. α = tan⁻¹(12 : 5) ≈ 67,4°. Der Neigungswinkel ist etwa 67,4° groß.'],
    'Schreibe zuerst auf, welche zwei Seiten im Dreieck bekannt sind.');
  S(K1, 'G', [
    () => { const a = wahl([8, 10, 12, 14]), h = wahl([5, 7, 9, 11]), al = atanG(h / (a / 2));
      return zr(Z('Die Pyramide hat eine quadratische Grundfläche.', 'Berechne den Neigungswinkel α der Seitenfläche.', RUNDE), al, [[atanG(a / 2 / h), KV], [atanG(h / a), HV]], hK1G,
        { einheit: '°', bild: pyrF(a, h, { hh: h, kante: a, w: 'α' }), nachweis: [RU(`tan⁻¹(${h} : ${a / 2})`), KWI('N', 'M', 'S')] }); },
    () => { const [a, b, d] = wahl(QUADER), c = wahl([4, 5, 7, 9]), al = atanG(c / d);
      return zrm(Z('Berechne den Winkel α zwischen der Raumdiagonale und der Grundfläche.', ENDE), al, [[atanG(c / a), SS], [atanG(d / c), KV]], hK1G,
        { einheit: '°', bild: qACG(a, b, c, { w: 'α' }), nachweis: [RU(`tan⁻¹(${c} : √(${a}² + ${b}²))`), KWI('A', 'C', 'G')] }); },
    () => { const a = wahl([6, 8, 10]), h = wahl([5, 6, 7, 9]), mc = (a * W2) / 2, al = atanG(h / mc);
      return zrm(Z('Die Pyramide hat eine quadratische Grundfläche.', 'Berechne den Winkel α zwischen der Kante CS und der Grundfläche.', ENDE), al, [[atanG(h / (a / 2)), SS], [atanG(mc / h), KV]], hK1G,
        { einheit: '°', bild: pyrK(a, h, { hh: h, kante: a, w: 'α' }), nachweis: [RU(`tan⁻¹(${h} : (${a} · √2 : 2))`), KWI('C', 'M', 'S')] }); },
    () => { const r = wahl([4, 5, 6]), h = wahl([6, 7, 8]), al = atanG(h / r);
      return zr(Z('Das Bild zeigt einen Schnitt durch die Spitze eines Kegels.', 'Berechne den Winkel α zwischen Grundfläche und schräger Seite.', RUNDE), al, [[atanG(r / h), KV], [atanG(h / (2 * r)), HV]], hK1G,
        { einheit: '°', bild: kegel(r, h, { masse: [FM('A', 'M', 'r', r), FM('M', 'S', 'h', h)], winkel: [WI('B', 'S', 'A', 'α')] }), nachweis: [RU(`tan⁻¹(${h} : ${r})`), WMASS('B', 'S', 'A')] }); },
    () => { const a = wahl([6, 8, 10]), al = wahl(GRAD_G.filter((x) => x > 40)), h = (a / 2) * tanG(al), V = (a * a * h) / 3;
      return TOL(luecken(Z(`Eine quadratische Pyramide hat die Grundkante a = ${a} cm.`, `Der Neigungswinkel der Seitenfläche ist ${g(al)}.`, 'Berechne die Höhe h und das Volumen V.', ENDE, 'h ≈ {{h}} cm', 'V ≈ {{V}} cm³'),
        { h: lr(h, [[a * tanG(al), HV], [(a / 2) * sinG(al), KV]]), V: lr(V, [[a * a * h, SF], [a * a * runde(h, 0) / 3, ZR]]) }, hK1G,
        { bild: pyrF(RZ(a), RZ(h), { kante: a, hh: 'h', w: al }), nachweis: [RU(`${a} : 2 · tan ${g(al)}`, 'h'), RU(`${a} · ${a} · ${a} : 2 · tan ${g(al)} : 3`, 'V'), KOE('M', 'S', 'h')] }), ['h', 'V']); },
    () => { const kk = kind(), a = wahl([6, 8, 10]), h = wahl([5, 7, 9]), falsch = atanG(h / a), richtig = atanG(h / (a / 2));
      return TR(ur(Z(`${kk} rechnet für den Neigungswinkel der Seitenfläche: α = tan⁻¹(${h} : ${a}) ≈ ${g(runde(falsch, 1))}`, 'Beurteile.'), runde(falsch, 1), runde(richtig, 1), HV,
        [[atanG(a / 2 / h), KV]], hK1G, { term: `tan⁻¹(${h} : ${a / 2})`, einheit: '°', bild: pyrF(a, h, { hh: h, kante: a, w: { n: 'α' } }) })); },
  ]);

  const hK1M = H('M', 'Zeichne das rechtwinklige Hilfsdreieck heraus. Berechne fehlende Seiten zuerst als halbe Kante, halbe Diagonale oder mit dem Satz des Pythagoras. Rechne mit ungerundeten Zwischenergebnissen weiter.',
    'Markiere im Hilfsdreieck den rechten Winkel und den gesuchten Winkel.');
  S(K1, 'M', [
    () => { const [a, b, d] = wahl(QUADER), c = wahl([3.5, 4.5, 6.5, 7.5]), al = atanG(c / d);
      return zrm(Z(`Ein Quader hat die Kanten ${st('AB')} = ${a} cm, ${st('BC')} = ${b} cm und ${st('CG')} = ${n2t(c)} cm.`, `Berechne den Winkel zwischen der Raumdiagonale ${st('AG')} und der Grundfläche.`, ENDE), al, [[atanG(c / a), SS], [atanG(d / c), KV]], hK1M,
        { einheit: '°', bild: qACG(a, b, c, { w: 'α' }), nachweis: [RU(`tan⁻¹(${n2t(c)} : √(${a}² + ${b}²))`), KWI('A', 'C', 'G')] }); },
    () => { const a = wahl([6, 8, 10]), h = wahl([5, 6, 7, 8]), hs = Math.hypot(a / 2, h), al = atanG(h / (a / 2));
      return TOL(luecken(Z(`Im Heft: Zeichne ein Schrägbild der quadratischen Pyramide mit a = ${a} cm und h = ${h} cm.`, 'Zeichne das Hilfsdreieck für den Neigungswinkel der Seitenfläche ein.', 'Berechne die Seitenhöhe und den Neigungswinkel.', ENDE, 'Kontrollwerte: Seitenhöhe ≈ {{hs}} cm, Neigungswinkel ≈ {{al}}°'),
        { hs: lr(hs, [[Math.hypot(a, h), HV], [a / 2 + h, null]]), al: lr(al, [[atanG(a / 2 / h), KV], [atanG(h / a), HV]]) }, hK1M,
        { nachweis: [RU(`√((${a} : 2)² + ${h}²)`, 'hs'), RU(`tan⁻¹(${h} : (${a} : 2))`, 'al')] }), ['hs', 'al']); },
    () => { const a = wahl([6, 8, 10]), s = wahl([9, 10, 11, 12]), mc = (a * W2) / 2, h = Math.sqrt(s * s - mc * mc), al = acosG(mc / s);
      return TOL(luecken(Z(`Eine quadratische Pyramide hat a = ${a} cm und Seitenkanten ${st('CS')} = ${s} cm.`, 'Berechne die Höhe h und den Winkel α zwischen Seitenkante und Grundfläche.', ENDE, 'h ≈ {{h}} cm', 'α ≈ {{al}}°'),
        { h: lr(h, [[Math.sqrt(s * s - (a / 2) ** 2), GG], [Math.sqrt(s * s - a * a / 2) * 2, null]]), al: lr(al, [[acosG(a / 2 / s), GG], [atanG(s / mc), BU]]) }, hK1M,
        { bild: pyrK(a, RZ(h), { s, kante: a, hh: 'h', w: 'α' }), nachweis: [RU(`√(${s}² − (${a} · √2 : 2)²)`, 'h'), RU(`cos⁻¹(${a} · √2 : 2 : ${s})`, 'al'), KOE('M', 'S', 'h'), KWI('C', 'M', 'S', 'al')] }), ['h', 'al']); },
    () => { const s = wahl([10, 12, 13, 15]), ga = wahl([50, 60, 70, 80]), r = s * sinG(ga / 2), h = s * cosG(ga / 2);
      return zr(Z(`Ein Kegel hat die Mantellinie s = ${s} cm und den Öffnungswinkel γ = ${g(ga)}.`, 'Berechne den Radius r der Grundfläche.', RUNDE), r, [[s * sinG(ga), HV], [s * cosG(ga / 2), KV]], hK1M,
        { einheit: 'cm', bild: kegel(r, h, { masse: [FM('A', 'S', 's', s), FQ('M', 'B', 'r')], winkel: [WI('S', 'A', 'B', ga)] }), nachweis: [RU(`${s} · sin(${g(ga)} : 2)`), MASS('M', 'B')] }); },
    () => { const a = wahl([5, 6, 8]), al = wahl([48, 52, 58, 62, 66]), hs = (a / 2) / cosG(al), A = 4 * a * hs / 2;
      return zrm(Z(`Ein Turmdach hat die Form einer quadratischen Pyramide mit a = ${a} m.`, `Die Dachflächen sind um ${g(al)} gegen die Waagrechte geneigt.`, 'Berechne den Inhalt aller vier Dachflächen zusammen.', ENDE), A, [[a * hs / 2, SF], [4 * a * ((a / 2) * tanG(al)) / 2, HS], [4 * a * (a / cosG(al)) / 2, HV]], hK1M,
        { einheit: 'm²', bild: pyrF(a, RZ((a / 2) * tanG(al)), { kante: a, hs: 'hₛ', w: al, e: 'm' }), nachweis: [RU(`4 · ${a} · (${a} : 2 : cos ${g(al)}) : 2`)] }); },
    () => OHNE(aw(Z('Bei einer quadratischen Pyramide vergleicht man zwei Winkel mit der Grundfläche.', 'Beurteile: Die Seitenkante ist immer flacher geneigt als die Seitenfläche.'),
      [opt('Stimmt. Beide Hilfsdreiecke haben die Höhe h. Die halbe Diagonale ist länger als die halbe Kante. Also ist der Tangens bei der Seitenkante kleiner.', true),
        opt('Stimmt nicht. Die Seitenkante ist länger als die Seitenhöhe. Eine längere Strecke bei gleicher Höhe ist immer steiler, also ist die Kante steiler.', false, HS), opt('Stimmt nicht. Beide Winkel sind immer gleich groß.', false, null), opt('Das hängt nur von der Grundkante ab.', false, SF)], hK1M,
      { nachweis: [FREI('tan β = h : (a · √2 : 2) < tan α = h : (a : 2)')] })),
  ]);

  const hK1E = H('E', 'Lege Hilfsdreiecke so in den Körper, dass bekannte Größen im selben rechtwinkligen Dreieck liegen. Verknüpfe mehrere Hilfsdreiecke über gemeinsame Seiten. Runde erst am Ende.');
  S(K1, 'E', [
    () => { const [a, b, d] = wahl(QUADER), c = wahl([4, 5, 7, 8]), al = atanG(d / c);
      return zrm(Z(`Im Quader mit ${st('AB')} = ${a} cm, ${st('BC')} = ${b} cm und ${st('AE')} = ${c} cm ist die Raumdiagonale ${st('AG')} gezogen.`, `Berechne den Winkel zwischen ${st('AG')} und der senkrechten Kante ${st('AE')}.`, ENDE), al, [[atanG(c / d), KV], [atanG(a / c), SS]], hK1E,
        { einheit: '°', bild: quader(a, b, c, { dreiecke: [['A', 'E', 'G']], strecken: [KS('E', 'G', null, 'cm', { stil: 'hilfs' }), KS('A', 'G')], rechte: [{ s: 'E', a: 'A', b: 'G' }], masse: [KM('A', 'B', a), KM('B', 'C', b), KM('A', 'E', c)], winkel: [KW('A', 'E', 'G', 'α')] }),
          nachweis: [RU(`tan⁻¹(√(${a}² + ${b}²) : ${c})`), KWI('A', 'E', 'G')] }); },
    () => { const a = wahl([6, 8, 10]), s = wahl([9, 10, 11, 12]), mc = (a * W2) / 2, h = Math.sqrt(s * s - mc * mc), al = atanG(h / (a / 2)), be = atanG(h / mc);
      return TOL(luecken(Z(`Im Heft: Eine quadratische Pyramide hat a = ${a} cm und Seitenkanten von ${s} cm.`, 'Skizziere die Pyramide mit beiden Hilfsdreiecken.', 'Berechne die Höhe, den Neigungswinkel α der Seitenfläche und den Neigungswinkel β der Seitenkante.', ENDE, 'Kontrollwerte: h ≈ {{h}} cm, α ≈ {{al}}°, β ≈ {{be}}°'),
        { h: lr(h, [[Math.sqrt(s * s - (a / 2) ** 2), GG]]), al: lr(al, [[atanG(a / 2 / h), KV]]), be: lr(be, [[atanG(mc / h), KV]]) }, hK1E,
        { nachweis: [RU(`√(${s}² − (${a} · √2 : 2)²)`, 'h'), RU(`tan⁻¹(√(${s}² − (${a} · √2 : 2)²) : (${a} : 2))`, 'al'), RU(`cos⁻¹(${a} · √2 : 2 : ${s})`, 'be')] }), ['h', 'al', 'be']); },
    () => { const s = wahl([8, 10, 12]), al = wahl(GRAD_M.filter((x) => x > 40)), r = s * cosG(al), h = s * sinG(al), V = (Math.PI * r * r * h) / 3;
      return zrm(Z(`Ein Kegel hat die Mantellinie s = ${s} cm.`, `Die Mantellinie ist um ${g(al)} gegen die Grundfläche geneigt.`, 'Berechne das Volumen des Kegels.', ENDE), V, [[Math.PI * r * r * h, SF], [(Math.PI * h * h * r) / 3, KV], [(Math.PI * runde(r, 0) ** 2 * runde(h, 0)) / 3, ZR]], hK1E,
        { einheit: 'cm³', bild: kegel(r, h, { masse: [FM('A', 'S', 's', s)], winkel: [WI('A', 'B', 'S', al)] }), nachweis: [RU(`π · (${s} · cos ${g(al)})² · ${s} · sin ${g(al)} : 3`)] }); },
    () => OHNE(aw(Z('Bei einer quadratischen Pyramide ist α der Neigungswinkel der Seitenflächen.', 'Begründe: Zwei gegenüberliegende Seitenflächen bilden an der Spitze den Winkel 180° − 2 · α.'),
      [opt('Der Schnitt durch die Spitze und zwei gegenüberliegende Kantenmitten ist ein gleichschenkliges Dreieck. Seine Basiswinkel sind beide α. Mit der Winkelsumme bleibt für die Spitze 180° − 2 · α.', true),
        opt('Die Seitenflächen sind gleichseitige Dreiecke, also ist der Winkel immer 60°.', false, null), opt('Der Winkel an der Spitze ist 90° − α, wie im rechtwinkligen Hilfsdreieck.', false, HV), opt('Der Winkel an der Spitze ist 2 · α.', false, WS)], hK1E,
      { bild: pyrF(8, 6, { w: { n: 'α' } }), nachweis: [FREI('Winkelsumme im gleichschenkligen Dreieck mit Basiswinkeln α')] })),
    () => { const a = wahl([4, 5, 6]), be = wahl([42, 48, 54, 58]), h = ((a * W2) / 2) * tanG(be), hs = Math.hypot(a / 2, h), A = 2 * a * hs;
      return zrm(Z(`Ein Turmdach ist eine quadratische Pyramide mit a = ${a} m.`, `Die Seitenkanten sind um ${g(be)} gegen die Waagrechte geneigt.`, 'Berechne den Inhalt aller vier Dachflächen.', ENDE), A, [[2 * a * Math.hypot(a / 2, (a / 2) * tanG(be)), SS], [2 * a * h, HS]], hK1E,
        { einheit: 'm²', nachweis: [RU(`2 · ${a} · √((${a} : 2)² + (${a} · √2 : 2 · tan ${g(be)})²)`)] }); },
    () => { const kk = kind(), a = wahl([6, 8, 10]), h = a / 2, al2 = atanG((2 * h) / (a / 2));
      return TR(ur(Z(`Eine quadratische Pyramide hat a = ${a} cm und h = ${n2t(h)} cm.`, 'Ihr Neigungswinkel der Seitenflächen ist 45°.', `${kk} behauptet: Mit der doppelten Höhe ist der Neigungswinkel doppelt so groß, also 90°.`, 'Beurteile.'), 90, runde(al2, 1), 'trig-zweiter-winkel',
        [[atanG(2 * h / a), HV]], hK1E, { term: `tan⁻¹(${n2t(2 * h)} : ${a / 2})`, einheit: '°' })); },
  ]);

  // ================= K2: Prismen, Schnittflächen, zusammengesetzte Körper =================
  const hK2F = H('F', 'Suche im Körper ein rechtwinkliges Dreieck. Beim Dach teilt die Höhe die Vorderseite in zwei gleiche Hälften.',
    ['Ein Dach ist 8 m breit. Der Winkel ist 45°. Die halbe Breite ist 4 m. h = 4 · tan 45° = 4. Das Dach ist 4 m hoch.',
      'Ein Dach ist 6 m breit. Der Winkel ist 45°. Die halbe Breite ist 3 m. h = 3 · tan 45° = 3. Das Dach ist 3 m hoch.'],
    'Fahre mit dem Finger das farbige Dreieck nach.');
  S(K2, 'F', [
    () => { const b = wahl([6, 8, 10]), al = wahl(GRAD_F.filter((x) => x <= 50)), l = wahl([8, 10, 12]), hd = (b / 2) * tanG(al);
      return zr(Z('Das Prisma hat die Form eines Dachs.', 'Berechne die Höhe h des Dachs.', `Rechne: h = ${b / 2} · tan ${g(al)}`, RUNDE), hd, [[b * tanG(al), HV], [(b / 2) * sinG(al), KV]], hK2F,
        { einheit: 'm', bild: dach(b, hd, l, { strecken: [KS('A', 'M', b / 2, 'm', { stil: 'hilfs' }), KS('M', 'C', 'h', 'm', { stil: 'hilfs' })], masse: [KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', al)] }),
          nachweis: [RU(`${b / 2} · tan ${g(al)}`), KOE('M', 'C')] }); },
    () => { const b = wahl([6, 8, 10]), al = wahl(GRAD_F.filter((x) => x <= 50)), l = wahl([8, 10, 12]), s = (b / 2) / cosG(al);
      return zr(Z('Das Prisma hat die Form eines Dachs.', 'Berechne die Länge s der schrägen Kante.', `Rechne: s = ${b / 2} : cos ${g(al)}`, RUNDE), s, [[(b / 2) * cosG(al), FU], [b / cosG(al), HV]], hK2F,
        { einheit: 'm', bild: dach(b, (b / 2) * tanG(al), l, { strecken: [KS('A', 'M', b / 2, 'm', { stil: 'hilfs' }), KS('M', 'C', null, 'm', { stil: 'hilfs' }), KS('A', 'C', 's', 'm')], masse: [KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', al)] }),
          nachweis: [RU(`${b / 2} : cos ${g(al)}`), KOE('A', 'C')] }); },
    () => { const l = wahl([6, 8, 10, 12]), al = wahl([20, 25, 30, 35]), t = wahl([4, 5]), h = l * tanG(al);
      return zr(Z('Ein Keil hat die Form eines Prismas.', 'Berechne die Höhe h des Keils.', `Rechne: h = ${l} · tan ${g(al)}`, RUNDE), h, [[l * sinG(al), KV], [l / tanG(al), FU]], hK2F,
        { einheit: 'cm', bild: keil(l, h, t, { strecken: [KS('A', 'C', 'h')], masse: [KM('A', 'B', l), KM('B', 'E', t)], rechte: [{ s: 'A', a: 'B', b: 'C' }], dreiecke: [['A', 'B', 'C']], winkel: [KW('B', 'A', 'C', al)] }),
          nachweis: [RU(`${l} · tan ${g(al)}`), KOE('A', 'C')] }); },
    () => { const b = wahl([6, 8, 10, 12]), hd = wahl([2, 3, 4, 5]), l = wahl([8, 10]), al = atanG(hd / (b / 2));
      return zr(Z('Das Prisma hat die Form eines Dachs.', 'Berechne den Winkel α.', `Rechne: α = tan⁻¹(${hd} : ${b / 2})`, RUNDE), al, [[atanG(b / 2 / hd), KV], [atanG(hd / b), HV]], hK2F,
        { einheit: '°', bild: dach(b, hd, l, { strecken: [KS('A', 'M', b / 2, 'm', { stil: 'hilfs' }), KS('M', 'C', hd, 'm', { stil: 'hilfs' })], masse: [KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', 'α')] }),
          nachweis: [RU(`tan⁻¹(${hd} : ${b / 2})`), KWI('A', 'B', 'C')] }); },
    () => { const h = wahl([3, 4, 5]), al = wahl([20, 25, 30, 35, 40]), t = wahl([4, 5]), s = h / sinG(al), l = h / tanG(al);
      return zr(Z('Ein Keil hat die Form eines Prismas.', 'Berechne die Länge s der schrägen Kante.', `Rechne: s = ${h} : sin ${g(al)}`, RUNDE), s, [[h * sinG(al), FU], [h / cosG(al), KV]], hK2F,
        { einheit: 'cm', bild: keil(l, h, t, { strecken: [KS('B', 'C', 's')], masse: [KM('A', 'C', h), KM('B', 'E', t)], rechte: [{ s: 'A', a: 'B', b: 'C' }], dreiecke: [['A', 'B', 'C']], winkel: [KW('B', 'A', 'C', al)] }),
          nachweis: [RU(`${h} : sin ${g(al)}`), KOE('B', 'C')] }); },
    () => { const b = wahl([6, 8, 10]), al = wahl([30, 35, 40]), l = wahl([8, 10]);
      return OHNE(aw(Z('Das Prisma hat die Form eines Dachs.', 'Kreuze die Ankathete zum Winkel α im farbigen Dreieck an.'), [opt('Die Strecke von A bis M', true), opt('Die Strecke von M bis zur Spitze', false, KV), opt('Die schräge Kante von A zur Spitze', false, HF)], hK2F,
        { bild: dach(b, (b / 2) * tanG(al), l, { strecken: [KS('M', 'C', null, 'm', { stil: 'hilfs' })], winkel: [KW('A', 'B', 'C', { n: 'α' })] }), nachweis: [FREI('Im Dreieck aus A, M und der Spitze liegt der rechte Winkel bei M, an α liegt AM')] })); },
  ]);

  const hK2G = H('G', 'Zerlege den Körper in Teile. Suche das rechtwinklige Dreieck mit dem Winkel. Rechne mit dem Ergebnis weiter.',
    ['Ein Dach ist 8 m breit und 10 m lang. Der Winkel ist 45°. s = 4 : cos 45° ≈ 5,66. Eine Dachfläche ist etwa 5,66 · 10 ≈ 56,6 m² groß.'],
    'Berechne zuerst die fehlende Seite im Dreieck.');
  S(K2, 'G', [
    () => { const b = wahl([6, 8, 10, 12]), al = wahl(GRAD_G.filter((x) => x < 50)), l = wahl([9, 11, 12, 14]), s = (b / 2) / cosG(al), A = 2 * s * l;
      return zrm(Z('Das Dach hat zwei schräge Rechtecke als Dachflächen.', 'Berechne den Inhalt beider Dachflächen zusammen.', ENDE), A, [[s * l, SF], [b * l, HS], [2 * (b / cosG(al)) * l, HV]], hK2G,
        { einheit: 'm²', bild: dach(b, (b / 2) * tanG(al), l, { strecken: [KS('M', 'C', null, 'm', { stil: 'hilfs' })], masse: [KM('A', 'B', b, 'm'), KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', al)] }),
          nachweis: [RU(`2 · ${b / 2} : cos ${g(al)} · ${l}`)] }); },
    () => { const l = wahl([8, 10, 12]), al = wahl([22, 28, 32]), t = wahl([3, 4, 5]), h = l * tanG(al), V = (l * h / 2) * t;
      return TOL(luecken(Z('Der Keil ist ein Prisma mit einem rechtwinkligen Dreieck vorn.', 'Berechne die Höhe h und das Volumen V.', ENDE, 'h ≈ {{h}} cm', 'V ≈ {{V}} cm³'),
        { h: lr(h, [[l * sinG(al), KV]]), V: lr(V, [[l * h * t, HV]]) }, hK2G,
        { bild: keil(l, h, t, { strecken: [KS('A', 'C', 'h')], masse: [KM('A', 'B', l), KM('B', 'E', t)], rechte: [{ s: 'A', a: 'B', b: 'C' }], dreiecke: [['A', 'B', 'C']], winkel: [KW('B', 'A', 'C', al)] }),
          nachweis: [RU(`${l} · tan ${g(al)}`, 'h'), RU(`${l} · ${l} · tan ${g(al)} : 2 · ${t}`, 'V'), KOE('A', 'C', 'h')] }), ['h', 'V']); },
    () => { const a = wahl([6, 8, 10]), b = wahl([4, 5, 6]), al = wahl(GRAD_G.filter((x) => x > 30 && x < 60)), c = b * tanG(al), A = (a * b) / cosG(al);
      return zrm(Z(`Der Quader ist ${a} cm lang und ${b} cm tief.`, 'Die farbige Fläche geht schräg durch den Quader.', 'Berechne ihren Flächeninhalt.', ENDE), A, [[a * b, HS], [a * b * cosG(al), FU], [a * c, KV]], hK2G,
        { einheit: 'cm²', bild: qSchnitt(a, b, RZ(c), { masse: [KM('A', 'B', a)], w: al }), nachweis: [RU(`${a} · ${b} : cos ${g(al)}`)] }); },
    () => { const u = wahl([2, 3, 4]), t = wahl([1.5, 2, 2.5]), al = wahl([35, 40, 50, 55]), x = t / tanG(al);
      return zr(Z('Das Bild zeigt den Querschnitt eines Grabens.', 'Berechne das Stück x.', RUNDE), x, [[t * tanG(al), FU], [t / sinG(al), KV]], hK2G,
        { einheit: 'm', bild: graben(u, t, x, { masse: [FZ('A', 'B', u, 'm'), FM('B', 'Q', 't', t, 'm'), FQ('Q', 'C', 'x')], winkel: [WI('C', 'B', 'Q', al)] }), nachweis: [RU(`${n2t(t)} : tan ${g(al)}`), MASS('Q', 'C')] }); },
    () => { const b = wahl([8, 9, 10, 11]), w = wahl([5, 5.5, 6]), al = wahl(GRAD_G.filter((x) => x < 50)), l = wahl([10, 12]), hd = (b / 2) * tanG(al), H0 = w + hd;
      return zrm(Z(`Ein Haus ist ${b} m breit.`, `Die Wände sind ${n2t(w)} m hoch.`, `Das Dach ist um ${g(al)} geneigt.`, 'Berechne die Höhe des ganzen Hauses.', ENDE), H0, [[hd, SS], [w + b * tanG(al), HV]], hK2G,
        { einheit: 'm', bild: haus(b, w, hd, l, { strecken: [KS('_N', 'D', null, 'm', { stil: 'hilfs' })], masse: [KM('A', 'B', b, 'm'), KM('B', 'C', w, 'm'), KM('B', 'G', l, 'm')], winkel: [KW('C', 'E', 'D', al)] }),
          nachweis: [RU(`${n2t(w)} + ${b} : 2 · tan ${g(al)}`)] }); },
    () => { const kk = kind(), b = wahl([8, 10, 12]), al = wahl([25, 30, 35]), falsch = b * tanG(al), richtig = (b / 2) * tanG(al);
      return TR(ur(Z(`Ein Dach ist ${b} m breit und um ${g(al)} geneigt.`, `${kk} rechnet für die Höhe: h = ${b} · tan ${g(al)} ≈ ${n2t(runde(falsch, 1))}`, 'Beurteile.'), runde(falsch, 1), runde(richtig, 1), HV,
        [[(b / 2) * sinG(al), KV]], hK2G, { term: `${b / 2} · tan ${g(al)}`, einheit: 'm', bild: dach(b, richtig, 10, { strecken: [KS('M', 'C', 'h', 'm', { stil: 'hilfs' })], masse: [KM('A', 'B', b, 'm')], winkel: [KW('A', 'B', 'C', al)] }) })); },
  ]);

  const hK2M = H('M', 'Zerlege den Körper oder die Schnittfläche in Rechtecke und rechtwinklige Dreiecke. Rechne mit ungerundeten Zwischenergebnissen und runde erst am Ende.',
    'Skizziere das Hilfsdreieck mit den bekannten Größen.');
  S(K2, 'M', [
    () => { const b = wahl([6, 8, 10]), al = wahl(GRAD_M.filter((x) => x < 50)), l = wahl([9, 11, 12]), hd = (b / 2) * tanG(al), V = (b * hd / 2) * l;
      return zrm(Z(`Ein Satteldach ist ${b} m breit und ${l} m lang.`, `Die Dachneigung ist ${g(al)}.`, 'Berechne das Volumen des Dachraums.', ENDE), V, [[b * hd * l, HV], [(b * b * tanG(al) / 2) * l, HV]], hK2M,
        { einheit: 'm³', bild: dach(b, hd, l, { strecken: [KS('M', 'C', null, 'm', { stil: 'hilfs' })], masse: [KM('A', 'B', b, 'm'), KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', al)] }),
          nachweis: [RU(`${b} · ${b / 2} · tan ${g(al)} : 2 · ${l}`)] }); },
    () => { const b = wahl([8, 9, 10]), l = wahl([10, 12, 14]), w = wahl([5, 6]), al = wahl([35, 40, 45]), hd = (b / 2) * tanG(al), s = (b / 2) / cosG(al), A = 2 * s * l, V = b * l * w + (b * hd / 2) * l;
      return TOL(luecken(Z(`Im Heft: Ein Haus ist ${b} m breit und ${l} m lang.`, `Die Wände sind ${w} m hoch, das Satteldach hat die Neigung ${g(al)}.`, 'Skizziere die Vorderseite mit dem Hilfsdreieck.', 'Berechne die Dachhöhe, die Dachfläche und das Volumen des Hauses.', ENDE, 'Kontrollwerte: Dachhöhe ≈ {{h}} m, Dachfläche ≈ {{A}} m², Volumen ≈ {{V}} m³'),
        { h: lr(hd, [[b * tanG(al), HV]]), A: lr(A, [[s * l, SF], [b * l, HS]]), V: lr(V, [[b * l * w, SS], [b * l * w + b * hd * l, HV]]) }, hK2M,
        { nachweis: [RU(`${b / 2} · tan ${g(al)}`, 'h'), RU(`2 · ${b / 2} : cos ${g(al)} · ${l}`, 'A'), RU(`${b} · ${l} · ${w} + ${b} · ${b / 2} · tan ${g(al)} : 2 · ${l}`, 'V')] }), ['h', 'A', 'V']); },
    () => { const a = wahl([6, 8, 10]), c = wahl([3, 4, 5]), al = wahl(GRAD_M.filter((x) => x > 30 && x < 60)), b = c / tanG(al), A = (a * c) / sinG(al);
      return zrm(Z(`Ein Quader hat die Länge ${st('AB')} = ${a} cm und die Höhe ${st('CG')} = ${c} cm.`, `Die Schnittfläche ABGH ist um ${g(al)} gegen die Grundfläche geneigt.`, 'Berechne den Inhalt der Schnittfläche.', ENDE), A, [[a * c, HS], [(a * c) / cosG(al), KV], [a * c * sinG(al), FU]], hK2M,
        { einheit: 'cm²', bild: qSchnitt(a, RZ(b), c, { masse: [KM('A', 'B', a), KM('C', 'G', c)], w: al }), nachweis: [RU(`${a} · ${c} : sin ${g(al)}`)] }); },
    () => { const u = wahl([2, 3, 4]), t = wahl([1.2, 1.5, 1.8]), al = wahl(GRAD_M.filter((x) => x > 30 && x < 60)), x = t / tanG(al), o = u + 2 * x;
      return zrm(Z(`Ein Graben ist unten ${u} m breit und ${n2t(t)} m tief.`, `Beide Böschungen sind um ${g(al)} geneigt.`, 'Berechne die Breite des Grabens oben.', ENDE), o, [[u + x, HV], [u + 2 * t * tanG(al), FU]], hK2M,
        { einheit: 'm', bild: graben(u, t, x, { masse: [FZ('A', 'B', u, 'm'), FM('B', 'Q', 't', t, 'm'), FQ('D', 'C', '?')], winkel: [WI('C', 'B', 'Q', al)] }), nachweis: [RU(`${u} + 2 · ${n2t(t)} : tan ${g(al)}`), MASS('D', 'C')] }); },
    () => { const h = wahl([0.6, 0.8, 1.2]), al = wahl([8, 10, 12, 15]), br = wahl([1.5, 2, 2.5]), s = h / sinG(al), V = (h / tanG(al)) * h / 2 * br;
      return TOL(luecken(Z(`Eine Rampe aus Beton ist ${n2t(h)} m hoch und ${n2t(br)} m breit.`, `Der Steigungswinkel ist ${g(al)}.`, 'Berechne die Länge s der schrägen Fläche und das Volumen der Rampe.', ENDE, 's ≈ {{s}} m', 'V ≈ {{V}} m³'),
        { s: lr(s, [[h / cosG(al), KV], [h * sinG(al), FU]]), V: lr(V, [[(h / tanG(al)) * h * br, HV]]) }, hK2M,
        { bild: keil(RZ(h / tanG(al)), h, br, { strecken: [KS('B', 'C', 's', 'm')], masse: [KM('A', 'C', h, 'm'), KM('B', 'E', br, 'm')], rechte: [{ s: 'A', a: 'B', b: 'C' }], dreiecke: [['A', 'B', 'C']], winkel: [KW('B', 'A', 'C', al)] }),
          nachweis: [RU(`${n2t(h)} : sin ${g(al)}`, 's'), RU(`${n2t(h)} : tan ${g(al)} · ${n2t(h)} : 2 · ${n2t(br)}`, 'V'), KOE('B', 'C', 's')] }), ['s', 'V']); },
    () => { const kk = kind();
      return TR(aw(Z(`${kk} meint: Bei gleicher Breite wird ein Dach doppelt so hoch, wenn man den Dachwinkel von 30° auf 60° verdoppelt.`, 'Beurteile.'),
        [opt('Stimmt nicht. Die Höhe wächst mit tan α. tan 60° ≈ 1,73 ist etwa dreimal so groß wie tan 30° ≈ 0,58.', true), opt('Stimmt. Doppelter Winkel heißt doppelte Höhe.', false, 'trig-zweiter-winkel'),
          opt('Stimmt nicht. Die Höhe bleibt gleich, nur die Dachfläche ändert sich.', false, SF), opt('Stimmt nicht. Die Höhe wird halb so groß.', false, BU)], hK2M,
        { nachweis: [FREI('tan 60° : tan 30° = 3')] })); },
  ]);

  const hK2E = H('E', 'Lege Hilfsdreiecke in den Körper und in Schnittflächen. Verknüpfe sie über gemeinsame Seiten. Rechne mit ungerundeten Zwischenergebnissen und runde erst am Ende.');
  S(K2, 'E', [
    () => { const s = wahl([3, 3.5, 4]), al = wahl(GRAD_M.filter((x) => x > 40)), l = wahl([4, 5, 6]), V = s * cosG(al) * s * sinG(al) * l;
      return zrm(Z(`Ein Zelt hat die Form eines Dachs mit der Länge ${l} m.`, `Die schrägen Zeltwände sind ${n2t(s)} m breit und um ${g(al)} gegen den Boden geneigt.`, 'Berechne das Volumen des Zelts.', ENDE), V, [[s * s * l, HS], [V / 2, HV], [s * cosG(al) * s * sinG(al) * l * 2, null]], hK2E,
        { einheit: 'm³', bild: dach(2 * s * cosG(al), s * sinG(al), l, { strecken: [KS('M', 'C', null, 'm', { stil: 'hilfs' })], masse: [KM('A', 'C', s, 'm'), KM('B', 'E', l, 'm')], winkel: [KW('A', 'B', 'C', al)] }),
          nachweis: [RU(`${n2t(s)} · cos ${g(al)} · ${n2t(s)} · sin ${g(al)} · ${l}`)] }); },
    () => { const u = wahl([4, 5, 6]), o = wahl([10, 11, 12]), al = wahl([30, 35, 40]), t = ((o - u) / 2) * tanG(al), A = ((u + o) / 2) * t, W = A * 1000;
      return TOL(luecken(Z(`Im Heft: Ein Kanal ist unten ${u} m und oben ${o} m breit.`, `Beide Böschungen sind um ${g(al)} geneigt.`, 'Skizziere den Querschnitt mit den Hilfsdreiecken.', 'Berechne die Tiefe, den Inhalt des Querschnitts und das Wasser in 1 km Kanal.', ENDE, 'Kontrollwerte: Tiefe ≈ {{t}} m, Querschnitt ≈ {{A}} m², Wasser ≈ {{W}} m³'),
        { t: lr(t, [[(o - u) * tanG(al), HV]]), A: lr(A, [[(u + o) * t, HV]]), W: lr(W, [[A, SF]]) }, hK2E,
        { nachweis: [RU(`(${o} − ${u}) : 2 · tan ${g(al)}`, 't'), RU(`(${u} + ${o}) : 2 · (${o} − ${u}) : 2 · tan ${g(al)}`, 'A'), RU(`(${u} + ${o}) : 2 · (${o} − ${u}) : 2 · tan ${g(al)} · 1000`, 'W')] }), ['t', 'A', 'W']); },
    () => { const [a, b, c] = wahl([[8, 6, 4], [10, 5, 6], [12, 6, 5], [9, 7, 3]]), al = atanG(c / b), A = a * Math.hypot(b, c);
      return TOL(luecken(Z(`Ein Quader hat ${st('AB')} = ${a} cm, ${st('BC')} = ${b} cm und ${st('CG')} = ${c} cm.`, 'Die Schnittfläche ABGH geht schräg durch den Quader.', 'Berechne ihren Neigungswinkel gegen die Grundfläche und ihren Flächeninhalt.', ENDE, 'α ≈ {{al}}°', 'A ≈ {{A}} cm²'),
        { al: lr(al, [[atanG(b / c), KV]]), A: lr(A, [[a * b, HS], [a * (b + c), null]]) }, hK2E,
        { bild: qSchnitt(a, b, c, { masse: [KM('A', 'B', a), KM('B', 'C', b), KM('C', 'G', c)], w: 'α' }), nachweis: [RU(`tan⁻¹(${c} : ${b})`, 'al'), RU(`${a} · √(${b}² + ${c}²)`, 'A'), KWI('B', 'C', 'G', 'al')] }), ['al', 'A']); },
    () => OHNE(aw(Z('Ein Satteldach ist b breit und l lang, die Dachneigung ist α.', 'Begründe: Beide Dachflächen zusammen haben den Inhalt b · l : cos α.'),
      [opt('Jede Dachfläche ist ein Rechteck mit der Länge l und der Breite s. Im Hilfsdreieck gilt cos α = (b : 2) : s, also s = b : 2 : cos α. Zwei Rechtecke ergeben 2 · l · s = b · l : cos α.', true),
        opt('Die Dachfläche ist so groß wie die Grundfläche b · l. Das cos α ist nur eine Korrektur für das Runden.', false, HS), opt('Es gilt s = b · cos α, also ist die Fläche b · l · cos α.', false, FU), opt('Eine Dachfläche hat den Inhalt b · l : cos α, beide also das Doppelte.', false, HV)], hK2E,
      { nachweis: [FREI('s = (b : 2) : cos α, A = 2 · s · l')] })),
    () => { const b = wahl([8, 9, 10, 12]), w = wahl([5, 6]), H0 = w + wahl([2.5, 3, 3.5, 4]), l = wahl([10, 12]), al = atanG((H0 - w) / (b / 2)), s = Math.hypot(b / 2, H0 - w), A = 2 * s * l;
      return TOL(luecken(Z(`Ein Haus ist ${b} m breit, ${l} m lang und ${n2t(H0)} m hoch.`, `Die Wände sind ${w} m hoch.`, 'Berechne die Dachneigung und den Inhalt beider Dachflächen.', ENDE, 'α ≈ {{al}}°', 'A ≈ {{A}} m²'),
        { al: lr(al, [[atanG((H0 - w) / b), HV], [atanG(H0 / (b / 2)), SS]]), A: lr(A, [[s * l, SF], [b * l, HS]]) }, hK2E,
        { bild: haus(b, w, H0 - w, l, { strecken: [KS('_N', 'D', null, 'm', { stil: 'hilfs' })], masse: [KM('A', 'B', b, 'm'), KM('B', 'C', w, 'm'), KM('B', 'G', l, 'm')], winkel: [KW('C', 'E', 'D', 'α')] }),
          nachweis: [RU(`tan⁻¹((${n2t(H0)} − ${w}) : ${b / 2})`, 'al'), RU(`2 · √(${b / 2}² + (${n2t(H0)} − ${w})²) · ${l}`, 'A'), KWI('C', 'E', 'D', 'al')] }), ['al', 'A']); },
    () => { const kk = kind(), u = wahl([4, 5, 6]), o = wahl([10, 11, 13]), al = wahl([32, 36, 38, 42]), t = ((o - u) / 2) * tanG(al), A = ((u + o) / 2) * t, falsch = ((u + o) / 2) * runde(t, 0), rA = runde(A, 1), rF = runde(falsch, 1);
      if (Math.abs(rA - rF) < 0.3) return null;
      return TR(ur(Z(`Ein Graben ist unten ${u} m und oben ${o} m breit, die Böschungen sind um ${g(al)} geneigt.`, `${kk} rundet die Tiefe auf ${n2t(runde(t, 0))} m und erhält für den Querschnitt ${n2t(rF)} m².`, 'Beurteile.'), rF, rA, ZR,
        [[(u + o) * t, HV]], hK2E, { term: `(${u} + ${o}) : 2 · (${o} − ${u}) : 2 · tan ${g(al)}`, einheit: 'm²' })); },
  ]);
}
