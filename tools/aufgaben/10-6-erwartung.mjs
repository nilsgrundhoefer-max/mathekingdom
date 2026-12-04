// Aufgaben zu 10.6.4 „Erwartungswert“ (W1, W2) nach ADR 0091.
// W1: den Erwartungswert aus einem Gewinnplan berechnen und deuten. W2: faires Spiel: Einsatz oder Auszahlung so bestimmen, dass der
//     Erwartungswert 0 € ist; eine Änderung der Spielregel bewerten (KV 70 Nr. 4 und W1, Prüfung 2023 B3a).
// F: Punkte „im Durchschnitt pro Spiel“, ohne Einsatz; fair heißt gleiche Chance. G: das Wort Erwartungswert, Einsatz und Euro (nur in
// Schulkontexten). M: Tombola auf Cent, zwei Würfel, Sicht des Veranstalters. E: Rubbellos mit „Gewinn“ wie in der Prüfung, Begründen.
// Der Erwartungswert steht immer aus Sicht des Spielers da, der Einsatz ist abgezogen.

import { S, H, Z, zz, wahl, mische, kind, luecken, lk, opt, aw, aussagen, AUFTRAG_AUSSAGEN, Nz, WERT, RG, FREI, baumMit, q, bt, wert,
  Eu, Pk, gl, eu, gt, zt, cent, urteilEu, heft, ERW, W6, felder, tab2, WUERFEL, farbrad, winkelrad, beutel, kreisel, kombis, plan, kugelText, feldText, FARBNAME, suche, summe, pZieh, pFolgen,
  EO, EM, FG, SF, SS, LI, daten } from './10-6-gemeinsam.mjs';

const W1 = '10.6.4-W1', W2 = '10.6.4-W2';
const WT = { links: W6, oben: W6, zeichen: '+' };
const STAND = ['Auf dem Schulfest hat die Klasse 10b einen Stand mit einem Glücksrad.', 'Am Tag der offenen Tür steht in der Aula ein Glücksrad.', 'Beim Sommerfest der Schule gibt es einen Stand mit einem Glücksrad.'];
const TOMBOLA = ['Die Klasse 10a macht auf dem Schulfest eine Tombola.', 'Für die Klassenkasse gibt es beim Schulfest eine Tombola.', 'Der Förderverein der Schule macht eine Tombola.'];
// Glücksrad mit gleich großen Feldern: r rote Felder mit Auszahlung A, Einsatz e. Der Erwartungswert geht auf Cent auf.
const radSpiel = (ok = () => true) => suche(() => { const n = wahl([4, 5, 8, 10]), r = zz(1, n / 2), A = wahl([2, 3, 4, 5, 6, 8, 10]), e = wahl([0.5, 1, 1.5, 2]); return { n, r, A, e, avg: (r * A) / n, E: (r * A) / n - e }; }, (s) => cent(s.avg) && cent(s.E) && s.A > s.e && Math.abs(s.E) <= 1 && ok(s));
const radBild = (s) => farbrad({ R: s.r, B: s.n - s.r });
const radText = (s) => `Das Glücksrad hat ${s.n} gleich große Felder: ${feldText({ R: s.r, B: s.n - s.r })}.`;
// Tombola: Lose mit Auszahlungen. [alle, [[Anzahl, Auszahlung, Name], …], Einsatz]
const LOSE = [[200, [[1, 50, 'Hauptgewinn'], [9, 10, 'Gutschein'], [40, 2, 'Trostpreis']], 2], [100, [[2, 20, 'Hauptgewinn'], [8, 5, 'Gutschein'], [30, 1, 'Trostpreis']], 1.5], [500, [[5, 40, 'Hauptgewinn'], [45, 10, 'Gutschein'], [100, 2, 'Trostpreis']], 2],
  [250, [[5, 30, 'Hauptgewinn'], [20, 5, 'Gutschein'], [75, 2, 'Trostpreis']], 2], [400, [[4, 50, 'Hauptgewinn'], [36, 10, 'Gutschein'], [120, 1, 'Trostpreis']], 2.5]];
const losPlan = ([, zeilen]) => daten(['Los', 'Anzahl', 'Auszahlung'], zeilen.map(([k, A, name]) => [name, String(k), eu(A)]));
const losAvg = ([n, zeilen]) => summe(zeilen.map(([k, A]) => k * A)) / n;
const losP = ([n, zeilen]) => zeilen.map(([k]) => `${k}⁄${n}`);
const losX = ([, zeilen]) => zeilen.map(([, A]) => A);
// Zwei Würfel: Ereignisse, die sich ausschließen, mit Auszahlungen (Summe der Produkte geht auf Cent auf).
const WUERFELSPIELE = [[[{ pasch: true }, 'Pasch', 3], [{ gleich: 7 }, 'Augensumme 7', 1.5]], [[{ groesser: 10 }, 'Augensumme größer als 10', 6], [{ gleich: 7 }, 'Augensumme 7', 3]], [[{ kleiner: 4 }, 'Augensumme kleiner als 4', 6], [{ gleich: 7 }, 'Augensumme 7', 6]], [[{ gleich: 12 }, 'Augensumme 12', 18], [{ gleich: 7 }, 'Augensumme 7', 3]]];
const wAvg = (sp) => summe(sp.map(([r, , A]) => (felder(r).length * A) / 36));
// Rubbellos wie in der Prüfung 2023.
const RUBBEL = [{ zehner: ['2', '3', '6', '7'], einer: ['1', '3', '5', '8'], g: 60, zahl: 33, x: [3, 4], e: 2, weg: '3', neu: '6' }, { zehner: ['1', '4', '5', '8'], einer: ['2', '4', '6', '9'], g: 50, zahl: 44, x: [2, 4], e: 1, weg: '8', neu: '3' }];
const rubbelText = (r) => ['Ein Rubbellos hat einen Zehnerstreifen und einen Einerstreifen mit je 4 Feldern.', `Zehnerstreifen: ${r.zehner.join(', ')}. Einerstreifen: ${r.einer.join(', ')}.`, 'Auf jedem Streifen wird ein Feld freigerubbelt.', 'Die beiden Ziffern bilden eine zweistellige Zahl.'];
const rubbelPlan = (r) => plan([[`Zahl größer als ${r.g}`, eu(r.x[0])], [`Zahl ${r.zahl}`, eu(r.x[1])]], ['Ereignis', 'Gewinn']);
const rubbelE = (r, zehner = r.zehner) => (felder({ groesser: r.g }, zehner, r.einer, 'zahl').length * r.x[0] + felder({ gleich: r.zahl }, zehner, r.einer, 'zahl').length * r.x[1]) / 16 - r.e;
// „Lohnt sich das Spiel?“: Die richtige Antwort nennt den Erwartungswert.
function lohnt(zeilen, E, e, nachweis, hilfen, extra = {}) {
  if (!cent(E) || Math.abs(E) < 1e-9) return null;
  const minus = E < 0, satz = (x) => `Der Erwartungswert ist ${eu(x)}: Auf lange Sicht ${x < 0 ? 'verliert' : 'gewinnt'} der Spieler.`;
  return aw(Z(...zeilen, 'Beurteile, ob sich das Spiel für den Spieler auf lange Sicht lohnt.'), [opt(`${minus ? 'Nein' : 'Ja'}. ${satz(E)}`, true), opt(`${minus ? 'Ja' : 'Nein'}. ${satz(-E)}`, false, SF),
    ...(Math.abs(E + e) > 1e-9 && Math.sign(E + e) !== Math.sign(E) ? [opt(`${E + e < 0 ? 'Nein' : 'Ja'}. ${satz(E + e)}`, false, EO)] : []), opt('Das lässt sich nicht sagen, denn jedes Spiel ist Zufall.', false, SF)], hilfen, { ...extra, nachweis });
}
// „Ist das Spiel fair?“ mit Einsatz: Die richtige Antwort sagt, wer auf lange Sicht verliert.
function fairUrteil(zeilen, E, e, nachweis, hilfen, extra = {}) {
  if (!cent(E)) return null;
  const null0 = Math.abs(E) < 1e-9, o = [opt('Fair. Der Erwartungswert ist 0 €.', null0, null0 ? undefined : FG), opt(`Nicht fair. Der Spieler verliert im Durchschnitt ${eu(Math.abs(E) || e)} pro Spiel.`, E < -1e-9, E < -1e-9 ? undefined : SF), opt(`Nicht fair. Der Spieler gewinnt im Durchschnitt ${eu(Math.abs(E) || e)} pro Spiel.`, E > 1e-9, E > 1e-9 ? undefined : EO)];
  return aw(Z(...zeilen, 'Kreuze an: fair oder nicht fair.'), o, hilfen, { ...extra, nachweis });
}
// Faires Spiel ohne Einsatz (F): gleiche Chance für beide. a, b: Brüche als Text.
function fairChance(zeilen, a, b, k1, k2, hilfen, extra = {}) {
  const x = wert(a), y = wert(b), gleich = Math.abs(x - y) < 1e-12;
  return aw(Z(...zeilen, 'Kreuze an: fair oder nicht fair.'), [opt('Fair. Beide gewinnen gleich oft.', gleich, gleich ? undefined : LI), opt(`Nicht fair. ${k1} gewinnt öfter.`, x > y + 1e-12, x > y + 1e-12 ? undefined : SF), opt(`Nicht fair. ${k2} gewinnt öfter.`, y > x + 1e-12, y > x + 1e-12 ? undefined : SF)], hilfen,
    { ...extra, nachweis: [{ art: 'fair', a: bt(...a), b: bt(...b), namen: [k1, k2] }] });
}
const zweiKinder = () => { const a = kind(); for (;;) { const b = kind(); if (b !== a) return [a, b]; } };

export function erwartung10() {
  // ================= W1: Erwartungswert berechnen =================
  const hF = H('F', 'Im Durchschnitt pro Spiel: Nimm jede Punktzahl mit ihrer Wahrscheinlichkeit mal. Addiere dann.', '4 gleich große Felder mit 0, 2, 4 und 6 Punkten: 1⁄4 · 0 + 1⁄4 · 2 + 1⁄4 · 4 + 1⁄4 · 6 = 3 Punkte.', 'Schreibe zu jeder Punktzahl ihre Wahrscheinlichkeit. Nimm mal und addiere.');
  S(W1, 'F', [
    () => { const p = wahl([[0, 2, 4, 6], [1, 3, 5, 7], [0, 4, 8, 12], [2, 2, 4, 8], [0, 0, 6, 10], [1, 2, 3, 6]]), l = mische(p);
      return Pk(Z('Das Glücksrad hat 4 gleich große Felder.', `Auf den Feldern stehen die Punkte ${l.slice(0, 3).join(', ')} und ${l[3]}.`, 'Bestimme, wie viele Punkte es im Durchschnitt pro Dreh gibt.'), summe(p) / 4, [[summe(p), EM], [Math.max(...p), SF], [summe(p) / 2, SS]], hF, { bild: { art: 'gluecksrad', felder: l.map((x) => ({ name: String(x) })) }, nachweis: [ERW(l.map(() => '1⁄4'), l)] }); },
    () => { const [r, n, A, B] = wahl([[1, 4, 8, 4], [1, 4, 12, 0], [2, 5, 10, 5], [1, 5, 10, 5], [3, 4, 4, 8], [2, 5, 5, 0]]), b = n - r, E = (r * A + b * B) / n;
      return luecken(Z(`Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: b })}.`, `Rot bringt ${A} Punkte und Blau bringt ${B} Punkte.`, 'Ergänze die Rechnung für den Durchschnitt pro Dreh.', `${r}⁄${n} · ${A} + ${b}⁄${n} · ${B} = {{a}}`), { a: lk(E, [[A + B, EM], [(A + B) / 2, EM]]) }, hF,
        { bild: farbrad({ R: r, B: b }), nachweis: [RG(`${r}⁄${n} · ${A} + ${b}⁄${n} · ${B} = {{a}}`), ERW([`${r}⁄${n}`, `${b}⁄${n}`], [A, B], null, { luecke: 'a' })] }); },
    () => { const [A, t, g] = wahl([[12, 'einer 6', 1], [6, 'einer 6', 1], [9, 'einer 5 oder 6', 2], [6, 'einer 5 oder 6', 2], [18, 'einer 1', 1], [3, 'einer 1 oder 2', 2]]);
      return Pk(Z('Ein Würfel wird geworfen.', `Bei ${t} gibt es ${A} Punkte.`, 'Bei den anderen Zahlen gibt es keine Punkte.', 'Bestimme, wie viele Punkte es im Durchschnitt pro Wurf gibt.'), (g * A) / 6, [[A, EM], [A / 2, EM], [A / 6, SS]], hF, { bild: WUERFEL, nachweis: [ERW([`${g}⁄6`], [A])] }); },
    () => { const [r, b, A, B] = wahl([[2, 3, 5, 0], [1, 4, 10, 5], [3, 2, 10, 5], [1, 3, 8, 4], [2, 4, 9, 3], [3, 3, 6, 2]]), n = r + b;
      return Pk(Z(`In einem Beutel liegen ${kugelText({ R: r, B: b })} Kugeln.`, 'Eine Kugel wird gezogen.', `Rot bringt ${A} Punkte und Blau bringt ${B} Punkte.`, 'Bestimme, wie viele Punkte es im Durchschnitt pro Zug gibt.'), (r * A + b * B) / n, [[A + B, EM], [(A + B) / 2, EM], [(r * A) / n, SS]], hF, { bild: beutel({ R: r, B: b }), nachweis: [ERW([`${r}⁄${n}`, `${b}⁄${n}`], [A, B])] }); },
    () => { const [a, b, c, A, B] = wahl([[1, 3, 6, 20, 10], [2, 3, 5, 15, 10], [1, 2, 7, 30, 10], [1, 4, 5, 20, 5], [2, 2, 6, 10, 5]]);
      return Pk(Z('Das Glücksrad hat 10 gleich große Felder.', 'Die Tabelle zeigt die Punkte.', 'Bestimme, wie viele Punkte es im Durchschnitt pro Dreh gibt.'), (a * A + b * B) / 10, [[A + B, EM], [(A + B) / 3, EM], [(a * A) / 10, SS]], hF,
        { daten: daten(['Farbe', 'Felder', 'Punkte'], [['rot', String(a), String(A)], ['blau', String(b), String(B)], ['grün', String(c), '0']]), nachweis: [ERW([`${a}⁄10`, `${b}⁄10`], [A, B])] }); },
    () => { const [r, n, A, B] = wahl([[1, 4, 8, 4], [1, 5, 10, 5], [2, 5, 10, 5], [3, 4, 4, 8]]), b = n - r;
      return aw(Z(`Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: b })}.`, `Rot bringt ${A} Punkte und Blau bringt ${B} Punkte.`, 'Kreuze die Rechnung für den Durchschnitt pro Dreh an.'), [opt(`${r}⁄${n} · ${A} + ${b}⁄${n} · ${B}`, true), opt(`${A} + ${B}`, false, EM), opt(`(${A} + ${B}) : 2`, false, EM)], hF,
        { bild: farbrad({ R: r, B: b }), nachweis: [ERW([`${r}⁄${n}`, `${b}⁄${n}`], [A, B])] }); },
  ]);

  const hG = H('G', 'Erwartungswert = Wahrscheinlichkeit mal Auszahlung, für alle Ereignisse addiert, minus Einsatz. Ist er negativ, verliert der Spieler auf lange Sicht.', ['P(Rot) = 1⁄4, Auszahlung 6 €, Einsatz 2 €: 1⁄4 · 6 − 2 = −0,50 €.', '100 Lose, 10 Lose mit 5 €, Einsatz 1 €: 10⁄100 · 5 − 1 = −0,50 €.'], 'Rechne zuerst die Auszahlung im Durchschnitt. Ziehe dann den Einsatz ab.');
  S(W1, 'G', [
    () => { const s = radSpiel((x) => Math.abs(x.E) > 1e-9);
      return Eu(Z(wahl(STAND), radText(s), `Der Einsatz beträgt ${eu(s.e)}.`, 'Bestimme den Erwartungswert für den Spieler.'), s.E, [[s.avg, EO], [s.A - s.e, EM], [-s.E, SF], [s.A / 2 - s.e, EM]], hG, { bild: radBild(s), daten: plan([['Rot', eu(s.A)], ['Blau', eu(0)]]), nachweis: [ERW([`${s.r}⁄${s.n}`], [s.A], s.e)] }); },
    () => { const [n, k, A, k2, B, e] = wahl([[100, 5, 10, 20, 1, 1], [100, 10, 5, 30, 1, 1], [200, 10, 10, 40, 2, 1], [50, 5, 4, 10, 1, 1], [100, 4, 10, 20, 2, 1], [200, 20, 5, 60, 1, 1]]), avg = (k * A + k2 * B) / n;
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${n} Lose.`, `Ein Los kostet ${eu(e)}.`, 'Bestimme den Erwartungswert für ein Los.'), avg - e, [[avg, EO], [(A + B) / 2 - e, EM], [e - avg, SF]], hG, { daten: daten(['Los', 'Anzahl', 'Auszahlung'], [['Hauptgewinn', String(k), eu(A)], ['Trostpreis', String(k2), eu(B)]]), nachweis: [ERW([`${k}⁄${n}`, `${k2}⁄${n}`], [A, B], e)] }); },
    () => { const [A, B, e] = wahl([[3, 1.5, 1], [6, 3, 1], [4.5, 1.5, 0.5], [6, 1.5, 1.5], [3, 3, 0.5], [9, 3, 1.5]]), E = A / 6 + B / 6 - e;
      return Eu(Z('Beim Schulfest wird an einem Stand um Spielgeld gewürfelt.', `Bei einer 6 beträgt die Auszahlung ${eu(A)}, bei einer 5 beträgt sie ${eu(B)}.`, `Der Einsatz beträgt ${eu(e)}.`, 'Bestimme den Erwartungswert für den Spieler.'), E, [[A / 6 + B / 6, EO], [(A + B) / 2 - e, EM], [A / 6 - e, SS], [-E, SF]], hG, { bild: WUERFEL, nachweis: [ERW(['1⁄6', '1⁄6'], [A, B], e)] }); },
    () => { const s = radSpiel((x) => Math.abs(x.E) > 1e-9);
      return luecken(Z(wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, `Der Einsatz beträgt ${eu(s.e)}.`, 'Ergänze.', `Auszahlung im Durchschnitt: ${s.r}⁄${s.n} · ${s.A} € = {{a}} €`, 'Erwartungswert: {{b}} €'), { a: gl(s.avg, [[s.A, EM]]), b: gl(s.E, [[s.avg, EO], [-s.E, SF]]) }, hG,
        { bild: radBild(s), nachweis: [RG(`${s.r}⁄${s.n} · ${s.A} = {{a}}`), ERW([`${s.r}⁄${s.n}`], [s.A], s.e, { luecke: 'b' })] }); },
    () => { const x = wahl([0.2, 0.4, 0.5, 0.25, 0.75, 1.2]);
      return aw(Z(`Der Erwartungswert eines Spiels auf dem Schulfest ist ${eu(-x)}.`, 'Kreuze an, was das für den Spieler bedeutet.'), [opt(`Auf lange Sicht verliert der Spieler im Durchschnitt ${eu(x)} pro Spiel.`, true), opt(`Der Spieler verliert bei jedem Spiel genau ${eu(x)}.`, false, SF), opt(`Auf lange Sicht gewinnt der Spieler im Durchschnitt ${eu(x)} pro Spiel.`, false, SF)], hG,
        { nachweis: [FREI('Ein negativer Erwartungswert heißt: Im Durchschnitt vieler Spiele verliert der Spieler diesen Betrag.')] }); },
    () => { const s = radSpiel((x) => Math.abs(x.E) > 1e-9 && Number.isInteger(x.avg)), k = kind();
      return urteilEu(Z(wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, `Der Einsatz beträgt ${eu(s.e)}.`, `${k} rechnet für den Erwartungswert: ${s.r}⁄${s.n} · ${s.A} € = ${eu(s.avg)}`, 'Beurteile die Rechnung.'), s.avg, s.E, `${s.r}⁄${s.n} · ${zt(s.A)} − ${zt(s.e)}`, EO, [[s.A - s.e, EM], [-s.E, SF]], hG, { bild: radBild(s) }); },
  ]);

  const hM = H('M', 'Erwartungswert = Summe aus Wahrscheinlichkeit mal Auszahlung, minus Einsatz. Was der Spieler im Durchschnitt verliert, bleibt dem Veranstalter.', 'Lege eine Tabelle an: Ereignis, Wahrscheinlichkeit, Auszahlung. Multipliziere in jeder Zeile, addiere und ziehe den Einsatz ab.');
  S(W1, 'M', [
    () => { const t = wahl(LOSE), avg = losAvg(t), e = t[2];
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${t[0]} Lose, die anderen Lose sind Nieten.`, `Ein Los kostet ${eu(e)}.`, 'Bestimme den Erwartungswert für ein Los.'), avg - e, [[avg, EO], [summe(losX(t)) / 3 - e, EM], [e - avg, SF]], hM, { daten: losPlan(t), nachweis: [ERW(losP(t), losX(t), e)] }); },
    () => { const sp = wahl(WUERFELSPIELE), avg = wAvg(sp), e = wahl([0.5, 1, 1.5, 2].filter((x) => Math.abs(x - avg) > 1e-9));
      return Eu(Z('Auf dem Schulfest wird mit zwei Würfeln um Spielgeld gewürfelt.', `Der Einsatz beträgt ${eu(e)}.`, 'Bestimme den Erwartungswert für den Spieler.'), avg - e, [[avg, EO], [summe(sp.map(([, , A]) => A)) / 2 - e, EM], [e - avg, SF]], hM, { daten: plan(sp.map(([, t, A]) => [t, eu(A)])), nachweis: [ERW(sp.map(([r]) => ({ felder: r })), sp.map(([, , A]) => A), e, { tabelle: WT })] }); },
    () => { const t = wahl(LOSE), avg = losAvg(t), e = t[2];
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${t[0]} Lose, ein Los kostet ${eu(e)}.`, 'Bestimme, wie viel Euro dem Veranstalter im Durchschnitt pro Los bleiben.'), e - avg, [[avg, EO], [avg - e, SF], [e, SS]], hM, { daten: losPlan(t), nachweis: [ERW(losP(t), losX(t), e, { sicht: 'veranstalter' })] }); },
    () => { const [t, A, B, e] = wahl([[[['R', 90], ['B', 120], ['G', 150]], 4, 1.5, 1], [[['R', 60], ['B', 90], ['G', 210]], 6, 2, 2], [[['R', 45], ['B', 135], ['G', 180]], 8, 2, 1.5], [[['R', 72], ['B', 108], ['G', 180]], 5, 2.5, 2], [[['R', 120], ['B', 60], ['G', 180]], 3, 3, 1]]), E = (t[0][1] * A + t[1][1] * B) / 360 - e;
      return Eu(Z(wahl(STAND), `Die Winkel sind: ${t.map(([f, w]) => `${FARBNAME[f]} ${w}°`).join(', ')}.`, `Der Einsatz beträgt ${eu(e)}.`, 'Bestimme den Erwartungswert für den Spieler.'), E, [[E + e, EO], [(A + B) / 3 - e, EM], [-E, SF]], hM, { bild: winkelrad(t), daten: plan([['Rot', eu(A)], ['Blau', eu(B)], ['Grün', eu(0)]]), nachweis: [ERW([`${t[0][1]}⁄360`, `${t[1][1]}⁄360`], [A, B], e)] }); },
    () => { const [a, A, B, e] = wahl([[{ R: 2, B: 3, W: 5 }, 5, 2, 2], [{ R: 1, B: 4, W: 5 }, 10, 2.5, 2.5], [{ R: 2, B: 2, W: 6 }, 4, 1, 1.5], [{ R: 1, B: 3, W: 6 }, 8, 2, 1]]), E = (a.R * A + a.B * B) / 10 - e;
      return luecken(heft('Lege eine Tabelle mit Ereignis, Wahrscheinlichkeit und Auszahlung an.', 'Die Klasse plant ein Spiel für das Schulfest.', `In einem Beutel liegen ${kugelText(a)} Kugeln, eine Kugel wird gezogen.`, `Auszahlung bei Rot: ${eu(A)}. Auszahlung bei Blau: ${eu(B)}. Einsatz: ${eu(e)}.`, 'Kontrollwert: Der Erwartungswert ist {{a}} €.'), { a: gl(E, [[E + e, EO], [-E, SF]]) }, hM, { nachweis: [ERW([`${a.R}⁄10`, `${a.B}⁄10`], [A, B], e, { luecke: 'a' })] }); },
    () => { const [a, A, e] = wahl([[{ R: 2, B: 3 }, 6, 1], [{ R: 3, B: 2 }, 5, 1], [{ R: 2, B: 4 }, 6, 1], [{ R: 3, B: 3 }, 4, 1], [{ R: 2, B: 3 }, 15, 2]]), E = wert(pZieh(a, ['R', 'R'], false)) * A - e;
      return lohnt([`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Der Spieler zieht zwei Kugeln nacheinander ohne Zurücklegen.', `Bei zwei roten Kugeln beträgt die Auszahlung ${eu(A)} Spielgeld.`, `Der Einsatz beträgt ${eu(e)}.`], E, e, [ERW([{ ziehen: [['R', 'R']] }], [A], e, { kugeln: a, zurueck: false, nennt: true })], hM, { bild: beutel(a) }); },
  ]);

  const hE = H('E', 'Bestimme zuerst die Wahrscheinlichkeit jedes Ereignisses im Gewinnplan. In der Prüfung heißt die Auszahlung oft „Gewinn“: Der Einsatz wird trotzdem abgezogen.');
  S(W1, 'E', [
    () => { const r = wahl(RUBBEL);
      return Eu(Z(...rubbelText(r), `Ein Los kostet ${eu(r.e)}.`, 'Bestimme den Erwartungswert für ein Los.'), rubbelE(r), [[rubbelE(r) + r.e, EO], [summe(r.x) / 2 - r.e, EM], [-rubbelE(r), SF]], hE, { bild: tab2(null, r.zehner, r.einer, 'zahl'), daten: rubbelPlan(r), nachweis: [ERW([{ felder: { groesser: r.g } }, { felder: { gleich: r.zahl } }], r.x, r.e)] }); },
    () => { const [A, B, e] = wahl([[4, 2, 1], [4, 2, 1.5], [8, 2, 2], [8, 4, 2], [6, 2, 1], [12, 2, 2]]), E = A / 8 + (3 * B) / 8 - e;
      return Eu(Z('Auf dem Schulfest werden drei Münzen geworfen.', `Der Einsatz beträgt ${eu(e)} Spielgeld.`, 'Bestimme den Erwartungswert für den Spieler.'), E, [[E + e, EO], [(A + B) / 2 - e, EM], [A / 8 + B / 8 - e, SS], [-E, SF]], hE, { daten: plan([['dreimal Kopf', eu(A)], ['genau zweimal Kopf', eu(B)]], ['Ereignis', 'Gewinn']), nachweis: [ERW(['1⁄8', '3⁄8'], [A, B], e)] }); },
    () => { const s = radSpiel((x) => x.E < -1e-9), mal = wahl([100, 200, 250, 400]);
      return Eu(Z(wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, `Der Einsatz beträgt ${eu(s.e)}.`, `An einem Tag wird ${mal}-mal gedreht.`, 'Bestimme, wie viel Euro der Klasse an diesem Tag im Durchschnitt bleiben.'), -s.E * mal, [[-s.E, SS], [s.avg * mal, EO], [s.e * mal, SS]], hE, { nachweis: [ERW([`${s.r}⁄${s.n}`], [s.A], s.e, { sicht: 'veranstalter', mal })] }); },
    () => { const [a, b, A, B, e] = wahl([[1, 3, 10, 2, 3], [1, 2, 20, 5, 4], [2, 3, 5, 2, 2], [1, 4, 12, 3, 3]]), k = kind(), E = (a * A + b * B) / 10 - e, falsch = (A + B) / 3 - e;
      return urteilEu(Z('Ein Glücksrad auf dem Schulfest hat 10 gleich große Felder.', `${a === 1 ? '1 Feld bringt' : `${a} Felder bringen`} ${eu(A)}, ${b} Felder bringen ${eu(B)}, die anderen bringen 0 €.`, `Der Einsatz beträgt ${eu(e)}.`, `${k} sagt: „Im Durchschnitt gibt es (${A} € + ${B} € + 0 €) : 3. Der Erwartungswert ist also ${eu(falsch)}.“`, 'Beurteile die Aussage.'), falsch, E, `${a}⁄10 · ${A} + ${b}⁄10 · ${B} − ${zt(e)}`, EM, [[E + e, EO], [-E, SF]], hE); },
    () => { const fl = wahl([[['Kreis', 'Dreieck*', 'Kreis*', 'Quadrat', 'Dreieck'], ['Dreieck', 'Kreis*', 'Quadrat*', 'Kreis']], [['Kreis*', 'Dreieck', 'Quadrat', 'Kreis'], ['Kreis', 'Dreieck*', 'Dreieck', 'Quadrat*', 'Kreis*', 'Dreieck']], [['Kreis', 'Kreis*', 'Dreieck', 'Quadrat*'], ['Dreieck*', 'Kreis', 'Dreieck', 'Quadrat', 'Kreis*']]]), b = kreisel(...fl), n = kombis(b).length, g = kombis(b).filter(([x, y]) => x.zeigt === y.zeigt).length;
      const [A, e] = suche(() => [wahl([2, 3, 4, 5, 6, 8, 10]), wahl([1, 1.5, 2, 2.5])], ([x, y]) => cent((g * x) / n - y) && Math.abs((g * x) / n - y) > 1e-9 && x > y), E = (g * A) / n - e;
      return Eu(Z('Auf dem Schulfest werden zwei Kreisel gedreht.', `Bei zwei gleichen Symbolen beträgt der Gewinn ${eu(A)}.`, `Der Einsatz beträgt ${eu(e)}.`, 'Bestimme den Erwartungswert für den Spieler.'), E, [[E + e, EO], [A / 2 - e, EM], [-E, SF]], hE, { bild: b, nachweis: [ERW([{ kreisel: { symbolGleich: true } }], [A], e)] }); },
    () => { const [a, A, B, e] = wahl([[{ R: 3, B: 2 }, 2, 5, 1], [{ R: 3, B: 2 }, 3, 6, 2], [{ R: 4, B: 2 }, 2, 6, 1], [{ R: 2, B: 3 }, 5, 3, 1.5], [{ R: 3, B: 3 }, 4, 4, 1.5]]), E = wert(pZieh(a, ['R', 'R'], false)) * A + wert(pZieh(a, ['B', 'B'], false)) * B - e;
      return luecken(heft('Zeichne das Baumdiagramm für zwei Kugeln und lege einen Gewinnplan mit Wahrscheinlichkeiten an.', 'Die Klasse plant ein Spiel für das Schulfest.', `In einem Beutel liegen ${kugelText(a)} Kugeln, zwei werden gleichzeitig gezogen.`, `Gewinn bei zwei roten Kugeln: ${eu(A)}. Gewinn bei zwei blauen Kugeln: ${eu(B)}. Einsatz: ${eu(e)}.`, 'Begründe im Heft, ob sich das Spiel für den Spieler lohnt.', 'Kontrollwert: Der Erwartungswert ist {{a}} €.'), { a: gl(E, [[E + e, EO], [-E, SF]]) }, hE,
        { nachweis: [ERW([{ ziehen: [['R', 'R']] }, { ziehen: [['B', 'B']] }], [A, B], e, { kugeln: a, zurueck: false, luecke: 'a' })] }); },
  ]);

  // ================= W2: faires Spiel =================
  const h2F = H('F', 'Ein Spiel ist fair, wenn beide die gleiche Wahrscheinlichkeit haben zu gewinnen.', 'Glücksrad mit 3 roten und 3 blauen Feldern: Rot 3⁄6, Blau 3⁄6. Das Spiel ist fair.', 'Bestimme für beide die Wahrscheinlichkeit zu gewinnen. Vergleiche die beiden Brüche.');
  S(W2, 'F', [
    () => { const [k1, k2] = zweiKinder(), [r, b] = wahl([[3, 3], [2, 4], [4, 4], [5, 3], [2, 2], [3, 5], [4, 2]]), n = r + b;
      return fairChance([`Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: b })}.`, `${k1} gewinnt bei Rot und ${k2} gewinnt bei Blau.`], [r, n], [b, n], k1, k2, h2F, { bild: farbrad({ R: r, B: b }) }); },
    () => { const r = zz(1, 3), b = r + zz(1, 4), [k1, k2] = zweiKinder();
      return Nz(Z(`In einem Beutel liegen ${kugelText({ R: r, B: b })} Kugeln.`, `${k1} gewinnt bei Rot und ${k2} gewinnt bei Blau.`, 'Bestimme, wie viele rote Kugeln für ein faires Spiel dazukommen müssen.'), b - r, [[b, SF], [r + b, SF], [b - r + 1, SS]], h2F, { bild: beutel({ R: r, B: b }), nachweis: [WERT(`${b} − ${r}`)] }); },
    () => { const [k1, k2] = zweiKinder(), [t, g] = wahl([['einer geraden Zahl', 3], ['einer Zahl größer als 4', 2], ['einer Zahl kleiner als 4', 3], ['einer 6', 1], ['einer Zahl größer als 2', 4]]);
      return fairChance(['Ein Würfel wird geworfen.', `${k1} gewinnt bei ${t}.`, `${k2} gewinnt bei allen anderen Zahlen.`], [g, 6], [6 - g, 6], k1, k2, h2F, { bild: WUERFEL }); },
    () => { const [r, b, m] = wahl([[1, 3, 1], [1, 3, 2], [2, 6, 1], [1, 4, 1], [2, 4, 1], [1, 2, 3], [2, 4, 2]]), n = r + b, x = (b * m) / r, [k1, k2] = zweiKinder();
      return Nz(Z(`Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: b })}.`, `${k2} bekommt bei Blau ${m === 1 ? '1 Punkt' : `${m} Punkte`}.`, `${k1} bekommt nur bei Rot Punkte.`, 'Im Durchschnitt sollen beide gleich viele Punkte bekommen.', 'Bestimme die Punkte für Rot.'), x, [[m, SF], [b, SS], [x + 1, SS]], h2F,
        { bild: farbrad({ R: r, B: b }), nachweis: [RG(`${b}⁄${n} · ${m} = ${r}⁄${n} · ${x}`, `${b * m} : ${r} = ${x}`)] }); },
    () => { const [k1, k2] = zweiKinder(), [t, g] = wahl([['einer geraden Augensumme', 18], ['einem Pasch', 6], ['einer Augensumme kleiner als 7', 15], ['einer ungeraden Augensumme', 18], ['einer Augensumme größer als 6', 21]]);
      return fairChance(['Zwei Würfel werden geworfen.', 'Die Tabelle zeigt alle Augensummen.', `${k1} gewinnt bei ${t}.`, `${k2} gewinnt bei allen anderen Feldern.`], q(g, 36), q(36 - g, 36), k1, k2, h2F, { bild: tab2() }); },
    () => { const [k1, k2] = zweiKinder(), [t, a] = wahl([['zwei gleichen Seiten', [1, 2]], ['zweimal Kopf', [1, 4]], ['mindestens einmal Zahl', [3, 4]]]);
      return fairChance(['Eine Münze wird zweimal geworfen.', `${k1} gewinnt bei ${t}.`, `${k2} gewinnt bei allen anderen Pfaden.`], a, [a[1] - a[0], a[1]], k1, k2, h2F, { bild: baumMit([['K', '1⁄2'], ['Z', '1⁄2']], 2) }); },
  ]);

  const h2G = H('G', 'Ein Spiel mit Einsatz ist fair, wenn der Erwartungswert 0 € ist. Dann ist der Einsatz so groß wie die Auszahlung im Durchschnitt.', ['P(Rot) = 1⁄5, Auszahlung 10 €: Im Durchschnitt 1⁄5 · 10 € = 2 €. Der faire Einsatz ist 2 €.', 'Einsatz 1 €, P(Rot) = 1⁄4: Fair ist die Auszahlung 4 €, denn 1⁄4 · 4 € = 1 €.'], 'Rechne die Auszahlung im Durchschnitt. Vergleiche sie mit dem Einsatz.');
  S(W2, 'G', [
    () => { const s = radSpiel();
      return fairUrteil([wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, `Der Einsatz beträgt ${eu(s.e)}.`], s.E, s.e, [ERW([`${s.r}⁄${s.n}`], [s.A], s.e, { urteil: true })], h2G, { bild: radBild(s) }); },
    () => { const s = radSpiel();
      return Eu(Z(wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, 'Bestimme den Einsatz, bei dem das Spiel fair ist.'), s.avg, [[s.A, EM], [s.A / 2, EM], [s.A - s.avg, SF]], h2G, { bild: radBild(s), nachweis: [ERW([`${s.r}⁄${s.n}`], [s.A], '?', { soll: '0' })] }); },
    () => { const [n, r, e] = wahl([[4, 1, 2], [5, 1, 1], [8, 2, 1.5], [10, 2, 1], [5, 2, 2], [8, 1, 0.5], [10, 4, 2]]), x = (e * n) / r;
      return Eu(Z(wahl(STAND), `Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: n - r })}.`, `Der Einsatz beträgt ${eu(e)}, nur bei Rot gibt es eine Auszahlung.`, 'Bestimme die Auszahlung, bei der das Spiel fair ist.'), x, [[e, SS], [(e * r) / n, SF], [e * n, SS]], h2G, { bild: farbrad({ R: r, B: n - r }), nachweis: [ERW([`${r}⁄${n}`], ['?'], e, { soll: '0' })] }); },
    () => { const s = radSpiel();
      return luecken(Z(wahl(STAND), radText(s), `Bei Rot beträgt die Auszahlung ${eu(s.A)}.`, 'Ergänze.', `Auszahlung im Durchschnitt: ${s.r}⁄${s.n} · ${s.A} € = {{a}} €`, 'Fairer Einsatz: {{b}} €'), { a: gl(s.avg, [[s.A, EM]]), b: gl(s.avg, [[s.A, EM], [s.A - s.avg, SF]]) }, h2G,
        { bild: radBild(s), nachweis: [RG(`${s.r}⁄${s.n} · ${s.A} = {{a}}`), ERW([`${s.r}⁄${s.n}`], [s.A], '?', { soll: '0', luecke: 'b' })] }); },
    () => { const [n, k, A, k2, B] = wahl([[100, 10, 5, 30, 1], [100, 5, 10, 20, 1], [200, 10, 10, 40, 2], [50, 5, 4, 10, 1], [200, 20, 5, 60, 1], [100, 4, 10, 20, 2]]), avg = (k * A + k2 * B) / n;
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${n} Lose.`, 'Bestimme den Preis für ein Los, bei dem die Tombola fair ist.'), avg, [[(A + B) / 2, EM], [A + B, EM], [(k * A) / n, SS]], h2G, { daten: daten(['Los', 'Anzahl', 'Auszahlung'], [['Hauptgewinn', String(k), eu(A)], ['Trostpreis', String(k2), eu(B)]]), nachweis: [ERW([`${k}⁄${n}`, `${k2}⁄${n}`], [A, B], '?', { soll: '0' })] }); },
    () => { const k = kind(), [n, A, e] = wahl([[10, 1.5, 1], [8, 3, 2], [6, 1.5, 1], [4, 3, 2], [10, 2.5, 1.5]]), E = A / 2 - e;
      return aw(Z(wahl(STAND), `Das Glücksrad hat ${n} gleich große Felder: ${feldText({ R: n / 2, B: n / 2 })}.`, `Bei Rot beträgt die Auszahlung ${eu(A)}.`, `Der Einsatz beträgt ${eu(e)}.`, `${k} sagt: „Die Hälfte der Felder gewinnt, also ist das Spiel fair.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Der Erwartungswert ist ${eu(E)}: Der Spieler verliert auf lange Sicht.`, true), opt('Stimmt.', false, FG), opt(`Stimmt nicht. Der Erwartungswert ist ${eu(A / 2)}: Der Spieler gewinnt auf lange Sicht.`, false, EO)], h2G, { bild: farbrad({ R: n / 2, B: n / 2 }), nachweis: [ERW(['1⁄2'], [A], e, { nennt: true })] }); },
  ]);

  const h2M = H('M', 'Fair heißt: Erwartungswert 0 €. Soll dem Veranstalter im Durchschnitt ein Betrag bleiben, ist der Einsatz um diesen Betrag höher als die Auszahlung im Durchschnitt.', 'Rechne zuerst die Auszahlung im Durchschnitt. Stelle dann eine Gleichung für den Einsatz oder die gesuchte Auszahlung auf.');
  S(W2, 'M', [
    () => { const t = wahl(LOSE), avg = losAvg(t), spende = wahl([0.5, 1, 0.4].filter((x) => cent(avg + x)));
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${t[0]} Lose, die anderen Lose sind Nieten.`, `Dem Veranstalter sollen im Durchschnitt ${eu(spende)} pro Los bleiben.`, 'Bestimme den Preis für ein Los.'), avg + spende, [[avg, SS], [avg - spende, SF], [spende, SS]], h2M, { daten: losPlan(t), nachweis: [ERW(losP(t), losX(t), '?', { sicht: 'veranstalter', soll: zt(spende) })] }); },
    () => { const sp = wahl(WUERFELSPIELE), avg = wAvg(sp);
      return Eu(Z('Auf dem Schulfest wird mit zwei Würfeln um Spielgeld gewürfelt.', 'Bestimme den Einsatz, bei dem das Spiel fair ist.'), avg, [[summe(sp.map(([, , A]) => A)) / 2, EM], [summe(sp.map(([, , A]) => A)), EM], [(felder(sp[0][0]).length * sp[0][2]) / 36, SS]], h2M, { daten: plan(sp.map(([, t, A]) => [t, eu(A)])), nachweis: [ERW(sp.map(([r]) => ({ felder: r })), sp.map(([, , A]) => A), '?', { tabelle: WT, soll: '0' })] }); },
    () => { const [n, k, B, e, x] = wahl([[100, 10, 5, 1, 50], [200, 20, 5, 1, 100], [100, 20, 2, 1, 60], [50, 5, 4, 1, 30], [200, 40, 5, 2, 200], [100, 30, 2, 1.5, 90]]);
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${n} Lose: 1 Hauptgewinn, ${k} Trostpreise zu je ${eu(B)} und Nieten.`, `Ein Los kostet ${eu(e)}.`, 'Bestimme die Auszahlung für den Hauptgewinn, bei der die Tombola fair ist.'), x, [[n * e, SS], [x / n, SF], [k * B, SF]], h2M, { nachweis: [ERW([`1⁄${n}`, `${k}⁄${n}`], ['?', B], e, { soll: '0' })] }); },
    () => { const [z, n, A, B] = wahl([[1, 4, 4, 6], [1, 5, 5, 10], [3, 8, 2, 4], [1, 10, 10, 15], [2, 5, 3, 5], [1, 8, 4, 8]]), d = (z * (B - A)) / n;
      return Eu(Z(`An einem Glücksrad auf dem Schulfest gilt P(Rot) = ${bt(z, n)}.`, `Die Auszahlung bei Rot wird von ${eu(A)} auf ${eu(B)} erhöht.`, 'Der Einsatz bleibt gleich.', 'Bestimme, um wie viel Euro der Erwartungswert für den Spieler steigt.'), d, [[B - A, EM], [(z * B) / n, SS], [(z * A) / n, SS]], h2M, { nachweis: [WERT(`${z}⁄${n} · (${B} − ${A})`)] }); },
    () => { const [a, e] = wahl([[{ R: 2, B: 3 }, 1], [{ R: 2, B: 3 }, 0.5], [{ R: 3, B: 2 }, 1.5], [{ R: 2, B: 4 }, 1], [{ R: 3, B: 3 }, 1], [{ R: 2, B: 2 }, 0.5]]), p = wert(pZieh(a, ['R', 'R'], false)), x = Math.round((e / p) * 100) / 100;
      return Eu(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Der Spieler zieht zwei Kugeln nacheinander ohne Zurücklegen.', `Der Einsatz beträgt ${eu(e)} Spielgeld, nur bei zwei roten Kugeln gibt es eine Auszahlung.`, 'Bestimme die Auszahlung, bei der das Spiel fair ist.'), x, [[e, SS], [(e * (a.R + a.B) ** 2) / (a.R * a.R), SF], [e * (a.R + a.B), SS]], h2M, { bild: beutel(a), nachweis: [ERW([{ ziehen: [['R', 'R']] }], ['?'], e, { soll: '0', kugeln: a, zurueck: false })] }); },
    () => { const [t, A, B, e] = wahl([[[['R', 90], ['B', 120], ['G', 150]], 4, 1.5, 1.5], [[['R', 60], ['B', 90], ['G', 210]], 6, 2, 2], [[['R', 45], ['B', 135], ['G', 180]], 8, 4, 2.5], [[['R', 72], ['B', 108], ['G', 180]], 5, 2.5, 2], [[['R', 120], ['B', 60], ['G', 180]], 3, 3, 1.5], [[['R', 90], ['B', 90], ['G', 180]], 4, 2, 1]]), E = (t[0][1] * A + t[1][1] * B) / 360 - e;
      return fairUrteil([wahl(STAND), `Die Winkel sind: ${t.map(([f, w]) => `${FARBNAME[f]} ${w}°`).join(', ')}.`, `Der Einsatz beträgt ${eu(e)}.`], E, e, [ERW([`${t[0][1]}⁄360`, `${t[1][1]}⁄360`], [A, B], e, { urteil: true })], h2M, { bild: winkelrad(t), daten: plan([['Rot', eu(A)], ['Blau', eu(B)], ['Grün', eu(0)]]) }); },
  ]);

  const h2E = H('E', 'Ändert sich eine Regel, ändern sich die Wahrscheinlichkeiten im Gewinnplan. Rechne den Erwartungswert vorher und nachher und vergleiche.');
  S(W2, 'E', [
    () => { const r = wahl(RUBBEL), neu = r.zehner.map((z) => (z === r.weg ? r.neu : z)), alt = rubbelE(r), E = rubbelE(r, neu), steigt = E > alt;
      if (!cent(alt) || !cent(E) || Math.abs(E) < 1e-9 || Math.abs(E - alt) < 1e-9) throw new Error('Rubbellos geht nicht auf');
      const satz = (x, y) => `Der Erwartungswert ${y > x ? 'steigt' : 'sinkt'} von ${eu(x)} auf ${eu(y)}: Jetzt ${y < 0 ? 'verliert' : 'gewinnt'} der Spieler auf lange Sicht.`;
      return aw(Z(...rubbelText(r), `Ein Los kostet ${eu(r.e)}.`, `Auf dem Zehnerstreifen wird die Ziffer ${r.weg} durch die Ziffer ${r.neu} ersetzt.`, 'Beurteile, wie sich die Änderung für den Spieler auswirkt.'),
        [opt(satz(alt, E), true), opt(satz(E, alt), false, SF), opt(`Der Erwartungswert bleibt bei ${eu(alt)}, denn es gibt weiter 16 Zahlen.`, false, LI), opt(`Der Erwartungswert ${steigt ? 'steigt' : 'sinkt'} von ${eu(alt + r.e)} auf ${eu(E + r.e)}: Der Spieler gewinnt immer.`, false, EO)], h2E,
        { daten: rubbelPlan(r), nachweis: [ERW([{ felder: { groesser: r.g } }, { felder: { gleich: r.zahl } }], r.x, r.e, { tabelle: { links: r.zehner, oben: r.einer, zeichen: 'zahl' }, nennt: true }), ERW([{ felder: { groesser: r.g } }, { felder: { gleich: r.zahl } }], r.x, r.e, { tabelle: { links: neu, oben: r.einer, zeichen: 'zahl' }, nennt: true })] }); },
    () => { const [r, t, e] = wahl([[{ groesser: 9 }, 'Augensumme größer als 9', 1], [{ pasch: true }, 'Pasch', 0.5], [{ kleiner: 5 }, 'Augensumme kleiner als 5', 1.5], [{ gleich: 7 }, 'Augensumme 7', 2], [{ groesser: 10 }, 'Augensumme größer als 10', 0.5], [{ teilbar: 4 }, 'Augensumme durch 4 teilbar', 1.5]]), g = felder(r).length, x = (e * 36) / g;
      return Eu(Z('Zwei Würfel werden geworfen.', `Der Einsatz beträgt ${eu(e)} Spielgeld.`, `Nur beim Ereignis „${t}“ gibt es einen Gewinn.`, 'Bestimme den Gewinn, bei dem das Spiel fair ist.'), x, [[e * g, SF], [e * 36, SS], [(e * 11) / 1, LI]], h2E, { nachweis: [ERW([{ felder: r }], ['?'], e, { tabelle: WT, soll: '0' })] }); },
    () => { const [A, richtig, falsch] = wahl([[2.4, ['Augensumme kleiner als 7', { kleiner: 7 }], ['gerade Augensumme', 'Pasch', 'Augensumme 7', 'Augensumme größer als 5']], [2, ['gerade Augensumme', { gerade: true }], ['Pasch', 'Augensumme kleiner als 7', 'Augensumme 7', 'Augensumme größer als 5']], [3, ['Augensumme durch 3 teilbar', { teilbar: 3 }], ['gerade Augensumme', 'Pasch', 'Augensumme kleiner als 7', 'Augensumme 3']], [3.6, ['Augensumme größer als 8', { groesser: 8 }], ['gerade Augensumme', 'Pasch', 'Augensumme 8', 'Augensumme kleiner als 7']]]), f = mische(falsch).slice(0, 4);
      return aw(Z('Zwei Würfel werden geworfen.', `Der Einsatz beträgt 1 € Spielgeld, bei einem Ereignis A beträgt der Gewinn ${eu(A)}.`, 'Kreuze das Ereignis A an, bei dem das Spiel fair ist.'), [opt(richtig[0], true), ...f.map((t, i) => opt(t, false, i % 2 ? FG : SF))], h2E, { nachweis: [ERW([{ felder: richtig[1] }], [A], 1, { tabelle: WT, soll: '0' }), FREI('Das Spiel ist fair, wenn P(A) · Gewinn = Einsatz gilt.')] }); },
    () => { const t = wahl(LOSE.filter((x) => cent(losAvg(x) / 0.8))), avg = losAvg(t), e = avg / 0.8;
      return Eu(Z(wahl(TOMBOLA), `Es gibt ${t[0]} Lose, die anderen Lose sind Nieten.`, 'Dem Veranstalter sollen 20 % der Einnahmen bleiben.', 'Bestimme den Preis für ein Los.'), e, [[avg * 1.2, SF], [avg, SS], [avg * 0.8, SF]], h2E, { daten: losPlan(t), nachweis: [RG(`${t[1].map(([k, A]) => `${k}⁄${t[0]} · ${A}`).join(' + ')} = ${zt(avg)}`, `${zt(avg)} : 0,8 = ${zt(e)}`)] }); },
    () => { const t = wahl(LOSE), avg = losAvg(t), e = t[2], d = Math.round((e - avg) * 100) / 100, ziel = wahl([90, 180, 270, 450]), n = ziel / d;
      if (!Number.isInteger(n)) return null;
      return Nz(Z(wahl(TOMBOLA), `Es gibt ${t[0]} Lose zu je ${eu(e)}, die anderen Lose sind Nieten.`, 'Die Tombola wird mit dem gleichen Gewinnplan mehrmals wiederholt.', `Bestimme, nach wie vielen Losen dem Veranstalter im Durchschnitt ${ziel} € bleiben.`), n, [[ziel / e, EO], [ziel, SS], [ziel / avg, SF]].map(([x, f]) => [Math.round(x), f]), h2E, { daten: losPlan(t), nachweis: [ERW(losP(t), losX(t), e, { sicht: 'veranstalter', soll: zt(d) }), WERT(`${ziel} : ${zt(d)}`)] }); },
    () => { const l = mische([['Bei einem fairen Spiel mit Einsatz ist der Erwartungswert 0 €.', true], ['Ein Spiel mit Einsatz ist fair, wenn die Hälfte der Felder gewinnt.', false, FG], ['Ist der Erwartungswert negativ, verliert der Spieler bei jedem einzelnen Spiel.', false, SF], ['Wird der Einsatz erhöht, sinkt der Erwartungswert für den Spieler.', true], ['Verliert der Spieler im Durchschnitt 0,50 €, bleiben dem Veranstalter im Durchschnitt 0,50 €.', true]]).slice(0, 4);
      return aussagen(Z('Prüfe die Aussagen über Spiele mit Einsatz.', AUFTRAG_AUSSAGEN(l)), l, h2E); },
  ]);
}
