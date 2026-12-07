// Prüfungen für Klasse 9, Kapitel 4 „Satz des Pythagoras“ (ADR 0081).
// Der Prüfer benutzt nichts aus den Erzeugern. Er misst die Bilder nach und rechnet jede Angabe selbst:
// - Figuren (Bildart „figur“) sind maßstabsgetreu: Alle Längen und alle Flächen mit Einheit passen zu einem Maßstab.
//   Ein Zeichen für den rechten Winkel steht nur an einem Winkel von 90°. Gesuchte Längen, Flächen und Umfänge werden gemessen.
// - Karogitter: Entfernungen zweier Punkte und Flächeninhalte (auch schräger Quadrate) werden aus den Koordinaten gerechnet.
// - Körper: Die Länge jeder Strecke wird aus den Maßen des Körpers gerechnet (Ecken, Mittelpunkte, Spitze).
// - Pythagoreische Zahlen und die Art eines Dreiecks (rechtwinklig, spitzwinklig, stumpfwinklig) werden nachgerechnet.
// - Runden: Die Lösung ist der genaue Wert, auf eine Stelle nach dem Komma gerundet. Bei „Runde erst am Ende“ gilt 0,1 daneben als richtig;
//   kein typischer Fehler liegt in dieser Toleranz.
// - Regeln der Fragerunde (2026-12-03): F mit Bild und ohne Anforderungsbereich III, F und G ohne Taschenrechner und mit Lösungen,
//   die ganz sind oder auf ,5 enden, Taschenrechner nur auf M und E, Fachwörter erst ab ihrer Stufe, Heftaufgaben nur auf M und E,
//   kein Kathetensatz, kein Höhensatz, kein Kegel, kein Volumen.
// tools/pruefe-pool.mjs ruft pruefePythagoras9Aufgabe für jede Aufgabe mit einem Lernziel 9.4.… auf.

import { wert, gleich, wertText, gleichungen, naeherung } from './wurzel9.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { eckigerKoerper } from '../src/schueler/koerperbilder.js';
import { figurBildMaengel, winkelMass } from './pruefe-dreiecke.mjs';
import { ohneUeberstrich, ueberstrichMaengel } from './ueberstrich.mjs';

export const istPythagoras9Lernziel = (id) => id.startsWith('9.4.');
// Gleichungen im Text für die allgemeine Prüfung: Einheiten und Gradzeichen fallen weg, dann wird genau gerechnet.
const ohneEinheiten = (t) => String(t ?? '').replace(/(\d)\s?(?:mm|cm|dm|km|m|Kästchen)(?:²|³)?(?![a-zäöüA-Z])/g, '$1').replace(/°/g, '');
export const pythagoras9Gleichungen = (text) => gleichungen(ohneEinheiten(text)).filter((g) => !g.unlesbar).map((g) => ({ ...g, groesse: true }));

const BILDER = ['figur', 'gitter', 'koerper'];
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
const flaeche = (E) => Math.abs(E.reduce((s, p, i) => s + det(p, E[(i + 1) % E.length]), 0)) / 2;
const runde = (x, st = 1) => Math.round(x * 10 ** st + 1e-7) / 10 ** st;

// ---------- Antworten ----------
function antworten(a, n) {
  if (n.luecke) return a.luecken?.[n.luecke] ? [lsgT(a.luecken[n.luecke])] : [];
  if (a.format === 'zahl' || a.format === 'term') return [String(a.loesung)];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => ohneEinheit(o.text));
  return [];
}
const falscheOptionen = (a, n) => (a.format === 'auswahl' && !n.luecke ? a.optionen.filter((o) => !o.richtig) : []);
// Passt die Antwort zum Sollwert? Genau, oder (bei Aufgaben mit Taschenrechner) auf eine Stelle gerundet.
const passt = (a, t, soll) => nah(zahl(t), soll, 0.002) || (a.taschenrechner && Math.abs(zahl(t) - runde(soll)) < 1e-9);

// ---------- Figur: Maßstab ----------
// Meter je Einheit der Figur aus allen Längen und Flächen mit Einheit; null, wenn nichts dasteht.
function figurMassstab(b) {
  const k = [];
  for (const m of b.masse ?? []) {
    if (m.frage) continue;
    const x = String(m.t).match(/^(?:[a-zA-Z]+ = )?(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
    if (!x) continue;
    const p = pt(b, m.a), q = pt(b, m.b);
    if (!p || !q) continue;
    k.push({ je: (Number(x[1].replace(',', '.')) * EINHEIT[x[2]]) / len(V(p, q)), einheit: x[2] });
  }
  for (const f of b.flaechen ?? []) {
    if (f.frage || !f.t) continue;
    const x = String(f.t).match(/^(\d+(?:,\d+)?) (mm|cm|dm|m|km)²$/);
    if (!x) continue;
    const E = f.ecken.map((n) => pt(b, n));
    if (E.some((p) => !p)) continue;
    k.push({ je: Math.sqrt(Number(x[1].replace(',', '.')) / flaeche(E)) * EINHEIT[x[2]], einheit: x[2] });
  }
  if (!k.length) return { je: null, einheit: null, m: [] };
  const m = k.some((x) => !nah(x.je, k[0].je, 0.015)) ? ['Figur: Die Längen und Flächen passen nicht zu einem gemeinsamen Maßstab'] : [];
  return { je: k[0].je, einheit: k[0].einheit, m };
}
// Länge der Strecke pq in der Einheit der Figur; ohne Maßstab gilt eine Einheit der Figur als eine Längeneinheit, wenn `roh` gesetzt ist.
function laenge(b, p, q) {
  const s = figurMassstab(b), P = pt(b, p), Q = pt(b, q);
  if (!s.je || !P || !Q) return NaN;
  return (len(V(P, Q)) * s.je) / EINHEIT[s.einheit];
}
function vieleckMass(b, ecken, was) {
  const s = figurMassstab(b), E = ecken.map((n) => pt(b, n));
  if (!s.je || E.some((p) => !p)) return NaN;
  const k = s.je / EINHEIT[s.einheit];
  return was === 'inhalt' ? flaeche(E) * k * k : E.reduce((u, p, i) => u + len(V(p, E[(i + 1) % E.length])), 0) * k;
}
const winkelBei = (b, [p, q, r]) => winkelMass(b, { s: p, a: q, b: r });
const gitterFigur = (a, n) => a.bild?.figuren?.find((f) => f.n === n)?.ecken ?? null;
// Punkte eines Körpers (Ecken, Spitze, Hilfspunkte) mit ihren Koordinaten.
function koerperPunkte(b) {
  const k = eckigerKoerper(b);
  if (!k) return null;
  const P = new Map(k.punkte);
  for (const [n, von] of Object.entries(b.hilfspunkte ?? {})) { const q = von.map((x) => P.get(x)); if (q.some((x) => !x)) return null; P.set(n, [0, 1, 2].map((i) => q.reduce((s, x) => s + x[i], 0) / q.length)); }
  return P;
}
const ARTEN = { recht: 'rechtwinklig', spitz: 'spitzwinklig', stumpf: 'stumpfwinklig' };
function artVon(z) {
  const [u, v, w] = [...z].sort((x, y) => x - y), d = u * u + v * v - w * w;
  return Math.abs(d) < 1e-9 ? 'recht' : d > 0 ? 'spitz' : 'stumpf';
}

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], b = a.bild, opts = a.optionen ?? [];
  const messen = (n, soll, was) => {
    if (!Number.isFinite(soll)) { m.push(`Nachweis ${n.art}: ${was} lässt sich nicht bestimmen`); return; }
    const ist = antworten(a, n);
    if (!ist.length && !['auswahl', 'tabelle', 'zuordnen'].includes(a.format)) m.push(`Nachweis ${n.art} ohne Lösung`);
    for (const t of ist) if (Number.isFinite(zahl(t)) && !passt(a, t, soll)) m.push(`Nachweis ${n.art}: ${was} ist ${soll.toFixed(3)}, nicht ${t}`);
    for (const o of falscheOptionen(a, n)) { const x = zahl(ohneEinheit(o.text)); if (Number.isFinite(x) && passt(a, x, soll)) m.push(`Nachweis ${n.art}: Die falsche Antwort „${o.text}“ hat den richtigen Wert`); }
  };
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const s = eingesetzt(z, a).split(/ = | ≈ /), rund = / ≈ /.test(z);
          if (s.length < 2) { m.push(`Nachweis rechnung: keine Gleichung: ${z}`); continue; }
          for (let i = 0; i + 1 < s.length; i++) {
            const l = wert(s[i]), r = wert(s[i + 1]);
            if (!l || !r) m.push(`Nachweis rechnung: ${eingesetzt(z, a)} lässt sich nicht nachrechnen`);
            else if (rund ? Math.abs(naeherung(l) - naeherung(r)) > 0.0501 : !gleich(l, r)) m.push(`Nachweis rechnung: ${eingesetzt(z, a)} stimmt nicht`);
          }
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
      case 'runden': {
        const w = wert(eingesetzt(n.term, a));
        if (!w) { m.push(`Nachweis runden: ${n.term} lässt sich nicht rechnen`); break; }
        const soll = runde(naeherung(w), n.stellen ?? 1), ist = antworten(a, n);
        if (!ist.length) m.push('Nachweis runden ohne Lösung');
        for (const t of ist) if (Math.abs(zahl(t) - soll) > 1e-9) m.push(`Nachweis runden: ${n.term} ist gerundet ${soll}, nicht ${t}`);
        for (const o of falscheOptionen(a, n)) if (Math.abs(zahl(ohneEinheit(o.text)) - soll) < 1e-9) m.push(`Nachweis runden: Die falsche Antwort „${o.text}“ hat den gerundeten Wert`);
        if (!a.taschenrechner) m.push('Nachweis runden: Gerundet wird nur mit Taschenrechner');
        break;
      }
      case 'dreieck': {
        if (b?.art !== 'figur') { m.push('Nachweis dreieck ohne Figur'); break; }
        if (n.ecken.some((e) => !pt(b, e))) { m.push('Nachweis dreieck: Ecke fehlt in der Figur'); break; }
        const [p, q, r] = n.ecken, w = { [p]: winkelBei(b, [p, q, r]), [q]: winkelBei(b, [q, p, r]), [r]: winkelBei(b, [r, p, q]) };
        const rechte = Object.keys(w).filter((e) => Math.abs(w[e] - 90) < 0.3);
        if (n.recht ? !(rechte.length === 1 && rechte[0] === n.recht) : rechte.length) m.push(`Nachweis dreieck: Der rechte Winkel liegt bei ${rechte.join(', ') || 'keiner Ecke'}, nicht bei ${n.recht ?? 'keiner Ecke'}`);
        break;
      }
      case 'mass': {
        if (b?.art !== 'figur') { m.push('Nachweis mass ohne Figur'); break; }
        messen(n, laenge(b, n.a, n.b), `${n.a}${n.b}`);
        const gefragt = (b.masse ?? []).find((x) => [x.a, x.b].sort().join() === [n.a, n.b].sort().join());
        if (gefragt && !gefragt.frage && !/Lies|aus dem Bild/.test(a.text)) m.push(`Nachweis mass: Die gesuchte Strecke ${n.a}${n.b} steht in der Figur schon da`);
        break;
      }
      case 'quadrat': case 'inhalt': case 'umfang':
        if (b?.art !== 'figur') { m.push(`Nachweis ${n.art} ohne Figur`); break; }
        messen(n, vieleckMass(b, n.ecken, n.art === 'umfang' ? 'umfang' : 'inhalt'), `${n.art === 'umfang' ? 'Der Umfang' : 'Der Flächeninhalt'} von ${n.ecken.join('')}`);
        break;
      case 'abstand': {
        const punkte = b?.art === 'gitter' ? (b.punkte ?? []).map((p) => [p.x, p.y]) : null;
        if (punkte && ![n.p, n.q].every((p) => punkte.some((x) => x[0] === p[0] && x[1] === p[1]))) m.push('Nachweis abstand: Die Punkte fehlen im Bild');
        messen(n, len(V(n.p, n.q)), `Die Entfernung von (${n.p.join('|')}) nach (${n.q.join('|')})`);
        break;
      }
      case 'gitterquadrat': {
        const E = gitterFigur(a, n.figur);
        if (!E) { m.push(`Nachweis gitterquadrat: Figur ${n.figur} fehlt`); break; }
        messen(n, flaeche(E), `Die Fläche von ${n.figur}`);
        break;
      }
      case 'koerper': {
        if (b?.art !== 'koerper') { m.push('Nachweis koerper ohne Körperbild'); break; }
        const P = koerperPunkte(b), p = P?.get(n.von), q = P?.get(n.bis);
        if (!p || !q) { m.push(`Nachweis koerper: ${n.von} oder ${n.bis} fehlt`); break; }
        messen(n, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), `${n.von}${n.bis}`);
        break;
      }
      case 'tripel': {
        const [u, v, w] = [...n.zahlen].sort((x, y) => x - y), ist = Math.abs(u * u + v * v - w * w) < 1e-9;
        if (ist !== Boolean(n.recht)) m.push(`Nachweis tripel: ${n.zahlen.join(', ')} ${ist ? 'passen' : 'passen nicht'} zu a² + b² = c²`);
        break;
      }
      case 'art': {
        const ist = artVon(n.zahlen), [u, v, w] = [...n.zahlen].sort((x, y) => x - y);
        if (u + v <= w) m.push(`Nachweis art: ${n.zahlen.join(', ')} ergeben kein Dreieck`);
        if (ist !== n.was) m.push(`Nachweis art: ${n.zahlen.join(', ')} ist ${ARTEN[ist]}, nicht ${ARTEN[n.was]}`);
        for (const p of a.paare ?? []) { const z = [...p.links.matchAll(/\d+(?:,\d+)?/g)].map((x) => zahl(x[0])); if (z.length === 3 && z.join() === n.zahlen.join() && p.rechts !== ARTEN[n.was]) m.push(`Nachweis art: ${p.links} gehört zu ${ARTEN[n.was]}`); }
        break;
      }
      case 'urteil': {
        const w = wert(n.term), stimmt = Boolean(w) && Boolean(wert(n.behauptet)) && gleich(wert(n.behauptet), w);
        if (!w) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        const soll = a.taschenrechner ? runde(naeherung(w)) : null;
        for (const o of opts) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== (stimmt || (soll != null && Math.abs(zahl(n.behauptet) - soll) < 1e-9))) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)(?: (?:mm|cm|dm|m|km|°|Kästchen)(?:²|³)?)?\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const v = wert(x[1]);
          if (!v) { m.push(`Nachweis urteil: „${o.text}“ nicht lesbar`); continue; }
          const trifft = gleich(v, w) || (soll != null && Math.abs(naeherung(v) - soll) < 1e-9);
          if ((trifft && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'aussagen': case 'paare': break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  // „Ja“ oder „Nein“ in der richtigen Antwort passt zum ersten Nachweis tripel.
  const t = (a.nachweis ?? []).find((n) => n.art === 'tripel'), r = opts.find((o) => o.richtig)?.text ?? '';
  if (t && /^(Ja|Nein)\b/.test(r) && /^Ja\b/.test(r) !== Boolean(t.recht)) m.push('Nachweis tripel: Die richtige Antwort passt nicht zu ja oder nein');
  // Die Art des Dreiecks als Antwort.
  const art = (a.nachweis ?? []).filter((n) => n.art === 'art');
  if (art.length === 1 && opts.length && opts.every((o) => Object.values(ARTEN).includes(o.text)) && r !== ARTEN[art[0].was]) m.push('Nachweis art: Die richtige Antwort nennt die falsche Art');
  return m;
}

// ---------- Format ----------
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was, toleranz) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => zahl(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl`);
    if (Math.abs(zahl(f.wert) - zahl(l.loesung)) <= (toleranz ?? 0) + 1e-9) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung oder liegt in ihrer Toleranz`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  if (a.format === 'zahl') { m.push(...fehlerMaengel(a, fv, 'Zahl', a.toleranz)); if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt'); }
  if (a.format === 'term') { if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format term: Die getippte Lösung wird nicht als richtig erkannt'); for (const f of a.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); const r = pruefeAntwort(a, String(f.wert)); if (r.richtig) m.push(`Format term: Der typische Fehler ${f.wert} gilt als richtig`); } }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`, a.luecken[n].toleranz));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((n) => [n, String(a.luecken[n].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
    // Toleranz: 0,1 daneben gilt als richtig, 0,2 daneben nicht.
    for (const n of namen) { const l = a.luecken?.[n]; if (!l?.toleranz) continue; const x = zahl(l.loesung), tipp = (d) => Object.fromEntries(namen.map((k) => [k, k === n ? String(runde(x + d)).replace('.', ',') : String(a.luecken[k].loesung)]));
      if (!pruefeAntwort(a, tipp(0.1)).richtig || pruefeAntwort(a, tipp(0.2)).richtig) m.push(`Lücke ${n}: Die Toleranz von 0,1 greift nicht richtig`); }
  }
  if (a.format === 'zahl' && a.toleranz) { const x = zahl(a.loesung), t = (d) => String(runde(x + d)).replace('.', ','); if (!pruefeAntwort(a, t(0.1)).richtig || !pruefeAntwort(a, t(-0.1)).richtig || pruefeAntwort(a, t(0.2)).richtig) m.push('Zahl: Die Toleranz von 0,1 greift nicht richtig'); }
  if (a.format === 'auswahl') for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen', 'term'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
const AB_M = /Kathetenquadrat|Hypotenusenquadrat|Umkehrung|[Pp]ythagoreisch|Raumdiagonale|spitzwinklig|stumpfwinklig|Seitenhöhe/;
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (/Kathetensatz|Höhensatz|Kegel|Volumen/.test(sicht)) m.push('Kathetensatz, Höhensatz, Kegel und Volumen gehören nicht in dieses Kapitel');
  if (['F', 'G'].includes(a.niveau) && AB_M.test(sicht)) m.push(`„${sicht.match(AB_M)[0]}“ steht erst ab M`);
  if (a.taschenrechner && !['M', 'E'].includes(a.niveau)) m.push('den Taschenrechner gibt es nur auf M und E');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz !== /Runde erst am Ende/.test(a.text)) m.push('die Toleranz von 0,1 und der Satz „Runde erst am Ende“ gehören zusammen');
  if (toleranz && !a.taschenrechner) m.push('eine Toleranz gibt es nur mit Taschenrechner');
  const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
  if (['F', 'G'].includes(a.niveau) && lsg.some((t) => !/^−?\d+$/.test(t) && !/^−?\d+,5$/.test(t))) m.push('auf F und G sind die Lösungen ganz oder enden auf ,5');
  if (a.niveau === 'F' && /\d,\d/.test(a.text) && !/\d,5 Kästchen/.test(a.text)) m.push('auf F gibt es keine Dezimalzahlen');
  if (['F', 'G'].includes(a.niveau) && /√/.test(sicht)) m.push('auf F und G steht kein Wurzelzeichen');
  if (a.niveau === 'F' && !a.bild) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild && !BILDER.includes(a.bild.art)) m.push(`Bild der Art ${a.bild.art} gibt es in diesem Kapitel nicht`);
  if (a.bild?.art === 'figur') {
    m.push(...figurBildMaengel(a.bild)); m.push(...figurMassstab(a.bild).m);
    for (const w of a.bild.winkel ?? []) if (w.wert === 90 && !w.frage && Math.abs(winkelMass(a.bild, w) - 90) > 0.3) m.push(`Figur: Das Zeichen für den rechten Winkel bei ${w.s} steht an einem Winkel von ${winkelMass(a.bild, w).toFixed(1)}°`);
  }
  if (a.bild?.art === 'gitter' && !(a.bild.b > 0 && a.bild.h > 0)) m.push('Gitterbild ohne Breite und Höhe (das Bild bliebe leer)');
  if (a.bild?.art === 'koerper') {
    const P = koerperPunkte(a.bild);
    if (!P) m.push('Körperbild: Punkte lassen sich nicht bestimmen');
    else {
      const d = (p, q) => Math.hypot(...[0, 1, 2].map((i) => P.get(p)[i] - P.get(q)[i]));
      for (const s of [...(a.bild.strecken ?? []), ...(a.bild.masse ?? [])]) {
        if (!P.get(s.von) || !P.get(s.bis)) { m.push(`Körperbild: ${s.von} oder ${s.bis} fehlt`); continue; }
        const x = String(s.t ?? '').match(/^(\d+(?:,\d+)?) (mm|cm|dm|m|km)$/);
        if (x && !s.frage && !nah(Number(x[1].replace(',', '.')), d(s.von, s.bis), 0.011)) m.push(`Körperbild: ${s.von}${s.bis} ist ${d(s.von, s.bis).toFixed(2)} lang, nicht ${s.t}`);
      }
      for (const w of a.bild.rechte ?? []) { const u = [0, 1, 2].map((i) => P.get(w.a)[i] - P.get(w.s)[i]), v = [0, 1, 2].map((i) => P.get(w.b)[i] - P.get(w.s)[i]); if (Math.abs(u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) > 1e-6) m.push(`Körperbild: Bei ${w.s} ist kein rechter Winkel`); }
    }
  }
  return m;
}

// Version 0.124 (ADR 0105): Der Prüfer rechnet mit dem Text ohne Überstrich; die Regel für den Strich prüft tools/ueberstrich.mjs.
export function pruefePythagoras9Aufgabe(gesetzt, fehlvorstellungen) {
  const a = ohneUeberstrich(gesetzt), m = [...ueberstrichMaengel(gesetzt)];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält|Zeile \d/.test(z))) for (const g of pythagoras9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  // Gleichungen in richtigen Antworten stimmen.
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of pythagoras9Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
