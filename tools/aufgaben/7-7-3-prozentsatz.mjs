// Aufgaben zu 7.7.3 „Prozentsatz“ (Lernziele S1, S2) nach ADR 0015 und ADR 0065.
// S1: den Prozentsatz berechnen. S2: Sachaufgaben zum Prozentsatz lösen, ab M auch Zunahme und Abnahme in Prozent.
import { sechs, K_ALLE, K_STUECK, K_MASS, K_BURG, K_GROSS } from './7-7-prozent.mjs';
import { tab, bandA, zBild, zPlain, urteil, vergleich2, kurz, wegLuecken, ueber100, fehlersuche, rest, veraenderung, gerundet, zweistufig, werbung, punkteLuecken, punkteUrteil } from './7-7-grundaufgaben.mjs';

export function prozentsatz7() {
  const X = 'P', S1 = '7.7.3-S1', S2 = '7.7.3-S2';
  sechs(S1, 'F', [bandA('F', X, K_MASS), tab('F', X, K_STUECK, 'fest', [25, 50, 75]), zBild('F', X, K_STUECK), tab('F', X, K_MASS, 'fest', [10]), urteil('F', X, K_MASS, true), zBild('F', X, K_MASS)]);
  sechs(S1, 'G', [tab('G', X, K_STUECK, 'luecke'), zBild('G', X, K_MASS), tab('G', X, K_MASS, 'luecke', [1, 2, 3, 5, 15, 35, 45]), zPlain('G', X, K_STUECK), urteil('G', X, K_MASS, true), vergleich2('G', X)]);
  sechs(S1, 'M', [zPlain('M', X, K_STUECK), zPlain('M', X, K_MASS), wegLuecken('M', X), kurz('M', X), ueber100('M', X), fehlersuche('M', X)]);
  sechs(S1, 'E', [gerundet(X), zPlain('E', X, K_MASS, { ps: [12.5, 37.5, 2.5, 7.5, 62.5] }), zweistufig(X), fehlersuche('E', X), ueber100('E', X), punkteUrteil]);
  sechs(S2, 'F', [zBild('F', X, K_BURG), tab('F', X, K_GROSS, 'fest', [25, 50, 75]), bandA('F', X, K_STUECK), zBild('F', X, ['sparen', 'fass']), urteil('F', X, K_STUECK, true), tab('F', X, K_BURG, 'fest', [10, 50])]);
  sechs(S2, 'G', [zBild('G', X, K_BURG), tab('G', X, K_GROSS, 'luecke'), rest('G', X), zPlain('G', X, K_MASS), urteil('G', X, K_STUECK, true), vergleich2('G', X)]);
  sechs(S2, 'M', [zPlain('M', X, K_BURG), zPlain('M', X, K_GROSS, { heft: true }), veraenderung('M', X), rest('M', X), vergleich2('M', X), urteil('M', X, K_ALLE, false)]);
  sechs(S2, 'E', [gerundet(X, { heft: true }), veraenderung('E', X), rest('E', X), werbung(X), punkteLuecken, vergleich2('E', X)]);
}
