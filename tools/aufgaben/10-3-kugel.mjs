// Aufgaben zu 10.3.5 „Kugel. Volumen“ (U1, U2) und 10.3.6 „Kugel. Oberflächeninhalt“ (O1, O2) nach ADR 0088.
// U1: Volumen von Kugel und Halbkugel. U2: rückwärts über die dritte Wurzel, Masse aus der Dichte (ab M).
// O1: Oberflächeninhalt von Kugel und Halbkugel. O2: rückwärts, Material und Kosten (ab M).
// Gerechnet wird ab F mit Taschenrechner und π-Taste; auf F steht die Formel im Auftrag.

import { S, H, Z, zz, wahl, mische, kind, luecken, zuordnen, lk, opt, n2t, aw, awT, aussagen, AUFTRAG_AUSSAGEN, TR, OHNE, ur, r1, RUNDE, ENDE, zp, LP, lueckenP,
  RG, WERT, PAARE, FREI, bildkarten, uV, uO, kV, zV, KUG, kegBild, kugBild, halbBild, bau, kugT, zylT, kegT, halbT, mq,
  RD, PV, SS, SF, VO, UF, K23, K43, KW, HK, EK, DI, HA, WV, PW, KD } from './10-3-gemeinsam.mjs';

const U1 = '10.3.5-U1', U2 = '10.3.5-U2', O1 = '10.3.6-O1', O2 = '10.3.6-O2';
const KG = 'kubikwurzel-geteilt', WK = 'volumen-waechst-wie-kante', KVW = 'koerper-verwechselt';
const dez = (a, b) => zz(a, b) / 10;
const P = Math.PI;

export function kugel10() {
  // ================= U1: Volumen von Kugel und Halbkugel =================
  const hU1F = H('F', 'Das Volumen der Kugel ist V = 4⁄3 · π · r³. Dabei ist r³ = r · r · r.',
    ['r = 1 cm: V = 4⁄3 · π · 1³ ≈ 4,2 cm³.', 'r = 10 cm: V = 4⁄3 · π · 10³ ≈ 4188,8 cm³.'],
    'Tippe 4 : 3 · π · r³ in den Taschenrechner. Nimm den Radius, nicht den Durchmesser.');
  S(U1, 'F', [
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return zp(Z('Berechne das Volumen der Kugel.', 'V = 4⁄3 · π · r³', RUNDE), (p) => uV(p, r), [[(p) => (4 / 3) * p * r * r, K23], [(p) => p * r ** 3, K43], [(p) => uO(p, r), VO]], hU1F,
        { einheit: 'cm³', bild: kugBild(r), nachweis: [KUG('V', { r })] }); },
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return aw(Z('Im Bild steht der Durchmesser der Kugel.', 'Gib den Radius an.'), [opt(`r = ${r} cm`, true), opt(`r = ${2 * r} cm`, false, RD), opt(`r = ${4 * r} cm`, false, RD)], hU1F,
        { bild: kugBild(r, 'cm', { zeige: 'd' }), nachweis: [KUG('r', { d: 2 * r })] }); },
    () => { const r = wahl([2, 3, 4, 5]);
      return lueckenP(Z('Berechne das Volumen der Kugel in zwei Schritten.', RUNDE, `r³ = ${r} · ${r} · ${r} = {{k}}`, 'V = 4⁄3 · π · r³ ≈ {{V}} cm³'),
        { k: lk(r ** 3, [[r * r, K23], [3 * r, K23]]), V: LP((p) => uV(p, r), [[(p) => (4 / 3) * p * r * r, K23], [(p) => p * r ** 3, K43]]) }, hU1F,
        { bild: kugBild(r), nachweis: [RG(`${r}³ = {{k}}`), KUG('V', { r }, 'V')] }); },
    () => { const r = wahl([2, 3]);
      return bildkarten(Z('Ein Körper ist eine Halbkugel.', 'Kreuze die Halbkugel an.'), [[halbBild(r, 'cm', { zeige: '' }), true], [kugBild(r, 'cm', { zeige: '' }), false, KVW], [kegBild(r, r + 1, 'cm', { zeige: '' }), false, KVW]], hU1F,
        { nachweis: [FREI('Die Halbkugel hat eine Wölbung und eine ebene Kreisfläche.')] }); },
    () => { const d = wahl([4, 6, 8, 10, 12]);
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen der Kugel.', 'V = 4⁄3 · π · r³', RUNDE), (p) => uV(p, d / 2), [[(p) => uV(p, d), RD], [(p) => p * (d / 2) ** 3, K43]], hU1F,
        { einheit: 'cm³', bild: kugBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KUG('V', { d })] }); },
    () => { const r = wahl([3, 4, 5, 6]);
      return zp(Z('Berechne das Volumen der Halbkugel.', 'V = 2⁄3 · π · r³', RUNDE), (p) => uV(p, r) / 2, [[(p) => uV(p, r), SS], [(p) => (2 / 3) * p * r * r, K23]], hU1F,
        { einheit: 'cm³', bild: halbBild(r), nachweis: [KUG('V', { r, halb: true })] }); },
  ]);
  const hU1G = H('G', 'V = 4⁄3 · π · r³. Die Halbkugel hat das halbe Volumen. Ist der Durchmesser gegeben, halbierst du ihn zuerst.',
    ['d = 2 cm: r = 1 cm. V = 4⁄3 · π · 1³ ≈ 4,2 cm³.', 'd = 20 cm: r = 10 cm. V = 4⁄3 · π · 10³ ≈ 4188,8 cm³.'],
    'Schreibe zuerst r auf. Tippe dann 4 : 3 · π · r³ in einem Zug ein.');
  S(U1, 'G', [
    () => { const r = dez(15, 75);
      return zp(Z('Berechne das Volumen der Kugel.', RUNDE), (p) => uV(p, r), [[(p) => (4 / 3) * p * r * r, K23], [(p) => p * r ** 3, K43]], hU1G,
        { einheit: 'cm³', bild: kugBild(r), nachweis: [KUG('V', { r })] }); },
    () => { const [n, d] = wahl([['Tennisball', 6.6], ['Handball', 18], ['Basketball', 24], ['Tischtennisball', 4], ['Fußball', 22]]);
      return zp(Z(`Ein ${n} hat den Durchmesser ${n2t(d)} cm.`, 'Berechne sein Volumen.', RUNDE), (p) => uV(p, d / 2), [[(p) => uV(p, d), RD], [(p) => uO(p, d / 2), VO]], hU1G,
        { einheit: 'cm³', nachweis: [KUG('V', { d })] }); },
    () => { const r = wahl([8, 10, 12, 15]);
      return zp(Z('Eine Schüssel hat die Form einer Halbkugel.', 'Berechne ihr Volumen.', RUNDE), (p) => uV(p, r) / 2, [[(p) => uV(p, r), SS], [(p) => uV(p, 2 * r) / 2, RD]], hU1G,
        { einheit: 'cm³', bild: halbBild(r, 'cm', { kopf: true }), nachweis: [KUG('V', { r, halb: true })] }); },
    () => { const rs = mische([1, 2, 3, 4, 5]).slice(0, 3);
      return zuordnen(Z('Ordne jedem Radius das Volumen der Kugel zu.'), rs.map((r) => [`r = ${r} cm`, `V ≈ ${n2t(r1(uV(P, r)))} cm³`]), hU1G,
        { taschenrechner: true, nachweis: [PAARE, FREI(`V = 4⁄3 · π · r³: ${rs.map((r) => `r = ${r} cm ergibt ${n2t(r1(uV(P, r)))} cm³`).join(', ')}.`)] }); },
    () => { const r = wahl([2, 3, 4, 5]), k = kind();
      return TR(ur(Z(`Eine Kugel hat r = ${r} cm.`, `${k} rechnet: V = 4⁄3 · π · ${r}² ≈ ${n2t(r1((4 / 3) * P * r * r))} cm³`, 'Beurteile die Rechnung.'), r1((4 / 3) * P * r * r), r1(uV(P, r)), K23, [[r1(P * r ** 3), K43]], hU1G,
        { term: `4⁄3 · π · ${r}³`, einheit: 'cm³', bild: kugBild(r) })); },
    () => { const r = wahl([2, 3, 5]);
      return awT(Z(`Kugel A hat r = ${r} cm.`, `Kugel B hat r = ${2 * r} cm.`, 'Vergleiche die Volumen.'), [opt('B hat das 8-fache Volumen.', true), opt('B hat das doppelte Volumen.', false, WK), opt('B hat das 4-fache Volumen.', false, K23)], hU1G,
        { nachweis: [RG(`4⁄3 · π · ${2 * r}³ = 8 · 4⁄3 · π · ${r}³`)] }); },
  ]);
  const hU1M = H('M', 'V = 4⁄3 · π · r³. Aus dem Umfang bekommst du den Radius mit r = u : (2 · π). 1 dm³ ist 1 Liter.',
    'Bestimme zuerst den Radius in der passenden Einheit. Setze ihn dann in die Formel ein und runde erst am Ende.');
  S(U1, 'M', [
    () => { const u = wahl([60, 65, 68, 70, 75, 78]);
      return zp(Z(`Ein Ball hat den Umfang ${u} cm.`, 'Berechne zuerst den Radius und dann das Volumen.', ENDE), (p) => uV(p, u / (2 * p)), [[(p) => uV(p, u / p), RD], [(p) => u / (2 * p), SS]], hU1M,
        { einheit: 'cm³', nachweis: [KUG('V', { u })] }); },
    () => { const d = wahl([20, 24, 30, 36, 40]);
      return zp(Z(`Eine Salatschüssel hat innen die Form einer Halbkugel mit dem Durchmesser ${d} cm.`, 'Berechne, wie viel Liter hineinpassen.', RUNDE), (p) => uV(p, d / 2) / 2000, [[(p) => uV(p, d / 2) / 1000, SS], [(p) => uV(p, d) / 2000, RD]], hU1M,
        { einheit: 'l', nachweis: [KUG('V', { d, halb: true }, null, { mal: 0.001 })] }); },
    () => { const r = wahl([2, 2.5, 3]), n = wahl([3, 4, 5, 6]);
      return zp(Z(`Eine Eiskugel hat den Radius ${n2t(r)} cm. In einem Becher sind ${n} Kugeln.`, 'Berechne, wie viel Milliliter Eis das zusammen sind.', RUNDE), (p) => n * uV(p, r), [[(p) => uV(p, r), SS], [(p) => n * uV(p, 2 * r), RD]], hU1M,
        { einheit: 'ml', nachweis: [KUG('V', { r }, null, { mal: n })] }); },
    () => { const d = wahl([8, 10, 12, 14]);
      return awT(Z(`Eine Halbkugel hat den Durchmesser d = ${d} cm.`, 'Wähle die Rechnung für ihr Volumen.'),
        [opt(`2⁄3 · π · ${d / 2}³`, true), opt(`4⁄3 · π · ${d / 2}³`, false, SS), opt(`2⁄3 · π · ${d}³`, false, RD), opt(`2⁄3 · π · ${d / 2}²`, false, K23)], hU1M,
        { nachweis: [KUG('V', { d, halb: true })] }); },
    () => { const a = wahl([6, 8, 10, 12]);
      return zp(Z(`Aus einem Holzwürfel mit der Kantenlänge ${a} cm wird die größte mögliche Kugel gedrechselt.`, 'Berechne, wie viel cm³ Holz dabei abfallen.', RUNDE), (p) => a ** 3 - uV(p, a / 2), [[(p) => uV(p, a / 2), SF], [(p) => a ** 3 - uV(p, a), RD]], hU1M,
        { einheit: 'cm³', nachweis: [WERT(`${a}³ − 4⁄3 · π · ${a / 2}³`)] }); },
    () => { const a = wahl([4, 6, 10, 20]);
      return zp(Z(`In einen Würfel mit der Kantenlänge ${a} cm passt genau eine Kugel. Ihr Durchmesser ist so lang wie die Kante.`, 'Berechne, wie viel Prozent des Würfels die Kugel ausfüllt.', RUNDE), (p) => (100 * uV(p, a / 2)) / a ** 3, [[(p) => 100 - (100 * uV(p, a / 2)) / a ** 3, SF], [(p) => (100 * uV(p, a)) / a ** 3 / 10, RD]], hU1M,
        { einheit: '%', nachweis: [WERT(`100 · 4⁄3 · π · ${a / 2}³ : ${a}³`)] }); },
  ]);
  const hU1E = H('E', 'Zerlege in bekannte Körper: Eine Hohlkugel ist große Kugel minus kleine Kugel. Verdrängtes Wasser hat das Volumen des eingetauchten Körpers.');
  S(U1, 'E', [
    () => { const ri = wahl([4, 5, 6, 8]), w = wahl([0.5, 1, 1.5, 2]), R = ri + w;
      return zp(Z(`Eine Hohlkugel hat den Außenradius ${n2t(R)} cm. Ihre Wand ist ${n2t(w)} cm dick.`, 'Berechne das Volumen des Materials.', ENDE), (p) => uV(p, R) - uV(p, ri), [[(p) => uV(p, R) + uV(p, ri), HA], [(p) => uV(p, w), SS], [(p) => uV(p, R) - uV(p, w), SS]], hU1E,
        { einheit: 'cm³', nachweis: [KUG('V', { r: R, innen: ri })] }); },
    () => { const r = wahl([3, 4, 5, 6]);
      return zp(Z(`Eine Kugel mit r = ${r} cm steckt genau in einem Zylinder: Sie berührt den Boden, den Deckel und den Mantel.`, 'Berechne, wie viel Prozent des Zylinders die Kugel ausfüllt.', RUNDE), () => 200 / 3, [[100 / 3, SF], [50, WK]], hU1E,
        { einheit: '%', bild: bau([zylT([0, 0], 0, r, 2 * r), kugT([0, 0], 0, r)], []), nachweis: [WERT(`100 · 4⁄3 · π · ${r}³ : (π · ${r}² · ${2 * r})`)] }); },
    () => { const r = wahl([2, 3, 4]), R = wahl([5, 6, 8]);
      return zp(Z(`In einem Messzylinder mit dem Innenradius ${R} cm steht Wasser. Eine Kugel aus Stahl mit r = ${r} cm wird ganz eingetaucht.`, 'Berechne, um wie viel Zentimeter das Wasser steigt.', RUNDE), (p) => uV(p, r) / (p * R * R), [[(p) => uV(p, r) / (2 * p * R), 'zyl-r-nicht-quadriert'], [(p) => (p * r ** 3) / (p * R * R), K43]], hU1E,
        { einheit: 'cm', nachweis: [WERT(`4⁄3 · π · ${r}³ : (π · ${R}²)`)] }); },
    () => { const k = kind();
      return aw(Z(`${k} füllt einen Kegel mit Sand und schüttet ihn in eine Halbkugel. Kegel und Halbkugel haben den Radius r, der Kegel ist auch r hoch. Nach zwei Kegeln ist die Halbkugel genau voll.`, 'Begründe mit dem Versuch die Formel für das Volumen der Kugel.'),
        [opt('Zwei Kegel füllen die Halbkugel, also vier die Kugel: V = 4 · 1⁄3 · π · r² · r = 4⁄3 · π · r³.', true), opt('Zwei Kegel füllen die Halbkugel, also zwei die Kugel: V = 2⁄3 · π · r³.', false, SS),
          opt('Die Kugel ist rund, deshalb kommt π zweimal vor: V = π² · r³.', false, K43), opt('Der Versuch zeigt, dass Kegel und Kugel das gleiche Volumen haben.', false, SF)], hU1E,
        { nachweis: [FREI('Umfüllversuch: 2 · V(Kegel mit h_K = r) = V(Halbkugel), also V(Kugel) = 4 · 1⁄3 · π · r² · r.')] }); },
    () => zp(Z('Die Erde ist fast eine Kugel mit dem Radius 6371 km.', 'Berechne ihr Volumen in Billionen km³ (1 Billion = 1 000 000 000 000).', RUNDE), (p) => uV(p, 6371) / 1e12, [[(p) => uV(p, 12742) / 1e12, RD], [(p) => uO(p, 6371) / 1e6, VO]], hU1E,
      { einheit: 'Billionen km³', nachweis: [KUG('V', { r: 6371 }, null, { mal: 1e-12 })] }),
    () => { const liste = mische([['Bei doppeltem Radius ist das Volumen 8-mal so groß.', true], ['Eine Halbkugel hat das Volumen von zwei Kegeln mit gleichem Radius r und der Körperhöhe r.', true], ['Eine Kugel füllt zwei Drittel des Zylinders, in den sie genau passt.', true],
        ['Bei doppeltem Durchmesser ist das Volumen 4-mal so groß.', false, K23], ['Eine Kugel mit d = 10 cm hat das Volumen 4⁄3 · π · 10³ cm³.', false, RD]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen über Kugeln.', AUFTRAG_AUSSAGEN(liste)), liste, hU1E, {}); },
  ]);

  // ================= U2: rückwärts, Masse aus der Dichte =================
  const hU2F = H('F', 'Aus r³ bekommst du r mit der dritten Wurzel: Welche Zahl ergibt dreimal mit sich selbst malgenommen r³?',
    ['r³ = 1000: r = 10, denn 10 · 10 · 10 = 1000.', 'r³ = 1: r = 1, denn 1 · 1 · 1 = 1.'],
    'Probiere kleine Zahlen aus, zum Beispiel 2 · 2 · 2 = 8 oder 3 · 3 · 3 = 27.');
  S(U2, 'F', [
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return OHNE(luecken(Z(`Die Kugel hat den Radius r = ${r} cm.`, 'Ergänze die Rechnung.', `r³ = ${r} · ${r} · ${r} = {{k}}`), { k: lk(r ** 3, [[r * r, K23], [3 * r, K23]]) }, hU2F,
        { bild: kugBild(r), nachweis: [RG(`${r}³ = {{k}}`)] })); },
    () => { const r = wahl([2, 3, 4, 5]);
      return aw(Z(`Für eine Kugel gilt r³ = ${r ** 3}.`, 'Gib den Radius an.'), [opt(`r = ${r} cm`, true), opt(`r = ${n2t(r1(Math.sqrt(r ** 3)))} cm`, false, KW), opt(`r = ${n2t(r1(r ** 3 / 3))} cm`, false, KG)], hU2F,
        { bild: kugBild(r, 'cm', { frage: 'r' }), nachweis: [RG(`∛${r ** 3} = ${r}`)] }); },
    () => { const rs = mische([2, 3, 4, 5, 10]).slice(0, 3);
      return zuordnen(Z('Bei einer Kugel kennst du r³.', 'Ordne jedem Wert den Radius zu.'), rs.map((r) => [`r³ = ${r ** 3}`, `r = ${r} cm`]), hU2F,
        { bild: kugBild(3, 'cm', { frage: 'r' }), nachweis: [FREI(`Dritte Wurzel: ${rs.map((r) => `∛${r ** 3} = ${r}`).join(', ')}.`)] }); },
    () => { const V = wahl([904, 524, 268, 1436, 2144]);
      return OHNE(luecken(Z(`Eine Kugel hat das Volumen ${V} cm³.`, 'Sie wird in zwei gleiche Halbkugeln geschnitten.', 'Ergänze den Satz.', 'Jede Halbkugel hat das Volumen {{h}} cm³.'), { h: lk(V / 2, [[V * 2, SS], [V, SS]]) }, hU2F,
        { bild: halbBild(4, 'cm', { zeige: '' }), nachweis: [RG(`${V} : 2 = {{h}}`)] })); },
    () => { const r = wahl([4, 5, 6]), d = 2 * r - 2;
      return aw(Z(`Kugel A hat den Radius ${r} cm.`, `Kugel B hat den Durchmesser ${d} cm.`, 'Entscheide, welche Kugel das größere Volumen hat.'), [opt('Kugel A', true), opt('Kugel B', false, RD), opt('Beide sind gleich groß.', false, RD)], hU2F,
        { bild: bau([kugT([0, 0], 0, r), kugT([2.4 * r, 0], 0, d / 2)], [mq([0, 0, r], [r, 0, r], `r = ${r} cm`, 'cm', { linie: true }), mq([2.4 * r - d / 2, 0, d / 2], [2.4 * r + d / 2, 0, d / 2], `d = ${d} cm`, 'cm', { linie: true })]),
          nachweis: [FREI(`Kugel B hat nur den Radius ${d / 2} cm. Der größere Radius gibt das größere Volumen.`)] }); },
    () => { const d = wahl([4, 6, 8, 10]);
      return lueckenP(Z(`Die Kugel hat den Durchmesser d = ${d} cm.`, RUNDE, 'r = {{r}} cm', 'V = 4⁄3 · π · r³ ≈ {{V}} cm³'), { r: lk(d / 2, [[2 * d, RD], [d, RD]]), V: LP((p) => uV(p, d / 2), [[(p) => uV(p, d), RD]]) }, hU2F,
        { bild: kugBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KUG('r', { d }, 'r'), KUG('V', { d }, 'V')] }); },
  ]);
  const hU2G = H('G', 'Rückwärts: r³ = 3 · V : (4 · π). Danach ziehst du die dritte Wurzel.',
    ['V = 500 cm³: r³ = 1500 : (4 · π) ≈ 119,4. r ≈ 4,9 cm.', 'V = 50 cm³: r³ = 150 : (4 · π) ≈ 11,9. r ≈ 2,3 cm.'],
    'Rechne zuerst r³ aus. Drücke dann die Taste für die dritte Wurzel.');
  S(U2, 'G', [
    () => { const V = zz(10, 90) * 10;
      return lueckenP(Z(`Eine Kugel hat das Volumen V = ${V} cm³.`, 'Berechne den Radius in zwei Schritten.', RUNDE, `r³ = 3 · ${V} : (4 · π) ≈ {{k}}`, 'r ≈ {{r}} cm'),
        { k: LP((p) => (3 * V) / (4 * p), [[(p) => V / (4 * p), K43]]), r: LP((p) => Math.cbrt((3 * V) / (4 * p)), [[(p) => Math.sqrt((3 * V) / (4 * p)), KW], [(p) => V / (4 * p), KG]]) }, hU2G,
        { nachweis: [WERT(`3 · ${V} : (4 · π)`, 'k'), KUG('r', { V }, 'r')] }); },
    () => { const V = zz(20, 400) * 10;
      return zp(Z(`Eine Kugel hat das Volumen V = ${V} cm³.`, 'Berechne den Radius.', 'Nutze r = ∛(3 · V : (4 · π)).', RUNDE), (p) => Math.cbrt((3 * V) / (4 * p)), [[(p) => Math.sqrt((3 * V) / (4 * p)), KW], [(p) => Math.cbrt(V / p), K43]], hU2G,
        { einheit: 'cm', bild: kugBild(r1(Math.cbrt((3 * V) / (4 * P))), 'cm', { frage: 'r' }), nachweis: [KUG('r', { V }, null, { anders: true })] }); },
    () => { const k = wahl([30, 50, 70, 90, 200]);
      return awT(Z(`Für eine Kugel gilt r³ = ${k}.`, 'Wähle die richtige Rechnung für r.'), [opt(`r = ∛${k}`, true), opt(`r = √${k}`, false, KW), opt(`r = ${k} : 3`, false, KG)], hU2G,
        { nachweis: [FREI('r³ wird mit der dritten Wurzel aufgelöst.')] }); },
    () => { const V = zz(30, 300) * 10;
      return zp(Z(`Eine Kugel hat das Volumen V = ${V} cm³.`, 'Berechne den Durchmesser.', RUNDE), (p) => 2 * Math.cbrt((3 * V) / (4 * p)), [[(p) => Math.cbrt((3 * V) / (4 * p)), RD], [(p) => 2 * Math.sqrt((3 * V) / (4 * p)), KW]], hU2G,
        { einheit: 'cm', bild: kugBild(r1(Math.cbrt((3 * V) / (4 * P))), 'cm', { zeige: 'd', frage: 'd' }), nachweis: [KUG('d', { V }, null, { anders: true })] }); },
    () => { const V = zz(20, 200) * 10;
      return zp(Z(`Eine Halbkugel hat das Volumen V = ${V} cm³.`, 'Berechne den Radius.', 'Nutze r = ∛(3 · V : (2 · π)).', RUNDE), (p) => Math.cbrt((3 * V) / (2 * p)), [[(p) => Math.cbrt((3 * V) / (4 * p)), SS], [(p) => Math.sqrt((3 * V) / (2 * p)), KW]], hU2G,
        { einheit: 'cm', bild: halbBild(r1(Math.cbrt((3 * V) / (2 * P))), 'cm', { frage: 'r' }), nachweis: [KUG('r', { V, halb: true }, null, { anders: true })] }); },
    () => { const r = wahl([3, 4, 5, 6]), k3 = r1((3 * r1(uV(P, r))) / (4 * P)), V = r1(uV(P, r)), k = kind();
      return TR(ur(Z(`Eine Kugel hat V = ${n2t(V)} cm³.`, `Daraus folgt r³ ≈ ${n2t(k3)}.`, `${k} rechnet: r = √${n2t(k3)} ≈ ${n2t(r1(Math.sqrt(k3)))} cm`, 'Beurteile die Rechnung.'), r1(Math.sqrt(k3)), r, KW, [[r1(k3 / 3), KG]], hU2G,
        { term: `∛${n2t(k3)}`, einheit: 'cm' })); },
  ]);
  const hU2M = H('M', 'Rückwärts: r = ∛(3 · V : (4 · π)). Die Masse ist Volumen mal Dichte; achte auf die Einheiten (1 kg = 1000 g, 1 Liter = 1 dm³).',
    'Schreibe auf, was gegeben ist: Volumen, Masse oder Dichte. Rechne zuerst das Volumen aus und stelle dann nach dem Radius um.');
  S(U2, 'M', [
    () => { const V = wahl([200, 500, 1000, 1500, 2000, 5000]);
      return zp(Z(`Ein kugelförmiger Tank soll ${V} Liter fassen.`, 'Berechne seinen Durchmesser innen in Dezimetern.', RUNDE), (p) => 2 * Math.cbrt((3 * V) / (4 * p)), [[(p) => Math.cbrt((3 * V) / (4 * p)), RD], [(p) => 2 * Math.sqrt((3 * V) / (4 * p)), KW]], hU2M,
        { einheit: 'dm', nachweis: [KUG('d', { V })] }); },
    () => { const [d, di, n] = wahl([[12, 7.86, 'Stahl'], [11, 7.86, 'Stahl'], [10, 8.5, 'Messing'], [9.5, 7.86, 'Stahl']]);
      return zp(Z(`Eine Kugelstoßkugel aus ${n} hat den Durchmesser ${n2t(d)} cm. Die Dichte von ${n} ist ${n2t(di)} g pro cm³.`, 'Berechne die Masse der Kugel in Kilogramm.', RUNDE), (p) => (uV(p, d / 2) * di) / 1000, [[(p) => uV(p, d / 2) / 1000, DI], [(p) => (uV(p, d) * di) / 1000, RD]], hU2M,
        { einheit: 'kg', nachweis: [KUG('V', { d }, null, { mal: di / 1000 })] }); },
    () => { const m = wahl([500, 800, 1000, 1500, 2000]), di = wahl([7.9, 8.9, 11.3]);
      return lueckenP(Z(`Eine Kugel aus Metall wiegt ${m} g. Die Dichte ist ${n2t(di)} g pro cm³.`, 'Berechne das Volumen und den Radius der Kugel.', ENDE, 'V ≈ {{V}} cm³', 'r ≈ {{r}} cm'),
        { V: LP(() => m / di, [[m * di, DI]]), r: LP((p) => Math.cbrt((3 * m) / (4 * p * di)), [[(p) => Math.sqrt((3 * m) / (4 * p * di)), KW]]) }, hU2M,
        { nachweis: [WERT(`${m} : ${n2t(di)}`, 'V'), WERT(`∛(3 · ${m} : ${n2t(di)} : (4 · π))`, 'r')] }); },
    () => { const V = wahl([100, 250, 400, 900]);
      return awT(Z(`Eine Kugel hat das Volumen ${V} cm³.`, 'Wähle die Rechnung für den Radius.'),
        [opt(`∛(3 · ${V} : (4 · π))`, true), opt(`√(3 · ${V} : (4 · π))`, false, KW), opt(`∛(${V} : (4 · π))`, false, K43), opt(`3 · ${V} : (4 · π)`, false, KW)], hU2M,
        { nachweis: [KUG('r', { V })] }); },
    () => { const a = wahl([2, 3, 4, 5, 6]);
      return zp(Z(`Ein Würfel aus Gold mit der Kantenlänge ${a} cm wird eingeschmolzen und zu einer Kugel gegossen.`, 'Berechne den Radius der Kugel.', RUNDE), (p) => Math.cbrt((3 * a ** 3) / (4 * p)), [[a / 2, SS], [(p) => Math.sqrt((3 * a ** 3) / (4 * p)), KW]], hU2M,
        { einheit: 'cm', nachweis: [KUG('r', { V: a ** 3 })] }); },
    () => { const r = wahl([1, 1.5, 2]), n = wahl([10, 20, 50, 100]);
      return zp(Z(`${n} kleine Kugeln aus Blei mit r = ${n2t(r)} cm werden zu einer großen Kugel zusammengeschmolzen.`, 'Berechne den Radius der großen Kugel.', RUNDE), () => r * Math.cbrt(n), [[r * Math.sqrt(n), KW], [r * n, WK]], hU2M,
        { einheit: 'cm', nachweis: [WERT(`∛(${n} · ${n2t(r)}³)`)] }); },
  ]);
  const hU2E = H('E', 'Verbinde die Schritte: Masse und Dichte geben das Volumen, das Volumen gibt den Radius. Bei Hohlkugeln zählt nur das Material: außen minus innen.');
  S(U2, 'E', [
    () => { const R = wahl([5, 6, 8, 10]), w = wahl([0.5, 1]), di = wahl([7.9, 2.7, 8.9]);
      return zp(Z(`Eine Hohlkugel aus Metall hat den Außenradius ${R} cm und eine ${n2t(w)} cm dicke Wand. Die Dichte ist ${n2t(di)} g pro cm³.`, 'Berechne die Masse der Hohlkugel in Gramm.', ENDE), (p) => (uV(p, R) - uV(p, R - w)) * di, [[(p) => uV(p, R) * di, SS], [(p) => uV(p, R) - uV(p, R - w), DI]], hU2E,
        { einheit: 'g', nachweis: [KUG('V', { r: R, innen: R - w }, null, { mal: di })] }); },
    () => { const d = wahl([6, 7, 8]), di = wahl([19.3, 10.5]), n = di === 19.3 ? 'Gold' : 'Silber', pr = di === 19.3 ? 60 : 1;
      return lueckenP(Z(`Eine massive Kugel aus ${n} hat den Durchmesser ${d} cm. Die Dichte von ${n} ist ${n2t(di)} g pro cm³, ein Gramm kostet ${pr} €.`, 'Berechne die Masse und den Wert der Kugel.', ENDE, 'm ≈ {{m}} g', `Wert ≈ {{w}} €`),
        { m: LP((p) => uV(p, d / 2) * di, [[(p) => uV(p, d) * di, RD], [(p) => uV(p, d / 2), DI]]), w: LP((p) => uV(p, d / 2) * di * pr * (pr === 1 ? 1.0000001 : 1), [[(p) => uV(p, d / 2) * pr * 3, DI]]) }, hU2E,
        { nachweis: [KUG('V', { d }, 'm', { mal: di }), KUG('V', { d }, 'w', { mal: di * pr })] }); },
    () => { const m = wahl([50, 80, 120, 200]), di = wahl([0.24, 0.9, 0.7]), n = di === 0.24 ? 'Kork' : di === 0.9 ? 'Wachs' : 'Holz';
      return zp(Z(`Eine Kugel aus ${n} wiegt ${m} g. Die Dichte von ${n} ist ${n2t(di)} g pro cm³.`, 'Berechne den Durchmesser der Kugel.', ENDE), (p) => 2 * Math.cbrt((3 * m) / (4 * p * di)), [[(p) => 2 * Math.cbrt((3 * m * di) / (4 * p)), DI], [(p) => Math.cbrt((3 * m) / (4 * p * di)), RD]], hU2E,
        { einheit: 'cm', nachweis: [WERT(`2 · ∛(3 · ${m} : ${n2t(di)} : (4 · π))`)] }); },
    () => aw(Z('Eine Kugel soll das doppelte Volumen bekommen.', 'Entscheide und begründe, wie sich der Radius ändern muss.'),
      [opt('Er wird mit ∛2 ≈ 1,26 malgenommen, denn 1,26³ ≈ 2.', true), opt('Er wird verdoppelt, denn doppelter Radius heißt doppeltes Volumen.', false, WK), opt('Er wird mit √2 ≈ 1,41 malgenommen, denn 1,41² ≈ 2.', false, KW), opt('Er wird um 2 cm größer.', false, 'aehnlich-addiert')], hU2E,
      { taschenrechner: true, nachweis: [RG('∛2 ≈ 1,26')] }),
    () => { const R = wahl([4, 5, 6]), h = wahl([1, 1.5, 2]);
      return zp(Z(`In einem Glaszylinder mit dem Innenradius ${R} cm steigt das Wasser um ${n2t(h)} cm, als eine Kugel ganz eingetaucht wird.`, 'Berechne den Radius der Kugel.', RUNDE), () => Math.cbrt((3 * R * R * h) / 4), [[Math.sqrt((3 * R * R * h) / 4), KW], [(p) => Math.cbrt(p * R * R * h), K43]], hU2E,
        { einheit: 'cm', nachweis: [WERT(`∛(3 · π · ${R}² · ${n2t(h)} : (4 · π))`)] }); },
    () => { const liste = mische([['Aus dem Volumen findet man den Radius mit der dritten Wurzel.', true], ['Zwei Kugeln aus dem gleichen Stoff mit doppeltem Radius wiegen 8-mal so viel.', true], ['Eine Hohlkugel wiegt weniger als eine massive Kugel mit gleichem Außenradius aus dem gleichen Stoff.', true],
        ['Die Masse einer Kugel ist ihr Volumen geteilt durch die Dichte.', false, DI], ['Halbes Volumen heißt halber Radius.', false, WK]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen.', AUFTRAG_AUSSAGEN(liste)), liste, hU2E, {}); },
  ]);

  // ================= O1: Oberflächeninhalt =================
  const hO1F = H('F', 'Der Oberflächeninhalt der Kugel ist O = 4 · π · r². Das sind vier Kreise mit dem Radius der Kugel.',
    ['r = 1 cm: O = 4 · π · 1² ≈ 12,6 cm².', 'r = 10 cm: O = 4 · π · 10² ≈ 1256,6 cm².'],
    'Tippe 4 · π · r² in den Taschenrechner. Die Hochzahl ist 2, denn es ist eine Fläche.');
  S(O1, 'F', [
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return zp(Z('Berechne den Oberflächeninhalt der Kugel.', 'O = 4 · π · r²', RUNDE), (p) => uO(p, r), [[(p) => p * r * r, EK], [(p) => 4 * p * r ** 3, K23], [(p) => uV(p, r), VO]], hO1F,
        { einheit: 'cm²', bild: kugBild(r), nachweis: [KUG('O', { r })] }); },
    () => { const r = wahl([2, 3, 4]);
      return aw(Z('Die Oberfläche der Kugel ist so groß wie mehrere Kreise mit dem gleichen Radius.', 'Gib an, wie viele Kreise es sind.'), [opt('4 Kreise', true), opt('2 Kreise', false, EK), opt('1 Kreis', false, EK)], hO1F,
        { bild: kugBild(r), nachweis: [FREI('O = 4 · π · r²: viermal die Kreisfläche π · r².')] }); },
    () => { const r = wahl([2, 3, 4, 5]);
      return lueckenP(Z('Berechne den Oberflächeninhalt der Kugel in zwei Schritten.', RUNDE, `r² = ${r} · ${r} = {{q}}`, 'O = 4 · π · r² ≈ {{O}} cm²'),
        { q: lk(r * r, [[2 * r, 'zyl-r-nicht-quadriert'], [r ** 3, K23]]), O: LP((p) => uO(p, r), [[(p) => p * r * r, EK], [(p) => 8 * p * r, 'zyl-r-nicht-quadriert']]) }, hO1F,
        { bild: kugBild(r), nachweis: [RG(`${r}² = {{q}}`), KUG('O', { r }, 'O')] }); },
    () => { const r = wahl([2, 3, 4]);
      return aw(Z('Ein Ball wird außen ganz mit Farbe angemalt.', 'Gib an, was du dafür berechnest.'), [opt('den Oberflächeninhalt', true), opt('das Volumen', false, VO), opt('den Durchmesser', false, SF)], hO1F,
        { bild: kugBild(r, 'cm', { zeige: '' }), nachweis: [FREI('Farbe liegt auf der Außenhaut: Das ist die Oberfläche.')] }); },
    () => { const d = wahl([4, 6, 8, 10, 12]);
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne den Oberflächeninhalt der Kugel.', 'O = 4 · π · r²', RUNDE), (p) => uO(p, d / 2), [[(p) => uO(p, d), RD], [(p) => p * (d / 2) ** 2, EK]], hO1F,
        { einheit: 'cm²', bild: kugBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KUG('O', { d })] }); },
    () => { const r = wahl([3, 4, 5, 6]);
      return zp(Z('Berechne die Wölbung der Halbkugel.', 'Die Wölbung ist die halbe Kugeloberfläche: 2 · π · r²', RUNDE), (p) => 2 * p * r * r, [[(p) => uO(p, r), SS], [(p) => 3 * p * r * r, HK]], hO1F,
        { einheit: 'cm²', bild: halbBild(r), nachweis: [KUG('O', { r, halb: true })] }); },
  ]);
  const hO1G = H('G', 'O = 4 · π · r². Die Wölbung der Halbkugel ist 2 · π · r². Liegt die Kreisfläche außen, kommt π · r² dazu.',
    ['d = 2 cm: r = 1 cm. O = 4 · π · 1² ≈ 12,6 cm².', 'd = 20 cm: r = 10 cm. O = 4 · π · 10² ≈ 1256,6 cm².'],
    'Schreibe zuerst r auf. Überlege bei der Halbkugel, ob die Kreisfläche mitzählt.');
  S(O1, 'G', [
    () => { const r = dez(15, 85);
      return zp(Z('Berechne den Oberflächeninhalt der Kugel.', RUNDE), (p) => uO(p, r), [[(p) => p * r * r, EK], [(p) => uV(p, r), VO]], hO1G,
        { einheit: 'cm²', bild: kugBild(r), nachweis: [KUG('O', { r })] }); },
    () => { const [n, d] = wahl([['Fußball', 22], ['Handball', 18], ['Basketball', 24], ['Volleyball', 21]]);
      return zp(Z(`Ein ${n} hat den Durchmesser ${d} cm.`, 'Berechne, wie viel Leder für seine Hülle nötig ist.', RUNDE), (p) => uO(p, d / 2), [[(p) => uO(p, d), RD], [(p) => uV(p, d / 2), VO]], hO1G,
        { einheit: 'cm²', nachweis: [KUG('O', { d })] }); },
    () => { const r = wahl([4, 5, 6, 8, 10]);
      return zp(Z('Die Halbkugel ist aus Holz.', 'Berechne ihren ganzen Oberflächeninhalt.', 'Denke an die Wölbung und an die Kreisfläche.', RUNDE), (p) => 3 * p * r * r, [[(p) => 2 * p * r * r, HK], [(p) => uO(p, r), SS]], hO1G,
        { einheit: 'cm²', bild: halbBild(r), nachweis: [KUG('O', { r, halb: true, kreis: true })] }); },
    () => OHNE(zuordnen(Z('Ordne jeder Größe ihre Formel zu.'), [['Volumen der Kugel', '4⁄3 · π · r³'], ['Oberflächeninhalt der Kugel', '4 · π · r²'], ['Flächeninhalt des Kreises', 'π · r²']], hO1G,
      { nachweis: [PAARE, FREI('Ein Volumen hat r³, eine Fläche r². Die Kugeloberfläche ist viermal die Kreisfläche.')] })),
    () => { const r = wahl([2, 3, 4, 5]), k = kind();
      return TR(ur(Z(`Eine Kugel hat r = ${r} cm.`, `${k} rechnet: O = π · ${r}² ≈ ${n2t(r1(P * r * r))} cm²`, 'Beurteile die Rechnung.'), r1(P * r * r), r1(uO(P, r)), EK, [[r1(2 * P * r * r), EK]], hO1G,
        { term: `4 · π · ${r}²`, einheit: 'cm²', bild: kugBild(r) })); },
    () => { const r = wahl([2, 3, 5]);
      return awT(Z(`Kugel A hat r = ${r} cm.`, `Kugel B hat r = ${2 * r} cm.`, 'Vergleiche die Oberflächeninhalte.'), [opt('B hat den 4-fachen Oberflächeninhalt.', true), opt('B hat den doppelten Oberflächeninhalt.', false, WK), opt('B hat den 8-fachen Oberflächeninhalt.', false, K23)], hO1G,
        { nachweis: [RG(`4 · π · ${2 * r}² = 4 · 4 · π · ${r}²`)] }); },
  ]);
  const hO1M = H('M', 'O = 4 · π · r². Für Material und Kosten zählt nur die Fläche, die wirklich bedeckt wird. Rechne in der Einheit, in der der Preis angegeben ist.',
    'Bestimme den Radius in der passenden Einheit. Rechne die Fläche aus und nimm sie erst dann mit dem Preis oder der Anzahl mal.');
  S(O1, 'M', [
    () => { const u = wahl([60, 65, 68, 70, 75]);
      return zp(Z(`Ein Ball hat den Umfang ${u} cm.`, 'Berechne zuerst den Radius und dann den Oberflächeninhalt.', ENDE), (p) => uO(p, u / (2 * p)), [[(p) => uO(p, u / p), RD], [(p) => uV(p, u / (2 * p)), VO]], hO1M,
        { einheit: 'cm²', nachweis: [KUG('O', { u })] }); },
    () => { const d = wahl([8, 10, 12, 16, 20]), pr = wahl([18, 25, 32, 40]);
      return zp(Z(`Die Kuppel einer Sternwarte ist eine Halbkugel mit dem Durchmesser ${d} m. Sie wird außen neu gestrichen. Ein Quadratmeter kostet ${pr} €.`, 'Berechne die Kosten.', ENDE), (p) => 2 * p * (d / 2) ** 2 * pr, [[(p) => uO(p, d / 2) * pr, SS], [(p) => 3 * p * (d / 2) ** 2 * pr, HK], [(p) => 2 * p * d * d * pr, RD]], hO1M,
        { einheit: '€', nachweis: [KUG('O', { d, halb: true }, null, { mal: pr })] }); },
    () => zp(Z('Die Erde ist fast eine Kugel mit dem Radius 6371 km.', 'Berechne ihren Oberflächeninhalt in Millionen km².', RUNDE), (p) => uO(p, 6371) / 1e6, [[(p) => uO(p, 12742) / 1e6, RD], [(p) => (p * 6371 ** 2) / 1e6, EK]], hO1M,
      { einheit: 'Mio. km²', nachweis: [KUG('O', { r: 6371 }, null, { mal: 1e-6 })] }),
    () => { const d = wahl([20, 24, 30, 36]);
      return awT(Z(`Eine Schüssel hat die Form einer Halbkugel mit d = ${d} cm. Sie wird außen glasiert.`, 'Wähle die Rechnung für die glasierte Fläche.'),
        [opt(`2 · π · ${d / 2}²`, true), opt(`3 · π · ${d / 2}²`, false, HK), opt(`4 · π · ${d / 2}²`, false, SS), opt(`2 · π · ${d}²`, false, RD)], hO1M,
        { nachweis: [KUG('O', { d, halb: true })] }); },
    () => { const d = wahl([21, 22, 24]), n = wahl([20, 50, 100]), z = wahl([10, 15, 20]);
      return zp(Z(`Eine Firma näht ${n} Bälle mit dem Durchmesser ${d} cm. Für Nähte und Verschnitt rechnet sie ${z} % mehr Leder.`, 'Berechne, wie viel Quadratmeter Leder sie braucht.', ENDE), (p) => (n * uO(p, d / 2) * (1 + z / 100)) / 10000, [[(p) => (n * uO(p, d / 2)) / 10000, SS], [(p) => (n * uO(p, d) * (1 + z / 100)) / 10000, RD]], hO1M,
        { einheit: 'm²', nachweis: [KUG('O', { d }, null, { mal: (n * (1 + z / 100)) / 10000 })] }); },
    () => { const a = wahl([4, 6, 10, 20]);
      return zp(Z(`In einen Würfel mit der Kantenlänge ${a} cm passt genau eine Kugel. Ihr Durchmesser ist so lang wie die Kante.`, 'Berechne, wie viel Prozent der Würfeloberfläche die Kugeloberfläche ausmacht.', RUNDE), (p) => (100 * uO(p, a / 2)) / (6 * a * a), [[(p) => (100 * uO(p, a)) / (6 * a * a) / 10, RD], [(p) => (100 * uO(p, a / 2)) / (a * a) / 10, SS]], hO1M,
        { einheit: '%', nachweis: [WERT(`100 · 4 · π · ${a / 2}² : (6 · ${a}²)`)] }); },
  ]);
  const hO1E = H('E', 'Vergleiche über Faktoren: Wird jede Länge mit k malgenommen, wächst jede Fläche mit k² und jedes Volumen mit k³.');
  S(O1, 'E', [
    () => aw(Z('Bei einer Kugel sind die Maßzahlen von Volumen (in cm³) und Oberflächeninhalt (in cm²) gleich.', 'Bestimme den Radius und begründe.'),
      [opt('r = 3 cm, denn 4⁄3 · π · r³ = 4 · π · r² gilt für r = 3.', true), opt('r = 1 cm, denn dann ist r³ = r².', false, K43), opt('r = 4 cm, denn in beiden Formeln steht die 4.', false, K43), opt('Das gibt es nicht, denn ein Volumen ist nie so groß wie eine Fläche.', false, VO)],
      hO1E, { taschenrechner: true, nachweis: [RG('4⁄3 · π · 3³ = 4 · π · 3²')] }),
    () => { const R = wahl([5, 6, 8, 10]), w = wahl([0.5, 1, 2]);
      return zp(Z(`Eine Hohlkugel hat den Außenradius ${R} cm und eine ${n2t(w)} cm dicke Wand. Sie wird außen und innen lackiert.`, 'Berechne die lackierte Fläche.', ENDE), (p) => uO(p, R) + uO(p, R - w), [[(p) => uO(p, R), SS], [(p) => uO(p, R) - uO(p, R - w), HA]], hO1E,
        { einheit: 'cm²', nachweis: [WERT(`4 · π · ${R}² + 4 · π · ${n2t(R - w)}²`)] }); },
    () => aw(Z('Eine massive Kugel wird durch den Mittelpunkt in zwei Halbkugeln zersägt.', 'Entscheide und begründe, um wie viel Prozent die gesamte Oberfläche zunimmt.'),
      [opt('Um 50 %: Es kommen zwei Kreisflächen dazu, also 2 · π · r² zu 4 · π · r².', true), opt('Um 25 %: Es kommt eine Kreisfläche π · r² dazu.', false, HK), opt('Um 100 %: Aus einem Körper werden zwei.', false, SF), opt('Gar nicht: Die Wölbung bleibt gleich groß.', false, HK)],
      hO1E, { taschenrechner: false, nachweis: [RG('100 · 2 · π · 5² : (4 · π · 5²) = 50')] }),
    () => { const a = wahl([4, 5, 6, 8]), pr = wahl([2, 3, 5]);
      return zp(Z(`Ein Würfel aus Wachs (a = ${a} cm) wird eingeschmolzen und zu einer Kugel gegossen. Die Kugel wird mit Goldfarbe bemalt; 1 cm² kostet ${pr} Cent.`, 'Berechne die Kosten in Euro.', ENDE), (p) => (uO(p, Math.cbrt((3 * a ** 3) / (4 * p))) * pr) / 100, [[(6 * a * a * pr) / 100, SS], [(p) => (uO(p, a / 2) * pr) / 100, SS]], hO1E,
        { einheit: '€', nachweis: [WERT(`4 · π · (∛(3 · ${a}³ : (4 · π)))² · ${pr} : 100`)] }); },
    () => { const pz = wahl([10, 20, 50]);
      return awT(Z(`Der Radius einer Kugel wird um ${pz} % vergrößert.`, 'Entscheide, um wie viel Prozent der Oberflächeninhalt zunimmt.'),
        [opt(`um ${n2t(r1(((1 + pz / 100) ** 2 - 1) * 100))} %`, true), opt(`um ${pz} %`, false, WK), opt(`um ${2 * pz} %`, false, 'aehnlich-addiert'), opt(`um ${n2t(r1(((1 + pz / 100) ** 3 - 1) * 100))} %`, false, K23)], hO1E,
        { nachweis: [RG(`${n2t(1 + pz / 100)}² = ${n2t(Math.round((1 + pz / 100) ** 2 * 1e4) / 1e4)}`)] }); },
    () => { const liste = mische([['Bei doppeltem Radius ist der Oberflächeninhalt 4-mal so groß.', true], ['Die Oberfläche der Kugel ist so groß wie der Mantel des Zylinders, in den sie genau passt.', true], ['Eine massive Halbkugel hat den Oberflächeninhalt 3 · π · r².', true],
        ['Eine massive Halbkugel hat die halbe Oberfläche der Kugel.', false, HK], ['Bei doppeltem Radius ist der Oberflächeninhalt 8-mal so groß.', false, K23]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen über Kugeln.', AUFTRAG_AUSSAGEN(liste)), liste, hO1E, {}); },
  ]);

  // ================= O2: rückwärts, Material und Kosten =================
  const hO2F = H('F', 'Die Kugel hat eine Oberfläche so groß wie vier Kreise. Aus r² bekommst du r mit der Wurzel.',
    ['r² = 100: r = 10, denn 10 · 10 = 100.', 'r² = 81: r = 9, denn 9 · 9 = 81.'],
    'Lies ab, was gegeben ist. Vier Kreise ergeben die Kugel, die Hälfte davon ist die Wölbung der Halbkugel.');
  S(O2, 'F', [
    () => { const r = wahl([2, 3, 4, 5]), A = r1(P * r * r);
      return TR(luecken(Z(`Ein Kreis mit r = ${r} cm hat den Flächeninhalt ${n2t(A)} cm².`, 'Die Kugel hat den gleichen Radius.', 'Ergänze den Oberflächeninhalt der Kugel.', `O = 4 · ${n2t(A)} cm² = {{O}} cm²`), { O: lk(n2t(r1(4 * A)), [[n2t(r1(2 * A)), EK], [n2t(A), EK]]) }, hO2F,
        { bild: kugBild(r), nachweis: [RG(`4 · ${n2t(A)} = {{O}}`)] })); },
    () => { const r = wahl([3, 4, 5, 6, 7]);
      return OHNE(luecken(Z(`Die Kugel hat den Radius r = ${r} cm.`, 'Ergänze die Rechnung für O = 4 · π · r².', `r² = ${r} · ${r} = {{q}}`), { q: lk(r * r, [[2 * r, 'zyl-r-nicht-quadriert'], [r ** 3, K23]]) }, hO2F,
        { bild: kugBild(r), nachweis: [RG(`${r}² = {{q}}`)] })); },
    () => { const r = wahl([4, 5, 6, 7, 8]);
      return aw(Z(`Für eine Kugel gilt r² = ${r * r}.`, 'Gib den Radius an.'), [opt(`r = ${r} cm`, true), opt(`r = ${n2t(r * r / 2)} cm`, false, WV), opt(`r = ${r ** 4} cm`, false, PW)], hO2F,
        { bild: kugBild(r, 'cm', { frage: 'r' }), nachweis: [RG(`√${r * r} = ${r}`)] }); },
    () => { const O = wahl([200, 314, 452, 616, 804]);
      return OHNE(luecken(Z(`Eine Kugel hat den Oberflächeninhalt ${O} cm².`, 'Sie wird in zwei Halbkugeln geschnitten.', 'Ergänze den Satz.', 'Die Wölbung einer Halbkugel ist {{w}} cm² groß.'), { w: lk(O / 2, [[O * 2, SS], [O / 4, EK]]) }, hO2F,
        { bild: halbBild(4, 'cm', { zeige: '' }), nachweis: [RG(`${O} : 2 = {{w}}`)] })); },
    () => { const r = wahl([5, 10, 15, 20]);
      return zp(Z('Ein Ball wird ganz mit Stoff bezogen.', 'Berechne, wie viel Stoff nötig ist.', 'O = 4 · π · r²', RUNDE), (p) => uO(p, r), [[(p) => p * r * r, EK], [(p) => uV(p, r), VO]], hO2F,
        { einheit: 'cm²', bild: kugBild(r), nachweis: [KUG('O', { r })] }); },
    () => { const r = wahl([3, 4, 5]);
      return aw(Z('Die Halbkugel im Bild ist aus Holz.', 'Gib an, aus welchen Flächen ihre Oberfläche besteht.'), [opt('aus einer Wölbung und einer Kreisfläche', true), opt('nur aus einer Wölbung', false, HK), opt('aus zwei Kreisflächen', false, HK)], hO2F,
        { bild: halbBild(r, 'cm', { zeige: '' }), nachweis: [FREI('Die Halbkugel hat die gewölbte Fläche und die ebene Schnittfläche, einen Kreis.')] }); },
  ]);
  const hO2G = H('G', 'Rückwärts: r² = O : (4 · π). Danach ziehst du die Wurzel.',
    ['O = 500 cm²: r² = 500 : (4 · π) ≈ 39,8. r ≈ 6,3 cm.', 'O = 50 cm²: r² = 50 : (4 · π) ≈ 4,0. r ≈ 2,0 cm.'],
    'Rechne zuerst r² aus. Drücke dann die Wurzeltaste.');
  S(O2, 'G', [
    () => { const O = zz(10, 90) * 10;
      return lueckenP(Z(`Eine Kugel hat den Oberflächeninhalt O = ${O} cm².`, 'Berechne den Radius in zwei Schritten.', RUNDE, `r² = ${O} : (4 · π) ≈ {{q}}`, 'r ≈ {{r}} cm'),
        { q: LP((p) => O / (4 * p), [[(p) => O / p, EK]]), r: LP((p) => Math.sqrt(O / (4 * p)), [[(p) => O / (8 * p), WV], [(p) => Math.cbrt(O / (4 * p)), KW]]) }, hO2G,
        { nachweis: [WERT(`${O} : (4 · π)`, 'q'), KUG('r', { O }, 'r')] }); },
    () => { const O = zz(20, 200) * 10;
      return zp(Z(`Eine Kugel hat den Oberflächeninhalt O = ${O} cm².`, 'Berechne den Radius.', 'Nutze r = √(O : (4 · π)).', RUNDE), (p) => Math.sqrt(O / (4 * p)), [[(p) => Math.sqrt(O / p), EK], [(p) => O / (4 * p), WV]], hO2G,
        { einheit: 'cm', bild: kugBild(r1(Math.sqrt(O / (4 * P))), 'cm', { frage: 'r' }), nachweis: [KUG('r', { O }, null, { anders: true })] }); },
    () => { const O = zz(30, 300) * 10;
      return zp(Z(`Eine Kugel hat den Oberflächeninhalt O = ${O} cm².`, 'Berechne den Durchmesser.', RUNDE), (p) => 2 * Math.sqrt(O / (4 * p)), [[(p) => Math.sqrt(O / (4 * p)), RD], [(p) => O / (2 * p), WV]], hO2G,
        { einheit: 'cm', bild: kugBild(r1(Math.sqrt(O / (4 * P))), 'cm', { zeige: 'd', frage: 'd' }), nachweis: [KUG('d', { O }, null, { anders: true })] }); },
    () => { const d = wahl([16, 20, 24, 30]);
      return zp(Z('Eine Schüssel hat die Form einer Halbkugel.', `Ihr Durchmesser ist ${d} cm.`, 'Berechne die Wölbung außen.', RUNDE), (p) => 2 * p * (d / 2) ** 2, [[(p) => 2 * p * d * d, RD], [(p) => 3 * p * (d / 2) ** 2, HK]], hO2G,
        { einheit: 'cm²', bild: halbBild(d / 2, 'cm', { zeige: 'd', kopf: true }), nachweis: [KUG('O', { d, halb: true })] }); },
    () => { const r = wahl([3, 4, 5, 6]), O = r1(uO(P, r)), q = r1(O / (4 * P)), k = kind();
      return TR(ur(Z(`Eine Kugel hat O = ${n2t(O)} cm².`, `Daraus folgt r² ≈ ${n2t(q)}.`, `${k} rechnet: r = ${n2t(q)} : 2 = ${n2t(q / 2)} cm`, 'Beurteile die Rechnung.'), q / 2, r, WV, [[r1(Math.cbrt(q)), KW]], hO2G,
        { term: `√${n2t(q)}`, einheit: 'cm' })); },
    () => aw(Z('Eine Kugel soll den 4-fachen Oberflächeninhalt bekommen.', 'Entscheide, wie sich der Radius ändern muss.'), [opt('Der Radius wird verdoppelt.', true), opt('Der Radius wird 4-mal so groß.', false, WK), opt('Der Radius wird 16-mal so groß.', false, PW)], hO2G,
      { nachweis: [RG('4 · π · 6² = 4 · 4 · π · 3²')] }),
  ]);
  const hO2M = H('M', 'Rückwärts: r = √(O : (4 · π)). Bei der massiven Halbkugel ist O = 3 · π · r². Kosten sind Fläche mal Preis je Flächeneinheit.',
    'Schreibe die passende Formel auf und setze ein. Stelle nach r² um und ziehe zum Schluss die Wurzel.');
  S(O2, 'M', [
    () => { const O = zz(30, 500) * 10;
      return zp(Z(`Eine Kugel hat den Oberflächeninhalt O = ${O} cm².`, 'Berechne den Radius.', RUNDE), (p) => Math.sqrt(O / (4 * p)), [[(p) => Math.sqrt(O / p), EK], [(p) => O / (4 * p), WV]], hO2M,
        { einheit: 'cm', nachweis: [KUG('r', { O })] }); },
    () => { const O = zz(15, 90) * 10;
      return lueckenP(Z(`Im Heft: Eine massive Halbkugel hat den Oberflächeninhalt ${O} cm² (Wölbung und Kreisfläche).`, 'Berechne den Radius und das Volumen. Skizziere die Halbkugel.', ENDE, 'Kontrollwert: r ≈ {{r}} cm', 'V ≈ {{V}} cm³'),
        { r: LP((p) => Math.sqrt(O / (3 * p)), [[(p) => Math.sqrt(O / (2 * p)), HK], [(p) => Math.sqrt(O / (4 * p)), HK]]), V: LP((p) => (2 / 3) * p * Math.sqrt(O / (3 * p)) ** 3, [[(p) => (4 / 3) * p * Math.sqrt(O / (3 * p)) ** 3, SS]]) }, hO2M,
        { nachweis: [WERT(`√(${O} : (3 · π))`, 'r'), WERT(`2⁄3 · π · (√(${O} : (3 · π)))³`, 'V')] }); },
    () => { const O = zz(20, 150) * 10;
      return zp(Z(`Eine Kugel hat den Oberflächeninhalt O = ${O} cm².`, 'Berechne ihr Volumen.', ENDE), (p) => uV(p, Math.sqrt(O / (4 * p))), [[(p) => Math.sqrt(O / (4 * p)), SS], [(p) => uV(p, O / (4 * p)), WV]], hO2M,
        { einheit: 'cm³', nachweis: [KUG('V', { O })] }); },
    () => { const d = wahl([4, 5, 6, 8]), pr = wahl([12, 15, 18, 22]);
      return zp(Z(`Ein kugelförmiger Gastank hat den Durchmesser ${d} m. Er bekommt einen neuen Schutzanstrich für ${pr} € je Quadratmeter.`, 'Berechne die Kosten.', ENDE), (p) => uO(p, d / 2) * pr, [[(p) => uO(p, d) * pr, RD], [(p) => uO(p, d / 2), SS]], hO2M,
        { einheit: '€', nachweis: [KUG('O', { d }, null, { mal: pr })] }); },
    () => { const d = wahl([60, 80, 90, 120]);
      return zp(Z(`Die Kugel auf einer Kirchturmspitze hat den Durchmesser ${d} cm. Sie wird mit Blattgold belegt.`, 'Berechne die Fläche in Quadratmetern.', RUNDE), (p) => uO(p, d / 200), [[(p) => uO(p, d / 100), RD], [(p) => uO(p, d / 2) / 100, 'umrechnungszahl']], hO2M,
        { einheit: 'm²', nachweis: [KUG('O', { d: d / 100 })] }); },
    () => { const V = zz(20, 150) * 10;
      return zp(Z(`Eine Kugel hat das Volumen V = ${V} cm³.`, 'Berechne ihren Oberflächeninhalt.', ENDE), (p) => uO(p, Math.cbrt((3 * V) / (4 * p))), [[(p) => Math.cbrt((3 * V) / (4 * p)), SS], [(p) => uO(p, Math.sqrt((3 * V) / (4 * p))), KW]], hO2M,
        { einheit: 'cm²', nachweis: [KUG('O', { V })] }); },
  ]);
  const hO2E = H('E', 'Bei gleichem Volumen hat die Kugel die kleinste Oberfläche aller Körper. Rechne über das Volumen zum Radius und von dort zur Oberfläche.');
  S(O2, 'E', [
    () => { const a = wahl([4, 5, 6, 8, 10]), rr = (p) => Math.cbrt((3 * a ** 3) / (4 * p));
      return lueckenP(Z(`Im Heft: Ein Würfel aus Knete (a = ${a} cm) wird zu einer Kugel geformt.`, 'Berechne den Radius der Kugel und um wie viel Prozent die Oberfläche dabei kleiner wird.', ENDE, 'Kontrollwert: r ≈ {{r}} cm', 'Die Oberfläche wird um ≈ {{p}} % kleiner.'),
        { r: LP(rr, [[a / 2, SS]]), p: LP((p) => 100 - (100 * uO(p, rr(p))) / (6 * a * a), [[(p) => (100 * uO(p, rr(p))) / (6 * a * a), SF]]) }, hO2E,
        { nachweis: [KUG('r', { V: a ** 3 }, 'r'), WERT(`100 − 100 · 4 · π · (∛(3 · ${a}³ : (4 · π)))² : (6 · ${a}²)`, 'p')] }); },
    () => { const O = zz(40, 120) * 10, w = wahl([0.5, 1]);
      return zp(Z(`Eine Hohlkugel hat außen den Oberflächeninhalt ${O} cm². Ihre Wand ist ${n2t(w)} cm dick.`, 'Berechne das Volumen des Materials.', ENDE), (p) => { const R = Math.sqrt(O / (4 * p)); return uV(p, R) - uV(p, R - w); }, [[(p) => uV(p, Math.sqrt(O / (4 * p))), SS], [O * w, SF]], hO2E,
        { einheit: 'cm³', nachweis: [WERT(`4⁄3 · π · (√(${O} : (4 · π)))³ − 4⁄3 · π · (√(${O} : (4 · π)) − ${n2t(w)})³`)] }); },
    () => { const B = wahl([300, 500, 800, 1000]), pr = wahl([8, 10, 12.5]);
      return zp(Z(`Für den Anstrich eines kugelförmigen Wasserturms stehen ${B} € bereit. Ein Quadratmeter kostet ${n2t(pr)} €.`, 'Berechne den größten Durchmesser, den die Kugel haben darf.', ENDE), (p) => 2 * Math.sqrt(B / pr / (4 * p)), [[(p) => Math.sqrt(B / pr / (4 * p)), RD], [(p) => 2 * Math.sqrt((B * pr) / (4 * p)), SF]], hO2E,
        { einheit: 'm', nachweis: [WERT(`2 · √(${B} : ${n2t(pr)} : (4 · π))`)] }); },
    () => { const a = wahl([6, 10]);
      return awT(Z(`Ein Würfel (a = ${a} cm) und eine Kugel haben das gleiche Volumen.`, 'Entscheide und begründe, welcher Körper die kleinere Oberfläche hat.'),
        [opt(`Die Kugel: Sie hat etwa ${n2t(r1(uO(P, Math.cbrt((3 * a ** 3) / (4 * P)))))} cm², der Würfel ${6 * a * a} cm².`, true), opt('Der Würfel, denn er hat nur ebene Flächen.', false, 'gleicher-umfang-gleiche-flaeche'),
          opt('Beide gleich, denn gleiches Volumen heißt gleiche Oberfläche.', false, 'gleicher-umfang-gleiche-flaeche'), opt(`Die Kugel: Sie hat 4 · π · ${a / 2}² cm².`, false, SS)], hO2E,
        { nachweis: [WERT(`4 · π · (∛(3 · ${a}³ : (4 · π)))²`)] }); },
    () => { const O = zz(30, 90) * 10;
      return zp(Z(`Eine massive Halbkugel hat den Oberflächeninhalt ${O} cm². Sie wird in eine Kiste in Quaderform gelegt, in die sie genau passt.`, 'Berechne das Volumen der Kiste.', ENDE), (p) => 4 * Math.sqrt(O / (3 * p)) ** 3, [[(p) => 8 * Math.sqrt(O / (3 * p)) ** 3, SS], [(p) => 4 * Math.sqrt(O / (2 * p)) ** 3, HK]], hO2E,
        { einheit: 'cm³', nachweis: [WERT(`4 · (√(${O} : (3 · π)))³`)] }); },
    () => { const liste = mische([['Aus dem Oberflächeninhalt findet man den Radius mit der Quadratwurzel.', true], ['Kennt man das Volumen einer Kugel, dann kann man ihren Oberflächeninhalt berechnen.', true], ['Bei gleichem Volumen hat eine Kugel eine kleinere Oberfläche als ein Würfel.', true],
        ['Halber Oberflächeninhalt heißt halber Radius.', false, WK], ['Zwei Halbkugeln haben zusammen die gleiche Oberfläche wie die ganze Kugel.', false, HK]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen.', AUFTRAG_AUSSAGEN(liste)), liste, hO2E, {}); },
  ]);
}
