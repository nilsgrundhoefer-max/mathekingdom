<!-- Quelle: von der Lehrkraft am 04.12.2026 im Auftrag zu Klasse 10 Kapitel 7 geliefert (ADR 0092). Der Text bricht am Ende mitten in der Prompt-Vorlage ab; so kam er an. Unverändert abgelegt. -->

# Blueprint: Realschulabschluss Mathematik Baden-Württemberg (Analyse 1990–2024)

**Zweck dieses Dokuments:** Single Source of Truth für die Generierung neuer, prüfungsrealistischer Mathematik-Abschlussprüfungsaufgaben (M-Niveau, Baden-Württemberg) auf Basis der Originalprüfungen von `walterbauer.net` (Jahrgänge 1990–2024, Schwerpunkt 2008–2024).

---

## 1. Prüfungsarchitektur & Historisches Mapping (Alt → Neu)

### 1.1 Entwicklung der Prüfungsformate in BW
| Zeitraum | Struktur | Aufgabenanzahl | Punkteverteilung | Besonderheiten |
| :--- | :--- | :--- | :--- | :--- |
| **1990–1995** | 6 Themenblöcke (`1a–6c`) | 6 Aufgaben à 3 Teile | variabel | Altes Format inkl. Sinussatz/Kosinussatz, viel Variablenrechnung |
| **1996–2001** | Pflicht (`P1–P8`) + Wahl (`W1–W3`) | 8 Pflicht + 2 von 3 Wahl | 17 P + 16 P = **33 P** | Keine Stochastik |
| **2002–2007** | Pflicht (`P1–P8`) + Wahl (`W1–W4`) | 8 Pflicht + 2 von 4 Wahl | 17 P + 16 P = **33 P** | 4. Wahlaufgabe eingeführt |
| **2008–2020** | Pflicht (`P1–P8`) + Wahl (`W1–W4`) | 8 Pflicht + 2 von 4 Wahl (je a/b) | 30 P + 20 P = **50 P** | **Einführung Stochastik & Boxplots**; direkt kompatibel zu heutigem A2 & B |
| **2021–2023** | **A1** (ohne HM) + **A2** (mit HM) + **B** (Wahl) | A1: 7–8, A2: 6, B: 2 von 4 (je a/b) | 10 P + 20 P + 20 P = **50 P** | Neu: hilfsmittelfreier Teil A1 (inkl. Muster/Folgen, Potenzen) |
| **Ab 2024** | **A1** (ohne HM) + **A2** (mit HM) + **B** (Wahl) | A1: 7 (mit Teilaufgaben), A2: 6, B: 2 von 3 (je a/b) | 10 P + 20 P + 20 P = **50 P** | Wahlteil B auf **3 Aufgabenpaare** (B1–B3) gestrafft |

### 1.2 Direktes Mapping: Alt (2008–2020) → Neu (ab 2021)
Für die Erstellung neuer Prüfungen nach aktuellem Format lassen sich Aufgaben aus 2008–2020 wie folgt übersetzen:

| Altes Format (2008–2020) | Entsprechung im aktuellen Format (ab 2021) | Anpassungshinweis für neue Aufgaben |
| :--- | :--- | :--- |
| **P1 & P2** (2× Trigonometrie/Planimetrie, je 4–4,5 P) | **A2/1** (3,5–4 P) + **A1**-Kurzaufgabe (1–1,5 P) | Früher zwei Rechenaufgaben, heute eine kompakte A2/1-Aufgabe plus Verständnisaufgabe in A1 |
| **P3** (Stereometrie/Körper, 3,5–4,5 P) | **A2/2** (3,5–4 P) + **A1**-Kurzaufgabe (1–1,5 P) | Rechenaufgabe bleibt A2/2; einfache Volumen-/Netz-Idee wandert in A1 |
| **P4 / P5 / P6** (Gleichung oder LGS, 3–3,5 P) | **A2/3 oder A2/5** (3 P) | 1:1 übernehmbar (Bruchgleichung, quadratische Gleichung oder LGS) |
| **P5 / P6** (Parabel & Gerade, 3,5–4 P) | **A2/3 oder A2/4** (3,5–5,5 P) | 1:1 übernehmbar (Wertetabelle, Graph, Schnittpunkte, Zuordnung) |
| **P4 / P7** (Wahrscheinlichkeit, 3,5–4 P) | **A2/4 oder A2/5** (3 P) + **A1/2 bzw. A1/3** (1–1,5 P) | 2-stufiges Zufallsexperiment bleibt in A2; vereinfachter Baum/Würfel/Glücksrad in A1 |
| **P4 / P8** (Boxplots & Daten, 3,5–4 P) | **A1/4 oder A1/6** (1–2 P) | Boxplot ist heute fast ausschließlich im hilfsmittelfreien Teil A1 (Zuordnung, Fehler finden, Zentralwert-Änderung) |
| **P6 / P7 / P8** (Zins, Prozent, Diagramme, 3–3,5 P) | **A2/6** (3 P) + **A1/7** (1,5 P) | Mehrjährige Prognose/Zinseszins/Diagramm bleibt A2/6; einfache Prozent-/Rabatt-/Diagrammfrage in A1 |
| **W1a** (Ebene Geometrie/Trig., 5,5–6 P) | **B1a** (5 P) | Nahezu 1:1 übernehmbar (Umfang, Fläche, Winkel, Abstand in zusammengesetzten Figuren) |
| **W1b** (Geometrie *ohne gerundete Werte* / Variable $e$, 4–4,5 P) | *(seit 2021 kaum noch in B1b)* → ersetzt durch **Parabel/Funktionen + Behauptung** | Historisch sehr typisch (2008–2020), heute nur noch vereinzelt als schwieriger AFB-III-Transfer nutzbar |
| **W2a** (Regelmäßige n-eckige Pyramide / Kegel / Mantel, 5–5,5 P) | **B2b** (5 P) | 1:1 übernehmbar (oft Kegel/Kreissektor/Zylindermantel → 5-, 6- oder 8-seitige Pyramide) |
| **W2b** (Zusammengesetzte Körper / Schnitte / Netze, 4,5–5 P) | **B2b** oder **B4b** (5 P) | 1:1 übernehmbar (Achsenschnitt, Parallelschnitt, Streckenzug auf Körpern, Oberflächendifferenz) |
| **W3a & W3b** (Parabeln, Geraden, Flächen, 4,5–5,5 P) | **B1b, B2a, B4a** (je 5 P) | 1:1 übernehmbar (zwei Parabeln, Geraden, Dreiecks-/Rechtecksflächen, Extremwert oder Behauptungsprüfung) |
| **W4a** (Glücksspiel & Erwartungswert, 5,5–6 P) | **B3a** (5 P) | **Konstantester Archetyp seit 2008!** 1:1 übernehmbar |
| **W4b** (Sachkontext Parabel $y = ax^2 + c$, 4–4,5 P) | **B3b** (5 P) | **Zweitkonstantester Archetyp seit 2011!** 1:1 übernehmbar |
| *(Nicht vorhanden vor 2021)* | **A1: Muster/Folgen & Potenzen** (je 1–2 P) | Zwingend neu für A1 zu generieren (Kärtchen-/Plättchenmuster + Formelauswahl, Zehnerpotenzen) |

---

## 2. Themen-Matrix & Frequenzanalyse (2008–2024)

Auswertung von `gliederung.html` (17 Jahrgänge im 50-Punkte-System):

| Themenbereich | Häufigkeit (2008–2024) | Typische Position (2008–2020) | Typische Position (ab 2021) |
| :--- | :--- | :--- | :--- |
| **Trigonometrie / Ebene Geometrie** | 17 / 17 (100 %) | `P1`, `P2`, `W1a`, `W1b` | `A1/1 oder A1/5`, `A2/1`, `B1a` |
| **Funktionen & Parabeln (innermathematisch)** | 17 / 17 (100 %) | `P5/P6`, `W3a`, `W3b` | `A1/4`, `A2/3–5`, `B1b`, `B2a`, `B4a` |
| **Funktionen & Parabeln (Sachkontext)** | 14 / 17 (~82 %, ab 2011 jedes Jahr!) | `W4b` | `B3b` |
| **Wahrscheinlichkeit & Erwartungswert** | 17 / 17 (100 %) | `P4/P6/P7`, `W4a` | `A1/2–3`, `A2/4–5`, `B3a` |
| **Statistik / Boxplots / Daten** | ~15 / 17 (~88 %) | `P4/P8` | `A1/4`, `A1/6` |
| **Prozent, Zinseszins, Diagramme** | 16 / 17 (~94 %) | `P4/P6/P7/P8` | `A1/7`, `A2/6` |
| **Körper (Pyramiden, Kegel, Zylinder, Prismen, zusammengesetzt)** | 17 / 17 (100 %) | `P3`, `W2a`, `W2b` | `A1/1–3`, `A2/2`, `B2b`, `B4b` |
| **Gleichungen (Bruch-, quadratische) ODER LGS** | 17 / 17 (100 %, alternierend) | `P4/P5/P6` | `A2/3` oder `A2/5` |
| **Reihen, Folgen, Muster & Terme** | 4 / 4 ab 2021 (100 % im neuen Format) | *(nicht geprüft)* | `A1/4`, `A1/6`, `A1/8` |
| **Ohne gerundete Werte / mit Variablen** | 13 / 13 (2008–2020), danach fast 0 | `W1b`, teils `W2b` | *(ab 2021 praktisch entfallen)* |

*Hinweis zu Gleichungen vs. LGS:* In der Pflichtaufgabe wechseln sich **Bruch-/quadratische Gleichung** (z. B. 2013, 2014, 2016, 2017, 2018, 2020, 2022, 2024) und **Lineares Gleichungssystem (LGS)** (z. B. 2008, 2012, 2015, 2019, 2023) fast regelmäßig ab.

---

## 3. Detaillierte Aufgaben-Archetypen (Katalog aus 2008–2024)

### TEIL A1 – Pflichtteil ohne Hilfsmittel (10 Punkte, 7–8 Aufgaben)
*Regeln: Kein Taschenrechner, keine Formelsammlung! Saubere Kopfrechenzahlen (kleine ganze Zahlen, Brüche, Standardwinkel, 10 %-Schritte). Hoher Anteil an AFB I & II (Begründen, Zuordnen, Ankreuzen).*

1. **Basis-Stereometrie / Raumvorstellung (1–1,5 P)**
   * *2024 A1/1:* Quader und quadratische Pyramide sind volumengleich → Höhe der Pyramide berechnen.
   * *2023 A1/3:* Streckenzug auf Dreiecksprisma → passendes Netz ankreuzen.
   * *2022 A1/2a–b:* Volumen einer quadratischen Pyramide berechnen; Wasser in quadratisches Prisma umfüllen → Füllhöhe bestimmen.
2. **Basis-Trigonometrie / Geometrie-Verständnis (1–1,5 P)**
   * *2024 A1/5:* Vorzeichen von Sinuswerten (positiv/negativ) ankreuzen.
   * *2023 A1/1:* Fehlende Punkte und Winkel in einer Figur so beschriften, dass trigonometrische Aussagen zutreffen.
   * *2022 A1/1a–c:* Drei kurze Gleichungen (z. B. Trigonometrie/Pythagoras/Winkel) vervollständigen.
3. **Basis-Wahrscheinlichkeit (1–1,5 P)**
   * *2024 A1/2:* Urne mit 20 Kugeln (r, g, b), 2× ziehen ohne Zurücklegen → 2 Lücken im Baumdiagramm ergänzen.
   * *2023 A1/2a–b:* Zwei Würfel gleichzeitig, Augensumme → $P(\text{ungerade})$ und $P(< 4)$.
   * *2022 A1/3a–b:* Glücksrad (4 gleich große Felder), 2× drehen → $P(\text{zweimal weiß})$, $P(\text{grau und schwarz})$.
4. **Potenzen, Terme & Zahlverständnis (1–1,5 P)**
   * *2024 A1/3:* Vier Terme in Zehnerpotenzschreibweise vergleichen → größten Term ohne Zehnerpotenz angeben.
   * *2023 A1/5:* Fehlende Zahl in einer Gleichung/Term einsetzen.
   * *2022 A1/5:* Potenz-/Zehnerpotenzterm berechnen → passendes Zahlwort ankreuzen (1 Million / 10 Millionen / 1 Milliarde).
5. **Muster, Folgen & Termaufstellung (1–2 P)**
   * *2024 A1/4a–b / 2023 A1/8a–b / 2022 A1/6a–b:* Erste 3–4 gelegte Kärtchen-/Plättchenmuster → (a) Anzahl für das 6., 7. oder 8. Muster berechnen/begründen; (b) aus 4 vorgegebenen Formeln die 1–2 richtigen (äquivalenten) Formeln für Stelle $n$ ankreuzen.
6. **Boxplots & Daten-Begründung (1–2 P)**
   * *2024 A1/6a–b:* (a) Fehler in einem gezeichneten Boxplot anhand einer Rangliste beschreiben; (b) zwei neue Extremwerte (unterhalb $x_{\min}$ und oberhalb $x_{\max}$) kommen hinzu → Behauptung prüfen, ob der Zentralwert gleich bleibt.
   * *2023 A1/6 / 2022 A1/4:* Rangliste dem passenden Boxplot zuordnen und mithilfe von Kennwerten (Minimum, Maximum, Median, Quartile) begründen.
   * *Historische Vorläufer (damals 3,5–4 P in P4/P8):* 2020 P8 (Hotlines, Strichliste ergänzen), 2019 P8 (Ausbildungsvergütung, 4 neue Werte → Veränderung des Boxplots begründen), 2018 P8 (Schlagball, 2 Schüler aus Wertung nehmen → Zentralwert-Behauptung), 2017 P8 (Klassenarbeit, fehlende Säulen ergänzen), 2016 P4 (Schuhpreise, Boxplot & Rangliste ergänzen), 2015 P8 (Minigolf), 2013 P8 (Online-Zeiten).
7. **Prozentrechnung & Diagramme im Kopf (1,5 P)**
   * *2024 A1/7a–b:* 400 Personen, Diagramm ablesen (% Bahn); 40 % der Autofahrer sind Frauen, davon 15 % E-Auto → Anzahl berechnen.
   * *2023 A1/7:* Tabelle (80 Jugendliche, Freizeitsport) einem von drei Diagrammen zuordnen + begründen.
   * *2022 A1/7:* Sportschuhe 120 €, erst −30 %, dann −20 % → Behauptung „nur noch die Hälfte“ widerlegen.
8. **Parabel-Verständnis ohne GTR (1 P, optional statt 2. Trigonometrie)**
   * *2023 A1/4:* Drei Parabelgleichungen gegeben → welche schneidet die x-Achse zweimal? Begründen.

---

### TEIL A2 – Pflichtteil mit Hilfsmitteln (20 Punkte, 6 Aufgaben)
*Entspricht direkt den alten Aufgaben `P1–P8` (2008–2020), gestrafft auf 6 Aufgaben à 3–5,5 Punkte.*

#### A2/1 (Alt: P1 & P2) – Trigonometrie & Planimetrie (3,5–4 P)
* **Grundmuster:** Verschachtelte Standardfiguren (Rechteck, Quadrat, Trapez, rechtwinkliges/gleichschenkliges Dreieck) mit eingezeichneten Hilfsstrecken oder Teilüberdeckungen.
* **Gesucht:** Umfang oder Flächeninhalt einer Teilfigur, Streckenlänge oder Winkel.
* **Benötigte Werkzeuge:** $\sin, \cos, \tan$ im rechtwinkligen Dreieck, Satz des Pythagoras, Winkelsumme, Wechsel-/Stufenwinkel, Eigenschaften gleichschenkliger Dreiecke.
* **Original-Referenzen:** 2024 A2/1 (Rechteck → Umfang), 2023 A2/1 (rechtwinkliges Dreieck mit zwei gleichschenkligen Teildreiecken → Umfang & Fläche), 2022 A2/1 (rechtwinkliges Dreieck → Umfang Teildreieck), 2021 A2/1 (Dreieck & Quadrat überlappend), 2020 P1 (Streckenzug im Quadrat → Winkel), 2019 P1/P2 (Rechteck/Dreieck → Umfang), 2018 P1/P2 (Rechteck → Trapezfläche; gleichschenkliges+rechtwinkliges Dreieck), 2017 P1/P2, 2016 P1/P2, 2015 P1/P2, 2013 P1/P2.

#### A2/2 (Alt: P3) – Stereometrie / Körperberechnung (3,5–4 P)
* **Typ A – Einzelkörper / Besondere Pyramide:** Regelmäßige 5-seitige Pyramide (2024 A2/2: Volumen über Manteldreieck), Quadratische Pyramide + Zylinder mit gleicher Mantelfläche (2016 P3, 2013 P3).
* **Typ B – Zusammengesetzte Körper & Schnitte:** Quadratisches Prisma + Pyramide halbiert durch Parallelschnitt → Schnittfläche berechnen (2023 A2/2); Halbzylinder + Pyramide → Oberfläche (2017 P3); Kegel + Halbzylinder (2020 P3); Würfel + zwei Pyramiden → Oberfläche & Spitzenabstand (2019 P3).
* **Typ C – Umfüllen & Umschmelzen:** 1000 Wachskugeln einschmelzen → Anzahl gegossener Pyramiden (2022 A2/2; analog 2014 P3); Wasser aus Prisma in Kegel+Zylinder → Füllhöhe (2018 P3); halbvoller Kegel in Pyramide → „Läuft das Wasser über?“ (2015 P3).

#### A2/3 bzw. A2/5 (Alt: P4/P5/P6) – Gleichung oder LGS (3–3,5 P)
* **Typ A – Bruchgleichung / Quadratische Gleichung:** Definitionsmenge $\mathbb{D}$ bestimmen (bei Bruchgleichungen, z. B. 2018 P5, 2016 P5), auf Hauptnenner bringen, binomische Formeln auflösen, über $p$-$q$-Formel oder Mitternachtsformel lösen, Lösungen gegen $\mathbb{D}$ prüfen (`2024 A2/5`, `2022 A2/3`, `2020 P4`, `2017 P6`, `2013 P4`).
* **Typ B – Lineares Gleichungssystem (2×2):** Erst Klammern/Brüche auflösen und ordnen, dann Additions-/Einsetzungs-/Gleichsetzungsverfahren (`2023 A2/3`, `2019 P5`, `2015 P6`, `2008 P6`).

#### A2/3 bzw. A2/4 (Alt: P5/P6) – Parabeln & Geraden (3,5–5,5 P)
* **Standard-Bausteine (2–3 kombiniert):**
  1. Aus Schaubild oder unvollständiger Wertetabelle Gleichung einer verschobenen Normalparabel $p$ bestimmen (z. B. 2023 A2/4, 2022 A2/4, 2018 P6, 2015 P5).
  2. Drei Funktionsgleichungen drei Graphen zuordnen + Parameter $e$ bestimmen (2024 A2/3, 2019 P6).
  3. Gerade $g$ durch Scheitelpunkt $S$ und einen weiteren Punkt (oder $y$-Achsenabschnitt + Steigung) bestimmen.
  4. Schnittpunkte $A, B$ (bzw. zweiten Schnittpunkt $Q$) von Parabel und Gerade berechnen (2023 A2/4, 2022 A2/4, 2017 P5, 2016 P6).

#### A2/4 bzw. A2/5 (Alt: P4/P6/P7/P8) – Wahrscheinlichkeit (3–4 P)
* **Grundmuster:** Zweistufiges Zufallsexperiment **ohne Zurücklegen** („gleichzeitig ziehen“ / „nacheinander ohne Zurücklegen“) oder **mit Zurücklegen** (Kreisel, Würfel, Glücksrad).
* **Typische Settings:** Lose beim Schulfest (2022 A2/5: 12 Fußbälle, 8 Basketbälle, 80 Nieten), zwei Kreisel mit Symbolen & Farben (2023 A2/5), Gummibärchen mit unvollständigem Baumdiagramm (2018 P7), zwei Würfel/Augensumme + Behauptung (2017 P4), Buchstabenkärtchen für ein Wort (2016 P7), Kugeln + „doppelte/halbe Anzahl → bleibt Wahrscheinlichkeit gleich?“-Behauptung (2015 P4, 2013 P7), Umweltplaketten (2012 P4).
* **Typische Ereignisse:** „genau ein …“, „höchstens ein …“, „mindestens ein …“, „zwei gleiche …“, „A und B“ (beide Reihenfolgen!).

#### A2/6 (Alt: P4/P6/P7/P8) – Sachrechnen: Prozent, Zinseszins & Diagramme (3–3,5 P)
* **Sehr stabiles 3-Schritte-Muster (seit 2015 fast immer Diagramm + Wachstum):**
  1. **Prozentuale Veränderung** zwischen zwei Jahren aus Balken-/Säulen-/Liniendiagramm berechnen (2023 A2/6 Onlinewerbung, 2022 A2/6 Pakete, 2018 P4 Wasserverbrauch, 2016 P8 Weltbevölkerung, 2015 P7 Aktie).
  2. **Verminderter/erhöhter Grundwert** (rückwärts rechnen, z. B. Vorjahreswert bei +9,5 %, 2023 A2/6) ODER **Anteil vom Anteil** aus Kreis-/Balkendiagramm (2022 A2/6 DHL-Anteil, 2017 P7 Reisen, 2018 P4 Körperpflege).
  3. **Exponentielles Wachstum / Zinseszins / Prognose** über 2–5 Jahre ($K_n = K_0 \cdot q^n$) bzw. jährlichen durchschnittlichen Zinssatz $p$ berechnen (2023 A2/6, 2022 A2/6, 2018 P4, 2016 P8, 2015 P7) ODER klassischer Bankenvergleich mit gestaffelten Zinssätzen & Bonus (2013 P6, 2011 P6, 2009 P6, 2008 P7).

---

### TEIL B – Wahlteil mit Hilfsmitteln (20 Punkte; 2 von 3 bzw. 4 Aufgabenpaaren, je a = 5 P, b = 5 P)
*Alt: `W1a–W4b` (je Paar 10 P, Verteilung 5,5/4,5 oder 5/5 oder 6/4). Neu: `B1a–B3b` (bzw. bis 2023 `B4b`), immer exakt 5 P pro Teilaufgabe.*

#### Archetyp B-Geo: Komplexe Ebene Geometrie / Trigonometrie (`B1a` / Alt: `W1a`, teils `B4b`)
* **Setting:** Zusammengesetzte/überlappende ebene Figuren: Drachenviereck im Rechteck (2024 B1a), gleichschenkliges Dreieck & rechtwinkliges Trapez (2023 B1a), zwei gleichschenklige Dreiecke im Quadrat (2022 B1a), regelmäßiges Sechseck + gleichschenkliges Dreieck (2022 B4b), allgemeines Dreieck mit Innenstrecke (2018 W1a), zwei Parallelen mit einbeschriebenem Viereck (2016 W1a), Trapez/Dreieck (2015 W1a, 2013 W1a).
* **Anforderung (AFB II–III):** Mehrstufige Rechenkette (3–5 Teilschritte), Hilfslinien selbst erkennen (Höhen, Lot für Abstand Punkt–Strecke), Winkel + Umfang oder Flächeninhalt. Optional am Ende: Behauptung prüfen („Fläche ist dreimal so groß…“, 2022 B4b).
* *Historischer Zusatz-Archetyp (`W1b` 2008–2020):* Beweis/Formelherleitung **ohne gerundete Werte** mit Parameter $e$ (z. B. gleichseitiges Dreieck/Sechseck mit $\frac{\sqrt{3}}{2}$, 45°-Winkel mit $\sqrt{2}$, 2018 W1b, 2017 W1b, 2013 W1b) oder Papierfaltung (2016 W1b, 2015 W1b).

#### Archetyp B-Funk: Innermathematische Parabeln, Geraden & Flächen (`B1b`, `B2a`, `B4a` / Alt: `W3a`, `W3b`)
* **Standard-Konstruktion (immer 4–5 verkettete Teilschritte):**
  1. Funktionsgleichungen von 1–2 Parabeln ($p_1, p_2$: verschobene Normalparabel oder $y = ax^2 + c$) aus Scheitelpunkt, Nullstellen, Schaubild oder Wertetabelle bestimmen.
  2. Geradengleichung $g$ (durch Scheitelpunkte, Schnittpunkte, oder parallel/senkrecht zu einer anderen Geraden) bestimmen.
  3. Schnittpunkte, Abstand zweier Punkte ($d = \sqrt{\Delta x^2 + \Delta y^2}$, z. B. 2024 B1b) oder Nachweis „kein Schnittpunkt“ (Diskriminante $< 0$, z. B. 2023 B2a, 2015 W3a, 2013 W3a).
  4. **Geometrie im Koordinatensystem:** Flächeninhalt eines Dreiecks (aus Nullstellen/Schnittpunkten/Scheitelpunkten, z. B. 2024 B2a, 2023 B1b, 2023 B4a, 2022 B4a, 2017 W3b, 2015 W3b, 2013 W3b) oder Rechtecks (2018 W3b).
  5. **Typischer AFB-III-Abschluss (sehr häufig!):**
     * **Person behauptet:** „Gerade halbiert den Flächeninhalt des Dreiecks“ (2023 B1b, 2017 W3b, 2013 W3b) / „Dreieck ist rechtwinklig“ (2022 B1b, 2016 W3b) / „Alle drei schneiden sich in einem Punkt“ (2024 B1b).
     * **Offene Konstruktion:** „Geben Sie eine weitere Parabel/Gerade an, die keinen Schnittpunkt mit $p_1$ und $p_2$ hat“ (2023 B2a, 2022 B2a, 2013 W3a).
     * **Extremwertaufgabe:** „Punkt $P$ wandert auf Parabel → wann wird Dreiecksfläche maximal?“ (2022 B4a, 2015 W3b).

#### Archetyp B-Stereo: Komplexe Stereometrie (`B2b`, teils `B4b` / Alt: `W2a`, `W2b`)
* **Typ 1 – Regelmäßige $n$-eckige Pyramide / Prisma ($n = 5, 6, 8$):**
  * Herausgearbeitet aus Kegel (2023 B2b: Mantelflächendifferenz; 2018 W2a: Volumen 8-seitige Pyramide).
  * Aus abgerolltem Zylindermantel oder Kreissektor gefertigt (2017 W2a, 2016 W2a, 2015 W2a).
  * Zusammengesetzt: Fünfecksprisma + fünfseitige Pyramide (2022 B2b: Oberfläche).
  * Streckenzug auf 8-seitigem Prisma (2023 B4b: Höhe aus Streckenzuglänge).
* **Typ 2 – Achsenschnitt / Parallelschnitt / Körpervergleich:**
  * Halbkugel + Kegel vs. quadratische Pyramide → Differenz der Oberflächeninhalte (2024 B2b).
  * Zylinder vs. Doppelkegel (quadratische Achsenschnitte) → prozentualer Oberflächenunterschied (2013 W2b).
* **Typ 3 – Netze, Schnitte & Teilflächen in Körpern:**
  * Netz einer Pyramide aus quadratischem Blatt Papier oder DIN-A4-Blatt (2020 W2b, 2018 W2b).
  * Eingeschriebenes Trapez / abgeschnittene Spitze / Schnittdreieck in Pyramide (2017 W2b, 2016 W2b, 2013 W2a).

#### Archetyp B-Stoch: Glücksspiel & Erwartungswert (`B3a` / Alt: `W4a`)
* **Unverändertes 3-Stufen-Rezept (2008–2024):**
  * **Setting:** Schulfest / Wohltätigkeitsveranstaltung / Klasse 10a mit 2-stufigem Zufallsgerät:
    * *Ohne Zurücklegen:* Angelspiel (2024 B3a), Kugeln (2022 B3a), Spielkarten (2015 W4a).
    * *Mit Zurücklegen:* Rubbellos mit 2 Streifen → zweistellige Zahl (2023 B3a), 2 Glücksräder (2020 W4a, 2016 W4a), 2 Walzen (2018 W4a), 1 Glücksrad mit Mittelpunktswinkeln (2017 W4a), 2 besondere Spielwürfelnetze (2013 W4a, 2019 W4a).
  * **Teilaufgabe 1 (AFB I–II):** Wahrscheinlichkeit eines Einzel- oder Gegenereignisses berechnen (z. B. „zweimal Muschel“, „Zahl > 60“, „gleichfarbig“, „höchstens einmal Symbol X“).
  * **Teilaufgabe 2 (AFB II):** Erwartungswert $E$ anhand eines Gewinnplans (Einsatz + 2–3 Gewinnstufen + „sonstige: kein Gewinn“) berechnen und ggf. deuten (für Spieler vs. Betreiber).
  * **Teilaufgabe 3 (AFB III – genau eine dieser Varianten):**
    * *Fairness herstellen:* „Wie hoch muss der Gewinn für Ereignis X sein, damit das Spiel fair ist ($E = 0$)?“ (2024 B3a, 2020 W4a, 2017 W4a).
    * *Gewinnziel / Einsatz ändern:* „Betreiber will Gewinn verdoppeln“ (2022 B3a) oder „Einsatz erhöhen → Behauptung prüfen“ (2018 W4a, 2015 W4a).
    * *Zufallsgerät modifizieren:* „Eine Ziffer/Symbol auf einem Rad/Streifen/Würfel ersetzen → vorteilhaft für die Klasse/Veranstalter? Begründen durch Rechnung“ (2023 B3a, 2016 W4a, 2013 W4a).

#### Archetyp B-Mod: Parabel-Modellierung im Sachkontext (`B3b` / Alt: `W4b`)
* **Unverändertes 3-Stufen-Rezept (2011–2024):**
  * **Form:** Fast immer Scheitelpunkt auf der $y$-Achse $y = a x^2 + c$ (vereinzelt verschoben $y = a(x-d)^2 + e$).
  * **Typische Kontexte:**
    * *Architektur & Brücken:* Tennishalle mit Fenstervorschlägen (2024 B3b), Tiny House mit Tür & Vordach (2022 B3b), Lupu-Brücke (2017 W4b), Hängebrücke mit 8 Stahlseilen (2014 W4b), Lanxess-Arena Bogen (2013 W4b).
    * *Sport & Natur (Wurf-/Sprungparabeln):* Froschsprung über Schilfrohr (2023 B3b), Volleyball-Aufschlag über Netz (2020 W4b), Golfball über Baum auf erhöhte Ebene (2018 W4b), Basketballwurf über Abwehrspieler in Korb (2016 W4b), Kugelstoßen Vergleich zweier Werfer (2015 W4b).
  * **Teilaufgabe 1 (AFB II):** Geeignetes Koordinatensystem wählen und eine mögliche Funktionsgleichung $y = ax^2 + c$ aufstellen.
  * **Teilaufgabe 2 (AFB II):** Funktionswert an gegebener Stelle $x$ berechnen (z. B. Überflughöhe über Hindernis, Höhe eines Fensters/Seils) ODER Stelle $x$ zu gegebener Höhe $y$ bestimmen (Spannweite, Auftreffpunkt, Vordachlänge).
  * **Teilaufgabe 3 (AFB II–III):** Vergleich zweier Vorschläge (Flächenvergleich 2024 B3b), zweites Objekt/zweiter Sportler mit vorgegebener Parabelgleichung vergleichen (2023 B3b, 2015 W4b) oder konkrete Ja/Nein-Entscheidungsfrage („Trifft er?“, „Berührt der Abwehrspieler?“, 2016 W4b).

---

## 4. Didaktische Qualitätskriterien & AFB-Steuerung (BW-Standard)

Damit neu generierte Aufgaben nicht nach „Lehrbuch-Übung“, sondern nach echter BW-Abschlussprüfung klingen:
* **Sprachstil:** Siezen („Berechnen Sie…“, „Begründen Sie Ihre Entscheidung…“, „Überprüfen Sie diese Behauptung…“). Keine verspielten Einleitungen, sachlich-kompakte Formulierung.
* **AFB-Verteilung:** Ca. 30 % AFB I (Reproduktion, Standardverfahren), 50 % AFB II (Reorganisation, mehrstufige Verknüpfungen), 20 % AFB III (Transfer, Begründung, Behauptungsprüfung mit fiktiven Schülernamen wie *Milo, Julius, Robin, Liam, Tom, Selina, Merle, Alex*).
* **Realistische Rundungen & Einheiten:** Längen/Winkel in A2 & B meist auf 1 Dezimalstelle gegeben (z. B. $8{,}3\,\text{cm}$, $38{,}0\,\text{cm}$, $62{,}5^\circ$), in Parabel-Sachaufgaben realitätsnahe Größen; in A1 ausschließlich glatte Kopfrechenzahlen.
* **Schnittstellen & Skizzen:** Zu jeder Geometrie-, Körper-, Diagramm- und Sachparabel-Aufgabe gehört eine explizite **Skizzen-/Datenbeschreibung** (bzw. ASCII-/SVG-/TikZ-Spezifikation), da in BW-Prüfungen entscheidende Angaben oft in der Zeichnung oder Tabelle stehen.

---

## 5. Prompt-Vorlage für den Aufgaben-Generator-Thread

Kopiere das folgende Template zusammen mit diesem Dokument in deinen neuen Thread:

> **Rolle:** Du bist Fachautor für die zentrale Realschulabschlussprüfung Mathematik in Baden-Württemberg (M-Niveau, aktuelles Format ab 2024: A1 ohne Hilfsmittel 10 P, A2 mit Hilfsmitteln 20 P, B Wahlteil 3 Aufgabenpaare à 10 P, 2 zu bearbeiten).
>
> **Grundlage:** Halte dich strikt an die Struktur, Punkteverteilung, Operatoren, Archetypen und das Niveau im beigefügten Blueprint (`realschulabschluss_bw_mathe_blueprint_v2.md`).
>
> **Qualitätsregeln:**
> 1. Keine 1:1-Kopien aus den genannten Originaljahren – entwickle frische, realitätsnahe Kontexte und neue Zahlenwerte.
> 2. Rechne jede Aufgabe intern vollständig durch, bevor du sie ausgibst, und prüfe auf Lösbarkeit (z. B. keine negativen Diskriminanten, wenn Schnittpunkte gefordert sind; Dreiecksungleichung & Sinuswerte $\le 1$ einhalten; in A1 garantiert kopfrechentauglich!).
> 3. Liefere zu jeder Aufgabe: Beschreibung der nötigen Skizze/Tabelle/Diagrammdaten,
