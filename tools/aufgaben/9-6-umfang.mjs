// Aufgaben zu 9.6.1 „Kreisumfang“ (U1, U2) nach ADR 0083.
// U1: den Umfang aus Radius oder Durchmesser berechnen. U2: aus dem Umfang Durchmesser und Radius berechnen, Räder und Umdrehungen.
// F und G rechnen mit π ≈ 3,14 und runden Zahlen, M und E mit Taschenrechner und π-Taste (eine Stelle nach dem Komma).

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR,
  RD, PV, UF, UP, SS, SF, EV, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, tabelleP, RG, KR, WERT, PAARE, FREI, kreisBild, rasterKreis, zweiKreise } from './9-6-gemeinsam.mjs';

const U1 = '9.6.1-U1', U2 = '9.6.1-U2';

export function umfang9() {
  // ================= U1: Umfang berechnen =================
  const hU1F = H('F', 'Der Umfang ist π-mal so lang wie der Durchmesser: u = π · d. Der Durchmesser ist doppelt so lang wie der Radius.',
    ['d = 4 cm: u = 3,14 · 4 cm = 12,56 cm.', 'd = 3 cm: u = 3,14 · 3 cm = 9,42 cm.'], 'Suche zuerst den Durchmesser. Nimm ihn dann mit 3,14 mal.');
  S(U1, 'F', [
    () => { const d = wahl([10, 20, 30, 100, 50, 200]);
      return luecken(Z('Berechne den Umfang des Kreises.', MIT314, 'u = π · d', 'u = 3,14 · {{d}} cm', 'u = {{u}} cm'), { d: lk(d, [[d / 2, RD]]), u: lk(L1(p3(d)), [[p3(d / 2), RD], [d, PV]]) }, hU1F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [RG('3,14 · {{d}} = {{u}}'), KR('umfang', { d }, 'u')] }); },
    () => { const r = wahl([5, 10, 15, 25, 50, 100]);
      return luecken(Z('Im Bild steht der Radius.', 'Berechne den Umfang.', MIT314, 'd = 2 · r = {{d}} cm', 'u = 3,14 · d = {{u}} cm'), { d: lk(2 * r, [[r, RD]]), u: lk(L1(p3(2 * r)), [[p3(r), RD], [2 * r, PV]]) }, hU1F,
        { bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [RG(`2 · ${r} = {{d}}`, '3,14 · {{d}} = {{u}}'), KR('umfang', { r }, 'u')] }); },
    () => { const r = wahl([5, 10, 15, 20, 50]);
      return aw(Z('Im Bild steht der Radius.', 'Welche Rechnung ergibt den Umfang?'), [opt(`3,14 · ${2 * r} cm`, true), opt(`3,14 · ${r} cm`, false, RD), opt(`${r} cm · ${r} cm`, false, PV)], hU1F,
        { bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [KR('umfang', { r })] }); },
    () => { const r = wahl([2, 3, 5]);
      return luecken(Z('Der Kreis liegt auf dem Raster.', 'Ein Feld ist 1 cm breit.', 'Lies ab und rechne.', MIT314, 'r = {{r}} cm', 'd = {{d}} cm', 'u = {{u}} cm'), { r: lk(r, [[2 * r, RD]]), d: lk(2 * r, [[r, RD]]), u: lk(L1(p3(2 * r)), [[p3(r), RD], [2 * r, PV]]) }, hU1F,
        { bild: rasterKreis(r, 'cm', { zeige: 'r' }), nachweis: [RG('2 · {{r}} = {{d}}', '3,14 · {{d}} = {{u}}'), KR('umfang', { r }, 'u')] }); },
    () => { const r = wahl([5, 10, 50]), d2 = wahl([30, 200, 2].filter((x) => x !== 2 * r));
      return tabelle(Z('Im Bild siehst du Kreis A.', 'Ergänze die Tabelle.', MIT314), ['Kreis', 'Radius', 'Durchmesser', 'Umfang'], [['A', `${r} cm`, L('d'), L('u')], ['B', L('r'), `${d2} cm`, L('v')]],
        { d: lk(2 * r, [[r, RD]]), u: lk(L1(p3(2 * r)), [[p3(r), RD]]), r: lk(d2 / 2, [[2 * d2, RD]]), v: lk(L1(p3(d2)), [[p3(d2 / 2), RD], [p3(2 * d2), RD]]) }, hU1F,
        { bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [RG(`2 · ${r} = {{d}}`, `${d2} : 2 = {{r}}`), KR('umfang', { r }, 'u'), KR('umfang', { d: d2 }, 'v')] }); },
    () => { const d = wahl([1, 2, 3]), was = wahl([['Ein runder Tisch', 'die Tischkante'], ['Ein rundes Beet', 'der Rand vom Beet'], ['Ein runder Teppich', 'der Rand vom Teppich']]);
      return zl(Z(`${was[0]} hat den Durchmesser ${d} m.`, `Wie lang ist ${was[1]} außen herum?`, MIT314), L1(p3(d)), [[p3(d / 2), RD], [p3(2 * d), RD], [d, PV]], hU1F,
        { einheit: 'm', bild: kreisBild(d / 2, 'm', { zeige: 'd', punkt: false }), nachweis: [KR('umfang', { d })] }); },
  ]);
  const hU1G = H('G', 'Mit dem Durchmesser: u = π · d. Mit dem Radius: u = 2 · π · r.',
    ['r = 2 cm: u = 2 · 3,14 · 2 cm = 12,56 cm.', 'r = 3 cm: u = 2 · 3,14 · 3 cm = 18,84 cm.'], 'Prüfe zuerst: Ist der Radius oder der Durchmesser gegeben? Beim Radius rechnest du zuerst mal 2.');
  S(U1, 'G', [
    () => { const r = wahl([2.5, 1.5, 0.5, 4.5, 3.5, 7.5]);
      return zl(Z('Im Bild steht der Radius.', 'Berechne den Umfang.', MIT314), L1(p3(2 * r)), [[p3(r), RD], [p3(r * r), UF], [2 * r, PV]], hU1G, { einheit: 'cm', bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [KR('umfang', { r })] }); },
    () => { const d = wahl([1.5, 2.5, 0.5, 4.5, 3.5, 1.2]);
      return luecken(Z(`Ein Kreis hat den Durchmesser d = ${n2t(d)} m.`, 'Berechne den Umfang.', MIT314, `u = 3,14 · ${n2t(d)} m`, 'u = {{u}} m'), { u: lk(L1(p3(d)), [[p3(d / 2), RD], [p3(2 * d), RD]]) }, hU1G, { nachweis: [RG(`3,14 · ${n2t(d)} = {{u}}`), KR('umfang', { d }, 'u')] }); },
    () => { const p = mische([['d = 10 cm', 31.4], ['r = 10 cm', 62.8], ['d = 5 cm', 15.7], ['r = 1 cm', 6.28], ['d = 3 cm', 9.42], ['r = 2 cm', 12.56], ['d = 30 cm', 94.2]]).slice(0, 4);
      return zuordnen(Z('Ordne jedem Kreis seinen Umfang zu.', MIT314), p.map(([l, u]) => [l, `u = ${n2t(u)} cm`]), hU1G, { nachweis: [PAARE] }); },
    () => { const d = wahl([40, 50, 60, 30, 20]);
      return zl(Z(`Ein Riesenrad hat den Durchmesser ${d} m.`, 'Eine Gondel fährt einmal ganz herum.', 'Wie lang ist ihr Weg?', MIT314), L1(p3(d)), [[p3(d / 2), RD], [p3(2 * d), RD], [d, PV]], hU1G,
        { einheit: 'm', bild: kreisBild(d / 2, 'm', { zeige: 'd' }), nachweis: [KR('umfang', { d })] }); },
    () => { const r = wahl([5, 10, 15, 20, 2.5]), kk = kind();
      return aw(Z(`Ein Kreis hat den Radius r = ${n2t(r)} cm.`, `${kk} rechnet: u = 3,14 · ${n2t(r)} cm = ${n2t(p3(r))} cm`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. ${kk} hat nur den Radius genommen. Richtig ist u = ${n2t(p3(2 * r))} cm.`, true), opt('Richtig. Der Umfang ist π mal Radius.', false, RD), opt(`Falsch. Der Radius gehört ins Quadrat. Richtig ist u = ${n2t(p3(r * r))} cm.`, false, UF)], hU1G,
        { nachweis: [KR('umfang', { r })] }); },
    () => { const d = wahl([2, 3, 4]), k = wahl([2, 3]), wort = k === 2 ? 'doppelt' : 'dreimal';
      return aw(Z(`Kreis B hat einen ${wort} so langen Durchmesser wie Kreis A.`, 'Vergleiche die Umfänge.'),
        [opt(`Der Umfang von B ist ${wort} so lang.`, true), opt(`Der Umfang von B ist ${k === 2 ? 'viermal' : 'neunmal'} so lang.`, false, UF), opt('Beide Umfänge sind gleich lang.', false, PV)], hU1G,
        { bild: zweiKreise(d / 2, (k * d) / 2, 'cm', 'd'), nachweis: [RG(`3,14 · ${k * d} = ${k} · 3,14 · ${d}`), FREI('u = π · d: Der Umfang wächst wie der Durchmesser.')] }); },
  ]);
  const hU1M = H('M', 'u = π · d oder u = 2 · π · r. Nimm die π-Taste und runde erst das Endergebnis.', 'Prüfe, ob der Radius oder der Durchmesser gegeben ist. Achte auf die Einheit, in der das Ergebnis stehen soll.');
  S(U1, 'M', [
    () => { const r = zz(12, 95) / 10;
      return zp(Z(`Ein Kreis hat den Radius r = ${n2t(r)} cm.`, 'Berechne den Umfang.', RUNDE), (p) => 2 * p * r, [[(p) => p * r, RD], [(p) => p * r * r, UF]], hU1M, { einheit: 'cm', nachweis: [KR('umfang', { r })] }); },
    () => { const d = wahl([45, 65, 80, 120, 150, 35, 55]);
      return zp(Z(`Ein Rad hat den Durchmesser d = ${d} cm.`, 'Berechne den Umfang in Metern.', RUNDE), (p) => (p * d) / 100, [[(p) => p * d, EV], [(p) => (2 * p * d) / 100, RD]], hU1M,
        { einheit: 'm', bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KR('umfang', { d }, null, { mal: 0.01 })] }); },
    () => { const n = zz(3, 6), d = wahl([0.4, 0.6, 0.8, 1.2]);
      return zp(Z(`Ein Seil wird ${n}-mal um einen Baumstamm gewickelt.`, `Der Stamm hat den Durchmesser ${n2t(d)} m.`, 'Wie lang muss das Seil mindestens sein?', RUNDE), (p) => n * p * d, [[(p) => p * d, SS], [(p) => (n * p * d) / 2, RD]], hU1M,
        { einheit: 'm', nachweis: [KR('umfang', { d }, null, { mal: n })] }); },
    () => { const r = zz(15, 60) / 10, d2 = zz(25, 90) / 5;
      return tabelleP(Z('Ergänze die Tabelle.', 'Runde die Umfänge auf eine Stelle nach dem Komma.'), ['Kreis', 'Radius', 'Durchmesser', 'Umfang'], [['A', `${n2t(r)} cm`, L('d'), L('u')], ['B', L('r'), `${n2t(d2)} cm`, L('v')]],
        { d: lk(L1(2 * r), [[r / 2, RD]]), u: LP((p) => 2 * p * r, [[(p) => p * r, RD]]), r: lk(L1(d2 / 2), [[2 * d2, RD]]), v: LP((p) => p * d2, [[(p) => 2 * p * d2, RD], [(p) => (p * d2) / 2, RD]]) }, hU1M,
        { nachweis: [RG(`2 · ${n2t(r)} = {{d}}`, `${n2t(d2)} : 2 = {{r}}`), KR('umfang', { r }, 'u'), KR('umfang', { d: d2 }, 'v')] }); },
    () => { const l = wahl([9, 12, 15, 18, 14]), n = wahl([2, 3, 5, 10]);
      return zp(Z(`Der Sekundenzeiger einer Wanduhr ist ${l} cm lang.`, `Welchen Weg legt seine Spitze in ${n} Minuten zurück?`, RUNDE), (p) => n * 2 * p * l, [[(p) => 2 * p * l, SS], [(p) => n * p * l, RD]], hU1M,
        { einheit: 'cm', bild: kreisBild(l, 'cm', { zeige: 'r' }), nachweis: [KR('umfang', { r: l }, null, { mal: n })] }); },
    () => { const liste = mische([['Der Umfang ist etwas mehr als dreimal so lang wie der Durchmesser.', true], ['Wird der Radius verdoppelt, dann verdoppelt sich auch der Umfang.', true], ['Der Umfang ist π-mal so lang wie der Radius.', false, RD],
      ['Bei doppeltem Durchmesser ist der Umfang viermal so lang.', false, UF], ['Der Umfang ist etwas mehr als sechsmal so lang wie der Radius.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hU1M); },
  ]);
  const hU1E = H('E', 'u = 2 · π · r. Bleibt π im Ergebnis stehen, ist das Ergebnis genau.');
  S(U1, 'E', [
    () => { const [name, r] = wahl([['Die Erde', 6371], ['Der Mond', 1737], ['Der Mars', 3390], ['Die Venus', 6052]]);
      return zp(Z(`${name} hat am Äquator etwa den Radius ${r} km.`, 'Berechne die Länge des Äquators.', RUNDE), (p) => 2 * p * r, [[(p) => p * r, RD], [(p) => 4 * p * r, RD]], hU1E, { einheit: 'km', nachweis: [KR('umfang', { r })] }); },
    () => { const r = wahl([3, 5, 6, 7, 9, 11, 13]);
      return wahl1(Z(`Ein Kreis hat den Radius r = ${r} cm.`, 'Gib den Umfang genau an, als Vielfaches von π.'), `${2 * r}π cm`, [[`${r}π cm`, RD], [`${r * r}π cm`, UF], [`${4 * r}π cm`, RD]], hU1E, { nachweis: [KR('umfang', { r })] }); },
    () => { const d = zz(7, 29);
      return lueckenP(Z(`Ein Kreis hat den Durchmesser d = ${d} cm.`, 'Gib den Umfang genau als Vielfaches von π an und als gerundete Zahl.', RUNDE, 'u = {{k}} · π cm', 'u ≈ {{u}} cm'), { k: lk(d, [[2 * d, RD]]), u: LP((p) => p * d, [[(p) => 2 * p * d, RD]]) }, hU1E,
        { nachweis: [RG('{{k}} · π ≈ {{u}}'), KR('umfang', { d }, 'u')] }); },
    () => { const v = wahl([1, 2, 5, 10]);
      return zp(Z('Ein Seil liegt straff um den Äquator der Erde (r = 6371 km).', `Es wird um ${v} m verlängert und überall gleich weit vom Boden abgehoben.`, 'Wie hoch liegt es dann über dem Boden?', 'Gib das Ergebnis in Zentimetern an.', RUNDE),
        (p) => (100 * v) / (2 * p), [[(p) => (100 * v) / p, RD], [(p) => 100 * v, PV]], hU1E, { einheit: 'cm', nachweis: [WERT(`${v} · 100 : (2 · π)`), FREI('Der Radius wächst um Verlängerung : (2 · π), wie groß die Kugel auch ist.')] }); },
    () => { const r = zz(25, 80) / 10, kk = kind(), b = r1(PI * r * r);
      return TR(urteil(Z(`Ein Kreis hat den Radius r = ${n2t(r)} cm.`, `${kk} rechnet für den Umfang: π · ${n2t(r)}² ≈ ${n2t(b)} cm`, 'Beurteile die Rechnung.'), b, r1(2 * PI * r), UF, [[r1(PI * r), RD], [r1(4 * PI * r), RD]], hU1E, { term: `2 · π · ${n2t(r)}` }, 'cm')); },
    () => aw(Z('Ein Kreis hat den Radius r.', 'Der Radius wird um 1 m verlängert.', 'Um wie viel wächst der Umfang?'),
      [opt('Immer um 2π m, also um etwa 6,28 m.', true), opt('Immer um 1 m.', false, PV), opt('Immer um π m, also um etwa 3,14 m.', false, RD), opt('Das hängt vom Radius r ab.', false, UF)], hU1E,
      { nachweis: [RG('2 · π ≈ 6,28'), FREI('2 · π · (r + 1) − 2 · π · r = 2 · π')] }),
  ]);

  // ================= U2: Durchmesser und Radius aus dem Umfang, Räder =================
  const hU2F = H('F', 'Der Umfang durch π ergibt den Durchmesser: d = u : π. Der Radius ist die Hälfte davon.',
    ['u = 12,56 cm: d = 12,56 cm : 3,14 = 4 cm.', 'u = 9,42 cm: d = 9,42 cm : 3,14 = 3 cm.'], 'Teile den Umfang durch 3,14. Du bekommst den Durchmesser.');
  const dF = () => wahl([10, 20, 30, 100, 5, 2, 50]);
  S(U2, 'F', [
    () => { const d = dF(), u = n2t(p3(d));
      return luecken(Z(`Der Kreis hat den Umfang u = ${u} cm.`, 'Berechne den Durchmesser.', MIT314, 'd = u : π', `d = ${u} cm : 3,14`, 'd = {{d}} cm'), { d: lk(d, [[d / 2, RD], [2 * d, RD]]) }, hU2F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'd', frage: 'd' }), nachweis: [RG(`${u} : 3,14 = {{d}}`), KR('d-aus-u', { u: p3(d) }, 'd')] }); },
    () => { const d = wahl([10, 20, 30, 100, 2, 50]), u = n2t(p3(d));
      return luecken(Z(`Der Kreis hat den Umfang u = ${u} cm.`, 'Berechne Durchmesser und Radius.', MIT314, `d = ${u} cm : 3,14 = {{d}} cm`, 'r = d : 2 = {{r}} cm'), { d: lk(d, [[2 * d, RD]]), r: lk(d / 2, [[d, UP], [2 * d, RD]]) }, hU2F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [RG(`${u} : 3,14 = {{d}}`, '{{d}} : 2 = {{r}}'), KR('r-aus-u', { u: p3(d) }, 'r')] }); },
    () => { const d = dF(), u = n2t(p3(d));
      return aw(Z(`Der Kreis hat den Umfang u = ${u} cm.`, 'Welche Rechnung ergibt den Durchmesser?'), [opt(`${u} cm : 3,14`, true), opt(`${u} cm · 3,14`, false, UF), opt(`${u} cm : 3,14 : 2`, false, RD)], hU2F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'd', frage: 'd' }), nachweis: [KR('d-aus-u', { u: p3(d) })] }); },
    () => { const d = wahl([50, 100, 20, 30, 10]);
      return zl(Z(`Ein Rad hat den Durchmesser ${d} cm.`, 'Es dreht sich einmal ganz herum.', 'Wie weit rollt es dabei?', MIT314), L1(p3(d)), [[p3(d / 2), RD], [d, PV], [p3(2 * d), RD]], hU2F,
        { einheit: 'cm', bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KR('umfang', { d })] }); },
    () => { const [d1, d2] = mische([10, 20, 30, 100, 2]).slice(0, 2);
      return tabelle(Z('Im Bild siehst du Kreis A.', 'Ergänze die Tabelle.', MIT314), ['Kreis', 'Umfang', 'Durchmesser', 'Radius'], [['A', `${n2t(p3(d1))} cm`, L('a'), L('b')], ['B', `${n2t(p3(d2))} cm`, L('c'), L('d')]],
        { a: lk(d1, [[d1 / 2, RD]]), b: lk(d1 / 2, [[d1, UP]]), c: lk(d2, [[d2 / 2, RD]]), d: lk(d2 / 2, [[d2, UP]]) }, hU2F,
        { bild: kreisBild(d1 / 2, 'cm', { zeige: 'd', frage: 'd' }), nachweis: [KR('d-aus-u', { u: p3(d1) }, 'a'), KR('r-aus-u', { u: p3(d1) }, 'b'), KR('d-aus-u', { u: p3(d2) }, 'c'), KR('r-aus-u', { u: p3(d2) }, 'd')] }); },
    () => { const d = wahl([20, 30, 40, 50, 100]);
      return zl(Z(`Ein Baumstamm hat den Umfang ${n2t(p3(d))} cm.`, 'Wie dick ist der Stamm?', 'Gesucht ist der Durchmesser.', MIT314), d, [[d / 2, RD], [2 * d, RD]], hU2F,
        { einheit: 'cm', bild: kreisBild(d / 2, 'cm', { zeige: 'd', frage: 'd', punkt: false }), nachweis: [KR('d-aus-u', { u: p3(d) })] }); },
  ]);
  const hU2G = H('G', 'Aus dem Umfang: d = u : π und r = d : 2. Bei einer Umdrehung rollt ein Rad genau seinen Umfang weit.',
    ['u = 15,7 cm: d = 15,7 cm : 3,14 = 5 cm. Der Radius ist 2,5 cm.', 'u = 47,1 cm: d = 47,1 cm : 3,14 = 15 cm. Der Radius ist 7,5 cm.'], 'Teile zuerst durch 3,14. Für den Radius teilst du danach durch 2.');
  S(U2, 'G', [
    () => { const d = wahl([5, 15, 25, 3, 7, 9]), u = n2t(p3(d));
      return luecken(Z(`Ein Kreis hat den Umfang u = ${u} cm.`, 'Berechne Durchmesser und Radius.', MIT314, 'd = {{d}} cm', 'r = {{r}} cm'), { d: lk(d, [[2 * d, RD]]), r: lk(L1(d / 2), [[d, UP], [2 * d, RD]]) }, hU2G,
        { nachweis: [RG(`${u} : 3,14 = {{d}}`, '{{d}} : 2 = {{r}}'), KR('r-aus-u', { u: p3(d) }, 'r')] }); },
    () => { const d = wahl([4, 6, 8, 12, 14, 16]);
      return zl(Z(`Der Kreis hat den Umfang u = ${n2t(p3(d))} cm.`, 'Berechne den Radius.', MIT314), d / 2, [[d, UP], [2 * d, RD]], hU2G,
        { einheit: 'cm', bild: kreisBild(d / 2, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [KR('r-aus-u', { u: p3(d) })] }); },
    () => { const d = wahl([0.5, 0.6, 0.7]), n = wahl([10, 100, 1000]), u = p3(d);
      return luecken(Z(`Ein Rad hat den Durchmesser ${n2t(d)} m.`, MIT314, 'Umfang: u = {{u}} m', `Bei ${n} Umdrehungen rollt es {{s}} m weit.`), { u: lk(L1(u), [[p3(d / 2), RD], [p3(2 * d), RD]]), s: lk(L1(Math.round(u * n * 1000) / 1000), [[L1(u), SS]]) }, hU2G,
        { bild: kreisBild(d / 2, 'm', { zeige: 'd' }), nachweis: [RG(`3,14 · ${n2t(d)} = {{u}}`, `${n} · {{u}} = {{s}}`), KR('umfang', { d }, 'u')] }); },
    () => { const u = wahl([2, 2.5, 1.5]), n = wahl([100, 200, 300, 40, 60]), s = u * n;
      return zl(Z(`Ein Rad hat den Umfang ${n2t(u)} m.`, `Es rollt ${s} m weit.`, 'Wie viele Umdrehungen macht es?'), n, [[s * u, SF], [s, SS]], hU2G, { nachweis: [RG(`${s} : ${n2t(u)} = ${n}`)] }); },
    () => { const d = wahl([10, 20, 30, 40]), kk = kind(), u = n2t(p3(d));
      return aw(Z(`Ein Kreis hat den Umfang u = ${u} cm.`, `${kk} rechnet: r = ${u} cm : 3,14 = ${d} cm`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. Das ist der Durchmesser. Der Radius ist ${d / 2} cm.`, true), opt('Richtig. Umfang durch π ergibt den Radius.', false, UP), opt(`Falsch. Das ist erst die Hälfte. Der Radius ist ${2 * d} cm.`, false, RD)], hU2G,
        { nachweis: [KR('r-aus-u', { u: p3(d) })] }); },
    () => { const d = wahl([20, 30, 40]), s = wahl([100, 200, 500]);
      return aw(Z(`Rad A hat den Durchmesser ${d} cm, Rad B hat ${2 * d} cm.`, `Beide Räder rollen ${s} m weit.`, 'Vergleiche die Umdrehungen.'),
        [opt('Rad A macht doppelt so viele Umdrehungen wie Rad B.', true), opt('Rad B macht doppelt so viele Umdrehungen wie Rad A.', false, SF), opt('Beide Räder machen gleich viele Umdrehungen.', false, PV)], hU2G,
        { bild: zweiKreise(d / 2, d, 'cm', 'd'), nachweis: [RG(`3,14 · ${2 * d} = 2 · 3,14 · ${d}`), FREI('Doppelter Umfang: Für dieselbe Strecke reichen halb so viele Umdrehungen.')] }); },
  ]);
  const hU2M = H('M', 'Stelle u = π · d nach d um: d = u : π. Bei n Umdrehungen ist die Strecke n · u.', 'Rechne zuerst alle Längen in dieselbe Einheit um. Runde erst das Endergebnis.');
  S(U2, 'M', [
    () => { const u = zz(150, 900) / 10;
      return zp(Z(`Ein Kreis hat den Umfang u = ${n2t(u)} cm.`, 'Berechne den Durchmesser.', RUNDE), (p) => u / p, [[(p) => u / (2 * p), RD], [(p) => (2 * u) / p, RD]], hU2M, { einheit: 'cm', nachweis: [KR('d-aus-u', { u })] }); },
    () => { const u = zz(40, 160);
      return lueckenP(Z(`Im Heft: Ein kreisrunder Teich hat den Umfang ${u} m.`, 'Skizziere den Teich und stelle die Formel nach dem Radius um.', 'Berechne, wie weit es vom Ufer bis zur Mitte ist.', RUNDE, 'Kontrollwert: r ≈ {{r}} m'), { r: LP((p) => u / (2 * p), [[(p) => u / p, UP]]) }, hU2M,
        { nachweis: [KR('r-aus-u', { u }, 'r')] }); },
    () => { const s = wahl([500, 1000, 2000]), d = wahl([60, 66, 71, 50]);
      return zp(Z(`Ein Fahrrad hat Räder mit dem Durchmesser ${d} cm.`, `Wie viele Umdrehungen macht ein Rad auf ${s} m?`, RUNDE), (p) => s / ((p * d) / 100), [[(p) => s / ((p * d) / 200), RD], [(p) => (p * d) / 100, SF]], hU2M,
        { nachweis: [WERT(`${s} : (π · ${n2t(d / 100)})`)] }); },
    () => { const u1 = zz(20, 60), u2 = zz(61, 120);
      return tabelleP(Z('Ergänze die Tabelle.', 'Runde auf eine Stelle nach dem Komma.'), ['Kreis', 'Umfang', 'Durchmesser', 'Radius'], [['A', `${u1} cm`, L('a'), L('b')], ['B', `${u2} cm`, L('c'), L('d')]],
        { a: LP((p) => u1 / p, [[(p) => u1 / (2 * p), RD]]), b: LP((p) => u1 / (2 * p), [[(p) => u1 / p, UP]]), c: LP((p) => u2 / p, [[(p) => u2 / (2 * p), RD]]), d: LP((p) => u2 / (2 * p), [[(p) => u2 / p, UP]]) }, hU2M,
        { nachweis: [KR('d-aus-u', { u: u1 }, 'a'), KR('r-aus-u', { u: u1 }, 'b'), KR('d-aus-u', { u: u2 }, 'c'), KR('r-aus-u', { u: u2 }, 'd')] }); },
    () => { const d = wahl([32, 28, 40, 36]), n = wahl([150, 250, 400, 80]);
      return zp(Z(`Ein Messrad hat den Durchmesser ${d} cm.`, `Auf dem Weg dreht es sich ${n}-mal.`, 'Wie lang ist der Weg in Metern?', RUNDE), (p) => (n * p * d) / 100, [[(p) => n * p * d, EV], [(p) => (p * d) / 100, SS], [(p) => (2 * n * p * d) / 100, RD]], hU2M,
        { einheit: 'm', nachweis: [KR('umfang', { d }, null, { mal: n / 100 })] }); },
    () => { const n = wahl([30, 40, 50, 60]), k = wahl([2, 3]), wort = k === 2 ? 'halb' : 'ein Drittel';
      return zl(Z(`Das Vorderrad eines Traktors hat einen ${wort} so großen Durchmesser wie das Hinterrad.`, `Das Hinterrad macht ${n} Umdrehungen.`, 'Wie viele Umdrehungen macht das Vorderrad auf derselben Strecke?'), n * k, [[n, SF], [n / k, SF]], hU2M,
        { nachweis: [RG(`${n} · ${k} = ${n * k}`), FREI('Ein kleinerer Umfang braucht für dieselbe Strecke entsprechend mehr Umdrehungen.')] }); },
  ]);
  const hU2E = H('E', 'Überlege, wie Umfang, Durchmesser und Strecke zusammenhängen. Stelle die Formel erst mit Buchstaben um.');
  S(U2, 'E', [
    () => { const [name, u] = wahl([['der Erde', 40075], ['des Mondes', 10921], ['des Mars', 21344]]);
      return zp(Z(`Der Äquator ${name} ist etwa ${u} km lang.`, 'Berechne den Radius.', RUNDE), (p) => u / (2 * p), [[(p) => u / p, UP]], hU2E, { einheit: 'km', nachweis: [KR('r-aus-u', { u })] }); },
    () => { const d = wahl([41, 51, 61]), s = wahl([100, 200, 400]);
      return lueckenP(Z(`Im Heft: Ein Einrad hat ein Rad mit dem Durchmesser ${d} cm.`, `Berechne, wie viele Umdrehungen das Rad auf ${s} m macht.`, 'Schreibe jeden Schritt mit Einheit auf.', RUNDE, 'Kontrollwert: {{n}} Umdrehungen'), { n: LP((p) => s / ((p * d) / 100), [[(p) => s / ((p * d) / 200), RD]]) }, hU2E,
        { nachweis: [WERT(`${s} : (π · ${n2t(d / 100)})`, 'n')] }); },
    () => { const u = zz(200, 900) / 10, kk = kind(), b = r1(u / PI);
      return TR(urteil(Z(`Ein Kreis hat den Umfang u = ${n2t(u)} cm.`, `${kk} rechnet für den Radius: ${n2t(u)} : π ≈ ${n2t(b)} cm`, 'Beurteile die Rechnung.'), b, r1(u / (2 * PI)), UP, [[r1((2 * u) / PI), RD]], hU2E, { term: `${n2t(u)} : (2 · π)` }, 'cm')); },
    () => { const anz = wahl([10, 20, 30]), d = wahl([64, 70, 72]), ein = wahl([2.1, 2.2]);
      return zp(Z(`Ein Fahrradcomputer zählt die Umdrehungen und rechnet mit dem Umfang ${n2t(ein)} m.`, `Das Rad hat aber den Durchmesser ${d} cm.`, `Der Computer zeigt ${anz} km an.`, 'Wie lang ist die Strecke wirklich?', RUNDE),
        (p) => (anz * p * d) / 100 / ein, [[(p) => (anz * ein) / ((p * d) / 100), SF]], hU2E, { einheit: 'km', nachweis: [WERT(`${anz} · π · ${n2t(d / 100)} : ${n2t(ein)}`), FREI('Anzeige durch eingestellten Umfang ist die Zahl der Umdrehungen, mal wahrer Umfang ist die Strecke.')] }); },
    () => { const r = wahl([4, 5, 7, 9, 12, 15]);
      return luecken(Z(`Ein Kreis hat den Umfang u = ${2 * r}π cm.`, 'Bestimme Durchmesser und Radius ohne Taschenrechner.', 'd = {{d}} cm', 'r = {{r}} cm'), { d: lk(2 * r, [[r, RD], [4 * r, RD]]), r: lk(r, [[2 * r, UP]]) }, hU2E,
        { nachweis: [RG(`${2 * r} · π : π = {{d}}`, '{{d}} : 2 = {{r}}')] }); },
    () => { const pz = wahl([10, 20, 50]);
      return aw(Z(`Der Umfang eines Kreises wird um ${pz} % größer.`, 'Wie ändert sich der Durchmesser?'),
        [opt(`Er wird auch um ${pz} % größer.`, true), opt(`Er wird um ${pz / 2} % größer.`, false, RD), opt(`Er wird um ${2 * pz} % größer.`, false, RD), opt(`Er wird um ${Math.round(((1 + pz / 100) ** 2 - 1) * 100)} % größer.`, false, UF)], hU2E,
        { nachweis: [FREI('d = u : π: Durchmesser und Umfang sind proportional.')] }); },
  ]);
}
