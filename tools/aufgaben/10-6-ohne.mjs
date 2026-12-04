// Aufgaben zu 10.6.3 „Mehrstufige Zufallsexperimente ohne Zurücklegen“ (O1, O2) nach ADR 0091.
// O1: Ziehen ohne Zurücklegen mit dem Baumdiagramm: Die Wahrscheinlichkeiten ändern sich von Stufe zu Stufe.
// O2: gleichzeitig ziehen (ab M), mit und ohne Zurücklegen vergleichen, rückwärts auf die Anzahl oder die Art des Ziehens schließen
//     (KV 69/70: 27 Kugeln, Karten, Gummibärchen, P(RR) = 1⁄22).
// F: fertiger Baum. G: zwei Züge, zwei Farben. M: drei Farben, drei Züge, Karten, gleichzeitig. E: rückwärts, Gegenereignis, Begründen.

import { S, H, Z, zz, wahl, mische, kind, luecken, lk, opt, aw, aussagen, AUFTRAG_AUSSAGEN, Br, Nz, Pr, WERT, PFAD, PZAHL, RG, FREI, urteilT, baumAus, baumMit, q, mal, plus, minus, eins, bt, qt, LUECKE,
  ZIEHEN, beutel, kugelText, FARBNAME, suche, summe, zweiFarben, heft, pZieh, pFolgen, anordnungen,
  PA, PM, AN, OZ, GF, RE, SF, SS, GZ, ZN, LI } from './10-6-gemeinsam.mjs';

const O1 = '10.6.3-O1', O2 = '10.6.3-O2';
const OHNE = 'Zwei Kugeln werden nacheinander ohne Zurücklegen gezogen.';
const satz = (a, gefaess = 'Beutel') => [`In einem ${gefaess} liegen ${kugelText(a)} Kugeln.`, OHNE];
// Äste ohne Zurücklegen, ungekürzt: So steht es auch im Heft.
const stufe = (a) => (pfad) => { const rest = { ...a }; for (const x of pfad) rest[x] -= 1; const alle = summe(Object.values(rest)); return Object.entries(rest).filter(([, k]) => k > 0).map(([f, k]) => [f, `${k}⁄${alle}`]); };
const baum = (a, o) => baumAus(stufe(a), 2, o);
const ung = (a) => { const n = summe(Object.values(a)); return Object.entries(a).map(([f, k]) => [f, `${k}⁄${n}`]); };
// Zwei Farben, von jeder mindestens zwei Kugeln.
const zwei = (min = 5, max = 8) => suche(() => zweiFarben(min, max), (a) => a.R >= 2 && a.B >= 2);
const drei = (min = 7, max = 10) => suche(() => ({ R: zz(2, 4), B: zz(2, 4), G: zz(1, 3) }), (a) => { const n = summe(Object.values(a)); return n >= min && n <= max; });
const KARTEN = [[{ A: 3, K: 3, D: 2 }, '3 Asse, 3 Könige und 2 Damen'], [{ A: 2, K: 4, D: 2 }, '2 Asse, 4 Könige und 2 Damen'], [{ A: 4, K: 2, D: 3 }, '4 Asse, 2 Könige und 3 Damen'], [{ A: 3, K: 2, D: 5 }, '3 Asse, 2 Könige und 5 Damen']];
const KARTE = { A: ['ein Ass', 'zwei Asse'], K: ['ein König', 'zwei Könige'], D: ['eine Dame', 'zwei Damen'] };
const AKK = { A: 'ein Ass', K: 'einen König', D: 'eine Dame' };
const BAER = { G: 'grüne', Y: 'gelbe', R: 'rote', W: 'weiße' };
const TUETEN = [{ G: 9, Y: 4, R: 5, W: 2 }, { G: 6, Y: 5, R: 4, W: 3 }, { G: 8, Y: 3, R: 6, W: 3 }, { G: 5, Y: 4, R: 7, W: 2 }];
const tuete = (a) => `${a.G} grüne, ${a.Y} gelbe, ${a.R} rote und ${a.W} weiße`;

export function ohneZuruecklegen10() {
  // ================= O1: ohne Zurücklegen mit dem Baum =================
  const hF = H('F', 'Ohne Zurücklegen fehlt beim zweiten Zug eine Kugel. Im Baumdiagramm stehen deshalb auf der zweiten Stufe andere Brüche.', '5 rote und 2 blaue Kugeln: zuerst Rot 5⁄7, danach Rot 4⁄6. Zweimal Rot: 5⁄7 · 4⁄6 = 20⁄42 = 10⁄21.', 'Lies die Brüche am Pfad ab. Nimm sie mal und kürze.');
  S(O1, 'F', [
    () => { const a = zwei(4, 6), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(...satz(a), `Der Pfad ${f}-${f} ist markiert.`, `Bestimme die Wahrscheinlichkeit für zweimal ${FARBNAME[f]}.`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[2 * a[f] - 1, 2 * n - 1], PA], [[a[f], n], SS]], hF, { bild: { ...baum(a), markiert: [`${f}-${f}`] }, nachweis: [PFAD([`${f}-${f}`])] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return luecken(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Eine rote Kugel wird gezogen und nicht zurückgelegt.', 'Ergänze.', 'Kugeln im Beutel danach: {{a}}', 'Rote Kugeln danach: {{b}}'), { a: lk(n - 1, [[n, OZ]]), b: lk(a.R - 1, [[a.R, OZ], [a.B - 1, SF]]) }, hF, { bild: beutel(a), nachweis: [RG(`${n} − 1 = {{a}}`, `${a.R} − 1 = {{b}}`)] }); },
    () => { const a = zwei(5, 7), n = a.R + a.B;
      const b = baumAus((pf) => (pf.length === 0 ? ung(a) : pf[0] === 'R' ? [['R', LUECKE('a', n - 1)], ['B', `${a.B}⁄${n - 1}`]] : stufe(a)(pf)), 2);
      return luecken(Z(...satz(a), 'Ein Ast im Baumdiagramm ist leer.', 'Ergänze ihn.', `(a) = {{a}}⁄${n - 1}`), { a: lk(a.R - 1, [[a.R, OZ], [a.B, AN]]) }, hF, { bild: b, nachweis: [{ art: 'ast', luecke: 'a' }] }); },
    () => { const a = zwei(4, 6), n = a.R + a.B, N = n * (n - 1);
      return luecken(Z(...satz(a), 'Ergänze die Rechnung für den markierten Pfad.', `${a.R}⁄${n} · ${a.B}⁄${n - 1} = {{a}}⁄${N}`), { a: lk(a.R * a.B, [[a.R + a.B, PA], [a.R * (a.B - 1), SF]]) }, hF, { bild: { ...baum(a), markiert: ['R-B'] }, nachweis: [RG(`${a.R}⁄${n} · ${a.B}⁄${n - 1} = {{a}}⁄${N}`), PFAD(['R-B'], 'a', { nenner: N })] }); },
    () => { const a = zwei(4, 6), n = a.R + a.B, N = n * (n - 1), w = { 'R-R': bt(a.R * (a.R - 1), N), 'R-B': bt(a.R * a.B, N), 'B-R': bt(a.R * a.B, N), 'B-B': bt(a.B * (a.B - 1), N) };
      return Br(Z(...satz(a), 'Am Ende jedes Pfades steht seine Wahrscheinlichkeit.', 'Bestimme die Wahrscheinlichkeit für zwei gleiche Farben.', 'Kürze vollständig.'), pFolgen(a, [['R', 'R'], ['B', 'B']], false), [[pZieh(a, ['R', 'R'], false), SS], [pFolgen(a, [['R', 'B'], ['B', 'R']], false), SF], [mal(pZieh(a, ['R', 'R'], false), pZieh(a, ['B', 'B'], false)), PM]], hF,
        { bild: { ...baum(a, { werte: w }), markiert: ['R-R', 'B-B'] }, nachweis: [PFAD(['R-R', 'B-B'])] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return aw(Z(...satz(a), 'Kreuze die passende Rechnung für zweimal Blau an.'), [opt(`${a.B}⁄${n} · ${a.B - 1}⁄${n - 1}`, true), opt(`${a.B}⁄${n} · ${a.B}⁄${n}`, false, OZ), opt(`${a.B}⁄${n} · ${a.B - 1}⁄${n}`, false, ZN)], hF, { bild: beutel(a), nachweis: [ZIEHEN(a, [['B', 'B']], false)] }); },
  ]);

  const hG = H('G', 'Ohne Zurücklegen wird nach jedem Zug der Nenner um 1 kleiner. Der Zähler der gezogenen Farbe wird auch um 1 kleiner.', ['4 rote, 3 blaue: P(RR) = 4⁄7 · 3⁄6 = 12⁄42 = 2⁄7.', 'P(RB) = 4⁄7 · 3⁄6 = 2⁄7. Hier bleibt der Zähler von Blau gleich.'], 'Schreibe auf, welche Kugeln nach dem ersten Zug noch im Beutel liegen. Rechne dann mit der Produktregel.');
  S(O1, 'G', [
    () => { const a = zwei(5, 9), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(...satz(a), `Bestimme P(${f}${f}).`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[a[f] * (a[f] - 1), n * n], ZN], [[a[f], n], SS]], hG, { bild: beutel(a), nachweis: [ZIEHEN(a, [[f, f]], false)] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      const b = baumAus((pf) => (pf.length === 0 ? ung(a) : pf[0] === 'R' ? [['R', LUECKE('a', n - 1)], ['B', `${a.B}⁄${n - 1}`]] : [['R', `${a.R}⁄${n - 1}`], ['B', LUECKE('b', n - 1)]]), 2);
      return luecken(Z(...satz(a), 'Zwei Äste im Baumdiagramm sind leer.', 'Ergänze sie.', `(a) = {{a}}⁄${n - 1}`, `(b) = {{b}}⁄${n - 1}`), { a: lk(a.R - 1, [[a.R, OZ], [a.B, AN]]), b: lk(a.B - 1, [[a.B, OZ], [a.R, AN]]) }, hG, { bild: b, nachweis: [{ art: 'ast', luecke: 'a' }, { art: 'ast', luecke: 'b' }] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return Br(Z(...satz(a), 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.', 'Kürze vollständig.'), pFolgen(a, [['R', 'B'], ['B', 'R']], false), [[pZieh(a, ['R', 'B'], false), RE], [[2 * a.R * a.B, n * n], OZ], [pFolgen(a, [['R', 'R'], ['B', 'B']], false), SF]], hG, { bild: baum(a), nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const [n, g] = wahl([[10, 3], [10, 4], [12, 3], [8, 3], [9, 4], [12, 4]]), a = { G: g, N: n - g }, [f, t] = wahl([['G', 'zwei Gewinne'], ['N', 'zwei Nieten']]);
      return Br(Z(`In einer Lostrommel liegen ${g} Gewinne und ${n - g} Nieten.`, 'Zwei Lose werden nacheinander ohne Zurücklegen gezogen.', `Bestimme P(${t}).`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[a[f] * (a[f] - 1), n * n], ZN], [[a[f], n], SS]], hG, { nachweis: [ZIEHEN(a, [[f, f]], false)] }); },
    () => { const a = zwei(5, 7), n = a.R + a.B, N = n * (n - 1), x = a.R * a.B;
      return luecken(Z(...satz(a), 'Ergänze die Rechnung für zwei verschiedene Farben.', `P(RB) = ${a.R}⁄${n} · ${a.B}⁄${n - 1} = {{a}}⁄${N}`, `P(BR) = ${a.B}⁄${n} · ${a.R}⁄${n - 1} = {{b}}⁄${N}`, `Zusammen: {{c}}⁄${N}`), { a: lk(x, [[a.R + a.B, PA]]), b: lk(x, [[a.R + a.B, PA]]), c: lk(2 * x, [[x, RE], [x * x, PM]]) }, hG,
        { bild: baum(a), nachweis: [RG(`${a.R}⁄${n} · ${a.B}⁄${n - 1} = {{a}}⁄${N}`, `${a.B}⁄${n} · ${a.R}⁄${n - 1} = {{b}}⁄${N}`, `{{a}}⁄${N} + {{b}}⁄${N} = {{c}}⁄${N}`)] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B, k = kind();
      return urteilT(Z(...satz(a), `${k} rechnet: P(RR) = ${a.R}⁄${n} · ${a.R}⁄${n} = ${bt(a.R * a.R, n * n)}`, 'Beurteile die Rechnung.'), qt(q(a.R * a.R, n * n)), qt(pZieh(a, ['R', 'R'], false)), `${a.R}⁄${n} · ${a.R - 1}⁄${n - 1}`, OZ, [[qt(q(a.R * (a.R - 1), n * n)), ZN], [qt(q(a.R, n)), SS]], hG, { bild: beutel(a) }); },
  ]);

  const hM = H('M', 'Ohne Zurücklegen ändern sich Zähler und Nenner nach jedem Zug. Bei drei Farben und bei drei Zügen hilft ein Baumdiagramm mit allen Pfaden des Ereignisses.', 'Schreibe für jeden Pfad des Ereignisses die Brüche auf. Multipliziere entlang des Pfades und addiere die Pfade.');
  S(O1, 'M', [
    () => { const a = drei(), n = summe(Object.values(a)), f = wahl(['R', 'B']);
      return Br(Z(...satz(a), `Bestimme P(${f}${f}).`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[a[f] * (a[f] - 1), n * n], ZN], [[a[f], n], SS]], hM, { bild: beutel(a), nachweis: [ZIEHEN(a, [[f, f]], false)] }); },
    () => { const a = suche(drei, (x) => x.G >= 2), f = [['R', 'R'], ['B', 'B'], ['G', 'G']];
      return Pr([...satz(a), 'Bestimme die Wahrscheinlichkeit für zwei Kugeln mit der gleichen Farbe.'], pFolgen(a, f, false), [[pFolgen(a, f, true), OZ], [pZieh(a, ['R', 'R'], false), SS], [eins(pFolgen(a, f, false)), SF]], hM, (o) => [ZIEHEN(a, f, false, o)]); },
    () => { const [a, t] = wahl(KARTEN), n = summe(Object.values(a)), [x, y] = mische(['A', 'K', 'D']);
      return Br(Z(`Auf dem Tisch liegen ${n} verdeckte Karten: ${t}.`, 'Zwei Karten werden nacheinander ohne Zurücklegen gezogen.', `Bestimme P(erst ${KARTE[x][0]}, dann ${KARTE[y][0]}).`, 'Kürze vollständig.'), pZieh(a, [x, y], false), [[[a[x] * a[y], n * n], OZ], [pFolgen(a, [[x, y], [y, x]], false), SF], [plus([a[x], n], [a[y], n - 1]), PA]], hM, { nachweis: [ZIEHEN(a, [[x, y]], false)] }); },
    () => { const a = suche(() => zweiFarben(6, 9), (x) => x.R >= 3 && x.B >= 2), n = a.R + a.B;
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Drei Kugeln werden nacheinander ohne Zurücklegen gezogen.', 'Bestimme P(RRR).', 'Kürze vollständig.'), pZieh(a, ['R', 'R', 'R'], false), [[[a.R ** 3, n ** 3], OZ], [pZieh(a, ['R', 'R'], false), SS], [[a.R * (a.R - 1) * (a.R - 2), n ** 3], ZN]], hM, { nachweis: [ZIEHEN(a, [['R', 'R', 'R']], false)] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B, N = n * (n - 1), g = a.R * (a.R - 1) + a.B * (a.B - 1);
      return luecken(heft('Zeichne das Baumdiagramm für zwei Züge ohne Zurücklegen.', `Im Beutel liegen ${kugelText(a)} Kugeln.`, 'Schreibe an jeden Ast seine Wahrscheinlichkeit.', `Kontrollwert: P(zwei gleiche Farben) = {{a}}⁄${N}`), { a: lk(g, [[a.R * a.R + a.B * a.B, OZ], [2 * a.R * a.B, SF]]) }, hM, { nachweis: [ZIEHEN(a, [['R', 'R'], ['B', 'B']], false, { luecke: 'a', nenner: N })] }); },
    () => { const a = zwei(5, 9), n = a.R + a.B, k = kind(), f = bt(a.B * (a.B - 1), n * n);
      return urteilT(Z(...satz(a), `${k} rechnet: P(BB) = ${a.B}⁄${n} · ${a.B - 1}⁄${n} = ${f}`, 'Beurteile die Rechnung.'), qt(q(a.B * (a.B - 1), n * n)), qt(pZieh(a, ['B', 'B'], false)), `${a.B}⁄${n} · ${a.B - 1}⁄${n - 1}`, ZN, [[qt(q(a.B * a.B, n * n)), OZ], [qt(q(a.B, n)), SS]], hM); },
  ]);

  const hE = H('E', 'Prüfe bei jedem Zug, was noch da ist. Bei „mindestens eine“ rechnest du über das Gegenereignis „keine“. Bei mehreren Reihenfolgen addierst du alle Pfade.');
  S(O1, 'E', [
    () => { const a = wahl(TUETEN), n = summe(Object.values(a)), f = wahl(['G', 'R', 'Y']);
      return Br(Z(`In einer Tüte sind ${tuete(a)} Gummibärchen.`, 'Zwei Gummibärchen werden nacheinander ohne Zurücklegen gezogen.', `Bestimme die Wahrscheinlichkeit für zwei ${BAER[f]} Gummibärchen.`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[a[f] * (a[f] - 1), n * n], ZN], [[a[f], n], SS]], hE, { nachweis: [ZIEHEN(a, [[f, f]], false)] }); },
    () => { const [n, g] = wahl([[20, 5], [15, 4], [12, 5], [25, 6], [18, 6]]), a = { G: g, N: n - g };
      return Pr([`In einer Lostrommel liegen ${g} Gewinne und ${n - g} Nieten.`, 'Drei Lose werden nacheinander ohne Zurücklegen gezogen.', 'Bestimme die Wahrscheinlichkeit für drei Nieten.'], pZieh(a, ['N', 'N', 'N'], false), [[[(n - g) ** 3, n ** 3], OZ], [pZieh(a, ['N', 'N'], false), SS], [eins(pZieh(a, ['N', 'N', 'N'], false)), SF]], hE, (o) => [ZIEHEN(a, [['N', 'N', 'N']], false, o)]); },
    () => { const a = drei(8, 10), n = summe(Object.values(a)), ohne = [['B', 'B'], ['B', 'G'], ['G', 'B'], ...(a.G >= 2 ? [['G', 'G']] : [])], p = pFolgen(a, ohne, false);
      return Br(Z(...satz(a), 'Bestimme P(mindestens eine rote Kugel).', 'Kürze vollständig.'), eins(p), [[p, GF], [eins(q((n - a.R) ** 2, n * n)), OZ], [pFolgen(a, [['R', 'R']], false), SS]], hE, { nachweis: [ZIEHEN(a, [['B', 'B'], ['B', 'G'], ['G', 'B'], ['G', 'G']], false, { gegen: true })] }); },
    () => { const k = kind(), n = wahl([5, 6, 7, 8]);
      return aw(Z(`In einem Beutel liegen ${kugelText({ R: 2, B: n - 2 })} Kugeln.`, 'Drei Kugeln werden nacheinander ohne Zurücklegen gezogen.', `${k} sagt: „Dreimal Rot hat die Wahrscheinlichkeit 2⁄${n} · 2⁄${n} · 2⁄${n}.“`, 'Beurteile die Aussage.'),
        [opt('Stimmt nicht. Nach zwei roten Kugeln ist keine rote Kugel mehr da: Die Wahrscheinlichkeit ist 0.', true), opt('Stimmt.', false, OZ), opt(`Stimmt nicht. Richtig ist 2⁄${n} · 1⁄${n - 1}.`, false, SS), opt(`Stimmt nicht. Richtig ist 2⁄${n} · 1⁄${n} · 1⁄${n}.`, false, ZN)], hE, { nachweis: [RG(`2⁄${n} · 1⁄${n - 1} · 0 = 0`), FREI('Im Beutel liegen nur zwei rote Kugeln, der dritte Ast für Rot hat die Wahrscheinlichkeit 0.')] }); },
    () => { const a = suche(() => ({ R: zz(2, 4), B: zz(2, 3), G: zz(1, 3) }), (x) => summe(Object.values(x)) <= 9), f = anordnungen(['R', 'B', 'G']), p = pFolgen(a, f, false);
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Drei Kugeln werden nacheinander ohne Zurücklegen gezogen.', 'Bestimme die Wahrscheinlichkeit für drei verschiedene Farben.', 'Kürze vollständig.'), p, [[pZieh(a, ['R', 'B', 'G'], false), RE], [pFolgen(a, f, true), OZ], [eins(p), SF]], hE, { nachweis: [ZIEHEN(a, f, false)] }); },
    () => { const [a, g] = wahl([[{ R: 2, B: 2 }, 12], [{ R: 3, B: 1 }, 18]]);
      return luecken(heft('Zeichne das Baumdiagramm für drei Züge ohne Zurücklegen.', `In einer Schale liegen ${kugelText(a)} Gummibärchen.`, 'Markiere alle Pfade mit genau zwei roten Gummibärchen.', 'Kontrollwert: P(genau zwei rote) = {{a}}⁄24'), { a: lk(g, [[g / 3, RE], [24 - g, SF]]) }, hE, { nachweis: [ZIEHEN(a, [['R', 'R', 'B'], ['R', 'B', 'R'], ['B', 'R', 'R']], false, { luecke: 'a', nenner: 24 })] }); },
  ]);

  // ================= O2: gleichzeitig ziehen, vergleichen, rückwärts =================
  const h2F = H('F', 'Mit Zurücklegen bleiben die Brüche auf beiden Stufen gleich. Ohne Zurücklegen wird der Nenner auf der zweiten Stufe kleiner.', 'Eine rote und eine blaue Kugel: Die Pfade R-B und B-R gehören dazu. 3⁄10 + 3⁄10 = 6⁄10 = 3⁄5.', 'Suche alle Pfade des Ereignisses. Addiere ihre Wahrscheinlichkeiten.');
  S(O2, 'F', [
    () => { const a = zwei(4, 7), k = kind(), ohne = wahl([true, false]);
      return aw(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, ohne ? `${k} zieht eine Kugel und legt sie auf den Tisch.` : `${k} zieht eine Kugel und legt sie wieder in den Beutel.`, `Dann zieht ${k} noch eine Kugel.`, 'Kreuze an, wie gezogen wird.'),
        [opt('ohne Zurücklegen', ohne, ohne ? undefined : OZ), opt('mit Zurücklegen', !ohne, ohne ? OZ : undefined), opt('einmal mit und einmal ohne Zurücklegen', false, SF)], h2F, { bild: beutel(a), nachweis: [FREI(ohne ? 'Die erste Kugel bleibt auf dem Tisch: ohne Zurücklegen.' : 'Die erste Kugel kommt wieder in den Beutel: mit Zurücklegen.')] }); },
    () => { const a = zwei(4, 6), n = a.R + a.B, N = n * (n - 1), x = bt(a.R * a.B, N);
      return Br(Z(...satz(a), 'Die Pfade für „eine rote und eine blaue Kugel“ sind markiert.', 'Bestimme die Wahrscheinlichkeit für eine rote und eine blaue Kugel.', 'Kürze vollständig.'), pFolgen(a, [['R', 'B'], ['B', 'R']], false), [[pZieh(a, ['R', 'B'], false), GZ], [pFolgen(a, [['R', 'R'], ['B', 'B']], false), SF], [mal(pZieh(a, ['R', 'B'], false), pZieh(a, ['R', 'B'], false)), PM]], h2F,
        { bild: { ...baum(a, { werte: { 'R-B': x, 'B-R': x } }), markiert: ['R-B', 'B-R'] }, nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const a = zwei(4, 6), n = a.R + a.B, N = n * (n - 1), x = a.R * a.B;
      return luecken(Z(...satz(a), 'Ergänze die Wahrscheinlichkeiten der beiden Pfade.', `Erst Rot, dann Blau: {{a}}⁄${N}`, `Erst Blau, dann Rot: {{b}}⁄${N}`), { a: lk(x, [[a.R + a.B, PA], [a.R * (a.R - 1), SF]]), b: lk(x, [[a.R + a.B, PA], [a.B * (a.B - 1), SF]]) }, h2F,
        { bild: baum(a), nachweis: [PFAD(['R-B'], 'a', { nenner: N }), PFAD(['B-R'], 'b', { nenner: N })] }); },
    () => { const a = zwei(4, 6), ohne = wahl([true, false]);
      return aw(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden nacheinander gezogen.', 'Kreuze an, zu welchem Ziehen das Baumdiagramm passt.'), [opt('Ziehen ohne Zurücklegen', ohne, ohne ? undefined : OZ), opt('Ziehen mit Zurücklegen', !ohne, ohne ? OZ : undefined), opt('Das Baumdiagramm passt zu beiden.', false, SF)], h2F,
        { bild: ohne ? baum(a) : baumMit(ung(a), 2), nachweis: [FREI(ohne ? 'Auf der zweiten Stufe ist der Nenner um 1 kleiner: ohne Zurücklegen.' : 'Auf beiden Stufen stehen dieselben Brüche: mit Zurücklegen.')] }); },
    () => { const a = zwei(4, 6);
      return Br(Z(...satz(a), 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.', 'Kürze vollständig.'), pFolgen(a, [['R', 'B'], ['B', 'R']], false), [[pZieh(a, ['R', 'B'], false), GZ], [pFolgen(a, [['R', 'R'], ['B', 'B']], false), SF], [pFolgen(a, [['R', 'B'], ['B', 'R']], true), OZ]], h2F, { bild: baum(a), nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const b = zz(2, 5), a = { R: 1, B: b };
      return Nz(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, OHNE, 'Bestimme die Anzahl der Pfade im Baumdiagramm.'), 3, [[4, OZ], [2, SS], [b + 1, SF]], h2F, { bild: baum(a), nachweis: [PZAHL(['R-B', 'B-R', 'B-B'])] }); },
  ]);

  const h2G = H('G', 'Zu „eine rote und eine blaue Kugel“ gehören zwei Pfade: erst Rot oder erst Blau. Mit Zurücklegen bleibt der Nenner gleich, ohne wird er kleiner.', ['3 rote, 2 blaue, ohne Zurücklegen: P(RB) + P(BR) = 6⁄20 + 6⁄20 = 3⁄5.', 'P(RR) mit Zurücklegen: 3⁄5 · 3⁄5 = 9⁄25. Ohne: 3⁄5 · 2⁄4 = 3⁄10.'], 'Schreibe beide Pfade auf. Rechne jeden mit der Produktregel und addiere.');
  S(O2, 'G', [
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return Br(Z(...satz(a), 'Bestimme P(eine rote und eine blaue Kugel).', 'Kürze vollständig.'), pFolgen(a, [['R', 'B'], ['B', 'R']], false), [[pZieh(a, ['R', 'B'], false), GZ], [[2 * a.R * a.B, n * n], OZ], [pFolgen(a, [['R', 'R'], ['B', 'B']], false), SF]], h2G, { bild: beutel(a), nachweis: [ZIEHEN(a, [['R', 'B'], ['B', 'R']], false)] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return Br(Z(...satz(a), 'Bestimme P(zwei gleiche Farben).', 'Kürze vollständig.'), pFolgen(a, [['R', 'R'], ['B', 'B']], false), [[pZieh(a, ['R', 'R'], false), SS], [[a.R * a.R + a.B * a.B, n * n], OZ], [pFolgen(a, [['R', 'B'], ['B', 'R']], false), SF]], h2G, { bild: baum(a), nachweis: [PFAD(['R-R', 'B-B'])] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B;
      return luecken(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden nacheinander gezogen.', 'Vergleiche die Wahrscheinlichkeit für zweimal Rot.', `Mit Zurücklegen: {{a}}⁄${n * n}`, `Ohne Zurücklegen: {{b}}⁄${n * (n - 1)}`), { a: lk(a.R * a.R, [[2 * a.R, PA], [a.R * (a.R - 1), OZ]]), b: lk(a.R * (a.R - 1), [[a.R * a.R, OZ], [2 * a.R - 1, PA]]) }, h2G,
        { bild: beutel(a), nachweis: [ZIEHEN(a, [['R', 'R']], true, { luecke: 'a', nenner: n * n }), ZIEHEN(a, [['R', 'R']], false, { luecke: 'b', nenner: n * (n - 1) })] }); },
    () => { const [n, g] = wahl([[10, 3], [10, 4], [8, 3], [9, 3], [12, 4], [10, 2]]), a = { G: g, N: n - g };
      return Br(Z(`In einer Lostrommel liegen ${g} Gewinne und ${n - g} Nieten.`, 'Zwei Lose werden nacheinander ohne Zurücklegen gezogen.', 'Bestimme P(genau ein Gewinn).', 'Kürze vollständig.'), pFolgen(a, [['G', 'N'], ['N', 'G']], false), [[pZieh(a, ['G', 'N'], false), GZ], [[2 * g * (n - g), n * n], OZ], [pZieh(a, ['G', 'G'], false), SF]], h2G, { nachweis: [ZIEHEN(a, [['G', 'N'], ['N', 'G']], false)] }); },
    () => { const n = zz(6, 9), r = zz(3, n - 2);
      return Nz(Z(`In einem Beutel liegen ${n} Kugeln.`, 'Die erste gezogene Kugel ist rot und wird nicht zurückgelegt.', `Danach ist die Wahrscheinlichkeit für Rot ${r - 1}⁄${n - 1}.`, 'Bestimme die Anzahl der roten Kugeln am Anfang.'), r, [[r - 1, SS], [n - 1, SF], [n - r, SF]], h2G, { bild: { art: 'urne', gefaess: 'Beutel', kugeln: Array(n).fill('?') }, nachweis: [RG(`${n} − 1 = ${n - 1}`, `${r - 1} + 1 = ${r}`)] }); },
    () => { const a = zwei(5, 8), n = a.R + a.B, k = kind(), ein = pZieh(a, ['R', 'B'], false);
      return urteilT(Z(...satz(a), 'Gesucht ist P(eine rote und eine blaue Kugel).', `${k} rechnet: ${a.R}⁄${n} · ${a.B}⁄${n - 1} = ${qt(ein)}`, 'Beurteile die Rechnung.'), qt(ein), qt(mal([2, 1], ein)), `${a.R}⁄${n} · ${a.B}⁄${n - 1} + ${a.B}⁄${n} · ${a.R}⁄${n - 1}`, GZ, [[qt(q(2 * a.R * a.B, n * n)), OZ], [qt(mal(ein, ein)), PM]], h2G, { bild: baum(a) }); },
  ]);

  const h2M = H('M', 'Gleichzeitig ziehen rechnest du wie nacheinander ohne Zurücklegen. Bei zwei verschiedenen Farben oder Karten gibt es zwei Reihenfolgen.', 'Stelle dir vor, die Kugeln werden nacheinander gezogen. Schreibe alle Reihenfolgen auf und addiere ihre Wahrscheinlichkeiten.');
  S(O2, 'M', [
    () => { const a = zwei(6, 10), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden gleichzeitig gezogen.', `Bestimme die Wahrscheinlichkeit für zwei ${f === 'R' ? 'rote' : 'blaue'} Kugeln.`, 'Kürze vollständig.'), pZieh(a, [f, f], false), [[[a[f] * a[f], n * n], OZ], [[a[f], n], SS], [[a[f] * (a[f] - 1), n * n], ZN]], h2M, { bild: beutel(a), nachweis: [ZIEHEN(a, [[f, f]], false)] }); },
    () => { const a = wahl([{ R: 12, B: 9, G: 6 }, { R: 10, B: 8, G: 6 }, { R: 9, B: 6, G: 5 }, { R: 8, B: 7, G: 3 }]), [x, y] = mische(['R', 'B', 'G']), n = summe(Object.values(a));
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden gleichzeitig gezogen.', `Bestimme P(eine Kugel ist ${FARBNAME[x].toLowerCase()} und eine ist ${FARBNAME[y].toLowerCase()}).`, 'Kürze vollständig.'), pFolgen(a, [[x, y], [y, x]], false), [[pZieh(a, [x, y], false), GZ], [[2 * a[x] * a[y], n * n], OZ], [plus([a[x], n], [a[y], n]), PA]], h2M, { nachweis: [ZIEHEN(a, [[x, y], [y, x]], false)] }); },
    () => { const [a, t] = wahl(KARTEN), n = summe(Object.values(a)), [x, y] = mische(['A', 'K', 'D']);
      return Pr([`Auf dem Tisch liegen ${n} verdeckte Karten: ${t}.`, 'Zwei Karten werden gleichzeitig gezogen.', `Bestimme die Wahrscheinlichkeit für ${AKK[x]} und ${AKK[y]}.`], pFolgen(a, [[x, y], [y, x]], false), [[pZieh(a, [x, y], false), GZ], [[2 * a[x] * a[y], n * n], OZ]], h2M, (o) => [ZIEHEN(a, [[x, y], [y, x]], false, o)]); },
    () => { const [a, t] = wahl(KARTEN), n = summe(Object.values(a)), x = wahl(Object.keys(a).filter((f) => a[f] >= 2));
      return Br(Z(`Auf dem Tisch liegen ${n} verdeckte Karten: ${t}.`, 'Zwei Karten werden gleichzeitig gezogen.', `Bestimme P(${KARTE[x][1]}).`, 'Kürze vollständig.'), pZieh(a, [x, x], false), [[[a[x] * a[x], n * n], OZ], [[a[x], n], SS], [[a[x] * (a[x] - 1), n * n], ZN]], h2M, { nachweis: [ZIEHEN(a, [[x, x]], false)] }); },
    () => { const a = wahl(TUETEN), k = kind(), weg = wahl([2, 3]), rest = { ...a, G: a.G - weg }, n = summe(Object.values(rest));
      return Br(Z(`In einer Tüte sind ${tuete(a)} Gummibärchen.`, `${k} isst zuerst ${weg} grüne Gummibärchen.`, `Danach nimmt ${k} zwei Gummibärchen gleichzeitig aus der Tüte.`, 'Bestimme die Wahrscheinlichkeit für zwei grüne Gummibärchen.', 'Kürze vollständig.'), pZieh(rest, ['G', 'G'], false), [[pZieh(a, ['G', 'G'], false), SS], [[rest.G * rest.G, n * n], OZ], [[rest.G, n], SS]], h2M, { nachweis: [ZIEHEN(rest, [['G', 'G']], false, { verdeckt: true }), RG(`${a.G} − ${weg} = ${rest.G}`, `${summe(Object.values(a))} − ${weg} = ${n}`)] }); },
    () => { const [n, d] = wahl([[8, 2], [8, 3], [10, 2], [10, 3], [6, 2], [9, 3], [10, 4]]), p = q(d * (d - 1), n * (n - 1));
      return Nz(Z(`Unter ${n} verdeckten Karten sind einige Damen.`, 'Zwei Karten werden gleichzeitig gezogen.', `Es gilt P(zwei Damen) = ${qt(p)}.`, 'Bestimme die Anzahl der Damen.'), d, [[d - 1, SS], [d + 1, SS], [p[1], SF], [n - d, SF]], h2M, { nachweis: [RG(`${d}⁄${n} · ${d - 1}⁄${n - 1} = ${qt(p)}`, `${d * (d - 1)} : ${d - 1} = ${d}`)] }); },
  ]);

  const h2E = H('E', 'Rückwärts: Setze für die gesuchte Anzahl x ein und probiere, bis das Produkt der Brüche passt. Vergleiche mit und ohne Zurücklegen an den Nennern.');
  S(O2, 'E', [
    () => { const [n, r] = wahl([[12, 3], [10, 4], [9, 3], [8, 2], [10, 3], [12, 4]]), p = q(r * (r - 1), n * (n - 1)), ohne = wahl([true, true, false]), wert = ohne ? p : q(r * r, n * n);
      return aw(Z(`In einem Beutel liegen ${n} Kugeln, ${r} davon sind rot.`, 'Zwei Kugeln werden nacheinander gezogen.', `Es gilt P(zweimal Rot) = ${qt(wert)}.`, 'Prüfe, ob mit oder ohne Zurücklegen gezogen wird.'),
        [opt(ohne ? `Ohne Zurücklegen, denn ${r}⁄${n} · ${r - 1}⁄${n - 1} = ${qt(p)}.` : `Mit Zurücklegen, denn ${r}⁄${n} · ${r}⁄${n} = ${qt(wert)}.`, true), opt(ohne ? 'Mit Zurücklegen, denn die Brüche bleiben gleich.' : 'Ohne Zurücklegen, denn der Nenner wird kleiner.', false, OZ), opt('Das lässt sich mit diesen Angaben nicht prüfen.', false, SF), opt('Beides passt, denn die Wahrscheinlichkeit ist dieselbe.', false, OZ)], h2E,
        { nachweis: [RG(ohne ? `${r}⁄${n} · ${r - 1}⁄${n - 1} = ${qt(p)}` : `${r}⁄${n} · ${r}⁄${n} = ${qt(wert)}`)] }); },
    () => { const [n, r] = wahl([[12, 3], [10, 4], [9, 3], [10, 5], [12, 4], [11, 5], [15, 6]]), p = q(r * (r - 1), n * (n - 1));
      return Nz(Z(`In einem Beutel liegen ${n} Kugeln, einige davon sind rot.`, 'Zwei Kugeln werden gleichzeitig gezogen.', `Es gilt P(zwei rote Kugeln) = ${qt(p)}.`, 'Bestimme die Anzahl der roten Kugeln.'), r, [[r - 1, SS], [r + 1, SS], [n - r, SF], [p[1], SF]], h2E, { nachweis: [RG(`${r}⁄${n} · ${r - 1}⁄${n - 1} = ${qt(p)}`, `${r * (r - 1)} : ${r - 1} = ${r}`)] }); },
    () => { const a = zwei(5, 9), n = a.R + a.B, mit = q(a.R * a.R, n * n), ohne = pZieh(a, ['R', 'R'], false);
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden gezogen: einmal mit und einmal ohne Zurücklegen.', 'Bestimme, um wie viel P(zweimal Rot) mit Zurücklegen größer ist.', 'Kürze vollständig.'), minus(mit, ohne), [[mit, SS], [ohne, SS], [[1, n], SF]], h2E, { nachweis: [WERT(`${a.R}⁄${n} · ${a.R}⁄${n} − ${a.R}⁄${n} · ${a.R - 1}⁄${n - 1}`)] }); },
    () => { const k = kind(), n = wahl([4, 5]), kette = n === 4 ? '3⁄4 · 2⁄3 · 1⁄2 = 1⁄4' : '4⁄5 · 3⁄4 · 1⁄3 = 1⁄5', zweite = n === 4 ? '3⁄4 · 1⁄3 = 1⁄4' : '4⁄5 · 1⁄4 = 1⁄5';
      return aw(Z(`Unter ${n} verdeckten Karten ist ein Joker.`, `${n === 4 ? 'Vier' : 'Fünf'} Kinder ziehen nacheinander je eine Karte ohne Zurücklegen.`, `${k} sagt: „Wer zuerst zieht, hat die größte Chance auf den Joker.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Jedes Kind hat die Wahrscheinlichkeit 1⁄${n}, das zweite zum Beispiel ${zweite}.`, true), opt('Stimmt.', false, OZ), opt('Stimmt nicht. Wer zuletzt zieht, hat die größte Chance.', false, SF), opt(`Stimmt nicht. Das zweite Kind hat die Wahrscheinlichkeit 1⁄${n - 1}.`, false, SS)], h2E, { nachweis: [RG(zweite, kette)] }); },
    () => { const [h, p] = wahl([[4, 6], [3, 7], [5, 5], [4, 5], [3, 6]]), a = { H: h, P: p }, f = [['H', 'H', 'P'], ['H', 'P', 'H'], ['P', 'H', 'H']];
      return Pr([`Auf dem Tisch liegen ${h} Herzkarten und ${p} Pikkarten verdeckt.`, 'Drei Karten werden gleichzeitig gezogen.', 'Bestimme die Wahrscheinlichkeit für genau zwei Herzkarten.'], pFolgen(a, f, false), [[pZieh(a, ['H', 'H', 'P'], false), GZ], [pFolgen(a, f, true), OZ], [pZieh(a, ['H', 'H'], false), SS]], h2E, (o) => [ZIEHEN(a, f, false, o)]); },
    () => { const l = mische([['Gleichzeitig ziehen rechnet man wie nacheinander ohne Zurücklegen.', true], ['Ohne Zurücklegen ändert sich beim zweiten Zug nur der Zähler.', false, ZN], ['Zu „eine rote und eine blaue Kugel“ gehören zwei Pfade.', true], ['Zweimal Rot ist mit Zurücklegen wahrscheinlicher als ohne Zurücklegen.', true], ['Beim gleichzeitigen Ziehen kann dieselbe Kugel zweimal gezogen werden.', false, OZ]]).slice(0, 4);
      return aussagen(Z('In einem Beutel liegen rote und blaue Kugeln.', 'Zwei Kugeln werden gezogen.', AUFTRAG_AUSSAGEN(l)), l, h2E); },
  ]);
}
