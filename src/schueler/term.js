// Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061): Terme lesen, vergleichen und auf ihre Form prüfen.
// Grilling mit Nils, 2026-11-30:
// - Das Kind tippt einen Term frei ein („3x + 4y“). Richtig ist jeder Term, der gleichwertig und fertig vereinfacht ist.
// - Die Reihenfolge der Glieder ist gleichgültig (4y + 3x), „3 · x“ zählt wie „3x“, Leerzeichen sind egal.
// - Gleichwertig, aber nicht fertig (2x + x, x · 3, 1x, 3x + −2) ist „fast richtig“: ein Hinweis, der keinen Versuch kostet.
// Gerechnet wird genau: Ein Term wird zu einer Summe von Gliedern (Polynom) mit Brüchen als Vorzahlen.
// Dieses Modul kennt kein DOM. Der Prüfer des Aufgabenpools (tools/pruefe-terme.mjs) nutzt dieselbe Lesart.

const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const qPlus = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n);
const qMal = (a, b) => Q(a.z * b.z, a.n * b.n);
const qDurch = (a, b) => Q(a.z * b.n, a.n * b.z);

// ---------- Lesen ----------
// Zeichen: Zahlen (auch mit Komma), Kleinbuchstaben als Variablen, + − · : ( ) und die Hochzahlen ² ³.
// Auch „-“, „*“, „/“, „^2“ und Großbuchstaben werden verstanden, damit die Tastatur kein Hindernis ist.
const abbilden = (text) => String(text ?? '')
  .replace(/[-‐‑–—]/g, '−').replace(/[*×⋅•]/g, '·').replace(/[/÷]/g, ':').replace(/\^ ?2/g, '²').replace(/\^ ?3/g, '³')
  .replace(/\./g, ',').replace(/[A-ZÄÖÜ]/g, (c) => c.toLowerCase());
// Für das Eingabefeld: Was kein Zeichen eines Terms ist, verschwindet beim Tippen.
export const saeubereTerm = (text) => abbilden(text).replace(/[^0-9a-z,+−·:()²³ ]/g, '');
function zerlege(text) {
  const t = abbilden(text).replace(/[\s\u00a0\u202f]/g, '');
  const zeichen = t.match(/\d+⁄\d+|\d+(?:,\d+)?|[a-z]|[+−·:()²³]/g) ?? [];
  return zeichen.join('') === t && zeichen.length ? zeichen : null;
}
const schaele = (r) => { if (r?.t !== 'mul' || !r.impl) return null; if (r.l.t === 'num') return [r.l, r.r]; const s = schaele(r.l); return s && [s[0], { t: 'mul', l: s[1], r: r.r, impl: true }]; };
// Baum: num { z, n }, var { v }, pow { b, e }, neg { a }, kl { a } (Klammer), mul { l, r, impl }, div { l, r }, add { l, r }, sub { l, r }.
export function liesTerm(text) {
  const z = zerlege(text);
  if (!z) return null;
  let i = 0;
  const basis = () => {
    const c = z[i];
    if (c === '(') { i++; const a = summe(); if (!a || z[i++] !== ')') return null; return { t: 'kl', a }; }
    if (/^\d+⁄/.test(c ?? '')) { i++; const [o, u] = c.split('⁄').map(Number); return u ? { t: 'num', ...Q(o, u), bruch: true } : null; }
    if (/^\d/.test(c ?? '')) { i++; const [g, k = ''] = c.split(','); return { t: 'num', ...Q(Number(g + k), 10 ** k.length) }; }
    if (/^[a-z]$/.test(c ?? '')) { i++; return { t: 'var', v: c }; }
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
    while (l && (/^[a-z(]$/.test(z[i] ?? ''))) { const r = potenz(); if (!r) return null; l = { t: 'mul', l, r, impl: true }; }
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
const pMal = (a, b) => P([...a].flatMap(([ka, qa]) => [...b].map(([kb, qb]) => [[...ka.split('.'), ...kb.split('.')].filter(Boolean).sort().join('.'), qMal(qa, qb)])));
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
    case 'div': {
      // Geteilt wird nur durch ein einzelnes Glied (eine Zahl oder ein Produkt wie 4a), und es muss aufgehen.
      const l = polynom(baum.l), r = polynom(baum.r);
      if (!l || !r || r.size !== 1) return null;
      const [[kr, qr]] = [...r], durch = kr.split('.').filter(Boolean), paare = [];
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
export const variablenVon = (text) => [...new Set([...(polynom(liesTerm(text)) ?? new Map()).keys()].flatMap((k) => k.split('.').filter(Boolean)))].sort();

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
    else blaetter.push(b);
  };
  sammle(baum);
  for (const art of ['klammer', 'produkt', 'schreibweise']) if (gruende.includes(art)) return art;
  const zahlen = blaetter.filter((b) => b.t === 'num'), vars = blaetter.filter((b) => b.t === 'var').map((b) => b.v);
  if (zahlen.length > 1 || new Set(vars).size !== vars.length) return 'produkt';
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
  for (const art of ['klammer', 'produkt']) if (maengel.includes(art)) return art;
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

// ---------- Prüfen ----------
// Aufgabe: { loesung: '3x + 4y', variablen: ['x', 'y'], form?: 'frei' | 'ausgeklammert', typischeFehler: [{ wert: '5x', fehlvorstellung }] }.
// `form: 'frei'` (Term aufstellen): Jeder gleichwertige Term zählt. Sonst muss er fertig vereinfacht sein.
// Ein „u =“ oder „A =“ vor dem Term stört nicht.
const ohneName = (text) => String(text ?? '').replace(/^\s*[A-Za-z]\s*=\s*/, '');
export function pruefeTerm(aufgabe, eingabe) {
  const baum = liesTerm(ohneName(eingabe)), ist = polynom(baum), soll = polynom(liesTerm(aufgabe.loesung));
  if (!ist) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-lesen' };
  if (polyGleich(ist, soll)) {
    if (aufgabe.form === 'frei') return { richtig: true, fehlvorstellung: null };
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
  'term-ausklammern': 'Fast richtig: Dein Term hat den richtigen Wert. Klammere noch so weit wie möglich aus. Das kostet dich keinen Versuch.',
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
