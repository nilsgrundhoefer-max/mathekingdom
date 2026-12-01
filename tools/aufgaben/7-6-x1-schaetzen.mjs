// Aufgaben zum Abstecher 7.6.X1 „Schätzen mit dem Dreisatz“ (Lernziel S1) nach ADR 0015 und ADR 0064.
// Schätzen heißt hier: von einer Annahme oder einer kleinen Stichprobe mit dem Dreisatz auf das Ganze schließen und sinnvoll runden.
// F: Die Annahme steht da, gerechnet wird in der Dreisatztabelle mit vorgegebenen Rechenpfeilen (mal 10). G: Rechenpfeile selbst, Ergebnis runden.
// M: die passende Annahme aus drei Vorschlägen wählen, Größenordnung bestimmen, Einheiten angleichen. E: Annahmen und Stichproben beurteilen,
// zwei Schritte, dazu zwei offene Heftaufgaben („Schreibe deine Annahmen auf“); geprüft wird dort nur die Größenordnung als Auswahl.
// Nur in diesem Abstecher wird gerundet; alle anderen Aufgaben des Kapitels gehen auf. Die Aufgaben sind eigene (keine aus Fermi-Sammlungen übernommen).

import { wahl, Z, opt, auswahl, kind, sechs, H, FREI, E, zahl, LK, PF, dreisatz, mitEinheit, dbild, wbild, TAB, DS, WERT, gz } from './7-6-zuordnungen.mjs';

const S1 = '7.6.X1-S1';
const ez = (x, eins, viele) => `${x} ${x === 1 ? eins : viele}`;
// Stichproben zum Hochrechnen: x0 Stück der ersten Größe gehören zu y0 der zweiten.
const HOCH = {
  schritte: { kopf: ['Anzahl Schritte', 'Länge'], x0: 10, y0: [6, 7], ye: 'm', kurz: (x) => `${x} Schritte`, satz: (x, y) => `${x} Schritte sind zusammen ${y} m lang.`, intro: (kn) => `${kn} misst die eigenen Schritte.` },
  mauer: { kopf: ['Länge der Mauer', 'Anzahl Steine'], x0: 1, y0: [3, 4, 5], ye: 'Steine', kurz: (x) => `${x} m`, satz: (x, y) => `In einer Reihe der Burgmauer liegen auf ${x} m Länge ${y} Steine.`, intro: () => 'Die Burgmauer wird ausgebessert.' },
  herz: { kopf: ['Zeit', 'Anzahl Herzschläge'], x0: 1, y0: [70, 80], ye: 'Schläge', kurz: (x) => `${x} min`, satz: (x, y) => `In ${ez(x, 'Minute', 'Minuten')} schlägt das Herz ungefähr ${y}-mal.`, intro: (kn) => `${kn} fühlt den eigenen Puls.` },
  seiten: { kopf: ['Anzahl Seiten', 'Anzahl Zeilen'], x0: 1, y0: [25, 30, 35], ye: 'Zeilen', kurz: (x) => ez(x, 'Seite', 'Seiten'), satz: (x, y) => `${ez(x, 'Seite', 'Seiten')} im Buch hat ungefähr ${y} Zeilen.`, intro: (kn) => `${kn} liest ein dickes Buch.` },
  muenzen: { kopf: ['Anzahl Münzen', 'Gewicht'], x0: 10, y0: [75, 80], ye: 'g', kurz: (x) => `${x} Münzen`, satz: (x, y) => `${x} Münzen wiegen zusammen ${y} g.`, intro: () => 'In der Schatzkammer der Burg liegen viele gleiche Münzen.' },
  atem: { kopf: ['Zeit', 'Anzahl Atemzüge'], x0: 1, y0: [15, 16, 18], ye: 'Atemzüge', kurz: (x) => `${x} min`, satz: (x, y) => `In ${ez(x, 'Minute', 'Minuten')} atmet ein Mensch ungefähr ${y}-mal.`, intro: (kn) => `${kn} zählt die eigenen Atemzüge.` },
};
const runde = (v, stelle) => Math.round(v / stelle) * stelle;
const STELLE = { 100: 'Hunderter', 1000: 'Tausender' };

export function schaetzen7() {
  // Dreisatztabelle zum Hochrechnen. fs: die beiden Faktoren. pf: 'fest' oder 'luecke'.
  const tab = (n, name, fs, pf) => () => { const c = HOCH[name], y0 = wahl(c.y0), xs = [c.x0, c.x0 * fs[0], c.x0 * fs[0] * fs[1]], ys = xs.map((x) => (x / c.x0) * y0), kn = kind();
    if (ys[2] >= 10000 || xs[2] >= 10000) return null;
    const pfeile = pf === 'fest' ? fs.map((f) => [`· ${f}`, `· ${f}`]) : fs.map((f, i) => [PF('·', `pl${i + 1}`, f), PF('·', `pr${i + 1}`, f)]);
    return dreisatz(Z(c.intro(kn), c.satz(xs[0], ys[0]), pf === 'fest' ? 'Ergänze die Dreisatztabelle.' : 'Ergänze die Dreisatztabelle und die Rechenpfeile.'), c.kopf,
      [[c.kurz(xs[0]), `${ys[0]} ${c.ye}`], [c.kurz(xs[1]), mitEinheit(LK('ym', E(ys[1]), [[E(ys[0] + fs[0]), 'prop-addiert']]), c.ye)], [c.kurz(xs[2]), mitEinheit(LK('y1', E(ys[2]), [[E(ys[1] + fs[1]), 'prop-addiert'], [E(ys[1]), 'dreisatz-zwischenwert']]), c.ye)]], pfeile,
      H(n, 'Rechne in beiden Spalten dasselbe.', 'Links steht „· 10“. Dann steht rechts auch „· 10“.', `Rechne zuerst ${ys[0]} · ${fs[0]}. Rechne das Ergebnis dann mal ${fs[1]}.`), { nachweis: [TAB('prop')] }); };
  // Letzte Zeile der Tabelle wählen.
  const letzteZeile = (n, name, fs) => () => { const c = HOCH[name], y0 = wahl(c.y0), xs = [c.x0, c.x0 * fs[0], c.x0 * fs[0] * fs[1]], ys = xs.map((x) => (x / c.x0) * y0), o = (y) => `${c.kurz(xs[2])} → ${gz(y)} ${c.ye}`;
    return auswahl(Z(c.satz(xs[0], ys[0]), 'Die letzte Zeile der Dreisatztabelle fehlt.', 'Kreuze die passende Zuordnung an.'), [opt(o(ys[2]), true), opt(o(ys[1] + fs[1]), false, 'prop-addiert'), opt(o(ys[1]), false, 'dreisatz-zwischenwert')],
      H(n, 'Der Rechenpfeil sagt die Rechnung für beide Spalten.', 'Links steht „· 10“. Dann steht rechts auch „· 10“.', `Rechne ${ys[1]} · ${fs[1]}.`), { bild: dbild(c.kopf, [[c.kurz(xs[0]), `${ys[0]} ${c.ye}`], [c.kurz(xs[1]), `${ys[1]} ${c.ye}`], [c.kurz(xs[2]), { luecke: 'offen', einheit: c.ye }]], fs.map((f) => [`· ${f}`, `· ${f}`])), nachweis: [DS('prop', [String(xs[0]), String(ys[0])], String(xs[2]), String(ys[2]))] }); };
  // F: von einer Reihe auf den ganzen Saal schätzen.
  const saal = () => () => { const kn = kind(), je = wahl([10, 20]), reihen = wahl([20, 30, 40]), was = wahl([['Reihe', 'Reihen', 'Stühle', 'In der Burghalle stehen Stühle für ein Fest.'], ['Kiste', 'Kisten', 'Äpfel', 'Im Burgkeller stehen Kisten mit Äpfeln.']]);
    return auswahl(Z(was[3], `${kn} zählt nur 1 ${was[0]}.`, `Es gibt ${reihen} gleiche ${was[1]}.`, 'Kreuze die passende Schätzung an.'), [opt(`ungefähr ${je * reihen} ${was[2]}`, true), opt(`ungefähr ${je + reihen} ${was[2]}`, false, 'prop-addiert'), opt(`ungefähr ${je} ${was[2]}`, false, 'dreisatz-zwischenwert')],
      H('F', 'Du zählst einen kleinen Teil und rechnest dann mal.', `1 ${was[0]} hat ${je} ${was[2]}.`, `Rechne ${je} · ${reihen}.`), { bild: wbild({ namen: [`Anzahl ${was[1]}`, `Anzahl ${was[2]}`], paare: [['1', String(je)]] }), nachweis: [DS('prop', ['1', String(je)], String(reihen), String(je * reihen))] }); };
  // G: hochrechnen und runden.
  const puls = (n) => () => { const kn = kind(), y0 = wahl([68, 72, 76, 84]), genau = y0 * 60;
    return zahl(Z(`In 1 Minute schlägt das Herz von ${kn} ${y0}-mal.`, 'Berechne die Anzahl der Herzschläge in 1 Stunde.', 'Runde das Ergebnis auf Hunderter.'), E(runde(genau, 100)), 'Schläge', [[E(genau), 'ueberschlag-nicht-gerundet'], [E(y0 * 10), 'dreisatz-zwischenwert'], [E(Math.floor(genau / 100) * 100), 'runden-abschneiden']],
      H(n, 'Eine Stunde hat 60 Minuten.', 'Rechne erst mal 10, dann mal 6.', `Rechne ${y0} · 60 und runde dann auf Hunderter.`), { bild: dbild(['Zeit', 'Anzahl Herzschläge'], [['1 min', `${y0} Schläge`], ['10 min', { luecke: 'a', einheit: 'Schläge' }], ['60 min', { luecke: 'b', einheit: 'Schläge' }]], [['· 10', '· 10'], ['· 6', '· 6']]), nachweis: [`${y0} · 60 = ${genau}`, WERT(String(runde(genau, 100)))] }); };
  // Sinnvoll gerundete Angabe wählen.
  const angabe = (n) => () => { const kn = kind(), [was, genau, stelle] = wahl([['Zuschauer im Stadion', 4318, 100], ['Körner in einer Tüte Reis', 47260, 1000], ['Schritte auf dem Wanderweg', 8742, 100], ['Steine in der Burgmauer', 12480, 1000]]), gut = runde(genau, stelle);
    return auswahl(Z(`${kn} schätzt mit dem Dreisatz: ${was}.`, `Die Rechnung ergibt ${gz(genau)}.`, 'Kreuze die sinnvolle Angabe an.'), [opt(`ungefähr ${gz(gut)}`, true), opt(`genau ${gz(genau)}`, false, 'ueberschlag-nicht-gerundet'), opt(`ungefähr ${gz(10 ** String(genau).length)}`, false, 'runden-falsche-stelle')],
      H(n, 'Eine Schätzung ist nie ganz genau.', 'Darum gibst du ein gerundetes Ergebnis an.', `Runde ${gz(genau)} auf ${STELLE[stelle]}.`), { nachweis: [FREI(`Geschätzte Werte werden gerundet angegeben: ${genau} ist ungefähr ${gut}`)] }); };
  // Rückwärts: von der Länge auf die Anzahl der Schritte.
  const rueck = (n) => () => { const y0 = wahl([6, 7, 8]), fs = wahl([[10, 5], [10, 3], [5, 4]]), ys = [y0, y0 * fs[0], y0 * fs[0] * fs[1]], xs = [10, 10 * fs[0], 10 * fs[0] * fs[1]], kn = kind();
    return dreisatz(Z(`${kn} geht 10 Schritte und misst ${y0} m.`, `Bestimme die Anzahl der Schritte für ${ys[2]} m.`, 'Ergänze die Dreisatztabelle und die Rechenpfeile.'), ['Länge', 'Anzahl Schritte'], [[`${ys[0]} m`, '10 Schritte'], [`${ys[1]} m`, mitEinheit(LK('ym', E(xs[1]), [[E(10 + fs[0]), 'prop-addiert']]), 'Schritte')], [`${ys[2]} m`, mitEinheit(LK('y1', E(xs[2]), [[E(xs[1]), 'dreisatz-zwischenwert'], [E(xs[1] + fs[1]), 'prop-addiert']]), 'Schritte')]],
      fs.map((f, i) => [PF('·', `pl${i + 1}`, f), PF('·', `pr${i + 1}`, f)]), H(n, 'Hier steht die Länge links.', 'Rechne in beiden Spalten dasselbe.', `Suche die Zahl, mit der aus ${ys[0]} m die ${ys[1]} m werden.`), { nachweis: [TAB('prop')] }); };
  // Von der Minute auf die Stunde.
  const stunde = (n) => () => { const c = HOCH.atem, y0 = wahl(c.y0), kn = kind();
    return zahl(Z(c.intro(kn), c.satz(1, y0), 'Berechne die Anzahl der Atemzüge in 1 Stunde.'), E(y0 * 60), 'Atemzüge', [[E(y0 * 10), 'dreisatz-zwischenwert'], [E(y0 + 60), 'prop-addiert'], [E(y0 * 100), 'einheiten-nicht-angeglichen']],
      H(n, 'Eine Stunde hat 60 Minuten.', 'Rechne erst mal 10, dann mal 6.', `Rechne ${y0} · 60.`), { nachweis: [DS('prop', ['1', String(y0)], '60', String(y0 * 60), { frei: true })] }); };

  // M: die passende Annahme wählen.
  const ANNAHMEN = [['die Länge von einem Schritt', '60 cm', ['6 cm', '6 m', '60 m']], ['das Gewicht von einem Apfel', '150 g', ['15 g', '15 kg', '1,5 g']], ['die Dicke von einem Schulbuch', '2 cm', ['2 mm', '20 cm', '2 m']], ['die Zeit für 1 km zu Fuß', '12 Minuten', ['1 Minute', '2 Stunden', '12 Stunden']], ['die Höhe von einem Stockwerk', '3 m', ['30 cm', '30 m', '3 km']], ['das Gewicht von einem Mauerstein der Burg', '20 kg', ['20 g', '2 g', '20 t']]];
  const annahme = () => () => { const kn = kind(), [was, gut, schlecht] = wahl(ANNAHMEN);
    return auswahl(Z(`${kn} will schätzen und braucht dafür ${was}.`, 'Kreuze die passende Annahme an.'), [opt(gut, true), ...schlecht.map((x) => opt(x, false, 'annahme-unpassend'))],
      H('M', 'Stell dir die Größe vor oder vergleiche sie mit etwas, das du kennst.', 'Eine Annahme muss nicht genau sein, aber die Größenordnung muss passen.'), { nachweis: [FREI(`Stützgröße aus dem Alltag: ${was} ist ungefähr ${gut}`)] }); };
  // Annahme wählen und rechnen.
  const schritteWeg = () => () => { const kn = kind(), km = wahl([2, 3, 4, 6]);
    return zahl(Z(`${kn} schätzt die Anzahl der Schritte für einen Weg von ${km} km. Für die Länge von einem Schritt stehen drei Annahmen zur Wahl: 5 cm, 50 cm oder 5 m.`, 'Wähle die passende Annahme und berechne damit die Anzahl der Schritte.'), E(km * 2000), 'Schritte', [[E(km * 20000), 'annahme-unpassend'], [E(km * 200), 'annahme-unpassend'], [E(km * 20), 'einheiten-nicht-angeglichen']],
      H('M', 'Ein Schritt ist ungefähr 50 cm lang. Zwei Schritte sind dann 1 m.', `${km} km sind ${km * 1000} m. Rechne ${km * 1000} · 2.`), { nachweis: [`${km * 1000} · 2 = ${km * 2000}`, FREI('Annahme: 1 Schritt ist 50 cm lang, also 2 Schritte je Meter'), WERT(String(km * 2000))] }); };
  // Größenordnung bestimmen.
  const groessenordnung = () => () => { const [satz, frage, r1, r2, gut, rest] = wahl([['Das Herz schlägt ungefähr 70-mal in 1 Minute.', 'die Anzahl der Herzschläge an 1 Tag', '70 · 60 = 4200', '4200 · 24 = 100800', '100 000', ['1000', '10 Millionen', '1 Milliarde']], ['Ein Mensch atmet ungefähr 15-mal in 1 Minute.', 'die Anzahl der Atemzüge an 1 Tag', '15 · 60 = 900', '900 · 24 = 21600', '20 000', ['200', '2 Millionen', '200 Millionen']], ['Ein Wasserhahn tropft ungefähr 30-mal in 1 Minute.', 'die Anzahl der Tropfen an 1 Tag', '30 · 60 = 1800', '1800 · 24 = 43200', '40 000', ['400', '4 Millionen', '400 Millionen']]]);
    return auswahl(Z(satz, `Bestimme die Größenordnung für ${frage}.`), [opt(`ungefähr ${gut}`, true), ...rest.map((x, i) => opt(`ungefähr ${x}`, false, i === 0 ? 'sach-schritt-vergessen' : undefined))],
      H('M', 'Rechne in zwei Schritten hoch: von der Minute auf die Stunde, von der Stunde auf den Tag.', `Rechne ${r1.split(' = ')[0]} und das Ergebnis mal 24. Runde dann stark.`), { nachweis: [r1, r2, FREI('Größenordnung des gerundeten Ergebnisses')] }); };
  // Stichprobe hochrechnen und runden.
  const stichprobe = () => () => { const kn = kind(), c = wahl([946, 1018, 1062, 974]), genau = c * 50;
    return zahl(Z(`${kn} zählt eine Stichprobe: In 20 g Reis sind ${c} Körner.`, 'Rechne auf 1 kg Reis hoch. Runde das Ergebnis auf Tausender.'), E(runde(genau, 1000)), 'Körner', [[E(genau), 'ueberschlag-nicht-gerundet'], [E(c * 5), 'einheiten-nicht-angeglichen'], [E(Math.floor(genau / 1000) * 1000), 'runden-abschneiden']],
      H('M', '1 kg sind 1000 g. Das ist das 50-Fache von 20 g.', `Rechne ${c} · 50 und runde auf Tausender.`), { nachweis: [`${c} · 50 = ${genau}`, WERT(String(runde(genau, 1000)))] }); };
  // Einheiten angleichen: Papierstapel.
  const papier = () => () => { const h = wahl([5, 6]), blatt = wahl([[100000, 200], [200000, 400], [1000000, 2000]]), cm = blatt[1] * h;
    return zahl(Z(`Ein Stapel mit 500 Blatt Papier ist ${h} cm hoch.`, `Berechne die Höhe von einem Stapel mit ${gz(blatt[0])} Blatt. Gib das Ergebnis in Metern an.`), E(cm / 100), 'm', [[E(cm), 'einheiten-nicht-angeglichen'], [E(cm / 10), 'einheiten-nicht-angeglichen'], [E(h), 'sach-schritt-vergessen']],
      H('M', `${gz(blatt[0])} Blatt sind das ${blatt[1]}-Fache von 500 Blatt.`, `Rechne ${h} cm · ${blatt[1]} und wandle in Meter um: 100 cm sind 1 m.`), { nachweis: [`${blatt[1]} · ${h} = ${cm}`, `${cm} : 100 = ${cm / 100}`, WERT(String(cm / 100))] }); };
  // Zwei Schritte: Bücherei.
  const buecherei = () => () => { const b = wahl([5, 6]), je = wahl([32, 38, 42]), r = wahl([20, 25, 30]), genau = b * je * r;
    if (genau % 1000 === 500 || genau % 1000 === 0) return null;
    return zahl(Z(`In der Bücherei stehen ${r} gleiche Regale. Jedes Regal hat ${b} Böden. Auf einem Boden stehen ungefähr ${je} Bücher.`, 'Schätze die Anzahl der Bücher. Runde das Ergebnis auf Tausender.'), E(runde(genau, 1000)), 'Bücher', [[E(genau), 'ueberschlag-nicht-gerundet'], [E(b * je), 'sach-schritt-vergessen'], [E(je * r), 'sach-schritt-vergessen']],
      H('M', 'Rechne in zwei Schritten: erst die Bücher in einem Regal, dann die Bücher in allen Regalen.', `Rechne ${b} · ${je} und das Ergebnis mal ${r}. Runde dann auf Tausender.`), { nachweis: [`${b} · ${je} = ${b * je}`, `${b * je} · ${r} = ${genau}`, WERT(String(runde(genau, 1000)))] }); };

  // E: offene Heftaufgaben. Geprüft wird nur die Größenordnung.
  const OFFEN = [['wie viele Schritte du in einem Jahr gehst', '2 Millionen', ['20 000', '200 Millionen', '20 Milliarden'], '5000 · 365 = 1825000'], ['wie viele Stunden du in einem Schuljahr im Unterricht sitzt', '1000', ['10', '100 000', '10 Millionen'], '6 · 190 = 1140'],
    ['wie viele Wörter ein Buch mit 200 Seiten hat', '50 000', ['500', '5 Millionen', '500 Millionen'], '250 · 200 = 50000'], ['wie viele Liter Wasser du in einem Jahr trinkst', '500', ['5', '50 000', '5 Millionen'], '365 · 1,5 = 547,5']];
  const offen = (liste) => () => { const [frage, gut, rest, rechnung] = wahl(liste);
    return auswahl(Z(`Im Heft: Schätze, ${frage}. Schreibe deine Annahmen und deine Rechnung auf.`, 'Kreuze die Größenordnung von deinem Ergebnis an.'), [opt(`ungefähr ${gut}`, true), ...rest.map((x) => opt(`ungefähr ${x}`, false, 'annahme-unpassend'))],
      H('E', 'Zerlege die Frage: Schätze zuerst einen Wert für einen Tag oder eine Seite und rechne dann mit dem Dreisatz hoch.'), { nachweis: [FREI(`Offene Schätzaufgabe. Größenordnung mit üblichen Annahmen: ${rechnung}`)] }); };
  // Annahme beurteilen.
  const annahmeUrteil = () => () => { const kn = kind(), m = wahl([1200, 1500, 1800]), falsch = m / 3;
    return auswahl(Z(`${kn} schätzt die Anzahl der Schritte auf dem Schulweg von ${m} m. ${kn} nimmt an: „Ein Schritt ist 3 m lang.“ Die Rechnung ergibt ${falsch} Schritte.`, 'Beurteile die Schätzung.'),
      [opt('Die Rechnung passt, aber die Annahme nicht. Ein Schritt ist kürzer als 1 m, es sind also viel mehr Schritte.', true), opt('Die Annahme passt, aber die Rechnung nicht.', false), opt('Annahme und Rechnung passen. Beim Schätzen ist jede Annahme erlaubt.', false, 'annahme-unpassend'), opt('Die Annahme passt nicht. Ein Schritt ist länger als 3 m, es sind also weniger Schritte.', false, 'annahme-unpassend')],
      H('E', 'Prüfe zwei Dinge getrennt: Ist richtig gerechnet, und passt die Annahme zur Wirklichkeit?'), { nachweis: [`${m} : 3 = ${falsch}`, FREI('Ein Schritt ist ungefähr 60 cm bis 75 cm lang')] }); };
  // Zwei verkettete Dreisätze: tropfender Wasserhahn.
  const tropfen = () => () => { const jeMin = wahl([20, 30, 40]), tropfen = jeMin * 60 * 24, ml = tropfen / 20;
    return zahl(Z(`Ein Wasserhahn tropft gleichmäßig ${jeMin}-mal in 1 Minute. 20 Tropfen sind ungefähr 1 ml Wasser.`, 'Schätze die Wassermenge an 1 Tag in Millilitern. Runde das Ergebnis auf Hunderter.'), E(runde(ml, 100)), 'ml', [[E(ml), 'ueberschlag-nicht-gerundet'], [E(tropfen), 'sach-schritt-vergessen'], [E(runde((jeMin * 60) / 20, 100)), 'sach-schritt-vergessen']],
      H('E', 'Rechne zuerst die Anzahl der Tropfen an 1 Tag aus (1 Tag hat 24 Stunden mit je 60 Minuten). Rechne die Tropfen dann in Milliliter um.'), { nachweis: [`${jeMin} · 60 = ${jeMin * 60}`, `${jeMin * 60} · 24 = ${tropfen}`, `${tropfen} : 20 = ${ml}`, WERT(String(runde(ml, 100)))] }); };
  // Stichprobe beurteilen.
  const stichprobeUrteil = () => () => { const kn = kind(), autos = wahl([12, 15, 18]), hoch = autos * 60 * 24;
    return auswahl(Z(`${kn} zählt morgens um 8 Uhr an der Straße vor der Schule ${autos} Autos in 1 Minute. ${kn} rechnet mit dem Dreisatz hoch: „An 1 Tag fahren hier ${gz(hoch)} Autos vorbei.“`, 'Beurteile die Schätzung.'),
      [opt('Die Rechnung passt, aber die Stichprobe nicht. Nachts fahren viel weniger Autos als morgens um 8 Uhr.', true), opt('Die Schätzung passt. Mit einer Stichprobe darf man immer auf den ganzen Tag hochrechnen.', false, 'modell-ungeprueft'), opt(`Die Rechnung ist falsch. An 1 Tag sind es ${gz(autos * 24)} Autos.`, false, 'sach-schritt-vergessen'), opt('Die Stichprobe ist zu groß. Eine Sekunde hätte gereicht.', false)],
      H('E', 'Der Dreisatz nimmt an: In jeder Minute fahren gleich viele Autos. Überlege, ob das für den ganzen Tag gilt.'), { nachweis: [`${autos} · 60 = ${autos * 60}`, `${autos * 60} · 24 = ${hoch}`, FREI('Die Stichprobe ist nicht für den ganzen Tag typisch')] }); };
  // Spanne: mit der größten Annahme die kleinste Anzahl bestimmen.
  const spanne = () => () => { const kn = kind(), km = wahl([3, 6, 9]), klein = (km * 1000 * 100) / 75, gross = (km * 1000 * 100) / 60;
    return zahl(Z(`${kn} schätzt die Anzahl der Schritte für ${km} km. Ein Schritt ist zwischen 60 cm und 75 cm lang.`, 'Bestimme die kleinste Anzahl von Schritten, die zu diesen Annahmen passt.'), E(klein), 'Schritte', [[E(gross), 'sach-frage-verfehlt'], [E(km * 1000), 'annahme-unpassend']],
      H('E', 'Mit langen Schritten braucht man weniger Schritte. Rechne die Strecke in Zentimeter um und teile durch die größere Schrittlänge.'), { nachweis: [`${km * 1000} · 100 = ${km * 100000}`, `${km * 100000} : 75 = ${klein}`, WERT(String(klein))] }); };

  sechs(S1, 'F', [tab('F', 'schritte', [10, 10], 'fest'), tab('F', 'mauer', [10, 10], 'fest'), tab('F', 'herz', [10, 6], 'fest'), letzteZeile('F', 'seiten', [10, 10]), tab('F', 'muenzen', [10, 10], 'fest'), saal()]);
  sechs(S1, 'G', [tab('G', 'schritte', [5, 4], 'luecke'), puls('G'), angabe('G'), rueck('G'), tab('G', 'mauer', [20, 5], 'luecke'), stunde('G')]);
  sechs(S1, 'M', [annahme(), schritteWeg(), groessenordnung(), stichprobe(), papier(), buecherei()]);
  sechs(S1, 'E', [offen(OFFEN.slice(0, 2)), annahmeUrteil(), tropfen(), stichprobeUrteil(), spanne(), offen(OFFEN.slice(2))]);
}
