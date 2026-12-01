# Klasse 8 Kapitel 2 „Umfang und Flächeninhalt“

Klasse 8 bekommt ihr zweites Kapitel. Grundlage sind das Inhaltsverzeichnis und das Kompetenzraster von Schnittpunkt Mathematik 8 und eine Fragerunde mit Nils am 01.12.2026 (Fragen 1 bis 13), beantwortet mit „alle wie empfohlen. achte auf die korrekte Darstellung der Bilder“ als Freigabe zum Bau. Kleinere Entscheidungen beim Bau stehen unten.

**Alle vier Stufen, obwohl Klasse 6 die Figuren schon hatte.** Klasse 6 Kapitel 10 (ADR 0060) rechnet Dreieck, Parallelogramm und Trapez nur auf E. In Klasse 8 steht das Thema für alle im Buch, deshalb hat das Kapitel F, G, M und E. Verworfen wurde, die Aufgaben aus Klasse 6 zu übernehmen und nur F bis M neu zu schreiben: Die E-Aufgaben aus Klasse 6 sind in Klasse 8 höchstens M, und zwei Kapitel mit denselben Kennungen wären in der Auswertung nicht zu trennen. Die Bausteine für Bilder, Größen und Nachweise kommen aber aus Klasse 6 (`tools/aufgaben/6-10-*.mjs`, wieder ausgeführt über `tools/aufgaben/8-2-flaechen.mjs`).

**Lernziele.** 2.1 R1 Umfang und Flächeninhalt von Rechteck und Quadrat, R2 fehlende Seite und Sachaufgaben. 2.2 D1 und D2 dasselbe für das Dreieck, 2.3 P1 und P2 für das Parallelogramm, 2.4 T1 und T2 für das Trapez. 2.X1 K1 Drachenviereck und Raute. 2.X2 N1 Formeln durch Falten. 2.5 V1 Vielecke zerlegen oder ergänzen, V2 Vielecke im Koordinatensystem und Sachaufgaben. Das sind 12 Lernziele mit je 24 Aufgaben, 6 je Niveau, zusammen 288.

**Staffel.** F zählt am Raster und rechnet mit ganzen Zahlen, jede Aufgabe hat ein Bild. G rechnet an der Skizze mit ganzen Zahlen. M bringt Dezimalzahlen, gemischte Einheiten, Rückwärtsaufgaben und die Höhe außerhalb der Figur. E rechnet mit Seiten als Termen, stellt Formeln um, begründet und sucht Fehler. Auf F und G steht die Einheit fest hinter dem Feld, ab M wählt das Kind sie. F und G sagen g und h, ab M heißen die Höhen im Dreieck auch h_a, h_b und h_c. Einheiten von mm bis m ab G, a und ha nur in Sachaufgaben auf M und E.

**Formeln mit Bruchstrich und Hochzahl.** Klasse 6 schrieb g · h : 2 und r · r, weil Bruchterm und Potenz dort noch fehlten. Nach Kapitel 1 kennt Klasse 8 beides, deshalb stehen Formeln mit Buchstaben so wie im Buch: A = a², A = (g · h) über 2, A = (a + c) über 2 mal h, A = (e · f) über 2. Eine Rechnung mit Zahlen bleibt in einer Zeile (6 cm · 4 cm : 2), weil die Kinder sie so in ein Feld tippen. Die Mittellinie m beim Trapez kommt nur auf E vor.

**Umfang bei jeder Figur.** Das Buch nennt Umfang und Flächeninhalt zusammen, und die Verwechslung der beiden ist der häufigste Fehler. Schräge Seiten sind im Bild beschriftet. Damit alle Seiten glatte Maße haben, sind die Figuren aus rechtwinkligen Dreiecken mit ganzen Seiten zusammengesetzt (3, 4, 5 und ähnliche). Gerechnet wird damit nie: Der Satz des Pythagoras kommt erst in Klasse 9.

**Drachenviereck und Raute in einem Lernziel.** Beide haben dieselbe Formel mit den Diagonalen. Das Wort heißt immer „Drachenviereck“, nie „Drachen“, wegen der Burgwelt. Die Maße der Diagonalen stehen an den Diagonalen, unterhalb der Kreuzung und links oder rechts von e, damit sie sich nicht überdecken. Figuren, die für diese Beschriftung zu schmal sind, werden nicht gezogen.

**Falten nur im Bild.** „Formeln durch Falten“ ist eine Bildfolge mit Faltlinien und Pfeil. Einen Auftrag zum Falten mit Papier gibt es nicht, weil das Programm das Ergebnis nicht prüfen kann. Verworfen wurde auch, den Abstecher wegzulassen: Er ist die einzige Stelle, an der die Formeln hergeleitet statt nur benutzt werden.

**Vielecke.** Nur geradlinige Figuren, die Kreisteile aus Klasse 6 kommen in Kapitel 5 wieder. Auf E kommt das regelmäßige Sechseck aus sechs gleichen Dreiecken dazu; die Höhe des Dreiecks steht im Text, weil ein Maß an der Höhe die Trennlinien im Bild überdeckt. Eine Figur, die das Kind selbst zerlegen soll, zeigt eine einzige Farbe und keine Trennlinie. Ihre Höhe hat dann kein Zeichen für den rechten Winkel, weil die Grundseite nicht gezeichnet ist (`winkel: false`).

**Koordinatensystem.** Das Bildmodell „vieleck“ bekommt `achsen`: ein Raster mit zwei Achsen, Zahlen an beiden Achsen und Namen an den Ecken, nur im ersten Quadranten und nur mit ganzen Koordinaten. Verworfen wurde, das Bildmodell „gitter“ aus Klasse 5 zu nehmen: Es kennt keine gefüllten Flächen, keine Höhen und keine Zerlegung, und der Prüfer für Flächen könnte es nicht nachrechnen. Eine Einheit ist immer 1 cm lang, das steht in jeder Aufgabe.

**Heftband.** Je Lernziel zwei längere Rechnungen auf M und E tragen das Heftband, zusammen 24. Zeichenaufträge gibt es nicht.

**Prüfer.** Der Prüfer aus Klasse 6 Kapitel 10 rechnet das Kapitel mit der Option `stufen` nach (`tools/pruefe-flaechen8.mjs`): höchstens 3 Antworten auf F und G, 4 auf M, 5 auf E; Einheit wählen erst ab M; Hochzahl und Bruchstrich sind erlaubt. Neu sind die Formeln für Drachenviereck und Raute, der Umfang von Dreieck, Trapez, Drachenviereck und Raute und der Nachweis `mass` (die Maßzahl einer Größe als Zahl, um mit Preisen weiterzurechnen). Auf F und G gelten die Regeln der einfachen Sprache: ein Satz je Zeile, höchstens 14 Wörter, kein Nebensatz.

**Wörter.** „Lage“ steht auf F, „Kreuzung“ (der Punkt, in dem sich zwei Linien schneiden) auf G im Wortspeicher von 2.X2.

**Fehlvorstellungen.** Neu sind `umfang-seite-vergessen`, `hoehe-im-umfang`, `diagonale-statt-seite`, `falten-lage-vergessen` und `koordinate-statt-laenge`. Die übrigen kommen aus Klasse 6 Kapitel 10.

**Beim Bau gefunden.** Der falsche Wert „Umfang statt Flächeninhalt“ kam in den Bausteinen aus Klasse 6 in der falschen Einheit an (Millimeter als Quadratmillimeter). Kapitel 2 rechnet ihn in einer eigenen Hülle richtig um. Die Quelle in Klasse 6 ist nicht geändert, weil das den Pool von Klasse 6 verändert; das ist ein eigener Schritt.

**Geprüft.** `tests/klasse-8-flaechen.test.js` und `tests/browser-klasse-8-flaechen.mjs` (alle 288 Aufgaben im gebauten Dashboard gelöst). Die Layoutprüfung läuft für alle 288 Aufgaben bei 690 und 560 Pixel Breite, dazu wurden die Bilder aller Aufgaben einzeln angesehen.
