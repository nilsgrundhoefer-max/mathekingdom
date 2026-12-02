// Prüfungen für Klasse 8, Kapitel 6 „Prismen“ (ADR 0076).
// Das Kapitel baut auf dem Prüfer für den Quader auf (tools/pruefe-quader.mjs): Größen lesen, Gleichungen nachrechnen, Formate prüfen.
// Dazu kommt hier, unabhängig von den Erzeugern:
// - Aus der Grundfläche (Ecken oder Maße) und der Körperhöhe rechnet der Prüfer G, u, M, O und V selbst aus.
// - Jedes Netz faltet er nach: Er legt die Flächen des Netzes Fläche für Fläche an den Körper an. Ein Netz ist nur dann richtig,
//   wenn jede Fläche des Prismas genau einmal belegt ist und alle Ecken zusammenpassen.
// - Im Schrägbild (Bild und Gitter) bestimmt er die Lage jeder Ecke und die verdeckten Kanten selbst.
// tools/pruefe-pool.mjs ruft pruefePrisma8Aufgabe für jede Aufgabe mit einem Lernziel 8.6.… auf.

import { pruefeQuaderAufgabe, qRechne, W, gleich, mal, zehntel, atome, dimVon, faktorVon, lies, glatt } from './pruefe-quader.mjs';
import { koerperBildMaengel } from './pruefe-koerper.mjs';

const EPS = 0.03;
const nah = (x, y, e = EPS) => Math.abs(x - y) <= e;
const abst = (p, q) => Math.hypot(...p.map((x, i) => x - q[i]));
const inhalt = (p) => Math.abs(p.reduce((s, [x, y], i) => s + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0)) / 2;
const drehsinn = (p) => Math.sign(p.reduce((s, [x, y], i) => s + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0));
const umfang = (p) => p.reduce((s, q, i) => s + abst(q, p[(i + 1) % p.length]), 0);
const BUCHSTABEN = 'ABCDEFGHIJKLMNOPQR';
const istGrundPrisma = (b) => b?.art === 'koerper' && b.form === 'prisma' && Array.isArray(b.grund);
const ECKENWORT = { Dreieck: 3, Viereck: 4, Rechteck: 4, Quadrat: 4, Trapez: 4, Parallelogramm: 4, Fünfeck: 5, Sechseck: 6, Siebeneck: 7, Achteck: 8, Neuneck: 9, Zehneck: 10, Zwölfeck: 12 };

// ---------- Netze nachfalten ----------
// Das gerade Prisma als Körper: Ecken 0 … n − 1 unten, n … 2n − 1 oben.
function koerper(grund, h) {
  const n = grund.length, i = [...Array(n).keys()];
  return { n, ecken: [...grund.map(([x, y]) => [x, y, 0]), ...grund.map(([x, y]) => [x, y, h])], flaechen: [i, i.map((x) => x + n), ...i.map((x) => [x, (x + 1) % n, ((x + 1) % n) + n, x + n])] };
}
const gleicherPunkt = (p, q) => nah(p[0], q[0]) && nah(p[1], q[1]);
// Passt die Netzfläche (Ecken in der Ebene) mit dieser Zuordnung auf die Körperfläche? Alle Abstände müssen gleich sein.
function passt(ecken, zuordnung, k) {
  for (let i = 0; i < ecken.length; i++) for (let j = i + 1; j < ecken.length; j++) if (!nah(abst(ecken[i], ecken[j]), abst(k.ecken[zuordnung[i]], k.ecken[zuordnung[j]]), 0.05)) return false;
  return true;
}
// Lässt sich das Netz (Liste von Vielecken) zum Prisma mit dieser Grundfläche und Körperhöhe falten?
export function faltetZu(flaechen, grund, h) {
  const k = koerper(grund, h), netz = flaechen.map((f) => f.ecken ?? f);
  if (netz.length !== k.flaechen.length) return false;
  const start = netz[0], m = start.length;
  for (let f0 = 0; f0 < k.flaechen.length; f0++) {
    const fl = k.flaechen[f0]; if (fl.length !== m) continue;
    for (let r = 0; r < m; r++) for (const d of [1, -1]) {
      const z0 = start.map((_, j) => fl[(((r + d * j) % m) + m) % m]);
      if (!passt(start, z0, k)) continue;
      const zu = new Map([[0, z0]]), belegt = new Map([[f0, 0]]), offen = [0];
      let ok = true;
      while (offen.length && ok) {
        const a = offen.pop(), ea = netz[a], za = zu.get(a);
        for (let b = 0; b < netz.length && ok; b++) {
          if (b === a) continue;
          const eb = netz[b];
          for (let i = 0; i < ea.length && ok; i++) for (let j = 0; j < eb.length && ok; j++) {
            const p = ea[i], q = ea[(i + 1) % ea.length], s = eb[j], t = eb[(j + 1) % eb.length];
            const gleichlauf = gleicherPunkt(p, s) && gleicherPunkt(q, t), gegenlauf = gleicherPunkt(p, t) && gleicherPunkt(q, s);
            if (!gleichlauf && !gegenlauf) continue;
            // Die gemeinsame Kante liegt am Körper zwischen zwei Ecken. Die Nachbarfläche dort ist die andere Fläche mit dieser Kante.
            const P = za[i], Q = za[(i + 1) % ea.length];
            const nachbar = k.flaechen.findIndex((x, nr) => nr !== belegt_von(belegt, a) && x.includes(P) && x.includes(Q) && [1, x.length - 1].includes(Math.abs(x.indexOf(P) - x.indexOf(Q))));
            if (nachbar < 0) { ok = false; break; }
            const nf = k.flaechen[nachbar], ip = nf.indexOf(P), iq = nf.indexOf(Q), dir = (iq - ip + nf.length) % nf.length === 1 ? 1 : -1;
            if (nf.length !== eb.length) { ok = false; break; }
            // Ecke j der Netzfläche b ist s. Bei Gleichlauf liegt s auf P, sonst auf Q.
            const zb = eb.map((_, x) => (gleichlauf ? nf[(((ip + dir * (x - j)) % nf.length) + nf.length) % nf.length] : nf[(((iq - dir * (x - j)) % nf.length) + nf.length) % nf.length]));
            if (!passt(eb, zb, k)) { ok = false; break; }
            if (zu.has(b)) { if (zu.get(b).join() !== zb.join()) ok = false; continue; }
            if (belegt.has(nachbar)) { ok = false; break; }
            zu.set(b, zb); belegt.set(nachbar, b); offen.push(b);
          }
        }
      }
      if (ok && zu.size === netz.length && belegt.size === k.flaechen.length) return true;
    }
  }
  return false;
}
function belegt_von(belegt, netzflaeche) { for (const [f, a] of belegt) if (a === netzflaeche) return f; return -1; }
// Ohne Vorgabe: Welches Prisma entsteht aus dem Netz? Jede Fläche kann die Grundfläche sein, jede Seitenlänge die Körperhöhe.
export function netzPrisma(flaechen) {
  const netz = flaechen.map((f) => f.ecken ?? f), hoehen = [];
  for (const f of netz) f.forEach((p, i) => { const l = Math.round(abst(p, f[(i + 1) % f.length]) * 100) / 100; if (!hoehen.some((x) => nah(x, l))) hoehen.push(l); });
  for (const g of netz) for (const h of hoehen) { const grund = drehsinn(g) < 0 ? [...g].reverse() : g; if (faltetZu(netz, grund, h)) return { grund, h, n: grund.length }; }
  return null;
}

// ---------- Die Grundfläche ----------
function formVon(p) {
  const n = p.length;
  if (n !== 4) return n === 3 ? 'dreieck' : 'vieleck';
  const v = p.map((q, i) => [p[(i + 1) % 4][0] - q[0], p[(i + 1) % 4][1] - q[1]]), par = (a, b) => nah(a[0] * b[1] - a[1] * b[0], 0, 1e-6), senk = (a, b) => nah(a[0] * b[0] + a[1] * b[1], 0, 1e-6);
  const p1 = par(v[0], v[2]), p2 = par(v[1], v[3]);
  if (p1 && p2) return senk(v[0], v[1]) ? 'rechteck' : 'parallelogramm';
  return p1 || p2 ? 'trapez' : 'viereck';
}
const FORMWORT = { Dreieck: ['dreieck'], Rechteck: ['rechteck'], Quadrat: ['rechteck'], Trapez: ['trapez'], Parallelogramm: ['parallelogramm'], Viereck: ['rechteck', 'trapez', 'parallelogramm', 'viereck'], Fünfeck: ['vieleck'], Sechseck: ['vieleck'], 'L-Form': ['vieleck'], 'T-Form': ['vieleck'] };
// Größen des Prismas im Bild: Grundfläche, Umfang, Mantel, Oberfläche, Volumen, Körperhöhe.
function prismaGroessen(grund, h) { const G = inhalt(grund), u = umfang(grund); return { grund: [G, 2], umfang: [u, 1], mantel: [u * h, 2], oberflaeche: [2 * G + u * h, 2], volumen: [G * h, 3], koerperhoehe: [h, 1] }; }
function bildWert(b, was) {
  if (istGrundPrisma(b)) {
    const x = prismaGroessen(b.grund, b.h)[was], e = b.einheit;
    return x && dimVon(e) === 1 ? mal(zehntel(x[0]), W(faktorVon(e) ** x[1], 1, x[1])) : null;
  }
  if (b?.art === 'netz' && dimVon(b.einheit) === 1 && ['mantel', 'grund'].includes(was)) {
    const gr = b.flaechen.filter((f) => f.farbe === 'grund'), se = b.flaechen.filter((f) => f.farbe !== 'grund');
    if (!gr.length) return null;
    return mal(zehntel(was === 'grund' ? inhalt(gr[0].ecken) : se.reduce((s, f) => s + inhalt(f.ecken), 0)), W(faktorVon(b.einheit) ** 2, 1, 2));
  }
  return null;
}
// Ecken des Prismas im Raum (rechts, hinten, oben). Liegend steht die Grundfläche vorn, stehend liegt sie unten.
const raum = (b) => { const l = b.liegend !== false; return [...b.grund.map(([u, v]) => (l ? [u, 0, v] : [u, v, 0])), ...b.grund.map(([u, v]) => (l ? [u, b.h, v] : [u, v, b.h]))]; };
const ZUM_AUGE = [0.5, -1, 0.5]; // Schrägbild: 1 nach hinten ist ein halber Schritt nach rechts und nach oben
// Verdeckte Kanten und Flächen eines Prismas ohne Einbuchtung. null, wenn eine Fläche genau von der Kante gesehen wird.
function verdeckt(grund, liegend = true) {
  const n = grund.length, s = drehsinn(grund), sicht = [];
  for (let i = 0; i < n; i++) {
    const p = grund[i], q = grund[(i + 1) % n], nu = s * (q[1] - p[1]), nv = -s * (q[0] - p[0]);
    const d = liegend ? nu * ZUM_AUGE[0] + nv * ZUM_AUGE[2] : nu * ZUM_AUGE[0] + nv * ZUM_AUGE[1];
    if (nah(d, 0, 1e-9)) return null;
    sicht.push(d > 0);
  }
  // Grundflächen: liegend ist die vordere sichtbar, stehend die obere.
  const vorn = liegend, hinten = !liegend, kanten = [];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, davor = (i + n - 1) % n;
    if (!sicht[i] && !vorn) kanten.push([i, j]);
    if (!sicht[i] && !hinten) kanten.push([i + n, j + n]);
    if (!sicht[i] && !sicht[davor]) kanten.push([i, i + n]);
  }
  return { kanten, flaechen: sicht.filter((x) => !x).length + 1 };
}
const konvex = (p) => { const s = drehsinn(p); return p.every((q, i) => { const a = p[(i + 1) % p.length], b = p[(i + 2) % p.length]; return s * ((a[0] - q[0]) * (b[1] - a[1]) - (a[1] - q[1]) * (b[0] - a[0])) > -1e-9; }); };

// ---------- Bilder ----------
function bildMaengel(b, niveau) {
  if (b?.art === 'gitter') return Number.isInteger(b.b) && Number.isInteger(b.h) && b.b <= 20 && b.h <= 16 ? [] : ['Gitter: Breite bis 20, Höhe bis 16 Kästchen'];
  if (b?.art === 'koerper' && !istGrundPrisma(b) && ['pyramide', 'zylinder', 'kegel', 'kugel', 'prisma'].includes(b.form)) return koerperBildMaengel(b);
  if (!istGrundPrisma(b)) return null;
  const m = [], n = b.grund.length, e = b.einheit, ecken = raum(b);
  if (n < 3 || n > 8 || !b.grund.every((p) => p.length === 2 && p.every(Number.isFinite))) return ['Prisma: Grundfläche mit 3 bis 8 Ecken'];
  if (drehsinn(b.grund) <= 0) m.push('Prisma: Die Ecken der Grundfläche laufen gegen den Uhrzeigersinn');
  if (!(b.h > 0) || b.h > 20 || inhalt(b.grund) <= 0) m.push('Prisma: Körperhöhe und Grundfläche müssen größer als 0 sein');
  if (dimVon(e) !== 1) m.push('Prisma: Einheit fehlt');
  if (b.karo && (!['F', 'G'].includes(niveau) || !b.grund.every((p) => p.every(Number.isInteger)))) m.push('Prisma: Kästchen in der Grundfläche nur auf F und G und nur bei ganzen Maßen');
  const laenge = (t, soll, was) => { if (dimVon(e) === 1 && !gleich(qRechne(t), mal(zehntel(soll), W(faktorVon(e), 1, 1)))) m.push(`Prisma: Maß ${t} passt nicht zu ${was} (${Math.round(soll * 1000) / 1000} ${e})`); };
  for (const x of b.masse ?? []) {
    const i = BUCHSTABEN.indexOf(x.von), j = BUCHSTABEN.indexOf(x.bis);
    if (i < 0 || j < 0 || i >= 2 * n || j >= 2 * n) { m.push(`Prisma: Maß an ${x.von}${x.bis}: Ecke gibt es nicht`); continue; }
    const kante = (i < n && j < n && [1, n - 1].includes(Math.abs(i - j))) || (i >= n && j >= n && [1, n - 1].includes(Math.abs(i - j))) || Math.abs(i - j) === n;
    if (!kante) m.push(`Prisma: Maß an ${x.von}${x.bis} liegt nicht an einer Kante`);
    else laenge(x.t, abst(ecken[i], ecken[j]), `der Kante ${x.von}${x.bis}`);
  }
  for (const x of b.hoehen ?? []) {
    if (x.t == null) continue; // Trennlinie einer zerlegten Grundfläche
    laenge(x.t, abst(x.von, x.bis), 'der Höhe');
    // Der Fußpunkt liegt auf einer Seite, ihrer Verlängerung oder einer Trennlinie zwischen zwei Ecken, die Höhe steht senkrecht darauf.
    const senkrecht = b.grund.some((p, i) => b.grund.some((q, j) => { if (j === i) return false; const d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d);
      return nah(((x.bis[0] - p[0]) * d[1] - (x.bis[1] - p[1]) * d[0]) / l, 0, 1e-6) && nah(((x.bis[0] - x.von[0]) * d[0] + (x.bis[1] - x.von[1]) * d[1]) / l, 0, 1e-6); }));
    if (!senkrecht) m.push('Prisma: Die Höhe in der Grundfläche steht nicht senkrecht auf einer Seite');
  }
  return m;
}
const bildAtome = (b) => (istGrundPrisma(b) ? (b.hoehen ?? []).filter((x) => x.t != null).flatMap((x) => atome(x.t)) : []);

// ---------- Schrägbild im Gitter ----------
const gitterEcke = (grund, h, o, i) => { const n = grund.length, [u, v] = grund[i % n], t = i >= n ? h : 0; return [o[0] + 2 * u + t, o[1] + 2 * v + t]; };
const alleKanten = (n) => [...Array(n).keys()].flatMap((i) => [[i, (i + 1) % n], [i + n, ((i + 1) % n) + n], [i, i + n]]);
const kschl = ([i, j]) => `${Math.min(i, j)}-${Math.max(i, j)}`;
function schraegMaengel(a, e) {
  const m = [], g = e.grund, n = g.length, o = e.o ?? [0, 0], E = (i) => gitterEcke(g, e.h, o, i), gl = (p, q) => p[0] === q[0] && p[1] === q[1];
  const gitter = a.gitter ?? (a.bild?.art === 'gitter' ? a.bild : null);
  if (e.frage) {
    const alle = [...Array(2 * n).keys()].map(E), xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
    const soll = { tiefe: e.h, breite: Math.max(...xs) - Math.min(...xs), hoehe: Math.max(...ys) - Math.min(...ys), verdeckt: konvex(g) ? verdeckt(g)?.kanten.length : null }[e.frage];
    if (soll == null || !nah(soll, e.wert, 1e-9)) m.push(`Schrägbild: ${e.frage} ist ${soll}, nicht ${e.wert}`);
    if (!gitter) return m;
  }
  if (!gitter) return ['Schrägbild: Gitter fehlt'];
  if (!konvex(g)) m.push('Schrägbild im Gitter: nur Grundflächen ohne Einbuchtung');
  const vd = new Set((verdeckt(g)?.kanten ?? []).map(kschl)), kanten = alleKanten(n);
  if (![...Array(2 * n).keys()].map(E).every((p) => p.every(Number.isInteger) && p[0] >= 0 && p[1] >= 0 && p[0] <= gitter.b && p[1] <= gitter.h)) m.push('Schrägbild: Eine Ecke liegt nicht auf einem Gitterpunkt im Bild');
  const gezeigt = new Set();
  for (const l of gitter.linien ?? []) {
    const k = kanten.find(([i, j]) => (gl(E(i), l.a) && gl(E(j), l.b)) || (gl(E(i), l.b) && gl(E(j), l.a)));
    if (!k) { m.push('Schrägbild: Eine Linie ist keine Kante des Prismas'); continue; }
    gezeigt.add(kschl(k));
    if (e.fehler === 'durchgezogen') { if (l.stil === 'verdeckt') m.push('Fehlerbild: Keine Kante ist gestrichelt'); } else if ((l.stil === 'verdeckt') !== vd.has(kschl(k))) m.push(`Schrägbild: Kante ${kschl(k)} ist ${vd.has(kschl(k)) ? 'verdeckt und muss gestrichelt sein' : 'sichtbar und darf nicht gestrichelt sein'}`);
  }
  for (const p of gitter.punkte ?? []) if (p.n && !gl(E(BUCHSTABEN.indexOf(p.n)), [p.x, p.y])) m.push(`Schrägbild: Ecke ${p.n} liegt falsch`);
  if (e.kante) {
    if (gezeigt.has(kschl(e.kante)) || gezeigt.size !== kanten.length - 1) m.push('Schrägbild: Genau die gesuchte Kante fehlt im Bild');
    const b = a.bedingung;
    if (a.eingabe !== 'linie' || b?.art !== 'strecke' || !((gl(b.a, E(e.kante[0])) && gl(b.b, E(e.kante[1]))) || (gl(b.a, E(e.kante[1])) && gl(b.b, E(e.kante[0]))))) m.push('Schrägbild: Die Lösung ist nicht die fehlende Kante');
    for (const f of a.typischeFehler ?? []) if (kanten.some(([i, j]) => (gl(E(i), f.bedingung.a) && gl(E(j), f.bedingung.b)) || (gl(E(i), f.bedingung.b) && gl(E(j), f.bedingung.a)))) m.push('Schrägbild: Ein typischer Fehler ist eine Kante des Prismas');
  }
  if (e.ecken) {
    const soll = e.ecken.map(E).map(String).sort().join('|');
    if (a.eingabe !== 'punkte' || (a.loesung ?? []).map(String).sort().join('|') !== soll) m.push('Schrägbild: Die Lösung nennt nicht die fehlenden Ecken');
    for (const k of gezeigt) if (k.split('-').some((i) => e.ecken.includes(Number(i)))) m.push('Schrägbild: Eine gezeigte Kante endet an einer gesuchten Ecke');
  }
  return m;
}

// ---------- Nachweise ----------
const WAHLARTEN = ['prismakarten', 'netzkarten', 'netzfaltet', 'netzfehlt', 'istprisma', 'bildist', 'grundform', 'kante', 'flaeche'];
const ANZAHL = { ecken: (n) => 2 * n, kanten: (n) => 3 * n, flaechen: (n) => n + 2, seitenflaechen: (n) => n, grundflaechen: () => 2, grundecken: (n) => n, seitenkanten: (n) => n, grundkanten: (n) => 2 * n };
const istPrismaBild = (b) => b?.art === 'koerper' && (b.form === 'prisma' || b.form === 'quader');
const eckenVonBild = (b) => (istGrundPrisma(b) ? b.grund.length : b?.form === 'prisma' ? b.n : b?.form === 'quader' ? 4 : null);
const NAME = { prisma: 'Prisma', quader: 'Prisma', pyramide: 'Pyramide', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel' };
function nachweis(e, { a, m, ergebnis, kennt, zahlen }) {
  const stufe = (regel, name) => (a.optionen ?? []).forEach((o) => { const r = regel(o); if (r == null) m.push(`${name}: Antwort „${glatt(o.text)}“ lässt sich nicht prüfen`); else if (r !== o.richtig) m.push(`${name}: Antwort „${glatt(o.text)}“ ist falsch eingestuft`); });
  const index = (t) => [...glatt(t)].map((c) => BUCHSTABEN.indexOf(c));
  switch (e.art) {
    case 'prisma': {
      const g = e.grund, h = qRechne(e.h), w = qRechne(e.wert), L = (t) => { const x = qRechne(t); if (!x || x.dim !== 1) m.push(`Nachweis Prisma: ${t} ist keine Länge`); else if (!kennt(x)) m.push(`Nachweis Prisma: ${t} kommt in der Aufgabe nicht vor`); return x; };
      if (!h || h.dim !== 1) { m.push('Nachweis Prisma: Körperhöhe fehlt'); return true; }
      if (!kennt(h)) m.push(`Nachweis Prisma: Körperhöhe ${e.h} kommt in der Aufgabe nicht vor`);
      const zahl = (x) => x.z / x.n; let G, u;
      if (g.form === 'rechteck') { const [p, q] = [L(g.a), L(g.b)]; if (!p || !q) return true; G = zahl(p) * zahl(q); u = 2 * (zahl(p) + zahl(q)); }
      else if (g.form === 'dreieck') { const [p, q] = [L(g.g), L(g.h)], s = g.seiten.map(L); if (!p || !q || s.some((x) => !x)) return true; G = (zahl(p) * zahl(q)) / 2; u = s.reduce((x, y) => x + zahl(y), 0);
        const [x, y, z] = s.map(zahl).sort((c, d) => c - d), heron = Math.sqrt(((x + y + z) / 2) * ((x + y + z) / 2 - x) * ((x + y + z) / 2 - y) * ((x + y + z) / 2 - z)); if (!nah(heron, G, 0.01 * G)) m.push('Nachweis Prisma: Grundseite, Höhe und Seiten des Dreiecks passen nicht zusammen'); }
      else if (g.form === 'trapez') { const [p, q, r] = [L(g.a), L(g.c), L(g.h)], s = g.seiten.map(L); if (!p || !q || !r || s.some((x) => !x)) return true; G = ((zahl(p) + zahl(q)) * zahl(r)) / 2; u = s.reduce((x, y) => x + zahl(y), 0); }
      else if (g.form === 'parallelogramm') { const [p, q, r] = [L(g.g), L(g.h), L(g.b)]; if (!p || !q || !r) return true; G = zahl(p) * zahl(q); u = 2 * (zahl(p) + zahl(r)); if (zahl(r) < zahl(q)) m.push('Nachweis Prisma: Die schräge Seite ist kürzer als die Höhe'); }
      else if (g.form === 'vieleck') {
        const f = faktorVon(g.einheit), b = [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].find((x) => istGrundPrisma(x) && JSON.stringify(x.grund) === JSON.stringify(g.ecken) && x.einheit === g.einheit);
        if (!b) m.push('Nachweis Prisma: Die Grundfläche steht nicht als Bild in der Aufgabe');
        G = inhalt(g.ecken) * f * f; u = umfang(g.ecken) * f;
      } else { m.push(`Nachweis Prisma: unbekannte Grundfläche ${g.form}`); return true; }
      const H = zahl(h), soll = { G: [G, 2], u: [u, 1], M: [u * H, 2], O: [2 * G + u * H, 2], V: [G * H, 3] }[e.was];
      if (!soll || !w || w.dim !== soll[1] || !nah(zahl(w), soll[0], 1e-6 * Math.max(1, soll[0]))) m.push(`Nachweis Prisma: ${e.was} ist nicht ${e.wert}`);
      ergebnis(w); for (const x of atome(e.wert)) ergebnis(x);
      return true;
    }
    case 'prismazahl': {
      const im = [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].map(eckenVonBild).includes(e.n), text = Object.entries(ECKENWORT).some(([wort, n]) => n === e.n && new RegExp(wort).test(a.text)) || new RegExp(`(?<![\\d,])${e.n} Ecken`).test(a.text);
      const netz = a.bild?.art === 'netz' && netzPrisma(a.bild.flaechen)?.n === e.n, tab = a.tabelle?.zeilen.some((z) => z.some((c) => typeof c === 'string' && ECKENWORT[c] === e.n));
      if (!im && !text && !netz && !tab) m.push(`Nachweis Anzahl: Eine Grundfläche mit ${e.n} Ecken kommt in der Aufgabe nicht vor`);
      if (!ANZAHL[e.was] || ANZAHL[e.was](e.n) !== e.wert) m.push(`Nachweis Anzahl: ${e.was} bei ${e.n} Ecken ist nicht ${e.wert}`);
      ergebnis(W(e.wert)); zahlen.add(e.wert);
      return true;
    }
    case 'netzteil': {
      const fig = (a.gitter?.figuren ?? []).map((f) => f.ecken);
      if (a.eingabe !== 'punkte' || !a.verbinden) m.push('Netz ergänzen: Die Ecken werden angetippt und verbunden');
      if (!faltetZu([...fig, a.loesung], e.grund, e.h)) m.push('Netz ergänzen: Mit der Lösung entsteht nicht das Prisma');
      if (faltetZu(fig, e.grund, e.h)) m.push('Netz ergänzen: Das Netz ist schon vollständig');
      for (const f of a.typischeFehler ?? []) if (f.punkte.length >= 3 && faltetZu([...fig, f.punkte], e.grund, e.h)) m.push('Netz ergänzen: Ein typischer Fehler ergibt auch ein Netz');
      const marke = (a.gitter?.linien ?? []).filter((l) => l.stil === 'marke');
      if (marke.length !== 1 || !a.loesung.some((p, i) => { const q = a.loesung[(i + 1) % a.loesung.length]; return (gleicherPunkt(p, marke[0].a) && gleicherPunkt(q, marke[0].b)) || (gleicherPunkt(p, marke[0].b) && gleicherPunkt(q, marke[0].a)); })) m.push('Netz ergänzen: Die rote Kante gehört nicht zur fehlenden Fläche');
      return true;
    }
    case 'schraeg8': { m.push(...schraegMaengel(a, e)); if (e.frage) { ergebnis(W(e.wert)); zahlen.add(e.wert); } return true; }
    case 'prismakarten': stufe((o) => { const b = o.bild; if (!b) return null; let r = istPrismaBild(b); if (e.ecken != null) r = r && eckenVonBild(b) === e.ecken; if (e.form) r = r && istGrundPrisma(b) && formVon(b.grund) === e.form; if (e.liegend != null) r = r && istGrundPrisma(b) && (b.liegend !== false) === e.liegend; return r !== Boolean(e.nicht); }, 'Karten'); return true;
    case 'netzkarten': stufe((o) => { if (o.bild?.art !== 'netz') return null; if (e.grund) return faltetZu(o.bild.flaechen, e.grund, e.h); const p = netzPrisma(o.bild.flaechen); return (Boolean(p) && (e.ecken == null || p.n === e.ecken)) !== Boolean(e.nicht); }, 'Netzkarten'); return true;
    case 'netzfaltet': { if (a.bild?.art !== 'netz') { m.push('Nachweis Netz: Das Bild ist kein Netz'); return true; } if (Boolean(netzPrisma(a.bild.flaechen)) !== e.stimmt) m.push(`Nachweis Netz: Das Netz lässt sich ${e.stimmt ? 'nicht ' : 'doch '}zu einem Prisma falten`); return true; }
    case 'netzzahl': {
      const f = a.bild?.flaechen ?? [], soll = { flaechen: f.length, seitenflaechen: f.filter((x) => x.farbe !== 'grund').length, grundflaechen: f.filter((x) => x.farbe === 'grund').length }[e.was];
      if (soll !== e.wert) m.push(`Nachweis Netz: ${e.was} im Bild sind ${soll}, nicht ${e.wert}`);
      ergebnis(W(e.wert)); zahlen.add(e.wert);
      return true;
    }
    case 'netzfehlt': {
      const f = a.bild?.flaechen ?? [], gr = f.filter((x) => x.farbe === 'grund'), se = f.length - gr.length, n = gr[0]?.ecken.length;
      const fehlt = gr.length === 2 && se === n - 1 ? 'seite' : gr.length === 1 && se === n ? 'grund' : null;
      if (fehlt !== e.was) m.push(`Nachweis Netz: Im Bild fehlt ${fehlt}, nicht ${e.was}`);
      if (netzPrisma(f)) m.push('Nachweis Netz: Das Netz ist vollständig');
      return true;
    }
    case 'istprisma': if (!a.bild || istPrismaBild(a.bild) !== e.stimmt) m.push('Nachweis: Das Bild passt nicht zum Urteil über das Prisma'); return true;
    case 'bildist': stufe((o) => { const t = glatt(o.text).replace(/^(ein|eine) /, ''); return Object.values(NAME).includes(t) ? NAME[a.bild?.form] === t : null; }, 'Körpername'); return true;
    case 'grundform': { const b = a.bild; if (!istGrundPrisma(b)) { m.push('Nachweis Grundform: Bild fehlt'); return true; } const form = formVon(b.grund), n = b.grund.length;
      stufe((o) => { const t = glatt(o.text).replace(/^(ein|eine) /, ''); return t in ECKENWORT || t in FORMWORT ? (ECKENWORT[t] ?? n) === n && (FORMWORT[t] ?? [form]).includes(form) : null; }, 'Grundform'); return true; }
    case 'kante': { const b = a.bild; if (!istGrundPrisma(b)) { m.push('Nachweis Kante: Bild fehlt'); return true; } const n = b.grund.length, vd = e.was === 'verdeckt' ? verdeckt(b.grund, b.liegend !== false) : null;
      if (e.was === 'verdeckt' && (!vd || !konvex(b.grund))) { m.push('Nachweis Kante: Verdeckte Kanten lassen sich nicht sicher bestimmen'); return true; }
      stufe((o) => { const [i, j] = index(o.text); if (index(o.text).length !== 2 || i < 0 || j < 0 || !alleKanten(n).some((k) => kschl(k) === kschl([i, j]))) return null;
        return e.was === 'hoehe' ? Math.abs(i - j) === n : e.was === 'grund' ? Math.abs(i - j) !== n : e.was === 'wahr' ? (b.liegend !== false ? Math.abs(i - j) !== n : null) : vd.kanten.some((k) => kschl(k) === kschl([i, j])); }, 'Kante'); return true; }
    case 'flaeche': { const b = a.bild; if (!istGrundPrisma(b)) { m.push('Nachweis Fläche: Bild fehlt'); return true; } const n = b.grund.length;
      stufe((o) => { const ix = index(o.text); if (ix.some((i) => i < 0 || i >= 2 * n)) return null; const grund = ix.length === n && (ix.every((i) => i < n) || ix.every((i) => i >= n)), seite = ix.length === 4 && ix.filter((i) => i < n).length === 2;
        return grund || seite ? (e.was === 'grund' ? grund : !grund) : null; }, 'Fläche'); return true; }
    case 'verdeckt': { const b = a.bild; const vd = istGrundPrisma(b) && konvex(b.grund) ? verdeckt(b.grund, b.liegend !== false) : null;
      if (!vd) { m.push('Nachweis verdeckt: Bild fehlt oder lässt sich nicht sicher bestimmen'); return true; }
      const soll = e.was === 'flaechen' ? vd.flaechen : vd.kanten.length; if (soll !== e.wert) m.push(`Nachweis verdeckt: Es sind ${soll}, nicht ${e.wert}`);
      ergebnis(W(e.wert)); zahlen.add(e.wert); return true; }
    default: return false;
  }
}

function format(a, fv) {
  if (a.format !== 'gitter') return null;
  const m = [];
  if (!a.gitter || !Number.isInteger(a.gitter.b) || !Number.isInteger(a.gitter.h) || a.gitter.b > 20 || a.gitter.h > 16) m.push('Gitter: Breite bis 20, Höhe bis 16 Kästchen');
  if (!['punkte', 'linie'].includes(a.eingabe)) m.push('Gitter: Punkte antippen oder eine Strecke zeichnen');
  for (const f of a.typischeFehler ?? []) if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  if (!(a.nachweis ?? []).some((n) => ['netzteil', 'schraeg8'].includes(n?.art))) m.push('Gitter: Nachweis fehlt (Netz oder Schrägbild)');
  return m;
}

// ---------- Sprache und Schreibweise (Fragerunde mit Nils, 2026-12-02) ----------
function sprachMaengel(a) {
  const m = [], texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].join('\n'), stufe = 'FGME'.indexOf(a.niveau);
  if (/Taschenrechner/.test(texte)) m.push('Im Kapitel wird ohne Taschenrechner gerechnet');
  if (/,\d{3,}/.test(texte)) m.push('höchstens zwei Stellen nach dem Komma');
  if (/\bHöhe des Prismas\b|\bPrismenhöhe\b/.test(texte)) m.push('Die Höhe des Prismas heißt Körperhöhe (h_K)');
  if (stufe === 0 && /[OMV] = [A-Za-z2]/.test(texte)) m.push('auf F steht keine Formel mit Buchstaben');
  if (/schief/.test(texte) && !(a.lernziel.startsWith('8.6.1') && a.niveau === 'E')) m.push('schiefe Prismen kommen nur in 6.1 auf E vor');
  if (/Pythagoras|Wurzel/.test(texte)) m.push('Der Satz des Pythagoras kommt erst in Klasse 9');
  if (a.heftaufgabe && stufe === 0) m.push('Heftaufgaben stehen erst ab G');
  return m;
}

export function pruefePrisma8Aufgabe(a, fehlvorstellungen) {
  const m = pruefeQuaderAufgabe(a, fehlvorstellungen, { bildWert, bildMaengel, bildAtome, format, nachweis, wahlArten: WAHLARTEN })
    .filter((x) => !/drei Stellen nach dem Komma/.test(x));
  m.push(...sprachMaengel(a));
  return m;
}
export const istPrisma8Lernziel = (id) => id.startsWith('8.6.');
