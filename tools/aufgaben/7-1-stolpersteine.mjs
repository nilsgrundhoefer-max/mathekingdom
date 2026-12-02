// Stolpersteine aus der Niveauübersicht Klasse 7, Kapitel K01 (ADR 0073): feste Aufgaben, die je einen Platz in 7.1.4-S2,
// 7.1.5-R2 und 7.1.7-D2 ersetzen (je eine auf M und eine auf E).
// - Rechengesetze werden auf Subtraktion und Division übertragen („beim Minus darf ich tauschen“).
// - Bei Kontoaufgaben wird „abheben“ nicht in eine Minusrechnung übersetzt (neuer Fehlerwert konto-abheben-addiert).

import { auswahl, Z } from '../werkzeug.mjs';
import { antwort, opt, H, URTEIL, D } from './7-1-rational.mjs';

const beurteile = (zeilen, optionen, hilfen, stimmt, behauptung) => auswahl(Z(...zeilen), optionen.map(([t, r, fv]) => opt(t, r, fv)), hilfen, { nachweis: [URTEIL(stimmt, behauptung)] });

export const STOLPER = {
  // 7.1.5-R2, M: Vertauschen bei der Subtraktion.
  tauschenMinus: () => beurteile(['Lea sagt: „Beim Minus darf ich die Zahlen tauschen: 47 − 18 = 18 − 47.“', 'Beurteile die Aussage.'], [
    ['Stimmt nicht. 47 − 18 = 29, aber 18 − 47 = −29.', true],
    ['Stimmt. Beim Rechnen darf man die Zahlen immer tauschen.', false, 'gesetz-auf-subtraktion'],
    ['Stimmt. Beide Seiten ergeben 29.', false, 'vorzeichen-vergessen'],
  ], H(2, 'Das Vertauschungsgesetz gilt für Plus und Mal. Rechne beide Seiten aus.', 'Berechne 47 − 18 und 18 − 47. Vergleiche die beiden Ergebnisse.'), false, '47 − 18 = 18 − 47'),
  // 7.1.5-R2, E: Klammer um die hinteren Zahlen einer Minuskette.
  klammerMinus: () => beurteile(['Tom rechnet: (−20) − 8 − 5 = (−20) − (8 − 5) = (−20) − 3 = −23', 'Beurteile die Rechnung.'], [
    ['Falsch. Richtig ist: (−20) − 8 − 5 = −33.', true],
    ['Stimmt.', false, 'gesetz-auf-subtraktion'],
    ['Falsch. Richtig ist: (−20) − 8 − 5 = −7.', false, 'minus-minus-uebersehen'],
  ], H(3, 'Das Verbindungsgesetz gilt nicht für Minus. Rechne von links nach rechts.'), false, '(−20) − 8 − 5 = −23'),
  // 7.1.7-D2, M: Vertauschen bei der Division.
  tauschenGeteilt: () => beurteile(['Mia sagt: „Beim Teilen darf ich die Zahlen tauschen: (−48) : 6 = 6 : (−48).“', 'Beurteile die Aussage.'], [
    ['Stimmt nicht. (−48) : 6 = −8, aber 6 : (−48) = −1⁄8.', true],
    ['Stimmt. Beim Teilen darf man die Zahlen tauschen.', false, 'gesetz-auf-division'],
    ['Stimmt. Beide Seiten ergeben −8.', false, 'gesetz-auf-division'],
  ], H(2, 'Das Vertauschungsgesetz gilt für Plus und Mal, nicht für Geteilt.', 'Berechne beide Seiten. Vergleiche die Ergebnisse und ihre Vorzeichen.'), false, '(−48) : 6 = 6 : (−48)'),
  // 7.1.7-D2, E: Klammern verschieben bei der Division.
  klammerGeteilt: () => beurteile(['Ben rechnet: (−72) : 6 : (−3) = (−72) : (6 : (−3)) = (−72) : (−2) = 36', 'Beurteile die Rechnung.'], [
    ['Falsch. Richtig ist: (−72) : 6 : (−3) = 4.', true],
    ['Stimmt.', false, 'gesetz-auf-division'],
    ['Falsch. Richtig ist: (−72) : 6 : (−3) = −4.', false, 'vorzeichen-division'],
  ], H(3, 'Beim Teilen darfst du keine Klammern verschieben. Rechne von links nach rechts.'), false, '(−72) : 6 : (−3) = 36'),
  // 7.1.4-S2, M: Kontostand mit Einzahlung und Abhebung.
  abhebenM: () => antwort(Z('Auf einem Konto sind −42,30 €.', 'Es werden 75 € eingezahlt.', 'Danach werden 50,80 € abgehoben.', 'Berechne den neuen Kontostand.'), D(-1810, 2), 'd',
    [[D(8350, 2), 'konto-abheben-addiert'], [D(1810, 2), 'vorzeichen-vergessen'], [D(-16810, 2), 'richtung-vertauscht']],
    H(2, 'Einzahlen heißt Plus. Abheben heißt Minus.', 'Rechne −42,30 + 75 − 50,80.'), ['−42,30 + 75 − 50,80 = −18,10'], { einheit: '€', geld: true }),
  // 7.1.3-A2, M: Abhebung und Taschengeld.
  abhebenA: () => antwort(Z('Auf dem Konto von Emil sind −18,60 €.', 'Emil hebt 25,90 € ab.', 'Danach kommen 60 € Taschengeld auf das Konto.', 'Berechne den neuen Kontostand.'), D(1550, 2), 'd',
    [[D(6730, 2), 'konto-abheben-addiert'], [D(-1550, 2), 'vorzeichen-vergessen'], [D(-4450, 2), 'sach-schritt-vergessen']],
    H(2, 'Abheben heißt Minus. Geld, das auf das Konto kommt, heißt Plus.', 'Rechne −18,60 − 25,90 + 60.'), ['−18,60 − 25,90 + 60 = 15,50'], { einheit: '€', geld: true }),
  // 7.1.4-S2, E: zwei Abhebungen und eine Einzahlung.
  abhebenE: () => antwort('Ein Konto steht bei −128,40 €. Ole hebt zweimal je 35,80 € ab und zahlt dann 150,50 € ein. Berechne den neuen Kontostand.', D(-4950, 2), 'd',
    [[D(9370, 2), 'konto-abheben-addiert'], [D(-1370, 2), 'sach-schritt-vergessen'], [D(4950, 2), 'vorzeichen-vergessen']],
    H(3, 'Jede Abhebung ist eine Minusrechnung.'), ['−128,40 − 35,80 − 35,80 + 150,50 = −49,50'], { einheit: '€', geld: true }),
};
