// Aufgaben zu 9.6.4 „Zusammengesetzte Figuren“ (Z1, Z2) nach ADR 0083.
// Z1: den Umfang zusammengesetzter Figuren berechnen (nur der Rand außen zählt). Z2: den Flächeninhalt berechnen (zerlegen, ergänzen, abziehen).
// F: Rechteck mit Halbkreis. G: Loch und Viertelkreis. M: Laufbahn, Rundbogenfenster, Sportplatz. E: Möndchen, innere Linien, abziehen, Variablen.
// Die Bilder sind maßstäblich; der Prüfer misst Umfang und Flächeninhalt am Bild nach (Nachweis „figur“).

import { S, H, Z, zz, wahl, kind, luecken, tabelle, lk, zl, wahl1, opt, L, n2t, L1, rund, aw, urteil, r1, TR,
  RD, UF, HG, PV, SS, SF, EV, IL, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, RG, FIG, WERT, FREI, figurBild, mass, rechteck, halb, viertel, kp } from './9-6-gemeinsam.mjs';

const Z1 = '9.6.4-Z1', Z2 = '9.6.4-Z2';
const h3 = (x) => rund((3.14 * x) / 2, 4);

// Rechteck (a breit, d hoch) mit Halbkreis rechts.
const rechtsHalb = (a, d, e = 'cm', o = {}) => figurBild([rechteck(0, 0, a, d), halb([a, d / 2], d / 2, -90)], [mass([0, 0], [a, 0], a, e), mass([0, d], [0, 0], d, e)], e, o);
// Rechteck (b breit, h hoch) mit Halbkreis oben: Tor, Rundbogenfenster.
const obenHalb = (b, h, e = 'cm', texte = [b, h]) => figurBild([rechteck(0, 0, b, h), halb([b / 2, h], b / 2, 0)], [mass([0, 0], [b, 0], texte[0], e), mass([b, 0], [b, h], texte[1], e)], e);
// Rechteck (l lang, d hoch) mit zwei Halbkreisen: Laufbahn, Sportplatz, Tisch.
const stadion = (l, d, e = 'm', texte = [l, d]) => figurBild([halb([d / 2, d / 2], d / 2, 90), rechteck(d / 2, 0, l, d), halb([d / 2 + l, d / 2], d / 2, -90)],
  [mass([d / 2, 0], [d / 2 + l, 0], texte[0], e), mass([d / 2, 0], [d / 2, d], texte[1], e, { seite: -1, bei: 0.5 })], e);

export function kreisfiguren9() {
  // ================= Z1: Umfang =================
  const hZ1F = H('F', 'Zum Umfang gehört nur der Rand außen. Die gestrichelte Linie liegt innen, sie zählt nicht mit.',
    ['Rechteck 6 cm und 4 cm mit Halbkreis: Bogen = 3,14 · 4 cm : 2 = 6,28 cm.', 'Rand: 6 cm + 4 cm + 6 cm + 6,28 cm = 22,28 cm.'], 'Fahre den Rand mit dem Finger nach. Schreibe jedes Stück auf und zähle zusammen.');
  S(Z1, 'F', [
    () => { const d = wahl([10, 20, 4, 2]), a = d + wahl([2, 5, 10]), b = h3(d);
      return luecken(Z('Die Figur besteht aus einem Rechteck und einem Halbkreis.', 'Berechne den Umfang.', MIT314, `Kreisbogen: 3,14 · ${d} cm : 2 = {{b}} cm`, `drei Strecken: ${a} cm + ${d} cm + ${a} cm = {{s}} cm`, 'Umfang: u = {{u}} cm'),
        { b: lk(L1(b), [[p3(d), HG]]), s: lk(2 * a + d, [[2 * a + 2 * d, IL]]), u: lk(L1(rund(b + 2 * a + d, 4)), [[rund(b + 2 * a + 2 * d, 4), IL], [rund(p3(d) + 2 * a + d, 4), HG]]) }, hZ1F,
        { bild: rechtsHalb(a, d), nachweis: [RG(`3,14 · ${d} : 2 = {{b}}`, `${a} + ${d} + ${a} = {{s}}`, '{{b}} + {{s}} = {{u}}'), FIG('umfang', 'u')] }); },
    () => { const d = wahl([10, 20, 4]), a = d + wahl([2, 5, 10]), b = h3(d);
      return aw(Z(`Der Kreisbogen ist ${n2t(b)} cm lang.`, 'Welche Rechnung ergibt den Umfang der Figur?'),
        [opt(`${a} cm + ${d} cm + ${a} cm + ${n2t(b)} cm`, true), opt(`${a} cm + ${d} cm + ${a} cm + ${d} cm + ${n2t(b)} cm`, false, IL), opt(`${a} cm + ${d} cm + ${a} cm + ${n2t(p3(d))} cm`, false, HG)], hZ1F,
        { bild: rechtsHalb(a, d), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([10, 20, 4, 2, 6]), b = h3(d);
      return luecken(Z('Das Bild zeigt einen Halbkreis.', 'Sein Rand besteht aus dem Kreisbogen und dem Durchmesser.', MIT314, `Kreisbogen: 3,14 · ${d} cm : 2 = {{b}} cm`, `Umfang: Kreisbogen + ${d} cm = {{u}} cm`),
        { b: lk(L1(b), [[p3(d), HG]]), u: lk(L1(rund(b + d, 4)), [[b, SS], [rund(p3(d) + d, 4), HG]]) }, hZ1F,
        { bild: figurBild([halb([d / 2, 0], d / 2, 0)], [mass([0, 0], [d, 0], d)]), nachweis: [RG(`3,14 · ${d} : 2 = {{b}}`, `{{b}} + ${d} = {{u}}`), FIG('umfang', 'u')] }); },
    () => { const d = wahl([10, 20, 4]), a = d + wahl([5, 10, 6]), b = h3(d);
      return zl(Z('Ein Beet besteht aus einem Rechteck und einem Halbkreis.', `Der Kreisbogen ist ${n2t(b)} m lang.`, 'Wie lang ist der Rand vom ganzen Beet?'), L1(rund(b + 2 * a + d, 4)), [[rund(b + 2 * a + 2 * d, 4), IL], [2 * a + d, SS]], hZ1F,
        { einheit: 'm', bild: rechtsHalb(a, d, 'm'), nachweis: [FIG('umfang')] }); },
    () => { const b = wahl([2, 4, 10]), h = b + wahl([1, 2, 3]), bo = h3(b);
      return tabelle(Z('Das Tor einer Burg ist ein Rechteck mit einem Halbkreis.', 'Ergänze die Tabelle.', MIT314), ['Stück vom Rand', 'Länge'], [['Kreisbogen', L('b')], ['drei Strecken zusammen', L('s')], ['ganzer Rand', L('u')]],
        { b: lk(L1(bo), [[p3(b), HG]]), s: lk(2 * h + b, [[2 * h + 2 * b, IL]]), u: lk(L1(rund(bo + 2 * h + b, 4)), [[rund(bo + 2 * h + 2 * b, 4), IL]]) }, hZ1F,
        { bild: obenHalb(b, h, 'm'), nachweis: [RG(`3,14 · ${b} : 2 = {{b}}`, `${h} + ${b} + ${h} = {{s}}`, '{{b}} + {{s}} = {{u}}'), FIG('umfang', 'u')] }); },
    () => { const d = wahl([10, 4, 6]), a = d + wahl([2, 4]), kk = kind();
      return aw(Z(`${kk} berechnet den Umfang der Figur.`, `${kk} zählt die gestrichelte Linie mit.`, 'Beurteile das.'),
        [opt('Falsch. Die gestrichelte Linie liegt innen und gehört nicht zum Rand.', true), opt('Richtig. Jede Linie im Bild gehört zum Umfang.', false, IL), opt('Falsch. Zum Rand gehören nur die geraden Strecken.', false, SF)], hZ1F,
        { bild: rechtsHalb(a, d), nachweis: [FREI('Der Umfang ist die Länge der Randlinie außen.')] }); },
  ]);
  const hZ1G = H('G', 'Zum Umfang gehört nur der Rand außen. Bei einem Kreisteil rechnest du den Anteil vom Kreisumfang: Halbkreis die Hälfte, Viertelkreis ein Viertel.',
    ['Viertelkreis mit r = 2 cm: Bogen = 2 · 3,14 · 2 cm : 4 = 3,14 cm.', 'Rand: 3,14 cm + 2 cm + 2 cm = 7,14 cm.'], 'Zähle zuerst die Stücke vom Rand: Wie viele Strecken, wie viele Bögen? Berechne dann jedes Stück.');
  S(Z1, 'G', [
    () => { const r = wahl([10, 20, 2, 4, 6]), b = rund(1.57 * r, 4);
      return zl(Z('Das Bild zeigt einen Viertelkreis.', 'Berechne seinen Umfang.', MIT314), L1(rund(b + 2 * r, 4)), [[b, 'kreis-radien-vergessen'], [rund(p3(2 * r) + 2 * r, 4), HG], [rund(b + r, 4), 'kreis-radien-vergessen']], hZ1G,
        { einheit: 'cm', bild: figurBild([viertel([0, 0], r, 0)], [mass([0, 0], [r, 0], r)]), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([10, 20, 4, 2]), a = d + wahl([2.5, 4.5, 1.5]), b = h3(d);
      return luecken(Z('Aus einem Rechteck ist ein Halbkreis ausgeschnitten.', 'Berechne den Umfang der Figur.', MIT314, `Kreisbogen: 3,14 · ${d} cm : 2 = {{b}} cm`, `drei Strecken: ${n2t(a)} cm + ${d} cm + ${n2t(a)} cm = {{s}} cm`, 'u = {{u}} cm'),
        { b: lk(L1(b), [[p3(d), HG]]), s: lk(L1(2 * a + d), [[2 * a + 2 * d, IL]]), u: lk(L1(rund(b + 2 * a + d, 4)), [[rund(2 * a + 2 * d, 4), PV], [rund(2 * a + d - b, 4), SF]]) }, hZ1G,
        { bild: figurBild([rechteck(0, 0, a, d), halb([a, d / 2], d / 2, 90, { stil: 'loch' })], [mass([0, 0], [a, 0], a), mass([0, d], [0, 0], d)]), nachweis: [RG(`3,14 · ${d} : 2 = {{b}}`, `${n2t(a)} + ${d} + ${n2t(a)} = {{s}}`, '{{b}} + {{s}} = {{u}}'), FIG('umfang', 'u')] }); },
    () => { const a = wahl([10, 20, 2, 4]), b = rund(1.57 * a, 4);
      return zl(Z('Die Figur besteht aus einem Quadrat und einem Viertelkreis.', 'Berechne den Umfang.', MIT314), L1(rund(4 * a + b, 4)), [[rund(5 * a + b, 4), IL], [rund(4 * a + p3(2 * a), 4), HG], [4 * a, SS]], hZ1G,
        { einheit: 'cm', bild: figurBild([rechteck(0, 0, a, a), viertel([a, 0], a, 0)], [mass([0, 0], [a, 0], a), mass([0, a], [0, 0], a)]), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([10, 20, 4]), a = d + wahl([5, 2, 8]), b = h3(d);
      return aw(Z('Aus einem Rechteck ist ein Halbkreis ausgeschnitten.', `Der Kreisbogen ist ${n2t(b)} cm lang.`, 'Welche Rechnung ergibt den Umfang?'),
        [opt(`${a} cm + ${d} cm + ${a} cm + ${n2t(b)} cm`, true), opt(`${a} cm + ${d} cm + ${a} cm + ${d} cm − ${n2t(b)} cm`, false, SF), opt(`${a} cm + ${d} cm + ${a} cm + ${d} cm + ${n2t(b)} cm`, false, IL)], hZ1G,
        { bild: figurBild([rechteck(0, 0, a, d), halb([a, d / 2], d / 2, 90, { stil: 'loch' })], [mass([0, 0], [a, 0], a), mass([0, d], [0, 0], d)]), nachweis: [FIG('umfang')] }); },
    () => { const b = wahl([2, 4, 1]), h = wahl([1.5, 2.5, 1.2]), bo = h3(b);
      return zl(Z('Ein Fenster ist ein Rechteck mit einem Halbkreis oben.', `Das Fenster ist ${b} m breit.`, `Das Rechteck ist ${n2t(h)} m hoch.`, 'Wie lang ist der Rahmen außen herum?', MIT314), L1(rund(bo + 2 * h + b, 4)), [[rund(bo + 2 * h + 2 * b, 4), IL], [rund(p3(b) + 2 * h + b, 4), HG], [rund(2 * h + b, 4), SS]], hZ1G,
        { einheit: 'm', bild: obenHalb(b, h, 'm'), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([10, 20, 4, 30]), b = h3(d), r = d / 2;
      return luecken(Z(`Ein Halbkreis hat einen ${n2t(b)} cm langen Kreisbogen.`, 'Wie lang ist sein Durchmesser?', MIT314, `ganzer Kreis: u = 2 · ${n2t(b)} cm = {{u}} cm`, 'd = u : 3,14 = {{d}} cm'),
        { u: lk(L1(p3(d)), [[rund(b / 2, 4), SS]]), d: lk(d, [[r, RD], [rund(b / 3.14, 4), HG]]) }, hZ1G,
        { bild: { ...figurBild([halb([r, 0], r, 0)], [mass([0, 0], [d, 0], null)]), boegen: [{ m: [r, 0], r, von: 0, bis: 180, text: `${n2t(b)} cm` }] }, nachweis: [RG(`2 · ${n2t(b)} = {{u}}`, '{{u}} : 3,14 = {{d}}')] }); },
  ]);
  const hZ1M = H('M', 'Zerlege den Rand in Strecken und Kreisbögen. Zwei Halbkreise mit gleichem Durchmesser ergeben zusammen einen ganzen Kreis.', 'Markiere den Rand außen. Linien im Inneren der Figur gehören nicht zum Umfang.');
  S(Z1, 'M', [
    () => { const l = wahl([120, 140, 160, 180]), d = wahl([80, 90, 100, 110]);
      return zp(Z('Eine Tischplatte besteht aus einem Rechteck und zwei Halbkreisen.', 'Um die Platte kommt ein Kantenband.', 'Berechne die Länge des Bandes in Metern.', RUNDE), (p) => (2 * l + p * d) / 100, [[(p) => 2 * l + p * d, EV], [(p) => (2 * l + 2 * d + p * d) / 100, IL], [(p) => (2 * l + (p * d) / 2) / 100, SS]], hZ1M,
        { einheit: 'm', bild: stadion(l, d, 'cm'), nachweis: [FIG('umfang', null, { mal: 0.01 })] }); },
    () => { const b = wahl([80, 90, 120, 140]), h = wahl([1.2, 1.5, 1.8, 2.1]);
      return zp(Z('Ein Rundbogenfenster besteht aus einem Rechteck und einem Halbkreis.', `Es ist ${b} cm breit, das Rechteck ist ${n2t(h)} m hoch.`, 'Berechne den Umfang in Metern.', RUNDE), (p) => b / 100 + 2 * h + (p * b) / 200, [[(p) => (2 * b) / 100 + 2 * h + (p * b) / 200, IL], [(p) => b / 100 + 2 * h + (p * b) / 100, HG], [(p) => b + 2 * h + (p * b) / 2, EV]], hZ1M,
        { einheit: 'm', bild: obenHalb(b / 100, h, 'm', [`${b} cm`, h]), nachweis: [FIG('umfang')] }); },
    () => { const a = wahl([8, 10, 12, 14]), r = wahl([3, 4, 5]);
      return zp(Z('Aus einer Ecke eines Quadrats ist ein Viertelkreis ausgeschnitten.', 'Berechne den Umfang der Figur.', RUNDE), (p) => 4 * a - 2 * r + (p * r) / 2, [[(p) => 4 * a + (p * r) / 2, SS], [(p) => 4 * a - 2 * r + 2 * p * r, HG], [() => 4 * a - 2 * r, PV]], hZ1M,
        { einheit: 'cm', bild: figurBild([rechteck(0, 0, a, a), viertel([a, a], r, 180, { stil: 'loch' })], [mass([0, 0], [a, 0], a), mass([a, a], [a - r, a], r, 'cm', { linie: true, seite: -1 })]), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([4, 6, 8, 10]);
      return zp(Z('Die Figur besteht aus einem großen Halbkreis und zwei kleinen Halbkreisen.', 'Berechne ihren Umfang.', RUNDE), (p) => 2 * p * d, [[(p) => p * d, SS], [(p) => 2 * p * d + 2 * d, IL], [(p) => 4 * p * d, HG]], hZ1M,
        { einheit: 'cm', bild: figurBild([halb([d, 0], d, 0), halb([d / 2, 0], d / 2, 180), halb([(3 * d) / 2, 0], d / 2, 180)], [mass([0, 0], [d, 0], d, 'cm', { seite: 1 }), mass([d, 0], [2 * d, 0], d, 'cm', { seite: 1 })]), nachweis: [FIG('umfang')] }); },
    () => { const l = wahl([80, 90, 100, 110]);
      return zp(Z('Eine Runde auf der Laufbahn ist 400 m lang.', `Die Bahn besteht aus zwei Geraden von je ${l} m und zwei Halbkreisen.`, 'Berechne den Durchmesser der Halbkreise.', RUNDE), (p) => (400 - 2 * l) / p, [[(p) => (400 - 2 * l) / (2 * p), RD], [(p) => 400 / p, SS], [(p) => (400 - l) / p, SS]], hZ1M,
        { einheit: 'm', bild: stadion(l, Math.round(((400 - 2 * l) / PI) * 5) / 5, 'm', [l, null]), nachweis: [WERT(`(400 − 2 · ${l}) : π`)] }); },
    () => { const l = wahl([84.4, 85, 90, 100]), r = wahl([36.5, 36.8, 35, 32]);
      return lueckenP(Z(`Im Heft: Die Innenbahn einer Laufbahn besteht aus zwei Geraden (je ${n2t(l)} m) und zwei Halbkreisen (r = ${n2t(r)} m).`, 'Skizziere die Bahn und markiere den Rand.', 'Berechne die Länge einer Runde.', RUNDE, 'Kontrollwert: u ≈ {{u}} m'),
        { u: LP((p) => 2 * l + 2 * p * r, [[(p) => 2 * l + p * r, RD], [(p) => 2 * l + 4 * r + 2 * p * r, IL]]) }, hZ1M, { nachweis: [WERT(`2 · ${n2t(l)} + 2 · π · ${n2t(r)}`, 'u')] }); },
  ]);
  const hZ1E = H('E', 'Der Umfang ist die Länge der Randlinie. Kreisbögen mit gleichem Radius darfst du zu einem ganzen Kreis zusammensetzen.');
  S(Z1, 'E', [
    () => { const r = wahl([3, 3.5, 4, 5, 6]);
      return zp(Z(`Drei gleich große Dosen (r = ${n2t(r)} cm) stehen in einer Reihe und berühren sich.`, 'Ein Band wird straff um alle drei gespannt.', 'Berechne die Länge des Bandes.', RUNDE), (p) => 8 * r + 2 * p * r, [[(p) => 6 * p * r, IL], [(p) => 12 * r + 2 * p * r, SS], [(p) => 8 * r + p * r, RD]], hZ1E,
        { einheit: 'cm', bild: { art: 'vieleck', einheit: 'cm', figuren: [{ teile: [{ m: [r, r], r }, { m: [3 * r, r], r }, { m: [5 * r, r], r }] }], masse: [{ p: [r, r], q: [2 * r, r], text: `${n2t(r)} cm`, linie: true, seite: 1 }] },
          nachweis: [WERT(`8 · ${n2t(r)} + 2 · π · ${n2t(r)}`), FREI('Zwei Strecken von je 4 · r und zwei Halbkreise mit dem Radius r.')] }); },
    () => { const d = wahl([4, 6, 8]), a = d + wahl([3, 5, 7]), kk = kind(), f = r1(2 * a + 2 * d + (PI * d) / 2);
      return TR(urteil(Z('Die Figur besteht aus einem Rechteck und einem Halbkreis.', `${kk} rechnet für den Umfang: 2 · ${a} + 2 · ${d} + π · ${d} : 2 ≈ ${n2t(f)} cm`, 'Beurteile die Rechnung.'), f, r1(2 * a + d + (PI * d) / 2), IL,
        [[r1(2 * a + d + PI * d), HG], [r1(2 * a + d), PV]], hZ1E, { term: `2 · ${a} + ${d} + π · ${d} : 2`, bild: rechtsHalb(a, d) }, 'cm')); },
    () => aw(Z('Ein Quadrat hat die Seitenlänge a.', 'An jede Seite wird außen ein Halbkreis gesetzt.', 'Welcher Term gibt den Umfang der ganzen Figur an?'),
      [opt('2 · π · a', true), opt('4 · π · a', false, HG), opt('2 · π · a + 4 · a', false, IL), opt('π · a', false, RD)], hZ1E,
      { bild: figurBild([rechteck(0, 0, 4, 4), halb([2, 0], 2, 180), halb([4, 2], 2, -90), halb([2, 4], 2, 0), halb([0, 2], 2, 90)], [mass([0, 0], [4, 0], 'a', 'cm', { seite: 1 })]),
        nachweis: [FREI('Vier Halbkreise mit dem Durchmesser a sind zwei ganze Kreise: 2 · π · a. Die Quadratseiten liegen innen.')] }),
    () => { const d1 = wahl([4, 6, 8]), d2 = wahl([2, 4, 6].filter((x) => x !== d1)), D = d1 + d2;
      return zp(Z('Aus einem großen Halbkreis sind zwei kleine Halbkreise ausgeschnitten.', 'Berechne den Umfang der farbigen Figur.', RUNDE), (p) => p * D, [[(p) => (p * D) / 2, SS], [(p) => p * D + D, IL], [(p) => 2 * p * D, HG]], hZ1E,
        { einheit: 'cm', bild: figurBild([halb([D / 2, 0], D / 2, 0), halb([d1 / 2, 0], d1 / 2, 0, { stil: 'loch' }), halb([d1 + d2 / 2, 0], d2 / 2, 0, { stil: 'loch' })], [mass([0, 0], [d1, 0], d1), mass([d1, 0], [D, 0], d2)]), nachweis: [FIG('umfang')] }); },
    () => { const d = wahl([10, 20, 30, 50]);
      return aw(Z(`Von A nach B sind es ${d} m Luftlinie.`, 'Weg 1 führt über einen Halbkreis mit diesem Durchmesser.', 'Weg 2 führt über zwei gleich große kleine Halbkreise hintereinander.', 'Vergleiche die Wege.'),
        [opt('Beide Wege sind gleich lang: Jeder kleine Bogen ist halb so lang wie der große.', true), opt('Weg 2 ist kürzer, denn er bleibt näher an der Luftlinie.', false, SF), opt('Weg 2 ist länger, denn er hat zwei Bögen.', false, SS), opt('Weg 1 ist doppelt so lang wie Weg 2.', false, RD)], hZ1E,
        { nachweis: [RG(`π · ${d} : 2 = 2 · π · ${d / 2} : 2`), FREI('Halbkreisbogen: π · d : 2. Zwei Bögen mit halbem Durchmesser sind zusammen genauso lang.')] }); },
    () => { const a = wahl([10, 12, 14, 16]), r = wahl([2, 3, 4]);
      return lueckenP(Z(`Im Heft: Aus jeder Ecke eines Quadrats (a = ${a} cm) ist ein Viertelkreis mit r = ${r} cm ausgeschnitten, wie im Bild.`, 'Übertrage die Figur als Skizze und markiere den Rand.', 'Stelle einen Term für den Umfang auf und berechne ihn.', RUNDE, 'Kontrollwert: u ≈ {{u}} cm'),
        { u: LP((p) => 4 * (a - 2 * r) + 2 * p * r, [[(p) => 4 * a + 2 * p * r, SS], [(p) => 4 * (a - 2 * r) + (p * r) / 2, SS]]) }, hZ1E,
        { bild: figurBild([rechteck(0, 0, a, a), viertel([0, 0], r, 0, { stil: 'loch' }), viertel([a, 0], r, 90, { stil: 'loch' }), viertel([a, a], r, 180, { stil: 'loch' }), viertel([0, a], r, 270, { stil: 'loch' })], []), nachweis: [FIG('umfang', 'u')] }); },
  ]);

  // ================= Z2: Flächeninhalt =================
  const hZ2F = H('F', 'Zerlege die Figur in Rechteck und Halbkreis. Berechne beide Flächen und zähle sie zusammen.',
    ['Rechteck 6 cm und 4 cm: 6 · 4 = 24 cm².', 'Halbkreis mit r = 2 cm: 3,14 · 2 · 2 : 2 = 6,28 cm². Zusammen: 30,28 cm².'], 'Die gestrichelte Linie zeigt dir die Teile. Rechne zuerst jedes Teil für sich.');
  const fH = (r) => rund((3.14 * r * r) / 2, 4);
  S(Z2, 'F', [
    () => { const r = wahl([10, 2, 4, 1]), d = 2 * r, a = d + wahl([2, 3, 6]);
      return luecken(Z('Die Figur besteht aus einem Rechteck und einem Halbkreis.', `Der Halbkreis hat den Radius ${r} cm.`, MIT314, `Rechteck: ${a} · ${d} = {{R}} cm²`, `Halbkreis: 3,14 · ${r} · ${r} : 2 = {{H}} cm²`, 'A = {{A}} cm²'),
        { R: lk(a * d, [[2 * a + 2 * d, UF]]), H: lk(L1(fH(r)), [[p3(r * r), HG]]), A: lk(L1(rund(a * d + fH(r), 4)), [[rund(a * d + p3(r * r), 4), HG]]) }, hZ2F,
        { bild: rechtsHalb(a, d), nachweis: [RG(`${a} · ${d} = {{R}}`, `3,14 · ${r} · ${r} : 2 = {{H}}`, '{{R}} + {{H}} = {{A}}'), FIG('inhalt', 'A')] }); },
    () => { const r = wahl([10, 2, 4]), d = 2 * r, a = d + wahl([2, 5]);
      return aw(Z(`Der Halbkreis ist ${n2t(fH(r))} cm² groß.`, 'Welche Rechnung ergibt den Flächeninhalt der ganzen Figur?'),
        [opt(`${a} cm · ${d} cm + ${n2t(fH(r))} cm²`, true), opt(`${a} cm · ${d} cm + ${n2t(p3(r * r))} cm²`, false, HG), opt(`${a} cm + ${d} cm + ${n2t(fH(r))} cm²`, false, UF)], hZ2F,
        { bild: rechtsHalb(a, d), nachweis: [FIG('inhalt')] }); },
    () => { const r = wahl([4, 2, 10]), d = 2 * r, a = d + wahl([2, 4, 7]);
      return zl(Z(`Das Rechteck ist ${a * d} cm² groß.`, `Der Halbkreis ist ${n2t(fH(r))} cm² groß.`, 'Wie groß ist die ganze Figur?'), L1(rund(a * d + fH(r), 4)), [[rund(a * d - fH(r), 4), SF], [rund(a * d + 2 * fH(r), 4), HG]], hZ2F,
        { einheit: 'cm²', bild: rechtsHalb(a, d), nachweis: [FIG('inhalt')] }); },
    () => { const b = wahl([4, 6, 8]), h = b + wahl([1, 2]);
      return aw(Z('Du willst den Flächeninhalt der Figur berechnen.', 'In welche Teile zerlegst du sie?'),
        [opt('in ein Rechteck und einen Halbkreis', true), opt('in ein Rechteck und einen ganzen Kreis', false, HG), opt('in zwei Rechtecke', false, SF)], hZ2F,
        { bild: figurBild([rechteck(0, 0, b, h), halb([b / 2, h], b / 2, 0)], [mass([0, 0], [b, 0], b), mass([b, 0], [b, h], h)], 'cm', { zerlegt: false }), nachweis: [FREI('Das Bild zeigt ein Rechteck mit aufgesetztem Halbkreis.')] }); },
    () => { const r = wahl([2, 1]), d = 2 * r, a = d + wahl([1, 2, 3]);
      return luecken(Z('Die Figur liegt auf dem Raster.', 'Ein Feld ist 1 cm breit.', `Der Halbkreis ist ${n2t(fH(r))} cm² groß.`, 'Rechteck: {{a}} cm · {{d}} cm = {{R}} cm²', 'ganze Figur: A = {{A}} cm²'),
        { a: lk(a, [[a + r, SF]]), d: lk(d, [[r, RD]]), R: lk(a * d, [[2 * a + 2 * d, UF]]), A: lk(L1(rund(a * d + fH(r), 4)), [[rund(a * d + 2 * fH(r), 4), HG]]) }, hZ2F,
        { bild: { ...figurBild([rechteck(1, 1, a, d), halb([a + 1, r + 1], r, -90)], []), raster: true, b: a + r + 2, h: d + 2 }, nachweis: [RG('{{a}} · {{d}} = {{R}}', `{{R}} + ${n2t(fH(r))} = {{A}}`), FIG('inhalt', 'A')] }); },
    () => { const r = wahl([2, 1, 10]), d = 2 * r, a = d + wahl([2, 3, 5]);
      return tabelle(Z('Ein Beet besteht aus einem Rechteck und einem Halbkreis.', `Der Halbkreis hat den Radius ${r} m.`, 'Ergänze die Tabelle.', MIT314), ['Teil', 'Flächeninhalt'], [['Rechteck', L('R')], ['Halbkreis', L('H')], ['ganzes Beet', L('A')]],
        { R: lk(a * d, [[2 * a + 2 * d, UF]]), H: lk(L1(fH(r)), [[p3(r * r), HG], [fH(d), RD]]), A: lk(L1(rund(a * d + fH(r), 4)), [[rund(a * d + p3(r * r), 4), HG]]) }, hZ2F,
        { bild: rechtsHalb(a, d, 'm'), nachweis: [RG(`${a} · ${d} = {{R}}`, `3,14 · ${r} · ${r} : 2 = {{H}}`, '{{R}} + {{H}} = {{A}}'), FIG('inhalt', 'A')] }); },
  ]);
  const hZ2G = H('G', 'Angesetzte Teile zählst du dazu. Ein Loch oder einen Ausschnitt ziehst du ab.',
    ['Rechteck 10 cm und 5 cm mit rundem Loch (r = 1 cm): 50 cm² − 3,14 cm² = 46,86 cm².', 'Viertelkreis mit r = 2 cm: 3,14 · 2² cm² : 4 = 3,14 cm².'], 'Überlege zuerst: Welche Teile kommen dazu, welche fallen weg? Schreibe für jedes Teil eine Rechnung auf.');
  S(Z2, 'G', [
    () => { const r = wahl([1, 2, 10]), a = 2 * r + wahl([3, 4, 6]) * (r === 10 ? 5 : 1), b = 2 * r + wahl([1, 2]) * (r === 10 ? 5 : 1), K = p3(r * r);
      return luecken(Z('Ein Rechteck hat ein rundes Loch.', 'Berechne den Flächeninhalt der farbigen Figur.', MIT314, `Rechteck: ${a} · ${b} = {{R}} cm²`, `Kreis: 3,14 · ${r}² = {{K}} cm²`, 'A = {{A}} cm²'),
        { R: lk(a * b, [[2 * a + 2 * b, UF]]), K: lk(L1(K), [[p3(2 * r), UF]]), A: lk(L1(rund(a * b - K, 4)), [[rund(a * b + K, 4), SF]]) }, hZ2G,
        { bild: figurBild([rechteck(0, 0, a, b), { m: [a / 2, b / 2], r, stil: 'loch' }], [mass([0, 0], [a, 0], a), mass([0, b], [0, 0], b), { p: [a / 2, b / 2], q: [a / 2 + r, b / 2], text: `${r} cm`, linie: true, seite: 1 }]),
          nachweis: [RG(`${a} · ${b} = {{R}}`, `3,14 · ${r}² = {{K}}`, '{{R}} − {{K}} = {{A}}'), FIG('inhalt', 'A')] }); },
    () => { const a = wahl([2, 10, 20, 4]), V = rund(0.785 * a * a, 4);
      return zl(Z('Aus einem Quadrat ist ein Viertelkreis ausgeschnitten.', 'Berechne den Flächeninhalt der farbigen Restfläche.', MIT314), L1(rund(a * a - V, 4)), [[V, SF], [rund(a * a + V, 4), SF], [a * a, SS]], hZ2G,
        { einheit: 'cm²', bild: figurBild([rechteck(0, 0, a, a), viertel([0, 0], a, 0, { stil: 'loch' })], [mass([0, a], [a, a], a)]), nachweis: [FIG('inhalt')] }); },
    () => { const a = wahl([2, 10, 20, 4]), V = rund(0.785 * a * a, 4);
      return luecken(Z('Die Figur besteht aus einem Quadrat und einem Viertelkreis.', 'Berechne den Flächeninhalt.', MIT314, `Quadrat: ${a}² = {{Q}} cm²`, `Viertelkreis: 3,14 · ${a}² : 4 = {{V}} cm²`, 'A = {{A}} cm²'),
        { Q: lk(a * a, [[4 * a, UF], [2 * a, 'kreis-quadrat-doppelt']]), V: lk(L1(V), [[p3(a * a), HG]]), A: lk(L1(rund(a * a + V, 4)), [[rund(a * a - V, 4), SF]]) }, hZ2G,
        { bild: figurBild([rechteck(0, 0, a, a), viertel([a, 0], a, 0)], [mass([0, 0], [a, 0], a), mass([0, a], [0, 0], a)]), nachweis: [RG(`${a}² = {{Q}}`, `3,14 · ${a}² : 4 = {{V}}`, '{{Q}} + {{V}} = {{A}}'), FIG('inhalt', 'A')] }); },
    () => { const r = wahl([2, 10, 1]), k = r === 10 ? 5 : 1, a = 2 * r + 4 * k, b = 2 * r + 2 * k, K = p3(r * r);
      return aw(Z('Ein Rechteck hat ein rundes Loch.', `Der Kreis ist ${n2t(K)} cm² groß.`, 'Welche Rechnung ergibt den Flächeninhalt der farbigen Figur?'),
        [opt(`${a} cm · ${b} cm − ${n2t(K)} cm²`, true), opt(`${a} cm · ${b} cm + ${n2t(K)} cm²`, false, SF), opt(`${a} cm · ${b} cm`, false, SS)], hZ2G,
        { bild: figurBild([rechteck(0, 0, a, b), { m: [a / 2, b / 2], r, stil: 'loch' }], [mass([0, 0], [a, 0], a), mass([0, b], [0, 0], b)]), nachweis: [FIG('inhalt')] }); },
    () => { const r = wahl([1, 2]), a = 2 * r + wahl([2, 3, 4]), h = r + wahl([1, 2, 1.5]), T = fH(r);
      return zl(Z(`Eine Mauer der Burg ist ${a} m breit und ${n2t(h)} m hoch.`, `Das Tor ist ein Halbkreis mit dem Radius ${r} m.`, 'Wie groß ist die Mauerfläche ohne das Tor?', MIT314), L1(rund(a * h - T, 4)), [[rund(a * h + T, 4), SF], [rund(a * h - 2 * T, 4), HG], [a * h, SS]], hZ2G,
        { einheit: 'm²', bild: figurBild([rechteck(0, 0, a, h), halb([a / 2, 0], r, 0, { stil: 'loch' })], [mass([0, h], [a, h], a, 'm'), mass([a, 0], [a, h], h, 'm')], 'm'), nachweis: [FIG('inhalt')] }); },
    () => { const [a, r] = wahl([[10, 5], [4, 2], [20, 10], [8, 4]]), Hk = fH(r), A = rund(a * a + Hk, 4);
      return luecken(Z('Eine Figur besteht aus einem Quadrat und einem Halbkreis.', `Die Figur ist ${n2t(A)} cm² groß.`, `Der Halbkreis ist ${n2t(Hk)} cm² groß.`, 'Wie lang ist die Seite vom Quadrat?', `Quadrat: ${n2t(A)} cm² − ${n2t(Hk)} cm² = {{Q}} cm²`, 'a = {{a}} cm'),
        { Q: lk(a * a, [[rund(A + Hk, 4), SF]]), a: lk(a, [[(a * a) / 2, 'kreis-wurzel-vergessen'], [(a * a) / 4, 'kreis-wurzel-vergessen']]) }, hZ2G,
        { bild: figurBild([rechteck(0, 0, a, a), halb([a, a / 2], r, -90)], [mass([0, 0], [a, 0], null)]), nachweis: [RG(`${n2t(A)} − ${n2t(Hk)} = {{Q}}`, '{{a}}² = {{Q}}')] }); },
  ]);
  const hZ2M = H('M', 'Zerlege die Figur in bekannte Teilflächen oder ergänze sie zu einer einfachen Figur und ziehe ab. Zwei gleiche Halbkreise sind zusammen ein Kreis.', 'Schreibe zuerst einen Plan auf: Welche Teilflächen addierst du, welche ziehst du ab? Rechne alle Längen in dieselbe Einheit um.');
  S(Z2, 'M', [
    () => { const b = wahl([120, 140, 160, 180]), h = wahl([1.5, 1.8, 2.1, 2.4]), B = b / 100;
      return zp(Z('Ein Rundbogenfenster besteht aus einem Rechteck und einem Halbkreis.', `Es ist ${b} cm breit, das Rechteck ist ${n2t(h)} m hoch.`, 'Berechne die Glasfläche in Quadratmetern.', RUNDE), (p) => B * h + (p * B * B) / 8, [[(p) => B * h + (p * B * B) / 4, HG], [(p) => B * h + (p * B * B) / 2, RD], [(p) => b * h + (p * b * b) / 8, EV]], hZ2M,
        { einheit: 'm²', bild: obenHalb(B, h, 'm', [`${b} cm`, h]), nachweis: [FIG('inhalt')] }); },
    () => { const l = wahl([1.2, 1.4, 1.6, 1.8]), d = wahl([0.8, 1, 1.2, 0.6]);
      return zp(Z('Eine Tischplatte besteht aus einem Rechteck und zwei Halbkreisen.', 'Berechne ihren Flächeninhalt.', RUNDE), (p) => l * d + (p * d * d) / 4, [[(p) => l * d + p * d * d, RD], [(p) => l * d + (p * d * d) / 8, SS], [(p) => 2 * l + p * d, UF]], hZ2M,
        { einheit: 'm²', bild: stadion(l, d, 'm'), nachweis: [FIG('inhalt')] }); },
    () => { const a = wahl([8, 10, 12, 15, 20]);
      return zp(Z('Aus einem quadratischen Blech wird der größte mögliche Kreis ausgeschnitten.', 'Berechne den Flächeninhalt des Abfalls.', RUNDE), (p) => a * a - (p * a * a) / 4, [[(p) => (p * a * a) / 4, SF], [(p) => Math.abs(a * a - p * a * a), RD], [(p) => 4 * a - p * a, UF]], hZ2M,
        { einheit: 'cm²', bild: figurBild([rechteck(0, 0, a, a), { m: [a / 2, a / 2], r: a / 2, stil: 'loch' }], [mass([0, 0], [a, 0], a)]), nachweis: [FIG('inhalt')] }); },
    () => { const d = wahl([4, 6, 8]), a = d + wahl([4, 6, 8]);
      return zp(Z('Aus einem Rechteck sind links und rechts zwei Halbkreise ausgeschnitten.', 'Berechne den Flächeninhalt der farbigen Figur.', RUNDE), (p) => a * d - (p * d * d) / 4, [[(p) => a * d - (p * d * d) / 8, SS], [(p) => a * d + (p * d * d) / 4, SF], [(p) => Math.abs(a * d - p * d * d), RD]], hZ2M,
        { einheit: 'cm²', bild: figurBild([rechteck(0, 0, a, d), halb([0, d / 2], d / 2, -90, { stil: 'loch' }), halb([a, d / 2], d / 2, 90, { stil: 'loch' })], [mass([0, d], [a, d], a), mass([0, 0], [0, d], d, 'cm', { seite: 1, bei: 0.5 })]), nachweis: [FIG('inhalt')] }); },
    () => { const a = wahl([12, 14, 15, 18]), b = wahl([8, 9, 10]), d = wahl([3, 4, 5]);
      return zp(Z(`Ein rechteckiger Garten ist ${a} m lang und ${b} m breit.`, `In der Mitte steht ein runder Brunnen mit dem Durchmesser ${d} m.`, 'Der Rest wird Rasen.', 'Berechne die Rasenfläche.', RUNDE), (p) => a * b - (p * d * d) / 4, [[(p) => a * b - p * d * d, RD], [(p) => a * b + (p * d * d) / 4, SF], [(p) => a * b - p * d, UF]], hZ2M,
        { einheit: 'm²', bild: figurBild([rechteck(0, 0, a, b), { m: [a / 2, b / 2], r: d / 2, stil: 'loch' }], [mass([0, 0], [a, 0], a, 'm'), mass([0, b], [0, 0], b, 'm'), { p: [a / 2 - d / 2, b / 2], q: [a / 2 + d / 2, b / 2], text: `${d} m`, linie: true, seite: 1, bei: 0.5 }], 'm'), nachweis: [FIG('inhalt')] }); },
    () => { const l = wahl([90, 100, 105, 110]), d = wahl([60, 64, 68, 70]);
      return lueckenP(Z(`Im Heft: Ein Sportplatz besteht aus einem Rechteck (${l} m lang, ${d} m breit) und zwei Halbkreisen an den kurzen Seiten.`, 'Skizziere den Platz und zerlege ihn in Teilflächen.', 'Berechne den Flächeninhalt.', RUNDE, 'Kontrollwert: A ≈ {{A}} m²'),
        { A: LP((p) => l * d + (p * d * d) / 4, [[(p) => l * d + p * d * d, RD], [(p) => l * d + (p * d * d) / 8, SS]]) }, hZ2M, { nachweis: [WERT(`${l} · ${d} + π · ${d / 2}²`, 'A')] }); },
  ]);
  const hZ2E = H('E', 'Manche Flächen berechnest du nur als Differenz: Ergänze zu einer bekannten Figur und ziehe ab. Bleibt π stehen, ist das Ergebnis genau.');
  S(Z2, 'E', [
    () => { const a = wahl([4, 6, 8, 10, 12]);
      return zp(Z(`In einem Quadrat (a = ${a} cm) liegen zwei Viertelkreise um gegenüberliegende Ecken.`, 'Ihre Bögen schließen eine Linse ein.', 'Berechne den Flächeninhalt der Linse.', RUNDE), (p) => a * a * (p / 2 - 1), [[(p) => (p * a * a) / 2, SS], [(p) => a * a - (p * a * a) / 4, SF], [(p) => a * a * (p / 4 - 0.5), SS]], hZ2E,
        { einheit: 'cm²', bild: { art: 'vieleck', einheit: 'cm', figuren: [{ teile: [rechteck(0, 0, a, a)] }], masse: [mass([0, 0], [a, 0], a)], boegen: [{ m: [0, 0], r: a, von: 0, bis: 90 }, { m: [a, a], r: a, von: 180, bis: 270 }] },
          nachweis: [WERT(`${a}² · (π : 2 − 1)`), FREI('Zwei Viertelkreise überdecken das Quadrat, die Linse doppelt: 2 · π · a² : 4 − a².')] }); },
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return zp(Z(`Vier gleich große Kreise (r = ${r} cm) berühren sich.`, 'Ihre Mittelpunkte bilden ein Quadrat.', 'Berechne den Flächeninhalt der Lücke zwischen den Kreisen.', RUNDE), (p) => 4 * r * r - p * r * r, [[(p) => 16 * r * r - 4 * p * r * r, SS], [(p) => p * r * r, SF], [(p) => r * r - (p * r * r) / 4, RD]], hZ2E,
        { einheit: 'cm²', bild: { art: 'vieleck', einheit: 'cm', figuren: [{ teile: [{ m: [r, r], r }, { m: [3 * r, r], r }, { m: [r, 3 * r], r }, { m: [3 * r, 3 * r], r }, { ecken: [[r, r], [3 * r, r], [3 * r, 3 * r], [r, 3 * r]], stil: 'geist' }] }], masse: [{ p: [r, r], q: [0, r], text: `${r} cm`, linie: true, seite: -1 }] },
          nachweis: [WERT(`(2 · ${r})² − π · ${r}²`), FREI('Quadrat der Mittelpunkte minus vier Viertelkreise.')] }); },
    () => { const a = wahl([4, 6, 8, 10]), r = a / 2;
      return wahl1(Z(`Aus einem Quadrat (a = ${a} cm) wird der größte mögliche Kreis ausgeschnitten.`, 'Gib den Flächeninhalt der Restfläche genau an.'), `(${a * a} − ${r * r}π) cm²`, [[`(${a * a} − ${a * a}π) cm²`, RD], [`(${a * a} − ${a}π) cm²`, UF], [`(${4 * a} − ${r * r}π) cm²`, UF]], hZ2E,
        { bild: figurBild([rechteck(0, 0, a, a), { m: [r, r], r, stil: 'loch' }], [mass([0, 0], [a, 0], a)]), nachweis: [FIG('inhalt')] }); },
    () => { const b = wahl([4, 6, 8]), h = b + wahl([1, 3, 5]), kk = kind(), f = r1(b * h + (PI * b * b) / 4);
      return TR(urteil(Z('Die Figur besteht aus einem Rechteck und einem Halbkreis.', `${kk} rechnet für den Flächeninhalt: ${b} · ${h} + π · ${b / 2}² ≈ ${n2t(f)} cm²`, 'Beurteile die Rechnung.'), f, r1(b * h + (PI * b * b) / 8), HG,
        [[r1(b * h + (PI * b * b) / 2), RD], [r1(b * h), SS]], hZ2E, { term: `${b} · ${h} + π · ${b / 2}² : 2`, bild: obenHalb(b, h) }, 'cm²')); },
    () => aw(Z('In einem Quadrat mit der Seitenlänge a liegt der größte mögliche Kreis.', 'Welchen Anteil der Quadratfläche bedeckt der Kreis?'),
      [opt('Immer π : 4, also etwa 78,5 %.', true), opt('Immer π : 2, also mehr als die ganze Fläche.', false, RD), opt('Immer 3 : 4, also genau 75 %.', false, PV), opt('Das hängt von der Seitenlänge a ab.', false, SF)], hZ2E,
      { bild: figurBild([{ ecken: [[0, 0], [4, 0], [4, 4], [0, 4]], stil: 'geist' }, { m: [2, 2], r: 2 }], [mass([0, 0], [4, 0], 'a', 'cm', { seite: -1 })]), nachweis: [RG('π : 4 ≈ 0,785'), FREI('π · (a : 2)² : a² = π : 4; a kürzt sich weg.')] }),
    () => { const [a, b, c] = wahl([[6, 8, 10], [3, 4, 5], [9, 12, 15], [5, 12, 13]]), w = (Math.atan2(a, -b) * 180) / Math.PI;
      return luecken(Z(`Im Heft: Über den Seiten eines rechtwinkligen Dreiecks (Katheten ${a} cm und ${b} cm) stehen Halbkreise, wie im Bild.`, 'Der rote Bogen ist der Halbkreis über der längsten Seite.', 'Die zwei Möndchen liegen außerhalb dieses Halbkreises.', 'Berechne den Flächeninhalt beider Möndchen zusammen und vergleiche mit dem Dreieck.', 'Kontrollwert: {{A}} cm²'),
        { A: lk((a * b) / 2, [[a * b, SS], [rund((PI * c * c) / 8, 1), SF]]) }, hZ2E,
        { bild: { ...figurBild([{ ecken: [[0, 0], [b, 0], [0, a]] }, halb([b / 2, 0], b / 2, 180), halb([0, a / 2], a / 2, 90)], []), boegen: [{ m: [b / 2, a / 2], r: c / 2, von: rund(w, 2), bis: rund(w + 180, 2) }] },
          nachweis: [WERT(`${a} · ${b} : 2`, 'A'), RG(`π · ${n2t(a / 2)}² : 2 + π · ${n2t(b / 2)}² : 2 + ${a} · ${b} : 2 − π · ${n2t(c / 2)}² : 2 = ${a} · ${b} : 2`), FREI('Möndchen des Hippokrates: Die beiden Möndchen sind zusammen so groß wie das Dreieck (Satz des Pythagoras).')] }); },
  ]);
}
