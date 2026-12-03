// Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060): Dreieck, Parallelogramm, Trapez, Kreis und daraus zusammengesetzte Figuren.
// Anders als in Klasse 5 Kapitel 8 (flaechenbilder.js, nur Rechtecke) haben die Figuren schräge Seiten und Bögen.
// Grilling mit Nils, 2026-11-30:
// - zuerst maßstäblich auf dem Raster (ein Feld ist 1 cm² oder 1 m²), danach als Skizze mit Maßen und dem Hinweis „Skizze, nicht maßstäblich“,
// - die Höhe ist gestrichelt und trägt das Zeichen für den rechten Winkel; liegt ihr Fußpunkt außerhalb, ist die Seite gestrichelt verlängert,
// - Maße stehen außen an der Seite, das Maß der Höhe steht neben der Höhe.
// Koordinaten in der Einheit des Bildes, die y-Achse zeigt nach oben. Winkel in Grad gegen den Uhrzeigersinn, 0° zeigt nach rechts.
// Bild: { einheit, raster?, b?, h?, skizze?, figuren: [{ n?, teile, umriss?, trenn?, nummern? }], hoehen?, masse?, pfeile?, punkte? }; Höhe mit winkel: false kommt ohne Zeichen für den rechten Winkel (wenn die Grundseite nicht gezeichnet ist)
// Klasse 8, Kapitel 2 (ADR 0069): `achsen` macht aus dem Raster ein Koordinatensystem (Zahlen an beiden Achsen, keine Legende),
// ein Maß mit linie: 'diagonale' zeichnet seine Strecke gestrichelt, ein Punkt mit ecke: true trägt seinen Namen außen an der Figur.
// Klasse 9, Kapitel 6 (ADR 0083): `boegen: [{ m, r, von, bis, text?, frage? }]` hebt einen Kreisbogen farbig hervor,
// `winkel: [{ m, von, bis, text?, frage?, r? }]` zeichnet den Mittelpunktswinkel mit kleinem Bogen und Größe.
// Teil: { ecken, farbe?, stil? } oder Kreisteil { m, r, von?, bis?, farbe?, stil? }; stil 'geist' (nur gestrichelter Rand) oder 'loch' (weiß).
import { s } from './dom.js';

export const VIELECKFARBEN = ['#f6d7a7', '#cfe3f5', '#d6ecd2', '#ecd5ec', '#f7e3c0'];
const RAND = 46;
const Z = (x) => Math.round(x * 100) / 100;
const rad = (g) => (g * Math.PI) / 180;
const istKreisteil = (t) => t.m != null;
const voll = (t) => t.von == null || t.bis - t.von >= 360;
export const kreisPunkt = (m, r, grad) => [m[0] + r * Math.cos(rad(grad)), m[1] + r * Math.sin(rad(grad))];
// Punkte, die ein Teil überdeckt (für Ausdehnung und Schwerpunkt). Ein Bogen wird in 5°-Schritten abgetastet.
export function teilPunkte(t) {
  if (!istKreisteil(t)) return t.ecken;
  const von = voll(t) ? 0 : t.von, bis = voll(t) ? 360 : t.bis, p = voll(t) ? [] : [t.m];
  for (let w = von; w <= bis + 1e-9; w += 5) p.push(kreisPunkt(t.m, t.r, Math.min(w, bis)));
  return p;
}
const mitte = (punkte) => [punkte.reduce((a, p) => a + p[0], 0) / punkte.length, punkte.reduce((a, p) => a + p[1], 0) / punkte.length];

function massstab(b) {
  const alle = [...b.figuren.flatMap((f) => f.teile.flatMap(teilPunkte)), ...(b.hoehen ?? []).flatMap((h) => [h.p, h.q]), ...(b.masse ?? []).flatMap((x) => [x.p, x.q])];
  const x0 = b.raster ? 0 : Math.min(...alle.map((p) => p[0])), y0 = b.raster ? 0 : Math.min(...alle.map((p) => p[1]));
  const x1 = b.raster ? b.b : Math.max(...alle.map((p) => p[0])), y1 = b.raster ? b.h : Math.max(...alle.map((p) => p[1]));
  const w = x1 - x0, hh = y1 - y0;
  // Raster: ein Feld 22 bis 34 Pixel. Skizze: höchstens 360 · 220 Pixel, mindestens 120 Pixel hoch.
  const u = b.raster ? Math.max(22, Math.min(34, Math.floor(520 / w))) : Math.min(360 / w, 220 / hh);
  const unten = b.achsen ? 10 : b.raster ? u + 6 : b.skizze ? 24 : 0;
  // Seitlich so viel Platz, dass auch ein langes Maß an einer steilen Seite ins Bild passt (etwa 8,6 Pixel je Zeichen).
  const lang = Math.max(0, ...[...(b.masse ?? []), ...(b.hoehen ?? [])].map((x) => (x.frage ? 1 : (x.text ?? '').length)));
  const RX = Math.max(RAND, Math.ceil(26 + 8.6 * lang));
  const breite = w * u + 2 * RX, B = Math.max(breite, b.skizze ? 280 : 0), dx = (B - breite) / 2;
  return { u, RX, B: Z(B), H: Z(hh * u + 2 * RAND + unten), X: (x) => Z(dx + RX + (x - x0) * u), Y: (y) => Z(RAND + (y1 - y) * u) };
}
const P = (m, p) => `${m.X(p[0])} ${m.Y(p[1])}`;
// Bogen von `von` nach `bis` gegen den Uhrzeigersinn; im Bild (y nach unten) ist das die Drehrichtung 0.
const bogen = (m, t, von, bis) => `A${Z(t.r * m.u)} ${Z(t.r * m.u)} 0 ${bis - von > 180 ? 1 : 0} 0 ${P(m, kreisPunkt(t.m, t.r, bis))}`;
function teilPfad(m, t) {
  if (!istKreisteil(t)) return `M${t.ecken.map((p) => P(m, p)).join(' L')} Z`;
  if (voll(t)) return `M${P(m, kreisPunkt(t.m, t.r, 0))} ${bogen(m, t, 0, 180)} ${bogen(m, t, 180, 360)} Z`;
  return `M${P(m, t.m)} L${P(m, kreisPunkt(t.m, t.r, t.von))} ${bogen(m, t, t.von, t.bis)} Z`;
}
// Der Rand eines Teils als Strecken und Bögen. Ein Kreisteil ohne ganzen Kreis hat zwei Radien und einen Bogen.
export function teilRand(t) {
  if (!istKreisteil(t)) return t.ecken.map((p, i) => [p, t.ecken[(i + 1) % t.ecken.length]]);
  if (voll(t)) return [{ m: t.m, r: t.r, von: 0, bis: 360 }];
  return [[t.m, kreisPunkt(t.m, t.r, t.von)], { m: t.m, r: t.r, von: t.von, bis: t.bis }, [kreisPunkt(t.m, t.r, t.bis), t.m]];
}
function randStueck(m, st, klasse) {
  if (Array.isArray(st)) return s('line', { x1: m.X(st[0][0]), y1: m.Y(st[0][1]), x2: m.X(st[1][0]), y2: m.Y(st[1][1]), class: klasse });
  if (st.bis - st.von >= 360) return s('circle', { cx: m.X(st.m[0]), cy: m.Y(st.m[1]), r: Z(st.r * m.u), class: `${klasse} bogen` });
  return s('path', { d: `M${P(m, kreisPunkt(st.m, st.r, st.von))} ${bogen(m, st, st.von, st.bis)}`, class: `${klasse} bogen` });
}
// Text neben einer Strecke: mittig (das Maß einer Höhe näher am Fußpunkt, dort ist die Figur breiter), um die halbe Textbreite und einen festen Abstand zur Seite gerückt.
// seite 1 liegt links von der Richtung p → q, seite −1 rechts. Ohne Angabe zeigt die Seite vom Schwerpunkt der Figuren weg.
function massText(b, m, x, zentrum) {
  const [p, q] = [x.p, x.q], bei = x.bei ?? 0.5, mx = p[0] + (q[0] - p[0]) * bei, my = p[1] + (q[1] - p[1]) * bei, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l;
  const weg = (mx - zentrum[0]) * nx + (my - zentrum[1]) * ny >= 0 ? 1 : -1, seite = x.seite ?? weg;
  nx *= seite; ny *= seite;
  const text = x.frage ? '?' : x.text, halb = text.length * 4.3;
  // Im Bild zeigt y nach unten: Der Abstand wächst mit der Breite des Textes, wenn die Strecke steil ist.
  const d = 11 + halb * Math.abs(nx) + 6 * Math.abs(ny);
  return s('text', { x: Z(m.X(mx) + nx * d), y: Z(m.Y(my) - ny * d + 5), 'text-anchor': 'middle', class: `masszahl${x.frage ? ' frage' : ''}` }, text);
}
// Zeichen für den rechten Winkel am Fußpunkt q der Höhe p → q: ein kleines Quadrat zur Höhe und zur Seite `entlang` hin.
function rechterWinkel(m, h) {
  const k = 9, l = Math.hypot(h.p[0] - h.q[0], h.p[1] - h.q[1]) || 1, a = [(h.p[0] - h.q[0]) / l, (h.p[1] - h.q[1]) / l];
  // Richtung entlang der Grundseite: zur Mitte der Seite hin, sonst rechts herum.
  let e = [a[1], -a[0]];
  if (h.an) { const mi = mitte(h.an); if ((mi[0] - h.q[0]) * e[0] + (mi[1] - h.q[1]) * e[1] < 0) e = [-e[0], -e[1]]; }
  const X = m.X(h.q[0]), Y = m.Y(h.q[1]);
  return s('path', { d: `M${Z(X + e[0] * k)} ${Z(Y - e[1] * k)} L${Z(X + (e[0] + a[0]) * k)} ${Z(Y - (e[1] + a[1]) * k)} L${Z(X + a[0] * k)} ${Z(Y - a[1] * k)}`, class: 'rechterwinkel' });
}
// Liegt der Fußpunkt außerhalb der Seite, wird die Seite bis zum Fußpunkt gestrichelt verlängert.
function verlaengerung(m, h) {
  if (!h.an) return null;
  const [a, c] = h.an, t = ((h.q[0] - a[0]) * (c[0] - a[0]) + (h.q[1] - a[1]) * (c[1] - a[1])) / ((c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2);
  if (t >= -1e-9 && t <= 1 + 1e-9) return null;
  const von = t < 0 ? a : c;
  return s('line', { x1: m.X(von[0]), y1: m.Y(von[1]), x2: m.X(h.q[0]), y2: m.Y(h.q[1]), class: 'verlaengerung' });
}
// Das Maß der Höhe steht dort, wo Platz ist: zur Mitte der Figur (bei mehreren Figuren der Grundseite) hin, bei einer Höhe außerhalb der Figur auf der Seite von der Figur weg.
function hoehenSeite(h, ziel) {
  if (!h.an) return 1;
  const l = Math.hypot(h.q[0] - h.p[0], h.q[1] - h.p[1]) || 1, n = [-(h.q[1] - h.p[1]) / l, (h.q[0] - h.p[0]) / l], [a, c] = h.an, mi = ziel ?? mitte(h.an);
  const t = ((h.q[0] - a[0]) * (c[0] - a[0]) + (h.q[1] - a[1]) * (c[1] - a[1])) / ((c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2);
  const zur = (mi[0] - h.q[0]) * n[0] + (mi[1] - h.q[1]) * n[1], seite = Math.abs(zur) < 1e-9 ? 1 : Math.sign(zur);
  return t >= -1e-9 && t <= 1 + 1e-9 ? seite : -seite;
}
const formName = (t) => (istKreisteil(t) ? (voll(t) ? 'Kreis' : t.bis - t.von === 180 ? 'Halbkreis' : t.bis - t.von === 90 ? 'Viertelkreis' : 'Kreisausschnitt') : { 3: 'Dreieck', 4: 'Viereck' }[t.ecken.length] ?? 'Vieleck');
export function vieleckText(b) {
  const figur = (f) => `${f.n ? `${f.n}: ` : ''}${f.teile.filter((t) => t.stil !== 'geist').map((t) => `${t.stil === 'loch' ? 'Loch ' : ''}${formName(t)}`).join(' und ')}`;
  const masse = [...(b.masse ?? []), ...(b.hoehen ?? []), ...(b.boegen ?? []), ...(b.winkel ?? [])].filter((h) => h.text || h.frage).map((x) => (x.frage ? '?' : x.text));
  return `${b.achsen ? `Koordinatensystem, 1 Einheit = 1 ${b.einheit}` : b.raster ? `Raster, 1 Feld = 1 ${b.einheit}²` : b.skizze ? 'Skizze, nicht maßstäblich' : 'Figur mit Maßen'}; ${b.figuren.map(figur).join('; ')}${(b.hoehen ?? []).length ? '; Höhe gestrichelt mit rechtem Winkel' : ''}${masse.length ? `; Maße ${masse.join(', ')}` : ''}`;
}

export function vieleckBild(b) {
  const m = massstab(b);
  const svg = s('svg', { class: `vieleckbild${b.skizze ? ' skizze' : ''}`, viewBox: `0 0 ${m.B} ${m.H}`, role: 'img', 'aria-label': vieleckText(b) });
  svg.style.maxWidth = `${Math.max(320, m.B)}px`;
  svg.append(s('rect', { x: 0, y: 0, width: m.B, height: m.H, class: 'blatt' }));
  if (b.raster) {
    for (let x = 0; x <= b.b; x++) svg.append(s('line', { x1: m.X(x), y1: m.Y(0), x2: m.X(x), y2: m.Y(b.h), class: 'rasterlinie' }));
    for (let y = 0; y <= b.h; y++) svg.append(s('line', { x1: m.X(0), y1: m.Y(y), x2: m.X(b.b), y2: m.Y(y), class: 'rasterlinie' }));
  }
  if (b.achsen) {
    const x0 = m.X(0), y0 = m.Y(0), x1 = m.X(b.b) + 14, y1 = m.Y(b.h) - 14;
    svg.append(s('line', { x1: x0, y1: y0, x2: x1, y2: y0, class: 'achse' }), s('line', { x1: x0, y1: y0, x2: x0, y2: y1, class: 'achse' }),
      s('path', { d: `M${Z(x1 + 8)} ${y0} L${x1} ${Z(y0 - 5)} L${x1} ${Z(y0 + 5)} Z`, class: 'achsenspitze' }), s('path', { d: `M${x0} ${Z(y1 - 8)} L${Z(x0 - 5)} ${y1} L${Z(x0 + 5)} ${y1} Z`, class: 'achsenspitze' }),
      s('text', { x: Z(x1 + 6), y: Z(y0 + 18), 'text-anchor': 'middle', class: 'achsenname' }, 'x'), s('text', { x: Z(x0 - 14), y: Z(y1 - 2), 'text-anchor': 'middle', class: 'achsenname' }, 'y'),
      s('text', { x: Z(x0 - 8), y: Z(y0 + 16), 'text-anchor': 'end', class: 'achsenzahl' }, '0'));
    for (let x = 1; x <= b.b; x++) svg.append(s('text', { x: m.X(x), y: Z(y0 + 16), 'text-anchor': 'middle', class: 'achsenzahl' }, String(x)));
    for (let y = 1; y <= b.h; y++) svg.append(s('text', { x: Z(x0 - 8), y: Z(m.Y(y) + 4), 'text-anchor': 'end', class: 'achsenzahl' }, String(y)));
  }
  const zentrum = mitte(b.figuren.flatMap((f) => f.teile.filter((t) => t.stil !== 'geist').flatMap(teilPunkte)));
  b.figuren.forEach((f, k) => {
    // Füllung halb durchsichtig: Auf dem Raster bleiben die Kästchen in der Figur zu sehen und lassen sich zählen.
    f.teile.forEach((t, i) => {
      if (t.stil === 'geist') return;
      const farbe = VIELECKFARBEN[(t.farbe ?? (f.teile.length > 1 ? i : k)) % VIELECKFARBEN.length];
      svg.append(s('path', { d: teilPfad(m, t), class: t.stil === 'loch' ? 'loch' : 'vieleckfuell', ...(t.stil === 'loch' ? {} : { fill: farbe }) }));
    });
    for (const [p, q] of f.trenn ?? []) svg.append(s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: m.X(q[0]), y2: m.Y(q[1]), class: 'zerlegung' }));
    for (const t of f.teile.filter((x) => x.stil === 'geist')) svg.append(s('path', { d: teilPfad(m, t), class: 'geist' }));
    for (const st of f.umriss ?? f.teile.filter((t) => t.stil !== 'geist').flatMap(teilRand)) svg.append(randStueck(m, st, 'kante'));
    if (f.nummern) f.teile.filter((t) => !t.stil).forEach((t, i) => {
      const c = mitte(teilPunkte(t)), cx = m.X(c[0]), cy = m.Y(c[1]);
      svg.append(s('circle', { cx, cy, r: 11, class: 'teilkreis' }), s('text', { x: cx, y: Z(cy + 5), 'text-anchor': 'middle', class: 'teilnummer' }, String(i + 1)));
    });
    if (f.n) {
      const pk = f.teile.flatMap(teilPunkte), links = Math.min(...pk.map((p) => p[0])), oben = Math.max(...pk.map((p) => p[1]));
      svg.append(s('text', { x: Z(m.X(links) - 6), y: Z(m.Y(oben) - 12), 'text-anchor': 'end', class: 'figurname' }, f.n));
    }
  });
  for (const h of b.hoehen ?? []) {
    const v = verlaengerung(m, h);
    if (v) svg.append(v);
    svg.append(s('line', { x1: m.X(h.p[0]), y1: m.Y(h.p[1]), x2: m.X(h.q[0]), y2: m.Y(h.q[1]), class: 'hoehe' }));
    if (h.winkel !== false) svg.append(rechterWinkel(m, h));
    if (h.text || h.frage) svg.append(massText(b, m, { ...h, seite: h.seite ?? hoehenSeite(h, b.figuren.length === 1 ? zentrum : null), bei: h.bei ?? 0.7 }, zentrum));
  }
  for (const x of b.masse ?? []) {
    if (x.linie) svg.append(s('line', { x1: m.X(x.p[0]), y1: m.Y(x.p[1]), x2: m.X(x.q[0]), y2: m.Y(x.q[1]), class: x.linie === 'diagonale' ? 'diagonale' : 'radius' }));
    if (x.linie && !x.text && !x.frage) continue;
    svg.append(massText(b, m, x.linie ? { ...x, seite: x.seite ?? 1 } : x, zentrum));
  }
  // Klasse 9, Kapitel 6 (ADR 0083): hervorgehobener Kreisbogen mit Maß außen und Mittelpunktswinkel mit kleinem Bogen und Größe.
  for (const k of b.boegen ?? []) {
    svg.append(s('path', { d: `M${P(m, kreisPunkt(k.m, k.r, k.von))} ${bogen(m, k, k.von, k.bis)}`, class: 'kreisbogen' }));
    if (k.text || k.frage) {
      const w = rad((k.von + k.bis) / 2), text = k.frage ? '?' : k.text, d = k.r * m.u + 13 + text.length * 4.3 * Math.abs(Math.cos(w));
      svg.append(s('text', { x: Z(m.X(k.m[0]) + d * Math.cos(w)), y: Z(m.Y(k.m[1]) - d * Math.sin(w) + 5), 'text-anchor': 'middle', class: `masszahl bogenmass${k.frage ? ' frage' : ''}` }, text));
    }
  }
  for (const k of b.winkel ?? []) {
    const rr = 24 / m.u, text = k.frage ? '?' : k.text, w = rad((k.von + k.bis) / 2);
    svg.append(s('path', { d: `M${P(m, kreisPunkt(k.m, rr, k.von))} ${bogen(m, { r: rr, m: k.m }, k.von, k.bis)}`, class: 'winkelbogen' }));
    // Die Größe steht im Winkelfeld; bei einem schmalen Winkel weiter außen, damit sie zwischen die Radien passt.
    if (text) { const d = Math.max(42, Math.min(k.r ? k.r * m.u * 0.62 : 42, (text.length * 5.6 + 10) / Math.max(0.18, Math.sin(rad(Math.min(k.bis - k.von, 180) / 2)))));
      svg.append(s('text', { x: Z(m.X(k.m[0]) + d * Math.cos(w)), y: Z(m.Y(k.m[1]) - d * Math.sin(w) + 5), 'text-anchor': 'middle', class: `masszahl winkelmass${k.frage ? ' frage' : ''}` }, text)); }
  }
  for (const [p, q] of b.pfeile ?? []) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], X = m.X(q[0]), Y = m.Y(q[1]);
    svg.append(s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: X, y2: Y, class: 'schiebepfeil' }),
      s('path', { d: `M${X} ${Y} L${Z(X - 10 * e[0] + 5 * e[1])} ${Z(Y + 10 * e[1] + 5 * e[0])} L${Z(X - 10 * e[0] - 5 * e[1])} ${Z(Y + 10 * e[1] - 5 * e[0])} Z`, class: 'pfeilspitze' }));
  }
  for (const pt of b.punkte ?? []) {
    svg.append(s('circle', { cx: m.X(pt.p[0]), cy: m.Y(pt.p[1]), r: 3, class: 'mittelpunkt' }));
    if (pt.n && pt.ecke) {
      // Der Name einer Ecke steht außen: vom Schwerpunkt der Figur weg.
      const l = Math.hypot(pt.p[0] - zentrum[0], pt.p[1] - zentrum[1]) || 1, e = [(pt.p[0] - zentrum[0]) / l, (pt.p[1] - zentrum[1]) / l];
      svg.append(s('text', { x: Z(m.X(pt.p[0]) + e[0] * 15), y: Z(m.Y(pt.p[1]) - e[1] * 15 + 5), 'text-anchor': 'middle', class: 'eckname' }, pt.n));
    } else if (pt.n) svg.append(s('text', { x: Z(m.X(pt.p[0]) - 8), y: Z(m.Y(pt.p[1]) + 16), 'text-anchor': 'end', class: 'masszahl' }, pt.n));
  }
  if (b.raster && !b.achsen) {
    const k = m.u, y = Z(m.H - 8 - k / 2);
    svg.append(s('rect', { x: m.RX, y: Z(y - k / 2), width: k, height: k, class: 'legendenfeld' }), s('text', { x: Z(m.RX + k + 8), y: Z(y + 5), class: 'bildtext' }, `= 1 ${b.einheit}²`));
  }
  if (b.skizze) svg.append(s('text', { x: 16, y: Z(m.H - 12), class: 'bildtext skizzenhinweis' }, 'Skizze, nicht maßstäblich'));
  return svg;
}

export const VIELECKBILDER = { vieleck: vieleckBild };
