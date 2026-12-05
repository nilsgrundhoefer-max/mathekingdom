// Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087): Potenzterme lesen, vergleichen und auf ihre Form prüfen.
// Fragerunde mit Nils, 2026-12-04:
// - Ab M tippt das Kind einen Potenzterm ein („12x⁷“, „5⁻⁴“, „a⁴b⁻²“). Der Exponent darf jede ganze Zahl sein, in 2.5 auch ein Bruch.
// - Fertig heißt: Jede Basis kommt genau einmal vor. Eine negative Hochzahl darf stehen bleiben; „1 : x³“ zählt wie „x⁻³“.
// - Gleichwertig, aber nicht fertig (x² · x⁵, (x²)³, 3 · 4x⁷) ist „fast richtig“: ein Hinweis, der keinen Versuch kostet.
// Verglichen wird durch Einsetzen mehrerer positiver Zahlen mit Rechnerzahlen (anders als in term.js: Dort wird mit Polynomen genau
// gerechnet, das geht mit negativen und gebrochenen Exponenten nicht). Die Form wird am Baum geprüft.
// Dieses Modul kennt kein DOM. Der Prüfer des Aufgabenpools (tools/pruefe-potenzen10.mjs) nutzt dieselbe Lesart.

const HOCH = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '−': '⁻', '-': '⁻', '+': '⁺', n: 'ⁿ', m: 'ᵐ', k: 'ᵏ', x: 'ˣ', '/': '⁄', '⁄': '⁄' };
const TIEF = Object.fromEntries(Object.entries(HOCH).filter(([k]) => k !== '-' && k !== '/').map(([k, v]) => [v, k]));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵏˣ';
const SUPZ = '⁰¹²³⁴⁵⁶⁷⁸⁹';
// Ein Exponent in Hochschrift: hochText('−3') ist „⁻³“, hochText('1⁄3') ist „¹⁄³“, hochText('3n') ist „³ⁿ“.
export const hochText = (t) => [...String(t).replace(/\s/g, '')].map((c) => HOCH[c] ?? c).join('');
const tiefText = (t) => [...t].map((c) => TIEF[c] ?? c).join('');

// ---------- Eingabe ----------
// „^“ leitet einen Exponenten ein: „x^-3“ wird zu „x⁻³“, „x^(1/2)“ zu „x¹⁄²“. Eine Ziffer direkt hinter einer Hochzahl gehört
// noch zum Exponenten („x^1“, dann „2“, ist x¹²). Ein Bruch als Exponent steht beim Tippen in Klammern.
const hochstellen = (t) => t
  // Version 0.112 (ADR 0096, Audit 8–10 S006): Die Bildschirmtasten haben „:“; im Exponenten gilt es als Bruchstrich, x^(1:2) ist x¹⁄².
  .replace(/\^\(([-−+]?[0-9nmkx]+(?:[\/⁄:][0-9]+)?)\)/g, (_, e) => hochText(e.replace(':', '/')))
  .replace(/\^([-−]?\d+)/g, (_, e) => hochText(e))
  .replace(new RegExp(`(?<=[${SUP}])\\d+`, 'g'), (z) => hochText(z));
const abbilden = (text) => String(text ?? '').replace(/[-‐‑–—]/g, '−').replace(/[*×⋅•]/g, '·').replace(/÷/g, ':').replace(/\./g, ',').replace(/[A-ZÄÖÜ]/g, (c) => c.toLowerCase());
// Für das Eingabefeld: Was kein Zeichen eines Potenzterms ist, verschwindet beim Tippen. Ein angefangener Exponent („x^“, „x^(1/“) bleibt stehen.
export function saeuberePotenz(text) {
  let t = hochstellen(abbilden(text));
  const offen = t.match(/\^(?:[-−]|\([^()]*)?$/);
  const kopf = offen ? t.slice(0, offen.index) : t, ende = offen ? offen[0].replace(/[^\^()\-−+0-9nmkx\/:]/g, '') : '';
  const sauber = kopf.replace(/(?<=(?<![\d,⁄\/])\d+)\/(?=\d|$)/g, '⁄').replace(/\//g, ':')
    .replace(new RegExp(`[^0-9a-z,+−·:()⁄√ ${SUP}]`, 'g'), '');
  return sauber + ende;
}

// ---------- Lesen ----------
// Baum: num { v }, var { n }, pow { b, e }, neg { a }, kl { a }, mul { l, r }, div { l, r }, add { l, r }, sub { l, r }, wurzel { a, k }.
// Ein Bruchterm in geschweiften Klammern („{1⁄5³}“) ist Zähler geteilt durch Nenner.
const TERMBRUCH = /\{([^{}⁄]+)⁄([^{}⁄]+)\}/g;
function zerlege(text) {
  const t = hochstellen(abbilden(text)).replace(TERMBRUCH, '(($1):($2))').replace(/(?<=\d)[  ](?=\d{3}(?!\d))/g, '').replace(/[\s   ]/g, '');
  const z = t.match(new RegExp(`\\d+⁄\\d+|\\d+(?:,\\d+)?|[a-z]|[${SUP}]+(?:⁄[${SUPZ}]+)?|[√∛∜]|[+−·:()]`, 'g')) ?? [];
  return z.join('') === t && z.length ? z : null;
}
const istHoch = (c) => Boolean(c) && SUP.includes(c[0]);
export function liesPotenz(text) {
  const z = zerlege(text);
  if (!z) return null;
  let i = 0;
  const wurzelIndex = () => (istHoch(z[i]) && z[i + 1] === '√' && /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(z[i]));
  const atom = () => {
    const c = z[i];
    if (c == null) return null;
    if (c === '(') { i++; const a = summe(); if (!a || z[i++] !== ')') return null; return { t: 'kl', a }; }
    if (/^\d+⁄/.test(c)) { i++; const [o, u] = c.split('⁄').map(Number); return u ? { t: 'num', v: o / u, text: c } : null; }
    if (/^\d/.test(c)) { i++; return { t: 'num', v: Number(c.replace(',', '.')), text: c }; }
    if (/^[a-z]$/.test(c)) { i++; return { t: 'var', n: c }; }
    if (wurzelIndex()) { const k = Number(tiefText(c)); i += 2; const a = atom(); return a && k > 1 ? { t: 'wurzel', a, k } : null; }
    if (c === '√' || c === '∛' || c === '∜') { i++; const a = atom(); return a && { t: 'wurzel', a, k: c === '√' ? 2 : c === '∛' ? 3 : 4 }; }
    return null;
  };
  const potenz = () => {
    let b = atom();
    while (b && istHoch(z[i]) && !wurzelIndex()) { const e = liesPotenz(tiefText(z[i++])); if (!e) return null; b = { t: 'pow', b, e }; }
    return b;
  };
  // Nebeneinander geschrieben (3x, 2(x + 1), ab, 5√2) bindet stärker als · und :.
  const neben = () => {
    let l = potenz();
    while (l && (/^[a-z(√∛∜]$/.test(z[i] ?? '') || wurzelIndex())) { const r = potenz(); if (!r) return null; l = { t: 'mul', l, r }; }
    if (l && /^\d/.test(z[i] ?? '')) return null;
    return l;
  };
  const faktor = () => {
    if (z[i] === '−') { i++; const a = faktor(); return a && { t: 'neg', a }; }
    if (z[i] === '+') { i++; return faktor(); }
    return neben();
  };
  const produkt = () => {
    let l = faktor();
    while (l && (z[i] === '·' || z[i] === ':')) { const art = z[i++] === '·' ? 'mul' : 'div', r = faktor(); if (!r) return null; l = { t: art, l, r }; }
    return l;
  };
  function summe() {
    let l = produkt();
    while (l && (z[i] === '+' || z[i] === '−')) { const art = z[i++] === '+' ? 'add' : 'sub', r = produkt(); if (!r) return null; l = { t: art, l, r }; }
    return l;
  }
  const b = summe();
  return b && i === z.length ? b : null;
}

// ---------- Rechnen ----------
// Wert eines Baums für eine Belegung { x: 1.7 }. Eine fehlende Variable, Teilen durch 0 oder eine Wurzel aus einer negativen Zahl gibt NaN.
export function rechne(b, bel = {}) {
  if (!b) return NaN;
  switch (b.t) {
    case 'num': return b.v;
    case 'var': return b.n in bel ? bel[b.n] : NaN;
    case 'kl': return rechne(b.a, bel);
    case 'neg': return -rechne(b.a, bel);
    case 'add': return rechne(b.l, bel) + rechne(b.r, bel);
    case 'sub': return rechne(b.l, bel) - rechne(b.r, bel);
    case 'mul': return rechne(b.l, bel) * rechne(b.r, bel);
    case 'div': { const r = rechne(b.r, bel); return r === 0 ? NaN : rechne(b.l, bel) / r; }
    case 'pow': { const x = rechne(b.b, bel), e = rechne(b.e, bel); return x === 0 && e <= 0 ? NaN : x ** e; }
    case 'wurzel': { const x = rechne(b.a, bel); return x < 0 && b.k % 2 === 0 ? NaN : Math.sign(x) * Math.abs(x) ** (1 / b.k); }
    default: return NaN;
  }
}
// Belegungen: Jeder Buchstabe bekommt eine feste positive Zahl, in vier verschiedenen Lagen.
const LAGEN = [[1.3, 0.11], [0.7, 0.07], [2.1, 0.05], [0.45, 0.13]];
const belegung = ([start, schritt]) => Object.fromEntries([...'abcdefghijklmnopqrstuvwxyz'].map((c, j) => [c, start + schritt * ((j * 7) % 26)]));
export const BELEGUNGEN = LAGEN.map(belegung);
export const nah = (x, y) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= 1e-9 * Math.max(Math.abs(x), Math.abs(y), 1e-300);
// Wert eines Potenzterms ohne Variablen als Rechnerzahl, sonst NaN.
export const potenzWert = (text, bel = {}) => rechne(typeof text === 'string' ? liesPotenz(text) : text, bel);
// Haben zwei Potenzterme für alle positiven Zahlen denselben Wert?
export function gleichwertigPotenz(a, b) {
  const x = typeof a === 'string' ? liesPotenz(a) : a, y = typeof b === 'string' ? liesPotenz(b) : b;
  if (!x || !y) return false;
  return BELEGUNGEN.every((bel) => nah(rechne(x, bel), rechne(y, bel)));
}

// ---------- Form ----------
// Der Baum als Text, für den Vergleich der Basen.
function schreibe(b) {
  switch (b.t) {
    case 'num': return String(Number(b.v.toFixed(12)));
    case 'var': return b.n;
    case 'kl': return ['num', 'var'].includes(b.a.t) ? schreibe(b.a) : `(${schreibe(b.a)})`;
    case 'neg': return `−${schreibe(b.a)}`;
    case 'pow': return `${schreibe(b.b)}^${schreibe(b.e)}`;
    case 'wurzel': return `${b.k}√${schreibe(b.a)}`;
    default: return `${schreibe(b.l)}${{ add: '+', sub: '−', mul: '·', div: ':' }[b.t]}${schreibe(b.r)}`;
  }
}
// Die Gestalt eines Produkts: die Vorzahl und die Liste der Potenzen „Basis^Exponent“. Teilen durch eine Potenz zählt wie ein negativer
// Exponent. null bei einer Summe. `zahlen` zählt die bloßen Zahlen in Zähler und Nenner (mehr als eine je Seite ist nicht fertig).
export function gestalt(baum) {
  const g = { vor: 1, potenzen: [], zahlen: [0, 0] };
  const bel = BELEGUNGEN[0];
  const geh = (b, s) => {
    if (b.t === 'mul') return geh(b.l, s) && geh(b.r, s);
    if (b.t === 'div') return geh(b.l, s) && geh(b.r, -s);
    if (b.t === 'neg') { g.vor = -g.vor; return geh(b.a, s); }
    if (b.t === 'kl' && ['mul', 'div', 'num', 'var', 'pow', 'neg', 'kl', 'wurzel'].includes(b.a.t)) {
      // Eine negative Zahl in Klammern ist eine Zahl: (−2).
      if (b.a.t === 'neg' && b.a.a.t === 'num') { g.vor *= (-b.a.a.v) ** s; g.zahlen[s > 0 ? 0 : 1]++; return true; }
      return geh(b.a, s);
    }
    if (b.t === 'num') { g.vor *= b.v ** s; g.zahlen[s > 0 ? 0 : 1]++; return true; }
    if (b.t === 'var') { g.potenzen.push([b.n, s]); return true; }
    if (b.t === 'pow') { const e = rechne(b.e, bel); if (!Number.isFinite(e)) return false; g.potenzen.push([schreibe(b.b), s * e]); return true; }
    if (b.t === 'wurzel') { g.potenzen.push([`${b.k}√${schreibe(b.a)}`, s]); return true; }
    return false;
  };
  if (!baum || !geh(baum, 1)) return null;
  g.potenzen = g.potenzen.map(([k, e]) => `${k}^${Number(e.toFixed(9))}`).sort();
  return g;
}
const gleicheGestalt = (a, b) => Boolean(a && b) && nah(a.vor, b.vor) && a.zahlen.every((n) => n <= 1) && a.potenzen.length === b.potenzen.length && a.potenzen.every((p, i) => p === b.potenzen[i]);

// ---------- Prüfen ----------
// Aufgabe: { form: 'potenz', loesung: '12x⁷', variablen: ['x'], frei?: true, typischeFehler: [{ wert: '12x¹⁰', fehlvorstellung }] }.
// `frei: true`: Jeder gleichwertige Term zählt. Sonst muss jede Basis genau einmal vorkommen, wie in der Lösung.
const ohneName = (text) => String(text ?? '').replace(/^\s*[A-Za-z]\s*=\s*/, '');
export function pruefePotenz(aufgabe, eingabe) {
  const ist = liesPotenz(ohneName(eingabe)), soll = liesPotenz(aufgabe.loesung);
  if (!ist) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-lesen' };
  if (gleichwertigPotenz(ist, soll)) {
    if (aufgabe.frei || gleicheGestalt(gestalt(ist), gestalt(soll))) return { richtig: true, fehlvorstellung: null };
    return { richtig: false, fehlvorstellung: 'term-nicht-fertig', nachbessern: 'term-potenz' };
  }
  const treffer = (aufgabe.typischeFehler ?? []).find((f) => gleichwertigPotenz(ist, f.wert));
  return { richtig: false, fehlvorstellung: treffer?.fehlvorstellung ?? null };
}
