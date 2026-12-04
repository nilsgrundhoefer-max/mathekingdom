// Klasse 10, Kapitel 5 (ADR 0090): offene Aufgaben „Gib eine Parabel an, die …“ (Fragerunde mit Nils, 2026-12-04, nur auf E).
// Das Kind tippt den Scheitelpunkt S(d|e) einer Parabel y = a(x − d)² + e, deren a der Auftrag festlegt (zum Beispiel eine nach oben
// geöffnete Normalparabel, a = 1). Richtig ist jeder Scheitel, mit dem die Parabel alle Bedingungen erfüllt; die Lösung der Aufgabe ist
// nur ein Beispiel.
// Die Aufgabe: { format: 'luecken', luecken: { d, e }, offen: { a, bedingungen: [{ k: [A, B, C], anzahl }] } }. Eine Bedingung nennt ein
// Schaubild y = Ax² + Bx + C und wie viele gemeinsame Punkte die Parabel mit ihm haben soll (0, 1 oder 2).
// Dieser Baustein kennt kein DOM. Ihn nutzen das Dashboard, die Auswertung und der Prüfer.
import { leseDezimal } from './bruch.js';

const EPS = 1e-9;
const wert = (t) => { const d = leseDezimal(String(t ?? '').trim().replace(/^[−–]/, '-')); return d ? d.z / d.n : NaN; };
// Gemeinsame Punkte von y = a(x − d)² + e und y = Ax² + Bx + C: wie viele Lösungen hat die Differenz? Unendlich viele zählen als −1.
export function gemeinsamePunkte(a, d, e, [A, B, C]) {
  const p = a - A, q = -2 * a * d - B, r = a * d * d + e - C;
  if (Math.abs(p) < EPS) return Math.abs(q) < EPS ? (Math.abs(r) < EPS ? -1 : 0) : 1;
  const D = q * q - 4 * p * r;
  return Math.abs(D) < EPS ? 1 : D > 0 ? 2 : 0;
}
export const offenErfuellt = (offen, d, e) => Number.isFinite(d) && Number.isFinite(e) && offen.bedingungen.every((b) => gemeinsamePunkte(offen.a, d, e, b.k) === b.anzahl);
export function pruefeOffen(auf, eingabe) {
  const d = wert(eingabe?.d), e = wert(eingabe?.e);
  if (offenErfuellt(auf.offen, d, e)) return { richtig: true, fehlvorstellung: null };
  return { richtig: false, fehlvorstellung: Number.isFinite(d) && Number.isFinite(e) ? auf.offen.fehlvorstellung ?? null : null };
}
