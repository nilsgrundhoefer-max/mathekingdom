// Aufgabenmuster für Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082).
// Jedes Muster bekommt die Niveaustufe und eine Funktion `zieh`, die eine passende Parabel zieht, und liefert einen Erzeuger für einen
// Platz in S(…). Die Lernziele wählen ihre Muster und Zahlen in 9-5-parabeln.mjs, 9-5-formen.mjs, 9-5-nullstellen.mjs und 9-5-modell.mjs.

import { H, T, Z, opt, zuordnen, mische, wahl, zz, kind, n2t, kn, MINUS, pt, P, par, y, gl, nf, pbild, ks, bereichFuer, NAMEN,
  zahl, luecken, LK, termGl, lueckenS, aw, wahlGl, aussagen, zeichne, knick, punkte, karten, wertetabelle, einfach, pform,
  WERT, LIEGT, SCHEITEL, GLEICH, GL, BILD, KARTE, RG, AUSSAGEN, PAARE, FREI } from './9-5-gemeinsam.mjs';
import { loesungen as loesungenRoh } from '../werkzeug.mjs';

export const bildVon = (f, o = {}) => pbild([[f]], { namen: false, ...o });
// Rechnung für den y-Wert: „(3 − 1)² + 2 = 6“, „2 · 3² − 1 = 17“, „−2² + 4 = 0“, „0,5 · (−2)² = 2“.
export function rech(f, x) {
  const innen = f.d === 0 ? kn(x) : `(${n2t(x)} ${f.d < 0 ? '+' : MINUS} ${n2t(Math.abs(f.d))})`;
  const kern = `${innen}²`, a = f.a === 1 ? kern : f.a === -1 ? `${MINUS}${kern}` : `${n2t(f.a)} · ${kern}`;
  return `${a}${f.e === 0 ? '' : ` ${f.e < 0 ? MINUS : '+'} ${n2t(Math.abs(f.e))}`}`;
}
export const rechnung = (f, x) => `${rech(f, x)} = ${n2t(y(f, x))}`;
export const HW = (n, f, x) => H(n, 'Setze den x-Wert für x in die Gleichung ein. Rechne zuerst die Klammer und das Quadrat aus.',
  ['Bei y = x² + 1 und x = 3 ist y = 3² + 1 = 10.', 'Bei y = x² + 2 und x = 4 ist y = 4² + 2 = 18.', 'Bei y = x² − 1 und x = 5 ist y = 5² − 1 = 24.'], `${rechnung(f, x)}`);

// ---------- Gleichung als Lückentext ----------
// felder: Teile, die als Lücke erscheinen ('a', 'd', 'e'). Negative Zahlen stehen als Vorzeichen vor der Lücke, die Lücke ist positiv
// (bei a mit Vorzeichen in der Lücke). fehler: { a: [[wert, fv]], d: …, e: … } (Werte so, wie das Kind sie in die Lücke tippt).
export function lueckenGl(text, f, felder, fehler, hilfen, extra = {}) {
  const fe = new Set(felder), werte = {};
  const A = fe.has('a') ? ((werte.a = LK(f.a, fehler?.a)), '{{a}}') : f.a === 1 ? '' : f.a === -1 ? MINUS : n2t(f.a);
  const K = f.d === 0 && !fe.has('d') ? 'x²' : `(x ${f.d < 0 ? '+' : MINUS} ${fe.has('d') ? ((werte.d = LK(Math.abs(f.d), fehler?.d)), '{{d}}') : n2t(Math.abs(f.d))})²`;
  const E = f.e === 0 && !fe.has('e') ? '' : ` ${f.e < 0 ? MINUS : '+'} ${fe.has('e') ? ((werte.e = LK(Math.abs(f.e), fehler?.e)), '{{e}}') : n2t(Math.abs(f.e))}`;
  const zeile = `y = ${A}${K}${E}`;
  return luecken(Z(text, zeile), werte, hilfen, { ...extra, nachweis: [GL(f, zeile), ...(extra.nachweis ?? [])] });
}

// ---------- Wertetabelle ----------
export const mTabelle = (n, zieh, o = {}) => () => {
  const f = zieh(), xs = o.xs ?? (n === 'F' ? [0, 1, 2, 3] : [-3, -2, -1, 0, 1, 2, 3]), offen = mische(xs.map((_, i) => i)).slice(0, o.offen ?? (n === 'F' ? 2 : 3)).sort();
  if (xs.some((x) => Math.abs(y(f, x)) > 40) || (n === 'F' && xs.some((x) => y(f, x) < 0))) return null;
  if (einfach(n) && xs.some((x) => !Number.isInteger(y(f, x)))) return null;
  const x0 = xs[offen[0]];
  const fehler = [[(x) => y(f, x) - f.e, 'sach-schritt-vergessen'], ...(f.d === 0 ? [[(x) => f.a * 2 * x + f.e, 'pyth-verdoppelt']] : []), ...(f.a < 0 ? [[(x) => -f.a * (x - f.d) ** 2 + f.e, 'par-minus-quadrat']] : [])];
  return wertetabelle(T(n, `Die Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Ergänze die Wertetabelle.'), f, xs, offen, fehler, HW(n, f, x0),
    { ...(n === 'F' || o.bild ? { bild: bildVon(f) } : {}) });
};

// ---------- Scheitelpunkt ----------
// S(▢|▢) aus der Gleichung, auf F mit Bild.
export const mScheitel = (n, zieh, o = {}) => () => {
  const f = zieh(), mitBild = o.bild ?? n === 'F', ausBild = mitBild && o.ausBild;
  if (n === 'F' && (f.d < 0 || f.e < 0)) return null;
  return lueckenS(T(n, ausBild ? 'Das Bild zeigt eine Parabel.' : `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Gib die Koordinaten des Scheitelpunkts an.'), f,
    [[-f.d, 'par-scheitel-vorzeichen'], [f.e, 'par-d-e-vertauscht']], [[f.d, 'par-d-e-vertauscht'], [-f.e, 'koord-vorzeichen']],
    H(n, ausBild ? 'Suche den tiefsten oder den höchsten Punkt der Parabel. Lies seine Koordinaten an den Achsen ab.' : f.d === 0 ? 'Bei y = x² + c liegt der Scheitel auf der y-Achse. Er hat den x-Wert 0.' : 'Aus y = (x − d)² + e liest du den Scheitel S(d|e) ab. Achte auf das Vorzeichen in der Klammer.',
      ['Bei y = (x − 4)² + 1 ist S(4|1).', 'Bei y = (x − 5)² + 2 ist S(5|2).', 'Bei y = x² + 6 ist S(0|6).'], `Der Scheitel ist ${P('S', f.d, f.e)}.`),
    { ...(mitBild ? { bild: bildVon(f) } : {}) });
};
// Den Scheitelpunkt im leeren Koordinatensystem markieren.
export const mScheitelMarkieren = (n, zieh, o = {}) => () => {
  const f = zieh(), r = bereichFuer([[f.d, f.e], [-f.d, f.e], [f.e, f.d], [f.d, -f.e]]);
  if (!r || !Number.isInteger(f.d) || !Number.isInteger(f.e)) return null;
  return punkte(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Markiere ihren Scheitelpunkt.'), ks(r), [[f.d, f.e]], [[[[-f.d, f.e]], 'par-scheitel-vorzeichen'], [[[f.e, f.d]], 'par-d-e-vertauscht'], [[[f.d, -f.e]], 'koord-vorzeichen']],
    H(n, 'Aus y = (x − d)² + e liest du den Scheitel S(d|e) ab. Ein Minus in der Klammer heißt: nach rechts.', ['Bei y = (x − 2)² + 3 liegt der Scheitel bei (2|3).', 'Bei y = (x − 1)² − 2 liegt der Scheitel bei (1|−2).'], `Der Scheitel ist ${pt(f.d, f.e)}.`), { nachweis: [SCHEITEL(f)] });
};

// ---------- Zeichnen ----------
export const mZeichne = (n, zieh, o = {}) => () => {
  const f = zieh();
  if (n === 'F' && (f.d < 0 || f.e < 0)) return null;
  const falsch = [[knick(f), 'par-spitze'], [par(f.a, -f.d, f.e), 'par-scheitel-vorzeichen'], [par(f.a, f.d, -f.e), 'koord-vorzeichen'], [par(f.a, f.e, f.d), 'par-d-e-vertauscht'],
    ...(f.a !== 1 && f.a !== -1 ? [[par(1 / f.a, f.d, f.e), 'par-a-breiter']] : []), ...(f.a < 0 ? [[par(-f.a, f.d, f.e), 'par-minus-quadrat']] : [])];
  const weg = f.a === 1 ? 'Gehe vom Scheitel aus 1 nach rechts und 1 nach oben. Gehe dann 2 nach rechts und 4 nach oben. Links genauso.' : `Gehe vom Scheitel aus 1 nach rechts und ${n2t(Math.abs(f.a))} nach ${f.a < 0 ? 'unten' : 'oben'}. Links genauso.`;
  return zeichne(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Zeichne die Parabel.', einfach(n) ? 'Tippe den Scheitelpunkt und links und rechts je zwei Punkte an.' : null), f, falsch,
    H(n, 'Tippe zuerst den Scheitelpunkt an. Rechne dann für zwei x-Werte links und zwei rechts den y-Wert aus.', ['Bei y = x² + 1: Scheitel (0|1), dann (1|2), (2|5), (−1|2) und (−2|5).', 'Bei y = x² + 2: Scheitel (0|2), dann (1|3), (2|6), (−1|3) und (−2|6).'], `Der Scheitel ist ${pt(f.d, f.e)}. ${weg}`), { r: o.r });
};

// ---------- Bild und Gleichung ----------
// Karten: Kreuze das Schaubild an. falsche: [[g, fehlvorstellung]].
export const mKarten = (n, zieh, falscheVon, o = {}) => () => {
  const f = zieh(), fs = falscheVon(f).filter(([g]) => g && nf(g) !== nf(f) && !(n === 'F' && (g.d < 0 || g.e < 0))).filter(([g], i, l) => l.findIndex(([h]) => nf(h) === nf(g)) === i).slice(0, n === 'M' || n === 'E' ? 3 : 2);
  if (fs.length < 2 || (n === 'F' && [f, ...fs.map(([g]) => g)].some((g) => g.d < 0 || g.e < 0))) return null;
  const alle = [f, ...fs.map(([g]) => g)], pk = alle.flatMap((g) => [[g.d, g.e], [g.d - 1, y(g, g.d - 1)], [g.d + 1, y(g, g.d + 1)]]), r = bereichFuer(pk);
  if (!r) return null;
  return karten(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Kreuze ihr Schaubild an.'), [[bildVon(f, { r }), true], ...fs.map(([g, fv]) => [bildVon(g, { r }), false, fv])],
    H(n, o.tipp ?? 'Prüfe zuerst den Scheitelpunkt. Prüfe dann, ob die Parabel nach oben oder nach unten zeigt.', ['Bei y = (x − 1)² + 2 liegt der Scheitel bei (1|2).', 'Bei y = x² + 3 liegt der Scheitel bei (0|3).'], o.schritt ? o.schritt(f) : `Der Scheitel ist ${pt(f.d, f.e)}.`), { nachweis: [KARTE(f), SCHEITEL(f)] });
};
// Drei Parabeln im Bild, jeder ihre Gleichung zuordnen.
export const mZuordnen = (n, zieh3, o = {}) => () => {
  const fs = zieh3();
  if (!fs || new Set(fs.map(nf)).size !== 3 || (n === 'F' && fs.some((g) => g.d < 0 || g.e < 0))) return null;
  const b = pbild(fs.map((f, i) => [f, NAMEN[i]]));
  if (!b) return null;
  return zuordnen(T(n, 'Das Bild zeigt drei Parabeln.', 'Ordne jeder Parabel ihre Gleichung zu.'), fs.map((f, i) => [`Parabel ${NAMEN[i]}`, gl(f, o.form)]),
    H(n, o.tipp ?? 'Lies bei jeder Parabel den Scheitelpunkt ab. Vergleiche ihn mit den Zahlen in den Gleichungen.', ['Liegt der Scheitel bei (0|2), passt y = x² + 2.', 'Liegt der Scheitel bei (0|5), passt y = x² + 5.'], `${NAMEN[0]} hat den Scheitel ${pt(fs[0].d, fs[0].e)}.`), { bild: b, nachweis: fs.map((f, i) => BILD(f, NAMEN[i])) });
};
// Gleichung aus dem Bild: F/G als Lücken, M/E als Term.
export const mGlAusBild = (n, zieh, o = {}) => () => {
  const f = zieh();
  if (n === 'F' && (f.d < 0 || f.e < 0)) return null;
  const bild = bildVon(f);
  if (!bild) return null;
  const tipp = H(n, o.tipp ?? 'Lies den Scheitelpunkt S(d|e) ab. Setze d und e in y = (x − d)² + e ein.', o.beispiel ?? ['Scheitel (3|1): y = (x − 3)² + 1.', 'Scheitel (2|4): y = (x − 2)² + 4.'], o.schritt ? o.schritt(f) : `Der Scheitel ist ${pt(f.d, f.e)}.`);
  if (einfach(n)) return lueckenGl(T(n, 'Das Bild zeigt eine Parabel.', 'Ergänze ihre Gleichung.'), f, o.felder ?? (f.d === 0 ? ['e'] : ['d', 'e']),
    { a: [[1 / f.a, 'par-a-breiter'], [-f.a, 'par-minus-quadrat']], d: [[Math.abs(f.e), 'par-d-e-vertauscht']], e: [[Math.abs(f.d), 'par-d-e-vertauscht']] }, tipp, { bild, nachweis: [BILD(f)] });
  return termGl(T(n, 'Das Bild zeigt eine Parabel.', o.text ?? 'Gib ihre Funktionsgleichung an.'), f, [[par(f.a, -f.d, f.e), 'par-scheitel-vorzeichen'], [par(f.a, f.e, f.d), 'par-d-e-vertauscht'],
    ...(f.a !== 1 ? [[par(1, f.d, f.e), 'par-a-breiter'], [par(1 / f.a, f.d, f.e), 'par-a-breiter'], [par(-f.a, f.d, f.e), 'par-minus-quadrat']] : [])], tipp, { bild, nachweis: [BILD(f)] });
};
// Gleichung zum Bild ankreuzen.
export const mWahlAusBild = (n, zieh, falscheVon, o = {}) => () => {
  const f = zieh(), bild = bildVon(f);
  if (!bild || (n === 'F' && (f.d < 0 || f.e < 0))) return null;
  return wahlGl(T(n, 'Das Bild zeigt eine Parabel.', 'Kreuze die passende Gleichung an.'), f, falscheVon(f),
    H(n, o.tipp ?? 'Lies den Scheitelpunkt ab und vergleiche mit den Zahlen in den Gleichungen.', ['Scheitel (1|2): y = (x − 1)² + 2.', 'Scheitel (0|3): y = x² + 3.'], o.schritt ? o.schritt(f) : `Der Scheitel ist ${pt(f.d, f.e)}.`), { bild, nachweis: [BILD(f)] }, o.form);
};

// ---------- Punktprobe ----------
// Liegt P auf der Parabel? Die Antworten nennen das Urteil und die Rechnung.
export const mPunktprobe = (n, zieh, o = {}) => () => {
  const f = zieh(), x = o.x ? o.x(f) : wahl([-3, -2, -1, 1, 2, 3]), drauf = wahl([true, false]), w = y(f, x), yy = drauf ? w : w + wahl(o.abw ?? [-2, -1, 1, 2, 3]);
  if (n === 'F' && (x < 0 || yy < 0 || w < 0)) return null;
  if (einfach(n) && (!Number.isInteger(w) || !Number.isInteger(x))) return null;
  const urteil = (v) => (v === yy ? 'Ja, P liegt auf der Parabel.' : 'Nein, P liegt nicht auf der Parabel.');
  const antwort = (g, fv) => { const v = y(g, x); return opt(`${urteil(v)} Denn ${rech(g, x)} = ${n2t(v)}.`, !fv, fv); };
  const falsch = [
    f.d !== 0 ? antwort(par(f.a, -f.d, f.e), 'par-scheitel-vorzeichen') : null,
    f.a < 0 && f.d === 0 && x < 0 ? opt(`${urteil(-f.a * x * x + f.e)} Denn ${rech(f, x)} = ${n2t(-f.a * x * x + f.e)}.`, false, 'par-minus-quadrat') : null,
    f.d === 0 && x !== 2 && x !== 0 ? opt(`${urteil(f.a * 2 * x + f.e)} Denn ${rech(f, x)} = ${n2t(f.a * 2 * x + f.e)}.`, false, 'pyth-verdoppelt') : null,
    f.e !== 0 ? antwort(par(f.a, f.d, 0), 'sach-schritt-vergessen') : null,
    f.a !== 1 && f.a !== -1 ? antwort(par(1, f.d, f.e), 'par-a-breiter') : null,
    Math.abs(yy) <= 6 && yy !== x ? opt(`${urteil(y(f, yy) === x ? yy : NaN)} Denn ${rech(f, yy)} = ${n2t(y(f, yy))}.`, false, 'fkt-xy-vertauscht') : null,
  ].filter(Boolean);
  const richtig = antwort(f);
  if (falsch.some((x2) => x2.text === richtig.text)) return null;
  return aw(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, `Der Punkt ${P('P', x, yy)} soll auf der Parabel liegen.`, 'Prüfe das mit einer Rechnung.'), [richtig, ...mische(falsch).slice(0, 3)],
    H(n, 'Setze den x-Wert von P in die Gleichung ein. Vergleiche das Ergebnis mit dem y-Wert von P.', ['P(2|5) und y = x² + 1: 2² + 1 = 5. P liegt auf der Parabel.', 'P(3|10) und y = x² + 1: 3² + 1 = 10. P liegt auf der Parabel.'], `${rechnung(f, x)}.`),
    { ...(n === 'F' || o.bild ? { bild: bildVon(f, { punkte: [{ n: 'P', x, y: yy }] }) } : {}), nachweis: [LIEGT(f, x, yy, drauf), WERT(f, x, w, null)] });
};
// Mehrere Punkte: Kreuze alle an, die auf der Parabel liegen.
export const mPunkteWahl = (n, zieh, o = {}) => () => {
  const f = zieh(), xs = mische(o.xs ?? [-3, -2, -1, 0, 1, 2, 3]).slice(0, 4);
  if (n === 'F' && xs.some((x) => x < 0)) return null;
  const drauf = xs.map(() => zz(0, 2) > 0);
  if (!drauf.includes(true) || !drauf.includes(false)) return null;
  const liste = xs.map((x, i) => {
    const w = y(f, x);
    if (drauf[i]) return [P('P', x, w), true, null, x, w];
    const g = f.d !== 0 ? par(f.a, -f.d, f.e) : f.a < 0 && x !== 0 ? par(-f.a, f.d, f.e) : null, v = g && y(g, x) !== w ? y(g, x) : w + wahl([-1, 1, 2]);
    return [P('P', x, v), false, g && v === y(g, x) ? (f.d !== 0 ? 'par-scheitel-vorzeichen' : 'par-minus-quadrat') : 'sach-falsche-rechnung', x, v];
  });
  if (n === 'F' && liste.some((l) => l[4] < 0)) return null;
  if (einfach(n) && liste.some((l) => !Number.isInteger(l[4]))) return null;
  if (new Set(liste.map((l) => l[0])).size !== 4) return null;
  const a = aussagen(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Kreuze alle Punkte auf der Parabel an.'), liste.map(([t, ok, fv]) => [t, ok, fv]),
    H(n, 'Mache für jeden Punkt die Probe: Setze den x-Wert ein und vergleiche mit dem y-Wert.', ['P(1|2) und y = x² + 1: 1² + 1 = 2. P liegt auf der Parabel.', 'P(2|5) und y = x² + 1: 2² + 1 = 5. P liegt auf der Parabel.'], `${rechnung(f, xs[0])}.`),
    { ...(n === 'F' || o.bild ? { bild: bildVon(f) } : {}), nachweis: liste.map(([, ok, , x, v]) => LIEGT(f, x, v, ok)) });
  if (a) a.nachweis = a.nachweis.filter((x) => x.art !== 'aussagen');
  return a;
};
// Den Punkt mit gegebenem x-Wert auf der gezeichneten Parabel markieren.
export const mPunktAufParabel = (n, zieh, o = {}) => () => {
  const f = zieh(), x = o.x ? o.x(f) : f.d + wahl([-2, -1, 1, 2]), w = y(f, x);
  if (!Number.isInteger(w) || (n === 'F' && (x < 0 || w < 0))) return null;
  const r = bereichFuer([[f.d, f.e], [f.d - 2, y(f, f.d - 2)], [f.d + 2, y(f, f.d + 2)], [x, w], [w, x], [-x, w]]);
  if (!r) return null;
  return punkte(T(n, `Das Bild zeigt die Parabel zu ${gl(f, o.form)}.`, `Markiere auf der Parabel den Punkt mit dem x-Wert ${n2t(x)}.`), ks(r, { parabeln: [pform(f)] }), [[x, w]],
    [[[[w, x]], 'fkt-xy-vertauscht'], [[[-x, w]], 'koord-vorzeichen']].filter(([[p]]) => p[0] !== x || p[1] !== w),
    H(n, 'Gehe auf der x-Achse zum x-Wert. Gehe dann senkrecht bis zur Parabel.', ['Bei y = x² + 1 und x = 2 liegt der Punkt bei (2|5).', 'Bei y = x² + 2 und x = 1 liegt der Punkt bei (1|3).'], `${rechnung(f, x)}. Der Punkt ist ${pt(x, w)}.`), { nachweis: [WERT(f, x, w, null)] });
};
// Fehlende y-Koordinate: P(x|▢).
export const mFehlendY = (n, zieh, o = {}) => () => {
  const f = zieh(), x = o.x ? o.x(f) : wahl([-3, -2, -1, 1, 2, 3, 4]), w = y(f, x);
  if (n === 'F' && (x < 0 || w < 0)) return null;
  if (einfach(n) && (!Number.isInteger(w) || !Number.isInteger(x))) return null;
  return zahl(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, `Der Punkt P(${n2t(x)}|▢) liegt auf der Parabel.`, 'Berechne seine y-Koordinate.'), w,
    [[y(par(f.a, -f.d, f.e), x), 'par-scheitel-vorzeichen'], [f.a === 1 && f.d === 0 ? 2 * x + f.e : NaN, 'pyth-verdoppelt'], [x < 0 || f.d !== 0 ? y(par(-f.a, f.d, f.e), x) : NaN, 'par-minus-quadrat'], [y(f, x) - f.e, 'sach-schritt-vergessen']],
    HW(n, f, x), { ...(n === 'F' || o.bild ? { bild: bildVon(f) } : {}), nachweis: [WERT(f, x, w)] });
};
// Fehlende x-Koordinate: P(▢|y). Zwei Lösungen (symmetrisch zum Scheitel), eine (der Scheitel) oder keine.
export const mFehlendX = (n, zieh, o = {}) => () => {
  const f = zieh(), art = o.art ?? 2;
  const dx = art === 2 ? wahl(o.dx ?? [1, 2, 3]) : 0, x1 = f.d + dx, x2 = f.d - dx;
  const w = art === 0 ? f.e - Math.sign(f.a) * wahl([1, 2, 3, 4]) : y(f, x1), xs = art === 0 ? [] : art === 1 ? [f.d] : [x1, x2];
  if (einfach(n) && (![x1, x2, w].every(Number.isInteger))) return null;
  if (n === 'F' && (w < 0 || x2 < 0)) return null;
  const t = (l) => [...l].sort((u, v) => v - u).map(n2t), k = (l) => t(l).join('|');
  const s = Math.sqrt(Math.abs((w - f.e) / f.a));
  const fehler = [[[x1], 'quad-loesung-vergessen'], [xs.map((x) => -x), 'quad-loesung-vorzeichen'], ...(art === 0 ? [[[f.d + s, f.d - s], 'quad-negativ-geloest']] : [])]
    .filter(([l]) => l.length && k(l) !== k(xs) && l.every((v) => Number.isFinite(v) && Math.abs(v * 4 - Math.round(v * 4)) < 1e-9));
  return loesungenRoh(T(n, `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, `Gesucht sind die Punkte P(▢|${n2t(w)}) auf der Parabel.`, 'Bestimme alle möglichen x-Koordinaten.'), t(xs), fehler.map(([l, fv]) => [t(l), fv]),
    H(n, `Setze y = ${n2t(w)} ein und löse die Gleichung nach x auf. Es kann zwei, eine oder keine Lösung geben.`, ['Bei y = x² + 1 und y = 10: x² = 9, also x = 3 oder x = −3.', 'Bei y = x² + 2 und y = 6: x² = 4, also x = 2 oder x = −2.'],
      art === 0 ? `Der Scheitel ist ${pt(f.d, f.e)}. Die Parabel erreicht den y-Wert ${n2t(w)} nie.` : `Die Punkte liegen gleich weit links und rechts vom Scheitel ${pt(f.d, f.e)}.`),
    { ...(n === 'F' || o.bild ? { bild: bildVon(f) } : {}), nachweis: [{ art: 'stellen', f: nf(f), y: n2t(w), werte: t(xs) }] });
};

// ---------- Fehlersuche ----------
// Ein Kind nennt den Scheitelpunkt. Stimmt das?
export const mUrteilScheitel = (n, zieh, o = {}) => () => {
  const f = zieh(), k = kind(), falsch = f.d === 0 ? [par(f.a, f.e, 0), 'par-d-e-vertauscht'] : wahl([[par(f.a, -f.d, f.e), 'par-scheitel-vorzeichen'], [par(f.a, f.e, f.d), 'par-d-e-vertauscht']]), stimmt = zz(1, 4) === 1;
  const g = stimmt ? f : falsch[0];
  if (!stimmt && g.d === f.d && g.e === f.e) return null;
  const S = (h) => P('S', h.d, h.e);
  const richtig = stimmt ? `Das stimmt. Der Scheitel ist ${S(f)}.` : `Das stimmt nicht. Der Scheitel ist ${S(f)}.`;
  return aw(T(n, `${k} sagt: „Die Parabel zu ${gl(f, o.form)} hat den Scheitelpunkt ${S(g)}.“`, `Beurteile die Aussage von ${k}.`),
    [opt(richtig, true), stimmt ? opt(`Das stimmt nicht. Der Scheitel ist ${P('S', -f.d, f.e)}.`, false, 'par-scheitel-vorzeichen') : opt(`Das stimmt. Der Scheitel ist ${S(g)}.`, false, falsch[1]),
      opt(`Das stimmt nicht. Der Scheitel ist ${P('S', f.e, f.d)}.`, false, 'par-d-e-vertauscht'), opt(`Das stimmt nicht. Der Scheitel ist ${P('S', f.d, -f.e)}.`, false, 'koord-vorzeichen')]
      .filter((x) => x.richtig || (!x.text.includes(S(f)) && !(x.text.startsWith('Das stimmt nicht') && x.text.includes(S(g))))),
    H(n, 'Schreibe die Klammer als (x − d). Dann ist S(d|e) der Scheitel.', ['Bei y = (x − 2)² + 1 ist S(2|1).', 'Bei y = x² − 3 ist S(0|−3).'], `Der Scheitel ist ${S(f)}.`), { nachweis: [SCHEITEL(f)] });
};
// Allgemeines Urteil: Ein Kind sagt etwas; die richtige Antwort und falsche mit Fehlvorstellung.
export const urteil = (n, satz, richtig, falsche, hilfen, extra = {}) => {
  const k = kind();
  // Auf F und G steht jeder Satz der Aussage in einer eigenen Zeile.
  const zitat = einfach(n) ? satz.split(/(?<=[.!])\s+(?=[A-ZÄÖÜ])/).join('\n') : satz;
  return aw(T(n, `${k} sagt:${einfach(n) ? '' : ' '}${einfach(n) ? '\n' : ''}„${zitat}“`, `Beurteile die Aussage von ${k}.`), [opt(richtig, true), ...falsche.filter(Boolean).map(([t, fv]) => opt(t, false, fv))], hilfen, { nachweis: [FREI('Das Urteil folgt aus der Rechnung in der richtigen Antwort.')], ...extra });
};

export { WERT, LIEGT, SCHEITEL, GLEICH, GL, BILD, KARTE, RG, AUSSAGEN, PAARE, FREI };
