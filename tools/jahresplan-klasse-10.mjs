// Jahresplan Klasse 10 nach Schnittpunkt Mathematik 10, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744301-1).
// Quelle und Erläuterungen: docs/jahresplan-klasse-10.md und ADR 0086. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2020).
// Klasse 10 bereitet auf die Abschlussprüfung (Realschulabschluss) vor; Maßstab ist die Prüfung im Haupttermin 2023 (Fragerunde mit Nils,
// 2026-12-03). Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`),
// die am Computer entfallen (Tabellenkalkulation, Alternative Anlageformen). `pflicht`: Einheiten mit Sternchen sind für den
// Hauptschulabschluss nicht verbindlich; sie haben Aufgaben auf allen Stufen und sind ab M Pflicht (ADR 0044).
// Jedes Kapitel endet mit dem Meilenstein „Prüfungsaufgaben“. Kapitel 7* des Buchs („Vorbereitung auf die Oberstufe“) entfällt; an seine
// Stelle tritt das Kapitel „Fit für die Prüfung“ mit dem Prüfungsstoff aus Klasse 7 bis 9.
// Gebaut sind Kapitel 1 (ADR 0086) und Kapitel 2 (ADR 0087). Die Kapitel 3 bis 7 haben vorerst nur die „Ich kann“-Sätze des Kompetenzrasters.

const w = (wort, ab, erklaerung) => ({ wort, ab, erklaerung });
const uk = (nr, titel, lernziele, ab = null, { pflicht = null } = {}) => ({ nr, titel, lernziele, ab, pflicht, extra: false });
const ex = (titel, lernziele, ab = null) => ({ nr: null, titel, lernziele, ab, pflicht: null, extra: true });
const M = { pflicht: 'M' };
const PRUEFUNG = 'Prüfungsaufgaben';

const roh = [
  ['Trigonometrie', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0086). Die Kürzel meiden F, G, M und E: Die Ebene heißt V (Vielecke).
    // 1.6 trägt im Buch kein Sternchen, ist in der Prüfung aber selten: Pflicht ab M (Fragerunde, Frage 14).
    uk(1, 'Sinus. Kosinus. Tangens', {
      S1: 'Ich kann im rechtwinkligen Dreieck Hypotenuse, Gegenkathete und Ankathete zu einem Winkel benennen und Sinus, Kosinus und Tangens als Seitenverhältnis aufschreiben.',
      S2: 'Ich kann mit dem Taschenrechner Sinus, Kosinus und Tangens eines Winkels und den Winkel zu einem Wert bestimmen.',
    }),
    uk(2, 'Berechnungen am rechtwinkligen Dreieck', {
      R1: 'Ich kann im rechtwinkligen Dreieck fehlende Seitenlängen mit Sinus, Kosinus und Tangens berechnen.',
      R2: 'Ich kann im rechtwinkligen Dreieck fehlende Winkel berechnen und Sachaufgaben lösen.',
    }),
    uk(3, 'Berechnungen am allgemeinen Dreieck', {
      A1: 'Ich kann ein allgemeines Dreieck mit einer Höhe in rechtwinklige Teildreiecke zerlegen und Seiten und Winkel berechnen.',
      A2: 'Ich kann Umfang und Flächeninhalt allgemeiner Dreiecke berechnen.',
    }),
    uk(4, 'Trigonometrie in der Ebene', {
      V1: 'Ich kann in gleichschenkligen Dreiecken, Rechtecken, Rauten, Trapezen und regelmäßigen Vielecken Strecken und Winkel berechnen.',
      V2: 'Ich kann in zusammengesetzten Figuren Strecken, Winkel und Flächeninhalte über mehrere Teildreiecke berechnen.',
    }),
    uk(5, 'Trigonometrie im Raum', {
      K1: 'Ich kann in Quader, Pyramide und Kegel Strecken und Winkel berechnen, zum Beispiel Höhen und Neigungswinkel.',
      K2: 'Ich kann in Prismen und zusammengesetzten Körpern Strecken, Winkel und Schnittflächen berechnen.',
    }),
    uk(6, 'Einheitskreis und Sinusfunktion', {
      U1: 'Ich kann Sinus und Kosinus am Einheitskreis ablesen, auch für Winkel über 90°.',
      U2: 'Ich kann den Graphen der Sinusfunktion lesen und Werte und Winkel bestimmen.',
    }, null, M),
    uk(7, PRUEFUNG, {
      P1: 'Ich kann Prüfungsaufgaben zur Trigonometrie lösen, auch wenn sie mehrere Schritte und Teilfiguren verbinden.',
    }),
  ]],
  ['Potenzen', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-04, ADR 0087). Die Kürzel meiden F, G, M und E: N (negativ), B (Basis),
    // H (hoch, gleicher Exponent), W (wissenschaftlich), R (rational), P (Prüfung).
    uk(1, 'Potenzen mit einer ganzen Zahl als Exponent', {
      N1: 'Ich kann Potenzen mit negativem Exponenten als Bruch schreiben und berechnen, auch mit dem Exponenten 0.',
      N2: 'Ich kann Potenzen mit ganzem Exponenten vergleichen und ordnen und dabei auf Vorzeichen, Klammern und Brüche als Basis achten.',
    }),
    uk(2, 'Potenzen mit gleicher Basis', {
      B1: 'Ich kann Potenzen mit gleicher Basis multiplizieren und dividieren.',
      B2: 'Ich kann Potenzen potenzieren und die Regeln für Potenzen mit gleicher Basis verbinden.',
    }),
    uk(3, 'Potenzen mit gleichem Exponenten', {
      H1: 'Ich kann Potenzen mit gleichem Exponenten multiplizieren und dividieren.',
      H2: 'Ich kann die Potenzgesetze rückwärts nutzen, geschickt rechnen und die passende Regel wählen.',
    }),
    uk(4, 'Wissenschaftliche Schreibweise', {
      W1: 'Ich kann Zahlen in die wissenschaftliche Schreibweise und zurück umwandeln, auch mit Vorsätzen wie Kilo, Mega, Milli und Mikro.',
      W2: 'Ich kann mit Zahlen in wissenschaftlicher Schreibweise rechnen und Sachaufgaben lösen.',
    }),
    uk(5, 'Potenzen mit einer rationalen Zahl als Exponent', {
      R1: 'Ich kann Potenzen mit einem Bruch als Exponenten und Wurzeln ineinander umwandeln und berechnen.',
      R2: 'Ich kann die Potenzgesetze auf Potenzen mit einem Bruch als Exponenten anwenden.',
    }, null, M),
    uk(6, PRUEFUNG, {
      P1: 'Ich kann Prüfungsaufgaben zu Potenzen lösen, auch ohne Taschenrechner.',
    }),
  ]],
  ['Körper', [
    uk(1, 'Prisma. Zylinder', ['Ich kann Oberflächeninhalt und Volumen von Prisma und Zylinder berechnen.']),
    uk(2, 'Pyramide', ['Ich kann Oberflächeninhalt und Volumen von Pyramiden berechnen.']),
    uk(3, 'Kegel. Oberflächeninhalt', ['Ich kenne die geometrischen Besonderheiten des Kegels und kann dessen Oberflächeninhalt berechnen.']),
    uk(4, 'Kegel. Volumen', ['Ich kann das Volumen eines Kegels berechnen.']),
    ex('Satz von Cavalieri', ['Ich kann den Satz von Cavalieri formulieren und ihn anwenden.']),
    uk(5, 'Kugel. Volumen', ['Ich kann das Volumen einer Kugel berechnen.']),
    uk(6, 'Kugel. Oberflächeninhalt', ['Ich kann den Oberflächeninhalt einer Kugel berechnen.']),
    uk(7, 'Zusammengesetzte Körper', ['Ich kann Berechnungen an zusammengesetzten Körpern durchführen.']),
    uk(8, PRUEFUNG, ['Ich kann Prüfungsaufgaben zu Körpern lösen, auch mit Trigonometrie.']),
  ]],
  ['Exponentialrechnung', [
    uk(1, 'Zinsen', ['Ich kann Jahreszinsen und Tageszinsen berechnen.']),
    uk(2, 'Zinseszinsen', ['Ich kenne die Grundbegriffe der Zinseszinsrechnung und kann mit ihnen rechnen.']),
    uk(3, 'Exponentielles Wachstum. Exponentielle Abnahme', ['Ich kenne die Grundbegriffe von exponentiellem Wachstum und exponentieller Abnahme und kann mit ihnen rechnen.'], null, M),
    uk(4, 'Exponentialgleichung. Logarithmus', ['Ich kann Exponentialgleichungen aufstellen und mithilfe des Logarithmus Berechnungen anstellen.'], null, M),
    ex('Verdopplungszeit und Halbwertzeit', ['Ich kenne die Begriffe Verdopplungszeit und Halbwertzeit und kann diese berechnen.']),
    uk(5, PRUEFUNG, ['Ich kann Prüfungsaufgaben zu Prozenten, Zinsen und Wachstum lösen.']),
  ]],
  ['Lineare und quadratische Funktionen', [
    uk(1, 'Lineare Funktionen', ['Ich kann Geradengleichungen aufstellen, die Steigung von Geraden berechnen und weiß, was der y-Achsenabschnitt ist.']),
    uk(2, 'Die quadratische Funktion y = ax² + c', ['Ich kann quadratische Funktionen der Form y = ax² + c aufstellen und das entsprechende Schaubild zuordnen.']),
    uk(3, 'Scheitelform. Normalform', ['Ich kenne die Normal- und die Scheitelform einer quadratischen Funktion und kann die Gleichungen ineinander umwandeln.']),
    uk(4, 'Lineare Gleichungssysteme', ['Ich kann lineare Gleichungssysteme aufstellen und lösen.']),
    uk(5, 'Schnittpunkte. Nullstellen', ['Ich kann die Nullstellen und die Schnittpunkte verschiedener Funktionen berechnen.']),
    ex('Quadratische Gleichungen grafisch lösen', ['Ich kann quadratische Gleichungen grafisch lösen.']),
    ex('Quadratische Ungleichungen', ['Ich kann quadratische Ungleichungen lösen.']),
    uk(6, 'Funktionsgleichungen aufstellen', ['Ich kann Funktionsgleichungen mithilfe gegebener Punkte oder Symmetrieeigenschaften aufstellen.']),
    uk(7, PRUEFUNG, ['Ich kann Prüfungsaufgaben zu Parabeln, Geraden und Gleichungssystemen lösen.']),
  ]],
  ['Zufall und Wahrscheinlichkeit', [
    uk(1, 'Einstufige Zufallsexperimente', ['Ich kenne die Grundbegriffe für Zufallsexperimente und kann die Wahrscheinlichkeit von Ereignissen berechnen.']),
    uk(2, 'Zufallsexperimente mit Zurücklegen', ['Ich kann Wahrscheinlichkeiten für mehrstufige Zufallsexperimente mit Zurücklegen berechnen.']),
    uk(3, 'Zufallsexperimente ohne Zurücklegen', ['Ich kann Wahrscheinlichkeiten für mehrstufige Zufallsexperimente ohne Zurücklegen berechnen.']),
    uk(4, 'Erwartungswert', ['Ich kann den Erwartungswert von Ereignissen berechnen.']),
    uk(5, PRUEFUNG, ['Ich kann Prüfungsaufgaben zu Zufall und Wahrscheinlichkeit lösen.']),
  ]],
  ['Fit für die Prüfung', [
    // Kein Kapitel des Buchs (Fragerunde mit Nils, 2026-12-03): Prüfungsstoff aus Klasse 7 bis 9 und gemischte Runden.
    // Die Lernziele entstehen in der Fragerunde zu diesem Kapitel.
    uk(1, 'Prüfungsstoff aus Klasse 7 bis 9', ['Ich kann Prüfungsaufgaben zu Prozenten, Diagrammen, Termen, Mustern, Boxplots, Netzen und Schrägbildern lösen.']),
    uk(2, 'Pflichtteil ohne Taschenrechner', ['Ich kann kurze Prüfungsaufgaben aus allen Themen ohne Taschenrechner lösen.']),
    uk(3, 'Gemischte Prüfungsaufgaben', ['Ich kann lange Prüfungsaufgaben lösen, die mehrere Themen verbinden.']),
  ]],
];

// Tipp fürs Heft je Meilenstein (ADR 0016).
const heft = {
  '10.1.1': 'Skizziere das Dreieck und markiere den Winkel farbig. Schreibe an die Seiten H für Hypotenuse, G für Gegenkathete und A für Ankathete.',
  '10.1.2': 'Schreibe zuerst die passende Gleichung mit Buchstaben auf, zum Beispiel sin α = a : c. Stelle sie um und setze erst dann die Zahlen ein.',
  '10.1.3': 'Zeichne die Höhe farbig ein und gib den beiden Teildreiecken Nummern. Rechne in jedem Teildreieck in einer eigenen Zeile.',
  '10.1.4': 'Skizziere die Figur und zeichne das rechtwinklige Hilfsdreieck farbig ein. Schreibe an jede Seite, ob sie bekannt oder gesucht ist.',
  '10.1.5': 'Zeichne das Hilfsdreieck aus dem Körper noch einmal flach ins Heft. Trage den rechten Winkel und die bekannten Längen ein.',
  '10.1.6': 'Zeichne einen Einheitskreis mit dem Radius 10 cm, dann ist 1 cm ein Zehntel. Lies den Sinus an der y-Achse und den Kosinus an der x-Achse ab.',
  '10.1.7': 'Schreibe zu jeder Teilaufgabe auf, in welchem Dreieck du rechnest. Runde erst das Endergebnis und notiere Zwischenergebnisse genauer.',
  '10.2.1': 'Schreibe eine Potenz mit negativem Exponenten zuerst als Bruch mit 1 im Zähler. Rechne dann den Nenner aus.',
  '10.2.2': 'Schreibe über jede Rechnung die Regel mit Buchstaben, zum Beispiel aᵐ · aⁿ. Unterstreiche die gleiche Basis farbig.',
  '10.2.3': 'Unterstreiche den gleichen Exponenten farbig. Schreibe das Produkt der Basen in eine Klammer und den Exponenten dahinter.',
  '10.2.4': 'Zeichne unter die Zahl einen Bogen für jede Stelle, um die das Komma springt. Die Zahl der Bögen ist der Exponent.',
  '10.2.5': 'Schreibe jede Wurzel zuerst als Potenz mit einem Bruch als Exponenten. Rechne dann mit den Brüchen wie gewohnt.',
  '10.2.6': 'Schreibe bei jedem Schritt die Regel dazu, die du benutzt. So findest du Fehler schneller.',
};

// Wortspeicher: Es zählt die früheste Stufe im ganzen Kapitel, und zwar je einzelnem Wort.
const wortspeicher = {
  '10.1.1': [
    w('Hypotenuse', 'F', 'Die längste Seite im rechtwinkligen Dreieck. Sie liegt dem rechten Winkel gegenüber.'),
    w('Gegenkathete', 'F', 'Die Kathete, die dem Winkel gegenüberliegt. Sie berührt den Winkel nicht.'),
    w('Ankathete', 'F', 'Die Kathete, die am Winkel anliegt. Sie bildet zusammen mit der Hypotenuse den Winkel.'),
    w('Sinus', 'F', 'Gegenkathete geteilt durch Hypotenuse. Kurz: sin α.'),
    w('Kosinus', 'F', 'Ankathete geteilt durch Hypotenuse. Kurz: cos α.'),
    w('Tangens', 'F', 'Gegenkathete geteilt durch Ankathete. Kurz: tan α.'),
    w('Seitenverhältnis', 'G', 'Eine Seitenlänge geteilt durch eine andere. Im rechtwinkligen Dreieck hängt es nur vom Winkel ab.'),
    w('Umkehrtaste', 'G', 'Die Taste für sin⁻¹, cos⁻¹ oder tan⁻¹. Oft drückst du dazu SHIFT und dann sin, cos oder tan.'),
    w('Gradmaß', 'M', 'Winkel in Grad messen. Der Taschenrechner muss auf DEG stehen, sonst rechnet er falsch.'),
  ],
  '10.1.2': [
    w('rechtwinkliges Dreieck', 'F', 'Ein Dreieck mit einem rechten Winkel, also einem Winkel von 90°.'),
    w('Winkelsumme', 'F', 'Die drei Winkel im Dreieck sind zusammen 180°. Im rechtwinkligen Dreieck sind die beiden spitzen Winkel zusammen 90°.'),
    w('Steigungswinkel', 'G', 'Der Winkel zwischen einer schrägen Strecke, zum Beispiel einer Rampe, und dem waagrechten Boden.'),
    w('Höhenunterschied', 'G', 'Wie viel höher das Ende einer Strecke liegt als ihr Anfang.'),
    w('Steigung in Prozent', 'M', 'Höhenunterschied geteilt durch die waagrechte Strecke, mal 100 %. 12 % heißt: auf 100 m waagrecht 12 m hoch.'),
  ],
  '10.1.3': [
    w('allgemeines Dreieck', 'F', 'Ein Dreieck ohne rechten Winkel. Mit einer Höhe zerlegst du es in zwei rechtwinklige Dreiecke.'),
    w('Höhe', 'F', 'Die Strecke von einer Ecke senkrecht auf die gegenüberliegende Seite.'),
    w('Teildreieck', 'F', 'Ein Dreieck, das beim Zerlegen einer Figur entsteht.'),
    w('Fußpunkt', 'G', 'Der Punkt, an dem die Höhe auf die Seite trifft.'),
    w('Flächeninhalt', 'F', 'Wie viel Platz eine Fläche hat. Beim Dreieck: Grundseite mal Höhe durch 2.'),
    w('stumpfwinklig', 'M', 'Ein Dreieck mit einem Winkel größer als 90°. Eine Höhe liegt dann außerhalb des Dreiecks.'),
  ],
  '10.1.4': [
    w('gleichschenkliges Dreieck', 'F', 'Ein Dreieck mit zwei gleich langen Seiten, den Schenkeln. Die Höhe auf die Basis halbiert die Basis.'),
    w('Basis', 'F', 'Die dritte Seite im gleichschenkligen Dreieck. An ihr liegen die beiden gleich großen Basiswinkel.'),
    w('Diagonale', 'F', 'Eine Strecke zwischen zwei Ecken, die nicht nebeneinanderliegen.'),
    w('Raute', 'G', 'Ein Viereck mit vier gleich langen Seiten. Die Diagonalen stehen senkrecht aufeinander und halbieren sich.'),
    w('Trapez', 'G', 'Ein Viereck mit zwei parallelen Seiten.'),
    w('regelmäßiges Vieleck', 'M', 'Ein Vieleck mit lauter gleich langen Seiten und gleich großen Winkeln, zum Beispiel ein regelmäßiges Sechseck.'),
    w('Mittelpunktswinkel', 'M', 'Der Winkel am Mittelpunkt eines regelmäßigen Vielecks zwischen zwei benachbarten Ecken: 360° geteilt durch die Zahl der Ecken.'),
  ],
  '10.1.5': [
    w('Quader', 'F', 'Ein Körper mit sechs Rechtecken als Flächen, wie ein Schuhkarton.'),
    w('Pyramide', 'F', 'Ein Körper mit einem Vieleck als Grundfläche und Dreiecken als Seitenflächen, die sich in der Spitze treffen.'),
    w('Körperhöhe', 'F', 'Der Abstand der Spitze von der Grundfläche, senkrecht gemessen.'),
    w('Kegel', 'F', 'Ein Körper mit einem Kreis als Grundfläche und einer Spitze, wie eine Eiswaffel.'),
    w('Neigungswinkel', 'G', 'Der Winkel, unter dem eine Kante oder Fläche gegen die Grundfläche geneigt ist.'),
    w('Raumdiagonale', 'G', 'Eine Strecke quer durch den Körper, von einer Ecke zur gegenüberliegenden Ecke.'),
    w('Seitenhöhe', 'G', 'Die Höhe einer Seitenfläche der Pyramide, von der Spitze senkrecht zur Grundkante.'),
    w('Prisma', 'F', 'Ein Körper mit zwei gleichen, parallelen Grundflächen und Rechtecken als Seitenflächen.'),
    w('Mantellinie', 'M', 'Eine Strecke auf dem Mantel des Kegels von der Spitze zum Rand der Grundfläche.'),
    w('Schnittfläche', 'M', 'Die Fläche, die entsteht, wenn ein Körper durchgeschnitten wird.'),
    w('Seitenkante', 'M', 'Eine Kante der Pyramide, die von einer Ecke der Grundfläche zur Spitze führt.'),
  ],
  '10.1.6': [
    w('Einheitskreis', 'F', 'Ein Kreis mit dem Radius 1 um den Nullpunkt. Für einen Punkt auf dem Kreis ist die y-Koordinate der Sinus und die x-Koordinate der Kosinus des Winkels.'),
    w('Sinusfunktion', 'F', 'Die Zuordnung Winkel → Sinus des Winkels. Ihr Graph ist eine Welle zwischen −1 und 1.'),
    w('Koordinate', 'F', 'Die Lage eines Punktes: x sagt, wie weit rechts, y, wie weit oben.'),
    w('Quadrant', 'G', 'Ein Viertel des Koordinatensystems. Der 1. Quadrant liegt rechts oben, dann geht es gegen den Uhrzeigersinn weiter.'),
    w('Nullstelle', 'G', 'Eine Stelle, an der der Graph die waagrechte Achse schneidet. Die Sinusfunktion hat Nullstellen bei 0°, 180° und 360°.'),
    w('Periode', 'M', 'Die Länge, nach der sich ein Graph wiederholt. Bei der Sinusfunktion sind das 360°.'),
  ],
  '10.1.7': [
    w('Prüfungsaufgabe', 'F', 'Eine Aufgabe wie in der Abschlussprüfung, oft mit mehreren Teilen.'),
    w('Teilaufgabe', 'F', 'Ein Teil einer langen Aufgabe. Oft brauchst du das Ergebnis für den nächsten Teil.'),
    w('Lösungsweg', 'G', 'Die Rechenschritte, die zum Ergebnis führen. In der Prüfung zählt der Weg mit.'),
    w('Zwischenergebnis', 'M', 'Ein Ergebnis, das du für einen späteren Schritt brauchst. Runde es nicht zu früh.'),
  ],
  '10.2.1': [
    w('Basis', 'F', 'Die Zahl, die mit sich selbst malgenommen wird. Bei 2⁵ ist die Basis 2. Ein anderes Wort dafür ist Grundzahl.'),
    w('Exponent', 'F', 'Die kleine Zahl oben rechts. Sie sagt, wie oft die Basis als Faktor vorkommt. Ein anderes Wort dafür ist Hochzahl.'),
    w('Potenz', 'F', 'Eine kurze Schreibweise für ein Produkt aus gleichen Faktoren: 2 · 2 · 2 = 2³.'),
    w('negativer Exponent', 'F', 'Ein Exponent mit Minus. Er heißt: 1 geteilt durch die Potenz. 2⁻³ ist 1 geteilt durch 2³.'),
    w('Kehrwert', 'G', 'Bei einem Bruch tauschen Zähler und Nenner die Plätze. Der Kehrwert von 5 ist ein Fünftel.'),
    w('Betrag', 'M', 'Der Abstand einer Zahl von der Null, ohne Vorzeichen. Der Betrag von −8 ist 8.'),
  ],
  '10.2.2': [
    w('gleiche Basis', 'F', 'Zwei Potenzen haben dieselbe Zahl oder Variable unten, zum Beispiel 5³ und 5⁴.'),
    w('multiplizieren', 'F', 'Malnehmen.'),
    w('dividieren', 'F', 'Teilen.'),
    w('Potenzgesetz', 'G', 'Eine Regel für das Rechnen mit Potenzen, zum Beispiel: Bei gleicher Basis werden die Exponenten addiert.'),
    w('potenzieren', 'F', 'Eine Zahl oder eine Potenz hoch einen Exponenten nehmen. Beim Potenzieren einer Potenz werden die Exponenten multipliziert.'),
    w('vereinfachen', 'M', 'Einen Term kürzer schreiben, ohne seinen Wert zu ändern. Aus x² · x³ wird x⁵.'),
    w('Vorzahl', 'F', 'Die Zahl vor einer Variablen oder Potenz. Bei 3x² ist die Vorzahl 3, bei 4 · 10⁵ ist die Vorzahl 4.'),
  ],
  '10.2.3': [
    w('gleicher Exponent', 'F', 'Zwei Potenzen haben dieselbe kleine Zahl oben, zum Beispiel 2³ und 5³.'),
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe.'),
    w('Quotient', 'G', 'Das Ergebnis einer Geteiltaufgabe.'),
    w('geschickt rechnen', 'G', 'So umformen, dass die Rechnung leicht wird. 2⁵ · 5⁵ ist 10⁵.'),
    w('zerlegen', 'M', 'Eine Zahl als Produkt schreiben, zum Beispiel 12 = 3 · 4. Dann gilt 12² = 3² · 4².'),
  ],
  '10.2.4': [
    w('Zehnerpotenz', 'F', 'Eine Potenz mit der Basis 10, zum Beispiel 10³ = 1000 oder 10⁻² = 0,01.'),
    w('wissenschaftliche Schreibweise', 'F', 'Eine Zahl von 1 bis unter 10 mal eine Zehnerpotenz, zum Beispiel 3,2 · 10⁵.'),
    w('Vorsatz', 'G', 'Ein Wortteil vor der Einheit, der für eine Zehnerpotenz steht: Kilo für 10³, Milli für 10⁻³.'),
    w('Taschenrechneranzeige', 'G', 'Viele Taschenrechner zeigen 3,2 · 10⁵ als 3.2E5 oder mit ×10 und einer kleinen Zahl.'),
    w('Größenordnung', 'M', 'Die Zehnerpotenz einer Zahl. Sie sagt grob, wie groß die Zahl ist.'),
  ],
  '10.2.5': [
    w('Bruch als Exponent', 'F', 'Ein Exponent wie ½ oder ⅓. Hoch ½ heißt Quadratwurzel, hoch ⅓ heißt Kubikwurzel.'),
    w('Wurzel', 'F', 'Die Umkehrung des Potenzierens. √25 = 5, denn 5 · 5 = 25.'),
    w('Quadratwurzel', 'F', 'Die positive Zahl, die mit sich selbst malgenommen die Zahl ergibt. √25 = 5.'),
    w('Kubikwurzel', 'F', 'Die Zahl, die dreimal mit sich selbst malgenommen die Zahl ergibt. ∛8 = 2.'),
    w('n-te Wurzel', 'G', 'Die positive Zahl, die n-mal mit sich selbst malgenommen die Zahl ergibt. Die vierte Wurzel aus 16 ist 2.'),
    w('Wurzelexponent', 'G', 'Die kleine Zahl links oben am Wurzelzeichen. Sie wird zum Nenner im Exponenten.'),
    w('rational', 'M', 'Eine Zahl heißt rational, wenn sie sich als Bruch schreiben lässt, zum Beispiel ½, −¾ oder 0,5.'),
  ],
  '10.2.6': [
    w('Prüfungsaufgabe', 'F', 'Eine Aufgabe wie in der Abschlussprüfung.'),
    w('Pflichtteil', 'F', 'Der Teil der Prüfung, den alle bearbeiten. Im ersten Teil ist kein Taschenrechner erlaubt.'),
    w('einsetzen', 'G', 'Eine Zahl an die Stelle einer Lücke oder Variablen schreiben und nachrechnen.'),
    w('Probe', 'M', 'Die Lösung einsetzen und prüfen, ob die Rechnung stimmt.'),
  ],
};

// Merkzettel je Lernziel (ADR 0056): eine Regel in höchstens zwei Sätzen und ein Beispiel. Jede Rechnung darin rechnet der Prüfer nach.
const merkzettel = {
  '10.1.1-S1': { regel: 'sin α = Gegenkathete : Hypotenuse, cos α = Ankathete : Hypotenuse, tan α = Gegenkathete : Ankathete. Die Hypotenuse liegt gegenüber vom rechten Winkel.', beispiel: 'rechter Winkel bei C\nsin α = a : c\ncos α = b : c\ntan α = a : b' },
  '10.1.1-S2': { regel: 'Für den Wert tippst du sin, cos oder tan und dann den Winkel. Für den Winkel zu einem Wert nimmst du die Umkehrtaste sin⁻¹, cos⁻¹ oder tan⁻¹; der Rechner steht auf DEG.', beispiel: 'sin 30° = 0,5\ncos 60° = 0,5\nsin⁻¹(0,5) = 30°' },
  '10.1.2-R1': { regel: 'Wähle die Funktion, in der die gesuchte und eine bekannte Seite vorkommen. Stelle dann um: Gegenkathete = Hypotenuse · sin α.', beispiel: 'c = 8 cm, α = 30°\na = 8 · sin 30° = 4\na = 4 cm' },
  '10.1.2-R2': { regel: 'Bilde aus zwei bekannten Seiten das passende Verhältnis und nimm die Umkehrtaste. Den anderen spitzen Winkel bekommst du mit 90° minus dem ersten.', beispiel: 'a = 3 cm, b = 4 cm\ntan α = 3 : 4\nα ≈ 36,9°\nβ ≈ 90° − 36,9° = 53,1°' },
  '10.1.3-A1': { regel: 'Zeichne eine Höhe so ein, dass ein bekannter Winkel in einem rechtwinkligen Teildreieck liegt. Rechne dann Schritt für Schritt in den Teildreiecken.', beispiel: 'b = 6 cm, α = 30°\nh = 6 · sin 30° = 3\nh = 3 cm' },
  '10.1.3-A2': { regel: 'Flächeninhalt: Grundseite mal Höhe durch 2, die Höhe vorher mit sin berechnen. Kurz geht es mit A = ½ · b · c · sin α.', beispiel: 'b = 6 cm, c = 8 cm, α = 30°\nh = 6 · sin 30° = 3\nA = 8 · 3 : 2 = 12\nA = 12 cm²' },
  '10.1.4-V1': { regel: 'Die Höhe im gleichschenkligen Dreieck halbiert die Basis und den Winkel an der Spitze. Diagonalen und Höhen in Vierecken bilden rechtwinklige Dreiecke.', beispiel: 'Schenkel 10 cm, Basiswinkel 60°\nhalbe Basis = 10 · cos 60° = 5\nBasis = 10 cm' },
  '10.1.4-V2': { regel: 'Suche in der Figur ein rechtwinkliges Dreieck, in dem genug bekannt ist, und rechne von dort weiter. Was du in einem Dreieck berechnest, nutzt du im nächsten.', beispiel: 'h = 6 · sin 30° = 3\nAB = 3 : tan 45° = 3\nRunde erst am Ende.' },
  '10.1.5-K1': { regel: 'Suche im Körper ein rechtwinkliges Dreieck: Körperhöhe, eine Strecke in der Grundfläche und eine Kante oder Seitenhöhe. Der Neigungswinkel liegt an der Grundfläche.', beispiel: 'Pyramide a = 6 cm, h = 4 cm\ntan α = 4 : 3\nα ≈ 53,1°' },
  '10.1.5-K2': { regel: 'Zerlege den Körper oder die Schnittfläche in Teile mit rechten Winkeln. Rechne mit den Zwischenergebnissen weiter und runde erst am Ende.', beispiel: 'Schnittfläche: Rechteck + Dreieck\nA = 6 · 4 + 6 · 3 : 2\nA = 33 cm²' },
  '10.1.6-U1': { regel: 'Ein Punkt auf dem Einheitskreis hat die Koordinaten (cos α | sin α). Es gilt sin(180° − α) = sin α und cos(180° − α) = −cos α.', beispiel: 'sin 150° = sin 30° = 0,5\ncos 150° ≈ −0,87\nsin 210° = −0,5' },
  '10.1.6-U2': { regel: 'Der Graph der Sinusfunktion steigt von 0 bis 1 bei 90°, fällt bis −1 bei 270° und ist bei 360° wieder 0. Zu einem Wert zwischen −1 und 1 gibt es von 0° bis 360° meist zwei Winkel.', beispiel: 'sin x = 0,5\nx = 30° oder\nx = 180° − 30° = 150°' },
  '10.1.7-P1': { regel: 'Lies die ganze Aufgabe und markiere, was gegeben und was gesucht ist. Suche die rechtwinkligen Dreiecke und rechne mit ungerundeten Zwischenergebnissen.', beispiel: '1. Skizze und Hilfsdreiecke\n2. Gleichung mit Buchstaben\n3. Zahlen einsetzen\n4. Ergebnis runden' },
  '10.2.1-N1': { regel: 'Ein negativer Exponent heißt Kehrwert: a⁻ⁿ ist 1 geteilt durch aⁿ. Jede Zahl außer 0 hoch 0 ist 1.', beispiel: '2⁻³ = {1⁄2³} = 1⁄8\n10⁻² = 1⁄100 = 0,01\n7⁰ = 1' },
  '10.2.1-N2': { regel: 'Mit Klammer gehört das Minus zur Basis, ohne Klammer nicht. Ein Bruch als Basis mit negativem Exponenten wird umgedreht.', beispiel: '(−3)² = 9\n−3² = −9\n(2⁄3)⁻² = (3⁄2)² = 9⁄4' },
  '10.2.2-B1': { regel: 'Gleiche Basis: Beim Multiplizieren werden die Exponenten addiert, beim Dividieren subtrahiert. Die Basis bleibt.', beispiel: '5³ · 5⁴ = 5⁷\n5⁶ : 5² = 5⁴\nx² · x⁻⁵ = x⁻³' },
  '10.2.2-B2': { regel: 'Eine Potenz wird potenziert, indem die Exponenten multipliziert werden. Eine Vorzahl in der Klammer wird mitpotenziert.', beispiel: '(5²)³ = 5⁶\n(x⁴)⁻² = x⁻⁸\n(3x²)² = 9x⁴' },
  '10.2.3-H1': { regel: 'Gleicher Exponent: Beim Multiplizieren werden die Basen multipliziert, beim Dividieren dividiert. Der Exponent bleibt.', beispiel: '2³ · 5³ = 10³\n12⁴ : 4⁴ = 3⁴\n(3x)² = 9x²' },
  '10.2.3-H2': { regel: 'Die Potenzgesetze gelten in beide Richtungen und nur für Mal und Geteilt. Prüfe zuerst: gleiche Basis oder gleicher Exponent?', beispiel: '2⁵ · 5⁵ = 10⁵ = 100 000\n6³ = 2³ · 3³\n2³ + 2³ = 2 · 2³ = 2⁴' },
  '10.2.4-W1': { regel: 'Vor der Zehnerpotenz steht eine Zahl von 1 bis unter 10. Der Exponent zählt, um wie viele Stellen das Komma springt: nach links positiv, nach rechts negativ.', beispiel: '320 000 = 3,2 · 10⁵\n0,0045 = 4,5 · 10⁻³\n1 µm = 10⁻⁶ m' },
  '10.2.4-W2': { regel: 'Multipliziere die Vorzahlen und addiere die Exponenten der Zehnerpotenzen. Beim Dividieren teilst du die Vorzahlen und subtrahierst die Exponenten.', beispiel: '(2 · 10³) · (4 · 10⁵) = 8 · 10⁸\n(6 · 10⁸) : (3 · 10²) = 2 · 10⁶\n(5 · 10⁴) · (4 · 10³) = 20 · 10⁷ = 2 · 10⁸' },
  '10.2.5-R1': { regel: 'Der Nenner im Exponenten ist der Wurzelexponent, der Zähler ist der Exponent der Potenz. Hoch ½ ist die Quadratwurzel, hoch ⅓ die Kubikwurzel.', beispiel: '9¹⁄² = √9 = 3\n8¹⁄³ = ∛8 = 2\n8²⁄³ = (∛8)² = 4' },
  '10.2.5-R2': { regel: 'Die Potenzgesetze gelten auch für Brüche als Exponenten: addieren, subtrahieren oder multiplizieren wie bei ganzen Exponenten.', beispiel: 'x¹⁄² · x¹⁄³ = x⁵⁄⁶\n(x¹⁄²)⁴ = x²\nx¹⁄² : x¹⁄⁴ = x¹⁄⁴' },
  '10.2.6-P1': { regel: 'Rechne Potenzen und Wurzeln zuerst aus und forme dann um. Setze deine Zahl am Ende ein und mache die Probe.', beispiel: '√(32 · ▢) − √25 = 3\n√(32 · ▢) = 8\n32 · ▢ = 64\n▢ = 2' },
};

// Voraussetzungen (ADR 0017): Lernziele, auf denen ein Lernziel aufbaut. Sie dürfen in früheren Klassenstufen liegen (ADR 0037).
const voraussetzungen = {
  '10.1.1-S1': ['9.4.1-S1', '9.3.3-D1'],
  '10.1.1-S2': ['10.1.1-S1'],
  '10.1.2-R1': ['10.1.1-S1', '10.1.1-S2'],
  '10.1.2-R2': ['10.1.2-R1', '7.2.2-S1'],
  '10.1.3-A1': ['10.1.2-R1', '7.2.6-H1'],
  '10.1.3-A2': ['10.1.3-A1', '8.2.2-D1'],
  '10.1.4-V1': ['10.1.2-R2', '7.2.3-D2', '9.4.3-P1'],
  '10.1.4-V2': ['10.1.4-V1', '10.1.3-A2', '8.2.5-V1'],
  '10.1.5-K1': ['10.1.2-R2', '9.4.4-K2'],
  '10.1.5-K2': ['10.1.5-K1', '8.6.1-P1'],
  '10.1.6-U1': ['10.1.1-S2'],
  '10.1.6-U2': ['10.1.6-U1', '8.3.1-A1'],
  '10.1.7-P1': ['10.1.4-V2', '10.1.5-K2'],
  '10.2.1-N1': ['9.1.1-P1', '9.1.2-Z2'],
  '10.2.1-N2': ['10.2.1-N1', '9.1.1-P2'],
  '10.2.2-B1': ['10.2.1-N1'],
  '10.2.2-B2': ['10.2.2-B1'],
  '10.2.3-H1': ['10.2.2-B1'],
  '10.2.3-H2': ['10.2.3-H1', '10.2.2-B2'],
  '10.2.4-W1': ['9.1.2-Z1', '9.1.2-Z2', '10.2.1-N1'],
  '10.2.4-W2': ['10.2.4-W1', '10.2.2-B1'],
  '10.2.5-R1': ['9.1.3-W1', '9.1.7-K2', '10.2.1-N1'],
  '10.2.5-R2': ['10.2.5-R1', '10.2.2-B2'],
  '10.2.6-P1': ['10.2.3-H2', '10.2.4-W2'],
};

// Grundlage (ADR 0015): der Baustein, den die Förderstufe F übt. Er steht im Hinweis für die Lehrkraft.
const grundlagen = {
  '10.1.1-S1': 'Im rechtwinkligen Dreieck mit dem rechten Winkel bei C zu einem farbig markierten Winkel Hypotenuse, Gegenkathete und Ankathete zeigen',
  '10.1.1-S2': 'Mit dem Taschenrechner sin, cos und tan eines ganzen Winkels berechnen und auf zwei Stellen runden',
  '10.1.2-R1': 'Im Standarddreieck mit vorgegebener Gleichung eine Seite mit dem Taschenrechner berechnen',
  '10.1.2-R2': 'Aus zwei Seiten das Verhältnis bilden und mit der Umkehrtaste den Winkel berechnen',
  '10.1.3-A1': 'Die eingezeichnete Höhe als Seite zweier rechtwinkliger Teildreiecke erkennen und in einem davon rechnen',
  '10.1.3-A2': 'Mit der eingezeichneten Höhe den Flächeninhalt Grundseite mal Höhe durch 2 ausrechnen',
  '10.1.4-V1': 'Im gleichschenkligen Dreieck mit eingezeichneter Höhe die halbe Basis berechnen',
  '10.1.4-V2': 'In einer Figur aus zwei rechtwinkligen Dreiecken die gemeinsame Seite im ersten Dreieck ausrechnen',
  '10.1.5-K1': 'Im Quader und in der Pyramide das farbige rechtwinklige Hilfsdreieck erkennen und eine Seite darin berechnen',
  '10.1.5-K2': 'Im Prisma das farbige Hilfsdreieck finden und eine Strecke darin berechnen',
  '10.1.6-U1': 'Am Einheitskreis mit Kästchen die Koordinaten eines Punktes ablesen und dem Sinus und Kosinus zuordnen',
  '10.1.6-U2': 'Am Graphen der Sinusfunktion den Wert zu einem Winkel ablesen',
  '10.1.7-P1': 'Kurze Prüfungsaufgaben mit Bild in einem Schritt lösen',
  '10.2.1-N1': 'Eine Potenz mit negativem Exponenten und kleiner Basis als Bruch mit 1 im Zähler schreiben und den Nenner ausrechnen',
  '10.2.1-N2': 'Eine Potenz mit negativer Basis als Malaufgabe ausschreiben und auf die Klammer achten',
  '10.2.2-B1': 'Zwei Potenzen mit gleicher Basis ausschreiben, die Faktoren zählen und den Exponenten eintragen',
  '10.2.2-B2': 'Eine Potenz einer Potenz ausschreiben, die Faktoren zählen und den Exponenten eintragen',
  '10.2.3-H1': 'Zwei Potenzen mit gleichem Exponenten ausschreiben, paarweise malnehmen und die neue Basis eintragen',
  '10.2.3-H2': 'Mit 2 · 5 = 10 ein Produkt aus Potenzen geschickt zu einer Zehnerpotenz zusammenfassen',
  '10.2.4-W1': 'In der Stellenwerttafel eine Zehnerpotenz als Zahl schreiben und umgekehrt',
  '10.2.4-W2': 'Zwei Zehnerpotenzen multiplizieren, indem die Exponenten addiert werden',
  '10.2.5-R1': 'Hoch ½ als Quadratwurzel und hoch ⅓ als Kubikwurzel lesen und bei Quadrat- und Kubikzahlen berechnen',
  '10.2.5-R2': 'Zwei Potenzen mit gleicher Basis und den Exponenten ½ multiplizieren',
  '10.2.6-P1': 'Kurze Aufgaben ohne Taschenrechner lösen, in denen eine Zahl in eine Lücke eingesetzt wird',
};

// Bildungsplan 2016, Standards der Klassen 10 (Leitidee Raum und Form, Messen, Funktionaler Zusammenhang). Nummern nicht geprüft.
const bp = Object.fromEntries(Object.keys(voraussetzungen).map((id) => [id, id.startsWith('10.2.') ? '3.3.1 Zahl – Variable – Operation (Potenzen, Potenzgesetze, wissenschaftliche Schreibweise), Nummer nicht geprüft' : id.startsWith('10.1.6') ? '3.3.4 Funktionaler Zusammenhang (Sinusfunktion am Einheitskreis), Nummer nicht geprüft' : '3.3.2 Messen (Trigonometrie im rechtwinkligen und allgemeinen Dreieck), Nummer nicht geprüft']));

// IDs: Kapitel "10.1", Unterkapitel "10.1.3", Abstecher "10.3.X1", Lernziel "10.1.3-A2". Unterkapitel ohne feine Lernziele haben "10.2.1-L1".
export const kapitel = roh.map(([titel, unterkapitel], k) => {
  let extraNr = 0;
  return {
    id: `10.${k + 1}`,
    titel,
    unterkapitel: unterkapitel.map((u) => {
      const id = u.extra ? `10.${k + 1}.X${++extraNr}` : `10.${k + 1}.${u.nr}`;
      const paare = Array.isArray(u.lernziele) ? u.lernziele.map((text, i) => [`L${i + 1}`, text]) : Object.entries(u.lernziele);
      const lernziele = paare.map(([kurz, text]) => ({ id: `${id}-${kurz}`, text, ...(merkzettel[`${id}-${kurz}`] && { merkzettel: merkzettel[`${id}-${kurz}`] }), voraussetzungen: voraussetzungen[`${id}-${kurz}`] ?? [], ...(grundlagen[`${id}-${kurz}`] && { grundlage: grundlagen[`${id}-${kurz}`] }), ...(bp[`${id}-${kurz}`] && { bp: bp[`${id}-${kurz}`] }) }));
      return { id, titel: u.titel, extra: u.extra, ...(u.ab && { ab: u.ab }), ...(u.pflicht && { pflicht: u.pflicht }), lernziele, ...(heft[id] && { heft: heft[id] }), ...(wortspeicher[id] && { wortspeicher: wortspeicher[id] }) };
    }),
  };
});
