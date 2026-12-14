# Versionen

Gemeinsames Versionslog für das Schüler-Dashboard (`Mathekingdom.html`) und das Lehrer-Dashboard (`Mathekingdom-Lehrer.html`). Die Versionen vor 0.100 stehen in [docs/versionen-archiv.md](docs/versionen-archiv.md). Beide tragen dieselbe Nummer, weil das Lehrer-Dashboard die Klassendatei schreibt, die das Schüler-Dashboard liest.

Bis zur Freigabe für die Fachschaft (ADR 0094) bleibt die erste Ziffer 0; die Freigabe trägt 1.0. Danach steigt die erste Ziffer nur, wenn alte Speicherstände oder Klassendateien nicht mehr passen. Sonst steigt die zweite.

Die oberste Version gilt. `npm run build` liest Nummer, Datum und Punkte von hier und zeigt sie in beiden Dashboards unten in der Ecke an. Aufbau eines Eintrags: Überschrift `## <Nummer> vom <TT.MM.JJJJ>`, darunter die Abschnitte `### Schüler` und `### Lehrkraft` mit je einer Liste.

Wurde eine Version im Schulnetz geprüft und lief dort ohne Probleme, steht direkt unter ihrer Überschrift die Zeile „Im Schulnetz erprobt am <TT.MM.JJJJ>.“ Auf diesen Stand ist Verlass, wenn eine spätere Version Probleme macht. Die Zeile erscheint nicht im Dashboard.

## 0.128 vom 14.12.2026

### Schüler

- Silber → Bronze: Wer auf Silber drei der letzten fünf Aufgaben eines Lernziels nicht löst, übt jetzt auch ohne Lösungsschritt-Kärtchen die Grundlage auf Bronze und kehrt nach drei richtigen von selbst zurück (ADR 0109).

### Lehrkraft

- Der Hinweis „Grundlage zum zweiten Mal“ kann dadurch häufiger erscheinen.

## 0.127 vom 14.12.2026

### Schüler

- Schritte ordnen beim Konstruieren (Kl. 7 Kap. 2 und 5): Steht die Planfigur schon als Bild über der Aufgabe, gibt es keine Karte „Zeichne eine Planfigur“ mehr. Der Auftrag sagt „Die Planfigur ist schon gezeichnet“ (ADR 0108).
- Klasse 7, Niveau F und G: Neben dem Quadrat mit Punkt steht „90°“. Bei der Winkelsumme im Dreieck nennt der Tipp den rechten Winkel.
- Vier Beweise zum Ordnen (7.2.1-W1-E-06, 7.2.1-W2-E-06, 7.2.2-S2-E-06, 7.2.7-O1-E-06) sind so formuliert, dass nur eine Reihenfolge passt.
- Neue typische Fehler: im Viereck den gegenüberliegenden Winkel übernommen, bei 7.2.2-S2-E-01 bei α + γ stehen geblieben.

### Lehrkraft

- Teststunde exportieren: Bei Aufgaben „Schritte ordnen“ steht die hinterlegte Fehlvorstellung statt „unbekannt“.

## 0.126 vom 14.12.2026

### Lehrkraft

- Stunde: Die Spalte „Impulse“ ist weg. Die Kinder arbeiten einzeln, darum zeigt die Stunde nur noch die Akut-Zone und den Klassenraum; der Sitzplan bekommt die frei gewordene Breite (ADR 0107).
- Auswerten › Klasse: neue Karte „Hinweise zu einzelnen Kindern“ mit zwei Gruppen. Braucht Aufmerksamkeit: Brücke, Grundlage zum zweiten Mal, unter dem Ziel geschafft, lässt heute nach. Kann mehr: Kapitel fertig, Schnellläufer und Selbsteinschätzung (beide mit „Zielniveau anheben“), Sonderauftrag erledigt. Ein Klick auf den Namen öffnet das Kind, „Gesehen“ blendet einen Hinweis für 14 Tage aus.
- Brücke und Schnellläufer zählen die letzten 7 Tage statt nur der laufenden Stunde, damit sie nach der Stunde noch da sind.
- Schülerfenster und Schülerseite zeigen die Hinweise zu diesem Kind.
- Mini-Workshops („kommen hier nicht weiter“, „machen denselben Fehler“) gibt es nicht mehr. Das Tafelbild öffnet sich aus „Für die nächste Stunde“ und „Diese Aufgaben ansehen“.
## 0.125 vom 13.12.2026

### Schüler

- Zahlfelder und Zahllücken: Eine Eingabe ohne jede Ziffer (etwa „ddfdd“) wird nicht geprüft und zählt nicht als Versuch; es erscheint „Gib eine Zahl ein“ (ADR 0106).
- Grundrisse mit Zahlen (Klasse 6, Ansichten): Ein Pfeil „vorne“ unter dem Grundriss zeigt, von wo der Aufriss gesehen wird, wie beim Würfelbau.
- Ansichten im Gitter färben auf Bronze und Silber: Im Würfelbau sind die Flächen farbig, die man von vorne bzw. von oben sieht; bei „von vorne“ sagt der Tipp „Schau nur von der Pfeilseite“.
- Würfelnetz ergänzen: Die Lösung zeigt alle Kästchen, die passen, nicht nur ein Beispiel.
- Schrägbild im Heft (6.3.2-S2-M-02 und -M-05): Nach dem Zeichnen werden Vorderfläche, Tiefe und Gesamtzahl der Kästchen einzeln abgefragt.
- Betriebsprotokoll: Ein Speicherfehler, der sich innerhalb einer Minute von selbst behebt, steht nur noch als Info im Protokoll; erst danach (oder wenn das Fenster vorher geschlossen wird) als Problem.

### Lehrkraft

- Teststunde exportieren und Auffällige Aufgaben: Bei Gitteraufgaben steht jetzt die hinterlegte Fehlvorstellung (etwa Grund- und Aufriss verwechselt) statt immer „unbekannt“.

## 0.124 vom 07.12.2026

### Schüler

- Klasse 9 ab M: Strecken stehen wie in Klasse 10 und in der Prüfung mit einem durchgehenden Strich über beiden Buchstaben (A̅B̅), in Auftrag, Antworten, Lücken, Hilfen und Lösungsweg; betroffen sind Ähnlichkeit (Strahlensatz) und Satz des Pythagoras. F und G bleiben ohne Strich (ADR 0105).
- Pythagoras M „Im Dreieck RST …“: Die Gleichungen stehen jetzt links, die Lage des rechten Winkels wird ausgewählt.

### Lehrkraft

- Der Aufgabenprüfer für Klasse 9 erzwingt die Regel: ab M jede Strecke mit Strich, auf F und G keiner, keine Strecke in einer Ausklappliste.

## 0.123 vom 07.12.2026

### Schüler

- Der Zurück-Knopf mit dem Wappen steht in der Aufgabe jetzt in der Mitte der Kopfzeile, nicht mehr links unter dem Zurück-Pfeil des Browsers. „Aufgabe 3 von 5“ steht links (ADR 0104).
- Der Zurück-Pfeil des Browsers meldet nicht mehr ab: Er wirkt wie der Zurück-Knopf und führt eine Ebene höher, nie in eine frühere Aufgabe. Im Schlossgarten bleibt er stehen.

### Lehrkraft

- Lehrer- und Administrator-Dashboard: Der Zurück-Pfeil des Browsers führt zur zuletzt gesehenen Seite (Bereich, Unterseite, Schüler, Klasse) und schließt zuerst ein offenes Schülerfenster oder Tafelbild; Vor geht wieder vorwärts (ADR 0104).
- Gibt es nichts mehr zurückzublättern, fragt der Browser „Seite verlassen?“, statt still abzumelden.

## 0.122 vom 05.12.2026

Im Schulnetz erprobt am 07.12.2026. Die ganze Liste der Abnahme ist bestanden: Administrator einrichten, Lehrer- und Schülerstart, ohne Internet (GitHub im Browser gesperrt, Schulnetz läuft), eine ganze Klasse gleichzeitig, alte Schulrechner, Schuljahreswechsel mit einer Testklasse; dazu Speicherstände aus früheren Versionen, Backup und Wiederherstellen, Druck. Noch nicht im Schulnetz erprobt: Probeprüfung.

### Schüler

- Keine Änderung für Schüler.

### Lehrkraft

- Administrator-Dashboard, zweiter Teil (ADR 0103): „Im Tester öffnen“ bei Aufgabenmeldungen, Auffälligen Aufgaben und in der Aufgabenanalyse springt direkt zur Aufgabe im Aufgabentester; „← zurück“ führt wieder hin.
- Der Aufgabentester nutzt die ganze Breite und Höhe des Fensters.
- Testklassen öffnen eine Klassenseite wie unter Klassen: Simulation oben, darunter Lehrkräfte, Schüler mit Codes, Backup und Nutzung. Links stehen die Testklassen und „Neue Testklasse“.

## 0.121 vom 05.12.2026

### Schüler

- Keine Änderung für Schüler.

### Lehrkraft

- Administrator-Dashboard neu geordnet (ADR 0103): sechs Bereiche (Übersicht, Aufgaben, Teststunden, Klassen, Betrieb, Schule) mit Unterseiten und fester Leiste samt Zählern; nichts klappt mehr auf.
- Übersicht als Kacheln mit Sprung; darunter, was gerade fällig ist, und der Fortschritt des Aufgabentesters.
- Klassenseite: Lehrkräfte, Schüler mit Code und PIN, Münzen, Klassenwechsel, Backup und Wiederherstellen, Feedback und Nutzung einer Klasse auf einer Seite. Auflösen und Löschen stehen abgesetzt unten.
- Schuljahreswahl und Suchfeld „Was willst du tun?“ in der Kopfleiste; der Teststunden-Filter steht fest in der Leiste.

## 0.120 vom 05.12.2026

### Schüler

- Keine Änderung für Schüler.

### Lehrkraft

- Aufgeräumt (ADR 0102): Das Lehrer-Dashboard startet im Unterricht nur noch über die Startdatei vom Administrator. Ohne sie gibt es die Beispielklasse; den eigenen Ordner auf dem Lehrerlaufwerk (Einzelbetrieb) gibt es nicht mehr.
- Die eingefrorenen Dateien von Version 0.20 und die Übernahme alter Lehrerdaten im Administrator-Dashboard sind entfernt.
- Die Dashboards werden nach jedem Merge von GitHub gebaut und veröffentlicht; die Adressen bleiben gleich.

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

## Ältere Versionen

Die Versionen 0.1 bis 0.99 (17.11. bis 03.12.2026) stehen in [docs/versionen-archiv.md](docs/versionen-archiv.md).
