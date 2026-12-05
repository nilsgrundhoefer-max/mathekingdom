// Aufgaben zu 9.6.2 „Kreisfläche“ (K1, K2) und zum Abstecher 9.6.X1 „Wir nähern uns π“ (N1) nach ADR 0083.
// K1: den Flächeninhalt berechnen. K2: aus dem Flächeninhalt den Radius berechnen, Kreisring (ab G).
// N1: π als Verhältnis von Umfang zu Durchmesser, Kästchen zählen, Vielecke innen und außen, historische Näherungen.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, L1, rund, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR,
  RD, PV, UF, HG, QD, PQ, RDF, WV, SS, SF, EV, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, tabelleP, RG, KR, FIG, WERT, PAARE, FREI, kreisBild, rasterKreis, zweiKreise, ringBild, kp } from './9-6-gemeinsam.mjs';

const K1 = '9.6.2-K1', K2 = '9.6.2-K2', N1 = '9.6.X1-N1';
const q = (x) => rund(x * x, 4);
// Kreis mit einem Vieleck: innen ein regelmäßiges Sechseck, außen ein Quadrat.
const sechseck = (m, r) => [0, 60, 120, 180, 240, 300].map((g) => kp(m, r, g));
function vieleckKreis(r, { innen = false, aussen = false, e = 'cm', seite = false } = {}) {
  const m = [r, r], teile = [];
  if (aussen) teile.push({ ecken: [[0, 0], [2 * r, 0], [2 * r, 2 * r], [0, 2 * r]], farbe: 1 });
  teile.push({ m, r, farbe: 0 });
  if (innen) teile.push({ ecken: sechseck(m, r), farbe: 2 });
  const masse = [{ p: m, q: kp(m, r, 0), text: `${n2t(r)} ${e}`, linie: true, seite: 1 }];
  if (aussen && seite) masse.push({ p: [0, 0], q: [2 * r, 0], text: `${n2t(2 * r)} ${e}` });
  return { art: 'vieleck', einheit: e, figuren: [{ teile }], masse, punkte: [{ p: m, n: 'M' }] };
}

export function flaeche9() {
  // ================= K1: Flächeninhalt berechnen =================
  const hK1F = H('F', 'Der Flächeninhalt ist A = π · r². Das heißt: Radius mal Radius und dann mal π.',
    ['r = 4 cm: 4 · 4 = 16. A = 3,14 · 16 cm² = 50,24 cm².', 'r = 6 cm: 6 · 6 = 36. A = 3,14 · 36 cm² = 113,04 cm².'], 'Rechne zuerst Radius mal Radius. Nimm das Ergebnis dann mit 3,14 mal.');
  const rF = () => wahl([10, 2, 3, 5, 20, 1]);
  S(K1, 'F', [
    () => { const r = rF();
      return luecken(Z('Berechne den Flächeninhalt des Kreises.', MIT314, 'A = π · r · r', `r · r = {{q}} cm²`, 'A = {{A}} cm²'), { q: lk(r * r, [[2 * r, QD]]), A: lk(L1(p3(r * r)), [[p3(2 * r), UF], [p3(4 * r * r), RD]]) }, hK1F,
        { bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [RG(`${r} · ${r} = {{q}}`, '3,14 · {{q}} = {{A}}'), KR('inhalt', { r }, 'A')] }); },
    () => { const d = wahl([20, 4, 6, 10, 40, 2]), r = d / 2;
      return luecken(Z('Im Bild steht der Durchmesser.', 'Berechne den Flächeninhalt.', MIT314, 'r = {{r}} cm', 'r · r = {{q}} cm²', 'A = {{A}} cm²'), { r: lk(r, [[d, RD], [2 * d, RD]]), q: lk(r * r, [[2 * r, QD], [d * d, RD]]), A: lk(L1(p3(r * r)), [[p3(d * d), RD], [p3(d), UF]]) }, hK1F,
        { bild: kreisBild(r, 'cm', { zeige: 'd' }), nachweis: [RG(`${d} : 2 = {{r}}`, '{{r}} · {{r}} = {{q}}', '3,14 · {{q}} = {{A}}'), KR('inhalt', { d }, 'A')] }); },
    () => { const r = wahl([3, 5, 10, 4, 6]);
      return aw(Z('Im Bild steht der Radius.', 'Welche Rechnung ergibt den Flächeninhalt?'), [opt(`3,14 · ${r} cm · ${r} cm`, true), opt(`3,14 · 2 · ${r} cm`, false, UF), opt(`3,14 · ${2 * r} cm · ${2 * r} cm`, false, RD)], hK1F,
        { bild: kreisBild(r, 'cm', { zeige: 'r' }), nachweis: [KR('inhalt', { r })] }); },
    () => { const r = wahl([2, 3, 5]);
      return luecken(Z('Der Kreis liegt auf dem Raster.', 'Ein Feld ist 1 cm breit.', 'Lies den Radius ab und rechne.', MIT314, 'r = {{r}} cm', 'A = {{A}} cm²'), { r: lk(r, [[2 * r, RD]]), A: lk(L1(p3(r * r)), [[p3(2 * r), UF], [p3(4 * r * r), RD], [r * r, PV]]) }, hK1F,
        { bild: rasterKreis(r, 'cm', { zeige: 'r' }), nachweis: [RG('3,14 · {{r}} · {{r}} = {{A}}'), KR('inhalt', { r }, 'A')] }); },
    () => { const [ra, rb] = mische([2, 3, 5, 10, 20]).slice(0, 2);
      return tabelle(Z('Im Bild siehst du Kreis A.', 'Ergänze die Tabelle.', MIT314), ['Kreis', 'Radius', 'r · r', 'Flächeninhalt'], [['A', `${ra} cm`, L('a'), L('b')], ['B', `${rb} cm`, L('c'), L('d')]],
        { a: lk(ra * ra, [[2 * ra, QD]]), b: lk(L1(p3(ra * ra)), [[p3(2 * ra), UF]]), c: lk(rb * rb, [[2 * rb, QD]]), d: lk(L1(p3(rb * rb)), [[p3(2 * rb), UF]]) }, hK1F,
        { bild: kreisBild(ra, 'cm', { zeige: 'r' }), nachweis: [RG(`${ra} · ${ra} = {{a}}`, `${rb} · ${rb} = {{c}}`), KR('inhalt', { r: ra }, 'b'), KR('inhalt', { r: rb }, 'd')] }); },
    () => { const r = wahl([1, 2, 3, 10]), was = wahl(['Ein rundes Beet', 'Ein runder Teich', 'Eine runde Bühne']);
      return zl(Z(`${was} hat den Radius ${r} m.`, 'Wie groß ist die Fläche?', MIT314), L1(p3(r * r)), [[p3(2 * r), UF], [p3(4 * r * r), RD], [r * r, PV]], hK1F,
        { einheit: 'm²', bild: kreisBild(r, 'm', { zeige: 'r' }), nachweis: [KR('inhalt', { r })] }); },
  ]);
  const hK1G = H('G', 'A = π · r². Ist der Durchmesser gegeben, halbierst du ihn zuerst.',
    ['d = 14 cm: Der Radius ist 7 cm. A = 3,14 · 49 cm² = 153,86 cm².', 'd = 18 cm: Der Radius ist 9 cm. A = 3,14 · 81 cm² = 254,34 cm².'], 'Suche den Radius. Rechne r · r und nimm das Ergebnis mit 3,14 mal.');
  S(K1, 'G', [
    () => { const d = wahl([8, 12, 20, 6, 4, 40]), r = d / 2;
      return zl(Z('Im Bild steht der Durchmesser.', 'Berechne den Flächeninhalt.', MIT314), L1(p3(r * r)), [[p3(d * d), RD], [p3(d), UF], [r * r, PV]], hK1G, { einheit: 'cm²', bild: kreisBild(r, 'cm', { zeige: 'd' }), nachweis: [KR('inhalt', { d })] }); },
    () => { const r = wahl([4, 6, 7, 8, 9, 30]);
      return luecken(Z(`Ein Kreis hat den Radius r = ${r} cm.`, 'Berechne den Flächeninhalt.', MIT314, 'r² = {{q}} cm²', 'A = {{A}} cm²'), { q: lk(r * r, [[2 * r, QD]]), A: lk(L1(p3(r * r)), [[p3(2 * r), UF], [p3(4 * r * r), RD]]) }, hK1G,
        { nachweis: [RG(`${r}² = {{q}}`, '3,14 · {{q}} = {{A}}'), KR('inhalt', { r }, 'A')] }); },
    () => { const p = mische([['r = 10 cm', 314], ['d = 10 cm', 78.5], ['r = 2 cm', 12.56], ['d = 2 cm', 3.14], ['r = 3 cm', 28.26], ['d = 12 cm', 113.04], ['r = 20 cm', 1256]]).slice(0, 4);
      return zuordnen(Z('Ordne jedem Kreis seinen Flächeninhalt zu.', MIT314), p.map(([l, A]) => [l, `A = ${n2t(A)} cm²`]), hK1G, { nachweis: [PAARE] }); },
    () => { const r = wahl([4, 5, 6, 10, 20]);
      return zl(Z('Ein Rasensprenger steht mitten auf der Wiese.', `Er spritzt ${r} m weit in alle Richtungen.`, 'Wie groß ist die nasse Fläche?', MIT314), L1(p3(r * r)), [[p3(2 * r), UF], [p3(4 * r * r), RD], [r * r, PV]], hK1G,
        { einheit: 'm²', bild: kreisBild(r, 'm', { zeige: 'r' }), nachweis: [KR('inhalt', { r })] }); },
    () => { const r = wahl([5, 10, 3, 4, 6]), kk = kind();
      return aw(Z(`Ein Kreis hat den Radius r = ${r} cm.`, `${kk} rechnet für den Flächeninhalt: 3,14 · 2 · ${r} = ${n2t(p3(2 * r))}`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. Das ist der Umfang. Richtig ist A = ${n2t(p3(r * r))} cm².`, true), opt('Richtig. Der Flächeninhalt ist 2 · π · r.', false, UF), opt(`Falsch. Gerechnet wird mit dem Durchmesser. Richtig ist A = ${n2t(p3(4 * r * r))} cm².`, false, RD)], hK1G,
        { nachweis: [KR('inhalt', { r })] }); },
    () => { const r = wahl([1, 2, 3]), k = wahl([2, 3]), wort = k === 2 ? 'doppelt' : 'dreimal';
      return aw(Z(`Kreis B hat einen ${wort} so langen Radius wie Kreis A.`, 'Vergleiche die Flächeninhalte.'),
        [opt(`Der Flächeninhalt von B ist ${k === 2 ? 'viermal' : 'neunmal'} so groß.`, true), opt(`Der Flächeninhalt von B ist ${wort} so groß.`, false, QD), opt(`Der Flächeninhalt von B ist ${k === 2 ? 'achtmal' : 'sechsmal'} so groß.`, false, UF)], hK1G,
        { bild: zweiKreise(r, k * r, 'cm', 'r'), nachweis: [RG(`3,14 · ${k * r}² = ${k * k} · 3,14 · ${r}²`), FREI('A = π · r²: Der Faktor am Radius wird quadriert.')] }); },
  ]);
  const hK1M = H('M', 'A = π · r². Tippe erst r², dann mal π. Aus dem Durchmesser wird zuerst der Radius.', 'Rechne alle Längen in dieselbe Einheit um, bevor du quadrierst. Runde erst das Endergebnis.');
  S(K1, 'M', [
    () => { const r = zz(12, 95) / 10;
      return zp(Z(`Ein Kreis hat den Radius r = ${n2t(r)} cm.`, 'Berechne den Flächeninhalt.', RUNDE), (p) => p * r * r, [[(p) => 2 * p * r, UF], [(p) => 4 * p * r * r, RD], [(p) => (p * r) ** 2, PQ]], hK1M, { einheit: 'cm²', nachweis: [KR('inhalt', { r })] }); },
    () => { const d = zz(15, 90) / 5;
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne den Flächeninhalt.', RUNDE), (p) => (p * d * d) / 4, [[(p) => p * d * d, RD], [(p) => p * d, UF]], hK1M, { einheit: 'cm²', bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KR('inhalt', { d })] }); },
    () => { const d = wahl([120, 140, 160, 180, 200, 240]);
      return zp(Z(`Ein runder Tisch hat den Durchmesser ${d} cm.`, 'Berechne die Fläche der Tischplatte in Quadratmetern.', 'Rechne zuerst den Radius in Meter um.', RUNDE), (p) => p * (d / 200) ** 2, [[(p) => p * (d / 2) ** 2, EV], [(p) => p * (d / 100) ** 2, RD]], hK1M,
        { einheit: 'm²', nachweis: [KR('inhalt', { d: d / 100 })] }); },
    () => { const r = zz(15, 60) / 10, d2 = zz(20, 70) / 5;
      return tabelleP(Z('Ergänze die Tabelle.', 'Runde die Flächeninhalte auf eine Stelle nach dem Komma.'), ['Kreis', 'Radius', 'Durchmesser', 'Flächeninhalt'], [['A', `${n2t(r)} cm`, L('d'), L('a')], ['B', L('r'), `${n2t(d2)} cm`, L('b')]],
        { d: lk(L1(2 * r), [[r / 2, RD]]), a: LP((p) => p * r * r, [[(p) => 2 * p * r, UF]]), r: lk(L1(d2 / 2), [[2 * d2, RD]]), b: LP((p) => (p * d2 * d2) / 4, [[(p) => p * d2 * d2, RD], [(p) => p * d2, UF]]) }, hK1M,
        { nachweis: [RG(`2 · ${n2t(r)} = {{d}}`, `${n2t(d2)} : 2 = {{r}}`), KR('inhalt', { r }, 'a'), KR('inhalt', { d: d2 }, 'b')] }); },
    () => { const [d, D] = wahl([[26, 32], [24, 30], [28, 36], [26, 40], [30, 45]]);
      return zp(Z(`Eine kleine Pizza hat den Durchmesser ${d} cm, eine große ${D} cm.`, 'Um wie viel ist die Fläche der großen Pizza größer?', RUNDE), (p) => (p * (D * D - d * d)) / 4, [[(p) => (p * (D - d) ** 2) / 4, RDF], [(p) => p * (D * D - d * d), RD], [(p) => (p * D * D) / 4, SS]], hK1M,
        { einheit: 'cm²', nachweis: [WERT(`π · ${n2t(D / 2)}² − π · ${n2t(d / 2)}²`)] }); },
    () => { const liste = mische([['Bei doppeltem Radius ist der Flächeninhalt viermal so groß.', true], ['Bei doppeltem Radius ist der Flächeninhalt doppelt so groß.', false, QD], ['Ein Kreis mit dem Radius 1 m ist etwa 3,14 m² groß.', true],
      ['Der Flächeninhalt ist π · d².', false, RD], ['Bei dreifachem Radius ist der Flächeninhalt neunmal so groß.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hK1M); },
  ]);
  const hK1E = H('E', 'A = π · r². Bleibt π im Ergebnis stehen, ist das Ergebnis genau. Bei Flächeneinheiten ist die Umrechnungszahl 100.');
  S(K1, 'E', [
    () => { const r = wahl([25, 35, 45, 60]), was = wahl(['Ein Funkmast', 'Ein Leuchtfeuer', 'Ein Sender']);
      return zp(Z(`${was} reicht ${r} m weit in alle Richtungen.`, 'Wie groß ist die kreisförmige Fläche, die er erreicht?', RUNDE), (p) => p * r * r, [[(p) => 2 * p * r, UF], [(p) => 4 * p * r * r, RD]], hK1E, { einheit: 'm²', nachweis: [KR('inhalt', { r })] }); },
    () => { const d = wahl([6, 8, 10, 14, 18, 22]), r = d / 2;
      return wahl1(Z(`Ein Kreis hat den Durchmesser d = ${d} cm.`, 'Gib den Flächeninhalt genau an, als Vielfaches von π.'), `${r * r}π cm²`, [[`${d * d}π cm²`, RD], [`${d}π cm²`, UF], [`${r}π cm²`, QD]], hK1E, { nachweis: [KR('inhalt', { d })] }); },
    () => { const r = zz(3, 13);
      return lueckenP(Z(`Ein Kreis hat den Radius r = ${r} cm.`, 'Gib den Flächeninhalt genau als Vielfaches von π an und als gerundete Zahl.', RUNDE, 'A = {{k}} · π cm²', 'A ≈ {{A}} cm²'), { k: lk(r * r, [[2 * r, QD], [4 * r * r, RD]]), A: LP((p) => p * r * r, [[(p) => 2 * p * r, UF]]) }, hK1E,
        { nachweis: [RG('{{k}} · π ≈ {{A}}'), KR('inhalt', { r }, 'A')] }); },
    () => { const d = wahl([22, 24, 26, 32, 38, 44]);
      return zp(Z(`Eine Münze hat den Durchmesser ${d} mm.`, 'Berechne den Flächeninhalt einer Seite in Quadratzentimetern.', RUNDE), (p) => (p * (d / 2) ** 2) / 100, [[(p) => (p * (d / 2) ** 2) / 10, EV], [(p) => p * (d / 2) ** 2, EV], [(p) => (p * d * d) / 100, RD]], hK1E,
        { einheit: 'cm²', nachweis: [KR('inhalt', { d: d / 10 })] }); },
    () => { const r = zz(15, 45) / 10, kk = kind(), b = r1((PI * r) ** 2);
      return TR(urteil(Z(`Ein Kreis hat den Radius r = ${n2t(r)} cm.`, `${kk} rechnet für den Flächeninhalt: (π · ${n2t(r)})² ≈ ${n2t(b)} cm²`, 'Beurteile die Rechnung.'), b, r1(PI * r * r), PQ, [[r1(2 * PI * r), UF], [r1(4 * PI * r * r), RD]], hK1E, { term: `π · ${n2t(r)}²` }, 'cm²')); },
    () => { const pz = wahl([10, 20, 50]), f = 1 + pz / 100, x = Math.round((f * f - 1) * 100);
      return aw(Z(`Der Radius eines Kreises wird um ${pz} % vergrößert.`, 'Um wie viel Prozent wächst der Flächeninhalt?'), [opt(`Um ${x} %.`, true), opt(`Um ${pz} %.`, false, UF), opt(`Um ${2 * pz} %.`, false, QD), opt(`Um ${pz * pz} %.`, false, PQ)], hK1E,
        { nachweis: [RG(`${n2t(f)}² = ${n2t(rund(f * f, 4))}`), FREI('Der Faktor am Radius wird quadriert.')] }); },
  ]);

  // ================= K2: Radius aus dem Flächeninhalt, Kreisring =================
  const hK2F = H('F', 'Aus dem Flächeninhalt: Teile durch π. Du bekommst r · r. Suche dann die Zahl, die mal sich selbst dieses Ergebnis ergibt.',
    ['A = 50,24 cm²: 50,24 : 3,14 = 16. Es ist 4 · 4 = 16, also r = 4 cm.', 'A = 113,04 cm²: 113,04 : 3,14 = 36. Es ist 6 · 6 = 36, also r = 6 cm.'], 'Teile den Flächeninhalt durch 3,14. Welche Zahl mal sich selbst ergibt das Ergebnis?');
  const rK = () => wahl([10, 2, 3, 5, 20]);
  S(K2, 'F', [
    () => { const r = rK(), A = n2t(p3(r * r));
      return luecken(Z(`Der Kreis hat den Flächeninhalt A = ${A} cm².`, 'Berechne den Radius.', MIT314, `r · r = ${A} cm² : 3,14 = {{q}} cm²`, 'r = {{r}} cm'), { q: lk(r * r), r: lk(r, [[r * r, WV], [(r * r) / 2, QD]]) }, hK2F,
        { bild: kreisBild(r, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [RG(`${A} : 3,14 = {{q}}`, '{{r}} · {{r}} = {{q}}'), KR('r-aus-A', { A: p3(r * r) }, 'r')] }); },
    () => { const r = wahl([3, 4, 5, 6, 10]);
      return luecken(Z(`Für den Kreis gilt r · r = ${r * r} cm².`, 'Bestimme Radius und Durchmesser.', 'r = {{r}} cm', 'd = {{d}} cm'), { r: lk(r, [[(r * r) / 2, QD], [r * r, WV]]), d: lk(2 * r, [[r, RD]]) }, hK2F,
        { bild: kreisBild(r, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [RG(`{{r}} · {{r}} = ${r * r}`, '2 · {{r}} = {{d}}')] }); },
    () => { const r = wahl([4, 6, 8, 10, 20]), qq = r * r;
      return aw(Z(`Für den Kreis gilt r · r = ${qq} cm².`, 'Wie lang ist der Radius?'), [opt(`${r} cm`, true), opt(`${qq / 2} cm`, false, QD), opt(`${qq} cm`, false, WV)], hK2F,
        { bild: kreisBild(r, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [RG(`${r} · ${r} = ${qq}`), WERT(`√${qq}`)] }); },
    () => { const r = rK(), A = n2t(p3(r * r));
      return zl(Z(`Der Kreis hat den Flächeninhalt A = ${A} cm².`, 'Teile durch 3,14 und bestimme den Radius.'), r, [[r * r, WV], [2 * r, RD], [(r * r) / 2, QD]], hK2F,
        { einheit: 'cm', bild: kreisBild(r, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [KR('r-aus-A', { A: p3(r * r) })] }); },
    () => { const [ra, rb] = mische([10, 2, 3, 5, 20]).slice(0, 2);
      return tabelle(Z('Im Bild siehst du Kreis A.', 'Ergänze die Tabelle.', MIT314), ['Kreis', 'Flächeninhalt', 'r · r', 'Radius'], [['A', `${n2t(p3(ra * ra))} cm²`, L('a'), L('b')], ['B', `${n2t(p3(rb * rb))} cm²`, L('c'), L('d')]],
        { a: lk(ra * ra), b: lk(ra, [[ra * ra, WV]]), c: lk(rb * rb), d: lk(rb, [[rb * rb, WV]]) }, hK2F,
        { bild: kreisBild(ra, 'cm', { zeige: 'r', frage: 'r' }), nachweis: [RG(`${n2t(p3(ra * ra))} : 3,14 = {{a}}`, `${n2t(p3(rb * rb))} : 3,14 = {{c}}`), KR('r-aus-A', { A: p3(ra * ra) }, 'b'), KR('r-aus-A', { A: p3(rb * rb) }, 'd')] }); },
    () => { const r = wahl([10, 20, 5, 3]), was = wahl(['Ein rundes Beet', 'Ein runder Platz', 'Eine runde Wiese']);
      return zl(Z(`${was} ist ${n2t(p3(r * r))} m² groß.`, 'Wie lang ist der Radius?', MIT314), r, [[r * r, WV], [2 * r, RD]], hK2F,
        { einheit: 'm', bild: kreisBild(r, 'm', { zeige: 'r', frage: 'r' }), nachweis: [KR('r-aus-A', { A: p3(r * r) })] }); },
  ]);
  const hK2G = H('G', 'Radius aus dem Flächeninhalt: erst durch π teilen, dann die Wurzel ziehen. Kreisring: großer Kreis minus kleiner Kreis.',
    ['A = 50,24 cm²: 50,24 : 3,14 = 16. Die Wurzel aus 16 ist 4, also r = 4 cm.', 'A = 153,86 cm²: 153,86 : 3,14 = 49. Die Wurzel aus 49 ist 7, also r = 7 cm.'], 'Teile durch 3,14 und ziehe die Wurzel. Beim Kreisring rechnest du beide Kreisflächen einzeln.');
  S(K2, 'G', [
    () => { const r = wahl([4, 6, 7, 8, 9]), A = n2t(p3(r * r));
      return luecken(Z(`Ein Kreis hat den Flächeninhalt A = ${A} cm².`, 'Berechne den Radius.', MIT314, 'r² = {{q}} cm²', 'r = {{r}} cm'), { q: lk(r * r), r: lk(r, [[r * r, WV], [(r * r) / 2, QD]]) }, hK2G,
        { nachweis: [RG(`${A} : 3,14 = {{q}}`, '{{r}}² = {{q}}'), KR('r-aus-A', { A: p3(r * r) }, 'r')] }); },
    () => { const r = wahl([4, 5, 6, 10, 20]);
      return zl(Z(`Der Kreis hat den Flächeninhalt A = ${n2t(p3(r * r))} cm².`, 'Berechne den Durchmesser.', MIT314), 2 * r, [[r, RD], [r * r, WV]], hK2G,
        { einheit: 'cm', bild: kreisBild(r, 'cm', { zeige: 'd', frage: 'd' }), nachweis: [KR('d-aus-A', { A: p3(r * r) })] }); },
    () => { const [R, r] = wahl([[3, 1], [3, 2], [2, 1], [4, 2], [5, 3], [10, 5]]);
      return luecken(Z('Das Bild zeigt einen Kreisring.', MIT314, `Großer Kreis: 3,14 · ${R * R} cm² = {{a}} cm²`, `Kleiner Kreis: 3,14 · ${r * r} cm² = {{b}} cm²`, 'Kreisring: {{c}} cm²'),
        { a: lk(L1(p3(R * R))), b: lk(L1(p3(r * r))), c: lk(L1(p3(R * R - r * r)), [[p3((R - r) ** 2), RDF], [p3(R * R + r * r), SS]]) }, hK2G,
        { bild: ringBild(R, r), nachweis: [RG('{{a}} − {{b}} = {{c}}'), KR('ring', { R, r }, 'c'), FIG('inhalt', 'c')] }); },
    () => { const [r, R] = wahl([[2, 3], [3, 4], [4, 5], [1, 2], [5, 6]]);
      return zl(Z(`Ein rundes Beet hat den Radius ${r} m.`, 'Um das Beet führt ein Weg.', `Beet und Weg haben zusammen den Radius ${R} m.`, 'Wie groß ist die Fläche vom Weg?', MIT314), L1(p3(R * R - r * r)), [[p3((R - r) ** 2), RDF], [p3(R * R), SS]], hK2G,
        { einheit: 'm²', bild: ringBild(R, r, 'm'), nachweis: [KR('ring', { R, r }), FIG('inhalt')] }); },
    () => { const r = wahl([4, 5, 6, 7, 10]), kk = kind(), A = n2t(p3(r * r));
      return aw(Z(`Ein Kreis hat den Flächeninhalt A = ${A} cm².`, `${kk} rechnet: ${A} : 3,14 = ${r * r}`, `${kk} sagt: Der Radius ist ${r * r} cm.`, 'Beurteile.'),
        [opt(`Falsch. ${r * r} ist erst r². Der Radius ist ${r} cm.`, true), opt('Richtig. Flächeninhalt durch π ergibt den Radius.', false, WV), opt(`Falsch. Der Radius ist ${(r * r) / 2} cm.`, false, QD)], hK2G,
        { nachweis: [KR('r-aus-A', { A: p3(r * r) })] }); },
    () => { const [R, r] = wahl([[3, 2], [5, 3], [4, 2], [10, 5]]), kk = kind();
      return aw(Z(`Ein Kreisring hat außen den Radius ${R} cm und innen ${r} cm.`, `${kk} rechnet: 3,14 · ${R - r}² = ${n2t(p3((R - r) ** 2))}`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. Richtig ist ${n2t(p3(R * R))} cm² − ${n2t(p3(r * r))} cm² = ${n2t(p3(R * R - r * r))} cm².`, true), opt(`Richtig. Der Ring ist ${R - r} cm breit.`, false, RDF), opt(`Falsch. Richtig ist ${n2t(p3(R * R + r * r))} cm².`, false, SS)], hK2G,
        { bild: ringBild(R, r), nachweis: [KR('ring', { R, r }), FIG('inhalt')] }); },
  ]);
  const hK2M = H('M', 'Radius aus dem Flächeninhalt: r = √(A : π). Kreisring: A = π · R² − π · r².', 'Teile zuerst durch π und ziehe erst dann die Wurzel. Beim Kreisring brauchst du beide Radien.');
  S(K2, 'M', [
    () => { const A = zz(20, 400);
      return zp(Z(`Ein Kreis hat den Flächeninhalt A = ${A} cm².`, 'Berechne den Radius.', RUNDE), (p) => Math.sqrt(A / p), [[(p) => A / p, WV], [(p) => A / (2 * p), UF], [(p) => 2 * Math.sqrt(A / p), RD]], hK2M, { einheit: 'cm', nachweis: [KR('r-aus-A', { A })] }); },
    () => { const A = wahl([200, 300, 500, 800, 1200]);
      return lueckenP(Z(`Im Heft: Ein kreisrunder Platz soll ${A} m² groß werden.`, 'Stelle die Formel A = π · r² nach r um.', 'Berechne den Radius und den Durchmesser.', RUNDE, 'Kontrollwert: d ≈ {{d}} m'), { d: LP((p) => 2 * Math.sqrt(A / p), [[(p) => Math.sqrt(A / p), RD], [(p) => (2 * A) / p, WV]]) }, hK2M,
        { nachweis: [KR('d-aus-A', { A }, 'd')] }); },
    () => { const R = zz(40, 90) / 10, r = Math.round((R - zz(10, 25) / 10) * 10) / 10;
      return zp(Z('Das Bild zeigt einen Kreisring.', 'Berechne seinen Flächeninhalt.', RUNDE), (p) => p * (R * R - r * r), [[(p) => p * (R - r) ** 2, RDF], [(p) => p * R * R, SS], [(p) => p * (R * R + r * r), SS]], hK2M,
        { einheit: 'cm²', bild: ringBild(R, r), nachweis: [KR('ring', { R, r }), FIG('inhalt')] }); },
    () => { const A1 = zz(30, 90), A2 = zz(100, 300);
      return tabelleP(Z('Ergänze die Tabelle.', 'Runde auf eine Stelle nach dem Komma.'), ['Kreis', 'Flächeninhalt', 'Radius', 'Durchmesser'], [['A', `${A1} cm²`, L('a'), L('b')], ['B', `${A2} cm²`, L('c'), L('d')]],
        { a: LP((p) => Math.sqrt(A1 / p), [[(p) => A1 / p, WV]]), b: LP((p) => 2 * Math.sqrt(A1 / p), [[(p) => Math.sqrt(A1 / p), RD]]), c: LP((p) => Math.sqrt(A2 / p), [[(p) => A2 / p, WV]]), d: LP((p) => 2 * Math.sqrt(A2 / p), [[(p) => Math.sqrt(A2 / p), RD]]) }, hK2M,
        { nachweis: [KR('r-aus-A', { A: A1 }, 'a'), KR('d-aus-A', { A: A1 }, 'b'), KR('r-aus-A', { A: A2 }, 'c'), KR('d-aus-A', { A: A2 }, 'd')] }); },
    () => { const [D, d] = wahl([[24, 13], [30, 16], [37, 20], [20, 10], [16, 8], [44, 24]]);
      return zp(Z(`Eine Unterlegscheibe hat außen den Durchmesser ${D} mm.`, `Das Loch hat den Durchmesser ${d} mm.`, 'Berechne den Flächeninhalt der Scheibe.', RUNDE), (p) => (p * (D * D - d * d)) / 4, [[(p) => p * (D * D - d * d), RD], [(p) => (p * (D - d) ** 2) / 4, RDF], [(p) => (p * D * D) / 4, SS]], hK2M,
        { einheit: 'mm²', bild: ringBild(D / 2, d / 2, 'mm', { namen: false }), nachweis: [KR('ring', { R: D / 2, r: d / 2 }), FIG('inhalt')] }); },
    () => { const a = zz(5, 14);
      return zp(Z(`Ein Kreis soll so groß sein wie ein Quadrat mit der Seitenlänge ${a} cm.`, 'Berechne den Radius des Kreises.', RUNDE), (p) => Math.sqrt((a * a) / p), [[(p) => (a * a) / p, WV], [() => a / 2, PV]], hK2M,
        { einheit: 'cm', nachweis: [WERT(`√(${a}² : π)`), KR('r-aus-A', { A: a * a })] }); },
  ]);
  const hK2E = H('E', 'Stelle die Formel zuerst mit Buchstaben um. Beim Kreisring gilt A = π · (R² − r²).');
  S(K2, 'E', [
    () => { const A = wahl([2, 3.5, 5, 8, 12]);
      return zp(Z(`Ein kreisrunder See ist ${n2t(A)} ha groß.`, 'Wie weit ist es vom Ufer bis zur Mitte?', 'Gib das Ergebnis in Metern an.', RUNDE), (p) => Math.sqrt((A * 10000) / p), [[(p) => Math.sqrt((A * 100) / p), EV], [(p) => 2 * Math.sqrt((A * 10000) / p), RD]], hK2E,
        { einheit: 'm', nachweis: [KR('r-aus-A', { A: A * 10000 })] }); },
    () => { const [R, A] = wahl([[8, 150], [9, 200], [10, 250], [12, 300], [7, 100]]);
      return lueckenP(Z(`Im Heft: Ein Kreisring hat außen den Radius R = ${R} cm.`, `Sein Flächeninhalt ist ${A} cm².`, 'Stelle eine Gleichung auf und berechne den inneren Radius.', RUNDE, 'Kontrollwert: r ≈ {{r}} cm'), { r: LP((p) => Math.sqrt(R * R - A / p), [[(p) => R * R - A / p, WV], [(p) => Math.sqrt(A / p), SS]]) }, hK2E,
        { nachweis: [WERT(`√(${R}² − ${A} : π)`, 'r')] }); },
    () => { const R = zz(50, 90) / 10, r = Math.round((R - zz(15, 30) / 10) * 10) / 10, kk = kind(), b = r1(PI * (R - r) ** 2);
      return TR(urteil(Z(`Ein Kreisring hat die Radien R = ${n2t(R)} cm und r = ${n2t(r)} cm.`, `${kk} rechnet: π · (${n2t(R)} − ${n2t(r)})² ≈ ${n2t(b)} cm²`, 'Beurteile die Rechnung.'), b, r1(PI * (R * R - r * r)), RDF, [[r1(PI * (R * R + r * r)), SS], [r1(PI * R * R), SS]], hK2E, { term: `π · ${n2t(R)}² − π · ${n2t(r)}²`, bild: ringBild(R, r) }, 'cm²')); },
    () => { const r = wahl([5, 6, 7, 8, 9, 11]);
      return wahl1(Z(`Ein Kreis hat den Flächeninhalt A = ${r * r}π cm².`, 'Gib seinen Umfang genau an.'), `${2 * r}π cm`, [[`${r}π cm`, RD], [`${r * r}π cm`, WV], [`${2 * r * r}π cm`, WV]], hK2E, { nachweis: [KR('umfang', { r }), RG(`π · ${r}² = ${r * r} · π`)] }); },
    () => { const [R, r] = wahl([[5, 3], [6, 4], [7, 2], [9, 5], [10, 6], [8, 3]]);
      return lueckenP(Z(`Ein Kreisring hat die Radien R = ${R} cm und r = ${r} cm.`, 'Gib den Flächeninhalt genau als Vielfaches von π an und als gerundete Zahl.', RUNDE, 'A = {{k}} · π cm²', 'A ≈ {{A}} cm²'), { k: lk(R * R - r * r, [[(R - r) ** 2, RDF], [R * R + r * r, SS]]), A: LP((p) => p * (R * R - r * r), [[(p) => p * (R - r) ** 2, RDF]]) }, hK2E,
        { nachweis: [RG('{{k}} · π ≈ {{A}}'), KR('ring', { R, r }, 'A')] }); },
    () => aw(Z('Der Flächeninhalt eines Kreises wird verdoppelt.', 'Wie ändert sich der Radius?'),
      [opt('Er wird √2-mal so lang.', true), opt('Er wird doppelt so lang.', false, QD), opt('Er wird viermal so lang.', false, UF), opt('Er wird halb so lang.', false, SF)], hK2E,
      { nachweis: [RG('√2 ≈ 1,41'), FREI('A = π · r²: Doppelter Flächeninhalt heißt doppeltes r², also r · √2.')] }),
  ]);

  // ================= N1: Wir nähern uns π (Abstecher) =================
  const hN1F = H('F', 'Teile den Umfang durch den Durchmesser. Bei jedem Kreis kommt etwa 3,14 heraus. Diese Zahl heißt π.',
    ['Umfang 314 cm, Durchmesser 100 cm: 314 : 100 = 3,14.', 'Umfang 25 cm, Durchmesser 8 cm: 25 : 8 = 3,125.'], 'Rechne Umfang geteilt durch Durchmesser.');
  const PAAR_F = [[63, 20], [31, 10], [157, 50], [126, 40], [62, 20], [16, 5], [32, 10]];
  S(N1, 'F', [
    () => { const [u, d] = wahl(PAAR_F), kk = kind();
      return luecken(Z(`${kk} misst an einem Teller.`, `Umfang: ${u} cm`, `Durchmesser: ${d} cm`, 'Teile den Umfang durch den Durchmesser.', `${u} : ${d} = {{q}}`), { q: lk(L1(u / d), [[u - d, SF]]) }, hN1F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'd', punkt: false }), nachweis: [RG(`${u} : ${d} = {{q}}`)] }); },
    () => { const d = wahl([10, 20, 30, 50]);
      return aw(Z('Lege den Durchmesser auf der Kreislinie ab.', 'Wie oft passt er in den Umfang?'), [opt('etwas mehr als 3-mal', true), opt('genau 2-mal', false, RD), opt('etwas mehr als 6-mal', false, RD)], hN1F,
        { bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [RG(`3,14 · ${d} = ${n2t(p3(d))}`), FREI('u = π · d, und π ist etwas größer als 3.')] }); },
    () => { const r = wahl([2, 3, 4]), n = Math.round(3.14 * r * r);
      return aw(Z('Der Kreis liegt auf dem Raster.', 'Zähle ganze und halbe Felder im Kreis.', 'Wie viele Felder bedeckt der Kreis ungefähr?'), [opt(`etwa ${n} Felder`, true), opt(`${4 * r * r} Felder`, false, PV), opt(`etwa ${Math.round(6.28 * r)} Felder`, false, UF)],
        // Version 0.113 (ADR 0097, Audit 8–10 S016): Die Hilfe erklärt das Zählen, nicht u : d.
        H('F', 'Zähle zuerst die ganzen Felder im Kreis. Zwei angeschnittene Felder zählen zusammen etwa wie ein ganzes.',
          ['Ein Kreis bedeckt 8 ganze Felder und 8 angeschnittene: 8 + 8 : 2 = 12 Felder.', 'Ein Kreis bedeckt 20 ganze Felder und 12 angeschnittene: 20 + 12 : 2 = 26 Felder.'],
          'Zähle die ganzen Felder, dann die angeschnittenen. Nimm die angeschnittenen halb und addiere.'),
        { bild: rasterKreis(r, 'cm'), nachweis: [RG(`3,14 · ${r * r} ≈ ${n}`), FREI('Der Kreis bedeckt etwa π · r · r Felder.')] }); },
    () => { const [[u1, d1], [u2, d2]] = mische(PAAR_F.filter(([, d]) => d !== 5)).slice(0, 2);
      return tabelle(Z('Im Bild siehst du den Teller.', 'Teile jeden Umfang durch den Durchmesser.'), ['Gegenstand', 'Umfang', 'Durchmesser', 'Umfang : Durchmesser'], [['Teller', `${u1} cm`, `${d1} cm`, L('a')], ['Dose', `${u2} cm`, `${d2} cm`, L('b')]],
        { a: lk(L1(u1 / d1)), b: lk(L1(u2 / d2)) }, hN1F, { bild: kreisBild(d1 / 2, 'cm', { zeige: 'd', punkt: false }), nachweis: [RG(`${u1} : ${d1} = {{a}}`, `${u2} : ${d2} = {{b}}`)] }); },
    () => { const r = wahl([5, 10, 2, 3]), d = 2 * r;
      return aw(Z('Der Kreis liegt genau im Quadrat.', `Das Quadrat hat den Umfang ${4 * d} cm.`, 'Was gilt für den Umfang vom Kreis?'), [opt(`Er ist kürzer als ${4 * d} cm.`, true), opt(`Er ist länger als ${4 * d} cm.`, false, UF), opt(`Er ist genau ${4 * d} cm lang.`, false, PV)], hN1F,
        { bild: vieleckKreis(r, { aussen: true, seite: true }), nachweis: [RG(`4 · ${d} = ${4 * d}`, `3,14 · ${d} = ${n2t(p3(d))}`), FREI('Der Kreis liegt im Quadrat, sein Rand ist kürzer.')] }); },
    () => { const d = wahl([10, 20, 30, 40, 50]);
      return zl(Z(`Der Kreis hat den Durchmesser ${d} cm.`, 'Überschlage den Umfang mit π ≈ 3.'), 3 * d, [[6 * d, RD], [(3 * d) / 2, RD]], hN1F, { einheit: 'cm', bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [RG(`3 · ${d} = ${3 * d}`)] }); },
  ]);
  const hN1G = H('G', 'π ist das Verhältnis von Umfang zu Durchmesser. 3,14 ist ein Näherungswert dafür.',
    ['u = 15,7 cm und d = 5 cm: 15,7 : 5 = 3,14.', 'u = 31,5 cm und d = 10 cm: 31,5 : 10 = 3,15.'], 'Rechne Umfang durch Durchmesser und vergleiche mit 3,14.');
  const PAAR_G = [[25.2, 8], [9.3, 3], [37.8, 12], [22.4, 7], [12.6, 4], [18.9, 6]];
  S(N1, 'G', [
    () => { const [[u1, d1], [u2, d2]] = mische(PAAR_G).slice(0, 2);
      return tabelle(Z('Zwei Gegenstände wurden gemessen.', 'Teile jeden Umfang durch den Durchmesser.'), ['Gegenstand', 'Umfang', 'Durchmesser', 'Umfang : Durchmesser'], [['Glas', `${n2t(u1)} cm`, `${d1} cm`, L('a')], ['Dose', `${n2t(u2)} cm`, `${d2} cm`, L('b')]],
        { a: lk(L1(rund(u1 / d1, 4))), b: lk(L1(rund(u2 / d2, 4))) }, hN1G, { nachweis: [RG(`${n2t(u1)} : ${d1} = {{a}}`, `${n2t(u2)} : ${d2} = {{b}}`)] }); },
    () => { const r = wahl([5, 10, 2, 3, 4]);
      return aw(Z('Im Kreis liegt ein regelmäßiges Sechseck.', `Jede Seite vom Sechseck ist so lang wie der Radius: ${r} cm.`, 'Was folgt für den Umfang u vom Kreis?'), [opt(`u ist länger als ${6 * r} cm.`, true), opt(`u ist kürzer als ${6 * r} cm.`, false, UF), opt(`u ist genau ${6 * r} cm lang.`, false, PV)], hN1G,
        { bild: vieleckKreis(r, { innen: true }), nachweis: [RG(`6 · ${r} = ${6 * r}`, `2 · 3,14 · ${r} = ${n2t(p3(2 * r))}`), FREI('Das Sechseck liegt im Kreis, sein Rand ist kürzer.')] }); },
    () => { const r = wahl([5, 10, 2, 3]);
      return luecken(Z('Im Kreis liegt ein Sechseck, um den Kreis ein Quadrat.', `Der Radius ist ${r} cm.`, `Umfang Sechseck: 6 · ${r} cm = {{a}} cm`, `Umfang Quadrat: 4 · ${2 * r} cm = {{b}} cm`, 'Der Umfang vom Kreis liegt dazwischen.'), { a: lk(6 * r, [[3 * r, RD]]), b: lk(8 * r, [[4 * r, RD]]) }, hN1G,
        { bild: vieleckKreis(r, { innen: true, aussen: true }), nachweis: [RG(`6 · ${r} = {{a}}`, `4 · ${2 * r} = {{b}}`)] }); },
    () => { const d = wahl([7, 14, 21, 35, 70]);
      return zl(Z('Archimedes rechnete mit dem Bruch 22⁄7 für π.', `Berechne damit den Umfang für d = ${d} cm.`), (22 * d) / 7, [[(44 * d) / 7, RD], [(11 * d) / 7, RD]], hN1G, { einheit: 'cm', bild: kreisBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [RG(`22 · ${d} : 7 = ${(22 * d) / 7}`)] }); },
    () => aw(Z('π ist ungefähr 3,1416.', 'Welche alte Näherung liegt am nächsten an π?'), [opt('Archimedes: 22⁄7 ≈ 3,1429', true), opt('Babylon: 3,125', false, SF), opt('Ägypten: etwa 3,1605', false, SF)], hN1G,
      { nachweis: [RG('3,1429 − 3,1416 = 0,0013', '3,1416 − 3,125 = 0,0166', '3,1605 − 3,1416 = 0,0189'), FREI('Der kleinste Abstand zu 3,1416 gewinnt.')] }),
    () => { const kk = kind(), [u, d] = wahl([[31, 10], [62, 20], [93, 30]]);
      return aw(Z(`${kk} misst den Umfang ${u} cm und den Durchmesser ${d} cm.`, `${kk} sagt: π ist genau 3,1.`, 'Beurteile.'), [opt('Falsch. Messen ist nie ganz genau. π ist ungefähr 3,14.', true), opt(`Richtig. Es ist ${u} : ${d} = 3,1.`, false, SF), opt('Falsch. π ist genau 3.', false, PV)], hN1G,
        { nachweis: [FREI('Ein Messwert liefert nur einen Näherungswert für π.')] }); },
  ]);
  const hN1M = H('M', 'Ein einbeschriebenes Vieleck hat einen kleineren Umfang als der Kreis, ein umbeschriebenes einen größeren. So lässt sich π eingrenzen.', 'Rechne den Umfang des Vielecks aus und teile ihn durch den Durchmesser.');
  S(N1, 'M', [
    () => { const r = wahl([5, 10, 4, 6, 8]);
      return luecken(Z(`In einem Kreis mit r = ${r} cm liegt ein regelmäßiges Sechseck, um den Kreis ein Quadrat.`, 'Teile jeden Umfang durch den Durchmesser.', `Sechseck: ${6 * r} cm : ${2 * r} cm = {{a}}`, `Quadrat: ${8 * r} cm : ${2 * r} cm = {{b}}`, 'π liegt zwischen diesen beiden Zahlen.'), { a: lk(3, [[6, RD]]), b: lk(4, [[8, RD]]) }, hN1M,
        { bild: vieleckKreis(r, { innen: true, aussen: true }), nachweis: [RG(`${6 * r} : ${2 * r} = {{a}}`, `${8 * r} : ${2 * r} = {{b}}`)] }); },
    () => { const m = wahl([313, 314, 315, 316]), a = zz(309, 319), b = zz(309, 319), c = 3 * m - a - b; if (c < 305 || c > 323 || new Set([a, b, c]).size < 3) return null;
      const t = (x) => n2t(x / 100);
      return zl(Z('Eine Gruppe misst an drei Dosen und teilt jeweils den Umfang durch den Durchmesser.', `Ergebnisse: ${t(a)}; ${t(b)}; ${t(c)}`, 'Berechne den Mittelwert als Näherungswert für π.'), L1(m / 100), [[(a + b + c) / 100, SS]], hN1M, { nachweis: [RG(`(${t(a)} + ${t(b)} + ${t(c)}) : 3 = ${t(m)}`)] }); },
    () => { const [r, s] = wahl([[10, 5.18], [5, 2.59], [20, 10.35], [15, 7.76]]), x = rund((12 * s) / (2 * r), 4);
      return TR(zl(Z(`In einem Kreis mit r = ${r} cm liegt ein regelmäßiges Zwölfeck.`, `Jede Seite ist ${n2t(s)} cm lang.`, 'Teile den Umfang des Zwölfecks durch den Durchmesser.'), L1(x), [[rund((12 * s) / r, 4), RD], [rund(12 * s, 4), SS]], hN1M, { nachweis: [RG(`12 · ${n2t(s)} : ${2 * r} = ${n2t(x)}`)] })); },
    () => zuordnen('Ordne jeder Näherung für π zu, woher sie stammt.', [['3 1⁄8', 'Babylon'], ['(16⁄9)²', 'Ägypten'], ['zwischen 3 10⁄71 und 3 1⁄7', 'Archimedes'], ['3,14159…', 'heute, mit dem Computer']], hN1M, { nachweis: [PAARE, FREI('Geschichte der Kreiszahl.')] }),
    () => aw(Z('π ist eine irrationale Zahl.', 'Was bedeutet das?'), [opt('π lässt sich nicht als Bruch schreiben. Die Dezimalzahl hört nie auf und wiederholt sich nie.', true), opt('π ist genau der Bruch 22⁄7.', false, SF), opt('π ist genau 3,14.', false, SF), opt('π hört nach sehr vielen Stellen auf.', false, SF)], hN1M,
      { nachweis: [FREI('Irrationale Zahlen haben unendlich viele Stellen ohne Periode.')] }),
    () => { const [r, n] = wahl([[10, 79], [10, 78], [20, 314], [20, 316], [5, 20], [20, 312]]), kk = kind(), x = rund((4 * n) / (r * r), 4);
      return zl(Z(`In einem Viertelkreis mit dem Radius ${r} Kästchen zählt ${kk} ${n} Kästchen.`, 'Welcher Näherungswert für π ergibt sich daraus?'), L1(x), [[rund(n / (r * r), 4), HG], [rund((2 * n) / (r * r), 4), HG]], hN1M,
        { nachweis: [RG(`4 · ${n} : ${r * r} = ${n2t(x)}`), FREI('Der ganze Kreis hat viermal so viele Kästchen, und A = π · r².')] }); },
  ]);
  const hN1E = H('E', 'Grenze π von unten und von oben ein. Überlege, wie genau ein Verfahren ist.');
  S(N1, 'E', [
    () => aw(Z('Archimedes rechnete mit einem 96-Eck im Kreis und einem 96-Eck um den Kreis.', 'Was zeigte er damit?'),
      [opt('π liegt zwischen den Umfängen der beiden Vielecke, jeweils geteilt durch den Durchmesser.', true), opt('π ist genau der Umfang des inneren Vielecks geteilt durch den Durchmesser.', false, SF), opt('π ist der Mittelwert von 3 und 4.', false, SF), opt('Ein 96-Eck ist schon ein Kreis.', false, SF)], hN1E,
      { nachweis: [FREI('Das innere Vieleck ist kürzer, das äußere länger als der Kreis.')] }),
    () => { const d = wahl([150, 250, 400, 80, 320]);
      return zp(Z(`Jemand rechnet den Umfang eines Kreises mit d = ${d} cm mit π ≈ 3 statt mit π.`, 'Um wie viel ist sein Ergebnis zu klein?', RUNDE), (p) => (p - 3) * d, [[(p) => p * d, SF], [() => 3 * d, SF]], hN1E, { einheit: 'cm', nachweis: [WERT(`(π − 3) · ${d}`)] }); },
    () => aw(Z('In einem Kreis mit dem Radius 1 liegt ein Quadrat. Seine Seite ist √2 lang.', 'Welche untere Grenze für π ergibt sein Umfang?'), [opt('2√2 ≈ 2,83', true), opt('4√2 ≈ 5,66', false, RD), opt('√2 ≈ 1,41', false, SS), opt('8√2 ≈ 11,31', false, SF)], hN1E,
      { nachweis: [RG('4 · √2 : 2 ≈ 2,83'), FREI('Umfang des Quadrats durch den Durchmesser 2.')] }),
    () => { const [r, si, sa] = wahl([[10, 5.18, 5.36], [5, 2.59, 2.68], [20, 10.35, 10.72]]), a = rund((12 * si) / (2 * r), 4), b = rund((12 * sa) / (2 * r), 4);
      return TR(luecken(Z(`Ein Kreis hat den Radius ${r} cm.`, `Ein regelmäßiges Zwölfeck im Kreis hat Seiten von ${n2t(si)} cm, eines um den Kreis hat Seiten von ${n2t(sa)} cm.`, 'Grenze π ein: Teile beide Umfänge durch den Durchmesser.', '{{a}} < π < {{b}}'), { a: lk(L1(a), [[rund((12 * si) / r, 4), RD]]), b: lk(L1(b), [[rund((12 * sa) / r, 4), RD]]) }, hN1E,
        { nachweis: [RG(`12 · ${n2t(si)} : ${2 * r} = {{a}}`, `12 · ${n2t(sa)} : ${2 * r} = {{b}}`)] })); },
    () => { const liste = mische([['π ist eine irrationale Zahl.', true], ['22⁄7 ist genau gleich π.', false, SF], ['Der Umfang jedes Kreises geteilt durch seinen Durchmesser ergibt π.', true], ['π hängt von der Größe des Kreises ab.', false, SF], ['3,14 ist ein gerundeter Wert für π.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hN1E); },
    () => aw(Z('Ein regelmäßiges Vieleck liegt im Kreis.', 'Die Zahl seiner Ecken wird immer weiter verdoppelt.', 'Was passiert mit seinem Umfang?'),
      [opt('Er kommt dem Kreisumfang immer näher, bleibt aber kleiner.', true), opt('Er wird irgendwann größer als der Kreisumfang.', false, SF), opt('Er wird immer kleiner.', false, SF), opt('Er verdoppelt sich jedes Mal.', false, SF)], hN1E,
      { nachweis: [FREI('Jede Sehne ist kürzer als ihr Bogen.')] }),
  ]);
}
