# Audit aus Lehrersicht umsetzen

Das Audit aus Lehrersicht (Stand 0.78, 01.12.2026) lieferte 354 Befunde aus sechs simulierten Lehrkräften mit je 26 simulierten Kindern, davon 84 fachliche Fehler. Das Lehrer-Dashboard trug als Leitstand („Wer braucht mich gerade?“), zeichnete als Diagnosewerkzeug aber ein zu gutes und stellenweise falsches Bild. Rund die Hälfte der fachlichen Fehler ging auf wenige Rechenregeln zurück. Deshalb setzt die Umsetzung an den Regeln an und nicht an den einzelnen Einträgen. Entschieden in zwei Fragerunden (21 Fragen) am 01.12.2026 und danach als Gesamtbild bestätigt.

**Drei Versionen.** 0.79 Rechenregeln der Auswertung. 0.80 Texte, Zuordnungen und automatische Prüfungen. 0.81 Live-Ansicht und Berichte. Jede Version kommt als eigener Pull Request.

**Nicht gebaut.** Lösung, Lösungsweg und Hilfekärtchen am Platz des Kindes für die Lehrkraft; Lösungsschritte für Aufgaben auf Niveau E; Münzen als Lob durch die Lehrkraft (bleibt Sache des Administrators). Nils hat das ausdrücklich weggelassen.

## 0.79 Rechenregeln

**Lösungsquote.** Die Lösungsquote ist der Anteil der Bearbeitungen, die im ersten Versuch richtig waren. „Am Ende richtig“ (auch im zweiten Versuch) steht klein daneben. Einstiegscheck und Rückblick zählen in beiden Zahlen nicht mit. Das Tafelbild rechnete schon so; jetzt gilt überall dieselbe Regel. Grund: Die alte Quote lag in den simulierten Klassen rund 25 Prozentpunkte über dem ersten Versuch, und ein ratendes Kind stand mit über 60 % da.

**Siegel mit Anlauf.** Die Spielregel fürs Siegel bleibt, wie sie ist: Ein Kind verliert kein Siegel, und schwache Kinder kommen weiter voran. Die Lehrkraft sieht zusätzlich den Lernzielstand „Siegel mit Anlauf“: Siegel vorhanden, aber von den Aufgaben, die das Siegel tragen, waren weniger als zwei im ersten Versuch richtig. Die Heatmap zeigt ihn heller, Kennzahlen und Berichte zählen ihn getrennt. Das Kind sieht davon nichts. Verworfen: das Siegel selbst an den ersten Versuch zu binden, weil das rückwirkend Siegel wegnähme.

**Raten.** Der Live-Status prüft Raten vor „kommt nicht weiter“. Ein Kind, das vermutlich rät, bekommt keine Tempo-Marke, löst keinen Schnellläufer-Impuls aus und wird nicht als Lernbegleiter vorgeschlagen. Tempo wird nur mit Kindern verglichen, die in der Stunde überwiegend auf derselben Niveaustufe arbeiten; gibt es davon weniger als vier, erscheint kein Urteil.

**Mindestzahlen.** Ein Urteil erscheint erst, wenn genug Daten da sind. Ein typischer Fehler gilt als aktiv ab zwei Vorkommen in verschiedenen Aufgaben. Ein Mini-Workshop entsteht nur aus Aufgaben der laufenden Stunde und nie aus dem Einstiegscheck. Kompetenzprofil, Profil der Anforderungsbereiche und der Trend im Hilfebedarf brauchen 6 Bearbeitungen je Wert. Eine Aufgabe wird erst ab 5 Bearbeitungen „zum Prüfen markiert“. Darunter steht „zu wenig Daten“.

**Überwunden.** Eine Fehlvorstellung gilt nur dann als überwunden, wenn das Kind danach drei Aufgaben richtig löst, bei denen genau diese Fehlvorstellung als typischer Fehler hinterlegt ist. Vorher zählte jede Aufgabe desselben Lernziels, auch wenn der Fehler dort gar nicht möglich war.

**Nutzung der Hilfekärtchen.** Die Auswertung „Wirkung der Hilfekärtchen“ heißt „Nutzung der Hilfekärtchen“ und zeigt, wie oft nach einem Kärtchen der nächste Versuch gelingt. Der Vergleich der Quoten mit und ohne Kärtchen entfällt: Kärtchen ziehen vor allem Kinder, die schon feststecken, der Vergleich sagt deshalb nichts über die Wirkung.

**Selbsteinschätzung.** Als Abstieg zählt nur, wenn das Kind selbst eine niedrigere Krone wählt. Aufgaben unter der Wahl, die die Aufgabenführung oder die Lehrkraft schickt (Grundlage, Brücke, Sonderauftrag), zählen nicht. Brücke und Sonderauftrag zählten schon bisher nicht; betroffen waren die Grundlagen-Schleife und das Absinken, das die Aufgabenführung von sich aus vorschlägt. Sobald die erste Krone vergeben ist, entscheidet allein der Vergleich von Wahl und Krone. Der alte Abstiegsmerker in bestehenden Ständen wird nicht mehr gewertet.

**Bezug der Kennzahlen.** „Siegel in der Klasse“ und „wackelige Stellen“ beziehen sich auf das Aktuelle Kapitel; die Zahl fürs Schuljahr steht klein dahinter. „Wackelige Stellen“ nennt ausdrücklich Paare aus Kind und Lernziel. Abstecher zählen nicht als „0 von 26“. „Heute aktiv“ zählt auch Kinder mit geöffneter Aufgabe.

**Förderliste.** „Seit n Minuten keine Eingabe“ erscheint nur im Bereich Jetzt und nur während der Stunde, nicht in „Wer braucht Förderung?“. Neu ist der Filter „Kann mehr“: dreimal in Folge unterschätzt, oder zwei Meilensteine in Folge auf dem Zielniveau gemeistert mit mindestens 80 % im ersten Versuch. Wer gerade an einem Lernziel wackelt, steht nicht darin.

**Kleineres.** „Im Flow“ und „still seit“ richten sich nach der letzten Eingabe an einer Aufgabe, nicht nach dem letzten Speichern. „Kommen hier gerade nicht weiter“ wertet nur die laufende Stunde. „Arbeitet überwiegend unter dem Zielniveau“ zählt Einstiegscheck, Rückblick, Grundlage und Brücke nicht mit. Der automatisch gelegte Tipp nach einem Fehlversuch zählt nicht als gezogenes Kärtchen.

## 0.80 Texte und Zuordnungen

**Katalogtexte.** Die fachlich falschen Hinweise im Fehlvorstellungskatalog werden korrigiert (unter anderem Ganzes und Teil, Maßstab, Rechengesetze, parallel, Durchmesser, Flächeneinheit, Runden).

**Zwei neue Prüfungen in der Testreihe.** Erstens: Die Zahlen eines Lösungsschritts kommen in der Aufgabe oder ihrer Lösung vor. Zweitens: Eine Fehlvorstellung hängt nur an einer Antwort, die sie zeigen kann. Beide laufen über alle Kapitel der drei Klassenstufen; was sie finden, wird behoben. Sie bleiben in der Testreihe und schützen künftige Kapitel.

**Dreisatz für alle.** Der Meilenstein 6.7.6 „Dreisatz“ ist für alle Niveaustufen Pflicht, weil er in Klasse 7 die Kapitel „Proportional und antiproportional“ und „Prozente“ trägt. Die Marke „Pflicht ab M“ bleibt bei 6.3.2, 6.3.3, 7.2.1 und 7.2.5. Das Lehrer-Dashboard sagt dort ehrlich, welche Kinder das Kapitel geschafft haben, ohne diesen Meilenstein zu bearbeiten.

## 0.81 Live-Ansicht und Berichte

**Unter Last.** Ab 1280 Pixeln Breite steht der Sitzplan neben der Akut-Zone. Ab vier Einträgen sind die Akut-Karten einzeilig und klappen auf. Hilferufe zur selben Aufgabe stehen gebündelt. Ein Hilferuf, der länger als 10 Minuten wartet, ist rot hervorgehoben und steht oben. Die Ansicht aktualisiert sich auch, während ein Nachrichten- oder Sonderauftragsfeld offen ist; nur das Feld selbst bleibt stehen.

**Start.** Beim Öffnen einer Klasse erscheint Jetzt, wenn in den letzten 10 Minuten jemand gearbeitet hat oder wenn es an einem Wochentag zwischen 7 und 16 Uhr ist. Sonst Lernstand.

**Tafelbild.** Das Tafelbild zeigt das Bild der Aufgabe.

**Aktuelles Kapitel.** Das Umstellen fragt nach, ob das Tor für alle geöffnet werden soll. Die Lehrkraft kann das Kapitel auch nur anzeigen lassen.

**Vertretung.** Die Notiz zum Kind steht auch im Schülerfenster im Bereich Jetzt. Hinter einem Fragezeichen in der Kopfzeile steht die Seite „Erste Stunde mit dieser Klasse“.

**Elternbericht.** Neben dem Diagnosebericht gibt es einen Elternbericht auf einer Seite: Alltagssprache, ohne Anforderungsbereiche, ohne interne Notiz. Der Diagnosebericht druckt die Notiz nur auf Wunsch. Der Klassenbericht passt auf A4 quer.

**Sonderauftrag.** Die Belohnung gibt es erst, wenn mindestens die Hälfte der Aufgaben richtig ist.
