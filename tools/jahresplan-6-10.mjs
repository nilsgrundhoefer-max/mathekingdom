// Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060): Lernziele, Merkzettel, Wortspeicher, Voraussetzungen, Grundlagen und Bildungsplan.
// Grilling mit Nils, 2026-11-30: Das Kapitel trägt im Buch als Ganzes die Marke E. Fünf Meilensteine mit je zwei Lernziele,
// Aufgaben nur auf E (24 je Lernziel). Das Tor öffnet sich von selbst nur für Kinder mit dem Zielniveau E, sonst öffnet es die Lehrkraft.

const w = (wort, erklaerung) => ({ wort, ab: 'E', erklaerung });

export const lernziele610 = {
  1: {
    D1: 'Ich kann den Flächeninhalt von Dreiecken berechnen.',
    D2: 'Ich kann fehlende Größen im Dreieck berechnen und Sachaufgaben dazu lösen.',
  },
  2: {
    P1: 'Ich kann den Flächeninhalt von Parallelogrammen berechnen.',
    P2: 'Ich kann fehlende Größen im Parallelogramm berechnen und die Formel am Bild begründen.',
  },
  3: {
    T1: 'Ich kann den Flächeninhalt von Trapezen berechnen.',
    T2: 'Ich kann fehlende Größen im Trapez berechnen und Sachaufgaben dazu lösen.',
  },
  4: {
    K1: 'Ich kann den Umfang von Kreisen berechnen.',
    K2: 'Ich kann den Flächeninhalt von Kreisen berechnen.',
  },
  5: {
    Z1: 'Ich kann den Flächeninhalt von Figuren berechnen, die aus Rechtecken, Dreiecken und Trapezen zusammengesetzt sind.',
    Z2: 'Ich kann den Flächeninhalt von Figuren mit Kreisteilen berechnen, auch durch Ergänzen und Abziehen.',
  },
};

export const merkzettel610 = {
  '6.10.1': { heft: 'Zeichne die Höhe gestrichelt ein und markiere den rechten Winkel. Schreibe die Formel auf, bevor du Zahlen einsetzt.' },
  '6.10.2': { heft: 'Zeichne die Höhe gestrichelt ein. Sie steht senkrecht auf der Grundseite und ist nicht die schräge Seite.' },
  '6.10.3': { heft: 'Markiere die beiden parallelen Seiten farbig. Zeichne die Höhe gestrichelt zwischen ihnen ein.' },
  '6.10.4': { heft: 'Schreibe zuerst auf, was gegeben ist: Radius oder Durchmesser. Schreibe π ≈ 3,14 dazu.' },
  '6.10.5': { heft: 'Zeichne die Zerlegung gestrichelt ein und nummeriere die Teile. Rechne jeden Teil in einer eigenen Zeile.' },
};

export const wortspeicher610 = {
  '6.10.1': [
    w('Grundseite', 'Die Seite, auf der die Höhe senkrecht steht. Jede Seite kann Grundseite sein.'),
    w('Höhe', 'Die Strecke, die senkrecht von der Grundseite bis zur gegenüberliegenden Ecke oder Seite geht.'),
    w('senkrecht', 'Zwei Linien stehen senkrecht aufeinander, wenn sie einen rechten Winkel bilden.'),
    w('Flächeninhalt', 'So viel Platz nimmt eine Fläche ein. Er wird in Flächeneinheiten wie cm² oder m² gemessen.'),
    w('Formel', 'Eine kurze Rechenvorschrift mit Buchstaben, zum Beispiel A = g · h : 2.'),
    w('stumpfer Winkel', 'Ein Winkel, der größer als 90° und kleiner als 180° ist.'),
    w('Skizze', 'Eine schnelle Zeichnung. Die Längen sind nicht genau, die Maße stehen dabei.'),
    w('Giebel', 'Die dreieckige Wand oben an einem Haus, unter dem Dach.'),
    w('Wimpel', 'Eine kleine Fahne, oft in Form von einem Dreieck.'),
  ],
  '6.10.2': [
    w('Parallelogramm', 'Ein Viereck, bei dem die gegenüberliegenden Seiten parallel und gleich lang sind.'),
    w('parallel', 'Zwei Linien sind parallel, wenn sie überall denselben Abstand haben.'),
    w('Umfang', 'Die Länge vom ganzen Rand einer Figur.'),
    w('begründen', 'Erklären, warum etwas stimmt.'),
    w('verdoppeln', 'Mal 2 nehmen.'),
    w('halbieren', 'Durch 2 teilen.'),
  ],
  '6.10.3': [
    w('Trapez', 'Ein Viereck mit zwei parallelen Seiten. Sie heißen hier a und c.'),
    w('Querschnitt', 'Die Fläche, die man sieht, wenn man etwas gerade durchschneidet.'),
    w('Ar', 'Eine Flächeneinheit: 1 a = 100 m². Ein Quadrat mit 10 m Seitenlänge ist 1 a groß.'),
    w('Hochbeet', 'Ein Beet in einem Kasten, bei dem die Erde höher liegt als der Boden.'),
  ],
  '6.10.4': [
    w('Kreis', 'Alle Punkte, die von einem Mittelpunkt gleich weit entfernt sind.'),
    w('Mittelpunkt', 'Der Punkt genau in der Mitte vom Kreis. Er heißt oft M.'),
    w('Radius', 'Die Strecke vom Mittelpunkt bis zur Kreislinie. Kurz: r.'),
    w('Durchmesser', 'Die Strecke durch den Mittelpunkt von Kreislinie zu Kreislinie. Kurz: d. Er ist doppelt so lang wie der Radius.'),
    w('Kreislinie', 'Der Rand vom Kreis.'),
    w('Kreiszahl π', 'Die Zahl, mit der man am Kreis rechnet. Man liest sie „Pi“. Sie ist ungefähr 3,14.'),
    w('ungefähr', 'Nicht ganz genau, aber fast. Das Zeichen dafür ist ≈.'),
    w('Halbkreis', 'Die Hälfte von einem Kreis.'),
    w('Viertelkreis', 'Ein Viertel von einem Kreis.'),
    w('Kreisring', 'Die Fläche zwischen einem großen und einem kleinen Kreis mit demselben Mittelpunkt.'),
    w('Umdrehung', 'Ein Rad dreht sich einmal ganz herum.'),
    w('überschlagen', 'Mit einfachen Zahlen ungefähr rechnen.'),
  ],
  '6.10.5': [
    w('zusammengesetzte Figur', 'Eine Figur, die aus mehreren einfachen Figuren besteht.'),
    w('zerlegen', 'Eine Figur in Teile aufteilen, die man berechnen kann.'),
    w('ergänzen', 'Eine Figur zu einer einfachen Figur auffüllen. Das Ergänzte wird am Ende wieder abgezogen.'),
    w('Teilfläche', 'Ein Teil von einer zerlegten Figur.'),
    w('Rundbogen', 'Ein Bogen in Form von einem Halbkreis, zum Beispiel oben an einem Fenster oder Tor.'),
    w('Abfall', 'Der Rest, der beim Ausschneiden oder Aussägen übrig bleibt.'),
  ],
};

// Voraussetzungen (Grilling Q2 und Q14): Rechteck, Umfang und Flächeneinheiten aus Klasse 5 Kapitel 8, der Kreis aus Klasse 5 Kapitel 7,
// das Rechnen mit Dezimalzahlen aus Klasse 6 Kapitel 5. Die Aufgaben der Klasse 5 stehen in der Vorstufe.
export const voraussetzungen610 = {
  '6.10.1-D1': ['5.8.3-R1', '5.5.2-S1'],
  '6.10.1-D2': ['6.10.1-D1', '5.8.3-R2'],
  '6.10.2-P1': ['6.10.1-D1', '5.5.8-V2'],
  '6.10.2-P2': ['6.10.2-P1', '5.8.3-R2'],
  '6.10.3-T1': ['6.10.2-P1', '5.5.9-V3'],
  '6.10.3-T2': ['6.10.3-T1', '5.8.3-R2'],
  '6.10.4-K1': ['5.7.1-R1', '6.5.3-M1'],
  '6.10.4-K2': ['6.10.4-K1', '6.5.3-M2'],
  '6.10.5-Z1': ['6.10.1-D1', '6.10.3-T1', '5.8.4-S1'],
  '6.10.5-Z2': ['6.10.5-Z1', '6.10.4-K2'],
};

export const grundlagen610 = {
  '6.10.1-D1': 'Ein Rechteck am Raster mit einer Diagonale halbieren: Jedes Dreieck ist halb so groß wie das Rechteck',
  '6.10.1-D2': 'Im Rechteck aus dem Flächeninhalt und einer Seite die andere Seite berechnen',
  '6.10.2-P1': 'Am Raster ein Dreieck vom Parallelogramm abschneiden und auf der anderen Seite ansetzen: Es entsteht ein Rechteck',
  '6.10.2-P2': 'Im Rechteck aus dem Flächeninhalt und einer Seite die andere Seite berechnen',
  '6.10.3-T1': 'Ein Trapez am Raster in ein Rechteck und Dreiecke zerlegen und die Kästchen zählen',
  '6.10.3-T2': 'Die beiden parallelen Seiten im Trapez finden und addieren',
  '6.10.4-K1': 'Am Kreis Radius und Durchmesser zeigen: Der Durchmesser ist doppelt so lang wie der Radius',
  '6.10.4-K2': 'Am Raster die Kästchen in einem Kreis zählen und mit dem Quadrat um den Kreis vergleichen',
  '6.10.5-Z1': 'Eine Figur aus zwei Rechtecken zerlegen und beide Flächeninhalte addieren',
  '6.10.5-Z2': 'Ein Rechteck mit einem rechteckigen Loch berechnen: ganze Fläche minus Loch',
};

// Standard im Bildungsplan 2016 je Lernziel (Quelle docs/quellen/niveaustufen-klasse-6.md, T10).
export const bp610 = {
  '6.10.1-D1': 'MES (9) E',
  '6.10.1-D2': 'MES (9) E',
  '6.10.2-P1': 'MES (9), (13) E',
  '6.10.2-P2': 'MES (9), (13) E',
  '6.10.3-T1': 'MES (9) E',
  '6.10.3-T2': 'MES (9) E',
  '6.10.4-K1': 'MES (12) E',
  '6.10.4-K2': 'MES (12) E',
  '6.10.5-Z1': 'MES (9) E',
  '6.10.5-Z2': 'MES (9), (12) E',
};
