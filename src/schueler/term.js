// Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061): Terme lesen, vergleichen und auf ihre Form prüfen.
// Grilling mit Nils, 2026-11-30:
// - Das Kind tippt einen Term frei ein („3x + 4y“). Richtig ist jeder Term, der gleichwertig und fertig vereinfacht ist.
// - Die Reihenfolge der Glieder ist gleichgültig (4y + 3x), „3 · x“ zählt wie „3x“, Leerzeichen sind egal.
// - Gleichwertig, aber nicht fertig (2x + x, x · 3, 1x, 3x + −2) ist „fast richtig“: ein Hinweis, der keinen Versuch kostet.
// Gerechnet wird genau: Ein Term wird zu einer Summe von Gliedern (Polynom) mit Brüchen als Vorzahlen.
// Dieses Modul kennt kein DOM. Der Prüfer des Aufgabenpools (tools/pruefe-terme.mjs) nutzt dieselbe Lesart.

import { pruefePotenz } from './potenz.js';

const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const qPlus = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n);
const qMal = (a, b) => Q(a.z * b.z, a.n * b.n);
const qDurch = (a, b) => Q(a.z * b.n, a.n * b.z);

// ---------- Lesen ----------
// Zeichen: Zahlen (auch mit Komma), Kleinbuchstaben als Variablen, + − · : ( ) und die Hochzahlen ² ³.
// Auch „-“, „*“, „/“, „^2“ und Großbuchstaben werden verstanden, damit die Tastatur kein Hindernis ist.
// Klasse 8 (ADR 0068): In Formeln (A = a · b) sind Groß- und Kleinbuchstaben verschiedene Variablen. Dann gilt `gross`.
const abbilden = (text, gross = false) => { const t = String(text ?? '')
  .replace(/[-‐‑–—]/g, '−').replace(/[*×⋅•]/g, '·').replace(/[/÷]/g, ':').replace(/\^ ?2/g, '²').replace(/\^ ?3/g, '³')
  .replace(/\./g, ','); return gross ? t : t.replace(/[A-ZÄÖÜ]/g, (c) => c.toLowerCase()); };
// Für das Eingabefeld: Was kein Zeichen eines Terms ist, verschwindet beim Tippen.
// Ein „/“ direkt hinter einer ganzen Zahl ist ein Bruchstrich (ADR 0068): „1/4x²“ wird zu „1⁄4x²“ und heißt ein Viertel mal x².
// Überall sonst ist „/“ ein Geteiltzeichen („x/2“ wird zu „x:2“). Ein Bruchstrich, hinter dem keine Ziffer folgt, wird wieder zu „:“.
export const saeubereTerm = (text, gross = false) => abbilden(String(text ?? '').replace(/(?<=(?<![\d,⁄\/])\d+)\/(?=\d|$)/g, '⁄'), gross)
  .replace(gross ? /[^0-9a-zA-Z,+−·:()²³⁄√ ]/g : /[^0-9a-z,+−·:()²³⁄√ ]/g, '').replace(/(?<!(?<![\d,⁄])\d+)⁄|⁄(?=[^\d])/g, ':');
function zerlege(text, gross) {
  const t = abbilden(text, gross).replace(/[\s\u00a0\u202f]/g, '');
  const zeichen = t.match(/\d+⁄\d+|\d+(?:,\d+)?|[a-zA-Z]|[+−·:()²³√]/g) ?? [];
  return zeichen.join('') === t && zeichen.length ? zeichen : null;
}
const schaele = (r) => { if (r?.t !== 'mul' || !r.impl) return null; if (r.l.t === 'num') return [r.l, r.r]; const s = schaele(r.l); return s && [s[0], { t: 'mul', l: s[1], r: r.r, impl: true }]; };
// Baum: num { z, n }, var { v }, pow { b, e }, neg { a }, kl { a } (Klammer), mul { l, r, impl }, div { l, r }, add { l, r }, sub { l, r },
// wurzel { a } (Klasse 9, ADR 0078): „√“ gilt für das Zeichen direkt dahinter, eine Zahl, eine Variable oder eine Klammer. √2x ist √2 · x.
export function liesTerm(text, { gross = false } = {}) {
  const z = zerlege(text, gross);
  if (!z) return null;
  let i = 0;
  const basis = () => {
    const c = z[i];
    if (c === '(') { i++; const a = summe(); if (!a || z[i++] !== ')') return null; return { t: 'kl', a }; }
    if (/^\d+⁄/.test(c ?? '')) { i++; const [o, u] = c.split('⁄').map(Number); return u ? { t: 'num', ...Q(o, u), bruch: true } : null; }
    if (/^\d/.test(c ?? '')) { i++; const [g, k = ''] = c.split(','); return { t: 'num', ...Q(Number(g + k), 10 ** k.length) }; }
    if (/^[a-zA-Z]$/.test(c ?? '')) { i++; return { t: 'var', v: c }; }
    if (c === '√') { i++; const a = basis(); return a && { t: 'wurzel', a }; }
    return null;
  };
  const potenz = () => {
    let b = basis();
    while (b && (z[i] === '²' || z[i] === '³')) b = { t: 'pow', b, e: z[i++] === '²' ? 2 : 3 };
    return b;
  };
  // Nebeneinander geschrieben (3x, 2(x + 1), ab) bindet stärker als · und : (12ab : 4a ist (12ab) : (4a)).
  const neben = () => {
    let l = potenz();
    while (l && (/^[a-zA-Z(√]$/.test(z[i] ?? ''))) { const r = potenz(); if (!r) return null; l = { t: 'mul', l, r, impl: true }; }
    // Eine Zahl direkt hinter einer Variable oder Klammer („x3“) ist kein Term.
    if (l && /^\d/.test(z[i] ?? '')) return null;
    return l;
  };
  const faktor = () => {
    if (z[i] === '−') { i++; const a = neben(); return a && { t: 'neg', a }; }
    if (z[i] === '+') { i++; return neben(); }
    return neben();
  };
  const produkt = (erster) => {
    let l = erster ?? neben();
    while (l && (z[i] === '·' || z[i] === ':')) {
      const art = z[i++] === '·' ? 'mul' : 'div', r = faktor();
      if (!r) return null;
      // „1:2x“ ist die Hälfte von x: Eine Zahl geteilt durch „Zahl mal Variable“ wäre kein Term dieser Stufe, gemeint ist der Bruch als Vorzahl.
      const s = art === 'div' && l.t === 'num' ? schaele(r) : null;
      l = s ? { t: 'mul', l: { t: 'div', l, r: s[0] }, r: s[1], impl: true } : { t: art, l, r };
    }
    return l;
  };
  function summe() {
    let l;
    if (z[i] === '−') { i++; const a = produkt(); l = a && { t: 'neg', a, vorn: true }; } else { if (z[i] === '+') i++; l = produkt(); }
    while (l && (z[i] === '+' || z[i] === '−')) {
      const art = z[i++] === '+' ? 'add' : 'sub';
      // „3x + −2“: ein Vorzeichen direkt nach dem Rechenzeichen.
      const r = z[i] === '−' || z[i] === '+' ? produkt(faktor()) : produkt();
      if (!r) return null;
      l = { t: art, l, r };
    }
    return l;
  }
  const baum = summe();
  return baum && i === z.length ? baum : null;
}

// ---------- Rechnen ----------
// Polynom: Map von Schlüssel („a.b.b“, die Variablen eines Glieds in alphabetischer Folge, „“ für die Zahl) auf die Vorzahl als Bruch.
const P = (paare) => { const m = new Map(); for (const [k, q] of paare) { const s = m.has(k) ? qPlus(m.get(k), q) : q; if (s.z === 0) m.delete(k); else m.set(k, s); } return m; };
// Klasse 9 (ADR 0078): Eine Quadratwurzel aus einer Zahl ist ein eigener Faktor im Schlüssel („√2“). Mehrere Wurzeln in einem Glied werden
// zu einer zusammengefasst, und Quadratfaktoren kommen vor die Wurzel: √2 · √6 = √12 = 2√3. So hat jeder Wert genau eine Schreibweise.
const quadratfrei = (n) => { let vor = 1, rest = n; for (let k = 2; k * k <= rest; k++) while (rest % (k * k) === 0) { rest /= k * k; vor *= k; } return [vor, rest]; };
const istWurzel = (f) => f.startsWith('√');
function normiere(teile, q) {
  const r = teile.filter(istWurzel).reduce((p, f) => p * Number(f.slice(1)), 1), [vor, rest] = quadratfrei(r);
  return [[...teile.filter((f) => !istWurzel(f)), ...(rest > 1 ? [`√${rest}`] : [])].sort().join('.'), qMal(q, Q(vor))];
}
const pMal = (a, b) => P([...a].flatMap(([ka, qa]) => [...b].map(([kb, qb]) => normiere([...ka.split('.'), ...kb.split('.')].filter(Boolean), qMal(qa, qb)))));
// Quadratwurzel aus einer Zahl z⁄n ≥ 0: √(z⁄n) = √(z · n) ⁄ n.
function wurzelPoly(p) {
  if (!p || [...p.keys()].some((k) => k !== '')) return null;
  const q = p.get('') ?? Q(0);
  if (q.z < 0) return null;
  if (q.z === 0) return P([]);
  const [k, f] = normiere([`√${q.z * q.n}`], Q(1, q.n));
  return P([[k, f]]);
}
export function polynom(baum) {
  if (!baum) return null;
  switch (baum.t) {
    case 'num': return P([['', Q(baum.z, baum.n)]]);
    case 'var': return P([[baum.v, Q(1)]]);
    case 'kl': return polynom(baum.a);
    case 'neg': { const a = polynom(baum.a); return a && P([...a].map(([k, q]) => [k, Q(-q.z, q.n)])); }
    case 'pow': { const b = polynom(baum.b); if (!b) return null; let p = b; for (let n = 1; n < baum.e; n++) p = pMal(p, b); return p; }
    case 'add': case 'sub': { const l = polynom(baum.l), r = polynom(baum.r); return l && r && P([...l, ...[...r].map(([k, q]) => [k, baum.t === 'sub' ? Q(-q.z, q.n) : q])]); }
    case 'mul': { const l = polynom(baum.l), r = polynom(baum.r); return l && r && pMal(l, r); }
    case 'wurzel': return wurzelPoly(polynom(baum.a));
    case 'div': {
      // Geteilt wird nur durch ein einzelnes Glied (eine Zahl oder ein Produkt wie 4a), und es muss aufgehen.
      // Klasse 9: Steht im Teiler eine Wurzel √t, wird mit √t erweitert (der Nenner wird wurzelfrei).
      let l = polynom(baum.l), r = polynom(baum.r);
      if (!l || !r || r.size !== 1) return null;
      let [[kr, qr]] = [...r];
      const wurzel = kr.split('.').find(istWurzel);
      if (wurzel) { l = pMal(l, P([[wurzel, Q(1)]])); qr = qMal(qr, Q(Number(wurzel.slice(1)))); kr = kr.split('.').filter((f) => f !== wurzel).join('.'); }
      if (qr.z === 0) return null;
      const durch = kr.split('.').filter(Boolean), paare = [];
      for (const [k, q] of l) {
        const rest = k.split('.').filter(Boolean);
        for (const v of durch) { const j = rest.indexOf(v); if (j < 0) return null; rest.splice(j, 1); }
        paare.push([rest.join('.'), qDurch(q, qr)]);
      }
      return P(paare);
    }
    default: return null;
  }
}
export const polyGleich = (a, b) => Boolean(a && b) && a.size === b.size && [...a].every(([k, q]) => { const r = b.get(k); return r && r.z === q.z && r.n === q.n; });
// Zwei Terme sind gleichwertig, wenn sie für jede Einsetzung denselben Wert haben: Dann sind ihre Polynome gleich.
export const gleichwertig = (a, b) => polyGleich(polynom(liesTerm(a)), polynom(liesTerm(b)));
// Wert eines Terms für eine Einsetzung { x: 3, y: '−2,5' } als Bruch { z, n }, oder null.
export function termWert(text, einsetzung = {}) {
  const p = polynom(liesTerm(text));
  if (!p) return null;
  let s = Q(0);
  for (const [k, q] of p) {
    let w = q;
    for (const v of k.split('.').filter(Boolean)) {
      if (!(v in einsetzung)) return null;
      const e = polynom(liesTerm(String(einsetzung[v])))?.get('') ?? (String(einsetzung[v]).replace(/\s/g, '') === '0' ? Q(0) : null);
      if (!e) return null;
      w = qMal(w, e);
    }
    s = qPlus(s, w);
  }
  return s;
}
export const variablenVon = (text) => [...new Set([...(polynom(liesTerm(text)) ?? new Map()).keys()].flatMap((k) => k.split('.').filter((f) => f && !istWurzel(f))))].sort();

// ---------- Form ----------
// Die Glieder einer Summe mit ihrem Vorzeichen. Ein Vorzeichen direkt nach einem Rechenzeichen („+ −2“) merkt sich `doppelt`.
function glieder(baum, minus = false, liste = []) {
  if (baum.t === 'add' || baum.t === 'sub') { glieder(baum.l, minus, liste); const r = baum.r; glieder(r, baum.t === 'sub' ? !minus : minus, liste); if (r.t === 'neg' && !r.vorn) liste.at(-1).doppelt = true; return liste; }
  if (baum.t === 'neg') { glieder(baum.a, !minus, liste); return liste; }
  liste.push({ baum, minus });
  return liste;
}
// Ein einfaches Glied: höchstens eine Zahl, sie steht vorn, jede Variable kommt einmal vor (auch als x² oder x³).
// Liefert null, wenn alles passt, sonst den Grund: 'klammer', 'produkt' oder 'schreibweise'.
function gliedMangel(baum, allein) {
  const blaetter = [], gruende = [];
  const sammle = (b) => {
    if (b.t === 'mul') { sammle(b.l); sammle(b.r); }
    else if (b.t === 'kl') gruende.push(b.a.t === 'neg' || b.a.t === 'num' || b.a.t === 'var' ? 'schreibweise' : 'klammer');
    else if (b.t === 'div') { gruende.push('produkt'); sammle(b.l); sammle(b.r); }
    else if (b.t === 'neg') gruende.push('schreibweise');
    else if (b.t === 'pow') { if (b.b.t !== 'var') gruende.push(b.b.t === 'kl' ? 'klammer' : 'produkt'); else blaetter.push({ t: 'var', v: b.b.v }); }
    // Klasse 9 (ADR 0078): Unter einer fertigen Wurzel steht eine natürliche Zahl ohne Quadratfaktor, also √2, √3, √5, √6 … und nicht √50 oder √49.
    else if (b.t === 'wurzel') { const r = b.a.t === 'num' && b.a.n === 1 && b.a.z > 1 ? b.a.z : null; if (!r || quadratfrei(r)[0] !== 1) gruende.push('wurzel'); blaetter.push({ t: 'wurzel', v: `√${r}` }); }
    else blaetter.push(b);
  };
  sammle(baum);
  for (const art of ['klammer', 'produkt', 'wurzel', 'schreibweise']) if (gruende.includes(art)) return art;
  const zahlen = blaetter.filter((b) => b.t === 'num'), vars = blaetter.filter((b) => b.t === 'var').map((b) => b.v);
  if (zahlen.length > 1 || new Set(vars).size !== vars.length || blaetter.filter((b) => b.t === 'wurzel').length > 1) return 'produkt';
  if (zahlen.length && blaetter[0].t !== 'num') return 'schreibweise';
  if (zahlen.length && zahlen[0].z === 0 && !allein) return 'schreibweise';
  if (zahlen.length && vars.length && zahlen[0].z === zahlen[0].n) return 'schreibweise';
  return null;
}
// Ist der Term fertig vereinfacht? Liefert null oder den Grund: 'klammer', 'produkt', 'zusammenfassen', 'schreibweise'.
export function vereinfachtMangel(baum) {
  const g = glieder(baum), p = polynom(baum);
  if (!p) return 'klammer';
  const maengel = g.map((x) => gliedMangel(x.baum, g.length === 1));
  for (const art of ['klammer', 'produkt', 'wurzel']) if (maengel.includes(art)) return art;
  if (g.length > Math.max(p.size, 1)) return 'zusammenfassen';
  if (maengel.includes('schreibweise') || g.some((x) => x.doppelt)) return 'schreibweise';
  return null;
}
// Vollständig ausgeklammert (nur E): ein Glied vor oder hinter genau einer Klammer; in der Klammer steht eine fertige Summe,
// deren Glieder keinen gemeinsamen Teiler und keine gemeinsame Variable mehr haben.
export function ausgeklammertMangel(baum) {
  let b = baum;
  if (b.t === 'neg') b = b.a;
  const teile = [];
  const sammle = (x) => { if (x.t === 'mul') { sammle(x.l); sammle(x.r); } else teile.push(x); };
  sammle(b);
  const klammern = teile.filter((x) => x.t === 'kl' && ['add', 'sub'].includes(x.a.t));
  if (klammern.length !== 1 || teile.length < 2) return 'ausklammern';
  const innen = klammern[0].a, davor = teile.filter((x) => x !== klammern[0]);
  if (davor.some((x) => !['num', 'var', 'pow'].includes(x.t)) || vereinfachtMangel(innen)) return 'ausklammern';
  const p = [...polynom(innen)];
  if (p.length < 2) return 'ausklammern';
  if (p.every(([, q]) => q.n === 1) && p.map(([, q]) => q.z).reduce(ggt) !== 1) return 'ausklammern';
  const erste = p[0][0].split('.').filter(Boolean);
  if (erste.some((v) => p.every(([k]) => k.split('.').includes(v)))) return 'ausklammern';
  return null;
}

// ---------- Rechnen mit Zahlen (Klasse 8, ADR 0068) ----------
// Bruchterme und umgestellte Formeln (A : a, 12 : (x + 2)) sind keine Polynome. Sie werden verglichen, indem für die Variablen
// feste Zahlen eingesetzt werden. Gerechnet wird genau, mit Brüchen aus großen ganzen Zahlen.
const bggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a || 1n; };
const B = (z, n = 1n) => { if (n < 0n) { z = -z; n = -n; } const g = bggt(z, n); return { z: z / g, n: n / g }; };
// Wert eines Baums für eine Belegung { x: { z, n } } mit großen ganzen Zahlen, oder null (Variable fehlt, Teilen durch 0).
export function baumWert(baum, belegung) {
  if (!baum) return null;
  const w = (b) => {
    switch (b.t) {
      case 'num': return B(BigInt(b.z), BigInt(b.n));
      case 'var': return belegung[b.v] ?? null;
      case 'kl': return w(b.a);
      case 'neg': { const a = w(b.a); return a && B(-a.z, a.n); }
      case 'pow': { const a = w(b.b); if (!a) return null; let p = a; for (let n = 1; n < b.e; n++) p = B(p.z * a.z, p.n * a.n); return p; }
      case 'add': case 'sub': { const l = w(b.l), r = w(b.r); return l && r && B(l.z * r.n + (b.t === 'sub' ? -r.z : r.z) * l.n, l.n * r.n); }
      case 'mul': { const l = w(b.l), r = w(b.r); return l && r && B(l.z * r.z, l.n * r.n); }
      case 'div': { const l = w(b.l), r = w(b.r); return l && r && r.z !== 0n ? B(l.z * r.n, l.n * r.z) : null; }
      default: return null;
    }
  };
  return w(baum);
}
export const bGleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
export const bZahl = (z, n = 1) => B(BigInt(z), BigInt(n));
// Feste Belegungen: je Variable eine andere Zahl, auch negative Zahlen und Brüche. Keine 0 und keine 1.
const PUNKTE = [[2, 1], [3, 1], [5, 1], [-3, 1], [7, 2], [-5, 3], [11, 1], [4, 3], [-7, 1], [13, 5], [9, 1], [-2, 1], [5, 2], [8, 1], [-11, 4], [6, 1]];
export const belegungen = (variablen, anzahl = 6) => Array.from({ length: anzahl }, (_, k) => Object.fromEntries(variablen.map((v, i) => [v, bZahl(...PUNKTE[(k * 3 + i * 5 + k * i) % PUNKTE.length])])));
// Gleichwertig nach Einsetzen: Für jede feste Belegung haben beide Terme denselben Wert. Wo einer nicht definiert ist, darf es der andere auch nicht sein.
export function wertGleich(a, b, variablen, { gross = false } = {}) {
  const ba = liesTerm(a, { gross }), bb = liesTerm(b, { gross });
  if (!ba || !bb) return false;
  let gut = 0;
  for (const bel of belegungen(variablen, 8)) {
    const wa = baumWert(ba, bel), wb = baumWert(bb, bel);
    if (!wa && !wb) continue;
    if (!bGleich(wa, wb)) return false;
    gut++;
  }
  return gut >= 4;
}
const variablenImBaum = (b, s = new Set()) => { if (!b) return s; if (b.t === 'var') s.add(b.v); for (const k of ['a', 'b', 'l', 'r']) if (b[k] && typeof b[k] === 'object') variablenImBaum(b[k], s); return s; };

// Faktorisiert (Klasse 8): ein Produkt aus Klammern, zum Beispiel (x + 3)², (x + 3)(x − 3) oder 2 · (x + 3)².
// Liefert null, wenn alles passt. 'summe': kein Produkt aus genug Klammern. 'ausklammern': in einer Klammer steckt noch ein gemeinsamer Faktor.
// 'zusammenfassen': eine Klammer ist nicht fertig vereinfacht.
const faktoren = (baum) => { let b = baum; if (b.t === 'neg') b = b.a; const teile = []; const sammle = (x) => { if (x.t === 'mul') { sammle(x.l); sammle(x.r); } else if (x.t === 'pow' && x.b.t === 'kl') for (let i = 0; i < x.e; i++) teile.push(x.b); else teile.push(x); }; sammle(b); return teile; };
const summenklammern = (baum) => faktoren(baum).filter((x) => x.t === 'kl' && ['add', 'sub'].includes(x.a.t));
export function faktorisiertMangel(baum, soll) {
  if (['add', 'sub'].includes(baum.t)) return 'summe';
  const teile = faktoren(baum), klammern = summenklammern(baum);
  if (teile.some((x) => !(['num', 'var'].includes(x.t) || (x.t === 'pow' && x.b.t === 'var') || klammern.includes(x)))) return 'summe';
  if (klammern.length < Math.max(1, soll ? summenklammern(soll).length : 1)) return 'summe';
  for (const k of klammern) {
    if (vereinfachtMangel(k.a)) return 'zusammenfassen';
    const p = [...polynom(k.a)];
    if (p.length < 2) return 'zusammenfassen';
    if (p.every(([, q]) => q.n === 1) && p.map(([, q]) => q.z).reduce(ggt) !== 1) return 'ausklammern';
    const erste = p[0][0].split('.').filter(Boolean);
    if (erste.some((v) => p.every(([key]) => key.split('.').includes(v)))) return 'ausklammern';
  }
  return null;
}

// ---------- Prüfen ----------
// Aufgabe: { loesung: '3x + 4y', variablen: ['x', 'y'], form?: 'frei' | 'ausgeklammert', typischeFehler: [{ wert: '5x', fehlvorstellung }] }.
// `form: 'frei'` (Term aufstellen): Jeder gleichwertige Term zählt. Sonst muss er fertig vereinfacht sein.
// Ein „u =“ oder „A =“ vor dem Term stört nicht.
const ohneName = (text) => String(text ?? '').replace(/^\s*[A-Za-z]\s*=\s*/, '');
// Klasse 8 (ADR 0068): `form: 'faktorisiert'` verlangt ein Produkt aus Klammern; ausmultipliziert zurückgegeben ist falsch.
// `form: 'formel'` (Formel umstellen): Groß- und Kleinbuchstaben sind verschiedene Variablen, verglichen wird durch Einsetzen,
// jeder gleichwertige Term zählt (b = A : a oder b = A · 1 : a).
export function pruefeTerm(aufgabe, eingabe) {
  // Klasse 10 Kapitel 2 (ADR 0087): Potenzterme mit beliebigen Exponenten liest und prüft src/schueler/potenz.js.
  if (aufgabe.form === 'potenz') return pruefePotenz(aufgabe, eingabe);
  if (aufgabe.form === 'formel') {
    const g = { gross: true }, text = ohneName(eingabe), b = liesTerm(text, g);
    if (!b) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-lesen' };
    const fremd = [...variablenImBaum(b)].filter((v) => !aufgabe.variablen.includes(v));
    if (fremd.length) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-variable' };
    if (wertGleich(text, aufgabe.loesung, aufgabe.variablen, g)) return { richtig: true, fehlvorstellung: null };
    const f = (aufgabe.typischeFehler ?? []).find((x) => wertGleich(text, x.wert, aufgabe.variablen, g));
    return { richtig: false, fehlvorstellung: f?.fehlvorstellung ?? null };
  }
  const baum = liesTerm(ohneName(eingabe)), ist = polynom(baum), soll = polynom(liesTerm(aufgabe.loesung));
  if (!ist) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-lesen' };
  if (polyGleich(ist, soll)) {
    if (aufgabe.form === 'frei') return { richtig: true, fehlvorstellung: null };
    if (aufgabe.form === 'faktorisiert') {
      const fm = faktorisiertMangel(baum, liesTerm(aufgabe.loesung));
      if (fm === 'summe') return { richtig: false, fehlvorstellung: 'term-nicht-faktorisiert' };
      return fm ? { richtig: false, fehlvorstellung: 'term-nicht-fertig', nachbessern: `term-${fm}` } : { richtig: true, fehlvorstellung: null };
    }
    const mangel = aufgabe.form === 'ausgeklammert' ? ausgeklammertMangel(baum) : vereinfachtMangel(baum);
    return mangel ? { richtig: false, fehlvorstellung: 'term-nicht-fertig', nachbessern: `term-${mangel}` } : { richtig: true, fehlvorstellung: null };
  }
  const treffer = (aufgabe.typischeFehler ?? []).find((f) => polyGleich(polynom(liesTerm(f.wert)), ist));
  return { richtig: false, fehlvorstellung: treffer?.fehlvorstellung ?? null };
}
export const NACHBESSERN_TERM = {
  'term-lesen': 'Das kann ich nicht als Term lesen. Prüfe die Klammern und die Rechenzeichen. Das kostet dich keinen Versuch.',
  'term-klammer': 'Fast richtig: Dein Term hat den richtigen Wert. Löse noch die Klammer auf. Das kostet dich keinen Versuch.',
  'term-produkt': 'Fast richtig: Dein Term hat den richtigen Wert. Rechne noch die Produkte und Quotienten aus. Das kostet dich keinen Versuch.',
  'term-zusammenfassen': 'Fast richtig: Dein Term hat den richtigen Wert. Fasse noch zusammen, was zusammenpasst. Das kostet dich keinen Versuch.',
  'term-schreibweise': 'Fast richtig: Dein Term hat den richtigen Wert. Schreibe ihn noch kürzer: die Zahl vor die Variable, x statt 1x, − 2 statt + −2. Das kostet dich keinen Versuch.',
  'term-variable': 'In deinem Term steht ein Buchstabe, der nicht zur Formel gehört. Achte auf große und kleine Buchstaben. Das kostet dich keinen Versuch.',
  'term-ausklammern': 'Fast richtig: Dein Term hat den richtigen Wert. Klammere noch so weit wie möglich aus. Das kostet dich keinen Versuch.',
  'term-potenz': 'Fast richtig: Dein Term hat den richtigen Wert. Fasse noch zusammen: Jede Basis steht nur einmal da, mit einem einzigen Exponenten. Das kostet dich keinen Versuch.',
  'term-wurzel': 'Fast richtig: Dein Term hat den richtigen Wert. Vereinfache noch die Wurzel: Unter der Wurzel darf keine Quadratzahl mehr als Faktor stecken. Das kostet dich keinen Versuch.',
};

// ---------- Schreiben ----------
// Ein Polynom als Term in üblicher Schreibweise: Glieder mit Variablen zuerst (alphabetisch, höhere Potenz zuerst), die Zahl am Ende.
const zahlText = (q) => { const a = Math.abs(q.z); if (q.n === 1) return String(a); let n = q.n, st = 0; while (n % 10 === 0) { n /= 10; st++; } if (n !== 1) { const s = (a / q.n).toFixed(4).replace(/0+$/, ''); return s.replace('.', ','); } return `${String(Math.floor(a / q.n))},${String(a % q.n).padStart(st, '0')}`; };
const gliedText = (k) => { const v = k.split('.').filter(Boolean), t = []; for (const x of new Set(v)) { const e = v.filter((y) => y === x).length; t.push(x + (e === 2 ? '²' : e === 3 ? '³' : e > 3 ? `^${e}` : '')); } return t.join(''); };
export function polyText(p, { mal = false } = {}) {
  const grad = (k) => k.split('.').length, erste = (k) => k.split('.')[0];
  const paare = [...p].sort(([a], [b]) => (a === '' ? 1 : b === '' ? -1 : erste(a).localeCompare(erste(b)) || grad(b) - grad(a) || a.localeCompare(b)));
  if (!paare.length) return '0';
  return paare.map(([k, q], i) => {
    const eins = q.n === 1 && Math.abs(q.z) === 1 && k !== '';
    const kern = `${eins ? '' : zahlText(q)}${!eins && k !== '' && mal ? ' · ' : ''}${gliedText(k)}`;
    return i === 0 ? `${q.z < 0 ? '−' : ''}${kern}` : `${q.z < 0 ? '−' : '+'} ${kern}`;
  }).join(' ');
}
