// Aufgaben zum Abstecher 8.6.X1 „Zusammengesetzte Körper“ (Lernziel K1) nach ADR 0015 und ADR 0076.
// Die Körper bestehen aus Quader und Dreiecksprisma (Haus, Burgturm, Rampe) oder aus zwei Quadern (L- und T-Form).
// F und G zeigen die Zerlegung mit einer Trennlinie im Bild, ab M zerlegen die Kinder selbst. E rechnet mit Aussparung und Loch.
// Zur Oberfläche gehören nur die Flächen außen: Die Klebefläche zählt nicht mit.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, suche, Z, opt, auswahl, luecken, tabelle, L, H, lk, kind, FREI, URTEIL, T, EW, LF, flaeche, volumen, BN,
  FORM, PR, K, trapezRecht, mZeilen, oZeilen, vZeilen, PN, q2, q3, TL, TF, TV3, GV, DH, VO, UF, SV, FV, KL } from './8-6-prismen.mjs';

const K1 = '8.6.X1-K1';
const f2 = (x, e = 'cm') => Math.round(x * LF[e] ** 2), f3 = (x, e = 'cm') => Math.round(x * LF[e] ** 3);
// Bild mit Trennlinie zwischen den Teilen.
const KZ = (P, o = {}) => K(P, { ...o, extra: { hoehen: [...(o.masse === 'ohne' ? [] : P.F.hoehen).map((x) => ({ von: x.von, bis: x.bis, t: TL(x.l, P.e), seite: x.seite })), ...P.F.schnitt.map(([von, bis]) => ({ von, bis }))] } });
const HAUS = [[6, 4, 5], [8, 3, 5]];
const haus = (e = 'cm', bMax = 5) => { const [a, hd, s] = wahl(HAUS); return FORM.haus(a, zz(2, bMax), hd, s, e); };
// Teile vom Haus: Quader V1, Dach mit Grundfläche g und Volumen V2.
const teile = (P) => { const { a, b, hd } = P.F.p, h = P.hK, g = (a * hd) / 2; return { a, b, hd, h, g, v1: a * b * h, v2: g * h }; };
const hausV = (P) => { const { a, b, hd, h, g, v1, v2 } = teile(P), e = P.e; return [`${TL(a, e)} · ${TL(b, e)} · ${TL(h, e)} = ${TV3(v1, e)}`, `${TL(a, e)} · ${TL(hd, e)} : 2 = ${TF(g, e)}`, `${TF(g, e)} · ${TL(h, e)} = ${TV3(v2, e)}`, `${TV3(v1, e)} + ${TV3(v2, e)} = ${TV3(v1 + v2, e)}`]; };
const hZer = (n) => H(n, 'Zerlege den Körper in einen Quader und ein Prisma. Addiere die zwei Volumen.', 'Quader 6 cm · 3 cm · 5 cm = 90 cm³. Prisma: 6 cm · 4 cm : 2 = 12 cm², 12 cm² · 5 cm = 60 cm³. Zusammen 150 cm³.', 'Rechne zuerst das Volumen vom Quader aus.');
const hKleb = (n) => H(n, 'Zur Oberfläche gehören nur die Flächen außen. Die Klebefläche liegt innen.', 'Der ganze Körper ist ein Prisma: O = 2 · G + M.', 'Addiere alle Seiten der Fläche vorn zum Umfang u.');

export function zusammengesetzt8() {
  sechs(K1, 'F', [
    () => { const P = PR(haus(), zz(3, 9)), { a, b, hd, h, g, v1, v2 } = teile(P);
      return luecken(Z('Das Haus ist in einen Quader und ein Prisma zerlegt.', 'Ergänze die Zahlen.', `Quader: ${a} cm · ${b} cm · ${h} cm = {{q}} cm³`, `Dreieck vom Dach: ${a} cm · ${hd} cm : 2 = {{g}} cm²`, `Dach: {{g2}} cm² · ${h} cm = {{d}} cm³`, 'Ganzes Haus: {{v}} cm³'),
        { q: lk(v1, [[a * b, SV], [2 * (a * b + a * h + b * h), VO]]), g: lk(g, [[2 * g, DH]]), g2: lk(g), d: lk(v2, [[2 * v2, DH]]), v: lk(v1 + v2, [[v1, SV], [v1 + 2 * v2, DH]]) }, hZer('F'), { bild: KZ(P), nachweis: [...hausV(P), BN('volumen', TV3(v1 + v2, 'cm'))] }); },
    () => { const a = zz(5, 8), c = zz(3, 5), a2 = zz(1, a - 3), c1 = zz(1, c - 1), P = PR(FORM.lform(a, c, a2, c1), zz(2, 6)), h = P.hK, v1 = a * c1 * h, v2 = a2 * (c - c1) * h;
      return luecken(Z('Der Körper ist in zwei Quader zerlegt.', 'Ergänze die Zahlen.', `Quader unten: ${a} cm · ${c1} cm · ${h} cm = {{u}} cm³`, `Höhe vom Quader oben: ${c} cm − ${c1} cm = {{x}} cm`, `Quader oben: ${a2} cm · {{x2}} cm · ${h} cm = {{o}} cm³`, 'Ganzer Körper: {{v}} cm³'),
        { u: lk(v1, [[a * c1, SV]]), x: lk(c - c1, [[c, SV]]), x2: lk(c - c1), o: lk(v2, [[a2 * c * h, SV]]), v: lk(v1 + v2, [[v1 + a2 * c * h, SV], [a * c * h, FV]]) },
        H('F', 'Rechne jeden Quader für sich aus: Länge mal Breite mal Höhe.', 'Quader unten 6 cm · 1 cm · 2 cm = 12 cm³. Quader oben 2 cm · 3 cm · 2 cm = 12 cm³. Zusammen 24 cm³.', 'Rechne zuerst den Quader unten aus.'),
        { bild: KZ(P), nachweis: [`${a} cm · ${c1} cm · ${h} cm = ${v1} cm³`, `${c} cm − ${c1} cm = ${c - c1} cm`, `${a2} cm · ${c - c1} cm · ${h} cm = ${v2} cm³`, `${v1} cm³ + ${v2} cm³ = ${v1 + v2} cm³`, BN('volumen', `${v1 + v2} cm³`)] }); },
    () => { const P = PR(haus('dm'), zz(3, 8)), { v1, v2 } = teile(P);
      return volumen(Z('Ein Turm der Burg besteht aus einem Quader und einem Dach.', `Der Quader hat ${v1} dm³ Volumen.`, `Das Dach hat ${v2} dm³ Volumen.`, 'Berechne das Volumen von dem ganzen Turm.'), f3(v1 + v2, 'dm'), 'dm³', [[f3(v1 - v2, 'dm'), FV], [f3(v1, 'dm'), SV]],
        H('F', 'Der Turm besteht aus zwei Teilen. Addiere ihre Volumen.', '90 dm³ und 60 dm³ sind zusammen 150 dm³.', 'Schreibe die zwei Volumen untereinander und addiere.'), { bild: KZ(P), nachweis: [`${v1} dm³ + ${v2} dm³ = ${v1 + v2} dm³`, BN('volumen', `${v1 + v2} dm³`)] }); },
    () => { const P = PR(haus(), zz(3, 9)), { a, h } = teile(P);
      return flaeche(Z('Ein Quader und ein Prisma werden zusammengeklebt.', 'Die gestrichelte Linie zeigt die Klebefläche von vorn.', `Die Klebefläche ist ein Rechteck: ${a} cm lang und ${h} cm breit.`, 'Berechne den Flächeninhalt von der Klebefläche.'), f2(a * h), 'cm²', [[(2 * (a + h)) * 100, UF], [(a + h) * 100, UF]],
        H('F', 'Die Klebefläche ist ein Rechteck. Rechne Länge mal Breite.', 'Ein Rechteck mit 6 cm und 5 cm: 6 cm · 5 cm = 30 cm².', 'Nimm die zwei Längen aus dem Text mal.'), { bild: KZ(P), nachweis: [`${a} cm · ${h} cm = ${a * h} cm²`] }); },
    () => { const P = PR(haus(), zz(3, 9)), { a, b, h } = teile(P), s = P.F.p.s, G = P.G / 100, o = P.O / 100;
      return tabelle(Z('Das Haus wird außen ganz mit Papier beklebt.', `Die Fläche vorn ist ${G} cm² groß.`, 'Die Fläche hinten ist genauso groß.', 'Fülle die Tabelle aus.'), ['Fläche', 'Rechnung', 'Flächeninhalt in cm²'],
        [['Boden', `${a} · ${h}`, L('bo')], ['zwei Wände', `2 · ${b} · ${h}`, L('w')], ['zwei Dachflächen', `2 · ${s} · ${h}`, L('d')], ['vorn und hinten', `2 · ${G}`, L('g')], ['Oberflächeninhalt', 'alle Flächen zusammen', L('o')]],
        { bo: lk(a * h, [[a + h, UF]]), w: lk(2 * b * h, [[b * h, SV]]), d: lk(2 * s * h, [[s * h, SV]]), g: lk(2 * G, [[G, GV]]), o: lk(o, [[o - G, GV], [o + a * h, KL]]) },
        H('F', 'Rechne jede Zeile für sich aus. Addiere am Ende alle Zeilen.', 'Boden 6 · 5 = 30. Zwei Wände: 2 · 3 · 5 = 30.', 'Beginne mit dem Boden.'),
        { bild: KZ(P), nachweis: [`${a} · ${h} = ${a * h}`, `2 · ${b} · ${h} = ${2 * b * h}`, `2 · ${s} · ${h} = ${2 * s * h}`, `2 · ${G} = ${2 * G}`, `${a * h} + ${2 * b * h} + ${2 * s * h} + ${2 * G} = ${o}`, BN('oberflaeche', `${o} cm²`)] }); },
    () => { const c = zz(2, 5), F = trapezRecht(c, [3, 4, 5]), P = PR(F, zz(3, 8)), h = P.hK, a = c + 3, v1 = c * 4 * h, g = 6, v2 = g * h;
      return luecken(Z('Eine Rampe mit Podest besteht aus einem Quader und einem Prisma.', 'Ergänze die Zahlen.', `Quader: ${c} cm · 4 cm · ${h} cm = {{q}} cm³`, `Breite vom Dreieck: ${a} cm − ${c} cm = {{x}} cm`, `Dreieck: {{x2}} cm · 4 cm : 2 = {{g}} cm²`, `Prisma: {{g2}} cm² · ${h} cm = {{p}} cm³`, 'Ganzer Körper: {{v}} cm³'),
        { q: lk(v1, [[c * 4, SV]]), x: lk(3), x2: lk(3), g: lk(g, [[12, DH]]), g2: lk(g), p: lk(v2, [[2 * v2, DH]]), v: lk(v1 + v2, [[v1 + 2 * v2, DH], [v1, SV]]) }, hZer('F'),
        { bild: K(P, { extra: { hoehen: [{ von: [c, 4], bis: [c, 0] }] } }), nachweis: [`${c} cm · 4 cm · ${h} cm = ${v1} cm³`, `${a} cm − ${c} cm = 3 cm`, '3 cm · 4 cm : 2 = 6 cm²', `6 cm² · ${h} cm = ${v2} cm³`, `${v1} cm³ + ${v2} cm³ = ${v1 + v2} cm³`, BN('volumen', `${v1 + v2} cm³`)] }); },
  ]);
  sechs(K1, 'G', [
    () => { const P = PR(haus(), zz(4, 12)), { v1, v2 } = teile(P);
      return volumen(Z('Der Körper besteht aus einem Quader und einem Prisma mit dreieckiger Grundfläche.', 'Berechne das Volumen von dem ganzen Körper.', 'Wähle auch die passende Einheit.'), P.V, 'cm³', [[f3(v1 + 2 * v2), DH], [f3(v1), SV], [P.O * 10, VO]], hZer('G'), { einheiten: EW('cm'), bild: KZ(P), nachweis: [...hausV(P), PN(P, 'V')] }); },
    () => { const P = PR(haus(), zz(4, 12)), { a, h } = teile(P);
      return flaeche(Z('Ein Quader und ein Prisma sind zu einem Körper zusammengeklebt.', 'Berechne den Oberflächeninhalt von dem ganzen Körper.', 'Die Klebefläche zählt nicht mit.'), P.O, 'cm²', [[P.O + f2(2 * a * h), KL], [P.M, GV], [P.G + P.M, GV]], hKleb('G'), { einheiten: EW('cm'), bild: KZ(P), nachweis: [...oZeilen(P), PN(P, 'O')] }); },
    () => { const P = PR(haus(), zz(4, 10)), kn = kind();
      return auswahl(Z(`${kn} addiert die Oberflächen von Quader und Prisma.`, `${kn} sagt: „Das ist der Oberflächeninhalt von dem ganzen Körper.“`, 'Beurteile die Aussage.'), [opt('Falsch. Die Klebefläche liegt innen und zählt nicht mit.', true), opt('Stimmt. Alle Flächen von beiden Körpern zählen mit.', false, KL), opt('Falsch. Es zählen nur die Flächen vom Quader.', false, SV)],
        H('G', 'Zur Oberfläche gehört nur, was man von außen anfassen kann.', 'Zwei Würfel werden zusammengeklebt: Zwei Flächen verschwinden innen.', 'Suche die Fläche, an der die zwei Körper aneinander liegen.'), { bild: KZ(P, { masse: 'ohne' }), nachweis: [FREI('Die Klebefläche liegt innen und gehört nicht zur Oberfläche'), URTEIL(false)] }); },
    () => { const a = zz(5, 9), c = zz(4, 6), P = PR(FORM.lform(a, c, zz(2, a - 3), zz(1, c - 2), 'dm'), zz(3, 10));
      return volumen(Z('Eine Mauer der Burg ist aus zwei Quadern zusammengesetzt.', 'Berechne das Volumen von der Mauer.', 'Wähle auch die passende Einheit.'), P.V, 'dm³', [[f3(P.F.p.a * P.F.p.c * P.hK, 'dm'), FV], [P.G * 100, SV], [P.O * 100, VO]],
        H('G', 'Rechne jeden Quader für sich aus und addiere.', 'Quader unten 6 dm · 1 dm · 2 dm = 12 dm³. Quader oben 2 dm · 3 dm · 2 dm = 12 dm³. Zusammen 24 dm³.', 'Die Höhe vom Quader oben ist die ganze Höhe minus die Höhe vom Quader unten.'), { einheiten: EW('dm'), bild: KZ(P), nachweis: [...vZeilen(P), PN(P, 'V')] }); },
    () => { const [a, hd] = wahl([[6, 4], [8, 3], [10, 4]]), b = zz(3, 6), h = zz(4, 10), g = (a * hd) / 2, v1 = a * b * h, v2 = g * h;
      return volumen(Z(`Ein Quader hat das Volumen ${v1} cm³.`, `Ein Prisma hat die Grundfläche ${g} cm² und die Körperhöhe ${h} cm.`, 'Beide Körper werden zusammengeklebt.', 'Berechne das Volumen von dem neuen Körper.'), f3(v1 + v2), 'cm³', [[f3(v1 + g), SV], [f3(v2), SV], [f3(v1 - v2), FV]],
        H('G', 'Berechne zuerst das Volumen vom Prisma: V = G · h_K. Addiere dann.', 'G = 12 cm² und h_K = 5 cm: 12 cm² · 5 cm = 60 cm³.', 'Beim Zusammenkleben geht kein Volumen verloren.'), { einheiten: EW('cm'), nachweis: [`${g} cm² · ${h} cm = ${v2} cm³`, `${v1} cm³ + ${v2} cm³ = ${v1 + v2} cm³`] }); },
    () => { const P = PR(haus(), zz(4, 10)), { a, b, hd, h } = teile(P), s = P.F.p.s, oq = 2 * (a * b + a * h + b * h), op = a * hd + (a + 2 * s) * h, kl = a * h, o = oq + op - 2 * kl;
      if (o * 100 !== P.O) throw new Error('X1 G6: Oberfläche passt nicht');
      return flaeche(Z(`Der Quader allein hat den Oberflächeninhalt ${oq} cm².`, `Das Prisma allein hat den Oberflächeninhalt ${op} cm².`, `Die Klebefläche ist ${a} cm lang und ${h} cm breit.`, 'Berechne den Oberflächeninhalt von dem ganzen Körper.'), P.O, 'cm²', [[f2(oq + op), KL], [f2(oq + op - kl), KL], [f2(oq), SV]],
        H('G', 'Die Klebefläche verschwindet zweimal: einmal am Quader, einmal am Prisma.', 'Klebefläche 30 cm²: Ziehe 2 · 30 cm² = 60 cm² von der Summe ab.', 'Berechne zuerst den Flächeninhalt von der Klebefläche.'), { einheiten: EW('cm'), bild: KZ(P), nachweis: [`${a} cm · ${h} cm = ${kl} cm²`, `2 · ${kl} cm² = ${2 * kl} cm²`, `${oq} cm² + ${op} cm² − ${2 * kl} cm² = ${o} cm²`, BN('oberflaeche', `${o} cm²`)] }); },
  ]);
  sechs(K1, 'M', [
    () => { const P = PR(haus(), wahl([4.5, 7.5, 10.5, 12.5])), { v1, v2 } = teile(P);
      return volumen(Z('Ein Vogelhaus hat diese Form.', 'Berechne sein Volumen.'), P.V, 'cm³', [[f3(v1 + 2 * v2), DH], [f3(v1), SV], [P.O * 10, VO]], H('M', 'Zerlege die Fläche vorn in ein Rechteck und ein Dreieck.', 'Das ganze Haus ist ein Prisma: V = G · h_K.'), { einheiten: EW('cm'), bild: K(P), nachweis: [...vZeilen(P), PN(P, 'V')] }); },
    () => { const s = 2, x = zz(1, 2), c = zz(4, 5), P = PR(FORM.tform(s + 2 * x, c, s, zz(1, 2), 'dm'), wahl([2.5, 3.5, 4.5]));
      return volumen(Z('Ein Träger aus Stahl hat eine T-Form als Querschnitt.', 'Berechne sein Volumen.'), P.V, 'dm³', [[f3(P.F.p.a * P.F.p.c * P.hK, 'dm'), FV], [P.G * 100, SV], [P.O * 100, VO]], H('M', 'Zerlege die T-Form in zwei Rechtecke.', 'Rechne Balken und Steg einzeln aus und addiere.'), { einheiten: EW('dm'), bild: K(P), nachweis: [...vZeilen(P), PN(P, 'V')] }); },
    () => { const P = PR(haus('m', 3), wahl([4.5, 5, 6.5, 7.5])), { a, h } = teile(P), wert = P.O - f2(a * h, 'm');
      return flaeche(Z('Ein Gartenhaus wird außen gestrichen: alle Wände und das Dach.', 'Der Boden wird nicht gestrichen.', 'Berechne die Fläche, die gestrichen wird.'), wert, 'm²', [[P.O, FV], [wert - P.G, GV], [P.M, GV]], H('M', 'Berechne zuerst die ganze Oberfläche. Ziehe dann den Boden ab.', 'Der Boden ist ein Rechteck: Breite vom Haus mal Länge vom Haus.'),
        { einheiten: EW('m'), bild: K(P), nachweis: [...oZeilen(P), PN(P, 'O'), `${TL(a, 'm')} · ${TL(h, 'm')} = ${TF(a * h, 'm')}`, `${T(P.O, 'm²')} − ${TF(a * h, 'm')} = ${T(wert, 'm²')}`] }); },
    () => { const P = PR(haus(), zz(4, 10)), { a, b, hd, h, v1, v2 } = teile(P), kn = kind(), falsch = v1 + 2 * v2;
      return auswahl(Z(`${kn} rechnet für das Volumen: ${a} cm · ${b} cm · ${h} cm + ${a} cm · ${hd} cm · ${h} cm = ${falsch} cm³.`, 'Kreuze die Erklärung für den Fehler an.'),
        [opt(`Beim Dach fehlt „: 2“, denn seine Grundfläche ist ein Dreieck. Richtig sind ${v1 + v2} cm³.`, true), opt('Die Rechnung stimmt.', false, DH), opt(`Das Dach zählt nicht zum Volumen. Richtig sind ${v1} cm³.`, false, SV), opt('Die zwei Volumen muss man malnehmen.', false, FV)],
        H('M', 'Prüfe die zwei Teile einzeln: Welche Form hat die Grundfläche vom Dach?', 'Dreieck: g · h : 2.'), { bild: K(P), nachweis: [...hausV(P), PN(P, 'V'), FREI('Die Grundfläche vom Dach ist ein Dreieck')] }); },
    () => { const a = zz(5, 8), c = zz(3, 5), F = FORM.lform(a, c, zz(1, a - 3), zz(1, c - 2), 'dm'), lm = wahl([0.8, 0.9, 1.2]), P = PR(F, lm * 10);
      return volumen(Z('Eine Treppenstufe aus Beton hat eine L-Form als Querschnitt.', `Die Stufe ist ${TL(lm, 'm')} breit. Das ist die Körperhöhe.`, 'Berechne das Volumen von der Stufe in Kubikdezimetern.'), P.V, 'dm³', [[P.V / 10, 'einheiten-nicht-angeglichen'], [P.G * 100, SV]], H('M', 'Wandle zuerst alle Längen in Dezimeter um.', '0,9 m = 9 dm.'),
        { einheiten: ['dm³', 'm³', 'cm³', 'dm²'], verlangt: true, bild: K(P, { tiefe: false }), nachweis: [`${TL(lm, 'm')} = ${T(P.h, 'dm')}`, ...vZeilen(P), PN(P, 'V')] }); },
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10]]), h = wahl([2.5, 4.5, 6, 7.5]), P = PR(FORM.rdreieck(a, b, c), h), x = a * b, y = a * h, z = b * h, o = 2 * (x + y + z);
      return flaeche(Z('Zwei gleiche Prismen werden an ihrer größten Seitenfläche zusammengeklebt.', 'Es entsteht ein Quader.', 'Berechne den Oberflächeninhalt von dem Quader.'), f2(o), 'cm²', [[2 * P.O, KL], [P.O, SV], [f2(x + y + z), SV]], H('M', 'Der Quader hat die zwei kurzen Seiten vom Dreieck und die Körperhöhe als Kanten.', 'Quader: O = 2 · (a · b + a · c + b · c).'),
        { einheiten: EW('cm'), bild: K(P), nachweis: [`${TL(a, 'cm')} · ${TL(b, 'cm')} = ${TF(x, 'cm')}`, `${TL(a, 'cm')} · ${TL(h, 'cm')} = ${TF(y, 'cm')}`, `${TL(b, 'cm')} · ${TL(h, 'cm')} = ${TF(z, 'cm')}`, `2 · (${TF(x, 'cm')} + ${TF(y, 'cm')} + ${TF(z, 'cm')}) = ${TF(o, 'cm')}`] }); },
  ]);
  sechs(K1, 'E', [
    () => { const w = zz(1, 2), a = 2 * w + zz(3, 4), c = zz(4, 6), P = PR(FORM.uform(a, c, w, zz(1, c - 2), 'dm'), wahl([5, 6, 7.5, 8]));
      return volumen(Z('Ein Trog aus Stein ist ein Quader mit einer Aussparung.', 'Berechne das Volumen vom Stein.'), P.V, 'dm³', [[f3(P.F.p.a * P.F.p.c * P.hK, 'dm'), FV], [P.G * 100, SV]], H('E', 'Rechne den ganzen Quader aus und ziehe die Aussparung ab.', 'Du kannst auch zuerst die Fläche vorn berechnen: großes Rechteck minus kleines Rechteck.'), { einheiten: EW('dm'), bild: K(P), nachweis: [...vZeilen(P), PN(P, 'V')] }); },
    () => { const w = zz(1, 2), a = 2 * w + zz(3, 4), c = zz(4, 6), P = PR(FORM.uform(a, c, w, zz(1, c - 2)), wahl([4, 5, 6, 8]));
      return flaeche(Z('Aus einem Quader wurde eine Aussparung herausgeschnitten.', 'Berechne den Oberflächeninhalt von dem Körper.'), P.O, 'cm²', [[P.M, GV], [P.G + P.M, GV], [2 * P.G + f2(2 * (P.F.p.a + P.F.p.c) * P.hK), FV]], H('E', 'Der Körper ist ein Prisma: O = 2 · G + M.', 'Zum Umfang gehören auch die drei Seiten in der Aussparung.'), { einheiten: EW('cm'), bild: K(P), nachweis: [...oZeilen(P), PN(P, 'O')] }); },
    () => { const a = zz(4, 8), b = zz(4, 6), l = wahl([10, 12, 15, 20]), g = wahl([3, 4, 6]), vq = a * b * l, vk = g * l;
      return volumen(Z(`Ein Balken ist ein Quader mit ${a} cm Breite, ${b} cm Höhe und ${l} cm Länge.`, `Über die ganze Länge wird eine Kerbe herausgeschnitten. Sie ist ein Prisma mit der Grundfläche ${g} cm².`, 'Berechne das Volumen von dem Balken mit Kerbe.'), f3(vq - vk), 'cm³', [[f3(vq + vk), FV], [f3(vq), SV], [f3(vq - g), SV]], H('E', 'Die Kerbe ist ein Prisma mit der Körperhöhe ' + l + ' cm.', 'Ziehe das Volumen der Kerbe vom Quader ab.'),
        { einheiten: EW('cm'), nachweis: [`${a} cm · ${b} cm · ${l} cm = ${vq} cm³`, `${g} cm² · ${l} cm = ${vk} cm³`, `${vq} cm³ − ${vk} cm³ = ${vq - vk} cm³`] }); },
    () => { const a = wahl([5, 6, 8]), l = wahl([10, 12, 15]), s = wahl([2, 3]), kn = kind(), alt = 2 * a * a + 4 * a * l, neu = alt - 2 * s * s + 4 * s * l;
      return auswahl(Z(`Ein Quader ist ${a} cm breit, ${a} cm hoch und ${l} cm lang.`, `Durch die ganze Länge wird ein Loch gebohrt. Es ist ein Quader mit ${s} cm Breite und ${s} cm Höhe.`, `${kn} sagt: „Das Volumen wird kleiner. Also wird auch der Oberflächeninhalt kleiner.“`, 'Beurteile die Aussage.'),
        [opt(`Falsch. Innen kommen vier Flächen dazu. Der Oberflächeninhalt wächst von ${alt} cm² auf ${neu} cm².`, true), opt('Stimmt. Weniger Volumen bedeutet immer weniger Oberfläche.', false, VO), opt(`Falsch. Der Oberflächeninhalt bleibt bei ${alt} cm².`, false, SV), opt(`Stimmt. Es fehlen vorn und hinten zusammen ${2 * s * s} cm².`, false, SV)],
        H('E', 'Zähle, welche Flächen wegfallen und welche neu dazukommen.', 'Vorn und hinten fehlt je ein Quadrat. Im Loch entstehen vier Rechtecke.'),
        { nachweis: [`${a} cm · ${a} cm = ${a * a} cm²`, `${a} cm · ${l} cm = ${a * l} cm²`, `2 · ${a * a} cm² + 4 · ${a * l} cm² = ${alt} cm²`, `${s} cm · ${s} cm = ${s * s} cm²`, `${s} cm · ${l} cm = ${s * l} cm²`, `${alt} cm² − 2 · ${s * s} cm² + 4 · ${s * l} cm² = ${neu} cm²`, URTEIL(false)] }); },
    () => { const a = wahl([6, 8, 10]), l = wahl([5, 12, 15]), s = wahl([2, 4]), vq = a * a * l, vl = s * s * l;
      return volumen(Z(`Ein Stein ist ein Quader mit ${a} cm Breite, ${a} cm Höhe und ${l} cm Länge.`, `Durch die ganze Länge geht ein Loch. Es ist ein Quader mit ${s} cm Breite und ${s} cm Höhe.`, 'Berechne das Volumen von dem Stein.'), f3(vq - vl), 'cm³', [[f3(vq), SV], [f3(vq + vl), FV], [f3(vq - s * s), SV]], H('E', 'Ziehe das Volumen vom Loch vom ganzen Quader ab.', 'Das Loch ist so lang wie der Stein.'),
        { einheiten: EW('cm'), nachweis: [`${a} cm · ${a} cm · ${l} cm = ${vq} cm³`, `${s} cm · ${s} cm · ${l} cm = ${vl} cm³`, `${vq} cm³ − ${vl} cm³ = ${vq - vl} cm³`] }); },
    () => { const c = zz(2, 3), b = c + zz(1, 2), a = b + zz(1, 3), o = 2 * (a * b + a * c + b * c);
      return flaeche(Z(`Zwei gleiche Quader sind ${a} cm lang, ${b} cm breit und ${c} cm hoch.`, 'Sie werden an zwei gleichen Flächen zusammengeklebt.', 'Berechne den kleinsten Oberflächeninhalt, den der neue Körper haben kann.'), f2(2 * o - 2 * a * b), 'cm²', [[f2(2 * o), KL], [f2(2 * o - 2 * b * c), FV], [f2(2 * o - a * b), KL]], H('E', 'Je größer die Klebefläche ist, desto mehr Oberfläche verschwindet.', 'Die Klebefläche verschwindet an beiden Quadern.'),
        { einheiten: EW('cm'), nachweis: [`${a} cm · ${b} cm = ${a * b} cm²`, `${a} cm · ${c} cm = ${a * c} cm²`, `${b} cm · ${c} cm = ${b * c} cm²`, `2 · (${a * b} cm² + ${a * c} cm² + ${b * c} cm²) = ${o} cm²`, `2 · ${o} cm² − 2 · ${a * b} cm² = ${2 * o - 2 * a * b} cm²`] }); },
  ]);
}
