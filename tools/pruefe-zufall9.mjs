// Prüfungen für Klasse 9, Kapitel 8 „Zufall und Wahrscheinlichkeit“ (ADR 0085).
// Der Prüfer benutzt nichts aus den Erzeugern. Er rechnet jede Wahrscheinlichkeit genau mit Brüchen (BigInt) nach:
// - Rechner: Zahlen mit Komma, Bruchstrich ⁄ und /, + − · :, Klammern, ², ³ und „x %“ als x⁄100.
// - Gleichungen: „=“ stimmt genau, „≈“ auf die Stellen der rechten Seite.
// - Baumdiagramm (Bildart „baum“): An jedem Knoten ergeben die Äste zusammen 1 (leere Äste mit der Lösung ihrer Lücke), die Werte am Ende
//   sind die Produkte entlang der Pfade, markierte Pfade gibt es im Baum.
// - Nachweise: wert, pfad, anzahl, pfadzahl, rechnung, urteil, anteil, rueckfang, stufe, markiert, folgen, geraet, ast, astwert, quadrat,
//   fair, gegen, gegenpaare, haeufigkeit, gesamt, meiste, aussagen, paare, frei (Beschreibung in tools/aufgaben/9-8-gemeinsam.mjs und
//   tools/aufgaben/9-8-schaetzen.mjs).
// - Regeln der Fragerunde (2026-12-03): F mit Bild oder Tabelle und ohne Anforderungsbereich III; Taschenrechner nur auf M und E, gerundet nur
//   auf E (Toleranz 0,1 und „Runde …“ gehören zusammen); auf F und G Wahrscheinlichkeiten als gekürzter Bruch; „ohne Zurücklegen“ und Ā erst
//   ab M; P(…) erst ab G; nie Urne, Fakultät, Lotto, Binomialkoeffizient, „Pfadmultiplikationsregel“ oder ein Ereignis E; Heftaufgaben nur bei
//   Z1, P1, P2, N2 und S2 auf M und E, mit „Im Heft:“ und einem Kontrollwert als Lücke.
// tools/pruefe-pool.mjs ruft pruefeZufall9Aufgabe für jede Aufgabe mit einem Lernziel 9.8.… auf.

import { pruefeAntwort } from '../src/schueler/logik.js';

export const istZufall9Lernziel = (id) => id.startsWith('9.8.');

// ---------- Brüche ----------
const babs = (x) => (x < 0n ? -x : x);
const bggt = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a || 1n; };
const Q = (z, n = 1n) => { if (n === 0n) return null; if (n < 0n) { z = -z; n = -n; } const g = bggt(z, n); return { z: z / g, n: n / g }; };
const add = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n);
const sub = (a, b) => Q(a.z * b.n - b.z * a.n, a.n * b.n);
const mul = (a, b) => Q(a.z * b.z, a.n * b.n);
const div = (a, b) => (b.z === 0n ? null : Q(a.z * b.n, a.n * b.z));
const gleich = (a, b) => a && b && a.z === b.z && a.n === b.n;
const num = (a) => Number(a.z) / Number(a.n);
const EINS = Q(1n), NULL = Q(0n);
const ausInt = (k) => Q(BigInt(k));
// Zahl mit Komma als Bruch: „0,027“ → 27⁄1000.
function dezQ(t) {
  const m = String(t).trim().replace('−', '-').match(/^(-?)(\d+)(?:,(\d+))?$/);
  if (!m) return null;
  const nach = m[3] ?? '', z = BigInt(m[2] + nach) * (m[1] ? -1n : 1n);
  return Q(z, 10n ** BigInt(nach.length));
}

// ---------- Rechner ----------
const ohneEinheiten = (t) => String(t ?? '').replace(/(?<=[\d)])\s?(?:€|Euro|cm|m|kg|g)(?![A-Za-zäöüÄÖÜß²³])/g, '');
// Wert eines Terms als Bruch oder null.
export function rechneQ(term) {
  const s = ohneEinheiten(term).replace(/\s+/g, '');
  if (!s) return null;
  let i = 0;
  const zahl = () => { const m = s.slice(i).match(/^\d+(?:,\d+)?/); if (!m) return null; i += m[0].length; return dezQ(m[0]); };
  function atom() {
    if (s[i] === '(') { i++; const v = summe(); if (v == null || s[i] !== ')') return null; i++; return v; }
    return zahl();
  }
  function hinten(v) {
    while (v != null && i < s.length) {
      if (s[i] === '²') { v = mul(v, v); i++; } else if (s[i] === '³') { v = mul(mul(v, v), v); i++; } else if (s[i] === '%') { v = div(v, ausInt(100)); i++; } else break;
    }
    return v;
  }
  // Bruchstrich bindet am stärksten: „3⁄4“ ist eine Zahl.
  function bruch() {
    let v = hinten(atom());
    while (v != null && s[i] === '⁄') { i++; const w = hinten(atom()); if (w == null) return null; v = div(v, w); }
    return v;
  }
  function faktor() {
    if (s[i] === '−') { i++; const v = faktor(); return v == null ? null : mul(v, ausInt(-1)); }
    return bruch();
  }
  function produkt() {
    let v = faktor();
    while (v != null && i < s.length && (s[i] === '·' || s[i] === ':' || s[i] === '/')) { const op = s[i]; i++; const w = faktor(); if (w == null) return null; v = op === '·' ? mul(v, w) : div(v, w); }
    return v;
  }
  function summe() {
    let v = produkt();
    while (v != null && (s[i] === '+' || s[i] === '−')) { const op = s[i]; i++; const w = produkt(); if (w == null) return null; v = op === '+' ? add(v, w) : sub(v, w); }
    return v;
  }
  const v = summe();
  return v == null || i !== s.length ? null : v;
}
const ELEM = '(?:\\d+(?:,\\d+)?|[()²³⁄%]| [+−·:] |−| %)';
const HINTEN = new RegExp(`(?:${ELEM})+$`), VORN = new RegExp(`^(?:${ELEM})+`);
const stellen = (t) => { const m = String(t).trim().replace(/\s?%$/, '').match(/^−?\d+(?:,(\d+))?$/); return m ? (m[1] ?? '').length : null; };
// Alle Gleichungen eines Textes mit Zahlen auf beiden Seiten.
export function zufall9Gleichungen(text) {
  const aus = [];
  for (const zeile of ohneEinheiten(text).split(/\n|(?<=[.!?;]) (?=[A-ZÄÖÜ„])/)) {
    const teile = zeile.split(/ (=|≈) /);
    for (let k = 0; k + 2 < teile.length; k += 2) {
      const L0 = teile[k].replace(/\.$/, ''), rel = teile[k + 1], R0 = teile[k + 2].replace(/\.$/, '');
      let l = L0.match(HINTEN)?.[0] ?? '';
      const vorL = L0.slice(0, L0.length - l.length);
      let r = R0.match(VORN)?.[0] ?? '';
      const nachR = R0.slice(r.length);
      if (!/\d/.test(l) || !/\d/.test(r)) continue;
      if (/^ [+−·:] |^[⁄)²³%]/.test(l) || /[A-Za-zäöüÄÖÜßĀ(⁄▢_|]$/.test(vorL)) continue;
      if (/ [+−·:] $/.test(r) || /^(?: [+−·:] |[A-Za-zäöüÄÖÜßĀ▢_⁄(|])/.test(nachR)) continue;
      l = l.trim(); r = r.trim().replace(/[.,]$/, '');
      // Eine öffnende Klammer ohne schließende (oder umgekehrt) gehört zum Satz, nicht zur Rechnung.
      const offen = (t) => (t.match(/\(/g) ?? []).length - (t.match(/\)/g) ?? []).length;
      if (offen(l) || offen(r)) continue;
      const a = rechneQ(l), b = rechneQ(r);
      if (!a || !b) continue;
      let ok;
      if (rel === '=') ok = gleich(a, b);
      else { const st = stellen(r); ok = Math.abs(num(a) - num(b)) <= (st != null ? 0.5 * 10 ** -st : 1e-3 * Math.max(1, Math.abs(num(b)))) + 1e-9; }
      aus.push({ ganz: `${l} ${rel} ${r}`, ok, groesse: true });
    }
  }
  return aus;
}

// ---------- Hilfen ----------
const lsgT = (l) => String(l?.loesung ?? '');
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const FG = (a) => ['F', 'G'].includes(a.niveau);
const zahlenIn = (t) => [...String(t).matchAll(/\d+(?:,\d+)?/g)].map((x) => x[0]);
const richtige = (a) => (a.optionen ?? []).filter((o) => o.richtig);
// Lösung als Bruch: die ganze Aufgabe oder eine Lücke.
function loesungQ(a, luecke) {
  const t = luecke ? a.luecken?.[luecke]?.loesung : a.loesung;
  if (t == null) return null;
  return rechneQ(String(t).replace(/\s?%$/, ''));
}
const gerundet = (x, st) => Math.round(x * 10 ** st + 1e-9 * Math.sign(x)) / 10 ** st;
const textZahl = (x) => String(Number(x.toFixed(6))).replace('.', ',');
// Soll aus einem genauen Wert: als Prozent, mit Nenner, gerundet.
function soll(w, n) {
  let v = w;
  if (n.als === 'prozent') v = mul(v, ausInt(100));
  if (n.nenner) v = mul(v, ausInt(n.nenner));
  return v;
}
// Vergleicht die Lösung (Lücke oder Aufgabe) mit dem genauen Wert w. Bei Auswahl: die richtige Antwort.
function vergleiche(a, n, w, was) {
  if (!w) return [`${was}: lässt sich nicht rechnen`];
  const v = soll(w, n);
  if (a.format === 'auswahl' && !n.luecke) {
    const r = richtige(a);
    if (n.option) {
      const t = textZahl(n.rund != null ? gerundet(num(v), n.rund) : num(v));
      return r.some((o) => o.text.includes(t)) ? [] : [`${was}: Die richtige Antwort nennt ${t} nicht`];
    }
    const x = r.map((o) => rechneQ(o.text)).filter(Boolean);
    if (!x.length) return [`${was}: Die richtige Antwort ist keine Rechnung`];
    return x.some((y) => gleich(y, v)) ? [] : [`${was}: Die richtige Antwort hat nicht den Wert ${textZahl(num(v))}`];
  }
  const l = loesungQ(a, n.luecke);
  if (!l) return [`${was}: Die Lösung${n.luecke ? ` der Lücke ${n.luecke}` : ''} ist keine Zahl`];
  if (n.rund != null) return Math.abs(num(l) - gerundet(num(v), n.rund)) < 1e-9 ? [] : [`${was}: Die Lösung ${textZahl(num(l))} ist nicht ${textZahl(num(v))} gerundet`];
  return gleich(l, v) ? [] : [`${was}: Die Lösung ${textZahl(num(l))} ist nicht ${textZahl(num(v))}`];
}

// ---------- Baumdiagramm ----------
function astQ(p, a) {
  if (p == null) return null;
  if (typeof p === 'object') { const l = loesungQ(a, p.luecke); return l ? div(l, ausInt(p.nenner ?? 1)) : null; }
  return rechneQ(p);
}
// Alle Pfade: [{ namen, key, p (Bruch oder null), aeste }].
function pfadeIm(b, a) {
  const aus = [];
  const geh = (aeste, namen, p, kette) => { for (const x of aeste) { const q = astQ(x.p, a), np = p && q ? mul(p, q) : null; const k = [...kette, x];
    if (x.kinder) geh(x.kinder, [...namen, String(x.n)], np, k); else aus.push({ namen: [...namen, String(x.n)], key: [...namen, String(x.n)].join('-'), p: np, aeste: k }); } };
  geh(b.aeste ?? [], [], EINS, []);
  return aus;
}
function astAn(b, namen) {
  let aeste = b.aeste, x = null;
  for (const n of namen) { x = (aeste ?? []).find((y) => String(y.n) === String(n)); if (!x) return null; aeste = x.kinder; }
  return x;
}
export function baumMaengel(b, a) {
  const m = [];
  const geh = (aeste, ort) => {
    const mitP = aeste.filter((x) => x.p != null);
    if (mitP.length && mitP.length !== aeste.length) m.push(`Baum: Bei ${ort || 'der Wurzel'} haben nur einige Äste eine Wahrscheinlichkeit`);
    if (mitP.length === aeste.length && aeste.length) {
      const s = aeste.map((x) => astQ(x.p, a));
      if (s.some((x) => !x)) m.push(`Baum: Bei ${ort || 'der Wurzel'} lässt sich ein Ast nicht lesen`);
      else if (!gleich(s.reduce(add, NULL), EINS)) m.push(`Baum: Die Äste bei ${ort || 'der Wurzel'} ergeben zusammen nicht 1`);
    }
    if (new Set(aeste.map((x) => String(x.n))).size !== aeste.length) m.push(`Baum: Bei ${ort || 'der Wurzel'} heißen zwei Äste gleich`);
    for (const x of aeste) if (x.kinder) geh(x.kinder, `${ort ? `${ort}-` : ''}${x.n}`);
  };
  geh(b.aeste ?? [], '');
  const pf = pfadeIm(b, a), keys = new Set(pf.map((x) => x.key));
  for (const k of b.markiert ?? []) if (!keys.has(k)) m.push(`Baum: Der markierte Pfad ${k} fehlt`);
  for (const [k, w] of Object.entries(b.werte ?? {})) {
    const x = pf.find((y) => y.key === k);
    if (!x) { m.push(`Baum: Wert am Pfad ${k}, den es nicht gibt`); continue; }
    if (!x.p || !gleich(x.p, rechneQ(w))) m.push(`Baum: Der Wert ${w} am Pfad ${k} ist nicht das Produkt der Äste`);
  }
  return m;
}

// ---------- Ereignisse ----------
const ZAHLWORT = { kein: 0, keinmal: 0, ein: 1, eine: 1, einen: 1, einmal: 1, zwei: 2, zweimal: 2, drei: 3, dreimal: 3, vier: 4 };
const NAMEN = { Kopf: 'K', Zahl: 'Z', Rot: 'R', Blau: 'B', Treffer: 'T' };
const folgenVon = (namen, k) => (k === 0 ? [[]] : folgenVon(namen, k - 1).flatMap((f) => namen.map((n) => [...f, n])));
// Ereignis aus Wörtern für einen einstufigen Versuch mit Ergebnissen `alle` (Zahlen als Texte).
function mengeEinfach(t, alle) {
  t = t.trim();
  const zahl = (x) => Number(x), Z = alle.map(zahl);
  let m;
  if ((m = t.match(/^\{(.+)\}$/))) return new Set(m[1].split(/;\s*/));
  if ((m = t.match(/^keine (\d+)$/))) return new Set(alle.filter((x) => x !== m[1]));
  if ((m = t.match(/^(?:eine|genau) (\d+)$/))) return new Set([m[1]]);
  if (t === 'gerade Zahl') return new Set(alle.filter((x) => zahl(x) % 2 === 0));
  if (t === 'ungerade Zahl') return new Set(alle.filter((x) => zahl(x) % 2 === 1));
  if ((m = t.match(/^höchstens (\d+)$/))) return new Set(alle.filter((x) => zahl(x) <= zahl(m[1])));
  if ((m = t.match(/^mindestens (\d+)$/))) return new Set(alle.filter((x) => zahl(x) >= zahl(m[1])));
  if ((m = t.match(/^kleiner als (\d+)$/))) return new Set(alle.filter((x) => zahl(x) < zahl(m[1])));
  if ((m = t.match(/^größer als (\d+)$/))) return new Set(alle.filter((x) => zahl(x) > zahl(m[1])));
  return Z.length ? null : null;
}
// Ereignis aus Wörtern für mehrere Stufen: „mindestens einmal Kopf“, „zweimal das Gleiche“, „keinmal Kopf“.
function mengeStufen(t, namen, stufen) {
  const alle = folgenVon(namen, stufen), key = (f) => f.join('');
  t = t.trim();
  if (t === 'zweimal das Gleiche' || t === 'zweimal das gleiche') return new Set(alle.filter((f) => new Set(f).size === 1).map(key));
  const m = t.match(/^(genau |mindestens |höchstens )?(\w+) (\w+)$/);
  if (!m || ZAHLWORT[m[2]] == null || !NAMEN[m[3]]) return null;
  const k = ZAHLWORT[m[2]], n = NAMEN[m[3]], art = (m[1] ?? 'genau ').trim();
  const zaehl = (f) => f.filter((x) => x === n).length;
  return new Set(alle.filter((f) => (art === 'genau' ? zaehl(f) === k : art === 'mindestens' ? zaehl(f) >= k : zaehl(f) <= k)).map(key));
}
function mengeObjekt(o, namen, stufen) {
  const alle = folgenVon(namen, stufen), key = (f) => f.join('');
  const [art, [n, k]] = Object.entries(o)[0], zaehl = (f) => f.filter((x) => x === n).length;
  return new Set(alle.filter((f) => (art === 'genau' ? zaehl(f) === k : art === 'mindestens' ? zaehl(f) >= k : zaehl(f) <= k)).map(key));
}
const gleicheMenge = (a, b) => a && b && a.size === b.size && [...a].every((x) => b.has(x));
const gegenteil = (menge, alle) => new Set([...alle].filter((x) => !menge.has(x)));

// ---------- Bilder: Geräte zählen, Tabellen lesen ----------
function ergebnisse(b) {
  if (!b) return null;
  if (b.art === 'gluecksrad') return b.felder.length;
  if (b.art === 'wuerfel') return b.flaechen.length;
  if (b.art === 'urne') return b.kugeln.length;
  if (b.art === 'muenzen') return 2;
  return null;
}
// Anzahlen aus Tabelle (erste Spalte Name, zweite Spalte Anzahl) oder Säulendiagramm.
function anzahlen(a) {
  if (a.bild?.art === 'saeulen') return new Map(a.bild.saeulen.map((s) => [String(s.name), Number(s.wert)]));
  if (a.daten?.kopf?.length === 2 && a.daten.zeilen.every((z) => /^\d+$/.test(z[1]))) return new Map(a.daten.zeilen.map((z) => [String(z[0]), Number(z[1])]));
  return null;
}

// fremd: { pruefe(n, a) → Mängel oder null, rechnen: [Arten] } für Nachweise eines anderen Kapitels (Klasse 10 Kapitel 6, tools/pruefe-zufall10.mjs).
export function nachweisMaengel(a, fremd = null) {
  const m = [], b = a.bild?.art === 'baum' ? a.bild : null;
  const anz = (a.nachweis ?? []).filter((n) => n.art === 'anzahl');
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'wert': m.push(...vergleiche(a, n, rechneQ(n.term), `Nachweis wert (${n.term})`)); break;
      case 'pfad': {
        if (!b) { m.push('Nachweis pfad ohne Baum im Bild'); break; }
        const pf = pfadeIm(b, a), teile = n.pfade.map((k) => pf.find((x) => x.key === k));
        if (teile.some((x) => !x)) { m.push(`Nachweis pfad: Pfad ${n.pfade.find((k, i) => !teile[i])} fehlt im Baum`); break; }
        if (teile.some((x) => !x.p)) { m.push('Nachweis pfad: Ein Pfad hat keine Wahrscheinlichkeit'); break; }
        m.push(...vergleiche(a, n, teile.map((x) => x.p).reduce(add, NULL), `Nachweis pfad (${n.pfade.join(', ')})`));
        break;
      }
      case 'anzahl': {
        const p = n.faktoren.reduce((s, x) => s * x, 1);
        if (n.rueckwaerts != null) {
          if (p !== n.rueckwaerts) m.push(`Nachweis anzahl: Das Produkt ist ${p}, nicht ${n.rueckwaerts}`);
          if (String(a.loesung) !== String(n.faktoren.length)) m.push(`Nachweis anzahl: Die Lösung ist nicht ${n.faktoren.length} Faktoren`);
          break;
        }
        // Mit `tabelle`: Die Ergebnistabelle hat so viele Felder (Zeilen mal Spalten ohne die Kopfspalte).
        if (n.tabelle) { const t = a.tabelle, f = t ? t.zeilen.length * (t.kopf.length - 1) : 0; if (f !== p) m.push(`Nachweis anzahl: Die Tabelle hat ${f} Felder, nicht ${p}`); break; }
        if (n.blaetter) { if (!b) m.push('Nachweis anzahl: Baum fehlt'); else if (pfadeIm(b, a).length !== p) m.push(`Nachweis anzahl: Der Baum hat ${pfadeIm(b, a).length} Pfade, nicht ${p}`); }
        m.push(...vergleiche(a, n, ausInt(p), `Nachweis anzahl (${n.faktoren.join(' · ')})`));
        break;
      }
      case 'pfadzahl': {
        if (!b) { m.push('Nachweis pfadzahl ohne Baum'); break; }
        const keys = new Set(pfadeIm(b, a).map((x) => x.key));
        for (const k of n.pfade) if (!keys.has(k)) m.push(`Nachweis pfadzahl: Pfad ${k} fehlt im Baum`);
        m.push(...vergleiche(a, n, ausInt(new Set(n.pfade).size), 'Nachweis pfadzahl'));
        break;
      }
      case 'rechnung':
        for (const z of n.zeilen ?? []) {
          const g = zufall9Gleichungen(eingesetzt(z, a));
          if (!g.length) m.push(`Nachweis rechnung: „${z}“ lässt sich nicht rechnen`);
          for (const x of g) if (!x.ok) m.push(`Nachweis rechnung: ${x.ganz} stimmt nicht`);
        }
        break;
      case 'urteil': {
        const w = rechneQ(n.term), beh = rechneQ(n.behauptet);
        if (!w || !beh) { m.push(`Nachweis urteil: ${n.term} oder ${n.behauptet} lässt sich nicht rechnen`); break; }
        const stimmt = gleich(w, beh);
        for (const o of a.optionen ?? []) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig ist (.+?)\.$/);
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const y = rechneQ(x[1]);
          if (!y) { m.push(`Nachweis urteil: „${x[1]}“ lässt sich nicht lesen`); continue; }
          if ((gleich(y, w) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'anteil': m.push(...vergleiche(a, n, div(mul(ausInt(n.teil), ausInt(n.von)), ausInt(n.ganz)), `Nachweis anteil (${n.teil} von ${n.ganz} auf ${n.von})`)); break;
      case 'rueckfang': m.push(...vergleiche(a, n, div(mul(ausInt(n.markiert), ausInt(n.fang)), ausInt(n.darin)), `Nachweis rueckfang (${n.markiert} · ${n.fang} : ${n.darin})`)); break;
      case 'stufe': {
        if (!b) { m.push('Nachweis stufe ohne Baum'); break; }
        let ebene = [b.aeste];
        for (let s = 1; s < n.stufe; s++) ebene = ebene.flatMap((ae) => ae.map((x) => x.kinder ?? []));
        const zahl = new Set(ebene.map((ae) => ae.length));
        if (zahl.size !== 1) { m.push(`Nachweis stufe: Auf Stufe ${n.stufe} sind die Äste ungleich viele`); break; }
        m.push(...vergleiche(a, n, ausInt([...zahl][0]), `Nachweis stufe ${n.stufe}`));
        break;
      }
      case 'markiert': {
        const k = n.antwort.join('-');
        if (!b || (b.markiert ?? []).length !== 1 || b.markiert[0] !== k) m.push(`Nachweis markiert: Im Baum ist nicht genau der Pfad ${k} markiert`);
        if (!richtige(a).some((o) => o.text === n.antwort.join(' und '))) m.push('Nachweis markiert: Die richtige Antwort nennt den Pfad nicht');
        break;
      }
      case 'folgen': {
        const alle = folgenVon(n.namen, n.stufen).map((f) => f.join(''));
        if (n.liste != null) {
          if (n.liste !== alle.join(', ')) m.push(`Nachweis folgen: Die Liste ist nicht ${alle.join(', ')}`);
          if (!richtige(a).some((o) => o.text === n.liste)) m.push('Nachweis folgen: Die richtige Antwort ist nicht die Liste');
          break;
        }
        const mind = mengeObjekt({ mindestens: n.mindestens }, n.namen, n.stufen);
        if (n.ohne != null) {
          const rest = gegenteil(mind, alle);
          if (rest.size !== 1 || !rest.has(n.ohne)) m.push(`Nachweis folgen: ${n.ohne} ist nicht das einzige Ergebnis außerhalb`);
          if (!richtige(a).some((o) => o.text === n.ohne)) m.push('Nachweis folgen: Die richtige Antwort ist nicht das Ergebnis außerhalb');
          for (const o of (a.optionen ?? []).filter((x) => !x.richtig)) if (!mind.has(o.text)) m.push(`Nachweis folgen: „${o.text}“ gehört auch nicht dazu`);
          break;
        }
        m.push(...vergleiche(a, n, ausInt(mind.size), 'Nachweis folgen'));
        break;
      }
      case 'geraet': {
        const g = ergebnisse(a.bild?.art === 'bildpaar' ? a.bild.bilder?.[n.welches]?.bild : null);
        if (g == null) { m.push(`Nachweis geraet: Gerät ${n.welches} fehlt im Bild`); break; }
        if (n.luecke) m.push(...vergleiche(a, n, ausInt(g), `Nachweis geraet ${n.welches}`));
        else if (!anz.some((x) => x.faktoren[n.welches] === g)) m.push(`Nachweis geraet: Gerät ${n.welches} hat ${g} Ergebnisse, kein Nachweis anzahl rechnet damit`);
        break;
      }
      case 'ast': {
        if (!b) { m.push('Nachweis ast ohne Baum'); break; }
        const hat = pfadeIm(b, a).some((x) => x.aeste.some((y) => typeof y.p === 'object' && y.p?.luecke === n.luecke));
        if (!hat) m.push(`Nachweis ast: Kein Ast trägt die Lücke ${n.luecke}`);
        break; // Die Summe 1 an jedem Knoten prüft baumMaengel mit der Lösung der Lücke.
      }
      case 'astwert': {
        const x = b && astAn(b, n.pfad), z = typeof x?.p === 'string' ? x.p.match(/^(\d+)⁄\d+$/) : null;
        if (!z) { m.push(`Nachweis astwert: Ast ${n.pfad.join('-')} ohne Bruch`); break; }
        if (lsgT(a.luecken?.[n.luecke]) !== z[1]) m.push(`Nachweis astwert: Lücke ${n.luecke} ist nicht ${z[1]}`);
        break;
      }
      case 'quadrat': { const l = loesungQ(a); if (!l || !gleich(mul(l, l), rechneQ(n.von))) m.push(`Nachweis quadrat: Das Quadrat der Lösung ist nicht ${n.von}`); break; }
      case 'fair': {
        const x = rechneQ(n.a), y = rechneQ(n.b);
        if (!x || !y) { m.push('Nachweis fair: lässt sich nicht rechnen'); break; }
        if (!gleich(add(x, y), EINS)) m.push('Nachweis fair: Die beiden Wahrscheinlichkeiten ergeben nicht 1');
        const r = richtige(a).map((o) => o.text).join(' ');
        if (gleich(x, y) ? !/^Fair\./.test(r) : !(r.startsWith('Nicht fair') && r.includes(n.namen[num(x) > num(y) ? 0 : 1]))) m.push('Nachweis fair: Die richtige Antwort passt nicht');
        break;
      }
      case 'gegen': {
        const r = richtige(a);
        if (n.alle) {
          const A = new Set(n.a), soll = gegenteil(A, n.alle), ist = mengeEinfach(n.richtig, n.alle);
          if (!gleicheMenge(soll, ist)) m.push(`Nachweis gegen: „${n.richtig}“ ist nicht das Gegenereignis`);
          if (!r.some((o) => o.text === n.richtig || o.text.includes(`„${n.richtig}“`))) m.push('Nachweis gegen: Die richtige Antwort nennt das Gegenereignis nicht');
          for (const o of (a.optionen ?? []).filter((x) => !x.richtig)) { const w = mengeEinfach(o.text, n.alle); if (w && gleicheMenge(w, soll)) m.push(`Nachweis gegen: „${o.text}“ ist auch das Gegenereignis`); }
        } else {
          const alle = new Set(folgenVon(n.namen, n.stufen).map((f) => f.join(''))), soll = gegenteil(mengeObjekt(n.a, n.namen, n.stufen), alle);
          if (!gleicheMenge(soll, mengeObjekt(n.richtig, n.namen, n.stufen))) m.push('Nachweis gegen: Die richtige Beschreibung ist nicht das Gegenereignis');
          for (const o of a.optionen ?? []) { const w = mengeStufen(o.text, n.namen, n.stufen); if (w && gleicheMenge(w, soll) !== o.richtig) m.push(`Nachweis gegen: „${o.text}“ ist falsch eingestuft`); }
        }
        break;
      }
      case 'gegenpaare':
        for (const p of a.paare ?? []) {
          const lies = (t) => (n.alle ? mengeEinfach(t, n.alle) : mengeStufen(t, n.namen, n.stufen));
          const alle = n.alle ? new Set(n.alle) : new Set(folgenVon(n.namen, n.stufen).map((f) => f.join('')));
          const x = lies(p.links), y = lies(p.rechts);
          if (!x || !y) m.push(`Nachweis gegenpaare: „${p.links}“ oder „${p.rechts}“ lässt sich nicht lesen`);
          else if (!gleicheMenge(gegenteil(x, alle), y)) m.push(`Nachweis gegenpaare: „${p.rechts}“ ist nicht das Gegenereignis von „${p.links}“`);
        }
        break;
      case 'haeufigkeit': {
        const t = anzahlen(a);
        if (!t || !t.has(n.name)) { m.push(`Nachweis haeufigkeit: ${n.name} fehlt in Tabelle oder Diagramm`); break; }
        m.push(...vergleiche(a, n, Q(BigInt(t.get(n.name)), BigInt([...t.values()].reduce((s, x) => s + x, 0))), `Nachweis haeufigkeit (${n.name})`));
        break;
      }
      case 'gesamt': {
        const t = anzahlen(a);
        if (!t) { m.push('Nachweis gesamt ohne Tabelle oder Diagramm'); break; }
        m.push(...vergleiche(a, n, ausInt([...t.values()].reduce((s, x) => s + x, 0)), 'Nachweis gesamt'));
        break;
      }
      case 'meiste': {
        const d = a.daten, i = d?.kopf.indexOf(n.spalte), j = n.wert ? d?.kopf.indexOf(n.wert) : 0;
        if (!d || i < 0 || j < 0) { m.push(`Nachweis meiste: Spalte ${n.spalte} fehlt`); break; }
        const werte = d.zeilen.map((z) => Number(String(z[i]).replace(',', '.'))), max = Math.max(...werte);
        if (werte.filter((x) => x === max).length !== 1) { m.push('Nachweis meiste: Der größte Wert ist nicht eindeutig'); break; }
        const ziel = d.zeilen[werte.indexOf(max)][j];
        if (!richtige(a).some((o) => o.text === ziel)) m.push(`Nachweis meiste: Die richtige Antwort ist nicht ${ziel}`);
        if ((a.optionen ?? []).some((o) => !o.richtig && o.text === ziel)) m.push('Nachweis meiste: Eine falsche Antwort ist die richtige Zeile');
        break;
      }
      case 'paare': break;
      case 'aussagen': if (a.format !== 'auswahl' || !a.mehrfach) m.push('Nachweis aussagen ohne Mehrfachauswahl'); break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: { const r = fremd?.pruefe(n, a); if (r) m.push(...r); else m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`); }
    }
  }
  if (a.format === 'zuordnen' && !(a.nachweis ?? []).some((n) => ['paare', 'frei', 'gegenpaare'].includes(n.art))) m.push('Zuordnen ohne Nachweis paare, gegenpaare oder frei');
  // Jede Lücke und jede Lösung ist durch einen Nachweis gedeckt.
  const gedeckt = new Set((a.nachweis ?? []).flatMap((n) => (n.art === 'rechnung' ? (n.zeilen ?? []).flatMap((z) => [...z.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1])) : n.luecke ? [n.luecke] : [])));
  for (const name of Object.keys(a.luecken ?? {})) if (!gedeckt.has(name)) m.push(`Lücke ${name} ist durch keinen Nachweis gedeckt`);
  const RECHNEN = ['wert', 'pfad', 'anzahl', 'pfadzahl', 'anteil', 'rueckfang', 'quadrat', 'folgen', 'haeufigkeit', 'gesamt', ...(fremd?.rechnen ?? [])];
  if (['zahl', 'bruch'].includes(a.format) && !(a.nachweis ?? []).some((n) => (RECHNEN.includes(n.art) && !n.luecke) || (n.art === 'rechnung' && n.zeilen.some((z) => { const r = rechneQ(z.split(/ [=≈] /).pop()), l = loesungQ(a); return r && l && gleich(r, l); }))))
    m.push('Die Lösung ist durch keinen Nachweis gedeckt');
  return m;
}

// ---------- Format ----------
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
const r1 = (x) => Math.round(x * 10 + 1e-7) / 10;
function fehlerMaengel(l, fv, was, o = {}) {
  const m = [], zahl = (t) => num(dezQ(t) ?? Q(0n));
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => String(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert) || (zahl(f.wert) < 0 && !o.negativ)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl oder negativ`);
    else if (Math.abs(zahl(f.wert) - zahl(l.loesung)) <= (l.toleranz ?? 0) + 1e-9) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung oder liegt in ihrer Toleranz`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
const BRUCH = /^(\d+)⁄(\d+)$|^\d+$/;
// o.negativ: Lösungen und typische Fehler dürfen negativ sein (Erwartungswert in Klasse 10).
export function formatMaengel(a, fv, o = {}) {
  const m = [], komma = (x) => String(x).replace('.', ',');
  if (a.format === 'bruch') {
    const l = rechneQ(a.loesung);
    if (!BRUCH.test(a.loesung) || !l) m.push(`Bruch: Die Lösung ${a.loesung} ist kein Bruch`);
    else if (String(a.loesung) !== (l.n === 1n ? String(l.z) : `${l.z}⁄${l.n}`)) m.push(`Bruch: Die Lösung ${a.loesung} ist nicht gekürzt`);
    if (!a.gekuerzt) m.push('Bruch: Die Lösung verlangt einen gekürzten Bruch (gekuerzt)');
    if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    for (const f of a.typischeFehler ?? []) {
      const w = rechneQ(f.wert);
      if (!BRUCH.test(f.wert) || !w) m.push(`Bruch: typischer Fehler ${f.wert} ist kein Bruch`);
      else if (gleich(w, l)) m.push(`Bruch: typischer Fehler ${f.wert} hat den Wert der Lösung`);
      if (pruefeAntwort(a, String(f.wert)).richtig) m.push(`Format: Der typische Fehler ${f.wert} gilt als richtig`);
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
    }
    // Ungekürzt ist „fast richtig“ (die App bittet ums Kürzen und zählt keinen Versuch).
    if (l && l.n > 1n) { const u = `${l.z * 2n}⁄${l.n * 2n}`, r = pruefeAntwort(a, u); if (r.richtig || r.nachbessern !== 'kuerzen') m.push('Bruch: Ungekürzt gilt nicht als „fast richtig“'); }
  }
  if (a.format === 'zahl') {
    m.push(...fehlerMaengel(a, fv, 'Zahl', o));
    if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    for (const f of a.typischeFehler ?? []) if (pruefeAntwort(a, String(f.wert)).richtig) m.push(`Format: Der typische Fehler ${f.wert} gilt als richtig`);
    if (a.toleranz) { const x = num(dezQ(a.loesung) ?? Q(0n)), t = (d) => komma(r1(x + d)); if (!pruefeAntwort(a, t(0.1)).richtig || !pruefeAntwort(a, t(-0.1)).richtig || pruefeAntwort(a, t(0.3)).richtig) m.push('Zahl: Die Toleranz von 0,1 greift nicht richtig'); }
  }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`, o));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    if (namen.every((n) => a.luecken?.[n]) && !pruefeAntwort(a, Object.fromEntries(namen.map((k) => [k, String(a.luecken[k].loesung)]))).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  }
  if (a.format === 'auswahl') for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
  if (!['zahl', 'bruch', 'luecken', 'tabelle', 'auswahl', 'zuordnen'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
const HEFT = ['Z1', 'P1', 'P2', 'N2', 'S2'];
function regelMaengel(a) {
  const m = [], stufe = ['F', 'G', 'M', 'E'].indexOf(a.niveau);
  const alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Urne/.test(sicht)) m.push('das Gefäß heißt Beutel, Schale oder Kiste, nie Urne');
  if (/\d!|Fakultät|Binomial|Lotto/.test(sicht)) m.push('keine Fakultät, kein Binomialkoeffizient, kein Lotto');
  if (/Pfadmultiplikationsregel|Pfadadditionsregel/.test(sicht)) m.push('die Regeln heißen Produktregel und Summenregel');
  if (/P\(E\)|Ereignis E\b/.test(sicht)) m.push('Ereignisse heißen A und B, nie E');
  if (/€|Euro|Einsatz/.test(sicht)) m.push('kein Glücksspiel um Geld');
  if (stufe === 0 && /P\(/.test(sicht)) m.push('die Schreibweise P(…) gibt es erst ab G');
  if (stufe <= 1 && /Ā/.test(sicht)) m.push('die Schreibweise Ā gibt es erst ab M');
  if (stufe <= 1 && /ohne Zurücklegen/.test(sicht)) m.push('„ohne Zurücklegen“ gibt es erst ab M');
  if (stufe === 0 && /Produktregel|Summenregel|Pfadregel/.test(sicht)) m.push('die Wörter Produktregel und Summenregel gibt es erst ab G');
  const kurz = a.lernziel.split('-')[1];
  if (a.heftaufgabe && !(HEFT.includes(kurz) && stufe >= 2)) m.push(`Heftaufgaben gibt es bei ${kurz} nicht auf ${a.niveau}`);
  if (a.heftaufgabe && (!/^Im Heft:/.test(a.text) || !/Kontrollwert/.test(a.text) || a.format !== 'luecken')) m.push('eine Heftaufgabe beginnt mit „Im Heft:“ und hat einen Kontrollwert als Lücke');
  if (a.taschenrechner && stufe <= 1) m.push('den Taschenrechner gibt es nur auf M und E');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && stufe < 3) m.push('gerundet wird nur auf E');
  if (toleranz !== /Runde/.test(a.text)) m.push('die Toleranz von 0,1 und der Auftrag „Runde …“ gehören zusammen');
  // F und G: Wahrscheinlichkeiten als gekürzter Bruch, keine Dezimalzahl als Lösung.
  if (stufe <= 1) {
    const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
    if (lsg.some((t) => /,\d{3,}$/.test(t))) m.push('auf F und G haben die Lösungen höchstens zwei Stellen nach dem Komma');
    if (a.format === 'zahl' && /Wahrscheinlichkeit/.test(a.text) && /,/.test(String(a.loesung))) m.push('auf F und G ist eine Wahrscheinlichkeit ein Bruch');
  }
  if (stufe === 0 && !a.bild && !a.daten && !(a.optionen ?? []).some((o) => o.bild)) m.push('auf F braucht jede Aufgabe ein Bild oder eine Tabelle');
  if (stufe === 0 && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild?.art === 'baum') m.push(...baumMaengel(a.bild, a));
  return m;
}

// Für tools/pruefe-zufall10.mjs: der Bruchrechner und die Vergleiche dieses Prüfers.
export const zufall9Werkzeug = { Q, add, sub, mul, div, gleich, num, EINS, NULL, ausInt, dezQ, loesungQ, vergleiche, richtige, eingesetzt, pfadeIm, textZahl, gerundet };

export function pruefeZufall9Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt/.test(z))) for (const g of zufall9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of richtige(a)) for (const g of zufall9Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
