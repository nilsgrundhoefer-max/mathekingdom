// Gemeinsame Bausteine für Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087).
// Fragerunde mit Nils (2026-12-04, „alle wie empfohlen“):
// - 11 Lernziele: 2.1 N1, N2 (ganze Exponenten); 2.2 B1, B2 (gleiche Basis); 2.3 H1, H2 (gleicher Exponent); 2.4 W1, W2 (wissenschaftliche
//   Schreibweise); 2.5 R1, R2 (rationale Exponenten, Pflicht ab M); 2.6 P1 (Prüfungsaufgaben).
// - Staffel: F rechnet mit Zahlen, natürlichen und einfachen negativen Exponenten, eine Regel je Aufgabe, und das Produkt steht ausgeschrieben
//   daneben (kein Bild nötig). G rechnet mit ganzen Exponenten und einer Variablen als Basis, eine Regel je Aufgabe. M verbindet mehrere Regeln,
//   rechnet mit Vorzahlen, Brüchen und mehreren Variablen. E hat Variablen im Exponenten, Bruchterme, Fehlersuche und Begründungen.
// - Ohne Taschenrechner. Ausnahme ab M: Sachaufgaben in W2 und P1.
// - Eingabe: F und G tragen nur den Exponenten ein (Lücke `hoch…`). Ab M gibt es die Term-Eingabe mit `form: 'potenz'` (Taste xʸ).
//   Variablen im Exponenten nur auf E und nur als Auswahl oder Lücke.
// - Fertig: Jede Basis kommt einmal vor; ein negativer Exponent darf stehen bleiben. „Schreibe ohne negativen Exponenten“ ist eine eigene
//   Aufgabenart mit Bruch.
// - Wörter: ab Klasse 10 „Basis“ und „Exponent“ (im Wortspeicher mit Grundzahl und Hochzahl erklärt).
// - In 2.5 sind alle Basen positiv; mit Variablen steht der Satz „Alle Variablen stehen für positive Zahlen.“
//
// Schreibweise im Text: Exponenten in Hochschrift („5⁻³“, „x¹²“, „5³ⁿ“), ein Bruch als Exponent mit Bruchstrich („8¹⁄³“), ein Bruch mit
// einer Potenz im Nenner als Bruchterm („{1⁄5³}“).
//
// Nachweise (tools/pruefe-potenzen10.mjs rechnet jeden nach, mit src/schueler/potenz.js):
// - rechnung { zeilen }: Jede Zeile ist eine Gleichung (auch eine Kette, auch mit „≈“); mit den Lösungen der Lücken eingesetzt stimmt sie,
//   mit Variablen für alle positiven Zahlen.
// - wert { term }: Die Lösung (Zahl, Term oder richtige Antwort) hat den Wert des Terms.
// - urteil { von, behauptet }: „Stimmt.“ ist genau dann richtig, wenn von = behauptet; sonst nennt die richtige Antwort den Wert von `von`.
// - aussagen: Jede Antwort ist eine Aussage mit =, <, > oder ≠; sie ist genau dann richtig, wenn sie stimmt.
// - paare: Links und rechts hat jedes Paar denselben Wert.
// - form { welche }: Die Lücke a ist die Vorzahl der wissenschaftlichen Schreibweise (1 ≤ a < 10).
// - extrem { was }: Die richtige Antwort ist die größte oder kleinste der Antworten.
// - ordnung: Die Lücken a, b, c … stehen der Größe nach, mit der kleinsten Zahl zuerst.
// - runden { term, stellen }: Die Lösung ist der Term, gerundet.
// - frei { grund }: nur, wo sich nichts nachrechnen lässt.

import { S as S9, H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, dz, fz, hoch, MINUS, br, ggt } from './9-1-gemeinsam.mjs';
import { liesPotenz, gleichwertigPotenz, hochText } from '../../src/schueler/potenz.js';

export { H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, zuordnen, zl, lk, wahl1, aussagen, urteil, rechnet, zt, dz, fz, hoch, MINUS, br, ggt, hochText };

// Jede Aufgabe trägt `taschenrechner`. Fehlt es, rechnet die Aufgabe ohne Taschenrechner.
export function S(lernziel, niveau, plaetze) {
  S9(lernziel, niveau, plaetze.map((p) => () => { const a = p(); if (a && a.taschenrechner == null) a.taschenrechner = false; return a; }));
}
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);
export const ALLE = 'Alle Variablen stehen für positive Zahlen.';

// ---------- Fehlvorstellungen ----------
export const NV = 'pot-negativ-vorzeichen', KV = 'pot-kehrwert-vergessen', NU = 'pot-null', EM = 'pot-exponenten-multipliziert', EA = 'pot-exponenten-addiert',
  ED = 'pot-exponenten-dividiert', BM = 'pot-basen-multipliziert', UB = 'pot-ungleiche-basis', EX = 'pot-exponent-auch', VN = 'pot-vorzahl-nicht-potenziert',
  KR = 'pot-komma-richtung', BE = 'pot-bruch-exponent', WV = 'pot-wurzel-vertauscht', SU = 'pot-summe';
export const ME = 'potenz-mal-exponent', VT = 'potenz-vertauscht', NL = 'potenz-nullen', VZ = 'potenz-vorzeichen', MK = 'potenz-minus-ohne-klammer', KU = 'potenz-klammer-uebersehen', EV = 'exponent-vorzeichen', WZ = 'wissenschaftlich-vorzahl', VS = 'vorsatz-verwechselt',
  KI = 'klammer-ignoriert', SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', NF = 'term-nicht-fertig';

// ---------- Texte ----------
// Exponent in Hochschrift: hx(−3) ist „⁻³“, hx('3n') ist „³ⁿ“.
export const hx = (e) => hochText(typeof e === 'number' ? (e < 0 ? `−${-e}` : String(e)) : e);
// Bruch als Exponent: hb(1, 3) ist „¹⁄³“, hb(−2, 3) ist „⁻²⁄³“.
export const hb = (z, n) => hochText(`${z < 0 ? '−' : ''}${Math.abs(z)}⁄${n}`);
// Potenz: P(2, 5) ist „2⁵“, P(−3, 2) ist „(−3)²“, P('x', −3) ist „x⁻³“, P('x', 1) ist „x“, P('0,5', 2) ist „0,5²“.
export const P = (b, e) => `${typeof b === 'number' && b < 0 ? `(${zt(b)})` : String(b)}${e === 1 ? '' : hx(e)}`;
// Potenz mit Bruch als Exponent: PB(8, 1, 3) ist „8¹⁄³“.
export const PB = (b, z, n) => `${b}${hb(z, n)}`;
// Bruchterm: BT('1', '5³') ist „{1⁄5³}“.
export const BT = (z, n) => `{${z}⁄${n}}`;
// Ausgeschriebenes Produkt: aus(5, 3) ist „5 · 5 · 5“.
export const aus = (b, n) => Array(n).fill(typeof b === 'number' && b < 0 ? `(${zt(b)})` : String(b)).join(' · ');
// Wissenschaftliche Schreibweise: ws('3,2', 5) ist „3,2 · 10⁵“.
export const ws = (v, e) => `${v} · 10${hx(e)}`;
// Dezimalzahl zu Vorzahl (ganze Zahl m mit st Nachkommastellen) mal 10^e: wsZahl(32, 1, 5) ist „320 000“, wsZahl(32, 1, −3) ist „0,0032“.
export function wsZahl(m, st, e) {
  const k = e - st;
  if (k >= 0) return fz(m * 10 ** k);
  return dz(m, -k);
}
export const vz = (m, st) => dz(m, st);

// ---------- Nachweise ----------
export const RG = (...zeilen) => [{ art: 'rechnung', zeilen }];
export const WERT = (t) => [{ art: 'wert', term: String(t) }];
export const UR = (von, behauptet) => [{ art: 'urteil', von: String(von), behauptet: String(behauptet) }];
export const AUSSAGEN = [{ art: 'aussagen' }];
export const PAARE = [{ art: 'paare' }];
export const FORM = (...zeilen) => [{ art: 'form', welche: 'wissenschaftlich' }, ...(zeilen.length ? RG(...zeilen) : [])];
export const EXTREM = (was) => [{ art: 'extrem', was }];
export const ORDNUNG = [{ art: 'ordnung' }];
export const RU = (t, stellen) => [{ art: 'runden', term: String(t), stellen }];
export const FREI = (grund) => [{ art: 'frei', grund }];

// ---------- Bausteine ----------
// Potenzterm eintippen (ab M). fehler: [[Term, Fehlvorstellung]]; was der Lösung gleichwertig ist oder doppelt vorkommt, entfällt.
export function pterm(text, loesung, variablen, fehler, hilfen, extra = {}) {
  if (!liesPotenz(loesung)) throw new Error(`Potenzterm nicht lesbar: ${loesung}`);
  const gesehen = [loesung];
  const typischeFehler = (fehler ?? []).filter(([w]) => w != null && liesPotenz(w) && !gesehen.some((x) => gleichwertigPotenz(x, w)) && gesehen.push(w)).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
  return { format: 'term', form: 'potenz', text, loesung, variablen, typischeFehler, hilfen, nachweis: extra.nachweis ?? WERT(extra.aus ?? loesung), ...Object.fromEntries(Object.entries(extra).filter(([k, v]) => v != null && k !== 'aus' && k !== 'nachweis')) };
}
// Auswahl aus Potenztermen: eine richtige Antwort, die Fehler als [[Term, Fehlvorstellung]]. Gleichwertige Fehler fallen weg.
export function pwahl(text, richtig, falsche, hilfen, extra = {}) {
  const gesehen = [richtig];
  const f = falsche.filter(([w]) => w != null && (!liesPotenz(w) || !gesehen.some((x) => gleichwertigPotenz(x, w))) && gesehen.push(w));
  return wahl1(text, richtig, f, hilfen, { nachweis: WERT(extra.aus ?? richtig), ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'aus')) });
}
// Heftaufgabe: Der Auftrag beginnt mit „Im Heft:“ und nennt einen Kontrollwert.
export const heft = (...zeilen) => Z(`Im Heft: ${zeilen[0]}`, ...zeilen.slice(1));
// Kürzen: [Zähler, Nenner] gekürzt.
export const kuerze = (z, n) => { const g = ggt(z, n); return [z / g, n / g]; };
