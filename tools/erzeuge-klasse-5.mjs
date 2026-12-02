// Erzeugt aufgabenpool/klasse-5.json.
// Aufruf: node tools/erzeuge-klasse-5.mjs
// Der Zufall ist fest geimpft: Gleicher Code ergibt immer dieselbe Datei.
// Jedes Unterkapitel hat seinen eigenen Erzeuger in tools/aufgaben/ und eine eigene Saat.
// So bleiben die Aufgaben der anderen Unterkapitel unverändert, wenn eines überarbeitet wird.

import { writeFileSync, mkdirSync } from 'node:fs';
import { kapitel } from './jahresplan-klasse-5.mjs';
import { grundwoerter } from './grundwoerter.mjs';
import { aufgaben, fehlvorstellungen, setzeSaat, KOMPETENZEN } from './werkzeug.mjs';
import { begruende, ersterSchritt, entdoppleSchritte } from './begruende.mjs';
import { stelleAufgabeUm } from './operator.mjs';
import { datenUndDiagramme } from './aufgaben/5-1-daten.mjs';
import { zahlenstrahlUndStellenwerte } from './aufgaben/5-2-1-zahlenstrahl.mjs';
import { grosseZahlen } from './aufgaben/5-2-2-grosse-zahlen.mjs';
import { rundenAufgaben } from './aufgaben/5-2-3-runden.mjs';
import { schaetzenAufgaben } from './aufgaben/5-2-4-schaetzen.mjs';
import { zweiersystem } from './aufgaben/5-2-5-zweiersystem.mjs';
import { roemischeZahlzeichen } from './aufgaben/5-2-x1-roemisch.mjs';
import { kopfrechnen } from './aufgaben/5-3-1-kopfrechnen.mjs';
import { addieren } from './aufgaben/5-3-2-addieren.mjs';
import { subtrahieren } from './aufgaben/5-3-3-subtrahieren.mjs';
import { klammern } from './aufgaben/5-3-4-klammern.mjs';
import { rechengesetze } from './aufgaben/5-3-5-rechengesetze.mjs';
import { einmaleins } from './aufgaben/5-4-1-einmaleins.mjs';
import { dividieren } from './aufgaben/5-4-5-dividieren.mjs';
import { multiplizieren } from './aufgaben/5-4-2-multiplizieren.mjs';
import { rechenvorteile } from './aufgaben/5-4-3-rechenvorteile.mjs';
import { potenzen } from './aufgaben/5-4-4-potenzen.mjs';
import { punktVorStrich } from './aufgaben/5-4-6-punkt-vor-strich.mjs';
import { verteilungsgesetz } from './aufgaben/5-4-7-verteilungsgesetz.mjs';
import { zahlenmuster } from './aufgaben/5-4-x1-zahlenmuster.mjs';
import { streckeUndGerade } from './aufgaben/5-5-1-strecke.mjs';
import { senkrechte } from './aufgaben/5-5-2-senkrecht.mjs';
import { parallele } from './aufgaben/5-5-3-parallel.mjs';
import { koordinatensystem } from './aufgaben/5-5-4-koordinaten.mjs';
import { entfernungUndAbstand } from './aufgaben/5-5-5-abstand.mjs';
import { symmetrie } from './aufgaben/5-5-6-symmetrie.mjs';
import { vierecke } from './aufgaben/5-5-7-vierecke.mjs';
import { groessenSchaetzen } from './aufgaben/5-6-1-schaetzen.mjs';
import { geld } from './aufgaben/5-6-2-geld.mjs';
import { zeit } from './aufgaben/5-6-3-zeit.mjs';
import { gewicht } from './aufgaben/5-6-4-gewicht.mjs';
import { laenge } from './aufgaben/5-6-5-laenge.mjs';
import { massstab } from './aufgaben/5-6-6-massstab.mjs';
import { sachaufgaben } from './aufgaben/5-6-7-sachaufgaben.mjs';
import { alltag } from './aufgaben/5-6-x1-alltag.mjs';
import { kreise } from './aufgaben/5-7-1-kreise.mjs';
import { winkelVergleichen } from './aufgaben/5-7-2-winkel.mjs';
import { winkelarten } from './aufgaben/5-7-3-winkelarten.mjs';
import { gradnetz } from './aufgaben/5-7-x1-gradnetz.mjs';
import { messenUndZeichnen } from './aufgaben/5-7-4-messen.mjs';
import { dreiecke } from './aufgaben/5-7-x2-dreiecke.mjs';
import { flaechenVergleichen } from './aufgaben/5-8-1-vergleichen.mjs';
import { flaechenmasse } from './aufgaben/5-8-2-flaechenmasse.mjs';
import { flaechenSchaetzen } from './aufgaben/5-8-x1-schaetzen.mjs';
import { rechteck } from './aufgaben/5-8-3-rechteck.mjs';
import { zusammengesetzt } from './aufgaben/5-8-4-zusammengesetzt.mjs';
import { bruchschreibweise } from './aufgaben/5-9-1-bruchschreibweise.mjs';
import { bruchteile } from './aufgaben/5-9-2-bruchteile.mjs';
import { dezimalschreibweise } from './aufgaben/5-9-3-dezimal.mjs';

const ERZEUGER = [
  [51151151, datenUndDiagramme],
  [52152152, zahlenstrahlUndStellenwerte], [52252252, grosseZahlen], [52352352, rundenAufgaben], [52452452, schaetzenAufgaben], [52552552, zweiersystem], [52952952, roemischeZahlzeichen],
  [53153153, kopfrechnen], [53253253, addieren], [53353353, subtrahieren], [53453453, klammern], [53553553, rechengesetze],
  [54154154, einmaleins], [54254254, multiplizieren], [54354354, rechenvorteile], [54454454, potenzen], [54554554, dividieren], [54654654, punktVorStrich], [54754754, verteilungsgesetz], [54954954, zahlenmuster],
  // Kapitel 5 (ADR 0032)
  [55155155, streckeUndGerade],
  [55255255, senkrechte],
  [55355355, parallele],
  [55455455, koordinatensystem],
  [55555155, entfernungUndAbstand],
  [55655655, symmetrie],
  [55755755, vierecke],
  // Kapitel 6 (ADR 0033)
  [56156156, groessenSchaetzen],
  [56256256, geld],
  [56356356, zeit],
  [56456456, gewicht],
  [56556556, laenge],
  [56656656, massstab],
  [56756756, sachaufgaben],
  [56856856, alltag],
  // Kapitel 7 (ADR 0034)
  [57157157, kreise],
  [57257257, winkelVergleichen],
  [57357357, winkelarten],
  [57957957, gradnetz],
  [57457457, messenUndZeichnen],
  [57857857, dreiecke],
  // Kapitel 8 (ADR 0035)
  [58158158, flaechenVergleichen],
  [58258258, flaechenmasse],
  [58958958, flaechenSchaetzen],
  [58358358, rechteck],
  [58458458, zusammengesetzt],
  // Kapitel 9 (ADR 0036)
  [59159159, bruchschreibweise],
  [59259259, bruchteile],
  [59359359, dezimalschreibweise],
];
for (const [saat, erzeuge] of ERZEUGER) { setzeSaat(saat); erzeuge(); }
{ const offen = []; for (const a of aufgaben) { begruende(a, offen); ersterSchritt(a); } entdoppleSchritte(aufgaben); if (offen.length) throw new Error(`Grund fehlt:\n${offen.join('\n')}`); }
// Operator am Satzanfang auch in Klasse 5 (ADR 0075): Fragen werden zu Aufträgen, Kennungen bleiben.
{ const offen = []; for (const a of aufgaben) stelleAufgabeUm(a, offen); if (offen.length) throw new Error(`Operator fehlt:\n${offen.join('\n')}`); }

const pool = {
  version: 3,
  klassenstufe: 5,
  quelle: 'Bildungsplan 2016 Baden-Württemberg, Kapitelfolge nach Schnittpunkt 5 (Klett)',
  fehlvorstellungen,
  kompetenzen: KOMPETENZEN,
  kapitel,
  grundwoerter: grundwoerter[5],
  aufgaben,
};
mkdirSync(new URL('../aufgabenpool/', import.meta.url), { recursive: true });
writeFileSync(new URL('../aufgabenpool/klasse-5.json', import.meta.url), JSON.stringify(pool, null, 1) + '\n');
console.log(`${aufgaben.length} Aufgaben geschrieben.`);
