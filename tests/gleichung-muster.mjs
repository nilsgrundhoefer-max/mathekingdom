// Musterlöser für Klasse 7, Kapitel 4 (ADR 0062): So rechnet ein Kind, das alles richtig macht. Genutzt von
// tests/klasse-7-gleichungen.test.js und tests/browser-klasse-7-gleichungen.mjs.
import { liesTerm, polynom } from '../src/schueler/term.js';
import { lieszahl, zahlText } from '../src/schueler/gleichung.js';

const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const plus = (a, b) => Q(a.z * b.n + b.z * a.n, a.n * b.n), minus = (a, b) => plus(a, Q(-b.z, b.n)), durch = (a, b) => Q(a.z * b.n, a.n * b.z);
const NULL = Q(0), EINS = Q(1), ist = (a, b) => a.z === b.z && a.n === b.n;
const koeff = (t) => { const p = polynom(liesTerm(t)); return { a: p.get('x') ?? NULL, b: p.get('') ?? NULL }; };
const zt = (q) => zahlText(q);
const glied = (q) => (ist(q, EINS) ? 'x' : ist(q, Q(-1)) ? '−x' : `${zt(q)}x`);
function termText(k) {
  const teile = [];
  if (k.a.z) teile.push(glied(k.a));
  if (k.b.z || !teile.length) teile.push(teile.length ? (k.b.z < 0 ? `− ${zt(Q(-k.b.z, k.b.n))}` : `+ ${zt(k.b)}`) : zt(k.b));
  return teile.join(' ');
}
const abzug = (q, x = '') => (q.z < 0 ? `+ ${x ? glied(Q(-q.z, q.n)) : zt(Q(-q.z, q.n))}` : `− ${x ? glied(q) : zt(q)}`);
export function musterKette(a) {
  const [l, r] = a.gleichung.split(' = ');
  let A = koeff(l), B = koeff(r);
  const kette = [{ op: '' }];
  const zeile = () => kette.push({ links: termText(A), rechts: termText(B), op: '' });
  const op = (o) => { kette[kette.length - 1].op = o; };
  if (termText(A) !== l || termText(B) !== r) zeile();
  // x kommt auf die Seite mit der größeren Vorzahl (so bleibt sie positiv, wie an der Waage).
  const links = A.a.z * B.a.n >= B.a.z * A.a.n;
  const [X, Y] = links ? [A, B] : [B, A];
  if (Y.a.z) { op(abzug(Y.a, 'x')); X.a = minus(X.a, Y.a); Y.a = NULL; zeile(); }
  if (X.b.z) { op(abzug(X.b)); Y.b = minus(Y.b, X.b); X.b = NULL; zeile(); }
  if (!ist(X.a, EINS)) { op(`: ${X.a.z < 0 ? `(${zt(X.a)})` : zt(X.a)}`); Y.b = durch(Y.b, X.a); X.a = EINS; zeile(); }
  return kette;
}
// Die richtige Eingabe für eine Aufgabe im Format „gleichung“.
export function musterEingabe(a) {
  const e = {};
  if (a.fuer) e.fuer = a.fuer.optionen.find((o) => o.richtig).text;
  if (a.aufstellen) e.aufstellen = a.aufstellen.loesung;
  if (a.weg === 'kette') e.kette = musterKette(a);
  else e.x = a.loesung;
  if (a.probe) { const x = lieszahl(a.loesung).q, k = koeff(a.gleichung.split(' = ')[0]); e.probe = Array(2).fill(zt(plus(Q(k.a.z * x.z, k.a.n * x.n), k.b))); }
  if (a.antwort) e.antwort = a.antwort.optionen.find((o) => o.richtig).text;
  return e;
}

