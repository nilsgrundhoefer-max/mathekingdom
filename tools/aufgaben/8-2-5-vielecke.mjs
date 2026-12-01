// Aufgaben zu 8.2.5 „Vielecke“ (ADR 0069).
// V1: Vielecke zerlegen oder ergänzen, Umfang und Flächeninhalt berechnen. V2: Flächeninhalt im Koordinatensystem und Sachaufgaben.
// Fragerunde mit Nils (2026-12-01): nur geradlinige Figuren (keine Kreisteile), auf E das regelmäßige Sechseck.
// Zusammengesetzte Figuren kommen als Rezept aus Klasse 6 Kapitel 10 (rezept: haus, pfeil, stufe, sechseck, abgeschnitten, trapezerg).
// Für den Umfang gibt es die L-Form: alle Seiten liegen waagerecht oder senkrecht. Im Koordinatensystem ist eine Einheit 1 cm lang,
// die Ecken tragen Namen (A, B, C …) und liegen auf Gitterpunkten.

import { S, H, zz, wahl, mische, Z, opt, auswahl, luecken, kind, LF, Q, T, ganz, zahl, lk, fl, lg, term, NB, FREI, URTEIL, FIGUREN, MASS, UM, rasterBild, skizze,
  rezept, fehlerVon, bildVon, ganzeRechnung, UF, HV, SV, US, TV, UZ, dz, r1 } from './8-2-flaechen.mjs';

const V1 = '8.2.5-V1', V2 = '8.2.5-V2', KL = 'koordinate-statt-laenge', IL = 'innere-linie-im-umfang', LN = 'loch-nicht-abgezogen';
const L = (x, e = 'cm') => T(Math.round(x * LF[e]), e);
const F = (x, e = 'cm') => T(Math.round(x * LF[e] ** 2), Q(e));
const ml = (x, e = 'cm') => Math.round(x * LF[e]), ma = (x, e = 'cm') => Math.round(x * LF[e] ** 2);
const nz = (x) => (ganz(x) ? x : dz(x));
const FA = (z) => T(z.A, Q(z.e));
const zuViel = (...werte) => werte.some((w) => !ganz(w) || /,\d{3}/.test(T(w, 'cm²')));
const glattZ = (z) => z.teile.every((t) => t.A % (LF[z.e] ** 2) === 0);
// Unzerlegte Figuren zeigen eine Farbe, damit die Farbe die Zerlegung nicht verrät.
function rz(typ, e, o = {}) {
  const z = rezept(typ, e, typ === 'sechseck' ? { ...o, zerlegt: true } : o); if (!z || o.zerlegt !== false) return z;
  z.st.teile.forEach((t) => { if (!t.stil) t.farbe = 0; });
  // Ohne Trennlinie hat die Höhe keine gezeichnete Grundseite: kein Zeichen für den rechten Winkel.
  if (typ !== 'sechseck') z.st.hoehen = (z.st.hoehen ?? []).map((h) => ({ ...h, winkel: false }));
  // Stufe: links steht die ganze Seite, rechts die kurze. Die Höhe vom Trapez ist die Differenz.
  if (typ === 'stufe') { const { a, b, h, c } = z.m, L = (x) => T(Math.round(x * LF[e]), e), g = r1(b + h);
    z.st.masse = [{ p: [0, 0], q: [a, 0], text: L(a) }, { p: [0, 0], q: [0, g], text: L(g) }, { p: [a, 0], q: [a, b], text: L(b) }, { p: [0, g], q: [c, g], text: L(c) }];
    z.zeilen = [`${L(g)} − ${L(b)} = ${L(h)}`, ...z.zeilen]; }
  return z;
}
const gut = (z) => z && !zuViel(z.A, ...z.teile.map((t) => t.A));
const TEILE = { haus: 'ein Rechteck und ein Dreieck', pfeil: 'ein Rechteck und ein Dreieck', stufe: 'ein Rechteck und ein Trapez', sechseck: 'ein Rechteck und zwei Dreiecke' };

// ---------- L-Form: Rechteck a · b, oben rechts fehlt ein Rechteck. Unten bleibt a · d, oben c · (b − d). ----------
function lForm({ raster = false, k = 1 } = {}) {
  const a = raster ? zz(4, 7) : zz(5, 12), b = raster ? zz(3, 6) : zz(4, 9), c = zz(2, a - 2), d = zz(1, b - 2), R = (x) => r1(x * k);
  if (!raster && (a / b > 2.6 || b / a > 1.6 || c < a * 0.3 || a - c < a * 0.25 || d < b * 0.3 || b - d < b * 0.25)) return null;
  const f = { a: R(a), b: R(b), c: R(c), d: R(d) };
  return { ...f, x: r1(f.a - f.c), y: r1(f.b - f.d), A: r1(f.a * f.d + f.c * (f.b - f.d)), u: r1(2 * (f.a + f.b)), ecken: [[0, 0], [f.a, 0], [f.a, f.d], [f.c, f.d], [f.c, f.b], [0, f.b]] };
}
const lZieh = (o) => { for (let i = 0; i < 200; i++) { const f = lForm(o); if (f) return f; } return null; };
// masse: 'alle' (sechs Seiten), 'vier' (a, b, c und d; die Stufe fehlt), 'keine'.
function lSt(f, e = 'cm', { zerlegt = true, masse = 'alle', n = null } = {}) {
  const E = f.ecken, t = [L(f.a, e), L(f.d, e), L(f.x, e), L(f.y, e), L(f.c, e), L(f.b, e)], zeige = masse === 'alle' ? [0, 1, 2, 3, 4, 5] : masse === 'vier' ? [0, 1, 4, 5] : [];
  return { ...(n ? { n } : {}), teile: [{ ecken: E }], ...(zerlegt ? { trenn: [[[0, f.d], [f.c, f.d]]] } : {}), hoehen: [], masse: zeige.map((i) => ({ p: E[i], q: E[(i + 1) % 6], text: t[i] })) };
}
const lZeilen = (f, e = 'cm') => [`${L(f.a, e)} · ${L(f.d, e)} = ${F(f.a * f.d, e)}`, `${L(f.c, e)} · ${L(f.y, e)} = ${F(f.c * f.y, e)}`, `${F(f.a * f.d, e)} + ${F(f.c * f.y, e)} = ${F(f.A, e)}`];
const lUmfang = (f, e = 'cm') => `${[f.a, f.d, f.x, f.y, f.c, f.b].map((x) => L(x, e)).join(' + ')} = ${L(f.u, e)}`;
const lFehler = (f, e = 'cm') => [[ma(f.a * f.b, e), LN], [ma(f.a * f.d, e), TV], [ma(f.c * f.y, e), TV], [ma(f.a * f.d + f.c * f.b, e), 'teilflaeche-doppelt']].filter(([w]) => ganz(w) && w !== ma(f.A, e));

// ---------- Koordinatensystem ----------
const K = (p, i) => `${'ABCDEFGH'[i]}(${p[0]}|${p[1]})`;
function ks(figs, { hoehen = [] } = {}) {
  const alle = figs.flatMap((f) => f.ecken), b = Math.max(...alle.map((p) => p[0])) + 1, h = Math.max(...alle.map((p) => p[1])) + 1;
  if (b > 17 || h > 9 || b < 4 || h < 3 || alle.some((p) => p[0] < 1 || p[1] < 1 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]))) return null;
  const bild = { art: 'vieleck', einheit: 'cm', raster: true, achsen: true, b, h, figuren: figs.map((f) => ({ ...(f.n ? { n: f.n } : {}), teile: [{ ecken: f.ecken }], ...(f.trenn?.length ? { trenn: f.trenn } : {}) })) };
  const punkte = figs.flatMap((f) => (f.n ? [] : f.ecken.map((p, i) => ({ p, n: 'ABCDEFGH'[i], ecke: true }))));
  if (punkte.length) bild.punkte = punkte;
  if (hoehen.length) bild.hoehen = hoehen;
  return bild;
}
const schuh = (E) => Math.abs(E.reduce((s, p, i) => { const q = E[(i + 1) % E.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kRechteck = () => { const x = zz(1, 3), y = zz(1, 2), w = zz(3, 7), h = wahl([2, 3, 4, 5].filter((v) => v !== w)); return { x, y, w, h, ecken: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]] }; };
const kDreieck = (art = 'spitz') => { const x = zz(1, 3), y = zz(1, 2), g = zz(3, 8), h = zz(2, 6), s = art === 'stumpf' ? g + zz(1, 3) : zz(1, g - 1); return { x, y, g, h, s, ecken: [[x, y], [x + g, y], [x + s, y + h]], A: g * h / 2 }; };
const kParallelogramm = () => { const x = zz(1, 2), y = zz(1, 2), g = zz(3, 7), h = zz(2, 5), s = zz(1, 3); return { x, y, g, h, s, ecken: [[x, y], [x + g, y], [x + g + s, y + h], [x + s, y + h]], A: g * h }; };
const kTrapez = () => { const x = zz(1, 2), y = zz(1, 2), c = zz(2, 5), s = zz(1, 3), a = s + c + zz(0, 3), h = zz(2, 5); return { x, y, a, c, h, s, ecken: [[x, y], [x + a, y], [x + s + c, y + h], [x + s, y + h]], A: (a + c) * h / 2 }; };
const kHaus = () => { const x = zz(1, 3), y = 1, a = 2 * zz(2, 4), b = zz(2, 4), h = zz(2, 3), s = zz(1, a - 1); return { x, y, a, b, h, s, ecken: [[x, y], [x + a, y], [x + a, y + b], [x + s, y + b + h], [x, y + b]], trenn: [[[x, y + b], [x + a, y + b]]], A: a * b + a * h / 2 }; };
// Dreieck ohne waagerechte oder senkrechte Seite: Ecken auf dem Rand von einem Rechteck W · H (unten, links, oben rechts).
const kSchief = () => { const x = zz(1, 2), y = 1, W = zz(4, 9), H = zz(3, 7), p = zz(1, H - 1), q = zz(1, W - 1); return { x, y, W, H, p, q, ecken: [[x + q, y], [x + W, y + H], [x, y + p]], t: [q * p / 2, (W - q) * H / 2, W * (H - p) / 2], A: W * H - q * p / 2 - (W - q) * H / 2 - W * (H - p) / 2 }; };

const BSP_Z = ['Rechteck 12 cm² und Dreieck 4 cm²: 12 cm² + 4 cm² = 16 cm².', 'Rechteck 20 cm² und Rechteck 6 cm²: 20 cm² + 6 cm² = 26 cm².', 'Rechteck 15 cm² und Dreieck 5 cm²: 15 cm² + 5 cm² = 20 cm².'];
const BSP_E = ['Rechteck 24 cm², es fehlt ein Dreieck mit 3 cm²: 24 cm² − 3 cm² = 21 cm².', 'Rechteck 40 cm², es fehlt ein Dreieck mit 6 cm²: 40 cm² − 6 cm² = 34 cm².', 'Rechteck 30 cm², es fehlen zwei Dreiecke mit je 2 cm²: 30 cm² − 4 cm² = 26 cm².'];
const BSP_U = ['Seiten 6 cm, 2 cm, 3 cm, 2 cm, 3 cm und 4 cm: zusammen 20 cm.', 'Seiten 5 cm, 1 cm, 2 cm, 3 cm, 3 cm und 4 cm: zusammen 18 cm.', 'Seiten 8 cm, 2 cm, 5 cm, 1 cm, 3 cm und 3 cm: zusammen 22 cm.'];
const BSP_K = ['Von x = 1 bis x = 7 sind es 6 Einheiten, also 6 cm.', 'Von y = 2 bis y = 5 sind es 3 Einheiten, also 3 cm.', 'Von x = 3 bis x = 8 sind es 5 Einheiten, also 5 cm.'];
const hZ = (n, schritt) => H(n, n === 'E' ? 'Zerlege oder ergänze. Wähle den Weg mit den wenigsten Rechnungen.' : n === 'M' ? 'Zerlege die Figur in Rechtecke, Dreiecke und Trapeze oder ergänze sie zu einem Rechteck.' : 'Zerlege die Figur in Teile. Rechne jeden Teil aus und addiere.', BSP_Z, schritt ?? (n === 'M' ? 'Fehlende Längen bekommst du als Summe oder Differenz von bekannten Längen.' : 'Die gestrichelte Linie trennt die Teile.'));
const hE = (n) => H(n, n === 'E' ? 'Ergänze die Figur zu einem Rechteck und ziehe ab, was dazukam.' : 'Rechne zuerst das ganze Rechteck aus. Ziehe dann ab, was fehlt.', BSP_E, n === 'M' ? 'Die gestrichelten Teile gehören nicht zur Figur. Rechne sie einzeln aus.' : 'Die gestrichelten Teile gehören nicht zur Figur.');
const hU = (n) => H(n, n === 'E' || n === 'M' ? 'Der Umfang ist die Summe aller Seiten am Rand. Fehlende Seiten bekommst du aus den anderen.' : 'Der Umfang ist der Weg einmal außen um die Figur. Addiere alle Seiten am Rand.', BSP_U, n === 'M' ? 'Die beiden Stufen sind zusammen so lang wie die Seite gegenüber.' : 'Die gestrichelte Linie liegt innen. Sie gehört nicht zum Umfang.');
const hK = (n, schritt) => H(n, n === 'E' ? 'Lies die Längen als Abstand der Koordinaten ab. Zerlege oder ergänze, wenn keine Formel direkt passt.' : n === 'M' ? 'Eine Länge ist der Abstand von zwei Koordinaten. Die Höhe steht senkrecht auf der Grundseite.' : 'Zähle die Kästchen zwischen zwei Ecken. Eine Einheit ist 1 cm lang.', BSP_K, schritt ?? (n === 'M' ? 'Suche zuerst zwei Ecken mit derselben y-Koordinate oder derselben x-Koordinate. Dort liegt eine gute Grundseite.' : 'Zähle die Schritte zwischen den Ecken. Zähle nicht die Zahlen an der Achse.'));
const hS = (n) => H(n, n === 'E' ? 'Überlege zuerst, ob der Rand oder die Fläche gefragt ist. Rechne dann Schritt für Schritt und prüfe die Einheit.' : n === 'M' ? 'Zaun, Rand und Leiste gehören zum Umfang. Teppich, Farbe und Rasen gehören zum Flächeninhalt.' : 'Eine Leiste läuft am Rand entlang: Das ist der Umfang. Teppich bedeckt die Fläche: Das ist der Flächeninhalt.', [BSP_U[0], BSP_Z[1], BSP_Z[2]], n === 'M' ? 'Zerlege die Figur zuerst. Rechne dann mit dem Ergebnis weiter.' : 'Lies den Text noch einmal: Geht es um den Rand oder um die Fläche?');

// Flächeninhalt einer Rezept-Figur als Größe.
const inhaltR = (n, z, zeilen, hilfen, { raster = false, extra = {} } = {}) => { if (!gut(z) || (n === 'F' && !glattZ(z))) return null; const bild = bildVon(z, raster); if (!bild) return null;
  return fl(n, n === 'F' || n === 'G' ? Z(...zeilen) : zeilen.join(' '), z.A, z.e, fehlerVon(z), hilfen, { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))], ...extra }); };
// Lückentext mit den Teilflächen.
function teilLuecken(n, z, zeilen, hilfen, raster) {
  if (!gut(z) || (n === 'F' && !glattZ(z))) return null; const bild = bildVon(z, raster); if (!bild) return null; const e2 = Q(z.e), q = LF[z.e] ** 2, namen = 'pqrs';
  const werte = Object.fromEntries(z.teile.map((t, i) => [namen[i], lk(nz(t.A / q), t.name === 'Dreieck' ? [[nz((2 * t.A) / q), HV]] : [])]));
  const teilZeilen = z.teile.map((t, i) => `${z.st.nummern ? `Teil ${i + 1} (${t.name})` : t.minus ? `Abgeschnittenes ${t.name}` : z.teile.some((x) => x.minus) ? `Ganzes ${t.name}` : t.name}: {{${namen[i]}}} ${e2}`);
  return luecken(Z(...zeilen, ...teilZeilen, `Ganze Figur: {{A}} ${e2}`), { ...werte, A: lk(nz(z.A / q), fehlerVon(z).filter(([w]) => ganz(w)).map(([w, fv]) => [nz(w / q), fv])) }, hilfen, { bild, nachweis: [...z.zeilen, NB('inhalt', FA(z))] });
}

export function vielecke8() {
  // ================= V1: zerlegen, ergänzen, Umfang und Flächeninhalt =================
  S(V1, 'F', [
    () => teilLuecken('F', rezept(wahl(['haus', 'pfeil']), 'cm', { klein: true, masse: false, nummern: true }), ['Die Figur ist in zwei Teile zerlegt.', 'Berechne die Teile und die ganze Figur.'], hZ('F', 'Zähle die Kästchen an jedem Teil. Im Dreieck rechnest du Grundseite mal Höhe durch 2.'), true),
    () => { const f = lZieh({ raster: true }); if (!f) return null; const bild = rasterBild([lSt(f, 'cm', { zerlegt: false, masse: 'keine' })]); if (!bild) return null;
      return lg('F', Z('Das Bild zeigt eine Figur auf dem Raster.', 'Bestimme den Umfang.'), ml(f.u), 'cm', [[ml(f.A), UF], [ml(f.u - f.x), US], [ml(f.u - f.y), US]], hU('F'), { bild, nachweis: [lUmfang(f), NB('umfang', L(f.u))] }); },
    () => { const typ = wahl(['haus', 'pfeil', 'stufe']), z = rezept(typ, 'cm', { klein: true, masse: false }); if (!gut(z)) return null; const bild = bildVon(z, true); if (!bild) return null;
      return auswahl(Z('Die Figur ist mit einer gestrichelten Linie zerlegt.', 'Kreuze an, welche Teile entstehen.'), [opt(TEILE[typ], true), opt('zwei Rechtecke'), opt(typ === 'stufe' ? TEILE.haus : TEILE.stufe)], hZ('F', 'Zähle bei jedem Teil die Ecken. Ein Dreieck hat drei, ein Rechteck und ein Trapez haben vier.'), { bild, nachweis: [FREI(`Zerlegung in ${TEILE[typ]}`), NB('inhalt', FA(z))] }); },
    () => { const f = lZieh({ raster: true }); if (!f) return null; const bild = rasterBild([lSt(f, 'cm', { masse: 'keine' })]); if (!bild) return null;
      return fl('F', Z('Die Figur ist in zwei Rechtecke zerlegt.', 'Bestimme den Flächeninhalt der ganzen Figur.'), ma(f.A), 'cm', lFehler(f), hZ('F', 'Rechne jedes Rechteck aus: Länge mal Höhe. Addiere dann.'), { bild, nachweis: [...lZeilen(f), NB('inhalt', F(f.A))] }); },
    () => { for (let i = 0; i < 300; i++) { const zs = [0, 1, 2].map(() => rezept(wahl(['haus', 'pfeil', 'stufe']), 'cm', { klein: true, masse: false })); if (zs.some((z) => !gut(z) || !glattZ(z)) || new Set(zs.map((z) => z.A)).size < 3) continue;
        const m = mische(zs), bild = rasterBild(m.map((z, k) => ({ ...z.st, n: 'ABC'[k] }))); if (!bild) continue; const ziel = wahl(m).A;
        return auswahl(Z('Das Bild zeigt drei Figuren auf dem Raster.', `Kreuze die Figur mit dem Flächeninhalt ${T(ziel, 'cm²')} an.`), m.map((z, k) => opt('ABC'[k], z.A === ziel)), hZ('F'), { bild, nachweis: [...m.map((z, k) => NB('inhalt', FA(z), 'ABC'[k])), FIGUREN(T(ziel, 'cm²'))] }); }
      return null; },
    () => teilLuecken('F', rezept('haus', 'cm'), ['Die Figur ist in zwei Teile zerlegt.', 'Berechne die Teile und die ganze Figur.'], hZ('F', 'Teil 1 ist ein Rechteck: Seite mal Seite. Teil 2 ist ein Dreieck: Grundseite mal Höhe durch 2.'), false),
  ]);

  S(V1, 'G', [
    () => inhaltR('G', rezept(wahl(['haus', 'pfeil', 'stufe']), 'cm'), ['Die Figur ist in zwei Teile zerlegt.', 'Berechne den Flächeninhalt der ganzen Figur.'], hZ('G')),
    () => { const f = lZieh(); if (!f) return null;
      return lg('G', Z('Das Bild zeigt eine Figur mit sechs Seiten.', 'Berechne den Umfang.'), ml(f.u), 'cm', [[ml(f.u + f.c), IL], [ml(f.u - f.x), US], [ml(f.u - f.y), US]], hU('G'), { bild: skizze([lSt(f)]), nachweis: [lUmfang(f), NB('umfang', L(f.u))] }); },
    () => teilLuecken('G', rezept('abgeschnitten', 'cm'), ['Von einem Rechteck ist eine Ecke abgeschnitten.', 'Ergänze die Figur in Gedanken zum Rechteck.', 'Berechne dann den Flächeninhalt.'], hE('G'), false),
    () => inhaltR('G', rezept('sechseck', 'cm'), ['Die Figur ist in ein Rechteck und zwei gleiche Dreiecke zerlegt.', 'Berechne den Flächeninhalt der ganzen Figur.'], hZ('G')),
    () => { const z = rezept('haus', 'cm'); if (!gut(z)) return null; const kn = kind(), stimmt = zz(1, 3) === 1, [re, dr] = z.teile, falsch = z.A + dr.A, dritte = re.A;
      return auswahl(Z(`${kn} berechnet den Flächeninhalt der Figur:`, `A = ${stimmt ? ganzeRechnung(z) : `${re.kurz} + ${dr.kurz.replace(' : 2', '')}`} = ${T(stimmt ? z.A : falsch, 'cm²')}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(falsch, 'cm²')}.`, false, HV), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(dritte, 'cm²')}.`, false, TV)]
          : [opt('Die Rechnung stimmt.', false, HV), opt(`Die Rechnung stimmt nicht. Richtig sind ${FA(z)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(dritte, 'cm²')}.`, false, TV)],
        hZ('G', 'Prüfe jeden Teil einzeln: Ist das Dreieck halbiert?'), { bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z)), URTEIL(stimmt, stimmt ? null : FA(z))] }); },
    () => { const z = rezept('abgeschnitten', 'cm'); if (!gut(z)) return null; const { a, b, x, y } = z.m;
      return auswahl(Z('Von einem Rechteck ist eine Ecke abgeschnitten.', 'Kreuze die passende Rechnung für den Flächeninhalt an.'), [opt(`${L(a)} · ${L(b)} − ${L(x)} · ${L(y)} : 2`, true), opt(`${L(a)} · ${L(b)} + ${L(x)} · ${L(y)} : 2`, false, LN), opt(`${L(a)} · ${L(b)} − ${L(x)} · ${L(y)}`, false, HV)], hE('G'), { bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z))] }); },
  ]);

  S(V1, 'M', [
    () => inhaltR('M', rz(wahl(['haus', 'stufe', 'pfeil']), 'cm', { k: 0.5, zerlegt: false }), ['Berechne den Flächeninhalt der Figur.'], hZ('M')),
    () => inhaltR('M', rezept('trapezerg', 'cm', { k: wahl([0.5, 1.5]) }), ['Die Figur ist zu einem Rechteck ergänzt. Berechne den Flächeninhalt der Figur.'], hE('M')),
    () => { const f = lZieh({ k: wahl([1, 0.5]) }); if (!f) return null;
      return lg('M', 'Zwei Seiten der Figur haben kein Maß. Berechne den Umfang.', ml(f.u), 'cm', [[ml(r1(f.a + f.d + f.c + f.b)), US], [ml(r1(f.u + f.c)), IL], [ml(r1(f.a + f.b)), 'umfang-halb']], hU('M'), { bild: skizze([lSt(f, 'cm', { zerlegt: false, masse: 'vier' })]), nachweis: [`${L(f.a)} − ${L(f.c)} = ${L(f.x)}`, `${L(f.b)} − ${L(f.d)} = ${L(f.y)}`, lUmfang(f), NB('umfang', L(f.u))] }); },
    () => inhaltR('M', rz('sechseck', 'cm', { k: wahl([0.5, 1.5]), zerlegt: false }), ['Berechne den Flächeninhalt der Figur.'], hZ('M')),
    () => { const f = lZieh(); if (!f) return null; const kn = kind(), falsch = ma(f.a * f.d + f.c * f.b), A = ma(f.A), anders = [ma(f.a * f.b), ma(f.a * f.d)].filter((w) => w !== falsch && w !== A); if (falsch === A || anders.length < 2) return null;
      return auswahl(`${kn} berechnet den Flächeninhalt der Figur: A = ${L(f.a)} · ${L(f.d)} + ${L(f.c)} · ${L(f.b)} = ${T(falsch, 'cm²')}. Prüfe die Rechnung.`,
        [opt('Die Rechnung stimmt.', false, 'teilflaeche-doppelt'), opt(`Die Rechnung stimmt nicht. ${kn} hat ein Stück doppelt gezählt. Richtig sind ${F(f.A)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat ein Stück doppelt gezählt. Richtig sind ${T(anders[0], 'cm²')}.`, false, LN), opt(`Die Rechnung stimmt nicht. ${kn} hat einen Teil vergessen. Richtig sind ${T(anders[1], 'cm²')}.`, false, TV)],
        hZ('M', 'Zerlege selbst in zwei Rechtecke und achte darauf, dass sie sich nicht überdecken.'), { bild: skizze([lSt(f, 'cm', { zerlegt: false })]), nachweis: [...lZeilen(f), NB('inhalt', F(f.A)), URTEIL(false, F(f.A))] }); },
    () => { const z = rz('haus', 'm', { k: wahl([1, 0.5]), zerlegt: false }); if (!gut(z)) return null; const A = z.A / 1e6, preis = wahl([8, 9, 12, 15]), kosten = A * preis; if (!ganz(kosten)) return null;
      return zahl(`Rechne im Heft: Die Giebelwand von einem Haus wird neu verputzt. Ein Quadratmeter kostet ${preis} €. Berechne die Kosten.`, kosten, [[(z.teile[0].A / 1e6) * preis, TV], [((z.A + z.teile[1].A) / 1e6) * preis, HV], [A, SV]].filter(([w]) => ganz(w)), hS('M'),
        { einheit: '€', bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z)), MASS(FA(z), dz(A)), `${dz(A)} · ${preis} = ${kosten}`] }); },
  ]);

  S(V1, 'E', [
    () => { const [a, h] = wahl([[4, 3.5], [6, 5.2], [8, 6.9], [10, 8.7]]), tri = a * h / 2, A = 6 * tri, um = zz(0, 1) === 1;
      const E = [[a / 2, 0], [1.5 * a, 0], [2 * a, h], [1.5 * a, 2 * h], [a / 2, 2 * h], [0, h]].map(([x, y]) => [r1(x), r1(y)]), st = { teile: [{ ecken: E }], trenn: [[E[0], E[3]], [E[1], E[4]], [E[2], E[5]]], hoehen: [{ p: [a, h], q: [a, 0], an: [E[0], E[1]] }], masse: [{ p: E[0], q: E[1], text: L(a) }] };
      return um ? lg('E', `Das regelmäßige Sechseck besteht aus sechs gleichen Dreiecken. Jedes Dreieck hat die Höhe h = ${L(h)}. Berechne den Umfang.`, ml(6 * a), 'cm', [[ml(3 * a), 'umfang-halb'], [ml(6 * h), HV]].filter(([w]) => ganz(w)), hU('E'), { bild: skizze([st]), nachweis: [`6 · ${L(a)} = ${L(6 * a)}`, NB('umfang', L(6 * a))] })
        : fl('E', `Das regelmäßige Sechseck besteht aus sechs gleichen Dreiecken. Jedes Dreieck hat die Höhe h = ${L(h)}. Berechne den Flächeninhalt.`, ma(A), 'cm', [[ma(tri), SV], [ma(2 * A), HV], [ma(3 * tri), SV]], hZ('E'), { bild: skizze([st]), nachweis: [`${L(a)} · ${L(h)} : 2 = ${F(tri)}`, `6 · ${F(tri)} = ${F(A)}`, NB('inhalt', F(A))] }); },
    () => { const p = zz(3, 6), q = zz(2, p - 1);
      const [text, loesung, fehler, extra] = wahl([[`Aus einem Rechteck mit den Seiten ${p}x und ${q}x wird an einer Ecke ein Quadrat mit der Seite x herausgeschnitten (in cm). Gib einen Term für den Flächeninhalt der Figur an und vereinfache ihn.`, `${p * q - 1}x²`, [[`${p * q}x²`, LN], [`${p * q + 1}x²`, LN], [`${2 * (p + q)}x`, UF]], { hoch: 2 }],
        [`Aus einem Rechteck mit den Seiten ${p}x und ${q}x wird an einer Ecke ein Quadrat mit der Seite x herausgeschnitten (in cm). Gib einen Term für den Umfang der Figur an und vereinfache ihn.`, `${2 * (p + q)}x`, [[`${2 * (p + q) - 2}x`, US], [`${p + q}x`, 'umfang-halb'], [`${p * q - 1}x²`, UF]], {}]]);
      return term(text, loesung, ['x'], fehler, H('E', 'Skizziere die Figur und beschrifte alle Seiten mit Termen. Rechne dann wie mit Zahlen.'), { ...extra, nachweis: [FREI('Rechteck minus Quadrat; der Umfang bleibt der vom Rechteck')] }); },
    () => { const z = rezept('abgeschnitten', 'cm', { k: wahl([0.5, 1.5]) }); if (!gut(z)) return null; const nach = wahl(['mm²', 'dm²']), ziel = T(z.A, nach); if (/,\d{4}/.test(ziel)) return null;
      return fl('E', `Berechne den Flächeninhalt der Figur und gib ihn in ${nach} an.`, z.A, nach.slice(0, -1), [[z.A * 10, UZ], [Math.round(z.A / 10), UZ], ...fehlerVon(z)], hE('E'), { bild: bildVon(z, false), verlangt: true, nachweis: [...z.zeilen, NB('inhalt', FA(z)), UM(FA(z), ziel)] }); },
    () => { const z = rezept('haus', 'cm', { k: wahl([1, 0.5]) }); if (!gut(z)) return null; const { a, b, h } = z.m, D = z.teile[1].A, st = { ...z.st, hoehen: z.st.hoehen.map(({ text, ...x }) => ({ ...x, frage: true })) };
      return lg('E', `Die Figur hat den Flächeninhalt A = ${FA(z)}. Berechne die Höhe vom Dreieck.`, ml(h), 'cm', [[ml(h / 2), HV], [ml(r1(z.A / 100 / a)), TV], [ml(r1(D / 100 / a)), HV]].filter(([w]) => ganz(w) && w !== ml(h)), H('E', 'Rechne zuerst das Rechteck aus. Der Rest ist das Dreieck. Rechne dann im Dreieck rückwärts.'),
        { bild: skizze([st], 'cm'), nachweis: [NB('inhalt', FA(z)), `${L(a)} · ${L(b)} = ${F(a * b)}`, `${FA(z)} − ${F(a * b)} = ${T(D, 'cm²')}`, `2 · ${T(D, 'cm²')} = ${T(2 * D, 'cm²')}`, `${T(2 * D, 'cm²')} : ${L(a)} = ${L(h)}`] }); },
    () => { const z = rezept('trapezerg', 'cm'); if (!gut(z)) return null; const { a, b, x } = z.m, c = r1(a - 2 * x);
      return auswahl('Die Figur lässt sich auf mehreren Wegen berechnen. Kreuze alle Rechnungen an, die den Flächeninhalt der Figur ergeben.', [opt(`(${L(a)} + ${L(c)}) · ${L(b)} : 2`, true), opt(`${L(a)} · ${L(b)} − ${L(x)} · ${L(b)}`, true), opt(`${L(a)} · ${L(b)} − ${L(x)} · ${L(b)} : 2`, false, TV), opt(`${L(a)} · ${L(b)}`, false, LN), opt(`${L(c)} · ${L(b)} + ${L(x)} · ${L(b)} : 2`, false, TV)], hE('E'), { mehrfach: true, bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z))] }); },
    () => { const z = rz('stufe', 'm', { k: wahl([1, 0.5]), zerlegt: false }); if (!gut(z)) return null; const A = z.A / 1e6, preis = wahl([40, 60, 80, 120]), kosten = A * preis; if (!ganz(kosten)) return null;
      return zahl(`Rechne im Heft: Das Grundstück neben der Burg hat diese Form. Ein Quadratmeter kostet ${preis} €. Berechne den Preis für das Grundstück.`, kosten, [[(z.teile[0].A / 1e6) * preis, TV], [((z.A + z.teile[1].A) / 1e6) * preis, HV], [A, SV]].filter(([w]) => ganz(w)), hS('E'),
        { einheit: '€', bild: bildVon(z, false), nachweis: [...z.zeilen, NB('inhalt', FA(z)), MASS(FA(z), dz(A)), `${dz(A)} · ${preis} = ${kosten}`] }); },
  ]);

  // ================= V2: Koordinatensystem und Sachaufgaben =================
  S(V2, 'F', [
    () => { const r = kRechteck(), bild = ks([r]); if (!bild) return null;
      return luecken(Z('Das Bild zeigt ein Rechteck im Koordinatensystem.', 'Eine Einheit ist 1 cm lang.', 'Bestimme die Seiten und den Flächeninhalt.', 'Seite von A bis B: {{a}} cm', 'Seite von B bis C: {{b}} cm', 'Flächeninhalt: {{A}} cm²'), { a: lk(r.w, [[r.x + r.w, KL]]), b: lk(r.h, [[r.y + r.h, KL]]), A: lk(r.w * r.h, [[(r.x + r.w) * (r.y + r.h), KL], [2 * (r.w + r.h), UF]]) }, hK('F'), { bild, nachweis: [`${L(r.w)} · ${L(r.h)} = ${F(r.w * r.h)}`, NB('inhalt', F(r.w * r.h))] }); },
    () => { const d = kDreieck(); if (!ganz(d.A)) return null; const bild = ks([d], { hoehen: [{ p: d.ecken[2], q: [d.x + d.s, d.y], an: [d.ecken[0], d.ecken[1]] }] }); if (!bild) return null;
      return luecken(Z('Das Bild zeigt ein Dreieck im Koordinatensystem.', 'Eine Einheit ist 1 cm lang.', 'Bestimme die Maße und den Flächeninhalt.', 'Grundseite von A bis B: {{g}} cm', 'Höhe: {{h}} cm', 'Flächeninhalt: {{A}} cm²'), { g: lk(d.g, [[d.x + d.g, KL]]), h: lk(d.h, [[d.y + d.h, KL]]), A: lk(d.A, [[2 * d.A, HV]]) }, hK('F', 'Die Höhe ist gestrichelt. Zähle ihre Kästchen von der Grundseite bis zur Spitze.'), { bild, nachweis: [`${L(d.g)} · ${L(d.h)} : 2 = ${F(d.A)}`, NB('inhalt', F(d.A))] }); },
    () => { const d = kDreieck(), bild = ks([d]); if (!bild) return null; const [x, y] = d.ecken[2]; if (x === y) return null;
      return auswahl(Z('Das Bild zeigt ein Dreieck im Koordinatensystem.', 'Kreuze die Koordinaten der Ecke C an.'), [opt(`C(${x}|${y})`, true), opt(`C(${y}|${x})`, false, 'koord-vertauscht'), opt(`C(${x + 1}|${y + 1})`, false, 'koord-ab-eins')], H('F', 'Die erste Zahl sagt, wie weit es nach rechts geht. Die zweite Zahl sagt, wie weit es nach oben geht.', ['Drei nach rechts und zwei nach oben: (3|2).', 'Fünf nach rechts und eins nach oben: (5|1).', 'Zwei nach rechts und sechs nach oben: (2|6).'], 'Gehe von der Ecke C gerade nach unten zur x-Achse. Lies dort die erste Zahl ab.'), { bild, nachweis: [FREI(`C liegt bei x = ${x} und y = ${y}.`), NB('inhalt', F(d.A))] }); },
    () => { const f = lZieh({ raster: true }); if (!f) return null;
      return lg('F', Z('Ein Zimmer hat diese Form.', 'An den Rand vom Zimmer kommt eine Leiste.', 'Berechne den Umfang.'), ml(f.u, 'm'), 'm', [[ml(f.u - f.x, 'm'), US], [ml(f.u - f.y, 'm'), US], [ml(f.A, 'm'), UF]], hU('F'), { bild: skizze([lSt(f, 'm', { zerlegt: false })], 'm'), nachweis: [lUmfang(f, 'm'), NB('umfang', L(f.u, 'm'))] }); },
    () => { for (let i = 0; i < 300; i++) { const r = kRechteck(), d = kDreieck(), p = kParallelogramm(); if (!ganz(d.A) || new Set([r.w * r.h, d.A, p.A]).size < 3 || r.w > 4 || d.g > 5 || p.g > 4) continue;
        const schieb = (E, dx) => E.map(([x, y]) => [x + dx, y]), fs = mische([[r.ecken, r.w * r.h], [d.ecken, d.A], [p.ecken, p.A]]); let x = 0;
        const figs = fs.map(([E, A], k) => { const x0 = Math.min(...E.map((q) => q[0])), x1 = Math.max(...E.map((q) => q[0])), g = { n: 'ABC'[k], ecken: schieb(E, x + 1 - x0), A }; x += x1 - x0 + 1; return g; });
        const bild = ks(figs); if (!bild) continue; const ziel = wahl(figs).A;
        return auswahl(Z('Das Bild zeigt drei Figuren im Koordinatensystem.', 'Eine Einheit ist 1 cm lang.', `Kreuze die Figur mit dem Flächeninhalt ${F(ziel)} an.`), figs.map((g) => opt(g.n, g.A === ziel)), hK('F', 'Bestimme bei jeder Figur zuerst Grundseite und Höhe. Rechne dann mit der passenden Formel.'), { bild, nachweis: [...figs.map((g) => NB('inhalt', F(g.A), g.n)), FIGUREN(F(ziel))] }); }
      return null; },
    () => inhaltR('F', rezept('haus', 'm'), ['Die Wand von einer Scheune hat diese Form.', 'Die Wand wird gestrichen.', 'Berechne den Flächeninhalt.'], hZ('F', 'Unten ist ein Rechteck, oben ein Dreieck. Rechne beide aus und addiere.')),
  ]);

  S(V2, 'G', [
    () => { const p = kParallelogramm(), bild = ks([p]); if (!bild) return null;
      return fl('G', Z('Das Bild zeigt ein Parallelogramm im Koordinatensystem.', 'Eine Einheit ist 1 cm lang.', 'Berechne den Flächeninhalt.'), ma(p.A), 'cm', [[ma(p.A / 2), 'formel-verwechselt'], [ma((p.x + p.g) * (p.y + p.h)), KL]].filter(([w]) => ganz(w)), hK('G'), { bild, nachweis: [`${L(p.g)} · ${L(p.h)} = ${F(p.A)}`, NB('inhalt', F(p.A))] }); },
    () => { const t = kTrapez(); if (!ganz(t.A) || t.a === t.s + t.c) return null; const bild = ks([t]); if (!bild) return null;
      return luecken(Z('Das Bild zeigt ein Trapez im Koordinatensystem.', 'Eine Einheit ist 1 cm lang.', 'Bestimme die Maße und den Flächeninhalt.', 'Seite von A bis B: a = {{a}} cm', 'Seite von D bis C: c = {{c}} cm', 'Höhe: h = {{h}} cm', 'Flächeninhalt: A = {{A}} cm²'), { a: lk(t.a, [[t.x + t.a, KL]]), c: lk(t.c, [[t.x + t.s + t.c, KL]]), h: lk(t.h, [[t.y + t.h, KL]]), A: lk(t.A, [[2 * t.A, HV]]) }, hK('G'), { bild, nachweis: [`(${L(t.a)} + ${L(t.c)}) · ${L(t.h)} : 2 = ${F(t.A)}`, NB('inhalt', F(t.A))] }); },
    () => { const h = kHaus(), bild = ks([h]); if (!bild) return null;
      return fl('G', Z('Das Bild zeigt ein Vieleck im Koordinatensystem.', 'Es ist in ein Rechteck und ein Dreieck zerlegt.', 'Berechne den Flächeninhalt.'), ma(h.A), 'cm', [[ma(h.a * h.b), TV], [ma(h.a * h.b + h.a * h.h), HV]], hK('G', 'Rechne das Rechteck und das Dreieck einzeln aus. Addiere dann.'), { bild, nachweis: [`${L(h.a)} · ${L(h.b)} = ${F(h.a * h.b)}`, `${L(h.a)} · ${L(h.h)} : 2 = ${F(h.a * h.h / 2)}`, `${F(h.a * h.b)} + ${F(h.a * h.h / 2)} = ${F(h.A)}`, NB('inhalt', F(h.A))] }); },
    () => inhaltR('G', rezept('stufe', 'm'), ['Ein Grundstück hat diese Form.', 'Auf dem Grundstück wird Rasen gesät.', 'Berechne den Flächeninhalt.'], hZ('G')),
    () => { const f = lZieh(); if (!f) return null; const umfang = zz(0, 1) === 1, U = lUmfang(f, 'm').split(' = ')[0], A = `${L(f.a, 'm')} · ${L(f.d, 'm')} + ${L(f.c, 'm')} · ${L(f.y, 'm')}`;
      return auswahl(Z('Ein Zimmer hat diese Form.', umfang ? 'An den Rand vom Zimmer kommt eine Leiste.' : 'Im Zimmer wird Teppich verlegt.', 'Kreuze die passende Rechnung an.'), umfang ? [opt(U, true), opt(A, false, UF), opt(`${U} + ${L(f.c, 'm')}`, false, IL)] : [opt(A, true), opt(U, false, UF), opt(`${L(f.a, 'm')} · ${L(f.b, 'm')}`, false, LN)],
        hS('G'), { bild: skizze([lSt(f, 'm')], 'm'), nachweis: umfang ? [lUmfang(f, 'm'), NB('umfang', L(f.u, 'm'))] : [...lZeilen(f, 'm'), NB('inhalt', F(f.A, 'm'))] }); },
    () => { const d = kDreieck(); if (!ganz(d.A) || (d.x + d.g) % 2 || d.x < 2) return null; const bild = ks([d]); if (!bild) return null; const kn = kind(), stimmt = zz(1, 3) === 1, falsch = (d.x + d.g) * d.h / 2;
      return auswahl(Z(`${kn} bestimmt den Flächeninhalt vom Dreieck.`, 'Eine Einheit ist 1 cm lang.', stimmt ? `${kn} rechnet: ${L(d.g)} · ${L(d.h)} : 2 = ${F(d.A)}` : `${kn} rechnet: ${L(d.x + d.g)} · ${L(d.h)} : 2 = ${F(falsch)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(falsch)}.`, false, KL), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(2 * d.A)}.`, false, HV)]
          : [opt('Die Rechnung stimmt.', false, KL), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(d.A)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(2 * d.A)}.`, false, HV)],
        hK('G', 'Die Grundseite reicht von A bis B. Zähle die Kästchen dazwischen.'), { bild, nachweis: [`${L(d.g)} · ${L(d.h)} : 2 = ${F(d.A)}`, NB('inhalt', F(d.A)), URTEIL(stimmt, stimmt ? null : F(d.A))] }); },
  ]);

  S(V2, 'M', [
    () => { const x = zz(1, 3), y = 1, h = zz(3, 7), c = zz(2, 4), s = zz(1, 2), a = s + c + zz(1, 2), E = [[x, y], [x + h, y + s], [x + h, y + s + c], [x, y + a]], A = (a + c) * h / 2; if (!ganz(A * 2)) return null; const bild = ks([{ ecken: E }]); if (!bild) return null;
      return fl('M', 'Das Trapez steht im Koordinatensystem auf der Seite. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.', ma(A), 'cm', [[ma(2 * A), HV], [ma(a * h / 2), 'trapez-nur-eine-seite']].filter(([w]) => ganz(w)), hK('M', 'Die parallelen Seiten stehen hier senkrecht. Die Höhe ist ihr Abstand, sie liegt waagerecht.'), { bild, nachweis: [`(${L(a)} + ${L(c)}) · ${L(h)} : 2 = ${F(A)}`, NB('inhalt', F(A))] }); },
    () => { const h = kHaus(), bild = ks([{ ecken: h.ecken }]); if (!bild) return null;
      return fl('M', `Das Vieleck hat die Ecken ${h.ecken.map(K).join(', ')}. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.`, ma(h.A), 'cm', [[ma(h.a * h.b), TV], [ma(h.a * h.b + h.a * h.h), HV]], hK('M', 'Zerlege das Vieleck in ein Rechteck und ein Dreieck.'), { bild, nachweis: [`${L(h.a)} · ${L(h.b)} = ${F(h.a * h.b)}`, `${L(h.a)} · ${L(h.h)} : 2 = ${F(h.a * h.h / 2)}`, `${F(h.a * h.b)} + ${F(h.a * h.h / 2)} = ${F(h.A)}`, NB('inhalt', F(h.A))] }); },
    () => { const d = kDreieck('stumpf'), bild = ks([d]); if (!bild) return null;
      return fl('M', `Das Dreieck hat die Ecken ${d.ecken.map(K).join(', ')}. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.`, ma(d.A), 'cm', [[ma(2 * d.A), HV], [ma(d.s * d.h / 2), 'hoehe-falsche-seite']].filter(([w]) => ganz(w)), hK('M', 'Die Höhe liegt außerhalb vom Dreieck. Sie ist der Abstand der Ecke C von der Geraden durch A und B.'), { bild, nachweis: [`${L(d.g)} · ${L(d.h)} : 2 = ${F(d.A)}`, NB('inhalt', F(d.A))] }); },
    () => inhaltR('M', rz(wahl(['stufe', 'pfeil']), 'm', { k: 0.5, zerlegt: false }), ['Ein Beet im Burggarten hat diese Form. Berechne den Flächeninhalt.'], hZ('M')),
    () => { const cx = zz(3, 5), hb = zz(2, 3), up = zz(1, 2), lo = up + zz(1, 3), y = 1, E = [[cx, y], [cx + hb, y + lo], [cx, y + lo + up], [cx - hb, y + lo]], A = (lo + up) * hb, bild = ks([{ ecken: E }]); if (!bild) return null;
      return fl('M', 'Das Bild zeigt ein Drachenviereck im Koordinatensystem. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.', ma(A), 'cm', [[ma(2 * A), HV]], hK('M', 'Die Diagonalen verbinden A mit C und B mit D. Lies ihre Längen ab und nimm A = {e·f⁄2}.'), { bild, nachweis: [`${L(lo + up)} · ${L(2 * hb)} : 2 = ${F(A)}`, NB('inhalt', F(A))] }); },
    () => { const d = kSchief(); if (d.A <= 0 || !ganz(d.A * 2)) return null; const bild = ks([d]); if (!bild) return null; const R = d.W * d.H;
      return fl('M', `Rechne im Heft: Das Dreieck hat keine Seite, die waagerecht oder senkrecht liegt. Ergänze es zu einem Rechteck mit den Seiten ${L(d.W)} und ${L(d.H)} und ziehe die drei Dreiecke in den Ecken ab. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.`, ma(d.A), 'cm', [[ma(R), LN], [ma(R - 2 * (R - d.A)), HV], [ma(R - d.t[0] - d.t[1]), TV]].filter(([w]) => ganz(w) && w > 0), hE('M'),
        { bild, nachweis: [`${L(d.W)} · ${L(d.H)} = ${F(R)}`, `${L(d.q)} · ${L(d.p)} : 2 = ${F(d.t[0])}`, `${L(d.W - d.q)} · ${L(d.H)} : 2 = ${F(d.t[1])}`, `${L(d.W)} · ${L(d.H - d.p)} : 2 = ${F(d.t[2])}`, `${F(R)} − ${F(d.t[0])} − ${F(d.t[1])} − ${F(d.t[2])} = ${F(d.A)}`, NB('inhalt', F(d.A))] }); },
  ]);

  S(V2, 'E', [
    () => { const x = zz(1, 2), y = 1, a = zz(4, 8), b = zz(3, 6), p = zz(1, a - 2), q = zz(1, b - 2), E = [[x, y], [x + a, y], [x + a, y + b - q], [x + a - p, y + b], [x, y + b]], A = a * b - p * q / 2, bild = ks([{ ecken: E }]); if (!bild) return null;
      return fl('E', `Das Vieleck hat die Ecken ${E.map(K).join(', ')}. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.`, ma(A), 'cm', [[ma(a * b), LN], [ma(a * b - p * q), HV], [ma(a * b + p * q / 2), LN]], hK('E'), { bild, nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, `${L(p)} · ${L(q)} : 2 = ${F(p * q / 2)}`, `${F(a * b)} − ${F(p * q / 2)} = ${F(A)}`, NB('inhalt', F(A))] }); },
    () => { const d = kDreieck(); if (!ganz(d.A)) return null; 
      return zahl(`Das Dreieck ABC hat die Ecken A(${d.x}|${d.y}) und B(${d.x + d.g}|${d.y}). Die Seite AB ist ${L(d.g)} lang. Die Ecke C liegt bei x = ${d.x + d.s} über der Seite AB. Der Flächeninhalt ist ${F(d.A)}, eine Einheit ist 1 cm lang. Gib die y-Koordinate von C an.`, d.y + d.h, [[d.h, SV], [d.y + d.h / 2, HV], [d.h / 2, HV]].filter(([w]) => ganz(w) && w > 0), H('E', 'Berechne zuerst die Höhe aus dem Flächeninhalt und der Grundseite. Die Höhe beginnt auf der Seite AB, nicht auf der x-Achse.'),
        { nachweis: [FREI('Höhe aus A = g · h : 2, dann y-Koordinate von AB plus Höhe'), `2 · ${F(d.A)} = ${F(2 * d.A)}`, `${F(2 * d.A)} : ${L(d.g)} = ${L(d.h)}`, MASS(L(d.h), d.h), `${d.y} + ${d.h} = ${d.y + d.h}`] }); },
    () => { const z = rz(wahl(['stufe', 'haus']), 'm', { k: wahl([1, 0.5]), zerlegt: false }); if (!gut(z)) return null; const A = z.A / 1e6, ar = T(z.A, 'a'); if (/,\d{3}/.test(ar)) return null;
      return { ...fl('E', 'Ein Feld vor der Burg hat diese Form. Berechne den Flächeninhalt in a.', z.A, 'm', [[z.A * 10, UZ], [z.A / 10, UZ], ...fehlerVon(z)], hS('E'), { bild: bildVon(z, false), verlangt: true, nachweis: [...z.zeilen, NB('inhalt', FA(z)), UM(FA(z), ar)] }), einheit: 'a', einheiten: mische(['a', 'ha', 'm²', 'm']) }; },
    () => { const d = kSchief(); if (d.A <= 0 || !ganz(d.A * 2)) return null; const bild = ks([d]); if (!bild) return null; const R = d.W * d.H;
      return fl('E', `Das Dreieck hat die Ecken ${d.ecken.map(K).join(', ')}. Eine Einheit ist 1 cm lang. Berechne den Flächeninhalt.`, ma(d.A), 'cm', [[ma(R), LN], [ma(R / 2), HV], [ma(R - d.t[0] - d.t[1]), TV]].filter(([w]) => ganz(w) && w > 0 && w !== ma(d.A)), hK('E'),
        { bild, nachweis: [`${L(d.W)} · ${L(d.H)} = ${F(R)}`, `${L(d.q)} · ${L(d.p)} : 2 = ${F(d.t[0])}`, `${L(d.W - d.q)} · ${L(d.H)} : 2 = ${F(d.t[1])}`, `${L(d.W)} · ${L(d.H - d.p)} : 2 = ${F(d.t[2])}`, `${F(R)} − ${F(d.t[0])} − ${F(d.t[1])} − ${F(d.t[2])} = ${F(d.A)}`, NB('inhalt', F(d.A))] }); },
    () => { const g = wahl([4, 6, 8]), h = wahl([3, 4, 5, 6]), A = g * h / 2, x = zz(1, 2), y = zz(1, 2), C = (s, hh) => `A(${x}|${y}), B(${x + g}|${y}), C(${x + s}|${y + hh})`;
      const liste = [opt(C(zz(1, g - 1), h), true), opt(C(g + zz(1, 3), h), true), opt(C(zz(1, g - 1), 2 * h), false, HV), opt(C(2, h + 1), false), opt(`A(${x}|${y}), B(${g}|${y}), C(${x + 1}|${y + h})`, false, KL)];
      if (new Set(liste.map((o) => o.text)).size < 5) return null;
      return auswahl(`Gesucht sind Dreiecke mit dem Flächeninhalt ${F(A)}. Eine Einheit ist 1 cm lang. Kreuze alle Dreiecke an, die passen.`, liste, hK('E'), { mehrfach: true, nachweis: [FREI(`Grundseite ${g} cm auf der Höhe y = ${y}, Höhe ${h} cm: Die Ecke C liegt bei y = ${y + h}.`)] }); },
    () => { const [a, h] = wahl([[4, 3.5], [6, 5.2], [8, 6.9]]), tri = a * h / 2, A = 6 * tri, preis = wahl([25, 30, 50]), kosten = A * preis; if (!ganz(kosten)) return null;
      const E = [[a / 2, 0], [1.5 * a, 0], [2 * a, h], [1.5 * a, 2 * h], [a / 2, 2 * h], [0, h]].map(([px, py]) => [r1(px), r1(py)]), st = { teile: [{ ecken: E }], trenn: [[E[0], E[3]], [E[1], E[4]], [E[2], E[5]]], hoehen: [{ p: [a, h], q: [a, 0], an: [E[0], E[1]] }], masse: [{ p: E[0], q: E[1], text: L(a, 'm') }] };
      return zahl(`Rechne im Heft: Der Boden vom Pavillon im Burggarten ist ein regelmäßiges Sechseck aus sechs gleichen Dreiecken mit der Höhe h = ${L(h, 'm')}. Er wird neu gefliest. Ein Quadratmeter kostet ${preis} €. Berechne die Kosten.`, kosten, [[tri * preis, SV], [2 * kosten, HV], [A, SV]].filter(([w]) => ganz(w)), hS('E'),
        { einheit: '€', bild: skizze([st], 'm'), nachweis: [`${L(a, 'm')} · ${L(h, 'm')} : 2 = ${F(tri, 'm')}`, `6 · ${F(tri, 'm')} = ${F(A, 'm')}`, NB('inhalt', F(A, 'm')), MASS(F(A, 'm'), dz(A)), `${dz(A)} · ${preis} = ${kosten}`] }); },
  ]);
}
