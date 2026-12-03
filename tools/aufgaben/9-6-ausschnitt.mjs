// Aufgaben zu 9.6.3 „Kreisausschnitt“ (B1, B2) nach ADR 0083. Pflicht ab M, Aufgaben gibt es auf allen Niveaus.
// B1: die Länge eines Kreisbogens berechnen. B2: den Flächeninhalt eines Kreisausschnitts berechnen.
// F: Halbkreis, Viertelkreis und Achtelkreis über den Anteil am ganzen Kreis. G: Mittelpunktswinkel aus Vielfachen von 30° und 45°, über den Anteil.
// M: beliebige Winkel mit der Formel, rückwärts, Umfang des Kreisausschnitts. E: Fehlersuche, gegebene Bogenlänge, Vergleiche.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, wahl1, opt, L, n2t, L1, rund, aw, urteil, r1, TR,
  RD, UF, HG, QD, AV, A180, RV, WV, SS, EV, PI, p3, MIT314, RUNDE, zp, LP, lueckenP, RG, KR, WERT, PAARE, FREI, ausschnittBild } from './9-6-gemeinsam.mjs';

const B1 = '9.6.3-B1', B2 = '9.6.3-B2';
const TEIL = { 180: ['die Hälfte', 2, 'Halbkreis'], 90: ['ein Viertel', 4, 'Viertelkreis'], 45: ['ein Achtel', 8, 'Achtelkreis'], 60: ['ein Sechstel', 6], 30: ['ein Zwölftel', 12], 120: ['ein Drittel', 3] };
const glatt = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
// Radius und Winkel, bei denen Bogen und Ausschnitt mit 3,14 höchstens zwei Stellen nach dem Komma haben.
const paarB = (winkel, radien = [6, 12, 18, 30, 24]) => wahl(winkel.flatMap((w) => radien.filter((r) => glatt((3.14 * 2 * r * w) / 360)).map((r) => [r, w])));
const paarA = (winkel, radien = [6, 12, 30, 10, 20, 2, 4]) => wahl(winkel.flatMap((w) => radien.filter((r) => glatt((3.14 * r * r * w) / 360)).map((r) => [r, w])));
const bog = (r, w) => rund((3.14 * 2 * r * w) / 360, 4);
const aus = (r, w) => rund((3.14 * r * r * w) / 360, 4);

export function ausschnitt9() {
  // ================= B1: Kreisbogen =================
  const hB1F = H('F', 'Ein Kreisbogen ist ein Stück vom Kreis. Zum Halbkreis gehört die Hälfte vom Umfang, zum Viertelkreis ein Viertel.',
    ['Umfang 40 cm, Halbkreis: b = 40 cm : 2 = 20 cm.', 'Umfang 40 cm, Viertelkreis: b = 40 cm : 4 = 10 cm.'], 'Suche zuerst den Anteil: Hälfte, Viertel oder Achtel? Teile dann den Umfang durch 2, 4 oder 8.');
  S(B1, 'F', [
    () => { const r = wahl([10, 20, 2, 4]), w = wahl([180, 90]), [wort, n] = TEIL[w], u = p3(2 * r);
      return luecken(Z(`Der ganze Kreis hat den Umfang ${n2t(u)} cm.`, `Der farbige Kreisbogen ist ${wort} vom Kreis.`, 'Wie lang ist der Kreisbogen?', `b = ${n2t(u)} cm : {{n}}`, 'b = {{b}} cm'),
        { n: lk(n, [[n === 2 ? 4 : 2, A180]]), b: lk(L1(rund(u / n, 4)), [[u, AV], [rund(u / (n === 2 ? 4 : 2), 4), A180]]) }, hB1F,
        { bild: ausschnittBild(r, w, 'cm', { bogenText: true }), nachweis: [RG(`${n2t(u)} : {{n}} = {{b}}`), KR('bogen', { r, alpha: w }, 'b')] }); },
    () => { const w = wahl([180, 90]), r = wahl([3, 4, 5]);
      return aw(Z(`Der Winkel am Mittelpunkt ist ${w}°.`, 'Welcher Anteil vom Kreis ist der farbige Kreisbogen?'),
        [opt(w === 90 ? 'ein Viertel' : 'die Hälfte', true), opt(w === 90 ? 'die Hälfte' : 'ein Viertel', false, A180), opt(w === 90 ? 'ein Achtel' : 'der ganze Kreis', false, w === 90 ? A180 : AV)], hB1F,
        { bild: ausschnittBild(r, w, 'cm', { rText: false, bogenText: true }), nachweis: [RG(`360 : ${w} = ${360 / w}`), { art: 'anteil', alpha: w }] }); },
    () => { const r = wahl([10, 20, 2, 4, 50]), u = p3(2 * r);
      return luecken(Z('Das Bild zeigt einen Viertelkreis.', 'Berechne die Länge von dem Kreisbogen.', MIT314, `ganzer Kreis: u = 2 · 3,14 · ${r} cm = {{u}} cm`, 'Viertelkreis: b = u : 4 = {{b}} cm'),
        { u: lk(L1(u), [[p3(r), RD]]), b: lk(L1(rund(u / 4, 4)), [[u, AV], [rund(u / 2, 4), A180]]) }, hB1F,
        { bild: ausschnittBild(r, 90, 'cm', { bogenText: 'frage', start: 0 }), nachweis: [RG(`2 · 3,14 · ${r} = {{u}}`, '{{u}} : 4 = {{b}}'), KR('bogen', { r, alpha: 90 }, 'b')] }); },
    () => zuordnen(Z('Der Winkel am Mittelpunkt zeigt den Anteil vom Kreis.', 'Ordne zu.'), [['180°', 'die Hälfte vom Kreis'], ['90°', 'ein Viertel vom Kreis'], ['45°', 'ein Achtel vom Kreis'], ['360°', 'der ganze Kreis']], hB1F,
      { bild: ausschnittBild(4, 45, 'cm', { rText: false, bogenText: true }), nachweis: [PAARE] }),
    () => { const [r, n] = wahl([[20, 8], [20, 4], [10, 4], [10, 8]]), u = p3(2 * r);
      return zl(Z(`Eine runde Pizza hat den Umfang ${n2t(u)} cm.`, `Sie wird in ${n} gleich große Stücke geschnitten.`, 'Wie lang ist der runde Rand von einem Stück?'), L1(rund(u / n, 4)), [[u, AV], [rund((2 * u) / n, 4), A180]], hB1F,
        { einheit: 'cm', bild: ausschnittBild(r, 360 / n, 'cm', { rText: false, bogenText: 'frage' }), nachweis: [WERT(`${n2t(u)} : ${n}`), KR('bogen', { r, alpha: 360 / n })] }); },
    () => { const r = wahl([10, 20, 4]), u = p3(2 * r);
      return tabelle(Z(`Ein Kreis hat den Umfang ${n2t(u)} cm.`, 'Ergänze die Tabelle.'), ['Anteil vom Kreis', 'Winkel am Mittelpunkt', 'Länge vom Kreisbogen'], [['die Hälfte', '180°', L('h')], ['ein Viertel', L('w'), L('v')]],
        { h: lk(L1(rund(u / 2, 4)), [[u, AV]]), w: lk(90, [[180, A180], [45, A180]]), v: lk(L1(rund(u / 4, 4)), [[u, AV], [rund(u / 2, 4), A180]]) }, hB1F,
        { bild: ausschnittBild(r, 180, 'cm', { bogenText: true, start: 0 }), nachweis: [RG('360 : 4 = {{w}}'), KR('bogen', { r, alpha: 180 }, 'h'), KR('bogen', { r, alpha: 90 }, 'v')] }); },
  ]);
  const hB1G = H('G', 'Der Mittelpunktswinkel zeigt den Anteil vom Kreis: 360° : α sagt, durch welche Zahl du den Umfang teilst.',
    ['r = 6 cm, α = 60°: 360° : 60° = 6. u = 2 · 3,14 · 6 cm = 37,68 cm. b = 37,68 cm : 6 = 6,28 cm.', 'r = 6 cm, α = 90°: b = 37,68 cm : 4 = 9,42 cm.'], 'Rechne in drei Schritten: Anteil suchen, ganzen Umfang berechnen, teilen.');
  S(B1, 'G', [
    () => { const [r, w] = paarB([30, 45, 60, 90, 120]), n = 360 / w, u = p3(2 * r);
      return luecken(Z(`Ein Kreisbogen hat den Radius r = ${r} cm und den Mittelpunktswinkel α = ${w}°.`, 'Berechne seine Länge.', MIT314, `360° : ${w}° = {{n}}`, `u = 2 · 3,14 · ${r} cm = {{u}} cm`, 'b = {{b}} cm'),
        { n: lk(n, [[180 / w, A180]]), u: lk(L1(u), [[p3(r), RD]]), b: lk(L1(bog(r, w)), [[u, AV], [bog(r, 2 * w), A180]]) }, hB1G,
        { nachweis: [RG(`360 : ${w} = {{n}}`, `2 · 3,14 · ${r} = {{u}}`, '{{u}} : {{n}} = {{b}}'), KR('bogen', { r, alpha: w }, 'b')] }); },
    () => { const [r, w] = paarB([60, 120, 270, 45]);
      return zl(Z('Im Bild stehen der Radius und der Mittelpunktswinkel.', 'Berechne die Länge von dem farbigen Kreisbogen.', MIT314), L1(bog(r, w)), [[p3(2 * r), AV], [bog(r, 2 * w), A180], [aus(r, w), UF]], hB1G,
        { einheit: 'cm', bild: ausschnittBild(r, w, 'cm', { bogenText: 'frage' }), nachweis: [KR('bogen', { r, alpha: w })] }); },
    () => { const r = wahl([5, 10, 20, 8]);
      return aw(Z(`Ein Kreisbogen hat den Radius r = ${r} cm und den Mittelpunktswinkel α = 90°.`, 'Welche Rechnung ergibt seine Länge?'),
        [opt(`2 · 3,14 · ${r} cm : 4`, true), opt(`2 · 3,14 · ${r} cm`, false, AV), opt(`3,14 · ${r} cm · ${r} cm : 4`, false, UF)], hB1G,
        { bild: ausschnittBild(r, 90, 'cm', { bogenText: true }), nachweis: [KR('bogen', { r, alpha: 90 })] }); },
    () => { const p = mische([['α = 30°', 'ein Zwölftel vom Kreis'], ['α = 45°', 'ein Achtel vom Kreis'], ['α = 60°', 'ein Sechstel vom Kreis'], ['α = 120°', 'ein Drittel vom Kreis'], ['α = 270°', 'drei Viertel vom Kreis'], ['α = 90°', 'ein Viertel vom Kreis']]).slice(0, 4);
      return zuordnen(Z('Der Mittelpunktswinkel zeigt den Anteil vom Kreis.', 'Ordne zu.'), p, hB1G, { nachweis: [PAARE] }); },
    () => { const [min, w] = wahl([[15, 90], [30, 180], [10, 60], [20, 120], [5, 30]]), r = wahl([6, 12, 30].filter((x) => glatt((3.14 * 2 * x * w) / 360)));
      return zl(Z(`Der große Zeiger einer Uhr ist ${r} cm lang.`, `In ${min} Minuten dreht er sich um ${w}°.`, 'Welchen Weg legt seine Spitze in dieser Zeit zurück?', MIT314), L1(bog(r, w)), [[p3(2 * r), AV], [bog(r, 2 * w), A180], [p3(r), RD]], hB1G,
        { einheit: 'cm', bild: ausschnittBild(r, w, 'cm', { bogenText: 'frage', start: 90 - w }), nachweis: [KR('bogen', { r, alpha: w })] }); },
    () => { const w = wahl([90, 60, 180, 45, 120]), n = 360 / w, b = wahl([5, 7, 12, 2.5, 9]);
      return luecken(Z(`Ein Kreisbogen ist ${n2t(b)} cm lang.`, `Der Mittelpunktswinkel ist α = ${w}°.`, 'Wie lang ist der ganze Umfang?', `360° : ${w}° = {{n}}`, 'u = {{u}} cm'),
        { n: lk(n, [[180 / w, A180]]), u: lk(L1(n * b), [[b, AV], [rund(b / n, 3), SS]]) }, hB1G, { nachweis: [RG(`360 : ${w} = {{n}}`, `{{n}} · ${n2t(b)} = {{u}}`)] }); },
  ]);
  const hB1M = H('M', 'Bogenlänge: b = 2 · π · r · α : 360°. Der Bruch α : 360° ist der Anteil vom ganzen Kreis.', 'Suchst du α oder r? Dann setze die bekannten Werte ein und löse die Gleichung nach der gesuchten Größe auf.');
  S(B1, 'M', [
    () => { const r = zz(25, 95) / 10, w = wahl([35, 50, 70, 80, 100, 110, 130, 140, 160, 200, 250]);
      return zp(Z(`Ein Kreisbogen hat den Radius r = ${n2t(r)} cm und den Mittelpunktswinkel α = ${w}°.`, 'Berechne die Bogenlänge.', RUNDE), (p) => (2 * p * r * w) / 360, [[(p) => 2 * p * r, AV], [(p) => (2 * p * r * w) / 180, A180], [(p) => (p * r * r * w) / 360, UF], [(p) => (p * r * w) / 360, RD]], hB1M,
        { einheit: 'cm', nachweis: [KR('bogen', { r, alpha: w })] }); },
    () => { const r = zz(4, 12), w = wahl([40, 65, 75, 105, 135, 150, 220]);
      return zp(Z('Berechne die Länge des farbigen Kreisbogens.', RUNDE), (p) => (2 * p * r * w) / 360, [[(p) => 2 * p * r, AV], [(p) => (2 * p * r * w) / 180, A180], [(p) => (p * r * r * w) / 360, UF]], hB1M,
        { einheit: 'cm', bild: ausschnittBild(r, w, 'cm', { bogenText: 'frage', namen: true }), nachweis: [KR('bogen', { r, alpha: w })] }); },
    () => { const r = zz(5, 15), w0 = wahl([50, 72, 85, 100, 125, 144]), b = r1((2 * PI * r * w0) / 360);
      return zp(Z(`Ein Kreisbogen mit dem Radius r = ${r} cm ist ${n2t(b)} cm lang.`, 'Berechne den Mittelpunktswinkel α.', RUNDE), (p) => (b * 360) / (2 * p * r), [[(p) => (b * 360) / (p * r), RD], [(p) => (b * 180) / (2 * p * r), A180]], hB1M,
        { einheit: '°', bild: ausschnittBild(r, w0, 'cm', { winkelText: 'frage', bogen: b, namen: true }), nachweis: [KR('alpha-aus-b', { r, b })] }); },
    () => { const w = wahl([40, 60, 75, 90, 120, 150]), b = zz(40, 180) / 10;
      return zp(Z(`Ein Kreisbogen ist ${n2t(b)} cm lang.`, `Sein Mittelpunktswinkel ist α = ${w}°.`, 'Berechne den Radius.', RUNDE), (p) => (b * 360) / (2 * p * w), [[(p) => (b * 360) / (p * w), RD], [(p) => b / (2 * p), AV]], hB1M,
        { einheit: 'cm', nachweis: [KR('r-aus-b', { b, alpha: w })] }); },
    () => { const r = zz(20, 60) / 10, w = wahl([60, 80, 100, 120, 135, 150]);
      return zp(Z(`Ein Beet hat die Form eines Kreisausschnitts mit r = ${n2t(r)} m und α = ${w}°.`, 'Es bekommt ringsum eine Kante aus Steinen.', 'Wie lang wird die Kante?', RUNDE), (p) => (2 * p * r * w) / 360 + 2 * r, [[(p) => (2 * p * r * w) / 360, RV], [(p) => 2 * p * r + 2 * r, AV], [(p) => (2 * p * r * w) / 360 + r, RV]], hB1M,
        { einheit: 'm', bild: ausschnittBild(r, w, 'm', { kreis: false, bogenText: true, namen: true }), nachweis: [KR('ausschnittumfang', { r, alpha: w })] }); },
    () => { const l = wahl([45, 50, 55, 60, 65]), w = wahl([95, 105, 110, 115, 125]);
      return lueckenP(Z(`Im Heft: Ein Scheibenwischer ist ${l} cm lang und schwenkt um ${w}° hin und her.`, 'Zeichne eine Skizze mit Radius und Mittelpunktswinkel.', 'Berechne die Bogenlänge, die seine Spitze bei einem Schwenk zurücklegt.', RUNDE, 'Kontrollwert: b ≈ {{b}} cm'),
        { b: LP((p) => (2 * p * l * w) / 360, [[(p) => 2 * p * l, AV], [(p) => (2 * p * l * w) / 180, A180]]) }, hB1M, { nachweis: [KR('bogen', { r: l, alpha: w }, 'b')] }); },
  ]);
  const hB1E = H('E', 'b = 2 · π · r · α : 360°. Die Bogenlänge wächst gleichmäßig mit dem Radius und mit dem Winkel.');
  S(B1, 'E', [
    () => { const r = zz(4, 12), w = wahl([40, 50, 70, 80, 100, 110]), kk = kind(), b = r1((2 * PI * r * w) / 180);
      return TR(urteil(Z(`Ein Kreisbogen hat r = ${r} cm und α = ${w}°.`, `${kk} rechnet: b = 2 · π · ${r} · ${w} : 180 ≈ ${n2t(b)} cm`, 'Beurteile die Rechnung.'), b, r1((2 * PI * r * w) / 360), A180,
        [[r1(2 * PI * r), AV], [r1((PI * r * r * w) / 360), UF]], hB1E, { term: `2 · π · ${r} · ${w} : 360`, bild: ausschnittBild(r, w, 'cm', { bogenText: true, namen: true }) }, 'cm')); },
    () => { const [r, w, k] = wahl([[6, 60, 2], [9, 40, 2], [12, 45, 3], [18, 50, 5], [9, 120, 6], [12, 150, 10]]);
      return wahl1(Z(`Ein Kreisbogen hat den Radius r = ${r} cm und den Mittelpunktswinkel α = ${w}°.`, 'Gib die Bogenlänge genau an, als Vielfaches von π.'), `${k}π cm`, [[`${2 * k}π cm`, A180], [`${2 * r}π cm`, AV], [`${(r * r * w) / 360}π cm`, UF]], hB1E,
        { nachweis: [KR('bogen', { r, alpha: w })] }); },
    () => { const a = wahl([3, 4, 5, 6]), w = wahl([60, 80, 90, 120]);
      return aw(Z(`Bogen A hat den Radius ${a} cm und den Mittelpunktswinkel ${w}°.`, `Bogen B hat den Radius ${2 * a} cm und den Mittelpunktswinkel ${w / 2}°.`, 'Vergleiche die Bogenlängen.'),
        [opt('Beide Bögen sind gleich lang: doppelter Radius und halber Winkel gleichen sich aus.', true), opt('Bogen A ist länger, denn sein Winkel ist doppelt so groß.', false, AV), opt('Bogen B ist länger, denn sein Radius ist doppelt so groß.', false, AV),
          opt('Bogen B ist doppelt so lang, denn der Radius zählt im Quadrat.', false, UF)], hB1E,
        { nachweis: [RG(`2 · π · ${a} · ${w} : 360 = 2 · π · ${2 * a} · ${w / 2} : 360`), FREI('b = 2 · π · r · α : 360°: Das Produkt r · α bleibt gleich.')] }); },
    () => { const [r, w, k] = wahl([[6, 60, 2], [9, 40, 2], [12, 45, 3], [18, 50, 5], [9, 120, 6], [12, 150, 10]]);
      return zl(Z(`Ein Kreisbogen hat den Radius r = ${r} cm und die Bogenlänge b = ${k}π cm.`, 'Berechne den Mittelpunktswinkel α.'), w, [[2 * w, RD], [w / 2, A180], [(k * 360) / r, AV]], hB1E,
        { einheit: '°', nachweis: [WERT(`${k} · π · 360 : (2 · π · ${r})`), RG(`2 · π · ${r} · ${w} : 360 = ${k} · π`)] }); },
    () => { const w = wahl([15, 25, 35, 40, 55]);
      return zp(Z('Zwei Orte liegen auf dem Äquator der Erde (r = 6371 km).', `Ihre Längengrade unterscheiden sich um ${w}°.`, 'Berechne ihre Entfernung entlang des Äquators.', RUNDE), (p) => (2 * p * 6371 * w) / 360, [[(p) => 2 * p * 6371, AV], [(p) => (2 * p * 6371 * w) / 180, A180]], hB1E,
        { einheit: 'km', nachweis: [KR('bogen', { r: 6371, alpha: w })] }); },
    () => { const l = wahl([60, 80, 90, 120, 150]), w = wahl([12, 15, 18, 20, 25]);
      return lueckenP(Z(`Im Heft: Ein Pendel ist ${l} cm lang.`, `Es schwingt aus der Mitte um ${w}° nach links und um ${w}° nach rechts.`, 'Skizziere das Pendel und berechne den Weg der Pendelspitze von ganz links nach ganz rechts.', RUNDE, 'Kontrollwert: b ≈ {{b}} cm'),
        { b: LP((p) => (2 * p * l * 2 * w) / 360, [[(p) => (2 * p * l * w) / 360, SS], [(p) => (2 * p * l * 2 * w) / 180, A180]]) }, hB1E, { nachweis: [KR('bogen', { r: l, alpha: 2 * w }, 'b')] }); },
  ]);

  // ================= B2: Kreisausschnitt =================
  const hB2F = H('F', 'Ein Kreisausschnitt ist ein Stück von der Kreisfläche. Der Halbkreis hat die Hälfte der Fläche, der Viertelkreis ein Viertel.',
    ['Kreis 80 cm², Halbkreis: 80 cm² : 2 = 40 cm².', 'Kreis 80 cm², Viertelkreis: 80 cm² : 4 = 20 cm².'], 'Suche zuerst den Anteil: Hälfte, Viertel oder Achtel? Teile dann die Kreisfläche durch 2, 4 oder 8.');
  S(B2, 'F', [
    () => { const r = wahl([10, 20, 2, 4]), w = wahl([90, 180]), [wort, n] = TEIL[w], A = p3(r * r);
      return luecken(Z(`Der ganze Kreis hat den Flächeninhalt ${n2t(A)} cm².`, `Der Kreisausschnitt ist ${wort} vom Kreis.`, 'Wie groß ist der Kreisausschnitt?', `Aₛ = ${n2t(A)} cm² : {{n}}`, 'Aₛ = {{a}} cm²'),
        { n: lk(n, [[n === 2 ? 4 : 2, A180]]), a: lk(L1(rund(A / n, 4)), [[A, AV], [rund(A / (n === 2 ? 4 : 2), 4), A180]]) }, hB2F,
        { bild: ausschnittBild(r, w, 'cm'), nachweis: [RG(`${n2t(A)} : {{n}} = {{a}}`), KR('ausschnitt', { r, alpha: w }, 'a')] }); },
    () => { const w = wahl([45, 90]), r = wahl([3, 4, 5]);
      return aw(Z(`Der Winkel am Mittelpunkt ist ${w}°.`, 'Welcher Anteil von der Kreisfläche ist gefärbt?'),
        [opt(w === 90 ? 'ein Viertel' : 'ein Achtel', true), opt(w === 90 ? 'die Hälfte' : 'ein Viertel', false, A180), opt(w === 90 ? 'ein Achtel' : 'die Hälfte', false, A180)], hB2F,
        { bild: ausschnittBild(r, w, 'cm', { rText: false }), nachweis: [RG(`360 : ${w} = ${360 / w}`), { art: 'anteil', alpha: w }] }); },
    () => { const r = wahl([10, 20, 2, 4]), A = p3(r * r);
      return luecken(Z('Das Bild zeigt einen Halbkreis.', 'Berechne seinen Flächeninhalt.', MIT314, `ganzer Kreis: A = 3,14 · ${r} · ${r} cm² = {{A}} cm²`, 'Halbkreis: Aₛ = A : 2 = {{a}} cm²'),
        { A: lk(L1(A), [[p3(2 * r), UF]]), a: lk(L1(rund(A / 2, 4)), [[A, HG], [rund(A / 4, 4), A180]]) }, hB2F,
        { bild: ausschnittBild(r, 180, 'cm', { start: 0 }), nachweis: [RG(`3,14 · ${r} · ${r} = {{A}}`, '{{A}} : 2 = {{a}}'), KR('ausschnitt', { r, alpha: 180 }, 'a')] }); },
    () => { const [r, n] = wahl([[20, 8], [20, 4], [10, 4], [10, 8]]), A = p3(r * r);
      return zl(Z(`Eine runde Pizza hat den Flächeninhalt ${n2t(A)} cm².`, `Sie wird in ${n} gleich große Stücke geschnitten.`, 'Wie groß ist ein Stück?'), L1(rund(A / n, 4)), [[A, AV], [rund((2 * A) / n, 4), A180]], hB2F,
        { einheit: 'cm²', bild: ausschnittBild(r, 360 / n, 'cm', { rText: false }), nachweis: [WERT(`${n2t(A)} : ${n}`), KR('ausschnitt', { r, alpha: 360 / n })] }); },
    () => { const r = wahl([10, 20, 4]), A = p3(r * r);
      return tabelle(Z(`Ein Kreis hat den Flächeninhalt ${n2t(A)} cm².`, 'Ergänze die Tabelle.'), ['Anteil vom Kreis', 'Winkel am Mittelpunkt', 'Flächeninhalt'], [['die Hälfte', L('w'), L('h')], ['ein Viertel', '90°', L('v')]],
        { w: lk(180, [[90, A180], [360, AV]]), h: lk(L1(rund(A / 2, 4)), [[A, AV]]), v: lk(L1(rund(A / 4, 4)), [[A, AV], [rund(A / 2, 4), A180]]) }, hB2F,
        { bild: ausschnittBild(r, 90, 'cm', { start: 0 }), nachweis: [RG('360 : 2 = {{w}}'), KR('ausschnitt', { r, alpha: 180 }, 'h'), KR('ausschnitt', { r, alpha: 90 }, 'v')] }); },
    () => { const r = wahl([10, 20, 2, 4]), A = p3(r * r);
      return zl(Z('Ein Rasensprenger bewässert einen Halbkreis.', `Der ganze Kreis wäre ${n2t(A)} m² groß.`, 'Wie groß ist die nasse Fläche?'), L1(rund(A / 2, 4)), [[A, HG], [rund(A / 4, 4), A180]], hB2F,
        { einheit: 'm²', bild: ausschnittBild(r, 180, 'm', { start: 0 }), nachweis: [WERT(`${n2t(A)} : 2`), KR('ausschnitt', { r, alpha: 180 })] }); },
  ]);
  const hB2G = H('G', 'Der Mittelpunktswinkel zeigt den Anteil vom Kreis: 360° : α sagt, durch welche Zahl du die Kreisfläche teilst.',
    ['r = 10 cm, α = 90°: 360° : 90° = 4. A = 3,14 · 10² cm² = 314 cm². Aₛ = 314 cm² : 4 = 78,5 cm².', 'r = 10 cm, α = 180°: Aₛ = 314 cm² : 2 = 157 cm².'], 'Rechne in drei Schritten: Anteil suchen, ganze Kreisfläche berechnen, teilen.');
  S(B2, 'G', [
    () => { const [r, w] = paarA([30, 45, 60, 90, 120]), n = 360 / w, A = p3(r * r);
      return luecken(Z(`Ein Kreisausschnitt hat den Radius r = ${r} cm und den Mittelpunktswinkel α = ${w}°.`, 'Berechne seinen Flächeninhalt.', MIT314, `360° : ${w}° = {{n}}`, `A = 3,14 · ${r}² cm² = {{A}} cm²`, 'Aₛ = {{a}} cm²'),
        { n: lk(n, [[180 / w, A180]]), A: lk(L1(A), [[p3(2 * r), UF]]), a: lk(L1(aus(r, w)), [[A, AV], [aus(r, 2 * w), A180]]) }, hB2G,
        { nachweis: [RG(`360 : ${w} = {{n}}`, `3,14 · ${r}² = {{A}}`, '{{A}} : {{n}} = {{a}}'), KR('ausschnitt', { r, alpha: w }, 'a')] }); },
    () => { const [r, w] = paarA([60, 120, 270, 45]);
      return zl(Z('Im Bild stehen der Radius und der Mittelpunktswinkel.', 'Berechne den Flächeninhalt von dem Kreisausschnitt.', MIT314), L1(aus(r, w)), [[p3(r * r), AV], [aus(r, 2 * w), A180], [bog(r, w), UF]], hB2G,
        { einheit: 'cm²', bild: ausschnittBild(r, w, 'cm'), nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const r = wahl([5, 10, 20, 8]);
      return aw(Z(`Ein Kreisausschnitt hat den Radius r = ${r} cm und den Mittelpunktswinkel α = 90°.`, 'Welche Rechnung ergibt seinen Flächeninhalt?'),
        [opt(`3,14 · ${r}² cm² : 4`, true), opt(`3,14 · ${r}² cm²`, false, AV), opt(`2 · 3,14 · ${r} cm : 4`, false, UF)], hB2G,
        { bild: ausschnittBild(r, 90, 'cm'), nachweis: [KR('ausschnitt', { r, alpha: 90 })] }); },
    () => { const [r, w] = paarA([60, 90, 120, 180], [6, 12, 10, 20]);
      return zl(Z(`Ein Rasensprenger dreht sich um ${w}°.`, `Er spritzt ${r} m weit.`, 'Wie groß ist die nasse Fläche?', MIT314), L1(aus(r, w)), [[p3(r * r), AV], [aus(r, 2 * w), A180], [bog(r, w), UF]], hB2G,
        { einheit: 'm²', bild: ausschnittBild(r, w, 'm'), nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const [r, w] = paarA([90, 60, 45], [6, 10, 20, 12]), kk = kind(), A = p3(r * r);
      return aw(Z(`Ein Kreisausschnitt hat r = ${r} cm und α = ${w}°.`, `${kk} rechnet: Aₛ = 3,14 · ${r}² cm² = ${n2t(A)} cm²`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. Das ist der ganze Kreis. Richtig ist Aₛ = ${n2t(aus(r, w))} cm².`, true), opt('Richtig. So groß ist der Kreisausschnitt.', false, AV), opt(`Falsch. Geteilt wird durch 180°. Richtig ist Aₛ = ${n2t(aus(r, 2 * w))} cm².`, false, A180)], hB2G,
        { bild: ausschnittBild(r, w, 'cm'), nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const w = wahl([90, 60, 180, 45, 120]), n = 360 / w, a = wahl([78.5, 12.5, 31.4, 20, 15.7]);
      return luecken(Z(`Ein Kreisausschnitt ist ${n2t(a)} cm² groß.`, `Der Mittelpunktswinkel ist α = ${w}°.`, 'Wie groß ist die ganze Kreisfläche?', `360° : ${w}° = {{n}}`, 'A = {{A}} cm²'),
        { n: lk(n, [[180 / w, A180]]), A: lk(L1(rund(n * a, 4)), [[a, AV], [rund(a / n, 4), SS]]) }, hB2G, { nachweis: [RG(`360 : ${w} = {{n}}`, `{{n}} · ${n2t(a)} = {{A}}`)] }); },
  ]);
  const hB2M = H('M', 'Kreisausschnitt: Aₛ = π · r² · α : 360°. Der Bruch α : 360° ist der Anteil vom ganzen Kreis.', 'Suchst du α oder r? Dann setze die bekannten Werte ein und löse nach der gesuchten Größe auf. Beim Radius ziehst du zuletzt die Wurzel.');
  S(B2, 'M', [
    () => { const r = zz(25, 95) / 10, w = wahl([35, 50, 70, 80, 100, 110, 130, 140, 160, 200, 250]);
      return zp(Z(`Ein Kreisausschnitt hat den Radius r = ${n2t(r)} cm und den Mittelpunktswinkel α = ${w}°.`, 'Berechne den Flächeninhalt.', RUNDE), (p) => (p * r * r * w) / 360, [[(p) => p * r * r, AV], [(p) => (p * r * r * w) / 180, A180], [(p) => (2 * p * r * w) / 360, UF]], hB2M,
        { einheit: 'cm²', nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const r = zz(4, 12), w = wahl([40, 65, 75, 105, 135, 150, 220]);
      return zp(Z('Berechne den Flächeninhalt des Kreisausschnitts.', RUNDE), (p) => (p * r * r * w) / 360, [[(p) => p * r * r, AV], [(p) => (p * r * r * w) / 180, A180], [(p) => (2 * p * r * w) / 360, UF]], hB2M,
        { einheit: 'cm²', bild: ausschnittBild(r, w, 'cm', { namen: true }), nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const r = zz(5, 12), w0 = wahl([50, 72, 85, 100, 125, 144]), A = r1((PI * r * r * w0) / 360);
      return zp(Z(`Ein Kreisausschnitt mit dem Radius r = ${r} cm hat den Flächeninhalt ${n2t(A)} cm².`, 'Berechne den Mittelpunktswinkel α.', RUNDE), (p) => (A * 360) / (p * r * r), [[(p) => (A * 360) / (2 * p * r), UF], [(p) => (A * 180) / (p * r * r), A180]], hB2M,
        { einheit: '°', bild: ausschnittBild(r, w0, 'cm', { winkelText: 'frage', namen: true }), nachweis: [KR('alpha-aus-As', { r, A })] }); },
    () => { const w = wahl([40, 60, 75, 90, 120, 150]), A = zz(20, 150);
      return zp(Z(`Ein Kreisausschnitt ist ${A} cm² groß.`, `Sein Mittelpunktswinkel ist α = ${w}°.`, 'Berechne den Radius.', RUNDE), (p) => Math.sqrt((A * 360) / (p * w)), [[(p) => (A * 360) / (p * w), WV], [(p) => Math.sqrt(A / p), AV]], hB2M,
        { einheit: 'cm', nachweis: [KR('r-aus-As', { A, alpha: w })] }); },
    () => { const d = wahl([26, 28, 30, 32, 36, 40]), n = wahl([5, 6, 8, 12]);
      return zp(Z(`Eine Pizza hat den Durchmesser ${d} cm.`, `Sie wird in ${n} gleich große Stücke geschnitten.`, 'Berechne den Flächeninhalt von einem Stück.', RUNDE), (p) => (p * d * d) / 4 / n, [[(p) => (p * d * d) / n, RD], [(p) => (p * d * d) / 4, AV], [(p) => (p * d) / n, UF]], hB2M,
        { einheit: 'cm²', bild: ausschnittBild(d / 2, 360 / n, 'cm', { rText: false, winkelText: false }), nachweis: [KR('ausschnitt', { r: d / 2, alpha: 360 / n })] }); },
    () => { const r = wahl([6.5, 7.5, 8.5, 9.5, 11.5]), w = wahl([100, 135, 150, 210, 240]);
      return lueckenP(Z(`Im Heft: Ein Rasensprenger spritzt ${n2t(r)} m weit und dreht sich um ${w}°.`, 'Skizziere die bewässerte Fläche mit Radius und Mittelpunktswinkel.', 'Berechne den Flächeninhalt.', RUNDE, 'Kontrollwert: Aₛ ≈ {{a}} m²'),
        { a: LP((p) => (p * r * r * w) / 360, [[(p) => p * r * r, AV], [(p) => (2 * p * r * w) / 360, UF]]) }, hB2M, { nachweis: [KR('ausschnitt', { r, alpha: w }, 'a')] }); },
  ]);
  const hB2E = H('E', 'Aₛ = π · r² · α : 360°. Mit der Bogenlänge geht es auch: Aₛ = b · r : 2.');
  S(B2, 'E', [
    () => { const r = zz(4, 12), w = wahl([40, 50, 70, 80, 100, 110]), kk = kind(), b = r1((2 * PI * r * w) / 360);
      return TR(urteil(Z(`Ein Kreisausschnitt hat r = ${r} cm und α = ${w}°.`, `${kk} rechnet für den Flächeninhalt: 2 · π · ${r} · ${w} : 360 ≈ ${n2t(b)} cm²`, 'Beurteile die Rechnung.'), b, r1((PI * r * r * w) / 360), UF,
        [[r1(PI * r * r), AV], [r1((PI * r * r * w) / 180), A180]], hB2E, { term: `π · ${r}² · ${w} : 360`, bild: ausschnittBild(r, w, 'cm', { namen: true }) }, 'cm²')); },
    () => { const [r, w, k] = wahl([[6, 60, 6], [6, 90, 9], [12, 45, 18], [9, 40, 9], [12, 150, 60], [6, 120, 12], [10, 36, 10], [10, 72, 20]]);
      return wahl1(Z(`Ein Kreisausschnitt hat den Radius r = ${r} cm und den Mittelpunktswinkel α = ${w}°.`, 'Gib den Flächeninhalt genau an, als Vielfaches von π.'), `${k}π cm²`, [[`${2 * k}π cm²`, A180], [`${r * r}π cm²`, AV], [`${(r * w) / 180}π cm²`, UF]], hB2E,
        { nachweis: [KR('ausschnitt', { r, alpha: w })] }); },
    () => { const r = wahl([6, 8, 10, 12, 14]), b = wahl([5, 7, 9, 11, 4.5]);
      return zl(Z(`Ein Kreisausschnitt hat den Radius r = ${r} cm und die Bogenlänge b = ${n2t(b)} cm.`, 'Berechne den Flächeninhalt ohne den Mittelpunktswinkel.'), L1((b * r) / 2), [[b * r, SS], [rund((b * r * r) / 2, 3), UF]], hB2E,
        { einheit: 'cm²', nachweis: [WERT(`${n2t(b)} · ${r} : 2`), FREI('Aₛ = b · r : 2, denn Aₛ : (π · r²) = b : (2 · π · r).')] }); },
    () => aw(Z('Bei einem Kreisausschnitt wird der Radius verdoppelt und der Mittelpunktswinkel halbiert.', 'Wie ändert sich der Flächeninhalt?'),
      [opt('Er verdoppelt sich: Der Radius zählt im Quadrat (· 4), der Winkel einfach (: 2).', true), opt('Er bleibt gleich: Verdoppeln und Halbieren gleichen sich aus.', false, UF), opt('Er vervierfacht sich: Nur der Radius zählt.', false, AV),
        opt('Er halbiert sich: Nur der Winkel zählt.', false, QD)], hB2E,
      { nachweis: [RG('π · 6² · 30 : 360 = 2 · π · 3² · 60 : 360'), FREI('Aₛ = π · r² · α : 360°: (2r)² · (α : 2) = 2 · r² · α.')] }),
    () => { const l = wahl([45, 50, 55, 60]), i = wahl([10, 15, 20]), w = wahl([90, 100, 110, 120]);
      return zp(Z(`Ein Scheibenwischer schwenkt um ${w}°.`, `Sein Wischblatt ist ${l} cm lang und beginnt ${i} cm vom Drehpunkt entfernt.`, 'Berechne die gewischte Fläche in Quadratdezimetern.', RUNDE),
        (p) => (p * ((l + i) ** 2 - i * i) * w) / 36000, [[(p) => (p * ((l + i) ** 2 - i * i) * w) / 360, EV], [(p) => (p * (l + i) ** 2 * w) / 36000, SS], [(p) => (p * l * l * w) / 36000, 'kreisring-differenz']], hB2E,
        { einheit: 'dm²', nachweis: [WERT(`(π · ${l + i}² − π · ${i}²) · ${w} : 360 : 100`), FREI('Großer Kreisausschnitt minus kleiner Kreisausschnitt; 100 cm² sind 1 dm².')] }); },
    () => { const w = wahl([40, 60, 80, 100, 120]), A = wahl([30, 45, 60, 75, 90]);
      return lueckenP(Z(`Im Heft: Ein Kreisausschnitt hat den Flächeninhalt ${A} cm² und den Mittelpunktswinkel α = ${w}°.`, 'Stelle die Formel nach r um und berechne den Radius.', 'Berechne dann den Umfang des Kreisausschnitts.', RUNDE, 'Kontrollwert: u ≈ {{u}} cm'),
        { u: LP((p) => { const r = Math.sqrt((A * 360) / (p * w)); return 2 * r + (2 * p * r * w) / 360; }, [[(p) => { const r = Math.sqrt((A * 360) / (p * w)); return (2 * p * r * w) / 360; }, RV]]) }, hB2E,
        { nachweis: [WERT(`2 · √(${A} · 360 : (π · ${w})) + 2 · π · √(${A} · 360 : (π · ${w})) · ${w} : 360`, 'u')] }); },
  ]);
}
