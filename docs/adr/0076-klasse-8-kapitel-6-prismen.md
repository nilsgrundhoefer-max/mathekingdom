# Klasse 8 Kapitel 6 „Prismen“

Klasse 8 bekommt ihr sechstes Kapitel. Grundlage sind das Inhaltsverzeichnis und das Kompetenzraster von Schnittpunkt Mathematik 8 und eine Fragerunde mit Nils am 02.12.2026 (Fragen 1 bis 14), beantwortet mit „alle wie empfohlen“ als Freigabe zum Bau. Kleinere Entscheidungen beim Bau stehen unten.

**Lernziele.** 6.1 P1 Prismen von anderen Körpern unterscheiden, P2 Eigenschaften erkennen und benennen. 6.2 N1 Netze erkennen und prüfen, N2 Netze vervollständigen und zeichnen. 6.3 O1 Mantel und Oberflächeninhalt berechnen, O2 Sachaufgaben und Rückwärtsaufgaben zum Oberflächeninhalt. 6.X1 K1 zusammengesetzte Körper. 6.4 S1 Schrägbilder lesen und prüfen, S2 Schrägbilder vervollständigen und zeichnen. 6.5 V1 Volumen berechnen, V2 mit der Volumenformel arbeiten. 6.X2 G1 das größte Prisma finden. Das sind 12 Lernziele mit je 24 Aufgaben, zusammen 288.

**Staffel.** F arbeitet immer am Bild, mit Kästchen und ganzen Zahlen, mit Rechteck und rechtwinkligem Dreieck als Grundfläche und ohne Formel mit Buchstaben. G rechnet mit den Formeln und ganzen Zahlen. M nimmt Trapez, Parallelogramm, L-Form und T-Form als Grundfläche, Kommazahlen und verschiedene Einheiten. E rechnet rückwärts, sucht Fehler, begründet und arbeitet mit Variablen.

**Nur gerade Prismen.** Das schiefe Prisma kommt nur in 6.1 auf E als Gegenbeispiel vor. Verworfen wurde, es mitzurechnen: Das Buch und der Bildungsplan bleiben beim geraden Prisma, und der Mantel wäre kein Rechteck mehr.

**Begriffe und Formeln.** Die zwei gleichen Vielecke heißen Grundflächen, auch wenn das Prisma liegt; „Deckfläche“ wird nicht gesagt. Der Abstand der Grundflächen heißt Körperhöhe h_K, damit er nicht mit der Höhe h im Dreieck verwechselt wird. O = 2 · G + M, M = u · h_K, V = G · h_K. Die Formeln stehen ab G, F rechnet in Worten („Grundfläche mal Körperhöhe“).

**Kein Pythagoras.** Schräge Seiten der Grundfläche sind immer gegeben. Der Satz des Pythagoras kommt erst in Klasse 9.

**Zahlen.** Alle Ergebnisse gehen auf, mit höchstens zwei Stellen nach dem Komma. Es gibt keinen Taschenrechner und kein Runden. Liter stehen ab G, umgerechnet wird ab M.

**Netze.** Das Bandnetz legt die Seitenflächen als Streifen nebeneinander, die Grundflächen hängen oben und unten daran. Beim Sternnetz hängen die Seitenflächen rund um eine Grundfläche, die zweite Grundfläche hängt an einer Seitenfläche. In der App ergänzt das Kind ein Netz im Karogitter; frei gezeichnet wird im Heft.

**Schrägbild.** Wie in Klasse 6 Kapitel 3: 1 cm sind zwei Kästchen, 1 cm nach hinten ist eine Kästchendiagonale, verdeckte Kanten sind gestrichelt. Die Grundfläche liegt vorn. In der App tippt das Kind fehlende Ecken oder zieht fehlende Kanten; ganze Schrägbilder zeichnet es im Heft.

**Heftband.** 16 Aufgaben tragen das Heftband: in N2 und S2 je zwei auf G, M und E, in O2 und V2 je eine auf M und E. Eingetippt wird ein Ergebnis, das nur aus der Zeichnung oder der Rechnung im Heft folgt.

**Fehlvorstellungen.** Neu sind acht: `prisma-pyramide`, `prisma-grundflaeche-unten` (hält die Fläche unten für die Grundfläche), `prisma-hoehe-verwechselt` (Höhe im Dreieck statt Körperhöhe), `prisma-grundflaeche-vergessen` (G + M oder nur M), `prisma-mantel-teil` (nur eine Seitenfläche), `prisma-dreieck-halb` („: 2“ vergessen), `prisma-netz-gespiegelt` und `prisma-klebeflaeche`. Die übrigen kommen aus Klasse 6 (Körper, Quader) und aus Klasse 8 Kapitel 2.

**Zusammenhänge.** Alltag (Zelt, Dach, Verpackung, Aquarium, Schwimmbecken, Rampe, Träger) und die Burg (Turm, Mauer, Graben, Trog).

**Bilder.** Der Körper `prisma` nimmt jetzt eine beliebige Grundfläche als Vieleck (`grund`), stehend oder liegend, mit Maßen, Höhen in der Grundfläche und Kästchen in der Grundfläche. Maße an der Grundfläche stehen außen an der Kante. Bei L-Form, T-Form und Haus stehen einzelne Maße innen, weil sie außen eine Kante nach hinten kreuzen würden. Der rechte Winkel wird nur an einer Höhe mit Maß gezeichnet. Bildkarten mit Maßen sind breiter und ihre Zahlen größer, damit drei Prismen mit Maßen nebeneinander lesbar bleiben. Das Netz nimmt beliebige Flächen (`flaechen`) mit Maßen. Kein Maß und kein Eckenname liegt auf einer Kante oder auf einem anderen Maß: Ist der Platz belegt, rückt der Text an der Kante entlang, dann auf ihre andere Seite, zuletzt weiter weg; das Maß einer Höhe bleibt an der Höhe. Hat die Grundfläche eine Einbuchtung (L-Form, T-Form, U-Form) oder ein Dach mit Höhe und trägt das Bild Maße, fehlen die verdeckten Kanten, weil sonst zu viele Linien durch die Maße laufen.

**Prüfer.** `tools/pruefe-prismen8.mjs` rechnet jede Aufgabe unabhängig vom Erzeuger nach: Flächeninhalt und Umfang der Grundfläche aus den Ecken, Mantel, Oberflächeninhalt und Volumen, die Zahl der Ecken, Kanten und Flächen, ob ein Netz sich falten lässt, welche Kanten im Schrägbild verdeckt sind und welche Gitterpunkte das Kind tippen muss. Die Nachweise stehen in `docs/aufgabenpool-format.md`.

**Beim Bau entschieden.**

- Die Version ist 0.93 und der ADR 0076, weil 0.90 bis 0.92 und ADR 0073 bis 0075 inzwischen an andere Arbeiten gingen.
- Zusammengesetzte Körper (6.X1) sind als Prismen mit zusammengesetzter Grundfläche gebaut (Haus, L-Form, T-Form, Quader mit Aussparung oder Loch). Eine gestrichelte Trennlinie in der Grundfläche zeigt die Zerlegung. Verworfen wurde der Quaderbau aus Klasse 6: Er kennt keine schrägen Flächen.
- „Mit Variablen arbeiten“ auf E heißt: den passenden Term wählen und Aussagen beurteilen („Wenn die Körperhöhe sich verdoppelt …“). Terme tippt das Kind hier nicht ein.
- Der Flächeninhalt eines regelmäßigen Sechsecks ist immer gegeben.
- In 6.X2 faltet das Kind in Gedanken: Aus einem Papierstreifen fester Länge entsteht der Mantel, verglichen werden die Volumen. Auf E folgt die Einsicht, dass bei gleichem Umfang das Quadrat unter den Rechtecken die größte Grundfläche hat.
- Bei Auswahlaufgaben mit Begründung ist die richtige Antwort nicht die längste. Die Begründungen wurden dafür gekürzt.

**Geprüft.** `tests/klasse-8-prismen.test.js` und `tests/browser-klasse-8-prismen.mjs` (alle 288 Aufgaben im gebauten Dashboard gelöst, bei 1366 und 690 Pixel Fensterbreite; dabei darf kein Maß ein anderes überdecken und keine Tabelle breiter sein als ihr Platz). Die Layoutprüfung läuft für alle 288 Aufgaben bei 690 und 560 Pixel Breite ohne Mängel. Die Bilder aller 288 Aufgaben wurden angesehen.
