// Aufgaben zum Abstecher 8.2.X1 „Drachenviereck und Raute“ (ADR 0069).
// Ein Lernziel für beide Figuren: Flächeninhalt aus den Diagonalen (A = {e·f⁄2}) und Umfang aus den Seiten.
// Die Figur steht auf der Spitze: Die Diagonale e läuft von unten nach oben, die Diagonale f quer. Beide Diagonalen sind gestrichelt.
// F: am Raster und mit kleinen ganzen Zahlen, immer mit Bild. G: Skizze und Text mit ganzen Zahlen. M: Dezimalzahlen, gemischte Einheiten, rückwärts,
// Teildreiecke. E: Diagonalen als Terme, Formel begründen, mehrere Schritte.

import { S, H, zz, wahl, mische, Z, opt, auswahl, luecken, kind, LF, Q, T, ganz, lk, fl, lg, term,
  NB, NF, NG, UM, FREI, URTEIL, FIGUREN, PAARE, rasterBild, skizze, faktorAufgabe, NACH_HOEHE, UF, HV, SV, EN, UZ, DS, dz, r1 } from './8-2-flaechen.mjs';

const K1 = '8.2.X1-K1';
const L = (x, e = 'cm') => T(Math.round(x * LF[e]), e);
const F = (x, e = 'cm') => T(Math.round(x * LF[e] ** 2), Q(e));
const ml = (x, e = 'cm') => Math.round(x * LF[e]), ma = (x, e = 'cm') => Math.round(x * LF[e] ** 2);
const nz = (x) => (ganz(x) ? x : dz(x));
// Pixel je Einheit in der Skizze (src/schueler/vieleckbilder.js): höchstens 360 Pixel breit und 220 hoch.
const PX = (E, Fd) => Math.min(360 / Fd, 220 / E);
const zs = (text) => String(text).split(/(?<=\.) /);
const W = { false: { ein: 'ein Drachenviereck', Ein: 'Ein Drachenviereck', des: 'des Drachenvierecks', das: 'Das Drachenviereck', pl: 'Drachenvierecke' }, true: { ein: 'eine Raute', Ein: 'Eine Raute', des: 'der Raute', das: 'Die Raute', pl: 'Rauten' } };

// Zieht ein Drachenviereck oder eine Raute. modus 'raster' (Ecken auf Gitterpunkten), 'exakt' (alle Seiten haben ein genaues Maß) oder 'frei' (nur die Diagonalen zählen).
// Liefert { raute, e, E, F (Diagonalen), lo, up (Abschnitte von e), a, b (Seiten unten und oben, nur bei 'exakt'), ecken, A (mm²), u (mm) }.
function zieh({ raute = false, modus = 'frei', k = 1, e = 'cm', maxH = 15 } = {}) {
  let h, lo, up, a = null, b = null;
  if (modus === 'raster') { h = zz(1, 3); up = zz(1, 3); lo = raute ? up : zz(up + 1, 5); if ((raute && h === up) || lo + up > 7) return null; }
  else if (modus === 'exakt') {
    h = wahl(Object.keys(NACH_HOEHE).map(Number).filter((x) => x <= maxH && (raute || NACH_HOEHE[x].length > 1)));
    const l = NACH_HOEHE[h], x = wahl(l), y = raute ? x : wahl(l.filter((z) => z !== x)), [o, u] = x[0] < y[0] ? [x, y] : [y, x];
    up = o[0]; lo = u[0]; b = r1(o[1] * k); a = r1(u[1] * k);
  } else { h = zz(2, 6); up = zz(2, 5); lo = raute ? up : up + zz(2, 6); if (raute && h === up) return null; }
  h = r1(h * k); lo = r1(lo * k); up = r1(up * k);
  const E = r1(lo + up), Fd = r1(2 * h), A = Math.round((E * Fd * LF[e] ** 2) / 2);
  if (E / Fd > 2.6 || Fd / E > 2.6 || !ganz((E * Fd * LF[e] ** 2) / 2) || /,\d{3}/.test(T(A, Q(e)))) return null;
  // Die Maße der Diagonalen stehen innen unter der Kreuzung, links und rechts von e. Dafür muss die Figur dort breit genug sein.
  if (modus !== 'raster') { const px = PX(E, Fd), platz = h * px * (1 - 26 / (lo * px)); if (platz < 20 + 8.6 * Math.max(L(E, e).length, L(Fd, e).length)) return null; }
  return { raute, e, E, F: Fd, lo, up, h, a, b, ecken: [[0, 0], [h, lo], [0, E], [-h, lo]], A, u: a == null ? null : Math.round(2 * (a + b) * LF[e]) };
}
const ziehe = (o) => { for (let i = 0; i < 80; i++) { const d = zieh(o); if (d) return d; } return null; };
// Stück fürs Bild: Diagonalen gestrichelt (mit oder ohne Maß), Seiten mit Maß. frage: 'e' oder 'f' trägt ein Fragezeichen.
function st(d, { diag = true, masse = true, seiten = false, frage = null, n = null } = {}) {
  const [A, B, C, D] = d.ecken, m = [], t = (name, x) => (name === frage ? { frage: true } : masse ? { text: L(x, d.e) } : {});
  const px = PX(d.E, d.F), lf = frage === 'f' ? 1 : L(d.F, d.e).length;
  if (diag) m.push({ p: A, q: C, linie: 'diagonale', bei: (d.lo - 17 / px) / d.E, seite: 1, ...t('e', d.E) }, { p: D, q: B, linie: 'diagonale', bei: 0.5 + (4.3 * lf + 13) / (px * d.F), seite: -1, ...t('f', d.F) });
  if (seiten) m.push({ p: A, q: B, text: L(d.a, d.e) }, { p: B, q: C, text: L(d.b, d.e) }, { p: C, q: D, text: L(d.b, d.e) }, { p: D, q: A, text: L(d.a, d.e) });
  return { ...(n ? { n } : {}), teile: [{ ecken: d.ecken }], hoehen: [], masse: m };
}
const bild = (d, o) => skizze([st(d, o)], d.e);
const AT = (d) => T(d.A, Q(d.e)), UT = (d) => T(d.u, d.e);
const rechnungA = (d) => `${L(d.E, d.e)} · ${L(d.F, d.e)} : 2 = ${AT(d)}`;
const rechnungU = (d) => (d.raute ? `4 · ${L(d.a, d.e)} = ${UT(d)}` : `2 · (${L(d.a, d.e)} + ${L(d.b, d.e)}) = ${UT(d)}`);
const fehlerA = (d) => [[2 * d.A, HV], ...(d.a ? [[ma(d.a * d.b, d.e), DS]] : []), [ma(2 * (d.E + d.F), d.e), UF]].filter(([w]) => ganz(w) && w !== d.A);
const fehlerU = (d) => [[ml(2 * (d.E + d.F), d.e), DS], [ml(d.E + d.F, d.e), DS], [ml(d.a + d.b, d.e), 'umfang-halb']].filter(([w]) => ganz(w) && w !== d.u);
const form = (d) => (d.raute ? 'raute' : 'drachen');
const mE = (d) => ({ e: L(d.E, d.e), f: L(d.F, d.e) });

const BSP_A = ['e = 6 cm und f = 4 cm: 6 cm · 4 cm = 24 cm². Die Hälfte ist 12 cm².', 'e = 10 cm und f = 5 cm: 10 cm · 5 cm = 50 cm². Die Hälfte ist 25 cm².', 'e = 9 cm und f = 6 cm: 9 cm · 6 cm = 54 cm². Die Hälfte ist 27 cm².'];
const BSP_U = ['Raute mit der Seite 5 cm: 4 · 5 cm = 20 cm.', 'Drachenviereck mit den Seiten 4 cm und 7 cm: 4 cm + 7 cm = 11 cm. Dann 2 · 11 cm = 22 cm.', 'Raute mit der Seite 9 cm: 4 · 9 cm = 36 cm.'];
const hA = (n, raster) => H(n, n === 'E' ? 'Schreibe die Formel A = {e·f⁄2} auf und setze ein. Achte am Ende auf die Einheit.' : n === 'M' ? 'Es gilt A = {e·f⁄2}. Beide Diagonalen brauchen dieselbe Einheit.' : 'Rechne Diagonale mal Diagonale. Teile das Ergebnis durch 2.', BSP_A,
  raster ? 'Die Diagonalen sind gestrichelt. Zähle die Kästchen an jeder Diagonale.' : n === 'M' ? 'Die Seiten gehören nicht in die Formel für den Flächeninhalt. Nimm nur die Diagonalen.' : 'Die Diagonalen sind gestrichelt. Sie verbinden zwei Ecken quer durch die Figur.');
const hU = (n) => H(n, n === 'E' || n === 'M' ? 'Der Umfang ist die Summe der vier Seiten. Die Diagonalen gehören nicht zum Rand.' : 'Der Umfang ist der Weg einmal außen um die Figur. Addiere die vier Seiten.', BSP_U, n === 'M' ? 'In der Raute sind alle vier Seiten gleich lang. Im Drachenviereck gibt es zwei Paare gleich langer Seiten.' : 'Die gestrichelten Linien liegen innen. Sie zählen nicht mit.');
const hS = (n) => H(n, n === 'E' ? 'Überlege zuerst, ob der Rand oder die Fläche gefragt ist. Rechne dann Schritt für Schritt und prüfe die Einheit.' : 'Ein Rahmen läuft außen herum: Das ist der Umfang. Glas und Farbe bedecken die Fläche: Das ist der Flächeninhalt.', [BSP_U[0], BSP_A[1], BSP_A[2]], 'Lies den Text noch einmal: Geht es um den Rand oder um die Fläche?');

// Sachzusammenhänge: [Satz, Raute?, Rand (Umfang), Fläche]
const SACH = [['Ein Fenster der Burgkapelle hat die Form von einer Raute.', true, 'Um das Fenster kommt ein Rahmen aus Blei.', 'In das Fenster kommt buntes Glas.'], ['Ein Schild am Burgtor hat die Form von einem Drachenviereck.', false, 'Der Rand vom Schild wird mit Eisen beschlagen.', 'Das Schild wird rot bemalt.'],
  ['Eine Fliese hat die Form von einer Raute.', true, 'Um die Fliese kommt eine Fuge.', 'Die Fliese wird glasiert.'], ['Ein Beet im Burggarten hat die Form von einem Drachenviereck.', false, 'Um das Beet kommt eine Kante aus Stein.', 'Auf das Beet kommt frische Erde.']];
const FAKTOREN_K = [['Beide Diagonalen werden verdoppelt.', 4], ['Die Diagonale e wird verdoppelt. Die Diagonale f bleibt gleich.', 2], ['Die Diagonale e wird verdoppelt. Die Diagonale f wird halbiert.', 1], ['Die Diagonale f wird halbiert. Die Diagonale e bleibt gleich.', 0.5], ['Die Diagonale e wird verdreifacht. Die Diagonale f bleibt gleich.', 3]];

export function drachen8() {
  S(K1, 'F', [
    () => { const d = ziehe({ raute: true, modus: 'raster' }); if (!d) return null; const b = rasterBild([st(d, { masse: false })]); if (!b) return null;
      return luecken(Z('Das Bild zeigt eine Raute auf dem Raster.', 'Die Diagonalen sind gestrichelt.', 'Lies ihre Längen ab und berechne den Flächeninhalt.', 'Diagonale von unten nach oben: e = {{e}} cm', 'Diagonale von links nach rechts: f = {{f}} cm', 'Flächeninhalt: A = {{A}} cm²'), { e: lk(d.E), f: lk(d.F), A: lk(d.A / 100, [[d.A / 50, HV]]) }, hA('F', true), { bild: b, nachweis: [rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { const d = ziehe({ modus: 'frei' }); if (!d) return null;
      return luecken(Z('Das Bild zeigt ein Drachenviereck.', 'Berechne den Flächeninhalt.', 'Setze die Diagonalen ein.', 'A = {{e}} cm · {{f}} cm : 2', 'A = {{A}} cm²'), { e: lk(d.E), f: lk(d.F), A: lk(d.A / 100, [[d.A / 50, HV]]) }, hA('F'), { bild: bild(d), reihenfolgeEgal: ['e', 'f'], nachweis: [rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { const d = ziehe({ raute: true, modus: 'exakt', maxH: 8 }); if (!d) return null;
      return luecken(Z('Das Bild zeigt eine Raute.', 'Berechne den Umfang.', 'u = 4 · {{a}} cm', 'u = {{u}} cm'), { a: lk(d.a), u: lk(d.u / 10, [[d.a * 2, 'umfang-halb']]) }, hU('F'), { bild: bild(d, { diag: false, seiten: true }), nachweis: [rechnungU(d), NB('umfang', UT(d))] }); },
    () => { const d = ziehe({ raute: zz(0, 1) === 1, modus: 'frei' }); if (!d) return null; const w = W[d.raute];
      return auswahl(Z(`Das Bild zeigt ${w.ein}.`, 'Kreuze die Rechnung für den Flächeninhalt an.'), [opt(`A = ${L(d.E)} · ${L(d.F)} : 2`, true), opt(`A = ${L(d.E)} · ${L(d.F)}`, false, HV), opt(`A = 2 · (${L(d.E)} + ${L(d.F)})`, false, UF)], hA('F'), { bild: bild(d), nachweis: [rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { for (let i = 0; i < 300; i++) { const ds = [0, 1, 2].map((k) => zieh({ raute: k === 1, modus: 'raster' })); if (ds.some((d) => !d || d.E > 5) || new Set(ds.map((d) => d.A)).size < 3) continue;
        const m = mische(ds), b = rasterBild(m.map((d, k) => st(d, { masse: false, n: 'ABC'[k] }))); if (!b) continue; const ziel = wahl(m).A;
        return auswahl(Z('Das Bild zeigt drei Figuren auf dem Raster.', `Kreuze die Figur mit dem Flächeninhalt ${T(ziel, 'cm²')} an.`), m.map((d, k) => opt('ABC'[k], d.A === ziel)), hA('F', true), { bild: b, nachweis: [...m.map((d, k) => NB('inhalt', AT(d), 'ABC'[k])), FIGUREN(T(ziel, 'cm²'))] }); }
      return null; },
    () => { const d = ziehe({ modus: 'exakt', maxH: 8 }); if (!d) return null;
      return luecken(Z('Das Bild zeigt ein Drachenviereck.', 'Berechne den Umfang.', 'u = 2 · ({{a}} cm + {{b}} cm)', 'u = {{u}} cm'), { a: lk(d.a), b: lk(d.b), u: lk(d.u / 10, [[r1(d.a + d.b), 'umfang-halb']]) }, hU('F'), { bild: bild(d, { diag: false, seiten: true }), reihenfolgeEgal: ['a', 'b'], nachweis: [rechnungU(d), NB('umfang', UT(d))] }); },
  ]);

  S(K1, 'G', [
    () => { const d = ziehe({ raute: true, modus: 'frei' }); if (!d) return null;
      return fl('G', Z('Das Bild zeigt eine Raute.', 'Berechne den Flächeninhalt.'), d.A, 'cm', fehlerA(d), hA('G'), { bild: bild(d), nachweis: [rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { const d = ziehe({ modus: 'exakt', maxH: 12 }); if (!d) return null;
      return lg('G', Z('Das Bild zeigt ein Drachenviereck.', 'Berechne den Umfang.'), d.u, 'cm', fehlerU(d), hU('G'), { bild: bild(d, { seiten: true }), nachweis: [rechnungU(d), NB('umfang', UT(d))] }); },
    () => { const d = ziehe({ modus: 'frei', e: wahl(['cm', 'dm', 'm']) }); if (!d) return null;
      return fl('G', Z(`Ein Drachenviereck hat die Diagonalen e = ${L(d.E, d.e)} und f = ${L(d.F, d.e)}.`, 'Berechne den Flächeninhalt.'), d.A, d.e, fehlerA(d), hA('G'), { nachweis: [rechnungA(d), NF('drachen', mE(d), 'inhalt', AT(d))] }); },
    () => { const d = ziehe({ raute: true, modus: 'exakt', maxH: 8 }); if (!d) return null;
      return luecken(Z('Das Bild zeigt eine Raute.', 'Berechne den Umfang und den Flächeninhalt.', 'Umfang: u = {{u}} cm', 'Flächeninhalt: A = {{A}} cm²'), { u: lk(d.u / 10, fehlerU(d).map(([w, fv]) => [w / 10, fv])), A: lk(d.A / 100, fehlerA(d).map(([w, fv]) => [w / 100, fv])) }, hU('G'), { bild: bild(d, { seiten: true }), nachweis: [rechnungU(d), NB('umfang', UT(d)), rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { const d = ziehe({ raute: zz(0, 1) === 1, modus: 'frei' }); if (!d) return null; const w = W[d.raute], kn = kind(), stimmt = zz(1, 3) === 1, dritte = ma(d.E + d.F);
      return auswahl(Z(`${kn} berechnet den Flächeninhalt ${w.des}:`, stimmt ? `A = ${L(d.E)} · ${L(d.F)} : 2 = ${AT(d)}` : `A = ${L(d.E)} · ${L(d.F)} = ${T(2 * d.A, 'cm²')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(2 * d.A, 'cm²')}.`, false, HV), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(dritte, 'cm²')}.`)]
          : [opt('Die Rechnung stimmt.', false, HV), opt(`Die Rechnung stimmt nicht. Richtig sind ${AT(d)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(dritte, 'cm²')}.`)],
        hA('G'), { bild: bild(d), nachweis: [rechnungA(d), NB('inhalt', AT(d)), URTEIL(stimmt, stimmt ? null : AT(d))] }); },
    () => { const [satz, raute, rand, flaeche] = wahl(SACH), d = ziehe({ raute, modus: 'exakt', maxH: 12 }); if (!d) return null; const umfang = zz(0, 1) === 1, U = rechnungU(d).split(' = ')[0], A = rechnungA(d).split(' = ')[0];
      return auswahl(Z(...zs(satz), umfang ? rand : flaeche, 'Kreuze die passende Rechnung an.'), umfang ? [opt(U, true), opt(A, false, UF), opt(`2 · (${L(d.E)} + ${L(d.F)})`, false, DS)] : [opt(A, true), opt(U, false, UF), opt(`${L(d.E)} · ${L(d.F)}`, false, HV)],
        hS('G'), { bild: bild(d, { seiten: true }), nachweis: umfang ? [rechnungU(d), NB('umfang', UT(d))] : [rechnungA(d), NB('inhalt', AT(d))] }); },
  ]);

  S(K1, 'M', [
    () => { const d = ziehe({ modus: 'frei', k: wahl([0.5, 1.5]) }); if (!d) return null;
      return fl('M', 'Berechne den Flächeninhalt des Drachenvierecks.', d.A, 'cm', fehlerA(d), hA('M'), { bild: bild(d), nachweis: [rechnungA(d), NB('inhalt', AT(d))] }); },
    () => { const e = zz(2, 6), f = wahl([8, 12, 14, 15, 16, 18, 25].filter((x) => x !== 10 * e && x < 26 * e && x * 2.6 > 10 * e)), A = (10 * e * f) / 2; if (!f) return null;
      return fl('M', `Eine Raute hat die Diagonalen e = ${e} dm und f = ${f} cm. Berechne den Flächeninhalt in cm².`, ma(A), 'cm', [[ma(e * f / 2), EN], [ma(2 * A), HV], [ma(10 * A), UZ]], H('M', 'Die Diagonalen haben verschiedene Einheiten. Wandle zuerst alles in cm um.', null, 'Es gilt 1 dm = 10 cm. Schreibe die umgewandelte Diagonale auf, bevor du in die Formel einsetzt.'),
        { verlangt: true, nachweis: [`${e} dm = ${10 * e} cm`, `${10 * e} cm · ${f} cm : 2 = ${F(A)}`, NF('raute', { e: `${10 * e} cm`, f: `${f} cm` }, 'inhalt', F(A))] }); },
    () => { const d = ziehe({ raute: zz(0, 1) === 1, modus: 'frei' }); if (!d) return null; const w = W[d.raute];
      return lg('M', `${w.Ein} hat den Flächeninhalt A = ${AT(d)} und die Diagonale e = ${L(d.E)}. Berechne die Diagonale f.`, ml(d.F), 'cm', [[ml(d.F / 2), HV], [ml(d.F * 2), HV]].filter(([x]) => ganz(x)), H('M', 'Rechne rückwärts: Verdopple zuerst den Flächeninhalt. Teile dann durch die bekannte Diagonale.', null, 'Mach die Probe: Setze beide Diagonalen in A = {e·f⁄2} ein. Es muss der gegebene Flächeninhalt herauskommen.'),
        { nachweis: [`2 · ${AT(d)} = ${T(2 * d.A, 'cm²')}`, `${T(2 * d.A, 'cm²')} : ${L(d.E)} = ${L(d.F)}`, NG(form(d), mE(d), 'f', AT(d))] }); },
    () => { const d = ziehe({ raute: zz(0, 1) === 1, modus: 'exakt', k: wahl([0.5, 1.5]), maxH: 8 }); if (!d) return null; const w = W[d.raute];
      return lg('M', `Berechne den Umfang ${w.des}.`, d.u, 'cm', fehlerU(d), hU('M'), { bild: bild(d, { seiten: true }), nachweis: [rechnungU(d), NB('umfang', UT(d))] }); },
    () => { const d = ziehe({ modus: 'exakt', maxH: 12 }); if (!d) return null; const kn = kind(), falsch = ma(d.a * d.b);
      return auswahl(`${kn} berechnet den Flächeninhalt des Drachenvierecks: A = ${L(d.a)} · ${L(d.b)} = ${T(falsch, 'cm²')}. Prüfe die Rechnung.`,
        [opt('Die Rechnung stimmt.', false, DS), opt(`Die Rechnung stimmt nicht. ${kn} hat die Seiten statt der Diagonalen genommen. Richtig sind ${AT(d)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat nicht halbiert. Richtig sind ${T(falsch / 2, 'cm²')}.`, false, DS), opt(`Die Rechnung stimmt nicht. ${kn} hat die Seiten statt der Diagonalen genommen. Richtig sind ${T(2 * d.A, 'cm²')}.`, false, HV)],
        hA('M'), { bild: bild(d, { seiten: true }), nachweis: [rechnungA(d), NB('inhalt', AT(d)), URTEIL(false, AT(d))] }); },
    () => { const d = ziehe({ modus: 'frei' }); if (!d || !ganz(d.A / 2)) return null; const halb = r1(d.F / 2);
      return luecken(`Rechne im Heft: Das Drachenviereck hat die Diagonalen e = ${L(d.E)} und f = ${L(d.F)}. Die Diagonale e zerlegt es in zwei gleiche Teildreiecke. Jedes Teildreieck hat die Grundseite e und die Höhe {{h}} cm. Ein Teildreieck hat den Flächeninhalt {{t}} cm². Das Drachenviereck hat den Flächeninhalt {{A}} cm².`, { h: lk(nz(halb), [[d.F, SV]]), t: lk(nz(d.A / 200), [[nz(d.A / 100), HV]]), A: lk(nz(d.A / 100), [[nz(d.A / 200), SV]]) },
        H('M', 'Die Höhe von jedem Teildreieck ist die halbe Diagonale f.', null, 'Rechne für ein Teildreieck Grundseite mal Höhe durch 2. Verdopple dann.'), { bild: bild(d), nachweis: [`${L(d.F)} : 2 = ${L(halb)}`, `${L(d.E)} · ${L(halb)} : 2 = ${T(d.A / 2, 'cm²')}`, `2 · ${T(d.A / 2, 'cm²')} = ${AT(d)}`, NB('inhalt', AT(d))] }); },
  ]);

  S(K1, 'E', [
    () => { const d = ziehe({ raute: zz(0, 1) === 1, modus: 'frei', k: wahl([0.5, 1.5]) }); if (!d) return null; const w = W[d.raute], nach = wahl(['mm²', 'dm²']), ziel = T(d.A, nach); if (/,\d{4}/.test(ziel)) return null;
      return fl('E', `Berechne den Flächeninhalt ${w.des} und gib ihn in ${nach} an.`, d.A, nach.slice(0, -1), [[d.A * 10, UZ], [Math.round(d.A / 10), UZ], ...fehlerA(d)], hA('E'), { bild: bild(d), verlangt: true, nachweis: [rechnungA(d), NB('inhalt', AT(d)), UM(AT(d), ziel)] }); },
    () => { const p = zz(2, 6), q = wahl([2, 3, 4, 5]);
      const [text, loesung, fehler, extra] = wahl([[`Ein Drachenviereck hat die Diagonalen e = ${2 * q}x und f = x + ${p} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${q}x² + ${q * p}x`, [[`${2 * q}x² + ${2 * q * p}x`, HV], [`${q}x² + ${p}`, 'verteilung-halb']], { hoch: 2 }],
        [`Eine Raute hat die Seite a = x + ${p} (in cm). Gib einen Term für den Umfang an und vereinfache ihn.`, `4x + ${4 * p}`, [[`4x + ${p}`, 'verteilung-halb'], [`2x + ${2 * p}`, 'umfang-halb'], [`x² + ${2 * p}x + ${p * p}`, UF]], {}],
        [`Eine Raute hat die Diagonalen e = ${2 * q} und f = x + ${p} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${q}x + ${q * p}`, [[`${2 * q}x + ${2 * q * p}`, HV], [`${q}x + ${p}`, 'verteilung-halb']], {}]]);
      return term(text, loesung, ['x'], fehler, H('E', 'Setze die Terme in die Formel ein. Löse dann die Klammer auf und fasse zusammen.'), { ...extra, nachweis: [FREI('A = {e·f⁄2} oder u = 4 · a mit den Termen eingesetzt')] }); },
    () => { const [text, k] = wahl(FAKTOREN_K), raute = zz(0, 1) === 1;
      return faktorAufgabe(`${W[raute].Ein} wird verändert: ${text} Gib an, wie sich der Flächeninhalt ändert.`, k, 'Er', 'Setze die veränderten Diagonalen in A = {e·f⁄2} ein und vergleiche mit der Formel vorher.'); },
    () => auswahl('Begründe die Formel A = {e·f⁄2} für den Flächeninhalt des Drachenvierecks. Kreuze die richtige Begründung an.',
      [opt('Ein Rechteck mit den Seiten e und f umschließt das Drachenviereck. Die vier Ecken, die übrig bleiben, sind zusammen so groß wie das Drachenviereck selbst.', true), opt('Ein Drachenviereck hat zwei Diagonalen, deshalb wird durch 2 geteilt.'), opt('Die Diagonalen sind immer gleich lang, deshalb ist e · f das Quadrat einer Diagonale.'), opt('Die Diagonalen sind die Seiten des Drachenvierecks, deshalb rechnet man wie im Dreieck.', false, DS)],
      H('E', 'Eine Begründung führt die Figur auf eine Figur zurück, deren Formel du schon kennst. Zeichne ein Rechteck um das Drachenviereck.'), { nachweis: [FREI('Das umschließende Rechteck mit den Seiten e und f ist doppelt so groß wie das Drachenviereck.')] }),
    () => { const P = wahl([24, 36, 48, 60, 72]), teiler = [3, 4, 5, 6, 8, 9, 10, 12].filter((x) => (2 * P) % x === 0 && (2 * P) / x > x), [d1, d2] = mische(teiler); if (!d2) return null;
      const liste = [opt(`e = ${(2 * P) / d1} cm, f = ${d1} cm`, true), opt(`e = ${dz((2 * P) / d2 / 10)} dm, f = ${d2} cm`, true), opt(`e = ${P / (d1 % 2 ? 3 : 2)} cm, f = ${d1 % 2 ? 3 : 2} cm`, false, HV), opt(`e = ${(2 * P) / d1 + 2} cm, f = ${d1} cm`), opt(`e = ${dz((2 * P) / d2)} dm, f = ${d2} cm`, false, EN)];
      if (new Set(liste.map((o) => o.text)).size < 5) return null;
      return auswahl(`Gesucht sind Rauten mit dem Flächeninhalt ${P} cm². Kreuze alle Rauten an, die passen.`, mische(liste), hA('E'), { mehrfach: true, nachweis: [PAARE('raute', `${P} cm²`)] }); },
    () => { const n = wahl([8, 10, 12, 15, 20]), e = wahl([20, 30, 40, 50]), f = wahl([10, 15, 20, 25, 30].filter((x) => x < e)), A = (e * f) / 2, m2 = T(ma(n * A), 'm²'); if (/,\d{3}/.test(m2)) return null;
      return fl('E', `Rechne im Heft: Ein Fenster der Burgkapelle besteht aus ${n} gleichen Rauten aus Glas. Jede Raute hat die Diagonalen e = ${e} cm und f = ${f} cm. Berechne den Flächeninhalt vom ganzen Glas in m².`, ma(n * A), 'm', [[ma(A), SV], [ma(2 * n * A), HV], [ma(n * A) * 100, UZ]], hS('E'),
        { verlangt: true, nachweis: [`${e} cm · ${f} cm : 2 = ${F(A)}`, NF('raute', { e: `${e} cm`, f: `${f} cm` }, 'inhalt', F(A)), `${n} · ${F(A)} = ${F(n * A)}`, UM(F(n * A), m2)] }); },
  ]);
}
