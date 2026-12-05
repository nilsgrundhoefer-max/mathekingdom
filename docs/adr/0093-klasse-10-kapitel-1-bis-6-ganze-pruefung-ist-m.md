# Klasse 10 Kapitel 1 bis 6 nach der Regel „die ganze Prüfung ist M“

Mit ADR 0092 hat Nils am 04.12.2026 festgelegt: Die ganze Abschlussprüfung zum Realschulabschluss, Teil A1, Teil A2 und Wahlteil B, ist die Definition des M-Niveaus. Was schwerer ist, ist E; was leichter ist, ist G oder F. Die Hilfsmittel sind immer Taschenrechner und Formelsammlung. Die Kapitel 1 bis 6 waren noch nach der Regel aus ADR 0086 gebaut („M = A1 und A2, E = Wahlteil B“). Dieser ADR passt sie an. Die ADRs 0086 bis 0091 bleiben stehen; wo sie eine Aufgabenart „nur auf E“ legen, weil sie aus dem Wahlteil stammt, gilt jetzt dieser ADR.

Der Befund und neun Fragen (Q1 bis Q9) gingen am 04.12.2026 an Nils. Eine Antwort stand beim Bau noch aus; gebaut ist nach den Empfehlungen. Weicht seine Antwort ab, wird nachgezogen.

**Grundsatz (Q1, Q2).** Je Lernziel und Niveau bleiben es 6 Aufgaben. Aufgabenarten des Wahlteils, die bisher nur auf E standen, stehen jetzt auf M; dafür fallen die schwächsten M-Aufgaben weg (zum Beispiel die einschrittige Schattenlänge, Formel zuordnen, der Kredit). E bekommt neue Aufgaben über der Prüfung: ohne Zwischenfragen, rückwärts, mit Parameter, mit exakten Werten oder als Fehlersuche. F und G bleiben unverändert. Am stärksten betroffen sind die Prüfungsaufgaben am Kapitelende (1.7, 3.8, 4.5, 5.7, 6.5): M bekommt die langen Aufgaben mit Teilen a, b, c, E dieselben Archetypen ohne Zwischenfragen oder rückwärts. Geändert sind 58 Aufgaben (23 auf M, 35 auf E).

**Kapitel 1 (Q3).** Sechseck und Seilbahn kommen auf M. Neu auf E: die Fläche des regelmäßigen Sechsecks als exakter Term (A = 3⁄2 · √3 · e²) ohne Taschenrechner. Die Begründungs- und Urteilsaufgaben bleiben auf E.

**Kapitel 2.** Bleibt, weil die Prüfung Potenzen nur in Teil A1 abfragt.

**Kapitel 3 (Q4).** Pyramide im Kegel (Heftaufgabe), Burgturm und Kegel aus Kreisausschnitt kommen auf M. Neu auf E: Tipi rückwärts aus dem Mantel (Heftaufgabe), Unterschied der Mäntel von Kegel und eingeschriebener Pyramide ohne Zwischenfragen, Neigung des Burgturmdachs aus dem Volumen. Tipi, Goldwürfel und Formel zuordnen fallen auf M weg.

**Kapitel 4 (Q5).** Mittlerer jährlicher Zuwachs und Bankvergleich mit Bonus kommen auf M. Neu auf E: der Zinssatz, bei dem ein Angebot ohne Bonus mit einem Angebot mit Bonus gleichzieht (mit ⁿ√). Das Urteil zur Inflation wandert von M auf E, der Kredit fällt weg.

**Kapitel 5 (Q6).** Die offene Aufgabe „Gib eine Parabel an, die …“ steht ab M: in 5.6 B1 auf M und E, in B2 auf M „schneidet die Gerade nicht“, auf E „berührt die Gerade“. In 5.7 kommen „Halbiert die Gerade das Dreieck?“, der Froschsprung, das Aufstellen von y = ax² + c (Brücke) und die lange Aufgabe mit y = x² + bx + c auf M. Neu auf E: Dreiecksfläche ohne Zwischenfragen, Steigung der Geraden, die das Dreieck halbiert, q aus einer Dreiecksfläche (Heftaufgabe), Abstand ohne Zwischenfragen, Brücke rückwärts. Berührpunkt, Parameter und y = a(x − d)² + e bleiben E. Die Schreibweise bx + c bleibt auf 5.6 und 5.7 beschränkt.

**Kapitel 6 (Q7).** „Gewinn“ steht im Gewinnplan ab M wie in der Prüfung; F und G behalten „Auszahlung“ (`tools/pruefe-zufall10.mjs`). Rubbellos, Würfelspiel mit „fair?“, Kreisel mit Gewinn und die Tombola (Heftaufgabe) kommen auf M. Neu auf E, alle rückwärts: der Gewinn, mit dem das Rubbellos fair ist; der Gewinn bei einem Würfelereignis für ein faires Spiel; der Gewinn am Kreisel, bei dem dem Veranstalter ein Betrag bleibt; der Tombolapreis, bei dem der Klasse ein Betrag bleibt.

**Band (Q8).** In ganz Klasse 10 heißen die Bänder wie in Kapitel 7 „Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt.“ und „Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung.“ In den Kapiteln 1 bis 6 folgt das Band dem Feld `taschenrechner`; ein Feld `hilfsmittel` gibt es dort nicht. Der Merkzettel bleibt in den Kapiteln 1 bis 6 auch neben Aufgaben ohne Hilfsmittel sichtbar, denn es sind Lernkapitel; ausgeblendet ist er nur in Teil A1 von Kapitel 7. Die Entscheidung trifft `aufgabenband` in `src/schueler/app.js`.

**Lieferung (Q9).** Ein Pull Request, Version 0.110. Jahresplan und Glossar (Gewinnplan, offene Aufgabe, Hilfsmittel-Band) sind angepasst. Heftaufgaben wandern mit ihrem Archetyp; es bleibt je eine auf M und E.

**Kapitel 7.** Es holt seine Aufgaben über feste Plätze aus den Erzeugern der Kapitel 1 bis 6 (ADR 0092). Wo eine Aufgabe ihren Platz gewechselt hat, zeigt `tools/aufgaben/10-7-fit.mjs` jetzt auf den neuen Platz; mehrere Wahlteil-Aufgaben, die Kapitel 7 bisher von E auf M geholt hat, kommen jetzt direkt von M. Weil sich die Schablonen geändert haben, zieht Kapitel 7 an vielen Stellen neue Zahlen; Aufbau, Hilfsmittel und Heftaufgaben bleiben gleich.

**Geprüft.** `npm run pool` und die Tests der Klasse 10 laufen durch. Die Browsertests der Kapitel 1 bis 6 prüfen zusätzlich den Text des Bands.
