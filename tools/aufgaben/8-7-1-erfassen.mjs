// Aufgaben zu 8.7.1 „Daten erfassen und darstellen“ (Lernziele D1, D2) nach ADR 0077.
// D1: Erhebung planen, Häufigkeitstabelle. F zählt Kärtchen aus, G rechnet relative Häufigkeiten in Prozent und beurteilt Stichprobe und Frage,
//     M bildet Klassen (Breite 10 oder 20) und prüft Antwortmöglichkeiten, E wählt die Einteilung, rechnet rückwärts und begründet.
// D2: Kenngrößen. F Minimum, Maximum, Spannweite, Mittelwert (geht auf) und Zentralwert an der geordneten Reihe. G bringt den Modalwert.
//     M rundet den Mittelwert auf eine Stelle und rechnet mit der Häufigkeitstabelle, E arbeitet mit Ausreißern, rückwärts und erfindet Datensätze.

import { zz, wahl, mische, Z, opt, auswahl, kind, sechs, H, FREI, dz, zahl, luecken, tabelle, LU, datensatz, daten, KENN, ZAEHL, ANTEIL, URTEIL, summe, sortiert, zentral,
  wt, tab, ME, ordnen, reihum, modalwert, messung8, namen8, werte8, TW, LW, st, rang, HAEUFIG, KLASSE, GANZ8, ZEHNTEL8 } from './8-7-daten.mjs';

const D1 = '8.7.1-D1', D2 = '8.7.1-D2';
const U8 = {
  app: { wer: 'Jugendliche', satz: (g) => `${g} Jugendliche nennen ihre liebste App.`, antworten: ['Musik', 'Videos', 'Spiele', 'Chat', 'Fotos'] },
  freizeit: { wer: 'Jugendliche', satz: (g) => `${g} Jugendliche nennen ihr liebstes Hobby.`, antworten: ['Sport', 'Musik', 'Lesen', 'Zocken', 'Tanzen'] },
  fach: { wer: 'Jugendliche', satz: (g) => `${g} Jugendliche nennen ihr Lieblingsfach.`, antworten: ['Mathe', 'Sport', 'Kunst', 'Englisch', 'Technik'] },
  weg: { wer: 'Jugendliche', satz: (g) => `${g} Jugendliche nennen ihren Schulweg.`, antworten: ['Bus', 'Fahrrad', 'zu Fuß', 'Auto', 'Roller'] },
  burg: { wer: 'Gäste', satz: (g) => `${g} Gäste nennen ihren liebsten Stand beim Burgfest.`, antworten: ['Schmied', 'Bäcker', 'Gaukler', 'Falkner', 'Bogenstand'] },
};
const umfrage8 = () => U8[wahl(Object.keys(U8))];
const urliste = (antworten, anzahlen) => mische(antworten.flatMap((a, i) => Array(anzahlen[i]).fill(a)));
// k Antworten mit verschiedenen Anzahlen. gesamt: feste Gesamtzahl oder Bereich [von, bis].
function ziehe(u, k, gesamt) {
  const [von, bis] = Array.isArray(gesamt) ? gesamt : [gesamt, gesamt];
  for (;;) {
    const antworten = mische(u.antworten).slice(0, k), anzahlen = antworten.map(() => zz(2, Math.ceil(bis / k) + 4));
    if (new Set(anzahlen).size !== k) continue;
    const s = summe(anzahlen);
    if (s >= von && s <= bis) return { antworten, anzahlen, gesamt: s };
  }
}
// Zählbare Werte mit wenigen verschiedenen Zahlen.
export const ZAEHLWERTE = {
  tore: { satz: 'Eine Handballmannschaft notiert nach jedem Spiel ihre Tore in der ersten Halbzeit.', was: 'Tore', kopf: ['Tore', 'Anzahl der Spiele'], von: 8, bis: 13, je: 'Spiele' },
  schuhe: { satz: 'Die Jugendlichen der 8b nennen ihre Schuhgröße.', was: 'Schuhgröße', kopf: ['Schuhgröße', 'Anzahl'], von: 37, bis: 42, je: 'Jugendliche' },
  geschwister: { satz: 'Die Jugendlichen der 8a nennen die Zahl ihrer Geschwister.', was: 'Geschwister', kopf: ['Geschwister', 'Anzahl'], von: 0, bis: 4, je: 'Jugendliche' },
  treffer: { satz: 'Jeder Knappe schießt fünf Pfeile auf die Scheibe und zählt seine Treffer.', was: 'Treffer', kopf: ['Treffer', 'Anzahl der Knappen'], von: 0, bis: 5, je: 'Knappen' },
};
export const zaehlwert = (...namen) => { const k = wahl(namen.length ? namen : Object.keys(ZAEHLWERTE)); return { name: k, ...ZAEHLWERTE[k] }; };
// Häufigkeiten zu k aufeinanderfolgenden Werten, zusammen n, mit eindeutigem Modalwert.
export function haeufigkeiten(z, k, n, passt = null) {
  for (let i = 0; i < 4000; i++) {
    const start = zz(z.von, z.bis - k + 1), w = Array.from({ length: k }, (_, x) => start + x), a = w.map(() => zz(1, Math.ceil(n / k) + 3));
    if (summe(a) !== n || a.filter((x) => x === Math.max(...a)).length !== 1) continue;
    const paare = w.map((x, j) => [x, a[j]]);
    if (passt && !passt(paare)) continue;
    return paare;
  }
  throw new Error('Keine Häufigkeiten gefunden');
}
export const liste = (paare) => paare.flatMap(([w, n]) => Array(n).fill(w));
// Klassen der Breite b ab `ab`: [[von, bis], …] (beide Grenzen gehören dazu).
export const klassen = (ab, b, k) => Array.from({ length: k }, (_, i) => [ab + i * b, ab + (i + 1) * b - 1]);
export const klText = (m, [a, b]) => `${a} bis ${b} ${m.einheit}`;
export const zaehle = (l, [a, b]) => l.filter((v) => v >= a && v <= b).length;
// Messwerte für Klassen: n Werte, mindestens zwei genau auf einer unteren Klassengrenze.
export function klassenwerte(m, kl, n) {
  return werte8(m, n, { verschieden: false, von: kl[0][0], bis: kl.at(-1)[1], passt: (l) => { const z = kl.map((k) => zaehle(l, k)); return z.every((x) => x >= 1) && z.filter((x) => x === Math.max(...z)).length === 1 && kl.slice(1).filter((k) => l.includes(k[0])).length >= 2; } });
}
export const KLASSEN8 = { groesse: [150, 10, 4], handy: [20, 20, 4], taschengeld: [10, 10, 4], bogen: [10, 10, 4], ernte: [20, 20, 3] };

export function erfassen8() {
  // ================= D1: Erhebung planen und Daten erfassen =================
  const zahlenListe = (n, k, anzahl) => () => { const z = zaehlwert(), paare = haeufigkeiten(z, k, anzahl), l = mische(liste(paare)), namen = 'abcdef'.split('');
    return tabelle(Z(z.satz, 'Zähle, wie oft jede Zahl vorkommt.', 'Ergänze die Häufigkeitstabelle.'), z.kopf, paare.map(([w], i) => [String(w), LU(namen[i])]), Object.fromEntries(paare.map(([, a], i) => [namen[i], [a, [[a + 1, 'liste-verzaehlt'], [a - 1, 'liste-verzaehlt']]]])),
      H(n, 'Gehe die Kärtchen der Reihe nach durch. Mache für jede Zahl einen Strich.', '3, 4, 3: Die 3 kommt 2-mal vor, die 4 kommt 1-mal vor.', `Zähle zuerst nur die Kärtchen mit ${paare[0][0]}.`), { urliste: l.map(String), nachweis: paare.map(([w, a], i) => ZAEHL(String(w), a, { luecke: namen[i] })) }); };
  const tabelleZurListe = (n, k, gesamt, mitGesamt = false) => () => { const u = umfrage8(), { antworten, anzahlen, gesamt: g } = ziehe(u, k, gesamt), l = urliste(antworten, anzahlen), namen = 'abcdef'.split('');
    const werte = Object.fromEntries(antworten.map((a, i) => [namen[i], [anzahlen[i], [[anzahlen[i] + 1, 'liste-verzaehlt'], [anzahlen[i] - 1, 'liste-verzaehlt']]]]));
    if (mitGesamt) werte.g = [g, [[g - 1, 'liste-verzaehlt']]];
    return tabelle(Z(u.satz(g), 'Zähle die Antworten.', 'Ergänze die Häufigkeitstabelle.'), ['Antwort', 'Anzahl'], [...antworten.map((a, i) => [a, LU(namen[i])]), ...(mitGesamt ? [['Gesamt', LU('g')]] : [])], werte,
      H(n, 'Mache für jede Antwort einen Strich. Zähle dann die Striche.', 'Bus, Auto, Bus: Bus 2, Auto 1.', `Zähle zuerst nur „${antworten[0]}“.`), { urliste: l, nachweis: [...antworten.map((a, i) => ZAEHL(a, anzahlen[i], { luecke: namen[i] })), ...(mitGesamt ? [`${anzahlen.join(' + ')} = ${g}`] : [])] }); };
  const wieOft = (n, k, gesamt) => () => { const u = umfrage8(), { antworten, anzahlen, gesamt: g } = ziehe(u, k, gesamt), i = zz(0, k - 1);
    return zahl(Z(u.satz(g), `Zähle, wie oft „${antworten[i]}“ vorkommt.`), anzahlen[i], null, [[anzahlen[i] + 1, 'liste-verzaehlt'], [anzahlen[i] - 1, 'liste-verzaehlt'], [g, 'haeufigkeit-falsche-gesamtzahl']],
      H(n, 'Gehe die Kärtchen von vorn bis hinten durch.', 'Klicke jedes gezählte Kärtchen an.', `Zähle nur die Kärtchen „${antworten[i]}“.`), { urliste: urliste(antworten, anzahlen), nachweis: [ZAEHL(antworten[i], anzahlen[i])] }); };
  const gesamtzahl = (n, k, gesamt) => () => { const u = umfrage8(), { antworten, anzahlen, gesamt: g } = ziehe(u, k, gesamt);
    return zahl(Z(`Die Häufigkeitstabelle zeigt eine Umfrage.`, `Bestimme, wie viele ${u.wer} gefragt wurden.`), g, null, [[Math.max(...anzahlen), 'extrem-verwechselt'], [k, 'liste-verzaehlt']],
      H(n, 'Jede Antwort kommt von einer anderen Person. Zähle alle Anzahlen zusammen.', 'Bus 4, Auto 3: 4 + 3 = 7 Personen.', `Rechne ${anzahlen.join(' + ')}.`), { daten: daten(['Antwort', 'Anzahl'], antworten.map((a, i) => [a, anzahlen[i]])), nachweis: [`${anzahlen.join(' + ')} = ${g}`] }); };
  const haeufigste = (n, k, gesamt) => () => { const u = umfrage8(), { antworten, anzahlen } = ziehe(u, k, gesamt), i = anzahlen.indexOf(Math.max(...anzahlen)), j = anzahlen.indexOf(Math.min(...anzahlen));
    return auswahl(Z('Die Häufigkeitstabelle zeigt eine Umfrage.', 'Kreuze die häufigste Antwort an.'), [opt(antworten[i], true), opt(antworten[j], false, 'extrem-verwechselt'), ...antworten.filter((_, x) => x !== i && x !== j).slice(0, 1).map((a) => opt(a))],
      H(n, 'Die häufigste Antwort hat die größte Anzahl.', 'Bus 5, Auto 3: Bus kommt häufiger vor.', 'Suche die größte Zahl in der Spalte „Anzahl“.'), { daten: daten(['Antwort', 'Anzahl'], antworten.map((a, x) => [a, anzahlen[x]])), nachweis: [KENN('maximum', anzahlen.map(String), anzahlen[i], { zwischen: true }), FREI('Die häufigste Antwort hat die größte Anzahl')] }); };
  const unterschied = (n, k, gesamt) => () => { const u = umfrage8(), { antworten, anzahlen, gesamt: g } = ziehe(u, k, gesamt), [i, j] = [0, 1].sort((x, y) => anzahlen[y] - anzahlen[x]), d = anzahlen[i] - anzahlen[j];
    return zahl(Z(u.satz(g), `Bestimme, wie viele ${u.wer} mehr „${antworten[i]}“ als „${antworten[j]}“ nennen.`), d, null, [[anzahlen[i] + anzahlen[j], 'unterschied-addiert'], [anzahlen[i], 'sach-schritt-vergessen']],
      H(n, 'Zähle beide Antworten. Rechne dann die größere Anzahl minus die kleinere.', 'Bus 7, Auto 4: 7 − 4 = 3.', `Zähle „${antworten[i]}“ und „${antworten[j]}“.`), { urliste: urliste(antworten, anzahlen), nachweis: [ZAEHL(antworten[i], anzahlen[i], { zwischen: true }), ZAEHL(antworten[j], anzahlen[j], { zwischen: true }), `${anzahlen[i]} − ${anzahlen[j]} = ${d}`] }); };
  sechs(D1, 'F', [zahlenListe('F', 3, 14), wieOft('F', 3, [14, 18]), gesamtzahl('F', 3, [14, 20]), haeufigste('F', 3, [14, 20]), unterschied('F', 3, [15, 18]), tabelleZurListe('F', 4, [16, 18], true)]);

  // G: absolute und relative Häufigkeit in Prozent.
  const mitProzent = (n) => () => { const u = umfrage8(), g = wahl([20, 25]), { antworten, anzahlen } = ziehe(u, 3, g), p = anzahlen.map((a) => (a * 100) / g);
    const w = {}; antworten.forEach((_, i) => { w[`a${i}`] = [anzahlen[i], [[anzahlen[i] + 1, 'liste-verzaehlt'], [anzahlen[i] - 1, 'liste-verzaehlt']]]; w[`p${i}`] = [p[i], [[anzahlen[i], 'relativ-absolut-verwechselt']]]; });
    return tabelle(Z(u.satz(g), 'Zähle die Antworten.', 'Ergänze die absolute Häufigkeit und die relative Häufigkeit in Prozent.'), ['Antwort', 'absolute Häufigkeit', 'relative Häufigkeit in %'], antworten.map((a, i) => [a, LU(`a${i}`), LU(`p${i}`)]), w,
      H(n, 'Die relative Häufigkeit ist der Anteil an allen Antworten.', `3 von ${g} sind ${dz((3 * 100) / g)} %.`, `Bei ${g} Antworten steht jede Antwort für ${100 / g} %.`), { urliste: urliste(antworten, anzahlen), nachweis: antworten.flatMap((a, i) => [ZAEHL(a, anzahlen[i], { luecke: `a${i}` }), ANTEIL(anzahlen[i], g, p[i], 'prozent', { luecke: `p${i}` })]) }); };
  const relativ = (n) => () => { const u = umfrage8(), g = wahl([20, 25, 50]), { antworten, anzahlen } = ziehe(u, 4, g), i = zz(0, 3), p = (anzahlen[i] * 100) / g;
    return zahl(Z(`Die Häufigkeitstabelle zeigt eine Umfrage unter ${g} ${u.wer === 'Gäste' ? 'Gästen' : 'Jugendlichen'}.`, `Bestimme die relative Häufigkeit von „${antworten[i]}“ in Prozent.`), p, '%', [[anzahlen[i], 'relativ-absolut-verwechselt'], [(anzahlen[i] * 100) / (g - anzahlen[i]), 'haeufigkeit-falsche-gesamtzahl']].filter(([x]) => Number.isInteger(x)),
      H(n, 'Teile die Anzahl durch die Gesamtzahl. Schreibe den Anteil in Prozent.', '5 von 20 sind 5⁄20 = 25⁄100 = 25 %.', `Bei ${g} Antworten steht jede Antwort für ${100 / g} %.`), { daten: daten(['Antwort', 'Anzahl'], antworten.map((a, x) => [a, anzahlen[x]])), nachweis: [ANTEIL(anzahlen[i], g, p, 'prozent')] }); };
  const STICHPROBEN = [
    ['Die SMV plant das Sportfest für die ganze Schule.\nSie sammelt Wünsche.', 'Sie fragt aus jeder Klasse vier ausgeloste Schüler.', 'Sie fragt alle Schüler der Klasse 8a.', 'Sie fragt alle Schüler aus der Fußball-AG.'],
    ['Eine Stadt plant einen Skatepark.\nSie sucht die Meinung der Jugendlichen im Ort.', 'Sie fragt 200 ausgeloste Jugendliche aus allen Stadtteilen.', 'Sie fragt 200 Jugendliche im Skateverein.', 'Sie fragt fünf Jugendliche vor dem Rathaus.'],
    ['Der Burgherr plant das Essen für das Fest.\nEr sucht die Wünsche aller Bewohner der Burg.', 'Er fragt je fünf ausgeloste Mägde, Knechte, Knappen und Ritter.', 'Er fragt alle Ritter.', 'Er fragt die zwei Köche.'],
  ];
  const stichprobe = (n) => () => { const [lage, gut, einseitig, klein] = reihum(STICHPROBEN);
    return auswahl(Z(lage, 'Kreuze die beste Stichprobe an.'), [opt(gut, true), opt(einseitig, false, 'stichprobe-einseitig'), opt(klein, false, 'stichprobe-einseitig')],
      H(n, 'Eine Stichprobe passt, wenn sie groß genug ist und nicht nur eine Gruppe erfasst.', 'Wer nur seine Freunde fragt, erfährt nichts über alle.', 'Prüfe bei jeder Antwort: Kann jede Gruppe gefragt werden?'), { nachweis: [FREI('Passende Stichprobe: groß genug und aus allen Gruppen')] }); };
  const fehlendeAnzahl = (n) => () => { const u = umfrage8(), { antworten, anzahlen, gesamt: g } = ziehe(u, 4, [24, 30]), i = zz(0, 3), rest = g - anzahlen[i];
    return zahl(Z(`Bei einer Umfrage wurden ${g} ${u.wer === 'Gäste' ? 'Gäste' : 'Jugendliche'} gefragt.`, 'In der Häufigkeitstabelle fehlt eine Anzahl.', `Bestimme die Anzahl für „${antworten[i]}“.`), anzahlen[i], null, [[rest, 'sach-schritt-vergessen'], [g, 'haeufigkeit-falsche-gesamtzahl']],
      H(n, 'Alle Anzahlen zusammen ergeben die Gesamtzahl.', 'Gesamt 10, bekannt 4 und 3: 10 − 7 = 3.', `Addiere zuerst die drei bekannten Anzahlen.`), { daten: daten(['Antwort', 'Anzahl'], antworten.map((a, x) => [a, x === i ? '?' : anzahlen[x]])), nachweis: [`${anzahlen.filter((_, x) => x !== i).join(' + ')} = ${rest}`, `${g} − ${rest} = ${anzahlen[i]}`] }); };
  const FRAGEN = [
    ['„Die Pausen sind doch viel zu kurz, oder?“', 'Die Frage drängt zu einer Antwort.', 'Die Frage ist gut. Jeder versteht sie sofort.', 'Die Frage ist zu kurz für einen Fragebogen.'],
    ['„Wie oft machst du Sport?“ mit den Antworten „oft“, „manchmal“ und „selten“', 'Jeder versteht unter „oft“ etwas anderes.', 'Die Frage ist gut. Es gibt drei klare Antworten.', 'Es fehlt die Antwort „immer“.'],
    ['„Magst du Mathe und Sport?“ mit den Antworten „ja“ und „nein“', 'Die Frage fragt zwei Dinge auf einmal.', 'Die Frage ist gut. Man kann schnell antworten.', 'Die Frage hat zu wenige Wörter.'],
  ];
  const frage = (n) => () => { const [f, richtig, gut, sonst] = reihum(FRAGEN);
    return auswahl(Z('Auf einem Fragebogen steht:', f, 'Beurteile die Frage.'), [opt(richtig, true), opt(gut), opt(sonst)],
      H(n, 'Eine gute Frage versteht jeder gleich. Sie drängt nicht zu einer Antwort und fragt nur eine Sache.', '„Wie viele Stunden schläfst du?“ ist klar: Die Antwort ist eine Zahl.', 'Überlege: Können zwei Personen die Frage verschieden verstehen?'), { nachweis: [FREI('Fehler in der Fragestellung')] }); };
  const schritte = (n) => () => ordnen(Z('Die 8b plant eine Erhebung zur Handyzeit.', 'Ordne die Schritte.', 'Beginne mit dem ersten Schritt.'), ['Frage festlegen', 'Fragebogen schreiben', 'Stichprobe befragen', 'Antworten auszählen', 'Ergebnis im Diagramm zeigen'],
    H(n, 'Erst planen, dann Daten sammeln, dann auswerten.', 'Vor dem Befragen muss der Fragebogen fertig sein.', 'Überlege, was ganz am Ende steht.'), { links: 'zuerst', rechts: 'zuletzt', nachweis: [FREI('Ablauf einer Erhebung: planen, erheben, auswerten, darstellen')] });
  sechs(D1, 'G', [mitProzent('G'), relativ('G'), stichprobe('G'), fehlendeAnzahl('G'), frage('G'), schritte('G')]);

  // M: Klassen bilden.
  const klassenTabelle = (n, anzahl, namen = Object.keys(KLASSEN8), heft = false) => () => { const m = messung8(...namen), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), l = klassenwerte(m, kl, anzahl), z = kl.map((x) => zaehle(l, x)), nm = 'abcd'.split('');
    // Typischer Fehler: Ein Wert genau auf der Grenze landet in der Klasse darunter.
    const aufGrenze = kl.map((x) => l.filter((v) => v === x[0]).length);
    if (heft) { const i = z.indexOf(Math.max(...z));
      return zahl(Z(m.satz, `Im Heft: Lege eine Häufigkeitstabelle mit den Klassen ${kl.map((x) => klText(m, x)).join(', ')} an.`, 'Gib an, wie viele Werte in der häufigsten Klasse liegen.'), z[i], null, [[z[i] - aufGrenze[i], 'klasse-grenze'], [z[i] + (aufGrenze[i + 1] ?? 0), 'klasse-grenze'], [anzahl, 'haeufigkeit-falsche-gesamtzahl']],
        H(n, 'Gehe die Werte der Reihe nach durch und mache in der passenden Klasse einen Strich.', `Die Klasse ${klText(m, kl[i])} hat die meisten Werte.`), { urliste: TW(m, l), nachweis: [KLASSE(TW(m, l), kl[i][0], kl[i][1], z[i])] }); }
    return tabelle(Z(m.satz, 'Ordne die Werte in Klassen.', 'Ergänze die Häufigkeitstabelle.'), ['Klasse', 'Anzahl'], kl.map((x, i) => [klText(m, x), LU(nm[i])]), Object.fromEntries(kl.map((x, i) => [nm[i], [z[i], [[z[i] + (aufGrenze[i + 1] ?? 0), 'klasse-grenze'], [z[i] - aufGrenze[i], 'klasse-grenze'], [z[i] + 1, 'liste-verzaehlt']]]])),
      H(n, 'Gehe die Werte der Reihe nach durch und mache in der passenden Klasse einen Strich.', `${ME(m, kl[1][0])} gehört in die Klasse ${klText(m, kl[1])}.`), { urliste: TW(m, l), nachweis: kl.map((x, i) => KLASSE(TW(m, l), x[0], x[1], z[i], { luecke: nm[i] })) }); };
  const grenze = (n) => () => { const m = messung8(...Object.keys(KLASSEN8)), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), i = zz(1, k - 1), v = kl[i][0];
    return auswahl(Z(m.satz, `Die Werte werden in die Klassen ${kl.map((x) => klText(m, x)).join(', ')} geordnet.`, `Kreuze die Klasse an, in die der Wert ${ME(m, v)} gehört.`), [opt(klText(m, kl[i]), true), opt(klText(m, kl[i - 1]), false, 'klasse-grenze'), opt(`in beide Klassen: ${klText(m, kl[i - 1])} und ${klText(m, kl[i])}`, false, 'klasse-grenze')],
      H(n, 'Jeder Wert gehört in genau eine Klasse. Lies die Grenzen genau.', `Die Klasse ${klText(m, kl[i - 1])} endet bei ${ME(m, kl[i - 1][1])}.`), { nachweis: [KLASSE([String(v)], kl[i][0], kl[i][1], 1, { zwischen: true }), FREI('Der Wert liegt in genau einer Klasse')] }); };
  const klasseProzent = (n, g = wahl([20, 25])) => () => { const m = messung8('groesse', 'taschengeld', 'handy'), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), l = klassenwerte(m, kl, g), z = kl.map((x) => zaehle(l, x)), i = zz(0, k - 1), p = (z[i] * 100) / g;
    return zahl(Z(m.satz, `Die Häufigkeitstabelle zeigt die Werte von ${g} Jugendlichen in Klassen.`, `Bestimme die relative Häufigkeit der Klasse ${klText(m, kl[i])} in Prozent.`), p, '%', [[z[i], 'relativ-absolut-verwechselt'], [(z[i] * 100) / 100, 'relativ-absolut-verwechselt']],
      H(n, 'Teile die Anzahl der Klasse durch die Gesamtzahl. Schreibe den Anteil in Prozent.', `Bei ${g} Werten steht jeder Wert für ${100 / g} %.`), { daten: daten(['Klasse', 'Anzahl'], kl.map((x, j) => [klText(m, x), z[j]])), nachweis: [ANTEIL(z[i], g, p, 'prozent')] }); };
  const ARTEN = [
    ['wie lange Jugendliche für 100 m brauchen', 'durch eine Messung', 'durch eine Befragung', 'durch eine Beobachtung'],
    ['wie viele Autos in einer Stunde an der Schule vorbeifahren', 'durch eine Beobachtung', 'durch eine Befragung', 'durch eine Messung'],
    ['welche Musik die Jugendlichen der Schule am liebsten hören', 'durch eine Befragung', 'durch eine Beobachtung', 'durch eine Messung'],
  ];
  const erhebungsart = (n) => () => { const [was, richtig, f1, f2] = reihum(ARTEN);
    return auswahl(Z(`Eine Klasse will herausfinden, ${was}.`, 'Kreuze an, wie sie die Daten am besten erhebt.'), [opt(richtig, true), opt(f1), opt(f2)],
      H(n, 'Befragen: Personen antworten. Beobachten: zuschauen und zählen. Messen: mit einem Messgerät.', 'Überlege, ob man dafür jemanden fragen muss.'), { nachweis: [FREI('Art der Erhebung passend zur Frage')] }); };
  const ANTWORTEN = [
    ['„Wie lange bist du an einem Tag am Handy?“', '„0 bis 1 Stunde“, „1 bis 2 Stunden“, „2 bis 3 Stunden“, „mehr als 3 Stunden“', 'Die Antworten überschneiden sich. Bei genau 1 Stunde passen zwei Antworten.', 'Die Antworten sind gut. Jede Zeit kommt vor.', 'Es fehlt eine Antwort für 30 Minuten.'],
    ['„Wie viel Taschengeld bekommst du im Monat?“', '„unter 10 €“, „10 bis 19 €“, „30 bis 39 €“, „40 € und mehr“', 'Es gibt eine Lücke. Für 20 bis 29 € fehlt eine Antwort.', 'Die Antworten sind gut. Sie überschneiden sich nicht.', 'Die Antworten überschneiden sich bei 10 €.'],
    ['„Wie viele Bücher liest du im Jahr?“', '„0 bis 5“, „5 bis 10“, „10 bis 15“, „mehr als 15“', 'Die Antworten überschneiden sich. Bei genau 5 Büchern passen zwei Antworten.', 'Die Antworten sind gut. Jede Anzahl kommt vor.', 'Es fehlt eine Antwort für 3 Bücher.'],
  ];
  const antwortklassen = (n) => () => { const [f, antw, richtig, gut, sonst] = reihum(ANTWORTEN);
    return auswahl(Z(`Auf einem Fragebogen steht: ${f}`, `Zum Ankreuzen gibt es: ${antw}.`, 'Beurteile die Antworten zum Ankreuzen.'), [opt(richtig, true), opt(gut, false, 'klasse-grenze'), opt(sonst)],
      H(n, 'Zu jedem Wert muss genau eine Antwort passen: keine Lücke, keine Überschneidung.', 'Prüfe die Werte an den Grenzen.'), { nachweis: [FREI('Klassen dürfen sich nicht überschneiden und keine Lücke lassen')] }); };
  sechs(D1, 'M', [klassenTabelle('M', 16), grenze('M'), klasseProzent('M'), erhebungsart('M'), antwortklassen('M'), klassenTabelle('M', 18, ['handy', 'ernte', 'bogen'], true)]);

  // E: Einteilung wählen, rückwärts, begründen.
  const einteilung = (n) => () => { const [was, ein, von] = reihum([['Taschengeld im Monat', '€', 10], ['Körpergröße', 'cm', 150], ['Punkte beim Bogenschießen', 'Punkte', 10]]), k = (a, b) => `${a} bis ${b} ${ein}`;
    const gut = [0, 1, 2, 3].map((i) => k(von + 10 * i, von + 10 * i + 9)).join(', '), doppelt = [0, 1, 2, 3].map((i) => k(von + 10 * i, von + 10 * i + 10)).join(', '), luecke = [0, 1, 2, 3].map((i) => k(von + 10 * i, von + 10 * i + 5)).join(', ');
    return auswahl(Z(`Eine Klasse hat 24 Werte zum Thema „${was}“ gesammelt. Sie liegen zwischen ${von} ${ein} und ${von + 38} ${ein}.`, 'Kreuze die passende Einteilung in Klassen an.'), [opt(gut, true), opt(doppelt, false, 'klasse-grenze'), opt(luecke, false, 'klasse-grenze'), opt(`nur eine Klasse: ${k(von, von + 39)}`)],
      H(n, 'Jeder Wert muss in genau eine Klasse passen. Die Klassen sind gleich breit.'), { nachweis: [FREI('Klassen gleich breit, ohne Lücke und ohne Überschneidung')] }); };
  const rueckGesamt = (n) => () => { const m = messung8('groesse', 'taschengeld'), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), g = wahl([20, 25, 40, 50]), a = zz(3, Math.floor(g / 2)), p = (a * 100) / g, i = zz(0, k - 1);
    if (!Number.isInteger(p)) return null;
    return zahl(Z(m.satz, `In der Klasse ${klText(m, kl[i])} liegen ${a} Werte. Das sind ${p} % aller Werte.`, 'Bestimme, wie viele Werte es insgesamt sind.'), g, null, [[(a * p) / 100, 'haeufigkeit-falsche-gesamtzahl'], [a + p, 'sach-falsche-rechnung'], [100 - p, 'sach-frage-verfehlt']],
      H(n, `${p} % sind ${a} Werte. Rechne auf 100 % hoch.`), { nachweis: [ANTEIL(a, g, p, 'prozent')] }); };
  const SCHLAGZEILEN = [
    ['Ein Sportverein fragt auf seiner Internetseite: „Treibst du jeden Tag Sport?“ 80 % antworten mit Ja.', '„80 % aller Jugendlichen treiben jeden Tag Sport.“', 'Auf der Seite vom Sportverein antworten vor allem Sportler.'],
    ['Eine Zeitschrift für Computerspiele fragt ihre Leser: „Spielst du jeden Tag?“ 90 % antworten mit Ja.', '„90 % aller Jugendlichen spielen jeden Tag am Computer.“', 'Die Zeitschrift lesen vor allem Jugendliche, die gern spielen.'],
    ['Der Herold fragt zwölf Ritter am Turnierplatz: „Soll es mehr Turniere geben?“ Alle zwölf sagen Ja.', '„Alle Bewohner der Burg wünschen sich mehr Turniere.“', 'Gefragt wurden nur Ritter, und nur die am Turnierplatz.'],
  ];
  const schlagzeile = (n) => () => { const [lage, zeile, grund] = reihum(SCHLAGZEILEN);
    return auswahl(Z(lage, `Danach heißt es: ${zeile}`, 'Beurteile die Aussage.'), [opt(`Falsch. ${grund}`, true), opt('Stimmt. So viele haben mit Ja geantwortet, also gilt es für alle.', false, 'stichprobe-einseitig'), opt('Stimmt. Eine Umfrage ist immer genauer als eine Schätzung.', false, 'stichprobe-einseitig'), opt('Falsch. Prozente darf man bei Umfragen nie angeben.', false)],
      H(n, 'Prüfe, wer gefragt wurde und für wen die Aussage gelten soll.'), { nachweis: [URTEIL(false), FREI('Einseitige Stichprobe')] }); };
  const heftProzent = (n) => () => { const m = messung8('groesse'), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), l = klassenwerte(m, kl, 20), z = kl.map((x) => zaehle(l, x)), i = zz(1, 2), p = z[i] * 5, grenz = l.filter((v) => v === kl[i][0]).length;
    return zahl(Z(m.satz, `Im Heft: Lege eine Häufigkeitstabelle mit den Klassen ${kl.map((x) => klText(m, x)).join(', ')} an. Schreibe zu jeder Klasse die relative Häufigkeit in Prozent.`, `Gib die relative Häufigkeit der Klasse ${klText(m, kl[i])} in Prozent an.`), p, '%', [[z[i], 'relativ-absolut-verwechselt'], [(z[i] - grenz) * 5, 'klasse-grenze']],
      H(n, 'Zähle zuerst die Werte je Klasse. Bei 20 Werten steht jeder Wert für 5 %.'), { urliste: TW(m, l), nachweis: [KLASSE(TW(m, l), kl[i][0], kl[i][1], z[i], { zwischen: true }), ANTEIL(z[i], 20, p, 'prozent')] }); };
  const haelfteUrteil = (n) => () => { const m = messung8('groesse', 'taschengeld', 'bogen'), [ab, b, k] = KLASSEN8[m.name], kl = klassen(ab, b, k), g = 24, l = klassenwerte(m, kl, g), z = kl.map((x) => zaehle(l, x)), unten = z[0] + z[1], stimmt = unten > g / 2, kn = kind();
    if (unten === g / 2) return null;
    return auswahl(Z(m.satz, `Die Häufigkeitstabelle zeigt ${g} Werte in Klassen.`, `${kn} sagt: „Mehr als die Hälfte der Werte ist kleiner als ${ME(m, kl[2][0])}.“`, 'Beurteile die Aussage.'),
      [opt(`${stimmt ? 'Stimmt' : 'Falsch'}. ${z[0]} + ${z[1]} = ${unten} Werte sind kleiner, die Hälfte sind 12.`, true), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. In der Klasse ${klText(m, kl[z.indexOf(Math.max(...z))])} liegen die meisten Werte.`, false), opt('Das kann man nicht sagen. In Klassen sieht man die genauen Werte nicht.', false), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. Es gibt genauso viele Klassen darüber wie darunter.`, false)],
      H(n, 'Addiere die Anzahlen aller Klassen unter der Grenze. Vergleiche mit der Hälfte der Gesamtzahl.'), { daten: daten(['Klasse', 'Anzahl'], kl.map((x, j) => [klText(m, x), z[j]])), nachweis: [`${z[0]} + ${z[1]} = ${unten}`, URTEIL(stimmt)] }); };
  sechs(D1, 'E', [klassenTabelle('E', 24, ['groesse', 'taschengeld', 'bogen']), einteilung('E'), rueckGesamt('E'), schlagzeile('E'), heftProzent('E'), haelfteUrteil('E')]);

  // ================= D2: Kenngrößen =================
  const minMaxSpann = (n, namen, anzahl) => () => { const m = messung8(...namen), l = werte8(m, anzahl), nm = namen8(m, anzahl), mx = Math.max(...l), mn = Math.min(...l);
    return luecken(Z(m.satz, 'Bestimme Minimum, Maximum und Spannweite.', `Minimum: {{a}} ${m.einheit}`, `Maximum: {{b}} ${m.einheit}`, `Spannweite: {{c}} ${m.einheit}`),
      { a: [LW(m, mn), [[LW(m, mx), 'extrem-verwechselt']], st(m)], b: [LW(m, mx), [[LW(m, mn), 'extrem-verwechselt']], st(m)], c: [LW(m, mx - mn), [[LW(m, mx), 'spannweite-groesster-wert'], [LW(m, mx + mn), 'unterschied-addiert']], st(m)] },
      H(n, 'Das Minimum ist der kleinste Wert, das Maximum der größte. Die Spannweite ist Maximum minus Minimum.', 'Bei 4, 9 und 2: Minimum 2, Maximum 9, Spannweite 7.', 'Suche zuerst den kleinsten und den größten Wert.'), { daten: tab(m, nm, l), nachweis: [KENN('minimum', TW(m, l), wt(m, mn), { luecke: 'a' }), KENN('maximum', TW(m, l), wt(m, mx), { luecke: 'b' }), KENN('spannweite', TW(m, l), wt(m, mx - mn), { luecke: 'c' })] }); };
  const spann = (n, namen, anzahl) => () => { const m = messung8(...namen), l = werte8(m, anzahl), nm = namen8(m, anzahl), mx = Math.max(...l), mn = Math.min(...l);
    return zahl(Z(m.satz, 'Bestimme die Spannweite.'), LW(m, mx - mn), m.einheit, [[LW(m, mx), 'spannweite-groesster-wert'], [LW(m, mx + mn), 'unterschied-addiert']],
      H(n, 'Spannweite = Maximum − Minimum.', 'Bei 4, 9 und 2: 9 − 2 = 7.', 'Suche zuerst den größten und den kleinsten Wert.'), { daten: tab(m, nm, l), nachweis: [KENN('spannweite', TW(m, l), wt(m, mx - mn))] }, st(m)); };
  const mittelwert = (n, namen, anzahl, rund = false) => () => { const m = messung8(...namen), l = werte8(m, anzahl, { summeTeilbar: !rund }), nm = namen8(m, anzahl), s = summe(l), genau = LW(m, s) / anzahl, v = rund ? Math.round(genau * 10) / 10 : genau;
    if (rund && Math.abs(v - genau) < 1e-9) return null;
    return zahl(Z(m.satz, rund ? 'Berechne den Mittelwert. Runde auf eine Stelle nach dem Komma.' : 'Berechne den Mittelwert.'), v, m.einheit, [[LW(m, sortiert(l)[Math.floor(anzahl / 2)]), 'mittelwert-mitte'], [Math.round((LW(m, s) / (anzahl - 1)) * 10) / 10, 'mittelwert-falsche-anzahl'], [LW(m, s), 'sach-schritt-vergessen']],
      H(n, 'Addiere alle Werte. Teile die Summe durch die Anzahl der Werte.', 'Bei 2, 4 und 6: 12 : 3 = 4.', `Es sind ${anzahl} Werte.`), { daten: tab(m, nm, l), nachweis: [KENN('mittelwert', TW(m, l), dz(v, 2), rund ? { gerundet: 1 } : {})] }, 2); };
  const summeMittel = (n, namen, anzahl) => () => { const m = messung8(...namen), l = werte8(m, anzahl, { summeTeilbar: true }), nm = namen8(m, anzahl), s = summe(l);
    return luecken(Z(m.satz, 'Berechne den Mittelwert in zwei Schritten.', `Summe: {{a}} ${m.einheit}`, `Mittelwert: {{b}} ${m.einheit}`), { a: [LW(m, s), [], 2], b: [LW(m, s / anzahl), [[LW(m, sortiert(l)[Math.floor(anzahl / 2)]), 'mittelwert-mitte']], 2] },
      H(n, 'Erst alle Werte addieren, dann durch die Anzahl teilen.', 'Bei 2, 4 und 6: Summe 12, Mittelwert 12 : 3 = 4.', `Es sind ${anzahl} Werte.`), { daten: tab(m, nm, l), nachweis: [KENN('summe', TW(m, l), wt(m, s), { luecke: 'a' }), KENN('mittelwert', TW(m, l), dz(LW(m, s / anzahl), 2), { luecke: 'b' })] }); };
  const zentralGeordnet = (n, namen, anzahl) => () => { const m = messung8(...namen), l = sortiert(werte8(m, anzahl)), z = zentral(l);
    return zahl(Z(m.satz, `Die ${anzahl} Werte stehen schon geordnet in einer Reihe (in ${m.einheit}).`, 'Bestimme den Zentralwert.'), LW(m, z), m.einheit, [[LW(m, l[(anzahl - 1) / 2 - 1]), 'liste-verzaehlt'], [LW(m, l[(anzahl - 1) / 2 + 1]), 'liste-verzaehlt'], [Math.round(LW(m, summe(l)) / anzahl), 'mittelwert-mitte']],
      H(n, 'Der Zentralwert ist der Wert in der Mitte der geordneten Reihe.', 'Bei 2, 5, 7 steht die 5 in der Mitte.', `Links und rechts vom Zentralwert stehen je ${(anzahl - 1) / 2} Werte.`), { bild: rang(TW(m, l)), nachweis: [KENN('zentralwert', TW(m, l), wt(m, z))] }, st(m)); };
  sechs(D2, 'F', [minMaxSpann('F', GANZ8, 6), mittelwert('F', ['taschengeld', 'bogen', 'lanze', 'temperatur'], 4), zentralGeordnet('F', GANZ8, 7), spann('F', GANZ8, 7), summeMittel('F', ['taschengeld', 'bogen', 'temperatur', 'ernte'], 5), zentralGeordnet('F', GANZ8, 5)]);

  // G: Modalwert.
  const modal = (n, anzahl) => () => { const z = zaehlwert(), paare = haeufigkeiten(z, 4, anzahl), l = mische(liste(paare)), [mw, mn] = paare.find(([, a]) => a === Math.max(...paare.map((p) => p[1])));
    return zahl(Z(z.satz, 'Bestimme den Modalwert.'), mw, null, [[mn, 'modalwert-haeufigkeit'], [Math.max(...l), 'extrem-verwechselt'], [zentral(l), 'mittelwert-mitte']].filter(([w]) => Number.isInteger(w)),
      H(n, 'Der Modalwert ist der Wert, der am häufigsten vorkommt.', 'Bei 3, 4, 3, 5, 3 ist der Modalwert 3.', 'Zähle, wie oft jede Zahl vorkommt.'), { urliste: l.map(String), nachweis: [KENN('modalwert', l.map(String), String(mw))] }); };
  const dreiKenn = (n) => () => { const m = messung8('taschengeld', 'lanze', 'bogen', 'temperatur'), nm = namen8(m, 7), l = werte8(m, 7, { verschieden: false, summeTeilbar: true, passt: (x) => modalwert(x) != null && new Set(x).size >= 5 && new Set([modalwert(x), zentral(x), summe(x) / 7]).size === 3 }), mw = summe(l) / 7, z = zentral(l), mo = modalwert(l);
    return luecken(Z(m.satz, 'Bestimme Mittelwert, Zentralwert und Modalwert.', `Mittelwert: {{a}} ${m.einheit}`, `Zentralwert: {{b}} ${m.einheit}`, `Modalwert: {{c}} ${m.einheit}`), { a: [mw, [[z, 'mittelwert-mitte']]], b: [z, [[l[3], 'zentralwert-unsortiert'], [mw, 'mittelwert-mitte']]], c: [mo, [[l.filter((x) => x === mo).length, 'modalwert-haeufigkeit']]] },
      H(n, 'Mittelwert: Summe geteilt durch Anzahl. Zentralwert: Mitte der Rangliste. Modalwert: der häufigste Wert.', 'Bei 2, 3, 3, 4, 8: Mittelwert 4, Zentralwert 3, Modalwert 3.', 'Schreibe zuerst die Rangliste auf.'), { daten: tab(m, nm, l), nachweis: [KENN('mittelwert', TW(m, l), String(mw), { luecke: 'a' }), KENN('zentralwert', TW(m, l), String(z), { luecke: 'b' }), KENN('modalwert', TW(m, l), String(mo), { luecke: 'c' })] }); };
  const zweiMittel = (n) => () => { const m = messung8('taschengeld', 'bogen', 'handy'), a = werte8(m, 5, { summeTeilbar: true }), b = werte8(m, 5, { summeTeilbar: true }), ma = summe(a) / 5, mb = summe(b) / 5, [ga, gb] = m.name === 'bogen' ? ['Gruppe Rot', 'Gruppe Blau'] : mische(['8a', '8b', '8c']).slice(0, 2);
    if (ma === mb) return null;
    return zahl(Z(m.satz, 'Die Tabelle zeigt Werte aus zwei Gruppen.', `Bestimme, um wie viel ${m.einheit} sich die Mittelwerte der beiden Gruppen unterscheiden.`), Math.abs(ma - mb), m.einheit, [[Math.abs(Math.max(...a) - Math.max(...b)), 'sach-frage-verfehlt'], [ma + mb, 'unterschied-addiert'], [Math.max(ma, mb), 'sach-schritt-vergessen']],
      H(n, 'Berechne zuerst für jede Gruppe den Mittelwert. Ziehe dann den kleineren vom größeren ab.', 'Mittelwerte 12 und 9: 12 − 9 = 3.', `${ga}: Rechne ${a.join(' + ')} und teile durch 5.`), { daten: { kopf: ['', ga, gb], zeilen: [0, 1, 2, 3, 4].map((i) => [`${i + 1}. Wert`, String(a[i]), String(b[i])]) }, nachweis: [KENN('mittelwert', a.map(String), String(ma), { zwischen: true }), KENN('mittelwert', b.map(String), String(mb), { zwischen: true }), `${Math.max(ma, mb)} − ${Math.min(ma, mb)} = ${Math.abs(ma - mb)}`] }); };
  const modalUrteil = (n) => () => { const z = zaehlwert(), paare = haeufigkeiten(z, 4, 14), l = mische(liste(paare)), [mw, mn] = paare.find(([, a]) => a === Math.max(...paare.map((p) => p[1]))), kn = kind();
    if (mn === mw || paare.some(([w]) => w === mn)) return null;
    return auswahl(Z(z.satz, `${kn} sagt: „Der Modalwert ist ${mn}.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${mn} ist die Anzahl. Der Modalwert ist ${mw}.`, true), opt(`Stimmt. Ein Wert kommt ${mn}-mal vor, öfter als jeder andere.`, false, 'modalwert-haeufigkeit'), opt(`Falsch. Der Modalwert ist der größte Wert, also ${Math.max(...l)}.`, false, 'extrem-verwechselt')],
      H(n, 'Der Modalwert ist der Wert selbst, nicht wie oft er vorkommt.', 'Bei 3, 4, 3, 5, 3 kommt die 3 dreimal vor. Der Modalwert ist 3.', 'Zähle, wie oft jede Zahl vorkommt.'), { urliste: l.map(String), nachweis: [KENN('modalwert', l.map(String), String(mw)), URTEIL(false)] }); };
  const WAHL = [
    ['Ein Schuhladen bestellt neue Schuhe.\nEr sucht die häufigste Schuhgröße.', 'den Modalwert', 'den Mittelwert', 'die Spannweite'],
    ['Eine Trainerin vergleicht den weitesten und den kürzesten Sprung ihrer Gruppe.', 'die Spannweite', 'den Modalwert', 'den Mittelwert'],
    ['Der Burgvogt verteilt das Korn in Gedanken gleichmäßig auf alle Felder.', 'den Mittelwert', 'den Modalwert', 'die Spannweite'],
  ];
  const kenngroesseWahl = (n) => () => { const [lage, richtig, f1, f2] = reihum(WAHL);
    return auswahl(Z(lage, 'Kreuze die passende Kenngröße an.'), [opt(richtig, true), opt(f1), opt(f2)],
      H(n, 'Modalwert: der häufigste Wert. Mittelwert: alles gleich verteilt. Spannweite: Abstand vom kleinsten zum größten Wert.', 'Für „am häufigsten“ passt der Modalwert.', 'Überlege, wonach genau gefragt ist.'), { nachweis: [FREI('Passende Kenngröße zur Frage')] }); };
  sechs(D2, 'G', [modal('G', 13), dreiKenn('G'), zweiMittel('G'), spann('G', ZEHNTEL8, 7), modalUrteil('G'), kenngroesseWahl('G')]);

  // M: runden, gerade Anzahl, Häufigkeitstabelle.
  const zentralwert = (n, namen, anzahl) => () => { const m = messung8(...namen), l = werte8(m, anzahl), nm = namen8(m, anzahl), z = zentral(l), s = sortiert(l);
    if (s[anzahl / 2 - 1] + 1 >= s[anzahl / 2]) return null;
    return zahl(Z(m.satz, 'Bestimme den Zentralwert.'), LW(m, z), m.einheit, [[LW(m, (l[anzahl / 2 - 1] + l[anzahl / 2]) / 2), 'zentralwert-unsortiert'], [LW(m, s[anzahl / 2 - 1]), 'zentralwert-unsortiert'], [LW(m, s[anzahl / 2]), 'zentralwert-unsortiert']],
      H(n, 'Ordne die Werte. Bei gerader Anzahl ist der Zentralwert der Mittelwert der zwei mittleren Werte.', `Die zwei mittleren Werte der Rangliste sind ${wt(m, s[anzahl / 2 - 1])} und ${wt(m, s[anzahl / 2])}.`), { daten: tab(m, nm, l), nachweis: [KENN('zentralwert', TW(m, l), dz(LW(m, z), 2))] }, 2); };
  const neuerMittelwert = (n) => () => { const m = messung8('taschengeld', 'bogen', 'handy', 'ernte'), l = werte8(m, 5, { summeTeilbar: true }), nm = namen8(m, 6), neu = Math.max(...l) + zz(4, 12), l2 = [...l, neu], genau = summe(l2) / 6, v = Math.round(genau * 10) / 10, alt = summe(l) / 5;
    if (Math.abs(v - genau) < 1e-9) return null;
    return zahl(Z(m.satz, `Der Mittelwert der fünf Werte ist ${alt} ${m.einheit}.`, `Ein sechster Wert kommt dazu: ${ME(m, neu)}.`, 'Berechne den neuen Mittelwert. Runde auf eine Stelle nach dem Komma.'), v, m.einheit, [[Math.round((summe(l2) / 5) * 10) / 10, 'mittelwert-falsche-anzahl'], [Math.round(((alt + neu) / 2) * 10) / 10, 'mittelwert-falsche-anzahl'], [alt, 'sach-schritt-vergessen']],
      H(n, 'Rechne die neue Summe aus allen sechs Werten und teile durch 6.', `Die alte Summe ist ${alt} · 5 = ${summe(l)}.`), { daten: tab(m, nm, l), nachweis: [KENN('mittelwert', l2.map(String), dz(v, 1), { gerundet: 1 })] }, 2); };
  const tabModal = (n) => () => { const z = zaehlwert(), paare = haeufigkeiten(z, 5, 20), l = liste(paare), [mw, mn] = paare.find(([, a]) => a === Math.max(...paare.map((p) => p[1]))), sp = paare.at(-1)[0] - paare[0][0];
    return luecken(Z(z.satz, 'Die Häufigkeitstabelle zeigt das Ergebnis.', 'Bestimme Modalwert und Spannweite.', 'Modalwert: {{a}}', 'Spannweite: {{b}}'), { a: [mw, [[mn, 'modalwert-haeufigkeit']]], b: [sp, [[paare.at(-1)[0], 'spannweite-groesster-wert'], [Math.max(...paare.map((p) => p[1])) - Math.min(...paare.map((p) => p[1])), 'modalwert-haeufigkeit']]] },
      H(n, 'Die Werte stehen in der linken Spalte, rechts steht, wie oft sie vorkommen.', 'Der Modalwert ist der Wert mit der größten Anzahl.'), { daten: daten(z.kopf, paare), nachweis: [HAEUFIG('modalwert', paare, mw, { luecke: 'a' }), HAEUFIG('spannweite', paare, sp, { luecke: 'b' })] }); };
  const tabMittel = (n, anzahl, rund = false) => () => { const z = zaehlwert('tore', 'geschwister', 'treffer'), paare = haeufigkeiten(z, rund ? 5 : 4, anzahl, (p) => (summe(p.map(([w, a]) => w * a)) % anzahl === 0) !== rund && (!rund || (summe(p.map(([w, a]) => w * a)) * 10) % anzahl !== 0)), s = summe(paare.map(([w, a]) => w * a)), v = rund ? Math.round((s / anzahl) * 10) / 10 : s / anzahl;
    return zahl(Z(z.satz, 'Die Häufigkeitstabelle zeigt das Ergebnis.', rund ? 'Berechne den Mittelwert. Runde auf eine Stelle nach dem Komma.' : 'Berechne den Mittelwert.'), v, null, [[Math.round((summe(paare.map((p) => p[0])) / paare.length) * 10) / 10, 'mittelwert-falsche-anzahl'], [Math.round((s / paare.length) * 10) / 10, 'mittelwert-falsche-anzahl'], [s, 'sach-schritt-vergessen']],
      H(n, 'Jeder Wert zählt so oft, wie er vorkommt: Multipliziere Wert und Anzahl, addiere und teile durch die Gesamtzahl.', `Es sind zusammen ${anzahl} Werte.`), { daten: daten(z.kopf, paare), nachweis: [HAEUFIG('mittelwert', paare, dz(v, 1), rund ? { gerundet: 1 } : {})] }, 2); };
  const wahlMitGrund = (n, wort) => () => { const m = messung8('taschengeld'), l = [...werte8(m, 6, { von: 12, bis: 24 }), zz(90, 120)], nm = namen8(m, 7), z = zentral(l), mw = Math.round((summe(l) / 7) * 10) / 10;
    return auswahl(Z(m.satz, `Der Mittelwert ist gerundet ${dz(mw, 1)} €, der Zentralwert ist ${z} €.`, 'Kreuze an, welche Kenngröße das Taschengeld der meisten besser beschreibt, und begründe.'),
      [opt(`Der Zentralwert. ${wort === 'Ausreißer' ? 'Der Ausreißer' : 'Ein einzelner sehr großer Wert'} zieht den Mittelwert nach oben.`, true), opt('Der Mittelwert. Er rechnet mit allen Werten und ist deshalb immer genauer.', false), opt('Beide gleich gut. Sie kommen aus denselben Daten und sagen dasselbe.', false), opt(`Das Maximum mit ${Math.max(...l)} €. Es ist der wichtigste Wert der Tabelle.`, false, 'extrem-verwechselt')],
      H(n, 'Vergleiche die Kenngrößen mit den Werten der Tabelle: Welche liegt dort, wo die meisten Werte liegen?', 'Suche den Wert, der weit weg von allen anderen liegt.'), { daten: tab(m, nm, l), nachweis: [KENN('zentralwert', l.map(String), String(z), { zwischen: true }), KENN('mittelwert', l.map(String), dz(mw, 1), { gerundet: 1, zwischen: true }), FREI('Zentralwert bei einem sehr großen Einzelwert')] }); };
  sechs(D2, 'M', [mittelwert('M', ['groesse', 'handy', 'ernte', 'bogen'], 7, true), zentralwert('M', ZEHNTEL8, 8), neuerMittelwert('M'), tabModal('M'), tabMittel('M', 20), wahlMitGrund('M', 'Wert')]);

  // E: Ausreißer, rückwärts, erfinden.
  const rueckwaerts = (n) => () => { const m = messung8('bogen', 'taschengeld', 'ernte', 'handy'), l = werte8(m, 6, { summeTeilbar: true }), nm = namen8(m, 6), mw = summe(l) / 6, i = zz(0, 5), rest = summe(l) - l[i];
    return zahl(Z(m.satz, `Ein Wert in der Tabelle fehlt. Der Mittelwert der sechs Werte ist ${ME(m, mw)}.`, 'Berechne den fehlenden Wert.'), l[i], m.einheit, [[mw, 'mittelwert-mitte'], [6 * mw, 'sach-schritt-vergessen'], [Math.round(rest / 5), 'mittelwert-falsche-anzahl']],
      H(n, 'Mittelwert mal Anzahl ergibt die Summe aller Werte.'), { daten: { kopf: m.kopf, zeilen: l.map((v, j) => [nm[j], j === i ? '?' : String(v)]) }, nachweis: [`${mw} · 6 = ${6 * mw}`, `${6 * mw} − ${rest} = ${l[i]}`] }); };
  const ohneAusreisser = (n) => () => { const m = messung8('handy', 'bogen', 'ernte'), l = werte8(m, 5, { summeTeilbar: true }), nm = namen8(m, 6), aus = wahl([1, 2, 3]), mw = summe(l) / 5, mit = [...l];
    mit.splice(zz(0, 5), 0, aus);
    if (!Number.isInteger((summe(mit) * 10) / 6)) return null;
    return zahl(Z(m.satz, `Der Wert ${ME(m, aus)} ist ein Ausreißer: Hier wurde falsch aufgeschrieben.`, 'Berechne den Mittelwert ohne den Ausreißer.'), mw, m.einheit, [[Math.round((summe(mit) / 6) * 10) / 10, 'sach-schritt-vergessen'], [Math.round((summe(l) / 6) * 10) / 10, 'mittelwert-falsche-anzahl'], [zentral(l), 'mittelwert-mitte']],
      H(n, 'Streiche den Ausreißer. Rechne dann mit den übrigen Werten und ihrer Anzahl.'), { daten: tab(m, nm, mit), nachweis: [KENN('mittelwert', l.map(String), String(mw))] }, 2); };
  const erfinden = (n) => () => { const mo = zz(3, 7), z = mo + zz(2, 4), b = [mo, mo, z, z + zz(1, 2), z + zz(3, 5)];
    return datensatz(Z(`Finde fünf natürliche Zahlen mit dem Modalwert ${mo} und dem Zentralwert ${z}.`, 'Trage sie ein.'), 5, { modalwert: mo, zentralwert: z }, b, H(n, `Die Zahl ${mo} muss öfter vorkommen als jede andere. In der Mitte der Rangliste steht ${z}.`),
      { nachweis: [FREI('Jeder Datensatz mit den verlangten Kenngrößen ist richtig'), KENN('modalwert', b.map(String), String(mo), { beispiel: true }), KENN('zentralwert', b.map(String), String(z), { beispiel: true })] }, 0, 50); };
  const AUSSAGEN = [
    ['Der Modalwert kommt immer unter den Werten vor.', true, 'Er ist einer der Werte, nämlich der häufigste.', 'Bei 2 und 4 liegt er dazwischen bei 3.'],
    ['Der Mittelwert kommt immer unter den Werten vor.', false, 'Bei den Werten 2 und 4 ist der Mittelwert 3.', 'Er wird aus den Werten berechnet.'],
    ['Mittelwert und Zentralwert sind immer gleich groß.', false, 'Bei 1, 2 und 9 ist der Zentralwert 2, der Mittelwert aber 4.', 'Beide beschreiben die Mitte der Daten.'],
    ['Ein Ausreißer nach oben ändert den Zentralwert stärker als den Mittelwert.', false, 'Er zieht den Mittelwert stark nach oben, der Zentralwert bleibt fast gleich.', 'Der Zentralwert hängt am größten Wert.'],
  ];
  const aussage = (n) => () => { const [text, stimmt, grund, falschGrund] = reihum(AUSSAGEN), kn = kind();
    return auswahl(Z(`${kn} sagt: „${text}“`, 'Beurteile die Aussage.'), [opt(`${stimmt ? 'Stimmt' : 'Falsch'}. ${grund}`, true), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. ${falschGrund}`, false), opt('Das hängt davon ab, wie viele Werte es sind.', false)],
      H(n, 'Probiere die Aussage mit eigenen Zahlen aus. Ein Gegenbeispiel genügt, um sie zu widerlegen.'), { nachweis: [URTEIL(stimmt), FREI('Allgemeine Aussage über Kenngrößen')] }); };
  sechs(D2, 'E', [tabMittel('E', 25, true), wahlMitGrund('E', 'Ausreißer'), rueckwaerts('E'), erfinden('E'), ohneAusreisser('E'), aussage('E')]);
}
