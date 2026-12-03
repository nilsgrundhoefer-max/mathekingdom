// Aufgaben zu 9.8.2 „Wahrscheinlichkeiten bei Zufallsexperimenten“ (P1, P2) nach ADR 0085.
// P1: mehrstufige Zufallsexperimente im Baumdiagramm darstellen und die Wahrscheinlichkeit eines Pfades mit der Produktregel berechnen.
// P2: Ereignisse aus mehreren Pfaden mit der Summenregel berechnen.
// F: fertiger Baum mit gleich wahrscheinlichen Ästen, ohne die Wörter Produktregel und Summenregel. G: zweistufig mit Zurücklegen, Äste
// ergänzen. M: auch ohne Zurücklegen und dreistufig, Dezimalzahl und Prozent mit Taschenrechner. E: rückwärts, verkürzter Baum, Fehlersuche, gerundet.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, lk, opt, aw, L, L1, TR, n2t, Br, Dz, Rd, Nz,
  WERT, PFAD, PZAHL, RG, FREI, urteilT, baumMit, baumAus, ohneStufe, pOhne, pMit, mal, plus, eins, q, qt, bt, wert, dt, pz, LUECKE, key,
  FARBE, kugelText, GEFAESS, PA, PM, AN, OZ, SS, SF, PD } from './9-8-gemeinsam.mjs';

const P1 = '9.8.2-P1', P2 = '9.8.2-P2';
const halb = [1, 2], drittel = [1, 3];
const MUENZE2 = [['K', halb], ['Z', halb]];
const RAD3 = [['R', drittel], ['B', drittel], ['G', drittel]];
// Beutel mit zwei Farben, nie gleich viele (damit Fragen eindeutig sind).
const beutel = (min = 5, max = 8) => { for (;;) { const n = zz(min, max), r = zz(1, n - 1); if (2 * r !== n) return { R: r, B: n - r }; } };
const geraetVon = (a) => { const n = a.R + a.B; return [['R', [a.R, n]], ['B', [a.B, n]]].map(([x, p]) => [x, q(...p)]); };
const ungekuerzt = (a) => { const n = a.R + a.B; return [['R', `${a.R}⁄${n}`], ['B', `${a.B}⁄${n}`]]; };
const satzBeutel = (a, mit = true) => [`In einem ${wahl(GEFAESS)} liegen ${kugelText(a)} Kugeln.`, `Zwei Kugeln werden nacheinander ${mit ? 'mit' : 'ohne'} Zurücklegen gezogen.`];
const NAME = { R: 'Rot', B: 'Blau', G: 'Grün' };

export function pfade9() {
  // ================= P1: Produktregel =================
  const hP1F = H('F', 'Gehe den Pfad im Baum entlang. Nimm die Zahlen an den Ästen mal.', 'Glücksrad mit 3 gleichen Feldern, zweimal Rot: 1⁄3 · 1⁄3 = 1⁄9.', 'Suche den Pfad. Schreibe die Brüche an seinen Ästen auf und nimm sie mal.');
  S(P1, 'F', [
    () => Br(Z('Eine Münze wird zweimal geworfen.', 'K steht für Kopf, Z steht für Zahl.', 'Bestimme die Wahrscheinlichkeit für zweimal Kopf.'), [1, 4], [[[1, 1], PA], [[1, 2], SS], [[2, 4], SF]], hP1F,
      { bild: baumMit(MUENZE2, 2), nachweis: [PFAD(['K-K'])] }),
    () => { const f = wahl(['R', 'B', 'G']);
      return Br(Z('Ein Glücksrad hat 3 gleich große Felder: rot, blau und grün.', 'Es wird zweimal gedreht.', `Bestimme die Wahrscheinlichkeit für zweimal ${NAME[f]}.`), [1, 9], [[[2, 3], PA], [[1, 3], SS], [[1, 6], SF]], hP1F,
        { bild: baumMit(RAD3, 2), nachweis: [PFAD([`${f}-${f}`])] }); },
    () => { const [m, geraet, satz] = wahl([[2, MUENZE2, 'Eine Münze wird zweimal geworfen.'], [3, RAD3, 'Ein Glücksrad mit 3 gleich großen Feldern wird zweimal gedreht.']]);
      return luecken(Z(satz, 'Rechne die Wahrscheinlichkeit für einen Pfad aus.', `1⁄${m} · 1⁄${m} = {{a}}⁄{{b}}`), { a: lk(1, [[2, PA]]), b: lk(m * m, [[2 * m, PA], [m, SS]]) }, hP1F,
        { bild: baumMit(geraet, 2), nachweis: [RG(`1⁄${m} · 1⁄${m} = {{a}}⁄{{b}}`)] }); },
    () => { const [x, y] = wahl([['K', 'Z'], ['Z', 'K']]);
      return aw(Z('Eine Münze wird zweimal geworfen.', `Ein Pfad ist rot markiert: erst ${x === 'K' ? 'Kopf' : 'Zahl'}, dann ${y === 'K' ? 'Kopf' : 'Zahl'}.`, 'Welche Rechnung gehört zu diesem Pfad?'),
        [opt('1⁄2 · 1⁄2', true), opt('1⁄2 + 1⁄2', false, PA), opt('2 · 2', false, SF)], hP1F, { bild: { ...baumMit(MUENZE2, 2), markiert: [`${x}-${y}`] }, nachweis: [PFAD([`${x}-${y}`])] }); },
    () => { const n = wahl([3, 4]), z = String(zz(1, n)), s = wahl(['K', 'Z']);
      const b = baumAus((pf) => (pf.length === 0 ? MUENZE2 : Array.from({ length: n }, (_, i) => [String(i + 1), [1, n]])), 2);
      return Br(Z('Eine Münze wird geworfen.', `Dann wird ein Glücksrad mit den Zahlen 1 bis ${n} gedreht.`, `Bestimme die Wahrscheinlichkeit für ${s === 'K' ? 'Kopf' : 'Zahl'} und dann die ${z}.`), [1, 2 * n], [[[n + 2, 2 * n], PA], [[1, n], SS], [[1, 2], SS]], hP1F,
        { bild: b, nachweis: [PFAD([`${s}-${z}`])] }); },
    () => { const f = wahl(['R', 'B']);
      return Br(Z('Ein Glücksrad hat 2 gleich große Felder: rot und blau.', 'Es wird dreimal gedreht.', `Bestimme die Wahrscheinlichkeit für dreimal ${NAME[f]}.`), [1, 8], [[[3, 2], PA], [[1, 6], SF], [[1, 4], SS]], hP1F,
        { bild: baumMit([['R', halb], ['B', halb]], 3), nachweis: [PFAD([`${f}-${f}-${f}`])] }); },
  ]);

  const hP1G = H('G', 'Produktregel: Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten an seinen Ästen.', 'Rot 2⁄5, dann Blau 3⁄5: P = 2⁄5 · 3⁄5 = 6⁄25.', 'Schreibe die Brüche an den Ästen des Pfades auf. Nimm sie mal und kürze.');
  S(P1, 'G', [
    () => { const a = beutel(), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(...satzBeutel(a), `Bestimme P(${f}${f}).`, 'Kürze vollständig.'), q(a[f] * a[f], n * n), [[[2 * a[f], n], PA], [[a[f], n], SS], [[a[f] * a[f], n], SF]], hP1G,
        { bild: baumMit(ungekuerzt(a), 2), nachweis: [PFAD([`${f}-${f}`])] }); },
    () => { const a = beutel(), n = a.R + a.B;
      const b = baumAus((pf) => (pf.length === 0 ? ungekuerzt(a) : pf[0] === 'R' ? [['R', LUECKE('a', n)], ['B', `${a.B}⁄${n}`]] : [['R', `${a.R}⁄${n}`], ['B', LUECKE('b', n)]]), 2);
      return luecken(Z(...satzBeutel(a), 'Zwei Äste im Baum sind leer.', 'Ergänze sie.', `(a) = {{a}}⁄${n}`, `(b) = {{b}}⁄${n}`), { a: lk(a.R, [[a.B, AN]]), b: lk(a.B, [[a.R, AN]]) }, hP1G,
        { bild: b, nachweis: [{ art: 'ast', luecke: 'a' }, { art: 'ast', luecke: 'b' }] }); },
    () => { const a = beutel(), n = a.R + a.B, [x, y] = wahl([['R', 'B'], ['B', 'R']]);
      return Br(Z(...satzBeutel(a), `Bestimme P(${x}${y}): erst ${NAME[x]}, dann ${NAME[y]}.`, 'Kürze vollständig.'), q(a[x] * a[y], n * n), [[[a[x] + a[y], n], PA], [[a[x] * a[y], n], SF], [[2 * a[x] * a[y], n * n], SF]], hP1G,
        { bild: { art: 'urne', gefaess: 'Beutel', kugeln: [...Array(a.R).fill('rot'), ...Array(a.B).fill('blau')] }, nachweis: [WERT(`${a[x]}⁄${n} · ${a[y]}⁄${n}`)] }); },
    () => { const a = beutel(), n = a.R + a.B, f = wahl(['R', 'B']);
      return luecken(Z(...satzBeutel(a), 'Rechne mit der Produktregel.', `P(${f}${f}) = {{a}}⁄${n} · {{b}}⁄${n} = {{c}}⁄${n * n}`), { a: a[f], b: a[f], c: lk(a[f] * a[f], [[2 * a[f], PA]]) }, hP1G,
        { bild: baumMit(ungekuerzt(a), 2), nachweis: [{ art: 'astwert', pfad: [f], luecke: 'a' }, { art: 'astwert', pfad: [f, f], luecke: 'b' }, RG(`{{a}}⁄${n} · {{b}}⁄${n} = {{c}}⁄${n * n}`)] }); },
    () => { const [r, bl] = wahl([[3, 1], [1, 3]]), f = wahl(['R', 'B']), p = q(f === 'R' ? r : bl, 4);
      return Br(Z('Ein Glücksrad hat 4 gleich große Felder.', `${r === 1 ? '1 Feld ist' : `${r} Felder sind`} rot, ${bl === 1 ? '1 Feld ist' : `${bl} Felder sind`} blau.`, 'Es wird zweimal gedreht.', `Bestimme P(${f}${f}).`), mal(p, p), [[plus(p, p), PA], [p, SS], [[1, 4], SF]], hP1G,
        { bild: { art: 'gluecksrad', felder: [...Array(r).fill('rot'), ...Array(bl).fill('blau')].map((name) => ({ name })) }, nachweis: [WERT(`${qt(p)} · ${qt(p)}`)] }); },
    () => { const a = beutel(), n = a.R + a.B, f = wahl(['R', 'B']), k = kind();
      return urteilT(Z(...satzBeutel(a), `${k} rechnet: P(${f}${f}) = ${a[f]}⁄${n} + ${a[f]}⁄${n} = ${2 * a[f]}⁄${n}`, 'Beurteile die Rechnung.'), qt(q(2 * a[f], n)), qt(q(a[f] * a[f], n * n)), `${a[f]}⁄${n} · ${a[f]}⁄${n}`, PA, [[qt(q(a[f], n)), SS]], hP1G); },
  ]);

  const hP1M = H('M', 'Produktregel: Multipliziere entlang des Pfades. Ohne Zurücklegen ändern sich auf der zweiten Stufe die Anzahlen.', 'Zeichne den Baum. Schreibe an jeden Ast, wie viele Kugeln noch da sind.');
  S(P1, 'M', [
    () => { const a = beutel(6, 9), n = a.R + a.B, f = a.R >= 2 && a.B >= 2 ? wahl(['R', 'B']) : a.R >= 2 ? 'R' : 'B';
      return Br(Z(...satzBeutel(a, false), `Bestimme P(${f}${f}).`, 'Kürze vollständig.'), pOhne(a, [f, f]), [[[a[f] * a[f], n * n], OZ], [[2 * a[f] - 1, n], PA], [[a[f], n], SS]], hP1M,
        { bild: baumAus(ohneStufe(a), 2), nachweis: [PFAD([`${f}-${f}`])] }); },
    () => { const a = beutel(6, 9), n = a.R + a.B;
      if (a.R < 2 || a.B < 2) return null;
      const b = baumAus((pf) => (pf.length === 0 ? ungekuerzt(a) : pf[0] === 'R' ? [['R', LUECKE('a', n - 1)], ['B', `${a.B}⁄${n - 1}`]] : [['R', `${a.R}⁄${n - 1}`], ['B', LUECKE('b', n - 1)]]), 2);
      return luecken(Z(...satzBeutel(a, false), 'Ergänze die leeren Äste.', `(a) = {{a}}⁄${n - 1}`, `(b) = {{b}}⁄${n - 1}`), { a: lk(a.R - 1, [[a.R, OZ]]), b: lk(a.B - 1, [[a.B, OZ]]) }, hP1M,
        { bild: b, nachweis: [{ art: 'ast', luecke: 'a' }, { art: 'ast', luecke: 'b' }] }); },
    () => { const p = wahl([0.6, 0.7, 0.8, 0.9]), k = kind();
      return Dz(Z(`${k} trifft beim Elfmeter mit der Wahrscheinlichkeit ${n2t(p)}.`, `${k} schießt zweimal.`, `Wie groß ist die Wahrscheinlichkeit, dass ${k} beide Male trifft?`, 'Gib das Ergebnis als Dezimalzahl an.'), p * p, [[2 * p, PA], [p, SS], [(1 - p) * (1 - p), SF]], hP1M,
        { bild: baumMit([['T', n2t(p)], ['D', n2t(Math.round((1 - p) * 10) / 10)]], 2), nachweis: [PFAD(['T-T'], null, { als: 'dezimal' })] }); },
    () => { const [z, nn] = wahl([[3, 4], [2, 3], [3, 5]]), p = [z, nn];
      return Br(Z(`Ein Glücksrad zeigt Rot mit der Wahrscheinlichkeit ${bt(z, nn)}.`, 'Es wird dreimal gedreht.', 'Bestimme P(RRR).', 'Kürze vollständig.'), mal(p, p, p), [[mal(p, p), SS], [[3 * z, nn], PA], [[z, nn], SS]], hP1M,
        { bild: baumMit([['R', p], ['N', [nn - z, nn]]], 3), nachweis: [PFAD(['R-R-R'])] }); },
    () => { const g = wahl([30, 40, 60, 70]);
      return Dz(Z(`An einer Ampel ist es mit ${g} % Wahrscheinlichkeit grün.`, 'Auf dem Schulweg kommen zwei solche Ampeln.', 'Wie groß ist die Wahrscheinlichkeit, dass beide grün sind?', 'Gib das Ergebnis in Prozent an.'), (g * g) / 100, [[2 * g, PA], [g, SS], [(g * g) / 10000, PD]], hP1M,
        { nachweis: [WERT(`${g} % · ${g} %`, null, { als: 'prozent' })] }, '%'); },
    () => { const a = beutel(7, 9), n = a.R + a.B;
      return luecken(Z('Im Heft: Zeichne das Baumdiagramm mit allen Ästen.', ...satzBeutel(a, false), `Kontrollwert: P(RR) = {{a}}⁄${n * (n - 1)}`), { a: lk(a.R * (a.R - 1), [[a.R * a.R, OZ]]) }, hP1M,
        { nachweis: [WERT(`${a.R}⁄${n} · ${a.R - 1}⁄${n - 1}`, 'a', { nenner: n * (n - 1) })] }); },
  ]);

  const hP1E = H('E', 'Gehe im Baum rückwärts: Die Wahrscheinlichkeit eines Pfades ist das Produkt seiner Äste. Ohne Zurücklegen ändert sich jede Stufe.');
  S(P1, 'E', [
    () => { const [z, nn] = wahl([[3, 4], [2, 3], [3, 5], [4, 5], [2, 5]]);
      return Br(Z('Ein Glücksrad wird zweimal gedreht.', `Die Wahrscheinlichkeit für zweimal Rot ist ${bt(z * z, nn * nn)}.`, 'Bestimme die Wahrscheinlichkeit für Rot bei einem Dreh.'), [z, nn], [[[z * z, 2 * nn * nn], SF], [[z * z, nn * nn], SS]], hP1E,
        { nachweis: [{ art: 'quadrat', von: bt(z * z, nn * nn) }] }); },
    () => Br(Z('Ein Würfel wird zweimal geworfen.', 'Der verkürzte Baum unterscheidet nur „6“ und „keine 6“.', 'Bestimme die Wahrscheinlichkeit, dass erst beim zweiten Wurf eine 6 fällt.'), [5, 36], [[[1, 36], SF], [[1, 6], SS], [[1, 1], PA]], hP1E,
      { bild: baumMit([['6', '1⁄6'], ['keine 6', '5⁄6']], 2), nachweis: [PFAD(['keine 6-6'])] }),
    () => { const n = wahl([8, 10, 12]), g = wahl([3, 4]);
      return Br(Z(`In einer Lostrommel liegen ${n} Lose, davon ${g} Gewinne.`, 'Drei Lose werden ohne Zurücklegen gezogen.', 'Bestimme die Wahrscheinlichkeit für drei Gewinne.'), pOhne({ G: g, N: n - g }, ['G', 'G', 'G']), [[[g * g * g, n * n * n], OZ], [[3 * g - 3, n], PA]], hP1E,
        { nachweis: [WERT(`${g}⁄${n} · ${g - 1}⁄${n - 1} · ${g - 2}⁄${n - 2}`)] }); },
    () => { const a = beutel(5, 8), n = a.R + a.B, k = kind();
      if (a.R < 2) return null;
      return urteilT(Z(...satzBeutel(a, false), `${k} rechnet: P(RR) = ${a.R}⁄${n} · ${a.R}⁄${n} = ${bt(a.R * a.R, n * n)}`, 'Beurteile die Rechnung.'), qt(q(a.R * a.R, n * n)), qt(pOhne(a, ['R', 'R'])), `${a.R}⁄${n} · ${a.R - 1}⁄${n - 1}`, OZ, [[qt(q(2 * a.R - 1, n)), PA]], hP1E); },
    () => { const n = zz(4, 8), p = q(2, n * (n - 1));
      return Nz(Z('In einem Beutel liegen 2 rote und einige blaue Kugeln.', 'Zwei Kugeln werden ohne Zurücklegen gezogen.', `Die Wahrscheinlichkeit für zweimal Rot ist ${qt(p)}.`, 'Wie viele blaue Kugeln liegen im Beutel?'), n - 2, [[n, SS], [n - 1, SF]], hP1E,
        { nachweis: [RG(`2⁄${n} · 1⁄${n - 1} = ${qt(p)}`, `${n} − 2 = ${n - 2}`)] }); },
    () => { const p = wahl([0.6, 0.7, 0.8]);
      return TR(luecken(Z('Im Heft: Zeichne das Baumdiagramm für drei Elfmeter.', `Ein Treffer gelingt mit der Wahrscheinlichkeit ${n2t(p)}.`, 'Kontrollwert: P(drei Treffer) = {{a}}'), { a: lk(L1(Math.round(p ** 3 * 1000) / 1000), [[L1(Math.round(3 * p * 10) / 10), PA]]) }, hP1E,
        { nachweis: [WERT(`${n2t(p)} · ${n2t(p)} · ${n2t(p)}`, 'a', { als: 'dezimal' })] })); },
  ]);

  // ================= P2: Summenregel =================
  const hP2F = H('F', 'Zu einem Ereignis gehören oft mehrere Pfade. Rechne jeden Pfad aus. Addiere dann.', 'Glücksrad mit Rot, Blau und Gelb. Einmal Rot und einmal Blau: RB und BR. 1⁄9 + 1⁄9 = 2⁄9.', 'Suche alle passenden Pfade. Addiere ihre Wahrscheinlichkeiten.');
  S(P2, 'F', [
    () => Br(Z('Eine Münze wird zweimal geworfen.', 'Die Pfade für „genau einmal Kopf“ sind markiert.', 'Bestimme die Wahrscheinlichkeit für genau einmal Kopf.'), [1, 2], [[[1, 4], SS], [[1, 16], PM]], hP2F,
      { bild: { ...baumMit(MUENZE2, 2, { werte: { 'K-K': '1⁄4', 'K-Z': '1⁄4', 'Z-K': '1⁄4', 'Z-Z': '1⁄4' } }), markiert: ['K-Z', 'Z-K'] }, nachweis: [PFAD(['K-Z', 'Z-K'])] }),
    () => luecken(Z('Eine Münze wird zweimal geworfen.', 'Zu „genau einmal Kopf“ gehören zwei Pfade.', 'Rechne.', '1⁄4 + 1⁄4 = {{a}}⁄4', 'Gekürzt ist das {{b}}⁄2.'), { a: lk(2, [[1, PM]]), b: 1 }, hP2F,
      { bild: { ...baumMit(MUENZE2, 2, { werte: { 'K-K': '1⁄4', 'K-Z': '1⁄4', 'Z-K': '1⁄4', 'Z-Z': '1⁄4' } }), markiert: ['K-Z', 'Z-K'] }, nachweis: [RG('1⁄4 + 1⁄4 = {{a}}⁄4', '{{a}}⁄4 = {{b}}⁄2'), PFAD(['K-Z', 'Z-K'], 'b', { nenner: 2 })] }),
    () => Nz(Z('Ein Glücksrad hat die Farben rot, blau und grün.', 'Es wird zweimal gedreht.', 'Wie viele Pfade gehören zu „zweimal die gleiche Farbe“?'), 3, [[1, SS], [9, SF], [6, SF]], hP2F,
      { bild: baumMit(RAD3, 2), nachweis: [PZAHL(['R-R', 'B-B', 'G-G'])] }),
    () => aw(Z('Eine Münze wird zweimal geworfen.', 'Das Ereignis heißt „mindestens einmal Kopf“.', 'Welcher Pfad gehört nicht dazu?'), [opt('ZZ', true), opt('KZ', false, SF), opt('KK', false, SF)], hP2F,
      { bild: baumMit(MUENZE2, 2), nachweis: [{ art: 'folgen', namen: ['K', 'Z'], stufen: 2, mindestens: ['K', 1], ohne: 'ZZ' }] }),
    () => Br(Z('Ein Glücksrad hat 3 gleich große Felder: rot, blau und grün.', 'Es wird zweimal gedreht.', 'Bestimme die Wahrscheinlichkeit für zweimal die gleiche Farbe.'), [1, 3], [[[1, 9], SS], [[1, 729], PM], [[3, 3], SF]], hP2F,
      { bild: { ...baumMit(RAD3, 2), markiert: ['R-R', 'B-B', 'G-G'] }, nachweis: [PFAD(['R-R', 'B-B', 'G-G'])] }),
    () => Br(Z('Ein Glücksrad hat 2 gleich große Felder mit den Zahlen 1 und 2.', 'Es wird zweimal gedreht.', 'Die beiden Zahlen werden addiert.', 'Bestimme die Wahrscheinlichkeit für die Summe 3.'), [1, 2], [[[1, 4], SS], [[1, 16], PM], [[3, 4], SF]], hP2F,
      { bild: baumMit([['1', halb], ['2', halb]], 2), nachweis: [PFAD(['1-2', '2-1'])] }),
  ]);

  const hP2G = H('G', 'Summenregel: Gehören mehrere Pfade zu einem Ereignis, addiere ihre Wahrscheinlichkeiten.', 'P(RB) = 6⁄25 und P(BR) = 6⁄25. Verschiedene Farben: 6⁄25 + 6⁄25 = 12⁄25.', 'Rechne jeden Pfad mit der Produktregel aus. Addiere dann.');
  S(P2, 'G', [
    () => { const a = beutel(), n = a.R + a.B;
      return Br(Z(...satzBeutel(a), 'Bestimme die Wahrscheinlichkeit für zweimal die gleiche Farbe.', 'Kürze vollständig.'), q(a.R * a.R + a.B * a.B, n * n), [[[a.R * a.R, n * n], SS], [mal([a.R * a.R, n * n], [a.B * a.B, n * n]), PM], [[a.R + a.B, n * n], PA]], hP2G,
        { bild: baumMit(ungekuerzt(a), 2), nachweis: [PFAD(['R-R', 'B-B'])] }); },
    () => { const a = beutel(), n = a.R + a.B;
      return luecken(Z(...satzBeutel(a), 'Rechne die Wahrscheinlichkeit für verschiedene Farben.', `P(RB) + P(BR) = {{a}}⁄${n * n} + {{b}}⁄${n * n} = {{c}}⁄${n * n}`), { a: a.R * a.B, b: a.R * a.B, c: lk(2 * a.R * a.B, [[a.R * a.B, SS]]) }, hP2G,
        { bild: baumMit(ungekuerzt(a), 2), nachweis: [PFAD(['R-B'], 'a', { nenner: n * n }), PFAD(['B-R'], 'b', { nenner: n * n }), RG(`{{a}}⁄${n * n} + {{b}}⁄${n * n} = {{c}}⁄${n * n}`)] }); },
    () => { const a = beutel(), n = a.R + a.B;
      return Br(Z(...satzBeutel(a), 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.', 'Kürze vollständig.'), q(2 * a.R * a.B, n * n), [[[a.R * a.B, n * n], SS], [mal([a.R * a.B, n * n], [a.R * a.B, n * n]), PM], [[a.R + a.B, n], PA]], hP2G,
        { nachweis: [WERT(`${a.R}⁄${n} · ${a.B}⁄${n} + ${a.B}⁄${n} · ${a.R}⁄${n}`)] }); },
    () => Br(Z('Ein Glücksrad hat 4 gleich große Felder: 3 rote und 1 blaues.', 'Es wird zweimal gedreht.', 'Bestimme die Wahrscheinlichkeit für genau einmal Blau.', 'Kürze vollständig.'), [3, 8], [[[3, 16], SS], [[9, 256], PM], [[1, 2], SF]], hP2G,
      { bild: baumMit([['R', '3⁄4'], ['B', '1⁄4']], 2), nachweis: [PFAD(['R-B', 'B-R'])] }),
    () => { const a = beutel(), n = a.R + a.B;
      return aw(Z(...satzBeutel(a), 'Welche Rechnung gehört zu „zwei verschiedene Farben“?'), [opt(`${a.R}⁄${n} · ${a.B}⁄${n} + ${a.B}⁄${n} · ${a.R}⁄${n}`, true), opt(`${a.R}⁄${n} · ${a.B}⁄${n}`, false, SS), opt(`${a.R}⁄${n} + ${a.B}⁄${n}`, false, PA)], hP2G,
        { bild: baumMit(ungekuerzt(a), 2), nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const a = beutel(), n = a.R + a.B, k = kind(), x = a.R * a.R, y = a.B * a.B;
      return urteilT(Z(...satzBeutel(a), `${k} rechnet für zweimal die gleiche Farbe: ${x}⁄${n * n} · ${y}⁄${n * n} = ${bt(x * y, n ** 4)}`, 'Beurteile die Rechnung.'), qt(q(x * y, n ** 4)), qt(q(x + y, n * n)), `${x}⁄${n * n} + ${y}⁄${n * n}`, PM, [[qt(q(x, n * n)), SS]], hP2G); },
  ]);

  const hP2M = H('M', 'Suche alle Pfade des Ereignisses. Rechne jeden Pfad mit der Produktregel und addiere sie mit der Summenregel.', 'Schreibe die Pfade untereinander, daneben ihre Wahrscheinlichkeit.');
  S(P2, 'M', [
    () => { const a = beutel(6, 9), n = a.R + a.B;
      return Br(Z(...satzBeutel(a, false), 'Bestimme die Wahrscheinlichkeit für zweimal die gleiche Farbe.', 'Kürze vollständig.'), plus(pOhne(a, ['R', 'R']), pOhne(a, ['B', 'B'])), [[q(a.R * a.R + a.B * a.B, n * n), OZ], [pOhne(a, ['R', 'R']), SS]], hP2M,
        { bild: baumAus(ohneStufe(a), 2), nachweis: [PFAD(['R-R', 'B-B'])] }); },
    () => { const w = wahl([['K', 'Kopf'], ['Z', 'Zahl']]);
      return Br(Z('Eine Münze wird dreimal geworfen.', `Bestimme die Wahrscheinlichkeit für genau zweimal ${w[1]}.`), [3, 8], [[[1, 8], SS], [[1, 4], SF], [[1, 2], SF]], hP2M,
        { bild: baumMit(MUENZE2, 3), nachweis: [PFAD(w[0] === 'K' ? ['K-K-Z', 'K-Z-K', 'Z-K-K'] : ['Z-Z-K', 'Z-K-Z', 'K-Z-Z'])] }); },
    () => { const p = wahl([0.6, 0.7, 0.8]), d = Math.round((1 - p) * 10) / 10;
      const k = kind();
      return Dz(Z(`${k} trifft beim Freiwurf mit der Wahrscheinlichkeit ${n2t(p)}.`, `${k} wirft zweimal.`, 'Wie groß ist die Wahrscheinlichkeit für genau einen Treffer?', 'Gib das Ergebnis als Dezimalzahl an.'), 2 * p * d, [[p * d, SS], [p * d * p * d, PM], [p + d, PA]], hP2M,
        { bild: baumMit([['T', n2t(p)], ['D', n2t(d)]], 2), nachweis: [PFAD(['T-D', 'D-T'], null, { als: 'dezimal' })] }); },
    () => { const g = wahl([30, 40, 60, 70]);
      return Dz(Z(`An einer Ampel ist es mit ${g} % Wahrscheinlichkeit grün.`, 'Auf dem Weg kommen zwei solche Ampeln.', 'Wie groß ist die Wahrscheinlichkeit, dass genau eine grün ist?', 'Gib das Ergebnis in Prozent an.'), (2 * g * (100 - g)) / 100, [[(g * (100 - g)) / 100, SS], [(2 * g * (100 - g)) / 10000, PD], [100, PA]], hP2M,
        { nachweis: [WERT(`${g} % · ${100 - g} % + ${100 - g} % · ${g} %`, null, { als: 'prozent' })] }, '%'); },
    () => { const p = wahl([0.6, 0.7, 0.8]), d = Math.round((1 - p) * 10) / 10, b = baumMit([['R', n2t(p)], ['B', n2t(d)]], 2);
      const w = (x) => lk(L1(Math.round(x * 100) / 100), [[L1(Math.round((x === p * p ? 2 * p : x === d * d ? 2 * d : p + d) * 100) / 100), PA]]);
      return TR(tabelle(Z(`Ein Glücksrad zeigt Rot mit der Wahrscheinlichkeit ${n2t(p)}.`, 'Es wird zweimal gedreht.', 'Ergänze die Tabelle.'), ['Pfad', 'Wahrscheinlichkeit'],
        [['RR', L('a')], ['RB', L('b')], ['BR', L('c')], ['BB', L('d')], ['verschiedene Farben', L('e')]],
        { a: w(p * p), b: w(p * d), c: w(p * d), d: w(d * d), e: lk(L1(Math.round(2 * p * d * 100) / 100), [[L1(Math.round(p * d * 100) / 100), SS]]) }, hP2M,
        { bild: b, nachweis: [PFAD(['R-R'], 'a', { als: 'dezimal' }), PFAD(['R-B'], 'b', { als: 'dezimal' }), PFAD(['B-R'], 'c', { als: 'dezimal' }), PFAD(['B-B'], 'd', { als: 'dezimal' }), PFAD(['R-B', 'B-R'], 'e', { als: 'dezimal' })] })); },
    () => { const [z] = wahl([[1], [3]]), nn = 4;
      return luecken(Z('Im Heft: Zeichne das Baumdiagramm mit allen Pfaden.', `Ein Glücksrad zeigt Rot mit der Wahrscheinlichkeit ${bt(z, nn)}, sonst Blau.`, 'Es wird zweimal gedreht.', 'Kontrollwert: P(verschiedene Farben) = {{a}}⁄16'), { a: lk(2 * z * (nn - z), [[z * (nn - z), SS]]) }, hP2M,
        { nachweis: [WERT(`${z}⁄${nn} · ${nn - z}⁄${nn} + ${nn - z}⁄${nn} · ${z}⁄${nn}`, 'a', { nenner: 16 })] }); },
  ]);

  const hP2E = H('E', 'Ein Ereignis besteht aus allen passenden Pfaden. Produktregel für jeden Pfad, Summenregel für das Ereignis.');
  S(P2, 'E', [
    () => { const a = { R: 3, B: 2 }, w = [['R', 'R', 'B'], ['R', 'B', 'R'], ['B', 'R', 'R']];
      return Br(Z('In einem Beutel liegen 3 rote und 2 blaue Kugeln.', 'Drei Kugeln werden ohne Zurücklegen gezogen.', 'Bestimme die Wahrscheinlichkeit für genau zwei rote Kugeln.'), plus(...w.map((p) => pOhne(a, p))), [[pOhne(a, w[0]), SS], [q(3 * 3 * 3 * 2, 125), OZ]], hP2E,
        { bild: baumAus(ohneStufe(a), 3), nachweis: [PFAD(w.map(key))] }); },
    () => { const p = wahl([0.6, 0.7, 0.8, 0.9]), d = Math.round((1 - p) * 10) / 10;
      return Dz(Z('Ein Glücksrad wird zweimal gedreht.', `Die Wahrscheinlichkeit für zweimal Rot ist ${n2t(Math.round(p * p * 100) / 100)}.`, 'Es gibt nur Rot und Blau.', 'Wie groß ist die Wahrscheinlichkeit für zwei verschiedene Farben?'), 2 * p * d, [[p * d, SS], [1 - p * p, SF]], hP2E,
        { nachweis: [RG(`${n2t(p)} · ${n2t(p)} = ${n2t(Math.round(p * p * 100) / 100)}`), WERT(`2 · ${n2t(p)} · ${n2t(d)}`, null, { als: 'dezimal' })] }); },
    () => Rd(Z('Ein Würfel wird dreimal geworfen.', 'Wie groß ist die Wahrscheinlichkeit für genau eine 6?', 'Gib das Ergebnis in Prozent an.', 'Runde auf eine Stelle nach dem Komma.'), pz(75 / 216), [[pz(25 / 216), SS], [pz(1 / 2), PA], [pz(1 / 216), SF]], hP2E,
      { nachweis: [WERT('3 · 1⁄6 · 5⁄6 · 5⁄6', null, { als: 'prozent', rund: 1 })] }, '%'),
    () => { const [z, nn] = wahl([[1, 2], [2, 3], [3, 4], [3, 5]]), p = [z, nn], g = plus(mal(p, p), mal(eins(p), eins(p))), v = eins(g);
      const fair = wert(g) === wert(v), a = wert(g) > wert(v);
      return aw(Z(`Ein Glücksrad zeigt Rot mit der Wahrscheinlichkeit ${bt(z, nn)}, sonst Blau.`, 'Es wird zweimal gedreht.', 'Anna gewinnt bei zweimal der gleichen Farbe, Ben bei zwei verschiedenen Farben.', 'Ist das Spiel fair?'),
        [opt('Fair. Beide haben die Wahrscheinlichkeit 1⁄2.', fair), opt('Nicht fair. Anna ist im Vorteil.', !fair && a, !fair && a ? undefined : SF), opt('Nicht fair. Ben ist im Vorteil.', !fair && !a, !fair && !a ? undefined : SF), !fair && opt('Fair. Es gibt für jeden zwei Pfade.', false, 'felder-statt-groesse')].filter(Boolean), hP2E,
        { nachweis: [{ art: 'fair', a: `${qt(p)} · ${qt(p)} + ${qt(eins(p))} · ${qt(eins(p))}`, b: `${qt(p)} · ${qt(eins(p))} + ${qt(eins(p))} · ${qt(p)}`, namen: ['Anna', 'Ben'] }] }); },
    () => Br(Z('Ein Würfel wird zweimal geworfen.', 'Der verkürzte Baum unterscheidet nur „6“ und „keine 6“.', 'Bestimme die Wahrscheinlichkeit für höchstens eine 6.'), [35, 36], [[[25, 36], SS], [[10, 36], SS], [[1, 36], SF]], hP2E,
      { bild: baumMit([['6', '1⁄6'], ['keine 6', '5⁄6']], 2), nachweis: [PFAD(['keine 6-keine 6', '6-keine 6', 'keine 6-6'])] }),
    () => luecken(Z('Im Heft: Zeichne den verkürzten Baum für drei Würfe mit einem Würfel.', 'Unterscheide nur „6“ und „keine 6“.', 'Kontrollwert: P(genau zwei Sechsen) = {{a}}⁄216'), { a: lk(15, [[5, SS], [25, SF]]) }, hP2E,
      { nachweis: [WERT('3 · 1⁄6 · 1⁄6 · 5⁄6', 'a', { nenner: 216 })] }),
  ]);
}
