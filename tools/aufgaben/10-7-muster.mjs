// Klasse 10, Kapitel 7, Lernziel 10.7.2-T1 „Muster“ (ADR 0092): die einzigen ganz neuen Aufgaben des Kapitels.
// Vorbild ist die Musteraufgabe im Pflichtteil A1 der Abschlussprüfung: Die ersten Figuren eines Plättchenmusters sind gelegt,
// gefragt ist die Anzahl für eine spätere Figur, und aus vier Termen sind die passenden für die Stelle n anzukreuzen.
// Fragerunde mit Nils (2026-12-04): F setzt fort und zählt, G bestimmt die 6. bis 8. Figur und erkennt einen Term,
// M kreuzt gleichwertige Terme an (wie in der Prüfung), E stellt den Term auf, rechnet rückwärts und untersucht quadratische Muster.
//
// Bild: { art: 'muster', figuren: [{ nr, felder: [[spalte, zeile], …] }] } (src/schueler/musterbild.js).
// Nachweis: { art: 'muster', f: [c, a, b], frage, … }: Die Anzahl in Figur n ist c · n² + a · n + b. tools/pruefe-fit10.mjs zählt die
// Plättchen im Bild nach und rechnet jede Antwort und jeden Term aus.

import { zz, wahl, mische, kind, Z, zahl, luecken, auswahl, opt, h1, h2, h3 } from '../werkzeug.mjs';
import { fit } from './10-7-gemeinsam.mjs';
import { termWert } from '../pruefe-fit10.mjs';

const T1 = '10.7.2-T1';
// Neu in diesem Kapitel: nur der Zuwachs als Term, Zuwachs und fester Teil vertauscht, Term nur an der ersten Figur geprüft,
// „doppelte Nummer, doppelte Anzahl“.
export const NZ = 'muster-nur-zuwachs', VT = 'muster-vertauscht', EF = 'muster-nur-erste-figur', PR = 'muster-proportional';
const SF = 'sach-frage-verfehlt';

// ---------- Muster ----------
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const ARME = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const arme = (k) => (n) => [[0, 0], ...ARME.slice(0, k).flatMap(([dx, dy]) => reihe(n, (i) => [dx * (i + 1), dy * (i + 1)]))];
const flaeche = (b, h, x0 = 0, y0 = 0) => reihe(b * h, (i) => [x0 + (i % b), y0 + Math.floor(i / b)]);
const LINEAR = [
  { f: [0, 2, 1], felder: arme(2) },
  { f: [0, 3, 1], felder: arme(3) },
  { f: [0, 4, 1], felder: arme(4) },
  { f: [0, 4, 4], felder: (n) => flaeche(n + 2, n + 2).filter(([x, y]) => x === 0 || y === 0 || x === n + 1 || y === n + 1) },
  { f: [0, 2, 2], felder: (n) => flaeche(n + 1, 2) },
  { f: [0, 2, 3], felder: (n) => [...flaeche(3, 1, 0, n), ...flaeche(1, n), ...flaeche(1, n, 2)] },
  { f: [0, 3, 2], felder: (n) => [...flaeche(n, 2), ...flaeche(n + 2, 1, 0, 2)] },
  { f: [0, 3, 3], felder: (n) => flaeche(n + 1, 3) },
];
const QUADRATISCH = [
  { f: [1, 1, 0], felder: (n) => flaeche(n + 1, n), gleich: ['n · (n + 1)', 'n² + n'] },
  { f: [1, 2, 1], felder: (n) => flaeche(n + 1, n + 1), gleich: ['(n + 1)²', 'n² + 2 · n + 1'] },
  { f: [1, 0, 2], felder: (n) => [...flaeche(2, 1), ...flaeche(n, n, 0, 1)], gleich: ['n² + 2', 'n · n + 2'] },
  { f: [1, 2, 0], felder: (n) => [...flaeche(n, n), ...flaeche(n, 2, 0, n)], gleich: ['n · (n + 2)', 'n² + 2 · n'] },
];
const wert = ([c, a, b], n) => c * n * n + a * n + b;
const norm = (felder) => { const x0 = Math.min(...felder.map((p) => p[0])), y0 = Math.min(...felder.map((p) => p[1])); return felder.map(([x, y]) => [x - x0, y - y0]); };
const bildVon = (m, bis = 3) => ({ art: 'muster', figuren: reihe(bis, (i) => ({ nr: i + 1, felder: norm(m.felder(i + 1)) })) });
// Terme: „4 · n + 1“, gleichwertig „4 · (n + 1) − 3“ oder „4 · (n − 1) + 5“.
const lin = (a, b) => (a === 1 ? (b === 0 ? 'n' : `n + ${b}`) : b === 0 ? `${a} · n` : b > 0 ? `${a} · n + ${b}` : `${a} · n − ${-b}`);
const zweiter = (a, b) => (b === a ? `${a} · (n + 1)` : b > a ? `${a} · (n + 1) + ${b - a}` : `${a} · (n − 1) + ${a + b}`);
const NW = (m, frage, mehr) => [{ art: 'muster', f: m.f, frage, ...mehr }];
const fehler = (richtig, ...paare) => { const g = new Set([richtig]); return paare.filter(Boolean).filter(([w]) => Number.isInteger(w) && w > 0 && !g.has(w) && g.add(w)).map(([w, fv]) => ({ wert: w, fehlvorstellung: fv })); };

// ---------- Texte ----------
const KOPF = 'Das Bild zeigt ein Muster aus Plättchen.';
const WEITER = 'Das Muster geht immer so weiter.';
const TIPP = 'Zähle die Plättchen in jeder Figur. Schau dann, wie viele von Figur zu Figur dazukommen.';
const BSP = 'Ein Muster hat 6, 11 und 16 Plättchen. Es kommen immer 5 dazu. Die nächste Figur hat 16 + 5 = 21 Plättchen.';
const SCHRITT = 'Schreibe die Anzahlen der Figuren nebeneinander auf. Rechne von Figur zu Figur weiter.';
const TIPP_TERM = 'Im Term steht vor dem n die Zahl, die von Figur zu Figur dazukommt. Prüfe jeden Term mit Figur 1, Figur 2 und Figur 3.';
const BSP_TERM = 'Ein Muster hat 6, 11 und 16 Plättchen. Es kommen immer 5 dazu. Der Term ist 5 · n + 1. Probe mit Figur 1: 5 · 1 + 1 = 6.';
const SCHRITT_TERM = 'Setze für n nacheinander 1, 2 und 3 ein. Vergleiche mit den Anzahlen im Bild.';
const H = (n, term = false) => (n === 'F' || n === 'G' ? h3(term ? TIPP_TERM : TIPP, term ? BSP_TERM : BSP, term ? SCHRITT_TERM : SCHRITT) : n === 'M' ? h2(term ? TIPP_TERM : TIPP, term ? SCHRITT_TERM : SCHRITT) : h1(term ? TIPP_TERM : TIPP));
const OHNE = { taschenrechner: false };

// Jede Stufe zieht ihre Muster ohne Wiederholung.
const folge = (liste) => { let rest = []; return () => { if (!rest.length) rest = mische([...liste]); return rest.pop(); }; };

export function muster10() {
  for (const n of ['F', 'G', 'M', 'E']) {
    const linear = folge(n === 'F' ? LINEAR.filter((m) => m.f[1] <= 3) : LINEAR), quadratisch = folge(QUADRATISCH);
    // Anzahl in einer späteren Figur
    const anzahl = (nr, m = linear()) => () => { const f = m.f, [, a] = f; return zahl(Z(KOPF, nr > 3 && WEITER, `Bestimme die Anzahl der Plättchen in Figur ${nr}.`), wert(f, nr),
      fehler(wert(f, nr), [wert(f, nr - 1), SF], f[0] ? [wert(f, 3) + (nr - 3) * (wert(f, 3) - wert(f, 2)), EF] : [a * nr, NZ], !f[0] && [nr * wert(f, 1), PR]), H(n), { bild: bildVon(m), nachweis: NW(m, 'anzahl', { n: nr }), ...OHNE }); };
    const zuwachs = () => { const m = linear(), [, a, b] = m.f; return zahl(Z(KOPF, 'Von Figur zu Figur kommen immer gleich viele Plättchen dazu.', 'Bestimme, wie viele Plättchen dazukommen.'), a,
      fehler(a, [a + b, SF], [wert(m.f, 2), SF]), H(n), { bild: bildVon(m), nachweis: NW(m, 'zuwachs'), ...OHNE }); };
    const reiheLuecken = (nrn) => () => { const m = linear(), namen = ['a', 'b', 'c'];
      return luecken(Z(KOPF, WEITER, 'Ergänze die Anzahl der Plättchen.', ...nrn.map((nr, i) => `Figur ${nr}: {{${namen[i]}}}`)),
        Object.fromEntries(nrn.map((nr, i) => [namen[i], [wert(m.f, nr), fehler(wert(m.f, nr), [wert(m.f, nr - 1), SF], [m.f[1] * nr, NZ])]])), H(n),
        { bild: bildVon(m), nachweis: NW(m, 'luecken', { n: Object.fromEntries(nrn.map((nr, i) => [namen[i], nr])) }), ...OHNE }); };
    const wachstum = () => { const m = linear(), [, a] = m.f; return auswahl(Z(KOPF, 'Kreuze an, wie das Muster wächst.'), [
      opt(`Es kommen immer ${a} Plättchen dazu.`, true), opt(`Es kommen immer ${a + 1} Plättchen dazu.`, false, SF), opt('Die Anzahl verdoppelt sich immer.', false, PR)], H(n),
    { bild: bildVon(m), nachweis: NW(m, 'wachstum'), ...OHNE }); };
    // Term erkennen: eine richtige Antwort (G) oder alle gleichwertigen Terme (M, wie in der Prüfung)
    const termWahl = () => { const m = linear(), [, a, b] = m.f; return auswahl(Z(KOPF, 'Kreuze den Term für die Anzahl der Plättchen in Figur n an.'), [
      opt(lin(a, b), true), opt(lin(a, 0), false, NZ), a !== b ? opt(lin(b, a), false, VT) : opt(`n + ${a + b - 1}`, false, EF)], H(n, true),
    { bild: bildVon(m), nachweis: NW(m, 'term'), ...OHNE }); };
    const termAlle = (auftrag) => () => { const m = linear(), [, a, b] = m.f; return auswahl(Z(KOPF, auftrag), [
      opt(lin(a, b), true), opt(zweiter(a, b), true), opt(lin(a, 0), false, NZ), a !== b ? opt(lin(b, a), false, VT) : opt(`n + ${a + b - 1}`, false, EF)], H(n, true),
    { mehrfach: true, bild: bildVon(m), nachweis: NW(m, 'term'), ...OHNE }); };
    const mitTerm = (nr) => () => { const m = linear(), [, a, b] = m.f; return zahl(Z(KOPF, `Für die Anzahl der Plättchen in Figur n gilt der Term ${lin(a, b)}.`, `Berechne die Anzahl der Plättchen in Figur ${nr}.`), wert(m.f, nr),
      fehler(wert(m.f, nr), [a * nr, NZ], [(a + b) * nr, PR], [a + nr + b, SF]), H(n, true), { bild: bildVon(m), nachweis: NW(m, 'anzahl', { n: nr }), ...OHNE }); };
    // Behauptungen: zweistufig mit „Stimmt.“ oder „Stimmt nicht.“ und der entscheidenden Zahl
    const doppelt = () => { const m = linear(), f = m.f, k = kind(), x = wert(f, 3), y = wert(f, 6); return auswahl(Z(KOPF, WEITER, `${k} sagt:`, '„Figur 6 hat doppelt so viele Plättchen wie Figur 3.“', `Beurteile die Aussage von ${k}.`), [
      opt(`Stimmt nicht. Figur 3 hat ${x} und Figur 6 hat ${y} Plättchen.`, true), opt(`Stimmt. Figur 3 hat ${x} und Figur 6 hat ${2 * x} Plättchen.`, false, PR), opt(`Stimmt nicht. Figur 3 hat ${x} und Figur 6 hat ${wert(f, 5)} Plättchen.`, false, SF)], H(n),
    { bild: bildVon(m), nachweis: NW(m, 'urteil', { behauptung: 'doppelt', n: 3 }), ...OHNE }); };
    const gibtEs = (stimmt) => () => { const m = linear(), f = m.f, [, a, b] = f, k = kind(), nr = zz(11, 24), w = wert(f, nr) + (stimmt ? 0 : zz(1, a - 1));
      const nah = Math.round(w / a);
      return auswahl(Z(KOPF, `${WEITER} ${k} behauptet: „Es gibt eine Figur mit genau ${w} Plättchen.“`, 'Überprüfe die Behauptung.'), stimmt ? [
        opt(`Stimmt. Es ist Figur ${nr}.`, true), nah !== nr ? opt(`Stimmt. Es ist Figur ${nah}.`, false, NZ) : opt(`Stimmt. Es ist Figur ${nr + 1}.`, false, SF), opt(`Stimmt nicht. Figur ${nr} hat ${w - a} und Figur ${nr + 1} hat ${w} Plättchen.`, false, SF), opt(`Stimmt nicht. Figur ${nr - 1} hat ${w - 1} und Figur ${nr} hat ${w + a - 1} Plättchen.`, false, SF)] : [
        opt(`Stimmt nicht. Figur ${nr} hat ${wert(f, nr)} und Figur ${nr + 1} hat ${wert(f, nr + 1)} Plättchen.`, true), opt(`Stimmt. Es ist Figur ${nr}.`, false, SF), opt(`Stimmt. Es ist Figur ${nr + 1}.`, false, SF), nah !== nr && nah !== nr + 1 ? opt(`Stimmt. Es ist Figur ${nah}.`, false, NZ) : opt(`Stimmt. Es ist Figur ${nr - 1}.`, false, SF)], H(n, true),
      { bild: bildVon(m), nachweis: NW(m, 'urteil', { behauptung: 'gibt', wert: w }), ...OHNE }); };
    // E: Term aufstellen, rückwärts rechnen, quadratische Muster
    const aufstellen = () => { const m = linear(), [, a, b] = m.f; return luecken(Z(KOPF, 'Stelle einen Term für die Anzahl der Plättchen in Figur n auf.', '{{a}} · n + {{b}}'),
      { a: [a, fehler(a, [b, VT], [a + b, EF])], b: [b, fehler(b, [a, VT], [a + b, EF])] }, H(n, true), { bild: bildVon(m), nachweis: NW(m, 'koeffizienten'), ...OHNE }); };
    const nummer = () => { const m = linear(), f = m.f, [, a] = f, nr = zz(15, 40), w = wert(f, nr); return zahl(Z(KOPF, WEITER, `Bestimme die Nummer der Figur mit genau ${w} Plättchen.`), nr,
      fehler(nr, [Math.round(w / a), NZ], [nr + 1, SF], [nr - 1, SF]), H(n, true), { bild: bildVon(m), nachweis: NW(m, 'nummer', { wert: w }), ...OHNE }); };
    const abWann = () => { const m = linear(), f = m.f, [, a, b] = f, grenze = wahl([100, 150, 200]), nr = Math.floor((grenze - b) / a) + 1; return zahl(Z(KOPF, WEITER, `Bestimme die Nummer der ersten Figur mit mehr als ${grenze} Plättchen.`), nr,
      fehler(nr, [nr - 1, SF], [Math.floor(grenze / a) + 1, NZ], [Math.round(grenze / a), NZ]), H(n, true), { bild: bildVon(m), nachweis: NW(m, 'ab', { grenze }), ...OHNE }); };
    const quadratTerme = () => { const m = quadratisch(), f = m.f, st = wert(f, 2) - wert(f, 1), rest = wert(f, 1) - st;
      // Falsche Terme: die Gerade durch die ersten beiden Figuren, nur n², ein Vielfaches von n und von n², n² plus die erste Anzahl.
      const gesehen = new Set(m.gleich);
      const falsch = [[lin(st, rest), EF], ['n²', SF], [lin(wert(f, 1), 0), EF], [`n² + ${wert(f, 1)}`, SF], [`${wert(f, 1)} · n²`, EF]]
        .filter(([t]) => !gesehen.has(t) && gesehen.add(t)).filter(([t]) => [1, 2, 3, 4].some((k) => termWert(t, k) !== wert(f, k))).slice(0, 3);
      return auswahl(Z(KOPF, 'Kreuze alle Terme an, die die Anzahl der Plättchen in Figur n angeben.'), [...m.gleich.map((t) => opt(t, true)), ...falsch.map(([t, fv]) => opt(t, false, fv))], H(n, true),
        { mehrfach: true, bild: bildVon(m), nachweis: NW(m, 'term'), ...OHNE }); };
    const gleicherZuwachs = () => { const m = quadratisch(), f = m.f, k = kind(), d1 = wert(f, 2) - wert(f, 1), d2 = wert(f, 3) - wert(f, 2);
      return auswahl(Z(KOPF, `${k} behauptet: „Von Figur zu Figur kommen immer gleich viele Plättchen dazu.“`, 'Überprüfe die Behauptung.'), [
        opt(`Stimmt nicht. Zuerst kommen ${d1} Plättchen dazu, dann ${d2}.`, true), opt(`Stimmt. Es kommen immer ${d1} Plättchen dazu.`, false, EF), opt(`Stimmt. Es kommen immer ${d2} Plättchen dazu.`, false, SF), opt(`Stimmt nicht. Zuerst kommen ${d1} Plättchen dazu, dann ${2 * d1}.`, false, PR)], H(n),
      { bild: bildVon(m), nachweis: NW(m, 'urteil', { behauptung: 'gleicherZuwachs' }), ...OHNE }); };

    const ALLE = 'Kreuze alle Terme an, die die Anzahl der Plättchen in Figur n angeben.';
    fit(T1, n, false, {
      F: [anzahl(3), zuwachs, anzahl(4), reiheLuecken([3, 4]), anzahl(5), wachstum],
      G: [anzahl(6), reiheLuecken([4, 5, 6]), anzahl(8), termWahl, mitTerm(10), doppelt],
      M: [anzahl(7), termAlle(ALLE), anzahl(20), reiheLuecken([5, 10]), termAlle('Zwei der Terme geben die Anzahl der Plättchen in Figur n an. Kreuze beide an.'), gibtEs(wahl([true, false]))],
      E: [() => anzahl(6, quadratisch())(), aufstellen, nummer, quadratTerme, abWann, gleicherZuwachs],
    }[n]);
  }
}
