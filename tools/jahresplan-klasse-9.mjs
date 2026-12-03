// Jahresplan Klasse 9 nach Schnittpunkt Mathematik 9, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744391-2).
// Quelle und Erläuterungen: docs/jahresplan-klasse-9.md und ADR 0078. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2019).
// Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`), die am Computer entfallen.
// `pflicht`: Einheiten mit Sternchen sind für den Hauptschulabschluss nicht verbindlich. Sie haben Aufgaben auf allen Stufen und sind
// ab dieser Stufe Pflicht, darunter ein freiwilliger Abstecher (Pflicht-ab-Marke, ADR 0044). Ganze Kapitel mit Sternchen (2, 3 und 5)
// sind in jedem Unterkapitel Pflicht ab M.
// Gebaut ist Kapitel 1 (ADR 0078). Die Kapitel 2 bis 8 haben vorerst nur die „Ich kann“-Sätze des Kompetenzrasters.

const w = (wort, ab, erklaerung) => ({ wort, ab, erklaerung });
const uk = (nr, titel, lernziele, ab = null, { pflicht = null } = {}) => ({ nr, titel, lernziele, ab, pflicht, extra: false });
const ex = (titel, lernziele, ab = null) => ({ nr: null, titel, lernziele, ab, pflicht: null, extra: true });
const M = { pflicht: 'M' };

const roh = [
  ['Potenzen. Wurzeln', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-02, ADR 0078). Die Kürzel meiden F, G, M und E.
    // Im Buch tragen 1.5 und 1.6 ein Sternchen: Pflicht ab M.
    uk(1, 'Potenzen', {
      P1: 'Ich kann Produkte aus gleichen Faktoren als Potenz schreiben und Potenzen berechnen.',
      P2: 'Ich kann Potenzen vergleichen und dabei auf Vorzeichen und Klammern achten.',
    }),
    uk(2, 'Zehnerpotenzen', {
      Z1: 'Ich kann große Zahlen mit Zehnerpotenzen schreiben, auch in wissenschaftlicher Schreibweise.',
      Z2: 'Ich kann kleine Zahlen mit Zehnerpotenzen schreiben und Vorsätze wie Kilo, Milli und Mikro nutzen.',
    }),
    uk(3, 'Quadratwurzeln', {
      W1: 'Ich kann Quadratwurzeln aus Quadratzahlen berechnen und mit dem Quadrieren prüfen.',
      W2: 'Ich kann mit Quadratwurzeln Seitenlängen von Quadraten bestimmen, auch aus Dezimalzahlen und Brüchen.',
    }),
    uk(4, 'Bestimmen von Quadratwurzeln', {
      N1: 'Ich kann angeben, zwischen welchen ganzen Zahlen eine Quadratwurzel liegt.',
      N2: 'Ich kann Quadratwurzeln durch Probieren auf eine vorgegebene Stelle genau bestimmen.',
    }),
    ex('Quadratwurzeln ziehen wie Heron', { H1: 'Ich kann mit dem Heron-Verfahren Quadratwurzeln näherungsweise bestimmen.' }),
    ex('Rational, nicht rational', { R1: 'Ich kann rationale und irrationale Zahlen unterscheiden.' }),
    uk(5, 'Quadratwurzeln multiplizieren und dividieren', {
      Q1: 'Ich kann Quadratwurzeln multiplizieren und so geschickt rechnen.',
      Q2: 'Ich kann Quadratwurzeln dividieren, auch Quadratwurzeln aus Brüchen.',
    }, null, M),
    uk(6, 'Rechnen mit Quadratwurzeln', {
      V1: 'Ich kann teilweise die Wurzel ziehen und so Quadratwurzeln vereinfachen.',
      V2: 'Ich kann Quadratwurzelterme zusammenfassen, ausklammern und Klammern auflösen.',
    }, null, M),
    uk(7, 'Kubikwurzeln und n-te Wurzeln', {
      K1: 'Ich kann Kubikwurzeln berechnen, auch an Würfeln.',
      K2: 'Ich kann n-te Wurzeln berechnen und mit Potenzen prüfen.',
    }),
  ]],
  ['Quadratische Gleichungen', [
    uk(1, 'Rein quadratische Gleichungen', ['Ich kann rein quadratische Gleichungen und Textaufgaben dazu lösen.'], null, M),
    uk(2, 'Gemischt quadratische Gleichungen', ['Ich kann mithilfe von Algorithmen gemischt quadratische Gleichungen lösen.'], null, M),
    uk(3, 'Lösungsformel', ['Ich kann mittels der Lösungsformel Gleichungen lösen und die Anzahl der Lösungen bestimmen.'], null, M),
    ex('Satz von Vieta', ['Ich kann mit dem Satz von Vieta Lösungen von Gleichungen überprüfen und Gleichungen aufstellen.']),
    uk(4, 'Bruchgleichungen', ['Ich kann Bruchgleichungen und Textaufgaben dazu lösen.'], null, M),
    ex('Wurzelgleichungen', ['Ich kann Wurzelgleichungen durch einmaliges Quadrieren und Äquivalenzumformung lösen.']),
  ]],
  ['Ähnlichkeit', [
    uk(1, 'Vergrößern. Verkleinern', ['Ich kann Figuren verkleinern, vergrößern und den entsprechenden Faktor dazu bestimmen.'], null, M),
    ex('Zentrische Streckung', ['Ich kann Figuren verkleinern und vergrößern, den Faktor k bestimmen und mit negativen Faktoren umgehen.']),
    uk(2, 'Ähnliche Figuren', ['Ich kann ähnliche Figuren erkennen und die Ähnlichkeit begründen.'], null, M),
    uk(3, 'Ähnlichkeitssätze für Dreiecke', ['Ich kann die Ähnlichkeitssätze für Dreiecke anwenden.'], null, M),
    uk(4, 'Strahlensätze', ['Ich kann Strahlensatzfiguren erkennen und Strahlensätze anwenden.'], null, M),
  ]],
  ['Satz des Pythagoras', [
    uk(1, 'Satz des Pythagoras', ['Ich kann mit dem Satz des Pythagoras Hypotenusen- und Kathetenquadrate berechnen und die Rechtwinkligkeit von Dreiecken überprüfen.']),
    ex('Den Satz des Pythagoras beweisen', ['Ich kann den Satz des Pythagoras beweisen.']),
    ex('Die Umkehrung des Satzes des Pythagoras', ['Ich kann die Umkehrung des Satzes des Pythagoras beweisen.']),
    uk(2, 'Länge von Hypotenuse und Kathete berechnen', ['Ich kann mit dem Satz des Pythagoras Hypotenusen und Katheten im rechtwinkligen Dreieck berechnen und so Entfernungen im Koordinatensystem bestimmen.']),
    uk(3, 'Der Satz des Pythagoras in ebenen Figuren', ['Ich kann Streckenlängen in Flächen, Umfang und Flächeninhalt einer Figur berechnen, um Anwendungsaufgaben zu lösen.']),
    uk(4, 'Der Satz des Pythagoras in Körpern', ['Ich kann Strecken, Umfang und Flächeninhalte in Körpern berechnen, um Anwendungsaufgaben zu lösen.']),
    ex('Formeln mit dem Satz des Pythagoras aufstellen', ['Ich kann Strecken in ebenen Flächen bestimmen und Aufgaben in Abhängigkeit von Formvariablen lösen.']),
  ]],
  ['Quadratische Funktionen', [
    uk(1, 'Die quadratische Funktion y = x² + c', ['Ich kann Funktionen ihren Funktionsgleichungen zuordnen und mittels der Punktprobe Koordinaten bestimmen.'], null, M),
    uk(2, 'Die quadratische Funktion y = ax² + c', ['Ich kann Funktionen ihren Funktionsgleichungen zuordnen, die Veränderung der Normalparabel beschreiben und die Punktprobe anwenden.'], null, M),
    uk(3, 'Die Scheitelform y = (x − d)² + e', ['Ich kann die Scheitelform bestimmen, das zugehörige Schaubild abbilden und die Funktionsgleichung aufstellen.'], null, M),
    uk(4, 'Die Normalform y = x² + bx + c', ['Ich kann die Normalform bestimmen, das zugehörige Schaubild abbilden und die Funktionsgleichung aufstellen.'], null, M),
    ex('Die allgemeine quadratische Funktion y = a(x − d)² + e', ['Ich kann den Scheitelpunkt bestimmen und Normalform und Scheitelform ineinander umwandeln.']),
    uk(5, 'Nullstellen', ['Ich kann Nullstellen, ihre Anzahl und die zugehörige Funktionsgleichung bestimmen.'], null, M),
    uk(6, 'Schnittpunkte', ['Ich kann Koordinaten von Schnittpunkten ermitteln und Funktionsgleichungen angeben.'], null, M),
    uk(7, 'Modellieren', ['Ich kann Parabelgleichungen bestimmen und Modellierungsaufgaben lösen.'], null, M),
  ]],
  ['Kreis', [
    uk(1, 'Kreisumfang', ['Ich kann den Umfang, Radius und Durchmesser von Kreisen berechnen.']),
    uk(2, 'Kreisfläche', ['Ich kann die Formel zur Kreisflächenberechnung anwenden, umstellen und damit Sachaufgaben lösen.']),
    ex('Wir nähern uns π', ['Ich kann die Kreiszahl π näherungsweise bestimmen und kenne historische Bestimmungsverfahren.']),
    uk(3, 'Kreisausschnitt', ['Ich kann die Formel zur Flächenberechnung von Kreisausschnitten und die Formel zur Längenberechnung von Kreisbögen anwenden.'], null, M),
    uk(4, 'Zusammengesetzte Figuren', ['Ich kann Figuren in Teilflächen zerlegen und so Umfang und Flächeninhalt bestimmen und Anwendungsaufgaben lösen.']),
  ]],
  ['Zylinder. Pyramide', [
    uk(1, 'Zylinder und Pyramide im Schrägbild', ['Ich kann das Schrägbild eines Zylinders und einer Pyramide zeichnen.']),
    uk(2, 'Zylinder. Oberflächeninhalt', ['Ich kann zur Berechnung des Oberflächeninhaltes eines Zylinders sein Netz zeichnen und fehlende Größen durch Formelumstellung bestimmen.']),
    uk(3, 'Zylinder. Volumen', ['Ich kann das Volumen eines Zylinders berechnen und fehlende Größen durch Formelumstellung bestimmen.']),
    uk(4, 'Pyramide. Oberflächeninhalt', ['Ich kann den Oberflächeninhalt von Pyramiden berechnen und fehlende Größen durch Formelumstellung bestimmen.']),
    uk(5, 'Pyramide. Volumen', ['Ich kann das Volumen von Pyramiden berechnen und fehlende Größen durch Formelumstellung bestimmen.']),
    uk(6, 'Zusammengesetzte Körper', ['Ich kann Teilkörper zusammengesetzter Figuren benennen und die Oberfläche und das Volumen berechnen.']),
  ]],
  ['Zufall und Wahrscheinlichkeit', [
    // Das EXTRA „Zufallsexperimente am Computer“ entfällt (ADR 0078).
    uk(1, 'Richtig zählen', ['Ich kann die Anzahl der Kombinationsmöglichkeiten mittels Tabelle oder Baumdiagramm bestimmen.']),
    uk(2, 'Wahrscheinlichkeiten bei Zufallsexperimenten', ['Ich kann Ergebnisse von Zufallsexperimenten angeben, deren Wahrscheinlichkeiten und die Wahrscheinlichkeiten von Ereignissen berechnen und Zufallsexperimente darstellen.']),
    uk(3, 'Gegenereignis', ['Ich kann Gegenereignisse formulieren und mit ihrer Hilfe die Wahrscheinlichkeit von Ereignissen berechnen.'], null, M),
    uk(4, 'Wahrscheinlichkeiten schätzen', ['Ich kann Wahrscheinlichkeiten auf der Basis von Datenmaterial bestimmen, Zufallsexperimente selbst durchführen, Wahrscheinlichkeiten schätzen und statistische Aussagen nach Stichproben machen.']),
  ]],
];

// Tipp fürs Heft je Meilenstein (ADR 0016).
const heft = {
  '9.1.1': 'Schreibe die Potenz zuerst als Malaufgabe aus. Rechne dann Schritt für Schritt von links nach rechts.',
  '9.1.2': 'Zähle die Stellen, um die das Komma wandert, und schreibe die Zahl über den Pfeil. Prüfe am Ende: Die Zahl vor dem Malpunkt liegt zwischen 1 und 10.',
  '9.1.3': 'Schreibe zu jeder Wurzel die Probe dazu: Ergebnis mal Ergebnis gibt die Zahl unter der Wurzel.',
  '9.1.4': 'Schreibe die Quadratzahlen untereinander, die kleiner und größer sind. Rechne bei jedem Probieren das Quadrat aus.',
  '9.1.X1': 'Lege eine Tabelle an mit den Spalten Länge, Breite und Flächeninhalt. Die neue Länge ist der Mittelwert der alten Länge und Breite.',
  '9.1.X2': 'Schreibe jede Zahl als Bruch, wenn es geht. Geht das nicht, schreibe „irrational“ dazu.',
  '9.1.5': 'Schreibe beide Zahlen unter eine gemeinsame Wurzel. Suche dann eine Quadratzahl darin.',
  '9.1.6': 'Zerlege die Zahl unter der Wurzel in eine möglichst große Quadratzahl mal eine andere Zahl. Schreibe jeden Schritt in eine eigene Zeile.',
  '9.1.7': 'Schreibe die Probe als Potenz dazu: ∛27 = 3, denn 3³ = 27.',
};

// Wortspeicher: Es zählt die früheste Stufe im ganzen Kapitel, und zwar je einzelnem Wort.
// Stufen (ADR 0078): „Hochzahl“ ab F, „Exponent“ ab G. „irrational“ ab G, „reelle Zahl“ nur auf E.
const wortspeicher = {
  '9.1.1': [
    w('Potenz', 'F', 'Eine kurze Schreibweise für ein Produkt aus gleichen Faktoren: 2 · 2 · 2 = 2³.'),
    w('Basis', 'F', 'Die Zahl, die mit sich selbst malgenommen wird. In 2³ ist 2 die Basis.'),
    w('Hochzahl', 'F', 'Die kleine Zahl oben rechts. Sie sagt, wie oft die Basis als Faktor vorkommt. In 2³ ist 3 die Hochzahl.'),
    w('Quadratzahl', 'F', 'Eine natürliche Zahl mal sich selbst: 1, 4, 9, 16, 25 …'),
    w('Exponent', 'G', 'Ein anderes Wort für Hochzahl.'),
    w('Kubikzahl', 'G', 'Eine natürliche Zahl dreimal mit sich selbst malgenommen: 1, 8, 27, 64 …'),
    w('Potenzwert', 'M', 'Das Ergebnis einer Potenz. Der Potenzwert von 2³ ist 8.'),
  ],
  '9.1.2': [
    w('Zehnerpotenz', 'F', 'Eine Potenz mit der Basis 10: 10² = 100 und 10³ = 1000.'),
    w('Stufenzahl', 'F', 'Eine 1 mit lauter Nullen dahinter: 10, 100, 1000 …'),
    w('wissenschaftliche Schreibweise', 'G', 'Eine Zahl zwischen 1 und 10 mal eine Zehnerpotenz: 320 000 = 3,2 · 10⁵.'),
    w('Vorsatz', 'G', 'Ein Wortteil vor einer Einheit wie Kilo oder Milli. Kilo heißt mal 1000, Milli heißt durch 1000.'),
    w('technische Schreibweise', 'M', 'Die Hochzahl der Zehnerpotenz ist 3, 6, 9 oder −3, −6 und so weiter. Sie passt zu den Vorsätzen: 45 · 10³ m sind 45 km.'),
  ],
  '9.1.3': [
    w('Quadratwurzel', 'F', 'Die positive Zahl, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt. √49 = 7, denn 7 · 7 = 49.'),
    w('Wurzel', 'F', 'Kurz für Quadratwurzel. Das Zeichen heißt Wurzelzeichen: √.'),
    w('Seitenlänge', 'F', 'Wie lang eine Seite ist. Ein Quadrat hat vier gleich lange Seiten.'),
    w('Radikand', 'G', 'Die Zahl unter dem Wurzelzeichen. In √49 ist 49 der Radikand.'),
    w('quadrieren', 'G', 'Mit sich selbst malnehmen, also hoch 2 rechnen.'),
    w('Wurzelziehen', 'M', 'Die Quadratwurzel bestimmen. Wurzelziehen macht das Quadrieren rückgängig.'),
  ],
  '9.1.4': [
    w('zwischen', 'F', 'In der Mitte von zwei Zahlen. 5 liegt zwischen 4 und 6.'),
    w('Näherungswert', 'G', 'Eine Zahl, die fast genau stimmt. √2 ≈ 1,41 ist ein Näherungswert.'),
    w('Intervallschachtelung', 'M', 'Du grenzt die Wurzel immer enger zwischen zwei Zahlen ein, erst bei Ganzen, dann bei Zehnteln, dann bei Hundertsteln.'),
  ],
  '9.1.X1': [
    w('Heron-Verfahren', 'F', 'Ein Weg, eine Wurzel immer genauer zu bestimmen. Aus einem Rechteck wird Schritt für Schritt fast ein Quadrat.'),
    w('Rechteck', 'F', 'Ein Viereck mit vier rechten Winkeln. Der Flächeninhalt ist Länge mal Breite.'),
    w('Mittelwert', 'G', 'Die Summe von zwei Zahlen geteilt durch 2. Der Mittelwert von 4 und 6 ist 5.'),
    w('Startwert', 'M', 'Die erste Länge, mit der das Verfahren beginnt.'),
  ],
  '9.1.X2': [
    w('rational', 'F', 'Eine Zahl, die du als Bruch schreiben kannst: 0,5 = 1⁄2.'),
    w('abbrechend', 'F', 'Eine Dezimalzahl, die nach einigen Stellen aufhört, zum Beispiel 0,25.'),
    w('periodisch', 'F', 'Eine Dezimalzahl, bei der sich Ziffern immer wiederholen, zum Beispiel 0,3̅.'),
    w('Periode', 'M', 'Die Ziffern, die sich ohne Ende wiederholen. Über die Periode setzt man einen Strich: 0,1̅8̅ = 0,181818…'),
    w('irrational', 'G', 'Eine Zahl, die du nicht als Bruch schreiben kannst. Ihre Dezimalzahl hört nie auf und wiederholt sich nie, zum Beispiel √2.'),
    w('reell', 'E', 'Reelle Zahlen sind alle rationalen und irrationalen Zahlen zusammen. Das Zeichen dafür ist ℝ.'),
  ],
  '9.1.5': [
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe. Auch √2 · √8 ist ein Produkt.'),
    w('Faktor', 'F', 'Eine Zahl, mit der malgenommen wird. In √2 · √8 sind √2 und √8 Faktoren.'),
    w('Quotient', 'G', 'Das Ergebnis einer Geteiltaufgabe. Auch √50 : √2 ist ein Quotient.'),
    w('Wurzelgesetz', 'M', 'Eine Regel zum Rechnen mit Wurzeln: √a · √b = √(a · b) und √a : √b = √(a : b).'),
  ],
  '9.1.6': [
    w('vereinfachen', 'F', 'Einen Term kürzer schreiben, ohne seinen Wert zu ändern.'),
    w('teilweise Wurzelziehen', 'G', 'Aus einem Teil des Radikanden die Wurzel ziehen: √50 = √(25 · 2) = 5√2.'),
    w('zusammenfassen', 'G', 'Gleiche Wurzeln zusammenzählen: 3√2 + 4√2 = 7√2.'),
    w('ausklammern', 'M', 'Einen gemeinsamen Faktor vor eine Klammer schreiben: 3√2 + 3√5 = 3(√2 + √5).'),
    w('wurzelfrei', 'E', 'Den Nenner wurzelfrei machen: den Bruch so erweitern, dass im Nenner keine Wurzel mehr steht.'),
  ],
  '9.1.7': [
    w('Kubikwurzel', 'F', 'Die Zahl, die dreimal mit sich selbst malgenommen die Zahl unter der Wurzel ergibt. ∛27 = 3, denn 3 · 3 · 3 = 27.'),
    w('Würfel', 'F', 'Ein Körper mit sechs gleich großen Quadraten als Flächen. Sein Volumen ist Kante mal Kante mal Kante.'),
    w('Kantenlänge', 'F', 'Wie lang eine Kante ist. Beim Würfel sind alle zwölf Kanten gleich lang.'),
    w('n-te Wurzel', 'G', 'Die Zahl, die n-mal mit sich selbst malgenommen die Zahl unter der Wurzel ergibt. ⁴√16 = 2, denn 2⁴ = 16.'),
    w('Wurzelexponent', 'M', 'Die kleine Zahl vor dem Wurzelzeichen. In ⁴√16 ist 4 der Wurzelexponent.'),
  ],
};

// Merkzettel je Lernziel (ADR 0056): eine Regel in höchstens zwei Sätzen und ein Beispiel. Jede Rechnung darin rechnet der Prüfer nach.
const merkzettel = {
  '9.1.1-P1': { regel: 'Eine Potenz ist ein Produkt aus gleichen Faktoren. Die Hochzahl sagt, wie oft die Basis als Faktor vorkommt.', beispiel: '2 · 2 · 2 · 2 = 2⁴\n2⁴ = 16\n5² = 25' },
  '9.1.1-P2': { regel: 'Ohne Klammer gehört die Hochzahl nur zur Zahl direkt davor. Eine negative Basis mit gerader Hochzahl gibt ein positives Ergebnis.', beispiel: '(−3)² = 9\n−3² = −9\n(−2)³ = −8' },
  '9.1.2-Z1': { regel: 'Bei 10ⁿ steht eine 1 mit n Nullen. In der wissenschaftlichen Schreibweise steht vor der Zehnerpotenz eine Zahl von 1 bis unter 10.', beispiel: '10⁵ = 100 000\n320 000 = 3,2 · 10⁵\n4 500 000 = 4,5 · 10⁶' },
  '9.1.2-Z2': { regel: 'Eine negative Hochzahl bei 10 heißt: so oft durch 10 teilen. Das Komma wandert um so viele Stellen nach links.', beispiel: '10⁻³ = 0,001\n0,0004 = 4 · 10⁻⁴\n1 mm = 10⁻³ m' },
  '9.1.3-W1': { regel: 'Die Quadratwurzel √a ist die positive Zahl, die mit sich selbst malgenommen a ergibt. Die Probe ist das Quadrieren.', beispiel: '√49 = 7, denn 7 · 7 = 49\n√144 = 12, denn 12² = 144' },
  '9.1.3-W2': { regel: 'Hat ein Quadrat den Flächeninhalt A, ist seine Seite √A lang. Auch aus Dezimalzahlen und Brüchen kannst du so die Wurzel ziehen.', beispiel: '√0,49 = 0,7, denn 0,7² = 0,49\n√(9⁄16) = 3⁄4' },
  '9.1.4-N1': { regel: 'Suche die Quadratzahlen direkt unter und über der Zahl. Die Wurzel liegt zwischen ihren Wurzeln.', beispiel: '16 < 20 < 25\n√16 = 4 und √25 = 5\n√20 liegt zwischen 4 und 5.' },
  '9.1.4-N2': { regel: 'Probiere Zehntel aus und quadriere sie. Die Wurzel liegt zwischen dem letzten Wert darunter und dem ersten darüber.', beispiel: '4,4² = 19,36\n4,5² = 20,25\n√20 ≈ 4,5' },
  '9.1.X1-H1': { regel: 'Beginne mit einem Rechteck mit dem Flächeninhalt a. Die neue Länge ist der Mittelwert aus Länge und Breite, die neue Breite ist a geteilt durch die neue Länge.', beispiel: 'a = 2, Länge 2, Breite 1\nneue Länge: (2 + 1) : 2 = 1,5\nneue Breite: 2 : 1,5 = 1,3̅\n√2 ≈ 1,41' },
  '9.1.X2-R1': { regel: 'Rationale Zahlen kannst du als Bruch schreiben, ihre Dezimalzahl bricht ab oder ist periodisch. Irrationale Zahlen wie √2 gehen nie zu Ende und wiederholen sich nicht.', beispiel: '0,75 = 3⁄4 ist rational.\n√9 = 3 ist rational.\n√2 ≈ 1,41421356 ist irrational.' },
  '9.1.5-Q1': { regel: 'Zwei Wurzeln darfst du unter eine Wurzel schreiben und dort malnehmen: √a · √b = √(a · b). Suche dann eine Quadratzahl.', beispiel: '√2 · √8 = √16 = 4\n√3 · √12 = √36 = 6' },
  '9.1.5-Q2': { regel: 'Zwei Wurzeln darfst du unter eine Wurzel schreiben und dort teilen: √a : √b = √(a : b). Aus einem Bruch ziehst du die Wurzel aus Zähler und Nenner.', beispiel: '√50 : √2 = √25 = 5\n√(4⁄9) = 2⁄3' },
  '9.1.6-V1': { regel: 'Zerlege den Radikanden in eine Quadratzahl mal eine Zahl. Ziehe die Wurzel aus der Quadratzahl und schreibe sie vor die Wurzel.', beispiel: '√50 = √(25 · 2) = 5√2\n√12 = √(4 · 3) = 2√3' },
  '9.1.6-V2': { regel: 'Nur gleiche Wurzeln kannst du zusammenfassen, so wie gleiche Variablen. Vereinfache dazu vorher jede Wurzel.', beispiel: '3√2 + 4√2 = 7√2\n√12 + √27 = 2√3 + 3√3 = 5√3' },
  '9.1.7-K1': { regel: 'Die Kubikwurzel ∛a ist die Zahl, die dreimal mit sich selbst malgenommen a ergibt. Beim Würfel mit dem Volumen V ist ∛V die Kantenlänge.', beispiel: '∛27 = 3, denn 3³ = 27\n∛1000 = 10' },
  '9.1.7-K2': { regel: 'Die n-te Wurzel ist die Zahl, die n-mal mit sich selbst malgenommen den Radikanden ergibt. Die Probe ist die Potenz mit der Hochzahl n.', beispiel: '⁴√16 = 2, denn 2⁴ = 16\n⁵√32 = 2, denn 2⁵ = 32' },
};

// Voraussetzungen (ADR 0017): Lernziele, auf denen ein Lernziel aufbaut. Sie dürfen in früheren Klassenstufen liegen (ADR 0037).
const voraussetzungen = {
  '9.1.1-P1': ['5.4.4-P1', '5.4.4-P2'],
  '9.1.1-P2': ['9.1.1-P1', '7.1.6-P2'],
  '9.1.2-Z1': ['9.1.1-P1', '5.2.2-B1'],
  '9.1.2-Z2': ['9.1.2-Z1', '6.5.2-S1'],
  '9.1.3-W1': ['9.1.1-P1'],
  '9.1.3-W2': ['9.1.3-W1', '5.8.3-R1'],
  '9.1.4-N1': ['9.1.3-W1', '6.4.2-V2'],
  '9.1.4-N2': ['9.1.4-N1', '6.4.3-R1'],
  '9.1.X1-H1': ['9.1.4-N1', '6.5.3-M2'],
  '9.1.X2-R1': ['9.1.3-W1', '6.4.5-U2'],
  '9.1.5-Q1': ['9.1.3-W1'],
  '9.1.5-Q2': ['9.1.5-Q1'],
  '9.1.6-V1': ['9.1.5-Q1'],
  '9.1.6-V2': ['9.1.6-V1', '8.1.1-A2'],
  '9.1.7-K1': ['9.1.1-P1', '6.6.4-V1'],
  '9.1.7-K2': ['9.1.7-K1'],
};

// Grundlage (ADR 0015): der Baustein, den die Förderstufe F übt. Er steht im Hinweis für die Lehrkraft.
const grundlagen = {
  '9.1.1-P1': 'Zu einem Bild aus Quadraten oder Würfeln das Produkt gleicher Faktoren als Potenz schreiben und mit natürlichen Zahlen ausrechnen',
  '9.1.1-P2': 'Zwei Potenzen mit kleinen natürlichen Zahlen ausrechnen und vergleichen, auch 2 · 3² und (2 · 3)²',
  '9.1.2-Z1': 'In der Stellenwerttafel die Nullen einer Stufenzahl zählen und als Hochzahl von 10 schreiben',
  '9.1.2-Z2': 'Am Lineal und in der Stellenwerttafel ablesen, wie oft durch 10 geteilt wird',
  '9.1.3-W1': 'Zum Flächeninhalt eines Quadrats aus Kästchen die Seitenlänge finden, mit der Quadratzahltafel bis 15²',
  '9.1.3-W2': 'Zu einem Quadrat mit gegebenem Flächeninhalt die Seitenlänge bestimmen und den Umfang ausrechnen',
  '9.1.4-N1': 'An der Leiter der Quadratzahlen ablesen, zwischen welchen zwei Quadratzahlen eine Zahl liegt',
  '9.1.4-N2': 'Zwei vorgegebene Zehntel quadrieren und entscheiden, welches näher an der Zahl liegt',
  '9.1.X1-H1': 'In einer Tabelle zu Rechtecken mit gleichem Flächeninhalt den Mittelwert von Länge und Breite ausrechnen',
  '9.1.X2-R1': 'Abbrechende und periodische Dezimalzahlen als Bruch erkennen und Quadratzahlen unter der Wurzel finden',
  '9.1.5-Q1': 'Zwei Wurzeln aus Quadratzahlen einzeln ziehen und malnehmen, dann mit der gemeinsamen Wurzel vergleichen',
  '9.1.5-Q2': 'Zwei Wurzeln aus Quadratzahlen einzeln ziehen und teilen, dann mit der gemeinsamen Wurzel vergleichen',
  '9.1.6-V1': 'Zu einer Zahl wie 50 aus der Quadratzahltafel die passende Quadratzahl als Faktor finden',
  '9.1.6-V2': 'Gleiche Wurzeln wie gleiche Gegenstände zählen: 3 Wurzeln aus 2 und 4 Wurzeln aus 2',
  '9.1.7-K1': 'Zum Volumen eines Würfels aus kleinen Würfeln die Kantenlänge finden, mit der Kubikzahltafel bis 5³',
  '9.1.7-K2': 'Die Verdopplung 2, 4, 8, 16, 32 als Potenzen von 2 schreiben und rückwärts lesen',
};

// Bildungsplan 2016, Standards der Klassen 7/8/9 (ADR 0044). Für Klasse 9 liegt keine Niveauübersicht der Lehrkraft vor (ADR 0078).
const bp = Object.fromEntries(Object.keys(voraussetzungen).map((id) => [id, '3.2.1 Zahl – Variable – Operation (Potenzen und Wurzeln), Nummer nicht geprüft']));

// IDs: Kapitel "9.1", Unterkapitel "9.1.3", Abstecher "9.1.X2", Lernziel "9.1.3-W2". Unterkapitel ohne feine Lernziele haben "9.2.1-L1".
export const kapitel = roh.map(([titel, unterkapitel], k) => {
  let extraNr = 0;
  return {
    id: `9.${k + 1}`,
    titel,
    unterkapitel: unterkapitel.map((u) => {
      const id = u.extra ? `9.${k + 1}.X${++extraNr}` : `9.${k + 1}.${u.nr}`;
      const paare = Array.isArray(u.lernziele) ? u.lernziele.map((text, i) => [`L${i + 1}`, text]) : Object.entries(u.lernziele);
      const lernziele = paare.map(([kurz, text]) => ({ id: `${id}-${kurz}`, text, ...(merkzettel[`${id}-${kurz}`] && { merkzettel: merkzettel[`${id}-${kurz}`] }), voraussetzungen: voraussetzungen[`${id}-${kurz}`] ?? [], ...(grundlagen[`${id}-${kurz}`] && { grundlage: grundlagen[`${id}-${kurz}`] }), ...(bp[`${id}-${kurz}`] && { bp: bp[`${id}-${kurz}`] }) }));
      return { id, titel: u.titel, extra: u.extra, ...(u.ab && { ab: u.ab }), ...(u.pflicht && { pflicht: u.pflicht }), lernziele, ...(heft[id] && { heft: heft[id] }), ...(wortspeicher[id] && { wortspeicher: wortspeicher[id] }) };
    }),
  };
});
