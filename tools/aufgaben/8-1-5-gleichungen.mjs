// Aufgaben zu 8.1.5 „Gleichungen mit Klammern“ (Lernziele K1, K2) und zum Abstecher „Ungleichungen“ (U1) nach ADR 0068.
// K1: Gleichungen mit Klammern und mit Produkten von Summen. K2: Gleichungen mit binomischen Formeln, Zahlenrätsel und Figuren.
// U1: Ungleichungen lösen und die Lösungen an der Zahlengeraden zeigen. In allen Gleichungen fällt x² beim Umformen weg.
// F arbeitet mit Waage, Rechteck und Tabelle und gibt nur die Lösung an. G wählt die Umformung aus einer Liste, ab M wird sie notiert.
// Typische Fehler: Teilprodukte vergessen, das mittlere Glied der binomischen Formel vergessen, bei Ungleichungen das Zeichen
// nicht umdrehen oder die Grenze mitzählen.

import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, lk, t, p2, TF, UB, GL, qt, zt, W, PAK, gl, jaNein, loesWahl, ablese, wahlteil, Er, ganz, RECHTECK } from './8-1-terme.mjs';

const K1 = '8.1.5-K1', K2 = '8.1.5-K2', U1 = '8.1.X3-U1';
const TV = 'summen-teilprodukt-vergessen', MG = 'binom-mittelglied', BV = 'binom-vorzeichen';
const FREI = (grund) => ({ art: 'frei', grund });
const LOES = (g, luecke) => ({ art: 'loesung', gleichung: g, luecke });
const WERT = (term, luecke) => ({ art: 'wert', term, luecke });
const ANTWORT = (term = 'x') => ({ art: 'antwort', term });
const liste = (...ops) => [...new Set(ops)];
const KETTE_G = 'Wähle hinter jeder Zeile die Umformung. Eine Zeile ohne Klammer braucht keine Umformung. Am Ende steht x = …';
const auf = (loesung, nach, fehler = []) => ({ text: 'Stelle die Gleichung auf.', loesung, nach, typischeFehler: fehler.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })) });
const antwort = (richtig, falsche) => wahlteil('Wähle den passenden Antwortsatz.', richtig, falsche);
const umf = (text, von, nach, richtig, fvStimmt, falsche, hilfen, extra = {}) => auswahl(text, [opt(`Stimmt nicht. Richtig ist ${richtig}.`, true), opt('Stimmt.', false, fvStimmt), ...falsche.map(([x, fv]) => opt(`Stimmt nicht. Richtig ist ${x}.`, false, fv))], hilfen, { ...extra, nachweis: [{ art: 'glumformung', von, nach }] });
// (x + a) · (x + b) = x² + d mit der Lösung s (a, b dürfen negativ sein).
const prod = (a, b, s) => { const d = (a + b) * s + a * b; return { l: `(${t(1, 'x', a, '')}) · (${t(1, 'x', b, '')})`, r: t(1, 'x²', d, ''), d, aus: `${p2(1, a + b, a * b)}` }; };
const natuerlich = (w) => ganz(w) && w > 0;

export function klammergleichungen8() {
  // ================= K1: Klammern und Produkte von Summen =================
  const hF = H('F', 'Löse zuerst die Klammer auf. Steht auf beiden Seiten x², fällt es weg.', ['(x + 1) · (x + 2) = x² + 8: Links steht x² + 3x + 2. Dann ist 3x + 2 = 8 und x = 2.', '(x + 1) · (x + 3) = x² + 7: Links steht x² + 4x + 3. Dann ist 4x + 3 = 7 und x = 1.'], 'Schau ins Bild: Schreibe die linke Seite ohne Klammer. Vergleiche dann beide Seiten.');
  const hW = H('F', 'Auf der Waage liegen gleiche Päckchen. Jedes Päckchen hat ein x und ein Gewicht.', ['2 · (x + 3) = 14: Ohne Klammer ist das 2x + 6 = 14. Dann ist x = 4.', '3 · (x + 1) = 15: Ohne Klammer ist das 3x + 3 = 15. Dann ist x = 4.'], 'Zähle alle x und alle Gewichte auf der linken Seite. Nimm dann die Gewichte weg.');
  S(K1, 'F', [
    () => { const a = zz(2, 3), s = zz(1, 5), b = zz(1, 4), d = a * (s + b), g = GL(`${a} · (x + ${b})`, d);
      if (d > 24) return null;
      return luecken(Z(g, `Schreibe ohne Klammer: ${a}x + {{a}} = ${d}`, 'x = {{b}}'), { a: lk(a * b, [[b, 'verteilung-halb'], [a + b, '1x1-addiert']]), b: lk(s, [[d / a, 'gl-seitenwert-statt-x']].filter(([w]) => ganz(w))) }, hW, { bild: W([PAK(a, 'x', b)], [d]), nachweis: [WERT(`${a} · ${b}`, 'a'), LOES(g, 'b')] }); },
    () => { const a = zz(2, 4), s = zz(1, 5), b = zz(1, 4), d = a * (s + b), g = GL(`${a} · (x + ${b})`, d);
      if (d > 24) return null;
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Zahl für x.'), g, s, [[d / a, 'gl-seitenwert-statt-x'], [(d - b) / a, 'verteilung-halb'], [s + 1]].filter(([w]) => ganz(w)), hW, { bild: W([PAK(a, 'x', b)], [d]) }); },
    () => { const a = zz(2, 4), s = zz(1, 5), b = zz(1, 4), d = a * (s + b), g = GL(`${a} · (x + ${b})`, d);
      if (d > 24) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', g, 'Löse die Gleichung.'), g, s, 'ergebnis', [[d / a, 'gl-seitenwert-statt-x'], [d - b, 'klammer-ignoriert'], [(d - b) / a, 'verteilung-halb']].filter(([w]) => natuerlich(w)), hW, { bild: W([PAK(a, 'x', b)], [d]) }); },
    () => { const a = zz(1, 3), b = a + zz(1, 3), s = zz(1, 5), p = prod(a, b, s), g = GL(p.l, p.r);
      return luecken(Z(g, `Schreibe links ohne Klammer: x² + {{a}}x + ${a * b}`, 'Auf beiden Seiten fällt x² weg.', 'x = {{b}}'), { a: lk(a + b, [[a * b, '1x1-addiert']]), b: lk(s, [[p.d - a * b, 'sach-schritt-vergessen']].filter(([w]) => w !== s)) }, hF, { bild: TF(['x', b], ['x', a]), nachweis: [WERT(`${a} + ${b}`, 'a'), LOES(g, 'b')] }); },
    () => { const a = zz(1, 3), b = a + zz(1, 3), s = zz(2, 5), p = prod(a, b, s), g = GL(p.l, p.r), k = kind(), ok = zz(0, 1) === 1, w = ok ? s : s + 1;
      return jaNein(Z(g, `${k} sagt: x = ${w}.`, 'Prüfe mit der Tabelle.', 'Kreuze die passende Antwort an.'), g, w, ok, H('F', 'Setze die Zahl für x ein. Rechne beide Seiten aus und vergleiche.', ['(x + 1) · (x + 2) = x² + 8 mit x = 2: links 3 · 4 = 12, rechts 4 + 8 = 12.', '(x + 1) · (x + 3) = x² + 7 mit x = 1: links 2 · 4 = 8, rechts 1 + 7 = 8.'], 'Schau in die Tabelle: Suche die Spalte mit der Zahl. Vergleiche die beiden Zeilen darunter.'), { daten: ablese(p.l, p.r, [s - 1, s, s + 1], (x) => (x + a) * (x + b), (x) => x * x + p.d) }, { falschNein: 'Nein. Links steht eine Klammer und rechts nicht.', fvNein: 'gl-seitenwert-statt-x', falschJa: 'Ja. Auf beiden Seiten steht x².', fvJa: 'gl-seitenwert-statt-x' }); },
    () => { const a = zz(1, 3), b = a + zz(1, 3), s = zz(2, 6), p = prod(a, b, s), g = GL(p.l, p.r);
      return loesWahl(Z(g, 'Die Tabelle zeigt beide Seiten für einige Zahlen.', 'Wähle die Lösung.'), g, s, [[s - 1], [s + 1]], H('F', 'Die Lösung ist die Zahl, bei der beide Seiten gleich sind.', ['Steht links 12 und rechts 12, ist die Zahl darüber die Lösung.', 'Steht links 8 und rechts 8, ist die Zahl darüber die Lösung.'], 'Schau in die Tabelle: Suche die Spalte, in der beide Zeilen dieselbe Zahl haben.'), { daten: ablese(p.l, p.r, [s - 1, s, s + 1], (x) => (x + a) * (x + b), (x) => x * x + p.d) }); },
  ]);
  const hG = H('G', 'Löse zuerst alle Klammern auf. Steht dann auf beiden Seiten x², ziehst du es auf beiden Seiten ab.', ['(x + 2) · (x + 3) = x² + 16: x² + 5x + 6 = x² + 16 | − x², dann 5x + 6 = 16 | − 6, dann 5x = 10 | : 5, also x = 2.', '(x + 1) · (x + 4) = x² + 14: x² + 5x + 4 = x² + 14 | − x², dann 5x + 4 = 14 | − 4, dann 5x = 10 | : 5, also x = 2.'], 'Schreibe erst die linke Seite ohne Klammer. Forme dann um wie gewohnt.');
  S(K1, 'G', [
    () => { const a = zz(3, 6), c = zz(1, a - 2), b = zz(1, 5), s = zz(1, 6), d = (a - c) * s + a * b, g = GL(`${a} · (x + ${b})`, t(c, 'x', d, ''));
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - b) / (a - c), 'verteilung-halb'], [(d - a * b) / a, 'sach-schritt-vergessen']].filter(([w]) => natuerlich(w)), H('G', 'Multipliziere die Klammer aus. Bringe dann alle x auf eine Seite und alle Zahlen auf die andere.', ['3 · (x + 2) = x + 12: 3x + 6 = x + 12 | − x, dann 2x + 6 = 12 | − 6, dann 2x = 6 | : 2, also x = 3.', '4 · (x + 1) = 2x + 10: 4x + 4 = 2x + 10 | − 2x, dann 2x + 4 = 10 | − 4, dann 2x = 6 | : 2, also x = 3.'], 'Beim Ausmultiplizieren nimmst du jedes Glied in der Klammer mal.'), { schritte: liste(`− ${c === 1 ? '' : c}x`, `+ ${c === 1 ? '' : c}x`, `− ${a * b}`, `+ ${a * b}`, `: ${a - c}`, `· ${a - c}`), zeilen: 4, kettentext: KETTE_G }); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(1, 6), p = prod(a, b, s), g = GL(p.l, p.r);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(p.d - a * b) / (a * b), TV]].filter(([w]) => natuerlich(w) && w !== s), hG, { bild: TF(['x', b], ['x', a]), schritte: liste('− x²', '+ x²', `− ${a * b}`, `+ ${a * b}`, `: ${a + b}`, `· ${a + b}`), zeilen: 4, kettentext: KETTE_G }); },
    () => { const b = zz(1, 4), a = b + zz(1, 4), s = zz(2, 7), p = prod(a, -b, s), g = GL(p.l, p.r);
      return luecken(Z(g, `Schreibe links ohne Klammer: x² + {{a}}x − {{b}}`, 'Löse dann die Gleichung.', 'x = {{c}}'), { a: lk(a - b, [[a + b, 'vorzeichen-vergessen']]), b: lk(a * b, [[a + b, '1x1-addiert']]), c: lk(s, [[-s, 'vorzeichen-vergessen']]) }, hG, { nachweis: [WERT(`${a} − ${b}`, 'a'), WERT(`${a} · ${b}`, 'b'), LOES(g, 'c')] }); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(2, 6), p = prod(a, b, s), g = GL(p.l, p.r), k = kind(), ok = zz(0, 1) === 1, w = ok ? s : s + 1;
      return jaNein(Z(g, `${k} sagt: x = ${w}.`, 'Mache die Probe.', 'Kreuze die passende Antwort an.'), g, w, ok, H('G', 'Probe: Setze die Zahl auf beiden Seiten für x ein. Sind beide Seiten gleich, stimmt die Lösung.', ['(x + 1) · (x + 2) = x² + 8 mit x = 2: links 3 · 4 = 12, rechts 4 + 8 = 12.', '(x + 1) · (x + 3) = x² + 7 mit x = 1: links 2 · 4 = 8, rechts 1 + 7 = 8.'], 'Rechne erst beide Klammern aus und multipliziere. Rechne dann die rechte Seite aus.'), { daten: ablese(p.l, p.r, [s - 1, s, s + 1], (x) => (x + a) * (x + b), (x) => x * x + p.d) }, { falschNein: 'Nein. Links steht eine Klammer und rechts nicht.', fvNein: 'gl-seitenwert-statt-x', falschJa: 'Ja. Auf beiden Seiten steht x².', fvJa: 'gl-seitenwert-statt-x' }); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(2, 8), p = prod(a, b, s), g = GL(p.l, p.r);
      return gl(Z(`Ein Rechteck ist x + ${b} lang und x + ${a} breit.`, `Sein Flächeninhalt ist um ${p.d} größer als x².`, `Es gilt: ${g}`, 'Löse die Gleichung.'), g, s, 'ergebnis', [[(p.d - a * b) / (a * b), TV], [p.d - a * b, 'sach-schritt-vergessen']].filter(([w]) => natuerlich(w) && w !== s), hG, { bild: TF(['x', b], ['x', a]) }); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(1, 6), p = prod(a, b, s), g = GL(p.l, p.r), k = kind(), nach = GL(`x² + ${a * b}`, p.r);
      return umf(Z(`${k} formt um:`, g, `wird zu ${nach}.`, 'Beurteile die Umformung.'), g, nach, GL(p.aus, p.r), TV, [[GL(`x² + ${a + b}x`, p.r), TV]], hG); },
  ]);
  const hM = H('M', 'Löse alle Klammern auf und fasse zusammen. Mit der Äquivalenzumformung − x² fällt das Quadrat auf beiden Seiten weg.', null, 'Multipliziere erst jedes Glied mit jedem Glied und achte auf die Vorzeichen. Sortiere dann: x auf eine Seite, Zahlen auf die andere.');
  const HALB = [-4, -3, -2, -1, 1, 2, 3, 4, 5, 0.5, 1.5, -0.5, 2.5];
  S(K1, 'M', [
    () => { const a = zz(2, 6); let b = zz(1, 5); if (b === a) b += 1; const z = zz(-12, 12), n = a - b, d = z - a * b, g = GL(`(x + ${a}) · (x − ${b})`, t(1, 'x²', d, ''));
      if (z === 0 || d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(-z, n), 'vorzeichen-vergessen'], [qt(d - a * b, n), 'minus-mal-minus'], [qt(z, a + b), 'vorzeichen-vergessen']], hM); },
    () => { const a = zz(1, 4), b = zz(1, 4), c = zz(1, 5), e = zz(1, 4), n = c - e + a + b, z = a * b + c * e, g = GL(`(x − ${a}) · (x − ${b})`, `(x + ${c}) · (x − ${e})`);
      if (n === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(-z, n), 'vorzeichen-vergessen'], [qt(c * e - a * b, n), 'minus-mal-minus']], hM); },
    () => { const a = zz(1, 5), b = a + zz(1, 4), s = wahl(HALB), d = (a + b) * s + a * b, g = GL(`(x + ${a}) · (x + ${b}) − x²`, zt2(d));
      if (!ganz(d)) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, dzt(s), 'kette', [[dzt(-s), 'vorzeichen-vergessen'], [qt(d - a * b, a * b), TV]], hM, { probe: true }); },
    () => { const a = zz(1, 6), b = zz(1, 4), n = a - 2 * b, s = wahl([-3, -2, -1, 1, 2, 3, 4]), d = n * s - a * b, g = GL(`(2x + ${a}) · (x − ${b})`, t(2, 'x²', d, ''));
      if (n === 0 || d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, s, 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d + a * b, a + 2 * b), 'vorzeichen-vergessen'], [qt(d - a * b, n), 'minus-mal-minus']], hM); },
    () => { const [a, b, c] = wahl([[2, 3, 1], [3, 4, 1], [2, 4, 2], [3, 5, 1], [4, 6, 1], [2, 5, 1], [5, 6, 3]]), n = b - a + c, g = GL(`(x − ${a}) · (x + ${b})`, `x · (x − ${c})`);
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, qt(a * b, n), 'ergebnis', [[qt(-a * b, n), 'vorzeichen-vergessen'], [qt(a * b, b - a - c), 'vorzeichen-vergessen']].filter(([w]) => w !== qt(a * b, n)), hM); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(1, 6), d = -(a + b) * s + a * b, r = t(1, 'x²', d, ''), g = GL(`(x − ${a}) · (x − ${b})`, r), k = kind(), nach = GL(p2(1, -(a + b), -a * b), r);
      if (d === 0) return null;
      return umf(`${k} formt um: ${g} wird zu ${nach}. Beurteile die Umformung.`, g, nach, GL(p2(1, -(a + b), a * b), r), 'minus-mal-minus', [[GL(`x² + ${a * b}`, r), TV], [GL(p2(1, a + b, a * b), r), 'vorzeichen-vergessen']], hM); },
  ]);
  const hE = H('E', 'Löse alle Klammern auf, auch wenn ein Minus davor steht. Prüfe am Ende, ob die Gleichung genau eine Lösung, keine Lösung oder jede Zahl als Lösung hat.');
  S(K1, 'E', [
    () => { const a = zz(1, 5), b = zz(1, 4), n = 2 * a - b, z = zz(-9, 9), d = z - 2 * a * b, g = GL(`(1⁄2x + ${a}) · (2x − ${2 * b})`, t(1, 'x²', d, ''));
      if (n === 0 || z === 0 || d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(-z, n), 'vorzeichen-vergessen'], [qt(d - 2 * a * b, n), 'minus-mal-minus']], hE); },
    () => { const a = zz(1, 4), b = zz(1, 4), c = zz(1, 4), e = zz(1, 4), n = a - b + c - e, d = zz(-10, 10), z = d + a * b - c * e, g = GL(`(x + ${a}) · (x − ${b}) − (x − ${c}) · (x + ${e})`, zt2(d));
      if (n === 0 || z === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(d + a * b + c * e, n), 'minusklammer-halb'], [qt(-z, n), 'vorzeichen-vergessen'], [qt(z, a - b - c + e), 'minusklammer-halb']].filter(([w]) => w !== '0'), hE); },
    () => { const a = zz(1, 5), b = a + zz(1, 4), c = a * b + zz(1, 6), g = GL(`(x + ${a}) · (x + ${b})`, p2(1, a + b, c));
      return auswahl(`Bestimme die Lösung der Gleichung ${g}.`, [opt('Keine Lösung', true), opt('Jede Zahl ist Lösung', false, 'gl-keine-loesung-null'), opt('x = 0', false, 'gl-keine-loesung-null'), opt(`x = ${c - a * b}`, false)], hE, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const a = zz(2, 9), g = GL(`(x + ${a}) · (x − ${a}) + ${a * a}`, 'x · x');
      return auswahl(`Bestimme die Lösung der Gleichung ${g}.`, [opt('Jede Zahl ist Lösung', true), opt('Keine Lösung', false, 'gl-keine-loesung-null'), opt('x = 0', false, 'gl-keine-loesung-null'), opt(`x = ${a}`, false)], hE, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const [a, b, c] = wahl([[2, 3, 1], [4, 3, 2], [2, 6, 1], [6, 3, 3], [4, 9, 1]]), n = 2 * b - 3 * a + 6 * c, g = GL(`(2x − ${a}) · (3x + ${b})`, `6x · (x − ${c})`);
      if (n === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, qt(a * b, n), 'ergebnis', [[qt(-a * b, n), 'vorzeichen-vergessen'], [qt(a * b, 2 * b - 3 * a - 6 * c), 'vorzeichen-vergessen']].filter(([w]) => w !== qt(a * b, n) && !/NaN|Infinity/.test(w)), hE); },
    () => { const a = zz(2, 5), b = zz(2, 6), c = zz(2, 5);
      return auswahl('Bei drei der Gleichungen fällt x² beim Umformen weg. Wähle die Gleichung, bei der x² nicht wegfällt.', [opt(`(x + ${a}) · (x + ${b}) = 2x² + ${c}`, true), opt(`(x + ${a}) · (x + ${b}) = x² + ${c}`, false), opt(`(2x + ${a}) · (x − ${b}) = 2x · (x + ${c})`, false, 'binom-vorzahl-quadrat'), opt(`(x − ${a}) · (x + ${a}) = x · (x + ${c})`, false)], H('E', 'Bestimme auf jeder Seite nur das Glied mit x². Es fällt weg, wenn es auf beiden Seiten gleich ist.'), { nachweis: [FREI('links x², rechts 2x²')] }); },
  ]);

  // ================= K2: binomische Formeln, Zahlenrätsel, Figuren =================
  const QF = (a) => TF(['x', a], ['x', a]);
  const bin = (a, s) => { const d = 2 * a * s + a * a; return { l: `(x + ${a})²`, r: `x² + ${d}`, d, g: GL(`(x + ${a})²`, `x² + ${d}`) }; };
  const tab = (a, s, d) => ablese(`(x + ${a})²`, `x² + ${d}`, [s - 1, s, s + 1], (x) => (x + a) ** 2, (x) => x * x + d);
  const h2F = H('F', 'Löse die Klammer mit der binomischen Formel auf. Auf beiden Seiten fällt dann x² weg.', ['(x + 1)² = x² + 5: Links steht x² + 2x + 1. Dann ist 2x + 1 = 5 und x = 2.', '(x + 2)² = x² + 8: Links steht x² + 4x + 4. Dann ist 4x + 4 = 8 und x = 1.'], 'Schau ins Bild: Das Quadrat hat vier Felder. Schreibe die linke Seite ohne Klammer.');
  const h2T = H('F', 'Die Lösung ist die Zahl, bei der beide Seiten gleich sind.', ['Steht links 16 und rechts 16, ist die Zahl darüber die Lösung.', 'Steht links 9 und rechts 9, ist die Zahl darüber die Lösung.'], 'Schau in die Tabelle: Suche die Spalte, in der beide Zeilen dieselbe Zahl haben.');
  S(K2, 'F', [
    () => { const a = zz(1, 4), s = zz(1, 5), b = bin(a, s);
      return luecken(Z(b.g, `Schreibe links ohne Klammer: x² + {{a}}x + ${a * a}`, 'Auf beiden Seiten fällt x² weg.', 'x = {{b}}'), { a: lk(2 * a, [[a, 'binom-mittelglied-halb']]), b: lk(s, [[2 * s, 'binom-mittelglied-halb']]) }, h2F, { bild: QF(a), nachweis: [WERT(`2 · ${a}`, 'a'), LOES(b.g, 'b')] }); },
    () => { const a = zz(1, 4), s = zz(2, 6), b = bin(a, s);
      return loesWahl(Z(b.g, 'Die Tabelle zeigt beide Seiten für einige Zahlen.', 'Wähle die Lösung.'), b.g, s, [[s - 1], [s + 1]], h2T, { daten: tab(a, s, b.d) }); },
    () => { const a = zz(1, 4), s = zz(1, 6), b = bin(a, s);
      return gl(Z('Das Quadrat hat vier Felder.', b.g, 'Löse die Gleichung.'), b.g, s, 'ergebnis', [[2 * s, 'binom-mittelglied-halb'], [b.d - a * a, 'sach-schritt-vergessen']].filter(([w]) => w !== s), h2F, { bild: TF(['x', a], ['x', a], [['x²', a === 1 ? 'x' : `${a}x`], [a === 1 ? 'x' : `${a}x`, `${a * a}`]]) }); },
    () => { const a = zz(1, 4), s = zz(2, 5), b = bin(a, s), k = kind(), ok = zz(0, 1) === 1, w = ok ? s : s + 1;
      return jaNein(Z(b.g, `${k} sagt: x = ${w}.`, 'Prüfe mit der Tabelle.', 'Kreuze die passende Antwort an.'), b.g, w, ok, H('F', 'Setze die Zahl für x ein. Rechne beide Seiten aus und vergleiche.', ['(x + 1)² = x² + 5 mit x = 2: links 3 · 3 = 9, rechts 4 + 5 = 9.', '(x + 2)² = x² + 8 mit x = 1: links 3 · 3 = 9, rechts 1 + 8 = 9.'], 'Schau in die Tabelle: Suche die Spalte mit der Zahl. Vergleiche die beiden Zeilen darunter.'), { daten: tab(a, s, b.d) }, { falschNein: 'Nein. Links steht eine Klammer und rechts nicht.', fvNein: 'gl-seitenwert-statt-x', falschJa: 'Ja. Auf beiden Seiten steht x².', fvJa: 'gl-seitenwert-statt-x' }); },
    () => { const n = zz(2, 4), a = zz(1, 4), s = zz(1, 5), d = n * (s + a), g = GL(`${n} · (x + ${a})`, d);
      if (d > 24 || (d - a) / n === s) return null;
      return auswahl(Z('Ich denke mir eine Zahl x.', `Ich addiere ${a}.`, `Das Ergebnis nehme ich mal ${n}.`, `Ich erhalte ${d}.`, 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(`${n}x + ${a}`, d), false, 'klammer-ignoriert'), opt(GL(`x + ${a}`, d), false, 'sach-schritt-vergessen')], H('F', 'Was zuerst gerechnet wird, steht in der Klammer. Danach wird die ganze Klammer malgenommen.', ['Erst 3 addieren, dann mal 2: 2 · (x + 3).', 'Erst 1 addieren, dann mal 5: 5 · (x + 1).'], 'Schau auf die Waage: Jedes Päckchen ist die Zahl x und das Gewicht. Zähle die Päckchen.'), { bild: W([PAK(n, 'x', a)], [d]), nachweis: [{ art: 'passend', x: String(s) }, { art: 'waage', gleichung: g }] }); },
    () => { const a = zz(1, 4), s = zz(2, 6), b = bin(a, s);
      return loesWahl(Z(`Das Quadrat hat die Seitenlänge x + ${a}.`, `Sein Flächeninhalt ist um ${b.d} größer als x².`, `Es gilt: ${b.g}`, 'Wähle die Zahl für x.'), b.g, s, [[2 * s, 'binom-mittelglied-halb'], [s + 1], [b.d - a * a, 'sach-schritt-vergessen']].filter(([w]) => w !== s), h2F, { bild: TF(['x', a], ['x', a], [['x²', a === 1 ? 'x' : `${a}x`], [a === 1 ? 'x' : `${a}x`, `${a * a}`]]) }); },
  ]);
  const h2G = H('G', 'Löse die Klammer mit der binomischen Formel auf. Ziehe dann x² auf beiden Seiten ab.', ['(x + 3)² = x² + 21: x² + 6x + 9 = x² + 21 | − x², dann 6x + 9 = 21 | − 9, dann 6x = 12 | : 6, also x = 2.', '(x + 1)² = x² + 7: x² + 2x + 1 = x² + 7 | − x², dann 2x + 1 = 7 | − 1, dann 2x = 6 | : 2, also x = 3.'], 'Schreibe erst a², 2ab und b² auf. Forme dann um wie gewohnt.');
  S(K2, 'G', [
    () => { const a = zz(1, 5), s = zz(1, 6), b = bin(a, s);
      return gl(Z(b.g, 'Löse die Gleichung durch Umformen.'), b.g, s, 'kette', [[2 * s, 'binom-mittelglied-halb']], h2G, { bild: QF(a), schritte: liste('− x²', '+ x²', `− ${a * a}`, `+ ${a * a}`, `: ${2 * a}`, `· ${2 * a}`), zeilen: 4, kettentext: KETTE_G }); },
    () => { const a = zz(1, 5), s = zz(1, 6), d = a * a - 2 * a * s, r = t(1, 'x²', d, ''), g = GL(`(x − ${a})²`, r);
      if (d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[-s, 'vorzeichen-vergessen']], H('G', 'Zweite binomische Formel: (a − b)² = a² − 2ab + b². Das mittlere Glied ist negativ.', ['(x − 3)² = x² − 3: x² − 6x + 9 = x² − 3 | − x², dann −6x + 9 = −3 | − 9, dann −6x = −12 | : (−6), also x = 2.', '(x − 1)² = x² − 5: x² − 2x + 1 = x² − 5 | − x², dann −2x + 1 = −5 | − 1, dann −2x = −6 | : (−2), also x = 3.'], 'Schreibe erst die linke Seite ohne Klammer. Achte beim Teilen auf das Minus.'), { schritte: liste('− x²', '+ x²', `− ${a * a}`, `+ ${a * a}`, `: (−${2 * a})`, `: ${2 * a}`), zeilen: 4, kettentext: KETTE_G }); },
    () => { const a = zz(1, 5), s = zz(1, 6), d = 2 * a * s + a * a, g = GL(`(x + ${a})² − x²`, d);
      return luecken(Z(g, `Schreibe links ohne Klammer: x² + {{a}}x + {{b}} − x²`, 'Fasse zusammen und löse.', 'x = {{c}}'), { a: lk(2 * a, [[a, 'binom-mittelglied-halb']]), b: lk(a * a, [[2 * a, 'quadrat-verdoppelt']].filter(([w]) => w !== a * a)), c: lk(s, [[2 * s, 'binom-mittelglied-halb']]) }, h2G, { bild: QF(a), nachweis: [WERT(`2 · ${a}`, 'a'), WERT(`${a} · ${a}`, 'b'), LOES(g, 'c')] }); },
    () => { const a = zz(1, 5), s = zz(1, 6), b = bin(a, s);
      return auswahl(Z('Ich denke mir eine Zahl x.', `Ich addiere ${a}.`, 'Die Summe nehme ich mit sich selbst mal.', `Ich erhalte ${b.d} mehr als x².`, 'Wähle die passende Gleichung.'), [opt(b.g, true), opt(GL(`x² + ${a * a}`, b.r), false, MG), opt(GL(`x + ${a}²`, b.r), false, 'klammer-ignoriert')], H('G', 'Was zuerst gerechnet wird, steht in der Klammer. „Mit sich selbst mal“ heißt: die ganze Klammer hoch 2.', ['Erst 3 addieren, dann mit sich selbst mal: (x + 3)².', 'Erst 1 addieren, dann mit sich selbst mal: (x + 1)².'], 'Übersetze Satz für Satz. Achte darauf, was alles hoch 2 gerechnet wird.'), { nachweis: [FREI(`(x + ${a})² = x² + ${b.d}`)] }); },
    () => { const a = zz(1, 5), s = zz(2, 8), b = bin(a, s);
      return gl(Z('Ein Quadrat hat die Seitenlänge x.', `Jede Seite wird um ${a} länger.`, `Der Flächeninhalt wächst dabei um ${b.d}.`, `Es gilt: ${b.g}`, 'Löse die Gleichung.'), b.g, s, 'ergebnis', [[2 * s, 'binom-mittelglied-halb'], [b.d - a * a, 'sach-schritt-vergessen']].filter(([w]) => w !== s), h2G, { bild: QF(a) }); },
    () => { const a = zz(2, 5), s = zz(1, 6), b = bin(a, s), k = kind(), nach = GL(`x² + ${a * a}`, b.r);
      return umf(Z(`${k} formt um:`, b.g, `wird zu ${nach}.`, 'Beurteile die Umformung.'), b.g, nach, GL(p2(1, 2 * a, a * a), b.r), MG, [[GL(p2(1, a, a * a), b.r), 'binom-mittelglied-halb']], h2G); },
  ]);
  const h2M = H('M', 'Löse jede Klammer mit der passenden binomischen Formel auf. Ein Minus vor einer Klammer kehrt jedes Vorzeichen in der Klammer um.', null, 'Schreibe die aufgelösten Klammern erst vollständig hin. Subtrahiere dann x² auf beiden Seiten und löse die lineare Gleichung.');
  S(K2, 'M', [
    () => { const a = zz(1, 5), s = wahl([-4, -3, -2, -1, 1, 2, 3, 0.5, 1.5, -0.5]), d = a * a - 2 * a * s, g = GL(`(x − ${a})²`, t(1, 'x²', d, ''));
      if (d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, dzt(s), 'kette', [[dzt(-s), 'vorzeichen-vergessen'], [qt(-a * a - d, 2 * a), BV], [qt(d, -2 * a), MG]].filter(([w]) => w !== dzt(s)), h2M); },
    () => { const a = zz(1, 6); let b = zz(1, 6); if (b === a) b += 1; const g = GL(`(x + ${a})²`, `(x − ${b})²`);
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(b - a, 2), 'kette', [[qt(a - b, 2), 'vorzeichen-vergessen'], [qt(b * b - a * a, 2 * (a - b)), 'vorzeichen-vergessen'], [qt(-b * b - a * a, 2 * (a + b)), BV]].filter(([w]) => w !== qt(b - a, 2)), h2M); },
    () => { const [a, b] = wahl([[1, 1], [2, 1], [2, 2], [3, 1], [4, 2], [1, 2], [3, 3], [5, 1], [4, 4]]), g = GL(`(x + ${a}) · (x − ${a})`, `(x − ${b})²`);
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, qt(a * a + b * b, 2 * b), 'kette', [[qt(b * b - a * a, 2 * b), BV], [qt(-(a * a + b * b), 2 * b), 'vorzeichen-vergessen']].filter(([w]) => w !== '0'), h2M, { probe: true }); },
    () => { const a = zz(1, 4), s = wahl([-3, -2, -1, 1, 2, 3, 4]), d = 4 * a * s + a * a, g = GL(`(2x + ${a})²`, t(4, 'x²', d, ''));
      if (d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, s, 'kette', [[qt(d - a * a, 2 * a), 'binom-mittelglied-halb'], [zt2(-s), 'vorzeichen-vergessen']].filter(([w]) => w !== zt2(s)), h2M); },
    () => { const a = zz(2, 6), s = zz(2, 9), d = 2 * a * s + a * a, g = GL(`(x + ${a})²`, `x² + ${d}`);
      return gl(Z(`Das Quadrat einer Zahl ist um ${d} kleiner als das Quadrat der um ${a} größeren Zahl.`, 'Stelle eine Gleichung auf und löse sie.'), g, s, 'ergebnis', [[qt(d - a * a, a), 'binom-mittelglied-halb'], [qt(d, 2 * a), 'sach-schritt-vergessen']].filter(([w]) => w !== String(s)), H('M', 'Nenne die Zahl x. Die um 3 größere Zahl ist dann x + 3, ihr Quadrat (x + 3)².', null, 'Schreibe das größere Quadrat auf die linke Seite. Rechts steht x² plus der Unterschied.'), { aufstellen: auf(`(x + ${a})²`, ` = x² + ${d}`, [[`x² + ${a * a}`, MG], [`(x − ${a})²`, 'sub-addiert']]), antwort: antwort(`Die Zahl ist ${s}.`, [[`Die Zahl ist ${s + a}.`, 'gl-x-falsch-festgelegt'], [`Die Zahl ist ${d}.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const [a, b] = wahl([[6, 3], [6, 2], [4, 2], [12, 4], [10, 5], [12, 3], [8, 4], [9, 6]]), s = (a * b) / (a - b), g = GL(`(x + ${a}) · (x − ${b})`, 'x²');
      return gl(Z(`Im Heft: Ein Quadrat hat die Seitenlänge x cm. Ein Rechteck ist ${a} cm länger und ${b} cm schmaler als das Quadrat und hat denselben Flächeninhalt.`, 'Stelle eine Gleichung auf und löse sie.', 'Gib hier nur x ein.'), g, s, 'ergebnis', [[qt(a * b, a + b), 'vorzeichen-vergessen'], [zt2(-s), 'vorzeichen-vergessen']].filter(([w]) => w !== String(s)), H('M', 'Das Rechteck hat die Seiten x + a und x − b. Sein Flächeninhalt ist so groß wie x².', null, 'Schreibe links das Produkt der beiden Rechteckseiten und rechts x². Multipliziere aus.'), { bild: RECHTECK(`x + ${a}`, `x − ${b}`) }); },
  ]);
  const h2E = H('E', 'Übersetze den Text Schritt für Schritt in Terme und löse alle Klammern mit den binomischen Formeln auf. Prüfe die Lösung am Text, nicht nur an der Gleichung.');
  S(K2, 'E', [
    () => { const a = zz(1, 5), b = zz(1, 5), n = 2 * a + 2 * b, z = zz(-12, 12), d = z + a * a - b * b, g = GL(`(x + ${a})² − (x − ${b})²`, zt2(d));
      if (z === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(d - a * a - b * b, 2 * a - 2 * b), 'minusklammer-halb'], [qt(-z, n), 'vorzeichen-vergessen'], [qt(d - a * a - b * b, n), BV]].filter(([w]) => w !== qt(z, n) && !/NaN|Infinity/.test(w)), h2E); },
    () => { const a = zz(2, 6), z = zz(-9, 9), d = z + a * a, g = GL(`(1⁄2x + ${a})²`, t(1, '1⁄4x²', d, '').replace(/^1⁄4x²/, '1⁄4x²'));
      if (z === 0 || d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, a), 'kette', [[qt(2 * z, a), 'binom-mittelglied-halb'], [qt(-z, a), 'vorzeichen-vergessen']], h2E); },
    () => { const s = zz(4, 30), d = 2 * s + 1, g = GL('(x + 1)² − x²', d);
      return gl(Z(`Die Quadrate von zwei aufeinanderfolgenden natürlichen Zahlen unterscheiden sich um ${d}.`, 'Stelle eine Gleichung auf und löse sie.'), g, s, 'ergebnis', [[(d + 1) / 2, 'vorzeichen-vergessen'], [d - 1, 'binom-mittelglied-halb']].filter(([w]) => ganz(w) && w !== s), h2E, { fuer: { text: 'Wähle, wofür x steht.', ...wahlteil(null, 'die kleinere der beiden Zahlen', [['die größere der beiden Zahlen', 'gl-x-falsch-festgelegt'], ['den Unterschied der Quadrate', 'gl-x-falsch-festgelegt']]) }, aufstellen: auf('(x + 1)² − x²', ` = ${d}`, [['x² − (x + 1)²', 'sub-addiert'], ['(x + 1)² − x', 'sach-schritt-vergessen']]), antwort: antwort(`Die Zahlen sind ${s} und ${s + 1}.`, [[`Die Zahlen sind ${s + 1} und ${s + 2}.`, 'gl-x-falsch-festgelegt'], [`Die Zahlen sind ${d} und ${d + 1}.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const a = zz(2, 7), alle = zz(0, 1) === 1, c = alle ? a * a : a * a + zz(1, 5), g = GL(`(x + ${a})²`, p2(1, 2 * a, c));
      return auswahl(`Bestimme die Lösung der Gleichung ${g}.`, [opt('Jede Zahl ist Lösung', alle, alle ? undefined : 'gl-keine-loesung-null'), opt('Keine Lösung', !alle, alle ? 'gl-keine-loesung-null' : undefined), opt('x = 0', false, 'gl-keine-loesung-null'), opt(`x = ${a}`, false)], h2E, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const a = zz(1, 4), b = a + zz(1, 4), s = zz(a + 1, 12), d = (b - a) * s - a * b, g = GL(`(x − ${a}) · (x + ${b})`, t(1, 'x²', d, ''));
      if (d <= 0) return null;
      return gl(Z(`Im Heft: Verkürzt man eine Seite eines Quadrats um ${a} cm und verlängert die andere um ${b} cm, entsteht ein Rechteck. Sein Flächeninhalt ist um ${d} cm² größer als der des Quadrats.`, 'Stelle eine Gleichung auf und löse sie.', 'Gib hier nur die Seitenlänge x des Quadrats in cm ein.'), g, s, 'ergebnis', [[qt(d - a * b, b - a), 'minus-mal-minus'], [qt(d + a * b, a + b), 'vorzeichen-vergessen']].filter(([w]) => w !== String(s)), h2E); },
    () => { const a = zz(2, 6), s = zz(1, 5), d = 2 * a * s - a * a, r = t(1, 'x²', -d, ''), g = GL(`(x − ${a})²`, r), k = kind(), nach = GL(p2(1, -2 * a, -a * a), r);
      if (d === 0) return null;
      return umf(`${k} formt um: ${g} wird zu ${nach}. Beurteile die Umformung.`, g, nach, GL(p2(1, -2 * a, a * a), r), BV, [[GL(`x² − ${a * a}`, r), MG], [GL(p2(1, 2 * a, a * a), r), 'vorzeichen-vergessen']], h2E); },
  ]);
}
const zt2 = (n) => (n < 0 ? `−${-n}` : String(n));
// Halbe und ganze Zahlen als Text: −1,5, 3.
const dzt = (x) => String(x).replace('-', '−').replace('.', ',');

export function ungleichungen8() {
  const SP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  const ALLE = ['<', '>', '≤', '≥'];
  // Ungleichung l z r mit der Grenze g. `gedreht`: Das Zeichen der Lösung ist das umgekehrte.
  const ung = (zeilen, l, z, r, g, gedreht, fehler, hilfen, extra = {}) => gl(Z(...zeilen), `${l} = ${r}`, g, 'ergebnis', fehler, hilfen, { anzeige: `${l} ${z} ${r}`, zeichen: gedreht ? SP[z] : z, ...(gedreht ? { gedreht: true } : {}), zeichenwahl: ALLE, ergebnistext: 'Gib die Lösung an: Wähle das Zeichen und tippe die Zahl.', ...extra });
  const U = (ungl, extra = {}) => ({ art: 'ungleichung', ungl, ...extra });
  const zw = (z) => wahl(z);
  const tabelle = (l, xs, f) => ({ kopf: ['x', ...xs.map(zt2)], zeilen: [[l, ...xs.map((x) => zt2(f(x)))]] });
  const hF = H('F', 'Eine Ungleichung hat viele Lösungen. An der Zahlengeraden sind alle Lösungen markiert.', ['x < 4 heißt: alle Zahlen links von 4. Die 4 gehört nicht dazu.', 'x > 10 heißt: alle Zahlen rechts von 10. Die 10 gehört nicht dazu.'], 'Schau ins Bild: Liegt die Markierung links oder rechts von der Zahl? Ist der Punkt leer oder voll?');
  const hFt = H('F', 'Suche die Zahl, bei der beide Seiten gleich sind. Das ist die Grenze.', ['x + 2 < 7: Bei x = 5 sind beide Seiten gleich. Kleinere Zahlen passen, also x < 5.', '2x < 10: Bei x = 5 sind beide Seiten gleich. Kleinere Zahlen passen, also x < 5.'], 'Schau in die Tabelle: Bei welcher Zahl steht genau die rechte Seite? Prüfe dann eine kleinere Zahl.');
  S(U1, 'F', [
    () => { const g = zz(5, 12), [r, v] = wahl([['links', false], ['rechts', false]]), z = r === 'links' ? '<' : '>';
      return auswahl(Z('Die Zahlengerade zeigt alle Lösungen.', 'Wähle die passende Ungleichung.'), [opt(`x ${z} ${g}`, true), opt(`x ${SP[z]} ${g}`, false, 'ungl-zeichen-verwechselt'), opt(`x ${z === '<' ? '≤' : '≥'} ${g}`, false, 'ungl-grenze-verwechselt')], hF, { bild: UB(g, r, v), nachweis: [{ art: 'bildwahl' }] }); },
    () => { const g = zz(5, 12), r = wahl(['links', 'rechts']), v = wahl([true, false]);
      return auswahl(Z('Die Zahlengerade zeigt alle Lösungen.', 'Kreuze alle Lösungen an.'), [g - 3, g - 1, g, g + 1, g + 4].map((n) => opt(String(n), r === 'links' ? (v ? n <= g : n < g) : (v ? n >= g : n > g), n === g && !v ? 'ungl-grenze-verwechselt' : undefined)).map((o) => (o.richtig ? { text: o.text, richtig: true } : o)), H('F', 'Markiert sind alle Lösungen. Ein voller Punkt heißt: Die Zahl gehört dazu. Ein leerer Kreis heißt: Sie gehört nicht dazu.', ['x ≤ 4: Der Punkt bei 4 ist voll. Die 4 ist eine Lösung.', 'x < 10: Der Kreis bei 10 ist leer. Die 10 ist keine Lösung.'], 'Schau ins Bild: Prüfe jede Zahl einzeln. Liegt sie im markierten Bereich?'), { mehrfach: true, bild: UB(g, r, v), nachweis: [{ art: 'bildzahlen' }] }); },
    () => { const a = zz(2, 9), g = zz(3, 9), c = g + a, ungl = `x + ${a} < ${c}`;
      return luecken(Z(ungl, 'Lies die Grenze aus der Tabelle ab.', 'Lösung: x < {{a}}'), { a: lk(g, [[c, 'gl-seitenwert-statt-x'], [c + a, 'gl-gegenoperation']]) }, hFt, { daten: tabelle(`x + ${a}`, [g - 2, g - 1, g, g + 1, g + 2], (x) => x + a), nachweis: [U(ungl, { luecke: 'a' })] }); },
    () => { const a = zz(2, 5), g = zz(2, 6), c = a * g, z = zw(['<', '>']);
      return ung([`${a}x ${z} ${c}`, 'Löse die Ungleichung mit der Tabelle.'], `${a}x`, z, String(c), g, false, [[c - a, 'gl-teilen-statt'], [c, 'gl-seitenwert-statt-x']].filter(([w]) => w !== g), hFt, { zeichenwahl: ['<', '>'], daten: tabelle(`${a}x`, [g - 2, g - 1, g, g + 1, g + 2], (x) => a * x) }); },
    () => { const g = zz(5, 12), [satz, r] = wahl([[`Eine Brücke trägt x Tonnen.\nDas sind weniger als ${g} Tonnen.`, 'links'], [`Ein Paket wiegt x Kilogramm.\nEs ist leichter als ${g} Kilogramm.`, 'links'], [`Ein Fahrgast ist x Jahre alt.\nEr ist älter als ${g} Jahre.`, 'rechts'], [`Ein Turm ist x Meter hoch.\nEr ist höher als ${g} Meter.`, 'rechts']]), z = r === 'links' ? '<' : '>';
      return auswahl(Z(satz, 'Wähle die passende Ungleichung.'), [opt(`x ${z} ${g}`, true), opt(`x ${SP[z]} ${g}`, false, 'ungl-zeichen-verwechselt'), opt(`x ${z === '<' ? '≤' : '≥'} ${g}`, false, 'ungl-grenze-verwechselt')], H('F', 'Das Zeichen < heißt „kleiner als“. Das Zeichen > heißt „größer als“. Die offene Seite zeigt zur größeren Zahl.', ['„Weniger als 8“ heißt x < 8.', '„Mehr als 10“ heißt x > 10.'], 'Schau ins Bild: Die Markierung zeigt alle Zahlen, die passen.'), { bild: UB(g, r, false), nachweis: [{ art: 'bildwahl' }] }); },
    () => { const g = zz(5, 12), r = wahl(['links', 'rechts']), v = wahl([true, false]);
      return auswahl(Z(`Schau auf den Punkt bei ${g}.`, 'Wähle die passende Aussage.'), [opt(`Die Zahl ${g} ist eine Lösung.`, v, v ? undefined : 'ungl-grenze-verwechselt'), opt(`Die Zahl ${g} ist keine Lösung.`, !v, v ? 'ungl-grenze-verwechselt' : undefined), opt(`Nur die Zahl ${g} ist eine Lösung.`, false)], H('F', 'Ein voller Punkt heißt: Die Zahl gehört dazu. Ein leerer Kreis heißt: Sie gehört nicht dazu.', ['x ≤ 4: Der Punkt bei 4 ist voll. Die 4 ist eine Lösung.', 'x < 10: Der Kreis bei 10 ist leer. Die 10 ist keine Lösung.'], 'Schau ins Bild: Ist der Punkt ausgefüllt oder leer?'), { bild: UB(g, r, v), nachweis: [FREI(v ? 'voller Punkt: Grenze gehört dazu' : 'leerer Kreis: Grenze gehört nicht dazu')] }); },
  ]);
  const hG = H('G', 'Eine Ungleichung löst du wie eine Gleichung: Rechne auf beiden Seiten dasselbe. Das Zeichen bleibt dabei stehen.', ['2x + 3 < 11 | − 3, dann 2x < 8 | : 2, also x < 4.', 'x − 5 ≥ 10 | + 5, also x ≥ 15.'], 'Bringe erst die Zahl ohne x auf die andere Seite. Teile dann durch die Zahl vor x.');
  S(U1, 'G', [
    () => { const a = zz(2, 12), g = zz(-6, 9), c = g + a, z = zw(ALLE), l = `x + ${a}`;
      return ung([`${l} ${z} ${zt2(c)}`, 'Löse die Ungleichung.'], l, z, zt2(c), g, false, [[c + a, 'gl-gegenoperation'], [c, 'gl-seitenwert-statt-x']].filter(([w]) => w !== g), hG, { daten: tabelle(l, [g - 2, g - 1, g, g + 1, g + 2], (x) => x + a) }); },
    () => { const a = zz(2, 6), g = zz(2, 9), c = a * g, z = zw(['≤', '≥']), l = `${a}x`;
      return ung([`${l} ${z} ${c}`, 'Löse die Ungleichung.'], l, z, String(c), g, false, [[c - a, 'gl-teilen-statt'], [c * a, 'gl-gegenoperation']], hG, { daten: tabelle(l, [g - 2, g - 1, g, g + 1, g + 2], (x) => a * x) }); },
    () => { const a = zz(2, 5), b = zz(1, 9), g = zz(-4, 8), c = a * g + b, z = zw(['<', '>']), ungl = `${a}x + ${b} ${z} ${zt2(c)}`;
      return auswahl(Z(ungl, 'Löse die Ungleichung.', 'Wähle die Lösung.'), [opt(`x ${z} ${zt2(g)}`, true), opt(`x ${SP[z]} ${zt2(g)}`, false, 'ungl-zeichen-verwechselt'), opt(`x ${z === '<' ? '≤' : '≥'} ${zt2(g)}`, false, 'ungl-grenze-verwechselt')], hG, { nachweis: [U(ungl)] }); },
    () => { const g = zz(-8, -1), r = wahl(['links', 'rechts']), v = wahl([true, false]), z = r === 'links' ? (v ? '≤' : '<') : (v ? '≥' : '>'), anders = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' }[z];
      return auswahl(Z('Die Zahlengerade zeigt alle Lösungen.', 'Wähle die passende Ungleichung.'), [opt(`x ${z} ${zt2(g)}`, true), opt(`x ${SP[z]} ${zt2(g)}`, false, 'ungl-zeichen-verwechselt'), opt(`x ${anders} ${zt2(g)}`, false, 'ungl-grenze-verwechselt')], H('G', 'Links von der Grenze stehen die kleineren Zahlen. Ein voller Punkt gehört dazu, ein leerer Kreis nicht.', ['Markierung links von −2 mit vollem Punkt: x ≤ −2.', 'Markierung rechts von −5 mit leerem Kreis: x > −5.'], 'Entscheide erst die Richtung: kleiner oder größer. Schau dann auf den Punkt.'), { bild: UB(g, r, v), nachweis: [{ art: 'bildwahl' }] }); },
    () => { const a = zz(3, 9), b = zz(2, 6) * 5, g = zz(3, 9), d = a * g + b, k = kind(), l = `${a}x + ${b}`;
      return ung([`${k} hat ${b} €.`, `${Er(k)} spart jede Woche ${a} €.`, `${Er(k)} braucht mindestens ${d} €.`, `Für die Zahl x der Wochen gilt: ${l} ≥ ${d}`, 'Löse die Ungleichung.'], l, '≥', String(d), g, false, [[d - b, 'sach-schritt-vergessen']], H('G', '„Mindestens“ heißt: so viel oder mehr. Dazu gehört das Zeichen ≥.', ['3x + 10 ≥ 25 | − 10, dann 3x ≥ 15 | : 3, also x ≥ 5.', '4x + 20 ≥ 60 | − 20, dann 4x ≥ 40 | : 4, also x ≥ 10.'], 'Ziehe erst das Startgeld ab. Teile dann durch den Betrag pro Woche.'), { bild: UB(g, 'rechts', true) }); },
    () => { const a = zz(2, 4), b = zz(1, 6), g = zz(-2, 5), c = a * g + b, ungl = `${a}x + ${b} ≤ ${zt2(c)}`;
      return auswahl(Z(ungl, 'Kreuze alle passenden Zahlen an.'), [g - 3, g - 1, g, g + 1, g + 2].map((n) => opt(zt2(n), n <= g, n > g ? 'ungl-zeichen-verwechselt' : undefined)), H('G', 'Setze die Zahl für x ein und rechne die linke Seite aus. Bei ≤ darf sie auch genau so groß wie die rechte Seite sein.', ['2x + 1 ≤ 7 mit x = 3: 2 · 3 + 1 = 7. Das passt.', '2x + 1 ≤ 7 mit x = 4: 2 · 4 + 1 = 9. Das passt nicht.'], 'Löse erst die Ungleichung. Prüfe dann jede Zahl.'), { mehrfach: true, nachweis: [{ art: 'ungleichungzahlen', ungl }] }); },
  ]);
  const hM = H('M', 'Multiplizierst du eine Ungleichung mit einer negativen Zahl oder teilst durch sie, musst du das Zeichen umdrehen.', null, 'Forme um wie bei einer Gleichung. Prüfe bei jedem Malnehmen und Teilen: Ist die Zahl negativ? Dann dreht sich das Zeichen.');
  S(U1, 'M', [
    () => { const a = zz(2, 6), g = zz(-6, 6), z = zw(ALLE), c = -a * g, l = `−${a}x`;
      if (g === 0) return null;
      return ung([`${l} ${z} ${zt2(c)}`, 'Löse die Ungleichung.'], l, z, zt2(c), g, true, [[-g, 'vorzeichen-vergessen']], hM); },
    () => { const a = zz(2, 12), b = zz(2, 5), g = zz(-5, 6), z = zw(ALLE), c = a - b * g, l = `${a} − ${b}x`;
      return ung([`${l} ${z} ${zt2(c)}`, 'Löse die Ungleichung.'], l, z, zt2(c), g, true, [[-g, 'vorzeichen-vergessen'], [qt(c + a, b), 'gl-gegenoperation']].filter(([w]) => String(w) !== String(g) && w !== zt2(g)), hM); },
    () => { const a = zz(2, 5), b = zz(1, 5), c = zz(1, 6), g = zz(-4, 6), z = zw(ALLE), dreht = c > a, d = (a - c) * g - a * b, l = `${a} · (x − ${b})`, r = t(c, 'x', d, '');
      if (a === c) return null;
      return ung([`${l} ${z} ${r}`, 'Löse die Ungleichung.'], l, z, r, g, dreht, [[-g, 'vorzeichen-vergessen'], [qt(d + b, a - c), 'verteilung-halb']].filter(([w]) => w !== zt2(g) && String(w) !== String(g)), hM); },
    () => { const a = zz(2, 4), h = zz(1, 4) + 0.5, b = zz(1, 4) + 0.5, c = b + a * h, ungl = `−${a}x + ${dzt(b)} ≤ ${dzt(c)}`;
      return auswahl(`Löse die Ungleichung ${ungl} und wähle die Lösung.`, [opt(`x ≥ −${dzt(h)}`, true), opt(`x ≤ −${dzt(h)}`, false, 'ungl-nicht-gedreht'), opt(`x ≥ ${dzt(h)}`, false, 'vorzeichen-vergessen'), opt(`x > −${dzt(h)}`, false, 'ungl-grenze-verwechselt')], hM, { nachweis: [U(ungl)] }); },
    () => { const m = zz(4, 9) * 5, p = wahl([60, 70, 80]), g = zz(8, 20), max = m * g + p, l = `${m}x + ${p}`;
      return ung([`Ein Aufzug trägt höchstens ${max} kg. Eine Person mit ${p} kg lädt x Kisten mit je ${m} kg ein. Es gilt: ${l} ≤ ${max}`, 'Löse die Ungleichung.'], l, '≤', String(max), g, false, [[qt(max, m), 'sach-schritt-vergessen'], [qt(max + p, m), 'gl-gegenoperation']].filter(([w]) => w !== String(g)), H('M', '„Höchstens“ heißt: so viel oder weniger. Die Grenze selbst ist erlaubt.', null, 'Ziehe erst das Gewicht der Person ab. Teile dann durch das Gewicht einer Kiste.')); },
    () => { const a = zz(2, 6), g = zz(2, 6), c = a * g, k = kind();
      return auswahl(`${k} löst −${a}x > ${c} und erhält x > −${g}. Beurteile die Lösung.`, [opt(`Stimmt nicht. Beim Teilen durch −${a} dreht sich das Zeichen um: x < −${g}.`, true), opt('Stimmt.', false, 'ungl-nicht-gedreht'), opt(`Stimmt nicht. Richtig ist x > ${g}.`, false, 'vorzeichen-vergessen'), opt(`Stimmt nicht. Richtig ist x < ${g}.`, false, 'vorzeichen-vergessen')], hM, { nachweis: [FREI(`−${a}x > ${c} hat die Lösung x < −${g}`)] }); },
  ]);
  const hE = H('E', 'Behalte bei jeder Umformung das Zeichen im Blick: Es dreht sich genau dann um, wenn du mit einer negativen Zahl multiplizierst oder durch sie teilst.');
  S(U1, 'E', [
    () => { const a = zz(1, 6), g = 2 * zz(-4, 5), b = a - g / 2, z = zw(ALLE), l = `−1⁄2x + ${a}`;
      if (g === 0) return null;
      return ung([`${l} ${z} ${zt2(b)}`, 'Löse die Ungleichung.'], l, z, zt2(b), g, true, [[-g, 'vorzeichen-vergessen'], [g / 2, 'gl-gegenoperation'], [qt(g, 4), 'gl-gegenoperation']].filter(([w]) => String(w) !== String(g) && w !== zt2(g)), hE); },
    () => { const a = zz(1, 5), z0 = zz(-9, 9), d = z0 + a * a, z = zw(ALLE), l = `(x + ${a})²`, r = t(1, 'x²', d, '');
      if (z0 === 0 || d === 0) return null;
      return ung([`${l} ${z} ${r}`, 'Löse die Ungleichung.'], l, z, r, qt(z0, 2 * a), false, [[qt(d, 2 * a), MG], [qt(z0, a), 'binom-mittelglied-halb']].filter(([w]) => w !== qt(z0, 2 * a)), hE); },
    () => { const a = zz(2, 4), c = a + zz(1, 3), b = zz(1, 4), e = zz(1, 4), z = zw(ALLE), zae = a * b + c * e, n = a - c, l = `${a} · (x − ${b})`, r = `${c} · (x + ${e})`;
      return ung([`${l} ${z} ${r}`, 'Löse die Ungleichung.'], l, z, r, qt(zae, n), true, [[qt(-zae, n), 'vorzeichen-vergessen'], [qt(c * e - a * b, n), 'minus-mal-minus']].filter(([w]) => w !== qt(zae, n)), hE); },
    () => { const a = zz(2, 4), b = zz(1, 6), g = zz(-3, 2), c = b - a * g, ungl = `−${a}x + ${b} > ${zt2(c)}`;
      return auswahl(`Kreuze alle Zahlen an, die die Ungleichung ${ungl} erfüllen.`, [[g - 2, 1], [2 * g - 1, 2], [g, 1], [2 * g + 1, 2], [g + 3, 1]].map(([zl, n]) => opt(qt(zl, n), zl / n < g, zl / n === g ? 'ungl-grenze-verwechselt' : zl / n > g ? 'ungl-nicht-gedreht' : undefined)), hE, { mehrfach: true, nachweis: [{ art: 'ungleichungzahlen', ungl }] }); },
    () => { const gr = wahl([8, 10, 12, 15]), p = wahl([[20, 30], [10, 30], [20, 40], [10, 20]]), g = (gr * 100) / (p[1] - p[0]), l = `${gr} + 0,${p[0] / 10}x`, r = `0,${p[1] / 10}x`;
      if (!ganz(g)) return null;
      return ung([`Tarif A kostet ${gr} € Grundgebühr und 0,${p[0]} € je Minute. Tarif B kostet 0,${p[1]} € je Minute ohne Grundgebühr. Tarif A ist günstiger, wenn gilt: ${l} < ${r}`, 'Löse die Ungleichung für die Zahl x der Minuten.'], l, '<', r, g, true, [[qt(gr * 100, p[1] + p[0]), 'vorzeichen-vergessen']].filter(([w]) => w !== String(g)), hE); },
    () => auswahl('Wähle die Begründung dafür, dass sich das Zeichen beim Multiplizieren mit einer negativen Zahl umdreht.', [opt('Es gilt 2 < 5, aber −2 > −5. Beim Multiplizieren mit −1 wird jede Zahl am Nullpunkt gespiegelt, und die Reihenfolge kehrt sich um.', true), opt('Minus mal Minus ergibt Plus, deshalb wird aus < das Zeichen >.', false, 'minus-mal-minus'), opt('Das Zeichen dreht sich bei jeder Umformung um, bei der eine negative Zahl vorkommt, also auch beim Subtrahieren.', false, 'ungl-nicht-gedreht'), opt('Das ist eine Festlegung ohne Grund, ähnlich wie Punkt vor Strich.', false)], hE, { nachweis: [FREI('Spiegelung am Nullpunkt kehrt die Ordnung um')] }),
  ]);
}
