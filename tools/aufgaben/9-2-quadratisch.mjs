// Aufgaben zu 9.2.1 „Rein quadratische Gleichungen“ (R1, R2) und 9.2.2 „Gemischt quadratische Gleichungen“ (A1, A2) nach ADR 0079.
// R1: x² = a und ax² + c = 0 mit keiner, einer oder zwei Lösungen. R2: Textaufgaben dazu (Beete, Fliesen, Fallzeit, Bremsweg).
// A1: Ausklammern und der Satz vom Nullprodukt. A2: Binome wie (x + 3)² = 16 und die quadratische Ergänzung.
// F liest an Bildern und Wertetabellen ab, G rechnet mit ganzen Zahlen, M mit Brüchen und Dezimalzahlen, E mit Wurzeln und Parametern.
// Typische Fehler: die zweite Lösung vergessen, Vorzeichen der Lösungen vertauschen, durch x teilen, das Nullprodukt ohne 0 anwenden,
// falsch oder nur auf einer Seite ergänzen.

import { S, H, Z, zz, wahl, mische, kind, Er, B, L, TF, luecken, tabelle, zuordnen, lk, zl, wahl1, FREI, n2t, kn, q2, nf, kx, wt,
  QUAD, RG, WTAB, PAARE, ls, lw, anz, urt, aussagen } from './9-2-gemeinsam.mjs';
import { zerlege } from './9-1-gemeinsam.mjs';

const R1 = '9.2.1-R1', R2 = '9.2.1-R2', A1 = '9.2.2-A1', A2 = '9.2.2-A2';
const QV = 'quad-loesung-vergessen', QZ = 'quad-loesung-vorzeichen', QN = 'quad-negativ-geloest', QX = 'quad-durch-x-geteilt', NP = 'nullprodukt-nicht-null';
const EF = 'quad-ergaenzung-falsch', EE = 'quad-ergaenzung-einseitig', DA = 'diskriminante-anzahl', SN = 'sach-negative-loesung';
const WH = 'wurzel-halbiert', BM = 'binom-mittelglied', VZ = 'vorzeichen-vergessen', SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt';
const QD = 'quadrat-verdoppelt', UF = 'umfang-flaeche-verwechselt', TZ = 'tabelle-falsche-zeile';
const LOESE = 'Löse die Gleichung.';
// m ± k√r als zwei Texte: pm(−2, 3) ist ['−2 + √3', '−2 − √3'], pm(0, 12) ist ['2√3', '−2√3'].
export const pm = (m, rad) => { const [k, r] = zerlege(rad), w = `${k === 1 ? '' : k}√${r}`; return m === 0 ? [w, `−${w}`] : [`${n2t(m)} + ${w}`, `${n2t(m)} − ${w}`]; };
const beleg = (g, lsg, extra = {}) => QUAD(g, lsg, { beleg: true, ...extra });

export function quadratisch9() {
  // ================= R1: x² = a und ax² + c = 0 =================
  const hR1F = H('F', 'Suche die Zahl, die mit sich selbst malgenommen die Zahl rechts ergibt. Auch ihre Gegenzahl ist eine Lösung.',
    ['x² = 9 hat die Lösungen 3 und −3. Prüfe: 3 · 3 = 9 und (−3) · (−3) = 9.', 'x² = 100 hat die Lösungen 10 und −10. Prüfe: 10 · 10 = 100 und (−10) · (−10) = 100.'],
    'Suche die Zahl rechts in der Tafel der Quadratzahlen. Schreibe die Zahl davor und ihre Gegenzahl auf.');
  S(R1, 'F', [
    () => { const n = zz(3, 9);
      return luecken(Z(`Das Quadrat hat ${n * n} Kästchen.`, 'Eine Seite ist x Kästchen lang.', `Es gilt: x · x = ${n * n}`, 'Ergänze die Seitenlänge: x = {{a}}'), { a: lk(n, [[n * n / 2, WH], [n * n, SS]]) }, hR1F,
        { bild: B.rechtecke({ b: n, h: n, raster: true, oben: 'x' }), nachweis: [RG(`{{a}} · {{a}} = ${n * n}`)] }); },
    () => { const n = zz(6, 12), g = `x² = ${n * n}`;
      return ls(Z(LOESE, g), g, [n, -n], [[[n * n / 2, -n * n / 2], WH]], hR1F, { bild: B.quadrattafel(6, 12) }); },
    () => { const n = 2 * zz(2, 5), g = `x² = ${n * n}`;
      return lw(Z('Kreuze die Lösungen der Gleichung an.', g), g, [n, -n], [[[n], QV], [[n * n / 2, -n * n / 2], WH]], hR1F, { bild: B.quadrattafel(1, 10) }); },
    () => { const n = zz(4, 9);
      return luecken(Z(`Prüfe die Lösungen von x² = ${n * n}.`, `Ergänze: ${n} · ${n} = {{a}}`, `Ergänze: (−${n}) · (−${n}) = {{b}}`), { a: lk(n * n, [[2 * n, QD]]), b: lk(n * n, [[-n * n, VZ], [-2 * n, QD]]) }, hR1F,
        { bild: B.quadrattafel(1, 10), nachweis: [RG(`${n} · ${n} = {{a}}`, `(−${n}) · (−${n}) = {{b}}`)] }); },
    () => { const ns = mische([4, 5, 6, 7, 8, 9]).slice(0, 3);
      return zuordnen('Ordne jeder Gleichung ihre Lösungen zu.', ns.map((n) => [`x² = ${n * n}`, `${n} und −${n}`]), hR1F, { bild: B.quadrattafel(1, 10), nachweis: [PAARE('loesungen')] }); },
    () => { const n = zz(5, 12);
      return luecken(Z(`Eine Gleichung hat die Lösungen ${n} und −${n}.`, 'Ergänze die Gleichung: x² = {{a}}'), { a: lk(n * n, [[2 * n, QD], [n, SS]]) }, hR1F,
        { bild: B.quadrattafel(5, 12), nachweis: [RG(`${n} · ${n} = {{a}}`, `(−${n}) · (−${n}) = {{a}}`)] }); },
  ]);
  const hR1G = H('G', 'Bringe x² allein auf eine Seite. Steht rechts eine positive Zahl, gibt es zwei Lösungen. Steht rechts eine negative Zahl, gibt es keine Lösung.',
    ['2x² = 18 wird zu x² = 9. Die Lösungen sind 3 und −3.', '3x² − 12 = 0 wird zu x² = 4. Die Lösungen sind 2 und −2.'],
    'Rechne zuerst die Zahl ohne x auf die andere Seite. Teile dann durch die Zahl vor x².');
  S(R1, 'G', [
    () => { const n = zz(4, 13), g = `x² − ${n * n} = 0`;
      return ls(Z(LOESE, g), g, [n, -n], [[[n * n, -n * n], SS]], hR1G, { bild: B.quadrattafel(4, 13) }); },
    () => { const a = zz(2, 5), n = zz(2, 9), g = `${a}x² = ${a * n * n}`;
      return ls(Z(LOESE, g), g, [n, -n], [[[n * n, -n * n], SS], [[a * n * n / 2, -a * n * n / 2], WH]], hR1G, { bild: B.quadrattafel(1, 10) }); },
    () => { const n = zz(2, 9), g = `x² = −${n * n}`;
      return ls(Z(LOESE, g), g, [], [[[-n], QN], [[n, -n], QN]], hR1G); },
    () => { const n = zz(2, 9), art = zz(0, 2), g = art === 0 ? `x² + ${n * n} = 0` : art === 1 ? `${zz(2, 6)}x² = 0` : `x² − ${n * n} = 0`;
      return anz(Z('Kreuze die Anzahl der Lösungen an.', g), g, art, art === 0 ? { 1: QN, 2: QN } : art === 1 ? { 0: DA, 2: DA } : { 0: QN, 1: QV }, hR1G); },
    () => { const a = zz(2, 5), n = zz(2, 7), g = `${a}x² − ${a * n * n} = 0`;
      return luecken(Z(`Löse ${g} Schritt für Schritt.`, `${a}x² = {{a}}`, 'x² = {{b}}', 'x₁ = {{c}} und x₂ = {{d}}'),
        { a: lk(a * n * n, [[-a * n * n, VZ]]), b: lk(n * n, [[a * n * n - a, 'gl-teilen-statt']]), c: lk(n), d: lk(-n) }, hR1G,
        { reihenfolgeEgal: ['c', 'd'], nachweis: [QUAD(g, [n, -n], { luecken: ['c', 'd'] }), RG(`${a} · {{b}} = {{a}}`)] }); },
    () => { const n = 2 * zz(2, 6), k = kind(), g = `x² = ${n * n}`;
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x = ${n}.`, 'Beurteile die Lösung.'), g, [n], [n, -n], QV, [[[n * n / 2, -n * n / 2], WH]], hR1G, { bild: B.quadrattafel(4, 13) }); },
  ]);
  const hR1M = H('M', 'Bringe x² allein auf eine Seite und ziehe die Wurzel. Bei einem Bruch ziehst du die Wurzel aus Zähler und Nenner, bei 0,49 hilft 49.',
    'Forme so um, dass x² = … dasteht. Schreibe dann die Wurzel und ihre Gegenzahl als Lösungen auf.');
  S(R1, 'M', [
    () => { const n = wahl([3, 4, 5, 6, 7, 8, 9, 11, 12]), g = `x² = ${n2t(n * n / 100)}`;
      return ls(Z(LOESE, g), g, [n / 10, -n / 10], [[[n * n / 200, -n * n / 200], WH], [[n, -n], 'wurzel-komma']], hR1M); },
    () => { const [z, n] = wahl([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8], [7, 9]]), g = `x² = ${z * z}⁄${n * n}`;
      return ls(Z(LOESE, g), g, [`${z}⁄${n}`, `−${z}⁄${n}`], [], hR1M); },
    () => { const k = wahl([3, 5, 7, 9, 11]), g = `4x² − ${k * k} = 0`;
      return ls(Z(LOESE, g), g, [k / 2, -k / 2], [[[k, -k], SS]], hR1M); },
    () => { const n = zz(3, 8), a = zz(3, 6), b = zz(1, a - 2), c = zz(2, 12), g = `${a}x² − ${c} = ${b}x² + ${(a - b) * n * n - c}`;
      return (a - b) * n * n - c > 0 ? ls(Z(LOESE, g), g, [n, -n], [[[n * n, -n * n], SS]], hR1M) : null; },
    () => { const a = zz(2, 5), n = zz(3, 9);
      return luecken(Z(`Die Gleichung ${a}x² − c = 0 hat die Lösungen ${n} und −${n}.`, 'Bestimme die Zahl c.', 'c = {{c}}'), { c: lk(a * n * n, [[a * n * 2, QD], [n * n, SS]]) }, hR1M,
        { nachweis: [RG(`${a} · ${n}² − {{c}} = 0`)] }); },
    () => { const n = zz(3, 9), k = zz(2, 9);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`x² = ${n2t(n * n / 100)} hat zwei Lösungen`, true], [`x² = −${k * k} hat keine Lösung`, true], [`x² = 0 hat keine Lösung`, false, DA],
        [`−${n} ist eine Lösung von x² = ${n * n}`, true], [`x² = ${n * n} hat nur die Lösung ${n}`, false, QV], [`x² = −${k * k} hat die Lösung −${k}`, false, QN]]).slice(0, 4), hR1M); },
  ]);
  const hR1E = H('E', 'Bringe x² allein auf eine Seite. Ist die Zahl rechts positiv, sind die Wurzel und ihre Gegenzahl die Lösungen; eine Wurzel wie √12 ziehst du teilweise: √12 = 2√3. Bei 0 gibt es eine Lösung, bei einer negativen Zahl keine.');
  S(R1, 'E', [
    () => { const k = zz(2, 5), r = wahl([2, 3, 5, 6, 7]), n = k * k * r, g = `x² = ${n}`;
      return ls(Z(LOESE, 'Ziehe die Wurzel so weit wie möglich.', g), g, pm(0, n), [[[n / 2, -n / 2], WH]], hR1E); },
    () => { const n = 2 * zz(2, 6), g = `0,5x² − ${n * n / 2} = 0`;
      return ls(Z(LOESE, g), g, [n, -n], [[[n * n, -n * n], SS], [[n / 2, -n / 2], SS]], hR1E); },
    () => { const k = zz(2, 12);
      return zl(Z(`Die Gleichung x² = a − ${k} hat genau eine Lösung.`, 'Bestimme a.'), k, [[-k, VZ], [0, SF]], hR1E, { nachweis: [beleg(`x² = ${k} − ${k}`, [0])] }); },
    () => { const k = zz(2, 12);
      return wahl1(`Bestimme alle Zahlen a, für die x² = a − ${k} keine Lösung hat.`, `a < ${k}`, [[`a > ${k}`, DA], [`a = ${k}`, DA], [`a < −${k}`, VZ], [`a ≤ ${k}`, DA]], hR1E,
        { nachweis: FREI(`Ein Quadrat ist nie negativ: keine Lösung genau für a − ${k} < 0`) }); },
    () => { const a = zz(2, 5), n = zz(2, 6), k = kind(), g = `${a}x² + ${a * n * n} = 0`;
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x₁ = ${n} und x₂ = −${n}.`, 'Beurteile die Lösung.'), g, [n, -n], [], QN, [[[n], QV], [[n * n, -n * n], SS], [[-n], QN]], hR1E); },
    () => { const a = zz(2, 5), n = zz(a + 1, 9), c = n * n - a * a, g = `(x + ${a}) · (x − ${a}) = ${c}`;
      return ls(Z(LOESE, g), g, [n, -n], [[[a, -a], NP], [[n], QV]], hR1E); },
  ]);

  // ================= R2: Textaufgaben zu rein quadratischen Gleichungen =================
  const hR2F = H('F', 'Bei einem Quadrat gilt: Seite mal Seite ist der Flächeninhalt. Eine Länge ist nie negativ.',
    ['Ein Quadrat hat 25 m² Fläche. x² = 25, also ist die Seite 5 m lang.', 'Ein Quadrat hat 16 m² Fläche. x² = 16, also ist die Seite 4 m lang.'],
    'Suche die Zahl, die mit sich selbst malgenommen den Flächeninhalt ergibt.');
  S(R2, 'F', [
    () => { const n = zz(5, 9);
      return wahl1(Z(`Ein quadratisches Beet ist ${n * n} m² groß.`, 'Die Seite ist x Meter lang.', 'Kreuze die passende Gleichung an.'), `x² = ${n * n}`, [[`2 · x = ${n * n}`, QD], [`4 · x = ${n * n}`, UF]], hR2F,
        { bild: B.rechtecke({ b: 4, h: 4, oben: 'x', links: 'x', innen: `${n * n} m²` }), nachweis: [beleg(`x² = ${n * n}`, [n, -n]), ...FREI('Fläche des Quadrats: Seite mal Seite')] }); },
    () => { const n = zz(4, 9);
      return zl(Z(`Ein quadratisches Beet ist ${n * n} m² groß.`, 'Berechne die Seitenlänge.'), n, [[n * n / 2, WH], [n * n / 4, UF]], hR2F,
        { einheit: 'm', bild: B.rechtecke({ b: 4, h: 4, oben: '?', innen: `${n * n} m²` }), nachweis: [QUAD(`x² = ${n * n}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const n = zz(5, 9);
      return zl(Z(`Ein quadratischer Boden hat ${n * n} Fliesen.`, 'In jeder Reihe liegen gleich viele Fliesen.', 'Bestimme die Anzahl der Fliesen in einer Reihe.'), n, [[n * n / 2, WH]], hR2F,
        { bild: B.rechtecke({ b: n, h: n, raster: true, oben: '?' }), nachweis: [QUAD(`x² = ${n * n}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const n = 2 * zz(2, 5);
      return wahl1(Z('Ein quadratischer Teppich hat die Seitenlänge x.', `Die Gleichung x² = ${n * n} hat die Lösungen ${n} und −${n}.`, 'Kreuze die Seitenlänge des Teppichs an.'), `${n} m`, [[`−${n} m`, SN], [`${n * n / 2} m`, WH]], hR2F,
        { bild: B.rechtecke({ b: 4, h: 4, oben: 'x', innen: `${n * n} m²` }), nachweis: [QUAD(`x² = ${n * n}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const n = zz(4, 10), k = kind();
      return luecken(Z(`${k} denkt sich eine Zahl.`, `${Er(k)} nimmt die Zahl mit sich selbst mal.`, `Das Ergebnis ist ${n * n}.`, 'Ergänze: Die Zahl ist {{a}} oder {{b}}.'), { a: lk(n, [[n * n / 2, WH]]), b: lk(-n, [[-n * n / 2, WH]]) }, hR2F,
        { reihenfolgeEgal: ['a', 'b'], bild: B.quadrattafel(1, 10), nachweis: [QUAD(`x² = ${n * n}`, [n, -n], { luecken: ['a', 'b'] })] }); },
    () => { const [a, b, c] = mische([3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      return tabelle(Z('Die Tabelle zeigt drei quadratische Teppiche.', 'Ergänze die Tabelle.'), ['Teppich', 'A', 'B', 'C'], [['Seitenlänge in m', a, b, L('c')], ['Flächeninhalt in m²', L('a'), L('b'), c * c]],
        { a: lk(a * a, [[2 * a, QD], [4 * a, UF]]), b: lk(b * b, [[2 * b, QD], [4 * b, UF]]), c: lk(c, [[c * c / 2, WH]]) }, hR2F, { nachweis: [RG(`${a} · ${a} = {{a}}`, `${b} · ${b} = {{b}}`, `{{c}} · {{c}} = ${c * c}`)] }); },
  ]);
  const hR2G = H('G', 'Schreibe für die gesuchte Länge ein x und stelle die Gleichung auf. Nimm am Ende nur die Lösung, die zur Frage passt.',
    ['Ein Beet ist doppelt so lang wie breit und 50 m² groß. 2x² = 50, also x² = 25. Die Breite ist 5 m.', 'Drei gleiche Quadrate sind zusammen 48 m² groß. 3x² = 48, also x² = 16. Die Seite ist 4 m lang.'],
    'Bringe x² allein auf eine Seite. Ziehe dann die Wurzel.');
  S(R2, 'G', [
    () => { const n = zz(3, 9);
      return zl(Z('Ein rechteckiges Beet ist doppelt so lang wie breit.', `Es ist ${2 * n * n} m² groß.`, 'Berechne die Breite.'), n, [[n * n, SS], [2 * n, SF], [n * n / 2, WH]], hR2G,
        { einheit: 'm', bild: B.rechtecke({ b: 6, h: 3, oben: '2x', links: 'x', innen: `${2 * n * n} m²` }), nachweis: [QUAD(`2x² = ${2 * n * n}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const n = zz(3, 6);
      return wahl1(Z('Ein Rechteck ist dreimal so lang wie breit.', `Es ist ${3 * n * n} cm² groß.`, 'Die Breite ist x.', 'Kreuze die passende Gleichung an.'), `3x² = ${3 * n * n}`, [[`x² + 3 = ${3 * n * n}`, 'verteilung-halb'], [`8x = ${3 * n * n}`, UF]], hR2G,
        { bild: B.rechtecke({ b: 6, h: 2, oben: '3x', links: 'x' }), nachweis: [beleg(`3x² = ${3 * n * n}`, [n, -n]), ...FREI('Fläche: Länge mal Breite, also 3x · x')] }); },
    () => { const n = zz(3, 9), k = kind();
      return luecken(Z(`${k} quadriert eine Zahl.`, `Dann verdoppelt ${Er(k).toLowerCase()} das Ergebnis.`, `${Er(k)} erhält ${2 * n * n}.`, 'Ergänze: Die Zahl ist {{a}} oder {{b}}.'), { a: lk(n, [[n * n, SS]]), b: lk(-n, [[-n * n, SS]]) }, hR2G,
        { reihenfolgeEgal: ['a', 'b'], nachweis: [QUAD(`2x² = ${2 * n * n}`, [n, -n], { luecken: ['a', 'b'] })] }); },
    () => { const n = zz(2, 6);
      return zl(Z('Ein Stein fällt in einen Brunnen.', 'In x Sekunden fällt er etwa 5 · x² Meter tief.', `Der Brunnen ist ${5 * n * n} m tief.`, 'Berechne die Fallzeit.'), n, [[n * n, SS], [-n, SN]], hR2G,
        { einheit: 's', nachweis: [QUAD(`5x² = ${5 * n * n}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const n = zz(3, 9), a = zz(2, 4);
      return wahl1(Z('Die Breite eines Beets ist x Meter.', `Die Gleichung ${a}x² = ${a * n * n} hat die Lösungen ${n} und −${n}.`, 'Kreuze den passenden Antwortsatz an.'), `Das Beet ist ${n} m breit.`, [[`Das Beet ist ${n} m oder −${n} m breit.`, SN], [`Das Beet ist ${n * n} m breit.`, SS]], hR2G,
        { nachweis: [beleg(`${a}x² = ${a * n * n}`, [n, -n]), ...FREI('Eine Länge ist positiv')] }); },
    () => { const n = zz(3, 9);
      return zl(Z('Vier gleich große quadratische Fliesen liegen nebeneinander.', `Zusammen bedecken sie ${4 * n * n} cm².`, 'Berechne die Seitenlänge einer Fliese.'), n, [[n * n, SF], [2 * n, SS]], hR2G,
        { einheit: 'cm', bild: B.rechtecke({ b: 2, h: 2, oben: 'x' }, { b: 2, h: 2 }, { b: 2, h: 2 }, { b: 2, h: 2 }), nachweis: [QUAD(`4x² = ${4 * n * n}`, [n, -n], { welche: 'positiv' })] }); },
  ]);
  const hR2M = H('M', 'Lege fest, wofür die Variable steht, und stelle die Gleichung auf. Prüfe am Ende, welche Lösung zur Frage passt: Eine Länge oder eine Zeit ist nie negativ.',
    'Bringe das Quadrat der Variable allein auf eine Seite. Ziehe dann die Wurzel.');
  S(R2, 'M', [
    () => { const v = 10 * zz(3, 12);
      return zl(Z('Für den Bremsweg s in Metern gilt die Faustformel s = ({v⁄10})².', 'Dabei ist v die Geschwindigkeit in Kilometern pro Stunde.', `Ein Auto hat einen Bremsweg von ${v * v / 100} m.`, 'Berechne die Geschwindigkeit des Autos in Kilometern pro Stunde.'), v, [[v / 10, SS], [v * v / 200, WH]], hR2M,
        { nachweis: [QUAD(`(v : 10)² = ${v * v / 100}`, [v, -v], { variable: 'v', welche: 'positiv' })] }); },
    () => { const t = wahl([5, 15, 25, 35]);
      return zl(Z('Ein Stein fällt in t Sekunden etwa 5 · t² Meter tief.', `Er fällt von einem ${n2t(5 * t * t / 100)} m hohen Turm.`, 'Berechne die Fallzeit.'), n2t(t / 10), [[n2t(t * t / 100), SS]], hR2M,
        { einheit: 's', nachweis: [QUAD(`5t² = ${n2t(5 * t * t / 100)}`, [t / 10, -t / 10], { variable: 't', welche: 'positiv' })] }); },
    () => { const [f, n] = wahl([['1,5', 4], ['1,5', 6], ['2,5', 4], ['2,5', 6], ['1,5', 8], ['2,5', 2]]), A = n2t(Number(f.replace(',', '.')) * n * n);
      return zl(Z(`Im Heft: Ein rechteckiges Beet ist ${f}-mal so lang wie breit und ${A} m² groß.`, 'Stelle eine Gleichung für die Breite x auf und löse sie.', 'Gib die Breite hier ein.'), n, [[n * n, SS]], hR2M,
        { einheit: 'm', nachweis: [QUAD(`${f}x² = ${A}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const k = wahl([5, 15, 25, 20, 30, 40]);
      return zl(Z(`Ein Würfel hat einen Oberflächeninhalt von ${n2t(6 * k * k / 100)} dm².`, 'Berechne die Kantenlänge des Würfels.'), n2t(k / 10), [[n2t(k * k / 100), SS], [n2t(k * k / 200), WH]], hR2M,
        { einheit: 'dm', nachweis: [QUAD(`6x² = ${n2t(6 * k * k / 100)}`, [k / 10, -k / 10], { welche: 'positiv' })] }); },
    () => { const a = zz(2, 5), n = zz(3, 7), c = zz(3, 15), e = a * n * n - c;
      return wahl1(Z(`Multipliziert man das Quadrat einer Zahl mit ${a} und subtrahiert ${c}, so erhält man ${e}.`, 'Kreuze die passende Gleichung an.'), `${a}x² − ${c} = ${e}`, [[`(${a}x)² − ${c} = ${e}`, 'klammer-ignoriert'], [`${a} · 2x − ${c} = ${e}`, QD], [`${a} · (x² − ${c}) = ${e}`, 'klammer-ignoriert']], hR2M,
        { nachweis: [beleg(`${a}x² − ${c} = ${e}`, [n, -n]), ...FREI('Übersetzen eines Textes in eine Gleichung')] }); },
    () => { const k = wahl([15, 25, 35, 5]), c = wahl(['0,25', '2,25', '0,75', '1,75']), s = n2t(k * k / 100 - Number(c.replace(',', '.')));
      return k * k / 100 - Number(c.replace(',', '.')) > 0 ? luecken(Z(`Vermindert man das Quadrat einer Zahl um ${c}, so erhält man ${s}.`, 'Bestimme beide Zahlen: {{a}} und {{b}}'), { a: lk(n2t(k / 10)), b: lk(n2t(-k / 10)) }, hR2M,
        { reihenfolgeEgal: ['a', 'b'], nachweis: [QUAD(`x² − ${c} = ${s}`, [k / 10, -k / 10], { luecken: ['a', 'b'] })] }) : null; },
  ]);
  const hR2E = H('E', 'Stelle die Gleichung mit einer Variable auf und vereinfache sie, bis das Quadrat allein steht. Entscheide am Ende, welche Lösung zur Situation passt, und beantworte genau die gestellte Frage.');
  S(R2, 'E', [
    () => { const [a, b] = wahl([[4, 3], [3, 2], [5, 2], [5, 3], [5, 4]]), n = zz(2, 5);
      return zl(Z(`Im Heft: Bei einem Rechteck verhalten sich Länge und Breite wie ${a} : ${b}. Sein Flächeninhalt beträgt ${a * b * n * n} cm².`, 'Berechne die Länge und die Breite.', 'Gib den Umfang des Rechtecks hier ein.'), 2 * (a + b) * n, [[(a + b) * n, 'umfang-halb'], [n, SF]], hR2E,
        { einheit: 'cm', nachweis: [QUAD(`${a * b}x² = ${a * b * n * n}`, [n, -n], { welche: 'positiv', ausdruck: `${2 * (a + b)} · x` })] }); },
    () => { const d = zz(2, 5), n = zz(d + 2, 12);
      return zl(Z('Ein Quadrat hat die Seitenlänge x cm.', `Ein Rechteck ist ${d} cm länger und ${d} cm schmaler als das Quadrat.`, `Das Rechteck hat einen Flächeninhalt von ${n * n - d * d} cm².`, 'Berechne x.'), n, [[n - d, SF], [n + d, SF]], hR2E,
        { nachweis: [QUAD(`(x + ${d}) · (x − ${d}) = ${n * n - d * d}`, [n, -n], { welche: 'positiv' })] }); },
    () => { const k = zz(3, 12);
      return luecken(Z(`Ein Quadrat hat den Flächeninhalt ${k * k}a². Dabei ist a eine positive Zahl.`, 'Gib die Seitenlänge mit der Variable a an: {{k}}a'), { k: lk(k, [[k * k, 'wurzel-quadriert'], [k * k / 2, WH]]) }, hR2E, { nachweis: [RG(`({{k}}a)² = ${k * k}a²`)] }); },
    () => { const n = zz(3, 9), a = zz(2, 4);
      return wahl1(Z(`Für die Breite x eines Beets in Metern gilt ${a}x² = ${a * n * n}.`, 'Kreuze die richtige Aussage an.'), `Nur ${n} ist sinnvoll, denn eine Länge ist positiv.`, [[`${n} und −${n} sind beide sinnvoll, denn beide lösen die Gleichung.`, SN], [`Nur ${n * n} ist sinnvoll, denn x² ist die Breite.`, SS], ['Keine Lösung ist sinnvoll, denn die Gleichung hat zwei Lösungen.', SN]], hR2E,
        { nachweis: [beleg(`${a}x² = ${a * n * n}`, [n, -n]), ...FREI('Eine Länge ist positiv')] }); },
    () => { const v = 20 * zz(2, 6);
      return zl(Z('Für den Bremsweg s in Metern gilt die Faustformel s = ({v⁄10})². Dabei ist v die Geschwindigkeit in Kilometern pro Stunde.', `Ein Auto hat einen Bremsweg von ${v * v / 100} m.`, 'Berechne den Bremsweg bei halber Geschwindigkeit.'), v * v / 400, [[v * v / 200, 'je-mehr-proportional'], [v / 2, SF]], hR2E,
        { einheit: 'm', nachweis: [{ art: 'wert', term: `(√${v * v / 100} : 2)²` }] }); },
    () => { const a = zz(2, 6), n = zz(a + 1, 11), c = n * n - a * a, g = `(x + ${a}) · (x − ${a}) = ${c}`;
      return ls(Z(`Eine Zahl wird um ${a} vergrößert und um ${a} verkleinert. Das Produkt der beiden Ergebnisse ist ${c}.`, 'Bestimme alle Zahlen, für die das stimmt.'), g, [n, -n], [[[n], QV], [[a, -a], NP]], hR2E); },
  ]);

  // ================= A1: Ausklammern und Satz vom Nullprodukt =================
  const hA1F = H('F', 'Ein Produkt ist 0, wenn ein Faktor 0 ist. Suche in der Tabelle die Stellen mit dem Wert 0.',
    ['x · (x − 2) ist 0 für x = 0 und für x = 2. Prüfe: 2 · (2 − 2) = 0.', 'x · (x − 7) ist 0 für x = 0 und für x = 7. Prüfe: 7 · (7 − 7) = 0.'],
    'Suche in der unteren Zeile jede 0. Lies darüber die Zahl für x ab.');
  const tabF = (k, bis = k + 1) => { const xs = Array.from({ length: bis + 1 }, (_, i) => i); return wt(`x · (x − ${k})`, xs, (x) => x * (x - k)); };
  S(A1, 'F', [
    () => { const k = zz(2, 5), t = `x · (x − ${k})`;
      return luecken(Z(`Die Tabelle zeigt die Werte von ${t}.`, 'Lies ab.', 'Das Produkt ist 0 für x = {{a}} und für x = {{b}}.'), { a: lk(0), b: lk(k, [[-k, QZ]]) }, hA1F,
        { reihenfolgeEgal: ['a', 'b'], daten: tabF(k), nachweis: [QUAD(`${t} = 0`, [0, k], { luecken: ['a', 'b'] }), WTAB(t)] }); },
    () => { const k = zz(2, 5), t = `x · (x − ${k})`;
      return tabelle('Ergänze die Tabelle.', ['x', 0, k, k + 1, k + 2], [[t, L('a'), L('b'), k + 1, L('c')]], { a: lk(0, [[-k, VZ]]), b: lk(0, [[k, SS], [k * k, SS]]), c: lk(2 * (k + 2), [[k + 2, SS]]) }, hA1F, { nachweis: [WTAB(t)] }); },
    () => { const k = zz(2, 5), g = `x · (x − ${k}) = 0`;
      return aussagen('Kreuze die richtige Aussage an.', [[`${k} ist eine Lösung von ${g}`, true], [`${k + 1} ist eine Lösung von ${g}`, false, TZ], [`1 ist eine Lösung von ${g}`, false, NP]].filter(([t]) => !(k === 1 && /^1 /.test(t))), hA1F, { daten: tabF(k) }); },
    () => { const k = zz(3, 6), g = `x · (x − ${k}) = 0`;
      return lw(Z('Kreuze die Lösungen der Gleichung an.', g), g, [k, 0], [[[k], QV], [[0, -k], QZ]], hA1F, { daten: tabF(k) }); },
    () => { const k = zz(2, 6), g = `x · (x − ${k}) = 0`;
      return luecken(Z(`Die Gleichung heißt ${g}.`, 'Ergänze: Der Faktor x ist 0 für x = {{a}}.', `Ergänze: Der Faktor (x − ${k}) ist 0 für x = {{b}}.`), { a: lk(0, [[1, NP]]), b: lk(k, [[-k, QZ], [0, NP]]) }, hA1F,
        { daten: tabF(k), nachweis: [QUAD(g, [0, k], { luecken: ['a', 'b'] }), RG(`{{b}} − ${k} = 0`)] }); },
    () => { const k = zz(2, 5), g = `x · (x − ${k}) = 0`;
      return ls(Z('Lies die Lösungen der Gleichung in der Tabelle ab.', g), g, [k, 0], [[[0, -k], QZ]], hA1F, { daten: tabF(k) }); },
  ]);
  const hA1G = H('G', 'Steht rechts 0, dann klammere x aus. Nach dem Satz vom Nullprodukt setzt du jeden Faktor einzeln gleich 0.',
    ['x² + 4x = 0 wird zu x · (x + 4) = 0. Die Lösungen sind 0 und −4.', 'x² − 9x = 0 wird zu x · (x − 9) = 0. Die Lösungen sind 0 und 9.'],
    'Schreibe die linke Seite als Produkt. Frage bei jedem Faktor: Für welche Zahl wird er 0?');
  const tabP = (a, b) => wt(`${kx(-a)} · ${kx(b)}`, [...new Set([-b - 1, -b, 0, a, a + 1])].sort((x, y) => x - y), (x) => (x - a) * (x + b));
  S(A1, 'G', [
    () => { const b = zz(2, 12), g = nf(b, 0);
      return ls(Z(LOESE, g), g, [0, -b], [[[0, b], QZ], [[-b], QX]], hA1G, { bild: TF(['x', b], ['x'], [['x²', `${b}x`]]) }); },
    () => { const a = zz(1, 9), b = zz(1, 9), g = `${kx(-a)} · ${kx(b)} = 0`;
      return ls(Z(LOESE, g), g, [a, -b], [[[-a, b], QZ]], hA1G, { daten: tabP(a, b), nachweis: [QUAD(g, [a, -b]), WTAB(`${kx(-a)} · ${kx(b)}`)] }); },
    () => { const b = zz(2, 12);
      return luecken(Z(`Löse x² − ${b}x = 0 mit dem Satz vom Nullprodukt.`, 'x · (x − {{a}}) = 0', 'x₁ = 0 und x₂ = {{b}}'), { a: lk(b, [[-b, VZ]]), b: lk(b, [[-b, QZ], [0, QX]]) }, hA1G,
        { nachweis: [RG(`x² − ${b}x = x · (x − {{a}})`, `{{b}} − ${b} = 0`), beleg(`x² − ${b}x = 0`, [0, b])] }); },
    () => { const a = zz(2, 5), n = zz(2, 9), g = `${a}x² − ${a * n}x = 0`;
      return ls(Z(LOESE, g), g, [0, n], [[[0, -n], QZ], [[n], QX], [[0, a * n], SS]], hA1G); },
    () => { const b = zz(2, 12), k = kind(), g = `x² = ${b}x`;
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} teilt beide Seiten durch x.`, `${Er(k)} schreibt: x = ${b}.`, 'Beurteile die Lösung.'), g, [b], [0, b], QX, [[[0, -b], QZ]], hA1G); },
    () => { const a = zz(1, 9), b = zz(1, 9), g = `${kx(-a)} · ${kx(b)} = 0`;
      return a === b ? null : aussagen('Kreuze die richtige Aussage an.', [[`${g} hat die Lösungen ${a} und −${b}`, true], [`${g} hat die Lösungen −${a} und ${b}`, false, QZ], [`${g} hat nur die Lösung ${a}`, false, QV]], hA1G, { daten: tabP(a, b), nachweis: [WTAB(`${kx(-a)} · ${kx(b)}`)] }); },
  ]);
  const hA1M = H('M', 'Bringe alles auf eine Seite, sodass auf der anderen Seite 0 steht. Klammere dann aus und setze jeden Faktor gleich 0. Teile nie durch x.',
    'Prüfe zuerst, ob auf einer Seite 0 steht. Wenn nicht, forme um und klammere dann x aus.');
  S(A1, 'M', [
    () => { const a = zz(2, 6), n = zz(2, 9), g = `${a}x² = ${a * n}x`;
      return ls(Z(LOESE, g), g, [0, n], [[[n], QX], [[0, -n], QZ]], hA1M); },
    () => { const k = wahl([3, 5, 7, 9]), b = wahl([15, 25, 5, 35]), g = `(2x − ${k}) · (x + ${n2t(b / 10)}) = 0`;
      return ls(Z(LOESE, g), g, [k / 2, -b / 10], [[[-k / 2, b / 10], QZ], [[k, -b / 10], SS]], hA1M); },
    () => { const [a, b] = wahl([[2, 5], [2, 3], [2, 7], [4, 6], [4, 10], [5, 2], [5, 4]]), g = `${a}x² + ${b}x = 0`;
      return ls(Z(LOESE, g), g, [0, -b / a], [[[0, b / a], QZ], [[-b / a], QX]], hA1M); },
    () => { const a = zz(2, 7), b = zz(1, 6), g = `${kx(-a)} · ${kx(b)} = ${n2t(-a * b)}`;
      return a === b ? null : ls(Z(LOESE, g), g, [0, a - b], [[[a, -b], NP], [[a - b], QX]], hA1M); },
    () => { const n = zz(2, 12);
      return luecken(Z(`Eine Gleichung hat die Lösungen 0 und ${n}.`, 'Ergänze die Gleichung: x² − {{a}}x = 0'), { a: lk(n, [[-n, QZ], [n * n, SS]]) }, hA1M, { nachweis: [RG(`x · (x − ${n}) = x² − {{a}}x`), beleg(`x · (x − ${n}) = 0`, [0, n])] }); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(2, 5);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`x · (x − ${a}) = 0 hat die Lösungen 0 und ${a}`, true], [`x² = ${b}x hat nur die Lösung ${b}`, false, QX], [`(x − 1) · (x + 1) = 3 hat die Lösungen 1 und −1`, false, NP],
        [`${c}x · (x + ${b}) = 0 hat die Lösungen 0 und −${b}`, true], [`x² + ${a}x = 0 hat die Lösungen 0 und ${a}`, false, QZ]]).slice(0, 4), hA1M); },
  ]);
  const hA1E = H('E', 'Der Satz vom Nullprodukt gilt nur, wenn auf einer Seite 0 steht: Multipliziere aus, bringe alles auf eine Seite und klammere neu aus. Durch einen Term mit x darfst du nicht teilen, denn er kann 0 sein.');
  S(A1, 'E', [
    () => { const a = zz(2, 6), c = zz(1, 2 * a - 1), g = `(x + ${a})² = ${a * a} + ${c}x`;
      return ls(Z(LOESE, g), g, [0, c - 2 * a], [[[0, 2 * a - c], QZ], [[c - 2 * a], QX]], hA1E); },
    () => { const a = zz(2, 6), c = zz(2, 6), g = `x · (x − ${a}) = ${c}x`;
      return ls(Z(LOESE, g), g, [0, a + c], [[[a + c], QX], [[0, a], NP]], hA1E); },
    () => { const n = zz(2, 12);
      return zl(Z(`Die Gleichung x² + ax = 0 hat die Lösungen 0 und ${n}.`, 'Bestimme a.'), -n, [[n, QZ], [0, SF]], hA1E, { nachweis: [beleg(`x² − ${n}x = 0`, [0, n])] }); },
    () => { const u = zz(2, 6), v = -zz(2, 7), d = zz(1, 3), a = u - d, b = v + d, c = a * b - u * v, k = kind(), g = `${kx(-a)} · ${kx(-b)} = ${n2t(c)}`;
      return c === 0 || a === 0 || b === 0 || a === b ? null : urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x₁ = ${n2t(a)} und x₂ = ${n2t(b)}.`, 'Beurteile die Lösung.'), g, [a, b], [u, v], NP, [[[-u, -v], QZ], [[u], QV], [[0, a + b], NP]], hA1E); },
    () => { const a = zz(1, 6), b = zz(1, 5), c = zz(b + 1, 9), g = `${kx(-a)} · ${kx(b)} = ${kx(-a)} · ${c}`;
      return a === c - b ? null : ls(Z(LOESE, g), g, [a, c - b], [[[c - b], QX], [[a, -b], NP]], hA1E); },
    () => { const b = zz(2, 9);
      return wahl1(Z(`${kind()} teilt die Gleichung x² = ${b}x auf beiden Seiten durch x.`, 'Kreuze die richtige Begründung an, warum das nicht erlaubt ist.'), 'Die Zahl x kann 0 sein, und durch 0 darf man nicht teilen. Die Lösung 0 geht verloren.',
        [['Der Term x² lässt sich nicht durch x teilen.', QX], ['Eine Gleichung darf man nie auf beiden Seiten teilen.', QX], [`Es bleibt nur x = ${b} übrig, und das ist keine Lösung.`, QX]], hA1E,
        { nachweis: [beleg(`x² = ${b}x`, [0, b]), ...FREI('Begründung zum Teilen durch x')] }); },
  ]);

  // ================= A2: Binome und quadratische Ergänzung =================
  const hA2F = H('F', 'Steht eine Klammer hoch 2 da, dann suche zuerst die Zahl für die Klammer. Es gibt zwei: eine Zahl und ihre Gegenzahl.',
    ['(x + 1)² = 9: Die Klammer ist 3 oder −3. Also ist x = 2 oder x = −4.', '(x + 2)² = 25: Die Klammer ist 5 oder −5. Also ist x = 3 oder x = −7.'],
    'Suche in der unteren Zeile der Tabelle die Zahl rechts vom Gleichheitszeichen. Lies darüber x ab.');
  const tabB = (d, k) => { const t = `(x + ${d})²`; return [t, wt(t, [-k - d, -k - d + 1, -d, k - d - 1, k - d, k - d + 1], (x) => (x + d) ** 2)]; };
  S(A2, 'F', [
    () => { const d = zz(2, 6);
      return wahl1(Z(`Das große Quadrat hat die Seitenlänge x + ${d}.`, 'Kreuze den Term für seinen Flächeninhalt an.'), `(x + ${d})²`, [[`x² + ${d * d}`, BM], [`2 · (x + ${d})`, QD]], hA2F,
        { bild: TF(['x', d], ['x', d]), nachweis: FREI('Fläche des Quadrats: Seite mal Seite') }); },
    () => { const d = zz(1, 3), k = zz(3, 5), [t, daten] = tabB(d, k), g = `${t} = ${k * k}`;
      return ls(Z('Lies die Lösungen der Gleichung in der Tabelle ab.', g), g, [k - d, -k - d], [[[k, -k], SS], [[k + d, d - k], QZ]], hA2F, { daten, nachweis: [QUAD(g, [k - d, -k - d]), WTAB(t)] }); },
    () => { const d = zz(1, 4), k = zz(3, 6), [t, daten] = tabB(d, k), g = `${t} = ${k * k}`;
      return luecken(Z(`Die Gleichung heißt ${g}.`, `Ergänze: x + ${d} = ${k} oder x + ${d} = {{a}}`, 'Ergänze die Lösungen: x₁ = {{b}} und x₂ = {{c}}'), { a: lk(-k, [[k, QV], [0, NP]]), b: lk(k - d, [[k + d, VZ]]), c: lk(-k - d, [[d - k, VZ]]) }, hA2F,
        { daten, reihenfolgeEgal: ['b', 'c'], nachweis: [QUAD(g, [k - d, -k - d], { luecken: ['b', 'c'] }), RG(`({{a}})² = ${k * k}`), WTAB(t)] }); },
    () => { const d = zz(2, 6);
      return luecken(Z('Das Bild zeigt ein Quadrat aus vier Feldern.', `Ergänze das fehlende Feld: (x + ${d})² = x² + ${2 * d}x + {{a}}`), { a: lk(d * d, [[2 * d, QD], [d, EF]]) }, hA2F,
        { bild: TF(['x', d], ['x', d], [['x²', `${d}x`], [`${d}x`, '?']]), nachweis: [RG(`(x + ${d})² = x² + ${2 * d}x + {{a}}`)] }); },
    () => { const d = zz(1, 3), k = zz(3, 5), [t, daten] = tabB(d, k), g = `${t} = ${k * k}`;
      return lw(Z('Kreuze die Lösungen der Gleichung an.', g), g, [k - d, -k - d], [[[k - d], QV], [[k, -k], SS]], hA2F, { daten, nachweis: [QUAD(g, [k - d, -k - d]), WTAB(t)] }); },
    () => { const d = zz(1, 4), k = zz(3, 7), x = k - d, [t, daten] = tabB(d, k);
      return luecken(Z(`Prüfe x = ${x} in der Gleichung ${t} = ${k * k}.`, `Ergänze: ${x} + ${d} = {{a}}`, `Ergänze: ${k} · ${k} = {{e}}`), { a: lk(k, [[x * d, SS]]), e: lk(k * k, [[2 * k, QD]]) }, hA2F,
        { daten, nachweis: [RG(`${x} + ${d} = {{a}}`, `${k} · ${k} = {{e}}`), WTAB(t)] }); },
  ]);
  const hA2G = H('G', 'Steht links eine Klammer hoch 2, dann ziehe auf beiden Seiten die Wurzel. Die Klammer ist die Wurzel oder ihre Gegenzahl.',
    ['(x + 2)² = 9: x + 2 = 3 oder x + 2 = −3. Die Lösungen sind 1 und −5.', '(x − 1)² = 16: x − 1 = 4 oder x − 1 = −4. Die Lösungen sind 5 und −3.'],
    'Schreibe zwei Gleichungen ohne Quadrat auf: einmal mit der Wurzel, einmal mit ihrer Gegenzahl. Löse beide.');
  S(A2, 'G', [
    () => { const d = zz(1, 9), k = zz(2, 9), g = `(x + ${d})² = ${k * k}`;
      return ls(Z(LOESE, g), g, [k - d, -k - d], [[[k + d, d - k], QZ], [[k, -k], SS]], hA2G, { daten: tabB(d, k)[1], nachweis: [QUAD(g, [k - d, -k - d]), WTAB(`(x + ${d})²`)] }); },
    () => { const d = zz(1, 9), k = zz(2, 9), g = `(x − ${d})² = ${k * k}`;
      return ls(Z(LOESE, g), g, [k + d, d - k], [[[k - d, -k - d], QZ], [[k, -k], SS]], hA2G); },
    () => { const d = zz(2, 9);
      return luecken(Z('Ergänze die Lücke.', `x² + ${2 * d}x + ${d * d} = (x + {{a}})²`), { a: lk(d, [[d * d, EF], [2 * d, EF]]) }, hA2G, { bild: TF(['x', '?'], ['x', '?'], [['x²', `${d}x`], [`${d}x`, `${d * d}`]]), nachweis: [RG(`x² + ${2 * d}x + ${d * d} = (x + {{a}})²`)] }); },
    () => { const d = zz(2, 7), k = zz(2, 6), g = `x² + ${2 * d}x + ${d * d} = ${k * k}`;
      return luecken(Z(`Löse ${g} Schritt für Schritt.`, `(x + ${d})² = ${k * k}`, `x + ${d} = ${k} oder x + ${d} = {{a}}`, 'x₁ = {{b}} und x₂ = {{c}}'), { a: lk(-k, [[k, QV]]), b: lk(k - d, [[k + d, VZ]]), c: lk(-k - d, [[d - k, VZ]]) }, hA2G,
        { bild: TF(['x', d], ['x', d], [['x²', `${d}x`], [`${d}x`, `${d * d}`]]), reihenfolgeEgal: ['b', 'c'], nachweis: [QUAD(g, [k - d, -k - d], { luecken: ['b', 'c'] }), RG(`({{a}})² = ${k * k}`)] }); },
    () => { const d = zz(1, 6), k = zz(3, 9), kd = kind(), g = `(x − ${d})² = ${k * k}`;
      return urt(Z(`${kd} löst die Gleichung ${g}.`, `${Er(kd)} schreibt: x = ${k + d}.`, 'Beurteile die Lösung.'), g, [k + d], [k + d, d - k], QV, [[[k - d, -k - d], QZ]], hA2G); },
    () => { const d = zz(1, 9), k = zz(2, 9), art = zz(0, 2), g = `(x + ${d})² = ${art === 0 ? `−${k * k}` : art === 1 ? '0' : k * k}`;
      return anz(Z('Kreuze die Anzahl der Lösungen an.', g), g, art, art === 0 ? { 1: QN, 2: QN } : art === 1 ? { 0: DA, 2: DA } : { 0: QN, 1: QV }, hA2G); },
  ]);
  const hA2M = H('M', 'Die quadratische Ergänzung ist das Quadrat der halben Zahl vor x: Aus x² + 6x wird mit + 9 das Binom (x + 3)². Was du links ergänzt, addierst du auch rechts.',
    'Halbiere die Zahl vor x und quadriere sie. Addiere diese Zahl auf beiden Seiten und schreibe links das Binom.');
  S(A2, 'M', [
    () => { const d = zz(2, 12);
      return luecken(Z('Ergänze quadratisch.', `x² + ${2 * d}x + {{a}} = (x + {{b}})²`), { a: lk(d * d, [[2 * d, EF], [4 * d * d, EF]]), b: lk(d, [[2 * d, EF]]) }, hA2M, { nachweis: [RG(`x² + ${2 * d}x + {{a}} = (x + {{b}})²`)] }); },
    () => { const d = zz(2, 6), k = zz(d + 1, 9), c = k * k - d * d, g = `x² + ${2 * d}x = ${c}`;
      return luecken(Z(`Löse ${g} mit der quadratischen Ergänzung.`, `x² + ${2 * d}x + {{a}} = ${c} + {{b}}`, `(x + ${d})² = {{c}}`, 'x₁ = {{d}} und x₂ = {{e}}'),
        { a: lk(d * d, [[2 * d, EF], [4 * d * d, EF]]), b: lk(d * d, [[0, EE], [2 * d, EF]]), c: lk(k * k, [[c, EE]]), d: lk(k - d), e: lk(-k - d) }, hA2M,
        { reihenfolgeEgal: ['d', 'e'], nachweis: [QUAD(g, [k - d, -k - d], { luecken: ['d', 'e'] }), RG(`${d}² = {{a}}`, '{{a}} = {{b}}', `${c} + {{b}} = {{c}}`)] }); },
    () => { const d = zz(2, 7), k = wahl([15, 25, 35, 5]), g = `x² − ${2 * d}x + ${d * d} = ${n2t(k * k / 100)}`;
      return ls(Z(LOESE, g), g, [d + k / 10, d - k / 10], [[[k / 10 - d, -k / 10 - d], QZ], [[d + k / 10], QV]], hA2M); },
    () => { const d = zz(1, 6), k = zz(d + 1, 9), g = `x² + ${2 * d}x − ${k * k - d * d} = 0`;
      return ls(Z(`Im Heft: Löse ${g} mit der quadratischen Ergänzung.`, 'Schreibe jeden Schritt in eine eigene Zeile.', 'Gib die Lösungen hier ein.'), g, [k - d, -k - d], [[[d + k, d - k], QZ]], hA2M); },
    () => { const d = wahl([5, 15, 25]), k = wahl([15, 25, 35, 45]), g = `(x − ${n2t(d / 10)})² = ${n2t(k * k / 100)}`;
      return d === k ? null : ls(Z(LOESE, g), g, [(d + k) / 10, (d - k) / 10], [[[(k - d) / 10, -(k + d) / 10], QZ], [[(d + k) / 10], QV]], hA2M); },
    () => { const d = zz(2, 6), k = zz(d + 2, 10), c = k * k - d * d, kd = kind(), w = Math.sqrt(c), g = `x² + ${2 * d}x = ${c}`;
      return !Number.isInteger(w) ? null : urt(Z(`${kd} löst die Gleichung ${g} und rechnet:`, `x² + ${2 * d}x + ${d * d} = ${c}`, `(x + ${d})² = ${c}`, `x₁ = ${n2t(w - d)} und x₂ = ${n2t(-w - d)}`, 'Beurteile die Lösung.'), g, [w - d, -w - d], [k - d, -k - d], EE, [[[d + k, d - k], QZ], [[k - d], QV]], hA2M); },
  ]);
  const hA2E = H('E', 'Ergänze mit dem Quadrat der halben Zahl vor x auf beiden Seiten und schreibe links das Binom. Steht vor x² eine andere Zahl als 1, teilst du zuerst durch sie. Ist die Zahl rechts keine Quadratzahl, bleibt die Wurzel stehen: (x + 2)² = 3 hat die Lösungen −2 + √3 und −2 − √3.');
  const RAD = [2, 3, 5, 6, 7, 8, 12, 18, 20];
  S(A2, 'E', [
    () => { const d = zz(1, 6) * wahl([1, -1]), r = wahl([2, 3, 5, 7]), g = `${kx(d)}² = ${r}`;
      return ls(Z(LOESE, g), g, pm(-d, r), [[pm(d, r), QZ], [[n2t(r / 2 - d), n2t(-r / 2 - d)], WH]], hA2E); },
    () => { const h = zz(2, 6), r = wahl(RAD), q = h * h - r, g = nf(-2 * h, q);
      return q === 0 ? null : ls(Z('Löse die Gleichung mit der quadratischen Ergänzung.', g), g, pm(h, r), [[pm(-h, r), QZ]], hA2E); },
    () => { const h = zz(3, 7), r = wahl([8, 12, 18, 20]), q = h * h - r, g = nf(-2 * h, q);
      return q === 0 ? null : ls(Z(`Im Heft: Löse ${g} mit der quadratischen Ergänzung.`, 'Ziehe die Wurzel so weit wie möglich.', 'Gib die Lösungen hier ein.'), g, pm(h, r), [[pm(-h, r), QZ]], hA2E); },
    () => { const d = zz(2, 12);
      return zl(Z(`Die Gleichung x² + ${2 * d}x + c = 0 hat genau eine Lösung.`, 'Bestimme c.'), d * d, [[2 * d, EF], [4 * d * d, EF], [d, EF]], hA2E, { nachweis: [beleg(nf(2 * d, d * d), [-d])] }); },
    () => { const a = zz(2, 7), b = zz(2, 7), k = zz(2, 5);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`(x + ${a})² = x² + ${2 * a}x + ${a * a}`, true], [`(x − ${a})² = x² − ${a * a}`, false, BM], [`x² − ${2 * b}x + ${b * b} = (x − ${b})²`, true],
        [`x² + ${b}x + ${b * b} = (x + ${b})²`, false, EF], [`(x + ${a})² = ${k * k} hat die Lösungen ${n2t(k - a)} und ${n2t(-k - a)}`, true], [`(x + ${a})² = ${k * k} hat nur die Lösung ${n2t(k - a)}`, false, QV]]).slice(0, 5), hA2E); },
    () => { const a = zz(2, 4), h = zz(1, 5), r = wahl([2, 3, 5, 6, 7]), q = h * h - r, g = `${q2(a, -2 * a * h, a * q)} = 0`;
      return q === 0 ? null : ls(Z('Löse die Gleichung mit der quadratischen Ergänzung.', g), g, pm(h, r), [[pm(-h, r), QZ]], hA2E); },
  ]);
}
