// Kleine Helfer zum Aufbau der Oberfläche ohne Bibliothek.

function setze(el, attribute) {
  for (const [name, wert] of Object.entries(attribute ?? {})) {
    if (wert == null || wert === false) continue;
    if (name.startsWith('on')) el.addEventListener(name.slice(2), wert);
    else if (name === 'class') el.setAttribute('class', wert);
    else if (name in el && !(el instanceof SVGElement)) el[name] = wert;
    else el.setAttribute(name, wert === true ? '' : wert);
  }
}
// Kapitel 9 (ADR 0036): Ein Bruch im Text („3⁄4“, gemischt „1 3⁄4“ mit schmalem Leerzeichen) wird gestapelt gezeichnet,
// Zähler über Nenner mit waagerechtem Bruchstrich. In Auswahllisten (option) und in Zeichnungen bleibt er Text.
// Klasse 7 (ADR 0043): Ein Vorzeichen direkt vor dem Bruch („−3⁄4“, „(−1 1⁄2)“) bleibt in derselben Zeile wie der Bruch.
const BRUCH = /([(]?[−+])?(?:(\d+|▢|\?)\u202f)?(\d+|▢|\?)\u2044(\d+|▢|\?)([?.!,:;“”)]*)/g;
// Klasse 8 (ADR 0068): Ein Bruchterm steht in geschweiften Klammern („{3⁄2x}“, „{100⁄x + 2}“). Zähler und Nenner dürfen Terme sein.
const TERMBRUCH = /\{([^{}\u2044]+)\u2044([^{}\u2044]+)\}/;
export const ohneTermbruch = (text) => String(text).replace(new RegExp(TERMBRUCH, 'g'), (_, z, n) => `${/[ +−]/.test(z.trim().slice(1)) ? `(${z})` : z} : ${/^\d+$|^[a-z]$/.test(n.trim()) ? n : `(${n})`}`);
// Im Text steht der Bruchterm ohne Leerzeichen („{100⁄x+2}“), damit er beim Umbruch nie zerfällt. Gezeichnet wird er mit Luft um + und −.
const luft = (t) => t.trim().replace(/(?<=.)([+−])/g, '\u2009$1\u2009');
export function mitBruch(text) {
  if (TERMBRUCH.test(text)) {
    return text.split(new RegExp(`(${TERMBRUCH.source.replace(/\((?!\?)/g, '(?:')})`)).flatMap((stueck) => {
      const m = stueck.match(new RegExp(`^${TERMBRUCH.source}$`));
      if (!m) return stueck.includes('\u2044') ? mitBruch(stueck) : stueck ? [stueck] : [];
      const bruch = document.createElement('span');
      bruch.className = 'bruch termbruch'; bruch.setAttribute('role', 'img'); bruch.setAttribute('aria-label', `Bruch: ${m[1]} durch ${m[2]}`);
      const z = document.createElement('span'); z.className = 'bz'; z.textContent = luft(m[1]);
      const n = document.createElement('span'); n.className = 'bn'; n.textContent = luft(m[2]);
      bruch.append(z, n);
      return [bruch];
    });
  }
  const teile = [];
  let ende = 0;
  for (const m of text.matchAll(BRUCH)) {
    if (m.index > ende) teile.push(text.slice(ende, m.index));
    const bruch = document.createElement('span');
    bruch.className = 'bruch'; bruch.setAttribute('role', 'img'); bruch.setAttribute('aria-label', `${m[1]?.includes('−') ? 'minus ' : ''}${m[2] ? `${m[2]} und ` : ''}${m[3]} durch ${m[4]}`);
    const z = document.createElement('span'); z.className = 'bz'; z.textContent = m[3];
    const n = document.createElement('span'); n.className = 'bn'; n.textContent = m[4];
    bruch.append(z, n);
    let stueck = bruch;
    if (m[2]) { stueck = document.createElement('span'); stueck.className = 'gemischt'; stueck.append(m[2], bruch); }
    // Ein Satzzeichen direkt nach dem Bruch bleibt in derselben Zeile wie der Bruch.
    if (m[5] || m[1]) { const satz = document.createElement('span'); satz.className = m[1] ? 'bruchsatz vorzeichenbruch' : 'bruchsatz'; satz.append(m[1] ?? '', stueck, m[5] ?? ''); stueck = satz; }
    teile.push(stueck);
    ende = m.index + m[0].length;
  }
  if (ende < text.length) teile.push(text.slice(ende));
  return teile;
}
// Klasse 6, Kapitel 4 (ADR 0047): Über den Ziffern der Periode steht ein Strich (im Text U+0305 nach jeder Ziffer: „0,16̅“).
// Gezeichnet wird er als Überstrich über den Ziffern, damit er in jeder Schrift gleich aussieht.
// Klasse 10, Kapitel 1 (ADR 0086): Ab M steht eine Strecke wie in der Prüfung mit Überstrich über den Großbuchstaben („A̅B̅“).
// Klasse 9 (ADR 0105): auch Strecken mit Strich (′) wie „A̅′̅B̅′̅“; der Überstrich läuft durchgehend über die ganze Strecke.
const PERIODE = /((?:[\dA-Z]\u0305(?:′\u0305)?)+)/;
export function mitPeriode(text) {
  return text.split(PERIODE).filter((t) => t !== '').map((t, i) => (PERIODE.test(t) && /^(?:[\dA-Z]\u0305(?:′\u0305)?)+$/.test(t)
    ? Object.assign(document.createElement('span'), { className: 'periode', textContent: t.replace(/\u0305/g, '') }) : t));
}
// Version 0.65: Ein Index im Text („h_c“, die Höhe auf c) wird tiefgestellt gezeichnet. In Auswahllisten und Zeichnungen bleibt er Text.
const INDEX = /(?<![A-Za-zÄÖÜäöüß0-9_])([A-Za-zα-ω])_([a-zK0-9])(?![A-Za-zÄÖÜäöüß0-9_])/g;
function svgIndex(text) {
  const teile = [];
  let ende = 0;
  for (const m of text.matchAll(INDEX)) {
    teile.push(text.slice(ende, m.index) + m[1]);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    t.setAttribute('dy', '0.3em'); t.setAttribute('font-size', '0.75em'); t.textContent = m[2];
    const zurueck = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    zurueck.setAttribute('dy', '-0.3em'); zurueck.textContent = '\u200b';
    teile.push(t, zurueck);
    ende = m.index + m[0].length;
  }
  teile.push(text.slice(ende));
  return teile.filter((x) => x !== '');
}
export function mitIndex(text) {
  const teile = [];
  let ende = 0;
  for (const m of text.matchAll(INDEX)) {
    teile.push(text.slice(ende, m.index) + m[1]);
    teile.push(Object.assign(document.createElement('sub'), { textContent: m[2] }));
    ende = m.index + m[0].length;
  }
  if (ende < text.length) teile.push(text.slice(ende));
  return teile.filter((t) => t !== '');
}
// Klasse 9 (ADR 0078): Eine Wurzel im Text („√50“, „√0,49“, „√(9⁄16)“, „∛27“, „⁵√32“) bekommt einen Strich über dem Radikanden,
// wie im Heft. Der Radikand ist eine Zahl, ein Bruch, eine Variable oder eine Klammer; die Klammer wird durch den Strich ersetzt.
// Die Hochzahl vor „√“ (oder ∛, ∜) ist der Wurzelexponent und steht klein links oben. In Auswahllisten und Zeichnungen bleibt sie Text.
// Klasse 9, Kapitel 2 (ADR 0079): Im Radikanden darf eine Klammer stehen, wie in der Lösungsformel „√(({p⁄2})² − q)“.
const WURZEL = /([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([√∛∜])(\d+⁄\d+|\d+(?:,\d+)?|\((?:[^()]|\([^()]*\))*\)|[a-z])/g;
const HOCHZIFFERN = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function mitWurzel(text) {
  const teile = [];
  let ende = 0;
  for (const m of text.matchAll(WURZEL)) {
    if (m.index > ende) teile.push(text.slice(ende, m.index));
    const index = m[2] === '∛' ? '3' : m[2] === '∜' ? '4' : [...m[1]].map((c) => HOCHZIFFERN.indexOf(c)).join('');
    const innen = m[3].startsWith('(') ? m[3].slice(1, -1) : m[3];
    const w = h('span', { class: 'wurzel', role: 'img', 'aria-label': `${index ? `${index}-te ` : ''}Wurzel aus ${innen}` },
      index && h('span', { class: 'wurzelindex' }, index), h('span', { class: 'wurzelzeichen' }, '√'), h('span', { class: 'radikand' }, innen));
    teile.push(w);
    ende = m.index + m[0].length;
  }
  if (ende < text.length) teile.push(text.slice(ende));
  return teile;
}
// Klasse 10, Kapitel 2 (ADR 0087): Ein Bruch als Exponent steht im Text in Hochschrift mit Bruchstrich („8¹⁄³“, „x⁻²⁄³“).
// Gezeichnet wird er als kleiner gestapelter Bruch oben. In Auswahllisten (option) und in Zeichnungen bleibt er Text.
const HOCHBRUCH = /(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐᵏ]+)⁄([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐᵏ]+)/g;
const TIEFZEICHEN = { 'ⁿ': 'n', 'ᵐ': 'm', 'ᵏ': 'k' };
const tief = (t) => [...t].map((c) => TIEFZEICHEN[c] ?? String(HOCHZIFFERN.indexOf(c))).join('');
export function mitHochbruch(text) {
  const teile = [];
  let ende = 0;
  for (const m of text.matchAll(HOCHBRUCH)) {
    if (m.index > ende) teile.push(text.slice(ende, m.index));
    const bruch = document.createElement('span');
    bruch.className = 'bruch';
    const z = document.createElement('span'); z.className = 'bz'; z.textContent = tief(m[2]);
    const n = document.createElement('span'); n.className = 'bn'; n.textContent = tief(m[3]);
    bruch.append(z, n);
    const sup = document.createElement('sup');
    sup.className = 'hochbruch'; sup.setAttribute('role', 'img'); sup.setAttribute('aria-label', `hoch ${m[1] ? 'minus ' : ''}${tief(m[2])} durch ${tief(m[3])}`);
    sup.append(m[1] ? '−' : '', bruch);
    teile.push(sup);
    ende = m.index + m[0].length;
  }
  if (ende < text.length) teile.push(text.slice(ende));
  return teile;
}
// Klasse 10, Kapitel 2 (ADR 0087): Ein Bruchterm mit einer Wurzel im Zähler oder Nenner („{1⁄∛(x²)}“, „{x⁄√x}“) wird zuerst als Bruch
// gezeichnet und die Wurzel darin. Sonst würde die Wurzel den Bruchterm zerschneiden.
const TERMBRUCH_WURZEL = /\{([^{}\u2044]+)\u2044([^{}\u2044]+)\}/g;
function termbruchMitWurzel(text) {
  for (const m of text.matchAll(TERMBRUCH_WURZEL)) if (/[√∛∜]/.test(m[0])) return m;
  return null;
}
function fuelle(el, kinder) {
  const stapeln = !(el instanceof SVGElement) && el.tagName !== 'OPTION';
  for (let k of kinder.flat(Infinity)) if (k != null && k !== false) {
    if (stapeln && typeof k === 'string' && k.includes('{') && /[√∛∜]/.test(k)) {
      const m = termbruchMitWurzel(k);
      if (m) {
        const bruch = document.createElement('span');
        bruch.className = 'bruch termbruch'; bruch.setAttribute('role', 'img'); bruch.setAttribute('aria-label', `Bruch: ${m[1]} durch ${m[2]}`);
        const z = document.createElement('span'); z.className = 'bz'; fuelle(z, [luft(m[1])]);
        const n = document.createElement('span'); n.className = 'bn'; fuelle(n, [luft(m[2])]);
        bruch.append(z, n);
        if (m.index > 0) fuelle(el, [k.slice(0, m.index)]);
        el.append(bruch);
        if (m.index + m[0].length < k.length) fuelle(el, [k.slice(m.index + m[0].length)]);
        continue;
      }
    }
    if (stapeln && typeof k === 'string' && k.includes('\u2044') && k.match(HOCHBRUCH)) { for (const x of mitHochbruch(k)) fuelle(el, [x]); continue; }
    if (stapeln && typeof k === 'string' && /[√∛∜]/.test(k) && k.match(WURZEL)) { for (const x of mitWurzel(k)) fuelle(el, [x]); continue; }
    if (!stapeln && typeof k === 'string' && k.includes('{') && k.includes('\u2044')) k = ohneTermbruch(k);
    // Version 0.114 (ADR 0097, Audit 8–10 S018): Im Bild steht der Index tiefgestellt wie im Text (h_K als h mit kleinem K), nicht als „hK“.
    if (!stapeln && typeof k === 'string' && k.includes('_') && el instanceof SVGElement && (el.tagName === 'text' || el.tagName === 'tspan')) { el.append(...svgIndex(k)); continue; }
    if (!stapeln && typeof k === 'string' && k.includes('_')) { el.append(k.replace(INDEX, '$1$2')); continue; }
    const stuecke = stapeln && typeof k === 'string' && k.includes('\u2044') ? mitBruch(k) : [k];
    for (const x of stuecke) {
      const mitStrich = stapeln && typeof x === 'string' && x.includes('\u0305') ? mitPeriode(x) : [x];
      for (const y of mitStrich) if (stapeln && typeof y === 'string' && y.includes('_')) el.append(...mitIndex(y)); else el.append(y);
    }
  }
  return el;
}
export function h(tag, attribute, ...kinder) {
  const el = document.createElement(tag);
  setze(el, attribute);
  return fuelle(el, kinder);
}
export function s(tag, attribute, ...kinder) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  setze(el, attribute);
  return fuelle(el, kinder);
}
export const mische = (liste) => {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
