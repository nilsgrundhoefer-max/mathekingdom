# Strecken mit Überstrich ab M auch in Klasse 9

Nils hat am 07.12.2026 gemeldet, dass in der Aufgabe 9.4.1-S1-M-01 („Welche Strecke ist im Dreieck KLM die Hypotenuse?“) die Strecken ohne Strich stehen. Klasse 10 schreibt Strecken ab M schon wie in der Prüfung mit Überstrich (ADR 0086); Klasse 5 bis 9 nutzten ihn nirgends. Entschieden in einer Fragerunde (Q1 bis Q5).

**Umfang.** Die Regel aus Klasse 10 gilt jetzt auch in ganz Klasse 9: Auf M und E steht jede Strecke mit Strich, auf F und G keine. Klasse 7 und 8 bleiben ohne Strich, dort schreibt das Buch meist „Seite AB“. Betroffen sind heute 39 Aufgaben in Kapitel 3 Ähnlichkeit und Kapitel 4 Pythagoras; Kreis und Zylinder/Pyramide sind mitgeprüft, damit künftige Aufgaben dort der Regel folgen.

**Was einen Strich bekommt.** Strecken und Streckenlängen in Auftrag, Antworten, Lücken, Hilfen und Lösungsweg. Keinen Strich bekommen Figurnamen (Dreieck KLM, A′B′C′), Winkel, Punkte, Geraden („die Geraden AC und BD“), der Ähnlichkeitssatz WW und alles im Bild.

**Durchgehender Strich.** Im Text steht nach jedem Zeichen der Strecke U+0305 (A̅B̅, A̅′̅B̅′̅). Die App zeichnet daraus einen einzigen Strich über die ganze Strecke (`mitPeriode`, jetzt auch mit ′). Eine Ausklappliste kann das nicht; deshalb steht dort keine Strecke. Die Zuordnungsaufgabe mit Gleichungen im Dreieck RST hat die Seiten getauscht: Gleichungen links, die Lage des rechten Winkels zur Auswahl.

**Wo der Strich gesetzt wird.** Die Erzeuger schreiben Strecken weiter ohne Strich. `tools/ueberstrich.mjs` setzt ihn am Ende von `tools/erzeuge-klasse-9.mjs`. Die Fachprüfer der Kapitel 3, 4, 6 und 7 rechnen mit dem Text ohne Strich und prüfen die Regel getrennt. Verworfen: den Strich in jedem Erzeuger von Hand setzen. Das wären viele verstreute Stellen, und ein neuer Erzeuger vergäße ihn leicht; die Prüfregel fängt das jetzt ab.
