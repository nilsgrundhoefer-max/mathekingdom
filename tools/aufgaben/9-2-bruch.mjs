// Aufgaben zu 9.2.4 „Bruchgleichungen“ (B1, B2) und zum Abstecher 9.2.X2 „Wurzelgleichungen“ (W1) nach ADR 0079.
// B1: Bruchgleichungen, die auf quadratische Gleichungen führen. F und G nennen die Zahl, die man nicht einsetzen darf,
// M schreibt D = ℚ \ {…}, E schreibt D = ℝ \ {…}. B2: Textaufgaben dazu (Kosten pro Person, Fahrzeiten, Zuflüsse, Zahlenrätsel).
// W1: Wurzelgleichungen. Die Probe ist Pflicht; F und G haben keine Scheinlösung, das Wort „Scheinlösung“ steht ab M.
// Ein Bruchterm steht gestapelt im Text: {12⁄x−2}. Lösungen mit Wurzeln gibt es hier nicht.
// Typische Fehler: malnehmen statt teilen, die verbotene Zahl als Lösung nennen, nicht jedes Glied multiplizieren,
// nur eine Seite quadrieren, die Probe weglassen, eine negative Anzahl nennen.

import { S, H, Z, zz, wahl, mische, kind, Er, B, L, bf, luecken, tabelle, zuordnen, lk, zl, wahl1, FREI, n2t, sm, q2, nf, wt, opt, aw,
  QUAD, BRU, WGL, RG, WTAB, VERB, PAARE, SEITEN, ls, urt, aussagen } from './9-2-gemeinsam.mjs';

const B1 = '9.2.4-B1', B2 = '9.2.4-B2', W1 = '9.2.X2-W1';
const QV = 'quad-loesung-vergessen', PV = 'pq-vorzeichen', DM = 'bruchgl-definitionsmenge', NA = 'bruchgl-nicht-alle-glieder', MS = 'bruchgl-mal-statt-geteilt';
const WP = 'wurzelgl-probe-fehlt', WS = 'wurzelgl-eine-seite', SN = 'sach-negative-loesung', VT = 'verhaeltnis-vertauscht', KI = 'klammer-ignoriert';
const VZ = 'vorzeichen-vergessen', SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', QD = 'quadrat-verdoppelt', TZ = 'tabelle-falsche-zeile', WH = 'wurzel-halbiert';
const LOESE = 'Löse die Gleichung.';
const WERT = (t) => ({ art: 'wert', term: t });
const TEILER = { 12: [1, 2, 3, 4, 6], 18: [1, 2, 3, 6, 9], 20: [1, 2, 4, 5, 10], 24: [1, 2, 3, 4, 6] };
// Zwei Zeilen: der Bruchterm und die rechte Seite der Gleichung.
const zweiTab = (N, rechts, f, xs) => ({ kopf: ['x', ...xs.map(n2t)], zeilen: [[bf(N, 'x'), ...xs.map((x) => n2t(N / x))], [rechts, ...xs.map((x) => n2t(f(x)))]] });
// Wurzelgleichung √(ax + b) = x + c mit der quadrierten Gleichung.
const wg = (a, b, c) => { const r = sm([1, 'x'], [c, '']); return [`√(${sm([a, 'x'], [b, ''])}) = ${r}`, `${sm([a, 'x'], [b, ''])} = ${c === 0 ? 'x²' : `(${r})²`}`]; };
const mitLuecken = (n, ...namen) => ({ ...n, luecken: namen });

export function bruch9() {
  // ================= B1: Bruchgleichungen =================
  const hB1F = H('F', 'Durch 0 kannst du nicht teilen. Darum darf der Nenner eines Bruchs nie 0 sein.',
    ['Bei 12 : x darfst du für x nicht 0 einsetzen. Für x = 3 ist 12 : 3 = 4.', 'Bei 20 : x darfst du für x nicht 0 einsetzen. Für x = 4 ist 20 : 4 = 5.'],
    'Schau in die Tabelle. Bei „geht nicht“ ist der Nenner 0.');
  S(B1, 'F', [
    () => { const d = zz(1, 5), t = bf(12, `x − ${d}`);
      return wahl1(Z(`Die Tabelle zeigt die Werte von ${t}.`, 'Eine Zahl darfst du für x nicht einsetzen.', 'Kreuze diese Zahl an.'), String(d), [['0', DM], ['12', DM]], hB1F,
        { daten: wt(t, [d, d + 1, d + 2, d + 3, d + 4], (x) => 12 / (x - d)), nachweis: [VERB(`${t} = 1`, [d]), WTAB(t)] }); },
    () => { const N = wahl([12, 18, 20, 24]), x0 = wahl(TEILER[N].slice(1)), c = N / x0, t = bf(N, 'x'), g = `${t} = ${c}`;
      return luecken(Z(`Die Gleichung heißt ${g}.`, 'Lies die Lösung in der Tabelle ab.', 'x = {{a}}'), { a: lk(x0, [[N * c, MS], [c, TZ]]) }, hB1F,
        { daten: wt(t, [0, ...TEILER[N]], (x) => N / x), nachweis: [BRU(g, 'x', `${N} = ${c}x`, [0], [x0], { luecken: ['a'] }), WTAB(t)] }); },
    () => { const d = zz(1, 6), t = bf(12, `x − ${d}`);
      return luecken(Z(`Der Bruchterm heißt ${t}.`, `Ergänze: Der Nenner x − ${d} wird 0 für x = {{a}}.`), { a: lk(d, [[-d, VZ], [0, DM]]) }, hB1F,
        { daten: wt(t, [d, d + 1, d + 2, d + 3, d + 4], (x) => 12 / (x - d)), nachweis: [mitLuecken(VERB(`${t} = 1`, [d]), 'a'), WTAB(t)] }); },
    () => { const N = wahl([12, 18, 20, 24]), xs = TEILER[N], t = `${N} : x`;
      return tabelle('Ergänze die Tabelle.', ['x', ...xs], [[t, N / xs[0], L('a'), L('b'), N / xs[3], L('c')]], { a: lk(N / xs[1], [[N * xs[1], MS]]), b: lk(N / xs[2], [[N * xs[2], MS]]), c: lk(N / xs[4], [[N * xs[4], MS]]) }, hB1F, { nachweis: [WTAB(t)] }); },
    () => { const [N, d, r, xs] = wahl([[6, -1, 3, [1, 2, 3, 6]], [12, -1, 4, [1, 2, 3, 4, 6]], [6, 1, 2, [1, 2, 3, 6]], [12, 1, 3, [1, 2, 3, 4, 6]], [20, 1, 4, [1, 2, 4, 5, 10]], [20, -1, 5, [1, 2, 4, 5, 10]]]);
      const rechts = sm([1, 'x'], [d, '']), g = `${bf(N, 'x')} = ${rechts}`;
      return luecken(Z(`Die Gleichung heißt ${g}.`, 'Vergleiche die beiden Zeilen der Tabelle.', 'Ergänze: Beide Seiten sind gleich für x = {{a}}.'), { a: lk(r, [[N / r, TZ]]) }, hB1F,
        { daten: zweiTab(N, rechts, (x) => x + d, xs), nachweis: [BRU(g, 'x', `${N} = x² ${d > 0 ? '+' : '−'} x`, [0], [r, -r - d], { welche: 'positiv', luecke: 'a' }), WTAB(bf(N, 'x')), WTAB(rechts, { zeile: 1 })] }); },
    () => { const N = wahl([12, 18, 20, 24]), x0 = wahl(TEILER[N].slice(1)), c = N / x0, t = bf(N, 'x'), g = `${t} = ${c}`;
      return aussagen('Kreuze die richtige Aussage an.', [[`${x0} ist eine Lösung von ${g}`, true], [`${c} ist eine Lösung von ${g}`, false, TZ], [`0 ist eine Lösung von ${g}`, false, DM]], hB1F, { daten: wt(t, [0, ...TEILER[N]], (x) => N / x), nachweis: [WTAB(t)] }); },
  ]);
  const hB1G = H('G', 'Schreibe zuerst auf, welche Zahl du nicht einsetzen darfst. Multipliziere dann beide Seiten mit dem Nenner und löse die neue Gleichung.',
    ['{6⁄x} = x + 1: Die Zahl 0 ist verboten. Mal x ergibt 6 = x² + x. Die Lösungen sind 2 und −3.', '{8⁄x} = x − 2: Die Zahl 0 ist verboten. Mal x ergibt 8 = x² − 2x. Die Lösungen sind 4 und −2.'],
    'Multipliziere jedes Glied mit dem Nenner. Bringe dann alles auf eine Seite und nimm die Lösungsformel.');
  S(B1, 'G', [
    () => { const d = zz(1, 6), c = wahl([2, 3, 4, 6]), t = bf(12, `x + ${d}`);
      return wahl1(Z(`Die Gleichung heißt ${t} = ${c}.`, 'Eine Zahl darfst du für x nicht einsetzen.', 'Kreuze diese Zahl an.'), n2t(-d), [[String(d), VZ], ['0', DM]], hB1G,
        { daten: wt(t, [-d - 1, -d, -d + 1, -d + 2, -d + 3], (x) => 12 / (x + d)), nachweis: [VERB(`${t} = ${c}`, [-d]), WTAB(t)] }); },
    () => { const [N, d, r, xs] = wahl([[6, 1, 2, [1, 2, 3, 6]], [12, 1, 3, [1, 2, 3, 4, 6]], [20, 1, 4, [1, 2, 4, 5, 10]], [8, 2, 2, [1, 2, 4, 8]], [15, 2, 3, [1, 3, 5, 15]], [10, 3, 2, [1, 2, 5, 10]], [18, 3, 3, [1, 2, 3, 6, 9]]]);
      const rechts = `x + ${d}`, g = `${bf(N, 'x')} = ${rechts}`;
      return ls(Z('Die Tabelle zeigt eine der Lösungen.', LOESE, g), g, [r, -r - d], [[[-r, r + d], PV]], hB1G,
        { daten: zweiTab(N, rechts, (x) => x + d, xs), nachweis: [BRU(g, 'x', `${N} = x² + ${d}x`, [0], [r, -r - d]), WTAB(bf(N, 'x')), WTAB(rechts, { zeile: 1 })] }); },
    () => { const d = zz(1, 4), r = zz(d + 1, d + 5), N = r * (r - d), g = `${bf(N, 'x')} = x − ${d}`;
      return luecken(Z(`Löse ${g} Schritt für Schritt.`, 'Multipliziere beide Seiten mit x.', `${N} = x² − {{a}}x`, `x² − ${d}x − ${N} = 0`, 'x₁ = {{b}} und x₂ = {{c}}'), { a: lk(d, [[-d, VZ]]), b: lk(r), c: lk(d - r, [[r - d, PV]]) }, hB1G,
        { reihenfolgeEgal: ['b', 'c'], nachweis: [BRU(g, 'x', `${N} = x² − ${d}x`, [0], [r, d - r], { luecken: ['b', 'c'] }), RG(`x · (x − ${d}) = x² − {{a}}x`)] }); },
    () => { const r = zz(2, 6), c = r * (r - 1), g = `${bf(`x + ${c}`, 'x')} = x`;
      return ls(Z(LOESE, g), g, [r, 1 - r], [[[-r, r - 1], PV]], hB1G, { nachweis: [BRU(g, 'x', `x + ${c} = x²`, [0], [r, 1 - r])] }); },
    () => { const d = zz(1, 4), r = zz(d + 1, d + 5), N = r * (r - d), k = kind(), ok = zz(0, 1), beh = ok ? [r, d - r] : [-r, r - d], g = `${bf(N, 'x')} = x − ${d}`;
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x₁ = ${n2t(beh[0])} und x₂ = ${n2t(beh[1])}.`, 'Beurteile die Lösung.'), g, beh, [r, d - r], PV, [[[r], QV], [[-r, r - d], PV]], hB1G,
        { nachweis: { mal: 'x', bruchfrei: `${N} = x² − ${d}x`, verboten: ['0'] } }); },
    () => { const d = zz(1, 6), c = wahl([2, 3, 4, 6]), t = bf(12, `x − ${d}`), g = `${t} = ${c}`, x0 = d + 12 / c;
      return luecken(Z(`Die Gleichung heißt ${g}.`, 'Ergänze: Nicht einsetzen darfst du x = {{a}}.', 'Ergänze die Lösung: x = {{b}}'), { a: lk(d, [[-d, VZ], [0, DM]]), b: lk(x0, [[12 * c + d, MS], [12 / c, SS]]) }, hB1G,
        { daten: wt(t, [d, d + 1, d + 2, d + 3, d + 4, d + 6], (x) => 12 / (x - d)), nachweis: [mitLuecken(VERB(g, [d]), 'a'), BRU(g, `(x − ${d})`, `12 = ${c} · (x − ${d})`, [d], [x0], { welche: 'einzige', luecke: 'b' }), WTAB(t)] }); },
  ]);
  const hB1M = H('M', 'Bestimme zuerst die Definitionsmenge: Alle Zahlen, für die ein Nenner 0 wird, sind ausgeschlossen. Multipliziere dann jedes Glied mit dem Hauptnenner und vergleiche die Lösungen am Ende mit der Definitionsmenge.',
    'Setze jeden Nenner gleich 0 und schließe diese Zahlen aus. Multipliziere dann beide Seiten mit dem Hauptnenner.');
  S(B1, 'M', [
    () => { const d = zz(1, 8), a = zz(2, 9), b = zz(1, 9), c = zz(1, 5), g = `${bf(a, `x − ${d}`)} + ${bf(b, 'x')} = ${c}`;
      return wahl1(Z('Bestimme die Definitionsmenge der Gleichung.', g), `D = ℚ \\ {0; ${d}}`, [[`D = ℚ \\ {${d}}`, DM], [`D = ℚ \\ {0; −${d}}`, VZ], [`D = ℚ \\ {−${d}}`, VZ]], hB1M, { nachweis: [VERB(g, [0, d])] }); },
    () => { const c = zz(1, 5), r = zz(c + 1, c + 5), N = r * (r - c), g = `${bf(N, 'x')} + ${c} = x`;
      return ls(Z(LOESE, g), g, [r, c - r], [[[-r, r - c], PV]], hB1M, { nachweis: [BRU(g, 'x', `${N} + ${c}x = x²`, [0], [r, c - r])] }); },
    () => { const d = zz(1, 5), r = zz(d + 1, d + 5), N = r * (r - d), g = `${bf(N, `x − ${d}`)} = x`;
      return ls(Z(`Im Heft: Bestimme die Definitionsmenge von ${g} und löse die Gleichung.`, 'Gib die Lösungen hier ein.'), g, [r, d - r], [[[-r, r - d], PV]], hB1M, { nachweis: [BRU(g, `(x − ${d})`, `${N} = x · (x − ${d})`, [d], [r, d - r])] }); },
    () => { const a = zz(2, 9), g = `${bf('x²', `x − ${a}`)} = ${bf(a * a, `x − ${a}`)}`;
      return ls(Z('Löse die Gleichung. Beachte die Definitionsmenge.', g), g, [-a], [[[a, -a], DM], [[a], DM]], hB1M, { nachweis: [BRU(g, `(x − ${a})`, `x² = ${a * a}`, [a], [-a])] }); },
    () => { const [a, d, c, lsg] = wahl([[2, 3, 1, [3, -2]], [6, 5, 1, [10, -3]], [4, 3, 2, [3, -2]], [3, 8, 1, [4, -6]], [6, 1, 5, [2, -0.6]]]), g = `${bf(a, 'x')} + ${bf(a, `x + ${d}`)} = ${c}`;
      return ls(Z(LOESE, g), g, lsg, [[lsg.map((x) => -x), PV]], hB1M, { nachweis: [BRU(g, `x · (x + ${d})`, `${a} · (x + ${d}) + ${a}x = ${c} · x · (x + ${d})`, [0, -d], lsg)] }); },
    () => { const a = zz(1, 6), b = zz(-6, 7), k = kind(), g = `${bf(`x² − ${a + b}x`, `x − ${a}`)} = ${bf(n2t(-a * b), `x − ${a}`)}`;
      return b === a || b === 0 || a + b <= 0 ? null : urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x₁ = ${a} und x₂ = ${n2t(b)}.`, 'Beurteile die Lösung.'), g, [a, b], [b], DM, [[[a], DM], [[], DM]], hB1M,
        { nachweis: { mal: `(x − ${a})`, bruchfrei: `x² − ${a + b}x = ${n2t(-a * b)}`, verboten: [String(a)] } }); },
  ]);
  const hB1E = H('E', 'Schließe zuerst alle Zahlen aus, für die ein Nenner 0 wird: D = ℝ \\ {…}. Multipliziere jedes Glied auf beiden Seiten mit dem Hauptnenner. Eine Zahl, die nicht in der Definitionsmenge liegt, ist keine Lösung, auch wenn sie die neue Gleichung löst.');
  S(B1, 'E', [
    () => { const k = zz(2, 9), a = zz(2, 9), g = `${bf(a, `x² − ${k * k}`)} = ${bf(1, 'x')}`;
      return wahl1(Z('Bestimme die Definitionsmenge der Gleichung.', g), `D = ℝ \\ {−${k}; 0; ${k}}`, [[`D = ℝ \\ {0; ${k}}`, QV], [`D = ℝ \\ {0; ${k * k}}`, DM], [`D = ℝ \\ {−${k}; ${k}}`, DM], [`D = ℝ \\ {${k * k}}`, DM]], hB1E, { nachweis: [VERB(g, [-k, 0, k])] }); },
    () => { const [c, e, lsg] = wahl([[2, 3, [2, 0.5]], [3, 5, [1.5, 0.5]]]), g = `${bf('x', 'x − 1')} + ${bf(c, 'x')} = ${e}`;
      return ls(Z(`Im Heft: Bestimme die Definitionsmenge von ${g} und löse die Gleichung.`, 'Gib die Lösungen hier ein.'), g, lsg, [[lsg.map((x) => -x), PV]], hB1E,
        { nachweis: [BRU(g, 'x · (x − 1)', `x² + ${c} · (x − 1) = ${e} · x · (x − 1)`, [0, 1], lsg)] }); },
    () => { const r = zz(2, 6), s = wahl([1, 3, 5]), b = 2 * r - s, rechts = sm([2, 'x'], [-b, '']), g = `${bf(r * s, 'x')} = ${rechts}`;
      return b === 0 ? null : ls(Z(LOESE, g), g, [r, -s / 2], [[[-r, s / 2], PV], [[r], QV]], hB1E, { nachweis: [BRU(g, 'x', `${r * s} = x · (${rechts})`, [0], [r, -s / 2])] }); },
    () => { const a = zz(1, 5), v = zz(-6, 6), b = -(a + v), c = -a * v, g = `${bf(q2(1, b, 0), `x − ${a}`)} = ${bf(n2t(c), `x − ${a}`)}`;
      return v === a || v === 0 || b === 0 ? null : ls(Z(LOESE, g), g, [v], [[[a, v], DM], [[a], DM]], hB1E, { nachweis: [BRU(g, `(x − ${a})`, `${q2(1, b, 0)} = ${n2t(c)}`, [a], [v])] }); },
    () => { const d = zz(1, 5), r = zz(d + 1, d + 6), a = r * (r - d), g = `${bf('a', 'x')} = x − ${d}`;
      return luecken(Z(`Die Gleichung ${g} hat die Lösung ${r}.`, 'Bestimme a und die zweite Lösung.', 'a = {{a}}', 'x₂ = {{z}}'), { a: lk(a, [[r - d, SS], [r * (r + d), VZ]]), z: lk(d - r, [[r - d, PV]]) }, hB1E,
        { nachweis: [RG(`{{a}} : ${r} = ${r} − ${d}`, `{{a}} : ({{z}}) = {{z}} − ${d}`), BRU(`${bf(a, 'x')} = x − ${d}`, 'x', `${a} = x² − ${d}x`, [0], [r, d - r], { beleg: true })] }); },
    () => { const c = zz(1, 5), r = zz(c + 1, c + 5), N = r * (r - c), k = kind(), w = Math.sqrt(N + c), g = `${bf(N, 'x')} + ${c} = x`;
      const beh = Number.isInteger(w) ? [w, -w] : [`√${N + c}`, `−√${N + c}`];
      return [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23].includes(N + c) || Number.isInteger(w) ? urt(Z(`${k} löst die Gleichung ${g} und rechnet:`, `${N} + ${c} = x²`, `x₁ = ${n2t(beh[0])} und x₂ = ${n2t(beh[1])}`, 'Beurteile die Lösung.'), g, beh, [r, c - r], NA, [[[-r, r - c], PV], [[r], QV]], hB1E,
        { nachweis: { mal: 'x', bruchfrei: `${N} + ${c}x = x²`, verboten: ['0'] } }) : null; },
  ]);

  // ================= B2: Textaufgaben zu Bruchgleichungen =================
  const hB2F = H('F', 'Beim gerechten Teilen rechnest du geteilt: Kosten geteilt durch die Anzahl der Personen.',
    ['4 Personen teilen sich 80 €. Jede zahlt 20 €, denn 80 : 4 = 20.', '5 Personen teilen sich 100 €. Jede zahlt 20 €, denn 100 : 5 = 20.'],
    'Schau in die Tabelle. Suche oben die Anzahl und lies darunter die Kosten ab.');
  const PERS = [2, 3, 4, 5, 6];
  const kosten = (T) => ({ kopf: ['Personen', ...PERS], zeilen: [['Kosten pro Person in €', ...PERS.map((x) => T / x)]] });
  S(B2, 'F', [
    () => { const N = wahl([12, 24, 36]), xs = [2, 3, 4, 6];
      return wahl1(Z(`${N} Kekse werden gerecht an x Kinder verteilt.`, 'Kreuze den Term für die Kekse pro Kind an.'), `${N} : x`, [[`${N} · x`, MS], [`x : ${N}`, VT]], hB2F,
        { daten: { kopf: ['Kinder', ...xs], zeilen: [['Kekse pro Kind', ...xs.map((x) => N / x)]] }, nachweis: [WTAB(`${N} : x`), ...FREI('Gerecht verteilen heißt teilen')] }); },
    () => { const T = wahl([60, 120, 180, 240]), i = zz(0, 3), x0 = PERS[i];
      return zl(Z(`Eine Gruppe mietet eine Hütte für ${T} €.`, 'Alle zahlen gleich viel.', `Lies ab, wie viel Euro jede von ${x0} Personen zahlt.`), T / x0, [[T / PERS[i + 1], TZ], [T * x0, MS]], hB2F,
        { einheit: '€', daten: kosten(T), nachweis: [WERT(`${T} : ${x0}`), WTAB(`${T} : x`)] }); },
    () => { const T = wahl([60, 120, 180, 240]), x0 = wahl(PERS), c = T / x0;
      return luecken(Z(`Eine Gruppe mietet eine Hütte für ${T} €.`, `Jede Person zahlt ${c} €.`, 'Lies die Anzahl der Personen in der Tabelle ab.', 'Es sind {{a}} Personen.'), { a: lk(x0, [[c, TZ]]) }, hB2F,
        { daten: kosten(T), nachweis: [RG(`${T} : {{a}} = ${c}`), WTAB(`${T} : x`)] }); },
    () => { const T = wahl([60, 120, 180]), t = `${T} : x`;
      return tabelle(Z(`Eine Gruppe teilt sich ${T} € gerecht.`, 'Ergänze die Kosten pro Person in Euro.'), ['Personen', 2, 3, 4, 5], [['Kosten pro Person in €', L('a'), L('b'), T / 4, L('c')]], { a: lk(T / 2, [[T * 2, MS]]), b: lk(T / 3, [[T * 3, MS]]), c: lk(T / 5, [[T * 5, MS]]) }, hB2F, { nachweis: [WTAB(t)] }); },
    () => { const T = wahl([60, 120, 180, 240]), [x1, x2] = mische(PERS).slice(0, 2).sort((a, b) => a - b);
      return zl(Z(`Eine Gruppe mietet eine Hütte für ${T} €.`, `Erst wollen ${x1} Personen mitfahren.`, `Dann sind es ${x2} Personen.`, 'Berechne, wie viel Euro jede Person jetzt weniger zahlt.'), T / x1 - T / x2, [[T / x2, SS], [T / x1, SS]], hB2F,
        { einheit: '€', daten: kosten(T), nachweis: [WERT(`${T} : ${x1} − ${T} : ${x2}`), WTAB(`${T} : x`)] }); },
    () => { const T = wahl([60, 120, 180, 240]), x0 = wahl(PERS), c = T / x0;
      return wahl1(Z(`x Personen teilen sich ${T} € gerecht.`, `Jede Person zahlt ${c} €.`, 'Kreuze die passende Gleichung an.'), `${T} : x = ${c}`, [[`${T} · x = ${c}`, MS], [`x : ${T} = ${c}`, VT]], hB2F,
        { daten: kosten(T), nachweis: [BRU(`${bf(T, 'x')} = ${c}`, 'x', `${T} = ${c}x`, [0], [x0], { beleg: true }), WTAB(`${T} : x`), ...FREI('Gerecht teilen: Kosten geteilt durch Anzahl')] }); },
  ]);
  const hB2G = H('G', 'Kosten pro Person sind Gesamtkosten geteilt durch die Anzahl. Nimm am Ende nur die Lösung, die zur Frage passt. Eine Anzahl ist nie negativ.',
    ['Die Gleichung x² + 2x − 24 = 0 hat die Lösungen 4 und −6. Es sind 4 Personen.', 'Die Gleichung x² + 2x − 80 = 0 hat die Lösungen 8 und −10. Es sind 8 Personen.'],
    'Löse die Gleichung mit der Lösungsformel. Streiche die Lösung, die nicht zur Frage passt.');
  S(B2, 'G', [
    () => { const [T, x, k, m] = wahl([[240, 10, 2, 4], [120, 8, 2, 3], [120, 10, 2, 2], [180, 10, 5, 6], [360, 18, 2, 2], [120, 4, 2, 10]]), g = nf(k, -T * k / m);
      return zl(Z(`Eine Gruppe mietet einen Bus für ${T} €.`, `Mit ${k} Personen mehr zahlt jede Person ${m} € weniger.`, `Für die Anzahl x der Personen gilt ${g}.`, 'Berechne die Anzahl der Personen.'), x, [[-x - k, SN], [x + k, SF]], hB2G,
        { daten: { kopf: ['Personen', 'x', `x + ${k}`], zeilen: [['Kosten pro Person in €', `${T} : x`, `${T} : (x + ${k})`]] }, nachweis: [QUAD(g, [x, -x - k], { welche: 'positiv' })] }); },
    () => { const T = wahl([120, 180, 240, 360]), k = zz(2, 5);
      return wahl1(Z(`x Personen teilen sich ${T} € gerecht.`, `Dann kommen ${k} Personen dazu.`, 'Kreuze den Term für die neuen Kosten pro Person an.'), `${T} : (x + ${k})`, [[`${T} : x + ${k}`, KI], [`${T} · (x + ${k})`, MS]], hB2G,
        { nachweis: FREI('Gesamtkosten geteilt durch die neue Anzahl') }); },
    () => { const d = zz(1, 4), r = zz(2, 6), N = r * (r + d), k = kind(), g = `${bf(N, 'x')} = x + ${d}`;
      return luecken(Z(`${k} teilt ${N} durch eine Zahl.`, `Das Ergebnis ist um ${d} größer als die Zahl.`, `Dazu gehört die Gleichung ${g}.`, 'Ergänze: Die Zahl ist {{a}} oder {{b}}.'), { a: lk(r, [[r + d, SF]]), b: lk(-r - d, [[-r, PV]]) }, hB2G,
        { reihenfolgeEgal: ['a', 'b'], nachweis: [BRU(g, 'x', `${N} = x² + ${d}x`, [0], [r, -r - d], { luecken: ['a', 'b'] })] }); },
    () => { const T = wahl([60, 120]), t = `${T} : x`;
      return wahl1(Z(`x Personen teilen sich ${T} € gerecht.`, `Jede Person zahlt ${T} : x Euro.`, 'Eine Anzahl ist nicht möglich.', 'Kreuze diese Anzahl an.'), '0', [['1', DM], [String(T), DM]], hB2G,
        { daten: wt(t, [0, 1, 2, 3, 4], (x) => T / x, 'Personen x'), nachweis: [VERB(`${bf(T, 'x')} = 1`, [0]), WTAB(t)] }); },
    () => { const t = wahl([3, 4, 5, 6]), g = `${bf(60, 'x')} = ${t}`;
      return zl(Z('Ein Radfahrer fährt 60 km weit.', 'In jeder Stunde fährt er x Kilometer.', `Für die Strecke braucht er ${t} Stunden.`, `Dazu gehört die Gleichung ${g}.`, 'Berechne x.'), 60 / t, [[60 * t, MS], [60 - t, SS]], hB2G,
        { daten: { kopf: ['Kilometer in einer Stunde', 10, 12, 15, 20], zeilen: [['Stunden für 60 km', 6, 5, 4, 3]] }, nachweis: [BRU(g, 'x', `60 = ${t}x`, [0], [60 / t], { welche: 'einzige' }), WTAB('60 : x')] }); },
    () => { const x = zz(4, 12), k = zz(1, 3), g = nf(k, -x * (x + k));
      return wahl1(Z('Die Zahl x ist die Anzahl der Personen in einem Boot.', `Die Gleichung ${g} hat die Lösungen ${x} und ${n2t(-x - k)}.`, 'Kreuze den passenden Antwortsatz an.'), `Im Boot sitzen ${x} Personen.`, [[`Im Boot sitzen ${x} oder ${n2t(-x - k)} Personen.`, SN], [`Im Boot sitzen ${x + k} Personen.`, VZ]], hB2G,
        { nachweis: [QUAD(g, [x, -x - k], { beleg: true }), ...FREI('Eine Anzahl ist nie negativ')] }); },
  ]);
  const hB2M = H('M', 'Lege fest, wofür x steht, und schreibe beide Anteile als Bruchterme. Der Unterschied der Anteile ergibt die Gleichung. Multipliziere mit dem Hauptnenner und prüfe, welche Lösung zur Frage passt.',
    'Schreibe den Anteil vorher und den Anteil nachher auf. Stelle daraus die Gleichung auf und multipliziere mit dem Hauptnenner.');
  const BUS = [[360, 18, 3, 4], [400, 20, 4, 5], [480, 24, 4, 4], [180, 15, 3, 3], [120, 12, 2, 2]];
  const busGl = (T, k, m) => [`${bf(T, `x − ${k}`)} − ${bf(T, 'x')} = ${m}`, `x · (x − ${k})`, `${T} · x − ${T} · (x − ${k}) = ${m} · x · (x − ${k})`];
  S(B2, 'M', [
    () => { const [T, x, k, m] = wahl(BUS), [g, mal, frei] = busGl(T, k, m);
      return zl(Z(`Eine Klasse mietet einen Bus für ${T} €.`, `Weil ${k} Kinder krank sind, zahlt jedes der übrigen Kinder ${m} € mehr als geplant.`, 'Berechne, wie viele Kinder mitfahren wollten.'), x, [[x - k, SF], [-(x - k), SN]], hB2M,
        { nachweis: [BRU(g, mal, frei, [0, k], [x, -(x - k)], { welche: 'positiv' })] }); },
    () => { const [T, x, k, m] = wahl([[120, 6, 2, 5], [120, 8, 2, 3], [120, 10, 2, 2], [120, 4, 2, 10], [180, 10, 2, 3]]), g = `${bf(T, 'x')} − ${bf(T, `x + ${k}`)} = ${m}`;
      return zl(Z(`Freunde kaufen zusammen ein Geschenk für ${T} €.`, `Machen ${k} weitere Freunde mit, zahlt jeder ${m} € weniger.`, 'Berechne, wie viele Freunde es am Anfang sind.'), x, [[x + k, SF], [-x - k, SN]], hB2M,
        { nachweis: [BRU(g, `x · (x + ${k})`, `${T} · (x + ${k}) − ${T} · x = ${m} · x · (x + ${k})`, [0, -k], [x, -x - k], { welche: 'positiv' })] }); },
    () => { const [s, v, k, m] = wahl([[120, 40, 20, 1], [180, 45, 15, 1], [240, 60, 20, 1], [60, 10, 5, 2], [60, 20, 10, 1]]), g = `${bf(s, 'x')} − ${bf(s, `x + ${k}`)} = ${m}`;
      return zl(Z(`Ein Fahrzeug braucht für ${s} km eine bestimmte Zeit.`, `Fährt es in jeder Stunde ${k} km mehr, dann ist es ${m === 1 ? 'eine Stunde' : `${m} Stunden`} früher am Ziel.`, 'Berechne, wie viele Kilometer es in einer Stunde fährt.'), v, [[v + k, SF], [-v - k, SN]], hB2M,
        { nachweis: [BRU(g, `x · (x + ${k})`, `${s} · (x + ${k}) − ${s} · x = ${m} · x · (x + ${k})`, [0, -k], [v, -v - k], { welche: 'positiv' })] }); },
    () => { const [s, a, b] = wahl([['2,5', 2, 0.5], ['5,2', 5, 0.2], ['4,25', 4, 0.25], ['10,1', 10, 0.1]]), g = `x + ${bf(1, 'x')} = ${s}`;
      return ls(Z(`Die Summe aus einer Zahl und ihrem Kehrwert ist ${s}.`, 'Bestimme alle Zahlen, für die das stimmt.'), g, [a, b], [[[-a, -b], PV], [[a], QV]], hB2M, { nachweis: [BRU(g, 'x', `x² + 1 = ${s}x`, [0], [a, b])] }); },
    () => { const d = zz(1, 5), x = zz(3, 9), A = x * (x + d), g = `${bf(A, 'x')} = x + ${d}`;
      return zl(Z(`Ein Rechteck hat den Flächeninhalt ${A} cm² und die Breite x.`, `Seine Länge ${bf(A, 'x')} ist um ${d} cm größer als die Breite.`, 'Berechne die Breite.'), x, [[x + d, SF], [-x - d, SN]], hB2M,
        { einheit: 'cm', nachweis: [BRU(g, 'x', `${A} = x² + ${d}x`, [0], [x, -x - d], { welche: 'positiv' })] }); },
    () => { const [T, x, k, m] = wahl(BUS), [g, mal, frei] = busGl(T, k, m);
      return aw(Z(`Eine Klasse mietet einen Bus für ${T} €. Geplant sind x Kinder.`, `Weil ${k} Kinder krank sind, zahlt jedes der übrigen Kinder ${m} € mehr als geplant.`, 'Kreuze die passende Gleichung an.'),
        [opt(g, true), opt(`${bf(T, 'x')} − ${bf(T, `x − ${k}`)} = ${m}`, false, VZ), opt(`${bf(T, `x − ${k}`)} = ${m}`, false, SS), opt(`${bf(T - k, 'x')} − ${bf(T, 'x')} = ${m}`, false, KI)], hB2M,
        { nachweis: [BRU(g, mal, frei, [0, k], [x, -(x - k)], { beleg: true }), ...FREI('Neuer Anteil minus alter Anteil')] }); },
  ]);
  const hB2E = H('E', 'Lege fest, wofür x steht, und drücke jede Größe als Bruchterm aus: Anteil gleich Kosten durch Anzahl, Zeit gleich Strecke durch Geschwindigkeit, Anteil pro Stunde gleich 1 durch Zeit. Multipliziere mit dem Hauptnenner und prüfe, welche Lösung zur Situation passt.');
  S(B2, 'E', [
    () => { const [x, d, zus] = wahl([[3, 3, 2], [10, 5, 6], [4, 8, 3], [6, 6, 4], [12, 12, 8]]), g = `${bf(1, 'x')} + ${bf(1, `x + ${d}`)} = ${bf(1, zus)}`;
      return zl(Z(`Zwei Zuflüsse füllen ein Becken zusammen in ${zus} Stunden.`, `Allein braucht der eine Zufluss ${d} Stunden länger als der andere.`, 'Berechne, wie viele Stunden der schnellere Zufluss allein braucht.'), x, [[x + d, SF], [2 * zus, 'je-mehr-proportional']], hB2E,
        { einheit: 'h', nachweis: [BRU(g, `${zus} · x · (x + ${d})`, `${zus} · (x + ${d}) + ${zus}x = x · (x + ${d})`, [0, -d], [x, -(zus * d) / x], { welche: 'positiv' })] }); },
    () => { const [d, s, t, x] = wahl([[12, 2, '2,5', 10], [24, 2, '5', 10], [15, 1, '8', 4], [24, 1, '10', 5]]), g = `${bf(d, `x − ${s}`)} + ${bf(d, `x + ${s}`)} = ${t}`;
      return zl(Z(`Ein Boot fährt ${d} km flussaufwärts und dieselbe Strecke zurück. Dafür braucht es zusammen ${t} Stunden.`, `Der Fluss fließt in jeder Stunde ${s} km weit.`, 'Berechne, wie viele Kilometer das Boot in stehendem Wasser in einer Stunde fährt.'), x, [[x + s, SF], [x - s, SF]], hB2E,
        { nachweis: [BRU(g, `(x − ${s}) · (x + ${s})`, `${d} · (x + ${s}) + ${d} · (x − ${s}) = ${t} · (x − ${s}) · (x + ${s})`, [s, -s], [x, -s * s / x], { welche: 'positiv' })] }); },
    () => { const [T, x, k, m] = wahl(BUS), [g, mal, frei] = busGl(T, k, m);
      return wahl1(Z(`Für die geplante Anzahl x der Kinder gilt ${g}.`, `Die Rechnung liefert x₁ = ${x} und x₂ = ${n2t(-(x - k))}.`, 'Kreuze die richtige Aussage an.'), `Nur ${x} passt, denn eine Anzahl ist positiv.`,
        [[`Beide Zahlen passen, denn beide lösen die Gleichung.`, SN], [`Nur ${x - k} passt, denn ${k} Kinder fehlen.`, SF], ['Keine Zahl passt, denn eine Bruchgleichung hat nur eine Lösung.', SN]], hB2E,
        { nachweis: [BRU(g, mal, frei, [0, k], [x, -(x - k)], { beleg: true }), ...FREI('Eine Anzahl ist positiv')] }); },
    () => { const [a, b] = wahl([[1, 4], [2, 3], [1, 6], [2, 5], [3, 4], [1, 9]]), g = `x + ${bf(a * b, 'x')} = ${a + b}`;
      return ls(Z(`Addiert man zu einer Zahl das ${a * b}-Fache ihres Kehrwerts, so erhält man ${a + b}.`, 'Bestimme alle Zahlen, für die das stimmt.'), g, [b, a], [[[-a, -b], PV], [[b], QV]], hB2E, { nachweis: [BRU(g, 'x', `x² + ${a * b} = ${a + b}x`, [0], [a, b])] }); },
    () => { const [T, x, k, m] = wahl(BUS), [g, mal, frei] = busGl(T, k, m);
      return zl(Z(`Eine Gruppe plant eine Fahrt für ${T} €. Weil ${k} Personen absagen, zahlt jede der übrigen Personen ${m} € mehr als geplant.`, 'Berechne, wie viel Euro jede Person am Ende zahlt.'), T / (x - k), [[T / x, SF], [x - k, SF], [x, SF]], hB2E,
        { einheit: '€', nachweis: [BRU(g, mal, frei, [0, k], [x, -(x - k)], { welche: 'positiv', ausdruck: `${T} : (x − ${k})` })] }); },
    () => { const [T, x, k, m] = wahl([[120, 6, 2, 5], [120, 8, 2, 3], [120, 10, 2, 2], [180, 10, 2, 3]]), kd = kind(), g = `${bf(T, 'x')} − ${bf(T, `x + ${k}`)} = ${m}`;
      return urt(Z(`${kd} löst die Gleichung ${g}.`, `${Er(kd)} schreibt: x₁ = ${n2t(-x)} und x₂ = ${x + k}.`, 'Beurteile die Lösung.'), g, [-x, x + k], [x, -x - k], PV, [[[x], QV], [[x, x + k], VZ]], hB2E,
        { nachweis: { mal: `x · (x + ${k})`, bruchfrei: `${T} · (x + ${k}) − ${T} · x = ${m} · x · (x + ${k})`, verboten: ['0', n2t(-k)] } }); },
  ]);

  // ================= W1: Wurzelgleichungen =================
  const hW1F = H('F', 'Steht die Wurzel allein, dann quadriere beide Seiten. Quadrieren heißt: mit sich selbst malnehmen.',
    ['√x = 3: Quadriere beide Seiten. Dann ist x = 3 · 3 = 9.', '√x = 10: Quadriere beide Seiten. Dann ist x = 10 · 10 = 100.'],
    'Nimm die Zahl rechts mit sich selbst mal. Die Tafel der Quadratzahlen hilft dir.');
  S(W1, 'F', [
    () => { const n = zz(4, 10), g = `√x = ${n}`;
      return zl(Z('Bestimme x.', g), n * n, [[2 * n, QD], [n, WS]], hW1F, { bild: B.quadrattafel(1, 10), nachweis: [WGL(g, `x = ${n * n}`, [n * n], [], { welche: 'einzige' })] }); },
    () => { const n = zz(3, 10), g = `√x = ${n}`;
      return luecken(Z(`Löse ${g} durch Quadrieren.`, `Ergänze: x = ${n} · ${n} = {{a}}`), { a: lk(n * n, [[2 * n, QD]]) }, hW1F, { bild: B.quadrattafel(1, 10), nachweis: [RG(`${n} · ${n} = {{a}}`), WGL(g, `x = ${n * n}`, [n * n], [], { luecken: ['a'] })] }); },
    () => { const n = 2 * zz(2, 5), g = `√x = ${n}`;
      return luecken(Z(`Prüfe x = ${n * n} in der Gleichung ${g}.`, `Ergänze: √${n * n} = {{a}}`), { a: lk(n, [[n * n / 2, WH]]) }, hW1F, { bild: B.quadrattafel(1, 10), nachweis: [RG(`√${n * n} = {{a}}`)] }); },
    () => { const n = 2 * zz(2, 5), g = `√x = ${n}`;
      return wahl1(Z('Kreuze die Lösung der Gleichung an.', g), String(n * n), [[String(2 * n), QD], [String(n / 2), WH]], hW1F, { bild: B.quadrattafel(1, 10), nachweis: [WGL(g, `x = ${n * n}`, [n * n], [], { welche: 'einzige' })] }); },
    () => { const ns = mische([3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      return zuordnen('Ordne jeder Gleichung ihre Lösung zu.', ns.map((n) => [`√x = ${n}`, `x = ${n * n}`]), hW1F, { bild: B.quadrattafel(1, 10), nachweis: [PAARE('einsetzen')] }); },
    () => { const n = zz(4, 10), g = `√x = ${n}`;
      return zl(Z('Ein Quadrat hat den Flächeninhalt x.', `Seine Seite √x ist ${n} cm lang.`, 'Bestimme x.'), n * n, [[4 * n, 'umfang-flaeche-verwechselt'], [2 * n, QD]], hW1F,
        { einheit: 'cm²', bild: B.rechtecke({ b: 4, h: 4, oben: `${n} cm`, innen: 'x' }), nachweis: [WGL(g, `x = ${n * n}`, [n * n], [], { welche: 'einzige' })] }); },
  ]);
  const hW1G = H('G', 'Bringe die Wurzel allein auf eine Seite. Quadriere dann beide Seiten und löse die neue Gleichung. Mache am Ende die Probe.',
    ['√(x + 1) = 3: Quadrieren ergibt x + 1 = 9. Also ist x = 8. Probe: √9 = 3.', '√(x − 2) = 5: Quadrieren ergibt x − 2 = 25. Also ist x = 27. Probe: √25 = 5.'],
    'Quadriere beide Seiten. Links fällt dann das Wurzelzeichen weg, rechts steht die Quadratzahl.');
  S(W1, 'G', [
    () => { const k = zz(3, 10), b = zz(1, 8), g = `√(x + ${b}) = ${k}`;
      return zl(Z('Bestimme x.', g), k * k - b, [[k - b, WS], [2 * k - b, QD], [k * k + b, VZ]], hW1G, { bild: B.quadrattafel(1, 10), nachweis: [WGL(g, `x + ${b} = ${k * k}`, [k * k - b], [], { welche: 'einzige' })] }); },
    () => { const k = wahl([3, 5, 7, 9]), b = wahl([1, 3, 5]), x = (k * k - b) / 2, g = `√(2x + ${b}) = ${k}`;
      return luecken(Z(`Löse ${g} Schritt für Schritt.`, 'Quadriere beide Seiten.', `2x + ${b} = {{a}}`, 'x = {{b}}'), { a: lk(k * k, [[2 * k, QD], [k, WS]]), b: lk(x, [[k * k - b, SS]]) }, hW1G,
        { bild: B.quadrattafel(1, 10), nachweis: [WGL(g, `2x + ${b} = ${k * k}`, [x], [], { luecken: ['b'] }), RG(`${k}² = {{a}}`)] }); },
    () => { const k = wahl([3, 5, 7, 9]), b = wahl([1, 3, 5]), x = (k * k - b) / 2, g = `√(2x + ${b}) = ${k}`;
      return luecken(Z(`Mache die Probe für x = ${x} in ${g}.`, `Ergänze: 2 · ${x} + ${b} = {{a}}`, `Ergänze: √${k * k} = {{b}}`), { a: lk(k * k, [[x + b, SS]]), b: lk(k, [[k * k / 2, WH]]) }, hW1G, { nachweis: [RG(`2 · ${x} + ${b} = {{a}}`, `√${k * k} = {{b}}`)] }); },
    () => { const b = zz(1, 6), k = zz(3, 9), g = `√x + ${b} = ${k + b}`;
      return zl(Z('Bringe zuerst die Wurzel allein auf eine Seite.', 'Bestimme dann x.', g), k * k, [[(k + b) * (k + b), WS], [(k + b) * (k + b) - b, WS], [k, SS]], hW1G, { bild: B.quadrattafel(1, 10), nachweis: [WGL(g, `x = ${k * k}`, [k * k], [], { welche: 'einzige' })] }); },
    () => { const k = zz(3, 9), b = zz(1, 8), kd = kind(), g = `√(x − ${b}) = ${k}`;
      return urt(Z(`${kd} löst die Gleichung ${g}.`, `${Er(kd)} schreibt: x − ${b} = ${k}, also x = ${k + b}.`, 'Beurteile die Lösung.'), g, [k + b], [k * k + b], WS, [[[k * k - b], VZ]], hW1G, { nachweis: { quadriert: `x − ${b} = ${k * k}` } }); },
    () => { const a = zz(2, 5), k = zz(2, 9), g = `${a} · √x = ${a * k}`;
      return zl(Z('Bestimme x.', g), k * k, [[a * a * k * k, SS], [k, WS]], hW1G, { nachweis: [WGL(g, `${a * a}x = ${a * a * k * k}`, [k * k], [], { welche: 'einzige' })] }); },
  ]);
  const hW1M = H('M', 'Bringe die Wurzel allein auf eine Seite und quadriere beide Seiten. Beim Quadrieren können Scheinlösungen entstehen: Setze darum jede Zahl in die Ausgangsgleichung ein. Eine Wurzel ist nie negativ.',
    'Löse die quadrierte Gleichung mit der Lösungsformel. Mache dann für jede Zahl die Probe in der Ausgangsgleichung.');
  const C0 = [[3, -2], [4, -1], [3, -1], [5, -2], [4, -3], [5, -4], [6, -2], [5, -1]];
  const zC0 = () => { const [r, s] = wahl(C0), [g, q] = wg(r + s, -r * s, 0); return { r, s, g, q }; };
  S(W1, 'M', [
    () => { const { r, s, g, q } = zC0();
      return ls(Z('Löse die Gleichung. Mache die Probe.', g), g, [r], [[[r, s], WP], [[s], WP]], hW1M, { nachweis: [WGL(g, q, [r], [s])] }); },
    () => { const { r, s, g, q } = zC0();
      return luecken(Z(`Die Gleichung ${g} führt nach dem Quadrieren auf die Zahlen ${r} und ${n2t(s)}.`, `Mache die Probe für x = ${n2t(s)}.`, 'Linke Seite: {{a}}', 'Rechte Seite: {{b}}'), { a: lk(-s, [[s, WP]]), b: lk(s, [[-s, VZ]]) }, hW1M,
        { nachweis: [SEITEN(g, s), WGL(g, q, [r], [s], { beleg: true })] }); },
    () => { const { r, s, g, q } = zC0();
      return ls(Z(`Im Heft: Löse ${g}.`, 'Mache für jede Zahl die Probe in der Ausgangsgleichung.', 'Gib die Lösungen hier ein.'), g, [r], [[[r, s], WP], [[s], WP]], hW1M, { nachweis: [WGL(g, q, [r], [s])] }); },
    () => { const { r, s, g, q } = zC0();
      return wahl1(Z(`Die Gleichung ${g} führt nach dem Quadrieren auf die Zahlen ${r} und ${n2t(s)}.`, 'Kreuze die Scheinlösung an.'), n2t(s), [[String(r), WP], ['Es gibt keine Scheinlösung.', WP]], hW1M, { nachweis: [WGL(g, q, [r], [s], { beleg: true })] }); },
    () => { const [r, s] = wahl([[2, -3], [3, -2], [4, -3], [3, -4]]), [g, q] = wg(2 + r + s, 1 - r * s, 1);
      return ls(Z('Löse die Gleichung. Mache die Probe.', g), g, [r], [[[r, s], WP], [[s], WP]], hW1M, { nachweis: [WGL(g, q, [r], [s])] }); },
    () => { const k = zz(2, 7), b = zz(1, 9), g = `√(x + ${b}) = −${k}`;
      return k * k === b ? null : ls(Z(LOESE, g), g, [], [[[k * k - b], WP], [[-k * k - b], VZ]], hW1M, { nachweis: [WGL(g, `x + ${b} = ${k * k}`, [], [k * k - b])] }); },
  ]);
  const hW1E = H('E', 'Bringe die Wurzel allein auf eine Seite und quadriere beide Seiten; rechts entsteht oft ein Binom. Quadrieren ist keine Äquivalenzumformung: Jede Zahl muss die Probe in der Ausgangsgleichung bestehen. Es können beide, eine oder keine der Zahlen Lösungen sein.');
  S(W1, 'E', [
    () => { const [c, r, s] = wahl([[-5, 10, 2], [-1, 3, 0], [-1, 5, 0], [-2, 6, 1], [-3, 7, 2]]), [g, q] = wg(2 * c + r + s, c * c - r * s, c);
      return ls(Z('Löse die Gleichung. Mache die Probe.', g), g, [r], [[[r, s], WP], [[s], WP]], hW1E, { nachweis: [WGL(g, q, [r], [s])] }); },
    () => { const [g, q, r, s] = wahl([['√(5 − x) = x + 1', '5 − x = (x + 1)²', 1, -4], ['√(7 − x) = x − 1', '7 − x = (x − 1)²', 3, -2], ['√(10 − x) = x + 2', '10 − x = (x + 2)²', 1, -6], ['√(12 − x) = x', '12 − x = x²', 3, -4]]);
      return ls(Z(`Im Heft: Löse ${g}.`, 'Mache für jede Zahl die Probe in der Ausgangsgleichung.', 'Gib die Lösungen hier ein.'), g, [r], [[[r, s], WP], [[s], WP]], hW1E, { nachweis: [WGL(g, q, [r], [s])] }); },
    () => { const [r, s] = wahl([[1, 3], [2, 3], [1, 4], [2, 4], [1, 5], [2, 5]]), [g, q] = wg(r + s, -r * s, 0);
      return ls(Z('Löse die Gleichung. Mache die Probe.', g), g, [s, r], [[[s], QV], [[r], QV], [[], WP]], hW1E, { nachweis: [WGL(g, q, [r, s], [])] }); },
    () => { const r = zz(3, 8), a = r * r - r, g = `√(x + ${a}) = x`;
      return zl(Z(`Die Gleichung √(x + a) = x hat die Lösung ${r}.`, 'Bestimme a.'), a, [[r * r, SS], [r * r + r, VZ]], hW1E, { nachweis: [WGL(g, `x + ${a} = x²`, [r], [1 - r], { beleg: true })] }); },
    () => { const { r, s, g, q } = zC0(), kd = kind();
      return urt(Z(`${kd} löst die Gleichung ${g}.`, `${Er(kd)} quadriert und schreibt: x₁ = ${r} und x₂ = ${n2t(s)}.`, 'Beurteile die Lösung.'), g, [r, s], [r], WP, [[[s], WP], [[], WP]], hW1E, { nachweis: { quadriert: q } }); },
    () => aw('Kreuze alle richtigen Aussagen an.', mische([opt('Beim Quadrieren können Scheinlösungen entstehen.', true), opt('Eine Quadratwurzel ist nie negativ.', true), opt('Bei Wurzelgleichungen ist die Probe freiwillig.', false, WP),
      opt('Quadrieren ändert die Lösungen einer Gleichung nie.', false, WP), opt('Jede Wurzelgleichung hat eine Scheinlösung.', false, WP), opt('Eine Wurzelgleichung kann zwei Lösungen haben.', true)]).slice(0, 5), hW1E,
      { mehrfach: true, nachweis: FREI('Aussagen zum Verfahren bei Wurzelgleichungen') }),
  ]);
}
