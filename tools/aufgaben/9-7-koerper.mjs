// Aufgaben zu 9.7.6 „Zusammengesetzte Körper“ (K1 Volumen, K2 Oberflächeninhalt mit Klebefläche und Aushöhlung) nach ADR 0084.
// F: zwei Zylinder, zerlegt. G: Quader mit Pyramide, Würfel mit Zylinder. M: Rohr, Zylinder mit Pyramide, Klebefläche, Loch.
// E: Pyramide aus einem Zylinder ausgefräst, Formel-Auswahl, Würfel mit Dach und Loch. Heftaufgaben: K1 und K2 je auf M und E.
// Die Bilder sind Bauten aus Teilkörpern (koerperbilder.js, Form „bau“); der Prüfer rechnet Volumen und Oberflächeninhalt aus den Teilen.

import { S, H, Z, L, wahl, mische, kind, luecken, tabelle, lk, zl, wahl1, opt, n2t, L1, aw, aussagen, AUFTRAG_AUSSAGEN, urteil, r1, TR, PI, p3, MIT314, RUNDE, ENDE,
  zp, LP, lueckenP, RG, WERT, FREI, q4, zV, zM, zO, ZYL, PYR, KOE, bau, zylT, quaT, pyrT, ms, zt, lueckenT, lr,
  EG, RQ, RD, DV, SV, KH, DG, KL, LI, VO, SS, SF, EV, RDF, VK } from './9-7-gemeinsam.mjs';

const K1 = '9.7.6-K1', K2 = '9.7.6-K2';
const q = (x) => Math.round(x * 1000) / 1000;
const quadM = (a) => [[-a / 2, -a / 2], [a / 2, -a / 2], [a / 2, a / 2], [-a / 2, a / 2]];
const cm = (x, e = 'cm') => `${n2t(x)} ${e}`;

// ---------- Bilder ----------
// Zwei Zylinder übereinander (unten r1, h1; oben r2, h2).
const torte = (r1_, h1, r2, h2, e = 'cm', zeige = true) => bau([zylT([0, 0], 0, r1_, h1), zylT([0, 0], h1, r2, h2, { farbe: 'b' })],
  zeige ? [ms([0, 0, 0], [r1_, 0, 0], `r = ${cm(r1_, e)}`, { linie: true }), ms([r1_, 0, 0], [r1_, 0, h1], `h = ${cm(h1, e)}`), ms([0, 0, h1 + h2], [r2, 0, h1 + h2], `r = ${cm(r2, e)}`, { linie: true }), ms([r2, 0, h1], [r2, 0, h1 + h2], `h = ${cm(h2, e)}`)] : [], e);
// Quader (a × b × c) mit Pyramide (Höhe hK) darauf; hs: Seitenhöhe zur Kante a statt der Körperhöhe anschreiben.
const haus = (a, b, c, hK, e = 'cm', { hs = null } = {}) => bau([quaT(0, 0, 0, a, b, c), pyrT([[0, 0], [a, 0], [a, b], [0, b]], c, hK, { farbe: 'b' })],
  [ms([0, 0, 0], [a, 0, 0], `a = ${cm(a, e)}`), ms([a, 0, 0], [a, b, 0], `b = ${cm(b, e)}`), ms([0, 0, 0], [0, 0, c], `c = ${cm(c, e)}`),
    hs ? ms([a / 2, 0, c], [a / 2, b / 2, c + hK], `h_s = ${cm(hs, e)}`, { linie: true }) : ms([a / 2, b / 2, c], [a / 2, b / 2, c + hK], `h_K = ${cm(hK, e)}`, { linie: true })], e);
// Würfel (Kante a) mit einem Zylinder (r, h) in der Mitte obendrauf.
const wuerfelZyl = (a, r, h, e = 'cm') => bau([quaT(-a / 2, -a / 2, 0, a, a, a), zylT([0, 0], a, r, h, { farbe: 'b' })],
  [ms([-a / 2, -a / 2, 0], [a / 2, -a / 2, 0], `a = ${cm(a, e)}`), ms([0, 0, a + h], [r, 0, a + h], `r = ${cm(r, e)}`, { linie: true }), ms([r, 0, a], [r, 0, a + h], `h = ${cm(h, e)}`)], e);
// Rohr: außen R, innen r, Länge h.
const rohr = (R, r, h, e = 'cm') => bau([zylT([0, 0], 0, R, h, { innen: r })], [ms([0, 0, 0], [-R, 0, 0], `R = ${cm(R, e)}`, { linie: true }), ms([0, 0, h], [r, 0, h], `r = ${cm(r, e)}`, { linie: true }), ms([R, 0, 0], [R, 0, h], `h = ${cm(h, e)}`)], e);
// Zylinder (r, h) mit einer quadratischen Pyramide (a, hK) auf dem Deckel.
const zylDach = (r, h, a, hK, e = 'cm') => bau([zylT([0, 0], 0, r, h), pyrT(quadM(a), h, hK, { farbe: 'b' })],
  [ms([r, 0, 0], [r, 0, h], `h = ${cm(h, e)}`), ms([0, 0, 0], [-r, 0, 0], `r = ${cm(r, e)}`, { linie: true })], e);
// Quader mit einer senkrechten zylindrischen Bohrung (Radius r) von oben bis unten.
const lochstein = (a, b, c, r, e = 'cm') => bau([quaT(0, 0, 0, a, b, c), zylT([a / 2, b / 2], 0, r, c, { loch: true })],
  [ms([0, 0, 0], [a, 0, 0], `a = ${cm(a, e)}`), ms([0, 0, c], [0, b, c], `b = ${cm(b, e)}`), ms([a, 0, 0], [a, 0, c], `c = ${cm(c, e)}`), ms([a / 2, b / 2, c], [a / 2 + r, b / 2, c], `r = ${cm(r, e)}`, { linie: true })], e);
// Zylinder (r, h), aus dem von oben eine quadratische Pyramide (a, hK) ausgefräst ist.
const ausgefraest = (r, h, a, hK, e = 'cm') => bau([zylT([0, 0], 0, r, h), pyrT(quadM(a), h, hK, { innen: true })],
  [ms([r, 0, 0], [r, 0, h], `h = ${cm(h, e)}`), ms([0, 0, 0], [-r, 0, 0], `r = ${cm(r, e)}`, { linie: true })], e);
// Würfel (a) mit Pyramidendach (hK) und senkrechtem Loch (Radius r) durch den Würfel.
const dachLoch = (a, hK, r, e = 'cm') => bau([quaT(-a / 2, -a / 2, 0, a, a, a), pyrT(quadM(a), a, hK, { farbe: 'b' }), zylT([0, 0], 0, r, a, { loch: true })],
  [ms([-a / 2, -a / 2, 0], [a / 2, -a / 2, 0], `a = ${cm(a, e)}`), ms([0, 0, a], [0, 0, a + hK], `h_K = ${cm(hK, e)}`, { linie: true }), ms([0, 0, 0], [r, 0, 0], `r = ${cm(r, e)}`, { linie: true })], e);

export function koerper9() {
  // ================= K1: Volumen zusammengesetzter Körper =================
  const hK1F = H('F', 'Zerlege den Körper in Teilkörper. Berechne jedes Volumen einzeln und addiere: V = V₁ + V₂. Zylinder: V = π · r² · h.',
    ['Unten r = 2 cm, h = 3 cm: V₁ = 3,14 · 4 · 3 = 37,68 cm³. Oben r = 1 cm, h = 2 cm: V₂ = 6,28 cm³. V = 43,96 cm³.', 'Zwei gleiche Zylinder mit r = 1 cm, h = 5 cm: V = 2 · 15,7 cm³ = 31,4 cm³.'],
    'Schreibe für jeden Teilkörper eine eigene Zeile.');
  S(K1, 'F', [
    () => { const r1_ = wahl([2, 3, 5]), h1 = wahl([2, 4]), r2 = wahl([1, 2].filter((x) => x < r1_)), h2 = wahl([2, 3, 5]), V1 = q4(p3(r1_ * r1_ * h1)), V2 = q4(p3(r2 * r2 * h2));
      return luecken(Z('Der Körper besteht aus zwei Zylindern.', MIT314, `Unten: V₁ = 3,14 · ${r1_} cm · ${r1_} cm · ${h1} cm = {{a}} cm³`, `Oben: V₂ = 3,14 · ${r2} cm · ${r2} cm · ${h2} cm = {{b}} cm³`, 'V = V₁ + V₂ = {{v}} cm³'),
        { a: lk(L1(V1), [[q4(p3(2 * r1_ * h1)), RQ]]), b: lk(L1(V2), [[q4(p3(2 * r2 * h2)), RQ]]), v: lk(L1(q4(V1 + V2)), [[L1(V1), SS]]) }, hK1F,
        { bild: torte(r1_, h1, r2, h2), nachweis: [RG(`3,14 · ${r1_} · ${r1_} · ${h1} = {{a}}`, `3,14 · ${r2} · ${r2} · ${h2} = {{b}}`, '{{a}} + {{b}} = {{v}}'), KOE('V', 'v')] }); },
    () => aw(Z('In welche Teilkörper zerlegst du den Körper im Bild?'), [opt('In zwei Zylinder.', true), opt('In einen Zylinder und einen Quader.', false), opt('Man kann ihn nicht zerlegen.', false, SS)], hK1F,
      { bild: torte(3, 2, 2, 3, 'cm', false), nachweis: [FREI('Zwei Zylinder übereinander.')] }),
    () => { const r = wahl([1, 2, 5]), h1 = wahl([2, 3]), h2 = wahl([1, 4]);
      return luecken(Z('Zwei gleich dicke Zylinder stehen aufeinander.', MIT314, `Zusammen sind sie ${h1 + h2} cm hoch.`, `V = 3,14 · ${r} cm · ${r} cm · ${h1 + h2} cm = {{v}} cm³`), { v: lk(L1(q4(p3(r * r * (h1 + h2)))), [[L1(q4(p3(2 * r * (h1 + h2)))), RQ]]) }, hK1F,
        { bild: torte(r, h1, r, h2), nachweis: [RG(`3,14 · ${r} · ${r} · ${h1 + h2} = {{v}}`), KOE('V', 'v')] }); },
    () => aw(Z('Wie berechnest du das Volumen des Körpers im Bild?'), [opt('V = V₁ + V₂', true), opt('V = V₁ · V₂', false), opt('V = V₁ − V₂', false, SS)], hK1F,
      { bild: torte(3, 2, 1, 3, 'cm', false), nachweis: [FREI('Die Volumen der Teilkörper werden addiert.')] }),
    () => { const r1_ = wahl([2, 3]), h1 = wahl([2, 5]), r2 = 1, h2 = wahl([2, 4]);
      return zl(Z('Berechne das Volumen des Körpers.', MIT314), L1(q4(p3(r1_ * r1_ * h1 + r2 * r2 * h2))), [[L1(q4(p3(r1_ * r1_ * h1))), SS], [L1(q4(p3(r1_ * r1_ * (h1 + h2)))), SF]], hK1F,
        { einheit: 'cm³', bild: torte(r1_, h1, r2, h2), nachweis: [KOE('V')] }); },
    () => { const R = 10, h = wahl([5, 10]), r = 5, k = wahl([5, 10]);
      return zl(Z('Eine Torte hat zwei Stufen.', `Unten ist r = ${R} cm und h = ${h} cm.`, `Oben ist r = ${r} cm und h = ${k} cm.`, 'Wie groß ist ihr Volumen?', MIT314), L1(q4(p3(R * R * h + r * r * k))), [[L1(q4(p3(R * R * h))), SS], [L1(q4(p3(R * R * (h + k)))), SF]], hK1F,
        { einheit: 'cm³', bild: torte(R, h, r, k), nachweis: [KOE('V')] }); },
  ]);
  const hK1G = H('G', 'Zerlege: Quader V = a · b · c, Würfel V = a³, Pyramide V = G · h_K : 3, Zylinder V = π · r² · h. Addiere die Teilvolumen.',
    ['Quader 4 · 3 · 5 = 60 cm³, Pyramide 4 · 3 · 3 : 3 = 12 cm³: V = 72 cm³.', 'Würfel a = 4 cm: 64 cm³. Zylinder r = 1 cm, h = 2 cm: 6,28 cm³. V = 70,28 cm³.'], 'Denk bei der Pyramide an das Drittel.');
  S(K1, 'G', [
    () => { const a = wahl([3, 4, 6]), b = wahl([3, 5]), c = wahl([2, 4, 5]), h = wahl([3, 6]);
      return luecken(Z('Das Haus besteht aus einem Quader und einer Pyramide.', `Quader: V₁ = {{q}} cm³`, 'Pyramide: V₂ = {{p}} cm³', 'Haus: V = {{v}} cm³'),
        { q: lk(a * b * c, [[2 * (a * b + b * c + a * c), VO]]), p: lk((a * b * h) / 3, [[a * b * h, DV]]), v: lk(a * b * c + (a * b * h) / 3, [[a * b * c + a * b * h, DV]]) }, hK1G,
        { bild: haus(a, b, c, h), nachweis: [RG(`${a} · ${b} · ${c} = {{q}}`, `${a} · ${b} · ${h} : 3 = {{p}}`, '{{q}} + {{p}} = {{v}}'), KOE('V', 'v')] }); },
    () => { const a = wahl([4, 5, 6]), r = wahl([1, 2].filter((x) => 2 * x < a)), h = wahl([2, 3, 5]);
      return luecken(Z('Auf einem Würfel steht ein Zylinder.', MIT314, 'Würfel: V₁ = {{w}} cm³', 'Zylinder: V₂ = {{z}} cm³', 'V = {{v}} cm³'),
        { w: lk(a ** 3, [[3 * a, SS], [6 * a * a, VO]]), z: lk(L1(q4(p3(r * r * h))), [[L1(q4(p3(2 * r * h))), RQ]]), v: lk(L1(q4(a ** 3 + p3(r * r * h))), [[a ** 3, SS]]) }, hK1G,
        { bild: wuerfelZyl(a, r, h), nachweis: [RG(`${a} · ${a} · ${a} = {{w}}`, `3,14 · ${r} · ${r} · ${h} = {{z}}`, '{{w}} + {{z}} = {{v}}'), KOE('V', 'v')] }); },
    () => { const a = wahl([3, 6]), b = wahl([2, 4, 5]), c = wahl([3, 4]), h = wahl([2, 4, 5]);
      return zl(Z('Berechne das Volumen des Körpers.'), a * b * c + (a * b * h) / 3, [[a * b * c + a * b * h, DV], [a * b * c, SS], [a * b * (c + h), DV]], hK1G,
        { einheit: 'cm³', bild: haus(a, b, c, h), nachweis: [KOE('V')] }); },
    () => aw(Z('Aus welchen Teilkörpern besteht der Körper?'), [opt('Aus einem Würfel und einem Zylinder.', true), opt('Aus einem Würfel und einer Pyramide.', false), opt('Aus zwei Zylindern.', false)], hK1G,
      { bild: wuerfelZyl(4, 1.5, 2), nachweis: [FREI('Unten ein Würfel, oben ein Zylinder.')] }),
    () => { const a = wahl([3, 6]), c = wahl([2, 4]), h = wahl([3, 6]), kk = kind(), falsch = a * a * c + a * a * h;
      return urteil(Z(`${kk} berechnet das Volumen des Körpers:`, `V = ${a} · ${a} · ${c} + ${a} · ${a} · ${h} = ${falsch} cm³`, 'Beurteile die Rechnung.'), falsch, a * a * c + (a * a * h) / 3, DV, [[a * a * c, SS]], hK1G,
        { bild: haus(a, a, c, h), term: `${a} · ${a} · ${c} + ${a} · ${a} · ${h} : 3` }, 'cm³'); },
    () => { const a = wahl([3, 6]), h = wahl([3, 6, 9]), z = a + h / 3;
      return aw(Z(`Körper A: Würfel mit a = ${a} cm und einer Pyramide (h_K = ${h} cm) darauf.`, `Körper B: Quader mit derselben Grundfläche, ${n2t(z)} cm hoch.`, 'Vergleiche die Volumen.'),
        [opt(`Beide haben ${a * a * z} cm³.`, true), opt('A hat mehr: A ist höher.', false, DV), opt('B hat mehr: B hat keine Spitze.', false, SS)], hK1G,
        { nachweis: [RG(`${a} · ${a} · ${a} + ${a} · ${a} · ${h} : 3 = ${a * a * z}`, `${a} · ${a} · ${n2t(z)} = ${a * a * z}`)] }); },
  ]);
  const hK1M = H('M', 'Rohr: V = π · (R² − r²) · h. Hohlräume abziehen, Aufgesetztes addieren. Liter: 1 dm³ = 1 l.', 'Skizziere die Teilkörper und schreibe zu jedem + oder −.');
  S(K1, 'M', [
    () => { const R = wahl([3, 4, 5, 6]), r = R - wahl([0.5, 1, 1.5]), h = wahl([10, 15, 20]);
      return zp(Z(`Ein Rohr ist ${h} cm lang, außen R = ${R} cm und innen r = ${n2t(r)} cm.`, 'Wie viel Material hat es?', RUNDE), (p) => p * (R * R - r * r) * h, [[(p) => p * R * R * h, SS], [(p) => p * (R - r) ** 2 * h, RDF]], hK1M,
        { einheit: 'cm³', bild: rohr(R, r, h), nachweis: [ZYL('V', { r: R, h }, null, { innen: r })] }); },
    () => { const r = wahl([3, 4, 5]), h = wahl([6, 8]), a = wahl([3, 4].filter((x) => x * Math.SQRT2 < 2 * r)), k = wahl([3, 5]);
      return zp(Z('Ein Turm besteht aus einem Zylinder und einer quadratischen Pyramide als Dach.', `Das Dach hat a = ${a} cm und h_K = ${k} cm.`, 'Berechne sein Volumen.', RUNDE), (p) => zV(p, r, h) + (a * a * k) / 3, [[(p) => zV(p, r, h) + a * a * k, DV], [(p) => zV(p, r, h), SS]], hK1M,
        { einheit: 'cm³', bild: zylDach(r, h, a, k), nachweis: [KOE('V')] }); },
    () => { const a = wahl([8, 10]), b = wahl([5, 6]), c = wahl([4, 5]), r = wahl([1, 1.5]);
      return lueckenP(Z(`Im Heft: Ein Quader (a = ${a} cm, b = ${b} cm, c = ${c} cm) hat eine Bohrung mit r = ${n2t(r)} cm von oben bis unten.`, 'Skizziere den Körper und rechne Quader minus Zylinder.', RUNDE, 'Kontrollwert: V ≈ {{v}} cm³'),
        { v: LP((p) => a * b * c - zV(p, r, c), [[(p) => a * b * c + zV(p, r, c), SS], [a * b * c, SS]]) }, hK1M, { bild: lochstein(a, b, c, r), nachweis: [KOE('V', 'v'), FREI('Die Skizze macht das Kind im Heft.')] }); },
    () => { const liste = mische([['Eine Bohrung wird vom Volumen abgezogen.', true], ['Bei einem Rohr rechnet man π · (R − r)² · h.', false, RDF], ['Ein Pyramidendach wird mit einem Drittel von G · h_K addiert.', true],
      ['Aufeinandergestellte Körper haben zusammen weniger Volumen als einzeln.', false, KL]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hK1M, { nachweis: [FREI('Volumen addieren sich, Hohlräume werden abgezogen; Rohr: π · (R² − r²) · h.')] }); },
    () => { const a = wahl([2, 3]), r = wahl([0.5, 0.8]), h = wahl([1, 1.5]);
      return zp(Z(`Ein Spielzeugturm ist ein Würfel mit a = ${a} dm und darauf ein Zylinder mit r = ${n2t(r)} dm und h = ${n2t(h)} dm.`, 'Er ist hohl. Wie viele Liter Sand passen hinein?', RUNDE), (p) => a ** 3 + zV(p, r, h),
        [[(p) => (a ** 3 + zV(p, r, h)) * 1000, LI], [a ** 3, SS]], hK1M, { einheit: 'l', bild: wuerfelZyl(a, r, h, 'dm'), nachweis: [KOE('V')] }); },
    () => { const a = wahl([6, 8]), c = wahl([10, 12]), h = wahl([4, 5]);
      return zl(Z(`Ein Burgturm ist ein Quader mit quadratischer Grundfläche a = ${a} m, ${c} m hoch, mit einem Pyramidendach (h_K = ${h} m).`, 'Das Dach ist innen offen. Wie groß ist der umbaute Raum?'), L1(q4(a * a * c + (a * a * h) / 3)),
        [[L1(q4(a * a * (c + h))), DV], [a * a * c, SS], [L1(q4((a * a * (c + h)) / 3)), SF]], hK1M, { einheit: 'm³', bild: haus(a, a, c, h, 'm'), nachweis: [KOE('V')] }); },
  ]);
  const hK1E = H('E', 'V = Summe der Teilkörper minus Hohlräume. Ausgefräste Pyramide: V = π · r² · h − a² · h_K : 3.');
  S(K1, 'E', [
    () => { const r = wahl([4, 5]), h = wahl([6, 8]), a = wahl([4, 5]), k = wahl([3, 4]);
      return zp(Z('Aus einem Zylinder wurde von oben eine quadratische Pyramide ausgefräst.', `Die Pyramide hat a = ${a} cm und ist h_K = ${k} cm tief.`, 'Berechne das Restvolumen.', RUNDE), (p) => zV(p, r, h) - (a * a * k) / 3,
        [[(p) => zV(p, r, h) - a * a * k, DV], [(p) => zV(p, r, h) + (a * a * k) / 3, SS]], hK1E, { einheit: 'cm³', bild: ausgefraest(r, h, a, k), nachweis: [KOE('V')] }); },
    () => wahl1(Z('Ein Rohr hat außen den Radius R, innen den Radius r und die Länge h.', 'Welche Formel ergibt sein Volumen?'), 'V = π · (R² − r²) · h',
      [['V = π · (R − r)² · h', RDF], ['V = π · R² · h − π · r²', SS], ['V = 2 · π · (R − r) · h', VO]], hK1E, { bild: rohr(3, 2, 6), nachweis: [FREI('Großer Zylinder minus kleiner Zylinder: π · R² · h − π · r² · h.')] }),
    () => { const a = wahl([6, 8]), k = wahl([3, 4.5]), r = wahl([1, 1.5]);
      return lueckenP(Z(`Im Heft: Ein Würfel (a = ${a} cm) hat ein Pyramidendach mit h_K = ${n2t(k)} cm und eine Bohrung mit r = ${n2t(r)} cm senkrecht durch den Würfel.`, 'Skizziere den Körper und berechne das Volumen.', RUNDE, 'Kontrollwert: V ≈ {{v}} cm³'),
        { v: LP((p) => a ** 3 + (a * a * k) / 3 - zV(p, r, a), [[(p) => a ** 3 + a * a * k - zV(p, r, a), DV], [(p) => a ** 3 + (a * a * k) / 3, SS]]) }, hK1E,
        { bild: dachLoch(a, k, r), nachweis: [KOE('V', 'v'), FREI('Die Skizze macht das Kind im Heft.')] }); },
    () => wahl1(Z('Auf einem Würfel mit der Kante a sitzt eine Pyramide mit derselben Grundfläche und der Höhe a.', 'Welcher Term gibt das Volumen des Körpers an?'), 'V = 4 · a³ : 3',
      [['V = 2 · a³', DV], ['V = a³ : 3', SS], ['V = 4 · a³', DV]], hK1E, { bild: haus(4, 4, 4, 4), nachweis: [FREI('a³ + a² · a : 3 = 4 · a³ : 3.')] }),
    () => { const r = wahl([4, 5]), h = wahl([6, 8]), a = 4, k = wahl([3, 4.5]), kk = kind(), falsch = r1(zV(PI, r, h) - a * a * k);
      return TR(urteil(Z('Aus einem Zylinder wurde von oben eine quadratische Pyramide ausgefräst.', `Sie hat a = ${a} cm und ist ${n2t(k)} cm tief.`, `${kk} rechnet: V = π · ${r}² · ${h} − ${a}² · ${n2t(k)} ≈ ${n2t(falsch)} cm³`, 'Beurteile die Rechnung.'), falsch, r1(zV(PI, r, h) - (a * a * k) / 3), DV,
        [[r1(zV(PI, r, h) + (a * a * k) / 3), SS]], hK1E, { bild: ausgefraest(r, h, a, k), term: `π · ${r}² · ${h} − ${a}² · ${n2t(k)} : 3` }, 'cm³')); },
    () => { const a = wahl([4, 6, 10]);
      return zt(Z(`In einen Würfel mit a = ${a} cm ist ein Zylinder mit d = h = ${a} cm eingepasst.`, 'Wie viel Prozent des Würfels füllt der Zylinder nicht aus?', RUNDE), 100 * (1 - Math.PI / 4), [[100 * (Math.PI / 4), SF], [100 * (1 - Math.PI), SS]], hK1E,
        { einheit: '%', nachweis: [WERT('100 · (1 − π : 4)')] }); },
  ]);

  // ================= K2: Oberflächeninhalt zusammengesetzter Körper =================
  const hK2F = H('F', 'Wo zwei Körper aneinanderkleben, ist die Klebefläche verdeckt. Sie gehört nicht zur Oberfläche und wird bei beiden Körpern abgezogen.',
    ['Kleiner Zylinder (r = 1 cm) auf großem: Klebefläche 3,14 · 1 · 1 = 3,14 cm².', 'O = O₁ + O₂ − 2 · Klebefläche.'], 'Suche zuerst die Klebefläche.');
  S(K2, 'F', [
    () => { const r1_ = wahl([3, 5]), r2 = wahl([1, 2]), h1 = 2, h2 = 3;
      return luecken(Z('Ein kleiner Zylinder steht auf einem großen.', MIT314, `Die Klebefläche ist ein Kreis mit r = ${r2} cm.`, 'Klebefläche: {{k}} cm²'), { k: lk(L1(q4(p3(r2 * r2))), [[L1(q4(p3(r1_ * r1_))), SF], [L1(q4(p3(2 * r2))), RQ]]) }, hK2F,
        { bild: torte(r1_, h1, r2, h2), nachweis: [RG(`3,14 · ${r2} · ${r2} = {{k}}`)] }); },
    () => aw(Z('Welche Fläche gehört nicht zur Oberfläche des Körpers?'), [opt('Die Klebefläche zwischen den beiden Zylindern.', true), opt('Der Deckel des oberen Zylinders.', false, KL), opt('Der Boden des unteren Zylinders.', false)], hK2F,
      { bild: torte(3, 2, 2, 3, 'cm', false), nachweis: [FREI('Die Klebefläche ist innen verdeckt.')] }),
    () => { const r = wahl([1, 2]), h1 = wahl([2, 3]), h2 = wahl([1, 2, 4]), O1 = q4(p3(2 * r * r + 2 * r * h1)), O2 = q4(p3(2 * r * r + 2 * r * h2)), K = q4(p3(r * r));
      return luecken(Z('Zwei gleich dicke Zylinder werden aufeinandergeklebt.', MIT314, `O₁ = ${n2t(O1)} cm², O₂ = ${n2t(O2)} cm², Klebefläche ${n2t(K)} cm²`, 'O = O₁ + O₂ − 2 · Klebefläche = {{o}} cm²'),
        { o: lk(L1(q4(O1 + O2 - 2 * K)), [[L1(q4(O1 + O2)), KL], [L1(q4(O1 + O2 - K)), KL]]) }, hK2F, { bild: torte(r, h1, r, h2), nachweis: [RG(`${n2t(O1)} + ${n2t(O2)} − 2 · ${n2t(K)} = {{o}}`), KOE('O', 'o')] }); },
    () => aw(Z('Warum wird die Klebefläche zweimal abgezogen?'), [opt('Sie ist beim unteren und beim oberen Körper verdeckt.', true), opt('Weil sie doppelt so groß ist.', false, KL), opt('Man zieht sie nur einmal ab.', false, KL)], hK2F,
      { bild: torte(3, 2, 2, 3, 'cm', false), nachweis: [FREI('Deckel unten und Boden oben verschwinden beide.')] }),
    () => { const r = wahl([1, 2]), h1 = wahl([2, 3]), h2 = wahl([1, 2]);
      return zl(Z('Zwei gleich dicke Zylinder werden aufeinandergeklebt.', 'Berechne den Oberflächeninhalt.', MIT314), L1(q4(p3(2 * r * r + 2 * r * (h1 + h2)))), [[L1(q4(p3(4 * r * r + 2 * r * (h1 + h2)))), KL], [L1(q4(p3(2 * r * (h1 + h2)))), EG]], hK2F,
        { einheit: 'cm²', bild: torte(r, h1, r, h2), nachweis: [KOE('O')] }); },
    () => aw(Z('Eine Torte aus zwei Stufen wird außen mit Zuckerguss überzogen, aber nicht unten.', 'Was wird überzogen?'),
      [opt('Beide Mäntel, oben der Deckel und unten der freie Ring.', true), opt('Beide Mäntel und beide Deckel ganz.', false, KL), opt('Nur die beiden Mäntel.', false, SS)], hK2F,
      { bild: torte(5, 3, 3, 3, 'cm', false), nachweis: [FREI('Von der unteren Deckfläche bleibt ein Ring frei; der obere Deckel ist ganz frei.')] }),
  ]);
  const hK2G = H('G', 'O = Summe der freien Flächen. Pyramide auf Quader: Grundfläche der Pyramide und Deckfläche des Quaders fallen weg. Zylinder auf Würfel: Der Kreis fällt oben weg, kommt als Deckel aber wieder dazu.',
    ['Würfel a = 4 cm mit Pyramide (h_s = 3 cm): 5 · 16 + 2 · 4 · 3 = 104 cm².', 'Würfel a = 4 cm mit Zylinder (r = 1 cm, h = 2 cm): 6 · 16 + 2 · 3,14 · 1 · 2 = 108,56 cm².'], 'Zähle die freien Flächen einzeln auf.');
  S(K2, 'G', [
    () => { const [a, hK, hs] = wahl([[6, 4, 5], [8, 3, 5], [12, 8, 10], [16, 6, 10]]);
      return luecken(Z(`Auf einem Würfel (a = ${a} cm) sitzt eine Pyramide.`, `Sie hat dieselbe Grundfläche und h_s = ${hs} cm.`, 'Freie Würfelflächen: 5 · {{w}} cm² = {{f}} cm²', 'Mantel der Pyramide: {{m}} cm²', 'O = {{o}} cm²'),
        { w: lk(a * a, [[4 * a, SS]]), f: lk(5 * a * a, [[6 * a * a, KL]]), m: lk(2 * a * hs, [[4 * a * hs, DG]]), o: lk(5 * a * a + 2 * a * hs, [[6 * a * a + 2 * a * hs, KL], [7 * a * a + 2 * a * hs, KL]]) }, hK2G,
        { bild: haus(a, a, a, hK, 'cm', { hs }), nachweis: [RG(`${a} · ${a} = {{w}}`, '5 · {{w}} = {{f}}', `2 · ${a} · ${hs} = {{m}}`, '{{f}} + {{m}} = {{o}}'), KOE('O', 'o')] }); },
    () => { const a = wahl([4, 5, 6]), r = 1, h = wahl([2, 3, 5]);
      return luecken(Z('Auf einem Würfel steht ein Zylinder.', MIT314, 'Würfel ohne Klebefläche: {{w}} cm²', 'Zylinder ohne Boden: {{z}} cm²', 'O = {{o}} cm²'),
        { w: lk(L1(q4(6 * a * a - p3(r * r))), [[6 * a * a, KL]]), z: lk(L1(q4(p3(r * r + 2 * r * h))), [[L1(q4(p3(2 * r * r + 2 * r * h))), KL]]), o: lk(L1(q4(6 * a * a + p3(2 * r * h))), [[L1(q4(6 * a * a + p3(2 * r * r + 2 * r * h))), KL]]) }, hK2G,
        { bild: wuerfelZyl(a, r, h), nachweis: [RG(`6 · ${a} · ${a} − 3,14 · 1 · 1 = {{w}}`, `3,14 · 1 · 1 + 2 · 3,14 · 1 · ${h} = {{z}}`, '{{w}} + {{z}} = {{o}}'), KOE('O', 'o')] }); },
    () => { const [a, hK, hs] = wahl([[6, 4, 5], [8, 3, 5], [12, 8, 10]]), c = wahl([3, 5]);
      return zl(Z(`Ein Quader hat eine quadratische Grundfläche mit a = ${a} cm.`, `Er ist c = ${c} cm hoch.`, `Auf ihm sitzt eine Pyramide mit h_s = ${hs} cm.`, 'Berechne den Oberflächeninhalt.'), a * a + 4 * a * c + 2 * a * hs,
        [[2 * a * a + 4 * a * c + 2 * a * hs, KL], [a * a + 4 * a * c + 2 * a * hK, KH], [a * a + 4 * a * c + 4 * a * hs, DG]], hK2G, { einheit: 'cm²', bild: haus(a, a, c, hK, 'cm', { hs }), nachweis: [KOE('O')] }); },
    () => aw(Z('Ein Zylinder steht auf einem Würfel.', 'Wie ändert sich der Oberflächeninhalt gegenüber dem Würfel allein?'),
      [opt('Er wächst um den Mantel des Zylinders.', true), opt('Er wächst um die ganze Oberfläche des Zylinders.', false, KL), opt('Er bleibt gleich.', false, SS)], hK2G,
      { bild: wuerfelZyl(4, 1, 2), nachweis: [FREI('Die Klebefläche fehlt am Würfel, der Deckel des Zylinders ist gleich groß: Es bleibt der Mantel.')] }),
    () => { const a = wahl([4, 6]), r = 1, h = wahl([2, 4]), kk = kind(), richtig = q4(6 * a * a + p3(2 * r * h)), falsch = q4(6 * a * a + p3(2 * r * r + 2 * r * h));
      return urteil(Z(`Auf einem Würfel (a = ${a} cm) steht ein Zylinder.`, `Der Zylinder hat r = 1 cm und h = ${h} cm.`, `${kk} rechnet: O = ${6 * a * a} cm² + ${n2t(q4(p3(2 + 2 * h)))} cm² = ${n2t(falsch)} cm²`, 'Beurteile die Rechnung.'), falsch, richtig, KL, [[6 * a * a, SS]], hK2G,
        { bild: wuerfelZyl(a, r, h), term: `6 · ${a}² + 2 · 3,14 · 1 · ${h}` }, 'cm²'); },
    () => aw(Z('Zwei gleiche Würfel mit a = 2 cm werden aufeinandergeklebt.', 'Welche Aussage stimmt?'),
      [opt('O = 10 · 4 cm² = 40 cm²: Zwei Flächen sind verdeckt.', true), opt('O = 12 · 4 cm² = 48 cm²: Jeder Würfel hat 6 Flächen.', false, KL), opt('O = 11 · 4 cm² = 44 cm².', false, KL)], hK2G,
      { nachweis: [RG('10 · 2 · 2 = 40')] }),
  ]);
  const hK2M = H('M', 'Rohr: O = 2 · π · R · h + 2 · π · r · h + 2 · π · (R² − r²). Bohrung: Kreise oben und unten fallen weg, der Mantel der Bohrung kommt dazu.', 'Liste jede Fläche auf: Kommt sie dazu oder fällt sie weg?');
  S(K2, 'M', [
    () => { const R = wahl([3, 4, 5]), r = R - 1, h = wahl([10, 20]);
      return zp(Z(`Ein Rohr ist ${h} cm lang, außen R = ${R} cm und innen r = ${r} cm.`, 'Berechne den Oberflächeninhalt (außen, innen und die beiden Ringe).', RUNDE), (p) => 2 * p * R * h + 2 * p * r * h + 2 * p * (R * R - r * r),
        [[(p) => 2 * p * R * h + 2 * p * R * R, SS], [(p) => 2 * p * R * h + 2 * p * r * h, SS]], hK2M, { einheit: 'cm²', bild: rohr(R, r, h), nachweis: [ZYL('O', { r: R, h }, null, { innen: r })] }); },
    () => { const r = wahl([3, 4]), h = wahl([6, 8]), a = 4, hK = 1.5, hs = 2.5;
      return zp(Z('Auf einem Zylinder sitzt eine quadratische Pyramide.', `Sie hat a = ${a} cm und die Seitenhöhe h_s = ${n2t(hs)} cm.`, 'Berechne den Oberflächeninhalt.', ENDE), (p) => zO(p, r, h) - a * a + 2 * a * hs,
        [[(p) => zO(p, r, h) + a * a + 2 * a * hs, KL], [(p) => zO(p, r, h) - a * a + 2 * a * hK, KH]], hK2M, { einheit: 'cm²', bild: zylDach(r, h, a, hK), nachweis: [KOE('O')] }); },
    () => { const a = wahl([5, 6, 8]), r = wahl([1, 1.5]), h = wahl([3, 4]);
      return lueckenP(Z(`Im Heft: Auf einem Würfel (a = ${a} cm) steht ein Zylinder mit r = ${n2t(r)} cm und h = ${h} cm.`, 'Skizziere den Körper und markiere die Klebefläche. Berechne den Oberflächeninhalt.', RUNDE, 'Kontrollwert: O ≈ {{o}} cm²'),
        { o: LP((p) => 6 * a * a + 2 * p * r * h, [[(p) => 6 * a * a + 2 * p * r * r + 2 * p * r * h, KL]]) }, hK2M, { bild: wuerfelZyl(a, r, h), nachweis: [KOE('O', 'o'), FREI('Die Skizze macht das Kind im Heft.')] }); },
    () => { const liste = mische([['Eine Klebefläche wird bei beiden Teilkörpern abgezogen.', true], ['Bei einem Rohr gehört der innere Mantel zur Oberfläche.', true], ['Eine Bohrung verkleinert immer den Oberflächeninhalt.', false, SS],
      ['Die Grundfläche einer aufgesetzten Pyramide gehört zur Oberfläche.', false, KL]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hK2M, { nachweis: [FREI('Klebeflächen verschwinden doppelt; eine Bohrung nimmt zwei Kreise weg und fügt einen Mantel hinzu.')] }); },
    () => { const a = wahl([8, 10]), b = wahl([6, 8]), c = wahl([4, 6]), r = wahl([1, 1.5]);
      return zp(Z(`Ein Quader (a = ${a} cm, b = ${b} cm, c = ${c} cm) hat eine Bohrung mit r = ${n2t(r)} cm von oben bis unten.`, 'Berechne den Oberflächeninhalt.', RUNDE),
        (p) => 2 * (a * b + a * c + b * c) - 2 * p * r * r + 2 * p * r * c, [[(p) => 2 * (a * b + a * c + b * c) - 2 * p * r * r, SS], [(p) => 2 * (a * b + a * c + b * c), SS]], hK2M,
        { einheit: 'cm²', bild: lochstein(a, b, c, r), nachweis: [KOE('O')] }); },
    () => { const a = wahl([2, 3]), r = wahl([0.5, 0.8]), h = wahl([1, 2]);
      return zp(Z(`Ein Spielzeugturm ist ein Würfel mit a = ${a} dm und darauf ein Zylinder mit r = ${n2t(r)} dm und h = ${h} dm.`, 'Er wird überall außer unten lackiert. Wie viele Quadratdezimeter sind das?', RUNDE),
        (p) => 5 * a * a + 2 * p * r * h, [[(p) => 6 * a * a + 2 * p * r * h, SF], [(p) => 5 * a * a + 2 * p * r * h + 2 * p * r * r, KL]], hK2M, { einheit: 'dm²', bild: wuerfelZyl(a, r, h, 'dm'), nachweis: [KOE('O', null, { ohneBoden: true })] }); },
  ]);
  const hK2E = H('E', 'O = alle freien Flächen. Ausgefräste Pyramide: Das Quadrat oben fällt weg, der Mantel der Pyramide kommt innen dazu. Rohr: zwei Mäntel und zwei Kreisringe.');
  S(K2, 'E', [
    () => { const r = wahl([4, 5]), h = wahl([6, 8]), a = 4, k = 1.5, hs = 2.5;
      return zp(Z('Aus einem Zylinder wurde von oben eine quadratische Pyramide ausgefräst.', `Sie hat a = ${a} cm und die Seitenhöhe h_s = ${n2t(hs)} cm; sie ist ${n2t(k)} cm tief.`, 'Berechne den Oberflächeninhalt des Restkörpers.', RUNDE), (p) => zO(p, r, h) - a * a + 2 * a * hs,
        [[(p) => zO(p, r, h) + 2 * a * hs, KL], [(p) => zO(p, r, h) - a * a, SS]], hK2E, { einheit: 'cm²', bild: ausgefraest(r, h, a, k), nachweis: [KOE('O')] }); },
    () => wahl1(Z('Ein Rohr hat außen den Radius R, innen den Radius r und die Länge h.', 'Welche Formel ergibt seinen Oberflächeninhalt?'), 'O = 2 · π · (R + r) · h + 2 · π · (R² − r²)',
      [['O = 2 · π · (R − r) · h + 2 · π · (R² − r²)', SS], ['O = 2 · π · R · h + 2 · π · R²', SS], ['O = 2 · π · (R + r) · h + 2 · π · (R − r)²', RDF]], hK2E, { bild: rohr(3, 2, 6), nachweis: [FREI('Außenmantel, Innenmantel, zwei Kreisringe.')] }),
    () => { const [a, hK, hs] = wahl([[6, 4, 5], [8, 3, 5], [10, 12, 13]]), r = wahl([1, 1.5]);
      return lueckenP(Z(`Im Heft: Ein Würfel (a = ${a} cm) hat ein Pyramidendach (h_K = ${hK} cm) und eine Bohrung mit r = ${n2t(r)} cm senkrecht durch den Würfel.`, 'Skizziere den Körper. Berechne h_s und dann den Oberflächeninhalt.', RUNDE, 'Kontrollwert: h_s = {{s}} cm', 'Kontrollwert: O ≈ {{o}} cm²'),
        { s: lk(hs, [[r1(Math.hypot(hK, a)), 'pyth-ganze-grundseite']]), o: LP((p) => 5 * a * a + 2 * a * hs + 2 * p * r * a, [[(p) => 6 * a * a + 2 * a * hs + 2 * p * r * a, KL], [(p) => 5 * a * a + 2 * a * hs - 2 * p * r * r + 2 * p * r * a, SS]]) }, hK2E,
        { bild: dachLoch(a, hK, r), nachweis: [PYR('hs', { grund: 'quadrat', a, hK }, 's'), KOE('O', 'o'), FREI('Die Skizze macht das Kind im Heft.')] }); },
    () => { const liste = mische([['Eine Bohrung durch einen Würfel kann den Oberflächeninhalt vergrößern.', true], ['Eine Bohrung durch einen Würfel verkleinert immer das Volumen.', true],
      ['Klebt man zwei Körper zusammen, wird der Oberflächeninhalt größer.', false, KL], ['Eine ausgefräste Pyramide verkleinert den Oberflächeninhalt immer.', false, SS]]);
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hK2E, { nachweis: [FREI('Bohrung: −2 · π · r² + 2 · π · r · h, mehr, wenn h > r; Kleben verdeckt Flächen; Fräsen: −a² + Mantel, der größer als a² ist.')] }); },
    () => { const r = wahl([1, 2]), h1 = wahl([3, 4]), h2 = wahl([2, 5]), kk = kind(), falsch = r1(zO(PI, r, h1) + zO(PI, r, h2)), richtig = r1(zO(PI, r, h1 + h2));
      return TR(urteil(Z(`Zwei Zylinder mit r = ${r} cm und den Höhen ${h1} cm und ${h2} cm werden aufeinandergeklebt.`, `${kk} rechnet: O = O₁ + O₂ ≈ ${n2t(falsch)} cm²`, 'Beurteile die Rechnung.'), falsch, richtig, KL,
        [[r1(zO(PI, r, h1) + zO(PI, r, h2) - PI * r * r), KL]], hK2E, { bild: torte(r, h1, r, h2), term: `2 · π · ${r}² + 2 · π · ${r} · ${h1 + h2}` }, 'cm²')); },
    () => { const a = wahl([2, 3, 5]);
      return zt(Z(`Zwei gleiche Würfel mit a = ${a} cm werden aufeinandergeklebt.`, 'Um wie viel Prozent ist der Oberflächeninhalt kleiner als bei den beiden Würfeln einzeln?', RUNDE), (200 / 12), [[100 / 12, KL], [20, SF]], hK2E,
        { einheit: '%', nachweis: [WERT('(12 − 10) : 12 · 100')] }); },
  ]);
}
