// Klasse 8, Kapitel 7 „Daten“ (ADR 0077): Liniendiagramm, Boxplot, Rangliste, Bildsymbole und die Eingabe „Boxplot zeichnen“.
// Fragerunde mit Nils, 2026-12-02 (alle wie empfohlen):
// - Es heißt „Diagramm“, nicht „Schaubild“ (das Schaubild gehört zu Zuordnungen und Funktionen). Auch das Liniendiagramm ist ein Diagramm.
// - Quartile: Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte.
// - Boxplot zeichnen: Das Kind setzt an einer Skala fünf Striche (Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum),
//   die Box zeichnet das Programm mit, sobald alle fünf in der richtigen Reihenfolge stehen.
import { h, s } from './dom.js';
import { DATENFARBEN } from './datenbilder6.js';
import { leseBoxplot, BOXPLOT_TEILE } from './daten.js';

const farbe = (i) => DATENFARBEN[i % DATENFARBEN.length];
const komma = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
const gliedere = (n) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+$)/g, ' ') : komma(n));

// ---------- Liniendiagramm ----------
// b: { art: 'liniendiagramm', titel, einheit, max, schritt, fein?, ab?, teilung?, punkte: [Namen an der waagrechten Achse],
//      reihen: [{ name, werte }] }. Mit `teilung` stehen die Zahlen in gleichen Abständen an der Achse, auch wenn ihre Schritte
// verschieden groß sind (eine irreführende Achse). Mit `ab` beginnt die Achse nicht bei 0.
function linienMasse(b) {
  const links = 62, rechts = 18, oben = b.titel ? 58 : 34, plotH = 250, leg = b.reihen.length > 1 ? 36 : 0, unten = 44 + leg;
  const B = 600, H = oben + plotH + unten, n = b.punkte.length, platz = (B - links - rechts) / n;
  let y;
  if (b.teilung) {
    const t = b.teilung, stufe = plotH / (t.length - 1);
    y = (w) => { let i = t.findIndex((x, k) => k < t.length - 1 && w <= t[k + 1]); if (i < 0) i = t.length - 2; return oben + plotH - (i + (w - t[i]) / (t[i + 1] - t[i])) * stufe; };
  } else { const ab = b.ab ?? 0; y = (w) => oben + plotH - ((w - ab) / (b.max - ab)) * plotH; }
  return { links, rechts, oben, plotH, B, H, platz, leg, x: (i) => links + platz * i + platz / 2, y };
}
export function liniendiagrammBild(b) {
  const m = linienMasse(b), teile = [];
  const linien = b.teilung ?? (() => { const l = [], fein = b.fein ?? b.schritt; for (let w = b.ab ?? 0; w <= b.max + 1e-9; w += fein) l.push(Math.round(w * 100) / 100); return l; })();
  for (const w of linien) {
    const yy = m.y(w), grund = w === linien[0], beschriftet = b.teilung || Math.abs(((w - (b.ab ?? 0)) / b.schritt) - Math.round((w - (b.ab ?? 0)) / b.schritt)) < 1e-9;
    teile.push(s('line', { x1: m.links, x2: m.B - m.rechts, y1: yy, y2: yy, class: grund ? 'grund' : beschriftet ? 'gitter stark' : 'gitter' }));
    if (beschriftet) teile.push(s('text', { x: m.links - 8, y: yy + 5, 'text-anchor': 'end', class: 'achsenzahl' }, gliedere(w)));
  }
  teile.push(s('line', { x1: m.links, x2: m.links, y1: m.oben - 6, y2: m.oben + m.plotH, class: 'grund' }));
  if (b.titel) teile.push(s('text', { x: m.B / 2, y: 22, 'text-anchor': 'middle', class: 'titel' }, b.titel));
  teile.push(s('text', { x: 4, y: m.oben - 16, class: 'einheit' }, b.einheit));
  b.punkte.forEach((p, i) => teile.push(s('text', { x: m.x(i), y: m.oben + m.plotH + 22, 'text-anchor': 'middle', class: 'name' }, p)));
  b.reihen.forEach((r, k) => {
    const pkt = r.werte.map((w, i) => [m.x(i), m.y(w)]);
    teile.push(s('polyline', { points: pkt.map(([x, yy]) => `${x.toFixed(1)},${yy.toFixed(1)}`).join(' '), class: 'linie', stroke: farbe(k), fill: 'none', ...(k === 1 && { 'stroke-dasharray': '8 5' }) }));
    pkt.forEach(([x, yy]) => teile.push(k === 1 ? s('rect', { x: x - 5, y: yy - 5, width: 10, height: 10, class: 'linienpunkt', fill: farbe(k) }) : s('circle', { cx: x, cy: yy, r: 5, class: 'linienpunkt', fill: farbe(k) })));
  });
  if (b.reihen.length > 1) b.reihen.forEach((r, k) => {
    const x = m.links + k * 220, yy = m.oben + m.plotH + 52;
    teile.push(s('line', { x1: x, x2: x + 30, y1: yy, y2: yy, stroke: farbe(k), class: 'linie', ...(k === 1 && { 'stroke-dasharray': '8 5' }) }));
    teile.push(s('text', { x: x + 38, y: yy + 5, class: 'legende' }, r.name));
  });
  const reihenText = b.reihen.map((r) => `${b.reihen.length > 1 ? `${r.name}: ` : ''}${r.werte.map((w, i) => `${b.punkte[i]} ${komma(w)}`).join(', ')}`).join('; ');
  return h('figure', { class: 'datenbild liniendiagrammbild' },
    s('svg', { class: 'datendiagramm liniendiagramm', viewBox: `0 0 ${m.B} ${m.H}`, role: 'img', 'aria-label': `Liniendiagramm${b.titel ? `: ${b.titel}` : ''}, ${b.einheit}. ${reihenText}` }, teile));
}

// ---------- Boxplot ----------
// b: { art: 'boxplot', einheit, skala: { von, bis, schritt, fein }, plots: [{ name?, werte: [min, uq, z, oq, max] }] }.
// Mehrere Boxplots stehen übereinander über derselben Skala. Senkrechte Linien an jedem beschrifteten Teilstrich helfen beim Ablesen.
function boxMasse(b, n) {
  const mitNamen = (b.plots ?? []).some((p) => p.name), links = mitNamen ? 96 : 26, rechts = 26, oben = 14, zeile = 70;
  const B = 600, plot = B - links - rechts, H = oben + n * zeile + 66;
  return { links, rechts, oben, zeile, B, H, plot, x: (w) => links + ((w - b.skala.von) / (b.skala.bis - b.skala.von)) * plot };
}
function skalaTeile(b, m, n) {
  const teile = [], { von, bis, schritt, fein } = b.skala, y0 = m.oben + n * m.zeile + 6;
  for (let w = von; w <= bis + 1e-9; w = Math.round((w + fein) * 1000) / 1000) {
    const x = m.x(w), stark = Math.abs((w - von) / schritt - Math.round((w - von) / schritt)) < 1e-9;
    if (stark) teile.push(s('line', { x1: x, x2: x, y1: m.oben - 4, y2: y0, class: 'gitter' }));
    teile.push(s('line', { x1: x, x2: x, y1: y0, y2: y0 + (stark ? 12 : 7), class: stark ? 'grund' : 'gitter stark' }));
    if (stark) teile.push(s('text', { x, y: y0 + 30, 'text-anchor': 'middle', class: 'achsenzahl' }, gliedere(w)));
  }
  teile.push(s('line', { x1: m.x(von), x2: m.x(bis), y1: y0, y2: y0, class: 'grund' }));
  teile.push(s('text', { x: m.B - m.rechts, y: y0 + 50, 'text-anchor': 'end', class: 'einheit' }, b.einheit));
  return teile;
}
// Ein Boxplot in der Zeile i. werte: fünf Zahlen; fehlt eine (null), stehen nur die gesetzten Striche.
function boxTeile(m, i, werte, klasse = 'box') {
  const teile = [], mitte = m.oben + i * m.zeile + m.zeile / 2, hoch = 34, oben = mitte - hoch / 2;
  const voll = werte.every((w) => w != null) && werte.every((w, k) => k === 0 || w >= werte[k - 1]);
  if (voll) {
    const [a, uq, z, oq, e] = werte.map(m.x);
    teile.push(s('line', { x1: a, x2: uq, y1: mitte, y2: mitte, class: `${klasse}-antenne` }), s('line', { x1: oq, x2: e, y1: mitte, y2: mitte, class: `${klasse}-antenne` }));
    teile.push(s('rect', { x: uq, y: oben, width: Math.max(oq - uq, 1), height: hoch, class: `${klasse}-kasten` }));
  }
  werte.forEach((w, k) => {
    if (w == null) return;
    const x = m.x(w), lang = k === 0 || k === 4 ? 12 : hoch / 2;
    teile.push(s('line', { x1: x, x2: x, y1: mitte - lang, y2: mitte + lang, class: `${klasse}-strich${k === 2 ? ' mitte' : ''}`, 'data-teil': String(k) }));
  });
  return teile;
}
export function boxplotBild(b) {
  const n = b.plots.length, m = boxMasse(b, n), teile = [...skalaTeile(b, m, n)];
  b.plots.forEach((p, i) => {
    teile.push(...boxTeile(m, i, p.werte));
    if (p.name) teile.push(s('text', { x: 8, y: m.oben + i * m.zeile + m.zeile / 2 + 5, class: 'name' }, p.name));
  });
  return h('figure', { class: 'datenbild boxplotbild' },
    s('svg', { class: 'datendiagramm boxplot', viewBox: `0 0 ${m.B} ${m.H}`, role: 'img', 'aria-label': `${n > 1 ? `${n} Boxplots` : 'Boxplot'} in ${b.einheit}. ${b.plots.map((p) => `${p.name ? `${p.name}: ` : ''}${p.werte.map((w, k) => `${BOXPLOT_TEILE[k]} ${komma(w)}`).join(', ')}`).join('; ')}` }, teile));
}

// ---------- Boxplot zeichnen ----------
// Über der Skala stehen fünf Knöpfe für die Teile. Das Kind wählt einen Teil und tippt auf einen Teilstrich der Skala.
export function boxplotEingabe(auf, letzte, gesperrt) {
  let werte = leseBoxplot(letzte), aktiv = Math.max(0, werte.findIndex((w) => w == null));
  const b = { einheit: auf.einheit ?? '', skala: auf.skala }, m = boxMasse(b, 1);
  const feld = h('input', { type: 'hidden', name: 'boxplot', value: werte.map((w) => (w == null ? '-' : komma(w))).join(';') });
  const knoepfe = h('div', { class: 'farbknoepfe', role: 'radiogroup', 'aria-label': 'Teil vom Boxplot wählen' });
  const rahmen = h('div', { class: 'boxplotflaeche' });
  const stellen = []; for (let w = auf.skala.von; w <= auf.skala.bis + 1e-9; w = Math.round((w + auf.skala.fein) * 1000) / 1000) stellen.push(w);
  const setze = (w) => {
    werte = werte.map((x, k) => (k === aktiv ? w : x));
    feld.value = werte.map((x) => (x == null ? '-' : komma(x))).join(';');
    const frei = werte.findIndex((x, k) => x == null && k > aktiv);
    if (frei >= 0) aktiv = frei; else if (werte.findIndex((x) => x == null) >= 0) aktiv = werte.findIndex((x) => x == null);
    zeichne(w);
  };
  const zeichne = (fokus = null) => {
    knoepfe.replaceChildren(...BOXPLOT_TEILE.map((t, k) => h('button', { type: 'button', class: `farbknopf boxteil${k === aktiv ? ' aktiv' : ''}`, role: 'radio', 'aria-checked': String(k === aktiv), disabled: gesperrt, 'data-teil': String(k),
      onclick: () => { aktiv = k; zeichne(); } }, `${t}${werte[k] != null ? `: ${komma(werte[k])}` : ''}`)));
    const teile = [...skalaTeile(b, m, 1), ...boxTeile(m, 0, werte)];
    stellen.forEach((w) => {
      const x = m.x(w), breit = Math.max(8, m.x(auf.skala.von + auf.skala.fein) - m.x(auf.skala.von));
      teile.push(s('rect', { x: x - breit / 2, y: m.oben - 6, width: breit, height: m.zeile + 44, class: 'tippstelle', tabindex: gesperrt ? null : '0', role: 'button', 'data-wert': komma(w),
        'aria-label': `${komma(w)} ${b.einheit}`, onclick: gesperrt ? null : () => setze(w), onkeydown: gesperrt ? null : (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setze(w); } } }));
    });
    rahmen.replaceChildren(s('svg', { class: 'datendiagramm boxplot eingabe', viewBox: `0 0 ${m.B} ${m.H}`, role: 'group', 'aria-label': `Skala von ${komma(auf.skala.von)} bis ${komma(auf.skala.bis)} ${b.einheit}` }, teile));
    if (fokus != null) rahmen.querySelector(`[data-wert="${komma(fokus)}"]`)?.focus();
  };
  zeichne();
  return h('div', { class: 'mitbild boxplotzeichnen' }, h('div', { class: 'bildrahmen' }, knoepfe, rahmen), feld,
    !gesperrt && h('p', { class: 'klein' }, 'Wähle oben einen Teil und tippe dann auf den passenden Teilstrich. Die Box erscheint, wenn alle fünf Striche stehen.'));
}
export const boxplotLoesungBild = (auf) => boxplotBild({ einheit: auf.einheit ?? '', skala: auf.skala, plots: [{ werte: auf.loesung }] });

// ---------- Rangliste ----------
// b: { art: 'rangliste', werte: [Texte], einheit?, plaetze?: true, mitte?: true, haelften?: true }.
// Die Werte stehen als Kärtchen in einer Reihe. mitte hebt das Kärtchen in der Mitte hervor (bei ungerader Anzahl),
// haelften zeichnet unter die untere und die obere Hälfte je eine Klammer.
export function ranglisteBild(b) {
  const n = b.werte.length, B = 600, k = Math.min(62, (B - 20) / n - 6), abst = k + 6, x0 = (B - n * abst + 6) / 2, oben = 8, hoch = 46;
  const H = oben + hoch + (b.plaetze ? 24 : 0) + (b.haelften ? 40 : 0) + 8, teile = [];
  const mi = n % 2 ? (n - 1) / 2 : null, halb = Math.floor(n / 2);
  b.werte.forEach((w, i) => {
    const x = x0 + i * abst, mitte = b.mitte && i === mi;
    teile.push(s('rect', { x, y: oben, width: k, height: hoch, rx: 6, class: `rangkarte${mitte ? ' mitte' : ''}` }));
    teile.push(s('text', { x: x + k / 2, y: oben + hoch / 2 + 6, 'text-anchor': 'middle', class: 'rangwert' }, String(w)));
    if (b.plaetze) teile.push(s('text', { x: x + k / 2, y: oben + hoch + 20, 'text-anchor': 'middle', class: 'rangplatz' }, `${i + 1}.`));
  });
  if (b.haelften) {
    const y = oben + hoch + (b.plaetze ? 28 : 8), klammer = (von, bis, text) => {
      const xa = x0 + von * abst, xb = x0 + (bis + 1) * abst - 6;
      teile.push(s('path', { d: `M${xa} ${y} v8 H${xb} v-8`, class: 'rangklammer' }), s('text', { x: (xa + xb) / 2, y: y + 26, 'text-anchor': 'middle', class: 'rangplatz' }, text));
    };
    klammer(0, halb - 1, 'untere Hälfte'); klammer(n - halb, n - 1, 'obere Hälfte');
  }
  return h('figure', { class: 'datenbild ranglistebild' },
    s('svg', { class: 'datendiagramm rangliste', viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': `Rangliste${b.einheit ? ` in ${b.einheit}` : ''}: ${b.werte.join(', ')}` }, teile));
}

// ---------- Bildsymbole ----------
// b: { art: 'symbolbild', titel, einheit, teile: [{ name, wert, faktor }] }. Jedes Symbol (ein Sack) ist um `faktor` breiter und höher.
// So zeigt das Bild, wie Bildsymbole täuschen: Doppelt so hoch und doppelt so breit wirkt viermal so groß.
export function symbolBild(b) {
  const basis = 46, B = 600, oben = b.titel ? 44 : 12, maxF = Math.max(...b.teile.map((t) => t.faktor)), H = oben + basis * maxF + 64, platz = B / b.teile.length, teile = [];
  if (b.titel) teile.push(s('text', { x: B / 2, y: 24, 'text-anchor': 'middle', class: 'titel' }, b.titel));
  b.teile.forEach((t, i) => {
    const g = basis * t.faktor, cx = platz * i + platz / 2, unten = oben + basis * maxF;
    teile.push(s('path', { d: `M${cx - g * 0.42} ${unten} Q${cx - g * 0.55} ${unten - g * 0.7} ${cx - g * 0.16} ${unten - g * 0.82} L${cx - g * 0.24} ${unten - g} L${cx + g * 0.24} ${unten - g} L${cx + g * 0.16} ${unten - g * 0.82} Q${cx + g * 0.55} ${unten - g * 0.7} ${cx + g * 0.42} ${unten} Z`, class: 'symbol' }));
    teile.push(s('text', { x: cx, y: unten - g * 0.36, 'text-anchor': 'middle', class: 'symbolzeichen', 'font-size': String(Math.round(14 * t.faktor)) }, '€'));
    teile.push(s('text', { x: cx, y: unten + 24, 'text-anchor': 'middle', class: 'name' }, t.name));
    teile.push(s('text', { x: cx, y: unten + 46, 'text-anchor': 'middle', class: 'wert' }, `${gliedere(t.wert)} ${b.einheit}`));
  });
  return h('figure', { class: 'datenbild symbolbild' },
    s('svg', { class: 'datendiagramm symbolbild', viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': `Bildsymbole${b.titel ? `: ${b.titel}` : ''}. ${b.teile.map((t) => `${t.name}: ${gliedere(t.wert)} ${b.einheit}`).join('; ')}` }, teile));
}

export const DATENBILDER8 = { liniendiagramm: liniendiagrammBild, boxplot: boxplotBild, rangliste: ranglisteBild, symbolbild: symbolBild };
