// Aufgaben zu 9.7.1 „Zylinder und Pyramide im Schrägbild“ (S1 Zylinder, S2 Pyramide) nach ADR 0084.
// Gezeichnet wird nur im Heft (je eine Heftaufgabe auf G und M mit Kontrollwerten). In der App wählen die Kinder richtige Bilder aus,
// finden Fehler in Schrägbildern und bestimmen Längen im Bild: Der Kreis wird zur Ellipse, so breit wie der Durchmesser und halb so hoch;
// Kanten nach hinten sind im Winkel von 45° halb so lang, Breiten und Höhen bleiben in wahrer Länge.

import { S, H, Z, L, wahl, mische, kind, luecken, tabelle, lk, zl, wahl1, opt, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, WERT, FREI, bildkarten,
  RD, EG, EK, TV, VK, SS, SF, zylBild, pyrBild, quadrat, rechteckG, sechseck, bau, zylT } from './9-7-gemeinsam.mjs';

const S1 = '9.7.1-S1', S2 = '9.7.1-S2';
const dreieckG = (a) => { const t = Math.round(((a * Math.sqrt(3)) / 2) * 1000) / 1000; return [[a / 2, 0], [a, t], [0, t]]; };

export function schraegbild9() {
  // ================= S1: Zylinder im Schrägbild =================
  const hS1F = H('F', 'Im Schrägbild wird der Kreis zur Ellipse: so breit wie der Durchmesser und halb so hoch. Die hintere Hälfte des Bodens ist verdeckt und wird gestrichelt.',
    ['r = 2 cm: d = 4 cm. Die Ellipse ist 4 cm breit und 2 cm hoch.', 'r = 3 cm, h_K = 5 cm: Die beiden senkrechten Linien sind 5 cm lang.'], 'Zeichne zuerst die untere Ellipse, dann die obere genau darüber.');
  S(S1, 'F', [
    () => { const r = wahl([1.5, 2, 2.5]), h = wahl([3, 4]);
      return bildkarten(Z('Welches Bild ist ein richtiges Schrägbild eines Zylinders?', 'Kreuze es an.'),
        [[zylBild(r, h, 'cm', { zeige: '' }), true], [zylBild(r, h, 'cm', { zeige: '', deckel: 'kreis' }), false, EK], [zylBild(r, h, 'cm', { zeige: '', verdeckt: 'durchgezogen' }), false, VK]], hS1F,
        { nachweis: [FREI('Kreis als Ellipse, die hintere Hälfte des Bodens gestrichelt: Nur ein Bild hat beides.')] }); },
    () => aw(Z('Ein Zylinder wird im Schrägbild gezeichnet.', 'Wie zeichnest du die Kreise?'),
      [opt('Als Ellipse, so breit wie der Durchmesser und halb so hoch.', true), opt('Als Kreis mit dem Durchmesser.', false, EK), opt('Als Quadrat, so breit wie der Durchmesser.', false)], hS1F,
      { bild: zylBild(2, 3, 'cm', { zeige: '' }), nachweis: [FREI('Schräg von oben gesehen erscheint der Kreis gestaucht: als Ellipse.')] }),
    () => { const d = wahl([4, 6, 8, 10]);
      return luecken(Z(`Ein Zylinder hat den Durchmesser d = ${d} cm.`, 'Im Schrägbild ist der Kreis eine Ellipse.', 'Sie ist {{b}} cm breit.', 'Sie ist {{t}} cm hoch.'),
        { b: lk(d, [[d / 2, RD]]), t: lk(d / 2, [[d, EK]]) }, hS1F, { bild: zylBild(d / 2, wahl([3, 4, 5]), 'cm', { zeige: 'd' }), nachweis: [WERT(d, 'b'), WERT(`${d} : 2`, 't')] }); },
    () => aw(Z('Welche Linie zeichnest du im Schrägbild eines Zylinders gestrichelt?'),
      [opt('Die hintere Hälfte der unteren Ellipse.', true), opt('Die vordere Hälfte der unteren Ellipse.', false), opt('Die beiden senkrechten Linien.', false, VK)], hS1F,
      { bild: zylBild(2, 4, 'cm', { zeige: '' }), nachweis: [FREI('Die hintere Hälfte des Bodens liegt hinter dem Mantel.')] }),
    () => { const r = wahl([2, 3, 4]), h = wahl([5, 6, 7]);
      return wahl1(Z(`Ein Zylinder hat r = ${r} cm und h_K = ${h} cm.`, 'Wie lang zeichnest du die beiden senkrechten Linien im Schrägbild?'), `${h} cm`, [[`${n2t(h / 2)} cm`, TV], [`${2 * r} cm`, RD]], hS1F,
        { bild: zylBild(r, h, 'cm', { zeige: 'rh' }), nachweis: [FREI('Höhen bleiben im Schrägbild so lang wie in Wirklichkeit.')] }); },
    () => aw(Z('Aus welchen Teilen besteht die Oberfläche eines Zylinders?'),
      [opt('Aus zwei Kreisen und einem Mantel.', true), opt('Aus einem Kreis und einem Mantel.', false, EG), opt('Aus zwei Kreisen und vier Rechtecken.', false)],
      // Version 0.113 (ADR 0097, Audit 8–10 S017): Der Tipp erklärt die Oberfläche, nicht das Schrägbild.
      H('F', 'Die Oberfläche ist alles, was man von außen anfassen kann: Boden, Deckel und die Seite dazwischen.',
        ['Eine Dose: Boden und Deckel sind Kreise, das Etikett rundherum ist der Mantel.', 'Ein Quader: Seine Oberfläche besteht aus sechs Rechtecken.'],
        'Zähle die Flächen: Was ist unten, was ist oben, was ist rundherum?'),
      { bild: zylBild(2, 3, 'cm', { zeige: '' }), nachweis: [FREI('Boden und Deckel sind Kreise, dazwischen liegt der gebogene Mantel.')] }),
  ]);
  const hS1G = H('G', 'Ellipse: Breite = d, Höhe = d : 2. Die senkrechten Linien sind h_K lang. Das ganze Bild ist h_K + d : 2 hoch (oben und unten je eine halbe Ellipse).',
    ['r = 3 cm, h_K = 5 cm: Ellipse 6 cm breit, 3 cm hoch. Bild insgesamt 5 cm + 3 cm = 8 cm hoch.', 'd = 4 cm, h_K = 6 cm: Ellipse 4 cm breit, 2 cm hoch. Bild 8 cm hoch.'],
    'Zeichne zuerst die Mittelpunkte der beiden Ellipsen im Abstand h_K übereinander.');
  S(S1, 'G', [
    () => { const r = wahl([1.5, 2, 2.5, 3, 3.5]);
      return luecken(Z(`Ein Zylinder hat den Radius r = ${n2t(r)} cm.`, 'Wie groß zeichnest du die Ellipse im Schrägbild?', 'Breite: {{b}} cm', 'Höhe: {{t}} cm'),
        { b: lk(L1(2 * r), [[r, RD]]), t: lk(L1(r), [[2 * r, EK], [r / 2, RD]]) }, hS1G, { bild: zylBild(r, 3, 'cm', { zeige: 'r' }), nachweis: [WERT(`2 · ${n2t(r)}`, 'b'), WERT(n2t(r), 't')] }); },
    () => { const r = wahl([1, 1.5, 2]), h = wahl([3, 4, 5]);
      return bildkarten(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${h} cm.`, 'Welches Schrägbild passt?'),
        [[zylBild(r, h, 'cm', { zeige: '' }), true], [zylBild(2 * r, h, 'cm', { zeige: '' }), false, RD], [zylBild(r, h, 'cm', { zeige: '', deckel: 'kreis' }), false, EK]], hS1G,
        { nachweis: [FREI('Alle Bilder sind maßstäblich: Nur ein Bild hat die richtige Breite und eine Ellipse.')] }); },
    () => { const r = wahl([2, 2.5, 3]), h = wahl([4, 5, 6]);
      return luecken(Z('Im Heft: Zeichne einen Zylinder im Schrägbild.', `Er hat r = ${n2t(r)} cm und h_K = ${h} cm.`, 'Zeichne die Ellipsen so breit wie der Durchmesser und halb so hoch.', 'Stricheln nicht vergessen.',
        'Kontrollwert: Die Ellipsen sind {{b}} cm breit und {{t}} cm hoch.', 'Kontrollwert: Das ganze Bild ist {{g}} cm hoch.'),
        { b: lk(L1(2 * r), [[r, RD]]), t: lk(L1(r), [[2 * r, EK]]), g: lk(L1(h + r), [[h, SS], [h + 2 * r, EK]]) }, hS1G,
        { nachweis: [WERT(`2 · ${n2t(r)}`, 'b'), WERT(n2t(r), 't'), WERT(`${h} + ${n2t(r)}`, 'g'), FREI('Das Schrägbild zeichnet das Kind im Heft; geprüft werden die Maße.')] }); },
    () => { const liste = mische([['Die obere Ellipse wird ganz durchgezogen.', true], ['Die hintere Hälfte der unteren Ellipse wird gestrichelt.', true], ['Die Ellipse ist so hoch wie der Durchmesser.', false, EK],
      ['Die senkrechten Linien sind so lang wie die Körperhöhe.', true], ['Die senkrechten Linien zeichnet man halb so lang.', false, TV]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS1G, { nachweis: [FREI('Ellipse: Breite d, Höhe d : 2; Höhen in wahrer Länge; nur der hintere Boden ist verdeckt.')] }); },
    () => { const r = wahl([1.5, 2, 2.5]), h = wahl([3, 4]);
      return bildkarten(Z('Nur ein Schrägbild ist richtig gezeichnet.', 'Kreuze es an.'),
        [[zylBild(r, h, 'cm', { zeige: '' }), true], [zylBild(r, h, 'cm', { zeige: '', verdeckt: 'durchgezogen' }), false, VK], [zylBild(r, h, 'cm', { zeige: '', deckel: 'kreis' }), false, EK]], hS1G,
        { nachweis: [FREI('Ein Bild zeigt den verdeckten Boden durchgezogen, eines zeichnet die Kreise als Kreise.')] }); },
    () => { const r = wahl([2, 3, 4]), h = wahl([5, 6, 7]);
      return wahl1(Z(`Ein Schrägbild eines Zylinders ist insgesamt ${h + r} cm hoch.`, `Die Ellipsen sind ${2 * r} cm breit.`, 'Wie groß ist die Körperhöhe?'), `${h} cm`, [[`${h + r} cm`, SF], [`${h - r} cm`, EK]], hS1G,
        { nachweis: [WERT(`${h + r} − ${2 * r} : 2`)] }); },
  ]);
  const hS1M = H('M', 'Ellipse: Breite = d, Höhe = d : 2 = r. Bildhöhe = h_K + r. Bei einem Rohr ist oben eine zweite, kleinere Ellipse für das Loch.',
    'Rechne alle Maße zuerst in dieselbe Einheit um.');
  S(S1, 'M', [
    () => { const d = wahl([35, 45, 55, 65]);
      return luecken(Z(`Ein Zylinder hat den Durchmesser d = ${d} mm.`, 'Wie groß zeichnest du die Ellipse im Schrägbild in Zentimetern?', 'Breite: {{b}} cm', 'Höhe: {{t}} cm'),
        { b: lk(L1(d / 10), [[d / 20, RD], [d, 'einheit-verlangt']]), t: lk(L1(d / 20), [[d / 10, EK]]) }, hS1M, { nachweis: [WERT(`${d} : 10`, 'b'), WERT(`${d} : 20`, 't')] }); },
    () => { const d = wahl([4, 6, 8]), h = wahl([3, 4, 5]), kk = kind();
      return aw(Z(`Ein Zylinder hat d = ${d} cm und h_K = ${h} cm.`, `${kk} zeichnet im Schrägbild die Ellipse ${d} cm breit und ${d} cm hoch.`, 'Beurteile.'),
        [opt(`Falsch. Die Ellipse ist nur ${n2t(d / 2)} cm hoch.`, true), opt('Richtig. Der Kreis ist überall gleich breit.', false, EK), opt(`Falsch. Die Ellipse ist nur ${n2t(d / 2)} cm breit.`, false, RD)], hS1M,
        { bild: zylBild(d / 2, h, 'cm', { zeige: '', deckel: 'kreis' }), nachweis: [FREI('Im Schrägbild ist die Ellipse halb so hoch wie breit.')] }); },
    () => { const r = wahl([1.5, 2.5, 3.5]), h = wahl([4.5, 5.5, 6]);
      return luecken(Z(`Im Heft: Zeichne das Schrägbild eines Zylinders mit d = ${n2t(2 * r)} cm und h_K = ${n2t(h)} cm.`, 'Zeichne die Ellipsen in ein Rechteck aus Breite und Höhe der Ellipse.',
        'Kontrollwert: Das Rechteck um die Ellipse ist {{b}} cm breit und {{t}} cm hoch.', 'Kontrollwert: Das ganze Bild ist {{g}} cm hoch.'),
        { b: lk(L1(2 * r), [[r, RD]]), t: lk(L1(r), [[2 * r, EK]]), g: lk(L1(h + r), [[h, SS], [h + 2 * r, EK]]) }, hS1M,
        { nachweis: [WERT(n2t(2 * r), 'b'), WERT(`${n2t(2 * r)} : 2`, 't'), WERT(`${n2t(h)} + ${n2t(2 * r)} : 2`, 'g'), FREI('Das Schrägbild zeichnet das Kind im Heft; geprüft werden die Maße.')] }); },
    () => { const liste = mische([['Die Ellipse ist so breit wie der Durchmesser.', true], ['Die Ellipse ist halb so hoch wie breit.', true], ['Die Körperhöhe zeichnet man halb so lang.', false, TV],
      ['Der Mantel hat im Schrägbild zwei senkrechte Randlinien.', true], ['Die obere Ellipse ist teilweise gestrichelt.', false, VK]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS1M, { nachweis: [FREI('Regeln für das Schrägbild eines Zylinders.')] }); },
    () => { const r = wahl([2, 2.5]), h = wahl([3, 4]), i = r - wahl([0.5, 1]);
      return bildkarten(Z('Welches Bild zeigt ein Rohr?', 'Kreuze es an.'),
        [[bau([zylT([0, 0], 0, r, h, { innen: i })], [], 'cm'), true], [zylBild(r, h, 'cm', { zeige: '' }), false], [bau([zylT([0, 0], 0, r, h, { innen: i })], [], 'cm', { deckel: 'kreis' }), false, EK]], hS1M,
        { nachweis: [FREI('Ein Rohr hat oben eine Öffnung (innere Ellipse) und ist als Schrägbild mit Ellipsen gezeichnet.')] }); },
    () => { const r = wahl([2, 3, 3.5]), h = wahl([6, 7, 8]);
      return zl(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${h} cm.`, 'Wie hoch wird sein Schrägbild insgesamt, vom tiefsten bis zum höchsten Punkt?'), L1(h + r), [[h, SS], [h + 2 * r, EK], [h + r / 2, TV]], hS1M,
        { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'rh' }), nachweis: [WERT(`${h} + ${n2t(r)}`)] }); },
  ]);
  const hS1E = H('E', 'Ellipse: Breite d, Höhe d : 2. Bildhöhe = h_K + d : 2. Nur Strecken nach hinten werden verkürzt.');
  S(S1, 'E', [
    () => aw(Z('Warum wird der Kreis im Schrägbild als Ellipse gezeichnet?'),
      [opt('Man sieht ihn schräg von oben; dabei erscheint er nach hinten verkürzt.', true), opt('Weil ein Zylinder oben und unten Ellipsen hat.', false, EK), opt('Weil Kreise im Heft schwer zu zeichnen sind.', false)], hS1E,
      { nachweis: [FREI('Im Schrägbild werden Strecken nach hinten verkürzt, auch die Tiefe des Kreises.')] }),
    () => { const r = wahl([3, 4, 5]), h = wahl([6, 7, 9]);
      return zl(Z(`Das Schrägbild eines Zylinders ist ${h + r} cm hoch und ${2 * r} cm breit.`, 'Wie groß ist die Körperhöhe des Zylinders?'), h, [[h + r, SF], [h - r, EK], [h + r / 2, RD]], hS1E,
        { einheit: 'cm', nachweis: [WERT(`${h + r} − ${2 * r} : 2`)] }); },
    () => { const r = wahl([1.5, 2]), h = wahl([3, 4]);
      return bildkarten(Z('Nur ein Schrägbild ist richtig gezeichnet.', 'Kreuze es an.'),
        [[zylBild(r, h, 'cm', { zeige: '' }), true], [zylBild(r, h, 'cm', { zeige: '', verdeckt: 'durchgezogen' }), false, VK], [zylBild(r, h, 'cm', { zeige: '', deckel: 'kreis' }), false, EK],
          [zylBild(r, h, 'cm', { zeige: '', verdeckt: 'ohne' }), false, VK]], hS1E,
        { nachweis: [FREI('Ellipse statt Kreis und gestrichelter hinterer Boden: nur ein Bild hat beides.')] }); },
    () => { const [a, b] = mische(wahl([[[1, 7], [4, 5]], [[2, 6], [5, 4]], [[1, 8], [4, 6]]])), A = a[1] + a[0], B = b[1] + b[0];
      const hoch = A > B ? 'A' : 'B', tief = A > B ? 'B' : 'A';
      return aw(Z(`Zylinder A hat r = ${a[0]} cm und h_K = ${a[1]} cm.`, `Zylinder B hat r = ${b[0]} cm und h_K = ${b[1]} cm.`, 'Welches Schrägbild ist insgesamt höher?'),
        [opt(`Das von ${hoch}: ${Math.max(A, B)} cm gegen ${Math.min(A, B)} cm.`, true), opt(`Das von ${tief}, weil seine Körperhöhe größer ist.`, false, SS), opt('Beide sind gleich hoch.', false)], hS1E,
        { nachweis: [WERT(`${a[1]} + ${a[0]}`), WERT(`${b[1]} + ${b[0]}`)] }); },
    () => { const D = wahl([8, 10, 12]), d = D - wahl([2, 4]);
      return luecken(Z(`Ein Rohr hat außen den Durchmesser ${D} cm und innen ${d} cm.`, 'Wie groß zeichnest du die innere Ellipse oben im Schrägbild?', 'Breite: {{b}} cm', 'Höhe: {{t}} cm'),
        { b: lk(d, [[D, SF], [d / 2, RD]]), t: lk(d / 2, [[d, EK], [D / 2, SF]]) }, hS1E,
        { bild: bau([zylT([0, 0], 0, D / 2, 6, { innen: d / 2 })], [], 'cm'), nachweis: [WERT(d, 'b'), WERT(`${d} : 2`, 't')] }); },
    () => { const liste = mische([['Zwei Zylinder mit gleichem Radius haben gleich breite Schrägbilder.', true], ['Ein doppelt so hoher Zylinder hat ein doppelt so hohes Schrägbild.', false, SS],
      ['Die Ellipse eines Zylinders mit d = 6 cm ist 3 cm hoch.', true], ['Bei einem liegenden Zylinder werden die Kreise zu senkrechten Ellipsen.', false]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS1E, { nachweis: [FREI('Breite = d; Bildhöhe = h_K + r, also nicht doppelt; liegender Zylinder: die Kreise stehen vorn und hinten und bleiben Kreise.')] }); },
  ]);

  // ================= S2: Pyramide im Schrägbild =================
  const hS2F = H('F', 'Kanten nach hinten zeichnest du im Winkel von 45° und halb so lang. Breiten und Höhen bleiben gleich lang. Die Spitze steht über dem Mittelpunkt der Grundfläche.',
    ['Grundkante nach hinten 4 cm: im Bild 2 cm lang, schräg im Winkel von 45°.', 'h_K = 5 cm: im Bild 5 cm, senkrecht über dem Mittelpunkt.'],
    'Zeichne zuerst die Grundfläche als Schrägbild, dann die Diagonalen. Über ihrem Schnittpunkt liegt die Spitze.');
  S(S2, 'F', [
    () => { const a = wahl([3, 4]), h = wahl([4, 5]);
      return bildkarten(Z('Welches Bild ist ein richtiges Schrägbild einer quadratischen Pyramide?', 'Kreuze es an.'),
        [[pyrBild(quadrat(a), h, 'cm', { zeige: [] }), true], [pyrBild(quadrat(a), h, 'cm', { zeige: [], verdeckt: 'durchgezogen' }), false, VK], [pyrBild(quadrat(a), h, 'cm', { zeige: [], tiefe: 1 }), false, TV]], hS2F,
        { nachweis: [FREI('Richtig: Kanten nach hinten halb so lang, verdeckte Kanten gestrichelt.')] }); },
    () => luecken(Z('Eine quadratische Pyramide hat', '{{e}} Ecken,', '{{k}} Kanten und', '{{f}} Flächen.'), { e: lk(5, [[4, SS]]), k: lk(8, [[4, SS]]), f: lk(5, [[4, SS]]) }, hS2F,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: [] }), nachweis: [WERT('4 + 1', 'e'), WERT('4 + 4', 'k'), WERT('1 + 4', 'f')] }),
    () => { const t = wahl([4, 6, 8]);
      return luecken(Z(`Eine Kante der Grundfläche läuft nach hinten und ist ${t} cm lang.`, 'Im Schrägbild zeichnest du sie {{l}} cm lang,', 'im Winkel von {{w}}°.'),
        { l: lk(t / 2, [[t, TV]]), w: lk(45, [[90, TV]]) }, hS2F, { bild: pyrBild(quadrat(t), 5, 'cm', { zeige: ['a'] }), nachweis: [WERT(`${t} : 2`, 'l'), WERT(45, 'w')] }); },
    () => aw(Z('Wo steht die Spitze einer geraden quadratischen Pyramide?'),
      [opt('Genau über dem Mittelpunkt der Grundfläche.', true), opt('Genau über einer Ecke der Grundfläche.', false), opt('Genau über der Mitte der vorderen Kante.', false)], hS2F,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: ['hK'] }), nachweis: [FREI('Die Körperhöhe trifft die Grundfläche im Schnittpunkt der Diagonalen.')] }),
    () => { const a = wahl([3, 4, 6]), h = wahl([5, 6, 7]);
      return wahl1(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, 'Wie lang zeichnest du die Körperhöhe im Schrägbild?'), `${h} cm`, [[`${n2t(h / 2)} cm`, TV], [`${a} cm`, SF]], hS2F,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [FREI('Senkrechte Strecken bleiben im Schrägbild gleich lang.')] }); },
    () => aw(Z('Welche Kanten der Pyramide sind im Bild verdeckt?'),
      [opt('AD, CD und DS', true), opt('AB, BC und BS', false), opt('AS, BS, CS und DS', false, VK)], hS2F,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: [], namen: true }), nachweis: [FREI('Die Ecke D liegt hinten links; alle Kanten an D liegen hinter dem Körper.')] }),
  ]);
  const hS2G = H('G', 'Strecken nach hinten: halb so lang, im Winkel von 45°. Breiten und Höhen: in wahrer Länge. Den Fußpunkt der Höhe findest du als Schnittpunkt der Diagonalen.',
    ['Rechteck a = 6 cm, b = 4 cm (b nach hinten): b im Bild 2 cm. h_K = 5 cm bleibt 5 cm.', 'Quadrat a = 4 cm: Kanten nach hinten im Bild 2 cm.'],
    'Zeichne die Grundfläche, dann die Diagonalen, dann die Körperhöhe senkrecht nach oben.');
  S(S2, 'G', [
    () => { const a = wahl([4, 6, 8]), b = wahl([4, 6, 10]), h = wahl([5, 6]);
      return luecken(Z(`Eine rechteckige Pyramide hat h_K = ${h} cm.`, `Die Kante a = ${a} cm läuft nach rechts, b = ${b} cm nach hinten.`, 'Wie lang zeichnest du die Strecken im Schrägbild?', 'a: {{a}} cm', 'b: {{b}} cm', 'h_K: {{h}} cm'),
        { a: lk(a, [[a / 2, TV]]), b: lk(b / 2, [[b, TV]]), h: lk(h, [[h / 2, TV]]) }, hS2G, { nachweis: [WERT(a, 'a'), WERT(`${b} : 2`, 'b'), WERT(h, 'h')] }); },
    () => { const a = wahl([4, 6]), b = wahl([3, 4]), h = wahl([4, 5]);
      return bildkarten(Z(`Eine rechteckige Pyramide hat a = ${a} cm, b = ${b} cm und h_K = ${h} cm.`, 'Welches Schrägbild ist richtig?'),
        [[pyrBild(rechteckG(a, b), h, 'cm', { zeige: [] }), true], [pyrBild(rechteckG(a, b), h, 'cm', { zeige: [], tiefe: 1 }), false, TV], [pyrBild(rechteckG(a, b), h, 'cm', { zeige: [], verdeckt: 'durchgezogen' }), false, VK]], hS2G,
        { nachweis: [FREI('Kanten nach hinten halb so lang, verdeckte Kanten gestrichelt.')] }); },
    () => { const a = wahl([4, 5, 6]), h = wahl([5, 6, 7]);
      return luecken(Z('Im Heft: Zeichne eine quadratische Pyramide im Schrägbild.', `Sie hat a = ${a} cm und h_K = ${h} cm.`, 'Zeichne die Diagonalen der Grundfläche dünn ein.',
        'Kontrollwert: Die Kanten nach hinten sind im Bild {{t}} cm lang.', 'Kontrollwert: Die Spitze liegt {{s}} cm über dem Schnittpunkt der Diagonalen.', 'Kontrollwert: Du hast {{v}} Kanten gestrichelt.'),
        { t: lk(L1(a / 2), [[a, TV]]), s: lk(h, [[h / 2, TV]]), v: lk(3, [[4, VK], [0, VK]]) }, hS2G,
        { nachweis: [WERT(`${a} : 2`, 't'), WERT(h, 's'), WERT(3, 'v'), FREI('Das Schrägbild zeichnet das Kind im Heft; geprüft werden die Maße. Verdeckt sind die drei Kanten an der hinteren linken Ecke.')] }); },
    () => aw(Z('Wie findest du im Schrägbild den Punkt, über dem die Spitze steht?'),
      [opt('Als Schnittpunkt der beiden Diagonalen der Grundfläche.', true), opt('Als Mitte der vorderen Grundkante.', false), opt('Als hintere rechte Ecke der Grundfläche.', false)], hS2G,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: ['hK'] }), nachweis: [FREI('Bei Quadrat und Rechteck halbieren sich die Diagonalen im Mittelpunkt.')] }),
    () => { const a = wahl([3, 4]), h = wahl([4, 5, 6]);
      return bildkarten(Z('Nur ein Schrägbild einer quadratischen Pyramide ist richtig.', 'Kreuze es an.'),
        [[pyrBild(quadrat(a), h, 'cm', { zeige: [] }), true], [pyrBild(quadrat(a), h, 'cm', { zeige: [], tiefe: 1 }), false, TV], [pyrBild(quadrat(a), h, 'cm', { zeige: [], verdeckt: 'durchgezogen' }), false, VK]], hS2G,
        { nachweis: [FREI('Ein Bild hat volle Tiefe, eines zeigt verdeckte Kanten durchgezogen.')] }); },
    () => { const kk = kind();
      return aw(Z(`${kk} sagt: „Im Schrägbild einer Pyramide hat jede Kante zur Spitze ihre wahre Länge.“`, 'Beurteile.'),
        [opt('Falsch. Nur Breiten und Höhen behalten ihre wahre Länge.', true), opt('Richtig. Nur die Grundfläche wird verkürzt.', false, TV),
          opt('Falsch. Jede Strecke wird im Schrägbild halb so lang.', false, TV)], hS2G, { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: [], namen: true }), nachweis: [FREI('Seitenkanten laufen auch nach hinten und werden deshalb verzerrt.')] }); },
  ]);
  const hS2M = H('M', 'Kanten nach hinten: halb so lang, 45°. Eine Pyramide mit n Ecken unten hat n + 1 Ecken, 2 · n Kanten und n + 1 Flächen.',
    'Lege fest, welche Kante nach rechts und welche nach hinten läuft. Nur die nach hinten wird halbiert.');
  S(S2, 'M', [
    () => tabelle(Z('Ergänze die Tabelle.'), ['Pyramide', 'Ecken', 'Kanten', 'Flächen'], [['dreieckig', L('a'), L('b'), L('c')], ['quadratisch', '5', '8', '5'], ['sechseckig', L('d'), L('e'), L('f')]],
      { a: lk(4, [[3, SS]]), b: lk(6, [[3, SS]]), c: lk(4, [[3, SS]]), d: lk(7, [[6, SS]]), e: lk(12, [[6, SS]]), f: lk(7, [[6, SS]]) }, hS2M,
      { bild: pyrBild(dreieckG(4), 5, 'cm', { zeige: [] }), nachweis: [WERT('3 + 1', 'a'), WERT('2 · 3', 'b'), WERT('3 + 1', 'c'), WERT('6 + 1', 'd'), WERT('2 · 6', 'e'), WERT('6 + 1', 'f')] }),
    () => { const a = wahl([6, 8, 10]), b = wahl([4, 6]), h = wahl([5, 7]);
      return aw(Z(`Eine rechteckige Pyramide hat a = ${a} cm (nach rechts), b = ${b} cm (nach hinten) und h_K = ${h} cm.`, 'Wie lang zeichnest du a, b und h_K im Schrägbild?'),
        [opt(`${a} cm, ${n2t(b / 2)} cm und ${h} cm`, true), opt(`${a} cm, ${b} cm und ${h} cm`, false, TV), opt(`${n2t(a / 2)} cm, ${n2t(b / 2)} cm und ${h} cm`, false, TV), opt(`${a} cm, ${n2t(b / 2)} cm und ${n2t(h / 2)} cm`, false, TV)], hS2M,
        { nachweis: [WERT(`${b} : 2`)] }); },
    () => { const a = wahl([6, 8]), b = wahl([4, 6]), h = wahl([5, 6, 7]);
      return luecken(Z(`Im Heft: Zeichne das Schrägbild einer rechteckigen Pyramide mit a = ${a} cm (nach rechts), b = ${b} cm (nach hinten) und h_K = ${h} cm.`, 'Beschrifte die Ecken mit A, B, C, D und S.',
        'Kontrollwert: b ist im Bild {{b}} cm lang.', 'Kontrollwert: Die Spitze liegt {{s}} cm über dem Schnittpunkt der Diagonalen.', 'Kontrollwert: Du hast {{v}} Kanten gestrichelt.'),
        { b: lk(b / 2, [[b, TV]]), s: lk(h, [[h / 2, TV]]), v: lk(3, [[4, VK], [0, VK]]) }, hS2M,
        { nachweis: [WERT(`${b} : 2`, 'b'), WERT(h, 's'), WERT(3, 'v'), FREI('Das Schrägbild zeichnet das Kind im Heft; geprüft werden die Maße.')] }); },
    () => { const liste = mische([['Kanten nach hinten werden im Winkel von 45° gezeichnet.', true], ['Die Körperhöhe wird im Schrägbild halb so lang.', false, TV], ['Verdeckte Kanten werden gestrichelt.', true],
      ['Die Spitze liegt über dem Schnittpunkt der Diagonalen.', true], ['Alle Seitenkanten sind im Schrägbild gleich lang.', false]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS2M, { nachweis: [FREI('Regeln für das Schrägbild einer Pyramide; Seitenkanten erscheinen verschieden lang.')] }); },
    () => { const a = wahl([3, 4]), h = wahl([4, 5]);
      return bildkarten(Z('Nur ein Schrägbild zeigt eine gerade quadratische Pyramide richtig.', 'Kreuze es an.'),
        [[pyrBild(quadrat(a), h, 'cm', { zeige: [] }), true], [pyrBild(quadrat(a), h, 'cm', { zeige: [], spitze: [a / 2, 0] }), false], [pyrBild(quadrat(a), h, 'cm', { zeige: [], tiefe: 1 }), false, TV],
          [pyrBild(quadrat(a), h, 'cm', { zeige: [], verdeckt: 'durchgezogen' }), false, VK]], hS2M,
        { nachweis: [FREI('Spitze über der Mitte, Tiefe halbiert, verdeckte Kanten gestrichelt: nur ein Bild hat alles.')] }); },
    () => { const a = wahl([5, 6, 7, 9]);
      return luecken(Z(`Im Schrägbild einer quadratischen Pyramide ist die Kante nach hinten ${n2t(a / 2)} cm lang gezeichnet.`, 'Wie lang ist die Grundkante wirklich?', 'a = {{a}} cm', 'G = {{g}} cm²'),
        { a: lk(a, [[a / 2, TV]]), g: lk(a * a, [[(a * a) / 4, TV], [a * a / 2, TV]]) }, hS2M, { nachweis: [WERT(`2 · ${n2t(a / 2)}`, 'a'), WERT(`${a} · ${a}`, 'g')] }); },
  ]);
  const hS2E = H('E', 'Wahre Länge haben nur Strecken parallel zur Zeichenebene: Breiten und Höhen. Nach hinten: halb so lang, 45°. Die Spitze liegt h_K über dem Fußpunkt der Höhe.');
  S(S2, 'E', [
    () => aw(Z('Welche Strecke an einer quadratischen Pyramide hat im Schrägbild ihre wahre Länge?'),
      [opt('Die Körperhöhe h_K.', true), opt('Die Seitenkante s.', false), opt('Die Grundkante, die nach hinten läuft.', false, TV), opt('Die Diagonale der Grundfläche.', false)], hS2E,
      { bild: pyrBild(quadrat(4), 5, 'cm', { zeige: ['hK'] }), nachweis: [FREI('h_K ist senkrecht, also parallel zur Zeichenebene.')] }),
    () => { const a = wahl([2, 2.5]), h = wahl([4, 5]);
      return bildkarten(Z('Nur ein Schrägbild einer Sechseckpyramide ist richtig.', 'Kreuze es an.'),
        [[pyrBild(sechseck(a), h, 'cm', { zeige: [] }), true], [pyrBild(sechseck(a), h, 'cm', { zeige: [], tiefe: 1 }), false, TV], [pyrBild(sechseck(a), h, 'cm', { zeige: [], verdeckt: 'durchgezogen' }), false, VK],
          [pyrBild(sechseck(a), h, 'cm', { zeige: [], verdeckt: 'ohne' }), false, VK]], hS2E,
        { nachweis: [FREI('Tiefe halbiert und verdeckte Kanten gestrichelt.')] }); },
    () => { const n = wahl([5, 7, 8, 10]);
      return luecken(Z(`Eine Pyramide hat ${2 * n} Kanten.`, 'Ihre Grundfläche hat {{n}} Ecken.', 'Die Pyramide hat {{e}} Ecken und {{f}} Flächen.'),
        { n: lk(n, [[2 * n, SS]]), e: lk(n + 1, [[n, SS]]), f: lk(n + 1, [[n, SS]]) }, hS2E, { nachweis: [WERT(`${2 * n} : 2`, 'n'), WERT(`${n} + 1`, 'e'), WERT(`${n} + 1`, 'f')] }); },
    () => { const a = wahl([4, 5]), kk = kind();
      return aw(Z(`${kk} zeichnet eine gerade quadratische Pyramide und setzt die Spitze über die Mitte der vorderen Grundkante.`, 'Beurteile.'),
        [opt('Falsch. Die Spitze gehört über den Schnittpunkt der Diagonalen.', true), opt('Richtig. So sieht man die Spitze am besten.', false), opt('Falsch. Die Spitze gehört über eine Ecke.', false)], hS2E,
        { bild: pyrBild(quadrat(a), 5, 'cm', { zeige: [], spitze: [a / 2, 0] }), nachweis: [FREI('Bei einer geraden Pyramide steht die Spitze über dem Mittelpunkt der Grundfläche.')] }); },
    () => { const a = wahl([4, 6, 8]), h = wahl([6, 7, 8]);
      return zl(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, 'Im Schrägbild: Wie hoch liegt die Spitze über der vorderen Grundkante?'), L1(h + a / 4), [[h, SS], [h + a / 2, TV]], hS2E,
        { einheit: 'cm', bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'] }), nachweis: [WERT(`${h} + ${a} : 2 : 2`)] }); },
    () => { const liste = mische([['Die Ecke hinten links ist im Schrägbild einer quadratischen Pyramide verdeckt.', true], ['Eine quadratische Grundfläche erscheint im Schrägbild als Parallelogramm.', true],
      ['Eine doppelt so hohe Pyramide hat ein doppelt so hohes Schrägbild.', false, SS], ['Im Schrägbild sind alle vier Seitendreiecke gleich groß.', false]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS2E, { nachweis: [FREI('Die Ecke D liegt hinter dem Körper; das Quadrat wird zum Parallelogramm; Bildhöhe h_K + a : 4; Dreiecke vorn und hinten werden verschieden verzerrt.')] }); },
  ]);
}
