// Gemeinsame Bausteine für Klasse 10, Kapitel 7 „Fit für die Prüfung“ (ADR 0092).
// Fragerunde mit Nils (2026-12-04, „alle wie empfohlen“):
// - Das Kapitel folgt den Teilen der Abschlussprüfung: A1 ohne Hilfsmittel (7.1 bis 7.4), A2 mit Hilfsmitteln (7.5 bis 7.7),
//   B Wahlaufgaben mit Hilfsmitteln (7.8 bis 7.10). Hilfsmittel sind immer Taschenrechner und Formelsammlung.
// - Die ganze Prüfung ist das M-Niveau. E geht darüber hinaus (rückwärts, Parameter, Fehlersuche, ohne Zwischenfragen),
//   G führt mit glatten Zahlen durch die Prüfungsaufgabe, F übt einen Schritt mit Bild.
// - Die Aufgabenarten der Prüfung kommen mit neuen Zahlen und neuen Kontexten, keine Prüfungsaufgabe wird kopiert.
//
// Wiederverwendung: Die Kapitel 1 bis 6 (und Klasse 8 und 9 für Boxplots, Prozente und Bruchgleichungen) haben zu jeder Aufgabenart
// der Prüfung schon einen geprüften Erzeuger. Kapitel 7 fängt deren Plätze ein (`fange` in tools/werkzeug.mjs), wählt je Lernziel
// und Niveaustufe sechs davon aus und zieht mit eigener Saat neue Zahlen. Jede solche Aufgabe trägt
// `pruefer: { lernziel, niveau }`: Das Prüfskript rechnet sie mit dem Prüfer des Herkunftskapitels nach.
// Ein Platz der Stufe E darf auf M stehen, wenn er dem Wahlteil der Prüfung entspricht (die ganze Prüfung ist M),
// ein Platz der Stufe G in Teil A1 auf M, wenn er eine Kopfrechenaufgabe der Prüfung ist.
// Neu sind die Muster-Aufgaben (tools/aufgaben/10-7-muster.mjs) mit dem Bild `muster`.
//
// Jede Aufgabe trägt `hilfsmittel`: false in Teil A1 (kein Taschenrechner, keine Formelsammlung), true in A2 und B.

import { sechs, fange, aufgaben } from '../werkzeug.mjs';
import { grundlagen10 } from './10-1-grundlagen.mjs';
import { dreiecke10 } from './10-1-dreiecke.mjs';
import { raum10 } from './10-1-raum.mjs';
import { einheitskreis10 } from './10-1-einheitskreis.mjs';
import { pruefung10 } from './10-1-pruefung.mjs';
import { exponenten10 } from './10-2-exponenten.mjs';
import { regeln10 } from './10-2-regeln.mjs';
import { schreibweise10 } from './10-2-schreibweise.mjs';
import { rational10 } from './10-2-rational.mjs';
import { pruefung10Potenzen } from './10-2-pruefung.mjs';
import { kegel10 } from './10-3-kegel.mjs';
import { kugel10 } from './10-3-kugel.mjs';
import { prisma10 } from './10-3-prisma.mjs';
import { koerper10 } from './10-3-koerper.mjs';
import { zinsen10 } from './10-4-zinsen.mjs';
import { wachstum10 } from './10-4-wachstum.mjs';
import { logarithmus10 } from './10-4-logarithmus.mjs';
import { pruefung10Exp } from './10-4-pruefung.mjs';
import { geraden10 } from './10-5-geraden.mjs';
import { parabeln10 } from './10-5-parabeln.mjs';
import { lgs10 } from './10-5-lgs.mjs';
import { schnitt10 } from './10-5-schnitt.mjs';
import { aufstellen10 } from './10-5-aufstellen.mjs';
import { pruefung10Funktionen } from './10-5-pruefung.mjs';
import { einstufig10 } from './10-6-einstufig.mjs';
import { mitZuruecklegen10 } from './10-6-mit.mjs';
import { ohneZuruecklegen10 } from './10-6-ohne.mjs';
import { erwartung10 } from './10-6-erwartung.mjs';
import { pruefung10Zufall } from './10-6-pruefung.mjs';
import { boxplots8 } from './8-7-4-boxplots.mjs';
import { prozent8, grundwert8 } from './8-5-1-prozent.mjs';
import { bruch9 } from './9-2-bruch.mjs';

const QUELLEN = [grundlagen10, dreiecke10, raum10, einheitskreis10, pruefung10, exponenten10, regeln10, schreibweise10, rational10, pruefung10Potenzen,
  kegel10, kugel10, prisma10, koerper10, zinsen10, wachstum10, logarithmus10, pruefung10Exp, geraden10, parabeln10, lgs10, schnitt10, aufstellen10,
  pruefung10Funktionen, einstufig10, mitZuruecklegen10, ohneZuruecklegen10, erwartung10, pruefung10Zufall, boxplots8, prozent8, grundwert8, bruch9];

let plaetze = null;
// Alle Plätze der Quellen, einmal je Lauf eingefangen.
const quelle = () => (plaetze ??= fange(() => QUELLEN.forEach((erzeuge) => erzeuge())));

// „3.1-Z2/F:1“ ist Platz 1 von 10.3.1-Z2 auf F; „8.7.4-B1/M:3“ nennt ein Lernziel einer früheren Klasse ganz.
export function platz(kurz) {
  const m = /^([\dX.]+-[A-Z]\d)\/([FGME]):(\d)$/.exec(kurz);
  if (!m) throw new Error(`Platz nicht lesbar: ${kurz}`);
  const lernziel = m[1].split('-')[0].split('.').length === 2 ? `10.${m[1]}` : m[1], niveau = m[2];
  const gruppe = quelle().get(`${lernziel} ${niveau}`);
  if (!gruppe?.[m[3] - 1]) throw new Error(`Platz gibt es nicht: ${kurz}`);
  const erzeuge = gruppe[m[3] - 1];
  return () => { const a = erzeuge(); return a && { ...a, pruefer: { lernziel, niveau } }; };
}

// Sechs Plätze für ein Lernziel des Kapitels. `heft`: Zahl der Heftaufgaben, die die Gruppe haben muss (Fragerunde: in A2 und B je eine
// auf M und E, in A1 keine).
export function fit(lernziel, niveau, hilfsmittel, wahl) {
  const heftSoll = hilfsmittel && (niveau === 'M' || niveau === 'E') ? 1 : 0;
  sechs(lernziel, niveau, wahl.map((w, i) => { const erzeuge = typeof w === 'string' ? platz(w) : w; return () => {
    const a = erzeuge();
    if (!a) return a;
    if (!hilfsmittel && a.taschenrechner) throw new Error(`${lernziel} ${niveau} Platz ${i + 1} (${w}): Teil A1 ist ohne Taschenrechner`);
    if (/Du darfst den Taschenrechner nutzen/.test(a.text) && !hilfsmittel) throw new Error(`${lernziel} ${niveau} Platz ${i + 1} (${w}): Teil A1 ist ohne Taschenrechner`);
    // Ein Platz der Stufen F und G schreibt jeden Satz einer Antwort in eine eigene Zeile; das bleibt so, auch wenn er hier auf M steht.
    const optionen = a.optionen && 'FG'.includes(a.pruefer?.niveau ?? niveau) ? a.optionen.map((o) => ({ ...o, text: o.text.replace(/(?<=[.?!]) (?=[A-ZÄÖÜ„\d])/g, '\n') })) : a.optionen;
    return { ...a, ...(optionen && { optionen }), taschenrechner: a.taschenrechner ?? hilfsmittel, hilfsmittel };
  }; }));
  const heft = aufgaben.slice(-6).filter((a) => a.heftaufgabe).length;
  if (heft !== heftSoll) throw new Error(`${lernziel} ${niveau}: ${heft} Heftaufgaben statt ${heftSoll}`);
}
export const A1 = (lernziel, stufen) => Object.entries(stufen).forEach(([n, w]) => fit(lernziel, n, false, w));
export const HM = (lernziel, stufen) => Object.entries(stufen).forEach(([n, w]) => fit(lernziel, n, true, w));
