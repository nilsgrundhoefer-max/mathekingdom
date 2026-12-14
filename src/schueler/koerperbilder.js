// Klasse 6, Kapitel 3 „Körper“ (ADR 0045): Körper im Schrägbild, Würfelbauten, Netze und Ansichten (Risse).
// Grilling mit Nils, 2026-11-25:
// - Schrägbild in 45°: Die Vorderfläche hat ihre wahre Größe, 1 cm Tiefe ist eine Kästchendiagonale (halbe Länge nach rechts und oben).
// - Verdeckte Kanten sind gestrichelt. Die Ecken des Quaders heißen unten ABCD gegen den Uhrzeigersinn, vorne links beginnend, oben EFGH.
// - Würfelbauten haben drei Töne: vorne, oben und rechts. Zylinder, Kegel und Kugel haben Ellipsen, die hintere Hälfte gestrichelt.
// Ein Körper ist reine Beschreibung (Maße in cm). Das Bild rechnet die Ecken selbst aus; tools/pruefe-koerper.mjs rechnet unabhängig nach.
//
// b: { art: 'koerper', form: 'quader' | 'prisma' | 'pyramide' | 'zylinder' | 'kegel' | 'kugel' | 'wuerfelbau',
//      a, b, c (Quader: Länge, Tiefe, Höhe), n, r, h, dreh, liegend (Prisma, Pyramide), r, h (rund), wuerfel: [[x, y, z]] (Würfelbau),
//      namen?: true, verdeckt?: 'gestrichelt' | 'ohne' | 'durchgezogen', tiefe?: 0.5 (nur für Fehlerbilder anders),
//      markiert?: { ecken?: [n], kanten?: [[n, n]], flaechen?: [[n, …]] }, masse?: [{ von, bis, t }], augen?: { oben, vorne, rechts }, vorne?: true, blick?: 'vorne' | 'oben' (nur Würfelbau), titel? }
// Klasse 6, Kapitel 6 (ADR 0049): Körper aus Quadern, auch ein einzelner Quader mit Einheitswürfeln.
// b: { art: 'koerper', form: 'quaderbau', teile: [{ x, y, z, a, b, c }] (x nach rechts, y nach hinten, z nach oben; a, b, c wie beim Quader),
//      zerlegt?: true (die Teile in zwei Tönen, dazwischen eine gestrichelte Schnittlinie), raster?: true (Einheitswürfel auf den Flächen),
//      masse?: [{ von: [x, y, z], bis: [x, y, z], t, seite?: 'oben' | 'unten' | 'links' | 'rechts' | 'schraeg' | 'schraeg-links' }] }
// b: { art: 'netz', flaechen: [{ ecken: [[x, y]], n?, farbe? }], kreise?: [{ m, r, n? }], sektoren?: [{ m, r, von, bis, n? }], linien?: [{ von, bis, weg?: true (Streckenzug, rot) }], titel? }  (Einheit Kästchen)
// b: { art: 'risse', risse: [{ n, b, h, zellen: [[x, y]], zahlen?: [[x, y, z]] }] }  (Kästchen, x nach rechts, y nach oben)
// Klasse 8, Kapitel 6 (ADR 0076): Prisma mit beliebiger Grundfläche.
// b: { art: 'koerper', form: 'prisma', grund: [[u, v]] (Ecken der Grundfläche gegen den Uhrzeigersinn), h (Körperhöhe), liegend?: false,
//      karo?: true (Kästchen auf der Grundfläche vorn), hoehen?: [{ von: [u, v], bis: [u, v], t?, seite?: 'links' | 'rechts' }] (gestrichelt, rechter Winkel bei `bis`),
//      masse?: [{ von, bis, t, innen?: true }] }
// Klasse 9, Kapitel 4 (ADR 0081): Strecken im Körper für den Satz des Pythagoras (Quader und Pyramide).
// b: { …, hilfspunkte?: { M: ['A', 'C'] } (Mittelpunkt der genannten Punkte; ein Name zeigt den Punkt mit Namen, mit „_“ davor bleibt er unsichtbar),
//      dreiecke?: [['A', 'C', 'G']] (gefärbtes Hilfsdreieck), strecken?: [{ von, bis, t?, frage?, stil?: 'hilfs', seite?: 1 | −1 }],
//      rechte?: [{ s, a, b }] (Zeichen für den rechten Winkel bei s zwischen s→a und s→b, im Schrägbild verzerrt wie der Körper) }
// Liegend (Standard) steht die Grundfläche vorn in wahrer Größe, die Körperhöhe läuft nach hinten. Stehend liegt sie unten.
// Die Ecken heißen an der ersten Grundfläche A, B, C …, an der zweiten geht das Alphabet weiter.
// Klasse 9, Kapitel 7 (ADR 0084): Pyramide mit beliebiger Grundfläche, zusammengesetzte Körper und Fehlerbilder.
// b: { art: 'koerper', form: 'pyramide', grund: [[u, v]], h, spitze?: [u, v] (sonst über der Mitte), tiefe?: 1 (Fehlerbild: Tiefe unverkürzt),
//      verdeckt?: 'durchgezogen' | 'ohne' (Fehlerbilder), dazu hilfspunkte, dreiecke, strecken und masse wie oben }
// b: { art: 'koerper', form: 'bau', teile: [{ form: 'zylinder', m: [x, y], z, r, h, innen? (Rohr), loch? (Bohrung, gestrichelt) }
//      | { form: 'quader', x, y, z, a, b, c } | { form: 'pyramide', grund, z, h, spitze?, innen? (ausgefräst, nach unten) }],
//      masse?: [{ von: [x, y, z], bis: [x, y, z], t, linie?, frage?, seite?: -1 }], namen?: [{ p: [x, y, z], t }],
//      deckel?: 'kreis', verdeckt?: 'durchgezogen' | 'ohne' (Fehlerbilder) }
// Klasse 10, Kapitel 3 (ADR 0088): Im Bau gibt es auch Kegel, Halbkugel und Kugel, dazu schiefe Körper für den Satz von Cavalieri.
//      | { form: 'kegel', m, z, r, h, spitze?: [x, y] (schief), kopf? (Spitze unten, Grundkreis oben), innen? (von oben ausgefräst) }
//      | { form: 'halbkugel', m, z (Höhe der ebenen Fläche), r, kopf? (Wölbung nach unten), innen? (von oben ausgefräst) }
//      | { form: 'kugel', m, z (tiefster Punkt), r }; Zylinder und Quader mit versatz: [dx, dy] sind schief (die Deckfläche ist verschoben).
//      dreiecke?: [[p, q, r]] (gefärbtes Hilfsdreieck, Punkte im Raum), rechte?: [{ s, a, b }], winkel?: [{ s, a, b, t, frage? }]
// Mit einem Zylinder wird der Bau von vorn oben gezeichnet (Tiefe halb so hoch nach oben, Kreise als Ellipsen), sonst im Schrägbild.
// Maße weichen Kanten, Ellipsen, Namen und einander aus; findet ein Maß neben seiner Strecke keinen Platz, steht es außen mit einem Zeiger.
import { gluecksradSvg } from './zufallsbilder.js';
import { h, s } from './dom.js';
import { gitterSvg } from './geobilder.js';

const Z = (x) => Math.round(x * 100) / 100;
export const TIEFE = 0.5; // 1 cm nach hinten wird eine halbe Kästchendiagonale, also 0,5 cm nach rechts und 0,5 cm nach oben
const BUCHSTABEN = 'ABCDEFGHIJKLMNOPQR';

// ---------- Geometrie der eckigen Körper ----------
const rad = (g) => (g * Math.PI) / 180;
function ring(n, r, dreh, ebene, verschoben) {
  // Ein regelmäßiges n-Eck. Die erste Seite liegt vorne (oder unten) und waagerecht, die Ecken laufen gegen den Uhrzeigersinn.
  const p = [];
  for (let i = 0; i < n; i++) {
    const w = rad(-90 - 180 / n + (i * 360) / n + dreh);
    const u = r + r * Math.cos(w), v = r + r * Math.sin(w);
    p.push(ebene === 'xz' ? [u, verschoben, v] : [u, v, verschoben]);
  }
  return p;
}
export function eckigerKoerper(b) {
  const punkte = new Map(), flaechen = [], aussen = [];
  const setze = (liste, start) => liste.map((p, i) => { const n = BUCHSTABEN[start + i]; punkte.set(n, p); return n; });
  if (b.form === 'quader') {
    const { a, b: t, c } = b;
    const unten = setze([[0, 0, 0], [a, 0, 0], [a, t, 0], [0, t, 0]], 0), oben = setze([[0, 0, c], [a, 0, c], [a, t, c], [0, t, c]], 4);
    flaechen.push(unten, oben, ...unten.map((x, i) => [x, unten[(i + 1) % 4], oben[(i + 1) % 4], oben[i]]));
  } else if (b.form === 'prisma' && b.grund) {
    const n = b.grund.length, liegend = b.liegend !== false, P3 = ([u, v], t) => (liegend ? [u, t, v] : [u, v, t]);
    const unten = setze(b.grund.map((p) => P3(p, 0)), 0), oben = setze(b.grund.map((p) => P3(p, b.h)), n);
    flaechen.push(unten, oben, ...unten.map((x, i) => [x, unten[(i + 1) % n], oben[(i + 1) % n], oben[i]]));
    // Die Grundfläche darf eine Einbuchtung haben: Die Richtung nach außen folgt aus dem Umlaufsinn, nicht aus dem Mittelpunkt.
    aussen.push(liegend ? [0, -1, 0] : [0, 0, -1], liegend ? [0, 1, 0] : [0, 0, 1], ...b.grund.map((p, i) => { const r = b.grund[(i + 1) % n], du = r[0] - p[0], dv = r[1] - p[1]; return liegend ? [dv, 0, -du] : [dv, -du, 0]; }));
  } else if (b.form === 'prisma') {
    const liegend = Boolean(b.liegend), e = liegend ? 'xz' : 'xy';
    const unten = setze(ring(b.n, b.r, b.dreh ?? 0, e, 0), 0), oben = setze(ring(b.n, b.r, b.dreh ?? 0, e, b.h), b.n);
    flaechen.push(unten, oben, ...unten.map((x, i) => [x, unten[(i + 1) % b.n], oben[(i + 1) % b.n], oben[i]]));
  } else if (b.form === 'pyramide' && b.grund) {
    // Klasse 9, Kapitel 7 (ADR 0084): Pyramide mit beliebiger konvexer Grundfläche (Ecken gegen den Uhrzeigersinn, Grundfläche unten).
    // Die Spitze steht über `spitze` (Standard: Mitte der Ecken), in der Höhe h.
    const n = b.grund.length, unten = setze(b.grund.map(([u, v]) => [u, v, 0]), 0);
    const sp = b.spitze ?? [b.grund.reduce((s, p) => s + p[0], 0) / n, b.grund.reduce((s, p) => s + p[1], 0) / n];
    punkte.set('S', [sp[0], sp[1], b.h]);
    flaechen.push(unten, ...unten.map((x, i) => [x, unten[(i + 1) % n], 'S']));
  } else if (b.form === 'pyramide') {
    const unten = setze(ring(b.n, b.r, b.dreh ?? 0, 'xy', 0), 0);
    punkte.set('S', [b.r, b.r, b.h]);
    flaechen.push(unten, ...unten.map((x, i) => [x, unten[(i + 1) % b.n], 'S']));
  } else return null;
  const kanten = [];
  for (const f of flaechen) f.forEach((x, i) => { const y = f[(i + 1) % f.length]; if (!kanten.some(([p, q]) => (p === x && q === y) || (p === y && q === x))) kanten.push([x, y]); });
  return { punkte, flaechen, kanten, ...(aussen.length ? { aussen } : {}) };
}
const minus = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const skal = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const mitte3 = (liste) => liste.reduce((s, p) => [s[0] + p[0] / liste.length, s[1] + p[1] / liste.length, s[2] + p[2] / liste.length], [0, 0, 0]);
// Blickrichtung des Schrägbilds: Ein Punkt weiter hinten (größeres y) liegt im Bild weiter rechts und oben.
const blick = (q) => [-q, 1, -q];
// Normale der Fläche i nach außen.
function normale(k, i, m = mitte3([...k.punkte.values()])) {
  if (k.aussen) return k.aussen[i];
  const p = k.flaechen[i].map((n) => k.punkte.get(n));
  let nv = kreuz(minus(p[1], p[0]), minus(p[2], p[0]));
  if (skal(nv, minus(mitte3(p), m)) < 0) nv = nv.map((x) => -x);
  return nv;
}
export function sichtbarkeit(k, q = TIEFE) {
  const m = mitte3([...k.punkte.values()]);
  const sicht = k.flaechen.map((f, i) => skal(normale(k, i, m), blick(q)) < -1e-9);
  const verdeckt = k.kanten.map(([x, y]) => !k.flaechen.some((f, i) => sicht[i] && f.includes(x) && f.includes(y) && Math.abs(f.indexOf(x) - f.indexOf(y)) % (f.length - 1) <= 1 && (Math.abs(f.indexOf(x) - f.indexOf(y)) === 1 || Math.abs(f.indexOf(x) - f.indexOf(y)) === f.length - 1)));
  const sichtbarePunkte = new Set(k.kanten.filter((_, i) => !verdeckt[i]).flat());
  return { flaechen: sicht, kanten: verdeckt, verdeckteEcken: [...k.punkte.keys()].filter((n) => !sichtbarePunkte.has(n)) };
}

// ---------- Zeichnen ----------
const RAND = 30, KMAX = 64, BREITE = 300, HOEHE = 210;
// unten: zusätzlicher Platz unter dem Körper (für den Pfeil „vorne“).
function rahmen(punkte2, { breite = BREITE, hoehe = HOEHE, kmax = KMAX, rand = RAND, unten = 0 } = {}) {
  const xs = punkte2.map((p) => p[0]), ys = punkte2.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min(kmax, breite / Math.max(x1 - x0, 1e-6), hoehe / Math.max(y1 - y0, 1e-6));
  const B = Math.max(2 * rand + (x1 - x0) * k, 160), H = 2 * rand + (y1 - y0) * k + unten, dx = (B - 2 * rand - (x1 - x0) * k) / 2;
  return { k, B: Z(B), H: Z(H), X: (x) => Z(rand + dx + (x - x0) * k), Y: (y) => Z(rand + (y1 - y) * k) };
}
const pfad = (m, liste) => `M${liste.map((p) => `${m.X(p[0])} ${m.Y(p[1])}`).join(' L')} Z`;
const svgVon = (m, klasse, titel) => {
  const svg = s('svg', { class: `koerperbild ${klasse}`, viewBox: `0 0 ${m.B} ${m.H}`, role: 'img', 'aria-label': titel });
  svg.style.maxWidth = `${m.B}px`;
  svg.append(s('rect', { x: 0, y: 0, width: m.B, height: m.H, class: 'blatt' }));
  return svg;
};
const TON = (nv) => (nv[2] > 0.5 ? 'oben' : nv[1] < -0.5 ? 'vorne' : nv[0] > 0.3 ? 'rechts' : 'schraeg');

function eckigBild(b) {
  const k = eckigerKoerper(b), q = b.tiefe ?? TIEFE, P = (p) => [p[0] + q * p[1], p[2] + q * p[1]];
  // Klasse 10 (ADR 0086): Längere Maße wie „4,5 cm“ bekommen mehr Rand, damit sie neben der Kante im Bild bleiben.
  const alle = [...k.punkte.values()].map(P), m = rahmen(alle, b.masse?.length ? { rand: 46 + 7 * Math.max(0, ...b.masse.map((x) => String(x.t ?? '').length - 4)) } : {});
  const sicht = sichtbarkeit(k, q), mark = b.markiert ?? {};
  const svg = svgVon(m, `form-${b.form}`, beschreibung(b));
  const markFl = (f) => (mark.flaechen ?? []).some((g) => g.length === f.length && g.every((n) => f.includes(n)));
  const mc = mitte3([...k.punkte.values()]);
  k.flaechen.forEach((f, i) => {
    if (!sicht.flaechen[i] && !markFl(f)) return;
    const p = f.map((n) => k.punkte.get(n));
    const nv = normale(k, i, mc);
    const l = Math.hypot(...nv);
    svg.append(s('path', { d: pfad(m, p.map(P)), class: `flaeche ton-${TON(nv.map((x) => x / l))}${markFl(f) ? ' markiert' : ''}${sicht.flaechen[i] ? '' : ' hinten'}` }));
  });
  const markK = (x, y) => (mark.kanten ?? []).some(([p, r]) => (p === x && r === y) || (p === y && r === x));
  const linien = [];
  k.kanten.forEach(([x, y], i) => {
    const hinten = sicht.kanten[i];
    if (hinten && b.verdeckt === 'ohne') return;
    const p = P(k.punkte.get(x)), r = P(k.punkte.get(y));
    const kl = `kante${hinten && b.verdeckt !== 'durchgezogen' ? ' verdeckt' : ''}${markK(x, y) ? ' markiert' : ''}`;
    linien.push(s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: m.X(r[0]), y2: m.Y(r[1]), class: kl, 'data-kante': `${x}${y}` }));
  });
  // Verdeckte Kanten zuerst, damit sichtbare über ihnen liegen.
  linien.sort((u, v) => (u.getAttribute('class').includes('verdeckt') ? 0 : 1) - (v.getAttribute('class').includes('verdeckt') ? 0 : 1));
  svg.append(...linien);
  const c2 = P(mc);
  const texte = [], namen = [], streckenTexte = [], innen = [];
  for (const [n, p3] of k.punkte) {
    const p = P(p3);
    if ((mark.ecken ?? []).includes(n) || b.alleEcken) svg.append(s('circle', { cx: m.X(p[0]), cy: m.Y(p[1]), r: 4.2, class: `ecke markiert${sicht.verdeckteEcken.includes(n) ? ' hinten' : ''}` }));
    if (!b.namen || (Array.isArray(b.namen) && !b.namen.includes(n))) continue;
    const name = b.form === 'quader' ? festerName(m, p, n) : namenText(m, p, c2, n, k, P);
    namen.push({ el: name, x: m.X(p[0]), y: m.Y(p[1]) });
    texte.push(name);
  }
  // Klasse 9, Kapitel 4 (ADR 0081): Hilfspunkte, Hilfsdreiecke und Strecken im Körper.
  const hp = new Map(k.punkte);
  for (const [n, von] of Object.entries(b.hilfspunkte ?? {})) hp.set(n, mitte3(von.map((x) => hp.get(x))));
  const P3 = (n) => hp.get(n), P2 = (n) => P(P3(n)), XY = (p) => `${m.X(p[0])} ${m.Y(p[1])}`;
  for (const d of b.dreiecke ?? []) svg.append(s('path', { d: pfad(m, d.map(P2)), class: 'hilfsdreieck' }));
  for (const st of b.strecken ?? []) {
    const p = P2(st.von), r = P2(st.bis);
    const strich = s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: m.X(r[0]), y2: m.Y(r[1]), class: `innenstrecke${st.stil ? ` ${st.stil}` : ''}`, 'data-strecke': `${st.von}${st.bis}` });
    innen.push(strich); svg.append(strich);
    if (st.t) { const t = massText(m, p, r, c2, st.t, st.seite === -1); t.setAttribute('class', `masszahl innen${st.frage ? ' frage' : ''}`); texte.push(t); streckenTexte.push({ el: t, p: [m.X(p[0]), m.Y(p[1])], r: [m.X(r[0]), m.Y(r[1])] }); }
  }
  for (const w of b.rechte ?? []) {
    const S0 = P3(w.s), e = (n) => { const v = minus(P3(n), S0), l = Math.hypot(...v) || 1; return v.map((x) => (x / l) * (w.k ?? 0.42)); };
    const u = e(w.a), v = e(w.b), pl = (x, y = [0, 0, 0]) => P([S0[0] + x[0] + y[0], S0[1] + x[1] + y[1], S0[2] + x[2] + y[2]]);
    svg.append(s('path', { d: `M${XY(pl(u))} L${XY(pl(u, v))} L${XY(pl(v))}`, class: 'rechterwinkel innen' }));
  }
  const winkelTexte = [];
  // Klasse 10, Kapitel 1 (ADR 0086): Winkel im Körper als Bogen bei s zwischen s→a und s→b, beschriftet mit Größe oder Namen.
  for (const w of b.winkel ?? []) {
    const S0 = P2(w.s), sx = m.X(S0[0]), sy = m.Y(S0[1]), richtung = (n) => { const p = P2(n); return Math.atan2(m.Y(p[1]) - sy, m.X(p[0]) - sx); };
    let w1 = richtung(w.a), w2 = richtung(w.b), d = w2 - w1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const r = 26, e1 = [sx + r * Math.cos(w1), sy + r * Math.sin(w1)], e2 = [sx + r * Math.cos(w1 + d), sy + r * Math.sin(w1 + d)];
    svg.append(s('path', { d: `M${Z(e1[0])} ${Z(e1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${Z(e2[0])} ${Z(e2[1])}`, class: `winkelbogen${w.frage ? ' frage' : ''}` }));
    const mitte = w1 + d / 2, t = w.wert != null && !w.frage ? `${String(w.wert).replace('.', ',')}°` : w.n ?? '?', rt = r + 8 + 3.6 * t.length;
    const el = s('text', { x: Z(sx + rt * Math.cos(mitte)), y: Z(sy + rt * Math.sin(mitte) + 5), 'text-anchor': 'middle', class: `winkeltext${w.frage ? ' frage' : ''}${w.wert != null && !w.frage ? ' wert' : ''}` }, t);
    texte.push(el); winkelTexte.push(el);
  }
  for (const n of Object.keys(b.hilfspunkte ?? {})) {
    if (n.startsWith('_')) continue;
    const p = P2(n);
    svg.append(s('circle', { cx: m.X(p[0]), cy: m.Y(p[1]), r: 3, class: 'hilfspunkt' }));
    const w = rad(b.hilfsnamen?.[n] ?? 270);
    const name = s('text', { x: Z(m.X(p[0]) + 14 * Math.cos(w)), y: Z(m.Y(p[1]) - 14 * Math.sin(w) + 5.5), 'text-anchor': 'middle', class: 'punktname' }, n);
    namen.push({ el: name, x: m.X(p[0]), y: m.Y(p[1]) });
    texte.push(name);
  }
  const kantenMasse = (b.masse ?? []).map((ms) => massText(m, P2(ms.von), P2(ms.bis), c2, ms.t, ms.innen));
  texte.push(...kantenMasse);
  if (b.strecken?.length) entzerre(m, [...linien, ...innen], namen, streckenTexte, [...kantenMasse, ...winkelTexte]);
  svg.append(...streckenTexte.filter((x) => x.zeiger).map((x) => x.zeiger));
  if (b.augen) texte.push(...augenTexte(m, k, P, b.augen));
  if (b.vorne) texte.push(...vornePfeil(m, k, P));
  svg.append(...texte.flat());
  return svg;
}
// Klasse 9, Kapitel 4 (ADR 0081): Laufen Strecken durch den Körper, weichen die Namen der Punkte und die Maße an den Strecken allen
// Linien und einander aus. Maße an Kanten bleiben, wo sie sind. Jeder Text probiert seine Plätze der Reihe nach und nimmt den ersten freien.
// Ein Maß bleibt dabei dicht an seiner Strecke, sonst liest man es an der falschen Linie. Findet es dort keinen ganz freien Platz, darf es
// über einer verdeckten (gestrichelten) Kante stehen: Der helle Rand um die Schrift hält es lesbar.
function entzerre(m, striche, namen, streckenTexte, kantenMasse, { aussenZuerst = false } = {}) {
  const zahl = (e, x) => Number(e.getAttribute(x));
  const linie = (l) => [zahl(l, 'x1'), zahl(l, 'y1'), zahl(l, 'x2'), zahl(l, 'y2')];
  const linien = striche.map(linie), feste = striche.filter((l) => !l.getAttribute('class').includes('verdeckt')).map(linie);
  const kasten = (x, y, el) => { const w = (el.getAttribute('class').includes('punktname') ? 5.6 : 4.1) * el.textContent.length + 2; return [x - w, y - 12, x + w, y + 3]; };
  const schneidet = ([x1, y1, x2, y2], k) => {
    let t0 = 0, t1 = 1;
    for (const [p, q] of [[x1 - x2, x1 - k[0]], [x2 - x1, k[2] - x1], [y1 - y2, y1 - k[1]], [y2 - y1, k[3] - y1]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const t = q / p;
      if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  };
  const belegt = kantenMasse.map((el) => kasten(zahl(el, 'x'), zahl(el, 'y'), el));
  const frei = (k, welche = linien) => k[0] >= 1 && k[1] >= 1 && k[2] <= m.B - 1 && k[3] <= m.H - 1 && !welche.some((l) => schneidet(l, k)) && !belegt.some((o) => k[0] < o[2] + 5 && o[0] < k[2] + 5 && k[1] < o[3] + 4 && o[1] < k[3] + 4);
  const setze = (el, orte) => {
    const ort = orte.find((o) => frei(kasten(o[0], o[1], el))) ?? orte.find((o) => frei(kasten(o[0], o[1], el), feste)) ?? orte[0];
    el.setAttribute('x', Z(ort[0])); el.setAttribute('y', Z(ort[1]));
    belegt.push(kasten(ort[0], ort[1], el));
  };
  for (const n of namen) {
    const x0 = zahl(n.el, 'x'), y0 = zahl(n.el, 'y'), w0 = Math.atan2(n.y - (y0 - 5.5), x0 - n.x), orte = [[x0, y0]];
    for (const weit of [15, 20]) for (const d of [0, 35, -35, 70, -70, 105, -105, 140, -140, 180]) orte.push([n.x + weit * Math.cos(w0 + rad(d)), n.y - weit * Math.sin(w0 + rad(d)) + 5.5]);
    setze(n.el, orte);
  }
  const zeigerStriche = [];
  for (const st of streckenTexte) {
    const x0 = zahl(st.el, 'x'), y0 = zahl(st.el, 'y') - 5, d = [st.r[0] - st.p[0], st.r[1] - st.p[1]], l = Math.hypot(...d) || 1;
    let nv = [-d[1] / l, d[0] / l];
    const mx = (st.p[0] + st.r[0]) / 2, my = (st.p[1] + st.r[1]) / 2;
    if (nv[0] * (x0 - mx) + nv[1] * (y0 - my) < 0) nv = [-nv[0], -nv[1]];
    const breit = 6 + 4.3 * st.el.textContent.length, abst = 10 + Math.abs(nv[0]) * breit / 2 + Math.abs(nv[1]) * 7, orte = [[x0, y0 + 5]];
    const platz = (t, seite, mal) => [st.p[0] + t * d[0] + seite * mal * abst * nv[0], st.p[1] + t * d[1] + seite * mal * abst * nv[1] + 5];
    // Maße an zusammengesetzten Körpern bleiben lieber außen, auch etwas weiter weg, bevor sie in den Körper rücken.
    if (aussenZuerst) for (const seite of [1, -1]) for (const mal of seite === 1 ? [1, 1.3, 1.6, 2] : [1, 1.3]) for (const t of [0.5, 0.38, 0.62, 0.27, 0.73]) orte.push(platz(t, seite, mal));
    else for (const mal of [1, 1.3]) for (const t of [0.5, 0.38, 0.62, 0.27, 0.73]) for (const seite of [1, -1]) orte.push(platz(t, seite, mal));
    // Kapitel 7 (ADR 0084): In schmalen Pyramiden ist neben der Strecke kein Platz. Dann steht das Maß weiter außen, waagerecht
    // neben dem Körper, und ein feiner Zeiger führt zur Mitte der Strecke.
    if (orte.some((o) => frei(kasten(o[0], o[1], st.el)) || (!aussenZuerst && frei(kasten(o[0], o[1], st.el), feste)))) { setze(st.el, orte); continue; }
    const aussen = [];
    for (const t of [0.5, 0.38, 0.62, 0.27, 0.73]) for (const weit of [1.6, 2, 2.5, 3, 3.6, 4.3]) for (const seite of [1, -1]) {
      const fx = st.p[0] + t * d[0], fy = st.p[1] + t * d[1];
      aussen.push([fx + seite * weit * abst, fy + 5, fx, fy]);
    }
    // Version 0.113 (ADR 0097, Audit 8–10 S012): Ein Maß mit Zeiger hält mehr Abstand nach oben und unten, und sein Zeiger kreuzt keinen anderen.
    // Sonst lagen „h_K = ?“ und „h_s = 10 cm“ dicht übereinander, und die Zeiger überkreuzten sich.
    const weit = (k) => [k[0], k[1] - 8, k[2], k[3] + 8];
    const kreuzt = (o) => zeigerStriche.some((z) => { const r = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); const p1 = [o[0], o[1] - 5], p2 = [o[2], o[3]], q1 = [z[0], z[1]], q2 = [z[2], z[3]];
      return r(p1, p2, q1) * r(p1, p2, q2) < 0 && r(q1, q2, p1) * r(q1, q2, p2) < 0; });
    const ort = aussen.find((o) => frei(weit(kasten(o[0], o[1], st.el))) && !kreuzt(o)) ?? aussen.find((o) => frei(kasten(o[0], o[1], st.el)));
    if (!ort) { setze(st.el, orte); continue; }
    st.el.setAttribute('x', Z(ort[0])); st.el.setAttribute('y', Z(ort[1]));
    belegt.push(kasten(ort[0], ort[1], st.el));
    const rand = ort[0] - Math.sign(ort[0] - ort[2]) * (breit / 2);
    st.zeiger = s('line', { x1: Z(rand), y1: Z(ort[1] - 5), x2: Z(ort[2]), y2: Z(ort[3]), class: 'zeiger' });
    zeigerStriche.push([rand, ort[1] - 5, ort[2], ort[3]]);
  }
}

// Der Name einer Ecke steht außen: in der Richtung vom Mittelpunkt des Körpers weg, um die Kanten an dieser Ecke herum gedreht.
function namenText(m, p, c2, n, k, P) {
  const richt = (u) => Math.atan2(u[1], u[0]);
  const raus = richt([p[0] - c2[0], p[1] - c2[1]]);
  const kantenRicht = k.kanten.filter((e) => e.includes(n)).map((e) => { const o = P(k.punkte.get(e[0] === n ? e[1] : e[0])); return richt([o[0] - p[0], o[1] - p[1]]); });
  // Die Richtung mit dem größten Abstand zu allen Kanten, nahe an „raus“.
  let best = raus, gut = -1;
  for (let d = -80; d <= 80; d += 5) {
    const w = raus + rad(d), abst = Math.min(...kantenRicht.map((x) => { const t = Math.abs(((w - x) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); return t; }));
    const wert = abst - Math.abs(rad(d)) * 0.25;
    if (wert > gut) { gut = wert; best = w; }
  }
  const x = m.X(p[0]) + 15 * Math.cos(best), y = m.Y(p[1]) - 15 * Math.sin(best);
  return s('text', { x: Z(x), y: Z(y + 5.5), 'text-anchor': 'middle', class: 'punktname' }, n);
}
// Beim Quader stehen die Namen fest: D und F liegen im Bild innerhalb der Vorderfläche, ihre Namen stehen dort neben der Ecke.
const QUADERNAMEN = { A: 225, B: 315, C: 0, D: 135, E: 180, F: 225, G: 45, H: 135 };
function festerName(m, p, n) {
  const w = rad(QUADERNAMEN[n]), x = m.X(p[0]) + 14 * Math.cos(w), y = m.Y(p[1]) - 14 * Math.sin(w);
  return s('text', { x: Z(x), y: Z(y + 5.5), 'text-anchor': 'middle', class: 'punktname' }, n);
}
// Klasse 8, Kapitel 6: Ein Maß an einer Kante der Grundfläche steht außen an dieser Fläche (nicht außen am ganzen Körper),
// sonst rutscht es bei einer schrägen Seite auf die falsche Seite der Kante.
function flaechenMitte(k, P, ms) {
  const n = k.punkte.size / 2, namen = [...k.punkte.keys()], i = namen.indexOf(ms.von), j = namen.indexOf(ms.bis);
  const gruppe = i < n && j < n ? namen.slice(0, n) : i >= n && j >= n ? namen.slice(n) : [ms.von, ms.bis, namen[(i + n) % (2 * n)], namen[(j + n) % (2 * n)]];
  // Eine Kante nach hinten: außen ist, was vom ganzen Körper wegzeigt.
  const punkte = (i < n) === (j < n) ? gruppe.map((x) => k.punkte.get(x)) : [...k.punkte.values()];
  const p2 = punkte.map(P);
  return [p2.reduce((a, p) => a + p[0], 0) / p2.length, p2.reduce((a, p) => a + p[1], 0) / p2.length];
}
let karoNr = 0;
function karoVorn(m, b) {
  const us = b.grund.map((p) => p[0]), vs = b.grund.map((p) => p[1]), id = `karo-${++karoNr}`;
  const clip = s('clipPath', { id }, s('path', { d: pfad(m, b.grund) }));
  const g = s('g', { 'clip-path': `url(#${id})` });
  for (let u = Math.ceil(Math.min(...us)); u <= Math.max(...us); u++) g.append(s('line', { x1: m.X(u), y1: m.Y(Math.min(...vs)), x2: m.X(u), y2: m.Y(Math.max(...vs)), class: 'karo vorn' }));
  for (let v = Math.ceil(Math.min(...vs)); v <= Math.max(...vs); v++) g.append(s('line', { x1: m.X(Math.min(...us)), y1: m.Y(v), x2: m.X(Math.max(...us)), y2: m.Y(v), class: 'karo vorn' }));
  return [clip, g];
}
// Höhe in der Grundfläche: gestrichelt, mit dem Zeichen für den rechten Winkel am Fußpunkt.
function hoeheImBild(m, b, P, hh) {
  const liegend = b.liegend !== false, P2 = (p) => P(liegend ? [p[0], 0, p[1]] : [p[0], p[1], b.h]);
  const a = P2(hh.von), f = P2(hh.bis), linien = [s('line', { x1: m.X(a[0]), y1: m.Y(a[1]), x2: m.X(f[0]), y2: m.Y(f[1]), class: 'hoehe' })];
  if (hh.winkel !== false && hh.t) {
    // Zwei kurze Schenkel am Fußpunkt (nicht an einer Trennlinie ohne Maß): einer zur Höhe hin, einer quer dazu (in der Grundfläche gedreht).
    const d = [hh.von[0] - hh.bis[0], hh.von[1] - hh.bis[1]], l = Math.hypot(...d) || 1, e = [d[0] / l, d[1] / l], vz = hh.seite === 'links' ? -1 : 1, qv = [vz * e[1], -vz * e[0]], k = Math.min(0.35, l / 3);
    const p1 = P2([hh.bis[0] + k * e[0], hh.bis[1] + k * e[1]]), p2 = P2([hh.bis[0] + k * e[0] + k * qv[0], hh.bis[1] + k * e[1] + k * qv[1]]), p3 = P2([hh.bis[0] + k * qv[0], hh.bis[1] + k * qv[1]]);
    linien.push(s('path', { d: `M${m.X(p1[0])} ${m.Y(p1[1])} L${m.X(p2[0])} ${m.Y(p2[1])} L${m.X(p3[0])} ${m.Y(p3[1])}`, class: 'rechterwinkel' }));
  }
  if (!hh.t) return [linien, null];
  const mx = (a[0] + f[0]) / 2, my = (a[1] + f[1]) / 2, breit = 6 + 4.3 * hh.t.length, vz = hh.seite === 'links' ? -1 : 1;
  const senkrecht = Math.abs(a[0] - f[0]) < 1e-9;
  return [linien, s('text', { x: Z(m.X(mx) + (senkrecht ? vz * (7 + breit / 2) : 0)), y: Z(m.Y(my) + (senkrecht ? 5 : vz * -9)), 'text-anchor': 'middle', class: 'masszahl' }, hh.t)];
}
function massText(m, p, r, c2, t, innen = false, zeichen = 4.3) {
  const mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2, d = [r[0] - p[0], r[1] - p[1]], l = Math.hypot(...d) || 1;
  let nv = [-d[1] / l, d[0] / l];
  if ((nv[0] * (mx - c2[0]) + nv[1] * (my - c2[1]) < 0) !== Boolean(innen)) nv = [-nv[0], -nv[1]];
  const breit = 6 + zeichen * t.length, abst = 10 + Math.abs(nv[0]) * breit / 2 + Math.abs(nv[1]) * 7;
  return s('text', { x: Z(m.X(mx) + abst * nv[0]), y: Z(m.Y(my) - abst * nv[1] + 5), 'text-anchor': 'middle', class: 'masszahl' }, t);
}
function augenTexte(m, k, P, augen) {
  const fl = { oben: ['E', 'F', 'G', 'H'], vorne: ['A', 'B', 'F', 'E'], rechts: ['B', 'C', 'G', 'F'] };
  return Object.entries(augen).filter(([, z]) => z != null).map(([w, z]) => { const c = P(mitte3(fl[w].map((n) => k.punkte.get(n)))); return s('text', { x: m.X(c[0]), y: Z(m.Y(c[1]) + 7), 'text-anchor': 'middle', class: 'augenzahl' }, String(z)); });
}
function vornePfeil(m, k, P) {
  const ps = [...k.punkte.values()], x0 = Math.min(...ps.map((p) => p[0])), x1 = Math.max(...ps.map((p) => p[0]));
  const u = P([(x0 + x1) / 2, 0, 0]);
  const x = m.X(u[0]), y = m.Y(u[1]) + 8;
  return [s('path', { d: `M${x} ${y + 16} L${x} ${y + 2} M${x - 5} ${y + 8} L${x} ${y + 2} L${x + 5} ${y + 8}`, class: 'pfeil' }), s('text', { x: x + 8, y: y + 18, class: 'bildtext' }, 'vorne')];
}

// ---------- Prisma mit beliebiger Grundfläche (Klasse 8, Kapitel 6) ----------
// Die Grundfläche darf Einbuchtungen haben (L- und T-Form). Deshalb wird jede Kante in Stücke geteilt und für jedes Stück geprüft,
// ob eine Fläche davor liegt: Ein Sehstrahl vom Stück zum Betrachter trifft dann eine Fläche des Körpers.
const EPS = 1e-7;
function inVieleck(p, ecken) {
  let innen = false;
  for (let i = 0, j = ecken.length - 1; i < ecken.length; j = i++) {
    const [xi, yi] = ecken[i], [xj, yj] = ecken[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) innen = !innen;
  }
  return innen;
}
// Liegt vor dem Punkt p (auf dem Weg zum Betrachter) eine Fläche des Körpers?
export function verdecktImPrisma(k, p, q = TIEFE) {
  const d = blick(q).map((x) => -x);
  return k.flaechen.some((f, i) => {
    const ecken = f.map((n) => k.punkte.get(n)), nv = k.aussen[i], nd = skal(nv, d);
    if (Math.abs(nd) < EPS) return false;
    const t = skal(nv, minus(ecken[0], p)) / nd;
    if (t < 1e-4) return false;
    const treffer = [p[0] + t * d[0], p[1] + t * d[1], p[2] + t * d[2]], weg = [0, 1, 2].reduce((a, j) => (Math.abs(nv[j]) > Math.abs(nv[a]) ? j : a), 0), zwei = (x) => x.filter((_, j) => j !== weg);
    return inVieleck(zwei(treffer), ecken.map(zwei));
  });
}
// Stücke jeder Kante mit dem Kennzeichen verdeckt: [{ kante: [x, y], von, bis (Anteile 0 bis 1), verdeckt }].
export function kantenstuecke(k, q = TIEFE) {
  const P = (p) => [p[0] + q * p[1], p[2] + q * p[1]], zwei = k.kanten.map(([x, y]) => [P(k.punkte.get(x)), P(k.punkte.get(y))]);
  const schnitt = ([a, b], [c, e]) => { const r = [b[0] - a[0], b[1] - a[1]], s2 = [e[0] - c[0], e[1] - c[1]], n = r[0] * s2[1] - r[1] * s2[0]; if (Math.abs(n) < EPS) return null;
    const t = ((c[0] - a[0]) * s2[1] - (c[1] - a[1]) * s2[0]) / n, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / n; return t > 1e-4 && t < 1 - 1e-4 && u > -1e-4 && u < 1 + 1e-4 ? t : null; };
  const liste = [];
  k.kanten.forEach(([x, y], i) => {
    const teile = [0, 1, ...zwei.map((z, j) => (j === i ? null : schnitt(zwei[i], z))).filter((t) => t != null)].sort((a, b) => a - b).filter((t, j, l) => j === 0 || t - l[j - 1] > 1e-4);
    const a = k.punkte.get(x), b = k.punkte.get(y);
    for (let j = 0; j < teile.length - 1; j++) {
      const t = (teile[j] + teile[j + 1]) / 2, verdeckt = verdecktImPrisma(k, [0, 1, 2].map((c) => a[c] + t * (b[c] - a[c])), q), letzt = liste.at(-1);
      if (letzt && letzt.kante[0] === x && letzt.kante[1] === y && letzt.verdeckt === verdeckt) letzt.bis = teile[j + 1]; else liste.push({ kante: [x, y], von: teile[j], bis: teile[j + 1], verdeckt });
    }
  });
  return liste;
}
function grundBild(b) {
  const k = eckigerKoerper(b), q = b.tiefe ?? TIEFE, P = (p) => [p[0] + q * p[1], p[2] + q * p[1]], liegend = b.liegend !== false, n = b.grund.length;
  const m = rahmen([...k.punkte.values()].map(P), b.masse?.length || b.namen ? { rand: 46 } : {});
  const svg = svgVon(m, 'form-prisma', beschreibung(b)), mark = b.markiert ?? {};
  const markFl = (f) => (mark.flaechen ?? []).some((g) => g.length === f.length && g.every((x) => f.includes(x)));
  // Flächen von hinten nach vorn: zuerst die Seitenflächen, zuletzt die Fläche, vor der nichts liegen kann (liegend vorn, stehend oben).
  const nah = (i) => { const p = b.grund[i - 2], r = b.grund[(i - 1) % n]; return liegend ? (p[0] + r[0] + p[1] + r[1]) / 2 : (p[0] + r[0] - p[1] - r[1]) / 2; };
  const seiten = k.flaechen.map((_, i) => i).filter((i) => i >= 2 && (skal(k.aussen[i], blick(q)) < -1e-9 || markFl(k.flaechen[i]))).sort((i, j) => nah(i) - nah(j));
  const zuletzt = liegend ? 0 : 1, hinten = liegend ? 1 : 0;
  for (const i of [...(markFl(k.flaechen[hinten]) ? [hinten] : []), ...seiten, zuletzt]) {
    const f = k.flaechen[i], nv = k.aussen[i], l = Math.hypot(...nv), sichtbar = skal(nv, blick(q)) < -1e-9;
    svg.append(s('path', { d: pfad(m, f.map((x) => P(k.punkte.get(x)))), class: `flaeche ton-${TON(nv.map((x) => x / l))}${markFl(f) ? ' markiert' : ''}${sichtbar ? '' : ' hinten'}` }));
  }
  if (b.karo && liegend) svg.append(...karoVorn(m, b));
  const markK = (x, y) => (mark.kanten ?? []).some(([p, r]) => (p === x && r === y) || (p === y && r === x));
  const linien = [];
  for (const st of kantenstuecke(k, q)) {
    if (st.verdeckt && b.verdeckt === 'ohne') continue;
    const [x, y] = st.kante, a = P(k.punkte.get(x)), e = P(k.punkte.get(y)), auf = (t) => [a[0] + t * (e[0] - a[0]), a[1] + t * (e[1] - a[1])], p = auf(st.von), r = auf(st.bis);
    linien.push(s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: m.X(r[0]), y2: m.Y(r[1]), class: `kante${st.verdeckt && b.verdeckt !== 'durchgezogen' ? ' verdeckt' : ''}${markK(x, y) ? ' markiert' : ''}`, 'data-kante': `${x}${y}` }));
  }
  linien.sort((u, v) => (u.getAttribute('class').includes('verdeckt') ? 0 : 1) - (v.getAttribute('class').includes('verdeckt') ? 0 : 1));
  svg.append(...linien);
  const c2 = P(mitte3([...k.punkte.values()])), texte = [];
  // Kein Text liegt auf einer Kante oder auf einem anderen Text: Sonst rückt er an der Kante entlang oder auf ihre andere Seite.
  const zahl = (e, x) => Number(e.getAttribute(x)), strecken = linien.map((l) => [zahl(l, 'x1'), zahl(l, 'y1'), zahl(l, 'x2'), zahl(l, 'y2')]), belegt = [];
  const kasten = ([x, y], t, gross) => { const w = (gross ? 12 : 7.8) * t.length + 2; return [x - w / 2, y - 8, x + w / 2, y + 8]; };
  const trifft = ([x1, y1, x2, y2], ka) => { for (let i = 0; i <= 60; i++) { const x = x1 + (x2 - x1) * i / 60, y = y1 + (y2 - y1) * i / 60; if (x > ka[0] && x < ka[2] && y > ka[1] && y < ka[3]) return true; } return false; };
  const frei = (ka, rand) => (!rand || (ka[0] >= 1 && ka[1] >= 1 && ka[2] <= m.B - 1 && ka[3] <= m.H - 1)) && !belegt.some((o) => ka[0] < o[2] + 3 && o[0] < ka[2] + 3 && ka[1] < o[3] + 2 && o[1] < ka[3] + 2) && !strecken.some((st) => trifft(st, ka));
  const setze = (text, t, orte, gross = false) => {
    const v = gross ? 5.5 : 5, ort = [zahl(text, 'x'), zahl(text, 'y') - v];
    const wahl = frei(kasten(ort, t, gross), false) ? ort : orte(ort).find((o) => frei(kasten(o, t, gross), true)) ?? ort;
    text.setAttribute('x', Z(wahl[0])); text.setAttribute('y', Z(wahl[1] + v)); belegt.push(kasten(wahl, t, gross)); texte.push(text);
  };
  // An einer Strecke: erst entlang der Strecke verschieben, dann auf die andere Seite, zuletzt weiter weg.
  // Das Maß einer Höhe bleibt immer direkt an der Höhe.
  const anStrecke = ([x1, y1, x2, y2], weit = [1, -1, 1.5, -1.5, 2.1, -2.1]) => (ort) => { const o = [ort[0] - (x1 + x2) / 2, ort[1] - (y1 + y2) / 2];
    return weit.flatMap((vz) => [0.5, 0.36, 0.64, 0.25, 0.75, 0.15, 0.85].map((t) => [x1 + t * (x2 - x1) + vz * o[0], y1 + t * (y2 - y1) + vz * o[1]])).slice(1); };
  for (const hh of b.hoehen ?? []) { const [striche, text] = hoeheImBild(m, b, P, hh); svg.append(...striche); const st = [zahl(striche[0], 'x1'), zahl(striche[0], 'y1'), zahl(striche[0], 'x2'), zahl(striche[0], 'y2')]; strecken.push(st); if (text) setze(text, hh.t, anStrecke(st, [1, -1])); }
  for (const [name, p3] of k.punkte) {
    const p = P(p3), ecke = [m.X(p[0]), m.Y(p[1])];
    if ((mark.ecken ?? []).includes(name)) svg.append(s('circle', { cx: ecke[0], cy: ecke[1], r: 4.2, class: 'ecke markiert' }));
    // Ein Eckenname dreht sich um seine Ecke, bis er frei steht.
    if (b.namen === true || (Array.isArray(b.namen) && b.namen.includes(name))) setze(namenText(m, p, c2, name, k, P), name, (ort) => { const w0 = Math.atan2(ort[1] - ecke[1], ort[0] - ecke[0]);
      return [15, 19, 24, 30].flatMap((r) => [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6].map((i) => [ecke[0] + r * Math.cos(w0 + rad(20 * i)), ecke[1] + r * Math.sin(w0 + rad(20 * i))])); }, true);
  }
  for (const ms of b.masse ?? []) { const a = P(k.punkte.get(ms.von)), e = P(k.punkte.get(ms.bis));
    setze(massText(m, a, e, grundAussen(b, k, P, ms) ?? flaechenMitte(k, P, ms), ms.t, ms.innen), ms.t, anStrecke([m.X(a[0]), m.Y(a[1]), m.X(e[0]), m.Y(e[1])])); }
  svg.append(...texte);
  return svg;
}
// Ein Maß an einer Seite der Grundfläche steht außen an dieser Seite, auch an einer Einbuchtung (L- und T-Form).
// Zurück kommt ein Punkt auf der Innenseite der Kante: Das Maß wird von ihm weg gesetzt.
function grundAussen(b, k, P, ms) {
  const n = b.grund.length, namen = [...k.punkte.keys()], i = namen.indexOf(ms.von), j = namen.indexOf(ms.bis);
  if ((i < n) !== (j < n) || ((i % n) + 1) % n !== j % n) return null;
  const p = b.grund[i % n], r = b.grund[j % n], l = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, au = [(r[1] - p[1]) / l, -(r[0] - p[0]) / l];
  const a3 = b.liegend !== false ? [au[0], 0, au[1]] : [au[0], au[1], 0], d = P(a3), a = P(k.punkte.get(ms.von)), e = P(k.punkte.get(ms.bis));
  return [(a[0] + e[0]) / 2 - d[0], (a[1] + e[1]) / 2 - d[1]];
}

// ---------- Würfelbau ----------
export function wuerfelbauBild(b, { klein = false } = {}) {
  const q = TIEFE, P = (p) => [p[0] + q * p[1], p[2] + q * p[1]];
  const ecken = b.wuerfel.flatMap(([x, y, z]) => [[x, y, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1], [x + 1, y, z]]).map(P);
  const m = rahmen(ecken, klein ? { breite: 150, hoehe: 120, kmax: 30, rand: 14, unten: b.vorne ? 18 : 0 } : { kmax: 40 });
  const svg = svgVon(m, 'form-wuerfelbau', beschreibung(b));
  const sortiert = [...b.wuerfel].sort((u, v) => v[1] - u[1] || u[2] - v[2] || u[0] - v[0]);
  for (const [x, y, z] of sortiert) {
    const vorne = [[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], oben = [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], rechts = [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]];
    // Version 0.125 (ADR 0106): blick 'vorne' oder 'oben' färbt die Flächen, die man aus dieser Richtung sieht.
    for (const [f, t] of [[vorne, 'vorne'], [oben, 'oben'], [rechts, 'rechts']]) svg.append(s('path', { d: pfad(m, f.map(P)), class: `wuerfelflaeche ton-${t}${b.blick === t ? ' blick' : ''}` }));
  }
  if (b.vorne) svg.append(...vornePfeil(m, { punkte: new Map(b.wuerfel.flatMap(([x, y, z]) => [[`${x}${y}${z}a`, [x, y, z]], [`${x}${y}${z}b`, [x + 1, y, z]]])) }, P));
  return svg;
}

// ---------- Körper aus Quadern (Klasse 6, Kapitel 6) ----------
// Der Körper wird in Zellen zerlegt (an jeder Kante eines Teils ein Schnitt). Gezeichnet werden von hinten nach vorn die Flächen,
// die nach vorne, oben oder rechts frei liegen. Eine Linie steht dort, wo die Fläche endet; zwischen zwei Teilen ist sie gestrichelt.
export function quaderbauZellen(b) {
  const schnitte = (von, lang) => { const w = new Set(); for (const t of b.teile) { w.add(t[von]); w.add(t[von] + t[lang]); if (b.raster) for (let k = Math.ceil(t[von]); k < t[von] + t[lang]; k++) w.add(k); } return [...w].sort((p, q) => p - q); };
  const xs = schnitte('x', 'a'), ys = schnitte('y', 'b'), zs = schnitte('z', 'c');
  const teilVon = (i, j, k) => { if (i < 0 || j < 0 || k < 0 || i >= xs.length - 1 || j >= ys.length - 1 || k >= zs.length - 1) return -1;
    const m = [(xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2];
    return b.teile.findIndex((t) => m[0] > t.x && m[0] < t.x + t.a && m[1] > t.y && m[1] < t.y + t.b && m[2] > t.z && m[2] < t.z + t.c); };
  return { xs, ys, zs, teilVon };
}
function quaderbauBild(b) {
  const q = TIEFE, P = (p) => [p[0] + q * p[1], p[2] + q * p[1]];
  const { xs, ys, zs, teilVon } = quaderbauZellen(b);
  const ecken = b.teile.flatMap((t) => [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => P([t.x + i * t.a, t.y + j * t.b, t.z + k * t.c])))));
  // Mit Maßen wird ein zusammengesetzter Körper größer gezeichnet, damit die Maße auch an kurzen Kanten Platz haben.
  const m = rahmen(ecken, b.masse?.length ? { rand: 58, ...(b.teile.length > 1 ? { breite: 340, hoehe: 280 } : {}) } : { rand: RAND });
  const svg = svgVon(m, 'form-quaderbau', beschreibung(b));
  // Jede Richtung: Nachbar, zu dem die Fläche frei liegt, und die zwei Achsen, die die Fläche aufspannen.
  const RICHT = [
    { ton: 'vorne', n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
    { ton: 'oben', n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
    { ton: 'rechts', n: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] },
  ];
  const frei = (c, r) => teilVon(c[0], c[1], c[2]) >= 0 && teilVon(c[0] + r.n[0], c[1] + r.n[1], c[2] + r.n[2]) < 0;
  const plus = (c, d, f = 1) => [c[0] + f * d[0], c[1] + f * d[1], c[2] + f * d[2]];
  const zellen = [];
  for (let j = ys.length - 2; j >= 0; j--) for (let k = 0; k < zs.length - 1; k++) for (let i = 0; i < xs.length - 1; i++) if (teilVon(i, j, k) >= 0) zellen.push([i, j, k]);
  const K = (c) => [[xs[c[0]], xs[c[0] + 1]], [ys[c[1]], ys[c[1] + 1]], [zs[c[2]], zs[c[2] + 1]]];
  for (const c of zellen) {
    const teil = teilVon(...c), g = K(c);
    for (const r of RICHT) {
      if (!frei(c, r)) continue;
      // Ecke der Fläche: Grundpunkt auf der freien Seite, dann entlang u und v.
      const o = [0, 1, 2].map((d) => (r.n[d] > 0 ? g[d][1] : g[d][0]));
      const lu = [0, 1, 2].reduce((sum, d) => sum + r.u[d] * (g[d][1] - g[d][0]), 0), lv = [0, 1, 2].reduce((sum, d) => sum + r.v[d] * (g[d][1] - g[d][0]), 0);
      const p = [o, plus(o, r.u, lu), plus(plus(o, r.u, lu), r.v, lv), plus(o, r.v, lv)];
      svg.append(s('path', { d: pfad(m, p.map(P)), class: `flaeche ton-${r.ton}${b.zerlegt && teil % 2 === 1 ? ' teil-b' : ''}` }));
      // Vier Ränder: gegen den Nachbarn in der Ebene der Fläche.
      const raender = [[p[0], p[1], r.v, -1], [p[1], p[2], r.u, 1], [p[2], p[3], r.v, 1], [p[3], p[0], r.u, -1]];
      for (const [von, bis, d, vz] of raender) {
        const nb = plus(c, d, vz), nbTeil = teilVon(...nb), weiter = nbTeil >= 0 && frei(nb, r);
        const klasse = !weiter ? 'kante' : nbTeil !== teil && b.zerlegt ? 'kante schnitt' : b.raster ? 'rasterlinie' : nbTeil !== teil && b.fugen ? 'kante' : null;
        if (!klasse) continue;
        const a2 = P(von), e2 = P(bis);
        svg.append(s('line', { x1: m.X(a2[0]), y1: m.Y(a2[1]), x2: m.X(e2[0]), y2: m.Y(e2[1]), class: klasse }));
      }
    }
  }
  const mitte = P(mitte3(b.teile.flatMap((t) => [[t.x, t.y, t.z], [t.x + t.a, t.y + t.b, t.z + t.c]])));
  for (const ms of b.masse ?? []) {
    const p = P(ms.von), r = P(ms.bis), mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2;
    const breit = 4 + 7 * ms.t.length;
    const seite = ms.seite ?? (ms.von[0] !== ms.bis[0] ? (my >= mitte[1] ? 'oben' : 'unten') : ms.von[2] !== ms.bis[2] ? (mx <= mitte[0] ? 'links' : 'rechts') : 'schraeg');
    const [dx, dy] = { oben: [0, -9], unten: [0, 19], links: [-(8 + breit / 2), 5], rechts: [8 + breit / 2, 5], schraeg: [10 + breit / 2, 12], 'schraeg-links': [-(8 + breit / 2), -3] }[seite];
    svg.append(s('text', { x: Z(m.X(mx) + dx), y: Z(m.Y(my) + dy), 'text-anchor': 'middle', class: 'masszahl' }, ms.t));
  }
  return svg;
}

// ---------- Runde Körper ----------
// Ellipsen ohne Schrägbild: Die Grundfläche ist eine liegende Ellipse (Höhe 0,4 · Radius), die hintere Hälfte ist gestrichelt.
function rundBild(b) {
  const r = b.r, ry = 0.4 * r, hoch = b.form === 'kugel' ? 2 * r : b.h;
  const m = rahmen([[-r, -ry], [r, -ry], [r, hoch + (b.form === 'zylinder' ? ry : 0)], [-r, hoch]], { kmax: 40 });
  const svg = svgVon(m, `form-${b.form}`, beschreibung(b));
  const bogen = (cy, von, bis, kl) => { // Ellipsenbogen von Winkel von bis bis (Grad, gegen den Uhrzeigersinn, 0 rechts)
    const pkt = []; for (let i = 0; i <= 48; i++) { const w = rad(von + ((bis - von) * i) / 48); pkt.push([r * Math.cos(w), cy + ry * Math.sin(w)]); }
    return s('path', { d: `M${pkt.map((p) => `${m.X(p[0])} ${m.Y(p[1])}`).join(' L')}`, class: kl });
  };
  const ell = (cy, kl) => s('ellipse', { cx: m.X(0), cy: m.Y(cy), rx: Z(r * m.k), ry: Z(ry * m.k), class: kl });
  if (b.form === 'zylinder') {
    svg.append(s('path', { d: `M${m.X(-r)} ${m.Y(0)} L${m.X(-r)} ${m.Y(b.h)} L${m.X(r)} ${m.Y(b.h)} L${m.X(r)} ${m.Y(0)} A${Z(r * m.k)} ${Z(ry * m.k)} 0 0 1 ${m.X(-r)} ${m.Y(0)} Z`, class: 'flaeche ton-vorne' }));
    svg.append(ell(b.h, `flaeche ton-oben${b.markiert?.flaechen?.includes('oben') ? ' markiert' : ''}`));
    svg.append(bogen(0, 0, 180, 'kante verdeckt'), bogen(0, 180, 360, 'kante'));
    svg.append(s('line', { x1: m.X(-r), y1: m.Y(0), x2: m.X(-r), y2: m.Y(b.h), class: 'kante' }), s('line', { x1: m.X(r), y1: m.Y(0), x2: m.X(r), y2: m.Y(b.h), class: 'kante' }), ell(b.h, 'kante rund'));
  } else if (b.form === 'kegel') {
    const H = b.h, yt = (ry * ry) / H, xt = r * Math.sqrt(Math.max(0, 1 - (yt * yt) / (ry * ry))), wt = (Math.atan2(yt / ry, xt / r) * 180) / Math.PI;
    svg.append(s('path', { d: `M${m.X(-xt)} ${m.Y(yt)} L${m.X(0)} ${m.Y(H)} L${m.X(xt)} ${m.Y(yt)} A${Z(r * m.k)} ${Z(ry * m.k)} 0 1 1 ${m.X(-xt)} ${m.Y(yt)} Z`, class: 'flaeche ton-vorne' }));
    svg.append(bogen(0, wt, 180 - wt, 'kante verdeckt'), bogen(0, 180 - wt, 360 + wt, 'kante'));
    svg.append(s('line', { x1: m.X(-xt), y1: m.Y(yt), x2: m.X(0), y2: m.Y(H), class: 'kante' }), s('line', { x1: m.X(xt), y1: m.Y(yt), x2: m.X(0), y2: m.Y(H), class: 'kante' }));
    if (b.spitze) svg.append(s('circle', { cx: m.X(0), cy: m.Y(H), r: 4.2, class: 'ecke markiert' }));
  } else {
    svg.append(s('circle', { cx: m.X(0), cy: m.Y(r), r: Z(r * m.k), class: 'flaeche ton-vorne kante' }));
    svg.append(bogen(r, 0, 180, 'kante verdeckt duenn'), bogen(r, 180, 360, 'kante duenn'));
  }
  return svg;
}

// ---------- Klasse 9, Kapitel 7 (ADR 0084): Zylinder im Schrägbild und Körper aus Zylindern, Quadern und Pyramiden ----------
// Wie im Buch: Die Grundfläche des Zylinders ist eine Ellipse, so breit wie der Durchmesser und halb so hoch (halbe Tiefe). Die hintere
// Hälfte der unteren Ellipse ist gestrichelt. Quader und Pyramiden stehen im Schrägbild wie oben (1 cm Tiefe ist eine halbe Kästchendiagonale).
// Die Teile werden der Reihe nach gezeichnet, ein späteres Teil liegt über einem früheren: zuerst das untere, dann das aufgesetzte.
// b: { art: 'koerper', form: 'bau', teile: [
//        { form: 'zylinder', m: [x, y], z, r, h, innen?: r (Bohrung von oben bis unten, wie ein Rohr), loch?: true (verdeckte Bohrung), farbe? },
//        { form: 'quader', x, y, z, a, b, c, farbe? } (x nach rechts, y nach hinten, z nach oben; a, b, c Länge, Tiefe, Höhe),
//        { form: 'pyramide', grund: [[x, y]], z, h, spitze?: [x, y], innen?: true (von oben ausgefräst, die Spitze zeigt nach unten), farbe? } ],
//      masse?: [{ von: [x, y, z], bis: [x, y, z], t, linie?: true, seite?: 1 | −1, frage? }], namen?: [{ p: [x, y, z], t }],
//      deckel?: 'kreis' (Fehlerbild: Ellipse als Kreis), verdeckt?: 'gestrichelt' | 'ohne' | 'durchgezogen', einheit? }
const ELL = 0.5; // Höhe der Ellipse im Verhältnis zur Breite
function bauEcken(t) {
  if (t.form === 'kugel') return [[t.m[0] - t.r, t.m[1], t.z + t.r], [t.m[0] + t.r, t.m[1], t.z + t.r], [t.m[0], t.m[1], t.z - t.r * ELL * 0.3], [t.m[0], t.m[1], t.z + 2 * t.r]];
  if (t.form === 'halbkugel') { const u = t.kopf || t.innen ? -1 : 1; return [[t.m[0] - t.r, t.m[1], t.z], [t.m[0] + t.r, t.m[1], t.z], [t.m[0], t.m[1] - t.r, t.z], [t.m[0], t.m[1] + t.r, t.z], [t.m[0], t.m[1], t.z + u * t.r]]; }
  if (t.form === 'kegel') { const zb = t.kopf ? t.z + t.h : t.z, za = t.kopf ? t.z : t.innen ? t.z - t.h : t.z + t.h, sp = t.spitze ?? t.m; return [[t.m[0] - t.r, t.m[1], zb], [t.m[0] + t.r, t.m[1], zb], [t.m[0], t.m[1] - t.r, zb], [t.m[0], t.m[1] + t.r, zb], [sp[0], sp[1], za]]; }
  if (t.form === 'zylinder' && t.versatz) return [...[0, 1].flatMap((o) => { const x = t.m[0] + o * t.versatz[0], y = t.m[1] + o * t.versatz[1], z = t.z + o * t.h; return [[x - t.r, y, z], [x + t.r, y, z], [x, y - t.r, z], [x, y + t.r, z]]; })];
  if (t.form === 'quader' && t.versatz) return [[t.x, t.y, t.z], [t.x + t.a, t.y + t.b, t.z], [t.x + t.versatz[0], t.y + t.versatz[1], t.z + t.c], [t.x + t.a + t.versatz[0], t.y + t.b + t.versatz[1], t.z + t.c]];
  if (t.form === 'zylinder') return [[t.m[0] - t.r, t.m[1], t.z], [t.m[0] + t.r, t.m[1], t.z], [t.m[0], t.m[1] - t.r, t.z], [t.m[0], t.m[1] + t.r, t.z + t.h], [t.m[0] - t.r, t.m[1], t.z + t.h], [t.m[0] + t.r, t.m[1], t.z + t.h]];
  if (t.form === 'quader') return [[t.x, t.y, t.z], [t.x + t.a, t.y + t.b, t.z + t.c]];
  return [...t.grund.map(([x, y]) => [x, y, t.z]), [t.grund.reduce((s, p) => s + p[0], 0) / t.grund.length, t.grund.reduce((s, p) => s + p[1], 0) / t.grund.length, t.z + (t.innen ? -t.h : t.h)]];
}
export function bauKoerper(t) {
  // Quader und Pyramiden eines Baus als eckiger Körper (Punkte im Raum, Flächen, Kanten).
  if (t.form === 'quader') {
    const k = eckigerKoerper({ form: 'quader', a: t.a, b: t.b, c: t.c });
    for (const [n, p] of k.punkte) k.punkte.set(n, [p[0] + t.x + (t.versatz && p[2] > 0 ? t.versatz[0] : 0), p[1] + t.y + (t.versatz && p[2] > 0 ? t.versatz[1] : 0), p[2] + t.z]);
    return k;
  }
  const n = t.grund.length, sp = t.spitze ?? [t.grund.reduce((s, p) => s + p[0], 0) / n, t.grund.reduce((s, p) => s + p[1], 0) / n];
  const k = eckigerKoerper({ form: 'pyramide', grund: t.grund, spitze: sp, h: t.innen ? -t.h : t.h });
  for (const [x, p] of k.punkte) k.punkte.set(x, [p[0], p[1], p[2] + t.z]);
  return k;
}
// Mit einem Zylinder im Bau wird von vorn oben geblickt: Die Tiefe wird nur halb so hoch nach oben gezeichnet, nicht schräg. Dann ist jeder
// Kreis genau die Ellipse des Zylinders, und ein Quader zeigt Vorderfläche und Deckfläche. Ohne Zylinder gilt das Schrägbild wie oben.
let OEFFNUNGEN = 0;
export const bauVonVorn = (b) => b.teile.some((t) => ['zylinder', 'kegel', 'halbkugel', 'kugel'].includes(t.form));
function bauBild(b) {
  const vorn = bauVonVorn(b), q = TIEFE, P = vorn ? (p) => [p[0], p[2] + ELL * p[1]] : (p) => [p[0] + q * p[1], p[2] + q * p[1]];
  const richtung = vorn ? [0, 1, -ELL] : [-q, 1, -q];
  const alle = [...b.teile.flatMap((t) => bauEcken(t)), ...(b.masse ?? []).flatMap((x) => [x.von, x.bis]), ...(b.namen ?? []).map((x) => x.p)].map(P);
  // Fehlerbild „Kreis statt Ellipse“: Deckel und Boden ragen um r über und unter den Körper hinaus.
  if (b.deckel === 'kreis') for (const t of b.teile.filter((x) => x.form === 'zylinder')) for (const z of [t.z, t.z + t.h]) { const c = P([t.m[0], t.m[1], z]); alle.push([c[0], c[1] - t.r], [c[0], c[1] + t.r]); }
  const m = rahmen(alle, { rand: b.masse?.length ? Math.max(46, 18 + 7.5 * Math.max(...b.masse.map((x) => String(x.t).replace('_', '').length))) : 30, kmax: 48 });
  const svg = svgVon(m, 'form-bau', beschreibung(b));
  const striche = [], XY = (p) => `${m.X(p[0])} ${m.Y(p[1])}`, linie = (p, r, kl) => { const l = s('line', { x1: m.X(p[0]), y1: m.Y(p[1]), x2: m.X(r[0]), y2: m.Y(r[1]), class: kl }); striche.push(l); return l; };
  const versteckt = b.verdeckt === 'durchgezogen' ? 'kante' : 'kante verdeckt';
  const ellipse = (c, r, kl, ganz = b.deckel === 'kreis') => s('ellipse', { cx: m.X(c[0]), cy: m.Y(c[1]), rx: Z(r * m.k), ry: Z(r * (ganz ? 1 : ELL) * m.k), class: kl });
  const halbe = (c, r, vorn, kl) => { const ry = r * (b.deckel === 'kreis' ? 1 : ELL); return s('path', { d: `M${m.X(c[0] + r)} ${m.Y(c[1])} A${Z(r * m.k)} ${Z(ry * m.k)} 0 0 ${vorn ? 1 : 0} ${m.X(c[0] - r)} ${m.Y(c[1])}`, class: kl }); };
  // Klasse 10, Kapitel 3 (ADR 0088): Kegel, Halbkugel, Kugel und schiefer Zylinder. Bögen sind Linienzüge aus Punkten der Ellipse.
  const bogenPkt = (c, r, von, bis, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const w = von + ((bis - von) * i) / n; return [c[0] + r * Math.cos(w), c[1] + r * ELL * Math.sin(w)]; });
  const zug = (pts, kl, zu = false) => s('path', { d: `M${pts.map(XY).join(' L')}${zu ? ' Z' : ''}`, class: kl });
  const VOLL = 2 * Math.PI;
  const rundTeil = (t, ton) => {
    if (t.form === 'kugel') {
      const c = P([t.m[0], t.m[1], t.z + t.r]);
      svg.append(s('circle', { cx: m.X(c[0]), cy: m.Y(c[1]), r: Z(t.r * m.k), class: `flaeche ton-vorne kante${ton}` }));
      if (b.verdeckt !== 'ohne') svg.append(zug(bogenPkt(c, t.r, 0, Math.PI), 'kante verdeckt duenn rund'));
      svg.append(zug(bogenPkt(c, t.r, Math.PI, VOLL), 'kante duenn rund'));
      return;
    }
    if (t.form === 'halbkugel') {
      const c = P([t.m[0], t.m[1], t.z]), r = t.r, unten = t.kopf || t.innen;
      const kreis = Array.from({ length: 41 }, (_, i) => { const w = (Math.PI * i) / 40; return [c[0] + r * Math.cos(w), c[1] + (unten ? -1 : 1) * r * Math.sin(w)]; });
      if (t.innen) {
        svg.append(zug(bogenPkt(c, r, 0, VOLL), 'flaeche loch', true), zug(bogenPkt(c, r, 0, VOLL), 'kante rund', true));
        if (b.verdeckt !== 'ohne') svg.append(zug(kreis, 'kante verdeckt rund'));
        return;
      }
      if (unten) {
        svg.append(zug(kreis, `flaeche ton-vorne${ton}`, true), zug(kreis, 'kante rund'), zug(bogenPkt(c, r, 0, VOLL), `flaeche ton-oben${ton}`, true), zug(bogenPkt(c, r, 0, VOLL), 'kante rund', true));
        return;
      }
      svg.append(zug([...kreis, ...bogenPkt(c, r, Math.PI, VOLL)], `flaeche ton-vorne${ton}`, true));
      if (b.verdeckt !== 'ohne') svg.append(zug(bogenPkt(c, r, 0, Math.PI), `${versteckt} rund`));
      svg.append(zug(kreis, 'kante rund'), zug(bogenPkt(c, r, Math.PI, VOLL), 'kante rund'));
      return;
    }
    if (t.form === 'kegel') {
      const zb = t.kopf ? t.z + t.h : t.z, za = t.kopf ? t.z : t.innen ? t.z - t.h : t.z + t.h, sp = t.spitze ?? t.m;
      const c = P([t.m[0], t.m[1], zb]), a = P([sp[0], sp[1], za]), r = t.r, ry = r * ELL;
      const A = (a[0] - c[0]) / r, B = (a[1] - c[1]) / ry, R = Math.hypot(A, B), phi = Math.atan2(B, A), d = R > 1 ? Math.acos(1 / R) : 0;
      const pt = (w) => [c[0] + r * Math.cos(w), c[1] + ry * Math.sin(w)];
      if (t.innen) {
        svg.append(zug(bogenPkt(c, r, 0, VOLL), 'flaeche loch', true), zug(bogenPkt(c, r, 0, VOLL), 'kante rund', true));
        if (b.verdeckt !== 'ohne') svg.append(linie([c[0] - r, c[1]], a, 'kante verdeckt'), linie([c[0] + r, c[1]], a, 'kante verdeckt'));
        return;
      }
      if (t.kopf) {
        svg.append(zug([a, ...bogenPkt(c, r, phi - d, phi + d)], `flaeche ton-vorne${ton}`, true), zug(bogenPkt(c, r, 0, VOLL), `flaeche ton-oben${ton}`, true), zug(bogenPkt(c, r, 0, VOLL), 'kante rund', true));
        if (R > 1) svg.append(linie(a, pt(phi - d), 'kante'), linie(a, pt(phi + d), 'kante'));
        return;
      }
      svg.append(zug([a, ...bogenPkt(c, r, phi + d, phi - d + VOLL)], `flaeche ton-vorne${ton}`, true));
      if (R > 1 && b.verdeckt !== 'ohne') svg.append(zug(bogenPkt(c, r, phi - d, phi + d), `${versteckt} rund`));
      svg.append(zug(bogenPkt(c, r, phi + d, phi - d + VOLL), 'kante rund'));
      if (R > 1) svg.append(linie(a, pt(phi - d), 'kante'), linie(a, pt(phi + d), 'kante'));
      return;
    }
    // Schiefer Zylinder: Die Deckfläche ist um `versatz` verschoben; die Mantellinien berühren beide Ellipsen.
    const c0 = P([t.m[0], t.m[1], t.z]), c1 = P([t.m[0] + t.versatz[0], t.m[1] + t.versatz[1], t.z + t.h]), r = t.r, ry = r * ELL, v = [c1[0] - c0[0], c1[1] - c0[1]];
    let t0 = Math.atan2(-ry * v[0], r * v[1]);
    if (Math.cos(t0 + Math.PI / 2) * r * v[0] + Math.sin(t0 + Math.PI / 2) * ry * v[1] < 0) t0 += Math.PI;
    const pt = (c, w) => [c[0] + r * Math.cos(w), c[1] + ry * Math.sin(w)];
    svg.append(zug([pt(c0, t0), ...bogenPkt(c0, r, t0 + Math.PI, t0 + VOLL).reverse(), pt(c1, t0 + Math.PI), pt(c1, t0)], `flaeche ton-vorne${ton}`, true), zug(bogenPkt(c1, r, 0, VOLL), `flaeche ton-oben${ton}`, true));
    if (b.verdeckt !== 'ohne') svg.append(zug(bogenPkt(c0, r, t0, t0 + Math.PI), `${versteckt} rund`));
    svg.append(zug(bogenPkt(c0, r, t0 + Math.PI, t0 + VOLL), 'kante rund'), linie(pt(c0, t0), pt(c1, t0), 'kante'), linie(pt(c0, t0 + Math.PI), pt(c1, t0 + Math.PI), 'kante'), zug(bogenPkt(c1, r, 0, VOLL), 'kante rund', true));
  };
  for (const t of b.teile) {
    const ton = t.farbe ? ` teil-${t.farbe}` : '';
    if (['kegel', 'halbkugel', 'kugel'].includes(t.form) || (t.form === 'zylinder' && t.versatz)) { rundTeil(t, ton); continue; }
    if (t.form === 'zylinder') {
      const c0 = P([t.m[0], t.m[1], t.z]), c1 = P([t.m[0], t.m[1], t.z + t.h]), r = t.r, ry = r * (b.deckel === 'kreis' ? 1 : ELL);
      if (t.loch) { // verdeckte Bohrung: alles gestrichelt
        svg.append(ellipse(c0, r, 'kante verdeckt'), ellipse(c1, r, 'kante verdeckt'), linie([c0[0] - r, c0[1]], [c1[0] - r, c1[1]], 'kante verdeckt'), linie([c0[0] + r, c0[1]], [c1[0] + r, c1[1]], 'kante verdeckt'));
        continue;
      }
      svg.append(s('path', { d: `M${m.X(c0[0] - r)} ${m.Y(c0[1])} L${m.X(c1[0] - r)} ${m.Y(c1[1])} L${m.X(c1[0] + r)} ${m.Y(c1[1])} L${m.X(c0[0] + r)} ${m.Y(c0[1])} A${Z(r * m.k)} ${Z(ry * m.k)} 0 0 1 ${m.X(c0[0] - r)} ${m.Y(c0[1])} Z`, class: `flaeche ton-vorne${ton}` }));
      svg.append(ellipse(c1, r, `flaeche ton-oben${ton}`));
      if (b.verdeckt !== 'ohne') svg.append(halbe(c0, r, false, versteckt));
      svg.append(halbe(c0, r, true, 'kante'), linie([c0[0] - r, c0[1]], [c1[0] - r, c1[1]], 'kante'), linie([c0[0] + r, c0[1]], [c1[0] + r, c1[1]], 'kante'), ellipse(c1, r, 'kante rund'));
      if (t.innen) {
        const ri = t.innen;
        svg.append(ellipse(c1, ri, 'flaeche loch'), ellipse(c1, ri, 'kante rund'));
        if (b.verdeckt !== 'ohne') svg.append(halbe(c0, ri, true, 'kante verdeckt'), linie([c0[0] - ri, c0[1]], [c1[0] - ri, c1[1]], 'kante verdeckt duenn'), linie([c0[0] + ri, c0[1]], [c1[0] + ri, c1[1]], 'kante verdeckt duenn'));
      }
      continue;
    }
    const k = bauKoerper(t);
    if (t.innen) { // ausgefräste Pyramide: Öffnung oben dunkel, die Wände dahinter sichtbar, die vorderen Kanten gestrichelt
      const mc = mitte3([...k.punkte.values()]), offen = k.flaechen.map((f, i) => i > 0 && skal(normale(k, i, mc), richtung) > 1e-9);
      // Durch die Öffnung sieht man nur, was im Bild innerhalb der Öffnung liegt: Wände und Kanten werden darauf beschnitten,
      // außerhalb sind die Kanten verdeckt (gestrichelt).
      const oeffnung = pfad(m, k.flaechen[0].map((n) => P(k.punkte.get(n)))), id = `oeffnung-${++OEFFNUNGEN}`;
      svg.append(s('clipPath', { id }, s('path', { d: oeffnung })), s('path', { d: oeffnung, class: 'flaeche loch' }));
      const innen = s('g', { 'clip-path': `url(#${id})` });
      k.flaechen.forEach((f, i) => { if (offen[i]) innen.append(s('path', { d: pfad(m, f.map((n) => P(k.punkte.get(n)))), class: 'flaeche lochwand' })); });
      k.kanten.forEach(([x, y]) => {
        const rand = k.flaechen[0].includes(x) && k.flaechen[0].includes(y), l = () => linie(P(k.punkte.get(x)), P(k.punkte.get(y)), 'kante');
        if (rand) return;
        if (b.verdeckt !== 'ohne') svg.append(linie(P(k.punkte.get(x)), P(k.punkte.get(y)), versteckt));
        if (k.flaechen.some((f, i) => offen[i] && f.includes(x) && f.includes(y))) innen.append(l());
      });
      svg.append(innen, ...k.kanten.filter(([x, y]) => k.flaechen[0].includes(x) && k.flaechen[0].includes(y)).map(([x, y]) => linie(P(k.punkte.get(x)), P(k.punkte.get(y)), 'kante')));
      continue;
    }
    const mc = mitte3([...k.punkte.values()]), vis = k.flaechen.map((f, i) => skal(normale(k, i, mc), richtung) < -1e-9);
    const sicht = { flaechen: vis, kanten: k.kanten.map(([x, y]) => !k.flaechen.some((f, i) => vis[i] && f.includes(x) && f.includes(y))) };
    k.flaechen.forEach((f, i) => {
      if (!sicht.flaechen[i]) return;
      const nv = normale(k, i, mc), l = Math.hypot(...nv);
      svg.append(s('path', { d: pfad(m, f.map((n) => P(k.punkte.get(n)))), class: `flaeche ton-${TON(nv.map((x) => x / l))}${ton}` }));
    });
    const kantenStriche = k.kanten.map(([x, y], i) => [linie(P(k.punkte.get(x)), P(k.punkte.get(y)), sicht.kanten[i] ? versteckt : 'kante'), sicht.kanten[i]]).filter(([, h]) => !(h && b.verdeckt === 'ohne'));
    kantenStriche.sort((u, v) => Number(!u[1]) - Number(!v[1]));
    svg.append(...kantenStriche.map(([l]) => l));
  }
  const c2 = [(Math.min(...alle.map((p) => p[0])) + Math.max(...alle.map((p) => p[0]))) / 2, (Math.min(...alle.map((p) => p[1])) + Math.max(...alle.map((p) => p[1]))) / 2];
  const texte = [], massTexte = [];
  // Klasse 10, Kapitel 3 (ADR 0088): Hilfsdreieck, rechter Winkel und Winkel im Bau (Punkte im Raum), zum Beispiel im Achsenschnitt des Kegels.
  for (const d of b.dreiecke ?? []) svg.append(s('path', { d: pfad(m, d.map(P)), class: 'hilfsdreieck' }));
  for (const w of b.rechte ?? []) {
    const e = (p) => { const v = minus(p, w.s), l = Math.hypot(...v) || 1; return v.map((x) => (x / l) * (w.k ?? 0.12) * Math.max(...alle.map((q) => q[0])) ); };
    const u = e(w.a), v = e(w.b), pl = (x, y = [0, 0, 0]) => P([w.s[0] + x[0] + y[0], w.s[1] + x[1] + y[1], w.s[2] + x[2] + y[2]]);
    svg.append(s('path', { d: `M${XY(pl(u))} L${XY(pl(u, v))} L${XY(pl(v))}`, class: 'rechterwinkel innen' }));
  }
  const winkelTexte = [];
  for (const w of b.winkel ?? []) {
    const S0 = P(w.s), sx = m.X(S0[0]), sy = m.Y(S0[1]), richtungW = (q) => { const p = P(q); return Math.atan2(m.Y(p[1]) - sy, m.X(p[0]) - sx); };
    const w1 = richtungW(w.a); let d = richtungW(w.b) - w1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const r = 26, e1 = [sx + r * Math.cos(w1), sy + r * Math.sin(w1)], e2 = [sx + r * Math.cos(w1 + d), sy + r * Math.sin(w1 + d)];
    svg.append(s('path', { d: `M${Z(e1[0])} ${Z(e1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${Z(e2[0])} ${Z(e2[1])}`, class: `winkelbogen${w.frage ? ' frage' : ''}` }));
    const mitteW = w1 + d / 2, t = String(w.t ?? '?'), rt = r + 8 + 3.6 * t.length;
    const el = s('text', { x: Z(sx + rt * Math.cos(mitteW)), y: Z(sy + rt * Math.sin(mitteW) + 5), 'text-anchor': 'middle', class: `winkeltext${w.frage ? ' frage' : ' wert'}` }, t);
    winkelTexte.push(el);
  }
  for (const ms of b.masse ?? []) {
    const p = P(ms.von), r = P(ms.bis);
    if (ms.linie) svg.append(linie(p, r, 'masslinie'));
    const t = massText(m, p, r, c2, ms.t, ms.seite === -1, 6.6);
    if (ms.frage) t.setAttribute('class', 'masszahl frage');
    texte.push(t);
    massTexte.push({ el: t, p: [m.X(p[0]), m.Y(p[1])], r: [m.X(r[0]), m.Y(r[1])] });
  }
  const namen = (b.namen ?? []).map((x) => { const p = P(x.p); return s('text', { x: m.X(p[0]), y: Z(m.Y(p[1]) + 5), 'text-anchor': 'middle', class: 'bildtext' }, x.t); });
  texte.push(...namen);
  // Kapitel 7 (ADR 0084): Maße an zusammengesetzten Körpern weichen den Kanten, Namen und einander aus wie die Strecken in eckigen Körpern.
  if (massTexte.length) {
    // Die Ellipsen der Zylinder zählen als Linienzüge mit, die hintere Hälfte des Bodens als verdeckt.
    const kreise = (t) => (t.form === 'zylinder' ? [[t.z, t.r, 0], [t.z + t.h, t.r, 1], ...(t.innen ? [[t.z + t.h, t.innen, 1]] : [])] : t.form === 'kegel' ? [[t.kopf ? t.z + t.h : t.z, t.r, 0]] : t.form === 'halbkugel' ? [[t.z, t.r, 0]] : t.form === 'kugel' ? [[t.z + t.r, t.r, 0]] : []);
    for (const t of b.teile) for (const [z, rr, o] of kreise(t)) {
      const c = P([t.m[0] + o * (t.versatz?.[0] ?? 0), t.m[1] + o * (t.versatz?.[1] ?? 0), z]), ry = rr * (b.deckel === 'kreis' ? 1 : ELL), unten = z === t.z;
      for (let i = 0; i < 24; i++) {
        const w0 = (i * Math.PI) / 12, w1 = ((i + 1) * Math.PI) / 12, hinten = unten && i < 12;
        linie([c[0] + rr * Math.cos(w0), c[1] + ry * Math.sin(w0)], [c[0] + rr * Math.cos(w1), c[1] + ry * Math.sin(w1)], hinten || t.loch ? 'kante verdeckt' : 'kante');
      }
    }
    // Der Umriss von Halbkugel und Kugel zählt ebenfalls als Linienzug.
    for (const t of b.teile.filter((x) => x.form === 'halbkugel' || x.form === 'kugel')) {
      const c = P([t.m[0], t.m[1], t.form === 'kugel' ? t.z + t.r : t.z]), halb = t.form === 'halbkugel', vz = halb && (t.kopf || t.innen) ? -1 : 1, n = halb ? 12 : 24;
      for (let i = 0; i < n; i++) { const w0 = (i * Math.PI) / 12, w1 = ((i + 1) * Math.PI) / 12; linie([c[0] + t.r * Math.cos(w0), c[1] + vz * t.r * Math.sin(w0)], [c[0] + t.r * Math.cos(w1), c[1] + vz * t.r * Math.sin(w1)], t.innen ? 'kante verdeckt' : 'kante'); }
    }
    entzerre(m, striche, [], massTexte, [...namen, ...winkelTexte], { aussenZuerst: true });
    svg.append(...massTexte.filter((x) => x.zeiger).map((x) => x.zeiger));
  }
  svg.append(...texte, ...winkelTexte);
  return svg;
}

// ---------- Netz ----------
export function netzSvg(b, { klein = false } = {}) {
  const punkte = [...(b.flaechen ?? []).flatMap((f) => f.ecken), ...(b.kreise ?? []).flatMap((k) => [[k.m[0] - k.r, k.m[1] - k.r], [k.m[0] + k.r, k.m[1] + k.r]]),
    ...(b.sektoren ?? []).flatMap((k) => { const p = [k.m]; for (let i = 0; i <= 24; i++) { const w = rad(k.von + ((k.bis - k.von) * i) / 24); p.push([k.m[0] + k.r * Math.cos(w), k.m[1] + k.r * Math.sin(w)]); } return p; })];
  // Kleine Netze mit Namen oder Zahlen (Bildkarten in Kapitel 3.8) bekommen größere Kästchen, damit die Zahlen lesbar bleiben.
  const mitNamen = (b.flaechen ?? []).some((f) => f.n != null);
  const m = rahmen(punkte, klein ? (mitNamen ? { breite: 180, hoehe: 140, kmax: 36, rand: 10 } : { breite: 150, hoehe: 120, kmax: 28, rand: 10 }) : { breite: 320, hoehe: 240, kmax: 42, rand: b.masse?.length ? Math.max(44, 18 + 7.5 * Math.max(...b.masse.map((x) => String(x.t).replace('_', '').length))) : 16 });
  const svg = svgVon(m, `netzbild${klein ? ' klein' : ''}`, beschreibung(b));
  // Karolinien unter dem Netz, eine Linie je Kästchen.
  const xs = punkte.map((p) => p[0]), ys = punkte.map((p) => p[1]);
  const gx0 = Math.floor(Math.min(...xs)) - 1, gx1 = Math.ceil(Math.max(...xs)) + 1, gy0 = Math.floor(Math.min(...ys)) - 1, gy1 = Math.ceil(Math.max(...ys)) + 1;
  for (let x = gx0; x <= gx1; x++) svg.append(s('line', { x1: m.X(x), y1: 0, x2: m.X(x), y2: m.H, class: 'karo' }));
  for (let y = gy0; y <= gy1; y++) svg.append(s('line', { x1: 0, y1: m.Y(y), x2: m.B, y2: m.Y(y), class: 'karo' }));
  const namen = [];
  for (const f of b.flaechen ?? []) {
    svg.append(s('path', { d: pfad(m, f.ecken), class: `netzflaeche${f.farbe != null ? ` farbe-${f.farbe}` : ''}` }));
    if (f.n != null) { const c = f.ecken.reduce((a, p) => [a[0] + p[0] / f.ecken.length, a[1] + p[1] / f.ecken.length], [0, 0]); namen.push(s('text', { x: m.X(c[0]), y: Z(m.Y(c[1]) + 6), 'text-anchor': 'middle', class: 'netzname' }, String(f.n))); }
  }
  for (const k of b.kreise ?? []) {
    svg.append(s('circle', { cx: m.X(k.m[0]), cy: m.Y(k.m[1]), r: Z(k.r * m.k), class: 'netzflaeche' }));
    if (k.n != null) namen.push(s('text', { x: m.X(k.m[0]), y: Z(m.Y(k.m[1]) + 6), 'text-anchor': 'middle', class: 'netzname' }, String(k.n)));
  }
  for (const k of b.sektoren ?? []) {
    const a = [k.m[0] + k.r * Math.cos(rad(k.von)), k.m[1] + k.r * Math.sin(rad(k.von))], e = [k.m[0] + k.r * Math.cos(rad(k.bis)), k.m[1] + k.r * Math.sin(rad(k.bis))];
    svg.append(s('path', { d: `M${m.X(k.m[0])} ${m.Y(k.m[1])} L${m.X(a[0])} ${m.Y(a[1])} A${Z(k.r * m.k)} ${Z(k.r * m.k)} 0 ${k.bis - k.von > 180 ? 1 : 0} 0 ${m.X(e[0])} ${m.Y(e[1])} Z`, class: 'netzflaeche' }));
  }
  // Klasse 9, Kapitel 7 (ADR 0084): Hilfslinien im Netz, zum Beispiel die Seitenhöhe eines Seitendreiecks (gestrichelt).
  for (const l of b.linien ?? []) svg.append(s('line', { x1: m.X(l.von[0]), y1: m.Y(l.von[1]), x2: m.X(l.bis[0]), y2: m.Y(l.bis[1]), class: l.weg ? 'innenstrecke' : 'masslinie' }));
  // Klasse 6, Kapitel 6: Maße am Netz (Kästchen), der Text steht außen neben der Strecke.
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  for (const ms of b.masse ?? []) {
    const mx = (ms.von[0] + ms.bis[0]) / 2, my = (ms.von[1] + ms.bis[1]) / 2, waag = ms.von[1] === ms.bis[1], breit = 6 + 4.3 * ms.t.length;
    // Klasse 8, Kapitel 6: Ein Maß kann seine Seite selbst nennen (innen in einem Netz mit vielen Flächen), an einer schrägen Strecke steht es quer dazu.
    const schraeg = !waag && ms.von[0] !== ms.bis[0], l = Math.hypot(ms.bis[0] - ms.von[0], ms.bis[1] - ms.von[1]) || 1;
    let nv = [-(ms.bis[1] - ms.von[1]) / l, (ms.bis[0] - ms.von[0]) / l];
    if ((nv[0] * (mx - cx) + nv[1] * (my - cy) < 0) !== (ms.seite === 'innen')) nv = [-nv[0], -nv[1]];
    const [dx, dy] = schraeg ? [nv[0] * (10 + breit / 2), -nv[1] * 14 + 5] : ms.seite ? (waag ? [0, nv[1] > 0 ? -8 : 18] : [nv[0] < 0 ? -(10 + breit / 2) : 10 + breit / 2, 5])
      : waag ? [0, my >= cy ? -8 : 18] : [mx <= cx ? -(10 + breit / 2) : 10 + breit / 2, 5];
    namen.push(s('text', { x: Z(m.X(mx) + dx), y: Z(m.Y(my) + dy), 'text-anchor': 'middle', class: 'masszahl' }, ms.t));
  }
  // Klasse 10, Kapitel 3 (ADR 0088): freie Texte im Netz, zum Beispiel der Mittelpunktswinkel im Kreisausschnitt eines Kegelmantels.
  for (const t of b.texte ?? []) namen.push(s('text', { x: m.X(t.p[0]), y: Z(m.Y(t.p[1]) + 5), 'text-anchor': 'middle', class: 'masszahl' }, t.t));
  svg.append(...namen);
  return svg;
}

// ---------- Risse (Ansichten) ----------
export function risseSvg(b, { klein = false } = {}) {
  const u = klein ? 18 : 32, abstand = 28, unten = 26, rand = 8;
  // Version 0.125 (ADR 0106): Unter dem Grundriss zeigt ein Pfeil „vorne“, von wo der Aufriss gesehen wird, wie beim Würfelbau.
  const istGrundriss = (r) => r.n === 'von oben', pfeil = b.risse.some(istGrundriss) ? 24 : 0;
  const breiten = b.risse.map((r) => r.b * u), B = Math.max(rand * 2 + breiten.reduce((x, y) => x + y, 0) + abstand * (b.risse.length - 1), 120), H = rand * 2 + Math.max(...b.risse.map((r) => r.h)) * u + (b.risse.some((r) => r.n) ? unten : 0) + pfeil;
  const svg = s('svg', { class: `koerperbild rissebild${klein ? ' klein' : ''}`, viewBox: `0 0 ${B} ${H}`, role: 'img', 'aria-label': beschreibung(b) });
  svg.style.maxWidth = `${B}px`;
  svg.append(s('rect', { x: 0, y: 0, width: B, height: H, class: 'blatt' }));
  let x0 = (B - (breiten.reduce((x, y) => x + y, 0) + abstand * (b.risse.length - 1))) / 2;
  const hMax = Math.max(...b.risse.map((r) => r.h));
  for (const r of b.risse) {
    const y0 = rand + (hMax - r.h) * u, X = (x) => Z(x0 + x * u), Y = (y) => Z(y0 + (r.h - y) * u);
    for (const [x, y] of r.zellen) svg.append(s('rect', { x: X(x), y: Y(y + 1), width: u, height: u, class: 'risszelle' }));
    for (let x = 0; x <= r.b; x++) svg.append(s('line', { x1: X(x), y1: Y(0), x2: X(x), y2: Y(r.h), class: 'karo' }));
    for (let y = 0; y <= r.h; y++) svg.append(s('line', { x1: X(0), y1: Y(y), x2: X(r.b), y2: Y(y), class: 'karo' }));
    // Umriss der gefärbten Kästchen: jede Kante, an der ein gefärbtes an ein leeres Kästchen grenzt.
    const voll = new Set(r.zellen.map(String));
    for (const [x, y] of r.zellen) for (const [dx, dy, l] of [[0, -1, [[x, y], [x + 1, y]]], [0, 1, [[x, y + 1], [x + 1, y + 1]]], [-1, 0, [[x, y], [x, y + 1]]], [1, 0, [[x + 1, y], [x + 1, y + 1]]]]) {
      if (!voll.has(String([x + dx, y + dy]))) svg.append(s('line', { x1: X(l[0][0]), y1: Y(l[0][1]), x2: X(l[1][0]), y2: Y(l[1][1]), class: 'rissrand' }));
    }
    for (const [x, y, z] of r.zahlen ?? []) svg.append(s('text', { x: Z(X(x) + u / 2), y: Z(Y(y) - u / 2 + 6), 'text-anchor': 'middle', class: 'risszahl' }, String(z)));
    if (istGrundriss(r)) {
      const px = Z(x0 + (r.b * u) / 2 - 14), py = Z(rand + hMax * u + 4);
      svg.append(s('path', { d: `M${px} ${py + 16} L${px} ${py + 2} M${px - 5} ${py + 8} L${px} ${py + 2} L${px + 5} ${py + 8}`, class: 'pfeil' }),
        s('text', { x: px + 8, y: py + 16, class: 'bildtext risspfeil' }, 'vorne'));
    }
    if (r.n) svg.append(s('text', { x: Z(x0 + (r.b * u) / 2), y: Z(rand + hMax * u + 19 + pfeil), 'text-anchor': 'middle', class: 'bildtext rissname' }, r.n));
    x0 += r.b * u + abstand;
  }
  return svg;
}

const NAMEN = { quader: 'Quader', prisma: 'Prisma', pyramide: 'Pyramide', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel', halbkugel: 'Halbkugel', wuerfelbau: 'Würfelbau' };
function beschreibung(b) {
  if (b.art === 'netz') return `Netz aus ${(b.flaechen ?? []).length + (b.kreise ?? []).length + (b.sektoren ?? []).length} Flächen`;
  if (b.art === 'risse') return b.risse.map((r) => `${r.n ?? 'Ansicht'} mit ${r.zellen.length} Kästchen`).join(', ');
  if (b.form === 'wuerfelbau') return `Würfelbau aus ${b.wuerfel.length} Würfeln`;
  if (b.form === 'quaderbau') return b.teile.length === 1 ? 'Körperbild: Quader' : `Körperbild: Körper aus ${b.teile.length} Quadern`;
  if (b.form === 'bau') return b.teile.length === 1 ? `Körperbild: ${NAMEN[b.teile[0].form]}` : `Körperbild: Körper aus ${b.teile.filter((t) => !t.loch && !t.innen).map((t) => NAMEN[t.form]).join(', ')}`;
  return `Körperbild: ${b.form === 'quader' && b.a === b.b && b.b === b.c ? 'Würfel' : NAMEN[b.form]}${b.titel ? `, ${b.titel}` : ''}`;
}
export function koerperSvg(b, o = {}) {
  if (b.form === 'wuerfelbau') return wuerfelbauBild(b, o);
  if (b.form === 'quaderbau') return quaderbauBild(b);
  if (['zylinder', 'kegel', 'kugel'].includes(b.form)) return rundBild(b);
  // Klasse 10, Kapitel 1 (ADR 0086): Ein Prisma mit Hilfsdreieck, Strecken oder Winkeln zeichnet das Schrägbild der eckigen Körper.
  if (b.form === 'prisma' && b.grund && !(b.dreiecke || b.strecken || b.winkel || b.hilfspunkte)) return grundBild(b);
  if (b.form === 'bau') return bauBild(b);
  return eckigBild(b);
}
const mitTitel = (svg, b) => h('figure', { class: 'datenbild koerperfigur' }, svg, b.titel && h('figcaption', { class: 'klein' }, b.titel));
export const KOERPERBILDER = {
  koerper: (b) => mitTitel(koerperSvg(b), b),
  netz: (b) => mitTitel(netzSvg(b), b),
  risse: (b) => mitTitel(risseSvg(b), b),
};
// Kleine Fassung für Bildkarten (Auswahl mit Bildern).
export function kartenBild(b) {
  if (b.art === 'netz') return netzSvg(b, { klein: true });
  if (b.art === 'risse') return risseSvg(b, { klein: true });
  if (b.art === 'koerper' && b.form === 'wuerfelbau') return wuerfelbauBild(b, { klein: true });
  if (b.art === 'koerper') { const svg = koerperSvg(b); svg.classList.add('klein'); return svg; }
  // Klasse 6, Kapitel 7 (ADR 0050): Schaubilder als Bildkarten.
  if (b.art === 'gitter') { const svg = gitterSvg(b); svg.classList.add('klein'); return svg; }
  // Klasse 7, Kapitel 8 (ADR 0066): Glücksräder als Bildkarten.
  if (b.art === 'gluecksrad') return gluecksradSvg(b, { klein: true });
  return null;
}
