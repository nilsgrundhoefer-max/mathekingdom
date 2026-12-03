// Jahresplan Klasse 9 nach Schnittpunkt Mathematik 9, Differenzierende Ausgabe Baden-Württemberg (ISBN 978-3-12-744391-2).
// Quelle und Erläuterungen: docs/jahresplan-klasse-9.md und ADR 0078. Die „Ich kann“-Sätze folgen dem Kompetenzraster des Verlags (2019).
// Die Nummern der Unterkapitel stehen wie im Buch. EXTRA-Einheiten mit Mathe-Inhalt sind Abstecher für alle (`extra`), die am Computer entfallen.
// `pflicht`: Einheiten mit Sternchen sind für den Hauptschulabschluss nicht verbindlich. Sie haben Aufgaben auf allen Stufen und sind
// ab dieser Stufe Pflicht, darunter ein freiwilliger Abstecher (Pflicht-ab-Marke, ADR 0044). Ganze Kapitel mit Sternchen (2, 3 und 5)
// sind in jedem Unterkapitel Pflicht ab M.
// Gebaut sind Kapitel 1 (ADR 0078), Kapitel 2 (ADR 0079), Kapitel 3 (ADR 0080), Kapitel 4 (ADR 0081), Kapitel 5 (ADR 0082) und Kapitel 6 (ADR 0083). Die Kapitel 7 und 8 haben vorerst nur die „Ich kann“-Sätze des Kompetenzrasters.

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
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0079). Das ganze Kapitel trägt im Buch ein Sternchen: Pflicht ab M.
    uk(1, 'Rein quadratische Gleichungen', {
      R1: 'Ich kann rein quadratische Gleichungen lösen und weiß, wie viele Lösungen es gibt.',
      R2: 'Ich kann zu Flächen und Zahlenrätseln eine rein quadratische Gleichung aufstellen und lösen.',
    }, null, M),
    uk(2, 'Gemischt quadratische Gleichungen', {
      A1: 'Ich kann quadratische Gleichungen durch Ausklammern und mit dem Satz vom Nullprodukt lösen.',
      A2: 'Ich kann quadratische Gleichungen mit einer binomischen Formel und mit der quadratischen Ergänzung lösen.',
    }, null, M),
    uk(3, 'Lösungsformel', {
      L1: 'Ich kann quadratische Gleichungen mit der Lösungsformel lösen.',
      L2: 'Ich kann die Anzahl der Lösungen bestimmen und Textaufgaben mit der Lösungsformel lösen.',
    }, null, M),
    ex('Satz von Vieta', { V1: 'Ich kann mit dem Satz von Vieta Lösungen überprüfen und Gleichungen aufstellen.' }),
    uk(4, 'Bruchgleichungen', {
      B1: 'Ich kann Bruchgleichungen lösen, die auf eine quadratische Gleichung führen, und beachte, welche Zahlen nicht erlaubt sind.',
      B2: 'Ich kann Textaufgaben mit Bruchgleichungen lösen.',
    }, null, M),
    ex('Wurzelgleichungen', { W1: 'Ich kann Wurzelgleichungen durch Quadrieren lösen und die Lösungen mit der Probe prüfen.' }),
  ]],
  ['Ähnlichkeit', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0080). Das ganze Kapitel trägt im Buch ein Sternchen: Pflicht ab M.
    uk(1, 'Vergrößern. Verkleinern', {
      V1: 'Ich kann Figuren am Karogitter vergrößern und verkleinern und den Faktor dazu bestimmen.',
      V2: 'Ich kann beim Vergrößern und Verkleinern Längen und Flächeninhalte berechnen und mit dem Maßstab rechnen.',
    }, null, M),
    ex('Zentrische Streckung', { Z1: 'Ich kann Figuren von einem Zentrum aus strecken, den Faktor k bestimmen und mit negativen Faktoren umgehen.' }),
    uk(2, 'Ähnliche Figuren', {
      H1: 'Ich kann ähnliche Figuren erkennen und die Ähnlichkeit mit Winkeln und Seitenverhältnissen begründen.',
      H2: 'Ich kann fehlende Seitenlängen in ähnlichen Figuren berechnen.',
    }, null, M),
    uk(3, 'Ähnlichkeitssätze für Dreiecke', {
      D1: 'Ich kann mit den Ähnlichkeitssätzen entscheiden, ob zwei Dreiecke ähnlich sind.',
      D2: 'Ich kann Seiten in ähnlichen Dreiecken berechnen, auch in Sachaufgaben.',
    }, null, M),
    uk(4, 'Strahlensätze', {
      S1: 'Ich kann Strahlensatzfiguren erkennen und mit dem 1. Strahlensatz Strecken auf den Strahlen berechnen.',
      S2: 'Ich kann mit dem 2. Strahlensatz Strecken auf den Parallelen berechnen und Sachaufgaben lösen.',
    }, null, M),
  ]],
  ['Satz des Pythagoras', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0081). Das Kapitel hat kein Sternchen: Pflicht für alle Stufen, dazu drei Abstecher.
    uk(1, 'Satz des Pythagoras', {
      S1: 'Ich kann im rechtwinkligen Dreieck Katheten und Hypotenuse erkennen und den Satz des Pythagoras aufstellen.',
      S2: 'Ich kann die Quadrate über den Seiten berechnen und prüfen, ob ein Dreieck rechtwinklig ist.',
    }),
    ex('Den Satz des Pythagoras beweisen', { B1: 'Ich kann den Satz des Pythagoras an Figuren nachprüfen und einen Beweis nachvollziehen.' }),
    ex('Die Umkehrung des Satzes des Pythagoras', { U1: 'Ich kann mit der Umkehrung des Satzes des Pythagoras rechte Winkel herstellen und Dreiecke nach ihren Winkeln einordnen.' }),
    uk(2, 'Länge von Hypotenuse und Kathete berechnen', {
      L1: 'Ich kann mit dem Satz des Pythagoras die Hypotenuse und eine Kathete berechnen.',
      L2: 'Ich kann Entfernungen im Koordinatensystem und in Sachaufgaben mit dem Satz des Pythagoras bestimmen.',
    }),
    uk(3, 'Der Satz des Pythagoras in ebenen Figuren', {
      P1: 'Ich kann Diagonalen und Höhen in Rechtecken, Quadraten und Dreiecken berechnen.',
      P2: 'Ich kann Umfang und Flächeninhalt von Figuren berechnen, in denen eine Strecke fehlt, auch in Sachaufgaben.',
    }),
    uk(4, 'Der Satz des Pythagoras in Körpern', {
      K1: 'Ich kann Diagonalen in Würfeln und Quadern berechnen.',
      K2: 'Ich kann Strecken in Pyramiden berechnen und Sachaufgaben zu Körpern lösen.',
    }),
    ex('Formeln mit dem Satz des Pythagoras aufstellen', { V1: 'Ich kann Formeln für Diagonalen und Höhen nutzen und Strecken in Abhängigkeit von einer Variablen angeben.' }),
  ]],
  ['Quadratische Funktionen', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0082). Das ganze Kapitel hat ein Sternchen: Pflicht ab M, Aufgaben auf allen Stufen.
    // Die Kürzel meiden F, G, M und E. Die Normalform heißt wie in den Kopiervorlagen y = x² + px + q (im Buch y = x² + bx + c).
    uk(1, 'Die quadratische Funktion y = x² + c', {
      P1: 'Ich kann die Normalparabel und Parabeln mit y = x² + c zeichnen und Funktionsgleichungen zuordnen.',
      P2: 'Ich kann mit der Punktprobe prüfen, ob ein Punkt auf einer Parabel liegt, und fehlende Koordinaten berechnen.',
    }, null, M),
    uk(2, 'Die quadratische Funktion y = ax² + c', {
      A1: 'Ich kann beschreiben, wie a die Normalparabel streckt, staucht oder nach unten öffnet, und Parabeln zuordnen.',
      A2: 'Ich kann die Punktprobe bei y = ax² + c anwenden und a aus einem Punkt bestimmen.',
    }, null, M),
    uk(3, 'Die Scheitelform y = (x − d)² + e', {
      S1: 'Ich kann den Scheitelpunkt aus der Scheitelform ablesen und die Parabel zeichnen.',
      S2: 'Ich kann die Scheitelform aus dem Schaubild oder aus dem Scheitelpunkt aufstellen.',
    }, null, M),
    uk(4, 'Die Normalform y = x² + px + q', {
      N1: 'Ich kann die Normalform in die Scheitelform umwandeln und so den Scheitelpunkt bestimmen.',
      N2: 'Ich kann die Normalform aus der Scheitelform oder aus Punkten aufstellen.',
    }, null, M),
    ex('Die allgemeine quadratische Funktion y = a(x − d)² + e', { V1: 'Ich kann bei y = a(x − d)² + e Scheitelpunkt und Form ablesen, die Parabel zeichnen und a aus einem Punkt bestimmen.' }),
    uk(5, 'Nullstellen', {
      Z1: 'Ich kann die Nullstellen einer Parabel ablesen und berechnen.',
      Z2: 'Ich kann die Anzahl der Nullstellen bestimmen und aus den Nullstellen die Funktionsgleichung aufstellen.',
    }, null, M),
    uk(6, 'Schnittpunkte', {
      K1: 'Ich kann die Schnittpunkte einer Parabel mit einer Geraden bestimmen.',
      K2: 'Ich kann die Schnittpunkte zweier Parabeln bestimmen.',
    }, null, M),
    uk(7, 'Modellieren', {
      D1: 'Ich kann zu einer Sachsituation eine Parabelgleichung aufstellen.',
      D2: 'Ich kann mit einer Parabel als Modell Höhen, Weiten und größte Werte bestimmen und das Modell beurteilen.',
    }, null, M),
  ]],
  ['Kreis', [
    // Feinere Lernziele (Fragerunde mit Nils, 2026-12-03, ADR 0083). 6.3 trägt im Buch ein Sternchen: Pflicht ab M.
    // Die Kürzel meiden F, G, M und E.
    uk(1, 'Kreisumfang', {
      U1: 'Ich kann den Umfang eines Kreises aus dem Radius oder dem Durchmesser berechnen.',
      U2: 'Ich kann aus dem Umfang den Durchmesser und den Radius berechnen und Aufgaben zu Rädern und Umdrehungen lösen.',
    }),
    uk(2, 'Kreisfläche', {
      K1: 'Ich kann den Flächeninhalt eines Kreises berechnen.',
      K2: 'Ich kann aus dem Flächeninhalt den Radius berechnen und den Flächeninhalt von Kreisringen bestimmen.',
    }),
    ex('Wir nähern uns π', { N1: 'Ich kann die Kreiszahl π näherungsweise bestimmen und kenne historische Bestimmungsverfahren.' }),
    uk(3, 'Kreisausschnitt', {
      B1: 'Ich kann die Länge eines Kreisbogens berechnen.',
      B2: 'Ich kann den Flächeninhalt eines Kreisausschnitts berechnen und fehlende Größen bestimmen.',
    }, null, M),
    uk(4, 'Zusammengesetzte Figuren', {
      Z1: 'Ich kann den Umfang von Figuren mit Kreisteilen bestimmen.',
      Z2: 'Ich kann den Flächeninhalt von Figuren mit Kreisteilen durch Zerlegen und Ergänzen bestimmen und Anwendungsaufgaben lösen.',
    }),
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
  '9.2.1': 'Bringe zuerst x² allein auf eine Seite. Schreibe dann beide Lösungen auf: x₁ und x₂.',
  '9.2.2': 'Schreibe die Gleichung so, dass rechts 0 steht. Klammere x aus und setze jeden Faktor einzeln gleich 0.',
  '9.2.3': 'Schreibe p und q mit ihren Vorzeichen neben die Gleichung. Setze sie dann Schritt für Schritt in die Lösungsformel ein.',
  '9.2.X1': 'Schreibe die Summe und das Produkt der beiden Lösungen auf. Vergleiche sie mit den Zahlen in der Gleichung.',
  '9.2.4': 'Schreibe zuerst auf, welche Zahlen x nicht sein darf. Vergleiche deine Lösungen am Ende damit.',
  '9.2.X2': 'Schreibe zu jeder Lösung die Probe in die Ausgangsgleichung dazu. Nur was dort stimmt, ist eine Lösung.',
  '9.3.1': 'Schreibe zu jeder Länge die Rechnung mit dem Faktor dazu: alte Länge · k = neue Länge.',
  '9.3.X1': 'Zeichne von Z aus einen Strahl durch jede Ecke. Miss die Strecke von Z bis zur Ecke und nimm sie mal k.',
  '9.3.2': 'Schreibe die entsprechenden Seiten nebeneinander und teile jeweils die Seite der großen Figur durch die Seite der kleinen.',
  '9.3.3': 'Markiere gleich große Winkel in beiden Dreiecken mit derselben Farbe. Schreibe dann die entsprechenden Ecken nebeneinander: A gehört zu A′.',
  '9.3.4': 'Zeichne die beiden Strahlen in zwei Farben nach. Schreibe die Verhältnisgleichung zuerst mit Buchstaben auf, dann mit Zahlen.',  '9.4.1': 'Skizziere das Dreieck und markiere den rechten Winkel. Färbe die Hypotenuse und schreibe den Satz mit den Namen der Seiten auf.',
  '9.4.X1': 'Zeichne die Figur auf Karopapier und schneide die Teile aus. Lege sie um und schreibe auf, welche Flächen gleich groß sind.',
  '9.4.X2': 'Schreibe die drei Seitenlängen der Größe nach auf. Vergleiche das Quadrat der längsten Seite mit der Summe der beiden anderen Quadrate.',
  '9.4.2': 'Schreibe zuerst die Gleichung mit Buchstaben auf, setze dann die Zahlen ein. Ziehe die Wurzel erst im letzten Schritt.',
  '9.4.3': 'Skizziere die Figur und zeichne das rechtwinklige Hilfsdreieck farbig ein. Beschrifte seine drei Seiten.',
  '9.4.4': 'Zeichne das Hilfsdreieck aus dem Körper noch einmal einzeln und flach ins Heft. Trage die bekannten Längen ein.',
  '9.4.X3': 'Skizziere die Figur und trage die Variable an jeder Strecke ein. Schreibe jeden Umformungsschritt in eine eigene Zeile.',
  '9.5.1': 'Lege zuerst eine Wertetabelle von x = −3 bis x = 3 an. Trage die Punkte ein und verbinde sie mit einem runden Bogen, nie mit einer Spitze.',
  '9.5.2': 'Schreibe in die Wertetabelle eine Zeile für x² und eine für a · x². So siehst du, wie a jeden Wert verändert.',
  '9.5.3': 'Schreibe den Scheitelpunkt neben die Gleichung, bevor du zeichnest. Achte auf das Vorzeichen: Aus (x − 2)² wird d = 2, aus (x + 2)² wird d = −2.',
  '9.5.4': 'Schreibe die quadratische Ergänzung in drei Zeilen: ergänzen und abziehen, Klammer bilden, zusammenfassen.',
  '9.5.X1': 'Lies zuerst den Scheitelpunkt ab. Gehe dann vom Scheitel aus 1 nach rechts und a nach oben oder unten.',
  '9.5.5': 'Setze y = 0 und schreibe die Gleichung in Normalform. Schreibe p und q mit Vorzeichen daneben, bevor du die Lösungsformel nutzt.',
  '9.5.6': 'Setze die beiden rechten Seiten gleich und bringe alles auf eine Seite. Setze jede Lösung für x in eine der Gleichungen ein, um y zu bekommen.',
  '9.5.7': 'Zeichne eine Skizze mit Koordinatensystem und schreibe jeden bekannten Punkt mit Koordinaten dazu. Prüfe am Ende, ob das Ergebnis zur Wirklichkeit passt.',
  '9.6.1': 'Schreibe zuerst auf, ob der Radius oder der Durchmesser gegeben ist. Schreibe dann die Formel mit Buchstaben und setze erst danach die Zahlen ein.',
  '9.6.2': 'Skizziere den Kreis und trage den Radius ein. Rechne zuerst r² aus und nimm das Ergebnis dann mit π mal.',
  '9.6.X1': 'Lege eine Tabelle an mit den Spalten Gegenstand, Umfang, Durchmesser und Umfang : Durchmesser. Miss mit Faden und Lineal.',
  '9.6.3': 'Schreibe zuerst den Anteil auf: Mittelpunktswinkel durch 360°. Rechne dann den ganzen Kreis aus und nimm ihn mit dem Anteil mal.',
  '9.6.4': 'Skizziere die Figur und zerlege sie mit gestrichelten Linien. Gib jedem Teil eine Nummer und rechne jedes Teil in einer eigenen Zeile.',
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
  // Kapitel 2 (ADR 0079): „Satz vom Nullprodukt“ ab G, „Diskriminante“, „Normalform“, „Definitionsmenge“ und „Scheinlösung“ ab M, „reell“ nur auf E.
  '9.2.1': [
    w('quadratische Gleichung', 'F', 'Eine Gleichung, in der die Variable hoch 2 vorkommt, zum Beispiel x² = 49.'),
    w('Lösung', 'F', 'Eine Zahl, für die die Gleichung stimmt. Für x² = 49 sind das 7 und −7.'),
    w('Gegenzahl', 'F', 'Die Zahl mit dem anderen Vorzeichen. Die Gegenzahl von 7 ist −7.'),
    w('rein quadratisch', 'G', 'In der Gleichung kommt x nur als x² vor, zum Beispiel 2x² − 18 = 0.'),
    w('Probe', 'G', 'Du setzt deine Lösung in die Gleichung ein und prüfst, ob beide Seiten gleich sind.'),
    w('Betrag', 'M', 'Der Abstand einer Zahl von 0. Die Zahlen 7 und −7 haben beide den Betrag 7.'),
  ],
  '9.2.2': [
    w('Produkt', 'F', 'Das Ergebnis einer Malaufgabe. Auch x · (x − 5) ist ein Produkt.'),
    w('Faktor', 'F', 'Eine Zahl oder Klammer, mit der malgenommen wird. In x · (x − 5) sind x und (x − 5) Faktoren.'),
    w('Satz vom Nullprodukt', 'G', 'Ein Produkt ist genau dann 0, wenn mindestens ein Faktor 0 ist.'),
    w('ausklammern', 'G', 'Einen gemeinsamen Faktor vor eine Klammer schreiben: x² + 5x = x · (x + 5).'),
    w('gemischt quadratisch', 'G', 'In der Gleichung kommen x² und x vor, zum Beispiel x² + 5x = 0.'),
    w('quadratische Ergänzung', 'M', 'Die Zahl, die eine Summe zu einem Binom ergänzt: Aus x² + 6x wird mit + 9 das Binom (x + 3)².'),
    w('Binom', 'M', 'Eine Klammer mit zwei Gliedern hoch 2, zum Beispiel (x + 3)².'),
  ],
  '9.2.3': [
    w('Lösungsformel', 'F', 'Eine Formel, die aus den Zahlen der Gleichung die Lösungen berechnet.'),
    w('einsetzen', 'F', 'Für einen Buchstaben eine Zahl schreiben und dann ausrechnen.'),
    w('Vorzeichen', 'G', 'Das Plus oder Minus vor einer Zahl. Bei x² − 6x + 8 = 0 ist p = −6.'),
    w('Normalform', 'M', 'Die Form x² + px + q = 0: Vor x² steht nur die 1, und rechts steht 0.'),
    w('Diskriminante', 'M', 'Die Zahl unter der Wurzel in der Lösungsformel. Sie zeigt, wie viele Lösungen es gibt.'),
  ],
  '9.2.X1': [
    w('Summe', 'F', 'Das Ergebnis einer Plusaufgabe.'),
    w('Zahlenpaar', 'F', 'Zwei Zahlen, die zusammengehören.'),
    w('Satz von Vieta', 'G', 'Für x² + px + q = 0 gilt: Die Lösungen haben die Summe −p und das Produkt q.'),
    w('Linearfaktor', 'M', 'Eine Klammer wie (x − 3). Aus den Lösungen 3 und 5 wird (x − 3) · (x − 5) = 0.'),
  ],
  '9.2.4': [
    w('Bruchgleichung', 'F', 'Eine Gleichung, in der x unter einem Bruchstrich steht.'),
    w('Nenner', 'F', 'Die Zahl oder der Term unter dem Bruchstrich. Der Nenner darf nie 0 sein.'),
    w('Hauptnenner', 'G', 'Ein gemeinsamer Nenner für alle Brüche der Gleichung.'),
    w('Kehrwert', 'G', 'Zähler und Nenner tauschen die Plätze. Der Kehrwert von 4 ist 1⁄4.'),
    w('Definitionsmenge', 'M', 'Alle Zahlen, die du für x einsetzen darfst. Zahlen, für die ein Nenner 0 wird, gehören nicht dazu.'),
    w('reell', 'E', 'Reelle Zahlen sind alle rationalen und irrationalen Zahlen zusammen. Das Zeichen dafür ist ℝ.'),
  ],
  '9.2.X2': [
    w('Wurzelgleichung', 'F', 'Eine Gleichung, in der x unter einer Wurzel steht, zum Beispiel √x = 5.'),
    w('quadrieren', 'F', 'Mit sich selbst malnehmen, also hoch 2 rechnen.'),
    w('Radikand', 'G', 'Der Term unter dem Wurzelzeichen. In √(x + 3) ist x + 3 der Radikand.'),
    w('Scheinlösung', 'M', 'Eine Zahl, die nach dem Quadrieren herauskommt, aber die Ausgangsgleichung nicht löst.'),
  ],
  // Kapitel 3 (ADR 0080): „Ähnlichkeitsfaktor“, „Streckzentrum“, „Streckfaktor“, „zentrische Streckung“, „Ähnlichkeitssatz“ und „Strahlensatz“ ab M,
  // „Umkehrung“ nur auf E. Auf F und G heißt es „Faktor k“, „Zentrum Z“ und „Punkt S“.
  '9.3.1': [
    w('vergrößern', 'F', 'Eine Figur größer zeichnen. Jede Länge wird mit derselben Zahl malgenommen, die Form bleibt gleich.'),
    w('verkleinern', 'F', 'Eine Figur kleiner zeichnen. Jede Länge wird mit derselben Zahl kleiner als 1 malgenommen.'),
    w('Faktor', 'F', 'Die Zahl, mit der jede Länge malgenommen wird. Beim Faktor 2 wird jede Strecke doppelt so lang.'),
    w('Maßstab', 'F', 'Das Verhältnis von Bild und Wirklichkeit. 1 : 100 heißt: 1 cm im Bild sind 100 cm in Wirklichkeit.'),
    w('Originalfigur', 'G', 'Die Figur, mit der du anfängst.'),
    w('Bildfigur', 'G', 'Die Figur, die beim Vergrößern oder Verkleinern entsteht.'),
    w('Ähnlichkeitsfaktor', 'M', 'Der Faktor k, mit dem jede Länge der Originalfigur malgenommen wird.'),
  ],
  '9.3.X1': [
    w('Zentrum', 'F', 'Der feste Punkt Z. Von ihm aus gehen die Strahlen durch die Ecken der Figur.'),
    w('Strahl', 'F', 'Eine Linie, die in einem Punkt beginnt und in eine Richtung ohne Ende weitergeht.'),
    w('Bildpunkt', 'G', 'Der Punkt, der aus einer Ecke entsteht. Zu A gehört der Bildpunkt A′.'),
    w('Streckzentrum', 'M', 'Der Punkt Z, von dem aus gestreckt wird.'),
    w('Streckfaktor', 'M', 'Der Faktor k der Streckung. Ist k negativ, liegt der Bildpunkt auf der anderen Seite von Z.'),
    w('zentrische Streckung', 'M', 'Eine Abbildung, bei der jeder Punkt von Z aus k-mal so weit weg rückt.'),
  ],
  '9.3.2': [
    w('ähnlich', 'F', 'Zwei Figuren sind ähnlich, wenn die eine eine Vergrößerung oder Verkleinerung der anderen ist.'),
    w('Verhältnis', 'F', 'Ein Vergleich durch Teilen. Das Verhältnis von 6 cm zu 3 cm ist 6 : 3 = 2.'),
    w('entsprechende Seiten', 'F', 'Seiten, die in beiden Figuren an derselben Stelle liegen. Sie gehören zusammen.'),
    w('Seitenverhältnis', 'G', 'Das Verhältnis von zwei Seiten einer Figur, zum Beispiel Länge : Breite.'),
    w('Ähnlichkeitsfaktor', 'M', 'Der Faktor k, mit dem jede Seite der einen Figur malgenommen wird.'),
  ],
  '9.3.3': [
    w('Dreieck', 'F', 'Eine Figur mit drei Ecken und drei Seiten.'),
    w('Winkel', 'F', 'Wie weit zwei Seiten an einer Ecke auseinandergehen. Er wird in Grad gemessen.'),
    w('Innenwinkel', 'G', 'Die drei Winkel im Dreieck. Zusammen sind sie 180° groß.'),
    w('Ähnlichkeitssatz', 'M', 'Eine Regel, mit der du an wenigen Angaben erkennst, dass zwei Dreiecke ähnlich sind.'),
  ],
  '9.3.4': [
    w('Strahlen', 'F', 'Zwei Linien, die im selben Punkt S beginnen und ohne Ende weitergehen.'),
    w('parallel', 'F', 'Zwei Geraden sind parallel, wenn sie überall gleich weit voneinander entfernt sind.'),
    w('Scheitel', 'G', 'Der Punkt S, in dem die beiden Strahlen beginnen.'),
    w('Abschnitt', 'G', 'Ein Stück einer Strecke zwischen zwei Punkten.'),
    w('Strahlensatz', 'M', 'Eine Regel für zwei Strahlen, die von zwei Parallelen geschnitten werden: Entsprechende Strecken stehen im selben Verhältnis.'),
    w('Umkehrung', 'E', 'Der Satz rückwärts: Stehen die Abschnitte im selben Verhältnis, sind die Geraden parallel.'),
  ],  // Kapitel 4 (ADR 0081): „Kathete“, „Hypotenuse“ und „Satz des Pythagoras“ auf allen Stufen. „Kathetenquadrat“, „Hypotenusenquadrat“,
  // „Umkehrung“, „pythagoreische Zahlen“ und „Raumdiagonale“ ab M. Auf F und G heißt es „Quadrat über der Seite“.
  '9.4.1': [
    w('rechtwinkliges Dreieck', 'F', 'Ein Dreieck mit einem rechten Winkel, also einem Winkel von 90°.'),
    w('Hypotenuse', 'F', 'Die längste Seite im rechtwinkligen Dreieck. Sie liegt dem rechten Winkel gegenüber.'),
    w('Kathete', 'F', 'Eine der beiden Seiten, die den rechten Winkel bilden. Jedes rechtwinklige Dreieck hat zwei Katheten.'),
    w('Satz des Pythagoras', 'F', 'Im rechtwinkligen Dreieck sind die Quadrate über den beiden Katheten zusammen so groß wie das Quadrat über der Hypotenuse.'),
    w('Quadrat über der Seite', 'F', 'Ein Quadrat, dessen Seite so lang ist wie die Dreiecksseite. Sein Flächeninhalt ist Seite mal Seite.'),
    w('beurteilen', 'G', 'Entscheiden, ob eine Aussage stimmt, und den Grund nennen.'),
    w('Kathetenquadrat', 'M', 'Das Quadrat über einer Kathete.'),
    w('Hypotenusenquadrat', 'M', 'Das Quadrat über der Hypotenuse.'),
  ],
  '9.4.X1': [
    w('Beweis', 'F', 'Eine Begründung, die zeigt, dass ein Satz immer stimmt und nicht nur bei einem Beispiel.'),
    w('zerlegen', 'F', 'Eine Fläche in Teile schneiden. Zusammen sind die Teile so groß wie die ganze Fläche.'),
    w('Flächeninhalt', 'F', 'Wie viel Platz eine Fläche hat. Am Karogitter zählst du die Kästchen.'),
    w('übrig bleiben', 'G', 'Was von einer Fläche noch da ist, wenn du Teile wegnimmst.'),
    w('Ergänzungsbeweis', 'M', 'Ein Beweis, bei dem Flächen zu einer größeren Figur ergänzt und dann verglichen werden.'),
    w('binomische Formel', 'E', '(a + b)² = a² + 2ab + b².'),
  ],
  '9.4.X2': [
    w('Knotenschnur', 'F', 'Eine Schnur mit Knoten in gleichen Abständen. Mit 12 Abständen lässt sich ein Dreieck mit 3, 4 und 5 Abständen spannen.'),
    w('rechter Winkel', 'F', 'Ein Winkel von 90°, wie an der Ecke eines Blattes.'),
    w('längste Seite', 'G', 'Die Seite mit der größten Länge. Nur sie kann die Hypotenuse sein.'),
    w('spitzwinklig', 'M', 'Ein Dreieck, in dem alle Winkel kleiner als 90° sind.'),
    w('stumpfwinklig', 'M', 'Ein Dreieck mit einem Winkel größer als 90°.'),
    w('Umkehrung', 'M', 'Der Satz rückwärts: Gilt a² + b² = c², dann ist das Dreieck rechtwinklig.'),
    w('pythagoreisch', 'M', 'Drei natürliche Zahlen heißen pythagoreische Zahlen, wenn a² + b² = c² gilt. Ein Beispiel ist 3, 4 und 5.'),
  ],
  '9.4.2': [
    w('Hypotenuse', 'F', 'Die längste Seite im rechtwinkligen Dreieck. Sie liegt dem rechten Winkel gegenüber.'),
    w('Kathete', 'F', 'Eine der beiden Seiten, die den rechten Winkel bilden.'),
    w('Wurzel ziehen', 'F', 'Die Zahl suchen, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt: √25 = 5.'),
    w('Entfernung', 'F', 'Die Länge der geraden Strecke zwischen zwei Punkten.'),
    w('Koordinatensystem', 'F', 'Zwei Zahlengeraden, die im Nullpunkt senkrecht aufeinander stehen. Jeder Punkt hat zwei Koordinaten.'),
    w('Hilfsdreieck', 'F', 'Ein rechtwinkliges Dreieck, das in eine Figur eingezeichnet wird, um den Satz des Pythagoras zu nutzen.'),
    w('Unterschied', 'G', 'Wie weit zwei Zahlen auseinanderliegen: die größere Zahl minus die kleinere.'),
    w('gerundet', 'M', 'Durch eine einfachere Zahl in der Nähe ersetzt, zum Beispiel 6,403 durch 6,4.'),
  ],
  '9.4.3': [
    w('Diagonale', 'F', 'Eine Strecke zwischen zwei Ecken, die nicht nebeneinander liegen.'),
    w('Höhe', 'F', 'Eine Strecke, die von einer Ecke senkrecht zur gegenüberliegenden Seite führt.'),
    w('gleichschenklig', 'G', 'Ein Dreieck mit zwei gleich langen Seiten. Die Höhe halbiert die dritte Seite.'),
    w('gleichseitig', 'G', 'Ein Dreieck mit drei gleich langen Seiten.'),
    w('Raute', 'M', 'Ein Viereck mit vier gleich langen Seiten. Die Diagonalen halbieren sich und stehen senkrecht aufeinander.'),
    w('Trapez', 'M', 'Ein Viereck mit zwei parallelen Seiten.'),
  ],
  '9.4.4': [
    w('Quader', 'F', 'Ein Körper mit sechs Rechtecken als Flächen, wie ein Schuhkarton.'),
    w('Flächendiagonale', 'F', 'Eine Diagonale in einer Fläche des Körpers.'),
    w('Kante', 'F', 'Eine Linie, an der zwei Flächen eines Körpers zusammenstoßen.'),
    w('Pyramide', 'F', 'Ein Körper mit einem Vieleck als Grundfläche und Dreiecken als Seitenflächen, die sich in der Spitze treffen.'),
    w('Grundkante', 'G', 'Eine Kante der Grundfläche.'),
    w('Raumdiagonale', 'M', 'Eine Strecke quer durch den Körper, von einer Ecke zur gegenüberliegenden Ecke.'),
    w('Seitenhöhe', 'M', 'Die Höhe einer Seitenfläche der Pyramide, von der Spitze senkrecht zur Grundkante.'),
    w('Seitenkante', 'E', 'Eine Kante der Pyramide, die von einer Ecke der Grundfläche zur Spitze führt.'),
  ],
  '9.4.X3': [
    w('Formel', 'F', 'Eine Rechenvorschrift mit Buchstaben. Für die Buchstaben setzt du Zahlen ein.'),
    w('einsetzen', 'F', 'Einen Buchstaben durch eine Zahl ersetzen.'),
    w('Diagonale', 'G', 'Eine Strecke zwischen zwei Ecken, die nicht nebeneinander liegen.'),
    w('Variable', 'M', 'Ein Buchstabe, der für eine Zahl steht.'),
    w('in Abhängigkeit von e', 'E', 'Das Ergebnis ist ein Term mit e und keine Zahl, zum Beispiel 3e oder e√2.'),
  ],
  // Kapitel 5 (ADR 0082): „Parabel“, „Normalparabel“, „Scheitelpunkt“ und „Nullstelle“ auf allen Stufen. „nach oben/unten geöffnet“,
  // „gestreckt“, „gestaucht“ und „Symmetrieachse“ ab G. „Scheitelform“, „Normalform“, „quadratische Ergänzung“ und „Schnittpunkt“ ab M;
  // auf F und G heißt der Schnittpunkt „Kreuzung“.
  '9.5.1': [
    w('Parabel', 'F', 'Das Schaubild einer quadratischen Funktion. Es ist ein runder Bogen ohne Spitze.'),
    w('Normalparabel', 'F', 'Die Parabel zu y = x². Ihr tiefster Punkt ist der Nullpunkt.'),
    w('Scheitelpunkt', 'F', 'Der tiefste Punkt einer Parabel, die nach oben geöffnet ist, oder ihr höchster Punkt, wenn sie nach unten geöffnet ist. Kurz: Scheitel.'),
    w('Wertetabelle', 'F', 'Eine Tabelle mit x-Werten in der oberen Zeile und den passenden y-Werten darunter.'),
    w('verschoben', 'G', 'An eine andere Stelle gerückt, ohne die Form zu ändern. y = x² + 3 ist die Normalparabel, 3 nach oben verschoben.'),
    w('Symmetrieachse', 'G', 'Die senkrechte Gerade durch den Scheitelpunkt. Links und rechts davon sieht die Parabel gleich aus.'),
    w('Punktprobe', 'M', 'Du setzt die Koordinaten eines Punkts in die Gleichung ein. Stimmt die Gleichung, liegt der Punkt auf der Parabel.'),
  ],
  '9.5.2': [
    w('enger', 'F', 'Eine Parabel ist enger als die Normalparabel, wenn sie schneller steigt.'),
    w('weiter', 'F', 'Eine Parabel ist weiter als die Normalparabel, wenn sie langsamer steigt.'),
    w('nach oben geöffnet', 'G', 'Die Parabel hat unten einen Scheitel und geht links und rechts nach oben. Das ist so, wenn a positiv ist.'),
    w('nach unten geöffnet', 'G', 'Die Parabel hat oben einen Scheitel und geht links und rechts nach unten. Das ist so, wenn a negativ ist.'),
    w('gestreckt', 'G', 'Enger als die Normalparabel. Das ist so, wenn a größer als 1 oder kleiner als −1 ist.'),
    w('gestaucht', 'G', 'Weiter als die Normalparabel. Das ist so, wenn a zwischen −1 und 1 liegt.'),
    w('Streckfaktor', 'M', 'Die Zahl a in y = ax² + c. Sie sagt, wie viel steiler oder flacher die Parabel ist als die Normalparabel.'),
  ],
  '9.5.3': [
    w('Scheitelpunkt', 'F', 'Der tiefste oder höchste Punkt einer Parabel.'),
    w('nach rechts verschoben', 'G', 'Bei y = (x − 2)² ist die Normalparabel 2 nach rechts gerückt.'),
    w('nach links verschoben', 'G', 'Bei y = (x + 2)² ist die Normalparabel 2 nach links gerückt.'),
    w('Scheitelform', 'M', 'Die Gleichung y = (x − d)² + e. Aus ihr liest du den Scheitelpunkt S(d|e) direkt ab.'),
  ],
  '9.5.4': [
    w('ausmultiplizieren', 'F', 'Eine Klammer auflösen: (x + 3)² = x² + 6x + 9.'),
    w('binomische Formel', 'G', '(x + a)² = x² + 2ax + a² und (x − a)² = x² − 2ax + a².'),
    w('Normalform', 'M', 'Die Gleichung y = x² + px + q. Vor x² steht 1, die Klammer ist aufgelöst.'),
    w('quadratische Ergänzung', 'M', 'Du ergänzt (p : 2)² und ziehst es gleich wieder ab. So entsteht eine binomische Formel und daraus die Scheitelform.'),
  ],
  '9.5.X1': [
    w('Scheitelpunkt', 'F', 'Der tiefste oder höchste Punkt einer Parabel.'),
    w('gestreckt', 'G', 'Enger als die Normalparabel.'),
    w('gestaucht', 'G', 'Weiter als die Normalparabel.'),
    w('Streckfaktor', 'M', 'Die Zahl a vor der Klammer. Sie sagt, wie steil die Parabel ist und ob sie nach oben oder unten geöffnet ist.'),
    w('ausklammern', 'E', 'Einen gemeinsamen Faktor vor eine Klammer schreiben: 2x² + 8x = 2(x² + 4x).'),
  ],
  '9.5.5': [
    w('Nullstelle', 'F', 'Eine Stelle x, an der die Parabel die x-Achse trifft. Dort ist y = 0.'),
    w('x-Achse', 'F', 'Die waagrechte Achse im Koordinatensystem.'),
    w('Wurzel ziehen', 'G', 'Die Zahl suchen, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt: √16 = 4, denn 4 · 4 = 16.'),
    w('Lösungsformel', 'M', 'Die Formel für die Lösungen von x² + px + q = 0.'),
    w('Diskriminante', 'M', 'Die Zahl unter der Wurzel in der Lösungsformel. Sie sagt, wie viele Nullstellen es gibt.'),
    w('berühren', 'M', 'Die Parabel trifft die x-Achse nur in einem Punkt, dem Scheitelpunkt, und geht nicht hindurch.'),
  ],
  '9.5.6': [
    w('Kreuzung', 'F', 'Ein Punkt, an dem sich zwei Linien treffen.'),
    w('gleichsetzen', 'G', 'Zwei Terme, die beide gleich y sind, miteinander gleich setzen.'),
    w('Schnittpunkt', 'M', 'Ein Punkt, an dem sich zwei Schaubilder treffen. Er liegt auf beiden.'),
    w('Berührpunkt', 'E', 'Ein Punkt, in dem eine Gerade eine Parabel nur berührt. Es gibt dann genau einen gemeinsamen Punkt.'),
  ],
  '9.5.7': [
    w('Bogen', 'F', 'Eine runde Form wie bei einer Brücke oder einem Tor.'),
    w('höchster Punkt', 'F', 'Der Scheitelpunkt einer nach unten geöffneten Parabel.'),
    w('Modell', 'G', 'Eine Gleichung, die eine Sache aus der Wirklichkeit ungefähr beschreibt.'),
    w('Spannweite', 'G', 'Die Breite eines Bogens am Boden, von Fuß zu Fuß.'),
    w('Wurfweite', 'M', 'Wie weit ein Ball fliegt. Sie ist die positive Nullstelle der Wurfbahn.'),
    w('Modellgrenzen', 'E', 'Wo das Modell nicht mehr zur Wirklichkeit passt, zum Beispiel unter dem Boden.'),
  ],
  // Kapitel 6 (ADR 0083): „Radius“, „Durchmesser“, „Umfang“, „Flächeninhalt“ und „Kreiszahl“ auf allen Stufen. „Kreisring“ und
  // „Mittelpunktswinkel“ ab G (auf F „Winkel am Mittelpunkt“). „Kreisausschnitt“ und „Kreisbogen“ braucht 6.3 auf allen Stufen.
  '9.6.1': [
    w('Radius', 'F', 'Die Strecke vom Mittelpunkt bis zur Kreislinie. Sie ist halb so lang wie der Durchmesser.'),
    w('Durchmesser', 'F', 'Die Strecke quer durch den Kreis, die durch den Mittelpunkt geht. Sie ist doppelt so lang wie der Radius.'),
    w('Umfang', 'F', 'Die Länge der Kreislinie einmal ganz herum.'),
    w('Kreiszahl', 'F', 'Die Zahl π (sprich: Pi). Sie ist ungefähr 3,14. Jeder Umfang ist π-mal so lang wie der Durchmesser.'),
    w('Umdrehung', 'G', 'Ein Rad dreht sich einmal ganz herum. Dabei rollt es genau seinen Umfang weit.'),
    w('gerundet', 'M', 'Durch eine einfachere Zahl in der Nähe ersetzt, zum Beispiel 31,416 durch 31,4.'),
    w('umstellen', 'M', 'Eine Formel so umformen, dass die gesuchte Größe allein auf einer Seite steht.'),
  ],
  '9.6.2': [
    w('Flächeninhalt', 'F', 'Wie viel Platz eine Fläche hat. Beim Kreis ist das die Fläche innerhalb der Kreislinie.'),
    w('Radius', 'F', 'Die Strecke vom Mittelpunkt bis zur Kreislinie.'),
    w('Quadrat', 'F', 'Eine Zahl mal sich selbst: r² heißt r · r.'),
    w('Kreisring', 'G', 'Die Fläche zwischen zwei Kreisen mit demselben Mittelpunkt, wie eine Unterlegscheibe.'),
    w('Wurzel ziehen', 'G', 'Die Zahl suchen, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt: √25 = 5.'),
    w('gerundet', 'M', 'Durch eine einfachere Zahl in der Nähe ersetzt, zum Beispiel 78,54 durch 78,5.'),
    w('Vielfaches von π', 'E', 'Ein genaues Ergebnis, in dem π stehen bleibt, zum Beispiel 25π cm².'),
  ],
  '9.6.X1': [
    w('Kreiszahl', 'F', 'Die Zahl π (sprich: Pi). Sie ist ungefähr 3,14.'),
    w('Verhältnis', 'F', 'Ein Vergleich durch Teilen. Das Verhältnis von Umfang zu Durchmesser ist bei jedem Kreis π.'),
    w('Näherungswert', 'G', 'Eine Zahl, die fast genau stimmt. 3,14 ist ein Näherungswert für π.'),
    w('Sechseck', 'G', 'Ein Vieleck mit sechs Ecken. Im regelmäßigen Sechseck sind alle Seiten gleich lang.'),
    w('einbeschrieben', 'M', 'Ein Vieleck liegt im Kreis, und alle seine Ecken liegen auf der Kreislinie.'),
    w('umbeschrieben', 'M', 'Ein Vieleck liegt um den Kreis, und jede seiner Seiten berührt die Kreislinie.'),
    w('irrational', 'M', 'Eine Zahl, die du nicht als Bruch schreiben kannst. Ihre Dezimalzahl hört nie auf und wiederholt sich nie, zum Beispiel π.'),
  ],
  '9.6.3': [
    w('Kreisausschnitt', 'F', 'Ein Teil der Kreisfläche zwischen zwei Radien und dem Bogen dazwischen, wie ein Stück Pizza.'),
    w('Kreisbogen', 'F', 'Ein Stück der Kreislinie.'),
    w('Anteil', 'F', 'Ein Teil vom Ganzen als Bruch. Ein Viertelkreis hat den Anteil 1⁄4 am ganzen Kreis.'),
    w('Halbkreis', 'F', 'Die Hälfte eines Kreises. Sein Winkel am Mittelpunkt ist 180° groß.'),
    w('Viertelkreis', 'F', 'Ein Viertel eines Kreises. Sein Winkel am Mittelpunkt ist ein rechter Winkel.'),
    w('Mittelpunktswinkel', 'G', 'Der Winkel am Mittelpunkt zwischen den beiden Radien eines Kreisausschnitts. Er heißt oft α.'),
    w('Bogenlänge', 'M', 'Die Länge eines Kreisbogens. Sie heißt oft b.'),
  ],
  '9.6.4': [
    w('zusammengesetzte Figur', 'F', 'Eine Figur, die aus mehreren einfachen Teilen besteht, zum Beispiel aus einem Rechteck und einem Halbkreis.'),
    w('Halbkreis', 'F', 'Die Hälfte eines Kreises.'),
    w('zerlegen', 'F', 'Eine Figur in einfache Teile aufteilen.'),
    w('Viertelkreis', 'F', 'Ein Viertel eines Kreises. Sein Winkel am Mittelpunkt ist ein rechter Winkel.'),
    w('Rand', 'F', 'Die Linie außen um eine Figur. Ihre Länge ist der Umfang.'),
    w('Kreisteil', 'G', 'Ein Halbkreis oder Viertelkreis als Teil einer zusammengesetzten Figur.'),
    w('Loch', 'G', 'Eine ausgeschnittene Fläche in einer Figur. Ihren Flächeninhalt ziehst du ab.'),
    w('Teilfläche', 'M', 'Eine der Flächen, in die eine Figur zerlegt wird.'),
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
  // Kapitel 2 (ADR 0079)
  '9.2.1-R1': { regel: 'Bringe x² allein auf eine Seite und ziehe die Wurzel. Ist die Zahl positiv, gibt es zwei Lösungen: die Wurzel und ihre Gegenzahl.', beispiel: 'x² = 49\nx₁ = 7 und x₂ = −7\nx² = −4 hat keine Lösung.' },
  '9.2.1-R2': { regel: 'Schreibe für die gesuchte Länge oder Zahl ein x und stelle die Gleichung auf. Prüfe am Ende, welche Lösung zur Frage passt.', beispiel: 'Quadrat mit 81 m²\nx² = 81\nx = 9, denn eine Länge ist positiv.' },
  '9.2.2-A1': { regel: 'Steht rechts 0, klammere x aus. Ein Produkt ist 0, wenn ein Faktor 0 ist.', beispiel: 'x² + 5x = 0\nx · (x + 5) = 0\nx₁ = 0 und x₂ = −5' },
  '9.2.2-A2': { regel: 'Steht links ein Binom, ziehe auf beiden Seiten die Wurzel und denke an beide Vorzeichen. Sonst ergänze zuerst zum Binom.', beispiel: '(x + 3)² = 16\nx + 3 = 4 oder x + 3 = −4\nx₁ = 1 und x₂ = −7' },
  '9.2.3-L1': { regel: 'Für x² + px + q = 0 gilt die Lösungsformel: x = −{p⁄2} ± √(({p⁄2})² − q). Lies p und q mit ihren Vorzeichen ab.', beispiel: 'x² − 6x + 8 = 0, p = −6, q = 8\n3² − 8 = 1 und √1 = 1\nx₁ = 3 + 1 = 4 und x₂ = 3 − 1 = 2' },
  '9.2.3-L2': { regel: 'Die Zahl unter der Wurzel entscheidet: positiv heißt zwei Lösungen, 0 heißt eine Lösung, negativ heißt keine Lösung.', beispiel: 'x² − 6x + 8 = 0: 9 − 8 = 1, zwei Lösungen\nx² − 6x + 9 = 0: 9 − 9 = 0, eine Lösung\nx² − 6x + 10 = 0: 9 − 10 = −1, keine Lösung' },
  '9.2.X1-V1': { regel: 'Für x² + px + q = 0 gilt der Satz von Vieta: Die Summe der Lösungen ist −p, ihr Produkt ist q.', beispiel: 'x² − 7x + 12 = 0\n3 + 4 = 7 und 3 · 4 = 12\nx₁ = 3 und x₂ = 4' },
  '9.2.4-B1': { regel: 'Notiere zuerst, für welche Zahlen ein Nenner 0 wird. Nimm dann beide Seiten mal den Nenner und löse die neue Gleichung.', beispiel: '{12⁄x} = x + 1, x darf nicht 0 sein\n12 = x² + x\nx₁ = 3 und x₂ = −4' },
  '9.2.4-B2': { regel: 'Lege fest, wofür x steht, und stelle die Bruchgleichung auf. Prüfe am Ende, welche Lösung zur Frage passt.', beispiel: '120 € für x Personen\nJede Person zahlt 120 € : x.\nEine Anzahl ist nie negativ.' },
  '9.2.X2-W1': { regel: 'Bringe die Wurzel allein auf eine Seite und quadriere beide Seiten. Mache immer die Probe in der Ausgangsgleichung.', beispiel: '√(x + 3) = 4\nx + 3 = 16, also x = 13\nProbe: √16 = 4' },
  // Kapitel 3 (ADR 0080)
  '9.3.1-V1': { regel: 'Beim Vergrößern und Verkleinern nimmst du jede Länge mit demselben Faktor k mal. Ist k größer als 1, wird die Figur größer, sonst kleiner.', beispiel: 'mal 2 vergrößert: 3 · 2 = 6\nmal 0,5 verkleinert: 4 · 0,5 = 2\nFaktor aus zwei Längen: 6 : 3 = 2' },
  '9.3.1-V2': { regel: 'Jede Länge wird mit k malgenommen, der Flächeninhalt mit k · k. Beim Maßstab 1 : 100 ist jede Länge in Wirklichkeit 100-mal so lang.', beispiel: 'Faktor 3: Länge 2 cm wird 6 cm.\nFläche: 3 · 3 = 9, also 9-mal so groß\nMaßstab 1 : 100: 4 cm auf dem Plan sind 400 cm in echt.' },
  '9.3.X1-Z1': { regel: 'Zeichne von Z aus einen Strahl durch jede Ecke. Der Bildpunkt ist k-mal so weit von Z entfernt, bei negativem k auf der anderen Seite von Z.', beispiel: 'Z bis A: 2 Kästchen, k = 3\nZ bis A′: 2 · 3 = 6 Kästchen\nk = −1: A′ liegt gegenüber.' },
  '9.3.2-H1': { regel: 'Ähnliche Figuren haben gleich große Winkel, und alle entsprechenden Seiten haben dasselbe Verhältnis. Gleiche Form allein reicht nicht.', beispiel: 'Rechteck 3 cm und 4 cm, Rechteck 6 cm und 8 cm\n6 : 3 = 2 und 8 : 4 = 2\nGleiches Verhältnis: ähnlich' },
  '9.3.2-H2': { regel: 'Bestimme k aus zwei entsprechenden Seiten. Nimm dann die bekannte Seite mal k oder teile durch k.', beispiel: 'k = 9 : 6 = 1,5\n4 · 1,5 = 6' },
  '9.3.3-D1': { regel: 'Zwei Dreiecke sind ähnlich, wenn sie in zwei Winkeln übereinstimmen. Auch drei Seiten oder zwei Seiten mit dem Winkel dazwischen im selben Verhältnis reichen.', beispiel: 'Dreieck 1: 40° und 70°\nDreieck 2: 40° und 70°\nZwei gleiche Winkel: ähnlich' },
  '9.3.3-D2': { regel: 'Ordne zuerst die Ecken zu: Gleich große Winkel gehören zusammen. Stelle dann eine Verhältnisgleichung mit entsprechenden Seiten auf.', beispiel: 'x : 6 = 10 : 4\nx = 6 · 10 : 4 = 15' },
  '9.3.4-S1': { regel: 'Werden zwei Strahlen von zwei Parallelen geschnitten, stehen die Strecken ab S auf dem einen Strahl im selben Verhältnis wie auf dem anderen.', beispiel: 'SA : SB = SC : SD\n2 : 6 = 3 : 9' },
  '9.3.4-S2': { regel: 'Die Strecken auf den Parallelen stehen im selben Verhältnis wie die Strecken ab S. Nimm immer die ganze Strecke ab S, nicht nur den Abschnitt.', beispiel: 'AC : BD = SA : SB\n4 : 10 = 2 : 5' },
  // Kapitel 4 (ADR 0081)
  '9.4.1-S1': { regel: 'Die Hypotenuse liegt dem rechten Winkel gegenüber und ist die längste Seite. Die beiden Katheten bilden den rechten Winkel.', beispiel: 'Rechter Winkel bei C\nKatheten a und b, Hypotenuse c\na² + b² = c²' },
  '9.4.1-S2': { regel: 'Die Quadrate über den Katheten sind zusammen so groß wie das Quadrat über der Hypotenuse. Gilt das für drei Seiten, ist das Dreieck rechtwinklig.', beispiel: '3² + 4² = 9 + 16 = 25\n5² = 25\nDas Dreieck mit 3, 4 und 5 ist rechtwinklig.' },
  '9.4.X1-B1': { regel: 'Ein Beweis zeigt, dass der Satz in jedem rechtwinkligen Dreieck gilt. Dazu werden Flächen zerlegt oder ergänzt und verglichen.', beispiel: 'Großes Quadrat mit der Seite a + b\n4 Dreiecke und das Quadrat c²\nOder: 4 Dreiecke, a² und b²' },
  '9.4.X2-U1': { regel: 'Gilt a² + b² = c², dann ist das Dreieck rechtwinklig. Ist c² größer, ist es stumpfwinklig, ist c² kleiner, ist es spitzwinklig.', beispiel: '6² + 8² = 36 + 64 = 100\n10² = 100\nrechtwinklig' },
  '9.4.2-L1': { regel: 'Hypotenuse gesucht: Addiere die Kathetenquadrate und ziehe die Wurzel. Kathete gesucht: Ziehe das Kathetenquadrat vom Hypotenusenquadrat ab und ziehe die Wurzel.', beispiel: 'c² = 6² + 8² = 100, also c = 10\na² = 13² − 12² = 25, also a = 5' },
  '9.4.2-L2': { regel: 'Zeichne zu zwei Punkten ein rechtwinkliges Hilfsdreieck. Seine Katheten sind die Unterschiede der x-Werte und der y-Werte.', beispiel: 'A(1|2) und B(4|6)\n4 − 1 = 3 und 6 − 2 = 4\n√(3² + 4²) = 5' },
  '9.4.3-P1': { regel: 'Die Diagonale teilt ein Rechteck in zwei rechtwinklige Dreiecke. Die Höhe im gleichschenkligen Dreieck halbiert die Grundseite.', beispiel: 'Rechteck 8 cm und 6 cm: d² = 8² + 6² = 100, d = 10\nSchenkel 5 cm, Grundseite 6 cm: h² = 5² − 3² = 16, h = 4' },
  '9.4.3-P2': { regel: 'Berechne zuerst die fehlende Strecke mit einem rechtwinkligen Hilfsdreieck. Rechne dann Umfang oder Flächeninhalt wie gewohnt.', beispiel: 'Katheten 3 cm und 4 cm: Hypotenuse 5 cm\nu = 3 + 4 + 5 = 12\nA = 3 · 4 : 2 = 6' },
  '9.4.4-K1': { regel: 'Die Flächendiagonale ist die Hypotenuse in einer Fläche. Für die Raumdiagonale rechnest du zweimal: erst die Diagonale im Boden, dann mit der Höhe.', beispiel: 'Quader 3 cm, 4 cm, 12 cm\nBoden: √(3² + 4²) = 5\nRaum: √(5² + 12²) = 13' },
  '9.4.4-K2': { regel: 'In der Pyramide bilden die Höhe, die halbe Grundkante und die Seitenhöhe ein rechtwinkliges Dreieck. Der rechte Winkel liegt in der Mitte der Grundfläche.', beispiel: 'Grundkante 6 cm, Höhe 4 cm\nhalbe Grundkante: 6 : 2 = 3\nSeitenhöhe: √(3² + 4²) = 5' },
  // Kapitel 5 (ADR 0082)
  '9.5.1-P1': { regel: 'Die Normalparabel y = x² hat ihren Scheitel im Nullpunkt. Bei y = x² + c ist sie um c nach oben verschoben, bei negativem c nach unten.', beispiel: 'y = x² + 2: Scheitel S(0|2)\ny = x² − 3: Scheitel S(0|−3)\nx = 2: 2² + 2 = 6' },
  '9.5.1-P2': { regel: 'Setze x und y des Punkts in die Gleichung ein. Stimmt die Gleichung, liegt der Punkt auf der Parabel.', beispiel: 'y = x² − 1, Punkt P(3|8)\n3² − 1 = 8\nP liegt auf der Parabel.' },
  '9.5.2-A1': { regel: 'Ist a negativ, ist die Parabel nach unten geöffnet. Ist a größer als 1 oder kleiner als −1, ist sie gestreckt, liegt a zwischen −1 und 1, ist sie gestaucht.', beispiel: 'y = 2x²: gestreckt, nach oben\ny = −0,5x²: gestaucht, nach unten' },
  '9.5.2-A2': { regel: 'Bei y = ax² + c setzt du x ein, rechnest x², nimmst mit a mal und addierst c. Ist a gesucht, setzt du einen Punkt ein und löst nach a auf.', beispiel: 'y = 2x² + 1, x = 3\n2 · 9 + 1 = 19\nP(2|12) auf y = ax²: 12 : 4 = 3, also a = 3' },
  '9.5.3-S1': { regel: 'Aus y = (x − d)² + e liest du den Scheitel S(d|e) ab. Achte auf das Vorzeichen: Minus in der Klammer heißt nach rechts.', beispiel: 'y = (x − 3)² + 1: S(3|1)\ny = (x + 2)² − 4: S(−2|−4)' },
  '9.5.3-S2': { regel: 'Lies den Scheitel S(d|e) ab und setze ihn in y = (x − d)² + e ein. Ein negatives d macht aus dem Minus ein Plus.', beispiel: 'S(2|−1): y = (x − 2)² − 1\nS(−3|4): y = (x + 3)² + 4' },
  '9.5.4-N1': { regel: 'Ergänze die Hälfte von p zum Quadrat und ziehe sie gleich wieder ab. Dann bildest du die Klammer und liest den Scheitel ab.', beispiel: 'y = x² − 6x + 5\ny = x² − 6x + 9 − 9 + 5\ny = (x − 3)² − 4, also S(3|−4)' },
  '9.5.4-N2': { regel: 'Aus der Scheitelform bekommst du die Normalform mit der binomischen Formel. Liegt ein Punkt auf der Parabel, setzt du ihn ein und rechnest q aus.', beispiel: 'y = (x + 2)² − 1\ny = x² + 4x + 4 − 1\ny = x² + 4x + 3' },
  '9.5.X1-V1': { regel: 'Bei y = a(x − d)² + e ist S(d|e) der Scheitel, a sagt, wie die Parabel geöffnet und gestreckt ist. Vom Scheitel aus gehst du 1 nach rechts und a nach oben.', beispiel: 'y = 2(x − 1)² + 3: S(1|3)\nx = 2: 2 · 1 + 3 = 5' },
  '9.5.5-Z1': { regel: 'An einer Nullstelle ist y = 0. Setze den Term gleich 0 und löse die quadratische Gleichung.', beispiel: 'y = x² − 4x + 3\nx² − 4x + 3 = 0\nx₁ = 3 und x₂ = 1' },
  '9.5.5-Z2': { regel: 'Liegt der Scheitel einer nach oben geöffneten Parabel unter der x-Achse, gibt es zwei Nullstellen, auf ihr eine, darüber keine. Aus den Nullstellen x₁ und x₂ wird y = (x − x₁)(x − x₂).', beispiel: 'S(1|−4): zwei Nullstellen\nS(1|0): eine Nullstelle\nS(1|2): keine Nullstelle' },
  '9.5.6-K1': { regel: 'Setze die Parabel und die Gerade gleich und löse die quadratische Gleichung. Die Lösungen sind die x-Werte, die y-Werte rechnest du mit der Geraden aus.', beispiel: 'x² = x + 2\nx² − x − 2 = 0\nx₁ = 2 und x₂ = −1\nS₁(2|4) und S₂(−1|1)' },
  '9.5.6-K2': { regel: 'Setze die beiden Parabeln gleich. Haben beide x², fällt x² weg und es bleibt eine lineare Gleichung.', beispiel: 'x² + 2 = x² − 2x + 4\n2x = 2, also x = 1\ny = 1² + 2 = 3, also S(1|3)' },
  '9.5.7-D1': { regel: 'Lege das Koordinatensystem so, dass der Scheitel auf der y-Achse liegt. Setze einen bekannten Punkt in y = ax² + e ein und rechne a aus.', beispiel: 'Bogen: Höhe 4 m, Breite 8 m\nS(0|4), Fuß bei (4|0)\n0 = a · 16 + 4, also a = −0,25' },
  '9.5.7-D2': { regel: 'Der Scheitel gibt die größte Höhe an, die Nullstellen geben die Weite. Prüfe, ob das Ergebnis zur Wirklichkeit passt.', beispiel: 'y = −0,5x² + 2x\nS(2|2): höchstens 2 m hoch\nNullstellen 0 und 4: 4 m weit' },
  '9.4.X3-V1': { regel: 'Für häufige Strecken gibt es Formeln: die Diagonale im Quadrat und die Höhe im gleichseitigen Dreieck. Mit einer Variablen rechnest du wie mit einer Zahl.', beispiel: 'Quadrat mit der Seite a: d = a · √2\nKatheten 3e und 4e: √(9 + 16) = 5, also 5e' },
  // Kapitel 6 (ADR 0083)
  '9.6.1-U1': { regel: 'Der Umfang ist π-mal so lang wie der Durchmesser: u = π · d. Mit dem Radius gilt u = 2 · π · r.', beispiel: 'd = 10 cm\nu = 3,14 · 10 cm = 31,4 cm\nr = 5 cm: u = 2 · 3,14 · 5 cm = 31,4 cm' },
  '9.6.1-U2': { regel: 'Aus dem Umfang bekommst du den Durchmesser, wenn du durch π teilst: d = u : π. Ein Rad rollt bei einer Umdrehung genau seinen Umfang weit.', beispiel: 'u = 62,8 cm\nd = 62,8 cm : 3,14 = 20 cm\nr = 20 cm : 2 = 10 cm' },
  '9.6.2-K1': { regel: 'Der Flächeninhalt eines Kreises ist A = π · r². Rechne zuerst r · r und nimm dann mit π mal.', beispiel: 'r = 10 cm\nr² = 100 cm²\nA = 3,14 · 100 cm² = 314 cm²' },
  '9.6.2-K2': { regel: 'Aus dem Flächeninhalt bekommst du den Radius: erst durch π teilen, dann die Wurzel ziehen. Beim Kreisring ziehst du den inneren Kreis vom äußeren ab.', beispiel: 'A = 314 cm²\nr² = 314 cm² : 3,14 = 100 cm²\nr = 10 cm' },
  '9.6.X1-N1': { regel: 'Bei jedem Kreis ist der Umfang geteilt durch den Durchmesser dieselbe Zahl: die Kreiszahl π ≈ 3,14. Mit Vielecken innen und außen lässt sich π eingrenzen.', beispiel: 'u = 44 cm, d = 14 cm\n44 : 14 ≈ 3,14' },
  '9.6.3-B1': { regel: 'Ein Kreisbogen ist ein Anteil vom Umfang. Der Anteil ist der Mittelpunktswinkel durch 360°: b = 2 · π · r · α : 360°.', beispiel: 'r = 10 cm, α = 90°\n90° : 360° = 1⁄4\nb = 62,8 cm : 4 = 15,7 cm' },
  '9.6.3-B2': { regel: 'Ein Kreisausschnitt ist ein Anteil von der Kreisfläche. Der Anteil ist der Mittelpunktswinkel durch 360°: Aₛ = π · r² · α : 360°.', beispiel: 'r = 10 cm, α = 90°\nA = 314 cm²\nAₛ = 314 cm² : 4 = 78,5 cm²' },
  '9.6.4-Z1': { regel: 'Der Umfang ist der Rand außen herum. Linien im Inneren der Figur zählen nicht mit.', beispiel: 'Rechteck 10 cm · 4 cm mit Halbkreis an der langen Seite\nHalbkreisbogen: 31,4 cm : 2 = 15,7 cm\nu = 10 cm + 4 cm + 4 cm + 15,7 cm = 33,7 cm' },
  '9.6.4-Z2': { regel: 'Zerlege die Figur in einfache Teile und addiere die Flächeninhalte. Ein Loch oder einen Ausschnitt ziehst du ab.', beispiel: 'Quadrat 20 cm · 20 cm mit Kreisloch, r = 10 cm\n400 cm² − 314 cm² = 86 cm²' },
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
  // Kapitel 2 (ADR 0079)
  '9.2.1-R1': ['9.1.3-W1', '7.4.2-U1'],
  '9.2.1-R2': ['9.2.1-R1', '9.1.3-W2'],
  '9.2.2-A1': ['9.2.1-R1', '8.1.1-A2'],
  '9.2.2-A2': ['9.2.1-R1', '8.1.3-B1'],
  '9.2.3-L1': ['9.2.2-A2'],
  '9.2.3-L2': ['9.2.3-L1'],
  '9.2.X1-V1': ['9.2.3-L1', '8.1.2-S1'],
  '9.2.4-B1': ['9.2.3-L1', '8.1.6-Q1'],
  '9.2.4-B2': ['9.2.4-B1', '8.1.6-Q2'],
  '9.2.X2-W1': ['9.2.3-L1', '9.1.3-W1'],
  // Kapitel 3 (ADR 0080)
  '9.3.1-V1': ['5.5.4-K2', '7.6.2-R1'],
  '9.3.1-V2': ['9.3.1-V1', '5.6.6-K1', '8.2.1-R1'],
  '9.3.X1-Z1': ['9.3.1-V1', '5.5.4-K2'],
  '9.3.2-H1': ['9.3.1-V1', '8.1.X4-V1'],
  '9.3.2-H2': ['9.3.2-H1', '8.1.X4-V1'],
  '9.3.3-D1': ['9.3.2-H1', '7.2.4-K1'],
  '9.3.3-D2': ['9.3.3-D1', '9.3.2-H2'],
  '9.3.4-S1': ['9.3.2-H2', '7.2.1-W2'],
  '9.3.4-S2': ['9.3.4-S1'],  // Kapitel 4 (ADR 0081)
  '9.4.1-S1': ['7.2.3-D1', '9.1.1-P1'],
  '9.4.1-S2': ['9.4.1-S1', '9.1.3-W1'],
  '9.4.X1-B1': ['9.4.1-S2', '8.2.2-D1'],
  '9.4.X2-U1': ['9.4.1-S2', '7.2.3-D1'],
  '9.4.2-L1': ['9.4.1-S2', '9.1.3-W1'],
  '9.4.2-L2': ['9.4.2-L1', '5.5.4-K1'],
  '9.4.3-P1': ['9.4.2-L1', '7.2.3-D2'],
  '9.4.3-P2': ['9.4.3-P1', '8.2.2-D1'],
  '9.4.4-K1': ['9.4.2-L1', '6.3.1-Q1'],
  '9.4.4-K2': ['9.4.4-K1', '9.4.3-P1'],
  '9.4.X3-V1': ['9.4.3-P1', '9.1.6-V1'],
  // Kapitel 5 (ADR 0082)
  '9.5.1-P1': ['8.3.2-Q2', '7.1.X1-K1', '9.1.1-P2'],
  '9.5.1-P2': ['9.5.1-P1', '8.3.2-Q2', '9.2.1-R1'],
  '9.5.2-A1': ['9.5.1-P1'],
  '9.5.2-A2': ['9.5.2-A1', '9.5.1-P2'],
  '9.5.3-S1': ['9.5.1-P1', '7.1.X1-K1'],
  '9.5.3-S2': ['9.5.3-S1'],
  '9.5.4-N1': ['9.5.3-S1', '9.2.2-A2'],
  '9.5.4-N2': ['9.5.3-S2', '8.1.3-B1', '9.5.1-P2'],
  '9.5.X1-V1': ['9.5.2-A1', '9.5.3-S1'],
  '9.5.5-Z1': ['9.5.4-N1', '9.2.3-L1', '9.2.2-A1'],
  '9.5.5-Z2': ['9.5.5-Z1', '9.2.3-L2'],
  '9.5.6-K1': ['9.5.5-Z1', '8.3.4-L1'],
  '9.5.6-K2': ['9.5.6-K1', '8.4.3-K1'],
  '9.5.7-D1': ['9.5.2-A2', '9.5.3-S2'],
  '9.5.7-D2': ['9.5.7-D1', '9.5.5-Z1'],
  // Kapitel 6 (ADR 0083)
  '9.6.1-U1': ['5.7.1-R1', '8.1.7-W1'],
  '9.6.1-U2': ['9.6.1-U1', '8.1.7-W2'],
  '9.6.2-K1': ['9.6.1-U1', '9.1.1-P1'],
  '9.6.2-K2': ['9.6.2-K1', '9.1.3-W2', '8.1.7-W2'],
  '9.6.X1-N1': ['9.6.1-U1', '7.5.X2-R1'],
  '9.6.3-B1': ['9.6.1-U1', '7.7.6-D2'],
  '9.6.3-B2': ['9.6.2-K1', '9.6.3-B1'],
  '9.6.4-Z1': ['9.6.1-U1', '8.2.5-V1'],
  '9.6.4-Z2': ['9.6.2-K1', '9.6.4-Z1'],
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
  // Kapitel 2 (ADR 0079)
  '9.2.1-R1': 'Zu einem Quadrat aus Kästchen und mit der Quadratzahltafel die Zahlen finden, die quadriert eine Quadratzahl ergeben',
  '9.2.1-R2': 'Zu einem Quadrat mit gegebenem Flächeninhalt die Gleichung x² = A wählen und die Seitenlänge angeben',
  '9.2.2-A1': 'In einer Wertetabelle ablesen, für welche Zahlen ein Produkt wie x · (x − 4) den Wert 0 hat',
  '9.2.2-A2': 'An einem Quadrat aus Feldern ein Binom wie (x + 3)² ablesen und Gleichungen wie (x + 1)² = 16 mit der Tabelle lösen',
  '9.2.3-L1': 'Mit fertig eingesetzten Zahlen die Lösungsformel Schritt für Schritt ausrechnen',
  '9.2.3-L2': 'In einer Wertetabelle zählen, für wie viele Zahlen eine quadratische Gleichung stimmt',
  '9.2.X1-V1': 'In einer Tabelle zwei Zahlen mit gegebener Summe und gegebenem Produkt finden',
  '9.2.4-B1': 'In einer Wertetabelle sehen, für welche Zahl ein Bruchterm nicht berechnet werden kann, und die Lösung ablesen',
  '9.2.4-B2': 'Zu einer Situation mit gleichmäßigem Teilen den passenden Bruchterm wählen und Werte in der Tabelle ablesen',
  '9.2.X2-W1': 'Gleichungen wie √x = 5 durch Quadrieren lösen und mit der Quadratzahltafel prüfen',
  // Kapitel 3 (ADR 0080)
  '9.3.1-V1': 'Eine Figur am Karogitter mit dem Faktor 2, 3 oder 1⁄2 vergrößern oder verkleinern, indem die Kästchen jeder Seite gezählt und malgenommen werden',
  '9.3.1-V2': 'Zu einer vergrößerten Figur aus Kästchen die neuen Seitenlängen und durch Zählen den Flächeninhalt bestimmen',
  '9.3.X1-Z1': 'Am Karogitter von Z aus die Kästchen bis zu einer Ecke zählen und den Bildpunkt doppelt oder dreimal so weit entfernt setzen',
  '9.3.2-H1': 'Zwei Rechtecke oder Dreiecke am Karogitter vergleichen: Ist jede Seite mit derselben Zahl malgenommen?',
  '9.3.2-H2': 'Aus zwei passenden Seiten den Faktor bestimmen und eine dritte Seite damit malnehmen',
  '9.3.3-D1': 'In zwei Dreiecken mit angeschriebenen Winkeln die gleich großen Winkel finden und die dritten Winkel mit der Winkelsumme ergänzen',
  '9.3.3-D2': 'In zwei ähnlichen Dreiecken in gleicher Lage den Faktor aus zwei passenden Seiten bestimmen und eine Seite ausrechnen',
  '9.3.4-S1': 'In einer Figur aus zwei Strahlen und zwei Parallelen am Karogitter die Strecken ab S zählen und den Faktor ablesen',
  '9.3.4-S2': 'In derselben Figur die Länge der beiden Parallelen zählen und mit dem Faktor der Strahlen vergleichen',  // Kapitel 4 (ADR 0081)
  '9.4.1-S1': 'Im rechtwinkligen Dreieck mit dem rechten Winkel bei C die Seite gegenüber als Hypotenuse erkennen und a² + b² = c² aufschreiben',
  '9.4.1-S2': 'Zu einem Dreieck mit den Seiten 3, 4 und 5 die drei Quadrate berechnen und sehen, dass 9 + 16 = 25 ist',
  '9.4.X1-B1': 'Am Karogitter die Kästchen der Quadrate über den Katheten und über der Hypotenuse zählen und vergleichen',
  '9.4.X2-U1': 'Mit der Knotenschnur ein Dreieck mit 3, 4 und 5 Abständen legen und an Zahlen prüfen, ob a² + b² = c² gilt',
  '9.4.2-L1': 'Mit Lückentext aus zwei Katheten mit pythagoreischen Zahlen die Hypotenuse berechnen',
  '9.4.2-L2': 'Im Koordinatensystem am eingezeichneten Hilfsdreieck die Kästchen der Katheten zählen und die Entfernung berechnen',
  '9.4.3-P1': 'Im Rechteck das Dreieck aus Länge, Breite und Diagonale sehen und die Diagonale mit pythagoreischen Zahlen berechnen',
  '9.4.3-P2': 'Die fehlende Seite eines rechtwinkligen Dreiecks berechnen und danach die drei Seiten zum Umfang addieren',
  '9.4.4-K1': 'Im Quader das farbige Dreieck in einer Fläche erkennen und die Flächendiagonale berechnen',
  '9.4.4-K2': 'Am Bild eines Körpers das farbige rechtwinklige Dreieck erkennen und seine dritte Seite berechnen',
  '9.4.X3-V1': 'Zu einer Figur die passende Formel auswählen und Zahlen einsetzen',
  // Kapitel 5 (ADR 0082)
  '9.5.1-P1': 'Zu y = x² + c eine Wertetabelle mit ganzen Zahlen ausfüllen, die Punkte im Koordinatensystem eintragen und den Scheitel ablesen',
  '9.5.1-P2': 'Einen x-Wert in y = x² + c einsetzen und den y-Wert ausrechnen, dann mit dem Punkt im Bild vergleichen',
  '9.5.2-A1': 'Die Normalparabel und eine Parabel mit a = 2 oder a = −1 im selben Bild vergleichen: enger, weiter, nach unten',
  '9.5.2-A2': 'Zu y = 2x² oder y = −x² mit der Wertetabelle y-Werte für kleine ganze x ausrechnen',
  '9.5.3-S1': 'Am Bild einer verschobenen Normalparabel den Scheitel ablesen und mit den Zahlen in der Gleichung vergleichen',
  '9.5.3-S2': 'Zum abgelesenen Scheitel die Zahlen in die Lücken von y = (x − ▢)² + ▢ eintragen',
  '9.5.4-N1': 'Mit der binomischen Formel als Lückentext (x + 3)² = x² + 6x + 9 erkennen und den Scheitel ablesen',
  '9.5.4-N2': 'Eine Scheitelform mit der binomischen Formel ausmultiplizieren und zusammenfassen',
  '9.5.X1-V1': 'Am Bild von y = 2(x − 1)² + 3 den Scheitel ablesen und vom Scheitel aus 1 nach rechts und 2 nach oben gehen',
  '9.5.5-Z1': 'Am Bild ablesen, wo die Parabel die x-Achse trifft, und die Werte in die Gleichung einsetzen',
  '9.5.5-Z2': 'Am Bild zählen, wie oft die Parabel die x-Achse trifft, und mit der Lage des Scheitels vergleichen',
  '9.5.6-K1': 'Am Bild die Kreuzungen einer Parabel mit einer Geraden ablesen und mit der Punktprobe prüfen',
  '9.5.6-K2': 'Am Bild die Kreuzung von zwei Parabeln ablesen und in beide Gleichungen einsetzen',
  '9.5.7-D1': 'An einem Bogen im Koordinatensystem Scheitel und Fußpunkte ablesen und die passende Gleichung auswählen',
  '9.5.7-D2': 'Am Schaubild eines Wurfs die größte Höhe und die Weite ablesen',
  // Kapitel 6 (ADR 0083)
  '9.6.1-U1': 'Am Kreis im Bild Radius und Durchmesser ablesen und in die Lücken der Formel u = π · d einsetzen',
  '9.6.1-U2': 'Am Bild erkennen, dass der Umfang durch π geteilt den Durchmesser ergibt, und mit glatten Zahlen rückwärts rechnen',
  '9.6.2-K1': 'Am Kreis im Bild den Radius ablesen, r · r rechnen und mit 3,14 malnehmen',
  '9.6.2-K2': 'Aus r² die Zahl r finden (Quadratzahlen) und am Bild den Radius vom Durchmesser unterscheiden',
  '9.6.X1-N1': 'In einer Tabelle Umfang durch Durchmesser teilen und sehen, dass immer etwa 3 herauskommt',
  '9.6.3-B1': 'Am Bild Halbkreis und Viertelkreis als Anteil erkennen und den Umfang durch 2 oder 4 teilen',
  '9.6.3-B2': 'Am Bild Halbkreis und Viertelkreis als Anteil erkennen und die Kreisfläche durch 2 oder 4 teilen',
  '9.6.4-Z1': 'An einer Figur aus Rechteck und Halbkreis den Rand mit dem Finger nachfahren und die Stücke aufschreiben',
  '9.6.4-Z2': 'Eine Figur aus Rechteck und Halbkreis in zwei Teile zerlegen und die beiden Flächeninhalte addieren',
};

// Bildungsplan 2016, Standards der Klassen 7/8/9 (ADR 0044). Für Klasse 9 liegt keine Niveauübersicht der Lehrkraft vor (ADR 0078).
const bp = Object.fromEntries(Object.keys(voraussetzungen).map((id) => [id, id.startsWith('9.6.') ? '3.3.2 Messen (Kreis: Umfang, Flächeninhalt, Kreisausschnitt), Nummer nicht geprüft' : id.startsWith('9.5.') ? '3.3.4 Funktionaler Zusammenhang (quadratische Funktionen), Nummer nicht geprüft' : id.startsWith('9.4.') ? '3.3.2 Messen (Satz des Pythagoras), Nummer nicht geprüft' : id.startsWith('9.3.') ? '3.3.3 Raum und Form (Ähnlichkeit, Strahlensätze), Nummer nicht geprüft' : id.startsWith('9.2.') ? '3.3.1 Zahl – Variable – Operation (quadratische Gleichungen, Bruchgleichungen), Nummer nicht geprüft' : '3.2.1 Zahl – Variable – Operation (Potenzen und Wurzeln), Nummer nicht geprüft']));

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
