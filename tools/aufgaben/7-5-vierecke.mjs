// Gemeinsame Bausteine der Erzeuger zu Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063).
// Grilling mit Nils (2026-11-30): Ecken A bis D gegen den Uhrzeigersinn, a = AB, b = BC, c = CD, d = DA, Winkel α bis δ an A bis D.
// Diagonalen heißen ab M e = AC und f = BD, auf F und G „Diagonale AC“. Das Wort ist „Drachenviereck“ (in Klasse 5: Drachen).
// Ein Trapez hat mindestens ein Paar paralleler Seiten. Drachenvierecke sind nicht eingedrückt.
// Figuren außerhalb des Karogitters sind maßstabsgetreu (Bild „figur“ aus Kapitel 2), gleich lange Seiten tragen Striche, parallele Seiten Pfeilspitzen.
import { B as BILD } from '../werkzeug.mjs';
import { figur, drehe, plus, dir, viereckAus, zz, wahl, mische, suche, opt, auswahl, zahl, luecken, lk, Z, H, drehFuer, WERT, kind } from './7-2-figur.mjs';
import { bild as gitterViereck, reihe as gitterReihe, form as gitterForm, groesse, ecknamen } from './5-5-7-vierecke.mjs';
import { schiebe, drin } from './5-5-geo.mjs';
import { GT, LN, gitterPunkte } from './7-2-figur.mjs';

export * from './7-2-figur.mjs';
export { gitterViereck, gitterReihe, gitterForm, groesse, ecknamen, schiebe };
export const GITTER = (g) => BILD.gitter(g);

const rad = (g) => (g * Math.PI) / 180;
export const ECKEN = ['A', 'B', 'C', 'D'];
export const WN = { A: 'α', B: 'β', C: 'γ', D: 'δ' };
export const SEITEN = { a: ['A', 'B'], b: ['B', 'C'], c: ['C', 'D'], d: ['D', 'A'], e: ['A', 'C'], f: ['B', 'D'] };
export const NAMEN = ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez'];
export const EIN = { Quadrat: 'ein Quadrat', Rechteck: 'ein Rechteck', Raute: 'eine Raute', Parallelogramm: 'ein Parallelogramm', Drachenviereck: 'ein Drachenviereck', Trapez: 'ein Trapez', Viereck: 'ein Viereck', 'gleichschenkliges Trapez': 'ein gleichschenkliges Trapez' };
export const JEDES = { Quadrat: 'Jedes Quadrat', Rechteck: 'Jedes Rechteck', Raute: 'Jede Raute', Parallelogramm: 'Jedes Parallelogramm', Drachenviereck: 'Jedes Drachenviereck', Trapez: 'Jedes Trapez', Viereck: 'Jedes Viereck' };
export const IM = { Quadrat: 'Im Quadrat', Rechteck: 'Im Rechteck', Raute: 'In der Raute', Parallelogramm: 'Im Parallelogramm', Drachenviereck: 'Im Drachenviereck', Trapez: 'Im Trapez', 'gleichschenkliges Trapez': 'Im gleichschenkligen Trapez' };
// Haus der Vierecke: Was ist ein besonderes Viereck außerdem?
export const AUCH = { Quadrat: ['Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'], Rechteck: ['Parallelogramm', 'Trapez', 'Viereck'], Raute: ['Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'],
  Parallelogramm: ['Trapez', 'Viereck'], Drachenviereck: ['Viereck'], Trapez: ['Viereck'], Viereck: [] };
export const istAuch = (x, y) => x === y || AUCH[x].includes(y);
// Version 0.80: „Sonderfall übersehen“ nur, wenn der gewählte Name im Haus der Vierecke mit dem richtigen verwandt ist.
export const fvVerwandt = (n, typ) => (AUCH[n] && AUCH[typ] && (istAuch(n, typ) || istAuch(typ, n)) ? 'sonderfall-uebersehen' : 'viereck-eigenschaft');
// Name aus Klasse 5 („Drachen“) in der Sprache von Klasse 7.
export const FUER = { Quadrat: 'jedes Quadrat', Rechteck: 'jedes Rechteck', Raute: 'jede Raute', Parallelogramm: 'jedes Parallelogramm', Drachenviereck: 'jedes Drachenviereck', Trapez: 'jedes Trapez', 'gleichschenkliges Trapez': 'jedes gleichschenklige Trapez' };
export const K7 = (n) => (n === 'Drachen' ? 'Drachenviereck' : n);
export const komma = (x) => String(x).replace('.', ',');

// ---------- Vierecke aus Maßen (Zentimeter), AB waagerecht, dann gedreht ----------
const gedreht = (P, dreh) => Object.fromEntries(Object.entries(P).map(([k, p]) => [k, drehe(p, dreh)]));
export const parallelogramm = (a, b, alpha, dreh = 0) => gedreht({ A: [0, 0], B: [a, 0], C: [a + b * Math.cos(rad(alpha)), b * Math.sin(rad(alpha))], D: [b * Math.cos(rad(alpha)), b * Math.sin(rad(alpha))] }, dreh);
export const rechteck = (a, b, dreh = 0) => parallelogramm(a, b, 90, dreh);
export const quadrat = (a, dreh = 0) => parallelogramm(a, a, 90, dreh);
export const raute = (a, alpha, dreh = 0) => parallelogramm(a, a, alpha, dreh);
// Trapez mit AB ∥ CD: Grundseite a, Höhe h, Winkel α bei A und β bei B.
export const trapez = (a, h, alpha, beta, dreh = 0) => gedreht({ A: [0, 0], B: [a, 0], C: [a - h / Math.tan(rad(beta)), h], D: [h / Math.tan(rad(alpha)), h] }, dreh);
// Drachenviereck mit der Symmetrieachse AC: α bei A, γ bei C, Diagonale f = BD.
export const drachen = (alpha, gamma, f, dreh = 0) => { const p = f / 2 / Math.tan(rad(alpha / 2)), e = p + f / 2 / Math.tan(rad(gamma / 2)); return gedreht({ A: [0, 0], B: [f / 2, p], C: [0, e], D: [-f / 2, p] }, dreh); };
// Drachenviereck aus den Seiten a = AB = AD und b = BC = CD und dem Winkel α.
export const drachenSeiten = (a, b, alpha, dreh = 0) => { const x = a * Math.sin(rad(alpha / 2)), p = a * Math.cos(rad(alpha / 2)), q = Math.sqrt(b * b - x * x); return gedreht({ A: [0, 0], B: [x, p], C: [0, p + q], D: [-x, p] }, dreh); };
// Viereck aus den Diagonalen e = AC und f = BD, die sich unter dem Winkel ε schneiden. x ist die Strecke AM, y die Strecke BM (sonst die Hälfte).
export const ausDiagonalen = (e, f, eps = 90, dreh = 0, x = e / 2, y = f / 2) => { const u = [Math.cos(rad(eps)), Math.sin(rad(eps))]; return gedreht({ A: [-x, 0], B: [-y * u[0], -y * u[1]], C: [e - x, 0], D: [(f - y) * u[0], (f - y) * u[1]] }, dreh); };
export const laenge = (V, s) => { const [p, q] = SEITEN[s]; return Math.hypot(V[p][0] - V[q][0], V[p][1] - V[q][1]); };
export const schnitt = (V) => { // Schnittpunkt der Diagonalen
  const { A, B, C, D } = V, u = [C[0] - A[0], C[1] - A[1]], v = [D[0] - B[0], D[1] - B[1]], t = ((B[0] - A[0]) * v[1] - (B[1] - A[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]);
  return plus(A, u, t);
};
// Innenwinkel bei der Ecke p (auch über 180° bei einem eingedrückten Viereck).
export function innen(V, p) {
  const i = ECKEN.indexOf(p), s = V[p], q = V[ECKEN[(i + 1) % 4]], r = V[ECKEN[(i + 3) % 4]];
  const w = ((Math.atan2(r[1] - s[1], r[0] - s[0]) - Math.atan2(q[1] - s[1], q[0] - s[0])) * 180) / Math.PI;
  return ((w % 360) + 360) % 360;
}
// Ein Viereck mit vier vorgegebenen Innenwinkeln (Summe 360°), ausgewogen in der Form.
export function ausWinkeln([a, b, c, d], dreh = 0) {
  let beste = null;
  for (let t = -40; t <= 40; t += 2) {
    const a1 = a / 2 + t, c1 = 180 - b - a1, a2 = a - a1, c2 = c - c1;
    if ([a1, c1, a2, c2].some((x) => x < 12) || a1 + c1 > 165 || a2 + c2 > 165) continue;
    const V = viereckAus(a1, c1, a2, c2, 0), l = ['a', 'b', 'c', 'd'].map((s) => laenge(V, s)), g = Math.max(...l) / Math.min(...l);
    if (!beste || g < beste.g) beste = { g, w: [a1, c1, a2, c2] };
  }
  if (!beste || beste.g > 3.2) return null;
  // Die Diagonale AC liegt nach viereckAus waagerecht; gedreht wird so, dass AB waagerecht liegt.
  return viereckAus(...beste.w, beste.w[0] + dreh);
}
// Eingedrücktes Viereck: α, β und δ sind spitz, der Winkel bei C ist größer als 180°.
export function eingedrueckt(alpha, beta, delta, dreh = 0) {
  const A = [0, 0], Bp = [6, 0], D = plus(A, dir(alpha), 5.2);
  for (const vz of [1, -1]) {
    const u = dir(180 - beta), v = dir(alpha + 180 + vz * delta), det = u[0] * -v[1] + v[0] * u[1];
    if (Math.abs(det) < 1e-6) continue;
    const t = ((D[0] - Bp[0]) * -v[1] + v[0] * (D[1] - Bp[1])) / det, C = plus(Bp, u, t), V = { A, B: Bp, C, D };
    if (t > 0.8 && Math.abs(innen(V, 'A') - alpha) < 0.5 && Math.abs(innen(V, 'B') - beta) < 0.5 && Math.abs(innen(V, 'D') - delta) < 0.5 && innen(V, 'C') > 190) return gedreht(V, dreh);
  }
  return null;
}

// ---------- Bild eines Vierecks ----------
// w: { A: WERT(…) | GESUCHT(…) | NAME(…) }, gleich: { a: 1 }, par: { a: 1, c: 1 }, masse: { a: '5 cm', e: '6 cm' }, diag: ['e', 'f'] oder { e: { n: 'e' } }, M: Schnittpunkt der Diagonalen.
export function vBild(V, { w = {}, gleich = {}, par = {}, masse = {}, diag = null, M = null, extra = {}, titel = null, pos = null } = {}) {
  const linien = ['a', 'b', 'c', 'd'].map((s) => [...SEITEN[s], { ...(gleich[s] ? { gleich: gleich[s] } : {}), ...(par[s] ? { par: par[s] } : {}) }]);
  const diagonalen = Array.isArray(diag) ? Object.fromEntries(diag.map((x) => [x, {}])) : diag ?? {};
  // Steht das Maß schon mit Namen an der Diagonale („e = 8 cm“), entfällt der einzelne Name.
  for (const [s, o] of Object.entries(diagonalen)) linien.push([...SEITEN[s], { stil: 'hilfs', ...o, ...(masse[s] ? { n: undefined } : {}) }]);
  const nach = { A: ['B', 'D'], B: ['C', 'A'], C: ['D', 'B'], D: ['A', 'C'] };
  const winkel = Object.entries(w).map(([p, o]) => [p, nach[p][0], nach[p][1], { ...(innen(V, p) > 180 ? { ueber: true } : {}), ...o }]);
  const punkte = { ...V, ...(M ? { [M === true ? 'M' : M]: schnitt(V) } : {}), ...(extra.punkte ?? {}) };
  return figur({ punkte, linien: [...linien, ...(extra.linien ?? [])], winkel: [...winkel, ...(extra.winkel ?? [])],
    masse: [...Object.entries(masse).map(([s, t]) => (typeof t === 'object' ? [...SEITEN[s], t.t, t] : [...SEITEN[s], t])), ...(extra.masse ?? [])], titel, versteckt: extra.versteckt, ohneName: extra.ohneName, pos: pos ?? extra.pos, kreise: extra.kreise });
}
// Zeichen am Bild, an denen man das Viereck erkennt.
export const MARKEN = {
  Quadrat: { gleich: { a: 1, b: 1, c: 1, d: 1 }, w: { A: WERT(90), B: WERT(90), C: WERT(90), D: WERT(90) } },
  Rechteck: { gleich: { a: 1, c: 1, b: 2, d: 2 }, w: { A: WERT(90), B: WERT(90), C: WERT(90), D: WERT(90) } },
  Raute: { gleich: { a: 1, b: 1, c: 1, d: 1 } },
  Parallelogramm: { par: { a: 1, c: 1, b: 2, d: 2 } },
  Drachenviereck: { gleich: { a: 1, d: 1, b: 2, c: 2 } },
  Trapez: { par: { a: 1, c: 1 } },
  'gleichschenkliges Trapez': { par: { a: 1, c: 1 }, gleich: { b: 1, d: 1 } },
  Viereck: {},
};
// Ein Viereck dieser Art in einer Lage, die zur Niveaustufe passt. Liefert die Ecken und die Winkel [α, β, γ, δ].
export function form(typ, niveau, dreh = drehFuer(niveau)) {
  const g = (von, bis) => { const s = niveau === 'F' ? 10 : 5; return s * zz(Math.ceil(von / s), Math.floor(bis / s)); };
  const schief = () => wahl([g(50, 75), g(105, 125)]);
  switch (typ) {
    case 'Quadrat': { const a = wahl([3, 3.5, 4]); return { V: quadrat(a, dreh), w: [90, 90, 90, 90], a, b: a }; }
    case 'Rechteck': { const a = wahl([4.5, 5, 5.5, 6]), b = wahl([2.5, 3, 3.5]); return { V: rechteck(a, b, dreh), w: [90, 90, 90, 90], a, b }; }
    case 'Raute': { const a = wahl([3.5, 4, 4.5]), al = schief(); return { V: raute(a, al, dreh), w: [al, 180 - al, al, 180 - al], a, b: a }; }
    case 'Parallelogramm': { const a = wahl([4.5, 5, 5.5, 6]), b = wahl([2.5, 3, 3.5]), al = schief(); return { V: parallelogramm(a, b, al, dreh), w: [al, 180 - al, al, 180 - al], a, b }; }
    case 'Drachenviereck': { const [al, ga] = suche(() => [g(50, 80), g(100, 130)], ([x, y]) => (x + y) % 2 === 0), f = wahl([3.5, 4, 4.5]), be = (360 - al - ga) / 2; return { V: drachen(al, ga, f, dreh), w: [al, be, ga, be], f }; }
    case 'gleichschenkliges Trapez': { const al = g(55, 75), a = wahl([5.5, 6, 6.5]), h = wahl([2.5, 3]); return { V: trapez(a, h, al, al, dreh), w: [al, al, 180 - al, 180 - al], a, h }; }
    case 'Trapez': { const [al, be] = suche(() => [g(50, 80), g(50, 110)], ([x, y]) => x !== y && Math.abs(x - y) >= 10 && x + y !== 180), a = wahl([5.5, 6, 6.5]), h = wahl([2.5, 3]); return { V: trapez(a, h, al, be, dreh), w: [al, be, 180 - be, 180 - al], a, h }; }
    default: { const w = suche(() => { const x = [g(65, 110), g(60, 115), g(65, 125)]; return [...x, 360 - x[0] - x[1] - x[2]]; },
      (x) => x[3] >= 55 && x[3] <= 130 && new Set(x).size === 4 && x[0] + x[1] !== 180 && x[1] + x[2] !== 180 && x[0] + x[3] !== 180 && !x.includes(90) && Math.abs(x[0] + x[1] - 180) > 8 && Math.abs(x[1] + x[2] - 180) > 8 && Boolean(ausWinkeln(x)));
      return { V: ausWinkeln(w, dreh), w }; }
  }
}

// ---------- Aufgabenbausteine ----------
export const VF = (typ, extra = {}) => ({ art: 'viereckfigur', typ, ...extra });
// Benenne das Viereck im Bild (mit Zeichen für gleich lange und parallele Seiten). Mit `alle` werden alle passenden Namen angekreuzt.
export function benenne(niveau, text, typ, namen, hilfen, { alle = false, fv = () => 'viereck-eigenschaft' } = {}) {
  const f = form(typ, niveau), kurz = typ === 'gleichschenkliges Trapez' && !namen.includes(typ) ? 'Trapez' : typ;
  const richtig = (n) => (alle ? istAuch(kurz, n) || n === typ : n === kurz);
  return auswahl(text, namen.map((n) => opt(n, richtig(n), richtig(n) ? undefined : fv(n))), hilfen, { ...(alle ? { mehrfach: true } : {}), bild: vBild(f.V, MARKEN[typ]), nachweis: [VF(typ, alle ? { alle: true } : {})] });
}
// Dasselbe am Karogitter (wie in Klasse 5): schluessel ist eine Form aus 5-5-7-vierecke.mjs.
export function benenneGitter(text, schluessel, namen, hilfen, { alle = false, fv = () => 'viereck-eigenschaft', ...o } = {}) {
  const v = gitterViereck(schluessel, o), da = v.x.namen.map(K7), genau = K7(v.x.genau);
  const richtig = (n) => (alle ? da.includes(n) || n === 'Viereck' : genau === n);
  return auswahl(text, namen.map((n) => opt(n, richtig(n), richtig(n) ? undefined : fv(n))), hilfen, { ...(alle ? { mehrfach: true } : {}), bild: GITTER(v.g), nachweis: [{ art: 'viereck', ...v.wer, typ: v.x.genau }] });
}
// Figuren A, B, C (, D) am Karogitter: Welche hat die Eigenschaft? `was` nennt sie dem Prüfer, trifft(x) entscheidet für die Antworten.
export function figurenWahl(text, schluessel, was, trifft, hilfen, { mehrfach = false, fv = () => 'viereck-eigenschaft', extra = [] } = {}) {
  const ks = mische(schluessel), r = gitterReihe(ks), ja = r.x.map(trifft);
  if (!ja.some(Boolean) || (!mehrfach && ja.filter(Boolean).length !== 1)) return null;
  return auswahl(text, ks.map((k, i) => opt(`Figur ${'ABCD'[i]}`, ja[i], ja[i] ? undefined : fv(k, r.x[i]))), hilfen, { ...(mehrfach ? { mehrfach: true } : {}), bild: GITTER(r.g), nachweis: [...extra, { art: 'figurenwahl', was }] });
}
// Steckbrief: Aus Eigenschaften alle Namen bestimmen, die sicher passen (Version 0.83: der engste Name und alle allgemeineren).
// `mehr` sind weitere falsche Antworten: Aus den drei Diagonaleneigenschaften folgt das Quadrat, auf das jeder Vierecksname passt. merkmale sind Schlüssel aus STECKBRIEF.
export const MERKMAL = {
  vierRechte: 'Es hat vier rechte Winkel.', vierGleich: 'Alle vier Seiten sind gleich lang.', gegenParallel: 'Je zwei gegenüberliegende Seiten sind parallel.', gegenGleich: 'Je zwei gegenüberliegende Seiten sind gleich lang.',
  einParallel: 'Es hat genau ein Paar paralleler Seiten.', nachbarGleich: 'Es hat zwei Paare gleich langer Nachbarseiten.', einRechter: 'Mindestens ein Winkel ist ein rechter Winkel.', nachbarZwei: 'Zwei benachbarte Seiten sind gleich lang.',
  dHalb: 'Die Diagonalen halbieren sich.', dGleich: 'Die Diagonalen sind gleich lang.', dSenk: 'Die Diagonalen sind senkrecht zueinander.', dAchse: 'Mindestens eine Diagonale ist Symmetrieachse.',
};
export const STECKBRIEFE = [
  [['vierRechte'], 'Rechteck'], [['vierGleich'], 'Raute'], [['vierRechte', 'vierGleich'], 'Quadrat'], [['gegenParallel'], 'Parallelogramm'], [['gegenGleich'], 'Parallelogramm'], [['einParallel'], 'Trapez'], [['nachbarGleich'], 'Drachenviereck'],
  [['gegenParallel', 'einRechter'], 'Rechteck'], [['gegenParallel', 'nachbarZwei'], 'Raute'], [['vierRechte', 'nachbarZwei'], 'Quadrat'], [['vierGleich', 'einRechter'], 'Quadrat'],
  [['dHalb'], 'Parallelogramm'], [['dHalb', 'dGleich'], 'Rechteck'], [['dHalb', 'dSenk'], 'Raute'], [['dHalb', 'dGleich', 'dSenk'], 'Quadrat'], [['dAchse'], 'Drachenviereck'],
];
export const steckbriefTyp = (merkmale) => STECKBRIEFE.find(([m]) => m.length === merkmale.length && m.every((x) => merkmale.includes(x)))[1];
export function steckbrief(text, merkmale, namen, hilfen, { fv = () => 'viereck-eigenschaft', als = (n) => n, mehr = [] } = {}) {
  const typ = steckbriefTyp(merkmale);
  const a = auswahl(text(merkmale.map((m) => MERKMAL[m])), namen.map((n) => opt(als(n), istAuch(typ, n), istAuch(typ, n) ? undefined : fv(n, typ))), hilfen, { mehrfach: true, nachweis: [{ art: 'steckbrief', merkmale, typ }] });
  // Ohne Zufall eingefügt (vor der letzten Antwort), damit die folgenden Aufgaben des Pools unverändert bleiben.
  if (a) for (const [t, f] of mehr) a.optionen.splice(a.optionen.length - 1, 0, opt(t, false, f));
  return a;
}
// Welche Vierecke haben die Eigenschaft immer? Antworten sind Namen.
export const HAT = {
  gegenParallel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], vierGleich: ['Quadrat', 'Raute'], vierRechte: ['Quadrat', 'Rechteck'], gegenGleich: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'],
  gegenWinkel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], nachbarGleich: ['Quadrat', 'Raute', 'Drachenviereck'], einParallel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Trapez', 'gleichschenkliges Trapez'],
  dGleich: ['Quadrat', 'Rechteck', 'gleichschenkliges Trapez'], dSenk: ['Quadrat', 'Raute', 'Drachenviereck'], dHalb: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'],
  achsensymmetrisch: ['Quadrat', 'Rechteck', 'Raute', 'Drachenviereck', 'gleichschenkliges Trapez'], punktsymmetrisch: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], dAchse: ['Quadrat', 'Raute', 'Drachenviereck'],
};
export const ACHSEN = { Quadrat: 4, Rechteck: 2, Raute: 2, Drachenviereck: 1, 'gleichschenkliges Trapez': 1, Parallelogramm: 0 };
export function mitEigenschaft(text, was, namen, hilfen, { fv = () => 'viereck-eigenschaft', mehrfach = true } = {}) {
  const ja = namen.map((n) => HAT[was].includes(n));
  if (!ja.some(Boolean) || (!mehrfach && ja.filter(Boolean).length !== 1)) return null;
  return auswahl(text, namen.map((n, i) => opt(n, ja[i], ja[i] ? undefined : fv(n))), hilfen, { ...(mehrfach ? { mehrfach: true } : {}), nachweis: [{ art: 'viereckhat', was }] });
}
// Aussagen über ein Viereck: Richtig sind genau die, die für jedes Viereck dieser Art gelten. saetze: [[Schlüssel aus HAT, Fehlvorstellung]].
export const SATZ = {
  gegenParallel: 'Gegenüberliegende Seiten sind parallel.', vierGleich: 'Alle vier Seiten sind gleich lang.', vierRechte: 'Alle vier Winkel sind rechte Winkel.', gegenGleich: 'Gegenüberliegende Seiten sind gleich lang.',
  gegenWinkel: 'Gegenüberliegende Winkel sind gleich groß.', nachbarGleich: 'Es gibt zwei Paare gleich langer Nachbarseiten.', dGleich: 'Die Diagonalen sind gleich lang.', dSenk: 'Die Diagonalen sind senkrecht zueinander.',
  dHalb: 'Die Diagonalen halbieren sich.', achsensymmetrisch: 'Das Viereck ist achsensymmetrisch.', punktsymmetrisch: 'Das Viereck ist punktsymmetrisch.', dAchse: 'Mindestens eine Diagonale ist Symmetrieachse.',
};
export function aussagen(text, typ, schluessel, hilfen, { fv = {}, bild = null, mehr = [] } = {}) {
  const ja = schluessel.map((k) => HAT[k].includes(typ));
  if (!ja.some(Boolean) || ja.every(Boolean)) return null;
  return auswahl(text, schluessel.map((k, i) => opt(SATZ[k], ja[i], ja[i] ? undefined : fv[k] ?? 'viereck-eigenschaft')), hilfen, { mehrfach: true, ...(bild ? { bild } : {}), nachweis: [{ art: 'eigenschaften', typ }, ...mehr] });
}
// Eine Anzahl am Viereck im Karogitter: rechte Winkel, Paare paralleler Seiten oder Symmetrieachsen.
const FELD = { rechte: 'rechteWinkel', paare: 'parallelPaare', achsen: 'achsen' };
export function anzahlGitter(text, schluessel, feld, fehler, hilfen, o = {}) {
  const v = gitterViereck(schluessel, o), n = v.x[feld];
  return zahl(text, n, fehler(n, v.x), hilfen, { bild: GITTER(v.g), nachweis: [{ art: 'viereck', ...v.wer, [FELD[feld]]: n }] });
}
// Urteil über die Behauptung eines Kindes. ja/nein sind die beiden Antworten; weitere falsche Antworten in `mehr`.
export function urteil(text, stimmt, ja, nein, fv, hilfen, { mehr = [], bild = null, nachweis = [] } = {}) {
  return auswahl(text, [opt(ja, stimmt, stimmt ? undefined : fv), opt(nein, !stimmt, stimmt ? fv : undefined), ...mehr.map(([t, f]) => opt(t, false, f ?? fv))], hilfen, { ...(bild ? { bild } : {}), nachweis: [{ art: 'urteil', stimmt }, ...nachweis] });
}

// Drei Ecken eines Vierecks stehen im Karogitter, die vierte wird angetippt. `fehlt` wählt die fehlende Ecke, `diag` zeichnet die Diagonale AC oder BD mit ein.
export function eckeGitter(text, schluessel, typ, hilfen, { b = 10, h = 9, fehlt = () => zz(0, 3), genau = false, ks = false, diag = false } = {}) {
  const e0 = gitterForm(schluessel, b - 2, h - 2), [w, hh] = groesse(e0), e = schiebe(e0, [zz(1, b - w - 1), zz(1, h - hh - 1)]), i = fehlt(e);
  const linien = [0, 1, 2, 3].filter((k) => k !== i && (k + 1) % 4 !== i).map((k) => LN(null, e[k], e[(k + 1) % 4], 'strecke'));
  if (diag) linien.push(LN(null, e[(i + 1) % 4], e[(i + 3) % 4], 'strecke', 'hilfs'));
  const vor = e[(i + 3) % 4], nach = e[(i + 1) % 4], falsch = [[vor[0], nach[1]], [nach[0], vor[1]]].filter((q) => drin(b, h, q) && !e.some((p) => p[0] === q[0] && p[1] === q[1]));
  return gitterPunkte(text, GT(b, h, { ...(ks ? { achsen: true } : {}), punkte: ecknamen(e, i), linien }), [e[i]], falsch.slice(0, 1).map((q) => [[q], 'viereck-eigenschaft']), hilfen,
    { nachweis: [{ art: 'ergaenzen', ecken: e, typ: typ === 'Drachenviereck' ? 'Drachen' : typ, ...(genau ? { genau: true } : {}) }] });
}
// Planfigur: klein, mit den gegebenen Stücken beschriftet.
export const planfigur = (V, o = {}) => vBild(V, { titel: 'Planfigur', ...o });
