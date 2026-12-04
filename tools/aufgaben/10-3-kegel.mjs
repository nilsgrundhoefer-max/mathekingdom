// Aufgaben zu 10.3.3 „Kegel. Oberflächeninhalt“ (K1, K2) und 10.3.4 „Kegel. Volumen“ (V1, V2) nach ADR 0088.
// K1: Kegel kennen, Mantellinie, Radius und Körperhöhe über den Satz des Pythagoras. K2: Netz, Mantel, Oberflächeninhalt.
// V1: Volumen. V2: rückwärts, Vergleich mit dem Zylinder, Öffnungswinkel.
// Gerechnet wird ab F mit Taschenrechner und π-Taste; auf F steht die Formel im Auftrag.

import { S, H, Z, zz, wahl, mische, kind, luecken, zuordnen, lk, opt, L1, n2t, aw, awT, aussagen, AUFTRAG_AUSSAGEN, TR, ur, r1, RUNDE, ENDE, zp, LP, lueckenP, tabelleP, L,
  RG, WERT, PAARE, FREI, bildkarten, zt, lueckenT, lr, zg, atanG, sinG, cosG, tanG, hyp, kat, kM, kO, kV, zV, KEGEL, KEGEL_F, KEG, ZYL, KOE, gr,
  kegBild, kegNetz, zylBild, pyrBild, quadrat, bau, zylT, kegT, mq,
  RD, PV, HF, KA, PW, KV, FU, UV, SS, SF, VO, HM, KD, M2, NW, OH, RQ, WV, EG, DV } from './10-3-gemeinsam.mjs';

const K1 = '10.3.3-K1', K2 = '10.3.3-K2', V1 = '10.3.4-V1', V2 = '10.3.4-V2';
const KW = 'koerper-verwechselt';
const dez = (a, b) => zz(a, b) / 10;

export function kegel10() {
  // ================= K1: Kegel kennen, Strecken im Kegel =================
  const hK1F = H('F', 'Im Kegel bilden r, h_K und s ein rechtwinkliges Dreieck. Die Mantellinie s ist die längste Seite: s² = r² + h_K².',
    ['r = 6 cm, h_K = 8 cm: s² = 6² + 8² = 100. s = 10 cm.', 'r = 5 cm, h_K = 12 cm: s² = 5² + 12² = 169. s = 13 cm.'],
    'Fahre das farbige Dreieck mit dem Finger nach. Die schräge Seite ist die Mantellinie.');
  S(K1, 'F', [
    () => { const [r, h] = wahl(KEGEL_F);
      return aw(Z('Das Bild zeigt einen Kegel.', 'Eine Strecke hat ein Fragezeichen.', 'Gib den Namen dieser Strecke an.'),
        [opt('Mantellinie s', true), opt('Körperhöhe h_K', false, HM), opt('Radius r', false, RD)], hK1F,
        { bild: bau([kegT([0, 0], 0, r, h)], [mq([r, 0, 0], [0, 0, h], '?', 'cm', { frage: true })], 'cm', { dreiecke: [[[0, 0, 0], [r, 0, 0], [0, 0, h]]] }),
          nachweis: [FREI('Die Strecke läuft auf dem Mantel von der Spitze zum Rand der Grundfläche: Das ist die Mantellinie.')] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return TR(luecken(Z('Berechne die Mantellinie s des Kegels.', 's² = r² + h_K²', `s² = ${r}² + ${h}² = {{q}}`, 's = {{s}} cm'),
        { q: lk(s * s, [[r + h, KA], [2 * r + 2 * h, PW]]), s: lk(s, [[r + h, KA], [s * s, PW]]) }, hK1F,
        { bild: kegBild(r, h, 'cm', { zeige: 'rhs', frage: 's', dreieck: true }), nachweis: [RG(`${r}² + ${h}² = {{q}}`, '√{{q}} = {{s}}'), KEG('s', { r, h }, 's')] })); },
    () => { const [r, h] = wahl([[3, 4], [3, 5], [4, 5]]);
      return bildkarten(Z('Ein Körper ist ein Kegel.', 'Kreuze den Kegel an.'), [[kegBild(r, h, 'cm', { zeige: '' }), true], [pyrBild(quadrat(2 * r), h, 'cm', { zeige: [] }), false, KW], [zylBild(r, h, 'cm', { zeige: '' }), false, KW]], hK1F,
        { nachweis: [FREI('Der Kegel hat einen Kreis als Grundfläche und eine Spitze.')] }); },
    () => { const [r, h] = wahl(KEGEL_F);
      return aw(Z('Im Bild steht der Durchmesser des Kegels.', 'Gib den Radius an.'), [opt(`r = ${r} cm`, true), opt(`r = ${2 * r} cm`, false, RD), opt(`r = ${4 * r} cm`, false, RD)], hK1F,
        { bild: kegBild(r, h, 'cm', { zeige: 'dh' }), nachweis: [KEG('r', { d: 2 * r, h })] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return TR(luecken(Z('Berechne die Körperhöhe h_K des Kegels.', 'h_K² = s² − r²', `h_K² = ${s}² − ${r}² = {{q}}`, 'h_K = {{h}} cm'),
        { q: lk(h * h, [[s * s + r * r, HF], [s - r, KA]]), h: lk(h, [[s - r, KA], [r1(hyp(s, r)), HF]]) }, hK1F,
        { bild: kegBild(r, h, 'cm', { zeige: 'rhs', frage: 'h', dreieck: true }), nachweis: [RG(`${s}² − ${r}² = {{q}}`, '√{{q}} = {{h}}'), KEG('h', { r, s }, 'h')] })); },
    () => { const [r, h] = wahl(KEGEL_F);
      return aw(Z('Das Bild zeigt einen Kegel.', 'Vergleiche die Mantellinie s mit der Körperhöhe h_K.'),
        [opt('Die Mantellinie s ist länger als h_K.', true), opt('Die Körperhöhe h_K ist länger als s.', false, HM), opt('Beide Strecken sind gleich lang.', false, HM)], hK1F,
        { bild: kegBild(r, h, 'cm', { zeige: '', dreieck: true }), nachweis: [FREI('Die Mantellinie ist die Hypotenuse im Dreieck aus r, h_K und s, also die längste Seite.')] }); },
  ]);
  const hK1G = H('G', 'Schneidest du den Kegel längs durch die Spitze, siehst du den Achsenschnitt. Darin gilt: s² = r² + h_K².',
    ['r = 2 cm, h_K = 5 cm: s = √(2² + 5²) = √29 ≈ 5,4 cm.', 'r = 4 cm, h_K = 7 cm: s = √(4² + 7²) = √65 ≈ 8,1 cm.'],
    'Halbiere zuerst den Durchmesser. Setze dann r und die zweite Länge in den Satz des Pythagoras ein.');
  S(K1, 'G', [
    () => { const r = dez(20, 60), h = dez(40, 120);
      return zt(Z('Berechne die Mantellinie s des Kegels.', RUNDE), hyp(r, h), [[r + h, KA], [kat(Math.max(r, h), Math.min(r, h)), HF]], hK1G,
        { einheit: 'cm', bild: kegBild(r, h, 'cm', { zeige: 'rhs', frage: 's', dreieck: true }), nachweis: [KEG('s', { r, h })] }); },
    () => { const d = wahl([6, 8, 10, 12]), s = zz(Math.ceil(d * 0.8), d + 6), r = d / 2; if (s <= r + 1) return null;
      return zt(Z('Im Bild steht der Durchmesser.', 'Berechne die Körperhöhe h_K des Kegels.', RUNDE), kat(s, r), [[s > d ? kat(s, d) : null, RD], [hyp(s, r), HF]], hK1G,
        { einheit: 'cm', bild: kegBild(r, kat(s, r), 'cm', { zeige: 'ds', werte: { s } }), nachweis: [KEG('h', { d, s })] }); },
    () => { const [r, h] = wahl(KEGEL_F);
      return aw(Z('Ein Kegel wird längs durch die Spitze in zwei Hälften geschnitten.', 'Gib die Form des Achsenschnitts an.'),
        [opt('ein gleichschenkliges Dreieck', true), opt('ein Kreis', false, KW), opt('ein Rechteck', false, KW)], hK1G,
        { bild: kegBild(r, h, 'cm', { zeige: '' }), nachweis: [FREI('Der Schnitt läuft durch die Spitze und einen Durchmesser: zwei gleich lange Mantellinien und der Durchmesser bilden ein gleichschenkliges Dreieck.')] }); },
    () => { const h = dez(40, 90), s = r1(h + dez(10, 40));
      return zt(Z(`Ein Kegel hat die Körperhöhe h_K = ${n2t(h)} cm und die Mantellinie s = ${n2t(s)} cm.`, 'Berechne den Radius r.', RUNDE), kat(s, h), [[hyp(s, h), HF], [s - h, KA]], hK1G,
        { einheit: 'cm', nachweis: [KEG('r', { h, s })] }); },
    () => { const r = zz(3, 7), h = zz(5, 12); if (r === h) return null;
      return zt(Z('Berechne den Winkel α zwischen der Mantellinie und der Grundfläche.', 'Nutze tan α = h_K : r.', RUNDE), atanG(h / r), [[atanG(r / h), KV], [(h / r) > 1 ? null : tanG(h / r), UV]], hK1G,
        { einheit: '°', bild: kegBild(r, h, 'cm', { zeige: 'rh', dreieck: true, winkel: 'fuss' }), nachweis: [KEG('neigung', { r, h })] }); },
    () => { const [r, h, s] = wahl(KEGEL), k = kind();
      return TR(ur(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm.`, `${k} rechnet: s = ${r} cm + ${h} cm = ${r + h} cm`, 'Beurteile die Rechnung.'), r + h, s, KA, [[r1(kat(Math.max(r, h), Math.min(r, h))), HF]], hK1G,
        { term: `√(${r}² + ${h}²)`, einheit: 'cm', bild: kegBild(r, h, 'cm', { zeige: 'rh', dreieck: true }) })); },
  ]);
  const hK1M = H('M', 'Im Achsenschnitt des Kegels liegt das rechtwinklige Dreieck aus r, h_K und s. Der Öffnungswinkel an der Spitze ist doppelt so groß wie der Winkel im Teildreieck.',
    'Skizziere den Achsenschnitt und trage ein, was gegeben ist. Entscheide dann: Satz des Pythagoras oder sin, cos, tan.');
  S(K1, 'M', [
    () => { const d = dez(60, 160), h = dez(50, 150);
      return zt(Z(`Ein Kegel hat den Durchmesser d = ${n2t(d)} cm und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne die Mantellinie s.', RUNDE), hyp(d / 2, h), [[hyp(d, h), RD], [d / 2 + h, KA]], hK1M,
        { einheit: 'cm', nachweis: [KEG('s', { d, h })] }); },
    () => { const u = zz(20, 60), h = zz(6, 15);
      return zp(Z(`Die Grundfläche eines Kegels hat den Umfang u = ${u} cm. Der Kegel ist ${h} cm hoch.`, 'Berechne zuerst den Radius und dann die Mantellinie s.', ENDE), (p) => hyp(u / (2 * p), h), [[(p) => hyp(u / p, h), RD], [(p) => u / (2 * p), SS]], hK1M,
        { einheit: 'cm', nachweis: [KEG('s', { u, h })] }); },
    () => { const r = zz(3, 9), h = zz(6, 16); if (r === h) return null;
      return zt(Z(`Ein Kegel hat den Radius r = ${r} cm und die Körperhöhe h_K = ${h} cm.`, 'Berechne den Öffnungswinkel an der Spitze.', RUNDE), 2 * atanG(r / h), [[atanG(r / h), OH], [2 * atanG(h / r), KV]], hK1M,
        { einheit: '°', bild: kegBild(r, h, 'cm', { zeige: 'rh', winkel: 'oeffnung' }), nachweis: [KEG('oeffnung', { r, h })] }); },
    () => { const s = zz(8, 20), al = wahl([52, 58, 64, 68, 72]);
      return zt(Z(`Die Mantellinie eines Kegels ist s = ${s} cm lang. Sie schließt mit der Grundfläche den Winkel α = ${al}° ein.`, 'Berechne die Körperhöhe h_K.', RUNDE), s * sinG(al), [[s * cosG(al), KV], [s / sinG(al), FU]], hK1M,
        { einheit: 'cm', nachweis: [WERT(`${s} · sin ${al}°`)] }); },
    () => { const r = zz(2, 4), h = zz(5, 8);
      return lueckenT(Z(`Im Heft: Skizziere einen Kegel im Schrägbild mit r = ${r} cm und h_K = ${h} cm.`, 'Zeichne die Grundfläche als Ellipse und die verdeckte Hälfte gestrichelt. Trage r, h_K und s ein.', RUNDE, 'Kontrollwert: s ≈ {{s}} cm'),
        { s: lr(hyp(r, h), [[r + h, KA], [hyp(2 * r, h), RD]]) }, hK1M, { nachweis: [KEG('s', { r, h }, 's'), FREI('Das Schrägbild zeichnet das Kind im Heft; geprüft wird die Mantellinie.')] }); },
    () => { const liste = mische([['Die Mantellinie ist immer länger als die Körperhöhe.', true], ['Verdoppelt man r und h_K, dann verdoppelt sich auch s.', true], ['Der Achsenschnitt ist ein gleichschenkliges Dreieck.', true],
        ['Die Mantellinie ist so lang wie r + h_K.', false, KA], ['Der Öffnungswinkel ist der Winkel zwischen Mantellinie und Grundfläche.', false, OH]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen über gerade Kegel.', AUFTRAG_AUSSAGEN(liste)), liste, hK1M, {}); },
  ]);
  const hK1E = H('E', 'Skizziere den Achsenschnitt. Mit der Höhe zerfällt er in zwei gleiche rechtwinklige Dreiecke; der halbe Öffnungswinkel liegt an der Spitze.');
  S(K1, 'E', [
    () => { const a = zz(6, 18);
      return zt(Z(`Der Achsenschnitt eines Kegels ist ein gleichseitiges Dreieck: Der Durchmesser und die Mantellinien sind je ${a} cm lang.`, 'Berechne die Körperhöhe h_K des Kegels.', RUNDE), kat(a, a / 2), [[kat(2 * a, a), RD], [hyp(a, a / 2), HF]], hK1E,
        { einheit: 'cm', nachweis: [KEG('h', { d: a, s: a })] }); },
    () => { const r = dez(30, 80), s = r1(r + dez(20, 60));
      return zt(Z(`Ein Kegel hat den Radius r = ${n2t(r)} cm und die Mantellinie s = ${n2t(s)} cm.`, 'Berechne den Flächeninhalt des Achsenschnitts.', ENDE), r * kat(s, r), [[2 * r * kat(s, r), 'pyr-dreieck-ganz'], [r * s, HM]], hK1E,
        { einheit: 'cm²', nachweis: [WERT(`${n2t(r)} · √(${n2t(s)}² − ${n2t(r)}²)`)] }); },
    () => { const s = zz(10, 24), phi = wahl([40, 50, 64, 70, 84]);
      return lueckenT(Z(`Ein Kegel hat die Mantellinie s = ${s} cm und den Öffnungswinkel ${phi}°.`, 'Berechne Radius und Körperhöhe.', RUNDE, 'r ≈ {{r}} cm', 'h_K ≈ {{h}} cm'),
        { r: lr(s * sinG(phi / 2), [[s * sinG(phi), OH], [s * cosG(phi / 2), KV]]), h: lr(s * cosG(phi / 2), [[s * cosG(phi), OH], [s * sinG(phi / 2), KV]]) }, hK1E,
        { nachweis: [WERT(`${s} · sin ${phi / 2}°`, 'r'), WERT(`${s} · cos ${phi / 2}°`, 'h')] }); },
    () => { const [r, h] = wahl(KEGEL), k = wahl([2, 3, 4]);
      return awT(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm. Ein zweiter Kegel hat den ${k}-fachen Radius und die ${k}-fache Körperhöhe.`, 'Entscheide und begründe, wie sich die Mantellinie ändert.'),
        [opt(`Sie wird ${k}-mal so lang, denn alle Seiten des Teildreiecks werden mit ${k} gestreckt.`, true), opt(`Sie wird ${k * k}-mal so lang, denn r und h_K werden quadriert.`, false, 'aehnlich-addiert'),
          opt(`Sie wird um ${k} cm länger.`, false, 'aehnlich-addiert'), opt('Sie bleibt gleich, denn die Form des Kegels ändert sich nicht.', false, 'aehnlich-gleiche-form')], hK1E,
        { nachweis: [RG(`√(${k * r}² + ${k * h}²) = ${k} · √(${r}² + ${h}²)`)] }); },
    () => { const d = zz(6, 14), phi = wahl([40, 50, 60, 70]);
      return lueckenT(Z(`Im Heft: Skizziere den Achsenschnitt eines Kegels mit d = ${d} cm und dem Öffnungswinkel ${phi}°.`, 'Berechne die Körperhöhe und die Mantellinie.', RUNDE, 'Kontrollwert: h_K ≈ {{h}} cm'),
        { h: lr(d / 2 / tanG(phi / 2), [[d / 2 / tanG(phi), OH], [(d / 2) * tanG(phi / 2), FU]]) }, hK1E, { nachweis: [WERT(`${d / 2} : tan ${phi / 2}°`, 'h'), FREI('Die Skizze entsteht im Heft; geprüft wird die Körperhöhe.')] }); },
    () => { const [r, h, s] = wahl(KEGEL);
      return zt(Z(`Ein Kegel (r = ${r} cm, h_K = ${h} cm) wird in halber Höhe parallel zur Grundfläche durchgeschnitten.`, 'Oben bleibt ein kleiner Kegel. Berechne seine Mantellinie.', RUNDE), s / 2, [[s, SS], [hyp(r, h / 2), 'aehnlich-addiert']], hK1E,
        { einheit: 'cm', nachweis: [WERT(`√(${n2t(r / 2)}² + ${n2t(h / 2)}²)`)] }); },
  ]);

  // ================= K2: Netz, Mantel und Oberflächeninhalt =================
  const hK2F = H('F', 'Der Mantel des Kegels ist M = π · r · s. Der Oberflächeninhalt ist Grundfläche plus Mantel: O = π · r² + π · r · s.',
    ['r = 2 cm, s = 6 cm: M = π · 2 · 6 ≈ 37,7 cm².', 'r = 4 cm, s = 5 cm: M = π · 4 · 5 ≈ 62,8 cm².'],
    'Tippe π · r · s in den Taschenrechner. Nimm für s die Mantellinie, nicht die Körperhöhe.');
  S(K2, 'F', [
    () => { const [r, h, s] = wahl(KEGEL_F);
      return zp(Z('Berechne den Mantel des Kegels.', 'M = π · r · s', RUNDE), (p) => kM(p, r, s), [[(p) => kM(p, r, h), HM], [(p) => 2 * kM(p, r, s), M2], [r * s, PV]], hK2F,
        { einheit: 'cm²', bild: kegBild(r, h, 'cm', { zeige: 'rs' }), nachweis: [KEG('M', { r, s })] }); },
    () => { const r = wahl([2, 3]), s = wahl([6, 8, 9]);
      return bildkarten(Z('Ein Bild zeigt das Netz eines Kegels.', 'Kreuze das Netz des Kegels an.'), [[kegNetz(r, s, 'cm', { zeige: [] }), true], [kegNetz(r, s, 'cm', { zeige: [], falsch: 'dreieck' }), false, NW], [kegNetz(r, s, 'cm', { zeige: [], falsch: 'ohne' }), false, EG]], hK2F,
        { nachweis: [FREI('Das Netz des Kegels besteht aus einem Kreis und einem Stück eines größeren Kreises.')] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return lueckenP(Z('Berechne den Oberflächeninhalt des Kegels.', RUNDE, `Grundfläche: G = π · ${r}² ≈ {{G}} cm²`, `Mantel: M = π · ${r} · ${s} ≈ {{M}} cm²`, 'O = G + M ≈ {{O}} cm²'),
        { G: LP((p) => p * r * r, [[(p) => 2 * p * r, RQ]]), M: LP((p) => kM(p, r, s), [[(p) => kM(p, r, h), HM]]), O: LP((p) => kO(p, r, s), [[(p) => kM(p, r, s), SS], [(p) => 2 * p * r * r + kM(p, r, s), EG]]) }, hK2F,
        { bild: kegBild(r, h, 'cm', { zeige: 'rs' }), nachweis: [KEG('G', { r, s }, 'G'), KEG('M', { r, s }, 'M'), KEG('O', { r, s }, 'O')] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return aw(Z('Für den Mantel gilt M = π · r · s.', 'Gib an, welche Länge im Bild für s steht.'), [opt(`${s} cm`, true), opt(`${h} cm`, false, HM), opt(`${r} cm`, false, RD)], hK2F,
        { bild: bau([kegT([0, 0], 0, r, h)], [mq([r, 0, 0], [0, 0, h], s), mq([0, 0, 0], [r, 0, 0], r, 'cm', { linie: true }), mq([0, 0, 0], [0, 0, h], h, 'cm', { linie: true })]),
          nachweis: [KEG('s', { r, h })] }); },
    () => { const r = wahl([2, 3, 4, 5]), s = wahl([6, 7, 8, 10]);
      return zp(Z('Das Bild zeigt das Netz eines Kegels.', 'Berechne den Mantel.', 'M = π · r · s', RUNDE), (p) => kM(p, r, s), [[(p) => p * r * r, VO], [(p) => 2 * kM(p, r, s), M2], [(p) => p * s * s, NW]], hK2F,
        { einheit: 'cm²', bild: kegNetz(r, s, 'cm', { zeige: ['r', 's'] }), nachweis: [KEG('M', { r, s })] }); },
    () => { const r = wahl([10, 20, 30]), s = wahl([40, 50, 60]);
      return zp(Z('Ein Partyhut hat die Form eines Kegels ohne Boden.', `Es ist r = ${r / 10} dm und s = ${s / 10} dm.`, 'Berechne den Mantel: M = π · r · s', RUNDE), (p) => kM(p, r / 10, s / 10), [[(p) => kO(p, r / 10, s / 10), SF], [(p) => 2 * kM(p, r / 10, s / 10), M2]], hK2F,
        { einheit: 'dm²', bild: kegBild(r / 10, kat(s / 10, r / 10), 'dm', { zeige: 'rs', werte: { s: s / 10 } }), nachweis: [KEG('M', { r: r / 10, s: s / 10 })] }); },
  ]);
  const hK2G = H('G', 'M = π · r · s und O = π · r² + π · r · s. Fehlt die Mantellinie, rechnest du sie zuerst mit dem Satz des Pythagoras aus.',
    ['r = 3 cm, h_K = 4 cm: s = 5 cm. M = π · 3 · 5 ≈ 47,1 cm². O ≈ 28,3 cm² + 47,1 cm² = 75,4 cm².', 'r = 6 cm, h_K = 8 cm: s = 10 cm. M = π · 6 · 10 ≈ 188,5 cm². O ≈ 113,1 cm² + 188,5 cm² = 301,6 cm².'],
    'Schreibe s, G, M und O in eigene Zeilen. Runde erst das Endergebnis.');
  S(K2, 'G', [
    () => { const r = dez(20, 70), s = r1(r + dez(20, 70));
      return zp(Z('Berechne den Mantel des Kegels.', RUNDE), (p) => kM(p, r, s), [[(p) => 2 * kM(p, r, s), M2], [(p) => kO(p, r, s), SF], [r * s, PV]], hK2G,
        { einheit: 'cm²', bild: kegBild(r, kat(s, r), 'cm', { zeige: 'rs', werte: { s } }), nachweis: [KEG('M', { r, s })] }); },
    () => { const d = wahl([6, 8, 10, 12, 16]), s = zz(d / 2 + 2, d + 4);
      return zp(Z(`Ein Kegel hat den Durchmesser d = ${d} cm und die Mantellinie s = ${s} cm.`, 'Berechne den Oberflächeninhalt.', RUNDE), (p) => kO(p, d / 2, s), [[(p) => kO(p, d, s), RD], [(p) => kM(p, d / 2, s), SS]], hK2G,
        { einheit: 'cm²', nachweis: [KEG('O', { d, s })] }); },
    () => { const [r, h, s] = wahl(KEGEL);
      return lueckenP(Z('Im Bild fehlt die Mantellinie.', 'Berechne zuerst s und dann den Mantel.', RUNDE, 's = {{s}} cm', 'M ≈ {{M}} cm²'),
        { s: lk(s, [[r + h, KA]]), M: LP((p) => kM(p, r, s), [[(p) => kM(p, r, h), HM], [(p) => 2 * kM(p, r, s), M2]]) }, hK2G,
        { bild: kegBild(r, h, 'cm', { zeige: 'rh', dreieck: true }), nachweis: [KEG('s', { r, h }, 's'), KEG('M', { r, h }, 'M')] }); },
    () => { const r = wahl([3, 4, 5, 6]), M = wahl([60, 80, 100, 120, 150]);
      return zp(Z(`Ein Kegel hat den Radius r = ${r} cm und den Mantel M = ${M} cm².`, 'Berechne die Mantellinie s.', 'Stelle M = π · r · s nach s um.', RUNDE), (p) => M / (p * r), [[(p) => M / (2 * p * r), M2], [M / r, PV]], hK2G,
        { einheit: 'cm', nachweis: [KEG('s', { r, M })] }); },
    () => { const [r, h, s] = wahl(KEGEL), k = kind();
      return TR(ur(Z(`Ein Kegel hat r = ${r} cm, h_K = ${h} cm und s = ${s} cm.`, `${k} rechnet: M = π · ${r} cm · ${h} cm ≈ ${n2t(r1(kM(Math.PI, r, h)))} cm²`, 'Beurteile die Rechnung.'), r1(kM(Math.PI, r, h)), r1(kM(Math.PI, r, s)), HM, [[r1(2 * kM(Math.PI, r, s)), M2]], hK2G,
        { term: `π · ${r} · ${s}`, einheit: 'cm²', bild: kegBild(r, h, 'cm', { zeige: 'rhs' }) })); },
    () => { const r = wahl([20, 25, 30, 40]), s = wahl([60, 70, 80, 90]), n = wahl([10, 20, 50]);
      return zp(Z(`Für ein Fest werden ${n} Spitzhüte gebastelt.`, 'Jeder Hut ist ein Kegel ohne Boden.', `Es ist r = ${n2t(r / 10)} dm und s = ${n2t(s / 10)} dm.`, 'Berechne, wie viel Karton für alle Hüte nötig ist.', RUNDE), (p) => n * kM(p, r / 10, s / 10), [[(p) => kM(p, r / 10, s / 10), SS], [(p) => n * kO(p, r / 10, s / 10), SF]], hK2G,
        { einheit: 'dm²', nachweis: [KEG('M', { r: r / 10, s: s / 10 }, null, { mal: n })] }); },
  ]);
  const hK2M = H('M', 'Der Mantel des Kegels ist ein Kreisausschnitt mit dem Radius s. Sein Bogen ist so lang wie der Umfang der Grundfläche, deshalb gilt α = 360° · r : s.',
    'Schreibe auf, welche der Größen r, s, h_K, M und O gegeben sind. Wähle dann die Formel, in der nur eine Größe fehlt.');
  S(K2, 'M', [
    () => { const r = dez(25, 80), h = dez(40, 140);
      return zp(Z(`Ein Kegel hat den Radius r = ${n2t(r)} cm und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne den Oberflächeninhalt.', ENDE), (p) => kO(p, r, hyp(r, h)), [[(p) => kO(p, r, h), HM], [(p) => kM(p, r, hyp(r, h)), SS]], hK2M,
        { einheit: 'cm²', nachweis: [KEG('O', { r, h })] }); },
    () => { const [r, s] = wahl([[3, 9], [4, 12], [5, 8], [6, 9], [4, 6], [5, 12], [6, 16], [3, 5], [4, 10]]);
      return zt(Z(`Ein Kegel hat den Radius r = ${r} cm und die Mantellinie s = ${s} cm. Sein Mantel ist abgewickelt ein Kreisausschnitt.`, 'Berechne den Mittelpunktswinkel α des Kreisausschnitts.', RUNDE), (360 * r) / s, [[(360 * r) / (2 * s), NW], [(360 * r) / (r + s), NW]], hK2M,
        { einheit: '°', bild: kegNetz(r, s, 'cm', { zeige: ['r', 's', 'alpha'], frage: 'alpha' }), nachweis: [KEG('alpha', { r, s })] }); },
    () => { const r = zz(3, 8), M = zz(8, 30) * 10; if (M / (Math.PI * r) <= r + 0.5) return null;
      return lueckenP(Z(`Ein Kegel hat den Radius r = ${r} cm und den Mantel M = ${M} cm².`, 'Berechne die Mantellinie und die Körperhöhe.', ENDE, 's ≈ {{s}} cm', 'h_K ≈ {{h}} cm'),
        { s: LP((p) => M / (p * r), [[(p) => M / (2 * p * r), M2]]), h: LP((p) => kat(M / (p * r), r), [[(p) => hyp(M / (p * r), r), HF], [(p) => M / (p * r), HM]]) }, hK2M,
        { nachweis: [KEG('s', { r, M }, 's'), KEG('h', { r, M }, 'h')] }); },
    () => { const r = wahl([3, 4, 5, 6]), al = wahl([90, 120, 144, 180, 216, 240]), s = (360 * r) / al;
      return zp(Z(`Aus einem Kreisausschnitt mit dem Mittelpunktswinkel α = ${al}° und dem Radius ${n2t(s)} cm wird der Mantel eines Kegels gebogen.`, 'Berechne den Radius r der Grundfläche des Kegels.', RUNDE), () => r, [[(s * 360) / al, NW], [s / 2, RD]], hK2M,
        { einheit: 'cm', nachweis: [KEG('r', { alpha: al, s })] }); },
    () => { const r = dez(15, 40), s = dez(45, 90), pr = wahl([12, 15, 18, 24]);
      return zp(Z(`Ein Turmdach hat die Form eines Kegels mit r = ${n2t(r)} m und s = ${n2t(s)} m. Es wird neu gedeckt. Ein Quadratmeter kostet ${pr} €.`, 'Berechne die Kosten.', ENDE), (p) => kM(p, r, s) * pr, [[(p) => kO(p, r, s) * pr, SF], [(p) => kM(p, r, s), SS]], hK2M,
        { einheit: '€', nachweis: [KEG('M', { r, s }, null, { mal: pr })] }); },
    () => { const [r, h, s] = wahl(KEGEL);
      return awT(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm.`, 'Wähle die Rechnung, die den Oberflächeninhalt liefert.'),
        [opt(`π · ${r}² + π · ${r} · ${s}`, true), opt(`π · ${r}² + π · ${r} · ${h}`, false, HM), opt(`π · ${r} · ${s}`, false, SS), opt(`2 · π · ${r}² + 2 · π · ${r} · ${s}`, false, M2)], hK2M,
        { nachweis: [KEG('O', { r, h })] }); },
  ]);
  const hK2E = H('E', 'Beim Biegen wird der Radius des Kreisausschnitts zur Mantellinie s und der Bogen zum Umfang der Grundfläche. Daraus folgt r = s · α : 360°.');
  S(K2, 'E', [
    () => { const s = wahl([10, 12, 15, 18, 20]), al = wahl([120, 150, 200, 210, 240, 270]), r = (s * al) / 360;
      return lueckenP(Z(`Aus einem Kreisausschnitt (Radius ${s} cm, Mittelpunktswinkel ${al}°) wird ein Kegel gebogen.`, 'Berechne den Radius und die Körperhöhe des Kegels.', RUNDE, 'r ≈ {{r}} cm', 'h_K ≈ {{h}} cm'),
        { r: LP(() => r, [[s / 2, RD], [(s * 360) / al - s, NW]]), h: LP(() => kat(s, r), [[hyp(s, r), HF], [s - r, KA]]) }, hK2E,
        { bild: kegNetz(r, s, 'cm', { zeige: ['s', 'alpha'], werte: { alpha: al } }), nachweis: [KEG('r', { alpha: al, s }, 'r'), KEG('h', { alpha: al, s }, 'h')] }); },
    () => { const [r, h, s] = wahl(KEGEL);
      return zp(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm.`, 'Berechne, wie viel Prozent des Oberflächeninhalts auf den Mantel entfallen.', RUNDE), () => (100 * s) / (r + s), [[(100 * r) / (r + s), SF], [(100 * h) / (r + h), HM]], hK2E,
        { einheit: '%', nachweis: [WERT(`100 · π · ${r} · ${s} : (π · ${r}² + π · ${r} · ${s})`)] }); },
    () => { const r = zz(3, 8), O = Math.round((Math.PI * r * (r + zz(r + 2, 3 * r))) / 10) * 10;
      return zp(Z(`Ein Kegel hat den Radius r = ${r} cm und den Oberflächeninhalt O = ${O} cm².`, 'Berechne die Mantellinie s.', ENDE), (p) => (O - p * r * r) / (p * r), [[(p) => O / (p * r), SS], [(p) => (O - p * r * r) / (2 * p * r), M2]], hK2E,
        { einheit: 'cm', nachweis: [WERT(`(${O} − π · ${r}²) : (π · ${r})`)] }); },
    () => { const k = wahl([2, 3]);
      return aw(Z(`Bei einem Kegel werden der Radius und die Mantellinie beide ${k === 2 ? 'verdoppelt' : 'verdreifacht'}.`, 'Entscheide und begründe, wie sich der Oberflächeninhalt ändert.'),
        [opt(`Er wird ${k * k}-mal so groß, denn in π · r² und in π · r · s stecken je zwei Längen.`, true), opt(`Er wird ${k}-mal so groß, denn jede Länge wird ${k}-mal so groß.`, false, 'volumen-waechst-wie-kante'),
          opt(`Er wird ${k ** 3}-mal so groß, denn der Kegel ist ein Körper.`, false, VO), opt(`Er wird ${2 * k}-mal so groß, denn zwei Längen ändern sich.`, false, 'aehnlich-addiert')], hK2E,
        { nachweis: [RG(`π · ${k * 3}² + π · ${k * 3} · ${k * 5} = ${k * k} · (π · 3² + π · 3 · 5)`)] }); },
    () => { const M = zz(10, 30) * 10, O = M + zz(4, 12) * 10; if (Math.sqrt((O - M) / Math.PI) >= M / Math.PI / Math.sqrt((O - M) / Math.PI) - 0.5) return null;
      return lueckenP(Z(`Ein Zelt hat die Form eines Kegels. Der Mantel ist ${M} dm² groß, der Boden gehört dazu: O = ${O} dm².`, 'Berechne den Radius und die Körperhöhe des Zelts.', ENDE, 'r ≈ {{r}} dm', 'h_K ≈ {{h}} dm'),
        { r: LP((p) => Math.sqrt((O - M) / p), [[(p) => (O - M) / p, WV], [(p) => Math.sqrt(O / p), SS]]), h: LP((p) => { const r = Math.sqrt((O - M) / p), s = M / (p * r); return kat(s, r); }, [[(p) => M / (p * Math.sqrt((O - M) / p)), HM]]) }, hK2E,
        { nachweis: [KEG('r', { M, O }, 'r'), KEG('h', { M, O }, 'h')] }); },
    () => { const r = wahl([4, 5, 6]), k = kind();
      return aw(Z(`${k} behauptet: „Ist die Mantellinie doppelt so lang wie der Radius, dann ist der Mantel abgewickelt ein Halbkreis.“`, `Prüfe die Behauptung am Kegel mit r = ${r} cm und s = ${2 * r} cm und begründe.`),
        [opt(`Stimmt: α = 360° · ${r} : ${2 * r} = 180°.`, true), opt(`Stimmt nicht: α = 360° · ${2 * r} : ${r} = 720°.`, false, NW), opt('Stimmt nicht: Der Mantel ist immer ein Viertelkreis.', false, NW), opt(`Stimmt nicht: α = 360° : ${2 * r} = ${n2t(r1(360 / (2 * r)))}°.`, false, NW)], hK2E,
        { nachweis: [RG(`360 · ${r} : ${2 * r} = 180`), KEG('alpha', { r, s: 2 * r })] }); },
  ]);

  // ================= V1: Volumen =================
  const hV1F = H('F', 'Das Volumen des Kegels ist V = 1⁄3 · π · r² · h_K. Der Kegel ist ein Drittel des Zylinders mit gleichem r und h_K.',
    ['r = 2 cm, h_K = 6 cm: V = 1⁄3 · π · 2² · 6 ≈ 25,1 cm³.', 'r = 5 cm, h_K = 3 cm: V = 1⁄3 · π · 5² · 3 ≈ 78,5 cm³.'],
    'Tippe 1 : 3 · π · r² · h_K in den Taschenrechner. Nimm die Körperhöhe, nicht die Mantellinie.');
  S(V1, 'F', [
    () => { const r = wahl([2, 3, 4, 5]), h = wahl([3, 6, 9, 12]);
      return zp(Z('Berechne das Volumen des Kegels.', 'V = 1⁄3 · π · r² · h_K', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => (p * r * h) / 3, RQ], [(r * r * h) / 3, PV]], hV1F,
        { einheit: 'cm³', bild: kegBild(r, h, 'cm', { zeige: 'rh' }), nachweis: [KEG('V', { r, h })] }); },
    () => { const r = wahl([2, 3]), h = wahl([4, 5, 6]);
      return aw(Z('Kegel und Zylinder haben den gleichen Radius und die gleiche Körperhöhe.', 'Der Kegel wird mit Wasser gefüllt und in den Zylinder gegossen.', 'Gib an, wie oft das geht, bis der Zylinder voll ist.'),
        [opt('3-mal', true), opt('2-mal', false, KD), opt('1-mal', false, KD)], hV1F,
        { bild: bau([zylT([0, 0], 0, r, h), kegT([3 * r, 0], 0, r, h, { kopf: true })], [mq([r, 0, 0], [r, 0, h], h)]), nachweis: [FREI('Umfüllversuch: Dreimal der Kegel füllt den Zylinder, also V = 1⁄3 · π · r² · h_K.')] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return lueckenP(Z('Berechne das Volumen des Kegels.', RUNDE, `Grundfläche: G = π · ${r}² ≈ {{G}} cm²`, `V = 1⁄3 · π · ${r}² · ${h} ≈ {{V}} cm³`),
        { G: LP((p) => p * r * r, [[(p) => 2 * p * r, RQ]]), V: LP((p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => kV(p, r, s), HM]]) }, hV1F,
        { bild: kegBild(r, h, 'cm', { zeige: 'rhs' }), nachweis: [KEG('G', { r, h }, 'G'), KEG('V', { r, h }, 'V')] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return aw(Z('Für das Volumen gilt V = 1⁄3 · π · r² · h_K.', 'Gib an, welche Länge im Bild für h_K steht.'), [opt(`${h} cm`, true), opt(`${s} cm`, false, HM), opt(`${r} cm`, false, RD)], hV1F,
        { bild: bau([kegT([0, 0], 0, r, h)], [mq([r, 0, 0], [0, 0, h], s), mq([0, 0, 0], [r, 0, 0], r, 'cm', { linie: true }), mq([0, 0, 0], [0, 0, h], h, 'cm', { linie: true })]),
          nachweis: [KEG('h', { r, s })] }); },
    () => { const d = wahl([4, 6, 8, 10]), h = wahl([6, 9, 12]);
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen des Kegels.', 'V = 1⁄3 · π · r² · h_K', RUNDE), (p) => kV(p, d / 2, h), [[(p) => kV(p, d, h), RD], [(p) => zV(p, d / 2, h), KD]], hV1F,
        { einheit: 'cm³', bild: kegBild(d / 2, h, 'cm', { zeige: 'dh' }), nachweis: [KEG('V', { d, h })] }); },
    () => { const r = wahl([2, 3]), h = wahl([9, 12]);
      return zp(Z('Eine Eistüte hat die Form eines Kegels.', `Es ist r = ${r} cm und h_K = ${h} cm.`, 'Berechne das Volumen: V = 1⁄3 · π · r² · h_K', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => kM(p, r, h), VO]], hV1F,
        { einheit: 'cm³', bild: kegBild(r, h, 'cm', { zeige: 'rh', kopf: true }), nachweis: [KEG('V', { r, h })] }); },
  ]);
  const hV1G = H('G', 'V = 1⁄3 · π · r² · h_K. Ist der Durchmesser gegeben, halbierst du ihn. Ist die Mantellinie gegeben, rechnest du zuerst h_K aus.',
    ['d = 8 cm, h_K = 6 cm: r = 4 cm. V = 1⁄3 · π · 4² · 6 ≈ 100,5 cm³.', 'd = 10 cm, h_K = 9 cm: r = 5 cm. V = 1⁄3 · π · 5² · 9 ≈ 235,6 cm³.'],
    'Schreibe r und h_K auf. Tippe dann die ganze Formel in einem Zug ein.');
  S(V1, 'G', [
    () => { const r = dez(20, 70), h = dez(40, 150);
      return zp(Z('Berechne das Volumen des Kegels.', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => (p * r * h) / 3, RQ]], hV1G,
        { einheit: 'cm³', bild: kegBild(r, h, 'cm', { zeige: 'rh' }), nachweis: [KEG('V', { r, h })] }); },
    () => { const d = wahl([6, 8, 10, 12, 14]), h = dez(50, 160);
      return zp(Z(`Ein Kegel hat den Durchmesser d = ${d} cm und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', RUNDE), (p) => kV(p, d / 2, h), [[(p) => kV(p, d, h), RD], [(p) => zV(p, d / 2, h), KD]], hV1G,
        { einheit: 'cm³', nachweis: [KEG('V', { d, h })] }); },
    () => { const [r, h, s] = wahl(KEGEL);
      return lueckenP(Z('Im Bild fehlt die Körperhöhe.', 'Berechne zuerst h_K und dann das Volumen.', RUNDE, 'h_K = {{h}} cm', 'V ≈ {{V}} cm³'),
        { h: lk(h, [[s - r, KA]]), V: LP((p) => kV(p, r, h), [[(p) => kV(p, r, s), HM], [(p) => zV(p, r, h), KD]]) }, hV1G,
        { bild: kegBild(r, h, 'cm', { zeige: 'rs', dreieck: true }), nachweis: [KEG('h', { r, s }, 'h'), KEG('V', { r, s }, 'V')] }); },
    () => { const r = wahl([3, 4, 5, 6]), h = wahl([6, 9, 12, 15]);
      return zuordnen(Z('Alle Körper haben denselben Radius und dieselbe Körperhöhe.', `Es ist r = ${r} cm und h_K = ${h} cm.`, 'Ordne jedem Körper sein Volumen zu.'),
        [['Zylinder', `${n2t(r1(zV(Math.PI, r, h)))} cm³`], ['Kegel', `${n2t(r1(kV(Math.PI, r, h)))} cm³`], ['2 Kegel', `${n2t(r1(2 * kV(Math.PI, r, h)))} cm³`]], hV1G,
        { taschenrechner: true, nachweis: [PAARE, FREI(`Zylinder: π · ${r}² · ${h}. Der Kegel ist ein Drittel davon, zwei Kegel sind zwei Drittel.`)] }); },
    () => { const r = wahl([3, 4, 5, 6]), h = wahl([6, 9, 12]), k = kind();
      return TR(ur(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm.`, `${k} rechnet: V = π · ${r}² · ${h} ≈ ${n2t(r1(zV(Math.PI, r, h)))} cm³`, 'Beurteile die Rechnung.'), r1(zV(Math.PI, r, h)), r1(kV(Math.PI, r, h)), KD, [[r1((Math.PI * r * h) / 3), RQ]], hV1G,
        { term: `1⁄3 · π · ${r}² · ${h}`, einheit: 'cm³', bild: kegBild(r, h, 'cm', { zeige: 'rh' }) })); },
    () => { const r = wahl([15, 20, 25, 30]), h = wahl([12, 15, 18, 20]);
      return zp(Z('Ein Sandhaufen hat die Form eines Kegels.', `Er ist ${n2t(h / 10)} m hoch.`, `Sein Durchmesser am Boden ist ${n2t(r / 5)} m.`, 'Berechne das Volumen des Sandes.', RUNDE), (p) => kV(p, r / 10, h / 10), [[(p) => kV(p, r / 5, h / 10), RD], [(p) => zV(p, r / 10, h / 10), KD]], hV1G,
        { einheit: 'm³', nachweis: [KEG('V', { d: r / 5, h: h / 10 })] }); },
  ]);
  const hV1M = H('M', 'V = 1⁄3 · π · r² · h_K. Rechne alle Längen in dieselbe Einheit um. 1 dm³ ist 1 Liter, 1 cm³ ist 1 Milliliter.',
    'Bestimme zuerst r und h_K, wenn nötig mit dem Satz des Pythagoras. Setze dann in die Formel ein und runde erst am Ende.');
  S(V1, 'M', [
    () => { const r = dez(25, 90), s = r1(r + dez(30, 80));
      return zp(Z(`Ein Kegel hat den Radius r = ${n2t(r)} cm und die Mantellinie s = ${n2t(s)} cm.`, 'Berechne das Volumen.', ENDE), (p) => kV(p, r, kat(s, r)), [[(p) => kV(p, r, s), HM], [(p) => zV(p, r, kat(s, r)), KD]], hV1M,
        { einheit: 'cm³', nachweis: [KEG('V', { r, s })] }); },
    () => { const d = wahl([6, 7, 8, 9, 10]), h = wahl([8, 9, 10, 12]);
      return zp(Z(`Ein Sektglas hat innen die Form eines Kegels mit dem Durchmesser ${d} cm und der Höhe ${h} cm.`, 'Berechne, wie viel Milliliter hineinpassen.', RUNDE), (p) => kV(p, d / 2, h), [[(p) => kV(p, d, h), RD], [(p) => zV(p, d / 2, h), KD]], hV1M,
        { einheit: 'ml', nachweis: [KEG('V', { d, h })] }); },
    () => { const u = zz(15, 40), h = zz(2, 6);
      return zp(Z(`Ein Kieshaufen hat die Form eines Kegels. Sein Umfang am Boden ist ${u} m, er ist ${h} m hoch.`, 'Berechne zuerst den Radius und dann das Volumen.', ENDE), (p) => kV(p, u / (2 * p), h), [[(p) => kV(p, u / p, h), RD], [(p) => zV(p, u / (2 * p), h), KD]], hV1M,
        { einheit: 'm³', nachweis: [KEG('V', { u, h })] }); },
    () => { const r = zz(3, 8), al = wahl([50, 55, 60, 65, 70]);
      return zp(Z(`Ein Kegel hat den Radius r = ${r} cm. Die Mantellinie schließt mit der Grundfläche den Winkel ${al}° ein.`, 'Berechne das Volumen.', ENDE), (p) => kV(p, r, r * tanG(al)), [[(p) => kV(p, r, r / tanG(al)), FU], [(p) => kV(p, r, r * sinG(al)), KV]], hV1M,
        { einheit: 'cm³', nachweis: [WERT(`1⁄3 · π · ${r}² · ${r} · tan ${al}°`)] }); },
    () => { const r = wahl([2, 3, 4]), h = wahl([6, 8, 9]), k = wahl([2, 3]);
      return awT(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm. Bei einem zweiten Kegel ist nur der Radius ${k}-mal so groß.`, 'Vergleiche die Volumen.'),
        [opt(`Das Volumen ist ${k * k}-mal so groß.`, true), opt(`Das Volumen ist ${k}-mal so groß.`, false, RQ), opt(`Das Volumen ist ${k ** 3}-mal so groß.`, false, 'volumen-waechst-wie-kante'), opt(`Das Volumen ist ${2 * k}-mal so groß.`, false, 'aehnlich-addiert')], hV1M,
        { nachweis: [RG(`1⁄3 · π · ${k * r}² · ${h} = ${k * k} · 1⁄3 · π · ${r}² · ${h}`)] }); },
    () => { const [r, h] = wahl(KEGEL), di = wahl([[7.9, 'Stahl'], [2.7, 'Aluminium'], [8.9, 'Kupfer']]);
      return zp(Z(`Ein Kegel aus ${di[1]} hat r = ${r} cm und h_K = ${h} cm. Die Dichte ist ${n2t(di[0])} g pro cm³.`, 'Berechne die Masse des Kegels in Gramm.', ENDE), (p) => kV(p, r, h) * di[0], [[(p) => kV(p, r, h), 'dichte-vergessen'], [(p) => zV(p, r, h) * di[0], KD]], hV1M,
        { einheit: 'g', nachweis: [KEG('V', { r, h }, null, { mal: di[0] })] }); },
  ]);
  const hV1E = H('E', 'Schneidest du einen Kegel parallel zur Grundfläche ab, ist der kleine Kegel dem großen ähnlich: Alle Längen ändern sich mit demselben Faktor k, das Volumen mit k³.');
  S(V1, 'E', [
    () => { const s = zz(8, 20), phi = wahl([40, 50, 60, 70, 80]);
      return zp(Z(`Ein Kegel hat die Mantellinie s = ${s} cm und den Öffnungswinkel ${phi}°.`, 'Berechne das Volumen.', ENDE), (p) => kV(p, s * sinG(phi / 2), s * cosG(phi / 2)), [[(p) => kV(p, s * sinG(phi), s * cosG(phi)), OH], [(p) => kV(p, s * cosG(phi / 2), s * sinG(phi / 2)), KV]], hV1E,
        { einheit: 'cm³', nachweis: [WERT(`1⁄3 · π · (${s} · sin ${phi / 2}°)² · ${s} · cos ${phi / 2}°`)] }); },
    () => { const [r, h] = wahl(KEGEL);
      return zp(Z(`Ein Kegel (r = ${r} cm, h_K = ${h} cm) wird in halber Höhe parallel zur Grundfläche durchgeschnitten.`, 'Berechne das Volumen des unteren Teils (Kegelstumpf).', ENDE), (p) => (7 / 8) * kV(p, r, h), [[(p) => kV(p, r, h) / 2, 'volumen-waechst-wie-kante'], [(p) => kV(p, r, h) / 8, SF]], hV1E,
        { einheit: 'cm³', nachweis: [WERT(`1⁄3 · π · ${r}² · ${h} − 1⁄3 · π · ${n2t(r / 2)}² · ${n2t(h / 2)}`)] }); },
    () => { const a = zz(6, 14);
      return zp(Z(`Ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${a + 4} cm dreht sich um die längere Kathete.`, 'Berechne das Volumen des Drehkörpers.', RUNDE), (p) => kV(p, a, a + 4), [[(p) => kV(p, a + 4, a), HM], [(p) => zV(p, a, a + 4), KD]], hV1E,
        { einheit: 'cm³', nachweis: [KEG('V', { r: a, h: a + 4 })] }); },
    () => { const k = kind();
      return aw(Z(`${k} behauptet: „Ein Kegelglas, das bis zur halben Höhe gefüllt ist, ist halb voll.“`, 'Beurteile die Behauptung und begründe.'),
        [opt('Falsch: Der gefüllte Teil ist ein Kegel mit halbem Radius und halber Höhe, also nur ein Achtel des Volumens.', true), opt('Richtig: halbe Höhe heißt halbes Volumen.', false, 'volumen-waechst-wie-kante'),
          opt('Falsch: Es ist ein Viertel, denn der Radius wird quadriert.', false, RQ), opt('Falsch: Es ist ein Drittel, wegen des Faktors 1⁄3 in der Formel.', false, KD)], hV1E,
        { nachweis: [RG('1⁄3 · π · 2² · 5 = 1⁄8 · 1⁄3 · π · 4² · 10')] }); },
    () => { const r = wahl([3, 4, 5]), h = wahl([8, 10, 12]);
      return zp(Z(`In einem Zylinder (r = ${r} cm, h_K = ${h} cm) steht ein Kegel mit gleicher Grundfläche und gleicher Höhe. Der Rest wird mit Wasser gefüllt.`, 'Berechne, wie viel Milliliter Wasser hineinpassen.', RUNDE), (p) => (2 / 3) * zV(p, r, h), [[(p) => kV(p, r, h), SF], [(p) => zV(p, r, h), SS]], hV1E,
        { einheit: 'ml', nachweis: [WERT(`π · ${r}² · ${h} − 1⁄3 · π · ${r}² · ${h}`)] }); },
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
      return awT(Z(`Ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm dreht sich einmal um die kurze und einmal um die lange Kathete.`, 'Entscheide und begründe, welcher Kegel das größere Volumen hat.'),
        [opt(`Die Drehung um die kurze Kathete: Dann ist r = ${b} cm, und der Radius wird quadriert.`, true), opt(`Die Drehung um die lange Kathete: Dann ist der Kegel ${b} cm hoch.`, false, RQ),
          opt('Beide sind gleich groß, denn es ist dasselbe Dreieck.', false, 'gleicher-umfang-gleiche-flaeche'), opt(`Das lässt sich ohne die Hypotenuse ${c} cm nicht sagen.`, false, HM)], hV1E,
        { nachweis: [RG(`1⁄3 · π · ${b}² · ${a} = ${b}⁄${a} · 1⁄3 · π · ${a}² · ${b}`)] }); },
  ]);

  // ================= V2: rückwärts, Vergleich, Öffnungswinkel =================
  const hV2F = H('F', 'Dreimal der Kegel füllt den Zylinder. In der Formel V = 1⁄3 · π · r² · h_K kannst du auch rückwärts rechnen.',
    ['Zylinder 60 cm³: Der Kegel hat 60 cm³ : 3 = 20 cm³.', 'Zylinder 90 cm³: Der Kegel hat 90 cm³ : 3 = 30 cm³.'],
    'Lies ab, welches Volumen gegeben ist. Vom Zylinder zum Kegel teilst du durch 3, zurück nimmst du mal 3.');
  S(V2, 'F', [
    () => { const r = wahl([2, 3]), h = wahl([4, 5, 6]), V = wahl([60, 90, 120, 150, 240]);
      return aw(Z('Kegel und Zylinder haben den gleichen Radius und die gleiche Körperhöhe.', `Der Zylinder hat das Volumen ${V} cm³.`, 'Gib das Volumen des Kegels an.'),
        [opt(`${V / 3} cm³`, true), opt(`${V * 3} cm³`, false, KD), opt(`${V / 2} cm³`, false, KD)], hV2F,
        { bild: bau([zylT([0, 0], 0, r, h), kegT([3 * r, 0], 0, r, h)], []), nachweis: [RG(`${V} : 3 = ${V / 3}`)] }); },
    () => { const r = wahl([2, 3]), h = wahl([4, 5, 6]), V = wahl([20, 30, 40, 50, 70]);
      return aw(Z('Kegel und Zylinder haben den gleichen Radius und die gleiche Körperhöhe.', `Der Kegel hat das Volumen ${V} cm³.`, 'Gib das Volumen des Zylinders an.'),
        [opt(`${V * 3} cm³`, true), opt(`${V * 2} cm³`, false, KD), opt(`${V} cm³`, false, KD)], hV2F,
        { bild: bau([kegT([0, 0], 0, r, h), zylT([3 * r, 0], 0, r, h)], []), nachweis: [RG(`3 · ${V} = ${V * 3}`)] }); },
    () => { const r = wahl([2, 3, 4]), h = wahl([3, 6, 9]), G = r1(Math.PI * r * r), V = r1((G * h) / 3);
      return TR(luecken(Z(`Ein Kegel hat die Grundfläche G = ${n2t(G)} cm² und das Volumen V = ${n2t(V)} cm³.`, 'Ergänze die Körperhöhe.', `V = 1⁄3 · G · h_K`, `${n2t(V)} = 1⁄3 · ${n2t(G)} · {{h}}`),
        { h: lk(h, [[3 * h, KD], [r, HM]]) }, hV2F, { bild: kegBild(r, h, 'cm', { zeige: 'h', frage: 'h' }), nachweis: [RG(`1⁄3 · ${n2t(G)} · {{h}} ≈ ${n2t(V)}`)] })); },
    () => { const r = wahl([2, 3]), h = wahl([4, 6]);
      return aw(Z('Kegel und Zylinder haben den gleichen Radius.', 'Beide sollen das gleiche Volumen haben.', 'Gib an, wie hoch der Kegel sein muss.'),
        [opt('3-mal so hoch wie der Zylinder', true), opt('so hoch wie der Zylinder', false, KD), opt('ein Drittel so hoch wie der Zylinder', false, KD)], hV2F,
        { bild: bau([zylT([0, 0], 0, r, h / 2), kegT([3 * r, 0], 0, r, 1.5 * h)], []), nachweis: [RG(`1⁄3 · π · ${r}² · ${1.5 * h} = π · ${r}² · ${h / 2}`)] }); },
    () => { const r = wahl([3, 4, 5]), h = wahl([6, 9, 12]);
      return lueckenP(Z('Der Kegel passt genau in den Zylinder.', RUNDE, `Zylinder: V = π · ${r}² · ${h} ≈ {{Z}} cm³`, 'Kegel: V ≈ {{K}} cm³'),
        { Z: LP((p) => zV(p, r, h), [[(p) => 2 * p * r * h, RQ]]), K: LP((p) => kV(p, r, h), [[(p) => zV(p, r, h) / 2, KD], [(p) => 3 * zV(p, r, h), KD]]) }, hV2F,
        { bild: bau([zylT([0, 0], 0, r, h), kegT([0, 0], 0, r, h)], [mq([0, 0, 0], [r, 0, 0], r, 'cm', { linie: true }), mq([r, 0, 0], [r, 0, h], h)]), nachweis: [ZYL('V', { r, h }, 'Z'), KEG('V', { r, h }, 'K')] }); },
    () => { const r = wahl([3, 4, 5]), h = wahl([6, 9, 12]);
      return aw(Z('Aus einem Zylinder aus Holz wird ein Kegel geschnitzt.', 'Der Kegel ist so groß wie möglich.', 'Gib an, welcher Anteil des Holzes abfällt.'),
        [opt('zwei Drittel', true), opt('ein Drittel', false, SF), opt('die Hälfte', false, KD)], hV2F,
        { bild: bau([zylT([0, 0], 0, r, h), kegT([0, 0], 0, r, h)], []), nachweis: [RG('1 − 1⁄3 = 2⁄3')] }); },
  ]);
  const hV2G = H('G', 'Rückwärts: Aus V = 1⁄3 · π · r² · h_K wird h_K = 3 · V : (π · r²). Nimm das Volumen zuerst mal 3.',
    ['V = 100 cm³, r = 4 cm: h_K = 300 : (π · 16) ≈ 6,0 cm.', 'V = 50 cm³, r = 2 cm: h_K = 150 : (π · 4) ≈ 11,9 cm.'],
    'Rechne zuerst π · r² aus. Teile dann das dreifache Volumen durch diese Zahl.');
  S(V2, 'G', [
    () => { const r = wahl([3, 4, 5, 6]), V = zz(5, 30) * 10;
      return zp(Z(`Ein Kegel hat das Volumen V = ${V} cm³ und den Radius r = ${r} cm.`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => (3 * V) / (p * r * r), [[(p) => V / (p * r * r), KD], [(p) => (3 * V) / (p * r), RQ]], hV2G,
        { einheit: 'cm', bild: kegBild(r, (3 * V) / (Math.PI * r * r), 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [KEG('h', { r, V })] }); },
    () => { const r = wahl([3, 4, 5]), V = zz(6, 20) * 10;
      return lueckenP(Z(`Ein Kegel hat V = ${V} cm³ und r = ${r} cm.`, 'Berechne die Körperhöhe in zwei Schritten.', RUNDE, `Grundfläche: G = π · ${r}² ≈ {{G}} cm²`, `h_K = 3 · ${V} : G ≈ {{h}} cm`),
        { G: LP((p) => p * r * r, [[(p) => 2 * p * r, RQ]]), h: LP((p) => (3 * V) / (p * r * r), [[(p) => V / (p * r * r), KD]]) }, hV2G,
        { nachweis: [KEG('G', { r, V }, 'G'), KEG('h', { r, V }, 'h')] }); },
    () => { const r = wahl([3, 4, 5, 6]), h = wahl([6, 8, 9, 12]);
      return zp(Z(`Ein Zylinder und ein Kegel haben beide r = ${r} cm und h_K = ${h} cm.`, 'Berechne, um wie viel cm³ das Volumen des Zylinders größer ist.', RUNDE), (p) => (2 / 3) * zV(p, r, h), [[(p) => kV(p, r, h), SF], [(p) => zV(p, r, h), SS]], hV2G,
        { einheit: 'cm³', bild: bau([zylT([0, 0], 0, r, h), kegT([3 * r, 0], 0, r, h)], [mq([0, 0, 0], [r, 0, 0], r, 'cm', { linie: true }), mq([r, 0, 0], [r, 0, h], h)]), nachweis: [WERT(`π · ${r}² · ${h} − 1⁄3 · π · ${r}² · ${h}`)] }); },
    () => { const r = wahl([4, 5, 6]), h = wahl([9, 12, 15]);
      return zp(Z('Ein Trichter hat die Form eines Kegels.', `Es ist r = ${r} cm und h_K = ${h} cm.`, 'Berechne, wie viel Milliliter hineinpassen.', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => kV(p, 2 * r, h), RD]], hV2G,
        { einheit: 'ml', bild: kegBild(r, h, 'cm', { zeige: 'rh', kopf: true }), nachweis: [KEG('V', { r, h })] }); },
    () => { const [r, h] = wahl(KEGEL), V = r1(kV(Math.PI, r, h)), k = kind();
      return TR(ur(Z(`Ein Kegel hat V = ${n2t(V)} cm³ und r = ${r} cm.`, `${k} rechnet: h_K = ${n2t(V)} : (π · ${r}²) ≈ ${n2t(r1(V / (Math.PI * r * r)))} cm`, 'Beurteile die Rechnung.'), r1(V / (Math.PI * r * r)), h, KD, [[r1((3 * V) / (Math.PI * r)), RQ]], hV2G,
        { term: `3 · ${n2t(V)} : (π · ${r}²)`, einheit: 'cm' })); },
    () => { const r = wahl([3, 4, 5]), h = wahl([4, 5, 6]);
      return aw(Z(`Ein Zylinder (r = ${r} cm, h_K = ${h} cm) ist voll Wasser.`, 'Das Wasser wird in einen Kegel mit gleichem Radius gegossen.', 'Entscheide, wie hoch der Kegel mindestens sein muss.'),
        [opt(`${3 * h} cm`, true), opt(`${h} cm`, false, KD), opt(`${2 * h} cm`, false, KD)], hV2G,
        { nachweis: [RG(`1⁄3 · π · ${r}² · ${3 * h} = π · ${r}² · ${h}`)] }); },
  ]);
  const hV2M = H('M', 'Rückwärts aus V = 1⁄3 · π · r² · h_K: h_K = 3 · V : (π · r²) und r = √(3 · V : (π · h_K)).',
    'Schreibe die Formel auf und setze ein, was gegeben ist. Stelle nach der gesuchten Größe um; für den Radius ziehst du zum Schluss die Wurzel.');
  S(V2, 'M', [
    () => { const h = zz(5, 14), V = zz(8, 50) * 10;
      return zp(Z(`Ein Kegel hat das Volumen V = ${V} cm³ und die Körperhöhe h_K = ${h} cm.`, 'Berechne den Radius r.', RUNDE), (p) => Math.sqrt((3 * V) / (p * h)), [[(p) => (3 * V) / (p * h), WV], [(p) => Math.sqrt(V / (p * h)), KD]], hV2M,
        { einheit: 'cm', nachweis: [KEG('r', { h, V })] }); },
    () => { const r = 3, V = 66, h = (3 * V) / (Math.PI * r * r), v = wahl([[66, 3], [90, 4], [120, 5], [150, 4]]);
      void r; void V; void h;
      return lueckenP(Z(`Im Heft: Ein Kegel hat das Volumen V = ${v[0]} cm³ und den Radius r = ${v[1]} cm.`, 'Berechne die Körperhöhe, skizziere den Kegel im Schrägbild und berechne den Oberflächeninhalt.', ENDE, 'Kontrollwert: h_K ≈ {{h}} cm', 'O ≈ {{O}} cm²'),
        { h: LP((p) => (3 * v[0]) / (p * v[1] ** 2), [[(p) => v[0] / (p * v[1] ** 2), KD]]), O: LP((p) => kO(p, v[1], hyp(v[1], (3 * v[0]) / (p * v[1] ** 2))), [[(p) => kO(p, v[1], (3 * v[0]) / (p * v[1] ** 2)), HM]]) }, hV2M,
        { nachweis: [KEG('h', { r: v[1], V: v[0] }, 'h'), KEG('O', { r: v[1], V: v[0] }, 'O')] }); },
    () => { const r = zz(3, 8), h = zz(6, 15); if (r === h) return null;
      return zt(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm.`, 'Berechne den Öffnungswinkel.', RUNDE), 2 * atanG(r / h), [[atanG(r / h), OH], [2 * atanG(h / r), KV]], hV2M,
        { einheit: '°', nachweis: [KEG('oeffnung', { r, h })] }); },
    () => { const r = wahl([3, 4, 5, 6]), h = wahl([8, 10, 12]);
      return zp(Z(`Ein Zylinder (r = ${r} cm, h_K = ${h} cm) und ein Kegel mit gleichem Radius sollen das gleiche Volumen haben.`, 'Berechne die Mantellinie des Kegels.', RUNDE), () => hyp(r, 3 * h), [[hyp(r, h), KD], [3 * h, HM]], hV2M,
        { einheit: 'cm', nachweis: [WERT(`√(${r}² + ${3 * h}²)`)] }); },
    () => { const V = wahl([200, 250, 300, 330, 500]), d = wahl([8, 10, 12]);
      return zp(Z(`Ein Messbecher in Kegelform soll ${V} ml fassen. Sein Durchmesser oben ist ${d} cm.`, 'Berechne, wie tief der Becher sein muss.', RUNDE), (p) => (3 * V) / (p * (d / 2) ** 2), [[(p) => (3 * V) / (p * d * d), RD], [(p) => V / (p * (d / 2) ** 2), KD]], hV2M,
        { einheit: 'cm', nachweis: [KEG('h', { d, V })] }); },
    () => { const k = kind(), r = wahl([3, 4, 5]), h = wahl([6, 9]);
      return awT(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm. ${k} möchte das Volumen verdoppeln.`, 'Entscheide, welche Änderung das Volumen genau verdoppelt.'),
        [opt('Die Körperhöhe verdoppeln, der Radius bleibt.', true), opt('Den Radius verdoppeln, die Körperhöhe bleibt.', false, RQ), opt('Radius und Körperhöhe verdoppeln.', false, 'volumen-waechst-wie-kante'), opt('Die Mantellinie verdoppeln.', false, HM)], hV2M,
        { nachweis: [RG(`1⁄3 · π · ${r}² · ${2 * h} = 2 · 1⁄3 · π · ${r}² · ${h}`)] }); },
  ]);
  const hV2E = H('E', 'Sind zwei Größen über den Öffnungswinkel verbunden, drücke r durch h_K aus (r = h_K · tan des halben Öffnungswinkels) und setze in die Volumenformel ein.');
  S(V2, 'E', [
    () => { const M = zz(12, 30) * 10, O = M + zz(5, 11) * 10; if (Math.sqrt((O - M) / Math.PI) >= M / Math.PI / Math.sqrt((O - M) / Math.PI) - 0.5) return null;
      const R = (p) => Math.sqrt((O - M) / p), Hh = (p) => kat(M / (p * R(p)), R(p));
      return lueckenP(Z(`Im Heft: Ein Tipi hat die Form eines Kegels. Die Zeltwand (Mantel) ist ${M} dm² groß. Mit dem Boden zusammen sind es ${O} dm² Stoff.`, 'Berechne den Radius, die Höhe und das Volumen des Tipis.', ENDE, 'Kontrollwert: r ≈ {{r}} dm', 'V ≈ {{V}} dm³'),
        { r: LP(R, [[(p) => (O - M) / p, WV]]), V: LP((p) => kV(p, R(p), Hh(p)), [[(p) => kV(p, R(p), M / (p * R(p))), HM]]) }, hV2E,
        { nachweis: [KEG('r', { M, O }, 'r'), KEG('V', { M, O }, 'V')] }); },
    () => { const V = zz(10, 60) * 10, phi = wahl([60, 90]), t = tanG(phi / 2);
      return zp(Z(`Ein Schüttkegel aus Sand hat den Öffnungswinkel ${phi}° und das Volumen ${V} dm³.`, 'Berechne die Höhe des Schüttkegels.', RUNDE), (p) => Math.cbrt((3 * V) / (p * t * t)), [[(p) => Math.sqrt((3 * V) / (p * t * t)), 'kug-wurzel-falsch'], [(p) => Math.cbrt(V / (p * t * t)), KD]], hV2E,
        { einheit: 'dm', nachweis: [WERT(`∛(3 · ${V} : (π · (tan ${phi / 2}°)²))`)] }); },
    () => { const [r, h] = wahl(KEGEL), pr = wahl([10, 20, 25, 50]);
      return zp(Z(`Ein Kegel hat r = ${r} cm und h_K = ${h} cm. Die Körperhöhe wird um ${pr} % vergrößert, der Radius bleibt.`, 'Berechne, um wie viel cm³ das Volumen zunimmt.', RUNDE), (p) => (kV(p, r, h) * pr) / 100, [[(p) => kV(p, r, h) * (1 + pr / 100), SF], [(p) => (kV(p, r, h) * pr * pr) / 10000, 'prozent-dezimal-stelle']], hV2E,
        { einheit: 'cm³', nachweis: [WERT(`1⁄3 · π · ${r}² · ${h} · ${pr} : 100`)] }); },
    () => { const k = kind();
      return aw(Z(`${k} füllt einen Kegel dreimal mit Sand und schüttet ihn in einen Zylinder mit gleichem Radius und gleicher Höhe. Der Zylinder ist danach genau voll.`, 'Begründe mit dem Versuch die Formel für das Volumen des Kegels.'),
        [opt('Drei Kegel füllen den Zylinder, also ist ein Kegel ein Drittel von π · r² · h_K.', true), opt('Drei Kegel füllen den Zylinder, also ist der Kegel dreimal so groß wie der Zylinder.', false, KD),
          opt('Der Kegel hat eine Spitze, deshalb ist er halb so groß wie der Zylinder.', false, KD), opt('Der Versuch zeigt nur, dass Sand in beide Körper passt.', false, SF)], hV2E,
        { nachweis: [FREI('Umfüllversuch: 3 · V(Kegel) = V(Zylinder) = π · r² · h_K, also V(Kegel) = 1⁄3 · π · r² · h_K.')] }); },
    () => { const V = zz(10, 40) * 10, r = zz(4, 7), hh = (p) => (3 * V) / (p * r * r);
      return zp(Z(`Ein Kegel hat das Volumen V = ${V} cm³ und den Radius r = ${r} cm.`, 'Berechne den Winkel zwischen Mantellinie und Grundfläche.', ENDE), (p) => atanG(hh(p) / r), [[(p) => atanG(r / hh(p)), KV], [(p) => atanG(V / (p * r * r) / r), KD]], hV2E,
        { einheit: '°', nachweis: [KEG('neigung', { r, V })] }); },
    () => { const r = wahl([3, 4, 6]), h = wahl([9, 12]);
      return aw(Z(`Ein Kegel und ein Zylinder haben das gleiche Volumen und die gleiche Körperhöhe ${h} cm. Der Zylinder hat r = ${r} cm.`, 'Entscheide und begründe, welchen Radius der Kegel hat.'),
        [opt(`r = ${r} · √3 cm, denn r² muss dreimal so groß sein.`, true), opt(`r = ${3 * r} cm, denn der Kegel hat nur ein Drittel des Volumens.`, false, RQ), opt(`r = ${r} cm, denn die Höhen sind gleich.`, false, KD), opt(`r = ${9 * r} cm, denn 3² = 9.`, false, RQ)], hV2E,
        { taschenrechner: true, nachweis: [RG(`1⁄3 · π · (${r} · √3)² · ${h} = π · ${r}² · ${h}`)] }); },
  ]);
}
