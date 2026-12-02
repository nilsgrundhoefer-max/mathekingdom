// Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078): genaues Rechnen mit Potenzen, Zehnerpotenzen und Wurzeln.
// Ein Wert ist eine Summe a + b√2 + c√3 + …: eine Map vom quadratfreien Radikanden (1 für die Zahl) auf einen Bruch aus großen
// ganzen Zahlen. So hat jeder Wert genau eine Schreibweise, und √50 = 5√2 lässt sich genau nachrechnen.
// Gelesen werden Zahlen (auch „3,2“ und „320 000“), Brüche „3⁄4“, + − · :, Klammern, Hochzahlen in Hochschrift (auch „10⁻³“),
// „√“, „∛“, „∜“ und Wurzeln mit Hochzahl davor („⁵√32“). Kubik- und n-te Wurzeln gibt es nur, wenn sie aufgehen.
// Dieser Baustein kennt kein DOM; ihn nutzen der Prüfer (tools/pruefe-wurzeln9.mjs) und die Erzeuger.

const bggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a || 1n; };
export const R = (z, n = 1n) => { z = BigInt(z); n = BigInt(n); if (n === 0n) return null; if (n < 0n) { z = -z; n = -n; } const g = bggt(z, n); return { z: z / g, n: n / g }; };
const rPlus = (a, b) => R(a.z * b.n + b.z * a.n, a.n * b.n);
const rMal = (a, b) => R(a.z * b.z, a.n * b.n);
const rGleich = (a, b) => a.z === b.z && a.n === b.n;

// Quadratfreier Rest: n = vor² · rest.
function quadratfrei(n) {
  let vor = 1n, rest = n;
  for (let k = 2n; k * k <= rest && k < 100000n; k++) while (rest % (k * k) === 0n) { rest /= k * k; vor *= k; }
  return [vor, rest];
}
// Ganzzahlige k-te Wurzel, wenn sie aufgeht, sonst null.
function kWurzel(n, k) {
  if (n < 0n) return null;
  if (n < 2n) return n;
  let lo = 0n, hi = 1n;
  while (hi ** BigInt(k) <= n) hi *= 2n;
  while (lo < hi) { const m = (lo + hi + 1n) / 2n; if (m ** BigInt(k) <= n) lo = m; else hi = m - 1n; }
  return lo ** BigInt(k) === n ? lo : null;
}

// ---------- Werte ----------
const W = (paare) => { const m = new Map(); for (const [r, q] of paare) { const s = m.has(r) ? rPlus(m.get(r), q) : q; if (s.z === 0n) m.delete(r); else m.set(r, s); } return m; };
export const zahlWert = (q) => W([[1n, q]]);
const plus = (a, b) => W([...a, ...b]);
const neg = (a) => W([...a].map(([r, q]) => [r, R(-q.z, q.n)]));
function mal(a, b) {
  const paare = [];
  for (const [ra, qa] of a) for (const [rb, qb] of b) { const [vor, rest] = quadratfrei(ra * rb); paare.push([rest, rMal(rMal(qa, qb), R(vor))]); }
  return W(paare);
}
// Geteilt wird nur durch ein einzelnes Glied q√r: Dann wird mit √r erweitert.
function durch(a, b) {
  if (b.size !== 1) return null;
  const [[r, q]] = [...b];
  if (q.z === 0n) return null;
  const kehr = R(q.n, q.z * r);
  return mal(a, W([[r, kehr]]));
}
export const rational = (w) => (w && w.size <= 1 && [...w.keys()].every((r) => r === 1n) ? (w.get(1n) ?? R(0)) : null);
function hoch(b, e) {
  if (e === 0) return zahlWert(R(1));
  let p = zahlWert(R(1));
  for (let i = 0; i < Math.abs(e); i++) p = mal(p, b);
  return e < 0 ? durch(zahlWert(R(1)), p) : p;
}
function wurzel(w, k) {
  const q = rational(w);
  if (!q || q.z < 0n) return null;
  if (q.z === 0n) return W([]);
  if (k === 2) { const [vor, rest] = quadratfrei(q.z * q.n); return W([[rest, R(vor, q.n)]]); }
  const z = kWurzel(q.z, k), n = kWurzel(q.n, k);
  return z != null && n != null ? zahlWert(R(z, n)) : null;
}
export const gleich = (a, b) => Boolean(a && b) && a.size === b.size && [...a].every(([r, q]) => b.has(r) && rGleich(b.get(r), q));
export const naeherung = (w) => (w ? [...w].reduce((s, [r, q]) => s + (Number(q.z) / Number(q.n)) * Math.sqrt(Number(r)), 0) : NaN);

// ---------- Lesen ----------
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const zerlege = (text) => {
  const t = String(text).replace(/(?<=\d)[   ](?=\d{3}(?!\d))/g, '').replace(/[\s  ]/g, '').replace(/[-‐‑–—]/g, '−').replace(/[*×⋅]/g, '·').replace(/÷/g, ':');
  const z = t.match(/\d+(?:,\d+)?(?:⁄\d+)?|[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|[√∛∜]|[+−·:()]/g) ?? [];
  return z.join('') === t && z.length ? z : null;
};
const hochzahl = (s) => (s.startsWith('⁻') ? -1 : 1) * Number([...s.replace('⁻', '')].map((c) => HOCH.indexOf(c)).join(''));
// Liefert den Wert eines Ausdrucks oder null (nicht lesbar, Variable, Wurzel geht nicht auf, Teilen durch 0).
export function wert(text) {
  const z = zerlege(text);
  if (!z) return null;
  let i = 0;
  const atom = () => {
    const c = z[i];
    if (c === '(') { i++; const a = summe(); if (!a || z[i++] !== ')') return null; return a; }
    if (/^\d/.test(c ?? '')) {
      i++;
      const [zahl, nenner] = c.split('⁄'), [g, k = ''] = zahl.split(',');
      const q = R(BigInt(g + k), 10n ** BigInt(k.length));
      return zahlWert(nenner ? R(q.z, q.n * BigInt(nenner)) : q);
    }
    // Wurzelexponent in Hochschrift vor dem Zeichen: ⁵√32.
    if (/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(c ?? '') && z[i + 1] === '√') { i += 2; const a = potenz(true); return a && wurzel(a, hochzahl(c)); }
    if (c === '√' || c === '∛' || c === '∜') { i++; const a = potenz(true); return a && wurzel(a, c === '√' ? 2 : c === '∛' ? 3 : 4); }
    return null;
  };
  // Unter der Wurzel steht ein Atom (√50, √(9⁄16)); eine Hochzahl dahinter gehört zur Wurzel: √2² = (√2)².
  function potenz(nurAtom = false) {
    let b = atom();
    if (nurAtom) return b;
    while (b && /^[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(z[i] ?? '') && !(z[i + 1] === '√' && !z[i].includes('⁻'))) b = hoch(b, hochzahl(z[i++]));
    return b;
  }
  const faktor = () => {
    if (z[i] === '−') { i++; const a = faktor(); return a && neg(a); }
    if (z[i] === '+') { i++; return faktor(); }
    // Nebeneinander: 5√2, 2(3 + √2), √2√3.
    let a = potenz();
    while (a && (z[i] === '√' || z[i] === '∛' || z[i] === '∜' || z[i] === '(' || (/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(z[i] ?? '') && z[i + 1] === '√'))) { const b = potenz(); a = b && mal(a, b); }
    return a;
  };
  const produkt = () => {
    let l = faktor();
    while (l && (z[i] === '·' || z[i] === ':')) { const art = z[i++], r = faktor(); l = r && (art === '·' ? mal(l, r) : durch(l, r)); }
    return l;
  };
  function summe() {
    let l = produkt();
    while (l && (z[i] === '+' || z[i] === '−')) { const art = z[i++], r = produkt(); l = r && (art === '+' ? plus(l, r) : plus(l, neg(r))); }
    return l;
  }
  const w = summe();
  return w && i === z.length ? w : null;
}
export const istGleich = (a, b) => gleich(wert(a), wert(b));

// ---------- Schreiben ----------
// Bruch als Dezimalzahl, wenn er abbricht, sonst als Bruch „z⁄n“.
export function zahlText(q) {
  const v = q.z < 0n ? '−' : '', a = q.z < 0n ? -q.z : q.z;
  let n = q.n, st = 0;
  while (n % 10n === 0n) { n /= 10n; st++; }
  while (n % 2n === 0n || n % 5n === 0n) { n /= n % 2n === 0n ? 2n : 5n; st++; }
  if (n !== 1n) return `${v}${a}⁄${q.n}`;
  const s = (a * 10n ** BigInt(st) / q.n).toString().padStart(st + 1, '0');
  return `${v}${st ? `${s.slice(0, -st)},${s.slice(-st)}` : s}`.replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
}
export function wertText(w) {
  if (!w) return null;
  if (!w.size) return '0';
  const teile = [...w].sort(([a], [b]) => (a < b ? -1 : 1)).map(([r, q]) => {
    const t = zahlText(q);
    if (r === 1n) return t;
    return `${t === '1' ? '' : t === '−1' ? '−' : t}√${r}`;
  });
  return teile.map((t, i) => (i === 0 ? t : t.startsWith('−') ? `− ${t.slice(1)}` : `+ ${t}`)).join(' ');
}

// ---------- Gleichungen in Texten ----------
// Findet Gleichungen und Näherungen in einem Text: „√49 = 7“, „3,2 · 10⁵ = 320 000“, „√20 ≈ 4,47“. Eine Seite mit Buchstaben
// oder anderen Zeichen wird nicht geprüft. Liefert { ganz, seiten, ok }.
const MATHE = /[\d,⁄√∛∜⁻⁰¹²³⁴⁵⁶⁷⁸⁹+−·:()   ]/;
export function gleichungen(text) {
  const t = String(text ?? '');
  const funde = [];
  for (const m of t.matchAll(/ (=|≈) /g)) {
    // Nach links und rechts so weit lesen, wie Rechenzeichen stehen.
    let a = m.index, b = m.index + m[0].length;
    while (a > 0 && MATHE.test(t[a - 1])) a--;
    while (b < t.length && (MATHE.test(t[b]) || /[=≈]/.test(t[b]))) b++;
    funde.push([a, b]);
  }
  const gesehen = new Set(), ergebnis = [];
  for (const [a, b] of funde) {
    let ganz = t.slice(a, b).trim().replace(/^[:·+]\s*/, '').replace(/[\s,:]+$/, '');
    if (gesehen.has(ganz)) continue;
    gesehen.add(ganz);
    // Ein Buchstabe oder ein anderes Zeichen direkt davor oder dahinter: Teil eines Terms mit Variablen, nicht prüfen.
    const vor = t[a - 1] ?? ' ', nach = t[b] ?? ' ';
    if (/[A-Za-zÄÖÜäöüß_̅]/.test(vor) || /[A-Za-zÄÖÜäöüß_̅…]/.test(nach)) continue;
    const zeichen = [...ganz.matchAll(/ (=|≈) /g)].map((x) => x[1]), seiten = ganz.split(/ [=≈] /);
    if (seiten.some((s) => !s.trim())) continue;
    const werte = seiten.map((s) => wert(s));
    if (werte.some((w) => !w)) { ergebnis.push({ ganz, seiten, ok: false, unlesbar: true }); continue; }
    let ok = true;
    for (let k = 0; k < zeichen.length; k++) {
      if (zeichen[k] === '=') ok &&= gleich(werte[k], werte[k + 1]);
      else { const stellen = (seiten[k + 1].split(',')[1] ?? '').replace(/\D/g, '').length; ok &&= Math.abs(naeherung(werte[k]) - naeherung(werte[k + 1])) <= 0.5 * 10 ** -stellen + 1e-12; }
    }
    ergebnis.push({ ganz, seiten, ok });
  }
  return ergebnis;
}
