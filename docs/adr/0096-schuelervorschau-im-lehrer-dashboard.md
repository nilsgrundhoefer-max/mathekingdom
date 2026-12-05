# Schülervorschau im Lehrer-Dashboard

Bis 0.111 hatte das Lehrer-Dashboard einen Bereich „Aufgaben“ mit einer Tabelle aller Aufgaben, Filtern, Gruppen und den eigenen Meldungen. Nils hat am 05.12.2026 festgelegt (Grilling zu ADR 0095, Q4 bis Q6, Q18): In der Stunde bringt dieser Bereich keinen Nutzen. An seine Stelle tritt die Schülervorschau. Sie zeigt der Lehrkraft, was ihre Klasse sieht, ohne dass sie einen Schüler-Account braucht.

**Echtes Schüler-Dashboard.** Die Schülervorschau ist das Schüler-Dashboard selbst, in einem Rahmen wie im Aufgabentester des Administrators (ADR 0031). Es läuft als neutraler Probeschüler mit dem Code `<KLASSE>-PROB` und frischem Speicherstand. Es bekommt die Klassendatei so, wie das Lehrer-Dashboard sie gerade schreiben würde: Aktuelles Kapitel, offene Tore, Meilensteinfreigabe, Spielregeln, und gesperrte Aufgaben aus dem Schulverzeichnis. Nichts wird gespeichert, auch nicht im Klassenordner. Hilferufe sind ausgeblendet.

**Nur ein neutraler Probeschüler (Q18).** Eine Ansicht „als bestimmtes Kind“ gibt es nicht. Das Zielniveau des Probeschülers ist wählbar, damit die Lehrkraft jede Kronenwahl sehen kann.

**Rand.** Rechts neben dem Rahmen steht zur Aufgabe, die gerade dran ist: Kennung, Lernziel und Niveau, Lösung, typische Fehler mit ihrer Fehlvorstellung, die Zahlen der Klasse (bearbeitet, im ersten Versuch richtig, häufigste falsche Antwort) und „Aufgabe melden“. Darunter springt die Lehrkraft über Kapitel, Lernziel und Niveau oder über die Kennung direkt zu einer Aufgabe. Der Rand lässt sich ausblenden. Der Rahmen meldet dem Lehrer-Dashboard die gezeigte Aufgabe; das Lehrer-Dashboard schickt eine Kennung, wenn die Lehrkraft eine Aufgabe anspringt. Der Rand malt sich allein neu, damit der Rahmen nicht neu lädt. Neu geladen wird er nur mit „Neu starten“ oder einem anderen Zielniveau.

**Was aus dem alten Bereich wird.** Die eigenen Meldungen stehen unter der Schülervorschau. Die Tabelle aller Aufgaben mit Sichten, Filtern und Tafelbild steht unter Auswerten als zweite Sicht „Aufgaben der Klasse“ neben „Klasse“; Version 3 ordnet Auswerten neu.

**Verworfen.** Die Vorschau als eigenes Fenster oder neuer Tab: Dann fehlt der Rand, und die Lehrkraft verliert die Klasse aus dem Blick. Der Aufgabentester des Administrators als Vorschau: Er zeigt eine Aufgabe ohne Schlossgarten, Tore und Meilensteine, also nicht, was die Kinder sehen.
