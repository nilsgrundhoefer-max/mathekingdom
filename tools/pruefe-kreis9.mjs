// Prüfungen für Klasse 9, Kapitel 6 „Kreis“ (ADR 0083).
// Der Prüfer benutzt nichts aus den Erzeugern. Er rechnet jeden Kreis selbst und misst die Bilder nach:
// - Rechner: Zahlen mit Komma, π, + − · :, Klammern, ², ³, √, Bruchstrich ⁄, „14π“ und „2√2“. Einheiten und Gradzeichen fallen weg.
// - π: Auf F und G gilt π = 3,14, das Ergebnis ist genau. Auf M und E gilt die π-Taste; die Lösung ist auf eine Stelle nach dem Komma gerundet,
//   0,1 daneben gilt als richtig (`toleranz`), und das Ergebnis mit 3,14 gilt auch (`auch`), wenn es weiter weg liegt.
// - Nachweis „kreis“: Umfang, Flächeninhalt, Kreisring, Kreisbogen, Kreisausschnitt und die Umkehrungen werden aus den gegebenen Größen gerechnet.
// - Nachweis „figur“: Umfang (Länge der Randlinie) und Flächeninhalt (Teile minus Löcher) werden am Bild gemessen.
// - Bilder (Bildart „vieleck“) sind maßstäblich: Jedes Maß mit Einheit passt zur Länge seiner Strecke, jeder Winkel und jeder Bogen zu seinem Text.
// - Regeln der Fragerunde (2026-12-03): F mit Bild und ohne Anforderungsbereich III, Taschenrechner und Runden nur auf M und E,
//   Fachwörter erst ab ihrer Stufe, Vielfache von π nur auf E, Heftaufgaben nur auf M und E, nie „Kreissektor“ oder „Tortenstück“.
// tools/pruefe-pool.mjs ruft pruefeKreis9Aufgabe für jede Aufgabe mit einem Lernziel 9.6.… auf.

import { pruefeAntwort } from '../src/schueler/logik.js';
import { ohneUeberstrich, ueberstrichMaengel } from './ueberstrich.mjs';

export const istKreis9Lernziel = (id) => id.startsWith('9.6.');

// ---------- Rechner ----------
const EINHEIT_RE = /(?<=[\d)²³π}])\s?(?:mm|cm|dm|km|m)(?:²|³)?(?![A-Za-zäöüÄÖÜß])/g;
const ohneEinheiten = (t) => String(t ?? '').replace(EINHEIT_RE, '').replace(/(?<=[\d)π}])\s?°/g, '').replace(/(?<=\d)\s?(?:€|%)/g, '');
// Wert eines Terms oder null. pi: 3,14 oder Math.PI.
export function rechne(term, pi = Math.PI) {
  const s = ohneEinheiten(term).replace(/\s+/g, '').replace(/(\d+)⁄(\d+)/g, '($1/$2)');
  if (!s) return null;
  let i = 0;
  const zahlAb = () => { const m = s.slice(i).match(/^\d+(?:,\d+)?/); if (!m) return null; i += m[0].length; return Number(m[0].replace(',', '.')); };
  function atom() {
    if (s[i] === '(') { i++; const v = summe(); if (v == null || s[i] !== ')') return null; i++; return v; }
    if (s[i] === 'π') { i++; return pi; }
    return zahlAb();
  }
  function faktor() {
    if (s[i] === '−') { i++; const v = faktor(); return v == null ? null : -v; }
    if (s[i] === '√') { i++; const v = faktor(); return v == null || v < 0 ? null : Math.sqrt(v); }
    let v = atom();
    while (v != null && (s[i] === '²' || s[i] === '³')) { v = s[i] === '²' ? v * v : v * v * v; i++; }
    return v;
  }
  function produkt() {
    let v = faktor();
    while (v != null && i < s.length) {
      if (s[i] === '·') { i++; const w = faktor(); if (w == null) return null; v *= w; }
      else if (s[i] === ':' || s[i] === '/') { i++; const w = faktor(); if (w == null || w === 0) return null; v /= w; }
      else if (s[i] === 'π' || s[i] === '√' || s[i] === '(') { const w = faktor(); if (w == null) return null; v *= w; }
      else break;
    }
    return v;
  }
  function summe() {
    let v = produkt();
    while (v != null && (s[i] === '+' || s[i] === '−')) { const op = s[i]; i++; const w = produkt(); if (w == null) return null; v = op === '+' ? v + w : v - w; }
    return v;
  }
  const v = summe();
  return v == null || i !== s.length || !Number.isFinite(v) ? null : v;
}
const ELEM = '(?:\\d+(?:,\\d+)?|π|√|[()²³⁄]| [+−·:] |−)';
const HINTEN = new RegExp(`(?:${ELEM})+$`), VORN = new RegExp(`^(?:${ELEM})+`);
const stellen = (t) => { const m = String(t).trim().match(/^−?\d+(?:,(\d+))?$/); return m ? (m[1] ?? '').length : null; };
// Alle Gleichungen eines Textes mit Zahlen auf beiden Seiten. „=“ stimmt genau (mit der π-Taste oder mit 3,14), „≈“ auf die Stellen der rechten Seite.
// pi: null (beides gilt), 3.14 oder Math.PI.
export function kreis9Gleichungen(text, pi = null) {
  const aus = [], PIS = pi == null ? [Math.PI, 3.14] : [pi];
  for (const zeile of ohneEinheiten(text).split(/\n|(?<=[.!?;]) (?=[A-ZÄÖÜ„])/)) {
    const teile = zeile.split(/ (=|≈) /);
    for (let k = 0; k + 2 < teile.length; k += 2) {
      const L0 = teile[k], rel = teile[k + 1], R0 = teile[k + 2];
      let l = L0.match(HINTEN)?.[0] ?? '';
      const vorL = L0.slice(0, L0.length - l.length);
      let r = R0.match(VORN)?.[0] ?? '';
      const nachR = R0.slice(r.length);
      if (!/[\dπ]/.test(l) || !/[\dπ]/.test(r)) continue;
      if (/^ [+−·:] |^[⁄)²³]/.test(l) || /[A-Za-zäöüÄÖÜßα(⁄▢_]$/.test(vorL)) continue;
      if (/ [+−·:] $/.test(r) || /^(?: [+−·:] |[A-Za-zäöüÄÖÜßα▢_⁄(√])/.test(nachR)) continue;
      l = l.trim(); r = r.trim();
      const ok = PIS.some((p) => { const a = rechne(l, p), b = rechne(r, p); if (a == null || b == null) return false;
        if (rel === '=') return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
        const st = stellen(r); return st != null ? Math.abs(a - b) <= 0.5 * 10 ** -st + 1e-9 : Math.abs(a - b) <= 1e-3 * Math.max(1, Math.abs(b)); });
      if (rechne(l) == null || rechne(r) == null) continue;
      aus.push({ ganz: `${l} ${rel} ${r}`, ok, groesse: true });
    }
  }
  return aus;
}

// ---------- Hilfen ----------
const zahl = (t) => (typeof t === 'number' ? t : /^−?\d+(,\d+)?$/.test(String(t).trim()) ? Number(String(t).trim().replace('−', '-').replace(',', '.')) : NaN);
const nah = (x, y, rel = 1e-6) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= rel * Math.max(1, Math.abs(y)) + 1e-9;
const r1 = (x) => Math.round(x * 10 + 1e-7) / 10;
const lsgT = (l) => String(l?.loesung ?? '');
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const ohneEinheit = (t) => String(t).replace(/\.$/, '').replace(/\s*(?:mm|cm|dm|km|m|°)(?:²|³)?$/, '').trim();
const FG = (a) => ['F', 'G'].includes(a.niveau);
const piVon = (a) => (FG(a) ? 3.14 : Math.PI);
const zahlenIn = (t) => [...String(t).matchAll(/\d+(?:,\d+)?/g)].map((x) => Number(x[0].replace(',', '.')));

// ---------- Kreis rechnen ----------
function kreisWert(n, pi) {
  const r = n.r ?? (n.d != null ? n.d / 2 : null), mal = n.mal ?? 1, br = (n.alpha ?? 360) / 360;
  switch (n.was) {
    case 'umfang': return r == null ? NaN : 2 * pi * r * mal;
    case 'inhalt': return r == null ? NaN : pi * r * r * mal;
    case 'd-aus-u': return (n.u / pi) * mal;
    case 'r-aus-u': return (n.u / (2 * pi)) * mal;
    case 'r-aus-A': return Math.sqrt(n.A / pi) * mal;
    case 'd-aus-A': return 2 * Math.sqrt(n.A / pi) * mal;
    case 'ring': return pi * (n.R * n.R - n.r * n.r) * mal;
    case 'bogen': return 2 * pi * r * br * mal;
    case 'ausschnitt': return pi * r * r * br * mal;
    case 'ausschnittumfang': return (2 * pi * r * br + 2 * r) * mal;
    case 'alpha-aus-b': return (n.b * 360) / (2 * pi * r);
    case 'alpha-aus-As': return (n.A * 360) / (pi * r * r);
    case 'r-aus-b': return (n.b * 360) / (2 * pi * n.alpha);
    case 'r-aus-As': return Math.sqrt((n.A * 360) / (pi * n.alpha));
    default: return NaN;
  }
}

// ---------- Figur messen ----------
const istKreisteil = (t) => t.m != null;
const winkel = (t) => (t.von == null ? 360 : t.bis - t.von);
const schuh = (e) => Math.abs(e.reduce((s, p, i) => { const q = e[(i + 1) % e.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const abstand = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const kp = (m, r, g) => [m[0] + r * Math.cos((g * Math.PI) / 180), m[1] + r * Math.sin((g * Math.PI) / 180)];
const teilInhalt = (t, pi) => (istKreisteil(t) ? (pi * t.r * t.r * winkel(t)) / 360 : schuh(t.ecken));
const figurInhalt = (f, pi) => f.teile.reduce((s, t) => s + (t.stil === 'geist' ? 0 : t.stil === 'loch' ? -teilInhalt(t, pi) : teilInhalt(t, pi)), 0);
// Rand eines Teils: Strecken [p, q] und Bögen { m, r, von, bis }.
const teilRand = (t) => (!istKreisteil(t) ? t.ecken.map((p, i) => [p, t.ecken[(i + 1) % t.ecken.length]]) : winkel(t) >= 360 ? [{ m: t.m, r: t.r, von: 0, bis: 360 }]
  : [[t.m, kp(t.m, t.r, t.von)], { m: t.m, r: t.r, von: t.von, bis: t.bis }, [kp(t.m, t.r, t.bis), t.m]]);
function figurUmfang(f, pi) {
  const feste = f.teile.filter((t) => t.stil !== 'geist');
  const rand = f.umriss ?? (feste.length === 1 ? teilRand(feste[0]) : null);
  if (!rand) return NaN;
  return rand.reduce((s, st) => s + (Array.isArray(st) ? abstand(st[0], st[1]) : (2 * pi * st.r * (st.bis - st.von)) / 360), 0);
}
// Liegt der Punkt in dem Teil?
function imTeil(t, [x, y]) {
  if (istKreisteil(t)) {
    if (Math.hypot(x - t.m[0], y - t.m[1]) > t.r) return false;
    if (winkel(t) >= 360) return true;
    const g = (((Math.atan2(y - t.m[1], x - t.m[0]) * 180) / Math.PI - t.von) % 360 + 360) % 360;
    return g <= t.bis - t.von;
  }
  let drin = false;
  for (let i = 0, j = t.ecken.length - 1; i < t.ecken.length; j = i++) { const [xi, yi] = t.ecken[i], [xj, yj] = t.ecken[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) drin = !drin; }
  return drin;
}
// Länge der Randlinie, unabhängig vom Umriss gemessen: Ein Stück Rand zählt, wenn auf genau einer Seite die Figur liegt (Teile ohne Löcher).
function randGemessen(f) {
  const feste = f.teile.filter((t) => t.stil !== 'geist'), K = 600;
  const drin = (p) => feste.some((t) => t.stil !== 'loch' && imTeil(t, p)) && !feste.some((t) => t.stil === 'loch' && imTeil(t, p));
  const xs = feste.flatMap((t) => (istKreisteil(t) ? [t.r] : t.ecken.flat())), eps = 1e-7 * Math.max(1, ...xs.map(Math.abs));
  let summe = 0;
  for (const st of feste.flatMap(teilRand)) {
    const lang = Array.isArray(st) ? abstand(st[0], st[1]) : (2 * Math.PI * st.r * (st.bis - st.von)) / 360;
    for (let i = 0; i < K; i++) {
      const s = (i + 0.5) / K; let p, n;
      if (Array.isArray(st)) { p = [st[0][0] + s * (st[1][0] - st[0][0]), st[0][1] + s * (st[1][1] - st[0][1])]; n = [-(st[1][1] - st[0][1]) / lang, (st[1][0] - st[0][0]) / lang]; }
      else { const g = ((st.von + s * (st.bis - st.von)) * Math.PI) / 180; n = [Math.cos(g), Math.sin(g)]; p = [st.m[0] + st.r * n[0], st.m[1] + st.r * n[1]]; }
      if (drin([p[0] + eps * n[0], p[1] + eps * n[1]]) !== drin([p[0] - eps * n[0], p[1] - eps * n[1]])) summe += lang / K;
    }
  }
  return summe;
}
// Jedes Stück des Umrisses liegt auf dem Rand eines Teils; jeder Bogen eines Teils gehört ganz zum Umriss; der Umriss ist so lang wie der gemessene Rand.
function umrissMaengel(f) {
  const m = [], feste = f.teile.filter((t) => t.stil !== 'geist');
  if (!f.umriss) return [];
  const raender = feste.flatMap(teilRand), strecken = raender.filter(Array.isArray), boegen = raender.filter((x) => !Array.isArray(x));
  const auf = ([a, b], q) => Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) < 1e-6 * Math.max(1, abstand(a, b)) && (q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1]) > -1e-6 * abstand(a, b) && (q[0] - b[0]) * (a[0] - b[0]) + (q[1] - b[1]) * (a[1] - b[1]) > -1e-6 * abstand(a, b);
  for (const st of f.umriss) {
    if (Array.isArray(st)) { if (!strecken.some((s) => auf(s, st[0]) && auf(s, st[1]))) m.push('Umriss: Eine Strecke liegt auf keinem Rand der Teile'); }
    else if (!boegen.some((b) => abstand(b.m, st.m) < 1e-6 && Math.abs(b.r - st.r) < 1e-6 && b.von === st.von && b.bis === st.bis)) m.push('Umriss: Ein Bogen gehört zu keinem Teil');
  }
  for (const st of f.trenn ?? []) if (!strecken.some((s) => auf(s, st[0]) && auf(s, st[1]))) m.push('Zerlegungslinie liegt auf keinem Rand der Teile');
  const gemessen = randGemessen(f), lang = figurUmfang(f, Math.PI);
  if (Math.abs(gemessen - lang) > 0.006 * lang) m.push(`Umriss: Er ist ${lang.toFixed(2)} lang, der Rand der Figur aber ${gemessen.toFixed(2)}`);
  if (f.umriss.filter((x) => !Array.isArray(x)).length !== boegen.length) m.push('Umriss: Nicht jeder Bogen der Teile gehört zum Rand');
  return m;
}
const LAENGE = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
function bildMaengel(b) {
  const m = [];
  if (b.art !== 'vieleck') return [`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`];
  if (!LAENGE[b.einheit]) return ['Bild ohne Einheit'];
  if (b.skizze) m.push('Bilder in diesem Kapitel sind maßstäblich, keine Skizzen');
  if (!Array.isArray(b.figuren) || !b.figuren.length) return [...m, 'Bild ohne Figur'];
  if (b.figuren.length > 1 && b.figuren.some((f) => !/^[A-Z]$/.test(f.n ?? ''))) m.push('mehrere Figuren brauchen Namen');
  const punkte = [];
  for (const f of b.figuren) {
    if (!Array.isArray(f.teile) || !f.teile.length) { m.push('Figur ohne Teile'); continue; }
    for (const t of f.teile) {
      if (istKreisteil(t)) { if (!(t.r > 0) || !(winkel(t) > 0) || winkel(t) > 360) m.push('Kreisteil: Radius und Winkel müssen positiv sein'); punkte.push([t.m[0] - t.r, t.m[1] - t.r], [t.m[0] + t.r, t.m[1] + t.r]); }
      else { if (!Array.isArray(t.ecken) || t.ecken.length < 3 || schuh(t.ecken) < 1e-9) m.push('Vieleck ohne Fläche'); punkte.push(...(t.ecken ?? [])); }
      if (t.stil && !['geist', 'loch'].includes(t.stil)) m.push(`unbekannter Stil ${t.stil}`);
    }
    if (!(figurInhalt(f, Math.PI) > 0)) m.push('Figur ohne Flächeninhalt');
    m.push(...umrissMaengel(f));
  }
  if (b.raster) {
    if (!Number.isInteger(b.b) || !Number.isInteger(b.h) || b.b < 4 || b.b > 17 || b.h < 3 || b.h > 14) m.push('Raster: Breite 4 bis 17, Höhe 3 bis 14 Felder');
    if (punkte.some(([x, y]) => x < 0.5 - 1e-9 || y < 0.5 - 1e-9 || x > b.b - 0.5 + 1e-9 || y > b.h - 0.5 + 1e-9)) m.push('Figur berührt den Rand des Rasters');
  } else {
    const xs = punkte.map((p) => p[0]), ys = punkte.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (w / h > 6 || h / w > 3) m.push('das Bild ist zu lang und schmal');
  }
  // Maße: „12 cm“ oder „r = 12 cm“ passt zur Länge der Strecke (in der Einheit des Bildes).
  for (const x of b.masse ?? []) {
    if (x.frage || x.text == null) continue;
    const t = String(x.text).match(/^(?:[a-zA-Z] = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
    if (!t) { if (!/^[a-zA-Z]$/.test(String(x.text))) m.push(`Maß „${x.text}“ ist weder eine Länge noch ein Name`); continue; }
    const soll = (Number(t[1].replace(',', '.')) * LAENGE[t[2]]) / LAENGE[b.einheit], ist = abstand(x.p, x.q);
    if (!nah(ist, soll, 0.012)) m.push(`Maß ${x.text}: Die Strecke ist ${ist.toFixed(2)} ${b.einheit} lang`);
  }
  for (const w of b.winkel ?? []) {
    if (!(w.bis > w.von)) m.push('Winkel ohne Öffnung');
    if (w.text != null && !nah(zahl(String(w.text).replace(/°$/, '')), w.bis - w.von)) m.push(`Winkel ${w.text}: Im Bild sind es ${w.bis - w.von}°`);
  }
  for (const g of b.boegen ?? []) {
    if (!(g.r > 0) || !(g.bis > g.von)) m.push('Bogen ohne Länge');
    if (g.text == null) continue;
    const t = String(g.text).match(/^(?:b = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
    if (!t) { m.push(`Bogen „${g.text}“ ist keine Länge`); continue; }
    const soll = (Number(t[1].replace(',', '.')) * LAENGE[t[2]]) / LAENGE[b.einheit], ist = (2 * Math.PI * g.r * (g.bis - g.von)) / 360;
    if (!nah(ist, soll, 0.012)) m.push(`Bogen ${g.text}: Im Bild ist er ${ist.toFixed(2)} ${b.einheit} lang`);
  }
  return m;
}

// ---------- Nachweise ----------
// Passt die Lösung (Zahl, Lücke) zum Sollwert soll(pi)?
function wertMaengel(a, teil, soll, was) {
  const m = [], x = zahl(teil.loesung);
  if (FG(a)) { if (!nah(x, soll(3.14))) m.push(`${was}: Mit π = 3,14 ergibt sich ${String(Math.round(soll(3.14) * 1e4) / 1e4).replace('.', ',')}, nicht ${teil.loesung}`); return m; }
  if (teil.toleranz) {
    const s = r1(soll(Math.PI)), alt = r1(soll(3.14)), auch = (teil.auch ?? []).map(zahl);
    if (Math.abs(x - s) > 1e-9) m.push(`${was}: Gerundet ergibt sich ${String(s).replace('.', ',')}, nicht ${teil.loesung}`);
    if (Math.abs(alt - s) > 0.1 + 1e-9) { if (auch.length !== 1 || Math.abs(auch[0] - alt) > 1e-9) m.push(`${was}: Das Ergebnis mit 3,14 (${String(alt).replace('.', ',')}) muss auch gelten`); }
    else if (auch.length) m.push(`${was}: „auch“ ist unnötig, das Ergebnis mit 3,14 liegt in der Toleranz`);
    return m;
  }
  if (!nah(x, soll(Math.PI))) m.push(`${was}: Es ergibt sich ${String(Math.round(soll(Math.PI) * 1e4) / 1e4).replace('.', ',')}, nicht ${teil.loesung}`);
  return m;
}
function auswahlMaengel(a, soll, was) {
  const m = [], pi = piVon(a), s = soll(pi), trifft = (v) => nah(v, s, 1e-6) || (!FG(a) && Math.abs(v - r1(s)) < 1e-9);
  for (const o of a.optionen) {
    const v = rechne(ohneEinheit(o.text), pi);
    if (o.richtig) { if (v != null ? !trifft(v) : !zahlenIn(o.text).some(trifft)) m.push(`${was}: Die richtige Antwort „${o.text}“ nennt nicht den Wert ${String(Math.round(s * 1e4) / 1e4).replace('.', ',')}`); }
    else if (v != null && trifft(v)) m.push(`${was}: Die falsche Antwort „${o.text}“ hat den richtigen Wert`);
  }
  return m;
}
function messe(a, n, soll, was) {
  if (!Number.isFinite(soll(Math.PI))) return [`${was}: lässt sich nicht rechnen`];
  if (n.luecke) return a.luecken?.[n.luecke] ? wertMaengel(a, a.luecken[n.luecke], soll, `${was} (Lücke ${n.luecke})`) : [`${was}: Lücke ${n.luecke} fehlt`];
  if (a.format === 'zahl') return wertMaengel(a, a, soll, was);
  if (a.format === 'auswahl') return auswahlMaengel(a, soll, was);
  return [`${was}: passt zu keinem Antwortformat`];
}
const ANTEILE = { 360: 'der ganze Kreis', 180: 'die Hälfte vom Kreis', 90: 'ein Viertel vom Kreis', 45: 'ein Achtel vom Kreis', 60: 'ein Sechstel vom Kreis', 30: 'ein Zwölftel vom Kreis', 120: 'ein Drittel vom Kreis', 270: 'drei Viertel vom Kreis' };
function paarMaengel(a) {
  const m = [], pi = piVon(a);
  for (const p of a.paare ?? []) {
    const w = String(p.links).match(/^(?:α = )?(\d+)°$/);
    if (w) { if (ANTEILE[w[1]] !== p.rechts) m.push(`Paar ${p.links}: gehört zu „${ANTEILE[w[1]] ?? '?'}“`); continue; }
    const l = String(p.links).match(/^([rd]) = (\d+(?:,\d+)?) (\w+)$/), r = String(p.rechts).match(/^([uA]) = (\d+(?:,\d+)?) (\w+)²?$/);
    if (!l || !r) { if (/^[rdαuA] = /.test(p.links)) m.push(`Paar ${p.links} | ${p.rechts}: lässt sich nicht nachrechnen`); continue; }
    const rad = zahl(l[2]) / (l[1] === 'd' ? 2 : 1), soll = r[1] === 'u' ? 2 * pi * rad : pi * rad * rad;
    if (!nah(zahl(r[2]), soll) && !(!FG(a) && Math.abs(zahl(r[2]) - r1(soll)) < 1e-9)) m.push(`Paar ${p.links}: ${p.rechts} stimmt nicht`);
  }
  return m;
}
function nachweisMaengel(a) {
  const m = [], pi = piVon(a), b = a.bild;
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const g = kreis9Gleichungen(eingesetzt(z, a), FG(a) ? 3.14 : null);
          if (!g.length) m.push(`Nachweis rechnung: „${z}“ lässt sich nicht rechnen`);
          for (const x of g) if (!x.ok) m.push(`Nachweis rechnung: ${x.ganz} stimmt nicht`);
        }
        break;
      case 'kreis': m.push(...messe(a, n, (p) => kreisWert(n, p), `Nachweis kreis (${n.was})`)); break;
      case 'figur': {
        const f = b?.art === 'vieleck' ? (n.figur ? b.figuren.find((x) => x.n === n.figur) : b.figuren[0]) : null;
        if (!f) { m.push('Nachweis figur ohne Bild'); break; }
        if (!['umfang', 'inhalt'].includes(n.was)) { m.push(`Nachweis figur: ${n.was} gibt es nicht`); break; }
        if (n.was === 'umfang' && !f.umriss && f.teile.filter((t) => t.stil !== 'geist').length > 1) { m.push('Nachweis figur: zusammengesetzte Figur ohne Umriss'); break; }
        m.push(...messe(a, n, (p) => (n.was === 'umfang' ? figurUmfang(f, p) : figurInhalt(f, p)) * (n.mal ?? 1), `Nachweis figur (${n.was})`));
        break;
      }
      case 'wert': m.push(...messe(a, n, (p) => rechne(n.term, p) ?? NaN, `Nachweis wert (${n.term})`)); break;
      case 'urteil': {
        const w = rechne(n.term, pi), beh = zahl(n.behauptet);
        if (w == null) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        const trifft = (x) => nah(x, w) || (a.taschenrechner && Math.abs(x - r1(w)) < 1e-9), stimmt = trifft(beh);
        for (const o of a.optionen ?? []) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: (?:mm|cm|dm|m|km|°)(?:²|³)?)?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          if ((trifft(zahl(x[1])) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'anteil': {
        const wort = (ANTEILE[n.alpha] ?? '?').replace(/ vom Kreis$/, '');
        for (const o of a.optionen ?? []) if ((o.text === wort) !== o.richtig) m.push(`Nachweis anteil: ${n.alpha}° ist „${wort}“`);
        break;
      }
      case 'paare': m.push(...paarMaengel(a)); break;
      case 'aussagen': if (a.format !== 'auswahl' || !a.mehrfach) m.push('Nachweis aussagen ohne Mehrfachauswahl'); break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  if (a.format === 'zuordnen' && !(a.nachweis ?? []).some((n) => n.art === 'paare')) m.push('Zuordnen ohne Nachweis paare');
  // Jede Lücke und jede Zahl ist durch einen Nachweis gedeckt.
  const gedeckt = new Set((a.nachweis ?? []).flatMap((n) => (n.art === 'rechnung' ? (n.zeilen ?? []).flatMap((z) => [...z.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1])) : n.luecke ? [n.luecke] : [])));
  for (const name of Object.keys(a.luecken ?? {})) if (!gedeckt.has(name)) m.push(`Lücke ${name} ist durch keinen Nachweis gedeckt`);
  if (a.format === 'zahl' && !(a.nachweis ?? []).some((n) => ['kreis', 'figur', 'wert'].includes(n.art) || (n.art === 'rechnung' && n.zeilen.some((z) => zahlenIn(z.split(/ [=≈] /).pop()).some((v) => nah(v, zahl(a.loesung))))))) m.push('Zahl: Die Lösung ist durch keinen Nachweis gedeckt');
  return m;
}

// ---------- Format ----------
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => zahl(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert) || zahl(f.wert) < 0) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl oder negativ`);
    for (const ziel of [l.loesung, ...(l.auch ?? [])]) if (Math.abs(zahl(f.wert) - zahl(ziel)) <= (l.toleranz ?? 0) + 1e-9) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung oder liegt in ihrer Toleranz`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  for (const x of l?.auch ?? []) if (!loesungOk(x)) m.push(`${was}: „auch“ ${x} ist keine Zahl`);
  return m;
}
function formatMaengel(a, fv) {
  const m = [], komma = (x) => String(x).replace('.', ',');
  if (a.format === 'zahl') {
    m.push(...fehlerMaengel(a, fv, 'Zahl'));
    if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    for (const x of a.auch ?? []) if (!pruefeAntwort(a, String(x)).richtig) m.push(`Format: Das Ergebnis mit 3,14 (${x}) wird nicht als richtig erkannt`);
    for (const f of a.typischeFehler ?? []) if (pruefeAntwort(a, String(f.wert)).richtig) m.push(`Format: Der typische Fehler ${f.wert} gilt als richtig`);
    if (a.toleranz) { const x = zahl(a.loesung), t = (d) => komma(r1(x + d)); if (!pruefeAntwort(a, t(0.1)).richtig || !pruefeAntwort(a, t(-0.1)).richtig || pruefeAntwort(a, t(0.3)).richtig && !(a.auch ?? []).some((w) => Math.abs(zahl(w) - r1(x + 0.3)) < 1e-9)) m.push('Zahl: Die Toleranz von 0,1 greift nicht richtig'); }
  }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    const tipp = (n, wert) => Object.fromEntries(namen.map((k) => [k, k === n ? String(wert) : String(a.luecken[k].loesung)]));
    if (namen.every((n) => a.luecken?.[n])) {
      if (!pruefeAntwort(a, tipp(null)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
      for (const n of namen) { const l = a.luecken[n];
        for (const x of l.auch ?? []) if (!pruefeAntwort(a, tipp(n, x)).richtig) m.push(`Lücke ${n}: Das Ergebnis mit 3,14 (${x}) wird nicht als richtig erkannt`);
        if (l.toleranz) { const x = zahl(l.loesung); if (!pruefeAntwort(a, tipp(n, komma(r1(x + 0.1)))).richtig || !pruefeAntwort(a, tipp(n, komma(r1(x - 0.1)))).richtig) m.push(`Lücke ${n}: Die Toleranz von 0,1 greift nicht richtig`); } }
    }
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  }
  if (a.format === 'auswahl') for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
const AB_G = /Kreisring|Mittelpunktswinkel|Kreisteil|\bLoch\b|Näherungswert|Umdrehung/, AB_M = /Bogenlänge|Teilfläche|einbeschrieben|umbeschrieben|irrational/, AB_E = /Vielfache[sn]? von π/;
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Kreissektor|Sektor|Tortenstück|f\(x\)/.test(sicht)) m.push('„Kreissektor“ und „Tortenstück“ gibt es nicht: Das Wort ist Kreisausschnitt');
  if (a.niveau === 'F' && AB_G.test(sicht)) m.push(`„${sicht.match(AB_G)[0]}“ steht erst ab G`);
  if (FG(a) && AB_M.test(sicht)) m.push(`„${sicht.match(AB_M)[0]}“ steht erst ab M`);
  if (a.niveau !== 'E' && AB_E.test(sicht)) m.push('Vielfache von π gibt es nur auf E');
  if (a.niveau !== 'E' && [a.text, ...(a.optionen ?? []).map((o) => o.text)].some((t) => /\dπ/.test(t))) m.push('Ergebnisse wie „12π“ gibt es nur auf E');
  if (a.niveau === 'F' && /Mittelpunkt/.test(sicht) && !/Winkel am Mittelpunkt|Mittelpunkt M/.test(sicht)) m.push('auf F heißt es „Winkel am Mittelpunkt“');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (a.heftaufgabe && (!/Kontrollwert/.test(a.text) || a.format !== 'luecken')) m.push('eine Heftaufgabe hat einen Kontrollwert als Lücke');
  if (a.taschenrechner && FG(a)) m.push('den Taschenrechner gibt es nur auf M und E');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz !== /Runde/.test(a.text)) m.push('die Toleranz von 0,1 und der Auftrag „Runde …“ gehören zusammen');
  if (toleranz && !a.taschenrechner) m.push('eine Toleranz gibt es nur mit Taschenrechner');
  if (FG(a) && /π-Taste/.test(a.text)) m.push('auf F und G gibt es keine π-Taste');
  if (FG(a) && !a.lernziel.startsWith('9.6.X1')) {
    const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
    if (lsg.some((t) => /,\d{3,}$/.test(t))) m.push('auf F und G haben die Lösungen höchstens zwei Stellen nach dem Komma');
    if ((a.nachweis ?? []).some((n) => ['kreis', 'figur'].includes(n.art)) && ['zahl', 'luecken', 'tabelle'].includes(a.format) && !/3,14/.test(a.text) && (a.nachweis ?? []).some((n) => n.art === 'kreis' && ['umfang', 'inhalt', 'ring'].includes(n.was) && !/Umfang \d|Flächeninhalt \d/.test(a.text)) && !/cm² groß|m² groß|ist \d+(,\d+)? c?m lang/.test(a.text)) m.push('auf F und G steht „Rechne mit π ≈ 3,14.“ oder 3,14 in der Rechnung');
  }
  if (a.niveau === 'F' && !a.bild) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild) m.push(...bildMaengel(a.bild).map((x) => `Bild: ${x}`));
  return m;
}

// Version 0.124 (ADR 0105): Der Prüfer rechnet mit dem Text ohne Überstrich; die Regel für den Strich prüft tools/ueberstrich.mjs.
export function pruefeKreis9Aufgabe(gesetzt, fehlvorstellungen) {
  const a = ohneUeberstrich(gesetzt), m = [...ueberstrichMaengel(gesetzt)];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a), pi = FG(a) ? 3.14 : null;
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält/.test(z))) for (const g of kreis9Gleichungen(zeile, pi)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of kreis9Gleichungen(o.text, pi)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
