// Aufgaben zu 7.5.X2 „Regelmäßige Vielecke“ (Lernziel R1) nach ADR 0015 und ADR 0063.
// Grilling mit Nils (2026-11-30): Abstecher für alle Niveaustufen. F erkennt regelmäßige Vielecke und zählt Ecken und Achsen,
// G berechnet den Mittelpunktswinkel 360° : n, M den Innenwinkel über das gleichschenklige Dreieck und zeichnet das Sechseck im Heft,
// E begründet (n − 2) · 180° und rechnet rückwärts auf die Eckenzahl. Heftaufgaben: je zwei von sechs auf G, M und E.
import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, figur, dir, plus, H, zahl, grad, auswahl, opt, luecken, lk, Z, FIG, R, kind, urteil } from './7-5-vierecke.mjs';

const R1 = '7.5.X2-R1';
const NAME = { 3: 'Dreieck', 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck', 7: 'Siebeneck', 8: 'Achteck', 9: 'Neuneck', 10: 'Zehneck', 12: 'Zwölfeck' };
const BUCHSTABEN = 'ABCDEFGHIJKL';
const sin = (g) => Math.sin((g * Math.PI) / 180);
// Regelmäßiges n-Eck im Umkreis mit Radius r, die Seite AB liegt unten. o: { kreis, namen, radien: [Ecken], winkel, masse, diagonalen, zerr }
function vieleck(n, { r = 2.6, kreis = false, namen = false, radien = [], winkel = [], masse = [], diagonalen = [], zerr = null } = {}) {
  const ecken = Object.fromEntries([...Array(n)].map((_, i) => { const p = plus([0, 0], dir(270 - 180 / n + (i * 360) / n), r); return [BUCHSTABEN[i], zerr ? zerr(p, i) : p]; }));
  const mitM = kreis || radien.length > 0;
  return figur({ punkte: { ...ecken, ...(mitM ? { M: [0, 0] } : {}) }, ohneName: namen ? [] : Object.keys(ecken),
    linien: [...Object.keys(ecken).map((p, i) => [p, BUCHSTABEN[(i + 1) % n]]), ...radien.map((p) => ['M', p, { stil: 'hilfs' }]), ...diagonalen.map(([p, q]) => [p, q, { stil: 'hilfs' }])], winkel, masse, kreise: kreis ? [['M', r]] : [] });
}
const VL = (n, was, wert, extra = {}) => ({ art: 'vieleck', n, was, wert, ...extra });
const hMitte = (n, k) => H(n, 'Am Mittelpunkt liegen so viele gleich große Winkel, wie das Vieleck Ecken hat. Zusammen sind sie 360° groß.', 'Im Quadrat sind es 4 Winkel: 360° : 4 = 90°.', `Rechne 360° : ${k}.`);

export function regelmaessigeVielecke() {
  sechs(R1, 'F', [
    () => { const n = wahl([5, 6, 8]);
      return zahl(Z('Das Vieleck ist regelmäßig.', 'Zähle die Ecken.'), n, [[n - 1, 'viereck-eigenschaft'], [n + 1, 'viereck-eigenschaft']], H('F', 'Zähle der Reihe nach. Merke dir, wo du anfängst.', 'Ein Quadrat hat 4 Ecken.', 'Beginne bei der Ecke unten links.'), { bild: vieleck(n), nachweis: [VL(n, 'ecken', n)] }); },
    () => { const n = wahl([5, 6, 8]);
      return auswahl(Z('Das Vieleck ist regelmäßig.', 'Kreuze seinen Namen an.'), [5, 6, 8].map((k) => opt(NAME[k], k === n, k === n ? undefined : 'viereck-eigenschaft')), H('F', 'Der Name nennt die Zahl der Ecken.', 'Ein Vieleck mit 4 Ecken heißt Viereck.', 'Zähle die Ecken.'), { bild: vieleck(n), nachweis: [VL(n, 'ecken', n)] }); },
    () => { const n = wahl([5, 6, 8]);
      return zahl(Z('Das Vieleck ist regelmäßig.', 'Es hat so viele Symmetrieachsen wie Ecken.', 'Gib die Anzahl der Symmetrieachsen an.'), n, [[n / 2, 'diagonale-als-achse'], [2 * n, 'diagonale-als-achse'], [n - 1, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x)), H('F', 'Zähle zuerst die Ecken.', 'Ein Quadrat hat 4 Ecken und 4 Symmetrieachsen.', 'Die Zahl der Achsen ist die Zahl der Ecken.'), { bild: vieleck(n), nachweis: [VL(n, 'achsen', n)] }); },
    () => { const n = wahl([5, 6]), ok = wahl([true, false, false]), art = wahl(['breit', 'ecke']);
      const zerr = ok ? null : art === 'breit' ? (p) => [p[0] * 1.5, p[1]] : (p, i) => (i === Math.floor(n / 2) ? [p[0] * 0.45, p[1] * 0.45] : p);
      return auswahl(Z('Prüfe das Vieleck.', 'Kreuze die richtige Antwort an.'), [opt('Es ist regelmäßig. Alle Seiten sind gleich lang und alle Winkel gleich groß.', ok, ok ? undefined : 'viereck-eigenschaft'), opt('Es ist nicht regelmäßig. Die Seiten sind verschieden lang.', !ok, ok ? 'lage-prototyp' : undefined)],
        H('F', 'Vergleiche die Seiten. Vergleiche dann die Winkel.', 'Ein Quadrat ist regelmäßig. Ein langes Rechteck ist es nicht.', 'Suche eine Seite, die länger oder kürzer ist als die anderen.'), { bild: vieleck(n, { zerr }), nachweis: [{ art: 'vieleckform', regelmaessig: ok, ecken: n }] }); },
    () => { const n = wahl([5, 6, 8]), s = zz(2, 4);
      return zahl(Z(`Das regelmäßige ${NAME[n]} hat ${n} gleich lange Seiten.`, `Jede Seite ist ${s} cm lang.`, 'Berechne den Umfang.'), n * s, [[n + s, 'viereck-eigenschaft'], [s, 'viereck-eigenschaft'], [(n - 1) * s, 'viereck-eigenschaft']], H('F', 'Der Umfang ist die Länge aller Seiten zusammen.', 'Ein Quadrat mit 3 cm Seitenlänge hat den Umfang 4 · 3 cm = 12 cm.', `Rechne ${n} · ${s} cm.`),
        { einheit: 'cm', bild: vieleck(n, { r: s / (2 * sin(180 / n)), masse: [['A', 'B', `${s} cm`]] }), nachweis: [`${n} · ${s} = ${n * s}`, VL(n, 'umfang', n * s, { seite: s })] }); },
    () => { const n = wahl([9, 10, 12]);
      return zahl(Z('Das Vieleck ist regelmäßig.', 'Alle Seiten sind gleich lang.', 'Zähle die Seiten.'), n, [[n - 1, 'viereck-eigenschaft'], [n + 1, 'viereck-eigenschaft'], [n - 2, 'viereck-eigenschaft']], H('F', 'Ein Vieleck hat so viele Seiten wie Ecken.', 'Ein Sechseck hat 6 Seiten.', 'Zähle in Ruhe. Merke dir, wo du anfängst.'), { bild: vieleck(n, { r: 2.9 }), nachweis: [VL(n, 'ecken', n)] }); },
  ]);
  const mittelpunkt = (niv, n) => grad(Z(`Das regelmäßige ${NAME[n]} hat ${n} Ecken.`, `Am Mittelpunkt M liegen ${n} gleich große Winkel.`, 'Berechne den Mittelpunktswinkel ε.'), 360 / n, [[180 / n, 'viereck-winkelsumme'], [180 - 360 / n, 'mittelpunkt-innenwinkel'], [360 - n, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x)), hMitte(niv, n),
    { bild: vieleck(n, { kreis: true, radien: ['A', 'B'], winkel: [['M', 'A', 'B', { n: 'ε', wert: 360 / n, frage: true }]] }), nachweis: [`360 : ${n} = ${360 / n}`, VL(n, 'mittelpunktswinkel', 360 / n), FIG('ε')] });
  const heftSeite = (niv, n, r, saetze, hilfen) => { const roh = 20 * r * sin(180 / n), wert = Math.round(roh); if (Math.abs(roh - wert) > 0.4) return null;
    return zahl(['F', 'G'].includes(niv) ? Z(...saetze) : saetze.join(' '), wert, [], hilfen, { einheit: 'mm', toleranz: 2, bild: vieleck(n, { kreis: true, radien: ['A', 'B'], winkel: [['M', 'A', 'B', { wert: 360 / n }]] }), nachweis: [`360 : ${n} = ${360 / n}`, { art: 'heftvieleck', n, r, gesucht: 'seite' }] }); };
  sechs(R1, 'G', [
    () => mittelpunkt('G', wahl([5, 6, 8])),
    () => mittelpunkt('G', wahl([9, 10, 12])),
    () => { const n = wahl([5, 8, 10]), r = wahl([4, 5]);
      return heftSeite('G', n, r, [`Im Heft: Zeichne einen Kreis mit dem Radius ${r} cm.`, `Trage am Mittelpunkt ${n}-mal den Winkel ${360 / n}° an.`, `Verbinde die Punkte auf dem Kreis zu einem ${NAME[n]}.`, 'Miss eine Seite.', 'Gib sie in mm an.'], H('G', 'Zeichne zuerst einen Radius. Trage daran den ersten Winkel an.', 'Jeder neue Schenkel trifft den Kreis in einer Ecke.', 'Miss eine Seite mit dem Geodreieck.')); },
    () => { const n = wahl([5, 6, 8, 10]);
      return zahl(Z(`Ein regelmäßiges ${NAME[n]} hat ${n} Ecken.`, 'Gib die Anzahl der Symmetrieachsen an.'), n, [[n / 2, 'diagonale-als-achse'], [2 * n, 'diagonale-als-achse'], [n - 2, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x)), H('G', 'Ein regelmäßiges Vieleck hat so viele Symmetrieachsen wie Ecken.', 'Ein Quadrat hat 4 Ecken und 4 Symmetrieachsen.', 'Achsen gehen durch Ecken oder durch Seitenmitten.'), { bild: vieleck(n, { kreis: true }), nachweis: [VL(n, 'achsen', n)] }); },
    () => { const r = wahl([3, 4, 5]);
      return zahl(Z(`Im Heft: Zeichne einen Kreis mit dem Radius ${r} cm.`, 'Trage am Mittelpunkt 6-mal den Winkel 60° an.', 'Verbinde die Punkte auf dem Kreis zu einem Sechseck.', 'Miss den Abstand von einer Ecke zur Ecke gegenüber.', 'Gib ihn in mm an.'), 20 * r, [], H('G', 'Zeichne zuerst einen Radius. Trage daran den ersten Winkel an.', 'Die Ecke gegenüber liegt auf der anderen Seite des Mittelpunkts.', 'Die Strecke geht durch den Mittelpunkt.'),
        { einheit: 'mm', toleranz: 2, bild: vieleck(6, { kreis: true, radien: ['A', 'B'], winkel: [['M', 'A', 'B', { wert: 60 }]] }), nachweis: ['360 : 6 = 60', { art: 'heftvieleck', n: 6, r, gesucht: 'durchmesser' }] }); },
    () => { const k = kind(), [a, b] = wahl([[8, 6], [10, 5], [12, 8], [6, 5]]);
      return urteil(Z(`Ein regelmäßiges ${NAME[a]} hat ${a} Ecken, ein regelmäßiges ${NAME[b]} hat ${b} Ecken.`, `${k} sagt: „Mehr Ecken, also ist der Mittelpunktswinkel größer.“`, 'Kreuze die richtige Antwort an.'), false, 'Stimmt. Mit mehr Ecken wird jeder Winkel größer.', `Falsch. 360° wird auf mehr Winkel verteilt: ${360 / a}° ist kleiner als ${360 / b}°.`, 'mittelpunkt-innenwinkel',
        H('G', 'Rechne beide Mittelpunktswinkel aus.', '360° : 4 = 90° und 360° : 3 = 120°.', `Rechne 360° : ${a} und 360° : ${b}.`), { nachweis: [`360 : ${a} = ${360 / a}`, `360 : ${b} = ${360 / b}`], mehr: [[`Stimmt. Es sind ${a} · 360° statt ${b} · 360°.`, 'viereck-winkelsumme']] }); },
  ]);
  sechs(R1, 'M', [
    () => { const n = wahl([5, 9, 10, 12]), m = 360 / n, b = (180 - m) / 2;
      return luecken(`Im regelmäßigen ${NAME[n]} (${n} Ecken) mit dem Mittelpunkt M ist das Dreieck ABM gleichschenklig. Berechne der Reihe nach.\nMittelpunktswinkel ε = {{m}}°\nBasiswinkel bei A = {{b}}°\nInnenwinkel = {{i}}°`, { m: lk(m, [[180 / n, 'viereck-winkelsumme']].filter(([x]) => Number.isInteger(x))), b: lk(b, [[180 - m, 'mittelpunkt-innenwinkel']]), i: lk(2 * b, [[m, 'mittelpunkt-innenwinkel'], [b, 'mittelpunkt-innenwinkel']]) },
        H('M', 'Im gleichschenkligen Dreieck ABM sind die beiden Basiswinkel gleich groß. An jeder Ecke des Vielecks stoßen zwei Basiswinkel zusammen.', `ε = 360° : ${n} = ${m}°. Dann ist 180° − ${m}° = ${180 - m}°, und die Hälfte davon ist ein Basiswinkel.`),
        { bild: vieleck(n, { kreis: true, namen: true, radien: ['A', 'B'], winkel: [['M', 'A', 'B', { n: 'ε', wert: m, frage: true }]] }), nachweis: [`360 : ${n} = ${m}`, R(`180° − ${m}° = ${180 - m}°`), `${180 - m} : 2 = ${b}`, `2 · ${b} = ${2 * b}`, VL(n, 'mittelpunktswinkel', m), VL(n, 'basiswinkel', b), VL(n, 'innenwinkel', 2 * b), FIG('ε', { luecke: 'm' })] }); },
    () => { const n = wahl([6, 8, 10, 12, 9, 5]), m = 360 / n, w = 180 - m;
      return grad(`Berechne den Innenwinkel β eines regelmäßigen ${NAME[n]}s (${n} Ecken).`, w, [[m, 'mittelpunkt-innenwinkel'], [w / 2, 'mittelpunkt-innenwinkel'], [360 - m, 'viereck-winkelsumme']].filter(([x]) => Number.isInteger(x)), H('M', 'Berechne zuerst den Mittelpunktswinkel. Der Innenwinkel ergänzt ihn zu 180°.', `360° : ${n} = ${m}°, und 180° − ${m}° = ${w}°.`),
        { bild: vieleck(n, { kreis: true, namen: true, radien: ['A', 'B', 'C'], winkel: [['B', 'C', 'A', { n: 'β', wert: w, frage: true }]] }), nachweis: [`360 : ${n} = ${m}`, R(`180° − ${m}° = ${w}°`), VL(n, 'innenwinkel', w), FIG('β')] }); },
    () => { const r = wahl([3, 4, 5]);
      return zahl(`Im Heft: Zeichne einen Kreis mit dem Radius r = ${r} cm. Trage den Radius sechsmal nacheinander auf der Kreislinie ab und verbinde die Punkte zu einem regelmäßigen Sechseck. Miss den Abstand zweier gegenüberliegender Ecken. Gib ihn in mm an.`, 20 * r, [], H('M', 'Lass die Zirkelspanne unverändert und stich immer im letzten Punkt ein.', 'Gegenüberliegende Ecken liegen auf einem Durchmesser des Kreises.'),
        { einheit: 'mm', toleranz: 2, bild: vieleck(6, { kreis: true, radien: ['A', 'B'] }), nachweis: [{ art: 'heftvieleck', n: 6, r, gesucht: 'durchmesser' }] }); },
    () => { const n = wahl([5, 6, 8]), ecken = BUCHSTABEN.slice(2, n - 1).split('');
      return zahl(`Von der Ecke A eines regelmäßigen ${NAME[n]}s (${n} Ecken) sind alle Diagonalen gezeichnet. Gib an, in wie viele Dreiecke sie das Vieleck zerlegen.`, n - 2, [[n, 'viereck-eigenschaft'], [n - 3, 'viereck-eigenschaft'], [n - 1, 'viereck-eigenschaft']], H('M', 'Zähle die Dreiecke im Bild.', 'Ein Viereck wird von einer Diagonale in 2 Dreiecke zerlegt.'),
        { bild: vieleck(n, { namen: true, diagonalen: ecken.map((p) => ['A', p]) }), nachweis: [`${n} − 2 = ${n - 2}`, VL(n, 'dreiecke', n - 2)] }); },
    () => { const n = wahl([8, 5, 10, 9]), r = wahl([4, 5]);
      return heftSeite('M', n, r, [`Im Heft: Zeichne ein regelmäßiges ${NAME[n]} (${n} Ecken) in einen Kreis mit dem Radius r = ${r} cm. Der Mittelpunktswinkel ist ${360 / n}° groß.`, 'Miss eine Seite.', 'Gib sie in mm an.'], H('M', 'Trage den Mittelpunktswinkel so oft an, wie das Vieleck Ecken hat.', 'Die Schenkel schneiden den Kreis in den Ecken.')); },
    () => auswahl('Beim regelmäßigen Sechseck lässt sich der Radius genau sechsmal auf der Kreislinie abtragen. Begründe das. Kreuze die richtige Begründung an.',
      [opt('Der Mittelpunktswinkel ist 60° groß. Jedes der sechs Dreiecke ist deshalb gleichseitig, also ist jede Seite so lang wie der Radius.', true), opt('In jedem regelmäßigen Vieleck ist die Seite so lang wie der Radius.', false, 'viereck-eigenschaft'), opt('Der Umfang eines Kreises ist genau sechsmal so lang wie sein Radius.', false, 'viereck-eigenschaft'), opt('Das Sechseck hat sechs Symmetrieachsen. An jeder Achse passt der Radius genau einmal, zusammen also sechsmal.', false, 'diagonale-als-achse')],
      H('M', 'Betrachte ein Dreieck aus zwei Radien und einer Seite. Wie groß sind seine Winkel?', 'Ein gleichschenkliges Dreieck mit einem Winkel von 60° an der Spitze hat drei Winkel von 60°.'), { nachweis: ['360 : 6 = 60', { art: 'urteil', stimmt: true }] }),
  ]);
  sechs(R1, 'E', [
    () => { const n = wahl([7, 8, 9, 10, 12]);
      return grad(`Bestimme die Winkelsumme eines ${NAME[n]}s (${n} Ecken).`, (n - 2) * 180, [[n * 180, 'mittelpunkt-innenwinkel'], [360, 'viereck-winkelsumme'], [(n - 1) * 180, 'viereck-winkelsumme']], H('E', 'Zerlege das Vieleck von einer Ecke aus in Dreiecke.'), { nachweis: [`${n} − 2 = ${n - 2}`, `${n - 2} · 180 = ${(n - 2) * 180}`, VL(n, 'winkelsumme', (n - 2) * 180)] }); },
    () => { const innen = wahl([true, false]), n = wahl(innen ? [12, 15, 18, 20, 10, 9] : [15, 18, 20, 24, 30, 36]), m = 360 / n, w = 180 - m;
      return zahl(innen ? `Jeder Innenwinkel eines regelmäßigen Vielecks ist ${w}° groß. Bestimme die Zahl der Ecken.` : `Der Mittelpunktswinkel eines regelmäßigen Vielecks ist ${m}° groß. Bestimme die Zahl der Ecken.`, n, [[innen ? 360 / w : 180 / m, 'mittelpunkt-innenwinkel'], [n / 2, 'viereck-winkelsumme'], [2 * n, 'viereck-winkelsumme']].filter(([x]) => Number.isInteger(x)),
        H('E', innen ? 'Innenwinkel und Mittelpunktswinkel ergänzen sich zu 180°.' : 'Alle Mittelpunktswinkel zusammen ergeben 360°.'), { nachweis: [...(innen ? [R(`180° − ${w}° = ${m}°`)] : []), `360 : ${m} = ${n}`, VL(n, 'mittelpunktswinkel', m), VL(n, 'ecken', n)] }); },
    () => { const n = wahl([9, 10, 12]), r = wahl([5, 6]);
      return heftSeite('E', n, r, [`Im Heft: Konstruiere ein regelmäßiges ${NAME[n]} (${n} Ecken) in einem Kreis mit dem Radius r = ${r} cm. Berechne dazu zuerst den Mittelpunktswinkel.`, 'Miss eine Seite.', 'Gib sie in mm an.'], H('E', 'Der Mittelpunktswinkel ist der n-te Teil von 360°.')); },
    () => auswahl('Die Winkelsumme in einem Vieleck mit n Ecken ist (n − 2) · 180°. Begründe die Formel. Kreuze die richtige Begründung an.',
      [opt('Die Diagonalen von einer Ecke aus zerlegen das Vieleck in n − 2 Dreiecke. Jedes hat die Winkelsumme 180°.', true), opt('Das Vieleck besteht aus n Dreiecken um den Mittelpunkt, deshalb ist die Winkelsumme n · 180°.', false, 'mittelpunkt-innenwinkel'), opt('Mit jeder weiteren Ecke kommen 90° dazu.', false, 'viereck-winkelsumme'), opt('Jedes Vieleck hat die Winkelsumme 360°, die Formel gilt nur für n = 4.', false, 'viereck-winkelsumme')],
      H('E', 'Prüfe die Formel am Dreieck und am Viereck. Zeichne dann ein Fünfeck mit den Diagonalen von einer Ecke aus.'), { nachweis: [{ art: 'urteil', stimmt: true }] }),
    () => { const [n, s] = wahl([[5, 4], [5, 5], [6, 3], [6, 4], [8, 3]]), w = 180 - 360 / n, roh = 20 * (s / (2 * sin(180 / n))) * sin(360 / n), wert = Math.round(roh); if (Math.abs(roh - wert) > 0.4) return null;
      return zahl(`Im Heft: Zeichne ein regelmäßiges ${NAME[n]} (${n} Ecken) mit der Seitenlänge ${s} cm. Jeder Innenwinkel ist ${w}° groß. Miss die Diagonale von A nach C. Gib sie in mm an.`, wert, [], H('E', 'Zeichne eine Seite, trage an beiden Enden den Innenwinkel an und miss wieder die Seitenlänge ab.'),
        { einheit: 'mm', toleranz: 2, bild: vieleck(n, { namen: true, diagonalen: [['A', 'C']], r: 2.4 }), nachweis: [`360 : ${n} = ${360 / n}`, R(`180° − ${360 / n}° = ${w}°`), { art: 'heftvieleck', n, seite: s, gesucht: 'diagonale' }] }); },
    () => auswahl('Ein Parkett bedeckt eine Fläche lückenlos mit gleichen Figuren. Untersuche, mit welchen regelmäßigen Vielecken das gelingt. Kreuze alle an.',
      mische([opt('regelmäßiges Dreieck', true), opt('Quadrat', true), opt('regelmäßiges Fünfeck', false, 'mittelpunkt-innenwinkel'), opt('regelmäßiges Sechseck', true), opt('regelmäßiges Achteck', false, 'mittelpunkt-innenwinkel')]),
      H('E', 'An einer Ecke des Parketts müssen sich die Innenwinkel zu 360° ergänzen.'), { mehrfach: true, nachweis: [{ art: 'parkett' }] }),
  ]);
}
