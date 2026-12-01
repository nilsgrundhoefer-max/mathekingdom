// Aufgaben zu 7.3.2 „Terme zusammenfassen“ (Lernziele A1, A2) nach ADR 0061.
// A1: gleichartige Glieder mit einer Variable. A2: mehrere Variablen und Terme an Figuren (Umfang).
// Grilling mit Nils (2026-11-30): F fasst am Streckenbild zusammen und füllt Lücken (3 · x), G tippt einfache Terme (4a + 7 + 2a),
// M rechnet mit negativen Vorzahlen, Dezimalzahlen und mehreren Variablen, E mit Brüchen als Vorzahlen, Quadraten und Fehlersuche.
// Typischer Fehler: Ungleichartiges wird zusammengefasst (3x + 4 = 7x, 3a + 2b = 5ab).

import { S, H, Z, zz, wahl, mische, kind, opt, auswahl, luecken, term, zuordnen, lk, t, tm, tf, gw, fehlersuche, FREI, LUECKEN, SB, FIG, RECHTECK, QUADRAT, DREIECK, LFORM, mehr, weg } from './7-3-terme.mjs';

const A1 = '7.3.2-A1', A2 = '7.3.2-A2';
const X = ['x'], AB = ['a', 'b'], XY = ['x', 'y'];
const AUS = (aus) => [{ art: 'term', aus }];
const HAUS = (wand, boden) => FIG([[0, 0], [4, 0], [4, 2.5], [2, 4], [0, 2.5]], [boden, wand, wand, wand, wand]);
const GLEICHSEITIG = (s) => FIG([[0, 0], [4, 0], [2, 2 * Math.sqrt(3)]], [s, s, s]);
const rechnung = (name, von, nach) => Z(`${name} rechnet: ${von} = ${nach}.`, 'Beurteile die Rechnung.');

export function zusammenfassen() {
  // ================= A1: gleichartige Glieder, eine Variable =================
  const hF = H('F', 'Zähle, wie oft x vorkommt. Schreibe diese Anzahl vor das x.', ['x + x ist 2 · x. Und 2 · x + 3 · x ist 5 · x.', 'x + x + x + x ist 4 · x. Und 4 · x + 2 · x ist 6 · x.'], 'Zähle im Bild alle Stücke mit x. Zahlen ohne x bleiben für sich stehen.');
  S(A1, 'F', [
    () => { const n = zz(3, 6);
      return luecken(Z('Fasse zusammen.', `${mehr(n, 'x').join(' + ')} = {{a}} · x`), { a: lk(n, [[1, 'variable-als-gegenstand']]) }, hF, { bild: SB(mehr(n, 'x'), '?'), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), b = zz(2, 4);
      if (a + b > 8 || a === b) return null;
      return luecken(Z('Fasse zusammen.', `${a} · x + ${b} · x = {{a}} · x`), { a: lk(a + b, [[a * b, 'vorzahlen-multipliziert']]) }, hF, { bild: SB(mehr(a + b, 'x'), '?'), nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9), aus = `${a} · x + ${b} · x + ${c}`;
      return gw(Z('Fasse zusammen.', aus), aus, tm(a + b, 'x', c, ''), [[tm(a + b + c, 'x'), 'term-ungleichartig'], [`${a + b} + x + ${c}`, 'term-aneinandergereiht']], hF, { bild: SB([...mehr(a + b, 'x'), c], '?') }, { fertig: true }); },
    () => { const a = zz(4, 7), b = zz(1, a - 2);
      return luecken(Z('Fasse zusammen.', `${a} · x − ${b} · x = {{a}} · x`), { a: lk(a - b, [[a + b, 'sub-addiert']]) }, H('F', 'Bei Minus nimmst du Stücke mit x weg. Zähle, wie viele übrig bleiben.', ['5 · x − 2 · x ist 3 · x. Von 5 Stücken bleiben 3 übrig.', '6 · x − 5 · x ist 1 · x. Von 6 Stücken bleibt 1 übrig.'], 'Zähle im Bild die Stücke mit x ohne Strich. So viele bleiben übrig.'), { bild: SB([...mehr(a - b, 'x'), ...mehr(b, weg('x'))]), nachweis: LUECKEN }); },
    () => { const a = zz(1, 3), b = zz(2, 3), c = zz(2, 5), d = zz(6, 9);
      return luecken(Z('Fasse zusammen.', `${tm(a, 'x', c, '', b, 'x', d, '')} = {{a}} · x + {{b}}`), { a: lk(a + b, [[a + b + c + d, 'term-ungleichartig']]), b: lk(c + d, [[a + b + c + d, 'term-ungleichartig']]) }, H('F', 'Fasse nur Gleiches zusammen: die Stücke mit x für sich und die Zahlen für sich.', ['2 · x + 3 + x + 4: Die x ergeben 3 · x. Die Zahlen ergeben 7.', '4 · x + 1 + x + 8: Die x ergeben 5 · x. Die Zahlen ergeben 9.'], 'Zähle erst alle Stücke mit x. Rechne dann die Zahlen zusammen.'), { bild: SB([...mehr(a, 'x'), c, ...mehr(b, 'x'), d]), nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), c = zz(2, 9), k = kind();
      return fehlersuche(rechnung(k, tm(a, 'x', c, ''), tm(a + c, 'x')), tm(a, 'x', c, ''), tm(a + c, 'x'), tm(a, 'x', c, ''), 'term-ungleichartig', [[tm(a * c, 'x'), 'term-ungleichartig']], H('F', 'Stücke mit x und Zahlen sind verschieden. Du kannst sie nicht zusammenzählen.', ['2 · x + 5 bleibt 2 · x + 5. Das ist nicht 7 · x.', '4 · x + 3 bleibt 4 · x + 3. Das ist nicht 7 · x.'], 'Schau ins Bild: Das Stück mit der Zahl ist kein Stück x.'), { bild: SB([...mehr(a, 'x'), c]) }); },
  ]);
  const hG = H('G', 'Gleichartig sind Glieder mit derselben Variable. Fasse sie zusammen. Zahlen ohne Variable fasst du für sich zusammen.', ['3x + 5 + 4x = 7x + 5.', '6x + 1 + 2x = 8x + 1.'], 'Unterstreiche alle Glieder mit der Variable. Addiere ihre Zahlen. Rechne dann die übrigen Zahlen zusammen.');
  S(A1, 'G', [
    () => { const a = zz(2, 6), b = zz(2, 6), c = zz(2, 9), aus = t(a, 'a', c, '', b, 'a');
      return term(Z('Fasse zusammen.', aus), tf(a, 'a', c, '', b, 'a'), ['a'], [[t(a + b + c, 'a'), 'term-ungleichartig'], [t(a * b, 'a', c, ''), 'vorzahlen-multipliziert']], hG, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 3), c = zz(2, 9), d = zz(2, 9);
      return luecken(Z('Fasse zusammen.', `${t(a, 'x', c, '', b, 'x', d, '')} = {{a}}x + {{b}}`), { a: lk(a + b, [[a + b + c + d, 'term-ungleichartig']]), b: lk(c + d, [[a + b + c + d, 'term-ungleichartig']]) }, hG, { bild: SB([...mehr(a, 'x'), c, ...mehr(b, 'x'), d]), nachweis: LUECKEN }); },
    () => { const a = zz(5, 9), b = zz(2, a - 2), c = zz(5, 9), d = zz(1, c - 1), aus = t(a, 'x', c, '', -b, 'x', -d, '');
      return term(Z('Fasse zusammen.', aus), tf(a, 'x', c, '', -b, 'x', -d, ''), X, [[t(a + b, 'x', c + d, ''), 'sub-addiert'], [t(a - b + c - d, 'x'), 'term-ungleichartig'], [t(a - b, 'x', c + d, ''), 'sub-addiert']], H('G', 'Das Rechenzeichen vor einem Glied gehört zu diesem Glied. Nimm es beim Umstellen mit.', ['8x + 5 − 3x − 2 = 5x + 3.', '9x + 7 − 4x − 1 = 5x + 6.'], 'Rechne erst die Glieder mit x. Rechne dann die Zahlen. Achte bei jedem Glied auf das Zeichen davor.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), aus = `x + ${a}x + x`;
      return term(Z('Fasse zusammen.', aus), t(a + 2, 'x'), X, [[t(a, 'x'), 'variable-als-gegenstand'], [t(a + 1, 'x'), 'sach-schritt-vergessen']], H('G', 'Ein x allein zählt wie 1x.', ['x + 2x = 3x. Das einzelne x zählt einmal.', 'x + 7x = 8x. Das einzelne x zählt einmal.'], 'Schreibe vor jedes einzelne x eine 1. Addiere dann die Zahlen vor dem x.'), { bild: SB(mehr(a + 2, 'x'), '?'), nachweis: AUS(aus) }); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(2, 8), d = zz(1, 6), aus = t(a, 'x', c, '', b, 'x', d, '');
      return gw(Z('Wähle den Term mit demselben Wert.', aus), aus, t(a + b, 'x', c + d, ''), [[t(a + b + c + d, 'x'), 'term-ungleichartig'], [t(a + c, 'x', b + d, ''), 'term-ungleichartig'], [t(a * b, 'x', c + d, ''), 'vorzahlen-multipliziert']], hG, { bild: SB([...mehr(a, 'x'), c, ...mehr(b, 'x'), d]) }); },
    () => { const a = zz(5, 9), b = zz(2, a - 2), c = zz(2, 9), k = kind(), von = t(a, 'x', c, '', -b, 'x');
      return fehlersuche(rechnung(k, von, t(a - b + c, 'x')), von, t(a - b + c, 'x'), t(a - b, 'x', c, ''), 'term-ungleichartig', [[t(a + b, 'x', c, ''), 'sub-addiert']], hG); },
  ]);
  const hM = H('M', 'Stelle die Glieder mit ihrem Vorzeichen um und fasse gleichartige Glieder zusammen.', null, 'Sortiere: erst alle Glieder mit der Variable, dann die Zahlen. Das Zeichen vor einem Glied wandert mit.');
  S(A1, 'M', [
    () => { const a = zz(2, 5), b = zz(a + 2, 9), c = zz(1, 9), aus = t(a, 'x', -b, 'x', c, '');
      return term(`Fasse zusammen: ${aus}`, tf(a, 'x', -b, 'x', c, ''), X, [[t(b - a, 'x', c, ''), 'vorzeichen-vergessen'], [t(a + b, 'x', c, ''), 'sub-addiert'], [t(a - b + c, 'x'), 'term-ungleichartig']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(1, 4) + 0.5, b = zz(1, 4) + 0.5, c = zz(1, 3) + 0.5, d = zz(4, 6), aus = t(a, 'x', c, '', b, 'x', -d, '');
      return term(`Fasse zusammen: ${aus}`, tf(a, 'x', c, '', b, 'x', -d, ''), X, [[t(a + b, 'x', c + d, ''), 'sub-addiert'], [t(a + b, 'x', d - c, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), c = zz(2, 6), d = zz(2, 6), aus = t(-a, 'a', -c, '', 1, 'a', -d, '');
      return term(`Fasse zusammen: ${aus}`, tf(-a, 'a', -c, '', 1, 'a', -d, ''), ['a'], [[t(-a - 1, 'a', -c - d, ''), 'vorzeichen-vergessen'], [t(-a + 1, 'a', d - c, ''), 'sub-addiert'], [t(-a + 1, 'a', c + d, ''), 'vorzeichen-vergessen']], hM, { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 6), b = zz(2, 6), c = zz(2, 9);
      return auswahl(`Der Term ${t(a, 'x', c, '', b, 'x')} wird zu ${t(a, 'x', b, 'x', c, '')} umgestellt. Nenne das Rechengesetz, das dieses Umstellen erlaubt.`, [opt('Kommutativgesetz (Vertauschungsgesetz)', true), opt('Distributivgesetz (Verteilungsgesetz)', false, 'begriffe-verwechselt'), opt('Punkt vor Strich', false, 'begriffe-verwechselt'), opt('Klammerregel', false)], H('M', 'In einer Summe darfst du die Reihenfolge der Glieder ändern.', null, 'Vergleiche beide Terme: Nur die Reihenfolge der Glieder ist anders.'), { nachweis: FREI('Vertauschen der Summanden: Kommutativgesetz') }); },
    () => { const a = zz(6, 9), c = zz(2, 5), b = zz(2, a + c - 2);
      if (a + c - b < 2) return null;
      return luecken(`Ergänze die fehlende Zahl: ${a}x − {{a}}x + ${c}x = ${a + c - b}x`, { a: lk(b, [[a + c + (a + c - b), 'sub-addiert'], [a - (a + c - b), 'sach-schritt-vergessen']].filter(([w]) => w > 0)) }, H('M', 'Fasse erst zusammen, was du kennst. Überlege dann, wie viele x noch abgezogen werden.', null, `Rechne ${a}x + ${c}x. Vergleiche mit dem Ergebnis.`), { nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(a + 2, 8), c = zz(3, 7), d = zz(1, c - 1), k = kind(), von = t(a, 'x', -c, '', -b, 'x', d, '');
      return fehlersuche(`${k} rechnet: ${von} = ${t(b - a, 'x', d - c, '')}. Beurteile die Umformung.`, von, t(b - a, 'x', d - c, ''), t(a - b, 'x', d - c, ''), 'vorzeichen-vergessen', [[t(a - b, 'x', -c - d, ''), 'sub-addiert'], [t(a + b, 'x', d - c, ''), 'sub-addiert']], hM); },
  ]);
  const hE = 'Brüche als Vorzahlen addierst du wie gewohnt: gleiche Nenner, Zähler addieren. Glieder mit x² und Glieder mit x sind nicht gleichartig.';
  S(A1, 'E', [
    () => { const n = wahl([2, 4]), a = wahl([1, 3]), b = n * zz(1, 2) - a + (n === 4 ? 0 : 0), c = zz(1, 6), d = zz(c + 1, 9), aus = `${a}⁄${n}x + ${c} + ${b}⁄${n}x − ${d}`;
      if (b <= 0 || (a + b) % n !== 0 || b % n === 0) return null;
      return term(`Fasse zusammen: ${aus}`, t((a + b) / n, 'x', c - d, ''), X, [[t(a + b, 'x', c - d, ''), 'sach-schritt-vergessen'], [t((a + b) / n, 'x', c + d, ''), 'sub-addiert'], [t((a + b) / n, 'x', d - c, ''), 'vorzeichen-vergessen']], H('E', hE), { nachweis: AUS(aus) }); },
    () => { const a = zz(4, 7), b = zz(2, a - 2), c = zz(2, 5), d = zz(2, 5), aus = `${a}x² + ${c}x − ${b}x² + ${d}x`;
      return term(`Fasse zusammen: ${aus}`, `${a - b}x² + ${c + d}x`, X, [[`${a - b + c + d}x²`, 'term-ungleichartig'], [`${a - b + c + d}x`, 'term-ungleichartig'], [`${a + b}x² + ${c + d}x`, 'sub-addiert']], H('E', hE), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const a = zz(3, 6), c = zz(2, 8), aus = t(a, 'x', -c, '');
      return gw(`Wähle alle Terme, die zu ${aus} gleichwertig sind.`, aus, [`−${c} + ${a}x`, `${a + 2}x − ${c} − 2x`, `x + ${a - 1}x − ${c - 1} − 1`], [[`${c} − ${a}x`, 'sub-addiert'], [`−${Math.abs(a - c) || 1}x`, 'term-ungleichartig'], [`${a + 2}x − ${c} + 2x`, 'vorzeichen-vergessen']], H('E', 'Gleichwertige Terme haben nach dem Zusammenfassen dieselben Glieder. Fasse jeden Term zusammen.')); },
    () => { const a = zz(1, 3) + 0.5, b = a + zz(1, 3), c = zz(1, 5), d = zz(c + 1, 9), k = kind(), von = t(a, 'x', c, '', -b, 'x', -d, '');
      return fehlersuche(`${k} rechnet: ${von} = ${t(a - b, 'x', c - d, '')}. Beurteile die Umformung.`, von, t(a - b, 'x', c - d, ''), t(a - b, 'x', c - d, ''), null, [[t(b - a, 'x', c - d, ''), 'vorzeichen-vergessen'], [t(a - b, 'x', c + d, ''), 'sub-addiert'], [t(a - b + c - d, 'x'), 'term-ungleichartig'], [t(a + b, 'x', c - d, ''), 'sub-addiert']], H('E', 'Rechne selbst nach: erst die Glieder mit x, dann die Zahlen. Achte auf jedes Vorzeichen.')); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(4, 9), d = zz(1, c - 1) + c;
      return luecken(`Ergänze die fehlenden Zahlen: {{a}}x − ${c} + ${b}x + {{b}} = ${a + b}x + ${d - c}`, { a: lk(a, [[a + 2 * b, 'sub-addiert']]), b: lk(d, [[d - 2 * c, 'vorzeichen-vergessen']].filter(([w]) => w > 0)) }, H('E', 'Vergleiche auf beiden Seiten die Glieder mit x und die Zahlen getrennt.'), { nachweis: LUECKEN }); },
    () => { const a = zz(2, 5), c = zz(2, 6), v = zz(2, 3);
      if (a === c) return null;
      return auswahl(`Begründe, warum sich der Term ${t(a, 'x', c, '')} nicht weiter zusammenfassen lässt.`, [opt(`${a}x und ${c} sind nicht gleichartig. Für x = ${v} hat ${t(a, 'x', c, '')} den Wert ${a * v + c}, aber ${a + c}x den Wert ${(a + c) * v}.`, true), opt(`Der Term lässt sich zusammenfassen: Für x = 1 haben ${t(a, 'x', c, '')} und ${a + c}x beide den Wert ${a + c}.`, false, 'term-ungleichartig'), opt(`Der Term lässt sich zusammenfassen: ${a} · ${c} = ${a * c}, also ${a * c}x.`, false, 'term-ungleichartig'), opt(`Die Zahlen ${a} und ${c} sind verschieden. Nur gleiche Zahlen lassen sich zusammenfassen.`, false, 'begriffe-verwechselt')],
        H('E', 'Ein einzelnes Beispiel beweist nicht, dass zwei Terme gleichwertig sind. Ein Gegenbeispiel widerlegt es aber.'), { nachweis: FREI(`${a} · ${v} + ${c} = ${a * v + c}, ${a + c} · ${v} = ${(a + c) * v}`) }); },
  ]);

  // ================= A2: mehrere Variablen, Terme an Figuren =================
  const hU = (n) => H(n, 'Der Umfang ist der Weg einmal um die Figur. Schreibe alle Seiten als Summe und fasse zusammen.', n === 'F' ? ['Ein Dreieck mit den Seiten x, x und 6 hat den Umfang 2 · x + 6.', 'Ein Dreieck mit den Seiten x, x und 9 hat den Umfang 2 · x + 9.'] : ['Ein Dreieck mit den Seiten x, x und 6 hat den Umfang 2x + 6.', 'Ein Dreieck mit den Seiten x, x und 9 hat den Umfang 2x + 9.'], 'Gehe einmal um die Figur und schreibe jede Seite auf. Zähle dann die Seiten mit x zusammen und die Zahlen zusammen.');
  S(A2, 'F', [
    () => luecken(Z('Das Viereck hat vier gleich lange Seiten.', 'Fasse den Umfang zusammen.', 'x + x + x + x = {{a}} · x'), { a: lk(4, [[1, 'variable-als-gegenstand']]) }, hU('F'), { bild: QUADRAT('x'), nachweis: LUECKEN }),
    () => { const c = zz(3, 9);
      return luecken(Z('Fasse den Umfang des Dreiecks zusammen.', `x + x + ${c} = {{a}} · x + {{b}}`), { a: lk(2, [[2 + c, 'term-ungleichartig']]), b: lk(c, [[2 + c, 'term-ungleichartig']]) }, hU('F'), { bild: DREIECK('x', c), nachweis: LUECKEN }); },
    () => { const c = zz(2, 9);
      return luecken(Z('Fasse den Umfang des Rechtecks zusammen.', `x + ${c} + x + ${c} = {{a}} · x + {{b}}`), { a: lk(2, [[1, 'umfang-halb']]), b: lk(2 * c, [[c, 'umfang-halb']]) }, hU('F'), { bild: RECHTECK('x', c), nachweis: LUECKEN }); },
    () => gw(Z('Das Dreieck hat drei gleich lange Seiten.', 'Wähle den Term für den Umfang.'), 'bild', '3 · x', [['3 + x', 'term-aneinandergereiht'], ['x', 'variable-als-gegenstand']], hU('F'), { bild: GLEICHSEITIG('x') }),
    () => { const c = zz(3, 9);
      return luecken(Z('Vier Seiten der Figur sind gleich lang.', 'Ergänze den Term für den Umfang.', '{{a}} · x + {{b}}'), { a: lk(4, [[5, 'term-ungleichartig']]), b: lk(c, [[4, 'angaben-vertauscht']]) }, hU('F'), { bild: HAUS('x', c), nachweis: [{ art: 'bildluecken', term: '{{a}} · x + {{b}}' }] }); },
    () => { const k = kind();
      return fehlersuche(Z('Das Viereck hat vier gleich lange Seiten.', `${k} rechnet für den Umfang: x + x + x + x = 4 + x.`, 'Beurteile die Rechnung.'), 'x + x + x + x', '4 + x', '4 · x', 'term-aneinandergereiht', [['4', 'variable-als-gegenstand']], hU('F'), { bild: QUADRAT('x') }); },
  ]);
  S(A2, 'G', [
    () => { const f = zz(2, 4);
      return term(Z('Gib den Umfang des Rechtecks als Term an.', 'Fasse so weit wie möglich zusammen.'), t(2 * f + 2, 'x'), X, [[t(f + 1, 'x'), 'umfang-halb'], [`${f}x · x`, 'umfang-flaeche-verwechselt']], hU('G'), { bild: RECHTECK(`${f}x`, 'x'), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const c = zz(2, 9);
      return term(Z('Gib den Umfang des Dreiecks als Term an.', 'Fasse so weit wie möglich zusammen.'), t(3, 'x', c, ''), X, [[t(2, 'x', c, ''), 'sach-schritt-vergessen'], [t(3 + c, 'x'), 'term-ungleichartig'], [t(3, 'x'), 'sach-schritt-vergessen']], hU('G'), { bild: DREIECK('x', `x + ${c}`), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const p = zz(2, 4), q = zz(1, 3), r = zz(2, 4), s = zz(2, 5);
      return term(Z('Gib den Umfang der Figur als Term an.', 'Fasse so weit wie möglich zusammen.'), t(2 * (p + q), 'x', 2 * (r + s), ''), X, [[t(2 * (p + q) + 2 * (r + s), 'x'), 'term-ungleichartig'], [t(p + q, 'x', r + s, ''), 'umfang-halb']], hU('G'), { bild: LFORM(`${p + q}x`, r, q === 1 ? 'x' : `${q}x`, s, `${p}x`, r + s), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const c = zz(2, 9);
      return zuordnen('Ordne jeder Figur den Term für ihren Umfang zu.', mische([['Viereck mit vier Seiten x', '4x'], [`Rechteck mit den Seiten x und ${c}`, t(2, 'x', 2 * c, '')], [`Dreieck mit den Seiten x, x und ${c}`, t(2, 'x', c, '')], ['Dreieck mit drei Seiten x', '3x']]).slice(0, 3), hU('G'), { nachweis: FREI('Umfang als Summe aller Seiten') }); },
    () => { const a = zz(2, 3), b = zz(1, 3), c = zz(2, 6), d = zz(2, 6), aus = `${a}x + ${c} + x + ${d} + ${b === 1 ? '' : b}x`;
      return term(Z('Fasse zusammen.', aus), t(a + b + 1, 'x', c + d, ''), X, [[t(a + b, 'x', c + d, ''), 'variable-als-gegenstand'], [t(a + b + 1 + c + d, 'x'), 'term-ungleichartig']], H('G', 'Gleichartig sind Glieder mit derselben Variable. Ein x allein zählt wie 1x.', ['2x + 3 + x + 4 = 3x + 7.', '5x + 1 + x + 8 = 6x + 9.'], 'Unterstreiche alle Glieder mit x. Addiere ihre Zahlen. Rechne dann die übrigen Zahlen zusammen.'), { bild: SB([...mehr(a, 'x'), c, 'x', d, ...mehr(b, 'x')]), nachweis: AUS(aus) }); },
    () => { const c = zz(2, 9), k = kind();
      return fehlersuche(Z(`${k} rechnet für den Umfang: x + ${c} + x + ${c} = 2x + ${c}.`, 'Beurteile die Rechnung.'), `x + ${c} + x + ${c}`, t(2, 'x', c, ''), t(2, 'x', 2 * c, ''), 'sach-schritt-vergessen', [[t(2 + 2 * c, 'x'), 'term-ungleichartig']], hU('G'), { bild: RECHTECK('x', c) }); },
  ]);
  const hMV = H('M', 'Gleichartig sind nur Glieder mit genau denselben Variablen. Fasse jede Sorte für sich zusammen.', null, 'Markiere jede Sorte in einer eigenen Farbe: zum Beispiel die Glieder mit a, die Glieder mit b und die Zahlen.');
  S(A2, 'M', [
    () => { const a = zz(2, 6), b = zz(2, 6), c = zz(2, 6), aus = t(a, 'a', b, 'b', c, 'a', 1, 'b');
      return term(`Fasse zusammen: ${aus}`, t(a + c, 'a', b + 1, 'b'), AB, [[t(a + b + c + 1, 'ab'), 'term-ungleichartig'], [t(a + c, 'a', b, 'b'), 'variable-als-gegenstand'], [t(a + b, 'a', c + 1, 'b'), 'term-ungleichartig']], hMV, { nachweis: AUS(aus) }); },
    () => { const a = zz(4, 9), b = zz(2, 5), c = zz(1, a - 1), d = zz(b + 1, 9), aus = t(a, 'x', -b, 'y', -c, 'x', d, 'y');
      return term(`Fasse zusammen: ${aus}`, t(a - c, 'x', d - b, 'y'), XY, [[t(a - c, 'x', -(b + d), 'y'), 'vorzeichen-vergessen'], [t(a + c, 'x', d - b, 'y'), 'sub-addiert'], [t(a - c, 'x', b - d, 'y'), 'vorzeichen-vergessen']], hMV, { nachweis: AUS(aus) }); },
    () => term('Gib den Umfang des Rechtecks als Term an und fasse so weit wie möglich zusammen.', '2a + 2b', AB, [['a + b', 'umfang-halb'], ['ab', 'umfang-flaeche-verwechselt'], ['4ab', 'term-ungleichartig']], H('M', 'Der Umfang ist die Summe aller vier Seiten.', null, 'Schreibe a + b + a + b und fasse gleichartige Glieder zusammen.'), { bild: RECHTECK('a', 'b'), nachweis: [{ art: 'term', aus: 'bild' }] }),
    () => { const a = zz(2, 5), b = zz(4, 7), c = zz(2, b - 2), aus = `${a}xy + ${b}x + xy − ${c}x`;
      return term(`Fasse zusammen: ${aus}`, `${a + 1}xy + ${b - c}x`, XY, [[`${a + 1 + b - c}xy`, 'term-ungleichartig'], [`${a}xy + ${b - c}x`, 'variable-als-gegenstand'], [`${a + 1}xy + ${b + c}x`, 'sub-addiert']], H('M', 'Glieder mit xy und Glieder mit x sind nicht gleichartig.', null, 'Fasse erst die Glieder mit xy zusammen, dann die Glieder mit x. Ein xy allein zählt wie 1xy.'), { nachweis: AUS(aus) }); },
    () => { const s = zz(2, 5), h = zz(2, 5);
      return term('Gib den Umfang der Figur als Term an und fasse so weit wie möglich zusammen.', t(2, 'a', 2, 'b', 2 * h, ''), AB, [[t(1, 'a', 1, 'b', s + h, ''), 'umfang-halb'], [t(2, 'a', 2, 'b', s + h, ''), 'sach-schritt-vergessen'], [t(2, 'a', 2, 'b'), 'sach-schritt-vergessen']], H('M', 'Gehe einmal um die Figur und schreibe jede Seite als Glied auf. Löse die Klammern auf und fasse zusammen.', null, 'Die Figur hat sechs Seiten. Schreibe alle sechs als Summe auf.'), { bild: LFORM('a', 'b', s, h, `a − ${s}`, `b + ${h}`), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const a = zz(3, 6), b = zz(2, 5), c = zz(1, a - 2), d = zz(2, 5), k = kind(), von = t(a, 'a', b, 'b', -c, 'a', d, 'b');
      return fehlersuche(`${k} rechnet: ${von} = ${t(a - c, 'a', Math.abs(b - d) || 1, 'b')}. Beurteile die Umformung.`, von, t(a - c, 'a', Math.abs(b - d) || 1, 'b'), t(a - c, 'a', b + d, 'b'), 'sub-addiert', [[t(a - c + b + d, 'ab'), 'term-ungleichartig'], [t(a + c, 'a', b + d, 'b'), 'vorzeichen-vergessen']], hMV); },
  ]);
  S(A2, 'E', [
    () => { const a = wahl([1, 3]), b = wahl([1, 3, 5]), c = zz(2, 4), d = zz(c + 1, 8), aus = `${a}⁄2a + ${c}b + ${b}⁄2a − ${d}b`;
      return term(`Fasse zusammen: ${aus}`, t((a + b) / 2, 'a', c - d, 'b'), AB, [[t(a + b, 'a', c - d, 'b'), 'sach-schritt-vergessen'], [t((a + b) / 2, 'a', c + d, 'b'), 'sub-addiert'], [t((a + b) / 2, 'a', d - c, 'b'), 'vorzeichen-vergessen']], H('E', 'Addiere die Brüche vor a: gleiche Nenner, Zähler addieren. Fasse a und b getrennt zusammen.'), { nachweis: AUS(aus) }); },
    () => { const a = zz(2, 4), b = zz(2, 5), c = zz(2, 4), aus = `a² + ${b}ab − ${a + 1}a² + ${c}ab + b²`;
      return term(`Fasse zusammen: ${aus}`, `−${a}a² + ${b + c}ab + b²`, AB, [[`${a + 2}a² + ${b + c}ab + b²`, 'sub-addiert'], [`−${a}a² + ${b + c}ab`, 'sach-schritt-vergessen'], [`${a}a² + ${b + c}ab + b²`, 'vorzeichen-vergessen']], H('E', 'a², ab und b² sind drei verschiedene Sorten. Fasse jede Sorte für sich zusammen.'), { hoch: 2, nachweis: AUS(aus) }); },
    () => { const s = zz(2, 5), h = zz(2, 5);
      return gw('Wähle alle Terme, die den Umfang der Figur richtig angeben.', 'bild', [t(2, 'a', 2, 'b', 2 * h, ''), `2 · (a + b) + ${2 * h}`, `2 · (a + b + ${h})`], [[t(1, 'a', 1, 'b', s + h, ''), 'umfang-halb'], [t(2, 'a', 2, 'b', s + h, ''), 'sach-schritt-vergessen'], [`2ab + ${2 * h}`, 'term-ungleichartig']], H('E', 'Schreibe alle sechs Seiten als Summe auf und fasse zusammen. Vergleiche dann jeden Term mit deinem Ergebnis.'), { bild: LFORM('a', 'b', s, h, `a − ${s}`, `b + ${h}`) }); },
    () => { const p = zz(1, 3), q = zz(1, 3), r = zz(1, 3), s = zz(1, 3), umfang = t(2 * (p + r), 'a', 2 * (q + s), 'b'), seite = t(p, 'a', q, 'b');
      return term(`Ein Rechteck hat den Umfang ${umfang}. Eine Seite ist ${seite} lang. Gib die Länge der anderen Seite als Term an.`, t(r, 'a', s, 'b'), AB, [[t(2 * (p + r) - p, 'a', 2 * (q + s) - q, 'b'), 'sach-schritt-vergessen'], [t(2 * r + p, 'a', 2 * s + q, 'b'), 'umfang-halb'], [t(2 * r, 'a', 2 * s, 'b'), 'umfang-halb']], H('E', 'Zum Umfang gehört jede Seite zweimal. Ziehe erst das Doppelte der bekannten Seite ab und halbiere dann.'), { nachweis: [{ art: 'term', aus: `(${umfang} − 2 · (${seite})) : 2`, verdeckt: true }] }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 5), d = zz(c + 1, 9);
      return luecken(`Ergänze die fehlenden Zahlen: {{a}}a − ${c}b + ${b}a + {{b}}b = ${a + b}a + ${d - c}b`, { a: lk(a, [[a + 2 * b, 'sub-addiert']]), b: lk(d, [[d - 2 * c, 'vorzeichen-vergessen']].filter(([w]) => w > 0)) }, H('E', 'Vergleiche auf beiden Seiten die Glieder mit a und die Glieder mit b getrennt.'), { nachweis: LUECKEN }); },
    () => { const a = zz(2, 4), b = zz(2, 4), k = kind(), v = 2;
      return auswahl(`${k} behauptet: „${a}a + ${b}b = ${a + b}ab.“ Wähle die beste Begründung.`, [opt(`Die Behauptung ist falsch: Für a = ${v} und b = 1 hat ${a}a + ${b}b den Wert ${a * v + b}, aber ${a + b}ab hat den Wert ${(a + b) * v}.`, true), opt(`Die Behauptung ist richtig: Für a = 1 und b = 1 haben beide Terme den Wert ${a + b}.`, false, 'term-ungleichartig'), opt(`Die Behauptung ist richtig: ${a} + ${b} = ${a + b}, und die Variablen werden nebeneinander geschrieben.`, false, 'term-ungleichartig'), opt(`Die Behauptung ist falsch: Richtig ist ${a}a + ${b}b = ${a * b}ab.`, false, 'vorzahlen-multipliziert')],
        H('E', 'Ein passendes Beispiel beweist eine Gleichwertigkeit nicht. Ein einziges Gegenbeispiel widerlegt sie.'), { nachweis: FREI(`${a} · ${v} + ${b} · 1 = ${a * v + b}, ${a + b} · ${v} · 1 = ${(a + b) * v}`) }); },
  ]);
}
