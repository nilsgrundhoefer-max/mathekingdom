// Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061): die Eingabe für Terme und vier Bilder.
// Grilling mit Nils, 2026-11-30:
// - Streckenbild: Strecken der Länge x und Zahlen liegen hintereinander (zusammenfassen, Klammern),
// - Rechteckbild: 3 · (x + 4) als Rechteck aus zwei Teilen (multiplizieren, ausmultiplizieren),
// - Plattenrand: ein Beet mit einem Rand aus Platten (Terme aufstellen, zwei Terme zu einer Figur),
// - Figur mit Variablen an den Seiten (Umfang).
// Jede Strecke mit derselben Variable ist gleich lang gezeichnet. Wie lang x wirklich ist, verrät das Bild nicht.
import { h, s } from './dom.js';
import { saeubereTerm } from './term.js';
import { saeuberePotenz } from './potenz.js';

const Z = (x) => Math.round(x * 100) / 100;
const FARBE = { var: '#f6d7a7', var2: '#d6ecd2', zahl: '#cfe3f5' };
// Breite eines Textes in Pixeln, geschätzt (15 Pixel Schrift).
const breit = (t) => 8.6 * String(t ?? '').length;

// ---------- Eingabe ----------
// Ein Textfeld und eine Tastenleiste mit den Variablen der Aufgabe und den Zeichen, die auf der Tastatur schwer zu finden sind.
// Getippt gilt auch „-“ für „−“, „*“ für „·“, „/“ für „:“ und „^2“ für „²“.
export function termEingabe(auf, letzte, gesperrt) {
  // Klasse 10 Kapitel 2 (ADR 0087): `form: 'potenz'` gibt die Taste „xʸ“. Sie schreibt „^“; die Ziffern danach stehen als Exponent oben.
  const potenz = auf.form === 'potenz';
  const feld = h('input', { name: 'term', class: 'termfeld', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, size: 20, disabled: gesperrt, value: letzte ?? '', 'aria-label': 'Dein Term',
    oninput: (e) => { const f = e.target, neu = potenz ? saeuberePotenz(f.value) : saeubereTerm(f.value, auf.form === 'formel'); if (neu !== f.value) { const ende = f.value.length - (f.selectionStart ?? f.value.length); f.value = neu; const p = Math.max(0, neu.length - ende); f.setSelectionRange?.(p, p); } } });
  const setze = (t) => { const a = feld.selectionStart ?? feld.value.length, b = feld.selectionEnd ?? a; feld.value = feld.value.slice(0, a) + t + feld.value.slice(b); const p = a + t.length; feld.focus(); feld.setSelectionRange?.(p, p); };
  const loesche = () => { const a = feld.selectionStart ?? feld.value.length, b = feld.selectionEnd ?? a; const von = a === b ? Math.max(0, a - 1) : a; feld.value = feld.value.slice(0, von) + feld.value.slice(b); feld.focus(); feld.setSelectionRange?.(von, von); };
  const knopf = (text, tue, label, klasse = '') => h('button', { type: 'button', class: `schlicht zeichentaste termtaste${klasse}`, disabled: gesperrt, 'aria-label': label, onclick: tue }, text);
  const NAME = { '+': 'plus', '−': 'minus', '·': 'mal', ':': 'geteilt', '(': 'Klammer auf', ')': 'Klammer zu', '²': 'hoch zwei', '³': 'hoch drei', '√': 'Wurzel' };
  // Klasse 9 (ADR 0078): `wurzel: true` gibt die Taste „√“. Sie gilt für das Zeichen direkt dahinter: 5√2, √(x + 1).
  const zeichen = potenz ? ['·', ':', '(', ')', '−', ...(auf.wurzel ? ['√'] : [])] : ['+', '−', '·', ':', '(', ')', ...(auf.hoch ? ['²'] : []), ...(auf.hoch === 3 ? ['³'] : []), ...(auf.wurzel ? ['√'] : [])];
  const tippe = (t) => { setze(t); feld.dispatchEvent(new Event('input', { bubbles: true })); };
  return h('div', { class: 'zeicheneingabe termeingabe' },
    h('span', { class: 'zahlfeld' }, auf.vor && h('span', { class: 'termvor' }, auf.vor), feld),
    h('div', { class: 'zeichentasten', role: 'group', 'aria-label': 'Zeichen eintippen' },
      (auf.variablen ?? ['x']).map((v) => knopf(v, () => setze(v), `Variable ${v}`, ' variable')),
      zeichen.map((t) => knopf(t, () => setze(t), `Zeichen ${NAME[t]}`)),
      potenz && knopf('xʸ', () => tippe('^'), 'Exponent: Die nächsten Ziffern stehen oben', ' hochtaste'),
      // Version 0.113 (ADR 0097, Audit 8–10 S006): Für den Bruch als Exponent gibt es die Taste „/“; „:“ geht dort auch.
      potenz && auf.hochbruch && knopf('/', () => tippe('/'), 'Bruchstrich im Exponenten'),
      knopf('⌫', loesche, 'Letztes Zeichen löschen')),
    potenz && h('p', { class: 'klein termhinweis' }, auf.hochbruch
      ? 'Exponent: Tippe xʸ und dann die Zahl, zum Beispiel xʸ −3. Ein Bruch als Exponent steht in Klammern: xʸ ( 1 / 2 ).'
      : 'Exponent: Tippe xʸ und dann die Zahl, zum Beispiel xʸ 7 oder xʸ −3.'));
}
export const liesTermEingabe = (formular) => { const v = formular.elements.term?.value.trim() ?? ''; return { eingabe: v, leer: !v }; };

// ---------- Streckenbild ----------
// b: { reihen: [{ name?, stuecke: [{ t, l, art: 'var' | 'var2' | 'zahl', weg? }], gesamt? }] }
// `l` ist die gezeichnete Länge in Einheiten, `gesamt` die Beschriftung der Klammer unter der Reihe („?“ oder ein Term).
export const streckenText = (b) => b.reihen.map((r) => `${r.name ? `${r.name}: ` : ''}${r.stuecke.map((x) => (x.weg ? `${x.t} (weggenommen)` : x.t)).join(', ')}${r.gesamt ? `, zusammen ${r.gesamt === '?' ? 'gesucht' : r.gesamt}` : ''}`).join('; ');
function streckenBild(b) {
  const links = Math.max(14, ...b.reihen.map((r) => (r.name ? breit(r.name) + 22 : 14))), rechts = 14, hoch = 36, platz = 440;
  const laenge = Math.max(...b.reihen.map((r) => r.stuecke.reduce((n, x) => n + x.l, 0)));
  const u = Math.max(12, Math.min(46, platz / laenge));
  const B = links + laenge * u + rechts, zeile = (r) => hoch + (r.gesamt ? 40 : 14);
  const H = 10 + b.reihen.reduce((n, r) => n + zeile(r), 0);
  const svg = s('svg', { class: 'termbild streckenbild', viewBox: `0 0 ${Z(B)} ${H}`, role: 'img', 'aria-label': `Streckenbild: ${streckenText(b)}` });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  let y = 10;
  for (const r of b.reihen) {
    if (r.name) svg.append(s('text', { x: links - 12, y: y + hoch / 2 + 5, 'text-anchor': 'end', class: 'bildtext reihenname' }, r.name));
    let x = links;
    for (const st of r.stuecke) {
      const w = st.l * u;
      svg.append(s('rect', { x: Z(x), y, width: Z(w), height: hoch, class: `stueck ${st.art ?? 'var'}${st.weg ? ' weg' : ''}`, fill: st.weg ? '#ece8df' : FARBE[st.art ?? 'var'] }));
      if (st.weg) svg.append(s('line', { x1: Z(x + 4), y1: y + hoch - 4, x2: Z(x + w - 4), y2: y + 4, class: 'wegstrich' }));
      svg.append(s('text', { x: Z(x + w / 2), y: y + hoch / 2 + 5, 'text-anchor': 'middle', class: 'stuecktext' }, st.t));
      x += w;
    }
    if (r.gesamt) {
      const y0 = y + hoch + 7, x1 = x;
      svg.append(s('path', { d: `M${links} ${y0} v7 H${Z(x1)} v-7`, class: 'klammerlinie' }),
        s('text', { x: Z((links + x1) / 2), y: y0 + 25, 'text-anchor': 'middle', class: `masszahl${r.gesamt === '?' ? ' frage' : ''}` }, r.gesamt));
    }
    y += zeile(r);
  }
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

// ---------- Rechteckbild ----------
// b: { hoehe, teile: [{ t, l, art, innen? }] }: ein Rechteck mit der Höhe `hoehe`, zerlegt in Teile mit den Breiten `t`.
// `innen` ist der Flächeninhalt eines Teils als Text („3 · x“, „?“), `l` die gezeichnete Breite in Einheiten.
export const rechteckText = (b) => `Höhe ${b.hoehe}, ${b.teile.length === 1 ? 'Breite' : 'Breiten'} ${b.teile.map((t) => t.t).join(' und ')}${b.teile.some((t) => t.innen) ? `, Flächen ${b.teile.map((t) => (t.innen === '?' ? 'gesucht' : t.innen ?? 'ohne Angabe')).join(' und ')}` : ''}`;
function rechteckBild(b) {
  const links = Math.max(40, breit(b.hoehe) + 26), oben = 34, hoch = b.hoch ?? 92;
  const laenge = b.teile.reduce((n, t) => n + t.l, 0), u = Math.max(26, Math.min(64, 360 / laenge));
  const B = links + laenge * u + 18, H = oben + hoch + 14;
  const svg = s('svg', { class: 'termbild rechteckbild', viewBox: `0 0 ${Z(B)} ${H}`, role: 'img', 'aria-label': `Rechteck: ${rechteckText(b)}` });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  let x = links;
  for (const t of b.teile) {
    const w = t.l * u;
    svg.append(s('rect', { x: Z(x), y: oben, width: Z(w), height: hoch, class: `stueck ${t.art ?? 'var'}`, fill: FARBE[t.art ?? 'var'] }),
      s('text', { x: Z(x + w / 2), y: oben - 10, 'text-anchor': 'middle', class: 'masszahl' }, t.t));
    if (t.innen) svg.append(s('text', { x: Z(x + w / 2), y: oben + hoch / 2 + 5, 'text-anchor': 'middle', class: `stuecktext${t.innen === '?' ? ' frage' : ''}` }, t.innen));
    x += w;
  }
  svg.append(s('rect', { x: links, y: oben, width: Z(laenge * u), height: hoch, class: 'umriss' }),
    s('text', { x: links - 10, y: oben + hoch / 2 + 5, 'text-anchor': 'end', class: 'masszahl' }, b.hoehe));
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

// ---------- Plattenrand ----------
// b: { innen, name, faerbung: 'keine' | 'ecken' | 'lang' }: ein quadratisches Beet mit `innen` Platten Seitenlänge und einem Rand aus Platten.
// `name` steht an der Seite des Beets („x“ oder eine Zahl). Die Färbung zeigt, wie gezählt wurde:
// 'ecken': vier Seiten und vier Eckplatten (4x + 4). 'lang': zwei lange Reihen mit Ecken und zwei kurze (2 · (x + 2) + 2x).
export const plattenAnzahl = (b) => 4 * b.innen + 4;
export const plattenText = (b) => `Quadratisches Beet mit der Seitenlänge ${b.name}, darum ein Rand aus Platten${b.faerbung === 'ecken' ? ', die vier Eckplatten sind dunkel' : b.faerbung === 'lang' ? ', oben und unten je eine lange Reihe mit den Ecken, links und rechts je eine kurze Reihe' : ''}`;
function plattenBild(b) {
  const n = b.innen + 2, k = Math.max(20, Math.min(30, Math.floor(200 / n))), links = 16, oben = 34;
  const B = links * 2 + n * k, H = oben + n * k + 12;
  const svg = s('svg', { class: 'termbild plattenbild', viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': plattenText(b) });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  svg.append(s('rect', { x: links + k, y: oben + k, width: b.innen * k, height: b.innen * k, class: 'beet' }));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const rand = i === 0 || j === 0 || i === n - 1 || j === n - 1, ecke = (i === 0 || i === n - 1) && (j === 0 || j === n - 1);
    if (!rand) continue;
    const art = b.faerbung === 'ecken' ? (ecke ? 'ecke' : 'seite') : b.faerbung === 'lang' ? (j === 0 || j === n - 1 ? 'lang' : 'kurz') : 'stein';
    svg.append(s('rect', { x: links + i * k + 1.5, y: oben + j * k + 1.5, width: k - 3, height: k - 3, rx: 3, class: `platte ${art}` }));
  }
  // Maßpfeil über dem Beet: Seitenlänge in Platten.
  const x0 = links + k, x1 = links + (n - 1) * k, y = oben - 10;
  svg.append(s('path', { d: `M${x0} ${y} H${x1} M${x0} ${y - 5} v10 M${x1} ${y - 5} v10`, class: 'klammerlinie' }),
    s('text', { x: (x0 + x1) / 2, y: y - 7, 'text-anchor': 'middle', class: 'masszahl' }, String(b.name)));
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

// ---------- Figur mit Variablen an den Seiten ----------
// b: { ecken: [[x, y], …], seiten: [Text oder null je Seite, beginnend mit der Seite von Ecke 0 nach Ecke 1] }. Die y-Achse zeigt nach oben.
// Die Figur ist eine Skizze: Gleiche Beschriftung heißt gleiche Länge, die Längen im Bild sind nicht maßstäblich.
export const figurText = (b) => `Figur mit ${b.ecken.length} Ecken, Seiten: ${b.seiten.filter(Boolean).join(', ')}`;
function variablenFigur(b) {
  const xs = b.ecken.map((p) => p[0]), ys = b.ecken.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), hh = Math.max(...ys) - Math.min(...ys), u = Math.min(300 / w, 150 / hh);
  const lang = Math.max(...b.seiten.map((t) => breit(t))), RX = 24 + lang, RY = 30;
  const B = w * u + 2 * RX, H = hh * u + 2 * RY + 20;
  const X = (x) => Z(RX + (x - Math.min(...xs)) * u), Y = (y) => Z(RY + (Math.max(...ys) - y) * u);
  const svg = s('svg', { class: 'termbild variablenfigur', viewBox: `0 0 ${Z(B)} ${Z(H)}`, role: 'img', 'aria-label': figurText(b) });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  svg.append(s('path', { d: `M${b.ecken.map((p) => `${X(p[0])} ${Y(p[1])}`).join(' L')} Z`, class: 'figurflaeche' }));
  // Umlaufsinn: Bei positiver Fläche (gegen den Uhrzeigersinn) zeigt die Normale (dy, −dx) nach außen.
  const flaeche = b.ecken.reduce((n, p, i) => { const q = b.ecken[(i + 1) % b.ecken.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0);
  b.ecken.forEach((p, i) => {
    const q = b.ecken[(i + 1) % b.ecken.length], t = b.seiten[i];
    if (!t) return;
    const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), v = flaeche > 0 ? 1 : -1;
    const nx = (v * dy) / l, ny = (-v * dx) / l, ab = 13 + Math.abs(nx) * (breit(t) / 2 + 2);
    svg.append(s('text', { x: Z((X(p[0]) + X(q[0])) / 2 + nx * ab), y: Z((Y(p[1]) + Y(q[1])) / 2 - ny * ab + 5), 'text-anchor': 'middle', class: 'masszahl' }, t));
  });
  svg.append(s('text', { x: Z(B / 2), y: Z(H - 6), 'text-anchor': 'middle', class: 'bildtext skizzenhinweis' }, 'Skizze, nicht maßstäblich'));
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

// ---------- Termfeld (Klasse 8, ADR 0068) ----------
// b: { oben: ['x', '3'], links: ['x', '5'], zellen?: [['x²', '3x'], ['5x', '?']] }: ein Rechteck mit der Breite x + 3 und der Höhe x + 5,
// zerlegt in vier Felder. So wird (x + 5) · (x + 3) Feld für Feld gerechnet; mit oben = links = ['a', 'b'] zeigt es die erste binomische Formel.
// Gleiche Beschriftung ist gleich lang gezeichnet. Wie lang x wirklich ist, verrät das Bild nicht.
export const feldmass = (t) => (/^\d+$/.test(t) ? Z(1.5 + 0.1 * Math.min(Number(t), 12)) : /\d/.test(t) ? 3.1 : 2.6);
export const termfeldText = (b) => `Rechteck aus ${b.oben.length * b.links.length} Feldern. Breite: ${b.oben.join(' und ')}. Höhe: ${b.links.join(' und ')}.${b.zellen ? ` Felder: ${b.zellen.flat().map((z) => (z === '?' ? 'gesucht' : z)).filter(Boolean).join(', ')}.` : ''}`;
function termfeldBild(b) {
  const u = 30, links = Math.max(40, ...b.links.map((t) => breit(t) + 26)), oben = 34;
  const bw = b.oben.map((t) => feldmass(t) * u), hh = b.links.map((t) => Math.max(1.5, feldmass(t) * 0.72) * u);
  const B = links + bw.reduce((n, x) => n + x, 0) + 18, H = oben + hh.reduce((n, x) => n + x, 0) + 14;
  const svg = s('svg', { class: 'termbild termfeld', viewBox: `0 0 ${Z(B)} ${Z(H)}`, role: 'img', 'aria-label': termfeldText(b) });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  const zahl = (t) => /^\d+$/.test(t);
  let y = oben;
  b.links.forEach((zt, i) => {
    let x = links;
    b.oben.forEach((st, j) => {
      const art = zahl(zt) && zahl(st) ? 'zahl' : zahl(zt) || zahl(st) ? 'var2' : 'var', innen = b.zellen?.[i]?.[j];
      svg.append(s('rect', { x: Z(x), y: Z(y), width: Z(bw[j]), height: Z(hh[i]), class: `stueck ${art}`, fill: FARBE[art] }));
      if (innen) svg.append(s('text', { x: Z(x + bw[j] / 2), y: Z(y + hh[i] / 2 + 5), 'text-anchor': 'middle', class: `stuecktext${innen === '?' ? ' frage' : ''}` }, innen));
      if (i === 0) svg.append(s('text', { x: Z(x + bw[j] / 2), y: oben - 10, 'text-anchor': 'middle', class: 'masszahl' }, st));
      x += bw[j];
    });
    svg.append(s('text', { x: links - 10, y: Z(y + hh[i] / 2 + 5), 'text-anchor': 'end', class: 'masszahl' }, zt));
    y += hh[i];
  });
  svg.append(s('rect', { x: links, y: oben, width: Z(B - links - 18), height: Z(H - oben - 14), class: 'umriss' }));
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

// ---------- Ungleichung an der Zahlengeraden (Klasse 8, ADR 0068) ----------
// b: { von, bis, grenze, richtung: 'links' | 'rechts', voll }: Alle Zahlen links oder rechts von der Grenze sind markiert.
// Ein voller Punkt heißt: Die Grenze gehört dazu (≤, ≥). Ein leerer Kreis heißt: Sie gehört nicht dazu (<, >).
// Klasse 10, Kapitel 5 (ADR 0090): Bei quadratischen Ungleichungen gibt es zwei Grenzen. richtung 'zwischen' markiert die Strecke von
// grenze bis grenze2, richtung 'aussen' die beiden Strahlen links von grenze und rechts von grenze2.
const minus = (x) => String(x).replace(/-/g, '−');
export const ungleichungsText = (b) => (b.richtung === 'zwischen' || b.richtung === 'aussen'
  ? `Zahlengerade von ${b.von} bis ${b.bis}. Markiert sind alle Zahlen ${b.richtung === 'zwischen' ? `zwischen ${b.grenze} und ${b.grenze2}` : `links von ${b.grenze} und rechts von ${b.grenze2}`}. Bei ${b.grenze} und ${b.grenze2} ist je ein ${b.voll ? 'voller Punkt' : 'leerer Kreis'}.`
  : `Zahlengerade von ${b.von} bis ${b.bis}. Markiert sind alle Zahlen ${b.richtung === 'links' ? 'links' : 'rechts'} von ${b.grenze}. Bei ${b.grenze} ist ein ${b.voll ? 'voller Punkt' : 'leerer Kreis'}.`).replace(/-/g, '−');
function ungleichungsBild(b) {
  const n = b.bis - b.von, u = Math.min(44, 440 / n), rand = 30, B = rand * 2 + n * u, H = 76, y = 34;
  const X = (w) => Z(rand + (w - b.von) * u);
  const svg = s('svg', { class: 'termbild ungleichungsbild', viewBox: `0 0 ${Z(B)} ${H}`, role: 'img', 'aria-label': ungleichungsText(b) });
  svg.style.maxWidth = `${Z(B * 1.25)}px`;
  svg.append(s('line', { x1: 6, y1: y, x2: Z(B - 6), y2: y, class: 'achse' }), s('path', { d: `M ${Z(B - 6)} ${y} l -9 -5 v 10 z`, class: 'achsenspitze' }));
  for (let w = b.von; w <= b.bis; w++) svg.append(s('line', { x1: X(w), y1: y - 6, x2: X(w), y2: y + 6, class: 'achse' }), s('text', { x: X(w), y: y + 26, 'text-anchor': 'middle', class: 'masszahl' }, minus(w)));
  // Ein Strahl vom Grenzpunkt bis an den Rand, mit Spitze.
  const strahl = (grenze, links) => { const ende = links ? 8 : B - 8, pfeil = links ? 1 : -1;
    return [s('line', { x1: X(grenze), y1: y, x2: Z(ende + pfeil * 8), y2: y, class: 'bereich' }), s('path', { d: `M ${Z(ende)} ${y} l ${pfeil * 12} -7 v 14 z`, class: 'bereichsspitze' })]; };
  const punkt = (grenze) => s('circle', { cx: X(grenze), cy: y, r: 7, class: `grenzpunkt${b.voll ? ' voll' : ''}` });
  if (b.richtung === 'zwischen') svg.append(s('line', { x1: X(b.grenze), y1: y, x2: X(b.grenze2), y2: y, class: 'bereich' }), punkt(b.grenze), punkt(b.grenze2));
  else if (b.richtung === 'aussen') svg.append(...strahl(b.grenze, true), ...strahl(b.grenze2, false), punkt(b.grenze), punkt(b.grenze2));
  else svg.append(...strahl(b.grenze, b.richtung === 'links'), punkt(b.grenze));
  return h('figure', { class: 'datenbild termfigur' }, svg);
}

export const TERMBILDER = { streckenbild: streckenBild, rechteckbild: rechteckBild, plattenrand: plattenBild, variablenfigur: variablenFigur, termfeld: termfeldBild, ungleichungsbild: ungleichungsBild };
export const termBildText = (b) => ({ streckenbild: () => `Streckenbild: ${streckenText(b)}`, rechteckbild: () => `Rechteck: ${rechteckText(b)}`, plattenrand: () => plattenText(b), variablenfigur: () => figurText(b), termfeld: () => termfeldText(b), ungleichungsbild: () => ungleichungsText(b) })[b.art]?.() ?? null;
