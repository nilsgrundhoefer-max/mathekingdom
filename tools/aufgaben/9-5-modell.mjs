// Aufgaben zu 9.5.7 „Modellieren“ (D1, D2) nach ADR 0082.
// D1: Zu einer Sachsituation eine Parabelgleichung aufstellen. D2: Mit einer Parabel als Modell Höhen, Weiten und größte Werte bestimmen
// und das Modell beurteilen. Kontexte: Brückenbogen und Tragseil (Golden Gate Bridge), Wurf, Springbrunnen, Katapult, Torbogen, Gehege mit
// größter Fläche, Bremsweg. F und G arbeiten im ersten Feld des Koordinatensystems (linker Fuß im Nullpunkt), ab M darf die Bogenmitte
// auf der y-Achse liegen, E beurteilt Modellgrenzen. Taschenrechner nur auf M und E (Band), gerundet auf eine Stelle nach dem Komma, bei
// mehreren Schritten mit Toleranz 0,1. Auf F heißt es noch nicht „Modell“ (Wortspeicher ab G). Heftaufgaben auf M und E in D1 und D2.

import { S as S9, H, T, Z, opt, wahl, zz, mische, n2t, kn, MINUS, pt, P, par, y, gl, sf, nf, pq, koeff, ausPQ, pbild, NAMEN, zahl, luecken, LK, termGl, lueckenS,
  aw, aussagen, karten, einfach, nullstellenVon, WERT, GL, GLEICH, BILD, FREI, SCHEITEL, PARAM, NULLST, RUNDEN, LIEGT, nurGanz } from './9-5-gemeinsam.mjs';
import { bildVon, rech, lueckenGl, urteil } from './9-5-muster.mjs';

const D1 = '9.5.7-D1', D2 = '9.5.7-D2';
const SF = 'sach-frage-verfehlt', SN = 'sach-negative-loesung', DE = 'par-d-e-vertauscht', VZ = 'koord-vorzeichen', MQ = 'par-minus-quadrat', SV = 'sach-schritt-vergessen', RA = 'runden-abschneiden';
const r1 = (x) => Math.round(x * 10) / 10;
const klar = (x) => Math.abs(((Math.abs(x) * 10) % 1) - 0.5) > 0.06;
const TR = (a) => (a ? { ...a, taschenrechner: true } : a);
const TOL = (a, namen) => { if (!a) return a; if (namen) for (const k of namen) a.luecken[k] = { ...a.luecken[k], toleranz: 0.1 }; else a.toleranz = 0.1; return TR(a); };
const RUNDE = 'Runde auf eine Stelle nach dem Komma.';
const KAST = '1 Kästchen entspricht 1 m.';
// Torbogen im ersten Feld: Füße bei 0 und 2w, höchster Punkt (w|h).
const bogen = (w, h) => par(-h / (w * w), w, h);
const BOGEN_F = [[2, 4], [3, 9]], BOGEN_G = [[2, 4], [3, 9], [4, 8], [2, 8], [4, 4], [3, 4.5]];
// Bogen mit der Mitte auf der y-Achse: Füße bei ±w, höchster Punkt (0|h); a = −h⁄w² ist eine „schöne“ Zahl.
const MITTE = [[4, 4], [4, 8], [6, 9], [4, 12], [10, 5], [6, 18], [10, 20], [5, 10], [8, 16]];

export function modell9(S = S9) {
  // ---------- D1 ----------
  const OBJ = [['Ein Torbogen', 'Tor'], ['Ein Brückenbogen', 'Brücke'], ['Der Bogen eines Kellerfensters', 'Fenster'], ['Ein Tunneleingang', 'Tunnel']];
  const hoechster = (n, art) => () => {
    const [w, h] = wahl(n === 'F' ? BOGEN_F : BOGEN_G), f = bogen(w, h), [name] = wahl(OBJ), b = bildVon(f);
    if (!b) return null;
    if (art === 'scheitel') return lueckenS(T(n, `${name} hat die Form einer Parabel.`, KAST, 'Gib den höchsten Punkt des Bogens an.'), f, [[h, DE], [2 * w, SF]], [[w, DE], [2 * w, SF]],
      H(n, 'Der höchste Punkt ist der Scheitelpunkt. Er liegt genau in der Mitte zwischen den Füßen.', ['Füße bei 0 und 6, Höhe 5: höchster Punkt (3|5).'], `Der höchste Punkt ist ${P('S', w, h)}.`), { bild: b });
    return zahl(T(n, `${name} hat die Form einer Parabel.`, KAST, 'Lies ab, wie breit der Bogen am Boden ist.'), 2 * w, [[w, SF], [h, SF]],
      H(n, 'Suche die beiden Stellen, an denen der Bogen den Boden trifft. Zähle die Kästchen dazwischen.', ['Füße bei 0 und 6: Der Bogen ist 6 m breit.'], `Die Füße liegen bei 0 und ${2 * w}.`), { bild: b, einheit: 'm', nachweis: [NULLST(f, [2 * w, 0])] });
  };
  const bogenGl = (n) => () => {
    const [w, h] = wahl(n === 'F' ? BOGEN_F : BOGEN_G.filter(([u, v]) => Number.isInteger(v) && [1, 2, 0.5].includes(v / (u * u)) && !BOGEN_F.some(([p, q]) => p === u && q === v))), f = bogen(w, h);
    return lueckenGl(T(n, `Ein Torbogen hat die Form einer Parabel.`, `Er ist ${h} m hoch und ${2 * w} m breit.`, 'Der linke Fuß liegt im Nullpunkt.', 'Ergänze die Gleichung des Bogens.'), f, ['d', 'e'], { d: [[2 * w, SF], [h, DE]], e: [[2 * w, DE]] },
      H(n, 'Der höchste Punkt liegt in der Mitte über dem Boden. Seine Koordinaten setzt du für d und e ein.', ['8 m hoch, 6 m breit: Der höchste Punkt ist (3|8).'], `Der höchste Punkt ist ${P('S', w, h)}.`),
      { bild: bildVon(f), nachweis: [SCHEITEL(f), NULLST(f, [2 * w, 0])] });
  };
  const bogenKarten = (n) => () => {
    const [w, h] = wahl(BOGEN_F), f = bogen(w, h), g1 = bogen(h > 4 ? 2 : 3, h > 4 ? 4 : 9), g2 = par(-1, 2 * w, h), r = { x0: -1, x1: 7, y0: -1, y1: 10 };
    return karten(T(n, `Ein Tor ist ${h} m hoch und am Boden ${2 * w} m breit.`, 'Der Bogen hat die Form einer Parabel.', 'Kreuze das passende Bild an.'), [[bildVon(f, { r }), true], [bildVon(g1, { r }), false, SF], [bildVon(g2, { r }), false, SF]],
      H(n, 'Prüfe die Höhe des höchsten Punkts. Prüfe dann die Breite am Boden.', ['Ein Tor 4 m hoch und 4 m breit: höchster Punkt (2|4), Füße bei 0 und 4.']), { nachweis: [{ art: 'karte', f: nf(f) }, SCHEITEL(f)] });
  };
  const wurfTabelle = (n) => () => {
    const f = wahl([par(-1, 3, 9), par(-1, 2, 5), par(-1, 3, 10)]), xs = [0, 1, 2, 3], offen = mische([1, 2, 3]).slice(0, 2).sort();
    const werte = {}, zeile = xs.map((x, i) => { if (!offen.includes(i)) return n2t(y(f, x)); werte[`y${i}`] = LK(y(f, x), [[(x - f.d) ** 2 + f.e, MQ], [y(f, x) - f.e, SV]]); return { luecke: `y${i}` }; });
    return { format: 'tabelle', text: T(n, `Ein Ball fliegt auf der Bahn ${gl(f)}.`, 'x ist die Weite und y die Höhe in Metern.', 'Ergänze die Wertetabelle.'), tabelle: { kopf: ['x', ...xs.map(String)], zeilen: [['y', ...zeile]] },
      luecken: Object.fromEntries(Object.entries(werte).map(([k, [l, tf]]) => [k, { loesung: l, typischeFehler: tf }])), hilfen: H(n, 'Setze jeden x-Wert in die Gleichung ein.', ['Bei y = −(x − 2)² + 6 und x = 1: −(1 − 2)² + 6 = 5.'], `x = ${xs[offen[0]]}: ${rech(f, xs[offen[0]])} = ${n2t(y(f, xs[offen[0]]))}.`),
      bild: bildVon(f), nachweis: xs.map((x, i) => WERT(f, x, y(f, x), offen.includes(i) ? { luecke: `y${i}` } : null)) };
  };
  const urteilScheitel = (n) => () => {
    const [w, h] = wahl(BOGEN_G), f = bogen(w, h);
    if (w === h) return null;
    return urteil(n, `Der Bogen ist ${n2t(h)} m hoch und ${2 * w} m breit. Also ist der höchste Punkt ${P('S', 2 * w, h)}.`, `Das stimmt nicht. Der höchste Punkt liegt in der Mitte bei ${P('S', w, h)}.`,
      [['Das stimmt.', SF], [`Das stimmt nicht. Der höchste Punkt ist ${P('S', h, w)}.`, DE]], H(n, 'Der höchste Punkt liegt genau in der Mitte über dem Boden.', ['Breite 10 m: Die Mitte liegt bei 5 m.']), { nachweis: [SCHEITEL(f)] });
  };
  const wahlBogen = (n) => () => {
    const [w, h] = wahl(BOGEN_G), f = bogen(w, h);
    const fs = [[f, true], [par(f.a, h, w), false, DE], [par(f.a, 2 * w, h), false, SF], [par(-f.a, w, h), false, MQ]];
    return aw(T(n, `Ein Brückenbogen ist ${n2t(h)} m hoch und ${2 * w} m breit.`, 'Der linke Fuß liegt im Nullpunkt.', 'Kreuze die passende Gleichung an.'), fs.slice(0, 3).map(([g, ok, fv]) => opt(gl(g), ok, fv)),
      H(n, 'Lies den höchsten Punkt ab. Mache dann mit einem Fuß die Probe: Dort ist y = 0.', ['Höchster Punkt (2|4): y = −(x − 2)² + 4. Probe: −(0 − 2)² + 4 = 0.']), { nachweis: [GL(f), NULLST(f, [2 * w, 0])] });
  };
  const mitte = (n, art) => () => {
    const [w, h] = wahl(MITTE), f = par(-h / (w * w), 0, h), [name] = wahl(OBJ);
    const text = T(n, `${name} ist ${n2t(h)} m hoch und ${2 * w} m breit.`, 'Lege das Koordinatensystem so, dass die Mitte des Bogens auf der y-Achse liegt. Der Boden liegt auf der x-Achse.');
    if (art === 'a') return zahl(Z(text, 'Der Bogen hat dann die Gleichung y = ax² + c. Bestimme a.'), f.a, [[-h / w, 'pyth-verdoppelt'], [-h / (4 * w * w), SF], [h / (w * w), VZ]],
      H(n, `Der höchste Punkt ist (0|${n2t(h)}), also ist c = ${n2t(h)}. Setze einen Fuß (${w}|0) ein.`, null, `0 = a · ${w}² + ${n2t(h)}, also a = ${MINUS}${n2t(h)} : ${w * w} = ${n2t(f.a)}.`), { nachweis: [SCHEITEL(f), WERT(f, w, 0, null), PARAM(f, 'a')] });
    return termGl(Z(text, 'Stelle eine Gleichung für den Bogen auf.'), f, [[par(-h / w, 0, h), 'pyth-verdoppelt'], [par(h / (w * w), 0, h), VZ], [par(-h / (4 * w * w), 0, h), SF], [par(-1, 0, h), SV]],
      H(n, 'Der höchste Punkt liefert c. Setze dann einen Fuß in y = ax² + c ein und rechne a aus.', null, `0 = a · ${w}² + ${n2t(h)}, also a = ${n2t(f.a)}.`), { nachweis: [SCHEITEL(f), WERT(f, w, 0, null), WERT(f, -w, 0, null)] });
  };
  const heftD1 = (n) => () => {
    const [w, h] = wahl(MITTE), f = par(-h / (w * w), 0, h), x0 = w / 2, y0 = y(f, x0);
    return luecken(Z(`Im Heft: Ein Torbogen ist ${n2t(h)} m hoch und ${2 * w} m breit. Zeichne eine Skizze mit Koordinatensystem, die Mitte des Bogens auf der y-Achse.`,
      'Stelle die Gleichung des Bogens auf und berechne, wie hoch der Bogen in der Mitte zwischen Mitte und Fuß ist.', 'Kontrollwert: a = {{a}} und Höhe {{y}} m'),
    { a: LK(f.a, [[-h / w, 'pyth-verdoppelt'], [h / (w * w), VZ]]), y: LK(y0, [[h / 2, 'sach-schritt-vergessen']]) }, H(n, 'Setze den Scheitel und einen Fuß ein. Setze dann x = Breite : 4 ein.', null, `y = ${n2t(f.a)}x² + ${n2t(h)}.`),
    { nachweis: [PARAM(f, 'a'), WERT(f, w, 0, null), WERT(f, x0, y0, { luecke: 'y' })] });
  };
  const gehegeGl = (n, art) => () => {
    const L = wahl([20, 24, 30, 36, 40]), f = par(-2, L / 4, L * L / 8);
    const text = T(n, `Ein rechteckiges Gehege wird an eine Mauer gebaut. Für die drei anderen Seiten gibt es ${L} m Zaun.`, 'x ist die Breite der beiden Seiten an der Mauer in Metern, y der Flächeninhalt in m².');
    if (art === 'gl') return termGl(Z(text, 'Stelle eine Gleichung für den Flächeninhalt auf.'), f, [[par(-1, L / 2, L * L / 4), SF], [par(-1, L / 4, L * L / 16), SV]],
      H(n, `Die Seite gegenüber der Mauer ist ${L} − 2x lang. Der Flächeninhalt ist Länge mal Breite.`, null, `y = x · (${L} − 2x) = −2x² + ${L}x.`), { nachweis: [GLEICH(nf(f), `x · (${L} − 2x)`)] });
    return luecken(Z(text, `Der Flächeninhalt ist dann y = x · (${L} − 2x).`, 'Bestimme die Breite x für den größten Flächeninhalt und den größten Flächeninhalt.', 'x = {{x}} m und y = {{y}} m²'),
      { x: LK(L / 4, [[L / 2, SF]]), y: LK(L * L / 8, [[L * L / 4, SF], [L * L / 16, SV]]) }, H(n, 'Der größte Flächeninhalt gehört zum Scheitel. Er liegt in der Mitte zwischen den Nullstellen 0 und der zweiten Nullstelle.'),
      { nachweis: [GLEICH(nf(f), `x · (${L} − 2x)`), SCHEITEL(f, 'x', 'y')] });
  };
  const wurfAufstellen = (n) => () => {
    const h0 = wahl([1, 2, 1.5]), d = wahl([2, 4, 5]), e = h0 + wahl([2, 3, 4, 6]), a = (h0 - e) / (d * d), f = par(a, d, e);
    if (Math.abs(a * 100 - Math.round(a * 100)) > 1e-9 && Math.abs(a * 1000 - Math.round(a * 1000)) > 1e-9) return null;
    return termGl(T(n, `Ein Ball wird aus ${n2t(h0)} m Höhe geworfen. Nach ${d} m Weite erreicht er seine größte Höhe von ${n2t(e)} m.`, 'Stelle eine Gleichung für die Flugbahn auf. Der Abwurfpunkt liegt auf der y-Achse.'), f,
      [[par(-1, d, e), SV], [par(-a, d, e), VZ], [par(a, e, d), DE]], H(n, 'Der höchste Punkt ist der Scheitel. Setze den Abwurfpunkt (0|Höhe) ein und rechne a aus.'), { nachweis: [SCHEITEL(f), WERT(f, 0, h0, null)] });
  };
  const bremsA = (n) => () => {
    const v1 = wahl([30, 40, 50, 60]), s1 = (v1 / 10) ** 2;
    return zahl(T(n, `Ein Auto hat bei ${v1} km⁄h einen Bremsweg von ${s1} m. Der Bremsweg wächst quadratisch mit der Geschwindigkeit: y = ax².`, 'x ist die Geschwindigkeit in km⁄h, y der Bremsweg in m. Bestimme a.'), 0.01,
      [[s1 / v1, 'pyth-verdoppelt'], [v1 * v1 / s1, 'formel-gegenoperation']], H(n, 'Setze den bekannten Wert ein und löse nach a auf.', null, `${s1} = a · ${v1}², also a = ${s1} : ${v1 * v1} = 0,01.`), { nachweis: [WERT(par(0.01, 0, 0), v1, s1, null), PARAM(par(0.01, 0, 0), 'a')] });
  };
  const urteilGrenzen = (n) => () => {
    const [w, h] = wahl(MITTE.filter(([u, v]) => v / (u * u) === 0.25 || v / (u * u) === 0.5)), f = par(-h / (w * w), 0, h), x = w + wahl([1, 2]), v = y(f, x);
    return urteil(n, `Der Bogen ${gl(f)} hat bei x = ${x} die Höhe ${n2t(v)} m. Also ist der Bogen dort ${n2t(-v)} m tief unter der Erde.`,
      `Das stimmt nicht. Das Modell gilt nur zwischen den Füßen bei ${MINUS}${w} und ${w}. Bei x = ${x} gibt es keinen Bogen.`,
      [['Das stimmt.', SN], [`Das stimmt nicht. Das Minus gehört nicht zur Höhe. Der Bogen ist dort ${n2t(-v)} m hoch.`, VZ]], H(n, 'Überlege, für welche x-Werte der Bogen wirklich da ist.'), { nachweis: [WERT(f, x, v, null), NULLST(f, [w, -w])] });
  };
  const aussagenD1 = (n) => () => {
    const liste = mische([
      ['Legt man die Mitte eines Bogens auf die y-Achse, fällt in der Gleichung das Glied mit x weg.', true],
      ['Ein Bogen wird durch eine nach oben geöffnete Parabel beschrieben.', false, MQ],
      ['Ein Modell gilt nur in einem Bereich, der zur Wirklichkeit passt.', true],
      ['Die Lage des Koordinatensystems ändert die Höhe des Bogens.', false, SF],
      ['Kennt man Höhe und Breite eines Bogens, kann man seine Gleichung aufstellen.', true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Denke an einen Torbogen. Skizziere ihn in zwei verschiedenen Koordinatensystemen.'), { nachweis: [FREI('Symmetrie zur y-Achse; Lage des Koordinatensystems; Modellgrenzen.')] });
  };
  const springD1 = (n) => () => {
    const f = wahl([par(-1, 2, 4), par(-1, 3, 9), par(-0.5, 2, 2), par(-1, 1, 1)]), b = bildVon(f);
    return lueckenS(T(n, 'Ein Springbrunnen spritzt Wasser im Bogen.', KAST, 'Gib den höchsten Punkt des Wasserstrahls an.'), f, [[f.e, DE]], [[f.d, DE]],
      H(n, 'Der höchste Punkt ist der Scheitelpunkt.', ['Der Strahl steigt bis (2|5) und fällt dann: höchster Punkt (2|5).'], `Der höchste Punkt ist ${P('S', f.d, f.e)}.`), { bild: b });
  };
  S(D1, 'F', [hoechster('F', 'scheitel'), hoechster('F', 'breite'), bogenGl('F'), wurfTabelle('F'), bogenKarten('F'), springD1('F')]);
  S(D1, 'G', [bogenGl('G'), hoechster('G', 'breite'), wahlBogen('G'), wurfTabelle('G'), bogenGl('G'), urteilScheitel('G')]);
  S(D1, 'M', [mitte('M', 'gl'), mitte('M', 'a'), heftD1('M'), gehegeGl('M', 'gl'), wurfAufstellen('M'), urteilGrenzen('M')]);
  S(D1, 'E', [wurfAufstellen('E'), heftD1('E'), bremsA('E'), urteilGrenzen('E'), gehegeGl('E', 'gl'), aussagenD1('E')]);

  // ---------- D2 ----------
  const hoeheBei = (n, o = {}) => () => {
    const [w, h] = wahl(n === 'F' ? BOGEN_F : BOGEN_G.filter(([u, v]) => !BOGEN_F.some(([p, q]) => p === u && q === v))), f = bogen(w, h), x = wahl([1, 2 * w - 1].concat(w > 2 ? [w - 2, w + 2] : [])), v = y(f, x);
    if (!Number.isInteger(v) && einfach(n)) return null;
    return zahl(T(n, `Ein Torbogen hat die Gleichung ${gl(f)}.`, 'x ist der Abstand vom linken Fuß, y die Höhe in Metern.', `Berechne, wie hoch der Bogen ${n2t(x)} m vom linken Fuß entfernt ist.`), v,
      nurGanz(n, [[(x - f.d) ** 2 * -f.a + f.e, MQ], [f.e, SF], [y(f, x) - f.e, SV]]), H(n, 'Setze den Abstand für x in die Gleichung ein.', ['Bei y = −(x − 2)² + 4 und x = 1: −(1 − 2)² + 4 = 3.', 'Bei y = −(x − 5)² + 25 und x = 2: −(2 − 5)² + 25 = 16.'], `${rech(f, x)} = ${n2t(v)}.`),
      { einheit: 'm', ...(einfach(n) ? { bild: bildVon(f) } : {}), nachweis: [WERT(f, x, v)] });
  };
  const hoechsteHoehe = (n, form) => () => {
    const f = form === 'normal' ? par(wahl([-1, -2, -0.5]), wahl([2, 3, 4]), wahl([6, 8, 10])) : n === 'F' ? wahl([par(-1, 2, 4), par(-1, 3, 9), par(-1, 3, 6)]) : par(wahl([-1, -0.5, -2]), zz(2, 4), zz(5, 12));
    const kontext = wahl([['Ein Springbrunnen', 'Der Wasserstrahl'], ['Ein Katapult', 'Der Stein'], ['Ein Kind', 'Der Ball']]);
    return zahl(T(n, `${kontext[0]} schleudert ${kontext[1] === 'Der Wasserstrahl' ? 'Wasser' : kontext[1] === 'Der Stein' ? 'einen Stein' : 'einen Ball'}.`, `Die Bahn hat die Gleichung ${gl(f, form)}.`, 'x ist die Weite, y die Höhe in Metern.', 'Bestimme die größte Höhe.'), f.e,
      [[f.d, DE], [form === 'normal' ? koeff(f)[2] : NaN, 'par-q-scheitel']], H(n, form === 'normal' ? 'Wandle mit der quadratischen Ergänzung in die Scheitelform um. Die größte Höhe ist der y-Wert des Scheitels.' : 'Die größte Höhe ist der y-Wert des Scheitelpunkts.', ['Bei y = −(x − 3)² + 7 ist die größte Höhe 7 m.'], `Der Scheitel ist ${P('S', f.d, f.e)}.`),
      { einheit: 'm', ...(n === 'F' ? { bild: bildVon(f) } : {}), nachweis: [SCHEITEL(f), PARAM(f, 'e')] });
  };
  const weite = (n) => () => {
    const w = wahl(n === 'F' ? [2, 3] : [2, 3, 4]), f = n === 'F' ? par(-1, w, w * w) : wahl([par(-1, w, w * w), par(-0.5, w, w * w / 2)]), b = bildVon(f);
    return zahl(T(n, n === 'F' ? 'Ein Ball fliegt auf der Bahn im Bild.' : `Ein Ball fliegt vom Boden auf der Bahn ${gl(f)}.`, n === 'F' ? KAST : 'x ist die Weite, y die Höhe in Metern.', n === 'F' ? 'Lies ab, wie weit der Ball fliegt.' : 'Berechne, wie weit der Ball fliegt.'), 2 * w,
      [[w, SF], [f.e, SF]], H(n, 'Der Ball landet dort, wo die Höhe wieder 0 ist. Das ist eine Nullstelle.', ['Bei y = −(x − 4)² + 16 landet der Ball bei x = 8.'], `Die Nullstellen sind 0 und ${2 * w}.`), { einheit: 'm', ...(einfach(n) ? { bild: b } : {}), nachweis: [NULLST(f, [2 * w, 0])] });
  };
  const durchfahrt = (n) => () => {
    const [w, h] = wahl(n === 'F' ? BOGEN_F : BOGEN_G), f = bogen(w, h), x = w - 1, breite = 2, hoehe = Math.floor(y(f, x)) + wahl([-1, 1]);
    if (hoehe <= 0) return null;
    const passt = y(f, x) >= hoehe;
    const pt2 = (ja) => (ja ? 'Der Wagen passt.' : 'Der Wagen passt nicht.');
    return aw(T(n, `Ein Torbogen hat die Gleichung ${gl(f)}.`, `Ein Wagen ist ${breite} m breit und ${n2t(hoehe)} m hoch.`, 'Er soll genau in der Mitte durch das Tor fahren.', 'Kreuze die richtige Antwort an.'),
      [opt(`${pt2(passt)} Am Rand des Wagens ist der Bogen ${n2t(y(f, x))} m hoch.`, true), opt(`${pt2(!passt)} In der Mitte ist der Bogen ${n2t(h)} m hoch.`, false, SF), opt(`${pt2(!passt)} Am Rand des Wagens ist der Bogen ${n2t(-f.a * 1 + h)} m hoch.`, false, MQ)],
      H(n, `Der Rand des Wagens ist 1 m von der Mitte entfernt. Berechne die Höhe des Bogens bei x = ${x}.`, ['Mitte bei x = 3, Rand bei x = 2.'], `${rech(f, x)} = ${n2t(y(f, x))}.`), { ...(einfach(n) ? { bild: bildVon(f) } : {}), nachweis: [WERT(f, x, y(f, x), null), FREI(`Der Wagen passt, wenn ${n2t(y(f, x))} ≥ ${n2t(hoehe)}.`)] });
  };
  const wannHoehe = (n) => () => {
    const w = wahl([3, 4]), f = par(-1, w, w * w), dx = wahl([1, 2]), z = y(f, w + dx);
    return luecken(Z(T(n, `Ein Ball fliegt auf der Bahn ${gl(f)}.`, 'x ist die Weite, y die Höhe in Metern.', `Bestimme beide Weiten, bei denen der Ball ${n2t(z)} m hoch ist.`, 'Schreibe die kleinere Weite zuerst.'), 'x₁ = {{a}} m und x₂ = {{b}} m'),
      { a: LK(w - dx, [[w + dx, 'quad-loesung-vergessen']]), b: LK(w + dx, [[w - dx, 'quad-loesung-vergessen']]) },
      H(n, `Setze y = ${n2t(z)}. Löse dann nach x auf. Es gibt zwei Lösungen.`, ['Bei y = −(x − 3)² + 9 und y = 8: (x − 3)² = 1, also x = 2 oder x = 4.'], `(x ${MINUS} ${w})² = ${dx * dx}.`),
      { nachweis: [WERT(f, w - dx, z, { luecke: 'a' }, 'x'), WERT(f, w + dx, z, { luecke: 'b' }, 'x')] });
  };
  const urteilD2 = (n) => () => {
    const w = wahl([3, 4]), f = par(-1, w, w * w);
    return urteil(n, `Der Ball auf der Bahn ${gl(f)} fliegt ${w * w} m weit.`, `Das stimmt nicht. ${w * w} m ist die größte Höhe. Der Ball landet bei x = ${2 * w}, er fliegt ${2 * w} m weit.`,
      [['Das stimmt.', SF], [`Das stimmt nicht. Die Weite ist der x-Wert des Scheitels. Er fliegt ${w} m weit.`, SF]], H(n, 'Die Weite ist die Nullstelle. Die größte Höhe ist der Scheitel.', ['Bei y = −(x − 5)² + 25: Höhe 25 m, Weite 10 m.']), { nachweis: [SCHEITEL(f), NULLST(f, [2 * w, 0])] });
  };
  const weiteTR = (n, heft = false) => () => {
    const a = wahl([-0.05, -0.1, -0.2, -0.25]), b = wahl([0.8, 1, 1.2, 1.5]), c = wahl([1.5, 1.8, 2]), D = b * b - 4 * a * c, x = (-b - Math.sqrt(D)) / (2 * a);
    if (!klar(x)) return null;
    const g = { a, d: -b / (2 * a), e: c - (b * b) / (4 * a) };
    const text = `y = ${nf(g)}`;
    if (heft) return TOL(luecken(Z(`Im Heft: Ein Kugelstoßer stößt die Kugel auf der Bahn ${text}. x ist die Weite, y die Höhe in Metern.`, 'Berechne die Stoßweite und die größte Höhe mit der Lösungsformel. Prüfe, ob beide Ergebnisse zur Wirklichkeit passen.', `${RUNDE}`, 'Kontrollwert: Weite {{w}} m und größte Höhe {{h}} m'),
      { w: LK(r1(x), [[r1((-b + Math.sqrt(D)) / (2 * a)), SN]].filter(([v]) => v > 0)), h: LK(r1(g.e), [[r1(c), SF]]) }, H(n, 'Setze y = 0. Teile durch a und nutze die Lösungsformel. Nimm die positive Lösung.', null, 'Die größte Höhe ist der y-Wert des Scheitelpunkts.'),
      { nachweis: [RUNDEN(`(−${n2t(b)} − √(${n2t(b)}² − 4 · (${n2t(a)}) · ${n2t(c)})) : (2 · (${n2t(a)}))`, 1, 'w'), RUNDEN(`${n2t(c)} − ${n2t(b)}² : (4 · (${n2t(a)}))`, 1, 'h')] }), ['w', 'h']);
    return TOL(zahl(T(n, `Ein Kugelstoßer stößt die Kugel auf der Bahn ${text}.`, 'x ist die Weite, y die Höhe in Metern.', 'Berechne die Stoßweite.', RUNDE), r1(x),
      [[r1(-x), SN], [Math.trunc(x * 10) / 10 !== r1(x) ? Math.trunc(x * 10) / 10 : NaN, RA]].filter(([v]) => Number.isFinite(v)), H(n, 'Setze y = 0. Die Kugel landet dort. Nimm die positive Lösung.', null, `Die Lösungen sind etwa ${n2t(r1(x))} und ${n2t(r1((-b + Math.sqrt(D)) / (2 * a)))}.`),
      { einheit: 'm', nachweis: [RUNDEN(`(−${n2t(b)} − √(${n2t(b)}² − 4 · (${n2t(a)}) · ${n2t(c)})) : (2 · (${n2t(a)}))`)] }));
  };
  const goldenGate = (n) => () => {
    const t = wahl([160, 320, 480]), h = 140 * (t / 640) ** 2;
    return TR(zahl(T(n, 'Die Hauptspannweite der Golden Gate Bridge zwischen den beiden Türmen ist etwa 1280 m. Die Tragseile hängen dazwischen wie eine Parabel durch.',
      'Lege den tiefsten Punkt des Seils in den Nullpunkt. An den Türmen hängt das Seil etwa 140 m höher.', `Berechne, wie hoch das Seil ${t} m von der Mitte entfernt über seinem tiefsten Punkt hängt.`), h,
      [[140 * t / 640, 'pyth-verdoppelt'], [140 - h, SF]], H(n, 'Das Seil hat die Gleichung y = ax². Bestimme a mit dem Turm bei (640|140). Setze dann den Abstand ein.', null, `140 = a · 640², also a = 140 : 409600. Setze dann x = ${t} ein.`),
      { einheit: 'm', nachweis: [{ art: 'wert', f: '7⁄20480x²', x: '640', y: '140' }, { art: 'wert', f: '7⁄20480x²', x: String(t), y: n2t(h), ziel: 'loesung' }] }));
  };
  const bremsTR = (n) => () => {
    const s = wahl([20, 30, 45, 60, 70]), v = 10 * Math.sqrt(2 * s);
    if (!klar(v)) return null;
    return TOL(zahl(T(n, 'Bei einer Gefahrenbremsung gilt für den Bremsweg y in m die Faustformel y = 0,005x². Dabei ist x die Geschwindigkeit in km⁄h.', `Ein Auto kommt nach ${s} m zum Stehen. Berechne, wie schnell es war.`, RUNDE), r1(v),
      [[r1(-v), SN], [r1(s / 0.005), 'pyth-wurzel-vergessen']].filter(([w]) => Math.abs(w) < 1e6), H(n, `Setze y = ${s} ein und löse nach x auf. Nur die positive Lösung passt.`, null, `x² = ${s} : 0,005 = ${n2t(s / 0.005)}.`),
      { einheit: 'km⁄h', nachweis: [RUNDEN(`√(${s} : 0,005)`)] }));
  };
  const gehegeMax = (n) => () => {
    const L = wahl([20, 24, 32, 40]), f = par(-2, L / 4, L * L / 8);
    return zahl(T(n, `Ein rechteckiges Gehege an einer Mauer hat drei Seiten aus ${L} m Zaun. Für die Breite x der Seiten an der Mauer gilt für den Flächeninhalt y = −2x² + ${L}x.`, 'Bestimme den größten möglichen Flächeninhalt.'), L * L / 8,
      [[L / 4, SF], [L * L / 4, SF], [L * L / 16, SV]], H(n, 'Der größte Flächeninhalt ist der y-Wert des Scheitels. Klammere −2 aus und ergänze quadratisch.'), { einheit: 'm²', nachweis: [SCHEITEL(f), PARAM(f, 'e')] });
  };
  const aussagenD2 = (n) => () => {
    const liste = mische([
      ['Die größte Höhe eines Wurfs ist der y-Wert des Scheitelpunkts.', true],
      ['Die Wurfweite ist der x-Wert des Scheitelpunkts.', false, SF],
      ['Eine negative Lösung für die Weite passt nicht zur Wirklichkeit.', true],
      ['Eine Wurfbahn ist für alle x-Werte ein gutes Modell.', false, SN],
      ['Bei einem Bogen mit der Mitte auf der y-Achse ist die Breite doppelt so groß wie die positive Nullstelle.', true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Überlege zu jeder Aussage, was Scheitel und Nullstellen im Sachzusammenhang bedeuten.'), { nachweis: [FREI('Scheitel: größter Wert; Nullstellen: Weite und Breite; Modellgrenzen.')] });
  };
  const heftD2 = (n) => weiteTR(n, true);
  const urteilModellE = (n) => () => {
    const s = wahl([20, 45, 80]), v = 10 * Math.sqrt(2 * s);
    return urteil(n, `Die Gleichung 0,005x² = ${s} hat die Lösungen ${n2t(r1(v))} und ${n2t(-r1(v))}. Also war das Auto ${n2t(r1(v))} km⁄h oder ${n2t(-r1(v))} km⁄h schnell.`,
      `Das stimmt nicht. Eine negative Geschwindigkeit passt nicht zur Wirklichkeit. Das Auto war etwa ${n2t(r1(v))} km⁄h schnell.`, [['Das stimmt.', SN], [`Das stimmt nicht. Das Auto war ${s / 0.005} km⁄h schnell.`, 'pyth-wurzel-vergessen']],
      H(n, 'Prüfe jede Lösung: Passt sie zur Situation?'), { nachweis: [RUNDEN(`√(${s} : 0,005)`)] });
  };
  S(D2, 'F', [hoeheBei('F'), hoechsteHoehe('F'), weite('F'), durchfahrt('F'), hoeheBei('F'), hoechsteHoehe('F')]);
  S(D2, 'G', [hoeheBei('G'), hoechsteHoehe('G'), weite('G'), durchfahrt('G'), wannHoehe('G'), urteilD2('G')]);
  S(D2, 'M', [hoeheBei('M'), weiteTR('M'), heftD2('M'), hoechsteHoehe('M', 'normal'), gehegeMax('M'), urteilD2('M')]);
  S(D2, 'E', [goldenGate('E'), bremsTR('E'), heftD2('E'), urteilModellE('E'), weiteTR('E'), aussagenD2('E')]);
  // Klasse 10 Kapitel 5 (ADR 0090) nutzt die Muster weiter: modell9(() => {}) liefert sie, ohne Aufgaben zu erzeugen.
  return { OBJ, aussagenD1, aussagenD2, bogenGl, bogenKarten, bremsA, bremsTR, durchfahrt, gehegeGl, gehegeMax, goldenGate, heftD1, heftD2, hoechsteHoehe, hoechster, hoeheBei, mitte, springD1, urteilD2, urteilGrenzen, urteilModellE, urteilScheitel, wahlBogen, wannHoehe, weite, weiteTR, wurfAufstellen, wurfTabelle };
}
