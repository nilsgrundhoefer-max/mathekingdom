// Aufgaben zu 8.6.3 „Oberflächeninhalt“ (Lernziele O1, O2) nach ADR 0015 und ADR 0076.
// O1: Mantel und Oberflächeninhalt. F füllt eine Tabelle Fläche für Fläche, G rechnet mit Zwischenergebnissen (u, M, G, O),
// ab M zählt nur das Ergebnis. Schräge Seiten sind immer gegeben (der Satz des Pythagoras kommt erst in Klasse 9).
// O2: Sachaufgaben (Zelt, Verpackung, Rampe, Dach) und rückwärts rechnen. Je eine Heftaufgabe auf M und E.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, suche, Z, opt, auswahl, luecken, tabelle, L, H, lk, kind, FREI, URTEIL, WERT, VGL, T, EW, LF, gehtAuf, flaeche, laenge, BN,
  FORM, PR, K, bandnetz, ohneRoh, dreieckGl, trapezGl, trapezRecht, TRIPEL, TRIPEL_HALB, uZeile, mZeilen, oZeilen, PN, oFehler, mFehler, q2, q3, TL, TF,
  fRd, fRe, fGl, fTr, fPa, fL, GV, MT, HV, DH, VO, UF, SV, FV, UZ, EA, KL, HEFT } from './8-6-prismen.mjs';

const O1 = '8.6.3-O1', O2 = '8.6.3-O2';
const zahlIn = (wert, e, dim) => wert / LF[e] ** dim;                     // Maßzahl in der Einheit
const ohneE = (t, e) => t.replace(new RegExp(`[ \u00a0]${e}(?![²³a-z])`, 'g'), '');   // „4 cm · 3 cm : 2“ wird „4 · 3 : 2“
const hTab = H('F', 'Rechne jede Fläche für sich aus.', 'Dreieck mit 4 cm und 3 cm: 4 · 3 : 2 = 6. Rechteck mit 4 cm und 5 cm: 4 · 5 = 20.', 'Addiere am Ende: 2 Grundflächen und alle Seitenflächen.');
const hForm = (n) => H(n, 'Rechne in drei Schritten: Grundfläche G, Mantel M = u · h_K, dann O = 2 · G + M.', 'G = 6 cm², u = 12 cm, h_K = 5 cm: M = 12 cm · 5 cm = 60 cm². O = 2 · 6 cm² + 60 cm² = 72 cm².', 'Der Umfang u ist die Summe aller Seiten der Grundfläche.');
const hMantel = (n) => H(n, 'Der Mantel ist ein Rechteck: so lang wie der Umfang der Grundfläche, so hoch wie das Prisma.', 'u = 12 cm und h_K = 5 cm: M = 12 cm · 5 cm = 60 cm².', 'Addiere zuerst alle Seiten der Grundfläche.');
// F: Tabelle Fläche für Fläche (ganze Zahlen). zeilen: Sätze vor dem Auftrag.
function flaechenTabelle(zeilen, P, bild, hilfen = hTab) {
  const F = P.F, e = P.e, f = q2(e), g = zahlIn(P.G, e, 2), h = P.hK, o = zahlIn(P.O, e, 2), w = { g: lk(g, [[2 * g, DH], [zahlIn(F.um, e, 1), UF]]) }, nw = [`${ohneE(F.gWort, e)} = ${g}`];
  if (!Number.isInteger(g)) return null;
  const reihen = [[`Grundfläche (${F.art === 'rechteck' ? F.name : 'Dreieck'})`, ohneE(F.gWort, e), L('g')]];
  F.seiten.forEach((s, i) => { w[`s${i}`] = lk(s * h, [[s + h, UF]]); nw.push(`${s} · ${h} = ${s * h}`); reihen.push([`Seitenfläche ${i + 1}`, `${s} · ${h}`, L(`s${i}`)]); });
  reihen.push(['Oberflächeninhalt', '2 Grundflächen und alle Seitenflächen', L('o')]);
  w.o = lk(o, [[o - g, GV], [o - 2 * g, GV], [zahlIn(P.V, e, 3), VO]]);
  nw.push(`2 · ${g} + ${F.seiten.map((s) => s * h).join(' + ')} = ${o}`, BN('oberflaeche', `${o} ${f}`));
  return tabelle(Z(...zeilen, 'Fülle die Tabelle aus.'), ['Fläche', 'Rechnung', `Flächeninhalt in ${f}`], reihen, w, hilfen, { bild, nachweis: nw });
}
// G: Zwischenergebnisse u, M, G, O als Lücken.
function schritte(zeilen, P, bild) {
  const F = P.F, e = P.e, u = zahlIn(P.u, e, 1), m = zahlIn(P.M, e, 2), g = zahlIn(P.G, e, 2), o = zahlIn(P.O, e, 2);
  if (![u, m, g, o].every(Number.isInteger)) return null;
  return luecken(Z(...zeilen, 'Berechne Schritt für Schritt.', `Umfang der Grundfläche: u = {{u}} ${e}`, `Mantel: M = u · h_K = {{m}} ${q2(e)}`, `Grundfläche: G = {{g}} ${q2(e)}`, `Oberflächeninhalt: O = 2 · G + M = {{o}} ${q2(e)}`),
    { u: lk(u, [[u - F.seiten.at(-1), MT], [g, UF]]), m: lk(m, [[F.seiten[0] * P.hK, MT], [g * P.hK, VO]]), g: lk(g, [[2 * g, DH], [u, UF]]), o: lk(o, [[g + m, GV], [m, GV], [2 * g + F.seiten[0] * P.hK, MT]]) }, hForm('G'), { bild, nachweis: [...oZeilen(P), bild ? BN('oberflaeche', T(P.O, q2(e))) : PN(P, 'O')] });
}
// Ab G: Oberflächeninhalt oder Mantel als Größe.
function oAufgabe(niveau, zeilen, P, hilfen, { bild = null, was = 'O', einheit = q2(P.e), einheiten = EW(P.e), verlangt = false, zusatz = [], vorweg = [] } = {}) {
  const wert = was === 'O' ? P.O : P.M;
  if (!gehtAuf(wert, einheit, 2)) return null;
  return flaeche(Z(...zeilen), wert, einheit, [...zusatz, ...(was === 'O' ? oFehler(P) : mFehler(P))], hilfen, { ...(niveau === 'F' ? {} : { einheiten }), ...(verlangt ? { verlangt: true } : {}), bild,
    nachweis: [...vorweg, ...(was === 'O' ? oZeilen(P) : mZeilen(P)), PN(P, was), ...(einheit !== q2(P.e) ? [`${T(wert, q2(P.e))} = ${T(wert, einheit)}`] : [])] });
}
// Beschreibung der Grundfläche im Text (wenn kein Bild da ist).
const grundText = (F) => { const e = F.e, p = F.p;
  return F.art === 'rechteck' ? (p.a === p.b ? `ein Quadrat mit der Seitenlänge ${TL(p.a, e)}` : `ein Rechteck mit den Seiten ${TL(p.a, e)} und ${TL(p.b, e)}`)
    : F.recht ? `ein rechtwinkliges Dreieck mit den Seiten ${p.seiten.map((x) => TL(x, e)).sort((x, y) => parseFloat(x.replace(',', '.')) - parseFloat(y.replace(',', '.'))).join(', ').replace(/, ([^,]*)$/, ' und $1')}`
      : F.art === 'dreieck' ? `ein Dreieck mit der Grundseite ${TL(p.g, e)}, der Höhe ${TL(p.h, e)} und zwei Seiten von je ${TL(p.seiten[1], e)}`
        : F.art === 'trapez' ? `ein Trapez mit den parallelen Seiten ${TL(p.a, e)} und ${TL(p.c, e)}, der Höhe ${TL(p.h, e)} und den anderen Seiten ${TL(p.seiten[1], e)} und ${TL(p.seiten[3], e)}`
          : `ein Parallelogramm mit den Seiten ${TL(p.g, e)} und ${TL(p.b, e)} und der Höhe ${TL(p.h, e)}`; };
const kathetenText = (F) => `Die zwei kurzen Seiten bilden den rechten Winkel.`;
const hkText = (P) => `Die Körperhöhe ist ${T(P.h, P.e)}.`;
const rdHalb = (e = 'cm') => { const [a, b, c] = wahl(TRIPEL_HALB); return FORM.rdreieck(a, b, c, e); };
const rdGross = (e = 'cm') => { const [a, b, c] = wahl(TRIPEL.slice(1)); return FORM.rdreieck(a, b, c, e); };

export function oberflaeche8() {
  // ================= O1: Mantel und Oberflächeninhalt =================
  sechs(O1, 'F', [
    () => { const P = PR(FORM.rdreieck(4, 3, 5), zz(4, 8)); return flaechenTabelle(['Das Prisma hat ein rechtwinkliges Dreieck als Grundfläche.', 'Berechne den Oberflächeninhalt.'], P, K(P)); },
    () => { const P = PR(FORM.rdreieck(4, 3, 5), zz(2, 4)); return flaechenTabelle(['Das Bild zeigt das Netz von einem Prisma.', 'Berechne den Oberflächeninhalt.'], P, ohneRoh(bandnetz(P, { masse: 'alle' }))); },
    () => { const P = PR(fRe(2, 6), zz(3, 8)); return flaechenTabelle(['Das Prisma hat ein Rechteck als Grundfläche.', 'Berechne den Oberflächeninhalt.'], P, K(P, { seiten: [0, 1] })); },
    () => { const F = wahl([FORM.rdreieck(4, 3, 5), fRe(2, 5)]), P = PR(F, zz(3, 6)), u = P.u / 10, m = P.M / 100;
      return luecken(Z('Die Seitenflächen bilden zusammen den Mantel.', 'Der Mantel ist ein langes Rechteck.', 'Ergänze die Zahlen.', `Länge vom Mantel: ${F.seiten.map((s) => `${s} cm`).join(' + ')} = {{u}} cm`, `Flächeninhalt vom Mantel: {{u2}} cm · ${P.hK} cm = {{m}} cm²`), { u: lk(u, [[u - F.seiten.at(-1), MT]]), u2: lk(u), m: lk(m, [[F.seiten[0] * P.hK, MT], [u + P.hK, UF]]) },
        H('F', 'Der Mantel ist so lang wie alle Seiten der Grundfläche zusammen.', 'Seiten 3 cm, 4 cm, 5 cm: Der Mantel ist 12 cm lang. Bei 2 cm Höhe: 12 cm · 2 cm = 24 cm².', 'Addiere zuerst die Seiten. Nimm die Summe dann mal die Körperhöhe.'), { bild: ohneRoh(bandnetz(P, { masse: 'alle' })), nachweis: [uZeile(P), `${u} cm · ${P.hK} cm = ${m} cm²`, BN('mantel', `${m} cm²`)] }); },
    () => { const P = PR(FORM.rdreieck(4, 3, 5), zz(4, 8)), g = P.G / 100, m = P.M / 100, kn = kind();
      return auswahl(Z(`${kn} sucht den Oberflächeninhalt von dem Prisma.`, `Eine Grundfläche ist ${g} cm² groß.`, `Der Mantel ist ${m} cm² groß.`, 'Kreuze die richtige Rechnung an.'), [opt(`2 · ${g} cm² + ${m} cm² = ${2 * g + m} cm²`, true), opt(`${g} cm² + ${m} cm² = ${g + m} cm²`, false, GV), opt(`${g} cm² · ${P.hK} cm = ${g * P.hK} cm³`, false, VO)],
        H('F', 'Ein Prisma hat zwei Grundflächen.', 'Grundfläche 6 cm², Mantel 60 cm²: 2 · 6 cm² + 60 cm² = 72 cm².', 'Suche die Rechnung mit zwei Grundflächen und dem Mantel.'), { bild: K(P), nachweis: [BN('oberflaeche', `${2 * g + m} cm²`), WERT(`${2 * g + m} cm²`)] }); },
    () => { const P = PR(FORM.rdreieck(8, 6, 10, 'dm'), zz(3, 9)); return flaechenTabelle(['Ein Keil aus Holz hat die Form von einem Prisma.', 'Berechne den Oberflächeninhalt.'], P, K(P)); },
  ]);
  sechs(O1, 'G', [
    () => { const P = PR(fRd(true), zz(4, 12)); return schritte(['Das Prisma hat ein rechtwinkliges Dreieck als Grundfläche.'], P, K(P)); },
    () => { const P = PR(wahl([fRd(true), fRe(3, 9)]), zz(5, 12)); return oAufgabe('G', ['Berechne den Flächeninhalt vom Mantel.', 'Wähle auch die passende Einheit.'], P, hMantel('G'), { bild: K(P), was: 'M' }); },
    () => { const P = PR(fGl(), zz(5, 12)); return schritte(['Das Prisma hat ein Dreieck als Grundfläche.', 'Die gestrichelte Linie ist die Höhe h im Dreieck.'], P, K(P)); },
    () => { const a = zz(3, 9), P = PR(FORM.rechteck(a, a, 'dm'), suche(() => zz(4, 12), (x) => x !== a));
      return oAufgabe('G', [`Eine Säule hat ein Quadrat mit ${a} dm Seitenlänge als Grundfläche.`, `Die Säule ist ${P.hK} dm hoch.`, 'Berechne ihren Oberflächeninhalt.', 'Wähle auch die passende Einheit.'], P, hForm('G')); },
    () => { const P = PR(fRd(true), zz(4, 10)), kn = kind(), g = T(P.G, 'cm²'), m = T(P.M, 'cm²');
      return auswahl(Z(`${kn} rechnet für das Prisma: ${g} + ${m} = ${T(P.G + P.M, 'cm²')}.`, `${kn} sagt: „Das ist der Oberflächeninhalt.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Das Prisma hat zwei Grundflächen. Der Oberflächeninhalt ist ${T(P.O, 'cm²')}.`, true), opt('Stimmt. Grundfläche und Mantel zusammen sind die ganze Oberfläche.', false, GV), opt(`Falsch. Der Oberflächeninhalt ist ${T(P.M, 'cm²')}.`, false, GV)],
        H('G', 'Zähle die Flächen: Wie oft kommt die Grundfläche vor?', 'O = 2 · G + M: zwei Grundflächen und der Mantel.', 'In der Rechnung steht die Grundfläche nur einmal.'), { bild: K(P), nachweis: [BN('grund', g), BN('mantel', m), BN('oberflaeche', T(P.O, 'cm²')), URTEIL(false)] }); },
    () => { const F = fRd(true), P = PR(F, zz(4, 10)), kn = kind(), falsch = F.sm[0] * P.h * 3;
      return auswahl(Z(`${kn} berechnet den Mantel so: 3 · ${T(F.sm[0], 'cm')} · ${T(P.h, 'cm')} = ${T(falsch, 'cm²')}.`, 'Kreuze die Erklärung für den Fehler an.'), [opt(`Die drei Seitenflächen sind verschieden breit. Richtig ist M = ${T(P.u, 'cm')} · ${T(P.h, 'cm')} = ${T(P.M, 'cm²')}.`, true), opt('Die Rechnung stimmt. Es fehlen nur noch die Grundflächen.', false, MT), opt('Der Mantel hat nur eine Seitenfläche.', false, MT)],
        H('G', 'Vergleiche die Breiten der drei Seitenflächen.', 'Jede Seitenfläche ist so breit wie eine Seite der Grundfläche.', 'Addiere die drei Seiten der Grundfläche zum Umfang u.'), { bild: K(P), nachweis: [...mZeilen(P), BN('mantel', T(P.M, 'cm²')), FREI('Der Mantel besteht aus verschieden breiten Seitenflächen')] }); },
  ]);
  sechs(O1, 'M', [
    () => { const P = PR(fTr(), wahl([2.5, 3.5, 4.5, 6])); return oAufgabe('M', ['Das Prisma hat ein Trapez als Grundfläche.', 'Berechne den Oberflächeninhalt.'], P, H('M', 'Rechne G mit der Trapezformel, dann M = u · h_K und O = 2 · G + M.', 'Der Umfang ist die Summe der vier Seiten vom Trapez.'), { bild: K(P) }); },
    () => { const P = PR(fPa(), wahl([2.5, 3.5, 5, 6.5])); return oAufgabe('M', ['Das Prisma hat ein Parallelogramm als Grundfläche.', 'Berechne den Flächeninhalt vom Mantel.'], P, hMantel('M'), { bild: K(P), was: 'M' }); },
    () => { const P = PR(fL(), wahl([2, 3, 2.5])); return oAufgabe('M', ['Die Grundfläche von dem Prisma ist eine L-Form.', 'Berechne den Oberflächeninhalt.'], P, H('M', 'Zerlege die L-Form in zwei Rechtecke. Für den Umfang brauchst du alle sechs Seiten.', 'Die fehlenden Seitenlängen bekommst du durch Subtrahieren.'), { bild: K(P), zusatz: [[2 * P.G + (P.u - P.F.sm[2] - P.F.sm[3]) * P.h, MT]] }); },
    () => { const P = PR(rdHalb(), zz(4, 8)); return oAufgabe('M', [`Ein Prisma hat als Grundfläche ${grundText(P.F)}.`, kathetenText(P.F), hkText(P), 'Berechne den Oberflächeninhalt.'], P, hForm('M')); },
    () => { const F = fRd(true), hdm = zz(2, 4), P = PR(F, hdm * 10), falsch = 2 * P.G + P.u * hdm * 10;
      return oAufgabe('M', [`Ein Prisma hat als Grundfläche ${grundText(F)}.`, kathetenText(F), `Die Körperhöhe ist ${hdm} dm.`, 'Berechne den Oberflächeninhalt.'], P, H('M', 'Die Längen haben verschiedene Einheiten. Wandle zuerst um.', `${hdm} dm = ${hdm * 10} cm. Rechne dann alles in Zentimetern.`), { einheiten: ['cm²', 'dm²', 'cm³', 'dm'], zusatz: [[falsch, EA]], vorweg: [`${hdm} dm = ${hdm * 10} cm`] }); },
    () => { const F = fGl(), P = PR(F, zz(6, 12)), kn = kind(), falsch = P.u * F.hoehen[0].l * 10;
      return auswahl(Z(`${kn} berechnet den Mantel von dem Prisma so: ${T(P.u, 'cm')} · ${TL(F.hoehen[0].l, 'cm')} = ${T(falsch, 'cm²')}.`, 'Kreuze die Erklärung für den Fehler an.'), [opt(`Es wurde mit der Höhe im Dreieck gerechnet statt mit der Körperhöhe. Richtig ist ${T(P.u, 'cm')} · ${T(P.h, 'cm')} = ${T(P.M, 'cm²')}.`, true), opt('Der Umfang ist falsch, es fehlt die Höhe im Dreieck.', false, HV), opt('Die Rechnung stimmt, es ist nur die Einheit falsch.', false, HV), opt('Für den Mantel braucht man die Grundfläche statt den Umfang.', false, VO)],
        H('M', 'Im Bild gibt es zwei Höhen: h im Dreieck und die Körperhöhe h_K.', 'Der Mantel ist so hoch wie das Prisma, also h_K.'), { bild: K(P), nachweis: [...mZeilen(P), BN('mantel', T(P.M, 'cm²')), FREI('Körperhöhe und Höhe in der Grundfläche unterscheiden')] }); },
  ]);
  sechs(O1, 'E', [
    () => { const F = wahl([fRd(true), fTr(), fRe(3, 9)]), P = PR(F, wahl([4, 5, 7.5, 12]));
      return laenge(Z(`Der Mantel von einem Prisma ist ${T(P.M, 'cm²')} groß.`, `Der Umfang der Grundfläche ist ${T(P.u, 'cm')}.`, 'Berechne die Körperhöhe.'), P.h, 'cm', [[P.M * P.u / 100, VO], [P.u, FV]], H('E', 'Stelle M = u · h_K nach h_K um.'), { einheiten: EW('cm'), nachweis: [`${T(P.M, 'cm²')} : ${T(P.u, 'cm')} = ${T(P.h, 'cm')}`] }); },
    () => { const F = fRd(true), P = PR(F, zz(5, 15));
      return laenge(Z(`Ein Prisma hat den Oberflächeninhalt ${T(P.O, 'cm²')}.`, `Seine Grundfläche ist ${T(P.G, 'cm²')} groß und hat den Umfang ${T(P.u, 'cm')}.`, 'Berechne die Körperhöhe.'), P.h, 'cm', [[Math.round((P.O - P.G) / P.u), GV], [Math.round(P.O / P.u), GV]].filter(([w]) => w !== P.h), H('E', 'Ziehe zuerst beide Grundflächen ab. Dann bleibt der Mantel übrig.'), { einheiten: EW('cm'), nachweis: [`2 · ${T(P.G, 'cm²')} = ${T(2 * P.G, 'cm²')}`, `${T(P.O, 'cm²')} − ${T(2 * P.G, 'cm²')} = ${T(P.M, 'cm²')}`, `${T(P.M, 'cm²')} : ${T(P.u, 'cm')} = ${T(P.h, 'cm')}`] }); },
    () => { const F = fRd(true), P = PR(F, zz(4, 10)), g = T(P.G, 'cm²'), m = T(P.M, 'cm²'), u = T(P.u, 'cm'), h = T(P.h, 'cm');
      return auswahl(Z(`Ein Prisma hat als Grundfläche ${grundText(F)}.`, kathetenText(F), hkText(P), 'Kreuze alle Rechnungen an, die seinen Oberflächeninhalt ergeben.'), [opt(`2 · ${g} + ${m}`, true), opt(`2 · ${g} + ${u} · ${h}`, true), opt(`${g} + ${m}`, false, GV), opt(`${g} · ${h}`, false, VO), opt(`${m} + ${g} + ${g}`, true)],
        H('E', 'Berechne zuerst G, u und M. Rechne dann jede Rechnung aus.'), { mehrfach: true, nachweis: [...oZeilen(P), PN(P, 'O'), WERT(T(P.O, 'cm²'))] }); },
    () => auswahl(Z('Bei einem Prisma wird nur die Körperhöhe verdoppelt. Die Grundfläche bleibt gleich.', 'Kreuze an, was dann stimmt.'), [opt('Der Mantel verdoppelt sich. Der Oberflächeninhalt wächst, aber er verdoppelt sich nicht.', true), opt('Mantel und Oberflächeninhalt verdoppeln sich beide.', false, GV), opt('Der Mantel bleibt gleich, nur die Grundflächen wachsen.', false, HV), opt('Der Oberflächeninhalt wird viermal so groß.', false, VO)],
      H('E', 'Schau auf O = 2 · G + u · h_K: Welcher Teil enthält die Körperhöhe?'), { nachweis: [FREI('Nur der Mantel hängt von der Körperhöhe ab')] }),
    () => { const [a, b, c] = wahl([[30, 40, 50], [60, 80, 100]]), P = PR(FORM.rdreieck(a, b, c), wahl([20, 25, 50]));
      return oAufgabe('E', [`Ein Prisma hat als Grundfläche ${grundText(P.F)}.`, kathetenText(P.F), hkText(P), 'Berechne den Oberflächeninhalt in Quadratdezimetern.'], P, H('E', 'Rechne in Zentimetern und wandle am Ende um: 100 cm² = 1 dm².'), { einheit: 'dm²', einheiten: ['dm²', 'cm²', 'm²', 'dm³'], verlangt: true, zusatz: [[P.O * 10, UZ], [P.O / 10, UZ]] }); },
    () => { const kn = kind(), F = fRd(true), P = PR(F, zz(4, 9));
      return auswahl(Z(`${kn} sagt: „Zwei Prismen mit gleich großer Grundfläche und gleicher Körperhöhe haben immer denselben Oberflächeninhalt.“`, 'Beurteile die Aussage.'), [opt('Falsch. Der Mantel hängt vom Umfang der Grundfläche ab. Gleich große Flächen können verschiedene Umfänge haben.', true), opt('Stimmt. In O = 2 · G + M kommt nur die Grundfläche vor.', false, GV), opt('Stimmt. Gleiche Grundfläche heißt gleicher Umfang.', false, 'gleicher-umfang-gleiche-flaeche'), opt('Falsch. Der Oberflächeninhalt hängt nur von der Körperhöhe ab.', false, HV)],
        H('E', 'Vergleiche ein Quadrat mit 4 cm Seitenlänge und ein Rechteck mit 8 cm und 2 cm.'), { nachweis: [URTEIL(false), FREI('Der Mantel hängt vom Umfang ab')] }); },
  ]);

  // ================= O2: Sachaufgaben und rückwärts =================
  const zelt = (i, e = 'm') => dreieckGl(i, e);
  sechs(O2, 'F', [
    () => { const F = zelt(wahl([0, 1])), l = zz(4, 9), P = PR(F, l), { g, h } = F.p, s = F.p.seiten[1], G2 = g * h, D = 2 * s * l, B = g * l;
      return tabelle(Z('Ein Festzelt hat die Form von einem Prisma.', 'Der Stoff bedeckt alle Flächen, auch den Boden.', 'Fülle die Tabelle aus.'), ['Fläche', 'Rechnung', 'Flächeninhalt in m²'], [['zwei Dreiecke (vorn und hinten)', `2 · ${g} · ${h} : 2`, L('d')], ['zwei Dachflächen', `2 · ${s} · ${l}`, L('s')], ['Boden', `${g} · ${l}`, L('b')], ['Stoff insgesamt', '', L('o')]],
        { d: lk(G2, [[G2 / 2, GV], [2 * G2, DH]]), s: lk(D, [[D / 2, MT]]), b: lk(B, [[g + l, UF]]), o: lk(G2 + D + B, [[G2 / 2 + D + B, GV], [D + B, GV]]) }, hTab, { bild: K(P), nachweis: [`2 · ${g} · ${h} : 2 = ${G2}`, `2 · ${s} · ${l} = ${D}`, `${g} · ${l} = ${B}`, `${G2} + ${D} + ${B} = ${G2 + D + B}`, BN('oberflaeche', `${G2 + D + B} m²`)] }); },
    () => { const P = PR(FORM.rdreieck(4, 3, 5), wahl([10, 12, 15, 20])); return flaechenTabelle(['Eine Schachtel für Schokolade hat die Form von einem Prisma.', 'Die Schachtel ist aus Pappe.', 'Berechne, wie viel Pappe außen zu sehen ist.'], P, K(P)); },
    () => { const F = wahl([FORM.rdreieck(4, 3, 5), fRe(3, 6)]), P = PR(F, zz(8, 15)), u = P.u / 10, m = P.M / 100;
      return luecken(Z('Um die Schachtel wird ein Band aus Papier geklebt.', 'Das Band bedeckt alle Seitenflächen genau.', 'Ergänze die Zahlen.', `Länge vom Band: ${F.seiten.map((x) => `${x} cm`).join(' + ')} = {{u}} cm`, `Flächeninhalt vom Band: {{u2}} cm · ${P.hK} cm = {{m}} cm²`), { u: lk(u, [[u - F.seiten.at(-1), MT]]), u2: lk(u), m: lk(m, [[P.O / 100, FV], [F.seiten[0] * P.hK, MT]]) },
        hMantel('F'), { bild: K(P), nachweis: [uZeile(P), `${u} cm · ${P.hK} cm = ${m} cm²`, BN('mantel', `${m} cm²`)] }); },
    () => { const F = zelt(wahl([0, 1, 2])), l = zz(6, 12), P = PR(F, l), s = F.p.seiten[1];
      return luecken(Z('Das Dach von einem Haus hat die Form von einem Prisma.', 'Die zwei schrägen Dachflächen bekommen neue Ziegel.', 'Ergänze die Zahlen.', `Eine Dachfläche: ${s} m · ${l} m = {{d}} m²`, `Beide Dachflächen: 2 · {{d2}} m² = {{z}} m²`), { d: lk(s * l, [[F.p.h * l, HV], [s + l, UF]]), d2: lk(s * l), z: lk(2 * s * l, [[s * l, SV]]) },
        H('F', 'Eine Dachfläche ist ein Rechteck.', 'Dachfläche mit 5 m und 8 m: 5 m · 8 m = 40 m². Zwei Dachflächen: 2 · 40 m² = 80 m².', 'Nimm die schräge Seite vom Dreieck mal die Länge vom Dach.'), { bild: K(P), nachweis: [`${s} m · ${l} m = ${s * l} m²`, `2 · ${s * l} m² = ${2 * s * l} m²`] }); },
    () => { const P = PR(FORM.rdreieck(4, 3, 5), zz(5, 9)), kn = kind(), was = wahl([['will die Schachtel im Bild ganz mit Papier bekleben', 0], ['will wissen, wie viel Sand in die Schachtel im Bild passt', 1]]);
      return auswahl(Z(`${kn} ${was[0]}.`, `Kreuze an, was ${kn} dafür berechnen muss.`), [opt('den Oberflächeninhalt', was[1] === 0, was[1] === 0 ? undefined : VO), opt('das Volumen', was[1] === 1, was[1] === 1 ? undefined : VO), opt('den Umfang der Grundfläche', false, UF)], H('F', 'Überlege: Geht es um die Flächen außen oder um den Platz innen?', 'Bekleben und Anmalen: Oberflächeninhalt. Füllen: Volumen.', 'Lies noch einmal, was gemacht werden soll.'), { bild: K(P), nachweis: [FREI('Oberflächeninhalt oder Volumen wählen')] }); },
    () => { const P = PR(FORM.rdreieck(8, 6, 10, 'dm'), wahl([10, 12, 15])); return flaechenTabelle(['Eine Rampe vor dem Burgtor hat die Form von einem Prisma.', 'Alle Flächen werden mit Holz verkleidet.', 'Berechne, wie viel Holz gebraucht wird.'], P, K(P)); },
  ]);
  sechs(O2, 'G', [
    () => { const F = zelt(wahl([0, 1])), l = zz(4, 9), P = PR(F, l), s = F.sm[1], wert = 2 * P.G + 2 * s * P.h;
      return flaeche(Z('Ein Zelt hat die Form von einem Prisma.', 'Es hat keinen Boden.', 'Berechne, wie viel Stoff für das Zelt gebraucht wird.', 'Wähle auch die passende Einheit.'), wert, 'm²', [[P.O, FV], [P.G + 2 * s * P.h, GV], [2 * s * P.h, GV]], H('G', 'Zum Zelt gehören zwei Dreiecke und zwei Dachflächen.', 'Dreieck mit g = 6 m und h = 4 m: 6 m · 4 m : 2 = 12 m². Dachfläche mit 5 m und 3 m: 15 m².', 'Lass den Boden weg: Er ist das Rechteck unten.'),
        { einheiten: EW('m'), bild: K(P), nachweis: [...F.gZeilen, `2 · ${T(P.G, 'm²')} = ${T(2 * P.G, 'm²')}`, `2 · ${T(s, 'm')} · ${T(P.h, 'm')} = ${T(2 * s * P.h, 'm²')}`, `${T(2 * P.G, 'm²')} + ${T(2 * s * P.h, 'm²')} = ${T(wert, 'm²')}`] }); },
    () => { const P = PR(fRd(true), wahl([10, 12, 15, 20])); return oAufgabe('G', ['Eine Schachtel hat die Form von einem Prisma.', 'Berechne, wie viel Pappe außen zu sehen ist.', 'Wähle auch die passende Einheit.'], P, hForm('G'), { bild: K(P) }); },
    () => { const a = zz(3, 8), P = PR(FORM.rechteck(a, a, 'dm'), zz(15, 30));
      return oAufgabe('G', [`Eine Säule im Burghof hat ein Quadrat mit ${a} dm Seitenlänge als Grundfläche.`, `Sie ist ${P.hK} dm hoch.`, 'Die Säule wird rundherum gestrichen, aber nicht oben und nicht unten.', 'Berechne die gestrichene Fläche.', 'Wähle auch die passende Einheit.'], P, hMantel('G'), { was: 'M', zusatz: [[P.O, FV]] }); },
    () => { const P = PR(FORM.rdreieck(8, 6, 10, 'dm'), wahl([5, 10, 12])); return oAufgabe('G', ['Ein Keil aus Holz wird überall lackiert.', 'Berechne die lackierte Fläche.', 'Wähle auch die passende Einheit.'], P, hForm('G'), { bild: K(P) }); },
    () => { const kn = kind();
      return auswahl(Z(`${kn} deckt ein Dach neu.`, 'Das Dach hat die Form von einem liegenden Prisma mit einem Dreieck vorn.', `${kn} sagt: „Für die Ziegel brauche ich den ganzen Oberflächeninhalt.“`, 'Beurteile die Aussage.'), [opt('Falsch. Ziegel liegen nur auf den zwei schrägen Dachflächen.', true), opt('Stimmt. Zur Oberfläche gehören alle Flächen vom Dach.', false, FV), opt('Falsch. Man braucht das Volumen vom Dach.', false, VO)],
        H('G', 'Überlege, welche Flächen vom Prisma wirklich Ziegel bekommen.', 'Die zwei Dreiecke sind Hauswände. Der Boden vom Dach liegt innen im Haus.', 'Zähle nur die Flächen, auf die es regnet.'), { nachweis: [URTEIL(false), FREI('Nur ein Teil der Oberfläche wird gebraucht')] }); },
    () => { const P = PR(FORM.rdreieck(8, 6, 10, 'dm'), wahl([10, 12, 15])), o = P.O / 10000, dose = suche(() => wahl([250, 300, 350, 400, 450]), (x) => x !== o);
      const j = 'Ja. Die Farbe reicht.', n = 'Nein. Die Farbe reicht nicht.', g = 'Ja. Die Farbe reicht genau.';
      return auswahl(Z('Eine Rampe hat die Form von einem Prisma.', 'Alle Flächen werden gestrichen.', `Eine Dose Farbe reicht für ${dose} dm².`, `${kind()} fragt: „Reicht eine Dose?“`, 'Kreuze die richtige Antwort an.'), [opt(j, dose > o, dose > o ? undefined : FV), opt(n, dose < o, dose < o ? undefined : GV), opt(g, false, FV)],
        hForm('G'), { bild: K(P), nachweis: [...oZeilen(P), BN('oberflaeche', T(P.O, 'dm²')), VGL(T(P.O, 'dm²'), `${dose} dm²`, { groesser: n, kleiner: j, gleich: g })] }); },
  ]);
  sechs(O2, 'M', [
    () => { const F = trapezGl(zz(2, 5), [3, 4, 5], 'm'), l = wahl([8, 12.5, 15, 20]), P = PR(F, l), wert = (F.sm[1] + F.sm[2] + F.sm[3]) * P.h;
      return flaeche(Z('Ein Erdwall vor der Burg hat ein Trapez als Querschnitt.', 'Auf die zwei schrägen Flächen und oben auf den Wall wird Rasen gesät.', 'Berechne die Rasenfläche.'), wert, 'm²', [[P.M, FV], [P.O, FV], [F.sm[1] * P.h, MT]], H('M', 'Der Rasen wächst auf drei Seitenflächen: zwei schräge und die obere.', 'Addiere die drei Breiten und multipliziere mit der Länge vom Wall.'),
        { einheiten: EW('m'), bild: K(P), nachweis: [`${T(F.sm[1], 'm')} + ${T(F.sm[2], 'm')} + ${T(F.sm[3], 'm')} = ${T(F.sm[1] + F.sm[2] + F.sm[3], 'm')}`, `${T(F.sm[1] + F.sm[2] + F.sm[3], 'm')} · ${T(P.h, 'm')} = ${T(wert, 'm²')}`] }); },
    () => { const P = PR(fTr(), wahl([7.5, 12, 12.5, 15])); return oAufgabe('M', ['Eine Verpackung hat die Form von einem Prisma mit einem Trapez als Grundfläche.', 'Berechne, wie viel Pappe außen zu sehen ist.'], P, hForm('M'), { bild: K(P) }); },
    () => { const F = zelt(wahl([0, 1])), l = wahl([2.5, 3.5, 4.5]), P = PR(F, l), s = F.sm[1], wert = 2 * P.G + 2 * s * P.h;
      return flaeche(Z(`Ein Zelt hat vorn und hinten ein Dreieck mit der Grundseite ${TL(F.p.g, 'm')} und der Höhe ${TL(F.p.h, 'm')}.`, `Die zwei schrägen Seiten vom Dreieck sind je ${T(s, 'm')} lang. Das Zelt ist ${T(P.h, 'm')} lang.`, 'Berechne, wie viel Stoff für das Zelt ohne Boden gebraucht wird.', HEFT), wert, 'm²', [[P.O, FV], [P.G + 2 * s * P.h, GV], [2 * s * P.h, GV]], H('M', 'Zum Zelt gehören zwei Dreiecke und zwei rechteckige Dachflächen.', 'Der Boden ist die Seitenfläche an der Grundseite. Er zählt nicht mit.'),
        { einheiten: EW('m'), nachweis: [...F.gZeilen, `2 · ${T(P.G, 'm²')} = ${T(2 * P.G, 'm²')}`, `2 · ${T(s, 'm')} · ${T(P.h, 'm')} = ${T(2 * s * P.h, 'm²')}`, `${T(2 * P.G, 'm²')} + ${T(2 * s * P.h, 'm²')} = ${T(wert, 'm²')}`] }); },
    () => { const P = PR(fL('dm'), wahl([7.5, 8, 9.5, 12])); return oAufgabe('M', ['Ein Pfeiler hat eine L-Form als Grundfläche.', 'Er wird rundherum tapeziert, aber nicht oben und nicht unten.', 'Berechne die tapezierte Fläche.'], P, hMantel('M'), { bild: K(P, { liegend: false }), was: 'M', zusatz: [[P.O, FV]] }); },
    () => { const P = PR(fRd(true, 'dm'), wahl([12.5, 15, 17.5])), o = P.O / 10000, dose = suche(() => wahl([400, 500, 600, 750, 900]), (x) => x !== o);
      const j = 'Ja, die Farbe reicht.', n = 'Nein, die Farbe reicht nicht.', g = 'Ja, die Farbe reicht genau.';
      return auswahl(Z(`Ein Prisma hat als Grundfläche ${grundText(P.F)}.`, kathetenText(P.F), `${hkText(P)} Alle Flächen werden gestrichen.`, `Eine Dose Farbe reicht für ${dose} dm².`, 'Kreuze an, ob eine Dose reicht.'), [opt(j, dose > o), opt(n, dose < o), opt(g, false, FV), opt('Das kann man ohne das Volumen nicht entscheiden.', false, VO)],
        hForm('M'), { nachweis: [...oZeilen(P), PN(P, 'O'), VGL(T(P.O, 'dm²'), `${dose} dm²`, { groesser: n, kleiner: j, gleich: g })] }); },
    () => { const kn = kind(), F = zelt(0), P = PR(F, 5);
      return auswahl(Z(`${kn} berechnet den Stoff für ein Zelt ohne Boden und rechnet: O = 2 · G + M.`, 'Kreuze die Erklärung für den Fehler an.'), [opt('Im Mantel steckt auch der Boden. Die Seitenfläche unten muss abgezogen werden.', true), opt('Es fehlt eine dritte Grundfläche.', false, GV), opt('Die Rechnung stimmt, ein Zelt hat immer einen Boden.', false, FV), opt('Statt O muss das Volumen berechnet werden.', false, VO)],
        H('M', 'Zähle auf, aus welchen Flächen der Mantel besteht.', 'Zum Mantel gehören alle drei Seitenflächen, auch die untere.'), { nachweis: [FREI('Der Mantel enthält auch die Bodenfläche')] }); },
  ]);
  sechs(O2, 'E', [
    () => { const s = wahl([5, 10, 13]), l = zz(4, 9), wert = 2 * s * l;
      return laenge(Z(`Für die zwei rechteckigen Dachflächen von einem Zelt wurden ${wert} m² Stoff verbraucht.`, `Die schräge Seite vom Dreieck vorn ist ${s} m lang.`, 'Berechne, wie lang das Zelt ist.'), l * 1000, 'm', [[2 * l * 1000, SV], [(wert / s) * 1000 * 2, SV]], H('E', 'Beide Dachflächen zusammen sind ein Rechteck mit der Breite 2 · s.'), { einheiten: EW('m'), nachweis: [`2 · ${s} m = ${2 * s} m`, `${wert} m² : ${2 * s} m = ${l} m`] }); },
    () => { const F = fRd(true), P = PR(F, zz(6, 15));
      return laenge(Z(`Eine Schachtel hat die Form von einem Prisma. Die Grundfläche ist ${grundText(F)}.`, `Für die ganze Schachtel werden ${T(P.O, 'cm²')} Pappe gebraucht.`, 'Berechne die Körperhöhe der Schachtel.', HEFT), P.h, 'cm', [[Math.round(P.O / P.u), GV], [Math.round((P.O - P.G) / P.u), GV]].filter(([w]) => w !== P.h), H('E', 'Berechne G und u. Ziehe dann 2 · G vom Oberflächeninhalt ab und teile durch u.'),
        { einheiten: EW('cm'), nachweis: [...F.gZeilen, uZeile(P), `2 · ${T(P.G, 'cm²')} = ${T(2 * P.G, 'cm²')}`, `${T(P.O, 'cm²')} − ${T(2 * P.G, 'cm²')} = ${T(P.M, 'cm²')}`, `${T(P.M, 'cm²')} : ${T(P.u, 'cm')} = ${T(P.h, 'cm')}`] }); },
    () => { const F = fRd(true), P = PR(F, zz(4, 10)), kleb = F.sm[1] * P.h, wert = 2 * P.O - 2 * kleb;
      return flaeche(Z(`Zwei gleiche Prismen haben als Grundfläche ${grundText(F)}.`, hkText(P), 'Sie werden an den größten Seitenflächen zu einem Quader zusammengeklebt.', 'Berechne den Oberflächeninhalt von dem Quader.'), wert, 'cm²', [[2 * P.O, KL], [2 * P.O - kleb, KL], [P.O, SV]], H('E', 'Der Quader hat als Grundfläche ein Rechteck aus den zwei kurzen Seiten vom Dreieck.'),
        { einheiten: EW('cm'), nachweis: [...oZeilen(P), `2 · ${T(P.O, 'cm²')} = ${T(2 * P.O, 'cm²')}`, `${T(F.sm[1], 'cm')} · ${T(P.h, 'cm')} = ${T(kleb, 'cm²')}`, `${T(2 * P.O, 'cm²')} − 2 · ${T(kleb, 'cm²')} = ${T(wert, 'cm²')}`] }); },
    () => { const kn = kind();
      return auswahl(Z(`${kn} sagt: „Verdoppelt man alle Kanten von einem Prisma, dann verdoppelt sich auch sein Oberflächeninhalt.“`, 'Beurteile die Aussage.'), [opt('Falsch. Jede Fläche wird doppelt so lang und doppelt so breit. Der Oberflächeninhalt wird viermal so groß.', true), opt('Stimmt. Doppelte Kanten geben doppelte Flächen.', false, UF), opt('Falsch. Der Oberflächeninhalt wird achtmal so groß.', false, VO), opt('Falsch. Der Oberflächeninhalt bleibt gleich, nur das Volumen wächst.', false, VO)],
        H('E', 'Prüfe es an einem Würfel mit 1 cm und einem mit 2 cm Kantenlänge.'), { nachweis: [URTEIL(false), FREI('Flächen wachsen mit dem Quadrat des Faktors')] }); },
    () => { const [a, b, c] = wahl([[30, 40, 50], [60, 80, 100]]), lm = wahl([2, 2.5, 4]), P = PR(FORM.rdreieck(a, b, c), lm * 100);
      return oAufgabe('E', [`Eine Rampe hat die Form von einem Prisma. Die Grundfläche ist ${grundText(P.F)}.`, `Die Rampe ist ${TL(lm, 'm')} breit. Das ist die Körperhöhe.`, 'Berechne den Oberflächeninhalt der Rampe in Quadratmetern.'], P, H('E', 'Wandle zuerst alle Längen in dieselbe Einheit um.'), { einheit: 'm²', einheiten: ['m²', 'dm²', 'cm²', 'm³'], verlangt: true, zusatz: [[P.O * 100, UZ], [P.O / 100, UZ]], vorweg: [`${TL(lm, 'm')} = ${T(P.h, 'cm')}`] }); },
    () => { const h = zz(5, 10), A = PR(FORM.rechteck(6, 4), h), B = PR(FORM.rdreieck(8, 6, 10), h);
      return auswahl(Z('Zwei Verpackungen haben dasselbe Volumen und dieselbe Körperhöhe.', `Verpackung A hat als Grundfläche ${grundText(A.F)}, Verpackung B ${grundText(B.F)}.`, `Beide sind ${h} cm hoch.`, 'Kreuze an, für welche Verpackung weniger Pappe gebraucht wird.'), [opt('für Verpackung A', A.O < B.O), opt('für Verpackung B', B.O < A.O), opt('Für beide wird gleich viel gebraucht.', false, 'gleicher-umfang-gleiche-flaeche')],
        H('E', 'Die Grundflächen sind gleich groß. Vergleiche die Umfänge.'), { nachweis: [PN(A, 'O'), PN(B, 'O'), VGL(T(A.O, 'cm²'), T(B.O, 'cm²'), { groesser: 'für Verpackung B', kleiner: 'für Verpackung A', gleich: 'Für beide wird gleich viel gebraucht.' })] }); },
  ]);
}
