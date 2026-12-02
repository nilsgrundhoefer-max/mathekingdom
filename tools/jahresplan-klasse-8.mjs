// Jahresplan Klasse 8 nach Schnittpunkt Mathematik 8, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744381-3).
// Quelle und Erläuterungen: docs/jahresplan-klasse-8.md und ADR 0068. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2018).
// Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`), die am Computer entfallen.
// `pflicht`: Einheiten mit Sternchen sind für den Hauptschulabschluss nicht verbindlich. Sie haben Aufgaben auf allen Stufen und sind
// ab dieser Stufe Pflicht, darunter ein freiwilliger Abstecher (Pflicht-ab-Marke, ADR 0044).
// Gebaut sind Kapitel 1 (ADR 0068) und Kapitel 2 (ADR 0069). Für die übrigen Kapitel stehen die Sätze des Kompetenzrasters; die feineren Lernziele entstehen
// in der Fragerunde zum jeweiligen Kapitel.

const w = (wort, ab, erklaerung) => ({ wort, ab, erklaerung });
const uk = (nr, titel, lernziele, ab = null, { pflicht = null } = {}) => ({ nr, titel, lernziele, ab, pflicht, extra: false });
const ex = (titel, lernziele, ab = null) => ({ nr: null, titel, lernziele, ab, pflicht: null, extra: true });
const M = { pflicht: 'M' };

const roh = [
  ['Terme und Gleichungen', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-01, ADR 0068). Die Kürzel meiden F, G, M und E.
    // Im Buch tragen 1.1 bis 1.6 ein Sternchen. Abgestimmt: 1.1 und 1.5 sind Pflicht für alle, 1.2, 1.3, 1.4 und 1.6 Pflicht ab M.
    uk(1, 'Ausmultiplizieren. Ausklammern', {
      A1: 'Ich kann einen Faktor mit einer Summe multiplizieren, auch mit negativem Faktor, und eine Summe durch eine Zahl teilen.',
      A2: 'Ich kann einen gemeinsamen Faktor ausklammern.',
    }),
    uk(2, 'Summen multiplizieren', {
      S1: 'Ich kann zwei Summen miteinander multiplizieren.',
      S2: 'Ich kann Summen multiplizieren und das Ergebnis zusammenfassen.',
    }, null, M),
    uk(3, 'Binomische Formeln', {
      B1: 'Ich kann die erste und die zweite binomische Formel anwenden.',
      B2: 'Ich kann die dritte binomische Formel anwenden und erkennen, welche Formel passt.',
    }, null, M),
    ex('Binomische Formeln am Rechteck', { R1: 'Ich kann die binomischen Formeln an Flächen im Rechteck zeigen und begründen.' }),
    uk(4, 'Faktorisieren mit binomischen Formeln', {
      P1: 'Ich kann eine Summe mit einer binomischen Formel als Produkt schreiben.',
      P2: 'Ich kann erst ausklammern und dann faktorisieren und fehlende Glieder ergänzen.',
    }, null, M),
    ex('Rechentricks', { T1: 'Ich kann mit den binomischen Formeln geschickt im Kopf rechnen.' }),
    uk(5, 'Gleichungen mit Klammern', {
      K1: 'Ich kann Gleichungen mit Klammern und mit Produkten von Summen lösen.',
      K2: 'Ich kann Gleichungen mit binomischen Formeln lösen und zu Zahlenrätseln und Figuren Gleichungen aufstellen.',
    }),
    ex('Ungleichungen', { U1: 'Ich kann Ungleichungen lösen und die Lösungen an der Zahlengeraden zeigen.' }),
    uk(6, 'Bruchgleichungen', {
      Q1: 'Ich kann angeben, welche Zahlen für x nicht erlaubt sind, und Bruchgleichungen mit einem Nenner lösen.',
      Q2: 'Ich kann Bruchgleichungen mit dem Hauptnenner lösen, auch mit einer Summe im Nenner.',
    }, null, M),
    ex('Verhältnisgleichungen', { V1: 'Ich kann Verhältnisse angeben und Verhältnisgleichungen lösen.' }),
    uk(7, 'Formeln', {
      W1: 'Ich kann Werte in Formeln einsetzen und eine fehlende Größe berechnen.',
      W2: 'Ich kann Formeln nach einer gesuchten Größe umstellen.',
    }),
  ]],
  ['Umfang und Flächeninhalt', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-01, ADR 0069). Das Kapitel hat im Buch kein Sternchen.
    uk(1, 'Rechteck und Quadrat', {
      R1: 'Ich kann den Umfang und den Flächeninhalt von Rechtecken und Quadraten berechnen.',
      R2: 'Ich kann aus dem Umfang oder dem Flächeninhalt eine fehlende Seite bestimmen und Sachaufgaben lösen.',
    }),
    uk(2, 'Dreieck', {
      D1: 'Ich kann den Umfang und den Flächeninhalt von Dreiecken berechnen.',
      D2: 'Ich kann im Dreieck eine fehlende Größe bestimmen und Sachaufgaben lösen.',
    }),
    uk(3, 'Parallelogramm', {
      P1: 'Ich kann den Umfang und den Flächeninhalt von Parallelogrammen berechnen.',
      P2: 'Ich kann im Parallelogramm eine fehlende Größe bestimmen und Sachaufgaben lösen.',
    }),
    ex('Drachen und Raute', { K1: 'Ich kann den Umfang und den Flächeninhalt von Drachenviereck und Raute berechnen.' }),
    uk(4, 'Trapez', {
      T1: 'Ich kann den Umfang und den Flächeninhalt von Trapezen berechnen.',
      T2: 'Ich kann im Trapez eine fehlende Größe bestimmen und Sachaufgaben lösen.',
    }),
    ex('Formeln durch Falten', { N1: 'Ich kann Formeln für den Flächeninhalt durch Falten herleiten.' }),
    uk(5, 'Vielecke', {
      V1: 'Ich kann Vielecke zerlegen oder ergänzen und ihren Umfang und Flächeninhalt berechnen.',
      V2: 'Ich kann den Flächeninhalt von Vielecken im Koordinatensystem bestimmen und Sachaufgaben lösen.',
    }),
  ]],
  ['Lineare Funktionen', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-02, ADR 0070). Im Buch tragen 3.3 bis 3.6 ein Sternchen: Pflicht ab M.
    uk(1, 'Funktionen', {
      A1: 'Ich kann Schaubildern Informationen entnehmen.',
      A2: 'Ich kann eine Wertetabelle anlegen und die Wertepaare als Punkte in ein Schaubild eintragen.',
    }),
    ex('Schaubilder erzählen Geschichten', { T1: 'Ich kann Schaubilder zu einer Situation beschreiben und zeichnen.' }),
    ex('Nicht alle Zuordnungen sind Funktionen', { Z1: 'Ich kann anhand von Schaubildern und Wertetabellen entscheiden, ob eine Funktion vorliegt.' }),
    uk(2, 'Funktionsgleichungen', {
      Q1: 'Ich kann mit einer Funktionsgleichung Werte berechnen.',
      Q2: 'Ich kann prüfen, ob ein Punkt auf dem Schaubild liegt, und das Schaubild zu einer Funktionsgleichung zeichnen.',
    }),
    uk(3, 'Steigung. Proportionale Funktionen', {
      P1: 'Ich kann die Steigung einer Geraden am Steigungsdreieck bestimmen.',
      P2: 'Ich kann die Funktionsgleichung einer proportionalen Funktion bestimmen und ihr Schaubild zeichnen.',
    }, null, M),
    uk(4, 'Lineare Funktionen', {
      L1: 'Ich kann Steigung und y-Achsenabschnitt an der Funktionsgleichung ablesen und die Gerade zeichnen.',
      L2: 'Ich kann die Funktionsgleichung einer linearen Funktion am Schaubild bestimmen.',
    }, null, M),
    uk(5, 'Parallele und senkrechte Geraden', {
      S1: 'Ich kann zueinander parallele Geraden erkennen und bestimmen.',
      S2: 'Ich kann zueinander senkrechte Geraden erkennen und bestimmen.',
    }, null, M),
    uk(6, 'Geradengleichung berechnen', {
      B1: 'Ich kann eine Geradengleichung aus einem Punkt und der Steigung aufstellen.',
      B2: 'Ich kann eine Geradengleichung aus zwei Punkten aufstellen.',
    }, null, M),
    uk(7, 'Modellieren', {
      K1: 'Ich kann eine Sachsituation mit einer linearen Funktion beschreiben.',
      K2: 'Ich kann mit einem linearen Modell Sachaufgaben lösen und das Modell beurteilen.',
    }),
    ex('Erneuerbare Energien', { N1: 'Ich kann Alltagsaufgaben zu erneuerbaren Energien mithilfe von Modellierungen lösen.' }),
  ]],
  ['Lineare Gleichungssysteme', [
    uk(1, 'Lineare Gleichungen mit zwei Variablen', ['Ich kann lineare Gleichungen mit zwei Variablen lösen.'], null, M),
    uk(2, 'Lineare Gleichungssysteme', ['Ich kann lineare Gleichungssysteme lösen.'], null, M),
    uk(3, 'Gleichsetzungsverfahren', ['Ich kann lineare Gleichungssysteme mithilfe des Gleichsetzungsverfahrens lösen.'], null, M),
    uk(4, 'Einsetzungsverfahren', ['Ich kann lineare Gleichungssysteme mithilfe des Einsetzungsverfahrens lösen.'], null, M),
    uk(5, 'Additionsverfahren', ['Ich kann lineare Gleichungssysteme mithilfe des Additions- und Subtraktionsverfahrens lösen.'], null, M),
    uk(6, 'Lösungsvielfalt', ['Ich kann die Anzahl der Lösungen eines linearen Gleichungssystems ablesen und bestimmen.'], null, M),
  ]],
  ['Prozente und Zinsen', [
    uk(1, 'Prozentrechnen', ['Ich kann Prozentrechnungen durchführen.']),
    uk(2, 'Vermehrter und verminderter Grundwert', ['Ich kann den vermehrten oder verminderten Grundwert berechnen.']),
    uk(3, 'Zinsrechnen', ['Ich kann mit der Zinsformel rechnen.']),
    uk(4, 'Monatszinsen. Tageszinsen', ['Ich kann Monats- und Tageszinsen berechnen.']),
    uk(5, 'Zinseszinsen', ['Ich kann Zinseszinsen berechnen.']),
  ]],
  ['Prismen', [
    uk(1, 'Prisma', ['Ich kann Prismen von anderen Körpern unterscheiden und deren Eigenschaften erkennen und benennen.']),
    uk(2, 'Netz', ['Ich kann das Bandnetz und das Sternnetz eines Prismas vervollständigen und selbst zeichnen.']),
    uk(3, 'Oberflächeninhalt', ['Ich kann den Oberflächeninhalt von Prismen berechnen.']),
    uk(4, 'Schrägbild', ['Ich kann das Schrägbild eines Prismas vervollständigen und selbst zeichnen.']),
    uk(5, 'Volumen', ['Ich kann Grundfläche und Volumen eines Prismas berechnen und mit der Volumenformel arbeiten.']),
    ex('Zusammengesetzte Körper', ['Ich kann die Eigenschaften von Prismen erkennen und damit Oberflächeninhalte von zusammengesetzten Körpern berechnen.']),
    ex('Wer findet das größte Prisma?', ['Ich kann mit verschiedenen Prismen-Netzen das Prisma mit dem größtmöglichen Volumen herstellen.']),
  ]],
  ['Daten', [
    uk(1, 'Daten erfassen und darstellen', ['Ich kann Daten durch statistische Erhebungen erfassen und Kennwerte ermitteln.']),
    ex('Schaubilder beschreiben', ['Ich kann in Schaubildern dargestellte Daten beschreiben.']),
    uk(2, 'Schaubilder vergleichen und beurteilen', ['Ich kann Schaubilder kritisch vergleichen und beurteilen.'], null, M),
    uk(3, 'Quartile', ['Ich kann eine Rangliste erstellen und den Zentralwert sowie das obere und untere Quartil ermitteln.'], null, M),
    uk(4, 'Boxplots', ['Ich kann Kennwerte aus Boxplots ermitteln und Boxplots zeichnen.'], null, M),
  ]],
];

// Tipp fürs Heft je Meilenstein (ADR 0016).
const heft = {
  '8.1.1': 'Zeichne vom Faktor vor der Klammer einen Bogen zu jedem Glied in der Klammer. Beim Ausklammern machst du am Ende die Probe durch Ausmultiplizieren.',
  '8.1.2': 'Zeichne vier Bögen: von jedem Glied der ersten Klammer zu jedem Glied der zweiten. Schreibe erst alle vier Teilprodukte auf.',
  '8.1.3': 'Schreibe über jede Aufgabe, was a und was b ist. Setze dann in die Formel ein.',
  '8.1.X1': 'Zeichne das Quadrat mit der Seite a + b und färbe die vier Teilflächen verschieden.',
  '8.1.4': 'Prüfe zuerst das erste und das letzte Glied: Sind beide Quadrate? Mache am Ende die Probe durch Ausmultiplizieren.',
  '8.1.X2': 'Schreibe die Zahl erst als Summe oder Differenz mit einer runden Zahl. Rechne dann mit der Formel.',
  '8.1.5': 'Löse zuerst alle Klammern auf. Schreibe danach jede Umformung hinter einen Strich.',
  '8.1.X3': 'Zeichne die Lösung an eine Zahlengerade. Prüfe mit einer Zahl aus dem markierten Bereich.',
  '8.1.6': 'Schreibe zuerst auf, welche Zahl x nicht sein darf. Vergleiche deine Lösung am Ende damit.',
  '8.1.X4': 'Schreibe beide Verhältnisse als Brüche nebeneinander. Achte auf dieselbe Reihenfolge.',
  '8.1.7': 'Schreibe erst die Formel auf, dann die Formel mit den eingesetzten Werten. Nimm die Einheiten mit.',
  '8.2.1': 'Zeichne eine Skizze und schreibe die Maße an die Seiten. Notiere erst die Formel, dann die Rechnung mit Einheiten.',
  '8.2.2': 'Zeichne die Höhe gestrichelt ein und markiere den rechten Winkel. Schreibe g und h an die Skizze.',
  '8.2.3': 'Zeichne die Höhe senkrecht zur Grundseite ein. Die schräge Seite brauchst du nur für den Umfang.',
  '8.2.X1': 'Zeichne beide Diagonalen gestrichelt ein und schreibe e und f daran.',
  '8.2.4': 'Markiere die beiden parallelen Seiten farbig. Zeichne die Höhe als ihren Abstand ein.',
  '8.2.X2': 'Falte ein Dreieck aus Papier nach und klebe es ins Heft. Schreibe die Maße vom Rechteck daneben.',
  '8.2.5': 'Zeichne die Zerlegung in die Skizze ein und nummeriere die Teile. Rechne jede Teilfläche in einer eigenen Zeile.',
  '8.3.1': 'Schreibe an beide Achsen die Größe mit Einheit. Teile jede Achse in gleichen Schritten ein.',
  '8.3.X1': 'Zeichne unter das Schaubild einen Zeitstrahl und schreibe zu jedem Abschnitt einen Satz.',
  '8.3.X2': 'Lege ein Lineal senkrecht an das Schaubild und schiebe es nach rechts. Trifft es die Linie nie zweimal, ist es eine Funktion.',
  '8.3.2': 'Lege eine Wertetabelle an. Schreibe zu jedem Wert die Rechnung mit der eingesetzten Zahl.',
  '8.3.3': 'Zeichne das Steigungsdreieck farbig ein. Schreibe „nach rechts“ und „nach oben“ an die beiden Seiten.',
  '8.3.4': 'Markiere zuerst b auf der y-Achse. Zeichne von dort ein Steigungsdreieck und dann mit dem Lineal die Gerade.',
  '8.3.5': 'Zeichne an beide Geraden ein Steigungsdreieck. Prüfe senkrechte Geraden mit dem Geodreieck.',
  '8.3.6': 'Schreibe drei Zeilen: erst m, dann den Punkt einsetzen und b berechnen, zuletzt die fertige Gleichung.',
  '8.3.7': 'Schreibe auf, wofür x und y stehen, jeweils mit Einheit. Schreibe am Ende einen Antwortsatz.',
  '8.3.X3': 'Schreibe auf, wofür x und y stehen. Notiere, welche Annahme das Modell macht.',
};

// Wortspeicher: Es zählt die früheste Stufe im ganzen Kapitel, und zwar je einzelnem Wort.
// Stufen (ADR 0068): „ausklammern“ und „faktorisieren“ ab G, auf F heißt es „mit Klammer schreiben“ und „als Produkt schreiben“.
// „Definitionsmenge“ ab M, auf F und G steht „x darf nicht … sein“. „Lösungsmenge“ kommt nicht vor.
const wortspeicher = {
  '8.1.1': [
    w('ausmultiplizieren', 'F', 'Den Faktor vor der Klammer mit jedem Glied in der Klammer malnehmen. Danach ist die Klammer weg.'),
    w('Faktor', 'F', 'Eine Zahl oder ein Term, mit dem malgenommen wird. In 3 · (x + 2) ist 3 ein Faktor.'),
    w('Glied', 'F', 'Ein Teil einer Summe oder Differenz. Der Term 3x + 5 hat die Glieder 3x und 5.'),
    w('ausklammern', 'G', 'Einen gemeinsamen Faktor vor eine Klammer schreiben. Aus 6x + 9 wird 3 · (2x + 3).'),
    w('Distributivgesetz', 'M', 'Verteilungsgesetz: a · (b + c) = a · b + a · c. Der Faktor wird auf jedes Glied verteilt.'),
  ],
  '8.1.2': [
    w('Summe', 'F', 'Das Ergebnis einer Plusaufgabe. Auch x + 4 ist eine Summe.'),
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe. Auch (x + 2) · (x + 3) ist ein Produkt.'),
    w('zusammenfassen', 'F', 'Gleiches zusammenzählen und kürzer schreiben. Aus 3x + 2x wird 5x.'),
    w('Teilprodukt', 'G', 'Ein Stück der ganzen Malaufgabe. Bei (x + 2) · (x + 3) gibt es vier Teilprodukte.'),
    w('gleichartig', 'G', 'Glieder mit genau denselben Variablen. 3x und 5x sind gleichartig, 3x und 5 nicht.'),
    w('Vorzeichenregel', 'M', 'Gleiche Vorzeichen ergeben beim Malnehmen Plus, verschiedene Vorzeichen ergeben Minus.'),
  ],
  '8.1.3': [
    w('binomische Formel', 'F', 'Eine Formel für das Malnehmen von zwei gleichen oder fast gleichen Klammern, zum Beispiel (a + b)² = a² + 2ab + b².'),
    w('Quadrat', 'F', 'Eine Zahl oder ein Term mal sich selbst. x² heißt „x Quadrat“ oder „x hoch 2“.'),
    w('Binom', 'G', 'Eine Summe oder Differenz aus zwei Gliedern, zum Beispiel a + b oder x − 3.'),
    w('quadrieren', 'M', 'Mit sich selbst malnehmen, also hoch 2 rechnen.'),
  ],
  '8.1.X1': [
    w('Flächeninhalt', 'F', 'Die Größe einer Fläche. Beim Rechteck ist er Länge mal Breite.'),
    w('Teilfläche', 'G', 'Ein Stück einer größeren Fläche. Alle Teilflächen zusammen ergeben die ganze Fläche.'),
    w('Beweis', 'M', 'Eine Begründung, die für alle Zahlen gilt und nicht nur für ein Beispiel.'),
  ],
  '8.1.4': [
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe. Auch (x + 3)² ist ein Produkt: (x + 3) · (x + 3).'),
    w('faktorisieren', 'G', 'Eine Summe als Produkt schreiben. Aus x² + 6x + 9 wird (x + 3)².'),
    w('Produktterm', 'M', 'Ein Term, der als Ganzes ein Produkt ist, zum Beispiel (x + 3) · (x − 3).'),
    w('Summenterm', 'M', 'Ein Term, der als Ganzes eine Summe oder Differenz ist, zum Beispiel x² − 9.'),
  ],
  '8.1.X2': [
    w('zerlegen', 'F', 'Eine Zahl als Summe oder Differenz schreiben: 31 = 30 + 1 und 49 = 50 − 1.'),
    w('Quadratzahl', 'G', 'Das Ergebnis, wenn du eine natürliche Zahl mit sich selbst malnimmst: 1, 4, 9, 16, 25 …'),
    w('Rechenvorteil', 'M', 'Ein Weg, der schneller und sicherer zum Ergebnis führt als das schriftliche Rechnen.'),
  ],
  '8.1.5': [
    w('Gleichung', 'F', 'Zwei Terme mit einem Gleichheitszeichen dazwischen: 3 · (x + 2) = 21.'),
    w('Lösung', 'F', 'Die Zahl für x, mit der beide Seiten gleich sind.'),
    w('Klammer', 'F', 'Die Zeichen ( und ). Was in der Klammer steht, gehört zusammen.'),
    w('Probe', 'G', 'Du setzt die Lösung in die Gleichung ein. Sind beide Seiten gleich, stimmt die Lösung.'),
    w('umformen', 'G', 'Auf beiden Seiten einer Gleichung dasselbe rechnen. Die Lösung bleibt dabei gleich.'),
    w('Äquivalenzumformung', 'M', 'Eine Umformung, bei der die Lösung gleich bleibt: auf beiden Seiten dasselbe addieren, subtrahieren, multiplizieren oder durch dieselbe Zahl außer 0 teilen.'),
  ],
  '8.1.X3': [
    w('Ungleichung', 'F', 'Zwei Terme mit einem der Zeichen <, >, ≤ oder ≥ dazwischen: x + 2 < 7.'),
    w('Zahlengerade', 'F', 'Eine Gerade mit Zahlen. Kleinere Zahlen stehen weiter links.'),
    w('mindestens', 'G', 'Nicht weniger als. Mindestens 5 heißt: 5 oder mehr, also x ≥ 5.'),
    w('höchstens', 'G', 'Nicht mehr als. Höchstens 5 heißt: 5 oder weniger, also x ≤ 5.'),
    w('umdrehen', 'M', 'Aus < wird > und aus > wird <. Das passiert, wenn du mit einer negativen Zahl malnimmst oder durch sie teilst.'),
  ],
  '8.1.6': [
    w('Bruchgleichung', 'F', 'Eine Gleichung, bei der die Variable in einem Nenner steht.'),
    w('Nenner', 'F', 'Die Zahl oder der Term unter dem Bruchstrich. Der Nenner darf nie 0 sein.'),
    w('Hauptnenner', 'F', 'Ein gemeinsamer Nenner für alle Brüche einer Gleichung. Jeder Nenner geht in ihm auf.'),
    w('Bruchterm', 'G', 'Ein Bruch mit einer Variable im Nenner.'),
    w('Definitionsmenge', 'M', 'Alle Zahlen, die du für x einsetzen darfst. D = ℚ \\ {0} heißt: alle rationalen Zahlen außer 0.'),
    w('Scheinlösung', 'E', 'Eine Zahl, die beim Umformen herauskommt, aber nicht zur Definitionsmenge gehört. Sie ist keine Lösung.'),
  ],
  '8.1.X4': [
    w('Verhältnis', 'F', 'Ein Vergleich von zwei Größen durch Teilen. 2 : 3 heißt: Auf 2 Teile kommen 3 Teile.'),
    w('Verhältnisgleichung', 'G', 'Eine Gleichung aus zwei gleichen Verhältnissen, zum Beispiel x : 6 = 2 : 3.'),
    w('Produktgleichheit', 'M', 'In einer Verhältnisgleichung a : b = c : d gilt a · d = b · c.'),
  ],
  '8.1.7': [
    w('Formel', 'F', 'Eine Gleichung mit Buchstaben, die für Größen stehen. Für das Rechteck gilt A = a · b.'),
    w('einsetzen', 'F', 'Statt des Buchstabens die gegebene Zahl schreiben und dann rechnen.'),
    w('gesucht', 'G', 'Die Größe, die du berechnen sollst.'),
    w('umstellen', 'M', 'Eine Formel so umformen, dass die gesuchte Größe allein auf einer Seite steht.'),
  ],
  // Kapitel 3 (ADR 0070): „Funktion“ ist die eindeutige Zuordnung. Es heißt „Schaubild“ (nicht Graph) und „Nullpunkt“ (nicht Ursprung).
  '8.3.1': [
    w('Funktion', 'F', 'Eine Zuordnung, bei der zu jedem ersten Wert genau ein zweiter Wert gehört.'),
    w('Schaubild', 'F', 'Das Bild einer Funktion im Koordinatensystem. Jeder Punkt der Linie ist ein Wertepaar.'),
    w('Wertetabelle', 'F', 'Eine Tabelle mit zwei Zeilen. Oben stehen die x-Werte, darunter die zugeordneten y-Werte.'),
    w('Wertepaar', 'F', 'Ein x-Wert und der y-Wert, der zu ihm gehört.'),
    w('Abschnitt', 'F', 'Ein Stück vom Schaubild zwischen zwei Stellen auf der x-Achse.'),
    w('Zeitraum', 'G', 'Die Zeit von einem Zeitpunkt bis zu einem späteren Zeitpunkt.'),
    w('Änderung', 'M', 'Der Unterschied zwischen dem Wert am Ende und dem Wert am Anfang.'),
  ],
  '8.3.X1': [
    w('Verlauf', 'F', 'Wie sich ein Wert mit der Zeit ändert. Das Schaubild zeigt den Verlauf als Linie.'),
    w('waagrecht', 'F', 'Gerade von links nach rechts, wie die x-Achse.'),
    w('Zeitpunkt', 'G', 'Eine Stelle auf der Zeitachse, zum Beispiel „nach 4 Minuten“.'),
    w('gleichmäßig', 'M', 'In gleichen Zeiten ändert sich der Wert immer um gleich viel. Die Linie ist dann gerade.'),
  ],
  '8.3.X2': [
    w('Zuordnung', 'F', 'Eine Vorschrift, die einem Wert einen oder mehrere andere Werte zuweist.'),
    w('eindeutig', 'F', 'Zu jedem x-Wert gehört nur ein y-Wert.'),
    w('x-Wert', 'F', 'Der erste Wert in einem Wertepaar. Er steht an der Achse nach rechts.'),
    w('mehrdeutig', 'G', 'Zu einem x-Wert gehören mehrere y-Werte. Das ist dann keine Funktion.'),
    w('Umkehrung', 'M', 'Die Zuordnung in der anderen Richtung: Aus jedem y-Wert wird der erste Wert.'),
  ],
  '8.3.2': [
    w('Funktionsgleichung', 'F', 'Eine Gleichung wie y = 2x + 1. Mit ihr berechnest du zu jedem x den Wert y.'),
    w('einsetzen', 'F', 'Für x eine Zahl schreiben und dann ausrechnen.'),
    w('Punktprobe', 'G', 'Du setzt x und y von einem Punkt in die Gleichung ein. Stimmt die Gleichung, liegt der Punkt auf dem Schaubild.'),
    w('Koordinaten', 'G', 'Die zwei Zahlen von einem Punkt: P(3|5) hat den x-Wert 3 und den y-Wert 5.'),
    w('Schnittpunkt', 'M', 'Der Punkt, in dem sich zwei Linien treffen.'),
  ],
  '8.3.3': [
    w('Gerade', 'F', 'Eine gerade Linie ohne Anfang und Ende.'),
    w('Steigung', 'F', 'Die Zahl m sagt, wie steil eine Gerade ist: so viel geht es nach oben, wenn du 1 nach rechts gehst.'),
    w('Steigungsdreieck', 'F', 'Ein Dreieck an der Geraden: erst nach rechts, dann nach oben oder nach unten.'),
    w('Nullpunkt', 'F', 'Der Punkt (0|0). Dort schneiden sich die beiden Achsen.'),
    w('proportional', 'G', 'Eine proportionale Funktion hat die Gleichung y = mx. Ihr Schaubild ist eine Gerade durch den Nullpunkt.'),
    w('Quotient', 'M', 'Das Ergebnis einer Division.'),
  ],
  '8.3.4': [
    w('y-Achsenabschnitt', 'F', 'Die Zahl b in y = mx + b. Bei b schneidet die Gerade die y-Achse.'),
    w('linear', 'G', 'Eine lineare Funktion hat die Gleichung y = mx + b. Ihr Schaubild ist eine Gerade.'),
    w('umformen', 'M', 'Eine Gleichung so verändern, dass y allein auf einer Seite steht.'),
  ],
  '8.3.5': [
    w('parallel', 'F', 'Zwei Geraden sind parallel, wenn sie überall denselben Abstand haben. Sie schneiden sich nie.'),
    w('senkrecht', 'F', 'Zwei Geraden sind senkrecht zueinander, wenn sie sich im rechten Winkel schneiden.'),
    w('Parallele', 'F', 'Eine Gerade, die zu einer anderen Geraden parallel ist.'),
    w('Senkrechte', 'F', 'Eine Gerade, die auf einer anderen Geraden senkrecht steht.'),
    w('Lage', 'G', 'Wie zwei Geraden zueinander liegen: parallel, senkrecht oder keins von beiden.'),
    w('Kehrwert', 'M', 'Zähler und Nenner tauschen: Der Kehrwert von 2⁄3 ist 3⁄2.'),
  ],
  '8.3.6': [
    w('Geradengleichung', 'F', 'Die Funktionsgleichung einer Geraden, zum Beispiel y = 2x + 1.'),
    w('aufstellen', 'G', 'Eine Gleichung aus den Angaben der Aufgabe aufschreiben.'),
    w('Differenz', 'M', 'Das Ergebnis einer Subtraktion.'),
  ],
  '8.3.7': [
    w('Grundgebühr', 'F', 'Ein fester Betrag, der immer bezahlt wird, auch wenn nichts verbraucht wird.'),
    w('Startwert', 'F', 'Der Wert am Anfang, also für x = 0.'),
    w('Tarif', 'G', 'Eine Regel für den Preis, zum Beispiel Grundgebühr und Preis je Minute.'),
    w('Modell', 'M', 'Eine Vereinfachung der Wirklichkeit, mit der man rechnen kann.'),
  ],
  '8.3.X3': [
    w('Solaranlage', 'F', 'Eine Anlage auf dem Dach, die aus Sonnenlicht Strom macht.'),
    w('Kilowattstunde', 'F', 'Eine Einheit für Energie, kurz kWh.'),
    w('Ersparnis', 'G', 'Das Geld, das man weniger bezahlen muss.'),
    w('Anschaffung', 'M', 'Der Preis beim Kauf.'),
  ],
};

Object.assign(wortspeicher, {
  // Kapitel 2 (ADR 0069). Es zählt die früheste Stufe im ganzen Kapitel.
  '8.2.1': [
    w('Umfang', 'F', 'Die Länge einmal außen um die Figur herum. Du addierst alle Seiten.'),
    w('Flächeninhalt', 'F', 'Wie viel Platz eine Figur bedeckt. Du misst ihn in Quadraten wie cm².'),
    w('Formel', 'F', 'Eine Rechenvorschrift mit Buchstaben. Für das Rechteck gilt A = a · b.'),
    w('Seitenlänge', 'G', 'Wie lang eine Seite ist.'),
    w('umstellen', 'M', 'Eine Formel so umformen, dass die gesuchte Größe allein auf einer Seite steht.'),
  ],
  '8.2.2': [
    w('Grundseite', 'F', 'Die Seite, auf der die Höhe steht. Jede Seite kann Grundseite sein.'),
    w('Höhe', 'F', 'Die Strecke von einer Ecke senkrecht zur Seite gegenüber.'),
    w('rechtwinklig', 'G', 'Ein Dreieck mit einem rechten Winkel. Die beiden kurzen Seiten sind dann Grundseite und Höhe.'),
    w('stumpfwinklig', 'M', 'Ein Dreieck mit einem Winkel über 90°. Zwei Höhen liegen dann außerhalb vom Dreieck.'),
  ],
  '8.2.3': [
    w('Parallelogramm', 'F', 'Ein Viereck mit zwei Paaren paralleler Seiten.'),
    w('Abstand', 'G', 'Die kürzeste Entfernung. Die Höhe ist der Abstand der beiden parallelen Seiten.'),
    w('flächengleich', 'M', 'Zwei Figuren sind flächengleich, wenn sie denselben Flächeninhalt haben.'),
  ],
  '8.2.X1': [
    w('Diagonale', 'F', 'Eine Strecke von einer Ecke zur Ecke gegenüber.'),
    w('Raute', 'F', 'Ein Viereck mit vier gleich langen Seiten.'),
    w('Drachenviereck', 'F', 'Ein Viereck mit zwei Paaren gleich langer Nachbarseiten. Eine Diagonale ist Symmetrieachse.'),
    w('Symmetrieachse', 'G', 'Eine Linie, an der du die Figur falten kannst. Beide Hälften liegen dann genau aufeinander.'),
    w('Teildreieck', 'M', 'Ein Dreieck, das beim Zerlegen einer Figur entsteht.'),
  ],
  '8.2.4': [
    w('Trapez', 'F', 'Ein Viereck mit mindestens einem Paar paralleler Seiten.'),
    w('Schenkel', 'G', 'Die beiden Seiten im Trapez, die nicht parallel sind.'),
    w('gleichschenklig', 'M', 'Ein Trapez mit zwei gleich langen Schenkeln.'),
    w('Mittellinie', 'E', 'Die Strecke zwischen den Mitten der Schenkel. Sie ist halb so lang wie a + c.'),
  ],
  '8.2.X2': [
    w('falten', 'F', 'Papier umknicken, sodass ein Teil auf dem anderen liegt.'),
    w('Faltlinie', 'F', 'Die Linie, an der das Papier geknickt wird.'),
    w('Kreuzung', 'G', 'Der Punkt, in dem sich zwei Linien schneiden.'),
    w('Lage', 'F', 'Eine Schicht Papier. Gefaltetes Papier liegt in zwei Lagen.'),
    w('herleiten', 'M', 'Zeigen, warum eine Formel gilt.'),
  ],
  '8.2.5': [
    w('Vieleck', 'F', 'Eine Figur mit geraden Seiten und mehreren Ecken.'),
    w('zerlegen', 'F', 'Eine Figur in Teile schneiden, die du berechnen kannst.'),
    w('Koordinatensystem', 'F', 'Zwei Achsen mit Zahlen. Jeder Punkt hat zwei Zahlen: erst nach rechts, dann nach oben.'),
    w('Teilfläche', 'G', 'Der Flächeninhalt von einem Teil der Figur.'),
    w('ergänzen', 'G', 'Eine Figur zu einem Rechteck auffüllen. Was dazukam, ziehst du am Ende ab.'),
    w('Hektar', 'M', 'Eine Flächeneinheit für Felder: 1 ha = 100 a = 10 000 m².'),
    w('regelmäßig', 'E', 'Ein Vieleck mit gleich langen Seiten und gleich großen Winkeln.'),
  ],
});

// Merkzettel je Lernziel (ADR 0056): eine Regel in höchstens zwei Sätzen und ein Beispiel. Jede Rechnung darin rechnet der Prüfer nach.
const merkzettel = {
  '8.1.1-A1': { regel: 'Beim Ausmultiplizieren nimmst du den Faktor mit jedem Glied in der Klammer mal. Ein Minus vor dem Faktor gehört zum Faktor.', beispiel: '3 · (2x + 5) = 6x + 15\n−2 · (x − 4) = −2x + 8\n(6x + 9) : 3 = 2x + 3' },
  '8.1.1-A2': { regel: 'Beim Ausklammern schreibst du einen gemeinsamen Faktor vor die Klammer und teilst jedes Glied durch ihn. Die Probe ist das Ausmultiplizieren.', beispiel: '6x + 9 = 3 · (2x + 3)\n4x² + 6x = 2x · (2x + 3)' },
  '8.1.2-S1': { regel: 'Multipliziere jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer. Bei zwei mal zwei Gliedern entstehen vier Teilprodukte.', beispiel: '(x + 2) · (x + 3)\n= x² + 3x + 2x + 6' },
  '8.1.2-S2': { regel: 'Multipliziere erst alle Glieder miteinander. Fasse dann gleichartige Glieder zusammen.', beispiel: '(x + 2) · (x − 5)\n= x² − 5x + 2x − 10\n= x² − 3x − 10' },
  '8.1.3-B1': { regel: 'Erste Formel: (a + b)² = a² + 2ab + b². Zweite Formel: (a − b)² = a² − 2ab + b².', beispiel: '(x + 3)² = x² + 6x + 9\n(x − 5)² = x² − 10x + 25' },
  '8.1.3-B2': { regel: 'Dritte Formel: (a + b) · (a − b) = a² − b². Sie passt, wenn sich die Klammern nur im Rechenzeichen unterscheiden.', beispiel: '(x + 4) · (x − 4) = x² − 16\n(2x + 3) · (2x − 3) = 4x² − 9' },
  '8.1.X1-R1': { regel: 'Ein Quadrat mit der Seite a + b besteht aus vier Teilflächen: a², b² und zweimal ab. Zusammen ist das (a + b)² = a² + 2ab + b².', beispiel: 'Seite x + 3:\nTeilflächen x², 3x, 3x und 9\n(x + 3)² = x² + 6x + 9' },
  '8.1.4-P1': { regel: 'Faktorisieren heißt: eine Summe als Produkt schreiben. Sind das erste und das letzte Glied Quadrate, prüfe das mittlere Glied 2ab.', beispiel: 'x² + 10x + 25 = (x + 5)²\nx² − 8x + 16 = (x − 4)²\nx² − 49 = (x + 7) · (x − 7)' },
  '8.1.4-P2': { regel: 'Klammere zuerst einen gemeinsamen Faktor aus. Faktorisiere danach die Klammer mit einer binomischen Formel.', beispiel: '2x² + 12x + 18\n= 2 · (x² + 6x + 9)\n= 2 · (x + 3)²' },
  '8.1.X2-T1': { regel: 'Zerlege die Zahl in eine runde Zahl und einen kleinen Rest. Rechne dann mit einer binomischen Formel.', beispiel: '31² = (30 + 1)² = 900 + 60 + 1 = 961\n49 · 51 = (50 − 1) · (50 + 1) = 2500 − 1 = 2499' },
  '8.1.5-K1': { regel: 'Löse zuerst alle Klammern auf und fasse zusammen. Steht auf beiden Seiten x², fällt es beim Umformen weg.', beispiel: '(x + 2) · (x + 3) = x² + 16\nx² + 5x + 6 = x² + 16 | − x²\n5x + 6 = 16 | − 6\nx = 2' },
  '8.1.5-K2': { regel: 'Löse Klammern mit den binomischen Formeln auf. Achte auf ein Minus vor der Klammer: Es dreht jedes Zeichen um.', beispiel: '(x + 3)² = x² + 21\nx² + 6x + 9 = x² + 21 | − x²\n6x + 9 = 21 | − 9\nx = 2' },
  '8.1.X3-U1': { regel: 'Eine Ungleichung formst du um wie eine Gleichung. Nimmst du mit einer negativen Zahl mal oder teilst durch sie, dreht sich das Zeichen um.', beispiel: '2x + 3 < 11 | − 3\n2x < 8 | : 2\nx < 4' },
  '8.1.6-Q1': { regel: 'Der Nenner darf nicht 0 sein: Schließe diese Zahl für x aus. Multipliziere dann beide Seiten mit dem Nenner.', beispiel: '{12⁄x} = 3\nx darf nicht 0 sein.\n12 = 3x | : 3\nx = 4' },
  '8.1.6-Q2': { regel: 'Multipliziere jedes Glied mit dem Hauptnenner, dann sind alle Brüche weg. Vergleiche die Lösung am Ende mit den ausgeschlossenen Zahlen.', beispiel: '{3⁄x} + {1⁄2x} = 7 | · 2x\n6 + 1 = 14x\nx = 1⁄2' },
  '8.1.X4-V1': { regel: 'Zwei Verhältnisse sind gleich, wenn du beide Zahlen mit derselben Zahl malnimmst oder teilst. In a : b = c : d gilt a · d = b · c.', beispiel: 'x : 6 = 2 : 3\n3 · x = 6 · 2\nx = 4' },
  '8.1.7-W1': { regel: 'Schreibe die Formel auf und setze die gegebenen Werte ein. Rechne dann aus oder löse die Gleichung nach der fehlenden Größe.', beispiel: 'Rechteck mit a = 6 cm und A = 24 cm²:\nA = a · b\n24 = 6 · b\nb = 4 cm' },
  '8.1.7-W2': { regel: 'Eine Formel stellst du um wie eine Gleichung: Mach rückgängig, was an der gesuchten Größe steht, auf beiden Seiten.', beispiel: 'A = a · b | : a\nb = A : a\nu = 2a + 2b | − 2a | : 2\nb = (u − 2a) : 2' },
  '8.2.1-R1': { regel: 'Rechteck: u = 2 · (a + b) und A = a · b. Quadrat: u = 4 · a und A = a².', beispiel: 'Rechteck mit a = 6 cm und b = 4 cm:\nu = 2 · (6 cm + 4 cm) = 20 cm\nA = 6 cm · 4 cm = 24 cm²' },
  '8.2.1-R2': { regel: 'Teile den Flächeninhalt durch die bekannte Seite. Beim Umfang halbierst du zuerst und ziehst dann die bekannte Seite ab.', beispiel: 'A = 24 cm² und a = 6 cm:\n24 cm² : 6 cm = 4 cm\nu = 20 cm und a = 6 cm:\n20 cm : 2 − 6 cm = 4 cm' },
  '8.2.2-D1': { regel: 'Im Dreieck gilt A = {g·h⁄2}: Die Höhe h steht senkrecht auf der Grundseite g. Der Umfang ist die Summe der drei Seiten.', beispiel: 'g = 8 cm und h = 5 cm:\n8 cm · 5 cm : 2 = 20 cm²\nSeiten 8 cm, 6 cm und 7 cm:\n8 cm + 6 cm + 7 cm = 21 cm' },
  '8.2.2-D2': { regel: 'Rechne rückwärts: Verdopple den Flächeninhalt und teile durch die bekannte Länge. Als Formel: h = {2·A⁄g}.', beispiel: 'A = 20 cm² und g = 8 cm:\n2 · 20 cm² = 40 cm²\n40 cm² : 8 cm = 5 cm' },
  '8.2.3-P1': { regel: 'Im Parallelogramm gilt A = g · h: Die Höhe h ist der Abstand der parallelen Seiten. Für den Umfang gilt u = 2 · (a + b).', beispiel: 'g = 7 cm, h = 4 cm, schräge Seite 5 cm:\n7 cm · 4 cm = 28 cm²\n2 · (7 cm + 5 cm) = 24 cm' },
  '8.2.3-P2': { regel: 'Teile den Flächeninhalt durch die bekannte Länge: h = {A⁄g} und g = {A⁄h}. Zu jeder Seite gehört ihre eigene Höhe.', beispiel: 'A = 28 cm² und g = 7 cm:\n28 cm² : 7 cm = 4 cm' },
  '8.2.X1-K1': { regel: 'Für Drachenviereck und Raute gilt A = {e·f⁄2}: Multipliziere die Diagonalen und halbiere. Die Raute hat vier gleich lange Seiten, also u = 4 · a.', beispiel: 'e = 8 cm und f = 5 cm:\n8 cm · 5 cm : 2 = 20 cm²\nRaute mit a = 6 cm:\n4 · 6 cm = 24 cm' },
  '8.2.4-T1': { regel: 'Im Trapez gilt A = {a+c⁄2} · h: Addiere die parallelen Seiten, halbiere und multipliziere mit der Höhe. Der Umfang ist die Summe der vier Seiten.', beispiel: 'a = 9 cm, c = 5 cm, h = 4 cm:\n(9 cm + 5 cm) : 2 = 7 cm\n7 cm · 4 cm = 28 cm²' },
  '8.2.4-T2': { regel: 'Rechne rückwärts: Verdopple den Flächeninhalt. Teile dann durch die Höhe oder durch a + c.', beispiel: 'A = 28 cm², a = 9 cm, c = 5 cm:\n2 · 28 cm² = 56 cm²\n9 cm + 5 cm = 14 cm\n56 cm² : 14 cm = 4 cm' },
  '8.2.X2-N1': { regel: 'Faltest du die drei Ecken eines Dreiecks auf die Grundseite, entsteht ein Rechteck in zwei Lagen. Es ist halb so breit und halb so hoch wie das Dreieck.', beispiel: 'Dreieck mit g = 8 cm und h = 6 cm:\nRechteck: 4 cm · 3 cm = 12 cm²\nzwei Lagen: 2 · 12 cm² = 24 cm²' },
  '8.2.5-V1': { regel: 'Zerlege ein Vieleck in Rechtecke, Dreiecke und Trapeze und addiere die Teilflächen. Oder ergänze es zu einem Rechteck und ziehe ab, was dazukam.', beispiel: 'Haus aus Rechteck und Dreieck:\n6 m · 4 m = 24 m²\n6 m · 3 m : 2 = 9 m²\n24 m² + 9 m² = 33 m²' },
  '8.2.5-V2': { regel: 'Im Koordinatensystem liest du Grundseite und Höhe an den Koordinaten ab. Eine Einheit ist so lang wie ein Kästchen.', beispiel: 'A(1|1), B(7|1), C(4|5):\nGrundseite: 7 − 1 = 6\nHöhe: 5 − 1 = 4\n6 · 4 : 2 = 12' },
  // Kapitel 3 (ADR 0070)
  '8.3.1-A1': { regel: 'Im Schaubild liest du Wertepaare ab: Gehe vom x-Wert nach oben bis zur Linie und von dort nach links zur y-Achse.', beispiel: 'Zeit 3 h: nach oben bis zur Linie,\ndann nach links zur y-Achse: 12 km.' },
  '8.3.1-A2': { regel: 'Eine Wertetabelle ordnet die Wertepaare einer Funktion. Jedes Wertepaar ist ein Punkt im Schaubild: erst nach rechts, dann nach oben.', beispiel: 'x: 0, 1, 2\ny: 1, 3, 5\nPunkte: (0|1), (1|3), (2|5)' },
  '8.3.X1-T1': { regel: 'Steigt die Linie, wird der Wert größer. Fällt sie, wird er kleiner, und verläuft sie waagrecht, bleibt er gleich.', beispiel: 'Wanne füllen: Die Linie steigt.\nBaden: Die Linie ist waagrecht.\nStöpsel ziehen: Die Linie fällt.' },
  '8.3.X2-Z1': { regel: 'Eine Zuordnung ist eine Funktion, wenn zu jedem x-Wert genau ein y-Wert gehört. Liegen im Schaubild zwei Punkte übereinander, ist es keine Funktion.', beispiel: '(2|3) und (2|5): Zu x = 2 gehören zwei Werte.\nDas ist keine Funktion.' },
  '8.3.2-Q1': { regel: 'Mit der Funktionsgleichung berechnest du zu jedem x den Wert y: Setze die Zahl für x ein und rechne aus.', beispiel: 'y = 2x + 1 und x = 3:\ny = 2 · 3 + 1 = 7' },
  '8.3.2-Q2': { regel: 'Punktprobe: Setze x und y vom Punkt in die Gleichung ein. Stimmt die Gleichung, liegt der Punkt auf dem Schaubild.', beispiel: 'y = 2x + 1 und P(3|7):\n2 · 3 + 1 = 7\nP liegt auf dem Schaubild.' },
  '8.3.3-P1': { regel: 'Die Steigung m sagt, wie steil eine Gerade ist. Am Steigungsdreieck teilst du die Schritte nach oben durch die Schritte nach rechts.', beispiel: '2 nach rechts und 6 nach oben:\nm = 6 : 2 = 3\nGeht es nach unten, ist m negativ.' },
  '8.3.3-P2': { regel: 'Eine proportionale Funktion hat die Gleichung y = mx. Ihr Schaubild ist eine Gerade durch den Nullpunkt.', beispiel: 'y = 2x: Starte im Nullpunkt.\nGehe 1 nach rechts und 2 nach oben.\nDie Gerade geht durch (1|2).' },
  '8.3.4-L1': { regel: 'Eine lineare Funktion hat die Gleichung y = mx + b. Die Gerade schneidet die y-Achse bei b und hat die Steigung m.', beispiel: 'y = 2x + 1: Starte bei 1 auf der y-Achse.\nGehe 1 nach rechts und 2 nach oben.' },
  '8.3.4-L2': { regel: 'Lies zuerst b an der y-Achse ab. Bestimme dann m mit einem Steigungsdreieck.', beispiel: 'Die Gerade schneidet die y-Achse bei 3.\n1 nach rechts und 2 nach unten: m = −2\ny = −2x + 3' },
  '8.3.5-S1': { regel: 'Zwei Geraden sind parallel, wenn sie dieselbe Steigung haben. Sie unterscheiden sich nur im y-Achsenabschnitt.', beispiel: 'y = 2x + 1 und y = 2x − 3 sind parallel.\nBeide haben die Steigung 2.' },
  '8.3.5-S2': { regel: 'Zwei Geraden stehen senkrecht aufeinander, wenn das Produkt ihrer Steigungen −1 ist.', beispiel: 'Steigungen 2 und −1⁄2:\n2 · (−1⁄2) = −1\nDie Geraden sind senkrecht zueinander.' },
  '8.3.6-B1': { regel: 'Kennst du die Steigung m und einen Punkt, setzt du m, x und y in y = mx + b ein. Dann berechnest du b.', beispiel: 'm = 2 und P(3|7):\n2 · 3 = 6 und 7 − 6 = 1\nAlso b = 1 und y = 2x + 1.' },
  '8.3.6-B2': { regel: 'Aus zwei Punkten berechnest du zuerst die Steigung: Unterschied der y-Werte geteilt durch Unterschied der x-Werte. Dann berechnest du b mit einem Punkt.', beispiel: 'A(1|3) und B(3|7):\nm = (7 − 3) : (3 − 1) = 2\nb = 3 − 2 · 1 = 1\ny = 2x + 1' },
  '8.3.7-K1': { regel: 'In y = mx + b ist b der Startwert für x = 0. Die Steigung m ist die Änderung, wenn x um 1 größer wird.', beispiel: 'Grundgebühr 5 €, je Stunde 3 €:\ny = 3x + 5' },
  '8.3.7-K2': { regel: 'Mit der Funktionsgleichung berechnest du Werte, die du nicht ablesen kannst. Prüfe am Ende, ob das Ergebnis zur Situation passt.', beispiel: 'y = 3x + 5 und x = 4:\ny = 3 · 4 + 5 = 17\nVier Stunden kosten 17 €.' },
  '8.3.X3-N1': { regel: 'Ändert sich eine Größe in gleichen Schritten, beschreibt eine lineare Funktion sie. So rechnest du Ertrag und Kosten voraus.', beispiel: 'Solaranlage: 4 kWh in jeder Sonnenstunde.\ny = 4x\n6 Sonnenstunden: 4 · 6 = 24' },
};

// Voraussetzungen (ADR 0017): Lernziele, auf denen ein Lernziel aufbaut. Sie dürfen in früheren Klassenstufen liegen (ADR 0037).
const voraussetzungen = {
  '8.1.1-A1': ['7.3.5-D1', '7.3.3-P1'],
  '8.1.1-A2': ['8.1.1-A1', '7.3.5-D2'],
  '8.1.2-S1': ['8.1.1-A1', '7.3.3-P1'],
  '8.1.2-S2': ['8.1.2-S1', '7.3.2-A2'],
  '8.1.3-B1': ['8.1.2-S2'],
  '8.1.3-B2': ['8.1.3-B1'],
  '8.1.X1-R1': ['8.1.3-B1', '5.8.3-R1'],
  '8.1.4-P1': ['8.1.3-B2'],
  '8.1.4-P2': ['8.1.4-P1', '8.1.1-A2'],
  '8.1.X2-T1': ['8.1.3-B2'],
  '8.1.5-K1': ['8.1.1-A1', '7.4.3-K1', '7.4.2-U2'],
  '8.1.5-K2': ['8.1.5-K1', '7.4.4-S1'],
  '8.1.X3-U1': ['7.4.2-U2', '7.1.2-V1'],
  '8.1.6-Q1': ['7.4.2-U1', '7.1.7-D2'],
  '8.1.6-Q2': ['8.1.6-Q1', '6.2.2-U1'],
  '8.1.X4-V1': ['7.4.2-U1', '7.6.1-P1'],
  '8.1.7-W1': ['7.3.1-V2', '5.8.3-R1'],
  '8.1.7-W2': ['8.1.7-W1', '7.4.2-U1'],
  '8.2.1-R1': ['5.8.3-R1'],
  '8.2.1-R2': ['8.2.1-R1', '5.8.3-R2'],
  '8.2.2-D1': ['8.2.1-R1', '7.2.6-H1'],
  '8.2.2-D2': ['8.2.2-D1', '8.1.7-W1'],
  '8.2.3-P1': ['8.2.1-R1', '5.5.8-V2'],
  '8.2.3-P2': ['8.2.3-P1', '8.1.7-W1'],
  '8.2.X1-K1': ['8.2.2-D1', '7.5.1-V2'],
  '8.2.4-T1': ['8.2.3-P1', '5.5.9-V3'],
  '8.2.4-T2': ['8.2.4-T1', '8.1.7-W1'],
  '8.2.X2-N1': ['8.2.2-D1', '5.5.6-A1'],
  '8.2.5-V1': ['8.2.2-D1', '8.2.4-T1', '5.8.4-S1'],
  '8.2.5-V2': ['8.2.5-V1', '5.5.4-K1'],
  // Kapitel 3 (ADR 0070)
  '8.3.1-A1': ['7.6.5-D1'],
  '8.3.1-A2': ['8.3.1-A1', '7.1.X1-K1'],
  '8.3.X1-T1': ['8.3.1-A1'],
  '8.3.X2-Z1': ['8.3.1-A2'],
  '8.3.2-Q1': ['8.3.1-A2', '7.3.1-V2'],
  '8.3.2-Q2': ['8.3.2-Q1', '7.1.X1-K1'],
  '8.3.3-P1': ['8.3.2-Q2', '7.6.1-P1'],
  '8.3.3-P2': ['8.3.3-P1', '7.6.1-P2'],
  '8.3.4-L1': ['8.3.3-P2'],
  '8.3.4-L2': ['8.3.4-L1'],
  '8.3.5-S1': ['8.3.4-L2'],
  '8.3.5-S2': ['8.3.5-S1'],
  '8.3.6-B1': ['8.3.4-L1', '7.4.2-U1'],
  '8.3.6-B2': ['8.3.6-B1', '8.3.3-P1'],
  '8.3.7-K1': ['8.3.4-L1', '7.4.4-S2'],
  '8.3.7-K2': ['8.3.7-K1', '7.4.2-U1'],
  '8.3.X3-N1': ['8.3.7-K1'],
};

// Grundlage (ADR 0015): der Baustein, den die Förderstufe F übt. Er steht im Hinweis für die Lehrkraft.
const grundlagen = {
  '8.1.1-A1': 'Am Rechteckbild eine Zahl mal eine Summe in zwei Malaufgaben zerlegen, mit Lücken',
  '8.1.1-A2': 'Am Rechteckbild zu zwei Teilflächen die gemeinsame Höhe finden und den Term mit Klammer ergänzen',
  '8.1.2-S1': 'Im Rechteck aus vier Feldern jedes Feld als Malaufgabe ausrechnen, mit Lücken',
  '8.1.2-S2': 'Im Rechteck aus vier Feldern die Felder ausrechnen und die beiden Felder mit x zusammenzählen',
  '8.1.3-B1': 'Im Quadrat aus vier Feldern (x + 3)² ausrechnen und die Formel mit Lücken ergänzen',
  '8.1.3-B2': 'Zu (x + 3) · (x − 3) die Teilprodukte in einer Tabelle ausrechnen und sehen, dass sich zwei aufheben',
  '8.1.X1-R1': 'Im Quadrat mit der Seite x und einer Zahl die vier Teilflächen benennen und zusammenzählen',
  '8.1.4-P1': 'Zu vier gegebenen Feldern die Seiten des Quadrats finden und das Produkt mit Lücken ergänzen',
  '8.1.4-P2': 'Am Rechteckbild erst die gemeinsame Zahl herausziehen, mit Lücken',
  '8.1.X2-T1': 'Eine Quadratzahl wie 21² im Feldbild als 20 + 1 zerlegen und die vier Felder zusammenzählen',
  '8.1.5-K1': 'An der Waage gleiche Päckchen aufteilen und die Klammer mit Lücken auflösen',
  '8.1.5-K2': 'Zu einem Zahlenrätsel die passende Gleichung auswählen und mit der Waage lösen',
  '8.1.X3-U1': 'An der Zahlengeraden ablesen, welche Zahlen kleiner oder größer als eine Grenze sind',
  '8.1.6-Q1': 'In einer Tabelle zu 12 geteilt durch x die Werte ablesen und sehen, dass x nicht 0 sein darf',
  '8.1.6-Q2': 'Eine Bruchgleichung mit vorgegebenem Hauptnenner Schritt für Schritt mit Lücken lösen',
  '8.1.X4-V1': 'In einer Tabelle zu einem Verhältnis beide Zahlen verdoppeln und verdreifachen',
  '8.1.7-W1': 'An einer beschrifteten Figur die Werte in die Formel einsetzen und ausrechnen, mit Lücken',
  '8.1.7-W2': 'Zu A = a · b die Umkehraufgabe mit Zahlen rechnen: Fläche geteilt durch eine Seite',
  '8.2.1-R1': 'Am Raster die Seiten vom Rechteck abzählen und Umfang und Flächeninhalt mit Lücken berechnen',
  '8.2.1-R2': 'Am beschrifteten Rechteck den Flächeninhalt durch die bekannte Seite teilen, mit Lücken',
  '8.2.2-D1': 'Am Raster Grundseite und Höhe vom Dreieck abzählen und in g mal h geteilt durch 2 einsetzen',
  '8.2.2-D2': 'Am beschrifteten Dreieck den Flächeninhalt verdoppeln und durch die Grundseite teilen, mit Lücken',
  '8.2.3-P1': 'Am Raster Grundseite und Höhe vom Parallelogramm abzählen und g mal h rechnen',
  '8.2.3-P2': 'Am beschrifteten Parallelogramm den Flächeninhalt durch die Grundseite teilen, mit Lücken',
  '8.2.X1-K1': 'Am Raster die beiden Diagonalen abzählen und e mal f geteilt durch 2 rechnen',
  '8.2.4-T1': 'Am Raster die beiden parallelen Seiten und die Höhe vom Trapez abzählen und in die Formel einsetzen',
  '8.2.4-T2': 'Am beschrifteten Trapez den Flächeninhalt verdoppeln und durch a plus c teilen, mit Lücken',
  '8.2.X2-N1': 'Am Raster das gefaltete Rechteck ausmessen und seinen Flächeninhalt verdoppeln',
  '8.2.5-V1': 'Am Raster ein Haus aus Rechteck und Dreieck in zwei Teile zerlegen und die Teilflächen addieren',
  '8.2.5-V2': 'Im Koordinatensystem die Seiten von einem Rechteck oder Dreieck an den Achsen ablesen',
  // Kapitel 3 (ADR 0070)
  '8.3.1-A1': 'Am Schaubild mit Gitter zu einem Wert an der Achse nach rechts den Wert an der Achse nach oben ablesen',
  '8.3.1-A2': 'Eine Wertetabelle mit drei Lücken am Schaubild ergänzen und zwei Wertepaare als Punkte eintragen',
  '8.3.X1-T1': 'Zu einem Schaubild mit drei Abschnitten die passende Geschichte aus drei Geschichten wählen',
  '8.3.X2-Z1': 'An einer Wertetabelle prüfen, ob ein Wert der oberen Zeile zweimal mit verschiedenen Werten vorkommt',
  '8.3.2-Q1': 'In einer Wertetabelle zu y = 2x + 1 die fehlenden y-Werte für natürliche Zahlen berechnen',
  '8.3.2-Q2': 'Die Wertepaare einer ausgefüllten Wertetabelle als Punkte eintragen und am Bild prüfen, ob ein Punkt auf der Geraden liegt',
  '8.3.3-P1': 'Am beschrifteten Steigungsdreieck „1 nach rechts“ die Steigung ablesen',
  '8.3.3-P2': 'Zu einer Geraden durch den Nullpunkt mit Steigungsdreieck die Zahl m in y = mx ergänzen',
  '8.3.4-L1': 'Den y-Achsenabschnitt einer Geraden auf der y-Achse antippen und m und b an der Gleichung ablesen, mit Bild',
  '8.3.4-L2': 'Am Bild mit markiertem y-Achsenabschnitt und Steigungsdreieck die Lücken in y = mx + b ergänzen',
  '8.3.5-S1': 'Im Bild eine Gerade zeichnen, die parallel zu einer gegebenen Geraden durch einen Punkt geht',
  '8.3.5-S2': 'Im Bild eine Gerade zeichnen, die senkrecht zu einer gegebenen Geraden durch einen Punkt geht',
  '8.3.6-B1': 'Zu einem Punkt auf der y-Achse und einem Steigungsdreieck die Lücken in y = mx + b ergänzen',
  '8.3.6-B2': 'Zu zwei Punkten im Bild, einer davon auf der y-Achse, die Steigung am Steigungsdreieck ablesen und die Gleichung ergänzen',
  '8.3.7-K1': 'Zu einer Situation mit Grundgebühr die passende Gleichung aus drei Gleichungen wählen, mit Wertetabelle',
  '8.3.7-K2': 'Am Schaubild einer Situation mit Grundgebühr einen Wert ablesen und mit der Gleichung nachrechnen',
  '8.3.X3-N1': 'Am Schaubild einer Solaranlage den Ertrag für eine Zahl von Sonnenstunden ablesen',
};

// Bildungsplan 2016, Standards der Klassen 7/8/9 (ADR 0044). Für Klasse 8 liegt keine Niveauübersicht der Lehrkraft vor (ADR 0068):
// Die Nummern folgen der Zuordnung, die in Klasse 7 für dieselben Inhalte gilt. Wo dort nichts steht, ist die Nummer nicht geprüft.
const bp = {
  '8.1.1-A1': '3.2.1 (10), (11)',
  '8.1.1-A2': '3.2.1 (10), (11)',
  '8.1.2-S1': '3.2.1 (11), Nummer nicht geprüft',
  '8.1.2-S2': '3.2.1 (11), Nummer nicht geprüft',
  '8.1.3-B1': '3.2.1 Binomische Formeln, Nummer nicht geprüft',
  '8.1.3-B2': '3.2.1 Binomische Formeln, Nummer nicht geprüft',
  '8.1.X1-R1': '3.2.1 Binomische Formeln, Nummer nicht geprüft',
  '8.1.4-P1': '3.2.1 Faktorisieren, Nummer nicht geprüft',
  '8.1.4-P2': '3.2.1 Faktorisieren, Nummer nicht geprüft',
  '8.1.X2-T1': '3.2.1 Binomische Formeln, Nummer nicht geprüft',
  '8.1.5-K1': '3.2.1 (11), (23)',
  '8.1.5-K2': '3.2.1 (7), (23)',
  '8.1.X3-U1': '3.2.1 Ungleichungen, Nummer nicht geprüft',
  '8.1.6-Q1': '3.2.1 Bruchgleichungen, Nummer nicht geprüft',
  '8.1.6-Q2': '3.2.1 Bruchgleichungen, Nummer nicht geprüft',
  '8.1.X4-V1': '3.2.1 Verhältnisgleichungen, Nummer nicht geprüft',
  '8.1.7-W1': '3.2.1 (9), Formeln',
  '8.1.7-W2': '3.2.1 Formeln umstellen, Nummer nicht geprüft',
  // Kapitel 2 (ADR 0069): Leitidee Messen. Die Nummern sind nicht geprüft.
  '8.2.1-R1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.1-R2': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.2-D1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.2-D2': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.3-P1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.3-P2': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.X1-K1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.4-T1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.4-T2': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.X2-N1': '3.2.2 Messen, Formeln begründen, Nummer nicht geprüft',
  '8.2.5-V1': '3.2.2 Messen, Nummer nicht geprüft',
  '8.2.5-V2': '3.2.2 Messen, Nummer nicht geprüft',
  // Kapitel 3 (ADR 0070)
  '8.3.1-A1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.1-A2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.X1-T1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.X2-Z1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.2-Q1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.2-Q2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.3-P1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.3-P2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.4-L1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.4-L2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.5-S1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.5-S2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.6-B1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.6-B2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.7-K1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.7-K2': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
  '8.3.X3-N1': '3.2.4 Funktionaler Zusammenhang, Nummer nicht geprüft',
};

// IDs: Kapitel "8.1", Unterkapitel "8.1.3", Abstecher "8.1.X2", Lernziel "8.1.3-B2". Unterkapitel ohne feine Lernziele haben "8.2.1-L1".
export const kapitel = roh.map(([titel, unterkapitel], k) => {
  let extraNr = 0;
  return {
    id: `8.${k + 1}`,
    titel,
    unterkapitel: unterkapitel.map((u) => {
      const id = u.extra ? `8.${k + 1}.X${++extraNr}` : `8.${k + 1}.${u.nr}`;
      const paare = Array.isArray(u.lernziele) ? u.lernziele.map((text, i) => [`L${i + 1}`, text]) : Object.entries(u.lernziele);
      const lernziele = paare.map(([kurz, text]) => ({ id: `${id}-${kurz}`, text, ...(merkzettel[`${id}-${kurz}`] && { merkzettel: merkzettel[`${id}-${kurz}`] }), voraussetzungen: voraussetzungen[`${id}-${kurz}`] ?? [], ...(grundlagen[`${id}-${kurz}`] && { grundlage: grundlagen[`${id}-${kurz}`] }), ...(bp[`${id}-${kurz}`] && { bp: bp[`${id}-${kurz}`] }) }));
      return { id, titel: u.titel, extra: u.extra, ...(u.ab && { ab: u.ab }), ...(u.pflicht && { pflicht: u.pflicht }), lernziele, ...(heft[id] && { heft: heft[id] }), ...(wortspeicher[id] && { wortspeicher: wortspeicher[id] }) };
    }),
  };
});
