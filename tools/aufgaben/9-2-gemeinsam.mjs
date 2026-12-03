// Gemeinsame Bausteine für Klasse 9, Kapitel 2 „Quadratische Gleichungen“ (ADR 0079).
// Fragerunde mit Nils (2026-12-03): F hat immer ein Bild oder eine Tabelle und rechnet mit natürlichen Zahlen; die Lösungsformel steht
// dort als Lückentext mit fertig eingesetzten Zahlen. G rechnet mit ganzen Zahlen und hat ganzzahlige Lösungen. M nimmt Brüche und
// Dezimalzahlen, die Diskriminante und das Aufstellen dazu. E rechnet mit Parametern, mehrschrittig, sucht Fehler und begründet; nur
// dort gibt es Lösungen mit Wurzeln (−2 + √3). Es gilt nur die Lösungsformel für x² + px + q = 0. Kein Taschenrechner, kein L = {…}.
// Eine Bruchgleichung steht mit gestapelten Brüchen im Text: {12⁄x−2} (in der Klammer ohne Leerzeichen).
//
// Nachweise (tools/pruefe-quadrat9.mjs löst jede Gleichung selbst und rechnet genau):
// - quad { gleichung, loesungen }: Die Gleichung (höchstens zweiten Grades) hat genau diese Lösungen.
// - bruchgl { gleichung, mal, bruchfrei, verboten, loesungen }: Bruchgleichung, mit `mal` multipliziert, ohne die verbotenen Zahlen.
// - wurzelgl { gleichung, quadriert, loesungen, schein }: Wurzelgleichung; jede Lösung der quadrierten Gleichung wird in die
//   Ausgangsgleichung eingesetzt.
//   Zu diesen dreien: `luecken` (Namen der Lücken mit den Lösungen), `welche` ('positiv', 'negativ', 'gross', 'klein', 'einzige') und
//   `ausdruck` (Term in x) für eine Zahl, die aus einer Lösung folgt, `luecke` oder `teil` für ihren Platz.
// - anzahl { gleichung }: Die Antwort ist die Anzahl der Lösungen.
// - urteil { gleichung, behauptet }: „Stimmt.“ ist genau dann richtig, wenn die behaupteten Lösungen stimmen.
// - probe { gleichung, x, stimmt }: Die Zahl löst die Gleichung (oder nicht).
// - seiten { gleichung, x, links, rechts }: die Werte beider Seiten in den Lücken `links` und `rechts`.
// - wert { term, luecke? }: Die Lösung (oder Lücke) hat den Wert des Terms.
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung; mit den Lücken eingesetzt stimmt sie (mit Variablen: für jede Zahl).
// - wtab { term }: Die Tabelle der Aufgabe zeigt die Werte des Terms.
// - verboten { gleichung, zahlen }: genau diese Zahlen machen einen Nenner zu 0.
// - vieta { gleichung, summe?, produkt? }: Summe und Produkt der Lösungen in den genannten Lücken.
// - aussagen, paare { was: loesungen | anzahl | gleichung | wert | identisch | einsetzen }, frei { grund }.

import { loesungen as loesungenRoh, sach as sachRoh, teil as teilRoh, L as LUECKE } from '../werkzeug.mjs';
import { S, H, Z, zz, wahl, mische, kind, opt, auswahl, luecken, zuordnen, tabelle, term, B, zt, dz, br, lk, zl, wahl1, FREI } from './9-1-gemeinsam.mjs';

export { S, H, Z, zz, wahl, mische, kind, opt, auswahl, luecken, zuordnen, tabelle, term, B, zt, dz, br, lk, zl, wahl1, FREI, LUECKE as L };
export { Er } from '../werkzeug.mjs';
export { TF, bf } from './8-1-terme.mjs';
export { qt } from './7-4-gleichungen.mjs';

export const MINUS = '−';
export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
// Zahl als Text: ganze Zahl, Dezimalzahl mit Komma (höchstens drei Stellen) oder fertiger Text.
export const n2t = (x) => (typeof x === 'string' ? x : Number.isInteger(x) ? zt(x) : `${x < 0 ? MINUS : ''}${String(Math.round(Math.abs(x) * 1000) / 1000).replace('.', ',')}`);
// In Klammern, wenn negativ: kn(−3) ist „(−3)“.
export const kn = (x) => { const t = n2t(x); return t.startsWith(MINUS) ? `(${t})` : t; };
const istNull = (x) => x === 0 || x === '0';
const negativ = (x) => (typeof x === 'string' ? x.startsWith(MINUS) : x < 0);
const betrag = (x) => (typeof x === 'string' ? x.replace(/^−/, '') : Math.abs(x));
// Summe aus Gliedern [Vorzahl, Rest]: sm([1, 'x²'], [−6, 'x'], [8, '']) ist „x² − 6x + 8“. Glieder mit Vorzahl 0 fallen weg.
export function sm(...glieder) {
  const g = glieder.filter(([k]) => !istNull(k));
  if (!g.length) return '0';
  return g.map(([k, rest], i) => {
    const b = betrag(k), kern = rest && (b === 1 || b === '1') ? rest : `${n2t(b)}${rest}`;
    return i === 0 ? `${negativ(k) ? MINUS : ''}${kern}` : `${negativ(k) ? MINUS : '+'} ${kern}`;
  }).join(' ');
}
// ax² + bx + c als Text; q2(1, −6, 8) ist „x² − 6x + 8“.
export const q2 = (a, b, c, v = 'x') => sm([a, `${v}²`], [b, v], [c, '']);
// Normalform und andere Gleichungen: nf(−6, 8) ist „x² − 6x + 8 = 0“.
export const nf = (p, q, v = 'x') => `${q2(1, p, q, v)} = 0`;
// Klammer (x + d): kx(3) ist „(x + 3)“, kx(−5) ist „(x − 5)“, kx(0) ist „x“.
export const kx = (d, v = 'x') => (istNull(d) ? v : `(${sm([1, v], [d, ''])})`);
// Linearfaktoren zu zwei Lösungen: lf(3, −5) ist „(x − 3) · (x + 5)“.
export const lf = (x1, x2, v = 'x') => `${kx(-x1, v)} · ${kx(-x2, v)}`;
// Lösungen als Text, die größere zuerst: lt([−5, 5]) ist „x₁ = 5 und x₂ = −5“, lt([3]) ist „x = 3“, lt([]) ist „Es gibt keine Lösung.“
export const ord = (liste) => [...liste].sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? b - a : 0));
export const lt = (liste, v = 'x') => { const l = ord(liste).map(n2t); return l.length === 0 ? 'Es gibt keine Lösung.' : l.length === 1 ? `${v} = ${l[0]}` : `${v}₁ = ${l[0]} und ${v}₂ = ${l[1]}`; };
export const texte = (liste) => ord(liste).map(n2t);

// ---------- Nachweise ----------
export const QUAD = (gleichung, lsg, extra = {}) => ({ art: 'quad', gleichung, loesungen: texte(lsg), ...extra });
export const BRU = (gleichung, mal, bruchfrei, verboten, lsg, extra = {}) => ({ art: 'bruchgl', gleichung, mal: String(mal), bruchfrei, verboten: verboten.map(n2t), loesungen: texte(lsg), ...extra });
export const WGL = (gleichung, quadriert, lsg, schein = [], extra = {}) => ({ art: 'wurzelgl', gleichung, quadriert, loesungen: texte(lsg), schein: texte(schein), ...extra });
export const ANZ = (gleichung, extra = {}) => ({ art: 'anzahl', gleichung, ...extra });
export const UR = (gleichung, behauptet, wahr, extra = {}) => ({ art: 'urteil', gleichung, behauptet: texte(behauptet), ...(String(texte(behauptet)) === String(texte(wahr)) ? { stimmt: true, behauptung: `${gleichung} hat ${wahr.length === 0 ? 'keine Lösung' : wahr.length === 1 ? `die Lösung ${texte(wahr)[0]}` : `die Lösungen ${texte(wahr).join(' und ')}`}` } : {}), ...extra });
export const PROBE = (gleichung, x, stimmt) => ({ art: 'probe', gleichung, x: n2t(x), stimmt });
export const SEITEN = (gleichung, x, links = 'a', rechts = 'b') => ({ art: 'seiten', gleichung, x: n2t(x), links, rechts });
export const WERT = (t, luecke) => ({ art: 'wert', term: String(t), ...(luecke ? { luecke } : {}) });
export const RG = (...zeilen) => ({ art: 'rechnung', zeilen });
export const WTAB = (t, extra = {}) => ({ art: 'wtab', term: t, ...extra });
export const VERB = (gleichung, zahlen) => ({ art: 'verboten', gleichung, zahlen: zahlen.map(n2t) });
export const VIETA = (gleichung, summe, produkt) => ({ art: 'vieta', gleichung, ...(summe ? { summe } : {}), ...(produkt ? { produkt } : {}) });
export const AUSSAGEN = { art: 'aussagen' };
export const PAARE = (was) => ({ art: 'paare', was });

// ---------- Bausteine ----------
const ohneDoppelte = (optionen) => { const g = new Set(); return optionen.filter((o) => o && !g.has(o.text) && g.add(o.text)); };
// Auswahl ohne doppelte Antworten; mit weniger als drei Antworten oder ohne richtige wird neu gezogen.
export function aw(text, optionen, hilfen, extra) {
  const o = ohneDoppelte(optionen);
  return o.length < 3 || !o.some((x) => x.richtig) ? null : auswahl(text, o, hilfen, extra);
}
// Die Lösungen in zwei Feldern. `fehler`: [[[Werte], Fehlvorstellung]].
export function ls(text, gleichung, lsg, fehler, hilfen, extra = {}) {
  const { nachweis, ...rest } = extra;
  const wurzel = lsg.some((x) => String(x).includes('√'));
  return loesungenRoh(text, texte(lsg), (fehler ?? []).filter(([w]) => w).map(([w, f]) => [texte(w), f]), hilfen, { ...(wurzel ? { wurzel: true } : {}), ...rest, nachweis: nachweis ?? [QUAD(gleichung, lsg)] });
}
// Die Lösungen zum Ankreuzen. `falsche`: [[[Werte], Fehlvorstellung]].
export function lw(text, gleichung, lsg, falsche, hilfen, extra = {}) {
  const { nachweis, ...rest } = extra;
  return aw(text, [opt(lt(lsg), true), ...falsche.filter(([w]) => w).map(([w, f]) => opt(lt(w), false, f))], hilfen, { ...rest, nachweis: nachweis ?? [QUAD(gleichung, lsg)] });
}
// Anzahl der Lösungen zum Ankreuzen. `fehler`: { 0: Fehlvorstellung, 1: …, 2: … } für die falschen Antworten.
export const ANZAHL = ['Keine Lösung', 'Genau eine Lösung', 'Zwei Lösungen'];
export function anz(text, gleichung, n, fehler, hilfen, extra = {}) {
  const { nachweis, ...rest } = extra;
  return auswahl(text, ANZAHL.map((t, i) => opt(t, i === n, i === n ? undefined : fehler?.[i])), hilfen, { ...rest, nachweis: nachweis ?? [ANZ(gleichung)] });
}
// Fehlersuche: Ein Kind löst die Gleichung und nennt `behauptet`. Antworten: „Stimmt.“ oder „Stimmt nicht. Richtig ist: …“
// `falsche`: [[[Werte], Fehlvorstellung]] für weitere falsche Antworten. `nachweis`: der Nachweis der Gleichung, wenn sie kein Polynom ist.
export function urt(text, gleichung, behauptet, wahr, fvStimmt, falsche, hilfen, extra = {}) {
  const { nachweis, ...rest } = extra;
  const gleich = String(texte(behauptet)) === String(texte(wahr)), nein = (w) => `Stimmt nicht. Richtig ist: ${lt(w).replace(/\.$/, '')}.`;
  const o = gleich ? [opt('Stimmt.', true), ...falsche.map(([w, f]) => opt(nein(w), false, f))]
    : [opt(nein(wahr), true), opt('Stimmt.', false, fvStimmt), ...falsche.filter(([w]) => String(texte(w)) !== String(texte(behauptet))).map(([w, f]) => opt(nein(w), false, f))];
  return aw(text, o, hilfen, { ...rest, nachweis: [UR(gleichung, behauptet, wahr, nachweis ?? {})] });
}
// Aussagen ankreuzen: [[Aussage, stimmt, Fehlvorstellung]].
export function aussagen(text, liste, hilfen, extra = {}) {
  const o = ohneDoppelte(liste.map(([x, ok, fv]) => opt(x, ok, ok ? undefined : fv)));
  const r = o.filter((x) => x.richtig).length;
  if (o.length < 3 || r < 1) return null;
  return auswahl(text, o, hilfen, { ...extra, ...(r > 1 ? { mehrfach: true } : {}), nachweis: [AUSSAGEN, ...(extra.nachweis ?? [])] });
}
export const AUFTRAG_AUSSAGEN = (liste) => (liste.filter(([, ok]) => ok).length > 1 ? 'Kreuze alle richtigen Aussagen an.' : 'Kreuze die richtige Aussage an.');
// Wertetabelle als Bild: oben x, darunter die Werte des Terms. f liefert die Zahl oder null („geht nicht“).
export const wt = (name, xs, f, oben = 'x') => ({ kopf: [oben, ...xs.map(n2t)], zeilen: [[name, ...xs.map((x) => { const w = f(x); return w == null || !Number.isFinite(w) ? 'geht nicht' : n2t(w); })]] });
// Sachaufgabe mit Teilen.
export const sach = sachRoh, teil = teilRoh;
// Quadratzahlen und Hilfen zum Ziehen.
export const quadrat = (n) => n * n;
export const istQuadrat = (n) => Number.isInteger(Math.sqrt(n));
