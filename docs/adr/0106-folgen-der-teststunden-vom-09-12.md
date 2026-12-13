# Folgen der Teststunden vom 09.12.2026

In den Teststunden vom 09.12.2026 (6a im Kapitel 6.3 „Körper“, 5d im Kapitel 5.4, Version 0.124) lag die Lösungsquote im ersten Versuch bei 44,6 % statt der bisher beobachteten rund 60 %. Die Auswertung (Bericht im Projektordner `teststunde-2026-12-09`) zeigte drei Ursachen: einzelne Stellen mit sehr niedriger Quote (6.3.3-A2 „Ansichten im Gitter färben“ 21 %, die Heftaufgaben 6.3.2-S2-M-02 und -M-05 0 %), Spaßeingaben ohne Ziffer, die als Fehlversuch zählten, und eine Absinkregel, die bei Zielniveau M auf Silber endet. Nils hat am 13.12.2026 alle Empfehlungen der Fragerunde (F1 bis F8) angenommen.

**Schwellen bleiben, erst neu messen (F5).** Die Schwellen der Führung (hoch 8 von 10, runter 3 von 5, ADR 0041) und der Boden Silber (ADR 0015) bleiben vorerst. Eine schärfere Absinkschwelle hätte die G-Quote nicht verändert, weil G für Ziel M der Boden ist. Zuerst werden Darstellung und Eingabe verbessert; nach der nächsten Teststunde wird entschieden, ob ein Lernziel auch von Silber auf Bronze sinken darf.

**Zahlfelder ohne Ziffer (F4).** Ein Zahlfeld oder eine Zahllücke ohne jede Ziffer wird nicht geprüft, kostet keinen Versuch und zeigt „Gib eine Zahl ein“. Die Regel prüft nur, ob überhaupt eine Ziffer da ist; „4cm“ oder „2 cm“ bleiben echte Antworten. Verworfen: Eingaben ganz auf Ziffern beschränken. Dann ginge die Einheit verloren, die einige Aufgaben erlauben.

**Ansichten (F2, F6).** Jeder Grundriss im Bild („von oben“) trägt einen Pfeil „vorne“ wie der Würfelbau; vorne ist die untere Kante. Auf F und G färbt der Würfelbau die Flächen, die man aus der gefragten Richtung sieht (vorne oder oben, Bildangabe `blick`), und bei „von vorne“ sagt der Tipp „Schau nur von der Pfeilseite“. Auf M und E bleibt das Bild neutral, weil das Erkennen der Richtung dort zum Lernziel gehört.

**Würfelnetz ergänzen (F3).** Fehlt genau ein Quadrat, zeigt die Lösung alle Kästchen, die passen, und nennt ihre Zahl. Die Prüfung war schon richtig (sie erkennt genau die 11 Würfelnetze); missverständlich war nur das eine Beispiel.

**Schrägbild im Heft (F7).** 6.3.2-S2-M-02 und -M-05 fragen nach dem Zeichnen im Heft in drei Lücken: Vorderfläche, Kanten nach hinten, ganzes Schrägbild. Das Zeichnen bleibt Heftaufgabe.

**Export (F1).** Bei Gitteraufgaben bestimmt der Export die Fehlvorstellung mit derselben Prüfung wie das Schüler-Dashboard (`pruefeGitter`). Vorher stand dort immer „unbekannt“, was Verwechslungen von Grund- und Aufriss wie Aufgabenfehler aussehen ließ.

**Betriebsprotokoll (F8).** Der Speicherfehler InvalidStateError trat 24-mal auf und behob sich jedes Mal nach höchstens 20 Sekunden. Behebt sich ein Speicherfehler innerhalb einer Minute, steht nur eine Info mit der Dauer im Protokoll. Dauert er länger oder wird das Fenster vorher geschlossen, steht er wie bisher als Problem da, später gefolgt von „klappt wieder“.
