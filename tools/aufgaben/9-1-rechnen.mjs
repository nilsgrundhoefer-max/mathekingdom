// Aufgaben zu 9.1.5 „Quadratwurzeln multiplizieren und dividieren“ (Q1, Q2), 9.1.6 „Rechnen mit Quadratwurzeln“ (V1, V2)
// und 9.1.7 „Kubikwurzeln und n-te Wurzeln“ (K1, K2) nach ADR 0078.
// Ergebnisse mit Wurzel tippt das Kind in die Term-Eingabe (Taste √). Ohne Angabe muss der Term fertig sein: Unter der Wurzel steht
// keine Quadratzahl mehr als Faktor. Kubik- und n-te Wurzeln stehen nur im Text; die Ergebnisse sind Zahlen.
// Variablen unter der Wurzel nur auf E, immer mit dem Satz „Alle Variablen stehen für positive Zahlen.“ Den Nenner wurzelfrei
// machen ebenfalls nur auf E.

import { S, H, Z, zz, wahl, mische, kind, B, luecken, tabelle, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, wterm, dz, kw, hoch, WERT, RG, PAARE } from './9-1-gemeinsam.mjs';

const Q1 = '9.1.5-Q1', Q2 = '9.1.5-Q2', V1 = '9.1.6-V1', V2 = '9.1.6-V2', K1 = '9.1.7-K1', K2 = '9.1.7-K2';
const ALLE = 'Alle Variablen stehen für positive Zahlen.';
// Die richtige Antwort ist die fertig vereinfachte Form des Terms (Prüfer: tools/pruefe-wurzeln9.mjs).
const FERTIG = (t) => [{ art: 'fertig', term: String(t) }];
// Die richtige Antwort ist die größte Quadratzahl, durch die die Zahl teilbar ist.
const QFAKTOR = (zahl) => [{ art: 'quadratfaktor', zahl }];
// Zwei, drei oder vier Aussagen aus wahren und falschen; mindestens eine wahre.
const auswahlAus = (wahr, falsch, nw, nf) => mische([...mische(wahr).slice(0, nw), ...mische(falsch).slice(0, nf)]);
// Radikand n = k² · r mit quadratfreiem r.
const ZERLEGT = [[8, 2, 2], [12, 2, 3], [18, 3, 2], [20, 2, 5], [27, 3, 3], [28, 2, 7], [45, 3, 5], [50, 5, 2], [75, 5, 3], [32, 4, 2], [48, 4, 3], [63, 3, 7]];
// Wurzelzeichen mit Wurzelexponent k: ∛ für 3, sonst „⁴√“ usw. (k = 2: √).
const wz = (k) => (k === 2 ? '√' : k === 3 ? '∛' : `${hoch(k)}√`);
const ganz = (x) => (Number.isInteger(x) ? x : null);

export function rechnen9() {
  // ================= Q1: Quadratwurzeln multiplizieren =================
  const hQ1F = H('F', 'Zwei Wurzeln darfst du unter eine Wurzel schreiben. Dann nimmst du die Zahlen darunter mal.',
    ['√2 · √8 = √16 = 4', '√3 · √12 = √36 = 6', '√5 · √20 = √100 = 10'], 'Nimm die Zahlen unter der Wurzel mal. Suche das Ergebnis in der Tafel.');
  S(Q1, 'F', [
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 4], [2, 5], [3, 5], [4, 5]]);
      return luecken(Z('Ziehe zuerst jede Wurzel einzeln.', `Ergänze: √${a * a} · √${b * b} = {{a}} · {{b}} = {{c}}`), { a: lk(a, [[a * a / 2, 'wurzel-halbiert']]), b: lk(b, [[b * b / 2, 'wurzel-halbiert']]), c: lk(a * b, [[a * a * b * b, 'wurzel-quadriert']]) }, hQ1F,
        { bild: B.rechtecke({ b: a, h: a, raster: true, oben: `√${a * a}` }, { b: b, h: b, raster: true, oben: `√${b * b}` }), nachweis: RG(`√${a * a} = {{a}}`, `√${b * b} = {{b}}`, `{{a}} · {{b}} = {{c}}`) }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [2, 5], [3, 4], [2, 6], [3, 3]]);
      return luecken(Z('Rechne zuerst unter der Wurzel.', `Ergänze: √(${a * a} · ${b * b}) = √{{a}} = {{b}}`), { a: lk(a * a * b * b, [[a * a + b * b, 'wurzel-mal-plus']]), b: lk(a * b, [[a * a * b * b / 2, 'wurzel-halbiert']]) }, hQ1F,
        { bild: B.rechtecke({ b: a * b, h: a * b, raster: true, oben: '?' }), nachweis: RG(`√(${a * a} · ${b * b}) = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const [a, b, k] = wahl([[2, 8, 4], [3, 12, 6], [2, 18, 6], [3, 27, 9], [2, 32, 8], [5, 20, 10]]);
      return wahl1(`Kreuze den Wert von √${a} · √${b} an.`, k, [[`√${a + b}`, 'wurzel-mal-plus'], [a * b, 'wurzel-quadriert']], hQ1F, { bild: B.quadrattafel(1, 10, { markiert: [k] }), nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, b, k] = wahl([[2, 8, 4], [3, 12, 6], [2, 18, 6], [3, 27, 9], [2, 32, 8], [5, 20, 10], [2, 50, 10]]);
      return luecken(Z('Schreibe beide Zahlen unter eine Wurzel.', `Ergänze: √${a} · √${b} = √{{a}} = {{b}}`), { a: lk(a * b, [[a + b, 'wurzel-mal-plus']]), b: lk(k, [[a * b / 2, 'wurzel-halbiert']]) }, hQ1F,
        { bild: B.quadrattafel(1, 10), nachweis: RG(`√${a} · √${b} = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const [a, b] = wahl([[2, 8], [3, 12], [4, 9], [2, 18], [5, 20], [4, 16]]), k = Math.sqrt(a * b);
      return zl(Z(`Ein Rechteck ist ${a} Kästchen breit und ${b} Kästchen lang.`, 'Ein Quadrat hat gleich viele Kästchen.', 'Berechne die Seitenlänge des Quadrats.'), k, [[a * b / 2, 'wurzel-halbiert'], [a * b / 4, 'umfang-flaeche-verwechselt']], hQ1F,
        { bild: B.rechtecke({ b, h: a, raster: true }, { b: k, h: k, oben: '?' }), nachweis: WERT(`√(${a} · ${b})`) }); },
    () => { const p = mische([[2, 8, 4], [3, 27, 9], [2, 32, 8], [5, 20, 10], [3, 12, 6], [2, 2, 2]]).filter((x, i, l) => l.findIndex((y) => y[2] === x[2]) === i).slice(0, 3);
      return zuordnen('Ordne jedem Produkt seinen Wert zu.', p.map(([a, b, k]) => [`√${a} · √${b}`, k]), hQ1F, { bild: B.quadrattafel(1, 10), nachweis: PAARE }); },
  ]);
  const hQ1G = H('G', 'Es gilt √a · √b = √(a · b). Nimm die Radikanden mal und ziehe dann die Wurzel.',
    ['√2 · √50 = √100 = 10', '√3 · √48 = √144 = 12', '√6 · √24 = √144 = 12'], 'Schreibe beide Radikanden unter eine Wurzel. Suche dann die Quadratzahl.');
  S(Q1, 'G', [
    () => { const [a, b, k] = wahl([[3, 27, 9], [2, 50, 10], [5, 20, 10], [2, 72, 12], [3, 48, 12], [6, 24, 12], [7, 28, 14], [2, 98, 14], [5, 45, 15], [3, 75, 15]]);
      return zl(`Berechne √${a} · √${b}.`, k, [[a * b, 'wurzel-quadriert'], [a * b / 2, 'wurzel-halbiert']], hQ1G, { bild: B.quadrattafel(9, 20), nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, b, k] = wahl([[5, 20, 10], [2, 50, 10], [3, 12, 6], [2, 32, 8], [7, 7, 7], [6, 6, 6], [2, 128, 16], [5, 80, 20]]);
      return luecken(`Ergänze: √${a} · √${b} = √{{a}} = {{b}}`, { a: lk(a * b, [[a + b, 'wurzel-mal-plus']]), b: lk(k, [[a * b / 2, 'wurzel-halbiert']]) }, hQ1G, { nachweis: RG(`√${a} · √${b} = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const [a, b, k] = wahl([[8, 2, 4], [18, 2, 6], [12, 3, 6], [27, 3, 9], [20, 5, 10], [32, 2, 8]]);
      return zl(Z(`Ein Rechteck ist √${a} cm lang und √${b} cm breit.`, 'Berechne den Flächeninhalt.'), k, [[a * b, 'wurzel-quadriert'], [a + b, 'wurzel-mal-plus']], hQ1G,
        { einheit: 'cm²', bild: B.rechtecke({ b: 6, h: 3, oben: `√${a} cm`, links: `√${b} cm`, innen: '?' }), nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [n, m] = mische([2, 3, 5, 6, 7, 10, 11, 13]).slice(0, 2);
      return luecken(Z(`Ergänze: √${n} · √${n} = {{a}}`, `√${m} · √${m} = {{b}}`), { a: lk(n, [[n * n, 'wurzel-quadriert']]), b: lk(m, [[m * m, 'wurzel-quadriert']]) }, hQ1G, { bild: B.rechtecke({ b: 4, h: 4, oben: `√${n}`, links: `√${n}`, innen: '?' }), nachweis: RG(`√${n} · √${n} = {{a}}`, `√${m} · √${m} = {{b}}`) }); },
    () => { const [a, b, k] = wahl([[2, 8, 4], [3, 12, 6], [2, 18, 6], [3, 27, 9]]), [p, q] = wahl([[4, 9], [4, 25], [9, 16], [16, 25]]);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`√${a} · √${b} = ${k}`, true], [`√${a} · √${b} = √${a + b}`, false, 'wurzel-mal-plus'], [`√${p} · √${q} = ${p * q}`, false, 'wurzel-quadriert']]), hQ1G); },
    () => { const [p, q] = wahl([[4, 9], [4, 25], [9, 16], [16, 25], [9, 25], [4, 16]]), k = kind();
      return urteil(rechnet(k, `√${p} · √${q} = √${p + q}`), `√${p} · √${q}`, `√${p + q}`, Math.sqrt(p * q), false, 'wurzel-mal-plus', [[p * q, 'wurzel-quadriert']], hQ1G); },
  ]);
  const hQ1M = H('M', 'Es gilt √a · √b = √(a · b), auch für Dezimalzahlen und Brüche. Suche im Produkt eine Quadratzahl.',
    'Schreibe alles unter eine Wurzel und rechne dort aus. Prüfe das Ergebnis mit dem Quadrieren.');
  S(Q1, 'M', [
    () => { const [a, b, k, p] = wahl([['0,2', '0,8', '0,4', '0,16'], ['0,3', '1,2', '0,6', '0,36'], ['0,2', '1,8', '0,6', '0,36'], ['0,3', '2,7', '0,9', '0,81'], ['1,6', '0,1', '0,4', '0,16'], ['2', '0,08', '0,4', '0,16']]);
      return zl(`Berechne √${a} · √${b}.`, k, [[p, 'wurzel-quadriert'], [dz(Number(k.replace(',', '')), 2), 'wurzel-komma']], hQ1M, { nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, b, c, d, z, n] = wahl([[2, 3, 3, 8, 1, 2], [3, 5, 5, 12, 1, 2], [2, 5, 5, 18, 1, 3], [3, 2, 2, 27, 1, 3], [2, 7, 7, 8, 1, 2]]);
      return luecken(`Ergänze: √(${a}⁄${b}) · √(${c}⁄${d}) = {{z}}⁄{{n}}`, { z: lk(z), n: lk(n, [[n * n, 'wurzel-bruch-halb']]) }, hQ1M, { nachweis: RG(`√(${a}⁄${b}) · √(${c}⁄${d}) = {{z}}⁄{{n}}`) }); },
    () => { const [s, k] = wahl([[3, 6], [2, 4], [5, 10], [2, 6], [3, 9], [7, 14]]);
      return luecken(`Ergänze die Zahl unter der Wurzel: √${s} · √{{a}} = ${k}`, { a: lk(k * k / s, [[k * k - s, 'wurzel-mal-plus'], [k / s, 'wurzel-quadriert']]) }, hQ1M, { nachweis: RG(`√${s} · √{{a}} = ${k}`) }); },
    () => { const [a, b, c, k] = wahl([[2, 3, 6, 6], [2, 5, 10, 10], [3, 5, 15, 15], [2, 7, 14, 14], [2, 6, 12, 12], [3, 4, 12, 12]]);
      return zl(`Berechne √${a} · √${b} · √${c}.`, k, [[a * b * c, 'wurzel-quadriert']], hQ1M, { nachweis: WERT(`√${a} · √${b} · √${c}`) }); },
    () => { const [x, y, k, e] = wahl([['18', '2', 6, 'dm'], ['0,5', '4,5', '1,5', 'm'], ['1,6', '10', 4, 'm'], ['0,8', '0,2', '0,4', 'm'], ['27', '3', 9, 'dm'], ['2,5', '0,4', 1, 'm']]);
      return zl(Z('Der Boden einer Kiste ist ein Rechteck.', `Er ist √${x} ${e} lang und √${y} ${e} breit.`, 'Berechne den Flächeninhalt des Bodens.'), k, [[dz(Math.round(Number(x.replace(',', '.')) * Number(y.replace(',', '.')) * 100), 2), 'wurzel-quadriert']], hQ1M,
        { einheit: `${e}²`, bild: B.rechtecke({ b: 6, h: 3, oben: `√${x} ${e}`, links: `√${y} ${e}`, innen: '?' }), nachweis: WERT(`√${x} · √${y}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['√0,1 · √0,9 = 0,3', true], ['√2 · √3 = √6', true], ['√(4 · 25) = 10', true], ['√(1⁄2) · √(1⁄8) = 1⁄4', true]],
      [['√2 · √3 = √5', false, 'wurzel-mal-plus'], ['√0,4 · √0,1 = 0,02', false, 'wurzel-komma'], ['√5 · √5 = 25', false, 'wurzel-quadriert']], 2, 2), hQ1M),
  ]);
  const hQ1E = H('E', 'Das Gesetz √a · √b = √(a · b) gilt für alle positiven Zahlen, auch für Terme mit Variablen. Bei Klammern hilft eine binomische Formel.');
  S(Q1, 'E', [
    () => { const [a, b, k] = wahl([[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9]]);
      return wterm(Z(ALLE, `Vereinfache √(${a}x) · √(${b}x).`), `${k}x`, [[`${a * b}x²`, 'wurzel-quadriert'], [`${a * b}x`, 'wurzel-quadriert']], hQ1E, { variablen: ['x'], nachweis: WERT(`√(${a}x) · √(${b}x)`) }); },
    () => { const [a, b, k, p] = wahl([['0,5', '4,5', '1,5', '2,25'], ['1,2', '0,3', '0,6', '0,36'], ['2,5', '0,9', '1,5', '2,25'], ['0,6', '2,4', '1,2', '1,44'], ['0,8', '1,8', '1,2', '1,44'], ['0,7', '2,8', '1,4', '1,96']]);
      return zl(`Berechne √${a} · √${b}.`, k, [[p, 'wurzel-quadriert'], [dz(Number(k.replace(',', '')), 2), 'wurzel-komma']], hQ1E, { nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, b] = wahl([[7, 3], [5, 2], [11, 7], [6, 5], [10, 3], [13, 5]]);
      return zl(`Berechne (√${a} + √${b}) · (√${a} − √${b}).`, a - b, [[a + b, 'binom-vorzeichen']], hQ1E, { nachweis: WERT(`(√${a} + √${b}) · (√${a} − √${b})`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['√a · √b = √(ab)', true], ['√a · √a = a', true], ['√a · √b = √(a + b)', false, 'wurzel-mal-plus'], ['√(2a) · √(8a) = 4a', true], ['√(3a) · √(3a) = 9a', false, 'wurzel-quadriert']]), hQ1E, { kompetenz: ['argumentieren'] }),
    () => { const [a, b, k] = wahl([[12, 27, 18], [8, 18, 12], [20, 45, 30], [18, 32, 24], [12, 75, 30], [27, 48, 36]]);
      return zl(Z(`Ein rechteckiges Stoffstück ist √${a} dm lang und √${b} dm breit.`, 'Berechne den Flächeninhalt.'), k, [[a * b, 'wurzel-quadriert'], [a + b, 'wurzel-mal-plus']], hQ1E, { einheit: 'dm²', nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, b, c] = wahl([[2, 3, 6], [2, 5, 10], [3, 5, 15], [2, 7, 14]]), k = kind();
      return urteil(rechnet(k, `√${a} · √${b} · √${c} = √${a + b + c}`), `√${a} · √${b} · √${c}`, `√${a + b + c}`, c, false, 'wurzel-mal-plus', [[a * b * c, 'wurzel-quadriert']], hQ1E); },
  ]);

  // ================= Q2: Quadratwurzeln dividieren =================
  const hQ2F = H('F', 'Zwei Wurzeln darfst du unter eine Wurzel schreiben. Dann teilst du die Zahlen darunter.',
    ['√50 : √2 = √25 = 5', '√18 : √2 = √9 = 3', '√27 : √3 = √9 = 3'], 'Teile die Zahlen unter der Wurzel. Suche das Ergebnis in der Tafel.');
  const tafelBis = (p) => B.quadrattafel(Math.max(1, p - 9), Math.max(p, 10));
  S(Q2, 'F', [
    () => { const [p, q] = wahl([[6, 2], [8, 2], [9, 3], [10, 5], [12, 4], [12, 3], [15, 5], [8, 4]]);
      return luecken(Z('Ziehe zuerst jede Wurzel einzeln.', `Ergänze: √${p * p} : √${q * q} = {{a}} : {{b}} = {{c}}`), { a: lk(p, [[p * p / 2, 'wurzel-halbiert']]), b: lk(q, [[q * q / 2, 'wurzel-halbiert']]), c: lk(p / q, [[p * p / (q * q), 'wurzel-quadriert']]) }, hQ2F,
        { bild: tafelBis(p), nachweis: RG(`√${p * p} = {{a}}`, `√${q * q} = {{b}}`, '{{a}} : {{b}} = {{c}}') }); },
    () => { const [p, q] = wahl([[6, 2], [8, 2], [9, 3], [10, 2], [12, 4], [12, 3], [15, 5], [8, 4]]);
      return luecken(Z('Rechne zuerst unter der Wurzel.', `Ergänze: √(${p * p} : ${q * q}) = √{{a}} = {{b}}`), { a: lk(p * p / (q * q)), b: lk(p / q, [[p * p / (q * q) / 2, 'wurzel-halbiert']]) }, hQ2F,
        { bild: B.quadrattafel(1, 10), nachweis: RG(`√(${p * p} : ${q * q}) = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const [a, b, k] = wahl([[50, 2, 5], [18, 2, 3], [32, 2, 4], [72, 2, 6], [98, 2, 7], [48, 3, 4], [80, 5, 4], [75, 3, 5]]);
      return wahl1(`Kreuze den Wert von √${a} : √${b} an.`, k, [[a / b, 'wurzel-quadriert'], [ganz(a / b / 2), 'wurzel-halbiert']], hQ2F, { bild: B.quadrattafel(1, 10, { markiert: [k] }), nachweis: WERT(`√${a} : √${b}`) }); },
    () => { const [a, b, k] = wahl([[50, 2, 5], [18, 2, 3], [32, 2, 4], [27, 3, 3], [45, 5, 3], [72, 2, 6], [12, 3, 2], [8, 2, 2]]);
      return luecken(Z('Schreibe beide Zahlen unter eine Wurzel.', `Ergänze: √${a} : √${b} = √{{a}} = {{b}}`), { a: lk(a / b), b: lk(k, [[ganz(a / b / 2), 'wurzel-halbiert']]) }, hQ2F,
        { bild: B.quadrattafel(1, 10), nachweis: RG(`√${a} : √${b} = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const s = 2 * zz(2, 6);
      return zl(Z(`Eine quadratische Decke hat ${s * s} Flicken.`, 'Sie wird in 4 gleiche Quadrate geschnitten.', 'Berechne die Anzahl der Flicken an einer Seite eines kleinen Quadrats.'), s / 2, [[s * s / 4, 'sach-frage-verfehlt'], [s, 'sach-schritt-vergessen']], hQ2F,
        { bild: B.rechtecke({ b: s, h: s, raster: true }), nachweis: WERT(`√(${s * s} : 4)`) }); },
    () => { const p = mische([[50, 2, 5], [18, 2, 3], [32, 2, 4], [72, 2, 6], [98, 2, 7], [8, 2, 2]]).slice(0, 3);
      return zuordnen('Ordne jeder Aufgabe ihren Wert zu.', p.map(([a, b, k]) => [`√${a} : √${b}`, k]), hQ2F, { bild: B.quadrattafel(1, 10), nachweis: PAARE }); },
  ]);
  const hQ2G = H('G', 'Es gilt √a : √b = √(a : b). Teile die Radikanden und ziehe dann die Wurzel.',
    ['√72 : √2 = √36 = 6', '√147 : √3 = √49 = 7', '√245 : √5 = √49 = 7'], 'Schreibe beide Radikanden unter eine Wurzel. Teile und suche die Quadratzahl.');
  S(Q2, 'G', [
    () => { const [a, b, k] = wahl([[72, 2, 6], [98, 2, 7], [200, 2, 10], [128, 2, 8], [162, 2, 9], [147, 3, 7], [300, 3, 10], [245, 5, 7], [192, 3, 8]]);
      return zl(`Berechne √${a} : √${b}.`, k, [[a / b, 'wurzel-quadriert'], [ganz(a / b / 2), 'wurzel-halbiert']], hQ2G, { bild: B.quadrattafel(1, 12), nachweis: WERT(`√${a} : √${b}`) }); },
    () => { const [a, b, k] = wahl([[98, 2, 7], [128, 2, 8], [108, 3, 6], [175, 7, 5], [242, 2, 11], [288, 2, 12]]);
      return luecken(`Ergänze: √${a} : √${b} = √{{a}} = {{b}}`, { a: lk(a / b), b: lk(k, [[ganz(a / b / 2), 'wurzel-halbiert']]) }, hQ2G, { bild: B.quadrattafel(1, 12), nachweis: RG(`√${a} : √${b} = √{{a}}`, '√{{a}} = {{b}}') }); },
    () => { const [a, b, k] = wahl([[72, 2, 6], [50, 2, 5], [32, 2, 4], [27, 3, 3], [48, 3, 4], [98, 2, 7]]);
      return zl(Z(`Ein Rechteck ist √${a} cm lang und √${b} cm breit.`, 'Berechne den Quotienten aus Länge und Breite.'), k, [[a / b, 'wurzel-quadriert']], hQ2G,
        { bild: B.rechtecke({ b: Math.min(k, 8), h: 1, oben: `√${a} cm`, links: `√${b} cm` }), nachweis: WERT(`√${a} : √${b}`) }); },
    () => { const [a, b, k] = wahl([[75, 3, 5], [45, 5, 3], [63, 7, 3], [80, 5, 4], [108, 3, 6], [52, 13, 2]]);
      return luecken(Z(`Ergänze: √${a} : √${b} = {{x}}`, `√(${a} : ${b}) = {{y}}`), { x: lk(k, [[a / b, 'wurzel-quadriert']]), y: lk(k, [[a / b, 'wurzel-quadriert']]) }, hQ2G, { nachweis: RG(`√${a} : √${b} = {{x}}`, `√(${a} : ${b}) = {{y}}`) }); },
    () => { const [a, b, k] = wahl([[72, 2, 6], [50, 2, 5], [27, 3, 3], [98, 2, 7]]), [p, q] = wahl([[6, 2], [8, 2], [9, 3], [10, 5]]);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`√${a} : √${b} = ${k}`, true], [`√${a} : √${b} = ${a / b}`, false, 'wurzel-quadriert'], [`√(${p * p} : ${q * q}) = ${p * p / (q * q)}`, false, 'wurzel-quadriert'], [`√(${p * p} : ${q * q}) = ${p / q}`, true]]).slice(0, 3), hQ2G); },
    () => { const [a, b, k] = wahl([[32, 2, 4], [50, 2, 5], [72, 2, 6], [48, 3, 4], [75, 3, 5]]), n = kind();
      return urteil(rechnet(n, `√${a} : √${b} = ${a / b}`), `√${a} : √${b}`, a / b, k, false, 'wurzel-quadriert', [[ganz(a / b / 2), 'wurzel-halbiert']], hQ2G); },
  ]);
  const hQ2M = H('M', 'Es gilt √a : √b = √(a : b) und √(a⁄b) = √a ⁄ √b. Kürze einen Bruch unter der Wurzel zuerst.',
    'Schreibe alles unter eine Wurzel und kürze oder teile dort. Ziehe dann die Wurzel aus Zähler und Nenner.');
  S(Q2, 'M', [
    () => { const [a, b, k] = wahl([['0,36', '0,04', 3], ['0,81', '0,09', 3], ['1,44', '0,16', 3], ['0,64', '0,16', 2], ['2,25', '0,25', 3], ['0,49', '0,01', 7]]);
      return zl(`Berechne √${a} : √${b}.`, k, [[k * k, 'wurzel-quadriert'], [k * 10, 'wurzel-komma']], hQ2M, { nachweis: WERT(`√${a} : √${b}`) }); },
    () => { const [a, b, z, n] = wahl([[50, 18, 5, 3], [8, 18, 2, 3], [12, 27, 2, 3], [20, 45, 2, 3], [27, 12, 3, 2], [75, 12, 5, 2], [98, 18, 7, 3]]);
      return luecken(Z('Kürze zuerst unter der Wurzel.', `Ergänze: √(${a}⁄${b}) = {{z}}⁄{{n}}`), { z: lk(z, [[z * z, 'wurzel-bruch-halb']]), n: lk(n, [[n * n, 'wurzel-bruch-halb']]) }, hQ2M, { nachweis: RG(`√(${a}⁄${b}) = {{z}}⁄{{n}}`) }); },
    () => { const [s, k] = wahl([[3, 4], [2, 5], [5, 3], [2, 6], [3, 5], [7, 2]]);
      return luecken(`Ergänze die Zahl unter der Wurzel: √{{a}} : √${s} = ${k}`, { a: lk(k * k * s, [[k * k, 'sach-schritt-vergessen'], [k * s, 'wurzel-quadriert']]) }, hQ2M, { nachweis: RG(`√{{a}} : √${s} = ${k}`) }); },
    () => { const [a, b, k] = wahl([['0,9', '0,1', 3], ['2', '0,5', 2], ['0,8', '0,2', 2], ['1,8', '0,2', 3], ['4,9', '0,1', 7], ['0,5', '0,02', 5]]);
      return zl(`Berechne √${a} : √${b}.`, k, [[k * k, 'wurzel-quadriert']], hQ2M, { nachweis: WERT(`√${a} : √${b}`) }); },
    () => { const [A, f] = wahl([[72, 2], [50, 2], [98, 2], [108, 3], [75, 3], [48, 3], [128, 2], [147, 3]]), b = Math.sqrt(A / f);
      return zl(Z(`Ein rechteckiges Beet hat ${A} m² Fläche.`, `Es ist ${f === 2 ? 'doppelt' : 'dreimal'} so lang wie breit.`, 'Berechne die Breite.'), b, [[A / f, 'wurzel-quadriert'], [b * f, 'sach-frage-verfehlt']], hQ2M,
        { einheit: 'm', bild: B.rechtecke({ b: 2 * f, h: 2, links: '?', innen: `${A} m²` }), nachweis: WERT(`√(${A} : ${f})`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['√0,36 : √0,04 = 3', true], ['√(9⁄25) = 3⁄5', true], ['√8 : √2 = 2', true]],
      [['√(9⁄25) = 3⁄25', false, 'wurzel-bruch-halb'], ['√0,36 : √0,04 = 0,3', false, 'wurzel-komma'], ['√8 : √2 = 4', false, 'wurzel-quadriert']], 2, 2), hQ2M),
  ]);
  const hQ2E = H('E', 'Es gilt √a : √b = √(a : b) für alle positiven Zahlen. Den Nenner machst du wurzelfrei, indem du mit der Wurzel erweiterst: 6 : √3 = 6√3 : 3.');
  S(Q2, 'E', [
    () => { const [a, b, k] = wahl([[18, 2, 3], [50, 2, 5], [27, 3, 3], [12, 3, 2], [75, 3, 5], [32, 2, 4]]);
      return wterm(Z(ALLE, `Vereinfache √(${a}x³) : √(${b}x).`), `${k}x`, [[`${k * k}x²`, 'wurzel-quadriert'], [`${k * k}x`, 'wurzel-quadriert']], hQ2E, { variablen: ['x'], nachweis: WERT(`√(${a}x³) : √(${b}x)`) }); },
    () => { const [z1, n1, z2, n2, k] = wahl([[3, 5, 3, 20, 2], [2, 3, 1, 6, 2], [5, 2, 5, 18, 3], [7, 3, 7, 27, 3], [1, 2, 1, 8, 2], [2, 5, 1, 10, 2]]);
      return zl(`Berechne √(${z1}⁄${n1}) : √(${z2}⁄${n2}).`, k, [[k * k, 'wurzel-quadriert']], hQ2E, { nachweis: WERT(`√(${z1}⁄${n1}) : √(${z2}⁄${n2})`) }); },
    () => { const [n, r] = wahl([[6, 3], [10, 5], [14, 7], [4, 2], [15, 5], [12, 3], [12, 6], [10, 2]]);
      return wterm(Z('Mache den Nenner wurzelfrei.', `Vereinfache ${n} : √${r}.`), kw(n / r, r), [[String(n / r), 'wurzel-quadriert'], [kw(n, r), 'wurzel-bruch-halb']], hQ2E, { nachweis: WERT(`${n} : √${r}`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['√(a⁴) : √(a²) = a', true], ['√(9a) : √a = 3', true], ['√(8a) : √(2a) = 4', false, 'wurzel-quadriert'], ['√(a : 4) = √a : 2', true], ['√(16a) : √(4a) = 4', false, 'wurzel-quadriert']]), hQ2E, { kompetenz: ['argumentieren'] }),
    () => { const [A, L, b] = wahl([[6, 12, '√3'], [10, 20, '√5'], [12, 18, '2√2'], [14, 28, '√7'], [15, 45, '√5'], [20, 50, '2√2']]);
      return wterm(Z(`Ein Rechteck hat ${A} cm² Flächeninhalt.`, `Es ist √${L} cm lang.`, 'Berechne die Breite in cm genau.'), b, [], hQ2E, { nachweis: WERT(`${A} : √${L}`) }); },
    () => { const [a, b, z, n] = wahl([[18, 50, 3, 5], [8, 18, 2, 3], [12, 75, 2, 5], [27, 12, 3, 2], [45, 20, 3, 2]]), k = kind();
      return urteil(rechnet(k, `√(${a}⁄${b}) = ${z}⁄${n * n}`), `√(${a}⁄${b})`, `${z}⁄${n * n}`, `${z}⁄${n}`, false, 'wurzel-bruch-halb', [[`${z * z}⁄${n * n}`, 'wurzel-quadriert']], hQ2E); },
  ]);

  // ================= V1: Teilweise Wurzelziehen =================
  const hV1F = H('F', 'Zerlege die Zahl unter der Wurzel. Ein Teil ist eine Quadratzahl. Ihre Wurzel kommt vor die Wurzel.',
    ['√50 = √(25 · 2) = 5 · √2', '√12 = √(4 · 3) = 2 · √3', '√18 = √(9 · 2) = 3 · √2'], 'Suche in der Tafel eine Quadratzahl. Die Zahl muss durch sie teilbar sein.');
  S(V1, 'F', [
    () => { const [n, k, r] = wahl(ZERLEGT.filter(([n]) => n <= 75));
      return luecken(Z('Zerlege die Zahl in eine Quadratzahl mal eine Zahl.', `Ergänze: ${n} = ${k * k} · {{a}}`), { a: lk(r) }, hV1F, { bild: B.quadrattafel(1, 10, { markiert: [k] }), nachweis: RG(`${n} = ${k * k} · {{a}}`) }); },
    () => { const [n, k, r] = wahl(ZERLEGT.filter(([n]) => n <= 75));
      return luecken(Z(`Es gilt ${n} = ${k * k} · ${r}.`, `Ergänze: √(${k * k} · ${r}) = {{a}} · √${r}`), { a: lk(k, [[k * k, 'wurzel-teilweise-quadrat']]) }, hV1F, { bild: B.quadrattafel(1, 10, { markiert: [k] }), nachweis: RG(`√(${k * k} · ${r}) = {{a}} · √${r}`) }); },
    () => { const [n, q, kleiner] = wahl([[72, 36, [4, 9]], [108, 36, [4, 9]], [128, 64, [4, 16]], [180, 36, [4, 9]], [200, 100, [4, 25]]]);
      return wahl1(Z(`Die Zahl ${n} ist durch mehrere Quadratzahlen teilbar.`, 'Kreuze die größte davon an.'), q, kleiner.map((x) => [x, 'wurzel-nicht-fertig']), hV1F, { bild: B.quadrattafel(1, 10), nachweis: QFAKTOR(n) }); },
    () => { const [n, k, r] = wahl(ZERLEGT.filter(([n]) => n <= 50));
      return luecken(Z('Ergänze die Quadratzahl und ihre Wurzel.', `√${n} = √({{q}} · ${r}) = {{a}} · √${r}`), { q: lk(k * k), a: lk(k, [[k * k, 'wurzel-teilweise-quadrat']]) }, hV1F,
        { bild: B.quadrattafel(1, 10), nachweis: RG(`√${n} = √({{q}} · ${r})`, `√({{q}} · ${r}) = {{a}} · √${r}`) }); },
    () => { const k = wahl([2, 3]), r = wahl([2, 3, 5]);
      return luecken(Z(`Ein großes Quadrat besteht aus ${k * k} kleinen Quadraten.`, `Jedes kleine Quadrat hat ${r} m² Fläche.`, `Die Seite des großen Quadrats ist √${k * k * r} m lang.`, `Ergänze: √${k * k * r} = {{a}} · √${r}`), { a: lk(k, [[k * k, 'wurzel-teilweise-quadrat']]) }, hV1F,
        { bild: B.rechtecke({ b: k, h: k, raster: true, innen: `${k * k * r} m²` }), nachweis: RG(`√${k * k * r} = {{a}} · √${r}`) }); },
    () => { const p = mische(ZERLEGT.filter(([n]) => n <= 50)).slice(0, 3);
      return zuordnen('Ordne jeder Wurzel die vereinfachte Form zu.', p.map(([n, k, r]) => [`√${n}`, kw(k, r)]), hV1F, { bild: B.quadrattafel(1, 10), nachweis: PAARE }); },
  ]);
  const hV1G = H('G', 'Teilweise Wurzelziehen: Zerlege den Radikanden in eine möglichst große Quadratzahl mal eine Zahl. Die Wurzel der Quadratzahl kommt vor die Wurzel.',
    ['√75 = √(25 · 3) = 5√3', '√28 = √(4 · 7) = 2√7', '√98 = √(49 · 2) = 7√2'], 'Suche die größte Quadratzahl, durch die der Radikand teilbar ist. Tippe √ für die Wurzel.');
  S(V1, 'G', [
    () => { const [n, k, r] = wahl(ZERLEGT.filter(([n]) => n < 48));
      return wterm(`Vereinfache √${n}.`, kw(k, r), [[kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1G, { bild: B.quadrattafel(1, 10), nachweis: WERT(`√${n}`) }); },
    () => { const [n, k, r] = wahl([[75, 5, 3], [45, 3, 5], [98, 7, 2], [28, 2, 7], [63, 3, 7], [80, 4, 5]]);
      return luecken(`Ergänze: √${n} = √({{q}} · ${r}) = {{a}}√${r}`, { q: lk(k * k), a: lk(k, [[k * k, 'wurzel-teilweise-quadrat']]) }, hV1G, { nachweis: RG(`√${n} = √({{q}} · ${r})`, `√({{q}} · ${r}) = {{a}}√${r}`) }); },
    () => { const [n, k, r] = wahl([[20, 2, 5], [12, 2, 3], [18, 3, 2], [28, 2, 7], [45, 3, 5], [8, 2, 2]]);
      return wterm(Z(`Eine quadratische Terrasse hat ${n} m² Fläche.`, 'Gib die Seitenlänge in m genau an.', 'Vereinfache dazu die Wurzel.'), kw(k, r), [[kw(k * k, r), 'wurzel-teilweise-quadrat'], [String(n / 4), 'umfang-flaeche-verwechselt']], hV1G,
        { bild: B.rechtecke({ b: 4, h: 4, oben: '?', innen: `${n} m²` }), nachweis: WERT(`√${n}`) }); },
    () => { const [n, k, r] = wahl([[72, 6, 2], [98, 7, 2], [200, 10, 2], [48, 4, 3], [80, 4, 5], [108, 6, 3], [125, 5, 5], [128, 8, 2], [147, 7, 3]]);
      return wterm(`Vereinfache √${n}.`, kw(k, r), [[kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1G, { bild: B.quadrattafel(1, 12), nachweis: WERT(`√${n}`) }); },
    () => { const [n, k, r] = wahl([[48, 4, 3], [72, 6, 2], [32, 4, 2], [80, 4, 5], [108, 6, 3], [200, 10, 2], [128, 8, 2]]);
      const klein = n % 4 === 0 && n / 4 !== r ? kw(2, n / 4) : kw(3, n / 9);
      return wahl1(`Kreuze die fertig vereinfachte Form von √${n} an.`, kw(k, r), [[klein, 'wurzel-nicht-fertig'], [kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1G, { nachweis: FERTIG(`√${n}`) }); },
    () => { const [n, k, r] = wahl([[50, 5, 2], [18, 3, 2], [12, 2, 3], [75, 5, 3], [20, 2, 5], [45, 3, 5]]), x = kind();
      return urteil(rechnet(x, `√${n} = ${kw(k * k, r)}`), `√${n}`, kw(k * k, r), kw(k, r), false, 'wurzel-teilweise-quadrat', [[kw(r, k * k), 'wurzel-teilweise-rest']], hV1G); },
  ]);
  const hV1M = H('M', 'Zerlege den Radikanden mit der größten Quadratzahl. Steht schon eine Zahl vor der Wurzel, nimmst du sie mit der herausgezogenen Wurzel mal.',
    'Suche die größte Quadratzahl als Faktor. Prüfe am Ende: Unter der Wurzel steckt keine Quadratzahl mehr.');
  S(V1, 'M', [
    () => { const [n, k, r] = wahl([[200, 10, 2], [300, 10, 3], [500, 10, 5], [243, 9, 3], [242, 11, 2], [180, 6, 5], [250, 5, 10], [162, 9, 2], [175, 5, 7]]);
      return wterm(`Vereinfache √${n}.`, kw(k, r), [[kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1M, { nachweis: WERT(`√${n}`) }); },
    () => { const [c, n, k, r] = wahl([[3, 12, 2, 3], [2, 18, 3, 2], [5, 8, 2, 2], [4, 20, 2, 5], [2, 27, 3, 3], [3, 50, 5, 2], [2, 45, 3, 5], [4, 12, 2, 3]]);
      return wterm(`Vereinfache ${c}√${n}.`, kw(c * k, r), [[kw(c + k, r), 'wurzel-mal-plus'], [kw(c * k * k, r), 'wurzel-teilweise-quadrat']], hV1M, { nachweis: WERT(`${c}√${n}`) }); },
    () => { const [n, k, r] = wahl([[288, 12, 2], [432, 12, 3], [392, 14, 2], [507, 13, 3], [245, 7, 5], [338, 13, 2], [448, 8, 7]]);
      return wterm(Z(`Im Heft: Vereinfache √${n}.`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Gib das Ergebnis hier ein.'), kw(k, r), [[kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1M, { nachweis: WERT(`√${n}`) }); },
    () => { const [n, k, r] = wahl([[8, 2, 2], [12, 2, 3], [18, 3, 2], [50, 5, 2], [27, 3, 3], [20, 2, 5]]);
      return luecken(`Ergänze: √${dz(n, 2)} = {{a}}√${r}`, { a: lk(dz(k, 1), [[dz(k * k, 2), 'wurzel-teilweise-quadrat'], [dz(k, 2), 'wurzel-komma']]) }, hV1M, { nachweis: RG(`√${dz(n, 2)} = {{a}}√${r}`) }); },
    () => { const [n, k, r] = wahl([[32, 4, 2], [50, 5, 2], [72, 6, 2], [98, 7, 2], [48, 4, 3], [75, 5, 3], [27, 3, 3], [18, 3, 2]]);
      return wterm(Z(`Ein quadratischer Burgturm hat ${n} m² Grundfläche.`, 'Berechne den Umfang in m genau.'), kw(4 * k, r), [[kw(4 * k * k, r), 'wurzel-teilweise-quadrat'], [kw(k, r), 'sach-schritt-vergessen']], hV1M,
        { bild: B.rechtecke({ b: 4, h: 4, innen: `${n} m²` }), nachweis: WERT(`4 · √${n}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['√50 = 5√2', true], ['√0,08 = 0,2√2', true], ['2√3 = √12', true], ['√72 = 6√2', true]],
      [['√50 = 25√2', false, 'wurzel-teilweise-quadrat'], ['3√2 = √6', false, 'wurzel-teilweise-quadrat'], ['√0,08 = 0,02√2', false, 'wurzel-komma'], ['√20 = 2√10', false, 'wurzel-teilweise-rest']], 2, 2), hV1M),
  ]);
  const hV1E = H('E', 'Ziehe aus jeder Quadratzahl und jeder Potenz mit gerader Hochzahl die Wurzel: √(50x²) = √(25x² · 2) = 5x√2. Bei Zehnerpotenzen halbiert sich die Hochzahl.');
  S(V1, 'E', [
    () => { const [k, r] = wahl([[5, 2], [2, 3], [3, 2], [2, 5], [3, 3], [4, 2], [2, 7]]);
      return wterm(Z(ALLE, `Vereinfache √(${k * k * r}x²).`), `${k}x√${r}`, [[`${k * k}x√${r}`, 'wurzel-teilweise-quadrat']], hV1E, { variablen: ['x'], nachweis: WERT(`√(${k * k * r}x²)`) }); },
    () => { const [a, b, t] = wahl([[12, 6, '6√2'], [6, 15, '3√10'], [10, 15, '5√6'], [2, 24, '4√3'], [3, 15, '3√5'], [14, 7, '7√2']]);
      return wterm(`Vereinfache √${a} · √${b}.`, t, [[`√${a + b}`, 'wurzel-mal-plus']], hV1E, { nachweis: WERT(`√${a} · √${b}`) }); },
    () => { const [a, k, r] = wahl([[8, 2, 2], [12, 2, 3], [18, 3, 2], [20, 2, 5], [50, 5, 2], [27, 3, 3]]), e = wahl([2, 4]);
      return wterm(Z(`Im Heft: Vereinfache √(${a} · 10${hoch(e)}).`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Gib das Ergebnis hier ein.'), kw(k * 10 ** (e / 2), r), [[kw(k * k * 10 ** (e / 2), r), 'wurzel-teilweise-quadrat'], [kw(k * 10 ** e, r), 'potenz-nullen']], hV1E, { nachweis: WERT(`√(${a} · 10${hoch(e)})`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['√(4a) = 2√a', true], ['√(a³) = a√a', true], ['√(9a²) = 9a', false, 'wurzel-quadriert'], ['√(a² + 4) = a + 2', false, 'wurzel-summe'], ['√(8a²) = 2a√2', true]]), hV1E, { kompetenz: ['argumentieren'] }),
    () => { const [A, t, f] = wahl([['0,72', '0,6√2', '0,36√2'], ['0,08', '0,2√2', '0,04√2'], ['0,12', '0,2√3', '0,04√3'], ['0,45', '0,3√5', '0,09√5'], ['0,98', '0,7√2', '0,49√2'], ['0,27', '0,3√3', '0,09√3']]);
      return wterm(Z(`Ein quadratisches Stoffstück hat ${A} m² Fläche.`, 'Gib die Seitenlänge in m genau an.'), t, [[f, 'wurzel-teilweise-quadrat']], hV1E, { nachweis: WERT(`√${A}`) }); },
    () => { const [n, k, r] = wahl([[20, 2, 5], [12, 2, 3], [18, 3, 2], [50, 5, 2], [45, 3, 5], [75, 5, 3], [28, 2, 7]]), x = kind();
      return urteil(rechnet(x, `√${n} = ${kw(k, n / k)}`), `√${n}`, kw(k, n / k), kw(k, r), false, 'wurzel-teilweise-rest', [[kw(k * k, r), 'wurzel-teilweise-quadrat']], hV1E); },
  ]);

  // ================= V2: Zusammenfassen =================
  const hV2F = H('F', 'Gleiche Wurzeln zählst du wie gleiche Dinge. 3 Wurzeln aus 2 und 4 Wurzeln aus 2 sind 7 Wurzeln aus 2.',
    ['2√5 + 4√5 = 6√5', '6√3 − 2√3 = 4√3', '√7 + √7 = 2√7'], 'Zähle die Karten im Bild. Die Zahl unter der Wurzel bleibt gleich.');
  S(V2, 'F', [
    () => { const a = zz(2, 5), b = zz(2, 5), r = wahl([2, 3, 5]);
      return luecken(`Ergänze: ${a}√${r} + ${b}√${r} = {{a}}√${r}`, { a: lk(a + b) }, hV2F, { bild: B.wurzelkarten([[a, `√${r}`], [b, `√${r}`]]), nachweis: RG(`${a}√${r} + ${b}√${r} = {{a}}√${r}`) }); },
    () => { const a = zz(4, 7), b = zz(1, a - 1), r = wahl([2, 3, 7]);
      return luecken(`Ergänze: ${a}√${r} − ${kw(b, r)} = {{a}}√${r}`, { a: lk(a - b) }, hV2F, { bild: B.wurzelkarten([[a, `√${r}`], [b, `√${r}`]], '−'), nachweis: RG(`${a}√${r} − ${kw(b, r)} = {{a}}√${r}`) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), r = wahl([5, 3, 6]);
      return wahl1(`Kreuze das Ergebnis von ${a}√${r} + ${b}√${r} an.`, kw(a + b, r), [[kw(a + b, 2 * r), 'wurzel-radikand-addiert'], [kw(a + b, r * r), 'wurzel-quadriert']], hV2F, { bild: B.wurzelkarten([[a, `√${r}`], [b, `√${r}`]]), nachweis: WERT(`${a}√${r} + ${b}√${r}`) }); },
    () => { const n = zz(3, 5), r = wahl([2, 3, 5]);
      return luecken(`Ergänze: ${Array(n).fill(`√${r}`).join(' + ')} = {{a}}√${r}`, { a: lk(n) }, hV2F, { bild: B.wurzelkarten(Array(n).fill([1, `√${r}`])), nachweis: RG(`${Array(n).fill(`√${r}`).join(' + ')} = {{a}}√${r}`) }); },
    () => { const c = zz(2, 3), r = wahl([2, 3, 5]);
      return luecken(Z(`Ein Beet ist ${c}√${r} m lang und √${r} m breit.`, 'Ergänze den Umfang in m:', `${c}√${r} + √${r} + ${c}√${r} + √${r} = {{a}}√${r}`), { a: lk(2 * c + 2, [[c + 1, 'sach-schritt-vergessen']]) }, hV2F,
        { bild: B.rechtecke({ b: 3 * c, h: 3, oben: `${c}√${r} m`, links: `√${r} m` }), nachweis: RG(`${c}√${r} + √${r} + ${c}√${r} + √${r} = {{a}}√${r}`) }); },
    () => { const r = wahl([2, 3, 5]), p = mische([[1, 2], [2, 3], [3, 4], [4, 1], [2, 5]]).filter((x, i, l) => l.findIndex((y) => y[0] + y[1] === x[0] + x[1]) === i).slice(0, 3);
      return zuordnen('Ordne jeder Summe ihr Ergebnis zu.', p.map(([a, b]) => [`${kw(a, r)} + ${kw(b, r)}`, kw(a + b, r)]), hV2F, { bild: B.wurzelkarten([[p[0][0], `√${r}`], [p[0][1], `√${r}`]]), nachweis: PAARE }); },
  ]);
  const hV2G = H('G', 'Gleiche Wurzeln fasst du zusammen wie gleiche Variablen: 3√2 + 4√2 = 7√2. Verschiedene Wurzeln kannst du erst nach dem teilweisen Wurzelziehen zusammenfassen.',
    ['2√7 + 5√7 = 7√7', '√12 + √3 = 2√3 + √3 = 3√3', '9√5 − 4√5 = 5√5'], 'Ziehe zuerst jede Wurzel teilweise. Fasse dann die gleichen Wurzeln zusammen.');
  S(V2, 'G', [
    () => { const a = zz(2, 9), b = zz(2, 9), r = wahl([2, 3, 5, 7]);
      return wterm(`Fasse zusammen: ${a}√${r} + ${b}√${r}`, kw(a + b, r), [[kw(a + b, 2 * r), 'wurzel-radikand-addiert']], hV2G, { bild: B.wurzelkarten([[a, `√${r}`], [b, `√${r}`]]), nachweis: WERT(`${a}√${r} + ${b}√${r}`) }); },
    () => { const a = zz(5, 9), b = zz(2, a - 2), r = wahl([2, 3, 5, 6]);
      return wterm(`Fasse zusammen: ${a}√${r} − ${b}√${r} + √${r}`, kw(a - b + 1, r), [[kw(a - b + 1, r * r), 'wurzel-radikand-addiert']], hV2G, { nachweis: WERT(`${a}√${r} − ${b}√${r} + √${r}`) }); },
    () => { const [a, b, t] = wahl([[8, 2, '3√2'], [12, 3, '3√3'], [18, 2, '4√2'], [20, 5, '3√5'], [27, 3, '4√3'], [50, 2, '6√2']]);
      return wterm(`Vereinfache √${a} + √${b}.`, t, [[`√${a + b}`, 'wurzel-summe']], hV2G, { nachweis: WERT(`√${a} + √${b}`) }); },
    () => { const r = wahl([3, 5, 7]), a = zz(2, 4), b = zz(2, 4);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`${a}√${r} + ${b}√${r} = ${kw(a + b, r)}`, true], [`${a}√${r} + ${b}√${r} = ${kw(a + b, 2 * r)}`, false, 'wurzel-radikand-addiert'], ['√2 + √3 = √5', false, 'wurzel-summe']]), hV2G); },
    () => { const c = zz(2, 5), r = wahl([2, 3, 5]);
      return wterm(Z(`Ein Rechteck ist ${c}√${r} cm lang und √${r} cm breit.`, 'Berechne den Umfang in cm genau.'), kw(2 * c + 2, r), [[kw(c + 1, r), 'sach-schritt-vergessen'], [kw(2 * c + 2, 4 * r), 'wurzel-radikand-addiert']], hV2G,
        { bild: B.rechtecke({ b: 2 * c, h: 2, oben: `${c}√${r} cm`, links: `√${r} cm` }), nachweis: WERT(`2 · ${c}√${r} + 2 · √${r}`) }); },
    () => { const a = zz(2, 4), b = zz(3, 5), r = wahl([5, 3, 7]), x = kind();
      return urteil(rechnet(x, `${a}√${r} + ${b}√${r} = ${kw(a + b, 2 * r)}`), `${a}√${r} + ${b}√${r}`, kw(a + b, 2 * r), kw(a + b, r), false, 'wurzel-radikand-addiert', [[kw(a * b, r), 'term-ungleichartig']], hV2G, { bild: B.wurzelkarten([[a, `√${r}`], [b, `√${r}`]]) }); },
  ]);
  const hV2M = H('M', 'Vereinfache zuerst jede Wurzel. Fasse dann gleiche Wurzeln zusammen. Beim Ausmultiplizieren gilt √a · √a = a.',
    'Ziehe jede Wurzel teilweise. Schreibe die Zwischenschritte auf und fasse am Ende zusammen.');
  S(V2, 'M', [
    () => { const [a, b, t] = wahl([[12, 27, '5√3'], [8, 18, '5√2'], [20, 45, '5√5'], [50, 8, '7√2'], [75, 12, '7√3'], [18, 32, '7√2'], [28, 63, '5√7']]);
      return wterm(`Vereinfache √${a} + √${b}.`, t, [[`√${a + b}`, 'wurzel-summe']], hV2M, { nachweis: WERT(`√${a} + √${b}`) }); },
    () => { const [r, c] = wahl([[2, 3], [3, 2], [5, 4], [3, 5], [7, 2], [2, 5]]);
      return wterm(`Multipliziere aus: √${r} · (${c} + √${r})`, `${c}√${r} + ${r}`, [[`${c}√${r} + ${r * r}`, 'wurzel-quadriert'], [`${c}√${r} + √${r}`, 'verteilung-halb']], hV2M, { nachweis: WERT(`√${r} · (${c} + √${r})`) }); },
    () => { const [a, b, c, t] = wahl([[50, 18, 8, '4√2'], [75, 12, 27, '6√3'], [45, 20, 80, '5√5'], [32, 8, 18, '5√2'], [98, 50, 2, '3√2'], [48, 27, 12, '3√3']]);
      return wterm(Z(`Im Heft: Vereinfache √${a} − √${b} + √${c}.`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Gib das Ergebnis hier ein.'), t, [[`√${a - b + c}`, 'wurzel-summe']], hV2M, { nachweis: WERT(`√${a} − √${b} + √${c}`) }); },
    () => { const [p, q, r] = wahl([[2, 3, 5], [3, 2, 5], [2, 3, 7], [5, 2, 3], [3, 5, 7], [2, 5, 7]]);
      return luecken(Z(`Klammere √${p} aus.`, `Ergänze: √${p * q} + √${p * r} = √${p} · (√${q} + √{{a}})`), { a: lk(r, [[p * r, 'sach-schritt-vergessen']]) }, hV2M, { nachweis: RG(`√${p * q} + √${p * r} = √${p} · (√${q} + √{{a}})`) }); },
    () => { const [a, b, t] = wahl([[8, 18, '5√2'], [12, 27, '5√3'], [18, 50, '8√2'], [20, 45, '5√5'], [27, 75, '8√3'], [32, 50, '9√2']]);
      return wterm(Z('Zwei quadratische Beete liegen nebeneinander.', `Sie haben ${a} m² und ${b} m² Fläche.`, 'Berechne die gesamte Länge in m genau.'), t, [[`√${a + b}`, 'wurzel-summe']], hV2M,
        { bild: B.rechtecke({ b: 3, h: 3, oben: '?', innen: `${a} m²` }, { b: 4, h: 4, oben: '?', innen: `${b} m²` }), nachweis: WERT(`√${a} + √${b}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['√12 + √27 = 5√3', true], ['√2 · (√2 + 1) = 2 + √2', true], ['√50 − √8 = 3√2', true]],
      [['√12 + √27 = √39', false, 'wurzel-summe'], ['2√3 + 3√2 = 5√5', false, 'wurzel-radikand-addiert'], ['√2 · (√2 + 1) = 3', false, 'term-ungleichartig']], 2, 2), hV2M),
  ]);
  const hV2E = H('E', 'Vereinfache jede Wurzel, bevor du zusammenfasst. Bei Klammern mit Wurzeln helfen die binomischen Formeln: (√a + b)² = a + 2b√a + b².');
  S(V2, 'E', [
    () => { const r = wahl([2, 3, 5, 7]), c = zz(1, 3);
      return wterm(`Multipliziere aus: (√${r} + ${c})²`, `${r + c * c} + ${kw(2 * c, r)}`, [[String(r + c * c), 'binom-mittelglied'], [`${r + c * c} + ${kw(c, r)}`, 'binom-mittelglied-halb']], hV2E, { nachweis: WERT(`(√${r} + ${c})²`) }); },
    () => { const [a, b] = wahl([[5, 2], [3, 2], [7, 3], [5, 3], [7, 2]]);
      return wterm(`Multipliziere aus: (√${a} − √${b})²`, `${a + b} − 2√${a * b}`, [[String(a - b), 'binom-vorzeichen'], [String(a + b), 'binom-mittelglied']], hV2E, { nachweis: WERT(`(√${a} − √${b})²`) }); },
    () => { const r = wahl([2, 3]), rad = r === 2 ? [[8, 2], [18, 3], [32, 4], [50, 5], [72, 6]] : [[12, 2], [27, 3], [48, 4], [75, 5]];
      const [x, y, z] = mische(rad).slice(0, 3), c = [zz(2, 3), zz(2, 3), 1], s = c[0] * x[1] - c[1] * y[1] + c[2] * z[1];
      const t = `${c[0]}√${x[0]} − ${c[1]}√${y[0]} + √${z[0]}`;
      if (s <= 1) return null;
      return wterm(Z(`Im Heft: Vereinfache ${t}.`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Gib das Ergebnis hier ein.'), kw(s, r), [[kw(s, r * r), 'wurzel-radikand-addiert']], hV2E, { nachweis: WERT(t) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['3√a + 2√a = 5√a', true], ['√a + √b = √(a + b)', false, 'wurzel-summe'], ['√(4a) + √(9a) = 5√a', true], ['2√a + 3√a = 5√(2a)', false, 'wurzel-radikand-addiert'], ['√a · (√a + 1) = a + √a', true]]), hV2E, { kompetenz: ['argumentieren'] }),
    () => { const [a, b, t, k] = wahl([[18, 8, '10√2', '5√2'], [27, 12, '10√3', '5√3'], [50, 8, '14√2', '7√2'], [45, 20, '10√5', '5√5'], [32, 18, '14√2', '7√2'], [75, 27, '16√3', '8√3']]);
      return wterm(Z(`Ein Rechteck ist √${a} cm lang und √${b} cm breit.`, 'Berechne den Umfang in cm genau.'), t, [[`2√${a + b}`, 'wurzel-summe'], [k, 'sach-schritt-vergessen']], hV2E, { nachweis: WERT(`2 · √${a} + 2 · √${b}`) }); },
    () => { const [a, b] = wahl([[7, 2], [5, 3], [3, 2], [5, 2], [7, 3], [6, 5]]), x = kind();
      return urteil(rechnet(x, `(√${a} + √${b})² = ${a + b}`), `(√${a} + √${b})²`, a + b, `${a + b} + 2√${a * b}`, false, 'binom-mittelglied', [[`${a + b} + √${a * b}`, 'binom-mittelglied-halb']], hV2E); },
  ]);

  // ================= K1: Kubikwurzeln =================
  const hK1F = H('F', 'Die Kubikwurzel ∛27 ist die Zahl, die dreimal mit sich selbst malgenommen 27 ergibt.',
    ['∛8 = 2, denn 2 · 2 · 2 = 8.', '∛125 = 5, denn 5 · 5 · 5 = 125.', '∛1000 = 10, denn 10 · 10 · 10 = 1000.'], 'Zähle die kleinen Würfel an einer Kante. Oder lies in der Tafel nach.');
  S(K1, 'F', [
    () => { const n = zz(2, 5);
      return luecken(Z(`Der Würfel besteht aus ${n ** 3} kleinen Würfeln.`, `Ergänze die Anzahl an einer Kante: ∛${n ** 3} = {{a}}`), { a: lk(n, [[ganz(n ** 3 / 3), 'kubikwurzel-geteilt']]) }, hK1F, { bild: B.wuerfel9(n, '?', `${n ** 3} kleine Würfel`), nachweis: RG(`∛${n ** 3} = {{a}}`) }); },
    () => { const n = zz(2, 5);
      return luecken(Z('Lies in der Tafel ab.', `Ergänze: ∛${n ** 3} = {{a}}`), { a: lk(n, [[ganz(n ** 3 / 3), 'kubikwurzel-geteilt'], [ganz(Math.sqrt(n ** 3)), 'wurzelexponent-ignoriert']]) }, hK1F, { bild: B.quadrattafel(1, 5, { hoch: 3 }), nachweis: RG(`∛${n ** 3} = {{a}}`) }); },
    () => wahl1('Kreuze den Wert von ∛64 an.', 4, [[8, 'wurzelexponent-ignoriert'], [32, 'wurzel-halbiert']], hK1F, { bild: B.wuerfel9(4, '?', '64 kleine Würfel'), nachweis: WERT('∛64') }),
    () => { const n = zz(2, 5);
      return luecken(Z(`Prüfe ∛${n ** 3} = ${n} mit einer Malaufgabe.`, `Ergänze: ${n} · ${n} · ${n} = {{a}}`), { a: lk(n ** 3, [[3 * n, 'potenz-mal-exponent'], [n * n, 'wurzelexponent-ignoriert']]) }, hK1F, { bild: B.wuerfel9(n, String(n)), nachweis: RG(`${n} · ${n} · ${n} = {{a}}`) }); },
    () => zl(Z('Eine Kiste hat die Form eines Würfels.', 'Sie hat 27 dm³ Volumen.', 'Berechne die Kantenlänge.'), 3, [[9, 'kubikwurzel-geteilt']], hK1F, { einheit: 'dm', bild: B.wuerfel9(0, '?', '27 dm³'), nachweis: WERT('∛27') }),
    () => { const ns = mische([2, 3, 4, 5]).slice(0, 3);
      return zuordnen('Ordne jeder Kubikwurzel ihren Wert zu.', ns.map((n) => [`∛${n ** 3}`, n]), hK1F, { bild: B.quadrattafel(1, 5, { hoch: 3 }), nachweis: PAARE }); },
  ]);
  const hK1G = H('G', 'Die Kubikwurzel ∛a ist die Zahl, deren dritte Potenz a ist. Beim Würfel ist ∛V die Kantenlänge.',
    ['∛216 = 6, denn 6³ = 216.', '∛729 = 9, denn 9³ = 729.', '∛1000 = 10, denn 10³ = 1000.'], 'Rechne die Kubikzahlen von 1 bis 10 aus. Suche die passende.');
  S(K1, 'G', [
    () => { const n = zz(6, 10);
      return zl(`Berechne ∛${n ** 3}.`, n, [[ganz(n ** 3 / 3), 'kubikwurzel-geteilt'], [ganz(Math.sqrt(n ** 3)), 'wurzelexponent-ignoriert']], hK1G, { bild: B.wuerfel9(0, '?', `V = ${n ** 3}`), nachweis: WERT(`∛${n ** 3}`) }); },
    () => { const m = zz(6, 9);
      return luecken(Z('Ergänze: ∛1000 = {{a}}', `∛{{b}} = ${m}`), { a: lk(10, [[ganz(1000 / 3), 'kubikwurzel-geteilt']]), b: lk(m ** 3, [[3 * m, 'kubikwurzel-geteilt'], [m * m, 'wurzelexponent-ignoriert']]) }, hK1G, { nachweis: RG('∛1000 = {{a}}', `∛{{b}} = ${m}`) }); },
    () => { const n = zz(6, 10);
      return zl(Z(`Ein Holzwürfel hat ${n ** 3} cm³ Volumen.`, 'Berechne die Kantenlänge.'), n, [[ganz(n ** 3 / 3), 'kubikwurzel-geteilt'], [ganz(n ** 3 / 6), 'sach-falsche-rechnung']], hK1G, { einheit: 'cm', bild: B.wuerfel9(0, '?', `${n ** 3} cm³`), nachweis: WERT(`∛${n ** 3}`) }); },
    () => { const n = zz(6, 9);
      return luecken(Z(`Ergänze: ${n}³ = {{a}}`, `Also ist ∛{{b}} = ${n}.`), { a: lk(n ** 3, [[3 * n, 'potenz-mal-exponent']]), b: lk(n ** 3, [[3 * n, 'kubikwurzel-geteilt']]) }, hK1G, { bild: B.wuerfel9(0, String(n), 'V = ?'), nachweis: RG(`${n}³ = {{a}}`, `∛{{b}} = ${n}`) }); },
    () => { const n = zz(6, 9), m = wahl([3, 6, 9]);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`∛${n ** 3} = ${n}`, true], [`∛${m ** 3} = ${m ** 3 / 3}`, false, 'kubikwurzel-geteilt'], ['∛64 = 8', false, 'wurzelexponent-ignoriert']]), hK1G); },
    () => { const [n, b, fv, f] = wahl([[64, 8, 'wurzelexponent-ignoriert', [[32, 'wurzel-halbiert']]], [729, 243, 'kubikwurzel-geteilt', [[27, 'wurzelexponent-ignoriert']]], [216, 72, 'kubikwurzel-geteilt', [[108, 'wurzel-halbiert']]]]), x = kind();
      return urteil(rechnet(x, `∛${n} = ${b}`), `∛${n}`, b, Math.round(Math.cbrt(n)), false, fv, f, hK1G); },
  ]);
  const hK1M = H('M', 'Die Kubikwurzel aus einer Dezimalzahl hat ein Drittel so viele Nachkommastellen. Bei Brüchen ziehst du die Kubikwurzel aus Zähler und Nenner. 1 l = 1 dm³ = 1000 cm³.',
    'Mache die Probe mit der dritten Potenz. Achte auf die Einheiten.');
  S(K1, 'M', [
    () => { const [a, k] = wahl([['0,008', '0,2'], ['0,027', '0,3'], ['0,064', '0,4'], ['0,125', '0,5'], ['0,001', '0,1'], ['0,216', '0,6']]);
      return zl(`Berechne ∛${a}.`, k, [[dz(Number(k.replace(',', '')), 2), 'wurzel-komma']], hK1M, { nachweis: WERT(`∛${a}`) }); },
    () => { const [z, n] = wahl([[2, 3], [1, 2], [3, 4], [2, 5], [4, 5], [1, 3], [3, 5]]);
      return luecken(`Ergänze: ∛(${z ** 3}⁄${n ** 3}) = {{z}}⁄{{n}}`, { z: lk(z, [[z ** 3, 'wurzel-bruch-halb']]), n: lk(n, [[n ** 3, 'wurzel-bruch-halb']]) }, hK1M, { nachweis: RG(`∛(${z ** 3}⁄${n ** 3}) = {{z}}⁄{{n}}`) }); },
    () => { const [l, k] = wahl([['1', 10], ['8', 20], ['27', 30], ['0,125', 5], ['64', 40]]);
      return zl(Z(`Ein würfelförmiger Behälter fasst genau ${l} l.`, 'Berechne die Kantenlänge in cm.'), k, [[k / 10, 'einheiten-nicht-angeglichen']], hK1M, { einheit: 'cm', bild: B.wuerfel9(0, '?', `${l} l`), nachweis: WERT(`∛(${l} · 1000)`) }); },
    () => { const n = zz(2, 6);
      return zl(`Berechne ∛(${n ** 3} · 1000).`, 10 * n, [[n, 'potenz-nullen'], [100 * n, 'potenz-nullen']], hK1M, { nachweis: WERT(`∛(${n ** 3} · 1000)`) }); },
    () => { const n = zz(4, 9);
      return zl(Z(`Ein würfelförmiges Aquarium fasst ${n ** 3} l.`, 'Berechne die Kantenlänge in dm.'), n, [[ganz(n ** 3 / 3), 'kubikwurzel-geteilt'], [10 * n, 'einheiten-nicht-angeglichen']], hK1M, { einheit: 'dm', bild: B.wuerfel9(0, '?', `${n ** 3} l`), nachweis: WERT(`∛${n ** 3}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['∛0,001 = 0,1', true], ['∛(1⁄8) = 1⁄2', true], ['∛1000 = 10', true]],
      [['∛0,027 = 0,03', false, 'wurzel-komma'], ['∛27 = 9', false, 'kubikwurzel-geteilt'], ['∛(8⁄27) = 2⁄27', false, 'wurzel-bruch-halb']], 2, 2), hK1M),
  ]);
  const hK1E = H('E', 'Die Kubikwurzel macht die dritte Potenz rückgängig: ∛(a³) = a. Es gilt ∛(a · b) = ∛a · ∛b. Bei Dezimalzahlen drittelt sich die Zahl der Nachkommastellen.');
  S(K1, 'E', [
    () => { const [a, k] = wahl([['0,000064', '0,04'], ['0,000027', '0,03'], ['0,000008', '0,02'], ['0,000125', '0,05']]);
      return zl(`Berechne ∛${a}.`, k, [[dz(Number(k.replace(',', '')), 1), 'wurzel-komma'], [dz(Number(k.replace(',', '')), 3), 'wurzel-komma']], hK1E, { nachweis: WERT(`∛${a}`) }); },
    () => { const a = zz(2, 7), O = 6 * a * a;
      return zl(Z(`Ein Würfel hat ${O} cm² Oberfläche.`, 'Berechne sein Volumen.'), a ** 3, [[a * a, 'sach-schritt-vergessen'], [a, 'sach-frage-verfehlt']], hK1E, { einheit: 'cm³', nachweis: WERT(`√(${O} : 6) · √(${O} : 6) · √(${O} : 6)`) }); },
    () => { const [a, b] = wahl([[8, 27], [8, 125], [27, 64], [8, 1000], [64, 125], [27, 125]]);
      return zl(`Berechne ∛(${a} · ${b}).`, Math.round(Math.cbrt(a * b)), [[ganz(a * b / 3), 'kubikwurzel-geteilt']], hK1E, { nachweis: WERT(`∛(${a} · ${b})`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['∛(a³) = a', true], ['∛(8a³) = 2a', true], ['∛(a⁶) = a²', true], ['∛(27a³) = 9a', false, 'kubikwurzel-geteilt'], ['∛(a⁶) = a³', false, 'wurzelexponent-ignoriert']]), hK1E, { kompetenz: ['argumentieren'] }),
    () => { const [a, k] = wahl([[3375, 15], [1728, 12], [2197, 13], [343, 7], [15625, 25], [1331, 11]]);
      return zl(`Berechne ∛${dz(a, 3)}.`, dz(k, 1), [[a % 3 === 0 ? dz(a / 3, 3) : null, 'kubikwurzel-geteilt'], [dz(k, 2), 'wurzel-komma']], hK1E, { nachweis: WERT(`∛${dz(a, 3)}`) }); },
    () => { const [a, b] = wahl([[8, 125], [8, 27], [27, 64], [64, 125]]), x = kind(), p = Math.round(Math.cbrt(a)), q = Math.round(Math.cbrt(b));
      return urteil(rechnet(x, `∛(${a} · ${b}) = ${p} · ${q} = ${p * q}`), `∛(${a} · ${b})`, p * q, p * q, true, null, [[ganz(a * b / 3), 'kubikwurzel-geteilt'], [p + q, 'wurzel-mal-plus']], hK1E); },
  ]);

  // ================= K2: n-te Wurzeln =================
  const hK2F = H('F', 'Die kleine Zahl vor dem Wurzelzeichen sagt, wie oft die Lösung malgenommen wird. ⁴√16 = 2, denn 2 · 2 · 2 · 2 = 16.',
    ['⁵√32 = 2, denn 2 · 2 · 2 · 2 · 2 = 32.', '⁴√81 = 3, denn 3 · 3 · 3 · 3 = 81.', '⁴√10 000 = 10.'], 'Nimm eine kleine Zahl so oft mal, wie die kleine Zahl sagt. Vergleiche mit der Zahl unter der Wurzel.');
  S(K2, 'F', [
    () => { const k = zz(4, 6);
      return luecken(Z('Die Punkte verdoppeln sich bei jeder Stufe.', `Ergänze: 2${hoch(k)} = {{a}}`, `Also ist ${wz(k)}{{b}} = 2.`), { a: lk(2 ** k, [[2 * k, 'potenz-mal-exponent']]), b: lk(2 ** k, [[2 * k, 'potenz-mal-exponent']]) }, hK2F, { bild: B.potenzreihe(2, k), nachweis: RG(`2${hoch(k)} = {{a}}`, `${wz(k)}{{b}} = 2`) }); },
    () => luecken(Z('Die Punkte verdoppeln sich bei jeder Stufe.', 'Ergänze: ⁴√16 = {{a}}'), { a: lk(2, [[4, 'wurzelexponent-ignoriert'], [8, 'wurzel-halbiert']]) }, hK2F, { bild: B.potenzreihe(2, 4), nachweis: RG('⁴√16 = {{a}}') }),
    () => wahl1('Kreuze den Wert von ⁴√16 an.', 2, [[4, 'wurzelexponent-ignoriert'], [8, 'wurzel-halbiert']], hK2F, { bild: B.potenzreihe(2, 4, [4]), nachweis: WERT('⁴√16') }),
    () => { const k = zz(3, 5);
      return luecken(Z(`Ergänze: 10${hoch(k)} = {{a}}`, `Also ist ${wz(k)}{{b}} = 10.`), { a: lk(10 ** k, [[10 * k, 'potenz-mal-exponent'], [10 ** (k + 1), 'potenz-nullen']]), b: lk(10 ** k, [[10 * k, 'potenz-mal-exponent']]) }, hK2F, { bild: B.zahlTafel(10 ** k), nachweis: RG(`10${hoch(k)} = {{a}}`, `${wz(k)}{{b}} = 10`) }); },
    () => { const k = zz(4, 6);
      return luecken(Z('Ein Blatt wird immer wieder in der Mitte gefaltet.', 'Bei jedem Falten verdoppeln sich die Lagen.', `Am Ende liegen ${2 ** k} Lagen übereinander.`, `Ergänze die Anzahl der Faltungen: 2{{hoch}} = ${2 ** k}`), { hoch: lk(k, [[2 ** k / 2, 'potenz-mal-exponent']]) }, hK2F, { bild: B.potenzreihe(2, k, [k]), nachweis: RG(`2{{hoch}} = ${2 ** k}`) }); },
    () => { const p = mische([['⁴√16', 2], ['⁴√81', 3], ['∛64', 4], ['⁴√10 000', 10], ['⁵√1', 1]]).slice(0, 3);
      return zuordnen('Ordne jeder Wurzel ihren Wert zu.', p, hK2F, { bild: B.potenzreihe(2, 4), nachweis: PAARE }); },
  ]);
  const hK2G = H('G', 'Die n-te Wurzel ist die Zahl, deren n-te Potenz unter der Wurzel steht. Die Probe ist die Potenz.',
    ['⁶√64 = 2, denn 2⁶ = 64.', '⁴√625 = 5, denn 5⁴ = 625.', '⁵√243 = 3, denn 3⁵ = 243.'], 'Probiere kleine Zahlen: 2, 3, 4 … Rechne die Potenz aus und vergleiche.');
  S(K2, 'G', [
    () => { const [k, n, b] = wahl([[6, 64, 2], [5, 32, 2], [4, 16, 2]]);
      return zl(`Berechne ${wz(k)}${n}.`, b, [[ganz(n / k), 'kubikwurzel-geteilt'], [ganz(Math.sqrt(n)), 'wurzelexponent-ignoriert']], hK2G, { bild: B.potenzreihe(2, k, [k]), nachweis: WERT(`${wz(k)}${n}`) }); },
    () => { const k = zz(3, 5);
      return luecken(Z(`Ergänze: 3${hoch(k)} = {{a}}`, `Also ist ${wz(k)}{{b}} = 3.`), { a: lk(3 ** k, [[3 * k, 'potenz-mal-exponent']]), b: lk(3 ** k, [[3 * k, 'potenz-mal-exponent']]) }, hK2G, { nachweis: RG(`3${hoch(k)} = {{a}}`, `${wz(k)}{{b}} = 3`) }); },
    () => { const k = zz(3, 5);
      return luecken(Z('Ein Zahlenschloss hat Ringe mit den Ziffern 0 bis 9.', `Es gibt genau ${10 ** k === 10000 ? '10 000' : 10 ** k} Codes.`, `Ergänze die Anzahl der Ringe: 10{{hoch}} = ${10 ** k === 10000 ? '10 000' : 10 ** k}`), { hoch: lk(k, [[k + 1, 'potenz-nullen']]) }, hK2G,
        { bild: B.zahlTafel(10 ** k), nachweis: RG(`10{{hoch}} = ${10 ** k}`) }); },
    () => { const [k, n, b] = wahl([[4, 81, 3], [3, 216, 6], [5, 32, 2], [4, 16, 2], [3, 512, 8], [5, 1024, 4]]);
      return zl(`Berechne ${wz(k)}${n}.`, b, [[ganz(n / k), 'kubikwurzel-geteilt'], [ganz(Math.sqrt(n)), 'wurzelexponent-ignoriert']], hK2G, { nachweis: WERT(`${wz(k)}${n}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['⁴√16 = 2', true], ['⁴√16 = 4', false, 'wurzelexponent-ignoriert'], ['∛27 = 9', false, 'kubikwurzel-geteilt']]), hK2G, { bild: B.potenzreihe(2, 4) }),
    () => { const [t, b, r, f] = wahl([['⁴√16', 4, 2, [[8, 'wurzel-halbiert']]], ['⁶√64', 8, 2, [[32, 'wurzel-halbiert']]], ['⁴√256', 16, 4, [[128, 'wurzel-halbiert']]], ['⁴√81', 9, 3, [[27, 'kubikwurzel-geteilt']]]]), x = kind();
      return urteil(rechnet(x, `${t} = ${b}`), t, b, r, false, 'wurzelexponent-ignoriert', f, hK2G); },
  ]);
  const hK2M = H('M', 'Die n-te Wurzel macht die n-te Potenz rückgängig. Bei Dezimalzahlen hat die Wurzel ein n-tel so viele Nachkommastellen. Der Wurzelexponent sagt, wie oft der Faktor vorkommt.',
    'Schreibe die Probe als Potenz auf und rechne sie aus.');
  S(K2, 'M', [
    () => { const [a, k] = wahl([['0,0016', '0,2'], ['0,0081', '0,3'], ['0,0001', '0,1'], ['0,0256', '0,4'], ['0,0625', '0,5']]);
      return zl(`Berechne ⁴√${a}.`, k, [[dz(Number(k.replace(',', '')) ** 2, 2), 'wurzelexponent-ignoriert'], [dz(Number(k.replace(',', '')), 2), 'wurzel-komma']], hK2M, { nachweis: WERT(`⁴√${a}`) }); },
    () => { const [k, n, d] = wahl([[5, 32, '0,5'], [4, 16, '0,5'], [3, 8, '0,5'], [4, 625, '0,2'], [3, 125, '0,2'], [6, 64, '0,5']]);
      return zl(Z(`Berechne ${wz(k)}(1⁄${n}).`, 'Gib das Ergebnis als Dezimalzahl an.'), d, [[dz(Number(d.replace(',', '')), 2), 'wurzel-komma']], hK2M, { nachweis: WERT(`${wz(k)}(1⁄${n})`) }); },
    () => { const [k, n, b] = wahl([[4, 81, 3], [3, 8, 2], [4, 16, 2], [3, 27, 3], [5, 32, 2], [3, 64, 4], [4, 625, 5]]);
      return zl(Z(`Eine Bakterienkultur wächst in ${k} Stunden auf das ${n}-Fache.`, 'Sie wächst jede Stunde um denselben Faktor.', 'Berechne diesen Faktor.'), b, [[ganz(n / k), 'kubikwurzel-geteilt'], [ganz(Math.sqrt(n)), 'wurzelexponent-ignoriert']], hK2M, { nachweis: WERT(`${wz(k)}${n}`) }); },
    () => { const [k, b] = wahl([[5, 3], [4, 3], [3, 5], [6, 2], [4, 5], [7, 2]]);
      return luecken(`Ergänze die Zahl unter der Wurzel: ${wz(k)}{{a}} = ${b}`, { a: lk(b ** k, [[k * b, 'potenz-mal-exponent']]) }, hK2M, { nachweis: RG(`${wz(k)}{{a}} = ${b}`) }); },
    () => { const [n, k] = wahl([[1024, 10], [512, 9], [256, 8], [2048, 11], [4096, 12]]);
      return luecken(Z(`Ein Speicher hat ${n} Zellen.`, 'Die Zahl ist eine Potenz von 2.', `Ergänze: ${n} = 2{{hoch}}`), { hoch: lk(k, [[n / 2, 'potenz-mal-exponent']]) }, hK2M, { nachweis: RG(`${n} = 2{{hoch}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', auswahlAus(
      [['√(√16) = 2', true], ['⁴√0,0001 = 0,1', true], ['⁵√32 = 2', true]],
      [['⁴√16 = 4', false, 'wurzelexponent-ignoriert'], ['∛0,008 = 0,02', false, 'wurzel-komma'], ['√(√16) = 4', false, 'wurzelexponent-ignoriert']], 2, 2), hK2M),
  ]);
  const hK2E = H('E', 'Die n-te Wurzel macht die n-te Potenz rückgängig: ⁿ√(aⁿ) = a. Zwei Quadratwurzeln hintereinander sind eine vierte Wurzel: √(√a) = ⁴√a.');
  S(K2, 'E', [
    () => { const [a, k] = wahl([['0,00032', '0,2'], ['0,00243', '0,3'], ['0,00001', '0,1'], ['0,01024', '0,4']]);
      return zl(`Berechne ⁵√${a}.`, k, [[dz(Number(k.replace(',', '')), 2), 'wurzel-komma']], hK2E, { nachweis: WERT(`⁵√${a}`) }); },
    () => { const [n, b] = wahl([[256, 4], [81, 3], [625, 5], [1296, 6], [16, 2]]);
      return zl(`Berechne √(√${n}).`, b, [[Math.sqrt(n), 'wurzelexponent-ignoriert']], hK2E, { nachweis: WERT(`√(√${n})`) }); },
    () => { const [k, f, z] = wahl([[4, '1,4641', '1,1'], [2, '1,1025', '1,05'], [3, '1,331', '1,1'], [2, '1,0404', '1,02'], [2, '1,21', '1,1']]);
      return zl(Z(`Ein Guthaben wächst mit Zinseszins in ${k} Jahren auf das ${f}-Fache.`, 'Berechne den Zinsfaktor für ein Jahr.'), z, [], hK2E, { nachweis: WERT(`${wz(k)}${f}`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), mische([['⁴√(a⁴) = a', true], ['√(√a) = ⁴√a', true], ['⁴√(16a⁴) = 2a', true], ['⁴√(16a⁴) = 4a', false, 'wurzelexponent-ignoriert'], ['⁴√(a⁸) = a⁴', false, 'wurzelexponent-ignoriert']]), hK2E, { kompetenz: ['argumentieren'] }),
    () => { const [k, n, b] = wahl([[5, 3125, 5], [4, 1296, 6], [6, 729, 3], [7, 128, 2], [3, 1331, 11]]);
      return zl(Z('Die Zahl x ist positiv.', `Bestimme x mit x${hoch(k)} = ${n}.`), b, [[ganz(n / k), 'kubikwurzel-geteilt']], hK2E, { nachweis: WERT(`${wz(k)}${n}`) }); },
    () => { const [a, b, p, q] = wahl([[16, 81, 2, 3], [16, 625, 2, 5], [81, 256, 3, 4], [1, 16, 1, 2]]), x = kind();
      return urteil(rechnet(x, `⁴√${a} + ⁴√${b} = ⁴√${a + b}`), `⁴√${a} + ⁴√${b}`, `⁴√${a + b}`, p + q, false, 'wurzel-summe', [[p * p + q * q, 'wurzelexponent-ignoriert']], hK2E); },
  ]);
}
