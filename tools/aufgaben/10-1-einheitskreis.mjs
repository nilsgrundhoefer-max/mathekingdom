// Aufgaben zu 10.1.6 „Sinus und Kosinus am Einheitskreis“ (U1, U2) nach ADR 0086. Pflicht ab M, auf F und G als Einstieg.
// U1: Am Einheitskreis hat der Punkt zum Winkel α die Koordinaten (cos α | sin α); Werte über 90° mit Vorzeichen nach dem Quadranten,
// sin(180° − α) = sin α und cos(180° − α) = −cos α. U2: Graph der Sinusfunktion von 0° bis 360° lesen, Werte und Winkel bestimmen.
// Werte von sin und cos auf zwei Stellen nach dem Komma. F liest nur glatte Werte ab (0,6 und 0,8, 0,5, 0, 1 und −1).

import { S, H, Z, wahl, kind, luecken, lk, opt, n2t, L1, aw, zl, sinG, cosG, asinG, acosG, atanG, runde,
  VQ, ZW, KV, RUNDE, RUNDE2, ENDE, TR, OHNE, TOL, zr, lr, RG, RU, FREI, KREIS, g, ur, einheitskreis, sinuskurve } from './10-1-gemeinsam.mjs';

const U1 = '10.1.6-U1', U2 = '10.1.6-U2';
// Winkel zu den glatten Punkten (0,8 | 0,6) und (0,6 | 0,8) in allen vier Quadranten.
const W68 = atanG(0.75), W86 = atanG(4 / 3);
const GLATT = [W68, W86, 180 - W68, 180 - W86, 180 + W68, 180 + W86, 360 - W68, 360 - W86];
const t2 = (x) => n2t(runde(x, 2));
// Genaue Lösung (ohne Taschenrechner): Zahl mit Komma, Fehler ebenso.
const le = (x, fehler = []) => [L1(runde(x, 2)), fehler.filter(([w, fv]) => fv && w != null && Number.isFinite(w) && Math.abs(runde(w, 2) - runde(x, 2)) > 1e-9).map(([w, fv]) => ({ wert: n2t(runde(w, 2)), fehlvorstellung: fv }))];
function zg(text, x, fehler, hilfen, extra) {
  const f = fehler.filter(([w]) => w != null && Number.isFinite(w) && Math.abs(runde(w, 2) - runde(x, 2)) > 1e-9).map(([w, fv]) => [n2t(runde(w, 2)), fv]);
  return zl(text, L1(runde(x, 2)), f, hilfen, extra);
}
const kreis1 = (w, o = {}) => einheitskreis([['P', w, o]]);

export function einheitskreis10() {
  // ================= U1: Einheitskreis =================
  const hU1F = H('F', 'Der Punkt P liegt auf dem Einheitskreis. Sein x-Wert ist cos α. Sein y-Wert ist sin α. Ein Kästchen ist 0,1 lang.',
    ['P liegt bei (0,6 | 0,8). Dann ist cos α = 0,6 und sin α = 0,8.', 'P liegt bei (0,8 | 0,6). Dann ist cos α = 0,8 und sin α = 0,6.'],
    'Gehe von P senkrecht nach unten zur x-Achse und lies ab.');
  S(U1, 'F', [
    () => { const w = wahl([W68, W86]);
      return OHNE(zg(Z('Lies am Einheitskreis ab.', 'Gib sin α an.'), sinG(w), [[cosG(w), KV]], hU1F, { bild: kreis1(w, { zeige: 'α' }), nachweis: [KREIS(w, 'sin')] })); },
    () => { const w = wahl([W68, W86]);
      return OHNE(zg(Z('Lies am Einheitskreis ab.', 'Gib cos α an.'), cosG(w), [[sinG(w), KV]], hU1F, { bild: kreis1(w, { zeige: 'α' }), nachweis: [KREIS(w, 'cos')] })); },
    () => { const w = wahl([90, 180, 270]), was = wahl(['sin', 'cos']), f = was === 'sin' ? sinG : cosG, other = was === 'sin' ? cosG : sinG;
      return OHNE(zg(Z(`Der Punkt P gehört zum Winkel ${g(w)}.`, `Gib ${was} ${g(w)} an.`), f(w), [[other(w), KV], [Math.abs(f(w)) > 0.5 ? -f(w) : null, VQ]], hU1F, { bild: kreis1(w, { zeige: g(w) }), nachweis: [KREIS(w, was)] })); },
    () => { const w = wahl([W68, W86]);
      return OHNE(luecken(Z('Lies die Koordinaten von P ab.', 'cos α = {{c}}', 'sin α = {{s}}'), { c: le(cosG(w), [[sinG(w), KV]]), s: le(sinG(w), [[cosG(w), KV]]) }, hU1F,
        { bild: kreis1(w, { zeige: 'α' }), nachweis: [KREIS(w, 'cos', 'c'), KREIS(w, 'sin', 's')] })); },
    () => { const w = wahl([180 - W68, 180 - W86]);
      return OHNE(zg(Z('Der Punkt P liegt links von der y-Achse.', 'Gib cos α an.'), cosG(w), [[-cosG(w), VQ], [sinG(w), KV]], hU1F, { bild: kreis1(w, { zeige: 'α' }), nachweis: [KREIS(w, 'cos')] })); },
    () => OHNE(aw(Z('Die Punkte A, B, C und D liegen auf dem Einheitskreis.', 'Kreuze den Punkt an, bei dem sin α = 1 ist.'), [opt('B bei 90°', true), opt('A bei 0°', false, KV), opt('C bei 180°', false, KV), opt('D bei 270°', false, VQ)], hU1F,
      { bild: einheitskreis([['A', 0], ['B', 90], ['C', 180], ['D', 270]], { lot: false, bogen: false }), nachweis: [FREI('Bei 90° liegt der Punkt (0 | 1), also sin 90° = 1')] })),
  ]);

  const hU1G = H('G', 'Am Einheitskreis hat P die Koordinaten (cos α | sin α). Im zweiten Quadranten ist cos α negativ. Im dritten Quadranten sind beide negativ.',
    ['sin 150° = 0,5, denn P liegt bei 150° auf der Höhe 0,5.', 'cos 120° = −0,5, denn P liegt bei 120° links von der y-Achse.'],
    'Bestimme zuerst den Quadranten. Er sagt dir das Vorzeichen.');
  S(U1, 'G', [
    () => { const w = wahl([110, 125, 130, 140, 160]);
      return zr(Z(`Berechne sin ${g(w)} mit dem Taschenrechner.`, RUNDE2), sinG(w), [[cosG(w), KV], [-sinG(w), VQ]], hU1G, { bild: kreis1(w, { zeige: g(w) }), nachweis: [KREIS(w, 'sin')] }, 2); },
    () => { const w = wahl([110, 135, 145, 155, 165]);
      return zr(Z(`Berechne cos ${g(w)} mit dem Taschenrechner.`, RUNDE2), cosG(w), [[-cosG(w), VQ], [sinG(w), KV]], hU1G, { bild: kreis1(w, { zeige: g(w) }), nachweis: [KREIS(w, 'cos')] }, 2); },
    () => { const w = wahl([180 - W68, 180 - W86, 180 + W68, 180 + W86]);
      return OHNE(luecken(Z('Lies die Koordinaten von P ab.', 'cos α = {{c}}', 'sin α = {{s}}'), { c: le(cosG(w), [[-cosG(w), VQ], [sinG(w), KV]]), s: le(sinG(w), [[-sinG(w), VQ], [cosG(w), KV]]) }, hU1G,
        { bild: kreis1(w, { zeige: 'α' }), nachweis: [KREIS(w, 'cos', 'c'), KREIS(w, 'sin', 's')] })); },
    () => { const w = wahl([20, 35, 40, 55, 70]);
      return OHNE(zg(Z(`Gib einen zweiten Winkel zwischen 0° und 180° an.`, `Er soll denselben Sinuswert wie ${g(w)} haben.`), 180 - w, [[90 - w, ZW], [180 + w, VQ], [360 - w, VQ]], hU1G,
        { einheit: '°', bild: einheitskreis([['P', w], ['Q', 180 - w, { frage: true }]], { bogen: false }), nachweis: [RG(`180 − ${w} = ${180 - w}`)] })); },
    () => OHNE(aw(Z('Kreuze den Winkel an, für den cos α negativ ist.'), [opt('125°', true), opt('35°', false, VQ), opt('305°', false, VQ), opt('60°', false, VQ)], hU1G,
      { bild: einheitskreis([['A', 35], ['B', 60], ['C', 125], ['D', 305]], { lot: false, bogen: false }), nachweis: [FREI('Nur 125° liegt im zweiten Quadranten, dort ist x negativ')] })),
    () => { const kk = kind(), w = wahl([120, 240]);
      return TR(ur(Z(`${kk} rechnet: cos ${g(w)} = 0,5`, 'Beurteile.'), 0.5, -0.5, VQ, [[sinG(w), KV]], hU1G, { term: `cos ${g(w)}`, stellen: 2, bild: kreis1(w, { zeige: g(w) }) })); },
  ]);

  const hU1M = H('M', 'Am Einheitskreis gilt P(cos α | sin α). Es gilt sin(180° − α) = sin α und cos(180° − α) = −cos α. Das Vorzeichen ergibt sich aus dem Quadranten.',
    'Skizziere den Einheitskreis und markiere den Punkt zum Winkel.');
  S(U1, 'M', [
    () => { const w = wahl([200, 215, 230, 250]);
      return TR(luecken(Z(`Berechne sin ${g(w)} und cos ${g(w)}.`, RUNDE2, `sin ${g(w)} ≈ {{s}}`, `cos ${g(w)} ≈ {{c}}`), { s: lr(sinG(w), [[-sinG(w), VQ]], 2), c: lr(cosG(w), [[-cosG(w), VQ]], 2) }, hU1M,
        { bild: kreis1(w, { zeige: g(w) }), nachweis: [KREIS(w, 'sin', 's'), KREIS(w, 'cos', 'c')] })); },
    () => { const s = wahl([0.42, 0.55, 0.64, 0.73, 0.38]), w = 180 - asinG(s);
      return zr(Z(`Für einen stumpfen Winkel α gilt sin α = ${n2t(s)}.`, 'Bestimme α.', RUNDE), w, [[asinG(s), ZW], [180 + asinG(s), VQ]], hU1M, { einheit: '°', nachweis: [RU(`180 − sin⁻¹(${n2t(s)})`)] }); },
    () => { const [c, w0] = wahl([[0.5, 60], [-0.5, 120]]), w1 = w0, w2 = 360 - w0;
      return OHNE(luecken(Z(`Bestimme alle Winkel zwischen 0° und 360° mit cos α = ${n2t(c)}.`, 'α₁ = {{a}}°', 'α₂ = {{b}}°'), { a: le(w1, [[180 - w0, VQ]]), b: le(w2, [[180 + w0, VQ], [180 - w0, ZW]]) }, hU1M,
        { bild: einheitskreis([['P', w1], ['Q', w2, { frage: true }]], { bogen: false }), nachweis: [RG(`360 − ${w0} = ${w2}`)] })); },
    () => { const w = wahl([180 + W68, 180 + W86, 360 - W68, 360 - W86]);
      return OHNE(luecken(Z('Lies die Werte am Einheitskreis ab.', 'sin α = {{s}}', 'cos α = {{c}}'), { s: le(sinG(w), [[-sinG(w), VQ], [cosG(w), KV]]), c: le(cosG(w), [[-cosG(w), VQ], [sinG(w), KV]]) }, hU1M,
        { bild: kreis1(w, { zeige: 'α', kaestchen: true }), nachweis: [KREIS(w, 'sin', 's'), KREIS(w, 'cos', 'c')] })); },
    () => { const w = wahl([20, 30, 40]);
      return TR(aw(Z('Kreuze die Gleichung an, die stimmt.'), [opt(`sin ${g(180 - w)} = sin ${g(w)}`, true), opt(`cos ${g(180 - w)} = cos ${g(w)}`, false, VQ), opt(`sin ${g(180 + w)} = sin ${g(w)}`, false, VQ), opt(`cos ${g(360 - w)} = −cos ${g(w)}`, false, VQ)], hU1M,
        { nachweis: [FREI('sin(180° − α) = sin α')] })); },
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} sagt: Zu sin α = 0,5 gibt es zwischen 0° und 360° nur den Winkel 30°.`, 'Beurteile.'), [opt('Stimmt nicht. Auch 150° hat den Sinuswert 0,5, denn sin(180° − 30°) = sin 30°.', true),
        opt('Stimmt. Der Taschenrechner zeigt nur 30°.', false, ZW), opt('Stimmt nicht. Auch 210° hat den Sinuswert 0,5.', false, VQ), opt('Stimmt nicht. Auch 60° hat den Sinuswert 0,5.', false, KV)], hU1M,
        { bild: einheitskreis([['P', 30], ['Q', 150]], { bogen: false }), nachweis: [FREI('sin 150° = sin 30° = 0,5')] })); },
  ]);

  const hU1E = H('E', 'Nutze P(cos α | sin α), die Symmetrie am Einheitskreis und sin²α + cos²α = 1. Zu jedem Wert zwischen −1 und 1 gibt es zwischen 0° und 360° meist zwei Winkel.');
  S(U1, 'E', [
    () => { const w = wahl([290, 305, 320, 335]);
      return TR(luecken(Z(`Berechne sin ${g(w)} und cos ${g(w)}.`, RUNDE2, `sin ${g(w)} ≈ {{s}}`, `cos ${g(w)} ≈ {{c}}`), { s: lr(sinG(w), [[-sinG(w), VQ]], 2), c: lr(cosG(w), [[-cosG(w), VQ]], 2) }, hU1E,
        { nachweis: [KREIS(w, 'sin', 's'), KREIS(w, 'cos', 'c')] })); },
    () => { const c = wahl([-0.3, -0.45, -0.65, -0.2]), w1 = acosG(c), w2 = 360 - w1;
      return TR(luecken(Z(`Bestimme beide Winkel zwischen 0° und 360° mit cos α = ${n2t(c)}.`, RUNDE, 'α₁ ≈ {{a}}°', 'α₂ ≈ {{b}}°'), { a: lr(w1, [[acosG(-c), VQ]]), b: lr(w2, [[180 + w1, VQ], [180 - w1, ZW]]) }, hU1E,
        { nachweis: [RU(`cos⁻¹(${n2t(c)})`, 'a'), RU(`360 − cos⁻¹(${n2t(c)})`, 'b')] })); },
    () => { const [x, y] = wahl([[-0.28, -0.96], [-0.6, -0.8], [-0.96, -0.28]]), w = 180 + atanG(y / x);
      return TR(luecken(Z(`Ein Punkt P im dritten Quadranten liegt auf dem Einheitskreis, sein x-Wert ist ${n2t(x)}.`, 'Bestimme den y-Wert und den Winkel α.', RUNDE2, 'y = {{y}}', 'α ≈ {{a}}°'),
        { y: lr(y, [[-y, VQ]], 2), a: lr(w, [[atanG(y / x), VQ], [180 - atanG(y / x), VQ]], 2) }, hU1E, { nachweis: [RU(`−√(1 − ${n2t(Math.abs(x))}²)`, 'y', 2), RU(`180 + tan⁻¹(${n2t(Math.abs(y))} : ${n2t(Math.abs(x))})`, 'a', 2)] })); },
    () => OHNE(aw(Z('Begründe: Für jeden Winkel α gilt sin²α + cos²α = 1.'), [opt('P(cos α | sin α), der Ursprung und der Lotfußpunkt bilden ein rechtwinkliges Dreieck mit der Hypotenuse 1. Nach dem Satz des Pythagoras gilt sin²α + cos²α = 1².', true),
      opt('Am Einheitskreis gilt sin α + cos α = 1, weil P auf dem Kreis mit Radius 1 liegt. Quadriert man beide Seiten der Gleichung, bleibt das Ergebnis weiterhin genau 1.', false, KV), opt('Das gilt nur für α = 45°, sonst nicht.', false, null), opt('Weil der Kreis den Umfang 1 hat.', false, null)], hU1E,
      { bild: kreis1(W86 + 10, { zeige: 'α' }), nachweis: [FREI('Pythagoras im Dreieck aus Ursprung, P und Lotfußpunkt')] })),
    () => { const r = wahl([4, 5, 6]), w = wahl([130, 140, 150, 160]);
      return TR(luecken(Z(`Ein Punkt P liegt auf einem Kreis mit dem Radius ${r} cm um den Ursprung.`, `Der Winkel zur x-Achse ist ${g(w)}.`, 'Berechne die Koordinaten von P.', RUNDE2, 'x ≈ {{x}}', 'y ≈ {{y}}'),
        { x: lr(r * cosG(w), [[-r * cosG(w), VQ], [cosG(w), null]], 2), y: lr(r * sinG(w), [[sinG(w), null]], 2) }, hU1E, { nachweis: [RU(`${r} · cos ${g(w)}`, 'x', 2), RU(`${r} · sin ${g(w)}`, 'y', 2)] })); },
    () => { const kk = kind(), w = wahl([20, 25, 35]);
      return TR(ur(Z(`${kk} rechnet: cos ${g(180 + w)} = −cos ${g(w)} ≈ ${t2(-cosG(w))}`, 'Beurteile.'), runde(-cosG(w), 2), runde(cosG(180 + w), 2), VQ, [[cosG(w), VQ], [-sinG(w), KV]], hU1E, { term: `cos ${g(180 + w)}`, stellen: 2 })); },
  ]);

  // ================= U2: Sinuskurve =================
  const hU2F = H('F', 'Der Graph zeigt sin x für Winkel von 0° bis 360°. Gehe beim Winkel senkrecht zum Graphen. Lies dann den Wert links an der Achse ab.',
    ['Bei 90° ist der Graph am höchsten. sin 90° = 1.', 'Bei 270° ist der Graph am tiefsten. sin 270° = −1.'],
    'Lege ein Lineal senkrecht an den Winkel.');
  S(U2, 'F', [
    () => { const w = wahl([90, 270]);
      return OHNE(zg(Z('Lies am Graphen ab.', `Gib sin ${g(w)} an.`), sinG(w), [[-sinG(w), VQ], [0, null]], hU2F, { bild: sinuskurve({ punkte: [[w, 'P']] }), nachweis: [KREIS(w, 'sin')] })); },
    () => { const w = wahl([0, 180, 360]);
      return OHNE(zg(Z('Lies am Graphen ab.', `Gib sin ${g(w)} an.`), sinG(w), [[1, null], [-1, VQ]], hU2F, { bild: sinuskurve({ punkte: [[w, 'P']] }), nachweis: [KREIS(w, 'sin')] })); },
    () => { const w = wahl([30, 150, 210, 330]);
      return OHNE(zg(Z('Lies am Graphen ab.', `Gib sin ${g(w)} an.`), sinG(w), [[-sinG(w), VQ], [cosG(w), KV]], hU2F, { bild: sinuskurve({ punkte: [[w, 'P']], gerade: runde(sinG(w), 1) }), nachweis: [KREIS(w, 'sin')] })); },
    () => OHNE(luecken(Z('Der Graph schneidet die x-Achse dreimal.', 'Gib die drei Winkel an.', '{{a}}°, {{b}}° und {{c}}°'), { a: le(0), b: le(180, [[90, null]]), c: le(360, [[270, null]]) }, hU2F,
      { bild: sinuskurve({ punkte: [[0, 'A'], [180, 'B'], [360, 'C']] }), nachweis: [RG('sin 0° = 0', 'sin 180° = 0', 'sin 360° = 0')] })),
    () => OHNE(luecken(Z('Die waagrechte Linie liegt bei 0,5.', 'Lies die zwei Winkel ab.', '{{a}}° und {{b}}°'), { a: le(30, [[60, KV]]), b: le(150, [[120, KV], [210, VQ]]) }, hU2F,
      { bild: sinuskurve({ punkte: [[30, 'P'], [150, 'Q']], gerade: 0.5 }), nachweis: [RG('sin 30° = 0,5', 'sin 150° = 0,5')] })),
    () => OHNE(aw(Z('Kreuze den Winkel an, bei dem der Graph am höchsten ist.'), [opt('90°', true), opt('180°', false, null), opt('270°', false, VQ), opt('360°', false, null)], hU2F,
      { bild: sinuskurve({}), nachweis: [FREI('sin 90° = 1 ist der größte Wert')] })),
  ]);

  const hU2G = H('G', 'Der Graph steigt von 0 bis 1 bei 90°. Dann fällt er bis −1 bei 270°. Bei 360° ist er wieder 0. Zu einem Wert gibt es meist zwei Winkel.',
    ['sin x = 0,5 gilt für x = 30° und x = 150°.', 'sin x = 1 gilt nur für x = 90°.'],
    'Zeichne eine waagrechte Linie beim gesuchten Wert.');
  S(U2, 'G', [
    () => { const w = wahl([200, 220, 250, 290, 320]);
      return zr(Z(`Berechne sin ${g(w)} mit dem Taschenrechner.`, RUNDE2), sinG(w), [[-sinG(w), VQ], [cosG(w), KV]], hU2G, { bild: sinuskurve({ punkte: [[w, 'P']] }), nachweis: [KREIS(w, 'sin')] }, 2); },
    () => OHNE(zg(Z('Lies am Graphen ab.', 'Gib den Winkel an, bei dem der Graph am tiefsten ist.'), 270, [[90, VQ], [180, null]], hU2G, { einheit: '°', bild: sinuskurve({ punkte: [[270, 'T']] }), nachweis: [RG('sin 270° = −1')] })),
    () => { const s = wahl([0.8, 0.6, 0.4, 0.7]), w1 = asinG(s), w2 = 180 - w1;
      return TR(luecken(Z(`Bestimme beide Winkel zwischen 0° und 360° mit sin x = ${n2t(s)}.`, RUNDE, 'x₁ ≈ {{a}}°', 'x₂ ≈ {{b}}°'), { a: lr(w1, [[acosG(s), KV]]), b: lr(w2, [[180 + w1, VQ], [90 - w1, null]]) }, hU2G,
        { bild: sinuskurve({ gerade: s }), nachweis: [RU(`sin⁻¹(${n2t(s)})`, 'a'), RU(`180 − sin⁻¹(${n2t(s)})`, 'b')] })); },
    () => { const w = wahl([15, 75, 105, 165]);
      return zr(Z(`Berechne sin ${g(w)} mit dem Taschenrechner.`, RUNDE2), sinG(w), [[cosG(w), KV]], hU2G, { bild: sinuskurve({ punkte: [[w, 'P']] }), nachweis: [KREIS(w, 'sin')] }, 2); },
    () => OHNE(luecken(Z('Im Bereich von 0° bis 360° ist sin x negativ.', 'Gib an, von welchem bis zu welchem Winkel.', 'Von {{a}}° bis {{b}}°'), { a: le(180, [[90, null], [0, VQ]]), b: le(360, [[270, null], [180, VQ]]) }, hU2G,
      { bild: sinuskurve({}), nachweis: [RG('sin 180° = 0', 'sin 360° = 0')] })),
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} sagt: Der Wert 0,5 gehört nur zu x = 30°.`, 'Beurteile.'), [opt('Stimmt nicht. Auch bei 150° hat der Graph den Wert 0,5.', true), opt('Stimmt. Der Graph steigt nur einmal.', false, ZW),
        opt('Stimmt nicht. Auch bei 210° hat der Graph den Wert 0,5.', false, VQ), opt('Stimmt nicht. Auch bei 60° hat der Graph den Wert 0,5.', false, KV)], hU2G,
        { bild: sinuskurve({ gerade: 0.5 }), nachweis: [FREI('sin 150° = 0,5')] })); },
  ]);

  const hU2M = H('M', 'Der Graph der Sinusfunktion hat die Periode 360°. Zu sin x = s gibt es zwischen 0° und 360° die Winkel sin⁻¹(s) und 180° − sin⁻¹(s). Bei negativem s kommen 360° dazu.',
    'Zeichne eine waagrechte Linie beim Wert s und suche beide Schnittpunkte.');
  S(U2, 'M', [
    () => { const s = wahl([-0.6, -0.4, -0.75, -0.3]), w0 = asinG(-s), w1 = 180 + w0, w2 = 360 - w0;
      return TR(luecken(Z(`Bestimme beide Winkel zwischen 0° und 360° mit sin x = ${n2t(s)}.`, RUNDE, 'x₁ ≈ {{a}}°', 'x₂ ≈ {{b}}°'), { a: lr(w1, [[w0, VQ], [180 - w0, VQ]]), b: lr(w2, [[asinG(s), VQ]]) }, hU2M,
        { bild: sinuskurve({ gerade: s }), nachweis: [RU(`180 + sin⁻¹(${n2t(-s)})`, 'a'), RU(`360 − sin⁻¹(${n2t(-s)})`, 'b')] })); },
    () => { const w = wahl([20, 40, 50, 70]);
      return TR(luecken(Z('Der Graph der Sinusfunktion wiederholt sich.', 'Gib die Periode an und berechne damit den Wert.', RUNDE2, 'Periode: {{p}}°', `sin ${g(360 + w)} ≈ {{s}}`), { p: le(360, [[180, null]]), s: lr(sinG(w), [[cosG(w), KV]], 2) }, hU2M,
        { nachweis: [RG('360 − 0 = 360'), KREIS(360 + w, 'sin', 's')] })); },
    () => OHNE(aw(Z('Kreuze den größten Wert an.'), [opt('sin 100°', true), opt('sin 170°', false, null), opt('sin 250°', false, VQ), opt('sin 60°', false, null)], hU2M,
      { bild: sinuskurve({ punkte: [[60, 'A'], [100, 'B'], [170, 'C'], [250, 'D']] }), nachweis: [FREI('100° liegt am nächsten bei 90°')] })),
    () => { const w = wahl([300, 315, 330, 345]);
      return zr(Z(`Berechne sin ${g(w)}.`, RUNDE2), sinG(w), [[-sinG(w), VQ], [cosG(w), KV]], hU2M, { nachweis: [KREIS(w, 'sin')] }, 2); },
    () => { const w = wahl([20, 40, 50]);
      return OHNE(zg(Z(`Es gilt sin ${g(w)} ≈ ${t2(sinG(w))}.`, `Bestimme sin ${g(180 + w)} ohne Taschenrechner.`), -runde(sinG(w), 2), [[runde(sinG(w), 2), VQ], [runde(cosG(w), 2), KV]], hU2M,
        { bild: sinuskurve({ punkte: [[w, 'P'], [180 + w, 'Q']] }), nachweis: [FREI('sin(180° + α) = −sin α')] })); },
    () => { const kk = kind();
      return OHNE(aw(Z(`${kk} behauptet: Der Graph von sin x hat zwischen 0° und 360° genau zwei Nullstellen.`, 'Beurteile.'), [opt('Stimmt nicht. Er hat drei Nullstellen: 0°, 180° und 360°.', true),
        opt('Stimmt. Die Nullstellen sind 0° und 180°.', false, null), opt('Stimmt nicht. Er hat vier Nullstellen: 0°, 90°, 180° und 270°.', false, KV), opt('Stimmt nicht. Er hat nur die Nullstelle 180°.', false, null)], hU2M,
        { bild: sinuskurve({}), nachweis: [FREI('sin 0° = sin 180° = sin 360° = 0')] })); },
  ]);

  const hU2E = H('E', 'Nutze die Symmetrie des Graphen: sin(180° − x) = sin x und sin(180° + x) = −sin x. Werte von sin x liegen immer zwischen −1 und 1.');
  S(U2, 'E', [
    () => { const s = wahl([0.35, 0.45, 0.85, 0.15]), w1 = asinG(s), w2 = 180 - w1;
      return TR(luecken(Z(`Bestimme alle Winkel zwischen 0° und 360° mit sin x = ${n2t(s)}.`, RUNDE, 'x₁ ≈ {{a}}°', 'x₂ ≈ {{b}}°'), { a: lr(w1, [[acosG(s), KV]]), b: lr(w2, [[180 + w1, VQ], [360 - w1, VQ]]) }, hU2E,
        { nachweis: [RU(`sin⁻¹(${n2t(s)})`, 'a'), RU(`180 − sin⁻¹(${n2t(s)})`, 'b')] })); },
    () => { const s = wahl([-0.9, -0.25, -0.55]), w0 = asinG(-s);
      return TR(luecken(Z(`Bestimme alle Winkel zwischen 0° und 360° mit sin x = ${n2t(s)}.`, RUNDE, 'x₁ ≈ {{a}}°', 'x₂ ≈ {{b}}°'), { a: lr(180 + w0, [[w0, VQ], [180 - w0, VQ]]), b: lr(360 - w0, [[asinG(s), VQ]]) }, hU2E,
        { nachweis: [RU(`180 + sin⁻¹(${n2t(-s)})`, 'a'), RU(`360 − sin⁻¹(${n2t(-s)})`, 'b')] })); },
    () => { const m = wahl([12, 14, 15]), r = wahl([10, 11]), w = wahl([210, 330]), h = m + r * sinG(w);
      return TR(luecken(Z(`Die Höhe einer Gondel im Riesenrad ist h = ${m} + ${r} · sin α (in m).`, `Berechne die Höhe bei α = ${g(w)}.`, `Gib die Winkel zwischen 0° und 360° an, bei denen die Gondel ${n2t(m + r / 2)} m hoch ist.`, 'h = {{h}} m', 'α₁ = {{a}}°, α₂ = {{b}}°'),
        { h: le(h, [[m - r * sinG(w), VQ], [m + r, null]]), a: le(30, [[60, KV]]), b: le(150, [[210, VQ], [120, KV]]) }, hU2E,
        { bild: sinuskurve({ punkte: [[w, 'P']], gerade: 0.5 }), nachweis: [RG(`${m} + ${r} · sin ${g(w)} = ${n2t(h)}`, 'sin 30° = 0,5', 'sin 150° = 0,5')] })); },
    () => OHNE(aw(Z('Begründe, warum die Gleichung sin x = 1,2 keine Lösung hat.'), [opt('Am Einheitskreis ist sin x der y-Wert eines Punktes auf dem Kreis mit Radius 1. Er liegt immer zwischen −1 und 1.', true),
      opt('Sie hat eine Lösung. Der Taschenrechner zeigt nur einen Fehler, weil er auf DEG steht. Auf RAD klappt es.', false, null), opt('Weil 1,2 keine ganze Zahl ist.', false, null), opt('Weil der Sinus nur für Winkel bis 90° geht.', false, ZW)], hU2E,
      { bild: sinuskurve({}), nachweis: [FREI('−1 ≤ sin x ≤ 1')] })),
    () => { const w = wahl([40, 50, 65, 75]);
      return OHNE(zg(Z(`Bestimme den Winkel x zwischen 90° und 270° mit sin x = sin ${g(w)}.`), 180 - w, [[180 + w, VQ], [90 + w, null]], hU2E,
        { einheit: '°', bild: sinuskurve({ punkte: [[w, 'P']], gerade: runde(sinG(w), 3) }), nachweis: [RG(`180 − ${w} = ${180 - w}`)] })); },
    () => { const kk = kind();
      return TR(aw(Z(`${kk} rechnet für sin x = −0,5: Der Rechner zeigt −30°. Also gibt es zwischen 0° und 360° keine Lösung.`, 'Beurteile.'), [opt('Stimmt nicht. −30° entspricht 330°. Dazu kommt 180° + 30° = 210°.', true),
        opt('Stimmt. Negative Winkel liegen nicht zwischen 0° und 360°.', false, VQ), opt('Stimmt nicht. Die Lösungen sind 30° und 150°.', false, VQ), opt('Stimmt nicht. Die einzige Lösung ist 330°.', false, ZW)], hU2E,
        { bild: sinuskurve({ gerade: -0.5 }), nachweis: [FREI('sin 210° = sin 330° = −0,5')] })); },
  ]);
}
void ENDE; void t2;
