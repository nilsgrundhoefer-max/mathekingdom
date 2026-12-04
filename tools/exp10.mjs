// Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089): Rechnen wie auf dem Taschenrechner mit Potenzen, Wurzeln und Logarithmen.
// Gelesen werden Zahlen mit Komma („1,05“, „12 000“), Brüche „3⁄4“, + − · :, Klammern, Exponenten in Hochschrift (auch negativ und als
// Bruch: „1,05⁸“, „2⁻³“, „0,5¹⁄⁸“), „√“ und „∛“ vor einer Zahl oder Klammer, die n-te Wurzel mit hochgestelltem Wurzelexponenten („⁵√2“)
// und der Logarithmus: „log(8)“ ist der Zehnerlogarithmus, „log₂(8)“ der Logarithmus zur Basis 2. Der Baustein kennt kein DOM; ihn nutzen
// die Erzeuger (tools/aufgaben/10-4-…) und der Prüfer (tools/pruefe-exponential10.mjs).
// Gleichungen in Texten werden mit Rechnerzahlen geprüft: „=“ genau, „≈“ auf die Stellen der rechten Seite.

const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹', TIEF = '₀₁₂₃₄₅₆₇₈₉';
const ausHoch = (t) => { const [z, n] = t.split('⁄').map((x) => Number([...x].map((c) => (c === '⁻' ? '-' : HOCH.indexOf(c))).join(''))); return n ? z / n : z; };
const ausTief = (t) => Number([...t].map((c) => TIEF.indexOf(c)).join(''));

const zerlege = (text) => {
  const t = String(text).replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '').replace(/[\s\u00a0\u202f]/g, '').replace(/[-‐‑–—]/g, '−').replace(/[*×⋅]/g, '·').replace(/÷/g, ':');
  const z = t.match(/log[₀-₉]*|\d+(?:,\d+)?(?:⁄\d+)?|⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?:⁄[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?|[√∛]|[+−·:()]/g) ?? [];
  return z.join('') === t && z.length ? z : null;
};
const istHoch = (c) => c != null && /^⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(c);

// Wert eines Ausdrucks oder NaN.
export function rechne(text) {
  const z = zerlege(text);
  if (!z) return NaN;
  let i = 0;
  const atom = () => {
    const c = z[i];
    if (c === '(') { i++; const a = summe(); if (z[i++] !== ')') return NaN; return a; }
    if (/^\d/.test(c ?? '')) { i++; const [zahl, nenner] = c.split('⁄'); const x = Number(zahl.replace(',', '.')); return nenner ? x / Number(nenner) : x; }
    if (c === '√') { i++; const a = potenz(); return a >= 0 ? Math.sqrt(a) : NaN; }
    if (c === '∛') { i++; return Math.cbrt(potenz()); }
    // n-te Wurzel: Der hochgestellte Wurzelexponent steht direkt vor dem Wurzelzeichen.
    if (istHoch(c) && z[i + 1] === '√') { const n = ausHoch(c); i += 2; const a = potenz(); return a >= 0 && n > 0 ? a ** (1 / n) : NaN; }
    if (/^log/.test(c ?? '')) {
      i++;
      const basis = c.length > 3 ? ausTief(c.slice(3)) : 10;
      if (z[i] !== '(') return NaN;
      const a = atom();
      return a > 0 && basis > 0 && basis !== 1 ? Math.log(a) / Math.log(basis) : NaN;
    }
    return NaN;
  };
  const potenz = () => {
    let b = atom();
    while (istHoch(z[i]) && z[i + 1] !== '√') b **= ausHoch(z[i++]);
    return b;
  };
  const faktor = () => {
    if (z[i] === '−') { i++; return -faktor(); }
    if (z[i] === '+') { i++; return faktor(); }
    return potenz();
  };
  const produkt = () => {
    let l = faktor();
    while (z[i] === '·' || z[i] === ':') { const art = z[i++], r = faktor(); l = art === '·' ? l * r : l / r; }
    return l;
  };
  function summe() {
    let l = produkt();
    while (z[i] === '+' || z[i] === '−') { const art = z[i++], r = produkt(); l = art === '+' ? l + r : l - r; }
    return l;
  }
  const w = summe();
  return i === z.length && Number.isFinite(w) ? w : NaN;
}

// Auf st Stellen nach dem Komma gerundet (kaufmännisch, ohne Rechnerfehler bei ,x5).
export const runde = (x, st = 1) => (Number.isFinite(x) ? Math.round(x * 10 ** st + 1e-7 * Math.sign(x)) / 10 ** st : NaN);

// ---------- Gleichungen in Texten ----------
// Einheiten fallen weg, dann wird jede Stelle mit „ = “ oder „ ≈ “ einzeln geprüft. Links gilt das längste lesbare Stück vor dem Zeichen,
// rechts das längste lesbare Stück danach (getrennt an Leerzeichen). Ist eine Seite nicht lesbar (Variable, Wort), wird nicht geprüft.
const EINHEITEN = /(\d|[⁰¹²³⁴⁵⁶⁷⁸⁹)])[ \u00a0\u202f]?(?:€|%|Euro|Cent|Mio\.|Jahren?|Tagen?|Monaten?|Stunden?|Minuten|mg|kg|g|cm|mm|km|m|l|°C|Bq|h)(?![a-zäöüA-ZÄÖÜ])/g;
const endeOhneSatzzeichen = (t) => { let s = t.replace(/[.,;:!?“]+$/, ''); while (/\)$/.test(s) && (s.match(/\)/g) ?? []).length > (s.match(/\(/g) ?? []).length) s = s.slice(0, -1).replace(/[.,;:!?“]+$/, ''); return s; };
export function expGleichungen(text) {
  const ergebnis = [];
  for (const zeile of String(text ?? '').split('\n')) {
    let t = zeile, vorher;
    do { vorher = t; t = t.replace(EINHEITEN, '$1'); } while (t !== vorher);
    // Tausenderlücken schließen, damit „12 000“ ein Stück bleibt.
    t = t.replace(/(?<=\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '');
    const marken = [...t.matchAll(/ (=|≈) /g)];
    marken.forEach((m, k) => {
      const vorne = t.slice(k ? marken[k - 1].index + 3 : 0, m.index), hinten = t.slice(m.index + 3, k + 1 < marken.length ? marken[k + 1].index : t.length);
      const w1 = vorne.split(' '), w2 = hinten.split(' ');
      let links = null, rechts = null, ia = -1, ib = -1;
      const satz = (w) => /[^\s][.,;:!?]$/.test(w) && !/^[+−·:]$/.test(w), op = (w) => w != null && /^[+−·:]$/.test(w);
      for (let a = 0; a < w1.length && links == null; a++) { const s = w1.slice(a).join(' ').replace(/^[„(]+(?![^()]*\))/, ''); if (s && !w1.slice(a).some(satz) && Number.isFinite(rechne(s))) { links = s; ia = a; } }
      for (let b = w2.length; b > 0 && rechts == null; b--) { if (op(w2[b - 1])) continue; const s = endeOhneSatzzeichen(w2.slice(0, b).join(' ')); if (s && !w2.slice(0, b - 1).some(satz) && Number.isFinite(rechne(s))) { rechts = s; ib = b; } }
      if (links == null || rechts == null) return;
      // Ein Rechenzeichen direkt neben dem Stück heißt: Die Seite ist länger und nicht lesbar (Variable, Wort).
      if ((ia > 0 && op(w1[ia - 1])) || op(w1[ia])) return;
      if (op(w2[ib]) && !satz(w2[ib - 1])) return;
      const ganz = `${links} ${m[1]} ${rechts}`;
      const l = rechne(links), r = rechne(rechts);
      let ok;
      if (m[1] === '=') ok = Math.abs(l - r) <= 1e-9 * Math.max(1, Math.abs(r));
      else { const stellen = (rechts.match(/,(\d+)\s*$/)?.[1] ?? '').length; ok = Math.abs(l - r) <= 0.5 * 10 ** -stellen + 1e-9; }
      ergebnis.push({ ganz, seiten: [links, rechts], ok, groesse: true });
    });
  }
  return ergebnis;
}
