// Aufgaben zu 7.7.4 „Prozentwert“ (Lernziele W1, W2) nach ADR 0015 und ADR 0065.
// W1: den Prozentwert berechnen. W2: Sachaufgaben zum Prozentwert lösen, ab M auch neue Werte nach Zunahme und Abnahme.
import { sechs, K_ALLE, K_STUECK, K_MASS, K_BURG, K_GROSS } from './7-7-prozent.mjs';
import { tab, bandA, zBild, zPlain, urteil, vergleich2, kurz, wegLuecken, ueber100, fehlersuche, rest, veraenderung, gerundet, zweistufig, werbung, plusMinus, doppelRabatt } from './7-7-grundaufgaben.mjs';

export function prozentwert7() {
  const X = 'W', W1 = '7.7.4-W1', W2 = '7.7.4-W2';
  sechs(W1, 'F', [bandA('F', X, K_MASS), tab('F', X, K_STUECK, 'fest', [25, 50, 75]), zBild('F', X, K_STUECK), tab('F', X, K_MASS, 'fest', [10]), urteil('F', X, K_MASS, true), zBild('F', X, K_MASS)]);
  sechs(W1, 'G', [tab('G', X, K_STUECK, 'luecke'), zBild('G', X, K_MASS), tab('G', X, K_MASS, 'luecke', [1, 2, 3, 5, 15, 35, 45]), zPlain('G', X, K_STUECK), urteil('G', X, K_MASS, true), vergleich2('G', X)]);
  sechs(W1, 'M', [zPlain('M', X, K_STUECK), zPlain('M', X, K_MASS), wegLuecken('M', X), kurz('M', X), ueber100('M', X), fehlersuche('M', X)]);
  sechs(W1, 'E', [gerundet(X), zPlain('E', X, K_MASS, { ps: [12.5, 37.5, 2.5, 7.5, 62.5] }), zweistufig(X), fehlersuche('E', X), ueber100('E', X), plusMinus(false)]);
  sechs(W2, 'F', [zBild('F', X, K_BURG), tab('F', X, K_GROSS, 'fest', [25, 50, 75]), bandA('F', X, K_STUECK), zBild('F', X, ['sparen', 'fass']), urteil('F', X, K_STUECK, true), tab('F', X, K_BURG, 'fest', [10, 50])]);
  sechs(W2, 'G', [zBild('G', X, K_BURG), tab('G', X, K_GROSS, 'luecke'), zPlain('G', X, K_MASS, { heft: true }), rest('G', X), urteil('G', X, K_STUECK, true), vergleich2('G', X)]);
  sechs(W2, 'M', [zPlain('M', X, K_BURG), zPlain('M', X, K_GROSS, { heft: true }), veraenderung('M', X), rest('M', X), vergleich2('M', X), urteil('M', X, K_ALLE, false)]);
  sechs(W2, 'E', [zweistufig(X, { heft: true }), doppelRabatt, gerundet(X), werbung(X), rest('E', X), plusMinus(true)]);
}
