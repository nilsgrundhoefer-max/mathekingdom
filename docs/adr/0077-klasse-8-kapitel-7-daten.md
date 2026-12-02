# Klasse 8 Kapitel 7 „Daten“

Klasse 8 bekommt ihr siebtes und letztes Kapitel. Grundlage sind das Inhaltsverzeichnis und das Kompetenzraster von Schnittpunkt Mathematik 8 und eine Fragerunde mit Nils am 02.12.2026 (Fragen 1 bis 14), beantwortet mit „alle wie empfohlen“ als Freigabe zum Bau. Kleinere Entscheidungen beim Bau stehen unten.

**Lernziele.** 7.1 D1 eine Erhebung planen und Daten in einer Häufigkeitstabelle erfassen, auch in Klassen, D2 Kenngrößen bestimmen, auch den Modalwert, und die passende Kenngröße wählen. 7.X1 S1 Daten aus Diagrammen ablesen und beschreiben, auch aus Liniendiagrammen. 7.2 V1 Diagramme vergleichen und das passende Diagramm wählen, V2 irreführende Diagramme erkennen und beurteilen. 7.3 Q1 Rangliste und Zentralwert, Q2 unteres und oberes Quartil und Quartilsabstand. 7.4 B1 Kenngrößen aus Boxplots ablesen und Boxplots vergleichen, B2 einen Boxplot zeichnen. Das sind 9 Lernziele mit 216 Aufgaben. 7.2 bis 7.4 tragen im Buch ein Sternchen und sind Pflicht ab M. Der Abstecher zur Tabellenkalkulation entfällt.

**Diagramm statt Schaubild, Kenngröße statt Kennwert.** Das Buch sagt „Schaubild“ und „Kennwert“. In der App ist „Schaubild“ seit Klasse 6 Kapitel 7 das Bild einer Zuordnung und seit Klasse 8 Kapitel 3 das Bild einer Funktion, und Klasse 5 und 6 sagen „Diagramm“ und „Kenngröße“. Dabei bleibt es. Verworfen wurde, dem Buch zu folgen: Dasselbe Wort hätte dann in einer Klassenstufe zwei Bedeutungen. Die Lerneinheiten heißen deshalb „Diagramme beschreiben“ und „Diagramme vergleichen und beurteilen“.

**Quartile.** Die Rangliste wird in eine untere und eine obere Hälfte geteilt. Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte. Das untere Quartil ist der Zentralwert der unteren Hälfte, das obere der der oberen. Verworfen wurden die Regel, den Zentralwert zu beiden Hälften zu zählen, und die Regel über Platznummern (n : 4): Die erste führt bei kleinen Reihen zu anderen Werten als das Buch, die zweite verlangt eine Fallunterscheidung, die auf F und G nicht trägt. Der Quartilsabstand steht ab M.

**Staffel.** F arbeitet immer an einem Bild, einer Tabelle oder an Kärtchen, mit ganzen Zahlen und höchstens 9 Werten; Zentralwert und Quartile fallen dort immer auf einen Wert der Liste. G nimmt den Modalwert, bis zu 15 Werte und gerade Anzahlen. M bringt Klassen, den Quartilsabstand, Zehntel, gerundete Mittelwerte und bis zu 20 Werte. E hat Ausreißer, Rückwärtsaufgaben, Häufigkeitstabellen als Quelle für Quartile, Begründungen und bis zu 30 Werte. Es gibt keinen Taschenrechner.

**Boxplot zeichnen.** Neues Format `boxplot`: Das Kind wählt einen der fünf Teile (Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum) und tippt auf einen Teilstrich der Skala. Stehen alle fünf Striche, erscheinen Box und Antennen. Erkannt werden vertauschte Quartile, der mitgezählte Zentralwert und Quartile aus der ungeordneten Liste. Verworfen wurde freies Zeichnen am Bildschirm: Es lässt sich nicht sicher auswerten und prüft dasselbe. Ganze Boxplots mit eigener Skala zeichnet das Kind im Heft.

**Bilder.** Neu sind das Liniendiagramm, der Boxplot (auch zwei übereinander an einer Skala), die Rangliste als Kärtchenreihe mit Platznummern, Mitte und Klammern für die Hälften, das Symbolbild (zwei Symbole, das größere doppelt so breit und doppelt so hoch) und das Bildpaar (zwei Diagramme untereinander). Säulendiagramme können mit Absicht bei einem Wert über 0 beginnen oder eine ungleiche Teilung tragen; das gibt es nur im Lernziel V2. Bilder stehen auch auf M und E, wo sie zur Aufgabe passen (Nils, 02.12.2026): in S1, V1, V2, B1 und B2 auf jeder Stufe.

**Heftband.** 14 Aufgaben tragen das Heftband, nur auf M und E: D1, S1 und Q2 je eine auf M und E, V2 und B2 je zwei auf M und E. Eingetippt wird ein Wert, der aus der Zeichnung oder der Rangliste im Heft folgt.

**Fehlvorstellungen.** Neu sind elf: `quartil-zentralwert-mitgezaehlt`, `quartil-unsortiert`, `quartile-vertauscht`, `quartilsabstand-spannweite`, `boxplot-laenge-anzahl` (langes Stück heißt viele Werte), `boxplot-strich-mittelwert`, `modalwert-haeufigkeit` (nennt die Anzahl statt des Werts), `klasse-grenze`, `bildsymbol-flaeche`, `diagramm-unpassend` und `skala-nicht-beachtet`. Die übrigen kommen aus Klasse 5 Kapitel 1 und Klasse 6 Kapitel 8.

**Zusammenhänge.** Alltag (Körpergröße, Taschengeld, Handyzeit, Weitsprung, Temperatur, Schulkiosk, Schulweg) und die Burg (Bogenturnier, Lanzenstechen, Ernte, Burgfest, Brunnen).

**Prüfer.** Es gibt keinen neuen Prüfer. `tools/pruefe-daten.mjs` aus Klasse 6 Kapitel 8 gilt jetzt auch für 8.7 und rechnet unabhängig vom Erzeuger nach: jede Kenngröße samt Modalwert und Quartilen, jede Häufigkeit und Klasse aus der Urliste, die fünf Werte jedes Boxplots, jeden aus einem Diagramm abgelesenen Wert, Verlauf und Anstieg im Liniendiagramm, den Achsenbeginn und die Teilung. Dazu prüft er die Wörter je Stufe und die Zahl der Werte je Stufe. Die Nachweise stehen in `docs/aufgabenpool-format.md`.

**Beim Bau entschieden.**

- Die Kennungen der Lernziele sind D1, D2, S1, V1, V2, Q1, Q2, B1, B2. In der Fragerunde standen E1, E2 und D1 für die ersten drei; „E“ wäre mit dem Niveau E zu verwechseln.
- Die Striche außen am Boxplot heißen „Antennen“, wie im Buch. Die Kinder in Aufgaben heißen „Jugendliche“.
- Das Wort „Klasse“ steht im Wortspeicher erst ab M und meint dort den Bereich beim Auszählen. Unter M heißt es „8a“ und „8b“ oder „Gruppe Rot“ und „Gruppe Blau“.
- „Hälfte“ und „Antenne“ stehen schon auf F im Wortspeicher, „Viertel“ ab G.
- Eine Reihe mit zwei gleich häufigen Werten hat keinen Modalwert; solche Reihen erzeugt das Kapitel nicht.
- Die Antennen reichen immer bis zum Minimum und zum Maximum. Ausreißer werden im Boxplot nicht als eigene Punkte gezeichnet; auf E wird nur gefragt, wie ein Ausreißer den Boxplot verändert.
- Beim Symbolbild steht die Zahl unter jedem Symbol. Die Täuschung liegt allein in der Fläche.
- Zahlenlisten stehen als Kärtchen, die das Kind beim Zählen anklicken kann, wie in Klasse 6.
- Bei mehr als sieben Temperaturwerten heißen die Zeilen einer Tabelle „Tag 1“, „Tag 2“ und so weiter statt nach Wochentagen.

**Geprüft.** `tests/klasse-8-daten.test.js` und `tests/browser-klasse-8-daten.mjs` (alle 216 Aufgaben im gebauten Dashboard gelöst, bei 1366 und 690 Pixel Fensterbreite; jeder der 14 Boxplots wird über Knöpfe und Skala gesetzt, auch mit dem ersten typischen Fehler). Die Layoutprüfung läuft für alle 216 Aufgaben bei 690 und 560 Pixel Breite ohne Mängel. Von allen 216 Aufgaben gibt es ein Bildschirmfoto; angesehen wurde je Bildart und Eingabeart mindestens eines.
