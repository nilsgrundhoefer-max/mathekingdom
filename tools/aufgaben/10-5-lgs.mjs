// Klasse 10, Kapitel 5 (ADR 0090): 5.4 Lineare Gleichungssysteme (Y1 Verfahren, Y2 Sachaufgaben und Anzahl der Lösungen).
// Wie in der Fragerunde beschlossen, im Format von Klasse 8 Kapitel 4: Ansatz, Umformungskette, Zahlenpaar, Punktprobe.
// F liest ab und prüft, G rechnet geführt, M nutzt alle drei Verfahren mit Klammern, Brüchen und Sachaufgaben,
// E sucht Fehler und rechnet mit Parametern. Die Bausteine kommen aus Klasse 8 (ohne dort Aufgaben zu erzeugen).

import { S8 } from './10-5-gemeinsam.mjs';
import { zweiVariablen8 } from './8-4-1-zwei-variablen.mjs';
import { verfahren8 } from './8-4-3-verfahren.mjs';
import { vielfalt8 } from './8-4-6-vielfalt.mjs';

const Y1 = '10.5.4-Y1', Y2 = '10.5.4-Y2';
// Heftaufgaben nennen den Wert zum Eintippen „Kontrollwert“ wie im ganzen Kapitel.
const KW = (p) => () => { const a = p(); return a && { ...a, text: a.text.replace(/(^|\n|\. )Gib ([^\n]*)$/, '$1Kontrollwert: Gib $2') }; };

export function lgs10() {
  const Z2 = zweiVariablen8(() => {}), V = verfahren8(() => {}), L = vielfalt8(() => {});

  // Y1: Gleichungssysteme mit dem passenden Verfahren lösen.
  S8(Y1, 'F', [Z2.s2Ablesen('F'), V.kAnsatz('F'), V.nLuecken('F'), V.aErgebnis('F', { art: 'plus' }), Z2.s2Loesung('F'), V.kLuecken('F')]);
  S8(Y1, 'G', [V.kKette('G', { bild: true }), V.nKette('G', { bild: true }), V.aKette('G', { art: 'plus', bild: true }), V.aArt('G'), V.kZweite('G', { bild: true }), V.nKette('G', { pp: true })]);
  S8(Y1, 'M', [V.kKette('M', { xform: true, pp: true }), V.nKlammer('M'), V.aKetteMal('M'), V.aVerfahren('M'), V.nKette('M', { kv: [-1, -2, -3], pp: true }), V.aFrei('M')]);
  S8(Y1, 'E', [V.kKette('E', { bruch: true }), V.nFehler('E'), V.aFehlerMal('E'), V.kParam('E'), V.aKetteMal('E', { beide: true, pp: true }), V.aParam('E')]);

  // Y2: Sachaufgaben (Tarife, Eintritt, Mischungen) und die Anzahl der Lösungen.
  S8(Y2, 'F', [V.kTarifTab('F'), V.nAlter('F', 0), L.lBild('F', 'keine'), V.kTarifAnsatz('F'), L.lBild('F', 'unendlich'), L.lKarten('F', 'keine')]);
  S8(Y2, 'G', [V.kTarifTab('G'), V.nSachG('G', 0, true), V.aSachG('G', 0), L.lBild('G', 'keine', { mitGl: true }), L.lGleichungen('G', 'keine'), L.lBild('G', 'unendlich', { mitGl: true })]);
  S8(Y2, 'M', [V.kSach('M', 0), V.nSach('M', 0), V.aSach('M', 0, 'mal'), L.lSach('M'), KW(L.lRechnen('M', true)), L.lAnzahlRechnen('M', 'keine')]);
  S8(Y2, 'E', [V.kSach('E', 1), V.nSach('E', 3), V.kBewegung('E'), L.paramC2('E'), L.lFehler2('E'), KW(V.kHeft2('E'))]);
}
