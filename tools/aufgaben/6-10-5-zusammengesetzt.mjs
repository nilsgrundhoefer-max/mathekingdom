// Aufgaben zu 6.10.5 „Zusammengesetzte Figuren“ (ADR 0060).
// Z1: Figuren aus Rechteck, Dreieck und Trapez zerlegen. Z2: Figuren mit Kreisteilen sowie Ergänzen und Abziehen.
// Jede Figur ist ein Rezept aus Teilen (tools/aufgaben/6-10-flaechen.mjs setzt daraus Umriss und Zerlegungslinien zusammen).
// Längere Rechnungen ab Block 2 tragen das Heftband („Rechne im Heft“).

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, Z, opt, auswahl, luecken, ordnen, kind, LF, Q, T, mz, ganz, hE, flaeche, laenge, zahl, lk, piToleranz,
  NB, NF, FREI, URTEIL, FIGUREN, rasterBild, skizze, verbund } from './6-10-flaechen.mjs';

const Z1 = '6.10.5-Z1', Z2 = '6.10.5-Z2';
const HEFT = 'Rechne im Heft.', HEFTPI = 'Rechne im Heft mit π ≈ 3,14.';
const r1 = (x) => Math.round(x * 10) / 10;
const ohneNahe = (wert, tol, fehler) => fehler.filter(([w]) => ganz(w) && !(w > wert && w <= wert + tol));
const flaechePi = (text, wert, e, fehler, hilfen, extra) => { const tol = piToleranz(wert, Q(e)); return flaeche(text, wert, e, ohneNahe(wert, tol, fehler), hilfen, { toleranz: tol, ...extra }); };
const zuViel = (...werte) => werte.some((w) => !ganz(w) || /,\d{3}/.test(T(w, 'cm²')));

// ---------- Rezepte ----------
// Jedes Rezept liefert { st (Stück fürs Bild), teile: [{ name, A, zeile }], A, zeilen (Nachweis), schluss, fehler }.
// Maße in der Einheit e (k macht Dezimalzahlen: 0,5), Flächen in mm².
export function rezept(typ, e = 'cm', { k = 1, klein = false, zerlegt = true, nummern = false, masse = true } = {}) {
  const f = LF[e], L = (x) => T(Math.round(x * f), e), F = (w) => T(w, Q(e)), q = f * f, R = (x) => r1(x * k);
  const fertig = (teile, plan, st0, extra = {}) => {
    const st = { ...verbund(teile, { nummern, zerlegt }), ...(masse ? st0 : {}) }, A = plan.reduce((s, t) => s + (t.minus ? -t.A : t.A), 0);
    const schluss = `${plan.map((t, i) => `${i ? (t.minus ? '− ' : '+ ') : ''}${F(t.A)}`).join(' ')} = ${F(A)}`;
    return { typ, e, st, teile: plan, A, zeilen: [...plan.flatMap((t) => t.zeilen), schluss], schluss, ...extra };
  };
  const rechteck = (a, b) => ({ name: 'Rechteck', A: a * b * q, zeilen: [`${L(a)} · ${L(b)} = ${F(a * b * q)}`], kurz: `${L(a)} · ${L(b)}` });
  const dreieck = (g, h) => ({ name: 'Dreieck', A: (g * h * q) / 2, zeilen: [`${L(g)} · ${L(h)} : 2 = ${F((g * h * q) / 2)}`], kurz: `${L(g)} · ${L(h)} : 2` });
  const trapez = (a, c, h) => ({ name: 'Trapez', A: ((a + c) * h * q) / 2, zeilen: [`(${L(a)} + ${L(c)}) · ${L(h)} : 2 = ${F(((a + c) * h * q) / 2)}`], kurz: `(${L(a)} + ${L(c)}) · ${L(h)} : 2` });
  const kreisteil = (r, teil, name, halb = false) => { const K = (314 * r * r * q) / 100; return { name, A: K / teil, zeilen: [...(halb ? [`${L(2 * r)} : 2 = ${L(r)}`] : []), `3,14 · ${L(r)} · ${L(r)} = ${F(K)}`, ...(teil > 1 ? [`${F(K)} : ${teil} = ${F(K / teil)}`] : [])], kurz: `3,14 · ${L(r)} · ${L(r)}${teil > 1 ? ` : ${teil}` : ''}` }; };
  const M = (p, qq, x, extra = {}) => ({ p, q: qq, text: L(x), ...extra });
  if (typ === 'haus') { const a = R(klein ? zz(2, 4) : zz(4, 9)), b = R(klein ? zz(1, 3) : zz(3, 7)), h = R(klein ? zz(1, 2) : zz(2, 5)), s = klein ? R(zz(0, a / k)) : r1(a / 2);
    if (!klein && (h < 0.5 * a || b > a)) return null; // sonst hat das Maß der Höhe im Dach keinen Platz
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { ecken: [[0, b], [a, b], [s, b + h]] }], [rechteck(a, b), dreieck(a, h)], { masse: [M([0, 0], [a, 0], a), M([a, 0], [a, b], b)], hoehen: [{ p: [s, b + h], q: [s, b], an: [[0, b], [a, b]], text: L(h), ...(klein ? {} : { bei: 0.8 }) }] }, { m: { a, b, h } }); }
  if (typ === 'pfeil') { const a = R(klein ? zz(2, 5) : zz(4, 9)), b = R(2 * (klein ? zz(1, 2) : zz(2, 4))), h = R(klein ? zz(1, 3) : zz(2, 5));
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { ecken: [[a, 0], [r1(a + h), r1(b / 2)], [a, b]] }], [rechteck(a, b), dreieck(b, h)], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b)], hoehen: [{ p: [r1(a + h), r1(b / 2)], q: [a, r1(b / 2)], an: [[a, 0], [a, b]], text: L(h), seite: -1 }] }, { m: { a, b, h } }); }
  if (typ === 'stufe') { const a = R(klein ? zz(3, 5) : zz(5, 10)), b = R(klein ? zz(1, 2) : zz(2, 5)), h = R(klein ? zz(1, 3) : zz(2, 5)), c = R(klein ? zz(1, a / k - 1) : zz(2, a / k - 2));
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { ecken: [[0, b], [a, b], [c, r1(b + h)], [0, r1(b + h)]] }], [rechteck(a, b), trapez(a, c, h)], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b), M([0, b], [0, r1(b + h)], h), M([0, r1(b + h)], [c, r1(b + h)], c)], hoehen: [] }, { m: { a, b, h, c } }); }
  if (typ === 'sechseck') { const a = R(klein ? zz(2, 4) : zz(4, 8)), b = R(2 * (klein ? zz(1, 2) : zz(2, 4))), h = R(klein ? zz(1, 2) : zz(2, 4));
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { ecken: [[a, 0], [r1(a + h), r1(b / 2)], [a, b]] }, { ecken: [[0, 0], [0, b], [-h, r1(b / 2)]] }], [rechteck(a, b), dreieck(b, h), dreieck(b, h)], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b, { seite: -1 })], hoehen: [{ p: [r1(a + h), r1(b / 2)], q: [a, r1(b / 2)], an: [[a, 0], [a, b]], text: L(h), seite: -1 }] }, { m: { a, b, h } }); }
  // ----- mit Kreisteilen, Ergänzen und Abziehen -----
  if (typ === 'tor') { const a = 2 * (klein ? zz(1, 3) : zz(2, 5)), b = R(klein ? zz(2, 4) : zz(3, 8)), r = a / 2;
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { m: [r, b], r, von: 0, bis: 180 }], [rechteck(a, b), kreisteil(r, 2, 'Halbkreis', true)], { masse: [M([0, 0], [a, 0], a), M([a, 0], [a, b], b)], hoehen: [] }, { m: { a, b, r } }); }
  if (typ === 'loch') { const r = klein ? zz(1, 2) : zz(1, 4), a = 2 * r + (klein ? zz(2, 4) : zz(3, 8)), b = 2 * r + (klein ? zz(1, 2) : zz(2, 5)), m = [a / 2, b / 2];
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { m, r, stil: 'loch' }], [rechteck(a, b), { ...kreisteil(r, 1, 'Kreis'), minus: true }], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b), M(m, [m[0] + r, m[1]], r, { linie: true })], hoehen: [] }, { m: { a, b, r } }); }
  if (typ === 'eckab') { const a = 2 * (klein ? zz(1, 3) : zz(2, 5));
    return fertig([{ ecken: [[0, 0], [a, 0], [a, a], [0, a]] }, { m: [a, a], r: a, von: 180, bis: 270, stil: 'loch' }], [{ ...rechteck(a, a), name: 'Quadrat' }, { ...kreisteil(a, 4, 'Viertelkreis'), minus: true }], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, a], a)], hoehen: [] }, { m: { a } }); }
  if (typ === 'stadion') { const b = 2 * (klein ? zz(1, 2) : zz(2, 4)), a = klein ? zz(2, 5) : zz(4, 10), r = b / 2;
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { m: [0, r], r, von: 90, bis: 270 }, { m: [a, r], r, von: -90, bis: 90 }], [rechteck(a, b), kreisteil(r, 1, 'zwei Halbkreise', true)], { masse: [M([0, 0], [a, 0], a), M([a, 0], [a, b], b, { seite: 1 })], hoehen: [] }, { m: { a, b, r } }); }
  if (typ === 'kreisquadrat') { const a = 2 * (klein ? zz(1, 3) : zz(2, 6)), r = a / 2;
    return fertig([{ ecken: [[0, 0], [a, 0], [a, a], [0, a]] }, { m: [r, r], r, stil: 'loch' }], [{ ...rechteck(a, a), name: 'Quadrat' }, { ...kreisteil(r, 1, 'Kreis', true), minus: true }], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, a], a)], hoehen: [] }, { m: { a, r } }); }
  if (typ === 'viertel') { const b = 2 * (klein ? zz(1, 2) : zz(2, 4)), a = R(klein ? zz(2, 4) : zz(3, 9));
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { m: [a, 0], r: b, von: 0, bis: 90 }], [rechteck(a, b), kreisteil(b, 4, 'Viertelkreis')], { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b)], hoehen: [] }, { m: { a, b } }); }
  if (typ === 'torloch') { const a = 2 * zz(3, 5), b = zz(4, 8), r = a / 2, rl = zz(1, r - 1), ml = [r, b / 2 >= rl + 0.5 ? r1(b / 2) : rl + 1];
    if (ml[1] - rl < 0.5 || ml[1] + rl > b + r - 0.5) return null;
    return fertig([{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }, { m: [r, b], r, von: 0, bis: 180 }, { m: ml, r: rl, stil: 'loch' }], [rechteck(a, b), kreisteil(r, 2, 'Halbkreis', true), { ...kreisteil(rl, 1, 'Kreis'), minus: true }], { masse: [M([0, 0], [a, 0], a), M([a, 0], [a, b], b), M(ml, [ml[0] + rl, ml[1]], rl, { linie: true })], hoehen: [] }, { m: { a, b, r, rl } }); }
  if (typ === 'abgeschnitten') { const a = R(klein ? zz(3, 6) : zz(5, 10)), b = R(klein ? zz(2, 4) : zz(4, 8)), x = R(klein ? zz(1, a / k - 1) : zz(2, a / k - 2)), y = R(klein ? zz(1, b / k - 1) : zz(2, b / k - 1));
    const ganzes = rechteck(a, b), ab = { ...dreieck(x, y), minus: true };
    const erg = fertig([{ ecken: [[0, 0], [a, 0], [a, r1(b - y)], [r1(a - x), b], [0, b]] }, ...(zerlegt ? [{ ecken: [[a, r1(b - y)], [a, b], [r1(a - x), b]], stil: 'geist' }] : [])], [ganzes, ab],
      { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b), M([r1(a - x), b], [a, b], x, { seite: 1 }), M([a, r1(b - y)], [a, b], y, { seite: -1 })], hoehen: [] }, { m: { a, b, x, y } });
    return erg; }
  if (typ === 'trapezerg') { const b = R(klein ? zz(2, 4) : zz(3, 7)), x = R(klein ? zz(1, 2) : zz(1, 4)), a = r1(2 * x + R(klein ? zz(1, 3) : zz(2, 6)));
    return fertig([{ ecken: [[0, 0], [a, 0], [r1(a - x), b], [x, b]] }, { ecken: [[0, 0], [x, b], [0, b]], stil: 'geist' }, { ecken: [[a, 0], [a, b], [r1(a - x), b]], stil: 'geist' }], [rechteck(a, b), { ...dreieck(x, b), minus: true }, { ...dreieck(x, b), minus: true }],
      { masse: [M([0, 0], [a, 0], a), M([0, 0], [0, b], b), M([0, b], [x, b], x, { seite: 1 }), M([r1(a - x), b], [a, b], x, { seite: 1 })], hoehen: [] }, { m: { a, b, x } }); }
  throw new Error(`Rezept ${typ}?`);
}
const hatPi = (z) => z.teile.some((t) => /3,14/.test(t.kurz));
export const bildVon = (z, raster) => (raster ? rasterBild([z.st], z.e) : skizze([z.st], z.e));
const FA = (z) => T(z.A, Q(z.e));
// Die ganze Rechnung in einer Zeile: „4 cm · 3 cm + 4 cm · 2 cm : 2“
export const ganzeRechnung = (z, teile = z.teile) => teile.map((t, i) => `${i ? (t.minus ? '− ' : '+ ') : ''}${t.kurz}`).join(' ');
const tZerlegen = hE('Zerlege die Figur in Teile, die du berechnen kannst. Rechne jeden Teil aus und addiere.');
const tAbziehen = hE('Rechne zuerst die ganze Fläche aus. Ziehe dann ab, was fehlt.');
const tippFuer = (z) => (z.teile.some((t) => t.minus) ? tAbziehen : tZerlegen);
// Typische Fehler: eine Teilfläche fehlt, das Loch wird nicht abgezogen, nicht halbiert.
export function fehlerVon(z) {
  const l = [], plus = z.teile.filter((t) => !t.minus), minus = z.teile.filter((t) => t.minus);
  if (plus.length > 1) for (const t of plus) l.push([z.A - t.A, 'teilflaeche-vergessen']);
  if (minus.length) l.push([z.A + minus.reduce((s, t) => s + t.A, 0), 'loch-nicht-abgezogen'], [z.A + 2 * minus.reduce((s, t) => s + t.A, 0), 'loch-nicht-abgezogen']);
  for (const t of z.teile) { if (t.name === 'Dreieck' || t.name === 'Trapez') l.push([z.A + (t.minus ? -t.A : t.A), 'halbieren-vergessen']); if (t.name === 'Halbkreis') l.push([z.A + t.A, 'halbkreis-ganz']); if (t.name === 'Viertelkreis') l.push([z.A + (t.minus ? -3 : 3) * t.A, 'halbkreis-ganz']); }
  return l.filter(([w]) => w > 0);
}
// Standardaufgabe: Flächeninhalt als Größe.
function inhaltAufgabe(z, zeilen, { raster = false, heft = false, einheit = z?.e, extra = {} } = {}) {
  if (!z || zuViel(z.A, ...z.teile.map((t) => t.A))) return null; const bild = bildVon(z, raster); if (!bild) return null; const pi = hatPi(z);
  const um = einheit !== z.e ? [`${FA(z)} = ${T(z.A, Q(einheit))}`] : [];
  if (um.length && /,\d{3}/.test(T(z.A, Q(einheit)))) return null;
  const text = Z(...zeilen, pi ? HEFTPI : heft ? HEFT : null), fehler = [...(um.length ? [[z.A * 10, 'umrechnungszahl-flaeche'], [z.A / 10, 'umrechnungszahl-flaeche']] : []), ...fehlerVon(z)];
  return (pi ? flaechePi : flaeche)(text, z.A, einheit, fehler, tippFuer(z), { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z)), ...um], ...extra });
}
// Lückentext mit den Teilflächen.
function teilLuecken(z, zeilen, raster) {
  if (!z || zuViel(z.A, ...z.teile.map((t) => t.A))) return null; const bild = bildVon(z, raster); if (!bild) return null; const e2 = Q(z.e), pi = hatPi(z);
  const namen = 'pqrs', werte = Object.fromEntries(z.teile.map((t, i) => [namen[i], lk(mz(t.A, e2), t.name === 'Dreieck' ? [[mz(2 * t.A, e2), 'halbieren-vergessen']] : t.name === 'Halbkreis' ? [[mz(2 * t.A, e2), 'halbkreis-ganz']] : [])]));
  const teilZeilen = z.teile.map((t, i) => `${z.st.nummern ? `Teil ${i + 1} (${t.name})` : t.name}: {{${namen[i]}}} ${e2}`);
  return luecken(Z(...zeilen, pi ? 'Rechne im Heft mit π ≈ 3,14.' : null, ...teilZeilen, `Ganze Figur: {{A}} ${e2}`), { ...werte, A: lk(mz(z.A, e2), fehlerVon(z).filter(([w]) => ganz(w)).map(([w, fv]) => [mz(w, e2), fv])) }, tippFuer(z), { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))] });
}
// Fehlersuche: Ein Kind rechnet die Figur (manchmal richtig).
function fehlersuche(z, falschZeile, falschWert, fv, grund) {
  if (!z || zuViel(z.A, falschWert) || falschWert === z.A || falschWert <= 0) return null; const kn = kind(), stimmt = zz(1, 4) === 1, pi = hatPi(z), e2 = Q(z.e);
  const dritte = fehlerVon(z).map(([w]) => w).find((w) => ganz(w) && w !== falschWert && w !== z.A && !/,\d{3}/.test(T(w, e2))); if (!dritte) return null;
  return auswahl(Z(`${kn} berechnet den Flächeninhalt der Figur${pi ? ' mit π ≈ 3,14' : ''}:`, `A = ${stimmt ? ganzeRechnung(z) : falschZeile} = ${T(stimmt ? z.A : falschWert, e2)}`, 'Prüfe die Rechnung.'),
    stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(falschWert, e2)}.`, false, fv), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(dritte, e2)}.`)]
      : [opt('Die Rechnung stimmt.', false, fv), opt(`Die Rechnung stimmt nicht. ${grund.replace('{k}', kn)} Richtig sind ${FA(z)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat sich verrechnet. Richtig sind ${T(dritte, e2)}.`)],
    tippFuer(z), { bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z)), URTEIL(stimmt, stimmt ? null : FA(z))] });
}
// Drei kleine Figuren am Raster.
function dreiFiguren(typen, gleich) {
  for (let i = 0; i < 300; i++) {
    const zs = [0, 1, 2].map(() => rezept(wahl(typen), 'cm', { klein: true, masse: false })); if (zs.some((z) => !z)) continue;
    const [a, b, c] = zs; if (gleich ? a.A !== b.A || c.A === a.A || JSON.stringify(a.st.teile) === JSON.stringify(b.st.teile) : new Set(zs.map((z) => z.A)).size < 3) continue;
    const fs = mische(zs), bild = rasterBild(fs.map((z, k) => ({ ...z.st, n: 'ABC'[k] }))); if (bild) return { fs, bild };
  }
  return null;
}
function reichtAufgabe(z, zeilen, was) {
  if (!z || zuViel(z.A)) return null; const reicht = zz(0, 1) === 1, m2 = 1e6, R = (reicht ? Math.ceil(z.A / m2) + zz(1, 4) : Math.floor(z.A / m2) - zz(2, 5)) * m2; if (R <= 0) return null;
  const andere = [...new Set(fehlerVon(z).map(([w]) => Math.abs(w - R)).concat([z.A]))].filter((x) => ganz(x) && x > 0 && x !== z.A - R && !/,\d{3}/.test(T(x, 'm²'))); if (andere.length < 2) return null; const pi = hatPi(z);
  return auswahl(Z(...zeilen, `${was[0]} reicht für ${T(R, 'm²')}.`, `Prüfe, ob ${was[1]} reicht.${pi ? ' Rechne im Heft mit π ≈ 3,14.' : ' Rechne im Heft.'}`),
    reicht ? [opt(`Ja, ${was[1]} reicht.`, true), opt(`Nein, es fehlt ${was[2]} für ${T(andere[0], 'm²')}.`, false, 'teilflaeche-vergessen'), opt(`Nein, es fehlt ${was[2]} für ${T(andere[1], 'm²')}.`)]
      : [opt(`Ja, ${was[1]} reicht.`, false, 'teilflaeche-vergessen'), opt(`Nein, es fehlt ${was[2]} für ${T(z.A - R, 'm²')}.`, true), opt(`Nein, es fehlt ${was[2]} für ${T(andere[0], 'm²')}.`)],
    tippFuer(z), { bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z)), URTEIL(reicht)] });
}

export function zusammengesetzt610() {
  const G = 'Berechne den Flächeninhalt der ganzen Figur.';
  // ================= Z1: Figuren aus Rechteck, Dreieck und Trapez =================
  sechs(Z1, 'E', [
    // ----- Block 1: Raster -----
    () => teilLuecken(rezept('haus', 'cm', { klein: true, nummern: true, masse: false }), ['Die Figur auf dem Raster ist in zwei Teile zerlegt.', 'Bestimme die Flächeninhalte.'], true),
    () => inhaltAufgabe(rezept('pfeil', 'cm', { klein: true, masse: false }), ['Die Figur auf dem Raster besteht aus einem Rechteck und einem Dreieck.', G], { raster: true }),
    () => inhaltAufgabe(rezept('stufe', 'cm', { klein: true, masse: false }), ['Die Figur auf dem Raster besteht aus einem Rechteck und einem Trapez.', G], { raster: true }),
    () => { const d = dreiFiguren(['haus', 'stufe', 'pfeil'], true); if (!d) return null; const A = d.fs.find((z, i) => d.fs.some((y, k) => k !== i && y.A === z.A)).A;
      return auswahl(Z('Das Bild zeigt drei zusammengesetzte Figuren auf dem Raster.', `Kreuze alle Figuren an, die den Flächeninhalt ${T(A, 'cm²')} haben.`), d.fs.map((z, k) => opt('ABC'[k], z.A === A)), tZerlegen, { mehrfach: true, bild: d.bild, nachweis: [...d.fs.map((z, k) => NB('inhalt', FA(z), 'ABC'[k])), FIGUREN(T(A, 'cm²'))] }); },
    () => { const z = rezept('haus', 'cm', { klein: true, masse: false }), bild = bildVon(z, true); if (!bild || z.teile[0].A === z.teile[1].A) return null; const [r, d] = z.teile;
      return auswahl(Z('Die Figur auf dem Raster besteht aus einem Rechteck und einem Dreieck.', 'Kreuze die Rechnung für den Flächeninhalt der ganzen Figur an.'), [opt(`A = ${ganzeRechnung(z)}`, true), opt(`A = ${r.kurz} + ${d.kurz.replace(' : 2', '')}`, false, 'halbieren-vergessen'), opt(`A = ${r.kurz}`, false, 'teilflaeche-vergessen'), opt(`A = ${d.kurz}`, false, 'teilflaeche-vergessen')], tZerlegen, { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))] }); },
    () => inhaltAufgabe(rezept('sechseck', 'cm', { klein: true, zerlegt: false, masse: false }), ['Das Bild zeigt eine Figur auf dem Raster.', 'Berechne ihren Flächeninhalt. Zerlege die Figur dazu in Gedanken.'], { raster: true }),
    // ----- Block 2: Skizze mit ganzen Zahlen -----
    () => inhaltAufgabe(rezept('haus'), ['Die Figur besteht aus einem Rechteck und einem Dreieck.', G], { heft: true }),
    () => teilLuecken(rezept('stufe', 'cm', { nummern: true }), ['Die Figur ist in ein Rechteck und ein Trapez zerlegt.', 'Berechne die Flächeninhalte. Rechne im Heft.'], false),
    () => inhaltAufgabe(rezept('pfeil', wahl(['cm', 'dm'])), ['Die Figur besteht aus einem Rechteck und einem Dreieck.', G], { heft: true }),
    () => { const z = rezept('haus'); if (!z) return null; const [r, d] = z.teile; return fehlersuche(z, `${r.kurz} + ${d.kurz.replace(' : 2', '')}`, r.A + 2 * d.A, 'halbieren-vergessen', '{k} hat beim Dreieck nicht durch 2 geteilt.'); },
    () => inhaltAufgabe(rezept('sechseck', 'm'), ['Die Figur besteht aus einem Rechteck und zwei gleichen Dreiecken.', G], { heft: true }),
    () => inhaltAufgabe(rezept('stufe', 'cm', { zerlegt: false }), ['Das Bild zeigt eine Figur mit ihren Maßen.', 'Berechne ihren Flächeninhalt. Zerlege die Figur dazu selbst.'], { heft: true }),
    // ----- Block 3: Dezimalzahlen, Einheiten, rückwärts -----
    () => inhaltAufgabe(rezept('haus', 'cm', { k: 0.5 }), ['Die Figur besteht aus einem Rechteck und einem Dreieck.', G], { heft: true }),
    () => inhaltAufgabe(rezept('sechseck', 'dm', { k: 0.5 }), ['Die Figur besteht aus einem Rechteck und zwei gleichen Dreiecken.', G], { heft: true }),
    () => { const z = rezept('haus'); if (!z || zuViel(z.A)) return null; const { a, b, h } = z.m, [r, d] = z.teile, L = (x) => T(x * 10, 'cm'); z.st.hoehen[0] = { ...z.st.hoehen[0], text: undefined, frage: true };
      return laenge(Z(`Die Figur aus Rechteck und Dreieck hat den Flächeninhalt ${FA(z)}.`, 'Berechne die Höhe von dem Dreieck.', HEFT), h * 10, 'cm', [[(h / 2) * 10, 'halbieren-vergessen'], [(z.A / 100 / a) * 10, 'teilflaeche-vergessen'], [(d.A / 100) * 10, 'sach-schritt-vergessen']], hE('Berechne zuerst das Rechteck. Ziehe es vom ganzen Flächeninhalt ab: Das ist das Dreieck. Rechne dann rückwärts.'),
        { bild: skizze([z.st]), nachweis: [NB('inhalt', FA(z)), r.zeilen[0], `${FA(z)} − ${T(r.A, 'cm²')} = ${T(d.A, 'cm²')}`, `2 · ${T(d.A, 'cm²')} = ${T(2 * d.A, 'cm²')}`, `${T(2 * d.A, 'cm²')} : ${L(a)} = ${L(h)}`] }); },
    () => inhaltAufgabe(rezept('stufe', 'dm', { k: 0.5 }), ['Die Figur besteht aus einem Rechteck und einem Trapez.', G], { heft: true }),
    () => { const d = dreiFiguren(['haus', 'stufe', 'pfeil', 'sechseck'], false); if (!d) return null; const folge = d.fs.map((z, k) => ['ABC'[k], z.A]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
      return ordnen(Z('Das Bild zeigt drei zusammengesetzte Figuren auf dem Raster.', 'Ordne die Figuren nach dem Flächeninhalt.', 'Beginne mit dem kleinsten Flächeninhalt.'), folge, tZerlegen, { bild: d.bild, nachweis: d.fs.map((z, k) => NB('inhalt', FA(z), 'ABC'[k])) }); },
    () => inhaltAufgabe(rezept('pfeil', 'cm', { k: 10 }), ['Die Figur besteht aus einem Rechteck und einem Dreieck.', 'Berechne den Flächeninhalt der ganzen Figur in dm².'], { heft: true, einheit: 'dm', extra: { verlangt: true } }),
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { const typ = wahl(['haus', 'stufe', 'sechseck', 'pfeil']), z = rezept(typ, 'cm', { klein: true, masse: false }), bild = bildVon(z, true); if (!bild) return null;
      const namen = { haus: 'ein Rechteck und ein Dreieck', pfeil: 'ein Rechteck und ein Dreieck', stufe: 'ein Rechteck und ein Trapez', sechseck: 'ein Rechteck und zwei Dreiecke' };
      return auswahl(Z('Die Figur auf dem Raster ist in Teile zerlegt.', 'Kreuze an, aus welchen Teilen sie besteht.'), [...new Set([namen[typ], 'ein Rechteck und ein Dreieck', 'ein Rechteck und ein Trapez', 'ein Rechteck und zwei Dreiecke', 'zwei Rechtecke'])].slice(0, 4).map((t) => opt(t, t === namen[typ])), hE('Die gestrichelten Linien zeigen, wo die Figur zerlegt ist. Zähle bei jedem Teil die Ecken.'),
        { bild, nachweis: [NB('inhalt', FA(z)), FREI('Die Teile sind im Bild an den Zerlegungslinien zu sehen.')] }); },
    () => { const z = rezept('sechseck'); const [r, d] = z.teile; return fehlersuche(z, `${r.kurz} + ${d.kurz}`, r.A + d.A, 'teilflaeche-vergessen', '{k} hat nur ein Dreieck gerechnet.'); },
    () => inhaltAufgabe(rezept('haus', 'm'), ['Die Giebelwand von einem Haus besteht aus einem Rechteck und einem Dreieck.', 'Berechne den Flächeninhalt der Wand.'], { heft: true }),
    () => { const z = rezept('haus', 'm'); if (!z || zuViel(z.A)) return null; const A = z.A / 1e6, k = wahl([2, 3, 4, 5, 6].filter((d) => A % d === 0 && A / d > 1)); if (!k) return null;
      return zahl(Z('Die Giebelwand von einer Scheune besteht aus einem Rechteck und einem Dreieck.', `Die Wand wird gestrichen. Ein Eimer Farbe reicht für ${k} m².`, 'Berechne, wie viele Eimer man braucht.', HEFT), A / k, [[A, 'sach-schritt-vergessen'], [z.teile[0].A / 1e6 / k, 'teilflaeche-vergessen'], [(z.teile[0].A + 2 * z.teile[1].A) / 1e6 / k, 'halbieren-vergessen']], hE('Berechne zuerst den Flächeninhalt der ganzen Wand. Teile dann durch die Fläche, für die ein Eimer reicht.'),
        { bild: skizze([z.st], 'm'), nachweis: [...z.zeilen, NB('inhalt', FA(z)), `${FA(z)} : ${k} m² = ${A / k}`] }); },
    () => inhaltAufgabe(rezept('pfeil', 'dm'), ['Die Fahne am Burgturm ist ein Rechteck mit einer Spitze.', 'Berechne den Flächeninhalt der Fahne.'], { heft: true }),
    () => reichtAufgabe(rezept('stufe', 'm'), ['Das Dach vom Burgstall hat die Form der Figur.', 'Es wird ganz mit einer Plane abgedeckt.'], ['Die Plane', 'die Plane', 'Plane']),
  ], 24);

  // ================= Z2: Kreisteile, Ergänzen und Abziehen =================
  sechs(Z2, 'E', [
    // ----- Block 1: Raster -----
    () => { const z = rezept('abgeschnitten', 'cm', { klein: true, masse: false }); if (!z) return null; z.teile[0].name = 'Ganzes Rechteck'; z.teile[1].name = 'Abgeschnittenes Dreieck';
      const bild = bildVon(z, true); if (!bild || zuViel(z.A)) return null; const [r, d] = z.teile;
      return luecken(Z('Von einem Rechteck wurde eine Ecke abgeschnitten (gestrichelt).', 'Bestimme die Flächeninhalte.', 'Ganzes Rechteck: {{p}} cm²', 'Abgeschnittenes Dreieck: {{q}} cm²', 'Figur: {{A}} cm²'), { p: lk(mz(r.A, 'cm²')), q: lk(mz(d.A, 'cm²'), [[mz(2 * d.A, 'cm²'), 'halbieren-vergessen']]), A: lk(mz(z.A, 'cm²'), [[mz(r.A, 'cm²'), 'loch-nicht-abgezogen'], [mz(r.A + d.A, 'cm²'), 'loch-nicht-abgezogen']]) }, tAbziehen, { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))] }); },
    () => inhaltAufgabe(rezept('tor', 'cm', { klein: true, masse: false }), ['Die Figur auf dem Raster besteht aus einem Rechteck und einem Halbkreis.', G], { raster: true }),
    () => inhaltAufgabe(rezept('loch', 'cm', { klein: true, masse: false }), ['Aus einem Rechteck ist ein Kreis ausgeschnitten.', 'Berechne den Flächeninhalt der gefärbten Figur.'], { raster: true }),
    () => { const z = rezept('tor', 'cm', { klein: true, masse: false }), bild = bildVon(z, true); if (!bild) return null; const [r, h] = z.teile, { a } = z.m;
      return auswahl(Z('Die Figur auf dem Raster besteht aus einem Rechteck und einem Halbkreis.', 'Kreuze die Rechnung für den Flächeninhalt an.'), [opt(`A = ${ganzeRechnung(z)}`, true), opt(`A = ${r.kurz} + ${h.kurz.replace(' : 2', '')}`, false, 'halbkreis-ganz'), opt(`A = ${r.kurz} + 3,14 · ${T(a * 10, 'cm')} · ${T(a * 10, 'cm')} : 2`, false, 'radius-durchmesser'), opt(`A = ${r.kurz}`, false, 'teilflaeche-vergessen')],
        hE('Der Halbkreis sitzt auf dem Rechteck. Sein Durchmesser ist die Breite von dem Rechteck, sein Radius die Hälfte.'), { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))] }); },
    () => inhaltAufgabe(rezept('stadion', 'cm', { klein: true, masse: false }), ['Die Figur auf dem Raster besteht aus einem Rechteck und zwei Halbkreisen.', G], { raster: true }),
    () => inhaltAufgabe(rezept('abgeschnitten', 'cm', { klein: true, zerlegt: false, masse: false }), ['Das Bild zeigt eine Figur auf dem Raster.', 'Berechne ihren Flächeninhalt. Ergänze die Figur dazu in Gedanken zu einem Rechteck.'], { raster: true }),
    // ----- Block 2: Skizze mit ganzen Zahlen -----
    () => inhaltAufgabe(rezept('tor', wahl(['cm', 'dm'])), ['Die Figur besteht aus einem Rechteck und einem Halbkreis.', G]),
    () => teilLuecken(rezept('loch'), ['Aus einem Rechteck ist ein Kreis ausgeschnitten.', 'Berechne die Flächeninhalte.'], false),
    () => inhaltAufgabe(rezept('eckab'), ['Aus einem Quadrat ist ein Viertelkreis ausgeschnitten.', 'Der Radius vom Viertelkreis ist so lang wie die Seite vom Quadrat.', 'Berechne den Flächeninhalt der gefärbten Figur.']),
    () => { const z = rezept('tor'); const [r, h] = z.teile; return fehlersuche(z, `${r.kurz} + ${h.kurz.replace(' : 2', '')}`, r.A + 2 * h.A, 'halbkreis-ganz', '{k} hat einen ganzen Kreis gerechnet. Es ist aber nur ein Halbkreis.'); },
    () => inhaltAufgabe(rezept('abgeschnitten'), ['Von einem Rechteck wurde eine Ecke abgeschnitten (gestrichelt).', 'Berechne den Flächeninhalt der gefärbten Figur.'], { heft: true }),
    () => inhaltAufgabe(rezept('stadion', wahl(['dm', 'm'])), ['Die Figur besteht aus einem Rechteck und zwei Halbkreisen.', G]),
    // ----- Block 3: Dezimalzahlen und mehr Schritte -----
    () => inhaltAufgabe(rezept('tor', 'dm', { k: 0.5 }), ['Die Figur besteht aus einem Rechteck und einem Halbkreis.', G]),
    () => inhaltAufgabe(rezept('kreisquadrat'), ['Aus einem Quadrat wird der größte Kreis ausgeschnitten, der hineinpasst.', 'Berechne den Flächeninhalt von dem Rest.']),
    () => inhaltAufgabe(rezept('trapezerg', 'cm', { k: 0.5 }), ['Von einem Rechteck wurden zwei gleiche Dreiecke abgeschnitten (gestrichelt).', 'Berechne den Flächeninhalt der gefärbten Figur.'], { heft: true }),
    () => inhaltAufgabe(rezept('torloch', 'dm'), ['Die Figur besteht aus einem Rechteck und einem Halbkreis.', 'Daraus ist ein Kreis ausgeschnitten.', 'Berechne den Flächeninhalt der gefärbten Figur.']),
    () => inhaltAufgabe(rezept('viertel', 'cm', { k: 0.5 }), ['Die Figur besteht aus einem Rechteck und einem Viertelkreis.', G]),
    () => { const e = wahl(['dm', 'm']), z = rezept('stadion', e), { a, b } = z.m, f = LF[e], K = (314 * b * f) / 100, u = 2 * a * f + K, tol = piToleranz(u, e);
      return laenge(Z('Die Figur besteht aus einem Rechteck und zwei Halbkreisen.', 'Berechne den Umfang der ganzen Figur.', HEFTPI), u, e, ohneNahe(u, tol, [[2 * (a + b) * f + K, 'teilflaeche-doppelt'], [K, 'sach-schritt-vergessen'], [2 * a * f + K / 2, 'halbkreis-ganz']]), hE('Der Rand besteht aus zwei geraden Strecken und zwei Halbkreisbögen. Die zwei Bögen sind zusammen ein ganzer Kreis.'),
        { toleranz: tol, bild: skizze([z.st], e), nachweis: [`3,14 · ${T(b * f, e)} = ${T(K, e)}`, NF('kreis', { d: T(b * f, e) }, 'umfang', T(K, e)), `2 · ${T(a * f, e)} = ${T(2 * a * f, e)}`, `${T(2 * a * f, e)} + ${T(K, e)} = ${T(u, e)}`, FREI('Rand: zwei Strecken und zwei Halbkreisbögen, die zusammen ein Kreis sind.')] }); },
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { const typ = wahl(['tor', 'loch', 'abgeschnitten', 'stadion']), z = rezept(typ, 'cm', { klein: true, masse: false }), bild = bildVon(z, true); if (!bild) return null;
      const weg = { tor: 'Rechteck plus Halbkreis', loch: 'Rechteck minus Kreis', abgeschnitten: 'Rechteck minus Dreieck', stadion: 'Rechteck plus zwei Halbkreise' };
      return auswahl(Z('Das Bild zeigt eine Figur auf dem Raster.', 'Kreuze an, wie du ihren Flächeninhalt berechnest.'), [...new Set([weg[typ], 'Rechteck plus Halbkreis', 'Rechteck minus Kreis', 'Rechteck minus Dreieck', 'Rechteck plus Kreis'])].slice(0, 4).map((t) => opt(t, t === weg[typ])), hE('Was kommt zum Rechteck dazu? Was ist aus dem Rechteck herausgeschnitten?'),
        { bild, nachweis: [NB('inhalt', FA(z)), FREI('Dazugesetzte Teile werden addiert, ausgeschnittene Teile abgezogen.')] }); },
    () => { const z = rezept('loch'); const [r, k] = z.teile; return fehlersuche(z, `${r.kurz} + ${k.kurz}`, r.A + k.A, 'loch-nicht-abgezogen', '{k} hat den Kreis addiert. Er ist aber ausgeschnitten.'); },
    () => inhaltAufgabe(rezept('tor', 'dm'), ['Ein Fenster im Rittersaal ist ein Rechteck mit einem Rundbogen (Halbkreis).', 'Berechne den Flächeninhalt von dem Fenster.']),
    () => { const r = zz(1, 3) * 1000, a = 2 * r + zz(4, 12) * 1000, b = 2 * r + zz(2, 8) * 1000, RA = a * b, K = (314 * r * r) / 100, t = (x) => T(x, 'm'), tol = piToleranz(RA - K, 'm²');
      return flaeche(Z(`Der Burghof ist ein Rechteck. Er ist ${t(a)} lang und ${t(b)} breit.`, `In der Mitte steht ein runder Brunnen mit dem Radius r = ${t(r)}.`, 'Der ganze Hof außer dem Brunnen wird gepflastert.', 'Berechne die Fläche, die gepflastert wird.', HEFTPI), RA - K, 'm', ohneNahe(RA - K, tol, [[RA, 'loch-nicht-abgezogen'], [RA + K, 'loch-nicht-abgezogen'], [RA - (314 * 4 * r * r) / 100, 'radius-durchmesser']]), tAbziehen,
        { toleranz: tol, nachweis: [`${t(a)} · ${t(b)} = ${T(RA, 'm²')}`, NF('rechteck', { a: t(a), b: t(b) }, 'inhalt', T(RA, 'm²')), `3,14 · ${t(r)} · ${t(r)} = ${T(K, 'm²')}`, NF('kreis', { r: t(r) }, 'inhalt', T(K, 'm²')), `${T(RA, 'm²')} − ${T(K, 'm²')} = ${T(RA - K, 'm²')}`] }); },
    () => { const r = zz(2, 6) * 100, a = 2 * r, Qd = a * a, K = (314 * r * r) / 100, t = (x) => T(x, 'cm'), e = 'dm', tol = piToleranz(Qd - K, 'dm²');
      return flaeche(Z(`Aus einem quadratischen Brett mit der Seitenlänge ${t(a)} wird eine runde Tischplatte gesägt.`, `Die Tischplatte hat den Radius r = ${t(r)}.`, 'Berechne den Abfall in dm².', HEFTPI), Qd - K, e, ohneNahe(Qd - K, tol, [[K, 'sach-schritt-vergessen'], [(Qd - K) * 10, 'umrechnungszahl-flaeche'], [Qd, 'loch-nicht-abgezogen']]), tAbziehen,
        { verlangt: true, toleranz: tol, nachweis: [`${t(a)} · ${t(a)} = ${T(Qd, 'cm²')}`, NF('quadrat', { a: t(a) }, 'inhalt', T(Qd, 'cm²')), `3,14 · ${t(r)} · ${t(r)} = ${T(K, 'cm²')}`, NF('kreis', { r: t(r) }, 'inhalt', T(K, 'cm²')), `${T(Qd, 'cm²')} − ${T(K, 'cm²')} = ${T(Qd - K, 'cm²')}`, `${T(Qd - K, 'cm²')} = ${T(Qd - K, 'dm²')}`] }); },
    () => reichtAufgabe(rezept('tor', 'm'), ['Das Burgtor ist ein Rechteck mit einem Rundbogen (Halbkreis).', 'Es wird ganz neu gestrichen.'], ['Die Farbe', 'die Farbe', 'Farbe']),
  ], 24);
}
