// Prüfungen für Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079).
// Der Prüfer löst jede Gleichung unabhängig vom Erzeuger und rechnet genau (tools/wurzel9.mjs, Brüche aus großen ganzen Zahlen und
// Wurzeln aus quadratfreien Zahlen). Er liest die Nachweise der Erzeuger (Liste in tools/aufgaben/9-2-gemeinsam.mjs) und prüft:
// - quadratische Gleichungen: Vorzahlen aus dem Text, Diskriminante, Lösungen; jede Lösung wird in die Gleichung eingesetzt;
// - Bruchgleichungen: die verbotenen Zahlen, die Gleichung nach dem Multiplizieren (an vielen Stellen verglichen), die Lösungen ohne
//   die verbotenen Zahlen; Wurzelgleichungen: jede Lösung der quadrierten Gleichung in der Ausgangsgleichung (Scheinlösungen);
//   bei beiden sucht er zusätzlich alle ganzen und halben Zahlen von −60 bis 60 ab, ob eine Lösung fehlt;
// - die Eingabe: Die Lösung wird so, wie sie dasteht, als richtig erkannt, jeder typische Fehler mit seiner Fehlvorstellung;
// - die Regeln der Fragerunde: F mit Bild oder Tabelle und ohne Anforderungsbereich III, ganze Zahlen als Lösungen auf F und G,
//   Wurzeln in Lösungen nur auf E, Heftaufgaben nur auf M und E, kein L = {…}, kein Taschenrechner, ℚ ab M, ℝ nur auf E.
// tools/pruefe-pool.mjs ruft pruefeQuadrat9Aufgabe für jede Aufgabe mit einem Lernziel 9.2.… auf.

import { wert, gleich, naeherung, R, wertText, zahlWert, gleichungen } from './wurzel9.mjs';
import { liesTerm, polynom, gleichwertig, pruefeTerm } from '../src/schueler/term.js';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { musterLoesungen } from '../src/schueler/quadrat.js';

export const istQuadrat9Lernziel = (id) => id.startsWith('9.2.');
// Gleichungen im Text für die allgemeine Prüfung: nur Rechnungen ohne Variable, genau gerechnet. „x₁ = 3“ ist keine Rechnung.
export const quadrat9Gleichungen = (text) => gleichungen(String(text ?? '').replace(/\{([^{}⁄]+)⁄([^{}]+)\}/g, 'Bruchterm').replace(/([a-zA-Z])[₁₂]/g, '$1a')).filter((g) => !g.unlesbar).map((g) => ({ ...g, groesse: true }));

const BILDER = ['rechtecke', 'quadrattafel', 'termfeld', 'gleichungswaage', 'leiter'];
const ANZAHL = [/^Keine Lösung/i, /^Genau eine Lösung|^Eine Lösung/i, /^Zwei Lösungen/i];

// ---------- Rechnen ----------
// Gestapelte Brüche werden zu Geteiltaufgaben: {12⁄x−2} wird (12) : (x−2).
export const flach = (text) => String(text).replace(/\{([^{}⁄]+)⁄([^{}]+)\}/g, '(($1) : ($2))');
const einsetzen = (text, v, x) => flach(text).replace(new RegExp(`(?<![a-zA-Z])${v}(?![a-zA-Z])`, 'g'), `(${x})`);
export const wertBei = (text, v, x) => wert(einsetzen(text, v, x));
const teile = (gleichung) => { const s = String(gleichung).split(' = '); return s.length === 2 ? s : null; };
export function erfuellt(gleichung, v, x) {
  const s = teile(gleichung);
  if (!s) return null;
  const l = wertBei(s[0], v, x), r = wertBei(s[1], v, x);
  return Boolean(l && r) && gleich(l, r);
}
const definiert = (gleichung, v, x) => { const s = teile(gleichung); return Boolean(s && wertBei(s[0], v, x) && wertBei(s[1], v, x)); };
const rt = (q) => `(${q.z < 0n ? '−' : ''}${q.z < 0n ? -q.z : q.z}${q.n === 1n ? '' : `⁄${q.n}`})`;
const rMinus = (a, b) => R(a.z * b.n - b.z * a.n, a.n * b.n), rMal = (a, b) => R(a.z * b.z, a.n * b.n);
// Vorzahlen a, b, c von (links) − (rechts) = 0, oder null (kein Polynom höchstens zweiten Grades in v).
export function vorzahlen(gleichung, v = 'x') {
  const s = teile(gleichung);
  if (!s) return null;
  const p = polynom(liesTerm(`(${s[0]}) − (${s[1]})`));
  if (!p) return null;
  const q = (k) => { const x = p.get(k); return x ? R(BigInt(x.z), BigInt(x.n)) : R(0n); };
  if ([...p.keys()].some((k) => ![`${v}.${v}`, v, ''].includes(k))) return null;
  return { a: q(`${v}.${v}`), b: q(v), c: q('') };
}
// Lösungen von ax² + bx + c = 0 als genaue Werte; 'alle', wenn jede Zahl löst.
export function loese({ a, b, c }) {
  if (a.z === 0n) return b.z === 0n ? (c.z === 0n ? 'alle' : []) : [zahlWert(R(-c.z * b.n, c.n * b.z))];
  const D = rMinus(rMal(b, b), rMal(R(4n), rMal(a, c)));
  if (D.z < 0n) return [];
  const mb = rt(R(-b.z, b.n)), za = rt(rMal(R(2n), a));
  if (D.z === 0n) return [wert(`${mb} : ${za}`)];
  return [wert(`(${mb} + √${rt(D)}) : ${za}`), wert(`(${mb} − √${rt(D)}) : ${za}`)];
}
const hat = (liste, w) => liste.some((x) => gleich(x, w));
const gleicheMenge = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((w) => hat(b, w)) && b.every((w) => hat(a, w));
const werte = (liste) => (liste ?? []).map((t) => wert(String(t)));
const SUCHE = Array.from({ length: 241 }, (_, i) => (i - 120) / 2);
const alsText = (x) => `${x < 0 ? '−' : ''}${String(Math.abs(x)).replace('.', ',')}`;
// Die Lösungen zu einem Nachweis: Polynom, Bruchgleichung (bruchfrei, verboten) oder Wurzelgleichung (quadriert).
// Liefert { lsg, m } mit den Mängeln, die beim Lösen auffallen.
export function loesungenVon(n) {
  const v = n.variable ?? 'x', m = [];
  if (n.bruchfrei) {
    const verboten = werte(n.verboten);
    if (verboten.some((w) => !w)) return { lsg: null, m: ['verbotene Zahl nicht lesbar'] };
    for (const z of n.verboten) if (definiert(n.gleichung, v, z)) m.push(`${z} ist nicht verboten: Kein Nenner wird 0`);
    for (const x of SUCHE) if (!definiert(n.gleichung, v, alsText(x)) && !hat(verboten, wert(alsText(x)))) m.push(`für x = ${alsText(x)} wird ein Nenner 0, die Zahl fehlt bei den verbotenen`);
    // Nach dem Multiplizieren: ((links) − (rechts)) · mal = (links) − (rechts) der neuen Gleichung, an vielen Stellen.
    const s = teile(n.gleichung), f = teile(n.bruchfrei);
    if (!s || !f) return { lsg: null, m: ['Gleichung nicht lesbar'] };
    let gut = 0;
    for (const x of [2, 3, 5, -3, 7, -5, 11, 4, -7, 13, 9, -2, 8, -11, 6].map(alsText)) {
      if (!definiert(n.gleichung, v, x)) continue;
      const alt = wert(`((${einsetzen(s[0], v, x)}) − (${einsetzen(s[1], v, x)})) · (${einsetzen(n.mal, v, x)})`), neu = wert(`(${einsetzen(f[0], v, x)}) − (${einsetzen(f[1], v, x)})`);
      if (!alt || !neu || !gleich(alt, neu)) { m.push(`mal ${n.mal} ergibt nicht ${n.bruchfrei} (für x = ${x})`); break; }
      gut++;
    }
    if (gut < 6 && !m.length) m.push('zu wenige Stellen zum Vergleichen');
    const k = vorzahlen(n.bruchfrei, v);
    if (!k) return { lsg: null, m: [...m, `${n.bruchfrei} ist kein Polynom höchstens zweiten Grades`] };
    const roh = loese(k);
    if (roh === 'alle') return { lsg: null, m: [...m, 'jede Zahl löst die Gleichung'] };
    const lsg = roh.filter((w) => !hat(verboten, w));
    for (const x of SUCHE) if (erfuellt(n.gleichung, v, alsText(x)) && !hat(lsg, wert(alsText(x)))) m.push(`x = ${alsText(x)} löst die Gleichung auch`);
    for (const w of lsg) if (!erfuellt(n.gleichung, v, wertText(w))) m.push(`${wertText(w)} löst die Ausgangsgleichung nicht`);
    return { lsg, m, roh };
  }
  if (n.quadriert) {
    const k = vorzahlen(n.quadriert, v);
    if (!k) return { lsg: null, m: [`${n.quadriert} ist kein Polynom höchstens zweiten Grades`] };
    const roh = loese(k);
    if (roh === 'alle') return { lsg: null, m: ['jede Zahl löst die quadrierte Gleichung'] };
    const lsg = roh.filter((w) => erfuellt(n.gleichung, v, wertText(w)));
    for (const x of SUCHE) if (erfuellt(n.gleichung, v, alsText(x)) && !hat(lsg, wert(alsText(x)))) m.push(`x = ${alsText(x)} löst die Gleichung, aber nicht die quadrierte Gleichung`);
    return { lsg, m, roh, schein: roh.filter((w) => !hat(lsg, w)) };
  }
  const k = vorzahlen(n.gleichung, v);
  if (!k) return { lsg: null, m: [`${n.gleichung} ist kein Polynom höchstens zweiten Grades`] };
  const lsg = loese(k);
  if (lsg === 'alle') return { lsg: null, m: ['jede Zahl löst die Gleichung'] };
  for (const w of lsg) if (!erfuellt(n.gleichung, v, wertText(w))) m.push(`${wertText(w)} löst die Gleichung nicht`);
  return { lsg, m };
}

// ---------- Lösungen lesen ----------
const lsgT = (l) => String(l.loesung);
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]) : '?'));
const ohneEinheit = (t) => String(t).replace(/\s+(?:mm|cm|dm|km|m|g|kg|l|ml|s|h|€|Euro|Jahre|Stunden|Personen|Kinder|Tage|Meter|Sekunden|km⁄h)[²³]?\.?$/, '').replace(/\.$/, '');
// „x₁ = 5 und x₂ = −5“, „x = 3“, „Es gibt keine Lösung.“, „7 und −7“: die Zahlen als Werte, oder null.
export function liesLoesungstext(text) {
  let t = String(text).trim().replace(/^.*Richtig ist:\s*/s, '').replace(/\.$/, '');
  if (/keine Lösung/i.test(t)) return [];
  const stuecke = t.split(/ und |; /).map((x) => x.replace(/^[a-z][₁₂]?\s*=\s*/, '').trim());
  const w = stuecke.map((x) => wert(x));
  return w.every(Boolean) ? w : null;
}
// Die Antwort an einer Stelle der Aufgabe als Text: Zahl, Lücke, Teil oder die richtige Auswahlantwort.
function antwortText(a, n) {
  if (n.luecke) return a.luecken?.[n.luecke] ? [lsgT(a.luecken[n.luecke])] : [];
  if (a.format === 'zahl') return [String(a.loesung)];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => ohneEinheit(o.text));
  if (a.format === 'term') return [a.loesung];
  return [];
}
function waehle(lsg, welche) {
  const s = [...lsg].sort((x, y) => naeherung(x) - naeherung(y));
  const eine = (l) => (l.length === 1 ? l[0] : null);
  switch (welche) {
    case 'positiv': return eine(s.filter((w) => naeherung(w) > 0));
    case 'negativ': return eine(s.filter((w) => naeherung(w) < 0));
    case 'gross': return s.length === 2 ? s[1] : null;
    case 'klein': return s.length === 2 ? s[0] : null;
    case 'einzige': return eine(s);
    default: return null;
  }
}
// Passt die Aufgabe zu den Lösungen? `welche` und `ausdruck`: eine Zahl, die aus einer Lösung folgt. `luecken`: die Lösungen in Lücken.
function zielMaengel(a, n, lsg) {
  const m = [], v = n.variable ?? 'x';
  const soll = werte(n.loesungen);
  if (!gleicheMenge(lsg, soll)) return [`Nachweis ${n.art}: Die Lösungen sind ${lsg.map(wertText).join(' und ') || 'keine'}, nicht ${(n.loesungen ?? []).join(' und ') || 'keine'}`];
  if (n.schein && !gleicheMenge(werte(n.schein), n._schein ?? [])) m.push(`Nachweis ${n.art}: Die Scheinlösungen sind ${(n._schein ?? []).map(wertText).join(' und ') || 'keine'}`);
  if (n.beleg) return m;
  if (n.welche) {
    let w = waehle(lsg, n.welche);
    if (!w) return [...m, `Nachweis ${n.art}: Es gibt nicht genau eine Lösung „${n.welche}“`];
    if (n.ausdruck) w = wertBei(n.ausdruck, v, wertText(w));
    const ist = antwortText(a, n);
    if (!ist.length) m.push(`Nachweis ${n.art}: keine Antwort zum Vergleichen`);
    for (const t of ist) if (!w || !gleich(wert(ohneEinheit(t)), w)) m.push(`Nachweis ${n.art}: Die Antwort ist ${w ? wertText(w) : '?'}, nicht ${t}`);
    if (a.format === 'auswahl' && !n.luecke) for (const o of a.optionen.filter((x) => !x.richtig)) { const x = wert(ohneEinheit(o.text)); if (x && w && gleich(x, w)) m.push(`Nachweis ${n.art}: Die falsche Antwort „${o.text}“ nennt den richtigen Wert`); }
    return m;
  }
  if (n.luecken) {
    const ist = n.luecken.map((name) => (a.luecken?.[name] ? wert(lsgT(a.luecken[name])) : null));
    if (ist.some((w) => !w) || !gleicheMenge(ist, lsg)) m.push(`Nachweis ${n.art}: In den Lücken ${n.luecken.join(', ')} stehen nicht die Lösungen ${lsg.map(wertText).join(' und ') || '(keine)'}`);
    return m;
  }
  if (a.format === 'loesungen') { if (!gleicheMenge(werte(a.loesungen), lsg)) m.push(`Nachweis ${n.art}: Die Lösungen der Aufgabe sind nicht ${lsg.map(wertText).join(' und ') || '(keine)'}`); return m; }
  if (a.format === 'auswahl') {
    for (const o of a.optionen) {
      const x = liesLoesungstext(o.text);
      if (!x) { m.push(`Nachweis ${n.art}: Die Antwort „${o.text}“ nennt keine Lösungen`); continue; }
      if (gleicheMenge(x, lsg) !== o.richtig) m.push(`Nachweis ${n.art}: „${o.text}“ ist falsch eingestuft`);
    }
    return m;
  }
  m.push(`Nachweis ${n.art}: Die Aufgabe nennt keinen Platz für die Lösungen (luecken, welche oder beleg)`);
  return m;
}

// ---------- Aussagen ----------
// Stimmt die Aussage? true, false oder null (nicht lesbar).
export function aussageStimmt(text) {
  const t = String(text).trim().replace(/\.$/, '');
  let m;
  if ((m = t.match(/^(?:Die Gleichung )?(.+ = .+) hat (zwei Lösungen|genau eine Lösung|keine Lösung)$/))) {
    const { lsg } = loesungenVon({ gleichung: m[1] });
    return lsg ? lsg.length === ['keine Lösung', 'genau eine Lösung', 'zwei Lösungen'].indexOf(m[2]) : null;
  }
  if ((m = t.match(/^(?:Die Zahl )?(.+) ist (k?)eine Lösung von (.+ = .+)$/))) {
    if (!wert(m[1])) return null;
    return erfuellt(m[3], 'x', m[1]) === !m[2];
  }
  if ((m = t.match(/^(?:Die Gleichung )?(.+ = .+) hat (?:nur )?die Lösung(?:en)? (.+)$/))) {
    const { lsg } = loesungenVon({ gleichung: m[1] }), x = liesLoesungstext(m[2]);
    return lsg && x ? gleicheMenge(lsg, x) : null;
  }
  if ((m = t.match(/^(.+ = .+) und (.+ = .+) haben dieselben Lösungen$/))) {
    const a = loesungenVon({ gleichung: m[1] }).lsg, b = loesungenVon({ gleichung: m[2] }).lsg;
    return a && b ? gleicheMenge(a, b) : null;
  }
  const s = t.split(' = ');
  if (s.length < 2) return null;
  let ok = true;
  for (let i = 0; i + 1 < s.length; i++) {
    const v = vergleiche(s[i], s[i + 1]);
    if (v === null) return null;
    ok &&= v;
  }
  return ok;
}
// Zwei Seiten einer Rechnung: mit Variablen als Terme (für jede Zahl gleich), sonst genau gerechnet.
function vergleiche(l, r) {
  if (/[a-z]/.test(`${l}${r}`)) { if (!liesTerm(l) || !liesTerm(r)) return null; return gleichwertig(l, r); }
  const a = wert(flach(l)), b = wert(flach(r));
  return a && b ? gleich(a, b) : null;
}

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], opts = a.optionen ?? [];
  for (const n of a.nachweis ?? []) {
    const v = n.variable ?? 'x';
    switch (n.art) {
      case 'quad': case 'bruchgl': case 'wurzelgl': {
        const r = loesungenVon(n);
        m.push(...r.m.map((x) => `Nachweis ${n.art}: ${x}`));
        if (!r.lsg) break;
        m.push(...zielMaengel(a, { ...n, _schein: r.schein }, r.lsg));
        break;
      }
      case 'anzahl': {
        const r = loesungenVon(n);
        m.push(...r.m.map((x) => `Nachweis anzahl: ${x}`));
        if (!r.lsg) break;
        const zahl = r.lsg.length;
        if (n.luecke) { if (Number(lsgT(a.luecken?.[n.luecke] ?? {})) !== zahl) m.push(`Nachweis anzahl: Es sind ${zahl} Lösungen`); }
        else if (a.format === 'zahl') { if (a.loesung !== zahl) m.push(`Nachweis anzahl: Es sind ${zahl} Lösungen`); }
        else if (a.format === 'auswahl') for (const o of opts) { const i = ANZAHL.findIndex((re) => re.test(o.text)); if (i < 0) m.push(`Nachweis anzahl: „${o.text}“ nennt keine Anzahl`); else if ((i === zahl) !== o.richtig) m.push(`Nachweis anzahl: „${o.text}“ ist falsch eingestuft`); }
        else m.push('Nachweis anzahl: kein Platz für die Anzahl');
        break;
      }
      case 'urteil': {
        const r = loesungenVon(n);
        m.push(...r.m.map((x) => `Nachweis urteil: ${x}`));
        if (!r.lsg) break;
        const stimmtEs = gleicheMenge(r.lsg, werte(n.behauptet));
        if (Boolean(n.stimmt) !== stimmtEs) m.push('Nachweis urteil: „stimmt“ passt nicht zu den Lösungen');
        for (const o of opts) {
          if (/^Stimmt\.(\s|$)/.test(o.text)) { if (o.richtig !== stimmtEs) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = /Richtig ist:/.test(o.text) ? liesLoesungstext(o.text) : null;
          if (!x) { m.push(`Nachweis urteil: „${o.text}“ nennt keine Lösungen`); continue; }
          if (gleicheMenge(x, r.lsg) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'probe': {
        const ok = erfuellt(n.gleichung, v, n.x);
        if (ok === null || !wert(n.x)) { m.push('Nachweis probe: nicht lesbar'); break; }
        if (ok !== n.stimmt) m.push(`Nachweis probe: ${n.x} löst ${n.gleichung} ${ok ? '' : 'nicht'}`);
        if (a.format === 'auswahl') for (const o of opts.filter((x) => x.richtig)) if (/^Ja\b/.test(o.text) !== ok && /^(Ja|Nein)\b/.test(o.text)) m.push('Nachweis probe: Die richtige Antwort passt nicht');
        break;
      }
      case 'seiten': {
        const s = teile(n.gleichung);
        for (const [seite, name] of [[s?.[0], n.links], [s?.[1], n.rechts]]) {
          if (!name) continue;
          const w = seite && wertBei(seite, v, n.x), ist = a.luecken?.[name] && wert(lsgT(a.luecken[name]));
          if (!w || !ist || !gleich(w, ist)) m.push(`Nachweis seiten: Lücke ${name} ist ${w ? wertText(w) : '?'}`);
        }
        break;
      }
      case 'wert': {
        const w = wert(flach(eingesetzt(n.term, a)));
        if (!w) { m.push(`Nachweis wert: ${n.term} lässt sich nicht rechnen`); break; }
        const ist = antwortText(a, n);
        if (!ist.length) m.push('Nachweis wert ohne Lösung');
        for (const t of ist) { const x = wert(t); if (!x || !gleich(x, w)) m.push(`Nachweis wert: Die Lösung ${t} hat nicht den Wert von ${n.term} (${wertText(w)})`); }
        if (a.format === 'auswahl' && !n.luecke) for (const o of opts.filter((x) => !x.richtig)) { const x = wert(ohneEinheit(o.text)); if (x && gleich(x, w)) m.push(`Nachweis wert: Die falsche Antwort „${o.text}“ hat auch den Wert`); }
        break;
      }
      case 'rechnung':
        for (const z of n.zeilen) {
          const e = eingesetzt(z, a), s = e.split(' = ');
          if (s.length < 2) { m.push(`Nachweis rechnung: keine Gleichung: ${z}`); continue; }
          for (let i = 0; i + 1 < s.length; i++) { const ok = vergleiche(s[i], s[i + 1]); if (ok !== true) m.push(`Nachweis rechnung: ${e} ${ok === null ? 'lässt sich nicht nachrechnen' : 'stimmt nicht'}`); }
        }
        break;
      case 'wtab': {
        const t = a.daten ?? a.tabelle, zeile = t?.zeilen?.[n.zeile ?? 0];
        if (!t || !zeile) { m.push('Nachweis wtab: keine Tabelle'); break; }
        for (let j = 1; j < t.kopf.length; j++) {
          const x = String(t.kopf[j]), zelle = zeile[j], text = typeof zelle === 'object' && zelle ? lsgT(a.luecken?.[zelle.luecke] ?? {}) : String(zelle);
          const soll = wertBei(n.term, v, x);
          if (!soll) { if (text !== 'geht nicht') m.push(`Nachweis wtab: Für ${v} = ${x} gibt es keinen Wert`); continue; }
          const ist = wert(text);
          if (!ist || !gleich(ist, soll)) m.push(`Nachweis wtab: Für ${v} = ${x} ist der Wert ${wertText(soll)}, nicht ${text}`);
        }
        break;
      }
      case 'verboten': {
        const soll = werte(n.zahlen);
        for (const z of n.zahlen) if (definiert(n.gleichung, v, z)) m.push(`Nachweis verboten: ${z} ist erlaubt`);
        for (const x of SUCHE) if (!definiert(n.gleichung, v, alsText(x)) && !hat(soll, wert(alsText(x)))) m.push(`Nachweis verboten: ${alsText(x)} fehlt`);
        if (n.beleg) break;
        const zahlenIn = (t) => (String(t).replace(/[ℚℝ]/g, '').match(/−?\d+(?:,\d+)?(?:⁄\d+)?/g) ?? []).map((x) => wert(x));
        if (a.format === 'auswahl') { for (const o of opts) if (gleicheMenge(zahlenIn(o.text), soll) !== o.richtig) m.push(`Nachweis verboten: „${o.text}“ ist falsch eingestuft`); }
        else { const ist = n.luecken ? n.luecken.map((x) => wert(lsgT(a.luecken[x]))) : antwortText(a, n).map((t) => wert(t)); if (!gleicheMenge(ist, soll)) m.push(`Nachweis verboten: Die Antwort nennt nicht ${n.zahlen.join(' und ')}`); }
        break;
      }
      case 'vieta': {
        const k = vorzahlen(n.gleichung, v);
        if (!k || k.a.z === 0n) { m.push('Nachweis vieta: keine quadratische Gleichung'); break; }
        const r = loesungenVon(n);
        if (!r.lsg?.length) { m.push('Nachweis vieta: Die Gleichung hat keine Lösung'); break; }
        const summe = zahlWert(R(-k.b.z * k.a.n, k.b.n * k.a.z)), produkt = zahlWert(R(k.c.z * k.a.n, k.c.n * k.a.z));
        for (const [name, w, was] of [[n.summe, summe, 'Summe'], [n.produkt, produkt, 'Produkt']]) if (name) { const ist = a.luecken?.[name] && wert(lsgT(a.luecken[name])); if (!ist || !gleich(ist, w)) m.push(`Nachweis vieta: Die ${was} ist ${wertText(w)}`); }
        break;
      }
      case 'aussagen':
        for (const o of opts) { const s = aussageStimmt(o.text); if (s === null) m.push(`Nachweis aussagen: „${o.text}“ lässt sich nicht prüfen`); else if (s !== o.richtig) m.push(`Nachweis aussagen: „${o.text}“ ist falsch eingestuft`); }
        break;
      case 'paare': {
        const passt = (p, q) => {
          if (n.was === 'wert') { const x = wert(flach(ohneEinheit(p.links))), y = wert(flach(ohneEinheit(q.rechts))); return x && y ? gleich(x, y) : null; }
          if (n.was === 'identisch') return vergleiche(p.links, q.rechts);
          if (n.was === 'einsetzen') { const r = liesLoesungstext(q.rechts); return r && r.length === 1 ? erfuellt(p.links, 'x', wertText(r[0])) : null; }
          const l = loesungenVon({ gleichung: p.links }).lsg;
          if (!l) return null;
          if (n.was === 'anzahl') { const i = ANZAHL.findIndex((re) => re.test(q.rechts)); return i < 0 ? null : i === l.length; }
          if (n.was === 'gleichung') { const r = loesungenVon({ gleichung: q.rechts }).lsg; return r ? gleicheMenge(l, r) : null; }
          const r = liesLoesungstext(q.rechts);
          return r ? gleicheMenge(l, r) : null;
        };
        for (const p of a.paare ?? []) {
          if (passt(p, p) !== true) m.push(`Nachweis paare: ${p.links} und ${p.rechts} passen nicht zusammen`);
          for (const q of a.paare) if (q !== p && passt(p, q) === true) m.push(`Nachweis paare: ${p.links} passt auch zu ${q.rechts}`);
        }
        break;
      }
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  return m;
}

// ---------- Format ----------
const zahlVon = (t) => Number(String(t).replace(/\s/g, '').replace('−', '-').replace(',', '.'));
const loesungOk = (x) => (typeof x === 'number' && Number.isInteger(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine ganze Zahl und keine Dezimalzahl`);
  const w = (l?.typischeFehler ?? []).map((f) => zahlVon(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine ganze Zahl und keine Dezimalzahl`);
    if (zahlVon(f.wert) === zahlVon(l.loesung)) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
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
    for (const n of a.reihenfolgeEgal ?? []) if (!namen.includes(n)) m.push(`reihenfolgeEgal: Lücke ${n} gibt es nicht`);
  }
  if (a.format === 'loesungen') {
    if (!Array.isArray(a.loesungen) || a.loesungen.length > 2 || a.loesungen.some((t) => !wert(t))) return [...m, 'Format loesungen: keine, eine oder zwei lesbare Lösungen'];
    if (a.loesungen.length === 2 && gleich(wert(a.loesungen[0]), wert(a.loesungen[1]))) m.push('Format loesungen: zweimal dieselbe Lösung');
    if (a.loesungen.some((t) => /√/.test(t)) !== Boolean(a.wurzel)) m.push('Format loesungen: Die Taste √ gibt es genau dann, wenn eine Lösung eine Wurzel enthält');
    const r = pruefeAntwort(a, musterLoesungen(a));
    if (!r.richtig || r.nachbessern) m.push('Format loesungen: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.loesungen.length === 2 && !pruefeAntwort(a, { anzahl: 2, werte: [a.loesungen[1], a.loesungen[0]] }).richtig) m.push('Format loesungen: Die vertauschte Reihenfolge wird nicht als richtig erkannt');
    const schluessel = (liste) => liste.map((t) => wertText(wert(t))).sort().join('|'), gesehen = new Set([schluessel(a.loesungen)]);
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      if (!Array.isArray(f.werte) || f.werte.length > 2 || f.werte.some((t) => !wert(t))) { m.push('Format loesungen: typischer Fehler nicht lesbar'); continue; }
      if (gesehen.has(schluessel(f.werte))) m.push(`Format loesungen: typischer Fehler ${f.werte.join(' und ') || '(keine Lösung)'} doppelt oder gleich der Lösung`);
      gesehen.add(schluessel(f.werte));
      const e = pruefeAntwort({ ...a, wurzel: true }, { anzahl: f.werte.length, werte: f.werte });
      if (e.richtig || e.fehlvorstellung !== f.fehlvorstellung) m.push(`Format loesungen: Der typische Fehler ${f.werte.join(' und ') || '(keine Lösung)'} wird nicht mit ${f.fehlvorstellung} erkannt`);
    }
  }
  if (a.format === 'term') {
    if (!liesTerm(a.loesung)) return [...m, 'Format term: Die Lösung lässt sich nicht lesen'];
    const r = pruefeTerm(a, a.loesung);
    if (!r?.richtig || r.nachbessern) m.push(`Format term: Die Lösung ${a.loesung} wird nicht als richtig erkannt`);
    for (const x of [...new Set(a.loesung.match(/[a-z]/g) ?? [])]) if (!(a.variablen ?? []).includes(x)) m.push(`Format term: Die Variable ${x} fehlt bei den Tasten`);
    if (/²/.test(a.loesung) && !a.hoch) m.push('Format term: Die Taste ² fehlt (hoch: 2)');
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      if (gleichwertig(f.wert, a.loesung)) m.push(`typischer Fehler ${f.wert} ist gleichwertig zur Lösung`);
      if (pruefeTerm(a, f.wert)?.richtig) m.push(`typischer Fehler ${f.wert} wird als richtig erkannt`);
    }
  }
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen', 'term', 'loesungen'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  if (/L = \{|Lösungsmenge/.test(sicht)) m.push('kein „Lösungsmenge“ und kein „L = {…}“');
  if (/Taschenrechner/.test(sicht)) m.push('in diesem Kapitel gibt es keinen Taschenrechner');
  if (/abc-Formel|Mitternachtsformel|Parabel/.test(sicht)) m.push('nur die Lösungsformel für x² + px + q = 0, keine Parabeln');
  if (/ℝ/.test(sicht) && a.niveau !== 'E') m.push('ℝ steht nur auf E');
  if (/ℚ/.test(sicht) && !['M', 'E'].includes(a.niveau)) m.push('ℚ steht erst ab M');
  const lsg = [...(a.loesungen ?? []), ...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
  if (['F', 'G'].includes(a.niveau) && lsg.some((t) => /[,⁄]/.test(t))) m.push('auf F und G sind alle Lösungen ganze Zahlen');
  if (a.niveau !== 'E' && (lsg.some((t) => /√/.test(t)) || a.wurzel)) m.push('Lösungen mit Wurzeln gibt es nur auf E');
  if (a.niveau === 'F' && /\d,\d/.test(a.text)) m.push('auf F gibt es keine Dezimalzahlen');
  if (a.niveau === 'F' && !(a.bild || a.daten || a.format === 'tabelle')) m.push('auf F braucht jede Aufgabe ein Bild oder eine Tabelle');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  for (const b of [a.bild, ...(a.optionen ?? []).map((o) => o.bild)].filter(Boolean)) if (!BILDER.includes(b.art)) m.push(`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`);
  if (a.daten && (a.daten.zeilen ?? []).some((z) => z.length !== a.daten.kopf.length)) m.push('Tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  if (a.daten && a.daten.kopf.length > 9) m.push('Tabelle: höchstens acht Spalten mit Werten');
  return m;
}

export function pruefeQuadrat9Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält|löst/.test(z))) for (const g of quadrat9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  return m;
}
