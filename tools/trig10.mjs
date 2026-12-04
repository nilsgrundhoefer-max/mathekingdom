// Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086): Rechnen mit Sinus, Kosinus und Tangens wie auf dem Taschenrechner (Gradmaß).
// Gelesen werden Zahlen mit Komma („3,5“, „12 000“), Brüche „3⁄4“, + − · :, Klammern, Hochzahlen ² und ³, „√“ (vor einer Zahl oder
// Klammer), „∛“, „π“, das Gradzeichen hinter einer Zahl (es ändert nichts) und die Funktionen sin, cos, tan und sin⁻¹, cos⁻¹, tan⁻¹.
// Eine Funktion wirkt auf das, was direkt dahinter steht: „8 · sin 35°“ ist 8 · sin(35°), „sin(90° − 35°)“ rechnet die Klammer zuerst.
// Die Umkehrfunktionen liefern Grad. Der Baustein kennt kein DOM; ihn nutzen die Erzeuger (tools/aufgaben/10-1-…) und der Prüfer
// (tools/pruefe-trig10.mjs). Gleichungen in Texten werden mit Rechnerzahlen geprüft: „=“ genau, „≈“ auf die Stellen der rechten Seite.

const RAD = Math.PI / 180;
export const sinG = (g) => Math.sin(g * RAD);
export const cosG = (g) => Math.cos(g * RAD);
export const tanG = (g) => Math.tan(g * RAD);
export const asinG = (x) => Math.asin(x) / RAD;
export const acosG = (x) => Math.acos(x) / RAD;
export const atanG = (x) => Math.atan(x) / RAD;
const FUNKTIONEN = { sin: sinG, cos: cosG, tan: tanG, 'sin⁻¹': asinG, 'cos⁻¹': acosG, 'tan⁻¹': atanG };

const zerlege = (text) => {
  const t = String(text).replace(/(?<=\d)[  ](?=\d{3}(?!\d))/g, '').replace(/[\s  ]/g, '').replace(/[-‐‑–—]/g, '−').replace(/[*×⋅]/g, '·').replace(/÷/g, ':');
  const z = t.match(/(?:sin|cos|tan)(?:⁻¹)?|\d+(?:,\d+)?(?:⁄\d+)?|[²³]|[√∛π°]|[+−·:()]/g) ?? [];
  return z.join('') === t && z.length ? z : null;
};
// Wert eines Ausdrucks oder NaN.
export function rechne(text, pi = Math.PI) {
  const z = zerlege(text);
  if (!z) return NaN;
  let i = 0;
  const atom = () => {
    const c = z[i];
    if (c === '(') { i++; const a = summe(); if (z[i++] !== ')') return NaN; return a; }
    if (c === 'π') { i++; return pi; }
    if (/^\d/.test(c ?? '')) {
      i++;
      const [zahl, nenner] = c.split('⁄');
      const x = Number(zahl.replace(',', '.'));
      if (z[i] === '°') i++;
      return nenner ? x / Number(nenner) : x;
    }
    if (c === '√') { i++; const a = potenz(); return a >= 0 ? Math.sqrt(a) : NaN; }
    if (c === '∛') { i++; const a = potenz(); return Math.cbrt(a); }
    if (FUNKTIONEN[c]) { i++; const a = potenz(); return FUNKTIONEN[c](a); }
    return NaN;
  };
  const potenz = () => {
    let b = atom();
    while (z[i] === '²' || z[i] === '³') b **= z[i++] === '²' ? 2 : 3;
    if (z[i] === '°') i++;
    return b;
  };
  const faktor = () => {
    if (z[i] === '−') { i++; return -faktor(); }
    if (z[i] === '+') { i++; return faktor(); }
    let a = potenz();
    // Nebeneinander: 2√3, 3(4 + 1), 2 sin 30°.
    while (Number.isFinite(a) && (z[i] === '√' || z[i] === '∛' || z[i] === '(' || z[i] === 'π' || FUNKTIONEN[z[i]])) a *= potenz();
    return a;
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
// Zahl als Text mit Komma und echtem Minus.
export const kommaText = (x) => `${x < 0 ? '−' : ''}${String(Math.abs(x)).replace('.', ',')}`;

// ---------- Gleichungen in Texten ----------
// Einheiten fallen weg, dann wird jede Stelle mit „ = “ oder „ ≈ “ einzeln geprüft. Links gilt das längste lesbare Stück vor dem Zeichen,
// rechts das längste lesbare Stück danach (getrennt an Leerzeichen). Ist eine Seite nicht lesbar (Variable, Wort), wird nicht geprüft.
const EINHEITEN = /(\d|°|²|³)\s?(?:mm|cm|dm|km|m|kg|g|ml|l|Kästchen|FE|€|Euro)(?:²|³)?(?![a-zäöüA-Z])/g;
// pis: Werte für π, mit denen eine Gleichung stimmen darf (Klasse 10 Kapitel 3: π-Taste oder 3,14).
// Satzzeichen am Ende fallen weg; eine schließende Klammer nur, wenn sie zu keiner öffnenden gehört („(siehe 3 · 4 = 12)“).
const endeOhneSatzzeichen = (t) => { let s = t.replace(/[.,;:!?“]+$/, ''); while (/\)$/.test(s) && (s.match(/\)/g) ?? []).length > (s.match(/\(/g) ?? []).length) s = s.slice(0, -1).replace(/[.,;:!?“]+$/, ''); return s; };
export function trigGleichungen(text, pis = [Math.PI]) {
  const t = String(text ?? '').replace(EINHEITEN, '$1').replace(/\n/g, ' ');
  const ergebnis = [];
  const marken = [...t.matchAll(/ (=|≈) /g)];
  marken.forEach((m, k) => {
    const vorne = t.slice(k ? marken[k - 1].index + 3 : 0, m.index), hinten = t.slice(m.index + 3, k + 1 < marken.length ? marken[k + 1].index : t.length);
    const w1 = vorne.split(' '), w2 = hinten.split(' ');
    let links = null, rechts = null;
    // Satzzeichen am Wort („60°:“, „cm,“) trennen; ein Rechenzeichen direkt neben dem Stück heißt: Die Seite ist länger und nicht lesbar.
    const satz = (w) => /[^\s][.,;:!?]$/.test(w) && !/^[+−·:]$/.test(w), op = (w) => w != null && /^[+−·:]/.test(w);
    let ia = -1;
    for (let a = 0; a < w1.length && links == null; a++) { const s = w1.slice(a).join(' ').replace(/^[„(]+/, ''); if (s && !w1.slice(a).some(satz) && Number.isFinite(rechne(s)) && !/^[(]/.test(w1[a])) { links = s; ia = a; } }
    let ib = -1;
    for (let b = w2.length; b > 0 && rechts == null; b--) { if (op(w2[b - 1]) && w2[b - 1].length === 1) continue; const s = endeOhneSatzzeichen(w2.slice(0, b).join(' ')); if (s && !w2.slice(0, b - 1).some(satz) && Number.isFinite(rechne(s))) { rechts = s; ib = b; } }
    if (links != null && ia > 0 && op(w1[ia - 1])) return;
    if (rechts != null && op(w2[ib]) && !satz(w2[ib - 1])) return;
    // Ein Wort direkt vor der linken Seite, das kein Zahlwort ist (zum Beispiel „x“, „AB“, „α“): Teil eines Terms, nicht prüfen.
    if (links == null || rechts == null) return;
    const davor = vorne.slice(0, vorne.length - links.length).trimEnd();
    if (/[A-Za-zÄÖÜäöüßα-ω̅_]$/.test(davor) && !/\b(?:ist|und|oder|also|gilt|denn|rechnet|dann|sind|Kontrollwert|ungefähr|etwa|nur|aus|mit|als)$/.test(davor)) return;
    const ganz = `${links} ${m[1]} ${rechts}`;
    const ok = pis.some((pi) => {
      const l = rechne(links, pi), r = rechne(rechts, pi);
      if (m[1] === '=') return Math.abs(l - r) <= 1e-9 * Math.max(1, Math.abs(r));
      const stellen = (rechts.split(',')[1] ?? '').replace(/\D/g, '').length; return Math.abs(l - r) <= 0.5 * 10 ** -stellen + 1e-9;
    });
    ergebnis.push({ ganz, seiten: [links, rechts], ok });
  });
  return ergebnis;
}
