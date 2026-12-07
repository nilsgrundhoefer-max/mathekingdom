// Prüfungen für Klasse 9, Kapitel 7 „Zylinder. Pyramide“ (ADR 0084).
// Der Prüfer benutzt nichts aus den Erzeugern. Er rechnet jeden Zylinder, jede Pyramide und jeden zusammengesetzten Körper selbst und misst die Bilder nach:
// - Rechner und Gleichungen wie in Kapitel 6 (tools/pruefe-kreis9.mjs): F und G rechnen mit π = 3,14 genau, M und E mit der π-Taste,
//   gerundet auf eine Stelle (Toleranz 0,1), und das Ergebnis mit 3,14 gilt auch.
// - Nachweis „zylinder“: Umfang, Mantel, Grundfläche, Oberflächeninhalt, Volumen (auch mit Bohrung `innen`) und die Umkehrungen.
// - Nachweis „pyramide“: Grundfläche (Quadrat, Rechteck, gleichseitiges Dreieck mit Dreieckshöhe, regelmäßiges Sechseck), Seitenhöhe und
//   Körperhöhe über den Satz des Pythagoras, Seitenkante, Mantel, Oberflächeninhalt, Volumen und die Umkehrungen.
// - Nachweis „koerper“: Volumen und Oberflächeninhalt des Baus im Bild, aus den Teilen gerechnet: Teilvolumen addiert, Bohrungen und
//   ausgefräste Pyramiden abgezogen; Klebeflächen (ein Teil steht auf dem anderen) zählen bei beiden Teilen nicht, eine Bohrung nimmt an jedem
//   freien Ende einen Kreis weg und bringt ihren Mantel, eine ausgefräste Pyramide nimmt ihre Grundfläche weg und bringt ihren Mantel.
// - Bilder sind maßstäblich: Jedes Maß mit Einheit passt zur Länge seiner Strecke im Raum (Bau, Pyramide) oder auf dem Karopapier (Netz,
//   mit dem Maßstab). Das Mantelrechteck eines Zylindernetzes ist so lang wie der Umfang seines Kreises.
// - Regeln der Fragerunde (2026-12-03): F mit Bild und ohne Anforderungsbereich III, Taschenrechner und Runden nur auf M und E, auf F und G
//   „π ≈ 3,14“ im Text, nie „Mantelfläche“, kein Kegel und keine Kugel, „Seitenkante“ erst ab M, Heftaufgaben nur bei S1, S2, O1 und P1 auf
//   G und M und bei K1 und K2 auf M und E.
// tools/pruefe-pool.mjs ruft pruefeZylinder9Aufgabe für jede Aufgabe mit einem Lernziel 9.7.… auf.

import { pruefeAntwort } from '../src/schueler/logik.js';
import { rechne, kreis9Gleichungen } from './pruefe-kreis9.mjs';
import { ohneUeberstrich, ueberstrichMaengel } from './ueberstrich.mjs';

export const istZylinder9Lernziel = (id) => id.startsWith('9.7.');
export const zylinder9Gleichungen = (text, pi = null) => kreis9Gleichungen(text, pi);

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

// ---------- Zylinder und Pyramide rechnen ----------
export function zylinderWert(n, pi) {
  const r = n.r ?? (n.d != null ? n.d / 2 : null), h = n.h, ri = n.innen ?? 0, mal = n.mal ?? 1;
  const w = {
    u: () => 2 * pi * r, M: () => 2 * pi * r * h, G: () => pi * r * r,
    O: () => (ri ? 2 * pi * r * h + 2 * pi * ri * h + 2 * pi * (r * r - ri * ri) : 2 * pi * r * r + 2 * pi * r * h),
    V: () => pi * (r * r - ri * ri) * h,
    'h-aus-M': () => n.M / (2 * pi * r), 'h-aus-O': () => (n.O - 2 * pi * r * r) / (2 * pi * r), 'h-aus-V': () => n.V / (pi * r * r),
    'r-aus-u': () => n.u / (2 * pi), 'd-aus-u': () => n.u / pi, 'G-aus-u': () => pi * (n.u / (2 * pi)) ** 2, 'r-aus-V': () => Math.sqrt(n.V / (pi * n.h)),
  }[n.was];
  return w ? w() * mal : NaN;
}
const W3 = Math.sqrt(3);
// Abstand der Mitte der Grundfläche von der Grundkante (für die Seitenhöhe).
function pyrInnen(n) {
  switch (n.grund) {
    case 'quadrat': return n.a / 2;
    case 'dreieck': return n.hg / 3;
    case 'sechseck': return (n.a * W3) / 2;
    default: return NaN;
  }
}
export function pyramideWert(n) {
  const mal = n.mal ?? 1, rechteck = n.grund === 'rechteck';
  const G = n.G ?? { quadrat: () => n.a * n.a, rechteck: () => n.a * n.b, dreieck: () => (n.a * n.hg) / 2, sechseck: () => (3 * W3 * n.a * n.a) / 2 }[n.grund]?.() ?? NaN;
  let hK = n.hK;
  if (hK == null && n.hs != null) hK = Math.sqrt(n.hs * n.hs - pyrInnen(n) ** 2);
  if (hK == null && rechteck && n.hsA != null) hK = Math.sqrt(n.hsA * n.hsA - (n.b / 2) ** 2);
  const hsA = rechteck ? (n.hsA ?? Math.hypot(hK, n.b / 2)) : null, hsB = rechteck ? (n.hsB ?? Math.hypot(hK, n.a / 2)) : null;
  const hs = rechteck ? (n.seite === 'b' ? hsB : hsA) : (n.hs ?? Math.hypot(hK, pyrInnen(n)));
  const M = rechteck ? n.a * hsA + n.b * hsB : { quadrat: () => 2 * n.a * hs, dreieck: () => (3 * n.a * hs) / 2, sechseck: () => 3 * n.a * hs }[n.grund]?.() ?? NaN;
  const w = {
    G: () => G, M: () => M, O: () => G + M, V: () => (G * hK) / 3, hs: () => hs, hK: () => hK,
    s: () => (n.grund === 'quadrat' ? Math.sqrt(hK * hK + (n.a * n.a) / 2) : NaN),
    'hs-aus-M': () => n.M / (2 * n.a), 'hs-aus-O': () => (n.O - n.a * n.a) / (2 * n.a), 'a-aus-M': () => n.M / (2 * n.hs),
    'a-aus-V': () => Math.sqrt((3 * n.V) / n.hK), 'hK-aus-V': () => (3 * n.V) / G, 'G-aus-V': () => (3 * n.V) / n.hK,
  }[n.was];
  return w ? w() * mal : NaN;
}

// ---------- Körper aus Teilen ----------
const schuh = (e) => Math.abs(e.reduce((s, p, i) => { const q = e[(i + 1) % e.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const mitte = (e) => [e.reduce((s, p) => s + p[0], 0) / e.length, e.reduce((s, p) => s + p[1], 0) / e.length];
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
function pyrMantel(grund, spitze, h) {
  const S = [...spitze, h];
  return grund.reduce((s, p, i) => { const q = grund[(i + 1) % grund.length], u = [p[0] - S[0], p[1] - S[1], -S[2]], v = [q[0] - S[0], q[1] - S[1], -S[2]]; return s + Math.hypot(...kreuz(u, v)) / 2; }, 0);
}
const fuss = (t, pi) => (t.form === 'zylinder' ? pi * (t.r * t.r - (t.innen ?? 0) ** 2) : t.form === 'quader' ? t.a * t.b : schuh(t.grund));
const oben = (t) => (t.form === 'zylinder' ? t.z + t.h : t.form === 'quader' ? t.z + t.c : null);
const istHohl = (t) => t.loch || (t.form === 'pyramide' && t.innen);
function teilV(t, pi) {
  if (t.form === 'zylinder') return t.loch ? -pi * t.r * t.r * t.h : pi * (t.r * t.r - (t.innen ?? 0) ** 2) * t.h;
  if (t.form === 'quader') return t.a * t.b * t.c;
  return ((t.innen ? -1 : 1) * schuh(t.grund) * t.h) / 3;
}
function teilO(t, pi) {
  if (t.form === 'zylinder') { const ri = t.innen ?? 0; return 2 * pi * t.r * t.h + 2 * pi * ri * t.h + 2 * pi * (t.r * t.r - ri * ri); }
  if (t.form === 'quader') return 2 * (t.a * t.b + t.a * t.c + t.b * t.c);
  return schuh(t.grund) + pyrMantel(t.grund, t.spitze ?? mitte(t.grund), t.h);
}
export function koerperWert(b, was, pi, { ohneBoden = false } = {}) {
  const teile = b?.teile ?? [];
  if (!teile.length) return NaN;
  if (was === 'V') return teile.reduce((s, t) => s + teilV(t, pi), 0);
  if (was !== 'O') return NaN;
  const fest = teile.filter((t) => !istHohl(t)), ebenen = [];
  let O = fest.reduce((s, t) => s + teilO(t, pi), 0);
  for (const A of fest) for (const B of fest) if (A !== B && oben(A) != null && Math.abs(oben(A) - B.z) < 1e-9) { O -= 2 * Math.min(fuss(A, pi), fuss(B, pi)); ebenen.push(B.z); }
  for (const t of teile.filter((x) => x.form === 'zylinder' && x.loch)) {
    O += 2 * pi * t.r * t.h;
    for (const z of [t.z, t.z + t.h]) O += (ebenen.some((e) => Math.abs(e - z) < 1e-9) ? 1 : -1) * pi * t.r * t.r;
  }
  for (const t of teile.filter((x) => x.form === 'pyramide' && x.innen)) O += -schuh(t.grund) + pyrMantel(t.grund, t.spitze ?? mitte(t.grund), t.h);
  if (ohneBoden) { const z0 = Math.min(...fest.map((t) => t.z)); O -= fest.filter((t) => Math.abs(t.z - z0) < 1e-9).reduce((s, t) => s + fuss(t, pi), 0); }
  return O;
}

// ---------- Bilder ----------
const LAENGE = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
const MASS = /^(?:[A-Za-z_]+ = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/;
const abst3 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1], (q[2] ?? 0) - (p[2] ?? 0));
function massMaengel(text, ist, einheit, faktor = 1) {
  if (text == null || /\?$/.test(String(text))) return [];
  const t = String(text).match(MASS);
  if (!t) return [`Maß „${text}“ ist keine Länge`];
  const soll = (Number(t[1].replace(',', '.')) * LAENGE[t[2]]) / LAENGE[einheit];
  return nah(ist * faktor, soll, 0.012) ? [] : [`Maß ${text}: Die Strecke ist ${(ist * faktor).toFixed(3)} ${einheit} lang`];
}
function pyrPunkte(b) {
  const P = new Map(), n = b.grund.length, N = 'ABCDEF';
  b.grund.forEach((p, i) => P.set(N[i], [p[0], p[1], 0]));
  const sp = b.spitze ?? mitte(b.grund);
  P.set('S', [sp[0], sp[1], b.h]);
  for (const [name, liste] of Object.entries(b.hilfspunkte ?? {})) { const q = liste.map((x) => P.get(x)); if (q.every(Boolean)) P.set(name, [0, 1, 2].map((k) => q.reduce((s, x) => s + x[k], 0) / q.length)); }
  return P;
}
export function bildMaengel(b, { aufgabe = true } = {}) {
  const m = [];
  if (!b) return m;
  if (!LAENGE[b.einheit]) return ['Bild ohne Einheit'];
  if (b.art === 'netz') {
    const f = b.massstab ?? 1;
    for (const x of b.masse ?? []) m.push(...massMaengel(x.t, abst3(x.von, x.bis), b.einheit, f));
    if (aufgabe && b.kreise?.length && b.flaechen?.length === 1) {
      const e = b.flaechen[0].ecken, lang = Math.max(...e.map((p) => p[0])) - Math.min(...e.map((p) => p[0]));
      if (!nah(lang, 2 * Math.PI * b.kreise[0].r, 0.01)) m.push('Netz: Das Mantelrechteck ist nicht so lang wie der Umfang des Kreises');
    }
    return m;
  }
  if (b.art !== 'koerper') return [`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`];
  if (b.form === 'bau') {
    if (!b.teile?.length) return ['Bau ohne Teile'];
    for (const t of b.teile) {
      if (t.form === 'zylinder' && !(t.r > 0 && t.h > 0 && !(t.innen >= t.r))) m.push('Zylinder: Radius und Höhe positiv, Bohrung kleiner als der Radius');
      if (t.form === 'quader' && !(t.a > 0 && t.b > 0 && t.c > 0)) m.push('Quader: Kanten positiv');
      if (t.form === 'pyramide' && !(t.h > 0 && schuh(t.grund) > 0)) m.push('Pyramide: Grundfläche und Höhe positiv');
    }
    for (const x of b.masse ?? []) m.push(...massMaengel(x.t, abst3(x.von, x.bis), b.einheit));
    return m;
  }
  if (b.form === 'pyramide') {
    if (!(b.h > 0) || !(schuh(b.grund ?? []) > 0)) return ['Pyramide ohne Grundfläche oder Höhe'];
    const P = pyrPunkte(b);
    for (const x of [...(b.masse ?? []), ...(b.strecken ?? [])]) {
      const p = P.get(x.von), q = P.get(x.bis);
      if (!p || !q) { m.push(`Strecke ${x.von}${x.bis}: Punkt fehlt`); continue; }
      m.push(...massMaengel(x.t, abst3(p, q), b.einheit));
    }
    return m;
  }
  return [`Körper der Form ${b.form} gibt es in diesem Kapitel nicht`];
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
function paarMaengel(a) {
  const m = [], pi = piVon(a);
  for (const p of a.paare ?? []) {
    const l = String(p.links).match(/^([rd]) = (\d+(?:,\d+)?) cm, h_K = (\d+(?:,\d+)?) cm$/), r = String(p.rechts).match(/^V = (\d+(?:,\d+)?) cm³$/);
    if (!l || !r) { m.push(`Paar ${p.links} | ${p.rechts}: lässt sich nicht nachrechnen`); continue; }
    const rad = zahl(l[2]) / (l[1] === 'd' ? 2 : 1), soll = pi * rad * rad * zahl(l[3]);
    if (!nah(zahl(r[1]), soll) && !(!FG(a) && Math.abs(zahl(r[1]) - r1(soll)) < 1e-9)) m.push(`Paar ${p.links}: ${p.rechts} stimmt nicht`);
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
      case 'zylinder': m.push(...messe(a, n, (p) => zylinderWert(n, p), `Nachweis zylinder (${n.was})`)); break;
      case 'pyramide': m.push(...messe(a, n, () => pyramideWert(n), `Nachweis pyramide (${n.was})`)); break;
      case 'koerper': {
        if (a.bild?.form !== 'bau') { m.push('Nachweis koerper ohne Bau im Bild'); break; }
        m.push(...messe(a, n, (p) => koerperWert(a.bild, n.was, p, n) * (n.mal ?? 1), `Nachweis koerper (${n.was})`));
        break;
      }
      case 'wert': m.push(...messe(a, n, (p) => rechne(n.term, p) ?? NaN, `Nachweis wert (${n.term})`)); break;
      case 'urteil': {
        const w = rechne(n.term, pi), beh = zahl(n.behauptet);
        if (w == null) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        const trifft = (x) => nah(x, w) || Boolean(a.taschenrechner && Math.abs(x - r1(w)) < 1e-9), stimmt = trifft(beh);
        for (const o of a.optionen ?? []) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: (?:mm|cm|dm|m|km|°)(?:²|³)?)?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          if ((trifft(zahl(x[1])) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'paare': m.push(...paarMaengel(a)); break;
      case 'aussagen': if (a.format !== 'auswahl' || !a.mehrfach) m.push('Nachweis aussagen ohne Mehrfachauswahl'); break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  if (a.format === 'zuordnen' && !(a.nachweis ?? []).some((n) => ['paare', 'frei'].includes(n.art))) m.push('Zuordnen ohne Nachweis paare oder frei');
  // Jede Lücke und jede Zahl ist durch einen Nachweis gedeckt.
  const gedeckt = new Set((a.nachweis ?? []).flatMap((n) => (n.art === 'rechnung' ? (n.zeilen ?? []).flatMap((z) => [...z.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1])) : n.luecke ? [n.luecke] : [])));
  for (const name of Object.keys(a.luecken ?? {})) if (!gedeckt.has(name)) m.push(`Lücke ${name} ist durch keinen Nachweis gedeckt`);
  if (a.format === 'zahl' && !(a.nachweis ?? []).some((n) => ['zylinder', 'pyramide', 'koerper', 'wert'].includes(n.art) || (n.art === 'rechnung' && n.zeilen.some((z) => zahlenIn(z.split(/ [=≈] /).pop()).some((v) => nah(v, zahl(a.loesung))))))) m.push('Zahl: Die Lösung ist durch keinen Nachweis gedeckt');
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
const HEFT = { S1: ['G', 'M'], S2: ['G', 'M'], O1: ['G', 'M'], P1: ['G', 'M'], K1: ['M', 'E'], K2: ['M', 'E'] };
const PI_WAS = ['u', 'M', 'O', 'G', 'V', 'r-aus-u', 'd-aus-u', 'G-aus-u', 'r-aus-V'];
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Mantelfläche/.test(sicht)) m.push('das Wort ist „Mantel“, nicht „Mantelfläche“');
  if (/Kegel|Kugel/.test(sicht)) m.push('Kegel und Kugel kommen in diesem Kapitel nicht vor');
  if (FG(a) && /Seitenkante/.test(sicht)) m.push('„Seitenkante“ steht erst ab M');
  const kurz = a.lernziel.split('-')[1];
  if (a.heftaufgabe && !(HEFT[kurz] ?? []).includes(a.niveau)) m.push(`Heftaufgaben gibt es bei ${kurz} nicht auf ${a.niveau}`);
  if (a.heftaufgabe && (!/Kontrollwert/.test(a.text) || a.format !== 'luecken')) m.push('eine Heftaufgabe hat einen Kontrollwert als Lücke');
  if (a.taschenrechner && FG(a)) m.push('den Taschenrechner gibt es nur auf M und E');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz !== /Runde/.test(a.text)) m.push('die Toleranz von 0,1 und der Auftrag „Runde …“ gehören zusammen');
  if (FG(a) && /π-Taste/.test(a.text)) m.push('auf F und G gibt es keine π-Taste');
  if (FG(a)) {
    const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
    if (lsg.some((t) => /,\d{3,}$/.test(t))) m.push('auf F und G haben die Lösungen höchstens zwei Stellen nach dem Komma');
    const mitPi = (a.nachweis ?? []).some((n) => (n.art === 'zylinder' && PI_WAS.includes(n.was)) || (n.art === 'koerper' && a.bild?.teile?.some((t) => t.form === 'zylinder')));
    if (mitPi && ['zahl', 'luecken', 'tabelle'].includes(a.format) && !/3,14/.test(a.text)) m.push('auf F und G steht „Rechne mit π ≈ 3,14.“ oder 3,14 in der Rechnung');
  }
  if (a.niveau === 'F' && !a.bild && !(a.optionen ?? []).some((o) => o.bild)) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild) m.push(...bildMaengel(a.bild).map((x) => `Bild: ${x}`));
  for (const o of a.optionen ?? []) if (o.bild) m.push(...bildMaengel(o.bild, { aufgabe: false }).map((x) => `Bild ${o.text}: ${x}`));
  return m;
}

// Der gezeichnete Körper passt zu den Zahlen des Nachweises: Ein einzelner Zylinder hat den Radius und die Höhe eines Zylinder-Nachweises,
// eine quadratische Pyramide die Grundkante und die Körperhöhe eines Pyramiden-Nachweises (sonst könnte das Bild etwas anderes zeigen,
// als die Beschriftung sagt, und keiner merkt es).
function koerperPasst(a) {
  const b = a.bild, m = [];
  if (b?.art !== 'koerper') return m;
  const zyl = (a.nachweis ?? []).filter((n) => n.art === 'zylinder' && (n.r ?? n.d) != null && n.h != null && !n.innen);
  if (b.form === 'bau' && b.teile.length === 1 && b.teile[0].form === 'zylinder' && zyl.length) {
    const t = b.teile[0];
    if (!zyl.some((n) => nah(n.r ?? n.d / 2, t.r, 1e-6) && nah(n.h, t.h, 1e-6))) m.push(`Bild: Der Zylinder (r = ${t.r}, h = ${t.h}) passt zu keinem Nachweis`);
  }
  const pyr = (a.nachweis ?? []).filter((n) => n.art === 'pyramide' && n.grund === 'quadrat' && n.a != null && n.hK != null);
  if (b.form === 'pyramide' && b.grund.length === 4 && pyr.length) {
    const kante = Math.hypot(b.grund[1][0] - b.grund[0][0], b.grund[1][1] - b.grund[0][1]);
    if (!pyr.some((n) => nah(n.a, kante, 1e-3) && nah(n.hK, b.h, 1e-3))) m.push(`Bild: Die Pyramide (a = ${kante}, h_K = ${b.h}) passt zu keinem Nachweis`);
  }
  return m;
}

// Version 0.124 (ADR 0105): Der Prüfer rechnet mit dem Text ohne Überstrich; die Regel für den Strich prüft tools/ueberstrich.mjs.
export function pruefeZylinder9Aufgabe(gesetzt, fehlvorstellungen) {
  const a = ohneUeberstrich(gesetzt), m = [...ueberstrichMaengel(gesetzt)];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a), ...koerperPasst(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a), pi = FG(a) ? 3.14 : null;
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält/.test(z))) for (const g of zylinder9Gleichungen(zeile, pi)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of zylinder9Gleichungen(o.text, pi)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
