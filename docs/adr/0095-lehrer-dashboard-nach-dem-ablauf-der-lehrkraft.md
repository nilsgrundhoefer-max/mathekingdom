# Lehrer-Dashboard nach dem Ablauf der Lehrkraft

Bis 0.110 waren die Bereiche des Lehrer-Dashboards nach der Art der Daten geordnet: Jetzt, Lernstand, Aufgaben, Klasse. „Klasse“ war ein Sammelbecken aus Codes, zehn Einstellungskarten (etwa fünf Bildschirmhöhen), Berichten und Backup. Zu einem Kind gab es zwei Wege mit verschiedenem Inhalt (Fenster aus „Jetzt“, Seite im Lernstand), zum Verbergen zwei Mechanismen (Aufklappen und „Ansicht anpassen“), und Einstellungen lagen verstreut: Kapitel, Spiele und Spielpause in der Kopfleiste, Hoftitel unter Schüler, Meilensteine in zwei Karten. Das Lehrer-Audit (ADR 0067) brauchte für Fehlvorstellung und Tafelbild bis zu 9 Klicks.

Nils hat am 05.12.2026 festgelegt (Grilling in drei Runden, Skizze als Design-Canvas abgenommen): Das Dashboard folgt dem Ablauf der Lehrkraft. Anmelden, Klasse wählen, Aktuelles Kapitel festlegen, die Stunde überwachen oder die Klasse verwalten, einzelne Kinder und die Klasse auswerten oder Aufgaben melden, Berichte für Eltern oder sich selbst ausgeben.

**Bereiche.** Vier Bereiche: Stunde, Auswerten, Schülervorschau, Verwalten. Einen eigenen Bereich für Berichte gibt es nicht. Berichte zu einem Kind stehen bei diesem Kind (Schülerfenster und Seite unter Auswerten), Berichte zur ganzen Klasse als Knopfleiste „Ausdrucken“ unter Auswerten (Klassenbericht, alle Elternberichte auf einmal, Rohdaten als Excel). Der alte Bereich Aufgaben bringt in der Stunde keinen Nutzen und wird durch die Schülervorschau ersetzt.

**Klasse und Kapitel als eigene Schritte.** Die Klassenwahl zeigt Karten mit Aktuellem Kapitel, Schülerzahl und „zuletzt geöffnet“. Danach kommt immer die Kapitelwahl mit Kapitelkarten (Tor offen oder zu, Anteil der Siegel), das bisherige Kapitel ist vorgewählt. Ein Kapitel mit geschlossenem Tor wird mit „Tor öffnen und weiter“ für alle geöffnet; „Nur ansehen“ zeigt es im Dashboard, ohne das Tor zu öffnen. Ohne Namensliste geht es direkt nach Verwalten. Die Rückfrage in der Kopfleiste (0.81) entfällt.

**Feste Leisten.** Kopfleiste mit Klasse, Kapitel („ändern“), „Spielpause jetzt“ und der Erste-Stunde-Hilfe, darunter die Bereiche; beide bleiben beim Rollen stehen. Die Versionsanzeige steht im Fuß und verdeckt nichts mehr.

**Stunde ohne Rollen.** Drei Spalten: Akut-Zone, Klassenraum, Impulse. Bei 1366 × 768, 26 Kindern und bis zu 6 Rufen passt alles auf einen Bildschirm; nur Akut-Zone und Impulse rollen in sich. Die Kacheln sind kleiner, die Aufgabenzahl steht kurz als „heute 14“. Solange noch niemand arbeitet, zeigt die Karte „Vor der Stunde“ Aktuelles Kapitel, offene Tore, Spiele und den Weg zu Codes und PINs. Das Schülerfenster ist eine Leiste rechts, der Sitzplan bleibt daneben sichtbar. Es zeigt nur noch die Stunde (Aufgabe, Zeitleiste, Nachricht, Sonderauftrag, Berichte); „Ganze Auswertung“ führt zur Seite des Kindes unter Auswerten.

**Verwalten mit Seitenliste.** Fünf Seiten: Schüler und Codes; Kapitel und Tore (Tore und beide Meilenstein-Teile in einer Karte); Spielregeln (Spiele, Bestenliste, Hoftitel, Belohnung, Rast und Ton, Expedition, Hoftitel der Klasse); Prüfungen (Vorausarbeiten, Sicherheitsangabe, Einstiegscheck); Backup und Protokoll (nur ohne Schulverzeichnis).

**Weniger Text, kein Aufklappen.** Jede Einstellung hat einen Satz; der Rest steht hinter einem ⓘ. Karten klappen nicht mehr auf und zu. Was ein Bereich zeigt, steht offen da; Auswertungen blendet man nur über „Ansicht anpassen“ ein und aus.

**Aussehen.** Ruhig und sachlich in Dunkelblau und Gold, eine Breite für alle Bereiche (bis 1600 px).

**Lieferung.** Drei Versionen mit je einem Pull Request: 0.111 Gerüst, Klassenwahl, Kapitelwahl, Stunde, Verwalten; danach die Schülervorschau (echtes Schüler-Dashboard als neutraler Probeschüler mit den Einstellungen der Klasse, nichts wird gespeichert, am Rand Lösung, typische Fehler, Kennung und „Aufgabe melden“); danach Auswerten und Berichte. Am Ende werden die Klickwege des Lehrer-Audits neu gemessen. In 0.111 steht der alte Bereich Aufgaben noch als Übergang.

**Verworfen.** Eine Ansicht „als bestimmtes Kind“ in der Schülervorschau (Q18: nur neutraler Probeschüler). Ein eigener Bereich Berichte. Das Kapitel nur über die Kopfleiste zu wählen (Q13: eigener Schritt nach der Klassenwahl, weil die Kinder am Aktuellen Kapitel sehen, wo es weitergeht).
