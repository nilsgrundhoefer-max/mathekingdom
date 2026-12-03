// Aufgaben zu 9.1.3 „Quadratwurzeln“ (W1, W2), 9.1.4 „Bestimmen von Quadratwurzeln“ (N1, N2) und den Abstechern
// 9.1.X1 „Quadratwurzeln ziehen wie Heron“ (H1) und 9.1.X2 „Rational, nicht rational“ (R1) nach ADR 0078.
// Die Wurzel ist immer positiv; x² = a mit zwei Lösungen kommt erst in Kapitel 2. „√(−9) gibt es nicht“ steht ab M zur Wahl.
// 1.4: F und G grenzen zwischen zwei ganzen Zahlen ein, M bestimmt Zehntel, E Hundertstel. Die Aufgabe nennt die Stelle;
// eine Eingabe, die in der letzten Stelle um 1 daneben liegt, ist „fast richtig“ (Feld `knapp`).
// Heron als Tabelle: Länge und Breite eines Rechtecks mit dem Flächeninhalt a. Neue Länge = Mittelwert, neue Breite = a : neue Länge.
// „irrational“ ab G, die reellen Zahlen und periodische Zahlen als Bruch nur auf E.

import { S, H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, tabelle, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, dz, w, br, fz, WERT, RG, ZW, RU, HERON, PAARE } from './9-1-gemeinsam.mjs';
import { L } from '../werkzeug.mjs';

const W1 = '9.1.3-W1', W2 = '9.1.3-W2', N1 = '9.1.4-N1', N2 = '9.1.4-N2', H1 = '9.1.X1-H1', R1 = '9.1.X2-R1';
const EXTREM = (was) => [{ art: 'extrem', was }];
const NAECHSTE = (t) => [{ art: 'naechste', term: String(t) }];
const GANZ = (t) => [{ art: 'ganz', term: String(t) }];
const NACHBARN = (zahl) => [{ art: 'quadratnachbarn', zahl }];
const RATIONAL = (gesucht, zwischen) => [{ art: 'rational', gesucht, ...(zwischen ? { zwischen } : {}) }];
const ZWISCHENWAHL = (von, bis) => [{ art: 'zwischenwahl', von, bis }];
const PERIODEBRUCH = (zahl) => [{ art: 'periodebruch', zahl }];
const ALLE = 'Alle Variablen stehen für positive Zahlen.';
const nichtQuadrat = (von, bis) => { for (;;) { const n = zz(von, bis); if (!Number.isInteger(Math.sqrt(n))) return n; } };
// Leiter der Quadratzahlen um n: Striche bei k² und (k+1)², oben die Quadratzahl, unten die Wurzel.
const leiterUm = (n, marke = String(n)) => { const k = Math.floor(Math.sqrt(n)); return B.leiter((k - 1) ** 2, (k + 2) ** 2, [[(k - 1) ** 2, (k - 1) ** 2, k - 1], [k * k, k * k, k], [(k + 1) ** 2, (k + 1) ** 2, k + 1], [(k + 2) ** 2, (k + 2) ** 2, k + 2]], [n, marke]); };
// Ganze Zahl mit Stellen auf `stellen` Dezimalen gerundet, als ganze Zahl in dieser Einheit (√20 auf Zehntel: 45).
const gerundet = (x, stellen) => Math.round(x * 10 ** stellen + 1e-9);

export function wurzeln9() {
  // ================= W1: Quadratwurzeln aus Quadratzahlen =================
  const hF = H('F', 'Die Wurzel aus einer Zahl ist die Zahl, die mit sich selbst malgenommen die Zahl ergibt.',
    ['√9 = 3, denn 3 · 3 = 9.', '√100 = 10, denn 10 · 10 = 100.'], 'Schau ins Bild. Zähle die Kästchen an einer Seite des Quadrats.');
  S(W1, 'F', [
    () => { const n = zz(3, 9);
      return luecken(Z(`Das Quadrat hat ${n * n} Kästchen.`, `Ergänze die Seitenlänge: √${n * n} = {{a}}`), { a: lk(n, [[n * n / 2, 'wurzel-halbiert']]) }, hF, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: RG(`√${n * n} = {{a}}`) }); },
    () => { const n = zz(6, 12);
      return luecken(Z('Lies in der Tafel ab.', `Ergänze: √${n * n} = {{a}}`), { a: lk(n, [[n * n / 2, 'wurzel-halbiert'], [n * n * n * n, 'wurzel-quadriert']]) }, hF, { bild: B.quadrattafel(6, 12), nachweis: RG(`√${n * n} = {{a}}`) }); },
    () => { const n = 2 * zz(2, 5);
      return wahl1(`Kreuze den Wert von √${n * n} an.`, n, [[n * n / 2, 'wurzel-halbiert'], [n + 1, null]], hF, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(4, 9);
      return luecken(Z(`Prüfe √${n * n} = ${n} mit einer Malaufgabe.`, `Ergänze: ${n} · ${n} = {{a}}`), { a: lk(n * n, [[2 * n, 'quadrat-verdoppelt']]) }, hF, { bild: B.quadrat(n), nachweis: RG(`${n} · ${n} = {{a}}`) }); },
    () => { const n = zz(5, 10);
      return zl(Z(`Eine quadratische Terrasse hat ${n * n} Fliesen.`, 'In jeder Reihe liegen gleich viele Fliesen.', 'Berechne die Anzahl der Fliesen in einer Reihe.'), n, [[n * n / 2, 'wurzel-halbiert']], hF, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: WERT(`√${n * n}`) }); },
    () => { const ns = mische([4, 5, 6, 7, 8, 9]).slice(0, 3);
      return zuordnen('Ordne jeder Wurzel ihren Wert zu.', ns.map((n) => [`√${n * n}`, n]), hF, { bild: B.quadrattafel(1, 10), nachweis: PAARE }); },
  ]);
  const hG = H('G', 'Die Quadratwurzel √a ist die positive Zahl, deren Quadrat a ist. Prüfe mit dem Quadrieren.',
    ['√121 = 11, denn 11² = 121.', '√400 = 20, denn 20² = 400.'], 'Suche die Zahl in der Tafel der Quadratzahlen. Prüfe dann: Zahl mal Zahl.');
  S(W1, 'G', [
    () => { const n = zz(11, 20);
      return zl(`Berechne √${n * n}.`, n, [[n * n / 2, 'wurzel-halbiert'], [-n, 'wurzel-negativ']], hG, { bild: B.quadrattafel(11, 20), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(11, 19);
      return luecken(`Ergänze: √{{a}} = ${n}, denn ${n}² = {{b}}.`, { a: lk(n * n, [[2 * n, 'wurzel-halbiert']]), b: lk(n * n, [[2 * n, 'quadrat-verdoppelt']]) }, hG, { nachweis: RG(`√{{a}} = ${n}`, `${n}² = {{b}}`) }); },
    () => { const n = zz(6, 9);
      return aussagen('Kreuze die richtige Aussage an.', [[`√${n * n} = ${n}`, true], [`√${n * n} = −${n}`, false, 'wurzel-negativ'], [`√${n * n} = ${dz(n * n * 5, 1)}`, false, 'wurzel-halbiert']], hG, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }) }); },
    () => { const n = zz(13, 19);
      return luecken(Z(`Prüfe √${n * n} = ${n} mit dem Quadrieren.`, `Ergänze: ${n} · ${n} = {{a}}`), { a: lk(n * n, [[2 * n, 'quadrat-verdoppelt']]) }, hG, { nachweis: RG(`${n} · ${n} = {{a}}`) }); },
    () => { const n = zz(12, 18);
      return zl(Z(`Eine quadratische Patchworkdecke hat ${n * n} Stoffquadrate.`, 'Berechne die Anzahl der Stoffquadrate in einer Reihe.'), n, [[n * n / 2, 'wurzel-halbiert'], [n * n / 4, 'umfang-flaeche-verwechselt']], hG, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = 2 * zz(3, 9), k = kind();
      return urteil(rechnet(k, `√${n * n} = ${n * n / 2}`), `√${n * n}`, n * n / 2, n, false, 'wurzel-halbiert', [[zt(-n), 'wurzel-negativ'], [n * n * n * n, 'wurzel-quadriert']], hG); },
  ]);
  const hM = H('M', 'Die Quadratwurzel ist nie negativ, und aus einer negativen Zahl gibt es keine Quadratwurzel. Bei Zahlen mit Nullen hilft: √1600 = √16 · √100.',
    'Suche eine Quadratzahl, die du kennst. Prüfe dein Ergebnis mit dem Quadrieren.');
  S(W1, 'M', [
    () => { const n = zz(2, 9) * 10;
      return zl(`Berechne √${fz(n * n)}.`, n, [[n * n / 2, 'wurzel-halbiert'], [n / 10, 'potenz-nullen']], hM, { nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(3, 9);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`√${n * n} = ${n}`, true], [`√${n * n} = −${n}`, false, 'wurzel-negativ'], [`√(−${n * n}) = −${n}`, false, 'wurzel-negativ'], [`√(−${n * n}) gibt es nicht.`, true]]), hM); },
    () => { const n = zz(15, 30);
      return luecken(`Bestimme die Zahl unter der Wurzel: √{{a}} = ${n}`, { a: lk(n * n, [[2 * n, 'wurzel-halbiert']]) }, hM, { nachweis: RG(`√{{a}} = ${n}`) }); },
    () => { const a = zz(4, 9) * 10, b = zz(2, a / 10 - 1) * 10;
      return zl(`Berechne √${fz(a * a)} − √${fz(b * b)}.`, a - b, [[(a * a - b * b) / 2, 'wurzel-halbiert']], hM, { nachweis: WERT(`√${a * a} − √${b * b}`) }); },
    () => { const s = zz(4, 9), f = wahl([[50, '0,5'], [25, '0,25']]);
      return zl(Z(`Ein quadratischer Raum hat ${s * s} m² Fläche.`, `Eine quadratische Fliese ist ${f[0]} cm lang.`, 'Berechne die Anzahl der Fliesen an einer Wand.'), s * 100 / f[0], [[s * s * 100 / f[0], 'wurzel-quadriert'], [s, 'einheiten-nicht-angeglichen']], hM, { nachweis: WERT(`√${s * s} : ${f[1]}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['√16 + √9 = √25', false, 'wurzel-summe'], ['√16 · √9 = √144', true], ['√100 = 10', true], ['√0,4 = 0,2', false, 'wurzel-komma'], ['√1 = 1', true]]).slice(0, 4), hM),
  ]);
  const hE = H('E', 'Die Quadratwurzel ist die positive Zahl, deren Quadrat unter der Wurzel steht. Für eine positive Zahl a gilt √(a²) = a, eine Summe darfst du nicht gliedweise ziehen.');
  S(W1, 'E', [
    () => { const k = zz(2, 9);
      return luecken(Z(ALLE, `Vereinfache: √(${k * k}x²) = {{a}}x`), { a: lk(k, [[k * k, 'wurzel-quadriert'], [k * k / 2, 'wurzel-halbiert']]) }, hE, { nachweis: RG(`√(${k * k}x²) = {{a}}x`) }); },
    () => { const n = zz(11, 19);
      return zl(`Berechne √${dz(n * n, 4)}.`, dz(n, 2), [[dz(n, 3), 'wurzel-komma'], [dz(n * n * 5, 5), 'wurzel-halbiert']], hE, { nachweis: WERT(`√${dz(n * n, 4)}`) }); },
    () => { const n = zz(12, 25);
      return zl(Z('Die Zahl x ist positiv.', `Bestimme x mit x² = ${n * n}.`), n, [[-n, 'wurzel-negativ'], [n * n / 2, 'wurzel-halbiert']], hE, { nachweis: WERT(`√${n * n}`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), [['√(a²) = a', true], ['√(4a²) = 4a', false, 'wurzel-quadriert'], ['√(a² + 9) = a + 3', false, 'wurzel-summe'], ['(√a)² = a', true]], hE, { kompetenz: ['argumentieren'] }),
    () => { const s = zz(21, 39);
      return zl(Z(`Ein quadratischer Burghof hat ${fz(s * s)} m² Fläche.`, 'Berechne den Umfang des Hofs.'), 4 * s, [[s, 'sach-schritt-vergessen'], [s * s * 2, 'wurzel-halbiert']], hE, { einheit: 'm', nachweis: WERT(`4 · √${s * s}`) }); },
    () => { const [a, b] = wahl([[36, 64], [9, 16], [25, 144], [64, 225]]), k = kind();
      return urteil(rechnet(k, `√(${a} + ${b}) = ${Math.sqrt(a)} + ${Math.sqrt(b)} = ${Math.sqrt(a) + Math.sqrt(b)}`), `√(${a} + ${b})`, Math.sqrt(a) + Math.sqrt(b), Math.sqrt(a + b), false, 'wurzel-summe', [[(a + b) / 2, 'wurzel-halbiert']], hE); },
  ]);

  // ================= W2: Seitenlängen von Quadraten =================
  const h2F = H('F', 'Bei einem Quadrat ist der Flächeninhalt Seite mal Seite. Die Seite ist die Wurzel aus dem Flächeninhalt.',
    ['Flächeninhalt 9 cm²: Die Seite ist 3 cm lang, denn 3 · 3 = 9.', 'Flächeninhalt 100 cm²: Die Seite ist 10 cm lang, denn 10 · 10 = 100.'], 'Suche die Zahl, die mit sich selbst malgenommen den Flächeninhalt ergibt.');
  S(W2, 'F', [
    () => { const n = zz(3, 9);
      return zl(Z(`Ein Quadrat hat den Flächeninhalt ${n * n} cm².`, 'Berechne die Seitenlänge.'), n, [[n * n / 2, 'wurzel-halbiert'], [n * n / 4, 'umfang-flaeche-verwechselt']], h2F, { einheit: 'cm', bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(4, 10);
      return luecken(Z('Ein Beet ist quadratisch.', `Es hat ${n * n} m² Fläche.`, `Ergänze: √${n * n} = {{a}}`, 'Die Seite ist {{b}} m lang.'), { a: lk(n, [[n * n / 2, 'wurzel-halbiert']]), b: lk(n, [[n * n / 2, 'wurzel-halbiert']]) }, h2F, { bild: B.rechtecke({ b: n, h: n, oben: '?', innen: `${n * n} m²` }), nachweis: RG(`√${n * n} = {{a}}`, `√${n * n} = {{b}}`) }); },
    () => { const n = 2 * zz(2, 5);
      return wahl1(Z(`Ein Quadrat hat ${n * n} cm² Fläche.`, 'Kreuze die Seitenlänge an.'), `${n} cm`, [[`${n * n / 2} cm`, 'wurzel-halbiert'], [`${n * n / 4} cm`, 'umfang-flaeche-verwechselt']], h2F, { bild: B.rechtecke({ b: n, h: n, oben: '?', innen: `${n * n} cm²` }), nachweis: WERT(`√${n * n}`) }); },
    () => { const ns = mische([2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b);
      return tabelle('Ergänze die Seitenlängen der Quadrate.', ['Flächeninhalt in cm²', ...ns.map((n) => n * n)], [['Seitenlänge in cm', L('a'), L('b'), L('c')]], { a: lk(ns[0], [[ns[0] * ns[0] / 2, 'wurzel-halbiert']]), b: lk(ns[1], [[ns[1] * ns[1] / 2, 'wurzel-halbiert']]), c: lk(ns[2], [[ns[2] * ns[2] / 2, 'wurzel-halbiert']]) }, h2F, { bild: B.rechtecke(...ns.map((n) => ({ b: n, h: n, raster: true }))), nachweis: RG(`√${ns[0] ** 2} = {{a}}`, `√${ns[1] ** 2} = {{b}}`, `√${ns[2] ** 2} = {{c}}`) }); },
    () => { const n = zz(4, 9);
      return zl(Z(`Ein quadratisches Beet hat ${n * n} m² Fläche.`, 'Es bekommt rundherum einen Zaun.', 'Berechne die Länge vom Zaun.'), 4 * n, [[n, 'sach-schritt-vergessen'], [n * n, 'umfang-flaeche-verwechselt']], h2F, { einheit: 'm', bild: B.rechtecke({ b: n, h: n, oben: '?', innen: `${n * n} m²` }), nachweis: WERT(`4 · √${n * n}`) }); },
    () => { const ns = mische([3, 4, 5, 6, 7]).slice(0, 3);
      return zuordnen('Ordne jedem Flächeninhalt die Seitenlänge des Quadrats zu.', ns.map((n) => [`${n * n} cm²`, `${n} cm`]), h2F, { bild: B.rechtecke({ b: 3, h: 3, raster: true, innen: '9 cm²', oben: '3 cm' }), nachweis: [{ art: 'paare', wurzel: true }] }); },
  ]);
  const h2G = H('G', 'Die Seitenlänge eines Quadrats ist die Quadratwurzel aus dem Flächeninhalt. Für den Umfang nimmst du die Seite mal 4.',
    ['A = 169 cm²: Die Seite ist √169 cm = 13 cm.', 'A = 256 m²: Die Seite ist √256 m = 16 m.'], 'Ziehe zuerst die Wurzel aus dem Flächeninhalt. Lies die Aufgabe dann noch einmal: Was ist gesucht?');
  S(W2, 'G', [
    () => { const n = zz(11, 20);
      return zl(Z(`Ein Quadrat hat den Flächeninhalt ${n * n} cm².`, 'Berechne die Seitenlänge.'), n, [[n * n / 2, 'wurzel-halbiert'], [n * n / 4, 'umfang-flaeche-verwechselt']], h2G, { einheit: 'cm', bild: B.rechtecke({ b: 5, h: 5, oben: '?', innen: `${n * n} cm²` }), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(11, 18);
      return zl(Z(`Ein quadratischer Raum ist mit ${n * n} Fliesen ausgelegt.`, 'Berechne die Anzahl der Fliesen an einer Wand.'), n, [[n * n / 2, 'wurzel-halbiert'], [n * n / 4, 'umfang-flaeche-verwechselt']], h2G, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: WERT(`√${n * n}`) }); },
    () => { const n = zz(11, 19);
      return zl(Z(`Ein quadratisches Beet hat ${n * n} m² Fläche.`, 'Berechne den Umfang des Beets.'), 4 * n, [[n, 'sach-schritt-vergessen'], [n * n / 4, 'umfang-flaeche-verwechselt']], h2G, { einheit: 'm', bild: B.rechtecke({ b: 5, h: 5, oben: '?', innen: `${n * n} m²` }), nachweis: WERT(`4 · √${n * n}`) }); },
    () => { const n = zz(11, 19);
      return luecken(Z(`Ein Quadrat hat die Seite ${n} cm.`, `Ergänze: A = ${n}² cm² = {{a}} cm²`, `Also ist √{{b}} = ${n}.`), { a: lk(n * n, [[2 * n, 'quadrat-verdoppelt'], [4 * n, 'umfang-flaeche-verwechselt']]), b: lk(n * n, [[2 * n, 'wurzel-halbiert']]) }, h2G, { nachweis: RG(`${n}² = {{a}}`, `√{{b}} = ${n}`) }); },
    () => { const a = zz(11, 15), b = a + wahl([-1, 1]), x = `√${a * a}`;
      return aussagen(Z(`Quadrat A hat ${a * a} cm² Fläche.`, `Quadrat B hat die Seite ${b} cm.`, 'Kreuze die richtige Aussage an.'), [[`${x} > ${b}`, a > b], [`${x} < ${b}`, a < b, 'wurzel-halbiert'], [`${x} = ${b}`, false, 'wurzel-halbiert']], h2G); },
    () => { const n = wahl([10, 12, 20]), k = kind();
      return urteil(Z(`Ein Quadrat hat ${n * n} cm² Fläche.`, `${k} rechnet die Seite so: ${n * n} : 4 = ${n * n / 4}.`, 'Beurteile die Rechnung.'), `√${n * n}`, `${n * n} : 4`, n, false, 'umfang-flaeche-verwechselt', [[n * n / 2, 'wurzel-halbiert']], h2G); },
  ]);
  const h2M = H('M', 'Aus einer Dezimalzahl ziehst du die Wurzel wie aus einer ganzen Zahl und setzt das Komma: Die Wurzel hat halb so viele Nachkommastellen. Aus einem Bruch ziehst du die Wurzel aus Zähler und Nenner.',
    'Mache die Probe mit dem Quadrieren. Zähle dabei die Stellen nach dem Komma.');
  S(W2, 'M', [
    () => { const [z, st] = wahl([[49, 2], [81, 2], [144, 2], [16, 2], [9, 4], [25, 4], [169, 2]]), r = Math.sqrt(z);
      return zl(`Berechne √${dz(z, st)}.`, dz(r, st / 2), [[dz(r, st), 'wurzel-komma'], [dz(z * 5, st + 1), 'wurzel-halbiert']], h2M, { nachweis: WERT(`√${dz(z, st)}`) }); },
    () => { const [z, n] = wahl([[9, 16], [4, 25], [25, 36], [16, 49], [1, 64], [49, 100]]);
      return luecken(`Berechne: √(${br(z, n)}) = {{z}}⁄{{n}}`, { z: lk(Math.sqrt(z), [[z, 'wurzel-bruch-halb']]), n: lk(Math.sqrt(n), [[n, 'wurzel-bruch-halb']]) }, h2M, { nachweis: RG(`√(${br(z, n)}) = {{z}}⁄{{n}}`) }); },
    () => { const s = wahl([15, 12, 25, 35]);
      return zl(Z(`Ein quadratisches Beet hat ${dz(s * s, 2)} m² Fläche.`, 'Berechne den Umfang.'), dz(4 * s, 1), [[dz(s, 1), 'sach-schritt-vergessen'], [dz(4 * s, 2), 'wurzel-komma']], h2M, { einheit: 'm', nachweis: WERT(`4 · √${dz(s * s, 2)}`) }); },
    () => { const n = zz(11, 19);
      return wahl1(`Kreuze den Wert von √${dz(n * n, 2)} an.`, dz(n, 1), [[dz(n, 2), 'wurzel-komma'], [dz(n * n * 5, 3), 'wurzel-halbiert']], h2M, { nachweis: WERT(`√${dz(n * n, 2)}`) }); },
    () => { const s = wahl([45, 35, 55, 65]);
      return zl(Z(`Ein quadratischer Raum hat ${dz(s * s, 2)} m² Fläche.`, 'Eine quadratische Fliese ist 0,5 m lang.', 'Berechne die Anzahl der Fliesen an einer Wand.'), s / 5, [[dz(s, 1), 'sach-schritt-vergessen']], h2M, { nachweis: WERT(`√${dz(s * s, 2)} : 0,5`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['√0,9 = 0,3', false, 'wurzel-komma'], ['√0,09 = 0,3', true], ['√(1⁄4) = 1⁄2', true], ['√(4⁄9) = 2⁄9', false, 'wurzel-bruch-halb'], ['√1,21 = 1,1', true]]).slice(0, 4), h2M),
  ]);
  const h2E = H('E', 'Ziehe die Wurzel aus Zähler und Nenner oder schreibe die Dezimalzahl als Bruch. Bei Sachaufgaben bestimmst du zuerst die Seite und rechnest dann weiter.');
  S(W2, 'E', [
    () => { const [z, n] = wahl([[9, 4], [25, 4], [49, 4], [81, 4], [121, 4], [169, 4]]);
      return zl(Z(`Berechne √(${br(z, n)}).`, 'Gib das Ergebnis als Dezimalzahl an.'), dz(Math.sqrt(z) * 5, 1), [[dz(Math.sqrt(z) * 25, 2), 'wurzel-bruch-halb']], h2E, { nachweis: WERT(`√(${br(z, n)})`) }); },
    () => { const [a, b] = wahl([[8, 18], [4, 25], [9, 16], [2, 32], [3, 27]]);
      return zl(Z(`Ein Rechteck ist ${a} cm breit und ${b} cm lang.`, 'Ein Quadrat hat denselben Flächeninhalt.', 'Berechne die Seitenlänge des Quadrats.'), Math.sqrt(a * b), [[a * b / 2, 'wurzel-halbiert'], [a * b, 'wurzel-quadriert']], h2E, { einheit: 'cm', nachweis: WERT(`√(${a} · ${b})`) }); },
    () => { const s = wahl([7, 9, 6, 8]);
      return zl(Z(`Ein Quadrat hat den Umfang ${dz(4 * s, 1)} m.`, 'Berechne den Flächeninhalt.'), dz(s * s, 2), [[dz(s, 1), 'sach-schritt-vergessen'], [dz(s * s, 1), 'mal-komma-wie-plus']], h2E, { einheit: 'm²', nachweis: WERT(`(${dz(4 * s, 1)} : 4)²`) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), [['√(4a²) = 2a', true], ['√(a² + 16) = a + 4', false, 'wurzel-summe'], ['√(a⁴) = a²', true], ['√(25a²) = 12,5a', false, 'wurzel-halbiert']], h2E, { kompetenz: ['argumentieren'] }),
    () => { const s = wahl([12, 16, 8, 14]);
      return zl(Z('Aus 4 gleichen quadratischen Stoffstücken wird ein großes Quadrat genäht.', `Das große Quadrat hat ${dz(s * s, 2)} m² Fläche.`, 'Berechne die Seitenlänge eines kleinen Stücks.'), dz(s * 5, 2), [[dz(s, 1), 'sach-schritt-vergessen'], [dz(s * s / 4, 2), 'umfang-flaeche-verwechselt']], h2E, { einheit: 'm', nachweis: WERT(`√${dz(s * s, 2)} : 2`) }); },
    () => { const n = zz(2, 9), k = kind();
      return urteil(rechnet(k, `√${dz(n * n, 2)} = ${dz(n * n, 3).replace(/^0,0*/, (x) => x) && dz(n, 2)}`), `√${dz(n * n, 2)}`, dz(n, 2), dz(n, 1), false, 'wurzel-komma', [[dz(n * n * 5, 3), 'wurzel-halbiert']], h2E); },
  ]);

  // ================= N1: zwischen welchen ganzen Zahlen =================
  const hNF = H('F', 'Suche die Quadratzahlen links und rechts von der Zahl. Ihre Wurzeln sind die ganzen Zahlen links und rechts von der Wurzel.',
    ['16 < 20 < 25. Also liegt √20 zwischen 4 und 5.', '49 < 55 < 64. Also liegt √55 zwischen 7 und 8.'], 'Schau auf den Zahlenstrahl. Lies unten die Zahlen links und rechts von der Marke ab.');
  S(N1, 'F', [
    () => { const n = nichtQuadrat(5, 99), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`, { a: lk(k, [[n - 1, 'wurzel-zwischen-falsch']]), b: lk(k + 1, [[n + 1, 'wurzel-zwischen-falsch']]) }, hNF, { bild: leiterUm(n), nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(10, 99), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze die Quadratzahlen: {{a}} < ${n} < {{b}}`, { a: lk(k * k, [[k, 'wurzel-zwischen-falsch']]), b: lk((k + 1) ** 2, [[k + 1, 'wurzel-zwischen-falsch']]) }, hNF, { bild: B.quadrattafel(1, 10), nachweis: NACHBARN(n) }); },
    () => { const n = nichtQuadrat(20, 99), k = Math.floor(Math.sqrt(n));
      return wahl1(`Kreuze an, zwischen welchen Zahlen √${n} liegt.`, `${k} und ${k + 1}`, [[`${n - 1} und ${n + 1}`, 'wurzel-zwischen-falsch'], [`${k - 1} und ${k}`, null]], hNF, { bild: leiterUm(n), nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(30, 99), k = Math.floor(Math.sqrt(n));
      return luecken(Z(`Es gilt ${k * k} < ${n} < ${(k + 1) ** 2}.`, `Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`), { a: lk(k, [[k * k, 'wurzel-quadriert']]), b: lk(k + 1, [[(k + 1) ** 2, 'wurzel-quadriert']]) }, hNF, { bild: B.quadrattafel(1, 10), nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(20, 90), k = Math.floor(Math.sqrt(n));
      return luecken(Z(`Ein quadratisches Beet hat ${n} m² Fläche.`, 'Ergänze: Die Seite ist zwischen {{a}} m und {{b}} m lang.'), { a: lk(k, [[Math.floor(n / 2), 'wurzel-halbiert']]), b: lk(k + 1, [[Math.floor(n / 2) + 1, 'wurzel-halbiert']]) }, hNF, { bild: B.rechtecke({ b: 5, h: 5, oben: '?', innen: `${n} m²` }), nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(10, 60), k = Math.floor(Math.sqrt(n));
      return aussagen('Kreuze die richtige Aussage an.', [[`√${n} liegt zwischen ${k} und ${k + 1}.`, true], [`√${n} liegt zwischen ${k + 1} und ${k + 2}.`, false, 'wurzel-zwischen-falsch'], [`√${n} liegt zwischen ${n - 1} und ${n + 1}.`, false, 'wurzel-zwischen-falsch']], hNF, { bild: leiterUm(n) }); },
  ]);
  const hNG = H('G', 'Suche die Quadratzahlen direkt unter und über der Zahl. Die Wurzel liegt zwischen den Wurzeln dieser Quadratzahlen.',
    ['144 < 150 < 169. Also liegt √150 zwischen 12 und 13.', '256 < 270 < 289. Also liegt √270 zwischen 16 und 17.'], 'Schreibe die Quadratzahlen von 11² bis 20² auf. Suche die Stelle, an der die Zahl dazwischenpasst.');
  S(N1, 'G', [
    () => { const n = nichtQuadrat(101, 399), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`, { a: lk(k, [[n - 1, 'wurzel-zwischen-falsch'], [Math.floor(n / 2), 'wurzel-halbiert']]), b: lk(k + 1, [[n + 1, 'wurzel-zwischen-falsch']]) }, hNG, { bild: leiterUm(n), nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(121, 399), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze die Quadratzahlen: {{a}} < ${n} < {{b}}`, { a: lk(k * k, [[k, 'wurzel-zwischen-falsch']]), b: lk((k + 1) ** 2, [[k + 1, 'wurzel-zwischen-falsch']]) }, hNG, { bild: B.quadrattafel(11, 20), nachweis: NACHBARN(n) }); },
    () => { const n = nichtQuadrat(150, 399), k = Math.floor(Math.sqrt(n));
      return zl(Z(`Für eine quadratische Terrasse liegen ${n} Fliesen bereit.`, 'Die Terrasse soll so groß wie möglich und ganz ausgelegt werden.', 'Berechne die Anzahl der Fliesen an einer Seite.'), k, [[k + 1, 'wurzel-zwischen-falsch'], [Math.floor(n / 2), 'wurzel-halbiert']], hNG, { bild: B.rechtecke({ b: k, h: k, raster: true, oben: '?' }), nachweis: GANZ(`√${n}`) }); },
    () => { const n = nichtQuadrat(101, 399), k = Math.floor(Math.sqrt(n));
      return wahl1(`Kreuze an, zwischen welchen Zahlen √${n} liegt.`, `${k} und ${k + 1}`, [[`${n - 1} und ${n + 1}`, 'wurzel-zwischen-falsch'], [`${k + 1} und ${k + 2}`, 'wurzel-zwischen-falsch']], hNG, { nachweis: ZW(`√${n}`) }); },
    () => { const k = zz(6, 12), t = mische([[`√${k * k + 1}`, k * k + 1], [String(k), k * k], [`√${k * k - 1}`, k * k - 1]]);
      return wahl1(Z(`Vergleiche ${t.map((x) => x[0]).join(', ')}.`, 'Kreuze die größte Zahl an.'), `√${k * k + 1}`, [[String(k), 'wurzel-zwischen-falsch'], [`√${k * k - 1}`, 'wurzel-zwischen-falsch']], hNG, { bild: leiterUm(k * k + 1, '?'), nachweis: EXTREM('groesste') }); },
    () => { const n = nichtQuadrat(60, 99), k = Math.floor(Math.sqrt(n)), kd = kind();
      return aussagen(Z(`${kd} sagt: √${n} liegt zwischen ${Math.floor(n / 2)} und ${Math.floor(n / 2) + 1}.`, 'Kreuze die richtige Aussage an.'), [[`√${n} liegt zwischen ${k} und ${k + 1}.`, true], [`√${n} liegt zwischen ${Math.floor(n / 2)} und ${Math.floor(n / 2) + 1}.`, false, 'wurzel-halbiert'], [`√${n} liegt zwischen ${n - 1} und ${n + 1}.`, false, 'wurzel-zwischen-falsch']], hNG, { kompetenz: ['argumentieren'] }); },
  ]);
  const hNM = H('M', 'Suche die Quadratzahlen direkt unter und über der Zahl. Bei Dezimalzahlen und großen Zahlen hilft die Tafel der Quadratzahlen bis 30².',
    'Schreibe die passende Ungleichung mit Quadratzahlen auf. Ziehe dann aus beiden Quadratzahlen die Wurzel.');
  S(N1, 'M', [
    () => { const n = nichtQuadrat(401, 899), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`, { a: lk(k, [[Math.floor(n / 2), 'wurzel-halbiert']]), b: lk(k + 1, [[n + 1, 'wurzel-zwischen-falsch']]) }, hNM, { nachweis: ZW(`√${n}`) }); },
    () => { const k = zz(5, 12);
      return luecken(`Gib alle natürlichen Zahlen an, deren Wurzel zwischen ${k} und ${k + 1} liegt: von {{a}} bis {{b}}.`, { a: lk(k * k + 1, [[k * k, 'wurzel-zwischen-falsch'], [k, 'wurzel-quadriert']]), b: lk((k + 1) ** 2 - 1, [[(k + 1) ** 2, 'wurzel-zwischen-falsch'], [k + 1, 'wurzel-quadriert']]) }, hNM, { nachweis: RG(`{{a}} = ${k}² + 1`, `{{b}} = ${k + 1}² − 1`), kompetenz: ['probleme-loesen'] }); },
    () => { const k = zz(3, 9), d = zz(1, 2 * k) , n = `${k * k + Math.floor(d / 2)},5`;
      return luecken(`Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`, { a: lk(k, [[k * k, 'wurzel-quadriert']]), b: lk(k + 1, [[(k + 1) ** 2, 'wurzel-quadriert']]) }, hNM, { nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(50, 150), k = Math.round(Math.sqrt(n));
      return wahl1(`Kreuze die ganze Zahl an, die am nächsten an √${n} liegt.`, k, [[Math.round(n / 2), 'wurzel-halbiert'], [Math.sqrt(n) > k ? k + 1 : k - 1, 'wurzel-zwischen-falsch']], hNM, { nachweis: NAECHSTE(`√${n}`) }); },
    () => { const n = nichtQuadrat(1001, 2999), k = Math.floor(Math.sqrt(n));
      return luecken(Z(`Ein quadratischer Burghof hat ${fz(n)} m² Fläche.`, 'Ergänze: Die Seite ist zwischen {{a}} m und {{b}} m lang.'), { a: lk(k, [[Math.floor(n / 2), 'wurzel-halbiert']]), b: lk(k + 1, [[Math.floor(n / 2) + 1, 'wurzel-halbiert']]) }, hNM, { nachweis: ZW(`√${n}`) }); },
    () => { const n = nichtQuadrat(40, 90), k = Math.floor(Math.sqrt(n));
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`${k} < √${n} < ${k + 1}`, true], [`√${n} > ${Math.floor(n / 2)}`, false, 'wurzel-halbiert'], [`√${n} < ${k + 1}`, true], [`√(−${n}) liegt zwischen −${k + 1} und −${k}.`, false, 'wurzel-negativ']]), hNM, { kompetenz: ['argumentieren'] }); },
  ]);
  const hNE = H('E', 'Grenze die Wurzel mit Quadratzahlen ein: Aus k² < n < (k + 1)² folgt k < √n < k + 1.');
  S(N1, 'E', [
    () => { const n = nichtQuadrat(1001, 9999), k = Math.floor(Math.sqrt(n));
      return luecken(`Ergänze: √${fz(n)} liegt zwischen {{a}} und {{b}}.`, { a: lk(k, [[Math.floor(n / 2), 'wurzel-halbiert']]), b: lk(k + 1, [[n + 1, 'wurzel-zwischen-falsch']]) }, hNE, { nachweis: ZW(`√${n}`) }); },
    () => { const k = zz(11, 25);
      return zl(`Bestimme die kleinste natürliche Zahl n mit √n > ${k}.`, k * k + 1, [[k * k, 'wurzel-zwischen-falsch'], [2 * k + 1, 'wurzel-halbiert']], hNE, { nachweis: WERT(`${k}² + 1`), kompetenz: ['probleme-loesen'] }); },
    () => { const k = zz(6, 9), lo = k * k, hi = (k + 1) ** 2;
      return auswahl(`Die Zahl √a liegt zwischen ${k} und ${k + 1}. Kreuze alle Zahlen an, die für a möglich sind.`, mische([opt(String(lo + 3), true), opt(String(hi - 1), true), opt(String(hi), false, 'wurzel-zwischen-falsch'), opt(String(lo - 1), false, 'wurzel-zwischen-falsch'), opt(dz(10 * k + 5, 1), false, 'wurzel-quadriert')]), hNE, { mehrfach: true, nachweis: ZWISCHENWAHL(k, k + 1) }); },
    () => aussagen(Z(ALLE, 'Kreuze alle richtigen Aussagen an.'), [['√(n² + 1) > n', true], ['√(n² + 1) = n + 1', false, 'wurzel-summe'], ['√(n² + 2n + 1) = n + 1', true], ['√(4n²) = 4n', false, 'wurzel-quadriert']], hNE, { kompetenz: ['argumentieren'] }),
    () => { const n = nichtQuadrat(300, 999), k = Math.floor(Math.sqrt(n));
      return zl(Z(`Lina hat ${n} quadratische Fliesen.`, 'Sie legt damit das größte Quadrat, das ganz voll ist.', 'Berechne, wie viele Fliesen übrig bleiben.'), n - k * k, [[n - (k + 1) ** 2, 'wurzel-zwischen-falsch'], [k, 'sach-frage-verfehlt']], hNE, { nachweis: [{ art: 'ganz', term: `√${n}`, rest: n }] }); },
    () => { const n = nichtQuadrat(5001, 9999), k = Math.floor(Math.sqrt(n));
      return aussagen(Z(`Die Seite eines Quadrats mit ${fz(n)} m² Fläche ist √${fz(n)} m.`, 'Kreuze alle richtigen Aussagen an.'), [[`${k}² < ${fz(n)}`, true], [`${k + 1}² > ${fz(n)}`, true], [`√${fz(n)} liegt zwischen ${k} und ${k + 1}.`, true], [`√${fz(n)} liegt zwischen ${Math.floor(n / 200)} und ${Math.floor(n / 200) + 1}.`, false, 'wurzel-halbiert']], hNE, { kompetenz: ['argumentieren'] }); },
  ]);

  // ================= N2: auf eine Stelle genau =================
  const hRF = H('F', 'Runde auf Zehntel: Schau auf die Ziffer nach den Zehnteln. Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.',
    ['√2 = 1,414… Auf Zehntel gerundet: 1,4.', '√6 = 2,449… Auf Zehntel gerundet: 2,4.'], 'Markiere die Zehntelstelle. Schau dann auf die Ziffer rechts daneben.');
  const knapp = (a, wert) => { a.knapp = wert; return a; };
  const ziffern = (n, stellen) => { const x = Math.floor(Math.sqrt(n) * 10 ** stellen); return dz(x, stellen); };
  S(N2, 'F', [
    () => { const [n, a, b] = wahl([[20, 44, 45], [10, 31, 32], [30, 54, 55], [50, 70, 71], [12, 34, 35], [40, 63, 64]]), x = dz(a, 1), y = dz(b, 1), nah = Math.abs(Math.sqrt(n) - a / 10) < Math.abs(Math.sqrt(n) - b / 10) ? x : y;
      return wahl1(Z(`${x}² = ${dz(a * a, 2)}`, `${y}² = ${dz(b * b, 2)}`, `Eine der beiden Zahlen liegt näher an √${n}.`, 'Kreuze sie an.'), nah, [[nah === x ? y : x, null], [String(Math.floor(n / 2)), 'wurzel-halbiert']], hRF, { bild: B.leiter(a * a / 100 - 0.5, b * b / 100 + 0.5, [[a * a / 100, dz(a * a, 2), x], [b * b / 100, dz(b * b, 2), y]], [n, n]), nachweis: NAECHSTE(`√${n}`) }); },
    () => { const [n, a] = wahl([[10, 31], [20, 44], [30, 54], [40, 63], [60, 77]]);
      return luecken(Z(`√${n} liegt zwischen ${dz(a, 1)} und ${dz(a + 1, 1)}.`, `Ergänze: ${dz(a, 1)} · ${dz(a, 1)} = {{a}}`), { a: lk(dz(a * a, 2), [[dz(2 * a, 1), 'quadrat-verdoppelt'], [dz(a * a, 1), 'mal-komma-wie-plus']]) }, hRF, { bild: B.leiter(a * a / 100 - 0.5, (a + 1) ** 2 / 100 + 0.5, [[a * a / 100, null, dz(a, 1)], [(a + 1) ** 2 / 100, null, dz(a + 1, 1)]], [n, n]), nachweis: RG(`${dz(a, 1)} · ${dz(a, 1)} = {{a}}`) }); },
    () => { const n = wahl([2, 3, 5, 6, 7, 8]);
      return knapp(zl(Z(`√${n} = ${ziffern(n, 4)}…`, 'Runde auf Zehntel.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden']], hRF, { bild: B.kommaTafel(['E', 'z', 'h', 't'], ziffern(n, 3).replace(',', '').split('').map(Number)), nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const [n, a, b] = wahl([[3, 17, 18], [7, 26, 27], [11, 33, 34], [15, 38, 39]]), nah = Math.abs(Math.sqrt(n) - a / 10) < Math.abs(Math.sqrt(n) - b / 10) ? a : b;
      return wahl1(Z(`${dz(a, 1)}² = ${dz(a * a, 2)}`, `${dz(b, 1)}² = ${dz(b * b, 2)}`, `Eine der beiden Zahlen liegt näher an √${n}.`, 'Kreuze sie an.'), dz(nah, 1), [[dz(nah === a ? b : a, 1), null], [dz(n * 5, 1), 'wurzel-halbiert']], hRF, { bild: B.leiter(a * a / 100 - 0.3, b * b / 100 + 0.3, [[a * a / 100, dz(a * a, 2), dz(a, 1)], [b * b / 100, dz(b * b, 2), dz(b, 1)]], [n, n]), nachweis: NAECHSTE(`√${n}`) }); },
    () => { const [n, a] = wahl([[10, 32], [5, 22], [8, 28], [3, 17]]);
      return luecken(Z(`Ein quadratisches Beet hat ${n} m² Fläche.`, `Die Seite ist etwa ${dz(a, 1)} m lang.`, `Prüfe mit einer Malaufgabe: ${dz(a, 1)} · ${dz(a, 1)} = {{a}}`), { a: lk(dz(a * a, 2), [[dz(2 * a, 1), 'quadrat-verdoppelt']]) }, hRF, { bild: B.rechtecke({ b: 5, h: 5, oben: `${dz(a, 1)} m`, innen: `${n} m²` }), nachweis: RG(`${dz(a, 1)} · ${dz(a, 1)} = {{a}}`) }); },
    () => { const n = wahl([10, 11, 13, 14, 15, 17]);
      return knapp(zl(Z(`√${n} = ${ziffern(n, 4)}…`, 'Runde auf Zehntel.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden']], hRF, { bild: B.kommaTafel(['E', 'z', 'h', 't'], ziffern(n, 3).replace(',', '').split('').map(Number)), nachweis: RU(`√${n}`, 1) }), '0,1'); },
  ]);
  const hRG = H('G', 'Quadriere zwei Zehntel. Die Wurzel liegt zwischen ihnen, wenn die Zahl zwischen den Quadraten liegt.',
    ['1,4² = 1,96 und 1,5² = 2,25. Also liegt √2 zwischen 1,4 und 1,5.', '2,2² = 4,84 und 2,3² = 5,29. Also liegt √5 zwischen 2,2 und 2,3.'], 'Rechne die Quadrate der Zehntel aus. Vergleiche sie mit der Zahl unter der Wurzel.');
  S(N2, 'G', [
    () => { const n = wahl([3, 5, 7, 11, 13, 19]);
      return knapp(zl(Z(`√${n} = ${ziffern(n, 4)}…`, 'Runde auf Zehntel.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden'], [ziffern(n, 2), 'falsch-gerundet']], hRG, { bild: B.kommaTafel(['E', 'z', 'h', 't'], ziffern(n, 3).replace(',', '').split('').map(Number)), nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const [n, a] = wahl([[30, 54], [40, 63], [20, 44], [60, 77], [70, 83]]), t = [a - 1, a, a + 1, a + 2], nah = t.reduce((x, y) => (Math.abs(Math.sqrt(n) - y / 10) < Math.abs(Math.sqrt(n) - x / 10) ? y : x));
      return wahl1(Z(t.slice(1, 3).map((x) => `${dz(x, 1)}² = ${dz(x * x, 2)}`).join('\n'), `Eine der Zahlen liegt am nächsten an √${n}.`, 'Kreuze sie an.'), dz(nah, 1), [a, a + 1, a + 2].filter((x) => x !== nah).map((x) => [dz(x, 1), null]).concat([[String(n / 2), 'wurzel-halbiert']]), hRG, { bild: B.leiter(a * a / 100 - 0.5, (a + 1) ** 2 / 100 + 0.5, [[a * a / 100, dz(a * a, 2), dz(a, 1)], [(a + 1) ** 2 / 100, dz((a + 1) ** 2, 2), dz(a + 1, 1)]], [n, n]), nachweis: NAECHSTE(`√${n}`) }); },
    () => { const n = wahl([7, 11, 13, 15, 17, 19]), a = Math.floor(Math.sqrt(n) * 10);
      return luecken(Z(`${dz(a, 1)}² = ${dz(a * a, 2)} und ${dz(a + 1, 1)}² = ${dz((a + 1) ** 2, 2)}`, `Ergänze: √${n} liegt zwischen {{a}} und {{b}}.`), { a: lk(dz(a, 1), [[String(Math.floor(a / 10)), 'wurzel-zwischen-falsch']]), b: lk(dz(a + 1, 1), [[String(Math.floor(a / 10) + 1), 'wurzel-zwischen-falsch']]) }, hRG, { bild: B.leiter(a * a / 100 - 0.4, (a + 1) ** 2 / 100 + 0.4, [[a * a / 100, dz(a * a, 2), '?'], [(a + 1) ** 2 / 100, dz((a + 1) ** 2, 2), '?']], [n, n]), nachweis: [{ art: 'zwischen', term: `√${n}`, stellen: 1 }] }); },
    () => { const a = zz(11, 29);
      if (a % 10 === 0) return null;
      return luecken(`Ergänze: ${dz(a, 1)}² = {{a}}`, { a: lk(dz(a * a, 2), [[dz(2 * a, 1), 'quadrat-verdoppelt'], [dz(a * a, 1), 'mal-komma-wie-plus']]) }, hRG, { nachweis: RG(`${dz(a, 1)}² = {{a}}`) }); },
    () => { const n = wahl([2, 3, 5, 6]);
      return knapp(zl(Z(`Ein quadratischer Teppich hat ${n} m² Fläche.`, `Die Seite ist √${n} m = ${ziffern(n, 4)}… m lang.`, 'Runde die Seitenlänge auf Zehntel.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden'], [dz(n * 5, 1), 'wurzel-halbiert']], hRG, { einheit: 'm', bild: B.rechtecke({ b: 5, h: 5, oben: '?', innen: `${n} m²` }), nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const n = wahl([8, 10, 12, 15, 18]), r = gerundet(Math.sqrt(n), 1);
      return aussagen('Kreuze die richtige Aussage an.', [[`√${n} ≈ ${dz(r, 1)}`, true], [`√${n} ≈ ${dz(r + 1, 1)}`, false, 'falsch-gerundet'], [`√${n} ≈ ${n / 2}`, false, 'wurzel-halbiert']], hRG); },
  ]);
  const hRM = H('M', 'Intervallschachtelung: Grenze die Wurzel erst zwischen zwei ganzen Zahlen ein, dann zwischen zwei Zehnteln. Quadriere dazu die Zehntel.',
    'Schreibe eine Tabelle mit Zehnteln und ihren Quadraten. Höre auf, sobald das Quadrat größer als die Zahl ist.');
  S(N2, 'M', [
    () => { const n = nichtQuadrat(20, 99);
      return knapp(zl(`Bestimme √${n} auf Zehntel genau.`, dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1) === dz(gerundet(Math.sqrt(n), 1), 1) ? null : dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden'], [dz(n * 5, 1), 'wurzel-halbiert']], hRM, { nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const n = nichtQuadrat(20, 99), a = Math.floor(Math.sqrt(n) * 10);
      return tabelle(Z(`Grenze √${n} zwischen zwei Zehnteln ein.`, 'Ergänze die Quadrate.'), ['Zahl', dz(a, 1), dz(a + 1, 1)], [['Quadrat', L('a'), L('b')]], { a: lk(dz(a * a, 2), [[dz(2 * a, 1), 'quadrat-verdoppelt']]), b: lk(dz((a + 1) ** 2, 2), [[dz(2 * (a + 1), 1), 'quadrat-verdoppelt']]) }, hRM, { nachweis: RG(`${dz(a, 1)}² = {{a}}`, `${dz(a + 1, 1)}² = {{b}}`) }); },
    () => { const n = wahl([13, 17, 19, 23, 29, 31]);
      return knapp(zl(`Im Heft: Bestimme √${n} mit einer Intervallschachtelung auf Zehntel genau.`, dz(gerundet(Math.sqrt(n), 1), 1), [[dz(n * 5, 1), 'wurzel-halbiert']], hRM, { nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const n = wahl([11, 14, 21, 22, 26, 33]);
      return knapp(zl(Z(`√${n} = ${ziffern(n, 4)}…`, 'Runde auf Zehntel.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(Math.floor(Math.sqrt(n) * 10), 1), 'runden-abschneiden'], [ziffern(n, 2), 'falsch-gerundet']], hRM, { nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const n = nichtQuadrat(300, 800);
      return knapp(zl(Z(`Eine quadratische Burgmauer umschließt ${n} m².`, 'Bestimme die Seitenlänge auf Zehntel genau.'), dz(gerundet(Math.sqrt(n), 1), 1), [[dz(n * 5, 1), 'wurzel-halbiert'], [dz(n * 10 / 4, 1), 'umfang-flaeche-verwechselt']], hRM, { einheit: 'm', nachweis: RU(`√${n}`, 1) }), '0,1'); },
    () => { const n = wahl([30, 40, 50, 60, 70]), r = gerundet(Math.sqrt(n), 1);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`√${n} ≈ ${dz(r, 1)}`, true], [`${dz(r - 1, 1)}² < ${n}`, true], [`√${n} ≈ ${n / 2}`, false, 'wurzel-halbiert'], [`${dz(Math.floor(Math.sqrt(n) * 10) + 1, 1)}² < ${n}`, false, 'wurzel-zwischen-falsch']]), hRM, { kompetenz: ['argumentieren'] }); },
  ]);
  const hRE = H('E', 'Grenze die Wurzel Stelle für Stelle ein: erst Ganze, dann Zehntel, dann Hundertstel. Für die Rundung brauchst du auch die nächste Stelle.');
  S(N2, 'E', [
    () => { const n = wahl([7, 11, 13, 17, 19, 23]);
      return knapp(zl(`Bestimme √${n} auf Hundertstel genau.`, dz(gerundet(Math.sqrt(n), 2), 2), [[dz(gerundet(Math.sqrt(n), 1), 1), 'falsch-gerundet'], [dz(n * 5, 1), 'wurzel-halbiert']], hRE, { nachweis: RU(`√${n}`, 2) }), '0,01'); },
    () => { const [z, st] = wahl([[5, 1], [3, 1], [7, 1], [2, 1]]);
      return knapp(zl(`Bestimme √${dz(z, st)} auf Hundertstel genau.`, dz(gerundet(Math.sqrt(z / 10), 2), 2), [[dz(gerundet(Math.sqrt(z), 2), 3), 'wurzel-komma'], [dz(z * 5, 2), 'wurzel-halbiert']], hRE, { nachweis: RU(`√${dz(z, st)}`, 2) }), '0,01'); },
    () => { const n = wahl([20, 30, 40, 60, 70]);
      return knapp(zl(`Im Heft: Bestimme √${n} mit einer Intervallschachtelung auf Hundertstel genau.`, dz(gerundet(Math.sqrt(n), 2), 2), [[dz(gerundet(Math.sqrt(n), 1), 1), 'falsch-gerundet']], hRE, { nachweis: RU(`√${n}`, 2) }), '0,01'); },
    () => { const n = wahl([10, 12, 15]), r = gerundet(Math.sqrt(n), 2), kd = kind();
      return aussagen(Z(`${kd} sagt: √${n} ≈ ${dz(r, 2)}.`, 'Kreuze alle richtigen Aussagen an.'), mische([[`√${n} ≈ ${dz(r, 2)}`, true], [`${dz(r, 2)}² = ${dz(r * r, 4)}`, true], [`${dz(r, 2)}² = ${n}`, false, 'rational-verwechselt'], [`√${n} = ${dz(r, 2)}`, false, 'rational-verwechselt']]), hRE, { kompetenz: ['argumentieren'] }); },
    () => { const [z, st] = wahl([[15, 1], [12, 1], [18, 1], [25, 1]]);
      return knapp(zl(Z(`Ein quadratisches Fenster hat ${dz(z, st)} m² Fläche.`, 'Bestimme die Seitenlänge auf Zentimeter genau.'), dz(gerundet(Math.sqrt(z / 10), 2), 2), [[dz(gerundet(Math.sqrt(z / 10), 1), 1), 'falsch-gerundet'], [dz(z * 5, 2), 'wurzel-halbiert']], hRE, { einheit: 'm', nachweis: RU(`√${dz(z, st)}`, 2) }), '0,01'); },
    () => { const n = wahl([3, 5, 7, 11]), a = Math.floor(Math.sqrt(n) * 100);
      return luecken(`Ergänze die Hundertstel: √${n} liegt zwischen {{a}} und {{b}}.`, { a: lk(dz(a, 2), [[dz(Math.floor(a / 10), 1), 'wurzel-zwischen-falsch']]), b: lk(dz(a + 1, 2), [[dz(Math.floor(a / 10) + 1, 1), 'wurzel-zwischen-falsch']]) }, hRE, { nachweis: [{ art: 'zwischen', term: `√${n}`, stellen: 2 }] }); },
  ]);

  // ================= H1: Heron-Verfahren =================
  const heronZeilen = (a, l, b, schritte, stellen) => { const z = [[l, b]]; for (let i = 0; i < schritte; i++) { const [x, y] = z[z.length - 1], nl = Math.round(((x + y) / 2) * 10 ** stellen + 1e-9) / 10 ** stellen; z.push([nl, Math.round((a / nl) * 10 ** stellen + 1e-9) / 10 ** stellen]); } return z; };
  const d = (x) => dz(Math.round(x * 100), 2);
  const hHF = H('F', 'Beim Heron-Verfahren wird aus einem Rechteck Schritt für Schritt fast ein Quadrat. Die neue Länge ist die Mitte von Länge und Breite.',
    ['Länge 10, Breite 4: Die Mitte ist (10 + 4) : 2 = 7.', 'Länge 12, Breite 2: Die Mitte ist (12 + 2) : 2 = 7.'], 'Zähle Länge und Breite zusammen. Teile das Ergebnis durch 2.');
  S(H1, 'F', [
    () => { const [l, b] = wahl([[8, 2], [16, 4], [18, 2], [9, 1]]), a = l * b;
      return luecken(Z(`Das Rechteck hat ${a} Kästchen.`, `Es ist ${l} lang und ${b} breit.`, `Ergänze die neue Länge: (${l} + ${b}) : 2 = {{a}}`), { a: lk((l + b) / 2, [[l + b, 'heron-mittelwert-vergessen']]) }, hHF, { bild: B.rechtecke({ b: l, h: b, raster: a <= 40, oben: String(l), links: String(b) }), nachweis: RG(`(${l} + ${b}) : 2 = {{a}}`) }); },
    () => { const [l, b] = wahl([[8, 2], [12, 3], [16, 4], [10, 4]]), a = l * b;
      return luecken(Z(`Das Rechteck hat ${a} Kästchen.`, `Es ist ${l} lang.`, `Ergänze die Breite: ${a} : ${l} = {{a}}`), { a: lk(b, [[a - l, 'sub-addiert']]) }, hHF, { bild: B.rechtecke({ b: l, h: b, raster: true, oben: String(l), links: '?' }), nachweis: RG(`${a} : ${l} = {{a}}`) }); },
    () => { const n = wahl([4, 6, 3]), a = n * n, l = a === 16 ? 8 : a === 36 ? 9 : 9, b = a / l;
      return wahl1(Z(`Die Rechtecke haben alle ${a} Kästchen.`, 'Eines davon ist ein Quadrat.', `Kreuze die Seitenlänge des Quadrats an.`), n, [[a / 2, 'wurzel-halbiert'], [a, null]], hHF, { bild: B.rechtecke({ b: l, h: b, raster: true, name: 'A' }, { b: n, h: n, raster: true, name: 'B' }), nachweis: WERT(`√${a}`) }); },
    () => { const [l, b] = wahl([[16, 1], [12, 3], [18, 2], [25, 4]]), a = l * b;
      return luecken(Z(`Ein Rechteck hat ${a} Kästchen.`, `Es ist ${b} breit.`, `Ergänze die Länge: ${a} : ${b} = {{a}}`), { a: lk(l, [[a - b, 'sub-addiert']]) }, hHF, { bild: B.rechtecke({ b: Math.min(l, 25), h: b, raster: a <= 40, oben: '?', links: String(b) }), nachweis: RG(`${a} : ${b} = {{a}}`) }); },
    () => { const [l, b] = wahl([[16, 4], [20, 4], [12, 6], [14, 2]]);
      return luecken(Z(`Ein Beet ist ${l} m lang und ${b} m breit.`, 'Es soll fast quadratisch werden.', `Ergänze die neue Länge: (${l} + ${b}) : 2 = {{a}}`), { a: lk((l + b) / 2, [[l + b, 'heron-mittelwert-vergessen']]) }, hHF, { bild: B.rechtecke({ b: l / 2, h: b / 2, oben: `${l} m`, links: `${b} m` }), nachweis: RG(`(${l} + ${b}) : 2 = {{a}}`) }); },
    () => { const [x, y] = wahl([[10, 4], [12, 6], [14, 4], [20, 2]]);
      return luecken(`Ergänze die Mitte von ${x} und ${y}: (${x} + ${y}) : 2 = {{a}}`, { a: lk((x + y) / 2, [[x + y, 'heron-mittelwert-vergessen']]) }, hHF, { bild: B.rechtecke({ b: x, h: y, raster: x * y <= 40, oben: String(x), links: String(y) }), nachweis: RG(`(${x} + ${y}) : 2 = {{a}}`) }); },
  ]);
  const hHG = H('G', 'Heron-Verfahren: Die neue Länge ist der Mittelwert aus Länge und Breite. Die neue Breite ist der Flächeninhalt geteilt durch die neue Länge.',
    ['Fläche 20, Länge 10, Breite 2: neue Länge (10 + 2) : 2 = 6.', 'Fläche 20, neue Länge 4: neue Breite 20 : 4 = 5.'], 'Rechne zuerst die neue Länge aus. Teile dann den Flächeninhalt durch diese Länge.');
  S(H1, 'G', [
    () => { const [l, b] = wahl([[5, 1.8], [4, 2.5], [6, 1.5], [5, 3.2]]);
      return luecken(`Berechne den Mittelwert: (${d(l)} + ${d(b)}) : 2 = {{a}}`, { a: lk(d((l + b) / 2), [[d(l + b), 'heron-mittelwert-vergessen']]) }, hHG, { bild: B.rechtecke({ b: l * 2, h: b * 2, oben: d(l), links: d(b) }), nachweis: RG(`(${d(l)} + ${d(b)}) : 2 = {{a}}`) }); },
    () => { const [a, l] = wahl([[9, 5], [10, 4], [12, 5], [6, 4], [8, 5]]);
      return luecken(`Berechne die neue Breite: ${a} : ${l} = {{a}}`, { a: lk(d(a / l), [[d(a - l), 'sub-addiert']]) }, hHG, { bild: B.rechtecke({ b: l * 2, h: Math.max(1, Math.round(a / l * 2)), oben: String(l), links: '?', innen: `A = ${a}` }), nachweis: RG(`${a} : ${l} = {{a}}`) }); },
    () => { const a = 9, z = heronZeilen(a, 9, 1, 2, 2);
      return tabelle(Z(`Bestimme √${a} mit dem Heron-Verfahren.`, 'Ergänze die Tabelle.'), ['Schritt', 'Länge', 'Breite'], [['0', '9', '1'], ['1', L('l1'), L('b1')], ['2', L('l2'), '–']], { l1: lk(d(z[1][0]), [[d(10), 'heron-mittelwert-vergessen']]), b1: lk(d(z[1][1])), l2: lk(d(z[2][0])) }, hHG, { bild: B.rechtecke({ b: 9, h: 1, raster: true, name: 'Start' }, { b: 5, h: 2, name: 'Schritt 1' }), nachweis: HERON(a, 2) }); },
    () => { const [x, y] = wahl([[6, 2], [8, 3], [10, 3], [7, 4]]);
      return wahl1(Z(`Ein Rechteck ist ${x} lang und ${y} breit.`, 'Kreuze die neue Länge im Heron-Verfahren an.'), d((x + y) / 2), [[String(x + y), 'heron-mittelwert-vergessen'], [String(x * y), null]], hHG, { nachweis: WERT(`(${x} + ${y}) : 2`) }); },
    () => { const [l, b] = wahl([[5, 4], [6, 5], [8, 5], [10, 6]]);
      return zl(Z(`Ein Beet soll quadratisch werden und ${l * b} m² haben.`, `Lina beginnt mit einem Rechteck: ${l} m lang, ${b} m breit.`, 'Berechne die neue Länge im Heron-Verfahren.'), d((l + b) / 2), [[l + b, 'heron-mittelwert-vergessen']], hHG, { einheit: 'm', bild: B.rechtecke({ b: l, h: b, oben: `${l} m`, links: `${b} m` }), nachweis: WERT(`(${l} + ${b}) : 2`) }); },
    () => { const [l, b] = wahl([[8, 2], [12, 4], [18, 2]]), k = kind();
      return urteil(Z(`Ein Rechteck ist ${l} lang und ${b} breit.`, `${k} rechnet die neue Länge: ${l} + ${b} = ${l + b}.`, 'Beurteile die Rechnung.'), `(${l} + ${b}) : 2`, l + b, (l + b) / 2, false, 'heron-mittelwert-vergessen', [[l * b, null]], hHG); },
  ]);
  const hHM = H('M', 'Startwert: Länge a und Breite 1 oder ein passendes Rechteck mit dem Flächeninhalt a. Dann wiederholst du: neue Länge = Mittelwert, neue Breite = a : neue Länge.',
    'Lege eine Tabelle an mit den Spalten Länge und Breite. Runde jeden Wert auf die verlangte Stelle, bevor du weiterrechnest.');
  S(H1, 'M', [
    () => { const a = 10, z = heronZeilen(a, 5, 2, 2, 2);
      return tabelle(Z(`Bestimme √${a} mit dem Heron-Verfahren.`, 'Runde jeden Wert auf zwei Stellen nach dem Komma.'), ['Schritt', 'Länge', 'Breite'], [['0', '5', '2'], ['1', L('l1'), L('b1')], ['2', L('l2'), L('b2')]], { l1: lk(d(z[1][0]), [[d(7), 'heron-mittelwert-vergessen']]), b1: lk(d(z[1][1])), l2: lk(d(z[2][0])), b2: lk(d(z[2][1])) }, hHM, { nachweis: HERON(a, 2) }); },
    () => { const [a, l, b] = wahl([[7, 7, 1], [11, 11, 1], [6, 3, 2]]), z = heronZeilen(a, l, b, 2, 2);
      return knapp(zl(Z(`Im Heft: Führe das Heron-Verfahren für √${a} durch.`, `Beginne mit Länge ${l} und Breite ${b}.`, 'Runde jeden Wert auf zwei Stellen nach dem Komma.', 'Gib die Länge nach zwei Schritten an.'), d(z[2][0]), [[d(z[1][0]), 'sach-schritt-vergessen']], hHM, { nachweis: [{ art: 'heron', a, start: [l, b], schritte: 2, stellen: 2 }] }), '0,01'); },
    () => { const [a, l, b] = wahl([[12, 4, 3], [14, 7, 2], [15, 5, 3], [18, 6, 3]]), z = heronZeilen(a, l, b, 2, 2);
      return knapp(zl(Z(`Im Heft: Bestimme √${a} mit dem Heron-Verfahren.`, `Beginne mit Länge ${l} und Breite ${b}.`, 'Runde jeden Wert auf zwei Stellen nach dem Komma.', 'Gib die Länge nach zwei Schritten an.'), d(z[2][0]), [[d(z[1][0]), 'sach-schritt-vergessen']], hHM, { nachweis: [{ art: 'heron', a, start: [l, b], schritte: 2, stellen: 2 }] }), '0,01'); },
    () => { const [x, y] = wahl([[6, 3.5], [5, 2.4], [4, 3.25], [7, 4.6]]);
      return luecken(`Ergänze die neue Länge: (${d(x)} + ${d(y)}) : 2 = {{a}}`, { a: lk(d((x + y) / 2), [[d(x + y), 'heron-mittelwert-vergessen']]) }, hHM, { nachweis: RG(`(${d(x)} + ${d(y)}) : 2 = {{a}}`) }); },
    () => { const [l, b] = wahl([[6, 5], [8, 6], [9, 7], [10, 7]]);
      return zl(Z(`Ein quadratischer Platz soll ${l * b} m² groß werden.`, `Beginne mit einem Rechteck: ${l} m lang, ${b} m breit.`, 'Berechne die Länge nach einem Schritt im Heron-Verfahren.'), d((l + b) / 2), [[l + b, 'heron-mittelwert-vergessen']], hHM, { einheit: 'm', nachweis: WERT(`(${l} + ${b}) : 2`) }); },
    () => aussagen(Z('Ole bestimmt √10 mit dem Heron-Verfahren.', 'Er beginnt mit Länge 5 und Breite 2.', 'Kreuze alle richtigen Aussagen an.'), mische([['(5 + 2) : 2 = 3,5', true], ['3,5² > 10', true], ['10 : 3,5 > 3', false, 'heron-mittelwert-vergessen'], ['√10 < 3,5', true]]), hHM, { kompetenz: ['argumentieren'] }),
  ]);
  const hHE = H('E', 'Im Heron-Verfahren liegt √a immer zwischen Länge und Breite. Jeder Schritt bringt beide Werte näher an √a.');
  S(H1, 'E', [
    () => { const a = 3, z = heronZeilen(a, 3, 1, 3, 2);
      return tabelle(Z(`Bestimme √${a} mit dem Heron-Verfahren.`, 'Runde jeden Wert auf zwei Stellen nach dem Komma.'), ['Schritt', 'Länge', 'Breite'], [['0', '3', '1'], ['1', L('l1'), L('b1')], ['2', L('l2'), L('b2')], ['3', L('l3'), '–']], { l1: lk(d(z[1][0]), [[d(4), 'heron-mittelwert-vergessen']]), b1: lk(d(z[1][1])), l2: lk(d(z[2][0])), b2: lk(d(z[2][1])), l3: lk(d(z[3][0])) }, hHE, { nachweis: HERON(a, 2) }); },
    () => { const [a, l, b] = wahl([[50, 10, 5], [60, 10, 6], [40, 8, 5]]), z = heronZeilen(a, l, b, 2, 2);
      return knapp(zl(Z(`Im Heft: Bestimme √${a} mit dem Heron-Verfahren.`, `Beginne mit Länge ${l} und Breite ${b}.`, 'Runde jeden Wert auf zwei Stellen nach dem Komma.', 'Gib die Länge nach zwei Schritten an.'), d(z[2][0]), [[d(z[1][0]), 'sach-schritt-vergessen']], hHE, { nachweis: [{ art: 'heron', a, start: [l, b], schritte: 2, stellen: 2 }] }), '0,01'); },
    () => { const z = heronZeilen(0.5, 1, 0.5, 2, 2);
      return knapp(zl(Z('Im Heft: Bestimme √0,5 mit dem Heron-Verfahren.', 'Beginne mit Länge 1 und Breite 0,5.', 'Runde jeden Wert auf zwei Stellen nach dem Komma.', 'Gib die Länge nach zwei Schritten an.'), d(z[2][0]), [[d(z[1][0]), 'sach-schritt-vergessen']], hHE, { nachweis: [{ art: 'heron', a: '0,5', start: ['1', '0,5'], schritte: 2, stellen: 2 }] }), '0,01'); },
    () => aussagen(Z('Paul bestimmt √2 und rechnet Quadrate aus.', 'Kreuze alle richtigen Aussagen an.'), mische([['1,5² > 2', true], ['1,4² > 2', false, 'wurzel-zwischen-falsch'], ['1,42² > 2', true], ['1,41² > 2', false, 'wurzel-zwischen-falsch'], ['1,41 < √2 < 1,42', true]]), hHE, { kompetenz: ['argumentieren'] }),
    () => { const [a, l, b] = wahl([[40, 8, 5], [30, 6, 5], [20, 5, 4]]), z = heronZeilen(a, l, b, 2, 2);
      return knapp(zl(Z(`Ein quadratischer Burgturm hat ${a} m² Grundfläche.`, `Bestimme die Seite mit dem Heron-Verfahren. Beginne mit ${l} m und ${b} m.`, 'Runde jeden Wert auf zwei Stellen und gib die Länge nach zwei Schritten an.'), d(z[2][0]), [[d(z[1][0]), 'sach-schritt-vergessen']], hHE, { einheit: 'm', nachweis: [{ art: 'heron', a, start: [l, b], schritte: 2, stellen: 2 }] }), '0,01'); },
    () => { const [x, y] = wahl([[4, 2.5], [6, 1.5], [5, 3.6]]), k = kind();
      return urteil(Z(`${k} rechnet die neue Länge: ${d(x)} + ${d(y)} = ${d(x + y)}.`, 'Beurteile die Rechnung.'), `(${d(x)} + ${d(y)}) : 2`, d(x + y), d((x + y) / 2), false, 'heron-mittelwert-vergessen', [[d(x * y), null]], hHE); },
  ]);

  // ================= R1: rational und irrational =================
  const hQF = H('F', 'Viele Zahlen kannst du als Bruch schreiben. Abbrechende Dezimalzahlen wie 0,5 und periodische wie 0,3̅ gehören dazu.',
    ['0,5 = 1⁄2, denn 1 : 2 = 0,5.', '0,25 = 1⁄4, denn 1 : 4 = 0,25.'], 'Schau ins Bild. Zähle die gefärbten Teile und alle Teile.');
  S(R1, 'F', [
    () => luecken('Schreibe als Bruch: 0,5 = {{z}}⁄2', { z: lk(1, [[5, 'bruch-als-komma']]) }, hQF, { bild: B.bruch({ form: 'kreis', teile: 2, gefaerbt: [0] }), nachweis: RG('0,5 = {{z}}⁄2') }),
    () => { const [z, n, d0] = wahl([[1, 4, '0,25'], [3, 4, '0,75'], [1, 5, '0,2'], [2, 5, '0,4']]);
      return luecken(`Schreibe als Bruch: ${d0} = ${z}⁄{{n}}`, { n: lk(n, [[Number(d0.replace('0,', '')), 'bruch-als-komma']]) }, hQF, { bild: B.bruch({ form: 'rechteck', reihen: 1, spalten: n, gefaerbt: Array.from({ length: z }, (_, i) => i) }), nachweis: RG(`${d0} = ${z}⁄{{n}}`) }); },
    () => { const z = zz(1, 8);
      return wahl1('Kreuze die periodische Zahl an.', `0,${z}̅`, [[`0,${z}`, 'periode-abgebrochen'], [`0,${z}${z}`, 'periode-abgebrochen']], hQF, { bild: B.kommaTafel(['E', 'z', 'h', 't'], [0, z, z, z]), nachweis: [{ art: 'periodisch' }] }); },
    () => { const z = zz(1, 8);
      return wahl1('Kreuze die abbrechende Zahl an.', `0,${z}${z}`, [[`0,${z}̅`, 'periode-abgebrochen'], [`0,${z}${z}̅`, 'periode-abgebrochen']], hQF, { bild: B.kommaTafel(['E', 'z', 'h'], [0, z, z]), nachweis: [{ art: 'abbrechend' }] }); },
    () => { const n = zz(3, 8);
      return luecken(Z(`Ein quadratisches Beet hat ${n * n} m² Fläche.`, `Ergänze: √${n * n} = {{a}}`, 'Die Seite ist eine natürliche Zahl.'), { a: lk(n, [[n * n / 2, 'wurzel-halbiert']]) }, hQF, { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: RG(`√${n * n} = {{a}}`) }); },
    () => zuordnen('Ordne jeder Dezimalzahl den Bruch zu.', mische([['0,5', '1⁄2'], ['0,25', '1⁄4'], ['0,75', '3⁄4'], ['0,2', '1⁄5']]).slice(0, 3), hQF, { bild: B.bruch({ form: 'rechteck', reihen: 1, spalten: 4, gefaerbt: [0, 1, 2] }), nachweis: PAARE }),
  ]);
  const hQG = H('G', 'Rational heißt: als Bruch schreibbar. Die Wurzel aus einer Quadratzahl ist rational, die Wurzel aus einer anderen natürlichen Zahl ist irrational.',
    ['√49 = 7 ist rational.', '√7 ist irrational. Die Dezimalzahl hört nie auf und wiederholt sich nie.'], 'Prüfe zuerst: Steht unter der Wurzel eine Quadratzahl? Dann ist die Wurzel eine natürliche Zahl.');
  S(R1, 'G', [
    () => { const q = zz(2, 9), [a, b] = mische([2, 3, 5, 6, 7]).slice(0, 2);
      return wahl1('Kreuze die irrationale Zahl an.', `√${a}`, [[`√${q * q}`, 'rational-verwechselt'], [`0,${b}`, 'rational-verwechselt']], hQG, { bild: B.quadrattafel(1, 10), nachweis: RATIONAL('irrational') }); },
    () => { const q = zz(4, 12), [a, b] = mische([2, 3, 5, 6, 7, 10, 11]).slice(0, 2);
      return wahl1('Kreuze die rationale Zahl an.', `√${q * q}`, [[`√${a}`, 'rational-verwechselt'], [`√${b}`, 'rational-verwechselt']], hQG, { bild: B.quadrattafel(1, 12), nachweis: RATIONAL('rational') }); },
    () => { const q = zz(3, 9), a = wahl([8, 12, 18, 20]);
      return aussagen('Kreuze alle richtigen Aussagen an.', [[`√${q * q} ist rational.`, true], [`√${a} ist rational.`, false, 'rational-verwechselt'], [`√${a} ist irrational.`, true]], hQG, { bild: B.quadrattafel(1, 10) }); },
    () => { const [z, n, d0] = wahl([[3, 4, '0,75'], [1, 8, '0,125'], [3, 5, '0,6'], [7, 10, '0,7']]);
      return luecken(`Schreibe als Bruch: ${d0} = {{z}}⁄${n}`, { z: lk(z, [[Number(d0.replace('0,', '')), 'bruch-als-komma']]) }, hQG, { nachweis: RG(`${d0} = {{z}}⁄${n}`) }); },
    () => { const n = wahl([2, 3, 5]);
      return aussagen(Z(`Ein quadratisches Beet hat ${n} m² Fläche.`, `Die Seite ist √${n} m lang.`, 'Kreuze alle richtigen Aussagen an.'), [[`√${n} ist irrational.`, true], [`√${n} = ${dz(gerundet(Math.sqrt(n), 1), 1)}`, false, 'rational-verwechselt'], [`√${n} ist rational.`, false, 'rational-verwechselt']], hQG, { bild: B.rechtecke({ b: 5, h: 5, oben: '?', innen: `${n} m²` }) }); },
    () => { const z = zz(1, 8), k = kind();
      return aussagen(Z(`${k} sagt: 0,${z}̅ ist irrational, denn die Zahl hört nie auf.`, 'Kreuze die richtige Aussage an.'), [[`0,${z}̅ ist rational.`, true], [`0,${z}̅ ist irrational.`, false, 'rational-verwechselt'], [`0,${z}̅ ist eine natürliche Zahl.`, false, 'zahlbereich-falsch']], hQG, { kompetenz: ['argumentieren'] }); },
  ]);
  const hQM = H('M', 'Rational sind alle Zahlen, die du als Bruch schreiben kannst, auch abbrechende und periodische Dezimalzahlen. Irrational sind zum Beispiel √2, √0,4 und π.',
    'Vereinfache die Zahl zuerst so weit wie möglich. Prüfe dann, ob ein Bruch herauskommt.');
  S(R1, 'M', [
    () => { const q = zz(4, 9), z = zz(1, 8);
      return auswahl('Kreuze alle rationalen Zahlen an.', mische([opt(`√${q * q}`, true), opt('√0,09', true), opt('√0,9', false, 'rational-verwechselt'), opt(`0,${z}̅`, true)]), hQM, { mehrfach: true, nachweis: RATIONAL('rational') }); },
    () => { const [z, n] = wahl([[2, 5], [3, 10], [4, 5], [1, 5], [3, 5]]), x = dz(Math.round((z / n) ** 2 * 100), 2);
      return luecken(`Schreibe √${x} als vollständig gekürzten Bruch: {{z}}⁄{{n}}`, { z: lk(z, [[Math.round((z / n) ** 2 * 100), 'wurzel-komma']]), n: lk(n, [[100, 'wurzel-bruch-halb']]) }, hQM, { nachweis: RG(`√${x} = {{z}}⁄{{n}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['√2 · √2 ist rational.', true], ['√2 + √2 ist rational.', false, 'rational-verwechselt'], ['√(8 · 2) ist rational.', true], ['√3 ist rational.', false, 'rational-verwechselt']]), hQM),
    () => wahl1('Kreuze die irrationale Zahl an.', 'π', [['3,14', 'rational-verwechselt'], ['22⁄7', 'rational-verwechselt'], ['0,3̅', 'rational-verwechselt']], hQM, { nachweis: RATIONAL('irrational') }),
    () => { const n = wahl([50, 20, 30]), k = Math.floor(Math.sqrt(n));
      return aussagen(Z(`Ein Quadrat hat ${n} cm² Fläche.`, 'Kreuze alle Aussagen an, die für die Seitenlänge stimmen.'), mische([[`√${n} ist irrational.`, true], [`√${n} = ${dz(gerundet(Math.sqrt(n), 2), 2)}`, false, 'rational-verwechselt'], [`√${n} liegt zwischen ${k} und ${k + 1}.`, true]]), hQM); },
    () => auswahl('Kreuze alle Zahlen an, die zwischen 1 und 2 liegen und irrational sind.', mische([opt('√2', true), opt('√3', true), opt('1,5', false, 'rational-verwechselt'), opt('√4', false, 'rational-verwechselt'), opt('√5', false, 'wurzel-zwischen-falsch')]), hQM, { mehrfach: true, nachweis: RATIONAL('irrational', [1, 2]) }),
  ]);
  const hQE = H('E', 'Eine periodische Zahl schreibst du als Bruch: Die Periode steht im Zähler, im Nenner so viele Neunen, wie die Periode Ziffern hat. Rationale und irrationale Zahlen bilden zusammen die reellen Zahlen ℝ.');
  S(R1, 'E', [
    () => { const z = zz(1, 8), g = (a, b) => (b ? g(b, a % b) : a), t = g(z, 9);
      return luecken(`Schreibe 0,${z}̅ als vollständig gekürzten Bruch: {{z}}⁄{{n}}`, { z: lk(z / t, [[z, 'periode-abgebrochen']]), n: lk(9 / t, [[10, 'periode-abgebrochen']]) }, hQE, { nachweis: PERIODEBRUCH(`0,${z}̅`) }); },
    () => { const p = wahl([12, 27, 45, 18, 36, 54]), g = (a, b) => (b ? g(b, a % b) : a), t = g(p, 99), s = String(p);
      return luecken(`Schreibe 0,${s[0]}̅${s[1]}̅ als vollständig gekürzten Bruch: {{z}}⁄{{n}}`, { z: lk(p / t, [[p, 'kuerzen-nicht-vollstaendig']]), n: lk(99 / t, [[100, 'periode-abgebrochen'], [99, 'kuerzen-nicht-vollstaendig']]) }, hQE, { nachweis: PERIODEBRUCH(`0,${s[0]}̅${s[1]}̅`) }); },
    () => auswahl('Kreuze alle irrationalen Zahlen an.', mische([opt('√12', true), opt('√(9⁄4)', false, 'rational-verwechselt'), opt('0,1̅', false, 'rational-verwechselt'), opt('π', true), opt('√0,4', true)]), hQE, { mehrfach: true, nachweis: RATIONAL('irrational') }),
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['√2 · √8 ist rational.', true], ['√3 + √3 ist rational.', false, 'rational-verwechselt'], ['(√5)² ist rational.', true], ['√0,4 ist rational.', false, 'rational-verwechselt'], ['√0,04 ist rational.', true]]), hQE, { kompetenz: ['argumentieren'] }),
    () => aussagen(Z('Ein quadratisches Stoffstück hat 2 dm² Fläche.', 'Lena sagt: Die Seite ist genau 1,41 dm lang.', 'Kreuze alle richtigen Aussagen an.'), mische([['1,41² = 2', false, 'rational-verwechselt'], ['1,41² < 2', true], ['√2 ist irrational.', true], ['√2 = 1,41', false, 'rational-verwechselt']]), hQE, { kompetenz: ['argumentieren'] }),
    () => aussagen(Z('Mia sagt: π ist dasselbe wie 22⁄7.', 'Kreuze alle richtigen Aussagen an.'), mische([['π ist irrational.', true], ['22⁄7 ist rational.', true], ['π ist rational.', false, 'rational-verwechselt'], ['22⁄7 ist irrational.', false, 'rational-verwechselt']]), hQE, { kompetenz: ['argumentieren'] }),
  ]);
}
