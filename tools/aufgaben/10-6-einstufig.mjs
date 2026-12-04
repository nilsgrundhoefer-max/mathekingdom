// Aufgaben zu 10.6.1 „Einstufige Zufallsexperimente“ (L1, L2) nach ADR 0091.
// L1: Grundbegriffe und Laplace-Wahrscheinlichkeit (Würfel, Dodekaeder, Glücksrad, Beutel, Kreisel), Gegenereignis, Glücksrad mit Winkeln.
// L2: rückwärts von der Wahrscheinlichkeit auf Anzahlen und Winkel schließen, ein Zufallsgerät passend zusammenstellen (KV 69 Nr. 2e).
// F: immer ein Bild, zählen. G: Dodekaeder, Lose, geführte Schritte. M: Winkel, Kreisel, Prozent. E: zwei Bedingungen, Fehlersuche, Begründen.

import { S, TR, H, Z, zz, wahl, mische, kind, luecken, lk, opt, aw, daten, aussagen, AUFTRAG_AUSSAGEN, Br, Nz, Pr, WERT, RG, FREI, urteilT, q, bt, qt, ggt,
  LAP, RAD, KRS, ZIEHEN, bis, W6, passt, WUERFEL, zahlenrad, farbrad, winkelrad, beutel, kreisel, kombis, kugelText, feldText, FARBNAME, FARBWORT, suche, summe,
  SF, SS, GU, GF, RE, RA, PD, LI, FS } from './10-6-gemeinsam.mjs';

const L1 = '10.6.1-L1', L2 = '10.6.1-L2';
const DODE = 'Ein Dodekaeder ist ein Spielwürfel mit 12 gleichen Flächen.\nAuf den Flächen stehen die Zahlen 1 bis 12.';
const zaehl = (werte, regel) => werte.filter((w) => passt(regel, w)).length;
// Regeln mit Worten: [Regel, „eine Zahl …“].
const REGELN6 = [[{ gerade: true }, 'eine gerade Zahl'], [{ groesser: 4 }, 'eine Zahl größer als 4'], [{ kleiner: 3 }, 'eine Zahl kleiner als 3'], [{ groesser: 2 }, 'eine Zahl größer als 2'], [{ ungerade: true }, 'eine ungerade Zahl']];
const REGELN12 = [[{ groesser: 7 }, 'Zahl größer als 7'], [{ teilbar: 3 }, 'durch 3 teilbare Zahl'], [{ teilbar: 4 }, 'durch 4 teilbare Zahl'], [{ kleiner: 5 }, 'Zahl kleiner als 5'], [{ groesser: 9 }, 'Zahl größer als 9'], [{ hoechstens: 8 }, 'Zahl höchstens 8']];
// Glücksrad mit Winkeln, die sich gut kürzen lassen.
const RAEDER = [[['R', 120], ['B', 60], ['O', 48], ['G', 132]], [['R', 90], ['B', 60], ['G', 150], ['O', 60]], [['R', 150], ['B', 90], ['G', 120]], [['R', 72], ['B', 108], ['G', 180]], [['R', 135], ['B', 45], ['G', 180]], [['R', 100], ['B', 80], ['O', 60], ['G', 120]]];
const KREISEL1 = [['Kreis', 'Kreis*', 'Dreieck', 'Dreieck*', 'Quadrat'], ['Kreis*', 'Dreieck', 'Kreis', 'Quadrat*', 'Dreieck*', 'Kreis'], ['Dreieck', 'Kreis*', 'Quadrat', 'Kreis', 'Dreieck*'], ['Quadrat*', 'Kreis', 'Dreieck*', 'Kreis*', 'Quadrat', 'Dreieck', 'Kreis', 'Dreieck*']];

export function einstufig10() {
  // ================= L1: Wahrscheinlichkeit von Ereignissen =================
  const hF = H('F', 'Zähle die günstigen Ergebnisse und alle möglichen Ergebnisse. Die Wahrscheinlichkeit ist günstige durch mögliche.', 'Würfel, eine 5 oder 6: 2 von 6 Ergebnissen sind günstig. 2⁄6 = 1⁄3.', 'Zähle zuerst alle Ergebnisse. Zähle dann die günstigen und schreibe den Bruch. Kürze.');
  S(L1, 'F', [
    () => { const [r, t] = wahl(REGELN6);
      return Br(Z('Ein Würfel wird geworfen.', `Bestimme die Wahrscheinlichkeit für ${t}.`, 'Kürze vollständig.'), q(zaehl(bis(6), r), 6), [[[6 - zaehl(bis(6), r), 6], SF], [[zaehl(bis(6), r), 6 - zaehl(bis(6), r)], GU], [[1, 6], SS]], hF, { bild: WUERFEL, nachweis: [LAP(bis(6), r)] }); },
    () => { const k = zz(3, 7);
      return Br(Z('Das Glücksrad hat 8 gleich große Felder mit den Zahlen 1 bis 8.', `Bestimme die Wahrscheinlichkeit für eine Zahl kleiner als ${k}.`, 'Kürze vollständig.'), q(k - 1, 8), [[[k, 8], SS], [[9 - k, 8], SF], [[k - 1, 9 - k], GU]], hF, { bild: zahlenrad(8), nachweis: [LAP(bis(8), { kleiner: k })] }); },
    () => { const a = suche(() => ({ R: zz(1, 4), B: zz(1, 4), G: zz(1, 3) }), (x) => new Set(Object.values(x)).size === 3), f = wahl(['R', 'B', 'G']), n = summe(Object.values(a));
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Eine Kugel wird gezogen.', `Bestimme die Wahrscheinlichkeit für ${FARBNAME[f]}.`, 'Kürze vollständig.'), q(a[f], n), [[[a[f], n - a[f]], GU], [[1, 3], LI], [[n - a[f], n], SF]], hF, { bild: beutel(a), nachweis: [ZIEHEN(a, [[f]], true)] }); },
    () => { const [r, t] = wahl([[{ groesser: 8 }, 'größer als 8'], [{ kleiner: 4 }, 'kleiner als 4'], [{ groesser: 9 }, 'größer als 9'], [{ kleiner: 6 }, 'kleiner als 6']]), g = zaehl(bis(12), r);
      return luecken(Z('Das Glücksrad hat 12 gleich große Felder mit den Zahlen 1 bis 12.', `Das Ereignis heißt „Zahl ${t}“.`, 'Ergänze.', 'Mögliche Ergebnisse: {{a}}', 'Günstige Ergebnisse: {{b}}'), { a: lk(12, [[g, SF]]), b: lk(g, [[g + 1, SS], [12 - g, SF]]) }, hF,
        { bild: zahlenrad(12), nachweis: [LAP(bis(12), { mindestens: 1 }, { als: 'anzahl', luecke: 'a' }), LAP(bis(12), r, { als: 'anzahl', luecke: 'b' })] }); },
    () => { const k = wahl([1, 2, 3, 4]);
      return Br(Z('Das Glücksrad hat 10 gleich große Felder.', `${k === 1 ? '1 Feld ist' : `${k} Felder sind`} rot.`, 'Bestimme die Wahrscheinlichkeit für „nicht Rot“.', 'Kürze vollständig.'), q(10 - k, 10), [[q(k, 10), SF], [[10 - k, k], GU]], hF,
        { bild: farbrad({ R: k, B: 10 - k }), nachweis: [WERT(`1 − ${k}⁄10`)] }); },
    () => { const z = suche(() => mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, wahl([5, 6, 8])), (l) => { const u = l.filter((x) => x % 2).length; return u > 0 && u < l.length && 2 * u !== l.length; }), art = wahl(['ungerade', 'gerade']), g = z.filter((x) => (x % 2 === 1) === (art === 'ungerade')).length;
      return Br(Z(`In einem Beutel liegen ${z.length} Kugeln mit Zahlen.`, 'Eine Kugel wird gezogen.', `Bestimme die Wahrscheinlichkeit für eine ${art} Zahl.`, 'Kürze vollständig.'), q(g, z.length), [[q(z.length - g, z.length), SF], [[g, z.length - g], GU], [[1, 2], LI]], hF,
        { bild: { art: 'urne', gefaess: 'Beutel', kugeln: z.map(String) }, nachweis: [LAP(z, art === 'ungerade' ? { ungerade: true } : { gerade: true })] }); },
  ]);

  const hG = H('G', 'Bei einem Laplace-Experiment sind alle Ergebnisse gleich wahrscheinlich. Dann gilt: P = Anzahl der günstigen Ergebnisse durch Anzahl aller Ergebnisse.', ['Dodekaeder, Zahl größer als 10: 11 und 12 sind günstig. P = 2⁄12 = 1⁄6.', 'Würfel, Zahl kleiner als 3: 1 und 2 sind günstig. P = 2⁄6 = 1⁄3.'], 'Schreibe die günstigen Ergebnisse auf und zähle sie. Teile durch die Anzahl aller Ergebnisse und kürze.');
  S(L1, 'G', [
    () => { const [r, t] = wahl(REGELN12.filter(([x]) => x.groesser || x.kleiner || x.hoechstens)), g = zaehl(bis(12), r);
      return Br(Z(DODE, 'Das Dodekaeder wird einmal geworfen.', `Bestimme P(${t}).`, 'Kürze vollständig.'), q(g, 12), [[q(12 - g, 12), SF], [[g, 12 - g], GU], [q(g + 1, 12), SS]], hG, { nachweis: [LAP(bis(12), r)] }); },
    () => { const d = wahl([3, 4, 5]), g = zaehl(bis(12), { teilbar: d });
      return Br(Z(DODE, 'Das Dodekaeder wird einmal geworfen.', `Bestimme P(durch ${d} teilbare Zahl).`, 'Kürze vollständig.'), q(g, 12), [[[1, d], LI], [q(12 - g, 12), SF], [[g, 12 - g], GU]], hG, { nachweis: [LAP(bis(12), { teilbar: d })] }); },
    () => { const [n, g, h] = wahl([[200, 30, 10], [300, 45, 15], [120, 20, 4], [400, 60, 20], [250, 40, 10]]);
      return Br(Z(`In einer Lostrommel liegen ${n} Lose.`, `${g} Lose sind kleine Gewinne und ${h} Lose sind Hauptgewinne.`, 'Die anderen Lose sind Nieten.', 'Bestimme die Wahrscheinlichkeit für eine Niete.', 'Kürze vollständig.'), q(n - g - h, n), [[q(g + h, n), SF], [q(n - g, n), SS], [q(n - g - h, g + h), GU]], hG, { daten: daten(['Lose', 'Anzahl'], [['kleine Gewinne', String(g)], ['Hauptgewinne', String(h)], ['alle Lose', String(n)]]), nachweis: [WERT(`1 − (${g} + ${h})⁄${n}`)] }); },
    () => { const [u, o] = wahl([[5, 9], [4, 10], [3, 8], [6, 11], [2, 7]]), g = o - u - 1, k = q(g, 12);
      return luecken(Z(DODE, `Das Ereignis A heißt „größer als ${u} und kleiner als ${o}“.`, 'Ergänze.', 'Anzahl der günstigen Ergebnisse: {{a}}', 'P(A) gekürzt: {{b}}⁄{{c}}'), { a: lk(g, [[g + 1, SS], [g + 2, SS]]), b: lk(k[0], [[g, SS]]), c: lk(k[1], [[12, SS]]) }, hG,
        { nachweis: [LAP(bis(12), { zwischen: [u, o] }, { als: 'anzahl', luecke: 'a' }), RG(`${g}⁄12 = {{b}}⁄{{c}}`)] }); },
    () => { const a = suche(() => ({ R: zz(2, 5), B: zz(2, 5), G: zz(1, 4) }), (x) => summe(Object.values(x)) <= 12 && summe(Object.values(x)) >= 8), n = summe(Object.values(a)), f = wahl(['R', 'B', 'G']);
      return Br(Z(`Ein Glücksrad hat ${n} gleich große Felder: ${feldText(a)}.`, `Bestimme P(nicht ${FARBNAME[f]}).`, 'Kürze vollständig.'), q(n - a[f], n), [[q(a[f], n), SF], [[n - a[f], a[f]], GU], [[2, 3], LI]], hG, { bild: farbrad(a), nachweis: [WERT(`1 − ${a[f]}⁄${n}`)] }); },
    () => { const k = kind(), [r, b] = wahl([[3, 1], [1, 3], [5, 3], [3, 5], [5, 1]]), n = r + b;
      return urteilT(Z(`Ein Glücksrad hat ${n} gleich große Felder: ${feldText({ R: r, B: b })}.`, `${k} sagt: „Es gibt zwei Farben, also ist P(Rot) = 1⁄2.“`, 'Beurteile die Aussage.'), '1⁄2', qt(q(r, n)), `${r}⁄${n}`, LI, [[qt(q(b, n)), SF], [qt(q(Math.min(r, b), Math.max(r, b))), GU]], hG, { bild: farbrad({ R: r, B: b }) }); },
  ]);

  const hM = H('M', 'Am Glücksrad mit verschieden großen Feldern gilt P = Winkel des Feldes : 360°. Für das Gegenereignis gilt P(Ā) = 1 − P(A).', 'Schreibe den Winkel über 360 und kürze. Bei „nicht“ oder „kein“ rechnest du 1 minus die Wahrscheinlichkeit des Ereignisses.');
  S(L1, 'M', [
    () => { const t = wahl(RAEDER), [f, w] = wahl(t);
      return Br(Z('Das Glücksrad hat verschieden große Felder.', `Das Feld ${FARBNAME[f]} hat den Winkel ${w}°.`, `Bestimme P(${FARBNAME[f]}).`, 'Kürze vollständig.'), q(w, 360), [[[1, t.length], FS], [q(360 - w, 360), SF]], hM, { bild: winkelrad(t), nachweis: [RAD([[FARBWORT[f]]])] }); },
    () => { const d = wahl([5, 4, 3]), g = zaehl(bis(12), { nichtTeilbar: d });
      return Pr([DODE, `Bestimme die Wahrscheinlichkeit für „keine durch ${d} teilbare Zahl“.`], q(g, 12), [[q(12 - g, 12), SF], [[d - 1, d], LI]], hM, (o) => [LAP(bis(12), { nichtTeilbar: d }, o)]); },
    () => { const t = wahl(RAEDER.filter((x) => x.length === 4)), [[f1, w1], [f2, w2]] = mische(t).slice(0, 2);
      return Br(Z('Das Glücksrad wird einmal gedreht.', `Die Winkel sind: ${t.map(([f, w]) => `${FARBNAME[f]} ${w}°`).join(', ')}.`, `Bestimme P(${FARBNAME[f1]} oder ${FARBNAME[f2]}).`, 'Kürze vollständig.'), q(w1 + w2, 360), [[[2, 4], FS], [q(w1, 360), SS], [q(360 - w1 - w2, 360), SF]], hM, { bild: winkelrad(t), nachweis: [RAD([[FARBWORT[f1]], [FARBWORT[f2]]])] }); },
    () => { const fl = wahl(KREISEL1), b = kreisel(fl), s = wahl(['Kreis', 'Dreieck']), g = b.kreisel[0].felder.filter((f) => f.zeigt === s).length, n = fl.length;
      return Br(Z(`Der Kreisel hat ${n} gleich große Felder.`, 'Er wird gedreht und bleibt auf einer Kante liegen.', `Bestimme P(${s}).`, 'Kürze vollständig.'), q(g, n), [[[1, 3], LI], [q(n - g, n), SF], [[g, n - g], GU]], hM, { bild: b, nachweis: [KRS({ zeigt: s })] }); },
    () => { const [n, a, was, kein] = wahl([[32, 4, 'Asse', 'kein Ass'], [32, 8, 'Herzkarten', 'keine Herzkarte'], [52, 4, 'Könige', 'kein König'], [52, 13, 'Kreuzkarten', 'keine Kreuzkarte'], [32, 12, 'Bildkarten', 'keine Bildkarte']]);
      return Pr([`In einem Kartenspiel mit ${n} Karten sind ${a} ${was}.`, 'Eine Karte wird gezogen.', `Bestimme die Wahrscheinlichkeit für „${kein}“.`], q(n - a, n), [[q(a, n), SF], [[n - a, n + a], GU]], hM, (o) => [WERT(`1 − ${a}⁄${n}`, null, o)]); },
    () => { const t = wahl(RAEDER.filter((x) => x.every(([, w]) => w * x.length !== 360))), [f, w] = wahl(t), k = kind(), zahlwort = t.length === 3 ? 'drei' : 'vier';
      return urteilT(Z(`Das Glücksrad hat ${zahlwort} verschieden große Felder.`, `Das Feld ${FARBNAME[f]} hat den Winkel ${w}°.`, `${k} sagt: „Es gibt ${zahlwort} Felder, also ist P(${FARBNAME[f]}) = ${bt(1, t.length)}.“`, 'Beurteile die Aussage.'), bt(1, t.length), qt(q(w, 360)), `${w}⁄360`, FS, [[qt(q(360 - w, 360)), SF], [qt(q(w, 180)), SS]], hM, { bild: winkelrad(t) }); },
  ]);

  const hE = H('E', 'Zähle genau, welche Ergebnisse zum Ereignis gehören. Prüfe zuerst, ob alle Ergebnisse gleich wahrscheinlich sind.');
  S(L1, 'E', [
    () => { const fl = wahl(KREISEL1), b = kreisel(fl), s = wahl(['Kreis', 'Dreieck']), g = b.kreisel[0].felder.filter((f) => f.zeigt === s && f.grau).length, n = fl.length, alle = b.kreisel[0].felder.filter((f) => f.zeigt === s).length;
      if (!g || g === alle) return null;
      return Br(Z('Der Kreisel wird gedreht und bleibt auf einer Kante liegen.', `Bestimme die Wahrscheinlichkeit für ein graues Feld mit ${s}.`, 'Kürze vollständig.'), q(g, n), [[q(alle, n), SS], [q(b.kreisel[0].felder.filter((f) => f.grau).length, n), SS], [[g, alle], SF]], hE, { bild: b, nachweis: [KRS({ zeigt: s, grau: { genau: 1 } })] }); },
    () => Pr([DODE, 'Bestimme die Wahrscheinlichkeit für eine Primzahl.'], [5, 12], [[[6, 12], SS], [[7, 12], SF], [[4, 12], SS]], hE, (o) => [LAP(bis(12), { prim: true }, o)]),
    () => { const [n, d] = wahl([[50, 6], [40, 7], [60, 8], [50, 4], [80, 9]]), g = zaehl(bis(n), { teilbar: d });
      return Br(Z(`In einer Lostrommel liegen Lose mit den Nummern 1 bis ${n}.`, 'Ein Los wird gezogen.', `Bestimme die Wahrscheinlichkeit für eine Nummer, die durch ${d} teilbar ist.`, 'Kürze vollständig.'), q(g, n), [[[1, d], LI], [q(g + 1, n), SS], [q(n - g, n), SF]], hE, { nachweis: [LAP(bis(n), { teilbar: d })] }); },
    () => { const k = kind();
      return urteilT(Z('Zwei Münzen werden geworfen.', `${k} sagt: „Es gibt drei Ergebnisse: zweimal Kopf, zweimal Zahl und gemischt. Also ist P(gemischt) = 1⁄3.“`, 'Beurteile die Aussage.'), '1⁄3', '1⁄2', '1⁄4 + 1⁄4', LI, [['1⁄4', RE], ['2⁄3', SF]], hE); },
    () => { const p = wahl([35, 15, 45, 65, 12.5, 37.5]), t = String(p).replace('.', ',');
      return Nz(Z('Ein Glücksrad hat ein blaues Feld.', `Es gilt P(Blau) = ${t} %.`, 'Bestimme den Winkel des blauen Feldes in Grad.'), (p * 360) / 100, [[p, PD], [360 - (p * 360) / 100, SF], [(p * 360) / 10, PD]], hE, { einheit: '°', nachweis: [WERT(`${t} % · 360`)] }); },
    () => { const l = mische([['Beim Dodekaeder ist jede der 12 Zahlen gleich wahrscheinlich.', true], ['Bei zwei Würfeln sind alle Augensummen von 2 bis 12 gleich wahrscheinlich.', false, LI], ['Bei einem Glücksrad mit verschieden großen Feldern zählt der Winkel, nicht die Anzahl der Felder.', true], ['Eine Reißzwecke fällt gleich oft auf den Kopf wie auf die Seite, weil es zwei Ergebnisse gibt.', false, LI], ['Die Wahrscheinlichkeiten von Ereignis und Gegenereignis ergeben zusammen 1.', true]]).slice(0, 4);
      return aussagen(Z('Prüfe die Aussagen über Zufallsexperimente.', AUFTRAG_AUSSAGEN(l)), l, hE); },
  ]);

  // ================= L2: rückwärts und zusammenstellen =================
  const h2F = H('F', 'Die Wahrscheinlichkeit sagt, welcher Anteil günstig ist. 1⁄2 heißt: die Hälfte aller Felder oder Kugeln.', '8 Felder, Wahrscheinlichkeit 1⁄4 für Rot: 8 : 4 = 2 rote Felder.', 'Zähle alle Felder oder Kugeln. Nimm dann den Anteil davon.');
  S(L2, 'F', [
    () => { const a = zweiFarbenKlein(), n = a.R + a.B;
      return luecken(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Ergänze.', 'Kugeln im Beutel: {{a}}', `Wahrscheinlichkeit für Rot: {{b}}⁄${n}`), { a: lk(n, [[a.R, SF]]), b: lk(a.R, [[a.B, SF]]) }, h2F,
        { bild: beutel(a), nachweis: [RG(`${a.R} + ${a.B} = {{a}}`), ZIEHEN(a, [['R']], true, { luecke: 'b', nenner: n })] }); },
    () => { const [n, z, nn] = wahl([[8, 1, 4], [8, 3, 4], [8, 1, 2], [6, 1, 3], [6, 2, 3], [10, 2, 5], [10, 1, 2], [12, 1, 4], [12, 2, 3]]);
      return Nz(Z(`Das Glücksrad hat ${n} gleich große Felder.`, `Die Wahrscheinlichkeit für Rot soll ${bt(z, nn)} sein.`, 'Bestimme die Anzahl der roten Felder.'), (n * z) / nn, [[z, SS], [nn, SS], [n - (n * z) / nn, SF]], h2F, { bild: farbrad({ W: n }), nachweis: [WERT(`${z}⁄${nn} · ${n}`)] }); },
    () => { const r = zz(1, 3), b = r + zz(1, 4);
      return Nz(Z(`In einem Beutel liegen ${kugelText({ R: r, B: b })} Kugeln.`, 'Rot und Blau sollen gleich wahrscheinlich sein.', 'Bestimme, wie viele rote Kugeln dazukommen müssen.'), b - r, [[b, SF], [r + b, SF], [b - r + 1, SS]], h2F, { bild: beutel({ R: r, B: b }), nachweis: [WERT(`${b} − ${r}`)] }); },
    () => { const r = zz(2, 4), b = zz(2, 5), g = 10 - r - b;
      if (g < 1) return null;
      return luecken(Z('Ein Glücksrad hat 10 gleich große Felder.', `${r} Felder sind rot und ${b} Felder sind blau.`, 'Die anderen Felder sind grün.', 'Ergänze.', 'Grüne Felder: {{a}}', 'Wahrscheinlichkeit für Grün: {{b}}⁄10'), { a: lk(g, [[r + b, SF]]), b: lk(g, [[r + b, SF]]) }, h2F,
        { bild: farbrad({ R: r, B: b, G: g }), nachweis: [RG(`10 − ${r} − ${b} = {{a}}`), ZIEHEN({ R: r, B: b, G: g }, [['G']], true, { luecke: 'b', nenner: 10, verdeckt: true })] }); },
    () => { const [n, z, nn] = wahl([[12, 1, 4], [12, 1, 3], [10, 1, 5], [12, 1, 6], [9, 1, 3], [8, 1, 4], [10, 1, 2]]);
      return Nz(Z(`In einem Beutel liegen ${n} Kugeln.`, 'Ihre Farbe ist noch nicht zu sehen.', `Die Wahrscheinlichkeit für Blau ist ${bt(z, nn)}.`, 'Bestimme die Anzahl der blauen Kugeln.'), (n * z) / nn, [[nn, SS], [n - (n * z) / nn, SF], [n - nn, SF]], h2F, { bild: { art: 'urne', gefaess: 'Beutel', kugeln: Array(n).fill('?') }, nachweis: [WERT(`${z}⁄${nn} · ${n}`)] }); },
    () => { const [r, b] = wahl([[2, 4], [1, 5], [2, 6], [1, 7], [3, 5]]);
      return Nz(Z(`Das Glücksrad hat ${r + b} gleich große Felder: ${feldText({ R: r, B: b })}.`, 'Rot und Blau sollen gleich wahrscheinlich sein.', 'Bestimme, wie viele blaue Felder rot gefärbt werden müssen.'), (b - r) / 2, [[b - r, SS], [b, SF], [(r + b) / 2, SF]], h2F, { bild: farbrad({ R: r, B: b }), nachweis: [WERT(`(${b} − ${r}) : 2`)] }); },
  ]);

  const h2G = H('G', 'Rückwärts rechnest du: Anzahl = Wahrscheinlichkeit · Anzahl aller Ergebnisse.', ['20 Kugeln, P(Rot) = 2⁄5: 2⁄5 · 20 = 8 rote Kugeln.', '30 Lose, P(Gewinn) = 1⁄6: 1⁄6 · 30 = 5 Gewinne.'], 'Nimm die Wahrscheinlichkeit mit der Anzahl aller Kugeln, Felder oder Lose mal.');
  S(L2, 'G', [
    () => { const [n, z, nn] = wahl([[20, 2, 5], [24, 3, 8], [30, 2, 3], [18, 5, 6], [40, 3, 8], [36, 5, 12], [25, 3, 5]]);
      return Nz(Z(`In einem Beutel liegen ${n} Kugeln.`, `Es gilt P(Rot) = ${bt(z, nn)}.`, 'Bestimme die Anzahl der roten Kugeln.'), (n * z) / nn, [[z, SS], [n - (n * z) / nn, SF], [n / nn, SS]], h2G, { nachweis: [WERT(`${z}⁄${nn} · ${n}`)] }); },
    () => { const [n, a, b] = wahl([[12, [1, 3], [1, 4]], [12, [1, 2], [1, 6]], [24, [1, 3], [3, 8]], [20, [2, 5], [1, 4]], [18, [1, 3], [1, 2]]]), g = n - (n * a[0]) / a[1] - (n * b[0]) / b[1];
      return Nz(Z(`Ein Glücksrad hat ${n} gleich große Felder.`, `Es gilt P(Rot) = ${bt(...a)} und P(Blau) = ${bt(...b)}.`, 'Die anderen Felder sind grün.', 'Bestimme die Anzahl der grünen Felder.'), g, [[(n * a[0]) / a[1], SS], [n - g, SF], [(n * b[0]) / b[1], SS]], h2G, { nachweis: [WERT(`${n} − ${bt(...a)} · ${n} − ${bt(...b)} · ${n}`)] }); },
    () => { const [a, n] = wahl([[{ R: 2, B: 1, G: 1 }, 20], [{ R: 1, B: 2, G: 3 }, 24], [{ R: 3, B: 1, G: 2 }, 18], [{ R: 1, B: 1, G: 2 }, 16], [{ R: 2, B: 3, G: 1 }, 30]]), f = summe(Object.values(a));
      return luecken(Z(`Ein Glücksrad hat ${f} gleich große Felder: ${feldText(a)}.`, `Ein Beutel mit ${n} Kugeln soll das Glücksrad ersetzen.`, 'Jede Farbe soll gleich wahrscheinlich bleiben.', 'Ergänze die Anzahlen der Kugeln.', 'Rot: {{a}}', 'Blau: {{b}}', 'Grün: {{c}}'),
        { a: lk((a.R * n) / f, [[a.R, SS]]), b: lk((a.B * n) / f, [[a.B, SS]]), c: lk((a.G * n) / f, [[a.G, SS]]) }, h2G, { bild: farbrad(a), nachweis: [RG(`${a.R}⁄${f} · ${n} = {{a}}`, `${a.B}⁄${f} · ${n} = {{b}}`, `${a.G}⁄${f} · ${n} = {{c}}`)] }); },
    () => { const [g, nn] = wahl([[5, 8], [4, 10], [6, 5], [3, 12], [8, 6], [10, 20]]);
      return Nz(Z(`In einer Lostrommel sollen ${g} Gewinne liegen.`, `Es soll P(Gewinn) = ${bt(1, nn)} gelten.`, 'Bestimme, wie viele Lose insgesamt in der Lostrommel liegen müssen.'), g * nn, [[g * nn - g, SF], [nn, SS], [g + nn, SS]], h2G, { nachweis: [WERT(`${g} : 1⁄${nn}`)] }); },
    () => { const r = zz(2, 4), b = zz(3, 6), d = zz(1, 3);
      return Br(Z(`In einem Beutel liegen ${kugelText({ R: r, B: b })} Kugeln.`, d === 1 ? 'Es kommt 1 rote Kugel dazu.' : `Es kommen ${d} rote Kugeln dazu.`, 'Bestimme P(Rot) für den neuen Beutel.', 'Kürze vollständig.'), q(r + d, r + b + d), [[q(r + d, r + b), SS], [q(r, r + b), SS], [q(r + d, b), GU]], h2G, { bild: beutel({ R: r, B: b }), nachweis: [WERT(`(${r} + ${d})⁄(${r} + ${b} + ${d})`)] }); },
    () => { const k = kind(), [[r1, n1], [r2, n2]] = wahl([[[2, 5], [3, 10]], [[3, 4], [5, 8]], [[1, 2], [4, 10]], [[2, 3], [5, 9]]]), d = q(r1 * n2 - r2 * n1, n1 * n2);
      return aw(Z(`In Beutel A sind ${r1} von ${n1} Kugeln rot.`, `In Beutel B sind ${r2} von ${n2} Kugeln rot.`, `${k} sagt: „In Beutel B ist Rot wahrscheinlicher, denn dort liegen mehr rote Kugeln.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. In Beutel A ist Rot wahrscheinlicher: ${bt(r1, n1)} − ${bt(r2, n2)} = ${qt(d)}.`, true), opt('Stimmt.', false, RA), opt('Stimmt nicht. Rot ist in beiden Beuteln gleich wahrscheinlich.', false, SF)], h2G, { daten: daten(['Beutel', 'rote Kugeln', 'alle Kugeln'], [['A', String(r1), String(n1)], ['B', String(r2), String(n2)]]), nachweis: [RG(`${bt(r1, n1)} − ${bt(r2, n2)} = ${qt(d)}`)] }); },
  ]);

  const h2M = H('M', 'Winkel = P · 360°. Für einen Beutel mit gleichen Wahrscheinlichkeiten teilst du alle Winkel durch denselben Wert.', 'Kürze alle Brüche Winkel⁄360 auf den gleichen Nenner. Die Zähler sind die Anzahlen der Kugeln.');
  S(L2, 'M', [
    () => { const t = wahl([[['R', 120], ['B', 60], ['O', 48], ['G', 132]], [['R', 100], ['B', 80], ['O', 60], ['G', 120]], [['R', 135], ['B', 45], ['O', 90], ['G', 90]], [['R', 72], ['B', 108], ['O', 36], ['G', 144]], [['R', 150], ['B', 30], ['O', 60], ['G', 120]]]), g = t.map(([, w]) => w).reduce(ggt), n = 360 / g;
      return luecken(Z('Das Glücksrad soll durch einen Beutel mit Kugeln ersetzt werden.', `Die Winkel sind: ${t.map(([f, w]) => `${FARBNAME[f]} ${w}°`).join(', ')}.`, 'Jede Farbe soll gleich wahrscheinlich bleiben.', 'Bestimme die kleinstmögliche Anzahl der Kugeln.', 'Kugeln insgesamt: {{n}}', 'Rot: {{a}}', 'Blau: {{b}}', 'Orange: {{c}}', 'Grün: {{d}}'),
        { n: lk(n, [[360, SS], [2 * n, SS]]), a: lk(t[0][1] / g, [[t[0][1], SS]]), b: lk(t[1][1] / g, [[t[1][1], SS]]), c: lk(t[2][1] / g, [[t[2][1], SS]]), d: lk(t[3][1] / g, [[t[3][1], SS]]) }, h2M,
        { bild: winkelrad(t), nachweis: [WERT(`360 : ${g}`, 'n'), RG(...t.map(([, w], i) => `${w}⁄360 · {{n}} = {{${'abcd'[i]}}}`))] }); },
    () => { const p = wahl([0.35, 0.15, 0.45, 0.2, 0.125, 0.65]);
      return Nz(Z('Ein Glücksrad hat ein rotes Feld.', `Es gilt P(Rot) = ${String(p).replace('.', ',')}.`, 'Bestimme den Winkel des roten Feldes in Grad.'), Math.round(p * 360), [[Math.round(p * 100), PD], [Math.round(360 - p * 360), SF]], h2M, { einheit: '°', nachweis: [WERT(`${String(p).replace('.', ',')} · 360`)] }); },
    () => { const [rb, z, nn] = wahl([[8, 1, 3], [9, 1, 4], [12, 1, 4], [10, 1, 3], [6, 2, 5], [9, 2, 5], [12, 3, 7]]), x = (rb * z) / (nn - z), r = zz(2, rb - 2);
      if (!Number.isInteger(x)) return null;
      return Nz(Z(`In einem Beutel liegen ${kugelText({ R: r, B: rb - r })} Kugeln.`, 'Dazu kommen grüne Kugeln.', `Danach gilt P(Grün) = ${bt(z, nn)}.`, 'Bestimme die Anzahl der grünen Kugeln.'), x, [[(rb * z) / nn, SS], [rb + x, SF], [nn - z, SS]], h2M, { nachweis: [RG(`${x}⁄${rb + x} = ${bt(z, nn)}`, `${rb + x} − ${rb} = ${x}`)] }); },
    () => { const [r, b] = wahl([[150, 90], [120, 100], [135, 105], [80, 160], [200, 70], [45, 195]]);
      return Br(Z('Ein Glücksrad hat drei Felder.', `Das rote Feld hat den Winkel ${r}° und das blaue Feld den Winkel ${b}°.`, 'Das dritte Feld ist grün.', 'Bestimme P(Grün).', 'Kürze vollständig.'), q(360 - r - b, 360), [[[1, 3], FS], [q(r + b, 360), SF]], h2M, { nachweis: [WERT(`(360 − ${r} − ${b})⁄360`)] }); },
    () => { const [n, z, nn] = wahl([[8, 3, 4], [6, 2, 3], [10, 3, 5], [8, 5, 8], [12, 3, 4], [9, 2, 3]]);
      return Nz(Z(`Ein Kreisel hat ${n} gleich große Felder.`, 'Jedes Feld ist grau oder weiß.', `Es soll P(grau) = ${bt(z, nn)} gelten.`, 'Bestimme die Anzahl der weißen Felder.'), n - (n * z) / nn, [[(n * z) / nn, SF], [nn - z, SS]], h2M, { nachweis: [WERT(`${n} − ${bt(z, nn)} · ${n}`)] }); },
    () => { const k = kind(), [n, a] = wahl([[200, 124], [500, 315], [250, 160], [400, 268]]), d = String(a / n).replace('.', ',');
      return aw(Z(`${k} wirft eine Reißzwecke ${n}-mal.`, `Sie landet ${a}-mal auf dem Kopf und ${n - a}-mal auf der Seite.`, `${k} sagt: „Es gibt zwei Ergebnisse. Also ist P(Kopf) = 1⁄2.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Die beiden Ergebnisse sind nicht gleich wahrscheinlich. Ein Schätzwert ist ${a}⁄${n} = ${d}.`, true), opt('Stimmt.', false, LI), opt(`Stimmt nicht. Die Wahrscheinlichkeit ist genau ${a}⁄${n - a}.`, false, GU), opt('Stimmt nicht. Bei einer Reißzwecke gibt es keine Wahrscheinlichkeit.', false, SF)], h2M, { nachweis: [RG(`${a}⁄${n} = ${d}`), FREI('Die Reißzwecke ist kein Laplace-Experiment; die relative Häufigkeit ist ein Schätzwert.')] }); },
  ]);

  const h2E = H('E', 'Stelle eine Gleichung für die gesuchte Anzahl oder den gesuchten Winkel auf. Alle Wahrscheinlichkeiten ergeben zusammen 1, alle Winkel zusammen 360°.');
  S(L2, 'E', [
    () => { const t = wahl([[['R', 100], ['B', 80], ['O', 60], ['G', 120]], [['R', 160], ['B', 40], ['O', 100], ['G', 60]], [['R', 96], ['B', 72], ['O', 48], ['G', 144]], [['R', 126], ['B', 54], ['O', 90], ['G', 90]], [['R', 105], ['B', 75], ['O', 45], ['G', 135]]]), g = t.map(([, w]) => w).reduce(ggt), n = 360 / g;
      return luecken(Z('Ein Glücksrad soll durch einen Kreisel mit gleich großen Feldern ersetzt werden.', `Die Winkel sind: ${t.map(([f, w]) => `${FARBNAME[f]} ${w}°`).join(', ')}.`, 'Jede Farbe soll gleich wahrscheinlich bleiben.', 'Bestimme die kleinstmögliche Anzahl der Felder.', 'Felder insgesamt: {{n}}', 'Rot: {{a}}', 'Blau: {{b}}', 'Orange: {{c}}', 'Grün: {{d}}'),
        { n: lk(n, [[360, SS], [2 * n, SS]]), a: lk(t[0][1] / g), b: lk(t[1][1] / g), c: lk(t[2][1] / g), d: lk(t[3][1] / g) }, h2E, { nachweis: [WERT(`360 : ${g}`, 'n'), RG(...t.map(([, w], i) => `${w}⁄360 · {{n}} = {{${'abcd'[i]}}}`))] }); },
    () => { const [z, nn] = wahl([[3, 4], [2, 3], [4, 5], [3, 5]]), b = wahl([2, 3, 4, 6]), r = zz(1, 3), x = (z * (r + b) - nn * r) / (nn - z);
      if (!Number.isInteger(x) || x < 1) return null;
      return Nz(Z(`In einem Beutel liegen ${kugelText({ R: r, B: b })} Kugeln.`, 'Es kommen rote Kugeln dazu.', `Danach gilt P(Rot) = ${bt(z, nn)}.`, 'Bestimme, wie viele rote Kugeln dazukommen.'), x, [[r + x, SF], [r + b + x, SF], [(z * (r + b)) / nn, SS]], h2E, { nachweis: [RG(`${r + x}⁄${r + b + x} = ${bt(z, nn)}`, `${r + x} − ${r} = ${x}`)] }); },
    () => { const [n, p, k] = wahl([[200, 0.15, 6], [300, 0.12, 4], [400, 0.2, 8], [250, 0.24, 5], [500, 0.18, 9]]), g = Math.round(n * p);
      return Nz(Z(`In einer Lostrommel liegen ${n} Lose.`, `Es gilt P(Gewinn) = ${String(p).replace('.', ',')}.`, `Jeder ${k}. Gewinn ist ein Hauptgewinn.`, 'Bestimme die Anzahl der Hauptgewinne.'), g / k, [[g, SS], [n / k, SS], [n - g, SF]], h2E, { nachweis: [WERT(`${String(p).replace('.', ',')} · ${n} : ${k}`)] }); },
    () => { const [d1, d2] = wahl([[2, 3], [2, 5], [3, 4], [3, 5]]), l = bis(12).filter((x) => x % d1 === 0 || x % d2 === 0);
      return Br(Z(DODE, `Bestimme die Wahrscheinlichkeit für eine Zahl, die durch ${d1} oder durch ${d2} teilbar ist.`, 'Kürze vollständig.'), q(l.length, 12), [[q(Math.floor(12 / d1) + Math.floor(12 / d2), 12), SS], [q(12 - l.length, 12), SF], [q(Math.floor(12 / d1), 12), SS]], h2E, { nachweis: [LAP(bis(12), { in: l })] }); },
    () => { const g = wahl([60, 90, 120, 150, 30]), b = (360 - g) / 3;
      return Nz(Z('Ein Glücksrad hat ein rotes, ein blaues und ein grünes Feld.', `Das grüne Feld hat den Winkel ${g}°.`, 'Rot ist doppelt so wahrscheinlich wie Blau.', 'Bestimme den Winkel des blauen Feldes in Grad.'), b, [[2 * b, SF], [(360 - g) / 2, SS], [360 - g, SS]], h2E, { einheit: '°', nachweis: [RG(`${b} + 2 · ${b} + ${g} = 360`, `(360 − ${g}) : 3 = ${b}`)] }); },
    () => { const fl = wahl(KREISEL1), b = kreisel(fl), n = fl.length, g = fl.filter((x) => x.endsWith('*')).length, k = kind();
      return urteilT(Z(`Der Kreisel hat ${n} gleich große Felder.`, `${k} sagt: „${g} Felder sind grau und ${n - g} Felder sind weiß. Also ist P(grau) = ${bt(g, n - g)}.“`, 'Beurteile die Aussage.'), qt(q(g, n - g)), qt(q(g, n)), `${g}⁄${n}`, GU, [[qt(q(n - g, n)), SF], ['1⁄2', LI]], h2E, { bild: b }); },
  ]);
}
// Zwei Farben mit wenigen Kugeln, nie gleich viele.
function zweiFarbenKlein() { for (;;) { const r = zz(1, 5), b = zz(1, 5); if (r !== b && r + b >= 4 && r + b <= 8) return { R: r, B: b }; } }
