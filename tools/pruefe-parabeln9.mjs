// Prüfungen für Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082).
// Der Prüfer liest jede Funktion aus ihrem Nachweis (rechte Seite von y = …, zum Beispiel '(x − 2)² + 1' oder '0,5x'), rechnet ihre
// Vorzahlen genau aus (src/schueler/term.js) und prüft unabhängig vom Erzeuger:
// - die Nachweise (Liste in tools/aufgaben/9-5-gemeinsam.mjs): Werte, Punkte auf der Parabel, Scheitel, Nullstellen, Schnittpunkte,
//   Anzahl der Nullstellen, Parameter, Diskriminante, Berühren, Rundungen, und ob die Antwort der Aufgabe dazu passt;
// - die Bilder: Jede Parabel im Koordinatensystem ist die aus dem Nachweis, Bildkarten zeigen genau einmal die richtige Parabel,
//   Punkte und Linien liegen im Bild; beim Zeichnen liegt das Beispiel auf der Parabel;
// - die Antworten zum Ankreuzen: genannte Scheitel, Gleichungen, Punkte, Nullstellen, Anzahlen und Formen sind richtig eingestuft,
//   Rechnungen in richtigen Antworten stimmen, Aussagen mit Zahlen werden nachgerechnet;
// - die Eingabe: Die Lösung wird so, wie sie dasteht, als richtig erkannt;
// - die Regeln der Fragerunde (Nils, 2026-12-03): F mit Bild und ohne Anforderungsbereich III, ganze Zahlen auf F und G, keine negativen
//   Lösungen auf F, Heftaufgaben nur auf M und E, Taschenrechner nur in 9.5.7 auf M und E, kein f(x), Minus als „−“.
// tools/pruefe-pool.mjs ruft pruefeParabel9Aufgabe für jede Aufgabe mit einem Lernziel 9.5.… auf.

import { liesTerm, polynom, pruefeTerm } from '../src/schueler/term.js';
import { pruefeAntwort } from '../src/schueler/logik.js';
import { musterLoesungen } from '../src/schueler/quadrat.js';
import { wert, naeherung, gleichungen } from './wurzel9.mjs';

export const istParabel9Lernziel = (id) => id.startsWith('9.5.');
// Gleichungen im Text für die allgemeine Prüfung: nur Rechnungen mit Zahlen. „y = x² + 3“ und „x₁ = 3“ sind keine Rechnungen.
// Ein Doppelpunkt direkt hinter einer Zahl leitet eine Rechnung ein („Bei x = 2: 2² + 2 = 6“), geteilt wird mit „ : “.
export const parabel9Gleichungen = (text) => gleichungen(String(text ?? '').replace(/([a-zA-Z])[₁₂]/g, '$1a').replace(/(?<=\S):\s/g, '. ')).filter((g) => !g.unlesbar).map((g) => ({ ...g, groesse: true }));

const EPS = 1e-9;
const gl = (u, v) => Number.isFinite(u) && Number.isFinite(v) && Math.abs(u - v) < EPS;
const T = (x) => `${x < -EPS ? '−' : ''}${String(Math.round(Math.abs(x) * 1e9) / 1e9).replace('.', ',')}`;
// Zahl aus einem Text: „−0,25“, „3⁄4“, „12“. NaN, wenn es keine Zahl ist.
export function zahl(t) {
  const s = String(t ?? '').trim().replace(/−/g, '-').replace(/\s/g, '');
  let m;
  if ((m = s.match(/^(-?\d+(?:,\d+)?)⁄(\d+(?:,\d+)?)$/))) return Number(m[1].replace(',', '.')) / Number(m[2].replace(',', '.'));
  return /^-?\d+(?:,\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
}
// Funktion aus der rechten Seite von y = …: { a, b, c } (a darf 0 sein: Gerade) oder null.
export function fn(text) {
  const p = polynom(liesTerm(String(text ?? '').trim()));
  if (!p || [...p.keys()].some((k) => !['x.x', 'x', ''].includes(k))) return null;
  const q = (k) => { const r = p.get(k); return r ? Number(r.z) / Number(r.n) : 0; };
  return { a: q('x.x'), b: q('x'), c: q('') };
}
const y = (f, x) => f.a * x * x + f.b * x + f.c;
const scheitel = (f) => (f.a === 0 ? null : { x: -f.b / (2 * f.a), y: f.c - (f.b * f.b) / (4 * f.a) });
const gleicheFn = (f, g) => Boolean(f && g) && gl(f.a, g.a) && gl(f.b, g.b) && gl(f.c, g.c);
// Lösungen von a x² + b x + c = 0 (sortiert); 'alle', wenn jede Zahl löst.
function loese({ a, b, c }) {
  if (Math.abs(a) < EPS) return Math.abs(b) < EPS ? (Math.abs(c) < EPS ? 'alle' : []) : [-c / b];
  const D = b * b - 4 * a * c;
  if (D < -EPS) return [];
  if (Math.abs(D) < EPS) return [-b / (2 * a)];
  const w = Math.sqrt(D);
  return [(-b - w) / (2 * a), (-b + w) / (2 * a)].sort((u, v) => u - v);
}
const minus = (f, g) => ({ a: f.a - g.a, b: f.b - g.b, c: f.c - g.c });
const nullstellen = (f) => loese(f);
const schnittpunkte = (f, g) => { const l = loese(minus(f, g)); return l === 'alle' ? 'alle' : l.map((x) => [x, y(f, x)]); };
const gleicheMenge = (u, v) => u.length === v.length && u.every((x) => v.some((w) => gl(x, w))) && v.every((x) => u.some((w) => gl(x, w)));
const gleichePunkte = (u, v) => u.length === v.length && u.every((p) => v.some((q) => gl(p[0], q[0]) && gl(p[1], q[1]))) && v.every((p) => u.some((q) => gl(p[0], q[0]) && gl(p[1], q[1])));
// Parabel im Bild: { a, d, e } wird zu { a, b, c }.
const ausBild = (p) => ({ a: p.a, b: -2 * p.a * p.d, c: p.a * p.d * p.d + p.e });

// ---------- Antworten lesen ----------
const lsgT = (l) => String(l?.loesung ?? '');
const ohneEinheit = (t) => String(t).replace(/\s+(?:m|m²|km⁄h|cm)\.?$/, '').replace(/\.$/, '');
const lueckeWert = (a, n) => (a.luecken?.[n] ? zahl(lsgT(a.luecken[n])) : NaN);
const richtige = (a) => (a.optionen ?? []).filter((o) => o.richtig);
// Zahlen, Punkte und Gleichungen in einem Antworttext.
const ZAHL = '−?\\d+(?:,\\d+)?(?:⁄\\d+)?';
const zahlenIn = (t) => (String(t).match(new RegExp(`(?<![\\w,⁄²])${ZAHL}`, 'g')) ?? []).map(zahl);
const punkteIn = (t) => [...String(t).matchAll(new RegExp(`\\((${ZAHL})\\|(${ZAHL})\\)`, 'g'))].map((m) => [zahl(m[1]), zahl(m[2])]);
const gleichungIn = (t) => { const m = String(t).match(/y = (.+?)(?=\.\s|\.$|$|,\s|:| und |\n)/); return m ? fn(m[1]) : null; };
const einsetzen = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? lsgT(a.luecken[n]).replace(/^(−)/, '($1') + (/^−/.test(lsgT(a.luecken[n])) ? ')' : '') : '?'));

// ---------- Aussagen ----------
// Stimmt die Aussage über die Parabel? true, false, 'allgemein' (ohne Zahlen, nicht nachrechenbar) oder null (Zahlen, aber nicht lesbar).
const EQ = 'y = (.+?)';
export function aussageStimmt(text, f0) {
  const t = String(text).trim().replace(/\.$/, '');
  let m;
  const F = (s) => (s == null ? f0 : fn(s));
  // Bezug: „Sie …“, „Ihr …“, „Die Parabel …“ (die der Aufgabe) oder „Die Parabel (zu) y = …“, „Bei y = …“.
  const bezug = t.match(new RegExp(`^(?:Die Parabel (?:zu )?${EQ}|Bei ${EQ},)(?= hat| ist| geht| berührt| erreicht| liegt)`));
  const f = bezug ? F(bezug[1] ?? bezug[2]) : /^(Sie|Ihr|Die Parabel|Der Scheitel|Der Punkt|Zum y-Wert)\b/.test(t) ? f0 : null;
  const rest = bezug ? t.slice(bezug[0].length).trim() : t.replace(/^(Sie|Die Parabel)\s+/, '');
  const z = (s) => zahl(s);
  if (f) {
    if ((m = rest.match(/^hat (zwei Nullstellen|genau eine Nullstelle|keine Nullstelle)$/))) return nullstellen(f).length === ['keine Nullstelle', 'genau eine Nullstelle', 'zwei Nullstellen'].indexOf(m[1]);
    if ((m = rest.match(new RegExp(`^hat (nur )?die Nullstellen? (${ZAHL})(?: und (${ZAHL}))?$`)))) { const l = nullstellen(f), soll = [z(m[2]), ...(m[3] ? [z(m[3])] : [])]; return m[1] || m[3] ? gleicheMenge(l, soll) : l.some((x) => gl(x, soll[0])); }
    if ((m = rest.match(new RegExp(`^ist die Normalparabel, um (${ZAHL}) nach (rechts|links)(?: und um (${ZAHL}) nach (oben|unten))? verschoben$`)))) { const s = scheitel(f); return gl(f.a, 1) && gl(s.x, (m[2] === 'rechts' ? 1 : -1) * z(m[1])) && gl(s.y, m[3] ? (m[4] === 'oben' ? 1 : -1) * z(m[3]) : 0); }
    if ((m = rest.match(new RegExp(`^ist die Normalparabel, um (${ZAHL}) nach (oben|unten) verschoben$`)))) { const s = scheitel(f); return gl(f.a, 1) && gl(s.x, 0) && gl(s.y, (m[2] === 'oben' ? 1 : -1) * z(m[1])); }
    if ((m = rest.match(new RegExp(`^geht durch (?:den Punkt )?[A-Z]?\\((${ZAHL})\\|(${ZAHL})\\)$`)))) return gl(y(f, z(m[1])), z(m[2]));
    if ((m = t.match(new RegExp(`^Der Punkt [A-Z]?\\((${ZAHL})\\|(${ZAHL})\\) liegt auf der Parabel$`)))) return gl(y(f, z(m[1])), z(m[2]));
    if ((m = rest.match(new RegExp(`^(?:Ihr |Der )?Scheitel(?:punkt)? (?:ist|liegt bei) S?\\((${ZAHL})\\|(${ZAHL})\\)$`))) || (m = rest.match(new RegExp(`^(?:hat den Scheitel(?:punkt)?|liegt der Scheitel(?:punkt)? bei) S?\\((${ZAHL})\\|(${ZAHL})\\)$`)))) { const s = scheitel(f); return Boolean(s) && gl(s.x, z(m[1])) && gl(s.y, z(m[2])); }
    if ((m = rest.match(new RegExp(`^liegt der Scheitel(?:punkt)? bei x = (${ZAHL})$`)))) { const s = scheitel(f); return Boolean(s) && gl(s.x, z(m[1])); }
    if ((m = rest.match(new RegExp(`^ist symmetrisch zur Geraden x = (${ZAHL})$`)))) { const s = scheitel(f); return Boolean(s) && gl(s.x, z(m[1])); }
    if (/^ist symmetrisch zur y-Achse$/.test(rest)) return gl(f.b, 0);
    if ((m = rest.match(/^ist (gestaucht|gestreckt|nach oben geöffnet|nach unten geöffnet|enger als die Normalparabel|weiter als die Normalparabel)$/))) return { gestaucht: Math.abs(f.a) < 1, gestreckt: Math.abs(f.a) > 1, 'nach oben geöffnet': f.a > 0, 'nach unten geöffnet': f.a < 0, 'enger als die Normalparabel': Math.abs(f.a) > 1, 'weiter als die Normalparabel': Math.abs(f.a) < 1 }[m[1]];
    if (/^berührt die x-Achse$/.test(rest)) return nullstellen(f).length === 1;
    if ((m = rest.match(new RegExp(`^erreicht y-Werte über (${ZAHL})$`)))) return f.a > 0 || scheitel(f).y > z(m[1]) + EPS;
    if ((m = t.match(new RegExp(`^Zum y-Wert (${ZAHL}) gibt es (zwei Punkte|genau einen Punkt|keinen Punkt) auf der Parabel$`)))) return loese({ ...f, c: f.c - z(m[1]) }).length === ['keinen Punkt', 'genau einen Punkt', 'zwei Punkte'].indexOf(m[2]);
  }
  if ((m = t.match(new RegExp(`^Liegt [A-Z]\\((${ZAHL})\\|(${ZAHL})\\) auf (?:der Parabel|${EQ}), (?:so|dann) liegt auch [A-Z]\\((${ZAHL})\\|(${ZAHL})\\) (?:auf der Parabel|darauf)$`)))) {
    const g = F(m[3]);
    if (!g) return null;
    return !gl(y(g, z(m[1])), z(m[2])) || gl(y(g, z(m[4])), z(m[5]));
  }
  if ((m = t.match(new RegExp(`^Die Parabeln zu ${EQ} und ${EQ} (haben einen gemeinsamen Punkt|sind gleich weit|haben denselben Scheitel)$`)))) {
    const f1 = fn(m[1]), f2 = fn(m[2]);
    if (!f1 || !f2) return null;
    if (m[3] === 'sind gleich weit') return gl(Math.abs(f1.a), Math.abs(f2.a));
    if (m[3] === 'haben denselben Scheitel') { const s1 = scheitel(f1), s2 = scheitel(f2); return gl(s1.x, s2.x) && gl(s1.y, s2.y); }
    const s = schnittpunkte(f1, f2);
    return s === 'alle' || s.length > 0;
  }
  if ((m = t.match(new RegExp(`^Die (?:Normalform|Scheitelform) von ${EQ} ist ${EQ}$`)))) { const f1 = fn(m[1]), f2 = fn(m[2]); return f1 && f2 ? gleicheFn(f1, f2) : null; }
  if ((m = t.match(new RegExp(`^Die Normalparabel mit dem Scheitel S\\((${ZAHL})\\|(${ZAHL})\\) geht durch \\((${ZAHL})\\|(${ZAHL})\\)$`)))) return gl((z(m[3]) - z(m[1])) ** 2 + z(m[2]), z(m[4]));
  if ((m = t.match(new RegExp(`^Hat eine Normalparabel die Nullstellen (${ZAHL}) und (${ZAHL}), so hat sie die Gleichung ${EQ}$`)))) { const g = fn(m[3]); return g ? gl(g.a, 1) && gleicheMenge(nullstellen(g), [z(m[1]), z(m[2])]) : null; }
  // Ohne Zahlen (nur mit Parametern wie a, c, d, e, p, q) ist es eine allgemeine Aussage; der Erzeuger begründet sie im Nachweis „frei“.
  const ohneParameter = t.replace(/y = [^,.]*[a-wz][^,.]*/g, '').replace(/[x(]?[a-z]\)/g, '');
  if (/\(\s*−?\d/.test(ohneParameter) || /y = [x²\d\s+−·(),]+(?=$|[ ,.])/.test(t.replace(/y = [^,.]*[a-wz]/g, ''))) return null;
  return 'allgemein';
}

// ---------- Nachweise ----------
// Die Zahl, die die Aufgabe als Antwort erwartet: Lücke, Lösung oder die richtige Antwort zum Ankreuzen.
function antworten(a, luecke) {
  if (luecke) return a.luecken?.[luecke] ? [zahl(lsgT(a.luecken[luecke]))] : [NaN];
  if (a.format === 'zahl') return [zahl(String(a.loesung))];
  if (a.format === 'auswahl') return richtige(a).flatMap((o) => zahlenIn(ohneEinheit(o.text)));
  return [];
}
function nachweisMaengel(a) {
  const m = [], opts = a.optionen ?? [];
  const N = a.nachweis ?? [];
  const nur = (art) => N.filter((n) => n.art === art);
  for (const n of N) {
    const f = n.f != null ? fn(n.f) : null;
    if (n.f != null && !f) { m.push(`Nachweis ${n.art}: ${n.f} ist keine Funktion y = ax² + bx + c`); continue; }
    const q = `Nachweis ${n.art}`;
    switch (n.art) {
      case 'wert': {
        const x = zahl(n.x), w = zahl(n.y);
        if (!gl(y(f, x), w)) { m.push(`${q}: Für x = ${n.x} ist y = ${T(y(f, x))}, nicht ${n.y}`); break; }
        if (!n.ziel) break;
        const soll = n.was === 'x' ? x : w;
        const ist = antworten(a, n.ziel?.luecke);
        if (!ist.length) m.push(`${q}: keine Antwort zum Vergleichen`);
        else if (a.format === 'auswahl' ? !ist.some((v) => gl(v, soll)) : !ist.every((v) => gl(v, soll))) m.push(`${q}: Die Antwort ist ${T(soll)}, nicht ${ist.map(T).join(', ')}`);
        break;
      }
      case 'liegt': {
        const auf = gl(y(f, zahl(n.x)), zahl(n.y));
        if (auf !== n.ist) m.push(`${q}: (${n.x}|${n.y}) liegt ${auf ? '' : 'nicht '}auf y = ${n.f}`);
        break;
      }
      case 'scheitel': {
        const s = scheitel(f);
        if (!s || !gl(s.x, zahl(n.x)) || !gl(s.y, zahl(n.y))) { m.push(`${q}: Der Scheitel von y = ${n.f} ist ${s ? `(${T(s.x)}|${T(s.y)})` : 'keiner'}`); break; }
        if (n.lx && !gl(lueckeWert(a, n.lx), s.x)) m.push(`${q}: Lücke ${n.lx} ist ${T(s.x)}`);
        if (n.ly && !gl(lueckeWert(a, n.ly), s.y)) m.push(`${q}: Lücke ${n.ly} ist ${T(s.y)}`);
        break;
      }
      case 'gleich': if (!gleicheFn(f, fn(n.g))) m.push(`${q}: y = ${n.f} und y = ${n.g} sind verschieden`); break;
      case 'gl': {
        if (n.zeile) {
          const e = einsetzen(n.zeile, a), g = e.startsWith('y = ') ? fn(e.slice(4)) : null;
          if (!gleicheFn(f, g)) m.push(`${q}: ${e} ist nicht y = ${n.f}`);
        } else if (a.format === 'term') { if (!gleicheFn(f, fn(a.loesung))) m.push(`${q}: Die Lösung ${a.loesung} ist nicht ${n.f}`); }
        else if (a.format === 'auswahl') for (const o of opts) { const g = gleichungIn(o.text); if (g && gleicheFn(f, g) !== o.richtig) m.push(`${q}: „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'nullst': {
        const l = nullstellen(f), soll = n.werte.map(zahl);
        if (l === 'alle' || !gleicheMenge(l, soll)) { m.push(`${q}: Die Nullstellen von y = ${n.f} sind ${l === 'alle' ? 'alle Zahlen' : l.map(T).join(' und ') || 'keine'}`); break; }
        if (n.luecken) { if (!gleicheMenge(n.luecken.map((k) => lueckeWert(a, k)), l)) m.push(`${q}: In den Lücken stehen nicht die Nullstellen`); }
        else if (a.format === 'loesungen' && nur('nullst').length === 1 && a.was === 'nullstelle') { if (!gleicheMenge(a.loesungen.map(zahl), l)) m.push(`${q}: Die Lösungen der Aufgabe sind nicht die Nullstellen`); }
        break;
      }
      case 'stellen': {
        const l = loese({ ...f, c: f.c - zahl(n.y) }), soll = n.werte.map(zahl);
        if (l === 'alle' || !gleicheMenge(l, soll)) { m.push(`${q}: y = ${n.y} gilt bei x = ${l === 'alle' ? 'allen' : l.map(T).join(' und ') || '(keiner Stelle)'}`); break; }
        if (a.format === 'loesungen' && !gleicheMenge(a.loesungen.map(zahl), l)) m.push(`${q}: Die Lösungen der Aufgabe sind nicht ${l.map(T).join(' und ')}`);
        break;
      }
      case 'schnitt': {
        const g = fn(n.g);
        if (!g) { m.push(`${q}: y = ${n.g} ist nicht lesbar`); break; }
        const s = schnittpunkte(f, g), soll = n.punkte.map(([u, v]) => [zahl(u), zahl(v)]);
        if (s === 'alle' || !gleichePunkte(s, soll)) { m.push(`${q}: Die Schnittpunkte sind ${s === 'alle' ? 'alle Punkte' : s.map((p) => `(${T(p[0])}|${T(p[1])})`).join(' und ') || 'keine'}`); break; }
        if (n.luecken) { const ist = n.luecken.map(([u, v]) => [lueckeWert(a, u), lueckeWert(a, v)]); if (!gleichePunkte(ist, s)) m.push(`${q}: In den Lücken stehen nicht die Schnittpunkte`); }
        else if (a.format === 'loesungen' && a.was === 'schnittpunkt') { const ist = a.loesungen.map((t) => t.split('|').map(zahl)); if (!gleichePunkte(ist, s)) m.push(`${q}: Die Lösungen der Aufgabe sind nicht die Schnittpunkte`); }
        else if (a.format === 'gitter' && a.eingabe === 'punkte') { if (!gleichePunkte(a.loesung ?? [], s)) m.push(`${q}: Die Punkte zum Markieren sind nicht die Schnittpunkte`); }
        else if (a.format === 'auswahl') for (const o of opts) {
          const k = o.text.match(/^(Keine|Genau eine|Zwei) Kreuzung|^(Keinen|Genau einen|Zwei) Schnittpunkt/);
          if (k) { const i = ['keine', 'genau eine', 'zwei'].indexOf((k[1] ?? k[2]).toLowerCase().replace(/n$/, '')); if ((i === s.length) !== o.richtig) m.push(`${q}: „${o.text}“ ist falsch eingestuft`); continue; }
          const p = punkteIn(o.text);
          if (p.length && p.every((x) => s.some((y2) => gl(x[0], y2[0]) && gl(x[1], y2[1]))) !== o.richtig) m.push(`${q}: „${o.text}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'beruehrt': { const g = fn(n.g); const s = g && schnittpunkte(f, g); if (!s || s === 'alle' || s.length !== 1 || gl(f.a, g.a)) m.push(`${q}: y = ${n.g} berührt y = ${n.f} nicht`); break; }
      case 'anzahl': {
        const l = nullstellen(f);
        if (l === 'alle' || l.length !== n.n) { m.push(`${q}: y = ${n.f} hat ${l === 'alle' ? 'unendlich viele' : l.length} Nullstellen, nicht ${n.n}`); break; }
        if (n.karte != null) break;
        if (a.format === 'auswahl' && nur('anzahl').length === 1) for (const o of opts) {
          const k = o.text.match(/(Zwei|Genau eine|Keine|zwei|genau eine|keine) Nullstellen?\b/);
          if (!k) continue;
          if ((['keine', 'genau eine', 'zwei'].indexOf(k[1].toLowerCase()) === n.n) !== o.richtig) m.push(`${q}: „${o.text}“ ist falsch eingestuft`);
        }
        if (a.format === 'zahl' && a.loesung !== n.n) m.push(`${q}: Die Antwort ist ${n.n}`);
        break;
      }
      case 'diskriminante': {
        if (!gl(f.a, 1)) { m.push(`${q}: nur für y = x² + px + q`); break; }
        const D = (f.b / 2) ** 2 - f.c;
        if (!gl(lueckeWert(a, n.luecke), D)) m.push(`${q}: (p : 2)² − q ist ${T(D)}`);
        break;
      }
      case 'parameter': {
        const s = scheitel(f), w = { a: f.a, d: s?.x, e: s?.y, c: f.c }[n.was];
        if (w == null) { m.push(`${q}: unbekannter Parameter ${n.was}`); break; }
        const ist = a.luecken?.[n.was] ? [lueckeWert(a, n.was)] : antworten(a);
        if (!ist.length || (a.format === 'auswahl' ? !ist.some((v) => gl(v, w)) : !ist.every((v) => gl(v, w)))) m.push(`${q}: ${n.was} ist ${T(w)}, nicht ${ist.map(T).join(', ') || '(keine Antwort)'}`);
        break;
      }
      case 'pq': {
        if (!gl(f.a, 1)) { m.push(`${q}: nur für y = x² + px + q`); break; }
        const w = n.was === 'p' ? f.b : f.c;
        const ist = n.luecke ? [lueckeWert(a, n.luecke)] : antworten(a);
        if (!ist.length || !ist.every((v) => gl(v, w))) m.push(`${q}: ${n.was} ist ${T(w)}, nicht ${ist.map(T).join(', ')}`);
        break;
      }
      case 'form': {
        if (a.format !== 'auswahl' || nur('form').length !== 1) break;
        for (const o of opts) {
          const t = o.text, falsch = [];
          if (/nach oben (geöffnet|offen)/.test(t) && f.a < 0) falsch.push('oben');
          if (/nach unten (geöffnet|offen)/.test(t) && f.a > 0) falsch.push('unten');
          if (/gestreckt|enger als/.test(t) && !(Math.abs(f.a) > 1 + EPS)) falsch.push('gestreckt');
          if (/gestaucht|weiter als/.test(t) && !(Math.abs(f.a) < 1 - EPS)) falsch.push('gestaucht');
          if (/genauso weit wie die Normalparabel|eine Normalparabel/.test(t) && !gl(Math.abs(f.a), 1)) falsch.push('Normalparabel');
          const beschreibt = /nach (oben|unten)|gestreckt|gestaucht|enger|weiter|Normalparabel/.test(t);
          if (beschreibt && !/^Das stimmt\.( |$)/.test(t) && (falsch.length === 0) !== o.richtig) m.push(`${q}: „${t}“ ist falsch eingestuft`);
        }
        break;
      }
      case 'bild': {
        const b = a.bild?.art === 'gitter' ? a.bild : a.gitter;
        const im = [...(b?.parabeln ?? []).map((p) => ({ n: p.n, f: ausBild(p) })), ...(b?.linien ?? []).filter((l) => l.art === 'gerade').map((l) => ({ n: l.n, f: linieFn(l) }))];
        const t = n.n ? im.filter((x) => x.n === n.n) : im.filter((x) => (b?.parabeln ?? []).length + (b?.linien ?? []).length === 1 || x.f.a !== 0);
        if (t.length !== 1 || !gleicheFn(t[0].f, f)) m.push(`${q}: ${n.n ?? 'Die Parabel'} im Bild ist nicht y = ${n.f}`);
        if (a.format === 'zuordnen' && n.n) for (const p of a.paare ?? []) {
          if (!p.links.endsWith(n.n)) continue;
          const g = p.rechts.startsWith('y = ') ? fn(p.rechts.slice(4)) : null;
          const k = p.rechts.match(/^(Zwei|Genau eine|Keine) Nullstellen?$/);
          if (g ? !gleicheFn(g, f) : k ? ['Keine', 'Genau eine', 'Zwei'].indexOf(k[1]) !== nullstellen(f).length : true) m.push(`${q}: ${p.links} passt nicht zu ${p.rechts}`);
        }
        break;
      }
      case 'karte': {
        const zeigt = (o) => (o.bild?.parabeln ?? []).length === 1 && gleicheFn(ausBild(o.bild.parabeln[0]), f);
        const anzahlKarten = nur('anzahl').some((x) => x.karte != null);
        if (!anzahlKarten) for (const o of opts) if (zeigt(o) !== o.richtig) m.push(`${q}: Bildkarte ${o.text} ${zeigt(o) ? 'zeigt' : 'zeigt nicht'} y = ${n.f}`);
        break;
      }
      case 'zeichnen': {
        const b = a.bedingung;
        if (a.format !== 'gitter' || a.eingabe !== 'parabel' || b?.art !== 'parabel') { m.push(`${q}: keine Aufgabe zum Parabelzeichnen`); break; }
        if (!gleicheFn(ausBild(b), f)) m.push(`${q}: Die Bedingung ist nicht y = ${n.f}`);
        if (!Array.isArray(a.beispiel) || a.beispiel.length !== 5 || !a.beispiel.every(([u, v]) => gl(y(f, u), v))) m.push(`${q}: Das Beispiel hat nicht fünf Punkte auf der Parabel`);
        else if (!a.beispiel.some(([u, v]) => gl(u, b.d) && gl(v, b.e))) m.push(`${q}: Der Scheitel fehlt im Beispiel`);
        for (const t of a.typischeFehler ?? []) if (t.bedingung?.art === 'parabel' && gleicheFn(ausBild(t.bedingung), f)) m.push(`${q}: typischer Fehler ist gleich der Lösung`);
        break;
      }
      case 'runden': {
        const w = naeherung(wert(n.term));
        if (!Number.isFinite(w)) { m.push(`${q}: ${n.term} lässt sich nicht rechnen`); break; }
        const r = Math.round(w * 10 ** n.stellen) / 10 ** n.stellen;
        const ist = n.luecke ? [lueckeWert(a, n.luecke)] : antworten(a);
        if (!ist.length || (a.format === 'auswahl' ? !ist.some((v) => gl(v, r)) : !ist.every((v) => gl(v, r)))) m.push(`${q}: gerundet ist es ${T(r)}, nicht ${ist.map(T).join(', ')}`);
        break;
      }
      case 'rechnung':
        for (const z of n.zeilen) for (const g of parabel9Gleichungen(einsetzen(z, a))) if (!g.ok) m.push(`${q}: ${g.ganz} stimmt nicht`);
        break;
      case 'aussagen': {
        const f0 = gleichungIn(a.text);
        let gerechnet = 0;
        for (const o of opts) {
          const s = aussageStimmt(o.text, f0);
          if (s === null) m.push(`${q}: „${o.text}“ lässt sich nicht nachrechnen`);
          else if (s !== 'allgemein') { gerechnet++; if (s !== o.richtig) m.push(`${q}: „${o.text}“ ist falsch eingestuft`); }
        }
        if (gerechnet < opts.length && !N.some((x) => x.art === 'frei')) m.push(`${q}: allgemeine Aussagen brauchen einen Grund (Nachweis frei)`);
        break;
      }
      case 'paare': break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  // Ein einziger Scheitel: Antworten mit einem Scheitelpunkt oder einer Gleichung sind genau dann richtig, wenn der Scheitel stimmt.
  const sch = nur('scheitel');
  if (a.format === 'auswahl' && sch.length === 1 && !sch[0].lx && !N.some((n) => ['gl', 'gleich', 'form', 'anzahl', 'nullst', 'karte', 'schnitt'].includes(n.art))) {
    const s = scheitel(fn(sch[0].f));
    for (const o of opts) {
      const p = [...o.text.matchAll(new RegExp(`S\\((${ZAHL})\\|(${ZAHL})\\)`, 'g'))].map((x) => [zahl(x[1]), zahl(x[2])]);
      const g = gleichungIn(o.text);
      const v = o.text.match(new RegExp(`^Um (${ZAHL}) nach (rechts|links) und um (${ZAHL}) nach (oben|unten)`));
      let ok = null;
      if (p.length === 1) ok = gl(p[0][0], s.x) && gl(p[0][1], s.y);
      else if (g) { const t = scheitel(g); ok = Boolean(t) && gl(t.x, s.x) && gl(t.y, s.y); }
      else if (v) ok = gl((v[2] === 'rechts' ? 1 : -1) * zahl(v[1]), s.x) && gl((v[4] === 'oben' ? 1 : -1) * zahl(v[3]), s.y);
      if (ok !== null && ok !== o.richtig) m.push(`Nachweis scheitel: „${o.text}“ ist falsch eingestuft`);
    }
  }
  // Punkte zum Ankreuzen („P(3|13)“): richtig genau dann, wenn der Punkt auf der Parabel liegt.
  const lg = nur('liegt');
  if (a.format === 'auswahl' && lg.length && new Set(lg.map((n) => n.f)).size === 1) {
    const f = fn(lg[0].f);
    for (const o of opts) {
      const p = o.text.match(new RegExp(`^[A-Z]\\((${ZAHL})\\|(${ZAHL})\\)$`));
      if (p && gl(y(f, zahl(p[1])), zahl(p[2])) !== o.richtig) m.push(`Nachweis liegt: „${o.text}“ ist falsch eingestuft`);
    }
  }
  // Ja oder Nein: Der Punkt liegt auf allen Linien (Kreuzung) oder auf der Parabel.
  if (a.format === 'auswahl' && lg.length) {
    const ja = lg.every((n) => n.ist);
    for (const o of richtige(a)) if (/^(Ja|Nein)\b/.test(o.text) && /^Ja\b/.test(o.text) !== ja) m.push('Nachweis liegt: Die richtige Antwort sagt das Falsche');
  }
  // Nullstellen in Antworten: „Die Nullstellen sind 5 und −5.“, „Auch x = 0 ist eine Nullstelle“.
  const ns = nur('nullst');
  if (a.format === 'auswahl' && ns.length === 1) {
    const l = nullstellen(fn(ns[0].f));
    for (const o of opts) {
      let k = o.text.match(new RegExp(`Die Nullstellen? (?:sind|ist) (${ZAHL})(?: und (${ZAHL}))?`)), ok = null;
      if (k) ok = gleicheMenge(l, [zahl(k[1]), ...(k[2] ? [zahl(k[2])] : [])]);
      else if ((k = o.text.match(new RegExp(`Auch x = (${ZAHL}) ist eine Nullstelle`)))) ok = l.some((x) => gl(x, zahl(k[1])));
      if (ok !== null && ok !== o.richtig) m.push(`Nachweis nullst: „${o.text}“ ist falsch eingestuft`);
    }
  }
  // Gleich: Antworten mit einer Gleichung sind genau dann richtig, wenn sie dieselbe Funktion beschreiben.
  const gs = nur('gleich');
  if (a.format === 'auswahl' && gs.length === 1) {
    const f = fn(gs[0].f);
    for (const o of opts) { const g = gleichungIn(o.text); if (g && gleicheFn(f, g) !== o.richtig) m.push(`Nachweis gleich: „${o.text}“ ist falsch eingestuft`); }
  }
  return m;
}
// Gerade im Bild durch zwei Punkte als Funktion (senkrechte Linien: null).
function linieFn(l) {
  const [x1, y1] = l.a, [x2, y2] = l.b;
  if (x1 === x2) return null;
  const s = (y2 - y1) / (x2 - x1);
  return { a: 0, b: s, c: y1 - s * x1 };
}

// ---------- Bilder ----------
function gitterMaengel(g, wo) {
  const m = [];
  if (!g) return m;
  const [ox, oy] = g.ursprung ?? [0, 0], r = { x0: -ox, x1: g.b - ox, y0: -oy, y1: g.h - oy };
  const drin = (p) => Array.isArray(p) && p[0] >= r.x0 && p[0] <= r.x1 && p[1] >= r.y0 && p[1] <= r.y1;
  if (!(g.b >= 3 && g.b <= 18 && g.h >= 3 && g.h <= 16)) m.push(`${wo}: Größe passt nicht (${g.b} × ${g.h})`);
  if (g.achsen && !(ox >= 0 && ox <= g.b && oy >= 0 && oy <= g.h)) m.push(`${wo}: Der Nullpunkt liegt nicht im Bild`);
  for (const p of g.parabeln ?? []) {
    if (!(p.a !== 0 && Number.isFinite(p.d) && Number.isFinite(p.e))) { m.push(`${wo}: Parabel ohne a, d oder e`); continue; }
    // Der Scheitel liegt im Bild, und links und rechts sieht man die Parabel steigen (oder fallen).
    if (!drin([p.d, p.e])) m.push(`${wo}: Der Scheitel von ${p.n ?? 'der Parabel'} liegt nicht im Bild`);
    const f = ausBild(p);
    if (!drin([p.d - 1, y(f, p.d - 1)]) && !drin([p.d + 1, y(f, p.d + 1)])) m.push(`${wo}: Von ${p.n ?? 'der Parabel'} ist neben dem Scheitel nichts zu sehen`);
  }
  for (const l of g.linien ?? []) if (!drin(l.a) || !drin(l.b) || (l.a[0] === l.b[0] && l.a[1] === l.b[1])) m.push(`${wo}: Linie ${l.n ?? ''} liegt außerhalb`);
  for (const p of g.punkte ?? []) if (!drin([p.x, p.y])) m.push(`${wo}: Punkt ${p.n} liegt außerhalb`);
  const namen = [...(g.parabeln ?? []), ...(g.linien ?? [])].map((x) => x.n).filter(Boolean);
  if (new Set(namen).size !== namen.length) m.push(`${wo}: Name doppelt`);
  if (namen.some((n) => !/^(p[₁₂₃]|g|h)$/.test(n))) m.push(`${wo}: Parabeln heißen p₁, p₂, p₃, Geraden g`);
  return m;
}
function bildMaengel(a) {
  const m = [];
  if (a.bild && a.bild.art !== 'gitter') m.push(`Bild der Art ${a.bild.art} gibt es in diesem Kapitel nicht`);
  if (a.bild) m.push(...gitterMaengel(a.bild, 'Bild'));
  for (const o of a.optionen ?? []) if (o.bild) { if (o.bild.art !== 'gitter') m.push(`Bildkarte ${o.text}: Bildart ${o.bild.art}`); else m.push(...gitterMaengel(o.bild, `Bildkarte ${o.text}`)); }
  // Wertetabelle neben dem Auftrag: Jeder y-Wert gehört zur Funktion des ersten Nachweises.
  if (a.daten) {
    const n = (a.nachweis ?? []).find((x) => x.f != null), f = n && fn(n.f), [kopf, zeile] = [a.daten.kopf ?? [], a.daten.zeilen?.[0] ?? []];
    if (kopf[0] !== 'x' || zeile[0] !== 'y' || zeile.length !== kopf.length) m.push('Tabelle: Kopf x und Zeile y mit gleich vielen Zellen');
    else if (f) for (let i = 1; i < kopf.length; i++) if (!gl(y(f, zahl(kopf[i])), zahl(zeile[i]))) m.push(`Tabelle: Für x = ${kopf[i]} ist y = ${T(y(f, zahl(kopf[i])))}`);
  }
  if (a.format === 'gitter') {
    m.push(...gitterMaengel(a.gitter, 'Gitter'));
    if (a.bild) m.push('Gitterzeichnen zeigt schon ein Gitter und braucht kein weiteres Bild');
    const g = a.gitter, [ox, oy] = g?.ursprung ?? [0, 0];
    const drin = (p) => Array.isArray(p) && Number.isInteger(p[0]) && Number.isInteger(p[1]) && p[0] >= -ox && p[0] <= g.b - ox && p[1] >= -oy && p[1] <= g.h - oy;
    if (a.eingabe === 'parabel') {
      if (!(a.beispiel ?? []).every(drin)) m.push('Gitter: Ein Punkt des Beispiels liegt nicht im Gitter');
      if (!(a.nachweis ?? []).some((n) => n.art === 'zeichnen')) m.push('Gitter: Parabelzeichnen ohne Nachweis zeichnen');
      for (const t of a.typischeFehler ?? []) if (!['parabel', 'knick'].includes(t.bedingung?.art)) m.push('Gitter: typischer Fehler ohne Bedingung parabel oder knick');
    } else if (a.eingabe === 'punkte') {
      if (!Array.isArray(a.loesung) || !a.loesung.length || !a.loesung.every(drin)) m.push('Gitter: Lösung liegt nicht im Gitter');
      for (const t of a.typischeFehler ?? []) if (!Array.isArray(t.punkte) || !t.punkte.every(drin) || gleichePunkte(t.punkte, a.loesung ?? [])) m.push('Gitter: typischer Fehler liegt außerhalb oder ist gleich der Lösung');
      // Markierte Punkte: Jeder Punkt der Lösung hat einen Nachweis (Wert, Schnittpunkt, Nullstelle oder Scheitel).
      const belegt = (p) => (a.nachweis ?? []).some((n) => (n.art === 'wert' && gl(zahl(n.x), p[0]) && gl(zahl(n.y), p[1])) || (n.art === 'schnitt' && n.punkte.some(([u, v]) => gl(zahl(u), p[0]) && gl(zahl(v), p[1])))
        || (n.art === 'nullst' && gl(p[1], 0) && n.werte.some((u) => gl(zahl(u), p[0]))) || (n.art === 'scheitel' && gl(zahl(n.x), p[0]) && gl(zahl(n.y), p[1])));
      for (const p of a.loesung ?? []) if (!belegt(p)) m.push(`Gitter: Der Punkt (${p.join('|')}) steht in keinem Nachweis`);
    } else m.push('Gitter: eingabe muss parabel oder punkte sein');
  }
  return m;
}

// ---------- Format ----------
const zahlVon = (t) => zahl(String(t));
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  const w = (l?.typischeFehler ?? []).map((f) => zahlVon(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert)) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl`);
    if (gl(zahlVon(f.wert), zahlVon(l.loesung))) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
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
  if (a.format === 'loesungen') {
    const lesbar = (t) => (a.was === 'schnittpunkt' ? /^−?\d+(,\d+)?\|−?\d+(,\d+)?$/.test(t) : Number.isFinite(zahl(t)));
    if (!Array.isArray(a.loesungen) || a.loesungen.length > 2 || a.loesungen.some((t) => !lesbar(t))) return [...m, 'Format loesungen: keine, eine oder zwei lesbare Lösungen'];
    if (a.loesungen.length === 2 && a.loesungen[0] === a.loesungen[1]) m.push('Format loesungen: zweimal dieselbe Lösung');
    if (a.was && !['nullstelle', 'schnittpunkt'].includes(a.was)) m.push(`Format loesungen: was ${a.was} gibt es nicht`);
    const r = pruefeAntwort(a, musterLoesungen(a));
    if (!r.richtig || r.nachbessern) m.push('Format loesungen: Die getippte Lösung wird nicht als richtig erkannt');
    if (a.loesungen.length === 2 && !pruefeAntwort(a, { anzahl: 2, werte: [a.loesungen[1], a.loesungen[0]] }).richtig) m.push('Format loesungen: Die vertauschte Reihenfolge wird nicht als richtig erkannt');
    const k = (l) => [...l].sort().join('/'), gesehen = new Set([k(a.loesungen)]);
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      if (!Array.isArray(f.werte) || f.werte.length > 2 || f.werte.some((t) => !lesbar(t))) { m.push('Format loesungen: typischer Fehler nicht lesbar'); continue; }
      if (gesehen.has(k(f.werte))) m.push(`Format loesungen: typischer Fehler ${f.werte.join(' und ')} doppelt oder gleich der Lösung`);
      gesehen.add(k(f.werte));
      const e = pruefeAntwort(a, { anzahl: f.werte.length, werte: f.werte });
      if (e.richtig || e.fehlvorstellung !== f.fehlvorstellung) m.push(`Format loesungen: Der typische Fehler ${f.werte.join(' und ')} wird nicht mit ${f.fehlvorstellung} erkannt`);
    }
  }
  if (a.format === 'term') {
    if (!liesTerm(a.loesung)) return [...m, 'Format term: Die Lösung lässt sich nicht lesen'];
    const r = pruefeTerm(a, a.loesung);
    if (!r?.richtig || r.nachbessern) m.push(`Format term: Die Lösung ${a.loesung} wird nicht als richtig erkannt`);
    if (/²/.test(a.loesung) && !a.hoch) m.push('Format term: Die Taste ² fehlt (hoch: 2)');
    for (const f of a.typischeFehler ?? []) {
      if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
      if (gleicheFn(fn(f.wert), fn(a.loesung))) m.push(`typischer Fehler ${f.wert} ist gleichwertig zur Lösung`);
      if (pruefeTerm(a, f.wert)?.richtig) m.push(`typischer Fehler ${f.wert} wird als richtig erkannt`);
    }
  }
  if (a.format === 'gitter') for (const f of a.typischeFehler ?? []) if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  if (a.toleranz != null && !a.taschenrechner) m.push('Toleranz gibt es nur mit Taschenrechner');
  for (const l of Object.values(a.luecken ?? {})) if (l.toleranz != null && !a.taschenrechner) m.push('Toleranz gibt es nur mit Taschenrechner');
  if (!['zahl', 'luecken', 'tabelle', 'auswahl', 'zuordnen', 'term', 'loesungen', 'gitter'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Regeln der Fragerunde ----------
const hatBild = (a) => Boolean(a.bild || a.gitter || (a.optionen ?? []).some((o) => o.bild));
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {}).map(String)].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ-])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/\bf\(x\)|\bg\(x\)/.test(sicht)) m.push('kein f(x): Parabeln heißen p₁, p₂, p₃, Geraden g');
  if (a.heftaufgabe && !['M', 'E'].includes(a.niveau)) m.push('Heftaufgaben gibt es nur auf M und E');
  const tr = Boolean(a.taschenrechner) || /Taschenrechner/.test(sicht);
  if (tr && !(a.lernziel.startsWith('9.5.7-') && ['M', 'E'].includes(a.niveau))) m.push('Taschenrechner nur in 9.5.7 auf M und E');
  if (/(?<![\d,])1x\b/.test(sicht)) m.push('„1x“ schreibt man „x“');
  if (/\+ −|− −|\+ \+/.test(sicht.replace(/„[^“]*“/g, ''))) m.push('zwei Rechenzeichen hintereinander');
  const lsg = [...(a.loesungen ?? []).flatMap((t) => String(t).split('|')), ...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
  if (['F', 'G'].includes(a.niveau) && lsg.some((t) => /[,⁄]/.test(t))) m.push('auf F und G sind alle Lösungen ganze Zahlen');
  if (a.niveau === 'F' && lsg.some((t) => /^−/.test(t)) && !/x-Achse|links|Nullstelle|Kreuzung|Scheitel/.test(a.text)) m.push('auf F gibt es keine negativen Lösungen');
  if (a.niveau === 'F' && /\d,\d/.test(sicht)) m.push('auf F gibt es keine Dezimalzahlen');
  if (a.niveau === 'F' && !hatBild(a)) m.push('auf F braucht jede Aufgabe ein Bild');
  if (a.niveau === 'F' && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  return m;
}

export function pruefeParabel9Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...bildMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen stimmen: im Auftrag (außer jemandem zugeschrieben), in den Hilfen und in den richtigen Antworten.
  const text = einsetzen(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|erhält|Zeile \d/.test(z))) for (const g of parabel9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of richtige(a)) for (const g of parabel9Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
