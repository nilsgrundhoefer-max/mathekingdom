// Klasse 7, Kapitel 2 „Dreiecke“ (ADR 0044): die Figur. Dreiecke, Geradenkreuzungen, Parallelen mit einer schneidenden Geraden,
// Thaleskreis, Höhen, Mittelsenkrechte und Winkelhalbierende außerhalb des Karogitters.
// Grilling mit Nils, 2026-11-25:
// - Die gezeichneten Winkel und Längen stimmen immer. Das Bild ist maßstabsgetreu, nur kleiner oder größer.
// - Jeder Winkel hat einen farbigen Bogen mit Namen oder Größe, ein rechter Winkel ein Quadrat mit Punkt.
// - Gleich große Winkel und gleich lange Seiten tragen Striche (auf G ersetzen sie den Basiswinkelsatz).
// - Beschriftungen überdecken keine Linie und keine andere Beschriftung (geprüft von tools/pruefe-layout.mjs).
// b: { art: 'figur', punkte: [{ n, p: [x, y], zeigen?: false, pos?: Richtung des Namens in Grad, rand?: true (Punkt auf einem Kreis) }],
//      linien: [{ a, b, n?, stil?: 'hilfs' | 'hoehe' | 'ort' | 'dick', gleich?: 1 | 2, par?: 1 | 2 (Pfeilspitzen für parallele Seiten) }],
//      winkel: [{ s, a, b, n?, wert?, frage?, gleich?: 1 | 2, farbe?, ueber?: true, grad?: true (rechter Winkel mit „90°“, ADR 0108) }], masse: [{ a, b, t, seite?: 1 | −1, ebene?: 1 | 2 (eigene Maßlinie) }],
//      kreise: [{ m, r, stil? }], titel?,
//      flaechen?: [{ ecken: [n, …], t?, farbe?, frage? }] (Klasse 9 Kapitel 4, ADR 0081: gefärbte Vielecke mit Beschriftung in der Mitte,
//      zum Beispiel die Quadrate über den Seiten eines rechtwinkligen Dreiecks) }
// Koordinaten in Einheiten (meist Zentimeter), y nach oben. Ein Winkel liegt zwischen den Strahlen s→a und s→b, und zwar der kleinere.
import { h, s } from './dom.js';

export const FIGURFARBEN = ['#0072b2', '#c0392b', '#1e8449', '#7d3c98'];
const Z = (x) => Math.round(x * 100) / 100;
const RAND = 34, BREITE = 320, HOEHE = 230, KMAX = 56;
const grad = (v) => (Math.atan2(v[1], v[0]) * 180) / Math.PI;
const norm = (w) => ((w % 360) + 360) % 360;
const richtung = (g) => [Math.cos((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)];
const plus = (p, v, k = 1) => [p[0] + k * v[0], p[1] + k * v[1]];

// Ein Winkel als Richtung des ersten Strahls und Größe (gegen den Uhrzeigersinn), in Grad.
export function winkelLage(P, w) {
  const S = P(w.s), da = grad([P(w.a)[0] - S[0], P(w.a)[1] - S[1]]), db = grad([P(w.b)[0] - S[0], P(w.b)[1] - S[1]]);
  let von = da, g = norm(db - da);
  if ((g > 180 && !w.ueber) || (g < 180 && w.ueber)) { von = db; g = 360 - g; }
  return { von: norm(von), groesse: g };
}
export const winkelText = (w) => (w.wert != null && !w.frage ? `${String(w.wert).replace('.', ',')}°` : w.n ?? '?');

export function figurMasse(b) {
  const P0 = new Map(b.punkte.map((p) => [p.n, p.p]));
  const xs = [], ys = [];
  for (const p of b.punkte) { xs.push(p.p[0]); ys.push(p.p[1]); }
  for (const k of b.kreise ?? []) { const m = P0.get(k.m); xs.push(m[0] - k.r, m[0] + k.r); ys.push(m[1] - k.r, m[1] + k.r); }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min(KMAX, BREITE / Math.max(x1 - x0, 1e-6), HOEHE / Math.max(y1 - y0, 1e-6));
  const B = Math.max(260, 2 * RAND + (x1 - x0) * k), H = 2 * RAND + (y1 - y0) * k, dx = (B - 2 * RAND - (x1 - x0) * k) / 2;
  const X = (x) => RAND + dx + (x - x0) * k, Y = (y) => RAND + (y1 - y) * k;
  // Punkte in Bildkoordinaten mit y nach oben (für Richtungen), Umrechnung ins SVG mit Y.
  const P = (n) => { const p = P0.get(n); if (!p) throw new Error(`Punkt ${n} fehlt in der Figur`); return [X(p[0]), H - Y(p[1])]; };
  return { k, B: Z(B), H: Z(H), P, SY: (y) => H - y };
}

// Freie Richtung für einen Punktnamen: die Mitte der größten Lücke zwischen den Linien, die vom Punkt ausgehen.
function freieRichtung(b, P, n, belegt) {
  const p = P(n), dirs = [...(belegt.get(n) ?? [])];
  for (const l of b.linien ?? []) {
    const a = P(l.a), q = P(l.b);
    if (l.a === n) dirs.push(grad([q[0] - p[0], q[1] - p[1]]));
    else if (l.b === n) dirs.push(grad([a[0] - p[0], a[1] - p[1]]));
    else { // Liegt der Punkt mitten auf der Linie, gehen zwei Richtungen von ihm aus.
      const d = [q[0] - a[0], q[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2);
      const f = Math.abs((p[0] - a[0]) * d[1] - (p[1] - a[1]) * d[0]) / Math.hypot(...d);
      if (f < 1.5 && t > 0 && t < 1) dirs.push(grad(d), grad(d) + 180);
    }
  }
  for (const k of b.kreise ?? []) {
    const m = P(k.m), r = Math.hypot(p[0] - m[0], p[1] - m[1]);
    if (Math.abs(r - k.r * figurMasse(b).k) < 1.5) { const g = grad([p[0] - m[0], p[1] - m[1]]); dirs.push(g + 90, g - 90, g + 180); }
  }
  if (!dirs.length) return 45;
  const d = dirs.map(norm).sort((x, y) => x - y);
  let best = 0, mitte = d[0] + 180;
  d.forEach((x, i) => { const y = i + 1 < d.length ? d[i + 1] : d[0] + 360; if (y - x > best) { best = y - x; mitte = (x + y) / 2; } });
  return norm(mitte);
}

export function figurSvg(b, dazu = {}) {
  const m = figurMasse(b), { P, SY } = m;
  const svg = s('svg', { class: `figurbild${dazu.klasse ? ` ${dazu.klasse}` : ''}`, viewBox: `0 0 ${m.B} ${m.H}`, role: 'img', 'aria-label': beschreibung(b) });
  svg.style.maxWidth = `${m.B}px`;
  const blatt = s('rect', { x: 0, y: 0, width: m.B, height: m.H, class: 'blatt' });
  svg.append(blatt);
  const namen = [], belegt = new Map(), winkelnamen = [];
  const merke = (n, g) => { if (!belegt.has(n)) belegt.set(n, []); belegt.get(n).push(g); };
  // Klasse 7 Kapitel 5 (ADR 0063): Jede Beschriftung bekommt einen Kasten. Trifft der übliche Ort eine Linie, eine Ecke oder eine andere
  // Beschriftung, nimmt sie den ersten freien Ausweichort. Ragt ein Kasten über das Blatt, wächst das Blatt mit.
  const strecken = (b.linien ?? []).map((l) => [P(l.a), P(l.b)]), eckpunkte = b.punkte.filter((p) => p.zeigen !== false).map((p) => P(p.n)), kaesten = [];
  const kasten = (o, t, gr) => ({ x: o[0], y: o[1], w: t.length * gr * 0.26 + 2, h: gr * 0.58 });
  const trifft = (k) => strecken.some(([p, q]) => { for (let i = 0; i <= 60; i++) { const x = p[0] + ((q[0] - p[0]) * i) / 60, y = p[1] + ((q[1] - p[1]) * i) / 60; if (Math.abs(x - k.x) < k.w - 1 && Math.abs(y - k.y) < k.h - 2) return true; } return false; })
    || eckpunkte.some((p) => Math.abs(p[0] - k.x) < k.w && Math.abs(p[1] - k.y) < k.h) || kaesten.some((z) => Math.abs(z.x - k.x) < z.w + k.w + 5 && Math.abs(z.y - k.y) < z.h + k.h + 5);
  const setze = (orte, t, gr) => { const ort = orte.find((o) => !trifft(kasten(o, t, gr))) ?? orte[0]; kaesten.push(kasten(ort, t, gr)); return ort; };
  // Maße stehen außen an der Seite: auf der Seite, die vom Schwerpunkt der Figur weg zeigt.
  const sichtbar = b.punkte.filter((p) => p.zeigen !== false).map((p) => P(p.n));
  const sp = sichtbar.reduce((a, p) => [a[0] + p[0] / sichtbar.length, a[1] + p[1] / sichtbar.length], [0, 0]);
  const massLage = (ms) => {
    const a = P(ms.a), q = P(ms.b), d = [q[0] - a[0], q[1] - a[1]], len = Math.hypot(...d), mp = plus(a, d, 0.5);
    let nrm = [-d[1] / len, d[0] / len];
    const aussen = (nrm[0] * (mp[0] - sp[0]) + nrm[1] * (mp[1] - sp[1])) >= 0 ? 1 : -1;
    nrm = [nrm[0] * (ms.seite ?? aussen), nrm[1] * (ms.seite ?? aussen)];
    // Klasse 9 Kapitel 3 (ADR 0080): Ein Maß mit `ebene` steht an einer eigenen Maßlinie mit Endstrichen neben der Strecke, Ebene 2 weiter
    // außen als Ebene 1. So bleibt sichtbar, dass SB die ganze Strecke ab S meint und nicht nur den Abschnitt AB.
    if (!ms.ebene) return { a, q, d, nrm };
    // Zwischen zwei Ebenen passt das Maß der inneren Ebene (bis 6 Zeichen) mit Abstand zu beiden Linien, auch an einer schrägen Strecke.
    const weg = 11 + (ms.ebene - 1) * (2 * (9 + Math.abs(nrm[0]) * 16 + Math.abs(nrm[1]) * 8) + 4);
    return { a: plus(a, nrm, weg), q: plus(q, nrm, weg), d, nrm, weg };
  };
  const masslagen = (b.masse ?? []).map(massLage);
  // Die Maßlinie belegt an beiden Enden die Richtung nach außen: Der Punktname weicht ihr aus.
  (b.masse ?? []).forEach((ms, i) => { if (masslagen[i].weg) { merke(ms.a, grad(masslagen[i].nrm)); merke(ms.b, grad(masslagen[i].nrm)); } });
  for (const l of masslagen) if (l.weg) strecken.push([l.a, l.q], [plus(l.a, l.nrm, -5), plus(l.a, l.nrm, 5)], [plus(l.q, l.nrm, -5), plus(l.q, l.nrm, 5)]);
  // Punktnamen zuerst: Sie stehen dicht an ihrer Ecke und können am wenigsten ausweichen.
  for (const w of b.winkel ?? []) { const { von, groesse } = winkelLage(P, w); merke(w.s, von + groesse / 2); }
  const punktorte = new Map();
  for (const p of b.punkte.filter((x) => x.zeigen !== false && x.name !== false)) {
    const q = P(p.n), g = p.pos ?? freieRichtung(b, P, p.n, belegt);
    punktorte.set(p.n, setze([[0, 16], [25, 17], [-25, 17], [50, 18], [-50, 18], [0, 24]].map(([dg, weit]) => plus(q, richtung(g + dg), weit)), p.n, 16));
  }
  for (const f of b.flaechen ?? []) f.ecken.forEach((n, i) => strecken.push([P(n), P(f.ecken[(i + 1) % f.ecken.length])]));
  for (const f of b.flaechen ?? []) {
    if (!f.t) continue;
    const c = f.ecken.reduce((a, n) => [a[0] + P(n)[0] / f.ecken.length, a[1] + P(n)[1] / f.ecken.length], [0, 0]);
    const ort = setze([[0, 0], [0, 12], [0, -12], [12, 0], [-12, 0]].map(([dx, dy]) => [c[0] + dx, c[1] + dy]), f.t, 16);
    namen.push(s('text', { x: Z(ort[0]), y: Z(SY(ort[1]) + 6), 'text-anchor': 'middle', class: `flaechentext${f.frage ? ' frage' : ''}` }, f.t));
  }
  const linie = (p, q, klasse, extra = {}) => s('line', { x1: Z(p[0]), y1: Z(SY(p[1])), x2: Z(q[0]), y2: Z(SY(q[1])), class: klasse, ...extra });
  const text = (p, t, klasse, farbe) => s('text', { x: Z(p[0]), y: Z(SY(p[1]) + 6), 'text-anchor': 'middle', class: klasse, ...(farbe ? { fill: farbe } : {}) }, t);
  // Klasse 9 Kapitel 4 (ADR 0081): Flächen liegen unter allem anderen. Ihre Ränder halten Beschriftungen fern.
  (b.flaechen ?? []).forEach((f, i) => {
    const farbe = FIGURFARBEN[f.farbe ?? i % FIGURFARBEN.length];
    svg.append(s('polygon', { points: f.ecken.map((n) => `${Z(P(n)[0])},${Z(SY(P(n)[1]))}`).join(' '), class: 'figurflaeche', fill: farbe, stroke: farbe }));
  });
  for (const k of b.kreise ?? []) { const c = P(k.m); svg.append(s('circle', { cx: Z(c[0]), cy: Z(SY(c[1])), r: Z(k.r * m.k), class: `kreis${k.stil ? ` ${k.stil}` : ''}` })); }
  // Winkelbögen liegen unter den Linien.
  (b.winkel ?? []).forEach((w, i) => {
    const S = P(w.s), { von, groesse } = winkelLage(P, w), farbe = FIGURFARBEN[w.farbe ?? i % FIGURFARBEN.length];
    const u = richtung(von), v = richtung(von + groesse), mitte = richtung(von + groesse / 2);
    const PS = (p) => `${Z(p[0])} ${Z(SY(p[1]))}`;
    const recht = Math.abs(groesse - 90) < 0.5 && w.wert === 90 && !w.frage; // gerundete Koordinaten: knapp 90° ist auch ein rechter Winkel
    if (recht) {
      const k = 15, e1 = plus(S, u, k), e2 = plus(e1, v, k), e3 = plus(S, v, k), mp = plus(plus(S, u, k / 2), v, k / 2);
      svg.append(s('path', { d: `M${PS(S)} L${PS(e1)} L${PS(e2)} L${PS(e3)} Z`, class: 'winkelflaeche', fill: farbe }),
        s('path', { d: `M${PS(e1)} L${PS(e2)} L${PS(e3)}`, class: 'winkelbogen rechter', stroke: farbe }), s('circle', { cx: Z(mp[0]), cy: Z(SY(mp[1])), r: 2.2, fill: farbe, class: 'rechterpunkt' }));
      if (w.n) namen.push(text(setze([34, 44, 56].map((weit) => plus(S, mitte, weit)), w.n, 17), w.n, 'winkelname', farbe));
      // F und G (ADR 0108): „90°“ neben dem Quadrat.
      else if (w.grad) { const ort = setze([[0, 34], [0, 44], [25, 36], [-25, 36], [25, 46], [-25, 46], [30, 58], [-30, 58], [0, 56], [0, 70]].map(([dreh, weit]) => plus(S, richtung(von + 45 + dreh), weit)), '90°', 15); winkelnamen.push([ort, 5 + 4.6 * 3]); namen.push(text(ort, '90°', 'winkelname wert', farbe)); }
      return;
    }
    const rb = w.r ?? (groesse < 40 ? 36 : 26), p = plus(S, u, rb), q = plus(S, v, rb);
    svg.append(s('path', { d: `M${PS(S)} L${PS(p)} A${rb} ${rb} 0 ${groesse > 180 ? 1 : 0} 0 ${PS(q)} Z`, class: 'winkelflaeche', fill: farbe }),
      s('path', { d: `M${PS(p)} A${rb} ${rb} 0 ${groesse > 180 ? 1 : 0} 0 ${PS(q)}`, class: 'winkelbogen', stroke: farbe, 'data-grad': Z(groesse) }));
    for (let j = 0; j < (w.gleich ?? 0); j++) { const d = richtung(von + groesse / 2 + (j - ((w.gleich ?? 1) - 1) / 2) * Math.min(8, groesse / 4)); svg.append(linie(plus(S, d, rb - 6), plus(S, d, rb + 6), 'gleichstrich', { stroke: farbe })); }
    const t = winkelText(w), breit = 5 + 4.6 * t.length;
    // Liegt ein schmaler Winkel direkt neben einem zweiten schmalen am selben Scheitel (Winkelhalbierende), rückt der Name weiter hinaus,
    // damit die beiden Namen Abstand halten (ADR 0055).
    const nachbar = groesse < 40 && b.winkel.some((x, j) => j !== i && x.s === w.s && (x.a === w.b || x.b === w.a || x.a === w.a || x.b === w.b) && winkelLage(P, x).groesse < 40);
    const abstand = Math.max(rb + 10 + breit / 2, (breit / 2 + (nachbar ? 13 : 7)) / Math.sin((Math.min(groesse, 179) * Math.PI) / 360));
    // Ausweichorte: weiter innen, dann zur Seite gedreht (wenn eine Diagonale durch den Winkel läuft).
    const ort = setze([[0, 0], [0, 10], [0.25, 14], [-0.25, 14], [0.25, 28], [-0.25, 28], [0.3, 44], [-0.3, 44], [0, 22], [0.3, 60], [-0.3, 60]].map(([dreh, mehr]) => plus(S, richtung(von + groesse / 2 + dreh * groesse), abstand + mehr)), t, w.wert != null && !w.frage ? 15 : 17);
    winkelnamen.push([ort, breit]);
    namen.push(text(ort, t, `winkelname${w.wert != null && !w.frage ? ' wert' : ''}`, farbe));
  });
  for (const l of b.linien ?? []) {
    const a = P(l.a), q = P(l.b);
    svg.append(linie(a, q, `kante${l.stil ? ` ${l.stil}` : ''}`));
    const d = [q[0] - a[0], q[1] - a[1]], len = Math.hypot(...d), e = [d[0] / len, d[1] / len], nrm = [-e[1], e[0]], mp = plus(a, d, 0.5);
    for (let j = 0; j < (l.gleich ?? 0); j++) { const c = plus(mp, e, (j - ((l.gleich ?? 1) - 1) / 2) * 5); svg.append(linie(plus(c, nrm, -6), plus(c, nrm, 6), 'gleichstrich')); }
    // Klasse 7 Kapitel 5 (ADR 0063): Parallele Seiten tragen gleich viele Pfeilspitzen. Sie zeigen bei beiden Seiten in dieselbe Richtung
    // und stehen neben der Mitte, damit sie die Striche für „gleich lang“ nicht treffen.
    if (l.par) {
      const r = e[0] < -0.01 || (Math.abs(e[0]) <= 0.01 && e[1] < 0) ? [-e[0], -e[1]] : e, ab = l.gleich ? 0.3 * len * Math.sign(r[0] * e[0] + r[1] * e[1]) * -1 : 0;
      for (let j = 0; j < l.par; j++) {
        const c = plus(plus(mp, e, ab), r, (j - (l.par - 1) / 2) * 7 + 3);
        const p1 = plus(plus(c, r, -7), nrm, 5.5), p2 = plus(plus(c, r, -7), nrm, -5.5);
        svg.append(s('path', { d: `M${Z(p1[0])} ${Z(SY(p1[1]))} L${Z(c[0])} ${Z(SY(c[1]))} L${Z(p2[0])} ${Z(SY(p2[1]))}`, class: 'parpfeil' }));
      }
    }
    // Der Name steht nahe am Ende der Linie. Steht dort schon ein Winkelname, wechselt er die Seite oder rückt nach innen (ADR 0055).
    if (l.n) {
      const orte = [14, 34, 54, 74].flatMap((weit) => [14, -14].map((seite) => plus(plus(q, e, -weit), nrm, seite)));
      const frei = (o) => winkelnamen.every(([w, breit]) => Math.abs(w[0] - o[0]) > breit + 5 + 5 * l.n.length + 8 || Math.abs(w[1] - o[1]) > 26);
      const erst = orte.find(frei) ?? orte[0];
      const mehr = [0.3, 0.7, 0.2, 0.8, 0.4, 0.6].flatMap((teil) => [13, -13].map((seite) => plus(plus(a, d, teil), nrm, seite)));
      namen.push(text(setze([erst, ...orte.filter(frei), ...mehr], l.n, 16), l.n, 'linienname'));
    }
  }
  (b.masse ?? []).forEach((ms, i) => {
    const { a, q, d, nrm, weg } = masslagen[i];
    if (weg) svg.append(linie(a, q, 'masslinie'), linie(plus(a, nrm, -5), plus(a, nrm, 5), 'masslinie'), linie(plus(q, nrm, -5), plus(q, nrm, 5), 'masslinie'));
    const breit = 6 + 4.3 * ms.t.length, abstand = 9 + Math.abs(nrm[0]) * breit / 2 + Math.abs(nrm[1]) * 8;
    // Ausweichorte: an einer anderen Stelle der Strecke, dann auf der anderen Seite (Maß an einer Diagonale).
    const orte = [[0.5, 1], [0.3, 1], [0.7, 1], [0.5, -1], [0.3, -1], [0.7, -1], [0.2, 1], [0.8, 1], [0.2, -1], [0.8, -1]].map(([teil, seite], i) => plus(plus(a, d, teil), nrm, seite * (i ? Math.max(abstand, Math.abs(nrm[0]) * (ms.t.length * 3.9 + 9) + Math.abs(nrm[1]) * 17) : abstand)));
    namen.push(text(setze(orte, ms.t, 15), ms.t, `masszahl${ms.frage ? ' frage' : ''}`));
  });
  for (const p of b.punkte.filter((x) => x.zeigen !== false)) {
    const q = P(p.n);
    svg.append(s('circle', { cx: Z(q[0]), cy: Z(SY(q[1])), r: 3, class: 'ecke' }));
    if (p.name === false) continue;
    namen.push(text(punktorte.get(p.n), p.n, 'punktname'));
  }
  svg.append(...namen);
  const x0 = Math.min(0, ...kaesten.map((k) => k.x - k.w - 4)), x1 = Math.max(m.B, ...kaesten.map((k) => k.x + k.w + 4));
  const y0 = Math.min(0, ...kaesten.map((k) => SY(k.y) - k.h - 4)), y1 = Math.max(m.H, ...kaesten.map((k) => SY(k.y) + k.h + 4));
  if (x0 < 0 || y0 < 0 || x1 > m.B || y1 > m.H) {
    svg.setAttribute('viewBox', `${Z(x0)} ${Z(y0)} ${Z(x1 - x0)} ${Z(y1 - y0)}`);
    svg.style.maxWidth = `${Z(x1 - x0)}px`;
    for (const [n, v] of [['x', x0], ['y', y0], ['width', x1 - x0], ['height', y1 - y0]]) blatt.setAttribute(n, Z(v));
  }
  return svg;
}
function beschreibung(b) {
  const sichtbar = b.punkte.filter((p) => p.zeigen !== false && p.name !== false).map((p) => p.n);
  return [`Figur mit den Punkten ${sichtbar.join(', ')}`, (b.winkel ?? []).length && `Winkel ${(b.winkel ?? []).map(winkelText).join(', ')}`,
    (b.masse ?? []).length && `Maße ${(b.masse ?? []).map((x) => x.t).join(', ')}`, (b.flaechen ?? []).some((x) => x.t) && `Flächen ${(b.flaechen ?? []).filter((x) => x.t).map((x) => x.t).join(', ')}`].filter(Boolean).join('. ');
}
const figurBild = (b) => h('figure', { class: 'datenbild geobild' }, figurSvg(b), b.titel && h('figcaption', { class: 'klein' }, b.titel));
export const FIGURBILDER = { figur: figurBild };
