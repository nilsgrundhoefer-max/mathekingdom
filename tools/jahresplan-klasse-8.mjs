// Jahresplan Klasse 8 nach Schnittpunkt Mathematik 8, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744381-3).
// Quelle und Erläuterungen: docs/jahresplan-klasse-8.md und ADR 0068. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2018).
// Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`), die am Computer entfallen.
// `pflicht`: Einheiten mit Sternchen sind für den Hauptschulabschluss nicht verbindlich. Sie haben Aufgaben auf allen Stufen und sind
// ab dieser Stufe Pflicht, darunter ein freiwilliger Abstecher (Pflicht-ab-Marke, ADR 0044).
// Gebaut ist Kapitel 1 (ADR 0068). Für die übrigen Kapitel stehen die Sätze des Kompetenzrasters; die feineren Lernziele entstehen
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
    uk(1, 'Rechteck und Quadrat', ['Ich kann den Umfang und Flächeninhalt von Rechtecken und Quadraten berechnen.']),
    uk(2, 'Dreieck', ['Ich kann den Umfang und Flächeninhalt von Dreiecken berechnen.']),
    uk(3, 'Parallelogramm', ['Ich kann den Umfang und Flächeninhalt von Parallelogrammen berechnen.']),
    ex('Drachen und Raute', ['Ich kann den Umfang und Flächeninhalt von Drachen und Raute berechnen.']),
    uk(4, 'Trapez', ['Ich kann den Umfang und Flächeninhalt von Trapezen berechnen.']),
    ex('Formeln durch Falten', ['Ich kann Formeln durch Falten herleiten.']),
    uk(5, 'Vielecke', ['Ich kann den Umfang und Flächeninhalt von Vielecken berechnen.']),
  ]],
  ['Lineare Funktionen', [
    uk(1, 'Funktionen', ['Ich kann Schaubilder zeichnen und Schaubildern Informationen entnehmen.']),
    ex('Schaubilder erzählen Geschichten', ['Ich kann Schaubilder zu einer Situation beschreiben und zeichnen.']),
    ex('Nicht alle Zuordnungen sind Funktionen', ['Ich kann anhand von Schaubildern und Wertetabellen entscheiden, ob eine Funktion vorliegt.']),
    uk(2, 'Funktionsgleichungen', ['Ich kann mit Funktionsgleichungen Werte berechnen und Schaubilder zeichnen.']),
    uk(3, 'Steigung. Proportionale Funktionen', ['Ich kann Funktionsgleichungen proportionaler Funktionen bestimmen und Schaubilder zeichnen.'], null, M),
    uk(4, 'Lineare Funktionen', ['Ich kann Funktionsgleichungen linearer Funktionen bestimmen.'], null, M),
    uk(5, 'Parallele und senkrechte Geraden', ['Ich kann zueinander parallele oder senkrechte Geraden bestimmen.'], null, M),
    uk(6, 'Geradengleichung berechnen', ['Ich kann eine Geradengleichung aufstellen.'], null, M),
    uk(7, 'Modellieren', ['Ich kann Modellierungen entwickeln und Sachaufgaben lösen.']),
    ex('Erneuerbare Energien', ['Ich kann Alltagsaufgaben mithilfe von Modellierungen lösen.']),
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
};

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
