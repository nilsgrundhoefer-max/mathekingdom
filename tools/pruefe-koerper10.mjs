// Prüfungen für Klasse 10, Kapitel 3 „Körper“ (ADR 0088).
// Der Prüfer benutzt nichts aus den Erzeugern. Er rechnet jeden Körper selbst und misst die Bilder nach:
// - Rechner wie in Kapitel 1 (tools/trig10.mjs), dazu „∛“. Gerechnet wird ab F mit Taschenrechner und π-Taste; gerundet wird auf eine
//   Stelle (Toleranz 0,1), und das Ergebnis mit π ≈ 3,14 gilt auch (`auch`), wenn es weiter weg liegt.
// - Nachweis „kegel“: Mantellinie, Körperhöhe und Radius über den Satz des Pythagoras, Grundfläche, Mantel, Oberflächeninhalt, Volumen,
//   Mittelpunktswinkel des Mantels, Öffnungswinkel, Neigungswinkel und die Umkehrungen.
// - Nachweis „kugel“: Volumen und Oberflächeninhalt (auch der Halbkugel) und die Umkehrungen.
// - Nachweise „zylinder“ und „pyramide“ wie in Klasse 9 Kapitel 7, „prisma“ aus den Ecken der Grundfläche.
// - Nachweis „koerper“: Volumen und Oberflächeninhalt des Baus im Bild aus den Teilen (Zylinder, Quader, Pyramide, Kegel, Halbkugel, Kugel):
//   Teilvolumen addiert, Hohlräume abgezogen; berühren sich zwei ebene Flächen, zählt die Klebefläche bei beiden nicht.
// - Bilder sind maßstäblich: Jedes Maß mit Einheit passt zur Länge seiner Strecke im Raum oder auf dem Karopapier. Im Netz eines Kegels
//   ist der Bogen des Kreisausschnitts so lang wie der Umfang des Grundkreises.
// - Regeln der Fragerunde (2026-12-04): Jede Aufgabe sagt, ob der Taschenrechner erlaubt ist. Gerundet wird nur mit ihm. F mit Bild und ohne
//   Anforderungsbereich III; auf F steht die Formel im Auftrag. Nie „Mantelfläche“. Achsenschnitt ab G; Kreisausschnitt, Mittelpunktswinkel,
//   Öffnungswinkel, Dichte ab M. Heftaufgaben nur bei Z2, Y2, K1, V2, O2, T2 und P1 auf M und E, jede mit Kontrollwert.
// tools/pruefe-pool.mjs ruft pruefeKoerper10Aufgabe für jede Aufgabe mit einem Lernziel 10.3.… auf.

import { rechne, runde, trigGleichungen } from './trig10.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { zylinderWert, pyramideWert, bildMaengel as bildMaengel9 } from './pruefe-zylinder9.mjs';

export const istKoerper10Lernziel = (id) => id.startsWith('10.3.');
export const koerper10Gleichungen = (text) => trigGleichungen(text, [Math.PI, 3.14]).map((g) => ({ ...g, groesse: true }));

// ---------- Hilfen ----------
const zahl = (t) => (typeof t === 'number' ? t : /^−?\d+(,\d+)?$/.test(String(t).trim()) ? Number(String(t).trim().replace('−', '-').replace(',', '.')) : NaN);
const nah = (x, y, rel = 1e-6) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= rel * Math.max(1, Math.abs(y)) + 1e-9;
const r1 = (x) => runde(x, 1);
const kt = (x) => String(Math.round(x * 1e4) / 1e4).replace('.', ',');
const lsgT = (l) => String(l?.loesung ?? '');
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const ohneEinheit = (t) => String(t).replace(/\.$/, '').replace(/\s*(?:mm|cm|dm|km|m|kg|g|l|€|%|°)(?:²|³)?$/, '').trim();
const FG = (a) => ['F', 'G'].includes(a.niveau);
const zahlenIn = (t) => [...String(t).matchAll(/\d+(?:,\d+)?/g)].map((x) => Number(x[0].replace(',', '.')));
const GRAD = 180 / Math.PI;

// ---------- Kegel, Kugel, Prisma ----------
export function kegelWert(n, pi) {
  let r = n.r ?? (n.d != null ? n.d / 2 : null), h = n.h ?? null, s = n.s ?? null;
  const mal = n.mal ?? 1;
  if (r == null && n.M != null && s != null) r = n.M / (pi * s);
  if (r == null && n.V != null && h != null) r = Math.sqrt((3 * n.V) / (pi * h));
  if (r == null && n.u != null) r = n.u / (2 * pi);
  if (r == null && n.M != null && n.O != null) r = Math.sqrt((n.O - n.M) / pi);
  if (r == null && n.alpha != null && s != null) r = (n.alpha / 360) * s;
  if (r == null && h != null && s != null) r = Math.sqrt(s * s - h * h);
  if (s == null && n.M != null && r != null) s = n.M / (pi * r);
  if (s == null && n.alpha != null && r != null) s = (360 * r) / n.alpha;
  if (h == null && n.V != null && r != null) h = (3 * n.V) / (pi * r * r);
  if (h == null && r != null && s != null) h = Math.sqrt(s * s - r * r);
  if (s == null && r != null && h != null) s = Math.hypot(r, h);
  const w = {
    r: () => r, d: () => 2 * r, h: () => h, s: () => s, G: () => pi * r * r, u: () => 2 * pi * r, M: () => pi * r * s, O: () => pi * r * r + pi * r * s, V: () => (pi * r * r * h) / 3,
    alpha: () => (360 * r) / s, oeffnung: () => 2 * Math.atan(r / h) * GRAD, neigung: () => Math.atan(h / r) * GRAD, zylinder: () => pi * r * r * h,
  }[n.was];
  const v = w ? w() : NaN;
  return Number.isFinite(v) ? v * mal : NaN;
}
export function kugelWert(n, pi) {
  let r = n.r ?? (n.d != null ? n.d / 2 : null);
  const mal = n.mal ?? 1, halb = n.halb ? 0.5 : 1;
  if (r == null && n.V != null) r = Math.cbrt((3 * n.V) / (4 * pi * halb));
  if (r == null && n.O != null) r = Math.sqrt(n.O / (4 * pi * halb));
  if (r == null && n.u != null) r = n.u / (2 * pi);
  const ri = n.innen ?? 0;
  const w = {
    r: () => r, d: () => 2 * r, V: () => (4 / 3) * pi * (r ** 3 - ri ** 3) * halb, u: () => 2 * pi * r,
    // Halbkugel: Wölbung, mit `kreis` kommt die ebene Kreisfläche dazu.
    O: () => 4 * pi * r * r * halb + (n.halb && n.kreis ? pi * r * r : 0),
  }[n.was];
  const v = w ? w() : NaN;
  return Number.isFinite(v) ? v * mal : NaN;
}
const schuh = (e) => Math.abs(e.reduce((s, p, i) => { const q = e[(i + 1) % e.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const umfang = (e) => e.reduce((s, p, i) => { const q = e[(i + 1) % e.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
export function prismaWert(n) {
  const G = n.G ?? schuh(n.grund ?? []), u = n.u ?? (n.grund ? umfang(n.grund) : NaN), mal = n.mal ?? 1;
  const h = n.h ?? (n.V != null ? n.V / G : n.M != null ? n.M / u : NaN);
  const w = { G: () => G, u: () => u, M: () => u * h, O: () => 2 * G + u * h, V: () => G * h, h: () => h }[n.was];
  return w ? w() * mal : NaN;
}

// ---------- Körper aus Teilen ----------
const mitte = (e) => [e.reduce((s, p) => s + p[0], 0) / e.length, e.reduce((s, p) => s + p[1], 0) / e.length];
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
function pyrMantel(grund, spitze, h) {
  const S = [...spitze, h];
  return grund.reduce((s, p, i) => { const q = grund[(i + 1) % grund.length], u = [p[0] - S[0], p[1] - S[1], -S[2]], v = [q[0] - S[0], q[1] - S[1], -S[2]]; return s + Math.hypot(...kreuz(u, v)) / 2; }, 0);
}
const hohl = (t) => Boolean(t.loch || t.innen === true);
function teilV(t, pi) {
  const vz = hohl(t) ? -1 : 1;
  switch (t.form) {
    case 'zylinder': return vz * pi * (t.r * t.r - (typeof t.innen === 'number' ? t.innen ** 2 : 0)) * t.h;
    case 'quader': return t.a * t.b * t.c;
    case 'pyramide': return (vz * schuh(t.grund) * t.h) / 3;
    case 'kegel': return (vz * pi * t.r * t.r * t.h) / 3;
    case 'halbkugel': return (vz * 2 * pi * t.r ** 3) / 3;
    case 'kugel': return (vz * 4 * pi * t.r ** 3) / 3;
    default: return NaN;
  }
}
// Ebene Flächen eines festen Teils: [z, Richtung (+1 nach oben, −1 nach unten), Inhalt]; dazu die gekrümmte oder schräge Fläche.
function teilFlaechen(t, pi) {
  switch (t.form) {
    case 'zylinder': { const ri = typeof t.innen === 'number' ? t.innen : 0, G = pi * (t.r * t.r - ri * ri); return { eben: [[t.z, -1, G], [t.z + t.h, 1, G]], rund: 2 * pi * t.r * t.h + 2 * pi * ri * t.h }; }
    case 'quader': return { eben: [[t.z, -1, t.a * t.b], [t.z + t.c, 1, t.a * t.b]], rund: 2 * (t.a + t.b) * t.c };
    case 'pyramide': return { eben: [[t.z, -1, schuh(t.grund)]], rund: pyrMantel(t.grund, t.spitze ?? mitte(t.grund), t.h) };
    case 'kegel': { const sp = t.spitze ?? t.m, s = Math.hypot(t.r, t.h); if (Math.hypot(sp[0] - t.m[0], sp[1] - t.m[1]) > 1e-9) return { eben: [], rund: NaN };
      return { eben: [t.kopf ? [t.z + t.h, 1, pi * t.r * t.r] : [t.z, -1, pi * t.r * t.r]], rund: pi * t.r * s }; }
    case 'halbkugel': return { eben: [[t.z, t.kopf ? 1 : -1, pi * t.r * t.r]], rund: 2 * pi * t.r * t.r };
    case 'kugel': return { eben: [], rund: 4 * pi * t.r * t.r };
    default: return { eben: [], rund: NaN };
  }
}
export function koerperWert(b, was, pi, { ohneBoden = false } = {}) {
  const teile = b?.teile ?? [];
  if (!teile.length) return NaN;
  if (teile.some((t) => t.versatz)) return NaN;
  if (was === 'V') return teile.reduce((s, t) => s + teilV(t, pi), 0);
  if (was !== 'O') return NaN;
  const fest = teile.filter((t) => !hohl(t)).map((t) => teilFlaechen(t, pi));
  let O = fest.reduce((s, f) => s + f.rund + f.eben.reduce((x, e) => x + e[2], 0), 0);
  const eben = fest.flatMap((f) => f.eben), kleben = [];
  for (const u of eben.filter((e) => e[1] === 1)) for (const d of eben.filter((e) => e[1] === -1)) if (Math.abs(u[0] - d[0]) < 1e-9) { O -= 2 * Math.min(u[2], d[2]); kleben.push(u[0]); }
  for (const t of teile.filter(hohl)) {
    if (t.form === 'zylinder') { O += 2 * pi * t.r * t.h; for (const z of [t.z, t.z + t.h]) O += (kleben.some((e) => Math.abs(e - z) < 1e-9) ? 1 : -1) * pi * t.r * t.r; }
    else if (t.form === 'kegel') O += pi * t.r * Math.hypot(t.r, t.h) - pi * t.r * t.r;
    else if (t.form === 'halbkugel') O += 2 * pi * t.r * t.r - pi * t.r * t.r;
    else if (t.form === 'pyramide') O += -schuh(t.grund) + pyrMantel(t.grund, t.spitze ?? mitte(t.grund), t.h);
    else return NaN;
  }
  if (ohneBoden) { const z0 = Math.min(...eben.map((e) => e[0])); O -= eben.filter((e) => e[1] === -1 && Math.abs(e[0] - z0) < 1e-9).reduce((s, e) => s + e[2], 0); }
  return O;
}

// ---------- Bilder ----------
const LAENGE = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
const MASS = /^(?:[A-Za-z_]+ = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/;
const abst3 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1], (q[2] ?? 0) - (p[2] ?? 0));
function massMaengel(text, ist, einheit, faktor = 1) {
  if (text == null || /\?$/.test(String(text)) || /^[a-zA-Z_αβγ]+$/.test(String(text))) return [];
  const t = String(text).match(MASS);
  if (!t) return [`Maß „${text}“ ist keine Länge`];
  const soll = (Number(t[1].replace(',', '.')) * LAENGE[t[2]]) / LAENGE[einheit];
  return nah(ist * faktor, soll, 0.012) ? [] : [`Maß ${text}: Die Strecke ist ${(ist * faktor).toFixed(3)} ${einheit} lang`];
}
const BILDARTEN = ['koerper', 'netz', 'figur', 'vieleck'];
export function bildMaengel(b, { aufgabe = true } = {}) {
  const m = [];
  if (!b) return m;
  if (!BILDARTEN.includes(b.art)) return [`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`];
  if (b.art === 'figur' || b.art === 'vieleck') return m;
  if (!LAENGE[b.einheit]) return ['Bild ohne Einheit'];
  if (b.art === 'netz') {
    const f = b.massstab ?? 1;
    for (const x of b.masse ?? []) m.push(...massMaengel(x.t, abst3(x.von, x.bis), b.einheit, f));
    if (aufgabe && b.sektoren?.length === 1 && b.kreise?.length === 1) {
      const k = b.sektoren[0], bogen = (2 * Math.PI * k.r * Math.abs(k.bis - k.von)) / 360;
      if (!nah(bogen, 2 * Math.PI * b.kreise[0].r, 0.01)) m.push('Netz: Der Bogen des Kreisausschnitts ist nicht so lang wie der Umfang des Kreises');
    }
    if (b.flaechen?.length) m.push(...bildMaengel9({ ...b, masse: [] }, { aufgabe }));
    return m;
  }
  if (b.form === 'bau') {
    if (!b.teile?.length) return ['Bau ohne Teile'];
    for (const t of b.teile) {
      if (['kegel', 'halbkugel', 'kugel'].includes(t.form)) { if (!(t.r > 0) || (t.form === 'kegel' && !(t.h > 0))) m.push(`${t.form}: Radius und Höhe positiv`); }
      else if (!['zylinder', 'quader', 'pyramide'].includes(t.form)) m.push(`Teil der Form ${t.form} gibt es nicht`);
    }
    m.push(...bildMaengel9({ ...b, masse: [], teile: b.teile.filter((t) => ['zylinder', 'quader', 'pyramide'].includes(t.form)).concat(b.teile.some((t) => ['zylinder', 'quader', 'pyramide'].includes(t.form)) ? [] : [{ form: 'quader', a: 1, b: 1, c: 1 }]) }, { aufgabe }));
    for (const x of b.masse ?? []) m.push(...massMaengel(x.t, abst3(x.von, x.bis), b.einheit));
    return m;
  }
  if (b.form === 'pyramide' && b.grund) return bildMaengel9(b, { aufgabe });
  if (b.form === 'prisma' && b.grund) {
    const N = 'ABCDEFGHIJKLMNOP', n = b.grund.length, P = new Map();
    b.grund.forEach((p, i) => { P.set(N[i], [p[0], p[1], 0]); P.set(N[n + i], [p[0], p[1], b.h]); });
    for (const [name, liste] of Object.entries(b.hilfspunkte ?? {})) { const q = liste.map((x) => P.get(x)); if (q.every(Boolean)) P.set(name, [0, 1, 2].map((k) => q.reduce((s, x) => s + x[k], 0) / q.length)); }
    for (const x of [...(b.masse ?? []), ...(b.strecken ?? [])]) {
      const p = P.get(x.von), q = P.get(x.bis);
      if (!p || !q) { m.push(`Strecke ${x.von}${x.bis}: Punkt fehlt`); continue; }
      m.push(...massMaengel(x.t, abst3(p, q), b.einheit));
    }
    for (const x of b.hoehen ?? []) m.push(...massMaengel(x.t, abst3(x.von, x.bis), b.einheit));
    return m;
  }
  if (b.form === 'quader') {
    const P = { A: [0, 0, 0], B: [b.a, 0, 0], C: [b.a, b.b, 0], D: [0, b.b, 0], E: [0, 0, b.c], F: [b.a, 0, b.c], G: [b.a, b.b, b.c], H: [0, b.b, b.c] };
    for (const x of [...(b.masse ?? []), ...(b.strecken ?? [])]) if (P[x.von] && P[x.bis]) m.push(...massMaengel(x.t, abst3(P[x.von], P[x.bis]), b.einheit));
    return m;
  }
  return [`Körper der Form ${b.form} gibt es in diesem Kapitel nicht`];
}

// ---------- Nachweise ----------
// Passt die Lösung (Zahl, Lücke) zum Sollwert soll(pi)?
function wertMaengel(a, teil, soll, was) {
  const m = [], x = zahl(teil.loesung);
  if (teil.toleranz) {
    const s = r1(soll(Math.PI)), alt = r1(soll(3.14)), auch = (teil.auch ?? []).map(zahl);
    if (Math.abs(x - s) > 1e-9) m.push(`${was}: Gerundet ergibt sich ${kt(s)}, nicht ${teil.loesung}`);
    if (Math.abs(alt - s) > 0.1 + 1e-9) { if (auch.length !== 1 || Math.abs(auch[0] - alt) > 1e-9) m.push(`${was}: Das Ergebnis mit 3,14 (${kt(alt)}) muss auch gelten`); }
    else if (auch.length) m.push(`${was}: „auch“ ist unnötig, das Ergebnis mit 3,14 liegt in der Toleranz`);
    return m;
  }
  if (!nah(x, soll(Math.PI))) m.push(`${was}: Es ergibt sich ${kt(soll(Math.PI))}, nicht ${teil.loesung}`);
  return m;
}
function auswahlMaengel(a, soll, was) {
  const m = [], s = soll(Math.PI), alt = soll(3.14), trifft = (v) => nah(v, s, 1e-6) || Math.abs(v - r1(s)) < 1e-9 || Math.abs(v - r1(alt)) < 1e-9;
  for (const o of a.optionen) {
    const v = rechne(ohneEinheit(o.text));
    if (o.richtig) { if (Number.isFinite(v) ? !trifft(v) : !zahlenIn(o.text).some(trifft)) m.push(`${was}: Die richtige Antwort „${o.text}“ nennt nicht den Wert ${kt(s)}`); }
    else if (Number.isFinite(v) && trifft(v)) m.push(`${was}: Die falsche Antwort „${o.text}“ hat den richtigen Wert`);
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
const WERTARTEN = ['kegel', 'kugel', 'zylinder', 'pyramide', 'prisma', 'koerper', 'wert'];
function nachweisMaengel(a) {
  const m = [];
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const g = trigGleichungen(eingesetzt(z, a), [Math.PI, 3.14]);
          if (!g.length) m.push(`Nachweis rechnung: „${z}“ lässt sich nicht rechnen`);
          for (const x of g) if (!x.ok) m.push(`Nachweis rechnung: ${x.ganz} stimmt nicht`);
        }
        break;
      case 'kegel': m.push(...messe(a, n, (p) => kegelWert(n, p), `Nachweis kegel (${n.was})`)); break;
      case 'kugel': m.push(...messe(a, n, (p) => kugelWert(n, p), `Nachweis kugel (${n.was})`)); break;
      case 'zylinder': m.push(...messe(a, n, (p) => zylinderWert(n, p), `Nachweis zylinder (${n.was})`)); break;
      case 'pyramide': m.push(...messe(a, n, () => pyramideWert(n), `Nachweis pyramide (${n.was})`)); break;
      case 'prisma': m.push(...messe(a, n, () => prismaWert(n), `Nachweis prisma (${n.was})`)); break;
      case 'koerper': {
        if (a.bild?.form !== 'bau') { m.push('Nachweis koerper ohne Bau im Bild'); break; }
        m.push(...messe(a, n, (p) => koerperWert(a.bild, n.was, p, n) * (n.mal ?? 1), `Nachweis koerper (${n.was})`));
        break;
      }
      case 'wert': m.push(...messe(a, n, (p) => rechne(n.term, p), `Nachweis wert (${n.term})`)); break;
      case 'urteil': {
        const w = rechne(n.term), w3 = rechne(n.term, 3.14), beh = zahl(n.behauptet), st = n.stellen ?? 1;
        if (!Number.isFinite(w)) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        const trifft = (x) => nah(x, w) || Math.abs(x - runde(w, st)) < 1e-9 || Math.abs(x - runde(w3, st)) < 1e-9, stimmt = trifft(beh);
        for (const o of a.optionen ?? []) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: ?(?:mm|cm|dm|m|km|kg|g|l|€|%|°)(?:²|³)?)?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          if ((trifft(zahl(x[1])) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'paare': if (a.format !== 'zuordnen') m.push('Nachweis paare ohne Zuordnen'); else for (const p of a.paare ?? []) { const g = trigGleichungen(`${p.links} = ${p.rechts}`.replace(/^[A-Za-z_]+ = /, ''), [Math.PI, 3.14]); for (const x of g) if (!x.ok && n.rechnen) m.push(`Paar ${p.links}: ${p.rechts} stimmt nicht`); } break;
      case 'aussagen': if (a.format !== 'auswahl' || Boolean(a.mehrfach) !== (a.optionen.filter((o) => o.richtig).length > 1)) m.push('Nachweis aussagen: Mehrfachauswahl genau dann, wenn mehrere Aussagen stimmen'); break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  if (a.format === 'zuordnen' && !(a.nachweis ?? []).some((n) => ['paare', 'frei'].includes(n.art))) m.push('Zuordnen ohne Nachweis paare oder frei');
  // Jede Lücke und jede Zahl ist durch einen Nachweis gedeckt.
  const gedeckt = new Set((a.nachweis ?? []).flatMap((n) => (n.art === 'rechnung' ? (n.zeilen ?? []).flatMap((z) => [...z.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1])) : n.luecke ? [n.luecke] : [])));
  for (const name of Object.keys(a.luecken ?? {})) if (!gedeckt.has(name)) m.push(`Lücke ${name} ist durch keinen Nachweis gedeckt`);
  if (a.format === 'zahl' && !(a.nachweis ?? []).some((n) => (WERTARTEN.includes(n.art) && !n.luecke) || (n.art === 'rechnung' && n.zeilen.some((z) => zahlenIn(z.split(/ [=≈] /).pop()).some((v) => nah(v, zahl(a.loesung))))))) m.push('Zahl: Die Lösung ist durch keinen Nachweis gedeckt');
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
    if (a.toleranz) { const x = zahl(a.loesung), t = (d) => komma(r1(x + d)); if (!pruefeAntwort(a, t(0.1)).richtig || !pruefeAntwort(a, t(-0.1)).richtig) m.push('Zahl: Die Toleranz von 0,1 greift nicht richtig'); }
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
const HEFT = ['Z2', 'Y2', 'K1', 'V2', 'O2', 'T2', 'P1'];
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Mantelfläche/.test(sicht)) m.push('das Wort ist „Mantel“, nicht „Mantelfläche“');
  if (a.niveau === 'F' && /Achsenschnitt/.test(sicht)) m.push('„Achsenschnitt“ steht erst ab G');
  if (FG(a) && /Kreisausschnitt|Mittelpunktswinkel|Öffnungswinkel|Dichte/.test(sicht)) m.push('Kreisausschnitt, Mittelpunktswinkel, Öffnungswinkel und Dichte stehen erst ab M');
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe sagt, ob der Taschenrechner erlaubt ist');
  const kurz = a.lernziel.split('-')[1];
  if (a.heftaufgabe && !(HEFT.includes(kurz) && ['M', 'E'].includes(a.niveau))) m.push(`Heftaufgaben gibt es bei ${kurz} nicht auf ${a.niveau}`);
  if (a.heftaufgabe && (!/Kontrollwert/.test(a.text) || a.format !== 'luecken' || !/^Im Heft:/.test(a.text))) m.push('eine Heftaufgabe beginnt mit „Im Heft:“ und hat einen Kontrollwert als Lücke');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz !== /Runde/.test(a.text)) m.push('die Toleranz von 0,1 und der Auftrag „Runde …“ gehören zusammen');
  if (!a.taschenrechner && ['zahl', 'luecken', 'tabelle'].includes(a.format) && (a.nachweis ?? []).some((n) => ['kegel', 'kugel', 'zylinder'].includes(n.art) && !['r', 'd', 'h', 's'].includes(n.was))) m.push('mit π wird nur mit Taschenrechner gerechnet');
  if (a.niveau === 'F') {
    if (!a.bild && !(a.optionen ?? []).some((o) => o.bild)) m.push('auf F braucht jede Aufgabe ein Bild');
    if (a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
    if (['zahl', 'luecken'].includes(a.format) && (a.nachweis ?? []).some((n) => ['kegel', 'kugel'].includes(n.art) && ['M', 'O', 'V'].includes(n.was)) && !/π/.test(a.text)) m.push('auf F steht die Formel für Kegel und Kugel im Auftrag');
  }
  if (a.bild) m.push(...bildMaengel(a.bild).map((x) => `Bild: ${x}`));
  for (const o of a.optionen ?? []) if (o.bild) m.push(...bildMaengel(o.bild, { aufgabe: false }).map((x) => `Bild ${o.text}: ${x}`));
  return m;
}

// Der gezeichnete Körper passt zu den Zahlen des Nachweises: Ein einzelner Kegel hat Radius und Körperhöhe eines Kegel-Nachweises, eine
// einzelne Kugel oder Halbkugel den Radius eines Kugel-Nachweises, ein einzelner Zylinder Radius und Höhe eines Zylinder-Nachweises.
function koerperPasst(a) {
  const b = a.bild, m = [];
  if (b?.art !== 'koerper' || b.form !== 'bau' || b.teile.length !== 1) return m;
  const t = b.teile[0], N = (art) => (a.nachweis ?? []).filter((n) => n.art === art);
  if (t.form === 'kegel') {
    const keg = N('kegel').filter((n) => !n.anders);
    if (keg.length && !keg.some((n) => nah(kegelWert({ ...n, was: 'r', mal: 1 }, Math.PI), t.r, 0.012) && nah(kegelWert({ ...n, was: 'h', mal: 1 }, Math.PI), t.h, 0.012))) m.push(`Bild: Der Kegel (r = ${t.r}, h = ${t.h}) passt zu keinem Nachweis`);
  }
  if (t.form === 'kugel' || t.form === 'halbkugel') {
    const kug = N('kugel').filter((n) => !n.anders);
    if (kug.length && !kug.some((n) => nah(kugelWert({ ...n, was: 'r', mal: 1 }, Math.PI), t.r, 0.012))) m.push(`Bild: Die Kugel (r = ${t.r}) passt zu keinem Nachweis`);
    if (kug.some((n) => Boolean(n.halb) !== (t.form === 'halbkugel'))) m.push('Bild: Kugel und Halbkugel sind verwechselt');
  }
  if (t.form === 'zylinder' && !t.versatz) {
    const zyl = N('zylinder').filter((n) => (n.r ?? n.d) != null && n.h != null && !n.innen && !n.anders);
    if (zyl.length && !zyl.some((n) => nah(n.r ?? n.d / 2, t.r, 1e-6) && nah(n.h, t.h, 1e-6))) m.push(`Bild: Der Zylinder (r = ${t.r}, h = ${t.h}) passt zu keinem Nachweis`);
  }
  return m;
}

export function pruefeKoerper10Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a), ...koerperPasst(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält/.test(z))) for (const g of koerper10Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of koerper10Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
