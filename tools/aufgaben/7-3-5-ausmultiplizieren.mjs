// Aufgaben zu 7.3.5 „Ausmultiplizieren“ (Lernziele D1, D2) nach ADR 0061.
// D1: Faktor mal Klammer ausmultiplizieren. D2: ausmultiplizieren und zusammenfassen, Gleichwertigkeit prüfen.
// Grilling mit Nils (2026-11-30): F rechnet am Rechteckbild mit Malpunkt („Schreibe ohne Klammer“), das Wort ausmultiplizieren gibt es ab G,
// Distributivgesetz und gleichwertig ab M. Ausklammern gibt es nur auf E: zwei der sechs E-Aufgaben in D2.
// Auf M und E ist je eine von sechs Aufgaben eine Heftaufgabe.
// Typischer Fehler: Nur das erste Glied in der Klammer wird multipliziert (3 · (x + 4) = 3x + 4).

import { S, H, Z, zz, kind, opt, auswahl, luecken, term, lk, t, tm, gw, fehlersuche, FREI, LUECKEN, SB, SBR, RB } from './7-3-terme.mjs';

const D1 = '7.3.5-D1', D2 = '7.3.5-D2';
const X = ['x'], AB = ['a', 'b'], XY = ['x', 'y'];
const AUS = (aus, verdeckt) => [{ art: 'term', aus, ...(verdeckt ? { verdeckt: true } : {}) }];
const rechnung = (name, von, nach) => Z(`${name} rechnet: ${von} = ${nach}.`, 'Beurteile die Rechnung.');
const k2 = (n) => String(n).replace('.', ',');

export function ausmultiplizieren() {
  // ================= D1: ausmultiplizieren =================
  const hF = H('F', 'Die Zahl vor der Klammer wird mit jedem Teil in der Klammer malgenommen.', ['2 · (x + 4) ist 2 · x + 8. Beide Teile des Rechtecks zählen.', '5 · (x + 2) ist 5 · x + 10. Beide Teile des Rechtecks zählen.'], 'Schau ins Bild: Das Rechteck hat zwei Teile. Rechne für jeden Teil Höhe mal Breite.');
  S(D1, 'F', [
    () => { const a = zz(2, 5), c = zz(2, 4);
      return luecken(Z('Schreibe ohne Klammer.', `${a} · (x + ${c}) = ${a} · x + {{a}}`), { a: lk(a * c, [[c, 'verteilung-halb'], [a + c, '1x1-addiert']]) }, hF, { bild: RB(a, ['x', c], [`${a} · x`, '?']), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), c = zz(2, 4);
      return luecken(Z('Schreibe ohne Klammer.', `${a} · (x + ${c}) = {{a}} · x + {{b}}`), { a: lk(a, [[1, 'verteilung-halb']]), b: lk(a * c, [[c, 'verteilung-halb'], [a + c, '1x1-addiert']]) }, hF, { bild: RB(a, ['x', c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), c = zz(2, 4), aus = `${a} · (x + ${c})`;
      if (a + c === a * c) return null;
      return gw(Z('Schreibe ohne Klammer.', aus), aus, tm(a, 'x', a * c, ''), [[tm(a, 'x', c, ''), 'verteilung-halb'], [tm(a, 'x', a + c, ''), '1x1-addiert']], hF, { bild: RB(a, ['x', c]) }); },
    () => { const c = zz(2, 9);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `2 · (x + ${c}) = x + ${c} + x + ${c} = {{a}} · x + {{b}}`), { a: lk(2, [[1, 'verteilung-halb']]), b: lk(2 * c, [[c, 'verteilung-halb']]) }, H('F', '2 · (x + 3) heißt: Die Klammer kommt zweimal vor.', ['2 · (x + 1) ist x + 1 + x + 1. Das ist 2 · x + 2.', '2 · (x + 10) ist x + 10 + x + 10. Das ist 2 · x + 20.'], 'Schau ins Bild: Beide Reihen sind gleich. Zähle die Stücke x und rechne die Zahlen zusammen.'), { bild: SBR([null, ['x', c]], [null, ['x', c]]), nachweis: LUECKEN }); },
    () => { const n = zz(2, 3), c = zz(2, 5), k = kind();
      return luecken(Z('Ein Heft kostet x Euro.', `Ein Stift kostet ${c} Euro.`, `${k} kauft ${n} Hefte und ${n} Stifte.`, 'Ergänze den Term für den Preis.', `${n} · (x + ${c}) = {{a}} · x + {{b}}`), { a: lk(n, [[1, 'verteilung-halb']]), b: lk(n * c, [[c, 'verteilung-halb']]) }, hF, { bild: SBR(...Array.from({ length: n }, () => [null, ['x', c]])), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), c = zz(2, 4), k = kind(), von = `${a} · (x + ${c})`;
      return fehlersuche(rechnung(k, von, tm(a, 'x', c, '')), von, tm(a, 'x', c, ''), tm(a, 'x', a * c, ''), 'verteilung-halb', [[tm(a * c, 'x'), 'term-ungleichartig']], hF, { bild: RB(a, ['x', c]) }); },
  ]);
  const hG = H('G', 'Ausmultiplizieren: Nimm den Faktor vor der Klammer mit jedem Glied in der Klammer mal.', ['3 · (x + 5) = 3x + 15.', '4 · (2x + 10) = 8x + 40.'], 'Zeichne von dem Faktor einen Bogen zu jedem Glied in der Klammer. Rechne jeden Bogen als Malaufgabe.');
  S(D1, 'G', [
    () => { const a = zz(2, 9), c = zz(2, 9), aus = `${a} · (x + ${c})`;
      return term(Z('Multipliziere aus.', aus), t(a, 'x', a * c, ''), X, [[t(a, 'x', c, ''), 'verteilung-halb'], [t(a, 'x', a + c, ''), '1x1-addiert'], [t(a + a * c, 'x'), 'term-ungleichartig']], hG, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6);
      return luecken(Z('Multipliziere aus.', `${a} · (${b}x + ${c}) = {{a}}x + {{b}}`), { a: lk(a * b, [[b, 'verteilung-halb'], [a + b, '1x1-addiert']]), b: lk(a * c, [[c, 'verteilung-halb'], [a + c, '1x1-addiert']]) }, hG, { bild: RB(a, [`${b}x`, c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6), aus = `${a} · (${b}x − ${c})`;
      return term(Z('Multipliziere aus.', aus), t(a * b, 'x', -a * c, ''), X, [[t(a * b, 'x', -c, ''), 'verteilung-halb'], [t(a * b, 'x', a * c, ''), 'sub-addiert'], [t(a + b, 'x', -(a + c), ''), '1x1-addiert']], hG, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), c = zz(2, 9), aus = `(x + ${c}) · ${a}`;
      return term(Z('Multipliziere aus.', aus), t(a, 'x', a * c, ''), X, [[t(1, 'x', a * c, ''), 'verteilung-halb'], [t(a, 'x', c, ''), 'verteilung-halb']], H('G', 'Der Faktor darf auch hinter der Klammer stehen. Nimm ihn mit jedem Glied in der Klammer mal.', ['(x + 5) · 3 = 3x + 15.', '(x + 10) · 4 = 4x + 40.'], 'Stelle den Faktor in Gedanken vor die Klammer. Multipliziere dann aus.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), c = zz(2, 6);
      return term(Z('Das Rechteck besteht aus zwei Teilen.', 'Gib den Flächeninhalt des ganzen Rechtecks an.', 'Schreibe den Term ohne Klammer.'), t(a, 'x', a * c, ''), X, [[t(a, 'x', c, ''), 'verteilung-halb'], [t(2, 'x', 2 * a + 2 * c, ''), 'umfang-flaeche-verwechselt']], H('G', 'Der Flächeninhalt eines Rechtecks ist Höhe mal Breite. Rechne beide Teile einzeln aus und addiere.', ['Höhe 3, Breiten x und 5: Die Teile haben die Flächen 3x und 15.', 'Höhe 4, Breiten x und 10: Die Teile haben die Flächen 4x und 40.'], 'Berechne erst die Fläche vom linken Teil. Berechne dann die Fläche vom rechten Teil. Addiere beide.'), { bild: RB(a, ['x', c]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const a = zz(3, 9), c = zz(2, 9), k = kind(), von = `${a} · (x + ${c})`;
      return fehlersuche(rechnung(k, von, t(a, 'x', c, '')), von, t(a, 'x', c, ''), t(a, 'x', a * c, ''), 'verteilung-halb', [[t(a + a * c, 'x'), 'term-ungleichartig']], hG, { bild: RB(a, ['x', c]) }); },
  ]);
  const hM = H('M', 'Distributivgesetz: Der Faktor wird mit jedem Glied in der Klammer multipliziert. Bestimme bei jedem Produkt zuerst das Vorzeichen.', null, 'Schreibe jedes Teilprodukt einzeln auf: Faktor mal erstes Glied, Faktor mal zweites Glied.');
  S(D1, 'M', [
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6), aus = `−${a} · (${b}a − ${c})`;
      return term(`Multipliziere aus: ${aus}`, t(-a * b, 'a', a * c, ''), ['a'], [[t(-a * b, 'a', -a * c, ''), 'minus-mal-minus'], [t(-a * b, 'a', -c, ''), 'verteilung-halb'], [t(a * b, 'a', -a * c, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), c = zz(2, 6), aus = `${a}a · (${b}b + ${c})`;
      return term(`Multipliziere aus: ${aus}`, `${a * b}ab + ${a * c}a`, AB, [[`${a * b}ab + ${c}`, 'verteilung-halb'], [`${a * b}ab + ${a * c}`, 'sach-schritt-vergessen'], [`${a + b}ab + ${a + c}a`, '1x1-addiert']], hM, { nachweis: AUS(aus) }); },
    () => { const c = zz(2, 9), aus = `x · (x + ${c})`;
      return term(`Multipliziere aus: ${aus}`, `x² + ${c}x`, X, [[`2x + ${c}x`, 'quadrat-verdoppelt'], [`x² + ${c}`, 'verteilung-halb'], [`${c}x²`, 'term-ungleichartig']], hM, { hoch: 2, bild: RB('x', ['x', c]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 9), c = zz(2, 9);
      return auswahl(`Die Umformung ${a} · (x + ${c}) = ${a} · x + ${a} · ${c} nutzt ein Rechengesetz. Nenne das Gesetz.`, [opt('Distributivgesetz (Verteilungsgesetz)', true), opt('Kommutativgesetz (Vertauschungsgesetz)', false, 'begriffe-verwechselt'), opt('Punkt vor Strich', false, 'begriffe-verwechselt'), opt('Regel für Minusklammern', false)], H('M', 'Der Faktor wird auf beide Glieder der Klammer verteilt.', null, 'Überlege, welches Gesetz das „Verteilen“ im Namen trägt.'), { nachweis: FREI('Verteilen des Faktors auf die Summanden: Distributivgesetz') }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 6), k = kind(), von = `−${a} · (${b}a − ${c})`;
      return fehlersuche(`${k} rechnet: ${von} = ${t(-a * b, 'a', -a * c, '')}. Beurteile die Umformung.`, von, t(-a * b, 'a', -a * c, ''), t(-a * b, 'a', a * c, ''), 'minus-mal-minus', [[t(-a * b, 'a', -c, ''), 'verteilung-halb'], [t(a * b, 'a', a * c, ''), 'vorzeichen-vergessen']], hM); },
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 4), d = zz(2, 5), aus = `−${a}x · (${b}x − ${c}y + ${d})`;
      return term(`Im Heft: Multipliziere Schritt für Schritt aus: ${aus}. Gib das Ergebnis hier als Term ein.`, `−${a * b}x² + ${a * c}xy − ${a * d}x`, XY, [[`−${a * b}x² − ${a * c}xy + ${a * d}x`, 'minus-mal-minus'], [`−${a * b}x² − ${c}y + ${d}`, 'verteilung-halb'], [`−${a * b}x + ${a * c}xy − ${a * d}x`, 'quadrat-verdoppelt']], hM, { hoch: 2, nachweis: AUS(aus) }); },
  ]);
  const hE = 'Multipliziere den Faktor mit jedem Glied der Klammer: erst das Vorzeichen, dann die Zahlen, dann die Variablen.';
  S(D1, 'E', [
    () => { const a = zz(1, 4), b = zz(1, 4), aus = `1⁄2 · (${2 * a}a − ${2 * b}b)`;
      if (a === b) return null;
      return term(`Multipliziere aus: ${aus}`, t(a, 'a', -b, 'b'), AB, [[t(a, 'a', -2 * b, 'b'), 'verteilung-halb'], [t(4 * a, 'a', -4 * b, 'b'), 'begriffe-verwechselt'], [t(a, 'a', b, 'b'), 'sub-addiert']], H('E', 'Mal ein Halb heißt: jedes Glied halbieren.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 5), aus = `−x · (${a}x − ${b}y + 1)`;
      return term(`Multipliziere aus: ${aus}`, `−${a}x² + ${b}xy − x`, XY, [[`−${a}x² − ${b}xy − x`, 'minus-mal-minus'], [`−${a}x² + ${b}xy − 1`, 'verteilung-halb'], [`−${a}x² − ${b}y + 1`, 'verteilung-halb']], H('E', hE), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 4), aus = `(a − ${b}b) · (−${a}a)`;
      return term(`Multipliziere aus: ${aus}`, `−${a}a² + ${a * b}ab`, AB, [[`−${a}a² − ${a * b}ab`, 'minus-mal-minus'], [`−${a}a² − ${b}b`, 'verteilung-halb'], [`−${2 * a}a + ${a * b}ab`, 'quadrat-verdoppelt']], H('E', hE), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const f = zz(2, 5), a = zz(2, 4), b = zz(2, 5);
      return term(`Ergänze den fehlenden Faktor: ▢ · (${a}x − ${b}) = ${f * a}x² − ${f * b}x`, `${f}x`, X, [[String(f), 'variable-als-gegenstand'], [`${f}x²`, 'quadrat-verdoppelt'], [`${f * a}x`, 'sach-schritt-vergessen']], H('E', 'Vergleiche das erste Glied der Klammer mit dem ersten Glied des Ergebnisses: Womit wurde multipliziert?'), { hoch: 2, nachweis: AUS(`(${f * a}x² − ${f * b}x) : (${a}x − ${b})`, true) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), d = zz(2, 5), aus = `${a}ab · (${b}a − b + ${d})`;
      return term(`Im Heft: Multipliziere Schritt für Schritt aus: ${aus}. Gib das Ergebnis hier als Term ein.`, `${a * b}a²b − ${a}ab² + ${a * d}ab`, AB, [[`${a * b}a²b − b + ${d}`, 'verteilung-halb'], [`${a * b}a²b − ${a}ab + ${a * d}ab`, 'quadrat-verdoppelt'], [`${a * b}a²b + ${a}ab² + ${a * d}ab`, 'sub-addiert']], H('E', hE), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const c = zz(2, 6);
      return auswahl(`Begründe am Bild, warum x · (x + ${c}) = x² + ${c}x gilt.`, [opt(`Das ganze Rechteck hat den Flächeninhalt x · (x + ${c}). Die beiden Teile haben die Flächeninhalte x² und ${c}x.`, true), opt(`Das ganze Rechteck hat den Flächeninhalt x · (x + ${c}). Die beiden Teile haben die Flächeninhalte x² und ${c}.`, false, 'verteilung-halb'), opt(`Das Rechteck hat den Umfang x² + ${c}x.`, false, 'umfang-flaeche-verwechselt'), opt(`Für x = 1 haben beide Terme den Wert ${1 + c}. Das genügt als Begründung.`, false), opt(`Die Teile haben die Flächeninhalte 2x und ${c}x.`, false, 'quadrat-verdoppelt')], H('E', 'Berechne den Flächeninhalt auf zwei Wegen: als ein ganzes Rechteck und als Summe der beiden Teile.'), { bild: RB('x', ['x', c]), nachweis: FREI(`x · (x + ${c}) = x² + ${c}x am Rechteckbild`) }); },
  ]);

  // ================= D2: ausmultiplizieren und zusammenfassen =================
  const hF2 = H('F', 'Schreibe erst ohne Klammer. Fasse dann zusammen: die Stücke mit x für sich, die Zahlen für sich.', ['2 · (x + 1) + x ist 2 · x + 2 + x. Das ist 3 · x + 2.', '2 · (x + 5) + x ist 2 · x + 10 + x. Das ist 3 · x + 10.'], 'Zähle im Bild alle Stücke mit x. Rechne dann alle Zahlen zusammen.');
  S(D2, 'F', [
    () => { const c = zz(2, 5);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `2 · (x + ${c}) + x = 2 · x + ${2 * c} + x = {{a}} · x + {{b}}`), { a: lk(3, [[2, 'variable-als-gegenstand']]), b: lk(2 * c, [[c, 'verteilung-halb']]) }, hF2, { bild: SB(['x', c, 'x', c, 'x']), nachweis: LUECKEN }); },
    () => { const n = zz(2, 3), c = zz(2, 3), d = zz(1, 9);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `${n} · (x + ${c}) + ${d} = ${n} · x + {{a}} + ${d} = ${n} · x + {{b}}`), { a: lk(n * c, [[c, 'verteilung-halb']]), b: lk(n * c + d, [[c + d, 'verteilung-halb']]) }, hF2, { bild: SB([...Array.from({ length: n }, () => ['x', c]).flat(), d]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 3), c = zz(2, 4), aus = `2 · (x + ${c}) + ${a} · x`;
      return gw(Z('Schreibe ohne Klammer und fasse zusammen.', aus), aus, tm(a + 2, 'x', 2 * c, ''), [[tm(a + 2, 'x', c, ''), 'verteilung-halb'], [tm(a + 2 + 2 * c, 'x'), 'term-ungleichartig']], hF2, { bild: SB(['x', c, 'x', c, ...Array(a).fill('x')]) }, { fertig: true }); },
    () => { const a = zz(2, 5), c = zz(2, 4), v = zz(2, 4);
      return luecken(Z(`Rechne beide Terme für x = ${v} aus.`, `${a} · (${v} + ${c}) = {{a}}`, `${a} · ${v} + ${a * c} = {{b}}`), { a: lk(a * (v + c), [[a * v + c, 'klammer-ignoriert']]), b: lk(a * v + a * c, [[a * (v + a * c), 'punkt-vor-strich']]) }, H('F', 'Rechne im ersten Term zuerst die Klammer aus. Rechne im zweiten Term erst mal, dann plus.', ['2 · (3 + 4) ist 2 · 7 = 14. Und 2 · 3 + 8 ist 6 + 8 = 14.', '2 · (5 + 1) ist 2 · 6 = 12. Und 2 · 5 + 2 ist 10 + 2 = 12.'], 'Beide Terme haben denselben Wert. So siehst du: Der Term ohne Klammer stimmt.'), { bild: RB(a, ['x', c]), nachweis: LUECKEN }); },
    () => { const c = zz(1, 3), d = zz(4, 6);
      return luecken(Z('Schreibe ohne Klammer und fasse zusammen.', `2 · (x + ${c}) + 2 · (x + ${d})`, `= 2 · x + ${2 * c} + 2 · x + ${2 * d} = {{a}} · x + {{b}}`), { a: lk(4, [[2, 'sach-schritt-vergessen']]), b: lk(2 * c + 2 * d, [[c + d, 'verteilung-halb']]) }, hF2, { bild: SBR(['A', ['x', c, 'x', c]], ['B', ['x', d, 'x', d]]), nachweis: LUECKEN }); },
    () => { const c = zz(2, 5), k = kind(), von = `2 · (x + ${c}) + x`;
      return fehlersuche(rechnung(k, von, tm(3, 'x', c, '')), von, tm(3, 'x', c, ''), tm(3, 'x', 2 * c, ''), 'verteilung-halb', [[tm(3 + 2 * c, 'x'), 'term-ungleichartig']], hF2, { bild: SB(['x', c, 'x', c, 'x']) }); },
  ]);
  const hG2 = H('G', 'Multipliziere erst aus. Fasse dann gleichartige Glieder zusammen.', ['2 · (x + 5) + 3x = 2x + 10 + 3x = 5x + 10.', '4 · (x + 1) + 2x = 4x + 4 + 2x = 6x + 4.'], 'Nimm den Faktor mit jedem Glied in der Klammer mal. Fasse danach die Glieder mit x zusammen und die Zahlen zusammen.');
  S(D2, 'G', [
    () => { const a = zz(2, 5), c = zz(2, 6), b = zz(2, 6), aus = `${a} · (x + ${c}) + ${b}x`;
      return term(Z('Multipliziere aus und fasse zusammen.', aus), t(a + b, 'x', a * c, ''), X, [[t(a + b, 'x', c, ''), 'verteilung-halb'], [t(a + b + a * c, 'x'), 'term-ungleichartig']], hG2, { bild: RB(a, ['x', c]), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(1, 4), d = zz(2, 4), e = zz(2, 4);
      return luecken(Z('Multipliziere aus und fasse zusammen.', `${a} · (${b}x + ${c}) + ${d} · (x + ${e}) = ${a * b}x + ${a * c} + {{a}}x + {{b}} = {{c}}x + {{d}}`), { a: lk(d, [[1, 'verteilung-halb']]), b: lk(d * e, [[e, 'verteilung-halb']]), c: lk(a * b + d), d: lk(a * c + d * e, [[a * c + e, 'verteilung-halb']]) }, hG2, { nachweis: LUECKEN }); },
    () => { const a = zz(3, 6), b = zz(2, 4), c = zz(2, 6), d = zz(2, a * b - 2), aus = `${a} · (${b}x + ${c}) − ${d}x`;
      return term(Z('Multipliziere aus und fasse zusammen.', aus), t(a * b - d, 'x', a * c, ''), X, [[t(a * b - d, 'x', c, ''), 'verteilung-halb'], [t(a * b + d, 'x', a * c, ''), 'sub-addiert']], hG2, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), c = zz(2, 6), d = zz(2, 9), aus = `${a} · (x + ${c}) + ${d}`;
      return gw(Z('Wähle den Term mit demselben Wert.', aus), aus, t(a, 'x', a * c + d, ''), [[t(a, 'x', c + d, ''), 'verteilung-halb'], [t(a + a * c + d, 'x'), 'term-ungleichartig']], hG2, { bild: RB(a, ['x', c]) }); },
    () => { const a = zz(2, 6), c = zz(2, 6), v = zz(2, 5);
      return luecken(Z(`Rechne beide Terme für x = ${v} aus.`, `${a} · (${v} + ${c}) = {{a}}`, `${a} · ${v} + ${c} = {{b}}`, 'Die Werte sind verschieden.', 'Der zweite Term ist falsch ausmultipliziert.'), { a: lk(a * (v + c), [[a * v + c, 'klammer-ignoriert']]), b: lk(a * v + c, [[a * (v + c), 'punkt-vor-strich']]) }, H('G', 'Rechne im ersten Term zuerst die Klammer aus. Rechne im zweiten Term Punkt vor Strich.', ['2 · (3 + 4) = 2 · 7 = 14. Aber 2 · 3 + 4 = 6 + 4 = 10.', '5 · (1 + 2) = 5 · 3 = 15. Aber 5 · 1 + 2 = 5 + 2 = 7.'], 'Vergleiche die beiden Werte. Sind sie verschieden, haben die Terme nicht denselben Wert.'), { bild: RB(a, ['x', c]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 5), k = kind(), von = `${a} · (${b}x + ${c}) + x`;
      return fehlersuche(rechnung(k, von, t(a * b + 1, 'x', c, '')), von, t(a * b + 1, 'x', c, ''), t(a * b + 1, 'x', a * c, ''), 'verteilung-halb', [[t(a * b, 'x', a * c, ''), 'variable-als-gegenstand']], hG2, { bild: RB(a, [`${b}x`, c]) }); },
  ]);
  const hM2 = H('M', 'Multipliziere jede Klammer aus (Vorzeichen des Faktors beachten). Fasse dann gleichartige Glieder zusammen.', null, 'Steht ein Minus vor dem Faktor, gehört es zum Faktor, zum Beispiel −5 · (a − 2) = −5a + 10.');
  S(D2, 'M', [
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 5), d = zz(2, 5), e = zz(2, 4), aus = `${a} · (${b}a − ${c}) − ${d} · (a − ${e})`;
      if (a * b === d || d * e === a * c) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(a * b - d, 'a', d * e - a * c, ''), ['a'], [[t(a * b - d, 'a', -(a * c + d * e), ''), 'minus-mal-minus'], [t(a * b - d, 'a', -(a * c + e), ''), 'verteilung-halb'], [t(a * b + d, 'a', d * e - a * c, ''), 'sub-addiert']], hM2, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 4), c = zz(2, 4), d = zz(2, 4), aus = `−${a} · (x − ${b}y) + ${c} · (${d}x − y)`;
      if (c * d === a || a * b === c) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(c * d - a, 'x', a * b - c, 'y'), XY, [[t(c * d - a, 'x', -(a * b + c), 'y'), 'minus-mal-minus'], [t(c * d + a, 'x', a * b - c, 'y'), 'vorzeichen-vergessen']], hM2, { nachweis: AUS(aus) }); },
    () => { const c = zz(3, 9), d = zz(2, c - 1), aus = `x · (x + ${c}) − ${d}x`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, `x² + ${c - d === 1 ? '' : c - d}x`, X, [[`x² + ${c + d}x`, 'sub-addiert'], [t(2 + c - d, 'x'), 'quadrat-verdoppelt'], [`x² + ${c} − ${d}x`, 'verteilung-halb']], hM2, { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(2, 5), d = zz(1, a * b - 2), aus = `${a} · (${b}x − ${c}) − ${d}x`;
      return gw(`Wähle den Term, der zu ${aus} gleichwertig ist.`, aus, t(a * b - d, 'x', -a * c, ''), [[t(a * b - d, 'x', -c, ''), 'verteilung-halb'], [t(a * b + d, 'x', -a * c, ''), 'sub-addiert'], [t(a * b - d, 'x', a * c, ''), 'vorzeichen-vergessen']], H('M', 'Gleichwertige Terme haben für jede Einsetzung denselben Wert. Forme den Term um und vergleiche.', null, 'Multipliziere aus und fasse zusammen. Prüfe dein Ergebnis mit x = 1.')); },
    () => { const a = zz(2, 4), c = zz(1, 4), aus = `0,5 · (${2 * a + 4}a + ${2 * c}) − 1,5a`;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(a + 0.5, 'a', c, ''), ['a'], [[t(a + 0.5, 'a', 2 * c, ''), 'verteilung-halb'], [t(a + 3.5, 'a', c, ''), 'sub-addiert']], hM2, { nachweis: AUS(aus) }); },
    () => { const f = zz(3, 6), b = zz(2, 3), c = zz(2, 4), g = zz(5, 9), e = zz(2, 4), aus = `${f} · (${b}a − ${c}b) − ${b} · (a − ${g}b) + ${e}a`;
      const p = f * b - b + e, q = b * g - f * c;
      if (q === 0) return null;
      return term(`Im Heft: Multipliziere aus und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, t(p, 'a', q, 'b'), AB, [[t(p, 'a', -(b * g + f * c), 'b'), 'minus-mal-minus'], [t(f * b + b + e, 'a', q, 'b'), 'sub-addiert'], [t(p, 'a', g - f * c, 'b'), 'verteilung-halb']], hM2, { nachweis: AUS(aus) }); },
  ]);
  S(D2, 'E', [
    () => { const g = zz(2, 6), a = zz(2, 5), b = zz(2, 5), aus = `${g * a}a + ${g * b}`;
      if (a === b || (a % 2 === 0 && b % 2 === 0) || (a % 3 === 0 && b % 3 === 0)) return null;
      return term(`Klammere den größten gemeinsamen Faktor aus: ${aus}`, `${g} · (${a}a + ${b})`, ['a'], [[`${g} · (${a}a + ${g * b})`, 'verteilung-halb'], [`${g} · (${g * a}a + ${g * b})`, 'sach-schritt-vergessen'], [`${g * a} · (a + ${b})`, 'verteilung-halb']], H('E', 'Ausklammern ist die Umkehrung des Ausmultiplizierens: Suche den größten Faktor, der in beiden Gliedern steckt.'), { form: 'ausgeklammert', nachweis: AUS(aus) }); },
    () => { const g = zz(2, 5), a = zz(2, 5), b = zz(2, 5), aus = `${g * a}x² − ${g * b}x`;
      if (a === b || (a % 2 === 0 && b % 2 === 0) || (a % 3 === 0 && b % 3 === 0)) return null;
      return term(`Klammere so weit wie möglich aus: ${aus}`, `${g}x · (${a}x − ${b})`, X, [[`${g}x · (${a}x − ${g * b})`, 'verteilung-halb'], [`${g}x · (${a}x² − ${b})`, 'quadrat-verdoppelt'], [`${g}x · (${a} − ${b})`, 'sach-schritt-vergessen']], H('E', 'In beiden Gliedern steckt auch die Variable x als Faktor. Klammere Zahl und Variable aus.'), { form: 'ausgeklammert', hoch: 2, nachweis: AUS(aus) }); },
    () => { const f = zz(3, 6), b = zz(2, 3), c = zz(2, 5), e = zz(1, 6), aus = `${f} · (${b}x − 1) − ${b} · (x − ${c}) − (x + ${e})`;
      const p = f * b - b - 1, q = b * c - f - e;
      if (q === 0) return null;
      return term(`Multipliziere aus und fasse zusammen: ${aus}`, t(p, 'x', q, ''), X, [[t(p, 'x', -(b * c + f + e), ''), 'minus-mal-minus'], [t(p, 'x', b * c - f + e, ''), 'minusklammer-halb'], [t(p + 2, 'x', q, ''), 'vorzeichen-vergessen']], H('E', 'Ein Minus vor einer Klammer wirkt wie der Faktor −1. Arbeite Klammer für Klammer und fasse erst am Ende zusammen.'), { nachweis: AUS(aus) }); },
    () => { const g = zz(2, 3), a = zz(2, 5), aus = `${2 * g * 3}x − ${2 * g * 3 * a}`;
      return gw(`Wähle alle Terme, die zu ${aus} gleichwertig sind.`, aus, [`${6 * g} · (x − ${a})`, `${3 * g} · (2x − ${2 * a})`, `${2 * g} · (3x − ${3 * a})`], [[`${6 * g} · (x − ${6 * g * a})`, 'verteilung-halb'], [`−${6 * g} · (x + ${a})`, 'vorzeichen-vergessen'], [`${6 * g} · (x − ${a + 1})`, 'sach-schritt-vergessen']], H('E', 'Multipliziere jede Klammer wieder aus und vergleiche mit dem Ausgangsterm.')); },
    () => { const a = zz(2, 4), b = zz(2, 5), c = zz(2, 3), d = zz(2, 4), aus = `${a}x · (${c + 1}x − ${b}) − ${c} · (x² − ${d}x + 1)`;
      if (c * d === a * b) return null;
      const p = a * (c + 1) - c, q = c * d - a * b;
      return term(`Im Heft: Multipliziere aus und fasse zusammen: ${aus}. Gib das Ergebnis hier als Term ein.`, `${p}x² ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}x − ${c}`, X, [[`${p}x² − ${a * b + c * d}x − ${c}`, 'minus-mal-minus'], [`${p}x² ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}x + ${c}`, 'minus-mal-minus'], [`${a * (c + 1) + c}x² ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}x − ${c}`, 'sub-addiert']], H('E', 'Schreibe nach dem Ausmultiplizieren alle Glieder mit Vorzeichen in eine Zeile. Fasse x², x und Zahlen getrennt zusammen.'), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), c = zz(2, 6), k = kind();
      return auswahl(`${k} behauptet: „Die Terme ${a} · (x + ${c}) und ${a}x + ${a * c} sind gleichwertig.“ Wähle die beste Begründung.`, [opt(`Die Behauptung stimmt: Ausmultiplizieren ergibt ${a} · x + ${a} · ${c}, also ${a}x + ${a * c}.`, true), opt(`Die Behauptung stimmt: Für x = 1 haben beide Terme den Wert ${a * (1 + c)}. Ein Beispiel genügt als Beweis.`, false), opt(`Die Behauptung stimmt nicht: Richtig ist ${a}x + ${c}.`, false, 'verteilung-halb'), opt('Die Behauptung stimmt nicht: Ein Term mit Klammer und ein Term ohne Klammer sind nie gleichwertig.', false, 'klammer-ignoriert')], H('E', 'Ein Zahlenbeispiel kann eine Gleichwertigkeit nur widerlegen. Beweisen lässt sie sich durch Umformen.'), { nachweis: FREI(`${a} · (x + ${c}) = ${a}x + ${a * c} nach dem Distributivgesetz`) }); },
  ]);
}
