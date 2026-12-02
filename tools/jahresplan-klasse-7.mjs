import { merkzettel7 } from './merkzettel/klasse-7.mjs';
// Jahresplan Klasse 7 nach Schnittpunkt Mathematik 7, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744372-1).
// Quelle und Erläuterungen: docs/jahresplan-klasse-7.md und ADR 0043. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2017).
// Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`), die am Computer entfallen.
// `pflicht`: Einheiten mit Sternchen sind für den Hauptschulabschluss nicht verbindlich. Sie haben Aufgaben auf allen Stufen und sind
// ab dieser Stufe Pflicht, darunter ein freiwilliger Abstecher (Pflicht-ab-Marke, ADR 0044). `ab` hebt dagegen alle Aufgaben auf die Marke (ADR 0038).
// `bp`: der Standard im Bildungsplan 2016 je Lernziel (ADR 0044, Quelle docs/quellen/aufgabenniveaus-klasse-7.md).

const b = (z, n) => `${z}⁄${n}`;
const w = (wort, ab, erklaerung) => ({ wort, ab, erklaerung });
const uk = (nr, titel, lernziele, ab = null, { pflicht = null } = {}) => ({ nr, titel, lernziele, ab, pflicht, extra: false });
// Ein Abstecher mit `ab: 'E'` ist ein Purpur-Abstecher: nur Aufgaben auf E, freiwillig für alle (ADR 0044).
const ex = (titel, lernziele, ab = null) => ({ nr: null, titel, lernziele, ab, pflicht: null, extra: true });

const roh = [
  ['Rationale Zahlen', [
    // Feinere Lernziele (Grilling mit Nils, 2026-11-24). Die Kürzel meiden F, G, M und E.
    uk(1, 'Rationale Zahlen', {
      Z1: 'Ich kann negative Zahlen im Alltag deuten und an der Zahlengeraden ablesen und eintragen.',
      Z2: 'Ich kann Gegenzahl und Betrag einer Zahl angeben und erklären, was rationale Zahlen sind.',
    }),
    ex('Das Koordinatensystem', { K1: 'Ich kann Punkte im Koordinatensystem mit vier Quadranten ablesen und eintragen.' }),
    uk(2, 'Rationale Zahlen vergleichen und ordnen', {
      V1: 'Ich kann rationale Zahlen vergleichen.',
      V2: 'Ich kann rationale Zahlen ordnen und Abstand und Mitte zweier Zahlen bestimmen.',
    }),
    ex('Auf Zahlen gehen', { W1: 'Ich kann Wege auf der Zahlengeraden gehen: Start, Schritte und Ziel bestimmen.' }),
    uk(3, 'Addieren', {
      A1: 'Ich kann ganze Zahlen addieren.',
      A2: 'Ich kann rationale Zahlen als Dezimalzahlen und Brüche addieren.',
    }),
    uk(4, 'Subtrahieren', {
      S1: 'Ich kann ganze Zahlen subtrahieren.',
      S2: 'Ich kann rationale Zahlen als Dezimalzahlen und Brüche subtrahieren.',
    }),
    uk(5, 'Rechenvorteile', {
      R1: 'Ich kann Klammern auflösen und Rechenzeichen und Vorzeichen zusammenfassen.',
      R2: 'Ich kann Summen vorteilhaft ordnen und geschickt rechnen.',
    }),
    uk(6, 'Multiplizieren', {
      P1: 'Ich kann ganze Zahlen multiplizieren.',
      P2: 'Ich kann rationale Zahlen multiplizieren, auch mit mehreren Faktoren.',
    }),
    uk(7, 'Dividieren', {
      D1: 'Ich kann ganze Zahlen dividieren.',
      D2: 'Ich kann rationale Zahlen dividieren und fehlende Zahlen in Mal- und Geteilt-Aufgaben finden.',
    }),
    uk(8, 'Verbindung der Rechenarten', {
      T1: 'Ich kann Rechenausdrücke mit rationalen Zahlen berechnen: Klammern zuerst, dann Punkt vor Strich.',
      T2: 'Ich kann ausmultiplizieren und ausklammern und damit Rechenausdrücke vereinfachen.',
    }),
    ex('Celsius und Fahrenheit', { C1: 'Ich kann mit Temperaturen in Grad Celsius rechnen und kenne die Umrechnung in Fahrenheit und Kelvin.' }),
    ex('Girokonto', { B1: 'Ich kann einen Kontoauszug lesen und Kontostände mit Guthaben und Schulden berechnen.' }),
  ]],
  ['Dreiecke', [
    // Feinere Lernziele und Marken (Grilling mit Nils, 2026-11-25, ADR 0044). 2.1 und 2.5 tragen im Buch ein Sternchen,
    // im Bildungsplan auf G [MSA]: Aufgaben auf allen Stufen, Pflicht erst ab M. Die Abstecher sind nur E (Purpur-Abstecher).
    uk(1, 'Winkel im Schnittpunkt von Geraden', {
      W1: 'Ich kann Scheitelwinkel und Nebenwinkel an zwei sich schneidenden Geraden erkennen und berechnen.',
      W2: 'Ich kann Stufenwinkel und Wechselwinkel an geschnittenen Parallelen erkennen und berechnen.',
    }, null, { pflicht: 'M' }),
    uk(2, 'Winkelsumme im Dreieck', {
      S1: 'Ich kann mit dem Winkelsummensatz fehlende Winkel im Dreieck berechnen.',
      S2: 'Ich kann den Winkelsummensatz begründen und in zusammengesetzten Figuren anwenden.',
    }),
    uk(3, 'Dreiecksformen', {
      D1: 'Ich kann Dreiecke nach Seiten und Winkeln einteilen und richtig beschriften.',
      D2: 'Ich kann Eigenschaften gleichschenkliger und gleichseitiger Dreiecke nutzen, auch den Basiswinkelsatz.',
    }),
    uk(4, 'Dreiecke konstruieren', {
      K1: 'Ich kann erkennen, welcher Kongruenzsatz passt, und eine Planfigur skizzieren.',
      K2: 'Ich kann Dreiecke aus drei gegebenen Größen konstruieren.',
    }),
    uk(5, 'Der Satz des Thales', {
      T1: 'Ich kann den Satz des Thales erkennen und damit Winkel berechnen.',
      T2: 'Ich kann mit dem Thaleskreis rechtwinklige Dreiecke konstruieren.',
    }, null, { pflicht: 'M' }),
    ex('Kreis und Tangenten', { T1: 'Ich kann Tangenten an einen Kreis konstruieren.' }, 'E'),
    uk(6, 'Höhen', {
      H1: 'Ich kann zu den Seiten eines Dreiecks die Höhen einzeichnen.',
      H2: 'Ich kann Höhen auch im stumpfwinkligen Dreieck zeichnen und den Höhenschnittpunkt finden.',
    }),
    uk(7, 'Mittelsenkrechte. Winkelhalbierende', {
      O1: 'Ich kann die Mittelsenkrechte zeichnen und Kreis und Mittelsenkrechte als Ortslinien nutzen.',
      O2: 'Ich kann die Winkelhalbierende zeichnen und Punkte finden, die zwei Bedingungen erfüllen.',
    }),
    ex('Mit Zirkel und Lineal: Mittelsenkrechte. Umkreis', { U1: 'Ich kann die Mittelsenkrechte mit Zirkel und Lineal konstruieren und den Umkreis eines Dreiecks zeichnen.' }, 'E'),
    ex('Mit Zirkel und Lineal: Winkelhalbierende. Inkreis', { I1: 'Ich kann die Winkelhalbierende mit Zirkel und Lineal konstruieren und den Inkreis eines Dreiecks zeichnen.' }, 'E'),
  ]],
  ['Rechnen mit Termen', [
    // Kapitel 3 (ADR 0061): je Meilenstein zwei Lernziele, abgestimmt in der Fragerunde am 30.11.2026.
    uk(1, 'Terme und Variablen', {
      V1: 'Ich kann Terme zu Texten und Bildern zuordnen, in Worten beschreiben und aufstellen.',
      V2: 'Ich kann den Wert eines Terms durch Einsetzen berechnen, auch in einer Wertetabelle.',
    }),
    uk(2, 'Terme addieren und subtrahieren', {
      A1: 'Ich kann gleichartige Glieder mit einer Variable zusammenfassen.',
      A2: 'Ich kann Terme mit mehreren Variablen zusammenfassen und Terme an Figuren aufstellen.',
    }),
    uk(3, 'Terme multiplizieren und dividieren', {
      P1: 'Ich kann Produkte mit Variablen vereinfachen.',
      P2: 'Ich kann Quotienten mit Variablen vereinfachen und Produkte und Quotienten verbinden.',
    }),
    uk(4, 'Terme mit Plus- und Minusklammern', {
      K1: 'Ich kann Plusklammern und Minusklammern auflösen.',
      K2: 'Ich kann Klammern auflösen und den Term danach zusammenfassen.',
    }),
    uk(5, 'Terme ausmultiplizieren', {
      D1: 'Ich kann eine Zahl oder eine Variable mit einer Summe multiplizieren.',
      D2: 'Ich kann ausmultiplizieren und zusammenfassen und prüfen, ob zwei Terme gleichwertig sind.',
    }),
  ]],
  ['Gleichungen', [
    // Kapitel 4 (ADR 0062): je Meilenstein zwei Lernziele, abgestimmt in der Fragerunde am 30.11.2026. Die Kürzel meiden F, G, M und E.
    uk(1, 'Gleichungen durch Probieren lösen', {
      P1: 'Ich kann durch Einsetzen prüfen, ob eine Zahl eine Gleichung löst.',
      P2: 'Ich kann Gleichungen durch Probieren lösen, auch mit einer Tabelle.',
    }),
    uk(2, 'Gleichungen durch Umformen lösen', {
      U1: 'Ich kann Gleichungen durch Umformen lösen, wenn die Variable auf einer Seite steht.',
      U2: 'Ich kann Gleichungen mit der Variable auf beiden Seiten durch Umformen lösen und die Probe machen.',
    }),
    uk(3, 'Gleichungen mit Klammern', {
      K1: 'Ich kann Gleichungen mit einer Zahl vor der Klammer lösen.',
      K2: 'Ich kann Gleichungen mit Plus- und Minusklammern lösen und dabei zusammenfassen.',
    }),
    uk(4, 'Mit Gleichungen Fragen beantworten', {
      S1: 'Ich kann zu Zahlenrätseln und Figuren Gleichungen aufstellen und lösen.',
      S2: 'Ich kann Sachsituationen mit Gleichungen lösen und die Lösung in einem Antwortsatz deuten.',
    }),
  ]],
  ['Vierecke', [
    // Kapitel 5 (ADR 0063): je Meilenstein zwei Lernziele, je Abstecher eines, abgestimmt in der Fragerunde am 30.11.2026.
    // Beide EXTRA-Einheiten sind Abstecher für alle vier Stufen. Die Kürzel meiden F, G, M und E.
    uk(1, 'Vierecksformen', {
      V1: 'Ich kann Vierecke an ihren Seiten und Winkeln erkennen und ihre Eigenschaften angeben.',
      V2: 'Ich kann Diagonalen und Symmetrie von Vierecken beschreiben und ein Viereck aus seinen Eigenschaften bestimmen.',
    }),
    ex('Haus der Vierecke', { H1: 'Ich kann beschreiben, wie die Vierecke im Haus der Vierecke zusammenhängen, und Wenn-dann-Sätze prüfen.' }),
    uk(2, 'Winkelsumme im Viereck', {
      W1: 'Ich kann einen fehlenden Winkel im Viereck mit der Winkelsumme 360° berechnen.',
      W2: 'Ich kann Winkel in besonderen Vierecken mit ihren Eigenschaften berechnen und die Winkelsumme begründen.',
    }),
    uk(3, 'Vierecke zeichnen', {
      Z1: 'Ich kann Vierecke aus Seiten und Winkeln nach einer Planfigur zeichnen.',
      Z2: 'Ich kann Vierecke aus ihren Diagonalen zeichnen und fehlende Größen messen.',
    }),
    ex('Regelmäßige Vielecke', { R1: 'Ich kann regelmäßige Vielecke erkennen, ihre Winkel berechnen und sie im Kreis zeichnen.' }),
  ]],
  ['Proportional und antiproportional', [
    // Kapitel 6 (ADR 0064): je Meilenstein zwei Lernziele, der Abstecher eines, abgestimmt in der Fragerunde am 30.11.2026.
    // Antiproportionale Zuordnungen sind hier Pflicht für alle Stufen (in Klasse 6 nur E). Die Kürzel meiden F, G, M und E.
    uk(1, 'Proportionale Zuordnungen', {
      P1: 'Ich kann an Tabelle, Text und Schaubild erkennen, ob eine Zuordnung proportional ist.',
      P2: 'Ich kann Tabellen zu proportionalen Zuordnungen ergänzen und die Zuordnung im Schaubild darstellen.',
    }),
    uk(2, 'Dreisatz', {
      R1: 'Ich kann mit dem Dreisatz rechnen.',
      R2: 'Ich kann Sachaufgaben mit dem Dreisatz lösen.',
    }),
    ex('Schätzen mithilfe von Proportionen', { S1: 'Ich kann mit einer Annahme und dem Dreisatz große Anzahlen und Größen schätzen.' }),
    uk(3, 'Antiproportionale Zuordnungen', {
      A1: 'Ich kann erkennen, ob eine Zuordnung antiproportional ist.',
      A2: 'Ich kann Tabellen zu antiproportionalen Zuordnungen ergänzen und ihr Schaubild lesen.',
    }),
    uk(4, 'Umgekehrter Dreisatz', {
      U1: 'Ich kann mit dem umgekehrten Dreisatz rechnen.',
      U2: 'Ich kann entscheiden, ob der Dreisatz oder der umgekehrte Dreisatz passt, und damit rechnen.',
    }),
    uk(5, 'Zuordnungen darstellen', {
      D1: 'Ich kann Zuordnungen als Text, Tabelle und Schaubild darstellen und Werte ablesen.',
      D2: 'Ich kann begründen, ob eine Zuordnung proportional, antiproportional oder keines von beiden ist, und beurteilen, ob das Modell passt.',
    }),
  ]],
  ['Prozente', [
    // Kapitel 7 (ADR 0065): je Meilenstein zwei Lernziele, je Abstecher eines, abgestimmt in der Fragerunde am 01.12.2026.
    // Beide EXTRA-Einheiten sind Abstecher für alle vier Stufen. Der Grundwert ist Pflicht für alle. Die Kürzel meiden F, G, M und E.
    uk(1, 'Prozente', {
      P1: 'Ich kann Anteile als Bruch, Dezimalzahl und in Prozent angeben und umwandeln.',
      P2: 'Ich kann in einer Situation das Ganze, den Teil und den Anteil in Prozent erkennen.',
    }),
    uk(2, 'Absoluter und relativer Vergleich', {
      V1: 'Ich kann unterscheiden, ob Anzahlen oder Anteile verglichen werden.',
      V2: 'Ich kann Anteile mit verschiedenen Grundwerten in Prozent vergleichen.',
    }),
    ex('Prozentband', { B1: 'Ich kann am Prozentband Anteile an Längen ablesen und bestimmen.' }),
    uk(3, 'Prozentsatz', {
      S1: 'Ich kann den Prozentsatz berechnen.',
      S2: 'Ich kann Sachaufgaben zum Prozentsatz lösen.',
    }),
    uk(4, 'Prozentwert', {
      W1: 'Ich kann den Prozentwert berechnen.',
      W2: 'Ich kann Sachaufgaben zum Prozentwert lösen.',
    }),
    uk(5, 'Grundwert', {
      R1: 'Ich kann den Grundwert berechnen.',
      R2: 'Ich kann entscheiden, ob Grundwert, Prozentwert oder Prozentsatz gesucht ist, und ihn berechnen.',
    }),
    uk(6, 'Prozentdiagramme', {
      D1: 'Ich kann Anteile in Streifen- und Balkendiagrammen ablesen und im Streifendiagramm darstellen.',
      D2: 'Ich kann Kreisdiagramme lesen, die Winkel berechnen und ein Kreisdiagramm zeichnen.',
    }),
    ex('Rabatt, Skonto und Mehrwertsteuer', { A1: 'Ich kann mit Rabatt, Skonto und Mehrwertsteuer rechnen.' }),
  ]],
  ['Wahrscheinlichkeit', [
    // Kapitel 8 (ADR 0066): je Meilenstein zwei Lernziele, abgestimmt in der Fragerunde am 01.12.2026. Alles ist Pflicht für alle Stufen.
    // Der Abstecher „Zwei Würfel“ ist ein Purpur-Abstecher nur für E (Mengenschreibweise, 36 Ergebnisse). Die Kürzel meiden F, G, M und E.
    uk(1, 'Zufallsexperimente', {
      Z1: 'Ich kann erkennen, ob ein Vorgang ein Zufallsexperiment ist, und alle möglichen Ergebnisse angeben.',
      Z2: 'Ich kann Versuchsreihen auswerten und die relative Häufigkeit als Schätzwert für die Wahrscheinlichkeit nutzen.',
    }),
    uk(2, 'Wahrscheinlichkeiten', {
      L1: 'Ich kann die Wahrscheinlichkeit bei einem Laplace-Experiment berechnen.',
      L2: 'Ich kann Wahrscheinlichkeitsaussagen deuten und entscheiden, ob ein Laplace-Experiment vorliegt.',
    }),
    uk(3, 'Ereignisse', {
      N1: 'Ich kann Ergebnis und Ereignis unterscheiden und die Wahrscheinlichkeit eines Ereignisses berechnen.',
      N2: 'Ich kann beurteilen, ob ein Spiel fair ist, und eine Regel fair machen.',
    }),
    ex('Zwei Würfel', { K1: 'Ich kann Ereignisse als Menge schreiben und bei zwei Würfeln alle 36 Ergebnisse zählen.' }, 'E'),
  ]],
];

// Merkzettel (ADR 0016): Regeln, ein Beispiel und ein Tipp fürs Heft. Jede Rechnung darin rechnet der Prüfer nach.
const merkzettel = {
  '7.1.1': {
    heft: 'Zeichne eine Zahlengerade mit der Null in der Mitte. Schreibe die Zahlen mit Vorzeichen daran.',
  },
  '7.1.X1': {
    heft: 'Gehe immer zuerst an der x-Achse entlang und dann nach oben oder unten.',
  },
  '7.1.2': {
    heft: 'Markiere beide Zahlen auf einer Zahlengeraden. Die linke Zahl ist die kleinere.',
  },
  '7.1.X2': {
    heft: 'Zeichne jeden Schritt als Bogen über die Zahlengerade und schreibe die Zahl daran.',
  },
  '7.1.3': {
    heft: 'Schreibe eine negative Zahl nach dem Pluszeichen immer in Klammern: 4 + (−9).',
  },
  '7.1.4': {
    heft: 'Schreibe zuerst die Plusaufgabe mit der Gegenzahl hin. Rechne dann.',
  },
  '7.1.5': {
    heft: 'Schreibe die Aufgabe erst ohne Klammern. Das Vorzeichen wandert immer mit seiner Zahl.',
  },
  '7.1.6': {
    heft: 'Schreibe zuerst das Vorzeichen des Ergebnisses hin. Rechne dann mit den Zahlen ohne Vorzeichen.',
  },
  '7.1.7': {
    heft: 'Bestimme zuerst das Vorzeichen. Mache danach immer die Probe mit der Malaufgabe.',
  },
  '7.1.8': {
    heft: 'Unterstreiche, was du zuerst rechnest. Schreibe jeden Schritt in eine neue Zeile.',
  },
  '7.1.X3': {
    heft: 'Skizziere ein Thermometer. Markiere beide Temperaturen und zähle die Grade dazwischen.',
  },
  '7.1.X4': {
    heft: 'Schreibe die Buchungen untereinander, jede mit Plus oder Minus davor.',
  },
  // Kapitel 2 Dreiecke (ADR 0044). Basiswinkelsatz, Begründen, Kongruenzsätze und Thales als Satz erst ab M (Niveauübersicht K02).
  '7.2.1': {
    heft: 'Markiere gleich große Winkel mit derselben Farbe. Stufenwinkel bilden ein F, Wechselwinkel ein Z.',
  },
  '7.2.2': {
    heft: 'Mache immer die Probe: Die drei Winkel zusammen müssen 180° ergeben.',
  },
  '7.2.3': {
    heft: 'Markiere gleich lange Seiten mit Strichen und gleich große Winkel mit Bögen.',
  },
  '7.2.4': {
    heft: 'Arbeite mit spitzem Bleistift. Miss am Ende nach: Seiten auf 2 mm genau, Winkel auf 2° genau.',
  },
  '7.2.5': {
    heft: 'Stich den Zirkel genau in die Mitte von AB.',
  },
  '7.2.X1': {
    heft: 'Prüfe mit dem Geodreieck: Radius und Tangente bilden einen rechten Winkel.',
  },
  '7.2.6': {
    heft: 'Zeichne verlängerte Seiten dünn und gestrichelt.',
  },
  '7.2.7': {
    heft: 'Schreibe zu jeder Bedingung, welche Ortslinie dazu gehört.',
  },
  '7.2.X2': {
    heft: 'Lass den Zirkel zwischen den beiden Bögen offen: Beide brauchen denselben Radius.',
  },
  '7.2.X3': {
    heft: 'Den Radius des Inkreises misst du senkrecht zu einer Seite.',
  },
  '7.3.1': {
    heft: 'Schreibe beim Einsetzen jeden Schritt in eine eigene Zeile. Setze negative Zahlen in Klammern.',
  },
  '7.3.2': {
    heft: 'Unterstreiche gleichartige Glieder mit derselben Farbe. Fasse dann jede Farbe für sich zusammen.',
  },
  '7.3.3': {
    heft: 'Ordne zuerst: die Zahlen nach vorn, die Variablen nach dem Alphabet dahinter.',
  },
  '7.3.4': {
    heft: 'Markiere das Zeichen vor der Klammer. Schreibe bei einem Minus jedes Zeichen in der Klammer neu.',
  },
  '7.3.5': {
    heft: 'Zeichne von der Zahl vor der Klammer einen Bogen zu jedem Glied in der Klammer.',
  },
  '7.4.1': {
    heft: 'Schreibe beim Einsetzen jede Seite in eine eigene Zeile.',
  },
  '7.4.2': {
    heft: 'Schreibe jede Umformung rechts hinter einen Strich: | −4. Mache am Ende die Probe mit der ersten Gleichung.',
  },
  '7.4.3': {
    heft: 'Löse zuerst die Klammern auf. Schreibe danach jede Umformung hinter einen Strich.',
  },
  '7.4.4': {
    heft: 'Schreibe zuerst: x steht für … Prüfe am Ende am Text und antworte im Satz.',
  },
  // Kapitel 5 Vierecke (ADR 0063).
  '7.5.1': {
    heft: 'Lege eine Tabelle an: je Viereck eine Zeile, je Eigenschaft eine Spalte. Kreuze an, was immer gilt.',
  },
  '7.5.X1': {
    heft: 'Zeichne das Haus der Vierecke ab. Schreibe an jeden Pfeil, welche Eigenschaft dazukommt.',
  },
  '7.5.2': {
    heft: 'Mache immer die Probe: Die vier Winkel zusammen müssen 360° ergeben.',
  },
  '7.5.3': {
    heft: 'Zeichne zuerst eine Planfigur und markiere farbig, was gegeben ist. Miss am Ende nach: Seiten auf 2 mm genau, Winkel auf 2° genau.',
  },
  '7.5.X2': {
    heft: 'Stelle den Zirkel einmal ein und verändere ihn nicht mehr. Prüfe am Ende: Alle Seiten sind gleich lang.',
  },
  // Kapitel 6 Proportional und antiproportional (ADR 0064).
  '7.6.1': {
    heft: 'Schreibe unter jedes Wertepaar der Tabelle den Quotienten. Ist er überall gleich, ist die Zuordnung proportional.',
  },
  '7.6.2': {
    heft: 'Schreibe die drei Zeilen untereinander und die Rechenpfeile an beide Seiten. Schreibe zum Schluss einen Antwortsatz.',
  },
  '7.6.X1': {
    heft: 'Schreibe zuerst deine Annahme auf. Rechne dann mit dem Dreisatz und runde das Ergebnis.',
  },
  '7.6.3': {
    heft: 'Schreibe unter jedes Wertepaar der Tabelle das Produkt. Ist es überall gleich, ist die Zuordnung antiproportional.',
  },
  '7.6.4': {
    heft: 'Überlege vor dem Rechnen: Wird der gesuchte Wert größer oder kleiner? Schreibe die Gegenrechnung an den rechten Rechenpfeil.',
  },
  '7.6.5': {
    heft: 'Zeichne die Achsen mit dem Lineal. Schreibe an jede Achse die Größe mit Einheit und teile sie gleichmäßig ein.',
  },
  // Kapitel 7 Prozente (ADR 0065).
  '7.7.1': {
    heft: 'Schreibe die drei Schreibweisen nebeneinander: Bruch, Dezimalzahl, Prozent.',
  },
  '7.7.2': {
    heft: 'Schreibe zu jeder Gruppe erst die Anzahl und die Gesamtzahl auf. Rechne dann den Anteil in Prozent aus.',
  },
  '7.7.X1': {
    heft: 'Zeichne das Prozentband 10 cm lang. Dann ist 1 cm genau 10 %.',
  },
  '7.7.3': {
    heft: 'Schreibe auf, was das Ganze ist und was der Teil ist. Rechne dann Teil geteilt durch Ganzes.',
  },
  '7.7.4': {
    heft: 'Schreibe die Dreisatztabelle mit 100 % in der ersten Zeile. Schreibe zum Schluss einen Antwortsatz.',
  },
  '7.7.5': {
    heft: 'Schreibe den bekannten Prozentsatz in die erste Zeile der Dreisatztabelle und 100 % in die letzte.',
  },
  '7.7.6': {
    heft: 'Zeichne den Kreis mit dem Zirkel. Trage die Winkel der Reihe nach mit dem Geodreieck an und schreibe eine Legende.',
  },
  '7.7.X2': {
    heft: 'Schreibe den alten Preis, den Prozentsatz und den neuen Preis untereinander.',
  },
  // Kapitel 8 Wahrscheinlichkeit (ADR 0066).
  '7.8.1': {
    heft: 'Schreibe alle möglichen Ergebnisse geordnet auf. Zähle erst danach.',
  },
  '7.8.2': {
    heft: 'Schreibe erst die Anzahl der günstigen und die Anzahl aller möglichen Ergebnisse auf. Schreibe dann den Bruch.',
  },
  '7.8.3': {
    heft: 'Schreibe zu jedem Ereignis alle günstigen Ergebnisse auf.',
  },
  '7.8.X1': {
    heft: 'Lege für zwei Würfel eine Tabelle mit 6 Zeilen und 6 Spalten an. Jedes Feld ist ein Ergebnis.',
  },
};

// Wortspeicher: Es zählt die früheste Stufe im ganzen Kapitel, und zwar je einzelnem Wort.
const wortspeicher = {
  '7.1.1': [
    w('negative Zahl', 'F', 'Eine Zahl unter null. Sie trägt ein Minuszeichen: −3.'),
    w('positive Zahl', 'F', 'Eine Zahl über null, zum Beispiel 5.'),
    w('Vorzeichen', 'F', 'Das Plus oder Minus vor einer Zahl.'),
    w('Zahlengerade', 'F', 'Eine Linie mit Strichen in gleichen Abständen. Links von der Null stehen die negativen Zahlen.'),
    w('Gegenzahl', 'F', 'Die Zahl auf der anderen Seite der Null, gleich weit entfernt. Die Gegenzahl von 3 ist −3.'),
    w('Abstand zur Null', 'F', 'So viele Schritte ist eine Zahl von der Null entfernt.'),
    w('ganze Zahl', 'G', 'Eine Zahl ohne Komma und ohne Bruch, positiv, negativ oder null: … −2, −1, 0, 1, 2 …'),
    w('Betrag', 'M', 'Der Abstand einer Zahl zur Null. Er ist nie negativ: |−7| = 7.'),
    w('natürliche Zahl', 'M', 'Eine Zahl zum Zählen: 0, 1, 2, 3 … Das Zeichen für alle natürlichen Zahlen ist ℕ.'),
    w('rationale Zahl', 'M', 'Jede Zahl, die sich als Bruch schreiben lässt, positiv oder negativ. Das Zeichen ist ℚ. Für die ganzen Zahlen steht ℤ.'),
  ],
  '7.1.X1': [
    w('Koordinatensystem', 'F', 'Ein Gitter mit zwei Achsen. Damit findest du jeden Punkt.'),
    w('x-Achse', 'F', 'Die Achse nach rechts und links.'),
    w('y-Achse', 'F', 'Die Achse nach oben und unten.'),
    w('Nullpunkt', 'F', 'Der Punkt (0|0). Hier kreuzen sich die Achsen.'),
    w('Koordinaten', 'F', 'Die zwei Zahlen eines Punktes: P(x|y).'),
    w('x-Koordinate', 'G', 'Die erste Zahl eines Punktes. Sie sagt, wie weit es nach rechts oder links geht.'),
    w('y-Koordinate', 'G', 'Die zweite Zahl eines Punktes. Sie sagt, wie weit es nach oben oder unten geht.'),
    w('Quadrant', 'M', 'Eines der vier Felder, in die die Achsen das Blatt teilen. Gezählt wird I, II, III, IV gegen den Uhrzeigersinn.'),
    w('Spiegelpunkt', 'E', 'Der Punkt, der beim Spiegeln an einer Achse entsteht. Er liegt gleich weit von der Achse entfernt.'),
  ],
  '7.1.2': [
    w('kleiner als', 'F', 'Das Zeichen <. Die kleinere Zahl liegt auf der Zahlengeraden links.'),
    w('größer als', 'F', 'Das Zeichen >. Die größere Zahl liegt auf der Zahlengeraden rechts.'),
    w('ordnen', 'F', 'Zahlen der Größe nach in eine Reihe bringen.'),
    w('Abstand', 'F', 'So viele Schritte liegen zwei Zahlen auseinander.'),
    w('Mitte', 'G', 'Die Zahl, die von zwei Zahlen gleich weit entfernt ist.'),
    w('Ungleichung', 'M', 'Zwei Zahlen oder Rechenausdrücke mit dem Zeichen < oder > dazwischen: −5 < −2.'),
  ],
  '7.1.X2': [
    w('Start', 'F', 'Die Zahl, bei der der Weg beginnt.'),
    w('Ziel', 'F', 'Die Zahl, bei der der Weg endet.'),
    w('Schritt', 'F', 'Ein Stück des Weges. Plus geht nach rechts, Minus geht nach links.'),
    w('Rechenpfeil', 'G', 'Ein Bogen über der Zahlengeraden. Er zeigt einen Schritt mit seiner Zahl.'),
    w('Umkehraufgabe', 'M', 'Die Aufgabe rückwärts: Vom Ziel aus gehst du jeden Schritt in die andere Richtung.'),
  ],
  '7.1.3': [
    w('addieren', 'F', 'Zusammenzählen, plus rechnen.'),
    w('Zahlenmauer', 'F', 'Jeder Stein ist die Summe der beiden Steine darunter.'),
    w('Summand', 'G', 'Eine Zahl, die addiert wird.'),
    w('Summe', 'F', 'Das Ergebnis beim Addieren.'),
    w('gleichnamig', 'M', 'Brüche mit demselben Nenner heißen gleichnamig.'),
  ],
  '7.1.4': [
    w('subtrahieren', 'F', 'Abziehen, minus rechnen.'),
    w('Differenz', 'G', 'Das Ergebnis beim Subtrahieren.'),
    w('Minuend', 'M', 'Die Zahl, von der abgezogen wird.'),
    w('Subtrahend', 'M', 'Die Zahl, die abgezogen wird.'),
  ],
  '7.1.5': [
    w('Klammer', 'F', 'Eine negative Zahl steht nach einem Rechenzeichen in einer Klammer: 3 + (−5).'),
    w('Rechenzeichen', 'F', 'Das Plus oder Minus zwischen zwei Zahlen. Es sagt, was gerechnet wird.'),
    w('Minusklammer', 'G', 'Eine Klammer, vor der ein Minus steht. Beim Auflösen drehen sich alle Zeichen in der Klammer um.'),
    w('Plusklammer', 'G', 'Eine Klammer, vor der ein Plus steht. Sie darf einfach wegfallen.'),
    w('vorteilhaft', 'G', 'So geordnet, dass das Rechnen leicht wird.'),
    w('Vertauschungsgesetz', 'M', 'In einer Summe dürfen die Zahlen mit ihren Vorzeichen die Plätze tauschen.'),
    w('Verbindungsgesetz', 'M', 'In einer Summe dürfen Zahlen beliebig zusammengefasst werden.'),
  ],
  '7.1.6': [
    w('multiplizieren', 'F', 'Malnehmen, mal rechnen.'),
    w('malnehmen', 'F', 'Mal rechnen.'),
    w('Faktor', 'G', 'Eine Zahl, die malgenommen wird.'),
    w('Produkt', 'G', 'Das Ergebnis beim Multiplizieren.'),
    w('Vorzeichenregel', 'M', 'Gleiche Vorzeichen ergeben Plus, verschiedene Vorzeichen ergeben Minus.'),
    w('Potenz', 'E', 'Ein Produkt aus gleichen Faktoren: (−2)³ = (−2) · (−2) · (−2) = −8.'),
  ],
  '7.1.7': [
    w('dividieren', 'F', 'Teilen, geteilt rechnen.'),
    w('teilen', 'F', 'Gerecht in gleich große Teile aufteilen.'),
    w('Quotient', 'G', 'Das Ergebnis beim Dividieren.'),
    w('Probe', 'G', 'Mit der Malaufgabe prüfen: Ergebnis mal Teiler ergibt die erste Zahl.'),
    w('Dividend', 'M', 'Die Zahl, die geteilt wird.'),
    w('Divisor', 'M', 'Die Zahl, durch die geteilt wird.'),
    w('Kehrwert', 'M', 'Der Bruch mit vertauschtem Zähler und Nenner. Der Kehrwert von 2⁄3 ist 3⁄2.'),
  ],
  '7.1.8': [
    w('Punktrechnung', 'F', 'Mal und geteilt.'),
    w('Strichrechnung', 'F', 'Plus und minus.'),
    w('Rechenausdruck', 'G', 'Eine Rechnung aus mehreren Zahlen und Rechenzeichen.'),
    w('ausmultiplizieren', 'G', 'Die Zahl vor der Klammer mit jeder Zahl in der Klammer malnehmen.'),
    w('ausklammern', 'M', 'Einen gemeinsamen Faktor vor eine Klammer schreiben.'),
    w('Verteilungsgesetz', 'M', 'Die Regel für das Ausmultiplizieren und das Ausklammern.'),
  ],
  '7.1.X3': [
    w('Temperatur', 'F', 'Sie sagt, wie warm oder kalt es ist.'),
    w('Grad Celsius', 'F', 'Die Einheit der Temperatur bei uns, kurz °C.'),
    w('Frost', 'F', 'Temperaturen unter 0 °C. Wasser wird zu Eis.'),
    w('Temperaturunterschied', 'G', 'So viele Grad liegen zwei Temperaturen auseinander.'),
    w('Fahrenheit', 'M', 'Die Einheit der Temperatur in den USA, kurz °F.'),
    w('Kelvin', 'M', 'Die Einheit der Temperatur in der Wissenschaft, kurz K. Negative Temperaturen gibt es in Kelvin nicht.'),
  ],
  '7.1.X4': [
    w('Kontostand', 'F', 'So viel Geld ist gerade auf dem Konto.'),
    w('Guthaben', 'F', 'Geld, das dir auf dem Konto gehört. Der Kontostand ist positiv.'),
    w('Schulden', 'F', 'Geld, das du der Bank zurückgeben musst. Der Kontostand ist negativ.'),
    w('Buchung', 'F', 'Geld kommt auf das Konto oder geht vom Konto ab.'),
    w('Kontoauszug', 'G', 'Die Liste aller Buchungen mit dem alten und dem neuen Kontostand.'),
    w('Gutschrift', 'G', 'Eine Buchung, bei der Geld auf das Konto kommt.'),
    w('Abbuchung', 'G', 'Eine Buchung, bei der Geld vom Konto abgeht.'),
    w('Soll', 'M', 'Die Minus-Seite des Kontos, auf dem Auszug kurz S.'),
    w('Haben', 'M', 'Die Plus-Seite des Kontos, auf dem Auszug kurz H.'),
    w('überziehen', 'M', 'Mehr Geld abheben, als auf dem Konto ist. Der Kontostand wird negativ.'),
  ],
  '7.2.1': [
    w('Scheitelwinkel', 'F', 'Zwei Winkel, die sich an einer Geradenkreuzung gegenüberliegen. Sie sind gleich groß.'),
    w('Nebenwinkel', 'F', 'Zwei Winkel, die nebeneinander an einer Geraden liegen. Zusammen sind sie 180°.'),
    w('Stufenwinkel', 'F', 'Zwei Winkel an zwei Parallelen, die an derselben Stelle liegen. Sie sind gleich groß.'),
    w('Wechselwinkel', 'F', 'Zwei Winkel an zwei Parallelen auf verschiedenen Seiten der schneidenden Geraden. Sie sind gleich groß.'),
    w('parallel', 'F', 'Zwei Geraden sind parallel, wenn sie überall den gleichen Abstand haben.'),
    w('Begründung', 'G', 'Du sagst, warum etwas stimmt. Zum Beispiel: Die Winkel sind gleich groß, denn sie sind Scheitelwinkel.'),
    w('Fachbegriff', 'M', 'Das Fachwort für eine Sache, zum Beispiel Nebenwinkel. Mit ihm nennst du den Grund.'),
  ],
  '7.2.2': [
    w('Winkelsumme', 'F', 'Alle Winkel einer Figur zusammen. Im Dreieck sind es 180°.'),
    w('Innenwinkel', 'F', 'Ein Winkel innen im Dreieck, an einer Ecke.'),
    w('Diagonale', 'G', 'Eine Strecke im Viereck von einer Ecke zur gegenüberliegenden Ecke.'),
    w('Außenwinkel', 'M', 'Der Nebenwinkel eines Innenwinkels. Er liegt außen am Dreieck.'),
    w('Winkelsummensatz', 'M', 'Der Satz: Im Dreieck sind die Innenwinkel zusammen 180°.'),
  ],
  '7.2.3': [
    w('gleichschenklig', 'F', 'Ein Dreieck mit zwei gleich langen Seiten.'),
    w('gleichseitig', 'F', 'Ein Dreieck mit drei gleich langen Seiten.'),
    w('spitzwinklig', 'F', 'Alle drei Winkel sind kleiner als 90°.'),
    w('rechtwinklig', 'F', 'Ein Winkel ist genau 90°.'),
    w('stumpfwinklig', 'F', 'Ein Winkel ist größer als 90°.'),
    w('Schenkel', 'F', 'Im gleichschenkligen Dreieck die beiden gleich langen Seiten.'),
    w('Basis', 'G', 'Im gleichschenkligen Dreieck die dritte Seite, die nicht Schenkel ist.'),
    w('Spitze', 'F', 'Im gleichschenkligen Dreieck die Ecke gegenüber der Basis.'),
    w('Basiswinkel', 'F', 'Die beiden gleich großen Winkel im gleichschenkligen Dreieck. Sie liegen an der Basis.'),
    w('Basiswinkelsatz', 'M', 'Der Satz: Im gleichschenkligen Dreieck sind die Basiswinkel gleich groß.'),
  ],
  '7.2.4': [
    w('Planfigur', 'F', 'Eine schnelle Skizze, in der du alles Gegebene markierst. Sie muss nicht genau sein.'),
    w('konstruieren', 'F', 'Genau zeichnen mit Geodreieck und Zirkel.'),
    w('Zirkel', 'F', 'Mit ihm zeichnest du Kreise und Kreisbögen.'),
    w('antragen', 'G', 'Einen Winkel an einer Seite mit dem Geodreieck einzeichnen.'),
    w('kongruent', 'M', 'Deckungsgleich: Die Figuren passen genau aufeinander.'),
    w('Kongruenzsatz', 'M', 'Eine Regel, welche drei Angaben ein Dreieck festlegen: sss, sws, wsw.'),
    w('eindeutig', 'M', 'Es gibt genau ein Dreieck, bis auf seine Lage.'),
    w('Dreiecksungleichung', 'E', 'Zwei Seiten eines Dreiecks sind zusammen immer länger als die dritte.'),
  ],
  '7.2.5': [
    w('Halbkreis', 'F', 'Ein halber Kreis über einem Durchmesser.'),
    w('Durchmesser', 'G', 'Eine Strecke durch den Mittelpunkt von Rand zu Rand. Sie ist doppelt so lang wie der Radius.'),
    w('Thaleskreis', 'F', 'Der Halbkreis über einer Strecke AB. Jeder Punkt darauf bildet mit A und B einen rechten Winkel.'),
    w('Satz des Thales', 'M', 'Der Satz: Liegt C auf dem Halbkreis über AB, ist der Winkel bei C ein rechter Winkel.'),
  ],
  '7.2.X1': [
    w('Tangente', 'E', 'Eine Gerade, die den Kreis in genau einem Punkt berührt.'),
    w('Sekante', 'E', 'Eine Gerade, die den Kreis in zwei Punkten schneidet.'),
    w('Passante', 'E', 'Eine Gerade, die am Kreis vorbeigeht.'),
    w('Berührpunkt', 'E', 'Der Punkt, in dem die Tangente den Kreis berührt.'),
  ],
  '7.2.6': [
    w('Höhe', 'F', 'Eine Strecke von einer Ecke senkrecht zur gegenüberliegenden Seite.'),
    w('senkrecht', 'F', 'Zwei Linien bilden einen rechten Winkel.'),
    w('Fußpunkt', 'F', 'Der Punkt, in dem die Höhe auf die Seite trifft.'),
    w('Höhenschnittpunkt', 'G', 'Der Punkt, in dem sich die drei Höhen schneiden.'),
    w('Lot', 'M', 'Eine Senkrechte von einem Punkt auf eine Gerade. Jede Höhe ist ein Lot.'),
  ],
  '7.2.7': [
    w('Mittelsenkrechte', 'F', 'Eine Gerade durch die Mitte einer Strecke, senkrecht zu ihr.'),
    w('Winkelhalbierende', 'F', 'Ein Strahl, der einen Winkel in zwei gleich große Winkel teilt.'),
    w('Abstand', 'F', 'Der kürzeste Weg zwischen einem Punkt und einem anderen Punkt oder einer Geraden.'),
    w('Mittelparallele', 'G', 'Die Gerade genau in der Mitte zwischen zwei Parallelen. Jeder Punkt darauf ist von beiden gleich weit entfernt.'),
    w('Ortslinie', 'M', 'Eine Linie, auf der alle Punkte mit einer bestimmten Eigenschaft liegen.'),
  ],
  '7.2.X2': [
    w('Umkreis', 'E', 'Der Kreis durch alle drei Ecken eines Dreiecks.'),
    w('Umkreismittelpunkt', 'E', 'Der Schnittpunkt der Mittelsenkrechten. Er ist von allen Ecken gleich weit entfernt.'),
  ],
  '7.2.X3': [
    w('Inkreis', 'E', 'Der Kreis im Dreieck, der alle drei Seiten berührt.'),
    w('Inkreismittelpunkt', 'E', 'Der Schnittpunkt der Winkelhalbierenden. Er ist von allen Seiten gleich weit entfernt.'),
  ],
};

// Kapitel 3 (ADR 0061). Stufen laut Fragerunde: Term, Variable, Wert, einsetzen und zusammenfassen ab F; gleichartig, auflösen und
// ausmultiplizieren ab G; gleichwertig und die Rechengesetze ab M; ausklammern nur E. „Koeffizient“ kommt nicht vor.
Object.assign(wortspeicher, {
  '7.3.1': [
    w('Term', 'F', 'Ein Rechenausdruck aus Zahlen, Variablen und Rechenzeichen. 3 · x + 2 ist ein Term.'),
    w('Variable', 'F', 'Ein Buchstabe, der für eine Zahl steht. Für x darfst du verschiedene Zahlen einsetzen.'),
    w('einsetzen', 'F', 'Statt der Variable eine Zahl schreiben und dann rechnen.'),
    w('Wert des Terms', 'F', 'Die Zahl, die herauskommt, wenn du für die Variable eine Zahl einsetzt.'),
    w('Wertetabelle', 'G', 'Eine Tabelle: oben stehen die eingesetzten Zahlen, unten die Werte des Terms.'),
    w('aufstellen', 'M', 'Zu einem Text oder einem Bild den passenden Term selbst schreiben.'),
  ],
  '7.3.2': [
    w('zusammenfassen', 'F', 'Gleiches zusammenzählen und kürzer schreiben. Aus x + x + x wird 3 · x.'),
    w('gleichartig', 'G', 'Glieder mit genau denselben Variablen. 3x und 5x sind gleichartig, 3x und 5 nicht.'),
    w('Glied', 'G', 'Ein Teil einer Summe oder Differenz. Der Term 3x + 5 hat die Glieder 3x und 5.', ),
    w('vereinfachen', 'M', 'Einen Term kürzer schreiben, ohne seinen Wert zu ändern.'),
    w('Kommutativgesetz', 'M', 'Vertauschungsgesetz: In einer Summe und in einem Produkt darfst du die Reihenfolge ändern.'),
  ],
  '7.3.3': [
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe. Auch 3 · x ist ein Produkt.'),
    w('Malpunkt', 'G', 'Das Zeichen · für mal. Zwischen Zahl und Variable darf er fehlen: 3x heißt 3 · x.'),
    w('Quotient', 'G', 'Das Ergebnis einer Geteiltaufgabe. Auch 12x : 4 ist ein Quotient.'),
    w('hoch 2', 'M', 'Eine Variable mal sich selbst: x · x = x². Man sagt „x hoch 2“ oder „x Quadrat“.'),
  ],
  '7.3.4': [
    w('Klammer', 'F', 'Die Zeichen ( und ). Was in der Klammer steht, gehört zusammen.'),
    w('auflösen', 'G', 'Einen Term ohne Klammer schreiben, ohne seinen Wert zu ändern.'),
    w('Plusklammer', 'G', 'Eine Klammer, vor der ein Plus steht. Du darfst sie einfach weglassen.'),
    w('Minusklammer', 'G', 'Eine Klammer, vor der ein Minus steht. Beim Auflösen dreht sich jedes Zeichen in der Klammer um.'),
    w('Zeichenwechsel', 'M', 'Aus + wird − und aus − wird +. Das passiert beim Auflösen einer Minusklammer.'),
  ],
  '7.3.5': [
    w('Summe', 'F', 'Das Ergebnis einer Plusaufgabe. Auch x + 4 ist eine Summe.'),
    w('ausmultiplizieren', 'G', 'Den Faktor vor der Klammer mit jedem Glied in der Klammer malnehmen. Danach ist die Klammer weg.'),
    w('Distributivgesetz', 'M', 'Verteilungsgesetz: a · (b + c) = a · b + a · c. Der Faktor wird auf jedes Glied verteilt.'),
    w('gleichwertig', 'M', 'Zwei Terme sind gleichwertig, wenn sie für jede eingesetzte Zahl denselben Wert haben.'),
    w('ausklammern', 'E', 'Einen gemeinsamen Faktor vor eine Klammer schreiben. Aus 6a + 9 wird 3 · (2a + 3).'),
  ],
});

// Kapitel 4 (ADR 0062). Stufen laut Fragerunde: Gleichung, Lösung, Waage ab F; Probe und umformen ab G (auf F gibt es keine Kette);
// Äquivalenzumformung und Minusklammer ab M. „Lösungsmenge“ kommt nicht vor, die Lösung heißt „x = 5“.
Object.assign(wortspeicher, {
  '7.4.1': [
    w('Gleichung', 'F', 'Zwei Terme mit einem Gleichheitszeichen dazwischen: 3 · x + 5 = 20.'),
    w('Lösung', 'F', 'Die Zahl für x, mit der beide Seiten gleich sind. Bei 3 · x + 5 = 20 ist x = 5 die Lösung.'),
    w('linke Seite', 'F', 'Alles, was in einer Gleichung links vom Gleichheitszeichen steht.'),
    w('rechte Seite', 'F', 'Alles, was in einer Gleichung rechts vom Gleichheitszeichen steht.'),
    w('Probe', 'G', 'Du setzt die Lösung in die Gleichung ein. Sind beide Seiten gleich, stimmt die Lösung.'),
    w('negative Lösung', 'M', 'Eine Lösung kleiner als 0, etwa x = −3. Beim Einsetzen steht sie in Klammern: 2 · (−3).'),
  ],
  '7.4.2': [
    w('Waage', 'F', 'Eine Gleichung ist wie eine Waage im Gleichgewicht. Nimmst du auf beiden Seiten gleich viel weg, bleibt sie im Gleichgewicht.'),
    w('umformen', 'G', 'Auf beiden Seiten einer Gleichung dasselbe rechnen. Die Lösung bleibt dabei gleich.'),
    w('Umformung', 'G', 'Was du auf beiden Seiten rechnest. Sie steht hinter einem Strich: | −4.'),
    w('Äquivalenzumformung', 'M', 'Eine Umformung, bei der die Lösung gleich bleibt: auf beiden Seiten dasselbe addieren, subtrahieren, multiplizieren oder durch dieselbe Zahl außer 0 teilen.'),
  ],
  '7.4.3': [
    w('Klammer', 'F', 'Die Zeichen ( und ). Was in der Klammer steht, gehört zusammen.'),
    w('ausmultiplizieren', 'G', 'Die Zahl vor der Klammer mit jedem Glied in der Klammer malnehmen. Danach ist die Klammer weg.'),
    w('Minusklammer', 'M', 'Eine Klammer, vor der ein Minus steht. Beim Auflösen dreht sich jedes Zeichen in der Klammer um.'),
  ],
  '7.4.4': [
    w('Zahlenrätsel', 'F', 'Ein Rätsel um eine gesuchte Zahl. Die Zahl heißt in der Gleichung x.'),
    w('Antwortsatz', 'F', 'Ein Satz, der die Frage aus dem Text beantwortet. Er nennt die Zahl mit ihrer Bedeutung.'),
    w('Variable', 'G', 'Ein Buchstabe wie x. Er steht für die gesuchte Zahl.'),
    w('aufstellen', 'M', 'Zu einem Text selbst die passende Gleichung schreiben.'),
  ],
});

// Kapitel 5 (ADR 0063). Stufen laut Fragerunde: die Namen der Vierecke, parallel, Symmetrieachse und Winkelsumme ab F; Diagonale und
// benachbart ab G; e und f, Wenn-dann-Satz, gleichschenkliges Trapez und maßstäblich ab M; Gegenbeispiel und Umkehrung ab E.
// Ab Klasse 7 heißt der Drachen „Drachenviereck“ (in Klasse 5: Drachen).
Object.assign(wortspeicher, {
  '7.5.1': [
    w('Viereck', 'F', 'Eine Figur mit vier Ecken und vier Seiten.'),
    w('Quadrat', 'F', 'Ein Viereck mit vier rechten Winkeln und vier gleich langen Seiten.'),
    w('Rechteck', 'F', 'Ein Viereck mit vier rechten Winkeln.'),
    w('Raute', 'F', 'Ein Viereck mit vier gleich langen Seiten.'),
    w('Parallelogramm', 'F', 'Ein Viereck, bei dem gegenüberliegende Seiten parallel sind.'),
    w('Trapez', 'F', 'Ein Viereck mit mindestens einem Paar paralleler Seiten.'),
    w('Drachenviereck', 'F', 'Ein Viereck mit zwei Paaren gleich langer Nachbarseiten. In Klasse 5 hieß es Drachen.'),
    w('parallel', 'F', 'Zwei Seiten sind parallel, wenn sie überall den gleichen Abstand haben.'),
    w('gegenüberliegend', 'F', 'Zwei Seiten oder Winkel, die sich im Viereck gegenüberliegen und sich nicht berühren.'),
    w('Symmetrieachse', 'F', 'Eine Linie, an der du die Figur falten kannst. Beide Hälften liegen dann genau aufeinander.'),
    w('benachbart', 'G', 'Zwei Seiten oder Winkel, die im Viereck direkt nebeneinanderliegen.'),
    w('Nachbarseiten', 'G', 'Zwei Seiten, die an einer Ecke zusammenstoßen.'),
    w('Diagonale', 'G', 'Eine Strecke im Viereck von einer Ecke zur gegenüberliegenden Ecke.'),
    w('halbieren', 'G', 'In zwei gleich lange Teile teilen.'),
    w('punktsymmetrisch', 'M', 'Die Figur sieht nach einer halben Drehung um ihren Mittelpunkt genauso aus wie vorher.'),
    w('gleichschenkliges Trapez', 'M', 'Ein Trapez, das eine Symmetrieachse durch die Mitten der parallelen Seiten hat. Seine Schenkel sind gleich lang.'),
    w('Steckbrief', 'M', 'Eine Liste von Eigenschaften, die eine Figur beschreibt.'),
  ],
  '7.5.X1': [
    w('Haus der Vierecke', 'F', 'Ein Bild, das die Vierecke ordnet. Oben steht das Quadrat, unten das allgemeine Viereck.'),
    w('besonderes Viereck', 'F', 'Ein Viereck mit zusätzlichen Eigenschaften. Das Quadrat ist ein besonderes Rechteck.'),
    w('Sonderfall', 'G', 'Eine Figur, die alle Eigenschaften einer anderen Figur hat und noch weitere.'),
    w('Wenn-dann-Satz', 'M', 'Ein Satz mit einer Bedingung und einer Folge: Wenn ein Viereck ein Quadrat ist, dann ist es auch ein Rechteck.'),
    w('Gegenbeispiel', 'M', 'Ein Beispiel, das zeigt, dass eine Aussage nicht immer stimmt.'),
    w('Umkehrung', 'E', 'Der Satz mit vertauschter Bedingung und Folge. Die Umkehrung muss nicht stimmen.'),
  ],
  '7.5.2': [
    w('Winkelsumme', 'F', 'Alle Winkel einer Figur zusammen. Im Viereck sind es 360°.'),
    w('Innenwinkel', 'F', 'Ein Winkel innen im Viereck, an einer Ecke.'),
    w('Diagonale', 'F', 'Eine Strecke im Viereck von einer Ecke zur gegenüberliegenden Ecke.'),
    w('benachbart', 'G', 'Zwei Winkel an derselben Seite des Vierecks sind benachbart.'),
    w('Nebenwinkel', 'G', 'Zwei Winkel nebeneinander an einer Geraden. Zusammen sind sie 180° groß.'),
    w('Außenwinkel', 'M', 'Der Nebenwinkel eines Innenwinkels. Er liegt außen am Viereck.'),
    w('begründen', 'M', 'Mit einem Grund zeigen, warum etwas immer stimmt.'),
    w('überstumpf', 'E', 'Ein überstumpfer Winkel ist größer als 180°.'),
  ],
  '7.5.3': [
    w('Planfigur', 'F', 'Eine schnelle Skizze, in der du alles Gegebene markierst. Sie muss nicht genau sein.'),
    w('Geodreieck', 'F', 'Damit zeichnest du Strecken, Winkel, Senkrechte und Parallelen.'),
    w('Diagonale', 'F', 'Eine Strecke im Viereck von einer Ecke zur gegenüberliegenden Ecke.'),
    w('antragen', 'G', 'Einen Winkel an einer Seite mit dem Geodreieck einzeichnen.'),
    w('Schnittpunkt', 'G', 'Der Punkt, in dem sich zwei Linien treffen.'),
    w('Maßstab', 'M', 'Er sagt, wie stark verkleinert wird. 1 : 100 heißt: 1 cm in der Zeichnung ist 100 cm in Wirklichkeit.'),
    w('maßstäblich', 'M', 'Im richtigen Maßstab gezeichnet: Alle Längen sind gleich stark verkleinert.'),
    w('eindeutig', 'M', 'Es gibt genau ein Viereck mit diesen Angaben, bis auf seine Lage.'),
    w('Bestimmungsstück', 'E', 'Eine Seite, ein Winkel oder eine Diagonale, die gegeben sein muss, damit das Viereck festliegt.'),
  ],
  '7.5.X2': [
    w('Vieleck', 'F', 'Eine Figur mit geraden Seiten und mehreren Ecken, zum Beispiel ein Fünfeck.'),
    w('regelmäßiges Vieleck', 'F', 'Ein Vieleck, bei dem alle Seiten gleich lang und alle Winkel gleich groß sind.'),
    w('Umkreis', 'F', 'Der Kreis, auf dem alle Ecken eines regelmäßigen Vielecks liegen.'),
    w('Mittelpunktswinkel', 'G', 'Der Winkel am Mittelpunkt zwischen den Strecken zu zwei benachbarten Ecken.'),
    w('Innenwinkel', 'M', 'Der Winkel innen im Vieleck, an einer Ecke.'),
    w('Parkett', 'E', 'Ein Muster aus Figuren, das eine Fläche ohne Lücken bedeckt.'),
  ],
});

// Kapitel 6 (ADR 0064). Stufen laut Fragerunde: Zuordnung, proportional, antiproportional, Schaubild, Dreisatz und umgekehrter Dreisatz
// ab F; Produkt, Wertepaar und Einteilung ab G; Quotient, quotientengleich und produktgleich ab M. Es bleibt bei „Schaubild“ und „Nullpunkt“.
Object.assign(wortspeicher, {
  '7.6.1': [
    w('Zuordnung', 'F', 'Zu jedem Wert einer Größe gehört ein Wert einer zweiten Größe: 2 kg → 5 €.'),
    w('proportional', 'F', 'Zum Doppelten gehört das Doppelte, zum Dreifachen das Dreifache.'),
    w('Schaubild', 'F', 'Ein Bild der Zuordnung mit zwei Achsen. Jeder Punkt zeigt zwei Werte, die zusammengehören.'),
    w('Nullpunkt', 'F', 'Der Punkt (0|0), an dem sich die beiden Achsen treffen.'),
    w('Wertepaar', 'G', 'Zwei Werte, die zusammengehören, zum Beispiel 2 kg und 5 €.'),
    w('Einteilung', 'G', 'Wie viel ein Kästchen an einer Achse wert ist.'),
    w('Grundgebühr', 'G', 'Ein fester Betrag, der immer dazukommt. Mit Grundgebühr ist eine Zuordnung nicht proportional.'),
    w('Quotient', 'M', 'Das Ergebnis einer Division. Bei proportionalen Zuordnungen ist der Quotient der Wertepaare immer gleich.'),
    w('quotientengleich', 'M', 'Alle Wertepaare haben denselben Quotienten. Dann ist die Zuordnung proportional.'),
  ],
  '7.6.2': [
    w('Dreisatz', 'F', 'Rechnung in drei Zeilen: gegebenes Wertepaar, Wert für 1, gesuchter Wert.'),
    w('Dreisatztabelle', 'F', 'Die drei Zeilen des Dreisatzes als Tabelle.'),
    w('Rechenpfeil', 'F', 'Der Pfeil am Rand der Dreisatztabelle. Er sagt, womit geteilt oder malgenommen wird.'),
    w('Zwischenschritt', 'G', 'Die mittlere Zeile im Dreisatz, meistens der Wert für 1.'),
    w('gemeinsamer Teiler', 'M', 'Eine Zahl, durch die sich zwei Zahlen teilen lassen. 3 ist ein gemeinsamer Teiler von 6 und 9.'),
    w('Verbrauch', 'M', 'Wie viel für eine feste Strecke oder Zeit gebraucht wird, zum Beispiel 6 l auf 100 km.'),
  ],
  '7.6.X1': [
    w('schätzen', 'F', 'Einen Wert ungefähr bestimmen, ohne alles zu zählen oder zu messen.'),
    w('Annahme', 'F', 'Ein Wert, von dem du beim Schätzen ausgehst, zum Beispiel: Ein Schritt ist etwa 60 cm lang.'),
    w('ungefähr', 'F', 'Nicht ganz genau, aber nah dran.'),
    w('hochrechnen', 'G', 'Von einem kleinen Teil mit dem Dreisatz auf das Ganze schließen.'),
    w('Stichprobe', 'G', 'Ein kleiner Teil, den du genau zählst oder misst, um auf das Ganze zu schließen.'),
    w('Größenordnung', 'M', 'Ob ein Wert bei Hunderten, Tausenden oder Millionen liegt.'),
  ],
  '7.6.3': [
    w('antiproportional', 'F', 'Zum Doppelten gehört die Hälfte, zum Dreifachen ein Drittel.'),
    w('die Hälfte', 'F', 'Geteilt durch 2.'),
    w('Produkt', 'G', 'Das Ergebnis einer Multiplikation. Bei antiproportionalen Zuordnungen ist das Produkt der Wertepaare immer gleich.'),
    w('Kurve', 'G', 'Eine gebogene Linie im Schaubild.'),
    w('produktgleich', 'M', 'Alle Wertepaare haben dasselbe Produkt. Dann ist die Zuordnung antiproportional.'),
  ],
  '7.6.4': [
    w('umgekehrter Dreisatz', 'F', 'Der Dreisatz für antiproportionale Zuordnungen: Links wird geteilt, rechts malgenommen, dann umgekehrt.'),
    w('Gegenrechnung', 'F', 'Die umgekehrte Rechnung: mal statt geteilt, geteilt statt mal.'),
    w('Vorrat', 'F', 'Eine Menge, die für eine bestimmte Zeit reicht.'),
    w('Zwischenschritt', 'G', 'Die mittlere Zeile im Dreisatz, meistens der Wert für 1.'),
    w('Gesamtgröße', 'M', 'Die Größe, die gleich bleibt, zum Beispiel die ganze Arbeit oder die ganze Strecke.'),
  ],
  '7.6.5': [
    w('Schaubild', 'F', 'Ein Bild der Zuordnung mit zwei Achsen. Jeder Punkt zeigt zwei Werte, die zusammengehören.'),
    w('Achse', 'F', 'Eine der beiden Linien mit Zahlen im Schaubild: eine nach rechts, eine nach oben.'),
    w('Wertetabelle', 'F', 'Eine Tabelle mit zwei Zeilen. Untereinander stehen die Werte, die zusammengehören.'),
    w('Einteilung', 'G', 'Wie viel ein Kästchen an einer Achse wert ist.'),
    w('Verlauf', 'M', 'Wie sich die Werte ändern: Die Linie steigt, fällt oder bleibt gleich hoch.'),
    w('Modell', 'M', 'Eine vereinfachte Annahme über die Wirklichkeit, zum Beispiel: Die Zuordnung ist proportional.'),
  ],
});

// Kapitel 7 (ADR 0065). Stufen laut Fragerunde: Auf F heißt es „das Ganze“, „der Teil“ und „Prozent“; Grundwert, Prozentwert und Prozentsatz
// stehen ab G. Formel, Skonto und Mehrwertsteuer ab M, Prozentpunkte, Netto- und Bruttopreis nur auf E. Es heißt „Prozentband“, nicht „Prozentstreifen“.
Object.assign(wortspeicher, {
  '7.7.1': [
    w('Prozent', 'F', 'Prozent heißt Hundertstel. 1 % ist ein Hundertstel vom Ganzen.'),
    w('Anteil', 'F', 'Ein Teil vom Ganzen, geschrieben als Bruch, als Dezimalzahl oder in Prozent.'),
    w('das Ganze', 'F', 'Alles zusammen. Das Ganze sind immer 100 %.'),
    w('Hundertstel', 'F', 'Ein Teil, wenn das Ganze in 100 gleiche Teile geteilt ist.'),
    w('Grundwert', 'G', 'Das Ganze. Der Grundwert gehört zu 100 %. Kurz: G.'),
    w('Prozentwert', 'G', 'Der Teil vom Ganzen. Er hat dieselbe Einheit wie der Grundwert. Kurz: W.'),
    w('Prozentsatz', 'G', 'Der Anteil in Prozent, zum Beispiel 25 %. Kurz: p %.'),
    w('Tausendstel', 'M', 'Ein Teil, wenn das Ganze in 1000 gleiche Teile geteilt ist. 0,125 sind 125 Tausendstel.'),
  ],
  '7.7.2': [
    w('Anzahl', 'F', 'Wie viele es sind.'),
    w('Anteil', 'F', 'Ein Teil vom Ganzen, geschrieben als Bruch, als Dezimalzahl oder in Prozent.'),
    w('absolut', 'G', 'Beim absoluten Vergleich vergleichst du die Anzahlen selbst.'),
    w('relativ', 'G', 'Beim relativen Vergleich vergleichst du die Anteile. Das ist fair, wenn die Gruppen verschieden groß sind.'),
    w('Trefferquote', 'M', 'Der Anteil der Treffer an allen Versuchen, meistens in Prozent.'),
    w('Prozentpunkte', 'E', 'Der Unterschied zwischen zwei Prozentsätzen. Von 20 % auf 25 % sind es 5 Prozentpunkte.'),
  ],
  '7.7.X1': [
    w('Prozentband', 'F', 'Ein Band mit zwei Reihen von Zahlen: oben die Prozente von 0 % bis 100 %, unten die Größe.'),
    w('Teilstrich', 'F', 'Ein kleiner Strich am Prozentband. Oben und unten gehören die Werte am selben Strich zusammen.'),
    w('Skala', 'G', 'Eine Reihe von Zahlen in gleichen Abständen. Das Prozentband hat zwei davon.'),
    w('Verhältnis', 'M', 'Wie zwei Werte zueinander stehen. Am Prozentband ist das Verhältnis von Größe und Prozent an jedem Teilstrich gleich.'),
  ],
  '7.7.3': [
    w('Anteil', 'F', 'Ein Teil vom Ganzen, geschrieben als Bruch, als Dezimalzahl oder in Prozent.'),
    w('Prozentband', 'F', 'Ein Band mit zwei Reihen von Zahlen: oben die Prozente von 0 % bis 100 %, unten die Größe.'),
    w('Prozentsatz', 'G', 'Der Anteil in Prozent, zum Beispiel 25 %. Kurz: p %.'),
    w('Formel', 'M', 'Eine Rechenvorschrift mit Buchstaben, zum Beispiel W = G · p : 100.'),
    w('Zunahme', 'M', 'Etwas wird mehr. Die Zunahme in Prozent bezieht sich auf den alten Wert.'),
    w('Abnahme', 'M', 'Etwas wird weniger. Die Abnahme in Prozent bezieht sich auf den alten Wert.'),
  ],
  '7.7.4': [
    w('Dreisatztabelle', 'F', 'Die drei Zeilen des Dreisatzes als Tabelle. Bei Prozenten steht in der ersten Zeile 100 %.'),
    w('Rechenpfeil', 'F', 'Der Pfeil am Rand der Dreisatztabelle. Er sagt, womit geteilt oder malgenommen wird.'),
    w('Prozentwert', 'G', 'Der Teil vom Ganzen. Er hat dieselbe Einheit wie der Grundwert. Kurz: W.'),
    w('Zwischenschritt', 'G', 'Die mittlere Zeile im Dreisatz, meistens der Wert für 1 % oder für 10 %.'),
    w('Formel', 'M', 'Eine Rechenvorschrift mit Buchstaben, zum Beispiel W = G · p : 100.'),
  ],
  '7.7.5': [
    w('das Ganze', 'F', 'Alles zusammen. Das Ganze sind immer 100 %.'),
    w('Grundwert', 'G', 'Das Ganze. Der Grundwert gehört zu 100 %. Kurz: G.'),
    w('Zwischenschritt', 'G', 'Die mittlere Zeile im Dreisatz, meistens der Wert für 1 % oder für 10 %.'),
    w('Probe', 'M', 'Rechne zurück: Der Prozentsatz vom Grundwert muss wieder den Prozentwert ergeben.'),
  ],
  '7.7.6': [
    w('Kreisdiagramm', 'F', 'Ein Kreis steht für das Ganze. Jeder Anteil ist ein farbiges Stück des Kreises.'),
    w('Streifendiagramm', 'F', 'Ein Streifen steht für das Ganze. Jeder Anteil ist ein farbiges Stück des Streifens.'),
    w('Balkendiagramm', 'F', 'Jeder Balken zeigt einen Wert. Je länger der Balken, desto größer der Wert.'),
    w('Legende', 'F', 'Die Liste neben dem Diagramm. Sie sagt, welche Farbe wofür steht.'),
    w('Winkel', 'F', 'Wie weit ein Stück des Kreises geöffnet ist. Der ganze Kreis hat 360°.'),
    w('Ausschnitt', 'G', 'Ein Stück des Kreisdiagramms, wie ein Stück Kuchen.'),
    w('Mittelpunktswinkel', 'M', 'Der Winkel eines Ausschnitts am Mittelpunkt des Kreises.'),
  ],
  '7.7.X2': [
    w('Rabatt', 'F', 'Ein Preisnachlass: Die Ware wird um einen Anteil billiger.'),
    w('Preisnachlass', 'F', 'Der Betrag, um den eine Ware billiger wird.'),
    w('reduziert', 'G', 'Der Preis wurde gesenkt.'),
    w('Skonto', 'M', 'Ein kleiner Preisnachlass für alle, die eine Rechnung schnell bezahlen.'),
    w('Mehrwertsteuer', 'M', 'Eine Steuer, die zum Preis dazukommt. Meistens sind es 19 %, bei Lebensmitteln und Büchern 7 %.'),
    w('Nettopreis', 'E', 'Der Preis ohne Mehrwertsteuer.'),
    w('Bruttopreis', 'E', 'Der Preis mit Mehrwertsteuer. Das ist der Preis an der Kasse.'),
  ],
});

// Kapitel 8 (ADR 0066). Stufen laut Fragerunde: „Ergebnis“ und „Zufallsexperiment“ ab F, „Ereignis“ und „Laplace-Experiment“ ab G,
// „Gegenereignis“ und die Schreibweise P(…) ab M, Mengenklammern nur auf E. „Ergebnis“ heißt in diesem Kapitel nur der Ausgang eines Zufallsexperiments.
Object.assign(wortspeicher, {
  '7.8.1': [
    w('Zufallsexperiment', 'F', 'Ein Versuch, bei dem du vorher nicht weißt, was herauskommt. Beispiel: Würfeln.'),
    w('Ergebnis', 'F', 'Das, was bei einem Zufallsexperiment herauskommt. Beim Würfeln gibt es die Ergebnisse 1, 2, 3, 4, 5 und 6.'),
    w('Zufallsgerät', 'F', 'Ein Gerät für ein Zufallsexperiment: Würfel, Münze, Glücksrad oder Beutel mit Kugeln.'),
    w('Glücksrad', 'F', 'Ein Rad mit Feldern. Du drehst es. Der Zeiger zeigt am Ende auf ein Feld.'),
    w('Versuchsreihe', 'F', 'Dasselbe Zufallsexperiment wird viele Male wiederholt, und die Ergebnisse werden gezählt.'),
    w('Anteil', 'F', 'Ein Teil vom Ganzen, geschrieben als Bruch, als Dezimalzahl oder in Prozent.'),
    w('absolute Häufigkeit', 'G', 'Die Anzahl, wie oft ein Ergebnis vorkommt.'),
    w('relative Häufigkeit', 'G', 'Der Anteil: absolute Häufigkeit geteilt durch die Anzahl aller Versuche.'),
    w('Schätzwert', 'G', 'Ein Wert, der ungefähr stimmt. Die relative Häufigkeit ist ein Schätzwert für die Wahrscheinlichkeit.'),
    w('Wahrscheinlichkeit', 'G', 'Eine Zahl von 0 bis 1. Sie sagt, wie groß die Chance für ein Ergebnis ist.'),
    w('Reihenfolge', 'M', 'Bei zwei Würfen zählt, was zuerst kommt. Erst Kopf, dann Zahl ist ein anderes Ergebnis als erst Zahl, dann Kopf.'),
    w('verlässlich', 'M', 'Darauf kannst du dich verlassen. Eine lange Versuchsreihe ist verlässlicher als eine kurze.'),
  ],
  '7.8.2': [
    w('Chance', 'F', 'Wie leicht etwas eintritt. Eine große Chance heißt: Es kommt oft vor.'),
    w('günstig', 'F', 'Ein Ergebnis ist günstig, wenn es zu dem passt, was du suchst.'),
    w('möglich', 'F', 'Ein Ergebnis ist möglich, wenn es vorkommen kann.'),
    w('Wahrscheinlichkeit', 'F', 'Eine Zahl von 0 bis 1. Sie sagt, wie groß die Chance ist. Du schreibst sie als Bruch.'),
    w('sicher', 'F', 'Etwas tritt immer ein. Die Wahrscheinlichkeit ist 1.'),
    w('unmöglich', 'F', 'Etwas tritt nie ein. Die Wahrscheinlichkeit ist 0.'),
    w('Laplace-Experiment', 'G', 'Ein Zufallsexperiment, bei dem alle Ergebnisse gleich wahrscheinlich sind. Beispiel: ein Wurf mit dem Würfel.'),
    w('gleich wahrscheinlich', 'G', 'Zwei Ergebnisse haben dieselbe Chance.'),
    w('P', 'M', 'Kurz für Wahrscheinlichkeit. P(6) ist die Wahrscheinlichkeit für eine 6.'),
  ],
  '7.8.3': [
    w('Ergebnis', 'F', 'Das, was bei einem Zufallsexperiment herauskommt. Beim Würfeln gibt es die Ergebnisse 1, 2, 3, 4, 5 und 6.'),
    w('günstig', 'F', 'Ein Ergebnis ist günstig, wenn es zu dem passt, was du suchst.'),
    w('fair', 'F', 'Ein Spiel ist fair, wenn alle die gleiche Chance auf den Sieg haben.'),
    w('Ereignis', 'G', 'Mehrere Ergebnisse zusammen. „Gerade Zahl“ ist beim Würfeln das Ereignis mit den Ergebnissen 2, 4 und 6.'),
    w('Primzahl', 'G', 'Eine Zahl mit genau zwei Teilern: 1 und sie selbst. Die ersten Primzahlen sind 2, 3, 5 und 7.'),
    w('Gegenereignis', 'M', 'Alle Ergebnisse, die nicht zum Ereignis gehören. Beide Wahrscheinlichkeiten ergeben zusammen 1.'),
    w('P', 'M', 'Kurz für Wahrscheinlichkeit. P(gerade Zahl) ist die Wahrscheinlichkeit für eine gerade Zahl.'),
    w('Menge', 'E', 'Die Ergebnisse eines Ereignisses in geschweiften Klammern, zum Beispiel {2; 4; 6}.'),
  ],
  '7.8.X1': [
    w('Augensumme', 'E', 'Die Summe der Augenzahlen von zwei Würfeln.'),
    w('Pasch', 'E', 'Beide Würfel zeigen dieselbe Augenzahl.'),
    w('Menge', 'E', 'Die Ergebnisse eines Ereignisses in geschweiften Klammern, zum Beispiel {(1|2); (2|1)}.'),
    w('Zahlenpaar', 'E', 'Ein Ergebnis bei zwei Würfeln. Im Zahlenpaar steht zuerst der erste Würfel, dann der zweite.'),
  ],
});

// Voraussetzungen (ADR 0017): Lernziele, auf denen ein Lernziel aufbaut. Sie dürfen in Klasse 5 und 6 liegen (ADR 0037).
const voraussetzungen = {
  // Seit Version 0.71 (ADR 0059) kennen die Kinder negative Zahlen schon aus Klasse 6 Kapitel 9: Die Vorstufe zeigt auf 6.9.1 bis 6.9.3.
  '7.1.1-Z1': ['5.2.1-N1', '5.9.3-K2', '6.9.1-N1', '6.9.1-N2'],
  '7.1.1-Z2': ['7.1.1-Z1', '6.9.2-R2'],
  '7.1.X1-K1': ['7.1.1-Z1', '5.5.4-K1', '5.5.4-K2'],
  '7.1.2-V1': ['7.1.1-Z1', '5.2.1-N2', '6.9.3-V1'],
  '7.1.2-V2': ['7.1.2-V1', '6.1.4-V2', '6.9.3-V2'],
  '7.1.X2-W1': ['7.1.1-Z1', '5.3.1-K1'],
  '7.1.3-A1': ['7.1.1-Z2', '5.3.1-K1'],
  '7.1.3-A2': ['7.1.3-A1', '6.2.1-A1'],
  '7.1.4-S1': ['7.1.3-A1', '5.3.1-K2'],
  '7.1.4-S2': ['7.1.4-S1', '6.2.2-U1'],
  '7.1.5-R1': ['7.1.4-S1', '5.3.4-B1'],
  '7.1.5-R2': ['7.1.5-R1', '5.3.5-R2'],
  '7.1.6-P1': ['7.1.3-A1', '5.4.1-K1'],
  '7.1.6-P2': ['7.1.6-P1', '6.2.5-P1'],
  '7.1.7-D1': ['7.1.6-P1', '5.4.1-K2'],
  '7.1.7-D2': ['7.1.7-D1', '6.2.4-T1'],
  '7.1.8-T1': ['7.1.6-P1', '7.1.4-S1', '5.4.6-T1'],
  '7.1.8-T2': ['7.1.8-T1', '5.4.7-V1', '5.4.7-V2'],
  '7.1.X3-C1': ['7.1.4-S1'],
  '7.1.X4-B1': ['7.1.4-S1', '5.6.2-B2'],
  '7.2.1-W1': ['5.7.4-W1', '5.7.3-A1', '5.5.1-B1'],
  '7.2.1-W2': ['7.2.1-W1', '5.5.3-P1'],
  '7.2.2-S1': ['5.7.X2-D1', '5.7.4-W1'],
  '7.2.2-S2': ['7.2.2-S1', '7.2.1-W2'],
  '7.2.3-D1': ['5.7.X2-D1', '5.7.3-A1'],
  '7.2.3-D2': ['7.2.3-D1', '7.2.2-S1'],
  '7.2.4-K1': ['7.2.3-D1', '5.7.X2-D2'],
  '7.2.4-K2': ['7.2.4-K1', '5.7.4-W2', '5.5.1-B2', '5.7.1-R2'],
  '7.2.5-T1': ['7.2.2-S1', '5.7.1-R1'],
  '7.2.5-T2': ['7.2.5-T1', '5.7.1-R2', '5.5.4-K2'],
  '7.2.X1-T1': ['7.2.5-T2', '5.5.2-S2'],
  '7.2.6-H1': ['7.2.3-D1', '5.5.2-S2'],
  '7.2.6-H2': ['7.2.6-H1'],
  '7.2.7-O1': ['5.5.2-S2', '5.7.1-R2', '5.5.5-D1'],
  '7.2.7-O2': ['7.2.7-O1', '5.7.4-W2'],
  '7.2.X2-U1': ['7.2.7-O1'],
  '7.2.X3-I1': ['7.2.7-O2'],
  // Kapitel 3 (ADR 0061): Brücken zu Kapitel 1 (Klammern, Ausmultiplizieren, Malnehmen und Teilen mit Vorzeichen) und zu Klasse 5 und 6.
  '7.3.1-V1': ['5.4.6-T3', '5.3.4-B2'],
  '7.3.1-V2': ['7.3.1-V1', '7.1.8-T1', '6.7.1-D1'],
  '7.3.2-A1': ['7.3.1-V1', '7.1.5-R2'],
  '7.3.2-A2': ['7.3.2-A1', '5.8.3-R1'],
  '7.3.3-P1': ['7.3.2-A1', '7.1.6-P1', '5.4.4-P1'],
  '7.3.3-P2': ['7.3.3-P1', '7.1.7-D1'],
  '7.3.4-K1': ['7.3.2-A1', '7.1.5-R1'],
  '7.3.4-K2': ['7.3.4-K1', '7.3.2-A2'],
  '7.3.5-D1': ['7.3.3-P1', '7.1.8-T2', '5.4.7-V1'],
  '7.3.5-D2': ['7.3.5-D1', '7.3.4-K2'],
  // Kapitel 4 (ADR 0062): Brücken zu Kapitel 3 (Einsetzen, Zusammenfassen, Klammern) und zu den fehlenden Zahlen aus Kapitel 1.
  '7.4.1-P1': ['7.3.1-V2'],
  '7.4.1-P2': ['7.4.1-P1', '7.3.1-V2'],
  '7.4.2-U1': ['7.4.1-P2', '7.1.7-D2'],
  '7.4.2-U2': ['7.4.2-U1', '7.3.2-A1'],
  '7.4.3-K1': ['7.4.2-U1', '7.3.5-D1'],
  '7.4.3-K2': ['7.4.3-K1', '7.4.2-U2', '7.3.4-K2'],
  '7.4.4-S1': ['7.4.2-U2', '7.3.1-V1', '7.3.2-A2'],
  '7.4.4-S2': ['7.4.4-S1', '7.4.3-K1'],
  // Kapitel 5 (ADR 0063): Brücken zu den Vierecken der Klasse 5 (5.5.7 bis 5.5.9), zu Kapitel 2 (Winkel, Konstruieren) und zu Kapitel 4.
  '7.5.1-V1': ['5.5.7-V1', '5.5.8-V2', '5.5.9-V3'],
  '7.5.1-V2': ['7.5.1-V1', '5.5.6-A1', '5.5.9-V4'],
  '7.5.X1-H1': ['7.5.1-V1', '5.5.9-V4'],
  '7.5.2-W1': ['7.2.2-S1', '5.7.4-W1'],
  '7.5.2-W2': ['7.5.2-W1', '7.5.1-V1', '7.2.1-W2'],
  '7.5.3-Z1': ['7.5.1-V1', '7.2.4-K2', '5.5.3-P1'],
  '7.5.3-Z2': ['7.5.3-Z1', '7.5.1-V2'],
  '7.5.X2-R1': ['7.5.2-W1', '7.2.3-D2', '5.7.1-R2'],
  // Kapitel 6 (ADR 0064): Brücken zu den Zuordnungen der Klasse 6 (6.7.x) und zum Rechnen mit Dezimalzahlen (6.5.x).
  '7.6.1-P1': ['6.7.2-P1', '6.7.5-S1'],
  '7.6.1-P2': ['7.6.1-P1', '6.7.2-P2', '6.7.5-S2'],
  '7.6.2-R1': ['7.6.1-P2', '6.7.6-R1', '6.5.4-D1'],
  '7.6.2-R2': ['7.6.2-R1', '6.7.6-R2'],
  '7.6.X1-S1': ['7.6.2-R1', '6.5.3-M1'],
  '7.6.3-A1': ['7.6.1-P1', '6.7.2-P1'],
  '7.6.3-A2': ['7.6.3-A1', '6.7.2-P2'],
  '7.6.4-U1': ['7.6.3-A2', '7.6.2-R1'],
  '7.6.4-U2': ['7.6.4-U1', '7.6.2-R2'],
  '7.6.5-D1': ['7.6.1-P2', '7.6.3-A2', '6.7.1-D2'],
  '7.6.5-D2': ['7.6.5-D1', '7.6.4-U2'],
  '7.7.1-P1': ['6.4.7-P1', '6.4.7-P2', '6.4.5-U1'],
  '7.7.1-P2': ['7.7.1-P1', '6.1.5-T1'],
  '7.7.2-V1': ['7.7.1-P1', '6.8.4-H1'],
  '7.7.2-V2': ['7.7.2-V1', '6.8.4-H2'],
  '7.7.X1-B1': ['7.7.1-P2', '6.8.5-L2'],
  '7.7.3-S1': ['7.7.1-P2', '6.4.7-P2', '6.5.4-D1'],
  '7.7.3-S2': ['7.7.3-S1', '7.7.2-V2'],
  '7.7.4-W1': ['7.7.1-P2', '7.6.2-R1', '6.1.5-T1'],
  '7.7.4-W2': ['7.7.4-W1', '7.6.2-R2'],
  '7.7.5-R1': ['7.7.4-W1', '6.1.5-T2'],
  '7.7.5-R2': ['7.7.5-R1', '7.7.3-S1'],
  '7.7.6-D1': ['7.7.1-P1', '6.8.5-L2'],
  '7.7.6-D2': ['7.7.6-D1', '6.8.5-L1'],
  '7.7.X2-A1': ['7.7.4-W2', '7.7.5-R1'],
  '7.8.1-Z1': ['6.8.1-E1'],
  '7.8.1-Z2': ['7.8.1-Z1', '6.8.4-H1', '6.8.4-H2'],
  '7.8.2-L1': ['7.8.1-Z1', '6.1.1-B1', '6.1.3-K2'],
  '7.8.2-L2': ['7.8.2-L1', '7.8.1-Z2'],
  '7.8.3-N1': ['7.8.2-L1', '7.7.1-P1'],
  '7.8.3-N2': ['7.8.3-N1', '6.1.4-V2'],
  '7.8.X1-K1': ['7.8.3-N1'],
};

// Grundlage (ADR 0015): der Baustein, den die Förderstufe F übt. Er steht im Hinweis für die Lehrkraft.
const grundlagen = {
  '7.1.1-Z1': 'Am Thermometer und an der Zahlengeraden von −10 bis 10 ganze Zahlen ablesen und antippen',
  '7.1.1-Z2': 'An der Zahlengeraden die Schritte bis zur Null zählen und die Zahl auf der anderen Seite finden',
  '7.1.X1-K1': 'Vom Nullpunkt aus erst nach rechts oder links, dann nach oben oder unten gehen',
  '7.1.2-V1': 'Zwei Zahlen an der Zahlengeraden vergleichen: Die linke Zahl ist die kleinere',
  '7.1.2-V2': 'Drei Zahlen von −10 bis 10 an der Zahlengeraden ordnen und Schritte zwischen zwei Zahlen zählen',
  '7.1.X2-W1': 'An der Zahlengeraden vom Start aus einen Schritt nach rechts oder links gehen und das Ziel ablesen',
  '7.1.3-A1': 'Eine Plusaufgabe als Sprung an der Zahlengeraden lesen: bei der ersten Zahl starten, dann nach rechts oder links',
  '7.1.3-A2': 'Zwei Sprünge an der Zahlengeraden hintereinander ausführen und das Ziel ablesen',
  '7.1.4-S1': 'Eine Minusaufgabe als Sprung nach links an der Zahlengeraden lesen, auch über die Null hinweg',
  '7.1.4-S2': 'Den Unterschied zweier Temperaturen am Thermometer abzählen',
  '7.1.5-R1': 'Zwei Zeichen vor einer Zahl zu einem Zeichen zusammenfassen: aus + (−3) wird − 3',
  '7.1.5-R2': 'In einer Rechnung mit drei Zahlen zuerst die zwei Zahlen verrechnen, die gut zusammenpassen',
  '7.1.6-P1': 'Eine Malaufgabe als gleich lange Sprünge nach links an der Zahlengeraden lesen: 3 · (−4)',
  '7.1.6-P2': 'Erst das Vorzeichen bestimmen, dann die Aufgabe aus dem kleinen Einmaleins rechnen',
  '7.1.7-D1': 'Einen Weg an der Zahlengeraden in gleich lange Sprünge teilen: (−12) : 3',
  '7.1.7-D2': 'Zu einer Malaufgabe mit negativen Zahlen die Umkehraufgabe finden',
  '7.1.8-T1': 'In einer Rechnung mit Plus und Mal zuerst die Malaufgabe rechnen, am Bild der Sprünge',
  '7.1.8-T2': 'Eine Zahl mal eine Klammer in zwei Malaufgaben zerlegen, mit Lücken zum Ausfüllen',
  '7.1.X3-C1': 'Am Thermometer ablesen und abzählen, um wie viel Grad es wärmer oder kälter wird',
  '7.1.X4-B1': 'Am Kontoauszug mit einer Buchung den neuen Kontostand an der Zahlengeraden bestimmen',
  '7.2.1-W1': 'An einer Geradenkreuzung mit Winkeln in Zehnerschritten erkennen, welcher Winkel gegenüber und welcher daneben liegt',
  '7.2.1-W2': 'An zwei Parallelen den Winkel an derselben Stelle finden und abschreiben',
  '7.2.2-S1': 'Zwei Winkel im Bild addieren und das Ergebnis von 180° abziehen',
  '7.2.2-S2': 'Die drei Winkel eines Dreiecks im Bild zusammenzählen und mit 180° vergleichen',
  '7.2.3-D1': 'Am Bild zählen, wie viele Seiten gleich lang sind, und den größten Winkel mit 90° vergleichen',
  '7.2.3-D2': 'Im Bild die markierten gleich langen Seiten und gleich großen Winkel finden',
  '7.2.4-K1': 'In der Planfigur die gegebenen Seiten und Winkel markieren',
  '7.2.4-K2': 'Am Karogitter mit vorgegebenen Kreisbögen die dritte Ecke antippen',
  '7.2.5-T1': 'Im Bild den rechten Winkel auf dem Halbkreis finden',
  '7.2.5-T2': 'Am Karogitter den Mittelpunkt von AB finden und den Halbkreis zeichnen',
  '7.2.6-H1': 'Am Karogitter von einer Ecke aus senkrecht zu einer waagerechten Seite gehen',
  '7.2.6-H2': 'Am Karogitter die Seite verlängern und von der Ecke aus senkrecht darauf gehen',
  '7.2.7-O1': 'Am Karogitter die Mitte einer waagerechten Strecke finden und senkrecht durchgehen',
  '7.2.7-O2': 'Am Karogitter einen Winkel an einer Gitterecke halbieren (Diagonale)',
  '7.2.X1-T1': 'Am Karogitter prüfen, ob eine Gerade den Kreis trifft, berührt oder verfehlt',
  '7.2.X2-U1': 'Den Punkt finden, der von drei Ecken gleich weit entfernt ist, durch Kästchenzählen',
  '7.2.X3-I1': 'Den Punkt im Dreieck finden, der von allen Seiten gleich weit entfernt ist, durch Abzählen',
  '7.3.1-V1': 'Am Streckenbild zu einem Term mit einer Variable das passende Bild und den passenden Text finden',
  '7.3.1-V2': 'Für die Variable eine Zahl bis 10 einsetzen und in zwei Schritten rechnen, mit Lücken',
  '7.3.2-A1': 'Am Streckenbild gleich lange Strecken x zählen und als Produkt schreiben: x + x + x = 3 · x',
  '7.3.2-A2': 'Am Streckenbild Strecken x und Zahlen getrennt zusammenzählen',
  '7.3.3-P1': 'Am Rechteckbild den Flächeninhalt als Produkt aus Zahl und Variable schreiben',
  '7.3.3-P2': 'Ein Produkt aus Zahl und Variable am Streckenbild in gleich große Teile teilen',
  '7.3.4-K1': 'Am Streckenbild sehen, dass eine Plusklammer wegfallen darf und nach einem Minus beide Stücke weggenommen werden',
  '7.3.4-K2': 'Eine Plusklammer weglassen und danach die Zahlen zusammenzählen, mit Lücken',
  '7.3.5-D1': 'Am Rechteckbild eine Zahl mal eine Summe in zwei Malaufgaben zerlegen, mit Lücken',
  '7.3.5-D2': 'Am Rechteckbild ausmultiplizieren und die Zahlen danach zusammenzählen, mit Lücken',
  '7.4.1-P1': 'An der Waage eine Zahl für x einsetzen und prüfen, ob beide Seiten gleich schwer sind',
  '7.4.1-P2': 'Für x der Reihe nach kleine Zahlen einsetzen, bis beide Seiten gleich sind, mit Tabelle',
  '7.4.2-U1': 'An der Waage auf beiden Seiten dieselben Gewichte wegnehmen, bis x allein liegt',
  '7.4.2-U2': 'An der Waage auf beiden Seiten gleich viele Säckchen x wegnehmen',
  '7.4.3-K1': 'An der Waage gleiche Päckchen aufteilen: Ein Päckchen ist ein Teil vom Ganzen',
  '7.4.3-K2': 'Eine Plusklammer weglassen und danach die Zahlen zusammenzählen, mit Lücken',
  '7.4.4-S1': 'Zu einem Zahlenrätsel die passende Gleichung finden und mit der Waage lösen',
  '7.4.4-S2': 'Zu einer kurzen Sachaufgabe die passende Gleichung auswählen und die Lösung einsetzen',
  '7.5.1-V1': 'Am Karogitter parallele Seiten, gleich lange Seiten und rechte Winkel eines Vierecks finden und den Namen wählen',
  '7.5.1-V2': 'Am Karogitter die eingezeichneten Diagonalen vergleichen und Symmetrieachsen zählen',
  '7.5.X1-H1': 'Im Haus der Vierecke einem Pfeil folgen und den Satz „Jedes … ist auch ein …“ ergänzen',
  '7.5.2-W1': 'Drei Winkel im Bild addieren und das Ergebnis von 360° abziehen',
  '7.5.2-W2': 'Im Bild die markierten gleich großen Winkel finden und abschreiben',
  '7.5.3-Z1': 'Am Karogitter die vierte Ecke eines Rechtecks oder Parallelogramms antippen',
  '7.5.3-Z2': 'Am Karogitter mit vorgegebenen Diagonalen die fehlende Ecke antippen',
  '7.5.X2-R1': 'Am Bild Ecken und Symmetrieachsen eines regelmäßigen Vielecks zählen',
  '7.6.1-P1': 'An einer Wertetabelle prüfen, ob zum Doppelten das Doppelte gehört',
  '7.6.1-P2': 'Eine Tabelle durch Verdoppeln und Halbieren ergänzen und zwei Punkte ins Schaubild eintragen',
  '7.6.2-R1': 'Die Dreisatztabelle mit vorgegebenen Rechenpfeilen ausfüllen',
  '7.6.2-R2': 'Eine Einkaufsaufgabe in der Dreisatztabelle mit vorgegebenen Rechenpfeilen lösen',
  '7.6.X1-S1': 'Von 10 auf 100 hochrechnen, in der Dreisatztabelle mit vorgegebenen Rechenpfeilen',
  '7.6.3-A1': 'An einer Wertetabelle prüfen, ob zum Doppelten die Hälfte gehört',
  '7.6.3-A2': 'Eine Tabelle durch Verdoppeln und Halbieren in Gegenrichtung ergänzen',
  '7.6.4-U1': 'Die Dreisatztabelle mit der Gegenrechnung an vorgegebenen Rechenpfeilen ausfüllen',
  '7.6.4-U2': 'Entscheiden, ob zum Doppelten das Doppelte oder die Hälfte gehört',
  '7.6.5-D1': 'Einen Wert aus einer Wertetabelle oder an einem Punkt im Schaubild ablesen',
  '7.6.5-D2': 'Mit „Zum Doppelten gehört …“ die Art einer Zuordnung an einer Tabelle wählen',
  '7.7.1-P1': 'Am Hunderterfeld und am Prozentband die Anteile 10 %, 25 %, 50 %, 75 % und 100 % als Bruch und in Prozent angeben',
  '7.7.1-P2': 'In einem Satz das Ganze, den Teil und die Prozente finden',
  '7.7.2-V1': 'Bei gleich großen Gruppen die Anzahlen und die Anteile vergleichen',
  '7.7.2-V2': 'Anteile von 10, 20, 50 und 100 in Prozent angeben und vergleichen',
  '7.7.X1-B1': 'Am Prozentband mit Schritten von 25 % den Wert unter einem Teilstrich ablesen',
  '7.7.3-S1': 'Am Prozentband ablesen, wie viel Prozent ein Teil vom Ganzen ist',
  '7.7.3-S2': 'In einer Alltagssituation am Prozentband den Anteil in Prozent ablesen',
  '7.7.4-W1': '10 %, 25 %, 50 % und 75 % von einer glatten Zahl bestimmen, mit Prozentband oder Dreisatztabelle',
  '7.7.4-W2': 'In einer Alltagssituation den Teil zu 10 %, 25 %, 50 % oder 75 % bestimmen',
  '7.7.5-R1': 'Mit Prozentband oder Dreisatztabelle vom Teil auf das Ganze schließen',
  '7.7.5-R2': 'Entscheiden, ob das Ganze, der Teil oder die Prozente gesucht sind',
  '7.7.6-D1': 'Im Streifendiagramm mit vollen Zentimetern Anteile in Prozent ablesen',
  '7.7.6-D2': 'Im Kreisdiagramm die Hälfte und das Viertel erkennen und in Prozent angeben',
  '7.7.X2-A1': 'Den Rabatt und den neuen Preis bei 10 %, 25 % und 50 % bestimmen',
  '7.8.1-Z1': 'An Würfel, Münze und Glücksrad alle möglichen Ergebnisse nennen',
  '7.8.1-Z2': 'In einer Versuchsreihe mit 10, 20, 50 oder 100 Versuchen Anzahl und Anteil eines Ergebnisses bestimmen',
  '7.8.2-L1': 'Am Bild die günstigen und die möglichen Ergebnisse zählen und als Bruch schreiben',
  '7.8.2-L2': 'Entscheiden, ob etwas sicher, möglich oder unmöglich ist, und ob alle Felder eines Glücksrads gleich groß sind',
  '7.8.3-N1': 'Die günstigen Ergebnisse zu einer Beschreibung wie „gerade Zahl“ ankreuzen und zählen',
  '7.8.3-N2': 'Bei zwei Spielern zählen, wer bei wie vielen Ergebnissen gewinnt',
  '7.8.X1-K1': 'Für zwei Münzwürfe alle vier Ergebnisse geordnet aufschreiben',
};

// Bildungsplan 2016, Standards der Klassen 7/8/9 (ADR 0044). Quelle: Niveauübersicht der Lehrkraft (docs/quellen/aufgabenniveaus-klasse-7.md).
// „aus Kl. 5/6“ heißt: ein Standard der Klassen 5/6, den das Kapitel wieder aufgreift.
const bp = {
  '7.1.1-Z1': '3.1.1 (4), (7) aus Kl. 5/6',
  '7.1.1-Z2': '3.1.1 (7) aus Kl. 5/6, Betrag 3.1.1 (8), Betragsstriche ab M (Nils 02.12.2026)',
  '7.1.X1-K1': '3.1.1 (7) aus Kl. 5/6',
  '7.1.2-V1': '3.1.1 (7) aus Kl. 5/6',
  '7.1.2-V2': '3.1.1 (7) aus Kl. 5/6',
  '7.1.X2-W1': '3.2.1 (1)',
  '7.1.3-A1': '3.2.1 (1)',
  '7.1.3-A2': '3.2.1 (1)',
  '7.1.4-S1': '3.2.1 (1)',
  '7.1.4-S2': '3.2.1 (1)',
  '7.1.5-R1': '3.2.1 (2), (11)',
  '7.1.5-R2': '3.2.1 (11), 3.1.1 (25) aus Kl. 5/6',
  '7.1.6-P1': '3.2.1 (1)',
  '7.1.6-P2': '3.2.1 (1)',
  '7.1.7-D1': '3.2.1 (1)',
  '7.1.7-D2': '3.2.1 (1)',
  '7.1.8-T1': '3.2.1 (2)',
  '7.1.8-T2': '3.2.1 (10), (11)',
  '7.1.X3-C1': '3.2.1 (1)',
  '7.1.X4-B1': '3.2.1 (1)',
  '7.2.1-W1': '3.2.3 (3), auf G [MSA]',
  '7.2.1-W2': '3.2.3 (3), auf G [MSA]',
  '7.2.2-S1': '3.2.3 (4), (5)',
  '7.2.2-S2': '3.2.3 (4)',
  '7.2.3-D1': '3.2.3 (1)',
  '7.2.3-D2': '3.2.3 (5)',
  '7.2.4-K1': '3.2.3 (7)',
  '7.2.4-K2': '3.2.3 (7), (8)',
  '7.2.5-T1': '3.2.3 (6), auf G [MSA]',
  '7.2.5-T2': '3.2.3 (6), (10)',
  '7.2.X1-T1': '3.2.3 (12), nur E',
  '7.2.6-H1': '3.2.3 (9)',
  '7.2.6-H2': '3.2.3 (9)',
  '7.2.7-O1': '3.2.3 (9), (10)',
  '7.2.7-O2': '3.2.3 (9), (10)',
  '7.2.X2-U1': '3.2.3 (9), (11), nur E',
  '7.2.X3-I1': '3.2.3 (9), (11), nur E',
  // Kapitel 3 (ADR 0061), Niveauübersicht K03.
  '7.3.1-V1': '3.2.1 (7), auf G zuordnen statt aufstellen',
  '7.3.1-V2': '3.2.1 (9)',
  '7.3.2-A1': '3.2.1 (11)',
  '7.3.2-A2': '3.2.1 (7), (11)',
  '7.3.3-P1': '3.2.1 (11)',
  '7.3.3-P2': '3.2.1 (11)',
  '7.3.4-K1': '3.2.1 (11)',
  '7.3.4-K2': '3.2.1 (11)',
  '7.3.5-D1': '3.2.1 (10), (11)',
  '7.3.5-D2': '3.2.1 (10), (11), Ausklammern nur E',
  // Kapitel 4 (ADR 0062), Niveauübersicht K04. Der Wortlaut von 3.2.1 (23) ist auf G, M und E gleich.
  '7.4.1-P1': '3.2.1 (9), (23)',
  '7.4.1-P2': '3.2.1 (23), systematisches Probieren',
  '7.4.2-U1': '3.2.1 (23)',
  '7.4.2-U2': '3.2.1 (23), Lösbarkeit 3.2.1 (30) nur E',
  '7.4.3-K1': '3.2.1 (11), (23)',
  '7.4.3-K2': '3.2.1 (11), (23), Lösbarkeit 3.2.1 (30) nur E',
  '7.4.4-S1': '3.2.1 (7), (23), 2.3 (5)',
  '7.4.4-S2': '3.2.1 (7), (23), 2.3 (5), (11)',
  // Kapitel 5 (ADR 0063), Niveauübersicht K05. Für die Winkelsumme im Viereck und die regelmäßigen Vielecke hat der Bildungsplan keinen eigenen Standard.
  '7.5.1-V1': '3.2.3 (2), auf G angeben statt beschreiben',
  '7.5.1-V2': '3.2.3 (2)',
  '7.5.X1-H1': '3.2.3 (2), 2.1 (2), (4)',
  '7.5.2-W1': 'kein eigener Standard, angelehnt an 3.2.3 (4), (5)',
  '7.5.2-W2': 'kein eigener Standard, angelehnt an 3.2.3 (4), (5), Begründen 2.1 (9)',
  '7.5.3-Z1': '3.1.3 (8), (10) aus Kl. 5/6, maßstäblich 3.2.3 (8) nur M und E',
  '7.5.3-Z2': '3.2.3 (8) nur M und E, auf G 3.1.3 (8), (10) aus Kl. 5/6',
  '7.5.X2-R1': 'kein Standard (EXTRA im Buch)',
  // Kapitel 6 (ADR 0064), Niveauübersicht K06. Der Wortlaut der Standards ist auf G, M und E gleich; die Staffel ist ein Vorschlag der Lehrkraft.
  '7.6.1-P1': '3.2.4 (4), (5)',
  '7.6.1-P2': '3.2.4 (1), (5)',
  '7.6.2-R1': '3.2.4 (5)',
  '7.6.2-R2': '3.2.4 (5), 2.3 (7)',
  '7.6.X1-S1': '3.2.4 (5), 2.3 (3) (EXTRA im Buch)',
  '7.6.3-A1': '3.2.4 (4), (5), auf G mit vorgegebener Tabelle',
  '7.6.3-A2': '3.2.4 (1), (5), auf G mit vorgegebener Tabelle',
  '7.6.4-U1': '3.2.4 (5), auf G mit vorgegebener Tabelle',
  '7.6.4-U2': '3.2.4 (5), 2.1 (2)',
  '7.6.5-D1': '3.2.4 (1), (2), (4)',
  '7.6.5-D2': '3.2.4 (5), 2.1 (2), (8), 2.3 (12)',
  '7.7.1-P1': '3.1.1 (11) aus Kl. 5/6, auf G in einfachen Fällen',
  '7.7.1-P2': '3.2.1 (4)',
  '7.7.2-V1': '3.2.1 (4), 2.6 (1)',
  '7.7.2-V2': '3.2.1 (4), 3.1.5 (3) aus Kl. 5/6',
  '7.7.X1-B1': '3.2.1 (4) (EXTRA im Buch)',
  '7.7.3-S1': '3.2.1 (4)',
  '7.7.3-S2': '3.2.1 (4), 2.3 (7)',
  '7.7.4-W1': '3.2.1 (4)',
  '7.7.4-W2': '3.2.1 (4), 2.3 (7)',
  '7.7.5-R1': '3.2.1 (4), auf G mit Hilfe',
  '7.7.5-R2': '3.2.1 (4), 2.1 (2)',
  '7.7.6-D1': '3.2.1 (4), 3.2.5 (3), (4)',
  '7.7.6-D2': '3.2.5 (3), (4), Zeichnen ab M',
  '7.7.X2-A1': '3.2.1 (4), 3.2.5 (8), 2.3 (12) (EXTRA im Buch)',
  '7.8.1-Z1': '3.2.5 (10), (12), (15)',
  '7.8.1-Z2': '3.2.5 (15), (16)',
  '7.8.2-L1': '3.2.5 (13)',
  '7.8.2-L2': '3.2.5 (9), (13), 2.1 (11)',
  '7.8.3-N1': '3.2.5 (10), (11), (13), (14) ab M',
  '7.8.3-N2': '3.2.5 (9), (13), 2.1 (7)',
  '7.8.X1-K1': '3.2.5 (11), (12) auf E (nicht im Buch)',
};

// IDs: Kapitel "7.1", Unterkapitel "7.1.3", Abstecher "7.1.X2", Lernziel "7.1.3-A2". Unterkapitel ohne feine Lernziele haben "7.2.1-L1".
export const kapitel = roh.map(([titel, unterkapitel], k) => {
  let extraNr = 0;
  return {
    id: `7.${k + 1}`,
    titel,
    unterkapitel: unterkapitel.map((u) => {
      const id = u.extra ? `7.${k + 1}.X${++extraNr}` : `7.${k + 1}.${u.nr}`;
      const paare = Array.isArray(u.lernziele) ? u.lernziele.map((text, i) => [`L${i + 1}`, text]) : Object.entries(u.lernziele);
      const lernziele = paare.map(([kurz, text]) => ({ id: `${id}-${kurz}`, text, ...(merkzettel7[`${id}-${kurz}`] && { merkzettel: merkzettel7[`${id}-${kurz}`] }), voraussetzungen: voraussetzungen[`${id}-${kurz}`] ?? [], ...(grundlagen[`${id}-${kurz}`] && { grundlage: grundlagen[`${id}-${kurz}`] }), ...(bp[`${id}-${kurz}`] && { bp: bp[`${id}-${kurz}`] }) }));
      return { id, titel: u.titel, extra: u.extra, ...(u.ab && { ab: u.ab }), ...(u.pflicht && { pflicht: u.pflicht }), lernziele, ...(merkzettel[id]?.heft && { heft: merkzettel[id].heft }), ...(wortspeicher[id] && { wortspeicher: wortspeicher[id] }) };
    }),
  };
});
