// Gemeinsame Bausteine für Klasse 8, Kapitel 6 „Prismen“ (ADR 0076).
// Grilling mit Nils (2026-12-02): F rechnet immer mit Bild, mit ganzen Zahlen und mit Rechteck oder rechtwinkligem Dreieck als Grundfläche.
// G rechnet mit der Formel und ganzen Zahlen (Dreieck, Rechteck, Quadrat). M hat Trapez, Parallelogramm und zusammengesetzte Grundflächen,
// Kommazahlen und Einheiten. E rechnet rückwärts, sucht Fehler und begründet. Nur gerade Prismen. Schräge Seiten sind immer gegeben
// (der Satz des Pythagoras kommt erst in Klasse 9). Alles geht auf, es wird nicht gerundet und kein Taschenrechner gebraucht.
// Schreibweise: G Grundfläche, u Umfang der Grundfläche, M Mantel, O Oberflächeninhalt, V Volumen, h_K Körperhöhe, h Höhe in der Grundfläche.
// O = 2 · G + M, M = u · h_K, V = G · h_K. Gerechnet wird mit ganzen Zahlen: Länge in mm, Fläche in mm², Volumen in mm³.
// Nachgerechnet wird jede Aufgabe von tools/pruefe-prismen8.mjs.

import { GT, PT, LN, FG, gitterPunkte, gitterLinie, B } from '../werkzeug.mjs';
import { zz, wahl, mische, suche, Z, opt, auswahl, luecken, tabelle, L, ordnen, kind, zweiKinder, H, zahl, lk, bildkarten, ohneUndefined, FREI,
  LF, T, mz, gehtAuf, EW, groesse, volumen, flaeche, laenge, QN, BN, WERT, URTEIL, VGL, EXTREM, HG, ORD, quaderBild } from './6-6-quader.mjs';

export { zz, wahl, mische, suche, Z, opt, auswahl, luecken, tabelle, L, ordnen, kind, zweiKinder, H, zahl, lk, bildkarten, ohneUndefined, FREI,
  LF, T, mz, gehtAuf, EW, groesse, volumen, flaeche, laenge, QN, BN, WERT, URTEIL, VGL, EXTREM, HG, ORD, quaderBild, GT, PT, LN, FG, gitterPunkte, gitterLinie, B };
export { quader, prisma as prismaRegel, pyramide, rund, prismaNetz, pyramideNetz, quaderNetz, zylinderNetz, SEITIG, ECK } from './6-3-koerper.mjs';

// ---------- Fehlvorstellungen ----------
export const GV = 'prisma-grundflaeche-vergessen', MT = 'prisma-mantel-teil', HV = 'prisma-hoehe-verwechselt', GU = 'prisma-grundflaeche-unten', DH = 'prisma-dreieck-halb',
  VO = 'volumen-oberflaeche-verwechselt', PP = 'prisma-pyramide', NG = 'prisma-netz-gespiegelt', FE = 'flaecheneinheit-laenge', KV = 'koerper-verwechselt',
  EK = 'ecken-kanten-verwechselt', KU = 'koerper-unvollstaendig-gezaehlt', NK = 'netz-kleben', NZ = 'netz-nur-gezaehlt', VD = 'verdeckte-kante-durchgezogen', TV = 'tiefe-nicht-verkuerzt',
  VN = 'verdeckt-nicht-gezaehlt', UZ = 'umrechnungszahl', SV = 'sach-schritt-vergessen', FV = 'sach-frage-verfehlt', UF = 'umfang-flaeche-verwechselt', KL = 'prisma-klebeflaeche',
  GG = 'gleicher-umfang-gleiche-flaeche', EA = 'einheiten-nicht-angeglichen', MS = 'mantel-streifen', UR = 'umrechnungsrichtung';

// ---------- Grundflächen ----------
const R3 = (x) => Math.round(x * 1000) / 1000;
const abst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const BUCHSTABEN = 'ABCDEFGHIJKLMNOPQR';
// Eine Grundfläche in der Einheit e: Ecken gegen den Uhrzeigersinn (die erste Seite liegt unten), Seitenlängen, Flächeninhalt, Umfang.
// Alle Längen als Zahl in der Einheit (ganz oder mit einer Kommastelle). `m` rechnet in Millimeter um.
function fertig(art, name, e, ecken, seiten, G, o = {}) {
  ecken.forEach((p, i) => { const l = abst(p, ecken[(i + 1) % ecken.length]); if (Math.abs(l - seiten[i]) > 1e-6) throw new Error(`${art}: Seite ${i} ist ${l}, nicht ${seiten[i]}`); });
  const f = LF[e], mm = (x) => Math.round(x * f), u = R3(seiten.reduce((s, x) => s + x, 0));
  return { art, name, e, ecken, n: ecken.length, seiten, G, u, sm: seiten.map(mm), Gm: Math.round(G * f * f), um: mm(u), hoehen: [], zeigen: seiten.map((_, i) => i), ...o };
}
const q2 = (e) => `${e}²`, q3 = (e) => `${e}³`;
export { q2, q3 };
export const TL = (x, e) => T(Math.round(x * LF[e]), e);                 // Länge als Text
export const TF = (x, e) => T(Math.round(x * LF[e] * LF[e]), q2(e));     // Fläche als Text
export const TV3 = (x, e) => T(Math.round(x * LF[e] ** 3), q3(e));       // Volumen als Text
export const FORM = {
  rechteck: (a, b, e = 'cm') => fertig('rechteck', a === b ? 'Quadrat' : 'Rechteck', e, [[0, 0], [a, 0], [a, b], [0, b]], [a, b, a, b], a * b,
    { p: { a, b }, zeigen: a === b ? [0] : [0, 3], gZeilen: [`${TL(a, e)} · ${TL(b, e)} = ${TF(a * b, e)}`], gWort: `${TL(a, e)} · ${TL(b, e)}` }),
  // Rechtwinkliges Dreieck: rechter Winkel links unten (bei A), Katheten a (unten) und b (links), Hypotenuse c.
  rdreieck: (a, b, c, e = 'cm') => fertig('dreieck', 'rechtwinkliges Dreieck', e, [[0, 0], [a, 0], [0, b]], [a, c, b], (a * b) / 2,
    { p: { g: a, h: b, seiten: [a, c, b] }, gZeilen: [`${TL(a, e)} · ${TL(b, e)} : 2 = ${TF((a * b) / 2, e)}`], gWort: `${TL(a, e)} · ${TL(b, e)} : 2`, recht: true }),
  // Dasselbe Dreieck mit dem rechten Winkel rechts unten (bei B): für stehende Prismen, damit beide Katheten vorn zu sehen sind.
  rdreieckB: (a, b, c, e = 'cm') => fertig('dreieck', 'rechtwinkliges Dreieck', e, [[0, 0], [a, 0], [a, b]], [a, b, c], (a * b) / 2,
    { p: { g: a, h: b, seiten: [a, b, c] }, gZeilen: [`${TL(a, e)} · ${TL(b, e)} : 2 = ${TF((a * b) / 2, e)}`], gWort: `${TL(a, e)} · ${TL(b, e)} : 2`, recht: true }),
  // Dreieck mit der Grundseite g unten, der Höhe h und dem Fußpunkt bei x. l und r sind die linke und die rechte Seite.
  dreieck: (g, h, x, l, r, e = 'cm') => fertig('dreieck', l === r ? 'gleichschenkliges Dreieck' : 'Dreieck', e, [[0, 0], [g, 0], [x, h]], [g, r, l], (g * h) / 2,
    { p: { g, h, seiten: [g, r, l] }, hoehen: [{ von: [x, h], bis: [x, 0], l: h, seite: x > g / 2 ? 'links' : 'rechts' }], gZeilen: [`${TL(g, e)} · ${TL(h, e)} : 2 = ${TF((g * h) / 2, e)}`], gWort: `${TL(g, e)} · ${TL(h, e)} : 2` }),
  // Trapez: a unten, c oben, Höhe h, die linke obere Ecke liegt bei x. b ist die rechte, d die linke Seite. Mit x = 0 ist es rechtwinklig.
  trapez: (a, c, h, x, d, b, e = 'cm') => fertig('trapez', 'Trapez', e, [[0, 0], [a, 0], [x + c, h], [x, h]], [a, b, c, d], ((a + c) * h) / 2,
    { p: { a, c, h, seiten: [a, b, c, d] }, hoehen: x > 0 ? [{ von: [x, h], bis: [x, 0], l: h, seite: 'rechts' }] : [], gZeilen: [`(${TL(a, e)} + ${TL(c, e)}) · ${TL(h, e)} : 2 = ${TF(((a + c) * h) / 2, e)}`], gWort: `(${TL(a, e)} + ${TL(c, e)}) · ${TL(h, e)} : 2` }),
  // Parallelogramm: a unten, Höhe h, um x nach rechts verschoben, schräge Seite b.
  parallelogramm: (a, h, x, b, e = 'cm') => fertig('parallelogramm', 'Parallelogramm', e, [[0, 0], [a, 0], [a + x, h], [x, h]], [a, b, a, b], a * h,
    { p: { g: a, h, b }, zeigen: [0, 3], hoehen: [{ von: [x, h], bis: [x, 0], l: h, seite: 'rechts' }], gZeilen: [`${TL(a, e)} · ${TL(h, e)} = ${TF(a * h, e)}`], gWort: `${TL(a, e)} · ${TL(h, e)}` }),
  // L-Form: unten a breit und c1 hoch, links darauf a2 breit bis zur Höhe c.
  lform: (a, c, a2, c1, e = 'cm') => fertig('vieleck', 'L-Form', e, [[0, 0], [a, 0], [a, c1], [a2, c1], [a2, c], [0, c]], [a, c1, R3(a - a2), R3(c - c1), a2, c], a * c1 + a2 * (c - c1),
    { p: { a, c, a2, c1 }, zeigen: [0, 1, 4, 5], innen: [1], uVor: [`${TL(a, e)} − ${TL(a2, e)} = ${TL(a - a2, e)}`, `${TL(c, e)} − ${TL(c1, e)} = ${TL(c - c1, e)}`], gZeilen: [`${TL(a, e)} · ${TL(c1, e)} = ${TF(a * c1, e)}`, `${TL(c, e)} − ${TL(c1, e)} = ${TL(c - c1, e)}`, `${TL(a2, e)} · ${TL(c - c1, e)} = ${TF(a2 * (c - c1), e)}`, `${TF(a * c1, e)} + ${TF(a2 * (c - c1), e)} = ${TF(a * c1 + a2 * (c - c1), e)}`],
      teile: [[[0, 0], [a, 0], [a, c1], [0, c1]], [[0, c1], [a2, c1], [a2, c], [0, c]]], schnitt: [[[0, c1], [a2, c1]]] }),
  // T-Form: oben ein Balken a breit und d dick, darunter mittig ein Steg s breit und c − d hoch.
  tform: (a, c, s, d, e = 'cm') => { const x = R3((a - s) / 2), c1 = R3(c - d); return fertig('vieleck', 'T-Form', e, [[x, 0], [x + s, 0], [x + s, c1], [a, c1], [a, c], [0, c], [0, c1], [x, c1]], [s, c1, x, d, a, d, x, c1], a * d + s * c1,
    { p: { a, c, s, d }, zeigen: [0, 1, 3, 4], innen: [4], tiefeAn: 5, uVor: [`${TL(a, e)} − ${TL(s, e)} = ${TL(a - s, e)}`, `${TL(a - s, e)} : 2 = ${TL(x, e)}`], gZeilen: [`${TL(a, e)} · ${TL(d, e)} = ${TF(a * d, e)}`, `${TL(s, e)} · ${TL(c1, e)} = ${TF(s * c1, e)}`, `${TF(a * d, e)} + ${TF(s * c1, e)} = ${TF(a * d + s * c1, e)}`],
      teile: [[[0, c1], [a, c1], [a, c], [0, c]], [[x, 0], [x + s, 0], [x + s, c1], [x, c1]]], schnitt: [[[x, c1], [x + s, c1]]] }); },
  // Hausform: Rechteck a breit und b hoch, darauf ein gleichschenkliges Dreieck mit der Höhe hd und den Seiten s.
  haus: (a, b, hd, s, e = 'cm') => fertig('vieleck', 'Fünfeck', e, [[0, 0], [a, 0], [a, b], [a / 2, b + hd], [0, b]], [a, b, s, s, b], a * b + (a * hd) / 2,
    { p: { a, b, hd, s }, zeigen: [0, 1, 3], innen: [1], hoehen: [{ von: [a / 2, b + hd], bis: [a / 2, b], l: hd, seite: 'rechts' }], gZeilen: [`${TL(a, e)} · ${TL(b, e)} = ${TF(a * b, e)}`, `${TL(a, e)} · ${TL(hd, e)} : 2 = ${TF((a * hd) / 2, e)}`, `${TF(a * b, e)} + ${TF((a * hd) / 2, e)} = ${TF(a * b + (a * hd) / 2, e)}`],
      teile: [[[0, 0], [a, 0], [a, b], [0, b]], [[0, b], [a, b], [a / 2, b + hd]]], schnitt: [[[0, b], [a, b]]] }),
  // U-Form: a breit, c hoch, Wände w dick, Boden t dick. Die Aussparung ist oben offen.
  uform: (a, c, w, t, e = 'cm') => fertig('vieleck', 'U-Form', e, [[0, 0], [a, 0], [a, c], [a - w, c], [a - w, t], [w, t], [w, c], [0, c]], [a, c, w, R3(c - t), R3(a - 2 * w), R3(c - t), w, c], a * c - (a - 2 * w) * (c - t),
    { p: { a, c, w, t }, zeigen: [0, 1, 2, 5], uVor: [`${TL(a, e)} − 2 · ${TL(w, e)} = ${TL(a - 2 * w, e)}`], gZeilen: [`${TL(a, e)} · ${TL(c, e)} = ${TF(a * c, e)}`, `${TL(a, e)} − 2 · ${TL(w, e)} = ${TL(a - 2 * w, e)}`, `${TL(a - 2 * w, e)} · ${TL(c - t, e)} = ${TF((a - 2 * w) * (c - t), e)}`, `${TF(a * c, e)} − ${TF((a - 2 * w) * (c - t), e)} = ${TF(a * c - (a - 2 * w) * (c - t), e)}`] }),
};
// Pythagoreische Tripel (Katheten, Hypotenuse): Nur mit ihnen sind schräge Seiten glatte Zahlen.
export const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
export const TRIPEL_KLEIN = [[3, 4, 5], [6, 8, 10]];
export const TRIPEL_HALB = [[1.5, 2, 2.5], [4.5, 6, 7.5], [2.5, 6, 6.5], [7.5, 4, 8.5]];
// Gleichschenklige Dreiecke [g, h, s] aus zwei gleichen rechtwinkligen Dreiecken.
export const SCHENKEL = [[6, 4, 5], [8, 3, 5], [12, 8, 10], [16, 6, 10], [10, 12, 13], [24, 5, 13]];
export const dreieckGl = (i, e = 'cm') => { const [g, h, s] = SCHENKEL[i]; return FORM.dreieck(g, h, g / 2, s, s, e); };
// Gleichschenkliges Trapez: c oben, x Überstand je Seite, h, d aus einem Tripel.
export const trapezGl = (c, [x, h, d], e = 'cm') => FORM.trapez(c + 2 * x, c, h, x, d, d, e);
export const trapezRecht = (c, [x, h, d], e = 'cm') => FORM.trapez(c + x, c, h, 0, h, d, e);

// ---------- Das Prisma ----------
// Werte in Millimetern: Grundfläche G, Umfang u, Mantel M, Oberfläche O, Volumen V. hK als Zahl in der Einheit der Grundfläche.
export function PR(F, hK) {
  const h = Math.round(hK * LF[F.e]), M = F.um * h;
  return { F, hK, e: F.e, h, G: F.Gm, u: F.um, M, O: 2 * F.Gm + M, V: F.Gm * h, seitenflaechen: F.sm.map((s) => s * h) };
}
const tl = (mmWert, e) => T(mmWert, e);
// Nachweiszeilen: Umfang, Mantel, Oberfläche, Volumen (jeweils mit den Zwischenschritten davor).
export const uZeile = (P) => (P.F.art === 'rechteck' ? `2 · (${tl(P.F.sm[0], P.e)} + ${tl(P.F.sm[1], P.e)}) = ${tl(P.u, P.e)}` : `${P.F.sm.map((s) => tl(s, P.e)).join(' + ')} = ${tl(P.u, P.e)}`);
export const mZeilen = (P) => [...(P.F.uVor ?? []), uZeile(P), `${tl(P.u, P.e)} · ${tl(P.h, P.e)} = ${T(P.M, q2(P.e))}`];
export const oZeilen = (P) => [...P.F.gZeilen, ...mZeilen(P), `2 · ${T(P.G, q2(P.e))} + ${T(P.M, q2(P.e))} = ${T(P.O, q2(P.e))}`];
export const vZeilen = (P) => [...P.F.gZeilen, `${T(P.G, q2(P.e))} · ${tl(P.h, P.e)} = ${T(P.V, q3(P.e))}`];
// Nachweis „Prisma“: Der Prüfer rechnet aus den Maßen der Grundfläche und der Körperhöhe selbst nach.
// was: 'G', 'u', 'M', 'O', 'V'. Die Maße stehen als Größentexte da.
export function PN(P, was, extra = {}) {
  const F = P.F, e = P.e, t = (x) => TL(x, e), p = F.p;
  const grund = F.art === 'rechteck' ? { form: 'rechteck', a: t(p.a), b: t(p.b) } : F.art === 'dreieck' ? { form: 'dreieck', g: t(p.g), h: t(p.h), seiten: p.seiten.map(t) }
    : F.art === 'trapez' ? { form: 'trapez', a: t(p.a), c: t(p.c), h: t(p.h), seiten: p.seiten.map(t) } : F.art === 'parallelogramm' ? { form: 'parallelogramm', g: t(p.g), h: t(p.h), b: t(p.b) }
      : { form: 'vieleck', ecken: F.ecken, einheit: e };
  const wert = { G: T(P.G, q2(e)), u: tl(P.u, e), M: T(P.M, q2(e)), O: T(P.O, q2(e)), V: T(P.V, q3(e)) }[was];
  return { art: 'prisma', grund, h: tl(P.h, e), was, wert, ...extra };
}
// Typische Fehler (Werte in mm² oder mm³).
export const oFehler = (P) => [[P.G + P.M, GV], [P.M, GV], [2 * P.G + P.seitenflaechen[0], MT], ...(P.F.art === 'dreieck' ? [[4 * P.G + P.M, DH]] : []), [P.V / LF[P.e], VO]];
export const vFehler = (P) => [...(P.F.art === 'dreieck' || P.F.art === 'trapez' ? [[2 * P.V, DH]] : []), ...(P.F.hoehen.length || P.F.recht ? [[P.G * Math.round(P.F.p.h * LF[P.e]), HV]] : []), [P.O * LF[P.e], VO], [P.G * LF[P.e], SV]];
export const mFehler = (P) => [[P.seitenflaechen[0], MT], [P.O, GV], [P.G, UF], ...(P.F.n === 3 ? [[P.seitenflaechen[0] * 2, MT]] : [])];

// ---------- Bild: Prisma im Schrägbild ----------
// masse: 'alle' (Seiten der Grundfläche nach F.zeigen, Höhen, Körperhöhe), 'ohne' oder eine Liste von Seiten. Die Körperhöhe steht an der Kante bei B.
export function K(P, { masse = 'alle', liegend = true, karo = false, namen = false, hoehe = true, tiefe = true, seiten = null, ohne = [], innen = [], extra = {} } = {}) {
  const F = P.F, e = P.e, n = F.n, liste = [];
  if (masse !== 'ohne') {
    // Stehend: Die Seite vorn wird unten beschriftet, alle anderen oben (dort sind alle Kanten zu sehen).
    for (const i of seiten ?? F.zeigen) if (!ohne.includes(i)) { const p = F.ecken[i], r = F.ecken[(i + 1) % n], o = !liegend && r[0] - p[0] <= 0 ? n : 0;
      liste.push({ von: BUCHSTABEN[i + o], bis: BUCHSTABEN[((i + 1) % n) + o], t: tl(F.sm[i], e), ...(innen.includes(i) || (liegend && (F.innen ?? []).includes(i)) ? { innen: true } : {}) }); }
    if (tiefe) { const i = liegend ? F.tiefeAn ?? 1 : 1; liste.push({ von: BUCHSTABEN[i], bis: BUCHSTABEN[i + n], t: tl(P.h, e) }); }
  }
  const bild = ohneUndefined({ art: 'koerper', form: 'prisma', grund: F.ecken, h: P.hK, einheit: e, ...(liegend ? {} : { liegend: false }), ...(karo ? { karo: true } : {}), ...(namen ? { namen } : {}),
    ...(masse !== 'ohne' && hoehe && F.hoehen.length && liegend ? { hoehen: F.hoehen.map((x) => ({ von: x.von, bis: x.bis, t: TL(x.l, e), seite: x.seite })) } : {}), ...(liste.length ? { masse: liste } : {}), ...extra });
  // Zusammengesetzte Grundfläche mit Maßen (L-Form, T-Form, Haus mit Höhe im Dach): ohne verdeckte Kanten, sonst liegen Maße auf gestrichelten Linien.
  const eingebuchtet = F.ecken.some((p, i) => { const q = F.ecken[(i + 1) % n], r = F.ecken[(i + 2) % n]; return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) < -1e-9; });
  if (bild.masse && !bild.verdeckt && (eingebuchtet || (n >= 5 && (bild.hoehen ?? []).length > 0))) bild.verdeckt = 'ohne';
  return bild;
}
export const ecke = (i) => BUCHSTABEN[i];
// Namen der Flächen als Eckenlisten: vordere und hintere Grundfläche, Seitenfläche i.
export const flaecheNamen = (F, welche) => (welche === 'vorn' ? F.ecken.map((_, i) => ecke(i)) : welche === 'hinten' ? F.ecken.map((_, i) => ecke(i + F.n)) : [ecke(welche), ecke((welche + 1) % F.n), ecke(((welche + 1) % F.n) + F.n), ecke(welche + F.n)]);

// ---------- Netze ----------
const r2 = (x) => Math.round(x * 100) / 100;
// Die Grundfläche an die Strecke von p nach q gelegt (Seite i der Grundfläche), auf der linken Seite von p → q. spiegeln: falsch herum.
function grundAn(F, i, p, q, spiegeln = false) {
  const n = F.n, a = F.ecken[i], b = F.ecken[(i + 1) % n], s = F.seiten[i], ex = [(b[0] - a[0]) / s, (b[1] - a[1]) / s], nx = [-ex[1], ex[0]];
  const dx = [(q[0] - p[0]) / s, (q[1] - p[1]) / s], dn = [-dx[1], dx[0]];
  return F.ecken.map((v) => { let t = (v[0] - a[0]) * ex[0] + (v[1] - a[1]) * ex[1]; const d = (v[0] - a[0]) * nx[0] + (v[1] - a[1]) * nx[1]; if (spiegeln) t = s - t; return [r2(p[0] + t * dx[0] + d * dn[0]), r2(p[1] + t * dx[1] + d * dn[1])]; });
}
// Bandnetz: die Seitenflächen als Streifen nebeneinander, eine Grundfläche unten an der Seitenfläche `unten`, eine oben an `oben`.
// fehler: 'gleicheSeite' (beide Grundflächen unten), 'gespiegelt' (die obere falsch herum), 'schmal' (eine Seitenfläche zu schmal), 'fehlt' (eine Seitenfläche fehlt).
export function bandnetz(P, { unten = 0, oben = unten, fehler = null, masse = false, werte = false, ohneFlaeche = null } = {}) {
  const F = P.F, h = P.hK, n = F.n, x0 = [0]; F.seiten.forEach((s) => x0.push(R3(x0.at(-1) + s)));
  const fl = [];
  for (let i = 0; i < n - (fehler === 'fehlt' ? 1 : 0); i++) { const w = fehler === 'schmal' && i === (unten + 1) % n ? F.seiten[i] - 1 : F.seiten[i]; fl.push({ ecken: [[x0[i], 0], [R3(x0[i] + w), 0], [R3(x0[i] + w), h], [x0[i], h]], art: 'seite', i, ...(werte ? { n: String(R3(F.seiten[i] * h)).replace('.', ',') } : {}) }); }
  fl.push({ ecken: grundAn(F, unten, [x0[unten + 1], 0], [x0[unten], 0], true), farbe: 'grund', art: 'grund', an: unten, ...(werte ? { n: String(F.G).replace('.', ',') } : {}) });
  const o2 = fehler === 'gleicheSeite' ? (oben === unten ? (unten + 1) % n : oben) : oben;
  fl.push(fehler === 'gleicheSeite' ? { ecken: grundAn(F, o2, [x0[o2 + 1], 0], [x0[o2], 0], true), farbe: 'grund', art: 'grund', an: o2 }
    : { ecken: grundAn(F, o2, [x0[o2], h], [x0[o2 + 1], h], fehler === 'gespiegelt'), farbe: 'grund', art: 'grund', an: o2, ...(werte ? { n: String(F.G).replace('.', ',') } : {}) });
  const flaechen = fl.filter((_, i) => i !== ohneFlaeche).map(({ ecken, farbe, n: name }) => ({ ecken, ...(farbe ? { farbe } : {}), ...(name != null ? { n: name } : {}) }));
  const m = [];
  if (masse) {
    F.seiten.forEach((s, i) => { if (masse === 'alle' || i < 2 || F.art !== 'rechteck') m.push({ von: [x0[i], h], bis: [x0[i + 1], h], t: TL(s, P.e), ...(i === o2 ? { seite: 'innen' } : {}) }); });
    m.push({ von: [x0[n], 0], bis: [x0[n], h], t: TL(h, P.e) });
  }
  return { art: 'netz', flaechen, einheit: P.e, ...(m.length ? { masse: m } : {}), roh: fl };
}
// Sternnetz: eine Grundfläche in der Mitte, an jeder ihrer Seiten eine Seitenfläche, die zweite Grundfläche außen an der Seitenfläche `deckel`.
// fehler: 'gespiegelt' (zweite Grundfläche falsch herum), 'ohneDeckel', 'fehlt' (eine Seitenfläche fehlt), 'kurz' (eine Seitenfläche zu kurz).
export function sternnetz(P, { deckel = 0, fehler = null, masse = false } = {}) {
  const F = P.F, h = P.hK, n = F.n, fl = [{ ecken: F.ecken.map(([x, y]) => [r2(x), r2(y)]), farbe: 'grund', art: 'grund' }];
  let aussen = null;
  for (let i = 0; i < n; i++) {
    if (fehler === 'fehlt' && i === (deckel + 1) % n) continue;
    const a = F.ecken[i], b = F.ecken[(i + 1) % n], s = F.seiten[i], nx = [(b[1] - a[1]) / s, -(b[0] - a[0]) / s], hh = fehler === 'kurz' && i === (deckel + 1) % n ? h - 1 : h;
    const a2 = [a[0] + hh * nx[0], a[1] + hh * nx[1]], b2 = [b[0] + hh * nx[0], b[1] + hh * nx[1]];
    fl.push({ ecken: [a, b, b2, a2].map(([x, y]) => [r2(x), r2(y)]), art: 'seite', i });
    if (i === deckel) aussen = [a2, b2];
  }
  if (fehler !== 'ohneDeckel') fl.push({ ecken: grundAn(F, deckel, aussen[1], aussen[0], fehler !== 'gespiegelt').map(([x, y]) => [r2(x), r2(y)]), farbe: 'grund', art: 'grund', an: deckel });
  // In den Rahmen schieben: kleinste Koordinate 0.
  const xmin = Math.min(...fl.flatMap((f) => f.ecken.map((p) => p[0]))), ymin = Math.min(...fl.flatMap((f) => f.ecken.map((p) => p[1])));
  const dx = -Math.floor(xmin), dy = -Math.floor(ymin);
  for (const f of fl) f.ecken = f.ecken.map(([x, y]) => [r2(x + dx), r2(y + dy)]);
  const m = [];
  // Die Seitenlängen stehen außen an den Seitenflächen (dort ist Platz), an der Seitenfläche mit der zweiten Grundfläche innen.
  if (masse) { F.zeigen.forEach((i) => { const f = fl.find((x) => x.art === 'seite' && x.i === i); if (f) m.push({ von: f.ecken[3], bis: f.ecken[2], t: TL(F.seiten[i], P.e), ...(i === deckel && fehler !== 'ohneDeckel' ? { seite: 'innen' } : {}) }); });
    const s1 = fl.find((f) => f.art === 'seite' && f.i === (deckel + 1) % n) ?? fl.find((f) => f.art === 'seite'); m.push({ von: s1.ecken[1], bis: s1.ecken[2], t: TL(h, P.e) }); }
  return { art: 'netz', flaechen: fl.map(({ ecken, farbe }) => ({ ecken, ...(farbe ? { farbe } : {}) })), einheit: P.e, ...(m.length ? { masse: m } : {}), roh: fl };
}
export const ohneRoh = (b) => { const { roh, ...rest } = b; return rest; };
// Ausdehnung eines Netzes in Kästchen.
export const netzGroesse = (b) => { const xs = b.flaechen.flatMap((f) => f.ecken.map((p) => p[0])), ys = b.flaechen.flatMap((f) => f.ecken.map((p) => p[1])); return [R3(Math.max(...xs) - Math.min(...xs)), R3(Math.max(...ys) - Math.min(...ys))]; };

// ---------- Netz im Gitter: Eine Fläche fehlt und wird durch Antippen ihrer Ecken ergänzt ----------
// Alle Ecken müssen auf Gitterpunkten liegen. Die Kante, an die die Fläche gehört, ist rot.
export function netzErgaenzen(text, P, netz, fehlt, hilfen, { fehler = [], rand = 1 } = {}) {
  const roh = netz.roh, ganz = (p) => Number.isInteger(p[0]) && Number.isInteger(p[1]);
  if (!roh.every((f) => f.ecken.every(ganz))) return null;
  const xs = roh.flatMap((f) => f.ecken.map((p) => p[0])), ys = roh.flatMap((f) => f.ecken.map((p) => p[1])), dx = rand - Math.min(...xs), dy = rand - Math.min(...ys);
  const v = ([x, y]) => [x + dx, y + dy], b = Math.max(...xs) + dx + rand, h = Math.max(...ys) + dy + rand;
  if (b > 18 || h > 14) return null;
  const ziel = roh[fehlt].ecken.map(v), rest = roh.filter((_, i) => i !== fehlt);
  // Gemeinsame Kante der fehlenden Fläche mit dem Rest.
  const gl = (p, q) => p[0] === q[0] && p[1] === q[1];
  let kante = null;
  for (const f of rest) { const e = f.ecken.map(v); e.forEach((p, i) => { const q = e[(i + 1) % e.length]; ziel.forEach((r, j) => { const s = ziel[(j + 1) % ziel.length]; if ((gl(p, s) && gl(q, r)) || (gl(p, r) && gl(q, s))) kante = [p, q]; }); }); }
  if (!kante) return null;
  const gitter = GT(b, h, { figuren: rest.map((f) => FG(null, f.ecken.map(v), f.farbe === 'grund' ? 'grund' : 'netz')), linien: [LN(null, kante[0], kante[1], 'strecke', 'marke')] });
  const fl = fehler.map(([ecken, fv]) => [ecken.map(v), fv]).filter(([e]) => e.every(([x, y]) => x >= 0 && y >= 0 && x <= b && y <= h));
  return gitterPunkte(text, gitter, ziel, fl, hilfen, { verbinden: true, nachweis: [{ art: 'netzteil', grund: P.F.ecken, h: P.hK }] });
}

// ---------- Schrägbild im Gitter ----------
// 1 Einheit nach rechts oder oben sind 2 Kästchen, 1 Einheit nach hinten ist eine Kästchendiagonale. Die Grundfläche steht vorn.
export const gp = (F, hK, o, i) => { const n = F.n, [u, v] = F.ecken[i % n], t = i >= n ? hK : 0; return [o[0] + 2 * u + t, o[1] + 2 * v + t]; };
// Kanten als Paare von Eckennummern (0 … n − 1 vorn, n … 2n − 1 hinten).
export const alleKanten = (F) => { const n = F.n, k = []; for (let i = 0; i < n; i++) { k.push([i, (i + 1) % n], [i + n, ((i + 1) % n) + n], [i, i + n]); } return k; };
// Verdeckt ist eine Kante, wenn beide Flächen an ihr vom Betrachter wegzeigen (nur für Grundflächen ohne Einbuchtung).
export function verdeckteKanten(F) {
  const n = F.n, sicht = F.ecken.map((p, i) => { const q = F.ecken[(i + 1) % n]; return (q[1] - p[1]) - (q[0] - p[0]) > 1e-9; }); // Normale (dv, −du): sichtbar, wenn dv − du > 0
  const liste = [];
  for (let i = 0; i < n; i++) { if (!sicht[i]) liste.push(`${Math.min(i + n, ((i + 1) % n) + n)}-${Math.max(i + n, ((i + 1) % n) + n)}`); if (!sicht[i] && !sicht[(i + n - 1) % n]) liste.push(`${i}-${i + n}`); }
  return liste;
}
export const kName = ([i, j]) => `${ecke(i)}${ecke(j)}`;
export function schraegGitter8(F, hK, { ohne = [], nur = null, namen = false, rand = 1, extraB = 0, extraH = 0 } = {}) {
  const o = [rand, rand], vd = new Set(verdeckteKanten(F)), key = ([i, j]) => `${Math.min(i, j)}-${Math.max(i, j)}`, weg = new Set(ohne.map(key));
  const kanten = (nur ?? alleKanten(F)).filter((k) => !weg.has(key(k)));
  const linien = kanten.map((k) => LN(null, gp(F, hK, o, k[0]), gp(F, hK, o, k[1]), 'strecke', vd.has(key(k)) ? 'verdeckt' : 'kante'));
  const alle = Array.from({ length: 2 * F.n }, (_, i) => gp(F, hK, o, i));
  const bw = Math.max(...alle.map((p) => p[0])) + rand + extraB, bh = Math.max(...alle.map((p) => p[1])) + rand + extraH;
  const mitte = [alle.reduce((s, p) => s + p[0], 0) / alle.length, alle.reduce((s, p) => s + p[1], 0) / alle.length];
  const punkte = namen ? (Array.isArray(namen) ? namen : alle.map((_, i) => i)).map((i) => { const [x, y] = alle[i]; return PT(ecke(i), x, y, `${x >= mitte[0] ? 'r' : 'l'}${y >= mitte[1] ? 'o' : 'u'}`); }) : [];
  return { o, gitter: GT(bw, bh, { linien, ...(punkte.length ? { punkte } : {}) }) };
}
export const SG = (F, hK, o, extra = {}) => ({ art: 'schraeg8', grund: F.ecken, h: hK, o, ...extra });
const plus = (p, d) => [p[0] + d[0], p[1] + d[1]];
// Eine Kante fehlt und wird gezeichnet. fehler: [[Verschiebung des zweiten Endpunkts, Fehlvorstellung]].
export function kanteZeichnen8(text, F, hK, k, hilfen, { namen = false, fehler = [] } = {}) {
  const { o, gitter } = schraegGitter8(F, hK, { ohne: [k], namen, extraB: 1, extraH: 1 });
  const a = gp(F, hK, o, k[0]), b = gp(F, hK, o, k[1]), bed = { art: 'strecke', a, b };
  const fl = fehler.map(([d, fv]) => [{ art: 'strecke', a, b: plus(a, d) }, fv]).filter(([x]) => !(x.b[0] === b[0] && x.b[1] === b[1]) && x.b[0] >= 0 && x.b[1] >= 0 && x.b[0] <= gitter.b && x.b[1] <= gitter.h);
  return gitterLinie(text, gitter, 'strecke', bed, [a, b], fl, hilfen, { nachweis: [SG(F, hK, o, { kante: k })] });
}
// Ecken fehlen und werden angetippt. kanten: die gezeigten Kanten. fehler: [[(o) => Punkte, Fehlvorstellung]].
export function eckenTippen8(text, F, hK, ecken, kanten, hilfen, { namen = false, fehler = [] } = {}) {
  const { o, gitter } = schraegGitter8(F, hK, { nur: kanten, namen, extraB: hK + 1, extraH: hK + 1 });
  const l = ecken.map((i) => gp(F, hK, o, i));
  const fl = fehler.map(([f, fv]) => [f(o), fv]).filter(([p]) => p.every(([x, y]) => x >= 0 && y >= 0 && x <= gitter.b && y <= gitter.h));
  return gitterPunkte(text, gitter, l, fl, hilfen, { nachweis: [SG(F, hK, o, { ecken, kanten })] });
}
// Breite und Höhe des Schrägbilds im Heft in Kästchen.
export const heftBreite = (F, hK) => { const us = F.ecken.map((p) => p[0]); return R3(2 * (Math.max(...us) - Math.min(...us)) + hK); };
export const heftHoehe = (F, hK) => { const vs = F.ecken.map((p) => p[1]); return R3(2 * (Math.max(...vs) - Math.min(...vs)) + hK); };

// ---------- Kleinkram ----------
export const HEFT = 'Im Heft: Schreibe deinen Rechenweg auf.';
export const KPRISMA = (was) => ({ art: 'prismazahl', ...was });
// Anzahl am Prisma mit n-eckiger Grundfläche.
export const ANZ = { ecken: (n) => 2 * n, kanten: (n) => 3 * n, flaechen: (n) => n + 2, seitenflaechen: (n) => n };
export const N2 = (x) => String(x).replace('.', ',');

// ---------- Zufällige Grundflächen ----------
export const fRd = (gross = false, e = 'cm') => { const [a, b, c] = wahl(gross ? TRIPEL : TRIPEL_KLEIN); return zz(0, 1) ? FORM.rdreieck(a, b, c, e) : FORM.rdreieck(b, a, c, e); };
export const fRe = (von, bis, e = 'cm') => { const a = zz(von, bis), b = suche(() => zz(von, bis), (x) => x !== a); return FORM.rechteck(Math.max(a, b), Math.min(a, b), e); };
export const fGl = (e = 'cm', max = 2) => dreieckGl(zz(0, max), e);
export const fTr = (e = 'cm') => (zz(0, 1) ? trapezGl(zz(2, 5), [3, 4, 5], e) : trapezRecht(zz(2, 6), [3, 4, 5], e));
export const fPa = (e = 'cm') => FORM.parallelogramm(zz(4, 8), 4, 3, 5, e);
export const fL = (e = 'cm') => { const a = zz(4, 7), c = zz(3, 5); return FORM.lform(a, c, zz(1, a - 2), zz(1, c - 2), e); };
export const fT = (e = 'cm') => { const s = zz(1, 2), x = zz(1, 2), c = zz(3, 5); return FORM.tform(s + 2 * x, c, s, zz(1, c - 2), e); };
export const fHaus = (e = 'cm') => { const [a, hd, s] = wahl([[6, 4, 5], [8, 3, 5]]); return FORM.haus(a, zz(2, 5), hd, s, e); };
// Körperbild ohne Maße (für Karten und zum Zählen).
export const KO = (F, hK, o = {}) => K(PR(F, hK), { masse: 'ohne', ...o });
