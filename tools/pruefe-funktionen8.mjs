// Prüfungen für Klasse 8, Kapitel 3 „Lineare Funktionen“ (ADR 0070).
// Der Prüfer rechnet jede Aufgabe unabhängig vom Erzeuger nach: Funktionswerte, Steigungen, Geradengleichungen, Punkte, Wertetabellen
// und abgelesene Werte. Gerechnet wird mit Brüchen aus ganzen Zahlen. Dazu kommen die Regeln aus der Fragerunde mit Nils (2026-12-02):
// nur y = mx + b und nie f(x), „Schaubild“ statt Graph, „Nullpunkt“ statt Ursprung, F mit natürlichen Zahlen und immer mit Bild,
// G ohne Brüche und Dezimalzahlen, Term-Eingabe erst ab M, Heftaufgaben nur auf M und E und nicht in den Abstechern.
// tools/pruefe-pool.mjs ruft pruefeFunktion8Aufgabe für jede Aufgabe mit einem Lernziel 8.3.… auf.

import { termWert, liesTerm, gleichwertig } from '../src/schueler/term.js';
import { rGleichungen } from './pruefe-rational.mjs';

export const f8Gleichungen = (text) => rGleichungen(String(text ?? ''));
// Zählt auf F als Bild: die Wertetabelle zum Ausfüllen.
export const funktion8HatBild = (a) => a.tabelle?.art === 'werte';

// ---------- Brüche ----------
const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const d = ggT(z, n); return { z: z / d, n: n / d }; };
const plus = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n);
const mal = (a, b) => Q(a.z * b.z, a.n * b.n);
const gleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
// „3“, „−2“, „−1⁄2“, „2,5“ oder eine Zahl.
export function lies(x) {
  if (typeof x === 'number') return Number.isFinite(x) ? Q(Math.round(x * 1000), 1000) : null;
  const s = String(x ?? '').replace(/\s/g, '').replace(/^[-–]/, '−');
  let m = s.match(/^(−?)(\d+)⁄(\d+)$/); if (m) return Number(m[3]) ? Q((m[1] ? -1 : 1) * Number(m[2]), Number(m[3])) : null;
  m = s.match(/^(−?)(\d+)(?:,(\d+))?$/); if (m) { const n = 10 ** (m[3]?.length ?? 0); return Q((m[1] ? -1 : 1) * (Number(m[2]) * n + Number(m[3] ?? 0)), n); }
  return null;
}
const zeige = (v) => (v ? (v.n === 1 ? String(v.z) : `${v.z}/${v.n}`) : '?');
const fx = (m, b, x) => plus(mal(m, x), b);

// ---------- Die Antwort einer Aufgabe ----------
// ziel: 'loesung', { luecke }, { teil } oder 'option'. Liefert den Wert als Bruch oder null.
function antwort(a, ziel) {
  if (ziel === 'loesung') {
    if (a.format === 'term') { const w = termWert(a.loesung, {}); return w ? Q(Number(w.z), Number(w.n)) : null; }
    return lies(a.loesung);
  }
  if (ziel?.luecke) return lies(a.luecken?.[ziel.luecke]?.loesung);
  if (ziel?.teil != null) return lies(a.teile?.[ziel.teil]?.loesung);
  return null;
}
// Steht der Wert als eigene Zahl in den richtigen Antworten?
const inOption = (a, v) => (a.optionen ?? []).filter((o) => o.richtig).some((o) => [...String(o.text).matchAll(/−?\d+(?:[,⁄]\d+)?/g)].some((m) => gleich(lies(m[0]), v)));
function passtZiel(a, ziel, v, was) {
  if (ziel == null) return [];
  if (ziel === 'option') return inOption(a, v) ? [] : [`Nachweis: ${was} ${zeige(v)} steht in keiner richtigen Antwort`];
  const ist = antwort(a, ziel);
  return gleich(ist, v) ? [] : [`Nachweis: ${was} ist ${zeige(v)}, die Lösung nennt ${zeige(ist)}`];
}
const polaritaet = (text) => (/^(Nein|Falsch|Das stimmt nicht|Keine Funktion|Nicht )/.test(text) ? false : /^(Ja|Richtig|Das stimmt|Eine Funktion|Funktion)(?![a-zäöü])/.test(text) ? true : null);
function passtUrteil(a, soll) {
  if (a.format !== 'auswahl' || a.mehrfach) return [];
  const r = a.optionen.filter((o) => o.richtig).map((o) => polaritaet(o.text)).filter((p) => p != null);
  return r.some((p) => p !== soll) ? [`Nachweis: Die richtige Antwort sagt ${soll ? 'Nein' : 'Ja'}, gerechnet ist ${soll ? 'Ja' : 'Nein'}`] : [];
}

// ---------- Bilder ----------
const gitterVon = (a) => (a.format === 'gitter' ? a.gitter : a.bild?.art === 'gitter' ? a.bild : null);
const SCHRITTE = new Set([0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]);
function gitterMaengel(g, niveau) {
  const m = [];
  if (!(g.b >= 3 && g.b <= 18 && g.h >= 3 && g.h <= 14)) m.push(`Gitter mit ${g.b} mal ${g.h} Kästchen (erlaubt 3 bis 18 breit, 3 bis 14 hoch)`);
  const [ox, oy] = g.ursprung ?? [0, 0];
  const drin = ([x, y], rand = 0) => x >= -ox - rand && x <= g.b - ox + rand && y >= -oy - rand && y <= g.h - oy + rand;
  if (g.skala) {
    if (g.ursprung) m.push('ein Schaubild mit Größen zeigt nur den ersten Quadranten');
    for (const k of ['x', 'y']) {
      const sk = g.skala[k];
      if (!sk?.name || !SCHRITTE.has(sk.schritt)) m.push(`Achse ${k}: Name und erlaubte Einteilung fehlen (Schritt ${sk?.schritt})`);
      else if (!/ in \S|^Anzahl |^Zahl der /.test(sk.name)) m.push(`Achse ${k}: Der Name „${sk.name}“ nennt keine Einheit`);
      if (niveau === 'F' && sk && !Number.isInteger(sk.schritt)) m.push('auf F hat ein Kästchen einen ganzen Wert');
    }
  } else if (!g.achsen) m.push('das Gitter braucht Achsen');
  if (niveau === 'F' && g.ursprung) m.push('auf F zeigt das Koordinatensystem nur den ersten Quadranten');
  for (const l of g.linien ?? []) { if (!l.a || !l.b || (l.a[0] === l.b[0] && l.a[1] === l.b[1])) m.push('Linie ohne zwei verschiedene Punkte'); else if (!drin(l.a, 1) || !drin(l.b, 1)) m.push('Linie liegt außerhalb vom Gitter'); }
  for (const p of g.punkte ?? []) if (!drin([p.x, p.y])) m.push(`Punkt ${p.n ?? ''} liegt außerhalb vom Gitter`);
  for (const z of g.zuege ?? []) { if (!(z.punkte?.length >= 2)) m.push('Linienzug ohne zwei Punkte'); else if (z.punkte.some((p) => !drin(p, 0.01))) m.push('Linienzug liegt außerhalb vom Gitter'); }
  for (const d of g.dreiecke ?? []) {
    if (!(d.dx > 0) || !Number.isInteger(d.dy) || d.dy === 0 || !Number.isInteger(d.a?.[0]) || !Number.isInteger(d.a?.[1])) { m.push('Steigungsdreieck: von einem Gitterpunkt nach rechts und dann nach oben oder unten'); continue; }
    if (!drin(d.a) || !drin([d.a[0] + d.dx, d.a[1] + d.dy])) m.push('Steigungsdreieck liegt außerhalb vom Gitter');
    // Das Dreieck liegt an einer Geraden oder zwischen zwei Punkten des Bilds.
    const an = (g.linien ?? []).some((l) => aufLinie(l, d.a) && aufLinie(l, [d.a[0] + d.dx, d.a[1] + d.dy])) || ((g.punkte ?? []).some((p) => p.x === d.a[0] && p.y === d.a[1]));
    if (!an) m.push('Steigungsdreieck liegt an keiner Geraden und an keinem Punkt');
    if (d.tx != null && d.tx !== String(d.dx)) m.push('Steigungsdreieck: Das Maß nach rechts stimmt nicht');
    if (d.ty != null && d.ty !== '?' && d.ty !== String(Math.abs(d.dy))) m.push('Steigungsdreieck: Das Maß nach oben stimmt nicht');
    if (niveau === 'F' && (d.dx !== 1 || d.dy < 0)) m.push('auf F geht das Steigungsdreieck 1 nach rechts und dann nach oben');
  }
  return m;
}
const aufLinie = (l, p) => (l.b[0] - l.a[0]) * (p[1] - l.a[1]) === (l.b[1] - l.a[1]) * (p[0] - l.a[0]);
const aufGerade = (m, b, p) => gleich(fx(m, b, Q(p[0])), Q(p[1]));
export function bildMaengel(b, niveau) {
  if (b.art === 'gitter') return gitterMaengel(b, niveau);
  if (b.art === 'wertetabellen') return !b.tabellen?.length || b.tabellen.some((t) => t.zeilen?.length !== 2 || t.zeilen[0].length !== t.zeilen[1].length || t.zeilen[0].length < 3) ? ['Wertetabelle mit zwei gleich langen Zeilen und mindestens zwei Wertepaaren'] : [];
  return [`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`];
}
// Liegt der Punkt (in Kästchen) auf einem Linienzug oder ist er eingezeichnet?
function imSchaubild(g, cx, cy, zug = null) {
  const eps = 1e-9;
  const aufZug = (z) => z.punkte.slice(1).some((q, i) => { const p = z.punkte[i], dx = q[0] - p[0], dy = q[1] - p[1];
    if (Math.abs(dx) < eps) return Math.abs(cx - p[0]) < eps && cy >= Math.min(p[1], q[1]) - eps && cy <= Math.max(p[1], q[1]) + eps;
    const t = (cx - p[0]) / dx; return t >= -eps && t <= 1 + eps && Math.abs(p[1] + t * dy - cy) < 1e-6; });
  const zuege = zug == null ? g.zuege ?? [] : [g.zuege?.[zug]].filter(Boolean);
  return zuege.some(aufZug) || (zug == null && (g.punkte ?? []).some((p) => Math.abs(p.x - cx) < eps && Math.abs(p.y - cy) < eps));
}

// ---------- Format ----------
const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
const loesungOk = (x) => Number.isInteger(x) || (typeof x === 'string' && /^−?\d+,\d{1,2}$/.test(x));
export function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l.loesung)) m.push(`${was}: Die Lösung ist keine ganze Zahl und keine Dezimalzahl`);
  const werte = (l.typischeFehler ?? []).map((f) => String(f.wert));
  if (new Set(werte).size !== werte.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l.typischeFehler ?? []) {
    if (gleich(lies(f.wert), lies(l.loesung))) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
export function optionenMaengel(o, a, fv, mehrfach) {
  const m = [];
  if (!(o?.length >= 2)) return ['Format auswahl: mindestens zwei Antworten'];
  if (o.length > MAX_OPTIONEN[a.niveau]) m.push(`zu viele Antworten (${o.length}) für Niveaustufe ${a.niveau}`);
  const r = o.filter((x) => x.richtig).length;
  if (r < 1 || (!mehrfach && r !== 1)) m.push(`Auswahl mit ${r} richtigen Antworten`);
  if (mehrfach && r === o.length) m.push('Mehrfachauswahl: Mindestens eine Antwort ist falsch');
  if (new Set(o.map((x) => x.text)).size !== o.length) m.push('Antwort doppelt');
  for (const x of o) { if (x.fehlvorstellung && !(x.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${x.fehlvorstellung}`); if (x.richtig && x.fehlvorstellung) m.push('richtige Antwort mit Fehlvorstellung'); }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  switch (a.format) {
    case 'zahl': m.push(...fehlerMaengel(a, fv, 'Zahl')); break;
    case 'auswahl': m.push(...optionenMaengel(a.optionen, a, fv, a.mehrfach)); break;
    case 'luecken': {
      const namen = [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]);
      if (!namen.length) m.push('Format luecken ohne Lücke im Text');
      for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
      for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke im Text`);
      break;
    }
    case 'tabelle': {
      const t = a.tabelle;
      if (t?.art !== 'werte' || t.zeilen?.length !== 2 || t.zeilen[0].length !== t.zeilen[1].length || t.zeilen[0].length < 3) { m.push('Format tabelle: Wertetabelle mit zwei gleich langen Zeilen'); break; }
      const lk = t.zeilen.flat().filter((c) => typeof c === 'object' && c !== null).map((c) => c.luecke);
      if (!lk.length) m.push('Wertetabelle ohne Lücke');
      for (const n of lk) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
      break;
    }
    case 'gitter': {
      if (!['punkte', 'linie'].includes(a.eingabe)) { m.push(`Format gitter: Eingabe ${a.eingabe} gibt es in diesem Kapitel nicht`); break; }
      const g = a.gitter, [ox, oy] = g.ursprung ?? [0, 0], drin = ([x, y]) => Number.isInteger(x) && Number.isInteger(y) && x >= -ox && x <= g.b - ox && y >= -oy && y <= g.h - oy;
      if (a.eingabe === 'punkte') {
        if (!a.loesung?.length || !a.loesung.every(drin)) m.push('Format gitter: Die Lösung sind Gitterpunkte im Bild');
        for (const f of a.typischeFehler ?? []) { if (!f.punkte?.every(drin)) m.push('typischer Fehler liegt nicht auf Gitterpunkten im Bild'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
        if (a.nachfrage) m.push(...optionenMaengel(a.nachfrage.optionen, a, fv, false));
      } else {
        if (a.bedingung?.art !== 'gerade' && !['parallel', 'senkrecht'].includes(a.bedingung?.art)) m.push('Format gitter: Bedingung gerade, parallel oder senkrecht');
        if (a.beispiel?.length !== 2 || !a.beispiel.every(drin)) m.push('Format gitter: Das Beispiel sind zwei Gitterpunkte im Bild');
        for (const f of a.typischeFehler ?? []) if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      }
      break;
    }
    case 'term': {
      if (a.niveau === 'F' || a.niveau === 'G') m.push('die Term-Eingabe gibt es erst ab M');
      if (!liesTerm(a.loesung)) { m.push('Format term: Die Lösung lässt sich nicht lesen'); break; }
      if (a.form !== 'frei') m.push('Format term: In diesem Kapitel zählt jeder gleichwertige Term (form: frei)');
      if (/[a-z]/.test(a.loesung.replace(/[^a-z]/gi, '')) && !(a.variablen ?? []).includes('x')) m.push('Format term: Die Variable x fehlt bei den Tasten');
      for (const f of a.typischeFehler ?? []) { if (gleichwertig(f.wert, a.loesung)) m.push('typischer Fehler ist gleichwertig zur Lösung'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
      break;
    }
    case 'zuordnen':
      if (!(a.paare?.length >= 3) || a.paare.length > 5) m.push('Format zuordnen: drei bis fünf Paare');
      else if (new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Format zuordnen: Jede Seite kommt nur einmal vor');
      break;
    case 'sachaufgabe':
      if (!(a.teile?.length >= 2) || a.teile.length > 4) { m.push('Format sachaufgabe: zwei bis vier Teile'); break; }
      a.teile.forEach((t, i) => m.push(...(t.optionen ? optionenMaengel(t.optionen, a, fv, t.mehrfach) : fehlerMaengel(t, fv, `Teil ${i + 1}`))));
      break;
    default: m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  }
  return m;
}

// ---------- Sprache ----------
const ABSTECHER = /^8\.3\.X/;
function sprachMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  const texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.teile ?? []).flatMap((t) => [t.text, ...(t.optionen ?? []).map((o) => o.text)]), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), a.nachfrage?.text, ...(a.nachfrage?.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})].filter(Boolean);
  const alle = texte.join('\n');
  if (/\bf\(x\)|\bf\(\d/.test(alle)) m.push('die Schreibweise f(x) kommt nicht vor, nur y = mx + b');
  if (/Graph|Funktionsgraph/.test(alle)) m.push('das Bild heißt Schaubild, nicht Graph');
  if (/Ursprung/.test(alle)) m.push('der Punkt (0|0) heißt Nullpunkt, nicht Ursprung');
  if (/Proportionalitätsfaktor/.test(alle)) m.push('kein Proportionalitätsfaktor: Die Zahl heißt Steigung');
  if (/(?<![−\d,⁄])-\d/.test(alle)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (stufe === 0 && /−\d|\d,\d|⁄/.test(alle)) m.push('auf F stehen nur natürliche Zahlen (keine negativen Zahlen, Brüche und Dezimalzahlen)');
  if (stufe === 1 && /\d,\d|⁄/.test(alle)) m.push('auf G stehen nur ganze Zahlen (keine Brüche und Dezimalzahlen)');
  if (stufe < 2 && /m₁|m₂/.test(alle)) m.push('die Regel m₁ · m₂ = −1 steht erst ab M');
  if (a.heftaufgabe && (stufe < 2 || ABSTECHER.test(a.lernziel))) m.push('Heftaufgaben stehen nur auf M und E und nicht in den Abstechern');
  if (a.heftaufgabe && !['zahl', 'term'].includes(a.format)) m.push('eine Heftaufgabe hat einen Kontrollwert (Zahl oder Term)');
  return m;
}

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], nw = a.nachweis;
  if (!Array.isArray(nw) || !nw.length) return ['Nachweis fehlt'];
  const g = gitterVon(a);
  for (const e of nw) {
    if (typeof e === 'string') { const gl = f8Gleichungen(e); if (!gl.length) m.push(`Nachweis: keine Rechnung in „${e}“`); for (const x of gl) if (!x.ok) m.push(`Nachweis: Rechnung stimmt nicht: ${x.ganz}`); continue; }
    const M = e.m != null ? lies(e.m) : null, B = e.b != null ? lies(e.b) : null;
    if (['wert', 'bildgerade', 'lueckengl', 'termgl', 'zeichnen', 'durch', 'tabelle', 'liegt'].includes(e.art) && (!M || !B)) { m.push(`Nachweis ${e.art}: m und b fehlen`); continue; }
    switch (e.art) {
      case 'frei': if (!e.grund) m.push('Nachweis frei ohne Grund'); break;
      case 'urteil': m.push(...passtUrteil(a, e.stimmt)); break;
      case 'wert': {
        const x = lies(e.x), y = lies(e.y);
        if (!x || !y || !gleich(fx(M, B, x), y)) { m.push(`Nachweis wert: ${e.m} · ${e.x} + ${e.b} ist nicht ${e.y}`); break; }
        m.push(...passtZiel(a, e.ziel, { y, x, m: M, b: B }[e.gesucht ?? 'y'], `der Wert ${e.gesucht ?? 'y'}`));
        break;
      }
      case 'liegt': {
        const x = lies(e.x), y = lies(e.y);
        if (!x || !y || gleich(fx(M, B, x), y) !== e.ist) m.push(`Nachweis liegt: (${e.x}|${e.y}) liegt ${e.ist ? 'nicht ' : ''}auf y = ${e.m}x + ${e.b}`);
        else if (!e.teil) m.push(...passtUrteil(a, e.ist));
        break;
      }
      case 'lueckengl': {
        const lm = lies(a.luecken?.m?.loesung), hatB = /\{\{b\}\}/.test(a.text), minusB = /− \{\{b\}\}/.test(a.text), lb = hatB ? lies(a.luecken?.b?.loesung) : Q(0);
        if (!gleich(lm, M) || !lb || !gleich(minusB ? Q(-lb.z, lb.n) : lb, B)) m.push(`Nachweis lueckengl: Die Lücken ergeben nicht y = ${e.m}x + ${e.b}`);
        break;
      }
      case 'termgl': {
        if (a.format !== 'term') { m.push('Nachweis termgl nur beim Format term'); break; }
        for (const x of [0, 1, -2, 5]) { const w = termWert(a.loesung, { x }), soll = fx(M, B, Q(x)); if (!w || !gleich(Q(Number(w.z), Number(w.n)), soll)) { m.push(`Nachweis termgl: Die Lösung ${a.loesung} ist nicht y = ${e.m}x + ${e.b}`); break; } }
        break;
      }
      case 'zeichnen': {
        const bed = a.bedingung;
        if (a.eingabe !== 'linie' || bed?.art !== 'gerade' || !aufGerade(M, B, bed.a) || !aufGerade(M, B, bed.b) || !a.beispiel.every((p) => aufGerade(M, B, p))) m.push(`Nachweis zeichnen: Die verlangte Gerade ist nicht y = ${e.m}x + ${e.b}`);
        for (const f of a.typischeFehler ?? []) if (f.bedingung?.art === 'gerade' && aufGerade(M, B, f.bedingung.a) && aufGerade(M, B, f.bedingung.b)) m.push('typischer Fehler ist die richtige Gerade');
        break;
      }
      case 'bildgerade': {
        const linien = (g?.linien ?? []).filter((l) => l.art === 'gerade'), l = e.n ? linien.find((x) => x.n === e.n) : linien.length === 1 ? linien[0] : null;
        if (!l) m.push(`Nachweis bildgerade: Die Gerade ${e.n ?? ''} steht nicht (eindeutig) im Bild`);
        else if (!aufGerade(M, B, l.a) || !aufGerade(M, B, l.b)) m.push(`Nachweis bildgerade: Die Gerade ${e.n ?? ''} im Bild ist nicht y = ${e.m}x + ${e.b}`);
        break;
      }
      case 'steigung': {
        const dx = e.q[0] - e.p[0], dy = e.q[1] - e.p[1], st = lies(e.m);
        if (dx === 0 || !st || !gleich(Q(dy, dx), st)) { m.push(`Nachweis steigung: zwischen (${e.p}) und (${e.q}) ist die Steigung nicht ${e.m}`); break; }
        m.push(...passtZiel(a, e.ziel, st, 'die Steigung'));
        break;
      }
      case 'durch': if (!aufGerade(M, B, e.p) || !aufGerade(M, B, e.q) || (e.p[0] === e.q[0] && e.p[1] === e.q[1])) m.push(`Nachweis durch: y = ${e.m}x + ${e.b} geht nicht durch (${e.p}) und (${e.q})`); break;
      case 'parallel': { const a1 = lies(e.m1), a2 = lies(e.m2); if (!a1 || !a2 || gleich(a1, a2) !== e.ist) m.push(`Nachweis parallel: ${e.m1} und ${e.m2}`); break; }
      case 'senkrecht': { const a1 = lies(e.m1), a2 = lies(e.m2); if (!a1 || !a2 || gleich(mal(a1, a2), Q(-1)) !== e.ist) m.push(`Nachweis senkrecht: ${e.m1} · ${e.m2} ist ${e.ist ? 'nicht ' : ''}−1`); break; }
      case 'punkte': {
        const schl = (l) => JSON.stringify([...l].map((p) => p.join()).sort());
        if (a.eingabe !== 'punkte' || schl(a.loesung) !== schl(e.paare)) m.push('Nachweis punkte: Die Lösung sind nicht genau diese Punkte');
        if (M && B && !e.paare.every((p) => aufGerade(M, B, p))) m.push(`Nachweis punkte: Nicht jeder Punkt liegt auf y = ${e.m}x + ${e.b}`);
        break;
      }
      case 'tabelle': {
        const t = a.tabelle?.zeilen ?? a.bild?.tabellen?.[e.nr ?? 0]?.zeilen, w = (c) => (typeof c === 'object' && c !== null ? lies(a.luecken?.[c.luecke]?.loesung) : lies(c));
        if (!t) { m.push('Nachweis tabelle ohne Wertetabelle'); break; }
        for (let i = 1; i < t[0].length; i++) { const x = w(t[0][i]), y = w(t[1][i]); if (!x || !y || !gleich(fx(M, B, x), y)) m.push(`Nachweis tabelle: Spalte ${i} folgt nicht y = ${e.m}x + ${e.b}`); }
        break;
      }
      case 'ablesen': {
        if (!g?.skala) { m.push('Nachweis ablesen ohne Schaubild'); break; }
        const cx = e.x / g.skala.x.schritt, cy = e.y / g.skala.y.schritt;
        if (!imSchaubild(g, cx, cy, e.zug ?? null)) { m.push(`Nachweis ablesen: (${e.x}|${e.y}) liegt nicht auf der Linie`); break; }
        if (!Number.isInteger(Math.round(cx * 2) / 2 === cx ? cx * 2 : NaN) || !Number.isInteger(Math.round(cy * 2) / 2 === cy ? cy * 2 : NaN)) m.push(`Nachweis ablesen: (${e.x}|${e.y}) liegt nicht auf einer Gitterlinie oder in der Mitte dazwischen`);
        if (!e.hilf) m.push(...passtZiel(a, e.ziel ?? 'loesung', lies(e.gesucht === 'x' ? e.x : e.y), 'der abgelesene Wert'));
        break;
      }
      case 'eindeutig': {
        const zu = new Map(); let ist = true;
        for (const [x, y] of e.paare) { if (zu.has(String(x)) && zu.get(String(x)) !== String(y)) ist = false; zu.set(String(x), String(y)); }
        if (ist !== e.ist) m.push(`Nachweis eindeutig: Die Wertepaare sind ${ist ? 'eine' : 'keine'} Funktion`);
        else if (!e.teil) m.push(...passtUrteil(a, e.ist));
        break;
      }
      case 'verlauf': {
        // Die Linie im Bild (oder die Punkte der Lösung) hat genau diese Abschnitte: '+' steigt, '++' steigt steiler, '0' bleibt gleich, '-' fällt.
        const passtFolge = (pts) => { if (!pts || pts.length !== e.folge.length + 1) return false; const st = pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / (p[0] - pts[i][0]));
          return e.folge.every((f, i) => (f === '0' ? st[i] === 0 : f === '-' ? st[i] < 0 : st[i] > 0) && (f !== '++' || e.folge.every((x, j) => x !== '+' || st[i] > st[j]))); };
        const richtig = (a.optionen ?? []).find((o) => o.richtig && o.bild), pts = g?.zuege?.[0]?.punkte ?? richtig?.bild?.zuege?.[0]?.punkte ?? (a.eingabe === 'punkte' ? [...a.loesung].sort((p, r) => p[0] - r[0]) : null);
        if (!passtFolge(pts)) m.push(`Nachweis verlauf: Die Linie zeigt nicht die Abschnitte ${e.folge.join(' ')}`);
        for (const o of (a.optionen ?? []).filter((x) => !x.richtig && x.bild)) if (passtFolge(o.bild.zuege?.[0]?.punkte)) m.push(`Nachweis verlauf: Das falsche Schaubild ${o.text} zeigt denselben Verlauf`);
        break;
      }
      case 'abschnitt': case 'rate': {
        const pts = g?.zuege?.[0]?.punkte;
        if (!g?.skala || !pts) { m.push(`Nachweis ${e.art} ohne Schaubild`); break; }
        const sx = g.skala.x.schritt, sy = g.skala.y.schritt, i = pts.findIndex((p) => p[0] * sx === e.von), j = pts.findIndex((p) => p[0] * sx === e.bis);
        if (i < 0 || j <= i) { m.push(`Nachweis ${e.art}: Von ${e.von} bis ${e.bis} liegt kein Abschnitt der Linie`); break; }
        const d = (pts[j][1] - pts[i][1]) * sy;
        if (e.art === 'rate') {
          const r = d / (e.bis - e.von);
          if (Math.abs(r - e.rate) > 1e-9) m.push(`Nachweis rate: je Einheit ändert sich der Wert um ${r}, nicht um ${e.rate}`);
          else m.push(...passtZiel(a, e.ziel, lies(Math.abs(r)), 'die Änderung je Einheit'));
          break;
        }
        if (j !== i + 1) { m.push('Nachweis abschnitt: Das ist nicht ein einzelner Abschnitt'); break; }
        if ((e.wie === '0' ? d === 0 : e.wie === '-' ? d < 0 : d > 0) === false) m.push(`Nachweis abschnitt: Von ${e.von} bis ${e.bis} verläuft die Linie nicht wie behauptet`);
        if (e.ziel === 'dauer') m.push(...passtZiel(a, 'loesung', lies(e.bis - e.von), 'die Dauer'));
        else if (e.ziel === 'option' && !(a.optionen ?? []).filter((o) => o.richtig).every((o) => new RegExp(`von ${e.von} .*bis ${e.bis} `).test(o.text + ' '))) m.push('Nachweis abschnitt: Die richtige Antwort nennt einen anderen Abschnitt');
        break;
      }
      case 'lage': {
        // Gerade zeichnen, die parallel oder senkrecht zu einer Geraden mit der Steigung m liegt und durch einen Punkt geht.
        const bed = a.bedingung, zu = bed?.zu, st = zu && zu[1][0] !== zu[0][0] ? Q(zu[1][1] - zu[0][1], zu[1][0] - zu[0][0]) : null, soll = M ? (e.wie === 'parallel' ? M : M.z === 0 ? null : Q(-M.n, M.z)) : null;
        const bsp = a.beispiel, stB = bsp && bsp[1][0] !== bsp[0][0] ? Q(bsp[1][1] - bsp[0][1], bsp[1][0] - bsp[0][0]) : null;
        if (a.eingabe !== 'linie' || bed?.art !== e.wie || !gleich(st, M)) { m.push(`Nachweis lage: Die Gerade im Bild hat nicht die Steigung ${e.m}, oder die Bedingung ist nicht ${e.wie}`); break; }
        if (!bed.durch || bed.durch[0] !== e.durch[0] || bed.durch[1] !== e.durch[1] || aufLinie({ a: zu[0], b: zu[1] }, bed.durch)) m.push('Nachweis lage: Der Punkt fehlt oder liegt auf der Geraden');
        if (!soll || !gleich(stB, soll) || !bsp.some((p) => p[0] === e.durch[0] && p[1] === e.durch[1])) m.push(`Nachweis lage: Das Beispiel ist nicht ${e.wie} durch den Punkt`);
        if (!(a.gitter.linien ?? []).some((l) => aufLinie(l, zu[0]) && aufLinie(l, zu[1]))) m.push('Nachweis lage: Die Gerade steht nicht im Bild');
        if (!(a.gitter.punkte ?? []).some((p) => p.x === e.durch[0] && p.y === e.durch[1])) m.push('Nachweis lage: Der Punkt steht nicht im Bild');
        break;
      }
      default: m.push(`Nachweis der Art ${e.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}

export function pruefeFunktion8Aufgabe(a, fehlvorstellungen) {
  const m = formatMaengel(a, fehlvorstellungen);
  if (m.some((x) => /^Format/.test(x))) return m;
  m.push(...sprachMaengel(a));
  for (const b of [a.bild, a.format === 'gitter' ? { art: 'gitter', ...a.gitter } : null, ...(a.optionen ?? []).map((o) => o.bild)].filter(Boolean)) m.push(...bildMaengel(b, a.niveau).map((x) => `Bild: ${x}`));
  if ((a.optionen ?? []).some((o) => o.bild) && !(a.optionen ?? []).every((o) => o.bild)) m.push('Bildkarten: Jede Antwort braucht ein Bild');
  // Rechnungen ohne Variable im Auftrag stimmen, außer sie werden jemandem zugeschrieben oder sollen geprüft werden.
  for (const zeile of String(a.text).split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|Beurteile|Prüfe|Fehler/.test(z))) for (const gl of f8Gleichungen(zeile.replace(/\{\{\w+\}\}/g, '▢'))) if (!gl.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${gl.ganz}`);
  m.push(...nachweisMaengel(a));
  return m;
}
