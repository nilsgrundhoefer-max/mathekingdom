// Erzeugt aufgabenpool/klasse-9.json.
// Aufruf: node tools/erzeuge-klasse-9.mjs
// Wie in den Klassen 5 bis 8: fester Zufall, jedes Unterkapitel mit eigenem Erzeuger in tools/aufgaben/ und eigener Saat.

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { kapitel } from './jahresplan-klasse-9.mjs';
import { grundwoerter, fruehereWoerter } from './grundwoerter.mjs';
import { aufgaben, fehlvorstellungen, setzeSaat, KOMPETENZEN } from './werkzeug.mjs';
import { begruende, ersterSchritt, entdoppleSchritte } from './begruende.mjs';
import { setzeUeberstrich } from './ueberstrich.mjs';
import { potenzen9 } from './aufgaben/9-1-potenzen.mjs';
import { wurzeln9 } from './aufgaben/9-1-wurzeln.mjs';
import { rechnen9 } from './aufgaben/9-1-rechnen.mjs';
import { quadratisch9 } from './aufgaben/9-2-quadratisch.mjs';
import { formel9 } from './aufgaben/9-2-formel.mjs';
import { bruch9 } from './aufgaben/9-2-bruch.mjs';
import { vergroessern9 } from './aufgaben/9-3-vergroessern.mjs';
import { aehnlich9 } from './aufgaben/9-3-aehnlich.mjs';
import { strahlen9 } from './aufgaben/9-3-strahlen.mjs';
import { satz9 } from './aufgaben/9-4-satz.mjs';
import { laengen9 } from './aufgaben/9-4-laengen.mjs';
import { figuren9 } from './aufgaben/9-4-figuren.mjs';
import { koerper9 } from './aufgaben/9-4-koerper.mjs';
import { parabeln9 } from './aufgaben/9-5-parabeln.mjs';
import { formen9 } from './aufgaben/9-5-formen.mjs';
import { nullstellen9 } from './aufgaben/9-5-nullstellen.mjs';
import { modell9 } from './aufgaben/9-5-modell.mjs';
import { umfang9 } from './aufgaben/9-6-umfang.mjs';
import { flaeche9 } from './aufgaben/9-6-flaeche.mjs';
import { ausschnitt9 } from './aufgaben/9-6-ausschnitt.mjs';
import { kreisfiguren9 } from './aufgaben/9-6-figuren.mjs';
import { schraegbild9 } from './aufgaben/9-7-schraegbild.mjs';
import { zylinder9 } from './aufgaben/9-7-zylinder.mjs';
import { pyramide9 } from './aufgaben/9-7-pyramide.mjs';
import { koerper9 as zusammengesetzt9 } from './aufgaben/9-7-koerper.mjs';
import { zaehlen9 } from './aufgaben/9-8-zaehlen.mjs';
import { pfade9 } from './aufgaben/9-8-pfade.mjs';
import { gegen9 } from './aufgaben/9-8-gegen.mjs';
import { schaetzen9 } from './aufgaben/9-8-schaetzen.mjs';

const ERZEUGER = [
  // Kapitel 1 (ADR 0078)
  [91191191, potenzen9],
  [91391391, wurzeln9],
  [91591591, rechnen9],
  // Kapitel 2 (ADR 0079)
  [92192192, quadratisch9],
  [92392392, formel9],
  [92492492, bruch9],
  // Kapitel 3 Ähnlichkeit (ADR 0080)
  [93193193, vergroessern9],
  [93293293, aehnlich9],
  [93493493, strahlen9],
  // Kapitel 4 Satz des Pythagoras (ADR 0081)
  [94194194, satz9],
  [94294294, laengen9],
  [94394394, figuren9],
  [94494494, koerper9],
  // Kapitel 5 Quadratische Funktionen (ADR 0082)
  [95195195, parabeln9],
  [95395395, formen9],
  [95595595, nullstellen9],
  [95795795, modell9],
  // Kapitel 6 Kreis (ADR 0083)
  [96196196, umfang9],
  [96296296, flaeche9],
  [96396396, ausschnitt9],
  [96496496, kreisfiguren9],
  // Kapitel 7 Zylinder. Pyramide (ADR 0084)
  [97197197, schraegbild9],
  [97297297, zylinder9],
  [97497497, pyramide9],
  [97697697, zusammengesetzt9],
  // Kapitel 8 Zufall und Wahrscheinlichkeit (ADR 0085)
  [98198198, zaehlen9],
  [98298298, pfade9],
  [98398398, gegen9],
  [98498498, schaetzen9],
];
for (const [saat, erzeuge] of ERZEUGER) { setzeSaat(saat); erzeuge(); }
{ const offen = []; for (const a of aufgaben) { begruende(a, offen); ersterSchritt(a); } entdoppleSchritte(aufgaben); if (offen.length) throw new Error(`Grund fehlt:\n${offen.join('\n')}`); }
// Version 0.124 (ADR 0105): Ab M stehen Strecken mit Überstrich wie in Klasse 10. Zuletzt, damit auch Begründungen und erste Schritte ihn haben.
setzeUeberstrich(aufgaben);

// Vorstufe (ADR 0037): Eine Brücke darf zu einem Lernziel aus einer früheren Klassenstufe führen. Die Aufgaben dieser Lernziele
// (Niveaustufen F, G und M) liegen als Kopie im Pool. Zuerst müssen deshalb die Pools der Klassen 5 bis 8 erzeugt sein (npm run pool).
const mitAufgaben = new Set(aufgaben.map((a) => a.lernziel));
const fremd = [...new Set(kapitel.flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).filter((l) => mitAufgaben.has(l.id)).flatMap((l) => l.voraussetzungen).filter((id) => !id.startsWith('9.')))].sort();
const frueher = [5, 6, 7, 8].map((k) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${k}.json`, import.meta.url), 'utf8')));
const lernzieleFrueher = new Map(frueher.flatMap((p) => p.kapitel).flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).map((l) => [l.id, l]));
const vorstufe = {
  klassenstufen: [5, 6, 7, 8],
  lernziele: fremd.map((id) => ({ id, text: lernzieleFrueher.get(id).text, ...(lernzieleFrueher.get(id).merkzettel && { merkzettel: lernzieleFrueher.get(id).merkzettel }) })),
  // Worterklärung am Wort (ADR 0056): die Wortspeicher und Grundwörter der früheren Klassen, jedes Wort einmal (die jüngste Klasse zuerst).
  woerter: fruehereWoerter([frueher[3], frueher[2], frueher[1], frueher[0]]),
  aufgaben: frueher.flatMap((p) => p.aufgaben).filter((a) => fremd.includes(a.lernziel) && a.niveau !== 'E'),
};

const pool = {
  version: 3,
  klassenstufe: 9,
  quelle: 'Bildungsplan 2016 Baden-Württemberg, Kapitelfolge nach Schnittpunkt Mathematik 9, Differenzierende Ausgabe (Klett)',
  fehlvorstellungen,
  kompetenzen: KOMPETENZEN,
  kapitel,
  grundwoerter: grundwoerter[9] ?? [],
  aufgaben,
  vorstufe,
};
mkdirSync(new URL('../aufgabenpool/', import.meta.url), { recursive: true });
writeFileSync(new URL('../aufgabenpool/klasse-9.json', import.meta.url), JSON.stringify(pool, null, 1) + '\n');
console.log(`${aufgaben.length} Aufgaben geschrieben, dazu ${vorstufe.aufgaben.length} Aufgaben aus Klasse 5 bis 8 für Brücken (${fremd.length} Lernziele).`);
