# Klasse 6, Kapitel 10 „Flächenberechnungen“

Klasse 6 bekommt ihr zehntes und letztes Kapitel nach dem Jahresplan (Schnittpunkt 6): fünf Meilensteine mit je zwei Lernzielen, zusammen 240 Aufgaben. Grundlage ist eine Fragerunde mit Nils am 30.11.2026 (Fragen 1 bis 14), beantwortet mit „alle wie empfohlen“ als Freigabe zum Bau. Kleinere Entscheidungen beim Bau stehen unten. Quelle für die Niveaustufen ist die Niveauübersicht T10 (Leitidee Messen, MES (9), (12), (13)).

**Nur E.** Das Kapitel trägt im Buch als Ganzes die Marke E (ADR 0045). Die Niveauübersicht schlägt für G und M Aufgaben mit Rechtecken vor. Das wurde verworfen: Rechtecke stehen schon in Klasse 5 Kapitel 8, und eine Stufe ohne die neuen Figuren wäre kein Kapitel 10. Jedes Lernziel hat 24 Aufgaben auf E, F, G und M haben keine.

**Tor.** Für ein Zielniveau unter E besteht das Kapitel nur aus Abstechern. Ein solches Kapitel öffnet sich beim Vorausarbeiten nicht von selbst: Das Tor öffnet die Lehrkraft für einzelne Kinder. Mit Zielniveau E öffnet es sich nach Kapitel 9 wie jedes andere Kapitel. Die Regel steht allgemein in `vorausKapitel` (kein Pflicht-Meilenstein, kein Vorausarbeiten) und nennt Kapitel 10 nicht beim Namen.

**Lernziele.** 10.1 D1 Flächeninhalt vom Dreieck berechnen, D2 fehlende Größen und Sachaufgaben. 10.2 P1 Parallelogramm berechnen, P2 fehlende Größen und die Formel am Bild begründen. 10.3 T1 Trapez berechnen, T2 fehlende Größen und Sachaufgaben. 10.4 K1 Umfang vom Kreis, K2 Flächeninhalt vom Kreis. 10.5 Z1 geradlinige zusammengesetzte Figuren, Z2 Figuren mit Kreisteilen, Ergänzen und Abziehen. 10.6 (Stop-Motion, MK) entfällt.

**Staffel.** Weil es nur eine Stufe gibt, steigen die 24 Aufgaben je Lernziel in vier Blöcken zu sechs: am Raster (auszählen, Maße ablesen, vergleichen), Formel mit ganzen Zahlen an der Skizze, Dezimalzahlen mit gemischten Einheiten und rückwärts, zuletzt Begründen, Fehlersuche und Sachaufgaben. Ergebnisse haben höchstens zwei Stellen nach dem Komma.

**Bilder.** Neu ist das Bildmodell „vieleck“ (`src/schueler/vieleckbilder.js`). ADR 0035 hatte festgehalten, dass schräge Seiten ein eigenes Modell brauchen; das Modell aus Klasse 5 Kapitel 8 kennt nur Rechtecke und bleibt unverändert. Eine Figur besteht aus Teilen (Vieleck, Kreis, Halbkreis, Viertelkreis, Loch). Sie steht auf dem Raster mit Einheitsquadrat oder als Skizze mit Maßen und dem Hinweis „Skizze, nicht maßstäblich“. Die Höhe ist gestrichelt und trägt das Zeichen für den rechten Winkel; liegt ihr Fuß außerhalb, wird die Grundseite gestrichelt verlängert. Zerlegte Figuren zeigen ihre Teile in zwei Farben mit gestrichelter Schnittlinie, abgeschnittene Teile gestrichelt ohne Farbe. Das Maß der Höhe steht auf der Seite, auf der Platz ist.

**Schreibweise.** A = g · h : 2, A = g · h, A = (a + c) · h : 2, u = π · d, A = π · r · r. Es gibt keine Potenz (r²) und keinen Bruchstrich in Formeln, weil beides erst später kommt. Die parallelen Seiten im Trapez heißen a und c.

**π.** Jede Aufgabe, deren Ergebnis von π abhängt, nennt „π ≈ 3,14“. Die Lösung ist mit 3,14 gerechnet. Wer mit der π-Taste rechnet und sinnvoll rundet, liegt knapp darüber und hat ebenfalls recht: Größen-Aufgaben tragen dafür `toleranz`, eine Grenze nur nach oben (0,06 % der Lösung plus eine halbe Hundertstel der Einheit). Ein typischer Fehler liegt nie in diesem Bereich. Vom Flächeninhalt zurück zum Radius gibt es nur wenige Aufgaben mit einem Quadrat, das man erkennt (r · r = 9, 16, 25, 49).

**Umfang.** Voll behandelt wird nur der Umfang vom Kreis. Bei den anderen Figuren kommt er als Abgrenzung vor („Umfang oder Flächeninhalt“), bei Dreieck und Trapez einzeln mit beschrifteten schrägen Seiten.

**Formeln begründen.** Als Bildauswahl und Auswahl: Das Dreieck ist das halbe Parallelogramm, das Parallelogramm wird durch Verschieben zum Rechteck, zwei gleiche Trapeze bilden ein Parallelogramm. Freie Begründungen im Heft gibt es nicht.

**Heftaufgaben.** Kreisaufgaben mit Rechnung und die längeren Rechnungen in 10.5 tragen das Heftband mit „Rechne im Heft“ (64 Aufgaben). Zeichenaufträge gibt es nicht, weil sich eine Zeichnung im Heft nicht prüfen lässt.

**Fehlvorstellungen.** Neu im Katalog: schräge Seite statt Höhe, Halbieren vergessen, Formel verwechselt, beim Trapez nur eine Seite, π vergessen, Teilfläche vergessen, Halbkreis als ganzer Kreis gerechnet. Aus früheren Kapiteln kommen Radius und Durchmesser verwechselt, Umfang und Flächeninhalt verwechselt, Loch nicht abgezogen und die Einheitenfehler.

**Beim Bau entschieden.** Einzelne Sachaufgaben nennen Flächen in a oder ha; der Auftrag nennt dann die verlangte Einheit. Beim Kreisring stehen beide Radien im Text und im Bild, weil das Maß am Ring allein auch als Breite vom Ring gelesen werden könnte. Im Haus aus Rechteck und Dreieck ist das Dach mindestens halb so hoch wie breit, damit das Maß der Höhe Platz hat. Die Erklärungen im Zuordnen zum Kreis sind kurz gehalten, damit die Begriffe links nicht abgeschnitten werden. Reine Vergleiche (doppelter Radius, vierfacher Flächeninhalt) nennen π nicht.

**Kontexte.** Alltag (Giebelwand, Beet, Tischplatte, Pizza, Rad, Grundstück) und Burg (Burgtor, Turmzimmer, Fahne, Burggraben, Brunnen).

**Prüfung.** `tools/pruefe-flaechen6.mjs` rechnet jede Aufgabe nach: aus dem Bild (Flächeninhalt und Umfang der Figur), aus der Formel mit den Maßen im Text, rückwärts mit der gesuchten Größe, dazu Umwandlungen, Zuordnungen und Faktoren. Eine Skizze braucht Maße, die Toleranz hat eine Obergrenze. `tools/pruefe-layout.mjs 6.10.` prüft die Beschriftungen bei 690 und 560 Pixel, `tests/browser-klasse-6-flaechen.mjs` löst alle 240 Aufgaben im Browser bei 1200 Pixel und tippt bei 36 Aufgaben auch den Wert der π-Taste.

**Voraussetzungen.** D1 baut auf dem Flächeninhalt vom Rechteck und der Senkrechten (5.8.3-R1, 5.5.2-S1), P1 und T1 auf den Vierecken aus Klasse 5 Kapitel 5, K1 und K2 auf Kreis und Radius (5.7.1-R1) und dem Multiplizieren von Dezimalzahlen (6.5.3), Z1 auf den zusammengesetzten Figuren aus Rechtecken (5.8.4-S1).

**Glossar.** Neu: „Höhe im Bild“, „Wert der π-Taste“ und „Kreisteil“.

**Bildungsplan.** Leitidee Messen: 10.1 bis 10.3 und 10.5 MES (9) E, 10.4 MES (12), (13) E.
