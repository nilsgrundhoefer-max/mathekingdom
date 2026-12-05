// Aufgaben zu 9.7.2 „Zylinder. Oberflächeninhalt“ (O1, O2) und 9.7.3 „Zylinder. Volumen“ (V1, V2) nach ADR 0084.
// O1: Netz, Mantel und Oberflächeninhalt. O2: rückwärts aus Mantel oder Oberflächeninhalt, Sachaufgaben.
// V1: Volumen. V2: rückwärts aus dem Volumen, Sachaufgaben mit Litern.
// F und G rechnen mit π ≈ 3,14 und glatten Zahlen, M und E mit Taschenrechner und π-Taste (eine Stelle nach dem Komma).

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR,
  PI, p3, MIT314, RUNDE, ENDE, zp, LP, lueckenP, tabelleP, RG, WERT, PAARE, FREI, AUSSAGEN, bildkarten, q4,
  RD, PV, UF, EG, RQ, MD, LI, VO, WV, SS, EV, SF, zG, zU, zM, zO, zV, ZYL, zylBild, zylNetz, lueckenT, lr } from './9-7-gemeinsam.mjs';

const O1 = '9.7.2-O1', O2 = '9.7.2-O2', V1 = '9.7.3-V1', V2 = '9.7.3-V2';
const RF = [1, 2, 5, 10], HF = [2, 3, 4, 5, 10];

export function zylinder9() {
  // ================= O1: Netz, Mantel und Oberflächeninhalt =================
  const hO1F = H('F', 'Der Mantel ist abgewickelt ein Rechteck. Es ist so lang wie der Umfang u = 2 · π · r und so breit wie die Körperhöhe h_K. O = 2 · G + M.',
    ['r = 3 cm, h_K = 4 cm: u = 2 · 3,14 · 3 cm = 18,84 cm. M = 18,84 cm · 4 cm = 75,36 cm².', 'r = 4 cm, h_K = 6 cm: u = 2 · 3,14 · 4 cm = 25,12 cm. M = 25,12 cm · 6 cm = 150,72 cm².'],
    'Rechne zuerst den Umfang des Kreises aus. Nimm ihn dann mit der Körperhöhe mal.');
  S(O1, 'F', [
    () => { const r = wahl(RF), h = wahl(HF), u = q4(p3(2 * r));
      return luecken(Z('Das Bild zeigt das Netz eines Zylinders.', `Es ist r = ${r} cm und h_K = ${h} cm.`, MIT314, `Länge des Rechtecks: u = 2 · 3,14 · ${r} cm = {{u}} cm`, `Mantel: M = u · ${h} cm = {{M}} cm²`),
        { u: lk(L1(u), [[p3(r), RD], [2 * r, MD]]), M: lk(L1(q4(u * h)), [[q4(2 * r * h), MD], [q4(p3(r) * h), RD]]) }, hO1F,
        { bild: zylNetz(r, h, 'cm', { zeige: 'h' }), nachweis: [RG(`2 · 3,14 · ${r} = {{u}}`, `{{u}} · ${h} = {{M}}`), ZYL('u', { r }, 'u'), ZYL('M', { r, h }, 'M')] }); },
    () => { const r = wahl([2, 3, 4]), h = wahl([3, 4, 5]);
      return aw(Z('Das Bild zeigt das Netz eines Zylinders.', 'Wie lang ist das Rechteck in der Mitte?'),
        [opt('So lang wie der Umfang des Kreises.', true), opt('So lang wie der Durchmesser des Kreises.', false, MD), opt('So lang wie die Körperhöhe.', false, UF)], hO1F,
        { bild: zylNetz(r, h, 'cm', { zeige: '' }), nachweis: [FREI('Der Mantel wird einmal um den Kreis gelegt: Seine Länge ist der Umfang.')] }); },
    () => { const r = wahl(RF), h = wahl(HF), G = q4(p3(r * r)), M = q4(p3(2 * r * h));
      return luecken(Z('Berechne den Oberflächeninhalt des Zylinders.', MIT314, `Grundfläche: G = 3,14 · ${r} cm · ${r} cm = {{G}} cm²`, `Mantel: M = 2 · 3,14 · ${r} cm · ${h} cm = {{M}} cm²`, 'O = 2 · G + M = {{O}} cm²'),
        { G: lk(L1(G), [[p3(2 * r), RQ]]), M: lk(L1(M), [[p3(r * h), RD]]), O: lk(L1(q4(2 * G + M)), [[q4(G + M), EG], [q4(2 * G), SS]]) }, hO1F,
        { bild: zylBild(r, h), nachweis: [RG(`3,14 · ${r} · ${r} = {{G}}`, `2 · 3,14 · ${r} · ${h} = {{M}}`, '2 · {{G}} + {{M}} = {{O}}'), ZYL('O', { r, h }, 'O')] }); },
    () => { const r = wahl([2, 3]), h = wahl([3, 4, 5]);
      return bildkarten(Z('Welches Bild ist das Netz eines Zylinders?', 'Kreuze es an.'), [[zylNetz(r, h, 'cm', { zeige: '' }), true], [zylNetz(r, h, 'cm', { zeige: '', falsch: 'd' }), false, MD], [zylNetz(r, h, 'cm', { zeige: '', falsch: 'eins' }), false, EG]], hO1F,
        { nachweis: [FREI('Zwei Kreise und ein Rechteck, so lang wie der Umfang: Nur dieses Netz lässt sich zu einem Zylinder falten.')] }); },
    () => { const [ra, rb] = mische([1, 2, 5, 10]).slice(0, 2), h = wahl([2, 4, 5]);
      return tabelle(Z(`Zwei Zylinder sind beide h_K = ${h} cm hoch.`, 'Im Bild siehst du Zylinder A.', 'Ergänze die Tabelle.', MIT314), ['Zylinder', 'Radius', 'Umfang', 'Mantel'],
        [['A', `${ra} cm`, L('a'), L('b')], ['B', `${rb} cm`, L('c'), L('d')]],
        { a: lk(L1(p3(2 * ra)), [[p3(ra), RD]]), b: lk(L1(q4(p3(2 * ra) * h)), [[q4(2 * ra * h), MD]]), c: lk(L1(p3(2 * rb)), [[p3(rb), RD]]), d: lk(L1(q4(p3(2 * rb) * h)), [[q4(2 * rb * h), MD]]) }, hO1F,
        { bild: zylBild(ra, h), nachweis: [ZYL('u', { r: ra }, 'a'), ZYL('M', { r: ra, h }, 'b'), ZYL('u', { r: rb }, 'c'), ZYL('M', { r: rb, h }, 'd')] }); },
    () => { const r = wahl([5, 10]), h = wahl([10, 12, 15, 20]);
      return zl(Z(`Eine Dose hat den Radius ${r} cm und ist ${h} cm hoch.`, 'Das Etikett geht einmal ganz herum und ist so hoch wie die Dose.', 'Wie groß ist das Etikett?', MIT314), L1(q4(p3(2 * r * h))),
        [[q4(p3(2 * r * r) + p3(2 * r * h)), VO], [q4(p3(r * h)), RD], [q4(p3(r * r * h)), VO]], hO1F,
        { einheit: 'cm²', bild: zylBild(r, h), nachweis: [ZYL('M', { r, h })] }); },
  ]);
  const hO1G = H('G', 'M = u · h_K = 2 · π · r · h_K. O = 2 · G + M. Ist der Durchmesser gegeben, halbierst du ihn für den Radius.',
    ['d = 6 cm, h_K = 2 cm: r = 3 cm. G = 28,26 cm², M = 37,68 cm². O = 2 · 28,26 cm² + 37,68 cm² = 94,2 cm².', 'd = 8 cm, h_K = 1 cm: r = 4 cm. G = 50,24 cm², M = 25,12 cm². O = 125,6 cm².'],
    'Schreibe G, M und O in drei eigene Zeilen. Denk an beide Grundflächen.');
  S(O1, 'G', [
    () => { const d = wahl([4, 6, 8, 10, 20]), h = wahl([2.5, 1.5, 3, 4, 0.5]);
      return zl(Z('Im Bild steht der Durchmesser.', 'Berechne den Mantel des Zylinders.', MIT314), L1(q4(p3(d * h))), [[q4(p3(2 * d * h)), RD], [q4(d * h), MD], [q4(p3((d * d) / 4)), UF]], hO1G,
        { einheit: 'cm²', bild: zylBild(d / 2, h, 'cm', { zeige: 'dh' }), nachweis: [ZYL('M', { d, h })] }); },
    () => { const d = wahl([4, 6, 10, 20]), h = wahl([3, 5, 2.5, 10]), r = d / 2, G = q4(p3(r * r)), M = q4(p3(d * h));
      return luecken(Z(`Ein Zylinder hat den Durchmesser d = ${d} cm und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne den Oberflächeninhalt.', MIT314, 'r = {{r}} cm', 'G = {{G}} cm²', 'M = {{M}} cm²', 'O = {{O}} cm²'),
        { r: lk(L1(r), [[d, RD]]), G: lk(L1(G), [[p3(d * d), RD]]), M: lk(L1(M), [[q4(p3(2 * d * h)), RD]]), O: lk(L1(q4(2 * G + M)), [[q4(G + M), EG]]) }, hO1G,
        { nachweis: [RG(`${d} : 2 = {{r}}`, '3,14 · {{r}} · {{r}} = {{G}}', `3,14 · ${d} · ${n2t(h)} = {{M}}`, '2 · {{G}} + {{M}} = {{O}}'), ZYL('O', { d, h }, 'O')] }); },
    () => { const r = wahl([2, 3, 4, 5]), h = wahl([3, 4, 6]);
      return luecken(Z('Im Heft: Zeichne das Netz eines Zylinders.', `Es ist r = ${r} cm und h_K = ${h} cm.`, 'Das Rechteck ist so lang wie der Umfang.', MIT314, 'Kontrollwert: Das Rechteck ist {{u}} cm lang.'),
        { u: lk(L1(q4(p3(2 * r))), [[2 * r, MD], [L1(q4(p3(r))), RD]]) }, hO1G,
        { nachweis: [ZYL('u', { r }, 'u'), FREI('Das Netz zeichnet das Kind im Heft; geprüft wird die Länge des Rechtecks.')] }); },
    () => { const r = wahl([1, 2, 3, 5, 10]), h = wahl([2, 4, 5, 6]);
      return zl(Z(`Ein Zylinder hat den Radius r = ${r} cm und die Körperhöhe h_K = ${h} cm.`, 'Berechne den Oberflächeninhalt.', MIT314), L1(q4(p3(2 * r * r + 2 * r * h))),
        [[q4(p3(r * r + 2 * r * h)), EG], [q4(p3(2 * r * h)), SS], [q4(p3(8 * r * r + 4 * r * h)), RD]], hO1G, { einheit: 'cm²', bild: zylBild(r, h), nachweis: [ZYL('O', { r, h })] }); },
    () => { const r = wahl([2, 3, 5, 10]), h = wahl([4, 5, 6]), kk = kind(), G = q4(p3(r * r)), M = q4(p3(2 * r * h));
      return urteil(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, `${kk} rechnet: O = G + M = ${n2t(G)} cm² + ${n2t(M)} cm² = ${n2t(q4(G + M))} cm²`, 'Beurteile die Rechnung.'),
        q4(G + M), q4(2 * G + M), EG, [[q4(M), SS]], hO1G, { term: `2 · 3,14 · ${r}² + 2 · 3,14 · ${r} · ${h}` }, 'cm²'); },
    () => { const [r, h] = wahl([[2, 10], [4, 5], [5, 4], [10, 2]]), [r2, h2] = [h, r];
      return aw(Z(`Dose A hat r = ${r} cm und h_K = ${h} cm.`, `Dose B hat r = ${r2} cm und h_K = ${h2} cm.`, 'Vergleiche die Mäntel.'),
        [opt('Beide Mäntel sind gleich groß.', true), opt(`Der Mantel von ${r > r2 ? 'A' : 'B'} ist größer.`, false, UF), opt(`Der Mantel von ${r > r2 ? 'B' : 'A'} ist größer.`, false, MD)], hO1G,
        { bild: zylBild(r, h), nachweis: [RG(`2 · 3,14 · ${r} · ${h} = 2 · 3,14 · ${r2} · ${h2}`)] }); },
  ]);
  const hO1M = H('M', 'M = 2 · π · r · h_K, O = 2 · π · r² + 2 · π · r · h_K. Rechne alle Längen in dieselbe Einheit um.', 'Rechne G und M einzeln und runde erst das Endergebnis.');
  S(O1, 'M', [
    () => { const r = zz(15, 80) / 10, h = zz(20, 120) / 10;
      return zp(Z(`Ein Zylinder hat den Radius r = ${n2t(r)} cm und die Körperhöhe h_K = ${n2t(h)} cm.`, 'Berechne den Oberflächeninhalt.', RUNDE), (p) => zO(p, r, h), [[(p) => p * r * r + zM(p, r, h), EG], [(p) => zM(p, r, h), SS], [(p) => zV(p, r, h), VO]], hO1M,
        { einheit: 'cm²', nachweis: [ZYL('O', { r, h })] }); },
    () => { const d = wahl([8, 10, 12, 15, 20]), l = wahl([1.5, 2, 2.5, 3, 4]);
      return zp(Z(`Ein Rohr hat außen den Durchmesser ${d} cm und ist ${n2t(l)} m lang.`, 'Es wird außen gestrichen. Wie groß ist die Fläche in Quadratmetern?', RUNDE), (p) => (p * d * l) / 100, [[(p) => p * d * l, EV], [(p) => (2 * p * d * l) / 100, RD]], hO1M,
        { einheit: 'm²', nachweis: [ZYL('M', { d: d / 100, h: l })] }); },
    () => { const r = wahl([2, 2.5, 3, 3.5, 4]), h = wahl([5, 6, 7, 8]);
      return lueckenT(Z('Im Heft: Zeichne das Netz eines Zylinders.', `Es ist r = ${n2t(r)} cm und h_K = ${h} cm.`, 'Berechne zuerst, wie lang das Rechteck sein muss.', RUNDE, 'Kontrollwert: Das Rechteck ist {{u}} cm lang.'),
        { u: lr(2 * PI * r, [[2 * r, MD], [PI * r, RD]]) }, hO1M,
        { nachweis: [ZYL('u', { r }, 'u')] }); },
    () => { const r = zz(12, 60) / 10, h = zz(30, 90) / 10;
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne den Mantel.', RUNDE), (p) => zM(p, r, h), [[(p) => p * r * h, RD], [(p) => zO(p, r, h), VO]], hO1M, { einheit: 'cm²', nachweis: [ZYL('M', { r, h })] }); },
    () => { const d = wahl([1.2, 1.4, 1.5, 1.6]), h = wahl([2.5, 3, 3.5]);
      return zp(Z(`Eine Litfaßsäule hat den Durchmesser ${n2t(d)} m.`, `Die Werbefläche ist ${n2t(h)} m hoch und geht einmal ganz herum.`, 'Wie groß ist die Werbefläche?', RUNDE), (p) => p * d * h, [[(p) => 2 * p * d * h, RD], [(p) => p * d * h + (p * d * d) / 2, SF]], hO1M,
        { einheit: 'm²', bild: zylBild(d / 2, h, 'm', { zeige: 'dh' }), nachweis: [ZYL('M', { d, h })] }); },
    () => { const d = wahl([30, 40, 50, 60]), h = wahl([60, 70, 80, 90]);
      return zp(Z(`Eine Regentonne ist oben offen. Sie hat den Durchmesser ${d} cm und ist ${h} cm hoch.`, 'Wie viel Blech braucht man für die Tonne in Quadratzentimetern?', RUNDE), (p) => (p * d * d) / 4 + p * d * h, [[(p) => (p * d * d) / 2 + p * d * h, SF], [(p) => p * d * h, SS], [(p) => p * d * d + p * d * h, RD]], hO1M,
        { einheit: 'cm²', bild: zylBild(d / 2, h, 'cm', { zeige: 'dh' }), nachweis: [WERT(`π · ${d / 2}² + π · ${d} · ${h}`)] }); },
  ]);
  const hO1E = H('E', 'O = 2 · π · r² + 2 · π · r · h_K = 2 · π · r · (r + h_K). Bei Flächeneinheiten ist die Umrechnungszahl 100.');
  S(O1, 'E', [
    () => { const r = zz(25, 90) / 10, h = zz(10, 60) / 10;
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne den Oberflächeninhalt.', RUNDE), (p) => zO(p, r, h), [[(p) => p * r * r + zM(p, r, h), EG], [(p) => zO(p, 2 * r, h), RD]], hO1E, { einheit: 'cm²', nachweis: [ZYL('O', { r, h })] }); },
    () => { const liste = mische([['O = 2 · π · r · (r + h_K)', true], ['O = π · d · (r + h_K)', true], ['O = 2 · π · r² · h_K', false, RQ], ['O = π · r² + 2 · π · r · h_K', false, EG], ['O = π · d · h_K', false, SS]]).slice(0, 4);
      if (liste.filter(([, ok]) => ok).length === 0) return null;
      return aussagen(Z('Welche Formeln ergeben den Oberflächeninhalt eines Zylinders?', AUFTRAG_AUSSAGEN(liste)), liste, hO1E,
        { nachweis: [FREI('Ausklammern: 2 · π · r² + 2 · π · r · h_K = 2 · π · r · (r + h_K), und π · d = 2 · π · r.')] }); },
    () => { const r = wahl([2, 3, 4, 5, 6]);
      return wahl1(Z(`Ein Zylinder ist so hoch wie sein Radius: h_K = r = ${r} cm.`, 'Gib den Oberflächeninhalt genau als Vielfaches von π an.'), `${4 * r * r}π cm²`, [[`${3 * r * r}π cm²`, EG], [`${2 * r * r}π cm²`, SS], [`${2 * r * r * r}π cm²`, VO]], hO1E,
        { nachweis: [WERT(`2 · π · ${r}² + 2 · π · ${r} · ${r}`), RG(`2 · ${r}² + 2 · ${r} · ${r} = ${4 * r * r}`)] }); },
    () => { const liste = mische([['Wird nur die Körperhöhe verdoppelt, verdoppelt sich der Mantel.', true], ['Wird nur die Körperhöhe verdoppelt, verdoppelt sich der Oberflächeninhalt.', false, SS],
      ['Wird der Radius verdoppelt, wird die Grundfläche viermal so groß.', true], ['Wird der Radius verdoppelt, verdoppelt sich die Grundfläche.', false, RQ], ['Der Mantel ist immer größer als eine Grundfläche.', false, UF]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hO1E, { nachweis: [FREI('M = 2 · π · r · h_K wächst wie h_K; G = π · r² wächst mit r²; bei r = 10 cm und h_K = 1 cm ist M kleiner als G.')] }); },
    () => { const r = wahl([15, 20, 25, 30]), h = wahl([1.2, 1.5, 1.8, 2]);
      return zp(Z(`Ein Zylinder hat den Radius ${r} cm und ist ${n2t(h)} m hoch.`, 'Berechne den Oberflächeninhalt in Quadratmetern.', RUNDE), (p) => zO(p, r / 100, h), [[(p) => zO(p, r, h * 100), EV], [(p) => zO(p, r / 10, h), EV], [(p) => p * (r / 100) ** 2 + zM(p, r / 100, h), EG]], hO1E,
        { einheit: 'm²', nachweis: [ZYL('O', { r: r / 100, h })] }); },
    () => { const d = wahl([7.5, 8, 8.5, 10]), h = wahl([10, 11, 12]), n = wahl([500, 1000, 2000]);
      return zp(Z(`Eine Konservendose hat d = ${n2t(d)} cm und h_K = ${h} cm.`, `Wie viel Blech braucht man für ${n} Dosen in Quadratmetern?`, RUNDE), (p) => (n * zO(p, d / 2, h)) / 10000, [[(p) => (n * zO(p, d / 2, h)) / 100, EV], [(p) => (n * zO(p, d, h)) / 10000, RD], [(p) => zO(p, d / 2, h), SS]], hO1E,
        { einheit: 'm²', nachweis: [ZYL('O', { d, h }, null, { mal: n / 10000 })] }); },
  ]);

  // ================= O2: rückwärts aus Mantel oder Oberflächeninhalt =================
  const hO2F = H('F', 'Der Mantel ist Umfang mal Körperhöhe. Rückwärts: h_K = M : u.',
    ['u = 12,56 cm, M = 50,24 cm²: h_K = 50,24 cm² : 12,56 cm = 4 cm.', 'u = 18,84 cm, M = 37,68 cm²: h_K = 37,68 cm² : 18,84 cm = 2 cm.'], 'Teile den Mantel durch den Umfang.');
  S(O2, 'F', [
    () => { const r = wahl(RF), h = wahl(HF), u = q4(p3(2 * r)), M = q4(u * h);
      return luecken(Z(`Der Mantel eines Zylinders ist M = ${n2t(M)} cm² groß.`, `Der Umfang ist u = ${n2t(u)} cm.`, 'Berechne die Körperhöhe.', `h_K = ${n2t(M)} cm² : ${n2t(u)} cm = {{h}} cm`),
        { h: lk(h, [[q4(M - u), UF], [2 * h, RD]]) }, hO2F, { bild: zylNetz(r, h, 'cm', { zeige: 'u', laenge: u, frage: null }), nachweis: [RG(`${n2t(M)} : ${n2t(u)} = {{h}}`), ZYL('h-aus-M', { r, M }, 'h')] }); },
    () => { const r = wahl(RF), h = wahl(HF), u = q4(p3(2 * r));
      return luecken(Z('Im Bild siehst du das Netz eines Zylinders.', `Das Rechteck ist ${n2t(u)} cm lang.`, 'Wie lang ist der Durchmesser der Kreise?', MIT314, `d = ${n2t(u)} cm : 3,14 = {{d}} cm`, 'r = {{r}} cm'),
        { d: lk(2 * r, [[r, RD], [u, PV]]), r: lk(r, [[2 * r, RD]]) }, hO2F, { bild: zylNetz(r, h, 'cm', { zeige: 'u', laenge: u }), nachweis: [RG(`${n2t(u)} : 3,14 = {{d}}`, '{{d}} : 2 = {{r}}'), ZYL('r-aus-u', { u }, 'r')] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 3, 4]), G = q4(p3(r * r)), M = q4(p3(2 * r * h)), O = q4(2 * G + M);
      return luecken(Z(`Ein Zylinder hat den Oberflächeninhalt O = ${n2t(O)} cm².`, `Eine Grundfläche ist G = ${n2t(G)} cm² groß.`, 'Berechne den Mantel.', `M = ${n2t(O)} cm² − 2 · ${n2t(G)} cm² = {{M}} cm²`),
        { M: lk(L1(M), [[q4(O - G), EG]]) }, hO2F, { bild: zylBild(r, h, 'cm', { zeige: '' }), nachweis: [RG(`${n2t(O)} − 2 · ${n2t(G)} = {{M}}`)] }); },
    () => { const r = wahl(RF), h = wahl(HF), u = q4(p3(2 * r)), M = q4(u * h);
      return zl(Z(`Ein Zylinder hat den Umfang u = ${n2t(u)} cm und den Mantel M = ${n2t(M)} cm².`, 'Wie hoch ist der Zylinder?'), h, [[q4(M - u), UF], [2 * h, RD]], hO2F,
        { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'h', frage: 'h' }), nachweis: [ZYL('h-aus-M', { r, M })] }); },
    () => { const r = wahl([5, 10]), h = wahl([4, 8, 10, 12]), u = q4(p3(2 * r)), M = q4(u * h);
      return luecken(Z(`Ein Etikett ist ${n2t(M)} cm² groß und geht genau einmal um eine Dose.`, `Die Dose hat den Radius ${r} cm.`, 'Wie hoch ist das Etikett?', MIT314, `u = {{u}} cm`, `h_K = {{h}} cm`),
        { u: lk(L1(u), [[p3(r), RD]]), h: lk(h, [[2 * h, RD]]) }, hO2F, { bild: zylBild(r, h, 'cm', { zeige: 'r' }), nachweis: [RG(`2 · 3,14 · ${r} = {{u}}`, `${n2t(M)} : {{u}} = {{h}}`), ZYL('h-aus-M', { r, M }, 'h')] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 4, 5]), u = q4(p3(2 * r)), M = q4(u * h);
      return aw(Z(`Der Mantel ist M = ${n2t(M)} cm² groß.`, `Der Umfang ist u = ${n2t(u)} cm.`, 'Welche Rechnung ergibt die Körperhöhe?'), [opt(`${n2t(M)} : ${n2t(u)}`, true), opt(`${n2t(M)} − ${n2t(u)}`, false, UF), opt(`${n2t(M)} · ${n2t(u)}`, false, UF)], hO2F,
        { bild: zylNetz(r, h, 'cm', { zeige: 'u', laenge: u }), nachweis: [ZYL('h-aus-M', { r, M })] }); },
  ]);
  const hO2G = H('G', 'Rückwärts: h_K = M : u. Für den Mantel ziehst du vom Oberflächeninhalt beide Grundflächen ab: M = O − 2 · G.',
    ['O = 125,6 cm², G = 12,56 cm²: M = 125,6 cm² − 25,12 cm² = 100,48 cm².', 'u = 31,4 cm, M = 94,2 cm²: h_K = 94,2 cm² : 31,4 cm = 3 cm.'], 'Schreibe zuerst auf, was gegeben ist: u, M, G oder O. Rechne dann Schritt für Schritt.');
  S(O2, 'G', [
    () => { const d = wahl([2, 4, 10, 20]), h = wahl([1.5, 2.5, 3, 6]), u = q4(p3(d)), M = q4(u * h);
      return zl(Z(`Ein Zylinder hat den Durchmesser ${d} cm und den Mantel ${n2t(M)} cm².`, 'Berechne die Körperhöhe.', MIT314), L1(h), [[q4(M / p3(d / 2)), RD], [q4(M - u), UF]], hO2G,
        { einheit: 'cm', bild: zylBild(d / 2, h, 'cm', { zeige: 'dh', frage: 'h' }), nachweis: [ZYL('h-aus-M', { d, M })] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 3, 5]), G = q4(p3(r * r)), M = q4(p3(2 * r * h)), O = q4(2 * G + M), u = q4(p3(2 * r));
      return luecken(Z(`Ein Zylinder hat r = ${r} cm und den Oberflächeninhalt O = ${n2t(O)} cm².`, 'Berechne die Körperhöhe.', MIT314, 'G = {{G}} cm²', 'M = O − 2 · G = {{M}} cm²', 'u = {{u}} cm', 'h_K = M : u = {{h}} cm'),
        { G: lk(L1(G), [[p3(2 * r), RQ]]), M: lk(L1(M), [[q4(O - G), EG]]), u: lk(L1(u), [[p3(r), RD]]), h: lk(h, [[q4((O - G) / u), EG]]) }, hO2G,
        { bild: zylBild(r, h, 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [RG(`3,14 · ${r} · ${r} = {{G}}`, `${n2t(O)} − 2 · {{G}} = {{M}}`, `2 · 3,14 · ${r} = {{u}}`, '{{M}} : {{u}} = {{h}}'), ZYL('h-aus-O', { r, O }, 'h')] }); },
    () => { const d = wahl([10, 20, 30, 40]), u = q4(p3(d));
      return zl(Z(`Ein Baumstamm hat den Umfang ${n2t(u)} cm.`, 'Wie dick ist er?', 'Gib den Durchmesser an.', MIT314), d, [[d / 2, RD], [q4(u / 6.28) * 4, RD]], hO2G,
        { einheit: 'cm', nachweis: [ZYL('d-aus-u', { u })] }); },
    () => { const r = wahl([2, 5, 10]), h = wahl([3, 4, 6]), M = q4(p3(2 * r * h));
      return luecken(Z(`Ein Zylinder hat r = ${r} cm und den Mantel M = ${n2t(M)} cm².`, 'Berechne die Körperhöhe.', MIT314, 'u = {{u}} cm', 'h_K = {{h}} cm'),
        { u: lk(L1(q4(p3(2 * r))), [[p3(r), RD]]), h: lk(h, [[2 * h, RD]]) }, hO2G, { bild: zylBild(r, h, 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [RG(`2 · 3,14 · ${r} = {{u}}`, `${n2t(M)} : {{u}} = {{h}}`), ZYL('h-aus-M', { r, M }, 'h')] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 4, 5]), G = q4(p3(r * r)), O = q4(2 * G + p3(2 * r * h)), kk = kind();
      return urteil(Z(`Ein Zylinder hat O = ${n2t(O)} cm² und G = ${n2t(G)} cm².`, `${kk} rechnet für den Mantel: M = ${n2t(O)} cm² − ${n2t(G)} cm² = ${n2t(q4(O - G))} cm²`, 'Beurteile die Rechnung.'),
        q4(O - G), q4(O - 2 * G), EG, [[q4(O + G), UF]], hO2G, { term: `${n2t(O)} − 2 · ${n2t(G)}` }, 'cm²'); },
    () => { const r = wahl([2, 5, 10]), h = wahl([10, 20, 25]), M = q4(p3(2 * r * h)), n = wahl([4, 5, 8]), M2 = q4(M * n);
      return aw(Z(`Ein Etikett mit ${n2t(M)} cm² passt genau um eine Dose.`, `Eine Rolle Etikettenpapier hat ${n2t(M2)} cm².`, 'Für wie viele Dosen reicht die Rolle?'),
        [opt(`Für ${n} Dosen.`, true), opt(`Für ${2 * n} Dosen.`, false, RD), opt(`Für ${n + 1} Dosen.`, false, SS)], hO2G, { nachweis: [RG(`${n2t(M2)} : ${n2t(M)} = ${n}`)] }); },
  ]);
  const hO2M = H('M', 'h_K = M : (2 · π · r). Aus dem Umfang: r = u : (2 · π). Aus dem Oberflächeninhalt zuerst M = O − 2 · G.', 'Stelle die Formel nach der gesuchten Größe um, bevor du Zahlen einsetzt.');
  S(O2, 'M', [
    () => { const r = zz(15, 60) / 10, M = zz(80, 400);
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und den Mantel M = ${M} cm².`, 'Berechne die Körperhöhe.', RUNDE), (p) => M / (2 * p * r), [[(p) => M / (p * r), RD], [(p) => M / (p * r * r), UF]], hO2M, { einheit: 'cm', nachweis: [ZYL('h-aus-M', { r, M })] }); },
    () => { const u = zz(30, 120);
      return zp(Z(`Ein Zylinder hat den Umfang u = ${u} cm.`, 'Berechne den Radius.', RUNDE), (p) => u / (2 * p), [[(p) => u / p, RD], [(p) => u / 2, PV]], hO2M, { einheit: 'cm', nachweis: [ZYL('r-aus-u', { u })] }); },
    () => { const r = wahl([3, 4, 5, 6]), O = zz(Math.round(2 * PI * r * r + 40), Math.round(2 * PI * r * r + 200));
      return zp(Z(`Ein Zylinder hat r = ${r} cm und O = ${O} cm².`, 'Berechne die Körperhöhe.', ENDE), (p) => (O - 2 * p * r * r) / (2 * p * r), [[(p) => (O - p * r * r) / (2 * p * r), EG], [(p) => O / (2 * p * r), SS]], hO2M,
        { einheit: 'cm', nachweis: [ZYL('h-aus-O', { r, O })] }); },
    () => { const d = wahl([1.2, 1.5, 1.8]), M = wahl([9, 10, 12, 14]);
      return zp(Z(`Eine Litfaßsäule hat den Durchmesser ${n2t(d)} m.`, `Ein Plakat mit ${M} m² soll genau einmal herum reichen.`, 'Wie hoch muss es sein?', RUNDE), (p) => M / (p * d), [[(p) => M / (2 * p * d), RD], [(p) => M / d, PV]], hO2M,
        { einheit: 'm', nachweis: [ZYL('h-aus-M', { d, M })] }); },
    () => { const u = wahl([88, 94, 110, 126, 150]), h = wahl([20, 25, 30]);
      return lueckenP(Z(`Ein Baumstamm hat den Umfang ${u} cm und ist ${h} cm hoch abgesägt.`, 'Berechne Radius und Grundfläche.', ENDE, 'r ≈ {{r}} cm', 'G ≈ {{G}} cm²'),
        { r: LP((p) => u / (2 * p), [[(p) => u / p, RD]]), G: LP((p) => (u * u) / (4 * p), [[(p) => (u * u) / p, RD], [(p) => u / 2, RQ]]) }, hO2M,
        { nachweis: [ZYL('r-aus-u', { u }, 'r'), ZYL('G-aus-u', { u }, 'G')] }); },
    () => { const r = zz(20, 50) / 10, h = zz(30, 80) / 10, kk = kind(), M = r1(zM(PI, r, h)), falsch = r1(M / (PI * r));
      return TR(urteil(Z(`Ein Zylinder hat r = ${n2t(r)} cm und M = ${n2t(M)} cm².`, `${kk} rechnet: h_K = ${n2t(M)} : (π · ${n2t(r)}) ≈ ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'),
        falsch, r1(M / (2 * PI * r)), RD, [[r1(M / (PI * r * r)), UF]], hO2M, { term: `${n2t(M)} : (2 · π · ${n2t(r)})` }, 'cm')); },
  ]);
  const hO2E = H('E', 'M = 2 · π · r · h_K und O = 2 · π · r · (r + h_K). Stelle nach der gesuchten Größe um, bevor du Zahlen einsetzt.');
  S(O2, 'E', [
    () => { const r = zz(20, 60) / 10, M = zz(100, 500);
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und M = ${M} cm².`, 'Berechne den Oberflächeninhalt.', ENDE), (p) => M + 2 * p * r * r, [[(p) => M + p * r * r, EG], [(p) => M, SS]], hO2E, { einheit: 'cm²', nachweis: [WERT(`${M} + 2 · π · ${n2t(r)}²`)] }); },
    () => { const r = wahl([2, 3, 4, 5]), h = wahl([3, 5, 6, 7]);
      return wahl1(Z(`Der Mantel eines Zylinders ist M = ${2 * r * h}π cm², der Radius r = ${r} cm.`, 'Wie hoch ist der Zylinder?'), `${h} cm`, [[`${2 * h} cm`, RD], [`${2 * r * h - r} cm`, UF], [`${2 * h}π cm`, PV]], hO2E,
        { nachweis: [RG(`2 · π · ${r} · ${h} = ${2 * r * h} · π`)] }); },
    () => { const d = wahl([8, 10, 12]), h = wahl([15, 20, 25]), A = zz(2000, 6000);
      return zp(Z(`Für eine Dose (d = ${d} cm, h_K = ${h} cm) wird ein Bogen Blech mit ${A} cm² geschnitten.`, 'Wie viel Blech bleibt übrig, wenn eine Dose mit Deckel und Boden daraus wird?', RUNDE), (p) => A - zO(p, d / 2, h), [[(p) => A - zM(p, d / 2, h), SS], [(p) => A - p * (d / 2) ** 2 - zM(p, d / 2, h), EG]], hO2E,
        { einheit: 'cm²', nachweis: [WERT(`${A} − (2 · π · ${n2t(d / 2)}² + π · ${d} · ${h})`)] }); },
    () => { const liste = mische([['Aus M und r bekommt man h_K mit h_K = M : (2 · π · r).', true], ['Aus O und r bekommt man h_K mit h_K = O : (2 · π · r).', false, SS], ['Aus dem Umfang bekommt man den Durchmesser mit d = u : π.', true],
      ['Aus dem Umfang bekommt man den Radius mit r = u : π.', false, RD], ['Bei gleichem Mantel ist ein doppelt so hoher Zylinder halb so dick.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hO2E, { nachweis: [FREI('M = 2 · π · r · h_K = u · h_K; bei festem M halbiert sich r, wenn h_K sich verdoppelt.')] }); },
    () => { const u = zz(40, 90), M = zz(300, 900);
      return lueckenP(Z(`Eine Röhre hat den Umfang ${u} cm und den Mantel ${M} cm².`, 'Berechne Länge und Radius.', ENDE, 'h_K ≈ {{h}} cm', 'r ≈ {{r}} cm'), { h: LP(() => M / u, [[() => M / u / 2, RD]]), r: LP((p) => u / (2 * p), [[(p) => u / p, RD]]) }, hO2E,
        { nachweis: [WERT(`${M} : ${u}`, 'h'), ZYL('r-aus-u', { u }, 'r')] }); },
    () => { const r = zz(30, 60) / 10, O = zz(300, 700);
      return zp(Z(`Ein Zylinder soll den Radius ${n2t(r)} cm und den Oberflächeninhalt ${O} cm² haben.`, 'Stelle O = 2 · π · r² + 2 · π · r · h_K nach h_K um und berechne h_K.', ENDE), (p) => (O - 2 * p * r * r) / (2 * p * r), [[(p) => (O - p * r * r) / (2 * p * r), EG], [(p) => O / (2 * p * r) - r / 2, SS]], hO2E,
        { einheit: 'cm', nachweis: [ZYL('h-aus-O', { r, O })] }); },
  ]);

  // ================= V1: Volumen =================
  const hV1F = H('F', 'Das Volumen ist Grundfläche mal Körperhöhe: V = G · h_K. Die Grundfläche ist ein Kreis: G = π · r · r.',
    ['r = 3 cm, h_K = 2 cm: G = 3,14 · 9 cm² = 28,26 cm². V = 28,26 cm² · 2 cm = 56,52 cm³.', 'r = 4 cm, h_K = 3 cm: G = 3,14 · 16 cm² = 50,24 cm². V = 50,24 cm² · 3 cm = 150,72 cm³.'],
    'Rechne zuerst die Grundfläche aus. Nimm sie dann mit der Körperhöhe mal.');
  S(V1, 'F', [
    () => { const r = wahl(RF), h = wahl(HF), G = q4(p3(r * r));
      return luecken(Z('Berechne das Volumen des Zylinders.', MIT314, `G = 3,14 · ${r} cm · ${r} cm = {{G}} cm²`, `V = G · ${h} cm = {{V}} cm³`), { G: lk(L1(G), [[p3(2 * r), RQ], [r * r, PV]]), V: lk(L1(q4(G * h)), [[q4(p3(2 * r) * h), RQ]]) }, hV1F,
        { bild: zylBild(r, h), nachweis: [RG(`3,14 · ${r} · ${r} = {{G}}`, `{{G}} · ${h} = {{V}}`), ZYL('V', { r, h }, 'V')] }); },
    () => { const d = wahl([2, 4, 10, 20]), h = wahl(HF), r = d / 2, G = q4(p3(r * r));
      return luecken(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen.', MIT314, 'r = {{r}} cm', 'G = {{G}} cm²', 'V = {{V}} cm³'), { r: lk(r, [[d, RD]]), G: lk(L1(G), [[p3(d * d), RD]]), V: lk(L1(q4(G * h)), [[q4(p3(d * d) * h), RD]]) }, hV1F,
        { bild: zylBild(r, h, 'cm', { zeige: 'dh' }), nachweis: [RG(`${d} : 2 = {{r}}`, '3,14 · {{r}} · {{r}} = {{G}}', `{{G}} · ${h} = {{V}}`), ZYL('V', { d, h }, 'V')] }); },
    () => { const r = wahl([2, 3, 5]), h = wahl([4, 6, 10]);
      return aw(Z('Welche Rechnung ergibt das Volumen des Zylinders?'), [opt(`3,14 · ${r} cm · ${r} cm · ${h} cm`, true), opt(`2 · 3,14 · ${r} cm · ${h} cm`, false, RQ), opt(`3,14 · ${2 * r} cm · ${2 * r} cm · ${h} cm`, false, RD)], hV1F,
        { bild: zylBild(r, h), nachweis: [ZYL('V', { r, h })] }); },
    () => { const r = wahl(RF), h = wahl(HF);
      return zl(Z('Berechne das Volumen des Zylinders.', MIT314), L1(q4(p3(r * r * h))), [[q4(p3(2 * r * h)), RQ], [q4(p3(4 * r * r * h)), RD], [r * r * h, PV]], hV1F,
        { einheit: 'cm³', bild: zylBild(r, h), nachweis: [ZYL('V', { r, h })] }); },
    () => { const [ra, rb] = mische([1, 2, 5, 10]).slice(0, 2), h = wahl([2, 3, 5]);
      return tabelle(Z(`Beide Zylinder sind h_K = ${h} cm hoch.`, 'Im Bild siehst du Zylinder A.', 'Ergänze die Tabelle.', MIT314), ['Zylinder', 'Radius', 'Grundfläche', 'Volumen'], [['A', `${ra} cm`, L('a'), L('b')], ['B', `${rb} cm`, L('c'), L('d')]],
        { a: lk(L1(q4(p3(ra * ra))), [[p3(2 * ra), RQ]]), b: lk(L1(q4(p3(ra * ra * h))), [[q4(p3(2 * ra * h)), RQ]]), c: lk(L1(q4(p3(rb * rb))), [[p3(2 * rb), RQ]]), d: lk(L1(q4(p3(rb * rb * h))), [[q4(p3(2 * rb * h)), RQ]]) }, hV1F,
        { bild: zylBild(ra, h), nachweis: [ZYL('G', { r: ra }, 'a'), ZYL('V', { r: ra, h }, 'b'), ZYL('G', { r: rb }, 'c'), ZYL('V', { r: rb, h }, 'd')] }); },
    () => { const r = wahl([1, 2]), h = wahl([2, 3, 4]), was = wahl(['Eine Regentonne', 'Ein Wasserturm-Tank', 'Ein Brunnen']);
      return zl(Z(`${was} ist ein Zylinder mit r = ${r} m und h_K = ${h} m.`, 'Wie viel Wasser passt hinein?', MIT314), L1(q4(p3(r * r * h))), [[q4(p3(2 * r * h)), RQ], [q4(p3(2 * r * r + 2 * r * h)), VO]], hV1F,
        { einheit: 'm³', bild: zylBild(r, h, 'm'), nachweis: [ZYL('V', { r, h })] }); },
  ]);
  const hV1G = H('G', 'V = π · r² · h_K. Ist der Durchmesser gegeben, halbierst du ihn zuerst.',
    ['d = 6 cm, h_K = 10 cm: r = 3 cm, G = 28,26 cm², V = 282,6 cm³.', 'd = 8 cm, h_K = 2,5 cm: r = 4 cm, G = 50,24 cm², V = 125,6 cm³.'], 'Suche den Radius, rechne die Grundfläche und nimm sie mit der Körperhöhe mal.');
  S(V1, 'G', [
    () => { const d = wahl([2, 4, 6, 10, 20]), h = wahl([1.5, 2.5, 3, 4, 10]);
      return zl(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen.', MIT314), L1(q4(p3((d * d) / 4) * h)), [[q4(p3(d * d) * h), RD], [q4(p3(d) * h), RQ]], hV1G,
        { einheit: 'cm³', bild: zylBild(d / 2, h, 'cm', { zeige: 'dh' }), nachweis: [ZYL('V', { d, h })] }); },
    () => { const r = wahl([2, 3, 4, 6, 10]), h = wahl([1.5, 2.5, 4]), G = q4(p3(r * r));
      return luecken(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', MIT314, 'G = {{G}} cm²', 'V = {{V}} cm³'), { G: lk(L1(G), [[p3(2 * r), RQ]]), V: lk(L1(q4(G * h)), [[q4(p3(2 * r) * h), RQ]]) }, hV1G,
        { bild: zylBild(r, h), nachweis: [RG(`3,14 · ${n2t(r)} · ${n2t(r)} = {{G}}`, `{{G}} · ${n2t(h)} = {{V}}`), ZYL('V', { r, h }, 'V')] }); },
    () => { const p = mische([['r = 1 cm, h_K = 10 cm', 31.4], ['r = 2 cm, h_K = 5 cm', 62.8], ['r = 10 cm, h_K = 1 cm', 314], ['d = 2 cm, h_K = 5 cm', 15.7], ['r = 5 cm, h_K = 2 cm', 157]]).slice(0, 4);
      return zuordnen(Z('Ordne jedem Zylinder sein Volumen zu.', MIT314), p.map(([l, v]) => [l, `V = ${n2t(v)} cm³`]), hV1G, { nachweis: [PAARE] }); },
    () => { const r = wahl([1, 2, 3, 5]), h = wahl([2, 4, 5, 6]);
      return zl(Z(`Ein Zylinder hat r = ${r} cm und h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', MIT314), L1(q4(p3(r * r * h))), [[q4(p3(2 * r * h)), RQ], [q4(p3(4 * r * r * h)), RD]], hV1G, { einheit: 'cm³', bild: zylBild(r, h), nachweis: [ZYL('V', { r, h })] }); },
    () => { const r = wahl([2, 3, 5]), h = wahl([4, 6, 10]), kk = kind();
      return urteil(Z(`Ein Zylinder hat r = ${r} cm und h_K = ${n2t(h)} cm.`, `${kk} rechnet: V = 2 · 3,14 · ${r} cm · ${h} cm = ${n2t(q4(p3(2 * r * h)))} cm³`, 'Beurteile die Rechnung.'),
        q4(p3(2 * r * h)), q4(p3(r * r * h)), RQ, [[q4(p3(4 * r * r * h)), RD]], hV1G, { term: `3,14 · ${r}² · ${h}` }, 'cm³'); },
    () => { const k = wahl([2, 3]), wort = k === 2 ? 'doppelt' : 'dreimal';
      return aw(Z(`Zylinder B hat einen ${wort} so großen Radius wie Zylinder A.`, 'Beide sind gleich hoch.', 'Vergleiche die Volumen.'),
        [opt(`B hat das ${k * k}-fache Volumen.`, true), opt(`B hat das ${k}-fache Volumen.`, false, RQ), opt(`B hat das ${k * k * k}-fache Volumen.`, false, VO)], hV1G,
        { nachweis: [RG(`3,14 · (${k} · 2)² · 5 = ${k * k} · 3,14 · 2² · 5`), FREI('V = π · r² · h_K: Der Faktor am Radius wird quadriert.')] }); },
  ]);
  const hV1M = H('M', 'V = π · r² · h_K. Rechne alle Längen in dieselbe Einheit um. Tippe r², dann mal π und mal h_K.', 'Rechne zuerst die Grundfläche und runde erst das Endergebnis.');
  S(V1, 'M', [
    () => { const r = zz(12, 80) / 10, h = zz(20, 150) / 10;
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', RUNDE), (p) => zV(p, r, h), [[(p) => zM(p, r, h), RQ], [(p) => zV(p, 2 * r, h), RD]], hV1M, { einheit: 'cm³', nachweis: [ZYL('V', { r, h })] }); },
    () => { const d = zz(15, 90) / 5, h = zz(4, 30);
      return zp(Z('Im Bild steht der Durchmesser.', 'Berechne das Volumen.', RUNDE), (p) => zV(p, d / 2, h), [[(p) => zV(p, d, h), RD], [(p) => p * d * h, RQ]], hV1M, { einheit: 'cm³', bild: zylBild(d / 2, h, 'cm', { zeige: 'dh' }), nachweis: [ZYL('V', { d, h })] }); },
    () => { const d = wahl([2, 2.5, 3, 4]), l = wahl([3, 4, 5, 6, 8]);
      return zp(Z(`Ein Wasserrohr hat innen den Durchmesser ${n2t(d)} cm und ist ${l} m lang.`, 'Wie viel Wasser ist darin in Kubikzentimetern?', RUNDE), (p) => zV(p, d / 2, l * 100), [[(p) => zV(p, d / 2, l), EV], [(p) => zV(p, d, l * 100), RD]], hV1M,
        { einheit: 'cm³', nachweis: [ZYL('V', { d, h: l * 100 })] }); },
    () => { const r = zz(15, 50) / 10, h = zz(5, 20);
      return lueckenP(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne Grundfläche und Volumen.', ENDE, 'G ≈ {{G}} cm²', 'V ≈ {{V}} cm³'), { G: LP((p) => zG(p, r), [[(p) => zU(p, r), RQ]]), V: LP((p) => zV(p, r, h), [[(p) => zM(p, r, h), RQ]]) }, hV1M,
        { nachweis: [ZYL('G', { r }, 'G'), ZYL('V', { r, h }, 'V')] }); },
    () => { const d = wahl([1.6, 1.8, 2, 2.4]), h = wahl([1.2, 1.5, 1.8]);
      return zp(Z(`Ein Rundballen Heu hat den Durchmesser ${n2t(d)} m und ist ${n2t(h)} m breit.`, 'Berechne sein Volumen.', RUNDE), (p) => zV(p, d / 2, h), [[(p) => zV(p, d, h), RD], [(p) => zO(p, d / 2, h), VO]], hV1M,
        { einheit: 'm³', bild: zylBild(d / 2, h, 'm', { zeige: 'dh' }), nachweis: [ZYL('V', { d, h })] }); },
    () => { const r1_ = wahl([3, 4]), h1 = wahl([8, 12]), r2 = 2 * r1_, h2 = h1 / 4, kk = kind();
      return aw(Z(`Glas A: r = ${r1_} cm, h_K = ${h1} cm. Glas B: r = ${r2} cm, h_K = ${h2} cm.`, `${kk} sagt: „Glas A ist höher, also passt mehr hinein.“`, 'Beurteile die Aussage.'),
        [opt('Falsch. In beide Gläser passt gleich viel.', true), opt(`Richtig. Glas A ist ${h1 - h2} cm höher.`, false, VO), opt('Falsch. In Glas B passt doppelt so viel.', false, RQ)], hV1M,
        { nachweis: [RG(`π · ${r1_}² · ${h1} = π · ${r2}² · ${n2t(h2)}`)] }); },
  ]);
  const hV1E = H('E', 'V = π · r² · h_K. Bei Volumeneinheiten ist die Umrechnungszahl 1000. Bleibt π stehen, ist das Ergebnis genau.');
  S(V1, 'E', [
    () => { const r = zz(25, 90) / 10, h = zz(10, 60) / 10;
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und h_K = ${n2t(h)} cm.`, 'Berechne das Volumen.', RUNDE), (p) => zV(p, r, h), [[(p) => zM(p, r, h), RQ], [(p) => zO(p, r, h), VO]], hV1E, { einheit: 'cm³', nachweis: [ZYL('V', { r, h })] }); },
    () => { const r = wahl([2, 3, 4, 5]), h = wahl([3, 5, 7]);
      return wahl1(Z(`Ein Zylinder hat r = ${r} cm und h_K = ${n2t(h)} cm.`, 'Gib das Volumen genau als Vielfaches von π an.'), `${r * r * h}π cm³`, [[`${2 * r * h}π cm³`, RQ], [`${4 * r * r * h}π cm³`, RD], [`${2 * r * r + 2 * r * h}π cm³`, VO]], hV1E,
        { nachweis: [RG(`${r}² · ${h} = ${r * r * h}`), ZYL('V', { r, h }, null, { genau: true })] }); },
    () => { const r = wahl([10, 15, 20, 25]), h = wahl([0.8, 1, 1.2, 1.5]);
      return zp(Z(`Ein Zylinder hat den Radius ${r} cm und ist ${n2t(h)} m hoch.`, 'Berechne das Volumen in Kubikdezimetern.', RUNDE), (p) => zV(p, r / 10, h * 10), [[(p) => zV(p, r, h * 100), EV], [(p) => zV(p, r / 10, h * 10) / 10, EV]], hV1E,
        { einheit: 'dm³', nachweis: [ZYL('V', { r: r / 10, h: h * 10 })] }); },
    () => { const liste = mische([['Verdoppelt man den Radius, wird das Volumen viermal so groß.', true], ['Verdoppelt man die Körperhöhe, wird das Volumen viermal so groß.', false, RQ],
      ['Verdoppelt man Radius und Körperhöhe, wird das Volumen achtmal so groß.', true], ['Halbiert man den Radius, wird das Volumen halb so groß.', false, RQ], ['Ein Zylinder hat mehr Volumen als ein Quader mit derselben Höhe, wenn sein Kreis größer ist als die Grundfläche des Quaders.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hV1E, { nachweis: [FREI('V = G · h_K mit G = π · r²: r geht im Quadrat ein, h_K einfach.')] }); },
    () => { const a = wahl([10, 12, 20]), kk = kind(), richtig = r1((PI * a * a * a) / 4), falsch = r1(PI * a * a * a);
      return TR(urteil(Z(`In einen Würfel mit ${a} cm Kante passt genau ein Zylinder: d = h_K = ${a} cm.`, `${kk} rechnet: V = π · ${a}² · ${a} ≈ ${n2t(falsch)} cm³`, 'Beurteile die Rechnung.'),
        falsch, richtig, RD, [[r1(a * a * a), PV]], hV1E, { term: `π · ${a / 2}² · ${a}` }, 'cm³')); },
    () => { const a = wahl([10, 12, 20]);
      return zp(Z(`In einen Würfel mit ${a} cm Kante passt genau ein Zylinder: d = h_K = ${a} cm.`, 'Wie viel Prozent des Würfels füllt der Zylinder?', RUNDE), (p) => (p / 4) * 100, [[() => 50, SF], [(p) => p * 100 / 2, RD]], hV1E,
        { einheit: '%', nachweis: [WERT(`π · ${a / 2}² · ${a} : ${a}³ · 100`)] }); },
  ]);

  // ================= V2: rückwärts aus dem Volumen, Liter =================
  const hV2F = H('F', 'Rückwärts: h_K = V : G. Und 1 dm³ ist 1 Liter, 1000 cm³ sind 1 Liter.',
    ['V = 125,6 cm³, G = 12,56 cm²: h_K = 125,6 cm³ : 12,56 cm² = 10 cm.', '3000 cm³ sind 3 Liter.'], 'Teile das Volumen durch die Grundfläche.');
  S(V2, 'F', [
    () => { const r = wahl(RF), h = wahl(HF), G = q4(p3(r * r)), V = q4(G * h);
      return luecken(Z(`Ein Zylinder hat das Volumen V = ${n2t(V)} cm³.`, `Die Grundfläche ist G = ${n2t(G)} cm² groß.`, 'Berechne die Körperhöhe.', `h_K = ${n2t(V)} cm³ : ${n2t(G)} cm² = {{h}} cm`), { h: lk(h, [[q4(V - G), UF]]) }, hV2F,
        { bild: zylBild(r, h, 'cm', { zeige: 'h', frage: 'h' }), nachweis: [RG(`${n2t(V)} : ${n2t(G)} = {{h}}`), ZYL('h-aus-V', { r, V }, 'h')] }); },
    () => { const r = wahl([5, 10]), h = wahl([10, 20]), V = q4(p3(r * r * h));
      return luecken(Z(`Ein Topf ist ein Zylinder mit r = ${r} cm und h_K = ${h} cm.`, MIT314, 'V = {{V}} cm³', 'Das sind {{l}} Liter.'), { V: lk(L1(V), [[q4(p3(2 * r * h)), RQ]]), l: lk(L1(q4(V / 1000)), [[L1(V), LI], [q4(V / 100), LI]]) }, hV2F,
        { bild: zylBild(r, h), nachweis: [RG(`3,14 · ${r} · ${r} · ${h} = {{V}}`, '{{V}} : 1000 = {{l}}'), ZYL('V', { r, h }, 'V')] }); },
    () => { const l = wahl([2, 3, 5, 10]);
      return aw(Z(`In einem Zylinder sind ${l * 1000} cm³ Wasser.`, 'Wie viele Liter sind das?'), [opt(`${l} Liter`, true), opt(`${l * 1000} Liter`, false, LI), opt(`${l * 100} Liter`, false, LI)], hV2F,
        { bild: zylBild(10, l * 1000 / q4(PI * 100) > 0 ? 10 : 10, 'cm', { zeige: '' }), nachweis: [RG(`${l * 1000} : 1000 = ${l}`)] }); },
    () => { const r = wahl(RF), h = wahl(HF), G = q4(p3(r * r)), V = q4(G * h);
      return zl(Z(`Ein Zylinder hat V = ${n2t(V)} cm³ und G = ${n2t(G)} cm².`, 'Wie hoch ist er?'), h, [[q4(V - G), UF], [q4(V / p3(r)), RQ]], hV2F,
        { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'h', frage: 'h' }), nachweis: [ZYL('h-aus-V', { r, V })] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 4, 5]), G = q4(p3(r * r)), V = q4(G * h);
      return tabelle(Z('Im Bild siehst du Zylinder A.', 'Ergänze die Tabelle.'), ['Zylinder', 'Grundfläche', 'Volumen', 'Körperhöhe'], [['A', `${n2t(G)} cm²`, `${n2t(V)} cm³`, L('a')], ['B', `${n2t(G)} cm²`, `${n2t(q4(2 * V))} cm³`, L('b')]],
        { a: lk(h, [[q4(V - G), UF]]), b: lk(2 * h, [[h, SS]]) }, hV2F, { bild: zylBild(r, h, 'cm', { zeige: 'h', frage: 'h' }), nachweis: [ZYL('h-aus-V', { r, V }, 'a'), ZYL('h-aus-V', { r, V: 2 * V }, 'b')] }); },
    () => { const r = wahl([10, 20]), h = wahl([10, 20, 30]), V = q4(p3(r * r * h));
      return zl(Z(`Ein Eimer ist ein Zylinder mit r = ${r} cm und h_K = ${h} cm.`, 'Wie viele Liter passen hinein?', MIT314), L1(q4(V / 1000)), [[L1(V), LI], [q4(p3(2 * r * h) / 1000), RQ]], hV2F,
        { einheit: 'l', bild: zylBild(r, h), nachweis: [ZYL('V', { r, h }, null, { mal: 0.001 })] }); },
  ]);
  const hV2G = H('G', 'h_K = V : G. 1 dm³ = 1 l und 1 cm³ = 1 ml.',
    ['V = 31,4 dm³, r = 1 dm: G = 3,14 dm². h_K = 31,4 dm³ : 3,14 dm² = 10 dm.', '2,5 dm³ sind 2,5 l, 500 cm³ sind 500 ml.'], 'Rechne zuerst die Grundfläche aus. Teile dann das Volumen durch die Grundfläche.');
  S(V2, 'G', [
    () => { const r = wahl([1, 2, 5, 10]), h = wahl([1.5, 2, 2.5, 3, 4]), V = q4(p3(r * r) * h);
      return zl(Z(`Ein Zylinder hat r = ${r} cm und V = ${n2t(V)} cm³.`, 'Berechne die Körperhöhe.', MIT314), L1(h), [[q4(V / p3(2 * r)), RQ], [q4(V / p3(4 * r * r)), RD]], hV2G, { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [ZYL('h-aus-V', { r, V })] }); },
    () => { const d = wahl([2, 4, 10]), h = wahl([2, 3, 5]), V = q4(p3((d * d) / 4) * h);
      return luecken(Z(`Ein Zylinder hat d = ${d} dm und V = ${n2t(V)} dm³.`, MIT314, 'G = {{G}} dm²', 'h_K = {{h}} dm', 'In den Zylinder passen {{l}} Liter.'),
        { G: lk(L1(q4(p3((d * d) / 4))), [[p3(d * d), RD]]), h: lk(h, [[q4(V / p3(d * d)), RD]]), l: lk(L1(V), [[q4(V * 1000), LI]]) }, hV2G,
        { bild: zylBild(d / 2, h, 'dm', { zeige: 'dh', frage: 'h' }), nachweis: [RG(`3,14 · ${d / 2} · ${d / 2} = {{G}}`, `${n2t(V)} : {{G}} = {{h}}`, `${n2t(V)} = {{l}}`), ZYL('h-aus-V', { d, V }, 'h')] }); },
    () => { const p = mische([['3 dm³', '3 l'], ['500 cm³', '0,5 l'], ['2 m³', '2000 l'], ['250 cm³', '250 ml'], ['1,5 dm³', '1500 ml']]).slice(0, 4);
      return zuordnen(Z('Ordne jedem Volumen dieselbe Menge in Litern oder Millilitern zu.'), p, hV2G, { nachweis: [FREI(`Paare: ${p.map(([a, b]) => `„${a}“ und „${b}“`).join(', ')}. 1 dm³ ist 1 l, 1 cm³ ist 1 ml.`)] }); },
    () => { const r = wahl([5, 10]), h = wahl([2, 4, 5, 8, 10]), G = q4(p3(r * r)), l = q4((G * h) / 1000);
      return zl(Z(`In einen zylinderförmigen Topf mit r = ${r} cm werden ${n2t(l)} Liter Wasser gegossen.`, 'Wie hoch steht das Wasser?', MIT314), L1(h), [[q4(l / G), LI]], hV2G, { einheit: 'cm', bild: zylBild(r, h, 'cm', { zeige: 'rh', frage: 'h' }), nachweis: [ZYL('h-aus-V', { r, V: q4(l * 1000) })] }); },
    () => { const r = wahl([5, 10]), h = wahl([10, 20]), V = q4(p3(r * r * h)), kk = kind();
      return aw(Z(`Ein Glas hat V = ${n2t(V)} cm³.`, `${kk} sagt: „Das sind ${n2t(V)} Liter.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es sind ${n2t(q4(V / 1000))} Liter.`, true), opt('Richtig. 1 cm³ ist 1 Liter.', false, LI), opt(`Falsch. Es sind ${n2t(q4(V / 100))} Liter.`, false, LI)], hV2G,
        { nachweis: [RG(`${n2t(V)} : 1000 = ${n2t(q4(V / 1000))}`)] }); },
    () => { const r = wahl([1, 2, 5]), h = wahl([2, 4]), V = q4(p3(r * r * h));
      return aw(Z(`Zylinder A hat r = ${r} cm und h_K = ${h} cm.`, `Zylinder B hat denselben Radius und das doppelte Volumen ${n2t(q4(2 * V))} cm³.`, 'Wie hoch ist Zylinder B?'),
        [opt(`${2 * h} cm`, true), opt(`${4 * h} cm`, false, RQ), opt(`${h} cm`, false, SS)], hV2G, { nachweis: [ZYL('h-aus-V', { r, V: 2 * V })] }); },
  ]);
  const hV2M = H('M', 'h_K = V : (π · r²). r = √(V : (π · h_K)). 1 dm³ ist 1 l, 1 m³ sind 1000 l.', 'Stelle zuerst die Formel um. Rechne die Einheiten vorher in dm um, wenn Liter gefragt sind.');
  S(V2, 'M', [
    () => { const r = zz(15, 60) / 10, V = zz(100, 900);
      return zp(Z(`Ein Zylinder hat r = ${n2t(r)} cm und V = ${V} cm³.`, 'Berechne die Körperhöhe.', RUNDE), (p) => V / (p * r * r), [[(p) => V / (2 * p * r), RQ], [(p) => V / (p * 4 * r * r), RD]], hV2M, { einheit: 'cm', nachweis: [ZYL('h-aus-V', { r, V })] }); },
    () => { const h = zz(5, 20), V = zz(200, 1500);
      return zp(Z(`Ein Zylinder ist h_K = ${h} cm hoch und hat V = ${V} cm³.`, 'Berechne den Radius.', RUNDE), (p) => Math.sqrt(V / (p * h)), [[(p) => V / (p * h), WV], [(p) => 2 * Math.sqrt(V / (p * h)), RD]], hV2M, { einheit: 'cm', nachweis: [ZYL('r-aus-V', { h, V })] }); },
    () => { const d = wahl([1, 1.2, 1.4, 1.6]), V = wahl([4000, 5000, 6000]);
      return zp(Z(`Ein Heizöltank ist ein liegender Zylinder mit dem Durchmesser ${n2t(d)} m.`, `Er fasst ${V} Liter.`, 'Wie lang ist er?', RUNDE), (p) => V / 1000 / (p * (d / 2) ** 2), [[(p) => V / (p * (d / 2) ** 2), LI], [(p) => V / 1000 / (p * d * d), RD]], hV2M,
        { einheit: 'm', nachweis: [ZYL('h-aus-V', { d, V: V / 1000 })] }); },
    () => { const r = wahl([3, 3.5, 4, 4.5]), h = wahl([10, 12, 15]);
      return zp(Z(`Eine Trinkflasche (Zylinder) hat innen r = ${n2t(r)} cm und h_K = ${h} cm.`, 'Wie viele Milliliter passen hinein?', RUNDE), (p) => zV(p, r, h), [[(p) => zV(p, r, h) / 1000, LI], [(p) => zM(p, r, h), RQ]], hV2M,
        { einheit: 'ml', bild: zylBild(r, h), nachweis: [ZYL('V', { r, h })] }); },
    () => { const d = wahl([3, 4, 5]), t = wahl([1.5, 2, 2.5]), l = wahl([0.5, 1, 2]);
      return zp(Z(`Ein runder Pool hat den Durchmesser ${d} m und ist ${n2t(t)} m tief.`, `Er wird mit ${n2t(l)} m³ pro Stunde gefüllt.`, 'Wie viele Stunden dauert es, bis er voll ist?', RUNDE), (p) => zV(p, d / 2, t) / l, [[(p) => zV(p, d / 2, t), SS], [(p) => zV(p, d, t) / l, RD]], hV2M,
        { einheit: 'h', nachweis: [ZYL('V', { d, h: t }, null, { mal: 1 / l })] }); },
    () => { const r = zz(30, 60) / 10, h = zz(8, 20), V = r1(zV(PI, r, h)), kk = kind(), falsch = r1(V / (2 * PI * r));
      return TR(urteil(Z(`Ein Zylinder hat r = ${n2t(r)} cm und V = ${n2t(V)} cm³.`, `${kk} rechnet: h_K = ${n2t(V)} : (2 · π · ${n2t(r)}) ≈ ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'),
        falsch, r1(V / (PI * r * r)), RQ, [[r1(V / (PI * r)), RQ]], hV2M, { term: `${n2t(V)} : (π · ${n2t(r)}²)` }, 'cm')); },
  ]);
  const hV2E = H('E', 'V = π · r² · h_K. Für den Radius: r = √(V : (π · h_K)). 1 m³ sind 1000 dm³, also 1000 l.');
  S(V2, 'E', [
    () => { const h = zz(10, 30), l = wahl([1, 1.5, 2, 3]);
      return zp(Z(`Ein zylinderförmiger Behälter ist ${h} cm hoch und soll ${n2t(l)} Liter fassen.`, 'Wie groß muss der Radius sein?', RUNDE), (p) => Math.sqrt((l * 1000) / (p * h)), [[(p) => (l * 1000) / (p * h), WV], [(p) => Math.sqrt(l / (p * h)), LI]], hV2E,
        { einheit: 'cm', nachweis: [ZYL('r-aus-V', { h, V: l * 1000 })] }); },
    () => { const r = wahl([2, 3, 4, 5]), h = wahl([2, 3, 5, 6]);
      return wahl1(Z(`Ein Zylinder hat V = ${r * r * h}π cm³ und h_K = ${h} cm.`, 'Wie groß ist der Radius?'), `${r} cm`, [[`${r * r} cm`, WV], [`${2 * r} cm`, RD], [`${r * r * h} cm`, SS]], hV2E,
        { nachweis: [RG(`π · ${r}² · ${h} = ${r * r * h} · π`)] }); },
    () => { const d = wahl([30, 40, 50]), t = wahl([10, 15, 20]), n = wahl([2, 3]);
      return zp(Z(`In einen Messzylinder mit d = ${d} mm steht Wasser.`, `Ein Stein wird hineingelegt, und das Wasser steigt um ${t} mm.`, 'Wie groß ist das Volumen des Steins in Kubikzentimetern?', RUNDE), (p) => zV(p, d / 20, t / 10), [[(p) => zV(p, d / 2, t), EV], [(p) => zV(p, d / 10, t / 10), RD]], hV2E,
        { einheit: 'cm³', nachweis: [ZYL('V', { d: d / 10, h: t / 10 })] }); },
    () => { const liste = mische([['Ein Zylinder mit 1 dm Radius und 1 dm Höhe fasst etwa 3,14 Liter.', true], ['Ein Zylinder mit 10 cm Durchmesser und 10 cm Höhe fasst etwa 3,14 Liter.', false, RD], ['1 m³ sind 1000 Liter.', true],
      ['1000 cm³ sind 1000 Liter.', false, LI], ['Bei halbem Radius braucht ein Zylinder die vierfache Höhe für dasselbe Volumen.', true]]).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hV2E, { nachweis: [FREI('π · 1² · 1 dm³ ≈ 3,14 l; mit d = 10 cm ist r = 0,5 dm und V ≈ 0,79 l; V bleibt gleich, wenn r² · h_K gleich bleibt.')] }); },
    () => { const r = zz(20, 50) / 10, h = zz(10, 25), V = r1(zV(PI, r, h)), kk = kind(), falsch = r1(V / (PI * h));
      return TR(urteil(Z(`Ein Zylinder hat h_K = ${h} cm und V = ${n2t(V)} cm³.`, `${kk} rechnet für den Radius: r = ${n2t(V)} : (π · ${h}) ≈ ${n2t(falsch)} cm`, 'Beurteile die Rechnung.'),
        falsch, r1(Math.sqrt(V / (PI * h))), WV, [[r1(2 * Math.sqrt(V / (PI * h))), RD]], hV2E, { term: `√(${n2t(V)} : (π · ${h}))` }, 'cm')); },
    () => { const D = wahl([60, 80, 100]), d = wahl([20, 25, 30]), h = wahl([30, 40, 50]);
      return zp(Z(`Wasser aus einer vollen Tonne (d = ${D} cm, h_K = ${h} cm) wird in Eimer gefüllt (d = ${d} cm, h_K = ${d} cm).`, 'Wie viele Eimer kann man damit füllen?', RUNDE), (p) => zV(p, D / 2, h) / zV(p, d / 2, d), [[(p) => (D * h) / (d * d), RQ], [(p) => (D * D * h) / (d * d), SS]], hV2E,
        { nachweis: [WERT(`(π · ${D / 2}² · ${h}) : (π · ${d / 2}² · ${d})`)] }); },
  ]);
}
