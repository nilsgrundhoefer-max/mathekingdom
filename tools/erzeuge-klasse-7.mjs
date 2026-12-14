// Erzeugt aufgabenpool/klasse-7.json.
// Aufruf: node tools/erzeuge-klasse-7.mjs
// Wie in Klasse 5 und 6: fester Zufall, jedes Unterkapitel mit eigenem Erzeuger in tools/aufgaben/ und eigener Saat.

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { stelleAufgabeUm } from './operator.mjs';
import { kapitel } from './jahresplan-klasse-7.mjs';
import { grundwoerter, fruehereWoerter } from './grundwoerter.mjs';
import { aufgaben, fehlvorstellungen, setzeSaat, KOMPETENZEN } from './werkzeug.mjs';
import { begruende, ersterSchritt, entdoppleSchritte } from './begruende.mjs';
import { zahlen } from './aufgaben/7-1-1-zahlen.mjs';
import { koordinaten } from './aufgaben/7-1-x1-koordinaten.mjs';
import { vergleichen } from './aufgaben/7-1-2-vergleichen.mjs';
import { wege } from './aufgaben/7-1-x2-wege.mjs';
import { addieren } from './aufgaben/7-1-3-addieren.mjs';
import { subtrahieren } from './aufgaben/7-1-4-subtrahieren.mjs';
import { rechenvorteile } from './aufgaben/7-1-5-rechenvorteile.mjs';
import { multiplizieren } from './aufgaben/7-1-6-multiplizieren.mjs';
import { dividieren } from './aufgaben/7-1-7-dividieren.mjs';
import { verbindung } from './aufgaben/7-1-8-verbindung.mjs';
import { temperaturen } from './aufgaben/7-1-x3-temperaturen.mjs';
import { girokonto } from './aufgaben/7-1-x4-girokonto.mjs';
import { geradenkreuzung } from './aufgaben/7-2-1-geradenkreuzung.mjs';
import { namenFrei } from './aufgaben/7-2-figur.mjs';
import { winkelsumme } from './aufgaben/7-2-2-winkelsumme.mjs';
import { dreiecksformen } from './aufgaben/7-2-3-dreiecksformen.mjs';
import { konstruieren } from './aufgaben/7-2-4-konstruieren.mjs';
import { satzDesThales, tangenten } from './aufgaben/7-2-5-thales.mjs';
import { hoehen } from './aufgaben/7-2-6-hoehen.mjs';
import { ortslinien, umkreis, inkreis } from './aufgaben/7-2-7-ortslinien.mjs';
import { termUndWert } from './aufgaben/7-3-1-term-wert.mjs';
import { zusammenfassen } from './aufgaben/7-3-2-zusammenfassen.mjs';
import { produkte } from './aufgaben/7-3-3-produkte.mjs';
import { klammern } from './aufgaben/7-3-4-klammern.mjs';
import { ausmultiplizieren } from './aufgaben/7-3-5-ausmultiplizieren.mjs';
import { probieren } from './aufgaben/7-4-1-probieren.mjs';
import { umformen } from './aufgaben/7-4-2-umformen.mjs';
import { klammern as klammerGleichungen } from './aufgaben/7-4-3-klammern.mjs';
import { sachaufgaben } from './aufgaben/7-4-4-sachaufgaben.mjs';
import { vierecksformen } from './aufgaben/7-5-1-vierecksformen.mjs';
import { hausDerVierecke } from './aufgaben/7-5-x1-haus.mjs';
import { viereckeZeichnen } from './aufgaben/7-5-3-zeichnen.mjs';
import { regelmaessigeVielecke } from './aufgaben/7-5-x2-vielecke.mjs';
import { vierecksWinkel } from './aufgaben/7-5-2-winkelsumme.mjs';
import { proportional7 } from './aufgaben/7-6-1-proportional.mjs';
import { dreisatz7 } from './aufgaben/7-6-2-dreisatz.mjs';
import { antiproportional7 } from './aufgaben/7-6-3-antiproportional.mjs';
import { umgekehrt7 } from './aufgaben/7-6-4-umgekehrt.mjs';
import { darstellen7 } from './aufgaben/7-6-5-darstellen.mjs';
import { schaetzen7 } from './aufgaben/7-6-x1-schaetzen.mjs';
import { prozente7 } from './aufgaben/7-7-1-prozente.mjs';
import { vergleich7 } from './aufgaben/7-7-2-vergleich.mjs';
import { prozentband7 } from './aufgaben/7-7-x1-prozentband.mjs';
import { prozentsatz7 } from './aufgaben/7-7-3-prozentsatz.mjs';
import { prozentwert7 } from './aufgaben/7-7-4-prozentwert.mjs';
import { grundwert7 } from './aufgaben/7-7-5-grundwert.mjs';
import { diagramme7 } from './aufgaben/7-7-6-diagramme.mjs';
import { rabatt7 } from './aufgaben/7-7-x2-rabatt.mjs';
import { zufallsexperimente7 } from './aufgaben/7-8-1-zufallsexperimente.mjs';
import { wahrscheinlichkeiten7 } from './aufgaben/7-8-2-wahrscheinlichkeiten.mjs';
import { ereignisse7 } from './aufgaben/7-8-3-ereignisse.mjs';
import { zweiWuerfel7 } from './aufgaben/7-8-x1-zwei-wuerfel.mjs';

const ERZEUGER = [
  // Kapitel 1 (ADR 0043)
  [71171171, zahlen],
  [71971171, koordinaten],
  [71271271, vergleichen],
  [71971272, wege],
  [71371371, addieren],
  [71471471, subtrahieren],
  [71571571, rechenvorteile],
  [71671671, multiplizieren],
  [71771771, dividieren],
  [71871871, verbindung],
  [71971873, temperaturen],
  [71971874, girokonto],
  // Kapitel 2 (ADR 0044)
  [72172172, geradenkreuzung],
  [72272272, winkelsumme],
  [72372372, dreiecksformen],
  [72472472, konstruieren],
  [72572572, satzDesThales],
  [72971972, tangenten],
  [72672672, hoehen],
  [72772772, ortslinien],
  [72972973, umkreis],
  [72972974, inkreis],
  // Kapitel 3 (ADR 0061)
  [73173173, termUndWert],
  [73273273, zusammenfassen],
  [73373373, produkte],
  [73473473, klammern],
  [73573573, ausmultiplizieren],
  // Kapitel 4 (ADR 0062)
  [74174174, probieren],
  [74274274, umformen],
  [74374374, klammerGleichungen],
  [74474474, sachaufgaben],
  // Kapitel 5 (ADR 0063)
  [75175175, vierecksformen],
  [75975175, hausDerVierecke],
  [75275275, vierecksWinkel],
  [75375375, viereckeZeichnen],
  [75975275, regelmaessigeVielecke],
  // Kapitel 6 (ADR 0064)
  [76176176, proportional7],
  [76276276, dreisatz7],
  [76976176, schaetzen7],
  [76376376, antiproportional7],
  [76476476, umgekehrt7],
  [76576576, darstellen7],
  [77177177, prozente7],
  [77277277, vergleich7],
  [77977177, prozentband7],
  [77377377, prozentsatz7],
  [77477477, prozentwert7],
  [77577577, grundwert7],
  [77677677, diagramme7],
  [77977277, rabatt7],
  // Kapitel 8 (ADR 0066)
  [78178178, zufallsexperimente7],
  [78278278, wahrscheinlichkeiten7],
  [78378378, ereignisse7],
  [78978978, zweiWuerfel7],
];
for (const [saat, erzeuge] of ERZEUGER) { setzeSaat(saat); erzeuge(); }
{ const offen = []; for (const a of aufgaben) { begruende(a, offen); ersterSchritt(a); } entdoppleSchritte(aufgaben); if (offen.length) throw new Error(`Grund fehlt:\n${offen.join('\n')}`); }
// Operator am Satzanfang auch in den Kapiteln, die vor der Regel entstanden (ADR 0073): Fragen werden zu Aufträgen, Kennungen bleiben.
{ const offen = []; for (const a of aufgaben) if (/^7\.[12]\./.test(a.id)) stelleAufgabeUm(a, offen); if (offen.length) throw new Error(`Operator fehlt:\n${offen.join('\n')}`); }
// Kapitel 2: Punktnamen im Karogitter stehen frei (ADR 0044).
for (const a of aufgaben) if (/^7\.[25]\./.test(a.id)) { if (a.bild?.art === 'gitter') namenFrei(a.bild); if (a.gitter) namenFrei(a.gitter); }
// Mehrere Punkte antippen: Sagt der Text „alle“, verrät das Dashboard nicht, wie viele es sind. Sonst verlangt es genau so viele
// Punkte wie die Lösung hat; ein typischer Fehler mit anderer Anzahl ließe sich dann gar nicht abgeben.
for (const a of aufgaben) if (/^7\.[25]\./.test(a.id) && a.eingabe === 'punkte' && a.loesung.length > 1) {
  if (/\balle\b/.test(a.text)) a.offen = true;
  else a.typischeFehler = (a.typischeFehler ?? []).filter((f) => f.punkte.length === a.loesung.length);
}

// Rechter Winkel auf F und G (ADR 0108, Teststunde 7a vom 14.12.2026): Neben dem Quadrat mit Punkt steht „90°“.
// Ab M bleibt das Quadrat allein, das Zeichen ist dann bekannt.
const bilderVon = (a) => [a.bild, ...(a.teile ?? []).map((t) => t?.bild)].filter((b) => b?.art === 'figur');
for (const a of aufgaben) if (a.niveau === 'F' || a.niveau === 'G') for (const b of bilderVon(a)) for (const w of b.winkel ?? []) if (w.wert === 90 && !w.frage && !w.n) w.grad = true;

// Layout (Nils, 2026-11-21: „korrekte Darstellung und das Layout der Aufgaben“): Steht hinter einer Rechnung noch ein Auftrag
// („Kürze vollständig.“), beginnt er auf einer neuen Zeile. Sonst liest man ihn als Teil der Rechnung.
const AUFTRAG = /([^.?!:\n]) (Kürze vollständig|Gib das Ergebnis als|Kreuze alle an\.|Schreibe (?:das Ergebnis|eine|einen|sie) )/g;
for (const a of aufgaben) if (typeof a.text === 'string') a.text = a.text.replace(AUFTRAG, '$1\n$2');

// Vorstufe (ADR 0037): Eine Brücke darf zu einem Lernziel aus Klasse 5 oder 6 führen. Die Aufgaben dieser Lernziele (Niveaustufen F, G und M)
// liegen als Kopie im Pool. Zuerst müssen deshalb die Pools der Klassen 5 und 6 erzeugt sein (npm run pool).
const mitAufgaben = new Set(aufgaben.map((a) => a.lernziel));
const fremd = [...new Set(kapitel.flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).filter((l) => mitAufgaben.has(l.id)).flatMap((l) => l.voraussetzungen).filter((id) => !id.startsWith('7.')))].sort();
const frueher = [5, 6].map((k) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${k}.json`, import.meta.url), 'utf8')));
const lernzieleFrueher = new Map(frueher.flatMap((p) => p.kapitel).flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele).map((l) => [l.id, l]));
const vorstufe = {
  klassenstufen: [5, 6],
  lernziele: fremd.map((id) => ({ id, text: lernzieleFrueher.get(id).text, ...(lernzieleFrueher.get(id).merkzettel && { merkzettel: lernzieleFrueher.get(id).merkzettel }) })),
  // Worterklärung am Wort (ADR 0056): die Wortspeicher und Grundwörter der Klassen 6 und 5, jedes Wort einmal (Klasse 6 zuerst).
  woerter: fruehereWoerter([frueher[1], frueher[0]]),
  aufgaben: frueher.flatMap((p) => p.aufgaben).filter((a) => fremd.includes(a.lernziel) && a.niveau !== 'E'),
};

const pool = {
  version: 3,
  klassenstufe: 7,
  quelle: 'Bildungsplan 2016 Baden-Württemberg, Kapitelfolge nach Schnittpunkt Mathematik 7, Differenzierende Ausgabe (Klett)',
  fehlvorstellungen,
  kompetenzen: KOMPETENZEN,
  kapitel,
  grundwoerter: grundwoerter[7],
  aufgaben,
  vorstufe,
};
mkdirSync(new URL('../aufgabenpool/', import.meta.url), { recursive: true });
writeFileSync(new URL('../aufgabenpool/klasse-7.json', import.meta.url), JSON.stringify(pool, null, 1) + '\n');
console.log(`${aufgaben.length} Aufgaben geschrieben, dazu ${vorstufe.aufgaben.length} Aufgaben aus Klasse 5 und 6 für Brücken (${fremd.length} Lernziele).`);
