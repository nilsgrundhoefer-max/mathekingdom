// Abstecher 6.1.X1 „Teiler und Teilbarkeit“ an 1.3 „Brüche kürzen“ (ADR 0045, gebaut in ADR 0073).
// Grundlage ist T00 der Niveauübersicht Klasse 6 (docs/quellen/niveaustufen-klasse-6.md, BP ZVO (3)). Klasse 5 hat keine Teilbarkeitsregeln.
// F: Teiler mit dem Einmaleins und am Bild (Plättchen in Reihen). G: Regeln für 2, 3, 5 und 10, Teiler, einfache Primzahlen.
// M: Regel für 9, Primfaktorzerlegung, kgV. E: Regel für 6, Regeln begründen und kombinieren.
// Stolperstein der Übersicht: „Teiler“ und „Vielfache“ werden verwechselt (teiler-vielfache-verwechselt).
// Die Aufgaben sind fest. Der Abstecher ist freiwillig und wird wie Klasse 5 Kapitel 4 geprüft, nicht als Bruchkapitel.

import { sechs, auswahl, zahl, luecken, opt, fehlerliste, h1, h2, h3, Z, GT } from '../werkzeug.mjs';
import { B } from './6-1-brueche.mjs';

const R1 = '6.1.X1-R1';
// Plättchen in r Reihen zu je s.
const reihen = (r, s) => B.gitter(GT(s + 2, r + 2, { zellen: Array.from({ length: r * s }, (_, i) => [1 + (i % s), 1 + Math.floor(i / s)]) }));
const fvTeiler = (x, z) => (x > z ? 'teiler-vielfache-verwechselt' : 'teilbar-regel-verwechselt');
// Antworten sind Zahlen; richtig ist, was die Eigenschaft erfüllt. Der Prüfer stuft jede Antwort selbst ein.
const teilerVon = (text, z, zahlen, hilfen, extra = {}) => auswahl(text, zahlen.map((x) => opt(String(x), z % x === 0, z % x === 0 ? undefined : fvTeiler(x, z))), hilfen,
  { mehrfach: true, ...extra, nachweis: [{ art: 'zahlenwahl', eigenschaft: 'teilt', zahl: z, gilt: true }, ...(extra.nachweis ?? [])] });
const vielfacheVon = (text, d, zahlen, hilfen, extra = {}) => auswahl(text, zahlen.map((x) => opt(String(x), x % d === 0, x % d === 0 ? undefined : 'teilbar-regel-verwechselt')), hilfen,
  { mehrfach: true, ...extra, nachweis: [{ art: 'zahlenwahl', eigenschaft: 'vielfaches', durch: d, gilt: true }, ...(extra.nachweis ?? [])] });

export function teilbarkeit() {
  sechs(R1, 'F', [
    () => zahl(Z('12 Plättchen liegen in Reihen.', 'In jeder Reihe liegen 4 Plättchen.', 'Gib an, wie viele Reihen es sind.'), 3, fehlerliste(3, [[4, 'teiler-vielfache-verwechselt'], [48, 'teiler-vielfache-verwechselt']]),
      h3('Zähle die Reihen im Bild.', '8 Plättchen, je 4 in einer Reihe: Das sind 2 Reihen.', 'Rechne 12 : 4.'), { bild: reihen(3, 4), nachweis: ['12 : 4 = 3'] }),
    () => zahl(Z('18 Plättchen liegen in 3 Reihen.', 'Jede Reihe ist gleich lang.', 'Gib an, wie viele Plättchen in einer Reihe liegen.'), 6, fehlerliste(6, [[3, 'teiler-vielfache-verwechselt'], [54, 'teiler-vielfache-verwechselt']]),
      h3('Zähle die Plättchen in einer Reihe.', '10 Plättchen in 2 Reihen: In jeder Reihe liegen 5.', 'Rechne 18 : 3.'), { bild: reihen(3, 6), nachweis: ['18 : 3 = 6'] }),
    () => teilerVon(Z('15 Plättchen sollen in gleich lange Reihen.', 'Es bleibt kein Plättchen übrig.', 'Kreuze die passende Reihenlänge an.'), 15, [5, 4, 2],
      h3('Rechne 15 geteilt durch die Reihenlänge. Bleibt ein Rest, passt sie nicht.', '15 : 3 = 5. Reihen mit 3 Plättchen passen.', 'Rechne 15 : 5, 15 : 4 und 15 : 2.'), { mehrfach: false, bild: reihen(3, 5), nachweis: ['15 : 5 = 3'] }),
    () => teilerVon(Z('20 Plättchen sollen in gleich lange Reihen.', 'Es bleibt kein Plättchen übrig.', 'Kreuze alle passenden Reihenlängen an.'), 20, [4, 5, 3, 6],
      h3('Rechne 20 geteilt durch die Reihenlänge. Bleibt ein Rest, passt sie nicht.', '20 : 2 = 10. Reihen mit 2 Plättchen passen.', 'Rechne 20 : 4, 20 : 5, 20 : 3 und 20 : 6.'), { bild: reihen(4, 5), nachweis: ['20 : 4 = 5', '20 : 5 = 4'] }),
    () => teilerVon(Z('Im Bild liegen 15 Plättchen in 3 Reihen zu 5.', 'Kreuze alle Teiler von 15 an.'), 15, [1, 3, 5, 4],
      h3('Ein Teiler geht ohne Rest in die Zahl.', '2 ist ein Teiler von 8, denn 8 : 2 = 4.', 'Rechne 15 : 1, 15 : 3, 15 : 5 und 15 : 4.'), { bild: reihen(3, 5), nachweis: ['15 : 3 = 5', '15 : 5 = 3', '15 : 1 = 15'] }),
    () => zahl(Z('24 Stühle stehen in 4 gleich langen Reihen.', 'Gib an, wie viele Stühle in einer Reihe stehen.'), 6, fehlerliste(6, [[4, 'teiler-vielfache-verwechselt'], [96, 'teiler-vielfache-verwechselt'], [20, 'sub-addiert']]),
      h3('Verteile die Stühle gerecht auf 4 Reihen.', '12 Stühle in 4 Reihen: In jeder Reihe stehen 3.', 'Rechne 24 : 4.'), { bild: reihen(4, 6), nachweis: ['24 : 4 = 6'] }),
  ]);
  const hRegel = h3('Durch 2: Die letzte Ziffer ist gerade. Durch 5: Die letzte Ziffer ist 0 oder 5. Durch 10: Die letzte Ziffer ist 0. Durch 3: Die Quersumme ist durch 3 teilbar.', '135: Die Quersumme ist 1 + 3 + 5 = 9. 9 ist durch 3 teilbar. Also ist 135 durch 3 teilbar.', 'Prüfe jede Regel einzeln.');
  sechs(R1, 'G', [
    () => teilerVon(Z('Prüfe die Zahl 135 mit den Teilbarkeitsregeln.', 'Kreuze alle passenden Teiler an.'), 135, [2, 3, 5, 10], hRegel, { nachweis: ['135 : 3 = 45', '135 : 5 = 27'] }),
    () => teilerVon(Z('Prüfe die Zahl 240 mit den Teilbarkeitsregeln.', 'Kreuze alle passenden Teiler an.'), 240, [2, 3, 5, 7], hRegel, { nachweis: ['240 : 2 = 120', '240 : 3 = 80', '240 : 5 = 48'] }),
    () => teilerVon(Z('Im Bild liegen 18 Plättchen in 3 Reihen.', 'Kreuze alle Teiler von 18 an.'), 18, [2, 4, 6, 9],
      h3('Suche Paare: 1 · 18, 2 · 9, 3 · 6.', 'Die Teiler von 10 sind 1, 2, 5 und 10.', 'Rechne 18 : 2, 18 : 4, 18 : 6 und 18 : 9.'), { bild: reihen(3, 6), nachweis: ['18 : 2 = 9', '18 : 6 = 3', '18 : 9 = 2'] }),
    () => zahl(Z('Die Zahl 4527 hat die Ziffern 4, 5, 2 und 7.', 'Die Quersumme hilft beim Test auf Teilbarkeit durch 3.', 'Berechne die Quersumme von 4527.'), 18, fehlerliste(18, [[27, 'teilbar-regel-verwechselt'], [7, 'teilbar-regel-verwechselt']]),
      h3('Die Quersumme ist die Summe aller Ziffern.', 'Die Quersumme von 312 ist 3 + 1 + 2 = 6.', 'Rechne 4 + 5 + 2 + 7.'), { nachweis: ['4 + 5 + 2 + 7 = 18', '4527 : 3 = 1509'] }),
    () => auswahl(Z('Eine Primzahl hat genau zwei Teiler: 1 und sich selbst.', 'Kreuze alle Primzahlen an.'), [opt('2', true), opt('7', true), opt('1', false, 'eins-ist-primzahl'), opt('9', false, 'teilbar-regel-verwechselt')],
      h3('Suche zu jeder Zahl alle Teiler.', '5 ist eine Primzahl. Die Teiler von 5 sind nur 1 und 5.', 'Die 9 hat die Teiler 1, 3 und 9.'), { mehrfach: true, bild: reihen(3, 3), nachweis: [{ art: 'zahlenwahl', eigenschaft: 'prim', gilt: true }] }),
    () => teilerVon(Z('Lea sucht Teiler von 30.', 'Kreuze alle Teiler von 30 an.'), 30, [3, 6, 8, 60],
      h3('Ein Teiler ist nie größer als die Zahl selbst.', '6 ist ein Teiler von 30, denn 30 : 6 = 5.', 'Rechne 30 geteilt durch jede Zahl.'), { bild: reihen(5, 6), nachweis: ['30 : 3 = 10', '30 : 6 = 5'] }),
  ]);
  const hM = (bsp) => h2('Eine Primfaktorzerlegung schreibt eine Zahl als Produkt von Primzahlen.', `Zerlege Schritt für Schritt, zum Beispiel ${bsp}.`);
  sechs(R1, 'M', [
    () => vielfacheVon('Kreuze alle Zahlen an, die durch 9 teilbar sind.', 9, [918, 4554, 4321, 8271, 1235], h2('Durch 9: Die Quersumme ist durch 9 teilbar.', 'Die Quersumme von 918 ist 9 + 1 + 8 = 18. 18 ist durch 9 teilbar.'), { nachweis: ['918 : 9 = 102', '4554 : 9 = 506', '8271 : 9 = 919'] }),
    () => luecken(Z('Zerlege 60 in Primfaktoren.', 'Ergänze die fehlenden Zahlen.', '60 = 2 · 2 · {{a}} · {{b}}'), { a: [3, []], b: [5, [{ wert: 15, fehlvorstellung: 'teilbar-regel-verwechselt' }]] }, hM('36 = 2 · 18 = 2 · 2 · 9 = 2 · 2 · 3 · 3'), { nachweis: ['2 · 2 · 3 · 5 = 60'] }),
    () => luecken(Z('Zerlege 84 in Primfaktoren.', 'Ergänze die fehlenden Zahlen.', '84 = 2 · {{a}} · 3 · {{b}}'), { a: [2, []], b: [7, [{ wert: 14, fehlvorstellung: 'teilbar-regel-verwechselt' }]] }, hM('90 = 2 · 45 = 2 · 3 · 15 = 2 · 3 · 3 · 5'), { nachweis: ['2 · 2 · 3 · 7 = 84'] }),
    () => zahl(Z('Die Nenner sind 6 und 8.', 'Bestimme das kleinste gemeinsame Vielfache von 6 und 8.'), 24, fehlerliste(24, [[48, 'kgv-produkt'], [2, 'teiler-vielfache-verwechselt']]),
      h2('Schreibe die Vielfachen von 8 auf: 8, 16, 24 … Welches ist auch ein Vielfaches von 6?', 'Prüfe 8, 16, 24 der Reihe nach.'), { nachweis: ['4 · 6 = 24', '3 · 8 = 24'] }),
    () => zahl('Bestimme das kleinste gemeinsame Vielfache von 12 und 18.', 36, fehlerliste(36, [[216, 'kgv-produkt'], [6, 'teiler-vielfache-verwechselt']]),
      h2('Schreibe die Vielfachen von 18 auf und prüfe, ob sie durch 12 teilbar sind.', '18 ist nicht durch 12 teilbar. 36 ist durch 12 teilbar.'), { nachweis: ['3 · 12 = 36', '2 · 18 = 36'] }),
    () => vielfacheVon(Z('Die Einmaleins-Reihe hilft nicht mehr bei großen Zahlen.', 'Kreuze alle Zahlen an, die durch 3 teilbar sind.'), 3, [1236, 2501, 7413, 5552],
      h2('Durch 3: Die Quersumme ist durch 3 teilbar.', 'Die Quersumme von 1236 ist 1 + 2 + 3 + 6 = 12. 12 ist durch 3 teilbar.'), { nachweis: ['1236 : 3 = 412', '7413 : 3 = 2471'] }),
  ]);
  sechs(R1, 'E', [
    () => vielfacheVon('Kreuze alle Zahlen an, die durch 6 teilbar sind.', 6, [114, 236, 522, 333, 1002, 1040], h1('Durch 6 teilbar ist eine Zahl, wenn sie durch 2 und durch 3 teilbar ist.'), { nachweis: ['114 : 6 = 19', '522 : 6 = 87', '1002 : 6 = 167'] }),
    () => auswahl(Z('Finn sagt: „Jede Zahl, die durch 2 und durch 4 teilbar ist, ist auch durch 8 teilbar.“', 'Beurteile die Aussage.'), [opt('Stimmt nicht. 12 ist durch 2 und durch 4 teilbar, aber nicht durch 8.', true), opt('Stimmt, denn 2 · 4 = 8.', false, 'teilbar-regel-verwechselt'), opt('Stimmt nur für gerade Zahlen.', false, 'teilbar-regel-verwechselt')],
      h1('Suche ein Gegenbeispiel unter den Vielfachen von 4.'), { nachweis: [{ art: 'urteil', stimmt: false, behauptung: '12 : 8 = 1,5' }, '12 : 4 = 3', '12 : 2 = 6', '2 · 4 = 8'] }),
    () => zahl('Bestimme die kleinste Zahl über 100, die durch 6 und durch 9 teilbar ist.', 108, fehlerliste(108, [[102, 'teilbar-regel-verwechselt'], [154, 'kgv-produkt']]),
      h1('Eine Zahl, die durch 6 und 9 teilbar ist, ist ein Vielfaches des kgV von 6 und 9.'), { nachweis: [{ art: 'grenzVielfaches', durch: 18, grenze: 100, zahl: 108 }, '2 · 9 = 18', '3 · 6 = 18', '6 · 18 = 108'] }),
    () => vielfacheVon(Z('In der Zahl 4▢2 fehlt eine Ziffer.', 'Kreuze alle Zahlen an, die du so bilden kannst und die durch 6 teilbar sind.'), 6, [402, 412, 432, 452, 462, 492],
      h1('4▢2 ist gerade. Es bleibt die Regel für 3: Die Quersumme muss durch 3 teilbar sein.'), { nachweis: ['4 + 2 = 6', '402 : 6 = 67', '432 : 6 = 72', '462 : 6 = 77', '492 : 6 = 82'] }),
    () => auswahl(Z('Mia sagt: „Ist die Quersumme einer Zahl durch 9 teilbar, dann ist die Zahl auch durch 3 teilbar.“', 'Beurteile die Aussage.'), [opt('Stimmt. Eine Zahl, die durch 9 teilbar ist, ist auch durch 3 teilbar, denn 9 = 3 · 3.', true), opt('Stimmt nicht. Für 3 gilt eine andere Regel.', false, 'teilbar-regel-verwechselt'), opt('Stimmt nur, wenn die letzte Ziffer 3 ist.', false, 'teilbar-regel-verwechselt')],
      h1('Vergleiche die Regeln für 3 und für 9.'), { nachweis: [{ art: 'urteil', stimmt: true, behauptung: '9 : 3 = 3' }, '3 · 3 = 9'] }),
    () => zahl(Z('Zwei Busse fahren gleichzeitig ab.', 'Bus A fährt alle 12 Minuten, Bus B alle 18 Minuten.', 'Berechne, nach wie vielen Minuten beide wieder gleichzeitig abfahren.'), 36, fehlerliste(36, [[216, 'kgv-produkt'], [6, 'teiler-vielfache-verwechselt'], [30, 'sub-addiert']]),
      h1('Gesucht ist das kleinste gemeinsame Vielfache von 12 und 18.'), { einheit: 'min', nachweis: ['3 · 12 = 36', '2 · 18 = 36'] }),
  ]);
}
