// Aufgaben zu 8.1.1 „Ausmultiplizieren. Ausklammern“ (Lernziele A1, A2) nach ADR 0068.
// A1: Faktor mal Summe, auch mit negativem Faktor, und Summe geteilt durch eine Zahl. A2: einen gemeinsamen Faktor ausklammern.
// F arbeitet am Rechteck und schreibt „mit Klammer“; das Wort ausklammern gibt es ab G, Distributivgesetz ab M.
// Typische Fehler: Nur das erste Glied wird malgenommen oder geteilt; Minus mal Minus bleibt Minus; beim Ausklammern fehlt die 1.

import { S, H, Z, zz, kind, opt, auswahl, luecken, term, lk, t, gw, fehlersuche, FREI, LUECKEN, RB, TF, AUS, X, XY, AB, rechnung } from './8-1-terme.mjs';

const A1 = '8.1.1-A1', A2 = '8.1.1-A2';
const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));

export function ausklammern8() {
  // ================= A1: ausmultiplizieren =================
  const hF = H('F', 'Der Faktor vor der Klammer wird mit jedem Glied in der Klammer malgenommen.', ['2 · (x + 4) = 2x + 8. Beide Felder im Rechteck zählen.', '5 · (x + 2) = 5x + 10. Beide Felder im Rechteck zählen.'], 'Schau ins Bild: Das Rechteck hat zwei Felder. Rechne für jedes Feld Höhe mal Breite.');
  S(A1, 'F', [
    () => { const a = zz(2, 6), c = zz(2, 6);
      return luecken(Z('Multipliziere aus.', `${a} · (x + ${c}) = ${a}x + {{a}}`), { a: lk(a * c, [[c, 'verteilung-halb'], [a + c, '1x1-addiert']]) }, hF, { bild: RB(a, ['x', c], [`${a}x`, '?']), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(2, 6);
      return luecken(Z('Multipliziere aus.', `${a} · (${b}x + ${c}) = {{a}}x + {{b}}`), { a: lk(a * b, [[b, 'verteilung-halb'], [a + b, '1x1-addiert']]), b: lk(a * c, [[c, 'verteilung-halb'], [a + c, '1x1-addiert']]) }, hF, { bild: RB(a, [`${b}x`, c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 6), aus = `${a} · (x + ${c})`;
      if (a + c === a * c) return null;
      return gw(Z('Multipliziere aus.', aus), aus, t(a, 'x', a * c, ''), [[t(a, 'x', c, ''), 'verteilung-halb'], [t(a, 'x', a + c, ''), '1x1-addiert']], hF, { bild: RB(a, ['x', c]) }); },
    () => { const d = zz(2, 5), a = zz(2, 4), b = zz(2, 5);
      return luecken(Z(`Das Rechteck ist ${d} hoch.`, 'In den Feldern stehen die Flächeninhalte.', `Teile jedes Glied durch ${d}.`, `(${a * d}x + ${b * d}) : ${d} = {{a}}x + {{b}}`), { a: lk(a, [[a * d, 'verteilung-halb']]), b: lk(b, [[b * d, 'verteilung-halb']]) },
        H('F', 'Beim Teilen wird jedes Glied in der Klammer geteilt.', ['(6x + 8) : 2 = 3x + 4. Beide Glieder werden durch 2 geteilt.', '(10x + 15) : 5 = 2x + 3. Beide Glieder werden durch 5 geteilt.'], 'Schau ins Bild: Fläche geteilt durch Höhe ergibt die Breite. Rechne das für jedes Feld.'), { bild: TF(['?', '?'], [d], [[`${a * d}x`, `${b * d}`]]), nachweis: LUECKEN }); },
    () => { const n = zz(2, 5), c = zz(2, 5), k = kind();
      return luecken(Z('Ein Heft kostet x Euro.', `Ein Stift kostet ${c} Euro.`, `${k} kauft ${n} Hefte und ${n} Stifte.`, 'Ergänze den Term für den Preis.', `${n} · (x + ${c}) = {{a}}x + {{b}}`), { a: lk(n, [[1, 'verteilung-halb']]), b: lk(n * c, [[c, 'verteilung-halb'], [n + c, '1x1-addiert']]) }, hF, { bild: RB(n, ['x', c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 6), k = kind(), von = `${a} · (x + ${c})`;
      return fehlersuche(rechnung(k, von, t(a, 'x', c, '')), von, t(a, 'x', c, ''), t(a, 'x', a * c, ''), 'verteilung-halb', [[t(a * c, 'x'), 'term-ungleichartig'], [t(a, 'x', a + c, ''), '1x1-addiert']], hF, { bild: RB(a, ['x', c]) }); },
  ]);
  const hG = H('G', 'Nimm den Faktor mit jedem Glied in der Klammer mal. Ein Minus vor dem Faktor gehört zum Faktor.', ['3 · (2x + 5) = 6x + 15 und −2 · (x + 4) = −2x − 8.', '4 · (3x + 10) = 12x + 40 und −5 · (x + 1) = −5x − 5.'], 'Zeichne vom Faktor einen Bogen zu jedem Glied. Bestimme bei jedem Bogen erst das Vorzeichen.');
  const hTeil = (n) => H(n, 'Beim Teilen wird jedes Glied in der Klammer durch die Zahl geteilt.', ['(6x + 8) : 2 = 3x + 4.', '(10x + 15) : 5 = 2x + 3.'], 'Teile erst das erste Glied, dann das zweite Glied. Achte bei jedem Glied auf das Vorzeichen.');
  S(A1, 'G', [
    () => { const a = zz(2, 7), b = zz(2, 6), c = zz(2, 9), aus = `${a} · (${b}x + ${c})`;
      return term(Z('Multipliziere aus.', aus), t(a * b, 'x', a * c, ''), X, [[t(a * b, 'x', c, ''), 'verteilung-halb'], [t(a + b, 'x', a + c, ''), '1x1-addiert'], [t(b, 'x', a * c, ''), 'verteilung-halb']], hG, { bild: RB(a, [`${b}x`, c]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 8), c = zz(2, 9), aus = `−${a} · (x + ${c})`;
      return term(Z('Multipliziere aus.', aus), t(-a, 'x', -a * c, ''), X, [[t(-a, 'x', a * c, ''), 'vorzeichen-vergessen'], [t(-a, 'x', c, ''), 'verteilung-halb'], [t(-a, 'x', -c, ''), 'verteilung-halb'], [t(a, 'x', a * c, ''), 'vorzeichen-vergessen']], hG, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6), aus = `${a} · (${b}x − ${c}y)`;
      return term(Z('Multipliziere aus.', aus), t(a * b, 'x', -a * c, 'y'), XY, [[t(a * b, 'x', -c, 'y'), 'verteilung-halb'], [t(a * b, 'x', a * c, 'y'), 'sub-addiert'], [t(a * b - a * c, 'xy'), 'term-ungleichartig']], hG, { nachweis: AUS(aus) }); },
    () => { const d = zz(2, 6), a = zz(2, 5), b = zz(2, 7), aus = `(${a * d}x + ${b * d}) : ${d}`;
      return term(Z('Teile die Summe durch die Zahl.', aus), t(a, 'x', b, ''), X, [[t(a, 'x', b * d, ''), 'verteilung-halb'], [t(a * d, 'x', b, ''), 'verteilung-halb']], hTeil('G'), { bild: TF(['?', '?'], [d], [[`${a * d}x`, `${b * d}`]]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 4), c = zz(2, 7);
      return term(Z('Das Rechteck besteht aus zwei Feldern.', 'Gib den Flächeninhalt des ganzen Rechtecks an.', 'Schreibe den Term ohne Klammer.'), t(a * b, 'x', a * c, ''), X, [[t(a * b, 'x', c, ''), 'verteilung-halb'], [t(2 * b, 'x', 2 * a + 2 * c, ''), 'umfang-flaeche-verwechselt']],
        H('G', 'Der Flächeninhalt eines Rechtecks ist Höhe mal Breite. Rechne beide Felder einzeln aus und addiere.', ['Höhe 3, Breiten 2x und 5: Die Felder haben die Flächen 6x und 15.', 'Höhe 4, Breiten 3x und 10: Die Felder haben die Flächen 12x und 40.'], 'Berechne erst die Fläche vom linken Feld. Berechne dann die Fläche vom rechten Feld. Addiere beide.'), { bild: RB(a, [`${b}x`, c]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const a = zz(2, 7), c = zz(2, 8), k = kind(), von = `−${a} · (x − ${c})`, falsch = t(-a, 'x', -a * c, '');
      return fehlersuche(rechnung(k, von, falsch), von, falsch, t(-a, 'x', a * c, ''), 'minus-mal-minus', [[t(-a, 'x', -c, ''), 'verteilung-halb'], [t(a, 'x', -a * c, ''), 'vorzeichen-vergessen']], hG); },
  ]);
  const hM = H('M', 'Distributivgesetz: Der Faktor wird mit jedem Glied in der Klammer multipliziert. Bestimme bei jedem Teilprodukt zuerst das Vorzeichen.', null, 'Schreibe jedes Teilprodukt einzeln auf: Faktor mal erstes Glied, Faktor mal zweites Glied. Fasse erst danach zusammen.');
  S(A1, 'M', [
    () => { const a = zz(2, 7), b = zz(2, 6), c = zz(2, 9), aus = `−${a} · (${b}x − ${c})`;
      return term(`Multipliziere aus: ${aus}`, t(-a * b, 'x', a * c, ''), X, [[t(-a * b, 'x', -a * c, ''), 'minus-mal-minus'], [t(-a * b, 'x', -c, ''), 'verteilung-halb'], [t(a * b, 'x', -a * c, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), c = zz(2, 7), aus = `${a}x · (${b}x + ${c})`;
      return term(`Multipliziere aus: ${aus}`, t(a * b, 'x²', a * c, 'x'), X, [[t(a * b, 'x', a * c, 'x'), 'quadrat-verdoppelt'], [t(a * b, 'x²', c, ''), 'verteilung-halb'], [t(a * b, 'x²', a * c, ''), 'verteilung-halb']], hM, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const d = zz(2, 6), a = zz(2, 5), b = zz(2, 7), aus = `(${a * d}x − ${b * d}) : (−${d})`;
      return term(`Teile die Differenz durch die Zahl: ${aus}`, t(-a, 'x', b, ''), X, [[t(-a, 'x', -b, ''), 'minus-mal-minus'], [t(a, 'x', -b, ''), 'vorzeichen-vergessen'], [t(-a, 'x', -b * d, ''), 'verteilung-halb']], H('M', 'Beim Teilen wird jedes Glied der Klammer geteilt. Minus geteilt durch Minus ergibt Plus.', null, 'Teile erst das erste Glied, dann das zweite. Bestimme jedes Mal zuerst das Vorzeichen.'), { nachweis: AUS(aus) }); },
    () => { const k = zz(0, 2), a = zz(1, 4), b = zz(1, 5), f = `${k},5`, w = k + 0.5, aus = `${f} · (${2 * a}x − ${2 * b})`;
      return term(`Multipliziere aus: ${aus}`, t(w * 2 * a, 'x', -w * 2 * b, ''), X, [[t(w * 2 * a, 'x', -2 * b, ''), 'verteilung-halb'], [t(w * 2 * a, 'x', w * 2 * b, ''), 'sub-addiert']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), c = zz(2, 7);
      return term('Gib den Flächeninhalt des ganzen Rechtecks an. Schreibe den Term ohne Klammer.', t(a, 'x²', a * c, 'x'), X, [[t(a, 'x²', c, ''), 'verteilung-halb'], [t(a, 'x²', a * c, ''), 'verteilung-halb'], [t(2 * a + 2, 'x', 2 * c, ''), 'umfang-flaeche-verwechselt']],
        H('M', 'Flächeninhalt ist Höhe mal Breite. Die Breite ist hier eine Summe.', null, 'Schreibe erst das Produkt mit Klammer auf. Multipliziere dann die Höhe mit jedem Glied der Breite.'), { hoch: 2, bild: RB(`${a}x`, ['x', c]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const d = zz(2, 6), a = zz(2, 5), b = zz(2, 7), k = kind(), von = `(${a * d}x + ${b * d}) : ${d}`, falsch = t(a, 'x', b * d, '');
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, t(a, 'x', b, ''), 'verteilung-halb', [[t(a * d, 'x', b, ''), 'verteilung-halb'], [t(a + b, 'x'), 'term-ungleichartig']], hTeil('M')); },
  ]);
  const hE = H('E', 'Multipliziere den Faktor mit jedem Glied der Klammer. Bestimme das Vorzeichen jedes Teilprodukts, bevor du rechnest.');
  S(A1, 'E', [
    () => { const n = zz(2, 3), d = n + 1, p = zz(1, 4), q = zz(1, 5), aus = `${n}⁄${d} · (${d * p}x − ${d * q}y)`;
      return term(`Multipliziere aus: ${aus}`, t(n * p, 'x', -n * q, 'y'), XY, [[t(n * p, 'x', -d * q, 'y'), 'verteilung-halb'], [t(n * p, 'x', n * q, 'y'), 'sub-addiert']], hE, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 5), d = zz(2, 6), aus = `−${a}x · (${b}x − ${c}y + ${d})`;
      return term(`Multipliziere aus: ${aus}`, `−${a * b}x² + ${a * c}xy − ${a * d}x`, XY, [[`−${a * b}x² − ${a * c}xy + ${a * d}x`, 'minus-mal-minus'], [`−${a * b}x² − ${c}y + ${d}`, 'verteilung-halb'], [`−${a * b}x² + ${a * c}xy − ${a * d}`, 'verteilung-halb']], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(3, 7), b = zz(2, 6), c = zz(2, a - 1), d = zz(2, 6), aus = `${a} · (x + ${b}) − ${c} · (x − ${d})`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(a - c, 'x', a * b + c * d, ''), X, [[t(a - c, 'x', a * b - c * d, ''), 'minus-mal-minus'], [t(a - c, 'x', b + d, ''), 'verteilung-halb'], [t(a + c, 'x', a * b - c * d, ''), 'vorzeichen-vergessen']], hE, { nachweis: AUS(aus) }); },
    () => { const f = zz(2, 6), b = zz(2, 5), c = zz(2, 7);
      return luecken(Z('Ergänze den Faktor vor der Klammer.', `{{a}} · (${b}x − ${c}) = −${f * b}x + ${f * c}`), { a: lk(-f, [[f, 'vorzeichen-vergessen'], [-f * b, 'verteilung-halb']]) }, H('E', 'Vergleiche das erste Glied links und rechts: Womit wurde es multipliziert? Prüfe den Faktor am zweiten Glied.'), { nachweis: LUECKEN }); },
    () => { const d = zz(2, 5), a = zz(2, 4), b = zz(2, 5), c = zz(1, 4), aus = `(${a * d}x² − ${b * d}x + ${c * d}) : (−${d})`;
      return term(`Teile die Summe durch die Zahl: ${aus}`, `−${a === 1 ? '' : a}x² + ${b}x − ${c}`, X, [[`−${a}x² − ${b}x + ${c}`, 'minus-mal-minus'], [`${a}x² − ${b}x + ${c}`, 'vorzeichen-vergessen'], [`−${a}x² + ${b * d}x − ${c * d}`, 'verteilung-halb']], hE, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), c = zz(2, 7), zu = `−${a} · (${b}x − ${c})`;
      return gw(`Kreuze alle Terme an, die zu ${zu} gleichwertig sind.`, zu, [t(-a * b, 'x', a * c, ''), `${a * c} − ${a * b}x`, `${a} · (${c} − ${b}x)`], [[t(-a * b, 'x', -a * c, ''), 'minus-mal-minus'], [t(-a * b, 'x', c, ''), 'verteilung-halb'], [t(a * b, 'x', -a * c, ''), 'vorzeichen-vergessen']], hE); },
  ]);

  // ================= A2: ausklammern =================
  const h2F = H('F', 'Du schreibst die Summe als Malaufgabe mit Klammer. Der gemeinsame Faktor steht vor der Klammer.', ['6x + 8 = 2 · (3x + 4). Denn 2 · 3x = 6x und 2 · 4 = 8.', '10x + 15 = 5 · (2x + 3). Denn 5 · 2x = 10x und 5 · 3 = 15.'], 'Schau ins Bild: Die Höhe ist der Faktor vor der Klammer. Teile jede Fläche durch die Höhe.');
  S(A2, 'F', [
    () => { const a = zz(2, 6), b = zz(2, 4), c = zz(2, 5);
      return luecken(Z('Schreibe mit Klammer.', `${a * b}x + ${a * c} = ${a} · ({{a}}x + {{b}})`), { a: lk(b, [[a * b, 'verteilung-halb']]), b: lk(c, [[a * c, 'verteilung-halb']]) }, h2F, { bild: TF(['?', '?'], [a], [[`${a * b}x`, `${a * c}`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 7), c = zz(2, 6);
      return luecken(Z('Schreibe mit Klammer.', `${a}x + ${a * c} = {{a}} · (x + ${c})`), { a: lk(a, [[a * c, 'verteilung-halb']]) }, h2F, { bild: TF(['x', c], ['?'], [[`${a}x`, `${a * c}`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 6), zu = t(a, 'x', a * c, '');
      return gw(Z('Schreibe mit Klammer.', zu), zu, `${a} · (x + ${c})`, [[`${a} · (x + ${a * c})`, 'verteilung-halb'], [`${a} · (${a}x + ${c})`, 'verteilung-halb']], h2F, { bild: RB(a, ['x', c], [`${a}x`, `${a * c}`]) }, { produkt: true }); },
    () => { const c = zz(2, 9);
      return luecken(Z('Schreibe mit Klammer.', `x² + ${c}x = x · (x + {{a}})`), { a: lk(c, [[1, 'ausklammern-eins-vergessen']]) }, H('F', 'Auch x kann der gemeinsame Faktor sein. Er steht dann vor der Klammer.', ['x² + 4x = x · (x + 4). Denn x · x = x² und x · 4 = 4x.', 'x² + 10x = x · (x + 10). Denn x · x = x² und x · 10 = 10x.'], 'Schau ins Bild: Die Höhe ist x. Teile jede Fläche durch x.'), { bild: TF(['x', '?'], ['x'], [['x²', `${c}x`]]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), c = zz(2, 6), k = kind(), von = t(a, 'x', a * c, ''), falsch = `${a} · (x + ${a * c})`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `${a} · (x + ${c})`, 'verteilung-halb', [[`${a} · (${a}x + ${c})`, 'verteilung-halb']], h2F, { bild: RB(a, ['x', c], [`${a}x`, `${a * c}`]) }); },
    () => { const d = zz(2, 5), a = zz(2, 4), b = zz(2, 5), zu = `(${a * d}x + ${b * d}) : ${d}`;
      if (ggt(a, b) !== 1) return null;
      return gw(Z(`Das Rechteck hat den Flächeninhalt ${a * d}x + ${b * d}.`, `Es ist ${d} hoch.`, 'Wähle den Term für die Breite.'), zu, t(a, 'x', b, ''), [[t(a * d, 'x', b, ''), 'verteilung-halb'], [t(a, 'x', b * d, ''), 'verteilung-halb']], h2F, { bild: TF(['?', '?'], [d], [[`${a * d}x`, `${b * d}`]]) }, { verdeckt: true }); },
  ]);
  const h2G = H('G', 'Ausklammern: Suche eine Zahl oder Variable, die in jedem Glied steckt. Schreibe sie vor die Klammer und teile jedes Glied durch sie.', ['6x + 9 = 3 · (2x + 3).', '10x + 15 = 5 · (2x + 3).'], 'Suche die größte Zahl, durch die du beide Glieder teilen kannst. Mache am Ende die Rechnung rückwärts: Multipliziere aus.');
  S(A2, 'G', [
    () => { const a = zz(2, 7), b = zz(2, 5), c = zz(2, 7), aus = t(a * b, 'x', a * c, '');
      if (ggt(b, c) !== 1) return null;
      return term(Z('Klammere die größte Zahl aus.', aus), `${a} · (${b}x + ${c})`, X, [[`${a} · (${b}x + ${a * c})`, 'verteilung-halb'], [`${a} · (${a * b}x + ${c})`, 'verteilung-halb']], h2G, { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const a = zz(2, 7), b = zz(2, 5), c = zz(2, 7);
      if (ggt(b, c) !== 1) return null;
      return luecken(Z('Klammere aus.', `${a * b}x − ${a * c} = ${a} · ({{a}}x − {{b}})`), { a: lk(b, [[a * b, 'verteilung-halb']]), b: lk(c, [[a * c, 'verteilung-halb']]) }, h2G, { nachweis: LUECKEN }); },
    () => { const c = zz(2, 9), aus = `x² + ${c}x`;
      return term(Z('Klammere x aus.', aus), `x · (x + ${c})`, X, [[`x · (x + ${c}x)`, 'verteilung-halb'], [`x · (${c}x)`, 'ausklammern-eins-vergessen']], H('G', 'Steckt x in jedem Glied, kannst du x ausklammern. Aus x² wird dabei x.', ['x² + 4x = x · (x + 4).', 'x² + 10x = x · (x + 10).'], 'Schau ins Bild: Die Höhe ist x. Teile jede Fläche durch x.'), { form: 'ausgeklammert', hoch: 2, bild: TF(['?', '?'], ['x'], [['x²', `${c}x`]]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 7), aus = t(a * b, 'x', a * c, 'y');
      if (ggt(b, c) !== 1) return null;
      return term(Z('Klammere die größte Zahl aus.', aus), `${a} · (${b}x + ${c}y)`, XY, [[`${a} · (${b}x + ${a * c}y)`, 'verteilung-halb'], [`${a} · (${a * b}x + ${c}y)`, 'verteilung-halb']], h2G, { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const d = zz(2, 6), a = zz(2, 4), b = zz(2, 7), aus = `(${a * d}x + ${b * d}) : ${d}`;
      return term(Z(`Das Rechteck hat den Flächeninhalt ${a * d}x + ${b * d}.`, `Es ist ${d} hoch.`, 'Gib den Term für die Breite an.'), t(a, 'x', b, ''), X, [[t(a * d, 'x', b, ''), 'verteilung-halb'], [t(a, 'x', b * d, ''), 'verteilung-halb']], H('G', 'Fläche geteilt durch Höhe ergibt die Breite. Teile jedes Glied durch die Höhe.', ['Fläche 6x + 8, Höhe 2: Die Breite ist 3x + 4.', 'Fläche 10x + 15, Höhe 5: Die Breite ist 2x + 3.'], 'Schau ins Bild: Teile die Fläche in jedem Feld durch die Höhe.'), { bild: TF(['?', '?'], [d], [[`${a * d}x`, `${b * d}`]]), nachweis: AUS(aus, true) }); },
    () => { const a = zz(2, 9), k = kind(), von = `${a}x + ${a}`, falsch = `${a} · x`;
      return fehlersuche(rechnung(k, von, falsch), von, falsch, `${a} · (x + 1)`, 'ausklammern-eins-vergessen', [[`${a} · (x + ${a})`, 'verteilung-halb']], H('G', 'Teilst du ein Glied durch sich selbst, bleibt 1 übrig. Die 1 muss in der Klammer stehen.', ['3x + 3 = 3 · (x + 1), denn 3 · 1 = 3.', '7x + 7 = 7 · (x + 1), denn 7 · 1 = 7.'], 'Multipliziere die Antwort wieder aus. Vergleiche mit dem Term am Anfang.'), { bild: RB(a, ['x', 1], [`${a}x`, `${a}`]) }); },
  ]);
  const h2M = H('M', 'Klammere den größten gemeinsamen Faktor aus: die größte gemeinsame Zahl und jede Variable, die in allen Gliedern vorkommt.', null, 'Zerlege jedes Glied in Faktoren. Was in allen Gliedern steht, kommt vor die Klammer. Prüfe durch Ausmultiplizieren.');
  S(A2, 'M', [
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 7), aus = t(a * b, 'x²', a * c, 'x');
      if (ggt(b, c) !== 1) return null;
      return term(`Klammere so viel wie möglich aus: ${aus}`, `${a}x · (${b}x + ${c})`, X, [[`${a}x · (${b}x + ${a * c})`, 'verteilung-halb'], [`${a}x · (${b}x² + ${c})`, 'verteilung-halb']], h2M, { form: 'ausgeklammert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 7), aus = `${a * b}ab + ${a * c}a`;
      if (ggt(b, c) !== 1) return null;
      return term(`Klammere so viel wie möglich aus: ${aus}`, `${a}a · (${b}b + ${c})`, AB, [[`${a}a · (${b}b + ${a * c})`, 'verteilung-halb'], [`${a}a · (${b}ab + ${c})`, 'verteilung-halb']], h2M, { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const f = zz(2, 6), b = zz(2, 5), c = zz(2, 7);
      return luecken(Z('Ergänze den Faktor vor der Klammer.', `{{a}}x · (${b}x − ${c}) = ${f * b}x² − ${f * c}x`), { a: lk(f, [[f * b, 'verteilung-halb'], [f * c, 'verteilung-halb']]) }, H('M', 'Teile ein Glied der Summe durch das passende Glied in der Klammer.', null, 'Vergleiche das erste Glied rechts mit dem ersten Glied in der Klammer. Prüfe dein Ergebnis am zweiten Glied.'), { nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), b = zz(2, 4), c = zz(2, 5), d = zz(2, 6), aus = `${a * b}x + ${a * c}y − ${a * d}`;
      if (ggt(ggt(b, c), d) !== 1) return null;
      return term(`Klammere die größte Zahl aus: ${aus}`, `${a} · (${b}x + ${c}y − ${d})`, XY, [[`${a} · (${b}x + ${c}y − ${a * d})`, 'verteilung-halb'], [`${a} · (${b}x + ${c}y + ${d})`, 'vorzeichen-vergessen']], h2M, { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(2, 7), aus = `(${a * b}x² + ${a * c}x) : (${a}x)`;
      return term(`Ein Rechteck hat den Flächeninhalt ${a * b}x² + ${a * c}x und die Höhe ${a}x. Gib den Term für die Breite an.`, t(b, 'x', c, ''), X, [[t(b, 'x', a * c, ''), 'verteilung-halb'], [t(b, 'x²', c, 'x'), 'verteilung-halb'], [t(a * b, 'x', c, ''), 'verteilung-halb']], H('M', 'Fläche geteilt durch Höhe ergibt die Breite. Das ist dasselbe wie Ausklammern der Höhe.', null, 'Schreibe die Fläche als Produkt: Höhe mal Klammer. In der Klammer steht die Breite.'), { bild: TF(['?', '?'], [`${a}x`], [[`${a * b}x²`, `${a * c}x`]]), nachweis: AUS(aus, true) }); },
    () => { const a = wahl2(), b = a[1], c = a[2], g = a[0];
      return auswahl(`Der Term ${g * b}x² + ${g * c}x soll vollständig ausgeklammert werden. Wähle den passenden Term.`, [opt(`${g}x · (${b}x + ${c})`, true), opt(`${g} · (${b}x² + ${c}x)`, false, 'term-nicht-faktorisiert'), opt(`x · (${g * b}x + ${g * c})`, false, 'term-nicht-faktorisiert'), opt(`${g}x · (${b}x + ${g * c})`, false, 'verteilung-halb')], H('M', 'Vollständig ausgeklammert heißt: In der Klammer gibt es keinen gemeinsamen Faktor mehr.', null, 'Prüfe bei jedem Term die Klammer: Lässt sich dort noch eine Zahl oder x ausklammern?'), { nachweis: FREI(`größter gemeinsamer Faktor ${g}x`) }); },
  ]);
  const h2E = H('E', 'Klammere den größten gemeinsamen Faktor aus. Klammerst du eine negative Zahl aus, dreht sich jedes Vorzeichen in der Klammer um.');
  S(A2, 'E', [
    () => { const a = zz(2, 7), b = zz(2, 5), c = zz(2, 7), aus = `−${a * b}x + ${a * c}`;
      if (ggt(b, c) !== 1) return null;
      return term(`Klammere −${a} aus: ${aus}`, `−${a} · (${b}x − ${c})`, X, [[`−${a} · (${b}x + ${c})`, 'vorzeichen-vergessen'], [`−${a} · (${b}x − ${a * c})`, 'verteilung-halb']], h2E, { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 5), aus = `${a * b}x³ − ${a * c}x² + ${a}x`;
      if (ggt(b, c) !== 1) return null;
      return term(`Klammere so viel wie möglich aus: ${aus}`, `${a}x · (${b}x² − ${c}x + 1)`, X, [[`${a}x · (${b}x² − ${c}x)`, 'ausklammern-eins-vergessen'], [`${a}x · (${b}x² − ${c}x + ${a})`, 'verteilung-halb']], h2E, { form: 'ausgeklammert', hoch: 3, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(2, 5), aus = `${a * b}a²b − ${a * c}ab²`;
      if (ggt(b, c) !== 1) return null;
      return term(`Klammere so viel wie möglich aus: ${aus}`, `${a}ab · (${b}a − ${c}b)`, AB, [[`${a}ab · (${b}a − ${a * c}b)`, 'verteilung-halb'], [`${a}ab · (${b}a + ${c}b)`, 'vorzeichen-vergessen']], h2E, { form: 'ausgeklammert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const k = kind();
      return auswahl(`${k} behauptet: „Die Summe von drei aufeinanderfolgenden natürlichen Zahlen ist immer durch 3 teilbar.“ Wähle die Begründung, die für alle Zahlen gilt.`, [opt('n + (n + 1) + (n + 2) = 3n + 3 = 3 · (n + 1). Der Faktor 3 lässt sich ausklammern.', true), opt('4 + 5 + 6 = 15, und 15 ist durch 3 teilbar. Also stimmt es immer.', false), opt('n + (n + 1) + (n + 2) = 3n + 3. Das ist nur für gerade n durch 3 teilbar.', false), opt('Die Behauptung stimmt nicht, denn 1 + 2 + 4 = 7.', false)], H('E', 'Ein Beispiel ist keine Begründung für alle Zahlen. Schreibe die drei Zahlen mit einer Variable und klammere aus.'), { nachweis: FREI('n + (n + 1) + (n + 2) = 3n + 3 = 3 · (n + 1)') }); },
    () => { const b = zz(2, 9), c = zz(2, 9), aus = `x · (a + ${b}) + ${c} · (a + ${b})`;
      return term(`Die Klammer ist der gemeinsame Faktor. Klammere sie aus: ${aus}`, `(a + ${b}) · (x + ${c})`, ['a', 'x'], [[`(a + ${b}) · x + ${c}`, 'verteilung-halb'], [`(a + ${b}) · ${c}x`, 'term-ungleichartig']], H('E', 'Behandle die ganze Klammer wie eine einzige Variable. Was bleibt von jedem Glied übrig, wenn du durch die Klammer teilst?'), { form: 'faktorisiert', nachweis: AUS(aus) }); },
    () => { const a = zz(2, 7), c = zz(2, 7), k = kind(), von = `−${a}x + ${a * c}`, falsch = `−${a} · (x + ${c})`;
      return fehlersuche(`${k} rechnet: ${von} = ${falsch}. Beurteile die Rechnung.`, von, falsch, `−${a} · (x − ${c})`, 'vorzeichen-vergessen', [[`−${a} · (x − ${a * c})`, 'verteilung-halb'], [`${a} · (x − ${c})`, 'vorzeichen-vergessen']], h2E); },
  ]);
}
// Größter gemeinsamer Faktor g mit teilerfremden Resten b und c.
function wahl2() { for (;;) { const g = zz(2, 6), b = zz(2, 5), c = zz(2, 7); if (ggt(b, c) === 1) return [g, b, c]; } }
