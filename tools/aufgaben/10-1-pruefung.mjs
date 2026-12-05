// Aufgaben zu 10.1.7 „Prüfungsaufgaben Trigonometrie“ (P1) nach ADR 0086, nach dem Vorbild der Abschlussprüfung (Haupttermin 2023).
// F und G: kurze Sachaufgaben mit Bild in einem oder zwei Schritten (wie Teil A1). M: die ganze Prüfung (ADR 0093): mehrteilige Aufgaben
// mit Lücken, die rechtwinklige Teildreiecke verbinden (wie Teil A2 und B, auch das regelmäßige Sechseck und die Seilbahn). E: schwerer als
// die Prüfung: Turm aus zwei Standpunkten, Fehlersuche, Begründen, Formeln ohne gerundete Werte. Auf M und E je eine Heftaufgabe.

import { S, H, Z, wahl, kind, luecken, opt, n2t, aw, figur, RECHT, rd,
  sinG, cosG, tanG, atanG, runde,
  KV, BU, FU, HF, ZR, HV, HS, SS, SF, RUNDE, ENDE, GRAD_F, GRAD_G, GRAD_M, TR, OHNE, TOL, zr, zrm, lr,
  RU, MASS, WMASS, FREI, g, st, WI, ur } from './10-1-gemeinsam.mjs';

const P1 = '10.1.7-P1';
// Rechtwinkliges Dreieck ABC, rechter Winkel bei C, Winkel bei A; ohne Seitennamen (Sachbild).
const sach = (an, ge, o = {}) => rd(an, ge, { seiten: false, ...o });
const FM = (a, b, name, wert, e) => [a, b, `${name} = ${n2t(wert)} ${e}`, {}];
const FQ = (a, b, t) => [a, b, t, { frage: true }];

export function pruefung10() {
  const hP1F = H('F', 'Suche das rechtwinklige Dreieck. Bestimme die Seiten zum Winkel: Ankathete, Gegenkathete, Hypotenuse. Wähle dann sin, cos oder tan.',
    ['Eine Leiter ist 4 m lang und steht im Winkel 30° zum Boden. h = 4 · sin 30° = 2. Die Leiter reicht 2 m hoch.',
      'Eine Leiter ist 6 m lang und steht im Winkel 30° zum Boden. h = 6 · sin 30° = 3. Die Leiter reicht 3 m hoch.'],
    'Markiere den rechten Winkel und den bekannten Winkel.');
  S(P1, 'F', [
    () => { const l = wahl([4, 5, 6, 7]), al = wahl([60, 65, 70, 75]), h = l * sinG(al);
      return zr(Z(`Eine Leiter ist ${l} m lang.`, `Sie steht im Winkel ${g(al)} zum Boden.`, 'Berechne die Höhe h an der Wand.', `Rechne: h = ${l} · sin ${g(al)}`, RUNDE), h, [[l * cosG(al), KV], [l / sinG(al), FU]], hP1F,
        { einheit: 'm', bild: sach(l * cosG(al), h, { hyp: l, geg: 'h', wp: al, e: 'm' }), nachweis: [RU(`${l} · sin ${g(al)}`), MASS('C', 'B')] }); },
    () => { const h = wahl([1, 1.2, 1.5]), l = wahl([6, 8, 10, 12]), al = atanG(h / l);
      return zr(Z(`Eine Rampe ist ${n2t(h)} m hoch.`, `Am Boden ist sie ${l} m lang.`, 'Berechne den Winkel α der Rampe.', `Rechne: α = tan⁻¹(${n2t(h)} : ${l})`, RUNDE), al, [[atanG(l / h), BU]], hP1F,
        { einheit: '°', bild: sach(l, h, { ank: l, geg: h, wp: 'α', e: 'm' }), nachweis: [RU(`tan⁻¹(${n2t(h)} : ${l})`), WMASS('A', 'B', 'C')] }); },
    () => { const s = wahl([12, 15, 18, 20]), al = wahl([30, 35, 40, 50]), h = s * tanG(al);
      return zr(Z(`Ein Baum wirft einen ${s} m langen Schatten.`, `Die Sonne steht ${g(al)} hoch.`, 'Berechne die Höhe h des Baums.', `Rechne: h = ${s} · tan ${g(al)}`, RUNDE), h, [[s * sinG(al), KV], [s / tanG(al), FU]], hP1F,
        { einheit: 'm', bild: sach(s, h, { ank: s, geg: 'h', wp: al, e: 'm' }), nachweis: [RU(`${s} · tan ${g(al)}`), MASS('C', 'B')] }); },
    () => { const l = wahl([40, 50, 60, 80]), al = wahl([35, 40, 50, 55]), d = l * cosG(al);
      return zr(Z(`Die Schnur eines Drachens ist ${l} m lang.`, `Sie bildet mit dem Boden den Winkel ${g(al)}.`, 'Berechne den Abstand d am Boden.', `Rechne: d = ${l} · cos ${g(al)}`, RUNDE), d, [[l * sinG(al), KV], [l / cosG(al), FU]], hP1F,
        { einheit: 'm', bild: sach(d, l * sinG(al), { hyp: l, ank: 'd', wp: al, e: 'm' }), nachweis: [RU(`${l} · cos ${g(al)}`), MASS('A', 'C')] }); },
    () => { const s = wahl([200, 300, 400, 500]), al = wahl([4, 5, 6, 8]), h = s * sinG(al);
      return zr(Z(`Eine Straße ist ${s} m lang.`, `Sie steigt im Winkel ${g(al)} an.`, 'Berechne die Höhe h am Ende der Straße.', RUNDE), h, [[s * tanG(al), HS], [s * cosG(al), KV]], hP1F,
        { einheit: 'm', bild: sach(s * cosG(al), h, { hyp: s, geg: 'h', wp: al, e: 'm' }), nachweis: [RU(`${s} · sin ${g(al)}`), MASS('C', 'B')] }); },
    () => { const l = wahl([4, 5, 6]), al = wahl([60, 65, 70]);
      return OHNE(aw(Z(`Eine Leiter ist ${l} m lang.`, `Sie steht im Winkel ${g(al)} zum Boden.`, 'Kreuze die richtige Rechnung für die Höhe h an.'),
        [opt(`h = ${l} · sin ${g(al)}`, true), opt(`h = ${l} · cos ${g(al)}`, false, KV), opt(`h = ${l} : sin ${g(al)}`, false, FU), opt(`h = ${l} · tan ${g(al)}`, false, HS)], hP1F,
        { bild: sach(l * cosG(al), l * sinG(al), { hyp: l, geg: 'h', wp: al, e: 'm' }), nachweis: [FREI('h ist die Gegenkathete, die Leiter die Hypotenuse')] })); },
  ]);

  const hP1G = H('G', 'Zeichne das rechtwinklige Dreieck heraus. Schreibe Gegebenes und Gesuchtes daran. Rechne Schritt für Schritt und runde erst am Ende.',
    ['Eine Leiter ist 5 m lang. Ihr Fuß steht 3 m von der Wand. α = cos⁻¹(3 : 5) ≈ 53,1°. h = √(5² − 3²) = 4. Sie reicht 4 m hoch.'],
    'Schreibe zuerst auf, welche Seiten und Winkel bekannt sind.');
  S(P1, 'G', [
    () => { const l = wahl([4, 5, 6, 7]), d = wahl([1, 1.2, 1.5, 1.8]), al = Math.acos(d / l) * 180 / Math.PI, h = Math.sqrt(l * l - d * d);
      return TOL(luecken(Z(`Eine Leiter ist ${l} m lang.`, `Ihr Fuß steht ${n2t(d)} m von der Wand entfernt.`, 'Berechne den Winkel α zum Boden und die Höhe h an der Wand.', ENDE, 'α ≈ {{al}}°', 'h ≈ {{h}} m'),
        { al: lr(al, [[90 - al, KV]]), h: lr(h, [[l - d, null], [l * sinG(runde(al, 0)), ZR]]) }, hP1G,
        { bild: sach(d, h, { hyp: l, ank: d, geg: 'h', wp: 'α', e: 'm' }), nachweis: [RU(`cos⁻¹(${n2t(d)} : ${l})`, 'al'), RU(`√(${l}² − ${n2t(d)}²)`, 'h'), MASS('C', 'B', 'h'), WMASS('A', 'B', 'C', 'al')] }), ['al', 'h']); },
    () => { const d = wahl([30, 40, 50, 60]), al = wahl(GRAD_G.filter((x) => x > 30)), a = 1.6, H0 = a + d * tanG(al);
      return zrm(Z(`Ein Turm wird aus ${d} m Entfernung angepeilt.`, `Der Winkel zur Turmspitze ist ${g(al)}.`, 'Das Messgerät steht 1,6 m über dem Boden.', 'Berechne die Höhe des Turms.', ENDE), H0, [[d * tanG(al), SS], [a + d * sinG(al), KV]], hP1G,
        { einheit: 'm', bild: sach(d, d * tanG(al), { ank: d, geg: '?', wp: al, e: 'm' }), nachweis: [RU(`1,6 + ${d} · tan ${g(al)}`)] }); },
    () => { const a = wahl([12, 15, 18, 20]), b = wahl([7, 8, 9, 10]), al = atanG(b / a), d = Math.hypot(a, b);
      return TOL(luecken(Z(`Ein rechteckiger Garten ist ${a} m lang und ${b} m breit.`, 'Ein Weg führt diagonal hindurch.', 'Berechne den Winkel α zwischen Weg und langer Seite und die Länge des Wegs.', ENDE, 'α ≈ {{al}}°', 'Weg ≈ {{d}} m'),
        { al: lr(al, [[atanG(a / b), BU]]), d: lr(d, [[a + b, null], [a / sinG(al), HF]]) }, hP1G,
        { bild: figur({ punkte: { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }]], masse: [FM('A', 'B', 'a', a, 'm'), FM('B', 'C', 'b', b, 'm')], winkel: [RECHT('B', 'A', 'C'), WI('A', 'B', 'C', 'α')] }),
          nachweis: [RU(`tan⁻¹(${b} : ${a})`, 'al'), RU(`√(${a}² + ${b}²)`, 'd'), WMASS('A', 'B', 'C', 'al'), MASS('A', 'C', 'd')] }), ['al', 'd']); },
    () => { const s = wahl([2, 2.5, 3, 4]), al = wahl([8, 10, 12, 15]), h = s * 1000 * sinG(al);
      return zr(Z(`Ein Flugzeug steigt im Winkel ${g(al)}.`, `Es fliegt dabei ${n2t(s)} km weit.`, 'Berechne die Höhe in Metern.', RUNDE), h, [[s * sinG(al), SF], [s * 1000 * tanG(al), HS]], hP1G,
        { einheit: 'm', bild: sach(s * cosG(al), s * sinG(al), { hyp: s, geg: 'h', wp: al, e: 'km' }), nachweis: [RU(`${n2t(s)} · 1000 · sin ${g(al)}`)] }); },
    () => { const b = wahl([8, 10, 12]), al = wahl(GRAD_G.filter((x) => x < 50)), h = (b / 2) * tanG(al), A = b * h / 2;
      return zrm(Z(`Ein Giebel ist ein gleichschenkliges Dreieck mit der Grundseite ${b} m.`, `Die Dachschrägen sind um ${g(al)} geneigt.`, 'Berechne den Flächeninhalt des Giebels.', ENDE), A, [[b * h, HV], [b * b * tanG(al) / 2, HV]], hP1G,
        { einheit: 'm²', bild: figur({ punkte: { A: [0, 0], B: [b, 0], C: [b / 2, h], D: [b / 2, 0] }, linien: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D', { stil: 'hilfs' }]], masse: [FM('A', 'B', 'g', b, 'm')], winkel: [RECHT('D', 'B', 'C'), WI('A', 'B', 'C', al)], ohneName: ['D'] }),
          nachweis: [RU(`${b} · ${b / 2} · tan ${g(al)} : 2`)] }); },
    () => { const kk = kind(), s = wahl([12, 15, 20]), al = wahl([35, 40, 50]), falsch = s / tanG(al), richtig = s * tanG(al);
      return TR(ur(Z(`Ein Mast wirft einen ${s} m langen Schatten bei ${g(al)} Sonnenhöhe.`, `${kk} rechnet: h = ${s} : tan ${g(al)} ≈ ${n2t(runde(falsch, 1))}`, 'Beurteile.'), runde(falsch, 1), runde(richtig, 1), FU,
        [[s * sinG(al), KV]], hP1G, { term: `${s} · tan ${g(al)}`, einheit: 'm', bild: sach(s, richtig, { ank: s, geg: 'h', wp: al, e: 'm' }) })); },
  ]);

  const hP1M = H('M', 'Lies die ganze Aufgabe und markiere Gegebenes und Gesuchtes. Zerlege die Figur in rechtwinklige Dreiecke. Rechne mit ungerundeten Zwischenergebnissen und runde erst am Ende.',
    'Schreibe zuerst eine Gleichung mit Buchstaben, setze dann die Zahlen ein.');
  S(P1, 'M', [
    () => { const ab = wahl([6, 7, 8]), al = wahl(GRAD_M.filter((x) => x > 30 && x < 50)), be = wahl([25, 30, 35]), ac = ab / cosG(al), bc = ab * tanG(al), cd = ac * tanG(be), A = ab * bc / 2 + ac * cd / 2;
      const E = { A: [0, 0], B: [ab, 0], C: [ab, bc] }, u = [ab / ac, bc / ac], D = [E.C[0] - u[1] * cd, E.C[1] + u[0] * cd];
      return TOL(luecken(Z(`Die Diagonale ${st('AC')} teilt das Viereck ABCD in zwei rechtwinklige Dreiecke.`, 'Die rechten Winkel liegen bei B und bei C.', `Gegeben sind ${st('AB')} = ${ab} cm, ∢BAC = ${g(al)} und ∢CAD = ${g(be)}.`, 'Berechne die Strecken und den Flächeninhalt des Vierecks.', ENDE, `${st('AC')} ≈ {{ac}} cm`, `${st('CD')} ≈ {{cd}} cm`, 'A ≈ {{A}} cm²'),
        { ac: lr(ac, [[ab * cosG(al), FU]]), cd: lr(cd, [[ac * sinG(be), KV], [runde(ac, 0) * tanG(be), ZR]]), A: lr(A, [[ab * bc + ac * cd, HV]]) }, hP1M,
        { bild: figur({ punkte: { ...E, D }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { stil: 'hilfs' }]], masse: [[`A`, 'B', `${ab} cm`, {}]], winkel: [RECHT('B', 'C', 'A'), RECHT('C', 'A', 'D'), WI('A', 'B', 'C', al), WI('A', 'C', 'D', be)] }),
          nachweis: [RU(`${ab} : cos ${g(al)}`, 'ac'), RU(`${ab} : cos ${g(al)} · tan ${g(be)}`, 'cd'), MASS('A', 'C', 'ac'), MASS('C', 'D', 'cd')] }), ['ac', 'cd', 'A']); },
    () => { const ab = wahl([40, 50, 60, 80]), be = wahl([52, 58, 63, 67]), w = ab * tanG(be), bc = ab / cosG(be);
      return TOL(luecken(Z(`Im Heft: Um die Breite eines Flusses zu messen, steckt man am Ufer die Strecke ${st('AB')} = ${ab} m ab.`, `Ein Baum C am anderen Ufer liegt genau gegenüber von A. Von B aus sieht man ihn unter dem Winkel ${g(be)} zu ${st('AB')}.`, 'Skizziere die Lage und berechne die Breite des Flusses und den Abstand von B zum Baum.', ENDE, `Kontrollwerte: Breite ≈ {{w}} m, ${st('BC')} ≈ {{bc}} m`),
        { w: lr(w, [[ab * sinG(be), KV], [ab / tanG(be), BU]]), bc: lr(bc, [[ab * cosG(be), FU]]) }, hP1M,
        { nachweis: [RU(`${ab} · tan ${g(be)}`, 'w'), RU(`${ab} : cos ${g(be)}`, 'bc')] }), ['w', 'bc']); },
    () => { const a = wahl([14, 16, 18]), d = wahl([5, 6, 7]), al = wahl([55, 60, 65]), be = wahl([45, 50]), h = d * sinG(al), x1 = d * cosG(al), x2 = h / tanG(be), c = a - x1 - x2, A = (a + c) / 2 * h;
      if (c < 3) return null;
      return TOL(luecken(Z(`Ein Grundstück hat die Form eines Trapezes ABCD mit ${st('AB')} = ${a} m und ${st('AD')} = ${d} m.`, `Die Winkel an der Grundseite sind α = ${g(al)} und β = ${g(be)}.`, 'Berechne die Höhe, die Seite c und den Flächeninhalt.', ENDE, 'h ≈ {{h}} m', 'c ≈ {{c}} m', 'A ≈ {{A}} m²'),
        { h: lr(h, [[d * cosG(al), KV]]), c: lr(c, [[a - x1, SS], [a - 2 * x1, null]]), A: lr(A, [[a * h, SF], [(a + c) * h, HV]]) }, hP1M,
        { bild: figur({ punkte: { A: [0, 0], B: [a, 0], C: [a - x2, h], D: [x1, h] }, linien: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], masse: [[`A`, 'B', `${a} m`, {}], ['A', 'D', `${d} m`, {}]], winkel: [WI('A', 'B', 'D', al), WI('B', 'C', 'A', be)] }),
          nachweis: [RU(`${d} · sin ${g(al)}`, 'h'), RU(`${a} − ${d} · cos ${g(al)} − ${d} · sin ${g(al)} : tan ${g(be)}`, 'c'), MASS('C', 'D', 'c')] }), ['h', 'c', 'A']); },
    () => { const b = wahl([7, 8, 9]), c = wahl([10, 11, 12]), al = wahl(GRAD_M.filter((x) => x > 35)), A = 0.5 * b * c * sinG(al), h = b * sinG(al);
      return TOL(luecken(Z(`Ein dreieckiges Beet hat zwei Seiten von ${b} m und ${c} m.`, `Sie schließen den Winkel ${g(al)} ein.`, `Berechne die Höhe auf die ${c} m lange Seite und den Flächeninhalt.`, ENDE, 'h ≈ {{h}} m', 'A ≈ {{A}} m²'),
        { h: lr(h, [[b * cosG(al), KV]]), A: lr(A, [[b * c / 2, HS], [b * c * sinG(al), HV]]) }, hP1M,
        { nachweis: [RU(`${b} · sin ${g(al)}`, 'h'), RU(`0,5 · ${b} · ${c} · sin ${g(al)}`, 'A')] }), ['h', 'A']); },
    () => { const r = wahl([4, 5, 6, 8]), s = 2 * r * sinG(30), A = 6 * 0.5 * r * r * sinG(60);
      return TOL(luecken(Z(`Ein Beet hat die Form eines regelmäßigen Sechsecks mit dem Umkreisradius ${r} m.`, 'Berechne den Flächeninhalt und den Umfang des Beets.', ENDE, 'A ≈ {{A}} m²', 'u ≈ {{u}} m'),
        { A: lr(A, [[6 * r * r, HS], [6 * r * r * sinG(60), HV]]), u: lr(6 * s, [[6 * r * 2, HV]]) }, hP1M,
        { nachweis: [RU(`6 · 0,5 · ${r} · ${r} · sin 60°`, 'A'), RU(`6 · 2 · ${r} · sin 30°`, 'u')] }), ['A', 'u']); },
    () => { const d = wahl([800, 1000, 1200, 1500]), hu = wahl([300, 350, 400, 450]), al = atanG(hu / d), s = Math.hypot(d, hu), p = hu / d * 100;
      return TOL(luecken(Z(`Eine Seilbahn überwindet ${hu} m Höhenunterschied auf ${d} m waagrechter Entfernung.`, 'Berechne den Steigungswinkel, die Länge des Seils und die Steigung in Prozent.', ENDE, 'α ≈ {{al}}°', 's ≈ {{s}} m', 'Steigung ≈ {{p}} %'),
        { al: lr(al, [[atanG(d / hu), BU]]), s: lr(s, [[d + hu, null]]), p: lr(p, [[al, SF], [hu / s * 100, HF]]) }, hP1M,
        { bild: sach(d, hu, { ank: d, geg: hu, hyp: 's', wp: 'α', e: 'm' }), nachweis: [RU(`tan⁻¹(${hu} : ${d})`, 'al'), RU(`√(${d}² + ${hu}²)`, 's'), RU(`${hu} : ${d} · 100`, 'p'), WMASS('A', 'B', 'C', 'al')] }), ['al', 's', 'p']); },
  ]);

  const hP1E = H('E', 'Plane den Lösungsweg: Skizze, rechtwinklige Teildreiecke, Gleichungen mit Buchstaben, dann Zahlen. Bei zwei Unbekannten verbinde zwei Dreiecke über eine gemeinsame Seite. Runde erst am Ende.');
  S(P1, 'E', [
    () => { const d = wahl([30, 40, 50]), al = wahl([25, 28, 32]), be = wahl([42, 48, 55]), h = d / (1 / tanG(al) - 1 / tanG(be));
      return zrm(Z(`Von einem Punkt P sieht man die Spitze eines Turms unter ${g(al)}.`, `Geht man ${d} m auf den Turm zu, sieht man sie unter ${g(be)}.`, 'Berechne die Höhe des Turms (Augenhöhe vernachlässigt).', ENDE), h, [[d * tanG(al), SS], [d * tanG(be), SS], [d * (tanG(be) - tanG(al)), FU]], hP1E,
        { einheit: 'm', nachweis: [RU(`${d} : (1 : tan ${g(al)} − 1 : tan ${g(be)})`)] }); },
    () => { const b = wahl([60, 70, 80]), c = wahl([45, 50, 55]), al = wahl([52, 58, 64, 72]), A = 0.5 * b * c * sinG(al), h = c * sinG(al), bd = Math.hypot(b - c * cosG(al), h);
      return TOL(luecken(Z(`Im Heft: Ein Grundstück ABD hat die Seiten ${st('AB')} = ${b} m und ${st('AD')} = ${c} m.`, `Der Winkel bei A ist α = ${g(al)}.`, `Skizziere das Dreieck mit der Höhe von D auf ${st('AB')}.`, `Berechne die Höhe, den Flächeninhalt und die Länge von ${st('BD')}.`, ENDE, `Kontrollwerte: h ≈ {{h}} m, A ≈ {{A}} m², ${st('BD')} ≈ {{bd}} m`),
        { h: lr(h, [[c * cosG(al), KV]]), A: lr(A, [[b * c / 2, HS]]), bd: lr(bd, [[Math.hypot(b, c), null], [b - c, null]]) }, hP1E,
        { nachweis: [RU(`${c} · sin ${g(al)}`, 'h'), RU(`0,5 · ${b} · ${c} · sin ${g(al)}`, 'A'), RU(`√((${b} − ${c} · cos ${g(al)})² + (${c} · sin ${g(al)})²)`, 'bd')] }), ['h', 'A', 'bd']); },
    () => OHNE(aw(Z('Begründe für einen spitzen Winkel α im rechtwinkligen Dreieck: tan α = sin α : cos α.'),
      [opt('sin α : cos α = (Gegenkathete : Hypotenuse) : (Ankathete : Hypotenuse). Die Hypotenuse kürzt sich, es bleibt Gegenkathete : Ankathete, also tan α.', true),
        opt('Weil sin α und cos α zusammen 1 ergeben.', false, null), opt('Das gilt nur für α = 45°.', false, null), opt('Man multipliziert: sin α · cos α = (Gegenkathete · Ankathete) : Hypotenuse². Das ist dasselbe wie tan α, nur anders geschrieben.', false, BU)], hP1E,
      { nachweis: [FREI('Hypotenuse kürzt sich')] })),
    () => { const kk = kind(), p = wahl([20, 50, 80]), falsch = p * 0.9, richtig = atanG(p / 100);
      return TR(ur(Z(`${kk} behauptet: Eine Steigung von ${p} % bedeutet einen Steigungswinkel von ${g(falsch)}.`, 'Beurteile.'), falsch, runde(richtig, 1), SF,
        [[90 - richtig, KV]], hP1E, { term: `tan⁻¹(${p} : 100)`, einheit: '°' })); },
    () => { const kk = kind(), ab = wahl([7, 8, 9]), al = wahl([38, 42, 48]), be = wahl([26, 32]), ac = ab / cosG(al), cd = ac * tanG(be), falsch = runde(ac, 0) * tanG(be);
      if (Math.abs(runde(cd, 1) - runde(falsch, 1)) < 0.3) return null;
      return TR(ur(Z(`In einer Figur aus zwei rechtwinkligen Dreiecken gilt ${st('AC')} = ${ab} : cos ${g(al)} und ${st('CD')} = ${st('AC')} · tan ${g(be)}.`, `${kk} rundet ${st('AC')} auf ${runde(ac, 0)} cm und erhält ${st('CD')} ≈ ${n2t(runde(falsch, 1))} cm.`, 'Beurteile.'), runde(falsch, 1), runde(cd, 1), ZR,
        [[ac * sinG(be), KV]], hP1E, { term: `${ab} : cos ${g(al)} · tan ${g(be)}`, einheit: 'cm' })); },
    () => OHNE(aw(Z('Ein regelmäßiges Sechseck hat die Seitenlänge e.', 'Bestimme seinen Flächeninhalt ohne gerundete Werte.'),
      [opt('A = 3⁄2 · √3 · e²', true), opt('A = 3 · √3 · e²', false, HV), opt('A = 3⁄4 · √3 · e²', false, null), opt('A = 6 · e²', false, null)], hP1E,
      { nachweis: [FREI('Das Sechseck besteht aus sechs gleichseitigen Dreiecken mit der Seite e und der Höhe e · sin 60° = √3⁄2 · e. A = 6 · 1⁄2 · e · √3⁄2 · e = 3⁄2 · √3 · e².')] })),
  ]);
}
void GRAD_F; void HF; void SS; void SF;
