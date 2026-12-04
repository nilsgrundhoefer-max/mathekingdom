// Klasse 8, Kapitel 4 (ADR 0071): 4.3 Gleichsetzungsverfahren (K1, K2), 4.4 Einsetzungsverfahren (N1, N2) und
// 4.5 Additionsverfahren (A1, A2). Das erste Lernziel wendet das Verfahren direkt an, das zweite formt erst um und löst Sachaufgaben.
// Der Rechenweg ist geführt: In Zeile 1 der Umformungskette steht die Gleichung, die beim Gleichsetzen, Einsetzen oder Addieren entsteht.
// F rechnet ohne Kette (die neue Gleichung steht im Auftrag), G wählt die Umformung aus einer Liste, ab M tippt das Kind alles.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs as sechs8, H, S, einfach, zt, qt, zahl, luecken, lk, wbild, lueckenGl, lbild,
  Q, q, plus, minus, mal, durch, neg, gleich, ganz, wert, R, G, GY, GX, GS, mb, loese, SYS, paar, sysBild, zweiGeraden, lgs, wahlteil, antwort, mitSys, summe, wurzel,
  gleichsetzen, einsetzen, addieren, mal_, SYSTEM, GLEICHE, BILDSYS, AUSWERT, ANSATZOPT, WEGFALL, FREI, URTEIL } from './8-4-lgs.mjs';

const K1 = '8.4.3-K1', K2 = '8.4.3-K2', N1 = '8.4.4-N1', N2 = '8.4.4-N2', A1 = '8.4.5-A1', A2 = '8.4.5-A2';
const VERF = { K: 'Gleichsetzungsverfahren', N: 'Einsetzungsverfahren', A: 'Additionsverfahren', S: 'Subtraktionsverfahren' };
const einzig = (liste) => liste.filter((x, i) => x[0] && liste.findIndex((y) => y[0] === x[0]) === i);
const KT = (v, wie) => `${wie} Schreibe die neue Gleichung mit ${v} in Zeile 1. Löse sie dann und schreibe hinter jede Zeile die Umformung.`;
// Summe der rechten Seiten als Term in v: der typische Fehler „beide Terme addiert“.
const rsum = (g1, g2, v) => { const k = (g, w) => g.R.filter((x) => x[1] === w).reduce((s, x) => plus(s, x[0]), Q(0)); return summe([[plus(k(g1, v), k(g2, v)), v], [plus(k(g1, ''), k(g2, '')), '']]); };
const istNat = (t) => !/−\d|−[xy]|^−/.test(t);

// sechs ist austauschbar: Klasse 10 Kapitel 5 (ADR 0090) holt sich mit verfahren8(() => {}) die Bausteine, ohne Aufgaben zu erzeugen.
export function verfahren8(sechs = sechs8) {
  // ---------- Systeme ----------
  // Gleichsetzen: beide Gleichungen nach y (oder x) aufgelöst.
  const ansK = (g1, g2, v = 'x') => ({ ansatz: gleichsetzen(g1, g2), variable: v, fehler: [[`${rsum(g1, g2, v)} = 0`, 'lgs-gleichsetzen-falsch'], [`${g1.rechts} = ${g2.links}`, 'lgs-gleichsetzen-falsch']] });
  const sysK = (n, o = {}) => {
    if (o.bruch) return suche(() => { const x = Q(wahl([-5, -3, -1, 1, 3, 5, 7]), 2), m1 = wahl([-2, -1, 1, 2, 3, 4]), m2 = m1 - wahl([2, 4]) * wahl([1, -1]), b1 = zz(-4, 5), y = plus(mal(m1, x), b1), b2 = minus(y, mal(m2, x)), g1 = GY(m1, b1), g2 = GY(m2, b2);
      return { g1, g2, x, y, ans: ansK(g1, g2) }; }, (s) => ganz(q(s.g2.c)) && s.g2.a.z !== 0 && Math.abs(wert(s.g2.c)) <= 12);
    if (o.xform) return suche(() => { const y = suche(() => zz(-4, 5), (v) => v !== 0), p1 = wahl([-2, 2, 3, 4]), p2 = suche(() => wahl([-1, 1, 2, 3]), (v) => v !== p1), x = zz(-5, 7), g1 = GX(p1, x - p1 * y), g2 = GX(p2, x - p2 * y);
      return { g1, g2, x, y, ans: ansK(g1, g2, 'y') }; }, (s) => Math.abs(s.g1.c.z) <= 12 && Math.abs(s.g2.c.z) <= 12);
    const v = zweiGeraden(n, { bild: o.bild, ohneNull: o.ohneNull }), g1 = GY(v.m1, v.b1), g2 = GY(v.m2, v.b2);
    return { ...v, g1, g2, ans: ansK(g1, g2) };
  };
  // Einsetzen: (1) ist nach y aufgelöst, (2) hat die Form ax + by = c. kv: erlaubte Vorzahlen von y in (2).
  const ansN = (g1, g2, v = 'y') => { const e = einsetzen(g1, g2, v); return { ansatz: e.ansatz, variable: e.variable, fehler: [[e.ohneKlammer, 'lgs-einsetzen-ohne-klammer'], [`${g1.rechts} = ${qt(g2.c)}`, 'lgs-gleichsetzen-falsch'], [`${g2.links} = ${g1.rechts}`, 'lgs-gleichsetzen-falsch']] }; };
  const sysN = (n, o = {}) => suche(() => {
    if (o.xform) { const y = suche(() => zz(-4, 5), (v) => v !== 0), p = wahl([-2, 2, 3]), x = zz(-5, 7), a = wahl(o.kv ?? [1, 2, 3]), b = suche(() => wahl([-3, -2, 2, 3, 5]), (v) => a * p + v !== 0), g1 = GX(p, x - p * y), g2 = GS(a, b, a * x + b * y);
      return { g1, g2, x, y, ans: ansN(g1, g2, 'x') }; }
    if (o.term) { const x = suche(() => zz(-3, 5), (v) => v !== 0), m = wahl([-1, 1, 2, 3]), y = zz(-4, 6), b = y - m * x, a = suche(() => wahl([-2, 1, 3, 5]), (v) => v + 2 * m !== 0), g1 = G([[2, 'y']], [[2 * m, 'x'], [2 * b, '']]), g2 = GS(a, 2, a * x + 2 * y);
      return { g1, g2, x, y, ans: { ansatz: `${summe([[a, 'x']])} + (${g1.rechts}) = ${zt(a * x + 2 * y)}`, variable: 'x', fehler: [[`${summe([[a, 'x']])} + 2 · (${g1.rechts}) = ${zt(a * x + 2 * y)}`, 'lgs-gleichsetzen-falsch']] } }; }
    const x = o.bruch ? Q(wahl([-5, -3, -1, 1, 3, 5]), 2) : Q(n === 'F' ? zz(1, 5) : suche(() => zz(-4, 5), (v) => v !== 0)), m = n === 'F' ? wahl([1, 1, 2, 3]) : wahl([-2, -1, 1, 2, 3]);
    const b = o.null ? 0 : n === 'F' ? zz(0, 4) : zz(-5, 6), y = plus(mal(m, x), b), a = n === 'F' ? wahl([1, 1, 2]) : wahl([-2, 1, 2, 3, 4, 5]), kv = wahl(o.kv ?? [1]);
    const g1 = o.wert != null ? G([[1, 'y']], [[y, '']]) : GY(m, b), g2 = GS(a, kv, plus(mal(a, x), mal(kv, y)));
    return { g1, g2, x: ganz(x) ? x.z : x, y: ganz(y) ? y.z : y, m, b, a, kv, ans: ansN(g1, g2) };
  }, (s) => ganz(s.g2.c) && Math.abs(s.g2.c.z) <= 40 && loese(s.g1, s.g2).art === 'eine' && (n !== 'F' || (wert(q(s.y)) <= 10 && s.g2.c.z <= 12)) && (!o.b0 || s.b !== 0) && (o.wert != null || o.xform || o.term || s.b !== 0 || o.null));
  // Addieren und Subtrahieren: Die Vorzahlen der Variable `weg` sind entgegengesetzt (plus) oder gleich (minus).
  const ansA = (g1, g2, weg = 'y') => { const e = addieren(g1, g2, weg); return e && { ...e, fehler: [[e.falschRechts, e.art === 'minus' ? 'lgs-subtraktion-vorzeichen' : 'sach-falsche-rechnung'], [e.falschLinks, 'lgs-subtraktion-vorzeichen'], [`${summe([[e.ku, e.variable]])} = ${qt(g1.c)}`, 'gl-eine-seite']] }; };
  const sysA = (n, o = {}) => suche(() => { const art = o.art ?? wahl(['plus', 'minus']), weg = o.weg ?? 'y';
    const x = o.bruch ? Q(wahl([-3, -1, 1, 3, 5]), 2) : Q(n === 'F' ? zz(2, 6) : suche(() => zz(-4, 6), (v) => v !== 0)), y = Q(n === 'F' ? zz(1, 5) : suche(() => zz(-4, 6), (v) => v !== 0));
    const k = n === 'F' ? wahl([1, 1, 2]) : o.bruch ? 2 : wahl(n === 'G' ? [1, 2, 3] : [-3, -2, 2, 3, 4, 5]), u1 = n === 'F' ? wahl([1, 2, 3, 4, 5]) : wahl([-2, 1, 2, 3, 4, 5]), u2 = n === 'F' ? wahl([1, 2, 3]) : wahl([-3, -1, 1, 2, 3]), k2 = art === 'plus' ? -k : k;
    const c1 = weg === 'y' ? plus(mal(u1, x), mal(k, y)) : plus(mal(k, x), mal(u1, y)), c2 = weg === 'y' ? plus(mal(u2, x), mal(k2, y)) : plus(mal(k2, x), mal(u2, y));
    let g1 = weg === 'y' ? GS(u1, k, c1) : GS(k, u1, c1); const g2 = weg === 'y' ? GS(u2, k2, c2) : GS(k2, u2, c2);
    if (o.ordnen) g1 = G([[g1.a, 'x']], [[g1.c, ''], [neg(g1.b), 'y']]);
    return { g1, g2, x: ganz(x) ? x.z : x, y: ganz(y) ? y.z : y, art, weg, ans: ansA(g1, g2, weg) }; },
  (s) => s.ans && ganz(s.g1.c) && ganz(s.g2.c) && Math.abs(s.g1.c.z) <= 40 && Math.abs(s.g2.c.z) <= 40 && (n !== 'F' || (s.g1.c.z > 0 && s.g2.c.z > 0 && s.g1.c.z <= 30 && s.x !== s.y)) && Math.abs(s.ans.ku.z) >= (o.minKu ?? 2) && (n === 'F' ? s.ans.ku.z > 0 && s.ans.c.z > 0 : true) && s.g1.text !== s.g2.text);
  // Vervielfachen: (2) mal f (M) oder beide Gleichungen (E), danach addieren.
  const sysMal = (n, o = {}) => suche(() => { const x = suche(() => zz(-4, 6), (v) => v !== 0), y = suche(() => zz(-4, 6), (v) => v !== 0), a1 = wahl([-3, 2, 3, 4, 5]), a2 = wahl([-2, 1, 2, 3]);
    const [b1, b2, f1, f2] = o.beide ? wahl([[2, 3, 3, -2], [3, 2, 2, -3], [2, -3, 3, 2], [3, 4, 4, -3], [-2, 5, 5, 2]]) : (() => { const b = wahl([1, -1, 2, -2]), f = wahl([2, 3, -2, -3]); return [-b * f, b, 1, f]; })();
    const g1 = GS(a1, b1, a1 * x + b1 * y), g2 = GS(a2, b2, a2 * x + b2 * y), v1 = mal_(g1, f1), v2 = mal_(g2, f2), e = addieren(v1, v2, 'y');
    const halb = addieren(v1, GS(mal(g2.a, f2), mal(g2.b, f2), g2.c), 'y');
    return { g1, g2, x, y, f1, f2, v1, v2, art: 'plus', weg: 'y', ans: e && { ...e, fehler: [[halb?.ansatz, 'lgs-eine-seite-vervielfacht'], [e.falschRechts, 'sach-falsche-rechnung'], [addieren(g1, g2, 'y')?.ansatz ?? `${summe([[plus(g1.a, g2.a), 'x']])} = ${qt(plus(g1.c, g2.c))}`, 'lgs-eine-seite-vervielfacht']] } }; },
  (s) => s.ans && Math.abs(s.g1.c.z) <= 40 && Math.abs(s.g2.c.z) <= 40 && Math.abs(s.ans.ku.z) >= 2 && Math.abs(s.ans.c.z) <= 90 && loese(s.g1, s.g2).art === 'eine' && Math.abs(s.g1.a.z) !== Math.abs(s.g2.a.z) && Math.abs(s.g1.b.z) !== Math.abs(s.g2.b.z));

  // ---------- Bausteine ----------
  const HK = (n, s) => H(n, n === 'F' ? 'Beide Gleichungen beginnen mit y. Die rechten Seiten sind also gleich viel wert.' : 'Beide Gleichungen sind nach derselben Variable aufgelöst. Setze die beiden rechten Seiten gleich.', 'Aus y = 3x + 1 und y = x + 5 wird 3x + 1 = x + 5.', `Die neue Gleichung ist ${s.ans.ansatz}.`);
  const HN = (n, s) => H(n, n === 'F' ? 'Die erste Gleichung sagt, wie groß y ist. Schreibe das für y in die zweite Gleichung.' : 'Eine Gleichung sagt, wie groß eine Variable ist. Setze diesen Term in die andere Gleichung ein. Setze ihn in Klammern.', n === 'F' ? 'Aus y = 2x und x + y = 9 wird x + 2x = 9.' : 'Aus y = x + 2 und 3x + y = 14 wird 3x + (x + 2) = 14.', `Die neue Gleichung ist ${s.ans.ansatz}.`);
  const HA = (n, s) => H(n, s.art === 'plus' ? 'Addiere die linken Seiten und die rechten Seiten. Dabei fällt eine Variable weg.' : 'Subtrahiere die linken Seiten und die rechten Seiten. Dabei fällt eine Variable weg.', s.art === 'plus' ? 'Aus 2x + y = 7 und x − y = 2 wird 3x = 9.' : 'Aus 3x + y = 10 und x + y = 4 wird 2x = 6.', `Die neue Gleichung ist ${s.ans.ansatz}.`);
  const HMAL = (n, s) => H(n, 'Vervielfache so, dass vor y entgegengesetzte Zahlen stehen. Nimm dabei jedes Glied auf beiden Seiten mal. Addiere dann die Gleichungen.', `Nach dem Vervielfachen steht da: ${s.v1.text} und ${s.v2.text}.`);
  const sol = (s) => (s.ans.variable === 'x' ? s.x : s.y);
  const kette = (n, auftrag, s, wie, hilfen, o = {}) => lgs(n, o.text ?? mitSys(n, o.vor ?? null, s.g1, s.g2, auftrag), s.g1, s.g2, hilfen, { ansatz: s.ans.ansatz, variable: s.ans.variable, ansatzFehler: s.ans.fehler, kettentext: KT(s.ans.variable, wie), punktprobe: o.pp, bild: o.bild, vorab: o.vorab, fuer: o.fuer, aufstellen: o.aufstellen, antwort: o.antwort, nachweis: o.nachweis });
  // F: Die neue Gleichung steht im Auftrag, das Kind gibt x und dann das Zahlenpaar an.
  const ergebnis = (n, s, zeilen, hilfen) => { const bild = sysBild(R(n), s.g1, s.g2);
    if (!bild || !ganz(q(s.x)) || !istNat(s.ans.ansatz)) return null;
    return lgs(n, Z(...SYS(s.g1, s.g2), ...zeilen, 'Löse diese Gleichung.', 'Gib dann die Lösung an.'), s.g1, s.g2, hilfen, { weg: 'ergebnis', ansatz: s.ans.ansatz, variable: s.ans.variable, kettentext: `Gib ${s.ans.variable} an.`, paartext: 'Gib die Lösung als Zahlenpaar (x; y) an.', bild, nachweis: [BILDSYS(s.g1, s.g2)] }); };
  const ansatzWahl = (n, s, saetze, hilfen, o = {}) => { const anzahl = { F: 3, G: 3, M: 4, E: 5 }[n], bild = o.bild ? sysBild(R(n), s.g1, s.g2) : null;
    const falsch = einzig(s.ans.fehler.filter(([t]) => t && t !== s.ans.ansatz && !gleich(wurzel(t, s.ans.variable) ?? Q(98765), q(sol(s))) && (n !== 'F' || istNat(t)))).slice(0, anzahl - 1);
    if (falsch.length < anzahl - 1 || (o.bild && !bild) || (n === 'F' && !istNat(s.ans.ansatz))) return null;
    return auswahl(Z(...(o.vor ?? []), ...SYS(s.g1, s.g2), ...saetze), [opt(s.ans.ansatz, true), ...falsch.map(([t, fv]) => opt(t, false, fv))], hilfen, { ...(bild ? { bild } : {}), nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y), ANSATZOPT(s.ans.variable, sol(s)), ...(bild ? [BILDSYS(s.g1, s.g2)] : [])] }); };
  const lueckenXY = (n, s, zeilen, hilfen, o = {}) => { const bild = o.bild === false ? null : sysBild(R(n), s.g1, s.g2);
    if ((o.bild !== false && !bild) || (n === 'F' && !istNat(zeilen.join(' ')))) return null;
    return luecken(Z(...SYS(s.g1, s.g2), ...zeilen, 'x = {{x}}', 'y = {{y}}'), { ...(o.mehr ?? {}), x: lk(s.x, [[s.y, 'lgs-paar-vertauscht']]), y: lk(s.y, [[s.x, 'lgs-nur-eine-variable']]) }, hilfen, { ...(bild ? { bild } : {}), nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y, { luecken: ['x', 'y'] }), ...(bild ? [BILDSYS(s.g1, s.g2)] : []), ...(o.nachweis ?? [])] }); };
  const zweite = (n, s, satz, o = {}) => { const bild = o.bild ? sysBild(R(n), s.g1, s.g2) : null;
    if ((o.bild && !bild) || s.x === s.y) return null;
    return zahl(Z(...SYS(s.g1, s.g2), satz, 'Berechne y.'), s.y, null, [[s.x, 'lgs-nur-eine-variable'], [-s.y, 'vorzeichen-vergessen']], H(n, `Setze ${zt(s.x)} für x in eine der beiden Gleichungen ein.`, 'Nimm die Gleichung, mit der du leichter rechnen kannst.', `In Gleichung (1) steht dann: ${s.g1.text.replace(/(\d*)x/, (_, k) => (k ? `${k} · ` : '') + (s.x < 0 ? `(${zt(s.x)})` : zt(s.x)))}.`), { ...(bild ? { bild } : {}), nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y, { wert: 'y' }), ...(bild ? [BILDSYS(s.g1, s.g2)] : [])] }); };
  const fehlerAnsatz = (n, s, verf, falsch, fv, weitere) => { const kn = kind(), w = einzig(weitere.map((t) => [t]).filter(([t]) => t && t !== falsch && t !== s.ans.ansatz && !gleich(wurzel(t, s.ans.variable) ?? Q(98765), q(sol(s))))).slice(0, n === 'E' ? 3 : 2);
    if (!falsch || w.length < (n === 'E' ? 3 : 2) || gleich(wurzel(falsch, s.ans.variable) ?? Q(98765), q(sol(s)))) return null;
    return auswahl(Z(`${kn} löst das Gleichungssystem mit dem ${verf} und schreibt als erste Zeile: ${falsch}. Beurteile diese Zeile.`, ...SYS(s.g1, s.g2)), [opt(`Das stimmt nicht. Richtig ist ${s.ans.ansatz}.`, true), opt('Das stimmt.', false, fv), ...w.map(([t]) => opt(`Das stimmt nicht. Richtig ist ${t}.`, false))],
      H(n, 'Stelle die erste Zeile selbst auf und vergleiche Glied für Glied.', 'Achte besonders auf die Vorzeichen und auf die rechte Seite.'), { nachweis: [URTEIL(false), SYSTEM(s.g1, s.g2, s.x, s.y), ANSATZOPT(s.ans.variable, sol(s))] }); };
  // Parameter: In Gleichung (2) fehlt die Zahl ohne Variable.
  const param = (n, s) => { const yform = s.g2.links === 'y', c = yform ? durch(s.g2.c, s.g2.b) : s.g2.c, zeile = yform ? `y = ${summe([[neg(durch(s.g2.a, s.g2.b)), 'x']])} + c` : `${s.g2.links} = c`;
    if (!ganz(c) || c.z === 0 || !ganz(q(s.x)) || !ganz(q(s.y))) return null;
    return zahl(Z(`Das Gleichungssystem hat eine Lösung mit x = ${zt(s.x)}. Bestimme c.`, `(1) ${s.g1.text}`, `(2) ${zeile}`), c.z, null, [[-c.z, 'vorzeichen-vergessen'], [s.y, 'lgs-nur-eine-variable']], H(n, 'Berechne mit Gleichung (1) zuerst y. Setze dann x und y in Gleichung (2) ein.'), { nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y)] }); };
  const heft = (n, s, verf) => (!ganz(q(s.y)) || s.x === s.y ? null : zahl(Z(`Im Heft: Löse das Gleichungssystem mit dem ${verf}.`, ...SYS(s.g1, s.g2), 'Mache die Punktprobe. Gib den y-Wert der Lösung an.'), s.y, null, [[s.x, 'lgs-paar-vertauscht'], [-s.y, 'vorzeichen-vergessen']], H(n, 'Schreibe jede Umformung hinter einen Strich. Setze am Ende beide Zahlen in beide Gleichungen ein.', `Die Lösung hat den x-Wert ${qt(s.x)}.`), { nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y, { wert: 'y' })] }));
  const AUF = { K: 'Löse das Gleichungssystem mit dem Gleichsetzungsverfahren.', N: 'Löse das Gleichungssystem mit dem Einsetzungsverfahren.', A: 'Löse das Gleichungssystem mit dem Additionsverfahren.', S: 'Löse das Gleichungssystem mit dem Subtraktionsverfahren.' };
  const WIE = { K: 'Setze die beiden Terme gleich.', N: (v) => `Setze den Term für ${v === 'x' ? 'y' : 'x'} in die andere Gleichung ein.`, plus: 'Addiere die beiden Gleichungen.', minus: 'Subtrahiere Gleichung (2) von Gleichung (1).' };

  // ================= K1: Gleichsetzungsverfahren direkt =================
  const kAnsatz = (n, o = {}) => () => { const s = sysK(n, { bild: true }); return ansatzWahl(n, s, ['Setze die rechten Seiten gleich.', 'Kreuze die neue Gleichung an.'], HK(n, s), { bild: o.bild ?? true }); };
  const kLuecken = (n) => () => { const s = sysK(n, { bild: true }); return s.x === s.y ? null : lueckenXY(n, s, [`Setze gleich: ${s.ans.ansatz}`, 'Löse diese Gleichung.', 'Ergänze die Lösung.'], HK(n, s)); };
  const kErgebnis = (n) => () => { const s = sysK(n, { bild: true }); return ergebnis(n, s, [`Setze gleich: ${s.ans.ansatz}`], HK(n, s)); };
  const kKette = (n, o = {}) => () => { const s = sysK(n, o); return kette(n, AUF.K, s, WIE.K, HK(n, s), { pp: o.pp, bild: o.bild ? sysBild(R(n), s.g1, s.g2) : undefined }); };
  const kZweite = (n, o = {}) => () => { const s = sysK(n, { bild: o.bild }); return zweite(n, s, `Beim Gleichsetzen kommt x = ${zt(s.x)} heraus.`, o); };
  const kFehler = (n) => () => { const s = sysK('M'), [m1, b1] = mb(s.g1), [m2, b2] = mb(s.g2);
    return fehlerAnsatz(n, s, VERF.K, `${rsum(s.g1, s.g2, 'x')} = 0`, 'lgs-gleichsetzen-falsch', [`${s.g1.rechts} = ${summe([[neg(m2), 'x'], [neg(b2), '']])}`, `${summe([[m1, 'x']])} = ${summe([[m2, 'x']])}`, `${summe([[m1, 'x'], [b2, '']])} = ${summe([[m2, 'x'], [b1, '']])}`, `${s.g1.rechts} = ${summe([[m2, 'x'], [neg(b2), '']])}`]); };
  const kParam = (n) => () => param(n, sysK('M', { ohneNull: true }));
  const kHeft = (n) => () => heft(n, n === 'M' ? sysK('M') : sysK('M', { xform: true }), VERF.K);

  sechs(K1, 'F', [kAnsatz('F'), kLuecken('F'), kErgebnis('F'), kLuecken('F'), kAnsatz('F'), kErgebnis('F')]);
  sechs(K1, 'G', [kAnsatz('G'), kKette('G', { bild: true }), kZweite('G', { bild: true }), kKette('G', { pp: true }), kLuecken('G'), kKette('G', { pp: true })]);
  sechs(K1, 'M', [kKette('M'), kKette('M', { xform: true, pp: true }), kZweite('M'), kFehler('M'), kHeft('M'), kKette('M', { pp: true })]);
  sechs(K1, 'E', [kKette('E', { bruch: true }), kFehler('E'), kParam('E'), kKette('E', { xform: true, pp: true }), kHeft('E'), kKette('E', { bruch: true, pp: true })]);

  // ================= K2: Erst umformen, Sachaufgaben =================
  // Zwei Angebote mit Grundgebühr: y = m·x + b. Natürliche Zahlen, Schnittpunkt bei x Stunden.
  const SK = [
    { was: 'Ein Bootsverleih hat zwei Angebote.', a: (m, b) => `Angebot A kostet ${b} € Grundgebühr und ${m} € je Stunde.`, b: (m, b) => `Angebot B kostet ${b} € Grundgebühr und ${m} € je Stunde.`, kopf: ['Stunden', '€'], frage: 'Bestimme die Zahl der Stunden mit gleichem Preis.', fuer: ['x für die Zeit in Stunden, y für den Preis in €', 'x für den Preis in €, y für die Zeit in Stunden', 'x für Angebot A, y für Angebot B'], antwort: (x, y) => `Bei ${x} Stunden kosten beide Angebote ${y} €.`, e: 'h' },
    { was: 'Zwei Kutscher fahren Gäste zur Burg.', a: (m, b) => `Kutscher A nimmt ${b} € Grundgebühr und ${m} € je Kilometer.`, b: (m, b) => `Kutscher B nimmt ${b} € Grundgebühr und ${m} € je Kilometer.`, kopf: ['Kilometer', '€'], frage: 'Bestimme die Zahl der Kilometer mit gleichem Preis.', fuer: ['x für die Strecke in Kilometern, y für den Preis in €', 'x für den Preis in €, y für die Strecke in Kilometern', 'x für Kutscher A, y für Kutscher B'], antwort: (x, y) => `Bei ${x} Kilometern kosten beide Fahrten ${y} €.`, e: 'km' },
    { was: 'Zwei Kinder sparen für das Burgfest.', a: (m, b, k) => `${k} hat ${b} € und spart jede Woche ${m} € dazu.`, b: (m, b, k) => `${k} hat ${b} € und spart jede Woche ${m} € dazu.`, kopf: ['Wochen', '€'], frage: 'Bestimme die Zahl der Wochen mit gleichem Betrag.', fuer: ['x für die Zeit in Wochen, y für den Betrag in €', 'x für den Betrag in €, y für die Zeit in Wochen', 'x für das erste Kind, y für das zweite Kind'], antwort: (x, y) => `Nach ${x} Wochen haben beide ${y} €.`, e: 'Wochen' },
  ];
  const tarif = (i = null) => suche(() => { const k = i == null ? wahl(SK) : SK[i], x = zz(2, 6), mA = wahl([3, 4, 5, 6]), mB = mA - wahl([1, 2]), bA = wahl([2, 4, 5, 8, 10]), bB = bA + (mA - mB) * x, [k1, k2] = zweiKinder();
    return { k, x, y: mA * x + bA, mA, mB, bA, bB, g1: GY(mA, bA), g2: GY(mB, bB), ta: k.a(mA, bA, k1), tb: k.b(mB, bB, k2) }; }, (v) => v.mB >= 1 && v.y <= 60 && v.bA !== v.mA && v.bB !== v.mB);
  const tarifTab = (v, xs) => wbild({ n: 'A', namen: v.k.kopf, paare: xs.map((x) => [x, v.mA * x + v.bA]) }, { n: 'B', namen: v.k.kopf, paare: xs.map((x) => [x, v.mB * x + v.bB]) });
  const kTarifTab = (n) => () => { const v = tarif(), von = Math.max(0, v.x - zz(1, 3)), xs = Array.from({ length: 5 }, (_, i) => von + i);
    return zahl(Z(v.k.was, v.ta, v.tb, 'Die Tabellen zeigen die Preise.'.replace('Preise', v.k.e === 'Wochen' ? 'Beträge' : 'Preise'), v.k.frage), v.x, v.k.e === 'Wochen' ? null : v.k.e, [[v.y, 'lgs-paar-vertauscht']], H(n, 'Suche in beiden Tabellen dieselbe Spalte: gleiche Zahl oben und gleiche Zahl unten.', v.k.e === 'Wochen' ? 'Bei dieser Zahl haben beide gleich viel Geld.' : 'Bei dieser Zahl sind beide gleich teuer.', `In beiden Tabellen steht unten ${v.y}.`), { bild: tarifTab(v, xs), nachweis: [`${v.mA} · ${v.x} + ${v.bA} = ${v.y}`, `${v.mB} · ${v.x} + ${v.bB} = ${v.y}`] }); };
  const kTarifAnsatz = (n) => () => { const v = tarif(), s = { g1: v.g1, g2: v.g2, x: v.x, y: v.y, ans: ansK(v.g1, v.g2) }, xs = Array.from({ length: 4 }, (_, i) => Math.max(0, v.x - 2) + i);
    s.ans.fehler = [[`${summe([[v.mA, 'x']])} = ${summe([[v.mB, 'x']])}`, 'fkt-grundgebuehr-vergessen'], [`${rsum(v.g1, v.g2, 'x')} = 0`, 'lgs-gleichsetzen-falsch'], [`${GY(v.bA, v.mA).rechts} = ${GY(v.bB, v.mB).rechts}`, 'fkt-m-b-vertauscht']];
    const falsch = mische(s.ans.fehler).slice(0, 2);
    return auswahl(Z(v.k.was, v.ta, v.tb, `Bei x ${v.k.kopf[0]} sind beide gleich teuer.`.replace('gleich teuer', v.k.e === 'Wochen' ? 'gleich reich' : 'gleich teuer'), 'Kreuze die passende Gleichung an.'), [opt(s.ans.ansatz, true), ...falsch.map(([t, fv]) => opt(t, false, fv))], H(n, 'Schreibe für jedes Angebot eine Rechnung: Preis je Einheit mal x plus Grundgebühr.'.replace('Angebot', v.k.e === 'Wochen' ? 'Kind' : 'Angebot').replace('Preis je Einheit mal x plus Grundgebühr', v.k.e === 'Wochen' ? 'Betrag je Woche mal x plus Betrag am Anfang' : 'Preis je Einheit mal x plus Grundgebühr'), 'Beide Rechnungen sind gleich viel wert.', `Auf der linken Seite steht ${v.g1.rechts}.`),
      { bild: tarifTab(v, xs), nachweis: [SYSTEM(v.g1, v.g2, v.x, v.y), ANSATZOPT('x', v.x), `${v.mA} · ${v.x} + ${v.bA} = ${v.y}`] }); };
  // Eine Gleichung ist noch nicht nach y aufgelöst.
  const sysK2 = (n, o = {}) => { const s = sysK(n === 'F' ? 'F' : n === 'G' ? 'G' : 'M', { bild: einfach(n) }), [m1, b1] = mb(s.g1), [m2, b2] = mb(s.g2), y1 = s.g1, y2 = s.g2;
    const um = (m, b) => (n === 'F' ? G([[1, 'y'], [neg(m), 'x']], [[b, '']]) : n === 'E' && o.zwei ? G([[2, 'y']], [[mal(m, 2), 'x'], [mal(b, 2), '']]) : wahl([GS(neg(m), 1, b), G([[1, 'y'], [neg(m), 'x']], [[b, '']]), ...(n === 'G' ? [] : [GS(m, -1, neg(b))])]));
    const g1 = um(m1, b1), g2 = n === 'E' ? um(m2, b2) : y2;
    return { ...s, g1, g2, y1, y2, m1, b1, ans: ansK(y1, y2) }; };
  const HK2 = (n, s) => H(n, n === 'F' ? 'Beide Gleichungen müssen mit y beginnen. Dann sind die rechten Seiten gleich viel wert.' : 'Löse zuerst jede Gleichung nach y auf. Setze dann die rechten Seiten gleich.', n === 'F' ? 'Aus y − 3x = 2 wird y = 3x + 2.' : 'Aus y − 3x = 2 wird y = 3x + 2. Aus x + y = 5 wird y = −x + 5.', `Aus Gleichung (1) wird ${s.y1.text}. Die neue Gleichung ist ${s.ans.ansatz}.`);
  const kUmErgebnis = (n) => () => { const s = sysK2(n); return ergebnis(n, s, [`Aus Gleichung (1) wird ${s.y1.text}.`, `Setze gleich: ${s.ans.ansatz}`], HK2(n, s)); };
  const kUmLuecke = (n, bild) => () => { const s = sysK2(n);
    return lueckenGl(Z(`Gleichung (1) lautet ${s.g1.text}.`, 'Löse sie nach y auf.', 'Ergänze.'), s.m1, s.b1, [[-s.m1.z, 'gl-gegenoperation'], [s.b1.z, 'fkt-m-b-vertauscht']], [[s.m1.z, 'fkt-m-b-vertauscht']], H(n, 'Bringe das Glied mit x auf die andere Seite. Rechne dazu auf beiden Seiten gleich.', 'Aus y − 3x = 2 wird y = 3x + 2.', `Am Ende steht ${s.y1.text}.`), { ...(bild ? { bild: lbild(R(n), s.m1, s.b1) } : {}), nachweis: [GLEICHE(s.g1, s.y1)] }); };
  const umWahl = (s) => { const [m, b] = [s.m1, s.b1]; return wahlteil('Löse Gleichung (1) nach y auf. Wähle.', s.y1.text, [[GY(neg(m), b).text, 'gl-gegenoperation'], [GY(m, neg(b)).text, 'vorzeichen-vergessen']].filter(([t]) => t !== s.y1.text)); };
  const kKette2 = (n, o = {}) => () => { const s = sysK2(n, o), bild = o.bild ? sysBild(R(n), s.y1, s.y2) : undefined;
    if ((o.bild && !bild) || s.b1.z === 0) return null;
    return kette(n, AUF.K, s, n === 'G' ? 'Setze die beiden Terme für y gleich.' : 'Löse zuerst beide Gleichungen nach y auf. Setze dann die Terme gleich.', HK2(n, s), { pp: o.pp, bild, ...(n === 'G' ? { vorab: [umWahl(s)] } : {}), nachweis: [GLEICHE(s.g1, s.y1), ...(bild ? [BILDSYS(s.g1, s.g2)] : [])] }); };
  const sysWahl = (v) => wahlteil('Wähle das passende Gleichungssystem.', `(1) ${v.g1.text} und (2) ${v.g2.text}`, [[`(1) ${GY(v.bA, v.mA).text} und (2) ${GY(v.bB, v.mB).text}`, 'fkt-m-b-vertauscht'], [`(1) y = ${v.mA}x und (2) y = ${v.mB}x`, 'fkt-grundgebuehr-vergessen'], [`(1) ${GY(v.mA, v.bB).text} und (2) ${GY(v.mB, v.bA).text}`, 'sach-falsche-rechnung']]);
  const fuerWahl = (k) => ({ text: 'Wähle, wofür x und y stehen.', optionen: mische([opt(k.fuer[0], true), opt(k.fuer[1], false, 'gl-x-falsch-festgelegt'), opt(k.fuer[2], false, 'gl-x-falsch-festgelegt')]) });
  const kSach = (n, i) => () => { const v = tarif(i), s = { g1: v.g1, g2: v.g2, x: v.x, y: v.y, ans: ansK(v.g1, v.g2) }, k = v.k;
    const aw = antwort(k.antwort(v.x, v.y), [[k.antwort(v.y, v.x), 'lgs-paar-vertauscht'], [k.antwort(v.x, v.mB * v.x + v.bA), 'sach-falsche-rechnung']].filter(([t]) => t !== k.antwort(v.x, v.y)));
    if (v.x === v.y) return null;
    if (n === 'M') return kette(n, null, s, WIE.K, H(n, 'Zu jedem Angebot gehört eine Gleichung der Form y = mx + b. Setze die beiden Terme gleich.'.replace('jedem Angebot', i === 2 ? 'jedem Kind' : 'jedem Angebot'), `Die neue Gleichung ist ${s.ans.ansatz}.`), { text: `${k.was} ${v.ta} ${v.tb} ${k.frage.replace('Bestimme', 'Bestimme mit dem Gleichsetzungsverfahren')}`, fuer: fuerWahl(k), vorab: [sysWahl(v)], antwort: aw });
    return kette(n, null, s, WIE.K, H(n, 'Stelle für das zweite Angebot die Gleichung y = mx + b auf. Setze dann die beiden Terme gleich.'.replace('das zweite Angebot', i === 2 ? 'das zweite Kind' : 'das zweite Angebot')), { text: Z(`${k.was} ${v.ta} ${v.tb} ${k.frage.replace('Bestimme', 'Bestimme mit dem Gleichsetzungsverfahren')}`, `(1) ${v.g1.text}`), fuer: fuerWahl(k), aufstellen: { text: 'Stelle Gleichung (2) auf.', vor: '(2) y = ', loesung: v.g2.rechts, typischeFehler: [{ wert: `${v.bB}x + ${v.mB}`, fehlvorstellung: 'fkt-m-b-vertauscht' }, { wert: `${v.mB}x`, fehlvorstellung: 'fkt-grundgebuehr-vergessen' }] }, antwort: aw }); };
  const kFehler2 = (n) => () => suche(() => { const x = suche(() => zz(-3, 5), (v) => v !== 0), m1 = wahl([1, 2, 3]), y = zz(-3, 7), b1 = y - m1 * x, k = wahl([1, 3, -1]), c = 2 * y - k * x, g1 = GY(m1, b1), g2 = G([[2, 'y']], [[k, 'x'], [c, '']]), kn = kind();
    if (b1 === 0 || c === 0 || c % 2 !== 0 || 2 * m1 === k) return null;
    const s = { g1, g2, x, y, ans: { ansatz: `${summe([[2 * m1, 'x'], [2 * b1, '']])} = ${g2.rechts}`, variable: 'x' } }, falsch = `${g1.rechts} = ${g2.rechts}`;
    return fehlerAnsatz(n, s, VERF.K, falsch, 'lgs-gleichsetzen-falsch', [`${g1.rechts} = ${summe([[2 * k, 'x'], [2 * c, '']])}`, `${g1.rechts} = ${summe([[k, 'x'], [c / 2, '']])}`, `${summe([[2 * m1, 'x'], [b1, '']])} = ${g2.rechts}`]); }, (a) => a);
  const kBewegung = (n) => () => { const [k1, k2] = zweiKinder(), v1 = wahl([3, 4, 5]), v2 = v1 * wahl([2, 3]), t0 = wahl([1, 2, 3]), x = (v2 * t0) / (v2 - v1), g1 = GY(v1, 0), g2 = GY(v2, -v2 * t0);
    if (!Number.isInteger(x) || x > 8) return null;
    const y = v1 * x, s = { g1, g2, x, y, ans: ansK(g1, g2) };
    return kette(n, null, s, WIE.K, H(n, `${k2} ist ${t0 === 1 ? 'eine Stunde' : `${t0} Stunden`} kürzer unterwegs. In die Gleichung gehört deshalb x − ${t0} statt x.`), { text: Z(`${k1} wandert zur Burg und schafft ${v1} km in jeder Stunde. ${k2} fährt ${t0 === 1 ? 'eine Stunde' : `${t0} Stunden`} später mit dem Rad hinterher und schafft ${v2} km in jeder Stunde. Dabei ist x die Zeit in Stunden seit dem Start von ${k1} und y die Strecke in km. Bestimme mit dem Gleichsetzungsverfahren, wann ${k2} ${k1} einholt.`, `(1) ${g1.text}`),
      aufstellen: { text: `Stelle Gleichung (2) für ${k2} auf.`, vor: '(2) y = ', loesung: `${v2} · (x − ${t0})`, typischeFehler: [{ wert: `${v2}x`, fehlvorstellung: 'sach-schritt-vergessen' }, { wert: `${v2}x − ${t0}`, fehlvorstellung: 'lgs-einsetzen-ohne-klammer' }, { wert: `${v2} · (x + ${t0})`, fehlvorstellung: 'vorzeichen-vergessen' }] },
      antwort: antwort(`Nach ${x} Stunden und ${y} km holt ${k2} ${k1} ein.`, [[`Nach ${y} Stunden und ${x} km holt ${k2} ${k1} ein.`, 'lgs-paar-vertauscht'], [`Nach ${x - t0 === 1 ? '1 Stunde' : `${x - t0} Stunden`} und ${y} km seit dem Start von ${k1} holt ${k2} ${k1} ein.`, 'sach-frage-verfehlt'], [`${k2} holt ${k1} nie ein.`, 'lgs-parallel-unendlich']]) }); };
  const kHeft2 = (n) => () => { const s = sysK2(n, { zwei: n === 'E' }); return s.b1.z === 0 ? null : heft(n, s, VERF.K); };

  sechs(K2, 'F', [kTarifTab('F'), kTarifAnsatz('F'), kUmErgebnis('F'), kTarifTab('F'), kTarifAnsatz('F'), kUmErgebnis('F')]);
  sechs(K2, 'G', [kUmLuecke('G', true), kKette2('G'), kTarifTab('G'), kKette2('G', { pp: true }), kTarifAnsatz('G'), kKette2('G', { pp: true })]);
  sechs(K2, 'M', [kKette2('M', { pp: true }), kSach('M', 0), kKette2('M', { pp: true }), kSach('M', 1), kHeft2('M'), kSach('M', 2)]);
  sechs(K2, 'E', [kKette2('E', { zwei: true, pp: true }), kSach('E', 0), kFehler2('E'), kKette2('E', { pp: true }), kHeft2('E'), kBewegung('E')]);

  // ================= N1: Einsetzungsverfahren direkt =================
  const nSatz = (n) => (n === 'F' ? 'Setze Gleichung (1) für y in Gleichung (2) ein.' : 'Setze den Term für y in Gleichung (2) ein.');
  const nZahl = (n) => () => { const s = sysN(n, { wert: true });
    return lueckenXY(n, s, [`Setze ${zt(s.y)} für y ein: ${s.ans.ansatz}`, 'Ergänze die Lösung.'], H(n, 'Gleichung (1) nennt y schon. Schreibe diese Zahl für y in Gleichung (2).', 'Löse dann die Gleichung mit x.', `Die neue Gleichung ist ${s.ans.ansatz}.`)); };
  const nAnsatz = (n, o = {}) => () => { const s = sysN(n, o); return ansatzWahl(n, s, [nSatz(n), 'Kreuze die neue Gleichung an.'], HN(n, s), { bild: o.bild ?? true }); };
  const nLuecken = (n, o = {}) => () => { const s = sysN(n, o); return s.x === s.y ? null : lueckenXY(n, s, [n === 'F' ? `Setze für y ein: ${s.ans.ansatz}` : `Setze den Term für y in Gleichung (2) ein: ${s.ans.ansatz}`, 'Löse diese Gleichung.', 'Ergänze die Lösung.'], HN(n, s)); };
  const nErgebnis = (n, o = {}) => () => { const s = sysN(n, o); return ergebnis(n, s, [`Setze für y ein: ${s.ans.ansatz}`], HN(n, s)); };
  const nKette = (n, o = {}) => () => { const s = sysN(n, o); return kette(n, AUF.N, s, WIE.N(s.ans.variable), HN(n, s), { pp: o.pp, bild: o.bild ? sysBild(R(n), s.g1, s.g2) ?? undefined : undefined }); };
  const nZweite = (n, o = {}) => () => { const s = sysN(n, {}); return zweite(n, s, `Beim Einsetzen kommt x = ${zt(s.x)} heraus.`, o); };
  // Die Klammer nach dem Einsetzen auflösen: richtig und drei typische Fehler.
  const klammerZeilen = (s) => { const ku = s.a, kv = s.kv, m = s.m, b = s.b, c = qt(s.g2.c), z = (l) => `${summe(l)} = ${c}`;
    return { richtig: z([[ku, 'x'], [kv * m, 'x'], [kv * b, '']]), ohne: z([[ku, 'x'], [kv * m, 'x'], [b, '']]), halb: z([[ku, 'x'], [kv * m, 'x'], [-kv * b, '']]), erstes: z([[ku, 'x'], [m, 'x'], [kv * b, '']]) }; };
  const nKlammer = (n) => () => { const s = sysN(n, { kv: [2, 3, -1, -2, -3], b0: true }), k = klammerZeilen(s), falsch = einzig([[k.ohne, 'lgs-einsetzen-ohne-klammer'], [k.halb, 'minusklammer-halb'], [k.erstes, 'lgs-einsetzen-ohne-klammer']].filter(([t]) => t !== k.richtig && !gleich(wurzel(t, 'x') ?? Q(98765), Q(s.x))));
    if (falsch.length < 3 || s.m === 1) return null;
    return auswahl(Z(`Beim Einsetzen entsteht die Gleichung ${s.ans.ansatz}. Kreuze die Zeile an, in der die Klammer richtig aufgelöst ist.`, ...SYS(s.g1, s.g2)), [opt(k.richtig, true), ...falsch.map(([t, fv]) => opt(t, false, fv))], H(n, 'Die Zahl vor der Klammer gilt für jedes Glied in der Klammer. Achte auch auf das Vorzeichen.', 'Aus 5x − 2 · (x + 3) wird 5x − 2x − 6.'), { nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y), ANSATZOPT('x', s.x)] }); };
  const nFehler = (n, o = {}) => () => { const s = sysN('M', { kv: [2, 3, -1, -2, -3], b0: true }), k = klammerZeilen(s);
    if (!s.ans.fehler[0][0]) return null;
    return fehlerAnsatz(n, s, VERF.N, s.ans.fehler[0][0], 'lgs-einsetzen-ohne-klammer', [k.halb, k.erstes, `${s.g1.rechts} = ${qt(s.g2.c)}`, k.ohne]); };
  const nParam = (n) => () => param(n, sysN('M', { kv: [2, 3, -1, -2] }));
  const nHeft = (n) => () => heft(n, n === 'M' ? sysN('M', { kv: [2, 3] }) : sysN('M', { xform: true }), VERF.N);

  sechs(N1, 'F', [nZahl('F'), nAnsatz('F', { null: true }), nLuecken('F', { null: true }), nErgebnis('F'), nAnsatz('F'), nLuecken('F')]);
  sechs(N1, 'G', [nAnsatz('G'), nKette('G', { bild: true }), nZweite('G', { bild: true }), nKette('G', { pp: true }), nLuecken('G'), nKette('G', { pp: true })]);
  sechs(N1, 'M', [nKette('M', { kv: [2, 3] }), nKette('M', { kv: [-1, -2, -3], pp: true }), nKette('M', { xform: true }), nKlammer('M'), nHeft('M'), nKette('M', { kv: [2, -2, 3], pp: true })]);
  sechs(N1, 'E', [nKette('E', { bruch: true, kv: [1, 2, -2] }), nFehler('E'), nParam('E'), nKette('E', { term: true, pp: true }), nHeft('E'), nKette('E', { xform: true, kv: [-2, -3, 4], pp: true })]);

  // ================= N2: Erst umformen, Sachaufgaben =================
  // Zwei Dinge, zusammen s Stück: (1) x + y = s und eine zweite Angabe.
  const SALT = [
    { t: (s, d, a, b) => [`${a} und ${b} sind zusammen ${s} Jahre alt.`, `${b} ist ${d === 1 ? '1 Jahr' : `${d} Jahre`} älter als ${a}.`], kopf: (a, b) => [a, b], zeilen: (a, b) => [`${a} ist {{x}} Jahre alt.`, `${b} ist {{y}} Jahre alt.`], aw: (x, y, a, b) => `${a} ist ${x} Jahre alt und ${b} ist ${y} Jahre alt.` },
    { t: (s, d) => ['Ein Helm und ein Schild aus Holz kosten zusammen ' + s + ' €.', `Der Schild kostet ${d} € mehr als der Helm.`], kopf: () => ['Helm', 'Schild'], zeilen: () => ['Der Helm kostet {{x}} €.', 'Der Schild kostet {{y}} €.'], aw: (x, y) => `Der Helm kostet ${x} € und der Schild kostet ${y} €.` },
    { t: (s, d) => [`Im Burggraben schwimmen Enten und Schwäne, zusammen ${s} Tiere.`, `Es sind ${d} Schwäne mehr als Enten.`], kopf: () => ['Enten', 'Schwäne'], zeilen: () => ['Es sind {{x}} Enten.', 'Es sind {{y}} Schwäne.'], aw: (x, y) => `Es sind ${x} Enten und ${y} Schwäne.` },
  ];
  const alter = (i) => { const k = SALT[i], [a, b] = zweiKinder(), x = zz(3, 9), d = zz(1, 5), y = x + d, s = x + y, g1 = GY(1, d), g2 = GS(1, 1, s); return { k, a, b, x, y, d, s, g1, g2, ans: ansN(g1, g2) }; };
  const nAlter = (n, i) => () => { const v = alter(i), von = Math.max(1, v.x - zz(1, 3)), xs = Array.from({ length: 5 }, (_, j) => von + j);
    return luecken(Z(...v.k.t(v.s, v.d, v.a, v.b), 'Die Tabelle zeigt passende Paare zur zweiten Angabe.', 'Ergänze die Lösung.', ...v.k.zeilen(v.a, v.b)), { x: lk(v.x, [[v.y, 'lgs-paar-vertauscht']]), y: lk(v.y, [[v.x, 'lgs-paar-vertauscht'], [v.s, 'sach-frage-verfehlt']]) }, H(n, 'Jede Spalte der Tabelle passt zur zweiten Angabe.', 'Suche die Spalte, in der beide Zahlen zusammen die Summe ergeben.', `${v.x} + ${v.y} = ${v.s}`),
      { bild: wbild({ namen: v.k.kopf(v.a, v.b), paare: xs.map((x) => [x, x + v.d]) }), nachweis: [SYSTEM(v.g1, v.g2, v.x, v.y, { luecken: ['x', 'y'] }), `${v.x} + ${v.d} = ${v.y}`, `${v.x} + ${v.y} = ${v.s}`] }); };
  // (1) ist noch nicht nach y aufgelöst.
  const sysN2 = (n, o = {}) => { const s = sysN(n === 'E' ? 'M' : n, { kv: n === 'M' || n === 'E' ? o.kv ?? [2, 3, -1, -2] : [1], b0: true }), y1 = s.g1, m = Q(s.m), b = Q(s.b);
    const g1 = n === 'F' ? G([[1, 'y'], [neg(m), 'x']], [[b, '']]) : wahl([GS(neg(m), 1, b), G([[1, 'y'], [neg(m), 'x']], [[b, '']]), ...(n === 'E' ? [GS(mal(m, 2), -2, mal(neg(b), 2)), G([[m, 'x'], [-1, 'y'], [b, '']], [[0, '']])] : [])]);
    return { ...s, g1, y1, m1: m, b1: b }; };
  const HN2 = (n, s) => H(n, n === 'F' ? 'Gleichung (1) muss mit y beginnen. Schreibe dann ihre rechte Seite für y in Gleichung (2).' : 'Löse zuerst Gleichung (1) nach y auf. Setze den Term dann in Klammern in Gleichung (2) ein.', n === 'F' ? 'Aus y − 3x = 2 wird y = 3x + 2.' : 'Aus y − 3x = 2 wird y = 3x + 2. Aus x + y = 5 wird y = −x + 5.', `Aus Gleichung (1) wird ${s.y1.text}. Die neue Gleichung ist ${s.ans.ansatz}.`);
  const nUmErgebnis = (n) => () => { const s = sysN2(n); return ergebnis(n, s, [`Aus Gleichung (1) wird ${s.y1.text}.`, `Setze für y ein: ${s.ans.ansatz}`], HN2(n, s)); };
  const nAnsatz2 = (n, o = {}) => () => { const s = sysN2(n); return ansatzWahl(n, s, [`Aus Gleichung (1) wird ${s.y1.text}.`, nSatz(n), 'Kreuze die neue Gleichung an.'], HN2(n, s), { bild: o.bild ?? true }); };
  const nUmLuecke = (n, bild) => () => { const s = sysN2(n);
    return lueckenGl(Z(`Gleichung (1) lautet ${s.g1.text}.`, 'Löse sie nach y auf.', 'Ergänze.'), s.m1, s.b1, [[-s.m1.z, 'gl-gegenoperation'], [s.b1.z, 'fkt-m-b-vertauscht']], [[s.m1.z, 'fkt-m-b-vertauscht']], H(n, 'Bringe das Glied mit x auf die andere Seite. Rechne dazu auf beiden Seiten gleich.', 'Aus y − 3x = 2 wird y = 3x + 2.', `Am Ende steht ${s.y1.text}.`), { ...(bild ? { bild: lbild(R(n), s.m1, s.b1) } : {}), nachweis: [GLEICHE(s.g1, s.y1)] }); };
  const nKette2 = (n, o = {}) => () => { const s = sysN2(n, o);
    return kette(n, AUF.N, s, n === 'G' ? 'Setze den Term für y in Gleichung (2) ein.' : 'Löse Gleichung (1) nach y auf und setze den Term in Gleichung (2) ein.', HN2(n, s), { pp: o.pp, ...(n === 'G' ? { vorab: [umWahl(s)] } : {}), nachweis: [GLEICHE(s.g1, s.y1)] }); };
  const nSachG = (n, i, bild) => () => { const v = alter(i), xs = Array.from({ length: 5 }, (_, j) => Math.max(1, v.x - 2) + j), g2 = v.g2, g1 = v.g1;
    return lgs(n, Z(...v.k.t(v.s, v.d, v.a, v.b), ...SYS(g1, g2), `Setze den Term für y in Gleichung (2) ein: ${v.ans.ansatz}`, 'Löse diese Gleichung.', 'Gib dann die Lösung an.'), g1, g2, H(n, 'In Gleichung (2) steht für y jetzt der Term aus Gleichung (1).', 'Fasse zuerst die Glieder mit x zusammen.', `2x + ${v.d} = ${v.s}`),
      { weg: 'ergebnis', ansatz: v.ans.ansatz, kettentext: 'Gib x an.', antwort: antwort(v.k.aw(v.x, v.y, v.a, v.b), [[v.k.aw(v.y, v.x, v.a, v.b), 'lgs-paar-vertauscht'], [v.k.aw(v.x, v.s, v.a, v.b), 'sach-frage-verfehlt']]), ...(bild ? { bild: wbild({ namen: v.k.kopf(v.a, v.b), paare: xs.map((x) => [x, x + v.d]) }) } : {}) }); };
  // Zwei Sorten: (1) x + y = s, (2) a·x + b·y = c.
  const SN = [
    { t: (s, c) => `In einem Stall der Burg leben Hasen und Hühner. Zusammen sind es ${s} Tiere mit ${c} Beinen.`, a: [4], b: [2], fuer: ['x für die Zahl der Hasen, y für die Zahl der Hühner', 'x für die Zahl der Tiere, y für die Zahl der Beine', 'x für die Beine der Hasen, y für die Beine der Hühner'], aw: (x, y) => `Es sind ${x} Hasen und ${y} Hühner.` },
    { t: (s, c, a, b) => `Zum Ritterturnier kommen Erwachsene und Kinder, zusammen ${s} Gäste. Eine Karte kostet für Erwachsene ${a} € und für Kinder ${b} €. Die Kasse nimmt ${c} € ein.`, a: [6, 8, 9], b: [3, 4, 5], fuer: ['x für die Zahl der Erwachsenen, y für die Zahl der Kinder', 'x für die Zahl der Gäste, y für die Einnahmen in €', 'x für den Preis für Erwachsene, y für den Preis für Kinder'], aw: (x, y) => `Es kommen ${x} Erwachsene und ${y} Kinder.` },
    { t: (s, c, a, b) => `Im Rittersaal stehen große Tische mit ${a} Plätzen und kleine Tische mit ${b} Plätzen. Es sind ${s} Tische mit zusammen ${c} Plätzen.`, a: [8, 10], b: [4, 6], fuer: ['x für die Zahl der großen Tische, y für die Zahl der kleinen Tische', 'x für die Zahl der Tische, y für die Zahl der Plätze', 'x für die Plätze an großen Tischen, y für die Plätze an kleinen Tischen'], aw: (x, y) => `Es sind ${x} große und ${y} kleine Tische.` },
    { t: (s, c, a, b) => `Ein Händler auf dem Burgmarkt mischt zwei Teesorten. Sorte A kostet ${a} € je kg, Sorte B kostet ${b} € je kg. Die ${s} kg Mischung kosten zusammen ${c} €.`, a: [12, 14, 16], b: [6, 8, 10], fuer: ['x für die Menge von Sorte A in kg, y für die Menge von Sorte B in kg', 'x für den Preis von Sorte A, y für den Preis von Sorte B', 'x für die Menge der Mischung in kg, y für ihren Preis in €'], aw: (x, y) => `Die Mischung enthält ${x} kg von Sorte A und ${y} kg von Sorte B.` },
  ];
  const sorten = (i) => suche(() => { const k = SN[i], a = wahl(k.a), b = wahl(k.b), x = zz(2, 9), y = zz(2, 9), s = x + y, c = a * x + b * y, g1 = GS(1, 1, s), g2 = GS(a, b, c); return { k, a, b, x, y, s, c, g1, g2, ans: ansN(GY(-1, s), g2) }; }, (v) => v.x !== v.y && v.a !== v.b);
  const nSach = (n, i) => () => { const v = sorten(i), k = v.k, text = `${k.t(v.s, v.c, v.a, v.b)} Bestimme die beiden Anzahlen mit dem Einsetzungsverfahren.`.replace('die beiden Anzahlen', i === 3 ? 'die beiden Mengen' : 'die beiden Anzahlen');
    const aw = antwort(k.aw(v.x, v.y), [[k.aw(v.y, v.x), 'lgs-paar-vertauscht'], [k.aw(v.s, v.c), 'sach-frage-verfehlt']]), wie = 'Löse Gleichung (1) nach y auf und setze den Term in Gleichung (2) ein.';
    const hilfen = H(n, 'Die erste Gleichung zählt die Stücke, die zweite den Wert. Löse die erste Gleichung nach y auf und setze in die zweite ein.', `Aus Gleichung (1) wird y = −x + ${v.s}.`);
    if (n === 'M') return kette(n, null, v, wie, hilfen, { text, fuer: fuerWahl(k), vorab: [wahlteil('Wähle das passende Gleichungssystem.', `(1) x + y = ${v.s} und (2) ${v.g2.text}`, [[`(1) x + y = ${v.c} und (2) ${v.a}x + ${v.b}y = ${v.s}`, 'sach-falsche-rechnung'], [`(1) x + y = ${v.s} und (2) ${v.b}x + ${v.a}y = ${v.c}`, 'gl-x-falsch-festgelegt'], [`(1) x · y = ${v.s} und (2) ${v.g2.text}`, 'sach-falsche-rechnung']])], antwort: aw });
    return kette(n, null, v, wie, hilfen, { text: Z(text, `(1) ${v.g1.text}`), fuer: fuerWahl(k), aufstellen: { text: 'Stelle Gleichung (2) auf.', vor: '(2) ', nach: ` = ${v.c}`, loesung: v.g2.links, typischeFehler: [{ wert: `${v.b}x + ${v.a}y`, fehlvorstellung: 'gl-x-falsch-festgelegt' }, { wert: 'x + y', fehlvorstellung: 'sach-falsche-rechnung' }] }, antwort: aw }); };
  const nFehler2 = (n) => () => { const s = sysN2('M', { kv: [-1, -2, -3] }), k = klammerZeilen(s), kn = kind(), falsch = einzig([[k.ohne], [k.erstes], [`${summe([[s.a, 'x'], [-s.kv * s.m, 'x'], [-s.kv * s.b, '']])} = ${qt(s.g2.c)}`]].filter(([t]) => t !== k.richtig && t !== k.halb && !gleich(wurzel(t, 'x') ?? Q(98765), Q(s.x))));
    if (falsch.length < 3 || gleich(wurzel(k.halb, 'x') ?? Q(98765), Q(s.x))) return null;
    return auswahl(Z(`${kn} setzt ein und schreibt: ${s.ans.ansatz}. In der nächsten Zeile steht: ${k.halb}. Beurteile diese Zeile.`, ...SYS(s.g1, s.g2)), [opt(`Das stimmt nicht. Richtig ist ${k.richtig}.`, true), opt('Das stimmt.', false, 'minusklammer-halb'), ...falsch.map(([t]) => opt(`Das stimmt nicht. Richtig ist ${t}.`, false))],
      H(n, 'Das Minus und die Zahl vor der Klammer gelten für jedes Glied in der Klammer.'), { nachweis: [URTEIL(false), SYSTEM(s.g1, s.g2, s.x, s.y), ANSATZOPT('x', s.x)] }); };
  const nHeft2 = (n) => () => heft(n, sysN2(n), VERF.N);

  sechs(N2, 'F', [nAlter('F', 0), nUmErgebnis('F'), nAlter('F', 1), nAnsatz2('F'), nAlter('F', 2), nUmErgebnis('F')]);
  sechs(N2, 'G', [nUmLuecke('G', true), nKette2('G'), nSachG('G', 0, true), nKette2('G', { pp: true }), nAnsatz2('G'), nKette2('G', { pp: true })]);
  sechs(N2, 'M', [nKette2('M', { kv: [2, 3], pp: true }), nSach('M', 0), nKette2('M', { pp: true }), nSach('M', 1), nHeft2('M'), nSach('M', 2)]);
  sechs(N2, 'E', [nKette2('E', { pp: true }), nSach('E', 3), nFehler2('E'), nKette2('E', { pp: true }), nHeft2('E'), nSach('E', 1)]);

  // ================= A1: Additions- und Subtraktionsverfahren direkt =================
  const aSatz = (s) => (s.art === 'plus' ? 'Addiere die beiden Gleichungen.' : 'Subtrahiere Gleichung (2) von Gleichung (1).');
  const aLuecken = (n, o = {}) => () => { const s = sysA(n, { minKu: 2, ...o });
    return lueckenXY(n, s, [aSatz(s), 'Ergänze.', `{{k}}x = {{c}}`], HA(n, s), { mehr: { k: lk(s.ans.ku.z, [[plus(s.g1.a, s.g2.a).z, 'lgs-subtraktion-vorzeichen']]), c: lk(s.ans.c.z, [[s.art === 'plus' ? minus(s.g1.c, s.g2.c).z : plus(s.g1.c, s.g2.c).z, s.art === 'plus' ? 'sach-falsche-rechnung' : 'lgs-subtraktion-vorzeichen']]) }, nachweis: [AUSWERT(`${qt(s.g1.a)} ${s.art === 'plus' ? '+' : '−'} ${s.g2.a.z < 0 ? `(${qt(s.g2.a)})` : qt(s.g2.a)}`, 0, 0, s.ans.ku, { luecke: 'k' }), AUSWERT(`${qt(s.g1.c)} ${s.art === 'plus' ? '+' : '−'} ${s.g2.c.z < 0 ? `(${qt(s.g2.c)})` : qt(s.g2.c)}`, 0, 0, s.ans.c, { luecke: 'c' })] }); };
  const aAnsatz = (n, o = {}) => () => { const s = sysA(n, o); return ansatzWahl(n, s, [aSatz(s), 'Kreuze die neue Gleichung an.'], HA(n, s), { bild: true }); };
  const aErgebnis = (n, o = {}) => () => { const s = sysA(n, o); return ergebnis(n, s, [`${s.art === 'plus' ? 'Addiere die Gleichungen' : 'Subtrahiere die Gleichungen'}: ${s.ans.ansatz}`], HA(n, s)); };
  const aArt = (n, o = {}) => () => { const s = sysA(n, { minKu: 1, ...o }), bild = sysBild(R(n), s.g1, s.g2), weg = s.weg;
    if (!bild && einfach(n)) return null;
    return auswahl(Z(...SYS(s.g1, s.g2), `Die Variable ${weg} soll wegfallen.`, 'Kreuze die passende Rechnung an.'), [opt('Addiere die beiden Gleichungen.', s.art === 'plus', s.art === 'plus' ? undefined : 'lgs-subtraktion-vorzeichen'), opt('Subtrahiere die beiden Gleichungen.', s.art === 'minus', s.art === 'minus' ? undefined : 'lgs-subtraktion-vorzeichen'), opt('Multipliziere die beiden Gleichungen.', false)],
      H(n, `Sieh dir die Glieder mit ${weg} an. Stehen dort entgegengesetzte Zahlen, addierst du.`, 'Stehen dort gleiche Zahlen, subtrahierst du.', s.art === 'plus' ? `${weg} und −${weg} ergeben zusammen 0.`.replace(/−/, n === 'F' ? 'minus ' : '−') : `${weg} minus ${weg} ergibt 0.`), { ...(bild ? { bild } : {}), nachweis: [WEGFALL(s.g1, s.g2, weg, s.art), ...(bild ? [BILDSYS(s.g1, s.g2)] : [])] }); };
  const aKette = (n, o = {}) => () => { const s = sysA(n, o), bild = o.bild ? sysBild(R(n), s.g1, s.g2) : undefined;
    if (o.bild && !bild) return null;
    return kette(n, s.art === 'plus' ? AUF.A : AUF.S, s, o.ordnen ? 'Ordne zuerst Gleichung (1). Addiere oder subtrahiere dann so, dass eine Variable wegfällt.' : WIE[s.art], HA(n, s), { pp: o.pp, bild }); };
  const aSubWahl = (n) => () => { const s = sysA(n, { art: 'minus' }), falsch = einzig(s.ans.fehler.filter(([t]) => t && t !== s.ans.ansatz && !gleich(wurzel(t, s.ans.variable) ?? Q(98765), q(sol(s))))).slice(0, 3);
    if (falsch.length < 3) return null;
    return auswahl(Z('Gleichung (2) wird von Gleichung (1) subtrahiert. Kreuze die Gleichung an, die dabei entsteht.', ...SYS(s.g1, s.g2)), [opt(s.ans.ansatz, true), ...falsch.map(([t, fv]) => opt(t, false, fv))], H(n, 'Subtrahiere Glied für Glied, auch auf der rechten Seite. Minus ein negatives Glied ergibt Plus.', 'Schreibe die Gleichungen genau untereinander.'), { nachweis: [SYSTEM(s.g1, s.g2, s.x, s.y), ANSATZOPT(s.ans.variable, sol(s)), { ...WEGFALL(s.g1, s.g2, s.weg, 'minus'), ziel: false }] }); };
  const aFehler = (n) => () => { const s = sysA('M', { art: 'minus' }); return fehlerAnsatz(n, s, VERF.S, s.ans.falschLinks ?? s.ans.falschRechts, 'lgs-subtraktion-vorzeichen', [s.ans.falschRechts, `${summe([[s.ans.ku, s.ans.variable]])} = ${qt(s.g1.c)}`, `${summe([[neg(s.ans.ku), s.ans.variable]])} = ${qt(s.ans.c)}`, `${summe([[s.ans.ku, s.ans.variable]])} = ${qt(neg(s.ans.c))}`]); };
  const aParam = (n) => () => param(n, sysA('M', {}));
  const aHeft = (n) => () => heft(n, n === 'M' ? sysA('M', { weg: 'y' }) : sysA('E', { ordnen: true }), VERF.A);

  sechs(A1, 'F', [aLuecken('F', { art: 'plus' }), aAnsatz('F', { art: 'plus' }), aErgebnis('F', { art: 'plus' }), aArt('F', { art: 'plus' }), aLuecken('F', { art: 'plus' }), aErgebnis('F', { art: 'plus' })]);
  sechs(A1, 'G', [aAnsatz('G', { art: 'plus' }), aKette('G', { art: 'plus', bild: true }), aArt('G'), aKette('G', { art: 'minus' }), aKette('G', { art: 'plus', pp: true }), aKette('G', { art: 'minus', pp: true })]);
  sechs(A1, 'M', [aKette('M', { art: 'minus' }), aKette('M', { weg: 'x', pp: true }), aSubWahl('M'), aKette('M', { art: 'plus' }), aHeft('M'), aKette('M', { art: 'minus', pp: true })]);
  sechs(A1, 'E', [aKette('E', { ordnen: true }), aFehler('E'), aParam('E'), aKette('E', { weg: 'x', ordnen: true, pp: true }), aHeft('E'), aKette('E', { bruch: true, pp: true })]);

  // ================= A2: Vervielfachen, Verfahren wählen, Sachaufgaben =================
  const SP = [
    { t: (a1, b1, c1, a2, b2, c2) => `An der Burgkasse bezahlt Familie A für ${a1} Erwachsene und ${b1} Kinder ${c1} €. Familie B bezahlt für ${a2} Erwachsene und ${b2} Kinder ${c2} €.`.replace(/\b1 Erwachsene\b/g, '1 Erwachsenen').replace(/\b1 Kinder\b/g, '1 Kind'), zeilen: ['Erwachsene zahlen {{x}} €.', 'Kinder zahlen {{y}} €.'], fuer: ['x für den Preis für Erwachsene in €, y für den Preis für Kinder in €', 'x für die Zahl der Erwachsenen, y für die Zahl der Kinder', 'x für Familie A, y für Familie B'], aw: (x, y) => `Erwachsene zahlen ${x} € und Kinder zahlen ${y} €.` },
    { t: (a1, b1, c1, a2, b2, c2) => `Auf dem Burgmarkt kosten ${a1} Holzschwerter und ${b1} Schilde zusammen ${c1} €. Dagegen kosten ${a2} Holzschwerter und ${b2} Schilde zusammen ${c2} €.`.replace(/\b1 Holzschwerter\b/g, '1 Holzschwert').replace(/\b1 Schilde\b/g, '1 Schild'), zeilen: ['Ein Holzschwert kostet {{x}} €.', 'Ein Schild kostet {{y}} €.'], fuer: ['x für den Preis von einem Holzschwert in €, y für den Preis von einem Schild in €', 'x für die Zahl der Holzschwerter, y für die Zahl der Schilde', 'x für den ersten Einkauf, y für den zweiten Einkauf'], aw: (x, y) => `Ein Holzschwert kostet ${x} € und ein Schild kostet ${y} €.` },
  ];
  // Zwei Einkäufe. art 'minus': gleiche Zahl bei y; 'mal': erst eine Gleichung vervielfachen; 'beide': beide vervielfachen.
  const einkauf = (i, art) => suche(() => { const k = SP[i], x = zz(4, 12), y = suche(() => zz(2, 8), (v) => v !== x && v < x);
    const [a1, b1, a2, b2] = art === 'minus' ? (() => { const b = wahl([1, 2]), a = wahl([1, 2]); return [a + wahl([1, 2]), b, a, b]; })() : art === 'mal' ? wahl([[2, 2, 1, 1], [3, 2, 1, 1], [2, 4, 1, 2], [1, 3, 2, 1], [3, 4, 2, 2]]).map((z, j, l) => (j === 0 && l[0] * l[3] === l[2] * l[1] ? z + 1 : z)) : wahl([[2, 3, 3, 2], [3, 2, 2, 3], [2, 3, 1, 2], [4, 3, 3, 2]]);
    const g1 = GS(a1, b1, a1 * x + b1 * y), g2 = GS(a2, b2, a2 * x + b2 * y);
    const f = art === 'minus' ? [1, -1] : art === 'mal' ? [1, -b1 / b2] : [b2, -b1], v1 = mal_(g1, f[0]), v2 = mal_(g2, f[1]), e = addieren(v1, v2, 'y');
    return { k, x, y, a1, b1, a2, b2, g1, g2, v1, v2, f, art: 'plus', weg: 'y', text: k.t(a1, b1, g1.c.z, a2, b2, g2.c.z), ans: art === 'minus' ? ansA(g1, g2, 'y') : e && { ...e, fehler: [[addieren(v1, GS(mal(g2.a, f[1]), mal(g2.b, f[1]), g2.c), 'y')?.ansatz, 'lgs-eine-seite-vervielfacht'], [e.falschRechts, 'sach-falsche-rechnung']] } }; },
  (v) => v.ans && Number.isInteger(v.f[1]) && loese(v.g1, v.g2).art === 'eine' && Math.abs(v.ans.ku.z) >= 1 && v.g1.c.z <= 99);
  const aArtF = (n) => aArt(n, {});
  const aSubLuecken = (n) => aLuecken(n, { art: 'minus' });
  const aSachG = (n, i) => () => { const v = einkauf(i, 'minus');
    return luecken(Z(...v.text.split(/(?<=\.) /), ...SYS(v.g1, v.g2), 'Subtrahiere Gleichung (2) von Gleichung (1).', 'Ergänze.', ...v.k.zeilen), { x: lk(v.x, [[v.y, 'lgs-paar-vertauscht']]), y: lk(v.y, [[v.x, 'lgs-nur-eine-variable']]) }, H(n, 'Beim Subtrahieren fällt y weg. Es bleibt eine Gleichung mit x.', 'Setze x danach in eine Gleichung ein und berechne y.', `Die neue Gleichung ist ${v.ans.ansatz}.`), { nachweis: [SYSTEM(v.g1, v.g2, v.x, v.y, { luecken: ['x', 'y'] }), WEGFALL(v.g1, v.g2, 'y', 'minus')] }); };
  const aMalLuecke = (n) => () => { const s = sysMal('M'), f = Math.abs(s.f2), v = mal_(s.g2, f), z = (k, name) => `${k.z < 0 ? '− ' : '+ '}{{${name}}}`;
    const zeile = `${v.a.z < 0 ? '−' : ''}{{a}}x ${z(v.b, 'b')}y = ${v.c.z < 0 ? '−' : ''}{{c}}`;
    const mbild = sysBild(R(n), s.g1, s.g2);
    if (!mbild) return null;
    return luecken(Z(`(2) ${s.g2.text}`, `Nimm jedes Glied von Gleichung (2) mal ${f}.`, 'Ergänze die neue Gleichung.', zeile), { a: lk(Math.abs(v.a.z), [[Math.abs(s.g2.a.z), 'lgs-eine-seite-vervielfacht']]), b: lk(Math.abs(v.b.z), [[Math.abs(s.g2.b.z), 'lgs-eine-seite-vervielfacht']]), c: lk(Math.abs(v.c.z), [[Math.abs(s.g2.c.z), 'lgs-eine-seite-vervielfacht']]) },
      H(n, 'Nimm jede Zahl mal, auch die Zahl auf der rechten Seite.', `Steht vor x oder y keine Zahl, dann ist es 1 mal ${f}.`, `Auf der rechten Seite steht ${qt(v.c)}.`), { bild: mbild, nachweis: [GLEICHE(s.g2, v), AUSWERT(`${f} · ${Math.abs(s.g2.a.z)}`, 0, 0, Math.abs(v.a.z), { luecke: 'a' }), AUSWERT(`${f} · ${Math.abs(s.g2.b.z)}`, 0, 0, Math.abs(v.b.z), { luecke: 'b' }), AUSWERT(`${f} · ${Math.abs(s.g2.c.z)}`, 0, 0, Math.abs(v.c.z), { luecke: 'c' })] }); };
  const malText = (s) => (s.f1 === 1 ? `Vervielfache Gleichung (2) so, dass y beim Addieren wegfällt.` : 'Vervielfache beide Gleichungen so, dass y beim Addieren wegfällt.');
  const aKetteMal = (n, o = {}) => () => { const s = sysMal(n, o); return kette(n, AUF.A, s, malText(s), HMAL(n, s), { pp: o.pp, nachweis: [GLEICHE(s.g1, s.v1), GLEICHE(s.g2, s.v2)] }); };
  const aSach = (n, i, art) => () => { const v = einkauf(i, art), k = v.k, text = `${v.text} Bestimme die beiden Preise mit dem Additionsverfahren.`, aw = antwort(k.aw(v.x, v.y), [[k.aw(v.y, v.x), 'lgs-paar-vertauscht'], [k.aw(v.g1.c.z, v.g2.c.z), 'sach-frage-verfehlt']]);
    const wie = art === 'mal' ? 'Vervielfache Gleichung (2) so, dass y beim Addieren wegfällt.' : 'Vervielfache beide Gleichungen so, dass y beim Addieren wegfällt.', hilfen = H(n, 'Zu jedem Einkauf gehört eine Gleichung: Anzahl mal Preis plus Anzahl mal Preis ist der Betrag.', `Nach dem Vervielfachen steht da: ${v.v1.text} und ${v.v2.text}.`);
    if (n === 'M') return kette(n, null, v, wie, hilfen, { text, fuer: fuerWahl(k), vorab: [wahlteil('Wähle das passende Gleichungssystem.', `(1) ${v.g1.text} und (2) ${v.g2.text}`, einzig([[`(1) ${GS(v.a1, v.a2, v.g1.c).text} und (2) ${GS(v.b1, v.b2, v.g2.c).text}`, 'gl-x-falsch-festgelegt'], [`(1) x + y = ${v.g1.c.z} und (2) x + y = ${v.g2.c.z}`, 'sach-falsche-rechnung'], [`(1) ${GS(v.a1, v.b1, v.g2.c).text} und (2) ${GS(v.a2, v.b2, v.g1.c).text}`, 'sach-falsche-rechnung']].filter(([t]) => t !== `(1) ${v.g1.text} und (2) ${v.g2.text}`)))], antwort: aw });
    return kette(n, null, v, wie, hilfen, { text: Z(text, `(1) ${v.g1.text}`), fuer: fuerWahl(k), aufstellen: { text: 'Stelle Gleichung (2) auf.', vor: '(2) ', nach: ` = ${v.g2.c.z}`, loesung: v.g2.links, typischeFehler: [{ wert: GS(v.b2, v.a2, 0).links, fehlvorstellung: 'gl-x-falsch-festgelegt' }, { wert: 'x + y', fehlvorstellung: 'sach-falsche-rechnung' }] }, antwort: aw }); };
  // Welches Verfahren passt ohne Umformen: Einsetzen, Addieren oder Subtrahieren.
  const aVerfahren = (n) => () => { const typ = wahl(['N', 'plus', 'minus']), s = typ === 'N' ? sysN('M', { kv: [2, 3, -2] }) : sysA('M', { art: typ });
    if (typ === 'N' && (addieren(s.g1, s.g2, 'x') || addieren(s.g1, s.g2, 'y'))) return null;
    return auswahl(Z('Kreuze das Verfahren an, das hier ohne weiteres Umformen zum Ziel führt.', ...SYS(s.g1, s.g2)), [opt('Gleichsetzungsverfahren, denn beide Gleichungen sind nach derselben Variable aufgelöst.', false, 'lgs-gleichsetzen-falsch'), opt('Einsetzungsverfahren, denn eine Gleichung ist nach einer Variable aufgelöst.', typ === 'N'), opt('Additionsverfahren, denn beim Addieren fällt eine Variable weg.', typ === 'plus', typ === 'minus' ? 'lgs-subtraktion-vorzeichen' : undefined), opt('Subtraktionsverfahren, denn beim Subtrahieren fällt eine Variable weg.', typ === 'minus', typ === 'plus' ? 'lgs-subtraktion-vorzeichen' : undefined)],
      H(n, 'Prüfe zuerst, ob eine Gleichung mit „y =“ oder „x =“ beginnt. Vergleiche sonst die Zahlen vor x und vor y.', 'Gleiche Zahlen: subtrahieren. Entgegengesetzte Zahlen: addieren.'), { nachweis: typ === 'N' ? [SYSTEM(s.g1, s.g2, s.x, s.y), FREI('Gleichung (1) ist nach y aufgelöst, keine Vorzahlen passen zusammen')] : [WEGFALL(s.g1, s.g2, s.weg, typ)] }); };
  const aFrei = (n) => () => { const s = n === 'M' ? wahl([() => sysMal('M'), () => sysN('M', { kv: [2, -2, 3] }), () => sysA('M', {})])() : (() => { const v = sysMal('E', { beide: true }); return { ...v, g1: G([[v.g1.a, 'x'], [v.g1.b, 'y'], [neg(v.g1.c), '']], [[0, '']]) }; })();
    return lgs(n, mitSys(n, null, s.g1, s.g2, 'Löse das Gleichungssystem mit einem Verfahren deiner Wahl.'), s.g1, s.g2, H(n, 'Sieh dir die Gleichungen an: Ist eine schon nach einer Variable aufgelöst, passt das Einsetzen. Sonst vervielfache und addiere.', `Die Lösung hat den x-Wert ${qt(s.x)}.`), { weg: 'paar', punktprobe: true, paartext: 'Rechne auf einem Blatt. Gib die Lösung als Zahlenpaar (x; y) an.' }); };
  const aFehlerMal = (n) => () => { const s = sysMal('M'), f = s.f2, kn = kind(), v = s.v2, falsch = GS(v.a, v.b, s.g2.c);
    if (s.g2.c.z === 0) return null;
    return auswahl(Z(`${kn} vervielfacht Gleichung (2) mit ${f < 0 ? `(${zt(f)})` : f} und schreibt: ${falsch.text}. Beurteile diese Zeile.`, ...SYS(s.g1, s.g2)), [opt(`Das stimmt nicht. Richtig ist ${v.text}.`, true), opt('Das stimmt.', false, 'lgs-eine-seite-vervielfacht'), opt(`Das stimmt nicht. Richtig ist ${GS(v.a, s.g2.b, v.c).text}.`, false, 'lgs-eine-seite-vervielfacht'), opt(`Das stimmt nicht. Richtig ist ${GS(s.g2.a, s.g2.b, v.c).text}.`, false, 'lgs-eine-seite-vervielfacht'), opt(`Das stimmt nicht. Richtig ist ${GS(v.a, v.b, neg(v.c)).text}.`, false, 'vorzeichen-vergessen')],
      H(n, 'Beim Vervielfachen wird jedes Glied malgenommen, links und rechts vom Gleichheitszeichen.'), { nachweis: [URTEIL(false), GLEICHE(s.g2, v), { art: 'gleicheoption', von: s.g2.text }] }); };
  const aHeft2 = (n) => () => heft(n, sysMal(n, { beide: n === 'E' }), VERF.A);

  sechs(A2, 'F', [aArt('F', { art: 'minus' }), aSubLuecken('F'), aErgebnis('F', { art: 'minus' }), aArt('F', { art: 'plus' }), aSubLuecken('F'), aErgebnis('F', { art: 'minus' })]);
  sechs(A2, 'G', [aMalLuecke('G'), aKette('G', { art: 'minus', pp: true, bild: true }), aSachG('G', 0), aArt('G'), aKette('G', { art: 'plus', pp: true }), aSachG('G', 1)]);
  sechs(A2, 'M', [aKetteMal('M'), aSach('M', 0, 'mal'), aKetteMal('M', { pp: true }), aVerfahren('M'), aHeft2('M'), aFrei('M')]);
  sechs(A2, 'E', [aKetteMal('E', { beide: true }), aSach('E', 1, 'beide'), aFehlerMal('E'), aKetteMal('E', { beide: true, pp: true }), aHeft2('E'), aFrei('E')]);
  return { ansK, sysK, ansN, sysN, ansA, sysA, sysMal, HK, HN, HA, HMAL, sol, kette, ergebnis, ansatzWahl, lueckenXY, zweite, fehlerAnsatz, param, heft, AUF, WIE, kAnsatz, kLuecken, kErgebnis, kKette, kZweite, kFehler, kParam, kHeft, SK, tarif, tarifTab, kTarifTab, kTarifAnsatz, sysK2, HK2, kUmErgebnis, kUmLuecke, umWahl, kKette2, sysWahl, fuerWahl, kSach, kFehler2, kBewegung, kHeft2, nSatz, nZahl, nAnsatz, nLuecken, nErgebnis, nKette, nZweite, klammerZeilen, nKlammer, nFehler, nParam, nHeft, SALT, alter, nAlter, sysN2, HN2, nUmErgebnis, nAnsatz2, nUmLuecke, nKette2, nSachG, SN, sorten, nSach, nFehler2, nHeft2, aSatz, aLuecken, aAnsatz, aErgebnis, aArt, aKette, aSubWahl, aFehler, aParam, aHeft, SP, einkauf, aArtF, aSubLuecken, aSachG, aMalLuecke, malText, aKetteMal, aSach, aVerfahren, aFrei, aFehlerMal, aHeft2 };
}
