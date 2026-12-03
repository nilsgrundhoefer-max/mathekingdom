// Aufgaben zu 9.8.3 „Gegenereignis“ (N1, N2) nach ADR 0085. Das Unterkapitel ist Pflicht ab M und hat Aufgaben auf allen Stufen.
// N1: das Gegenereignis formulieren und seine Wahrscheinlichkeit mit 1 − P(A) berechnen.
// N2: „mindestens einmal“ über das Gegenereignis „keinmal“ berechnen.
// F und G: eine Stufe, bei N2 ein fertiger zweistufiger Baum. M: zwei bis drei Stufen, Ā, Dezimalzahl und Prozent mit Taschenrechner.
// E: vier und mehr Stufen mit Taschenrechner, gerundet, die Fehlvorstellung „n · p“ widerlegen. Keine Frage nach der nötigen Anzahl Würfe.

import { S, H, Z, zz, wahl, mische, kind, luecken, zuordnen, lk, opt, aw, aussagen, AUFTRAG_AUSSAGEN, L1, TR, n2t, Br, Dz, Rd, Nz,
  WERT, PFAD, PZAHL, RG, FREI, AUSSAGEN, urteilT, baumMit, mal, eins, q, qt, bt, wert, pz, hoch,
  GF, NP, SF, SS, GU, PD } from './9-8-gemeinsam.mjs';

const N1 = '9.8.3-N1', N2 = '9.8.3-N2';
const WUERFEL = { art: 'wuerfel', flaechen: ['1', '2', '3', '4', '5', '6'] };
const MUENZE2 = [['K', [1, 2]], ['Z', [1, 2]]];

export function gegen9() {
  // ================= N1: Gegenereignis =================
  const hN1F = H('F', 'Das Gegenereignis sind alle anderen Ergebnisse. Seine Wahrscheinlichkeit ist 1 minus die Wahrscheinlichkeit des Ereignisses.', 'Eine 6: 1⁄6. Keine 6: 1 − 1⁄6 = 5⁄6.', 'Schreibe 1 als Bruch mit demselben Nenner. Ziehe dann ab.');
  S(N1, 'F', [
    () => aw(Z('Ein Würfel wird geworfen.', 'Das Ereignis heißt „eine 6“.', 'Was ist das Gegenereignis?'), [opt('keine 6', true), opt('eine 1', false, GF), opt('eine gerade Zahl', false, GF)], hN1F,
      { bild: WUERFEL, nachweis: [{ art: 'gegen', alle: ['1', '2', '3', '4', '5', '6'], a: ['6'], richtig: 'keine 6' }] }),
    () => { const k = wahl([1, 3, 5]);
      return Br(Z('Ein Glücksrad hat 8 gleich große Felder.', `${k === 1 ? '1 Feld ist' : `${k} Felder sind`} rot.`, 'Die Wahrscheinlichkeit für Rot ist ' + bt(k, 8) + '.', 'Bestimme die Wahrscheinlichkeit für „nicht Rot“.'), q(8 - k, 8), [[[k, 8], SF], [[8 - k, k], GU]], hN1F,
        { bild: { art: 'gluecksrad', felder: mische([...Array(k).fill('rot'), ...Array(8 - k).fill('blau')]).map((name) => ({ name })) }, nachweis: [WERT(`1 − ${k}⁄8`)] }); },
    () => luecken(Z('Ein Würfel wird geworfen.', 'Die Wahrscheinlichkeit für eine 6 ist 1⁄6.', 'Ergänze.', 'Die Wahrscheinlichkeit für keine 6 ist 1 − 1⁄6 = {{a}}⁄6.'), { a: lk(5, [[1, SF]]) }, hN1F,
      { bild: WUERFEL, nachweis: [RG('1 − 1⁄6 = {{a}}⁄6')] }),
    () => { const [r, b, g] = mische([2, 3, 4]).concat([]).slice(0, 3), n = r + b + g;
      return Br(Z(`In einem Beutel liegen ${r} rote, ${b} blaue und ${g} grüne Kugeln.`, 'Eine Kugel wird gezogen.', 'Bestimme die Wahrscheinlichkeit für „nicht Blau“.'), q(n - b, n), [[[b, n], SF], [[n - b, b], GU]], hN1F,
        { bild: { art: 'urne', gefaess: 'Beutel', kugeln: [...Array(r).fill('rot'), ...Array(b).fill('blau'), ...Array(g).fill('grün')] }, nachweis: [WERT(`1 − ${b}⁄${n}`)] }); },
    () => zuordnen(Z('Ein Würfel wird geworfen.', 'Ordne jedem Ereignis sein Gegenereignis zu.'), mische([['gerade Zahl', 'ungerade Zahl'], ['eine 6', 'keine 6'], ['kleiner als 3', 'mindestens 3']]).slice(0, 3), hN1F,
      { bild: WUERFEL, nachweis: [{ art: 'gegenpaare', alle: ['1', '2', '3', '4', '5', '6'] }] }),
    () => { const g = wahl([6, 7]);
      return Br(Z('Ein Glücksrad hat 8 gleich große Felder mit den Zahlen 1 bis 8.', `Bestimme die Wahrscheinlichkeit für „keine Zahl größer als ${g}“.`), q(g, 8), [[[8 - g, 8], SF], [[g, 8 - g], GU]], hN1F,
        { bild: { art: 'gluecksrad', felder: Array.from({ length: 8 }, (_, i) => ({ name: String(i + 1) })) }, nachweis: [WERT(`1 − ${8 - g}⁄8`)] }); },
  ]);

  const hN1G = H('G', 'Ereignis und Gegenereignis zusammen sind sicher: P(A) + P(Gegenereignis) = 1.', 'P(A) = 3⁄10. Gegenereignis: 1 − 3⁄10 = 7⁄10.', 'Formuliere zuerst, welche Ergebnisse übrig bleiben. Rechne dann 1 minus P(A).');
  S(N1, 'G', [
    () => aw(Z('Ein Würfel wird geworfen.', 'Das Ereignis A heißt „mindestens 3“.', 'Was ist das Gegenereignis?'), [opt('höchstens 2', true), opt('höchstens 3', false, GF), opt('genau 3', false, GF)], hN1G,
      { bild: WUERFEL, nachweis: [{ art: 'gegen', alle: ['1', '2', '3', '4', '5', '6'], a: ['3', '4', '5', '6'], richtig: 'höchstens 2' }] }),
    () => { const [z, n] = wahl([[3, 10], [2, 7], [5, 12], [4, 9], [7, 20]]);
      return Br(Z(`Für ein Ereignis A gilt P(A) = ${bt(z, n)}.`, 'Bestimme die Wahrscheinlichkeit des Gegenereignisses.'), q(n - z, n), [[[z, n], SF], [[n - z, z], GU]], hN1G, { nachweis: [WERT(`1 − ${z}⁄${n}`)] }); },
    () => { const [n, g] = wahl([[200, 15], [300, 45], [120, 18], [400, 60]]);
      return Br(Z(`In einer Lostrommel liegen ${n} Lose.`, `${g} Lose sind Gewinne.`, 'Die anderen Lose sind Nieten.', 'Bestimme die Wahrscheinlichkeit für eine Niete.', 'Kürze vollständig.'), q(n - g, n), [[q(g, n), SF], [q(n - g, g), GU]], hN1G, { nachweis: [WERT(`1 − ${g}⁄${n}`)] }); },
    () => { const [k, n] = wahl([[2, 5], [3, 8], [4, 7], [5, 9]]);
      return luecken(Z(`Ein Glücksrad hat ${n} gleich große Felder, davon ${k} rote.`, `P(Rot) = ${bt(k, n)}`, `P(nicht Rot) = 1 − ${bt(k, n)} = {{a}}⁄${n}`), { a: lk(n - k, [[k, SF]]) }, hN1G,
        { bild: { art: 'gluecksrad', felder: mische([...Array(k).fill('rot'), ...Array(n - k).fill('blau')]).map((name) => ({ name })) }, nachweis: [RG(`1 − ${bt(k, n)} = {{a}}⁄${n}`)] }); },
    () => zuordnen(Z('Eine Münze wird zweimal geworfen.', 'Ordne jedem Ereignis sein Gegenereignis zu.'), [['zweimal Kopf', 'mindestens einmal Zahl'], ['keinmal Kopf', 'mindestens einmal Kopf'], ['genau einmal Kopf', 'zweimal das Gleiche']], hN1G,
      { nachweis: [{ art: 'gegenpaare', namen: ['K', 'Z'], stufen: 2 }] }),
    () => { const k = kind();
      return aw(Z('Ein Würfel wird geworfen.', `${k} sagt: „Das Gegenereignis zu ‚gerade Zahl‘ ist ‚eine 1‘.“`, 'Beurteile die Aussage.'), [opt('Stimmt nicht. Das Gegenereignis ist „ungerade Zahl“.', true), opt('Stimmt.', false, GF), opt('Stimmt nicht. Das Gegenereignis ist „keine 2“.', false, GF)], hN1G,
        { bild: WUERFEL, nachweis: [{ art: 'gegen', alle: ['1', '2', '3', '4', '5', '6'], a: ['2', '4', '6'], richtig: 'ungerade Zahl' }] }); },
  ]);

  const hN1M = H('M', 'Ā ist das Gegenereignis von A: alle Ergebnisse, die nicht zu A gehören. P(Ā) = 1 − P(A).', 'Prüfe: Jedes Ergebnis gehört entweder zu A oder zu Ā.');
  S(N1, 'M', [
    () => { const p = wahl([0.35, 0.12, 0.48, 0.07, 0.62]);
      return Dz(Z(`Für ein Ereignis A gilt P(A) = ${n2t(p)}.`, 'Bestimme P(Ā).'), 1 - p, [[p, SF], [1 + p, SF]], hN1M, { nachweis: [WERT(`1 − ${n2t(p)}`, null, { als: 'dezimal' })] }); },
    () => { const p = wahl([30, 15, 45, 65, 80]);
      return Dz(Z(`Der Wetterbericht sagt für morgen ${p} % Regen voraus.`, 'Wie groß ist die Wahrscheinlichkeit, dass es nicht regnet?'), 100 - p, [[p, SF], [(100 - p) / 100, PD]], hN1M, { nachweis: [WERT(`100 % − ${p} %`, null, { als: 'prozent' })] }, '%'); },
    () => aw(Z('Eine Münze wird zweimal geworfen.', 'A heißt „mindestens einmal Kopf“.', 'Was ist Ā?'), [opt('zweimal Zahl', true), opt('höchstens einmal Kopf', false, GF), opt('genau einmal Zahl', false, GF), opt('zweimal Kopf', false, GF)], hN1M,
      { nachweis: [{ art: 'gegen', namen: ['K', 'Z'], stufen: 2, a: { mindestens: ['K', 1] }, richtig: { genau: ['Z', 2] } }] }),
    () => Br(Z('Zwei Würfel werden geworfen.', 'Ein Pasch heißt: Beide Würfel zeigen dieselbe Zahl.', 'Bestimme die Wahrscheinlichkeit für „kein Pasch“.'), [5, 6], [[[1, 6], SF], [[5, 36], SF], [[30, 6], GU]], hN1M, { nachweis: [WERT('1 − 6⁄36')] }),
    () => { const liste = [['P(A) + P(Ā) = 1', true], ['Ist P(A) = 0,3, dann ist P(Ā) = 0,7.', true], ['Das Gegenereignis von „höchstens 2“ ist „mindestens 2“.', false, GF], ['P(Ā) ist immer kleiner als P(A).', false, SF]];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hN1M, { nachweis: [RG('1 − 0,3 = 0,7')] }); },
    () => { const w = wahl([90, 135, 45, 150]);
      return Dz(Z(`Ein Glücksrad hat ein rotes Feld mit ${w}°.`, 'Der Rest ist blau.', 'Bestimme P(nicht Rot) als Dezimalzahl.'), 1 - w / 360, [[w / 360, SF], [(360 - w) / 100, PD]], hN1M,
        { bild: { art: 'gluecksrad', felder: [{ name: 'rot', winkel: w }, { name: 'blau', winkel: 360 - w }] }, nachweis: [WERT(`1 − ${w} : 360`, null, { als: 'dezimal' })] }); },
  ]);

  const hN1E = H('E', 'Wenn das Ereignis viele Ergebnisse hat, ist das Gegenereignis oft kürzer. Rechne P(A) = 1 − P(Ā).');
  S(N1, 'E', [
    () => { const g = wahl([3, 4]), aus = g === 3 ? 1 : 3;
      return Br(Z('Zwei Würfel werden geworfen.', `Bestimme die Wahrscheinlichkeit für die Augensumme mindestens ${g}.`), q(36 - aus, 36), [[q(aus, 36), SF], [q(36 - aus, aus), GU]], hN1E, { nachweis: [WERT(`1 − ${aus}⁄36`)] }); },
    () => aw(Z('Beim Würfeln ist A = {2; 3; 5}.', 'Wähle Ā.'), [opt('{1; 4; 6}', true), opt('{1; 2; 3; 4; 5; 6}', false, SF), opt('{4; 6}', false, GF), opt('{1; 4}', false, GF)], hN1E,
      { nachweis: [{ art: 'gegen', alle: ['1', '2', '3', '4', '5', '6'], a: ['2', '3', '5'], richtig: '{1; 4; 6}' }] }),
    () => { const [r, b] = wahl([[90, 120], [60, 150], [120, 90], [45, 135]]), g = 360 - r - b;
      return Br(Z(`Ein Glücksrad hat ein rotes Feld mit ${r}°, ein blaues mit ${b}° und ein grünes mit ${g}°.`, 'Bestimme P(nicht Grün).'), q(r + b, 360), [[q(g, 360), SF], [q(r + b, g), GU]], hN1E,
        { bild: { art: 'gluecksrad', felder: [{ name: 'rot', winkel: r }, { name: 'blau', winkel: b }, { name: 'grün', winkel: g }] }, nachweis: [WERT(`1 − ${g}⁄360`)] }); },
    () => aw(Z('Zwei Würfel werden geworfen.', 'Gesucht ist P(Augensumme mindestens 3).', 'Warum rechnet man hier mit dem Gegenereignis?'),
      [opt('Nur ein Ergebnis gehört nicht dazu: (1|1). Also 1 − 1⁄36.', true), opt('Weil man das Ereignis nicht ausrechnen kann.', false, SF), opt('Das Gegenereignis ist „Augensumme höchstens 3“.', false, GF), opt('Weil die Wahrscheinlichkeit immer 1⁄2 ist.', false, SF)], hN1E,
      { nachweis: [RG('1 − 1⁄36 = 35⁄36')] }),
    () => { const [n, p] = wahl([[300, 85], [400, 90], [250, 80], [500, 96]]);
      return Nz(Z(`Auf dem Burgfest hat eine Losbude ${n} Lose.`, `Die Wahrscheinlichkeit für eine Niete ist ${p} %.`, 'Wie viele Gewinne gibt es?'), (n * (100 - p)) / 100, [[(n * p) / 100, SF], [100 - p, SS]], hN1E,
        { nachweis: [RG(`100 − ${p} = ${100 - p}`, `${n} · ${100 - p} : 100 = ${(n * (100 - p)) / 100}`)] }); },
    () => aw(Z('Ein Basketballer wirft dreimal auf den Korb.', 'A heißt „höchstens zwei Treffer“.', 'Was ist Ā?'), [opt('genau drei Treffer', true), opt('mindestens zwei Treffer', false, GF), opt('keinen Treffer', false, GF), opt('höchstens ein Treffer', false, GF)], hN1E,
      { nachweis: [{ art: 'gegen', namen: ['T', 'D'], stufen: 3, a: { hoechstens: ['T', 2] }, richtig: { genau: ['T', 3] } }] }),
  ]);

  // ================= N2: mindestens einmal =================
  const hN2F = H('F', '„Mindestens einmal“ ist das Gegenteil von „keinmal“. Rechne 1 minus die Wahrscheinlichkeit für keinmal.', 'Glücksrad mit 3 gleichen Feldern, mindestens einmal Rot: Keinmal Rot hat 4⁄9. 1 − 4⁄9 = 5⁄9.', 'Suche den Pfad für „keinmal“. Ziehe seine Wahrscheinlichkeit von 1 ab.');
  S(N2, 'F', [
    () => Br(Z('Eine Münze wird zweimal geworfen.', 'Der Pfad ZZ ist markiert.', 'Bestimme die Wahrscheinlichkeit für mindestens einmal Kopf.'), [3, 4], [[[1, 4], SF], [[1, 1], NP], [[1, 2], SS]], hN2F,
      { bild: { ...baumMit(MUENZE2, 2, { werte: { 'K-K': '1⁄4', 'K-Z': '1⁄4', 'Z-K': '1⁄4', 'Z-Z': '1⁄4' } }), markiert: ['Z-Z'] }, nachweis: [PFAD(['K-K', 'K-Z', 'Z-K'])] }),
    () => luecken(Z('Eine Münze wird zweimal geworfen.', 'Keinmal Kopf heißt: zweimal Zahl.', 'Rechne.', 'Mindestens einmal Kopf: 1 − 1⁄4 = {{a}}⁄4'), { a: lk(3, [[1, SF]]) }, hN2F,
      { bild: baumMit(MUENZE2, 2), nachweis: [RG('1 − 1⁄4 = {{a}}⁄4'), PFAD(['K-K', 'K-Z', 'Z-K'], 'a', { nenner: 4 })] }),
    () => aw(Z('Eine Münze wird zweimal geworfen.', 'Das Ereignis heißt „mindestens einmal Kopf“.', 'Was ist das Gegenereignis?'), [opt('zweimal Zahl', true), opt('zweimal Kopf', false, GF), opt('genau einmal Kopf', false, GF)], hN2F,
      { bild: baumMit(MUENZE2, 2), nachweis: [{ art: 'gegen', namen: ['K', 'Z'], stufen: 2, a: { mindestens: ['K', 1] }, richtig: { genau: ['Z', 2] } }] }),
    () => Br(Z('Ein Glücksrad hat 3 gleich große Felder: 1 rotes und 2 blaue.', 'Es wird zweimal gedreht.', 'Bestimme die Wahrscheinlichkeit für mindestens einmal Rot.'), [5, 9], [[[4, 9], SF], [[2, 3], NP], [[1, 9], SS]], hN2F,
      { bild: { ...baumMit([['R', '1⁄3'], ['B', '2⁄3']], 2), markiert: ['B-B'] }, nachweis: [PFAD(['R-R', 'R-B', 'B-R'])] }),
    () => Nz(Z('Eine Münze wird zweimal geworfen.', 'Wie viele Pfade gehören zu „mindestens einmal Kopf“?'), 3, [[1, SF], [2, SS], [4, SF]], hN2F, { bild: baumMit(MUENZE2, 2), nachweis: [PZAHL(['K-K', 'K-Z', 'Z-K'])] }),
    () => Br(Z('Ein Glücksrad hat 4 gleich große Felder: 1 blaues und 3 rote.', 'Es wird zweimal gedreht.', 'Bestimme die Wahrscheinlichkeit für mindestens einmal Blau.'), [7, 16], [[[9, 16], SF], [[1, 2], NP], [[1, 16], SS]], hN2F,
      { bild: { ...baumMit([['B', '1⁄4'], ['R', '3⁄4']], 2), markiert: ['R-R'] }, nachweis: [PFAD(['B-B', 'B-R', 'R-B'])] }),
  ]);

  const hN2G = H('G', 'P(mindestens einmal) = 1 − P(keinmal). „Keinmal“ ist ein einziger Pfad.', 'Mindestens eine 6 bei zwei Würfen: 1 − 5⁄6 · 5⁄6 = 1 − 25⁄36 = 11⁄36.', 'Rechne zuerst P(keinmal) mit der Produktregel. Ziehe es von 1 ab.');
  S(N2, 'G', [
    () => { const [r, b] = wahl([[1, 3], [1, 4], [2, 3]]), n = r + b;
      return Br(Z(`In einem Beutel liegen ${r} ${r === 1 ? 'rote Kugel' : 'rote Kugeln'} und ${b} blaue Kugeln.`, 'Zwei Kugeln werden mit Zurücklegen gezogen.', 'Bestimme die Wahrscheinlichkeit für mindestens einmal Rot.'), eins(q(b * b, n * n)), [[q(b * b, n * n), SF], [q(2 * r, n), NP], [q(r * r, n * n), SS]], hN2G,
        { bild: { art: 'urne', gefaess: 'Beutel', kugeln: [...Array(r).fill('rot'), ...Array(b).fill('blau')] }, nachweis: [WERT(`1 − ${b}⁄${n} · ${b}⁄${n}`)] }); },
    () => { const [r, b] = wahl([[1, 3], [2, 2], [3, 1]]);
      return luecken(Z(`Ein Glücksrad hat 4 gleich große Felder: ${r} rote und ${b} blaue.`, 'Es wird zweimal gedreht.', `P(keinmal Rot) = ${b}⁄4 · ${b}⁄4 = {{a}}⁄16`, 'P(mindestens einmal Rot) = 1 − {{b}}⁄16 = {{c}}⁄16'), { a: b * b, b: b * b, c: lk(16 - b * b, [[b * b, SF]]) }, hN2G,
        { bild: { art: 'gluecksrad', felder: mische([...Array(r).fill('rot'), ...Array(b).fill('blau')]).map((name) => ({ name })) }, nachweis: [RG(`${b}⁄4 · ${b}⁄4 = {{a}}⁄16`, '1 − {{b}}⁄16 = {{c}}⁄16'), WERT(`${b}⁄4 · ${b}⁄4`, 'b', { nenner: 16 })] }); },
    () => Br(Z('Ein Würfel wird zweimal geworfen.', 'Bestimme die Wahrscheinlichkeit für mindestens eine 6.'), [11, 36], [[[1, 3], NP], [[25, 36], SF], [[1, 36], SS]], hN2G, { bild: WUERFEL, nachweis: [WERT('1 − 5⁄6 · 5⁄6')] }),
    () => aw(Z('Ein Würfel wird zweimal geworfen.', 'Welche Rechnung gehört zu „mindestens eine 6“?'), [opt('1 − 5⁄6 · 5⁄6', true), opt('1⁄6 + 1⁄6', false, NP), opt('1⁄6 · 1⁄6', false, SF)], hN2G, { nachweis: [WERT('1 − 5⁄6 · 5⁄6')] }),
    () => Br(Z('Ein Test hat 2 Fragen mit je 3 Antworten.', 'Genau eine Antwort ist jeweils richtig.', `${kind()} rät bei beiden Fragen.`, 'Bestimme die Wahrscheinlichkeit für mindestens eine richtige Antwort.'), [5, 9], [[[2, 3], NP], [[4, 9], SF], [[1, 9], SS]], hN2G, { nachweis: [WERT('1 − 2⁄3 · 2⁄3')] }),
    () => { const k = kind();
      return urteilT(Z('Ein Würfel wird zweimal geworfen.', `${k} rechnet: P(mindestens eine 6) = 1⁄6 + 1⁄6 = 1⁄3`, 'Beurteile die Rechnung.'), '1⁄3', '11⁄36', '1 − 5⁄6 · 5⁄6', NP, [['25⁄36', SF]], hN2G); },
  ]);

  const hN2M = H('M', 'P(mindestens einmal) = 1 − P(keinmal). P(keinmal) ist das Produkt der Wahrscheinlichkeiten für „nicht“ auf jeder Stufe.', 'Schreibe zuerst P(keinmal) als Produkt auf.');
  S(N2, 'M', [
    () => Br(Z('Ein Würfel wird dreimal geworfen.', 'Bestimme die Wahrscheinlichkeit für mindestens eine 6.'), [91, 216], [[[1, 2], NP], [[125, 216], SF], [[1, 216], SS]], hN2M, { nachweis: [WERT('1 − 5⁄6 · 5⁄6 · 5⁄6')] }),
    () => { const p = wahl([0.7, 0.8, 0.9]), d = Math.round((1 - p) * 10) / 10;
      const k = kind();
      return Dz(Z(`${k} trifft beim Elfmeter mit der Wahrscheinlichkeit ${n2t(p)}.`, `${k} schießt dreimal.`, 'Wie groß ist die Wahrscheinlichkeit für mindestens einen Treffer?', 'Gib das Ergebnis als Dezimalzahl an.'), 1 - d ** 3, [[d ** 3, SF], [3 * p, NP], [p ** 3, SS]], hN2M,
        { nachweis: [WERT(`1 − ${hoch(n2t(d), 3)}`, null, { als: 'dezimal' })] }); },
    () => { const r = wahl([20, 30, 40]);
      return Dz(Z(`An einer Ampel ist es mit ${r} % Wahrscheinlichkeit rot.`, 'Auf dem Weg kommen zwei solche Ampeln.', 'Wie groß ist die Wahrscheinlichkeit für mindestens eine rote Ampel?', 'Gib das Ergebnis in Prozent an.'), 100 - ((100 - r) * (100 - r)) / 100, [[2 * r, NP], [((100 - r) * (100 - r)) / 100, SF], [(r * r) / 100, SS]], hN2M,
        { nachweis: [WERT(`100 % − ${100 - r} % · ${100 - r} %`, null, { als: 'prozent' })] }, '%'); },
    () => { const p = wahl([0.6, 0.7, 0.8]), d = Math.round((1 - p) * 10) / 10, kein = Math.round(d ** 3 * 1000) / 1000;
      return TR(luecken(Z(`Ein Glücksrad zeigt Gold mit der Wahrscheinlichkeit ${n2t(p)}.`, 'Es wird dreimal gedreht.', `P(keinmal Gold) = ${n2t(d)} · ${n2t(d)} · ${n2t(d)} = {{a}}`, 'P(mindestens einmal Gold) = {{b}}'),
        { a: lk(L1(kein), [[L1(Math.round(3 * d * 10) / 10), SF]]), b: lk(L1(Math.round((1 - kein) * 1000) / 1000), [[L1(kein), SF], [L1(Math.round(p ** 3 * 1000) / 1000), SS]]) }, hN2M,
        { nachweis: [RG(`${n2t(d)} · ${n2t(d)} · ${n2t(d)} = {{a}}`), WERT(`1 − ${hoch(n2t(d), 3)}`, 'b', { als: 'dezimal' })] })); },
    () => { const p = wahl([5, 10, 2]);
      return Dz(Z(`Eine Maschine stellt mit ${p} % Wahrscheinlichkeit ein fehlerhaftes Teil her.`, 'Zwei Teile werden geprüft.', 'Wie groß ist die Wahrscheinlichkeit für mindestens ein fehlerhaftes Teil?', 'Gib das Ergebnis in Prozent an.'), 100 - ((100 - p) * (100 - p)) / 100, [[2 * p, NP], [(p * p) / 100, SS], [((100 - p) * (100 - p)) / 100, SF]], hN2M,
        { nachweis: [WERT(`100 % − ${100 - p} % · ${100 - p} %`, null, { als: 'prozent' })] }, '%'); },
    () => luecken(Z('Im Heft: Zeichne den verkürzten Baum für zwei Würfe mit einem Würfel.', 'Unterscheide „6“ und „keine 6“.', 'Kontrollwert: P(mindestens eine 6) = {{a}}⁄36'), { a: lk(11, [[12, NP], [25, SF]]) }, hN2M,
      { nachweis: [WERT('1 − 5⁄6 · 5⁄6', 'a', { nenner: 36 })] }),
  ]);

  const hN2E = H('E', 'P(mindestens einmal) = 1 − P(keinmal). Die Summe n · p ist keine Wahrscheinlichkeit: Sie kann größer als 1 werden.');
  S(N2, 'E', [
    () => Rd(Z('Ein Würfel wird viermal geworfen.', 'Wie groß ist die Wahrscheinlichkeit für mindestens eine 6?', 'Gib das Ergebnis in Prozent an.', 'Runde auf eine Stelle nach dem Komma.'), pz(1 - (5 / 6) ** 4), [[pz(4 / 6), NP], [pz((5 / 6) ** 4), SF], [pz(1 / 1296), SS]], hN2E,
      { nachweis: [WERT('1 − 5⁄6 · 5⁄6 · 5⁄6 · 5⁄6', null, { als: 'prozent', rund: 1 })] }, '%'),
    () => { const [f, a] = wahl([[5, 4], [6, 4], [5, 3], [4, 3]]), p = (a - 1) / a;
      return Rd(Z(`Ein Test hat ${f} Fragen mit je ${a} Antworten.`, `${kind()} rät bei allen Fragen.`, 'Wie groß ist die Wahrscheinlichkeit für mindestens eine richtige Antwort?', 'Gib das Ergebnis in Prozent an.', 'Runde auf eine Stelle nach dem Komma.'), pz(1 - p ** f), [[pz(f / a), NP], [pz(p ** f), SF]], hN2E,
        { nachweis: [WERT(`1 − ${hoch(`${a - 1}⁄${a}`, f)}`, null, { als: 'prozent', rund: 1 })] }, '%'); },
    () => { const liste = [['Bei 7 Würfen wäre n · p = 7⁄6, also mehr als 1.', true], ['P(mindestens eine 6 bei 6 Würfen) ist kleiner als 1.', true], ['Bei 6 Würfen fällt sicher eine 6.', false, NP], ['P(mindestens eine 6 bei 2 Würfen) = 2⁄6', false, NP], ['Nach fünf Würfen ohne 6 kommt bestimmt eine 6.', false, 'spielerfehlschluss']];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hN2E, { nachweis: [RG('7 · 1⁄6 = 7⁄6', '1 − 5⁄6 · 5⁄6 = 11⁄36')] }); },
    () => { const k = kind(), w = pz(1 - (5 / 6) ** 6);
      return aw(Z('Ein Würfel wird sechsmal geworfen.', `${k} sagt: „Bei 6 Würfen fällt sicher eine 6, denn 6 · 1⁄6 = 1.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Die Wahrscheinlichkeit ist nur etwa ${n2t(r1(w))} %.`, true), opt('Stimmt.', false, NP), opt('Stimmt nicht. Die Wahrscheinlichkeit ist 1⁄6.', false, SF), opt('Stimmt nicht. Die Wahrscheinlichkeit ist 6⁄36.', false, SF)], hN2E,
        { nachweis: [WERT('1 − 5⁄6 · 5⁄6 · 5⁄6 · 5⁄6 · 5⁄6 · 5⁄6', null, { als: 'prozent', rund: 1, option: true })] }); },
    () => { const [p, n] = wahl([[0.75, 4], [0.8, 4], [0.9, 5], [0.85, 3]]);
      const k = kind();
      return Rd(Z(`${k} trifft beim Elfmeter mit der Wahrscheinlichkeit ${n2t(p)}.`, `${k} schießt ${n}-mal.`, `Wie groß ist die Wahrscheinlichkeit, dass ${k} mindestens einmal nicht trifft?`, 'Gib das Ergebnis in Prozent an.', 'Runde auf eine Stelle nach dem Komma.'), pz(1 - p ** n), [[pz(n * (1 - p)), NP], [pz(p ** n), SF]], hN2E,
        { nachweis: [WERT(`1 − ${hoch(n2t(p), n)}`, null, { als: 'prozent', rund: 1 })] }, '%'); },
    () => luecken(Z('Im Heft: Zeichne den verkürzten Baum für vier Würfe mit einem Würfel.', 'Rechne P(keine 6) und P(mindestens eine 6).', 'Kontrollwert: P(keine 6) = {{a}}⁄1296'), { a: lk(625, [[671, SF], [1, SS]]) }, hN2E,
      { nachweis: [WERT('5⁄6 · 5⁄6 · 5⁄6 · 5⁄6', 'a', { nenner: 1296 })] }),
  ]);
}
const r1 = (x) => Math.round(x * 10) / 10;
