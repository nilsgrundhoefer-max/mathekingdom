// Aufgaben zu 7.3.1 „Terme und Variablen“ (Lernziele V1, V2) nach ADR 0061.
// V1: Term und Situation (Bild, Text, Figur). V2: Zahlen einsetzen, Wert des Terms, Wertetabelle.
// Grilling mit Nils (2026-11-30): F und G ordnen Terme zu und füllen Lücken, ab M stellen die Kinder Terme selbst auf (Term-Eingabe).
// Negative Zahlen werden ab M eingesetzt und stehen dabei in Klammern. E: zwei Terme zu einer Figur, Brüche als Vorzahlen, Fehlersuche.
// Typische Fehler: 3x als „3 + x“ oder als Ziffernfolge gelesen, die Variable als Gegenstand statt als Zahl, negative Zahl ohne Klammer eingesetzt.

import { S, H, Z, zz, wahl, mische, kind, zweiKinder, opt, auswahl, luecken, term, zuordnen, sach, teil, antwort, lk, zt, t, tm, kz, gw, fehlersuche, ein, FREI, wtab, SB, SBR, PR, RB, RECHTECK, DREIECK, mehr } from './7-3-terme.mjs';

const V1 = '7.3.1-V1', V2 = '7.3.1-V2';
const X = ['x'];
const DINGE = [['Ein Heft', 'Hefte'], ['Ein Stift', 'Stifte'], ['Ein Ball', 'Bälle'], ['Ein Brötchen', 'Brötchen'], ['Eine Kugel Eis', 'Kugeln Eis']];

export function termUndWert() {
  // ================= V1: Term und Situation =================
  const hBild = (n) => H(n, 'Zähle die Stücke mit x. Diese Anzahl steht vor dem x. Die Zahl kommt mit Plus dazu.',
    ['Zwei Stücke x und ein Stück 5: Das ist 2 · x + 5.', 'Vier Stücke x und ein Stück 3: Das ist 4 · x + 3.'], 'Zähle zuerst die Stücke mit x. Schreibe dann die Anzahl, das Malzeichen und das x. Hänge die Zahl mit Plus an.');
  S(V1, 'F', [
    () => { const n = zz(2, 5), c = zz(2, 9);
      return gw(Z('Das Bild zeigt eine Strecke.', 'Wähle den Term für die ganze Länge.'), 'bild', tm(n, 'x', c, ''), [[`${n} + x + ${c}`, 'term-aneinandergereiht'], [tm(n + c, 'x'), 'term-ungleichartig']], hBild('F'), { bild: SB([...mehr(n, 'x'), c], '?') }); },
    () => { const n = zz(2, 5), c = zz(2, 9);
      if (n === c) return null;
      return luecken(Z('Das Bild zeigt eine Strecke.', 'Ergänze den Term für die ganze Länge.', '{{a}} · x + {{b}}'), { a: lk(n, [[c, 'angaben-vertauscht'], [1, 'variable-als-gegenstand']]), b: lk(c, [[n, 'angaben-vertauscht']]) }, hBild('F'), { bild: SB([...mehr(n, 'x'), c], '?'), nachweis: [{ art: 'bildluecken', term: '{{a}} · x + {{b}}' }] }); },
    () => { const n = zz(3, 6), [ding, viele] = wahl(DINGE), k = kind();
      return gw(Z(`${ding} kostet x Euro.`, `${k} kauft ${n} ${viele}.`, 'Wähle den Term für den Preis in Euro.'), 'bild', tm(n, 'x'), [[`${n} + x`, 'term-aneinandergereiht'], [String(n), 'variable-als-gegenstand']],
        H('F', 'Das x steht für eine Zahl: den Preis für ein Stück. Mehrere Stücke kosten ein Vielfaches davon.', ['2 Hefte zu je x Euro kosten 2 · x Euro.', '7 Hefte zu je x Euro kosten 7 · x Euro.'], 'Zähle die Stücke. Schreibe die Anzahl mal x.'), { bild: SB(mehr(n, 'x'), 'Preis') }); },
    () => { const [p, q, r] = mische([[2, zz(2, 4)], [3, zz(5, 7)], [4, zz(2, 4)], [3, zz(2, 4)]]).slice(0, 3);
      if (new Set([p, q, r].map((x) => x.join())).size < 3) return null;
      return zuordnen('Ordne jeder Reihe im Bild den passenden Term zu.', [p, q, r].map(([n, c], i) => [`Reihe ${'ABC'[i]}`, tm(n, 'x', c, '')]), hBild('F'), { bild: SBR(...[p, q, r].map(([n, c], i) => ['ABC'[i], [...mehr(n, 'x'), c]])), nachweis: [{ art: 'reihen' }] }); },
    () => { const c = zz(3, 9);
      return gw(Z('Das Dreieck hat zwei gleich lange Seiten.', 'Wähle den Term für den Umfang.'), 'bild', tm(2, 'x', c, ''), [[tm(1, 'x', c, ''), 'umfang-halb'], [tm(2 + c, 'x'), 'term-ungleichartig']],
        H('F', 'Der Umfang ist der Weg einmal um die Figur. Zähle alle Seiten zusammen.', ['Seiten x, x und 4: Der Umfang ist 2 · x + 4.', 'Seiten x, x und 10: Der Umfang ist 2 · x + 10.'], 'Gehe einmal um das Dreieck. Schreibe jede Seite auf. Zähle die Seiten mit x zusammen.'), { bild: DREIECK('x', c) }); },
    () => { const n = zz(2, 5), c = zz(2, 9);
      if (n === c) return null;
      return luecken(Z('Ein Turm hat x Fenster.', `Die Burg hat ${n} gleiche Türme.`, `Dazu kommen ${c} Fenster am Tor.`, 'Ergänze den Term für alle Fenster.', '{{a}} · x + {{b}}'), { a: lk(n, [[c, 'angaben-vertauscht']]), b: lk(c, [[n, 'angaben-vertauscht']]) },
        H('F', 'Das x steht für die Zahl der Fenster an einem Turm. Alle Türme zusammen haben ein Vielfaches davon.', ['2 Türme mit je x Fenstern und 5 Fenster am Tor: 2 · x + 5.', '6 Türme mit je x Fenstern und 3 Fenster am Tor: 6 · x + 3.'], 'Schreibe zuerst die Zahl der Türme mal x. Hänge die Fenster am Tor mit Plus an.'), { bild: SB([...mehr(n, 'x'), c], '?'), nachweis: [{ art: 'bildluecken', term: '{{a}} · x + {{b}}' }] }); },
  ]);
  const hWort = (n) => H(n, 'Achte auf die Wörter: „das Doppelte“ heißt mal 2, „vermehrt um“ heißt plus, „vermindert um“ heißt minus.',
    'Das Dreifache von x ist 3x. Die Zahl x vermehrt um 4 ist x + 4.', 'Suche in jedem Text das Rechenwort. Schreibe dann den Term mit diesem Rechenzeichen.');
  S(V1, 'G', [
    () => { const k = zz(3, 9), m = zz(2, 9);
      const alle = [['das Doppelte von x', '2x'], ['das Dreifache von x', '3x'], [`x vermehrt um ${k}`, `x + ${k}`], [`x vermindert um ${m}`, `x − ${m}`], ['die Hälfte von x', 'x : 2'], [`die Summe aus x und ${k + 1}`, `x + ${k + 1}`]];
      return zuordnen('Ordne jedem Text den passenden Term zu.', mische(alle).slice(0, 3), hWort('G'), { nachweis: FREI('Wortform und Term: das Doppelte 2x, vermehrt um k ist x + k, vermindert um k ist x − k, die Hälfte x : 2') }); },
    () => { const p = zz(2, 4), w = zz(1, 3), k = kind();
      if (p === w) return null;
      return gw(Z(`Eine Kugel Eis kostet ${p} €.`, `Die Waffel kostet einmal ${w} € dazu.`, `${k} kauft x Kugeln in einer Waffel.`, 'Wähle den Term für den Preis in Euro.'), t(p, 'x', w, ''), t(p, 'x', w, ''), [[t(p + w, 'x'), 'term-ungleichartig'], [`x + ${p + w}`, 'term-aneinandergereiht'], [t(w, 'x', p, ''), 'angaben-vertauscht']],
        H('G', 'Überlege: Was kommt für jede Kugel dazu? Was kommt nur einmal dazu?', ['3 € je Stück und einmal 2 € dazu: 3x + 2.', '5 € je Stück und einmal 4 € dazu: 5x + 4.'], 'Der Preis je Kugel steht vor dem x. Der Preis für die Waffel kommt mit Plus dazu.'), { bild: SB([...mehr(p, 'x'), w], 'Preis') }, { verdeckt: true }); },
    () => { const c = zz(3, 9);
      return gw(Z('Das Rechteck hat die Seiten x und ' + c + '.', 'Wähle den Term für den Umfang.'), 'bild', t(2, 'x', 2 * c, ''), [[t(1, 'x', c, ''), 'umfang-halb'], [t(c, 'x'), 'umfang-flaeche-verwechselt']],
        H('G', 'Der Umfang ist der Weg einmal um die Figur. Jede Seite kommt zweimal vor.', ['Seiten x und 3: Der Umfang ist x + 3 + x + 3 = 2x + 6.', 'Seiten x und 10: Der Umfang ist x + 10 + x + 10 = 2x + 20.'], 'Schreibe alle vier Seiten als Summe auf. Zähle dann die x zusammen und die Zahlen zusammen.'), { bild: RECHTECK('x', c) }); },
    () => { const g = zz(4, 9), p = zz(2, 3), k = kind();
      return term(Z(`Ein Tarif kostet ${g} € im Monat.`, `Jedes Gigabyte kostet ${p} € dazu.`, `${k} verbraucht x Gigabyte.`, 'Gib den Term für die Kosten in Euro an.'), t(p, 'x', g, ''), X, [[t(p + g, 'x'), 'term-ungleichartig'], [t(g, 'x', p, ''), 'angaben-vertauscht'], [`x + ${p + g}`, 'term-aneinandergereiht']],
        H('G', 'Überlege: Was kommt für jedes Gigabyte dazu? Was kommt nur einmal dazu?', ['5 € fest und 3 € je Stück: 3x + 5.', '10 € fest und 4 € je Stück: 4x + 10.'], 'Der Preis je Gigabyte steht vor dem x. Der feste Preis kommt mit Plus dazu.'), { form: 'frei', nachweis: [{ art: 'term', aus: t(p, 'x', g, ''), verdeckt: true }] }); },
    () => { const innen = zz(2, 4);
      return gw(Z('Um ein Beet liegt ein Rand aus Platten.', 'An jeder Seite des Beets liegen x Platten.', 'Dazu kommen die 4 Eckplatten.', 'Wähle den Term für alle Platten.'), 'bild', '4x + 4', [['8x', 'term-ungleichartig'], ['x + 4', 'sach-schritt-vergessen'], ['4x', 'sach-schritt-vergessen']],
        H('G', 'Das Beet hat 4 Seiten. An jeder Seite liegen gleich viele Platten.', 'An 4 Seiten liegen je x Platten. Das sind 4x Platten.', 'Schreibe zuerst die Platten an den 4 Seiten als Term. Zähle dann die Eckplatten dazu.'), { bild: PR(innen, 'x', 'ecken') }); },
    () => { const d = zz(2, 6), [k, g] = zweiKinder();
      return fehlersuche(Z(`${k} ist x Jahre alt.`, `${g} ist ${d} Jahre älter.`, `${k} schreibt für das Alter von ${g}: ${d}x.`, 'Beurteile den Term.'), `x + ${d}`, `${d}x`, `x + ${d}`, 'term-aneinandergereiht', [[`x − ${d}`, 'add-subtrahiert']],
        H('G', '„Älter“ heißt: Es kommen Jahre dazu. Das ist eine Plusaufgabe.', ['4 Jahre älter als x ist x + 4.', '8 Jahre älter als x ist x + 8.'], 'Setze für x ein Alter ein, zum Beispiel 10. Prüfe dann beide Terme.'), {}, true); },
  ]);
  const hAuf = (n) => H(n, 'Lege fest, wofür die Variable steht. Übersetze dann Satz für Satz in Rechenzeichen.', null, 'Schreibe für jede Angabe ein Glied auf: Was hängt von der Variable ab, was ist fest?');
  S(V1, 'M', [
    () => { const m = zz(2, 4), n = zz(2, 5);
      if (m === n) return null;
      return term(`Ein Erwachsener zahlt a Euro Eintritt, ein Kind zahlt b Euro. Stelle einen Term für den Eintritt von ${m} Erwachsenen und ${n} Kindern auf.`, t(m, 'a', n, 'b'), ['a', 'b'], [[t(m + n, 'ab'), 'term-ungleichartig'], ['a + b', 'sach-schritt-vergessen'], [t(n, 'a', m, 'b'), 'angaben-vertauscht']], hAuf('M'), { form: 'frei', nachweis: [{ art: 'term', aus: t(m, 'a', n, 'b'), verdeckt: true }] }); },
    () => { const innen = zz(2, 5);
      return term('Um ein quadratisches Beet liegt ein Rand aus quadratischen Platten. An jeder Seite des Beets liegen x Platten, dazu kommen die Ecken. Stelle einen Term für die Anzahl der Platten auf.', '4x + 4', X, [['4x', 'sach-schritt-vergessen'], ['8x', 'term-ungleichartig'], ['4x + 8', 'sach-schritt-vergessen']],
        H('M', 'Zerlege den Rand: vier Seiten mit je x Platten und die vier Ecken.', null, 'Zähle die Platten an einer Seite des Beets. Nimm sie mal 4. Vergiss die Eckplatten nicht.'), { form: 'frei', bild: PR(innen, 'x'), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const f = zz(2, 4), d = zz(2, 6), k = kind();
      return term(`${k} ist x Jahre alt. Der Vater ist ${f}-mal so alt wie ${k}. Die Mutter ist ${d} Jahre jünger als der Vater. Stelle einen Term für das Alter der Mutter auf.`, t(f, 'x', -d, ''), X, [[t(f, 'x', d, ''), 'sub-addiert'], [`${f} · (x − ${d})`, 'klammer-falsch-gesetzt'], [`x − ${d}`, 'sach-schritt-vergessen']], hAuf('M'), { form: 'frei', nachweis: [{ art: 'term', aus: t(f, 'x', -d, ''), verdeckt: true }] }); },
    () => { const k = zz(2, 5);
      const alle = [['die Summe aus a und dem Doppelten von b', 'a + 2b'], ['das Doppelte der Summe aus a und b', '2 · (a + b)'], ['die Differenz aus a und b', 'a − b'], ['die Differenz aus b und a', 'b − a'], [`das Produkt aus a und b, vermehrt um ${k}`, `ab + ${k}`], [`das Produkt aus a und der Summe aus b und ${k}`, `a · (b + ${k})`]];
      return zuordnen('Ordne jedem Text den passenden Term zu.', mische(alle).slice(0, 4),
        H('M', 'Achte auf die Reihenfolge der Rechenwörter: Was wird zuerst gerechnet? Dafür braucht der Term manchmal eine Klammer.', null, 'Suche das letzte Rechenwort im Text: Es bestimmt die Rechenart des ganzen Terms.'), { nachweis: FREI('Summe, Differenz und Produkt mit Reihenfolge: „das Doppelte der Summe“ braucht eine Klammer') }); },
    () => { const c = zz(2, 7);
      return term(`Ein Rechteck ist x cm breit. Es ist ${c} cm länger als breit. Stelle einen Term für den Umfang in Zentimetern auf.`, t(4, 'x', 2 * c, ''), X, [[t(2, 'x', c, ''), 'umfang-halb'], [`x · (x + ${c})`, 'umfang-flaeche-verwechselt'], [t(4, 'x', c, ''), 'verteilung-halb']],
        H('M', 'Schreibe zuerst die Länge als Term. Der Umfang besteht aus zwei Längen und zwei Breiten.', null, `Die Länge ist x + ${c}. Addiere zweimal die Breite und zweimal die Länge.`), { form: 'frei', nachweis: [{ art: 'term', aus: `2 · x + 2 · (x + ${c})`, verdeckt: true }] }); },
    () => { const c = zz(2, 6), f = zz(2, 4), k = kind();
      return fehlersuche(`${k} schreibt zum Zahlenrätsel „Denke dir eine Zahl x, addiere ${c} und nimm das Ergebnis mal ${f}“ den Term ${t(f, 'x', c, '')}. Beurteile den Term.`, `${f} · (x + ${c})`, t(f, 'x', c, ''), `${f} · (x + ${c})`, 'klammer-ignoriert', [[t(1, 'x', f * c, ''), 'verteilung-halb'], [`${c} · (x + ${f})`, 'angaben-vertauscht']],
        H('M', 'Was zuerst gerechnet wird, gehört in eine Klammer.', null, 'Rechne das Rätsel mit einer Zahl durch, zum Beispiel mit x = 1. Vergleiche mit dem Wert des Terms.'), {}, true); },
  ]);
  S(V1, 'E', [
    () => { const innen = zz(2, 5);
      return gw('Um ein quadratisches Beet liegt ein Rand aus quadratischen Platten. An jeder Seite des Beets liegen x Platten, dazu kommen die Ecken. Die Färbung zeigt eine Zählweise. Wähle alle Terme, die die Anzahl der Platten richtig angeben.', 'bild', ['4x + 4', '2 · (x + 2) + 2x', '4 · (x + 1)'], [['4 · (x + 2)', 'sach-schritt-vergessen'], ['4x', 'sach-schritt-vergessen'], ['2 · (x + 2) + 2 · (x + 2)', 'sach-schritt-vergessen']],
        H('E', 'Verschiedene Zählweisen führen zu verschiedenen Termen. Prüfe jeden Term mit einer kleinen Zahl für x.'), { bild: PR(innen, 'x', 'lang') }); },
    () => { const d = zz(2, 5), f = zz(2, 3), k = kind();
      return term(`${k} ist x Jahre alt. Der Bruder ist ${d} Jahre jünger. Die Mutter ist ${f}-mal so alt wie der Bruder. Stelle einen Term für das Alter aller drei zusammen auf und vereinfache ihn so weit wie möglich.`, t(2 + f, 'x', -(d + f * d), ''), X, [[t(2 + f, 'x', -2 * d, ''), 'verteilung-halb'], [t(2 + f, 'x', -d, ''), 'sach-schritt-vergessen'], [t(2 + f, 'x', d + f * d, ''), 'sub-addiert']],
        H('E', 'Schreibe erst für jede Person einen eigenen Term. Addiere dann und löse die Klammer auf.'), { nachweis: [{ art: 'term', aus: `x + (x − ${d}) + ${f} · (x − ${d})`, verdeckt: true }] }); },
    () => { const [k, g] = zweiKinder();
      return auswahl(`Für den Umfang eines Rechtecks mit den Seiten a und b schreibt ${k} den Term 2a + 2b. ${g} schreibt 2 · (a + b). Wähle die richtige Aussage.`, [
        opt('Beide Terme stimmen: Sie sind gleichwertig, denn der Faktor 2 wird auf beide Glieder verteilt.', true),
        opt(`Nur der Term von ${k} stimmt, denn zum Umfang gehören vier Seiten.`, false, 'verteilung-halb'),
        opt(`Nur der Term von ${g} stimmt, denn ohne Klammer fehlt eine Seite.`, false, 'klammer-ignoriert'),
        opt('Keiner der Terme stimmt: Der Umfang ist a · b.', false, 'umfang-flaeche-verwechselt'),
      ], H('E', 'Zwei Terme sind gleichwertig, wenn sie für jede Einsetzung denselben Wert haben. Multipliziere die Klammer aus.'), { bild: RECHTECK('a', 'b'), nachweis: [{ art: 'gleichwertig', zu: 'bild' }, { art: 'frei', grund: '2 · (a + b) = 2a + 2b' }].slice(1) }); },
    () => { const f = zz(2, 4), k = kind();
      return fehlersuche(`Ein Rechteck ist x cm breit und ${f}-mal so lang wie breit. ${k} gibt den Umfang in Zentimetern mit dem Term ${t(f + 1, 'x')} an. Beurteile den Term.`, t(2 * f + 2, 'x'), t(f + 1, 'x'), t(2 * f + 2, 'x'), 'umfang-halb', [[`${f}x²`, 'umfang-flaeche-verwechselt'], [t(2 * f + 1, 'x'), 'sach-schritt-vergessen'], [t(4 * f, 'x'), 'angaben-vertauscht']],
        H('E', 'Zum Umfang gehören alle vier Seiten. Schreibe sie einzeln auf.'), {}, true); },
    () => { const c = zz(2, 6);
      return term('Das Rechteck im Bild besteht aus zwei Teilen. Stelle einen Term für den Flächeninhalt des ganzen Rechtecks auf.', `x² + ${c}x`, X, [[t(4, 'x', 2 * c, ''), 'umfang-flaeche-verwechselt'], [`${c}x²`, 'term-ungleichartig'], [`2x + ${c}x`, 'quadrat-verdoppelt'], [`x² + ${c}`, 'verteilung-halb']],
        H('E', 'Der Flächeninhalt ist Höhe mal Breite. Du kannst das ganze Rechteck berechnen oder beide Teile einzeln.'), { form: 'frei', hoch: 2, bild: RB('x', ['x', c]), nachweis: [{ art: 'term', aus: 'bild' }] }); },
    () => { const c = zz(2, 6), f = zz(2, 5);
      if (c === f) return null;
      return zuordnen('Jedes Zahlenrätsel beginnt mit „Denke dir eine Zahl x“. Ordne jedem Rätsel den passenden Term zu.', mische([[`Addiere ${c}, multipliziere dann mit ${f}.`, `${f} · (x + ${c})`], [`Multipliziere mit ${f}, addiere dann ${c}.`, t(f, 'x', c, '')], [`Subtrahiere ${c}, multipliziere dann mit ${f}.`, `${f} · (x − ${c})`], [`Multipliziere mit ${f}, subtrahiere dann ${c}.`, t(f, 'x', -c, '')], [`Multipliziere mit ${c}, addiere dann ${f}.`, t(c, 'x', f, '')]]).slice(0, 4),
        H('E', 'Was zuerst gerechnet wird, steht in einer Klammer, wenn danach multipliziert wird.'), { nachweis: FREI('Reihenfolge der Rechenschritte: erst addieren, dann multiplizieren braucht eine Klammer') }); },
  ]);

  // ================= V2: Wert eines Terms, Wertetabelle =================
  const hEin = (n) => H(n, 'Schreibe statt x die Zahl. Rechne dann Punkt vor Strich.', ['Für x = 2 wird aus 4 · x + 1 die Rechnung 4 · 2 + 1 = 9.', 'Für x = 5 wird aus 2 · x + 3 die Rechnung 2 · 5 + 3 = 13.'], 'Schreibe den Term ab und setze die Zahl an die Stelle von x. Rechne erst mal, dann plus oder minus.');
  S(V2, 'F', [
    () => { const n = zz(2, 5), c = zz(1, 9), v = zz(2, 5);
      return luecken(Z(`Setze für x die Zahl ${v} ein.`, `${n} · x + ${c} = ${n} · {{a}} + ${c} = {{b}}`), { a: lk(v), b: lk(n * v + c, [[Number(`${n}${v}`) + c, 'term-aneinandergereiht'], [n + v + c, 'term-aneinandergereiht'], [n * (v + c), 'punkt-vor-strich']]) }, hEin('F'), { bild: SB([...mehr(n, 'x'), c], '?'), nachweis: [{ art: 'luecken', fuer: { x: v } }] }); },
    () => { const n = zz(2, 6), v = zz(2, 9);
      return antwort(Z('Jedes Stück im Bild ist x lang.', `Berechne den Wert des Terms ${n} · x für x = ${v}.`), n * v, 'd', [[Number(`${n}${v}`), 'term-aneinandergereiht'], [n + v, 'term-aneinandergereiht']], H('F', 'Das Zeichen · zwischen Zahl und x heißt: mal. Setze die Zahl für x ein.', ['Für x = 3 hat 5 · x den Wert 5 · 3 = 15.', 'Für x = 7 hat 2 · x den Wert 2 · 7 = 14.'], 'Schreibe statt x die Zahl. Rechne dann die Malaufgabe.'), [ein(`${n} · x`, { x: v })], { bild: SB(mehr(n, 'x'), '?') }); },
    () => { const n = zz(2, 4), c = zz(1, 5), xs = [1, 2, 3, 4];
      return wtab(Z(`Setze die Zahlen für x in den Term ${n} · x + ${c} ein.`, 'Fülle die Tabelle aus.'), 'x', `${n} · x + ${c}`, xs, (x) => n * x + c, [1, 2, 3], hEin('F'), {}, [], (x) => [[Number(`${n}${x}`) + c, 'term-aneinandergereiht'], [n + x + c, 'term-aneinandergereiht']]); },
    () => { const n = zz(2, 5), v = zz(2, 4), [ding, viele] = wahl(DINGE.slice(0, 4));
      if (n + v === n * v) return null;
      return auswahl(Z(`${ding} kostet x Euro.`, `Der Term ${n} · x gibt den Preis für ${n} ${viele} an.`, `Wähle den Preis für x = ${v}.`), [opt(`${n * v} €`, true), opt(`${n}${v} €`, false, 'term-aneinandergereiht'), opt(`${n + v} €`, false, 'term-aneinandergereiht')],
        H('F', 'Das Zeichen · zwischen Zahl und x heißt: mal. Setze die Zahl für x ein.', ['Für x = 3 hat 5 · x den Wert 5 · 3 = 15.', 'Für x = 6 hat 2 · x den Wert 2 · 6 = 12.'], 'Schreibe statt x den Preis für ein Stück. Rechne dann die Malaufgabe.'), { bild: SB(mehr(n, 'x'), 'Preis'), nachweis: [ein(`${n} · x`, { x: v })] }); },
    () => { const c = zz(3, 9), v = zz(2, 6);
      return antwort(Z(`Der Umfang des Dreiecks ist 2 · x + ${c}.`, `Berechne den Umfang für x = ${v}.`), 2 * v + c, 'd', [[Number(`2${v}`) + c, 'term-aneinandergereiht'], [v + c, 'umfang-halb'], [2 * (v + c), 'punkt-vor-strich']], hEin('F'), [ein(`2 · x + ${c}`, { x: v })], { bild: DREIECK('x', c) }); },
    () => { const n = zz(3, 5), v = zz(3, 4), c = zz(1, n * v - 2);
      if (c > 9) return null;
      return luecken(Z(`Setze für x die Zahl ${v} ein.`, `${n} · x − ${c} = ${n} · {{a}} − ${c} = {{b}}`), { a: lk(v), b: lk(n * v - c, [[Number(`${n}${v}`) - c, 'term-aneinandergereiht'], [n * v + c, 'sub-addiert'], [n * (v - c), 'punkt-vor-strich']].filter(([w]) => w >= 0)) }, hEin('F'), { bild: SB(mehr(n, 'x'), `${n} · x`), nachweis: [{ art: 'luecken', fuer: { x: v } }] }); },
  ]);
  const hEinG = (n) => H(n, 'Zwischen Zahl und Variable steht ein unsichtbarer Malpunkt: 3x heißt 3 · x. Setze die Zahl ein und rechne Punkt vor Strich.', ['Für x = 2 wird aus 4x + 1 die Rechnung 4 · 2 + 1 = 9.', 'Für x = 10 wird aus 6x + 5 die Rechnung 6 · 10 + 5 = 65.'], 'Schreibe den Term mit Malpunkt. Setze die Zahl an die Stelle von x. Rechne erst mal, dann plus oder minus.');
  S(V2, 'G', [
    () => { const n = zz(2, 6), c = zz(1, 9), xs = [0, 1, 2, 5, 10];
      return wtab(Z(`Setze die Zahlen für x in den Term ${n}x + ${c} ein.`, 'Fülle die Wertetabelle aus.'), 'x', `${n}x + ${c}`, xs, (x) => n * x + c, [0, 2, 3, 4], hEinG('G'), {}, [], (x) => [[Number(`${n}${x}`) + c, 'term-aneinandergereiht'], [n + x + c, 'term-aneinandergereiht']]); },
    () => { const n = zz(3, 9), v = zz(3, 9), c = zz(2, 9);
      return antwort(`Berechne den Wert des Terms ${n}x − ${c} für x = ${v}.`, n * v - c, 'd', [[Number(`${n}${v}`) - c, 'term-aneinandergereiht'], [n + v - c, 'term-aneinandergereiht'], [n * (v - c), 'punkt-vor-strich'], [n * v + c, 'sub-addiert']], hEinG('G'), [ein(`${n}x − ${c}`, { x: v })], { bild: SB(mehr(n, 'x'), `${n}x`) }); },
    () => { const f = zz(2, 6), c = zz(2, 9), v = zz(2, 9);
      return antwort(`Berechne den Wert des Terms ${f} · (x + ${c}) für x = ${v}.`, f * (v + c), 'd', [[f * v + c, 'klammer-ignoriert'], [f + v + c, 'term-aneinandergereiht']], H('G', 'Setze die Zahl ein. Rechne dann zuerst die Klammer aus.', ['Für x = 1 wird aus 3 · (x + 4) die Rechnung 3 · (1 + 4) = 3 · 5 = 15.', 'Für x = 10 wird aus 2 · (x + 5) die Rechnung 2 · (10 + 5) = 2 · 15 = 30.'], 'Schreibe statt x die Zahl. Rechne die Klammer aus. Nimm das Ergebnis mal den Faktor.'), [ein(`${f} · (x + ${c})`, { x: v })], { bild: RB(f, ['x', c]) }); },
    () => { const n = zz(2, 5), v = zz(2, 6), s = n * v + zz(3, 20);
      return luecken(Z(`Setze für x die Zahl ${v} ein.`, `${s} − ${n}x = ${s} − ${n} · {{a}} = {{b}}`), { a: lk(v), b: lk(s - n * v, [[(s - n) * v, 'punkt-vor-strich'], [s - Number(`${n}${v}`), 'term-aneinandergereiht'], [s + n * v, 'sub-addiert']].filter(([w]) => w >= 0)) }, hEinG('G'), { nachweis: [{ art: 'luecken', fuer: { x: v } }] }); },
    () => { const p = zz(2, 4), g = zz(5, 12), v1 = zz(2, 5), v2 = zz(6, 12);
      return sach(Z(`Ein Tarif kostet ${p}x + ${g} Euro im Monat.`, 'Dabei ist x die Zahl der Gigabyte.', 'Berechne die Kosten.'), [teil(`Kosten für x = ${v1}`, p * v1 + g, '€', [{ wert: (p + g) * v1, fehlvorstellung: 'term-ungleichartig' }]), teil(`Kosten für x = ${v2}`, p * v2 + g, '€', [{ wert: (p + g) * v2, fehlvorstellung: 'term-ungleichartig' }])],
        hEinG('G'), { nachweis: [ein(`${p}x + ${g}`, { x: v1 }), ein(`${p}x + ${g}`, { x: v2 })] }); },
    () => { const pa = zz(2, 3), ga = zz(8, 12), pb = pa + zz(2, 3), v = zz(2, 9);
      const A = pa * v + ga, B = pb * v;
      if (A === B) return null;
      return auswahl(Z(`Angebot A kostet ${pa}x + ${ga} Euro.`, `Angebot B kostet ${pb}x Euro.`, 'Dabei ist x die Zahl der Stunden.', `Entscheide für x = ${v}.`), [opt(`Angebot ${A < B ? 'A' : 'B'} ist günstiger.`, true), opt(`Angebot ${A < B ? 'B' : 'A'} ist günstiger.`, false, A < B ? 'term-ungleichartig' : 'sach-schritt-vergessen'), opt('Beide Angebote kosten gleich viel.', false)],
        H('G', 'Setze die Zahl in beide Terme ein. Vergleiche dann die beiden Werte.', ['Für x = 1 kostet 2x + 10 genau 12 Euro und 6x genau 6 Euro.', 'Für x = 10 kostet 2x + 10 genau 30 Euro und 6x genau 60 Euro.'], 'Berechne zuerst den Wert für Angebot A. Berechne dann den Wert für Angebot B. Der kleinere Wert ist günstiger.'), { nachweis: FREI(`A: ${pa} · ${v} + ${ga} = ${A}, B: ${pb} · ${v} = ${B}`) }); },
  ]);
  const hNeg = (n) => H(n, 'Setze eine negative Zahl immer in Klammern ein. Rechne dann Punkt vor Strich und achte auf die Vorzeichen.', null, 'Schreibe den Term mit Malpunkt und setze die Zahl in Klammern ein, zum Beispiel 3 · (−4) + 7.');
  S(V2, 'M', [
    () => { const n = zz(2, 6), c = zz(2, 15), v = -zz(2, 7);
      return antwort(`Berechne den Wert des Terms ${n}x + ${c} für x = ${zt(v)}.`, n * v + c, 'd', [[-n * v + c, 'vorzeichen-vergessen'], [-(n * v + c), 'vorzeichen-vergessen'], [n + v + c, 'term-aneinandergereiht']], hNeg('M'), [ein(`${n}x + ${c}`, { x: v })]); },
    () => { const c = zz(4, 12), n = zz(2, 5), v = -zz(2, 6);
      return gw(`In den Term ${c} − ${n}x wird x = ${zt(v)} eingesetzt. Wähle die richtige Rechnung.`, `${c} − ${n}x`, `${c} − ${n} · (${zt(v)})`, [[`${c} − ${n} − ${-v}`, 'einsetzen-ohne-klammer'], [`${c} − ${n} · ${-v}`, 'vorzeichen-vergessen'], [`${c} − ${n}${-v}`, 'term-aneinandergereiht']], hNeg('M'), {}, { fuer: { x: v } }); },
    () => { const n = zz(2, 5), c = zz(1, 9), xs = [-2, -1, 0, 1, 2];
      return wtab(`Setze die Zahlen für x in den Term ${n}x − ${c} ein und fülle die Wertetabelle aus.`, 'x', `${n}x − ${c}`, xs, (x) => n * x - c, [0, 1, 2, 4], hNeg('M'), {}, [], (x) => [[-n * x - c, 'vorzeichen-vergessen'], [n * x + c, 'sub-addiert']]); },
    () => { const n = zz(2, 5), v = -zz(2, 6);
      return antwort(`Berechne den Wert des Terms x² + ${n}x für x = ${zt(v)}.`, v * v + n * v, 'd', [[-v * v + n * v, 'einsetzen-ohne-klammer'], [2 * v + n * v, 'quadrat-verdoppelt'], [v * v - n * v, 'vorzeichen-vergessen']], H('M', 'Das Quadrat einer negativen Zahl ist positiv: (−3)² = (−3) · (−3) = 9. Setze die Zahl in Klammern ein.', null, `Schreibe (${zt(v)})² + ${n} · (${zt(v)}). Rechne erst das Quadrat und das Produkt, dann die Summe.`), [ein(`x² + ${n}x`, { x: v })]); },
    () => { const m = zz(2, 5), n = zz(2, 5), a = zz(2, 6), b = -zz(2, 5);
      return antwort(`Berechne den Wert des Terms ${m}a − ${n}b für a = ${a} und b = ${zt(b)}.`, m * a - n * b, 'd', [[m * a + n * b, 'minus-minus-uebersehen'], [-(m * a - n * b), 'vorzeichen-vergessen'], [m * a - n * -b - 0, 'minus-minus-uebersehen']], hNeg('M'), [ein(`${m}a − ${n}b`, { a, b })]); },
    () => { const f = zz(2, 4), c = zz(2, 5), v = zz(1, 3), k = kind(), w1 = f * (v + c), w2 = f * v + c;
      return auswahl(`${k} behauptet: „Die Terme ${f} · (x + ${c}) und ${f}x + ${c} sind gleichwertig.“ Setze x = ${v} in beide Terme ein und beurteile die Behauptung.`, [opt(`Die Behauptung stimmt nicht: Die Terme haben die Werte ${w1} und ${w2}.`, true), opt(`Die Behauptung stimmt: Beide Terme haben den Wert ${w1}.`, false, 'verteilung-halb'), opt(`Die Behauptung stimmt: Beide Terme haben den Wert ${w2}.`, false, 'klammer-ignoriert'), opt(`Die Behauptung stimmt nicht: Die Terme haben die Werte ${f + v + c} und ${w2}.`, false, 'term-aneinandergereiht')],
        H('M', 'Gleichwertige Terme haben für jede Einsetzung denselben Wert. Ein einziges Gegenbeispiel reicht.', null, 'Berechne beide Werte einzeln: erst die Klammer, dann das Produkt.'), { nachweis: FREI(`${f} · (${v} + ${c}) = ${w1}, ${f} · ${v} + ${c} = ${w2}`) }); },
  ]);
  S(V2, 'E', [
    () => { const n = wahl([2, 4, 5]), z = wahl([1, 3].filter((x) => x < n)), v = -n * zz(1, 4), c = zz(2, 9);
      return antwort(`Berechne den Wert des Terms ${z}⁄${n}x + ${c} für x = ${zt(v)}.`, (z * v) / n + c, 'd', [[-(z * v) / n + c, 'vorzeichen-vergessen'], [(z * v) / n - c, 'sub-addiert']], H('E', 'Die Vorzahl ist ein Bruch: Multipliziere die eingesetzte Zahl mit dem Bruch. Setze negative Zahlen in Klammern.'), [ein(`${z}⁄${n}x + ${c}`, { x: v })]); },
    () => { const n = zz(2, 6), v = -zz(2, 6);
      return antwort(`Berechne den Wert des Terms x² − ${n}x für x = ${zt(v)}.`, v * v - n * v, 'd', [[v * v + n * v, 'minus-minus-uebersehen'], [-v * v - n * v, 'einsetzen-ohne-klammer'], [2 * v - n * v, 'quadrat-verdoppelt']], H('E', 'Setze die negative Zahl in Klammern ein. Das Quadrat ist positiv, und minus mal minus ergibt plus.'), [ein(`x² − ${n}x`, { x: v })]); },
    () => { const f = zz(2, 4), a = -zz(1, 4), b = zz(2, 5);
      return antwort(`Berechne den Wert des Terms ${f} · (a − b) − ab für a = ${zt(a)} und b = ${b}.`, f * (a - b) - a * b, 'd', [[f * (a - b) + a * b, 'minus-minus-uebersehen'], [f * a - b - a * b, 'klammer-ignoriert'], [f * (a + b) - a * b, 'vorzeichen-vergessen']], H('E', 'Rechne erst die Klammer, dann die Produkte. Das Produkt ab ist hier negativ: Minus mal Plus ergibt Minus.'), [ein(`${f} · (a − b) − ab`, { a, b })]); },
    () => { const n = zz(2, 5), c = zz(2, 9), v = -zz(2, 6), w = n * v - c;
      return antwort(`Der Term ${n}x − ${c} hat den Wert ${zt(w)}. Bestimme die Zahl, die für x eingesetzt wurde.`, v, 'd', [[-v, 'vorzeichen-vergessen'], [(w - c) / n, 'sub-addiert']].filter(([x]) => Number.isInteger(x)), H('E', 'Rechne rückwärts: Mache erst die Subtraktion rückgängig, dann die Multiplikation.'), [{ art: 'rueckwaerts', term: `${n}x − ${c}`, wert: w, variable: 'x' }]); },
    () => { const n = -zz(2, 4), c = zz(1, 6), xs = [-3, -1, 2, 4];
      return wtab(`Fülle die Wertetabelle für den Term ${zt(n)}x + ${c} aus. In einer Spalte fehlt die eingesetzte Zahl.`, 'x', `${zt(n)}x + ${c}`, xs, (x) => n * x + c, [0, 1, 2], H('E', 'Minus mal Minus ergibt Plus. Für die fehlende Zahl rechnest du rückwärts.'), {}, [3], (x) => [[-n * x + c, 'vorzeichen-vergessen'], [n * x - c, 'sub-addiert']]); },
    () => { const v = -zz(2, 5), c = zz(1, 6), k = kind();
      return auswahl(`${k} setzt x = ${zt(v)} in den Term x² + ${c} ein und rechnet: ${zt(v)}² + ${c} = ${zt(-v * v + c)}. Beurteile die Rechnung.`, [opt(`Die Rechnung stimmt nicht: Die negative Zahl gehört in Klammern, und (${zt(v)})² + ${c} = ${v * v + c}.`, true), opt('Die Rechnung stimmt.', false, 'einsetzen-ohne-klammer'), opt(`Die Rechnung stimmt nicht: Richtig ist 2 · (${zt(v)}) + ${c} = ${zt(2 * v + c)}.`, false, 'quadrat-verdoppelt'), opt(`Die Rechnung stimmt nicht: Richtig ist (${zt(v)})² + ${c} = ${zt(-(v * v) - c)}.`, false, 'vorzeichen-vergessen')],
        H('E', 'Ohne Klammer gilt das Quadrat nur für die Zahl, nicht für das Minuszeichen.'), { nachweis: FREI(`(${zt(v)})² + ${c} = ${v * v + c}`) }); },
  ]);
}
