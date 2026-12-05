# Audit aus Schülersicht Klasse 8 bis 10 umsetzen

Das Audit aus Schülersicht der Klassen 8 bis 10 (Stand 0.110, 05.12.2026) lieferte 38 Befunde S001 bis S038: 8 Fehler, 9 Hindernisse, 13 Verbesserungen und 8 Anmerkungen. Fehler und Hindernisse sind nach ADR 0094 Bedingung für die Freigabe 1.0. Nils hat am 05.12.2026 eine Fragerunde (Q1 bis Q14) mit „alle wie empfohlen“ beantwortet. Grundlage ist das Logfile `audit-schuelersicht-8-10/Audit-Logfile-Schuelersicht-8-10.xlsx` im Projektordner.

**Umfang.** Alle 38 Befunde werden bearbeitet; S035, S036 und S038 bleiben bewusst, wie sie sind (siehe unten).

**Drei Versionen.** Jede kommt als eigener Pull Request mit Fotos; die Nummern nimmt sie beim Bau als nächste freie auf main.
1. **Freigabe**: alle Fehler und Hindernisse (S001 bis S017) und der Rahmen der Führung in Klasse 9.
2. **Darstellung**: Umbrüche, Reihenfolge im Aufgabenkopf, Achsenzahlen, Feldbreite, Schreibweisen (S018 bis S027, S031 bis S033).
3. **Führung**: Torzähler, Brückenzähler, Einstiegscheck, „Du bist fertig“, Wiederholung derselben Aufgabe (S028 bis S030, S034, S037).

**Nachweis.** Nach jedem Pull Request läuft die automatische Durchsicht aller Aufgaben erneut. Im Logfile stehen danach in „Entscheidung“ und „Notiz“ die Version und die Prüfung, die den Befund abdeckt; Vorher-nachher-Fotos liegen im Projektordner.

## Freigabe

**Lösungstext bei Lückenaufgaben (S007).** „Die Lösung ist: …“ zeigt die Sätze eines Lückentexts, die eine Lücke enthalten. Die Satztrennung schnitt bisher auch am Geteiltzeichen „ : “ und zeigte so verstümmelte Gleichungen wie „4 = 2,3“. Ein Satz endet jetzt nur an „.“, „!“ oder „?“ mit folgendem Leerzeichen oder Textende, nie an einem Doppelpunkt. Ein Test prüft alle Lückenaufgaben aller Klassen: Der gezeigte Lösungstext enthält jede Lücke mit ihrem Wert und jeden Satz, der eine Lücke trägt, vollständig.

**Bruch als Exponent (S006).** Die Bildschirmtasten der Term-Eingabe bekommen eine Taste „/“. Zusätzlich liest die Eingabe ein „:“ im Exponenten als Bruchstrich, sodass a^(1:9) als a^(1/9) gilt. Der Hinweis unter dem Feld nennt die Tasten, die es wirklich gibt.

**Funktionsbilder (S001, S002, S033).** Fragt eine Aufgabe nach einer Stelle, die man ablesen soll (Nullstelle, Fußpunkt, Scheitel, Schnittpunkt), liegt diese Stelle im sichtbaren Gitter, mit mindestens einer Einheit Rand. Der Achsenbereich richtet sich nach der Lösung; der Aufgabentext bleibt. Ein Test prüft alle Funktionsbilder mit „Lies ab“.

**Tabellen und Beschriftungen (S009 bis S013).** Tabellen bleiben in der Aufgabenkarte; ist eine Tabelle zu breit, wird sie umgebrochen oder schmaler gesetzt, nie abgeschnitten. Beschriftungen in Bildern überdecken sich nicht und verraten die Antwort nicht durch ihre Lage. Der Browsertest der Aufgaben prüft beides bei 1366 × 768, auch für Klasse 5 bis 7.

**Hilfen passen zur Aufgabe (S016, S017).** Hilfekärtchen und Tipp beziehen sich auf das, was die Aufgabe verlangt.

**Einzelfehler (S003 bis S005).** Dezimalkomma statt Punkt, „In einer Kiste“, „1,08 mm³“. Die bestehenden Textprüfungen fangen Punkt-Dezimalzahlen und gemischte Schreibweisen künftig ab.

**Browsertest Klasse 9 Kapitel 8 (S008).** Der Test wird an die heutigen Kennungen angepasst; die App ist dort in Ordnung.

**Führung, wenn das Kind zurückliegt (S014, S015).** Das Aktuelle Kapitel der Klasse geht in der Aufgabenführung immer vor. Hat ein Kind in einem früheren Kapitel noch offene Meilensteine, bleiben diese als Angebot zum Wiederholen sichtbar, führen aber nicht. Der Schlossgarten zeigt immer einen Weg: Gibt es im Aktuellen Kapitel keinen offenen Meilenstein mehr, leuchtet das Kapitel, das die Aufgabenführung sonst wählt, und ist alles gemeistert, verweist die Karte „Hier geht es weiter“ auf Abstecher oder Purpur. Ein Kind sieht also nie einen Schlossgarten ohne leuchtendes Tor und ohne Karte, solange es dort noch etwas zu tun gibt.

## Darstellung

**Umbrüche (S020 bis S022).** Zahl und Einheit, Terme in einer Klammer und „y =“ vor einem Termfeld bleiben zusammen.

**Reihenfolge im Aufgabenkopf (S023, S024, S027).** Zuerst steht der Aufgabentext, dann Daten, Tabellen und Bild, dann der Hinweis zur Worterklärung, zuletzt die Eingabe (auch „Ergebnis aus deinem Heft“).

**Lesbarkeit (S025, S026).** Achsenzahlen in Bildern sind bei 1366 × 768 mindestens 11 Pixel groß. Eingabefelder in Stellenwerttafeln und Zahlenmauern fassen zwei Ziffern gut lesbar.

**Schreibweisen (S018, S019, S031, S032).** Die Körperhöhe heißt in Text und Bild h mit tiefgestelltem K, wie in der Formelsammlung. Liter heißt „l“, nicht „ℓ“. Bei liegend gezeichneten Prismen heißt es nicht „gleich hoch“, sondern die Körperhöhe wird benannt. Die Purpur-Auswahl in 10.5.7 fragt nach dem eigenen Lernziel und nicht mehr fast dasselbe wie 10.5.6.

## Führung

**Sternchen-Kapitel (S014, S015, umgesetzt in 0.115).** Trägt der ganze Weg eines Kapitels die Marke „Pflicht ab“ (`pflicht`, etwa Klasse 8 Kapitel 4, Klasse 9 Kapitel 2, 3 und 5), ist dieser Weg auch für Kinder mit niedrigerem Zielniveau der Weg und kein Abstecher. Das Kind arbeitet mit der Klasse auf seinem eigenen Niveau; Siegel und Kronen gelten wie in jedem anderen Kapitel auf seinem Zielniveau. Bisher fiel die Etappe hier auf frühere Kapitel zurück. Kapitel mit der Marke `ab` (Aufgaben erst ab einer Stufe, etwa Klasse 6 Kapitel 10, ADR 0060) bleiben unter dieser Stufe Abstecher. Findet die Führung gar keinen Meilenstein und gibt es kein Kapitelende-Angebot, führt die Karte „Hier geht es weiter“ ins Aktuelle Kapitel zur Regionskarte.

**Torzähler (S028).** Der Zähler an einem Tor und „geschafft“ widersprechen sich nicht: Er zählt die Meilensteine, die für das Kind gelten.

**Brücke (S029).** Während einer Brücke zeigt die Kopfzeile nur den Zähler der Brücke.

**Vorschlag nach dem Einstiegscheck (S030).** Der Vorschlag geht höchstens bis zum Zielniveau, das die Lehrkraft eingestellt hat. Ein höheres Niveau steht nur als freiwilliges Angebot daneben („Du kannst auch Gold versuchen“).

**Kind ist fertig (S034).** „Du bist fertig“ schlägt dem Kind Abstecher und Purpur-Aufgaben vor. Der Hinweis für die Lehrkraft, wie viele Kinder fertig sind, gehört ins neue Lehrer-Dashboard (Thread „Lehrerdashboard übersichtlich überarbeiten“) und wird dort gebaut.

**Dieselbe Aufgabe am selben Tag (S037).** Die Tagessperre gilt auch in der Brücke: Eine Aufgabe kommt am selben Tag nicht wieder, solange das Lernziel eine andere Aufgabe gleichen Niveaus hat.

## Nicht geändert

**Brücken bis Klasse 5 (S035).** Fachlich passend; die Herkunftsklasse wird nicht angezeigt, wie bisher.

**Bronze-Baumdiagramm (S036).** Die eingetragenen Pfadwerte sind bewusst Führung auf F.

**Speichern (S038).** Positiver Befund, keine Änderung.
