// Aufgaben zu 7.4.3 „Gleichungen mit Klammern“ (Lernziele K1, K2) nach ADR 0062.
// K1: Gleichungen mit einer Zahl vor der Klammer lösen. K2: Plus- und Minusklammern auflösen und zusammenfassen.
// Grilling mit Nils (2026-11-30): G löst einfache Plusklammern auf einer Seite (3 · (x + 2) = 21), Minusklammern gibt es ab M.
// F rechnet an der Waage mit Päckchen: 3 · (x + 2) sind drei gleiche Päckchen mit je einem Säckchen x und 2 kg.
// K2 auf F und G: Klammer auflösen und zusammenfassen, ohne Minusklammer. Auf M und E je eine Heftaufgabe von sechs.
// Typische Fehler: nur das erste Glied malnehmen (3 · (x + 4) = 3x + 4), bei der Minusklammer nur das erste Zeichen drehen.

import { Er } from '../werkzeug.mjs';
import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, lk, t, lin, GL, qt, dz, W, X, PAK, gl, jaNein, loesWahl } from './7-4-gleichungen.mjs';

const K1 = '7.4.3-K1', K2 = '7.4.3-K2';
const FREI = (grund) => ({ art: 'frei', grund });
const WG = (g) => ({ art: 'waage', gleichung: g });
const LOES = (g, luecke = 'a') => ({ art: 'loesung', gleichung: g, luecke });
const UMF = (von, nach) => ({ art: 'umformung', von, nach });
const zt2 = (n) => (n < 0 ? `−${-n}` : String(n));
const liste = (...ops) => [...new Set(ops)];
const xs = (c) => (c === 1 ? 'x' : `${c}x`);
const KETTE_G = 'Wähle hinter jeder Zeile die Umformung. Eine Zeile ohne Klammer braucht keine Umformung. Am Ende steht x = …';
const ganz = (w) => Number.isInteger(w);
const kl = (a, b, v = 'x') => `${a} · (${v} ${b < 0 ? '−' : '+'} ${Math.abs(b)})`;

export function klammern() {
  // ================= K1: Zahl vor der Klammer =================
  const hF = H('F', 'Auf der Waage liegen gleiche Päckchen. Teile beide Seiten durch die Zahl der Päckchen. Dann bleibt ein Päckchen.', ['2 · (x + 3) = 14: Teile durch 2. Ein Päckchen ist x + 3 = 7. Dann ist x = 4.', '3 · (x + 1) = 15: Teile durch 3. Ein Päckchen ist x + 1 = 5. Dann ist x = 4.'], 'Rechne rechts geteilt durch die Zahl der Päckchen. Nimm dann die Gewichte weg.');
  S(K1, 'F', [
    () => { const a = zz(2, 3), s = zz(1, 4), b = zz(1, 4), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 20) return null;
      return luecken(Z(g, `Teile beide Seiten durch ${a}: x + ${b} = {{a}}`, 'x = {{b}}'), { a: lk(s + b, [[d - a, 'gl-teilen-statt']]), b: lk(s, [[s + 2 * b, 'gl-gegenoperation']]) }, hF, { bild: W([PAK(a, 'x', b)], [d]), nachweis: [LOES(g, 'b')] }); },
    () => { const a = zz(2, 3), s = zz(1, 4), b = zz(1, 4), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 20) return null;
      return luecken(Z(g, `Schreibe ohne Klammer: ${a} · x + {{a}} = ${d}`, 'x = {{b}}'), { a: lk(a * b, [[b, 'verteilung-halb'], [a + b, '1x1-addiert']]), b: lk(s, [[d - a * b - a, 'gl-teilen-statt']]) }, H('F', 'Jedes Päckchen hat x und ein Gewicht. Zähle alle x und alle Gewichte.', ['2 · (x + 3) ist 2 · x + 6.', '3 · (x + 2) ist 3 · x + 6.'], `Es sind ${a} Päckchen mit je ${b} kg. Rechne ${a} · ${b}.`), { bild: W([PAK(a, 'x', b)], [d]), nachweis: [LOES(g, 'b')] }); },
    () => { const a = zz(2, 3), s = zz(1, 5), b = zz(1, 4), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 20) return null;
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Zahl für x.'), g, s, [[d / a, 'gl-seitenwert-statt-x'], [(d - b) / a, 'verteilung-halb'], [s + 1]].filter(([w]) => ganz(w)), hF, { bild: W([PAK(a, 'x', b)], [d]) }); },
    () => { const a = zz(2, 4), s = zz(1, 4), b = zz(1, 3), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 20) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', g, 'Gib x an.'), g, s, 'ergebnis', [[d / a, 'gl-seitenwert-statt-x'], [d - b, 'klammer-ignoriert']], hF, { bild: W([PAK(a, 'x', b)], [d]) }); },
    () => { const a = zz(2, 3), s = zz(1, 5), b = zz(1, 4), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 20) return null;
      return auswahl(Z('Die Waage ist im Gleichgewicht.', 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`${a} · x + ${b}`, d), false, 'verteilung-halb'), opt(GL(`x + ${b}`, d), false, 'klammer-ignoriert')], hF, { bild: W([PAK(a, 'x', b)], [d]), nachweis: [{ art: 'passend', x: String(s) }, WG(g)] }); },
    () => { const a = 2, s = zz(2, 6), b = zz(1, 4), d = a * (s + b), k = kind(), w = d - b, g = GL(kl(a, b), d);
      if (d > 20 || w > 20) return null;
      return jaNein(Z(g, `${k} sagt: x = ${w}.`, 'Prüfe mit der Waage.', 'Kreuze die passende Antwort an.'), g, w, false, H('F', 'Setze die Zahl in das Päckchen ein. Rechne dann alle Päckchen zusammen.', ['2 · (x + 1) mit x = 3: ein Päckchen ist 4, zwei Päckchen sind 8.', '3 · (x + 2) mit x = 1: ein Päckchen ist 3, drei Päckchen sind 9.'], `Rechne ${w} + ${b}. Nimm das Ergebnis mal ${a}.`), { bild: W([PAK(a, 'x', b)], [d]) }, { falschJa: `Ja. ${w} + ${b} = ${d}.`, fvJa: 'klammer-ignoriert' }); },
  ]);
  const hG = H('G', 'Multipliziere die Klammer aus oder teile zuerst beide Seiten durch die Zahl vor der Klammer. Löse dann wie gewohnt.', ['3 · (x + 2) = 21: ausmultipliziert 3x + 6 = 21 | − 6, dann 3x = 15 | : 3, dann x = 5.', '4 · (x + 1) = 28: ausmultipliziert 4x + 4 = 28 | − 4, dann 4x = 24 | : 4, dann x = 6.'], 'Beim Ausmultiplizieren nimmst du jedes Glied in der Klammer mal.');
  S(K1, 'G', [
    () => { const a = zz(2, 5), s = zz(1, 9), b = zz(1, 9), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 50) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - b) / a, 'verteilung-halb'], [d / a, 'gl-seitenwert-statt-x'], [d / a + b, 'gl-gegenoperation']].filter(([w]) => ganz(w) && w > 0), hG, { bild: W([PAK(a, 'x', b)], [d]), schritte: liste(`− ${a * b}`, `− ${b}`, `+ ${a * b}`, `: ${a}`, `· ${a}`), zeilen: 3, kettentext: KETTE_G }); },
    () => { const a = zz(2, 6), s = zz(1, 9), b = zz(1, 9), c = zz(1, 9), d = a * (s + b) + c, g = GL(`${kl(a, b)} + ${c}`, d);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - c - b) / a, 'verteilung-halb'], [(d - c) / a, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0), hG, { schritte: liste(`− ${a * b + c}`, `+ ${a * b + c}`, `− ${c}`, `: ${a}`, `· ${a}`), zeilen: 3, kettentext: KETTE_G }); },
    () => { const a = zz(2, 6), s = zz(1, 9), b = zz(1, 9), d = a * (s + b), g = GL(kl(a, b), d);
      return luecken(Z('Multipliziere aus und löse.', g, `${a}x + {{a}} = ${d}`, `${a}x = {{b}}`, 'x = {{c}}'), { a: lk(a * b, [[b, 'verteilung-halb']]), b: lk(d - a * b, [[d - b, 'verteilung-halb'], [d + a * b, 'gl-gegenoperation']]), c: lk(s, [[d - a * b - a, 'gl-teilen-statt']]) }, hG, { bild: W([PAK(a, 'x', b)], [d]), nachweis: [LOES(g, 'c')] }); },
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(1, 9), d = a * (s + b), g = GL(kl(a, b), d);
      if (d > 50) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[(d - b) / a, 'verteilung-halb'], [d - a * b, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0), hG, { bild: W([PAK(a, 'x', b)], [d]), schritte: liste(`− ${a * b}`, `+ ${a * b}`, `− ${b}`, `: ${a}`, `· ${a}`), zeilen: 3, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(1, 9), d = a * (s + b), g = GL(`(x + ${b}) · ${a}`, d);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[(d - b) / a, 'verteilung-halb'], [d - a * b, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0), hG, { schritte: liste(`− ${a * b}`, `+ ${a * b}`, `− ${b}`, `: ${a}`, `· ${a}`), zeilen: 3, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(2, 6), s = zz(2, 9), b = zz(2, 9), d = a * (s + b), k = kind(), g = GL(kl(a, b), d), nach = GL(`${a}x + ${b}`, d);
      return auswahl(Z(`${k} rechnet: ${g}`, `${Er(k)} schreibt: ${nach}`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${GL(`${a}x + ${a * b}`, d)}.`, true), opt('Stimmt.', false, 'verteilung-halb'), opt(`Stimmt nicht. Richtig ist ${GL(`x + ${a * b}`, d)}.`, false, 'verteilung-halb')], hG, { nachweis: [UMF(g, nach)] }); },
  ]);
  const hM = H('M', 'Multipliziere die Klammer aus: Die Zahl davor wird mit jedem Glied malgenommen, auch mit dem Vorzeichen. Löse dann wie gewohnt.', null, 'Nimm die Zahl vor der Klammer mit jedem Glied in der Klammer mal. Achte auf die Vorzeichen: Minus mal minus ergibt plus.');
  S(K1, 'M', [
    () => { const a = zz(2, 6), b = zz(1, 9), s = zz(-6, 9), d = -a * (s - b), g = GL(`−${kl(a, -b)}`, zt2(d));
      if (s === b || s === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[qt(-d - a * b, a), 'minus-mal-minus'], [qt(d - b, -a), 'verteilung-halb']], hM, { probe: true }); },
    () => { const a = zz(3, 7), c = zz(2, a - 1), b = zz(1, 9), e = zz(1, 9), z = c * -e - a * b, m = a - c, g = GL(kl(a, b), kl(c, -e));
      if (z % m !== 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(z / m), 'kette', [[qt(c * e - a * b, m), 'minus-mal-minus'], [qt(-e - b, m), 'verteilung-halb']], hM); },
    () => { const a = zz(2, 5), b = zz(1, 6), c = zz(1, 4), z = zz(1, 30), m = a + c, d = z - a * b, g = GL(`${kl(a, -b)} + ${xs(c)}`, zt2(d));
      if (z % m === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Gib die Lösung als Bruch oder als Dezimalzahl an.'), g, qt(z, m), 'kette', [[qt(d + b, m), 'verteilung-halb'], [qt(d - a * b, m), 'minus-mal-minus']], hM); },
    () => { const a = zz(2, 5), b = zz(2, 4), c = zz(1, 9), d = zz(1, 5), s = zz(-6, 6), e = a * (b * s - c) - d * s, g = GL(`${a} · (${b}x − ${c})`, lin(d, e));
      if (a * b === d || s === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(e + c, a * b - d), 'verteilung-halb']], hM); },
    () => { const a = zz(2, 6), b = zz(2, 9), d = zz(1, 30), k = kind(), g = GL(`−${kl(a, -b)}`, d), nach = GL(`−${a}x − ${a * b}`, d);
      return auswahl(Z(`${k} rechnet: ${g}`, `${Er(k)} schreibt: ${nach}`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${GL(`−${a}x + ${a * b}`, d)}.`, true), opt('Stimmt.', false, 'minus-mal-minus'), opt(`Stimmt nicht. Richtig ist ${GL(`−${a}x − ${b}`, d)}.`, false, 'verteilung-halb'), opt(`Stimmt nicht. Richtig ist ${GL(`${a}x − ${a * b}`, d)}.`, false, 'vorzeichen-vergessen')], hM, { nachweis: [UMF(g, nach)] }); },
    () => { const a = zz(2, 6), b = zz(1, 9), c = zz(1, 3), s = -zz(1, 8), d = a * (s + b) - c * s, g = GL(kl(a, b), lin(c, d));
      if (a === c) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, a - c), 'verteilung-halb']], hM); },
  ]);
  const hE = H('E', 'Löse die Klammer auf und sammle die x-Glieder auf einer Seite. Fällt x weg, entscheidet die Zeile ohne x über die Lösung.');
  S(K1, 'E', [
    () => { const a = wahl([1.5, 2.5, 0.5]), b = zz(1, 6), c = 0.5, s = zz(-8, 12), d = Math.round((a * (s - b) - c * s) * 100) / 100, g = GL(`${dz(a)} · (x − ${b})`, t(c, 'x', d, ''));
      if (s === 0 || a === c) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [dz((d + b) / (a - c)), 'verteilung-halb']], hE, { probe: true }); },
    () => { const a = zz(2, 4), b = zz(2, 3), cc = zz(1, 9), e = zz(1, 5), z = zz(-30, 30), m = a * b - e;
      // a · (b·x − c) − d = e·x hat die Lösung (a·c + d) : (a·b − e) = z : m.
      const dd = z - a * cc, g = GL(`${a} · (${b}x − ${cc}) ${dd < 0 ? '+' : '−'} ${Math.abs(dd)}`, xs(e));
      if (m === 0 || z % m === 0 || dd === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, m), 'kette', [[qt(cc + dd, m), 'verteilung-halb'], [qt(-z, m), 'vorzeichen-vergessen']], hE); },
    () => { const a = zz(2, 6), b = zz(1, 9), c = zz(1, a - 1), s = zz(2, 9), d = a * (s + b) - c * s, k = kind(), g = GL(kl(a, b), lin(c, d));
      return auswahl(Z(`${k} löst ${g}.`, `Zeile 1: ${g} | ausmultiplizieren`, `Zeile 2: ${GL(`${a}x + ${b}`, lin(c, d))} | − ${xs(c)}`, `Zeile 3: ${GL(lin(a - c, b), d)} | − ${b}`, `Zeile 4: ${GL(`${xs(a - c)}`, d - b)}`, 'Finde die Zeile mit dem Fehler.'), [opt('Zeile 2', true), opt('Zeile 3', false, 'gl-eine-seite'), opt('Zeile 4', false), opt('Es gibt keinen Fehler.', false, 'verteilung-halb')], hE, { nachweis: [FREI('In Zeile 2 wurde nur das erste Glied malgenommen')] }); },
    () => { const a = zz(2, 7), b = zz(1, 9), c = a * b + wahl([-1, 1]) * zz(1, 5), g = GL(kl(a, b), lin(a, c));
      return auswahl(Z(`Untersuche die Gleichung ${g}.`, 'Wähle die passende Aussage.'), [opt('Keine Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Jede Zahl löst die Gleichung.', false), opt(`x = ${zt2(c - b)}`, false, 'verteilung-halb')], hE, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const a = zz(3, 7), b = zz(1, 9), c = zz(1, a - 1), z = zz(-40, 40), m = a - c, d = a * b - z, g = GL(kl(a, -b), `${xs(c)} − ${d}`.replace('− −', '+ '));
      if (z % m === 0 || z === 0 || d <= 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf.', 'Gib hier nur x ein.'), g, qt(z, m), 'ergebnis', [[qt(-z, m), 'vorzeichen-vergessen'], [qt(b - d, m), 'verteilung-halb']], hE); },
    () => { const a = zz(2, 9), b = zz(2, 9), c = zz(1, 4), g = `${kl(a, b)} + ${xs(c)} = ${a + c}x + {{a}}`;
      return luecken(Z('Ergänze die Zahl so, dass jede Zahl die Gleichung löst.', g), { a: lk(a * b, [[b, 'verteilung-halb'], [a + b, '1x1-addiert']]) }, hE, { nachweis: [FREI('Beide Seiten müssen nach dem Ausmultiplizieren gleich sein'), `${a} · ${b} = ${a * b}`] }); },
  ]);

  // ================= K2: Klammern auflösen und zusammenfassen =================
  const hF2 = H('F', 'Schreibe zuerst ohne Klammer. Zähle dann alle Säckchen x zusammen und alle Gewichte zusammen.', ['2 · (x + 1) + x ist 2 · x + 2 + x. Das ist 3 · x + 2.', 'x + (x + 4) ist 2 · x + 4.'], 'Nimm danach die Gewichte weg. Teile durch die Zahl der Säckchen.');
  S(K2, 'F', [
    () => { const b = zz(1, 3), s = zz(1, 4), d = 3 * s + 2 * b, g = GL(`${kl(2, b)} + x`, d);
      if (d > 20) return null;
      return luecken(Z(g, `Schreibe ohne Klammer und fasse zusammen: {{a}} · x + ${2 * b} = ${d}`, 'x = {{b}}'), { a: lk(3, [[2, 'variable-als-gegenstand']]), b: lk(s, [[(d - b) / 3 === Math.floor((d - b) / 3) ? (d - b) / 3 : d - 2 * b, 'verteilung-halb']].filter(([w]) => w !== s)) }, hF2, { bild: W([PAK(2, 'x', b), 'x'], [d]), nachweis: [LOES(g, 'b')] }); },
    () => { const b = zz(1, 6), s = zz(1, 7), d = 2 * s + b, g = GL(`x + (x + ${b})`, d);
      if (d > 20) return null;
      return luecken(Z(g, `Fasse zusammen: {{a}} · x + ${b} = ${d}`, 'x = {{b}}'), { a: lk(2, [[1, 'variable-als-gegenstand']]), b: lk(s, [[d - b, 'sach-schritt-vergessen']]) }, hF2, { bild: W(['x', 'x', b], [d]), nachweis: [LOES(g, 'b')] }); },
    () => { const b = zz(1, 4), s = zz(1, 6), d = s + 2 * b, g = GL(kl(2, b), lin(1, d, true));
      if (d > 20 || 2 * (s + b) > 30) return null;
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Zahl für x.'), g, s, [[d - b, 'verteilung-halb'], [d, 'gl-seitenwert-statt-x'], [s + 1]], hF2, { bild: W([PAK(2, 'x', b)], ['x', d]) }); },
    () => { const b = zz(1, 4), s = zz(1, 4), d = 2 * (s + 1) + b, g = GL(`${kl(2, 1)} + ${b}`, d);
      if (d > 20) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', g, 'Gib x an.'), g, s, 'ergebnis', [[(d - b - 1) / 2, 'verteilung-halb'], [d - b, 'sach-schritt-vergessen']].filter(([w]) => ganz(w)), hF2, { bild: W([PAK(2, 'x', 1), b], [d]) }); },
    () => { const b = zz(1, 3), s = zz(1, 4), d = 3 * s + 2 * b, g = GL(`${kl(2, b)} + x`, d);
      if (d > 20) return null;
      return auswahl(Z('Die Waage ist im Gleichgewicht.', 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`2 · x + ${b} + x`, d), false, 'verteilung-halb'), opt(GL(kl(2, b), d), false, 'sach-schritt-vergessen')], hF2, { bild: W([PAK(2, 'x', b), 'x'], [d]), nachweis: [{ art: 'passend', x: String(s) }, WG(g)] }); },
    () => { const b = zz(1, 3), s = zz(1, 4), d = 2 * s + 3 * b, g = GL(kl(3, b), lin(1, d, true));
      if (d > 20 || 3 * (s + b) > 40) return null;
      return luecken(Z(g, `Schreibe ohne Klammer: 3 · x + {{a}} = x + ${d}`, 'x = {{b}}'), { a: lk(3 * b, [[b, 'verteilung-halb']]), b: lk(s, [[(d - 3 * b) / 3, 'gl-eine-seite']].filter(([w]) => ganz(w) && w !== s)) }, hF2, { bild: W([PAK(3, 'x', b)], ['x', d]), nachweis: [LOES(g, 'b')] }); },
  ]);
  const hG2 = H('G', 'Multipliziere zuerst aus. Fasse dann auf jeder Seite zusammen. Löse danach wie gewohnt.', ['2 · (x + 4) + 3x = 28: 2x + 8 + 3x = 28, also 5x + 8 = 28 | − 8, dann 5x = 20 | : 5, dann x = 4.', '3 · (x + 1) + x = 23: 3x + 3 + x = 23, also 4x + 3 = 23 | − 3, dann 4x = 20 | : 4, dann x = 5.'], 'Gleichartige Glieder kannst du zusammenfassen: die mit x und die Zahlen.');
  S(K2, 'G', [
    () => { const a = zz(2, 3), b = zz(1, 9), c = zz(1, 3), s = zz(1, 9), d = (a + c) * s + a * b, g = GL(`${kl(a, b)} + ${xs(c)}`, d);
      if (d > 50) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - b) / (a + c), 'verteilung-halb'], [(d - a * b) / a, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0), hG2, { bild: W([PAK(a, 'x', b), ...X(c)], [d]), schritte: liste(`− ${a * b}`, `+ ${a * b}`, `− ${b}`, `: ${a + c}`, `· ${a + c}`), zeilen: 3, kettentext: KETTE_G }); },
    () => { const a = zz(3, 6), c = zz(1, a - 2), b = zz(1, 6), s = zz(1, 9), d = (a - c) * s + a * b, g = GL(kl(a, b), lin(c, d));
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[(d - b) / (a - c), 'verteilung-halb'], [(d - a * b) / (a + c), 'gl-gegenoperation']].filter(([w]) => ganz(w) && w > 0), hG2, { schritte: liste(`− ${xs(c)}`, `+ ${xs(c)}`, `− ${a * b}`, `+ ${a * b}`, `: ${a - c}`, `· ${a - c}`), zeilen: 4, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(2, 5), b = zz(1, 9), c = zz(1, 4), s = zz(1, 9), d = (a + c) * s + a * b, g = GL(`${kl(a, b)} + ${xs(c)}`, d);
      return luecken(Z('Ergänze die Lücken.', g, `${a}x + {{a}} + ${xs(c)} = ${d}`, `{{b}}x + ${a * b} = ${d}`, 'x = {{c}}'), { a: lk(a * b, [[b, 'verteilung-halb']]), b: lk(a + c, [[a, 'variable-als-gegenstand']]), c: lk(s, [[d - a * b - (a + c), 'gl-teilen-statt']]) }, hG2, { nachweis: [LOES(g, 'c')] }); },
    () => { const a = zz(2, 4), c = 1, b = zz(1, 6), s = zz(1, 9), d = (a - c) * s + a * b, g = GL(kl(a, b), lin(c, d));
      if (d > 50 || a * 2 > 10) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - b) / (a - c), 'verteilung-halb'], [d - a * b, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0 && w !== s), hG2, { bild: W([PAK(a, 'x', b)], ['x', d]), schritte: liste('− x', '+ x', `− ${a * b}`, `+ ${a * b}`, `: ${a - c}`, `· ${a - c}`), zeilen: 4, kettentext: KETTE_G }); },
    () => { const a = zz(2, 4), b = zz(1, 5), c = zz(2, 3), e = zz(1, 5), s = zz(1, 9), d = (a + c) * s + a * b + c * e, g = GL(`${kl(a, b)} + ${kl(c, e)}`, d);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[(d - b - e) / (a + c), 'verteilung-halb']].filter(([w]) => ganz(w) && w > 0), hG2, { bild: (a + c) * 2 <= 10 && d <= 50 ? W([PAK(a, 'x', b), PAK(c, 'x', e)], [d]) : undefined, schritte: liste(`− ${a * b + c * e}`, `+ ${a * b + c * e}`, `− ${b + e}`, `: ${a + c}`, `· ${a + c}`), zeilen: 4, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(2, 3), b = zz(2, 9), c = zz(1, 3), s = zz(1, 9), d = (a + c) * s + a * b, k = kind();
      if (d > 50) return null;
      const g = GL(`${kl(a, b)} + ${xs(c)}`, d), nach = GL(lin(a + c, b), d);
      return auswahl(Z(`${k} rechnet: ${g}`, `${Er(k)} schreibt: ${nach}`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${GL(lin(a + c, a * b), d)}.`, true), opt('Stimmt.', false, 'verteilung-halb'), opt(`Stimmt nicht. Richtig ist ${GL(lin(a + c + a * b, 0), d)}.`, false, 'term-ungleichartig')], hG2, { bild: W([PAK(a, 'x', b), ...X(c)], [d]), nachweis: [UMF(g, nach), WG(g)] }); },
  ]);
  const hM2 = H('M', 'Minusklammer: Steht ein Minus vor der Klammer, dreht sich beim Weglassen jedes Zeichen in der Klammer um. Fasse danach zusammen und löse.', null, 'Lass die Klammer weg und dreh dabei jedes Zeichen in der Klammer um. Fasse dann die Zahlen zusammen.');
  S(K2, 'M', [
    () => { const d = zz(10, 30), b = zz(1, 9), s = zz(-9, 15), c = d - s - b, g = GL(`${d} − (x + ${b})`, zt2(c));
      if (s === 0 || c === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(d + b - c), 'minusklammer-halb'], [zt2(-s), 'vorzeichen-vergessen']], hM2, { probe: true }); },
    () => { const a = zz(3, 9), b = zz(1, a - 1), c = zz(1, 9), d = zz(-20, 30), m = a - b, z = d - c, g = GL(`${a}x − (${b}x − ${c})`, zt2(d));
      if (m === 1 || z === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, m), 'kette', [[qt(d + c, m), 'minusklammer-halb'], [qt(d - c, a + b), 'minusklammer']], hM2); },
    () => { const a = zz(2, 5), b = zz(1, 6), c = zz(1, 9), s = zz(-6, 9), d = a * (s - b) - (s + c), g = GL(`${kl(a, -b)} − (x + ${c})`, zt2(d));
      if (s === 0 || a === 1) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[qt(d + a * b - c, a - 1), 'minusklammer-halb'], [qt(d + b + c, a - 1), 'verteilung-halb']], hM2, { probe: true }); },
    () => { const a = zz(2, 6), b = zz(1, 9), c = zz(1, 9), e = zz(1, 4), s = zz(-6, 6), d = -(a * s - b) + c - e * s, g = GL(`−(${a}x − ${b}) + ${c}`, lin(e, d));
      if (s === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(c - b - d, a + e), 'minusklammer-halb']], hM2); },
    () => { const d = zz(10, 30), b = zz(2, 9), c = zz(1, 9), k = kind(), g = GL(`${d} − (x + ${b})`, c), nach = GL(`${d} − x + ${b}`, c);
      return auswahl(Z(`${k} rechnet: ${g}`, `${Er(k)} schreibt: ${nach}`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${GL(`${d} − x − ${b}`, c)}.`, true), opt('Stimmt.', false, 'minusklammer-halb'), opt(`Stimmt nicht. Richtig ist ${GL(`${d} + x + ${b}`, c)}.`, false, 'minusklammer'), opt(`Stimmt nicht. Richtig ist ${GL(`${d} + x − ${b}`, c)}.`, false, 'minusklammer')], hM2, { nachweis: [UMF(g, nach)] }); },
    () => { const a = zz(3, 8), b = zz(1, 9), c = zz(1, 9), s = -zz(1, 9), d = a * s - (s - b) + c, g = GL(`${a}x − (x − ${b}) + ${c}`, zt2(d));
      if (d === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d + b - c, a - 1), 'minusklammer-halb']], hM2); },
  ]);
  const hE2 = H('E', 'Löse alle Klammern auf, achte auf jedes Minus vor einer Klammer und fasse auf jeder Seite zusammen. Erst dann formst du um.');
  S(K2, 'E', [
    () => { const a = zz(2, 5), b = zz(1, 6), c = zz(2, 4), d = zz(1, 6), e = zz(1, 5), s = zz(-6, 6), m = a - c - e, r = a * (s - b) - c * (s + d) - e * s, g = GL(`${kl(a, -b)} − ${kl(c, d)}`, `${xs(e)} ${r < 0 ? '−' : '+'} ${Math.abs(r)}`);
      if (m === 0 || s === 0 || r === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'kette', [[qt(r + a * b - c * d, m), 'minusklammer-halb'], [zt2(-s), 'vorzeichen-vergessen']], hE2); },
    () => { const s = wahl([-6, -4, -2, 2, 4, 8]), b = zz(1, 8), c = zz(1, 5), d = Math.round((0.5 * (s - b) - (2 * s - c)) * 100) / 100, g = GL(`0,5 · (x − ${b}) − (2x − ${c})`, dz(d));
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [dz((d + 0.5 * b + c) / -1.5), 'minusklammer-halb']].filter(([w]) => w !== zt2(s)), hE2, { probe: true }); },
    () => { const d = zz(10, 30), b = zz(2, 9), c = zz(1, 9), k = kind(), g = GL(`${d} − (x − ${b})`, lin(1, c)), z2 = d - b - c;
      return auswahl(Z(`${k} löst ${g}.`, `Zeile 1: ${g} | Klammer auflösen`, `Zeile 2: ${GL(`${d} − x − ${b}`, lin(1, c))} | + x`, `Zeile 3: ${GL(String(d - b), lin(2, c))} | − ${c}`, `Zeile 4: ${GL(String(z2), '2x')} | : 2`, 'Finde die Zeile mit dem Fehler.'), [opt('Zeile 2', true), opt('Zeile 3', false, 'gl-eine-seite'), opt('Zeile 4', false), opt('Es gibt keinen Fehler.', false, 'minusklammer-halb')], hE2, { nachweis: [FREI('In Zeile 2 wurde das Zeichen vor der zweiten Zahl nicht gedreht')] }); },
    () => { const a = zz(3, 6), b = zz(1, 9), c = zz(1, a - 1), e = a - c, g = GL(`${a}x − (${xs(c)} − ${b})`, `${xs(e)} + ${b}`);
      return auswahl(Z(`Untersuche die Gleichung ${g}.`, 'Wähle die passende Aussage.'), [opt('Jede Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Keine Zahl löst die Gleichung.', false, 'minusklammer-halb'), opt(`x = ${b}`, false)], hE2, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const a = zz(3, 7), b = zz(1, 9), c = zz(2, 4), z = zz(-40, 40), m = a - c - 1, d = z + 0, g0 = `${a}x − ${kl(c, b)}`, r = d - c * b, g = GL(g0, `x ${r < 0 ? '−' : '+'} ${Math.abs(r)}`);
      // a·x − c·(x + b) = x + r  ⇒  (a − c − 1)·x = r + c·b = z.
      if (m === 0 || z % m === 0 || r === 0 || z === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf.', 'Gib hier nur x ein.'), g, qt(z, m), 'ergebnis', [[qt(-z, m), 'vorzeichen-vergessen'], [qt(r + b, m), 'verteilung-halb']], hE2); },
    () => { const b = zz(2, 9), d = zz(10, 20);
      return auswahl(Z(`${d} − (x − ${b}) = ${d} − x + ${b}`, 'Begründe, warum vor der ' + b + ' jetzt ein Plus steht.'), [opt(`Ein Minus vor der Klammer zieht jedes Glied ab: Minus ${b} abziehen heißt ${b} addieren.`, true), opt('Man darf die Zeichen in der Klammer beliebig ändern.', false), opt(`Das Plus kommt vom ersten Glied x in der Klammer.`, false, 'minusklammer-halb'), opt('Beim Weglassen der Klammer wird immer alles plus.', false, 'minusklammer'), opt('Das ist falsch: Es müsste minus bleiben.', false, 'minusklammer-halb')], hE2, { nachweis: [FREI('Minusklammer: Vorzeichen jedes Glieds drehen')] }); },
  ]);
}
