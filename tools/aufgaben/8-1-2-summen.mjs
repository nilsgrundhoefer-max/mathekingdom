// Aufgaben zu 8.1.2 „Summen multiplizieren“ (Lernziele S1, S2) nach ADR 0068. Im Buch mit Sternchen: Pflicht ab M.
// S1: jedes Glied mit jedem Glied multiplizieren (vier Teilprodukte). S2: multiplizieren und gleichartige Glieder zusammenfassen.
// F arbeitet am Rechteck aus vier Feldern. Das Wort Teilprodukt gibt es ab G, die Vorzeichenregel ab M.
// Typische Fehler: Nur „erstes mal erstes“ und „letztes mal letztes“ (x² + 6); Minus mal Minus bleibt Minus.

import { zahl } from '../werkzeug.mjs';
import { S, H, Z, zz, kind, luecken, term, lk, t, gw, fehlersuche, FREI, LUECKEN, TF, AUS, X, XY, AB, rechnung, p2 } from './8-1-terme.mjs';

const S1 = '8.1.2-S1', S2 = '8.1.2-S2';
const ABC = ['a', 'b', 'c'], TV = 'summen-teilprodukt-vergessen';
const zwei = () => { const a = zz(2, 7); let b = zz(2, 8); if (b === a) b += 1; return [a, b]; };

export function summen8() {
  // ================= S1: jedes Glied mit jedem Glied =================
  const hF = H('F', 'Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer malgenommen. Das Rechteck hat dafür vier Felder.', ['(x + 1) · (x + 4) = x² + 4x + x + 4. Jedes Feld ist Höhe mal Breite.', '(x + 10) · (x + 2) = x² + 2x + 10x + 20. Jedes Feld ist Höhe mal Breite.'], 'Schau ins Bild: Rechne für jedes der vier Felder Höhe mal Breite. Schreibe die vier Ergebnisse als Summe.');
  S(S1, 'F', [
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus.', `(x + ${a}) · (x + ${b}) = x² + ${b}x + ${a}x + {{a}}`), { a: lk(a * b, [[a + b, '1x1-addiert']]) }, hF, { bild: TF(['x', b], ['x', a], [['x²', `${b}x`], [`${a}x`, '?']]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus.', `(x + ${a}) · (x + ${b}) = x² + ${b}x + {{a}}x + {{b}}`), { a: lk(a, [[b, 'angaben-vertauscht']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, hF, { bild: TF(['x', b], ['x', a], [['x²', `${b}x`], ['?', '?']]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (x + ${b})`;
      return gw(Z('Multipliziere aus.', aus), aus, `x² + ${b}x + ${a}x + ${a * b}`, [[`x² + ${a * b}`, TV], [`x² + ${b}x + ${a * b}`, TV]], hF, { bild: TF(['x', b], ['x', a]) }); },
    () => { const [a, b] = zwei();
      return luecken(Z(`Das Rechteck ist x + ${a} hoch und x + ${b} breit.`, 'Ergänze die Flächeninhalte der Felder.', `Feld oben rechts: {{a}}x`, `Feld unten links: {{b}}x`, `Feld unten rechts: {{c}}`), { a: lk(b, [[a, 'angaben-vertauscht']]), b: lk(a, [[b, 'angaben-vertauscht']]), c: lk(a * b, [[a + b, '1x1-addiert']]) }, hF, { bild: TF(['x', b], ['x', a], [['x²', '?'], ['?', '?']]), nachweis: FREI(`Felder: ${b}x, ${a}x und ${a * b}`) }); },
    () => { const a = zz(2, 5), b = zz(2, 6);
      return luecken(Z('Multipliziere aus.', `(2x + ${a}) · (x + ${b}) = {{a}}x² + ${2 * b}x + ${a}x + {{b}}`), { a: lk(2, [[1, 'verteilung-halb'], [3, '1x1-addiert']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, hF, { bild: TF(['x', b], ['2x', a], [['?', `${2 * b}x`], [`${a}x`, '?']]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x + ${a}) · (x + ${b})`, falsch = `x² + ${a * b}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `x² + ${b}x + ${a}x + ${a * b}`, TV, [[`x² + ${a + b}`, '1x1-addiert']], hF, { bild: TF(['x', b], ['x', a]) }); },
  ]);
  const hG = H('G', 'Nimm jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer mal. Bei zwei mal zwei Gliedern entstehen vier Teilprodukte.', ['(x + 2) · (y + 5) = xy + 5x + 2y + 10.', '(a + 10) · (b + 1) = ab + a + 10b + 10.'], 'Zeichne vier Bögen: vom ersten Glied zu beiden Gliedern der zweiten Klammer, dann vom zweiten Glied. Rechne jeden Bogen.');
  S(S1, 'G', [
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus.', `(x + ${a}) · (y + ${b}) = xy + {{a}}x + {{b}}y + {{c}}`), { a: lk(b, [[a, 'angaben-vertauscht']]), b: lk(a, [[b, 'angaben-vertauscht']]), c: lk(a * b, [[a + b, '1x1-addiert']]) }, hG, { bild: TF(['y', b], ['x', a]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), aus = `(a + ${a}) · (b + ${b})`;
      return term(Z('Multipliziere aus.', aus), `ab + ${b}a + ${a}b + ${a * b}`, AB, [[`ab + ${a * b}`, TV], [`ab + ${b}a + ${a * b}`, TV], [`ab + ${a}b + ${a * b}`, TV], [`ab + ${b}a + ${a}b + ${a + b}`, '1x1-addiert']], hG, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus.', 'Achte auf die Rechenzeichen.', `(x + ${a}) · (y − ${b}) = xy − {{a}}x + {{b}}y − {{c}}`), { a: lk(b, [[a, 'angaben-vertauscht']]), b: lk(a, [[b, 'angaben-vertauscht']]), c: lk(a * b, [[a + b, '1x1-addiert']]) }, hG, { nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (y − ${b})`;
      return term(Z('Multipliziere aus.', aus), `xy − ${b}x + ${a}y − ${a * b}`, XY, [[`xy − ${a * b}`, TV], [`xy − ${b}x + ${a}y + ${a * b}`, 'vorzeichen-vergessen'], [`xy + ${b}x + ${a}y + ${a * b}`, 'vorzeichen-vergessen']], hG, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      return term(Z('Das Rechteck besteht aus vier Feldern.', 'Gib den Flächeninhalt des ganzen Rechtecks an.', 'Schreibe den Term ohne Klammer.'), `xy + ${b}x + ${a}y + ${a * b}`, XY, [[`xy + ${a * b}`, TV], [`2x + 2y + ${2 * a + 2 * b}`, 'umfang-flaeche-verwechselt']], H('G', 'Rechne für jedes Feld Höhe mal Breite. Addiere die vier Flächen.', ['Höhe x + 2, Breite y + 5: Die Felder sind xy, 5x, 2y und 10.', 'Höhe a + 10, Breite b + 1: Die Felder sind ab, a, 10b und 10.'], 'Schreibe in jedes Feld seinen Flächeninhalt. Addiere dann alle vier Felder.'), { bild: TF(['y', b], ['x', a]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x + ${a}) · (y + ${b})`, falsch = `xy + ${a * b}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `xy + ${b}x + ${a}y + ${a * b}`, TV, [[`xy + ${b}x + ${a * b}`, TV], [`xy + ${a + b}`, '1x1-addiert']], hG, { bild: TF(['y', b], ['x', a]) }); },
  ]);
  const hM = H('M', 'Multipliziere jedes Glied der ersten Summe mit jedem Glied der zweiten. Bestimme bei jedem Teilprodukt zuerst das Vorzeichen.', null, 'Schreibe die vier Teilprodukte der Reihe nach auf: erstes mal erstes, erstes mal zweites, zweites mal erstes, zweites mal zweites.');
  S(S1, 'M', [
    () => { const p = zz(2, 4), a = zz(2, 6), b = zz(2, 6), aus = `(${p}a + ${a}) · (b − ${b})`;
      return term(`Multipliziere aus: ${aus}`, `${p}ab − ${p * b}a + ${a}b − ${a * b}`, AB, [[`${p}ab − ${a * b}`, TV], [`${p}ab − ${p * b}a + ${a}b + ${a * b}`, 'vorzeichen-vergessen'], [`${p}ab − ${b}a + ${a}b − ${a * b}`, 'verteilung-halb']], hM, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), aus = `(x − ${a}) · (y − ${b})`;
      return term(`Multipliziere aus: ${aus}`, `xy − ${b}x − ${a}y + ${a * b}`, XY, [[`xy − ${b}x − ${a}y − ${a * b}`, 'minus-mal-minus'], [`xy + ${a * b}`, TV], [`xy − ${a * b}`, TV]], hM, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Ergänze die fehlenden Zahlen.', `(x + {{a}}) · (y − {{b}}) = xy − ${b}x + ${a}y − ${a * b}`), { a: lk(a, [[b, 'angaben-vertauscht']]), b: lk(b, [[a, 'angaben-vertauscht']]) }, H('M', 'Das Glied mit x entsteht aus x mal der Zahl in der zweiten Klammer. Das Glied mit y entsteht aus der Zahl in der ersten Klammer mal y.', null, 'Vergleiche die Vorzahlen von x und y auf der rechten Seite. Prüfe mit dem letzten Glied.'), { nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 6), aus = `(a + ${a}) · (b + c + ${c})`;
      return term(`Multipliziere aus: ${aus}`, `ab + ac + ${c}a + ${a}b + ${a}c + ${a * c}`, ABC, [[`ab + ac + ${c}a + ${a * c}`, TV], [`ab + ${a}c + ${a * c}`, TV]], H('M', 'Zwei Glieder mal drei Glieder ergeben sechs Teilprodukte.', null, 'Multipliziere erst a mit allen drei Gliedern der zweiten Klammer. Multipliziere dann die Zahl mit allen drei Gliedern.'), { nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), q = zz(2, 4), a = zz(2, 6), b = zz(2, 6), aus = `(${p}x − ${a}) · (${q}y + ${b})`;
      return term(`Im Heft: Multipliziere aus und schreibe alle vier Teilprodukte einzeln auf: ${aus}. Gib das Ergebnis hier als Term ein.`, `${p * q}xy + ${p * b}x − ${a * q}y − ${a * b}`, XY, [[`${p * q}xy − ${a * b}`, TV], [`${p * q}xy + ${p * b}x − ${a * q}y + ${a * b}`, 'vorzeichen-vergessen'], [`${p * q}xy + ${p * b}x + ${a * q}y + ${a * b}`, 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x − ${a}) · (y − ${b})`, falsch = `xy − ${b}x − ${a}y − ${a * b}`;
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, `xy − ${b}x − ${a}y + ${a * b}`, 'minus-mal-minus', [[`xy + ${b}x + ${a}y + ${a * b}`, 'vorzeichen-vergessen'], [`xy + ${a * b}`, TV]], H('M', 'Vorzeichenregel: Minus mal Minus ergibt Plus.', null, 'Prüfe jedes der vier Teilprodukte einzeln, vor allem das letzte.')); },
  ]);
  const hE = H('E', 'Jedes Glied der einen Summe wird mit jedem Glied der anderen multipliziert. Zähle vorher, wie viele Teilprodukte entstehen müssen.');
  S(S1, 'E', [
    () => { const a = zz(2, 5), q = zz(1, 4), b = zz(1, 4), aus = `(1⁄2x + ${a}) · (${2 * q}y − ${2 * b})`;
      return term(`Multipliziere aus: ${aus}`, t(q, 'xy', -b, 'x', 2 * a * q, 'y', -2 * a * b, ''), XY, [[t(q, 'xy', -2 * a * b, ''), TV], [t(q, 'xy', -b, 'x', 2 * a * q, 'y', 2 * a * b, ''), 'vorzeichen-vergessen']], hE, { nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), q = zz(2, 4), c = zz(2, 6), aus = `(${p}a − ${q}b) · (c + ${c})`;
      return term(`Im Heft: Multipliziere aus und schreibe alle vier Teilprodukte einzeln auf: ${aus}. Gib das Ergebnis hier als Term ein.`, `${p}ac + ${p * c}a − ${q}bc − ${q * c}b`, ABC, [[`${p}ac − ${q * c}b`, TV], [`${p}ac + ${p * c}a − ${q}bc + ${q * c}b`, 'vorzeichen-vergessen']], hE, { nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), aus = `(x² + ${a}) · (y − ${b})`;
      return term(`Multipliziere aus: ${aus}`, `x²y − ${b}x² + ${a}y − ${a * b}`, XY, [[`x²y − ${a * b}`, TV], [`x²y − ${b}x² + ${a}y + ${a * b}`, 'vorzeichen-vergessen'], [`2xy − ${2 * b}x + ${a}y − ${a * b}`, 'quadrat-verdoppelt']], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const m = zz(2, 4), n = zz(3, 5);
      return zahl(`Eine Summe mit ${m} Gliedern wird mit einer Summe mit ${n} Gliedern multipliziert. Bestimme, wie viele Teilprodukte vor dem Zusammenfassen entstehen.`, m * n, [{ wert: m + n, fehlvorstellung: '1x1-addiert' }, { wert: Math.max(m, n), fehlvorstellung: TV }].filter((f, i, l) => f.wert !== m * n && l.findIndex((x) => x.wert === f.wert) === i), hE, { nachweis: [`${m} · ${n} = ${m * n}`] }); },
    () => { const p = zz(2, 4), q = zz(2, 4), a = zz(2, 5), b = zz(2, 6);
      if (p === b || q === a) return null;
      return luecken(Z('Ergänze die fehlenden Zahlen.', `({{a}}x − ${a}) · (${q}y + {{b}}) = ${p * q}xy + ${p * b}x − ${a * q}y − ${a * b}`), { a: lk(p, [[p * q, 'verteilung-halb']]), b: lk(b, [[a * b, 'verteilung-halb'], [p * b, 'verteilung-halb']]) }, H('E', 'Jedes Glied rechts ist ein Teilprodukt. Überlege, aus welchen zwei Gliedern es entstanden ist.'), { nachweis: LUECKEN }); },
    () => { const p = zz(2, 4), a = zz(2, 6), b = zz(2, 6), k = kind(), von = `(${p}x − ${a}) · (y − ${b})`, falsch = `${p}xy − ${p * b}x − ${a}y − ${a * b}`;
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, `${p}xy − ${p * b}x − ${a}y + ${a * b}`, 'minus-mal-minus', [[`${p}xy − ${b}x − ${a}y + ${a * b}`, 'verteilung-halb'], [`${p}xy + ${a * b}`, TV], [`${p}xy + ${p * b}x + ${a}y + ${a * b}`, 'vorzeichen-vergessen']], hE); },
  ]);

  // ================= S2: multiplizieren und zusammenfassen =================
  const h2F = H('F', 'Rechne erst die vier Felder aus. Fasse dann die beiden Felder mit x zusammen.', ['(x + 1) · (x + 4) = x² + 4x + x + 4 = x² + 5x + 4.', '(x + 10) · (x + 2) = x² + 2x + 10x + 20 = x² + 12x + 20.'], 'Schau ins Bild: Zwei Felder haben ein x. Zähle diese beiden zusammen.');
  S(S2, 'F', [
    () => { const [a, b] = zwei();
      return luecken(Z('Fasse zusammen.', `(x + ${a}) · (x + ${b}) = x² + ${b}x + ${a}x + ${a * b} = x² + {{a}}x + ${a * b}`), { a: lk(a + b, [[a * b, '1x1-addiert']]) }, h2F, { bild: TF(['x', b], ['x', a], [['x²', `${b}x`], [`${a}x`, `${a * b}`]]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus und fasse zusammen.', `(x + ${a}) · (x + ${b}) = x² + {{a}}x + {{b}}`), { a: lk(a + b, [[a * b, '1x1-addiert']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, h2F, { bild: TF(['x', b], ['x', a], [['x²', `${b}x`], [`${a}x`, `${a * b}`]]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (x + ${b})`;
      if (a + b === a * b) return null;
      return gw(Z('Multipliziere aus und fasse zusammen.', aus), aus, p2(1, a + b, a * b), [[`x² + ${a * b}`, TV], [p2(1, a + b, a + b), '1x1-addiert']], h2F, { bild: TF(['x', b], ['x', a]) }, { fertig: true }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus und fasse zusammen.', `(x + ${a}) · (x + ${b}) = x² + {{a}}x + {{b}}`), { a: lk(a + b, [[a * b, '1x1-addiert']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, h2F, { bild: TF(['x', b], ['x', a]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Ein Beet ist x Meter lang und x Meter breit.', `Es wird ${a} Meter länger und ${b} Meter breiter.`, 'Ergänze den Term für den neuen Flächeninhalt.', `(x + ${a}) · (x + ${b}) = x² + {{a}}x + {{b}}`), { a: lk(a + b, [[a * b, '1x1-addiert']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, h2F, { bild: TF(['x', b], ['x', a]), nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x + ${a}) · (x + ${b})`, falsch = `x² + ${a * b}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, p2(1, a + b, a * b), TV, [[p2(1, a * b, a + b), '1x1-addiert']], h2F, { bild: TF(['x', b], ['x', a]) }); },
  ]);
  const h2G = H('G', 'Multipliziere jedes Glied mit jedem Glied. Fasse danach gleichartige Glieder zusammen.', ['(x + 2) · (x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.', '(x + 10) · (x − 1) = x² − x + 10x − 10 = x² + 9x − 10.'], 'Schreibe erst alle vier Teilprodukte auf. Unterstreiche dann die beiden Glieder mit x und rechne sie zusammen.');
  S(S2, 'G', [
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (x + ${b})`;
      return term(Z('Multipliziere aus und fasse zusammen.', aus), p2(1, a + b, a * b), X, [[`x² + ${a * b}`, TV], [p2(1, a * b, a + b), '1x1-addiert'], [`x² + ${b}x + ${a * b}`, TV]], h2G, { hoch: 2, bild: TF(['x', b], ['x', a]), nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (x − ${b})`;
      return term(Z('Multipliziere aus und fasse zusammen.', aus), p2(1, a - b, -a * b), X, [[`x² − ${a * b}`, TV], [p2(1, a + b, -a * b), 'vorzeichen-vergessen'], [p2(1, a - b, a * b), 'vorzeichen-vergessen']], h2G, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      return luecken(Z('Multipliziere aus und fasse zusammen.', `(x − ${a}) · (x − ${b}) = x² − {{a}}x + {{b}}`), { a: lk(a + b, [[a * b, '1x1-addiert']]), b: lk(a * b, [[a + b, '1x1-addiert']]) }, h2G, { nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), b = zz(2, 6), aus = `(2x + ${a}) · (x + ${b})`;
      return term(Z('Multipliziere aus und fasse zusammen.', aus), p2(2, 2 * b + a, a * b), X, [[`2x² + ${a * b}`, TV], [p2(2, a + b, a * b), 'verteilung-halb'], [p2(1, 2 * b + a, a * b), 'verteilung-halb']], h2G, { hoch: 2, bild: TF(['x', b], ['2x', a]), nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      return term(Z('Das Rechteck besteht aus vier Feldern.', 'Gib den Flächeninhalt des ganzen Rechtecks an.', 'Schreibe den Term ohne Klammer und fasse zusammen.'), p2(1, a + b, a * b), X, [[`x² + ${a * b}`, TV], [t(4, 'x', 2 * a + 2 * b, ''), 'umfang-flaeche-verwechselt']], H('G', 'Rechne für jedes Feld Höhe mal Breite. Addiere die vier Flächen und fasse zusammen.', ['Höhe x + 2, Breite x + 5: Die Felder sind x², 5x, 2x und 10.', 'Höhe x + 10, Breite x + 1: Die Felder sind x², x, 10x und 10.'], 'Schreibe in jedes Feld seinen Flächeninhalt. Zwei Felder haben ein x: Rechne sie zusammen.'), { hoch: 2, bild: TF(['x', b], ['x', a]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x + ${a}) · (x − ${b})`, falsch = `x² − ${a * b}`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, p2(1, a - b, -a * b), TV, [[p2(1, a + b, -a * b), 'vorzeichen-vergessen'], [p2(1, a - b, a * b), 'vorzeichen-vergessen']], h2G); },
  ]);
  const h2M = H('M', 'Multipliziere jedes Glied mit jedem Glied und achte auf die Vorzeichenregel. Fasse danach gleichartige Glieder zusammen.', null, 'Schreibe erst alle Teilprodukte mit Vorzeichen auf. Unterstreiche gleichartige Glieder und fasse sie zusammen.');
  S(S2, 'M', [
    () => { const p = zz(2, 4), q = zz(2, 3), a = zz(2, 5), b = zz(2, 6), aus = `(${p}x − ${a}) · (${q}x − ${b})`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, p2(p * q, -(p * b + a * q), a * b), X, [[p2(p * q, -(p * b + a * q), -a * b), 'minus-mal-minus'], [`${p * q}x² + ${a * b}`, TV], [p2(p * q, p * b + a * q, a * b), 'vorzeichen-vergessen']], h2M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), q = zz(2, 5), aus = `(${p}x + ${q}y) · (x − y)`;
      if (p === q) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(p, 'x²', q - p, 'xy', -q, 'y²'), XY, [[t(p, 'x²', -q, 'y²'), TV], [t(p, 'x²', q + p, 'xy', -q, 'y²'), 'vorzeichen-vergessen'], [t(p, 'x²', q - p, 'xy', q, 'y²'), 'vorzeichen-vergessen']], h2M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), c = zz(1, 4), aus = `(x + ${a}) · (x + ${b}) − x · (x + ${c})`;
      if (a + b === c) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(a + b - c, 'x', a * b, ''), X, [[t(a + b + c, 'x', a * b, ''), 'minusklammer-halb'], [t(2, 'x²', a + b + c, 'x', a * b, ''), 'vorzeichen-vergessen'], [t(-c, 'x', a * b, ''), TV]], h2M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const h = zz(0, 2) + 0.5, b = 2 * zz(1, 4), ht = String(h).replace('.', ','), aus = `(x + ${ht}) · (x + ${b})`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(1, 'x²', h + b, 'x', h * b, ''), X, [[t(1, 'x²', h * b, ''), TV], [t(1, 'x²', h * b, 'x', h + b, ''), '1x1-addiert']], h2M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const p = zz(2, 4), q = zz(2, 3), a = zz(2, 5), b = zz(2, 6), aus = `(${p}x + ${a}) · (${q}x − ${b})`;
      if (a * q === p * b) return null;
      return term(`Im Heft: Multipliziere aus und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, p2(p * q, a * q - p * b, -a * b), X, [[`${p * q}x² − ${a * b}`, TV], [p2(p * q, a * q + p * b, -a * b), 'vorzeichen-vergessen'], [p2(p * q, a * q - p * b, a * b), 'vorzeichen-vergessen']], h2M, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), k = kind(), von = `(x − ${a}) · (x − ${b})`, falsch = p2(1, -(a + b), -a * b);
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, p2(1, -(a + b), a * b), 'minus-mal-minus', [[`x² + ${a * b}`, TV], [p2(1, a + b, a * b), 'vorzeichen-vergessen']], H('M', 'Vorzeichenregel: Minus mal Minus ergibt Plus.', null, 'Prüfe jedes der vier Teilprodukte einzeln, vor allem das letzte.')); },
  ]);
  const h2E = H('E', 'Schreibe alle Teilprodukte mit Vorzeichen auf, bevor du zusammenfasst. Ein Minus vor einem Produkt gilt für jedes Glied des Ergebnisses.');
  S(S2, 'E', [
    () => { const a = zz(2, 5), b = zz(1, 5), aus = `(1⁄2x + ${a}) · (2x − ${2 * b})`;
      if (2 * a === b) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, p2(1, 2 * a - b, -2 * a * b), X, [[`x² − ${2 * a * b}`, TV], [p2(1, 2 * a + b, -2 * a * b), 'vorzeichen-vergessen'], [p2(1, 2 * a - b, 2 * a * b), 'vorzeichen-vergessen']], h2E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 5), aus = `(x + ${a}) · (x² + ${b}x + ${c})`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, `x³ + ${a + b}x² + ${a * b + c}x + ${a * c}`, X, [[`x³ + ${a * c}`, TV], [`x³ + ${b}x² + ${c}x + ${a * c}`, TV]], H('E', 'Zwei Glieder mal drei Glieder ergeben sechs Teilprodukte. Ordne sie nach x³, x², x und Zahlen.'), { hoch: 3, nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei(), c = zz(2, 5), d = zz(2, 6), aus = `(x + ${a}) · (x − ${b}) − (x − ${c}) · (x + ${d})`, k = a - b - d + c;
      if (k === 0) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(k, 'x', c * d - a * b, ''), X, [[t(a - b + d - c, 'x', -a * b - c * d, ''), 'minusklammer-halb'], [t(k, 'x', -a * b - c * d, ''), 'minusklammer-halb'], [t(2, 'x²', a - b + d - c, 'x', -a * b - c * d, ''), 'vorzeichen-vergessen']], h2E, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const [a, b] = zwei();
      if (a === b) return null;
      return luecken(Z('Ergänze die fehlende Zahl.', `(x + {{a}}) · (x − ${b}) = ${p2(1, a - b, -a * b)}`), { a: lk(a, [[a - b, 'sub-addiert'], [a * b, 'verteilung-halb']].filter(([w]) => w > 0)) }, H('E', 'Das letzte Glied ist das Produkt der beiden Zahlen. Prüfe dein Ergebnis am Glied mit x.'), { nachweis: LUECKEN }); },
    () => { const [a, b] = zwei(), aus = `(x + ${a}) · (x − ${b})`;
      if (a === b) return null;
      return term(`Im Heft: Ein Quadrat hat die Seitenlänge x. Eine Seite wird um ${a} verlängert, die andere um ${b} verkürzt. Stelle den Term für den neuen Flächeninhalt auf und multipliziere aus. Gib das Ergebnis hier als Term ein.`, p2(1, a - b, -a * b), X, [[`x² − ${a * b}`, TV], [p2(1, a + b, a * b), 'vorzeichen-vergessen'], [p2(1, a - b, a * b), 'vorzeichen-vergessen']], h2E, { hoch: 2, nachweis: AUS(aus, true) }); },
    () => { const [a, b] = zwei(), zu = `(x + ${a}) · (x − ${b})`;
      if (a === b) return null;
      return gw(`Kreuze alle Terme an, die zu ${zu} gleichwertig sind.`, zu, [p2(1, a - b, -a * b), `(x − ${b}) · (x + ${a})`, `x · (x − ${b}) + ${a} · (x − ${b})`], [[`x² − ${a * b}`, TV], [p2(1, a + b, -a * b), 'vorzeichen-vergessen'], [p2(1, a - b, a * b), 'vorzeichen-vergessen']], h2E); },
  ]);
}
