// Aufgaben zu 10.6.2 „Mehrstufige Zufallsexperimente mit Zurücklegen“ (Z1, Z2) nach ADR 0091.
// Z1: Produktregel und Summenregel bei zwei Stufen: Beutel mit Zurücklegen, Glücksrad zweimal, zwei Würfel (Tabelle der Augensummen),
//     zwei Kreisel (Prüfung 2023, A2 Nr. 5), Rubbellos (B3a).
// Z2: Gegenereignis bei „mindestens“ und „höchstens“, drei Stufen, auf E vier und mehr Stufen mit Taschenrechner.
// F: fertiger Baum oder Tabelle mit markierten Feldern. G: zwei Stufen geführt. M: Winkel, Kreisel, drei Stufen. E: rückwärts, Fehlersuche.

import { S, TR, H, Z, zz, wahl, mische, kind, luecken, lk, zl, opt, aw, L1, Br, Nz, Pr, WERT, PFAD, PZAHL, RG, FREI, urteilT, baumAus, baumMit, q, mal, plus, eins, bt, qt, hoch, LUECKE,
  FELD, RAD, KRS, ZIEHEN, W6, felder, regelText, tab2, WUERFEL, zahlenrad, farbrad, winkelrad, beutel, kreisel, kombis, kugelText, feldText, FARBNAME, FARBWORT, EINE, suche, summe, zweiFarben, heft,
  PA, PM, AN, NP, GF, RE, SF, SS, GU, LI, FS } from './10-6-gemeinsam.mjs';

const Z1 = '10.6.2-Z1', Z2 = '10.6.2-Z2';
const ung = (a) => { const n = summe(Object.values(a)); return Object.entries(a).map(([f, k]) => [f, `${k}⁄${n}`]); };
const MIT = 'Zwei Kugeln werden nacheinander mit Zurücklegen gezogen.';
const satz = (a, gefaess = 'Beutel') => [`In einem ${gefaess} liegen ${kugelText(a)} Kugeln.`, MIT];
const radSatz = (a) => { const n = summe(Object.values(a)); return [`Das Glücksrad hat ${n} gleich große Felder: ${feldText(a)}.`, 'Es wird zweimal gedreht.']; };
const zahl = (regel) => felder(regel).length;
const MUENZE = [['K', '1⁄2'], ['Z', '1⁄2']];
// Glücksräder mit Winkeln für zwei Drehungen.
const RAEDER = [[['R', 120], ['B', 90], ['G', 150]], [['R', 90], ['B', 180], ['G', 90]], [['R', 120], ['B', 60], ['G', 180]], [['R', 150], ['B', 90], ['G', 120]], [['R', 60], ['B', 120], ['G', 180]], [['R', 144], ['B', 72], ['G', 144]]];
const pw = (t, f) => q(t.find(([x]) => x === f)[1], 360);
// Zwei Kreisel wie in der Prüfung: Symbole und graue Felder.
const PAARE2 = [[['Kreis', 'Dreieck*', 'Kreis*', 'Quadrat', 'Dreieck'], ['Dreieck', 'Kreis*', 'Quadrat*', 'Kreis']], [['Kreis*', 'Dreieck', 'Quadrat', 'Kreis'], ['Kreis', 'Dreieck*', 'Dreieck', 'Quadrat*', 'Kreis*', 'Dreieck']],
  [['Dreieck', 'Kreis*', 'Kreis', 'Quadrat*', 'Dreieck*', 'Kreis'], ['Quadrat', 'Kreis*', 'Dreieck', 'Kreis', 'Dreieck*']], [['Kreis', 'Kreis*', 'Dreieck', 'Quadrat*'], ['Dreieck*', 'Kreis', 'Dreieck', 'Quadrat', 'Kreis*']]];
const zaehlK = (b, f) => kombis(b).filter(f).length;
const EIN = { Kreis: 'einen Kreis', Dreieck: 'ein Dreieck', Quadrat: 'ein Quadrat' };

export function mitZuruecklegen10() {
  // ================= Z1: Produktregel und Summenregel =================
  const hF = H('F', 'Bei zwei Würfeln zählst du die Felder in der Tabelle. Im Baumdiagramm multiplizierst du die Brüche entlang eines Pfades.', 'Augensumme 3: Die Felder 1 + 2 und 2 + 1 passen. 2 von 36 Feldern: 2⁄36 = 1⁄18.', 'Zähle die markierten Felder und teile durch 36. Im Baum: Nimm die Brüche am Pfad mal.');
  S(Z1, 'F', [
    () => { const k = wahl([4, 5, 6, 8, 9, 10]), g = zahl({ gleich: k });
      return Br(Z('Zwei Würfel werden geworfen.', 'Die Tabelle zeigt alle 36 Augensummen.', `Die Felder mit der Augensumme ${k} sind markiert.`, `Bestimme die Wahrscheinlichkeit für die Augensumme ${k}.`, 'Kürze vollständig.'), q(g, 36), [[[1, 11], LI], [[1, 36], SS], [[k, 36], SF]], hF, { bild: tab2({ gleich: k }), nachweis: [FELD({ gleich: k })] }); },
    () => luecken(Z('Zwei Würfel werden geworfen.', 'Die Tabelle zeigt alle Augensummen.', 'Die Felder mit einem Pasch sind markiert.', 'Ergänze.', 'Felder in der Tabelle: {{a}}', 'Felder mit Pasch: {{b}}'), { a: lk(36, [[12, SS], [11, LI]]), b: lk(6, [[1, SS]]) }, hF,
      { bild: tab2({ pasch: true }), nachweis: [FELD({ mindestens: 2 }, { als: 'anzahl', luecke: 'a', ohneMarke: true }), FELD({ pasch: true }, { als: 'anzahl', luecke: 'b' })] }),
    () => { const a = zweiFarben(4, 6), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Eine Kugel wird gezogen und wieder zurückgelegt.', 'Dann wird noch einmal gezogen.', `Der Pfad ${f}-${f} ist markiert.`, `Bestimme die Wahrscheinlichkeit für zweimal ${FARBNAME[f]}.`, 'Kürze vollständig.'), q(a[f] * a[f], n * n), [[[2 * a[f], n], PA], [[a[f], n], SS], [[2 * a[f], 2 * n], PA]], hF,
        { bild: { ...baumMit(ung(a), 2), markiert: [`${f}-${f}`] }, nachweis: [PFAD([`${f}-${f}`])] }); },
    () => { const [r, t] = wahl([[{ groesser: 9 }, 'größer als 9'], [{ groesser: 10 }, 'größer als 10'], [{ kleiner: 5 }, 'kleiner als 5'], [{ kleiner: 4 }, 'kleiner als 4'], [{ groesser: 8 }, 'größer als 8']]), g = zahl(r);
      return Br(Z('Zwei Würfel werden geworfen.', `Markiert sind alle Felder mit einer Augensumme ${t}.`, `Bestimme die Wahrscheinlichkeit für eine Augensumme ${t}.`, 'Kürze vollständig.'), q(g, 36), [[[36 - g, 36], SF], [[g, 11], LI], [[g, 12], SS]], hF, { bild: tab2(r), nachweis: [FELD(r)] }); },
    () => { const [r, n] = wahl([[1, 4], [1, 3], [2, 5], [1, 5]]), b = n - r, w = { 'R-R': bt(r * r, n * n), 'R-B': bt(r * b, n * n), 'B-R': bt(r * b, n * n), 'B-B': bt(b * b, n * n) };
      return Br(Z(...radSatz({ R: r, B: b }), 'Am Ende jedes Pfades steht seine Wahrscheinlichkeit.', 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.', 'Kürze vollständig.'), q(2 * r * b, n * n), [[[r * b, n * n], SS], mal([r * b, n * n], [r * b, n * n]) && [mal([r * b, n * n], [r * b, n * n]), PM], [[r * r + b * b, n * n], SF]], hF,
        { bild: { ...baumMit(ung({ R: r, B: b }), 2, { werte: w }), markiert: ['R-B', 'B-R'] }, nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const a = zweiFarben(4, 6), n = a.R + a.B;
      return luecken(Z(`In einem Beutel liegen ${kugelText(a)} Kugeln.`, 'Zwei Kugeln werden nacheinander gezogen.', 'Die erste Kugel wird wieder zurückgelegt.', 'Ergänze die Rechnung für den markierten Pfad.', `${a.R}⁄${n} · ${a.B}⁄${n} = {{a}}⁄${n * n}`), { a: lk(a.R * a.B, [[a.R + a.B, PA], [2 * a.R * a.B, SF]]) }, hF,
        { bild: { ...baumMit(ung(a), 2), markiert: ['R-B'] }, nachweis: [RG(`${a.R}⁄${n} · ${a.B}⁄${n} = {{a}}⁄${n * n}`), PFAD(['R-B'], 'a', { nenner: n * n })] }); },
  ]);

  const hG = H('G', 'Produktregel: Entlang eines Pfades multiplizierst du. Summenregel: Gehören mehrere Pfade zum Ereignis, addierst du sie.', ['Rot 2⁄5, zweimal drehen: P(RR) = 2⁄5 · 2⁄5 = 4⁄25.', 'P(RB) + P(BR) = 6⁄25 + 6⁄25 = 12⁄25.'], 'Schreibe die Pfade des Ereignisses auf. Rechne jeden Pfad mit der Produktregel und addiere dann.');
  S(Z1, 'G', [
    () => { const a = zweiFarben(5, 8), n = a.R + a.B, f = wahl(['R', 'B']);
      return Br(Z(...satz(a), `Bestimme P(${f}${f}).`, 'Kürze vollständig.'), q(a[f] * a[f], n * n), [[[2 * a[f], n], PA], [[a[f], n], SS], [[a[f] * (a[f] - 1), n * (n - 1)], SF]], hG, { bild: beutel(a), nachweis: [ZIEHEN(a, [[f, f]], true)] }); },
    () => { const r = wahl([{ groesser: 8 }, { kleiner: 6 }, { mindestens: 10 }, { hoechstens: 4 }, { gleich: 7 }, { gleich: 8 }]), g = zahl(r);
      return Br(Z('Zwei Würfel werden geworfen.', 'Die Tabelle zeigt alle Augensummen.', `Bestimme P(${regelText(r)}).`, 'Kürze vollständig.'), q(g, 36), [[[g, 11], LI], [[36 - g, 36], SF], [[g + 1, 36], SS], [[g - 1, 36], SS]], hG, { bild: tab2(), nachweis: [FELD(r)] }); },
    () => { const a = zweiFarben(5, 8), n = a.R + a.B;
      const b = baumAus((pf) => (pf.length === 0 ? [['R', LUECKE('a', n)], ['B', `${a.B}⁄${n}`]] : pf[0] === 'R' ? ung(a) : [['R', `${a.R}⁄${n}`], ['B', LUECKE('b', n)]]), 2);
      return luecken(Z(...radSatz(a), 'Zwei Äste im Baumdiagramm sind leer.', 'Ergänze sie.', `(a) = {{a}}⁄${n}`, `(b) = {{b}}⁄${n}`), { a: lk(a.R, [[a.B, AN]]), b: lk(a.B, [[a.R, AN], [a.B - 1, SF]]) }, hG, { bild: b, nachweis: [{ art: 'ast', luecke: 'a' }, { art: 'ast', luecke: 'b' }] }); },
    () => { const a = zweiFarben(4, 8), n = a.R + a.B, [x, y] = wahl([['R', 'B'], ['B', 'R']]);
      return Br(Z(...radSatz(a), `Bestimme P(${x}${y}): erst ${FARBNAME[x]}, dann ${FARBNAME[y]}.`, 'Kürze vollständig.'), q(a.R * a.B, n * n), [[[a.R + a.B, 2 * n], PA], [[2 * a.R * a.B, n * n], SF], [[a.R * a.B, n], SF]], hG, { bild: farbrad(a), nachweis: [ZIEHEN(a, [[x, y]], true)] }); },
    () => { const a = zweiFarben(5, 8), n = a.R + a.B;
      return Br(Z(...satz(a), 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.', 'Kürze vollständig.'), q(2 * a.R * a.B, n * n), [[[a.R * a.B, n * n], RE], [mal([a.R * a.B, n * n], [a.R * a.B, n * n]), PM], [[a.R * a.R + a.B * a.B, n * n], SF]], hG, { bild: baumMit(ung(a), 2), nachweis: [PFAD(['R-B', 'B-R'])] }); },
    () => { const k = kind(), s = wahl([6, 7, 8]), g = zahl({ gleich: s });
      return urteilT(Z('Zwei Würfel werden geworfen.', `${k} sagt: „Es gibt 11 Augensummen, also ist P(Augensumme ${s}) = 1⁄11.“`, 'Beurteile die Aussage.'), '1⁄11', qt(q(g, 36)), `${g}⁄36`, LI, [['1⁄36', SS], [qt(q(s, 36)), SF]], hG, { bild: tab2() }); },
  ]);

  const hM = H('M', 'Am Glücksrad mit Winkeln gilt P = Winkel : 360°. Bei zwei Würfeln gibt es 36 gleich wahrscheinliche Ergebnisse, bei zwei Kreiseln Felder mal Felder.', 'Schreibe alle Ergebnisse auf, die zum Ereignis gehören. Achte auf beide Reihenfolgen.');
  S(Z1, 'M', [
    () => { const t = wahl(RAEDER), [x, y] = mische(['R', 'B', 'G']);
      return Br(Z('Das Glücksrad wird zweimal gedreht.', `Bestimme P(erst ${FARBNAME[x]}, dann ${FARBNAME[y]}).`, 'Kürze vollständig.'), mal(pw(t, x), pw(t, y)), [[[1, 9], FS], [plus(pw(t, x), pw(t, y)), PA], [mal([2, 1], pw(t, x), pw(t, y)), SF]], hM, { bild: winkelrad(t), nachweis: [RAD([[FARBWORT[x], FARBWORT[y]]])] }); },
    () => { const t = wahl(RAEDER), [x, y] = mische(['R', 'B', 'G']), p = mal([2, 1], pw(t, x), pw(t, y));
      return Pr(['Das Glücksrad wird zweimal gedreht.', `Bestimme die Wahrscheinlichkeit für einmal ${FARBNAME[x]} und einmal ${FARBNAME[y]}.`, 'Die Reihenfolge ist egal.'], p, [[mal(pw(t, x), pw(t, y)), RE], [[2, 9], FS], [plus(pw(t, x), pw(t, y)), PA]], hM, (o) => [RAD([[FARBWORT[x], FARBWORT[y]], [FARBWORT[y], FARBWORT[x]]], o)], { bild: winkelrad(t) }); },
    () => { const r = wahl([{ groesser: 9 }, { kleiner: 5 }, { mindestens: 9 }, { hoechstens: 5 }, { teilbar: 4 }, { teilbar: 5 }, { ungerade: true, groesser: 6 }]), g = zahl(r), text = r.ungerade ? 'ungerade Augensumme größer als 6' : regelText(r);
      return Br(Z('Zwei Würfel werden geworfen.', `Bestimme P(${text}).`, 'Kürze vollständig.'), q(g, 36), [[[g, 11], LI], [[36 - g, 36], SF], [[g - 1, 36], SS], [[g + 1, 36], SS]], hM, { nachweis: [FELD(r, { links: W6, oben: W6, zeichen: '+' })] }); },
    () => { const b = kreisel(...wahl(PAARE2)), g = zaehlK(b, ([x, y]) => x.zeigt === y.zeigt), n = kombis(b).length;
      return Br(Z('Zwei Kreisel werden gedreht.', 'Jeder bleibt auf einer Kante liegen.', 'Bestimme die Wahrscheinlichkeit für zwei gleiche Symbole.', 'Kürze vollständig.'), q(g, n), [[[1, 3], LI], [[n - g, n], SF], [[g, b.kreisel[0].felder.length + b.kreisel[1].felder.length], PA]], hM, { bild: b, nachweis: [KRS({ symbolGleich: true })] }); },
    () => { const b = kreisel(...wahl(PAARE2)), [s1, s2] = wahl([['Kreis', 'Dreieck'], ['Kreis', 'Quadrat'], ['Dreieck', 'Quadrat']]), ein = zaehlK(b, ([x, y]) => x.zeigt === s1 && y.zeigt === s2), g = ein + zaehlK(b, ([x, y]) => x.zeigt === s2 && y.zeigt === s1), n = kombis(b).length;
      return Br(Z('Zwei Kreisel werden gedreht.', 'Jeder bleibt auf einer Kante liegen.', `Bestimme die Wahrscheinlichkeit für ${EIN[s1]} und ${EIN[s2]}.`, 'Kürze vollständig.'), q(g, n), [[[ein, n], RE], [[n - g, n], SF], [[2, 9], LI]], hM, { bild: b, nachweis: [KRS({ symbole: [s1, s2] })] }); },
    () => { const t = wahl(RAEDER), k = kind(), [x, y] = mische(['R', 'B', 'G']), px = pw(t, x), py = pw(t, y), ein = mal(px, py);
      return urteilT(Z('Das Glücksrad wird zweimal gedreht.', `Gesucht ist die Wahrscheinlichkeit für einmal ${FARBNAME[x]} und einmal ${FARBNAME[y]}.`, `${k} rechnet: ${qt(px)} · ${qt(py)} = ${qt(ein)}`, 'Beurteile die Rechnung.'), qt(ein), qt(mal([2, 1], ein)), `${qt(px)} · ${qt(py)} + ${qt(py)} · ${qt(px)}`, RE, [[qt(plus(px, py)), PA], [qt(mal(ein, ein)), PM]], hM, { bild: winkelrad(t) }); },
  ]);

  const hE = H('E', 'Prüfe, ob die Reihenfolge eine Rolle spielt. Rückwärts: Aus P(zweimal Rot) = p · p bekommst du p mit der Wurzel.');
  S(Z1, 'E', [
    () => { const [zehner, einer, g] = wahl([[['2', '3', '6', '7'], ['0', '3', '5', '8'], 60], [['1', '4', '5', '8'], ['2', '4', '6', '9'], 45], [['3', '5', '6', '9'], ['1', '3', '7', '8'], 56], [['2', '4', '7', '9'], ['0', '2', '5', '6'], 42]]), n = felder({ groesser: g }, zehner, einer, 'zahl').length;
      return Br(Z('Ein Rubbellos hat einen Zehnerstreifen und einen Einerstreifen mit je 4 Feldern.', `Zehnerstreifen: ${zehner.join(', ')}. Einerstreifen: ${einer.join(', ')}.`, 'Auf jedem Streifen wird ein Feld freigerubbelt.', 'Die beiden Ziffern bilden eine zweistellige Zahl.', `Bestimme P(Zahl größer als ${g}).`, 'Kürze vollständig.'), q(n, 16), [[[16 - n, 16], SF], [[n - 1, 16], SS], [[n + 1, 16], SS]], hE,
        { bild: tab2(null, zehner, einer, 'zahl'), nachweis: [FELD({ groesser: g })] }); },
    () => { const [z, n] = wahl([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6], [2, 5]]), w = (360 * z) / n;
      return Nz(Z('Ein Glücksrad hat ein rotes Feld.', 'Es wird zweimal gedreht.', `Es gilt P(zweimal Rot) = ${bt(z * z, n * n)}.`, 'Bestimme den Winkel des roten Feldes in Grad.'), w, [[(360 * z * z) / (n * n), SS], [360 - w, SF], [(180 * z) / n, SF]], hE, { einheit: '°', nachweis: [RG(`${z}⁄${n} · ${z}⁄${n} = ${bt(z * z, n * n)}`, `${z}⁄${n} · 360 = ${w}`)] }); },
    () => { const t = wahl(RAEDER), ps = t.map(([f]) => pw(t, f)), gleich = plus(...ps.map((p) => mal(p, p)));
      return Pr(['Das Glücksrad wird zweimal gedreht.', 'Bestimme die Wahrscheinlichkeit für zwei verschiedene Farben.'], eins(gleich), [[gleich, GF], [[2, 3], FS], [mal(...ps), SF]], hE, (o) => [RAD(t.map(([f]) => [FARBWORT[f], FARBWORT[f]]), { gegen: true, ...o })], { bild: winkelrad(t) }); },
    () => { const k = kind();
      return aw(Z('Zwei Würfel werden geworfen.', `${k} sagt: „Ein Pasch ist seltener als die Augensumme 7.“`, 'Beurteile die Aussage.'), [opt('Stimmt nicht. Beide haben die Wahrscheinlichkeit 6⁄36 = 1⁄6.', true), opt('Stimmt.', false, LI), opt('Stimmt nicht. Ein Pasch ist häufiger, denn es gibt 6 Zahlen.', false, SF), opt('Stimmt nicht. Beide haben die Wahrscheinlichkeit 1⁄11.', false, LI)], hE,
        { nachweis: [RG('6⁄36 = 1⁄6'), FELD({ gleich: 7 }, { links: W6, oben: W6, zeichen: '+', als: 'anzahl', luecke: null, option: true }), FREI('Sechs Felder zeigen einen Pasch, sechs Felder die Augensumme 7.')] }); },
    () => { const [f, w] = wahl([['R', 120], ['B', 90], ['R', 150], ['B', 60], ['R', 135], ['B', 80]]), [r, t, g] = wahl([[{ gerade: true }, 'eine gerade Zahl', 3], [{ groesser: 4 }, 'eine Zahl größer als 4', 2], [{ gleich: 6 }, 'eine 6', 1], [{ kleiner: 5 }, 'eine Zahl kleiner als 5', 4]]);
      return Br(Z('Ein Würfel wird geworfen und ein Glücksrad gedreht.', `Das Feld ${FARBNAME[f]} hat den Winkel ${w}°.`, `Bestimme die Wahrscheinlichkeit für ${t} und ${FARBNAME[f]}.`, 'Kürze vollständig.'), mal([g, 6], [w, 360]), [[plus([g, 6], [w, 360]), PA], [[g, 6], SS], [[w, 360], SS], [mal([g, 6], [360 - w, 360]), SF]], hE, { nachweis: [WERT(`${g}⁄6 · ${w}⁄360`)] }); },
    () => { const k = kind(), [x, y] = wahl([[1, 6], [2, 5], [3, 4], [2, 6]]);
      return urteilT(Z('Zwei Würfel werden geworfen.', `Gesucht ist die Wahrscheinlichkeit für „eine ${x} und eine ${y}“.`, `${k} rechnet: 1⁄6 · 1⁄6 = 1⁄36`, 'Beurteile die Rechnung.'), '1⁄36', '1⁄18', '1⁄6 · 1⁄6 + 1⁄6 · 1⁄6', RE, [['1⁄3', PA], ['1⁄12', SF], ['1⁄6', SS]], hE); },
  ]);

  // ================= Z2: Gegenereignis und drei Stufen =================
  const h2F = H('F', '„Mindestens einmal“ ist das Gegenteil von „keinmal“. Rechne 1 minus die Wahrscheinlichkeit für keinmal.', 'Keinmal Rot hat die Wahrscheinlichkeit 4⁄9. Mindestens einmal Rot: 1 − 4⁄9 = 5⁄9.', 'Suche den Pfad für „keinmal“. Ziehe seine Wahrscheinlichkeit von 1 ab.');
  S(Z2, 'F', [
    () => { const [r, n] = wahl([[1, 3], [1, 4], [2, 5], [1, 5], [3, 4]]), b = n - r;
      return Br(Z(...radSatz({ R: r, B: b }), 'Der Pfad B-B ist markiert.', 'Bestimme die Wahrscheinlichkeit für mindestens einmal Rot.', 'Kürze vollständig.'), eins(q(b * b, n * n)), [[[b * b, n * n], GF], [[2 * r, n], NP], [[r * r, n * n], SS]], h2F,
        { bild: { ...baumMit(ung({ R: r, B: b }), 2, { werte: { 'B-B': bt(b * b, n * n) } }), markiert: ['B-B'] }, nachweis: [PFAD(['R-R', 'R-B', 'B-R'])] }); },
    () => { const [r, n] = wahl([[1, 3], [1, 4], [2, 5], [3, 5], [1, 5]]), b = n - r;
      return luecken(Z(...radSatz({ R: r, B: b }), 'Keinmal Rot heißt: zweimal Blau.', 'Ergänze.', `Zweimal Blau: ${b}⁄${n} · ${b}⁄${n} = {{a}}⁄${n * n}`, `Mindestens einmal Rot: {{b}}⁄${n * n}`), { a: lk(b * b, [[2 * b, PA]]), b: lk(n * n - b * b, [[b * b, GF], [r * r, SS]]) }, h2F,
        { bild: baumMit(ung({ R: r, B: b }), 2), nachweis: [RG(`${b}⁄${n} · ${b}⁄${n} = {{a}}⁄${n * n}`), PFAD(['R-R', 'R-B', 'B-R'], 'b', { nenner: n * n })] }); },
    () => aw(Z('Eine Münze wird zweimal geworfen.', 'Das Ereignis heißt „mindestens einmal Kopf“.', 'Kreuze das Gegenereignis an.'), [opt('zweimal Zahl', true), opt('zweimal Kopf', false, GF), opt('genau einmal Kopf', false, GF)], h2F,
      { bild: baumMit(MUENZE, 2), nachweis: [{ art: 'gegen', namen: ['K', 'Z'], stufen: 2, a: { mindestens: ['K', 1] }, richtig: { genau: ['Z', 2] } }] }),
    () => Br(Z('Zwei Würfel werden geworfen.', 'Die Felder mit einem Pasch sind markiert.', 'Bestimme die Wahrscheinlichkeit für „kein Pasch“.', 'Kürze vollständig.'), [5, 6], [[[1, 6], GF], [[30, 6], GU], [[35, 36], SS]], h2F, { bild: tab2({ pasch: true }), nachweis: [FELD({ pasch: true }, { gegen: true })] }),
    () => { const [r, n] = wahl([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), b = n - r;
      return Br(Z(...radSatz({ R: r, B: b }), 'Der Pfad R-R ist markiert.', 'Bestimme die Wahrscheinlichkeit für „nicht zweimal Rot“.', 'Kürze vollständig.'), eins(q(r * r, n * n)), [[[r * r, n * n], GF], [[2 * r * b, n * n], SS], [[b * b, n * n], SS]], h2F,
        { bild: { ...baumMit(ung({ R: r, B: b }), 2, { werte: { 'R-R': bt(r * r, n * n) } }), markiert: ['R-R'] }, nachweis: [PFAD(['R-B', 'B-R', 'B-B'])] }); },
    () => (wahl([true, false])
      ? Nz(Z('Eine Münze wird zweimal geworfen.', 'Bestimme die Anzahl der Pfade für „mindestens einmal Kopf“.'), 3, [[1, SS], [2, SS], [4, SF]], h2F, { bild: baumMit(MUENZE, 2), nachweis: [PZAHL(['K-K', 'K-Z', 'Z-K'])] })
      : Nz(Z('Ein Glücksrad hat 3 gleich große Felder: rot, blau und grün.', 'Es wird zweimal gedreht.', 'Bestimme die Anzahl der Pfade für „mindestens einmal Rot“.'), 5, [[1, SS], [4, GF], [9, SF], [2, SS]], h2F, { bild: baumMit([['R', '1⁄3'], ['B', '1⁄3'], ['G', '1⁄3']], 2), nachweis: [PZAHL(['R-R', 'R-B', 'R-G', 'B-R', 'G-R'])] })),
  ]);

  const h2G = H('G', 'P(mindestens einmal) = 1 − P(keinmal). P(höchstens einmal) bei zwei Stufen = 1 − P(zweimal).', ['Mindestens eine 6 bei zwei Würfen: 1 − 5⁄6 · 5⁄6 = 11⁄36.', 'Höchstens einmal Rot bei P(Rot) = 1⁄3: 1 − 1⁄3 · 1⁄3 = 8⁄9.'], 'Schreibe das Gegenereignis in Worten auf. Rechne es mit der Produktregel und ziehe es von 1 ab.');
  S(Z2, 'G', [
    () => { const a = zweiFarben(4, 7), n = a.R + a.B;
      return Br(Z(...satz(a), 'Bestimme die Wahrscheinlichkeit für mindestens einmal Rot.', 'Kürze vollständig.'), eins(q(a.B * a.B, n * n)), [[[a.B * a.B, n * n], GF], [[2 * a.R, n], NP], [[a.R * a.R, n * n], SS]], h2G, { bild: beutel(a), nachweis: [ZIEHEN(a, [['B', 'B']], true, { gegen: true })] }); },
    () => { const [t, x] = wahl([['keine 6', [25, 36]], ['mindestens eine 6', [11, 36]]]);
      return Br(Z('Ein Würfel wird zweimal geworfen.', `Bestimme P(${t}).`, 'Kürze vollständig.'), x, [[eins(x), GF], [[1, 3], NP], [[1, 36], SS], [[5, 6], SS]], h2G, { bild: WUERFEL, nachweis: [WERT(t === 'keine 6' ? '5⁄6 · 5⁄6' : '1 − 5⁄6 · 5⁄6')] }); },
    () => { const a = zweiFarben(4, 8), n = a.R + a.B;
      return Br(Z(...radSatz(a), 'Bestimme die Wahrscheinlichkeit für höchstens einmal Rot.', 'Kürze vollständig.'), eins(q(a.R * a.R, n * n)), [[[a.R * a.R, n * n], GF], [[2 * a.R * a.B, n * n], SS], [[a.B * a.B, n * n], SS]], h2G, { bild: farbrad(a), nachweis: [ZIEHEN(a, [['R', 'R']], true, { gegen: true })] }); },
    () => { const n = wahl([4, 5, 8, 10]), k = zz(1, n), m = (n - 1) * (n - 1);
      return luecken(Z(`Das Glücksrad hat ${n} gleich große Felder mit den Zahlen 1 bis ${n}.`, 'Es wird zweimal gedreht.', 'Ergänze die Rechnung.', `P(keine ${k}) = ${n - 1}⁄${n} · ${n - 1}⁄${n} = {{a}}⁄${n * n}`, `P(mindestens eine ${k}) = {{b}}⁄${n * n}`), { a: lk(m, [[2 * (n - 1), PA]]), b: lk(n * n - m, [[m, GF], [2 * n, NP], [1, SS]]) }, h2G,
        { bild: zahlenrad(n), nachweis: [RG(`${n - 1}⁄${n} · ${n - 1}⁄${n} = {{a}}⁄${n * n}`, `1 − {{a}}⁄${n * n} = {{b}}⁄${n * n}`)] }); },
    () => { const [r, aus] = wahl([[{ mindestens: 4 }, 3], [{ mindestens: 3 }, 1], [{ hoechstens: 10 }, 3], [{ hoechstens: 11 }, 1], [{ mindestens: 5 }, 6]]);
      return Br(Z('Zwei Würfel werden geworfen.', 'Die Tabelle zeigt alle Augensummen.', `Bestimme P(${regelText(r)}).`, 'Kürze vollständig.'), q(36 - aus, 36), [[[aus, 36], GF], [[36 - aus, aus], GU], [[35 - aus, 36], SS]], h2G, { bild: tab2(), nachweis: [FELD(r)] }); },
    () => { const k = kind();
      return urteilT(Z('Ein Würfel wird zweimal geworfen.', 'Gesucht ist P(mindestens eine 6).', `${k} rechnet: 1⁄6 + 1⁄6 = 1⁄3`, 'Beurteile die Rechnung.'), '1⁄3', '11⁄36', '1 − 5⁄6 · 5⁄6', NP, [['25⁄36', GF], ['1⁄36', SS]], h2G, { bild: WUERFEL }); },
  ]);

  const h2M = H('M', 'Bei „mindestens“ und „höchstens“ ist das Gegenereignis oft nur ein Pfad: P(A) = 1 − P(Ā). Bei drei Stufen multiplizierst du drei Brüche.', 'Formuliere Ā in Worten. Rechne P(Ā) mit der Produktregel und ziehe das Ergebnis von 1 ab.');
  S(Z2, 'M', [
    () => { const b = kreisel(...wahl(PAARE2)), g = zaehlK(b, ([x, y]) => !(x.grau && y.grau)), n = kombis(b).length;
      return Br(Z('Zwei Kreisel werden gedreht.', 'Jeder bleibt auf einer Kante liegen.', 'Bestimme die Wahrscheinlichkeit für höchstens ein graues Feld.', 'Kürze vollständig.'), q(g, n), [[[n - g, n], GF], [[zaehlK(b, ([x, y]) => x.grau !== y.grau), n], SS], [[zaehlK(b, ([x, y]) => !x.grau && !y.grau), n], SS]], h2M, { bild: b, nachweis: [KRS({ grau: { hoechstens: 1 } })] }); },
    () => { const [p, t] = wahl([[[4, 5], '0,8'], [[7, 10], '0,7'], [[3, 5], '0,6'], [[9, 10], '0,9'], [[1, 2], '0,5']]), d = eins(p), dt = String(Math.round((1 - p[0] / p[1]) * 10) / 10).replace('.', ','), k = kind();
      return Pr([`${k} trifft jeden Elfmeter mit der Wahrscheinlichkeit ${t}.`, `${k} schießt dreimal.`, 'Bestimme die Wahrscheinlichkeit für mindestens einen Treffer.'], eins(mal(d, d, d)), [[mal(d, d, d), GF], [mal(p, p, p), SS], [p, SS]], h2M, (o) => [WERT(`1 − ${hoch(dt, 3)}`, null, o)]); },
    () => { const t = wahl(RAEDER), f = wahl(['R', 'B', 'G']), p = pw(t, f);
      return Br(Z('Das Glücksrad wird zweimal gedreht.', `Bestimme P(nicht zweimal ${FARBNAME[f]}).`, 'Kürze vollständig.'), eins(mal(p, p)), [[mal(p, p), GF], [eins(p), SS], [mal(eins(p), eins(p)), SF]], h2M, { bild: winkelrad(t), nachweis: [RAD([[FARBWORT[f], FARBWORT[f]]], { gegen: true })] }); },
    () => { const [t, x, term] = wahl([['mindestens einmal Zahl', [7, 8], '1 − 1⁄2 · 1⁄2 · 1⁄2'], ['höchstens zweimal Kopf', [7, 8], '1 − 1⁄2 · 1⁄2 · 1⁄2'], ['dreimal dasselbe', [1, 4], '1⁄8 + 1⁄8'], ['nicht dreimal dasselbe', [3, 4], '1 − 1⁄8 − 1⁄8']]);
      return Br(Z('Eine Münze wird dreimal geworfen.', `Bestimme P(${t}).`, 'Kürze vollständig.'), x, [[eins(x), GF], [[1, 8], SS], [[3, 2], NP], [[1, 2], SF]], h2M, { nachweis: [WERT(term)] }); },
    () => { const [z, n] = wahl([[1, 4], [3, 4], [1, 3], [2, 3], [2, 5], [1, 5]]), g = (n - z) ** 3, N = n ** 3;
      return luecken(heft('Zeichne das Baumdiagramm für dreimal Drehen am Glücksrad.', `Es gilt P(Rot) = ${bt(z, n)} und P(Blau) = ${bt(n - z, n)}.`, 'Markiere den Pfad für „keinmal Rot“.', `Kontrollwert: P(mindestens einmal Rot) = {{a}}⁄${N}`), { a: lk(N - g, [[g, GF], [z ** 3, SS]]) }, h2M, { nachweis: [RG(`1 − ${hoch(bt(n - z, n), 3)} = {{a}}⁄${N}`)] }); },
    () => { const k = kind(), [z, n] = wahl([[1, 4], [1, 5], [1, 3], [1, 6]]), r = eins(q((n - z) ** 3, n ** 3));
      return urteilT(Z(`An einem Glücksrad gilt P(Rot) = ${bt(z, n)}.`, 'Es wird dreimal gedreht.', 'Gesucht ist P(mindestens einmal Rot).', `${k} rechnet: 3 · ${bt(z, n)} = ${qt(q(3 * z, n))}`, 'Beurteile die Rechnung.'), qt(q(3 * z, n)), qt(r), `1 − ${hoch(bt(n - z, n), 3)}`, NP, [[qt(q((n - z) ** 3, n ** 3)), GF], [qt(q(z ** 3, n ** 3)), SS]], h2M); },
  ]);

  const h2E = H('E', 'Bei vielen Stufen rechnest du nur den einen Pfad des Gegenereignisses: P(mindestens einmal) = 1 − P(keinmal). n · p ist keine Wahrscheinlichkeit.');
  S(Z2, 'E', [
    () => { const n = wahl([4, 5, 6, 8]), v = (1 - (5 / 6) ** n) * 100, l = Math.round(v * 10) / 10;
      return TR(zl(Z(`Ein Würfel wird ${n}-mal geworfen.`, 'Bestimme die Wahrscheinlichkeit für mindestens eine 6.', 'Gib das Ergebnis in Prozent an.', EINE), L1(l), [[L1(Math.round((5 / 6) ** n * 1000) / 10), GF], [L1(Math.round((n / 6) * 1000) / 10), NP]], h2E, { einheit: '%', toleranz: 0.1, nachweis: [WERT(`1 − ${hoch('5⁄6', n)}`, null, { als: 'prozent', rund: 1 })] })); },
    () => { const [p, t] = wahl([[0.02, '2 %'], [0.05, '5 %'], [0.1, '10 %'], [0.04, '4 %']]), n = wahl([5, 8, 10]), v = (1 - (1 - p) ** n) * 100, l = Math.round(v * 10) / 10, d = String(Math.round((1 - p) * 100) / 100).replace('.', ',');
      return TR(zl(Z(`Eine Maschine stellt Schrauben her, ${t} davon sind fehlerhaft.`, `Bei einer Kontrolle werden ${n} Schrauben zufällig geprüft.`, 'Bestimme die Wahrscheinlichkeit für mindestens eine fehlerhafte Schraube.', 'Gib das Ergebnis in Prozent an.', EINE), L1(l), [[L1(Math.round((1 - p) ** n * 1000) / 10), GF], [L1(Math.round(n * p * 1000) / 10), NP]], h2E, { einheit: '%', toleranz: 0.1, nachweis: [WERT(`1 − ${hoch(d, n)}`, null, { als: 'prozent', rund: 1 })] })); },
    () => { const b = kreisel(...wahl(PAARE2)), g = zaehlK(b, ([x, y]) => x.grau || y.grau), n = kombis(b).length;
      return Pr(['Zwei Kreisel werden gedreht.', 'Jeder bleibt auf einer Kante liegen.', 'Bestimme die Wahrscheinlichkeit für mindestens ein graues Feld.'], q(g, n), [[[n - g, n], GF], [[zaehlK(b, ([x, y]) => x.grau && y.grau), n], SS], [[zaehlK(b, ([x, y]) => x.grau !== y.grau), n], SS]], h2E, (o) => [KRS({ grau: { mindestens: 1 } }, o)], { bild: b }); },
    () => { const k = kind(), n = wahl([6, 3, 4]), l = String(Math.round((1 - (5 / 6) ** n) * 1000) / 10).replace('.', ',');
      return aw(Z(`Ein Würfel wird ${n}-mal geworfen.`, n === 6 ? `${k} sagt: „Dann kommt sicher eine 6, denn 6 · 1⁄6 = 1.“` : `${k} sagt: „Die Wahrscheinlichkeit für mindestens eine 6 ist ${n} · 1⁄6 = ${qt(q(n, 6))}.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Mit dem Gegenereignis „keine 6“ ergeben sich rund ${l} %.`, true), opt('Stimmt.', false, NP), opt(`Stimmt nicht. Richtig ist rund ${String(Math.round((5 / 6) ** n * 1000) / 10).replace('.', ',')} %.`, false, GF), opt(`Stimmt nicht. Richtig ist 1⁄6, denn jeder Wurf ist gleich.`, false, SS)], h2E,
        { taschenrechner: true, nachweis: [WERT(`1 − ${hoch('5⁄6', n)}`, null, { als: 'prozent', rund: 1, option: true })] }); },
    () => { const w = wahl([90, 120, 60, 144, 72]), p = q(w, 360), d = eins(p);
      return Br(Z('Das Glücksrad wird dreimal gedreht.', 'Bestimme P(mindestens einmal Rot).', 'Kürze vollständig.'), eins(mal(d, d, d)), [[mal(d, d, d), GF], [mal([3, 1], p), NP], [mal(p, p, p), SS]], h2E, { bild: winkelrad([['R', w], ['B', 360 - w]]), nachweis: [RAD([['blau', 'blau', 'blau']], { gegen: true })] }); },
    () => { const [z, n] = wahl([[1, 5], [1, 4], [2, 5], [1, 3]]), N = n ** 4, g = (n - z) ** 4;
      return luecken(heft('Zeichne ein verkürztes Baumdiagramm für vier Lose.', `Jedes Los gewinnt mit der Wahrscheinlichkeit ${bt(z, n)}.`, 'Begründe im Heft, warum ein einziger Pfad genügt.', `Kontrollwert: P(mindestens ein Gewinn) = {{a}}⁄${N}`), { a: lk(N - g, [[g, GF], [z ** 4, SS]]) }, h2E, { nachweis: [RG(`1 − ${hoch(bt(n - z, n), 4)} = {{a}}⁄${N}`)] }); },
  ]);
}
