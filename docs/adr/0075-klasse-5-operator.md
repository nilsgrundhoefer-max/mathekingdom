# Klasse 5: Operator am Satzanfang

ADR 0073 hat die Aufträge in 6.1, 6.2, 7.1 und 7.2 beim Erzeugen in Sätze mit Operator umgeformt. Klasse 5 blieb offen: Die Prüfregel `operatorMaengel` fand dort 1996 von 3000 Aufgaben mit einer Frage oder ohne Operator. Nils hat in der Fragerunde vom 02.12.2026 (Frage 16, „alle wie empfohlen“) beschlossen, Klasse 5 in einer eigenen Version nachzuziehen.

**Umformung beim Erzeugen.** `tools/erzeuge-klasse-5.mjs` ruft `stelleAufgabeUm` aus tools/operator.mjs für alle Aufgaben auf. Die Kennungen bleiben, nur der Wortlaut ändert sich. Findet die Umformung einen Satz, den sie nicht umformen kann, bricht der Erzeuger ab. Die Poolprüfung verlangt den Operator jetzt auch in Klasse 5. Verworfen wurde wieder das Umschreiben von Hand: Es wären fast 2000 Stellen gewesen.

**Neue Regeln in der Umformung.**
- Mehr Verben, an denen eine Frage umgestellt wird, und trennbare Verben: „Wie sieht sie danach aus?“ wird zu „wie sie danach aussieht“.
- Ein Relativsatz oder ein Satz mit „egal“, „ob“, „weil“ bleibt hinten: „Kreuze an, welche Aussage immer gilt, egal wie hoch die Rechnung ist.“
- Ein Zitat, das mit einem Satzzeichen endet, schließt den Satz. So wird aus „Mara sagt: „…“ Wer hat recht?“ ein „Kreuze an, wer recht hat.“
- Ein Überschlag „1537 : 3 ≈ ?“ wird zu „Überschlage 1537 : 3.“
- Wird im Heft gezeichnet, heißt es „Miss, wie lang …“ statt „Berechne, wie lang …“.
- Auf F und G entsteht kein Nebensatz mit „ob“. Aus „Stimmt das Ergebnis?“ wird „Prüfe das Ergebnis.“, aus „Reicht der Platz?“ wird „Prüfe: Der Platz reicht.“
- „ergänzen“ steht in Klasse 5 erst ab G oder M im Wortspeicher. Auf F und G heißt es deshalb „Trage die fehlende Zahl ein.“, „Aussage“ auf F „Prüfe das.“ Das gilt auch für die Kapitel aus ADR 0073.

**Neue Operatoren.** Schätze, Ziehe, Werte (aus), Drehe, Lege, Verdopple, Suche, Spiegle, Nutze und Überlege.

**Sachaufgaben.** Bei einer Sachaufgabe steht der Auftrag in den Teilen a, b, c. Die Prüfung zählt deshalb die Sätze der Teile mit. Der gemeinsame Einleitungstext braucht keinen eigenen Operator.

**Nicht geändert.** Hilfekärtchen und Antworten. Eine Aufgabe in 5.7.4 („Prüfe danach: Ist er größer als eine Heftecke?“) ist im Erzeuger selbst umgeschrieben.
