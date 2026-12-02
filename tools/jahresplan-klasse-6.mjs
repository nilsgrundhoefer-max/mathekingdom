// Jahresplan Klasse 6 nach Schnittpunkt Mathematik 6, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-745361-4).
// Quelle und Erläuterungen: docs/jahresplan-klasse-6.md und ADR 0037.
// Die Nummern der Unterkapitel stehen wie im Buch. Lerneinheiten mit der Marke MK (Medienkompetenz) fehlen, deshalb gibt es Lücken.
// `ab`: Marke M oder E des Buchs (Niveau-Meilenstein, ADR 0037). Das Dashboard wertet sie aus, sobald es dazu Aufgaben gibt.

import { merkzettel6 } from './merkzettel/klasse-6.mjs';
import { merkzettel2, wortspeicher2, voraussetzungen2, grundlagen2 } from './jahresplan-6-2.mjs';
import { lernziele3, merkzettel3, wortspeicher3, voraussetzungen3, grundlagen3, bp6 } from './jahresplan-6-3.mjs';
import { lernziele4, merkzettel4, wortspeicher4, voraussetzungen4, grundlagen4, bp4 } from './jahresplan-6-4.mjs';
import { lernziele5, merkzettel5, wortspeicher5, voraussetzungen5, grundlagen5, bp5 } from './jahresplan-6-5.mjs';
import { lernziele66, merkzettel66, wortspeicher66, voraussetzungen66, grundlagen66, bp66 } from './jahresplan-6-6.mjs';
import { lernziele67, merkzettel67, wortspeicher67, voraussetzungen67, grundlagen67, bp67 } from './jahresplan-6-7.mjs';
import { lernziele68, merkzettel68, wortspeicher68, voraussetzungen68, grundlagen68, bp68 } from './jahresplan-6-8.mjs';
import { lernziele69, merkzettel69, wortspeicher69, voraussetzungen69, grundlagen69, bp69 } from './jahresplan-6-9.mjs';
import { lernziele610, merkzettel610, wortspeicher610, voraussetzungen610, grundlagen610, bp610 } from './jahresplan-6-10.mjs';

// `pflicht` (ADR 0044, 0045): Ein Meilenstein ist erst ab dieser Stufe verbindlich, hat aber Aufgaben auf allen Stufen.
// `bp`: der Standard im Bildungsplan 2016 je Lernziel (ADR 0045, Quelle docs/quellen/niveaustufen-klasse-6.md).
const uk = (nr, titel, lernziele, ab = null, { pflicht = null } = {}) => ({ nr, titel, lernziele, ab, pflicht, extra: false });
// Abstecher (ADR 0073, wie Klasse 7): freiwillig für alle, Kennung 6.k.X1 nach dem Unterkapitel, hinter dem er steht.
const ex = (titel, lernziele) => ({ nr: null, titel, lernziele, ab: null, pflicht: null, extra: true });

const roh = [
  ['Brüche', [
    // Feinere Lernziele (Nils, 2026-11-24). Die Kürzel meiden F, G, M und E, damit sie nicht mit einer Niveaustufe verwechselt werden.
    uk(1, 'Brüche', {
      B1: 'Ich kann Bruchteile an Bildern erkennen und darstellen, auch wenn sie größer als ein Ganzes sind.',
      B2: 'Ich kann gemischte Zahlen und Brüche ineinander umwandeln.',
    }),
    uk(2, 'Brüche erweitern', {
      W1: 'Ich kann einen Bruch mit einer gegebenen Zahl erweitern.',
      W2: 'Ich kann einen Bruch auf einen gegebenen Nenner erweitern und gleichwertige Brüche erkennen.',
    }),
    uk(3, 'Brüche kürzen', {
      K1: 'Ich kann einen Bruch mit einer gegebenen Zahl kürzen.',
      K2: 'Ich kann einen Bruch vollständig kürzen.',
    }),
    ex('Teiler und Teilbarkeit', {
      R1: 'Ich kann Teiler einer Zahl finden und mit Teilbarkeitsregeln prüfen, ob eine Zahl teilbar ist.',
    }),
    uk(4, 'Brüche vergleichen und ordnen', {
      V1: 'Ich kann Brüche mit gleichem Nenner oder gleichem Zähler vergleichen.',
      V2: 'Ich kann Brüche mit verschiedenen Nennern vergleichen und ordnen.',
    }),
    uk(5, 'Brüche und Größen', {
      T1: 'Ich kann den Bruchteil einer Größe berechnen.',
      T2: 'Ich kann vom Bruchteil auf das Ganze schließen und Anteile als Bruch angeben.',
    }),
    uk(6, 'Brüche am Zahlenstrahl', {
      Z1: 'Ich kann Brüche am Zahlenstrahl ablesen.',
      Z2: 'Ich kann Brüche am Zahlenstrahl eintragen.',
    }),
  ]],
  ['Rechnen mit Brüchen', [
    // Feinere Lernziele (Nils, 2026-11-24, ADR 0038). 2.6 trägt im Buch die Marke M: ein Niveau-Meilenstein mit Aufgaben nur auf M und E.
    uk(1, 'Gleichnamige Brüche addieren und subtrahieren', {
      A1: 'Ich kann gleichnamige Brüche addieren und subtrahieren.',
      A2: 'Ich kann gemischte Zahlen mit gleichem Nenner addieren und subtrahieren und zum Ganzen ergänzen.',
    }),
    uk(2, 'Ungleichnamige Brüche addieren und subtrahieren', {
      U1: 'Ich kann ungleichnamige Brüche addieren und subtrahieren, wenn ein Nenner ein Vielfaches des anderen ist.',
      U2: 'Ich kann zu ungleichnamigen Brüchen einen gemeinsamen Nenner finden und sie dann addieren und subtrahieren.',
    }),
    uk(3, 'Brüche vervielfachen', {
      V1: 'Ich kann einen Bruch mit einer natürlichen Zahl multiplizieren.',
      V2: 'Ich kann gemischte Zahlen vervielfachen und Sachaufgaben dazu lösen.',
    }),
    uk(4, 'Brüche teilen', {
      T1: 'Ich kann einen Bruch durch eine natürliche Zahl dividieren.',
      T2: 'Ich kann Sachaufgaben lösen, in denen ein Bruchteil gerecht verteilt wird.',
    }),
    uk(5, 'Brüche multiplizieren', {
      P1: 'Ich kann Brüche miteinander multiplizieren und dabei vorher kürzen.',
      P2: 'Ich kann den Bruchteil von einem Bruchteil bestimmen und Sachaufgaben dazu lösen.',
    }),
    uk(6, 'Brüche dividieren', {
      D1: 'Ich kann durch einen Bruch dividieren.',
      D2: 'Ich kann mit gemischten Zahlen dividieren und Sachaufgaben dazu lösen.',
    }, 'M'),
    uk(7, 'Punkt vor Strich und Klammern', {
      R1: 'Ich kann beim Rechnen mit Brüchen die Regel „Punkt vor Strich“ anwenden.',
      R2: 'Ich kann Rechenausdrücke mit Brüchen und Klammern berechnen und geschickt rechnen.',
    }),
  ]],
  ['Körper', [
    // Feinere Lernziele (Nils, 2026-11-25, ADR 0045). 3.2 und 3.3 sind Pflicht ab Gold.
    uk(1, 'Quader und ihre Netze', lernziele3[1]),
    uk(2, 'Schrägbilder von Quadern', lernziele3[2], null, { pflicht: 'M' }),
    uk(3, 'Grundriss und Aufriss', lernziele3[3], null, { pflicht: 'M' }),
    uk(4, 'Prisma', lernziele3[4]),
    uk(5, 'Pyramide', lernziele3[5]),
    uk(6, 'Zylinder, Kegel und Kugel', lernziele3[6]),
    uk(8, 'Kopfgeometrie im Raum', lernziele3[8]),
  ]],
  ['Dezimalzahlen', [
    // Feinere Lernziele (Nils, 2026-11-25, ADR 0047). 4.6 trägt im Buch die Marke M: ein Niveau-Meilenstein mit Aufgaben nur auf M und E.
    uk(1, 'Dezimalschreibweise', lernziele4[1]),
    uk(2, 'Dezimalzahlen vergleichen und ordnen', lernziele4[2]),
    uk(3, 'Dezimalzahlen runden', lernziele4[3]),
    uk(5, 'Umwandeln durch Erweitern und Kürzen', lernziele4[5]),
    uk(6, 'Umwandeln durch Dividieren', lernziele4[6], 'M'),
    uk(7, 'Dezimalzahlen, Brüche und Prozentangaben', lernziele4[7]),
  ]],
  ['Rechnen mit Dezimalzahlen', [
    // Feinere Lernziele (Nils, 2026-11-25, ADR 0048). Keine Marken im Buch: alle Meilensteine auf allen Niveaustufen.
    uk(1, 'Dezimalzahlen addieren und subtrahieren', lernziele5[1]),
    uk(2, 'Mit Stufenzahlen multiplizieren und dividieren', lernziele5[2]),
    uk(3, 'Dezimalzahlen multiplizieren', lernziele5[3]),
    uk(4, 'Dezimalzahlen dividieren', lernziele5[4]),
    uk(5, 'Verbindung der Rechenarten', lernziele5[5]),
  ]],
  ['Berechnungen am Quader', [
    uk(1, 'Oberflächeninhalt des Quaders', lernziele66[1]),
    uk(2, 'Volumen vergleichen', lernziele66[2]),
    uk(3, 'Volumeneinheiten', lernziele66[3]),
    uk(4, 'Volumen des Quaders', lernziele66[4]),
    uk(5, 'Zusammengesetzte Körper', lernziele66[5]),
  ]],
  ['Zuordnungen', [
    uk(1, 'Zuordnungen und ihre Darstellungen', lernziele67[1]),
    uk(2, 'Proportionale Zuordnungen', lernziele67[2]),
    uk(5, 'Schaubilder proportionaler Zuordnungen', lernziele67[5]),
    uk(6, 'Dreisatz', lernziele67[6]),
    uk(7, 'Antiproportionale Zuordnungen', lernziele67[7], 'E'),
    uk(8, 'Dreisatz bei antiproportionalen Zuordnungen', lernziele67[8], 'E'),
  ]],
  ['Daten auswerten und darstellen', [
    uk(1, 'Daten erheben und Stichproben auswählen', lernziele68[1]),
    uk(2, 'Daten mithilfe von Kenngrößen auswerten', lernziele68[2]),
    uk(4, 'Absolute und relative Häufigkeit', lernziele68[4]),
    uk(5, 'Kreis- und Streifendiagramme lesen', lernziele68[5]),
    uk(6, 'Daten darstellen', lernziele68[6], 'M'),
  ]],
  ['Rationale Zahlen', [
    uk(1, 'Ganze Zahlen', lernziele69[1]),
    uk(2, 'Rationale Zahlen', lernziele69[2]),
    uk(3, 'Rationale Zahlen vergleichen und ordnen', lernziele69[3]),
    uk(4, 'Zunahme und Abnahme', lernziele69[4]),
    uk(5, 'Rationale Zahlen addieren und subtrahieren', lernziele69[5], 'E'),
    uk(6, 'Rationale Zahlen multiplizieren und dividieren', lernziele69[6], 'E'),
  ]],
  ['Flächenberechnungen', [
    // Das ganze Kapitel trägt im Buch die Marke E (ADR 0045, 0060): Aufgaben nur auf E, 24 je Lernziel.
    uk(1, 'Dreieck', lernziele610[1], 'E'),
    uk(2, 'Parallelogramm', lernziele610[2], 'E'),
    uk(3, 'Trapez', lernziele610[3], 'E'),
    uk(4, 'Kreis', lernziele610[4], 'E'),
    uk(5, 'Zusammengesetzte Figuren', lernziele610[5], 'E'),
  ]],
];

// Merkzettel je Unterkapitel: Regeln, ein Beispiel und ein Satz für das Heft.
export const merkzettel = {
  '6.1.1': {
    heft: 'Zeichne den Bruchstrich mit dem Lineal. Bei einer gemischten Zahl stehen die Ganzen groß vor dem Bruch.',
  },
  '6.1.2': {
    heft: 'Schreibe die Zahl, mit der du erweiterst, klein über das Gleichheitszeichen.',
  },
  '6.1.3': {
    heft: 'Schreibe jeden Schritt hin. Ein Ergebnis ist erst fertig, wenn du nicht mehr kürzen kannst.',
  },
  '6.1.X1': {
    heft: 'Schreibe die Teilbarkeitsregeln für 2, 3, 5, 9 und 10 untereinander ins Heft, jede mit einem Beispiel.',
  },
  '6.1.4': {
    heft: 'Schreibe die erweiterten Brüche unter die alten. Setze erst dann das Zeichen < oder >.',
  },
  '6.1.5': {
    heft: 'Schreibe beide Schritte untereinander. Vergiss die Einheit nicht.',
  },
  '6.1.6': {
    heft: 'Wähle die Länge für ein Ganzes so, dass sie sich gut teilen lässt: für Viertel zum Beispiel 4 oder 8 Kästchen.',
  },
  ...merkzettel2,
  ...merkzettel3,
  ...merkzettel4,
  ...merkzettel5,
  ...merkzettel66,
  ...merkzettel67,
  ...merkzettel68,
  ...merkzettel69,
  ...merkzettel610,
};

// Wortspeicher je Unterkapitel: Wort, Niveaustufe, ab der es gezeigt und benutzt wird, und Erklärung.
const w = (wort, ab, erklaerung) => ({ wort, ab, erklaerung });
export const wortspeicher = {
  '6.1.1': [
    w('Bruch', 'F', 'Eine Zahl aus Zähler und Nenner mit einem Bruchstrich dazwischen. Sie nennt einen Teil vom Ganzen.'),
    w('Zähler', 'F', 'Die Zahl über dem Bruchstrich. Sie zählt die Teile.'),
    w('Nenner', 'F', 'Die Zahl unter dem Bruchstrich. Sie sagt, in wie viele gleich große Teile das Ganze geteilt ist.'),
    w('Ganzes', 'F', 'Alles zusammen, bevor geteilt wird: die ganze Pizza, der ganze Streifen.'),
    w('gemischte Zahl', 'F', 'Eine Zahl aus Ganzen und einem Bruch, zum Beispiel 1 1⁄2.'),
    w('Stammbruch', 'G', 'Ein Bruch mit dem Zähler 1, zum Beispiel 1⁄4.'),
    w('unechter Bruch', 'G', 'Ein Bruch, der größer als ein Ganzes ist: Der Zähler ist größer als der Nenner.'),
    w('umwandeln', 'G', 'Dieselbe Zahl anders schreiben: 5⁄4 = 1 1⁄4.'),
    w('Scheinbruch', 'M', 'Ein Bruch, der eine natürliche Zahl ist, zum Beispiel 8⁄4 = 2.'),
  ],
  '6.1.2': [
    w('erweitern', 'F', 'Zähler und Nenner mit derselben Zahl malnehmen. Der Wert bleibt gleich.'),
    w('Wert', 'F', 'Wie viel ein Bruch vom Ganzen ist.'),
    w('gleichwertig', 'G', 'Zwei Brüche sind gleichwertig, wenn sie gleich viel vom Ganzen sind: 1⁄2 und 2⁄4.'),
    w('Erweiterungszahl', 'G', 'Die Zahl, mit der du Zähler und Nenner malnimmst.'),
    w('Vielfaches', 'M', 'Das Ergebnis, wenn du eine Zahl mit 1, 2, 3 und so weiter malnimmst. 12 ist ein Vielfaches von 4.'),
  ],
  '6.1.3': [
    w('kürzen', 'F', 'Zähler und Nenner durch dieselbe Zahl teilen. Der Wert bleibt gleich.'),
    w('teilbar', 'F', 'Eine Zahl ist durch eine andere teilbar, wenn beim Teilen kein Rest bleibt.'),
    w('Kürzungszahl', 'G', 'Die Zahl, durch die du Zähler und Nenner teilst.'),
    w('vollständig', 'G', 'Ein Bruch ist vollständig gekürzt, wenn du nicht mehr weiter kürzen kannst.'),
    w('Quersumme', 'G', 'Die Summe aller Ziffern einer Zahl. Die Quersumme von 27 ist 2 + 7 = 9.'),
    w('Teiler', 'M', 'Eine Zahl, durch die sich eine andere ohne Rest teilen lässt. 3 ist ein Teiler von 12.'),
    w('ggT', 'E', 'Der größte gemeinsame Teiler von zwei Zahlen. Kürzt du mit ihm, ist der Bruch in einem Schritt vollständig gekürzt.'),
  ],
  '6.1.X1': [
    w('Teiler', 'F', 'Eine Zahl, durch die sich eine andere ohne Rest teilen lässt. 3 ist ein Teiler von 12.'),
    w('Vielfaches', 'F', 'Das Ergebnis, wenn du eine Zahl mit 1, 2, 3 und so weiter malnimmst. 12 ist ein Vielfaches von 3.'),
    w('teilbar', 'F', 'Eine Zahl ist durch eine andere teilbar, wenn beim Teilen kein Rest bleibt.'),
    w('Quersumme', 'G', 'Die Summe aller Ziffern einer Zahl. Die Quersumme von 27 ist 2 + 7 = 9.'),
    w('Primzahl', 'G', 'Eine Zahl mit genau zwei Teilern: 1 und sich selbst. 2, 3, 5 und 7 sind Primzahlen. 1 ist keine Primzahl.'),
    w('Primfaktorzerlegung', 'M', 'Eine Zahl als Produkt von Primzahlen schreiben: 60 = 2 · 2 · 3 · 5.'),
    w('kgV', 'M', 'Das kleinste gemeinsame Vielfache von zwei Zahlen. Das kgV von 4 und 6 ist 12.'),
  ],
  '6.1.4': [
    w('vergleichen', 'F', 'Herausfinden, welcher Bruch größer oder kleiner ist.'),
    w('ordnen', 'F', 'Brüche der Größe nach in eine Reihe bringen.'),
    w('Zeichen', 'F', 'Das Zeichen < heißt „kleiner als“, das Zeichen > heißt „größer als“. Die Spitze zeigt zur kleineren Zahl.'),
    w('gemeinsamer Nenner', 'G', 'Ein Nenner, auf den du beide Brüche erweitern kannst.'),
    w('gleichnamig', 'M', 'Brüche mit demselben Nenner heißen gleichnamig.'),
    w('Hauptnenner', 'E', 'Der kleinste gemeinsame Nenner von zwei oder mehr Brüchen.'),
  ],
  '6.1.5': [
    w('Anteil', 'F', 'Der Teil vom Ganzen, um den es geht, als Bruch geschrieben.'),
    w('Bruchteil', 'F', 'Ein Teil vom Ganzen, mit einem Bruch angegeben.'),
    w('Einheit', 'F', 'Das Maß hinter der Zahl, zum Beispiel m, kg oder min.'),
    w('Maßzahl', 'G', 'Die Zahl vor der Einheit. Bei 20 kg ist 20 die Maßzahl.'),
    w('rückwärts', 'M', 'Vom Teil zurück zum Ganzen rechnen.'),
  ],
  '6.1.6': [
    w('Zahlenstrahl', 'F', 'Eine Linie mit Strichen in gleichen Abständen. Jede Zahl hat darauf ihren Platz.'),
    w('Teilstrich', 'F', 'Ein kleiner Strich am Zahlenstrahl.'),
    w('Abstand', 'F', 'Das Stück zwischen zwei Teilstrichen.'),
    w('Einteilung', 'G', 'In wie viele Abstände ein Ganzes am Zahlenstrahl geteilt ist.'),
    w('verfeinern', 'M', 'Jeden Abstand noch einmal teilen. Aus Vierteln werden so Achtel.'),
  ],
  ...wortspeicher2,
  ...wortspeicher3,
  ...wortspeicher4,
  ...wortspeicher5,
  ...wortspeicher66,
  ...wortspeicher67,
  ...wortspeicher68,
  ...wortspeicher69,
  ...wortspeicher610,
};

// Voraussetzungen (ADR 0017): Lernziele, auf denen ein Lernziel aufbaut. Sie dürfen in Klasse 5 liegen (ADR 0037).
const voraussetzungen = {
  '6.1.1-B1': ['5.9.1-B1', '5.9.1-B2'],
  '6.1.1-B2': ['6.1.1-B1', '5.4.5-D4'],
  '6.1.2-W1': ['6.1.1-B1', '5.4.1-K1'],
  '6.1.2-W2': ['6.1.2-W1', '5.4.1-K2'],
  '6.1.3-K1': ['6.1.2-W1', '5.4.1-K2'],
  '6.1.3-K2': ['6.1.3-K1'],
  '6.1.X1-R1': ['5.4.1-K2'],
  '6.1.4-V1': ['6.1.1-B1', '5.9.1-B3'],
  '6.1.4-V2': ['6.1.4-V1', '6.1.2-W2'],
  '6.1.5-T1': ['6.1.1-B1', '5.9.2-T1'],
  '6.1.5-T2': ['6.1.5-T1', '5.9.2-T2'],
  '6.1.6-Z1': ['6.1.1-B2', '5.2.1-N1'],
  '6.1.6-Z2': ['6.1.6-Z1', '6.1.2-W2'],
  ...voraussetzungen2,
  ...voraussetzungen3,
  ...voraussetzungen4,
  ...voraussetzungen5,
  ...voraussetzungen66,
  ...voraussetzungen67,
  ...voraussetzungen68,
  ...voraussetzungen69,
  ...voraussetzungen610,
};

// Grundlage (ADR 0015): der Baustein, den die Förderstufe F übt. Er steht im Hinweis für die Lehrkraft.
const grundlagen = {
  '6.1.1-B1': 'An Kreis und Streifen zählen: Wie viele Teile hat ein Ganzes, wie viele sind gefärbt?',
  '6.1.1-B2': 'An zwei Kreisen sehen: Ein ganzer Kreis und ein Viertel sind zusammen fünf Viertel',
  '6.1.2-W1': 'Am Streifen jedes Teil halbieren: Aus einem Halben werden zwei Viertel, der gefärbte Teil bleibt gleich groß',
  '6.1.2-W2': 'Zwei Streifen untereinander vergleichen: Welche Brüche färben gleich viel?',
  '6.1.3-K1': 'Am Streifen je zwei Teile zusammenfassen: Aus zwei Vierteln wird ein Halbes',
  '6.1.3-K2': 'Zähler und Nenner durch 2 teilen, solange beide gerade sind',
  '6.1.X1-R1': 'Plättchen in gleich lange Reihen legen: Geht es ohne Rest auf, ist die Reihenlänge ein Teiler',
  '6.1.4-V1': 'Zwei Streifen mit gleich vielen Teilen vergleichen: Wo ist mehr gefärbt?',
  '6.1.4-V2': 'Zwei Brüche an Streifen untereinander vergleichen, bei denen ein Nenner das Doppelte des anderen ist',
  '6.1.5-T1': 'Eine Größe gerecht teilen und mehrere Teile nehmen: drei Viertel von 8 kg',
  '6.1.5-T2': 'Von einem Teil auf das Ganze schließen: Ein Viertel sind 5 kg, wie viel sind vier Viertel?',
  '6.1.6-Z1': 'Am Zahlenstrahl von 0 bis 1 die Abstände zählen und einen Bruch ablesen',
  '6.1.6-Z2': 'Am Zahlenstrahl von 0 bis 1 so viele Abstände gehen, wie der Zähler sagt',
  ...grundlagen2,
  ...grundlagen3,
  ...grundlagen4,
  ...grundlagen5,
  ...grundlagen66,
  ...grundlagen67,
  ...grundlagen68,
  ...grundlagen69,
  ...grundlagen610,
};

// IDs: Kapitel "6.1", Unterkapitel "6.1.3", Lernziel "6.1.3-K2". Unterkapitel ohne feine Lernziele haben "6.2.1-L1".
export const kapitel = roh.map(([titel, unterkapitel], k) => { let extraNr = 0; return {
  id: `6.${k + 1}`,
  titel,
  unterkapitel: unterkapitel.map((u) => {
    const id = u.extra ? `6.${k + 1}.X${++extraNr}` : `6.${k + 1}.${u.nr}`;
    const paare = Array.isArray(u.lernziele) ? u.lernziele.map((text, i) => [`L${i + 1}`, text]) : Object.entries(u.lernziele);
    const lernziele = paare.map(([kurz, text]) => ({ id: `${id}-${kurz}`, text, ...(merkzettel6[`${id}-${kurz}`] && { merkzettel: merkzettel6[`${id}-${kurz}`] }), voraussetzungen: voraussetzungen[`${id}-${kurz}`] ?? [], ...(grundlagen[`${id}-${kurz}`] && { grundlage: grundlagen[`${id}-${kurz}`] }), ...((bp6[`${id}-${kurz}`] ?? bp4[`${id}-${kurz}`] ?? bp5[`${id}-${kurz}`] ?? bp66[`${id}-${kurz}`] ?? bp67[`${id}-${kurz}`] ?? bp68[`${id}-${kurz}`] ?? bp69[`${id}-${kurz}`] ?? bp610[`${id}-${kurz}`]) && { bp: bp6[`${id}-${kurz}`] ?? bp4[`${id}-${kurz}`] ?? bp5[`${id}-${kurz}`] ?? bp66[`${id}-${kurz}`] ?? bp67[`${id}-${kurz}`] ?? bp68[`${id}-${kurz}`] ?? bp69[`${id}-${kurz}`] ?? bp610[`${id}-${kurz}`] }) }));
    return { id, titel: u.titel, extra: u.extra, ...(u.ab && { ab: u.ab }), ...(u.pflicht && { pflicht: u.pflicht }), lernziele, ...(merkzettel[id]?.heft && { heft: merkzettel[id].heft }), ...(wortspeicher[id] && { wortspeicher: wortspeicher[id] }) };
  }),
}; });
