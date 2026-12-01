// Aufgaben zu 7.7.5 „Grundwert“ (Lernziele R1, R2) nach ADR 0015 und ADR 0065.
// R1: den Grundwert berechnen (für alle Stufen Pflicht, auf F und G mit Prozentband oder Dreisatztabelle).
// R2: entscheiden, ob Grundwert, Prozentwert oder Prozentsatz gesucht ist, und rechnen.
import { sechs, K_ALLE, K_STUECK, K_MASS, K_BURG, K_GROSS } from './7-7-prozent.mjs';
import { tab, bandA, zBild, zPlain, urteil, vergleich2, kurz, wegLuecken, ueber100, fehlersuche, rest, gerundet, zweistufig, werbung, rueckPreis, rechnungWahl, typWahl } from './7-7-grundaufgaben.mjs';

export function grundwert7() {
  const X = 'G', R1 = '7.7.5-R1', R2 = '7.7.5-R2';
  sechs(R1, 'F', [bandA('F', X, K_MASS), tab('F', X, K_STUECK, 'fest', [25, 50, 75]), zBild('F', X, K_STUECK), tab('F', X, K_MASS, 'fest', [10]), urteil('F', X, K_MASS, true), zBild('F', X, K_MASS)]);
  sechs(R1, 'G', [tab('G', X, K_STUECK, 'luecke'), zBild('G', X, K_MASS), tab('G', X, K_MASS, 'luecke', [5, 15, 20, 35, 45]), zPlain('G', X, K_STUECK), urteil('G', X, K_MASS, true), vergleich2('G', X)]);
  sechs(R1, 'M', [zPlain('M', X, K_STUECK), zPlain('M', X, K_MASS), wegLuecken('M', X), kurz('M', X), ueber100('M', X), fehlersuche('M', X)]);
  sechs(R1, 'E', [gerundet(X), rest('E', X), zweistufig(X), fehlersuche('E', X), ueber100('E', X), rueckPreis(true)]);
  sechs(R2, 'F', [typWahl('F', 'G', K_MASS), zBild('F', 'W', K_BURG), zBild('F', 'G', K_GROSS), tab('F', 'G', K_STUECK, 'fest', [25, 50]), urteil('F', 'G', K_STUECK, true), typWahl('F', 'P', K_STUECK)]);
  sechs(R2, 'G', [typWahl('G', 'G', K_STUECK), zBild('G', 'P', K_MASS), tab('G', 'G', K_GROSS, 'luecke'), zPlain('G', 'G', K_BURG, { heft: true }), urteil('G', 'W', K_MASS, true), vergleich2('G', 'G')]);
  sechs(R2, 'M', [rechnungWahl('M', 'G'), zPlain('M', 'G', K_GROSS, { heft: true }), zPlain('M', 'W', K_BURG), zPlain('M', 'P', K_MASS), rechnungWahl('M', 'P'), urteil('M', 'G', K_ALLE, false)]);
  sechs(R2, 'E', [rechnungWahl('E', 'W', K_MASS), rueckPreis(false, { heft: true }), zweistufig('P'), rest('E', 'G'), gerundet('G'), werbung('P')]);
}
