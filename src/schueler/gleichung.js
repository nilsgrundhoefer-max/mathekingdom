// Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062): Gleichungen lesen, Umformungsketten prüfen, Lösung, Probe und Antwortsatz.
// Grilling mit Nils, 2026-11-30:
// - Neues Format „gleichung“. Das Kind schreibt den Lösungsweg als Umformungskette: Hinter jede Zeile kommt die Umformung („| −2x“),
//   darunter die neue Zeile. Jede Zeile wird gegen die Zeile davor geprüft, so fällt ein Fehler genau in der Zeile auf, in der er passiert.
// - Auf F gibt es keine Kette (Lücken und Auswahl), auf G wählt das Kind die Umformung aus einer Liste, ab M schreibt es sie selbst.
// - Ein Teil der Aufgaben fragt nur „x = …“. Ab M gelten Bruch und Dezimalzahl gleich (7⁄2, 3 1⁄2, 3,5); ungekürzt ist „fast richtig“.
// - Die Probe ist ein eigener Teil: Das Kind setzt in die Ausgangsgleichung ein und tippt den Wert der linken und der rechten Seite.
// - Sachaufgaben ab M: „x steht für …“ (Auswahl), die Seite der Gleichung als Term, dann x, dann der Antwortsatz (Auswahl).
// Gerechnet wird wie in term.js genau mit Brüchen. Dieses Modul kennt kein DOM; der Prüfer (tools/pruefe-gleichungen.mjs) rechnet unabhängig.

import { liesTerm, polynom, polyGleich, baumWert, bGleich, bZahl, termWert } from './term.js';

const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const qGleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;

// ---------- Zahlen ----------
// Eine Zahl, wie ein Kind sie als Lösung tippt: „5“, „−2,5“, „7/2“, „7:2“, „7⁄2“, „3 1/2“ (gemischt). Liefert { q, gekuerzt } oder null.
// `gekuerzt` ist false bei einem Bruch, der sich noch kürzen lässt (14/4).
export function lieszahl(text) {
  const t = String(text ?? '').trim().replace(/[-‐‑–—]/g, '−').replace(/\./g, ',').replace(/[  ]/g, ' ');
  let m = t.match(/^(−?)\s*(\d+)(?:,(\d+))?$/);
  if (m) { const k = m[3] ?? ''; return { q: Q(Number(`${m[1] ? '-' : ''}${m[2]}${k}`), 10 ** k.length), gekuerzt: true }; }
  m = t.match(/^(−?)\s*(?:(\d+)\s+)?(\d+)\s*[/:⁄]\s*(\d+)$/);
  if (m) {
    const ganz = Number(m[2] ?? 0), z = Number(m[3]), n = Number(m[4]);
    if (!n) return null;
    const v = (m[1] ? -1 : 1);
    return { q: Q(v * (ganz * n + z), n), gekuerzt: ggt(z, n) === 1 };
  }
  return null;
}
// Eine Zahl als Text, wie sie in der Lösung steht: ganze Zahl, endliche Dezimalzahl, sonst Bruch mit „⁄“.
export function zahlText(q) {
  const minus = q.z < 0 ? '−' : '', a = Math.abs(q.z);
  if (q.n === 1) return `${minus}${a}`;
  let n = q.n, zwei = 0, fuenf = 0;
  while (n % 2 === 0) { n /= 2; zwei++; } while (n % 5 === 0) { n /= 5; fuenf++; }
  if (n === 1) { const st = Math.max(zwei, fuenf); const w = Math.round((a * 10 ** st) / q.n), s = String(w).padStart(st + 1, '0'); return `${minus}${s.slice(0, -st)},${s.slice(-st)}`; }
  return `${minus}${a}⁄${q.n}`;
}

// ---------- Gleichungen ----------
// Eine Gleichung „links = rechts“ mit genau einem Gleichheitszeichen. Liefert { links, rechts } als Text oder null.
export function teileGleichung(text) {
  const t = String(text ?? '').split('=');
  return t.length === 2 && t[0].trim() && t[1].trim() ? { links: t[0].trim(), rechts: t[1].trim() } : null;
}
const P = (text) => polynom(liesTerm(text));
const minus = (a, b) => { const m = new Map(a); for (const [k, q] of b) { const s = m.has(k) ? Q(m.get(k).z * q.n - q.z * m.get(k).n, m.get(k).n * q.n) : Q(-q.z, q.n); if (s.z === 0) m.delete(k); else m.set(k, s); } return m; };
// Lösungsmenge einer linearen Gleichung in einer Variable: { art: 'eine', wert } | { art: 'keine' } | { art: 'alle' }, oder null,
// wenn sie sich nicht lesen lässt oder nicht linear ist.
export function loesungsmenge(links, rechts, variable = 'x') {
  const l = P(links), r = P(rechts);
  if (!l || !r) return null;
  const d = minus(l, r);
  for (const k of d.keys()) if (k !== '' && k !== variable) return null;
  const a = d.get(variable), b = d.get('') ?? Q(0);
  if (!a) return { art: b.z === 0 ? 'alle' : 'keine' };
  return { art: 'eine', wert: Q(-b.z * a.n, b.n * a.z) };
}
const gleicheMenge = (a, b) => Boolean(a && b) && a.art === b.art && (a.art !== 'eine' || qGleich(a.wert, b.wert));

// ---------- Umformungen ----------
// „| −2x“, „+7“, „: 3“, „· (−2)“, „−2x + 7“. Ein Plus oder Minus vorn heißt: diesen Term auf beiden Seiten addieren.
// `frei` (Bruchgleichungen, Klasse 8): Malnehmen und Teilen geht auch mit einem Term, zum Beispiel „· 2x“ oder „· (x + 2)“.
export function liesUmformung(text, frei = false) {
  const t = String(text ?? '').replace(/^\s*\|\s*/, '').trim().replace(/^[*×⋅•]/, '·').replace(/^[/÷]/, ':').replace(/^[-‐‑–—]/, '−');
  if (!t) return null;
  const art = t[0], rest = t.slice(1).trim();
  if (!rest || !'+−·:'.includes(art)) return null;
  const term = art === '−' || art === '+' ? `${art === '−' ? '−' : ''}${rest}` : rest;
  const p = P(term);
  if (!p) return null;
  if (frei && (art === '·' || art === ':') && !(p.size === 1 && p.has(''))) return { art, term: rest };
  if (art === '·' || art === ':') {
    // Malnehmen und Teilen nur mit einer Zahl, die nicht 0 ist.
    if (p.size !== 1 || !p.has('')) return null;
    return { art, term: rest, zahl: p.get('') };
  }
  return { art: '+', term };
}
const anwenden = (seite, u, umgekehrt = false) => {
  if (u.art === '+') return umgekehrt ? `(${seite}) − (${u.term})` : `(${seite}) + (${u.term})`;
  const mal = (u.art === '·') !== umgekehrt;
  return mal ? `(${seite}) · (${zahlText(u.zahl)})` : `(${seite}) : (${zahlText(u.zahl)})`;
};
const passt = (ist, soll) => polyGleich(P(ist), P(soll));
// Ist die neue Zeile genau die alte nach der Umformung u (ohne u: dieselbe Gleichung, nur vereinfacht)? Seiten dürfen getauscht sein.
function folgt(alt, neu, u) {
  const L = u ? anwenden(alt.links, u) : alt.links, R = u ? anwenden(alt.rechts, u) : alt.rechts;
  return (passt(neu.links, L) && passt(neu.rechts, R)) || (passt(neu.links, R) && passt(neu.rechts, L));
}
// Welche typische Fehlvorstellung erklärt eine falsche Zeile?
function zeilenFehler(alt, neu, u) {
  if (!u) {
    // Vereinfachen ohne Umformung: Minusklammer nur halb aufgelöst oder nur das erste Glied in der Klammer malgenommen.
    const seiten = [[alt.links, neu.links], [alt.rechts, neu.rechts]];
    for (const [a, n] of seiten) if (!passt(n, a)) {
      if (variante(a, 'minus').some((v) => passt(n, v))) return 'minusklammer-halb';
      if (variante(a, 'mal').some((v) => passt(n, v))) return 'verteilung-halb';
    }
    return null;
  }
  const L = anwenden(alt.links, u), R = anwenden(alt.rechts, u);
  const ok = (x, y) => passt(x, y);
  if ((ok(neu.links, L) && ok(neu.rechts, alt.rechts)) || (ok(neu.links, alt.links) && ok(neu.rechts, R))) return 'gl-eine-seite';
  if (u.art === '+' || u.art === ':' || u.art === '·') {
    const Lg = anwenden(alt.links, u, true), Rg = anwenden(alt.rechts, u, true);
    if ((ok(neu.links, L) && ok(neu.rechts, Rg)) || (ok(neu.links, Lg) && ok(neu.rechts, R))) return 'gl-gegenoperation';
  }
  if (u.art === ':') {
    // 3x = 15 | :3 wird zu x = 12: Die Zahl vor dem x wird abgezogen statt geteilt.
    const k = zahlText(u.zahl);
    if ((ok(neu.links, L) && ok(neu.rechts, `${alt.rechts} − ${k}`)) || (ok(neu.rechts, R) && ok(neu.links, `${alt.links} − ${k}`))) return 'gl-teilen-statt';
  }
  return null;
}
// Falsch aufgelöste Klammern als Text: Bei „− (a + b)“ wird nur das erste Glied umgedreht, bei „3 · (a + b)“ nur das erste Glied malgenommen.
function variante(text, art) {
  const t = String(text);
  const ergebnisse = [];
  if (art === 'minus') {
    for (const m of t.matchAll(/−\s*\(([^()]+)\)/g)) {
      const innen = m[1].trim().replace(/^\+/, ''), glieder = innen.match(/^[^+−]+|[+−][^+−]+/g) ?? [];
      if (glieder.length < 2) continue;
      const rest = glieder.slice(1).join(' ');
      ergebnisse.push(t.replace(m[0], `− ${glieder[0].trim()} ${rest}`));
    }
  } else {
    for (const m of t.matchAll(/(\d+(?:,\d+)?)\s*·?\s*\(([^()]+)\)/g)) {
      const glieder = m[2].trim().match(/^−?[^+−]+|[+−][^+−]+/g) ?? [];
      if (glieder.length < 2) continue;
      ergebnisse.push(t.replace(m[0], `(${m[1]} · (${glieder[0].trim()}) ${glieder.slice(1).join(' ')})`));
    }
  }
  return ergebnisse.filter((x) => P(x));
}
// Steht die Variable allein auf einer Seite und auf der anderen eine Zahl? Liefert den Text der Zahlseite oder null.
function isoliert(z, variable) {
  const v = (s) => s.replace(/\s/g, '') === variable;
  const zahlSeite = (s) => { const p = P(s); return p && [...p.keys()].every((k) => k === ''); };
  if (v(z.links) && zahlSeite(z.rechts)) return z.rechts;
  if (v(z.rechts) && zahlSeite(z.links)) return z.links;
  return null;
}

// ---------- Bruchgleichungen (Klasse 8, ADR 0068) ----------
// Eine Bruchgleichung steht in `gleichung` mit Geteiltzeichen und Klammern („3 : (2x) + 3 : x = 9 : 8“), gezeigt wird `anzeige` mit
// gestapelten Brüchen. Ihre Seiten sind keine Polynome. Eine Zeile der Kette wird deshalb durch Einsetzen fester Zahlen geprüft:
// Für jede Zahl, für die die alte Zeile definiert ist, hat die neue Zeile auf jeder Seite den Wert der alten Seite nach der Umformung.
const XS = [[2, 1], [3, 1], [5, 1], [-3, 1], [7, 2], [-5, 3], [11, 1], [4, 3], [-7, 1], [13, 5]];
const wertBei = (text, v, x) => baumWert(liesTerm(text), { [v]: x });
const umgeformt = (seite, u) => (!u ? seite : u.art === '+' ? `(${seite}) + (${u.term})` : u.art === '·' ? `(${seite}) · (${u.term})` : `(${seite}) : (${u.term})`);
function folgtBruch(alt, neu, u, v) {
  const probe = (nl, nr) => {
    let gut = 0;
    for (const [z, n] of XS) {
      const x = bZahl(z, n), sl = wertBei(umgeformt(alt.links, u), v, x), sr = wertBei(umgeformt(alt.rechts, u), v, x);
      if (!sl || !sr) continue;
      if (u && u.art !== '+' && wertBei(u.term, v, x)?.z === 0n) continue;
      if (!bGleich(wertBei(nl, v, x), sl) || !bGleich(wertBei(nr, v, x), sr)) return false;
      gut++;
    }
    return gut >= 4;
  };
  return probe(neu.links, neu.rechts) || probe(neu.rechts, neu.links);
}
// Hat die Zeile die Zahl q als Lösung, ohne für jede Zahl zu stimmen?
function loestBruch(zeile, v, q) {
  const x = bZahl(q.z, q.n), y = bZahl(q.z + 3 * q.n, q.n);
  return bGleich(wertBei(zeile.links, v, x), wertBei(zeile.rechts, v, x)) && !bGleich(wertBei(zeile.links, v, y), wertBei(zeile.rechts, v, y));
}

// ---------- Prüfen ----------
// Klasse 8 (ADR 0068): `vorab` sind Teile vor allen anderen, zum Beispiel „x darf nicht … sein“ und der Hauptnenner:
//   vorab: [{ art: 'wahl', text, optionen } | { art: 'zahl', text, vor, loesung, typischeFehler } | { art: 'term', text, vor, loesung, variablen, typischeFehler }]
// `bruch: true` kennzeichnet eine Bruchgleichung (siehe oben). `zeichen` ('<', '>', '≤', '≥') macht aus „x = …“ die Lösung einer
// Ungleichung: Das Kind wählt das Zeichen und tippt die Zahl.
// Die Teile einer Aufgabe im Format „gleichung“, in dieser Folge:
//   fuer:       { optionen }                       „x steht für …“ (Auswahl)
//   aufstellen: { loesung, variablen, vor?, nach?, typischeFehler }   eine Seite der Gleichung als Term, die andere steht fest
//   weg:        'kette' | 'ergebnis'                Umformungskette ab `gleichung` oder nur „x = …“
//   probe:      true                               Wert der linken und der rechten Seite der Ausgangsgleichung
//   antwort:    { optionen }                       Antwortsatz (Auswahl)
// Die Eingabe: { fuer, aufstellen, kette: [{ op }, { links, rechts, op }, …], x, probe: [l, r], antwort }.
// Klasse 8, Kapitel 4 (ADR 0071): lineare Gleichungssysteme. `system` nennt die beiden Gleichungen (1) und (2).
//   ansatz: true            Die Kette beginnt ohne vorgegebene Gleichung: In Zeile 1 schreibt das Kind die Gleichung, die beim Gleichsetzen,
//                           Einsetzen oder Addieren entsteht (`gleichung`, auch ein ganzes Vielfaches davon). `ansatzFehler: [{ gleichung,
//                           fehlvorstellung }]` nennt typische falsche erste Zeilen.
//   weg: 'paar'             keine Rechnung mit einer Variable, nur das Zahlenpaar
//   paar: { loesung: [x, y], typischeFehler: [{ wert: [x, y], fehlvorstellung }] }   die Lösung als Zahlenpaar (x; y)
//   punktprobe: true        Wert der linken und der rechten Seite beider Gleichungen des Systems
// Die Eingabe dazu: { paar: [x, y], punktprobe: [l1, r1, l2, r2] }.
export function pruefeGleichung(a, e = {}) {
  e = e ?? {};
  const v = a.variable ?? 'x';
  const soll = lieszahl(a.loesung)?.q;
  // Bei einem Gleichungssystem steht die Festlegung von x und y vor der Wahl des Systems (ADR 0071).
  if (a.fuer && a.system) { const r = pruefeWahl(a.fuer, e.fuer); if (!r.richtig) return { ...r, teil: 'fuer' }; }
  for (const [i, t] of (a.vorab ?? []).entries()) { const r = pruefeVorab(t, e.vorab?.[i]); if (!r.richtig) return { ...r, teil: 'vorab', nr: i + 1 }; }
  if (a.fuer && !a.system) { const r = pruefeWahl(a.fuer, e.fuer); if (!r.richtig) return { ...r, teil: 'fuer' }; }
  if (a.aufstellen) {
    const r = pruefeAufstellen(a.aufstellen, e.aufstellen);
    if (!r.richtig) return { ...r, teil: 'aufstellen' };
  }
  if (a.weg === 'kette') { const r = pruefeKette(a, e.kette, v); if (!r.richtig) return r; }
  else if (a.weg === 'ergebnis') { const r = pruefeErgebnis(a, e.x, soll, e.zeichen); if (!r.richtig) return { ...r, teil: 'x' }; }
  if (a.paar) { const r = pruefePaar(a, e.paar); if (!r.richtig) return { ...r, teil: 'paar' }; }
  if (a.probe) {
    const g = teileGleichung(a.gleichung), wert = (s) => { if (a.bruch) { const w = wertBei(s, v, bZahl(soll.z, soll.n)); return w && Q(Number(w.z), Number(w.n)); } const q = termWertBei(s, v, soll); return q; };
    const L = wert(g.links), ist = (e.probe ?? []).map((x) => lieszahl(x)?.q ?? null);
    if (!ist[0] || !ist[1]) return { richtig: false, fehlvorstellung: null, nachbessern: (e.probe ?? []).some((x) => String(x ?? '').trim() && !lieszahl(x)) ? 'gl-zahl-lesen' : null, teil: 'probe' };
    if (!(qGleich(ist[0], L) && qGleich(ist[1], L))) return { richtig: false, fehlvorstellung: qGleich(ist[0], ist[1]) ? 'probe-umgeformt' : null, teil: 'probe' };
  }
  if (a.punktprobe) { const r = pruefePunktprobe(a, e.punktprobe); if (!r.richtig) return { ...r, teil: 'punktprobe' }; }
  if (a.antwort) { const r = pruefeWahl(a.antwort, e.antwort); if (!r.richtig) return { ...r, teil: 'antwort' }; }
  return { richtig: true, fehlvorstellung: null };
}
// ---------- Gleichungssysteme (Klasse 8, ADR 0071) ----------
// Wert einer Seite für das Zahlenpaar (x; y), als Bruch oder null.
const seiteBei = (seite, x, y) => termWert(seite, { x: zahlText(x), y: zahlText(y) });
// Erfüllt das Zahlenpaar die Gleichung?
export function erfuelltGleichung(gleichung, x, y) {
  const g = teileGleichung(gleichung);
  if (!g || !x || !y) return false;
  return qGleich(seiteBei(g.links, x, y), seiteBei(g.rechts, x, y));
}
// Das Zahlenpaar: beide Zahlen stimmen. Vertauscht, nur eine Gleichung erfüllt und die typischen Fehler der Aufgabe werden erkannt.
function pruefePaar(a, eingabe) {
  const ist = [0, 1].map((i) => lieszahl(eingabe?.[i])), soll = a.paar.loesung.map((t) => lieszahl(t)?.q);
  if (!ist[0] || !ist[1]) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-zahl-lesen' };
  const [x, y] = ist.map((z) => z.q);
  if (qGleich(x, soll[0]) && qGleich(y, soll[1])) return ist.every((z) => z.gekuerzt) ? { richtig: true, fehlvorstellung: null } : { richtig: false, fehlvorstellung: 'kuerzen-nicht-vollstaendig', nachbessern: 'kuerzen' };
  const f = (a.paar.typischeFehler ?? []).find((t) => qGleich(lieszahl(t.wert[0])?.q, x) && qGleich(lieszahl(t.wert[1])?.q, y));
  if (f) return { richtig: false, fehlvorstellung: f.fehlvorstellung };
  if (qGleich(x, soll[1]) && qGleich(y, soll[0])) return { richtig: false, fehlvorstellung: 'lgs-paar-vertauscht' };
  if ((a.system ?? []).filter((g) => erfuelltGleichung(g, x, y)).length === 1) return { richtig: false, fehlvorstellung: 'lgs-nur-eine-gleichung' };
  return { richtig: false, fehlvorstellung: null };
}
// Die Punktprobe: Für jede Gleichung des Systems tippt das Kind den Wert der linken und der rechten Seite.
function pruefePunktprobe(a, eingabe) {
  const [x, y] = a.paar.loesung.map((t) => lieszahl(t)?.q), ist = [0, 1, 2, 3].map((i) => lieszahl(eingabe?.[i])?.q ?? null);
  if (ist.some((q) => !q)) return { richtig: false, fehlvorstellung: null, nachbessern: (eingabe ?? []).some((t) => String(t ?? '').trim() && !lieszahl(t)) ? 'gl-zahl-lesen' : null };
  const ok = a.system.every((g, i) => { const s = teileGleichung(g); return qGleich(ist[2 * i], seiteBei(s.links, x, y)) && qGleich(ist[2 * i + 1], seiteBei(s.rechts, x, y)); });
  return { richtig: ok, fehlvorstellung: null };
}
// Ist die neue Gleichung ein ganzes Vielfaches der alten (links − rechts)? So zählt auch „12x = 36“ für „6x = 18“.
function vielfaches(alt, neu) {
  const d1 = minus(P(alt.links) ?? new Map(), P(alt.rechts) ?? new Map()), pl = P(neu.links), pr = P(neu.rechts);
  if (!pl || !pr || !d1.size) return false;
  const d2 = minus(pl, pr);
  if (d2.size !== d1.size) return false;
  let k = null;
  for (const [key, q] of d1) {
    const r = d2.get(key);
    if (!r) return false;
    const f = Q(r.z * q.n, r.n * q.z);
    if (k && !qGleich(k, f)) return false;
    k = f;
  }
  return k.n === 1 && k.z !== 0;
}
function termWertBei(text, v, q) {
  const p = P(text);
  if (!p || !q) return null;
  let s = Q(0);
  for (const [k, c] of p) {
    let w = c;
    for (const x of k.split('.').filter(Boolean)) { if (x !== v) return null; w = Q(w.z * q.z, w.n * q.n); }
    s = Q(s.z * w.n + w.z * s.n, s.n * w.n);
  }
  return s;
}
function pruefeWahl(teil, gewaehlt) {
  const o = teil.optionen.find((x) => x.text === gewaehlt);
  return { richtig: Boolean(o?.richtig), fehlvorstellung: o && !o.richtig ? o.fehlvorstellung ?? null : null };
}
function pruefeVorab(teil, eingabe) {
  if (teil.art === 'wahl') return pruefeWahl(teil, eingabe);
  if (teil.art === 'term') return pruefeAufstellen(teil, eingabe);
  const z = lieszahl(eingabe);
  if (!z) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-zahl-lesen' };
  if (qGleich(z.q, lieszahl(teil.loesung)?.q)) return { richtig: true, fehlvorstellung: null };
  const f = (teil.typischeFehler ?? []).find((x) => qGleich(lieszahl(x.wert)?.q, z.q));
  return { richtig: false, fehlvorstellung: f?.fehlvorstellung ?? null };
}
function pruefeAufstellen(teil, eingabe) {
  const ohne = String(eingabe ?? '').replace(/^\s*[A-Za-z]\s*=\s*/, '');
  const ist = P(ohne);
  if (!ist) return { richtig: false, fehlvorstellung: null, nachbessern: 'term-lesen' };
  if (polyGleich(ist, P(teil.loesung))) return { richtig: true, fehlvorstellung: null };
  const f = (teil.typischeFehler ?? []).find((x) => polyGleich(P(x.wert), ist));
  return { richtig: false, fehlvorstellung: f?.fehlvorstellung ?? null };
}
const SPIEGEL = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
function pruefeErgebnis(a, eingabe, soll, zeichen) {
  const t = String(eingabe ?? '').replace(/^\s*[a-z]\s*=\s*/i, '');
  const z = lieszahl(t);
  if (!z) {
    // Ein Rechenausdruck mit dem richtigen Wert („15 : 3“) ist fast richtig.
    const p = P(t);
    if (p && [...p.keys()].every((k) => k === '') && qGleich(p.get('') ?? Q(0), soll)) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-ausrechnen' };
    return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-zahl-lesen' };
  }
  if (a.zeichen && qGleich(z.q, soll) && zeichen !== a.zeichen) return { richtig: false, fehlvorstellung: zeichen === SPIEGEL[a.zeichen] ? (a.gedreht ? 'ungl-nicht-gedreht' : 'ungl-zeichen-verwechselt') : 'ungl-grenze-verwechselt' };
  if (qGleich(z.q, soll)) return z.gekuerzt ? { richtig: true, fehlvorstellung: null } : { richtig: false, fehlvorstellung: 'kuerzen-nicht-vollstaendig', nachbessern: 'kuerzen' };
  const f = (a.typischeFehler ?? []).find((x) => qGleich(lieszahl(x.wert)?.q, z.q));
  return { richtig: false, fehlvorstellung: f?.fehlvorstellung ?? null };
}
// Die Kette: Jede Zeile folgt aus der Zeile davor mit der Umformung, die hinter der Zeile davor steht. Die letzte Zeile ist „x = Zahl“.
function pruefeKette(a, kette, v) {
  const zeilen = (kette ?? []).slice(1).filter((z) => String(z?.links ?? '').trim() || String(z?.rechts ?? '').trim());
  let alt = teileGleichung(a.gleichung), op = kette?.[0]?.op;
  const sollZahl = lieszahl(a.loesung)?.q;
  const start = a.bruch ? null : loesungsmenge(alt.links, alt.rechts, v);
  if (!zeilen.length) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-weiter', zeile: 1 };
  for (let i = 0; i < zeilen.length; i++) {
    const nr = i + 1, neu = { links: String(zeilen[i].links ?? '').trim(), rechts: String(zeilen[i].rechts ?? '').trim() };
    if (a.bruch ? !liesTerm(neu.links) || !liesTerm(neu.rechts) : !P(neu.links) || !P(neu.rechts)) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-lesen', zeile: nr };
    const u = String(op ?? '').replace(/^\s*\|?\s*/, '').trim() ? liesUmformung(op, Boolean(a.bruch)) : null;
    if (String(op ?? '').replace(/^\s*\|?\s*/, '').trim() && !u) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-umformung-lesen', zeile: nr };
    // Klasse 8, Kapitel 4: Die erste Zeile ist der Ansatz. Sie ist die Gleichung der Aufgabe (auch vereinfacht oder als ganzes Vielfaches).
    if (a.ansatz && i === 0) {
      if (!folgt(alt, neu, null) && !vielfaches(alt, neu)) {
        const f = (a.ansatzFehler ?? []).find((x) => { const g = teileGleichung(x.gleichung); return g && (folgt(g, neu, null) || vielfaches(g, neu)); });
        if (f) return { richtig: false, fehlvorstellung: f.fehlvorstellung, zeile: nr };
        if (gleicheMenge(loesungsmenge(neu.links, neu.rechts, v), start)) return { richtig: false, fehlvorstellung: null, nachbessern: 'lgs-ansatz', zeile: nr };
        return { richtig: false, fehlvorstellung: null, zeile: nr };
      }
      alt = neu; op = zeilen[i].op; continue;
    }
    if (a.bruch ? !folgtBruch(alt, neu, u, v) : !folgt(alt, neu, u)) {
      const gleich = a.bruch ? loestBruch(neu, v, sollZahl) : gleicheMenge(loesungsmenge(neu.links, neu.rechts, v), start);
      if (a.bruch && !gleich) return { richtig: false, fehlvorstellung: null, zeile: nr };
      // Die Zeile stimmt, nur die Umformung dahinter fehlt oder passt nicht: fast richtig.
      if (gleich) return { richtig: false, fehlvorstellung: null, nachbessern: u ? 'gl-umformung-passt' : 'gl-umformung-fehlt', zeile: nr };
      return { richtig: false, fehlvorstellung: zeilenFehler(alt, neu, u), zeile: nr };
    }
    alt = neu; op = zeilen[i].op;
  }
  const zahl = isoliert(alt, v);
  if (zahl == null) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-weiter', zeile: zeilen.length };
  const z = lieszahl(zahl);
  if (!z) return { richtig: false, fehlvorstellung: null, nachbessern: 'gl-ausrechnen', zeile: zeilen.length };
  if (!z.gekuerzt) return { richtig: false, fehlvorstellung: 'kuerzen-nicht-vollstaendig', nachbessern: 'kuerzen', zeile: zeilen.length };
  return { richtig: true, fehlvorstellung: null };
}
export const NACHBESSERN_GLEICHUNG = {
  'gl-weiter': 'Fast richtig: Deine Zeilen stimmen. Forme weiter um, bis x allein auf einer Seite steht und auf der anderen eine Zahl. Das kostet dich keinen Versuch.',
  'gl-umformung-fehlt': 'Fast richtig: Deine Zeile stimmt. Schreibe noch hinter die Zeile davor, wie du umgeformt hast, zum Beispiel „−2x“ oder „:3“. Das kostet dich keinen Versuch.',
  'gl-umformung-passt': 'Fast richtig: Deine Zeile stimmt, aber die Umformung hinter der Zeile davor passt nicht dazu. Schreibe die Umformung, die du wirklich gemacht hast. Das kostet dich keinen Versuch.',
  'gl-umformung-lesen': 'Die Umformung kann ich nicht lesen. Beginne mit +, −, · oder : und schreibe dahinter, was du rechnest, zum Beispiel „−2x“. Das kostet dich keinen Versuch.',
  'gl-lesen': 'Eine Seite deiner Zeile kann ich nicht lesen. Prüfe die Klammern und die Rechenzeichen. Das kostet dich keinen Versuch.',
  'gl-ausrechnen': 'Fast richtig: Der Wert stimmt. Rechne die Zahl noch aus. Das kostet dich keinen Versuch.',
  'lgs-ansatz': 'Fast richtig: Deine Zeile hat die richtige Lösung. In die erste Zeile gehört aber die Gleichung, die direkt aus den beiden Gleichungen entsteht. Das kostet dich keinen Versuch.',
  'gl-zahl-lesen': 'Das kann ich nicht als Zahl lesen. Schreibe eine Zahl, zum Beispiel 4, −2,5 oder 7/2. Das kostet dich keinen Versuch.',
};
// Die Eingabe als lesbarer Text (Lehrer-Dashboard, Auswertung).
export function gleichungText(a, e) {
  if (!e) return '';
  const t = [];
  for (const [i, x] of (a.vorab ?? []).entries()) if (e.vorab?.[i]) t.push(`${x.vor ?? ''} ${e.vorab[i]}`.trim());
  if (a.fuer && e.fuer) t.push(`x steht für: ${e.fuer}`);
  if (a.aufstellen && e.aufstellen) t.push(`${a.aufstellen.vor ?? ''}${e.aufstellen}${a.aufstellen.nach ?? ''}`.trim());
  if (a.weg === 'kette') {
    const k = e.kette ?? [], z = a.ansatz ? [] : [`${a.anzeige ?? a.gleichung}${k[0]?.op ? ` | ${k[0].op}` : ''}`];
    for (const x of k.slice(1)) if (x?.links || x?.rechts) z.push(`${x.links ?? ''} = ${x.rechts ?? ''}${x.op ? ` | ${x.op}` : ''}`);
    t.push(z.join(' ⟶ '));
  }
  if (a.weg === 'ergebnis' && e.x) t.push(`${a.variable ?? 'x'} ${a.zeichen ? e.zeichen ?? '?' : '='} ${e.x}`);
  if (a.paar && e.paar) t.push(`(${e.paar[0] ?? ''}; ${e.paar[1] ?? ''})`);
  if (a.probe && e.probe) t.push(`Probe: ${e.probe[0] ?? ''} und ${e.probe[1] ?? ''}`);
  if (a.punktprobe && e.punktprobe) t.push(`Punktprobe: (1) ${e.punktprobe[0] ?? ''} und ${e.punktprobe[1] ?? ''}, (2) ${e.punktprobe[2] ?? ''} und ${e.punktprobe[3] ?? ''}`);
  if (a.antwort && e.antwort) t.push(e.antwort);
  return t.join('; ');
}
// Die Lösung als Text: x = 5, mit Probe und Antwortsatz.
export function gleichungLoesung(a) {
  const v = a.variable ?? 'x', t = [];
  for (const x of a.vorab ?? []) t.push(`${x.vor ?? ''} ${x.art === 'wahl' ? x.optionen.find((o) => o.richtig).text : x.loesung}`.trim());
  if (a.fuer) t.push(`${v} steht für ${a.fuer.optionen.find((o) => o.richtig).text}`);
  if (a.aufstellen) t.push(`${a.aufstellen.vor ?? ''}${a.aufstellen.loesung}${a.aufstellen.nach ?? ''}`.trim());
  if (a.ansatz) t.push(a.gleichung);
  if (a.weg !== 'paar') t.push(`${v} ${a.zeichen ?? '='} ${a.loesung}`);
  if (a.paar) t.push(`Lösung (${a.paar.loesung[0]}; ${a.paar.loesung[1]})`);
  if (a.probe) { const g = teileGleichung(a.gleichung), s = lieszahl(a.loesung).q, w = a.bruch ? wertBei(g.links, v, bZahl(s.z, s.n)) : null, q = a.bruch ? Q(Number(w.z), Number(w.n)) : termWertBei(g.links, v, s); t.push(`Probe: beide Seiten ${zahlText(q)}`); }
  if (a.punktprobe) { const [x, y] = a.paar.loesung.map((z) => lieszahl(z).q); t.push(`Punktprobe: ${a.system.map((g, i) => `(${i + 1}) beide Seiten ${zahlText(seiteBei(teileGleichung(g).links, x, y))}`).join(', ')}`); }
  if (a.antwort) t.push(a.antwort.optionen.find((o) => o.richtig).text);
  return t.join('; ');
}
