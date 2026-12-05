// Gemeinsame Bausteine für Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082).
// Fragerunde mit Nils (2026-12-03, „alle wie empfohlen“):
// - F hat immer ein Bild, nur die Normalparabel (a = 1) und ganze Zahlen; Scheitel und Nullstellen liegen auf Gitterpunkten. Ablesen,
//   Zuordnen und Lückentext. G rechnet mit negativen Zahlen und mit a = −1, 2 und 1⁄2, die Rechenwege sind gelenkt. M nimmt Dezimalzahlen
//   und Brüche, die quadratische Ergänzung, die Lösungsformel, Rückwärtsaufgaben und zweischrittige Sachaufgaben dazu. E rechnet mit
//   Parametern, sucht Fehler, begründet und hat ungerade p (Scheitel mit ,5 und ,25).
// - Geschrieben wird y = x² + px + q (Normalform), y = (x − d)² + e (Scheitelform), y = ax² + c und y = a(x − d)² + e. Nie f(x).
//   Parabeln heißen p₁, p₂, p₃, eine Gerade heißt g.
// - Wörter: Parabel, Normalparabel, Scheitelpunkt und Nullstelle auf allen Stufen; „nach oben/unten geöffnet“, „gestreckt“, „gestaucht“ und
//   „Symmetrieachse“ ab G; „Scheitelform“, „Normalform“, „quadratische Ergänzung“ und „Schnittpunkt“ ab M (auf F und G „Kreuzung“).
// - Kein Taschenrechner in 5.1 bis 5.6. Nur in 5.7 auf M und E (Band „Taschenrechner erlaubt“), gerundet auf eine Stelle nach dem Komma.
// - Parabel zeichnen: Das Kind tippt den Scheitelpunkt und links und rechts je zwei Gitterpunkte an, das Programm zieht die Parabel.
//
// Nachweise (tools/pruefe-parabeln9.mjs rechnet jeden genau nach; eine Funktion steht als rechte Seite ihrer Gleichung, zum Beispiel
// '(x − 2)² + 1' oder 'x² − 4x + 5', eine Gerade ebenso: '2x − 1'):
// - wert { f, x, y, ziel?, was? }: f hat an der Stelle x den Wert y. ziel: 'loesung', { luecke } oder fehlt (Hilfswert); was: 'x' oder 'y'
//   (Standard), welche Koordinate die Antwort ist.
// - liegt { f, x, y, ist }: Der Punkt (x|y) liegt auf dem Schaubild von f (oder nicht).
// - scheitel { f, x, y, lx?, ly? }: Der Scheitelpunkt von f ist (x|y); lx und ly nennen die Lücken für x und y.
// - gleich { f, g }: f und g sind dieselbe Funktion (zum Beispiel Scheitelform und Normalform).
// - gl { f, zeile? }: Die Antwort ist die Funktion f. Beim Lückentext steht in `zeile` die Gleichung mit {{Lücken}}, sonst zählt die
//   Lösung (Term) oder die richtige Antwort „y = …“.
// - nullst { f, werte }: f hat genau diese Nullstellen. Beim Format „loesungen“ sind es die Lösungen der Aufgabe.
// - schnitt { f, g, punkte }: Die Schaubilder von f und g schneiden sich genau in diesen Punkten ([[x, y]]).
// - anzahl { f, n }: f hat n Nullstellen.
// - bild { f, n? }: Die Parabel (oder Gerade) mit dem Namen n im Bild der Aufgabe ist das Schaubild von f.
// - karte { f }: Das Bild der richtigen Antwort zeigt f, kein anderes Bild zeigt f.
// - zeichnen { f }: Die Parabel, die das Kind zeichnen soll, ist das Schaubild von f.
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung mit Zahlen, die genau stimmt.
// - runden { term, stellen }: Die Lösung ist der Wert des Terms, gerundet.
// - aussagen, paare, frei { grund }: wie in den anderen Kapiteln.

import { sechs, zahl as zahlRoh, luecken as lueckenRoh, auswahl, opt, term as termRoh, tabelle, zuordnen, Z, zz, wahl, mische, kind, h1, h2, h3, beispielVerraet, loesungen as loesungenRoh } from '../werkzeug.mjs';
import { n2t, kn, sm, q2, kx } from './9-2-gemeinsam.mjs';
import { ohneUndefined } from './6-3-koerper.mjs';

export { auswahl, opt, tabelle, zuordnen, Z, zz, wahl, mische, kind, n2t, kn, sm, q2, kx, ohneUndefined };
export const MINUS = '−';

// ---------- Stufen und Plätze ----------
// Hilfen: F und G Tipp, Beispiel, Lösungsschritt; M Tipp und Lösungsschritt; E nur der Tipp.
// Das Beispiel darf eine Liste sein: Es gilt das erste, das die Aufgabe nicht vorrechnet.
export const H = (niveau, tipp, beispiel, schritt) => (niveau === 'F' || niveau === 'G' ? h3(tipp, beispiel, schritt) : niveau === 'M' ? h2(tipp, schritt ?? (Array.isArray(beispiel) ? beispiel[0] : beispiel)) : h1(tipp));
export function S(lernziel, niveau, plaetze) {
  sechs(lernziel, niveau, plaetze.map((p) => () => {
    const a = p();
    if (!a) return a;
    const b = a.hilfen?.beispiel;
    if (Array.isArray(b)) a.hilfen = { ...a.hilfen, beispiel: b.find((x) => !beispielVerraet({ ...a, hilfen: { ...a.hilfen, beispiel: x } })) ?? b[0] };
    // Auf F hat jede Aufgabe ein Bild (Fragerunde): Passt das Bild nicht, wird neu gezogen.
    if (niveau === 'F' && !(a.bild || a.gitter || (a.optionen ?? []).some((o) => o.bild))) return null;
    // Ein Bild, das nicht ins Koordinatensystem passt, heißt: neu ziehen.
    if ('bild' in a && !a.bild) return null;
    if (niveau !== 'E' && a.hilfen && !a.hilfen.loesungsschritt) { const s = schrittAus(a, niveau); if (s) a.hilfen = { ...a.hilfen, loesungsschritt: s }; }
    return a;
  }));
}
// Lösungsschritt aus dem Nachweis, wenn der Erzeuger keinen eigenen hat (Urteile, Aussagen, Bildkarten): der Grund oder die eine
// Tatsache, auf die es ankommt (Scheitel, Nullstellen, Anzahl, Kreuzungen).
function schrittAus(a, niveau) {
  const N = a.nachweis ?? [], erst = (art) => N.find((x) => x.art === art);
  const fg = einfach(niveau), pk = (u, v) => `(${u}|${v})`;
  const ANZ = ['keine Nullstelle', 'genau eine Nullstelle', 'zwei Nullstellen'];
  let n;
  if ((n = erst('frei'))) return n.grund;
  if ((n = erst('schnitt'))) return n.punkte.length ? `${fg ? (n.punkte.length > 1 ? 'Die Kreuzungen sind' : 'Die Kreuzung ist') : (n.punkte.length > 1 ? 'Die Schnittpunkte sind' : 'Der Schnittpunkt ist')} ${n.punkte.map(([u, v]) => `${fg ? 'K' : 'S'}${pk(u, v)}`).join(' und ')}.` : `Es gibt ${fg ? 'keine Kreuzung' : 'keinen Schnittpunkt'}.`;
  if ((n = N.find((x) => x.art === 'anzahl' && x.karte == null))) return `Die Parabel hat ${ANZ[n.n]}.`;
  if ((n = erst('nullst'))) return n.werte.length ? `${n.werte.length > 1 ? 'Die Nullstellen sind' : 'Die Nullstelle ist'} ${n.werte.join(' und ')}.` : 'Es gibt keine Nullstelle.';
  if ((n = erst('scheitel'))) return `Der Scheitelpunkt ist S${pk(n.x, n.y)}.`;
  if ((n = erst('wert'))) return `Für x = ${n.x} ist y = ${n.y}.`;
  if ((n = erst('gleich'))) return `Es gilt ${n.f} = ${n.g}.`;
  if ((n = N.find((x) => x.art === 'anzahl' && x.karte))) return `Die richtige Parabel hat ${ANZ[n.n]}.`;
  if ((n = erst('liegt'))) return `Setze x = ${n.x} in ${N.filter((x) => x.art === 'liegt').length > 1 ? 'beide Gleichungen' : 'die Gleichung'} ein.`;
  if (erst('form')) return 'Bei a > 1 oder a < −1 ist die Parabel enger als die Normalparabel, bei −1 < a < 1 weiter.';
  return null;
}
// Einfache Sprache: Auf F und G steht jeder Satz in einer eigenen Zeile, ab M stehen die Sätze hintereinander.
export const einfach = (n) => n === 'F' || n === 'G';
export const T = (n, ...saetze) => saetze.filter(Boolean).join(einfach(n) ? '\n' : ' ');

// ---------- Zahlen und Punkte ----------
export const zt = (x) => n2t(x);
export const pt = (x, y) => `(${n2t(x)}|${n2t(y)})`;
export const P = (n, x, y) => `${n}${pt(x, y)}`;
const r6 = (x) => Math.round(x * 1e6) / 1e6;

// ---------- Parabeln ----------
// Eine Parabel ist { a, d, e }: y = a(x − d)² + e. Eine Gerade ist { m, b }: y = mx + b.
export const par = (a, d, e) => ({ a, d, e });
export const ger = (m, b) => ({ m, b });
export const istGerade = (f) => f.m != null;
export const y = (f, x) => r6(istGerade(f) ? f.m * x + f.b : f.a * (x - f.d) ** 2 + f.e);
// Koeffizienten der Normalform ax² + bx + c.
export const koeff = (f) => (istGerade(f) ? [0, f.m, f.b] : [f.a, r6(-2 * f.a * f.d), r6(f.a * f.d * f.d + f.e)]);
// p und q der Normalform (nur für a = 1).
export const pq = (f) => { const [, b, c] = koeff(f); return [b, c]; };
// Aus p und q (a = 1) die Parabel: d = −p : 2, e = q − (p : 2)².
export const ausPQ = (p, q) => par(1, r6(-p / 2), r6(q - (p / 2) ** 2));
// Faktor vor x² oder vor der Klammer: 1 → '', −1 → '−', sonst die Zahl.
const vor = (a) => (a === 1 ? '' : a === -1 ? MINUS : n2t(a));
// Scheitelform als rechte Seite: '(x − 2)² + 1', '2(x + 1)² − 3', '−x² + 4', 'x²'.
export function sf(f) {
  if (istGerade(f)) return q2(0, f.m, f.b);
  const kern = f.d === 0 ? 'x²' : `${kx(-f.d)}²`;
  return sm([1, `${vor(f.a)}${kern}`], [f.e, '']).replace(/^1(?=[x(])/, '');
}
// Normalform als rechte Seite: 'x² − 4x + 5', '2x² + 4x − 1'.
export const nf = (f) => { const [a, b, c] = koeff(f); return q2(a, b, c); };
export const gl = (f, form = 'scheitel') => `y = ${form === 'normal' ? nf(f) : sf(f)}`;
// Kurzform für die Nachweise (rechte Seite in Normalform, mit ASCII-freien Zeichen wie im Text).
export const F = (f) => nf(f);

// ---------- Nachweise ----------
export const WERT = (f, x, yy, ziel = 'loesung', was = 'y') => ohneUndefined({ art: 'wert', f: F(f), x: n2t(x), y: n2t(yy), ziel: ziel ?? undefined, was: was === 'y' ? undefined : was });
export const LIEGT = (f, x, yy, ist) => ({ art: 'liegt', f: F(f), x: n2t(x), y: n2t(yy), ist });
export const SCHEITEL = (f, lx, ly) => ohneUndefined({ art: 'scheitel', f: F(f), x: n2t(f.d), y: n2t(f.e), lx, ly });
export const GLEICH = (f, g) => ({ art: 'gleich', f: typeof f === 'string' ? f : F(f), g: typeof g === 'string' ? g : F(g) });
export const GL = (f, zeile) => ohneUndefined({ art: 'gl', f: F(f), zeile });
export const NULLST = (f, werte) => ({ art: 'nullst', f: F(f), werte: [...werte].sort((u, v) => v - u).map(n2t) });
export const SCHNITT = (f, g, punkte) => ({ art: 'schnitt', f: F(f), g: F(g), punkte: punkte.map(([u, v]) => [n2t(u), n2t(v)]) });
export const ANZAHL = (f, n) => ({ art: 'anzahl', f: F(f), n });
export const BILD = (f, n) => ohneUndefined({ art: 'bild', f: F(f), n });
export const KARTE = (f) => ({ art: 'karte', f: F(f) });
export const ZEICHNEN = (f) => ({ art: 'zeichnen', f: F(f) });
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const RUNDEN = (t, stellen = 1, luecke) => ohneUndefined({ art: 'runden', term: String(t), stellen, luecke });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = { art: 'paare' };
export const FREI = (grund) => ({ art: 'frei', grund });

// ---------- Koordinatensystem ----------
// Bereich { x0, x1, y0, y1 } in Einheiten (1 Kästchen = 1). Der Nullpunkt liegt immer im Bild.
export const BEREICH = { x0: -5, x1: 5, y0: -4, y1: 7 };
export const ks = (r, teile = {}) => ohneUndefined({ b: r.x1 - r.x0, h: r.y1 - r.y0, achsen: true, ursprung: [-r.x0, -r.y0], ...teile });
export const kbild = (r, teile = {}) => ({ art: 'gitter', ...ks(r, teile) });
export const NAMEN = ['p₁', 'p₂', 'p₃'];
export const STILE = ['farbe', 'zweite', 'dritte'];
export const pform = (f, n, stil) => ohneUndefined({ n: n ?? undefined, a: f.a, d: f.d, e: f.e, stil: stil ?? undefined });
// Ein Bereich, in dem alle Punkte mit einem Kästchen Rand liegen; mindestens −3 bis 3 in beide Richtungen, höchstens 16 breit und 14 hoch.
export function bereichFuer(punkte, min = { x0: -4, x1: 4, y0: -3, y1: 4 }) {
  const xs = punkte.map((p) => p[0]), ys = punkte.map((p) => p[1]);
  const r = { x0: Math.min(min.x0, Math.floor(Math.min(...xs)) - 1), x1: Math.max(min.x1, Math.ceil(Math.max(...xs)) + 1), y0: Math.min(min.y0, Math.floor(Math.min(...ys)) - 1), y1: Math.max(min.y1, Math.ceil(Math.max(...ys)) + 1) };
  return r.x1 - r.x0 <= 16 && r.y1 - r.y0 <= 14 ? r : null;
}
// Gitterpunkte der Parabel im Bereich.
export const gitterpunkte = (f, r) => { const l = []; for (let x = r.x0; x <= r.x1; x++) { const v = y(f, x); if (Number.isInteger(v) && v >= r.y0 && v <= r.y1) l.push([x, v]); } return l; };
// Die Punkte zum Zeichnen: der Scheitel und links und rechts je zwei Gitterpunkte (nächste zuerst).
export function zeichenPunkte(f) {
  const l = [[f.d, f.e]];
  for (const s of [-1, 1]) { let k = 0; for (let dx = 1; dx <= 6 && k < 2; dx++) { const x = f.d + s * dx, v = y(f, x); if (Number.isInteger(v)) { l.push([x, v]); k++; } } }
  return l.length === 5 ? l.sort((u, v) => u[0] - v[0]) : null;
}
// Bild mit Parabeln (und Geraden): liste [[f, name?]]; der Bereich passt, wenn jeder Scheitel und je zwei Punkte daneben im Bild liegen.
export function pbild(liste, { r = null, punkte = [], teile = {}, namen = true } = {}) {
  // Version 0.112 (ADR 0096, Audit 8–10 S001): Auch die Nullstellen liegen im Bild, mit einem Kästchen Rand. Sonst lag die gesuchte Stelle
  // („Lies ihre Nullstellen ab“, Fußpunkt eines Bogens) außerhalb des Gitters.
  const nullen = (f) => (f.e / f.a <= 0 ? [[f.d - Math.sqrt(-f.e / f.a), 0], [f.d + Math.sqrt(-f.e / f.a), 0]] : []);
  const wichtig = liste.flatMap(([f]) => (istGerade(f) ? [] : [[f.d, f.e], [f.d - 1, y(f, f.d - 1)], [f.d + 1, y(f, f.d + 1)], ...nullen(f)]));
  // Version 0.112 (ADR 0096, Audit 8–10 S033): Passt es, liegen auch die Punkte zwei Kästchen neben dem Scheitel im Bild. Sonst war von einer
  // Parabel nur ein kurzes Stück am Rand zu sehen, und „Gib ihre Funktionsgleichung an“ ließ sich kaum ablesen.
  const weiter = liste.flatMap(([f]) => (istGerade(f) ? [] : [[f.d - 2, y(f, f.d - 2)], [f.d + 2, y(f, f.d + 2)]]));
  const rr = r ?? bereichFuer([...wichtig, ...weiter, ...punkte.map((p) => [p.x, p.y])]) ?? bereichFuer([...wichtig, ...punkte.map((p) => [p.x, p.y])]);
  if (!rr) return null;
  const parabeln = liste.filter(([f]) => !istGerade(f)).map(([f, n], i) => pform(f, namen ? n : undefined, STILE[i]));
  const linien = liste.filter(([f]) => istGerade(f)).map(([f, n]) => geradeLinie(f, rr, namen ? n : undefined));
  if (linien.some((l) => !l)) return null;
  return kbild(rr, { ...(parabeln.length ? { parabeln } : {}), ...(linien.length ? { linien } : {}), ...(punkte.length ? { punkte } : {}), ...teile });
}
// Gerade y = mx + b als Linie durch zwei Punkte im Bereich.
export function geradeLinie(g, r, n) {
  // Zwei Punkte der Geraden im Bild, so weit auseinander wie möglich (halbe Kästchen erlaubt); sonst null.
  const l = [];
  for (let x = r.x0; x <= r.x1; x++) { const v = y(g, x); if (v >= r.y0 && v <= r.y1 && Number.isInteger(Math.round(v * 2 * 1e6) / 1e6)) l.push([x, Math.round(v * 2) / 2]); }
  if (l.length < 2) return null;
  return ohneUndefined({ n, a: l[0], b: l[l.length - 1], art: 'gerade', stil: 'dritte' });
}
// Punkt mit Namen: Neben der y-Achse und unter der x-Achse weicht der Name zur anderen Seite aus.
export const PKT = (n, x, yy, pos) => ohneUndefined({ n, x, y: yy, pos: pos ?? (x === -1 ? 'lo' : x === 0 ? 'ro' : undefined) });

// ---------- Formate ----------
const mit = (extra) => Object.fromEntries(Object.entries(extra ?? {}).filter(([, x]) => x != null));
// Typische Fehler [[wert, fehlvorstellung]] als Zahlen: nie die Lösung, nie doppelt, nur endliche Zahlen.
const tfZahl = (loesung, liste) => (liste ?? []).filter(([w, fv]) => fv && Number.isFinite(w) && r6(w) !== r6(loesung)).filter(([w], i, l) => l.findIndex(([x]) => r6(x) === r6(w)) === i).map(([w, fehlvorstellung]) => ({ wert: zahlWert(w), fehlvorstellung }));
// Zahlen in der Lösung: ganze Zahlen als Zahl, Dezimalzahlen als Text mit Komma.
export const zahlWert = (x) => (Number.isInteger(r6(x)) ? r6(x) : n2t(r6(x)));
export const zahl = (text, loesung, fehler, hilfen, extra) => zahlRoh(text, zahlWert(loesung), tfZahl(loesung, fehler), hilfen, mit(extra));
export const LK = (loesung, fehler) => [zahlWert(loesung), tfZahl(loesung, fehler)];
export const luecken = (text, werte, hilfen, extra) => lueckenRoh(text, Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, Array.isArray(w) ? w : LK(w)])), hilfen, mit(extra));
// Funktionsgleichung als Term: „y =“ steht fest. form 'frei': jede gleichwertige Form zählt; 'normal': aufgelöst und zusammengefasst.
export const termGl = (text, f, fehler, hilfen, extra = {}) => { const { form = 'frei', ...rest } = extra;
  return termRoh(text, form === 'normal' ? nf(f) : sf(f), ['x'], (fehler ?? []).filter(([g]) => g).map(([g, fv]) => [form === 'normal' ? nf(g) : sf(g), fv]), hilfen,
    { form: form === 'normal' ? undefined : 'frei', vor: 'y =', hoch: 2, ...rest, nachweis: [GL(f), ...(rest.nachweis ?? [])] }); };
// Lückentext der Scheitelform: y = (x − ▢)² + ▢. Negative Zahlen stehen als Vorzeichen vor der Lücke, die Lücke ist positiv.
export function lueckenSF(text, f, fehlerD, fehlerE, hilfen, extra = {}) {
  const zeile = `y = (x ${f.d < 0 ? '+' : MINUS} {{d}})² ${f.e < 0 ? MINUS : '+'} {{e}}`;
  return luecken(Z(text, zeile), { d: LK(Math.abs(f.d), fehlerD), e: LK(Math.abs(f.e), fehlerE) }, hilfen, { ...extra, nachweis: [GL(f, zeile.replace('{{d}}', `{{d}}`)), ...(extra.nachweis ?? [])] });
}
// Lückentext der Normalform: y = x² + ▢x + ▢.
export function lueckenNF(text, f, fehlerP, fehlerQ, hilfen, extra = {}) {
  const [p, q] = pq(f), zeile = `y = x² ${p < 0 ? MINUS : '+'} {{p}}x ${q < 0 ? MINUS : '+'} {{q}}`;
  return luecken(Z(text, zeile), { p: LK(Math.abs(p), fehlerP), q: LK(Math.abs(q), fehlerQ) }, hilfen, { ...extra, nachweis: [GL(f, zeile), ...(extra.nachweis ?? [])] });
}
// Scheitelpunkt als Lücken S(▢|▢).
export function lueckenS(text, f, fehlerX, fehlerY, hilfen, extra = {}) {
  return luecken(Z(text, 'S({{x}}|{{y}})'), { x: LK(f.d, fehlerX), y: LK(f.e, fehlerY) }, hilfen, { ...extra, nachweis: [SCHEITEL(f, 'x', 'y'), ...(extra.nachweis ?? [])] });
}
// Antworten ankreuzen, ohne doppelte; mit weniger als drei oder ohne richtige: neu ziehen.
export function aw(text, optionen, hilfen, extra) {
  const g = new Set(), o = optionen.filter((x) => x && !g.has(x.text) && g.add(x.text));
  return o.length < 3 || !o.some((x) => x.richtig) ? null : auswahl(text, o, hilfen, extra);
}
// Gleichungen zum Ankreuzen: richtig f, falsche [[g, fehlvorstellung]] (gleiche Funktionen fallen weg).
export function wahlGl(text, f, falsche, hilfen, extra = {}, form = 'scheitel') {
  const glT = (g) => gl(g, form), schl = (g) => nf(g);
  const fs = falsche.filter(([g]) => g && schl(g) !== schl(f)).filter(([g], i, l) => l.findIndex(([h]) => schl(h) === schl(g)) === i);
  return aw(text, [opt(glT(f), true), ...fs.map(([g, fv]) => opt(glT(g), false, fv))], hilfen, { ...extra, nachweis: [GL(f), ...(extra.nachweis ?? [])] });
}
// Aussagen ankreuzen: [[Aussage, stimmt, Fehlvorstellung]].
export function aussagen(text, liste, hilfen, extra = {}) {
  const g = new Set(), o = liste.map(([x, ok, fv]) => opt(x, ok, ok ? undefined : fv)).filter((x) => !g.has(x.text) && g.add(x.text));
  const r = o.filter((x) => x.richtig).length;
  if (o.length < 3 || r < 1) return null;
  return auswahl(text, o, hilfen, { ...extra, ...(r > 1 ? { mehrfach: true } : {}), nachweis: [AUSSAGEN, ...(extra.nachweis ?? [])] });
}
// Parabel zeichnen: Scheitel und je zwei Gitterpunkte links und rechts antippen. fehler: [[g, fehlvorstellung]] (g Parabel oder Knick).
export function zeichne(text, f, fehler, hilfen, extra = {}) {
  const pkt = zeichenPunkte(f);
  if (!pkt) return null;
  const r = extra.r ?? bereichFuer(pkt);
  if (!r || pkt.some(([x, v]) => x <= r.x0 || x >= r.x1 || v <= r.y0 || v >= r.y1)) return null;
  const bed = (g) => (g.knick != null ? { art: 'knick', d: g.d, e: g.e, k: g.knick } : { art: 'parabel', a: g.a, d: g.d, e: g.e });
  const tf = (fehler ?? []).filter(([g]) => g && !(g.knick == null && nf(g) === nf(f))).map(([g, fehlvorstellung]) => ({ bedingung: bed(g), fehlvorstellung }));
  const { r: _r, teile = {}, ...rest } = extra;
  return { format: 'gitter', eingabe: 'parabel', text, gitter: ks(r, teile), bedingung: bed(f), beispiel: pkt, typischeFehler: tf, hilfen, ...mit({ ...rest, nachweis: [ZEICHNEN(f), ...(rest.nachweis ?? [])] }) };
}
// Spitze statt Bogen: der Knick y = k · |x − d| + e durch dieselben Nachbarpunkte.
export const knick = (f) => ({ d: f.d, e: f.e, knick: f.a });
// Punkte im Koordinatensystem setzen (Kreuzungen, Scheitel, Nullstellen ablesen).
export function punkte(text, gitter, loesung, fehler, hilfen, extra) {
  const [ox, oy] = gitter.ursprung ?? [0, 0], drin = ([x, v]) => Number.isInteger(x) && Number.isInteger(v) && x >= -ox && x <= gitter.b - ox && v >= -oy && v <= gitter.h - oy;
  const schl = (l) => JSON.stringify([...l].map((p) => p.join()).sort());
  const tf = (fehler ?? []).filter(([pp]) => pp.length && pp.every(drin) && schl(pp) !== schl(loesung)).filter(([pp], i, l) => l.findIndex(([x]) => schl(x) === schl(pp)) === i).map(([pp, fehlvorstellung]) => ({ punkte: pp, fehlvorstellung }));
  return { format: 'gitter', eingabe: 'punkte', text, gitter, loesung, typischeFehler: tf, hilfen, ...mit(extra) };
}
// Bildkarten: liste [[bild, richtig, fehlvorstellung?]] mit den Namen A, B, C, D.
export function karten(text, liste, hilfen, extra) {
  if (liste.some(([b]) => !b)) return null;
  const m = mische(liste);
  return { ...auswahl(text, [opt('A', true), opt('B'), opt('C')], hilfen, extra), optionen: m.map(([bild, richtig, fv], i) => ({ ...opt('ABCD'[i], Boolean(richtig), richtig ? undefined : fv), bild })) };
}
// Nullstellen (was: 'nullstelle') oder Schnittpunkte (was: 'schnittpunkt') in zwei Feldern. fehler: [[werte, fehlvorstellung]].
export function nullstellen(text, f, werte, fehler, hilfen, extra = {}) {
  const t = (l) => [...l].sort((u, v) => v - u).map((x) => n2t(x)), schl = (l) => t(l).join('|');
  const fs = (fehler ?? []).filter(([w]) => w && w.length && w.length <= 2 && w.every((v) => Number.isFinite(v) && Math.abs(v * 100 - Math.round(v * 100)) < 1e-9) && schl(w) !== schl(werte)).filter(([w], i, l) => l.findIndex(([v]) => schl(v) === schl(w)) === i);
  return loesungenRoh(text, t(werte), fs.map(([w, fv]) => [t(w), fv]), hilfen, { was: 'nullstelle', ...extra, nachweis: [NULLST(f, werte), ...(extra.nachweis ?? [])] });
}
export function schnittpunkte(text, f, g, pk, fehler, hilfen, extra = {}) {
  const t = (l) => l.map(([u, v]) => `${n2t(u)}|${n2t(v)}`), schl = (l) => [...t(l)].sort().join(';');
  const fs = (fehler ?? []).filter(([w]) => w && schl(w) !== schl(pk)).filter(([w], i, l) => l.findIndex(([v]) => schl(v) === schl(w)) === i);
  return loesungenRoh(text, t(pk), fs.map(([w, fv]) => [t(w), fv]), hilfen, { was: 'schnittpunkt', ...extra, nachweis: [SCHNITT(f, g, pk), ...(extra.nachweis ?? [])] });
}
// Wertetabelle zum Ergänzen: xs, die Funktion f, offen: Indizes der Lücken.
export function wertetabelle(text, f, xs, offen, fehler, hilfen, extra = {}) {
  const werte = {}, zeile = xs.map((x, i) => { if (!offen.includes(i)) return n2t(y(f, x)); werte[`y${i}`] = LK(y(f, x), (fehler ?? []).map(([g, fv]) => [typeof g === 'function' ? g(x) : y(g, x), fv])); return { luecke: `y${i}` }; });
  return tabelle(text, ['x', ...xs.map(n2t)], [['y', ...zeile]], werte, hilfen, { ...mit(extra), nachweis: [...xs.map((x, i) => (offen.includes(i) ? WERT(f, x, y(f, x), { luecke: `y${i}` }) : WERT(f, x, y(f, x), null))), ...(extra.nachweis ?? [])] });
}
// Ganzzahlige Lösungen von x² + px + q = 0 (oder null).
export const nullstellenVon = (f) => { const [a, b, c] = koeff(f), D = b * b - 4 * a * c; if (D < -1e-9) return []; if (Math.abs(D) < 1e-9) return [r6(-b / (2 * a))]; const w = Math.sqrt(D); return [r6((-b + w) / (2 * a)), r6((-b - w) / (2 * a))].sort((u, v) => v - u); };
export const sicher = (x) => Number.isFinite(x) && Math.abs(x * 4 - Math.round(x * 4)) < 1e-9; // Vielfaches von 0,25
export const ganz = (x) => Number.isInteger(r6(x));
// - parameter { f, was }: Die Antwort ist die Zahl a, d oder e der Scheitelform von f (bei y = ax² + c ist e = c).
// - form { f }: Die richtige Antwort beschreibt f richtig: nach oben oder unten geöffnet (offen), gestreckt (enger) oder gestaucht (weiter).
export const PARAM = (f, was) => ({ art: 'parameter', f: F(f), was });
export const FORM = (f) => ({ art: 'form', f: F(f) });
// Ganze Zahlen als typische Fehler (auf F und G).
export const nurGanz = (n, liste) => (einfach(n) ? liste.filter(([w]) => Number.isInteger(Math.round(w * 1e6) / 1e6)) : liste);
