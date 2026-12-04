// Aufgaben zu 10.3.1 „Prisma, Zylinder“ (Z1, Z2) und 10.3.2 „Pyramide“ (Y1, Y2) nach ADR 0088.
// Z1: Oberflächeninhalt und Volumen, die Grundfläche selbst bestimmen. Z2: rückwärts, Körper vergleichen, Unterschied in Prozent.
// Y1: Oberflächeninhalt und Volumen von Pyramiden. Y2: Winkel und Strecken in Teildreiecken, rückwärts.
// F und G wiederholen Klasse 9 auf sicherem Boden, M und E arbeiten auf Prüfungsniveau (Grundfläche selbst bestimmen, Schnittflächen,
// Streckenzüge, Netz zum Streckenzug, Vergleich in Prozent).

import { S, H, Z, zz, wahl, mische, kind, luecken, lk, opt, n2t, aw, aussagen, AUFTRAG_AUSSAGEN, TR, ur, r1, RUNDE, ENDE, zp, RG, WERT, FREI, bildkarten, zt, lueckenT, lr, zg,
  atanG, acosG, sinG, cosG, tanG, hyp, kat, zV, zM, zO, ZYL, PYR, PRI, zylBild, zylNetz, pyrBild, pyrNetz, kegBild, kegNetz, quadrat, rechteckG, sechseck, bau, zylT, TRIPEL,
  prismaBild, gRecht, gGleich, gTrapez,
  RD, EG, RQ, DV, SV, KH, DG, ED, VO, GS, PP, SS, SF, HF, KA, PW, KV, FU, UV, LI, GV, HV, DH, FV, SN, PG, DI, UF } from './10-3-gemeinsam.mjs';

const Z1 = '10.3.1-Z1', Z2 = '10.3.1-Z2', Y1 = '10.3.2-Y1', Y2 = '10.3.2-Y2';
const KW = 'koerper-verwechselt';
const dez = (a, b) => zz(a, b) / 10;
const W3 = Math.sqrt(3), W2 = Math.sqrt(2);
const hk = (h) => `h_K = ${n2t(h)} cm`;
// Prisma mit rechtwinkligem Dreieck (Katheten a und b) als Grundfläche, liegend. c: Hypotenuse mit anschreiben.
const dreiP = (a, b, h, { ohne = false, c = null } = {}) => prismaBild(gRecht(a, b), h, 'cm', { masse: ohne ? [] : [['A', 'B', a], ['A', 'C', b], ...(c ? [['B', 'C', c]] : []), ['B', 'E', hk(h)]] });
// Prisma mit gleichschenkligem Trapez (a unten, c oben, Höhe hT) als Grundfläche.
const trapP = (a, c, hT, h, { schenkel = null } = {}) => prismaBild(gTrapez(a, c, hT), h, 'cm', { masse: [['A', 'B', a], ['D', 'C', c], ...(schenkel ? [['A', 'D', schenkel]] : []), ['B', 'F', hk(h)]], hoehen: [[[(a - c) / 2, hT], [(a - c) / 2, 0], hT, 'links']] });
const dachP = (g, hD, l, e = 'cm') => prismaBild(gGleich(g, hD), l, e, { masse: [['A', 'B', `${n2t(g)} ${e}`], ['B', 'E', `${n2t(l)} ${e}`]], hoehen: [[[g / 2, hD], [g / 2, 0], `${n2t(hD)} ${e}`]] });
const sechsP = (a, h) => prismaBild(sechseck(a), h, 'cm', { masse: [['A', 'B', `a = ${n2t(a)} cm`], ['B', 'H', hk(h)]] });
const zweiDosen = (r1_, r2, h) => bau([zylT([0, 0], 0, r1_, h), zylT([r1_ + r2 + 2, 0], 0, r2, h)], [], 'cm');
// Netz eines Quaders (Band aus vier Seitenflächen, Deckel und Boden an der ersten) mit einem Streckenzug.
const quaderNetz = (a, b, c, weg) => ({ art: 'netz', einheit: 'cm', massstab: 1,
  flaechen: [[0, a], [a, a + b], [a + b, 2 * a + b], [2 * a + b, 2 * a + 2 * b]].map(([x0, x1]) => ({ ecken: [[x0, 0], [x1, 0], [x1, c], [x0, c]] })).concat([{ ecken: [[0, c], [a, c], [a, c + b], [0, c + b]], farbe: 'grund' }, { ecken: [[0, -b], [a, -b], [a, 0], [0, 0]], farbe: 'grund' }]),
  linien: weg.map(([von, bis]) => ({ von, bis, weg: true })) });
// Pyramide mit Winkel im Teildreieck: 'flaeche' (Neigungswinkel der Seitenfläche bei der Kantenmitte), 'kante' (Neigungswinkel der Seitenkante bei B).
function pyrW(a, h, art, { zeige = ['a', 'hK'], text = null, werte = {} } = {}) {
  const b = pyrBild(quadrat(a), h, 'cm', { zeige, werte });
  const ecke = art === 'kante' ? 'B' : '_H';
  b.dreiecke = [['S', '_M', ecke]]; b.rechte = [{ s: '_M', a: 'S', b: ecke }];
  b.strecken = [...(b.strecken ?? []).filter((x) => !(x.von === 'S' && x.bis === ecke)), { von: '_M', bis: ecke, stil: 'hilfs' }, { von: 'S', bis: ecke }];
  b.winkel = [{ s: ecke, a: '_M', b: 'S', ...(text ? { n: text } : { n: art === 'kante' ? 'β' : 'α', frage: true }) }];
  return b;
}
// Zylinder mit gleichem Volumen: [r₁, h₁, r₂, h₂].
const GLEICH = [[3, 8, 4, 4.5], [3, 4, 2, 9], [4, 9, 6, 4], [2, 12.5, 5, 2], [3, 12, 6, 3]];
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];

export function prisma10() {
  // ================= Z1: Oberflächeninhalt und Volumen von Prisma und Zylinder =================
  const hZ1F = H('F', 'Rechne zuerst die Grundfläche G aus. Dann gilt für Prisma und Zylinder: V = G · h_K und O = 2 · G + M.',
    ['Zylinder r = 2 cm, h_K = 5 cm: V = π · 2² · 5 ≈ 62,8 cm³.', 'Prisma G = 12 cm², h_K = 10 cm: V = 12 · 10 = 120 cm³.'],
    'Suche die beiden gleichen Flächen, die sich gegenüberliegen. Das sind die Grundflächen.');
  S(Z1, 'F', [
    () => { const r = zz(2, 5), h = zz(4, 10);
      return zp(Z('Berechne das Volumen des Zylinders.', 'V = π · r² · h_K', RUNDE), (p) => zV(p, r, h), [[(p) => p * r * h, RQ], [(p) => zV(p, 2 * r, h), RD], [(p) => zM(p, r, h), VO]], hZ1F,
        { einheit: 'cm³', bild: zylBild(r, h, 'cm'), nachweis: [ZYL('V', { r, h })] }); },
    () => { const a = wahl([4, 6, 8]), b = zz(3, 6), h = wahl([5, 10, 12]), G = (a * b) / 2;
      return luecken(Z('Die Grundfläche des Prismas ist ein rechtwinkliges Dreieck.', 'Berechne das Volumen des Prismas.', `G = ${a} · ${b} : 2 = {{G}} cm²`, `V = G · h_K = {{V}} cm³`),
        { G: lk(G, [[a * b, DH], [a + b, FV]]), V: lk(G * h, [[a * b * h, DH], [G + h, FV]]) }, hZ1F,
        { bild: dreiP(a, b, h), nachweis: [RG(`${a} · ${b} : 2 = {{G}}`, `{{G}} · ${h} = {{V}}`), PRI('V', { grund: gRecht(a, b), h }, 'V')] }); },
    () => { const [a, b] = wahl([[6, 8], [3, 4], [5, 12]]), h = zz(9, 12);
      return aw(Z('Das Prisma liegt auf einer Seitenfläche.', 'Gib die Form seiner Grundfläche an.'), [opt('ein Dreieck', true), opt('ein Rechteck', false, HV), opt('ein Kreis', false, KW)], hZ1F,
        { bild: dreiP(a, b, h, { ohne: true }), nachweis: [FREI('Die beiden gleichen Flächen, die sich gegenüberliegen, sind Dreiecke. Die Rechtecke bilden den Mantel.')] }); },
    () => { const r = zz(2, 5), h = zz(4, 10);
      return zp(Z('Berechne den Mantel des Zylinders.', 'M = 2 · π · r · h_K', RUNDE), (p) => zM(p, r, h), [[(p) => p * r * h, FV], [(p) => zM(p, 2 * r, h), RD], [(p) => zV(p, r, h), VO]], hZ1F,
        { einheit: 'cm²', bild: zylBild(r, h, 'cm'), nachweis: [ZYL('M', { r, h })] }); },
    () => { const r = zz(2, 5), h = zz(4, 10), G = r1(Math.PI * r * r), M = r1(zM(Math.PI, r, h));
      return zg(Z(`Der Zylinder hat G ≈ ${n2t(G)} cm² und M ≈ ${n2t(M)} cm².`, 'Berechne den Oberflächeninhalt mit O = 2 · G + M.'), 2 * G + M, [[G + M, EG], [2 * (G + M), FV]], hZ1F,
        { einheit: 'cm²', bild: zylBild(r, h, 'cm'), nachweis: [WERT(`2 · ${n2t(G)} + ${n2t(M)}`)] }); },
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10]]), h = wahl([5, 10]), G = (a * b) / 2, u = a + b + c;
      return luecken(Z(`Die Grundfläche hat G = ${G} cm² und den Umfang u = ${u} cm.`, 'Berechne den Oberflächeninhalt des Prismas.', `M = ${u} · ${h} = {{M}} cm²`, 'O = 2 · G + M = {{O}} cm²'),
        { M: lk(u * h, [[G * h, VO], [u + h, FV]]), O: lk(2 * G + u * h, [[G + u * h, EG], [u * h, GV]]) }, hZ1F,
        { bild: dreiP(a, b, h, { c }), nachweis: [RG(`${u} · ${h} = {{M}}`, `2 · ${G} + {{M}} = {{O}}`), PRI('O', { grund: gRecht(a, b), h }, 'O')] }); },
  ]);
  const hZ1G = H('G', 'V = G · h_K und O = 2 · G + M. Der Mantel ist der Umfang der Grundfläche mal die Körperhöhe.',
    ['Dreieck 6 cm und 4 cm, h_K = 10 cm: G = 6 · 4 : 2 = 12 cm². V = 12 · 10 = 120 cm³.', 'Zylinder d = 6 cm, h_K = 5 cm: r = 3 cm. V = π · 3² · 5 ≈ 141,4 cm³.'],
    'Zeichne die Grundfläche flach ins Heft. Rechne sie aus, bevor du weitermachst.');
  S(Z1, 'G', [
    () => { const d = dez(30, 90) * 2, h = dez(40, 120), r = r1(d / 2);
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen des Zylinders.', RUNDE), (p) => zV(p, r, h), [[(p) => zV(p, d, h), RD], [(p) => p * r * h, RQ]], hZ1G,
        { einheit: 'cm³', bild: zylBild(r, h, 'cm', { zeige: 'dh' }), nachweis: [ZYL('V', { d: r1(d), h })] }); },
    () => { const c = zz(3, 6), a = c + wahl([4, 6]), hT = wahl([3, 5, 6]), h = zz(8, 12), G = ((a + c) / 2) * hT;
      return zg(Z('Die Grundfläche des Prismas ist ein Trapez.', 'Berechne das Volumen des Prismas.'), G * h, [[(a + c) * hT * h, DH], [a * hT * h, FV], [G, SS]], hZ1G,
        { einheit: 'cm³', bild: trapP(a, c, hT, h), nachweis: [PRI('V', { grund: gTrapez(a, c, hT), h })] }); },
    () => { const r = dez(25, 60), h = dez(60, 140);
      return zp(Z(`Eine Dose ist ein Zylinder mit r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne den Oberflächeninhalt der Dose.', RUNDE), (p) => zO(p, r, h), [[(p) => p * r * r + zM(p, r, h), EG], [(p) => zM(p, r, h), GV], [(p) => zV(p, r, h), VO]], hZ1G,
        { einheit: 'cm²', nachweis: [ZYL('O', { r, h })] }); },
    () => { const g = wahl([4, 6, 8]), hD = zz(2, 4), l = zz(7, 12);
      return zg(Z('Ein Dach hat die Form eines Prismas.', 'Die Grundfläche ist ein Dreieck.', 'Berechne das Volumen des Dachs.'), (g * hD * l) / 2, [[g * hD * l, DH], [(g * hD) / 2, SS]], hZ1G,
        { einheit: 'm³', bild: dachP(g, hD, l, 'm'), nachweis: [PRI('V', { grund: gGleich(g, hD), h: l })] }); },
    () => { const [a, b] = wahl([[6, 8], [3, 4], [5, 12], [4, 6]]), h = zz(5, 10), k = kind();
      return TR(ur(Z('Die Grundfläche des Prismas ist ein rechtwinkliges Dreieck.', `${k} rechnet: V = ${a} · ${b} · ${h} = ${a * b * h} cm³`, 'Beurteile die Rechnung.'), a * b * h, (a * b * h) / 2, DH, [[a * b + h, FV]], hZ1G,
        { term: `${a} · ${b} : 2 · ${h}`, einheit: 'cm³', bild: dreiP(a, b, h) })); },
    () => aw(Z('Ein Zylinder und ein Prisma haben gleich große Grundflächen.', 'Beide Körper sind gleich hoch.', 'Vergleiche die Volumen.'),
      [opt('Beide Volumen sind gleich groß.', true), opt('Der Zylinder hat das größere Volumen.', false, FV), opt('Das Prisma hat das größere Volumen.', false, FV)], hZ1G,
      { nachweis: [FREI('Für beide gilt V = G · h_K. Gleiche Grundfläche und gleiche Körperhöhe ergeben das gleiche Volumen.')] }),
  ]);
  const hZ1M = H('M', 'Bestimme zuerst die Grundfläche: Zerlege sie in Dreiecke oder nutze A = 1⁄2 · a · b · sin γ. Dann gilt V = G · h_K und O = 2 · G + u · h_K.',
    'Skizziere die Grundfläche flach und trage alle Längen ein. Fehlt eine Seite für den Umfang, hilft der Satz des Pythagoras.');
  S(Z1, 'M', [
    () => { const a = zz(3, 6), h = zz(8, 14);
      return zt(Z(`Die Grundfläche eines Prismas ist ein regelmäßiges Sechseck mit a = ${a} cm. Das Prisma ist ${h} cm hoch.`, 'Berechne das Volumen. Zerlege dazu das Sechseck in sechs gleichseitige Dreiecke.', ENDE), 1.5 * W3 * a * a * h,
        [[3 * a * a * h, HV], [0.25 * W3 * a * a * h, SS], [6 * a * a * h, DH]], hZ1M, { einheit: 'cm³', bild: sechsP(a, h), nachweis: [PRI('V', { grund: sechseck(a), h })] }); },
    () => { const [a, b, c] = wahl([[4, 3, 3], [5, 3, 4], [4, 2, 3]]);
      const koerper = prismaBild(rechteckG(a, b), c, 'cm', { liegend: false, namen: true, strecken: [{ von: 'A', bis: 'F' }, { von: 'F', bis: 'C' }] });
      return bildkarten(Z('Auf dem Quader ABCDEFGH läuft ein Streckenzug von A über F nach C: erst über die vordere, dann über die rechte Seitenfläche.',
        'Kreuze das Netz an, in dem der Streckenzug richtig eingezeichnet ist.'),
      [[quaderNetz(a, b, c, [[[0, 0], [a, c]], [[a, c], [a + b, 0]]]), true], [quaderNetz(a, b, c, [[[0, 0], [a, c]], [[a, 0], [a + b, c]]]), false, SN], [quaderNetz(a, b, c, [[[0, 0], [a, c]], [[a + b, c], [2 * a + b, 0]]]), false, SN],
        [quaderNetz(a, b, c, [[[0, c], [a, 0]], [[a, 0], [a + b, c]]]), false, SN]], hZ1M,
      { bild: koerper, nachweis: [FREI('Im Netz liegen die vordere und die rechte Seitenfläche nebeneinander. Der Streckenzug steigt in der vorderen Fläche von unten links nach oben rechts (A nach F) und fällt in der rechten Fläche von oben links nach unten rechts (F nach C).')] }); },
    () => { const a = zz(5, 9), b = zz(4, 8), g = wahl([35, 40, 50, 65, 70, 75]), h = zz(8, 15);
      return zt(Z(`Die Grundfläche eines Prismas ist ein Dreieck mit den Seiten a = ${a} cm und b = ${b} cm. Sie schließen den Winkel γ = ${g}° ein. Das Prisma ist ${h} cm hoch.`, 'Berechne das Volumen.', ENDE),
        0.5 * a * b * sinG(g) * h, [[0.5 * a * b * h, SS], [0.5 * a * b * cosG(g) * h, KV], [a * b * sinG(g) * h, DH]], hZ1M, { einheit: 'cm³', nachweis: [WERT(`0,5 · ${a} · ${b} · sin ${g}° · ${h}`)] }); },
    () => { const u = dez(30, 50), h = dez(25, 40);
      return zp(Z(`Eine Litfaßsäule hat die Form eines Zylinders. Ihr Umfang ist u = ${n2t(u)} m, sie ist ${n2t(h)} m hoch.`, 'Berechne zuerst den Radius und dann das Volumen der Säule.', ENDE), (p) => (u * u * h) / (4 * p),
        [[() => u * h, UF], [(p) => (u * u * h) / p, RD]], hZ1M, { einheit: 'm³', nachweis: [WERT(`${n2t(u)}² · ${n2t(h)} : (4 · π)`)] }); },
    () => { const c = zz(4, 8), x = zz(2, 4), hT = zz(3, 6), a = c + 2 * x, h = zz(10, 16), s = hyp(x, hT), G = ((a + c) / 2) * hT;
      return zt(Z('Die Grundfläche des Prismas ist ein gleichschenkliges Trapez.', 'Berechne den Oberflächeninhalt des Prismas.', ENDE), 2 * G + (a + c + 2 * s) * h,
        [[2 * G + (a + c + 2 * hT) * h, HF], [G + (a + c + 2 * s) * h, EG], [(a + c + 2 * s) * h, GV]], hZ1M, { einheit: 'cm²', bild: trapP(a, c, hT, h), nachweis: [PRI('O', { grund: gTrapez(a, c, hT), h })] }); },
    () => { const liste = mische([['Verdoppelt man die Körperhöhe eines Prismas, dann verdoppelt sich sein Volumen.', true], ['Der Mantel eines Prismas ist der Umfang der Grundfläche mal die Körperhöhe.', true], ['Ein Zylinder mit doppeltem Radius hat das vierfache Volumen, wenn die Höhe gleich bleibt.', true],
        ['Verdoppelt man die Körperhöhe eines Zylinders, dann verdoppelt sich sein Oberflächeninhalt.', false, GV], ['Bei einem liegenden Prisma ist die Grundfläche die Fläche, auf der es liegt.', false, HV], ['Ein Zylinder mit doppeltem Radius hat das doppelte Volumen, wenn die Höhe gleich bleibt.', false, RQ]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1]) || (liste.some((x) => /vierfache/.test(x[0])) && liste.some((x) => /doppelte Volumen/.test(x[0])))) return null;
      return aussagen(Z('Prüfe die Aussagen über Prismen und Zylinder.', AUFTRAG_AUSSAGEN(liste)), liste, hZ1M, {}); },
  ]);
  const hZ1E = H('E', 'Zerlege den Körper oder seine Grundfläche in bekannte Teile. Schreibe für den Oberflächeninhalt jede Fläche einzeln auf, damit keine fehlt und keine doppelt zählt.');
  S(Z1, 'E', [
    () => { const b = wahl([4, 5, 6, 8]), l = zz(10, 25), r = b / 2;
      return zp(Z(`Ein Folientunnel hat die Form eines halben Zylinders. Er ist ${b} m breit und ${l} m lang.`, 'Berechne, wie viel Folie für die Wölbung und die beiden Halbkreise an den Enden nötig ist.', ENDE), (p) => p * r * l + p * r * r,
        [[(p) => 2 * p * r * l + 2 * p * r * r, SS], [(p) => p * r * l, GV], [(p) => p * (b * l) / 1 + p * b * b, RD]], hZ1E, { einheit: 'm²', nachweis: [WERT(`π · ${n2t(r)} · ${l} + π · ${n2t(r)}²`)] }); },
    () => { const [a, b, d] = wahl(TRI), c = zz(5, 12);
      const bild = prismaBild(rechteckG(a, b), c, 'cm', { liegend: false, namen: true, strecken: [{ von: 'A', bis: 'C', stil: 'hilfs' }, { von: 'E', bis: 'G', stil: 'hilfs' }], masse: [['A', 'B', a], ['B', 'C', b], ['C', 'G', c]] });
      return zg(Z('Der Quader wird längs der Diagonalen AC und EG in zwei gleiche Prismen zerschnitten.', 'Berechne den Oberflächeninhalt eines dieser Prismen.'), a * b + (a + b + d) * c,
        [[a * b + a * c + b * c, SS], [a * b + (a + b) * c + (a + b) * c, HF], [(a * b * c) / 2, VO]], hZ1E, { einheit: 'cm²', bild, nachweis: [PRI('O', { grund: gRecht(a, b), h: c })] }); },
    () => { const a = zz(3, 7), h = zz(8, 15);
      return zt(Z(`Eine Säule hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und ist ${h} cm hoch.`, 'Berechne ihren Oberflächeninhalt.', ENDE), 3 * W3 * a * a + 6 * a * h,
        [[1.5 * W3 * a * a + 6 * a * h, EG], [6 * a * h, GV], [6 * a * a + 6 * a * h, HV]], hZ1E, { einheit: 'cm²', nachweis: [PRI('O', { grund: sechseck(a), h })] }); },
    () => { const [a, b, c] = wahl(TRI), h = zz(6, 14);
      const bild = prismaBild(gRecht(a, b), h, 'cm', { namen: true, strecken: [{ von: 'A', bis: 'B' }, { von: 'B', bis: 'F' }], masse: [['A', 'B', a], ['A', 'C', b], ['C', 'F', hk(h)]] });
      return zt(Z('Im Prisma ABCDEF liegt der rechte Winkel der Grundfläche bei A. Ein Streckenzug läuft von A über B nach F.', 'Berechne die Länge des Streckenzugs.', RUNDE), a + hyp(c, h),
        [[a + c + h, SN], [a + hyp(b, h), HF], [hyp(c, h), SS]], hZ1E, { einheit: 'cm', bild, nachweis: [WERT(`${a} + √(${a}² + ${b}² + ${h}²)`)] }); },
    () => { const s = zz(5, 9), be = wahl([35, 40, 50, 55, 65]), h = zz(8, 14), g = 2 * s * cosG(be), hD = s * sinG(be);
      return zt(Z(`Die Grundfläche eines Prismas ist ein gleichschenkliges Dreieck mit den Schenkeln s = ${s} cm und den Basiswinkeln β = ${be}°. Das Prisma ist ${h} cm hoch.`, 'Berechne den Oberflächeninhalt.', ENDE), g * hD + (2 * s + g) * h,
        [[(g * hD) / 2 + (2 * s + g) * h, EG], [(2 * s + g) * h, GV], [2 * s * sinG(be) * s * cosG(be) + 3 * s * h, SS]], hZ1E,
        { einheit: 'cm²', nachweis: [WERT(`2 · ${s} · cos ${be}° · ${s} · sin ${be}° + (2 · ${s} + 2 · ${s} · cos ${be}°) · ${h}`)] }); },
    () => aw(Z('Bei einem Zylinder wird der Radius verdoppelt und die Körperhöhe halbiert.', 'Begründe, wie sich das Volumen ändert.'),
      [opt('Es verdoppelt sich, denn r² wird viermal so groß und h_K halb so groß.', true), opt('Es bleibt gleich, denn das Doppelte und die Hälfte heben sich auf.', false, RQ),
        opt('Es vervierfacht sich, denn r steht im Quadrat.', false, SS), opt('Es halbiert sich, denn die Körperhöhe wird halbiert.', false, SS)], hZ1E,
      { nachweis: [FREI('V = π · (2r)² · (h_K : 2) = π · 4r² · h_K : 2 = 2 · π · r² · h_K. Das Volumen verdoppelt sich.')] }),
  ]);

  // ================= Z2: rückwärts rechnen, vergleichen, Unterschied in Prozent =================
  const hZ2F = H('F', 'Setze in V = G · h_K ein, was du kennst. Die fehlende Zahl findest du, indem du teilst.',
    ['V = 120 cm³, G = 24 cm²: 120 = 24 · h_K. h_K = 120 : 24 = 5 cm.', 'V = 90 cm³, h_K = 10 cm: 90 = G · 10. G = 9 cm².'],
    'Decke die Lücke mit dem Finger zu. Überlege: Welche Zahl mal die andere ergibt das Volumen.');
  S(Z2, 'F', [
    () => { const a = wahl([4, 6, 8]), b = zz(3, 6), h = zz(4, 9), G = (a * b) / 2;
      return luecken(Z(`Das Prisma hat das Volumen V = ${G * h} cm³.`, `Seine Grundfläche ist G = ${G} cm² groß.`, 'Ergänze die Körperhöhe.', `${G * h} = ${G} · {{h}}`),
        { h: lk(h, [[G * h - G, FV], [G * h * G, FU]]) }, hZ2F, { bild: prismaBild(gRecht(a, b), h, 'cm', { masse: [['A', 'B', a], ['A', 'C', b], ['B', 'E', 'h_K = ?']] }), nachweis: [RG(`${G} · {{h}} = ${G * h}`), PRI('h', { grund: gRecht(a, b), V: G * h }, 'h')] }); },
    () => { const G = wahl([10, 20, 25, 30, 50]), h = zz(3, 9);
      return luecken(Z(`Der Zylinder hat das Volumen V = ${G * h} cm³.`, `Seine Grundfläche ist G = ${G} cm² groß.`, 'Ergänze die Körperhöhe.', `${G * h} = ${G} · {{h}}`),
        { h: lk(h, [[G * h - G, FV], [G * h * G, FU]]) }, hZ2F, { bild: zylBild(3, 6, 'cm', { zeige: '' }), nachweis: [RG(`${G} · {{h}} = ${G * h}`)] }); },
    () => { const h = zz(5, 8), r = zz(3, 4);
      return aw(Z('Zwei Dosen sind gleich hoch.', 'Die linke Dose hat den größeren Radius.', 'Vergleiche die Volumen.'), [opt('In die linke Dose passt mehr.', true), opt('In die rechte Dose passt mehr.', false, FV), opt('In beide Dosen passt gleich viel.', false, HV)], hZ2F,
        { bild: zweiDosen(r, r - 1.5, h), nachweis: [FREI('V = G · h_K. Bei gleicher Körperhöhe hat die Dose mit der größeren Grundfläche das größere Volumen.')] }); },
    () => { const a = wahl([4, 6, 8]), b = zz(3, 6), h = wahl([5, 10]), G = (a * b) / 2;
      return luecken(Z(`Das Prisma hat das Volumen V = ${G * h} cm³.`, `Es ist ${h} cm hoch.`, 'Ergänze die Grundfläche.', `${G * h} = {{G}} · ${h}`),
        { G: lk(G, [[G * h - h, FV], [G * h * h, FU]]) }, hZ2F, { bild: dreiP(a, b, h, { ohne: true }), nachweis: [RG(`{{G}} · ${h} = ${G * h}`), PRI('G', { grund: gRecht(a, b), h }, 'G')] }); },
    () => { const [A, B] = wahl([[200, 250], [400, 500], [200, 300], [500, 600], [400, 600]]);
      return luecken(Z(`Die linke Dose fasst ${A} cm³.`, `Die rechte Dose fasst ${B} cm³.`, 'Vergleiche die beiden Dosen.', `Die rechte Dose fasst {{d}} cm³ mehr.`, `Das sind {{p}} % von ${A} cm³.`),
        { d: lk(B - A, [[B + A, FV]]), p: lk(((B - A) / A) * 100, [[B - A, SS], [r1(((B - A) / B) * 100), PG]]) }, hZ2F,
        { bild: zweiDosen(2, 2.5, 6), nachweis: [RG(`${B} − ${A} = {{d}}`, `{{d}} : ${A} · 100 = {{p}}`)] }); },
    () => { const u = wahl([10, 20, 25, 30]), h = zz(4, 9);
      return luecken(Z(`Der Mantel des Zylinders ist M = ${u * h} cm² groß.`, `Der Umfang der Grundfläche ist u = ${u} cm.`, 'Ergänze die Körperhöhe.', `${u * h} = ${u} · {{h}}`),
        { h: lk(h, [[u * h - u, FV], [u * h * u, FU]]) }, hZ2F, { bild: zylBild(3, 6, 'cm', { zeige: '' }), nachweis: [RG(`${u} · {{h}} = ${u * h}`)] }); },
  ]);
  const hZ2G = H('G', 'Rückwärts: Schreibe die Formel auf, setze ein und teile durch das, was neben der gesuchten Größe steht.',
    ['Zylinder r = 3 cm, V = 141,4 cm³: h_K = 141,4 : (π · 3²) ≈ 5 cm.', '250 cm³ statt 200 cm³: 50 : 200 = 0,25 = 25 % mehr.'],
    'Rechne bei Prozent zuerst den Unterschied aus. Teile ihn dann durch den Wert, mit dem du vergleichst.');
  S(Z2, 'G', [
    () => { const r = zz(2, 6), h = zz(4, 12), V = Math.round(zV(Math.PI, r, h));
      return zp(Z(`Ein Zylinder hat den Radius r = ${r} cm und das Volumen V = ${V} cm³.`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => V / (p * r * r), [[(p) => V / (p * r), RQ], [(p) => V / (2 * p * r), FV], [(p) => V / (p * 4 * r * r), RD]], hZ2G,
        { einheit: 'cm', nachweis: [ZYL('h-aus-V', { r, V })] }); },
    () => { const [a, b] = wahl([[6, 8], [3, 4], [5, 12], [4, 6], [6, 5]]), h = zz(5, 14), G = (a * b) / 2;
      return zg(Z(`Das Prisma hat das Volumen V = ${G * h} cm³.`, 'Seine Grundfläche ist ein rechtwinkliges Dreieck.', 'Berechne die Körperhöhe h_K.'), h, [[h / 2, DH], [G * h - G, FV]], hZ2G,
        { einheit: 'cm', bild: prismaBild(gRecht(a, b), h, 'cm', { masse: [['A', 'B', a], ['A', 'C', b], ['B', 'E', 'h_K = ?']] }), nachweis: [PRI('h', { grund: gRecht(a, b), V: G * h })] }); },
    () => { const [A, B] = wahl([[400, 500], [500, 600], [800, 1000], [250, 300], [600, 750], [400, 460]]);
      return zg(Z(`Packung A fasst ${A} cm³, Packung B fasst ${B} cm³.`, 'Berechne, um wie viel Prozent Packung B mehr fasst als Packung A.'), ((B - A) / A) * 100, [[r1(((B - A) / B) * 100), PG], [B - A, SS]], hZ2G,
        { einheit: '%', nachweis: [WERT(`(${B} − ${A}) : ${A} · 100`)] }); },
    () => { const r = zz(2, 6), h = zz(4, 12), M = Math.round(zM(Math.PI, r, h));
      return zp(Z(`Ein Zylinder hat den Radius r = ${r} cm und den Mantel M = ${M} cm².`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => M / (2 * p * r), [[(p) => M / (p * r), FV], [(p) => M / (p * r * r), VO]], hZ2G,
        { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [ZYL('h-aus-M', { r, M })] }); },
    () => { const G = wahl([12, 15, 20, 24, 30]), h = zz(4, 9), V = G * h, k = kind(); if (V - G === h) return null;
      return TR(ur(Z(`Ein Prisma hat V = ${V} cm³ und G = ${G} cm².`, `${k} rechnet: h_K = ${V} − ${G} = ${V - G} cm`, 'Beurteile die Rechnung.'), V - G, h, FV, [[V * G, FU]], hZ2G, { term: `${V} : ${G}`, einheit: 'cm' })); },
    () => { const h = zz(5, 8);
      return aw(Z('Die rechte Dose hat den doppelten Radius der linken Dose.', 'Beide Dosen sind gleich hoch.', 'Gib an, wie viel mehr in die rechte Dose passt.'), [opt('viermal so viel', true), opt('doppelt so viel', false, RQ), opt('achtmal so viel', false, FV)], hZ2G,
        { bild: zweiDosen(1.5, 3, h), nachweis: [FREI('V = π · r² · h_K. Der doppelte Radius ergibt (2r)² = 4r², also das vierfache Volumen.')] }); },
  ]);
  const hZ2M = H('M', 'Stelle die Formel nach der gesuchten Größe um, bevor du Zahlen einsetzt. Unterschied in Prozent: Unterschied geteilt durch den Vergleichswert.',
    'Schreibe Gegeben und Gesucht auf. Achte bei „mehr als A“ darauf, dass du durch den Wert von A teilst.');
  S(Z2, 'M', [
    () => { const h = zz(5, 15), V = zz(20, 90) * 10;
      return zp(Z(`Ein Zylinder ist ${h} cm hoch und hat das Volumen V = ${V} cm³.`, 'Berechne den Radius r.', RUNDE), (p) => Math.sqrt(V / (p * h)), [[(p) => V / (p * h), PW], [(p) => 2 * Math.sqrt(V / (p * h)), RD], [(p) => V / (2 * p * h), FV]], hZ2M,
        { einheit: 'cm', nachweis: [ZYL('r-aus-V', { V, h })] }); },
    () => { const [a, b] = wahl([[6, 8], [9, 12], [5, 12], [8, 15]]), h = zz(8, 14), hz = zz(5, 9), V = (a * b * h) / 2;
      return lueckenT(Z(`Im Heft: Ein Prisma hat ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm als Grundfläche und ist ${h} cm hoch. Ein Zylinder mit der Körperhöhe ${hz} cm hat dasselbe Volumen.`,
        'Skizziere beide Körper, berechne das Volumen und den Radius des Zylinders.', RUNDE, 'Kontrollwert: r ≈ {{r}} cm'), { r: lr(Math.sqrt(V / (Math.PI * hz)), [[V / (Math.PI * hz), PW], [Math.sqrt((2 * V) / (Math.PI * hz)), DH]]) }, hZ2M,
        { nachweis: [WERT(`√(${a} · ${b} : 2 · ${h} : (π · ${hz}))`, 'r')] }); },
    () => { const [ra, ha, rb, hb] = wahl(GLEICH), OA = zO(1, ra, ha), OB = zO(1, rb, hb), t = (r, h) => `(2 · π · ${n2t(r)}² + 2 · π · ${n2t(r)} · ${n2t(h)})`;
      return zt(Z(`Zylinder A (r = ${n2t(ra)} cm, h_K = ${n2t(ha)} cm) und Zylinder B (r = ${n2t(rb)} cm, h_K = ${n2t(hb)} cm) haben dasselbe Volumen.`, 'Berechne, um wie viel Prozent der Oberflächeninhalt von B größer ist als der von A.', ENDE),
        ((OB - OA) / OA) * 100, [[((OB - OA) / OB) * 100, PG], [OB - OA, SS], [0, VO]], hZ2M, { einheit: '%', nachweis: [WERT(`(${t(rb, hb)} − ${t(ra, ha)}) : ${t(ra, ha)} · 100`)] }); },
    () => { const h = zz(8, 20), V = zz(30, 120) * 10;
      return zt(Z(`Eine Säule mit quadratischer Grundfläche ist ${h} cm hoch und hat das Volumen V = ${V} cm³.`, 'Berechne die Länge der Grundkante a.', RUNDE), Math.sqrt(V / h), [[V / h, PW], [V / h / 4, FV]], hZ2M,
        { einheit: 'cm', nachweis: [WERT(`√(${V} : ${h})`)] }); },
    () => { const r = zz(2, 6), h = zz(5, 14), O = Math.round(zO(Math.PI, r, h));
      return zp(Z(`Ein Zylinder hat den Radius r = ${r} cm und den Oberflächeninhalt O = ${O} cm².`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => (O - 2 * p * r * r) / (2 * p * r), [[(p) => O / (2 * p * r), GV], [(p) => (O - p * r * r) / (2 * p * r), EG]], hZ2M,
        { einheit: 'cm', nachweis: [ZYL('h-aus-O', { r, O })] }); },
    () => { const d = wahl([50, 60, 70, 80]), l = wahl([200, 250, 300, 400]);
      return zp(Z(`Eine Regentonne hat die Form eines Zylinders mit dem Durchmesser d = ${d} cm. Sie fasst ${l} Liter.`, 'Berechne, wie hoch die Tonne innen ist. Gib das Ergebnis in cm an.', RUNDE), (p) => (l * 1000) / (p * (d / 2) ** 2),
        [[(p) => l / (p * (d / 2) ** 2), LI], [(p) => (l * 1000) / (p * d * d), RD], [(p) => (l * 100) / (p * (d / 2) ** 2), LI]], hZ2M, { einheit: 'cm', nachweis: [ZYL('h-aus-V', { d, V: l * 1000 })] }); },
  ]);
  const hZ2E = H('E', 'Drücke beide Körper mit derselben Größe aus und setze gleich. Bei Änderungen in Prozent hilft der Faktor: 10 % mehr heißt mal 1,1.');
  S(Z2, 'E', [
    () => { const [a, b, c] = wahl([[6, 8, 10], [9, 12, 15], [5, 12, 13]]), h = zz(8, 12), hz = zz(5, 8), V = (a * b * h) / 2, r = Math.sqrt(V / (Math.PI * hz)), OP = a * b + (a + b + c) * h, OZ = zO(Math.PI, r, hz);
      const R = `√(${V} : (π · ${hz}))`;
      return lueckenT(Z(`Im Heft: Ein Prisma hat ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm als Grundfläche und ist ${h} cm hoch. Ein Zylinder mit der Körperhöhe ${hz} cm hat dasselbe Volumen.`,
        'Berechne den Radius des Zylinders und beide Oberflächeninhalte. Gib an, um wie viel Prozent der Oberflächeninhalt des Prismas größer ist als der des Zylinders.', ENDE, 'Kontrollwerte: r ≈ {{r}} cm, Unterschied ≈ {{p}} %'),
      { r: lr(r, [[V / (Math.PI * hz), PW]]), p: lr(((OP - OZ) / OZ) * 100, [[((OP - OZ) / OP) * 100, PG], [OP - OZ, SS]]) }, hZ2E,
      { nachweis: [WERT(R, 'r'), WERT(`(${OP} − (2 · π · ${V} : (π · ${hz}) + 2 · π · ${R} · ${hz})) : (2 · π · ${V} : (π · ${hz}) + 2 · π · ${R} · ${hz}) · 100`, 'p')] }); },
    () => { const V = zz(20, 150) * 10;
      return zp(Z(`Bei einer Dose ist die Körperhöhe genauso groß wie der Durchmesser. Die Dose hat das Volumen V = ${V} cm³.`, 'Berechne den Radius r.', RUNDE), (p) => Math.cbrt(V / (2 * p)), [[(p) => Math.sqrt(V / (2 * p)), PW], [(p) => Math.cbrt(V / p), RD], [(p) => V / (2 * p), PW]], hZ2E,
        { einheit: 'cm', nachweis: [WERT(`∛(${V} : (2 · π))`)] }); },
    () => { const p = wahl([10, 20, 25, 30, 50]), f = 1 + p / 100;
      return zg(Z(`Der Radius eines Zylinders wird um ${p} % vergrößert. Die Körperhöhe bleibt gleich.`, 'Berechne, um wie viel Prozent das Volumen wächst.'), (f * f - 1) * 100, [[p, RQ], [2 * p, FV], [f * f * 100, SF]], hZ2E,
        { einheit: '%', nachweis: [WERT(`(${n2t(f)}² − 1) · 100`)] }); },
    () => { const d = wahl([10, 12, 16, 20]), w = wahl([1, 1.5, 2]), l = zz(20, 60) * 10 / 10, ra = d / 2, ri = ra - w;
      return zp(Z(`Ein Rohr hat außen den Durchmesser ${d} cm. Seine Wand ist ${n2t(w)} cm dick, das Rohr ist ${l} cm lang.`, 'Berechne das Volumen des Materials.', ENDE), (p) => p * (ra * ra - ri * ri) * l,
        [[(p) => p * (ra - ri) ** 2 * l, FV], [(p) => p * ra * ra * l, SS], [(p) => p * (ra * ra - (ra - 2 * w) ** 2) * l, RD]], hZ2E, { einheit: 'cm³', nachweis: [ZYL('V', { r: ra, h: l, innen: ri })] }); },
    () => { const liste = mische([['Halbiert man bei gleichem Volumen die Körperhöhe eines Prismas, dann verdoppelt sich die Grundfläche.', true], ['Wird der Radius eines Zylinders um 10 % größer, dann wächst das Volumen um 21 %.', true],
        ['Zwei Zylinder mit gleichem Volumen können verschiedene Oberflächeninhalte haben.', true], ['Zwei Zylinder mit gleichem Volumen haben auch den gleichen Oberflächeninhalt.', false, VO],
        ['Ist B um 25 % größer als A, dann ist A um 25 % kleiner als B.', false, PG], ['Halbiert man bei gleichem Volumen die Körperhöhe eines Zylinders, dann verdoppelt sich der Radius.', false, RQ]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1]) || liste.filter((x) => /gleichem Volumen (können|haben)/.test(x[0])).length > 1) return null;
      return aussagen(Z('Prüfe die Aussagen über Prismen und Zylinder.', AUFTRAG_AUSSAGEN(liste)), liste, hZ2E, {}); },
    () => { const c = zz(2, 5), a = c + zz(2, 6), l = zz(20, 80), hT = dez(10, 30), V = ((a + c) / 2) * hT * l;
      return zg(Z(`Ein Graben ist ${l} m lang. Sein Querschnitt ist ein Trapez: oben ${a} m breit, unten ${c} m breit. Beim Ausheben fallen ${n2t(r1(V))} m³ Erde an.`, 'Berechne, wie tief der Graben ist.'), hT,
        [[hT / 2, DH], [r1(V / (a * l)), FV]], hZ2E, { einheit: 'm', nachweis: [WERT(`2 · ${n2t(r1(V))} : ((${a} + ${c}) · ${l})`)] }); },
  ]);

  // ================= Y1: Oberflächeninhalt und Volumen von Pyramiden =================
  const QF = TRIPEL.filter(([a, h]) => (a * a * h) % 3 === 0 && a <= 18);
  const hY1F = H('F', 'Pyramide: V = G · h_K : 3 und O = G + M. Der Mantel besteht aus den Dreiecken an der Seite. Für sie brauchst du die Seitenhöhe h_s.',
    ['a = 6 cm, h_K = 4 cm: G = 6 · 6 = 36 cm². V = 36 · 4 : 3 = 48 cm³.', 'a = 6 cm, h_s = 5 cm: ein Dreieck 6 · 5 : 2 = 15 cm². M = 4 · 15 = 60 cm².'],
    'Die Körperhöhe h_K steht innen senkrecht. Die Seitenhöhe h_s liegt außen schräg auf einem Dreieck.');
  S(Y1, 'F', [
    () => { const [a, h] = wahl(QF), G = a * a;
      return luecken(Z('Die Grundfläche der Pyramide ist ein Quadrat.', 'Berechne das Volumen der Pyramide.', `G = ${a} · ${a} = {{G}} cm²`, 'V = G · h_K : 3 = {{V}} cm³'),
        { G: lk(G, [[4 * a, FV], [2 * a, FV]]), V: lk((G * h) / 3, [[G * h, DV], [(G * h) / 2, DV]]) }, hY1F,
        { bild: pyrBild(quadrat(a), h, 'cm'), nachweis: [RG(`${a} · ${a} = {{G}}`, `{{G}} · ${h} : 3 = {{V}}`), PYR('V', { grund: 'quadrat', a, hK: h }, 'V')] }); },
    () => { const [a, h, hs] = wahl(QF);
      return TR(luecken(Z('Berechne die Seitenhöhe h_s der Pyramide.', 'Nutze das farbige Dreieck.', `h_s² = ${h}² + ${a / 2}² = {{q}}`, 'h_s = {{hs}} cm'),
        { q: lk(hs * hs, [[h * h + a * a, GS], [h + a / 2, KA]]), hs: lk(hs, [[h + a / 2, KA], [hs * hs, PW]]) }, hY1F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs', dreieck: true }), nachweis: [RG(`${h}² + ${a / 2}² = {{q}}`, '√{{q}} = {{hs}}'), PYR('hs', { grund: 'quadrat', a, hK: h }, 'hs')] })); },
    () => { const [a, h, hs] = wahl(QF);
      return luecken(Z('Berechne den Mantel der Pyramide.', `Ein Dreieck: ${a} · ${hs} : 2 = {{D}} cm²`, 'M = 4 · Dreieck = {{M}} cm²'),
        { D: lk((a * hs) / 2, [[a * hs, DG], [a + hs, FV]]), M: lk(2 * a * hs, [[(a * hs) / 2, ED], [4 * a * hs, DG]]) }, hY1F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hs'] }), nachweis: [RG(`${a} · ${hs} : 2 = {{D}}`, '4 · {{D}} = {{M}}'), PYR('M', { grund: 'quadrat', a, hs }, 'M')] }); },
    () => { const [a, , hs] = wahl([[6, 4, 5], [8, 3, 5]]);
      return bildkarten(Z('Ein Netz gehört zu einer Pyramide.', 'Kreuze dieses Netz an.'), [[pyrNetz(a, hs, 'cm', { zeige: [] }), true], [zylNetz(1.5, 4, 'cm', { zeige: '' }), false, KW], [kegNetz(3, 5, 'cm', { zeige: [] }), false, KW]], hY1F,
        { nachweis: [FREI('Das Netz der Pyramide hat ein Vieleck als Grundfläche und Dreiecke als Seitenflächen.')] }); },
    () => { const [a, h, hs] = wahl(QF), G = a * a, M = 2 * a * hs;
      return luecken(Z(`Die Pyramide hat die Grundfläche G = ${G} cm².`, `Ihr Mantel ist M = ${M} cm² groß.`, 'Berechne den Oberflächeninhalt.', 'O = G + M = {{O}} cm²'),
        { O: lk(G + M, [[2 * G + M, PP], [M, GV]]) }, hY1F, { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hs'] }), nachweis: [RG(`${G} + ${M} = {{O}}`), PYR('O', { grund: 'quadrat', a, hs }, 'O')] }); },
    () => { const [a, h] = wahl(QF);
      return aw(Z('Im Bild hat eine Strecke ein Fragezeichen.', 'Gib den Namen dieser Strecke an.'), [opt('Seitenhöhe h_s', true), opt('Körperhöhe h_K', false, SV), opt('Grundkante a', false, FV)], hY1F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['hs'], frage: 'hs' }), nachweis: [FREI('Die Strecke läuft auf einer Seitenfläche von der Spitze zur Mitte der Grundkante: Das ist die Seitenhöhe.')] }); },
  ]);
  const hY1G = H('G', 'Pyramide: V = 1⁄3 · G · h_K und O = G + M. Die Seitenhöhe h_s bekommst du aus h_K und der halben Grundkante: h_s² = h_K² + (a : 2)².',
    ['a = 10 cm, h_K = 12 cm: h_s = √(12² + 5²) = 13 cm.', 'a = 5 cm, h_K = 6 cm: V = 5 · 5 · 6 : 3 = 50 cm³.'],
    'Schreibe auf, welche Höhe gegeben ist. Für das Volumen brauchst du h_K, für den Mantel h_s.');
  S(Y1, 'G', [
    () => { const a = dez(30, 90), h = dez(40, 120);
      return zt(Z('Die Grundfläche der Pyramide ist ein Quadrat.', 'Berechne das Volumen der Pyramide.', RUNDE), (a * a * h) / 3, [[a * a * h, DV], [(a * a * h) / 2, DV], [(4 * a * h) / 3, FV]], hY1G,
        { einheit: 'cm³', bild: pyrBild(quadrat(a), h, 'cm'), nachweis: [PYR('V', { grund: 'quadrat', a, hK: h })] }); },
    () => { const [a, h, hs] = wahl(TRIPEL.filter((t) => t[0] <= 18));
      return zg(Z('Die Grundfläche der Pyramide ist ein Quadrat.', 'Berechne zuerst die Seitenhöhe h_s.', 'Berechne dann den Mantel.'), 2 * a * hs, [[2 * a * h, KH], [4 * a * hs, DG], [(a * hs) / 2, ED]], hY1G,
        { einheit: 'cm²', bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], dreieck: true }), nachweis: [PYR('M', { grund: 'quadrat', a, hK: h })] }); },
    () => { const a = dez(30, 80), hs = r1(a / 2 + dez(15, 60));
      return zt(Z(`Eine quadratische Pyramide hat a = ${n2t(a)} cm und h_s = ${n2t(hs)} cm.`, 'Berechne den Oberflächeninhalt.', RUNDE), a * a + 2 * a * hs, [[2 * a * a + 2 * a * hs, PP], [2 * a * hs, GV], [a * a + 4 * a * hs, DG]], hY1G,
        { einheit: 'cm²', nachweis: [PYR('O', { grund: 'quadrat', a, hs })] }); },
    () => { const a = zz(5, 12), b = zz(3, 8), h = wahl([6, 9, 12]); if (a <= b) return null;
      return zg(Z('Die Grundfläche der Pyramide ist ein Rechteck.', 'Berechne das Volumen der Pyramide.'), (a * b * h) / 3, [[a * b * h, DV], [(a * b * h) / 2, DV]], hY1G,
        { einheit: 'cm³', bild: pyrBild(rechteckG(a, b), h, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('V', { grund: 'rechteck', a, b, hK: h })] }); },
    () => { const [a, h] = wahl(QF), k = kind(), V = (a * a * h) / 3;
      return TR(ur(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, `${k} rechnet: V = ${a} · ${a} · ${h} = ${a * a * h} cm³`, 'Beurteile die Rechnung.'), a * a * h, V, DV, [[(a * a * h) / 2, DV]], hY1G,
        { term: `${a} · ${a} · ${h} : 3`, einheit: 'cm³', bild: pyrBild(quadrat(a), h, 'cm') })); },
    () => aw(Z('Eine Pyramide und ein Prisma haben die gleiche Grundfläche.', 'Beide Körper sind gleich hoch.', 'Vergleiche die Volumen.'),
      [opt('Die Pyramide hat ein Drittel vom Volumen des Prismas.', true), opt('Die Pyramide hat die Hälfte vom Volumen des Prismas.', false, DV), opt('Beide Volumen sind gleich groß.', false, PP)], hY1G,
      { nachweis: [FREI('Prisma: V = G · h_K. Pyramide: V = 1⁄3 · G · h_K. Bei gleicher Grundfläche und Körperhöhe ist es ein Drittel.')] }),
  ]);
  const hY1M = H('M', 'Bestimme zuerst die Grundfläche und die passende Höhe. Seitenhöhe, Körperhöhe und Seitenkante hängen über rechtwinklige Teildreiecke zusammen.',
    'Skizziere das Teildreieck mit der Körperhöhe. Am Boden liegt entweder die halbe Grundkante (zur Seitenhöhe) oder die halbe Diagonale (zur Seitenkante).');
  S(Y1, 'M', [
    () => { const a = zz(3, 7), h = dez(60, 140);
      return zt(Z(`Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', ENDE), 0.5 * W3 * a * a * h,
        [[1.5 * W3 * a * a * h, DV], [a * a * h, HV], [(W3 * a * a * h) / 12, SS]], hY1M, { einheit: 'cm³', bild: pyrBild(sechseck(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [PYR('V', { grund: 'sechseck', a, hK: h })] }); },
    () => { const a = zz(4, 10), s = zz(Math.ceil(a * 0.9) + 1, a + 8);
      return zt(Z(`Eine quadratische Pyramide hat die Grundkante a = ${a} cm und die Seitenkante s = ${s} cm.`, 'Berechne das Volumen.', ENDE), (a * a * Math.sqrt(s * s - (a * a) / 2)) / 3,
        [[(a * a * kat(s, a / 2)) / 3, SV], [(a * a * s) / 3, SV], [a * a * Math.sqrt(s * s - (a * a) / 2), DV]], hY1M, { einheit: 'cm³', bild: pyrBild(quadrat(a), Math.sqrt(s * s - (a * a) / 2), 'cm', { zeige: ['a', 's'], werte: { s } }), nachweis: [WERT(`${a}² · √(${s}² − ${a}² : 2) : 3`)] }); },
    () => { const [a, b, h, ha, hb] = wahl([[18, 10, 12, 13, 15], [30, 12, 8, 10, 17], [20, 14, 24, 25, 26], [32, 10, 12, 13, 20]]);
      return zg(Z(`Eine Pyramide hat ein Rechteck mit a = ${a} cm und b = ${b} cm als Grundfläche und die Körperhöhe h_K = ${h} cm.`, 'Berechne den Oberflächeninhalt. Beachte: Die Seitenflächen haben zwei verschiedene Seitenhöhen.'), a * b + a * ha + b * hb,
        [[a * b + (a + b) * ha, SS], [a * b + 2 * a * ha + 2 * b * hb, DG], [a * b + (a + b) * h, KH]], hY1M, { einheit: 'cm²', bild: pyrBild(rechteckG(a, b), h, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [PYR('O', { grund: 'rechteck', a, b, hK: h })] }); },
    () => { const a = zz(4, 10), h = zz(6, 14);
      return zt(Z(`Eine Pyramide hat ein gleichseitiges Dreieck mit a = ${a} cm als Grundfläche und die Körperhöhe h_K = ${h} cm.`, 'Berechne das Volumen.', ENDE), (W3 * a * a * h) / 12,
        [[(W3 * a * a * h) / 4, DV], [(a * a * h) / 6, HV], [(a * a * h) / 3, DH]], hY1M, { einheit: 'cm³', nachweis: [WERT(`${a} · (${a} · √3 : 2) : 2 · ${h} : 3`)] }); },
    () => { const a = dez(20, 45), h = dez(15, 30);
      return zt(Z(`Ein Zelt hat die Form einer quadratischen Pyramide mit a = ${n2t(a)} m und h_K = ${n2t(h)} m.`, 'Berechne, wie viel Stoff für die vier Seitenflächen nötig ist.', ENDE), 2 * a * hyp(h, a / 2),
        [[2 * a * h, KH], [a * a + 2 * a * hyp(h, a / 2), SF], [2 * a * hyp(h, a), GS]], hY1M, { einheit: 'm²', nachweis: [PYR('M', { grund: 'quadrat', a, hK: h })] }); },
    () => { const liste = mische([['Die Seitenhöhe einer Pyramide ist immer länger als ihre Körperhöhe.', true], ['Die Seitenkante einer quadratischen Pyramide ist länger als ihre Seitenhöhe.', true], ['Verdoppelt man die Körperhöhe, dann verdoppelt sich das Volumen der Pyramide.', true],
        ['Verdoppelt man die Körperhöhe, dann verdoppelt sich der Mantel der Pyramide.', false, KH], ['Für den Mantel einer Pyramide rechnet man mit der Körperhöhe.', false, KH], ['Eine Pyramide hat halb so viel Volumen wie ein Prisma mit gleicher Grundfläche und Höhe.', false, DV]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen über gerade Pyramiden.', AUFTRAG_AUSSAGEN(liste)), liste, hY1M, {}); },
  ]);
  const hY1E = H('E', 'Zerlege den Körper in Pyramiden oder ergänze ihn zu einer ganzen Pyramide. Suche für jede fehlende Strecke das rechtwinklige Teildreieck.');
  S(Y1, 'E', [
    () => { const a = zz(4, 12);
      return zt(Z(`Ein Oktaeder besteht aus zwei gleichen quadratischen Pyramiden, die an ihren Grundflächen zusammengesetzt sind. Alle zwölf Kanten sind ${a} cm lang.`, 'Berechne das Volumen des Oktaeders.', ENDE), (W2 * a ** 3) / 3,
        [[(W2 * a ** 3) / 6, SS], [(2 * a * a * kat(a, a / 2)) / 3, SV], [(2 * a ** 3) / 3, SV]], hY1E, { einheit: 'cm³', nachweis: [WERT(`2 · ${a}² · √(${a}² − ${a}² : 2) : 3`)] }); },
    () => { const a = wahl([6, 8, 12]), h = wahl([6, 9, 12]), V = (a * a * h) / 3;
      return zg(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm. Auf halber Höhe wird die Spitze parallel zur Grundfläche abgeschnitten.`, 'Berechne das Volumen des Körpers, der übrig bleibt.'), (7 * V) / 8,
        [[V / 2, SS], [V / 8, SF], [(3 * V) / 4, FV]], hY1E, { einheit: 'cm³', nachweis: [WERT(`${a}² · ${h} : 3 − (${a} : 2)² · (${h} : 2) : 3`)] }); },
    () => { const a = zz(3, 7), h = zz(6, 14), hs = hyp(h, (a * W3) / 2);
      return zt(Z(`Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche und die Körperhöhe h_K = ${h} cm.`, 'Berechne den Oberflächeninhalt.', ENDE), 1.5 * W3 * a * a + 3 * a * hs,
        [[1.5 * W3 * a * a + 3 * a * h, KH], [3 * a * hs, GV], [1.5 * W3 * a * a + 3 * a * hyp(h, a / 2), GS]], hY1E, { einheit: 'cm²', nachweis: [PYR('O', { grund: 'sechseck', a, hK: h })] }); },
    () => { const [a, b] = wahl([[6, 8], [12, 5], [8, 15], [12, 9]]), s = zz(Math.ceil(hyp(a, b) / 2) + 2, Math.ceil(hyp(a, b) / 2) + 9);
      return zt(Z(`Eine Pyramide hat ein Rechteck mit a = ${a} cm und b = ${b} cm als Grundfläche. Alle Seitenkanten sind s = ${s} cm lang.`, 'Berechne das Volumen.', ENDE), (a * b * Math.sqrt(s * s - (a * a + b * b) / 4)) / 3,
        [[(a * b * s) / 3, SV], [s > hyp(a, b) ? (a * b * Math.sqrt(s * s - (a * a + b * b))) / 3 : null, GS], [a * b * Math.sqrt(s * s - (a * a + b * b) / 4), DV]], hY1E, { einheit: 'cm³', nachweis: [WERT(`${a} · ${b} · √(${s}² − (${a}² + ${b}²) : 4) : 3`)] }); },
    () => { const a = zz(4, 8), h = zz(5, 10), di = wahl([2.5, 2.6]);
      return zt(Z(`Ein Briefbeschwerer aus Glas hat die Form einer quadratischen Pyramide mit a = ${a} cm und h_K = ${h} cm. Glas hat die Dichte ${n2t(di)} g pro cm³.`, 'Berechne die Masse des Briefbeschwerers in Gramm.', ENDE), ((a * a * h) / 3) * di,
        [[(a * a * h) / 3, DI], [a * a * h * di, DV], [(a * a * h) / 3 / di, FU]], hY1E, { einheit: 'g', nachweis: [WERT(`${a}² · ${h} : 3 · ${n2t(di)}`)] }); },
    () => aw(Z('Bei einer quadratischen Pyramide werden die Grundkante und die Körperhöhe verdoppelt.', 'Begründe, wie sich das Volumen ändert.'),
      [opt('Es wird achtmal so groß, denn G wird viermal und h_K zweimal so groß.', true), opt('Es verdoppelt sich, denn alle Längen werden verdoppelt.', false, FV),
        opt('Es wird viermal so groß, denn zwei Längen werden verdoppelt.', false, RQ), opt('Es wird sechsmal so groß, denn 2 · 3 = 6.', false, DV)], hY1E,
      { nachweis: [FREI('V = 1⁄3 · (2a)² · 2 · h_K = 8 · 1⁄3 · a² · h_K. Das Volumen wird achtmal so groß.')] }),
  ]);

  // ================= Y2: Winkel und Strecken in der Pyramide, rückwärts =================
  const hY2F = H('F', 'In der Pyramide steckt ein rechtwinkliges Dreieck aus h_K, der halben Grundkante und h_s. Die Seitenhöhe h_s ist die längste Seite.',
    ['a = 6 cm, h_s = 5 cm: h_K² = 5² − 3² = 16. h_K = 4 cm.', 'V = 48 cm³, G = 36 cm²: h_K = 3 · 48 : 36 = 4 cm.'],
    'Halbiere zuerst die Grundkante. Nur die Hälfte gehört zum farbigen Dreieck.');
  S(Y2, 'F', [
    () => { const [a, h, hs] = wahl(QF);
      return TR(luecken(Z('Berechne die Körperhöhe h_K der Pyramide.', 'Nutze das farbige Dreieck.', `h_K² = ${hs}² − ${a / 2}² = {{q}}`, 'h_K = {{h}} cm'),
        { q: lk(h * h, [[hs * hs + (a * a) / 4, HF], [hs - a / 2, KA]]), h: lk(h, [[hs - a / 2, KA], [h * h, PW]]) }, hY2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hK', dreieck: true }), nachweis: [RG(`${hs}² − ${a / 2}² = {{q}}`, '√{{q}} = {{h}}'), PYR('hK', { grund: 'quadrat', a, hs }, 'h')] })); },
    () => { const [a, h] = wahl(QF), G = a * a, V = (G * h) / 3;
      return luecken(Z(`Die Pyramide hat V = ${V} cm³ und G = ${G} cm².`, 'Ergänze die Körperhöhe.', 'h_K = 3 · V : G', `h_K = ${3 * V} : ${G} = {{h}} cm`),
        { h: lk(h, [[r1(V / G) === h ? null : r1(V / G), DV], [3 * V - G, FV]]) }, hY2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], frage: 'hK' }), nachweis: [RG(`${3 * V} : ${G} = {{h}}`), PYR('hK-aus-V', { grund: 'quadrat', a, V }, 'h')] }); },
    () => { const [a, h] = wahl(QF);
      return aw(Z('In der Pyramide ist ein rechtwinkliges Dreieck gefärbt.', 'Gib die längste Seite dieses Dreiecks an.'), [opt('die Seitenhöhe h_s', true), opt('die Körperhöhe h_K', false, HF), opt('die halbe Grundkante', false, HF)], hY2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: [], dreieck: true }), nachweis: [FREI('Der rechte Winkel liegt zwischen h_K und der halben Grundkante. Gegenüber liegt die Seitenhöhe, sie ist die längste Seite.')] }); },
    () => { const [a, h] = wahl(QF);
      return aw(Z('In der Pyramide ist ein rechtwinkliges Dreieck gefärbt.', 'Gib an, wie lang seine Seite am Boden ist.'), [opt(`${a / 2} cm`, true), opt(`${a} cm`, false, GS), opt(`${2 * a} cm`, false, GS)], hY2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a'], dreieck: true }), nachweis: [WERT(`${a} : 2`)] }); },
    () => { const [a, h, hs] = wahl(QF);
      return TR(luecken(Z('Berechne die Seitenhöhe h_s der Pyramide.', `Die halbe Grundkante ist {{k}} cm lang.`, `h_s² = ${h}² + {{k2}}² = ${hs * hs}`, 'h_s = {{hs}} cm'),
        { k: lk(a / 2, [[a, GS], [2 * a, GS]]), k2: lk(a / 2, [[a, GS]]), hs: lk(hs, [[hs * hs, PW], [h + a / 2, KA]]) }, hY2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hs', dreieck: true }), nachweis: [RG(`${a} : 2 = {{k}}`, `${h}² + {{k2}}² = ${hs * hs}`, `√${hs * hs} = {{hs}}`), PYR('hs', { grund: 'quadrat', a, hK: h }, 'hs')] })); },
    () => { const a = zz(4, 12);
      return luecken(Z(`Die Grundfläche der Pyramide ist ein Quadrat mit G = ${a * a} cm².`, 'Ergänze die Länge der Grundkante.', `a · a = ${a * a}`, 'a = {{a}} cm'),
        { a: lk(a, [[(a * a) / 4, FV], [(a * a) / 2, PW]]) }, hY2F, { bild: pyrBild(quadrat(a), a, 'cm', { zeige: ['a'], frage: 'a' }), nachweis: [RG(`√${a * a} = {{a}}`)] }); },
  ]);
  const hY2G = H('G', 'Der Neigungswinkel liegt am Boden des Teildreiecks: tan α = h_K geteilt durch die Strecke am Boden. Rückwärts: Formel aufschreiben, einsetzen, umstellen.',
    ['a = 6 cm, h_K = 4 cm: tan α = 4 : 3. α ≈ 53,1°.', 'V = 50 cm³, a = 5 cm: h_K = 3 · 50 : 25 = 6 cm.'],
    'Zeichne das Teildreieck flach ins Heft. Schreibe h_K, die halbe Grundkante und h_s an die Seiten.');
  S(Y2, 'G', [
    () => { const a = wahl([4, 6, 8, 10, 12]), h = zz(4, 12); if (h === a / 2) return null;
      return zt(Z('Berechne den Neigungswinkel α der Seitenfläche.', 'Nutze tan α = h_K : (a : 2).', RUNDE), atanG(h / (a / 2)), [[atanG(h / a), GS], [atanG(a / 2 / h), KV]], hY2G,
        { einheit: '°', bild: pyrW(a, h, 'flaeche'), nachweis: [WERT(`tan⁻¹(${h} : (${a} : 2))`)] }); },
    () => { const a = zz(4, 10), h = zz(5, 12), V = r1((a * a * h) / 3);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und V = ${n2t(V)} cm³.`, 'Berechne die Körperhöhe h_K.', RUNDE), (3 * V) / (a * a), [[V / (a * a), DV], [(3 * V) / a, FV]], hY2G,
        { einheit: 'cm', nachweis: [PYR('hK-aus-V', { grund: 'quadrat', a, V })] }); },
    () => { const a = zz(4, 10), hs = dez(50, 130), M = r1(2 * a * hs);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und den Mantel M = ${n2t(M)} cm².`, 'Berechne die Seitenhöhe h_s.', RUNDE), M / (2 * a), [[M / (4 * a), DG], [M / a, ED]], hY2G,
        { einheit: 'cm', nachweis: [PYR('hs-aus-M', { grund: 'quadrat', a, M })] }); },
    () => { const h = wahl([6, 9, 12, 15]), a = zz(4, 11), V = (a * a * h) / 3;
      return zt(Z(`Eine quadratische Pyramide hat h_K = ${h} cm und V = ${V} cm³.`, 'Berechne die Grundkante a.', RUNDE), a, [[(3 * V) / h, PW], [Math.sqrt(V / h), DV]], hY2G,
        { einheit: 'cm', nachweis: [PYR('a-aus-V', { grund: 'quadrat', V, hK: h })] }); },
    () => { const [a, h, hs] = wahl(TRIPEL.filter((t) => t[0] <= 18)), k = kind(), f = r1(hyp(h, a));
      return TR(ur(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, `${k} rechnet: h_s = √(${h}² + ${a}²) ≈ ${n2t(f)} cm`, 'Beurteile die Rechnung.'), f, hs, GS, [[h + a / 2, KA]], hY2G,
        { term: `√(${h}² + (${a} : 2)²)`, einheit: 'cm', bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], dreieck: true }) })); },
    () => { const a = dez(40, 100), hs = r1(a / 2 + dez(10, 50));
      return zt(Z('Berechne die Körperhöhe h_K der Pyramide.', RUNDE), kat(hs, a / 2), [[hs > a ? kat(hs, a) : null, GS], [hyp(hs, a / 2), HF]], hY2G,
        { einheit: 'cm', bild: pyrBild(quadrat(a), kat(hs, a / 2), 'cm', { zeige: ['a', 'hK', 'hs'], frage: 'hK', dreieck: true, werte: { hs } }), nachweis: [PYR('hK', { grund: 'quadrat', a, hs })] }); },
  ]);
  const hY2M = H('M', 'Zur Seitenfläche gehört das Teildreieck mit der halben Grundkante, zur Seitenkante das Teildreieck mit der halben Diagonale d : 2 = a · √2 : 2.',
    'Entscheide zuerst, welches Teildreieck den gesuchten Winkel enthält. Skizziere es flach und beschrifte es.');
  S(Y2, 'M', [
    () => { const a = zz(4, 12), h = zz(5, 14);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, 'Berechne den Neigungswinkel β der Seitenkante gegen die Grundfläche.', RUNDE), atanG(h / ((a * W2) / 2)), [[atanG(h / (a / 2)), GS], [atanG((a * W2) / 2 / h), KV], [atanG(h / (a * W2)), GS]], hY2M,
        { einheit: '°', bild: pyrW(a, h, 'kante'), nachweis: [WERT(`tan⁻¹(${h} : (${a} · √2 : 2))`)] }); },
    () => { const a = zz(4, 12), hs = zz(Math.ceil(a / 2) + 2, a + 6);
      return zt(Z(`Die Seitenflächen einer quadratischen Pyramide sind gleichschenklige Dreiecke mit der Grundseite a = ${a} cm und der Höhe h_s = ${hs} cm.`, 'Berechne den Winkel an der Spitze einer Seitenfläche.', RUNDE), 2 * atanG(a / 2 / hs),
        [[atanG(a / 2 / hs), SS], [2 * atanG(a / hs), GS], [2 * atanG(hs / (a / 2)), KV]], hY2M, { einheit: '°', nachweis: [WERT(`2 · tan⁻¹(${a} : 2 : ${hs})`)] }); },
    () => { const a = zz(4, 12), al = wahl([50, 55, 60, 65, 70]);
      return zt(Z(`Eine quadratische Pyramide hat a = ${a} cm. Ihre Seitenflächen sind um α = ${al}° gegen die Grundfläche geneigt.`, 'Berechne das Volumen.', ENDE), (a * a * (a / 2) * tanG(al)) / 3,
        [[(a * a * a * tanG(al)) / 3, GS], [a * a * (a / 2) * tanG(al), DV], [(a * a * (a / 2)) / tanG(al) / 3, FU]], hY2M, { einheit: 'cm³', nachweis: [WERT(`${a}² · (${a} : 2 · tan ${al}°) : 3`)] }); },
    () => { const a = zz(3, 7), s = zz(a + 2, a + 9), h = kat(s, a);
      return lueckenT(Z(`Im Heft: Eine Pyramide hat ein regelmäßiges Sechseck mit a = ${a} cm als Grundfläche. Ihre Seitenkanten sind s = ${s} cm lang.`,
        'Skizziere das Teildreieck aus Körperhöhe, Seitenkante und der Strecke von der Mitte zur Ecke. Berechne die Körperhöhe und das Volumen.', ENDE, 'Kontrollwerte: h_K ≈ {{h}} cm, V ≈ {{V}} cm³'),
      { h: lr(h, [[kat(s, a / 2), GS], [hyp(s, a), HF]]), V: lr(0.5 * W3 * a * a * h, [[1.5 * W3 * a * a * h, DV], [0.5 * W3 * a * a * s, SV]]) }, hY2M,
      { nachweis: [WERT(`√(${s}² − ${a}²)`, 'h'), WERT(`6 · ${a} · (${a} · √3 : 2) : 2 · √(${s}² − ${a}²) : 3`, 'V')] }); },
    () => { const a = zz(4, 12), h = zz(5, 14);
      return zt(Z(`Eine quadratische Pyramide mit a = ${a} cm und h_K = ${h} cm wird längs einer Diagonale der Grundfläche durch die Spitze zerschnitten.`, 'Berechne den Flächeninhalt der Schnittfläche (Diagonalschnitt).', RUNDE), (a * W2 * h) / 2,
        [[(a * h) / 2, GS], [a * W2 * h, DH], [(a * W2 * hyp(h, a / 2)) / 2, SV]], hY2M, { einheit: 'cm²', nachweis: [WERT(`${a} · √2 · ${h} : 2`)] }); },
    () => { const [a, h, hs] = wahl(TRIPEL), O = a * a + 2 * a * hs;
      return zg(Z(`Eine quadratische Pyramide hat a = ${a} cm und den Oberflächeninhalt O = ${O} cm².`, 'Berechne zuerst die Seitenhöhe und dann die Körperhöhe h_K.'), h, [[hs, SF], [O > 2 * a * a ? r1(kat(O / (2 * a), a / 2)) : null, GV]], hY2M,
        { einheit: 'cm', nachweis: [WERT(`√(((${O} − ${a}²) : (2 · ${a}))² − (${a} : 2)²)`)] }); },
  ]);
  const hY2E = H('E', 'Verbinde mehrere Teildreiecke: Was du im ersten ausrechnest, ist im zweiten gegeben. Runde erst ganz am Ende.');
  S(Y2, 'E', [
    () => { const s = zz(8, 16), be = wahl([50, 55, 60, 65, 70]), h = s * sinG(be), a = W2 * s * cosG(be);
      return lueckenT(Z(`Im Heft: Bei einer quadratischen Pyramide sind die Seitenkanten s = ${s} cm lang und um β = ${be}° gegen die Grundfläche geneigt.`,
        'Skizziere die Pyramide mit dem Teildreieck. Berechne die Körperhöhe, die Grundkante und das Volumen.', ENDE, 'Kontrollwerte: h_K ≈ {{h}} cm, a ≈ {{a}} cm, V ≈ {{V}} cm³'),
      { h: lr(h, [[s * cosG(be), KV]]), a: lr(a, [[s * cosG(be), SS], [2 * s * cosG(be), GS]]), V: lr((a * a * h) / 3, [[a * a * h, DV]]) }, hY2E,
      { nachweis: [WERT(`${s} · sin ${be}°`, 'h'), WERT(`√2 · ${s} · cos ${be}°`, 'a'), WERT(`(√2 · ${s} · cos ${be}°)² · ${s} · sin ${be}° : 3`, 'V')] }); },
    () => { const a = zz(4, 12), s = zz(a + 1, a + 8);
      return zt(Z(`Eine quadratische Pyramide hat die Grundkante a = ${a} cm und die Seitenkante s = ${s} cm.`, 'Berechne den Neigungswinkel der Seitenflächen gegen die Grundfläche.', RUNDE), acosG(a / 2 / kat(s, a / 2)),
        [[acosG(a / 2 / s), SV], [acosG((a * W2) / 2 / s), SF], [90 - acosG(a / 2 / kat(s, a / 2)), KV]], hY2E, { einheit: '°', nachweis: [WERT(`cos⁻¹(${a} : 2 : √(${s}² − (${a} : 2)²))`)] }); },
    () => { const a = zz(4, 15);
      return zt(Z(`Bei einem Tetraeder sind alle sechs Kanten ${a} cm lang. Die Spitze liegt über dem Schwerpunkt der Grundfläche; er teilt jede Höhe des Dreiecks im Verhältnis 2 : 1.`, 'Berechne die Körperhöhe des Tetraeders.', RUNDE), a * Math.sqrt(2 / 3),
        [[(a * W3) / 2, SV], [kat(a, a / 2), GS], [Math.sqrt(a * a - ((a * W3) / 6) ** 2), FV]], hY2E, { einheit: 'cm', nachweis: [WERT(`√(${a}² − (2 : 3 · ${a} · √3 : 2)²)`)] }); },
    () => { const a = dez(30, 80), al = wahl([50, 55, 60, 65, 70]);
      return zt(Z(`Ein Turmdach hat die Form einer quadratischen Pyramide mit a = ${n2t(a)} m. Die Dachflächen sind um ${al}° gegen die Waagrechte geneigt.`, 'Berechne den Flächeninhalt der vier Dachflächen.', ENDE), (a * a) / cosG(al),
        [[a * a * tanG(al), KV], [a * a + (a * a) / cosG(al), SF], [(a * a) / (2 * cosG(al)), DG]], hY2E, { einheit: 'm²', nachweis: [WERT(`2 · ${n2t(a)} · (${n2t(a)} : 2 : cos ${al}°)`)] }); },
    () => { const liste = mische([['Die Seitenkante ist flacher geneigt als die Seitenfläche.', true], ['Bei gleicher Grundkante gilt: Je größer die Körperhöhe, desto größer der Neigungswinkel der Seitenfläche.', true],
        ['Ist die Körperhöhe so lang wie die halbe Grundkante, dann sind die Seitenflächen um 45° geneigt.', true], ['Die Seitenkante ist steiler geneigt als die Seitenfläche.', false, GS],
        ['Verdoppelt man die Körperhöhe, dann verdoppelt sich der Neigungswinkel der Seitenfläche.', false, FV], ['Ist die Körperhöhe so lang wie die Grundkante, dann sind die Seitenflächen um 45° geneigt.', false, GS]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1]) || liste.filter((x) => /Seitenkante ist/.test(x[0])).length > 1) return null;
      return aussagen(Z('Prüfe die Aussagen über gerade quadratische Pyramiden.', AUFTRAG_AUSSAGEN(liste)), liste, hY2E, {}); },
    () => { const [a, b] = wahl([[12, 8], [10, 6], [16, 10], [14, 8], [9, 6]]), h = zz(6, 14);
      return zt(Z(`Eine Pyramide hat ein Rechteck mit a = ${a} cm und b = ${b} cm als Grundfläche und die Körperhöhe h_K = ${h} cm. Ihre Seitenflächen sind verschieden steil.`, 'Berechne den Neigungswinkel der steileren Seitenflächen.', RUNDE), atanG(h / (b / 2)),
        [[atanG(h / (a / 2)), SF], [atanG(h / b), GS], [atanG(b / 2 / h), KV]], hY2E, { einheit: '°', bild: pyrBild(rechteckG(a, b), h, 'cm', { zeige: ['a', 'b', 'hK'] }), nachweis: [WERT(`tan⁻¹(${h} : (${b} : 2))`)] }); },
  ]);
}
