// Aufgaben zu 9.5.5 „Nullstellen“ (Z1, Z2) und 9.5.6 „Schnittpunkte“ (K1, K2) nach ADR 0082.
// Z1: Nullstellen ablesen (F), bei x² + c und in der Scheitelform berechnen (G), mit der Lösungsformel und durch Ausklammern (M),
// mit Parametern und Fehlersuche (E). Eingabe im Format „loesungen“ mit den Schaltern „Nur eine Nullstelle“ und „Keine Nullstelle“.
// Z2: Anzahl der Nullstellen (Lage des Scheitels, ab M die Diskriminante) und die Gleichung aus den Nullstellen (auf E gelenkt
// y = (x − x₁)(x − x₂)). K1: Parabel und Gerade, K2: zwei Parabeln. F und G lesen ab, markieren im Bild und machen die Punktprobe; dort
// heißt der Schnittpunkt „Kreuzung“. Ab M wird gerechnet (Eingabe zweier Punkte), E nimmt den Berührpunkt dazu.
// Heftaufgaben auf M und E in Z1, Z2 und K1.

import { S as S9, H, T, Z, opt, wahl, zz, mische, n2t, kn, MINUS, pt, P, par, ger, y, gl, sf, nf, pq, koeff, ausPQ, pbild, ks, bereichFuer, NAMEN, zahl, luecken, LK, termGl,
  aw, aussagen, zuordnen, einfach, punkte, karten, nullstellen, schnittpunkte, nullstellenVon, pform, geradeLinie, istGerade,
  WERT, GL, GLEICH, BILD, FREI, NULLST, ANZAHL, SCHNITT, PARAM, LIEGT, nurGanz } from './9-5-gemeinsam.mjs';
import { bildVon, rech, urteil } from './9-5-muster.mjs';

const Z1 = '9.5.5-Z1', Z2 = '9.5.5-Z2', K1 = '9.5.6-K1', K2 = '9.5.6-K2';
const VG = 'quad-loesung-vergessen', LV = 'quad-loesung-vorzeichen', NY = 'par-nullstelle-y', NG = 'quad-negativ-geloest', DX = 'quad-durch-x-geteilt';
const PV = 'pq-vorzeichen', PH = 'pq-halbieren-vergessen', PQA = 'pq-q-addiert', DA = 'diskriminante-anzahl', SNX = 'par-schnitt-nur-x', SE = 'par-schnitt-einer', VZ = 'koord-vorzeichen', XY = 'fkt-xy-vertauscht';
const vz = (x) => (x < 0 ? MINUS : '+');
const glied = (x) => `${vz(x)} ${n2t(Math.abs(x))}`;
const gx = (p) => (p === 0 ? '' : ` ${vz(p)} ${Math.abs(p) === 1 ? '' : n2t(Math.abs(p))}x`);
const gq = (q) => (q === 0 ? '' : ` ${glied(q)}`);
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const nett = (l) => l.every((v) => Number.isFinite(v) && Math.abs(v * 4 - Math.round(v * 4)) < 1e-9);
// Parabel aus den Nullstellen r und s (a = 1, nach oben geöffnet).
const ausNull = (r, s, a = 1) => par(a, (r + s) / 2, r6(-a * ((s - r) / 2) ** 2));
const zahlenNS = (f) => nullstellenVon(f);
const wurzelNS = (p, q, halb = true) => { const h = halb ? p / 2 : p, D = h * h - q; return D < 0 ? [] : [r6(-h + Math.sqrt(D)), r6(-h - Math.sqrt(D))]; };
const textNS = (l) => (l.length === 0 ? 'keine Nullstelle' : l.length === 1 ? `die Nullstelle ${n2t(l[0])}` : `die Nullstellen ${n2t(l[0])} und ${n2t(l[1])}`);
// Typische Fehler der Lösungsformel für x² + px + q = 0.
const fehlerPQ = (p, q, ns) => [[ns.map((x) => -x), PV], [wurzelNS(p, q, false), PH], [wurzelNS(p, -q), PQA], ...(ns.length === 2 ? [[[ns[0]], VG]] : []), [[q], NY]].filter(([l]) => l.length && nett(l));

// ---------- Schnittpunkte ----------
export function schnitt(f, g) {
  const [a1, b1, c1] = koeff(f), [a2, b2, c2] = koeff(g), A = r6(a1 - a2), B = r6(b1 - b2), C = r6(c1 - c2);
  let xs;
  if (A === 0) xs = B === 0 ? (C === 0 ? null : []) : [r6(-C / B)];
  else { const D = r6(B * B - 4 * A * C); xs = D < 0 ? [] : D === 0 ? [r6(-B / (2 * A))] : [r6((-B + Math.sqrt(D)) / (2 * A)), r6((-B - Math.sqrt(D)) / (2 * A))]; }
  return xs === null ? null : xs.sort((u, v) => v - u).map((x) => [x, y(f, x)]);
}
const glT = (f) => (istGerade(f) ? `y = ${f.m === 0 ? n2t(f.b) : `${f.m === 1 ? '' : f.m === -1 ? MINUS : n2t(f.m)}x${f.b === 0 ? '' : ` ${glied(f.b)}`}`}` : gl(f));
const glN = (f) => (istGerade(f) ? glT(f) : gl(f, 'normal'));
// Bild mit zwei Schaubildern; die Kreuzungen liegen im Bild.
function zweiBild(f, g, pk, namen = [NAMEN[0], istGerade(g) ? 'g' : NAMEN[1]]) {
  const wichtig = [f, g].filter((h) => !istGerade(h)).flatMap((h) => [[h.d, h.e], [h.d - 1, y(h, h.d - 1)], [h.d + 1, y(h, h.d + 1)]]);
  const r = bereichFuer([...wichtig, ...pk]);
  return r ? pbild([[f, namen[0]], [g, namen[1]]], { r }) : null;
}
const gitterAus = (bild) => { const { art, ...rest } = bild; return rest; };
// Paare (Parabel, Gerade oder Parabel) mit Schnittpunkten auf Gitterpunkten.
function paar(n, art, anzahl = 2) {
  for (let i = 0; i < 400; i++) {
    let f, g;
    if (art === 'gerade') {
      f = n === 'F' ? par(1, zz(0, 3), zz(0, 2)) : wahl([par(1, zz(-2, 2), zz(-3, 2)), par(-1, zz(-2, 2), zz(1, 4))]);
      g = wahl([0, 0, 1, -1, 2, -2]) === 0 ? ger(0, zz(-2, 5)) : ger(wahl([1, -1, 2, -2]), zz(-3, 4));
    } else {
      f = n === 'F' ? par(1, 0, zz(0, 2)) : par(1, zz(-2, 2), zz(-3, 2));
      g = wahl([true, false]) ? par(1, zz(-2, 3), zz(-2, 4)) : par(-1, zz(-2, 2), zz(1, 5));
    }
    const pk = schnitt(f, g);
    if (!pk || pk.length !== anzahl || !pk.every(([u, v]) => Number.isInteger(u) && Number.isInteger(v))) continue;
    if (n === 'F' && pk.some(([u, v]) => u < 0 || v < 0)) continue;
    if (!zweiBild(f, g, pk)) continue;
    return [f, g, pk];
  }
  return null;
}

export function nullstellen9(S = S9) {
  // ---------- Z1 ----------
  const ablesen = (n, art = 2) => () => {
    const r = n === 'F' ? zz(0, 3) : zz(-4, 2), s = art === 1 ? r : r + wahl([2, 4, 6]), f = art === 1 ? par(1, r, 0) : ausNull(r, s);
    const ns = art === 1 ? [r] : [s, r], b = bildVon(f);
    if (!b) return null;
    return nullstellen(T(n, 'Das Bild zeigt eine Parabel.', 'Lies ihre Nullstellen ab.'), f, ns, [[[f.d], 'par-nullstelle-y'], [[y(f, 0)], NY], [ns.length === 2 ? [ns[0]] : [], VG]],
      H(n, 'Eine Nullstelle ist eine Stelle auf der x-Achse. Dort trifft die Parabel die x-Achse.', ['Trifft die Parabel die x-Achse bei 1 und bei 5, sind 1 und 5 die Nullstellen.'], `Die Parabel trifft die x-Achse bei ${ns.map(n2t).join(' und ')}.`), { bild: b });
  };
  const markieren = (n) => () => {
    const r = n === 'F' ? zz(0, 2) : zz(-4, 1), s = r + wahl([2, 4]), f = ausNull(r, s), rr = bereichFuer([[f.d, f.e], [r - 1, y(f, r - 1)], [s + 1, y(f, s + 1)], [0, y(f, 0)]]);
    if (!rr) return null;
    return punkte(T(n, `Das Bild zeigt die Parabel zu ${gl(f, 'normal')}.`, 'Markiere ihre Nullstellen auf der x-Achse.'), ks(rr, { parabeln: [pform(f)] }), [[r, 0], [s, 0]],
      [[[[0, y(f, 0)]], NY], [[[r, 0]], VG], [[[f.d, f.e]], 'par-nullstelle-y']],
      H(n, 'Die Nullstellen liegen auf der x-Achse. Dort ist y = 0.', ['Bei y = x² − 4 liegen die Nullstellen bei (2|0) und (−2|0).'], `Die Parabel trifft die x-Achse bei ${n2t(r)} und ${n2t(s)}.`), { nachweis: [NULLST(f, [s, r])] });
  };
  const tabelleNS = (n) => () => {
    const r = zz(0, 2), s = r + 2, f = ausNull(r, s), xs = [0, 1, 2, 3, 4].map((x) => x + Math.max(0, r - 1));
    return nullstellen(T(n, 'Die Tabelle gehört zur Parabel im Bild.', 'Gib die Nullstellen an.'), f, [s, r],
      [[[y(f, 0)], NY], [[s], VG]], H(n, 'An einer Nullstelle ist y = 0. Suche in der Tabelle die Stellen mit y = 0.', ['Steht unter x = 2 eine 0, ist 2 eine Nullstelle.'], `Unter x = ${n2t(r)} und x = ${n2t(s)} steht y = 0.`), { bild: bildVon(f), daten: { kopf: ['x', ...xs.map(n2t)], zeilen: [['y', ...xs.map((x) => n2t(y(f, x)))]] } });
  };
  const xQuadratC = (n, keine = false) => () => {
    const w = zz(1, 6), c = keine ? zz(1, 9) : -w * w, f = par(1, 0, c), ns = keine ? [] : [w, -w];
    return nullstellen(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Berechne ihre Nullstellen.'), f, ns, keine ? [[[Math.sqrt(c), -Math.sqrt(c)], NG], [[c], NY]] : [[[w], VG], [[c], NY], [[-c / 2, c / 2], 'pyth-verdoppelt']],
      H(n, 'Setze y = 0 und löse nach x² auf. Ziehe dann die Wurzel. Es gibt oft zwei Lösungen.', ['x² − 16 = 0, also x² = 16. Dann ist x = 4 oder x = −4.'], keine ? `x² = ${n2t(-c)}. Ein Quadrat ist nie negativ.` : `x² = ${n2t(-c)}, also x = ${w} oder x = ${MINUS}${w}.`));
  };
  const scheitelGelenkt = (n) => () => {
    const d = wahl([-3, -2, -1, 1, 2, 3]), w = zz(1, 4), f = par(1, d, -w * w), x1 = d + w, x2 = d - w;
    return luecken(Z(T(n, `Die Nullstellen von ${gl(f)} werden berechnet.`, 'Ergänze die Rechnung.'), `${sf(f)} = 0`, `${sf(par(1, d, 0))} = {{r}}`, `x ${glied(-d)} = {{w}} oder x ${glied(-d)} = ${MINUS}{{w2}}`, 'x₁ = {{x1}} und x₂ = {{x2}}'),
      { r: LK(w * w, [[-w * w, VZ]]), w: LK(w, [[w * w, 'pyth-wurzel-vergessen']]), w2: LK(w), x1: LK(x1, [[w, 'sach-schritt-vergessen'], [-x1, LV]]), x2: LK(x2, [[-w, 'sach-schritt-vergessen'], [-x2, LV]]) },
      H(n, 'Bringe die Zahl hinter der Klammer auf die andere Seite. Ziehe dann die Wurzel: Es gibt zwei Möglichkeiten.', ['(x − 1)² − 4 = 0: (x − 1)² = 4, also x − 1 = 2 oder x − 1 = −2.', '(x − 6)² − 9 = 0: (x − 6)² = 9, also x − 6 = 3 oder x − 6 = −3.'], `x = ${n2t(x1)} oder x = ${n2t(x2)}.`),
      { bild: bildVon(f), nachweis: [{ art: 'nullst', f: nf(f), werte: [n2t(x1), n2t(x2)], luecken: ['x1', 'x2'] }] });
  };
  const formelNS = (n, o = {}) => () => {
    for (;;) {
      const r = o.r ? o.r() : zz(-6, 5), s = o.s ? o.s(r) : zz(-6, 6);
      if (r === s && !o.doppelt) continue;
      const f = ausNull(r, s), [p, q] = pq(f), ns = [...new Set([r, s])].sort((u, v) => v - u);
      if (!o.ungerade && !Number.isInteger(p / 2)) continue;
      return nullstellen(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Berechne ihre Nullstellen.'), f, ns, fehlerPQ(p, q, ns),
        H(n, 'Setze y = 0. Nutze dann die Lösungsformel mit p und q.', null, `p = ${n2t(p)} und q = ${n2t(q)}. x = ${n2t(-p / 2)} ± √(${n2t((p / 2) ** 2)} ${glied(-q)}) ergibt ${ns.map(n2t).join(' und ')}.`));
    }
  };
  const ausklammernNS = (n) => () => {
    const p = wahl([-7, -6, -5, -4, -3, 3, 4, 5, 6]), a = wahl(n === 'E' ? [1, 2, -1, 0.5] : [1]), f = par(a, r6(-p / 2), r6(-a * (p / 2) ** 2)), ns = [0, -p].sort((u, v) => v - u);
    return nullstellen(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Berechne ihre Nullstellen.'), f, ns, [[[-p], DX], [[p, 0], LV], [[0], VG]],
      H(n, 'Klammere x aus. Ein Produkt ist 0, wenn einer der Faktoren 0 ist. Teile nicht durch x.', null, `${a === 1 ? '' : `${n2t(a)} · `}x · (x ${glied(p)}) = 0, also x = 0 oder x = ${n2t(-p)}.`));
  };
  const heftZ1 = (n) => () => {
    const r = n === 'M' ? zz(-6, 4) : wahl([-3.5, -2.5, -0.5, 1.5, 2.5]), s = n === 'M' ? r + wahl([2, 4, 6, 8]) : r + wahl([1, 3, 5]), f = ausNull(r, s), [p, q] = pq(f);
    if (r + s === 0 || r * s === 0) return null;
    return luecken(Z(`Im Heft: Berechne die Nullstellen von ${gl(f, 'normal')} mit der Lösungsformel.`, 'Mache mit beiden Lösungen die Probe.', 'Kontrollwert: x₁ = {{x1}} und x₂ = {{x2}} (x₁ ist die größere Lösung)'),
      { x1: LK(s, [[-s, PV], [-r, PV]]), x2: LK(r, [[-r, PV], [-s, PV]]) }, H(n, 'Setze y = 0. Lies p und q mit Vorzeichen ab.', null, `p = ${n2t(p)} und q = ${n2t(q)}.`),
      { nachweis: [{ art: 'nullst', f: nf(f), werte: [n2t(s), n2t(r)], luecken: ['x1', 'x2'] }] });
  };
  const nsScheitel = (n) => () => {
    const a = wahl(n === 'E' ? [2, -2, 0.5, -0.5, 3] : [1, -1]), d = wahl([-2, -1, 1, 2, 2.5]), w = wahl([1, 2, 3]), f = par(a, d, r6(-a * w * w)), ns = [d + w, d - w];
    return nullstellen(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Berechne ihre Nullstellen.'), f, ns, [[ns.map((x) => -x), LV], [[d + w], VG], [[d + Math.sqrt(Math.abs(f.e)), d - Math.sqrt(Math.abs(f.e))], 'sach-schritt-vergessen']].filter(([l]) => nett(l)),
      H(n, 'Setze y = 0. Bringe e auf die andere Seite, teile durch a und ziehe die Wurzel.', null, `(x ${glied(-d)})² = ${n2t(w * w)}, also x = ${ns.map(n2t).join(' oder x = ')}.`));
  };
  const urteilNS = (n, art) => () => {
    if (art === 'vergessen') {
      const w = zz(2, 7), f = par(1, 0, -w * w);
      return urteil(n, `Die Parabel zu ${gl(f)} hat nur die Nullstelle ${w}.`, `Das stimmt nicht. Auch (${MINUS}${w})² = ${w * w}. Die Nullstellen sind ${w} und ${MINUS}${w}.`,
        [['Das stimmt.', VG], [`Das stimmt nicht. Die Nullstelle ist ${MINUS}${w * w}.`, NY]], H(n, 'Ein Quadrat ist auch bei einer negativen Zahl positiv.', ['(−3)² = 9.'], `(${MINUS}${w})² = ${w * w}.`), { nachweis: [NULLST(f, [w, -w])] });
    }
    if (art === 'durchx') {
      const k = zz(2, 7), f = par(1, k / 2, -(k * k) / 4);
      return urteil(n, `Bei ${gl(f, 'normal')} setze ich y = 0. Ich teile x² = ${k}x durch x und erhalte die Nullstelle ${k}.`, `Das stimmt nicht. Auch x = 0 ist eine Nullstelle, denn 0² ${MINUS} ${k} · 0 = 0.`,
        [['Das stimmt.', DX], [`Das stimmt nicht. Die Nullstellen sind ${k} und ${MINUS}${k}.`, LV]], H(n, 'Teile nie durch x, denn x kann 0 sein. Klammere x aus.'), { nachweis: [NULLST(f, [k, 0])] });
    }
    const r = zz(1, 5), s = r + zz(1, 4), f = ausNull(r, s), [p, q] = pq(f);
    return urteil(n, `Bei ${gl(f, 'normal')} ist p = ${n2t(-p)}. Also sind die Nullstellen ${MINUS}${s} und ${MINUS}${r}.`, `Das stimmt nicht. p ist ${n2t(p)}, das Minus gehört dazu. Die Nullstellen sind ${n2t(s)} und ${n2t(r)}.`,
      [['Das stimmt.', PV], [`Das stimmt nicht. Die Nullstelle ist ${n2t(q)}.`, NY]], H(n, 'Lies p mit seinem Vorzeichen ab. Mache die Probe.'), { nachweis: [NULLST(f, [s, r])] });
  };
  const qUndZweite = (n) => () => {
    const r = wahl([-3, -2, -1, 1, 2, 3]), p = wahl([-5, -3, -1, 1, 3, 5]), s = -p - r, q = r * s, f = ausPQ(p, q);
    if (r === s || s === 0) return null;
    return luecken(Z(T(n, `Die Parabel y = x²${gx(p)} + q hat die Nullstelle ${n2t(r)}.`, 'Bestimme q und die zweite Nullstelle.'), 'q = {{q}}', 'zweite Nullstelle: {{s}}'),
      { q: LK(q, [[-q, VZ], [-r * r - p * r, VZ]]), s: LK(s, [[-s, LV], [p - r, PV]]) }, H(n, 'Setze die Nullstelle für x ein und y = 0. Rechne q aus. Nutze dann die Lösungsformel oder den Satz von Vieta.'),
      { nachweis: [{ art: 'pq', f: nf(f), was: 'q', luecke: 'q' }, WERT(f, r, 0, null), WERT(f, s, 0, { luecke: 's' }, 'x')] });
  };
  const aussagenZ1 = (n) => () => {
    const f = ausNull(wahl([-3, -1]), wahl([1, 3, 5])), [s, r] = zahlenNS(f);
    const liste = mische([
      ['Die Nullstellen liegen gleich weit links und rechts vom Scheitel.', true],
      ['Eine Parabel y = x² + px + q mit q < 0 hat immer zwei Nullstellen.', true],
      ...(s === -r ? [] : [[`Die Parabel zu ${gl(f, 'normal')} hat die Nullstellen ${n2t(-s)} und ${n2t(-r)}.`, false, LV]]),
      ['Eine Parabel y = x² + px hat immer die Nullstelle 0.', true],
      ...([s, r].includes(y(f, 0)) ? [] : [[`Die Parabel zu ${gl(f, 'normal')} hat die Nullstelle ${n2t(y(f, 0))}.`, false, NY]]),
    ]).slice(0, 4);
    if (liste.every(([, w]) => w)) return null;
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Denke an die Symmetrie der Parabel. Ist q < 0, liegt der Punkt (0|q) unter der x-Achse.'), { nachweis: [NULLST(f, [s, r]), FREI('Ist q < 0, liegt (0|q) unter der x-Achse; die Parabel ist nach oben geöffnet.')] });
  };
  S(Z1, 'F', [ablesen('F'), markieren('F'), ablesen('F', 1), ablesen('F'), tabelleNS('F'), markieren('F')]);
  S(Z1, 'G', [xQuadratC('G'), ablesen('G'), scheitelGelenkt('G'), markieren('G'), xQuadratC('G', true), urteilNS('G', 'vergessen')]);
  S(Z1, 'M', [formelNS('M'), ausklammernNS('M'), heftZ1('M'), formelNS('M', { r: () => zz(-4, 4), s: (r) => r + wahl([1, 3, 5]), ungerade: true }), nsScheitel('M'), urteilNS('M', 'formel')]);
  S(Z1, 'E', [formelNS('E', { r: () => wahl([-3.5, -1.5, 0.5, 2.5]), s: (r) => r + wahl([1, 2, 4]), ungerade: true }), qUndZweite('E'), heftZ1('E'), urteilNS('E', 'durchx'), nsScheitel('E'), aussagenZ1('E')]);

  // ---------- Z2 ----------
  const ANZ = ['Keine Nullstelle', 'Genau eine Nullstelle', 'Zwei Nullstellen'];
  const anzahlWahl = (n, zieh, o = {}) => () => {
    const f = zieh(), k = zahlenNS(f).length;
    if (n === 'F' && (f.d < 0 || f.e < -4)) return null;
    return aw(T(n, o.bild ? 'Das Bild zeigt eine Parabel.' : `Eine Parabel hat die Gleichung ${gl(f, o.form)}.`, 'Kreuze an, wie viele Nullstellen sie hat.'), ANZ.map((t, i) => opt(`${t}.`, i === k, i === k ? undefined : i === 0 && k === 2 ? NG : DA)),
      H(n, o.tipp ?? 'Prüfe, wo der Scheitel liegt und ob die Parabel nach oben oder nach unten geöffnet ist.', ['Scheitel (1|−2), nach oben geöffnet: zwei Nullstellen.'], `Der Scheitel ist ${P('S', f.d, f.e)}.`), { ...(o.bild ? { bild: bildVon(f) } : {}), nachweis: [ANZAHL(f, k)] });
  };
  const zF = () => par(1, zz(0, 3), wahl([-4, -1, 0, 0, 1, 2]));
  const zG = (a) => () => par(a ?? wahl([1, -1]), zz(-3, 3), wahl([-4, -2, 0, 1, 3]));
  const kartenAnz = (n) => () => {
    const k = wahl([0, 1, 2]), fs = [0, 1, 2].map((i) => par(1, zz(-2, 2) + (n === 'F' ? 2 : 0), i === 0 ? zz(1, 3) : i === 1 ? 0 : -zz(1, 4)));
    const r = bereichFuer(fs.flatMap((f) => [[f.d, f.e], [f.d - 1, y(f, f.d - 1)], [f.d + 1, y(f, f.d + 1)]]));
    if (!r) return null;
    return karten(T(n, `Kreuze die Parabel mit ${['keiner Nullstelle', 'genau einer Nullstelle', 'zwei Nullstellen'][k]} an.`), fs.map((f, i) => [bildVon(f, { r }), i === k, i === k ? undefined : DA]),
      H(n, 'Zähle, wie oft die Parabel die x-Achse trifft.', ['Trifft die Parabel die x-Achse nur im Scheitel, gibt es genau eine Nullstelle.']), { nachweis: [...fs.map((f, i) => ({ ...ANZAHL(f, i), karte: i === k }))] });
  };
  const zuordnenAnz = (n) => () => {
    const fs = mische([par(1, zz(-2, 2) + (n === 'F' ? 2 : 0), zz(1, 3)), par(1, zz(-2, 2) + (n === 'F' ? 2 : 0), 0), par(n === 'F' ? 1 : wahl([1, -1]), zz(-2, 2) + (n === 'F' ? 2 : 0), -zz(1, 3))]);
    if (fs[2] && fs.some((f, i) => fs.findIndex((g) => nf(g) === nf(f)) !== i)) return null;
    const b = pbild(fs.map((f, i) => [f, NAMEN[i]]));
    if (!b) return null;
    const anz = (f) => ANZ[zahlenNS(f).length];
    return zuordnen(T(n, 'Das Bild zeigt drei Parabeln.', 'Ordne jeder Parabel die Anzahl ihrer Nullstellen zu.'), fs.map((f, i) => [`Parabel ${NAMEN[i]}`, anz(f)]),
      H(n, 'Zähle bei jeder Parabel, wie oft sie die x-Achse trifft.', ['Trifft eine Parabel die x-Achse zweimal, hat sie zwei Nullstellen.'], 'Prüfe zuerst, ob der Scheitel über, auf oder unter der x-Achse liegt.'), { bild: b, nachweis: fs.map((f, i) => BILD(f, NAMEN[i])) });
  };
  const urteilAnz = (n) => () => {
    const f = par(-1, wahl([-2, 1, 2]), wahl([-3, -2, -1]));
    return urteil(n, `Der Scheitel von ${gl(f)} liegt unter der x-Achse. Also hat die Parabel zwei Nullstellen.`, 'Das stimmt nicht. Die Parabel ist nach unten geöffnet. Sie hat keine Nullstelle.',
      [['Das stimmt.', DA], ['Das stimmt nicht. Der Scheitel liegt auf der x-Achse. Sie hat genau eine Nullstelle.', DA]], H(n, 'Prüfe, wohin die Parabel vom Scheitel aus geht.', ['Scheitel (1|5), nach oben geöffnet: Die Parabel trifft die x-Achse nie.', 'Scheitel (1|−5), nach unten geöffnet: Die Parabel trifft die x-Achse nie.']), { nachweis: [ANZAHL(f, 0)] });
  };
  const diskriminante = (n, frage = 'anzahl') => () => {
    const p = wahl([-8, -6, -4, -2, 2, 4, 6, 8]), D = wahl([-3, -1, 0, 0, 2, 5]), q = (p / 2) ** 2 - D, f = ausPQ(p, q), k = D < 0 ? 0 : D === 0 ? 1 : 2;
    return aw(T(n, `Eine Parabel hat die Gleichung y = x²${gx(p)}${gq(q)}.`, 'Bestimme mit der Diskriminante die Anzahl der Nullstellen.'), ANZ.map((t, i) => opt(`${t}, denn (p : 2)² − q = ${n2t(D)}.`.replace(/, denn .*/, i === k ? `, denn (p : 2)² − q = ${n2t(D)}.` : '.'), i === k, i === k ? undefined : DA)),
      H(n, 'Rechne (p : 2)² − q aus. Ist das positiv, gibt es zwei Nullstellen, bei 0 eine, sonst keine.', null, `(${n2t(p)} : 2)² − ${kn(q)} = ${n2t(D)}.`), { nachweis: [ANZAHL(f, k)] });
  };
  const ausNullstellen = (n, art) => () => {
    const r = zz(-5, 2), s = r + zz(1, 6), f = ausNull(r, s), [p, q] = pq(f);
    if (r * s === 0) return null;
    if (art === 'faktor') return luecken(Z(T(n, `Eine Normalparabel hat die Nullstellen ${n2t(r)} und ${n2t(s)}.`, 'Ergänze ihre Gleichung.'), `y = (x ${vz(-s)} {{a}})(x ${vz(-r)} {{b}})`),
      { a: LK(Math.abs(s), [[Math.abs(r), LV]]), b: LK(Math.abs(r), [[Math.abs(s), LV]]) }, H(n, 'Zu jeder Nullstelle x₁ gehört ein Faktor (x − x₁). Für x = x₁ wird er 0.'), { nachweis: [{ art: 'gl', f: nf(f), zeile: `y = (x ${vz(-s)} {{a}})(x ${vz(-r)} {{b}})` }] });
    return termGl(T(n, `Eine Normalparabel hat die Nullstellen ${n2t(r)} und ${n2t(s)}.`, `Gib ihre Gleichung in der ${art === 'normal' ? 'Normalform' : 'Scheitelform'} an.`), f,
      [[ausNull(-r, -s), LV], [par(1, f.d, 0), 'par-nullstelle-y'], [ausPQ(r + s, r * s), PV]], H(n, art === 'normal' ? 'Schreibe y = (x − x₁)(x − x₂) und multipliziere aus.' : 'Der Scheitel liegt in der Mitte zwischen den Nullstellen. Bestimme e mit einer Nullstelle.'),
      { ...(art === 'normal' ? { form: 'normal' } : {}), nachweis: [NULLST(f, [s, r])] });
  };
  const nachObenSchieben = (n) => () => {
    const f = par(wahl([1, 2, 0.5]), wahl([-2, -1, 1, 3]), wahl([-6, -4.5, -3, -2.5, -1]));
    return zahl(T(n, `Eine Parabel hat die Gleichung ${gl(f)}.`, 'Bestimme, um wie viel du sie nach oben verschieben musst. Danach soll sie genau eine Nullstelle haben.'), -f.e,
      [[f.e, VZ], [-f.d, 'par-d-e-vertauscht']], H(n, 'Bei genau einer Nullstelle liegt der Scheitel auf der x-Achse.'), { nachweis: [SCHEITELN(f)] });
  };
  const SCHEITELN = (f) => ({ art: 'scheitel', f: nf(f), x: n2t(f.d), y: n2t(f.e) });
  const heftZ2 = (n) => () => {
    if (n === 'M') {
      const p = wahl([-6, -4, 4, 6, 8]), D = wahl([-2, 3, 5]), q = (p / 2) ** 2 - D, f = ausPQ(p, q);
      return luecken(Z(`Im Heft: Untersuche mit der Diskriminante, wie viele Nullstellen die Parabel y = x²${gx(p)}${gq(q)} hat.`, 'Skizziere die Parabel mit ihrem Scheitel.', 'Kontrollwert: (p : 2)² − q = {{D}}'),
        { D: LK(D, [[(p / 2) ** 2 + q, PQA], [p * p - q, PH]]) }, H(n, 'Lies p und q mit Vorzeichen ab.', null, `(${n2t(p / 2)})² − ${kn(q)} = ${n2t(D)}.`), { nachweis: [ANZAHL(f, D < 0 ? 0 : 2), { art: 'diskriminante', f: nf(f), luecke: 'D' }] });
    }
    const r = zz(-4, 0), s = r + wahl([2, 4]), a = wahl([0.5, -0.5, 2, -2]), x0 = s + 1, f = par(a, (r + s) / 2, r6(-a * ((s - r) / 2) ** 2)), w = y(f, x0);
    return luecken(Z(`Im Heft: Eine Parabel hat die Nullstellen ${n2t(r)} und ${n2t(s)} und geht durch ${P('P', x0, w)}.`, 'Stelle ihre Gleichung in der Form y = a(x − x₁)(x − x₂) auf und bestimme a.', 'Kontrollwert: a = {{a}}'),
      { a: LK(a, [[-a, VZ], [w, 'sach-schritt-vergessen']]) }, H(n, 'Setze die Nullstellen ein und dann den Punkt P.'), { nachweis: [NULLST(f, [s, r]), WERT(f, x0, w, null), PARAM(f, 'a')] });
  };
  const bereichQ = (n) => () => {
    const p = wahl([-8, -6, -4, 4, 6, 10]), g = (p / 2) ** 2, k = wahl([0, 1, 2]);
    const t = [`q > ${n2t(g)}`, `q = ${n2t(g)}`, `q < ${n2t(g)}`];
    return aw(T(n, `Die Parabel y = x²${gx(p)} + q soll ${['keine Nullstelle', 'genau eine Nullstelle', 'zwei Nullstellen'][k]} haben.`, 'Kreuze an, für welche q das gilt.'),
      t.map((x, i) => opt(x, i === k, i === k ? undefined : DA)).concat(opt(`q < ${n2t(-g)}`, false, PQA)),
      H(n, 'Die Diskriminante ist (p : 2)² − q. Vergleiche sie mit 0.'), { nachweis: [FREI(`(p : 2)² − q mit (p : 2)² = ${n2t(g)}.`)] });
  };
  const aussagenZ2 = (n) => () => {
    const liste = mische([
      ['Eine nach oben geöffnete Parabel mit dem Scheitel über der x-Achse hat keine Nullstelle.', true],
      ['Ist die Diskriminante 0, hat die Parabel keine Nullstelle.', false, DA],
      ['Eine Parabel hat höchstens zwei Nullstellen.', true],
      ['Hat eine Normalparabel die Nullstellen 2 und 6, so hat sie die Gleichung y = (x + 2)(x + 6).', false, LV],
      ['Eine Parabel mit genau einer Nullstelle berührt die x-Achse im Scheitel.', true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Skizziere zu jeder Aussage eine passende Parabel.'), { nachweis: [FREI('Lage des Scheitels, Diskriminante und Faktoren (x − x₁)(x − x₂).')] });
  };
  S(Z2, 'F', [anzahlWahl('F', zF, { bild: true, tipp: 'Zähle, wie oft die Parabel die x-Achse trifft.' }), kartenAnz('F'), anzahlWahl('F', () => par(1, zz(0, 3), zz(1, 3)), { bild: true, tipp: 'Zähle, wie oft die Parabel die x-Achse trifft.' }), anzahlWahl('F', zF, { bild: true, tipp: 'Zähle, wie oft die Parabel die x-Achse trifft.' }), zuordnenAnz('F'), anzahlWahl('F', () => par(1, zz(1, 3), -zz(1, 4)), { bild: true, tipp: 'Zähle, wie oft die Parabel die x-Achse trifft.' })]);
  S(Z2, 'G', [anzahlWahl('G', zG(1)), anzahlWahl('G', () => par(1, 0, wahl([-9, -4, -1, 0, 1, 4])), { bild: true }), anzahlWahl('G', zG(-1)), kartenAnz('G'), zuordnenAnz('G'), urteilAnz('G')]);
  S(Z2, 'M', [diskriminante('M'), ausNullstellen('M', 'scheitel'), heftZ2('M'), anzahlWahl('M', () => par(wahl([2, -2, 0.5, -0.5]), wahl([-2, 1, 3]), wahl([-3, 0, 2]))), nachObenSchieben('M'), urteilAnz('M')]);
  S(Z2, 'E', [ausNullstellen('E', 'faktor'), bereichQ('E'), heftZ2('E'), urteilAnz('E'), ausNullstellen('E', 'normal'), aussagenZ2('E')]);

  // ---------- K1 und K2 ----------
  const W = (art) => (art === 'gerade' ? 'die Gerade g' : `die Parabel ${NAMEN[1]}`);
  const markiereKreuzungen = (n, art, anzahl = 2) => () => {
    const z = paar(n, art, anzahl);
    if (!z) return null;
    const [f, g, pk] = z, b = zweiBild(f, g, pk);
    return punkte(T(n, `Das Bild zeigt die Parabel ${NAMEN[0]} und ${W(art)}.`, 'Markiere alle Kreuzungen.'), gitterAus(b), pk, [[[pk[0]], SE], [pk.map(([u, v]) => [v, u]), XY]].filter(([l]) => l.every(([u, v]) => Number.isInteger(u) && Number.isInteger(v))),
      H(n, 'Eine Kreuzung liegt auf beiden Linien. Suche die Punkte, an denen sie sich treffen.', ['Treffen sich die Linien bei (1|2) und (3|4), sind das die Kreuzungen.'], `Die Kreuzungen sind ${pk.map(([u, v]) => pt(u, v)).join(' und ')}.`), { nachweis: [SCHNITT(f, g, pk)] });
  };
  const kreuzungAblesen = (n, art) => () => {
    const z = paar(n, art, 2);
    if (!z) return null;
    const [f, g, pk] = z, b = zweiBild(f, g, pk), [[x1, y1], [x2, y2]] = [...pk].sort((u, v) => u[0] - v[0]);
    return luecken(Z(T(n, `Das Bild zeigt die Parabel ${NAMEN[0]} und ${W(art)}.`, 'Lies die Koordinaten der beiden Kreuzungen ab.', 'Schreibe die Kreuzung mit dem kleineren x-Wert zuerst.'), 'K₁({{x1}}|{{y1}}) und K₂({{x2}}|{{y2}})'),
      { x1: LK(x1, [[y1, XY]]), y1: LK(y1, [[x1, XY]]), x2: LK(x2, [[y2, XY]]), y2: LK(y2, [[x2, XY]]) },
      H(n, 'Lies zuerst den x-Wert auf der x-Achse ab, dann den y-Wert.', ['Die Kreuzung bei 2 nach rechts und 4 nach oben ist K(2|4).'], `Die Kreuzungen sind ${pt(x1, y1)} und ${pt(x2, y2)}.`),
      { bild: b, nachweis: [{ ...SCHNITT(f, g, pk), luecken: [['x1', 'y1'], ['x2', 'y2']] }] });
  };
  const kreuzungProbe = (n, art) => () => {
    const z = paar(n, art, 2);
    if (!z) return null;
    const [f, g, pk] = z, echt = wahl([true, false]), [u, v0] = pk[0], v = echt ? v0 : v0 + wahl([-1, 1]), drauf = (h) => y(h, u) === v;
    if (n === 'F' && v < 0) return null;
    const satz = (h) => `${istGerade(h) ? 'g' : NAMEN[1]}: ${rechG(h, u)} = ${n2t(y(h, u))}`;
    const richtig = echt ? `Ja. ${NAMEN[0]}: ${rech(f, u)} = ${n2t(y(f, u))} und ${satz(g)}.` : `Nein. ${NAMEN[0]}: ${rech(f, u)} = ${n2t(y(f, u))}.`;
    const falsche = [echt ? [`Nein. Der Punkt liegt nur auf ${NAMEN[0]}.`, 'lgs-nur-eine-gleichung'] : [`Ja. ${satz(g)}.`, 'lgs-nur-eine-gleichung'], [echt ? `Nein. ${rech(f, v)} = ${n2t(y(f, v))}.` : `Ja. ${rech(f, v)} = ${n2t(y(f, v))}.`, XY]];
    return aw(T(n, `Die Parabel ${NAMEN[0]} hat die Gleichung ${glT(f)}.`, `${istGerade(g) ? 'Die Gerade g' : `Die Parabel ${NAMEN[1]}`} hat die Gleichung ${glT(g)}.`, `Der Punkt ${P('K', u, v)} soll eine Kreuzung sein.`, 'Prüfe das mit einer Rechnung.'),
      [opt(richtig, true), ...falsche.map(([t, fv]) => opt(t, false, fv))], H(n, 'Eine Kreuzung liegt auf beiden Linien. Setze den Punkt in beide Gleichungen ein.', ['K(1|2), y = x² + 1 und y = x + 1: 1² + 1 = 2 und 1 + 1 = 2.', 'K(3|10), y = x² + 1 und y = 3x + 1: 3² + 1 = 10 und 3 · 3 + 1 = 10.']),
      { bild: zweiBild(f, g, pk), nachweis: [LIEGT(f, u, v, drauf(f)), LIEGT(g, u, v, drauf(g))] });
  };
  const rechG = (h, x) => (istGerade(h) ? (h.m === 0 ? n2t(h.b) : `${h.m === 1 ? '' : h.m === -1 ? MINUS : `${n2t(h.m)} · `}${kn(x)}${h.b === 0 ? '' : ` ${glied(h.b)}`}`) : rech(h, x));
  const anzahlKreuz = (n, art) => () => {
    const k = wahl([0, 1, 2]), z = paar(n === 'F' ? 'G' : n, art, k);
    if (!z) return null;
    const [f, g, pk] = z, b = zweiBild(f, g, pk.length ? pk : [[f.d, f.e]]);
    if (!b) return null;
    const W2 = ['Keine Kreuzung', 'Genau eine Kreuzung', 'Zwei Kreuzungen'];
    return aw(T(n, `Das Bild zeigt die Parabel ${NAMEN[0]} und ${W(art)}.`, 'Kreuze an, wie viele Kreuzungen es gibt.'), W2.map((t, i) => opt(`${t}.`, i === k, i === k ? undefined : i < k ? SE : 'lgs-nur-eine-gleichung')),
      H(n, 'Zähle die Punkte, an denen sich die beiden Linien treffen.', ['Treffen sich die Linien zweimal, gibt es zwei Kreuzungen.']), { bild: b, nachweis: [SCHNITT(f, g, pk)] });
  };
  const urteilKreuz = (n, art) => () => {
    const z = paar('G', art, 2);
    if (!z) return null;
    const [f, g, pk] = z, [u, v] = pk[0], k = kindName();
    return urteil(n, `Die Linien haben nur eine Kreuzung, nämlich ${P('K', u, v)}.`, `Das stimmt nicht. Auch ${P('K', pk[1][0], pk[1][1])} liegt auf beiden Linien.`,
      [['Das stimmt.', SE], pk[1][0] === pk[1][1] ? null : [`Das stimmt nicht. Die zweite Kreuzung ist ${P('K', pk[1][1], pk[1][0])}.`, XY]], H(n, 'Setze die Gleichungen gleich oder mache für weitere Punkte die Probe. Es kann zwei Kreuzungen geben.', ['y = x² und y = 9 kreuzen sich bei K(3|9) und bei K(−3|9).']),
      { bild: zweiBild(f, g, pk), nachweis: [SCHNITT(f, g, pk)] });
  };
  const kindName = () => '';
  // Ab M: rechnen. zieh liefert [f, g] mit nett lesbaren Schnittpunkten.
  const rechnePaar = (n, zieh, o = {}) => () => {
    const z = zieh();
    if (!z) return null;
    const [f, g] = z, pk = schnitt(f, g);
    if (!pk || (o.anzahl != null && pk.length !== o.anzahl) || !pk.every(([u, v]) => nett([u, v]))) return null;
    const gG = istGerade(g), [A, B, C] = koeff(f).map((c, i) => r6(c - koeff(g)[i]));
    const fehler = [[pk.map(([u]) => [u, u]), SNX], [pk.map(([u, v]) => [u, -v]), VZ], [pk.map(([u]) => [-u, y(f, -u)]), PV]].filter(([l]) => l.every(nett) && l.length);
    return schnittpunkte(T(n, `Die Parabel ${NAMEN[0]} hat die Gleichung ${glN(f)}.`, `${gG ? 'Die Gerade g' : `Die Parabel ${NAMEN[1]}`} hat die Gleichung ${glN(g)}.`, 'Berechne alle Schnittpunkte.'), f, g, pk, fehler,
      H(n, 'Setze die beiden rechten Seiten gleich und bringe alles auf eine Seite. Setze jede Lösung in eine Gleichung ein.', null, `${A === 0 ? '' : `${A === 1 ? '' : n2t(A)}x²`}${A === 0 ? (B === 0 ? '' : `${B === 1 ? '' : B === -1 ? MINUS : n2t(B)}x`) : gx(B)}${gq(C)} = 0 ergibt ${pk.length ? pk.map(([u]) => `x = ${n2t(u)}`).join(' und ') : 'keine Lösung'}.`.replace(/^ \+ /, '').replace(/^ − /, MINUS)),
      o.extra ?? {});
  };
  const zPG = (n) => () => { const f = n === 'E' ? par(wahl([1, -1, 0.5, 2]), zz(-2, 2), zz(-3, 3)) : par(1, zz(-2, 2), zz(-3, 2)); return [f, ger(wahl([-2, -1, 1, 2, 3, 0.5]), zz(-4, 5))]; };
  const zPH = () => [par(1, zz(-2, 2), zz(-4, 2)), ger(0, zz(-3, 6))];
  const zPP = (n, art) => () => (art === 'gleich' ? [par(1, zz(-3, 3), zz(-3, 3)), par(1, zz(-3, 3), zz(-3, 3))] : [par(1, zz(-2, 2), zz(-4, 1)), par(n === 'E' ? wahl([-1, 2, 0.5]) : -1, zz(-2, 2), zz(1, 5))]);
  const heftK1 = (n) => () => {
    for (let i = 0; i < 200; i++) {
      const [f, g] = zPG(n)(), pk = schnitt(f, g);
      if (!pk || pk.length !== 2 || !pk.every(([u, v]) => Number.isInteger(u) && Number.isInteger(v))) continue;
      const [[x1, y1], [x2, y2]] = pk;
      return luecken(Z(`Im Heft: Berechne die Schnittpunkte der Parabel ${glN(f)} mit der Geraden ${glN(g)}.`, 'Zeichne zur Kontrolle beide Schaubilder in ein Koordinatensystem.', 'Kontrollwert: S₁({{x1}}|{{y1}}) und S₂({{x2}}|{{y2}}) mit x₁ > x₂'),
        { x1: LK(x1, [[-x1, PV]]), y1: LK(y1, [[x1, SNX]]), x2: LK(x2, [[-x2, PV]]), y2: LK(y2, [[x2, SNX]]) }, H(n, 'Setze gleich, bringe alles auf eine Seite und löse die quadratische Gleichung. Setze dann ein.'),
        { nachweis: [{ ...SCHNITT(f, g, pk), luecken: [['x1', 'y1'], ['x2', 'y2']] }] });
    }
    return null;
  };
  const urteilNurX = (n, art) => () => {
    for (let i = 0; i < 200; i++) {
      const [f, g] = art === 'gerade' ? zPG('M')() : zPP('M', 'auf')(), pk = schnitt(f, g);
      if (!pk || pk.length !== 2 || !pk.every(([u, v]) => Number.isInteger(u) && Number.isInteger(v)) || pk.some(([u, v]) => u === v)) continue;
      return urteil(n, `Die Schnittpunkte von ${NAMEN[0]}: ${glN(f)} und ${art === 'gerade' ? 'g' : NAMEN[1]}: ${glN(g)} sind ${pk.map(([u]) => n2t(u)).join(' und ')}.`,
        `Das stimmt nicht. Das sind nur die x-Werte. Die Schnittpunkte sind ${pk.map(([u, v]) => pt(u, v)).join(' und ')}.`,
        [['Das stimmt.', SNX], [`Das stimmt nicht. Das sind nur die x-Werte. Die Schnittpunkte sind ${pk.map(([u]) => pt(u, u)).join(' und ')}.`, SNX]], H(n, 'Ein Schnittpunkt hat zwei Koordinaten. Setze jeden x-Wert ein.'), { nachweis: [SCHNITT(f, g, pk)] });
    }
    return null;
  };
  const beruehrB = (n) => () => {
    const m = wahl([-4, -2, 2, 4, 6]), c = wahl([-2, 0, 1, 3]), b = r6(c - (m * m) / 4), f = par(1, 0, c), g = ger(m, b);
    return zahl(T(n, `Die Gerade y = ${m === 1 ? '' : n2t(m)}x + b soll die Parabel ${gl(f)} berühren.`, 'Bestimme b.'), b, [[c + (m * m) / 4, PQA], [c - m * m, PH], [c, 'par-q-scheitel']],
      H(n, 'Setze gleich und bringe alles auf eine Seite. Bei einem Berührpunkt gibt es genau eine Lösung: Die Diskriminante ist 0.'), { nachweis: [SCHNITT(f, g, schnitt(f, g)), { art: 'beruehrt', f: nf(f), g: nf(g) }] });
  };
  const aussagenK = (n, art) => () => {
    const liste = mische(art === 'gerade' ? [
      ['Eine Gerade und eine Parabel haben höchstens zwei Schnittpunkte.', true],
      ['Berührt eine Gerade eine Parabel, gibt es genau einen gemeinsamen Punkt.', true],
      ['Jede Gerade schneidet jede Parabel.', false, 'diskriminante-anzahl'],
      ['Beim Gleichsetzen bekommt man die Schnittpunkte mit beiden Koordinaten.', false, SNX],
      ['Eine senkrechte Gerade schneidet eine Parabel genau einmal.', true],
    ] : [
      ['Zwei Normalparabeln mit verschiedenen Scheiteln haben höchstens einen Schnittpunkt.', true],
      ['Zwei verschobene Normalparabeln y = x² + c schneiden sich immer.', false, 'diskriminante-anzahl'],
      ['Eine nach oben und eine nach unten geöffnete Parabel können zwei Schnittpunkte haben.', true],
      ['Haben zwei Parabeln dieselbe Form, fällt beim Gleichsetzen x² weg.', true],
      ['Zwei Parabeln haben immer zwei Schnittpunkte.', false, SE],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Skizziere zu jeder Aussage ein Beispiel oder ein Gegenbeispiel.'), { nachweis: [FREI('Gleichsetzen ergibt eine quadratische oder lineare Gleichung mit höchstens zwei Lösungen.')] });
  };
  S(K1, 'F', [markiereKreuzungen('F', 'gerade'), kreuzungProbe('F', 'gerade'), kreuzungAblesen('F', 'gerade'), markiereKreuzungen('F', 'gerade'), anzahlKreuz('F', 'gerade'), markiereKreuzungen('F', 'gerade', 1)]);
  S(K1, 'G', [markiereKreuzungen('G', 'gerade'), kreuzungProbe('G', 'gerade'), kreuzungAblesen('G', 'gerade'), markiereKreuzungen('G', 'gerade', 1), anzahlKreuz('G', 'gerade'), urteilKreuz('G', 'gerade')]);
  S(K1, 'M', [rechnePaar('M', zPG('M'), { anzahl: 2 }), rechnePaar('M', zPG('M')), heftK1('M'), rechnePaar('M', zPH, { anzahl: 2 }), rechnePaar('M', zPG('M'), { anzahl: 0 }), urteilNurX('M', 'gerade')]);
  S(K1, 'E', [rechnePaar('E', zPG('E'), { anzahl: 2 }), rechnePaar('E', zPG('E'), { anzahl: 1 }), heftK1('E'), urteilNurX('E', 'gerade'), beruehrB('E'), aussagenK('E', 'gerade')]);
  S(K2, 'F', [markiereKreuzungen('F', 'parabel', 1), kreuzungProbe('F', 'parabel'), markiereKreuzungen('F', 'parabel'), kreuzungAblesen('F', 'parabel'), anzahlKreuz('F', 'parabel'), markiereKreuzungen('F', 'parabel')]);
  S(K2, 'G', [markiereKreuzungen('G', 'parabel'), kreuzungProbe('G', 'parabel'), kreuzungAblesen('G', 'parabel'), markiereKreuzungen('G', 'parabel', 1), anzahlKreuz('G', 'parabel'), urteilKreuz('G', 'parabel')]);
  S(K2, 'M', [rechnePaar('M', zPP('M', 'gleich'), { anzahl: 1 }), rechnePaar('M', zPP('M', 'auf'), { anzahl: 2 }), rechnePaar('M', zPP('M', 'auf')), rechnePaar('M', zPP('M', 'gleich')), rechnePaar('M', () => { const c = zz(-3, 2); return [par(1, 0, c), par(1, 0, c + zz(1, 4))]; }, { anzahl: 0 }), urteilNurX('M', 'parabel')]);
  S(K2, 'E', [rechnePaar('E', zPP('E', 'auf'), { anzahl: 2 }), rechnePaar('E', zPP('E', 'auf'), { anzahl: 1 }), rechnePaar('E', zPP('E', 'auf')), urteilNurX('E', 'parabel'), rechnePaar('E', zPP('E', 'gleich'), { anzahl: 1 }), aussagenK('E', 'parabel')]);
  // Klasse 10 Kapitel 5 (ADR 0090) nutzt die Muster weiter: nullstellen9(() => {}) liefert sie, ohne Aufgaben zu erzeugen.
  return { ANZ, SCHEITELN, W, ablesen, anzahlKreuz, anzahlWahl, ausNullstellen, ausklammernNS, aussagenK, aussagenZ1, aussagenZ2, bereichQ, beruehrB, diskriminante, formelNS, heftK1, heftZ1, heftZ2, kartenAnz, kindName, kreuzungAblesen, kreuzungProbe, markiereKreuzungen, markieren, nachObenSchieben, nsScheitel, qUndZweite, rechG, rechnePaar, scheitelGelenkt, tabelleNS, urteilAnz, urteilKreuz, urteilNS, urteilNurX, xQuadratC, zF, zG, zPG, zPH, zPP, zuordnenAnz };
}
