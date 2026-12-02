// Aufgaben zu 8.7.2 „Diagramme vergleichen und beurteilen“ (Lernziele V1, V2) nach ADR 0077.
// V1: Zwei Diagramme vergleichen und zur Frage das passende Diagramm wählen. F vergleicht bei gleicher Achse, G bei verschiedenen Achsen und
//     liest Kreisdiagramme mit verschiedenen Gesamtzahlen, M ordnet Diagrammarten zu, E vergleicht absolute und relative Häufigkeiten.
// V2: Irreführende Diagramme. F liest den Beginn der Achse und die wahren Werte, G erkennt ungleiche Schritte und wachsende Bildsymbole,
//     M und E rechnen den wahren Unterschied in Prozent und zeichnen im Heft neu.

import { zz, wahl, mische, Z, opt, auswahl, kind, sechs, H, FREI, dz, zahl, daten, kreis, KENN, ANTEIL, ANZAHL, URTEIL, summe, reihum, linie, paar, symbol,
  LINIE, SAEULE, ANSTIEG, ACHSE, TEILUNG, umf8, ACHSEN, achsWerte, sae, MONATE } from './8-7-daten.mjs';
import { zuordnen } from '../werkzeug.mjs';

const V1 = '8.7.2-V1', V2 = '8.7.2-V2';
const AB = ['Diagramm A', 'Diagramm B'];
const gross = (t) => t[0].toUpperCase() + t.slice(1);

export function vergleichen8() {
  // ================= V1: vergleichen und wählen =================
  // Zwei Säulendiagramme zu zwei Gruppen. achsen: eine Achse für beide oder zwei verschiedene.
  const zwei = (k, a1, a2 = a1, passt = null) => { const u = umf8(), namen = mische(u.namen).slice(0, k);
    for (let i = 0; i < 400; i++) { const a = achsWerte(k, ACHSEN[a1]), b = achsWerte(k, ACHSEN[a2], { passt: (l) => l.every((x, j) => x !== a[j]) }); if (!passt || passt(a, b)) return { u, namen, a, b, g: u.gruppen, bild: paar(sae(u, namen, a, ACHSEN[a1]), sae(u, namen, b, ACHSEN[a2]), u.gruppen) }; }
    throw new Error('Kein Diagrammpaar'); };
  const zeigt = (g) => `Die zwei Diagramme zeigen: ${g[0]} und ${g[1]}.`;
  const paarLesen = (n, k, a1, a2 = a1) => () => { const { u, namen, a, b, g, bild } = zwei(k, a1, a2), r = zz(0, 1), i = zz(0, k - 1), w = (r ? b : a)[i], fein = ACHSEN[r ? a2 : a1][2];
    return zahl(Z(u.satz, zeigt(g), `Lies den Wert für „${namen[i]}“ im Diagramm „${g[r]}“ ab.`), w, u.einheit, [[(r ? a : b)[i], 'diagramm-vertauscht'], [w + fein, 'skala-zwischenwert'], [w - fein, 'skala-zwischenwert']],
      H(n, 'Suche zuerst das richtige Diagramm. Gehe dann vom Ende der Säule nach links zur Achse.', 'Endet die Säule auf der Linie bei 20, dann ist der Wert 20.', a1 === a2 ? `Schau nur auf das Diagramm „${g[r]}“.` : 'Die Achsen der zwei Diagramme sind verschieden. Lies die Zahlen an der Achse genau.'), { bild, nachweis: [SAEULE(namen[i], w, { bild: g[r] })] }); };
  const paarMehr = (n) => () => { const { u, namen, a, b, g, bild } = zwei(4, 'zehner'), i = zz(0, 3), r = a[i] > b[i] ? 0 : 1;
    return auswahl(Z(u.satz, zeigt(g), `Kreuze das Diagramm mit dem größeren Wert für „${namen[i]}“ an.`), [opt(g[r], true), opt(g[1 - r], false, 'diagramm-vertauscht'), opt('Beide Werte sind gleich groß.')],
      H(n, 'Lies den Wert in beiden Diagrammen ab. Vergleiche dann die zwei Zahlen.', 'Werte 20 und 30: 30 ist größer.', `Suche in beiden Diagrammen die Säule „${namen[i]}“.`), { bild, nachweis: [SAEULE(namen[i], a[i], { bild: g[0], zwischen: true }), SAEULE(namen[i], b[i], { bild: g[1], zwischen: true }), FREI('Vergleich zweier abgelesener Werte')] }); };
  const paarSumme = (n) => () => { const { u, namen, a, b, g, bild } = zwei(4, 'zehner'), i = zz(0, 3);
    return zahl(Z(u.satz, zeigt(g), `Bestimme den Wert für „${namen[i]}“ aus beiden Diagrammen zusammen.`), a[i] + b[i], u.einheit, [[Math.abs(a[i] - b[i]), 'sach-falsche-rechnung'], [a[i], 'sach-schritt-vergessen'], [b[i], 'sach-schritt-vergessen']],
      H(n, 'Lies den Wert in beiden Diagrammen ab. Addiere die zwei Zahlen.', 'Werte 20 und 30: 20 + 30 = 50.', `Suche in beiden Diagrammen die Säule „${namen[i]}“.`), { bild, nachweis: [SAEULE(namen[i], a[i], { bild: g[0], zwischen: true }), SAEULE(namen[i], b[i], { bild: g[1], zwischen: true }), `${a[i]} + ${b[i]} = ${a[i] + b[i]}`] }); };
  const LI = 'ein Liniendiagramm', KR = 'ein Kreisdiagramm', SA = 'ein Säulendiagramm';
  const LAGEN = [
    { satz: 'Eine Wetterstation misst an fünf Tagen die Temperatur.', frage: 'Kreuze das beste Diagramm für den Verlauf an.', richtig: LI, tab: () => daten(['Tag', 'Temperatur in °C'], ['Mo', 'Di', 'Mi', 'Do', 'Fr'].map((t) => [t, zz(8, 24)])), grund: 'Es zeigt, wie sich ein Wert mit der Zeit ändert.' },
    { satz: 'Jugendliche nennen ihr Lieblingsfach.', frage: 'Kreuze das beste Diagramm für die Anteile am Ganzen an.', richtig: KR, tab: () => { const p = mische([40, 30, 20, 10]); return daten(['Fach', 'Anteil in %'], ['Mathe', 'Sport', 'Kunst', 'Englisch'].map((t, i) => [t, p[i]])); }, grund: 'Es zeigt, wie sich ein Ganzes in Anteile aufteilt.' },
    { satz: 'Vier Knappen sammeln Punkte beim Turnier.', frage: 'Kreuze das beste Diagramm für den Vergleich der Punkte an.', richtig: SA, tab: () => daten(['Knappe', 'Punkte'], ['Konrad', 'Hagen', 'Gunther', 'Ortwin'].map((t) => [t, zz(12, 48)])), grund: 'Es stellt einzelne Werte nebeneinander, so lassen sie sich gut vergleichen.' },
  ];
  const diagrammWahl = (n, mitTabelle, mitGrund = false) => () => { const l = reihum(LAGEN), falsch = [LI, KR, SA].filter((x) => x !== l.richtig);
    const optionen = mitGrund
      ? [opt(`${gross(l.richtig)}. ${l.grund}`, true), opt(`${gross(falsch[0])}. Es sieht am schönsten aus und passt deshalb zu allen Daten.`, false, 'diagramm-unpassend'), opt(`${gross(falsch[1])}. Damit kann man jede Zahl am genauesten ablesen.`, false, 'diagramm-unpassend'), opt('Alle Diagramme passen gleich gut. Die Wahl ist nur Geschmack.', false, 'diagramm-unpassend')]
      : [opt(l.richtig, true), ...falsch.map((x) => opt(x, false, 'diagramm-unpassend'))];
    return auswahl(Z(l.satz, mitGrund ? `${l.frage.replace(/ an\.$/, ' an und begründe.')}` : l.frage), optionen,
      H(n, 'Liniendiagramm: Verlauf über die Zeit. Kreisdiagramm: Anteile am Ganzen. Säulendiagramm: Werte vergleichen.', 'Für das Wetter über eine Woche passt ein Liniendiagramm.', 'Überlege: Geht es um einen Verlauf, um Anteile oder um einen Vergleich?'), { ...(mitTabelle ? { daten: l.tab() } : {}), nachweis: [FREI('Passende Diagrammart zur Frage')] }); };
  const tabellePasst = (n, k, achse) => () => { const u = umf8(), namen = mische(u.namen).slice(0, k), w = achsWerte(k, ACHSEN[achse]), fein = ACHSEN[achse][2], f = [...w], r = zz(0, 1);
    if (n === 'F') { const [i, j] = mische([...Array(k).keys()]).slice(0, 2); [f[i], f[j]] = [f[j], f[i]]; } else { const i = zz(0, k - 1); f[i] += f[i] + 2 * fein <= ACHSEN[achse][0] ? 2 * fein : -2 * fein; }
    const bilder = r ? [f, w] : [w, f];
    return auswahl(Z(u.satz, 'Die Tabelle zeigt das Ergebnis.', 'Kreuze das passende Diagramm zur Tabelle an.'), [opt(AB[r], true), opt(AB[1 - r], false, n === 'F' ? 'diagramm-vertauscht' : 'skala-zwischenwert'), opt('Beide Diagramme passen zur Tabelle.')],
      H(n, 'Prüfe jede Säule einzeln: Stimmt ihre Höhe mit der Zahl in der Tabelle?', 'Steht in der Tabelle 20, dann endet die Säule auf der Linie bei 20.', `Beginne mit „${namen[0]}“.`), { daten: daten(['', u.einheit], namen.map((x, i) => [x, w[i]])), bild: paar(sae(u, namen, bilder[0], ACHSEN[achse]), sae(u, namen, bilder[1], ACHSEN[achse])), nachweis: [...namen.map((x, i) => SAEULE(x, w[i], { bild: AB[r], zwischen: true })), FREI('Nur ein Diagramm zeigt alle Werte der Tabelle')] }); };
  sechs(V1, 'F', [paarLesen('F', 4, 'zehner'), paarMehr('F'), diagrammWahl('F', true), tabellePasst('F', 4, 'zehner'), paarSumme('F'), diagrammWahl('F', true)]);

  // G: verschiedene Achsen, Kreisdiagramme mit verschiedenen Gesamtzahlen.
  // Eine Säule wirkt im zweiten Diagramm niedriger, ihr Wert ist aber größer.
  const taeuschend = (k, a1, a2) => zwei(k, a1, a2, (a, b) => a.some((x, i) => b[i] > x && b[i] / ACHSEN[a2][0] < x / ACHSEN[a1][0] - 0.1));
  const skalenMehr = (n) => () => { const { u, namen, a, b, g, bild } = taeuschend(4, 'zehner', 'gross'), i = a.findIndex((x, j) => b[j] > x && b[j] / 100 < x / 50 - 0.1);
    return auswahl(Z(u.satz, zeigt(g), `Kreuze das Diagramm mit dem größeren Wert für „${namen[i]}“ an.`), [opt(g[1], true), opt(g[0], false, 'skala-nicht-beachtet'), opt('Beide Werte sind gleich groß.')],
      H(n, 'Die Achsen der zwei Diagramme sind verschieden. Lies beide Werte als Zahl ab.', 'Eine niedrige Säule an einer Achse bis 100 kann mehr zeigen als eine hohe Säule an einer Achse bis 50.', 'Lies zuerst an jeder Achse die größte Zahl ab.'), { bild, nachweis: [SAEULE(namen[i], a[i], { bild: g[0], zwischen: true }), SAEULE(namen[i], b[i], { bild: g[1], zwischen: true }), FREI('Vergleich der Zahlen, nicht der Säulenhöhen')] }); };
  const ZEIGT = [['Kreisdiagramm', 'die Anteile am Ganzen', 'den Verlauf über eine Woche', 'die genaue Anzahl ohne Rechnen'], ['Liniendiagramm', 'den Verlauf über die Zeit', 'die Anteile am Ganzen', 'die Gesamtzahl aller Werte'], ['Säulendiagramm', 'einzelne Werte im Vergleich', 'die Anteile am Ganzen', 'den Mittelwert aller Werte']];
  const zeigtGut = (n) => () => { const [art, richtig, f1, f2] = reihum(ZEIGT);
    return auswahl(Z(`Kreuze an, was ein ${art} besonders gut zeigt.`), [opt(richtig, true), opt(f1, false, 'diagramm-unpassend'), opt(f2)],
      H(n, 'Liniendiagramm: Verlauf. Kreisdiagramm: Anteile. Säulendiagramm: Vergleich.', 'Der ganze Kreis steht für alle Antworten zusammen.', 'Stelle dir das Diagramm vor.'), { nachweis: [FREI('Stärke der Diagrammart')] }); };
  // Zwei Kreisdiagramme: kleine Gruppe mit größerem Anteil, große Gruppe mit größerer Anzahl.
  const KREISPAARE = [
    { satz: 'Jugendliche nennen ihren Schulweg.', namen: ['Bus', 'Fahrrad', 'zu Fuß', 'Auto'], gruppen: ['Seedorf', 'Burgstadt'], inn: ['in Seedorf', 'in Burgstadt'], wer: 'Jugendliche', zahlen: [[20, 100], [25, 100], [20, 80]] },
    { satz: 'Gäste nennen ihren liebsten Stand beim Burgfest.', namen: ['Schmied', 'Bäcker', 'Gaukler', 'Falkner'], gruppen: ['Samstag', 'Sonntag'], inn: ['am Samstag', 'am Sonntag'], wer: 'Gäste', zahlen: [[40, 200], [50, 200], [20, 60]] },
  ];
  const prozente = (g) => { const s = 100 / g < 5 ? 5 : 100 / g; for (;;) { const p = Array.from({ length: 4 }, () => zz(2, 9) * 5).map((x) => Math.round(x / s) * s); if (summe(p) === 100 && new Set(p).size === 4 && p.every((x) => x >= 10 && Number.isInteger((x * g) / 100))) return p; } };
  const kreise = (passt) => { const u = reihum(KREISPAARE), [g1, g2] = wahl(u.zahlen);
    for (let i = 0; i < 2000; i++) { const p1 = prozente(g1), p2 = prozente(g2), a1 = p1.map((x) => (x * g1) / 100), a2 = p2.map((x) => (x * g2) / 100), k = [0, 1, 2, 3].find((j) => passt(p1[j], p2[j], a1[j], a2[j]));
      if (k != null) return { u, g: [g1, g2], p: [p1, p2], a: [a1, a2], k, bild: paar(kreis(u.namen.map((x, j) => [x, p1[j] * 3.6, `${p1[j]} %`])), kreis(u.namen.map((x, j) => [x, p2[j] * 3.6, `${p2[j]} %`])), u.gruppen) }; }
    throw new Error('Kein Kreispaar'); };
  const kreisText = (u, g) => `Die Kreisdiagramme zeigen: ${u.gruppen[0]} (${g[0]} ${u.wer}) und ${u.gruppen[1]} (${g[1]} ${u.wer}).`;
  const kreisPaar = (n, wie) => () => { const { u, g, p, a, k, bild } = kreise((x, y, c, d) => x > y && c < d), w = wie === 'summe' ? a[0][k] + a[1][k] : a[1][k] - a[0][k];
    return zahl(Z(u.satz, kreisText(u, g), wie === 'summe' ? `Bestimme, wie viele ${u.wer} zusammen „${u.namen[k]}“ nennen.` : `Bestimme, wie viele ${u.wer} ${u.inn[1]} mehr „${u.namen[k]}“ nennen als ${u.inn[0]}.`), w, null,
      [[wie === 'summe' ? p[0][k] + p[1][k] : p[0][k] - p[1][k], 'relativ-absolut-verwechselt'], [a[0][k], 'sach-schritt-vergessen'], [a[1][k], 'sach-schritt-vergessen'], [wie === 'summe' ? a[1][k] - a[0][k] : a[0][k] + a[1][k], 'sach-falsche-rechnung']],
      H(n, 'Berechne für jedes Kreisdiagramm zuerst die Anzahl: Prozentsatz mal Gesamtzahl.', '25 % von 80 sind 80 : 4 = 20.', `Rechne zuerst ${p[0][k]} % von ${g[0]}.`), { bild, nachweis: [ANZAHL(p[0][k], 'prozent', g[0], a[0][k], { zwischen: true }), ANZAHL(p[1][k], 'prozent', g[1], a[1][k], { zwischen: true }), wie === 'summe' ? `${a[0][k]} + ${a[1][k]} = ${w}` : `${a[1][k]} − ${a[0][k]} = ${w}`] }); };
  const kreisUrteil = (n) => () => { const { u, g, p, a, k, bild } = kreise((x, y, c, d) => x > y && c < d), kn = kind();
    return auswahl(Z(u.satz, kreisText(u, g), `${kn} sagt: „${gross(u.inn[0])} nennen mehr ${u.wer} ${u.namen[k]} als ${u.inn[1]}.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Es sind ${a[0][k]} und ${a[1][k]} ${u.wer}.`, true), opt(`Stimmt. ${p[0][k]} % sind mehr als ${p[1][k]} %.`, false, 'anteil-nicht-beachtet'), opt(`Stimmt. Der Ausschnitt für ${u.namen[k]} ist im oberen Kreis größer.`, false, 'anteil-nicht-beachtet')],
      H(n, 'Ein Anteil sagt nichts über die Anzahl. Rechne mit der Gesamtzahl.', '50 % von 10 sind 5. 20 % von 100 sind 20.', `Rechne ${p[0][k]} % von ${g[0]} und ${p[1][k]} % von ${g[1]}.`), { bild, nachweis: [ANZAHL(p[0][k], 'prozent', g[0], a[0][k], { zwischen: true }), ANZAHL(p[1][k], 'prozent', g[1], a[1][k], { zwischen: true }), URTEIL(false)] }); };
  sechs(V1, 'G', [paarLesen('G', 4, 'zehner', 'gross'), diagrammWahl('G', false), skalenMehr('G'), zeigtGut('G'), kreisPaar('G', 'summe'), kreisUrteil('G')]);

  // M: Diagrammarten zuordnen, verschiedene Achsen beurteilen.
  const artenZuordnen = (n) => () => zuordnen(Z('Ordne jeder Frage das passende Diagramm zu.'), mische([[wahl(['Wie ändert sich die Temperatur in einer Woche?', 'Wie entwickelt sich der Wasserstand im Brunnen?']), 'Liniendiagramm'], [wahl(['Welchen Anteil hat jede Partei an allen Stimmen?', 'Wie teilt sich das Taschengeld auf Ausgaben auf?']), 'Kreisdiagramm'], [wahl(['Welcher Knappe hat die meisten Punkte?', 'Welche Klasse hat die meisten Bücher gelesen?']), 'Säulendiagramm'], ['Wie verteilen sich die Werte um den Zentralwert?', 'Boxplot']]).slice(0, 4),
    H(n, 'Liniendiagramm: Verlauf. Kreisdiagramm: Anteile. Säulendiagramm: Vergleich. Boxplot: Streuung der Werte.', 'Überlege bei jeder Frage, ob es um Zeit, um Anteile oder um einen Vergleich geht.'), { nachweis: [FREI('Passende Diagrammart zur Frage')] });
  const skalenUrteil = (n) => () => { const { u, namen, a, b, g, bild } = taeuschend(4, 'fuenfer', 'gross'), i = a.findIndex((x, j) => b[j] > x && b[j] / 100 < x / 50 - 0.1), kn = kind();
    return auswahl(Z(u.satz, zeigt(g), `${kn} sagt: „Der Wert für ${namen[i]} ist im Diagramm ${g[0]} größer. Dort ist die Säule höher.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Die Achsen sind verschieden: Es sind ${a[i]} und ${b[i]} ${u.einheit}.`, true), opt(`Stimmt. Die Säule im Diagramm ${g[0]} reicht weiter nach oben, also ist der Wert dort größer.`, false, 'skala-nicht-beachtet'), opt(`Stimmt. Im Diagramm ${g[0]} ist die Säule für ${namen[i]} höher als im Diagramm ${g[1]}, mehr muss man nicht prüfen.`, false, 'skala-nicht-beachtet'), opt(`Falsch. Beide Säulen zeigen denselben Wert, nur die Achse ist anders beschriftet.`, false)],
      H(n, 'Vergleiche nie die Höhe der Säulen aus zwei Diagrammen, ohne die Achsen zu lesen.', 'Lies beide Werte als Zahl ab.'), { bild, nachweis: [SAEULE(namen[i], a[i], { bild: g[0], zwischen: true }), SAEULE(namen[i], b[i], { bild: g[1], zwischen: true }), URTEIL(false)] }); };
  sechs(V1, 'M', [paarLesen('M', 4, 'fuenfer', 'gross'), kreisPaar('M', 'unterschied'), artenZuordnen('M'), diagrammWahl('M', false, true), tabellePasst('M', 5, 'zweier'), skalenUrteil('M')]);

  // E: absolute und relative Häufigkeiten vergleichen.
  // Säulendiagramm (Anzahlen) und Kreisdiagramm (Anteile) zu zwei Gruppen.
  const gemischt = () => { const u = reihum(KREISPAARE), g = u.wer === 'Gäste' ? 50 : wahl([20, 25]), namen = u.namen;
    for (;;) { const a = achsWerte(4, [g / 2, 5, 1], { von: 2, bis: g / 2, passt: (l) => summe(l) === g }), p = a.map((x) => (x * 100) / g), q = prozente(100), k = [0, 1, 2, 3].find((j) => p[j] !== q[j] && Math.abs(p[j] - q[j]) <= 15);
      if (k == null) continue;
      const max = Math.ceil(Math.max(...a) / 5) * 5;
      return { u, g, a, p, q, k, bild: paar({ art: 'saeulen', titel: `${u.gruppen[0]}: Anzahl`, einheit: u.wer, max, schritt: 5, fein: 1, saeulen: namen.map((x, j) => ({ name: x, wert: a[j] })) }, kreis(namen.map((x, j) => [x, q[j] * 3.6, `${q[j]} %`]), `${u.gruppen[1]}: Anteile`), u.gruppen) }; } };
  const anteilAusSaeulen = (n) => () => { const { u, g, a, p, k, bild } = gemischt();
    return zahl(Z(u.satz, `Das Säulendiagramm zeigt die Anzahlen ${u.inn[0]}, das Kreisdiagramm die Anteile ${u.inn[1]}.`, `Bestimme die relative Häufigkeit von „${u.namen[k]}“ ${u.inn[0]} in Prozent.`), p[k], '%', [[a[k], 'relativ-absolut-verwechselt'], [(a[k] * 100) / (g - a[k]), 'haeufigkeit-falsche-gesamtzahl']].filter(([x]) => Number.isInteger(x * 100)),
      H(n, 'Addiere zuerst alle Säulen: Das ist die Gesamtzahl. Teile dann die Anzahl durch die Gesamtzahl.'), { bild, nachweis: [`${a.join(' + ')} = ${g}`, ANTEIL(a[k], g, dz(p[k]), 'prozent')] }, 2); };
  const anteilUrteil = (n) => () => { const { u, g, a, p, q, k, bild } = gemischt(), kn = kind(), stimmt = q[k] > p[k];
    return auswahl(Z(u.satz, `Das Säulendiagramm zeigt die Anzahlen ${u.inn[0]}, das Kreisdiagramm die Anteile ${u.inn[1]}.`, `${kn} sagt: „Der Anteil für ${u.namen[k]} ist ${u.inn[1]} größer als ${u.inn[0]}.“`, 'Beurteile die Aussage.'),
      [opt(`${stimmt ? 'Stimmt' : 'Falsch'}. ${gross(u.inn[0])} sind es ${a[k]} von ${g}, also ${dz(p[k])} %. ${gross(u.inn[1])} sind es ${q[k]} %.`, true), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. ${gross(u.inn[0])} sind es ${a[k]}, ${u.inn[1]} sind es ${q[k]}. Diese zwei Zahlen muss man vergleichen.`, false, 'relativ-absolut-verwechselt'),
        opt('Das kann man nicht sagen. Ein Säulendiagramm und ein Kreisdiagramm lassen sich grundsätzlich nicht miteinander vergleichen.', false), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. Die Säule für ${u.namen[k]} ist ${a[k] === Math.max(...a) ? 'die höchste' : 'nicht die höchste'} im Diagramm, das entscheidet über den Anteil.`, false)],
      H(n, 'Rechne die Anzahl aus dem Säulendiagramm in einen Anteil um. Dazu brauchst du die Gesamtzahl.'), { bild, nachweis: [ANTEIL(a[k], g, dz(p[k]), 'prozent', { zwischen: true }), URTEIL(stimmt)] }); };
  const mittelPaar = (n) => () => { const { u, namen, a, b, g, bild } = zwei(5, 'zweier', 'hundert', (x, y) => summe(x) % 5 === 0 && summe(y) % 5 === 0), ma = summe(a) / 5, mb = summe(b) / 5;
    if (ma === mb) return null;
    return zahl(Z(u.satz, zeigt(g), 'Bestimme, um wie viel sich die Mittelwerte der beiden Diagramme unterscheiden.'), Math.abs(ma - mb), u.einheit, [[Math.abs(Math.max(...a) - Math.max(...b)), 'sach-frage-verfehlt'], [Math.max(ma, mb), 'sach-schritt-vergessen'], [Math.abs(summe(a) - summe(b)), 'mittelwert-falsche-anzahl']],
      H(n, `Lies in jedem Diagramm die fünf Werte ab (${namen[0]} bis ${namen[4]}) und berechne den Mittelwert. Achte auf die verschiedenen Achsen.`), { bild, nachweis: [KENN('mittelwert', a.map(String), dz(ma), { zwischen: true }), KENN('mittelwert', b.map(String), dz(mb), { zwischen: true }), `${dz(Math.max(ma, mb))} − ${dz(Math.min(ma, mb))} = ${dz(Math.abs(ma - mb))}`] }, 2); };
  const FAIR = [
    ['Die 8a hat 20 Jugendliche, die ganze Stufe 8 hat 100.', 'Beide Gruppen sollen zum Lieblingssport verglichen werden.', 'Mit relativen Häufigkeiten, zum Beispiel in zwei Kreisdiagrammen. Die Gruppen sind verschieden groß.', 'Mit absoluten Häufigkeiten in zwei Säulendiagrammen mit derselben Achse. Nur Anzahlen sind echte Daten, Anteile sind bloß gerechnet.'],
    ['Am Samstag kamen 400 Gäste zum Burgfest, am Sonntag 1000.', 'Die liebsten Stände an beiden Tagen sollen verglichen werden.', 'Mit Anteilen in Prozent, zum Beispiel in zwei Kreisdiagrammen. An den Tagen kamen verschieden viele Gäste.', 'Mit den Anzahlen in zwei Säulendiagrammen mit derselben Achse. So sieht man sofort, welcher Stand an welchem Tag beliebter war.'],
  ];
  const fair = (n) => () => { const [a, b, richtig, falsch] = reihum(FAIR);
    return auswahl(Z(a, b, 'Kreuze an, wie der Vergleich fair wird, und begründe.'), [opt(richtig, true), opt(falsch, false, 'anteil-nicht-beachtet'), opt('Mit einem einzigen Liniendiagramm für beide Gruppen. Linien lassen sich am leichtesten miteinander vergleichen.', false, 'diagramm-unpassend'), opt('Gar nicht. Gruppen mit verschiedener Größe darf man in der Statistik nie miteinander vergleichen.', false)],
      H(n, 'Überlege, was passiert, wenn in der großen Gruppe jede Antwort öfter vorkommt, nur weil dort mehr Personen sind.'), { nachweis: [FREI('Verschieden große Gruppen vergleicht man mit relativen Häufigkeiten')] }); };
  sechs(V1, 'E', [paarLesen('E', 5, 'zweier', 'hundert'), kreisPaar('E', 'unterschied'), anteilAusSaeulen('E'), anteilUrteil('E'), mittelPaar('E'), fair('E')]);

  // ================= V2: irreführende Diagramme =================
  // Abgeschnittene Achsen [ab, max, schritt, fein].
  const SCHNITT = { a: [40, 60, 5, 1], b: [100, 150, 10, 5], c: [400, 500, 20, 10], d: [100, 150, 10, 10] };
  const schnitt = (k, name, grob, passt = null) => { const [ab, max, schritt, fein] = SCHNITT[name], u = umf8('ernte', 'kiosk', 'turnier'), namen = mische(u.namen).slice(0, k), s = grob ? schritt : fein, w = achsWerte(k, [max, schritt, s], { von: ab + s, passt });
    return { u, namen, w, ab, max, schritt, fein: s, bild: (extra = {}) => sae(u, namen, w, [max, schritt, s], { ab, ...extra }) }; };
  const achseStart = (n) => () => { const { u, bild, ab, schritt } = schnitt(3, wahl(['a', 'b', 'c']), true);
    return zahl(Z(u.satz, 'Das Säulendiagramm zeigt das Ergebnis.', 'Lies ab, bei welcher Zahl die Achse beginnt.'), ab, null, [[0, 'achse-abgeschnitten'], [ab + schritt, 'skala-falsch']],
      H(n, 'Schau ganz unten an die Achse. Dort steht die erste Zahl.', 'Steht unten 20, dann beginnt die Achse bei 20.', 'Die Achse beginnt hier nicht bei 0.'), { bild: bild(), nachweis: [ACHSE(ab)] }); };
  const wahrLesen = (n, name, grob, extra = {}) => () => { const { u, namen, w, bild, ab, fein } = schnitt(3, name, grob), i = zz(0, 2);
    return zahl(Z(u.satz, `Das ${extra.liegend ? 'Balkendiagramm' : 'Säulendiagramm'} zeigt das Ergebnis.`, `Lies den Wert für „${namen[i]}“ ab.`), w[i], u.einheit, [[w[i] - ab, 'achse-abgeschnitten'], [w[i] + fein, 'skala-zwischenwert'], [w[(i + 1) % 3], 'diagramm-vertauscht']],
      H(n, 'Lies die Zahlen an der Achse genau. Die Achse beginnt nicht bei 0.', 'Beginnt die Achse bei 40 und endet die Säule zwei Fünferschritte höher, dann ist der Wert 50.', `Die Achse beginnt bei ${ab}.`), { bild: bild(extra), nachweis: [SAEULE(namen[i], w[i])] }); };
  const nullPaar = (n) => () => { const { u, namen, w, ab, max, schritt } = schnitt(3, 'a', true), r = zz(0, 1), mit0 = sae(u, namen, w, [max, 10, 10]), ohne0 = sae(u, namen, w, [max, schritt, schritt], { ab });
    return auswahl(Z(u.satz, 'Beide Diagramme zeigen dieselben Werte.', 'Kreuze das Diagramm an, bei dem die Achse bei 0 beginnt.'), [opt(AB[r], true), opt(AB[1 - r], false, 'achse-abgeschnitten'), opt('bei beiden Diagrammen')],
      H(n, 'Schau bei jedem Diagramm ganz unten an die Achse.', 'Steht unten 40, dann beginnt die Achse bei 40.', 'Lies bei beiden Diagrammen die unterste Zahl ab.'), { bild: paar(r ? ohne0 : mit0, r ? mit0 : ohne0), nachweis: [ACHSE(0, { bild: AB[r] }), ACHSE(ab, { bild: AB[1 - r], zwischen: true })] }); };
  const wahrUnterschied = (n, name, grob) => () => { const { u, namen, w, bild, ab } = schnitt(3, name, grob), [i, j] = [0, 1].sort((x, y) => w[y] - w[x]), d = w[i] - w[j];
    return zahl(Z(u.satz, 'Das Säulendiagramm zeigt das Ergebnis.', `Bestimme den Unterschied zwischen „${namen[i]}“ und „${namen[j]}“.`), d, u.einheit, [[w[i] + w[j], 'unterschied-addiert'], [w[i] - ab, 'achse-abgeschnitten'], [w[i], 'sach-schritt-vergessen']],
      H(n, 'Lies beide Werte als Zahl ab. Ziehe den kleineren Wert vom größeren ab.', 'Werte 45 und 55: 55 − 45 = 10.', `Die Achse beginnt bei ${ab}.`), { bild: bild(), nachweis: [SAEULE(namen[i], w[i], { zwischen: true }), SAEULE(namen[j], w[j], { zwischen: true }), `${w[i]} − ${w[j]} = ${d}`] }); };
  const taeuschtAchse = (n) => () => { const { u, bild, ab } = schnitt(3, wahl(['a', 'b', 'c']), true);
    return auswahl(Z(u.satz, 'Das Säulendiagramm lässt die Unterschiede zu groß wirken.', 'Kreuze den Grund an.'), [opt('Die Achse beginnt nicht bei 0.', true), opt('Die Säulen haben verschiedene Namen.'), opt('Das Diagramm hat einen Titel.')],
      H(n, 'Schau auf die Achse. Lies die unterste Zahl.', 'Beginnt die Achse bei 40, dann fehlt von jeder Säule das Stück von 0 bis 40.', 'Lies die unterste Zahl an der Achse ab.'), { bild: bild(), nachweis: [ACHSE(ab, { zwischen: true }), FREI('Abgeschnittene Achse')] }); };
  sechs(V2, 'F', [achseStart('F'), wahrLesen('F', 'a', true), nullPaar('F'), wahrLesen('F', 'c', true), wahrUnterschied('F', 'b', true), taeuschtAchse('F')]);

  // G: ungleiche Schritte, Bildsymbole, kleine Stichprobe.
  const WACHSTUM = [{ titel: 'Mitglieder im Bogenverein', einheit: 'Mitglieder', satz: 'Ein Bogenverein zeigt die Zahl seiner Mitglieder.' }, { titel: 'Verkaufte Karten', einheit: 'Karten', satz: 'Ein Kino zeigt seine verkauften Karten.' }, { titel: 'Gäste der Burgschenke', einheit: 'Gäste', satz: 'Die Burgschenke zeigt die Zahl ihrer Gäste.' }];
  // Werte auf den Strichen einer ungleich geteilten Achse; an der Achse wirkt der Verlauf gleichmäßig.
  const ungleich = (punkte = 5) => { const t = wahl([[0, 10, 20, 40, 80, 160], [0, 5, 10, 20, 40, 80], [0, 50, 100, 200, 400, 800]]), u = reihum(WACHSTUM), w = t.slice(1, punkte + 1);
    return { u, t, w, pkt: MONATE.slice(0, w.length), bild: linie(u.titel, u.einheit, t.at(-1), t[1], MONATE.slice(0, w.length), [[null, w]], { teilung: t }) }; };
  const taeuschtTeilung = (n) => () => { const { u, bild } = ungleich();
    return auswahl(Z(u.satz, 'Das Liniendiagramm täuscht.', 'Kreuze den Grund an.'), [opt('Die Schritte an der Achse sind verschieden groß.', true), opt('Die Achse beginnt nicht bei 0.', false, 'achse-abgeschnitten'), opt('Die Punkte sind durch eine Linie verbunden.')],
      H(n, 'Lies die Zahlen an der Achse von unten nach oben. Rechne die Schritte aus.', 'Von 10 bis 20 sind es 10. Von 20 bis 40 sind es 20.', 'Vergleiche den ersten Schritt an der Achse mit dem letzten.'), { bild, nachweis: [TEILUNG()] }); };
  const SYMBOL = [{ titel: 'Einnahmen beim Burgfest', satz: 'Die Burg zeigt ihre Einnahmen beim Burgfest.', namen: ['letztes Jahr', 'dieses Jahr'] }, { titel: 'Spenden für den Sportplatz', satz: 'Ein Verein zeigt seine Spenden für den Sportplatz.', namen: ['im Mai', 'im Juni'] }];
  const symbole = (f) => { const u = reihum(SYMBOL), a = zz(2, 6) * 100; return { u, a, b: a * f, bild: symbol(u.titel, '€', [[u.namen[0], a, 1], [u.namen[1], a * f, f]]) }; };
  const taeuschtSymbol = (n) => () => { const { u, a, b, bild } = symbole(2);
    return auswahl(Z(u.satz, `Die Einnahmen steigen von ${a} € auf ${b} €.`.replace('Einnahmen', u.titel.split(' ')[0]), 'Das Bild lässt den Anstieg zu groß wirken.', 'Kreuze den Grund an.'), [opt('Das große Symbol ist doppelt so hoch und auch doppelt so breit.', true), opt('Unter dem großen Symbol steht eine größere Zahl als unter dem kleinen.'), opt('Beide Symbole haben dieselbe Form und dieselbe Farbe.')],
      H(n, 'Vergleiche die Fläche der zwei Symbole.', 'Doppelt so hoch und doppelt so breit: Das Symbol wirkt viermal so groß.', 'Überlege: Wie oft passt das kleine Symbol in das große?'), { bild, nachweis: [`${a} · 2 = ${b}`, FREI('Bildsymbol wächst in Höhe und Breite')] }); };
  const WERBUNG = [['Brot', 'Kunden', 80, 5], ['Saft', 'Kunden', 75, 4], ['Schwert', 'Ritter', 90, 10], ['Rad', 'Fahrer', 60, 5], ['Honig', 'Gäste', 75, 8]];
  const kleineStichprobe = (n) => () => { const [ding, wer, p, g] = reihum(WERBUNG), a = (p * g) / 100;
    return zahl(Z(`Eine Werbung sagt: „${p} % der ${wer} loben unser${ding === 'Brot' || ding === 'Schwert' || ding === 'Rad' ? '' : 'en'} ${ding}.“`, `Befragt wurden nur ${g} ${wer}.`, `Bestimme, wie viele ${wer} gelobt haben.`), a, null, [[p, 'relativ-absolut-verwechselt'], [g - a, 'sach-frage-verfehlt']],
      H(n, 'Berechne den Anteil von der Gesamtzahl.', '50 % von 6 sind 3.', `Rechne ${p} % von ${g}.`), { nachweis: [ANZAHL(p, 'prozent', g, a)] }); };
  const verdoppelt = (n) => () => { const name = wahl(['a', 'b', 'c']), [ab, , , fein] = SCHNITT[name], { u, namen, w, bild } = schnitt(2, name, false, (l) => Math.max(...l) - ab === 2 * (Math.min(...l) - ab)), [i, j] = w[0] > w[1] ? [0, 1] : [1, 0];
    return auswahl(Z(u.satz, `Eine Zeitung schreibt: „${namen[i]}: doppelt so viel wie ${namen[j]}!“`, 'Beurteile die Aussage.'), [opt(`Falsch. Die Achse beginnt bei ${ab}. Die Werte sind ${w[j]} und ${w[i]}.`, true), opt(`Stimmt. Die Säule für ${namen[i]} ist doppelt so hoch wie die Säule für ${namen[j]}.`, false, 'achse-abgeschnitten'), opt(`Stimmt. Der Wert ${w[i]} ist viel größer als der Wert ${w[j]}.`, false)],
      H(n, 'Lies beide Werte als Zahl ab. Vergleiche die Zahlen, nicht die Säulen.', 'Das Doppelte von 45 ist 90, nicht 50.', `Die Achse beginnt bei ${ab}. Ein Schritt sind ${fein}.`), { bild: bild(), nachweis: [SAEULE(namen[i], w[i], { zwischen: true }), SAEULE(namen[j], w[j], { zwischen: true }), URTEIL(false)] }); };
  sechs(V2, 'G', [wahrLesen('G', 'a', false), taeuschtTeilung('G'), wahrUnterschied('G', 'b', false), taeuschtSymbol('G'), kleineStichprobe('G'), verdoppelt('G')]);

  // M: wahre Unterschiede in Prozent, im Heft neu zeichnen.
  const teilungLesen = (n) => () => { const { u, w, pkt, bild } = ungleich(), i = zz(1, 4);
    return zahl(Z(u.satz, 'Die Achse des Liniendiagramms hat ungleiche Schritte.', `Lies den Wert für ${pkt[i]} ab.`), w[i], u.einheit, [[w[0] * (i + 1), 'achse-ungleichmaessig'], [w[i - 1], 'diagramm-vertauscht']],
      H(n, 'Lies die Zahl an der Achse genau ab. Zähle nicht einfach die Schritte.', 'Jeder Punkt liegt genau auf einer beschrifteten Linie.'), { bild, nachweis: [LINIE(pkt[i], w[i])] }); };
  const heftNeu = (n) => () => { const { u, namen, w, bild, ab } = schnitt(3, 'd', true), i = zz(0, 2);
    return zahl(Z(u.satz, `Im Heft: Zeichne das Säulendiagramm neu. Die Achse beginnt bei 0, ein Kästchen steht für 10 ${u.einheit}.`, `Gib an, wie viele Kästchen die Säule für „${namen[i]}“ hoch wird.`), w[i] / 10, 'Kästchen', [[(w[i] - ab) / 10, 'achse-abgeschnitten'], [w[i], 'sach-schritt-vergessen']],
      H(n, 'Lies den wahren Wert ab und teile ihn durch 10.', `Die Achse im Bild beginnt bei ${ab}.`), { bild: bild(), nachweis: [SAEULE(namen[i], w[i], { zwischen: true }), `${w[i]} : 10 = ${w[i] / 10}`] }); };
  const prozentWahr = (n, name) => () => { const [ab] = SCHNITT[name], { u, namen, w, bild } = schnitt(3, name, false, (l) => { const [x, y] = l[0] < l[1] ? [l[0], l[1]] : [l[1], l[0]]; return ((y - x) * 100) % x === 0; }), [j, i] = w[0] < w[1] ? [0, 1] : [1, 0], d = w[i] - w[j], p = (d * 100) / w[j];
    return zahl(Z(u.satz, 'Das Säulendiagramm zeigt das Ergebnis.', `Bestimme, um wie viel Prozent der Wert für „${namen[i]}“ größer ist als der Wert für „${namen[j]}“.`), p, '%', [[d, 'prozentpunkte-prozent'], [((w[i] - ab) * 100) / (w[j] - ab) - 100, 'achse-abgeschnitten'], [(d * 100) / w[i], 'alter-grundwert']].filter(([x]) => x > 0 && Number.isInteger(x * 100)),
      H(n, `Lies beide Werte als Zahl ab. Der Grundwert ist der Wert für „${namen[j]}“.`, `Die Achse beginnt bei ${ab}, nicht bei 0.`), { bild: bild(), nachweis: [SAEULE(namen[i], w[i], { zwischen: true }), SAEULE(namen[j], w[j], { zwischen: true }), `${w[i]} − ${w[j]} = ${d}`, ANTEIL(d, w[j], dz(p), 'prozent')] }, 2); };
  const symbolFlaeche = (n) => () => { const f = wahl([2, 3]), { u, a, b, bild } = symbole(f);
    return zahl(Z(u.satz, `Das große Symbol ist ${f}-mal so hoch und ${f}-mal so breit wie das kleine.`, 'Bestimme, wievielmal so groß die Fläche des großen Symbols ist.'), f * f, null, [[f, 'bildsymbol-flaeche'], [2 * f, 'bildsymbol-flaeche']],
      H(n, 'Die Fläche wächst mit der Höhe und mit der Breite. Multipliziere beide Faktoren.', `Die Werte selbst sind ${a} € und ${b} €.`), { bild, nachweis: [`${f} · ${f} = ${f * f}`] }); };
  const heftTeilung = (n) => () => { const { u, w, bild } = ungleich(), d = w.slice(1).map((x, i) => x - w[i]), m = Math.max(...d);
    return zahl(Z(u.satz, 'Im Heft: Schreibe auf, wodurch das Liniendiagramm täuscht. Zeichne es mit gleichen Schritten an der Achse neu.', 'Gib den größten Anstieg von einem Monat zum nächsten an.'), m, u.einheit, [[d[0], 'achse-ungleichmaessig'], [w.at(-1), 'extrem-verwechselt'], [w.at(-1) - w[0], 'sach-frage-verfehlt']],
      H(n, 'Lies alle Werte als Zahl ab und rechne die Anstiege aus.', 'Im Bild sehen alle Anstiege gleich aus, weil die Schritte an der Achse nach oben größer werden.'), { bild, nachweis: [ANSTIEG(m)] }); };
  const GLEICH = [[0, 40, 70, 90, 100], [0, 80, 140, 180, 200], [0, 20, 35, 45, 50]];
  const gleichmaessig = (n) => () => { const t = wahl(GLEICH), u = reihum(WACHSTUM), w = t.slice(1), d = w.slice(1).map((x, i) => x - w[i]), kn = kind();
    return auswahl(Z(u.satz, `${kn} sagt: „Die Linie ist gerade. Der Wert steigt also jeden Monat um gleich viel.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Die Schritte an der Achse sind ungleich. Die Anstiege sind ${d.join(', ')}.`, true), opt(`Stimmt. Eine gerade Linie bedeutet in jedem Diagramm, dass der Anstieg immer gleich groß ist.`, false, 'achse-ungleichmaessig'), opt(`Stimmt. Von ${MONATE[0]} bis ${MONATE[3]} steigt der Wert von ${w[0]} auf ${w[3]}, das sind drei gleiche Schritte.`, false, 'achse-ungleichmaessig'), opt('Falsch. Die Linie fällt in Wahrheit, nur die Achse ist auf den Kopf gestellt.', false)],
      H(n, 'Lies jeden Wert als Zahl ab und rechne die Anstiege aus.', 'Vergleiche die Abstände der Zahlen an der Achse.'), { bild: linie(u.titel, u.einheit, t.at(-1), t[1], MONATE.slice(0, 4), [[null, w]], { teilung: t }), nachweis: [TEILUNG({ zwischen: true }), `${w[1]} − ${w[0]} = ${d[0]}`, `${w[3]} − ${w[2]} = ${d[2]}`, URTEIL(false)] }); };
  sechs(V2, 'M', [teilungLesen('M'), heftNeu('M'), prozentWahr('M', 'b'), symbolFlaeche('M'), heftTeilung('M'), gleichmaessig('M')]);

  // E: Wirkung und Wahrheit trennen.
  const heftWirkt = (n) => () => { const name = wahl(['b', 'c']), [ab] = SCHNITT[name], { u, namen, w, bild } = schnitt(2, name, false, (l) => { const [x, y] = [Math.min(...l) - ab, Math.max(...l) - ab]; return y % x === 0 && y / x >= 2 && y / x <= 5; }), [i, j] = w[0] > w[1] ? [0, 1] : [1, 0], k = (w[i] - ab) / (w[j] - ab);
    return zahl(Z(u.satz, 'Im Heft: Zeichne das Säulendiagramm neu mit einer Achse, die bei 0 beginnt. Vergleiche die Wirkung beider Diagramme in einem Satz.', `Gib an, wievielmal so hoch die Säule für „${namen[i]}“ im abgebildeten Diagramm ist wie die Säule für „${namen[j]}“.`), k, null, [[Math.round((w[i] / w[j]) * 10) / 10, 'achse-abgeschnitten'], [w[i] - w[j], 'sach-frage-verfehlt']],
      H(n, 'Die Höhe einer Säule im Bild ist ihr Wert minus der Beginn der Achse.'), { bild: bild(), nachweis: [ACHSE(ab, { zwischen: true }), SAEULE(namen[i], w[i], { zwischen: true }), SAEULE(namen[j], w[j], { zwischen: true }), `${w[i]} − ${ab} = ${w[i] - ab}`, `${w[j]} − ${ab} = ${w[j] - ab}`, `${w[i] - ab} : ${w[j] - ab} = ${k}`] }); };
  const symbolUrteil = (n) => () => { const f = wahl([2, 3]), { u, a, b, bild } = symbole(f), kn = kind(), wort = f === 2 ? 'verdoppelt' : 'verdreifacht';
    return auswahl(Z(u.satz, `Der Wert hat sich von ${a} € auf ${b} € ${wort}.`, `${kn} sagt: „Das Bild zeigt das richtig. Das große Symbol ist ${f}-mal so hoch.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Das Symbol ist auch ${f}-mal so breit, seine Fläche ist also ${f * f}-mal so groß.`, true), opt(`Stimmt. ${a} · ${f} = ${b}, und das große Symbol ist genau ${f}-mal so hoch wie das kleine.`, false, 'bildsymbol-flaeche'), opt(`Stimmt. Bei Bildsymbolen zählt nur die Höhe, die Breite spielt für das Auge keine Rolle.`, false, 'bildsymbol-flaeche'), opt(`Falsch. Das große Symbol müsste ${f * f}-mal so hoch sein, damit das Bild zu den Zahlen passt.`, false), opt('Das kann man nicht sagen. Bildsymbole haben keine Achse, an der man etwas ablesen könnte.', false)],
      H(n, 'Vergleiche, wie oft das kleine Symbol in das große passt, mit dem wahren Faktor der Zahlen.'), { bild, nachweis: [`${a} · ${f} = ${b}`, `${f} · ${f} = ${f * f}`, URTEIL(false)] }); };
  const heftZwei = (n) => () => { const { u, namen, w } = schnitt(4, 'b', false), sp = Math.max(...w) - Math.min(...w);
    return zahl(Z(u.satz, 'Im Heft: Zeichne zu der Tabelle zwei Säulendiagramme. Das erste hat eine Achse ab 0. Das zweite lässt die Unterschiede möglichst groß wirken.', 'Gib den Unterschied zwischen dem größten und dem kleinsten Wert an.'), sp, u.einheit, [[Math.max(...w), 'spannweite-groesster-wert'], [Math.max(...w) - 100, 'achse-abgeschnitten']],
      H(n, 'Der Unterschied wirkt umso größer, je knapper die Achse unter dem kleinsten Wert beginnt.'), { daten: daten(['', u.einheit], namen.map((x, i) => [x, w[i]])), nachweis: [KENN('spannweite', w.map(String), String(sp))] }); };
  const mittelTaeuscht = (n) => () => { const b = wahl([2000, 2200, 2400]), plus = wahl([500, 800, 1000]), x = b + 5 * plus, mw = b + plus, l = [b, b, b, b, x];
    return auswahl(Z(`Ein Betrieb wirbt: „Bei uns verdient man im Mittel ${mw} € im Monat.“`, 'Die Tabelle zeigt alle fünf Löhne.', 'Beurteile die Werbung.'),
      [opt(`Die Rechnung ist richtig, die Werbung täuscht aber: Vier von fünf verdienen nur ${b} €.`, true), opt(`Die Werbung ist falsch gerechnet. Der Mittelwert der fünf Löhne ist ${b} €, nicht ${mw} €.`, false, 'mittelwert-mitte'), opt('Die Werbung ist ehrlich. Der Mittelwert beschreibt immer, was die meisten Personen verdienen.', false), opt(`Die Werbung untertreibt. Mit dem Zentralwert von ${x} € sähe der Betrieb noch besser aus.`, false, 'zentralwert-unsortiert')],
      H(n, 'Berechne den Mittelwert selbst. Vergleiche ihn dann mit den einzelnen Löhnen.'), { daten: daten(['Person', 'Lohn in €'], mische(['Meister', 'Geselle 1', 'Geselle 2', 'Geselle 3', 'Geselle 4'].map((p, i) => [p, i ? b : x]))), nachweis: [KENN('mittelwert', l.map(String), String(mw), { zwischen: true }), FREI('Ein einzelner sehr großer Wert zieht den Mittelwert nach oben')] }); };
  sechs(V2, 'E', [wahrLesen('E', 'a', false, { liegend: true }), heftWirkt('E'), prozentWahr('E', 'a'), symbolUrteil('E'), heftZwei('E'), mittelTaeuscht('E')]);
}
