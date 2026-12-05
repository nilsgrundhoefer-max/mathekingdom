// Klasse 10, Kapitel 5 (ADR 0090): 5.7 Prüfungsaufgaben (P1).
// F und G: kurze Aufgaben mit Bild in einem Schritt (Kreuzungen, höchster Punkt, Torbogen, Dreieck aus Nullstellen und Scheitel, Frosch).
// M: die ganze Prüfung (ADR 0093): lange Aufgaben mit Teilen a), b), c) wie in A2 und im Wahlteil B (Scheitel, Schnittpunkte, Abstand,
// b und c aus zwei Punkten, Flächeninhalt, „Halbiert die Gerade das Dreieck?“), dazu Sachaufgaben (Frosch, Golden Gate Bridge).
// E: schwerer als die Prüfung: ohne Zwischenfragen (nur das Endergebnis), rückwärts und mit Parametern (Steigung, die halbiert;
// q aus dem Flächeninhalt; Berühren; Entfernung aus der Höhe). Abstände rechnen mit Taschenrechner und werden auf eine Stelle nach dem
// Komma gerundet. Heftaufgaben auf M und E.

import { H, T, Z, opt, wahl, zz, n2t, kn, MINUS, P, pt, par, ger, y, gl, nf, pq, bereichFuer, pbild, zahl, luecken, LK, aw, einfach,
  FREI, NULLST, WERT, SCHEITEL, SCHNITT } from './9-5-gemeinsam.mjs';
import { bildVon } from './9-5-muster.mjs';
import { nullstellen9, schnitt } from './9-5-nullstellen.mjs';
import { modell9 } from './9-5-modell.mjs';
import { S, TR, ABSTAND, FLAECHE, abstand, dreieck, runde, klar, EINE } from './10-5-gemeinsam.mjs';

const P1 = '10.5.7-P1';
const VZ = 'koord-vorzeichen', XY = 'fkt-xy-vertauscht', SV = 'sach-schritt-vergessen', AW = 'abstand-ohne-wurzel', SNX = 'par-schnitt-nur-x', MN = 'par-mitte-nullstellen';
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const glied = (x) => `${x < 0 ? MINUS : '+'} ${n2t(Math.abs(x))}`;
const ausNull = (r, s, a = 1) => par(a, (r + s) / 2, r6(-a * ((s - r) / 2) ** 2));
const geradeT = (g) => gl(g);

export function pruefung10Funktionen() {
  const N = nullstellen9(() => {}), M = modell9(() => {});

  // ---------- F und G ----------
  // Dreieck aus den Nullstellen und dem Scheitel (mit Bild).
  const dreieckNS = (n) => () => {
    const k = n === 'F' ? zz(1, 2) : zz(1, 3), r = n === 'F' ? zz(0, 2) : zz(-4, 1), a = n === 'F' ? -1 : wahl([1, -1]), s = r + 2 * k, f = ausNull(r, s, a);
    if (r === 0 || s === 0) return null; // Ein Punktname im Nullpunkt stößt an die Achsenzahlen.
    const ecken = [[r, 0], [s, 0], [f.d, f.e]], A = dreieck(ecken);
    const b = bildVon(f, { punkte: [{ n: 'N₁', x: r, y: 0 }, { n: 'N₂', x: s, y: 0 }, { n: 'S', x: f.d, y: f.e }] });
    if (!b) return null;
    return zahl(T(n, 'Das Bild zeigt eine Parabel.', 'Ihre Nullstellen N₁, N₂ und ihr Scheitelpunkt S bilden ein Dreieck.', n === 'F' ? 'Berechne seinen Flächeninhalt in Kästchen.' : 'Berechne seinen Flächeninhalt in Flächeneinheiten.'), A,
      [[2 * A, 'halbieren-vergessen'], [s - r + Math.abs(f.e), SV]],
      H(n, 'Die Grundseite liegt auf der x-Achse zwischen den Nullstellen. Die Höhe geht vom Scheitel senkrecht bis zur x-Achse. Rechne Grundseite mal Höhe durch 2.', ['Grundseite 4, Höhe 4: 4 · 4 : 2 = 8.', 'Grundseite 2, Höhe 1: 2 · 1 : 2 = 1.'], `Grundseite ${n2t(s - r)}, Höhe ${n2t(Math.abs(f.e))}.`),
      { bild: b, ...(n === 'F' ? {} : { einheit: 'FE' }), nachweis: [NULLST(f, [r, s]), SCHEITEL(f), FLAECHE(ecken, 1)] });
  };
  // Frosch: Sprungweite und größte Höhe (G mit Bild, M mit Dezimalzahlen).
  const frosch = (n) => () => {
    const s = n === 'G' ? wahl([2, 4, 6]) : wahl([4, 6, 8, 10]), a = n === 'G' ? -1 : wahl([-0.25, -0.2, -0.5, -0.1]), f = ausNull(0, s, a), h = f.e;
    if (!Number.isInteger(r6(h * 10))) return null;
    const b = n === 'G' ? bildVon(f) : undefined;
    if (n === 'G' && !b) return null;
    return luecken(Z(T(n, 'Ein Frosch springt im Nullpunkt ab.', `Seine Bahn hat die Gleichung y = ${nf(f)}.`, 'x ist die Weite und y die Höhe in Dezimetern.', 'Bestimme die Sprungweite und die größte Höhe.'), 'Sprungweite: {{w}} dm', 'größte Höhe: {{h}} dm'),
      { w: LK(s, [[s / 2, MN], [h, XY]]), h: LK(h, [[s / 2, XY], [s, SV]]) },
      H(n, 'Die Sprungweite ist die zweite Nullstelle. Die größte Höhe hat der Scheitel, er liegt in der Mitte zwischen den Nullstellen.', ['Bei y = −x² + 4x: Nullstellen 0 und 4, Mitte 2, Höhe −4 + 8 = 4.'], `Die Nullstellen sind 0 und ${n2t(s)}. Die Mitte ist ${n2t(s / 2)}.`),
      { ...(b ? { bild: b } : {}), nachweis: [NULLST(f, [0, s]), WERT(f, s, 0, { luecke: 'w' }, 'x'), SCHEITEL(f, undefined, 'h')] });
  };

  S(P1, 'F', [N.kreuzungAblesen('F', 'gerade'), M.springD1('F'), M.bogenGl('F'), dreieckNS('F'), M.hoechsteHoehe('F'), N.markiereKreuzungen('F', 'gerade')]);
  S(P1, 'G', [N.kreuzungAblesen('G', 'gerade'), M.wannHoehe('G'), dreieckNS('G'), M.durchfahrt('G'), frosch('G'), M.bogenGl('G')]);

  // ---------- M und E: lange Aufgaben ----------
  // Parabel und Gerade mit zwei ganzzahligen Schnittpunkten.
  const paar = (n) => {
    for (let i = 0; i < 400; i++) {
      const f = par(1, zz(-3, 3), zz(-5, 1)), g = ger(wahl([-2, -1, 1, 2, 3]), zz(-3, 5)), pk = schnitt(f, g);
      if (!pk || pk.length !== 2 || !pk.every(([u, v]) => Number.isInteger(u) && Number.isInteger(v))) continue;
      const [[x1, y1], [x2, y2]] = [...pk].sort((u, v) => u[0] - v[0]);
      if (n === 'M' && !klar(abstand([x1, y1], [x2, y2]), 1)) continue;
      if (Math.abs(f.d - x1) < 1e-9 || Math.abs(f.d - x2) < 1e-9) continue;
      return { f, g, P: [x1, y1], Q: [x2, y2] };
    }
    return null;
  };
  // M: a) Scheitel, b) Schnittpunkte, c) Abstand (Taschenrechner).
  const langM = (n) => () => {
    const z = paar('M');
    if (!z) return null;
    const { f, g, P: [x1, y1], Q: [x2, y2] } = z, d = runde(abstand([x1, y1], [x2, y2]), 1), qd = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    return TR(luecken(Z(T(n, `Die Parabel p hat die Gleichung y = ${nf(f)}. Die Gerade g hat die Gleichung ${geradeT(g)}.`),
      'a) Bestimme den Scheitelpunkt von p: S({{sx}}|{{sy}})', 'b) Berechne die Schnittpunkte P und Q von p und g (P hat den kleineren x-Wert): P({{px}}|{{py}}) und Q({{qx}}|{{qy}})', `c) Berechne den Abstand von P und Q. ${EINE} {{d}} LE`),
      { sx: LK(f.d, [[-f.d, VZ]]), sy: LK(f.e, [[-f.e, VZ]]), px: LK(x1, [[-x1, VZ]]), py: LK(y1, [[x1, SNX]]), qx: LK(x2, [[-x2, VZ]]), qy: LK(y2, [[x2, SNX]]), d: LK(d, [[qd, AW]]) },
      H(n, 'Quadratische Ergänzung für den Scheitel. Für die Schnittpunkte setzt du gleich. Für den Abstand nimmst du den Satz des Pythagoras.', null, `P${pt(x1, y1)}, Q${pt(x2, y2)}: d = √(${n2t(x2 - x1)}² + ${kn(y2 - y1)}²).`),
      { nachweis: [SCHEITEL(f, 'sx', 'sy'), { ...SCHNITT(f, g, [[x1, y1], [x2, y2]]), luecken: [['px', 'py'], ['qx', 'qy']] }, { ...ABSTAND([x1, y1], [x2, y2], 1), luecke: 'd' }] }));
  };
  // E: a) b und c aus zwei Punkten, b) Schnittpunkte mit g, c) Flächeninhalt des Dreiecks PQS.
  const langE = (n) => () => {
    const z = paar('E');
    if (!z) return null;
    const { f, g, P: [x1, y1], Q: [x2, y2] } = z, [b, c] = pq(f), ax = wahl([-2, -1, 1, 2]), A = dreieck([[x1, y1], [x2, y2], [f.d, f.e]]);
    const u = f.d + ax, w = y(f, u);
    if (b === 0 || u === 0 || A === 0) return null;
    return luecken(Z(T(n, `Die Parabel p hat die Gleichung y = x² + bx + c. Sie geht durch ${P('A', 0, c)} und ${P('B', u, w)}. Die Gerade g hat die Gleichung ${geradeT(g)}.`, 'Löse die Teilaufgaben a) bis c).'),
      'a) Bestimme b und c: b = {{b}} und c = {{c}}', 'b) Berechne die Schnittpunkte P und Q von p und g (P hat den kleineren x-Wert): P({{px}}|{{py}}) und Q({{qx}}|{{qy}})', 'c) Berechne den Flächeninhalt des Dreiecks PQS mit dem Scheitelpunkt S von p: {{A}} FE'),
      { b: LK(b, [[-b, VZ]]), c: LK(c, [[w, SV]]), px: LK(x1, [[-x1, VZ]]), py: LK(y1, [[x1, SNX]]), qx: LK(x2, [[-x2, VZ]]), qy: LK(y2, [[x2, SNX]]), A: LK(A, [[2 * A, 'halbieren-vergessen']]) },
      H(n, 'Ergänze das Dreieck zu einem Rechteck mit Seiten parallel zu den Achsen und ziehe die drei Randdreiecke ab.', null, `Aus ${P('A', 0, c)} folgt c = ${n2t(c)}. Setze dann B ein und löse nach b auf.`),
      { nachweis: [{ art: 'pq', f: nf(f), was: 'p', luecke: 'b' }, { art: 'pq', f: nf(f), was: 'q', luecke: 'c' }, WERT(f, u, w, null), { ...SCHNITT(f, g, [[x1, y1], [x2, y2]]), luecken: [['px', 'py'], ['qx', 'qy']] }, SCHEITEL(f), { ...FLAECHE([[x1, y1], [x2, y2], [f.d, f.e]], 1), luecke: 'A' }] });
  };
  // Heftaufgabe: Nullstellen, Scheitel und Dreiecksfläche.
  const heftP1 = (n, bc = n === 'E') => () => {
    const k = zz(1, 3), r = zz(-5, 1), s = r + 2 * k, f = ausNull(r, s), [b, c] = pq(f), A = dreieck([[r, 0], [s, 0], [f.d, f.e]]), u = wahl([-1, 1, 2]), w = y(f, u);
    if (b === 0 || c === 0 || u === 0) return null;
    const start = !bc ? `Im Heft: Die Parabel p hat die Gleichung y = ${nf(f)}.` : `Im Heft: Die Parabel p mit y = x² + bx + c geht durch ${P('A', 0, c)} und ${P('B', u, w)}. Bestimme zuerst b und c.`;
    return luecken(Z(start, 'Berechne die Nullstellen N₁ und N₂ und den Scheitelpunkt S. Zeichne p in ein Koordinatensystem.', 'Berechne den Flächeninhalt des Dreiecks N₁N₂S.', 'Kontrollwert: {{A}} FE'),
      { A: LK(A, [[2 * A, 'halbieren-vergessen']]) }, H(n, 'Die Grundseite liegt zwischen den Nullstellen, die Höhe ist der Abstand des Scheitels von der x-Achse.', null, `Nullstellen ${n2t(r)} und ${n2t(s)}, Scheitel ${P('S', f.d, f.e)}.`),
      { nachweis: [NULLST(f, [r, s]), SCHEITEL(f), { ...FLAECHE([[r, 0], [s, 0], [f.d, f.e]], 1), luecke: 'A' }, ...(bc ? [WERT(f, u, w, null)] : [])] });
  };
  // Brückenbogen y = ax² + e: Spannweite am Boden mit Taschenrechner.
  const bruecke = (n) => () => {
    const a = wahl([-0.02, -0.025, -0.04, -0.05]), e = wahl([18, 24, 30, 35, 40]), x0 = Math.sqrt(e / -a), weite = runde(2 * x0, 1);
    if (!klar(2 * x0, 1) || Number.isInteger(r6(x0))) return null;
    return TR(zahl(T(n, `Ein Brückenbogen hat die Form einer Parabel mit der Gleichung y = ${n2t(a)}x² + ${e}.`, 'Die x-Achse ist die Straße, 1 LE entspricht 1 m.', `Berechne die Spannweite des Bogens auf der Straße. ${EINE}`), weite,
      [[runde(x0, 1), SV], [runde((2 * e) / -a, 1), AW]],
      H(n, 'Setze y = 0 und löse nach x² auf. Die Spannweite ist der Abstand der beiden Nullstellen.', null, `x² = ${e} : ${n2t(-a)} = ${n2t(r6(e / -a))}, also x = ±${n2t(runde(x0, 2))}.`),
      { einheit: 'm', nachweis: [ABSTAND([-x0, 0], [x0, 0], 1), FREI(`${n2t(a)}x² + ${e} = 0 hat die Lösungen x = ±√(${e} : ${n2t(-a)}).`)] }));
  };
  // E: Halbiert die Gerade h das Dreieck N₁N₂S?
  const halbiert = (n) => () => {
    const r = zz(-5, -1), s = r + 6, f = ausNull(r, s), ja = wahl([true, false]), m = ja ? -1 : -2, h = ger(m, -m * r);
    const zeilen = ja
      ? [opt(`Ja. h geht durch N₁ und durch die Mitte ${pt(r + 4.5, -4.5)} der Seite N₂S.`, true), opt('Nein. Nur die Symmetrieachse halbiert das Dreieck.', false, MN), opt('Nein. h geht nicht durch den Scheitelpunkt.', false, SV)]
      : [opt(`Nein. h trifft die Seite N₂S nicht in ihrer Mitte ${pt(r + 4.5, -4.5)}.`, true), opt('Ja. h geht durch die Ecke N₁.', false, SV), opt('Ja. Jede Gerade durch eine Ecke halbiert das Dreieck.', false, SV)];
    return aw(T(n, `Die Parabel p mit y = ${nf(f)} hat die Nullstellen N₁(${n2t(r)}|0) und N₂(${n2t(s)}|0) und den Scheitelpunkt ${P('S', f.d, f.e)}.`, `Die Gerade h hat die Gleichung ${geradeT(h)}.`, 'Untersuche, ob h das Dreieck N₁N₂S in zwei gleich große Teile zerlegt.'), zeilen,
      H(n, 'Eine Gerade durch eine Ecke halbiert ein Dreieck genau dann, wenn sie die Gegenseite in ihrer Mitte trifft. Berechne die Mitte von N₂S.', null, 'Die Mitte einer Strecke hat als x-Wert den Mittelwert der beiden x-Werte und als y-Wert den Mittelwert der beiden y-Werte. Setze ihren x-Wert in h ein.'),
      { nachweis: [NULLST(f, [r, s]), SCHEITEL(f), FREI(`Die Mitte von N₂S ist ${pt(r + 4.5, -4.5)}. ${ja ? 'Sie liegt' : 'Sie liegt nicht'} auf h, denn ${n2t(m)} · ${kn(r + 4.5)} ${glied(-m * r)} = ${n2t(y(h, r + 4.5))}.`)] });
  };

  // ---------- E: schwerer als die Prüfung ----------
  // Dreieck PQS ohne Zwischenfragen: b und c, Schnittpunkte und Scheitel muss das Kind selbst finden.
  const dreieckOhne = (n) => () => {
    const z = paar('E');
    if (!z) return null;
    const { f, g, P: [x1, y1], Q: [x2, y2] } = z, [b, c] = pq(f), u = f.d + wahl([-2, -1, 1, 2]), w = y(f, u), A = dreieck([[x1, y1], [x2, y2], [f.d, f.e]]);
    if (b === 0 || u === 0 || A === 0) return null;
    return zahl(T(n, `Die Parabel p hat die Gleichung y = x² + bx + c. Sie geht durch ${P('A', 0, c)} und ${P('B', u, w)}. Die Gerade g hat die Gleichung ${geradeT(g)}.`, 'Die Schnittpunkte von p und g und der Scheitelpunkt S von p bilden ein Dreieck.', 'Berechne seinen Flächeninhalt.'), A,
      [[2 * A, 'halbieren-vergessen'], [Math.abs((x2 - x1) * (y2 - y1)), SV]].filter(([x]) => x !== A),
      H(n, 'Bestimme zuerst b und c, dann die Schnittpunkte und den Scheitel. Für den Flächeninhalt ergänzt du das Dreieck zu einem Rechteck und ziehst die Randdreiecke ab.'),
      { einheit: 'FE', nachweis: [WERT(f, 0, c, null), WERT(f, u, w, null), SCHNITT(f, g, [[x1, y1], [x2, y2]]), SCHEITEL(f), FLAECHE([[x1, y1], [x2, y2], [f.d, f.e]], 1)] });
  };
  // Abstand der Schnittpunkte ohne Zwischenfragen.
  const abstandOhne = (n) => () => {
    const z = paar('M');
    if (!z) return null;
    const { f, g, P: [x1, y1], Q: [x2, y2] } = z, d = runde(abstand([x1, y1], [x2, y2]), 1), qd = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    return TR(zahl(T(n, `Die Parabel p hat die Gleichung y = ${nf(f)}. Die Gerade g hat die Gleichung ${geradeT(g)}.`, `Berechne den Abstand der beiden Schnittpunkte von p und g. ${EINE}`), d,
      [[qd, AW], [runde(Math.abs(x2 - x1), 1), SNX]].filter(([x]) => x !== d),
      H(n, 'Setze gleich und löse die quadratische Gleichung. Rechne zu jedem x-Wert den y-Wert aus. Den Abstand liefert der Satz des Pythagoras.'),
      { einheit: 'LE', nachweis: [SCHNITT(f, g, [[x1, y1], [x2, y2]]), ABSTAND([x1, y1], [x2, y2], 1)] }));
  };
  // Rückwärts: Welche Steigung muss die Gerade durch N₁ haben, damit sie das Dreieck N₁N₂S halbiert?
  const halbiertM = (n) => () => {
    const k = wahl([3, 6]), r = zz(-7, -1) - (k === 6 ? 3 : 0), s = r + 2 * k, f = ausNull(r, s), mx = r + 1.5 * k, my = -(k * k) / 2, m = -k / 3, h = ger(m, -m * r);
    if (s === 0 || r === 0) return null;
    return zahl(T(n, `Die Parabel p mit y = ${nf(f)} hat die Nullstellen N₁(${n2t(r)}|0) und N₂(${n2t(s)}|0) und den Scheitelpunkt ${P('S', f.d, f.e)}.`, 'Eine Gerade h geht durch N₁ und zerlegt das Dreieck N₁N₂S in zwei gleich große Teile.', 'Bestimme die Steigung von h.'), m,
      [[f.e / (f.d - r), SV], [-m, VZ], [my, XY]].filter(([x]) => Math.abs(x - m) > 1e-9),
      H(n, 'Eine Gerade durch eine Ecke halbiert das Dreieck, wenn sie die Gegenseite in ihrer Mitte trifft.'),
      { nachweis: [NULLST(f, [r, s]), SCHEITEL(f), WERT(h, mx, my, null), WERT(h, r, 0, null), FREI(`Die Mitte von N₂S ist ${pt(mx, my)}. Die Gerade durch N₁ und diese Mitte hat die Steigung ${n2t(my)} : ${n2t(mx - r)} = ${n2t(m)}.`)] });
  };
  // Heftaufgabe rückwärts: q aus dem Flächeninhalt des Dreiecks aus Nullstellen und Scheitel.
  const heftQ = (n) => () => {
    const k = wahl([2, 3, 4]), d = wahl([-3, -2, -1, 1, 2, 3]), f = ausNull(d - k, d + k), [p, q] = pq(f), A = k ** 3;
    return luecken(Z(`Im Heft: Die Parabel p hat die Gleichung y = x² ${glied(p)}x + q.`, `Ihre Nullstellen und ihr Scheitelpunkt bilden ein Dreieck mit dem Flächeninhalt ${A} FE.`, 'Bestimme q. Begründe im Heft, warum der Flächeninhalt k³ ist, wenn die Nullstellen den Abstand 2k haben.', 'Kontrollwert: q = {{q}}'),
      { q: LK(q, [[d * d, SV], [-q, VZ], [d * d - A, 'halbieren-vergessen']].filter(([x]) => x !== q)) },
      H(n, 'Die Nullstellen liegen symmetrisch um den Scheitel. Haben sie den Abstand 2k, liegt der Scheitel k² unter der x-Achse.'),
      { nachweis: [NULLST(f, [d - k, d + k]), SCHEITEL(f), FREI(`Grundseite ${n2t(2 * k)}, Höhe ${n2t(k * k)}: ${n2t(2 * k)} · ${n2t(k * k)} : 2 = ${A}.`), { art: 'pq', f: nf(f), was: 'q', luecke: 'q' }] });
  };
  // Golden Gate Bridge rückwärts: ohne Hinweis auf das Koordinatensystem, gesucht ist die Entfernung zu einer Höhe.
  const goldenRueck = (n) => () => {
    const [t, h] = wahl([[160, 8.75], [320, 35], [480, 78.75]]);
    return TR(zahl(T(n, 'Die Hauptspannweite der Golden Gate Bridge zwischen den beiden Türmen ist etwa 1280 m. Die Tragseile hängen dazwischen wie eine Parabel durch.', 'An den Türmen hängt das Seil etwa 140 m höher als in der Mitte.', `Berechne, wie weit von der Mitte entfernt das Seil ${n2t(h)} m über seinem tiefsten Punkt hängt.`), t,
      [[640 * h / 140, 'pyth-verdoppelt'], [2 * t, SV]], H(n, 'Lege ein Koordinatensystem so, dass der tiefste Punkt im Nullpunkt liegt. Bestimme a mit einem Turm und löse dann nach x auf.'),
      { einheit: 'm', nachweis: [{ art: 'wert', f: '7⁄20480x²', x: '640', y: '140' }, { art: 'wert', f: '7⁄20480x²', x: String(t), y: n2t(h), ziel: 'loesung', was: 'x' }] }));
  };

  S(P1, 'M', [langM('M'), frosch('M'), langE('M'), halbiert('M'), heftP1('M', true), M.goldenGate('M')]);
  S(P1, 'E', [dreieckOhne('E'), halbiertM('E'), heftQ('E'), N.beruehrB('E'), abstandOhne('E'), goldenRueck('E')]);
}
