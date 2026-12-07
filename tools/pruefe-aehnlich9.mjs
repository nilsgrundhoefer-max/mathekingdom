// Prüfungen für Klasse 9, Kapitel 3 „Ähnlichkeit“ (ADR 0080).
// Der Prüfer benutzt nichts aus den Erzeugern. Er misst die Bilder nach und rechnet jede Angabe selbst:
// - Figuren (Bildart „figur“) sind maßstabsgetreu: Alle Längen mit Einheit passen zu einem Maßstab, auch in m, dm oder km.
//   Eine gesuchte Länge wird in der Figur gemessen und mit der Lösung verglichen, ebenso ein gesuchter Winkel.
// - Ähnlichkeit: Seitenverhältnisse und Winkel der genannten Vielecke werden gemessen; „Ja“ oder „Nein“ muss dazu passen.
// - Ähnlichkeitssätze: Aus den Angaben, die im Bild stehen, folgt WW, sss, sws oder keiner. Genau der passende ist richtig.
// - Strahlensatzfiguren: S, A, B und S, C, D liegen auf einer Linie; AC und BD sind genau dann parallel, wenn der Nachweis es sagt.
// - Karogitter: Bildpunkte einer Streckung, Faktor, Zentrum, Flächeninhalt in Kästchen, Breite und Höhe werden nachgerechnet;
//   die Lösung wird von der Eingabe als richtig erkannt, jeder typische Fehler mit seiner Fehlvorstellung.
// - Regeln der Fragerunde (2026-12-03): F mit Bild und ohne Anforderungsbereich III, keine Dezimalzahlen im Auftrag auf F,
//   Lösungen auf F und G ganz oder auf ,5, auf M höchstens eine Stelle nach dem Komma, Heftaufgaben nur auf M und E,
//   kein Taschenrechner und kein Satz des Pythagoras, Fachwörter erst ab ihrer Stufe.
// tools/pruefe-pool.mjs ruft pruefeAehnlich9Aufgabe für jede Aufgabe mit einem Lernziel 9.3.… auf.

import { wert, gleich, wertText, gleichungen, naeherung } from './wurzel9.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { pruefeGitter } from '../src/schueler/geo.js';
import { figurBildMaengel, winkelMass } from './pruefe-dreiecke.mjs';
import { ohneUeberstrich, ueberstrichMaengel } from './ueberstrich.mjs';

export const istAehnlich9Lernziel = (id) => id.startsWith('9.3.');
// Gleichungen im Text für die allgemeine Prüfung: Einheiten und Gradzeichen fallen weg, dann wird genau gerechnet.
const ohneEinheiten = (t) => String(t ?? '').replace(/(\d)\s?(?:mm|cm|dm|km|m)(?:²|³)?(?![a-zäöüA-Z])/g, '$1').replace(/°/g, '');
export const aehnlich9Gleichungen = (text) => gleichungen(ohneEinheiten(text)).filter((g) => !g.unlesbar).map((g) => ({ ...g, groesse: true }));

const BILDER = ['figur', 'gitter'];
const EINHEIT = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
const zahl = (t) => { if (typeof t === 'number') return t; const w = wert(String(t).trim()); return w ? naeherung(w) : NaN; };
const nah = (x, y, rel = 0.003) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= rel * Math.max(1, Math.abs(y)) + 1e-6;
const lsgT = (l) => String(l?.loesung ?? '');
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const ohneEinheit = (t) => String(t).replace(/\.$/, '').replace(/\s*(?:mm|cm|dm|km|m|°|Kästchen)(?:²|³)?$/, '').trim();
const V = (p, q) => [q[0] - p[0], q[1] - p[1]];
const len = (v) => Math.hypot(v[0], v[1]);
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const pt = (b, n) => b?.punkte?.find((p) => p.n === n)?.p ?? null;

// ---------- Antworten ----------
function antworten(a, n) {
  if (n.luecke) return a.luecken?.[n.luecke] ? [lsgT(a.luecken[n.luecke])] : [];
  if (a.format === 'zahl') return [String(a.loesung)];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => ohneEinheit(o.text));
  return [];
}
const falscheOptionen = (a, n) => (a.format === 'auswahl' && !n.luecke ? a.optionen.filter((o) => !o.richtig) : []);

// ---------- Figur: Maßstab ----------
// Meter je Einheit der Figur aus allen Maßen mit Einheit; null, wenn keines dasteht. Mängel, wenn sie nicht zusammenpassen.
function figurMassstab(b) {
  const k = [];
  for (const m of b.masse ?? []) {
    if (m.frage) continue;
    const x = String(m.t).match(/^(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
    if (!x) continue;
    const p = pt(b, m.a), q = pt(b, m.b);
    if (!p || !q) continue;
    k.push({ je: (Number(x[1].replace(',', '.')) * EINHEIT[x[2]]) / len(V(p, q)), einheit: x[2] });
  }
  if (!k.length) return { je: null, einheit: null, m: [] };
  const m = k.some((x) => !nah(x.je, k[0].je, 0.015)) ? ['Figur: Die Längen passen nicht zu einem gemeinsamen Maßstab'] : [];
  return { je: k[0].je, einheit: k[0].einheit, m };
}
// Länge der Strecke pq in der Einheit der Figur.
function laenge(b, p, q) {
  const s = figurMassstab(b), P = pt(b, p), Q = pt(b, q);
  if (!s.je || !P || !Q) return NaN;
  return (len(V(P, Q)) * s.je) / EINHEIT[s.einheit];
}
// Innenwinkel eines Vielecks (Namen in der Reihenfolge) an der Ecke i.
function innenwinkel(b, namen, i) {
  const n = namen.length;
  return winkelMass(b, { s: namen[i], a: namen[(i + n - 1) % n], b: namen[(i + 1) % n] });
}

// ---------- Gitter ----------
const gitterFigur = (a, n) => a.gitter?.figuren?.find((f) => f.n === n)?.ecken ?? a.bild?.figuren?.find((f) => f.n === n)?.ecken ?? null;
const pText = (pp) => pp.map(([x, y]) => `(${x}|${y})`).join(' ');
const pGleich = (p, q) => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
const mengeGleich = (A, B) => A.length === B.length && A.every((p) => B.some((q) => pGleich(p, q)));
const breite = (E) => Math.max(...E.map((p) => p[0])) - Math.min(...E.map((p) => p[0]));
const hoehe = (E) => Math.max(...E.map((p) => p[1])) - Math.min(...E.map((p) => p[1]));
const flaeche = (E) => Math.abs(E.reduce((s, p, i) => s + det(p, E[(i + 1) % E.length]), 0)) / 2;
// Ist G (Ecken in derselben Reihenfolge) die Figur F, mit dem Faktor k gestreckt und verschoben? k = null: irgendein Faktor.
function gestreckt(F, G, k) {
  if (!F || !G || F.length !== G.length) return null;
  const f = k ?? len(V(G[0], G[1])) / len(V(F[0], F[1]));
  return F.every((p, i) => nah(G[i][0] - G[0][0], f * (p[0] - F[0][0]), 1e-6) && nah(G[i][1] - G[0][1], f * (p[1] - F[0][1]), 1e-6)) ? f : null;
}
// Ähnlich mit irgendeiner Zuordnung der Ecken (Drehung, Spiegelung, Startecke)? Liefert den Faktor oder null.
function aehnlichVielecke(seiten1, winkel1, seiten2, winkel2) {
  const n = seiten1.length;
  if (seiten2.length !== n) return null;
  for (const umkehr of [false, true]) for (let s = 0; s < n; s++) {
    const idx = (i) => (umkehr ? (s - i + 2 * n) % n : (s + i) % n);
    const sIdx = (i) => (umkehr ? (s - i - 1 + 2 * n) % n : (s + i) % n);
    const k = seiten2[sIdx(0)] / seiten1[0];
    if (seiten1.every((x, i) => nah(seiten2[sIdx(i)], k * x, 0.006)) && winkel1.every((w, i) => Math.abs(winkel2[idx(i)] - w) < 0.6)) return k;
  }
  return null;
}
// Ähnlichkeit mit fester Zuordnung (Ecke i entspricht Ecke i). Liefert den Faktor oder null.
function aehnlichZugeordnet(seiten1, winkel1, seiten2, winkel2) {
  if (seiten1.length !== seiten2.length) return null;
  const k = seiten2[0] / seiten1[0];
  return seiten1.every((x, i) => nah(seiten2[i], k * x, 0.006)) && winkel1.every((w, i) => Math.abs(winkel2[i] - w) < 0.6) ? k : null;
}
function vieleck(a, f) {
  if (typeof f === 'string') {
    const E = gitterFigur(a, f);
    if (!E) return null;
    const ws = E.map((p, i) => { const q = E[(i + E.length - 1) % E.length], r = E[(i + 1) % E.length], u = V(p, q), v = V(p, r); return (Math.acos((u[0] * v[0] + u[1] * v[1]) / len(u) / len(v)) * 180) / Math.PI; });
    return { seiten: E.map((p, i) => len(V(p, E[(i + 1) % E.length]))), winkel: ws, fest: false };
  }
  const b = a.bild;
  if (b?.art !== 'figur' || f.some((n) => !pt(b, n))) return null;
  return { seiten: f.map((n, i) => len(V(pt(b, n), pt(b, f[(i + 1) % f.length])))), winkel: f.map((_, i) => innenwinkel(b, f, i)), fest: true };
}

// ---------- Ähnlichkeitssätze aus den Angaben im Bild ----------
function satzAusBild(b, t1, t2) {
  const winkelAngabe = (t, i) => (b.winkel ?? []).find((w) => w.s === t[i] && w.wert != null && !w.frage && [w.a, w.b].sort().join() === [t[(i + 1) % 3], t[(i + 2) % 3]].sort().join())?.wert ?? null;
  const seitenAngabe = (t, i) => { const m = (b.masse ?? []).find((x) => !x.frage && [x.a, x.b].sort().join() === [t[i], t[(i + 1) % 3]].sort().join()); return m ? zahl(String(m.t).replace(/ (mm|cm|dm|m|km)$/, '')) : null; };
  const voll = (t) => { const w = [0, 1, 2].map((i) => winkelAngabe(t, i)), da = w.filter((x) => x != null).length; if (da < 2) return null; const i = w.findIndex((x) => x == null); if (i >= 0) w[i] = 180 - w.reduce((s, x) => s + (x ?? 0), 0); return w; };
  const passt = [];
  const w1 = voll(t1), w2 = voll(t2);
  if (w1 && w2 && w1.every((x, i) => Math.abs(x - w2[i]) < 0.01)) passt.push('WW');
  const s1 = [0, 1, 2].map((i) => seitenAngabe(t1, i)), s2 = [0, 1, 2].map((i) => seitenAngabe(t2, i));
  if (s1.every((x) => x != null) && s2.every((x) => x != null) && s2.every((x, i) => nah(x / s1[i], s2[0] / s1[0], 1e-9))) passt.push('sss');
  for (let i = 0; i < 3; i++) {
    const j = (i + 2) % 3, a1 = winkelAngabe(t1, i), a2 = winkelAngabe(t2, i);
    if ([s1[i], s1[j], s2[i], s2[j], a1, a2].every((x) => x != null) && nah(s2[i] / s1[i], s2[j] / s1[j], 1e-9) && a1 === a2) { passt.push('sws'); break; }
  }
  return [...new Set(passt)];
}
const satzVonText = (t) => (/\bWW\b/.test(t) ? 'WW' : /\bsss\b/.test(t) ? 'sss' : /\bsws\b/.test(t) ? 'sws' : /nicht ähnlich/.test(t) ? 'keiner' : null);

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], b = a.bild, opts = a.optionen ?? [];
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const s = eingesetzt(z, a).split(' = ');
          if (s.length < 2) { m.push(`Nachweis rechnung: keine Gleichung: ${z}`); continue; }
          for (let i = 0; i + 1 < s.length; i++) { const l = wert(s[i]), r = wert(s[i + 1]); if (!l || !r) m.push(`Nachweis rechnung: ${eingesetzt(z, a)} lässt sich nicht nachrechnen`); else if (!gleich(l, r)) m.push(`Nachweis rechnung: ${eingesetzt(z, a)} stimmt nicht`); }
        }
        break;
      case 'wert': {
        const w = wert(eingesetzt(n.term, a));
        if (!w) { m.push(`Nachweis wert: ${n.term} lässt sich nicht rechnen`); break; }
        const ist = antworten(a, n);
        if (!ist.length) m.push('Nachweis wert ohne Lösung');
        for (const t of ist) { const x = wert(t); if (!x || !gleich(x, w)) m.push(`Nachweis wert: Die Lösung ${t} ist nicht ${wertText(w)} (${n.term})`); }
        for (const o of falscheOptionen(a, n)) { const x = wert(ohneEinheit(o.text)); if (x && gleich(x, w)) m.push(`Nachweis wert: Die falsche Antwort „${o.text}“ hat auch den Wert`); }
        break;
      }
      case 'mass': {
        if (b?.art !== 'figur') { m.push('Nachweis mass ohne Figur'); break; }
        const soll = laenge(b, n.a, n.b);
        if (!Number.isFinite(soll)) { m.push(`Nachweis mass: ${n.a}${n.b} lässt sich nicht messen (kein Maßstab)`); break; }
        const ist = antworten(a, n);
        if (!ist.length && a.format !== 'auswahl' && a.format !== 'tabelle') m.push('Nachweis mass ohne Lösung');
        for (const t of ist) if (!nah(zahl(t), soll)) m.push(`Nachweis mass: ${n.a}${n.b} ist in der Figur ${soll.toFixed(2)} lang, nicht ${t}`);
        for (const o of falscheOptionen(a, n)) if (nah(zahl(ohneEinheit(o.text)), soll)) m.push(`Nachweis mass: Die falsche Antwort „${o.text}“ hat die gemessene Länge`);
        const gefragt = (b.masse ?? []).find((x) => [x.a, x.b].sort().join() === [n.a, n.b].sort().join());
        if (gefragt && !gefragt.frage) m.push(`Nachweis mass: Die gesuchte Strecke ${n.a}${n.b} steht in der Figur schon da`);
        break;
      }
      case 'winkel': {
        if (b?.art !== 'figur') { m.push('Nachweis winkel ohne Figur'); break; }
        const soll = winkelMass(b, n);
        for (const t of antworten(a, n)) if (Math.abs(zahl(t) - soll) > 0.6) m.push(`Nachweis winkel: Der Winkel bei ${n.s} ist ${soll.toFixed(1)}°, nicht ${t}`);
        for (const o of falscheOptionen(a, n)) if (Math.abs(zahl(ohneEinheit(o.text)) - soll) <= 0.6) m.push(`Nachweis winkel: Die falsche Antwort „${o.text}“ nennt den Winkel`);
        break;
      }
      case 'gittermass': {
        const E = gitterFigur(a, n.figur);
        if (!E) { m.push(`Nachweis gittermass: Figur ${n.figur} fehlt`); break; }
        const soll = n.was === 'breite' ? breite(E) : hoehe(E);
        if (n.luecke && Number(lsgT(a.luecken?.[n.luecke])) !== soll) m.push(`Nachweis gittermass: ${n.figur} ist ${soll} Kästchen ${n.was === 'breite' ? 'breit' : 'hoch'}`);
        break;
      }
      case 'gitterflaeche': {
        const E = gitterFigur(a, n.figur);
        if (!E) { m.push(`Nachweis gitterflaeche: Figur ${n.figur} fehlt`); break; }
        if (Number(lsgT(a.luecken?.[n.luecke])) !== flaeche(E)) m.push(`Nachweis gitterflaeche: ${n.figur} hat ${flaeche(E)} Kästchen`);
        break;
      }
      case 'streckung': {
        const k = zahl(n.k), Z = n.zentrum, [A, A2] = n.anker ?? [];
        const bild = n.ecken.map((p) => (Z ? [Z[0] + k * (p[0] - Z[0]), Z[1] + k * (p[1] - Z[1])] : [A2[0] + k * (p[0] - A[0]), A2[1] + k * (p[1] - A[1])]));
        const soll = bild.filter((_, i) => !(n.gesetzt ?? []).includes(i));
        if (!mengeGleich(soll, a.loesung ?? [])) m.push(`Nachweis streckung: Die Bildpunkte sind ${pText(soll)}, nicht ${pText(a.loesung ?? [])}`);
        const punkte = (a.gitter?.punkte ?? []).map((p) => [p.x, p.y]);
        for (const i of n.gesetzt ?? []) if (!punkte.some((p) => pGleich(p, bild[i]))) m.push('Nachweis streckung: Der gesetzte Bildpunkt fehlt im Gitter');
        if (Z && !punkte.some((p) => pGleich(p, Z))) m.push('Nachweis streckung: Das Zentrum fehlt im Gitter');
        if (!(a.gitter?.figuren ?? []).some((f) => mengeGleich(f.ecken, n.ecken))) m.push('Nachweis streckung: Die Figur fehlt im Gitter');
        break;
      }
      case 'faktor': {
        const F = gitterFigur(a, n.von), G = gitterFigur(a, n.nach), ist = antworten(a, n);
        const k = n.k ?? (ist.length ? zahl(ist[0]) : null);
        if (!k || gestreckt(F, G, k) == null) m.push(`Nachweis faktor: ${n.nach} ist nicht ${n.von} mit dem Faktor ${k}`);
        break;
      }
      case 'figurwahl': {
        const F = gitterFigur(a, n.von), passt = n.kandidaten.filter((c) => gestreckt(F, gitterFigur(a, c), n.k ?? null) != null);
        if (passt.length !== 1 || passt[0] !== n.richtig) m.push(`Nachweis figurwahl: Ähnlich ist ${passt.join(', ') || 'keine'}, nicht ${n.richtig}`);
        for (const o of opts) { const nr = (o.text.match(/(\d+)$/) ?? [])[1]; if ((nr === n.richtig) !== o.richtig) m.push(`Nachweis figurwahl: „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'rechteckwahl':
        for (const o of opts) {
          const z = [...o.text.matchAll(/(\d+(?:,\d+)?) (?:cm|Kästchen)/g)].map((x) => zahl(x[1]));
          if (z.length !== 2) { m.push(`Nachweis rechteckwahl: „${o.text}“ nennt nicht zwei Seiten`); continue; }
          const aehnlich = nah(z[0] / n.l, z[1] / n.b, 1e-9) || nah(z[0] / n.b, z[1] / n.l, 1e-9);
          if (aehnlich !== o.richtig) m.push(`Nachweis rechteckwahl: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      case 'aehnlich': {
        const f1 = vieleck(a, n.f1), f2 = vieleck(a, n.f2);
        if (!f1 || !f2) { m.push('Nachweis aehnlich: Vieleck fehlt'); break; }
        const k = f1.fest ? aehnlichZugeordnet(f1.seiten, f1.winkel, f2.seiten, f2.winkel) : aehnlichVielecke(f1.seiten, f1.winkel, f2.seiten, f2.winkel);
        if ((k != null) !== Boolean(n.ja)) m.push(`Nachweis aehnlich: Die Figuren sind ${k != null ? '' : 'nicht '}ähnlich`);
        if (n.k != null && k != null && !nah(k, n.k, 0.006)) m.push(`Nachweis aehnlich: Der Faktor ist ${k.toFixed(3)}, nicht ${n.k}`);
        if (a.format === 'auswahl' && opts.some((o) => /^(Ja|Nein|Richtig|Falsch)\b/.test(o.text))) {
          const richtig = opts.find((o) => o.richtig)?.text ?? '';
          if (/^(Ja|Nein)\b/.test(richtig) && /^Ja\b/.test(richtig) !== Boolean(n.ja)) m.push('Nachweis aehnlich: Die richtige Antwort passt nicht zu ja oder nein');
        }
        break;
      }
      case 'satz': {
        if (b?.art !== 'figur') { m.push('Nachweis satz ohne Figur'); break; }
        const passt = satzAusBild(b, n.t1, n.t2), f1 = vieleck(a, n.t1), f2 = vieleck(a, n.t2);
        const aehnlich = f1 && f2 && aehnlichZugeordnet(f1.seiten, f1.winkel, f2.seiten, f2.winkel) != null;
        if (n.satz === 'keiner' ? passt.length : !(passt.length === 1 && passt[0] === n.satz)) m.push(`Nachweis satz: Aus den Angaben folgt ${passt.join(', ') || 'kein Satz'}, nicht ${n.satz}`);
        if (Boolean(aehnlich) !== (n.satz !== 'keiner')) m.push('Nachweis satz: Die gezeichneten Dreiecke sind ' + (aehnlich ? '' : 'nicht ') + 'ähnlich');
        for (const o of opts) { const s = satzVonText(o.text); if (s && (s === n.satz) !== o.richtig) m.push(`Nachweis satz: „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'winkelwahl': {
        const menge = (x, y) => [x, y, 180 - x - y].sort((p, q) => p - q).join();
        const soll = menge(...n.gegeben);
        for (const o of opts) { const z = o.text.match(/(\d+)° und (\d+)°/); if (!z) { m.push(`Nachweis winkelwahl: „${o.text}“ nennt keine zwei Winkel`); continue; } if ((menge(Number(z[1]), Number(z[2])) === soll) !== o.richtig) m.push(`Nachweis winkelwahl: „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'ecken': {
        if (b?.art !== 'figur') { m.push('Nachweis ecken ohne Figur'); break; }
        const w1 = n.t1.map((_, i) => innenwinkel(b, n.t1, i)), w2 = n.t2.map((_, i) => innenwinkel(b, n.t2, i));
        if (new Set(w1.map((x) => Math.round(x))).size !== 3) m.push('Nachweis ecken: Die Winkel sind nicht verschieden, die Zuordnung ist nicht eindeutig');
        for (const p of a.paare ?? []) {
          const l = p.links.replace(/^Ecke /, ''), r = p.rechts.replace(/^Ecke /, ''), i = n.t1.indexOf(l), j = n.t2.indexOf(r);
          if (i < 0 || j < 0 || Math.abs(w1[i] - w2[j]) > 0.6) m.push(`Nachweis ecken: ${p.links} und ${p.rechts} haben nicht denselben Winkel`);
        }
        break;
      }
      case 'strahlen': {
        if (b?.art !== 'figur') { m.push('Nachweis strahlen ohne Figur'); break; }
        const [S, A, B, C, D] = ['S', 'A', 'B', 'C', 'D'].map((x) => pt(b, x));
        if (![S, A, B, C, D].every(Boolean)) { m.push('Nachweis strahlen: Punkte fehlen'); break; }
        const kol = (p, q, r) => Math.abs(det(V(p, q), V(p, r))) < 0.004 * len(V(p, q)) * len(V(p, r));
        if (!kol(S, A, B) || !kol(S, C, D)) m.push('Nachweis strahlen: Die Punkte liegen nicht auf zwei Geraden durch S');
        const par = Math.abs(det(V(A, C), V(B, D))) < 0.004 * len(V(A, C)) * len(V(B, D));
        if (par !== Boolean(n.parallel)) m.push(`Nachweis strahlen: AC und BD sind ${par ? '' : 'nicht '}parallel`);
        const pfeile = (b.linien ?? []).filter((l) => l.par).map((l) => [l.a, l.b].sort().join());
        if (pfeile.length && !par) m.push('Nachweis strahlen: Pfeile für parallel an Strecken, die nicht parallel sind');
        if (n.parallel && !pfeile.length && !/parallel/.test(a.text) && a.niveau !== 'E') m.push('Nachweis strahlen: Weder Pfeile noch Text sagen, dass AC und BD parallel sind');
        { const r = opts.find((o) => o.richtig)?.text ?? ''; if (/^(Ja|Nein)\b/.test(r) && /^Ja\b/.test(r) !== par) m.push('Nachweis strahlen: Die richtige Antwort passt nicht zu parallel oder nicht parallel'); }
        break;
      }
      case 'bildpunkt': {
        const k = zahl(n.k), soll = [n.z[0] + k * (n.p[0] - n.z[0]), n.z[1] + k * (n.p[1] - n.z[1])];
        const ist = [zahl(lsgT(a.luecken?.[n.lx])), zahl(lsgT(a.luecken?.[n.ly]))];
        if (!nah(ist[0], soll[0]) || !nah(ist[1], soll[1])) m.push(`Nachweis bildpunkt: Der Bildpunkt ist (${soll.join('|')})`);
        break;
      }
      case 'zentrum': {
        const F = gitterFigur(a, n.von), G = gitterFigur(a, n.nach), Z = (a.loesung ?? [])[0];
        if (!F || !G || !Z || !F.every((p, i) => nah(G[i][0], Z[0] + n.k * (p[0] - Z[0])) && nah(G[i][1], Z[1] + n.k * (p[1] - Z[1])))) m.push('Nachweis zentrum: Der Punkt ist nicht das Zentrum der Streckung');
        break;
      }
      case 'urteil': {
        const w = wert(n.term), stimmt = Boolean(w) && gleich(wert(n.behauptet) ?? w, w) && Boolean(wert(n.behauptet));
        if (!w) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        for (const o of opts) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: (?:mm|cm|dm|m|km|°|cm²|m²))?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const v = wert(x[1]);
          if (!v) { m.push(`Nachweis urteil: „${o.text}“ nicht lesbar`); continue; }
          if ((gleich(v, w) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'satzpaare':
        for (const p of a.paare ?? []) {
          const z = [...p.links.matchAll(/\d+(?:,\d+)?/g)].map((x) => zahl(x[0]));
          let soll = null, ok = false;
          if (/α =/.test(p.links)) { soll = 'sws'; ok = z.length === 6 && nah(z[3] / z[0], z[4] / z[1], 1e-9) && z[2] === z[5]; }
          else if (/°/.test(p.links)) { soll = 'WW'; const mg = (x, y) => [x, y, 180 - x - y].sort((u, v) => u - v).join(); ok = z.length === 4 && mg(z[0], z[1]) === mg(z[2], z[3]); }
          else { soll = 'sss'; ok = z.length === 6 && [0, 1, 2].every((i) => nah(z[i + 3] / z[i], z[3] / z[0], 1e-9)); }
          if (p.rechts !== soll) m.push(`Nachweis satzpaare: ${p.links} gehört zu ${soll}`);
          if (!ok) m.push(`Nachweis satzpaare: ${p.links} ist nicht ähnlich`);
        }
        break;
      case 'menge': {
        const soll = n.terme.map((t) => wert(t)), ist = n.luecken.map((l) => wert(lsgT(a.luecken?.[l])));
        if (soll.some((w) => !w) || ist.some((w) => !w) || !soll.every((w) => ist.some((x) => gleich(x, w))) || !ist.every((w) => soll.some((x) => gleich(x, w)))) m.push(`Nachweis menge: In den Lücken stehen nicht ${n.terme.join(' und ')}`);
        break;
      }
      case 'aussagen': case 'paare': break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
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
    if (!loesungOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl`);
    if (nah(zahl(f.wert), zahl(l.loesung), 1e-9)) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  if (a.format === 'zahl') { m.push(...fehlerMaengel(a, fv, 'Zahl')); if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt'); }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((n) => [n, String(a.luecken[n].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  }
  if (a.format === 'gitter') {
    const g = a.gitter;
    if (!g || !(g.b >= 3 && g.b <= 18 && g.h >= 3 && g.h <= 14)) m.push('Format gitter: Gitter fehlt oder ist zu groß');
    const innen = (p) => p[0] >= 0 && p[1] >= 0 && p[0] <= g.b && p[1] <= g.h;
    for (const f of g?.figuren ?? []) if (!f.ecken.every(innen)) m.push(`Format gitter: Figur ${f.n ?? ''} ragt aus dem Gitter`);
    for (const p of g?.punkte ?? []) if (!innen([p.x, p.y])) m.push(`Format gitter: Punkt ${p.n} liegt außerhalb`);
    if (!(a.loesung ?? []).every((p) => Number.isInteger(p[0]) && Number.isInteger(p[1]) && innen(p))) m.push('Format gitter: Die Lösung liegt nicht auf Gitterpunkten im Gitter');
    if (!pruefeGitter(a, pText(a.loesung ?? [])).richtig) m.push('Format gitter: Die Lösung wird nicht als richtig erkannt');
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      const pp = f.punkte ?? [];
      if (new Set(pp.map(String)).size !== pp.length || !pp.every(innen)) m.push(`Format gitter: Der typische Fehler ${pText(pp)} lässt sich nicht eingeben (doppelter Punkt oder außerhalb)`);
      const r = pruefeGitter(a, pText(f.punkte ?? []));
      if (r.richtig || r.fehlvorstellung !== f.fehlvorstellung) m.push(`Format gitter: Der typische Fehler ${pText(f.punkte ?? [])} wird nicht mit ${f.fehlvorstellung} erkannt`);
    }
  }
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen', 'gitter'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
const AB_M = /Ähnlichkeitsfaktor|Ähnlichkeitssatz|Streckzentrum|Streckfaktor|zentrische[n]? Streckung|Strahlensatz|X-Figur/;
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (/Taschenrechner/.test(sicht)) m.push('in diesem Kapitel gibt es keinen Taschenrechner');
  if (/Pythagoras|Hypotenuse|Kathete/.test(sicht)) m.push('in diesem Kapitel gibt es keinen Satz des Pythagoras');
  if (['F', 'G'].includes(a.niveau) && AB_M.test(sicht)) m.push(`„${sicht.match(AB_M)[0]}“ steht erst ab M`);
  if (a.niveau !== 'E' && /Umkehrung/.test(sicht)) m.push('die Umkehrung des Strahlensatzes gibt es nur auf E');
  const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
  const stellen = (t) => (String(t).split(',')[1] ?? '').length;
  if (['F', 'G'].includes(a.niveau) && lsg.some((t) => !/^−?\d+$/.test(t) && !/^−?\d+,5$/.test(t))) m.push('auf F und G sind die Lösungen ganz oder enden auf ,5');
  if (a.niveau === 'F' && lsg.some((t) => /,/.test(t))) m.push('auf F sind die Lösungen ganze Zahlen');
  if (a.niveau === 'M' && lsg.some((t) => stellen(t) > 1)) m.push('auf M haben die Lösungen höchstens eine Stelle nach dem Komma');
  if (a.niveau === 'F' && /\d,\d/.test(a.text)) m.push('auf F gibt es keine Dezimalzahlen');
  if (a.niveau === 'F' && !(a.bild || a.format === 'gitter')) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild && !BILDER.includes(a.bild.art)) m.push(`Bild der Art ${a.bild.art} gibt es in diesem Kapitel nicht`);
  if (a.bild?.art === 'figur') { m.push(...figurBildMaengel(a.bild)); m.push(...figurMassstab(a.bild).m); }
  return m;
}

// Version 0.124 (ADR 0105): Der Prüfer rechnet mit dem Text ohne Überstrich; die Regel für den Strich prüft tools/ueberstrich.mjs.
export function pruefeAehnlich9Aufgabe(gesetzt, fehlvorstellungen) {
  const a = ohneUeberstrich(gesetzt), m = [...ueberstrichMaengel(gesetzt)];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält/.test(z))) for (const g of aehnlich9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  // Gleichungen in richtigen Antworten stimmen.
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of aehnlich9Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
