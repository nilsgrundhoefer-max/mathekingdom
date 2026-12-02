// Erzeugt aufgabenpool/klasse-8.json.
// Aufruf: node tools/erzeuge-klasse-8.mjs
// Wie in den Klassen 5 bis 7: fester Zufall, jedes Unterkapitel mit eigenem Erzeuger in tools/aufgaben/ und eigener Saat.

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { kapitel } from './jahresplan-klasse-8.mjs';
import { grundwoerter, fruehereWoerter } from './grundwoerter.mjs';
import { aufgaben, fehlvorstellungen, setzeSaat, KOMPETENZEN } from './werkzeug.mjs';
import { begruende, ersterSchritt, entdoppleSchritte } from './begruende.mjs';
import { ausklammern8 } from './aufgaben/8-1-1-ausklammern.mjs';
import { summen8 } from './aufgaben/8-1-2-summen.mjs';
import { binome8, binomRechteck8 } from './aufgaben/8-1-3-binome.mjs';
import { faktorisieren8, rechentricks8 } from './aufgaben/8-1-4-faktorisieren.mjs';
import { klammergleichungen8, ungleichungen8 } from './aufgaben/8-1-5-gleichungen.mjs';
import { bruchgleichungen8, verhaeltnis8 } from './aufgaben/8-1-6-bruchgleichungen.mjs';
import { formeln8 } from './aufgaben/8-1-7-formeln.mjs';
import { rechteck8 } from './aufgaben/8-2-1-rechteck.mjs';
import { drachen8 } from './aufgaben/8-2-x1-drachen.mjs';
import { falten8 } from './aufgaben/8-2-x2-falten.mjs';
import { vielecke8 } from './aufgaben/8-2-5-vielecke.mjs';
import { berechnen8, fehlend8 } from './aufgaben/8-2-formen.mjs';
import { funktionen8 } from './aufgaben/8-3-1-funktionen.mjs';
import { gleichungen8 } from './aufgaben/8-3-2-gleichungen.mjs';
import { linear8 } from './aufgaben/8-3-4-linear.mjs';
import { modell8 } from './aufgaben/8-3-6-modell.mjs';
import { zweiVariablen8 } from './aufgaben/8-4-1-zwei-variablen.mjs';
import { verfahren8 } from './aufgaben/8-4-3-verfahren.mjs';
import { vielfalt8 } from './aufgaben/8-4-6-vielfalt.mjs';
import { prozent8, grundwert8 } from './aufgaben/8-5-1-prozent.mjs';
import { zinsen8, zeit8 } from './aufgaben/8-5-3-zinsen.mjs';
import { zinseszins8 } from './aufgaben/8-5-5-zinseszins.mjs';
import { prisma8 } from './aufgaben/8-6-1-prisma.mjs';
import { netz8 } from './aufgaben/8-6-2-netz.mjs';
import { oberflaeche8 } from './aufgaben/8-6-3-oberflaeche.mjs';
import { zusammengesetzt8 } from './aufgaben/8-6-x1-zusammengesetzt.mjs';
import { schraegbild8 } from './aufgaben/8-6-4-schraegbild.mjs';
import { volumen8 } from './aufgaben/8-6-5-volumen.mjs';
import { groesstesPrisma8 } from './aufgaben/8-6-x2-groesstes-prisma.mjs';

import { erfassen8 } from './aufgaben/8-7-1-erfassen.mjs';
import { vergleichen8 } from './aufgaben/8-7-2-vergleichen.mjs';
import { quartile8 } from './aufgaben/8-7-3-quartile.mjs';
import { boxplots8 } from './aufgaben/8-7-4-boxplots.mjs';
import { beschreiben8 } from './aufgaben/8-7-x1-beschreiben.mjs';
const ERZEUGER = [
  // Kapitel 1 (ADR 0068)
  [81181181, ausklammern8],
  [81281281, summen8],
  [81381381, binome8],
  [81981181, binomRechteck8],
  [81481481, faktorisieren8],
  [81981281, rechentricks8],
  [81581581, klammergleichungen8],
  [81981381, ungleichungen8],
  [81681681, bruchgleichungen8],
  [81981481, verhaeltnis8],
  [81781781, formeln8],
  // Kapitel 2 (ADR 0069)
  [82182181, rechteck8],
  [82282281, () => berechnen8('8.2.2-D1', 'dreieck')],
  [82282282, () => fehlend8('8.2.2-D2', 'dreieck')],
  [82382381, () => berechnen8('8.2.3-P1', 'parallelogramm')],
  [82382382, () => fehlend8('8.2.3-P2', 'parallelogramm')],
  [82982181, drachen8],
  [82482481, () => berechnen8('8.2.4-T1', 'trapez')],
  [82482482, () => fehlend8('8.2.4-T2', 'trapez')],
  [82982281, falten8],
  [82582581, vielecke8],
  // Kapitel 3 (ADR 0070)
  [83183181, funktionen8],
  [83283281, gleichungen8],
  [83483481, linear8],
  [83683681, modell8],
  // Kapitel 4 (ADR 0071)
  [84184181, zweiVariablen8],
  [84384381, verfahren8],
  [84684681, vielfalt8],
  // Kapitel 5 (ADR 0072)
  [85185181, prozent8],
  [85285281, grundwert8], [85385381, zinsen8], [85485481, zeit8], [85585581, zinseszins8],
  // Kapitel 6 (ADR 0076)
  [86186181, prisma8], [86286281, netz8], [86386381, oberflaeche8], [86986181, zusammengesetzt8], [86486481, schraegbild8], [86586581, volumen8], [86986281, groesstesPrisma8],
  // Kapitel 7 (ADR 0077)
  [87187181, erfassen8], [87987181, beschreiben8], [87287281, vergleichen8], [87387381, quartile8], [87487481, boxplots8],
];
for (const [saat, erzeuge] of ERZEUGER) { setzeSaat(saat); erzeuge(); }
{ const offen = []; for (const a of aufgaben) { begruende(a, offen); ersterSchritt(a); } entdoppleSchritte(aufgaben); if (offen.length) throw new Error(`Grund fehlt:\n${offen.join('\n')}`); }

// Vorstufe (ADR 0037): Eine Brücke darf zu einem Lernziel aus einer früheren Klassenstufe führen. Die Aufgaben dieser Lernziele
// (Niveaustufen F, G und M) liegen als Kopie im Pool. Zuerst müssen deshalb die Pools der Klassen 5 bis 7 erzeugt sein (npm run pool).
const mitAufgaben = new Set(aufgaben.map((a) => a.lernziel));
const fremd = [...new Set(kapitel.flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).filter((l) => mitAufgaben.has(l.id)).flatMap((l) => l.voraussetzungen).filter((id) => !id.startsWith('8.')))].sort();
const frueher = [5, 6, 7].map((k) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${k}.json`, import.meta.url), 'utf8')));
const lernzieleFrueher = new Map(frueher.flatMap((p) => p.kapitel).flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).map((l) => [l.id, l]));
const vorstufe = {
  klassenstufen: [5, 6, 7],
  lernziele: fremd.map((id) => ({ id, text: lernzieleFrueher.get(id).text, ...(lernzieleFrueher.get(id).merkzettel && { merkzettel: lernzieleFrueher.get(id).merkzettel }) })),
  // Worterklärung am Wort (ADR 0056): die Wortspeicher und Grundwörter der früheren Klassen, jedes Wort einmal (die jüngste Klasse zuerst).
  woerter: fruehereWoerter([frueher[2], frueher[1], frueher[0]]),
  aufgaben: frueher.flatMap((p) => p.aufgaben).filter((a) => fremd.includes(a.lernziel) && a.niveau !== 'E'),
};

const pool = {
  version: 3,
  klassenstufe: 8,
  quelle: 'Bildungsplan 2016 Baden-Württemberg, Kapitelfolge nach Schnittpunkt Mathematik 8, Differenzierende Ausgabe (Klett)',
  fehlvorstellungen,
  kompetenzen: KOMPETENZEN,
  kapitel,
  grundwoerter: grundwoerter[8],
  aufgaben,
  vorstufe,
};
mkdirSync(new URL('../aufgabenpool/', import.meta.url), { recursive: true });
writeFileSync(new URL('../aufgabenpool/klasse-8.json', import.meta.url), JSON.stringify(pool, null, 1) + '\n');
console.log(`${aufgaben.length} Aufgaben geschrieben, dazu ${vorstufe.aufgaben.length} Aufgaben aus Klasse 5 bis 7 für Brücken (${fremd.length} Lernziele).`);
