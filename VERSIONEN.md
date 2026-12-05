# Versionen

Gemeinsames Versionslog für das Schüler-Dashboard (`Mathekingdom.html`) und das Lehrer-Dashboard (`Mathekingdom-Lehrer.html`). Beide tragen dieselbe Nummer, weil das Lehrer-Dashboard die Klassendatei schreibt, die das Schüler-Dashboard liest.

Bis zur Freigabe für die Fachschaft (ADR 0094) bleibt die erste Ziffer 0; die Freigabe trägt 1.0. Danach steigt die erste Ziffer nur, wenn alte Speicherstände oder Klassendateien nicht mehr passen. Sonst steigt die zweite.

Die oberste Version gilt. `npm run build` liest Nummer, Datum und Punkte von hier und zeigt sie in beiden Dashboards unten in der Ecke an. Aufbau eines Eintrags: Überschrift `## <Nummer> vom <TT.MM.JJJJ>`, darunter die Abschnitte `### Schüler` und `### Lehrkraft` mit je einer Liste.

Wurde eine Version im Schulnetz geprüft und lief dort ohne Probleme, steht direkt unter ihrer Überschrift die Zeile „Im Schulnetz erprobt am <TT.MM.JJJJ>.“ Auf diesen Stand ist Verlass, wenn eine spätere Version Probleme macht. Die Zeile erscheint nicht im Dashboard.

## 0.119 vom 05.12.2026

### Schüler

- Klasse 9, Satz des Pythagoras: Der Tipp zur Drachen-Aufgabe passt jetzt zur Frage nach der Schnurlänge.

### Lehrkraft

- Lehrer-Audit 0.116, Verbesserungen (ADR 0101):
- Akut-Zone: Wartende Hilferufe stehen oben. Wer nach „Ich komme“ seit 5 Minuten wartet, rückt wieder nach oben und ist rot.
- Klassenraum: kurz „★ N fertig“. Stundenverlauf: Tabelle mit fester Kopfzeile in eigener Rollbox, „Median der Klasse: N Aufgaben je 10 Minuten“.
- „Kapitel fertig“ sagt „können weiterarbeiten“, wenn das nächste Tor schon offen ist.
- Auswerten: „Kann mehr“ nur aus den gezeigten Kapiteln, „↷ Abstecher“ in der Zeichenerklärung, nie „100 %“ für 220 von 221.
- Elternbericht: die neuesten Siegel zuerst.
- Verwalten: „Kapitelstart und Vorausarbeiten“ statt „Prüfungen“, „Sicherheitsangabe“ ohne „(Probe)“.
- Testklassen (Administrator): Aktuelles Kapitel beim Anlegen, Tore nur bis dahin, Vorlauf über die früheren Kapitel, simulierte Kinder arbeiten langsamer. Probe-Codes erscheinen erst nach der Anmeldung im Sitzplan.

## 0.118 vom 05.12.2026

### Schüler

- Klasse 9 und 10, Potenzen: Der Hinweis nach einem Vorzeichenfehler passt jetzt zur Antwort. Wer bei (−7)² auf −49 kommt, liest etwas anderes als jemand, der bei −7² auf 49 kommt.

### Lehrkraft

- Lehrer-Audit 0.116 umgesetzt, die acht Freigabebedingungen (ADR 0100):
- „Elternberichte“ druckt je Kind ein Blatt: vorne der Bericht, hinten eine leere Seite. Nie stehen zwei Kinder auf einer Seite oder einem Bogen, auch beim beidseitigen Druck.
- Impulse: Schnellläufer stehen zusammen in einer Karte, nur mit Meilensteinen des Aktuellen Kapitels. „Gesehen“ bleibt nach dem Neuladen gespeichert. Lange Knöpfe brechen um.
- Das Tafelbild zeigt die Aufgabe so, wie die Kinder sie sehen, auch mit Gitter, Tabelle, Zahlenstrahl oder Zuordnen.
- „Nie gelöst“, „Diese Aufgaben ansehen“ und „An die Tafel“ zählen erst ab drei Kindern je Aufgabe.
- Auswerten › Schüler: Kapitelwahl, anfangs das Aktuelle Kapitel. Die Kennzahl zeigt die Siegel im Kapitel, darunter die im Schuljahr. Der Diagnosebericht druckt die gewählte Sicht.
- Sonderauftrag: Vorschlag aus dem Aktuellen Kapitel, fördern oder eine Stufe höher fordern. Die Lernziele stehen nach Kapiteln, das Aktuelle Kapitel zuerst.

## 0.117 vom 05.12.2026

### Schüler

- Klasse 10: Probeprüfung im Schlossgarten, sobald die Lehrkraft sie freigibt. Ein ganzer Durchgang wie im Realschulabschluss: Teil A1 ohne Hilfsmittel, Pause, dann Teil A2 und Teil B (2 von 3 Wahlaufgaben). Eine Uhr zeigt die Restzeit. Du tippst nur Ergebnisse ein und rechnest im Heft; nach der Abgabe siehst du Punkte und Lösungsweg. Die Probeprüfung zählt nicht für Kronen und Siegel.

### Lehrkraft

- Neuer Bereich „Probeprüfung“ in Klasse 10 (ADR 0099): eine von zwei Prüfungen freigeben, Zeiten einstellen (Vorgabe 45 + 20 + 165 Minuten), Teil A2 und B zurückhalten, einem Kind die Prüfung neu geben, beenden.
- Ergebnisse je Kind (A1, A2, B, gesamt, gewählte Wahlaufgaben), schwächste Aufgaben, Punkte je Kind und Aufgabe, Export als Excel. Keine Note.
- Prüfung und Lösungen zum Drucken.

## 0.116 vom 05.12.2026

### Schüler

- Für die Kinder ändert sich nichts.

### Lehrkraft

- Auswerten neu geordnet (ADR 0098): Eine feste Leiste oben wechselt zwischen Klasse, Schüler und Aufgaben der Klasse. Dort stehen auch die Kapitelwahl und „Ausdrucken“.
- Neu oben: „Für die nächste Stunde“ mit drei Vorschlägen (mit allen wiederholen, fördern und fordern, an die Tafel), daneben vier Kennzahlen.
- Die Heatmap behält beim Rollen Kopfzeile und Namen. Rechts daneben stehen Auffälligkeiten, häufigste typische Fehler und Aufgaben zum Ansehen.
- Schüler: links die Klassenliste mit Suche, rechts das Kind mit seinen Berichten.
- Eine Aufgabe aus Auswerten öffnet sich mit einem Klick in der Schülervorschau. Im Schülerfenster öffnet „in der Vorschau“ die Aufgabe, an der das Kind gerade sitzt, mit Lösung am Rand.
- Erklärtexte sind kürzer; mehr steht hinter dem ⓘ.

## 0.115 vom 05.12.2026

### Schüler

- In Kapiteln, die erst ab Gold Pflicht sind (Klasse 8 Kapitel 4, Klasse 9 Kapitel 2, 3 und 5), arbeitest du mit Bronze oder Silber mit der Klasse auf deinem Niveau, statt in alte Kapitel geschickt zu werden. Im Schlossgarten gibt es immer einen Weg.
- Der Zähler am Tor zählt nur die Meilensteine auf deinem Weg, ohne Abstecher.
- In einer Brücke steht oben nur „Brücke 1 von 3“.
- Nach dem Einstiegscheck geht der Vorschlag höchstens bis zu deinem Ziel. Ein höheres Niveau kannst du freiwillig wählen.
- Bist du fertig, schlägt die Karte zuerst Abstecher vor.
- Eine Aufgabe, deren Lösung du heute gesehen hast, kommt heute nicht wieder, solange es andere gibt, auch nicht in einer Brücke.

### Lehrkraft

- Führungs-Befunde aus dem Audit aus Schülersicht der Klassen 8 bis 10 (S014, S015, S028 bis S030, S034, S037) sind umgesetzt, Entscheidungen in ADR 0097. Damit sind alle Befunde dieses Audits bearbeitet.

## 0.114 vom 05.12.2026

### Schüler

- Zahl und Einheit, kurze Klammern und „y =“ vor einem Feld brechen nicht mehr auseinander.
- Bei Lückentexten steht der Aufgabentext oben, dann Bild und Daten, dann die Lücken.
- Achsenzahlen in Bildern sind größer, Felder in Stellenwerttafeln und Zahlenmauern breiter.
- Die Körperhöhe heißt überall h mit tiefgestelltem K, Liter heißt „l“. Bei liegenden Prismen steht, welche Kante die Körperhöhe ist.

### Lehrkraft

- Darstellungs-Befunde aus dem Audit aus Schülersicht der Klassen 8 bis 10 (S018 bis S027, S031 bis S033) sind umgesetzt, Entscheidungen in ADR 0097. S032 und S033 waren schon erledigt bzw. ließen sich nicht nachstellen.

## 0.113 vom 05.12.2026

### Schüler

- Nach zwei Fehlversuchen steht bei Lückenaufgaben mit Geteiltzeichen wieder die ganze Lösung da, zum Beispiel „9,2 : 4 = 2,3“ statt „4 = 2,3“. Das betraf rund 150 Aufgaben in allen Klassen.
- Einen Bruch als Exponent tippst du mit der neuen Taste „/“ oder mit „:“: xʸ ( 1 : 9 ) wird zu a¹⁄⁹.
- In Funktionsbildern liegen Nullstellen, Fußpunkte und Scheitel immer im Gitter, und von jeder Parabel ist genug zu sehen.
- Breite Tabellen stehen unter Bild und Text über die ganze Breite und sind nicht mehr angeschnitten. Eine Strichliste zum Anlegen hat mehr Platz.
- Am Einheitskreis, an der Sinuskurve und an der Pyramide überdecken sich keine Beschriftungen mehr.
- Hilfen passen zur Aufgabe (Felder zählen am Kreis, Oberfläche des Zylinders). Einzelfehler sind behoben: „In einer Kiste“, Komma statt Punkt.

### Lehrkraft

- Fehler und Hindernisse aus dem Audit aus Schülersicht der Klassen 8 bis 10 sind behoben, bis auf die Führung in Kapiteln, die erst ab Gold Pflicht sind (folgt in einer eigenen Version). Entscheidungen in ADR 0097.
- Neue automatische Prüfungen: Lösungstext aller Lückenaufgaben, Bruch als Exponent, Dezimalpunkt, Nullstellen im Bild (tests/audit-8-10.test.js), Tabellen und Beschriftungen im echten Dashboard (tests/browser-alle-aufgaben.mjs).

## 0.112 vom 05.12.2026

### Schüler

- Für die Kinder ändert sich nichts.

### Lehrkraft

- Neuer Bereich „Schülervorschau“ statt „Aufgaben“ (ADR 0096): Du siehst das Mathekingdom wie die Kinder deiner Klasse, als Probeschüler ohne Account. Nichts wird gespeichert.
- Am Rand stehen zur gezeigten Aufgabe Lösung, typische Fehler, Kennung und die Zahlen der Klasse, dazu „Aufgabe melden“.
- Über Kapitel, Lernziel und Niveau oder die Kennung springst du direkt zu einer Aufgabe. Das Zielniveau des Probeschülers ist wählbar.
- Im Klassenraum steht oben, wie viele Kinder mit dem Aktuellen Kapitel fertig sind.
- Die Tabelle aller Aufgaben steht jetzt unter Auswerten bei „Aufgaben der Klasse“, deine Meldungen unter der Schülervorschau.

## 0.111 vom 05.12.2026

### Schüler

- Für die Kinder ändert sich nichts.

### Lehrkraft

- Das Lehrer-Dashboard folgt jetzt dem Ablauf der Stunde (ADR 0095): Klasse wählen, dann das Aktuelle Kapitel, dann die Bereiche Stunde, Auswerten, Aufgaben und Verwalten.
- Klassen und Kapitel wählst du auf Karten. Das bisherige Kapitel ist vorgewählt; ein geschlossenes Tor öffnet „Weiter“ für alle, „Nur ansehen“ lässt es zu.
- Kopfleiste und Bereiche bleiben beim Rollen oben stehen. Die Versionsanzeige verdeckt nichts mehr.
- Stunde: Akut-Zone, Klassenraum und Impulse nebeneinander, auch bei 1366 × 768 ohne Rollen. Vor der Stunde steht eine kurze Übersicht.
- Das Schülerfenster öffnet sich rechts neben dem Sitzplan; „Ganze Auswertung“ führt zur Seite des Kindes.
- Verwalten hat links eine Liste: Schüler und Codes, Kapitel und Tore, Spielregeln, Prüfungen, Backup. Jede Einstellung hat einen Satz, mehr steht hinter dem ⓘ. Nichts klappt mehr auf und zu.
- Klassenbericht, alle Elternberichte auf einmal und Excel stehen unter Auswerten in der Leiste „Ausdrucken“.

## 0.110 vom 04.12.2026

### Schüler

- In Klasse 10 Kapitel 1 bis 6 kommen die Aufgaben aus dem Wahlteil der Abschlussprüfung jetzt schon auf M, zum Beispiel die Pyramide im Kegel, das Rubbellos oder „Gib eine Parabel an, die …“.
- Auf E wird es schwerer als in der Prüfung: ohne Zwischenfragen, rückwärts gerechnet oder mit genauen Werten ohne Taschenrechner.
- Über jeder Aufgabe in Klasse 10 steht wie in der Prüfung „Mit Hilfsmitteln“ oder „Ohne Hilfsmittel“.
- Im Gewinnplan heißt es ab M „Gewinn“ wie in der Prüfung.

### Lehrkraft

- Die Kapitel 1 bis 6 von Klasse 10 folgen jetzt der Regel „die ganze Prüfung ist M“ (ADR 0093). 58 Aufgaben sind geändert, vor allem die Prüfungsaufgaben am Kapitelende; F und G bleiben, ebenso die Heftaufgaben je Lernziel.
- Kapitel 2 bleibt unverändert, weil Potenzen in der Prüfung nur in Teil A1 vorkommen.
- Das Hilfsmittel-Band aus Kapitel 7 gilt in ganz Klasse 10; der Merkzettel bleibt in den Kapiteln 1 bis 6 überall sichtbar.
- Kapitel 7 zeigt auf die neuen Plätze der Aufgaben und zieht dadurch an vielen Stellen neue Zahlen.

## 0.109 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Fit für die Prüfung“ da. Es ist aufgebaut wie die Abschlussprüfung: Teil A1 ohne Hilfsmittel, Teil A2 mit Hilfsmitteln und Teil B mit den Wahlaufgaben.
- Über jeder Aufgabe steht, ob Taschenrechner und Formelsammlung erlaubt sind. In Teil A1 arbeitest du ohne beides, auch der Merkzettel ist dort zu.
- Neu sind Muster aus Plättchen: Du setzt das Muster fort, bestimmst eine späte Figur und findest den passenden Term mit n.
- In Teil A2 und Teil B sagt dir der Merkzettel, auf welcher Seite der Formelsammlung du nachschlagen kannst.
- Parabeln stehen in diesem Kapitel wie in der Prüfung als y = x² + bx + c.

### Lehrkraft

- Klasse 10 Kapitel 7 „Fit für die Prüfung“ mit 10 Meilensteinen, 20 Lernzielen und 480 Aufgaben (ADR 0092), gegliedert nach Teil A1 (7.1 bis 7.4), Teil A2 (7.5 bis 7.7) und Teil B (7.8 bis 7.10).
- Neue Regel für Klasse 10: Die ganze Abschlussprüfung (A1, A2 und Wahlteil B) ist das M-Niveau. E geht darüber hinaus, G führt in Schritten, F ist ein Schritt am Bild. Kapitel 7 ist so gebaut; die Kapitel 1 bis 6 folgen in einem eigenen Schritt.
- Hilfsmittel sind immer Taschenrechner und Formelsammlung. Jede Aufgabe trägt das Band „Ohne Hilfsmittel“ (192 Aufgaben in Teil A1) oder „Mit Hilfsmitteln“ (288 Aufgaben).
- Die Formelsammlung (Klett, 978-3-12-744342-4) wird nicht nachgebaut; der Merkzettel nennt Kapitel und Seite.
- 453 Aufgaben stammen aus den Erzeugern der Kapitel 1 bis 6 und der Klassen 8 und 9 mit neuen Zahlen, 27 sind neu (24 zu Plättchenmustern, 3 Kopfrechenaufgaben). 24 Heftaufgaben, je eine auf M und E in Teil A2 und B.
- Keine Punkte und keine Probeprüfung am Stück; beides steht als spätere Idee im Jahresplan.

## 0.108 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Zufall und Wahrscheinlichkeit“ da. Du wiederholst Glücksrad, Beutel und Baumdiagramm und rechnest dann wie in der Abschlussprüfung.
- Neu ist der Erwartungswert: Du berechnest, was ein Spiel auf lange Sicht im Durchschnitt bringt, und prüfst, ob es fair ist.
- Bei zwei Würfeln hilft dir eine Tabelle mit allen 36 Augensummen. Die passenden Felder sind farbig markiert.
- Ab dem M-Niveau gibt es Kreisel mit Symbolen und grauen Feldern, wie in der Prüfung.
- Am Ende des Kapitels üben Prüfungsaufgaben mit mehreren Teilen, zum Beispiel zum Rubbellos und zur Tombola.

### Lehrkraft

- Klasse 10 Kapitel 6 „Zufall und Wahrscheinlichkeit“ mit 5 Unterkapiteln, 9 Lernzielen und 216 Aufgaben (ADR 0091).
- F und G wiederholen auf dem Niveau der Klasse 9 (fertiges Baumdiagramm, Tabelle, zwei Stufen), M rechnet frei bis drei Stufen, E schließt rückwärts, sucht Fehler und begründet.
- Erwartungswert ab F als „im Durchschnitt pro Spiel“ mit Punkten; das Wort und der Einsatz ab G, die Sicht des Veranstalters ab M. Gerechnet wird immer aus Sicht des Spielers, der Einsatz ist abgezogen.
- Im Gewinnplan steht „Auszahlung“. „Gewinn“ wie in der Prüfung steht nur auf E; der Merkzettel weist darauf hin.
- Um Euro geht es nur bei Tombola und Schulfest oder mit Spielgeld, nie im Casino oder beim Lotto.
- Ein Spiel mit Einsatz ist fair, wenn der Erwartungswert 0 ist (ab G); ohne Einsatz bleibt es bei der gleichen Gewinnwahrscheinlichkeit.
- „Ohne Zurücklegen“ ab F, „gleichzeitig ziehen“ und der Kreisel als eigenes Zufallsgerät ab M, Glücksrad mit Winkeln ab M.
- F und G antworten mit gekürzten Brüchen ohne Taschenrechner; ab M auch Prozent auf eine Stelle. Taschenrechner nur bei krummen Zahlen (11 Aufgaben).
- 8 Heftaufgaben, je eine auf M und E bei Z2, O1, W1 und P1, jede mit Kontrollwerten.
- Zwei neue Bilder: Kreisel und Ergebnistabelle (Augensummen zweier Würfel, Zahlen eines Rubbelloses).

## 0.107 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Lineare und quadratische Funktionen“ da. Du wiederholst Geraden, Parabeln und Gleichungssysteme und rechnest dann wie in der Abschlussprüfung: Schnittpunkte, Nullstellen und Gleichungen von Parabeln.
- Im Abstecher „Quadratische Gleichungen grafisch lösen“ zeichnest du eine Normalparabel und eine Gerade und liest die Lösungen ab.
- Im Abstecher „Quadratische Ungleichungen“ findest du heraus, wo eine Parabel über oder unter der x-Achse liegt. Die Lösung zeigst du auch an einer Zahlengeraden mit zwei Grenzen.
- Auf dem E-Niveau gibt es Aufgaben mit vielen richtigen Antworten: „Gib eine Parabel an, die …“. Jede Parabel, die passt, zählt.
- Am Ende des Kapitels üben Prüfungsaufgaben mit mehreren Teilen, zum Beispiel zum Frosch, zum Brückenbogen und zur Golden Gate Bridge.

### Lehrkraft

- Klasse 10 Kapitel 5 „Lineare und quadratische Funktionen“ mit 7 Unterkapiteln und den Abstechern „Quadratische Gleichungen grafisch lösen“ und „Quadratische Ungleichungen“, 15 Lernzielen und 360 Aufgaben (ADR 0090).
- F und G wiederholen auf dem Niveau der Klassen 8 und 9, M und E rechnen auf Prüfungsniveau (quadratische Ergänzung, Lösungsformel, Gleichungssysteme mit Klammern und Brüchen, Parameter, Fehlersuche).
- Die Normalform heißt y = x² + px + q. Nur in 5.6 und 5.7 auf M und E steht auch y = x² + bx + c wie in der Prüfung; der Merkzettel weist darauf hin.
- Das Bild heißt „Schaubild“. Bei Parabeln heißt es auf F und G „Kreuzung“, ab M „Schnittpunkt“, „Berührpunkt“ nur auf E.
- Taschenrechner nur ab M bei krummen Wurzeln, Abständen und Winkeln (11 Aufgaben). Abstand zweier Punkte und Steigungswinkel ab M, Dreiecksflächen in den Prüfungsaufgaben.
- Offene Aufgaben auf E: Das Kind gibt den Scheitel einer Parabel an, die zum Beispiel keinen gemeinsamen Punkt mit einer Geraden hat. Jeder passende Scheitel zählt.
- 12 Heftaufgaben, je eine auf M und E bei L2, S2, Y2, N2, B1 und P1, jede mit Kontrollwerten.
- Bildkärtchen zeigen jetzt auch Zahlengeraden; die Zahlengerade gibt es mit zwei Grenzen (zwischen zwei Zahlen oder links und rechts davon).
- 6 neue Fehlvorstellungen: „Abstand ohne Wurzel“, „Steigung als Winkel genommen“, „p und q aus der Scheitelform abgelesen“, „nur eine Grenze angegeben“, „falscher Bereich bei der Ungleichung“ und „Mitte der Nullstellen falsch bestimmt“.

## 0.106 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Exponentialrechnung“ da. Du rechnest mit Zinsen und Zinseszinsen und lernst exponentielles Wachstum und exponentielle Abnahme kennen, zum Beispiel bei Bakterien, Medikamenten und dem Wert eines Autos.
- Neu ist das Bild mit der Wachstumskurve. Du liest daran ab, wie groß ein Bestand nach einer Zeit ist und wann er einen Wert erreicht.
- Ab dem M-Niveau lernst du den Logarithmus. Damit berechnest du, nach wie vielen Jahren sich ein Kapital verdoppelt hat. Auf F und G findest du das mit einer Tabelle heraus.
- Im Abstecher „Verdopplungszeit und Halbwertzeit“ geht es darum, wie lange es dauert, bis sich ein Bestand verdoppelt oder halbiert.
- Am Ende des Kapitels üben Prüfungsaufgaben mit mehreren Teilen, auch mit einem Säulendiagramm wie in der Abschlussprüfung.

### Lehrkraft

- Klasse 10 Kapitel 4 „Exponentialrechnung“ mit 5 Unterkapiteln und dem Abstecher „Verdopplungszeit und Halbwertzeit“, 10 Lernzielen und 240 Aufgaben (ADR 0089). 4.3 und 4.4 sind Pflicht ab M.
- Staffel: F arbeitet immer an Tabelle oder Bild, der Faktor ist genannt (verdoppeln, halbieren, 10 %). G bildet den Wachstumsfaktor selbst und rechnet bis zu 5 Schritte. M rechnet frei und rückwärts (Anfangswert, Zinssatz mit der n-ten Wurzel). E vergleicht, sucht Fehler und begründet.
- Der Logarithmus kommt erst ab M: ohne Taschenrechner bei einfachen Werten, mit Taschenrechner als n = log(c) : log(q). F und G lösen Exponentialgleichungen durch Probieren, mit der Tabelle und am Graphen. Keine Logarithmengesetze.
- Geschrieben wird Kₙ = K₀ · qⁿ und Bₙ = B₀ · qⁿ, ohne Funktionsschreibweise. Es heißt „Wachstumsfaktor“ und „Abnahmefaktor“, nie „Wachstumsrate“, und „Halbwertzeit“ wie im Buch.
- Taschenrechner ab F bei Potenzen und Logarithmus (126 Aufgaben), 114 Aufgaben ohne. Geld wird auf Cent gerundet, sonst auf eine Stelle, Anzahlen auf ganze Zahlen. „Zum ersten Mal“ heißt: das erste volle Jahr, in dem der Wert erreicht ist.
- 10 Heftaufgaben, je eine auf M und E bei Z2, J2, W2, L2 und P1, jede mit Kontrollwerten; in W2 wird ein Graph gezeichnet.
- Neue Bilder: Wachstumskurve im Koordinatensystem (nur zum Ablesen), Wertetabellen und das Säulendiagramm der Prüfungsaufgabe. Der Prüfer rechnet jede Tabelle, jede Kurve und jede Säule nach.
- 12 neue Fehlvorstellungen, zum Beispiel „linear statt exponentiell gerechnet“, „Abnahme mit 1 + p gerechnet“, „mal n statt hoch n“, „Schwelle abgerundet“, „Logarithmus vertauscht“ und „Halbwertzeit linear gerechnet“.

## 0.105 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Körper“ da. Du berechnest Oberfläche und Volumen von Prisma, Zylinder, Pyramide, Kegel und Kugel, auch bei zusammengesetzten Körpern wie Eistüte, Silo oder Turm.
- Kegel und Kugel sind neu. Im Bild siehst du Radius, Körperhöhe und Mantellinie; das farbige Dreieck zeigt dir, wo der Satz des Pythagoras hilft.
- Du rechnest mit dem Taschenrechner und der π-Taste und rundest auf eine Stelle nach dem Komma. Hast du mit 3,14 gerechnet, gilt dein Ergebnis auch.
- Im Abstecher „Satz von Cavalieri“ siehst du am Münzstapel, warum ein schiefer Körper so viel Volumen hat wie ein gerader.
- Am Ende des Kapitels üben Prüfungsaufgaben mit mehreren Teilen, zum Beispiel zum Tipi, zum Burgturm und zur Goldkugel.

### Lehrkraft

- Klasse 10 Kapitel 3 „Körper“ mit 8 Unterkapiteln und dem Abstecher „Satz von Cavalieri“, 16 Lernzielen und 384 Aufgaben (ADR 0088).
- Staffel: 3.1 und 3.2 wiederholen auf F und G Prisma, Zylinder und Pyramide und arbeiten auf M und E auf Prüfungsniveau. Kegel und Kugel gibt es auf allen Stufen: F mit Bild und Formel im Auftrag, G mit der Formel vom Merkzettel, M frei und rückwärts, E mehrschrittig und mit Begründungen.
- Taschenrechner und π-Taste ab F (290 Aufgaben), gerundet auf eine Stelle; 0,1 daneben und das Ergebnis mit π ≈ 3,14 gelten. 94 Aufgaben sind ohne Taschenrechner: Körper und Netze erkennen, Formel wählen, Netz zum Streckenzug, Schätzen, Begründen.
- 14 Heftaufgaben, je eine auf M und E bei Z2, Y2, K1, V2, O2, T2 und P1, jede mit Kontrollwerten.
- Neue Bilder: Kegel, Kugel, Halbkugel und zusammengesetzte Körper mit Maßen, ausgefräste Körper, schiefe Körper, das Netz des Kegels als Kreisausschnitt auf Karopapier, ein Streckenzug im Netz. Jedes Maß im Bild wird nachgemessen.
- 15 neue Fehlvorstellungen, zum Beispiel „Körperhöhe statt Mantellinie“, „Drittel vergessen“, „r² statt r³“, „ganze Kugel statt Halbkugel“, „Klebefläche mitgezählt“ und „Hohlraum addiert“.

## 0.104 vom 04.12.2026

### Schüler

- In Klasse 10 ist das Kapitel „Potenzen“ da. Du rechnest mit negativen Exponenten, lernst die Potenzgesetze und schreibst sehr große und sehr kleine Zahlen in wissenschaftlicher Schreibweise.
- Ab Klasse 10 heißt die Hochzahl „Exponent“ und die Grundzahl „Basis“. Im Wortspeicher stehen beide Wörter mit Erklärung.
- Neue Taste xʸ: Damit tippst du einen Exponenten, auch mit Minus oder als Bruch. Ein Bruch als Exponent steht klein und hochgestellt da, zum Beispiel bei 8 hoch zwei Drittel.
- Am Ende des Kapitels üben kurze Prüfungsaufgaben ohne Taschenrechner, zum Beispiel „Welche Zahl muss eingesetzt werden?“.

### Lehrkraft

- Klasse 10 Kapitel 2 „Potenzen“ mit 6 Unterkapiteln, 11 Lernzielen und 264 Aufgaben (ADR 0087). 2.5 „Potenzen mit rationalen Exponenten“ ist Pflicht ab M.
- Staffel: F rechnet mit Zahlen und einer Regel je Aufgabe, das Produkt steht ausgeschrieben daneben. G nimmt ganze Exponenten und eine Variable als Basis dazu. M verbindet mehrere Regeln mit Vorzahlen, Brüchen und mehreren Variablen. E hat Variablen im Exponenten, Bruchterme, Fehlersuche und Begründungen.
- Das Kapitel läuft ohne Taschenrechner. Ausnahme: zehn Sachaufgaben auf M und E in 2.4 und 2.6 (Weltall, Zellen, Datenmengen, Papier falten, Schachbrett).
- F und G tragen nur den Exponenten in eine Lücke ein. Ab M gibt es die Term-Eingabe mit der Taste xʸ. Ein Term ist fertig, wenn jede Basis einmal vorkommt; ein negativer Exponent darf stehen bleiben.
- 2.6 „Prüfungsaufgaben“ folgt dem Pflichtteil A1: kurze Aufgaben mit Lücke, auch mit Wurzeln, dazu auf M und E eine Fehlersuche und je zwei Sachaufgaben mit wissenschaftlicher Schreibweise.
- 8 Heftaufgaben (B2, H2, W2 und P1 auf M und E), jede mit Kontrollwert. 14 neue Fehlvorstellungen, zum Beispiel „negativer Exponent macht die Zahl negativ“, „Exponenten multipliziert statt addiert“ und „Bruch als Exponent nicht als Wurzel gelesen“.

## 0.103 vom 03.12.2026

Im Schulnetz erprobt am 04.12.2026.

### Schüler

- Klasse 10 ist da. Sie bereitet dich auf die Abschlussprüfung vor, und jedes Kapitel endet mit Prüfungsaufgaben.
- Das erste Kapitel ist Trigonometrie. Du berechnest mit Sinus, Kosinus und Tangens Seiten und Winkel in Dreiecken, Figuren und Körpern, zum Beispiel Leitern, Rampen, Dächer und Pyramiden.
- Am Einheitskreis und am Graphen der Sinusfunktion liest du Werte auch für Winkel über 90° ab.
- Über jeder Aufgabe steht jetzt, ob du mit oder ohne Taschenrechner rechnest.

### Lehrkraft

- Klasse 10 mit Jahresplan nach Schnittpunkt 10 BW und der Abschlussprüfung 2023 als Maßstab (ADR 0086, `docs/jahresplan-klasse-10.md`). Kapitel 7* des Buchs entfällt, dafür kommt „Fit für die Prüfung“. Jedes Kapitel endet mit „Prüfungsaufgaben“.
- Kapitel 1 „Trigonometrie“ mit 13 Lernzielen und 312 Aufgaben. 1.6 „Einheitskreis und Sinusfunktion“ ist Pflicht ab M. Kein Sinussatz und kein Kosinussatz, allgemeine Dreiecke werden über die Höhe zerlegt. Strecken mit Überstrich erst ab M.
- Jede Aufgabe zeigt „Taschenrechner erlaubt“ oder „Ohne Taschenrechner.“. Gerundet wird auf eine Stelle; nach „Runde erst am Ende“ gilt 0,1 daneben als richtig.
- Neue Bilder: Einheitskreis mit Zehntelraster, Graph der Sinusfunktion, Winkelbögen in Quader, Prisma und Pyramide.
- 12 Heftaufgaben (R2, A2, V2, K1, K2 und P1 auf M und E), jede mit Kontrollwert. 10 neue Fehlvorstellungen, zum Beispiel „Ankathete und Gegenkathete vertauscht“, „sin statt sin⁻¹“ und „Rechner im Bogenmaß“.

## 0.102 vom 03.12.2026

### Schüler

- Klasse 9 hat ihr letztes Kapitel: Zufall und Wahrscheinlichkeit. Du zählst Möglichkeiten mit Baumdiagramm und Zählprinzip, zum Beispiel Outfits, Menüs und Codes.
- Im Baumdiagramm rechnest du Wahrscheinlichkeiten mit der Produktregel und der Summenregel, auch beim Ziehen ohne Zurücklegen. Mit dem Gegenereignis rechnest du „mindestens einmal“ geschickt aus.
- Zum Schluss schätzt du Wahrscheinlichkeiten aus Versuchsreihen und rechnest Umfragen auf eine ganze Schule oder Stadt hoch.

### Lehrkraft

- Klasse 9 Kapitel 8 „Zufall und Wahrscheinlichkeit“ mit 8 Lernzielen und 192 Aufgaben (ADR 0085). 8.1, 8.2 und 8.4 sind Pflicht, 8.3 „Gegenereignis“ ist Pflicht ab M und hat Aufgaben auf allen Stufen. Das EXTRA am Computer entfällt.
- F und G schreiben Wahrscheinlichkeiten als gekürzten Bruch ohne Taschenrechner (ungekürzt ist „fast richtig“), ab M auch Dezimalzahl und Prozent mit Taschenrechner, gerundet nur auf E. Ohne Zurücklegen und Ā ab M. Keine Fakultät, kein Lotto, keine Vierfeldertafel.
- Neues Bild: das Baumdiagramm von links nach rechts, mit Wahrscheinlichkeiten an den Ästen, leeren Ästen zum Ergänzen und markierten Pfaden. Versuchsreihen und Umfragen stehen als Tabelle da.
- 10 Heftaufgaben (Z1, P1, P2, N2 und S2 auf M und E), jede mit Kontrollwert. 9 neue Fehlvorstellungen, zum Beispiel „addiert entlang des Pfades“, „n · p bei mindestens einmal“ und „hochrechnen vertauscht“.

## 0.101 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Zylinder. Pyramide. Du erkennst Zylinder und Pyramiden im Schrägbild und findest Fehler in Zeichnungen.
- Du berechnest Oberflächeninhalt und Volumen von Zylindern und Pyramiden, auch rückwärts und in Litern. Die Seitenhöhe einer Pyramide findest du mit dem Satz des Pythagoras.
- Zum Schluss rechnest du mit Körpern, die aus mehreren Teilen bestehen, zum Beispiel einem Turm mit Dach oder einem Rohr.

### Lehrkraft

- Klasse 9 Kapitel 7 „Zylinder. Pyramide“ mit 12 Lernzielen und 288 Aufgaben (ADR 0084), alle Pflicht.
- π und Taschenrechner wie in Kapitel 6: F und G mit π ≈ 3,14 ohne Taschenrechner, M und E mit der π-Taste und Runden auf eine Stelle; das Ergebnis mit 3,14 gilt auch.
- Pyramiden auf F quadratisch, ab G auch rechteckig, ab M auch dreieckig, auf E auch sechseckig. Es heißt Mantel und Körperhöhe h_K, die Seitenkante steht erst ab M. Kein Kegel, keine Kugel.
- Neue Bilder: Zylinder im echten Schrägbild mit Ellipsen, Pyramiden mit beliebiger Grundfläche, zusammengesetzte Körper aus Zylinder, Quader und Pyramide (auch Rohr, Bohrung, ausgefräste Pyramide), Umfüllversuch. Maße, die neben ihrer Strecke keinen Platz finden, stehen außen mit einem Zeiger.
- 12 Heftaufgaben (Schrägbild und Netz auf G und M, zusammengesetzte Körper auf M und E), jede mit Kontrollwert. 9 neue Fehlvorstellungen zu Zylinder und Pyramide.

## 0.100 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Kreis. Du berechnest den Umfang und den Flächeninhalt von Kreisen und findest den Radius, wenn du den Umfang oder den Flächeninhalt kennst.
- Du rechnest mit Kreisbögen und Kreisausschnitten und mit Figuren, die aus Rechtecken und Kreisteilen zusammengesetzt sind, zum Beispiel einer Laufbahn oder einem Rundbogenfenster.
- Im Abstecher „Wir nähern uns π“ findest du selbst heraus, wie groß π ungefähr ist.

### Lehrkraft

- Klasse 9 Kapitel 6 „Kreis“ mit 9 Lernzielen und 216 Aufgaben (ADR 0083). 6.1, 6.2 und 6.4 sind Pflicht für alle, 6.3 Kreisausschnitt ist Pflicht ab M, „Wir nähern uns π“ ist ein Abstecher.
- F und G rechnen ohne Taschenrechner mit π ≈ 3,14 und genauen Ergebnissen, F immer mit Bild. M und E rechnen mit der π-Taste und runden auf eine Stelle nach dem Komma (Band „Taschenrechner erlaubt“); wer mit 3,14 rechnet, bekommt das Ergebnis auch als richtig. Vielfache von π gibt es nur auf E.
- Es heißt durchgehend Kreisausschnitt. Auf F steht „Winkel am Mittelpunkt“, ab G „Mittelpunktswinkel“, ab M „Bogenlänge“.
- Neue Bilder: farbiger Kreisbogen und Winkelbogen am Mittelpunkt, alle Bilder maßstäblich.
- 12 Heftaufgaben auf M und E, jede mit Kontrollwert. 9 neue Fehlvorstellungen zum Kreis.

## 0.99 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Quadratische Funktionen. Du zeichnest Parabeln, liest den Scheitelpunkt ab und erkennst, wie eine Parabel verschoben, gestreckt oder gestaucht ist.
- Du wandelst die Normalform in die Scheitelform um, berechnest Nullstellen und Schnittpunkte und beschreibst Brückenbögen, Würfe und Springbrunnen mit einer Parabel.
- Eine Parabel zeichnest du selbst: Tippe den Scheitel und auf jeder Seite zwei Punkte an. Schnittpunkte trägst du mit x und y in zwei Felder ein.

### Lehrkraft

- Klasse 9 Kapitel 5 „Quadratische Funktionen“ mit 15 Lernzielen und 360 Aufgaben (ADR 0082). Das ganze Kapitel ist Pflicht ab M, die allgemeine Form y = a(x − d)² + e ist ein Abstecher.
- F hat immer ein Bild und rechnet mit a = 1 und ganzen Zahlen, G mit negativen Zahlen und a = −1, 2 oder ½, M mit quadratischer Ergänzung und Lösungsformel, E mit Parametern, Diskriminante und Fehlersuche. Die Normalform heißt y = x² + px + q, f(x) kommt nicht vor. Den Taschenrechner gibt es nur in 5.7 auf M und E.
- Neue Eingaben: Parabel zeichnen im Koordinatensystem, Nullstellen mit „Nur eine Nullstelle“ und „Keine Nullstelle“, Schnittpunkte als Punkte mit x und y.
- 14 Heftaufgaben auf M und E, jede mit Kontrollwert.
- Zehn neue typische Fehler, zum Beispiel „Scheitel mit falschem Vorzeichen abgelesen“, „−x² wie (−x)² gerechnet“, „quadratische Ergänzung nicht wieder abgezogen“ und „nur die x-Werte der Schnittpunkte“.

## 0.98 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Satz des Pythagoras. Du berechnest im rechtwinkligen Dreieck die Hypotenuse und die Katheten, prüfst mit drei Seitenlängen den rechten Winkel und bestimmst Entfernungen im Koordinatensystem.
- Du findest das rechtwinklige Dreieck auch in Rechteck, Raute und Trapez, im Quader und in der Pyramide. Als Abstecher gibt es den Beweis, die Umkehrung und Formeln mit Variablen.
- Steht über einer Aufgabe das grüne Band „Taschenrechner erlaubt“, darfst du ihn benutzen. Dann rundest du auf eine Stelle nach dem Komma. Ohne das Band gehen alle Wurzeln im Kopf auf.

### Lehrkraft

- Klasse 9 Kapitel 4 „Satz des Pythagoras“ mit 11 Lernzielen und 264 Aufgaben (ADR 0081). 4.1 bis 4.4 sind Pflicht für alle Niveaus, Beweis, Umkehrung und Formeln sind Abstecher.
- F und G rechnen ohne Taschenrechner, nur mit pythagoreischen Zahlen (auf G auch 1,5-2-2,5). M und E haben das Band „Taschenrechner erlaubt“ und runden auf eine Stelle nach dem Komma; E gibt auch genaue Wurzeln ein. Nach einem Rechenschritt zählt nur der genau gerundete Wert. Nach mehreren Schritten steht „Runde erst am Ende“, und 0,1 daneben gilt als richtig.
- F hat immer ein Bild mit farbigem Dreieck. Die Raumdiagonale rechnet G gelenkt in zwei Schritten als „Strecke von A nach G“, M frei; Pyramide mit Höhe und Seitenhöhe ab M, die Seitenkante auf E. Kein Kathetensatz, kein Höhensatz, kein Kegel, kein Volumen. Alle Figuren und Körper sind maßstabsgetreu.
- 12 Heftaufgaben auf M und E, jede mit Kontrollwert.
- Zehn neue typische Fehler, zum Beispiel „√(a² + b²) = a + b“, „Quadrate addiert, obwohl eine Kathete gesucht ist“, „ganze statt halbe Grundseite“ und „Flächendiagonale statt Raumdiagonale“.

## 0.97 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Ähnlichkeit. Du vergrößerst und verkleinerst Figuren am Karogitter, rechnest mit dem Maßstab und erkennst ähnliche Figuren.
- Dazu kommen die Ähnlichkeitssätze für Dreiecke, die Strahlensätze und als Abstecher die zentrische Streckung. Bei Schatten, Lochkamera und Flussbreite rechnest du mit ähnlichen Dreiecken.
- An Strahlensatzfiguren stehen die Längen an Maßlinien neben den Strahlen. So siehst du, ob eine Länge ab S gemeint ist oder nur ein Abschnitt.

### Lehrkraft

- Klasse 9 Kapitel 3 „Ähnlichkeit“ mit 9 Lernzielen und 216 Aufgaben (ADR 0080). 3.1 bis 3.4 sind Pflicht ab M, die zentrische Streckung ist ein Abstecher.
- F arbeitet am Karogitter mit den Faktoren 2, 3 und ½, G mit 1,5 und 0,5, M mit höchstens einer Nachkommastelle, E auch mit Brüchen. Strahlensätze auf F und G nur in der V-Figur, die X-Figur ab M, die Umkehrung nur auf E. Kein Taschenrechner, kein Pythagoras. Alle Figuren sind maßstabsgetreu.
- 10 Heftaufgaben auf M und E, jede mit Kontrollwert.
- Acht neue typische Fehler, zum Beispiel „zu jeder Seite dieselbe Zahl addiert“, „Fläche wächst mit k statt mit k · k“, „Abschnitt statt ganzer Strecke beim 2. Strahlensatz“ und „Strahlensatz ohne Parallelen“.

## 0.96 vom 03.12.2026

### Schüler

- Klasse 9 hat ein neues Kapitel: Quadratische Gleichungen. Du löst Gleichungen wie x² = 49, klammerst aus, ergänzt quadratisch und rechnest mit der Lösungsformel.
- Für die Lösungen gibt es zwei Felder: x₁ und x₂. Die Reihenfolge ist egal. Hat die Gleichung nur eine oder keine Lösung, tippst du auf „Nur eine Lösung“ oder „Keine Lösung“.
- Dazu kommen Bruchgleichungen und zwei Abstecher: der Satz von Vieta und Wurzelgleichungen. Bei Wurzelgleichungen gehört die Probe immer dazu.

### Lehrkraft

- Klasse 9 Kapitel 2 „Quadratische Gleichungen“ mit 10 Lernzielen und 240 Aufgaben (ADR 0079). 2.1 bis 2.4 sind Pflicht ab M, der Satz von Vieta und Wurzelgleichungen sind Abstecher.
- Es gilt nur die Lösungsformel für x² + px + q = 0. F arbeitet mit Bild oder Tabelle und natürlichen Zahlen, G mit ganzen Zahlen, M mit Brüchen, Dezimalzahlen und der Diskriminante, E mit Parametern, Fehlersuche und Lösungen wie −2 + √5. Kein Taschenrechner, keine Lösungsmenge in Mengenschreibweise.
- Neue Eingabe „Lösungen“ mit zwei Feldern. Nur eine von zwei Lösungen oder vertauschte Vorzeichen werden als typischer Fehler erkannt. 12 Heftaufgaben auf M und E.
- Siebzehn neue typische Fehler, zum Beispiel „nur die positive Lösung“, „durch x geteilt“, „p ohne Vorzeichen abgelesen“, „Summe und Produkt bei Vieta verwechselt“ und „Scheinlösung nicht bemerkt“.
- Behoben in Kapitel 1: In der Stellenwerttafel zu 10⁻⁵ und 0,00042 fehlte die Überschrift der letzten Spalte.

## 0.95 vom 02.12.2026

### Schüler

- Klasse 9 ist da. Das erste Kapitel heißt „Potenzen. Wurzeln“: Potenzen, Zehnerpotenzen, Quadratwurzeln, Kubikwurzeln und n-te Wurzeln.
- In der Term-Eingabe gibt es eine Taste √. Schreibst du √50 statt 5√2, sagt dir das Dashboard, dass du die Wurzel noch vereinfachen sollst. Das kostet keinen Versuch.
- Wurzeln stehen mit Strich über der Zahl, wie im Heft. Beim Runden einer Wurzel ist ein Wert knapp daneben „fast richtig“.

### Lehrkraft

- Klasse 9 mit Jahresplan nach Schnittpunkt 9 (8 Kapitel) und Kapitel 1 „Potenzen. Wurzeln“ mit 16 Lernzielen und 384 Aufgaben (ADR 0078). 1.5 und 1.6 sind Pflicht ab M, Heron und „rational, nicht rational“ sind Abstecher.
- F hat immer ein Bild und rechnet mit natürlichen Zahlen, E rechnet mit Variablen unter der Wurzel. Kein Taschenrechner. 12 Heftaufgaben auf M und E.
- Zwanzig neue typische Fehler, zum Beispiel „−3² = 9“, „10⁻³ = −1000“, „√16 = 8“ und „√9 + √16 = √25“.
- Dezimalzahlen dürfen jetzt sechs Nachkommastellen haben (für 10⁻⁵ = 0,00001).

## 0.94 vom 02.12.2026

### Schüler

- Klasse 8 hat ein neues Kapitel: Daten. Du zählst Daten aus, bestimmst Kenngrößen wie den Modalwert und liest Säulen-, Kreis- und Liniendiagramme.
- Du lernst, woran man ein Diagramm erkennt, das täuscht. Schau zuerst auf die Achse.
- Neu sind Rangliste, Quartile und Boxplots. Einen Boxplot zeichnest du, indem du fünf Striche an die Skala setzt.

### Lehrkraft

- Klasse 8 Kapitel 7 „Daten“ mit 9 Lernzielen und 216 Aufgaben (ADR 0077). Damit ist Klasse 8 vollständig: 7 Kapitel, 90 Lernziele, 2160 Aufgaben.
- Es heißt „Diagramm“ und „Kenngröße“ wie in Klasse 5 und 6, nicht „Schaubild“ und „Kennwert“ wie im Buch. Beim Quartil gehört der Zentralwert bei ungerader Anzahl zu keiner Hälfte.
- 14 Heftaufgaben auf M und E: Diagramme und Boxplots zeichnen, Rangliste aufschreiben. Kein Taschenrechner.
- Elf neue typische Fehler, zum Beispiel „Zentralwert bei den Hälften mitgezählt“, „Quartilsabstand mit Spannweite verwechselt“ und „lange Box heißt viele Werte“.

## 0.93 vom 02.12.2026

### Schüler

- Klasse 8 hat ein neues Kapitel: Prismen. Du erkennst Prismen, prüfst und ergänzt Netze und Schrägbilder und berechnest Oberflächeninhalt und Volumen.
- Netze und Schrägbilder ergänzt du im Karogitter. Ganze Zeichnungen gehören ins Heft, das steht dann im Heftband.
- Zwei Abstecher: zusammengesetzte Körper und „Wer findet das größte Prisma?“.

### Lehrkraft

- Klasse 8 Kapitel 6 „Prismen“ mit 12 Lernzielen und 288 Aufgaben (ADR 0076). Nur gerade Prismen, schräge Seiten sind gegeben, alle Ergebnisse gehen ohne Taschenrechner auf.
- 16 Heftaufgaben: Netz und Schrägbild zeichnen (G, M, E), dazu je zwei Sachaufgaben zu Oberflächeninhalt und Volumen (M, E).
- Acht neue typische Fehler, zum Beispiel „Höhe im Dreieck statt Körperhöhe“ und „Grundflächen vergessen“.

## 0.92 vom 02.12.2026

### Schüler

- In Klasse 5 beginnt jeder Auftrag mit einem Verb wie „Berechne“, „Kreuze an“ oder „Gib an“. Fragen wie „Wie viele sind es?“ gibt es dort nicht mehr.
- Auf Bronze und Silber heißt es „Trage die fehlende Zahl ein.“ statt „Ergänze“.

### Lehrkraft

- Operator am Satzanfang in Klasse 5 nachgezogen (ADR 0075). Die Kennungen der Aufgaben bleiben gleich, nur der Wortlaut ändert sich. Die Poolprüfung prüft das jetzt auch für Klasse 5.

## 0.91 vom 02.12.2026

### Schüler

- Antworten wie „Stimmt.“ nennen jetzt kurz den Grund.
- Ein Wort, das du antippst, wird direkt darunter erklärt. Die Erklärung verdeckt nichts mehr.
- Bei Heftaufgaben steht nur noch: „Heftaufgabe: Gib danach nur dein Ergebnis ein.“
- Temperaturen stehen in °C.
- Bei Sachaufgaben mit fehlender Angabe kommt Teil b erst nach Teil a.
- Die Lösung steht in derselben Form wie die Aufgabe, zum Beispiel als gemischte Zahl.

### Lehrkraft

- Reste aus dem Audit aus Schülersicht (ADR 0074), alle außer L167.
- Schwierige Aufgaben auf E mit mehreren Schritten haben jetzt einen ersten Schritt als Hilfe.
- Aufgaben, die sich nur im Namen unterschieden, sind ersetzt. Ein Test findet solche Dubletten.
- Bilder: Geraden bis zum Rand, Raster bei Ansichten zugeschnitten, kein verdeckter Würfel auf G, Gradnetz ohne Text auf dem Nullmeridian.
- Zwölf lange Aufgabentexte gekürzt.

## 0.90 vom 02.12.2026

### Schüler

- In Klasse 6 Kapitel 1 und 2 und in Klasse 7 Kapitel 1 und 2 beginnt jeder Auftrag mit einem Verb wie „Berechne“, „Kreuze an“ oder „Beurteile“. Fragen wie „Stimmt das?“ gibt es dort nicht mehr.
- Klasse 6 Kapitel 1 hat einen freiwilligen Abstecher: „Teiler und Teilbarkeit“. Er hängt hinter „Brüche kürzen“.
- In Klasse 7 Kapitel 1 gibt es neue Aufgaben zu typischen Stolperfallen: Beim Minus und beim Teilen darfst du nicht tauschen, und „abheben“ heißt Minus.
- In „Brüche und Größen“ gibt es auf Purpur Aufgaben zu Verhältnissen wie 2 : 3.

### Lehrkraft

- Operator am Satzanfang in 6.1, 6.2, 7.1 und 7.2 nachgezogen (ADR 0073). Die Kennungen der Aufgaben bleiben gleich, nur der Wortlaut ändert sich.
- Abstecher 6.1.X1 „Teiler und Teilbarkeit“: ein Lernziel, 24 Aufgaben, 6 je Niveau. Teiler, Teilbarkeitsregeln, Primzahlen, ab M Primfaktorzerlegung und kleinstes gemeinsames Vielfaches.
- Stolpersteine aus der Niveauübersicht Klasse 7 Kapitel 1: Rechengesetze auf Minus und Geteilt übertragen (4 Aufgaben) und Kontoaufgaben mit „abheben“ (3 Aufgaben, neue Fehlvorstellung „abheben addiert“). Sie ersetzen bestehende Aufgaben, das Kapitel hat weiter 480.
- Klasse 6 Kapitel 1.5: Vier Aufgaben auf E prüfen, ob ein Verhältnis als Anteil gelesen wird.
- Behoben: In einer Aufgabe zu Körpern stand „${k}“ statt eines Namens.

## 0.89 vom 02.12.2026

### Schüler

- Klasse 8 hat ein fünftes Kapitel: „Prozente und Zinsen“.
- Zuerst rechnest du mit Prozenten in neuen Zusammenhängen: Rabatt, Mehrwertsteuer, Skonto und Anteile von Anteilen.
- Du berechnest neue Werte, wenn etwas um einige Prozent steigt oder sinkt, und rechnest auch zurück auf den alten Wert.
- Du lernst, wie eine Bank Zinsen berechnet: für ein Jahr, für Monate und für Tage. Die Bank rechnet mit 30 Tagen im Monat und 360 Tagen im Jahr.
- Am Ende rechnest du mit Zinseszinsen: Zinsen, die auf dem Konto bleiben, bringen im nächsten Jahr selbst Zinsen.
- Ab dem Spiel um Gold steht in jeder Aufgabe, dass du den Taschenrechner nutzen darfst.

### Lehrkraft

- Klasse 8 Kapitel 5 „Prozente und Zinsen“ ist gebaut: 5 Meilensteine (5.1 bis 5.5), 10 Lernziele, 240 Aufgaben, 6 je Niveau. Das Kapitel setzt Klasse 7 Kapitel 7 voraus und nutzt neue Zusammenhänge und Zahlen.
- Stufen: F rechnet immer am Prozentband, in der Dreisatztabelle oder in einer Tabelle, mit bequemen Prozentsätzen und ganzen Euro. G rechnet mit ganzen Prozentsätzen über den Dreisatz. M rechnet mit dem Faktor q, der Zinsformel und Dezimalzahlen. E rechnet rückwärts und mehrstufig, sucht Fehler und begründet.
- Taschenrechner: Ab M steht der Satz „Du darfst den Taschenrechner nutzen.“ in jeder Aufgabe, auf F und G nie. F und G sind ohne Taschenrechner lösbar.
- Geld wird auf Cent gerundet. Muss gerundet werden, sagt es der Auftrag („Runde auf Cent.“). „12,5“ und „12,50“ zählen beide.
- Vermehrter und verminderter Grundwert: F und G schreiben „100 % + 20 % = 120 %“, ab M steht der Wachstums- oder Abnahmefaktor q. Zurück auf den alten Wert rechnen F und G am Prozentband oder in der Dreisatztabelle, ab M durch q.
- Zinsrechnung: K, Z und p % mit Z = K · p : 100, für Monate · m : 12, für Tage · t : 360. Die Bank rechnet jeden Monat mit 30 Tagen und das Jahr mit 360 Tagen. F und G rechnen mit ganzen Monaten, einem halben Jahr und einem Vierteljahr oder mit runden Tageszahlen in der Dreisatztabelle, M mit einer vorgegebenen Zahl von Tagen. Nur E zählt die Zinstage zwischen zwei Daten und rechnet mit dem Dispokredit.
- Zinseszinsen: F rechnet zwei Jahre mit 10 % in einer Tabelle, G bis drei Jahre mit Ergebnissen, die auf Cent aufgehen, M mit Kₙ = K₀ · qⁿ bis 10 Jahre. E sucht das Anfangskapital, rechnet mit wechselnden Zinssätzen und bestimmt Laufzeiten durch Probieren. Einen Logarithmus gibt es nicht.
- Wortspeicher: „Zinsen“, „Zinssatz“ und „Guthaben“ stehen für alle Stufen, „Kapital“, „Kredit“ und „Jahreszinsen“ ab G, „Zinsformel“, „Bankjahr“ und „Zinsfaktor“ ab M, „Dispokredit“ auf E.
- 10 Heftaufgaben: in jedem zweiten Lernziel eine auf M und eine auf E. Der Auftrag beginnt mit „Im Heft:“, eingetippt wird das Ergebnis.
- Sechs neue Fehlvorstellungen beginnen mit `zins-`, zum Beispiel „Zinsen für das ganze Jahr statt für die Monate“, „mit 365 Tagen gerechnet“ und „Zinseszinsen wie einfache Zinsen gerechnet“.

## 0.88 vom 02.12.2026

### Schüler

- Klasse 6, Flächenberechnungen: Tippst du beim Flächeninhalt aus Versehen den Umfang ein, bekommst du jetzt den passenden Hinweis.

### Lehrkraft

- Klasse 6 Kapitel 10: Der typische Fehler „Umfang statt Flächeninhalt“ bei Dreieck, Parallelogramm und Kreis war mit einer falschen Maßzahl hinterlegt (zum Beispiel 0,056 m² statt 56 m²). Er wird jetzt erkannt und der Fehlvorstellung zugeordnet. Betroffen sind 22 Aufgaben; Lösungen und Aufgabentexte sind unverändert, eine falsche Antwort in einer Fehlersuche nennt jetzt eine andere Zahl.

## 0.87 vom 02.12.2026

### Schüler

- Klasse 8 hat ein viertes Kapitel: „Lineare Gleichungssysteme“. Du suchst das Zahlenpaar, das zwei Gleichungen zugleich löst.
- Zuerst löst du mit Wertetabellen und am Bild: Die Lösung ist der Schnittpunkt der beiden Geraden.
- Dann lernst du drei Rechenwege: das Gleichsetzungsverfahren, das Einsetzungsverfahren und das Additionsverfahren.
- Die Lösung schreibst du als Zahlenpaar (x; y). Mit der Punktprobe prüfst du sie in beiden Gleichungen.
- Du zeichnest jetzt auch zwei Geraden in ein Koordinatensystem und liest den Schnittpunkt ab.
- Am Ende findest du heraus, ob ein Gleichungssystem keine Lösung, genau eine Lösung oder unendlich viele Lösungen hat.

### Lehrkraft

- Klasse 8 Kapitel 4 „Lineare Gleichungssysteme“ ist gebaut: 6 Meilensteine (4.1 bis 4.6), 12 Lernziele, 288 Aufgaben, 6 je Niveau. Alle Unterkapitel sind Pflicht ab M, haben aber Aufgaben auf allen vier Stufen.
- Schreibweise: Die Gleichungen heißen (1) und (2), die Lösung ist das Zahlenpaar (x; y), der Schnittpunkt S(x|y). Die Mengenschreibweise L = {…} kommt nicht vor.
- Stufen: F arbeitet immer mit Bild oder Wertetabelle, mit natürlichen Zahlen und fertigen Gleichungen der Form y = … G rechnet mit ganzen Zahlen. M formt erst um und löst Sachaufgaben. E rechnet mit Brüchen, ordnet Gleichungen wie 8x + 3y − 47 = 0, arbeitet mit Parametern, sucht Fehler und begründet.
- Der geführte Weg hat vier Teile: Ansatz (die neue Gleichung mit einer Variablen), Umformungskette, zweite Variable, Zahlenpaar. Auf F entfällt die Kette, auf G wählt das Kind die Umformung aus einer Liste.
- Die Punktprobe ist ein eigener Teil: fest in 4.2, in den drei Verfahren ab G bei mindestens 2 von 6 Aufgaben je Stufe.
- Additionsverfahren: F und G addieren oder subtrahieren passende Gleichungen, M vervielfacht eine Gleichung, E beide oder ordnet erst. Ab M wählt das Kind in 4.5 auch selbst ein Verfahren.
- Lösungsvielfalt: F und G entscheiden am Bild, M an Steigung und y-Achsenabschnitt (ab M heißen zwei gleiche Geraden „identisch“), E rechnet bis 0 = 5 oder 0 = 0 und bestimmt Parameter.
- Sachaufgaben gibt es ab M: Das Kind wählt, wofür x und y stehen, dann das passende Gleichungssystem, und am Ende den Antwortsatz.
- 24 Heftaufgaben, je Lernziel eine auf M und eine auf E. Der Auftrag beginnt mit „Im Heft:“, eingetippt wird ein Kontrollwert.
- Acht neue Fehlvorstellungen beginnen mit `lgs-`, zum Beispiel „Zahlenpaar vertauscht“, „nur eine Variable berechnet“ und „ohne Klammer eingesetzt“.
- In Koordinatensystemen weicht ein Geradenname jetzt auch den Zahlen an den Achsen aus.

## 0.86 vom 02.12.2026

### Schüler

- Klasse 8 hat ein drittes Kapitel: „Lineare Funktionen“. Du liest Schaubilder, füllst Wertetabellen aus und rechnest mit Funktionsgleichungen.
- Eine Gerade zeichnest du mit zwei Punkten: Tippe zwei Gitterpunkte an, das Programm zieht die Linie.
- Am Steigungsdreieck liest du die Steigung ab: erst nach rechts, dann nach oben oder unten.
- Neu ist das Koordinatensystem mit vier Feldern. Links und unten stehen die negativen Zahlen.
- Ab der Stufe M tippst du die Gleichung selbst ein, zum Beispiel 2x + 3. Jede richtige Schreibweise zählt.
- In drei Abstechern geht es um Geschichten zu Schaubildern, um Zuordnungen ohne Funktion und um Strom aus Sonne und Wind.

### Lehrkraft

- Klasse 8 Kapitel 3 „Lineare Funktionen“ ist gebaut: 7 Meilensteine und 3 Abstecher (Schaubilder erzählen Geschichten, Nicht alle Zuordnungen sind Funktionen, Erneuerbare Energien), 17 Lernziele, 408 Aufgaben, 6 je Niveau.
- Begriffe: „Funktion“ ist die eindeutige Zuordnung. Es heißt „Schaubild“ und „Nullpunkt“, geschrieben wird nur y = mx + b, nie f(x).
- Stufen: F rechnet mit natürlichen Zahlen und immer am Bild, das Steigungsdreieck geht 1 nach rechts. G rechnet mit ganzen Zahlen in vier Quadranten. M bringt Bruch- und Dezimalsteigungen, Rückwärtsaufgaben und Sachaufgaben. E begründet, sucht Fehler und beurteilt die Grenzen eines Modells.
- 3.3 bis 3.6 sind Pflicht ab M, haben aber Aufgaben auf allen vier Stufen.
- Die Funktionsgleichung ist auf F und G eine Lücke (y = ☐x + ☐). Ab M tippt das Kind die rechte Seite, jede gleichwertige Form zählt, auch die ungekürzte Bruchsteigung.
- Geraden werden durch zwei Gitterpunkte gezeichnet, jedes Paar auf der richtigen Geraden zählt. Senkrechte Geraden erkennen F und G am Bild, ab M gilt m₁ · m₂ = −1.
- Den Schnittpunkt zweier Geraden liest man ab oder findet ihn durch Probieren. Gerechnet wird er erst in Kapitel 4.
- Die Zahlen im Abstecher „Erneuerbare Energien“ sind plausibel, aber nicht amtlich.
- 28 Heftaufgaben tragen das Heftband: je Meilenstein-Lernziel eine auf M und eine auf E, keine im Abstecher.
- 10 neue Fehlvorstellungen, zum Beispiel „Steigung als Kehrwert“, „b auf der x-Achse gesucht“, „Grundgebühr vergessen“, „m und b vertauscht“ und „Schaubild als Bild der Situation gelesen“.
- Bildkarten mit Koordinatensystem stehen jetzt zu zweit nebeneinander, damit jedes Bild ganz in seiner Karte bleibt.

## 0.85 vom 01.12.2026

### Schüler

- Klasse 8 hat ein zweites Kapitel: „Umfang und Flächeninhalt“. Du rechnest mit Rechteck, Quadrat, Dreieck, Parallelogramm, Trapez, Drachenviereck und Raute.
- Bei jeder Figur kommt auch der Umfang vor. Die Höhe gehört nicht zum Umfang.
- Vielecke zerlegst du in Teile, die du schon kennst. Oder du ergänzt sie zu einem Rechteck und ziehst ab, was fehlt.
- Neu ist das Koordinatensystem: Die Länge einer Seite ist der Abstand zwischen zwei Ecken.
- Ab der Stufe M wählst du die Einheit selbst. Achte auf cm und cm².

### Lehrkraft

- Klasse 8 Kapitel 2 „Umfang und Flächeninhalt“ ist gebaut: 5 Meilensteine und 2 Abstecher (Drachen und Raute, Formeln durch Falten), 12 Lernziele, 288 Aufgaben, 6 je Niveau.
- Alle vier Stufen: F zählt am Raster und rechnet mit ganzen Zahlen, immer mit Bild. G rechnet an der Skizze mit ganzen Zahlen. M rechnet mit Dezimalzahlen, gemischten Einheiten, rückwärts und mit der Höhe außerhalb. E rechnet mit Seiten als Termen, stellt Formeln um, begründet und sucht Fehler.
- Formeln mit Buchstaben stehen mit Bruchstrich und Hochzahl, zum Beispiel A = a² und die Dreiecksformel mit g · h über 2. Die Mittellinie beim Trapez kommt nur auf E vor.
- Der Umfang kommt bei jeder Figur vor. Schräge Seiten sind im Bild beschriftet, gerechnet wird nie mit dem Satz des Pythagoras.
- „Formeln durch Falten“ ist eine Bildfolge. Einen Auftrag zum Falten mit Papier gibt es nicht.
- Vielecke sind geradlinig, auf E kommt das regelmäßige Sechseck dazu. Ar und Hektar stehen nur in Sachaufgaben auf M und E.
- 24 Heftaufgaben auf M und E tragen das Heftband. Zeichenaufträge gibt es nicht.
- 5 neue Fehlvorstellungen: „Seite beim Umfang vergessen“, „Höhe im Umfang mitgezählt“, „Diagonale statt Seite“, „gefaltetes Rechteck nicht verdoppelt“ und „Koordinate statt Länge“.
- Behoben: Eine Aufgabe in Klasse 7 Kapitel 7 (Prozente) wurde bei jedem Erzeugen anders gewürfelt. Sie ist jetzt wie alle anderen fest.

## 0.84 vom 01.12.2026

### Schüler

- Klasse 8 ist da. Das erste Kapitel heißt „Terme und Gleichungen“: ausmultiplizieren, ausklammern, binomische Formeln, Gleichungen mit Klammern, Bruchgleichungen und Formeln.
- Bei Bruchgleichungen gibst du zuerst an, welche Zahl x nicht sein darf. Dann löst du die Gleichung.
- Bei Ungleichungen wählst du am Ende das Zeichen und tippst die Zahl. Die Zahlengerade zeigt dir die Lösungen.
- Beim Faktorisieren tippst du ein Produkt, zum Beispiel (x + 3) · (x − 3).
- Einen Bruch vor dem x tippst du mit dem Schrägstrich: 1/4x wird zu ¼ mal x.

### Lehrkraft

- Klasse 8 hat einen Jahresplan mit sieben Kapiteln nach Schnittpunkt 8. Gebaut ist Kapitel 1 „Terme und Gleichungen“: 7 Meilensteine und 4 Abstecher (Binomische Formeln am Rechteck, Rechentricks, Ungleichungen, Verhältnisgleichungen), 18 Lernziele, 432 Aufgaben, 6 je Niveau. Die Einheiten 1.2, 1.3, 1.4 und 1.6 sind Pflicht ab M, wie das Sternchen im Buch.
- Die Stufen folgen den Kopiervorlagen „Was kann ich?“: G wie KV 16 und 17, M wie KV 18 und 19, E wie KV 20 und 21. F liegt darunter und hat in jeder Aufgabe ein Bild.
- Bruchgleichungen: G nennt die nicht erlaubte Zahl, ab M wählen die Kinder die Definitionsmenge D = ℚ \ {…}, auf E gibt es Scheinlösungen. Eine Lösungsmenge wird nicht verlangt.
- Formeln: nur bekannte Formeln (Rechteck, Quadrat, Quader, Prozentwert, s = v · t, Preise, Dreieck nur auf E). Umstellen ab M.
- 24 Heftaufgaben auf M und E tragen das Heftband.
- Im Termfeld ist „/“ direkt hinter einer ganzen Zahl jetzt ein Bruchstrich (1/4x heißt ein Viertel mal x). Hinter einer Variable oder Klammer bleibt es ein Geteiltzeichen. Das gilt auch in Klasse 7.
- 19 neue Fehlvorstellungen, zum Beispiel „mittleres Glied vergessen“, „nicht jedes Glied mit dem Hauptnenner multipliziert“ und „Zeichen nicht gedreht“.

## 0.83 vom 01.12.2026

### Schüler

- Vierecke in Klasse 7: Bei „Von einem Viereck weißt du nur das“ kreuzt du jetzt alle Namen an, die sicher passen. Das können mehrere sein. Die Eigenschaften stehen untereinander.
- Bei Aufgaben mit Diagonalen steht jetzt immer dabei, welche Diagonale gemeint ist, zum Beispiel „Die Diagonale AC hat die Länge e = 10 cm“.

### Lehrkraft

- Kapitel 5 der Klasse 7 (Vierecke): Drei gemeldete Aufgaben und 14 gleichartige sind klarer gefasst. Steckbriefe sind jetzt Mehrfachauswahlen „Kreuze alle Namen an, die sicher passen“, weil auf ein Quadrat auch Rechteck, Raute und Parallelogramm sicher passen. Das Trapez im Steckbrief hat jetzt „genau ein Paar paralleler Seiten“. Die Diagonalen e und f werden im Text mit ihren Endpunkten genannt. Die Bilder sind unverändert, bei den fünf Steckbriefen zählen jetzt auch die allgemeineren Namen als richtig. Gemeldete und gesperrte Aufgaben kannst du im Admin-Dashboard wieder freigeben.

## 0.82 vom 01.12.2026

### Schüler

- In Bildern mit Kästchen ist jetzt jedes Kästchen der Figur einzeln zu sehen. Vorher fehlte manchmal eine Linie, und zwei Kästchen sahen aus wie eines.

### Lehrkraft

- Kapitel 8 der Klasse 5 (Flächeninhalt und Umfang): In 42 Aufgaben mit Raster fehlte auf der Figur die Linie zwischen zwei Kästchen. Sie ist jetzt da. Gemeldete und gesperrte Aufgaben kannst du im Admin-Dashboard wieder freigeben.

## 0.81 vom 01.12.2026

### Schüler

- Die Münzen für einen Sonderauftrag gibt es jetzt, wenn mindestens die Hälfte der Aufgaben richtig ist. Das steht auch auf dem Brief.
- Nach einer sicheren, aber falschen Antwort steht nur noch der Hinweis für dich da, kein Text für die Lehrkraft mehr.

### Lehrkraft

- Dritte von drei Versionen zum Audit aus Lehrersicht (ADR 0067): Live-Ansicht und Berichte.
- Bereich „Jetzt“: Ab 1280 Pixeln Breite steht der Klassenraum neben Akut-Zone und Impulsen. Ab vier Einträgen sind die Akut-Karten einzeilig und klappen über den Pfeil auf. Hilferufe zur selben Aufgabe stehen gebündelt unter der Aufgabe. Ein Hilferuf, der länger als 10 Minuten wartet, ist rot.
- Die Ansicht aktualisiert sich jetzt auch, während ein Nachrichten- oder Sonderauftragsfeld offen ist. Der getippte Text und die Schreibmarke bleiben stehen.
- Start: Montag bis Freitag zwischen 7 und 16 Uhr öffnet eine Klasse im Bereich „Jetzt“, auch bevor das erste Kind angemeldet ist.
- Aktuelles Kapitel: Ist das Tor noch zu, fragt das Dashboard nach. „Tor für alle öffnen“ öffnet es wie bisher, „Nur anzeigen“ zeigt dir das Kapitel, ohne dass sich für die Kinder etwas ändert.
- Tafelbild: Das Bild der Aufgabe steht jetzt mit an der Tafel. Negative Antworten haben ein echtes Minuszeichen.
- Schülerfenster: Die Notiz zum Kind steht jetzt oben im Fenster, das sich im Bereich „Jetzt“ beim Klick auf den Namen öffnet.
- Neu: Hinter dem Fragezeichen in der Kopfzeile steht die Seite „Erste Stunde mit dieser Klasse“, gedacht für Vertretungen.
- Neu: Elternbericht als PDF, eine Seite in Alltagssprache, ohne Anforderungsbereiche, Prozentwerte und Notiz. Der Diagnosebericht druckt die Notiz nur noch mit dem Haken „mit Notiz“.
- Klassenbericht: gesetzt für A4 quer, mit einer Lernstandstabelle je Kapitel, in dem gearbeitet wurde.
- Sonderauftrag: Die Belohnung gibt es erst, wenn mindestens die Hälfte der Aufgaben richtig ist.
- Administrator: Der Text zur Testklasse sagt jetzt richtig, dass nur der Administrator Münzgaben schickt. Die Aufgabenanalyse stürzt nicht mehr ab, wenn eine Auswahlantwort als Text gespeichert ist.

## 0.80 vom 01.12.2026

### Schüler

- Viele Hinweise nach einem Fehler passen jetzt besser zu deinem Fehler, zum Beispiel beim Runden, beim Maßstab und bei Brüchen.
- Tipps und Lösungsschritte nennen jetzt die Zahlen aus deiner Aufgabe. Wo ein allgemeines Beispiel steht, steht „zum Beispiel“ dabei.
- In Klasse 6 gehört der Dreisatz jetzt für alle zum Kapitel „Zuordnungen“.
- In Klasse 7 steht beim Teilen durch einen Term eine Klammer: 30ab : (6a).

### Lehrkraft

- Zweite von drei Versionen zum Audit aus Lehrersicht (ADR 0067): Texte und Zuordnungen.
- Fehlvorstellungskatalog: Die fachlich falschen oder zu engen Hinweise sind korrigiert (Ganzes und Teil, Maßstab, Rechengesetze, parallel, Durchmesser, Flächeneinheit, Runden, Einheiten angleichen, Sachaufgabe, Zahlenstrahl, römische Zeichen, Bruchvergleich).
- Vier neue Fehlvorstellungen ersetzen unpassende Sammeletiketten: „Grenzen mitgezählt“, „Angaben vertauscht“, „Vorzahlen multipliziert“ und „Ergebnis nicht gerundet“. „Sonderfall übersehen“ und „gestreckter Winkel“ hängen nur noch an Antworten, die dazu passen.
- Einzelne Aufgaben korrigiert, unter anderem 7.6.3-A1-G-06 (ein Fehlschluss galt als richtig), 7.3.3-P2 (Division durch ein Produkt ohne Klammer, Merkzettel), Tipps mit Zahlen aus anderen Aufgaben in 5.2, 5.6, 6.1, 6.7 und 7.6 und allgemeine Lösungsschritte in 7.4, 7.5 und 7.8.
- Klasse 6: Der Meilenstein 6.7.6 „Dreisatz“ ist für alle Niveaustufen Pflicht. Kinder mit Zielniveau F oder G, die das Kapitel schon als geschafft hatten, bekommen ihn jetzt angeboten.
- Bei den übrigen Meilensteinen mit „Pflicht ab M“ (6.3.2, 6.3.3, 7.2.1, 7.2.5) nennt der Impuls „Kapitel fertig“ die Kinder, die den Meilenstein nicht bearbeitet haben.
- Vier neue Prüfungen in der Testreihe schützen künftige Kapitel: Zahlen im Lösungsschritt stammen aus der Aufgabe, kein ausgerechnetes Beispiel wortgleich bei mehreren Aufgaben, jede Fehlvorstellung nur in geprüften Kapiteln und nur an passenden Aufgaben.

## 0.79 vom 01.12.2026

### Schüler

- Für dich ändert sich am Spiel nichts: Siegel, Kronen und Münzen bekommst du wie bisher.
- „Das kannst du jetzt“ erscheint erst, wenn du einen Fehler an Aufgaben überwunden hast, in denen er wirklich vorkommen kann.

### Lehrkraft

- Erste von drei Versionen zum Audit aus Lehrersicht (ADR 0067): die Rechenregeln der Auswertung.
- Lösungsquote: Die Hauptzahl zählt jetzt überall „im ersten Versuch richtig“. „Am Ende richtig“ steht klein daneben. Einstiegscheck und Rückblick zählen nicht mit.
- Neuer Lernzielstand „Siegel mit Anlauf“: Das Kind hat das Siegel, aber weniger als zwei der Aufgaben im ersten Versuch gelöst. In der Heatmap ist das Feld heller, in den Kennzahlen wird es getrennt gezählt. Das Kind sieht davon nichts.
- Raten wird vor „kommt nicht weiter“ geprüft. Wer vermutlich rät, bekommt keine Tempo-Marke und wird weder als Schnellläufer noch als Lernbegleiter vorgeschlagen. Das Tempo wird nur mit Kindern desselben Niveaus verglichen.
- Mindestzahlen: Ein typischer Fehler gilt erst als aktiv, wenn er in zwei verschiedenen Aufgaben vorkam. Der Mini-Workshop wertet nur die laufende Stunde und nicht den Einstiegscheck. Das Aufgabenprofil gibt es ab 6 Bearbeitungen, „zum Prüfen markiert“ ab 5. Darunter steht „zu wenig Daten“.
- „Überwunden“ zählt nur Aufgaben, bei denen die Fehlvorstellung hinterlegt ist.
- Die Karte heißt „Nutzung der Hilfekärtchen“ statt „Wirkung“. Der Tipp, der nach einem Fehlversuch von selbst erscheint, zählt nicht als gezogenes Kärtchen.
- Selbsteinschätzung: Als Abstieg zählt nur, wenn das Kind selbst eine niedrigere Krone wählt.
- Kennzahlen im Lernstand beziehen sich auf die gezeigten Kapitel, die Zahl fürs Schuljahr steht klein dahinter. Abstecher erscheinen nicht mehr als „0 von 26“.
- „Seit n Minuten keine Eingabe“ steht nur noch im Bereich Jetzt. Neu ist der Filter „Kann mehr“.
- „Im Flow“ und „still seit“ richten sich nach der letzten Eingabe an einer Aufgabe, nicht nach dem letzten Speichern.

## 0.78 vom 01.12.2026

### Schüler

- Neues Kapitel in Klasse 7: „Wahrscheinlichkeit“ mit 168 Aufgaben. Es geht um Würfel, Münzen, Glücksräder und Beutel mit Kugeln.
- Du erkennst Zufallsexperimente und schreibst alle möglichen Ergebnisse auf.
- Du wertest Versuchsreihen aus: Wie oft kam ein Ergebnis, und wie groß ist sein Anteil.
- Du berechnest Wahrscheinlichkeiten: Anzahl der günstigen Ergebnisse geteilt durch die Anzahl aller möglichen Ergebnisse.
- Du lernst: Der Zufall merkt sich nichts. Nach dreimal Kopf ist Zahl nicht wahrscheinlicher.
- Du prüfst, ob ein Spiel fair ist.
- In den Bildern trägt jede Kugel und jedes Feld einen Buchstaben oder eine Zahl. Du musst keine Farben unterscheiden.
- Auf Purpur gibt es den Abstecher „Zwei Würfel“ mit allen 36 Ergebnissen.

### Lehrkraft

- Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066): 8.1 Zufallsexperimente, 8.2 Wahrscheinlichkeiten, 8.3 Ereignisse, dazu der Abstecher „Zwei Würfel“ nur für E. Jeder Meilenstein hat 2 Lernziele mit je 24 Aufgaben (6 je Niveau), der Abstecher 24 Aufgaben auf E. Damit ist der Jahresplan Klasse 7 vollständig gebaut.
- Fachwörter: „Ergebnis“ und „Zufallsexperiment“ ab F, „Ereignis“, „Laplace-Experiment“ und „relative Häufigkeit“ ab G, „Gegenereignis“ und P(…) ab M, Mengenschreibweise nur auf E. In diesem Kapitel meint „Ergebnis“ in den Aufgaben nur das Ergebnis des Zufallsexperiments.
- Schreibweise: F und G geben Wahrscheinlichkeiten als vollständig gekürzten Bruch an, ab M auch als Dezimalzahl und in Prozent, gerundet nur auf E. Bei gerundeten Prozentangaben zählt auch der Wert mit einer Nachkommastelle (33 % und 33,3 %).
- Versuchsreihen sind als Tabelle vorgegeben; am Bildschirm wird nicht gewürfelt. Echtes Würfeln bleibt Sache des Unterrichts.
- Neue Bilder: Glücksrad, Gefäß mit Kugeln, Würfel und Münze. Mit verschieden großen Feldern am Glücksrad rechnet erst M (Winkel durch 360°); F und G erkennen nur, welche Farbe mehr Platz hat.
- Gezählt wird durch Auflisten und in der Tabelle (G bis 12, M bis 24 Möglichkeiten). Baumdiagramm, Pfadregeln und Erwartungswert kommen nicht vor.
- Sechs neue Fehlvorstellungen in der Aufgabenanalyse, darunter der Spielerfehlschluss, „zwei Farben, also 1⁄2“ und „(1|6) und (6|1) sind dasselbe“.
- Kein neues Antwortformat. 10 Heftaufgaben mit Kontrollwert, alle auf M und E.

## 0.77 vom 01.12.2026

### Schüler

- Neues Kapitel in Klasse 7: „Prozente“ mit 336 Aufgaben. Du rechnest mit dem Ganzen, dem Teil und den Prozenten.
- Neu ist das Prozentband: Oben stehen die Prozente, unten steht die Größe. Werte am selben Teilstrich gehören zusammen.
- Du berechnest den Prozentsatz, den Prozentwert und den Grundwert. Am Anfang hilft dir das Prozentband oder die Dreisatztabelle.
- Du vergleichst Anzahlen und Anteile: Mehr Kinder heißt nicht immer ein größerer Anteil.
- Du liest Streifen-, Balken- und Kreisdiagramme mit Prozenten und färbst einen Streifen passend.
- Im Abstecher rechnest du mit Rabatt, ab Gold auch mit Skonto und Mehrwertsteuer.
- Bei Heftaufgaben schreibst du deinen Rechenweg ins Heft oder zeichnest ein Diagramm und tippst einen Kontrollwert.

### Lehrkraft

- Klasse 7, Kapitel 7 „Prozente“ (ADR 0065): 7.1 Prozente, 7.2 Absoluter und relativer Vergleich, Abstecher Prozentband, 7.3 Prozentsatz, 7.4 Prozentwert, 7.5 Grundwert, 7.6 Prozentdiagramme, Abstecher Rabatt, Skonto und Mehrwertsteuer. Jeder Meilenstein hat 2 Lernziele, jeder Abstecher 1, je Lernziel 24 Aufgaben, 6 je Niveau.
- Fachwörter: Grundwert, Prozentwert und Prozentsatz stehen ab G. Auf F heißt es „das Ganze“, „der Teil“ und „die Prozente“. Prozentpunkte nur auf E.
- Alle drei Grundaufgaben sind Pflicht für alle Stufen, auch der Grundwert. F: jede Aufgabe mit Prozentband oder Dreisatztabelle mit vorgegebenen Rechenpfeilen. G: etwa die Hälfte mit Gerüst, Rechenpfeile selbst. M und E wählen den Weg selbst (Dreisatz, Formel oder Dezimalzahl).
- Staffelung der Prozentsätze: F 10, 25, 50, 75 und 100 %, G dazu 1 bis 5 % und Vielfache von 5, M beliebige ganze Prozentsätze, E auch gerundete Ergebnisse. Gerechnet wird ohne Taschenrechner, ab M mit bequemen Grundwerten.
- Über 100 % und prozentuale Veränderung ab M. Zwei Änderungen nacheinander, Prozentpunkte, Werbeaussagen und der Weg vom Bruttopreis zum Nettopreis nur auf E. Keine Zinsen.
- Das Prozentband ist neu als Bild und als Eingabe. Sonst kommt das Kapitel ohne neues Antwortformat aus; Streifen-, Balken- und Kreisdiagramm stammen aus Klasse 6 Kapitel 8.
- 16 Heftaufgaben mit Heftband und Kontrollwert: Rechenweg bei Sachaufgaben ab G, Streifendiagramm ab G, Kreisdiagramm zeichnen ab M.
- Neue Fehlvorstellungen in der Auswertung: Grundwert und Prozentwert vertauscht, Prozentsatz als Prozentwert gelesen, Prozent und Prozentpunkte verwechselt, Prozente auf den falschen Wert bezogen, Komma beim Umwandeln zwischen Prozent und Dezimalzahl falsch gesetzt.

## 0.76 vom 30.11.2026

### Schüler

- Neues Kapitel in Klasse 7: „Proportional und antiproportional“ mit 264 Aufgaben. Du rechnest mit dem Dreisatz und mit dem umgekehrten Dreisatz.
- Proportional heißt: Zum Doppelten gehört das Doppelte. Antiproportional heißt: Zum Doppelten gehört die Hälfte.
- Beim umgekehrten Dreisatz steht am rechten Rechenpfeil die Gegenrechnung: links „: 4“, rechts „· 4“.
- Du entscheidest selbst, welcher Dreisatz passt. Manchmal passt keiner, zum Beispiel bei einer Grundgebühr.
- Im Abstecher „Schätzen“ rechnest du von einer Annahme oder einer kleinen Stichprobe auf das Ganze hoch und rundest.
- Bei Heftaufgaben schreibst du den Dreisatz als Tabelle ins Heft oder zeichnest ein Schaubild und tippst einen Kontrollwert.

### Lehrkraft

- Klasse 7, Kapitel 6 „Proportional und antiproportional“ (ADR 0064): 6.1 Proportionale Zuordnungen, 6.2 Dreisatz, Abstecher Schätzen, 6.3 Antiproportionale Zuordnungen, 6.4 Umgekehrter Dreisatz, 6.5 Zuordnungen darstellen. Jeder Meilenstein hat 2 Lernziele, der Abstecher 1, je Lernziel 24 Aufgaben, 6 je Niveau.
- Neue Kontexte und Zahlen gegenüber Klasse 6 Kapitel 7. Dessen Lernziele sind Voraussetzungen, die Brücke führt bei Lücken dorthin zurück.
- Antiproportionale Zuordnungen und der umgekehrte Dreisatz sind Pflicht für alle Stufen. F: Tabelle mit der Zeile „für 1“ und vorgegebenen Rechenpfeilen. G: Tabelle vorgegeben, Rechenpfeile selbst. M und E ohne Gerüst.
- Staffelung der Zahlen: F ganze Zahlen und Faktoren bis 5, G bis 10 und Cent, M Dezimalzahlen, gemeinsamer Teiler und Einheiten angleichen, E rückwärts, Fehlersuche, zwei Schritte und Modellkritik. Alles geht auf; gerundet wird nur im Abstecher.
- Entscheiden: In 6.1 ist die Hälfte der Erkenn-Aufgaben nicht proportional, in 6.3 die Hälfte nicht antiproportional. In 6.4 und 6.5 ist je etwa ein Drittel proportional, antiproportional und keines von beiden.
- Kein neues Format und kein Funktionsbegriff: Es bleibt bei „Zuordnung“, „Schaubild“ und „Nullpunkt“. Ab G werden auch bei antiproportionalen Zuordnungen Punkte eingetragen, die Kurve wird nur im Heft gezeichnet (ab M).
- 14 Heftaufgaben mit Heftband und Kontrollwert: in 6.2 und 6.4 ab G, in 6.3 und 6.5 ab M, im Abstecher zwei offene Schätzaufgaben auf E (geprüft wird nur die Größenordnung).
- Neue Fehlvorstellungen in der Auswertung: „je mehr, desto weniger“ für antiproportional gehalten, unpassende Annahme beim Schätzen, Dreisatz gerechnet, ohne die Art der Zuordnung zu prüfen.

## 0.75 vom 30.11.2026

### Schüler

- Neues Kapitel in Klasse 7: „Vierecke“ mit 192 Aufgaben. Du erkennst Vierecke an ihren Eigenschaften, rechnest mit der Winkelsumme 360° und zeichnest Vierecke nach einer Planfigur.
- Im Haus der Vierecke zeigt dir jeder Pfeil: „ist auch ein …“. So siehst du, dass jedes Quadrat auch ein Rechteck ist.
- Pfeilspitzen an zwei Seiten heißen: Diese Seiten sind parallel. Gleich viele Striche heißen: gleich lang.
- Bei Heftaufgaben zeichnest du im Heft und tippst nur einen Wert, den du nachgemessen hast.
- Im Abstecher „Regelmäßige Vielecke“ zeichnest du Sechseck und Achteck im Kreis.

### Lehrkraft

- Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063): 5.1 Vierecksformen, Abstecher Haus der Vierecke, 5.2 Winkelsumme im Viereck, 5.3 Vierecke zeichnen, Abstecher Regelmäßige Vielecke. Jeder Meilenstein hat 2 Lernziele, jeder Abstecher 1, je Lernziel 24 Aufgaben, 6 je Niveau. Beide Abstecher sind für alle Stufen da.
- Es heißt „Drachenviereck“. Das Trapez hat mindestens ein Paar paralleler Seiten, jedes Parallelogramm ist also auch ein Trapez. Ecken A bis D gegen den Uhrzeigersinn, e und f für die Diagonalen ab M.
- Staffelung: Auf F hat jede Aufgabe ein Bild. Maßstäbliches Zeichnen nur auf M und E. Auf E Winkel als Terme mit Gleichung, das eingedrückte Viereck, Umkehrung von Wenn-dann-Sätzen und Bestimmungsstücke.
- Heftaufgaben in 5.3 und im Abstecher Regelmäßige Vielecke auf G, M und E: mit Heftband, Planfigur und Kontrollwert, 2 mm oder 2° Abweichung gelten als richtig.
- Neue Fehlvorstellungen in der Auswertung: Seiten- und Diagonaleneigenschaften verwechselt, Wenn-dann-Satz umgekehrt gelesen, Winkelsumme mit 180° gerechnet, gegenüberliegende und benachbarte Winkel verwechselt, falsches Winkelpaar im Drachenviereck, Mittelpunktswinkel und Innenwinkel verwechselt.
- Beschriftungen in Figuren weichen jetzt Linien, Ecken und anderen Beschriftungen aus (auch in Kapitel 2).

## 0.74 vom 30.11.2026

### Schüler

- Neues Kapitel in Klasse 7: „Gleichungen“ mit 192 Aufgaben. Du probierst, formst um, löst Gleichungen mit Klammern und beantwortest Fragen mit Gleichungen.
- Eine Waage zeigt dir die Gleichung: Säckchen mit x und Gewichte mit Zahlen. Nimmst du auf beiden Seiten dasselbe weg, bleibt sie im Gleichgewicht.
- Du schreibst die Gleichung Zeile für Zeile um und hinter jede Zeile die Umformung, zum Beispiel „| − 4“. Auf G wählst du die Umformung aus einer Liste.
- Stimmt eine Zeile, fehlt aber die Umformung dahinter, steht dort „Fast richtig“. Das kostet dich keinen Versuch.
- Bei manchen Aufgaben machst du die Probe, legst fest, wofür x steht, oder wählst den passenden Antwortsatz.

### Lehrkraft

- Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062): 4.1 Gleichungen durch Probieren lösen, 4.2 durch Umformen lösen, 4.3 Gleichungen mit Klammern, 4.4 Mit Gleichungen Fragen beantworten. Jeder Meilenstein hat 2 Lernziele mit je 24 Aufgaben, 6 je Niveau.
- Neues Aufgabenformat „Gleichung“ mit bis zu fünf Teilen: x festlegen, Gleichung aufstellen, Umformungskette oder Lösung, Probe, Antwortsatz. Jede Zeile der Kette wird gegen die Zeile davor geprüft; Zusammenfassen und Seitentausch sind erlaubt.
- Staffelung: Auf F keine Kette, immer mit Waage oder Tabelle und Malpunkt. Auf G wählt das Kind die Umformung, ab M schreibt es sie selbst. Negative Lösungen, Brüche und Minusklammern kommen ab M, Gleichungen ohne Lösung oder mit jeder Zahl als Lösung nur auf E.
- Neue Fehlvorstellungen in der Auswertung: nur eine Seite umgeformt, falsche Gegenrechnung, Zahl vor dem x abgezogen statt geteilt, Probe mit umgeformter Gleichung, x falsch festgelegt, „keine Lösung“ mit x = 0 verwechselt, Wert einer Seite statt x angegeben.
- In 4.2 bis 4.4 ist auf M und E je eine von sechs Aufgaben eine Heftaufgabe mit Heftband.

## 0.73 vom 30.11.2026

### Schüler

- Neues Kapitel in Klasse 7: „Rechnen mit Termen“ mit 240 Aufgaben. Du stellst Terme auf, setzt Zahlen ein, fasst zusammen, löst Klammern auf und multiplizierst aus.
- Terme tippst du in ein eigenes Feld. Unter dem Feld stehen Tasten für die Variablen, für ·, :, Klammern und Hochzahlen.
- Stimmt dein Term, ist aber noch nicht fertig vereinfacht, steht dort „Fast richtig“. Das kostet dich keinen Versuch.
- Neue Bilder helfen dir: Strecken aus x-Stücken und Zahlen, Rechtecke für Klammern, ein Beet mit Plattenrand und Figuren mit Variablen an den Seiten.

### Lehrkraft

- Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061): 3.1 Terme und Termwerte, 3.2 Terme zusammenfassen, 3.3 Terme multiplizieren und dividieren, 3.4 Klammern auflösen, 3.5 Ausmultiplizieren. Jeder Meilenstein hat 2 Lernziele mit je 24 Aufgaben, 6 je Niveau.
- Neues Aufgabenformat „Term“: Richtig ist jeder gleichwertige Term, der fertig vereinfacht ist. Die Reihenfolge der Glieder und der Malpunkt sind frei. Beim Aufstellen eines Terms zählt jeder gleichwertige Term.
- Staffelung: Auf F arbeiten die Kinder nur mit Lücken und Auswahl, mit einer Variablen und immer mit Bild. Mehrere Variablen, negative Zahlen und x² kommen ab M, Brüche als Vorzahlen, x³ und das Ausklammern nur auf E.
- Neue Fehlvorstellungen in der Auswertung: ungleichartige Glieder zusammengefasst, Minusklammer nur halb aufgelöst, negative Zahl ohne Klammer eingesetzt, x² als 2x gerechnet, Zahl und Variable aneinandergereiht, Variable als Gegenstand gelesen, Term nicht fertig vereinfacht.
- In 3.4 und 3.5 ist auf M und E je eine von sechs Aufgaben eine Heftaufgabe mit Heftband.

## 0.72 vom 30.11.2026

### Schüler

- Neues Kapitel in Klasse 6: „Flächenberechnungen“ mit 240 Aufgaben auf E. Du berechnest den Flächeninhalt von Dreieck, Parallelogramm und Trapez und findest fehlende Seiten und Höhen.
- Am Kreis berechnest du Umfang und Flächeninhalt. Du rechnest mit π ≈ 3,14. Der Wert von der π-Taste zählt auch.
- Zusammengesetzte Figuren zerlegst du in Teile oder ergänzt sie zu einem Rechteck.
- Die Höhe ist in den Bildern gestrichelt und hat einen rechten Winkel.

### Lehrkraft

- Klasse 6, Kapitel 10 „Flächenberechnungen“ (ADR 0060): 10.1 Dreieck, 10.2 Parallelogramm, 10.3 Trapez, 10.4 Kreis, 10.5 zusammengesetzte Figuren. Jeder Meilenstein hat 2 Lernziele mit je 24 Aufgaben, alle nur auf E.
- Das Tor zu Kapitel 10 öffnet sich beim Vorausarbeiten nur für Kinder mit dem Zielniveau E von selbst. Für alle anderen öffnet es die Lehrkraft.
- Neue Fehlvorstellungen in der Auswertung: schräge Seite statt Höhe, Halbieren vergessen, Formel verwechselt, beim Trapez nur eine Seite, π vergessen, Teilfläche vergessen, Halbkreis als ganzer Kreis gerechnet.
- Kreisaufgaben und längere Rechnungen in 10.5 sind Heftaufgaben mit Heftband.

## 0.71 vom 28.11.2026

### Schüler

- Neues Kapitel in Klasse 6: „Rationale Zahlen“ mit 288 Aufgaben. Du liest negative Zahlen am Thermometer, auf dem Konto und an der Zahlengerade ab, findest Gegenzahlen und vergleichst und ordnest Zahlen mit Vorzeichen.
- Zunahme und Abnahme: Du bestimmst, um wie viel es wärmer oder kälter wird, auch über die Null hinweg.
- Mit dem Knopf „±“ setzt du das Minus vor deine Zahl.
- Auf E rechnest du schon mit negativen Zahlen: addieren, subtrahieren, multiplizieren und dividieren.

### Lehrkraft

- Klasse 6, Kapitel 9 „Rationale Zahlen“ (ADR 0059): 9.1 ganze Zahlen, 9.2 rationale Zahlen, 9.3 vergleichen und ordnen, 9.4 Zunahme und Abnahme mit je 6 Aufgaben auf F, G, M und E; 9.5 und 9.6 (Rechnen mit rationalen Zahlen) als Abstecher nur auf E mit je 24 Aufgaben.
- Klasse 7 Kapitel 1 zeigt jetzt Aufgaben aus Klasse 6 Kapitel 9 als Brücken.
- Keine neuen Fehlvorstellungen: Die Auswertung nutzt die Einträge aus Klasse 7 Kapitel 1.

## 0.70 vom 28.11.2026

### Schüler

- Neues Kapitel in Klasse 6: „Daten auswerten und darstellen“ mit 240 Aufgaben. Du zählst Umfragen aus, bestimmst Minimum, Maximum, Spannweite, Mittelwert und Zentralwert und gibst Anteile als Bruch, Dezimalzahl und in Prozent an.
- Kreis- und Streifendiagramme: Du liest Anteile ab und rechnest sie in Anzahlen um.
- Streifen färben: Wähle eine Farbe und tippe Kästchen an. Es zählt nur, wie viele Kästchen jede Farbe hat.
- Auf E erfindest du selbst Zahlenreihen mit einem verlangten Mittelwert. Jede passende Reihe ist richtig.
- Ab M zeichnest du Kreisdiagramme in dein Heft und gibst einen Winkel zur Kontrolle ein.

### Lehrkraft

- Klasse 6, Kapitel 8 „Daten auswerten und darstellen“ (ADR 0058): 8.1 Erheben und Stichproben, 8.2 Kenngrößen, 8.4 absolute und relative Häufigkeit, 8.5 Kreis- und Streifendiagramme lesen, 8.6 Daten darstellen als Niveau-Meilenstein ab M. 8.3 (Tabellenkalkulation) entfällt.
- Neue Fehlvorstellungen, zum Beispiel „Mittelwert als Mitte zwischen größtem und kleinstem Wert“, „Prozent als Grad“ und „Länge im Streifen als Anteil“.
- Neues Format „Streifen färben“ in der Auswertung.

## 0.69 vom 27.11.2026

### Schüler

- Im Wappenschrank wählst du, wie deine Titel heißen: zum Beispiel Wanderer, Ritter, Klassenkönig oder Wanderin, Ritterin, Klassenkönigin.
- Rundest du auf Hundertstel und schreibst 4,7 statt 4,70, liest du „Fast richtig“ und darfst die Null ergänzen. Das kostet keinen Versuch.
- Statt „Du hast dir ein Belohnungsspiel verdient“ steht jetzt ehrlich da: „Die Spiele sind für dich frei. Eine Runde kostet 100 Münzen.“
- Hast du in einem Spiel 0 Punkte geholt, stehst du trotzdem in der Bestenliste. Über der Liste steht, zu welchem Spiel sie gehört.
- Bei Bruchaufgaben mit „Kürze vollständig“ gibt es das Feld für die Ganzen jetzt immer, wenn in dem Lernziel gemischte Zahlen vorkommen. Lass es leer, wenn es keine Ganzen gibt.
- Steht eine Lücke direkt hinter „+“ oder „−“, hat sie keinen Knopf „±“ mehr.

### Lehrkraft

- Titelform: Jedes Kind wählt selbst, ob seine Ränge und Hoftitel in der bisherigen Form oder in der Form auf „-in“ stehen. Die Tabelle „Hoftitel“ und die Kennzahl „Rang“ zeigen die gewählte Form.
- Runden (Klasse 6, Kapitel 4): Fehlt die Endnull, bittet das Programm bis zu zweimal darum. Die Antwort bleibt richtig, es geht kein Versuch verloren. Außerhalb des Rundens wird die Endnull weiter nie verlangt.
- Spielfreigabe „Verdient“: Preise und Regeln bleiben, nur der Text ist klarer.

## 0.68 vom 27.11.2026

### Schüler

- Ein Hilferuf gilt für den Tag. Am nächsten Tag fragt dich das Programm einmal: „Dein Hilferuf vom … ist abgelaufen. Brauchst du noch Hilfe?“
- Beim Warten steht dabei, seit wann du wartest.
- Hat deine Lehrkraft deinen Hilferuf abgehakt, während du spielst, liest du das erst nach dem Spiel.
- Der Heftcheck zeigt die Aufgabe noch einmal, damit du sie im Heft findest. Er bietet immer vier Antworten an, auch bei Kommazahlen und negativen Zahlen.
- Die kurze Frage zwischendurch kommt höchstens sechsmal am Tag und nie zweimal dieselbe. Beide Antwortknöpfe sehen gleich aus.
- Antwortest du „Lieber etwas anderes“, kommst du auf die Karte und wählst selbst.

### Lehrkraft

- Hilferufe von gestern stehen nicht mehr in der Akut-Zone und verlängern die Warteschlange nicht. Unter der Akut-Zone steht „Abgelaufene Hilferufe“ mit Namen und Datum, bis das Kind neu ruft oder der Tag vorbei ist.
- Der Heftcheck prüft jetzt auch Dezimalzahlen und negative Zahlen wirklich: immer eine richtige und drei falsche Antworten, mit Komma und Minuszeichen wie in der Aufgabe.
- Die Feedbackfrage (Erprobung) ist auf sechs Fragen je Kind und Tag begrenzt.

## 0.67 vom 27.11.2026

### Schüler

- Hast du alle Meilensteine eines Kapitels gemeistert, siehst du „Kapitel geschafft!“. Dort steht, wie es weitergeht: nächstes Kapitel, Rückblick, offene Lernziele oder eine höhere Krone.
- Eine Aufgabe, die du heute schon gelöst hast, kommt heute nicht noch einmal. Nach einem Fehler kommt wirklich eine andere Aufgabe.
- Gibt es für eine Aufgabe nur 1 Münze, steht immer dabei, warum.
- Im Schlossgarten steht „Hier geht es weiter“ ganz oben. Der Rückblick steht daneben.
- Der Einstiegscheck zeigt „Aufgabe 5 von 8“ und sagt dir, warum er Gold oder Silber vorschlägt.
- Hast du selbst Purpur gewählt, spielst du im nächsten Kapitel weiter um Purpur.
- Ein Abstecher um Purpur ist freiwillig. Das steht jetzt auch dort.
- Während der Rast gibt es keinen Knopf zu den Spielen. Danach ist er wieder da.

### Lehrkraft

- Neue Einstellung unter Klasse › Unterricht: „Wer fertig ist, darf ein Kapitel vorausarbeiten“ (Standard an). Das Tor zum nächsten Kapitel öffnet sich nur für Kinder, die mit dem Aktuellen Kapitel fertig sind, höchstens ein Kapitel voraus und immer mit Einstiegscheck.
- Im Sitzplan steht auf der Kachel „fertig“ oder „voraus“. Unter „Jetzt“ meldet ein Impuls, wie viele Kinder mit dem Aktuellen Kapitel fertig sind.
- Fertig heißt: Alle Pflicht-Meilensteine sind gemeistert. Wer ein Lernziel zweimal nur unter dem Ziel geschafft hat, gilt als „Lernpfad geschafft“ und darf ebenfalls weiter.
- Tagessperre: Eine am selben Tag gelöste Aufgabe kommt beim Üben am Meilenstein nicht wieder. Sind alle Aufgaben eines Lernziels gelöst, führt der Lernpfad weiter. Übt ein Kind dort trotzdem, bekommt es 1 Münze und keinen neuen Heftcode.
- Beim Angebot „Um Gold spielen“ sind beide Knöpfe gleich groß, „Bei Silber bleiben“ steht zuerst. „Aufbrechen“ führt nicht mehr von selbst in einen Purpur-Abstecher.
- Nach dem Nachlösen aus dem Heftcheck geht es dort weiter, wo das Kind vorher war, und nicht mehr im alten Kapitel.
- Die Meldung zu einer Krone unter dem Ziel feiert nicht mehr und sagt zugleich, dass es nicht reicht. Bronze aus der Grundlagen-Schleife wird nicht mehr als neue Krone gemeldet.

## 0.66 vom 27.11.2026

### Schüler

- Der Knopf „Prüfen“ ist jetzt immer zu sehen. Du musst nicht mehr nach unten scrollen.
- Bei Aufgaben mit einem großen Bild steht das Bild links und die Aufgabe rechts daneben.
- Beim Ordnen stehen die Karten untereinander. Du kannst sie mit der Maus an ihren Platz ziehen.
- Beim Zuordnen siehst du alle Möglichkeiten gleich über den Auswahlfeldern.
- Zahlenfelder in Lückentexten sind breiter und wachsen mit, wenn deine Zahl lang ist.
- Eine Rechnung bleibt in einer Zeile und wird nicht mehr mittendrin umgebrochen.
- Die Regionskarte ist ganz zu sehen, auch der letzte Meilenstein.
- Der Hinweis auf die Version steht nur noch im Schlossgarten am Ende der Seite.

### Lehrkraft

- Neue Prüfgröße 1366 × 650 Pixel (Schul-Notebook mit Browserleisten). Ein fester Browsertest geht alle 5904 Aufgaben in dieser Größe durch: „Prüfen“ ist überall ohne Scrollen zu sehen. Vorher lag der Knopf bei 1167 Aufgaben unter dem Fensterrand.
- Nach „Prüfen“ holt die Seite die Rückmeldung von selbst in den Blick. Liegen die Hilfekärtchen unter dem Fensterrand, führt ein Knopf „Hilfekärtchen“ in der Leiste dorthin.
- Abgeschnittene Beschriftungen sind behoben: lange Zahlen am Zahlenstrahl, der Achsenname im Säulendiagramm. Der Fragepfeil am Zahlenstrahl verdeckt keine Zahl mehr.
- Der orangefarbene Strich neben Gitterbildern war ein abgeschnittener Fokusrahmen. Er liegt jetzt als ganzer Rahmen im Bild.
- Die drei Fortschrittspunkte stehen direkt neben der Krone, zu der sie gehören.
- Auf der Regionskarte hatten die Meilensteine die Maße der Zahlenmauer-Steine geerbt und waren zu breit. Lange Namen stehen in zwei Zeilen.

## 0.65 vom 27.11.2026

### Schüler

- Bei Aufgaben wie „Stimmt das?“ hat jetzt jede Antwort eine Begründung. Lies alle Antworten genau, die längste ist nicht mehr automatisch die richtige.
- Der Hinweis nach einer falschen Antwort passt besser zu deiner Aufgabe.
- Das Kärtchen „Beispiel“ zeigt nie mehr genau deine Aufgabe.
- Bei „Wie viele sind es ungefähr?“ zählt jetzt auch eine gute Schätzung.
- Kleine Fehler in Texten sind behoben, zum Beispiel „er“ bei Mädchennamen.

### Lehrkraft

- Erste von fünf Versionen zum Audit aus Schülersicht (ADR 0057): Korrekturen an Aufgaben und Texten.
- Beurteile-Aufgaben: Falsche Antworten tragen eine Begründung, die zur Fehlvorstellung passt. Je Kapitel ist höchstens in einem Drittel der Auswahlaufgaben die längste Antwort die richtige; vorher waren es in einzelnen Kapiteln bis zu 87 %.
- Gezielte Hinweise: 13 neue Fehlvorstellungen, eigene Hinweise je Aufgabe und ein allgemeiner Hinweis, der zum Aufgabenformat passt.
- Einzelkorrekturen: Lösungsschritt zum Nebenwinkel, Indizes wie h_c tiefgestellt, Gradzeichen ohne Lücke, Tipps, die die Lösung verrieten, Ordnen-Karten ohne Bezug auf andere Karten, Worterklärung „Gerade“.
- Neue Tests prüfen bei jedem Bau Schreibweise, Besitzwörter, Beispiel ungleich Aufgabe und die Länge der richtigen Antwort.
- Zahlen und Ergebnisse der Aufgaben sind unverändert; geändert sind Aufgabentexte, Antworttexte und Hinweise (489 Aufgaben). Layout, Führung, Hilfe und Belohnung folgen in 0.66 bis 0.69.

## 0.64 vom 27.11.2026

### Schüler

- Den Kasten „Wortspeicher“ gibt es nicht mehr. Wörter mit Erklärung sind in der Aufgabe gepunktet unterstrichen. Fahre mit der Maus darüber oder klicke darauf, dann siehst du die Erklärung.
- Erklärt werden nur noch Wörter, die wirklich in deiner Aufgabe oder in einem aufgedeckten Hilfekärtchen stehen.
- Der Merkzettel ist kurz und passt zu deiner Aufgabe: eine Regel und ein Beispiel. Rechnungen stehen wie im Heft untereinander.
- Der Hinweis „Im Heft“ steht nur noch bei Heftaufgaben.

### Lehrkraft

- Worterklärung am Wort statt Wortspeicher-Kasten, Merkzettel je Lernziel statt je Meilenstein (ADR 0056). Alle 246 Merkzettel in Klasse 5 bis 7 sind neu geschrieben.
- An der Meilenstein-Tafel stehen die Merkzettel aller Lernziele des Meilensteins untereinander.
- 30 häufige Wörter wie „Einer“, „Hunderter“ und „insgesamt“ haben neu eine Erklärung. Klasse 6 und 7 erklären auch Wörter aus früheren Klassen.
- Aufgaben, Zahlen und Lösungen sind unverändert.

## 0.63 vom 27.11.2026

### Schüler

- In den Bildern stehen die Namen von Linien, Punkten und Figuren nicht mehr zu nah beieinander und nicht mehr auf einer Linie. Das betrifft vor allem Geometrie in Klasse 5 und 7 und die Schaubilder in Klasse 6.
- Auf der Karte mit Maßstab verdeckt kein Ortsname mehr die Maßstabsleiste.

### Lehrkraft

- Beschriftungen in Aufgabenbildern weichen einander aus (ADR 0055). Die Aufgaben selbst, ihre Zahlen und Lösungen sind unverändert.
- Die Layoutprüfung und der Bilderbogen arbeiten jetzt in der Breite der Aufgabenkarte am PC.

## 0.62 vom 27.11.2026

### Schüler

- Hast du die Klasse gewechselt, meldest du dich einfach mit deinem alten Code und deiner PIN an. Mathekingdom sagt dir einmal deinen neuen Code.
- Wiederholst du eine Klassenstufe, beginnst du sie neu: Deine Siegel und Kronen von damals liegen im Archiv. Münzen, Wappen und Rang bleiben dir.

### Lehrkraft

- Klassenwechsel im Administrator-Dashboard: Unter „Namen und Codes“ wechselt ein Schüler mit „Klasse wechseln“ in eine andere Klasse. Name, PIN, Speicherstand, Zielniveau und Notiz ziehen mit, der Code bekommt das neue Klassenkürzel (ADR 0054).
- Schuljahreswechsel in einer Tabelle für alle Klassen: Vorschlag ist dieselbe Klasse eine Stufe höher, Ausnahmen je Schüler (andere Klasse, Wiederholung, nicht übernehmen). Nach Klasse 10 wird niemand übernommen. Fehlende Klassen entstehen mit den Lehrkräften der bisherigen Klasse; das neue Schuljahr wird erst mit einem eigenen Klick aktuell.
- Wer eine Klassenstufe wiederholt, beginnt sie neu. Im Schülerfenster steht „Erster Durchgang“ mit Siegeln und Aufgaben von damals; der Rang sinkt nie.

## 0.61 vom 27.11.2026

### Schüler

- Keine Änderung für Schüler.

### Lehrkraft

- Die Kachel im Klassenraum zeigt „heute n Aufgaben“ und die letzten acht Aufgaben als Kästchen mit dem Buchstaben der Niveaustufe: grün gelöst, rot umrandet nicht gelöst (ADR 0053).
- Im Bereich Jetzt schaltest du zwischen Sitzplan und Stundenverlauf um. Der Stundenverlauf zeigt die Aufgaben der Klasse je fünf Minuten, gestapelt nach F, G, M und E, und darunter je Schüler gelöst von bearbeitet je Niveau und das Tempo in Aufgaben je zehn Minuten.
- Wer deutlich langsamer oder schneller als die Klasse arbeitet, bekommt eine Marke. Verglichen wird mit dem Median der Klasse.
- Im Schülerfenster steht die Zeitleiste der laufenden Stunde: jede Aufgabe ein Punkt in der Zeile ihres Niveaus, dazu „Aufgabe 5: M, G, F, G, G“.
- Im Lernstand ist „unter dem Ziel geschafft“ ein eigener Stand mit eigenem Zeichen. Wer ein Lernziel zum zweiten Mal nur unter dem Ziel schafft, erscheint als Impuls.

## 0.60 vom 27.11.2026

### Schüler

- Jedes Lernziel beginnt auf deiner Krone. Wird es dir zu schwer, spielst du nur bei diesem Lernziel um Silber.
- Hast du ein Lernziel auf Silber geschafft, geht es mit dem nächsten Lernziel weiter. Dein Siegel holst du dir in der nächsten Runde.
- Hast du den ganzen Weg einmal geschafft, beginnt die nächste Runde: „Hol dir Gold!“
- Münzen gibt es für Neues: Wer ein Lernziel schon auf Silber geschafft hat, bekommt für weitere Silber-Aufgaben nur noch 1 Münze. Auf Gold gibt es weiter volle Münzen.

### Lehrkraft

- Aufgabenführung in Runden: erst jedes Lernziel einmal, auch nur auf Silber, dann der nächste Meilenstein; am Ende des Lernpfads beginnt die nächste Runde auf dem Zielniveau (ADR 0052).
- Die Kronenwahl gilt je Lernziel. Wer ein Absinken ablehnt und wieder 3 von 5 Aufgaben nicht löst, sinkt von selbst.
- „Unter dem Ziel geschafft“ bringt kein Siegel. Nach zweimal schlägt die Führung das Lernziel nicht mehr vor.
- Der Vorschlag „um Gold spielen“ kommt nur noch bei Zielniveau Silber.
- Aufgaben bringen nur noch volle Münzen, wenn ihr Lernziel auf ihrem Niveau noch nicht nachgewiesen ist. Rückblick, Seitenblick, Brücke und Sonderauftrag bleiben wie bisher.

## 0.59 vom 27.11.2026

### Schüler

- Den Knopf „±“ gibt es nur noch im Kapitel „Rationale Zahlen“ der Klasse 7. In allen anderen Kapiteln tippst du das Minus einfach selbst.

### Lehrkraft

- Der Vorzeichenknopf steht nur noch bei Aufgaben aus Klasse 7 Kapitel 1 und seinen Abstechern, auch wenn sie als Brücke kommen (ADR 0051).
- Administrator: Teststunde, Feedback und Aufgabenanalyse filtern jetzt auch „seit dem letzten Export“ und „ab Version“. Nach dem Export wird nichts gelöscht.
- Auch Feedback-Antworten und abgebrochene Aufgaben tragen jetzt die Version des Schüler-Dashboards.

## 0.58 vom 25.11.2026

### Schüler

- Klasse 6 hat ihr siebtes Kapitel: „Zuordnungen“ mit 6 Meilensteinen, zusammen 288 Aufgaben.
- Du liest Schaubilder mit Achsennamen und Einteilung und trägst Punkte selbst ein.
- Neu ist die Dreisatztabelle mit Rechenpfeilen. Ab Silber trägst du die Rechenpfeile selbst ein.
- Du prüfst an Tabellen und Schaubildern, ob eine Zuordnung proportional ist.
- Im Spiel um Purpur kommen antiproportionale Zuordnungen dazu.

### Lehrkraft

- Klasse 6, Kapitel 7 „Zuordnungen“: Darstellungen, proportionale Zuordnungen, Schaubilder, Dreisatz, antiproportionale Zuordnungen (ADR 0050).
- 7.7 und 7.8 (antiproportional) sind Niveau-Meilensteine nur für E. Der Dreisatz ist Pflicht ab M, F und G üben ihn freiwillig an der Tabelle.
- Heftaufgaben gibt es nur auf M und E (20 von 288), jede mit Kontrollwert.
- Die Auswertung unterscheidet unter anderem „Dreisatz falsch herum“, „Zwischenwert als Ergebnis“, „Achsen vertauscht“ und „Einteilung übersehen“.

## 0.57 vom 25.11.2026

### Schüler

- Klasse 6 hat ihr sechstes Kapitel: „Berechnungen am Quader“ mit 5 Meilensteinen, zusammen 240 Aufgaben.
- Du rechnest jetzt mit Volumen: mm³, cm³, dm³, m³, Milliliter und Liter.
- Ab Silber wählst du die Einheit selbst. Achte auf cm² für Flächen und cm³ für Volumen.
- Verlangt die Aufgabe eine Einheit und dein Wert stimmt, bekommst du einen Hinweis und darfst nachbessern. Das kostet keinen Versuch.
- Neue Bilder zeigen Körper aus Quadern, Quader aus kleinen Würfeln und Netze mit Maßen.

### Lehrkraft

- Klasse 6, Kapitel 6 „Berechnungen am Quader“: Oberflächeninhalt, Volumen vergleichen, Volumeneinheiten, Volumen des Quaders, zusammengesetzte Körper (ADR 0049).
- Heftaufgaben gibt es nur auf M und E, bei Sachaufgaben und zusammengesetzten Körpern (16 von 240).
- Die Auswertung unterscheidet „Einheit fehlt“, „Einheit der falschen Art“ und „nicht die verlangte Einheit“.

## 0.56 vom 25.11.2026

### Schüler

- Klasse 6 hat ihr fünftes Kapitel: „Rechnen mit Dezimalzahlen“ mit 5 Meilensteinen, zusammen 240 Aufgaben.
- Im Rechenraster steht jetzt Komma unter Komma. Fehlende Endnullen sind grau oder kommen in kleine Felder.
- Beim Malnehmen rechnest du im Raster ohne Komma und setzt das Komma danach im eigenen Feld.
- Die Stellenwerttafel zeigt mit Pfeilen, wie weit die Ziffern beim Malnehmen und Teilen mit 10, 100 und 1000 rücken.
- Beim Überschlag zählt jedes Ergebnis, das du mit sinnvoll gerundeten Zahlen bekommst.
- Bei Geld zählt 4,5 € wie 4,50 €.

### Lehrkraft

- Klasse 6, Kapitel 5 „Rechnen mit Dezimalzahlen“: F und G rechnen schriftlich im Raster, ab M ist etwa ein Drittel der Aufgaben Heftaufgabe (ADR 0048).
- Die Rückmeldung erkennt jetzt auch einen typischen Fehler mit Komma, wenn die Lösung eine natürliche Zahl ist.

## 0.55 vom 25.11.2026

### Schüler

- Klasse 6 hat ihr viertes Kapitel: „Dezimalzahlen“ mit 6 Meilensteinen, zusammen 288 Aufgaben.
- Periodische Dezimalzahlen gibst du in zwei Feldern ein: vor der Periode und die Periode. Daneben siehst du deine Zahl mit Strich.
- Heftaufgaben haben ein blaues Band: „Heftaufgabe: Rechne im Heft. Gib danach nur dein Ergebnis ein.“
- Endnullen musst du nie schreiben: 4 ist so richtig wie 4,0.
- Der Hinweis zum Heftcode ist kleiner und grau.

### Lehrkraft

- Klasse 6, Kapitel 4 „Dezimalzahlen“: 4.6 Umwandeln durch Dividieren ist ein Abstecher ab M (ADR 0047).
- Alle Heftaufgaben in Klasse 5, 6 und 7 sind gekennzeichnet; der Aufgabentester zeigt das Heftband.

## 0.54 vom 25.11.2026

### Schüler

- Ein Doppelklick auf „Aufbrechen“ startet nur noch eine Anmeldung.
- Bist du schon in einem anderen Fenster angemeldet, sagt dir ein zweites Fenster, dass du dort weiterarbeiten sollst.
- Die Feedbackfragen beginnen nicht mehr bei allen mit derselben Frage.
- In einer Aufgabe zum Erweitern heißt es jetzt richtig „1 davon ist noch übrig“.

### Lehrkraft

- Betriebsprotokoll: neu sind das Sitzungsende, ein zweites Fenster mit demselben Code und Programmfehler. Münzgaben stehen dort als „Lehrkraft“, harmlose Hinweise als „Info“ (ADR 0046).
- Export „Teststunde“: Lösung jeder auffälligen Aufgabe, zu jeder häufigen falschen Antwort die bekannte Fehlvorstellung oder „unbekannt“, eine Zeile je Klasse, die Version des Schüler-Dashboards je Bearbeitung und alle Fragen zur Aufgabe, auch nach Niveau.
- Auffällig wird eine Aufgabe erst, wenn mindestens drei verschiedene Schüler sie bearbeitet haben. Wer nur abgebrochen hat, steht getrennt.

## 0.53 vom 25.11.2026

### Schüler

- Klasse 6 hat ihr drittes Kapitel: „Körper“ mit 7 Meilensteinen, zusammen 336 Aufgaben.
- Neue Bilder: Quader, Prismen, Pyramiden, Zylinder, Kegel und Kugeln im Schrägbild, Würfelbauten, Netze und Ansichten von vorne, oben und links.
- Bei manchen Aufgaben sind die Antworten Bilder: Du kreuzt die Karte A, B oder C an.
- Am Karogitter ergänzt du Netze, zeichnest Ansichten und verdeckte Kanten.

### Lehrkraft

- „Pflicht ab Gold“ jetzt auch in Klasse 6: 3.2 Schrägbilder und 3.3 Grundriss und Aufriss (ADR 0045).
- Über jedem Lernziel der Kapitel 1 bis 3 der Klasse 6 steht der Standard im Bildungsplan 2016.
- Die Niveauübersicht Klasse 6 liegt als Quelle im Projekt. Kapitel 3 folgt ihrer Staffel.

## 0.51 vom 25.11.2026

### Schüler

- Klasse 7 hat ihr zweites Kapitel: „Dreiecke“ mit 7 Meilensteinen und 3 Purpur-Abstechern (Tangenten, Umkreis, Inkreis), zusammen 408 Aufgaben.
- Neue Bilder: Geradenkreuzungen, Parallelen, Dreiecke mit Winkelbögen, der Thaleskreis. Die Winkel im Bild stimmen immer.
- Du konstruierst am Karogitter: Ecken antippen, Linien und Kreise zeichnen. Bei Heftaufgaben zeichnest du im Heft und tippst einen Messwert ein.
- Beim Ordnen von Konstruktionsschritten stehen die Karten untereinander.

### Lehrkraft

- Neue Marke „Pflicht ab Gold“ für 2.1 und 2.5: Aufgaben auf allen Stufen, für ein Zielniveau unter M ein freiwilliger Abstecher (ADR 0044).
- Über jedem Lernziel der Klasse 7 steht der Standard im Bildungsplan 2016.
- Die Niveauübersicht Klasse 7 liegt als Quelle im Projekt. Kapitel 2 folgt ihrer Staffel.

## 0.50 vom 24.11.2026

### Schüler

- Klasse 7 hat ihr erstes Kapitel: „Rationale Zahlen“ mit 8 Meilensteinen und 4 Abstechern (Koordinatensystem, Auf Zahlen gehen, Celsius und Fahrenheit, Girokonto), zusammen 480 Aufgaben.
- Neben jedem Zahlenfeld steht der Knopf „±“. Er setzt das Minus vor deine Zahl. Du kannst das Minus auch mit dem Bindestrich tippen.
- Neue Bilder: die Zahlengerade mit negativen Zahlen, das Thermometer, das Koordinatensystem mit vier Quadranten und der Kontoauszug.

### Lehrkraft

- Neuer Aufgabenpool `klasse-7.json` mit dem Jahresplan nach Schnittpunkt 7 (8 Kapitel, 61 Lernziele). Gebaut ist Kapitel 1, die übrigen Tore bleiben zu.
- Wird ein Lernziel wackelig, führen die Brücken in Klasse 5 und Klasse 6 zurück.
- Die Zahl ohne Minuszeichen ist als eigene Fehlvorstellung hinterlegt („Vorzeichen vergessen“) und erscheint so in der Diagnose (ADR 0043).

## 0.49 vom 24.11.2026

### Schüler

- In einer Erprobung fragt Mathekingdom nach einigen Aufgaben kurz nach deiner Meinung, zum Beispiel ob dir das Aussehen gefällt oder ob die Aufgabe zu schwer war. Du klickst eine von zwei Antworten. Das zählt nicht für Siegel oder Münzen.

### Lehrkraft

- Im Administrator-Dashboard gibt es unter „Aufgaben“ die neue Karte „Teststunde“: Klasse und Tag wählen, darunter Feedback und Aufgabenanalyse genau dieser Stunde, dazu „Teststunde exportieren“. Die Datei enthält keine Namen und keine Schülercodes und lässt sich direkt bei Claude hochladen.
- Feedbackfragen schaltest du je Klasse ein (anfangs aus) und stellst ein, nach jeder wievielten Aufgabe sie kommen (3, 5, 10 oder 20, Standard 5).
- Die Aufgabenanalyse zeigt je Aufgabe Bearbeitungen, Lösungsquote, ersten Versuch, Dauer im Vergleich zu den übrigen Aufgaben des Lernziels, Hilfekärtchen, Abbrüche, „zu schwer“ aus dem Feedback und die häufigste falsche Antwort. Auffällige Aufgaben stehen oben (ADR 0042).

## 0.48 vom 24.11.2026

### Schüler

- Auf der Startseite gibt es keinen Knopf „Weitermachen“ mehr. Stattdessen schimmert das Tor des Kapitels, an dem deine Klasse gerade arbeitet. Auf der Regionskarte zeigt „Hier weiter“, wo es weitergeht.
- Aufgaben zu Lernzielen, die du schon kannst, kommen erst, wenn du 10 Siegel hast. Bis dahin geht es nur vorwärts. Der Rückblick kommt frühestens zwei Wochen nach einem Siegel.
- Rufst du deine Lehrkraft, wählst du kurz, warum: Du verstehst die Aufgabe nicht, sie ist dir zu schwer, du glaubst, sie ist falsch, es gibt ein technisches Problem oder etwas anderes.
- Purpur wird dir nicht mehr vorgeschlagen. Wenn du um Purpur spielen willst, wählst du es selbst. Der Vorschlag, um Gold zu spielen, kommt erst nach 8 guten von 10 Aufgaben. Der Vorschlag, wieder um Silber zu spielen, kommt schon, wenn 3 der letzten 5 Aufgaben nicht geklappt haben.

### Lehrkraft

- In der Akut-Zone steht bei jedem Hilferuf, warum der Schüler ruft. Hält er die Aufgabe für falsch, machst du daraus mit einem Klick eine Aufgabenmeldung.
- Im Administrator-Dashboard kannst du unter „Namen und Codes“ Münzen an die ganze Klasse schicken. Jeder Schüler bekommt einen eigenen Brief, auch wer gerade fehlt. Ungeöffnete Briefe ziehst du alle auf einmal zurück. Im Schülerprofil steht bei der Münzgabe „an die ganze Klasse“.
- Seitenblick und Rückblick kommen erst ab 10 Siegeln, der Rückblick nach 14, 35 und 90 Tagen (ADR 0041).

## 0.47 vom 24.11.2026

### Schüler

- Antwortet der gemerkte Ordner „Mathekingdom“ nicht, etwa weil das Tauschlaufwerk nicht verbunden ist, bleibt die Anmeldung nicht mehr stehen. Unter dem Knopf steht, dass der Ordner nicht antwortet, und du wählst den Ordner, mit dem du gerade arbeitest.
- Neu ist der Knopf „Anderen Ordner wählen“, auch wenn schon ein Ordner gemerkt ist.

### Lehrkraft

- Jedes Dashboard merkt sich zwei Ordnersätze, zum Beispiel einen für die Schule und einen für zu Hause. Beim Öffnen nimmt es den Satz, dessen Ordner antworten. Wählst du zu Hause neue Ordner, bleiben die Ordner der Schule gemerkt.
- Antwortet ein hinterlegter Ordner nicht, erscheint sofort die Wahl der Ordner mit dem Laufwerk, das nicht antwortet. Die Frage nach der Erlaubnis wird dann gar nicht erst gestellt, sie blieb bisher ohne Antwort hängen.
- Behoben: Im Administrator-Dashboard tat „Weiter“ nach dem Neuwählen der Ordner zu Hause nichts.

## 0.46 vom 24.11.2026

### Schüler

- Keine Änderungen für Schüler.

### Lehrkraft

- Lehrer- und Administrator-Dashboard bleiben nicht mehr bei „Mathekingdom öffnet …“ hängen, wenn die gemerkten Ordner gerade nicht erreichbar sind, etwa zu Hause ohne Tauschlaufwerke. Nach einigen Sekunden kommt die Karte mit den hinterlegten Ordnern oder die Wahl der Ordner.
- Klemmt ein Schritt beim Öffnen länger, steht oben, welcher es ist, zum Beispiel „Zugriff auf die Ordner prüfen“ oder „Speicherstände der Klasse lesen“. Die Daten auf den Laufwerken bleiben dabei unverändert.

## 0.45 vom 24.11.2026

### Schüler

- Dein Wappenschrank wächst mit dir: In Klasse 6 öffnet sich die Schildteilung. Du teilst deinen Schild in zwei Farben, zum Beispiel gespalten, geviert oder geschacht. Die zweite Farbe suchst du dir aus deinen gekauften Farben aus.
- In den nächsten Klassen kommen dazu: Helm mit Helmdecke und Helmschmuck (Klasse 7), zwei Tiere als Schildhalter (Klasse 8), ein Wahlspruch auf einem Band (Klasse 9) und der Prunkrahmen mit Mantel, Kranz, Kette und Postament (Klasse 10).
- Unter „Später im Wappenschrank“ siehst du an deinem eigenen Wappen, wie jeder spätere Bereich aussieht.

### Lehrkraft

- Alle Wappenbereiche bis Klasse 10 sind gebaut. Ein Bereich öffnet sich mit der Klassenstufe der Klasse, ein Teil darin mit dem Rang. Jeder Bereich kostet zusammen etwa 5.000 Münzen.
- Klasse 6: zehn Schildteilungen (Rang 3 bis 5). Klasse 7: drei Helme, zwei Helmdecken, dreimal Helmschmuck. Klasse 8: Löwe, Hirsch, Bär, Greif und Einhorn als Schildhalter. Klasse 9: 30 feste Wahlsprüche, sechs davon lateinisch mit Übersetzung; Schüler tippen nichts selbst. Klasse 10: Lorbeerkranz, Kette, Postament und Wappenmantel (bis Rang 11).
- Das volle Wappen erscheint nur groß auf der Wappenseite. In der Kopfzeile, auf der Regionskarte und in der Bestenliste steht weiter nur der Schild, jetzt mit Schildteilung.
- Die Bereiche für Klasse 7 bis 10 werden erst nutzbar, wenn es für diese Klassenstufen Aufgaben gibt. Bis dahin sind sie nur als Ausblick zu sehen.

## 0.44 vom 24.11.2026

### Schüler

- Klasse 6, Kapitel 2 „Rechnen mit Brüchen“ ist da: Du addierst und subtrahierst Brüche, vervielfachst und teilst sie, multiplizierst und dividierst sie und rechnest mit Punkt vor Strich und Klammern. Das sind 336 neue Aufgaben.
- Neu: „Brüche dividieren“ ist ein Meilenstein ab Gold. Spielst du um Bronze oder Silber, ist er für dich ein freiwilliger Abstecher: Dein Kapitel schaffst du auch ohne ihn. Gehst du ihn trotzdem, kannst du dir dort eine goldene Krone holen.
- Neue Bilder: der Akku mit Ladebalken und das Rechteckbild, an dem du siehst, was ein Bruch von einem Bruch ist.

### Lehrkraft

- Kapitel 2 „Rechnen mit Brüchen“ folgt den Lerneinheiten 1 bis 7 im Schnittpunkt 6: 14 Lernziele mit je 24 Aufgaben. Tor 2 öffnen Sie wie gewohnt unter Tore.
- Staffel: F mit Nennern bis 12, ungleichnamig nur, wenn ein Nenner ein Vielfaches des anderen ist. G: Hauptnenner ist das Produkt. M: Hauptnenner kleiner als das Produkt, gemischte Zahlen mit Übertrag. E: drei Brüche, große Nenner, Fehlersuche und Rückwärtsaufgaben.
- Jedes Ergebnis muss vollständig gekürzt sein („Fast richtig“ höchstens zweimal). Ein unechter Bruch zählt wie die gemischte Zahl. Auf F und G haben Aufgaben mit ungleichnamigen Brüchen zwei Schritte, ab M zählt nur das Ergebnis.
- Neu: der Niveau-Meilenstein. „Brüche dividieren“ ist im Buch mit M markiert und hat nur Aufgaben auf M und E (je 12 je Lernziel). Für Schüler mit Zielniveau F oder G ist er ein Abstecher: Er zählt nicht für den Kapitelabschluss und erscheint bei ihnen als „Abstecher“, nie als Lücke. Geht ein Schüler ihn freiwillig, arbeitet er auf M und kann dort eine goldene Krone holen; Sie sehen sie in seiner Übersicht.
- Ändern Sie das Zielniveau eines Schülers, wechselt der Niveau-Meilenstein sofort die Rolle. Kronen und Siegel bleiben.
- In „Punkt vor Strich und Klammern“ kommt auf F und G keine Division durch einen Bruch vor, auf M und E schon.
- Sachaufgaben stammen aus dem Alltag (Rezepte, Wege, Zeit, Akku), ohne Dezimalzahlen. Heftaufgaben gibt es in diesem Kapitel nicht.
- 9 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „Zähler und Nenner getrennt addiert“ und „beim Dividieren keinen Kehrwert gebildet“.

## 0.43 vom 24.11.2026

### Schüler

- Klasse 6 beginnt: Kapitel 1 „Brüche“ ist da. Du erkennst Brüche über 1, wandelst gemischte Zahlen um, erweiterst und kürzt, vergleichst Brüche, rechnest Bruchteile von Größen aus und arbeitest am Zahlenstrahl. Das sind 288 neue Aufgaben auf allen vier Niveaus.
- Neu: Fehlt in einem Bruch der Zähler oder der Nenner, steht das Feld genau an dieser Stelle im Bruch.
- Neu: Stimmt dein Bruch, ist aber noch nicht vollständig gekürzt, liest du „Fast richtig“ und darfst nachbessern. Das kostet dich keinen Versuch.
- Wird ein Lernziel wackelig, kann dich eine Brücke auch zu Aufgaben aus Klasse 5 führen.

### Lehrkraft

- Klasse 6 hat eine eigene Aufgabendatei. Eine Klasse, deren Name mit 6 beginnt (zum Beispiel 6a), sieht nur die Tore von Klasse 6. Tor 1 öffnen Sie wie gewohnt unter Tore.
- Kapitel 1 „Brüche“ folgt den Lerneinheiten 1 bis 6 im Schnittpunkt 6: 12 Lernziele mit je 6 Aufgaben auf F, G, M und E.
- Nenner in den Aufgaben: F bis 10, G bis 20, M bis 50 und 100, E bis 200. Beim Erweitern und Kürzen entstehen größere Nenner (F bis 100, G bis 200, M bis 600, E bis 1000).
- Ab „Vollständig kürzen“ zählt nur der vollständig gekürzte Bruch. Ein ungekürzter Bruch mit richtigem Wert bekommt höchstens zweimal je Aufgabe den Hinweis „Fast richtig“ ohne Abzug, danach zählt er als Fehlversuch. Bis „Erweitern“ zählt jeder gleichwertige Bruch.
- Bruchteile von Größen: Die Ergebnisse sind ganze Zahlen in der kleineren Einheit. Auf M und E wählt der Schüler die Einheit selbst.
- Heftaufgaben gibt es nur bei „Brüche am Zahlenstrahl eintragen“, auf M und E je zwei von sechs.
- Brücken und Voraussetzungen reichen in die Klasse 5 zurück, zum Beispiel zum kleinen Einmaleins und zu den Bruchteilen aus Kapitel 9.
- 7 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „nicht vollständig gekürzt“ und „nur den Zähler erweitert“.
- Noch nicht enthalten: Die Niveau-Meilensteine (Lerneinheiten nur für M oder E) kommen mit Kapitel 2, der Wappenbereich für Klasse 6 später.

## 0.42 vom 22.11.2026

### Schüler

- Kapitel 9 „Brüche und Dezimalzahlen“ ist da: Bruchteile erkennen, färben und vergleichen, Bruchteile von Größen berechnen und Dezimalzahlen lesen, ordnen und umwandeln. Das sind 192 neue Aufgaben auf allen vier Niveaus.
- Neu: Einen Bruch gibst du mit Zähler über Nenner ein. Bei „Teile färben“ tippst du die Teile an, die du färben willst.
- Brüche stehen überall mit waagerechtem Bruchstrich. Die Stellenwerttafel hat jetzt ein Komma und Spalten für Zehntel, Hundertstel und Tausendstel.
- Am Handy passt eine Aufgabe mit Zahlenstrahl jetzt auf den Bildschirm.

### Lehrkraft

- Kapitel 9 hat 8 Lernziele mit je 6 Aufgaben auf F, G, M und E. Tor 9 öffnen Sie wie gewohnt unter Tore.
- Nenner: F 2, 3 und 4, G bis 8 und 10, M bis 12 und 100, E bis 20. Brüche über 1 gibt es ab M. Gekürzt, erweitert und gerechnet wird mit Brüchen nicht.
- Bei der Brucheingabe zählt jeder gleichwertige Bruch, beim Färben jede Auswahl mit der richtigen Anzahl. Dezimalzahlen: F Zehntel, G Hundertstel, M Tausendstel.
- 10 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „Zähler und Nenner vertauscht“, „größerer Nenner, größerer Bruch“ und „0,15 größer als 0,5“.

## 0.41 vom 22.11.2026

### Schüler

- Kapitel 8 „Flächeninhalt und Umfang“ ist da: Kästchen zählen, Umfang bestimmen, Flächeneinheiten, Rechteck und Quadrat berechnen und zusammengesetzte Figuren. Das sind 216 neue Aufgaben auf allen vier Niveaus.
- Neu beim Kästchenfärben: Du färbst eine Figur mit so vielen Kästchen oder mit diesem Umfang. Jede passende Figur ist richtig.
- Neue Bilder: Figuren auf dem Zentimeterraster, zerlegte Figuren mit nummerierten Teilflächen und ab M Skizzen mit Maßen.

### Lehrkraft

- Kapitel 8 hat 9 Lernziele mit je 6 Aufgaben auf F, G, M und E, dazu den Abstecher „Flächen schätzen“. Tor 8 öffnen Sie wie gewohnt unter Tore.
- Einheiten: F cm², dm² und m², G dazu mm² und km², ab M dazu a und ha. Bis G stehen Figuren maßstäblich auf dem Raster, ab M als Skizze.
- Zusammengesetzte Figuren bestehen nur aus Rechtecken: F zeigt die Zerlegung, G zerlegt selbst, M hat fehlende Seiten, E rechnet auf zwei Wegen.
- 10 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „Umfang und Flächeninhalt verwechselt“, „Umrechnungszahl 10 statt 100“ und „Loch nicht abgezogen“.

## 0.40 vom 21.11.2026

### Schüler

- Kapitel 7 „Kreis und Winkel“ ist da: Kreise, Winkel vergleichen, Winkelarten, Winkel schätzen, messen und zeichnen, dazu Dreiecke und das Gradnetz. Das sind 264 neue Aufgaben auf allen vier Niveaus.
- Neu ist das Winkeldrehen: Das Geodreieck liegt am festen Schenkel, du drehst den zweiten Schenkel, bis der Winkel stimmt.
- Kreise zeichnest du im Gitter: erst auf den Mittelpunkt tippen, dann auf einen Punkt der Kreislinie.
- Neue Bilder: Winkel mit farbigem Bogen, Geodreieck mit beiden Skalen, Kreis am Lineal und das Gradnetz mit echten Städten.

### Lehrkraft

- Kapitel 7 hat 11 Lernziele mit je 6 Aufgaben auf F, G, M und E. Tor 7 öffnen Sie wie gewohnt unter Tore.
- Gemessen wird am Geodreieck: F in Zehnerschritten, G in Fünferschritten, M gradgenau mit überstumpfen Winkeln, E sucht Fehler beim Anlegen. Beim Messen und Zeichnen gelten 2° Spielraum.
- Winkelarten: spitz, recht und stumpf ab F, gestreckt und Vollwinkel ab G, überstumpf ab M. Die Winkelsumme im Dreieck kommt nur auf E vor.
- 16 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „Radius und Durchmesser verwechselt“, „lange Schenkel, großer Winkel“ und „falsche Skala am Geodreieck“.
- Die Zeigeruhr hat etwas kleinere Ziffern, damit der Stundenzeiger sie nicht verdeckt.

## 0.39 vom 21.11.2026

### Schüler

- Kapitel 6 „Größen und Sachaufgaben“ ist da: Größen schätzen, Geld, Zeit, Gewicht, Länge, Maßstab und Sachaufgaben. Das sind 360 neue Aufgaben auf allen vier Niveaus.
- Neu ist die Antwort mit Einheit: Du tippst die Zahl und wählst die Einheit. 2,5 km und 2500 m sind beide richtig.
- Bei Sachaufgaben kreuzt du zuerst die wichtigen Angaben an, wählst die Rechnung, rechnest und wählst den Antwortsatz.
- Neue Bilder helfen dir: Münzen und Scheine, Uhr, Waage, Einheitentafel, Karte mit Lineal und Zeitleiste.

### Lehrkraft

- Kapitel 6 hat 15 Lernziele mit je 6 Aufgaben auf F, G, M und E. Tor 6 öffnen Sie wie gewohnt unter Tore.
- Gerechnet wird ohne Kommazahlen. Das Komma ist nur eine Schreibweise: Geld auf F gemischt („3 € 50 ct“), ab G mit Komma, Länge und Gewicht mit Komma ab M. Brüche wie ½ h und das Milligramm ab M.
- Maßstab: F mit Maßstabsleiste, G 1:100 und 1:1000, M 1:25 000 und 1:50 000, E Maßstab bestimmen. Auf M und E gibt es je zwei Heftaufgaben mit Kontrollwert. Liter kommen nicht vor.
- 13 neue Fehlvorstellungen erscheinen in der Auswertung, zum Beispiel „Einheit fehlt“, „falsche Umrechnungszahl“ und „Zeit im Zehnersystem gerechnet“.

## 0.38 vom 21.11.2026

### Schüler

- Kapitel 5 „Geometrische Grundbegriffe und ebene Figuren“ ist da: Strecke und Gerade, Senkrechten, Parallelen, Koordinatensystem, Entfernung und Abstand, Symmetrie und die Vierecke. Das sind 384 neue Aufgaben auf allen vier Niveaus.
- Neu ist das Gitterzeichnen: Du tippst Gitterpunkte an, und das Programm zeichnet die Strecke, die Gerade oder die Figur. Es geht mit der Maus, mit dem Finger oder mit den Pfeiltasten und der Leertaste.
- Beim Spiegeln färbst du Kästchen oder setzt Eckpunkte. Nach der Aufgabe siehst du die Lösung im Bild.
- Bei manchen Aufgaben zeichnest du im Heft mit dem Geodreieck und tippst zur Kontrolle eine gemessene Länge ein. 2 mm daneben zählen noch als richtig.

### Lehrkraft

- Kapitel 5 hat 16 Lernziele mit je 6 Aufgaben auf F, G, M und E. Tor 5 öffnen Sie wie gewohnt unter Tore.
- Gemessen wird am Lineal im Bild und an Kästchen (2 Kästchen sind 1 cm), ohne Kommazahlen. Koordinaten bleiben im ersten Quadranten.
- Bei 5.5.6 gehört die Punktsymmetrie dazu. Vierecke werden über Seiten, rechte Winkel und Symmetrieachsen beschrieben, Diagonalen erst ab M. Ein Trapez hat mindestens ein Paar paralleler Seiten (Haus der Vierecke).
- 17 neue Fehlvorstellungen für die Geometrie erscheinen in der Auswertung, zum Beispiel „Diagonale als Symmetrieachse“ und „verschoben statt gespiegelt“.

## 0.37 vom 21.11.2026

### Schüler

- Wappen, Siegel, Kronen, Münzen und Hoftitel in der Kopfzeile sind größer und besser zu erkennen.
- Im Schlossgarten führt jetzt ein Knopf „Weitermachen“ direkt zur nächsten Aufgabe. Daneben steht klein, wohin es geht.
- Hast du die Lösung einer Aufgabe schon gesehen, zählt sie am selben Tag nicht für dein Siegel und bringt 1 Münze. Ab dem nächsten Tag zählt sie wieder.

### Lehrkraft

- Eine Aufgabe zählt am selben Tag nicht fürs Lernziel, wenn das Kind ihre Lösung schon gesehen hat, nach zwei Fehlversuchen oder mit dem Lösungsschritt-Kärtchen. Durchklicken bringt keine Siegel.
- Neue Auffälligkeit „Lösungen durchgeklickt“: mindestens 5 der letzten 10 Aufgaben mit gesehener Lösung, jede in unter 30 Sekunden.
- Der Administrator hat unter Aufgaben einen Aufgabentester. Er sieht jede Aufgabe wie ein Schüler, hakt sie als kontrolliert ab oder meldet einen Fehler. Für die Schüler ändert sich dadurch nichts.

## 0.36 vom 21.11.2026

### Schüler

- Kapitel 2 „Natürliche Zahlen“ ist da: Zahlenstrahl und Stellenwerte, Große Zahlen, Runden, Schätzen, Zweiersystem und der Abstecher Römische Zahlzeichen. Das sind 312 neue Aufgaben auf allen vier Niveaus.
- Neu ist das Ordnen: Du bringst Karten in die richtige Reihenfolge, mit der Maus oder mit den Pfeiltasten.
- Beim Schätzen siehst du ein Bild mit vielen Dingen. Ab Niveau M zählt jede Antwort, die nah genug dran ist. Danach erfährst du immer die genaue Anzahl.
- Römische Zahlzeichen und Zahlen im Zweiersystem tippst du über Tasten auf dem Bildschirm.
- Große Zahlen gliedert das Zahlenfeld beim Tippen in Dreierblöcke: 1 250 000.

### Lehrkraft

- Kapitel 2 hat 13 Lernziele in fünf Meilensteinen und einem Abstecher. Der Abstecher Römische Zahlzeichen zählt nicht für den Abschluss des Kapitels.
- Tor 2 ist für deine Klasse geschlossen, bis du es unter Klasse › Unterricht öffnest.
- Auf F und G zählt beim Schätzen der Rechenweg und ist eindeutig. Ab M ist jede Antwort im Schätzbereich richtig, ein Fünftel über oder unter der wahren Anzahl.
- Auswertung, typische Fehler und Tafelbild kennen die neuen Eingaben Ordnen, Zeichen tippen und Schätzen.
- Die Startdateien musst du nicht neu erstellen.

## 0.35 vom 20.11.2026

### Schüler

- „Gespeichert um …“ steht nicht mehr in der Kopfzeile unter dem Wappen, sondern klein unten links und nur noch auf der Startseite Schlossgarten. In einer Aufgabe steht dort die Kennung. Klappt das Speichern nicht, steht die Warnung weiter oben in der Kopfzeile, auf jeder Seite.

### Lehrkraft

- Jeder Bereich beantwortet eine Frage. Lernstand: Was plane ich für die nächste Stunde, wen fördere ich, was wiederhole ich mit allen? Aufgaben: Welche Aufgaben funktionieren nicht, und welche greife ich an der Tafel auf? „Jetzt“ bleibt, wie es war.
- Neu ist „Ansicht anpassen“ oben in Lernstand und Aufgaben. Dort schaltest du Auswertungen ein, die nicht jeder braucht. Zu jeder steht ein Satz, wofür sie gut ist. Anfangs sind sie aus. Die Ansicht gilt für alle deine Klassen und liegt in deinen Lehrerdaten, sie ist also an jedem Schulrechner gleich. Unten im Bereich steht, wie viele Auswertungen ausgeblendet sind.
- Lernstand der Klasse, von oben nach unten: Kennzahlen, „Wer braucht Förderung?“ (Auffälligkeiten und die Filter viel Hilfe, überschätzt, unterschätzt mit Namen), „Wer steht wo?“ (die Heatmap) und „Was wiederhole ich mit allen?“ (Lernziele im Vergleich und die häufigsten typischen Fehler der Klasse). Kompetenzprofil, Selbsteinschätzung, Vorwissen aus dem Einstiegscheck sowie Heftcheck und Sicherheitsangabe schaltest du bei Bedarf ein.
- Der Lernstand zeigt anfangs nur das Aktuelle Kapitel, sobald dort jemand gearbeitet hat. Vorher zeigt er die Kapitel, in denen schon gearbeitet wurde. Die anderen erreichst du über die Auswahl bei „Wer steht wo?“.
- Hoftitel steht jetzt unter Klasse › Schüler, „Meilensteine öffnen und sperren“ unter Klasse › Unterricht.
- Seite eines Lernziels: Fest sind „Wer steht wo?“, häufigste typische Fehler und Hilfebedarf. Lösungsquote nach Niveau und schwierigste Aufgaben sind einschaltbar.
- Seite eines Schülers, auch im Klassenraum: Fest sind Weg über die Lernziele, typische Fehler, Hilfebedarf und Notiz. Meilensteine sind anfangs an. Versuchsverlauf, Kompetenzprofil, Lösungsquote nach Anforderungsbereich, Wirkung der Hilfekärtchen, Niveau der letzten Aufgaben und Versuchsprotokoll sind einschaltbar.
- Aufgaben: Oben steht „Diese Aufgaben solltest du dir ansehen“ mit den Aufgaben, die zum Prüfen markiert sind, die nie gelöst wurden, und den schwierigsten, jeweils mit Tafelbild. Darunter steht „Alle Aufgaben“ mit sechs Spalten. AFB, Typ, erster Versuch, Abbrüche und Zeit schaltest du als Spalten dazu. Die drei Gruppentabellen sind jetzt eine Karte „Nach Gruppen“ mit Umschalter und anfangs aus. Aufgabenmeldungen stehen oben, solange eine offen ist, sonst unten.
- Der Diagnosebericht eines Schülers hat immer denselben Inhalt, egal wie die Ansicht eingestellt ist. Kompetenzprofil, Wirkung der Hilfekärtchen und Hilfebedarf sind nicht mehr darin.
- Die Startdateien musst du nicht neu erstellen.

## 0.34 vom 20.11.2026

### Schüler

- Die Kopfzeile ist schlanker. Neben dem Siegel steht nur noch die Zahl. Wer mit der Maus darauf zeigt, liest „5 Siegel. Klick: Das kannst du schon“.
- Den Knopf „Wappen“ gibt es nicht mehr. Ein Klick auf dein Wappen links oben öffnet die Wappen-Seite. Das Wappen bekommt beim Darüberfahren einen hellen Rahmen und, solange die Wappen-Seite offen ist, einen dunklen. Die goldene Marke für Neues beim Wappen sitzt jetzt an der Ecke des Wappens.
- „Schlossgarten“ hat einen kleinen Burgturm, „Spiele“ einen Würfel.
- Wie viele Siegel bis zum nächsten Rang fehlen, steht nicht mehr in der Kopfzeile, sondern auf der Wappen-Seite: „Noch 2 Siegel, dann wirst du Kundschafter und schaltest neue Teile frei.“

### Lehrkraft

- Keine Änderung. Die Startdateien musst du nicht neu erstellen.

## 0.33 vom 20.11.2026

### Schüler

- Kapitel 1 „Daten und Diagramme“ hat jetzt Aufgaben: 9 Lernziele mit je 6 Aufgaben auf F, G, M und E, zusammen 216. Die Themen sind Strichliste und Häufigkeitstabelle, Säulen-, Balken- und Bilddiagramm lesen, Diagramme zeichnen, Diagramme vergleichen und prüfen sowie eine eigene kleine Umfrage auswerten.
- Neu ist „Strichliste anlegen“. Mit „+ Strich“ setzt du einen Strich in die passende Zeile. Auf F und G legt das Programm den fünften Strich von selbst quer. Ab M setzt du den Querstrich mit dem Knopf „Querstrich“ selbst, und ein falsches Bündel zählt als Fehler.
- Neu ist „Säulen zeichnen“. Du ziehst eine Säule an ihrem Griff nach oben oder klickst auf die richtige Höhe. Die Säule rastet auf den Linien ein. Mit der Tastatur geht es über die Pfeiltasten, Bild auf und Bild ab, Pos1 und Ende. Beim Ziehen läuft keine Zahl mit, du liest an der Achse ab. „Säule zurücksetzen“ stellt die gewählte Säule zurück.
- Säulen- und Balkendiagramme beginnen immer bei 0 und gehen in gleichen Schritten. Auf F ist jede Linie beschriftet, ab G jede zweite oder fünfte. Nur die Aufgaben zu täuschenden Diagrammen auf M und E zeigen absichtlich eine abgeschnittene Achse.
- Bilddiagramme haben ein Bild je Diagramm und den Schlüssel oben. Halbe Bilder gibt es erst ab M, senkrecht in der Mitte geteilt.
- Ohne Vorgabe der Lehrkraft beginnt die Etappe auf der Startseite jetzt in Kapitel 1.

### Lehrkraft

- Lernstand, Aufgabenauswertung und Tafelbild kennen die beiden neuen Formate „Strichliste anlegen“ und „Säulen zeichnen“ und zeigen die richtige Lösung als Bild.
- Die Diagnose kennt die Fehlvorstellungen zu Strichlisten und Diagrammen, zum Beispiel „Bündelt die Strichliste falsch“ und „Zählt die Linien des Diagramms, statt die Zahlen an der Achse zu beachten“.
- Die Startdateien musst du nicht neu erstellen.

## 0.32 vom 19.11.2026

Im Schulnetz erprobt am 20.11.2026.

### Schüler

- Auf der Anmeldung steht unter „Aufbrechen“ nicht mehr „Ohne Ordner ausprobieren“. Damit hätte ein Schüler nur im Browser seines PCs gearbeitet, und du hättest nichts davon gesehen. Das Ausprobieren gibt es nur noch in der Datei ohne Schuleinrichtung.

### Lehrkraft

- Lehrer- und Administrator-Dashboard fragen die Laufwerke nur noch beim ersten Mal ab. Hat der Browser die Erlaubnis noch, geht es ohne Zwischenschritt ins Dashboard. Sonst zeigt eine Karte „Deine Laufwerke sind hinterlegt“ die Ordner; ein Klick darauf holt die Erlaubnis des Browsers. Wählst du dort einmal „Bei jedem Besuch zulassen“, entfällt auch dieser Klick. Ein bekanntes Kürzel wird nicht mehr abgefragt.
- Oben rechts in der Kopfzeile zeigt ein grünes Schild „Laufwerke verbunden“, welche Ordner und Dateien gefunden wurden. Ein Klick darauf öffnet die Liste der Laufwerke; dort lässt sich ein anderer Ordner wählen. Fehlt etwas, wird das Schild rot.
- In allen Reitern beider Dashboards lassen sich die Karten auf- und zuklappen. Anfangs ist alles zugeklappt, außer Klassenraum und Akut-Zone im Reiter „Jetzt“ und einer Karte, die allein in ihrem Reiter steht. Oben rechts neben den Reitern stehen „Alle aufklappen“ und „Alle zuklappen“. Der Browser merkt sich, was offen ist.
- „Mit einer Beispielklasse ausprobieren“ steht jetzt als kleiner Link unten auf „Deine Klassen“.
- Die Startdateien musst du nicht neu erstellen.

## 0.31 vom 19.11.2026

### Schüler

- Keine Änderung im Spiel.

### Lehrkraft

- Die Klassenwahl oben in der Kopfzeile ist wieder lesbar. Bisher stand dort weiße Schrift auf weißem Feld, sodass weder die offene Klasse noch die Liste der Klassen zu sehen war, obwohl man wählen konnte.
- Mit nur einer eigenen Klasse steht ihr Name jetzt oben in der Kopfzeile, damit immer erkennbar ist, welche Klasse offen ist.
- Die Startdateien musst du nicht neu erstellen.

## 0.30 vom 19.11.2026

### Schüler

- Keine Änderung im Spiel.

### Lehrkraft

- Neu im Administrator-Dashboard unter „Klassen und Lehrkräfte“: Testklassen. Eine Testklasse hat 5 bis 30 simulierte Schüler mit Vornamen und Profil (sicher, schnell, durchschnittlich, wackelig, rät, blockiert oft, ruft oft Hilfe, wird oft inaktiv) und drei Probe-Codes, mit denen du selbst mitarbeitest. Beim Anlegen entstehen auf Wunsch 1, 3 oder 6 Schulwochen Vergangenheit, damit Lernstand und Rückblick sofort etwas zeigen.
- „Simulation starten“ lässt die simulierten Schüler live arbeiten, in echtem oder dreifachem Tempo, 45 Minuten, 90 Minuten oder bis du anhältst. Sie reagieren auf die Lehrkraft: Antworten auf Hilferufe, Tore, Meilensteinfreigaben, Sonderaufträge, Münzgaben, Nachrichten und Spielpause. Das geht auch auf demselben PC wie das Lehrer-Dashboard; bremst der Browser das Fenster im Hintergrund, holen die Schüler die Zeit nach.
- Im Lehrer-Dashboard trägt eine Testklasse oben das Schild „Testklasse“. Sie zählt nicht in Nutzungsstatistik, Auffällige Aufgaben und Aufgabenmeldungen und wird nicht ins neue Schuljahr übernommen.
- Die Startdateien musst du nicht neu erstellen.

## 0.29 vom 19.11.2026

### Schüler

- Keine Änderung im Spiel.

### Lehrkraft

- Behoben: Das Lehrer-Dashboard brach nach der Ordnerwahl mit „Aborted due to security policy“ ab. Beim Öffnen einer Klasse legte es noch eine alte Kopie `_mathekingdom/schueler-dashboard.js` in den Klassenordner, und die Schulrichtlinie verbietet dort Skriptdateien. Diese Kopie braucht seit 0.21 niemand mehr; das Dashboard legt sie im Schulbetrieb nicht mehr an.
- Schlägt eine Kopie für Tage ohne Internet fehl, steht das nur im Betriebsprotokoll. Das Öffnen geht trotzdem weiter.
- Die Startdateien musst du nicht neu erstellen.

## 0.28 vom 19.11.2026

### Schüler

- Keine Änderung im Spiel. Die Kopie für Tage ohne Internet heißt jetzt `_mathekingdom/schueler-kopie.txt`.

### Lehrkraft

- Behoben: „Kopie des Dashboards … fehlgeschlagen: Aborted due to security policy“. Edge und Chrome durften auf den Tauschlaufwerken keine Skriptdatei (.js) anlegen. Die Kopien für Tage ohne Internet heißen jetzt `lehrer-kopie.txt` und `schueler-kopie.txt` und sind gewöhnliche Textdateien.
- Damit die Startdateien ohne Internet die neue Kopie finden, erstelle die Schüler- und Lehrer-Startdateien im Administrator-Dashboard einmal neu. Mit Internet laufen alte Startdateien weiter wie bisher.

## 0.27 vom 19.11.2026

### Schüler

- Manchmal schickt dir der König eine Gabe: einen Brief mit goldenem Siegel. Öffnest du ihn, bekommst du die Münzen darin.
- Auf dem Brief eines Sonderauftrags steht jetzt, wie viele Münzen du am Ende bekommst.

### Lehrkraft

- Neu unter Klasse, Unterricht: „Belohnung für den Sonderauftrag“. Du stellst für deine Klasse ein, wie viele Münzen ein erledigter Sonderauftrag bringt (50, 100, 250, 500 oder 1000, Standard 100). Bereits verschickte Aufträge behalten ihren Betrag.
- Hat der Administrator einem Schüler Münzen geschickt, steht das in seinem Schülerprofil.
- Administrator: In der Schülerliste einer Klasse gibt es „Münzen schicken“ (50 bis 1000 und 5.000 zum Testen, mit einem kurzen Satz). Ungeöffnete Gaben lassen sich zurückziehen, Münzen abziehen geht nicht. Die Gaben stehen im Betriebsprotokoll.

## 0.26 vom 19.11.2026

### Schüler

- Klick auf deine Siegel oben: Eine neue Seite „Das kannst du schon“ zeigt alle Lernziele mit Siegel als Ich-kann-Sätze, geordnet nach Kapitel und Meilenstein.
- „Nächste Aufgabe“ und „Hier geht es weiter“ bleiben in dem Meilenstein, an dem du gerade arbeitest. Erst wenn er geschafft ist, geht es mit „Weiter zu …“ zum nächsten. Abstecher werden dir dann angeboten.
- Der Seitenblick sagt jetzt, wo es danach weitergeht.
- Meilensteine, die deine Lehrkraft noch zurückhält, liegen im Nebel und öffnen sich, wenn du die offenen gemeistert hast.

### Lehrkraft

- Neu unter Klasse, Unterricht: „Meilensteine im Kapitel“. Standardmäßig sind alle offen. Schaltest du das aus, bleiben nur die angehakten offen, und die übrigen öffnen sich für jeden Schüler, wenn er die angehakten gemeistert hat.

## 0.25 vom 19.11.2026

### Schüler

- Schriftlich multiplizieren: Das Rechenraster steht wieder sauber wie im Heft. Vorher fiel es auseinander, die Ziffern standen untereinander statt nebeneinander.
- Alle Rechenraster ohne Karohintergrund: Jede Spalte ist gleich breit, so stehen Ziffern und Felder genau untereinander.
- Beim schriftlichen Multiplizieren gibt es über dem Ergebnis kleine Felder für Überträge. Sie sind nur zum Notieren da und werden nicht bewertet.

### Lehrkraft

- Für dich ändert sich nichts.

## 0.24 vom 19.11.2026

### Schüler

- Für dich ändert sich nichts.

### Lehrkraft

- Administrator-Dashboard, Bereich „Betrieb“, neue Karte „Nutzungsstatistik“ (ADR 0025): je Klasse und für alle Klassen aktive Speicherstände, bearbeitete Aufgaben und Lösungsquote, Starts, Starts ohne Netz, technische Probleme sowie die zuletzt genutzte Version und der Browser, für die letzten 7 oder 30 Tage oder das ganze Schuljahr. Gezählt werden Speicherstände, ohne Namen und ohne Lernstand.
- Administrator-Dashboard, Bereich „Aufgaben“, neue Karten „Auffällige Aufgaben“ und „Je Aufgabentyp“: Auffällig ist eine Aufgabe, wenn mindestens drei Schüler dieselbe falsche Antwort geben, die kein hinterlegter typischer Fehler ist, wenn sie viel seltener gelöst wird als die übrigen Aufgaben desselben Lernziels und Niveaus, oder wenn sie oft abgebrochen wird. Jede auffällige Aufgabe lässt sich gleich sperren. Die Übersicht nennt die Zahl der auffälligen Aufgaben.

## 0.23 vom 19.11.2026

### Schüler

- Unten links steht klein und grau die Kennung deiner Aufgabe, zum Beispiel 5.3.1-K1-F-01. Ist eine Aufgabe fehlerhaft, kann deine Lehrkraft sie damit melden.
- Eine gesperrte Aufgabe bekommst du nicht mehr, sondern eine andere zum selben Lernziel. Fehlversuche an ihr zählen nicht.

### Lehrkraft

- Aufgabenmeldungen (ADR 0025): Die Kennung einer Aufgabe steht in der Akut-Zone, oben in der Ansicht eines Schülers („Gerade bei“) und in der Aufgabenauswertung, jeweils mit „Aufgabe melden“. Im Bereich Aufgaben meldest du auch frei mit Kennung, Art (Lösung falsch, nicht lösbar, unklar formuliert, Bild falsch) und einem Satz und siehst den Stand deiner Meldungen.
- Administrator-Dashboard, neuer Bereich „Aufgaben“: alle Meldungen je Kennung mit Aufgabentext und Lösung, Stand (offen, behoben, kein Fehler), Export als Textdatei zum Korrigieren der Erzeuger, und Aufgaben schulweit sperren oder wieder freigeben. Die Übersicht zeigt offene Meldungen.

## 0.22 vom 19.11.2026

### Schüler

- Für dich ändert sich nichts.

### Lehrkraft

- Lehrer-Dashboard aufgeräumt (ADR 0025): Der Bereich „Verwaltung“ heißt jetzt „Klasse“ und hat drei Abschnitte: Schüler (Namensliste, neue PIN, Zielniveau, Code-Kärtchen, Startdatei), Unterricht (Tore, Expedition, Einstiegscheck, Sicherheitsangabe, Rast und Ton, Spiele, Bestenliste, Hoftitel) und Berichte.
- Hast du mehrere Klassen, wechselst du oben in der Kopfzeile. Mit nur einer Klasse öffnet sie sich gleich nach dem Start.
- Backup und Betriebsprotokoll sind ins Administrator-Dashboard gezogen. Das Lehrer-Dashboard sichert weiter stündlich im Hintergrund. Warnungen siehst du nur noch, wenn du selbst etwas tun kannst, etwa ein zweites offenes Dashboard schließen.
- Je Klasse bleiben höchstens fünf Backups: der neueste und je der letzte der vier Tage davor, an denen gesichert wurde.
- Administrator-Dashboard in vier Bereichen: Übersicht (was jetzt Aufmerksamkeit braucht), Schule, Klassen und Lehrkräfte, Betrieb (Backups und Betriebsprotokoll aller Klassen). Neu sind dort: Klasse auflösen und ihre Daten löschen, Schüler endgültig löschen, neue PIN, Lehrkraft löschen (ihre Klassendateien werden dabei neu unterschrieben), Backups jeder Klasse sichern und einzeln oder ganz wiederherstellen.
- „Administratorrechte“ einer Lehrkraft heißen jetzt „Einblick in alle Klassen“.

## 0.21 vom 19.11.2026

### Schüler

- Mit der neuen Startdatei wählst du nur beim ersten Mal einen Ordner, und zwar den Ordner „Mathekingdom“ auf dem Schülertauschlaufwerk. Danach merkt sich der Browser ihn. Deine Klasse findet Mathekingdom aus deinem Code.

### Lehrkraft

- Neu: das Administrator-Dashboard (`Mathekingdom-Admin.html`). Damit beginnt die Einrichtung: Schuljahre, Klassen, Lehrkräfte mit Kürzel, Übernahme ins neue Schuljahr (5A-K4M2 wird 6A-K4M2), Startdateien und der Umzug alter Lehrerdaten.
- Das Lehrer-Dashboard startet mit deinem Kürzel. Beim ersten Mal wählst du die Ordner „Mathekingdom“ auf dem Schüler- und dem Lehrertauschlaufwerk, danach öffnest du jede Klasse ohne Auswahlfenster.
- Namensliste, PINs, Einstellungen, Notizen und Backups gehören jetzt zur Klasse und liegen auf dem Lehrertauschlaufwerk. Zwei Lehrkräfte können eine Klasse teilen; oben steht, wer sie gerade noch offen hat.
- Der hintere Teil eines Schülercodes ist jetzt schulweit einmalig.

## 0.20 vom 19.11.2026

### Schüler

- Die Ehrentafel im Schlossgarten ist wieder weg. Wenn du zu den fünf Besten der Klasse gehörst, siehst du deinen Hoftitel (Klassenkönig, Herzog, Graf, Ritter, Knappe) nur noch oben in deiner Kopfzeile. Die anderen sehen ihn nicht, auch nicht in den Bestenlisten.

### Lehrkraft

- Hoftitel (ADR 0023, geändert): keine Ehrentafel, keine Meldung, keine weibliche Form und kein Ausblenden mehr. Im Lernstand heißt die Karte jetzt „Hoftitel“, in der Verwaltung der Schalter „Hoftitel zeigen“. Die Wertung bleibt gleich.

## 0.19 vom 19.11.2026

### Schüler

- Im Schlossgarten hängt die Ehrentafel: die fünf Besten der Klasse in diesem Schuljahr, nach Kronen und Siegeln. Purpur zählt am meisten, dann Gold, Silber und Bronze. Auf die Tafel kommst du ab einer Silberkrone.
- Die fünf tragen einen Hoftitel mit Symbol: Klassenkönig (Krone), Herzog (Zepter), Graf (Schwert), Ritter (Helm), Knappe (Wimpel). Beim ersten Titel wählst du, ob du zum Beispiel König oder Königin heißt; ändern kannst du das jederzeit kostenlos. Dein Symbol steht oben neben deinem Rang und in den Bestenlisten neben deinem Beinamen.
- Der Titel gilt, solange du deinen Platz hältst. Wer nicht auf der Tafel steht, sieht keinen Platz. Du kannst dich ausblenden; dann rückt der Nächste nach.

### Lehrkraft

- Ehrentafel (ADR 0023): Im Lernstand siehst du die fünf Besten mit Namen, Hoftitel, Punkten und Kronen je Niveaustufe (je Meilenstein die beste Krone: F 1, G 2, M 4, E 6 Punkte, dazu 1 je Siegel), und wer sich ausgeblendet hat. Gezählt wird für alle gleich, unabhängig vom Zielniveau. Die Werte kommen aus den Speicherständen der Schüler und sind nicht fälschungssicher.
- In der Verwaltung unter „Spiele und Bestenliste“ schaltest du die Ehrentafel je Klasse aus. Standardmäßig ist sie an.

## 0.18 vom 19.11.2026

### Schüler

- Im Schlossgarten siehst du nur die Tore, die deine Lehrkraft schon geöffnet hat. Ein neues Tor wird dir beim nächsten Start einmal angekündigt und leuchtet kurz auf.

### Lehrkraft

- Torfreigabe (ADR 0022): In der Verwaltung unter „Tore“ hakst du an, welche Kapitel die Klasse sieht, in beliebiger Reihenfolge. Einzelnen Schülern kannst du zusätzlich Tore öffnen. Nicht freigegebene Tore fehlen bei den Schülern ganz. Ein Tor wieder zu schließen nimmt niemandem Siegel, Kronen oder Münzen.
- Wenn du ein Aktuelles Kapitel wählst, öffnet sich sein Tor für die Klasse mit. „Alle Kapitel offen“ ist jetzt der Knopf „Alle Tore öffnen“. Eine neue Klasse beginnt mit Tor 1; bestehende Klassen behalten die Tore, die bisher offen waren.

## 0.17 vom 19.11.2026

### Schüler

- Deine Lehrkraft kann dir einen Sonderauftrag schicken: einen Brief des Königs mit drei bis fünf Aufgaben. Er kommt nie mitten in einer Aufgabe, und du kannst ihn sofort öffnen oder später. Wenn du alle Aufgaben bearbeitet hast, bekommst du 100 Münzen dazu, egal wie viele richtig sind. Danach geht es dort weiter, wo du warst.

### Lehrkraft

- Sonderauftrag (ADR 0021): Im Bereich Jetzt im Schülerprofil schickst du einem Schüler drei bis fünf Aufgaben zu einem Lernziel. Vorgeschlagen werden seine schwächsten Lernziele und ihre Voraussetzungen. Das Niveau stellst du frei ein (vorbelegt eine Stufe unter dem Zielniveau), einzelne Aufgaben kannst du tauschen, und ein kurzer Satz kann dabei sein. Du siehst, ob der Auftrag geöffnet ist, wie weit der Schüler ist und welche typischen Fehler er gemacht hat, und bekommst einen Impuls, wenn er erledigt ist. Ein offener Auftrag lässt sich zurückziehen.
- Die Aufgaben zählen wie sonst für das Lernziel und das Wegstück, aber nicht für die Selbsteinschätzung und die Grundlagen-Schleife. Im Versuchsverlauf stehen sie als „Sonderauftrag“.

## 0.16 vom 19.11.2026

### Schüler

- Deinen Beinamen für die Bestenliste änderst du jetzt mit dem Knopf „Beiname ändern“. Die erste Änderung ist kostenlos, danach kostet jede Änderung 50 Münzen. Vorher fragt das Dashboard noch einmal nach.

### Lehrkraft

- Beiname ändern kostet nach der ersten Änderung 50 Münzen, damit Schüler nicht dauernd wechseln (ADR 0020). Jeder Schüler hat eine kostenlose Änderung, auch wer schon einen Beinamen gewählt hat. Du musst nichts einstellen.

## 0.15 vom 19.11.2026

### Schüler

- Drei neue Belohnungsspiele unter „Spiele“, je 100 Münzen, eine Runde höchstens 3 Minuten, jedes mit eigener Bestenliste:
- Steinmetz: Bausteine der Burg fallen von oben. Schieben mit ← und →, drehen mit ↑, schneller fallen mit ↓. Jede volle Reihe zählt.
- Grenzlauf: Lauf über die Landstraße, spring mit ↑ über Steine, Zäune und Gräben und duck dich mit ↓ unter den Raben. Gezählt werden Meilen.
- Kellerjagd: Sammle im Burgkeller alle Pergamentrollen und nimm dann die Treppe in den nächsten Keller. Weich den Ratten aus.

### Lehrkraft

- Drei weitere Belohnungsspiele (ADR 0019). Freigabe, Preis und Bestenliste funktionieren wie bei Botenritt und Burgmauer, du musst nichts einstellen.

## 0.14 vom 19.11.2026

### Schüler

- Der Wappenschrank ist viel größer: zwölf Farben, darunter Silber und Gold, und zwanzig Zeichen in den Gruppen Formen, Natur, Werkzeuge, Bauwerke und Tiere. Dein Wappen trägt ein großes Hauptzeichen und bis zu zwei kleine Beizeichen.
- Ehrenzeichen kannst du nicht kaufen, nur verdienen: Purpurrose (erste Purpurkrone), Kapitelband (ein ganzes Kapitel besiegelt), Wegstern (25 Wegstücke mit mindestens 4 von 5 richtig) und die Expeditionsfahne.
- Neue Ränge bis „Ritter der Karte“: Jetzt gibt es zwölf statt vier.
- Neu oben: „Spiele“. Die Rechenpause (Kopfrechen-Sprint) kostet 20 Münzen. Die Belohnungsspiele Botenritt und Burgmauer kosten 100 Münzen, eine Runde dauert höchstens 3 Minuten.
- Bestenliste der Klasse in den Belohnungsspielen, jede Woche neu. Du stehst dort mit deinem Wappen und einem Beinamen, den du dir aussuchst, und kannst dich ausblenden.
- Auf deinem Zielniveau bringt jede Aufgabe 20 Münzen, egal auf welchem Ziel du spielst. Darüber gibt es 25, darunter 10.

### Lehrkraft

- Münzen einlösen (ADR 0018): Oben in der Leiste stellst du die Spielfreigabe ein: aus, nur in der Spielpause oder verdient. Bei „verdient“ geht die Rechenpause immer und ein Belohnungsspiel nach jedem vierten Wegstück am Tag.
- Verwaltung, Karte „Spiele und Bestenliste“: Bestenliste pro Klasse abschaltbar. Die Schüler erscheinen dort nie mit Namen oder Code.
- Münzen hängen jetzt am Zielniveau des Schülers, damit ein teurer Wappenschrank niemanden auf F oder G abhängt. Bereits gekaufte Teile und Guthaben bleiben. Alte Wappen mit mehr als drei Zeichen behalten die drei teuersten.

## 0.13 vom 19.11.2026

### Schüler

- Neu beim Wappen: deine Aha-Momente. Dort stehen Fehler, die du einmal gemacht hast und jetzt nicht mehr machst. Ein Zeichen neben „Wappen“ zeigt, wenn ein neuer dazugekommen ist.

### Lehrkraft

- Kompetenzprofil (ADR 0017): Jede Aufgabe trägt eine prozessbezogene Kompetenz des Bildungsplans (Argumentieren, Probleme lösen, Modellieren, mit symbolischen Elementen umgehen, Kommunizieren). Lernstand und Schüler-Seite zeigen sie als Netzdiagramm mit Tabelle: Anteil der Aufgaben im ersten Versuch ohne Beispiel und Lösungsschritt richtig, ab 6 Aufgaben je Kompetenz.
- Lernziel-Seite: „Baut auf“ und „Darauf baut auf“, mit der Zahl der Siegel in der Klasse. Alle 85 Lernziele haben jetzt Voraussetzungen. Neu bieten auch Kopfrechnen geschickt, die Fachbegriff-Lernziele und das Vertauschungsgesetz eine Brücke an.
- Aha-Momente der Schüler: Jede Fehlvorstellung hat einen Satz in einfacher Sprache, den der Schüler sieht, sobald er den Fehler überwunden hat.
- Die Aufgabenübersicht zeigt je Aufgabe die Kompetenz, je Lernziel die Voraussetzungen und am Ende alle Kindersätze.

## 0.12 vom 19.11.2026

### Schüler

- Kommst du bei einem Lernziel zum ersten Mal ohne Beispiel und Lösungsschritt aus, sagt dir das Ergebnis Bescheid.
- Warst du unsicher und hattest trotzdem recht, liest du ab und zu: Du kannst mehr, als du denkst.
- Löst du ein Lernziel mehr als eine Woche nach dem Siegel im Rückblick oder Seitenblick richtig, steht am Meilenstein „gefestigt“ daneben.

### Lehrkraft

- Lernen sichtbar machen (ADR 0017): Neben dem Siegel gibt es den Lernzielstand „gefestigt“ (★), wenn das Lernziel mindestens 7 Tage nach dem Siegel im Rückblick oder Seitenblick richtig gelöst wurde.
- Lernstand: Die Heatmap lässt sich auf „nach Fehlvorstellungen“ umschalten. Jede Spalte ist ein typischer Fehler, jede Zelle aktiv oder überwunden (danach drei Aufgaben desselben Lernziels ohne ihn richtig).
- Lernstand: Filter über der Heatmap: „Braucht viel Hilfe“ (Beispiel oder Lösungsschritt in mindestens der Hälfte der letzten 10 Aufgaben eines Lernziels), „Überschätzt sich“ und „Unterschätzt sich“, jeweils mit Grund.
- Lernziel-Seite: Hilfebedarf je Schüler mit Trend von der ersten zur zweiten Hälfte der Aufgaben.
- Schüler-Seite: Versuchsverlauf der letzten 20 Aufgaben mit erstem und zweitem Versuch, typische Fehler mit „überwunden“, Hilfebedarf je Lernziel und ein Hinweis, wenn die Einschätzung nicht passt.

## 0.11 vom 19.11.2026

### Schüler

- Während einer Aufgabe ist die Kopfzeile schmal: Dein Wappen führt zurück, daneben siehst du dein Wegstück. Siegel, Kronen und Münzen siehst du wieder auf der Karte.
- Wegstücke: Die Aufgaben kommen in Päckchen zu fünf. „Aufgabe 3 von 5“ zeigt, wie weit du bist, am Ende siehst du, wie viele richtig waren.
- Seitenblick: Einmal im Wegstück kommt eine Aufgabe zu einem Lernziel, das du schon kannst. Dein Siegel behältst du in jedem Fall.
- Rast: Nach jedem vierten Wegstück am Tag schlägt Mathekingdom eine Minute Pause vor. Du kannst sie überspringen.
- Ohne Maus: Das Eingabefeld ist gleich bereit, Enter prüft, und nach dem Ergebnis bringt dich Enter zur nächsten Aufgabe.
- Der Tipp und die anderen Hilfekärtchen liegen jetzt direkt unter dem Eingabefeld.
- Das Ergebnis ist kürzer. Ist eine Aufgabe zweimal falsch, siehst du neben der Lösung auch das Beispiel und den Lösungsschritt.
- Siegel, Krone und Meilenstein bekommen einen kurzen eigenen Moment.

### Lehrkraft

- Konzentration über eine ganze Stunde (ADR 0016): Fokus-Modus, Wegstücke zu fünf Aufgaben mit einem Seitenblick, kürzere Rückmeldung, Arbeiten ohne Maus.
- Im Bereich Jetzt zeigt jede Kachel die Wegstücke von heute als Punktreihe (voll ab 4 von 5, halb ab 3 von 5).
- Neuer Live-Status „lässt nach“ mit Impuls: Die letzten zwei Wegstücke liegen deutlich unter dem Schnitt davor. Der Schüler bekommt dazu keine Meldung.
- Verwaltung, „Rast und Ton“: Rast nach jedem vierten Wegstück (standardmäßig an) und ein leiser Ton bei richtigen Aufgaben (standardmäßig aus).
- Seitenblicke stehen im Versuchsprotokoll, zählen aber für kein Siegel und keine Krone.

## 0.10 vom 18.11.2026

### Schüler

- Kapitel 4 „Multiplizieren und Dividieren“ ist vollständig: Stufen- und Zehnerzahlen, geschickt rechnen, schriftlich multiplizieren, Rechenvorteile, Potenzen, Punkt vor Strich, Verteilungsgesetz und der Abstecher Zahlenmuster.
- Malkreuz und Mal-Mauer: Du trägst die Teilprodukte direkt in die Felder des Malkreuzes und die Zahlen direkt in die Steine der Mauer ein.
- Neue Bilder: Kästchenquadrate und Würfel zu Potenzen, Päckchenbilder zu Punkt vor Strich, geteilte Punktefelder zum Verteilungsgesetz.

### Lehrkraft

- 456 neue Aufgaben zu 19 Lernzielen (K3, K4, M1 bis M5, R1, R2, P1, P2, T1 bis T3, V1 bis V3, Z1, Z2), je Lernziel sechs Aufgaben auf F, G, M und E. Der Pool hat jetzt 1056 Aufgaben.
- F rechnet höchstens 12 · 12. Auf G hat der zweite Faktor höchstens zwei Stellen, auf M wird dreistellig mal zweistellig gerechnet.
- Fachbegriffe wie Faktor, Produkt, Potenz und Verteilungsgesetz stehen ab G, ausmultiplizieren und ausklammern ab M.
- „Wer hat recht?“-Aufgaben auf M und E: Zwei Kinder rechnen unterschiedlich, die Antwort nennt die Begründung.
- Wie alle Aufgaben trägt jede neue Aufgabe ihren Rechenweg als Nachweis. Der Prüfer rechnet sie nach. Beispiele in den Hilfekärtchen verraten nie die Lösung der eigenen Aufgabe.

## 0.9 vom 18.11.2026

### Schüler

- Alle Aufgaben sind neu. Silber, Gold und Purpur unterscheiden sich jetzt deutlich: Auf Silber rechnest du mit einem festen Verfahren, auf Gold löst du Aufgaben mit mehreren Schritten, auf Purpur begründest du.
- Viele Aufgaben haben ein Bild: Plättchen, Zehnerstangen, Punktefelder, Streifen oder einen Zahlenstrahl.
- Bronze steht nicht mehr zur Wahl. Du spielst mindestens um Silber.
- Grundlage: Klappt ein Lernziel auf Silber noch nicht, übst du zuerst drei Aufgaben zur Grundlage. Dort liegt der Tipp schon offen. Danach geht es von selbst mit Silber weiter. Für die drei Aufgaben bekommst du die Bronze-Krone.
- Rechenraster und Ziffernrätsel: Du trägst jede Ziffer in ein eigenes Feld ein.

### Lehrkraft

- Niveaustufen mit fester Bedeutung: G Hauptschulabschluss, M Realschulabschluss, E Zugabe Richtung Gymnasium, F Basiskompetenzen mit größtmöglicher Unterstützung. Alle 600 Aufgaben der Klasse 5 sind danach neu erzeugt.
- F wird nicht mehr gewählt oder empfohlen. Schüler kommen nur über die Grundlagen-Schleife dorthin, je Lernziel, und nach drei richtigen Aufgaben zurück. Ein Kind, das fest auf F arbeiten soll, bekommt wie bisher das Zielniveau F.
- Neuer Impuls „Grundlage“: Übt ein Schüler bei einem Lernziel zum zweiten Mal die Grundlage, steht das unter „Impulse“, mit dem Baustein, der fehlt.
- Die Brücke gibt es nur noch auf M und E. Auf G übernimmt die Grundlagen-Schleife.
- Hilfekärtchen: F und G drei, M zwei, E eines. Auf F und G gibt es höchstens drei Auswahlantworten.
- Jede Aufgabe trägt ihren Rechenweg als Nachweis. Ein unabhängiger Prüfer rechnet Lösung, Hilfekärtchen und Bild nach, bevor der Pool gebaut wird.

## 0.8 vom 18.11.2026

### Schüler

- Neuer Meilenstein „Kopfrechnen“ in Kapitel 4: das kleine Einmaleins, einmal mit Mal-Aufgaben und einmal mit Geteilt-Aufgaben, auf allen vier Kronen.
- Einmaleins-Brücke: Wird das schriftliche Dividieren wackelig, schlägt das Dashboard zuerst drei Geteilt-Aufgaben aus dem Einmaleins vor. Danach geht es zurück zum Dividieren.

### Lehrkraft

- Kapitel 4 hat zwei neue Lernziele mit je 24 Aufgaben (F bis E, mit Hilfekärtchen, typischen Fehlern, Merkzettel und Wortspeicher). Sie erscheinen in Lernstand, Heatmap, Einstiegscheck und beim Öffnen und Sperren von Meilensteinen.
- Das Einmaleins ist jetzt die erste Voraussetzung für schriftliches Dividieren durch einstellige Zahlen und für Division mit Rest, das Mal-Einmaleins für das Dividieren durch zweistellige Zahlen.

## 0.7 vom 18.11.2026

### Schüler

- Einstiegscheck: Bevor du in einem Kapitel die erste Aufgabe bearbeitest, bietet dir die Regionskarte sechs bis acht Aufgaben aus allen Meilensteinen an, je ein Versuch, ohne Hilfekärtchen. Danach bekommst du einen Vorschlag, um welche Krone du spielen könntest. Es gibt dabei keine Münzen und keine Siegel, und meistens darfst du ihn überspringen.
- Brücke: Wird ein Lernziel wackelig, schlägt dir das Dashboard drei kurze Aufgaben zu einem Lernziel vor, das du dafür brauchst, eine Krone tiefer. Danach geht es zurück zu deinem Lernziel. Die Brücke ist freiwillig.

### Lehrkraft

- Einstiegscheck: unter Verwaltung je Kapitel als Pflicht einstellbar. Im Lernstand zeigt die neue Karte „Vorwissen aus dem Einstiegscheck“, wie viele ihn gemacht oder übersprungen haben, welche Kronen vorgeschlagen wurden und wie gut jeder Meilenstein schon sitzt.
- Brücken-Impuls: Ist ein Schüler in der laufenden Stunde bei einem Lernziel wackelig und eine Voraussetzung sitzt noch nicht, steht das unter „Impulse“, mit dem Hinweis, ob die Brücke schon gegangen wurde.
- Aufgaben aus dem Einstiegscheck zählen für kein Lernziel: Ein Lernziel wird dadurch nicht „begonnen“ oder „wackelig“.

## 0.6 vom 18.11.2026

### Schüler

- Heftcode: Unter jeder gelösten Aufgabe auf Gold oder Purpur steht ein kurzer Code wie „H7“. Schreib ihn mit deinem Ergebnis ins Heft.
- Heftcheck: Ungefähr nach jeder achten solchen Aufgabe fragt dich das Dashboard, was du bei einem Heftcode herausbekommen hast. Passt deine Antwort nicht, löst du die Aufgabe noch einmal. Münzen verlierst du dabei nicht.
- Wenn deine Lehrkraft es einschaltet: Beim ersten Versuch prüfst du mit „ich bin sicher“ oder „ich bin unsicher“. Warst du sicher und es stimmt nicht, bekommst du einen deutlichen Hinweis zum Hinschauen.

### Lehrkraft

- Sicherheitsangabe als Probe: unter Verwaltung pro Klasse einschalten. Im Lernstand zeigt die neue Karte „Heftcheck und Sicherheitsangabe“ eine Vierfeldertafel (sicher/unsicher × richtig/falsch), die häufigsten Fehler bei „sicher falsch“ und wer am häufigsten sicher falsch lag.
- Heftcheck: Quote der Klasse und Schüler unter 70 % in derselben Karte, auf der Schülerseite „Heftcheck x von y richtig“.
- Tafelbild: Aus dem Mini-Workshop-Impuls oder bei den schwierigsten Aufgaben eines Lernziels öffnet „Tafelbild“ eine Vollbild-Ansicht für den Beamer: Aufgabe, häufigste falsche Antworten der Klasse, Lösung auf Knopfdruck, ohne Namen und Codes. Schließen mit Esc.

## 0.5 vom 18.11.2026

### Schüler

- Rückblick: Ein paar Tage und Wochen nach einem Siegel erscheint auf der Startseite ein kurzer Rückblick mit gemischten Aufgaben zu Lernzielen, die du schon geschafft hast. Er ist freiwillig, kommt höchstens einmal am Tag und bringt die normalen Münzen. Deine Siegel behältst du in jedem Fall.
- Nebel auf der Regionskarte: Am Anfang liegt die Region im Nebel. Jeder gemeisterte Meilenstein lichtet ihn und zeigt dir ein Stück Landschaft.
- Expedition: Hat deine Lehrkraft eine Expedition gestartet, sammelt die ganze Klasse gemeinsam Expeditionszeichen, für jedes neue Siegel und jeden Rückblick. Du siehst den Stand der Klasse und deinen eigenen Beitrag. Ist das Ziel erreicht, bekommen alle die Belohnung, zum Beispiel die Expeditionsfahne fürs Wappen.

### Lehrkraft

- Neue Karte „Expedition“ in der Verwaltung: Ziel, Enddatum und Belohnung (Expeditionsfahne oder Spielpause) festlegen. Du siehst den Stand der Klasse und die Beiträge aller Schüler, die Schüler nur den Stand der Klasse und ihren eigenen.
- Neuer Lernzielstand „aufzufrischen“ (↻) in Heatmap, Balken und Lernziel-Seite: Der Schüler hat das Siegel, hat das Lernziel aber im Rückblick falsch gelöst. Das Siegel bleibt, das Lernziel kommt beim nächsten Rückblick wieder.
- Rückblick-Aufgaben stehen im Versuchsprotokoll und zählen nicht zur Selbsteinschätzung.
## 0.4 vom 18.11.2026

### Schüler

- Keine Änderungen.

### Lehrkraft

- Die Meldung „Klassendatei wurde von außen verändert“ kam im Schulnetz regelmäßig, obwohl niemand die Datei angefasst hatte: Das Dashboard hatte sich beim Schreiben selbst überholt. Jetzt laufen alle Schreibvorgänge nacheinander, und gewarnt wird nur noch, wenn die Unterschrift der Datei nicht passt oder sie fehlt.
- Sind zwei Lehrer-Dashboards für dieselbe Klasse offen, etwa in zwei Tabs oder an zwei PCs, erscheint einmal ein Hinweis, weil sie sich sonst gegenseitig überschreiben.

## 0.3 vom 18.11.2026

### Schüler

- Im Hintergrund wird jetzt festgehalten, ob das Dashboard richtig geladen wurde und ob das Speichern klappt. Für dich ändert sich nichts.

### Lehrkraft

- Neues Protokoll unter Verwaltung: Jeder Start eines Dashboards steht dort mit Quelle (online von GitHub, Kopie oder Datei ohne Netz), Version und Browser, dazu jedes technische Problem, etwa GitHub nicht erreichbar, Speichern fehlgeschlagen, Klassendatei verändert oder Backup fehlgeschlagen.
- „Nur Probleme“ blendet die normalen Starts aus. „Protokoll als Textdatei speichern“ gibt alles zum Weitergeben aus, zum Beispiel an die Schul-IT; Schüler stehen darin nur mit Code.
- Ist GitHub nicht erreichbar, nennt die Lehrer-Startdatei jetzt den Grund, zum Beispiel „GitHub antwortet 404“.
- Damit auch die Schüler-Startdatei den Grund nennt, lade sie unter Verwaltung neu herunter und lege sie auf die Schülerlaufwerke. Die alte Startdatei funktioniert weiter.

## 0.2 vom 18.11.2026

### Schüler

- Die Regionskarte hat nur noch einen Weg. Statt die Straße zu wechseln, wählst du am Meilenstein, um welche Krone du spielst: Bronze, Silber, Gold oder Purpur.
- Jeder Meilenstein bekommt eine Krone in der Farbe, auf der du alle seine Lernziele geschafft hast. Du kannst sie später aufwerten.
- Gemeistert ist ein Meilenstein erst mit der Krone deines Ziels.
- Oben stehen jetzt neben Siegeln und Münzen deine Kronen, gezählt nach Farbe.
- Beim ersten Mal siehst du, um welche Krone du gespielt hast und welche du geschafft hast.
- Das Wappen-Zeichen Krone heißt jetzt Lilie.

### Lehrkraft

- Neue Auswertung „Selbsteinschätzung“ im Lernstand: Wer schätzt sich zu niedrig, passend oder zu hoch ein?
- Neuer Impuls: Wer sich dreimal in Folge unterschätzt, dem kann man das Zielniveau anheben.
- Auf der Seite eines Schülers stehen seine Meilensteine mit erreichtem Niveau, Ziel und erster Wahl. Unter dem Ziel heißt es zum Beispiel „F erreicht, Ziel M“.
- Senkst du ein Zielniveau, bekommt der Schüler beim nächsten Öffnen die Siegel, die er damit schon verdient hat. Siegel werden nie weggenommen.
- „Niveau“ statt „Straße“ in allen Auswertungen.

## 0.1 vom 17.11.2026

### Schüler

- Mittelalterliche Landkarte: Schlossgarten mit einem Gartentor je Kapitel, Regionskarte mit vier Straßen (Feldweg, Talweg, Königsweg, Bergpfad) und Meilensteinen.
- Siegel für erreichte Lernziele, Ränge vom Wanderer bis zum Hofkartografen, eigenes Wappen.
- Fehlversuche und Tipps kosten keine Münzen. Der Tipp öffnet sich nach dem ersten Fehlversuch.
- Merkzettel und Wortspeicher an jedem Meilenstein.
- Aufgaben für Kapitel 3 (Addieren und Subtrahieren) und Dividieren (4.5).
- Die Versionsnummer steht unten rechts.

### Lehrkraft

- Lehrer-Dashboard in vier Bereichen: Jetzt, Lernstand, Aufgaben, Verwaltung.
- Schülercode mit vierstelliger PIN, signierte Klassendatei, stündliches Backup aufs Lehrerlaufwerk.
- Berichte als PDF und Rohdaten als Excel-Datei.
- Das Lehrer-Dashboard lädt sich wie das Schüler-Dashboard bei jedem Öffnen neu von GitHub und legt eine Kopie aufs Lehrerlaufwerk für Tage ohne Internet.
- Neue Dateinamen: `Mathekingdom.html` für Schüler, `Mathekingdom-Lehrer.html` für die Lehrkraft.
- Die Versionsnummer steht unten rechts. Ein Klick zeigt, was neu ist.
