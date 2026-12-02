// Musterlöser für Klasse 7, Kapitel 4 (ADR 0062): So rechnet ein Kind, das alles richtig macht. Genutzt von
// tests/klasse-7-gleichungen.test.js und tests/browser-klasse-7-gleichungen.mjs.
import { liesTerm, polynom, termWert } from '../src/schueler/term.js';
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
// `bleib`: x bleibt auf seiner Seite, wenn es nur auf einer steht (auch mit negativer Vorzahl).
export function musterKette(a, { bleib = false } = {}) {
  const [l, r] = a.gleichung.split(' = ');
  let A = koeff(l), B = koeff(r);
  const kette = [{ op: '' }];
  const zeile = () => kette.push({ links: termText(A), rechts: termText(B), op: '' });
  const op = (o) => { kette[kette.length - 1].op = o; };
  if (termText(A) !== l || termText(B) !== r) zeile();
  // x kommt auf die Seite mit der größeren Vorzahl (so bleibt sie positiv, wie an der Waage).
  const links = bleib && !B.a.z ? true : bleib && !A.a.z ? false : A.a.z * B.a.n >= B.a.z * A.a.n;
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


// Klasse 8, Kapitel 1 (ADR 0068): Teile vor der Rechnung, Bruchgleichungen, Ungleichungen und andere Variablen als x.
// Die Kette einer Bruchgleichung beginnt mit dem Malnehmen (Nachweis „bruchfrei“), danach geht es weiter wie bei einer linearen Gleichung.
const mitX = (text, v) => (v === 'x' ? text : text.replaceAll(v, 'x'));
const mitV = (text, v) => (v === 'x' ? text : String(text ?? '').replaceAll('x', v));
export function musterEingabe8(a, bleib = false) {
  const v = a.variable ?? 'x', e = {};
  if (a.vorab) e.vorab = a.vorab.map((t) => (t.art === 'wahl' ? t.optionen.find((o) => o.richtig).text : String(t.loesung)));
  if (a.fuer) e.fuer = a.fuer.optionen.find((o) => o.richtig).text;
  if (a.aufstellen) e.aufstellen = a.aufstellen.loesung;
  if (a.weg === 'kette') {
    const bf = (a.nachweis ?? []).find((n) => n?.art === 'bruchfrei');
    const start = mitX(bf ? bf.gleichung : a.gleichung, v), vor = quadratWeg(start);
    const linear = musterKette({ gleichung: vor.length ? `${vor.at(-1).links} = ${vor.at(-1).rechts}` : start }, { bleib });
    if (vor.length) vor.at(-1).op = linear[0].op;
    const rest = [...vor, ...linear.slice(vor.length ? 1 : 0)].map((z) => ({ ...z, ...(z.links != null ? { links: mitV(z.links, v), rechts: mitV(z.rechts, v) } : {}), op: mitV(z.op, v) }));
    if (bf) { const [l, r] = bf.gleichung.split(' = '); e.kette = [{ op: `· (${bf.mal})` }, { links: l, rechts: r, op: rest[0].op }, ...rest.slice(1)]; } else e.kette = rest;
    // Auf G wählt das Kind die Umformung aus einer Liste: Der Musterweg nimmt nur Umformungen, die dort stehen.
    if (!bleib && a.schritte && e.kette.some((z) => z.op && !a.schritte.includes(z.op))) return musterEingabe8(a, true);
  } else { e.x = a.loesung; if (a.zeichen) e.zeichen = a.zeichen; }
  if (a.probe) { const x = lieszahl(a.loesung).q; e.probe = Array(2).fill(probeWert(a.gleichung.split(' = ')[0], v, x)); }
  if (a.antwort) e.antwort = a.antwort.optionen.find((o) => o.richtig).text;
  return e;
}
function probeWert(seite, v, x) { const w = termWert(seite, { [v]: zahlText(x) }); return w ? zahlText(w) : ''; }
// Steht auf beiden Seiten dasselbe Vielfache von x², wird erst ausmultipliziert und dann x² auf beiden Seiten abgezogen.
function quadratWeg(gleichung) {
  const [l, r] = gleichung.split(' = '), pl = polynom(liesTerm(l)), pr = polynom(liesTerm(r)), q = pl.get('x.x') ?? pr.get('x.x');
  if (!q) return [];
  const q2 = (ist(q, EINS) ? '' : zt(q)) + 'x²', voll = (t, p) => { const k = termText({ a: p.get('x') ?? NULL, b: p.get('') ?? NULL }); return !p.get('x.x') ? k : k === '0' ? q2 : `${q2} ${/^−/.test(k) ? `− ${k.slice(1)}` : `+ ${k}`}`; };
  const lin = (t) => termText(koeff(t)), zeilen = [{ op: '' }];
  if (voll(l, pl) !== l || voll(r, pr) !== r) zeilen.push({ links: voll(l, pl), rechts: voll(r, pr), op: '' });
  zeilen.at(-1).op = `− ${q2}`;
  zeilen.push({ links: lin(l), rechts: lin(r), op: '' });
  return zeilen;
}

// Klasse 8, Kapitel 4 (ADR 0071): Gleichungssysteme. In Zeile 1 der Kette steht der Ansatz (die Gleichung, die beim Gleichsetzen,
// Einsetzen oder Addieren entsteht), danach wird sie gelöst. Am Ende stehen das Zahlenpaar und bei Bedarf die Punktprobe.
export function musterEingabeLgs(a, bleib = false) {
  const v = a.variable ?? 'x', e = {};
  if (a.vorab) e.vorab = a.vorab.map((t) => (t.art === 'wahl' ? t.optionen.find((o) => o.richtig).text : String(t.loesung)));
  if (a.fuer) e.fuer = a.fuer.optionen.find((o) => o.richtig).text;
  if (a.aufstellen) e.aufstellen = a.aufstellen.loesung;
  if (a.weg === 'kette') {
    const [l, r] = a.gleichung.split(' = '), k = musterKette({ gleichung: mitX(a.gleichung, v) }, { bleib }).map((z) => ({ ...z, ...(z.links != null ? { links: mitV(z.links, v), rechts: mitV(z.rechts, v) } : {}), op: mitV(z.op, v) }));
    e.kette = [{ op: '' }, { links: l, rechts: r, op: k[0].op }, ...k.slice(1)];
    if (!bleib && a.schritte && e.kette.some((z) => z.op && !a.schritte.includes(z.op))) return musterEingabeLgs(a, true);
  } else if (a.weg === 'ergebnis') e.x = a.loesung;
  e.paar = [...a.paar.loesung];
  if (a.punktprobe) { const [x, y] = a.paar.loesung; e.punktprobe = a.system.flatMap((g) => g.split(' = ').map((s) => zahlText(termWert(s, { x, y })))); }
  if (a.antwort) e.antwort = a.antwort.optionen.find((o) => o.richtig).text;
  return e;
}
