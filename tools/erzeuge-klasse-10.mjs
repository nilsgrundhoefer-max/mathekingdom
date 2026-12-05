// Erzeugt aufgabenpool/klasse-10.json.
// Aufruf: node tools/erzeuge-klasse-10.mjs
// Wie in den Klassen 5 bis 9: fester Zufall, jedes Unterkapitel mit eigenem Erzeuger in tools/aufgaben/ und eigener Saat.

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { probepruefungen, PROBE_ZEITEN } from './probepruefung-10.mjs';
import { kapitel } from './jahresplan-klasse-10.mjs';
import { grundwoerter, fruehereWoerter } from './grundwoerter.mjs';
import { aufgaben, fehlvorstellungen, setzeSaat, KOMPETENZEN } from './werkzeug.mjs';
import { begruende, ersterSchritt, entdoppleSchritte } from './begruende.mjs';
import { grundlagen10 } from './aufgaben/10-1-grundlagen.mjs';
import { dreiecke10 } from './aufgaben/10-1-dreiecke.mjs';
import { raum10 } from './aufgaben/10-1-raum.mjs';
import { einheitskreis10 } from './aufgaben/10-1-einheitskreis.mjs';
import { pruefung10 } from './aufgaben/10-1-pruefung.mjs';
import { exponenten10 } from './aufgaben/10-2-exponenten.mjs';
import { regeln10 } from './aufgaben/10-2-regeln.mjs';
import { schreibweise10 } from './aufgaben/10-2-schreibweise.mjs';
import { rational10 } from './aufgaben/10-2-rational.mjs';
import { pruefung10Potenzen } from './aufgaben/10-2-pruefung.mjs';
import { kegel10 } from './aufgaben/10-3-kegel.mjs';
import { kugel10 } from './aufgaben/10-3-kugel.mjs';
import { prisma10 } from './aufgaben/10-3-prisma.mjs';
import { koerper10 } from './aufgaben/10-3-koerper.mjs';
import { zinsen10 } from './aufgaben/10-4-zinsen.mjs';
import { wachstum10 } from './aufgaben/10-4-wachstum.mjs';
import { logarithmus10 } from './aufgaben/10-4-logarithmus.mjs';
import { pruefung10Exp } from './aufgaben/10-4-pruefung.mjs';
import { geraden10 } from './aufgaben/10-5-geraden.mjs';
import { parabeln10 } from './aufgaben/10-5-parabeln.mjs';
import { lgs10 } from './aufgaben/10-5-lgs.mjs';
import { schnitt10 } from './aufgaben/10-5-schnitt.mjs';
import { aufstellen10 } from './aufgaben/10-5-aufstellen.mjs';
import { pruefung10Funktionen } from './aufgaben/10-5-pruefung.mjs';
import { einstufig10 } from './aufgaben/10-6-einstufig.mjs';
import { mitZuruecklegen10 } from './aufgaben/10-6-mit.mjs';
import { ohneZuruecklegen10 } from './aufgaben/10-6-ohne.mjs';
import { erwartung10 } from './aufgaben/10-6-erwartung.mjs';
import { pruefung10Zufall } from './aufgaben/10-6-pruefung.mjs';
import { fit10 } from './aufgaben/10-7-fit.mjs';

const ERZEUGER = [
  // Kapitel 1 Trigonometrie (ADR 0086)
  [101101101, grundlagen10],
  [101301301, dreiecke10],
  [101501501, raum10],
  [101601601, einheitskreis10],
  [101701701, pruefung10],
  // Kapitel 2 Potenzen (ADR 0087)
  [102101101, exponenten10],
  [102201201, regeln10],
  [102401401, schreibweise10],
  [102501501, rational10],
  [102601601, pruefung10Potenzen],
  // Kapitel 3 Körper (ADR 0088)
  [103101101, prisma10],
  [103301301, kegel10],
  [103501501, kugel10],
  [103701701, koerper10],
  // Kapitel 4 Exponentialrechnung (ADR 0089)
  [104101101, zinsen10],
  [104301301, wachstum10],
  [104401401, logarithmus10],
  [104501501, pruefung10Exp],
  // Kapitel 5 Lineare und quadratische Funktionen (ADR 0090)
  [105101101, geraden10],
  [105201201, parabeln10],
  [105401401, lgs10],
  [105501501, schnitt10],
  [105601601, aufstellen10],
  [105701701, pruefung10Funktionen],
  // Kapitel 6 Zufall und Wahrscheinlichkeit (ADR 0091)
  [106101101, einstufig10],
  [106201201, mitZuruecklegen10],
  [106301301, ohneZuruecklegen10],
  [106401401, erwartung10],
  [106501501, pruefung10Zufall],
  // Kapitel 7 Fit für die Prüfung (ADR 0092): wählt Plätze der Kapitel 1 bis 6 und zieht neue Zahlen
  [107101101, fit10],
];
for (const [saat, erzeuge] of ERZEUGER) { setzeSaat(saat); erzeuge(); }
{ const offen = []; for (const a of aufgaben) { begruende(a, offen); ersterSchritt(a); } entdoppleSchritte(aufgaben); if (offen.length) throw new Error(`Grund fehlt:\n${offen.join('\n')}`); }

// Vorstufe (ADR 0037): Eine Brücke darf zu einem Lernziel aus einer früheren Klassenstufe führen. Die Aufgaben dieser Lernziele
// (Niveaustufen F, G und M) liegen als Kopie im Pool. Zuerst müssen deshalb die Pools der Klassen 5 bis 9 erzeugt sein (npm run pool).
const mitAufgaben = new Set(aufgaben.map((a) => a.lernziel));
const fremd = [...new Set(kapitel.flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).filter((l) => mitAufgaben.has(l.id)).flatMap((l) => l.voraussetzungen).filter((id) => !id.startsWith('10.')))].sort();
const frueher = [5, 6, 7, 8, 9].map((k) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${k}.json`, import.meta.url), 'utf8')));
const lernzieleFrueher = new Map(frueher.flatMap((p) => p.kapitel).flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).map((l) => [l.id, l]));
const vorstufe = {
  klassenstufen: [5, 6, 7, 8, 9],
  lernziele: fremd.map((id) => ({ id, text: lernzieleFrueher.get(id).text, ...(lernzieleFrueher.get(id).merkzettel && { merkzettel: lernzieleFrueher.get(id).merkzettel }) })),
  // Worterklärung am Wort (ADR 0056): die Wortspeicher und Grundwörter der früheren Klassen, jedes Wort einmal (die jüngste Klasse zuerst).
  woerter: fruehereWoerter([frueher[4], frueher[3], frueher[2], frueher[1], frueher[0]]),
  aufgaben: frueher.flatMap((p) => p.aufgaben).filter((a) => fremd.includes(a.lernziel) && a.niveau !== 'E'),
};

const pool = {
  version: 3,
  klassenstufe: 10,
  quelle: 'Bildungsplan 2016 Baden-Württemberg, Kapitelfolge nach Schnittpunkt Mathematik 10, Differenzierende Ausgabe (Klett)',
  fehlvorstellungen,
  kompetenzen: KOMPETENZEN,
  kapitel,
  grundwoerter: grundwoerter[10] ?? [],
  aufgaben,
  vorstufe,
  // Probeprüfung (ADR 0099): zwei ganze Prüfungsdurchgänge außerhalb der Regionskarte, Zeiten nach den Ausführungsbestimmungen.
  probezeiten: PROBE_ZEITEN,
  probepruefungen: probepruefungen(),
};
mkdirSync(new URL('../aufgabenpool/', import.meta.url), { recursive: true });
writeFileSync(new URL('../aufgabenpool/klasse-10.json', import.meta.url), JSON.stringify(pool, null, 1) + '\n');
console.log(`${aufgaben.length} Aufgaben geschrieben, dazu ${vorstufe.aufgaben.length} Aufgaben aus Klasse 5 bis 9 für Brücken (${fremd.length} Lernziele).`);
