// Aufgaben zu 8.7.4 „Boxplots“ (Lernziele B1, B2) nach ADR 0077.
// B1: Boxplot lesen. F liest die fünf Kenngrößen an einer Skala, auf der jede Zahl steht, G rechnet mit ihnen und lernt: In jedem Abschnitt
//     liegt etwa ein Viertel der Werte. M und E vergleichen zwei Boxplots über derselben Skala.
// B2: Boxplot zeichnen. Das Kind setzt fünf Striche an eine Skala (Format „boxplot“), die Box zeichnet das Programm mit.
//     F bekommt die fünf Kenngrößen, G bestimmt sie aus 7 oder 11 Werten, M und E aus geraden Anzahlen und aus der Häufigkeitstabelle.
//     Im Heft (M und E) wird ganz gezeichnet; eingetippt wird eine Kenngröße zur Kontrolle.

import { zz, wahl, mische, Z, opt, auswahl, kind, sechs, H, FREI, zahl, luecken, datensatz, daten, KENN, URTEIL, summe, sortiert, zentral, wt, tab, ME, reihum,
  unteresQuartil, oberesQuartil, fuenfWerte, messung8, namen8, werte8, TW, LW, rang, box, skalaFuer, boxplotAufgabe, FUENF, BOX, GANZ8 } from './8-7-daten.mjs';
import { zaehlwert, haeufigkeiten, liste } from './8-7-1-erfassen.mjs';
import { zuordnen } from '../werkzeug.mjs';

const B1 = '8.7.4-B1', B2 = '8.7.4-B2';
// Messungen, deren Werte auf eine Skala mit höchstens 60 Teilstrichen passen.
const BOXM = ['bogen', 'lanze', 'temperatur', 'taschengeld', 'groesse'], ZEHNTEL = ['weitsprung', 'lauf'];
const TEILE = ['Minimum', 'unteres Quartil', 'Zentralwert', 'oberes Quartil', 'Maximum'], KEY = ['minimum', 'unteresQuartil', 'zentralwert', 'oberesQuartil', 'maximum'];
const kt = (x) => String(x).replace('.', ',');
const gruppen = (m) => (m.wer === 'Knappen' || m.wer === 'Ritter' ? ['Rot', 'Blau'] : m.name === 'temperatur' ? ['Burgstadt', 'Seedorf'] : ['8a', '8b']);
// Fünf Kenngrößen direkt (in der Einheit der Werte, Zehntel als ganze Zahlen): aufsteigend mit Abstand, höchstens `spann` auseinander.
function fuenfDirekt(m, { spann = 99, passt = null } = {}) {
  for (let i = 0; i < 20000; i++) {
    const f = sortiert(Array.from({ length: 5 }, () => zz(m.von, m.bis)));
    if (f.some((y, k) => k && y - f[k - 1] < 2) || f[4] - f[0] > spann) continue;
    if (passt && !passt(f)) continue;
    return f;
  }
  throw new Error(`Keine fünf Kenngrößen für ${m.name}`);
}
// n Werte, deren fünf Kenngrößen auf Teilstrichen liegen und klar auseinander.
function reihe(m, n, { spann = 99, verschieden = true, passt = null } = {}) {
  for (let i = 0; i < 60; i++) {
    try { const l = werte8(m, n, { verschieden, passt: (x) => { const f = fuenfWerte(x); return f.every(Number.isInteger) && f.every((y, k) => !k || y - f[k - 1] >= 2) && f[4] - f[0] <= spann && (!passt || passt(x, f)); } }); return { l, f: fuenfWerte(l) }; } catch { /* neu ziehen */ }
  }
  throw new Error(`Keine Reihe für ${m.name} (${n})`);
}
const SPANN = { F: 12, G: 24, M: 99, E: 99 };
const anz = (m, f) => f.map((v) => LW(m, v));
const skala = (m, ...fs) => skalaFuer(LW(m, Math.min(...fs.map((f) => f[0]))), LW(m, Math.max(...fs.map((f) => f[4]))), m.stellen ? 0.1 : 1);
const bx = (m, f, ...mehr) => (mehr.length ? box(m.einheit, skala(m, f, mehr[0][1]), [[mehr[0][0], anz(m, f)], [mehr[1], anz(m, mehr[0][1])]]) : box(m.einheit, skala(m, f), [[null, anz(m, f)]]));
// Quartile mit dem Zentralwert in beiden Hälften (typischer Fehler bei ungerader Anzahl).
const mitgezaehlt = (l) => { const s = sortiert(l), k = Math.ceil(s.length / 2); return [s[0], zentral(s.slice(0, k)), zentral(s), zentral(s.slice(s.length - k)), s.at(-1)]; };

export function boxplots8() {
  // ================= B1: Boxplot lesen =================
  const lies = (n, namen, i) => () => { const m = messung8(...namen), f = fuenfDirekt(m, { spann: SPANN[n] });
    return zahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', `Lies ab: ${TEILE[i]}.`), LW(m, f[i]), m.einheit, [[LW(m, f[i === 2 ? 1 : 2]), 'quartile-vertauscht'], [LW(m, f[4 - i]), i === 2 ? 'extrem-verwechselt' : i % 4 ? 'quartile-vertauscht' : 'extrem-verwechselt'], [LW(m, f[i] + 1), 'skala-zwischenwert'], [LW(m, f[i] - 1), 'skala-zwischenwert']],
      H(n, 'Von links nach rechts: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum.', 'Die Box beginnt beim unteren Quartil. Der Strich in der Box ist der Zentralwert.', ['Das Minimum ist das linke Ende der Antenne.', 'Das untere Quartil ist der linke Rand der Box.', 'Der Zentralwert ist der Strich in der Box.', 'Das obere Quartil ist der rechte Rand der Box.', 'Das Maximum ist das rechte Ende der Antenne.'][i]), { bild: bx(m, f), nachweis: [BOX(KEY[i], kt(LW(m, f[i])))] }, 2); };
  const minMax = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { spann: SPANN[n] });
    return luecken(Z(m.satz, 'Der Boxplot zeigt die Werte.', 'Lies Minimum und Maximum ab.', `Minimum: {{a}} ${m.einheit}`, `Maximum: {{b}} ${m.einheit}`), { a: [f[0], [[f[1], 'quartile-vertauscht'], [f[4], 'extrem-verwechselt']]], b: [f[4], [[f[3], 'quartile-vertauscht'], [f[0], 'extrem-verwechselt']]] },
      H(n, 'Das Minimum ist das linke Ende, das Maximum das rechte Ende des Boxplots.', 'Die Antennen reichen bis zum kleinsten und bis zum größten Wert.', 'Schau auf die Enden der beiden Antennen.'), { bild: bx(m, f), nachweis: [BOX('minimum', f[0], { luecke: 'a' }), BOX('maximum', f[4], { luecke: 'b' })] }); };
  const rechne = (n, namen, was) => () => { const m = messung8(...namen), f = fuenfDirekt(m, { spann: SPANN[n] }), [text, a, b, teil, tipp] = { spannweite: ['Bestimme die Spannweite.', 4, 0, 'spannweite', 'Spannweite = Maximum − Minimum.'], box: ['Bestimme die Länge der Box.', 3, 1, 'quartilsabstand', 'Die Box reicht vom unteren Quartil bis zum oberen Quartil.'], rechts: ['Bestimme den Abstand vom Zentralwert zum Maximum.', 4, 2, null, 'Lies Zentralwert und Maximum ab. Ziehe dann ab.'], qa: ['Bestimme den Quartilsabstand.', 3, 1, 'quartilsabstand', 'Quartilsabstand = oberes Quartil − unteres Quartil.'] }[was], d = f[a] - f[b];
    return zahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', text), LW(m, d), m.einheit, [[LW(m, f[a]), 'sach-schritt-vergessen'], [LW(m, was === 'spannweite' ? f[3] - f[1] : f[4] - f[0]), 'quartilsabstand-spannweite'], [LW(m, f[a] + f[b]), 'unterschied-addiert']],
      H(n, tipp, 'Von 4 bis 9 sind es 9 − 4 = 5.', `Lies zuerst ab: ${TEILE[a]} und ${TEILE[b]}.`), { bild: bx(m, f), nachweis: [BOX(KEY[a], kt(LW(m, f[a])), { zwischen: true }), BOX(KEY[b], kt(LW(m, f[b])), { zwischen: true }), ...(teil ? [BOX(teil, kt(LW(m, d)))] : [`${kt(LW(m, f[a]))} − ${kt(LW(m, f[b]))} = ${kt(LW(m, d))}`])] }, 2); };
  const fuenfLuecken = (n, namen) => () => { const m = messung8(...namen), f = fuenfDirekt(m, { spann: SPANN[n] });
    return luecken(Z(m.satz, 'Der Boxplot zeigt die Werte.', `Lies die fünf Kenngrößen ab (in ${m.einheit}).`, ...TEILE.map((t, i) => `${t}: {{${'abcde'[i]}}}`)), Object.fromEntries(f.map((v, i) => ['abcde'[i], [LW(m, v), [[LW(m, f[4 - i]), i === 2 ? null : i % 4 ? 'quartile-vertauscht' : 'extrem-verwechselt']], 2]])),
      H(n, 'Von links nach rechts: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum.', 'Die Box beginnt beim unteren Quartil und endet beim oberen Quartil.', 'Beginne ganz links mit dem Minimum.'), { bild: bx(m, f), nachweis: f.map((v, i) => BOX(KEY[i], kt(LW(m, v)), { luecke: 'abcde'[i] })) }); };
  sechs(B1, 'F', [lies('F', BOXM, 2), minMax('F'), lies('F', BOXM, 1), lies('F', BOXM, 3), rechne('F', BOXM, 'spannweite'), fuenfLuecken('F', BOXM)]);

  // G: rechnen, Viertel.
  const inDerBox = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { spann: SPANN[n] }), [frage, richtig, f1, f2] = reihum([['in der Box', 'etwa die Hälfte der Werte', 'etwa ein Viertel der Werte', 'alle Werte'], ['an der linken Antenne', 'etwa ein Viertel der Werte', 'etwa die Hälfte der Werte', 'nur ein einziger Wert'], ['rechts vom Zentralwert', 'etwa die Hälfte der Werte', 'etwa ein Viertel der Werte', 'etwa drei Viertel der Werte']]);
    return auswahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', `Kreuze an, wie viele Werte ${frage} liegen.`), [opt(richtig, true), opt(f1, false, 'boxplot-laenge-anzahl'), opt(f2)],
      H(n, 'Die fünf Striche teilen die Werte in vier Teile. In jedem Teil liegt etwa ein Viertel der Werte.', 'Die Box hat zwei Teile: Das sind zwei Viertel, also die Hälfte.', 'Zähle die Teile, nach denen gefragt ist.'), { bild: bx(m, f), nachweis: [FREI('In jedem Abschnitt des Boxplots liegt etwa ein Viertel der Werte')] }); };
  const laengeUrteil = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { spann: SPANN[n], passt: (x) => Math.abs((x[3] - x[2]) - (x[2] - x[1])) >= 3 }), rechts = f[3] - f[2] > f[2] - f[1], kn = kind();
    return auswahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', `${kn} sagt: „Im längeren Teil der Box liegen mehr Werte.“`, 'Beurteile die Aussage.'), [opt('Falsch. In jedem Teil der Box liegt etwa ein Viertel der Werte.', true), opt(`Stimmt. Der ${rechts ? 'rechte' : 'linke'} Teil der Box ist länger und hat deshalb mehr Platz für Werte.`, false, 'boxplot-laenge-anzahl'), opt('Stimmt. Der Strich in der Box steht nicht in der Mitte.', false, 'boxplot-laenge-anzahl')],
      H(n, 'Die Länge eines Teils zeigt, wie weit die Werte auseinanderliegen. Sie zeigt nicht ihre Anzahl.', 'Ein langer Teil heißt: Die Werte liegen dort weit auseinander.', 'Überlege, wie viele Werte links und rechts vom Zentralwert liegen.'), { bild: bx(m, f), nachweis: [URTEIL(false), FREI('Länge eines Abschnitts ist nicht die Anzahl der Werte')] }); };
  sechs(B1, 'G', [fuenfLuecken('G', BOXM), lies('G', BOXM, 3), rechne('G', BOXM, 'box'), inDerBox('G'), rechne('G', BOXM, 'rechts'), laengeUrteil('G')]);

  // M: zwei Boxplots vergleichen.
  const zweiBox = (namen, passt) => { const m = messung8(...namen), g = gruppen(m);
    for (let i = 0; i < 4000; i++) { const a = fuenfDirekt(m), b = fuenfDirekt(m); if (a.every((x, k) => x !== b[k]) && (!passt || passt(a, b))) return { m, g, a, b, bild: bx(m, a, [g[0], b], g[1]) }; }
    throw new Error('Keine zwei Boxplots'); };
  const zeigen = (m, g) => `Die Boxplots zeigen zwei Gruppen: ${g[0]} und ${g[1]}.`;
  const liesZwei = (n, namen, i) => () => { const { m, g, a, b, bild } = zweiBox(namen), r = zz(0, 1), f = r ? b : a;
    return zahl(Z(m.satz, zeigen(m, g), `Lies für die Gruppe ${g[r]} ab: ${TEILE[i]}.`), LW(m, f[i]), m.einheit, [[LW(m, (r ? a : b)[i]), 'diagramm-vertauscht'], [LW(m, f[4 - i]), 'quartile-vertauscht'], [LW(m, f[2]), 'quartile-vertauscht']],
      H(n, 'Suche zuerst den richtigen Boxplot. Lies dann von links nach rechts: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum.', `Der Name der Gruppe steht links neben dem Boxplot.`), { bild, nachweis: [BOX(KEY[i], kt(LW(m, f[i])), { plot: g[r] })] }, 2); };
  const qaZwei = (n, namen) => () => { const { m, g, a, b, bild } = zweiBox(namen), r = zz(0, 1), f = r ? b : a, qa = f[3] - f[1];
    return zahl(Z(m.satz, zeigen(m, g), `Bestimme den Quartilsabstand der Gruppe ${g[r]}.`), LW(m, qa), m.einheit, [[LW(m, f[4] - f[0]), 'quartilsabstand-spannweite'], [LW(m, (r ? a : b)[3] - (r ? a : b)[1]), 'diagramm-vertauscht'], [LW(m, f[3]), 'sach-schritt-vergessen']],
      H(n, 'Quartilsabstand = oberes Quartil − unteres Quartil. Das ist die Länge der Box.', `Lies die beiden Ränder der Box von ${g[r]} ab.`), { bild, nachweis: [BOX('quartilsabstand', kt(LW(m, qa)), { plot: g[r] })] }, 2); };
  const zentralUnterschied = (n) => () => { const { m, g, a, b, bild } = zweiBox(BOXM), d = Math.abs(a[2] - b[2]);
    return zahl(Z(m.satz, zeigen(m, g), 'Bestimme, um wie viel sich die Zentralwerte der beiden Gruppen unterscheiden.'), d, m.einheit, [[Math.abs(a[4] - b[4]), 'extrem-verwechselt'], [a[2] + b[2], 'unterschied-addiert'], [Math.max(a[2], b[2]), 'sach-schritt-vergessen']],
      H(n, 'Der Zentralwert ist der Strich in der Box. Lies ihn bei beiden Boxplots ab.', 'Ziehe den kleineren Zentralwert vom größeren ab.'), { bild, nachweis: [BOX('zentralwert', a[2], { plot: g[0], zwischen: true }), BOX('zentralwert', b[2], { plot: g[1], zwischen: true }), `${Math.max(a[2], b[2])} − ${Math.min(a[2], b[2])} = ${d}`] }); };
  const groessereSpannweite = (n) => () => { const { m, g, a, b, bild } = zweiBox(BOXM, (x, y) => x[4] - x[0] !== y[4] - y[0] && (x[3] - x[1] > y[3] - y[1]) !== (x[4] - x[0] > y[4] - y[0])), r = a[4] - a[0] > b[4] - b[0] ? 0 : 1;
    return auswahl(Z(m.satz, zeigen(m, g), 'Kreuze die Gruppe mit der größeren Spannweite an.'), [opt(g[r], true), opt(g[1 - r], false, 'quartilsabstand-spannweite'), opt('Beide Spannweiten sind gleich groß.'), opt('Das kann man an Boxplots nicht ablesen.')],
      H(n, 'Die Spannweite reicht vom Ende der linken Antenne bis zum Ende der rechten Antenne.', 'Die Länge der Box ist der Quartilsabstand, nicht die Spannweite.'), { bild, nachweis: [BOX('spannweite', a[4] - a[0], { plot: g[0], zwischen: true }), BOX('spannweite', b[4] - b[0], { plot: g[1], zwischen: true }), FREI('Vergleich der Spannweiten')] }); };
  const zweiLuecken = (n) => () => { const { m, g, a, b, bild } = zweiBox(BOXM), r = zz(0, 1), f = r ? b : a;
    return luecken(Z(m.satz, zeigen(m, g), `Bestimme für die Gruppe ${g[r]} Spannweite und Quartilsabstand.`, `Spannweite: {{a}} ${m.einheit}`, `Quartilsabstand: {{b}} ${m.einheit}`), { a: [f[4] - f[0], [[f[3] - f[1], 'quartilsabstand-spannweite'], [f[4], 'spannweite-groesster-wert']]], b: [f[3] - f[1], [[f[4] - f[0], 'quartilsabstand-spannweite']]] },
      H(n, 'Spannweite: von Antenne zu Antenne. Quartilsabstand: Länge der Box.', `Lies die fünf Kenngrößen von ${g[r]} ab.`), { bild, nachweis: [BOX('spannweite', f[4] - f[0], { plot: g[r], luecke: 'a' }), BOX('quartilsabstand', f[3] - f[1], { plot: g[r], luecke: 'b' })] }); };
  const besserUrteil = (n) => () => { const { m, g, a, b, bild } = zweiBox(['bogen', 'lanze', 'taschengeld', 'groesse'], (x, y) => x[4] > y[4] + 1 && y[1] > x[1] + 1 && y[2] > x[2] + 1 && y[3] > x[3]), kn = kind();
    return auswahl(Z(m.satz, zeigen(m, g), `${kn} sagt: „Die Gruppe ${g[0]} hat insgesamt die größeren Werte, denn ihr Maximum ist größer.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Das Maximum ist nur ein einzelner Wert. Zentralwert und Box liegen bei ${g[1]} weiter rechts.`, true), opt(`Stimmt. Das Maximum von ${g[0]} ist ${a[4]}, das von ${g[1]} nur ${b[4]}. Das größte Maximum entscheidet über die ganze Gruppe.`, false, 'extrem-verwechselt'), opt(`Stimmt. Die rechte Antenne von ${g[0]} ist länger, dort liegen also besonders viele große Werte.`, false, 'boxplot-laenge-anzahl'), opt('Das kann man nicht sagen. Zwei Boxplots darf man nur vergleichen, wenn beide Gruppen gleich viele Werte haben.', false)],
      H(n, 'Vergleiche nicht nur einen Strich. Schau, wo die Box liegt: Dort ist die mittlere Hälfte der Werte.', `Vergleiche die Zentralwerte: ${a[2]} und ${b[2]}.`), { bild, nachweis: [BOX('zentralwert', a[2], { plot: g[0], zwischen: true }), BOX('zentralwert', b[2], { plot: g[1], zwischen: true }), URTEIL(false)] }); };
  sechs(B1, 'M', [liesZwei('M', BOXM, 1), qaZwei('M', BOXM), zentralUnterschied('M'), groessereSpannweite('M'), zweiLuecken('M'), besserUrteil('M')]);

  // E: Aussagen prüfen, Boxplot und Daten zusammenbringen.
  const wahreAussage = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { passt: (x) => x[4] - x[3] >= x[1] - x[0] + 3 }), mw = f[2] + 1;
    return auswahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', 'Kreuze die Aussage an, die sicher stimmt.'), [opt(`Etwa die Hälfte der Werte liegt zwischen ${f[1]} und ${f[3]} ${m.einheit}.`, true), opt(`Der Mittelwert aller Werte ist genau ${f[2]} ${m.einheit}, das zeigt der Strich in der Box.`, false, 'boxplot-strich-mittelwert'), opt(`Zwischen ${f[3]} und ${f[4]} ${m.einheit} liegen mehr Werte als zwischen ${f[0]} und ${f[1]} ${m.einheit}, denn die Antenne ist länger.`, false, 'boxplot-laenge-anzahl'), opt(`Genau ein Wert ist kleiner als ${f[1]} ${m.einheit}, denn links von der Box ist nur eine Linie.`, false), opt(`Kein Wert ist größer als ${mw} ${m.einheit}, denn dort endet die Mitte der Box.`, false)],
      H(n, 'Ein Boxplot zeigt nur fünf Kenngrößen. Zwischen zwei Strichen liegt jeweils etwa ein Viertel der Werte.'), { bild: bx(m, f), nachweis: [BOX('unteresQuartil', f[1], { zwischen: true }), BOX('oberesQuartil', f[3], { zwischen: true }), FREI('Zwischen den Quartilen liegt etwa die Hälfte der Werte')] }); };
  const dreiViertel = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m), g = wahl([16, 20, 24, 28]), [frage, teile] = wahl([['mindestens so groß wie das untere Quartil', 3], ['höchstens so groß wie das obere Quartil', 3], ['größer als der Zentralwert', 2]]), a = (g / 4) * teile;
    return zahl(Z(m.satz, `Der Boxplot gehört zu ${g} verschiedenen Werten.`, `Bestimme, wie viele Werte etwa ${frage} sind.`), a, null, [[g / 4, 'sach-frage-verfehlt'], [teile === 3 ? g / 2 : (g / 4) * 3, 'sach-frage-verfehlt'], [g, 'sach-schritt-vergessen']],
      H(n, 'Die fünf Striche teilen die Werte in vier etwa gleich große Teile. Zähle, wie viele Teile gemeint sind.'), { bild: bx(m, f), nachweis: [`${g} : 4 = ${g / 4}`, `${g / 4} · ${teile} = ${a}`] }); };
  const ABLESBAR = [
    ['den Mittelwert', false, 'Der Strich in der Box ist der Zentralwert. Den Mittelwert zeigt ein Boxplot nicht.', 'Der Strich in der Box zeigt die Mitte aller Werte, und das ist der Mittelwert.', 'boxplot-strich-mittelwert'],
    ['die Anzahl der Werte', false, 'Ein Boxplot zeigt nur fünf Kenngrößen. Zu 10 und zu 1000 Werten kann derselbe Boxplot gehören.', 'Man zählt die fünf Striche und nimmt sie mal vier, weil es vier Teile gibt.', 'boxplot-laenge-anzahl'],
    ['die Spannweite', true, 'Sie ist der Abstand vom Minimum zum Maximum, also von Antenne zu Antenne.', 'Die Spannweite braucht alle Werte, ein Boxplot zeigt aber nur die Box.', 'quartilsabstand-spannweite'],
  ];
  const ablesbar = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m), [was, stimmt, grund, falschGrund, fv] = reihum(ABLESBAR), kn = kind();
    return auswahl(Z(m.satz, `${kn} sagt: „An diesem Boxplot kann man ${was} ablesen.“`, 'Beurteile die Aussage.'), [opt(`${stimmt ? 'Stimmt' : 'Falsch'}. ${grund}`, true), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. ${falschGrund}`, false, fv), opt('Das hängt von der Skala ab: Bei einer feinen Skala geht es, bei einer groben nicht.', false)],
      H(n, 'Überlege, welche fünf Kenngrößen ein Boxplot zeigt und was sich daraus berechnen lässt.'), { bild: bx(m, f), nachweis: [URTEIL(stimmt), FREI('Was ein Boxplot zeigt und was nicht')] }); };
  const passenderBoxplot = (n) => () => { const m = messung8(...BOXM), { l, f } = reihe(m, 9, { passt: (x) => { const y = mitgezaehlt(x); return y.every(Number.isInteger) && y[1] !== fuenfWerte(x)[1] && y[3] !== fuenfWerte(x)[3]; } }), falsch = mitgezaehlt(l), r = zz(0, 1), namen = ['A', 'B'];
    return auswahl(Z(m.satz, `Die Kärtchen zeigen die 9 Werte in ${m.einheit}.`, 'Kreuze den Boxplot an, der zu den Werten passt.'), [opt(`Boxplot ${namen[r]}`, true), opt(`Boxplot ${namen[1 - r]}`, false, 'quartil-zentralwert-mitgezaehlt'), opt('beide Boxplots'), opt('keiner der beiden Boxplots')],
      H(n, 'Bestimme die Quartile selbst. Bei 9 Werten gehört der Zentralwert zu keiner Hälfte, jede Hälfte hat 4 Werte.'), { urliste: TW(m, l), bild: box(m.einheit, skala(m, f), r ? [['A', falsch], ['B', f]] : [['A', f], ['B', falsch]]), nachweis: [FUENF(TW(m, l), { plot: namen[r] }), FUENF(TW(m, l), { plot: namen[1 - r], falsch: true }), FREI('Nur ein Boxplot hat die richtigen Quartile')] }); };
  const alleGroesser = (n) => () => { const { m, g, a, b, bild } = zweiBox(BOXM, (x, y) => y[1] > x[3] + 1 && y[0] < x[4] - 1), kn = kind();
    return auswahl(Z(m.satz, zeigen(m, g), `${kn} sagt: „Die Box von ${g[1]} liegt ganz rechts von der Box von ${g[0]}. Also ist jeder Wert von ${g[1]} größer als jeder Wert von ${g[0]}.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Das Maximum von ${g[0]} ist ${a[4]}, das Minimum von ${g[1]} nur ${b[0]} ${m.einheit}.`, true), opt(`Stimmt. Das untere Quartil von ${g[1]} ist mit ${b[1]} größer als das obere Quartil von ${g[0]} mit ${a[3]} ${m.einheit}, damit ist alles entschieden.`, false, 'boxplot-laenge-anzahl'), opt(`Stimmt. Der Zentralwert von ${g[1]} ist größer, und der Zentralwert steht für alle Werte seiner Gruppe.`, false, 'boxplot-strich-mittelwert'), opt(`Falsch. Die beiden Boxen überschneiden sich zwischen ${a[3]} und ${b[1]} ${m.einheit}.`, false)],
      H(n, 'Die Box zeigt nur die mittlere Hälfte der Werte. Schau auch auf die Antennen.'), { bild, nachweis: [BOX('maximum', a[4], { plot: g[0], zwischen: true }), BOX('minimum', b[0], { plot: g[1], zwischen: true }), URTEIL(false)] }); };
  sechs(B1, 'E', [liesZwei('E', ZEHNTEL, 3), wahreAussage('E'), dreiViertel('E'), ablesbar('E'), passenderBoxplot('E'), alleGroesser('E')]);

  // ================= B2: Boxplot zeichnen =================
  const AUFTRAG = 'Zeichne den Boxplot: Setze die fünf Striche an die Skala.';
  const fehlerB = (m, l, f) => { const g = l && l.length % 2 ? mitgezaehlt(l) : null, n = l?.length, q = l ? Math.floor(n / 4) : 0, mw = l ? Math.round(summe(l) / n) : null;
    return [...(g ? [[anz(m, g), 'quartil-zentralwert-mitgezaehlt']] : []), [anz(m, [f[0], f[3], f[2], f[1], f[4]]), 'quartile-vertauscht'], ...(l ? [[anz(m, [f[0], l[q], l[Math.floor(n / 2)], l[n - 1 - q], f[4]]), 'quartil-unsortiert']] : [[anz(m, [f[4], f[3], f[2], f[1], f[0]]), 'extrem-verwechselt']]), ...(mw != null && mw !== f[2] ? [[anz(m, [f[0], f[1], mw, f[3], f[4]]), 'boxplot-strich-mittelwert']] : [])]; };
  const gegeben = (n, namen) => () => { const m = messung8(...namen), f = fuenfDirekt(m, { spann: SPANN[n] });
    return boxplotAufgabe(Z(m.satz, 'Die Tabelle zeigt die fünf Kenngrößen.', AUFTRAG), m.einheit, skala(m, f), anz(m, f), fehlerB(m, null, f),
      H(n, 'Wähle eine Kenngröße und tippe dann auf die passende Stelle der Skala.', 'Das Minimum 4 gehört an den Strich bei 4.', 'Beginne mit dem Minimum ganz links.'), { daten: daten(['Kenngröße', `Wert in ${m.einheit}`], TEILE.map((t, i) => [t, wt(m, f[i])])), nachweis: [FUENF(TW(m, f), { gegeben: true })] }); };
  const teileZuordnen = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { spann: SPANN[n] });
    return zuordnen(Z(m.satz, 'Der Boxplot zeigt die Werte.', 'Ordne jedem Teil des Boxplots die passende Kenngröße zu.'), [['linker Rand der Box', 'unteres Quartil'], ['Strich in der Box', 'Zentralwert'], ['rechter Rand der Box', 'oberes Quartil'], ['Ende der rechten Antenne', 'Maximum']],
      H(n, 'Von links nach rechts: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum.', 'Die linke Antenne beginnt beim Minimum.', 'Beginne mit dem Strich in der Box.'), { bild: bx(m, f), nachweis: [FREI('Teile eines Boxplots und ihre Kenngrößen')] }); };
  const ausDaten = (n, namen, anzahl, wie) => () => { const m = messung8(...namen), nm = namen8(m, Math.min(anzahl, 12)), { l: roh, f } = reihe(m, anzahl, { spann: SPANN[n], passt: wie === 'rang' ? null : (x) => x[Math.floor(anzahl / 2)] !== zentral(x) }), l = wie === 'rang' ? sortiert(roh) : roh;
    return boxplotAufgabe(Z(m.satz, wie === 'rang' ? `Die Rangliste zeigt die ${anzahl} Werte in ${m.einheit}.` : wie === 'liste' ? `Die Kärtchen zeigen die ${anzahl} Werte in ${m.einheit}.` : `Die Tabelle zeigt die ${anzahl} Werte.`, AUFTRAG), m.einheit, skala(m, f), anz(m, f), fehlerB(m, l, f),
      H(n, wie === 'rang' ? 'Bestimme zuerst Zentralwert und Quartile. Der Zentralwert gehört zu keiner Hälfte.' : 'Ordne die Werte zuerst. Bestimme dann Minimum, Quartile, Zentralwert und Maximum.', 'Rangliste 1, 3, 4, 6, 7, 8, 9: Striche bei 1, 3, 6, 8 und 9.', `Jede Hälfte der Rangliste hat ${Math.floor(anzahl / 2)} Werte.`),
      { ...(wie === 'rang' ? { bild: rang(TW(m, l), { einheit: m.einheit, ...(anzahl % 2 ? { mitte: true } : {}), haelften: true }) } : wie === 'liste' ? { urliste: TW(m, l) } : { daten: tab(m, nm, l) }), nachweis: [FUENF(TW(m, l))] }); };
  sechs(B2, 'F', [gegeben('F', ['taschengeld', 'temperatur', 'groesse']), gegeben('F', ['bogen', 'lanze']), teileZuordnen('F'), gegeben('F', BOXM), ausDaten('F', BOXM, 7, 'rang'), gegeben('F', BOXM)]);

  // G: Kenngrößen selbst bestimmen.
  const antennen = (n) => () => { const m = messung8(...BOXM), { l: roh, f } = reihe(m, 7, { spann: SPANN[n] }), l = sortiert(roh);
    return luecken(Z(m.satz, `Die Rangliste zeigt die 7 Werte in ${m.einheit}.`, 'Zu den Werten gehört ein Boxplot.', 'Ergänze die Sätze.', 'Die linke Antenne beginnt bei {{a}}.', 'Die Box beginnt bei {{b}}.', 'Die Box endet bei {{c}}.', 'Die rechte Antenne endet bei {{d}}.'), { a: [f[0], [[f[1], 'quartile-vertauscht']]], b: [f[1], [[f[0], 'extrem-verwechselt'], [mitgezaehlt(l)[1], 'quartil-zentralwert-mitgezaehlt']]], c: [f[3], [[f[4], 'extrem-verwechselt'], [mitgezaehlt(l)[3], 'quartil-zentralwert-mitgezaehlt']]], d: [f[4], [[f[3], 'quartile-vertauscht']]] },
      H(n, 'Die Antennen reichen bis zum Minimum und bis zum Maximum. Die Box reicht vom unteren Quartil bis zum oberen Quartil.', 'Rangliste 1, 3, 4, 6, 7, 8, 9: Antennen bis 1 und 9, Box von 3 bis 8.', 'Bestimme zuerst die beiden Quartile.'), { bild: rang(TW(m, l), { einheit: m.einheit, mitte: true, haelften: true }), nachweis: [KENN('minimum', TW(m, l), f[0], { luecke: 'a' }), KENN('unteresQuartil', TW(m, l), f[1], { luecke: 'b' }), KENN('oberesQuartil', TW(m, l), f[3], { luecke: 'c' }), KENN('maximum', TW(m, l), f[4], { luecke: 'd' })] }); };
  const fehlerFinden = (n) => () => { const m = messung8(...BOXM), { l, f } = reihe(m, 7, { spann: SPANN[n] }), i = wahl([1, 2, 3]), falsch = [...f]; falsch[i] += i === 3 ? -1 : 1;
    return auswahl(Z(m.satz, `Die Kärtchen zeigen die 7 Werte in ${m.einheit}.`, 'Im Boxplot zu den Werten steckt ein Fehler.', 'Kreuze den Fehler an.'), [opt(`${TEILE[i]} ist falsch.`.replace(/^[a-z]/, (c) => c.toUpperCase()).replace(/^(Unteres|Oberes) Quartil/, (x) => `Das ${x.toLowerCase()}`).replace(/^Zentralwert/, 'Der Zentralwert'), true), ...[1, 2, 3].filter((k) => k !== i).map((k) => opt(['', 'Das untere Quartil ist falsch.', 'Der Zentralwert ist falsch.', 'Das obere Quartil ist falsch.'][k]))],
      H(n, 'Bestimme die fünf Kenngrößen selbst. Vergleiche sie dann mit den Strichen im Boxplot.', 'Rangliste 1, 3, 4, 6, 7, 8, 9: Striche bei 1, 3, 6, 8 und 9.', 'Schreibe zuerst die Rangliste auf.'), { urliste: TW(m, l), bild: box(m.einheit, skala(m, f), [[null, falsch]]), nachweis: [FUENF(TW(m, l), { plot: 0, falsch: true }), KENN(KEY[i], TW(m, l), f[i], { zwischen: true }), FREI('Eine Kenngröße im Boxplot stimmt nicht')] }); };
  sechs(B2, 'G', [gegeben('G', BOXM), ausDaten('G', BOXM, 7, 'rang'), ausDaten('G', BOXM, 7, 'tabelle'), antennen('G'), ausDaten('G', BOXM, 11, 'liste'), fehlerFinden('G')]);

  // M: gerade Anzahl, im Heft zeichnen.
  const heftQA = (n, namen, anzahl) => () => { const m = messung8(...namen), { l, f } = reihe(m, anzahl), qa = f[3] - f[1];
    return zahl(Z(m.satz, `Die Kärtchen zeigen die ${anzahl} Werte in ${m.einheit}.`, 'Im Heft: Zeichne den Boxplot zu den Werten. Zeichne zuerst eine passende Skala.', 'Gib den Quartilsabstand an.'), LW(m, qa), m.einheit, [[LW(m, f[4] - f[0]), 'quartilsabstand-spannweite'], [LW(m, f[3]), 'sach-schritt-vergessen'], [LW(m, f[2] - f[1]), 'quartile-vertauscht']],
      H(n, 'Schreibe zuerst die Rangliste auf. Bestimme dann die fünf Kenngrößen.', `Jede Hälfte der Rangliste hat ${anzahl / 2} Werte.`), { urliste: TW(m, l), nachweis: [KENN('quartilsabstand', TW(m, l), kt(LW(m, qa)))] }, 2); };
  const heftZwei = (n, was) => () => { const m = messung8('bogen', 'taschengeld', 'groesse'), g = gruppen(m), A = reihe(m, 8), B = reihe(m, 8, { passt: (x, f) => f[2] !== A.f[2] && f[3] - f[1] !== A.f[3] - A.f[1] }), wa = was === 'zentral' ? A.f[2] : A.f[3] - A.f[1], wb = was === 'zentral' ? B.f[2] : B.f[3] - B.f[1], d = Math.abs(wa - wb), key = was === 'zentral' ? 'zentralwert' : 'quartilsabstand';
    return zahl(Z(m.satz, `Die Tabelle zeigt je acht Werte von zwei Gruppen: ${g[0]} und ${g[1]}.`, 'Im Heft: Zeichne zu beiden Gruppen je einen Boxplot über dieselbe Skala. Vergleiche die Gruppen in zwei Sätzen.', was === 'zentral' ? 'Gib an, um wie viel sich die Zentralwerte unterscheiden.' : 'Gib an, um wie viel sich die Quartilsabstände unterscheiden.'), d, m.einheit, [[Math.abs(A.f[4] - B.f[4]), 'extrem-verwechselt'], [Math.max(wa, wb), 'sach-schritt-vergessen'], [Math.abs((A.f[4] - A.f[0]) - (B.f[4] - B.f[0])), 'quartilsabstand-spannweite']],
      H(n, 'Schreibe für jede Gruppe eine eigene Rangliste und bestimme ihre fünf Kenngrößen.', 'Bei acht Werten hat jede Hälfte vier Werte.'), { daten: { kopf: ['', g[0], g[1]], zeilen: A.l.map((v, i) => [`${i + 1}. Wert`, wt(m, v), wt(m, B.l[i])]) }, nachweis: [KENN(key, TW(m, A.l), wa, { zwischen: true }), KENN(key, TW(m, B.l), wb, { zwischen: true }), `${Math.max(wa, wb)} − ${Math.min(wa, wb)} = ${d}`] }); };
  const boxUrteil = (n) => () => { const m = messung8(...BOXM), { l, f } = reihe(m, 9, { passt: (x) => { const y = mitgezaehlt(x); return y.every(Number.isInteger) && y[1] !== fuenfWerte(x)[1] && y[3] !== fuenfWerte(x)[3]; } }), falsch = mitgezaehlt(l), kn = kind();
    return auswahl(Z(m.satz, `Die Kärtchen zeigen die 9 Werte in ${m.einheit}.`, `${kn} zeichnet dazu diesen Boxplot und sagt: „Mein Boxplot passt zu den Werten.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Der Zentralwert gehört zu keiner Hälfte. Die Quartile sind ${f[1]} und ${f[3]}.`, true), opt(`Stimmt. Minimum, Zentralwert und Maximum sind richtig eingetragen, also stimmt der ganze Boxplot.`, false, 'quartil-zentralwert-mitgezaehlt'), opt(`Falsch. Der Strich in der Box muss beim Mittelwert der neun Werte stehen, nicht bei ${f[2]}.`, false, 'boxplot-strich-mittelwert'), opt(`Stimmt. Die Box beginnt bei ${falsch[1]} und endet bei ${falsch[3]}, das sind die Mitten der beiden Hälften mit je fünf Werten.`, false, 'quartil-zentralwert-mitgezaehlt')],
      H(n, 'Bestimme die Quartile selbst. Bei 9 Werten hat jede Hälfte 4 Werte.', 'Vergleiche deine Quartile mit den Rändern der Box.'), { urliste: TW(m, l), bild: box(m.einheit, skala(m, f), [[null, falsch]]), nachweis: [FUENF(TW(m, l), { plot: 0, falsch: true }), KENN('unteresQuartil', TW(m, l), f[1], { zwischen: true }), KENN('oberesQuartil', TW(m, l), f[3], { zwischen: true }), URTEIL(false)] }); };
  const gegebenZehntel = (n) => () => { const m = messung8(...ZEHNTEL), f = fuenfDirekt(m, { spann: 30 });
    return boxplotAufgabe(Z(m.satz, 'Die Tabelle zeigt die fünf Kenngrößen.', AUFTRAG), m.einheit, skala(m, f), anz(m, f), fehlerB(m, null, f),
      H(n, 'Zwischen zwei kleinen Strichen der Skala liegt ein Zehntel.', 'Wähle eine Kenngröße und tippe dann auf die passende Stelle der Skala.'), { daten: daten(['Kenngröße', `Wert in ${m.einheit}`], TEILE.map((t, i) => [t, wt(m, f[i])])), nachweis: [FUENF(TW(m, f), { gegeben: true })] }); };
  sechs(B2, 'M', [ausDaten('M', BOXM, 8, 'rang'), ausDaten('M', BOXM, 10, 'liste'), heftQA('M', BOXM, 12), gegebenZehntel('M'), heftZwei('M', 'zentral'), boxUrteil('M')]);

  // E: Häufigkeitstabelle, Datensatz zum Boxplot, Ausreißer.
  const ausHaeufigkeit = (n) => () => { const z0 = zaehlwert('tore', 'schuhe'), paare = haeufigkeiten(z0, 6, 15, (p) => { const f = fuenfWerte(liste(p)); return f.every((y, k) => !k || y > f[k - 1]); }), l = liste(paare), f = fuenfWerte(l);
    return boxplotAufgabe(Z(z0.satz, 'Die Häufigkeitstabelle zeigt das Ergebnis.', AUFTRAG), z0.was, [paare[0][0] - 1, paare.at(-1)[0] + 1, 1, 1], f, [[mitgezaehlt(l), 'quartil-zentralwert-mitgezaehlt'], [[f[0], paare[1][0], paare[2][0], paare[4][0], f[4]], 'quartil-unsortiert'], [[f[0], f[3], f[2], f[1], f[4]], 'quartile-vertauscht']],
      H(n, 'Es sind 15 Werte. Der Zentralwert steht auf Platz 8 der Rangliste, jede Hälfte hat 7 Werte.'), { daten: daten(z0.kopf, paare), nachweis: [FUENF(l.map(String))] }); };
  const zumBoxplot = (n) => () => { const m = messung8('lanze', 'temperatur', 'bogen', 'taschengeld'), f = fuenfDirekt(m, { spann: 30 }), b = [f[0], f[1], f[1] + 1, f[2], f[2] + 1, f[3], f[4]];
    return datensatz(Z('Der Boxplot gehört zu sieben natürlichen Zahlen.', 'Finde sieben Zahlen, die zu diesem Boxplot passen, und trage sie ein.'), 7, { minimum: f[0], unteresQuartil: f[1], zentralwert: f[2], oberesQuartil: f[3], maximum: f[4] }, b, H(n, 'Bei sieben Zahlen stehen die fünf Kenngrößen auf den Plätzen 1, 2, 4, 6 und 7 der Rangliste.'),
      { bild: bx(m, f), nachweis: [FREI('Jeder Datensatz mit den fünf Kenngrößen des Boxplots ist richtig'), FUENF(b.map(String), { plot: 0, beispiel: true }), KENN('zentralwert', b.map(String), f[2], { beispiel: true })] }, 0, 200); };
  const ausreisserWirkung = (n) => () => { const m = messung8(...BOXM), f = fuenfDirekt(m, { spann: 26 }), neu = f[4] + zz(5, 9);
    return auswahl(Z(m.satz, 'Der Boxplot zeigt die Werte.', `Das Maximum ${ME(m, f[4])} war falsch notiert. Richtig ist der Ausreißer ${ME(m, neu)}.`, 'Kreuze an, was sich am Boxplot ändert, und begründe.'),
      [opt('Nur die rechte Antenne wird länger. Die Box und der Zentralwert bleiben gleich.', true), opt('Die ganze Box verschiebt sich nach rechts, weil alle fünf Kenngrößen größer werden.', false, 'extrem-verwechselt'), opt('Der Strich in der Box wandert nach rechts, weil der Zentralwert vom größten Wert abhängt.', false, 'boxplot-strich-mittelwert'), opt('Die Box wird breiter, weil der Quartilsabstand so groß ist wie die Spannweite.', false, 'quartilsabstand-spannweite'), opt('Nichts ändert sich, weil ein einzelner Wert in einem Boxplot nie zu sehen ist.', false)],
      H(n, 'Überlege, auf welchem Platz der Rangliste der geänderte Wert steht und welche Kenngrößen von diesem Platz abhängen.'), { bild: bx(m, f), nachweis: [BOX('maximum', f[4], { zwischen: true }), FREI('Ein Ausreißer ändert nur Minimum oder Maximum')] }); };
  sechs(B2, 'E', [ausDaten('E', BOXM, 9, 'liste'), ausHaeufigkeit('E'), heftQA('E', ZEHNTEL, 16), zumBoxplot('E'), heftZwei('E', 'qa'), ausreisserWirkung('E')]);
}
