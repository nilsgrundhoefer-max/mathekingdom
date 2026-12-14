# Mathekingdom

Lernplattform für den Mathematikunterricht im Schulnetz: Schüler bearbeiten Aufgaben, die Lehrkraft verfolgt den Lernstand ihrer Klassen.

## Personen und Gruppen

**Schüler**:
Ein Lernender, der über seinen Schülercode am Schüler-Dashboard angemeldet ist. Er gehört genau einer Klasse an.
_Avoid_: User, Account, Nutzer

**Schülercode**:
Ein von der Lehrkraft vergebener, nicht erratbarer Code (z. B. `7B-K4M2`), der zusammen mit der PIN einen Schüler anmeldet und seine Klasse festlegt. Nur die Lehrkraft kennt die Zuordnung zum echten Namen.
_Avoid_: Login, Benutzername, ID

**PIN**:
Vier Ziffern, die ein Schüler zusätzlich zu seinem Schülercode eingibt. Die Lehrkraft vergibt sie und kann sie nachlesen oder erneuern. Sie steht mit dem Schülercode auf dem Code-Kärtchen.
_Avoid_: Passwort, Kennwort

**Lehrkraft**:
Die Person, die Klassen betreut, Freigaben erteilt und den Lernstand auswertet.
_Avoid_: Admin, Lehrer-Account

**Klasse**:
Die konkrete Lerngruppe eines Schuljahres (z. B. 7b). Ein Schüler gehört ihr an, bis der Administrator ihn mit einem Klassenwechsel oder dem Schuljahreswechsel in eine andere Klasse bringt.
_Avoid_: Kurs, Gruppe

**Klassenwechsel**:
Der Umzug eines Schülers in eine andere Klasse während des Schuljahres, nur durch den Administrator. Der vordere Teil des Schülercodes wird zur neuen Klasse (aus 5A-K4M2 wird 5C-K4M2), die PIN bleibt. Mit ihm ziehen Name, PIN, Speicherstand, Zielniveau und die Notiz der Lehrkraft; ein offener Sonderauftrag, eine Nachricht und ein Hilferuf verfallen, in der neuen Klasse bekommt er einen freien Platz im Sitzplan. Wer sich mit dem alten Code anmeldet, wird über den hinteren Teil gefunden und erfährt einmal seinen neuen Code. Führt der Wechsel in eine niedrigere Klassenstufe, gilt er als Wiederholung.
_Avoid_: Umschulung, Versetzung

**Wiederholung** (einer Klassenstufe):
Ein Schüler kommt in eine Klasse derselben oder einer niedrigeren Klassenstufe, die er schon besucht hat. Seine Siegel und Kronen dieser Klassenstufe kommen ins Archiv, und er arbeitet sie neu durch; Münzen, Wappen und Rang bleiben, der Rang sinkt nie. Die Lehrkraft sieht das archivierte Jahr weiter.
_Avoid_: Sitzenbleiben, Zurückstufen, Reset

**Testklasse**:
Eine Klasse, die der Administrator zum Ausprobieren anlegt und im Schulverzeichnis als solche markiert. In ihr arbeiten simulierte Schüler und bis zu drei echte Probe-Codes. Sie trägt im Lehrer-Dashboard das Schild „Testklasse“ und zählt nicht in Nutzungsstatistik, Auffällige Aufgaben und Aufgabenmeldungen. Beim Anlegen wählt der Administrator das Aktuelle Kapitel; der Vorlauf rechnet die Kapitel davor und das Aktuelle Kapitel (ADR 0101). Probe-Codes erscheinen im Lehrer-Dashboard erst, wenn jemand damit angemeldet war. Sonst verhält sie sich wie jede Klasse: eine Lehrkraft ist ihr zugeordnet, sie lässt sich zurücksetzen, auflösen und löschen.
_Avoid_: Demo-Klasse, Beispielklasse (die gibt es nur im Lehrer-Dashboard, ohne Ordner und ohne Bewegung)

**Beispielklasse**:
Eine erfundene Klasse mit vierzehn Schülern, die das Lehrer-Dashboard auf Knopfdruck zeigt, ohne Ordner und ohne dass etwas gespeichert wird. Sie dient zum Ansehen und Vorführen; nichts in ihr bewegt sich.
_Avoid_: Testklasse, Demo-Klasse

**Ausprobieren ohne Ordner**:
Ein Schüler arbeitet, ohne dass sein Speicherstand in den Klassenordner kommt; alles bleibt im Browser dieses einen Geräts, und keine Lehrkraft sieht es. Es gibt das nur in der Schüler-Datei ohne Schuleinrichtung, nie in der Startdatei des Administrators.
_Avoid_: Demo, Gastmodus

**Simulierter Schüler**:
Ein erfundener Schüler einer Testklasse, dessen Speicherstand das Administrator-Dashboard schreibt, nach derselben Spiellogik wie bei echten Schülern. Er hat einen Vornamen und ein Profil (etwa sicher, wackelig, rät, blockiert oft), das in seiner Notiz steht, und reagiert auf Freigaben, Sonderaufträge, Münzgaben und Antworten auf Hilferufe.
_Avoid_: Bot, Testschüler, Dummy

**Simulation**:
Der Lauf, in dem die simulierten Schüler einer Testklasse in echter oder dreifacher Geschwindigkeit arbeiten, für 45 Minuten, 90 Minuten oder unbegrenzt; zum Ende hören sie nach und nach auf. Ein fester Zufallswert macht einen Lauf wiederholbar.
_Avoid_: Lasttest (ein PC schreibt alle Speicherstände, das Schulnetz wird nicht wie von 25 PCs belastet)

**Vorlauf**:
Die beim Anlegen einer Testklasse sofort erzeugte Vergangenheit von 1, 3 oder 6 Schulwochen, damit Lernstand, Rückblick und Selbsteinschätzung schon vor der ersten Simulation etwas zeigen.
_Avoid_: Vorgeschichte, Testdaten

**Klassenstufe**:
Der Jahrgang (5 bis 10), der sich aus der Klasse ergibt und bestimmt, welche Kapitel geladen werden.
_Avoid_: Jahrgangsstufe, Level

## Inhalte

**Aufgabenpool**:
Die Gesamtheit aller Aufgaben, nach Klassenstufe, Kapitel und Unterkapitel geordnet. Er enthält keine personenbezogenen Daten.
_Avoid_: Datenbank, Aufgabensammlung

**Kapitel**:
Ein Stoffgebiet einer Klassenstufe (z. B. „Brüche“).
_Avoid_: Themenbereich, Modul

**Unterkapitel**:
Ein abgegrenztes Thema innerhalb eines Kapitels (z. B. „Brüche erweitern“), das Aufgaben bündelt.
_Avoid_: Themenbereich, Lektion

**Aufgabe**:
Eine einzelne zu lösende Einheit in einem Unterkapitel, mit festem Aufgabenformat, Niveaustufe und Lernziel. Jede Aufgabe ist automatisch auswertbar.
_Avoid_: Übung, Item

**Aufgabenformat**:
Die Art, wie eine Aufgabe gestellt und beantwortet wird, zum Beispiel Zahleingabe, Auswahl, Lückentext, Zuordnen, Zahlenstrahl, Tabelle, Rechenraster, Zahlenmauer oder Malkreuz. Bei Zahlenstrahl, Rechenraster, Zahlenmauer und Malkreuz zeichnet das Dashboard die Darstellung selbst, und der Schüler trägt seine Antworten direkt in sie ein.
_Avoid_: Aufgabentyp, Bild (für eine Darstellung mit Eingabefeldern)

**Zahlenmauer**:
Ein Aufgabenformat aus Steinen in Reihen: Jeder Stein ist die Summe (bei der Mal-Mauer das Produkt) der beiden Steine darunter. Die gesuchten Zahlen tippt der Schüler in die leeren Steine.
_Avoid_: Rechenmauer, Zahlenpyramide

**Malkreuz**:
Ein Aufgabenformat für das Multiplizieren durch Zerlegen: Die Faktoren stehen zerlegt am Rand einer Tabelle (· | 20 | 3 und 4), die Teilprodukte und ihre Summe trägt der Schüler in die Felder ein.
_Avoid_: Malkreuz-Bild, Multiplikationstabelle

**Ordnen**:
Ein Aufgabenformat, bei dem der Schüler Zahlenkarten in die verlangte Reihenfolge bringt, mit Maus oder Tastatur. Richtig ist nur die ganze Reihenfolge.
_Avoid_: Sortieren, Reihenfolge-Aufgabe

**Schätzbild**:
Ein Aufgabenbild aus vielen kleinen Symbolen, deren Anzahl geschätzt und nicht gezählt werden soll. Jedes Kind sieht dasselbe Bild. Auf F und G ist ein Raster eingezeichnet, ab M blendet der Schüler es selbst ein.
_Avoid_: Wimmelbild, Foto

**Schätzbereich**:
Der Bereich um die wahre Anzahl eines Schätzbilds, in dem eine Schätzung ab M als richtig gilt. Auf F und G zählt stattdessen der Rechenweg: Anzahl im Feld mal Zahl der Felder. Nach der Antwort zeigt das Schüler-Dashboard immer die wahre Anzahl.
_Avoid_: Toleranz, ungefähr richtig

**Gitterzeichnen**:
Ein Aufgabenformat für die Geometrie: Der Schüler tippt Gitterpunkte auf einem Karogitter an, und das Dashboard verbindet sie zu Strecke, Gerade oder Figur. Geprüft wird die Lage der Punkte, nicht die Linienführung.
_Avoid_: Freihandzeichnen, Konstruieren

**Winkeldrehen**:
Ein Aufgabenformat zum Zeichnen von Winkeln: Ein Schenkel liegt fest, am aufgelegten Geodreieck dreht der Schüler den zweiten Schenkel, bis er die verlangte Gradzahl auf der Skala trifft. Das Dashboard zeigt die Gradzahl dabei nicht an. 2° Abweichung gelten als richtig.
_Avoid_: Winkelregler, Schieberegler

**Kreis am Gitter**:
Gitterzeichnen für Kreise: Der Schüler tippt den Mittelpunkt und einen Punkt auf der Kreislinie an, das Dashboard zeichnet den Kreis. Geprüft werden Mittelpunkt und Radius.
_Avoid_: Zirkel am Bildschirm

**Heftaufgabe mit Kontrollwert**:
Eine Aufgabe, bei der das Kind im Heft mit dem Geodreieck zeichnet und eine nachgemessene Länge in Millimetern eintippt. 2 mm Abweichung gelten als richtig. In Klasse 7 Kapitel 2 auch ein nachgemessener Winkel in Grad, mit 2° Abweichung; daneben steht die Planfigur.
_Avoid_: Konstruktionsaufgabe, Messaufgabe

**Heftaufgabe**:
Eine Aufgabe, die das Kind im Heft rechnet oder zeichnet; am Bildschirm gibt es nur das Ergebnis ein. Sie trägt im Pool `heftaufgabe: true` und im Dashboard das **Heftband** („Heftaufgabe: Rechne im Heft. Gib danach nur dein Ergebnis ein.“, bei Zeichenaufgaben „Zeichne im Heft“). Nicht zu verwechseln mit dem Heftcode, den das Kind ab Gold nach jeder gelösten Aufgabe notiert.
_Avoid_: Heftauftrag ohne Kennzeichen, Schreibaufgabe

**Taschenrechner-Band**:
Das grüne Band „Taschenrechner erlaubt“ über einer Aufgabe. Es steht genau bei den Aufgaben, die im Pool `taschenrechner: true` tragen (in Klasse 9 Kapitel 4 nur auf M und E, in Kapitel 5 nur in 5.7 auf M und E, in Kapitel 6 und 7 bei den Rechenaufgaben auf M und E). Ohne Band ist die Aufgabe im Kopf oder schriftlich lösbar. Ab Klasse 10 trägt jede Aufgabe `taschenrechner: true` oder `false`; bei `false` steht das rötliche Band „Ohne Taschenrechner.“, wie im Pflichtteil A1 der Abschlussprüfung. In ganz Klasse 10 steht seit Version 0.110 an seiner Stelle das **Hilfsmittel-Band** (ADR 0093).
_Avoid_: TR-Aufgabe, Rechnerhinweis

**Prüfungsteil**:
Einer der drei Teile der Abschlussprüfung zum Realschulabschluss in Baden-Württemberg: **Teil A1** (Pflichtteil ohne Hilfsmittel, kurze Aufgaben), **Teil A2** (Pflichtteil mit Hilfsmitteln) und **Teil B** (Wahlteil mit Hilfsmitteln). In Teil B heißt ein Aufgabenpaar **Wahlaufgabe**. Klasse 10 Kapitel 7 „Fit für die Prüfung“ ist nach den Prüfungsteilen gegliedert, nicht nach Themen. Die ganze Prüfung, alle drei Teile, ist das M-Niveau (siehe **Niveaustufe**).
_Avoid_: Pflichtbereich, Wahlbereich, Teil C

**Probeprüfung**:
Ein ganzer Durchgang der Abschlussprüfung in Klasse 10, mit Teil A1, Pause, Teil A2 und Teil B, mit Zeit und Punkten (ADR 0099). Es gibt zwei feste Prüfungen, P1 und P2, für alle Kinder mit denselben Zahlen, je 50 Punkte. Die Lehrkraft gibt eine davon im Bereich „Probeprüfung“ frei; die Kinder finden sie im Schlossgarten. Während der Probeprüfung gibt es keine Rückmeldung, keinen Merkzettel und keine Münzen; die Kinder tippen nur Ergebnisse ein und rechnen im Heft. Nach der Abgabe sehen sie Punkte und Lösungsweg. Die Probeprüfung zählt nicht für Kronen und Siegel. Keine Note.
_Avoid_: Abschlussprüfung (das ist die echte), Klassenarbeit, Test, Prüfungsaufgaben (das ist der Meilenstein am Kapitelende)

**Wahlaufgabe**:
In Teil B ein Paar aus zwei Aufgaben a und b zu je 5 Punkten, meist aus zwei Themen, eines davon ein funktionaler Zusammenhang. Von drei Wahlaufgaben (B1, B2, B3) werden zwei bearbeitet und gewertet. In der **Probeprüfung** kreuzt das Kind die zwei an, die zählen sollen; kreuzt es weniger an, zählen die besten.
_Avoid_: Wahlteil-Aufgabe, B-Aufgabe

**Hilfsmittel**:
Taschenrechner und Formelsammlung, immer beide zusammen. Teil A1 der Abschlussprüfung ist ohne Hilfsmittel, Teil A2 und Teil B sind mit Hilfsmitteln.
_Avoid_: Hilfen (das sind die Hilfekärtchen), Material

**Hilfsmittel-Band**:
Das Band über jeder Aufgabe in Klasse 10. In Kapitel 7 steht in Teil A1 rötlich „Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung.“, in Teil A2 und Teil B grün „Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt.“ (Feld `hilfsmittel`, ADR 0092). In den Kapiteln 1 bis 6 steht dieselbe Beschriftung; dort folgt sie dem Feld `taschenrechner`, und der Merkzettel bleibt auch neben Aufgaben ohne Hilfsmittel sichtbar (ADR 0093). Es ersetzt in Klasse 10 das Taschenrechner-Band.
_Avoid_: Prüfungsband, A1-Band

**Formelsammlung**:
Das gedruckte Heft, das an der Realschule in Baden-Württemberg ab Klasse 8 und in der Abschlussprüfung benutzt wird (Klett, ISBN 978-3-12-744342-4). Mathekingdom bildet sie nicht nach; der Merkzettel nennt nur Kapitel und Seite. In den Kapiteln 1 bis 6 von Klasse 10 heißt der Merkzettel „Formelsammlung der Kinder“; gemeint ist dort der Merkzettel, nicht das Heft.
_Avoid_: Formelheft, Tafelwerk

**Muster**:
Eine Folge von Figuren aus Plättchen, die von Figur zu Figur nach einer festen Regel wächst (Klasse 10 Kapitel 7, wie in Teil A1 der Abschlussprüfung). Die Figuren tragen Nummern („Figur 1“, „Figur 2“). Die Anzahl der Plättchen an der **Stelle n** beschreibt ein Term mit n (ab G). Zwei Terme sind **gleichwertig**, wenn sie für jede Figur dieselbe Anzahl liefern.
_Avoid_: Folge, Zahlenfolge, Bildfolge, Kärtchenmuster

**Strecke mit Überstrich**:
Eine Strecke zwischen zwei Punkten, geschrieben wie in der Abschlussprüfung mit einem durchgehenden Strich über beiden Buchstaben (A̅B̅, auch A̅′̅B̅′̅); dieselbe Schreibweise steht für ihre Länge (A̅B̅ = 5 cm). Gilt ab Niveau M in Klasse 9 und 10; auf F und G heißen die Seiten a, b, c oder die Strecke steht ohne Strich. Keinen Strich bekommen Figurnamen (Dreieck KLM), Winkel (∢ABC), Punkte und Geraden (die Geraden AC und BD).
_Avoid_: Seite AB (ab M), Strecke |AB|

**Sinus, Kosinus, Tangens**:
Seitenverhältnisse im rechtwinkligen Dreieck zu einem spitzen Winkel α: sin α = Gegenkathete : Hypotenuse, cos α = Ankathete : Hypotenuse, tan α = Gegenkathete : Ankathete (Klasse 10 Kapitel 1). Die **Gegenkathete** liegt dem Winkel gegenüber, die **Ankathete** liegt an ihm an. Den Winkel zu einem Wert liefert die **Umkehrtaste** sin⁻¹, cos⁻¹ oder tan⁻¹ (ab G); der Rechner steht auf Grad (DEG). Sinussatz und Kosinussatz kommen nicht vor; allgemeine Dreiecke werden über eine Höhe in rechtwinklige **Teildreiecke** zerlegt.
_Avoid_: Sinussatz, Kosinussatz, Bogenmaß, arcsin

**Einheitskreis, Sinusfunktion**:
Der **Einheitskreis** hat den Radius 1 um den Nullpunkt; ein Punkt auf ihm zum Winkel α hat die Koordinaten (cos α | sin α), auch für Winkel über 90°. Die **Sinusfunktion** ordnet jedem Winkel seinen Sinus zu; ihr Graph wird von 0° bis 360° gezeigt. Beide stehen in 10.1.6, Pflicht ab M. Die **Periode** (360°) steht ab M.
_Avoid_: Bogenmaß, Amplitude, Sinuskurve mit Parametern (gehört zu Kapitel 7* des Buchs, das entfällt)

**Basis, Exponent**:
Ab Klasse 10 die Wörter für die Teile einer Potenz: Bei 2⁵ ist 2 die **Basis** und 5 der **Exponent**. Der Wortspeicher erklärt sie mit Grundzahl und Hochzahl, den Wörtern aus Klasse 5 bis 9; dort bleiben die alten Wörter stehen. Ein **negativer Exponent** heißt Kehrwert (2⁻³ = 1⁄8), ein **Bruch als Exponent** heißt Wurzel (8¹⁄³ = ∛8, Klasse 10 Kapitel 2.5, Pflicht ab M).
_Avoid_: Hochzahl, Grundzahl (ab Klasse 10), Potenzwert als Name der Basis

**Potenzgesetze**:
Die Regeln für das Rechnen mit Potenzen (Klasse 10 Kapitel 2): Bei **gleicher Basis** werden die Exponenten beim Multiplizieren addiert und beim Dividieren subtrahiert; beim Potenzieren einer Potenz werden sie multipliziert; bei **gleichem Exponenten** werden die Basen multipliziert oder dividiert. Sie gelten nur für Mal und Geteilt, nie für Plus und Minus.
_Avoid_: Potenzregeln für Summen, Hochzahlregeln

**Potenz-Eingabe**:
Die Term-Eingabe für Potenzen ab Niveaustufe M in Klasse 10 Kapitel 2, mit der Taste xʸ für beliebige ganze Exponenten und Brüche als Exponenten. Den Bruchstrich gibt die Taste „/“; ein „:“ im Exponenten gilt ebenfalls als Bruchstrich (ADR 0097). Ein Term ist **fertig**, wenn jede Basis einmal vorkommt; ein negativer Exponent darf stehen bleiben. „Schreibe ohne negativen Exponenten“ ist eine eigene Aufgabenart mit Bruch. F und G tragen nur den Exponenten in eine Lücke ein.
_Avoid_: Hochzahl-Taste, Caret-Eingabe

**Kegel, Mantellinie, Achsenschnitt**:
Der Kegel (Klasse 10 Kapitel 3) hat einen Kreis als Grundfläche, eine **Spitze** und einen gewölbten **Mantel**. Die **Mantellinie** s läuft auf dem Mantel von der Spitze zum Rand der Grundfläche; mit Radius und Körperhöhe bildet sie ein rechtwinkliges Teildreieck (s² = r² + h_K²). Der **Achsenschnitt** ist der Schnitt längs durch die Spitze, ein gleichschenkliges Dreieck; das Wort steht ab G. Der **Öffnungswinkel** liegt an der Spitze des Achsenschnitts (ab M).
_Avoid_: Seitenlinie, Seitenhöhe (gehört zur Pyramide), Mantelfläche, Höhe ohne Zusatz

**Kegelnetz**:
Das Netz eines Kegels: der Mantel als **Kreisausschnitt** mit dem Radius s und dem **Mittelpunktswinkel** α = 360° · r : s, dazu der Grundkreis. Der Bogen des Kreisausschnitts ist so lang wie der Umfang des Grundkreises. F erkennt das Netz, die Formel für α gibt es ab M.
_Avoid_: Kreissektor, Tortenstück, Abwicklung

**Kugel, Halbkugel**:
Die Kugel hat nur den Radius r (V = 4⁄3 · π · r³, O = 4 · π · r²). Die **Halbkugel** hat das halbe Volumen; ihre Oberfläche besteht aus der **Wölbung** (2 · π · r²) und, wenn sie mitzählt, der ebenen Kreisfläche. Eine **Hohlkugel** hat innen eine kleinere Kugel als Hohlraum.
_Avoid_: Kugelfläche für das Volumen, Kuppel als Fachwort, halbe Oberfläche ohne zu sagen, ob der Kreis mitzählt

**Satz von Cavalieri**:
Abstecher in Klasse 10 Kapitel 3: Haben zwei Körper die gleiche Körperhöhe und in jeder Höhe gleich große Schnittflächen, dann haben sie das gleiche Volumen. Ein **schiefer Körper** (die Deckfläche oder die Spitze ist zur Seite verschoben) hat deshalb das Volumen des **geraden Körpers** mit gleicher Grundfläche und Körperhöhe. F und G arbeiten am Münzstapel, das Wort „Cavalieri“ steht ab M.
_Avoid_: Prinzip von Cavalieri, schräger Körper, Höhe entlang der schrägen Kante

**Zusammengesetzter Körper (Klasse 10)**:
Ein Körper aus **Teilkörpern** (Zylinder, Kegel, Halbkugel, Kugel, Quader, Pyramide). Volumen: Teile addieren, **Hohlräume** abziehen. Oberflächeninhalt: alles, was außen liegt oder in einem Hohlraum berührt werden kann; die **Klebefläche**, an der sich zwei Teilkörper berühren, zählt bei beiden nicht. Ein **Drehkörper** entsteht, wenn sich eine Fläche um eine Achse dreht (ab M).
_Avoid_: Verbundkörper, Kontaktfläche, Rotationskörper

**Prüfungsaufgaben**:
Der letzte Meilenstein jedes Kapitels in Klasse 10. Auf M und E sind die Aufgaben lang und verbinden mehrere Schritte wie im Pflichtteil A2 und im Wahlteil B der Abschlussprüfung, auf F und G sind sie kurz wie in A1. In Kapitel 2 „Potenzen“ sind sie auf allen Stufen kurz und ohne Taschenrechner wie in A1 („Welche Zahl muss eingesetzt werden?“). In Kapitel 3 „Körper“ gilt die Regel: lang und mehrteilig auf M und E (Tipi, Burgturm, Pyramide im Kegel), kurz auf F und G. Kapitel 7 „Fit für die Prüfung“ hat keinen solchen Meilenstein; es besteht ganz aus Aufgaben im Stil der drei Prüfungsteile.
_Avoid_: Probeprüfung (das ist der ganze Prüfungsdurchgang, siehe dort)

**Rundungstoleranz**:
Der Spielraum von 0,1 bei einem gerundeten Ergebnis, das in mehreren Schritten entsteht: Wer zwischendurch rundet, landet oft ein Zehntel daneben und bekommt trotzdem recht. Im Auftrag steht dann „Runde erst am Ende“. Nach nur einem Rechenschritt gibt es keinen Spielraum.
_Avoid_: Messtoleranz (die gehört zur Heftaufgabe mit Geodreieck), Kulanz

**Maßlinie**:
Eine dünne Linie mit Endstrichen neben einer Strecke in einer Figur; an ihr steht die Länge. Sie zeigt, von wo bis wo eine Länge gemeint ist, vor allem in der V-Figur des Strahlensatzes: Die ganze Strecke SB steht eine Maßlinie weiter außen als SA und der Abschnitt AB.
_Avoid_: Maßpfeil, Bemaßung

**Quadrat über der Seite**:
Das Quadrat, das an eine Dreiecksseite gezeichnet ist und dessen Seitenlänge diese Seite ist. Über einer Kathete heißt es **Kathetenquadrat**, über der Hypotenuse **Hypotenusenquadrat** (beide Wörter ab M).
_Avoid_: Seitenquadrat, Pythagoras-Quadrat

**Pythagoreische Zahlen**:
Drei natürliche Zahlen, für die a² + b² = c² gilt, zum Beispiel 3, 4 und 5. Mit ihnen gehen alle Wurzeln im Kopf auf; F und G rechnen in Klasse 9 Kapitel 4 nur mit ihnen und ihren Vielfachen.
_Avoid_: Pythagoras-Tripel, glatte Dreiecke

**Parabel**:
Das Schaubild einer quadratischen Funktion. Die Parabel zu y = x² heißt **Normalparabel**. Im Koordinatensystem heißen Parabeln p₁, p₂, p₃ und eine Gerade g; die Schreibweise f(x) kommt im Dashboard nicht vor (Klasse 9 Kapitel 5).
_Avoid_: Kurve, Bogen, f(x)

**Scheitelpunkt**:
Der tiefste Punkt einer nach oben geöffneten Parabel oder der höchste einer nach unten geöffneten, kurz **Scheitel**. Durch ihn geht die **Symmetrieachse** (ab G).
_Avoid_: Spitze, Wendepunkt

**Scheitelform**:
Die Gleichung y = a(x − d)² + e, an der man den Scheitelpunkt S(d|e) abliest (Wort ab M; F und G sagen „die Parabel ist verschoben“, auf F „geschoben“).
_Avoid_: Scheitelpunktform

**Normalform**:
Die Gleichung y = x² + px + q. Wie in den Kopiervorlagen heißen die Zahlen p und q (im Schulbuch b und c). Aus ihr wird die Scheitelform mit der **quadratischen Ergänzung** (ab M). In Klasse 10 Kapitel 5 bleibt es bei p und q; nur in 5.6 und 5.7 auf M und E steht auch y = x² + bx + c wie in der Abschlussprüfung, und der Merkzettel sagt: „In der Prüfung heißen p und q oft b und c.“ Kapitel 7 schreibt wie Prüfung und Formelsammlung auf allen Stufen y = x² + bx + c.
_Avoid_: allgemeine Form (die ist y = ax² + bx + c)

**Nullstelle**:
Ein x-Wert, an dem die Parabel die x-Achse schneidet oder berührt. Eine Parabel hat zwei, eine oder keine Nullstelle. Eingegeben wird sie wie eine Lösung einer quadratischen Gleichung, die Schalter heißen „Nur eine Nullstelle“ und „Keine Nullstelle“. Gefragt ist der x-Wert, nicht der Punkt.
_Avoid_: Schnittpunkt mit der x-Achse (als Antwortform), Wurzel

**Schnittpunkt**:
Ein Punkt, den zwei Schaubilder gemeinsam haben. F und G sagen dazu **Kreuzung**, das Wort Schnittpunkt kommt ab M. Eingegeben wird jeder Schnittpunkt mit x und y in zwei Feldern; berühren sich die Schaubilder nur, heißt der Punkt auf E **Berührpunkt**.
_Avoid_: Treffpunkt, Lösung (für den Punkt)

**Parabel zeichnen**:
Eine Eingabe im Koordinatensystem: Das Kind tippt den Scheitel und auf jeder Seite zwei Punkte an, das Dashboard zieht die Parabel durch die fünf Punkte. Richtig ist sie, wenn alle fünf Punkte auf der gesuchten Parabel liegen.
_Avoid_: Parabel skizzieren, Schablone

**Periodische Dezimalzahl**:
Eine Dezimalzahl, bei der sich ab einer Stelle Ziffern endlos wiederholen; die wiederholten Ziffern heißen **Periode** und bekommen einen Strich darüber (0,16̅). Eine Dezimalzahl, die endet, heißt **abbrechend**.
_Avoid_: unendliche Kommazahl, Kommazahl mit Punkten

**Endnull**:
Eine Null am Ende hinter dem Komma (2,50). Sie ändert den Wert nicht und wird nie verlangt; beim Runden zeigt sie, wie genau gerundet wurde.
_Avoid_: überflüssige Null

**Zahlenstrahl mit Lupe**:
Zwei Zahlenstrahlen übereinander: Der untere vergrößert einen Schritt des oberen zehnfach, damit Hundertstel und Tausendstel ablesbar werden.
_Avoid_: Zoom, Ausschnittvergrößerung

**Stufenzahl**:
Eine der Zahlen 10, 100, 1000 (ab M auch 0,1 und 0,01). Mal und durch eine Stufenzahl rechnet das Kind, indem es das Komma verschiebt; die Stellenwerttafel zeigt dazu **Verschiebepfeile**, die anzeigen, wie weit jede Ziffer rückt.
_Avoid_: Zehnerzahl, Nullenzahl

**Überschlag**:
Ein grobes Ergebnis mit gerundeten Zahlen, um das genaue Ergebnis zu prüfen, vor allem die Stelle des Kommas. Gerundet wird jede Zahl auf Ganze oder auf ihre erste Stelle; jedes so entstandene Ergebnis zählt als richtig.
_Avoid_: Schätzung (die ist beim Zählen und bei Größen gemeint), Näherung

**Stützgröße**:
Eine Größe aus dem Alltag, die das Kind auswendig kennt und beim Schätzen als Vergleich nimmt, zum Beispiel eine Tür mit 2 m oder eine Tafel Schokolade mit 100 g.
_Avoid_: Richtwert, Faustgröße

**Vergleichsgröße**:
Ein Gegenstand bekannter Größe in einem Bild, an dem das Kind eine unbekannte Größe abschätzt, zum Beispiel ein Kind neben einem Turm.
_Avoid_: Maßstab (der ist ein festes Verhältnis auf Karten)

**Einheitentafel**:
Eine Tafel mit einer Spalte je Einheit (km, m, dm, cm, mm oder t, kg, g), in die das Kind die Ziffern einer Größe einträgt, um sie umzuwandeln. Für Zeit gibt es keine, weil 60 nicht zum Zehnersystem passt. Für Volumen hat sie drei Spalten je Einheit (H, Z, E), weil die Umrechnungszahl 1000 ist.
_Avoid_: Stellenwerttafel (die hat Spalten für Stellenwerte, nicht für Einheiten), Umrechnungstabelle

**Verlangte Einheit**:
Die Einheit, die eine Größenaufgabe im Text ausdrücklich fordert („Gib das Volumen in Litern an“). Stimmt der Wert, aber nicht die Einheit, ist die Antwort **fast richtig**: Das Kind bessert nach, ohne dass ein Versuch zählt. Nennt die Aufgabe keine Einheit, zählt jede gleichwertige Angabe.
_Avoid_: Zieleinheit, Pflichteinheit

**Einheitenart**:
Länge, Fläche oder Volumen. Eine Einheit der falschen Art (cm² für ein Volumen) ist falsch, auch wenn die Zahl stimmt, und hat eine eigene Rückmeldung.
_Avoid_: Dimension, Einheitentyp

**Gemischte Schreibweise**:
Eine Größe mit zwei Einheiten ohne Komma, zum Beispiel „3 € 50 ct“ oder „2 km 500 m“. Die **Kommaschreibweise** („3,50 €“) ist bei den Größen nur eine andere Schreibweise dafür.
_Avoid_: Dezimalzahl (für Größen vor dem Kapitel Brüche und Dezimalzahlen)

**Dezimalzahl**:
Eine Zahl mit Komma, deren Stellen nach dem Komma Zehntel, Hundertstel, Tausendstel und Zehntausendstel sind. Sie heißt erst ab der Dezimalschreibweise so; gesprochen wird Ziffer für Ziffer („null Komma zwei fünf“). In Klasse 5 wird mit ihr nicht gerechnet.
_Avoid_: Kommazahl, Dezimalbruch

**Bruchbild**:
Ein Aufgabenbild, das ein Ganzes in Teile zerlegt zeigt: Kreis, Rechteck, Streifen oder Mengenbild. Gefärbte Teile stehen für den Zähler, alle Teile für den Nenner.
_Avoid_: Tortendiagramm, Kreisdiagramm

**Brucheingabe**:
Die Eingabe eines Bruchs mit zwei Feldern übereinander und Bruchstrich. Ein gleichwertiger Bruch zählt als richtig, außer die Aufgabe verlangt einen bestimmten Nenner. Ab dem Meilenstein „Brüche kürzen“ in Klasse 6 muss das Ergebnis vollständig gekürzt sein: Ein richtiger, aber ungekürzter Bruch ist fast richtig, bekommt den Hinweis „Kürze noch“ und kostet keinen Versuch. Unechter Bruch und gemischte Zahl zählen gleich, außer die Aufgabe verlangt eine der beiden Formen.
_Avoid_: Schrägstrich-Schreibweise (3/4)

**Teile färben**:
Die Eingabe, bei der das Kind Teile eines Bruchbilds antippt, um einen Bruchteil darzustellen. Jede Auswahl mit der richtigen Anzahl ist richtig.

**Zentimeterraster**:
Ein Karogitter im Aufgabenbild, bei dem ein Feld 1 cm² und eine Feldseite 1 cm darstellt. Es gilt ab den Flächenmaßen; im Heft sind 1 cm² vier Kästchen, weil dort 2 Kästchen 1 cm sind. Vorher zählt das Kind Flächen nur in Kästchen, ohne Einheit.
_Avoid_: Millimeterpapier, Kästchen (für das Feld eines Zentimeterrasters)

**Haus der Vierecke**:
Die Ordnung der Vierecke nach ihren Eigenschaften, in der ein Name den anderen einschließt: Jedes Quadrat ist auch Rechteck und Raute, jedes Rechteck und jede Raute ein Parallelogramm, jedes Parallelogramm ein Trapez, jede Raute ein Drachenviereck. „Genau“ meint den engsten Namen. In Klasse 7 Kapitel 5 ist es auch ein Bild: sieben Felder mit Pfeilen, ein Pfeil heißt „ist auch ein …“ und zeigt vom besonderen zum allgemeineren Viereck.
_Avoid_: Vierecksarten, Stammbaum

**Drachenviereck**:
Ein Viereck mit zwei Paaren gleich langer Nachbarseiten; eine Diagonale ist Symmetrieachse. In Klasse 5 heißt es noch „Drachen“, ab Klasse 7 nur „Drachenviereck“.
_Avoid_: Drachen (ab Klasse 7), Deltoid

**Rechenraster**:
Ein Aufgabenformat für das schriftliche Rechnen: ein Feld je Ziffer in Stellenwertspalten, beim Multiplizieren mit einer Zeile je Teilprodukt, so wie im Heft. Beim Multiplizieren steht über dem Ergebnis eine Zeile kleiner Übertragsfelder; sie sind Notizhilfe und werden nicht bewertet. Ab Klasse 6 Kapitel 5 hat das Raster beim Addieren und Subtrahieren eine **Kommaspalte** (Komma unter Komma), auch dort mit Übertragsfeldern; fehlende Stellen sind **Endnullen**, auf F grau vorgezeichnet, auf G trägt das Kind sie in Notizfelder ein. Beim Multiplizieren von Dezimalzahlen rechnet das Raster ohne Komma, danach setzt das Kind das Komma im **Kommafeld** unter dem Raster.
_Avoid_: Kästchenraster

**Versuch**:
Eine abgegebene Antwort auf eine Aufgabe. Ein Schüler hat zwei Versuche; sind beide falsch, gilt die Aufgabe als nicht gelöst und die Lösung wird gezeigt. Ein Fehlversuch kostet nichts: Der zweite Versuch bringt so viele Münzen wie der erste.
_Avoid_: Eingabe, Abgabe

**Sicherheitsangabe**:
Ob ein Schüler beim ersten Versuch „sicher“ oder „unsicher“ geprüft hat; er wählt es mit dem Prüfen-Knopf, ohne zusätzlichen Klick. Eine sichere falsche Antwort heißt „sicher falsch“, bekommt sofort die Erklärung zum typischen Fehler und gilt in der Diagnose als stärkstes Zeichen einer Fehlvorstellung. Sie ändert keine Münzen. Die Lehrkraft schaltet sie pro Klasse ein.
_Avoid_: Konfidenz, Selbsteinschätzung (die gilt für Meilensteine)

**Heftcode**:
Ein kurzer Code (z. B. „H7“) zu jeder gelösten Aufgabe ab M, den der Schüler mit seinem Ergebnis ins Heft schreibt.
_Avoid_: Bookwork-Code, Kontrollnummer

**Heftcheck**:
Eine Stichprobe, etwa jede achte Aufgabe ab M: Der Schüler wählt aus vier Antworten, was er bei einem Heftcode herausbekommen hatte. Ist die Antwort falsch, löst er die Aufgabe noch einmal, ohne Münzen zu verlieren; die Lehrkraft sieht die Quote.
_Avoid_: Heftkontrolle (die macht die Lehrkraft von Hand)

**Niveaustufe**:
Eine von vier Anforderungsstufen einer Aufgabe: F (Grundlage: Basiskompetenzen mit größtmöglicher Unterstützung), G (grundlegendes Niveau, Hauptschulabschluss), M (mittleres Niveau, Realschulabschluss), E (erweitertes Niveau, Zugabe Richtung Gymnasium). Die Stufen unterscheiden sich in der Art der Anforderung, nicht in der Zahlengröße: F ein Schritt am Bild oder Material, G ein Standardverfahren, M mehrschrittig mit Übersetzen und Deuten, E Strukturen, Verallgemeinern und Begründen. F wird nie gewählt, sondern nur über die Grundlagen-Schleife erreicht (siehe ADR 0015). In Klasse 10 ist die Abschlussprüfung zum Realschulabschluss die Definition des M-Niveaus, und zwar die ganze Prüfung mit Teil A1, Teil A2 und Wahlteil B: Was schwerer ist als die Prüfung, ist E (ohne Zwischenfragen, rückwärts, mit Parameter, mit Fehlersuche), was leichter ist, ist G (geführt) oder F (ein Schritt am Bild).
_Avoid_: Schwierigkeit, Level, Sterne, Siegel

**Grundlage**:
Der Baustein, den ein Lernziel voraussetzt und den seine F-Aufgaben üben, in einem Satz im Jahresplan (zum Beispiel „Entbündeln: 1 Zehner sind 10 Einer“). So heißt F auch für die Schüler.
_Avoid_: Förderaufgabe, Bronze-Aufgabe

**Grundlagen-Schleife**:
Der Umweg über F bei einem einzelnen Lernziel: Löst ein Schüler auf G zwei Aufgaben trotz Lösungsschritt-Kärtchen nicht, löst er drei der letzten fünf nicht (dieselbe Regel wie beim Absinken von Gold auf Silber) oder wird das Lernziel wackelig, kommen F-Aufgaben, bis drei richtig sind. Dann geht es von selbst zurück. Beim zweiten Mal erfährt es die Lehrkraft als Hinweis mit dem Namen der Grundlage.
_Avoid_: Abstieg, Herunterstufen

**Nachweis**:
Die Rechnungen oder die benannte Prüfart, mit denen der Prüfer die Lösung einer Aufgabe unabhängig vom Erzeuger nachrechnet. Nicht zu verwechseln mit dem Nachweisen eines Lernziels durch den Schüler.

**Aufgabenbild**:
Ein schematisches Bild zu einer Aufgabe, im Dashboard aus den Zahlen der Aufgabe gezeichnet und ohne Eingabefelder: Zehnerfeld, Mengenbild, Gruppenbild, Punktefeld, Zehnermaterial, Stellenwerttafel, Streifenbild, Vergleichsbild, Zahlenstrahl. Jede F-Aufgabe hat eines, auf G mindestens drei von sechs; eine Aufgabe im Format Zahlenstrahl, Rechenraster, Zahlenmauer oder Malkreuz braucht keines.
_Avoid_: Illustration, Grafik

**Zielniveau**:
Die Niveaustufe, auf der ein Schüler Lernziele nachweisen muss; Standard M, von der Lehrkraft pro Schüler anpassbar. Bei Zielniveau F arbeitet der Schüler fest auf F, ohne Grundlagen-Schleife.
_Avoid_: Leistungsstufe, Einstufung

**Jahresplan**:
Die Folge der Kapitel einer Klassenstufe über das Schuljahr, in der Reihenfolge des Lehrwerks. Welche Kapitel offen sind, bestimmt allein die Torfreigabe, nicht die Reihenfolge.
_Avoid_: Lernpfad (für diese Ebene), Stoffverteilungsplan

**Aktuelles Kapitel**:
Das Kapitel, das die Lehrkraft für eine Klasse gerade als laufendes Thema gesetzt hat. Sein Tor ist für die Klasse offen. Ein Kapitel mit geschlossenem Tor kann sich die Lehrkraft nur anzeigen lassen; es wird dadurch nicht zum Aktuellen Kapitel.
_Avoid_: aktuelles Thema

**Torfreigabe**:
Die Entscheidung der Lehrkraft, dass ein Kapitel für eine Klasse oder zusätzlich für einzelne Schüler offen ist. Sie gilt in beliebiger Reihenfolge und kann zurückgenommen werden; Siegel, Kronen und Münzen bleiben dabei erhalten. Für einzelne Schüler kann die Lehrkraft Tore nur zusätzlich öffnen, nie ein Klassentor schließen. Eine neue Klasse hat nur Tor 1 offen.
_Avoid_: Freischaltung, Kapitelsperre

**Lernpfad**:
Der Weg durch die Unterkapitel eines einzelnen Kapitels.
_Avoid_: Kurs, Weg, Themenbereich

**Schlossgarten**:
Die Übersicht aller Kapitel einer Klassenstufe: der Ausgangsort in der Mitte des Königreichs, mit einem Gartentor für jede Region. Hinter jedem Tor liegt die Regionskarte. Der Schüler sieht nur die Tore, die für ihn freigegeben sind, mit der Nummer des Kapitels im Lehrwerk; nicht freigegebene Tore fehlen ganz, nur ein Satz sagt, dass weitere folgen.
_Avoid_: Reichskarte, Weltkarte, Jahresplan (für die Ansicht)

**Regionskarte**:
Die Darstellung eines Lernpfads im Stil einer alten Landkarte: ein einziger Weg, auf dem die Unterkapitel Meilensteine sind. Die Niveaustufe ist kein eigener Weg mehr, sondern die Kronenfarbe, um die der Schüler spielt.
_Avoid_: Metrokarte, Lernlandkarte, Fortschrittsbalken, Straße

**Meilenstein**:
Ein Unterkapitel auf der Regionskarte. Er ist gemeistert, wenn der Schüler alle Lernziele des Unterkapitels erreicht hat, also eine Krone auf oder über seinem Zielniveau trägt. Meilensteine gehen nicht nacheinander auf, außer die Lehrkraft nutzt die Meilensteinfreigabe; die Karte zeigt sonst nur eine empfohlene Reihenfolge.
_Avoid_: Station, Haltestelle, Level, Knotenpunkt

**Aufgabenführung**:
Der Weg, den das Schüler-Dashboard von selbst vorschlägt, wenn der Schüler auf „Nächste Aufgabe“ oder „Hier geht es weiter“ drückt. Sie geht in Runden: In der ersten Runde kommt jedes Lernziel des Meilensteins, an dem er zuletzt gearbeitet hat, einmal dran, bis es ein Siegel hat oder unter dem Ziel geschafft ist, dann der nächste Meilenstein im Lernpfad. Lieber den ganzen Lernpfad auf Silber als lange in einem Lernziel. Ist der Lernpfad einmal durchgearbeitet, beginnt die nächste Runde vorn bei den Lernzielen ohne Siegel, wieder auf dem Zielniveau. Ein Lernziel, das zweimal nur unter dem Ziel geschafft ist, schlägt sie nicht mehr von selbst vor; die Lehrkraft bekommt dazu einen Hinweis. Abstecher überspringt sie, bietet sie aber an. Sie zwingt nichts; der Schüler darf jeden offenen Meilenstein selbst wählen.
_Avoid_: Empfehlung, Lernpfad (das ist der Weg durch das Kapitel)

**Kapitel geschafft**:
Der Zustand eines Kapitels für einen Schüler, wenn alle Pflicht-Meilensteine gemeistert sind. Gesperrte Meilensteine und Abstecher zählen nicht. Die Aufgabenführung zeigt dann den Bildschirm „Kapitel geschafft“ statt neuer Aufgaben. Sein Hauptknopf nimmt das erste Angebot, das zutrifft: nächstes Kapitel mit offenem Tor, fälliger Rückblick, offene Lernziele eines früheren Kapitels, nächsthöhere Krone. Trifft nichts zu, steht dort „Du bist fertig. Sag deiner Lehrkraft Bescheid.“ Die Lehrkraft sieht im Sitzplan „fertig“ oder „voraus“.
_Avoid_: Kapitel fertig (im Schüler-Dashboard), Kapitel abgeschlossen, durchgespielt

**Lernpfad geschafft**:
Wie Kapitel geschafft, aber mindestens ein Lernziel ist zweimal nur unter dem Ziel geschafft und hat kein Siegel. Für das Kapitelende zählt das als erledigt; eine höhere Krone wird dann nicht angeboten.
_Avoid_: Kapitel fast geschafft

**Vorausarbeiten**:
Die Einstellung je Klasse „Wer fertig ist, darf ein Kapitel vorausarbeiten“, Standard an. Für einen Schüler mit Kapitel geschafft oder Lernpfad geschafft im Aktuellen Kapitel öffnet sich das Tor zum nächsten Kapitel, höchstens ein Kapitel voraus. Das Kapitel beginnt mit dem Einstiegscheck. In ein Kapitel ohne Aufgaben geht es nicht.
_Avoid_: Vorarbeiten, Überspringen, Zusatzkapitel (das ist ein einzeln geöffnetes Tor)

**Tagessperre**:
Die Regel, dass eine am selben Tag gelöste Aufgabe an diesem Tag nicht wiederkommt, auch nicht aus dem Einstiegscheck. Sie gilt beim Üben am Meilenstein und bei der „ähnlichen Aufgabe“ nach einem Fehler; eine falsch gelöste Aufgabe kommt frühestens nach zwei anderen wieder. Sind alle Aufgaben eines Lernziels heute gelöst, ist es für heute fertig und die Aufgabenführung geht weiter. Wählt der Schüler es trotzdem selbst, steht über der Aufgabe „Hier hast du heute alles gelöst. Morgen zählt es wieder.“; er bekommt 1 Münze und keinen neuen Heftcode. Rückblick, Seitenblick und Sonderauftrag sind nicht betroffen. In der Brücke gilt sie, solange das Lernziel eine andere Aufgabe gleichen Niveaus hat (ADR 0097).
_Avoid_: Aufgabensperre (das ist das Sperren einer fehlerhaften Aufgabe), Tageslimit

**Unter dem Ziel geschafft**:
Ein Lernziel, das ein Schüler nach derselben Regel wie fürs Siegel nachgewiesen hat, aber nur auf einer Niveaustufe unter seinem Zielniveau. Es bringt kein Siegel; die Aufgabenführung geht danach zum nächsten Lernziel. Der Schüler sieht die Marke „Silber geschafft“, die Lehrkraft den Lernzielstand „unter dem Ziel geschafft“ mit der Niveaustufe. Danach bringen Aufgaben dieses Lernziels unter dem Zielniveau nur noch 1 Münze.
_Avoid_: halb geschafft, Silbersiegel

**Meilensteinfreigabe**:
Die Wahl der Lehrkraft, dass in einem Kapitel für eine Klasse nur bestimmte Meilensteine offen sind. Standard: alle offen. Die übrigen liegen im Nebel und gehen für einen Schüler alle auf einmal auf, sobald er alle freigegebenen Meilensteine gemeistert hat. Ein Abstecher geht auf, wenn der Meilenstein gemeistert ist, an dem er hängt; für die übrigen ist er nicht nötig. Was ein Schüler schon begonnen hat oder wofür er eine Krone hat, bleibt für ihn offen.
_Avoid_: Freischaltung, Meilensteinsperre (das ist der gesperrte Meilenstein für einen einzelnen Schüler)

**Abstecher**:
Ein zusätzlicher Meilenstein, der abseits des Weges gestrichelt angehängt ist. Er bekommt eine Krone nach derselben Regel.
_Avoid_: Zusatzstation, Extra

**Niveau-Meilenstein**:
Ein Meilenstein, den das Lehrwerk mit M oder E markiert und der deshalb nur Aufgaben ab dieser Niveaustufe hat (M: auf M und E; E: nur auf E). Für Schüler mit einem Zielniveau darunter ist er ein Abstecher und für den Kapitelabschluss nicht nötig; sie dürfen ihn freiwillig versuchen. Dann arbeiten sie auf der niedrigsten Niveaustufe, die er hat. Für Schüler ab diesem Zielniveau ist er ein gewöhnlicher Meilenstein auf dem Weg. Ändert die Lehrkraft das Zielniveau, wechselt er sofort die Rolle; verdiente Kronen bleiben.
_Avoid_: Zusatzstoff, Extra, Erweiterung

**Pflicht ab M**:
Ein Meilenstein, den das Lehrwerk mit Sternchen markiert (in Klasse 7 die Einheiten 2.1 und 2.5) oder dessen Kern der Bildungsplan erst auf M verlangt (in Klasse 6 die Einheiten 3.2 Schrägbilder und 3.3 Grundriss und Aufriss, weil das Zeichnen erst ab M Pflicht ist). Er hat Aufgaben auf allen vier Niveaustufen, verbindlich ist er aber erst ab Zielniveau M. Wer ein Zielniveau darunter hat, erlebt ihn als freiwilligen Abstecher auf seiner eigenen Stufe; anders als beim Niveau-Meilenstein wird dabei nicht auf M gearbeitet.
_Avoid_: Sternchen-Meilenstein, Niveau-Meilenstein ab M

**Bildkarte**:
Eine Antwort einer Auswahlaufgabe, die ein kleines Bild ist (Körper, Netz oder Ansicht) und mit A, B, C … benannt wird. Am Handy stehen zwei Karten in einer Reihe. Auf F zählt eine Aufgabe mit Bildkarten als Aufgabe mit Bild. Eingeführt in Klasse 6 Kapitel 3.
_Avoid_: Bildauswahl, Bildoption

**Schrägbild**:
Zeichnung eines Körpers in Kavalierperspektive: Die Vorderfläche hat ihre wahre Größe, die Tiefe wird halb so lang unter 45° gezeichnet, im Karogitter eine Kästchendiagonale je Zentimeter. Verdeckte Kanten sind gestrichelt. Beim Zylinder (Klasse 9 Kapitel 7) werden die Kreise zu **Ellipsen**, so breit wie der Durchmesser und halb so hoch; die hintere Hälfte der unteren Ellipse ist gestrichelt.
_Avoid_: 3D-Bild, Raumbild

**Ansicht**:
Ein Körper, von einer Seite gesehen: von vorne (Aufriss), von oben (Grundriss), von links (Seitenriss). Auf F heißt es nur „Ansicht von vorne“, „von oben“, „von links“; Grundriss und Aufriss ab G, Seitenriss ab M. „Von der Seite“ wird nicht gesagt.
_Avoid_: Seitenansicht, Riss (allein)

**Würfelbau**:
Ein Bauwerk aus gleich großen Würfeln. Jeder Turm steht auf dem Boden; bei Zählaufgaben ist jeder Turm höher als alle Türme, die in seiner Spalte vor ihm stehen. So lassen sich die Würfel zählen, ohne zu raten.
_Avoid_: Würfelgebäude, Würfelturm

**Zusammengesetzter Körper**:
Ein Körper aus mehreren Quadern, im Schrägbild mit Maßen. In Klasse 8 auch ein Prisma, dessen Grundfläche aus mehreren Figuren besteht (Haus, L-Form, T-Form). **Zerlegt** gezeigt hat er zwei Farben und eine gestrichelte Schnittlinie (F und G); ab M zerlegt oder ergänzt das Kind selbst. Die **Klebefläche**, an der zwei Teile aneinanderstoßen, gehört nicht zum Oberflächeninhalt. In Klasse 9 Kapitel 7 kommen Zylinder und Pyramiden dazu (Turm mit Dach, Würfel mit Zylinder, Rohr) und Körper mit **Bohrung** oder ausgefräster Pyramide: Der Hohlraum wird vom Volumen abgezogen, seine Wände gehören zum Oberflächeninhalt.
_Avoid_: Quaderbau (so heißt nur die Bildform im Pool), Verbundkörper

**Prisma**:
Ein Körper mit zwei gleichen, parallelen Vielecken als Grundflächen und Rechtecken als Seitenflächen. Gemeint ist immer das gerade Prisma; es kann stehen oder liegen. Auch Würfel und Quader sind Prismen.
_Avoid_: Säule (nur als Gegenstand in Sachaufgaben), schiefes Prisma (nur als Gegenbeispiel)

**Grundfläche** (Prisma):
Eines der zwei gleichen Vielecke eines Prismas, egal ob das Prisma darauf steht. G ist ihr Flächeninhalt, u ihr Umfang.
_Avoid_: Deckfläche, Boden, Fläche unten

**Mantel**:
Alle Seitenflächen eines Prismas zusammen. Abgewickelt ist der Mantel ein Rechteck, so lang wie der Umfang der Grundfläche und so breit wie die Körperhöhe: M = u · h_K. Beim Zylinder ist es die gewölbte Fläche, abgewickelt ebenfalls ein Rechteck (M = 2 · π · r · h_K); bei der Pyramide alle Seitendreiecke zusammen.
_Avoid_: Mantelfläche, Seitenfläche (meint nur ein Rechteck)

**Körperhöhe**:
Der Abstand der zwei Grundflächen eines Prismas oder Zylinders, bei der Pyramide der Abstand der Spitze von der Grundfläche, geschrieben h_K. Die Höhe h gehört dagegen zur Grundfläche, zum Beispiel zum Dreieck. In zusammengesetzten Körpern aus Klasse 9 Kapitel 7 heißt die Höhe eines Teilzylinders kurz h. Beim Kegel ist die Körperhöhe der Abstand der Spitze von der Grundfläche; sie ist kürzer als die Mantellinie.
_Avoid_: Höhe (allein, beim Prisma), Länge, Tiefe

**Seitenhöhe**:
Die Höhe eines Seitendreiecks einer Pyramide, von der Spitze senkrecht auf die Grundkante, geschrieben h_s. Mit der Körperhöhe und der halben Grundkante bildet sie ein rechtwinkliges Dreieck; h_s ist darin die Hypotenuse. Sie steht ab F, dort immer mit Bild. Die **Seitenkante** (Kante von einer Ecke der Grundfläche zur Spitze) steht erst ab M.
_Avoid_: Höhe des Dreiecks (ohne Zusatz), Pyramidenhöhe, schräge Höhe

**Umfüllversuch**:
Eine Pyramide wird mit Wasser gefüllt und in ein Prisma mit gleicher Grundfläche und Körperhöhe geschüttet: Nach drei Füllungen ist es voll. So begründet Klasse 9 Kapitel 7, dass V = G · h_K : 3.
_Avoid_: Schüttversuch, Drittelregel

**Bandnetz**:
Netz eines Prismas, bei dem die Seitenflächen als Streifen nebeneinander liegen. Die zwei Grundflächen hängen auf verschiedenen Seiten am Streifen.
_Avoid_: Streifennetz, Mantelnetz

**Sternnetz**:
Netz eines Prismas, bei dem die Seitenflächen rund um eine Grundfläche hängen. Die zweite Grundfläche hängt an einer der Seitenflächen.
_Avoid_: Blumennetz, Kreuznetz

**Einheitswürfel**:
Ein Würfel mit der Kantenlänge 1 in der Einheit der Aufgabe (1 cm³, 1 dm³). Das Volumen eines Körpers ist die Anzahl der Einheitswürfel, die hineinpassen.
_Avoid_: Zentimeterwürfel, Zählwürfel

**Volumen**:
Der Platz, den ein Körper einnimmt, gemessen in Einheitswürfeln. In Aufgaben heißt es immer „Volumen“.
_Avoid_: Rauminhalt (steht nur im Merkzettel), Inhalt

**Zuordnung**:
Eine Vorschrift, die Werten einer Größe Werte einer zweiten Größe zuweist, geschrieben mit Pfeil („2 Hefte → 3 €“). Sie hat drei Darstellungen: Text, Tabelle (waagrecht, zwei Zeilen) und Schaubild. In Klasse 6 und 7 gehört zu jedem Wert genau ein zweiter Wert, das Wort „Funktion“ fällt dort nicht. Ab Klasse 8 ist die Zuordnung der allgemeinere Begriff: Zu einem Wert dürfen auch mehrere gehören.
_Avoid_: Abbildung, Beziehung, Relation

**Funktion**:
Eine eindeutige Zuordnung: Zu jedem x-Wert gehört genau ein y-Wert. Das Wort gibt es ab Klasse 8 Kapitel 3. Im Schaubild erkennt man sie daran, dass nie zwei Punkte übereinander liegen. Geschrieben wird nur mit x und y, nie f(x).
_Avoid_: Abbildung, f(x), Funktionsterm

**Funktionsgleichung**:
Die Gleichung, mit der man zu jedem x-Wert den y-Wert berechnet, immer in der Form y = mx + b. Bei einer Geraden heißt sie auch **Geradengleichung**. Auf F und G steht sie als Lücke da (y = ☐x + ☐), ab M tippt das Kind die rechte Seite; jede gleichwertige Form zählt.
_Avoid_: Funktionsvorschrift, Zuordnungsvorschrift, Normalform

**Proportionale Funktion**:
Eine Funktion mit der Gleichung y = mx. Ihr Schaubild ist eine Gerade durch den Nullpunkt. Sie ist die proportionale Zuordnung aus Klasse 7 mit neuem Namen.
_Avoid_: Ursprungsgerade

**Lineare Funktion**:
Eine Funktion mit der Gleichung y = mx + b. Ihr Schaubild ist eine **Gerade**. Die proportionale Funktion ist der Sonderfall b = 0.
_Avoid_: lineare Zuordnung, affine Funktion

**Steigung**:
Die Zahl m in y = mx + b. Sie sagt, um wie viel y wächst, wenn x um 1 größer wird; fällt die Gerade, ist m negativ. Abgelesen wird sie am **Steigungsdreieck**: Schritte nach oben geteilt durch Schritte nach rechts. Eine ungekürzte Bruchsteigung zählt als richtig. In Sachaufgaben ist sie die Änderung je Schritt.
_Avoid_: Anstieg, Steigungsfaktor, Änderungsrate

**Steigungsdreieck**:
Das rechtwinklige Dreieck an einer Geraden: erst waagrecht nach rechts, dann senkrecht nach oben oder unten bis zur Geraden. An beiden Seiten steht die Zahl der Schritte. Auf F geht es immer 1 nach rechts.
_Avoid_: Stufendreieck, Treppe

**y-Achsenabschnitt**:
Die Zahl b in y = mx + b: Bei b schneidet die Gerade die y-Achse. In Sachaufgaben ist b der Startwert für x = 0, zum Beispiel die Grundgebühr.
_Avoid_: Achsenabschnitt (allein), Ordinatenabschnitt, absolutes Glied

**Proportionale Zuordnung**:
Eine Zuordnung, bei der zum Doppelten, Dreifachen oder zur Hälfte des einen Werts das Doppelte, Dreifache oder die Hälfte des anderen gehört. Ab M auch: Der Quotient der zusammengehörenden Werte ist immer gleich. „Je mehr, desto mehr“ allein genügt nicht.
_Avoid_: Proportionalitätsfaktor, lineare Zuordnung

**Antiproportionale Zuordnung**:
Eine Zuordnung, bei der zum Doppelten des einen Werts die Hälfte des anderen gehört; das Produkt der zusammengehörenden Werte bleibt gleich. In Klasse 6 nur auf E, in Klasse 7 für alle Stufen: auf F mit „Zum Doppelten gehört die Hälfte“, ab G mit dem Produkt, ab M auch „produktgleich“. „Je mehr, desto weniger“ allein genügt nicht.
_Avoid_: umgekehrt proportional, indirekt proportional

**Schaubild**:
Das Bild einer Zuordnung im ersten Quadranten eines Koordinatensystems. Beide Achsen tragen den Namen der Größe mit Einheit und eine gleichmäßige Einteilung. Bei Stückzahlen stehen nur Punkte, bei messbaren Größen eine durchgezogene Linie. Der Punkt (0|0) heißt „Nullpunkt“. Ab Klasse 8 Kapitel 3 heißt auch das Bild einer Funktion so. Eine Funktion ohne Sachzusammenhang steht dann im Koordinatensystem mit vier Quadranten und den Achsen x und y, ein Kästchen ist 1. Sachaufgaben bleiben im ersten Quadranten mit Größen an den Achsen.
_Avoid_: Graph, Diagramm (das sind Säulen, Balken, Kreise, Linien über Zeitpunkten und Bilder für Daten; siehe **Diagramm**), Ursprung (steht nur im Merkzettel)

**Dreisatz**:
Rechenweg bei proportionalen Zuordnungen in drei Zeilen: gegebenes Wertepaar, Wert „für 1“ (ab M auch für einen gemeinsamen Teiler), gesuchter Wert. Die **Dreisatztabelle** zeigt die drei Zeilen; ein **Rechenpfeil** am Rand nennt, womit beide Seiten geteilt oder malgenommen werden.
_Avoid_: Schlussrechnung, Verhältnisgleichung

**Umgekehrter Dreisatz**:
Der Dreisatz für antiproportionale Zuordnungen: Die Dreisatztabelle zeigt rechts die **Gegenrechnung** (links „: 4“, rechts „· 4“). In Klasse 6 nur auf E, in Klasse 7 für alle Stufen. Wer rechts dieselbe Rechnung wie links schreibt, hat „wie beim Dreisatz gerechnet“; das ist ein eigener Fehler.
_Avoid_: antiproportionaler Dreisatz, indirekter Dreisatz

**Annahme**:
Ein Wert, von dem das Kind beim Schätzen ausgeht, zum Beispiel „Ein Schritt ist etwa 60 cm lang“. Von der Annahme oder einer Stichprobe rechnet es mit dem Dreisatz hoch und gibt das Ergebnis gerundet an. Eine Annahme muss nicht genau sein, aber ihre Größenordnung muss passen.
_Avoid_: Vermutung, Voraussetzung (die ist ein früheres Lernziel)

**Stichprobe**:
Der Teil der Personen oder Dinge, die bei einer Umfrage oder Beobachtung wirklich gefragt oder gezählt werden, wenn man etwas über alle wissen will. Sie passt, wenn sie groß genug ist und nicht nur eine Gruppe erfasst. Das Wort steht ab G.
_Avoid_: Auswahl, Umfragegruppe, repräsentativ

**Kenngröße**:
Eine Zahl, die eine Datenreihe zusammenfasst: Minimum, Maximum, Spannweite, Mittelwert, Zentralwert, ab Klasse 8 auch Modalwert, unteres und oberes Quartil und Quartilsabstand. Die **Spannweite** ist Maximum minus Minimum, nie der größte Wert selbst. Das Schulbuch der Klasse 8 sagt „Kennwert“; in der App bleibt es bei „Kenngröße“.
_Avoid_: Kennwert, Lageparameter, Streumaß

**Mittelwert**:
Die Summe aller Werte geteilt durch ihre Anzahl. Im Alltag sagt man „Durchschnitt“; das steht nur in der Worterklärung. Er ist nicht der Wert in der Mitte.
_Avoid_: arithmetisches Mittel, Durchschnitt (in Aufgaben)

**Zentralwert**:
Der Wert in der Mitte der der Größe nach geordneten Datenreihe; bei gerader Anzahl (ab M) der Mittelwert der beiden mittleren Werte. Erst ab G. Ein **Ausreißer** (nur E) ist ein Wert, der weit weg von den anderen liegt und den Mittelwert stärker verschiebt als den Zentralwert.
_Avoid_: Median

**Modalwert**:
Der Wert, der in einer Datenreihe am häufigsten vorkommt. Gibt es zwei gleich häufige Werte, hat die Reihe in der App keinen Modalwert; solche Reihen kommen in Aufgaben nicht vor. Ab Klasse 8, ab G. Er ist der Wert selbst, nicht seine Häufigkeit.
_Avoid_: Modus, häufigster Wert (nur in der Worterklärung)

**Rangliste**:
Alle Werte einer Datenreihe der Größe nach geordnet, vom kleinsten zum größten; gleiche Werte stehen mehrfach da. Sie ist der erste Schritt zu Zentralwert und Quartilen. Im Bild steht sie als Reihe von Kärtchen mit Platznummern.
_Avoid_: geordnete Urliste, Rangfolge, sortierte Liste

**Quartil**:
Der Zentralwert einer Hälfte der Rangliste: Das **untere Quartil** ist der Zentralwert der unteren Hälfte, das **obere Quartil** der der oberen Hälfte. Bei ungerader Anzahl gehört der Zentralwert der ganzen Reihe zu keiner Hälfte. Der **Quartilsabstand** (ab M) ist oberes Quartil minus unteres Quartil.
_Avoid_: Viertelwert, Q1, Q3, erstes und drittes Quartil, Interquartilsabstand

**Boxplot**:
Ein Diagramm über einer Skala, das fünf Kenngrößen einer Datenreihe zeigt: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum. Die **Box** reicht vom unteren bis zum oberen Quartil, der Strich in der Box ist der Zentralwert, die zwei **Antennen** reichen bis zum Minimum und zum Maximum, auch wenn ein Ausreißer dabei ist. In jedem der vier Stücke liegt etwa ein Viertel der Werte. „Boxplot zeichnen“ heißt in der App: die fünf Striche an die Skala setzen; frei gezeichnet wird im Heft.
_Avoid_: Kastenschaubild, Kastendiagramm, Whisker, Fühler

**Quadratwurzel**:
Die nicht negative Zahl, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt: √49 = 7. Ab Klasse 9 Kapitel 1. Die Wurzel ist immer positiv; x² = a mit zwei Lösungen kommt erst in Kapitel 2. Die Zahl unter der Wurzel heißt **Radikand**; im Text steht ein Strich über ihr wie im Heft. Kubikwurzel (∛27 = 3) und n-te Wurzel (⁵√32 = 2) tragen den **Wurzelexponenten** klein links oben.
_Avoid_: Wurzel ziehen als Name der Zahl, Grundzahl, Basis (für den Radikanden)

**Fertig vereinfacht (Wurzel)**:
Ein Term mit Wurzeln ist fertig, wenn unter keiner Wurzel mehr eine Quadratzahl als Faktor steckt (5√2 statt √50) und gleiche Wurzeln zusammengefasst sind. Dahin führt das **teilweise Wurzelziehen**. Ein richtiger Wert, der nur nicht fertig ist, ist „Fast richtig“ und kostet keinen Versuch.
_Avoid_: Wurzel kürzen, Wurzel auflösen

**Wissenschaftliche Schreibweise**:
Eine Zahl als Vorzahl mal Zehnerpotenz, wobei die Vorzahl mindestens 1 und kleiner als 10 ist: 3,2 · 10⁵. Bei der **technischen Schreibweise** ist die Hochzahl durch 3 teilbar, passend zu Vorsätzen wie Kilo, Mega, Milli und Mikro. Ab M in Klasse 9 Kapitel 1.
_Avoid_: Gleitkommadarstellung, Exponentialschreibweise, E-Notation

**Irrationale Zahl**:
Eine Zahl, die sich nicht als Bruch schreiben lässt, etwa √2; ihre Dezimalzahl bricht nicht ab und ist nicht periodisch. Das Wort steht ab G. Rationale und irrationale Zahlen zusammen heißen **reell**; das Wort und ℝ stehen nur auf E.
_Avoid_: unendliche Zahl, krumme Zahl

**Lösungsformel**:
Die Formel für die Lösungen von x² + px + q = 0: x = −p⁄2 ± √((p⁄2)² − q). Ab Klasse 9 Kapitel 2. Sie gilt nur für die **Normalform** (vor x² steht 1, rechts steht 0); das Wort Normalform steht ab M. Die Zahl unter der Wurzel heißt ab M **Diskriminante**; davor heißt sie „die Zahl unter der Wurzel“. Eine zweite Formel mit a, b und c gibt es nicht.
_Avoid_: p-q-Formel (im Schülertext), abc-Formel, Mitternachtsformel, Diskriminante auf F und G

**Lösungen (Eingabe)**:
Die Eingabe für eine Gleichung mit keiner, einer oder zwei Lösungen: zwei Felder für x₁ und x₂ und die Schalter „Nur eine Lösung“ und „Keine Lösung“. Die Reihenfolge der Lösungen ist gleichgültig. Eine Lösungsmenge in Mengenschreibweise gibt es nicht.
_Avoid_: Lösungsmenge, L = {…}, Doppellösung, „x₁ = x₂“

**Scheinlösung**:
Eine Zahl, die die quadrierte Gleichung löst, aber nicht die Wurzelgleichung selbst. Die **Probe** in der Ausgangsgleichung deckt sie auf und ist bei Wurzelgleichungen Pflicht. Das Wort steht ab M.
_Avoid_: falsche Lösung, Zusatzlösung

**Satz vom Nullprodukt**:
Ein Produkt ist genau dann 0, wenn ein Faktor 0 ist. Ab G in Klasse 9 Kapitel 2; auf F steht nur der Satz ohne seinen Namen: „Ein Produkt ist 0, wenn ein Faktor 0 ist.“
_Avoid_: Nullproduktregel, Produkt-Null-Satz

**Diagramm**:
Ein Bild, das Daten zeigt: Säulen-, Balken-, Streifen-, Kreis-, Bild- und Liniendiagramm und der Boxplot. Das Schulbuch der Klasse 8 nennt das „Schaubild“; in der App ist **Schaubild** nur das Bild einer Zuordnung oder Funktion. Ein **Liniendiagramm** (ab Klasse 8) verbindet Werte zu aufeinander folgenden Zeitpunkten durch Strecken und zeigt einen Verlauf. Ein **irreführendes Diagramm** lässt Unterschiede größer oder kleiner wirken, als die Zahlen sind: durch eine Achse, die nicht bei 0 beginnt, durch eine ungleiche Teilung oder durch Symbole, die in Breite und Höhe zugleich wachsen.
_Avoid_: Schaubild (für Daten), Grafik, Chart, manipuliertes Diagramm

**Klasse (Daten)**:
Ein Bereich, in dem Werte beim Auszählen zusammengefasst werden, zum Beispiel „150 cm bis unter 160 cm“. Die untere Grenze gehört dazu, die obere nicht. Ab Klasse 8, ab M. Das Wort für die Schulklasse steht in diesem Kapitel unter M nicht in Aufgaben; dort heißt es „8a“ und „8b“.
_Avoid_: Intervall, Gruppe, Kategorie

**Absolute und relative Häufigkeit**:
Die absolute Häufigkeit ist die Anzahl, wie oft ein Ergebnis vorkommt. Die relative Häufigkeit ist ihr Anteil an der Gesamtzahl, als Bruch (vollständig gekürzt), Dezimalzahl oder in Prozent. Auf F heißt es nur „Anzahl“ und „Anteil“, die beiden Fachwörter stehen ab G.
_Avoid_: Quote, Prozentsatz (das ist in der Prozentrechnung der Anteil in Prozent, nicht die Häufigkeit)

**Kreisdiagramm**:
Ein Diagramm, in dem ein Kreis für die Gesamtheit steht und jeder Anteil ein Kreisausschnitt mit eigener Farbe ist. Die Namen stehen in einer Legende rechts neben dem Kreis, nicht im Kreis. Zum Zeichnen berechnet man den Winkel jedes Ausschnitts als Anteil von 360°; das Zeichnen selbst ist eine Heftaufgabe.
_Avoid_: Tortendiagramm, Kuchendiagramm, Sektordiagramm

**Streifendiagramm**:
Ein Diagramm, in dem ein Streifen fester Länge (10 cm oder 20 cm) für die Gesamtheit steht und jeder Anteil ein Abschnitt ist; ein Zentimeterlineal darunter erlaubt das Ablesen. Am Bildschirm erstellt man es durch Färben eines Streifens aus 20 Kästchen. Es ist nicht der Teil-Ganzes-Streifen aus Klasse 5, der eine Zahl in Teile zerlegt.
_Avoid_: Balken (das ist ein Balkendiagramm), Prozentstreifen

**Grundwert, Prozentwert, Prozentsatz**:
Die drei Größen der Prozentrechnung (Klasse 7 Kapitel 7). Der Grundwert ist das Ganze, er gehört zu 100 %. Der Prozentwert ist der Teil vom Ganzen, in derselben Einheit wie der Grundwert. Der Prozentsatz ist der Anteil in Prozent. Auf F heißt es „das Ganze“, „der Teil“ und „die Prozente“, die drei Fachwörter stehen ab G. Ab M darf der Prozentsatz über 100 % liegen; dann ist der Prozentwert größer als der Grundwert. Bei einer Änderung ist der Grundwert immer der Wert davor.
_Avoid_: Basiswert, Prozentanteil, Prozentzahl, Bezugsgröße

**Prozentband**:
Ein Rechenhilfsmittel der Prozentrechnung: ein Band mit zwei Skalen, oben die Prozente von 0 % bis 100 % (ab M auch darüber hinaus), unten die Größe. Werte am selben Teilstrich gehören zusammen. Am Bildschirm trägt das Kind fehlende Werte an den Teilstrichen ein. Es ist kein Diagramm: Das Streifendiagramm zeigt die Anteile einer Umfrage, das Prozentband hilft beim Rechnen.
_Avoid_: Prozentstreifen, Prozentleiste, doppelter Zahlenstrahl

**Prozentpunkte**:
Der Unterschied zwischen zwei Prozentsätzen: Von 20 % auf 25 % sind es 5 Prozentpunkte, aber 25 % mehr. Das Wort steht nur auf E.
_Avoid_: Prozent (für den Unterschied zweier Prozentsätze)

**Rabatt, Skonto, Mehrwertsteuer**:
Sachbegriffe der Prozentrechnung im Abstecher von Klasse 7 Kapitel 7. Rabatt ist ein Preisnachlass in Prozent vom alten Preis (für alle Stufen). Skonto ist ein Nachlass für schnelles Bezahlen, die Mehrwertsteuer (19 % oder 7 %) kommt auf den Nettopreis und ergibt den Bruttopreis (beide ab M). Vom Bruttopreis zurück zum Nettopreis rechnet nur E. Zinsen gehören nicht in dieses Kapitel; sie stehen in Klasse 8 Kapitel 5, das Rabatt, Skonto und Mehrwertsteuer wieder aufnimmt.
_Avoid_: Nachlass (allein), Umsatzsteuer, Preisreduktion

**Vermehrter Grundwert, verminderter Grundwert**:
Der neue Wert nach einer Erhöhung oder Senkung um p % (Klasse 8 Kapitel 5). Er gehört zu 100 % + p % oder zu 100 % − p % vom alten Wert. F sagt „der neue Wert“ und rechnet am Prozentband oder in der Dreisatztabelle, die beiden Fachwörter stehen ab G.
_Avoid_: erhöhter Grundwert, reduzierter Grundwert, Endwert

**Wachstumsfaktor, Abnahmefaktor**:
Die Zahl q, mit der der alte Wert malgenommen wird: q = 1 + p : 100 bei einer Erhöhung, q = 1 − p : 100 bei einer Senkung. In Klasse 8 stehen beide Wörter und der Buchstabe q ab M. In Klasse 10 Kapitel 4 steht „Wachstumsfaktor“ ab F (dort wird der Faktor im Auftrag genannt) und „Abnahmefaktor“ ab G.
_Avoid_: Änderungsfaktor, Multiplikator, Prozentfaktor, Wachstumsrate, Zerfallsrate

**Kapital, Guthaben**:
Das Geld, für das es Zinsen gibt; in der Zinsrechnung der Grundwert (Buchstabe K). Auf F heißt es „Guthaben“, das Wort „Kapital“ steht ab G. Bei einem Kredit ist das geliehene Geld das Kapital.
_Avoid_: Vermögen, Einlage, Sparbetrag

**Zinsen**:
Das Geld, das die Bank für ein Guthaben zahlt oder für einen Kredit verlangt; in der Zinsrechnung der Prozentwert (Buchstabe Z). Ohne Zeitangabe sind die Jahreszinsen gemeint (Wort ab G), für einen Teil des Jahres gibt es Monatszinsen und Tageszinsen. Das Wort steht immer in der Mehrzahl.
_Avoid_: Zins, Rendite, Ertrag, Verzinsung

**Zinssatz**:
Der Prozentsatz, zu dem ein Kapital in einem Jahr Zinsen bringt (p %). Er gilt immer für ein ganzes Jahr.
_Avoid_: Zinsfuß, Prozentfuß, Zins, p. a.

**Zinsformel**:
Z = K · p : 100 für ein Jahr, Z = K · p : 100 · m : 12 für m Monate und Z = K · p : 100 · t : 360 für t Tage. Die Formeln stehen ab M; F und G rechnen in der Dreisatztabelle.
_Avoid_: Kip-Regel, Zinsgleichung

**Bankjahr**:
Die Zählweise der Bank: Jeder Monat hat 30 Tage, das Jahr 360 Tage. Die Tage, für die es Zinsen gibt, heißen Zinstage; zwischen zwei Daten zählt sie nur E.
_Avoid_: Zinsjahr, kaufmännisches Jahr, 365 Tage

**Zinseszinsen**:
Zinsen, die auf dem Konto bleiben und im nächsten Jahr selbst Zinsen bringen. Das Kapital am Anfang heißt Anfangskapital (K₀), das Kapital nach n Jahren Endkapital (Kₙ); beide Wörter stehen ab G.
_Avoid_: Zinseszins, Zins auf Zins

**Zinsfaktor**:
Der Wachstumsfaktor der Zinsrechnung: q = 1 + p : 100. Nach n Jahren gilt Kₙ = K₀ · qⁿ. In Klasse 8 stehen Wort und Formel ab M; die Zahl der Jahre heißt dann Laufzeit. In Klasse 10 Kapitel 4 steht „Zinsfaktor“ ab F (mit 10 % und dem Faktor 1,1 im Auftrag), die Formel ab G.
_Avoid_: Aufzinsungsfaktor, Wachstumsrate

**Dispokredit**:
Der Kredit, der entsteht, wenn ein Konto überzogen ist. Er kommt nur auf E vor, mit hohen Zinssätzen und kurzen Zeiten.
_Avoid_: Dispo, Überziehungskredit, Kontoüberziehung

**Exponentielles Wachstum, exponentielle Abnahme**:
Ein Bestand wird in gleichen Zeitschritten immer mit derselben Zahl q malgenommen (Klasse 10 Kapitel 4). Bei q > 1 wächst er immer schneller, bei q < 1 sinkt er immer langsamer und wird nie 0. Zinseszinsen sind ein exponentielles Wachstum mit Geld. Die Formel heißt Bₙ = B₀ · qⁿ, bei Geld Kₙ = K₀ · qⁿ; es gibt keine Funktionsschreibweise. Statt einer „Rate“ heißt es „Zunahme um p %“ oder „Abnahme um p %“. Beide Wörter stehen ab F.
_Avoid_: Wachstumsrate, Zerfall (als Oberbegriff), exponentieller Zerfall, f(x) = a · bˣ, Exponentialfunktion

**Bestand, Anfangsbestand**:
Wie viel von einer Sache gerade da ist (Bₙ nach n Zeitschritten). Der Anfangsbestand B₀ ist der Bestand am Anfang. „Bestand“ steht ab F, „Anfangsbestand“ ab G; bei Geld bleibt es bei Kapital, Anfangskapital und Endkapital.
_Avoid_: Startwert, Anfangswert (als Fachwort), Population

**Lineares Wachstum**:
Ein Bestand wächst in gleichen Zeitschritten immer um denselben Betrag: Bₙ = B₀ + d · n. Es ist der Gegenbegriff zum exponentiellen Wachstum: gleiche Differenz statt gleicher Quotient. Das Wort steht ab G; F sagt „es kommt immer gleich viel dazu“.
_Avoid_: gleichmäßiges Wachstum, proportionales Wachstum, arithmetisches Wachstum

**Wachstumskurve**:
Das Bild von Klasse 10 Kapitel 4: ein Koordinatensystem mit der Zeit nach rechts und dem Bestand nach oben, darin ein bis drei Graphen (exponentiell durchgezogen, linear gestrichelt). Die Kinder lesen nur ab; gezeichnet wird im Heft. Im Aufgabentext heißt die Linie „Graph“.
_Avoid_: Schaubild, Funktionsgraph, Exponentialkurve (im Aufgabentext)

**Exponentialgleichung**:
Eine Gleichung, bei der die gesuchte Zahl im Exponenten steht, zum Beispiel 2ⁿ = 32 oder 1000 · 1,05ⁿ = 1500. F und G lösen sie durch Probieren, mit einer Tabelle oder am Graphen, M und E mit dem Logarithmus. Gleichungen mit zwei Potenzen (zwei Entwicklungen gleichsetzen) löst auch E nur mit einer Tabelle. Das Wort steht ab G.
_Avoid_: Potenzgleichung, Exponentengleichung

**Logarithmus**:
Der gesuchte Exponent: log₂(8) = 3, denn 2³ = 8. „log(…)“ ohne Basis ist der Logarithmus zur Basis 10, wie auf dem Taschenrechner. Gerechnet wird n = log(c) : log(q); Logarithmengesetze gibt es nicht. Das Wort steht ab M.
_Avoid_: Hochzahl (ab Klasse 10 heißt es Exponent), lg, ln, Logarithmus naturalis, Logarithmengesetz

**Verdopplungszeit, Halbwertzeit**:
Die Zeit, in der sich ein Bestand verdoppelt oder halbiert. Sie hängt nur vom Faktor q ab, nicht vom Anfangsbestand. Es heißt „Halbwertzeit“ wie im Buch und im Kompetenzraster. Beide Wörter stehen ab F; berechnet wird ab M mit dem Logarithmus.
_Avoid_: Halbwertszeit, Verdoppelungszeit, 70er-Regel

**„Zum ersten Mal“**:
Fragt eine Aufgabe, wann ein Bestand einen Wert „zum ersten Mal“ erreicht oder überschreitet, dann ist der erste volle Zeitschritt gemeint: Es wird aufgerundet, nie kaufmännisch gerundet.
_Avoid_: erstmals (im Aufgabentext), ungefähr nach

**Quadratische Ungleichung, Lösungsbereich**:
Eine Ungleichung wie x² − 2x − 3 < 0 (Klasse 10 Kapitel 5, Abstecher, alle Niveaus). Gelöst wird sie über die Nullstellen und die Öffnung der Parabel: Bei einer nach oben geöffneten Parabel liegen die Zahlen mit „< 0“ zwischen den Nullstellen, die mit „> 0“ links und rechts davon. Die Lösung heißt ab M **Lösungsbereich** und wird als „−1 < x < 3“ oder „x < −1 oder x > 3“ geschrieben. Ohne Nullstelle sind es keine Zahl oder alle Zahlen. Keine Fallunterscheidung beim Umformen, keine Intervallschreibweise.
_Avoid_: Lösungsmenge, Intervall, L = ]−1; 3[

**Grafisch lösen**:
Eine quadratische Gleichung am Schaubild lösen (Klasse 10 Kapitel 5, Abstecher): Man zeichnet die Normalparabel y = x² und die Gerade, die zur anderen Seite gehört (x² = −px − q), und liest die x-Werte der Kreuzungen oder Schnittpunkte ab. Die Lösungen sind ganze Zahlen. Gezeichnet wird mit einer **Schablone** (Wort ab G) oder einer Wertetabelle.
_Avoid_: zeichnerisch lösen, graphisch lösen

**Offene Aufgabe**:
Eine Aufgabe mit vielen richtigen Antworten: „Gib eine Parabel an, die …“ (Klasse 10 Kapitel 5, ab M, ADR 0093). Das Kind tippt den Scheitel S(d|e) einer Parabel, deren Öffnung der Auftrag festlegt; richtig ist jeder Scheitel, mit dem die Parabel alle Bedingungen erfüllt (zum Beispiel keinen gemeinsamen Punkt mit der Geraden g). Die Lösung im Pool ist nur ein Beispiel.
_Avoid_: freie Aufgabe, Aufgabe mit beliebiger Lösung

**Abstand zweier Punkte, Steigungswinkel**:
Der Abstand zweier Punkte im Koordinatensystem wird mit dem Satz des Pythagoras am Steigungsdreieck berechnet, der Steigungswinkel einer Geraden mit tan(α) = m (Klasse 10 Kapitel 5, ab M, mit Taschenrechner). Gemessen wird der Winkel zwischen Gerade und x-Achse, zwischen 0° und 90°.
_Avoid_: Abstandsformel (als eigene Formel), Neigungswinkel

**Zufallsexperiment, Zufallsgerät**:
Ein Versuch, dessen Ausgang vorher nicht feststeht: Würfeln, eine Münze werfen, ein Glücksrad drehen, eine Kugel blind ziehen. Das Zufallsgerät ist das Ding dazu (Würfel, Münze, Glücksrad, Beutel mit Kugeln, Lostrommel). Am Bildschirm wird nicht gewürfelt: Eine **Versuchsreihe** ist immer als Tabelle vorgegeben. Beide Wörter stehen ab F.
_Avoid_: Zufallsversuch, Zufallsvorgang, Simulation, Urne (im Text heißt das Gefäß Beutel, Schale, Kiste oder Truhe)

**Ergebnis (Zufallsexperiment)**:
Das, was bei einem Zufallsexperiment herauskommt: beim Würfeln 1, 2, 3, 4, 5 oder 6. In Klasse 7 Kapitel 8 meint „Ergebnis“ in den Aufgaben nur das; was das Kind eintippt, heißt dort „Antwort“. Überall sonst bleibt „Ergebnis“ das, was bei einer Rechnung herauskommt (so auch im Heftband). Das Wort steht ab F.
_Avoid_: Ausgang, Ausfall, Elementarereignis

**Ereignis (Zufallsexperiment)**:
Mehrere Ergebnisse unter einer Beschreibung: „gerade Zahl“ ist beim Würfeln das Ereignis mit den Ergebnissen 2, 4 und 6. Das Wort steht ab G; auf F heißt es „Beschreibung“ oder „gewinnt bei …“. Das **Gegenereignis** (alle anderen Ergebnisse) und die Schreibweise P(…) stehen ab M, die Mengenschreibweise {2; 4; 6} nur auf E. In Klasse 9 Kapitel 8 (ADR 0085) stehen „Ereignis“ und „Gegenereignis“ ab F, P(…) ab G und die Schreibweise Ā für das Gegenereignis von A ab M; Ereignisse heißen dort A und B, nie E (das ist eine Niveaustufe). Nicht zu verwechseln mit den technischen Ereignissen im Logbuch.
_Avoid_: Ergebnismenge, Ergebnisraum, Komplement

**Wahrscheinlichkeit, Laplace-Experiment**:
Die Wahrscheinlichkeit ist eine Zahl von 0 (unmöglich) bis 1 (sicher). Bei einem Laplace-Experiment sind alle Ergebnisse gleich wahrscheinlich; dann gilt Anzahl der günstigen durch Anzahl der möglichen Ergebnisse. Auf F und G steht sie als vollständig gekürzter Bruch, ab M auch als Dezimalzahl und in Prozent, gerundet nur auf E. „Laplace-Experiment“ steht ab G. Die relative Häufigkeit einer langen Versuchsreihe ist nur ein Schätzwert für die Wahrscheinlichkeit.
_Avoid_: Chance (als Fachwort ab G; auf F ist „Chance“ das Alltagswort), Baumdiagramm und Pfadregeln (kommen in Klasse 7 nicht vor, erst in Klasse 9 Kapitel 8), Erwartungswert (kommt in Klasse 7 und 9 nicht vor, erst in Klasse 10 Kapitel 6)

**Baumdiagramm, Stufe, Ast, Pfad**:
Ein Bild für mehrstufige Zufallsexperimente und Auswahlen (Klasse 9 Kapitel 8, ADR 0085). Der Baum wächst von links nach rechts; jede **Stufe** ist ein Schritt (erster Wurf, zweiter Zug), jeder **Ast** eine Möglichkeit, an ihm steht seine Wahrscheinlichkeit. Ein **Pfad** führt vom Anfang zu einem Ende und ist ein Ergebnis; Pfade heißen nach ihren Ästen („RB“: erst Rot, dann Blau). Ein leerer Ast trägt einen Buchstaben in Klammern, „(a)“, und das Kind ergänzt ihn in der Lücke (a). Der **verkürzte Baum** unterscheidet nur das Wichtige („6“ und „keine 6“) und steht ab M. Alle vier Wörter stehen ab F.
_Avoid_: Wahrscheinlichkeitsbaum, Ergebnisbaum, Zweig, Knoten (für die Kinder), Urne

**Produktregel, Summenregel**:
Die beiden Pfadregeln. Produktregel: Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten an seinen Ästen. Summenregel: Gehören mehrere Pfade zu einem Ereignis, werden ihre Wahrscheinlichkeiten addiert. Beide Wörter stehen ab G; F geht den Pfad entlang und nimmt mal, ohne das Wort.
_Avoid_: 1. Pfadregel, 2. Pfadregel, Pfadmultiplikationsregel, Pfadadditionsregel

**Mit Zurücklegen, ohne Zurücklegen**:
Beim Ziehen aus einem Beutel kommt die Kugel zurück (jede Stufe ist wie die erste) oder bleibt draußen (auf der nächsten Stufe ist eine Kugel weniger da, Zähler und Nenner werden kleiner). „Ohne Zurücklegen“ steht ab M, „mit Zurücklegen“ ab G. In Klasse 10 Kapitel 6 (ADR 0091) steht „ohne Zurücklegen“ ab F, weil ein eigenes Unterkapitel so heißt. **Gleichzeitig ziehen** ist dasselbe wie nacheinander ziehen ohne Zurücklegen; das steht ab M.
_Avoid_: mit/ohne Wiederholung (das heißt es nur beim Zählen von Codes), Urne

**Zählprinzip**:
Die Anzahl aller Möglichkeiten ist das Produkt der Anzahlen jeder Stufe (3 Hosen und 4 T-Shirts geben 3 · 4 = 12 Outfits). Ohne **Wiederholung** hat jede weitere Stelle eine Möglichkeit weniger (Code mit 3 verschiedenen Ziffern: 10 · 9 · 8). Das Wort steht ab G, „Wiederholung“ ab M. Fakultät, Binomialkoeffizient und Lotto kommen nicht vor.
_Avoid_: Produktregel (beim Zählen), Kombinatorik, Permutation, Fakultät, n!

**Mindestens einmal**:
Das Gegenereignis von „keinmal“: P(mindestens einmal) = 1 − P(keinmal). „Keinmal“ ist ein einziger Pfad. Die falsche Rechnung n · p wird auf E ausdrücklich widerlegt; nach der nötigen Anzahl Versuche wird nicht gefragt (kein Logarithmus).
_Avoid_: wenigstens einmal

**Stichprobe, hochrechnen, Rückfangmethode**:
Eine **Stichprobe** ist ein Teil einer Gruppe, der befragt oder geprüft wird (ab F). **Hochrechnen** heißt, den Anteil der Stichprobe auf die ganze Gruppe zu übertragen (ab G); das gilt nur, wenn die Stichprobe **repräsentativ** ist: zufällig gewählt, aus allen Teilen der Gruppe und groß genug (ab M). Die **Rückfangmethode** schätzt einen Tierbestand: markiert · Fang : markiert im Fang (nur E).
_Avoid_: Sample, Erhebung (für die Stichprobe), Capture-Recapture, Vierfeldertafel (kommt nicht vor)

**Glücksrad**:
Ein Zufallsgerät als Bild: ein Kreis mit Feldern und einem Zeiger oben. Jedes Feld trägt eine Zahl oder eine Farbe mit ihrem Anfangsbuchstaben. Ohne Angabe sind alle Felder gleich groß; mit verschieden großen Feldern wird erst ab M gerechnet (Winkel durch 360°), F und G erkennen nur, welche Farbe mehr Platz hat.
_Avoid_: Drehscheibe, Zufallsrad, Kreisel (das ist ein eigenes Zufallsgerät)

**Kreisel**:
Ein Zufallsgerät als Bild (Klasse 10 Kapitel 6, wie in der Abschlussprüfung): ein Vieleck mit gleich großen Feldern, das gedreht wird und auf einer Kante liegen bleibt. Jedes Feld trägt ein Symbol (Kreis, Dreieck, Quadrat, Stern) und ist grau oder weiß. Der Kreisel hat keinen Zeiger und ist nie ein anderes Wort für das Glücksrad. Er steht ab M.
_Avoid_: Drehkreisel, Glücksrad (für den Kreisel)

**Ergebnistabelle**:
Eine Tabelle mit allen Ergebnissen eines zweistufigen Zufallsexperiments: links die erste Stufe, oben die zweite, im Feld die Summe, das Produkt oder die zweistellige Zahl. Bei zwei Würfeln hat sie 36 Felder und zeigt die Augensummen. Im Aufgabentext heißt sie nur „Tabelle“. Markierte Felder sind farbig hinterlegt.
_Avoid_: Augensummentabelle (im Aufgabentext), Kreuztabelle, Vierfeldertafel

**Faires Spiel**:
Ein Spiel, bei dem alle Spieler die gleiche Wahrscheinlichkeit für den Sieg haben. Geprüft wird durch Zählen der günstigen Ergebnisse je Spieler. Das Wort steht ab F. Hat ein Spiel einen Einsatz (Klasse 10 Kapitel 6, ab G), ist es fair, wenn der Erwartungswert 0 ist.
_Avoid_: gerechtes Spiel, ausgeglichenes Spiel

**Erwartungswert, Einsatz, Auszahlung, Gewinnplan**:
Der **Erwartungswert** sagt, was ein Spiel auf lange Sicht im Durchschnitt pro Spiel bringt (Klasse 10 Kapitel 6, ADR 0091): jede Auszahlung mal ihre Wahrscheinlichkeit, alles addiert, minus Einsatz. Er gilt immer aus Sicht des Spielers; ein negativer Wert heißt, der Spieler verliert auf lange Sicht. Auf F heißt er „im Durchschnitt pro Spiel“ und zählt Punkte, das Wort und der **Einsatz** (was ein Spiel kostet) stehen ab G. Der **Gewinnplan** ist die Tabelle, die jedem Ereignis seine **Auszahlung** zuordnet (was der Spieler bekommt, bevor der Einsatz abgezogen ist). Das Wort „Gewinn“ steht dafür ab M, weil die Abschlussprüfung es so benutzt (ADR 0093, bis dahin nur auf E); der Merkzettel weist darauf hin. Die Sicht des Veranstalters (was ihm pro Spiel bleibt) steht ab M. Um Euro geht es nur bei Tombola, Schulfest und Klassenkasse oder mit Spielgeld, nie im Casino und nie beim Lotto. Beträge stehen auf Cent genau, negative mit „−“.
_Avoid_: Gewinnerwartung, Mittelwert (für den Erwartungswert), Reingewinn, Preis (für die Auszahlung), Zufallsgröße

**Planfigur**:
Eine Skizze der gesuchten Figur (Dreieck, in Klasse 7 Kapitel 5 auch Viereck), in der alle gegebenen Seiten, Winkel und Diagonalen markiert sind. In Kapitel 2 steht sie neben jeder Heftaufgabe des Konstruierens und ist maßstabsgetreu gezeichnet. Steht sie als Bild über einer Aufgabe „Schritte ordnen“, ist sie kein Schritt mehr, den das Kind einordnen muss.
_Avoid_: Skizze, Entwurf

**Lernziel**:
Eine überprüfbare Kompetenz, festgelegt pro Klassenstufe und Kapitel nach dem Bildungsplan 2016 Baden-Württemberg und einem Unterkapitel zugeordnet. Es ist erreicht, wenn der Schüler drei Aufgaben dazu richtig löst, davon mindestens zwei auf oder über seinem Zielniveau und ohne Lösungsschritt-Kärtchen, und mindestens eine aus dem Anforderungsbereich II oder III. Eine Aufgabe, deren Lösung er am selben Tag schon gesehen hat, zählt dabei nicht (ADR 0031).
_Avoid_: Kompetenz (allein), Ziel

**Rückblick**:
Ein freiwilliges Päckchen aus drei bis fünf gemischten Aufgaben zu Lernzielen, deren Siegel etwa 14, 35 und 90 Tage alt sind. Er kommt erst, wenn der Schüler in der aktuellen Klassenstufe mindestens 10 Siegel hat. Er steht höchstens einmal am Tag oben auf der Startseite und bringt die normalen Münzen. Ein Fehler nimmt kein Siegel weg; die Aufgabe kommt im nächsten Rückblick wieder, und das Lernziel gilt für die Lehrkraft als aufzufrischen.
_Avoid_: Wiederholung (allein), Auffrischen, Review

**Einstiegscheck**:
Sechs bis acht Aufgaben über alle Meilensteine eines Kapitels, angeboten auf der Regionskarte, solange im Kapitel noch keine Aufgabe bearbeitet ist. Je Aufgabe ein Versuch, ohne Hilfekärtchen. Sein Ergebnis stellt die Kronenwahl vor, höchstens bis zum Zielniveau der Lehrkraft; ein höheres Niveau steht nur als freiwilliges Angebot daneben (ADR 0097); er bringt keine Siegel und zählt für kein Lernziel. Freiwillig, außer die Lehrkraft macht ihn für ein Kapitel zur Pflicht.
_Avoid_: Eingangstest, Vortest, Diagnosetest

**Voraussetzung**:
Ein Lernziel, auf dem ein anderes Lernziel aufbaut, auch aus früheren Kapiteln, aus einer früheren Klassenstufe oder aus dem Grundschulstoff. Eine Brücke darf deshalb Aufgaben einer früheren Klassenstufe zeigen; die Niveaustufen der eigenen Kapitel richten sich immer nach der eigenen Klassenstufe.
_Avoid_: Vorwissen (für die Verknüpfung)

**Zahlengerade**:
Der Zahlenstrahl, sobald er negative Zahlen zeigt (ab Klasse 6 Kapitel 9). Die Null ist hervorgehoben. Ohne negative Zahlen heißt das Bild weiter Zahlenstrahl.
_Avoid_: Zahlenstrahl (für negative Zahlen), Zahlenlinie

**Höhe im Bild**:
Die Höhe einer Figur in Klasse 6 Kapitel 10: gestrichelt, mit dem Zeichen für den rechten Winkel an der Grundseite. Liegt ihr Fuß außerhalb der Figur, ist die Grundseite gestrichelt verlängert. Die schräge Seite ist nie die Höhe.
_Avoid_: Lot, Senkrechte (für die Höhe einer Figur)

**Drachenviereck**:
Das Viereck mit zwei Paaren gleich langer Nachbarseiten. Das Wort steht immer ganz da, damit kein Kind an den Drachen aus der Burgwelt oder an einen Flugdrachen denkt. Die Raute ist ein Drachenviereck mit vier gleich langen Seiten.
_Avoid_: Drachen, Deltoid

**Faltbild**:
Eine Bildfolge in Klasse 8 Kapitel 2: Eine Figur wird an gestrichelten Linien zu einem Rechteck gefaltet, ein Pfeil zeigt die Richtung. Das gefaltete Rechteck liegt doppelt, deshalb ist die Figur doppelt so groß wie das Rechteck. Gefaltet wird nur im Bild, nie mit Papier.
_Avoid_: Bastelaufgabe, Faltauftrag

**Vieleck im Koordinatensystem**:
Eine Figur auf dem Raster mit zwei Achsen (Klasse 8 Kapitel 2). Die Ecken haben Namen und ganze Koordinaten, eine Einheit ist 1 cm lang. Eine Länge ist der Abstand von zwei Koordinaten, nicht die Koordinate selbst.
_Avoid_: Gitterfigur, Achsenkreuz-Figur

**Wert der π-Taste**:
Ein Ergebnis, das mit dem genauen π statt mit π ≈ 3,14 gerechnet und sinnvoll gerundet ist. Es liegt knapp über der Lösung und gilt als richtig. Ein Wert darunter oder deutlich darüber gilt als falsch. In Klasse 9 Kapitel 6 und 7 ist es auf M und E umgekehrt: Die Lösung ist der Wert der π-Taste, auf eine Stelle nach dem Komma gerundet, und das Ergebnis mit 3,14 gilt auch. Auf F und G bleibt π ≈ 3,14 die Lösung.
_Avoid_: Rundungsfehler, ungefähr richtig

**Kreisteil**:
Ein Halbkreis oder Viertelkreis als Teil einer zusammengesetzten Figur, auch ein ausgeschnittener Kreis (Loch).
_Avoid_: Kreissektor, Bogen (für die Fläche)

**Kreisausschnitt**:
Die Fläche zwischen zwei Radien und dem Kreisbogen dazwischen (Klasse 9 Kapitel 6). Sein Anteil am Kreis ist der Mittelpunktswinkel durch 360°. Zu seinem Umfang gehören der Bogen und beide Radien. Im Kreisdiagramm heißt dieselbe Form ebenfalls Kreisausschnitt.
_Avoid_: Kreissektor, Sektor, Tortenstück

**Kreisbogen**:
Ein Stück der Kreislinie zwischen zwei Radien. Seine Länge heißt ab M **Bogenlänge** und trägt den Buchstaben b.
_Avoid_: Bogen (für die Fläche), Kreisabschnitt

**Kreisring**:
Die Fläche zwischen zwei Kreisen mit demselben Mittelpunkt, dem großen mit Radius R und dem kleinen mit Radius r. Das Wort steht ab G.
_Avoid_: Ring, Reifen

**Term-Eingabe**:
Die Eingabe eines Terms in Klasse 7 Kapitel 3: ein Textfeld mit Tasten für die Variablen der Aufgabe, für ·, :, Klammern und Hochzahlen. Richtig ist jeder Term, der gleichwertig zur Lösung und **fertig vereinfacht** ist; die Reihenfolge der Glieder und der Malpunkt sind frei. Beim Aufstellen eines Terms zählt jeder gleichwertige Term. Auf F gibt es keine Term-Eingabe.
_Avoid_: Formelfeld, Termfeld (für das Format)

**Fertig vereinfacht**:
Ein Term ohne Klammern, ohne unausgerechnete Produkte und Quotienten und ohne gleichartige Glieder, in kurzer Schreibweise (x statt 1x, die Zahl vor der Variable). Ein gleichwertiger Term, der nicht fertig vereinfacht ist, ist **fast richtig**: Das Kind bessert nach, und das kostet keinen Versuch.
_Avoid_: Normalform, Endform

**Streckenbild**:
Ein Bild aus Stücken der Länge x und Zahlen, die hintereinander liegen, auch in mehreren Reihen. Stücke mit derselben Variable sind gleich lang; wie lang x ist, verrät das Bild nicht. Ein weggenommenes Stück ist durchgestrichen.
_Avoid_: Streifenbild (das Streifenbild zeigt Zahlen als Teile eines Ganzen), Balkenmodell

**Rechteckbild**:
Ein Rechteck aus zwei oder mehr Teilen, das ein Produkt mit einer Klammer zeigt: Die Höhe ist der Faktor, die Breiten sind die Glieder der Klammer, die Flächen sind die Produkte.
_Avoid_: Flächenmodell, Malkreuz

**Plattenrand**:
Ein quadratisches Beet mit einem Rand aus Platten. Die Zahl der Platten lässt sich auf mehrere Arten zählen; daraus entstehen verschiedene, gleichwertige Terme.
_Avoid_: Fliesenmuster

**Mittelpunktswinkel**:
Der Winkel am Mittelpunkt eines regelmäßigen Vielecks zwischen zwei Radien zu benachbarten Ecken: 360° geteilt durch die Zahl der Ecken. Er ist nicht der Innenwinkel an einer Ecke. In Klasse 9 Kapitel 6 auch der Winkel α zwischen den zwei Radien eines Kreisausschnitts; auf F heißt er dort „Winkel am Mittelpunkt“.
_Avoid_: Zentriwinkel

**Gleichungswaage**:
Ein Bild einer Waage im Gleichgewicht für Klasse 7 Kapitel 4: links und rechts Säckchen mit x und Gewichte mit Zahlen, auch Päckchen für eine Zahl vor der Klammer. Säckchen sind gleich groß, wie schwer x ist, verrät das Bild nicht. Was auf beiden Seiten weggenommen wird, ist durchgestrichen. Nur positive Zahlen, nur auf F und G.
_Avoid_: Balkenwaage, Waagemodell

**Umformungskette**:
Der Rechenweg einer Gleichung in Zeilen: jede Zeile eine Gleichung, dahinter nach einem Strich die **Umformung** (| − 4, | : 3), am Ende „x = Zahl“. Jede Zeile muss aus der Zeile davor mit genau dieser Umformung folgen; zusammenfassen und die Seiten tauschen ist erlaubt. Eine richtige Zeile mit fehlender oder unpassender Umformung ist **fast richtig**. Auf F gibt es keine Umformungskette, auf G wählt der Schüler die Umformung aus einer Liste.
_Avoid_: Lösungsweg (allgemein), Äquivalenzkette

**Probe**:
Der Teil einer Gleichungsaufgabe, in dem der Schüler die Lösung in die linke und die rechte Seite der **Ausgangsgleichung** einsetzt und beide Werte angibt. Die Probe in einer umgeformten Zeile zählt nicht.
_Avoid_: Kontrolle, Gegenprobe

**Lineares Gleichungssystem**:
Zwei lineare Gleichungen mit den Variablen x und y, die zugleich gelten sollen (Klasse 8 Kapitel 4). Sie heißen (1) und (2) und stehen untereinander. Die Lösung ist ein **Zahlenpaar**. Kurz: Gleichungssystem.
_Avoid_: LGS (vor Kindern), Gleichungspaar

**Zahlenpaar**:
Die Lösung einer Gleichung mit zwei Variablen oder eines **linearen Gleichungssystems**, geschrieben (x; y) mit Strichpunkt, erst x, dann y. Im Bild ist es der Schnittpunkt S(x|y) der beiden Geraden. Die Mengenschreibweise L = {…} kommt nicht vor.
_Avoid_: Lösungsmenge, Lösungstupel, Wertepaar (das ist eine Spalte der Wertetabelle)

**Ansatz**:
Der erste Teil des geführten Wegs bei einem Gleichungssystem: die neue Gleichung mit nur noch einer Variablen, die nach dem Gleichsetzen, Einsetzen oder Addieren entsteht. Sie ist die erste Zeile der **Umformungskette**. Jede gleichwertige Gleichung zählt, auch ein Vielfaches.
_Avoid_: Startgleichung

**Punktprobe (Gleichungssystem)**:
Der Teil einer Aufgabe zum Gleichungssystem, in dem der Schüler das **Zahlenpaar** in beide Gleichungen einsetzt und je zwei Werte angibt. Sie ist ein eigener Teil neben dem Zahlenpaar. Die **Probe** aus Klasse 7 prüft dagegen eine Gleichung mit einer Variablen.

**Lösungsvielfalt**:
Die Frage, wie viele Lösungen ein Gleichungssystem hat. Es heißt immer „keine Lösung“ (parallele Geraden, beim Rechnen 0 = 5), „genau eine Lösung“ (ein Schnittpunkt) und „unendlich viele Lösungen“ (dieselbe Gerade, beim Rechnen 0 = 0). Zwei gleiche Geraden heißen ab M „identisch“, auf F und G „dieselbe Gerade“.
_Avoid_: unlösbar, eindeutig lösbar, Lösbarkeit, deckungsgleich

**Antwortsatz**:
Ein Satz, der die Frage einer Sachaufgabe beantwortet. Er nennt die Lösung oder eine Zahl, die aus ihr folgt, mit ihrer Bedeutung und Einheit. In Klasse 7 Kapitel 4 wählt der Schüler ihn aus mehreren Sätzen.
_Avoid_: Ergebnissatz

**Vorzeichenknopf**:
Der Knopf „±“ neben jedem Zahlenfeld und jeder Brucheingabe der Aufgaben aus Klasse 6 Kapitel 9 und Klasse 7 Kapitel 1 (Rationale Zahlen) und ihren Abstechern, auch wenn sie später als Brücke kommen. In allen anderen Aufgaben tippt der Schüler das Minus selbst. Er setzt das Minus vor die Zahl und nimmt es wieder weg. Getippt zählen Bindestrich, Minuszeichen und Halbgeviertstrich gleich.
_Avoid_: Minus-Taste, Plusminus-Feld

**Kontoauszug**:
Die Tabelle aus Buchungen und Kontostand im Abstecher „Girokonto“. Eine Gutschrift ist positiv, eine Abbuchung negativ; ab M auch mit Spalte „S/H“ für Soll und Haben.
_Avoid_: Kontotabelle, Bankauszug

**Brücke**:
Drei Aufgaben zu einer Voraussetzung, eine Niveaustufe unter dem Zielniveau, die das Schüler-Dashboard auf M und E vorschlägt, wenn ein Lernziel wackelig wird. Auf G greift stattdessen die Grundlagen-Schleife. Höchstens eine je Lernziel und Tag, freiwillig; die Lehrkraft bekommt dazu einen Hinweis.
_Avoid_: Förderaufgabe, Rückweg

**Vorstufe**:
Die Lernziele und Aufgaben früherer Klassenstufen, auf die ein Lernziel der eigenen Klassenstufe als Voraussetzung zeigt. Ein Schüler begegnet ihnen nur in einer Brücke, nie als eigenem Stoff auf der Karte. Ab Klasse 7 kann die Vorstufe aus mehreren Klassenstufen stammen.
_Avoid_: Wiederholungskapitel, Klasse-5-Teil

**Sonderauftrag**:
Drei bis fünf Aufgaben zu einem Lernziel, die die Lehrkraft einem einzelnen Schüler im Schülerprofil schickt, auf einer Niveaustufe, die sie frei wählt (F bis E). Er kommt als versiegelter Brief des Königs, nie mitten in einer Aufgabe, und bleibt sichtbar, bis er erledigt ist oder die Lehrkraft ihn zurückzieht; höchstens einer ist offen. Freiwillig, ohne Ablaufdatum. Seine Aufgaben zählen wie sonst für Lernziel und Wegstück; sind alle bearbeitet und ist mindestens die Hälfte richtig, gibt es eine Belohnung in Münzen dazu. Wie hoch sie ist, stellt die Lehrkraft für ihre Klasse ein (50, 100, 250, 500 oder 1000, Standard 100); der Brief nennt den Betrag, der beim Abschicken galt. Danach geht es zurück an die Stelle, an der der Schüler war. Mitschüler erfahren nichts davon.
_Avoid_: Bonusquest, Quest, Förderbrief, Bonuspunkte

**Training**:
Aufgaben unter dem Zielniveau eines Schülers; sie bringen weniger Münzen und schließen kein Lernziel ab, können aber eine Krone unter dem Zielniveau bringen.
_Avoid_: Übungsmodus

## Belohnung

**Münze**:
Die ausgebbare Währung für richtig gelöste Aufgaben. Gemessen wird am Zielniveau des Schülers: Eine Aufgabe auf dem eigenen Zielniveau bringt jedem gleich viel, darüber etwas mehr, im Training weniger. Ist das Lernziel auf der Niveaustufe der Aufgabe schon nachgewiesen (unter dem Ziel geschafft oder Siegel), bringt sie beim Üben nur noch 1 Münze; volle Münzen gibt es für Neues. Dazu kommen die Belohnung eines erledigten Sonderauftrags und Münzgaben. Münzen gibt der Schüler im Wappenschrank, für Rechenpausen und für Belohnungsspiele aus.
_Avoid_: Punkte, Coins, Taler

**Münzgabe**:
Münzen, die der Administrator einem einzelnen Schüler oder allen Schülern einer Klasse schickt, ohne Aufgabe: zum Testen oder als besondere Anerkennung. Fest wählbar sind 50, 100, 250, 500, 1000 und 5.000 Münzen, dazu ein kurzer Satz. Der Schüler bekommt sie als Brief „Eine Gabe des Königs“ mit eigenem Siegel, ohne Absender, nie mitten in einer Aufgabe; gutgeschrieben wird beim Öffnen. Eine Münzgabe an die Klasse kommt bei jedem Schüler als eigener Brief an, auch bei denen, die gerade fehlen. Ungeöffnet kann der Administrator sie zurückziehen, bei einer Klassen-Münzgabe alle Briefe auf einmal, danach gehören die Münzen dem Schüler. Münzen abziehen kann niemand. Die Lehrkraft der Klasse sieht die Münzgabe im Schülerprofil, ändern kann sie sie nicht.
_Avoid_: Geschenk, Bonus, Gutschrift

**Siegel**:
Eine nicht ausgebbare Auszeichnung, genau eines pro erreichtem Lernziel.

**Das kannst du schon**:
Die Seite, die sich mit einem Klick auf die Siegelzahl öffnet: alle Lernziele der aktuellen Klassenstufe mit Siegel als „Ich kann“-Sätze, nach Kapitel und Meilenstein geordnet, mit Krone des Meilensteins, Datum des Siegels und der Marke „gefestigt“, oben ein Zähler. Lernziele ohne Siegel stehen dort nicht.
_Avoid_: Siegelliste, Portfolio
_Avoid_: Stern, Punkte, Abzeichen

**Krone**:
Die nicht ausgebbare Auszeichnung eines Meilensteins, in einer der vier Kronenfarben. Sie zeigt das niedrigste Niveau, auf dem alle Lernziele des Meilensteins nachgewiesen sind. Jeder Schüler kann alle vier Kronen sammeln; gemeistert ist der Meilenstein aber erst mit einer Krone auf oder über seinem Zielniveau. Ein Schüler kann sie später aufwerten; der Meilenstein zeigt immer die beste Farbe. Kronen bringen keine Münzen und bestimmen nicht den Rang.
_Avoid_: Meilensteinkrone, Pokal, Medaille

**Kronenfarbe**:
Die Form, in der Schüler die Niveaustufen sehen: Bronze (F), Silber (G), Gold (M), Purpur (E). Bronze ist nur Anerkennung für drei richtige Aufgaben der Grundlage und steht nicht zur Wahl. Im Schüler-Dashboard erscheinen nur die Kronenfarben, im Lehrer-Dashboard nur die Niveaustufen.
_Avoid_: Kronenstufe, Lila, Purple

**Kronenwahl**:
Die Kronenfarbe, um die ein Schüler gerade spielt („Spiele um Gold“). Sie legt fest, auf welchem Niveau seine Aufgaben kommen, und gilt für ein Lernziel: Jedes neue Lernziel beginnt wieder auf seinem Zielniveau; eine selbst gewählte höhere Krone gilt für das Kapitel, bis er einmal absinkt. Sinkt er auf Silber, bietet das Dashboard das an; lehnt er ab und löst erneut drei der letzten fünf Aufgaben nicht, wechselt es von selbst. Zur Wahl stehen Silber, Gold und Purpur; Bronze nur bei Zielniveau F. Purpur schlägt das Schüler-Dashboard nie vor, weder nach guten Aufgaben auf Gold noch nach dem Einstiegscheck: Purpur wählt der Schüler selbst, oder die Lehrkraft setzt sein Zielniveau auf E.
_Avoid_: Straße wechseln, Niveauwahl (auf dem Bildschirm)

**Selbsteinschätzung**:
Der Vergleich der Kronenwahl beim ersten Start eines Meilensteins mit der ersten Krone, die der Schüler dort bekommt: unterschätzt (Krone besser), passend (gleich) oder überschätzt (Krone schlechter oder vorher selbst eine niedrigere Krone gewählt). Aufgaben unter der Wahl, die die Aufgabenführung oder die Lehrkraft schickt, sind kein Abstieg. Spätere Aufwertungen zählen nicht. Der Schüler sieht das Ergebnis neutral, die Lehrkraft wertet es im Lernstand aus.
_Avoid_: Selbstbewertung, Prognose

**Rang**:
Die Stufe des Kundschafters, die sich allein aus der Zahl seiner Siegel ergibt und neue Wappen-Teile zum Kauf freischaltet. Es gibt zwölf Ränge über sechs Schuljahre, etwa alle 20 Siegel einen; die ersten vier heißen Wanderer, Kundschafter, Wegmeister und Hofkartograf.
_Avoid_: Level, Stufe

**Wappen**:
Das Schild, das ein Schüler selbst gestaltet; Farben und Zeichen kauft er mit Münzen. Ein Wappen-Zeichen heißt nie Krone (das teuerste Zeichen ist die Lilie).
_Avoid_: Avatar, Lok

**Wappenschrank**:
Das Angebot an Wappen-Teilen, die ein Schüler mit Münzen kaufen kann. Jede Klassenstufe öffnet beim Schuljahreswechsel einen neuen Wappenbereich; der Schrank einer Klassenstufe reicht für ein Schuljahr. Teile haben einen festen, sichtbaren Preis, nie einen Zufallsinhalt.
_Avoid_: Shop, Laden, Werkstatt

**Wappenbereich**:
Ein Teil des Wappens, den eine Klassenstufe neu öffnet: Klasse 5 Farben und Zeichen, Klasse 6 Schildteilung, Klasse 7 Helmzier, Klasse 8 Schildhalter, Klasse 9 Wahlspruch, Klasse 10 Prunkrahmen. Ein Teil eines Wappenbereichs heißt nie Krone.

**Schildteilung**:
Die Aufteilung des Schildes in Felder mit einer zweiten Farbe aus den schon gekauften Farben (gespalten, geteilt, geviert, schräg, Sparren, Pfahl, Schach).

**Wahlspruch**:
Ein Spruch auf dem Band unter dem Schild, den der Schüler aus einer festen Liste wählt. Er tippt ihn nie selbst.
_Avoid_: Motto, Freitext

**Helmzier**:
Der Helm über dem Schild mit Helmdecke (zwei Tücher in den Schildfarben) und Helmschmuck (Federbusch, Flügel oder Hörner). Decke und Schmuck zeigen sich nur mit einem Helm.

**Schildhalter**:
Die Tiere, die links und rechts vom Schild stehen und ihn halten. Sie dürfen gleich oder verschieden sein.

**Prunkrahmen**:
Was das ganze Wappen rahmt: Wappenmantel, Lorbeerkranz, Kette und Postament.

**Volles Wappen**:
Das Wappen mit allem, was um den Schild herum angelegt ist (Helmzier, Schildhalter, Wahlspruch, Prunkrahmen). Es erscheint nur groß auf der Wappenseite. Überall sonst steht das kleine Wappen: nur der Schild mit Schildteilung und Zeichen.

**Hauptzeichen** und **Beizeichen**:
Ein Wappen trägt ein großes Hauptzeichen und bis zu zwei kleine Beizeichen.

**Ehrenzeichen**:
Ein Wappen-Teil, das man nicht kaufen, sondern nur verdienen kann: Expeditionsfahne (geschaffte Expedition), Purpurrose (erste Purpurkrone), Kapitelband (ganzes Kapitel besiegelt), Wegstern (25 Wegstücke mit mindestens 4 von 5 richtig). Nichts davon belohnt tägliches Erscheinen.
_Avoid_: Abzeichen, Achievement

**Minispiel**:
Oberbegriff für Rechenpause und Belohnungsspiel: ein kurzes Spiel, das Münzen kostet.
_Avoid_: Game

**Rechenpause**:
Ein billiges, kurzes Minispiel mit Mathematik, etwa der Kopfrechen-Sprint. Ohne Bestenliste, nur mit eigenem Bestwert.
_Avoid_: Kurzpause

**Belohnungsspiel**:
Ein Minispiel rein zum Spaß, ohne Mathematik, eine Runde von höchstens drei Minuten pro Kauf (Botenritt, Burgmauer, Steinmetz, Grenzlauf, Kellerjagd). Es kostet deutlich mehr als eine Rechenpause und hat eine Bestenliste. Jedes ist ein eigenes Spiel im Kartenstil, kein Nachbau eines bekannten Spiels.
_Avoid_: Freispiel, Arcade, die Namen bekannter Spiele (Tetris, Pac-Man, Dino-Spiel)

**Banner**:
Ein Leben in einem Belohnungsspiel. Burgmauer, Grenzlauf und Kellerjagd beginnen mit drei Bannern; ein Treffer kostet eines, ohne Banner ist die Runde vorbei.
_Avoid_: Leben, Herz

**Spielfreigabe**:
Der Klassenschalter der Lehrkraft, wann Minispiele gehen: aus, nur in der Spielpause oder verdient. Bei „verdient“ geht die Rechenpause immer, ein Belohnungsspiel nach jedem vierten abgeschlossenen Wegstück.

**Spielpause**:
Ein von der Lehrkraft pro Klasse eingeschaltetes Zeitfenster, in dem alle Minispiele erlaubt sind; standardmäßig aus.
_Avoid_: Freizeit, Pause

**Bestenliste**:
Die Liste der fünf besten Ergebnisse der Klasse in einem Belohnungsspiel, dazu der eigene Platz. Sie beginnt jeden Montag neu, der eigene Bestwert bleibt. Schüler erscheinen mit Wappen und Beinamen, nie mit Namen oder Code; jeder kann sich ausblenden, die Lehrkraft kann sie pro Klasse abschalten.
_Avoid_: Rangliste (verwechselbar mit Rang), Highscore

**Titelform**:
Die Form, in der Ränge und Hoftitel eines Kindes stehen: die bisherige Form (Wanderer, Ritter, Klassenkönig) oder die Form auf „-in“ (Wanderin, Ritterin, Klassenkönigin). Das Kind wählt sie selbst im Wappenschrank; ohne Wahl gilt die bisherige Form. Sie gilt überall, auch im Lehrer-Dashboard.

**Hoftitel**:
Ein Titel mit Symbol für die fünf besten Schüler der Klasse im laufenden Schuljahr: Klassenkönig (Krone), Herzog (Zepter), Graf (Schwert), Ritter (Helm), Knappe (Wimpel), in der Titelform, die das Kind gewählt hat. Gemessen wird an Kronen und Siegeln der aktuellen Klassenstufe: je Meilenstein (auch Abstecher) zählt nur die beste Krone (Bronze 1, Silber 2, Gold 4, Purpur 6 Punkte), jedes Siegel 1 Punkt; für alle gleich, unabhängig vom Zielniveau, weil es um Spitzenleistung geht. Einen Titel gibt es erst ab einer Krone auf Silber oder besser. Bei Punktgleichheit entscheiden mehr Purpur-, dann Gold-, dann Silberkronen, sonst teilen sich beide den Platz. Der Titel ändert sich laufend, gilt nur, solange der Platz gehalten wird, und beginnt mit dem Schuljahreswechsel neu. Jeder Schüler sieht nur seinen eigenen Titel, in der Kopfzeile; die Mitschüler sehen ihn nicht. Die Lehrkraft sieht alle Titel mit Namen und kann sie pro Klasse abschalten (standardmäßig an). Ein Hoftitel bringt keine Münzen und kein Ehrenzeichen. Die Königskrone ist anders gezeichnet als die Kronen der Meilensteine.
_Avoid_: Rang (das ist die Stufe nach Siegeln), Ehrentafel (gibt es nicht mehr), Rangliste, Top 5

**Beiname**:
Der Name, unter dem ein Schüler auf der Bestenliste steht, aus festen Bausteinen gewählt (zum Beispiel „Seeblauer Falke“), nie frei getippt. Die erste eigene Wahl ist kostenlos, jede weitere Änderung kostet 50 Münzen; eine Änderung umfasst immer beide Bausteine.
_Avoid_: Nickname, Spitzname

**Nebel**:
Die Verhüllung der Regionskarte. Jeder gemeisterte Meilenstein lichtet den Nebel um sich und gibt Zeichnungen der Landschaft frei, ohne Münzen. Ein Meilenstein, den die Meilensteinfreigabe noch zurückhält, liegt im Nebel: nur Umriss und Nummer, ohne Namen, nicht wählbar.
_Avoid_: Fog of War, Verdeckung

**Expedition**:
Ein gemeinsames Ziel der ganzen Klasse, das die Lehrkraft mit Zahl, Enddatum und Belohnung setzt (z. B. „120 Expeditionszeichen bis zu den Ferien“, Belohnung Expeditionsfahne fürs Wappen oder eine Spielpause). Jeder Schüler sieht den Stand der Klasse und nur für sich seinen eigenen Beitrag, nie die Beiträge anderer. Ist das Ziel erreicht, bekommen alle die Belohnung.
_Avoid_: Klassenwettbewerb, Challenge, Quest

**Expeditionszeichen**:
Der Beitrag eines Schülers zur Expedition: eines je Siegel und höchstens eines am Tag für einen gelösten Rückblick.
_Avoid_: Punkte, Klassenpunkte

**Kundschafter**:
Die Rolle des Schülers in der Rahmenhandlung: Er erkundet im Auftrag des Königs die Regionen des Reiches; jedes Kapitel ist eine Region.
_Avoid_: Lokführer, Held, Spieler

**Termfeld**:
Ein Bild für Klasse 8 Kapitel 1: ein Rechteck, das in Felder zerlegt ist. An Breite und Höhe stehen die Glieder der beiden Summen, in den Feldern die Teilprodukte. So wird Summe mal Summe Feld für Feld gerechnet, und die binomischen Formeln werden sichtbar. Gleiche Beschriftung ist gleich lang gezeichnet; wie lang x ist, verrät das Bild nicht.
_Avoid_: Flächenmodell, Malkreuz

**Faktorisierte Form**:
Die verlangte Form einer Term-Antwort beim Faktorisieren: ein Produkt, in dessen Klammern kein gemeinsamer Zahlfaktor mehr steht. Eine gleichwertige Summe ist **fast richtig** und kostet keinen Versuch.
_Avoid_: Produktform

**Bruchgleichung**:
Eine Gleichungsaufgabe mit x im Nenner. Die Brüche stehen gestapelt da. Vor der **Umformungskette** kommen **Vorab-Teile**; die Kette beginnt mit „| · Hauptnenner“.

**Vorab-Teil**:
Ein Teil einer Bruchgleichung vor der Kette: die Zahl, die x nicht sein darf (G: „Nicht erlaubt: x = …“, ab M als Auswahl der **Definitionsmenge**), und der Hauptnenner. Jeder Vorab-Teil wird für sich geprüft.

**Definitionsmenge**:
Alle Zahlen, die für x erlaubt sind, in der Schreibweise D = ℚ \ {2}. Das Wort und die Schreibweise gibt es ab M; der Schüler wählt sie aus und tippt sie nicht.
_Avoid_: Definitionsbereich, Lösungsmenge

**Scheinlösung**:
Eine Zahl, die beim Umformen einer Bruchgleichung herauskommt, aber nicht erlaubt ist, weil sie einen Nenner zu null macht. Die Gleichung hat dann keine Lösung. Nur auf E.

**Ungleichungsbild**:
Ein Bild der Zahlengeraden mit markierten Lösungen einer Ungleichung: voller Punkt, wenn die Grenze dazugehört (≤, ≥), leerer Kreis, wenn nicht (<, >). Seit Klasse 10 Kapitel 5 gibt es das Bild auch mit zwei Grenzen: die Strecke zwischen zwei Zahlen oder die beiden Strahlen links und rechts davon.

**Formel-Eingabe**:
Eine Term-Eingabe beim Umstellen einer Formel: Vor dem Feld steht fest die gesuchte Größe („b =“), der Schüler tippt die rechte Seite. Jeder gleichwertige Term zählt.

## Hilfe und Diagnose

**Prozessbezogene Kompetenz**:
Eine der fünf Denkweisen des Bildungsplans 2016, die eine Aufgabe neben dem Stoff verlangt: Argumentieren, Probleme lösen, Modellieren, mit symbolischen Elementen umgehen, Kommunizieren. Jede Aufgabe trägt eine als Haupt- und höchstens eine als Nebenkompetenz. Aus ihnen entsteht das Kompetenzprofil.
_Avoid_: Kompetenz (allein, das ist mehrdeutig mit Lernziel), Skill

**Kompetenzprofil**:
Die Darstellung eines Schülers oder einer Klasse über die fünf prozessbezogenen Kompetenzen als Netzdiagramm. Zunächst nur im Lehrer-Dashboard.
_Avoid_: Radar (allein), Kompetenzradar, Stärkenprofil

**Operator**:
Das Verb, mit dem ein Auftrag beginnt und das sagt, was der Schüler tun soll: Berechne, Gib an, Kreuze an, Ergänze, Beurteile, Prüfe, Begründe. Jeder Auftrag beginnt mit einem Operator; eine Frage an den Schüler gibt es nicht, außer in einem Zitat.
_Avoid_: Arbeitsanweisung, Frage

**Stolperstein**:
Ein Fehler, den die Niveauübersicht eines Kapitels als typisch nennt und für den das Kapitel eigene Aufgaben hat (z. B. „beim Minus darf ich tauschen“). Jeder Stolperstein ist mit einer Fehlvorstellung verbunden.
_Avoid_: Fehlerfalle

**Typischer Fehler**:
Eine vorab bei der Aufgabe hinterlegte falsche Antwort samt der Fehlvorstellung, die sie verrät (z. B. „Zähler und Nenner addiert“).
_Avoid_: Fehlertyp, Distraktor

**Überwundene Fehlvorstellung**:
Eine Fehlvorstellung, die ein Schüler gezeigt hat und nach der er drei Aufgaben desselben Lernziels richtig gelöst hat, bei denen genau diese Fehlvorstellung hinterlegt ist. Taucht sie wieder auf, gilt sie für die Lehrkraft wieder als aktiv. Als aktiv gilt eine Fehlvorstellung erst, wenn sie in zwei verschiedenen Aufgaben vorkam; vorher heißt sie „bisher nur in einer Aufgabe“.
_Avoid_: korrigierter Fehler, behobener Fehler

**Aha-Moment**:
Eine überwundene Fehlvorstellung, wie der Schüler sie in seiner eigenen Sicht beim Wappen sieht: nur Überwundenes, nie offene Fehler, ohne Münzen.
_Avoid_: Erfolg, Abzeichen, Fehlerliste

**Diskrepanz**:
Wenn die Einschätzung eines Schülers nicht zu seinen Ergebnissen passt: überschätzt (oft sicher falsch oder in der Selbsteinschätzung zu hoch) oder unterschätzt (oft unsicher richtig oder zu niedrig). Die Lehrkraft filtert danach im Lernstand.
_Avoid_: Fehleinschätzung, Kalibrierung

**Diagnose**:
Die Auswertung des Lernstands im Lehrer-Dashboard: was Schüler und Klasse bearbeitet haben, wo sie hängen, welche Hilfen sie nutzen und welche typischen Fehler sie machen.
_Avoid_: Statistik, Analyse

**Bericht**:
Ein Export der Diagnose als PDF oder Excel-Datei; Namen werden erst beim Export aus der Namensliste eingesetzt. Der Diagnosebericht ist für Lehrkräfte und enthält die Notiz nur auf Wunsch. Der Elternbericht ist eine Seite in Alltagssprache für Eltern, ohne Anforderungsbereiche und ohne Notiz. Er passt immer auf eine DIN-A4-Seite. Werden alle Elternberichte auf einmal gedruckt, steht nie ein zweites Kind auf derselben Seite oder demselben **Bogen** (Blatt mit Vorder- und Rückseite), auch nicht im beidseitigen Druck. Der Klassenbericht zeigt die ganze Klasse.
_Avoid_: Report, Ausdruck

**Merkzettel**:
Die Regel eines Lernziels in höchstens zwei Sätzen mit einem vorgerechneten Beispiel, neben der Aufgabe dieses Lernziels. Eine Rechnung im Beispiel steht wie im Heft. Jederzeit frei zugänglich, kostet keine Münzen und zählt nicht als Hilfekärtchen. An der Meilenstein-Tafel stehen die Merkzettel aller Lernziele des Meilensteins. Der Hinweis fürs Heft erscheint nur bei einer Heftaufgabe. Bei einer Aufgabe ohne Hilfsmittel (Klasse 10 Kapitel 7, Teil A1) ist der Merkzettel neben der Aufgabe ausgeblendet; an der Meilenstein-Tafel bleibt er zum Lernen stehen.
_Avoid_: Regelheft, Spickzettel

**Wortspeicher**:
Die Wörter eines Meilensteins mit je einer Erklärung in einem Satz. Er ist die Quelle der Worterklärung; einen eigenen Kasten neben der Aufgabe hat er nicht mehr. Seine Niveaustufe `ab` regelt, ab wann ein Wort in Aufgaben vorkommen darf.
_Avoid_: Glossar, Vokabelliste

**Worterklärung**:
Die Erklärung eines Wortes direkt am Wort: Steht ein Wort aus einem Wortspeicher oder ein Grundwort in der Aufgabe oder in einem aufgedeckten Hilfekärtchen, ist es gepunktet unterstrichen, und die Erklärung erscheint beim Darüberfahren oder Anklicken. Kostet nichts.
_Avoid_: Tooltip, Wortspeicher-Kasten

**Grundwort**:
Ein Wort, das in vielen Aufgaben steht, aber zu keinem Meilenstein gehört („Einer“, „insgesamt“). Es wird in der ganzen Klassenstufe erklärt.
_Avoid_: Basiswort

**Einfache Sprache**:
Die Schreibweise aller Aufgaben auf F und G: ein Gedanke pro Satz, keine Nebensätze, jeder Satz in einer eigenen Zeile, Alltagswörter, Zahlen als Ziffern, die Frage am Schluss.
_Avoid_: Leichte Sprache (die trennt Wörter mit Bindestrich, das tun wir nicht)

**Anforderungsbereich (AFB)**:
Die Art des Denkens, die eine Aufgabe verlangt: I wiedergeben, II Zusammenhänge herstellen, III beurteilen und begründen. Er wird relativ zur Niveaustufe gelesen. Je Lernziel und Niveaustufe gibt es sechs Aufgaben in fester Folge: F I, I, I, I, II, I; G I, I, II, I, II, III; M I, II, II, I, II, III; E I, II, II, III, II, III.
_Avoid_: Schwierigkeit

**Etappe**:
Das Aktuelle Kapitel mit dem nächsten Meilenstein, den die Aufgabenführung vorschlägt. Auf der Startseite leuchtet sein Tor, auf seiner Regionskarte der nächste Meilenstein; einen eigenen Knopf „Weitermachen“ gibt es nicht. Ist das Aktuelle Kapitel gemeistert oder keines gesetzt, leuchtet das Kapitel, das die Aufgabenführung wählt; ist alles gemeistert, leuchtet nichts. Gesperrte Meilensteine zählen nicht mit. Das Aktuelle Kapitel geht immer vor; offene Meilensteine früherer Kapitel sind nur ein Angebot zum Wiederholen. Solange es etwas zu tun gibt, leuchtet immer ein Tor (ADR 0097).
_Avoid_: Wochenmission, Wochenziel

**Wegstück**:
Ein Päckchen von fünf Aufgaben, etwa fünf Minuten Arbeit, mit „Aufgabe 3 von 5“ und einem kurzen Abschluss („Wegstück geschafft: 4 von 5“). Es gliedert eine lange Arbeitsphase in kleine, abschließbare Teile; eine Stunde hat etwa zehn bis zwölf Wegstücke.
_Avoid_: Runde (das ist ein Knopftext), Etappe (das ist das Kapitel), Chunk, Sequenz

**Zurück-Knopf**:
Der Knopf mit dem eigenen Wappen und „← Meilenstein“ (oder „← Regionskarte“, „← Schlossgarten“) in der schmalen Kopfzeile während einer Aufgabe. Er führt eine Ebene höher und steht in der Mitte der Kopfzeile, nicht links unter dem Zurück-Pfeil des Browsers (ADR 0104).
_Avoid_: Menü, Startseite

**Browser-Zurück**:
Der Zurück-Pfeil des Browsers, Alt+← oder die Zurück-Taste der Maus. Er verlässt keines der drei Dashboards, solange man angemeldet ist: im Schüler-Dashboard wirkt er wie der Zurück-Knopf und bleibt im Schlossgarten stehen, im Lehrer- und Administrator-Dashboard führt er zur zuletzt gesehenen Seite. Erst wenn es nichts mehr zurückzublättern gibt, fragt der Browser „Seite verlassen?“ (ADR 0104).
_Avoid_: Abmelden (das wäre nur das Schließen des Fensters)

**Seitenblick**:
Die eine Aufgabe in einem Wegstück, die zu einem schon besiegelten Lernziel desselben Kapitels gehört statt zum laufenden. Sie bringt Münzen, zählt für kein Siegel und nimmt keines weg. Sie kommt erst, wenn der Schüler in der aktuellen Klassenstufe mindestens 10 Siegel und im selben Kapitel mindestens 3 Siegel hat; vorher entfällt sie. Sie sagt dazu, wo es danach weitergeht.
_Avoid_: Rückblick (der ist ein eigenes Päckchen, einmal am Tag), Wiederholungsaufgabe

**Rast**:
Ein Vorschlag von 60 Sekunden Pause vom Bildschirm nach jedem vierten Wegstück, mit Sanduhr, überspringbar und ohne Münzen. Die Lehrkraft schaltet sie pro Klasse ab; standardmäßig ist sie an.
_Avoid_: Spielpause (die ist für Minispiele), Pause (allein)

**Gesehene Lösung**:
Ein Schüler hat die Lösung einer Aufgabe gesehen, wenn er sie nach zwei Fehlversuchen nicht gelöst hat (dann steht die Lösung da) oder das Lösungsschritt-Kärtchen geöffnet hat. Tipp und Beispiel zählen nicht dazu. Löst er dieselbe Aufgabe am selben Tag, bringt sie 1 Münze und zählt nicht fürs Siegel; ab dem nächsten Tag zählt sie wieder normal (ADR 0031).
_Avoid_: abgeschrieben, geschummelt

**Lösungen durchgeklickt**:
Eine Auffälligkeit für die Lehrkraft: Mindestens 5 der letzten 10 Aufgaben eines Schülers endeten mit gesehener Lösung, jede in unter 30 Sekunden.

**Beurteile-Aufgabe**:
Eine Auswahlaufgabe, in der das Kind eine Rechnung oder Aussage eines anderen Kindes beurteilt („Stimmt das?“). Auch die falschen Antworten tragen eine Begründung, die zu einer Fehlvorstellung passt und ähnlich lang ist wie die richtige (ADR 0057).
_Avoid_: Fehlersuche, Stimmt-Aufgabe

**Eigener Hinweis**:
Ein gezielter Hinweis, der nur für eine Aufgabe gilt und dort den Satz der Fehlvorstellung ersetzt, weil dieser nicht zum Bild oder zur Frage passt. Steht in der Aufgabe unter `hinweise`.
_Avoid_: Sonderhinweis

**Ersatzbeispiel**:
Das Beispiel, das im Hilfekärtchen steht, wenn das feste Beispiel zufällig genau die Aufgabe vorrechnen würde.
_Avoid_: Zweitbeispiel

**Prüfleiste**:
Die Leiste mit dem Knopf „Prüfen“ unter einer Aufgabe. Sie klebt am unteren Fensterrand, solange ihr eigentlicher Platz darunter liegt.
_Avoid_: Fußleiste, Knopfleiste

**Prüfgröße**:
Die Fenstergröße 1366 × 650 Pixel, in der ein fester Browsertest alle Aufgaben durchgeht. Sie steht für ein Schul-Notebook mit Browserleisten und ergänzt die Prüfbreite (690 und 560 Pixel).
_Avoid_: Testauflösung

**Bildspalte**:
Die linke Spalte einer Aufgabe mit hohem Bild. Rechts daneben stehen Text und Antworten.
_Avoid_: Zweispalter

**Hilfekärtchen**:
Eine von bis zu drei aufeinander aufbauenden Hilfen zu einer Aufgabe: Tipp, Beispiel, Lösungsschritt. F und G haben alle drei, M hat Tipp und Lösungsschritt, E nur den Tipp. Auf F liegt der Tipp von Anfang an offen, auf G und M öffnet er sich nach dem ersten falschen Versuch von selbst, auf E nur auf Wunsch. Der Tipp kostet keine Münzen, Beispiel und Lösungsschritt senken sie.
_Avoid_: Joker, Hinweis

**Hilferuf**:
Die Bitte eines Schülers um persönliche Hilfe durch die Lehrkraft, aus einer Aufgabe heraus und unabhängig von Hilfekärtchen. Der Schüler muss einen Hilferuf-Grund wählen. Ein Hilferuf gilt für den Tag, an dem er gerufen wurde. Am nächsten Tag ist er ein abgelaufener Hilferuf: Er steht nicht mehr in der Akut-Zone, und das Kind wird einmal gefragt, ob es noch Hilfe braucht.

**Hilferuf-Grund**:
Der Anlass eines Hilferufs, den der Schüler mit einem Klick wählt und die Lehrkraft sofort sieht: Ich verstehe die Aufgabe nicht, Die Aufgabe ist mir zu schwer, Ich glaube, die Aufgabe ist falsch, Technisches Problem, Etwas anderes. Aus „Aufgabe ist falsch“ kann die Lehrkraft mit einem Klick eine Aufgabenmeldung machen.
_Avoid_: Kategorie, Hilfeart
_Avoid_: Meldung, Ticket

**Hilfe-Warteschlange**:
Die nach Eingang geordnete Liste offener Hilferufe einer Klasse im Lehrer-Dashboard.
_Avoid_: Queue

## Speichern

**Startdatei**:
Die unveränderliche HTML-Datei, die das jeweils aktuelle Dashboard lädt: `Mathekingdom.html` auf dem Schülerlaufwerk für das Schüler-Dashboard, `Mathekingdom-Lehrer.html` für das Lehrer-Dashboard einer Lehrkraft (mit ihrem Kürzel), `Mathekingdom-Admin.html` für das Administrator-Dashboard. Schüler- und Lehrer-Startdateien erstellt der Administrator; sie enthalten seinen öffentlichen Schlüssel und den Pfad des Mathekingdom-Ordners als Hinweis. Ohne Internet startet die Kopie aus dem Mathekingdom-Ordner.
_Avoid_: Launcher, Verknüpfung

**Version**:
Der Stand beider Dashboards, den Schüler und Lehrkraft gerade sehen, mit Nummer und Datum (z. B. „0.1 vom 17.11.2026“). Schüler- und Lehrer-Dashboard tragen immer dieselbe Nummer. Die erste Ziffer steigt nur, wenn alte Speicherstände oder Klassendateien nicht mehr passen.
_Avoid_: Release, Build, Stand (für die Nummer)

**Versionslog**:
Die Liste aller Versionen mit dem, was sich darin für Schüler und für die Lehrkraft geändert hat.
_Avoid_: Changelog, Patchnotes

**Veröffentlichter Stand**:
Die Version, die die Startdateien gerade laden. Er ändert sich nur, wenn die Lehrkraft eine neue Version freigibt.
_Avoid_: Live-Version, Produktion

**Lehrerlaufwerk**:
Das persönliche Netzlaufwerk einer Lehrkraft; nur sie hat Zugriff. Hier liegt der private Schlüssel des Administrators.
_Avoid_: Lehrer-PC (für Daten)

**Lehrertauschlaufwerk**:
Das gemeinsame Netzlaufwerk aller Lehrkräfte der Schule; Schüler haben keinen Zugriff. Hier liegen Lehrerdaten und Backups im Mathekingdom-Ordner.
_Avoid_: Lehrerlaufwerk (für das gemeinsame), Share

**Schülerlaufwerk**:
Das persönliche Netzlaufwerk eines Schülers, auf dem seine Startdatei liegt.
_Avoid_: Home-Laufwerk

**Schülertauschlaufwerk**:
Das gemeinsame Netzlaufwerk aller Schüler der Schule, auf dem alle Schüler und Lehrkräfte lesen und schreiben. Hier liegen die Klassenordner im Mathekingdom-Ordner.
_Avoid_: Klassenlaufwerk, Share

**Mathekingdom-Ordner**:
Der Ordner `Mathekingdom` auf dem Schülertauschlaufwerk und auf dem Lehrertauschlaufwerk, darin je ein Schuljahresordner und darin die Klassen. Er wird einmal gewählt und danach im Browser gemerkt.
_Avoid_: Wurzel, Basisordner

**Ordnersatz**:
Die Ordner, mit denen ein Dashboard an einem Ort arbeitet, etwa die Mathekingdom-Ordner auf den Tauschlaufwerken in der Schule oder Ordner zu Hause. Der Browser merkt sich je Dashboard bis zu zwei Ordnersätze und öffnet mit dem, dessen Ordner antworten.
_Avoid_: Profil, Standort

**Schuljahresordner**:
Der Ordner eines Schuljahres im Mathekingdom-Ordner, benannt wie `2026-27`. Welches Schuljahr gilt, legt der Administrator fest.
_Avoid_: Jahrgang

**Administrator**:
Eine Lehrkraft mit dem Administrator-Schlüssel und dem Administrator-Dashboard: Sie legt Schuljahre, Klassen, Lehrkräfte (Kürzel) und Schüler an und löscht sie, ordnet Lehrkräfte Klassen zu, wechselt das Schuljahr, erstellt die Startdateien, stellt Backups wieder her, liest Betriebsprotokoll und Nutzungsstatistik und betreut die Aufgaben. Lernstände sieht sie im Lehrer-Dashboard, in allen Klassen.
_Avoid_: Admin (im Text für Nutzer), Schulleitung, Lehrkraft mit Einblick in alle Klassen

**Einblick in alle Klassen**:
Ein Recht, das der Administrator einer Lehrkraft gibt: Sie öffnet im Lehrer-Dashboard jede Klasse der Schule, mehr nicht. Administrator wird man nur mit einer Kopie der Schlüsseldatei.
_Avoid_: Administratorrechte

**Administrator-Dashboard**:
Die dritte Anwendung neben Schüler- und Lehrer-Dashboard, nur für Administratoren. Mit ihr beginnt die Einrichtung.
_Avoid_: Verwaltung, Admin-Board

**Bereich (Administrator-Dashboard)**:
Einer der sechs Teile des Administrator-Dashboards, geordnet danach, wie oft der Administrator ihn braucht: Übersicht (was jetzt Aufmerksamkeit braucht), Aufgaben (Aufgabenmeldungen, Auffällige Aufgaben, Aufgabentester, Gesperrte Aufgaben), Teststunden (Teststunde mit Export, Feedback, Aufgabenanalyse, je Aufgabentyp, Testklassen), Klassen (Klassen, Schüler, Lehrkräfte, Aufgelöste Klassen), Betrieb (Nutzungsstatistik, Backups, Betriebsprotokoll) und Schule (Schuljahr und Schuljahreswechsel, Pfade und Startdateien, Schlüssel). Nach dem Start erscheint die Übersicht.
_Avoid_: Reiter, Tab

**Unterseite**:
Ein Teil eines Bereichs im Administrator-Dashboard, der genau eine Sache zeigt, etwa „Aufgabenmeldungen“ unter Aufgaben. Die Unterseiten eines Bereichs stehen mit Zählern in einer festen Leiste unter den Bereichen; aufgeklappt oder zugeklappt wird im Administrator-Dashboard nichts.
_Avoid_: Karte, Abschnitt

**Klassenseite**:
Die Seite im Administrator-Dashboard, die alles zu einer einzigen Klasse zeigt: Lehrkräfte, Namen, Schülercodes und PINs, Münzgabe, Klassenwechsel, Feedbackabfrage, letztes Backup samt Wiederherstellen und die Probleme dieser Klasse. Auflösen und Löschen stehen abgesetzt ganz unten. Die Übersichten über alle Klassen bleiben unter Betrieb und Teststunden.

**Kürzel**:
Das Lehrerkürzel, mit dem der Administrator eine Lehrkraft anlegt; jede Lehrkraft hat einen eigenen Schlüssel.
_Avoid_: Lehrer-ID, Login

**Schulverzeichnis**:
Die vom Administrator unterschriebene Datei im Mathekingdom-Ordner des Schülertauschlaufwerks: aktuelles Schuljahr, Klassen und die Schlüssel der Lehrkräfte jeder Klasse. Die Startdatei vertraut nur dem Administrator und über das Schulverzeichnis den Lehrkräften.
_Avoid_: Konfiguration, schule.json (im Gespräch)

**Speicherstand**:
Die Datei eines einzelnen Schülers im Klassenordner, die seinen gesamten Lernstand und sein Versuchsprotokoll enthält.
_Avoid_: Spielstand, Save, Profil

**Versuchsprotokoll**:
Die lückenlose Liste aller Versuche eines Schülers, Grundlage der Diagnose und der Kronen. Jeder Versuch trägt die Version des Schüler-Dashboards. Es wandert bei Klassenwechsel und Schuljahreswechsel mit und wird nie nach dem Auslesen zurückgesetzt; Auswertungen filtern stattdessen nach Version oder Zeitraum.
_Avoid_: Log, Verlauf

**Betriebsprotokoll**:
Die Liste der technischen Ereignisse eines Dashboards: jeder Start mit Quelle und Version, jedes Sitzungsende und jedes technische Problem, etwa GitHub nicht erreichbar, Speichern fehlgeschlagen, ein zweites Fenster mit demselben Code oder ein Programmfehler. Handlungen von Lehrkraft und Administrator wie eine Münzgabe stehen dort mit der Art „Lehrkraft“, harmlose Hinweise mit „Info“. Es enthält keine Lerndaten. Nur der Administrator sieht es, über alle Klassen und Lehrkräfte; die Lehrkraft sieht nur Warnungen, bei denen sie im Unterricht selbst handeln kann.
_Avoid_: Log, Status, Fehlerliste

**Schuljahreswechsel**:
Der vom Administrator ausgelöste Übergang aller Klassen ins neue Schuljahr, in einer Tabelle für alle Schüler: Vorgeschlagen ist die nächste Klassenstufe mit demselben Buchstaben (aus 5a wird 6a, aus 5A-K4M2 wird 6A-K4M2), Ausnahmen sind Wiederholung, eine andere Klasse oder „verlässt die Schule“; Klasse 10 wird nie übernommen. Münzen, Siegel, Rang, Wappen, Versuchsprotokoll und Zielniveau ziehen mit; Tore, Aktuelles Kapitel, Sitzplan und Notizen beginnen neu.
_Avoid_: Versetzung, Reset

**Klassenordner**:
Der Ordner einer Klasse im Schuljahresordner auf dem Schülertauschlaufwerk (z. B. `Mathekingdom/2026-27/5a`), in dem die Speicherstände der Schüler liegen.
_Avoid_: Laufwerk, Share

**Klassendatei**:
Die Datei im Klassenordner, die nur die Lehrkraft schreibt und die Schüler lesen: Freigaben, aktuelles Kapitel, Zielniveaus, Antworten auf Hilferufe. Sie enthält keine Namen.
_Avoid_: Konfiguration, Einstellungen

**Klassendaten**:
Die Datei einer Klasse auf dem Lehrertauschlaufwerk (`Mathekingdom/2026-27/5a/klasse.json`) mit allem, was nur Lehrkräfte sehen dürfen: Namensliste, PINs, Einstellungen, Sitzplan, Notizen. Alle Lehrkräfte der Klasse teilen sie.
_Avoid_: Lehrer-Klassendatei, Lehrerdaten (für diese Datei)

**Lehrerdaten**:
Schlüssel, Betriebsprotokoll, Aufgabenmeldungen und Ansicht einer Lehrkraft (`Mathekingdom/<Kürzel>/lehrer.json` auf dem Lehrertauschlaufwerk). Namenslisten und Einstellungen einer Klasse sind Klassendaten.
_Avoid_: Lehrer-Klassendatei

**Aufgabenkennung**:
Die eindeutige Kennung einer Aufgabe im Aufgabenpool, etwa `5.3.1-K1-F-01`. Sie steht klein beim Schüler unten links und im Lehrer-Dashboard bei der Aufgabe, an der ein Schüler gerade sitzt.
_Avoid_: Aufgaben-ID, Nummer

**Aufgabenmeldung**:
Der Hinweis einer Lehrkraft an den Administrator, dass eine Aufgabe fehlerhaft ist: Aufgabenkennung, Art (Lösung falsch, nicht lösbar, unklar formuliert, Bild falsch) und ein Satz. Der Administrator setzt sie auf offen, behoben oder kein Fehler und behebt die Aufgabe; die Lehrkraft sieht diesen Stand. Schüler melden nicht.
_Avoid_: Support-Protokoll, Ticket, Fehlermeldung

**Auffällige Aufgabe**:
Eine Aufgabe, die über alle Klassen hinweg an ihren Zahlen auffällt, ohne dass jemand sie gemeldet hat: etwa viele gleiche falsche Antworten, die kein typischer Fehler sind, oder eine viel niedrigere Lösungsquote als die übrigen Aufgaben ihres Lernziels. Nur der Administrator sieht diese Liste, ohne Namen.
_Avoid_: schwierige Aufgabe (das zeigt das Lehrer-Dashboard je Klasse)

**Aufgabenanalyse**:
Die Auswertung im Administrator-Dashboard, die zu jeder Aufgabe Bearbeitungen, Lösungsquoten, Dauer, Hilfekärtchen, Abbrüche, häufigste falsche Antwort und Feedback zeigt, gefiltert nach Klasse, Zeitraum (ein Tag, seit dem letzten Export, das ganze Schuljahr) und Version des Schüler-Dashboards, etwa einer einzelnen Teststunde. Nach dem Export wird nichts gelöscht. Auffällig markiert ist eine Aufgabe, die mindestens drei verschiedene Schüler bearbeitet haben und die viel länger dauert oder viel öfter falsch ist als die übrigen ihres Lernziels und Niveaus. Jede häufige falsche Antwort trägt die bekannte Fehlvorstellung aus dem Pool oder „unbekannt“; eine unbekannte, gehäufte Antwort kann auf einen Fehler in der Aufgabe zeigen. Sie wird beim Öffnen aus den Speicherständen berechnet und erst beim Export als Datei abgelegt, ohne Namen und Schülercodes.
_Avoid_: Statistik, Aufgabenstatistik, Analyse (allein)

**Feedbackfrage**:
Eine kurze Frage an den Schüler mit zwei Antworten, etwa zum Design oder dazu, ob die gerade gelöste Aufgabe zu schwer war. Sie kommt nach dem Ergebnis einer Aufgabe, nie mitten in einer Aufgabe, im Rückblick oder im Einstiegscheck, muss beantwortet werden und bringt keine Münzen. Ob und nach wie vielen Aufgaben sie kommt, stellt der Administrator je Klasse ein. Die Fragen kommen reihum; mit welcher ein Schüler beginnt, hängt von seinem Code ab, damit in einer Stunde alle Fragen vorkommen. Die Antworten sieht nur der Administrator, ohne Namen.
_Avoid_: Umfrage, Bewertung, Rückmeldung (das ist die Antwort des Dashboards auf eine Aufgabe)

**Zweites Fenster**:
Ein weiteres Fenster oder ein weiterer Tab im selben Browser, in dem sich derselbe Schüler anmeldet, während er schon angemeldet ist. Es wird gesperrt und speichert nicht, damit nicht zwei Fenster gleichzeitig in seinen Speicherstand schreiben; im Betriebsprotokoll steht es als Problem.
_Avoid_: Doppelanmeldung (das ist der Doppelklick beim Anmelden, den das Dashboard einfach ignoriert)

**Aufgabentester**:
Die Unterseite im Administrator-Dashboard unter Aufgaben, in der der Administrator jede Aufgabe einmal so sieht und bedient, wie ein Schüler sie sieht, mit Lösung, typischen Fehlern und Aufgabenkennung daneben. Er hakt sie als kontrolliert ab, meldet einen Fehler oder überspringt sie.
_Avoid_: Aufgabenprüfung, Testmodus

**Kontrolliert**:
Eine Aufgabe, die der Administrator im Aufgabentester von Hand durchgesehen und bestätigt hat. Das Häkchen gilt für genau diesen Inhalt: Ändern sich Text, Lösung, Hilfen oder Bild, ist die Aufgabe wieder nicht kontrolliert. Schüler bekommen kontrollierte und nicht kontrollierte Aufgaben gleichermaßen; nur der Administrator und die Aufgabenübersicht zeigen den Zustand.
_Avoid_: geprüft (Prüfen ist das Auswerten einer Antwort), freigegeben

**Kontrollliste**:
Die Datei, die der Administrator aus dem Aufgabentester exportiert: alle kontrollierten Aufgaben mit ihrer Aufgabenkennung. Sie wird in den Aufgabenpool übernommen, damit das Häkchen auch die nächste Version überdauert.

**Namensliste**:
Die Zuordnung von Schülercodes zu echten Namen, Teil der Klassendaten.
_Avoid_: Klassenliste (für die Datei)

**Entfernen** (eines Schülers):
Der Schüler verschwindet aus der Namensliste, sein Speicherstand bleibt liegen; das lässt sich rückgängig machen. Lehrkraft und Administrator dürfen das.
_Avoid_: Löschen (für diesen Schritt)

**Löschen** (eines Schülers):
Speicherstand und seine Backups werden endgültig gelöscht, etwa bei Schulwechsel. Nur der Administrator darf das.
_Avoid_: Entfernen (für diesen Schritt)

**Klasse auflösen**:
Die Klasse verschwindet aus dem Schulverzeichnis, ihre Ordner bleiben. Erst danach kann der Administrator die Daten der Klasse endgültig löschen.
_Avoid_: Klasse löschen (für den ersten Schritt)

**Nutzungsstatistik**:
Zahlen zum Betrieb im Administrator-Dashboard, über alle Klassen und je Klasse: Starts, Versionen, Browser, technische Probleme, aktive Schüler, Alter des letzten Backups. Sie enthält keine Namen und keinen Lernstand; Lernstände sieht man im Lehrer-Dashboard.
_Avoid_: Statistik (allein), Auswertung

## Entwicklungsphasen

**Alpha**:
Die Phase bis 0.110 (Dezember 2026), in der Mathekingdom aufgebaut und nur in einzelnen Teststunden genutzt wurde. Sie endete, als die Aufgaben aller Klassenstufen 5 bis 10 vorlagen.
_Avoid_: Prototyp, Pilot

**Beta**:
Die Phase ab 0.110 bis zum Ende des ersten Halbjahrs 2026/27, in der die Klassen der Lehrkraft regelmäßig mit Mathekingdom arbeiten, während weiter neue Funktionen und Aufgaben dazukommen. Dabei darf kein Speicherstand verloren gehen oder unbrauchbar werden, und in die Klassen kommt nur ein Stand, der die Abnahme im Schulnetz bestanden hat.
_Avoid_: Testphase, Funktionsstopp (den gibt es in der Beta nicht)

**Freigabe**:
Der Stand, den die Mathe-Fachschaft der eigenen Schule nach einer persönlichen Einführung durch den Entwickler selbst einrichten und nutzen kann; ein Handbuch gehört nicht dazu. Er trägt die Versionsnummer 1.0. Bedingungen: Lehrer-Dashboard überarbeitet, Fehler und Hindernisse aus dem Schüler-Audit der Klassen 8 bis 10 behoben, Abnahme im Schulnetz bestanden, Datenschutzkonzept von der Schulleitung abgenommen, Lizenz festgelegt, automatische Prüfung grün.
_Avoid_: Release, Launch, Veröffentlichung

**Abnahme im Schulnetz**:
Die Erprobung einer Version im echten Schulnetz nach fester Liste (Administrator einrichten, Lehrer- und Schülerstart, Tag ohne Internet, gleichzeitiges Speichern vieler Schüler, Startdatei auf alten Schulrechnern, Schuljahreswechsel mit einer Testklasse). Ein Tag ohne Internet heißt: Das Schulnetz mit den Tauschlaufwerken läuft, nur GitHub ist nicht erreichbar; nachgestellt wird er, indem man GitHub im Browser sperrt, nicht durch Ziehen des Netzwerkkabels (dann meldet Windows ab). Eine bestandene Version trägt in VERSIONEN.md die Zeile „Im Schulnetz erprobt am …“.
_Avoid_: Test, Probelauf

**Automatische Prüfung**:
Die Tests, die GitHub bei jeder Änderung von selbst laufen lässt, bevor sie in den Hauptstand kommt; ihr Ergebnis steht als grüner Haken oder rotes Kreuz am Pull Request.
_Avoid_: CI, Pipeline

## Ergänzungen zum Lehrer-Dashboard

- **Live-Status**: Einschätzung, wie es einem Schüler in der laufenden Stunde geht: Hilferuf, blockiert, lässt nach, beobachten, im Flow, arbeitet, inaktiv, nicht da. Blockiert ist ein Schüler nach mehreren Fehlversuchen in Folge oder wenn er lange an einer Aufgabe sitzt, auch ohne Hilferuf. „Lässt nach“ heißt: Die Quote richtiger Aufgaben ist über zwei Wegstücke hinweg deutlich gesunken; der Schüler selbst bekommt dazu keine Meldung.
- **Akut-Zone**: Die Liste der Schüler, um die sich die Lehrkraft jetzt kümmern sollte: offene Hilferufe zuerst, dann blockierte Schüler. Ersetzt die frühere reine Hilfe-Warteschlange in der Anzeige; die Hilfe-Warteschlange ist ihr erster Teil.
- **Sitzplan**: Anordnung der Schüler im Klassenraum. Gehört zu den Klassendaten.
- **Laufende Stunde**: Die Zeit seit der ersten Aufgabe, die ein Schüler heute abgeschlossen hat, höchstens die letzten 90 Minuten. Einen Stundenplan kennt das Dashboard nicht.
- **Stundenverlauf**: Die zweite Ansicht im Bereich Stunde neben dem Sitzplan: welche Aufgaben die Klasse in der laufenden Stunde auf welcher Niveaustufe abgeschlossen hat, je fünf Minuten und je Schüler.
- **Tempo**: Abgeschlossene Aufgaben je zehn Minuten in der laufenden Stunde, verglichen mit dem Median der Klasse. Es sagt nichts über die Güte, nur über die Menge.
  _Avoid_: Geschwindigkeit, Leistung
- **Zeitleiste**: Die Folge der Aufgaben eines Schülers in der laufenden Stunde, jede mit Niveaustufe und gelöst oder nicht, im Schülerfenster.
- **Hinweis (Lehrersicht)**: Was das Lehrer-Dashboard der Lehrkraft über ein einzelnes Kind mitteilt, damit sie es nach der Stunde in Ruhe entscheidet. Zwei Arten: Braucht Aufmerksamkeit (Brücke, Grundlage zum zweiten Mal, unter dem Ziel geschafft, lässt nach) und Kann mehr (Kapitel fertig, Schnellläufer, Selbsteinschätzung zu niedrig, Sonderauftrag erledigt). Hinweise stehen unter Auswerten › Klasse, im Schülerfenster und auf der Schülerseite, nie im Bereich Stunde, weil die Kinder einzeln arbeiten. Vorschläge für die ganze Klasse gibt es nur unter „Für die nächste Stunde“.
  _Avoid_: Impuls, Mini-Workshop (beides gibt es nicht mehr)
- **Lernbegleiter**: Ein Schüler, der ein Lernziel schon erreicht hat und einem blockierten Mitschüler helfen könnte. Wer vermutlich rät, wird nicht vorgeschlagen. Nur ein Vorschlag an die Lehrkraft.
- **Schnellläufer**: Ein Schüler, der in den letzten sieben Tagen einen Meilenstein im Aktuellen Kapitel gemeistert hat. Wer vermutlich rät, ist kein Schnellläufer. Die Lehrkraft kann sein Zielniveau anheben.
- **Gesperrter Meilenstein**: Ein Meilenstein, den die Lehrkraft für einen Schüler geschlossen hat. Der Schüler sieht sie, kann dort aber keine Aufgaben starten. Gemeistert wird ein Meilenstein nie von Hand, sondern nur über seine Lernziele.
- **Nachricht**: Kurzer Text der Lehrkraft an einen einzelnen Schüler. Der Schüler bestätigt ihn.
- **Anforderungsbereich (AFB)**: Einordnung jeder Aufgabe in I (Reproduzieren), II (Zusammenhänge herstellen) oder III (Verallgemeinern und Reflektieren). Unabhängig von der Niveaustufe.
- **Aufgaben-Audit**: Auswertung je Aufgabe, um unklare oder zu schwere Aufgaben im Aufgabenpool zu finden.
- **Abbruch**: Ein Schüler verlässt eine Aufgabe ohne Ergebnis.
- **Bereich**: Einer der vier Teile des Lehrer-Dashboards, geordnet nach dem Ablauf der Lehrkraft: Stunde (Akut-Zone, Sitzplan oder Stundenverlauf), Auswerten (Klasse samt Hinweisen und einzelne Schüler samt Berichten), Schülervorschau, Verwalten (Schüler und Codes, Kapitel und Tore, Spielregeln, Kapitelstart und Vorausarbeiten). Nach der Klassenwahl und der Wahl des Aktuellen Kapitels erscheint Stunde.
  _Avoid_: Reiter, Tab
- **Leitfrage**: Die eine Frage, die ein Bereich beantwortet. Stunde: Wer braucht mich in dieser Minute? Auswerten: Was plane ich für die nächste Stunde, wen fördere ich, was wiederhole ich mit allen, was gebe ich Eltern mit? Schülervorschau: Was sehen meine Schüler gerade, und stimmt die Aufgabe? Was keiner Leitfrage dient, gehört nach Verwalten oder ist eine ausschaltbare Auswertung.
- **Schülervorschau**: Das Schüler-Dashboard einer Klasse, wie es ein Schüler dieser Klasse sieht (offene Tore, Aktuelles Kapitel, Spielregeln), aber ohne Schülercode und ohne dass etwas gespeichert wird. Die Lehrkraft kann jede Aufgabe direkt anspringen, sieht daneben Lösung, typische Fehler, Aufgabenkennung und wie ihre Klasse die Aufgabe gelöst hat, und macht von dort eine Aufgabenmeldung.
  _Avoid_: Schüleransicht (Ansicht ist die Wahl der Auswertungen), Testmodus, Aufgabentester (das ist die Karte des Administrators)
- **Schülerfenster**: Das kurze Fenster im Bereich Stunde, das sich beim Klick auf einen Namen öffnet: heute in dieser Stunde, Hinweise zu diesem Kind, Nachricht, Sonderauftrag und der Weg zur ganzen Auswertung des Schülers unter Auswerten.
- **Typischer Fehler (Lehrersicht)**: Im Lehrer-Dashboard heißt es überall „typischer Fehler“, auch wo die Fehlvorstellung dahinter gemeint ist.
- **Auswertung**: Eine einzelne Karte mit Zahlen oder Namen im Bereich Auswerten, etwa die Heatmap „Wer steht wo?“ oder das Kompetenzprofil. Sie ist entweder fest (beantwortet die Leitfrage des Bereichs) oder ausschaltbar. Eine Einstellung wie „Meilensteine sperren“ ist keine Auswertung.
  _Avoid_: Statistik, Analyse, Widget
- **Ansicht**: Welche ausschaltbaren Auswertungen eine Lehrkraft eingeschaltet hat. Sie gilt für alle Klassen dieser Lehrkraft und liegt in ihren Lehrerdaten, damit sie an jedem Schulrechner gleich ist. Eine ausgeschaltete Auswertung verschwindet ganz; der Bereich nennt nur, wie viele ausgeblendet sind. Geändert wird sie über „Ansicht anpassen“ oben im Bereich.
  _Avoid_: Einstellungen, Layout, Profil
- **Tafelbild**: Vollbild-Ansicht aus dem Bereich Auswerten, die eine Aufgabe mit den häufigsten falschen Antworten der Klasse am Beamer zeigt, ohne Codes und Namen. Sie wird aus „Für die nächste Stunde“ (An die Tafel), „Diese Aufgaben ansehen“ oder der Aufgabenliste geöffnet.
- **Lernzielstand**: Wie weit ein Schüler bei einem Lernziel ist: nicht begonnen, begonnen, wackelig, unter dem Ziel geschafft, Siegel mit Anlauf, Siegel, gefestigt oder aufzufrischen. Siegel mit Anlauf heißt: Siegel vorhanden, aber von den Aufgaben, die es tragen, waren weniger als zwei im ersten Versuch richtig. Nur die Lehrkraft sieht diese Stufe; für den Schüler ist es ein Siegel wie jedes andere. Gefestigt heißt: Siegel vorhanden und das Lernziel mindestens sieben Tage nach dem Siegel im Rückblick oder im Seitenblick richtig gelöst. Aufzufrischen heißt: Siegel vorhanden, aber im Rückblick falsch gelöst.
- **Lösungsquote**: Der Anteil der Bearbeitungen, die im ersten Versuch richtig waren. Einstiegscheck und Rückblick zählen nicht mit. Daneben steht klein „am Ende richtig“, das auch den zweiten Versuch zählt.
  _Avoid_: Erfolgsquote, Trefferquote
- **Bearbeitung**: Ein Durchgang eines Schülers durch eine Aufgabe, mit einem oder zwei Versuchen. Wer dieselbe Aufgabe dreimal bearbeitet, hat drei Bearbeitungen.
- **Kann mehr**: Filter in „Wer braucht Förderung?“ für Schüler, die sich dreimal in Folge unterschätzt haben oder zwei Meilensteine in Folge auf dem Zielniveau mit mindestens 80 % im ersten Versuch gemeistert haben. Wer gerade an einem Lernziel wackelt, steht nicht darin.
- **Hilfebedarf**: Wie oft ein Schüler bei einem Lernziel Beispiel- oder Lösungsschritt-Kärtchen braucht, und ob das mit der Zeit weniger wird.
- **Versuchsverlauf**: Für die Lehrkraft die letzten Aufgaben eines Schülers mit erstem Versuch, zweitem Versuch, Ergebnis und erkannter Fehlvorstellung. Wackelig heißt begonnen, aber mit vielen Fehlversuchen oder Lösungsschritt-Kärtchen.

