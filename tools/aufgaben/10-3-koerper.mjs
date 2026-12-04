// Aufgaben zu 10.3.X1 „Satz von Cavalieri“ (C1, Abstecher), 10.3.7 „Zusammengesetzte Körper“ (T1 Volumen, T2 Oberflächeninhalt)
// und 10.3.8 „Prüfungsaufgaben“ (P1) nach ADR 0088.
// C1: F und G am Münzstapel und an schiefen Körpern mit Bild, M schiefe Prismen und Zylinder, E schiefe Pyramiden und Kegel und Begründen.
// T1 und T2: F Zylinder mit Kegel (nur Teile erkennen und zusammenzählen), G Eistüte und Silo, M Bohrung, Hohlkugel, ausgefräster Kegel,
// E Drehkörper, Körper im Körper, Schnittflächen. P1: F und G kurz, M lang und mehrteilig wie in der ganzen Abschlussprüfung samt Wahlteil
// (ADR 0093: Pyramide im Kegel, Burgturm mit Dachneigung, Kegel aus Kreisausschnitt), E schwerer: rückwärts und ohne Zwischenfragen.

import { S, H, Z, zz, wahl, mische, kind, luecken, zuordnen, lk, L1, opt, n2t, aw, aussagen, AUFTRAG_AUSSAGEN, TR, OHNE, ur, r1, RUNDE, ENDE, zp, LP, lueckenP, RG, WERT, PAARE, FREI, bildkarten,
  zt, lueckenT, lr, zg, atanG, sinG, cosG, tanG, hyp, kat, kM, kO, kV, uV, uO, zV, zM, zO, KEGEL, KEGEL_F, KEG, KUG, ZYL, PYR, PRI, KOE, TRIPEL,
  kegBild, kugBild, zylBild, pyrBild, quadrat, bau, zylT, quaT, pyrT, kegT, halbT, kugT, mq, gRecht,
  RD, SS, SF, VO, KD, HM, KA, PW, HF, KL, HA, CS, DI, DV, FV, GV, EG, HK, K43, K23, RQ, KV, FU, PG, M2, SV, GS, LI, HV } from './10-3-gemeinsam.mjs';

const C1 = '10.3.X1-C1', T1 = '10.3.7-T1', T2 = '10.3.7-T2', P1 = '10.3.8-P1';
const KW = 'koerper-verwechselt';
const P = Math.PI;
const dez = (a, b) => zz(a, b) / 10;
const rL = (r, z = 0, e = 'cm') => mq([0, 0, z], [r, 0, z], `r = ${n2t(r)} ${e}`, e, { linie: true });
const hL = (x, z0, z1, e = 'cm', text = null) => mq([x, 0, z0], [x, 0, z1], text ?? `${n2t(r1(z1 - z0))} ${e}`, e, x === 0 ? { linie: true } : {});
// Münzstapel: n Münzen, jede um dx verschoben; zwei Stapel nebeneinander.
const stapel = (n, dx, x0 = 0) => Array.from({ length: n }, (_, i) => zylT([x0 + i * dx, 0], i * 0.5, 2, 0.5));
const zweiStapel = (n) => bau([...stapel(n, 0), ...stapel(n, 0.35, 6)], [], 'cm');
// Schiefe Körper mit Radius, Körperhöhe (gestrichelt) und auf Wunsch der schrägen Kante.
const schiefZ = (r, h, dx, { kante = false, ohne = false } = {}) => bau([zylT([0, 0], 0, r, h, { versatz: [dx, 0] })], ohne ? [] : [rL(r), mq([dx + r, 0, 0], [dx + r, 0, h], kante ? `${n2t(h)} cm` : `h_K = ${n2t(h)} cm`, 'cm', { linie: true }), ...(kante ? [mq([-r, 0, 0], [dx - r, 0, h], `${n2t(r1(hyp(dx, h)))} cm`)] : [])], 'cm');
const schiefQ = (a, b, h, dx, { kante = false } = {}) => bau([quaT(0, 0, 0, a, b, h, { versatz: [dx, 0] })], [mq([0, 0, 0], [a, 0, 0], a), mq([a, 0, 0], [a, b, 0], b), mq([a + dx, 0, 0], [a + dx, 0, h], `h_K = ${n2t(h)} cm`, 'cm', { linie: true }), ...(kante ? [mq([0, 0, 0], [dx, 0, h], `${n2t(r1(hyp(dx, h)))} cm`)] : [])], 'cm');
const schiefK = (r, h, dx) => bau([kegT([0, 0], 0, r, h, { spitze: [dx, 0] })], [rL(r), mq([dx, 0, 0], [dx, 0, h], `h_K = ${n2t(h)} cm`, 'cm', { linie: true })], 'cm');
// Zusammengesetzte Körper.
const turm = (r, h, hk, { s = null, masse = true, e = 'cm' } = {}) => bau([zylT([0, 0], 0, r, h), kegT([0, 0], h, r, hk)], masse ? [rL(r, 0, e), hL(r, 0, h, e), s ? mq([r, 0, h], [0, 0, h + hk], `s = ${n2t(s)} ${e}`, e) : hL(0, h, h + hk, e)] : [], e);
const tuete = (r, h, { s = null, masse = true } = {}) => bau([kegT([0, 0], 0, r, h, { kopf: true }), halbT([0, 0], h, r)], masse ? [rL(r, h), s ? mq([r, 0, h], [0, 0, 0], `s = ${n2t(s)} cm`) : hL(0, 0, h)] : [], 'cm');
const silo = (r, h, e = 'm', masse = true) => bau([zylT([0, 0], 0, r, h), halbT([0, 0], h, r)], masse ? [rL(r, h, e), hL(r, 0, h, e)] : [], e);
const bohrung = (a, r) => bau([quaT(0, 0, 0, a, a, a), zylT([a / 2, a / 2], 0, r, a, { loch: true })], [mq([0, 0, 0], [a, 0, 0], a), mq([a / 2, a / 2, a], [a / 2 + r, a / 2, a], `r = ${n2t(r)} cm`, 'cm', { linie: true })], 'cm');
const fraesK = (r, h) => bau([zylT([0, 0], 0, r, h), kegT([0, 0], 0, r, h, { kopf: true, innen: true })], [rL(r, h), hL(r, 0, h)], 'cm');
const fraesH = (r, h) => bau([zylT([0, 0], 0, r, h), halbT([0, 0], h, r, { kopf: true, innen: true })], [rL(r, h), hL(r, 0, h)], 'cm');
const kapsel = (r, h, e = 'cm') => bau([halbT([0, 0], r, r, { kopf: true }), zylT([0, 0], r, r, h), halbT([0, 0], r + h, r)], [rL(r, r, e), hL(r, r, r + h, e)], e);
const doppel = (r, h1, h2) => bau([kegT([0, 0], 0, r, h1, { kopf: true }), kegT([0, 0], h1, r, h2)], [rL(r, h1), hL(0, 0, h1), hL(0, h1, h1 + h2)], 'cm');
const stufen = (r1_, h1, r2, h2) => bau([zylT([0, 0], 0, r1_, h1), zylT([0, 0], h1, r2, h2)], [rL(r1_, 0), hL(r1_, 0, h1), mq([0, 0, h1 + h2], [r2, 0, h1 + h2], `r = ${n2t(r2)} cm`, 'cm', { linie: true }), hL(r2, h1, h1 + h2)], 'cm');

export function koerper10() {
  // ================= C1: Satz von Cavalieri (Abstecher) =================
  const hC1F = H('F', 'Schiebst du einen Stapel Münzen schief, dann bleibt jede Münze gleich groß. Deshalb bleibt auch das Volumen gleich.',
    ['Gerader Stapel: 10 Münzen zu je 2 cm³ sind 20 cm³.', 'Schiefer Stapel: dieselben 10 Münzen sind auch 20 cm³.'],
    'Die Körperhöhe misst du immer senkrecht, nie an der schrägen Kante.');
  S(C1, 'F', [
    () => { const n = zz(6, 9);
      return aw(Z('Beide Stapel bestehen aus gleich vielen gleichen Münzen.', 'Vergleiche die Volumen der Stapel.'), [opt('Beide Volumen sind gleich groß.', true), opt('Der schiefe Stapel hat mehr Volumen.', false, CS), opt('Der gerade Stapel hat mehr Volumen.', false, CS)], hC1F,
        { bild: zweiStapel(n), nachweis: [FREI('Beide Stapel bestehen aus denselben Münzen. Verschieben ändert das Volumen nicht.')] }); },
    () => { const r = zz(2, 3), h = zz(4, 6);
      return bildkarten(Z('Ein Körper ist ein schiefer Zylinder.', 'Kreuze diesen Körper an.'), [[schiefZ(r, h, 2, { ohne: true }), true], [zylBild(r, h, 'cm', { zeige: '' }), false, CS], [bau([kegT([0, 0], 0, r, h, { spitze: [2, 0] })], [], 'cm'), false, KW]], hC1F,
        { nachweis: [FREI('Der schiefe Zylinder hat zwei gleiche Kreise, die Deckfläche ist zur Seite verschoben.')] }); },
    () => { const r = zz(2, 4), h = zz(4, 8);
      return zp(Z('Der schiefe Zylinder hat dasselbe Volumen wie ein gerader Zylinder.', 'Berechne das Volumen.', 'V = π · r² · h_K', RUNDE), (p) => zV(p, r, h), [[(p) => p * r * h, RQ], [(p) => zM(p, r, h), VO]], hC1F,
        { einheit: 'cm³', bild: schiefZ(r, h, 2), nachweis: [ZYL('V', { r, h })] }); },
    () => { const [dx, h, s] = wahl([[3, 4, 5], [6, 8, 10]]);
      return aw(Z('Im Bild stehen zwei Längen am schiefen Zylinder.', 'Gib die Körperhöhe h_K an.'), [opt(`${h} cm`, true), opt(`${s} cm`, false, CS), opt(`${h + s} cm`, false, FV)], hC1F,
        { bild: bau([zylT([0, 0], 0, dx / 1.5, h, { versatz: [dx, 0] })], [mq([dx + dx / 1.5, 0, 0], [dx + dx / 1.5, 0, h], `${h} cm`, 'cm', { linie: true }), mq([-dx / 1.5, 0, 0], [dx - dx / 1.5, 0, h], `${s} cm`)], 'cm'),
          nachweis: [FREI('Die Körperhöhe steht senkrecht auf der Grundfläche. Die schräge Kante ist länger.')] }); },
    () => { const n = zz(6, 9), v = wahl([2, 3, 5]);
      return luecken(Z(`Ein gerader Stapel hat ${n} Münzen.`, `Jede Münze hat das Volumen ${v} cm³.`, 'Der Stapel wird schief geschoben.', 'Ergänze das Volumen des schiefen Stapels.', 'V = {{V}} cm³'),
        { V: lk(n * v, [[n + v, FV], [2 * n * v, CS]]) }, hC1F, { bild: zweiStapel(n), nachweis: [RG(`${n} · ${v} = {{V}}`)] }); },
    () => { const n = zz(6, 9);
      return aw(Z('Der rechte Stapel wurde schief geschoben.', 'Vergleiche die Höhen der beiden Stapel.'), [opt('Beide Stapel sind gleich hoch.', true), opt('Der schiefe Stapel ist höher.', false, CS), opt('Der schiefe Stapel ist niedriger.', false, CS)], hC1F,
        { bild: zweiStapel(n), nachweis: [FREI('Beide Stapel haben gleich viele gleich dicke Münzen. Die Höhe wird senkrecht gemessen und bleibt gleich.')] }); },
  ]);
  const hC1G = H('G', 'Ein schiefer Körper hat dasselbe Volumen wie der gerade Körper mit gleicher Grundfläche und gleicher Körperhöhe. Gerechnet wird mit h_K, nicht mit der schrägen Kante.',
    ['Schiefer Zylinder r = 2 cm, h_K = 5 cm: V = π · 2² · 5 ≈ 62,8 cm³.', 'Schiefer Quader 4 cm, 3 cm, h_K = 5 cm: V = 4 · 3 · 5 = 60 cm³.'],
    'Suche im Bild die gestrichelte Strecke. Sie steht senkrecht und ist die Körperhöhe.');
  S(C1, 'G', [
    () => { const r = dez(15, 40), h = dez(40, 90);
      return zp(Z('Berechne das Volumen des schiefen Zylinders.', RUNDE), (p) => zV(p, r, h), [[(p) => p * r * h, RQ], [(p) => zV(p, r, hyp(h, 2)), CS]], hC1G,
        { einheit: 'cm³', bild: schiefZ(r, h, 2), nachweis: [ZYL('V', { r, h })] }); },
    () => { const [dx, h, s] = wahl([[3, 4, 5], [6, 8, 10]]), a = zz(4, 7), b = zz(2, 4);
      return zg(Z('Im Bild steht auch die Länge der schrägen Kante.', 'Berechne das Volumen des schiefen Quaders.'), a * b * h, [[a * b * s, CS], [a * b, SS]], hC1G,
        { einheit: 'cm³', bild: schiefQ(a, b, h, dx, { kante: true }), nachweis: [PRI('V', { G: a * b, u: 2 * (a + b), h })] }); },
    () => aw(Z('Ein schiefer Zylinder wird parallel zur Grundfläche durchgeschnitten.', 'Gib die Form der Schnittfläche an.'), [opt('ein Kreis, so groß wie die Grundfläche', true), opt('ein Kreis, kleiner als die Grundfläche', false, CS), opt('ein Rechteck', false, KW)], hC1G,
      { bild: schiefZ(2, 5, 2, { ohne: true }), nachweis: [FREI('Jede Scheibe des schiefen Zylinders ist ein Kreis wie die Grundfläche, nur verschoben.')] }),
    () => { const G = wahl([12, 15, 20, 24]), h = zz(5, 9), s = h + zz(1, 3), k = kind();
      return TR(ur(Z(`Ein schiefes Prisma hat G = ${G} cm² und h_K = ${h} cm.`, `Seine Seitenkanten sind ${s} cm lang.`, `${k} rechnet: V = ${G} · ${s} = ${G * s} cm³`, 'Beurteile die Rechnung.'), G * s, G * h, CS, [[G + h, FV]], hC1G, { term: `${G} · ${h}`, einheit: 'cm³' })); },
    () => { const r = zz(2, 3), h = zz(4, 6);
      return aw(Z('Beide Zylinder haben den gleichen Radius.', 'Beide sind gleich hoch.', 'Vergleiche die Volumen.'), [opt('Beide Volumen sind gleich groß.', true), opt('Der schiefe Zylinder hat mehr Volumen.', false, CS), opt('Der gerade Zylinder hat mehr Volumen.', false, CS)], hC1G,
        { bild: bau([zylT([0, 0], 0, r, h), zylT([2 * r + 2, 0], 0, r, h, { versatz: [2, 0] })], [], 'cm'), nachweis: [FREI('Gleiche Grundfläche und gleiche Körperhöhe: Nach Cavalieri sind die Volumen gleich.')] }); },
    () => { const r = zz(2, 5), h = zz(4, 10), V = Math.round(zV(P, r, h));
      return zp(Z(`Ein schiefer Zylinder hat r = ${r} cm und V = ${V} cm³.`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => V / (p * r * r), [[(p) => V / (p * r), RQ], [(p) => V / (2 * p * r), FV]], hC1G,
        { einheit: 'cm', nachweis: [ZYL('h-aus-V', { r, V })] }); },
  ]);
  const hC1M = H('M', 'Satz von Cavalieri: Gleiche Körperhöhe und in jeder Höhe gleich große Schnittflächen ergeben das gleiche Volumen. Die Körperhöhe bekommst du aus der schrägen Kante mit Pythagoras oder Sinus.',
    'Skizziere das rechtwinklige Dreieck aus schräger Kante, Körperhöhe und Verschiebung. Rechne erst h_K aus, dann das Volumen.');
  S(C1, 'M', [
    () => { const r = zz(2, 5), s = zz(8, 15), al = wahl([55, 60, 65, 70, 75]);
      return zp(Z(`Ein schiefer Zylinder hat r = ${r} cm. Seine Mantellinien sind ${s} cm lang und um ${al}° gegen die Grundfläche geneigt.`, 'Berechne das Volumen.', ENDE), (p) => zV(p, r, s * sinG(al)),
        [[(p) => zV(p, r, s), CS], [(p) => zV(p, r, s * cosG(al)), KV], [(p) => p * r * s * sinG(al), RQ]], hC1M, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · ${s} · sin ${al}°`)] }); },
    () => { const [a, b] = wahl([[6, 8], [3, 4], [5, 12], [4, 6]]), h = zz(6, 12), k = h + zz(1, 4);
      return zg(Z(`Die Grundfläche eines schiefen Prismas ist ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm. Das Prisma hat die Körperhöhe ${h} cm, seine Seitenkanten sind ${k} cm lang.`, 'Berechne das Volumen.'), (a * b * h) / 2,
        [[(a * b * k) / 2, CS], [a * b * h, 'prisma-dreieck-halb'], [a * b * k, CS]], hC1M, { einheit: 'cm³', nachweis: [PRI('V', { grund: gRecht(a, b), h })] }); },
    () => aw(Z('Ein gerader und ein schiefer Zylinder haben den gleichen Radius und die gleiche Körperhöhe.', 'Begründe mit dem Satz von Cavalieri, warum beide das gleiche Volumen haben.'),
      [opt('In jeder Höhe sind die Schnittflächen gleich große Kreise.', true), opt('Die Mantellinien beider Zylinder sind gleich lang.', false, CS), opt('Beide Zylinder haben den gleichen Oberflächeninhalt.', false, VO), opt('Der schiefe Zylinder ist höher, aber dafür schmaler.', false, CS)], hC1M,
      { nachweis: [FREI('Cavalieri vergleicht die Schnittflächen parallel zur Grundfläche: Sie sind in jeder Höhe gleich groß.')] }),
    () => { const [x, h, s] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), r = zz(2, 5);
      return zp(Z(`Bei einem schiefen Zylinder mit r = ${r} cm sind die Mantellinien ${s} cm lang. Die Deckfläche ist gegenüber der Grundfläche um ${x} cm verschoben.`, 'Berechne das Volumen.', ENDE), (p) => zV(p, r, h),
        [[(p) => zV(p, r, s), CS], [(p) => zV(p, r, hyp(s, x)), HF], [(p) => zV(p, r, x), SF]], hC1M, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · √(${s}² − ${x}²)`)] }); },
    () => { const liste = mische([['Ein schiefes Prisma hat dasselbe Volumen wie ein gerades Prisma mit gleicher Grundfläche und Körperhöhe.', true], ['Beim schiefen Zylinder ist die Mantellinie länger als die Körperhöhe.', true], ['Schneidet man ein schiefes Prisma parallel zur Grundfläche, dann ist die Schnittfläche so groß wie die Grundfläche.', true],
        ['Für das Volumen eines schiefen Prismas rechnet man Grundfläche mal Länge der Seitenkante.', false, CS], ['Ein schiefer Zylinder hat denselben Mantel wie der gerade Zylinder mit gleicher Körperhöhe.', false, VO], ['Je schiefer ein Stapel Münzen steht, desto kleiner ist sein Volumen.', false, CS]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen zum Satz von Cavalieri.', AUFTRAG_AUSSAGEN(liste)), liste, hC1M, {}); },
    () => { const d = wahl([12, 15, 16]), l = zz(40, 60), w = wahl([4, 5, 6]);
      return zp(Z(`Ein schiefer Turm hat die Form eines schiefen Zylinders mit dem Durchmesser ${d} m. Seine Achse ist ${l} m lang und um ${w}° gegen die Senkrechte geneigt.`, 'Berechne das Volumen des Turms.', ENDE), (p) => zV(p, d / 2, l * cosG(w)),
        [[(p) => zV(p, d / 2, l * sinG(w)), KV], [(p) => zV(p, d, l * cosG(w)), RD]], hC1M, { einheit: 'm³', nachweis: [WERT(`π · ${n2t(d / 2)}² · ${l} · cos ${w}°`)] }); },
  ]);
  const hC1E = H('E', 'Der Satz von Cavalieri gilt auch für spitze Körper: Eine schiefe Pyramide oder ein schiefer Kegel hat das Volumen 1⁄3 · G · h_K. Begründe über gleich große Schnittflächen in jeder Höhe.');
  S(C1, 'E', [
    () => { const r = zz(2, 5), h = zz(5, 12);
      return zp(Z('Die Spitze des schiefen Kegels liegt nicht über dem Mittelpunkt der Grundfläche.', 'Berechne das Volumen.', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => kV(p, r, hyp(h, r + 1)), CS]], hC1E,
        { einheit: 'cm³', bild: schiefK(r, h, r + 1), nachweis: [KEG('V', { r, h })] }); },
    () => { const a = zz(3, 8), h = zz(5, 12), l = Math.sqrt(h * h + 2 * a * a);
      return zt(Z(`Bei einer schiefen Pyramide mit quadratischer Grundfläche (a = ${a} cm) steht die Spitze senkrecht über einer Ecke. Die längste Seitenkante ist ${n2t(r1(l))} cm lang.`, 'Berechne das Volumen.', RUNDE), (a * a * Math.sqrt(r1(l) ** 2 - 2 * a * a)) / 3,
        [[(a * a * r1(l)) / 3, CS], [(a * a * kat(r1(l), a)) / 3, GS], [a * a * Math.sqrt(r1(l) ** 2 - 2 * a * a), DV]], hC1E, { einheit: 'cm³', bild: bau([pyrT(quadrat(a), 0, h, { spitze: [0, 0] })], [mq([0, 0, 0], [a, 0, 0], `a = ${a} cm`)], 'cm'),
          nachweis: [WERT(`${a}² · √(${n2t(r1(l))}² − 2 · ${a}²) : 3`)] }); },
    () => aw(Z('Ein schiefer Kegel und ein gerader Kegel haben die gleiche Grundfläche und die gleiche Körperhöhe.', 'Begründe, warum beide das gleiche Volumen haben.'),
      [opt('In jeder Höhe sind die Schnittflächen parallel zur Grundfläche gleich große Kreise.', true), opt('Beide Kegel haben gleich lange Mantellinien.', false, CS), opt('Der schiefe Kegel hat einen größeren Mantel, das gleicht die Neigung aus.', false, VO), opt('Das Volumen hängt nur vom Radius ab.', false, FV)], hC1E,
      { nachweis: [FREI('In der Höhe x ist der Schnittkreis bei beiden Kegeln im gleichen Verhältnis verkleinert. Nach Cavalieri sind die Volumen gleich.')] }),
    () => { const r = wahl([5, 10, 13]), x = r === 5 ? wahl([3, 4]) : r === 10 ? wahl([6, 8]) : wahl([5, 12]);
      return zp(Z(`Eine Halbkugel mit r = ${r} cm liegt auf ihrer ebenen Fläche. Sie wird in der Höhe ${x} cm parallel dazu durchgeschnitten.`, 'Berechne den Flächeninhalt der Schnittfläche.', RUNDE), (p) => p * (r * r - x * x),
        [[(p) => p * (r - x) ** 2, KA], [(p) => p * r * r, CS], [(p) => p * x * x, SF]], hC1E, { einheit: 'cm²', nachweis: [WERT(`π · (${r}² − ${x}²)`)] }); },
    () => { const liste = mische([['Eine schiefe Pyramide hat das Volumen 1⁄3 · G · h_K.', true], ['Zwei Pyramiden mit gleicher Grundfläche und gleicher Körperhöhe haben das gleiche Volumen.', true], ['Eine Halbkugel hat dasselbe Volumen wie ein Zylinder mit h_K = r, aus dem ein Kegel ausgefräst ist.', true],
        ['Zwei Körper mit gleicher Höhe und gleicher Grundfläche haben immer das gleiche Volumen.', false, CS], ['Ein schiefer Kegel hat ein kleineres Volumen als der gerade Kegel mit gleicher Grundfläche und Körperhöhe.', false, CS], ['Bei einer schiefen Pyramide rechnet man mit der längsten Seitenkante statt mit der Körperhöhe.', false, CS]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen zum Satz von Cavalieri.', AUFTRAG_AUSSAGEN(liste)), liste, hC1E, {}); },
    () => { const r = zz(3, 6), l = zz(8, 15), al = wahl([50, 55, 60, 65, 70]);
      return zp(Z(`Bei einem schiefen Kegel mit r = ${r} cm ist die Strecke vom Mittelpunkt der Grundfläche zur Spitze ${l} cm lang und um ${al}° gegen die Grundfläche geneigt.`, 'Berechne das Volumen.', ENDE), (p) => kV(p, r, l * sinG(al)),
        [[(p) => kV(p, r, l), CS], [(p) => zV(p, r, l * sinG(al)), KD], [(p) => kV(p, r, l * cosG(al)), KV]], hC1E, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · ${l} · sin ${al}° : 3`)] }); },
  ]);

  // ================= T1: Volumen zusammengesetzter Körper =================
  const hT1F = H('F', 'Zerlege den zusammengesetzten Körper in Teilkörper. Rechne jedes Volumen einzeln und zähle zusammen.',
    ['Zylinder 50 cm³ und Kegel 12 cm³: V = 50 + 12 = 62 cm³.', 'Zylinder r = 2 cm, h_K = 4 cm: V = π · 2² · 4 ≈ 50,3 cm³.'],
    'Fahre mit dem Finger die Grenze zwischen den Teilkörpern nach.');
  S(T1, 'F', [
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6), Vz = r1(zV(P, r, h)), Vk = r1(kV(P, r, hk));
      return TR(luecken(Z('Der Körper besteht aus einem Zylinder und einem Kegel.', `Der Zylinder hat V ≈ ${n2t(Vz)} cm³.`, `Der Kegel hat V ≈ ${n2t(Vk)} cm³.`, 'Berechne das Volumen des ganzen Körpers.', 'V ≈ {{V}} cm³'),
        { V: lk(L1(r1(Vz + Vk)), [[L1(r1(Vz - Vk)), HA], [L1(r1(2 * (Vz + Vk))), FV]]) }, hT1F, { bild: turm(r, h, hk), nachweis: [RG(`${n2t(Vz)} + ${n2t(Vk)} = {{V}}`)] })); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return aw(Z('Der Körper ist aus zwei Teilkörpern zusammengesetzt.', 'Gib die beiden Teilkörper an.'), [opt('Zylinder und Kegel', true), opt('Zylinder und Pyramide', false, KW), opt('Quader und Kegel', false, KW)], hT1F,
        { bild: turm(r, h, hk, { masse: false }), nachweis: [FREI('Unten steht ein Zylinder mit zwei Kreisen, oben ein Kegel mit Spitze.')] }); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return zp(Z('Berechne das Volumen des Zylinders unten.', 'V = π · r² · h_K', RUNDE), (p) => zV(p, r, h), [[(p) => zV(p, r, h + hk), SF], [(p) => p * r * h, RQ]], hT1F,
        { einheit: 'cm³', bild: turm(r, h, hk), nachweis: [ZYL('V', { r, h })] }); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = wahl([3, 6]);
      return zp(Z('Berechne das Volumen des Kegels oben.', 'V = π · r² · h_K : 3', RUNDE), (p) => kV(p, r, hk), [[(p) => zV(p, r, hk), KD], [(p) => kV(p, r, h + hk), SF]], hT1F,
        { einheit: 'cm³', bild: turm(r, h, hk), nachweis: [KEG('V', { r, h: hk })] }); },
    () => { const r = zz(2, 3), h = zz(4, 6);
      return bildkarten(Z('Ein Körper besteht aus einem Zylinder und einer Halbkugel.', 'Kreuze diesen Körper an.'), [[silo(r, h, 'cm', false), true], [turm(r, h, 3, { masse: false }), false, KW], [bau([kegT([0, 0], 0, r, h, { kopf: true }), halbT([0, 0], h, r)], [], 'cm'), false, KW]], hT1F,
        { nachweis: [FREI('Der Zylinder hat einen geraden Mantel, die Halbkugel ist oben rund gewölbt.')] }); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return aw(Z('Ein Kegel sitzt als Dach auf einem Zylinder.', 'Gib an, wie du das Volumen des ganzen Körpers bekommst.'), [opt('Ich zähle beide Volumen zusammen.', true), opt('Ich ziehe das Volumen des Kegels ab.', false, HA), opt('Ich nehme beide Volumen miteinander mal.', false, FV)], hT1F,
        { bild: turm(r, h, hk, { masse: false }), nachweis: [FREI('Der Kegel kommt zum Zylinder dazu. Die Volumen der Teilkörper werden addiert.')] }); },
  ]);
  const hT1G = H('G', 'Rechne jeden Teilkörper einzeln und addiere. Eine Halbkugel hat das halbe Volumen der Kugel: V = 2⁄3 · π · r³.',
    ['Zylinder r = 2 cm, h_K = 5 cm mit Kegel h_K = 3 cm: V = π · 2² · 5 + 1⁄3 · π · 2² · 3 ≈ 75,4 cm³.', 'Halbkugel r = 3 cm: V = 2⁄3 · π · 3³ ≈ 56,5 cm³.'],
    'Schreibe zu jedem Teilkörper eine eigene Zeile. Zähle erst am Ende zusammen.');
  S(T1, 'G', [
    () => { const r = zz(2, 4), h = zz(8, 13);
      return zp(Z('Eine Eistüte besteht aus einem Kegel und einer Halbkugel.', 'Berechne das Volumen des ganzen Körpers.', ENDE), (p) => kV(p, r, h) + uV(p, r) / 2, [[(p) => kV(p, r, h) + uV(p, r), HK], [(p) => zV(p, r, h) + uV(p, r) / 2, KD], [(p) => kV(p, r, h), SS]], hT1G,
        { einheit: 'cm³', bild: tuete(r, h), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 4), h = zz(5, 12);
      return zp(Z('Ein Silo besteht aus einem Zylinder und einer Halbkugel.', 'Berechne das Volumen des Silos.', ENDE), (p) => zV(p, r, h) + uV(p, r) / 2, [[(p) => zV(p, r, h) + uV(p, r), HK], [(p) => zV(p, r, h), SS], [(p) => zV(p, r, h + r), FV]], hT1G,
        { einheit: 'm³', bild: silo(r, h), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 5), h = zz(4, 9), hk = zz(3, 7);
      return zp(Z('Ein Turm besteht aus einem Zylinder und einem Kegel.', 'Berechne das Volumen des Turms.', ENDE), (p) => zV(p, r, h) + kV(p, r, hk), [[(p) => zV(p, r, h) + zV(p, r, hk), KD], [(p) => zV(p, r, h), SS], [(p) => kV(p, r, h + hk), FV]], hT1G,
        { einheit: 'm³', bild: turm(r, h, hk, { e: 'm' }), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 4), h = zz(5, 10), k = kind(), falsch = r1(zV(P, r, h) + uV(P, r)), richtig = r1(zV(P, r, h) + uV(P, r) / 2);
      return TR(ur(Z('Ein Silo besteht aus einem Zylinder und einer Halbkugel.', `${k} rechnet: V = π · ${r}² · ${h} + 4⁄3 · π · ${r}³ ≈ ${n2t(falsch)} m³`, 'Beurteile die Rechnung.'), falsch, richtig, HK, [[r1(zV(P, r, h)), SS]], hT1G,
        { term: `π · ${r}² · ${h} + 2⁄3 · π · ${r}³`, einheit: 'm³', bild: silo(r, h) })); },
    () => { const ra = zz(3, 5), ha = zz(2, 4), rb = ra - zz(1, 2), hb = zz(4, 8);
      return zp(Z('Der Körper besteht aus zwei Zylindern.', 'Berechne sein Volumen.', ENDE), (p) => zV(p, ra, ha) + zV(p, rb, hb), [[(p) => zV(p, ra, ha + hb), FV], [(p) => zV(p, ra, ha) - zV(p, rb, hb), HA], [(p) => zV(p, ra, ha), SS]], hT1G,
        { einheit: 'cm³', bild: stufen(ra, ha, rb, hb), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 4), h = zz(5, 9);
      return aw(Z('Ein Silo besteht aus einem Zylinder und einer Halbkugel.', 'Gib die passende Rechnung für das Volumen an.'),
        [opt(`π · ${r}² · ${h} + 2⁄3 · π · ${r}³`, true), opt(`π · ${r}² · ${h} + 4⁄3 · π · ${r}³`, false, HK), opt(`π · ${r}² · ${h} + 2 · π · ${r}²`, false, VO)], hT1G,
        { bild: silo(r, h), nachweis: [FREI('Zylinder: π · r² · h_K. Halbkugel: die Hälfte von 4⁄3 · π · r³, also 2⁄3 · π · r³.')] }); },
  ]);
  const hT1M = H('M', 'Teile addierst du, Hohlräume ziehst du ab. Schreibe zuerst auf, aus welchen Teilkörpern der Körper besteht und welche fehlen.',
    'Skizziere die Teilkörper einzeln nebeneinander. Markiere Hohlräume farbig, damit du sie abziehst.');
  S(T1, 'M', [
    () => { const a = wahl([6, 8, 10]), r = wahl([1, 1.5, 2]);
      return zp(Z('Durch einen Würfel wird von oben nach unten ein zylinderförmiges Loch gebohrt.', 'Berechne das Volumen des Körpers.', ENDE), (p) => a ** 3 - zV(p, r, a), [[(p) => a ** 3 + zV(p, r, a), HA], [(p) => a ** 3 - zV(p, 2 * r, a), RD], [() => a ** 3, SS]], hT1M,
        { einheit: 'cm³', bild: bohrung(a, r), nachweis: [KOE('V')] }); },
    () => { const ra = zz(5, 10), w = wahl([0.5, 1, 1.5, 2]), ri = ra - w;
      return zp(Z(`Eine Hohlkugel hat außen den Radius ${ra} cm. Ihre Wand ist ${n2t(w)} cm dick.`, 'Berechne das Volumen des Materials.', ENDE), (p) => uV(p, ra) - uV(p, ri), [[(p) => uV(p, w), FV], [(p) => uV(p, ra), SS], [(p) => uV(p, ra) + uV(p, ri), HA]], hT1M,
        { einheit: 'cm³', nachweis: [KUG('V', { r: ra, innen: ri })] }); },
    () => { const r = zz(2, 5), h = zz(4, 10);
      return zp(Z('Aus einem Zylinder wird ein Kegel mit gleicher Grundfläche und gleicher Höhe ausgefräst.', 'Berechne das Volumen des Restkörpers.', ENDE), (p) => (2 * zV(p, r, h)) / 3, [[(p) => kV(p, r, h), SF], [(p) => (4 * zV(p, r, h)) / 3, HA], [(p) => zV(p, r, h), SS]], hT1M,
        { einheit: 'cm³', bild: fraesK(r, h), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 4), h = zz(5, 12);
      return zp(Z('Ein Tank besteht aus einem Zylinder und zwei Halbkugeln.', 'Berechne das Volumen des Tanks.', ENDE), (p) => zV(p, r, h) + uV(p, r), [[(p) => zV(p, r, h) + uV(p, r) / 2, SS], [(p) => zV(p, r, h) + 2 * uV(p, r), HK], [(p) => zV(p, r, h + 2 * r), FV]], hT1M,
        { einheit: 'm³', bild: kapsel(r, h, 'm'), nachweis: [KOE('V')] }); },
    () => { const r = zz(2, 4), h = zz(5, 9), hk = zz(3, 6), di = wahl([0.5, 0.7, 0.8]);
      return zp(Z(`Eine Spielfigur aus Holz besteht aus einem Zylinder und einem Kegel. Das Holz hat die Dichte ${n2t(di)} g pro cm³.`, 'Berechne die Masse der Figur in Gramm.', ENDE), (p) => (zV(p, r, h) + kV(p, r, hk)) * di,
        [[(p) => zV(p, r, h) + kV(p, r, hk), DI], [(p) => (zV(p, r, h) + kV(p, r, hk)) / di, FU], [(p) => (zV(p, r, h) + zV(p, r, hk)) * di, KD]], hT1M, { einheit: 'g', bild: turm(r, h, hk), nachweis: [KOE('V', null, { mal: di })] }); },
    () => { const r = zz(2, 4), hk = wahl([3, 6]), h = zz(5, 10), V = Math.round(zV(P, r, h) + kV(P, r, hk));
      return zp(Z(`Ein Futtersilo besteht aus einem Zylinder mit r = ${r} m und einem Kegel als Auslauf darunter. Der Kegel ist ${hk} m hoch, das ganze Silo fasst ${V} m³.`, 'Berechne die Höhe des Zylinders.', ENDE), (p) => (V - kV(p, r, hk)) / (p * r * r),
        [[(p) => V / (p * r * r), SS], [(p) => (V - zV(p, r, hk)) / (p * r * r), KD], [(p) => (V - kV(p, r, hk)) / (p * r * r) + hk, SF]], hT1M, { einheit: 'm', nachweis: [WERT(`(${V} − π · ${r}² · ${hk} : 3) : (π · ${r}²)`)] }); },
  ]);
  const hT1E = H('E', 'Ein Drehkörper entsteht, wenn sich eine Fläche um eine Achse dreht: Ein Rechteck ergibt einen Zylinder, ein rechtwinkliges Dreieck einen Kegel. Skizziere den Achsenschnitt und lies die Maße der Teilkörper ab.');
  S(T1, 'E', [
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
      return zp(Z(`Ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm dreht sich um seine Hypotenuse. Es entsteht ein Doppelkegel.`, 'Berechne das Volumen dieses Drehkörpers. Der gemeinsame Radius ist die Höhe des Dreiecks auf der Hypotenuse.', ENDE), (p) => (p * ((a * b) / c) ** 2 * c) / 3,
        [[(p) => kV(p, a, b), SF], [(p) => kV(p, a, b) + kV(p, b, a), FV], [(p) => p * ((a * b) / c) ** 2 * c, KD]], hT1E, { einheit: 'cm³', nachweis: [WERT(`π · (${a} · ${b} : ${c})² · ${c} : 3`)] }); },
    () => { const r = zz(3, 8), h = zz(6, 15);
      return zp(Z(`In einen Kegel mit r = ${r} cm und h_K = ${h} cm ist eine quadratische Pyramide einbeschrieben: Ihre Ecken liegen auf dem Grundkreis, die Spitzen fallen zusammen.`, 'Berechne das Volumen zwischen Kegel und Pyramide.', ENDE), (p) => kV(p, r, h) - (2 * r * r * h) / 3,
        [[(p) => kV(p, r, h) - (4 * r * r * h) / 3, GS], [(p) => kV(p, r, h) - (r * r * h) / 3, RD], [() => (2 * r * r * h) / 3, SF]], hT1E, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · ${h} : 3 − (${r} · √2)² · ${h} : 3`)] }); },
    () => { const r = zz(2, 5), c = zz(3, 7), a = c + zz(2, 6);
      return zp(Z(`Ein rechtwinkliges Trapez hat die parallelen Seiten a = ${a} cm und c = ${c} cm und die Höhe ${r} cm. Es dreht sich um die Seite a.`, 'Berechne das Volumen des Drehkörpers. Er besteht aus einem Zylinder und einem Kegel.', ENDE), (p) => zV(p, r, c) + kV(p, r, a - c),
        [[(p) => zV(p, r, c) + zV(p, r, a - c), KD], [(p) => zV(p, r, c) + kV(p, r, a), SS], [(p) => zV(p, r, a) + kV(p, r, c), FV]], hT1E, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · ${c} + π · ${r}² · (${a} − ${c}) : 3`)] }); },
    () => { const r = zz(2, 8);
      return zp(Z(`Eine Kugel mit r = ${r} cm passt genau in eine zylinderförmige Dose: Sie berührt Boden, Deckel und Mantel.`, 'Berechne das Volumen der Luft, die in der Dose bleibt.', ENDE), (p) => zV(p, r, 2 * r) - uV(p, r),
        [[(p) => zV(p, r, r) - uV(p, r) > 0 ? zV(p, r, r) - uV(p, r) : null, RD], [(p) => uV(p, r), SF], [(p) => zV(p, r, 2 * r), SS]], hT1E, { einheit: 'cm³', nachweis: [WERT(`π · ${r}² · 2 · ${r} − 4⁄3 · π · ${r}³`)] }); },
    () => { const a = wahl([4, 6, 8, 10, 12]);
      return zp(Z(`Aus einem Holzwürfel mit der Kante ${a} cm wird der größtmögliche Zylinder gedreht.`, 'Berechne, wie viel Prozent des Holzes als Abfall anfallen.', ENDE), (p) => (1 - p / 4) * 100,
        [[(p) => (p / 4) * 100, SF], [(p) => a ** 3 - zV(p, a / 2, a), SF]], hT1E, { einheit: '%', nachweis: [WERT(`(${a}³ − π · (${a} : 2)² · ${a}) : ${a}³ · 100`)] }); },
    () => aw(Z('Ein Kegel, eine Halbkugel und ein Zylinder haben denselben Radius r. Kegel und Zylinder haben die Körperhöhe r.', 'Begründe, in welchem Verhältnis die drei Volumen stehen.'),
      [opt('1 : 2 : 3, denn die Volumen sind 1⁄3 · π · r³, 2⁄3 · π · r³ und π · r³.', true), opt('1 : 2 : 4, denn die Halbkugel ist doppelt und der Zylinder viermal so groß.', false, K43),
        opt('1 : 1 : 3, denn Kegel und Halbkugel haben beide ein Drittel.', false, HK), opt('1 : 4 : 3, denn die Kugel hat 4⁄3 · π · r³.', false, HK)], hT1E,
      { nachweis: [FREI('Kegel: 1⁄3 · π · r² · r. Halbkugel: 2⁄3 · π · r³. Zylinder: π · r² · r. Das Verhältnis ist 1 : 2 : 3.')] }),
  ]);

  // ================= T2: Oberflächeninhalt zusammengesetzter Körper =================
  const hT2F = H('F', 'Zur Oberfläche gehört nur, was außen liegt. Wo zwei Teilkörper aneinanderstoßen, sieht man die Flächen nicht mehr.',
    ['Zylinder mit Kegel als Dach: außen liegen der Boden, der Mantel des Zylinders und der Mantel des Kegels.', 'Boden 12,6 cm², Mäntel 50,3 cm² und 22,7 cm²: O = 12,6 + 50,3 + 22,7 = 85,6 cm².'],
    'Stell dir vor, du malst den Körper an. Alles, was Farbe bekommt, gehört zur Oberfläche.');
  S(T2, 'F', [
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return aw(Z('Der Kegel steht fest auf dem Zylinder.', 'Eine Fläche des Kegels liegt nicht mehr außen.', 'Gib diese Fläche an.'), [opt('die Grundfläche des Kegels', true), opt('der Mantel des Kegels', false, KL), opt('der Mantel des Zylinders', false, KL)], hT2F,
        { bild: turm(r, h, hk, { masse: false }), nachweis: [FREI('Der Kegel steht mit seiner Grundfläche auf dem Deckel des Zylinders. Beide Kreise liegen innen.')] }); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return aw(Z('Der Körper besteht aus einem Zylinder und einem Kegel.', 'Gib an, aus wie vielen Flächen seine Oberfläche besteht.'), [opt('aus 3 Flächen', true), opt('aus 4 Flächen', false, KL), opt('aus 5 Flächen', false, KL)], hT2F,
        { bild: turm(r, h, hk, { masse: false }), nachweis: [FREI('Außen liegen der Boden, der Mantel des Zylinders und der Mantel des Kegels: 3 Flächen.')] }); },
    () => { const [r, hk, s] = wahl(KEGEL_F), h = zz(4, 8), B = r1(P * r * r), Mz = r1(zM(P, r, h)), Mk = r1(kM(P, r, s));
      return TR(luecken(Z(`Der Boden ist ${n2t(B)} cm² groß.`, `Der Mantel des Zylinders ist ${n2t(Mz)} cm² groß.`, `Der Mantel des Kegels ist ${n2t(Mk)} cm² groß.`, 'Berechne den Oberflächeninhalt des Körpers.', 'O ≈ {{O}} cm²'),
        { O: lk(L1(r1(B + Mz + Mk)), [[L1(r1(3 * B + Mz + Mk)), KL], [L1(r1(Mz + Mk)), GV]]) }, hT2F, { bild: turm(r, h, hk, { masse: false }), nachweis: [RG(`${n2t(B)} + ${n2t(Mz)} + ${n2t(Mk)} = {{O}}`)] })); },
    () => { const r = zz(2, 3), h = zz(4, 6);
      return aw(Z('Der Körper besteht aus einem Zylinder und einer Halbkugel.', 'Manche Flächen liegen außen.', 'Gib genau diese Flächen an.'), [opt('Boden, Mantel und Wölbung', true), opt('Boden, Deckel, Mantel und Wölbung', false, KL), opt('nur Mantel und Wölbung', false, GV)], hT2F,
        { bild: silo(r, h, 'cm', false), nachweis: [FREI('Der Deckel des Zylinders und die ebene Fläche der Halbkugel liegen aufeinander. Außen bleiben Boden, Mantel und Wölbung.')] }); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return zp(Z('Berechne den Mantel des Zylinders unten.', 'M = 2 · π · r · h_K', RUNDE), (p) => zM(p, r, h), [[(p) => zM(p, r, h + hk), SF], [(p) => p * r * h, FV], [(p) => zV(p, r, h), VO]], hT2F,
        { einheit: 'cm²', bild: turm(r, h, hk), nachweis: [ZYL('M', { r, h })] }); },
    () => { const [r, hk, s] = wahl(KEGEL_F), h = zz(4, 8);
      return zp(Z('Berechne den Mantel des Kegels oben.', 'M = π · r · s', RUNDE), (p) => kM(p, r, s), [[(p) => kM(p, r, h), SF], [(p) => 2 * kM(p, r, s), M2], [(p) => kO(p, r, s), KL]], hT2F,
        { einheit: 'cm²', bild: turm(r, h, hk, { s }), nachweis: [KEG('M', { r, s })] }); },
  ]);
  const hT2G = H('G', 'Schreibe alle Flächen auf, die außen liegen, und addiere sie. Die Klebefläche zwischen zwei Teilkörpern zählt nicht.',
    ['Silo r = 2 m, h_K = 5 m: O = π · 2² + 2 · π · 2 · 5 + 2 · π · 2² ≈ 100,5 m².', 'Eistüte r = 3 cm, s = 5 cm: O = π · 3 · 5 + 2 · π · 3² ≈ 103,7 cm².'],
    'Hake im Bild jede Fläche ab, die du schon gerechnet hast.');
  S(T2, 'G', [
    () => { const r = zz(2, 4), h = zz(5, 12);
      return zp(Z('Ein Silo besteht aus einem Zylinder und einer Halbkugel.', 'Berechne den Oberflächeninhalt mit Boden.', ENDE), (p) => p * r * r + zM(p, r, h) + 2 * p * r * r, [[(p) => zO(p, r, h) + 2 * p * r * r, KL], [(p) => zM(p, r, h) + 2 * p * r * r, GV], [(p) => p * r * r + zM(p, r, h) + 4 * p * r * r, HK]], hT2G,
        { einheit: 'm²', bild: silo(r, h), nachweis: [KOE('O')] }); },
    () => { const [r, h, s] = wahl(KEGEL.filter((k) => k[1] > k[0] && k[0] <= 6));
      return zp(Z('Eine Eistüte besteht aus einem Kegel und einer Halbkugel.', 'Berechne den Oberflächeninhalt des ganzen Körpers.', ENDE), (p) => kM(p, r, s) + 2 * p * r * r, [[(p) => kO(p, r, s) + 2 * p * r * r, KL], [(p) => kM(p, r, h) + 2 * p * r * r, HM], [(p) => kM(p, r, s) + 4 * p * r * r, HK]], hT2G,
        { einheit: 'cm²', bild: tuete(r, h, { s }), nachweis: [KOE('O')] }); },
    () => { const [r, hk, s] = wahl(KEGEL.filter((k) => k[0] <= 8)), h = zz(4, 10);
      return zp(Z('Ein Turm besteht aus einem Zylinder und einem Kegel.', 'Berechne den Oberflächeninhalt mit Boden.', ENDE), (p) => p * r * r + zM(p, r, h) + kM(p, r, s), [[(p) => zO(p, r, h) + kO(p, r, s), KL], [(p) => zM(p, r, h) + kM(p, r, s), GV], [(p) => p * r * r + zM(p, r, h) + kM(p, r, hk), HM]], hT2G,
        { einheit: 'm²', bild: turm(r, h, hk, { s, e: 'm' }), nachweis: [KOE('O')] }); },
    () => { const r = zz(2, 4), h = zz(5, 10), k = kind(), falsch = r1(zO(P, r, h) + 2 * P * r * r), richtig = r1(P * r * r + zM(P, r, h) + 2 * P * r * r);
      return TR(ur(Z('Ein Silo besteht aus einem Zylinder und einer Halbkugel.', `${k} zählt Boden, Deckel, Mantel und Wölbung zusammen.`, `${k} erhält O ≈ ${n2t(falsch)} m².`, 'Beurteile die Rechnung.'), falsch, richtig, KL, [[r1(zM(P, r, h) + 2 * P * r * r), GV]], hT2G,
        { term: `π · ${r}² + 2 · π · ${r} · ${h} + 2 · π · ${r}²`, einheit: 'm²', bild: silo(r, h) })); },
    () => { const r = zz(2, 4), h = zz(4, 7), hk = zz(3, 6);
      return aw(Z('Ein Kegel wird auf einen Zylinder geklebt.', 'Gib die Klebefläche an.'), [opt('der Kreis zwischen Zylinder und Kegel', true), opt('der Mantel des Kegels', false, KL), opt('der Boden des Zylinders', false, KL)], hT2G,
        { bild: turm(r, h, hk, { masse: false }), nachweis: [FREI('Die Teilkörper berühren sich am Deckel des Zylinders und an der Grundfläche des Kegels.')] }); },
    () => { const r = zz(2, 4), h = zz(5, 12);
      return zp(Z('Ein Silo wird außen gestrichen: die Wand und das Dach.', 'Der Boden wird nicht gestrichen.', 'Berechne die gestrichene Fläche.', ENDE), (p) => zM(p, r, h) + 2 * p * r * r, [[(p) => p * r * r + zM(p, r, h) + 2 * p * r * r, SF], [(p) => zM(p, r, h) + 4 * p * r * r, HK], [(p) => zM(p, r, h), SS]], hT2G,
        { einheit: 'm²', bild: silo(r, h), nachweis: [KOE('O', null, { ohneBoden: true })] }); },
  ]);
  const hT2M = H('M', 'Zur Oberfläche gehört alles, was man außen oder in einem Hohlraum berühren kann. Klebeflächen zählen nicht, die Wand einer Bohrung kommt dazu.',
    'Liste alle Flächen auf: außen, innen, oben, unten. Streiche die Flächen, die durch Kleben oder Bohren verschwinden.');
  S(T2, 'M', [
    () => { const a = wahl([6, 8, 10]), r = wahl([1, 1.5, 2]);
      return zp(Z('Durch einen Würfel wird von oben nach unten ein zylinderförmiges Loch gebohrt.', 'Berechne den Oberflächeninhalt des Körpers. Die Wand der Bohrung gehört dazu.', ENDE), (p) => 6 * a * a - 2 * p * r * r + zM(p, r, a),
        [[(p) => 6 * a * a - 2 * p * r * r, SS], [(p) => 6 * a * a + zM(p, r, a), HA], [(p) => 6 * a * a - zM(p, r, a), HA]], hT2M, { einheit: 'cm²', bild: bohrung(a, r), nachweis: [KOE('O')] }); },
    () => { const [r, hk, s] = wahl(KEGEL.filter((k) => k[0] <= 8)), h = zz(4, 10);
      return lueckenP(Z(`Im Heft: Ein Turm besteht aus einem Zylinder (r = ${r} m, h_K = ${h} m) und einem Kegel als Dach, der ${hk} m hoch ist.`, 'Skizziere den Turm. Berechne die Mantellinie des Dachs und den Oberflächeninhalt des Turms ohne Boden.', ENDE, 'Kontrollwerte: s = {{s}} m, O ≈ {{O}} m²'),
        { s: lk(s, [[r + hk, KA]]), O: LP((p) => zM(p, r, h) + kM(p, r, s), [[(p) => zM(p, r, h) + kM(p, r, hk), HM], [(p) => zO(p, r, h) + kO(p, r, s), KL], [(p) => p * r * r + zM(p, r, h) + kM(p, r, s), SF]]) }, hT2M,
        { nachweis: [KEG('s', { r, h: hk }, 's'), WERT(`2 · π · ${r} · ${h} + π · ${r} · √(${r}² + ${hk}²)`, 'O')] }); },
    () => { const [r, h, s] = wahl(KEGEL.filter((k) => k[0] <= 8));
      return zp(Z('Aus einem Zylinder wird ein Kegel mit gleicher Grundfläche und gleicher Höhe ausgefräst.', 'Berechne den Oberflächeninhalt des Restkörpers.', ENDE), (p) => p * r * r + zM(p, r, h) + kM(p, r, s),
        [[(p) => zO(p, r, h) + kM(p, r, s), KL], [(p) => zO(p, r, h) - kM(p, r, s), HA], [(p) => p * r * r + zM(p, r, h) + kM(p, r, h), HM]], hT2M, { einheit: 'cm²', bild: fraesK(r, h), nachweis: [KOE('O')] }); },
    () => { const r = zz(2, 4), h = zz(5, 12);
      return zp(Z('Ein Tank besteht aus einem Zylinder und zwei Halbkugeln.', 'Berechne seinen Oberflächeninhalt.', ENDE), (p) => zM(p, r, h) + uO(p, r), [[(p) => zO(p, r, h) + uO(p, r), KL], [(p) => zM(p, r, h) + uO(p, r) / 2, SS], [(p) => zM(p, r, h) + 2 * uO(p, r), HK]], hT2M,
        { einheit: 'm²', bild: kapsel(r, h, 'm'), nachweis: [KOE('O')] }); },
    () => { const ra = zz(5, 10), w = wahl([1, 2]), ri = ra - w;
      return zp(Z(`Eine Hohlkugel mit dem Außenradius ${ra} cm und der Wandstärke ${w} cm wird halbiert. Es entsteht eine Schale.`, 'Berechne den gesamten Oberflächeninhalt der Schale: außen, innen und der Rand.', ENDE), (p) => 2 * p * ra * ra + 2 * p * ri * ri + p * (ra * ra - ri * ri),
        [[(p) => 2 * p * ra * ra + 2 * p * ri * ri, SS], [(p) => 2 * p * ra * ra + p * ra * ra, HA], [(p) => 4 * p * ra * ra + 4 * p * ri * ri, HK]], hT2M, { einheit: 'cm²', nachweis: [WERT(`2 · π · ${ra}² + 2 · π · ${ri}² + π · (${ra}² − ${ri}²)`)] }); },
    () => { const r = wahl([3, 6]), [h1, h2] = r === 3 ? [4, wahl([6, 8, 10])] : [8, wahl([4.5, 10, 12])];
      return zp(Z('Zwei Kegel sind an ihren Grundflächen zu einem Doppelkegel zusammengesetzt.', 'Berechne seinen Oberflächeninhalt.', ENDE), (p) => kM(p, r, hyp(r, h1)) + kM(p, r, hyp(r, h2)),
        [[(p) => kO(p, r, hyp(r, h1)) + kO(p, r, hyp(r, h2)), KL], [(p) => kM(p, r, h1) + kM(p, r, h2), HM], [(p) => kM(p, r, hyp(r, h1 + h2)), FV]], hT2M, { einheit: 'cm²', bild: doppel(r, h1, h2), nachweis: [KOE('O')] }); },
  ]);
  const hT2E = H('E', 'Skizziere den Achsenschnitt des Körpers. Jede Linie des Schnitts erzeugt beim Drehen eine Fläche: eine waagrechte einen Kreis oder Kreisring, eine senkrechte einen Zylindermantel, eine schräge einen Kegelmantel.');
  S(T2, 'E', [
    () => { const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), rho = (a * b) / c;
      return lueckenP(Z(`Im Heft: Ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm dreht sich um seine Hypotenuse.`, 'Skizziere den Drehkörper (Doppelkegel). Berechne seinen Radius, seinen Oberflächeninhalt und sein Volumen.', ENDE, 'Kontrollwerte: r ≈ {{r}} cm, O ≈ {{O}} cm², V ≈ {{V}} cm³'),
        { r: LP(() => rho, [[c / 2, FV]]), O: LP((p) => p * rho * (a + b), [[(p) => p * rho * c, SF], [(p) => p * rho * (a + b) + 2 * p * rho * rho, KL]]), V: LP((p) => (p * rho * rho * c) / 3, [[(p) => p * rho * rho * c, KD]]) }, hT2E,
        { nachweis: [WERT(`${a} · ${b} : ${c}`, 'r'), WERT(`π · (${a} · ${b} : ${c}) · (${a} + ${b})`, 'O'), WERT(`π · (${a} · ${b} : ${c})² · ${c} : 3`, 'V')] }); },
    () => { const r = zz(2, 5), h = r + zz(1, 5);
      return zp(Z('Aus einem Zylinder wird von oben eine Halbkugel mit dem Radius des Zylinders ausgefräst.', 'Berechne den Oberflächeninhalt des Restkörpers.', ENDE), (p) => p * r * r + zM(p, r, h) + 2 * p * r * r,
        [[(p) => zO(p, r, h) + 2 * p * r * r, KL], [(p) => zO(p, r, h) - 2 * p * r * r, HA], [(p) => p * r * r + zM(p, r, h) + 4 * p * r * r, HK]], hT2E, { einheit: 'cm²', bild: fraesH(r, h), nachweis: [KOE('O')] }); },
    () => { const a = wahl([4, 6, 8, 10]), r = a / 2;
      return zp(Z(`Auf einem Würfel mit der Kante ${a} cm sitzt eine Halbkugel, die genau auf die Deckfläche passt (r = ${r} cm).`, 'Berechne den Oberflächeninhalt des Körpers.', ENDE), (p) => 6 * a * a + p * r * r,
        [[(p) => 6 * a * a + 2 * p * r * r, KL], [(p) => 6 * a * a + 3 * p * r * r, KL], [(p) => 5 * a * a + 2 * p * r * r, FV]], hT2E,
        { einheit: 'cm²', nachweis: [WERT(`6 · ${a}² − π · ${n2t(r)}² + 2 · π · ${n2t(r)}²`)] }); },
    () => { const [r, h, s] = wahl([[6, 8, 10], [12, 16, 20], [8, 6, 10], [8, 15, 17], [12, 5, 13]]);
      return zp(Z(`Ein Kegel mit r = ${r} cm und h_K = ${h} cm wird auf halber Höhe parallel zur Grundfläche durchgeschnitten. Die Spitze wird entfernt.`, 'Berechne den Oberflächeninhalt des Körpers, der übrig bleibt.', ENDE), (p) => p * r * r + p * (r / 2) ** 2 + 0.75 * kM(p, r, s),
        [[(p) => p * r * r + 0.75 * kM(p, r, s), SS], [(p) => p * r * r + p * (r / 2) ** 2 + 0.5 * kM(p, r, s), FV], [(p) => 0.75 * kO(p, r, s), FV]], hT2E,
        { einheit: 'cm²', nachweis: [WERT(`π · ${r}² + π · (${r} : 2)² + π · ${r} · ${s} − π · (${r} : 2) · (${s} : 2)`)] }); },
    () => { const r = zz(2, 4), h = zz(5, 12), O = Math.round(zM(P, r, h) + 2 * P * r * r);
      return zp(Z(`Ein Silo besteht aus einem Zylinder mit r = ${r} m und einer Halbkugel als Dach. Wand und Dach sind zusammen ${O} m² groß.`, 'Berechne die Höhe des Zylinders.', ENDE), (p) => (O - 2 * p * r * r) / (2 * p * r),
        [[(p) => O / (2 * p * r), SS], [(p) => (O - 3 * p * r * r) / (2 * p * r), SF], [(p) => (O - 4 * p * r * r) / (2 * p * r) > 0 ? (O - 4 * p * r * r) / (2 * p * r) : null, HK]], hT2E, { einheit: 'm', nachweis: [WERT(`(${O} − 2 · π · ${r}²) : (2 · π · ${r})`)] }); },
    () => { const liste = mische([['Klebt man zwei Körper zusammen, dann ist die Oberfläche kleiner als die Summe der beiden Oberflächen.', true], ['Bohrt man ein Loch ganz durch einen Würfel, dann kann die Oberfläche größer werden.', true], ['Beim Zusammenkleben bleibt das Volumen die Summe der Teilvolumen.', true],
        ['Klebt man zwei Körper zusammen, dann addieren sich ihre Oberflächen.', false, KL], ['Bohrt man ein Loch in einen Körper, dann wird seine Oberfläche immer kleiner.', false, HA], ['Beim Zusammenkleben geht die Klebefläche genau einmal verloren.', false, KL]]).slice(0, 4);
      if (!liste.some((x) => x[1]) || liste.every((x) => x[1])) return null;
      return aussagen(Z('Prüfe die Aussagen über zusammengesetzte Körper.', AUFTRAG_AUSSAGEN(liste)), liste, hT2E, {}); },
  ]);

  // ================= P1: Prüfungsaufgaben =================
  const hP1F = H('F', 'Lies zuerst, welcher Körper es ist und was gesucht ist. Nimm dann die Formel aus dem Auftrag und setze die Zahlen aus dem Bild ein.',
    ['Kegel r = 3 cm, h_K = 4 cm: V = π · 3² · 4 : 3 ≈ 37,7 cm³.', 'Kugel r = 3 cm: V = 4 : 3 · π · 3³ ≈ 113,1 cm³.'],
    'Schreibe die Formel ab und ersetze jeden Buchstaben durch seine Zahl. Tippe dann alles in einem Zug ein.');
  S(P1, 'F', [
    () => { const [r, h] = wahl(KEGEL_F);
      return zp(Z('Eine Eistüte hat die Form eines Kegels.', 'Berechne ihr Volumen.', 'V = π · r² · h_K : 3', RUNDE), (p) => kV(p, r, h), [[(p) => zV(p, r, h), KD], [(p) => (p * r * h) / 3, RQ]], hP1F,
        { einheit: 'cm³', bild: kegBild(r, h, 'cm', { zeige: 'rh', kopf: true }), nachweis: [KEG('V', { r, h })] }); },
    () => { const r = zz(2, 6);
      return zp(Z('Berechne das Volumen der Kugel.', 'V = 4 : 3 · π · r³', RUNDE), (p) => uV(p, r), [[(p) => (4 / 3) * p * r * r, K23], [(p) => p * r ** 3, K43]], hP1F,
        { einheit: 'cm³', bild: kugBild(r), nachweis: [KUG('V', { r })] }); },
    () => { const [r, h, s] = wahl(KEGEL_F);
      return TR(luecken(Z('Berechne die Mantellinie s des Kegels.', `s² = ${r}² + ${h}² = {{q}}`, 's = {{s}} cm'), { q: lk(s * s, [[r + h, KA]]), s: lk(s, [[r + h, KA], [s * s, PW]]) }, hP1F,
        { bild: kegBild(r, h, 'cm', { zeige: 'rhs', frage: 's', dreieck: true }), nachweis: [RG(`${r}² + ${h}² = {{q}}`, '√{{q}} = {{s}}'), KEG('s', { r, h }, 's')] })); },
    () => { const r = zz(3, 5), h = zz(8, 12);
      return zp(Z('Eine Dose hat die Form eines Zylinders.', 'Berechne ihr Volumen.', 'V = π · r² · h_K', RUNDE), (p) => zV(p, r, h), [[(p) => p * r * h, RQ], [(p) => zM(p, r, h), VO]], hP1F,
        { einheit: 'cm³', bild: zylBild(r, h, 'cm'), nachweis: [ZYL('V', { r, h })] }); },
    () => { const [a, h] = wahl(TRIPEL.filter(([x, y]) => (x * x * y) % 3 === 0 && x <= 18));
      return luecken(Z('Die Grundfläche der Pyramide ist ein Quadrat.', 'Berechne das Volumen der Pyramide.', `V = ${a} · ${a} · ${h} : 3 = {{V}} cm³`), { V: lk((a * a * h) / 3, [[a * a * h, DV], [(a * a * h) / 2, DV]]) }, hP1F,
        { bild: pyrBild(quadrat(a), h, 'cm'), nachweis: [RG(`${a} · ${a} · ${h} : 3 = {{V}}`), PYR('V', { grund: 'quadrat', a, hK: h }, 'V')] }); },
    () => { const [r, h] = wahl(KEGEL_F);
      return aw(Z('Das Bild zeigt einen Kegel.', 'Kreuze die Formel für sein Volumen an.'), [opt('V = π · r² · h_K : 3', true), opt('V = π · r² · h_K', false, KD), opt('V = 4 : 3 · π · r³', false, FV)], hP1F,
        { bild: kegBild(r, h, 'cm', { zeige: '' }), nachweis: [FREI('Der Kegel hat ein Drittel vom Volumen des Zylinders mit gleicher Grundfläche und Körperhöhe.')] }); },
  ]);
  const hP1G = H('G', 'Skizziere den Körper, trage Gegeben und Gesucht ein und suche die Formel auf dem Merkzettel. Achte darauf, ob der Radius oder der Durchmesser gegeben ist.',
    ['Kegel r = 3 cm, s = 5 cm: O = π · 3² + π · 3 · 5 ≈ 75,4 cm².', 'Kugel d = 10 cm: r = 5 cm. O = 4 · π · 5² ≈ 314,2 cm².'],
    'Unterstreiche im Text alle Zahlen. Schreibe zu jeder Zahl den passenden Buchstaben.');
  S(P1, 'G', [
    () => { const [r, h, s] = wahl(KEGEL.filter((k) => k[0] <= 9));
      return zp(Z('Berechne den Oberflächeninhalt des Kegels.', RUNDE), (p) => kO(p, r, s), [[(p) => kM(p, r, s), SS], [(p) => kO(p, r, h), HM], [(p) => p * r * r + 2 * kM(p, r, s), M2]], hP1G,
        { einheit: 'cm²', bild: kegBild(r, h, 'cm', { zeige: 'rs' }), nachweis: [KEG('O', { r, s })] }); },
    () => { const d = wahl([8, 10, 12, 14, 20, 22]);
      return zp(Z(`Ein Ball hat den Durchmesser d = ${d} cm.`, 'Berechne seinen Oberflächeninhalt.', RUNDE), (p) => uO(p, d / 2), [[(p) => uO(p, d), RD], [(p) => p * (d / 2) ** 2, 'kug-ein-kreis'], [(p) => uV(p, d / 2), VO]], hP1G,
        { einheit: 'cm²', bild: kugBild(d / 2, 'cm', { zeige: 'd' }), nachweis: [KUG('O', { d })] }); },
    () => { const d = wahl([2, 3, 4, 5, 6]), h = dez(10, 25);
      return zp(Z('Ein Sandhaufen hat die Form eines Kegels.', 'Berechne sein Volumen.', RUNDE), (p) => kV(p, d / 2, h), [[(p) => kV(p, d, h), RD], [(p) => zV(p, d / 2, h), KD]], hP1G,
        { einheit: 'm³', bild: kegBild(d / 2, h, 'm', { zeige: 'dh' }), nachweis: [KEG('V', { d, h })] }); },
    () => { const [a, h, hs] = wahl(TRIPEL.filter((t) => t[0] <= 18));
      return zg(Z('Die Grundfläche der Pyramide ist ein Quadrat.', 'Berechne zuerst die Seitenhöhe h_s.', 'Berechne dann den Oberflächeninhalt.'), a * a + 2 * a * hs, [[a * a + 2 * a * h, 'pyr-koerperhoehe-im-mantel'], [2 * a * hs, GV], [a * a + 4 * a * hs, 'pyr-dreieck-ganz']], hP1G,
        { einheit: 'cm²', bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], dreieck: true }), nachweis: [PYR('O', { grund: 'quadrat', a, hK: h })] }); },
    () => OHNE(aw(Z('Ein Fußball hat ungefähr den Durchmesser 22 cm.', 'Schätze sein Volumen ohne Taschenrechner.', 'Gib den passenden Wert an.'), [opt('etwa 5,6 Liter', true), opt('etwa 56 Liter', false, LI), opt('etwa 0,56 Liter', false, LI)], hP1G,
      { nachweis: [FREI('Mit r ≈ 1 dm und π ≈ 3: V ≈ 4 · 1,1³ ≈ 5 dm³, also etwa 5 Liter. Genau sind es rund 5,6 Liter.')] })),
    () => { const r = zz(2, 6), h = zz(4, 12), V = Math.round(kV(P, r, h));
      return zp(Z(`Ein Kegel hat r = ${r} cm und V = ${V} cm³.`, 'Berechne die Körperhöhe h_K.', RUNDE), (p) => (3 * V) / (p * r * r), [[(p) => V / (p * r * r), KD], [(p) => (3 * V) / (p * r), RQ]], hP1G,
        { einheit: 'cm', nachweis: [KEG('h', { r, V })] }); },
  ]);
  const hP1M = H('M', 'Prüfungsaufgaben haben mehrere Teile, die aufeinander aufbauen. Rechne mit dem genauen Zwischenergebnis weiter und runde erst am Ende.',
    'Skizziere, trage Gegeben und Gesucht ein und markiere rechtwinklige Teildreiecke. Prüfe jedes Zwischenergebnis mit dem Kontrollwert.');
  S(P1, 'M', [
    () => { const r = zz(4, 9), al = wahl([55, 60, 65, 70]), h = r * tanG(al), a = r * Math.SQRT2, hs = hyp(h, a / 2);
      return lueckenT(Z(`Im Heft: Bei einem Kegel mit r = ${r} cm sind die Mantellinien um ${al}° gegen die Grundfläche geneigt. In den Kegel ist eine quadratische Pyramide einbeschrieben: Ihre Ecken liegen auf dem Grundkreis, die Spitzen fallen zusammen.`,
        'Skizziere den Körper. Berechne die Körperhöhe, die Grundkante der Pyramide und den Oberflächeninhalt der Pyramide.', ENDE, 'Kontrollwerte: h_K ≈ {{h}} cm, a ≈ {{a}} cm, O ≈ {{O}} cm²'),
      { h: lr(h, [[r / tanG(al), FU], [r * sinG(al), KV]]), a: lr(a, [[2 * r, GS], [r, RD]]), O: lr(a * a + 2 * a * hs, [[a * a + 2 * a * h, 'pyr-koerperhoehe-im-mantel'], [2 * a * hs, GV]]) }, hP1M,
      { nachweis: [WERT(`${r} · tan ${al}°`, 'h'), WERT(`${r} · √2`, 'a'), WERT(`(${r} · √2)² + 2 · ${r} · √2 · √((${r} · tan ${al}°)² + (${r} · √2 : 2)²)`, 'O')] }); },
    () => { const [r, h, s] = wahl(KEGEL.filter((k) => k[1] > k[0] && k[0] <= 6));
      return lueckenP(Z('Der Körper besteht aus einem Kegel und einer Halbkugel.', 'Berechne die Mantellinie des Kegels, den Oberflächeninhalt und das Volumen des ganzen Körpers.', ENDE, 'a) s = {{s}} cm', 'b) O ≈ {{O}} cm²', 'c) V ≈ {{V}} cm³'),
        { s: lk(s, [[r + h, KA]]), O: LP((p) => kM(p, r, s) + 2 * p * r * r, [[(p) => kO(p, r, s) + 2 * p * r * r, KL], [(p) => kM(p, r, s) + 4 * p * r * r, HK]]), V: LP((p) => kV(p, r, h) + uV(p, r) / 2, [[(p) => kV(p, r, h) + uV(p, r), HK], [(p) => zV(p, r, h) + uV(p, r) / 2, KD]]) }, hP1M,
        { bild: tuete(r, h), nachweis: [RG(`√(${r}² + ${h}²) = {{s}}`), KOE('O', 'O'), KOE('V', 'V')] }); },
    () => { const r = zz(2, 6);
      return lueckenP(Z(`Eine Wachskugel mit r = ${r} cm wird eingeschmolzen. Aus dem Wachs wird ein Kegel mit demselben Radius gegossen.`, 'Berechne das Volumen der Kugel und die Körperhöhe des Kegels.', ENDE, 'a) V ≈ {{V}} cm³', 'b) h_K = {{h}} cm'),
        { V: LP((p) => uV(p, r), [[(p) => (4 / 3) * p * r * r, K23], [(p) => p * r ** 3, K43]]), h: lk(4 * r, [[(4 * r) / 3, KD], [r, FV]]) }, hP1M,
        { nachweis: [KUG('V', { r }, 'V'), RG(`3 · 4⁄3 · ${r}³ : ${r}² = {{h}}`)] }); },
    () => { const a = zz(4, 10), h = zz(5, 12);
      return lueckenT(Z(`Eine quadratische Pyramide hat a = ${a} cm und h_K = ${h} cm.`, 'Berechne die Seitenhöhe, den Oberflächeninhalt und den Neigungswinkel der Seitenflächen gegen die Grundfläche.', ENDE, 'a) h_s ≈ {{hs}} cm', 'b) O ≈ {{O}} cm²', 'c) α ≈ {{w}}°'),
        { hs: lr(hyp(h, a / 2), [[hyp(h, a), GS]]), O: lr(a * a + 2 * a * hyp(h, a / 2), [[a * a + 2 * a * h, 'pyr-koerperhoehe-im-mantel'], [2 * a * hyp(h, a / 2), GV]]), w: lr(atanG(h / (a / 2)), [[atanG(h / a), GS], [atanG(a / 2 / h), KV]]) }, hP1M,
        { bild: pyrBild(quadrat(a), h, 'cm', { zeige: ['a', 'hK'], dreieck: true }), nachweis: [PYR('hs', { grund: 'quadrat', a, hK: h }, 'hs'), PYR('O', { grund: 'quadrat', a, hK: h }, 'O'), WERT(`tan⁻¹(${h} : (${a} : 2))`, 'w')] }); },
    () => { const r = zz(3, 6), h = zz(8, 15), al = wahl([35, 40, 45, 50, 55]);
      return lueckenP(Z(`Ein Burgturm besteht aus einem Zylinder (r = ${r} m, h_K = ${h} m) und einem Kegel als Dach. Die Mantellinien des Dachs sind um ${al}° gegen die Waagrechte geneigt.`, 'Berechne die Höhe des Dachs, seine Mantellinie, die Dachfläche und das Volumen des ganzen Turms.', ENDE, 'a) Höhe des Dachs ≈ {{d}} m', 'b) s ≈ {{s}} m', 'c) Dachfläche ≈ {{M}} m²', 'd) V ≈ {{V}} m³'),
        { d: LP(() => r * tanG(al), [[r / tanG(al), FU]]), s: LP(() => r / cosG(al), [[r / sinG(al), KV]]), M: LP((p) => (p * r * r) / cosG(al), [[(p) => p * r * r * tanG(al), HM]]), V: LP((p) => zV(p, r, h) + kV(p, r, r * tanG(al)), [[(p) => zV(p, r, h) + zV(p, r, r * tanG(al)), KD]]) }, hP1M,
        { nachweis: [WERT(`${r} · tan ${al}°`, 'd'), WERT(`${r} : cos ${al}°`, 's'), WERT(`π · ${r} · ${r} : cos ${al}°`, 'M'), WERT(`π · ${r}² · ${h} + π · ${r}² · ${r} · tan ${al}° : 3`, 'V')] }); },
    () => { const [s, al] = wahl([[10, 144], [10, 216], [12, 120], [12, 240], [15, 120], [15, 144], [15, 216], [20, 144], [20, 216]]), r = Math.round((al / 360) * s);
      return lueckenP(Z(`Aus einem Kreisausschnitt mit dem Radius ${s} cm und dem Mittelpunktswinkel ${al}° wird ein Kegel gebogen.`, 'Berechne den Radius, die Körperhöhe und das Volumen des Kegels.', ENDE, 'a) r = {{r}} cm', 'b) h_K ≈ {{h}} cm', 'c) V ≈ {{V}} cm³'),
        { r: lk(r, [[s / 2, RD]]), h: LP(() => kat(s, r), [[hyp(s, r), HF]]), V: LP((p) => kV(p, r, kat(s, r)), [[(p) => kV(p, r, s), HM], [(p) => zV(p, r, kat(s, r)), KD]]) }, hP1M,
        { nachweis: [KEG('r', { alpha: al, s }, 'r'), KEG('h', { alpha: al, s }, 'h'), KEG('V', { alpha: al, s }, 'V')] }); },
  ]);
  const hP1E = H('E', 'Zerlege die Aufgabe in Schritte: Welche Strecke brauche ich zuerst? In welchem Teildreieck steckt sie? Schreibe jeden Schritt mit Formel, Einsetzen und Ergebnis auf.');
  S(P1, 'E', [
    () => { const [r, h, s] = wahl(KEGEL.filter((k) => k[1] > k[0])), sm = s / 2, Mr = r1((Math.PI * r * s) / 4), rr = Mr / (Math.PI * sm), hh = kat(sm, rr);
      return lueckenT(Z(`Im Heft: Für den Mantel eines Tipis werden ${n2t(Mr)} m² Stoff gebraucht. Die Mantellinie ist ${n2t(sm)} m lang.`, 'Skizziere das Tipi mit dem Teildreieck. Berechne den Radius, die Körperhöhe und das Volumen des Tipis.', ENDE, 'Kontrollwerte: r ≈ {{r}} m, h_K ≈ {{h}} m, V ≈ {{V}} m³'),
        { r: lr(rr, [[Mr / (2 * Math.PI * sm), M2], [Mr / sm, PW]]), h: lr(hh, [[hyp(sm, rr), HF]]), V: lr((Math.PI * rr * rr * hh) / 3, [[Math.PI * rr * rr * hh, KD]]) }, hP1E,
        { nachweis: [WERT(`${n2t(Mr)} : (π · ${n2t(sm)})`, 'r'), WERT(`√(${n2t(sm)}² − (${n2t(Mr)} : (π · ${n2t(sm)}))²)`, 'h'), WERT(`π · (${n2t(Mr)} : (π · ${n2t(sm)}))² · √(${n2t(sm)}² − (${n2t(Mr)} : (π · ${n2t(sm)}))²) : 3`, 'V')] }); },
    () => { const r = zz(4, 9), al = wahl([55, 60, 65, 70]), h = r * tanG(al), a = r * Math.SQRT2, hs = hyp(h, a / 2), Dp = (p) => (p * r * r) / cosG(al) - 2 * a * hs, D = Dp(Math.PI), alt = r1(Dp(3.14));
      return zt(Z(`In einen Kegel mit r = ${r} cm ist eine quadratische Pyramide einbeschrieben: Ihre Ecken liegen auf dem Grundkreis, die Spitzen fallen zusammen. Die Mantellinien des Kegels sind um ${al}° gegen die Grundfläche geneigt.`, 'Berechne, um wie viel der Mantel des Kegels größer ist als der Mantel der Pyramide.', ENDE), D,
        [[(Math.PI * r * r) / cosG(al) - 4 * a * hs, GV], [(Math.PI * r * r) / cosG(al) - 2 * a * h, 'pyr-koerperhoehe-im-mantel']], hP1E,
        { einheit: 'cm²', ...(Math.abs(alt - r1(D)) > 0.1 + 1e-9 ? { auch: [L1(alt)] } : {}), nachweis: [WERT(`π · ${r} · ${r} : cos ${al}° − 2 · ${r} · √2 · √((${r} · tan ${al}°)² + (${r} · √2 : 2)²)`)] }); },
    () => { const r = zz(3, 6), h = zz(8, 15), al = wahl([35, 40, 45, 50, 55]), V = Math.round(Math.PI * r * r * h + (Math.PI * r * r * r * tanG(al)) / 3), wp = (p) => atanG(((V - p * r * r * h) * 3) / (p * r * r) / r), hd = ((V - Math.PI * r * r * h) * 3) / (Math.PI * r * r), w = wp(Math.PI), alt = r1(wp(3.14));
      return zt(Z(`Ein Burgturm besteht aus einem Zylinder (r = ${r} m, h_K = ${h} m) und einem Kegel als Dach. Der ganze Turm hat das Volumen ${V} m³.`, 'Berechne, wie stark die Mantellinien des Dachs gegen die Waagrechte geneigt sind.', ENDE), w,
        [[atanG(hd / 3 / r), KD], [atanG(r / hd), KV]], hP1E,
        { einheit: '°', ...(Math.abs(alt - r1(w)) > 0.1 + 1e-9 ? { auch: [L1(alt)] } : {}), nachweis: [WERT(`tan⁻¹((${V} − π · ${r}² · ${h}) · 3 : (π · ${r}²) : ${r})`)] }); },
    () => { const u = 40000, anteil = wahl([71, 29]), wort = anteil === 71 ? 'Wasser' : 'Land';
      return lueckenP(Z(`Die Erde ist fast eine Kugel mit dem Umfang ${u / 1000} 000 km. Etwa ${anteil} % ihrer Oberfläche sind ${wort}.`, `Berechne den Radius der Erde, ihren Oberflächeninhalt und die Fläche, die mit ${wort} bedeckt ist.`, ENDE, 'a) r ≈ {{r}} km', 'b) O ≈ {{O}} Millionen km²', `c) ${wort} ≈ {{W}} Millionen km²`),
        { r: LP((p) => u / (2 * p), [[(p) => u / p, RD]]), O: LP((p) => (u * u) / p / 1e6, [[(p) => (u * u) / (4 * p) / 1e6, 'kug-ein-kreis']]), W: LP((p) => ((u * u) / p / 1e6) * (anteil / 100), [[(p) => ((u * u) / p / 1e6) * (1 - anteil / 100), SF]]) }, hP1E,
        { nachweis: [KUG('r', { u }, 'r'), KUG('O', { u }, 'O', { mal: 1e-6 }), KUG('O', { u }, 'W', { mal: (anteil / 100) * 1e-6 })] }); },
    () => { const m = wahl([7.26, 4, 6, 5, 3]), di = 7.85;
      return zp(Z(`Eine Kugelstoßkugel aus Eisen hat die Masse ${n2t(m)} kg. Eisen hat die Dichte ${n2t(di)} g pro cm³.`, 'Berechne den Durchmesser der Kugel in cm.', ENDE), (p) => 2 * Math.cbrt((3 * m * 1000) / di / (4 * p)),
        [[(p) => Math.cbrt((3 * m * 1000) / di / (4 * p)), RD], [(p) => 2 * Math.sqrt((3 * m * 1000) / di / (4 * p)), 'kug-wurzel-falsch'], [(p) => 2 * Math.cbrt((3 * m) / di / (4 * p)), SS]], hP1E,
        { einheit: 'cm', nachweis: [WERT(`2 · ∛(3 · ${n2t(m * 1000)} : ${n2t(di)} : (4 · π))`)] }); },
    () => aw(Z('In der Prüfung steht: Ein Zylinder und ein Kegel haben denselben Radius und dasselbe Volumen.', 'Begründe, wie sich ihre Körperhöhen verhalten.'),
      [opt('Der Kegel ist dreimal so hoch, denn er hat nur ein Drittel von G · h_K.', true), opt('Der Zylinder ist dreimal so hoch, denn sein Volumen ist dreimal so groß.', false, KD),
        opt('Beide sind gleich hoch, denn Radius und Volumen sind gleich.', false, FV), opt('Der Kegel ist doppelt so hoch, denn er läuft spitz zu.', false, KD)], hP1E,
      { nachweis: [FREI('π · r² · h_Z = 1⁄3 · π · r² · h_Kegel. Also ist h_Kegel = 3 · h_Z.')] }),
  ]);
}
