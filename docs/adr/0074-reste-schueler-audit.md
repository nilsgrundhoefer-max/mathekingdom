# Reste aus dem Audit aus Schülersicht

ADR 0057 hat die 213 Befunde des Audits aus Schülersicht in 0.65 bis 0.69 umgesetzt. Einige blieben offen. Nils hat in der Fragerunde vom 02.12.2026 (Frage 15, „alle wie empfohlen“) beschlossen, sie in einer kleinen Version nachzuziehen, alle außer L167.

**Gründe statt nacktem „Stimmt.“.** 52 Urteilsaufgaben hatten als richtige Antwort nur „Stimmt.“, „Stimmt nicht.“ oder „Falsch.“. `tools/begruende.mjs` hängt beim Erzeugen einen kurzen Grund an. Er kommt aus dem Nachweis: die geprüfte Behauptung, die Umformung, die abgelesenen Werte oder die letzte Rechnung. Auf F und G steht der Grund in einer eigenen Zeile. Findet sich kein Grund, bricht der Erzeuger ab. Verworfen wurde, die 52 Aufgaben von Hand zu ergänzen: Neue Aufgaben würden die Lücke wieder öffnen.

**Erster Schritt auf E (L129).** Mehrschrittige E-Aufgaben mit Zahleneingabe bekommen als Lösungsschritt die erste Rechnung aus dem Nachweis, aber nur, wenn alle ihre Zahlen in der Aufgabe stehen. Steht derselbe Schritt bei drei oder mehr Aufgaben, bleibt er weg, weil er sonst zum Abschreiben einlädt. Die Poolprüfung erlaubt den Lösungsschritt jetzt auch auf E.

**Wechselnde Beispiele (L155, L041).** `reihum(liste)` in tools/werkzeug.mjs gibt bei jedem Aufruf mit derselben Liste den nächsten Eintrag zurück. So unterscheiden sich Aufgaben, die vorher nur den Namen tauschten. Ein neuer Test meldet Aufgaben eines Lernziels, die sich nur im Namen unterscheiden. Zu leichte E-Aufgaben in Klasse 5 sind ersetzt (L042).

**Worterklärung unter dem Wort (L164).** Die Erklärung eines Worts erscheint nicht mehr als schwebendes Kästchen, sondern als Zeile direkt unter der Zeile oder Antwort, in der das Wort steht. So verdeckt sie nie die Eingabe.

**Lösung in der Form der Aufgabe (L108, L188, L013).** Eine nicht gekürzte Lösung steht mit ihrer gekürzten Form da („2 2⁄8 = 2 1⁄4“), außer die Aufgabe verlangt die genaue Form. Beim Markieren am Zahlenstrahl steht die Zahl in der Form der Aufgabe, etwa −1 3⁄5. Bei Zeichenaufgaben ohne Achsen heißt es „die Linie im Lösungsbild“ statt „siehe Bild“. Im Zweiersystem zeigt die Lösung die Ziffern und als Lösungsschritt die ganze Kette; eine Ziffer über 1 meldet die Fehlvorstellung `dual-ziffer`.

**Kleinere Punkte.** Sachaufgaben mit fehlender Angabe zeigen Teil b erst nach Teil a, und das Balkenmodell verrät Teil a nicht mehr (L036). Geraden reichen bis an den Bildrand (L040). Beschriftungen im Gradnetz liegen nicht auf dem Nullmeridian (L054). Das Raster bei Ansichten ist auf die Figur zugeschnitten (L086). Bei zusammengesetzten Körpern auf G ist kein Würfel verdeckt (L105). Das Heftband sagt nur noch „Heftaufgabe: Gib danach nur dein Ergebnis ein.“ (L133). Temperaturen stehen in °C statt „Grad“ (L175). Zwölf Aufgabentexte sind unter 40 Wörter gekürzt (L210).

**Nicht umgesetzt.** L167 bleibt wie es ist.
