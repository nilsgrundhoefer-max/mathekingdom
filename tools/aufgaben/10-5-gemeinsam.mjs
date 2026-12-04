// Gemeinsame Bausteine für Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090).
// Fragerunde mit Nils (2026-12-04, „Alle wie empfohlen“):
// - 15 Lernziele: 5.1 L1, L2 (Geraden); 5.2 A1, A2 (y = ax² + c); 5.3 S1, S2 (Scheitelform, Normalform); 5.4 Y1, Y2 (Gleichungssysteme);
//   5.5 N1, N2 (Nullstellen, Schnittpunkte); Abstecher X1 R1 (grafisch lösen) und X2 U1 (Ungleichungen); 5.6 B1, B2 (Gleichungen
//   aufstellen, Symmetrie); 5.7 P1 (Prüfungsaufgaben).
// - F und G wiederholen auf dem Niveau der Klassen 8 und 9 (Voraussetzungen 8.3, 8.4, 9.2, 9.5), M und E rechnen auf Prüfungsniveau.
// - Staffel: F hat immer ein Bild, ganze Zahlen, a = 1, Gitterpunkte; G negative Zahlen, a = −1, 2 und 1⁄2, geführte Schritte; M Dezimalzahlen
//   und Brüche, quadratische Ergänzung, Lösungsformel, rückwärts, mehrschrittig; E Parameter, Fehlersuche, Begründen, verknüpft.
// - Jede Aufgabe trägt `taschenrechner`. Ohne Taschenrechner: Ablesen, Zuordnen, Umwandeln, ganze Nullstellen. Ab M mit Taschenrechner bei
//   krummen Wurzeln, Abständen und Winkeln. Koordinaten auf zwei Stellen, Längen, Flächen und Winkel auf eine Stelle. Auf F und G sind alle
//   Lösungen ganz.
// - Normalform heißt y = x² + px + q; in 5.6 und 5.7 auf M und E steht auch die Schreibweise der Prüfung y = x² + bx + c. Das Bild heißt
//   Schaubild. Auf F und G „Kreuzung“, ab M „Schnittpunkt“, „Berührpunkt“ nur auf E.
//
// Die Geraden in 5.1 rechnen mit den Bausteinen aus Klasse 8 Kapitel 3 (tools/aufgaben/8-3-funktionen.mjs), die Gleichungssysteme in 5.4
// mit denen aus Klasse 8 Kapitel 4 (8-4-lgs.mjs), alles andere mit denen aus Klasse 9 Kapitel 5 (9-5-gemeinsam.mjs, 9-5-muster.mjs).
// tools/pruefe-funktionen10.mjs gibt jede Aufgabe an den passenden Prüfer weiter und rechnet die neuen Nachweise selbst nach:
// - abstand { p, q, stellen }: Die Antwort ist der Abstand der Punkte p und q, gerundet.
// - winkel { m, stellen }: Die Antwort ist der Winkel zwischen der Geraden mit der Steigung m und der x-Achse (tan⁻¹ von |m|), gerundet.
// - flaeche { punkte, stellen }: Die Antwort ist der Flächeninhalt des Dreiecks mit diesen Ecken.
// - ungleichung { f, zeichen, art, grenzen }: Die Lösung von f(x) zeichen 0 ist der Bereich zwischen den Grenzen, außerhalb, keine Zahl
//   oder jede Zahl; die richtige Antwort beschreibt genau diesen Bereich.
// - offen: Die Beispiellösung erfüllt alle Bedingungen von `offen`, die typischen Fehler nicht.

import { sechs } from '../werkzeug.mjs';
import { S as S9 } from './9-5-gemeinsam.mjs';

// Jede Aufgabe trägt `taschenrechner`. Fehlt es, rechnet die Aufgabe ohne Taschenrechner.
const mitTR = (plaetze) => plaetze.map((p) => () => { const a = p(); if (a && a.taschenrechner == null) a.taschenrechner = false; return a; });
export const S = (lernziel, niveau, plaetze) => S9(lernziel, niveau, mitTR(plaetze));
export const S8 = (lernziel, niveau, plaetze) => sechs(lernziel, niveau, mitTR(plaetze));
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);

// ---------- Runden ----------
export const runde = (x, st) => Math.round((x + Math.sign(x) * 1e-12) * 10 ** st) / 10 ** st;
// Liegt x deutlich neben einer Rundungsgrenze der Stelle st?
export const klar = (x, st) => Math.abs(((Math.abs(x) * 10 ** st) % 1) - 0.5) > 0.08;
// Zahl mit Komma: dz(2.5) ist „2,5“, dz(−3) ist „−3“.
export const dz = (x, st = 2) => { const r = runde(x, st); return `${r < 0 ? '−' : ''}${String(Math.abs(r)).replace('.', ',')}`; };
export const EINE = 'Runde auf eine Stelle nach dem Komma.';
export const ZWEI = 'Runde auf zwei Stellen nach dem Komma.';

// ---------- Neue Nachweise ----------
export const ABSTAND = (p, q, stellen = 1) => ({ art: 'abstand', p, q, stellen });
export const WINKEL = (m, stellen = 1) => ({ art: 'winkel', m: String(m), stellen });
export const FLAECHE = (punkte, stellen = 1) => ({ art: 'flaeche', punkte, stellen });
export const UNGL = (f, zeichen, art, grenzen = []) => ({ art: 'ungleichung', f, zeichen, bereich: art, grenzen });
export const OFFEN = { art: 'offen' };

// ---------- Rechnen ----------
export const abstand = ([x1, y1], [x2, y2]) => Math.hypot(x2 - x1, y2 - y1);
export const winkel = (m) => (Math.atan(Math.abs(m)) * 180) / Math.PI;
export const dreieck = ([[x1, y1], [x2, y2], [x3, y3]]) => Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) / 2;

// ---------- Fehlvorstellungen (neu in diesem Kapitel) ----------
export const UE = 'ungl-eine-grenze', US = 'ungl-falsche-seite', MN = 'par-mitte-nullstellen', PQS = 'par-pq-aus-scheitelform', AW = 'abstand-ohne-wurzel', WS = 'winkel-steigung-grad';
