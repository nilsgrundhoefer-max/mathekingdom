# Aufbau des Aufgabenpools

Pro Klassenstufe gibt es eine Datei `aufgabenpool/klasse-N.json`. Sie enthält den Jahresplan und alle Aufgaben der Klassenstufe und keine personenbezogenen Daten.

## Arbeitsablauf

Die Datei wird nicht von Hand geschrieben, sondern erzeugt:

```
node tools/erzeuge-klasse-5.mjs   # schreibt aufgabenpool/klasse-5.json
node tools/erzeuge-klasse-6.mjs   # schreibt aufgabenpool/klasse-6.json, braucht die Datei der Klasse 5 für die Vorstufe
node tools/pruefe-pool.mjs [Datei] # prüft Aufbau, Abdeckung und rechnet Rechenaufgaben nach (ohne Angabe: Klasse 5)
node tools/uebersicht.mjs [6]     # schreibt build/aufgaben-klasse-5.md oder build/aufgaben-klasse-6.md zur Durchsicht (nicht eingecheckt)
```

`npm run pool` erledigt alles für beide Klassenstufen. Bilderbogen und Layoutprüfung wählen die Datei nach dem Kapitelanfang: `node tools/bilderbogen.mjs 6.1.` und `node tools/pruefe-layout.mjs 6.1.`.

Der Zufall im Erzeuger ist fest geimpft: Gleicher Code ergibt dieselbe Datei. Einzelne Aufgaben korrigiert man deshalb im Erzeuger, nicht in der JSON-Datei. Der Jahresplan steht in `tools/jahresplan-klasse-5.mjs`.

## Oberste Ebene

| Feld | Inhalt |
|---|---|
| `version` | Version des Dateiaufbaus |
| `klassenstufe` | 5 bis 10 |
| `fehlvorstellungen` | Katalog: Kürzel → `beschreibung` (für die Diagnose) `hinweis` (Rückmeldung an den Schüler nach dem ersten falschen Versuch) und `kind` (Satz in einfacher Sprache für den Aha-Moment, ADR 0017) |
| `kompetenzen` | Die fünf prozessbezogenen Kompetenzen: Kürzel → Name (ADR 0017) |
| `kapitel` | Jahresplan: Kapitel → Unterkapitel → Lernziele. Jedes Lernziel trägt `voraussetzungen` (Liste, leer heißt: nur Grundschulstoff). Ein Lernziel mit Aufgaben trägt einen `merkzettel` (ADR 0056) mit `regel` (höchstens zwei Sätze), wahlweise `rechnung` (Liste von Zeilen in fester Zeichenbreite, eine Zeile aus `-` ist ein Rechenstrich) und `beispiel` (Zeilen mit `\n` getrennt). Die Texte stehen in `tools/merkzettel/`. Ein Unterkapitel trägt `heft`, den Hinweis fürs Heft, der nur bei Heftaufgaben erscheint. |
| `grundwoerter` | Liste aus `{ wort, erklaerung, formen? }`: Wörter, die in vielen Aufgaben stehen und zu keinem Meilenstein gehören (ADR 0056, `tools/grundwoerter.mjs`) |
| `aufgaben` | Liste aller Aufgaben |
| `vorstufe` | Nur ab Klasse 6 (ADR 0037): `klassenstufe`, `lernziele` (Kennung und Text) und `aufgaben`. Das sind unveränderte Kopien der Aufgaben der früheren Klassenstufe auf F, G und M zu den Lernzielen, auf die eine Voraussetzung zeigt. Das Schüler-Dashboard nimmt sie nur für Brücken. Die Lernziele tragen ihren `merkzettel`; `woerter` sind die Wortspeicher und Grundwörter der früheren Klassenstufen, jedes Wort einmal (ADR 0056). |

Kennungen: Kapitel `5.3`, Unterkapitel `5.3.3` (Extras `5.2.X1`), Lernziel `5.3.3-S2`, Aufgabe `5.3.3-S2-G-01`.

## Felder jeder Aufgabe

| Feld | Inhalt |
|---|---|
| `id` | Lernziel, Niveaustufe und laufende Nummer |
| `lernziel` | Kennung des Lernziels, das die Aufgabe nachweist |
| `niveau` | `F`, `G`, `M` oder `E` |
| `afb` | Anforderungsbereich `1`, `2` oder `3`. Der Erzeuger setzt ihn nach einer Faustregel je Lernziel und Niveaustufe (Kopfrechnen und schriftliches Rechnen I; Klammern berechnen I, auf E II; geschickt und vorteilhaft rechnen, Gesetze erkennen wie Fachbegriffe; Rechenausdruck aufstellen wie Sachaufgaben; Fachbegriffe, Überschlag, Probe, Rest deuten auf F und G I, auf M und E II; Sachaufgaben II, auf E III). Eine Aufgabe kann davon abweichen. Seit ADR 0015 gilt für alle Lernziele die feste Folge je Niveaustufe: F I, I, I, I, II, I; G I, I, II, I, II, III; M I, II, II, I, II, III; E I, II, II, III, II, III. |
| `kompetenz` | Prozessbezogene Kompetenz nach Bildungsplan 2016: `[haupt]` oder `[haupt, neben]` aus `argumentieren`, `probleme-loesen`, `modellieren`, `symbolisch`, `kommunizieren`. Der Erzeuger setzt sie je Aufgabenmuster (`kompetenzVon` in `tools/werkzeug.mjs`): zuerst nach Lernziel (Fachbegriffe Kommunizieren, Sachaufgaben und Rechenausdruck aufstellen Modellieren), dann „Wer hat recht?“, „Warum“ und Urteile als Argumentieren, Knobel-Nachweise als Probleme lösen. `extra.kompetenz` geht vor. |
| `format` | Aufgabenformat, siehe unten |
| `text` | Aufgabentext |
| `hilfen` | die Hilfekärtchen: auf F und G `tipp`, `beispiel`, `loesungsschritt`, auf M `tipp` und `loesungsschritt`, auf E nur `tipp` (ADR 0015) |
| `nachweis` | Liste der Rechnungen, die zur Lösung führen (`"62 + 15 = 77"`), oder Einträge mit benannter Prüfart (`{ "art": "ziffern", … }`). Der Prüfer rechnet sie unabhängig nach. Fehlt nur bei Aufgaben zu Fachbegriffen und Begründungen in Worten. |
| `bild` | optional: ein schematisches Bild, siehe unten. Auf F Pflicht, wenn die Aufgabe nicht schon Zahlenstrahl, Diagramm oder Rechenraster zeigt. |

## Aufgabenformate

**`zahl`**: Eine natürliche Zahl wird eingegeben. `loesung` ist die Zahl, `einheit` (optional) wird hinter dem Eingabefeld angezeigt und nicht getippt. `typischeFehler` ist eine Liste aus `wert` und `fehlvorstellung`.

**`auswahl`**: `optionen` mit `text`, `richtig` und optional `fehlvorstellung`. Bei `mehrfach: true` müssen genau alle richtigen Optionen angekreuzt werden.

**`luecken`**: Im `text` stehen Lücken als `{{name}}`. `luecken` ordnet jedem Namen `loesung` und `typischeFehler` zu. Alle Lücken müssen stimmen.

**`zuordnen`**: `paare` aus `links` und `rechts`. Das Dashboard mischt die rechte Seite.

**`sachaufgabe`**: Ein gemeinsamer `text` und mehrere `teile`. Jeder Teil ist wie eine `zahl`-Aufgabe aufgebaut. Alle Teile müssen stimmen.

**`zahlenstrahl`**: `strahl` beschreibt den Strahl mit `von`, `bis`, `schritt` (Abstand der Teilstriche) und `beschriftung` (Abstand der beschrifteten Striche). Optional markiert `start` einen Punkt, `spruenge` (Liste aus `von`, `nach`, `text`) zeichnet Bögen und `pfeil` zeigt mit einem Fragezeichen auf eine Stelle. Bei `eingabe: "markieren"` tippt der Schüler auf einen Teilstrich, bei `eingabe: "ablesen"` gibt er die Zahl ein. `loesung` und `typischeFehler` wie bei `zahl`. Die Lösung muss auf einem Teilstrich liegen.

**`diagramm`**: `diagramm` beschreibt ein Säulendiagramm mit `titel`, `einheit`, `max`, `schritt` (Beschriftung der Achse), `hilfslinien` (Abstand feinerer Linien, optional), `werteZeigen` (Werte über den Säulen, sonst muss abgelesen werden) und `saeulen` aus `name` und `wert`. Dazu `teile` wie bei der `sachaufgabe`. Jeder Wert muss auf einer Linie liegen, damit er sich ablesen lässt.

**`tabelle`**: `tabelle` hat einen `kopf` und `zeilen`. Eine Zelle ist ein Text oder eine Lücke `{ "luecke": "name" }`. `luecken` ordnet jedem Namen `loesung` und `typischeFehler` zu, wie beim Format `luecken`. Alle Lücken müssen stimmen. Mit `art: "raster"` wird die Tabelle als Rechenraster gezeichnet (Spalten H, Z, E, ein Feld je Ziffer); `rechnung` nennt dann `zeichen`, `zahlen` und `ergebnis`, und der Prüfer vergleicht die Ziffern der Lücken mit dem Ergebnis.

**`strichliste`** (Kapitel 1, ADR 0029): Das Kind legt eine Strichliste an. `zeilen` aus `name`, `loesung` (Anzahl der Striche am Ende) und optional `start` (so viele Striche stehen schon da und lassen sich nicht wegnehmen). `buendeln` ist auf F und G `"auto"` (das Programm legt den fünften Strich quer) und ab M `"selbst"` (das Kind setzt den Querstrich, ein falsches Bündel ist ein Fehler). Die Antworten stehen meist als `urliste` dabei; dann ist `start` plus Anzahl in der Urliste die Lösung.

**`zeichnen`** (Kapitel 1, ADR 0029): Das Kind zieht Säulen auf die richtige Höhe. `diagramm` wie beim Bild `saeulen`; Säulen mit `offen: true` sind zu zeichnen, ihr `wert` ist die Lösung, `start` (optional) die Höhe zu Beginn. Jeder Wert und jeder Start liegt auf einer Linie (`fein`), mindestens eine Säule muss bewegt werden. Steht eine Tabelle `daten` dabei, muss das Diagramm zu ihr passen.

**`ordnen`** (Kapitel 2, ADR 0030): `karten` liegen gemischt da, `loesung` nennt dieselben Karten in der verlangten Reihenfolge (drei bis sechs). Der Text sagt „Beginne mit der kleinsten“ oder „mit der größten“. Optional `umgekehrt` (Fehlvorstellung, wenn genau falsch herum geordnet wurde), `sonst` (Fehlvorstellung für jede andere falsche Reihenfolge), `links` und `rechts` (Beschriftung der Enden). Der Nachweis `ordnung` mit `richtung` und optional `system` (`roemisch`, `dual`, `wort`) ist Pflicht.

**`zeichen`** (Kapitel 2, ADR 0030): Das Kind tippt eine Zeichenfolge über `tasten`, entweder die sieben römischen Zahlzeichen oder `0` und `1`. `loesung` und die `wert` der `typischeFehler` sind Zeichenfolgen aus diesen Tasten. Der Nachweis `roemisch` oder `dual` zur Lösung ist Pflicht.

**`schaetzen`** (Kapitel 2, ADR 0030, erst ab M): `bild` ist ein `schaetzbild`, `loesung` die wahre Anzahl, `bereich` der Schätzbereich aus kleinstem und größtem richtigen Wert (ein Fünftel darunter und darüber). `typischeFehler` sind Bereiche aus `von`, `bis` und `fehlvorstellung`. Nach der Antwort zeigt das Dashboard immer die wahre Anzahl.

**`gitter`** (Kapitel 5, ADR 0032): Gitterzeichnen. `gitter` beschreibt das Karogitter wie das Bild `gitter`, `eingabe` ist `punkte`, `linie` oder `zellen`. Bei `punkte` und `zellen` ist `loesung` die Liste der Gitterpunkte oder Kästchen (`[x, y]`, ein Kästchen heißt nach seiner linken unteren Ecke); richtig ist genau diese Menge, die Reihenfolge ist gleichgültig. `typischeFehler` sind Listen aus `punkte` und `fehlvorstellung`. Mit `offen: true` verrät die Eingabe nicht, wie viele Punkte gesucht sind, mit `verbinden: true` verbindet das Dashboard die gesetzten Punkte zu einer Figur. Bei `linie` tippt das Kind zwei Punkte, `linie` nennt die Art (`strecke`, `strahl`, `gerade`), und richtig ist jede Linie, die die `bedingung` erfüllt: `strecke` (`a`, `b`), `gerade` (`a`, `b`), `eine` (`linien`, eine von mehreren Geraden), `senkrecht` (`zu`, optional `durch`), `parallel` (`zu`, optional `durch`, `abstand` in Kästchen) oder `laenge` (`laenge` in Kästchen, optional `von`, `auf`). `beispiel` ist eine richtige Linie für das Lösungsbild; `typischeFehler` sind Listen aus `bedingung` und `fehlvorstellung`. Die Eingabe steht als Text `(3|5) (4|1)` im Speicherstand.

**`groesse`** (Kapitel 6, ADR 0033): Das Kind tippt eine Zahl mit Einheit. `groesse` ist die Größenart (`geld`, `laenge`, `gewicht`, `zeit`), `loesung` der Wert als ganze Zahl in der Grundeinheit (Cent, Millimeter, Milligramm, Sekunde) und `einheit` die Einheit, in der die Lösung gezeigt wird. Mit `einheiten` wählt das Kind die Einheit selbst aus dieser Liste, sonst steht `einheit` fest neben dem Feld. Richtig ist jede Schreibweise mit demselben Wert (2,5 km, 2500 m). Die `wert` der `typischeFehler` stehen ebenfalls in der Grundeinheit. Ohne Einheit oder mit einer Einheit einer anderen Größenart gilt die Fehlvorstellung `einheit-fehlt`.

In einer `sachaufgabe` darf eine Teilaufgabe seit Kapitel 6 Auswahlantworten haben: `optionen` wie bei `auswahl`, wahlweise `mehrfach`, dazu `art` (`angaben`, `rechnung`, `antwort` oder `fehlt`). So kreuzt das Kind die wichtigen Angaben an, wählt die Rechnung und den Antwortsatz.

Eine `tabelle` mit `art: "einheitentafel"` (Kapitel 6) ist eine Einheitentafel zum Eintragen: `gruppen` nennt die Einheiten mit ihrer Spaltenzahl, je Lücke steht genau eine Ziffer, und `ablesen` (`text`, `luecke`, `einheit`) fragt darunter den Wert in der kleineren Einheit ab.

Neben `hilfen` darf `tippBild` stehen: ein Bild, das erst mit dem Tipp erscheint (Kapitel 6: die Einheitentafel auf G).

Bei `zahl` erlaubt `toleranz` eine Abweichung (Kapitel 5: Heftaufgaben mit Kontrollwert, immer 2 mm).

Eine `tabelle` mit `art: "stellentafel"` (Kapitel 2) ist eine Stellenwerttafel zum Eintragen: je Lücke genau eine Ziffer, die Köpfe sind E, Z, H, T und so weiter oder im Zweiersystem 1, 2, 4, 8, ab M auch leer. `gruppen` fasst je drei Spalten zu Tausendern, Millionen und Milliarden zusammen.

Zu jedem Format darf in Kapitel 1 eine `urliste` (Liste der einzelnen Antworten, als Karten zum Abhaken gezeigt) und eine Tabelle `daten` (`kopf`, `zeilen`) stehen. Der Prüfer liest Antworten aus ihnen und aus dem Bild nach (Prüfarten `ablesen`, `zeile`, `aussage`, `aussagen`, `rangfolge`, `datenwahl`, `einteilung`, `mangel`, `schluessel`, `linienabstand`).

Bei `luecken` macht `ziffernfelder: true` aus jeder Lücke ein Feld für genau eine Ziffer (Ziffernrätsel).

## Bilder

`bild` hat eine `art` und die Zahlen, die gezeichnet werden. Eine Unbekannte steht als `{ "wert": 79, "frage": true }` und erscheint als Fragezeichen.

| `art` | Felder |
|---|---|
| `zehnerfeld` | `felder` (10 oder 20), `belegt`, optional `dazu` (helle Plättchen) |
| `mengenbild` | `anzahl`, optional `dazu`, `weg` (durchgestrichen) |
| `gruppenbild` | `gruppen`, `je`, optional `rest` |
| `punktefeld` | `reihen`, `spalten`, optional `trenn` (Linie nach so vielen Reihen) |
| `zehnermaterial` | `h`, `z`, `e`, optional `weg` mit `h`, `z`, `e` |
| `stellenwerttafel` | `spalten` (Namen), `plaettchen` (Anzahl je Spalte) |
| `streifen` | `ganz`, `teile` (das Ganze ist die Summe der Teile) |
| `vergleich` | `oben` und `unten` mit `name` und `wert`, `unterschied` |
| `zahlenstrahl` | wie `strahl` beim Format `zahlenstrahl` |
| `strichliste` | `titel`, `zeilen` aus `name` und `anzahl`, optional `striche` (ein Muster aus `I` und `/`, zum Beispiel für ein falsch gebündeltes `IIIII/`) |
| `saeulen` | `titel`, `einheit`, `max`, `schritt` (beschriftete Linien), optional `fein` (alle Linien), `ab` (Beginn der Achse, nur V2 auf M und E), `liegend` (Balkendiagramm), `werteZeigen`, `ohne` (fehlende Teile wie `titel`), `saeulen` aus `name` und `wert` |
| `bilddiagramm` | `titel`, `einheit`, `symbol` (`kind`, `buch`, `schaf`, `apfel`), `je` (so viel steht ein Bild), `zeilen` aus `name` und `wert` |
| `tafel` | Stellenwerttafel mit Ziffern (Kapitel 2): `spalten` (Namen der Spalten), `werte` (eine Ziffer je Spalte, `null` ist ein leeres Feld), optional `weitere` (weitere Zeilen), `basis` (2 für das Zweiersystem), `plaettchen` (Plättchen statt Ziffern), `gruppen` (Name und Zahl der Spalten je Block) |
| `schaetzbild` | `symbol` (`punkt`, `schaf`, `apfel`, `kind`, `vogel`, `stern`), `felder` (Anzahl je Feld, 2 bis 6 Reihen und 2 bis 8 Spalten), `saat` (Startwert der Streuung), `raster` (`fest`, `wahl` mit Schalter, `ohne`), optional, `markiert` (Reihe und Spalte eines hervorgehobenen Feldes), `gezaehlt` (die Zahl steht im markierten Feld), `grob` (gröbere Einteilung) |
| `zeichentafel` | `zeichen`: die römischen Zahlzeichen, die mit ihrem Wert gezeigt werden, in der Reihenfolge I, V, X, L, C, D, M |

| `gitter` | Karogitter (Kapitel 5): `b` und `h` in Kästchen (höchstens 18 und 14), optional `achsen` (Koordinatensystem im ersten Quadranten), `punkte` (`n`, `x`, `y`, optional `pos` für die Lage des Namens), `linien` (`n`, `a`, `b`, `art` Strecke, Strahl oder Gerade, optional `stil` wie `achse` oder `hilfs`), `figuren` (`n`, `ecken`), `zellen` (gefärbte Kästchen), `zentrum` (Symmetriezentrum Z), `rechte` (Zeichen für rechte Winkel), `texte` |
| `lineal` | Strecke an einem Lineal: `von` und `bis` in Millimetern, `lang` (Länge des Lineals in Millimetern), optional `namen` |
| `geld` | Münzen und Scheine (Kapitel 6): `stuecke` in Cent, zum Beispiel `[100, 20]` |
| `uhr` | Zeigeruhren: `uhren` aus `h` und `min`, optional mit Namen |
| `waage` | Waage im Gleichgewicht: `links` (Name des Gegenstands), `gewichte` (Gewichtsstücke in Gramm) |
| `einheitentafel` | Einheitentafel mit Ziffern: `gruppen` (`name`, `spalten`), `spalten` (Köpfe), `werte` (eine Ziffer je Spalte, `null` ist leer), optional `weitere` |
| `vergleichsbild` | Zwei Dinge zum Schätzen: `klein` und `gross` (Formen), `richtung` (`hoch` oder `lang`), `zehntel` (wie oft das Kleine ins Große passt, in Zehnteln), optional `hilfslinien` |
| `karte` | Orte an einem Lineal: `orte` (`n`, `mm`, `zeichen`), `lang` (Länge des Lineals in Millimetern), dazu `leiste` (`mm`, `text`) oder `massstab` |
| `grundriss` | Rechteckiger Raum: `name`, `b` und `h` in Millimetern, dazu `leiste` oder `massstab` |
| `zeitleiste` | Zeitpunkte mit Sprüngen: `punkte` (Uhrzeit oder `wert` mit `frage`), `spruenge` (Zeitspannen zwischen den Punkten) |

Am Bild `zahlenstrahl` gibt es seit Kapitel 2 zusätzlich `punkte` (ein bis sechs benannte Zahlen auf dem Strahl) und `ausschnitt` (der Strahl beginnt nicht bei 0 und zeigt links ein Bruchzeichen).

## Regeln, die die Prüfung erzwingt

- Jedes Lernziel mit Aufgaben hat auf jeder Niveaustufe mindestens 6 Aufgaben. Sonst könnte ein Schüler mit diesem Zielniveau das Lernziel nie erreichen.
- Hilfekärtchen: F und G drei, M zwei, E eines. Auf F und G höchstens drei Auswahlantworten.
- Jede F-Aufgabe hat ein Bild, auf G mindestens drei von sechs je Lernziel.
- Ein typischer Fehler ist nie gleich der Lösung, und seine Fehlvorstellung steht im Katalog.
- Die Lösung ist das Ergebnis des Nachweises, und jede Zahl des Nachweises kommt aus dem Aufgabentext, dem Bild oder einer früheren Zeile.
- Jede Gleichung in Aufgabentext, Hilfekärtchen, Merkzettel und Wortspeicher stimmt.
- Das Bild zeigt nur Zahlen der Aufgabe und passt zur Rechnung.
- Jedes Lernziel mit Aufgaben nennt seine `grundlage` (ADR 0015).
- Kapitel 1: Achsen beginnen bei 0 und gehen in gleichen Schritten, jeder Wert liegt auf einer Linie, höchstens 20 Linien. Nur V2 auf M und E darf eine abgeschnittene Achse zeigen. Halbe Bilder im Bilddiagramm erst ab M und genau halb. Auf F und G bündelt das Programm die Strichliste, ab M das Kind. Jede genannte Klasse ist 5a bis 5e, und Text und Bildtitel nennen dieselbe.
- Kapitel 2: eigener Zahlenraum je Unterkapitel und Niveaustufe (ADR 0030). Zahlwörter, Stellenwerte, gerundete Werte, Reihenfolgen, Dualzahlen und römische Zahlzeichen rechnet die Prüfung selbst nach. Jedes Zeichen einer Aufgabe steht auf ihrer Zeichentafel. Schätzen mit Schätzbereich gibt es erst ab M.
- Kapitel 5: Koordinaten nur im ersten Quadranten und nach Niveaustufe begrenzt (ADR 0032). Lage, Abstände, Spiegelbilder, Symmetrie und die Namen der Vierecke rechnet die Prüfung selbst nach, mit ganzen Zahlen. Ist ein Punkt gesucht, darf kein zweiter Gitterpunkt die Bedingung erfüllen. Jede Zahl im Text steht im Bild oder im Nachweis. „Diagonale“ und schräge Symmetrieachsen erst ab M, „orthogonal“ nur auf E.
- Kapitel 6: Größen rechnet die Prüfung in Grundeinheiten nach (ADR 0033): Umwandlungen, Rechnungen, Vergleiche, Maßstab und Einheitentafel. Jede Größe im Text kommt im Nachweis oder im Bild vor. Kommazahlen auf F gibt es nicht, Geld hat ab G zwei Nachkommastellen. Auf F und G steht je Zeile ein Satz mit höchstens 14 Wörtern.
- `tests/pruefer.test.js` baut absichtlich Fehler ein und verlangt, dass die Prüfung sie meldet.

## Wortspeicher

Ein Unterkapitel kann `wortspeicher` tragen: eine Liste aus `{ wort, ab, erklaerung }`. `ab` ist die Niveaustufe, ab der das Wort in Aufgaben und Hilfekärtchen vorkommen darf. Gezeigt wird ein Wort nicht mehr in einem Kasten, sondern als Erklärung am unterstrichenen Wort, sobald es im Text steht, unabhängig von `ab` (ADR 0056). Wortformen findet `src/gemeinsam/woerter.js`; was es nicht findet, nennt das wahlweise Feld `formen`. Zeilenumbrüche (`\n`) im Aufgabentext sind auf F und G gewollt: jeder Satz steht in einer eigenen Zeile.

## Klasse 6, Kapitel 1 „Brüche“ (ADR 0037)

Zusätzliche Felder einer Aufgabe im Format `bruch`:

| Feld | Inhalt |
|---|---|
| `gekuerzt: true` | Richtig ist nur der vollständig gekürzte Bruch (bei Werten über 1 auch die gemischte Zahl mit gekürztem Bruch). Ein gleichwertiger, ungekürzter Bruch ist „fast richtig“. Pflicht in 6.1.3-K2 und in 6.1.4 bis 6.1.6, außer die Aufgabe trägt `genau`. |
| `form: 'gemischt'` | Richtig ist nur eine gemischte Zahl mit echtem Bruch. Ein unechter Bruch mit richtigem Wert ist „fast richtig“. |

„Fast richtig“ zeigt einen Hinweis und kostet keinen Versuch, höchstens zweimal je Aufgabe.

Im Format `luecken` wird eine Lücke im Zähler oder Nenner (`{{a}}⁄12`, `3⁄{{b}}`, auch `{{a}}⁄{{b}}` und mit Ganzen davor) als gestapelter Bruch mit Eingabefeld gezeichnet.

Im Format `groesse` wählt der Schüler auf M und E die Einheit aus `einheiten` (mindestens drei). Die Lösung steht in der Grundeinheit (mm, mg, s, ct).

Neue Arten im `nachweis`, nachgerechnet von `tools/pruefe-brueche.mjs`: `erweiterbar`, `kuerzbar`, `gemeinsameTeiler`, `ggt`, `kgv`, `gekuerztwahl`, `abstaende`, `ganze`, `teil`, `schwelle`, `zwischen`, dazu `strahl` mit `rechnung: true`.

## Klasse 7, Kapitel 1 „Rationale Zahlen“ (ADR 0043)

Zahlen mit Vorzeichen: Im Format `zahl` ist `loesung` eine ganze Zahl, auch negativ, oder eine Dezimalzahl als Text mit dem echten Minuszeichen (`"−0,23"`). In `luecken` und `tabelle` gilt dasselbe. Im Format `bruch` steht das Minus vor der ganzen Zahl (`"−1 3⁄4"`). In allen sichtbaren Texten steht „−“ (U+2212), nie der Bindestrich; eine negative Zahl nach einem Rechenzeichen steht in Klammern. `einheit: "€"` lässt einen Betrag mit und ohne Endnull gelten.

| Feld | Inhalt |
|---|---|
| `strahl` mit `von` unter 0 | Zahlengerade; `teiler` für Brüche an den Strichen, `spruenge` für Rechenpfeile, `punkte` für Pfeile mit Namen |
| `gitter.ursprung` | Lage des Ursprungs in Kästchen, zum Beispiel `[5, 5]` in einem Gitter mit `b` und `h` 10: Koordinatensystem mit vier Quadranten. `loesung` und `typischeFehler[].punkte` stehen in Koordinaten, auch negativ. |
| `bild.art: "thermometer"` | `von`, `bis`, `schritt`, `beschriftung`, `saeulen` aus `wert` und optional `name` (bis zu drei Thermometer nebeneinander) |
| `daten.art: "auszug"` | Kontoauszug: `kopf` und `zeilen` wie bei einer Tabelle, `"?"` markiert die gesuchte Zelle |

Die Zahlenmauer ist das Format `tabelle` mit `tabelle.art: "mauer"`.

Benannte Arten im `nachweis`, nachgerechnet von `tools/pruefe-rational.mjs`: `bild`, `angabe`, `kontext`, `wert`, `thermowahl`, `frei`, `luecken`, `urteil`, `paare`, `nullfern`, `bereich`, `betragwahl`, `aussagen`, `punkt`, `eintragen`, `punktwahl`, `verschieben`, `quadrant`, `rechteck`, `spiegeln`, `spiegelwahl`, `vergleich`, `extrem`, `einsetzen`, `zaehle`, `ordnung`, `mauer`. Eine Gleichung als Text (`"−5 + 3 = −2"`) rechnet die Prüfung mit Vorzeichen, Brüchen und Dezimalzahlen nach.

Die Vorstufe dieses Pools enthält Lernziele aus Klasse 5 und Klasse 6. Statt `vorstufe.klassenstufe` steht dort `vorstufe.klassenstufen` mit beiden Zahlen.


## Klasse 7, Kapitel 2 „Dreiecke“ (ADR 0044)

Ein Unterkapitel kann `pflicht: "M"` tragen (Pflicht-ab-Marke): Es hat Aufgaben auf allen vier Stufen, verbindlich ist es erst ab dieser Stufe. Für ein Zielniveau darunter ist es ein freiwilliger Abstecher auf der eigenen Stufe. `pflicht` schließt `ab` und `extra` aus. Ein Lernziel kann `bp` tragen: den Standard im Bildungsplan 2016 als Text, zum Beispiel `"3.2.3 (6), auf G [MSA]"`.

| Feld | Inhalt |
|---|---|
| `bild.art: "figur"` | Figur außerhalb des Gitters, Koordinaten in Zentimetern, y nach oben: `punkte` (`n`, `p`, optional `zeigen: false`, `name: false`, `pos`), `linien` (`a`, `b`, optional `n`, `stil` `hilfs`, `hoehe`, `ort`, `dick`, `gleich` 1 oder 2), `winkel` (`s`, `a`, `b`, optional `n`, `wert`, `frage`, `gleich`, `farbe`, `ueber`, `r`), `masse` (`a`, `b`, `t`), `kreise` (`m`, `r`, `stil`), `titel`. Gezeichnet wird maßstabsgetreu: Jeder Winkel mit `wert` hat diese Größe, gleich markierte Seiten sind gleich lang. Ein Winkel mit `wert: 90` hat ein Quadrat mit Punkt. |
| `gitter.kreise` | dürfen in Kapitel 2 über den Rand gehen (Zirkelbögen, Thaleskreis). Der Mittelpunkt liegt im Gitter, mindestens ein Sechstel des Kreises ist zu sehen; das Dashboard schneidet am Rand ab. |
| `gitter.punkte[].pos` | setzt der Erzeuger in Kapitel 2 selbst, so dass kein Name auf einer Linie, einem Kreis oder einem anderen Namen steht. |
| `toleranz` | Heftaufgaben mit Kontrollwert: immer 2 (Millimeter oder Grad). |

Das Format `ordnen` nimmt in Kapitel 2 ganze Sätze (Konstruktionsschritte). Ist eine Karte länger als 24 Zeichen, stehen die Karten untereinander und werden mit ▲ und ▼ verschoben. Der Nachweis ist dann `schritte`.

In Texten steht das Gradzeichen direkt an der Zahl (`40°`), im Nachweis auch (`"180° − 40° − 60° = 80°"`); die Prüfung rechnet ohne es. Winkelnamen sind griechische Buchstaben, mit Strich `α′` für die Winkel an der zweiten Parallelen.

Benannte Arten im `nachweis`, nachgerechnet von `tools/pruefe-dreiecke.mjs`: `figur` (der Winkel im Bild), `beziehung` (Scheitel-, Neben-, Stufen-, Wechselwinkel, an der Lage im Bild gemessen), `klasse` (Einteilung nach Seiten und Winkeln), `name`, `seite`, `kongruenz` (welcher Satz passt), `konstruierbar` (Dreiecksungleichung, SsW), `heft` (Kontrollwert aus der Konstruktion berechnet), `thales`, `kreislage`, `tangente`, `gitterlaenge`, `hoehe`, `hoehenschnitt`, `umkreislage`, `ortslinie`, `mittelsenkrechteAB`, `winkelhalbierende`, `mittelparallele`, `ort` (alle Gitterpunkte, die die Bedingungen erfüllen, müssen genau die Lösung sein) und `schritte`. Die Prüfung misst zusätzlich jede Figur nach: Winkel auf 0,6° genau, Maße im selben Maßstab, gleich markierte Seiten gleich lang.

## Klasse 6, Kapitel 3 „Körper“ (ADR 0045)

Die Pflicht-ab-Marke `pflicht: "M"` aus Klasse 7 (ADR 0044) gilt jetzt auch in Klasse 6: 3.2 Schrägbilder und 3.3 Grundriss und Aufriss. Jedes gebaute Lernziel der Klasse 6 trägt `bp`, zum Beispiel `"RF (14), Zeichnen ab M"` (ZVO Zahl, Variable, Operation; RF Raum und Form).

| Feld | Inhalt |
|---|---|
| `bild.art: "koerper"` | Körper im Schrägbild (Kavalierperspektive, Tiefe halb so lang, eine Kästchendiagonale je Zentimeter). `form`: `quader` (`a` Länge, `b` Tiefe, `c` Höhe), `prisma` und `pyramide` (`n` Ecken der Grundfläche, `r`, `h`, `dreh`, `liegend`), `zylinder`, `kegel`, `kugel` (`r`, `h`), `wuerfelbau` (`wuerfel: [[x, y, z]]`, jeder Turm steht auf dem Boden). Dazu `namen` (Quader: unten ABCD gegen den Uhrzeigersinn vorne links beginnend, oben EFGH), `verdeckt` (`gestrichelt`, `ohne`, `durchgezogen`), `markiert` (`ecken`, `kanten`, `flaechen`), `masse`, `augen` (Spielwürfel: `oben`, `vorne`, `rechts`, dann ohne verdeckte Kanten), `vorne` (Pfeil „vorne“), `titel`. Das Bild rechnet die Ecken selbst aus; `tools/pruefe-koerper.mjs` rechnet unabhängig nach. |
| `bild.art: "netz"` | Netz in Kästchen: `flaechen` (Vielecke mit `ecken`, optional `n` als Name oder Augenzahl und `farbe: "grund"` für die Grundfläche), `kreise` und `sektoren` (Zylinder- und Kegelnetz). |
| `bild.art: "risse"` | Ansichten nebeneinander: `risse: [{ n, b, h, zellen, zahlen? }]`, `n` ist die Unterschrift („von vorne“, „von oben“, „von links“). Mit `zahlen` ist es ein Grundriss mit Turmhöhen. |
| `optionen[].bild` | **Bildkarten**: Jede Antwort ist ein kleines Bild (Körper, Netz oder Ansicht), ihr `text` ist der Buchstabe A, B, C … nach dem Mischen. Am Handy stehen zwei Karten in einer Reihe, Netze mit Namen bekommen breitere Karten. Die Bildkarten zählen auf F als Bild. |
| `bedingung.art: "netz"` | Gitter mit `eingabe: "zellen"`: `gegeben` (gefärbte Kästchen), `fehlt` (so viele Kästchen fehlen), optional `ziel`. Jede Ergänzung, die zu einem Würfel- oder Quadernetz faltet, gilt. |
| `bedingung.art: "form"` | Gitter mit `eingabe: "zellen"`: Eine Ansicht färben; richtig ist genau die Menge der Kästchen der Ansicht. |

Benannte Arten im `nachweis`, nachgerechnet von `tools/pruefe-koerper.mjs`: `koerperzahl` (Ecken, Kanten, Flächen), `koerperart` (auch Gegenstände wie „Dose“), `netz` (faltet das Netz zum Körper; mit `gruende` dürfen mehrere „Nein, …“-Gründe stehen, von denen genau einer passt), `gegenueber` (Flächen im gefalteten Würfel), `ansicht` und `ansichtform` (Ansichten aus dem Würfelbau berechnet), `wuerfelzahl` (Würfel im Bau gezählt, nur wenn der Bau ohne versteckte Würfel zählbar ist), `schraegbild`, `flaechenform`, `kantenzahl`, `kantenlaenge`, `kantenlage`, `quaderflaeche`, `kantensicht`, `eckensicht` (verdeckt oder sichtbar, aus der Projektion bestimmt), `darstellung`, `sichtbar`, `eigenschaft` (gekrümmte Fläche, Spitze, ohne Ecke, nur ebene Flächen, eine Kante; Antworten können Namen, Gegenstände, Körperbilder oder Netze sein), `spielnetz` (Spielwürfel: Gegenüber ergibt 7), `netzteile` (Zahl der Ecken oder Kreise eines Netzes) und `kippen` (Spielwürfel kippen, Augen oben).

Zwei Sprachregeln kommen hinzu: Auf F und G steht der Operator am Satzanfang („Kreuze …“, „Gib … an.“), und Ja-, Nein- und Stimmt-Antworten brauchen ein `urteil` im Nachweis.

## Klasse 6, Kapitel 4 „Dezimalzahlen“ (ADR 0047)

| Feld | Inhalt |
|---|---|
| `heftaufgabe: true` | Heftaufgabe in allen Klassen: Das Dashboard zeigt das Heftband und „Ergebnis aus deinem Heft“. Pflicht genau dann, wenn der Text einen Heftauftrag enthält (Satz mit „Im Heft:“ am Anfang oder Aufforderung mit „ins Heft“, „in dein Heft“, „im Heft“). |
| `format: "periode"` | Periodische Dezimalzahl. `loesung` in kürzester Schreibweise mit U+0305 nach jeder Ziffer der Periode („0,16̅“). Eingabe `{ vor, periode }`, jede Schreibweise mit dem richtigen Wert zählt. |
| `division: { dividend, divisor }` | Schriftliche Division als Lösungsbild nach zwei Fehlversuchen. Der Prüfer rechnet nach, dass sie die Lösung ergibt. |
| `bild.art: "lupe"` | Zahlenstrahl mit Lupe: `oben` und `unten` sind Zahlenstrahlen, `unten` vergrößert genau einen Schritt von `oben` zehnfach. |
| `gekuerzt: true` / `genau: true` | Bei Bruchlösungen aus 6.4 Pflicht: vollständig gekürzt oder genau dieser Bruch (etwa „mit dem Nenner 10000“). |

Benannte Arten im `nachweis`: `runden` (`zahl`, `stelle` als Stellenzahl nach dem Komma, `ergebnis`, optional `einheit` und `behauptet` für ein Urteil; gerundet wird ab 5 auf), `rundenwahl` (`stelle`, `ergebnis`) und `abbrechend` (`periodisch` optional; der gekürzte Nenner hat nur die Faktoren 2 und 5). Die Einheit `%` zählt als Hundertstel. Endnullen sind nie verlangt: `zahl`-Lösungen vergleichen den Wert.

## Klasse 6, Kapitel 5 „Rechnen mit Dezimalzahlen“ (ADR 0048)

| Feld | Inhalt |
|---|---|
| `tabelle.art: "raster"` mit `komma` | Rechenraster mit Kommaspalte zum Addieren und Subtrahieren. `komma` ist der Index der Spalte mit `,` im Kopf. Zellen: Ziffer, `{ endnull: true }` (grau vorgezeichnet, F), `{ notiz: true }` (Notizfeld für eine Endnull, G, nicht bewertet), im Ergebnis Lücken und das Komma. `rechnung: { zeichen, zahlen, ergebnis }` mit Dezimalzahlen als Text. |
| `tabelle.ablesen: { text, luecke }` | Beim Multiplizieren im Raster: Das Raster rechnet ohne Komma, darunter steht `text` („2,3 · 1,4 =“) mit der Lücke `luecke` für das Ergebnis mit Komma. |
| `bild.schieben: { stellen, richtung, rechnung }` | Verschiebepfeile an der Stellenwerttafel. `rechnung` wie „· 100“ oder „: 10“ steht so auch im Text; `richtung` ist die Richtung, in die die Ziffern rücken (links bei mal). |
| `luecken.<name>.auch` | Weitere richtige Werte, beim Überschlag aus anders gerundeten Zahlen. Jeder steht als Ergebnis im Nachweis. |
| `division: { dividend, divisor, vorher }` | Der Dividend darf eine Dezimalzahl als Text sein („9,6“). `vorher` ist die Aufgabe vor dem Verschieben des Kommas („0,96 : 0,4“), sie steht so im Text. |
| Hunderterfeld mit `hell` | Zehntel mal Zehntel: hell die Spalten des ersten Faktors, kräftig der Teil davon. Gezählt wird spaltenweise (Feld `i` liegt in Spalte `i / 10`, Zeile `i % 10`). |

Bilder `geld` sind in 6.5 erlaubt. Typische Fehler einer Zahlenlücke dürfen Dezimalzahlen sein, auch wenn die Lösung eine natürliche Zahl ist (Überschlag statt genau gerechnet). Bei Geld zählt 4,5 € wie 4,50 €; nach der Antwort steht „Bei Geld schreibt man zwei Stellen nach dem Komma.“

## Klasse 6, Kapitel 6 „Berechnungen am Quader“ (ADR 0049)

| Feld | Inhalt |
|---|---|
| `groesse: "volumen"` | Größenart Volumen. `loesung` in mm³. Einheiten: mm³, cm³, dm³, m³, ml, l, hl (1 l = 1 dm³). |
| `einheiten` | Ab G Pflicht: drei bis fünf Einheiten zur Wahl, darunter die Lösungseinheit und (außer bei `verlangt`) eine Einheit einer anderen Art. Auf F fehlt das Feld, die Einheit steht fest. |
| `verlangt: true` | Die Aufgabe nennt ihre Einheit im Text („in Litern“). Der richtige Wert in einer anderen Einheit ist „fast richtig“ und kostet keinen Versuch. |
| `reihenfolgeEgal: [namen]` | Bei Lücken: Die Zahlen dieser Lücken dürfen in beliebiger Reihenfolge stehen (die drei Kanten eines Quaders). |
| `bild.form: "quaderbau"` | Körper aus Quadern: `teile: [{ x, y, z, a, b, c }]` (x nach rechts, y nach hinten, z nach oben), `zerlegt` (zwei Farben, Schnittlinie), `raster` (Einheitswürfel, nur ganze Maße), `masse: [{ von, bis, t, seite? }]`, `einheit`. |
| `bild.art: "netz"` mit `masse`, `n`, `einheit` | Maße an den Kanten des Netzes (`masse` wie oben, in Kästchen) oder der Flächeninhalt als Zahl `n` in jeder Fläche. |
| Einheitentafel mit `gruppen` | `gruppen: [{ name, spalten: 3 }]`: drei Spalten (H, Z, E) je Volumeneinheit. Als Bild oder als Tabelle mit `ablesen`. |

Nachweise in 6.6: Gleichungen mit Einheiten als Text („4 cm · 3 cm · 2 cm = 24 cm³“), `quader` (Kanten, `was`: volumen oder oberflaeche, `wert`), `bild` (Wert aus dem Körperbild: volumen, oberflaeche, wuerfel, aussen), `wert`, `urteil`, `vergleich`, `extrem`, `karten` (Bildkarten: max, min, gleich), `ordnen`, `einheitentafel`, `einheitenart`, `alleQuader` (alle Quader mit ganzen Kanten zu einem Volumen) und `frei` für Begründungen. Ein Hilfswert `{ wert, grund }` steht vor der Gleichung, die ihn benutzt.

Sprachregeln, die die Prüfung erzwingt: „Volumen“ statt „Rauminhalt“, kein a³, auf F und G kein Komma im Text, hl erst ab M, höchstens drei Stellen nach dem Komma.

## Klasse 6, Kapitel 7 „Zuordnungen“ (ADR 0050)

| Feld | Inhalt |
|---|---|
| `gitter.skala` / `bild.skala` | Macht aus dem Koordinatengitter ein Schaubild: `{ x: { name, schritt, jede?, stellen? }, y: { … } }`. `name` ist der Achsenname mit Einheit („Preis in €“), `schritt` der Wert eines Kästchens (1, 2, 5, 10 und Zehnfache, ab G auch 0,5), `jede` beschriftet nur jeden n-ten Strich, `stellen` die Nachkommastellen der Beschriftung. Punkte und Linien stehen weiter in Kästchen. |
| `bild.zuege` | Linien im Schaubild: `[{ punkte: [[x, y], …], n?, stil? }]`. Zwei Punkte sind eine Gerade, viele Punkte eine Kurve. `stil: "zweite"` zeichnet die zweite Linie in einer zweiten Farbe, `n` schreibt ihren Namen an die Linie. |
| `nachfrage` | Bei `format: "gitter"`: `{ text, optionen: [{ text, richtig, fehlvorstellung? }] }`. Die Frage steht unter dem Schaubild und gehört zur Antwort. In der Eingabe steht die gewählte Antwort in eckigen Klammern hinter den Punkten. |
| `tabelle.art: "werte"` | Waagrechte Wertetabelle: `zeilen` mit zwei Zeilen, die erste Zelle ist der Zeilenname, Lücken als `{ luecke }`. `kopf` ist leer. |
| `tabelle.art: "dreisatz"` | Dreisatztabelle: `kopf` mit zwei Namen, `zeilen` mit Text oder `{ luecke, einheit }`, `pfeile` je Zeilenwechsel `{ links, rechts }`: Text („: 4“) oder `{ zeichen, luecke }` zum Eintragen. |
| `bild.art: "wertetabellen"` | Eine oder mehrere Wertetabellen als Bild: `tabellen: [{ n?, zeilen }]`. |
| `bild.art: "dreisatz"` | Dreisatztabelle als Bild, eine Zelle `{ luecke: "offen", einheit }` zeigt ein Fragezeichen. |

Nachweise in 6.7: Gleichungen als Text, `tabelle` (Regel `prop`, `anti`, `bild` oder `{ m, b, fallend? }`), `dreisatz` (Regel, `von`, `x`, `y`, `gesucht?`), `einordnung` (Wertepaare und Antwort je Art), `bildart` (Art des Schaubilds), `ablesen` (Wert auf einer Linie oder an einem Punkt), `punkte`, `tabellenwert`, `tabwahl`, `kartenpaare`, `karte`, `bildextrem`, `flach`, `steilst`, `wert`, `urteil` und `frei` für Begründungen.

Sprachregeln, die die Prüfung erzwingt: „antiproportional“ und „Produkt“ nur auf E, „Quotient“ ab M, „Wertepaar“ und „Einteilung“ ab G, „Nullpunkt“ statt „Ursprung“, kein Proportionalitätsfaktor, jeder Achsenname nennt seine Einheit.

## Klasse 6, Kapitel 8 „Daten auswerten und darstellen“ (ADR 0058)

| Feld | Inhalt |
|---|---|
| `format: "streifenfaerben"` | Streifen färben: `streifen: { kaestchen: 20, laenge? }`, `farben: [{ name, loesung }]` mit der Zahl der Kästchen je Farbe (zusammen 20), `typischeFehler: [{ werte: [...], fehlvorstellung }]`. Nur die Anzahl je Farbe zählt, nicht wo die Kästchen liegen. Eingabe: je Kästchen die Nummer der Farbe oder „-“, durch Kommas getrennt. Nur auf M und E. |
| `datensatz` | Bei `format: "luecken"`: Datensatz erfinden. `{ anzahl, von, bis, mittelwert?, spannweite?, zentralwert? }`. Jede Reihe natürlicher Zahlen mit den verlangten Kenngrößen ist richtig; die Lösungen der Lücken sind nur ein Beispiel. Erkannt werden „Spannweite als größter Wert“ und „Zentralwert statt Mittelwert“. Nur auf E. |
| `bild.art: "kreisdiagramm"` | `{ titel?, teile: [{ name, winkel, text? }] }`. Die Winkel ergeben 360°, der erste Ausschnitt beginnt oben, dann im Uhrzeigersinn. `text` beschriftet den Ausschnitt („25 %“, „90°“, „?“). |
| `bild.art: "streifendiagramm"` | `{ titel?, laenge: 10 oder 20, teile: [{ name, mm, text? }] }`. Die Abschnitte ergeben `laenge · 10` mm, jeder ein Vielfaches von 5 mm, auf F volle Zentimeter. Darunter ein Lineal in cm. |
| `daten` | Datentabelle unter dem Text (wie in Klasse 5 Kapitel 6): `{ kopf, zeilen }`. Zählt in 6.8 als Bild. |

Nachweise in 6.8 (tools/pruefe-daten.mjs): Gleichungen als Text, `kenngroesse` (`was`: minimum, maximum, spannweite, mittelwert, zentralwert, summe, anzahl; `werte`, `wert`, `gerundet?`, `beispiel?`), `zaehlen` (Anzahl einer Antwort in der Urliste), `anteil` (`anzahl` von `gesamt` als bruch, prozent, dezimal oder grad), `anzahl` (Anteil in prozent, grad oder „mm von L“ von `gesamt`), `lesen` (Anteil eines Ausschnitts oder Abschnitts im Bild), `wert`, `urteil` und `frei`. `zwischen: true` markiert einen Zwischenschritt, `luecke` die Lücke, die er belegt.

Sprachregeln, die die Prüfung erzwingt: kein Median, Durchschnitt, arithmetisches Mittel, Torten- oder Kuchendiagramm; „Ausreißer“ nur auf E; „Stichprobe“, „absolute“ und „relative Häufigkeit“ und „Ausschnitt“ erst ab G.

## Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061)

| Feld | Inhalt |
|---|---|
| `format: "term"` | Term-Eingabe: `loesung` als Text (`"3x + 4"`, Minus als `−`, Mal als `·`, Geteilt als `:`, Hochzahlen `²` `³`, Brüche als Vorzahl `1⁄2x`), `variablen` (Tasten der Eingabe, mindestens alle Variablen der Lösung), `typischeFehler: [{ wert, fehlvorstellung }]` mit Termen als `wert`. Optional `hoch: true` oder `3` (Tasten ² und ³), `vor` (Text vor dem Feld, zum Beispiel `"u ="`). Nicht auf F. |
| `form` | Nur bei `term`. Fehlt es, muss der Term fertig vereinfacht sein. `"frei"`: Jeder gleichwertige Term zählt (Term aufstellen). `"ausgeklammert"`: ein Glied mal eine Klammer, so weit wie möglich ausgeklammert (nur E). |
| `bild.art: "streckenbild"` | `{ reihen: [{ name?, stuecke: [{ t, l, art: "var" \| "var2" \| "zahl", weg? }], gesamt? }] }`. `t` ist die Beschriftung, `l` die gezeichnete Länge, `weg` ein weggenommenes Stück, `gesamt` die Beschriftung der Klammer unter der Reihe (`"?"` oder ein Term). Höchstens neun Stücke je Reihe; Stücke mit derselben Variable haben dieselbe Länge. |
| `bild.art: "rechteckbild"` | `{ hoehe, teile: [{ t, l, art, innen? }] }`: ein Rechteck mit der Höhe `hoehe`, zerlegt in Teile mit den Breiten `t`. `innen` ist der Flächeninhalt eines Teils als Text oder `"?"`. |
| `bild.art: "plattenrand"` | `{ innen, name, faerbung: "keine" \| "ecken" \| "lang" }`: ein quadratisches Beet mit `innen` Platten Seitenlänge und einem Rand aus 4 · innen + 4 Platten. `name` steht am Maßpfeil (`"x"` oder eine Zahl). |
| `bild.art: "variablenfigur"` | `{ ecken: [[x, y], …], seiten: [Text oder null je Seite] }`, y nach oben. Skizze, nicht maßstäblich; gleiche Beschriftung heißt gleiche Länge. |
| `tabelle.art: "werte"` | Wertetabelle zu einem Term: erste Zeile die Werte für die Variable, zweite Zeile die Termwerte mit Lücken. Zählt in 7.3 als Bild. |

Rückgabe der Prüfung bei `term`: `{ richtig, fehlvorstellung, nachbessern? }`. `nachbessern` ist `term-lesen`, `term-klammer`, `term-produkt`, `term-zusammenfassen`, `term-schreibweise` oder `term-ausklammern`; die Antwort kostet dann keinen Versuch. Ein gleichwertiger, unfertiger Term trägt die Fehlvorstellung `term-nicht-fertig`.

Nachweise in 7.3 (tools/pruefe-terme.mjs), nachgerechnet durch Einsetzen von sechs Belegungen mit ganzzahligen Brüchen: `term` (`aus`: Text oder `"bild"`; die Lösung ist gleichwertig dazu), `gleichwertig` (`zu`: Text oder `"bild"`; die richtigen Optionen sind gleichwertig, die falschen nicht; `fertig`, `fuer`), `umformung` (`von`, `nach`: Fehlersuche und Rechenwege), `luecken` und `bildluecken` (`term` mit `{{a}}`; der Term mit den Lösungen der Lücken ist gleichwertig zum Text oder zum Bild), `reihen` (Zuordnen: jede Reihe im Streckenbild zu ihrem Term), `einsetzen` (`term`, `fuer`, `wert`), `wertetabelle`, `rueckwaerts` (`term`, `wert`, `variable`), dazu Gleichungen als Text. `verdeckt: true` heißt, dass der Nachweis nicht im Aufgabentext stehen muss.

Regeln, die die Prüfung in 7.3 erzwingt: Auf F hat jede Aufgabe ein Bild oder eine Wertetabelle, auf G mindestens drei je Gruppe. Kein „1x“ und kein „0x“ in Texten. Jeder typische Fehler ist nicht gleichwertig zur Lösung. Keine Lösung ist unfertig. Die Fachwörter folgen dem Wortspeicher: auf F kein Malpunkt, Glied, gleichartig, auflösen, ausmultiplizieren, Quotient, Wertetabelle; bis G kein vereinfachen, aufstellen, gleichwertig, Distributivgesetz, Zeichenwechsel, „hoch 2“; ausklammern nur auf E.

## Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062)

| Feld | Inhalt |
|---|---|
| `format: "gleichung"` | Gleichungsaufgabe mit bis zu fünf Teilen, in dieser Reihenfolge: `fuer`, `aufstellen`, Kette oder Lösung, `probe`, `antwort`. Pflicht sind `gleichung` (Text mit genau einem „ = “, Schreibweise wie bei `term`), `loesung` (die Zahl für x als Text: `"5"`, `"−3"`, `"3,5"`, `"7⁄3"`) und `weg`. Optional `variable` (Standard `x`). |
| `weg` | `"kette"`: Umformungskette ab der Gleichung, am Ende „x = Zahl“. `"ergebnis"`: nur „x = …“; `typischeFehler: [{ wert, fehlvorstellung }]` mit Zahlen als `wert` gelten nur hier. Auf F nie `"kette"`. |
| `schritte` | Nur bei `kette` und nur auf G: die Umformungen zur Auswahl (`["− 4", ": 3", …]`). Sie enthalten alle Umformungen des Musterwegs. Ab M tippt das Kind die Umformung selbst. |
| `zeilen`, `kettentext`, `ergebnistext` | Anzahl der leeren Zeilen am Anfang (Standard 1, höchstens 8) und eigene Überschriften der Teile. |
| `probe: true` | Das Kind setzt die Lösung in beide Seiten der Ausgangsgleichung ein und tippt die zwei Werte. |
| `fuer` | `{ text, optionen: [{ text, richtig, fehlvorstellung? }] }`: wofür x steht. Falsche Optionen tragen `gl-x-falsch-festgelegt`. |
| `aufstellen` | `{ text, loesung, vor?, nach?, typischeFehler? }`: eine Seite der Gleichung als Term-Eingabe; `vor` und `nach` stehen fest daneben (`nach: " = 28"`). Jeder gleichwertige Term zählt. |
| `antwort` | `{ text, optionen }`: der Antwortsatz. Der richtige Satz nennt die Lösung oder den Wert aus dem Nachweis `ergebnis`, kein falscher Satz nennt denselben Wert. |
| `bild.art: "gleichungswaage"` | `{ links: [Stück], rechts: [Stück] }` mit Stück `"x"` (Säckchen), Zahl (Gewicht), `{ weg: Stück }` (durchgestrichen) oder `{ paket: Anzahl, inhalt: [Stück] }` (gleiche Päckchen für eine Zahl vor der Klammer). Nur positive Zahlen. Die Waage zeigt die Gleichung der Aufgabe oder die im Nachweis genannte. |

Rückgabe der Prüfung bei `gleichung`: `{ richtig, fehlvorstellung, nachbessern?, teil?, zeile? }`. `teil` nennt den ersten falschen Teil (`fuer`, `aufstellen`, `x`, `probe`, `antwort`; bei der Kette fehlt `teil`), `zeile` die erste falsche Zeile der Kette. `nachbessern` ist `gl-umformung-fehlt`, `gl-umformung-passt`, `gl-weiter`, `gl-lesen`, `gl-umformung-lesen`, `gl-zahl-lesen`, `gl-ausrechnen`, `term-lesen` oder `kuerzen`; die Antwort kostet dann keinen Versuch.

Nachweise in 7.4 (tools/pruefe-gleichungen.mjs), nachgerechnet mit Brüchen aus großen ganzen Zahlen: `loesung` (die Lösung einer Gleichung in Lücke, Zahl, Teil oder Antwort), `einsetzen` (Ja/Nein: löst die Zahl die Gleichung), `seiten` (Werte beider Seiten für eine eingesetzte Zahl), `probiertabelle`, `passend` (die Gleichung zur Situation), `umformung` (Fehlersuche: `von`, `nach`), `paare` (Gleichung zu „x = 4“, „Keine Zahl“, „Jede Zahl“), `fuellen` (Lücke in der Gleichung), `zwischen`, `ergebnis` (`term`: eine Zahl, die aus der Lösung folgt), `waage` und `frei`. Jede Aufgabe im Format `gleichung` trägt dazu den Nachweis „hat die Lösung …“.

Regeln, die die Prüfung in 7.4 erzwingt: Auf F hat jede Aufgabe eine Waage oder Tabelle, schreibt den Malpunkt („3 · x“) und nennt Zahlen bis 20. Auf F und G keine negativen Zahlen und keine Dezimalzahlen. Kein „Lösungsmenge“ und kein „L = {…}“. Eine Aufgabe mit `weg: "ergebnis"` ohne Bild und ohne `aufstellen` nennt die Gleichung im Text, außer einer Heftaufgabe („Im Heft: …“). Die Fachwörter folgen dem Wortspeicher: Probe, umformen und ausmultiplizieren ab G, Äquivalenzumformung, Minusklammer, aufstellen und „negative Lösung“ ab M.

## Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063)

| Feld | Inhalt |
|---|---|
| `bild.art: "viereckhaus"` | Das Haus der Vierecke: `{ offen?: [Name], markiert?: [[von, nach]] }`. Felder: Quadrat, Rechteck, Raute, Parallelogramm, Drachenviereck, Trapez, Viereck. Ein offenes Feld zeigt ein Fragezeichen (höchstens drei), ein markierter Pfeil ist hervorgehoben. Pfeile zeigen vom besonderen zum allgemeineren Viereck. |
| `bild.art: "figur"`, `linien[].par` | `1` oder `2`: Pfeilspitzen für parallele Seiten. Linien mit gleich vielen Pfeilspitzen sind parallel; eine Zahl kommt mindestens zweimal vor. |
| `winkel[].ueber: true` | Der Winkel über 180° (eingedrücktes Viereck, nur E). |
| `format: "gleichung"` mit `bild` | Winkel als Terme: `weg: "ergebnis"`, `aufstellen` mit `nach: " = 360"` oder `" = 180"`, die Figur trägt die Terme als Winkelnamen. Nur E. |

Beschriftungen in der Figur weichen aus: Trifft der übliche Ort eine Linie, eine Ecke oder eine andere Beschriftung, steht die Beschriftung am ersten freien Ausweichort. Ragt sie über das Blatt, wächst das Blatt mit (`viewBox`).

Nachweise in 7.5 (tools/pruefe-vierecke.mjs), nachgerechnet aus den Ecken der Figur: `viereckfigur` (der Name oder alle Namen, die auf die Figur zutreffen), `vmass` (eine Länge), `vwinkel` (ein Winkel), `steckbrief` (Merkmale und der engste Name, der sicher passt), `viereckhat` (welche Vierecke eine Eigenschaft immer haben, Zahl der Symmetrieachsen), `eigenschaften` (Aussagen über ein Viereck), `haus` (Feld, Pfeil, Weg und Sätze im Haus der Vierecke), `vieleck` (Ecken, Mittelpunktswinkel, Innenwinkel, Winkelsumme, Umfang), `heftviereck` und `heftvieleck` (die Heftaufgabe wird aus ihren Angaben nachgezeichnet, der Kontrollwert verglichen), `vieleckform`, `parkett`, `viereckpunkte`, `bestimmungsstuecke`.

Regeln, die die Prüfung in 7.5 erzwingt: „Drachenviereck“ statt „Drachen“. Jede Angabe einer Heftaufgabe steht mit Einheit im Text. Auf F hat jede Aufgabe ein Bild. Die Regeln aus Kapitel 2 für Figuren (wahre Winkel, Operator am Anfang, einfache Sätze auf F und G) gelten weiter.

## Klasse 7, Kapitel 6 „Proportional und antiproportional“ (ADR 0064)

Kein neues Feld und kein neues Format. Das Kapitel nutzt Schaubild (`bild.art: "gitter"` mit `skala`), Punkte eintragen (`format: "gitter"`, `eingabe: "punkte"`, ab G mit `nachfrage`), Wertetabelle und Dreisatztabelle (`format: "tabelle"`, `tabelle.art: "werte" | "dreisatz"`) aus Klasse 6 Kapitel 7.

Nachweise wie in 6.7 (tools/pruefe-zuordnungen.mjs): `tabelle` (Regel `prop`, `anti` oder `bild`), `dreisatz` (Regel `prop` oder `anti`, auch je Lücke mit `luecke`), `einordnung`, `ablesen`, `punkte`, `tabellenwert`, `bildart`, `karte`, `kartenpaare`, `tabwahl`, `wert`, `urteil` und `frei`. Bei der antiproportionalen Dreisatztabelle tragen die Rechenpfeile links und rechts verschiedene Zeichen (Gegenrechnung).

Regeln, die die Prüfung in 7.6 erzwingt: „antiproportional“ auf allen Stufen, „Produkt“ ab G, „Quotient“, „quotientengleich“ und „produktgleich“ ab M. Gerundet wird nur im Abstecher 7.6.X1. Heftaufgaben gibt es ab G. Bildkarten mit Schaubild haben höchstens 8 Kästchen je Achse. Die Regeln aus 6.7 für Schaubilder (Achsenname mit Einheit, Einteilung, Operator am Satzanfang, einfache Sätze auf F und G) gelten weiter.

## Klasse 7, Kapitel 7 „Prozente“ (ADR 0065)

Kein neues Antwortformat, aber ein neues Bild und eine neue Tabellenart: das Prozentband.

Als Bild: `bild: { "art": "prozentband", "name": "Preis", "bis": 100, "gefuellt": 25, "marken": [{ "p": 0, "o": "0 %", "u": "0" }, { "p": 25, "o": "25 %", "u": { "luecke": "a", "einheit": "€" } }, { "p": 100, "o": "100 %", "u": "80 €" }] }`. `p` ist die Stelle des Teilstrichs in Prozent, `o` steht oben (Prozent), `u` unten (die Größe `name`). Ein Wert ist ein Text, `null` (nur der Teilstrich) oder eine Lücke; im Bild erscheint eine Lücke als rotes Fragezeichen. `bis` ist das rechte Ende (über 100 erst ab M, der Teil über 100 % ist schraffiert), `gefuellt` färbt das Band bis zu diesem Prozentsatz. Heißt die Skala wie die Einheit („Mitglieder“), zeigt das Band an den Marken nur die Zahl.

Als Eingabe: `format: "tabelle"` mit `tabelle: { "art": "prozentband", … }` und denselben Feldern. Jede Lücke steht wie bei der Dreisatztabelle unter `luecken` und wird als Zahlfeld am Teilstrich gezeigt.

Sonst nutzt das Kapitel die Dreisatztabelle aus 6.7 (`tabelle.art: "dreisatz"`; ist der Prozentsatz gesucht, steht „Prozent“ rechts), das Hunderterfeld (`bild.art: "bruch"`, `form: "hundert"`), Streifendiagramm, liegende Säulen als Balkendiagramm (`bild.art: "saeulen"`, `liegend: true`), Kreisdiagramm und `format: "streifenfaerben"` aus 6.8.

Nachweise in 7.7 (tools/pruefe-prozent.mjs): Gleichungen als Text (`"80 : 100 · 25 = 20"`), `tabelle` (Dreisatztabelle), `band` (jede Lücke am Prozentband), `umwandeln` (Bruch, Dezimalzahl, Prozent), `paare`, `ordnung`, `feld` (gefärbte Felder im Hunderterfeld), `rolle` (welche Angabe Ganzes, Teil oder Prozentsatz ist), `max` (die angekreuzte Antwort gehört zum größten Wert), `lesen` (Anteil oder Winkel aus dem Diagramm), `faerben`, `runden` (gerundetes Ergebnis, nur E), `wert`, `urteil` und `frei`.

Regeln, die die Prüfung in 7.7 erzwingt: „Grundwert“, „Prozentwert“ und „Prozentsatz“ erst ab G, „Prozentpunkte“ nur auf E, nie „Prozentstreifen“. Auf F hat jede Aufgabe ein Bild oder ein Gerüst, auf G mindestens drei je Lernziel. Am Prozentband stehen die Marken von links nach rechts, 0 % und 100 % sind dabei, und die Beschriftungen einer Reihe haben nebeneinander Platz. Operator am Satzanfang und einfache Sätze auf F und G gelten weiter.

## Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066)

Kein neues Antwortformat, aber vier neue Bilder (`src/schueler/zufallsbilder.js`):

- `bild: { "art": "gluecksrad", "felder": [{ "name": "rot" }, { "name": "7" }, { "name": "blau", "winkel": 150 }] }`. `name` ist ein Farbname (rot, blau, grün, weiß, lila, orange; im Feld steht der Anfangsbuchstabe) oder eine Zahl. Die Felder beginnen oben und laufen im Uhrzeigersinn. Ohne `winkel` sind alle Felder gleich groß; mit `winkel` hat jedes Feld einen (ganze Grad, mindestens 30°, zusammen 360°). 2 bis 12 Felder. Dasselbe Bild steht klein als Bildkarte an einer Antwort (`optionen[].bild`).
- `bild: { "art": "urne", "gefaess": "Beutel", "kugeln": ["rot", "rot", "blau", "7"] }` in der Reihenfolge, in der die Kugeln im Bild liegen. 2 bis 24 Kugeln, auf F höchstens 12.
- `bild: { "art": "wuerfel", "augen": [3, 5] }` zeigt ein bis drei geworfene Würfel, `{ "art": "wuerfel", "flaechen": ["1", …, "6"] }` die sechs Flächen eines Würfels nebeneinander (Zahlen oder Farben).
- `bild: { "art": "muenzen", "seiten": ["Kopf", "Zahl"] }` zeigt ein bis vier Münzen.

Eine Versuchsreihe steht als `daten` (Kopf und Zeilen) unter dem Text. Die Tabelle für zwei Würfel ist die allgemeine `tabelle` mit Lücken (7 Spalten, 6 Zeilen).

Neu im Format `zahl`: `auch` (Liste weiterer richtiger Werte, bisher nur in Teilaufgaben des Überschlags). In Kapitel 8 trägt es bei gerundeten Prozentangaben den Wert mit einer Nachkommastelle (`loesung: 33`, `auch: ["33,3"]`).

Nachweise in 7.8 (tools/pruefe-zufall.mjs): Gleichungen als Text, `laplace` (Ergebnisliste und Regel des Ereignisses; `als` bruch, dezimal, prozent, guenstig, moeglich oder stufe für sicher, möglich, unmöglich), `verschiedene` (Anzahl oder Liste der möglichen Ergebnisse), `zweifach` (zwei Geräte, auch `als: "menge"`), `menge`, `treffer` (Mehrfachauswahl der günstigen Ergebnisse), `liste`, `paarliste`, `paarweise`, `beschreibung`, `karte` und `gleichgross` (Bildkarten), `fair` und `haelfte` (faires Spiel), `haeufigkeit` (aus der Datentabelle), `anteil`, `quotient`, `runden`, `max`, `ordnung`, `wert`, `urteil` und `frei`. Eine Regel ist ein Objekt wie `{ "gerade": true }`, `{ "groesser": 4 }`, `{ "in": ["rot", "blau"] }`, `{ "nicht": { "prim": true } }` oder bei zwei Geräten `{ "summe": 7 }`, `{ "pasch": true }`.

Regeln, die die Prüfung in 7.8 erzwingt: „Ereignis“, „Laplace“ und „relative Häufigkeit“ erst ab G, „Gegenereignis“ und P(…) erst ab M, Mengenklammern nur auf E. In 7.8.2 und 7.8.3 stehen auf F und G keine Prozentangaben und keine Dezimalzahlen. Gerundet wird nur auf E. Mit verschieden großen Feldern rechnet erst M. Das Zufallsgerät im Nachweis muss zum Bild oder zum Text passen. Auf F hat jede Aufgabe ein Bild oder eine Tabelle, auf G mindestens drei je Lernziel. Heftaufgaben gibt es erst ab M. Nie „Urne“, „Baumdiagramm“, „Pfadregel“ oder „Erwartungswert“.

## Klasse 8, Kapitel 1 „Terme und Gleichungen“ (ADR 0068)

Der Pool entsteht mit `node tools/erzeuge-klasse-8.mjs` aus `tools/jahresplan-klasse-8.mjs` und den Erzeugern `tools/aufgaben/8-1-*.mjs`. `npm run pool` baut und prüft ihn mit.

| Feld | Inhalt |
|---|---|
| `form: "faktorisiert"` | Bei `format: "term"`: Die Antwort muss ein Produkt sein, und in keiner Klammer darf ein gemeinsamer Zahlfaktor stehen. Eine gleichwertige Summe ist fast richtig (`term-nicht-faktorisiert`). |
| `form: "formel"`, `vor` | Bei `format: "term"`: Umstellen einer Formel. `vor` steht fest vor dem Feld (`"b ="`), `loesung` ist die rechte Seite, `variablen` nennt die erlaubten Buchstaben. |
| `bruch: true`, `anzeige` | Bei `format: "gleichung"`: Bruchgleichung. `anzeige` ist die Gleichung mit gestapelten Brüchen (`"{12⁄x−2} = 4"`, ohne Leerzeichen in der Klammer), `gleichung` dieselbe mit Geteiltzeichen (`"12 : (x−2) = 4"`). |
| `vorab` | Teile vor der Kette: `{ art: "zahl", text, vor, loesung, typischeFehler? }` für die verbotene Zahl, `{ art: "wahl", text, optionen }` für Definitionsmenge oder Hauptnenner, `{ art: "term", text, loesung }` für einen Hauptnenner mit Variable. |
| `zeichen`, `gedreht`, `zeichenwahl` | Bei `format: "gleichung"` mit `weg: "ergebnis"`: Ungleichung. `anzeige` zeigt sie mit ihrem Zeichen. `zeichen` ist `<`, `>`, `≤` oder `≥`, `gleichung` die zugehörige Gleichung für die Grenze. `gedreht: true`, wenn das Zeichen auf dem Musterweg dreht. `zeichenwahl` nennt die Zeichen zur Auswahl im Ergebnis. |
| `variable` | Die Variable einer Gleichung, wenn sie nicht x heißt (zum Beispiel `"b"` beim Einsetzen in eine Formel). |
| `bild.art: "termfeld"` | `{ oben: [Glied], links: [Glied], zellen?: [[Text]] }`: ein Rechteck aus Feldern. `"?"` in einer Zelle ist das gesuchte Teilprodukt. |
| `bild.art: "ungleichungsbild"` | `{ von, bis, grenze, richtung: "links" oder "rechts", voll }`: Zahlengerade mit markiertem Bereich. `voll: true` zeichnet den Punkt gefüllt. |

Nachweise in 8.1 (tools/pruefe-terme8.mjs), nachgerechnet mit Brüchen aus großen ganzen Zahlen: `bruchfrei` (die Gleichung nach „mal Hauptnenner“: `gleichung`, `mal`), `bruchloesung`, `verboten` (die Zahlen, die den Nenner zu null machen), `formel` (die umgestellte Formel: `gleichung`, `nach`; geprüft durch Einsetzen), `wert`, `loesung`, `glumformung`, `glpaare`, `ungleichung`, dazu die Nachweise aus 7.3 und 7.4. Ein Text der Form `"a = b"` wird als Gleichheit zweier Terme nachgerechnet.

Regeln, die die Prüfung in 8.1 erzwingt: Auf F hat jede Aufgabe ein Bild oder eine Tabelle und rechnet mit natürlichen Zahlen. Auf G keine Dezimalzahlen und keine Brüche. „umstellen“, „Definitionsmenge“ und „Produktgleichheit“ stehen erst ab M, „Scheinlösung“ nur auf E. Kein „Lösungsmenge“ und kein „L = {…}“. Auf F und G hat jede Zeile einen Satz mit höchstens 14 Wörtern. Bei Formeln kein Trapez, keine Zinsen und kein Kreis.

## Klasse 8 Kapitel 2: Umfang und Flächeninhalt (ADR 0069)

Das Bildmodell `vieleck` aus Klasse 6 Kapitel 10 bekommt vier Zusätze: `achsen: true` macht aus dem Raster ein Koordinatensystem (Zahlen an beiden Achsen, keine Legende, nur ganze Koordinaten im ersten Quadranten). `punkte` mit `ecke: true` schreibt Namen an die Ecken. Ein Maß mit `linie: 'diagonale'` zeichnet eine gestrichelte Diagonale, mit `bei` (0 bis 1) und `seite` (1 oder −1) wird der Text entlang der Linie gesetzt. Eine Höhe mit `winkel: false` kommt ohne Zeichen für den rechten Winkel. `pfeile` zeigen im Faltbild die Faltrichtung.

Nachweise wie in Klasse 6 Kapitel 10 (`tools/pruefe-flaechen8.mjs` ruft den Prüfer mit `stufen` auf). Neu: `{ art: 'mass', groesse, zahl }` nimmt die Maßzahl einer gegebenen oder berechneten Größe als Zahl. Die Formeln kennen zusätzlich `drachen` und `raute` (Maße `e`, `f`, für den Umfang `a`, `b`). Auf F und G hat eine Größe kein `einheiten`, ab M wählt das Kind die Einheit.

## Klasse 8 Kapitel 3: Lineare Funktionen (ADR 0070)

Das Bildmodell `gitter` bekommt zwei Zusätze. `dreiecke: [{ a: [x, y], dx, dy, tx?, ty? }]` zeichnet ein Steigungsdreieck: von `a` um `dx` waagrecht, dann um `dy` senkrecht bis zur Geraden; `tx` und `ty` sind die Zahlen an den beiden Seiten. Eine Linie mit `stil: 'farbe'`, `'zweite'` oder `'dritte'` ist eine farbige Gerade (blau, orange, grün); mehrere Geraden tragen die Namen g, h und k. Funktionen ohne Sachzusammenhang stehen im Gitter mit `achsen: true` und `ursprung` (vier Quadranten, 1 Kästchen = 1), Sachaufgaben im Schaubild mit `skala` (nur erster Quadrant). Eine Gerade zeichnet das Kind mit `eingabe: 'linie'`: zwei Gitterpunkte antippen, jedes Paar auf der richtigen Geraden zählt (`bedingung`, `beispiel`). Die Funktionsgleichung ist auf F und G eine Aufgabe im Format `luecken` (y = ☐x + ☐), ab M das Format `term` mit `vor: 'y ='` und `form: 'frei'`.

Nachweise in 8.3 (`tools/pruefe-funktionen8.mjs`), nachgerechnet mit Brüchen: `wert` (ein Wertepaar zu `m` und `b`, gesucht `y`, `x` oder `b`), `liegt` (Punktprobe), `lueckengl` und `termgl` (die Gleichung passt zu `m` und `b`), `zeichnen` und `bildgerade` (die gezeichnete Gerade), `steigung` (am Steigungsdreieck oder aus zwei Punkten), `durch` (Gerade durch zwei Punkte), `parallel`, `senkrecht` und `lage`, `punkte` und `tabelle` (Wertepaare), `ablesen` (ein Wert am Schaubild, mit `einteilung`), `eindeutig` (Funktion oder nicht), `verlauf`, `abschnitt` und `rate` (Schaubilder mit Abschnitten), dazu `urteil` und `frei`.

Regeln, die die Prüfung in 8.3 erzwingt: Auf F hat jede Aufgabe ein Bild, eine Tabelle oder Bildkarten und rechnet mit natürlichen Zahlen. Auf G haben mindestens 3 von 6 Aufgaben ein Bild. Höchstens 3 Antworten auf F und G, 4 auf M, 5 auf E. Auf F und G hat jede Zeile einen Satz mit höchstens 14 Wörtern ohne Nebensatz. Kein f(x), kein „Graph“, kein „Ursprung“. Eine Heftaufgabe beginnt ihren Auftrag mit „Im Heft:“, steht nur auf M oder E und nie in einem Abstecher.

## Klasse 8 Kapitel 4: Lineare Gleichungssysteme (ADR 0071)

Das Format `gleichung` trägt mit `system: [Gleichung (1), Gleichung (2)]` ein Gleichungssystem. `gleichung` ist dann die Gleichung mit einer Variablen nach dem Ansatz, `loesung` ihr Wert. Die Teile stehen in dieser Reihenfolge: `fuer`, `vorab`, Kette oder Lösung, `paar`, `punktprobe`, `antwort`.

| Feld | Bedeutung |
|---|---|
| `ansatz: true` | Die erste Zeile der Kette tippt das Kind selbst. Jede Gleichung zählt, die zu `gleichung` gleichwertig ist, auch ein Vielfaches. `ansatzFehler: [{ gleichung, fehlvorstellung }]` nennt typische falsche Ansätze. |
| `weg` | `"kette"` (Ansatz und Umformungskette), `"ergebnis"` (nur der Wert) oder `"paar"` (nur das Zahlenpaar, zum Beispiel beim Probieren). |
| `paar` | `{ loesung: [x, y], text, typischeFehler: [{ wert: [x, y], fehlvorstellung }] }`: das Zahlenpaar in zwei Feldern. |
| `punktprobe: true` | Das Kind setzt das Zahlenpaar in beide Gleichungen ein und tippt vier Werte (links und rechts von (1), links und rechts von (2)). |
| `vorab` | Auswahlteile vor der Rechnung, bei Sachaufgaben „Wähle das passende Gleichungssystem“. |
| `fuer`, `antwort` | Wie in Klasse 7 Kapitel 4. Bei einem System steht `fuer` („wofür x und y stehen“) vor `vorab`. |
| `tasten` | Die Variablen auf der Tastenleiste, hier `["x", "y"]`. |

Im Format `gitter` zeichnet `eingabe: "linien"` zwei Geraden: Das Kind tippt für jede Gerade zwei Gitterpunkte an. `bedingungen` nennt beide Geraden, die Reihenfolge der Eingabe ist frei. `nachfrage: { text, optionen }` ist eine Auswahl nach dem Zeichnen (der Schnittpunkt oder die Zahl der Lösungen); erst beides zusammen ist die Antwort. Zeigt ein Bild zwei gleiche Geraden, trägt die eine Linie den Namen „g, h“.

Nachweise in 8.4 (`tools/pruefe-lgs8.mjs`): Der Prüfer liest die Gleichungen als Text, bestimmt ihre Vorzahlen durch Einsetzen, löst das System selbst mit Brüchen und vergleicht. Arten: `system` (Lösung als Zahlenpaar, Lücke, Wert oder Option), `ansatz` und `ansatzoption`, `erfuellt` und `auswert` (Zahlenpaar einsetzen), `wertetab` und `tabellen`, `anzahlpaare`, `lueckengl`, `termgl`, `gleichegleichung`, `gleicheoption`, `punktegl`, `zeichnen`, `linien`, `bildsystem`, `bildkarte`, `optionsysteme`, `wegfall` (welche Variable beim Addieren oder Subtrahieren wegfällt), `anzahl`, `bildanzahl`, `kartenanzahl`, `zuordnunganzahl`, `keineloesung`, `parallelzu`, dazu `urteil` und `frei`.

Regeln, die die Prüfung in 8.4 erzwingt: Zahlenpaar (x; y), Schnittpunkt S(x|y), kein L = {…}. Auf F hat jede Aufgabe ein Bild oder eine Wertetabelle, rechnet mit natürlichen Zahlen und hat keine Umformungskette. Auf G gibt es keine Brüche, mindestens 3 von 6 Aufgaben haben ein Bild. In 4.3 bis 4.5 haben ab G mindestens 2 von 6 Aufgaben je Stufe eine Punktprobe. Höchstens 3 Antworten auf F und G, 4 auf M, 5 auf E. Eine Heftaufgabe beginnt mit „Im Heft:“ und steht nur auf M oder E.

## Klasse 8 Kapitel 5: Prozente und Zinsen (ADR 0072)

Das Kapitel bringt kein neues Format und keinen neuen Bildtyp. Es nutzt `zahl`, `luecken`, `auswahl` und `tabelle` (Dreisatztabelle, Prozentband, schlichte Tabelle) aus Klasse 7 Kapitel 7, als Bilder die Dreisatztabelle, das Prozentband und die Wertetabelle (`wertetabellen`). Das Prozentband darf hier auf allen Stufen über 100 % hinausgehen, die Dreisatztabelle braucht keine Spalte „Prozent“ (Zeit und Zinsen).

Der Hinweis auf den Taschenrechner ist eine eigene Textzeile vor dem Auftrag: „Du darfst den Taschenrechner nutzen.“ Er steht ab M in jeder Aufgabe und auf F und G nie.

Nachweise in 8.5 (`tools/pruefe-zinsen8.mjs`, aufbauend auf `tools/pruefe-prozent.mjs`): Rechnungen als Text, `runden`, `max`, `wert`, `urteil`, `frei`, `tabelle` und `band` wie in Klasse 7 Kapitel 7; gerundet wird hier ab M. Neu sind drei Arten, die der Prüfer mit ganzen Zahlen beliebiger Länge nachrechnet:

| Art | Bedeutung |
|---|---|
| `zinseszins` | `{ k, p, n, wert }` oder `{ k, ps, wert }`: Das Kapital `k` wächst `n` Jahre lang mit `p` % (oder mit den Zinssätzen `ps`, ein Jahr je Satz) auf `wert`, gerundet auf Cent. `rueck: true`: `wert` steht in der Aufgabe, `k` ist gesucht. `zwischen: true`: Zwischenergebnis. `still: true`: belegt die Lösung nur, wenn es passt. |
| `schwelle` | `{ k, p, ziel, n }`: Nach `n` Jahren ist das Kapital zum ersten Mal mindestens `ziel`. |
| `tage` | `{ von: [Tag, Monat], bis: [Tag, Monat], tage }`: Zinstage nach der Bankregel (jeder Monat 30 Tage). Beide Daten stehen als „12. März“ im Text. |

Regeln, die die Prüfung in 8.5 erzwingt: Auf F hat jede Aufgabe ein Bild oder eine Tabelle, nur bequeme Prozentsätze, ganze Zahlen und Geld mit ,50, keinen Anforderungsbereich III. Auf F und G gibt es keine Prozentsätze mit Komma, kein Runden, keinen Faktor und keine Formel mit Buchstaben; Zinseszinsen gehen dort auf Cent auf. Prozentpunkte, der Dispokredit und zwei Daten stehen nur auf E. Wer 365 Tage nennt, nennt auch 360. Es heißt „Zinsen“ und „Zinssatz“; „Zins“, „Zinsfuß“, „Rendite“, „Verzinsung“, „Promille“ und „p. a.“ kommen nicht vor. Muss gerundet werden, nennt der Auftrag die Stelle. Eine Heftaufgabe steht nur auf M oder E.


## Klasse 8 Kapitel 6: Prismen (ADR 0076)

Das Kapitel bringt kein neues Format. Es nutzt `auswahl` (auch mit Bildkarten), `zahl`, `luecken`, `tabelle`, `groesse` und `gitter`. Erweitert sind zwei Bildtypen:

| Bild | Neu |
|---|---|
| `bild.art: "koerper"`, `form: "prisma"` | `grund: [[x, y]]` ist die Grundfläche als Vieleck gegen den Uhrzeigersinn in der Einheit `einheit`, `h` die Körperhöhe. Die Grundfläche liegt vorn, die Körperhöhe läuft nach hinten; mit `liegend: true` wird das so gezeigt, sonst steht das Prisma auf der Grundfläche. Die Ecken heißen vorn A, B, C … und hinten weiter im Alphabet. `masse: [{ von, bis, t, innen }]` beschriftet eine Kante zwischen zwei Ecken, außen an der Kante oder mit `innen` in der Fläche. `hoehen: [{ von, bis, t, seite }]` zeichnet eine gestrichelte Strecke in der Grundfläche: mit `t` als Höhe mit rechtem Winkel und Maß, ohne `t` als Trennlinie. `karo: true` legt Kästchen von 1 Einheit in die Grundfläche. `verdeckt: "ohne"` lässt die verdeckten Kanten weg; der Erzeuger setzt das bei Grundflächen mit Einbuchtung und beim Haus mit Höhe, wenn das Bild Maße trägt. Das alte Prisma mit `n` und `r` (regelmäßiges Vieleck) bleibt. |
| `bild.art: "netz"` | `flaechen: [[[x, y]]]` sind die Flächen des Netzes als Vielecke in der Einheit `einheit`, dazu `masse: [{ von, bis, t }]` zwischen zwei Punkten. |

Nachweise in 8.6 (`tools/pruefe-prismen8.mjs`): Rechnungen als Text mit Einheiten, `wert`, `urteil`, `vergleich` und `frei` wie in den Kapiteln davor. Die Grundfläche eines Nachweises ist immer das Vieleck `grund` mit der Körperhöhe `h`; der Prüfer rechnet aus den Ecken selbst.

| Art | Bedeutung |
|---|---|
| `prisma` | `{ grund, h, was, wert }`: `was` ist `grundflaeche`, `umfang`, `mantel`, `oberflaeche` oder `volumen`. |
| `bild` | Dasselbe für das Prisma im Bild der Aufgabe. |
| `prismazahl` | `{ n, was, wert }`: Zahl der Ecken, Kanten, Flächen oder Seitenflächen eines Prismas mit einem n-Eck als Grundfläche. |
| `istprisma`, `bildist`, `grundform` | Der Körper im Bild ist ein Prisma (oder nicht); die richtige Antwort nennt die Form der Grundfläche. |
| `prismakarten` | Unter den Bildkarten ist genau die richtige ein Prisma (`nicht: true`: genau die richtige ist keins), auf Wunsch mit `ecken` der Grundfläche und `liegend`. |
| `kante`, `flaeche` | Die markierte Kante oder Fläche im Bild ist die Körperhöhe, eine Kante der Grundfläche, eine Grundfläche oder eine Seitenfläche. |
| `netzteil`, `netzkarten`, `netzfaltet`, `netzfehlt`, `netzzahl` | Das Netz im Bild oder auf den Karten gehört zum Prisma `grund`, `h`: Es lässt sich falten (oder nicht), eine Fläche fehlt, Zahl und Maße der Flächen stimmen. |
| `schraeg8` | `{ grund, h, o, frage, wert }`: Schrägbild im Karogitter mit dem Ursprung `o`. `frage` ist `tiefe`, `breite`, `hoehe` oder `verdeckt`. Mit `ecken` oder `kanten` prüft der Prüfer die Punkte und Linien, die das Kind im Gitter ergänzt; `fehler: "durchgezogen"` gehört zu Aufgaben mit einem falschen Schrägbild. |
| `verdeckt` | `{ was, wert }`: Zahl der verdeckten Kanten oder Flächen des Prismas im Bild. |
| `karten` | `{ was: "volumen", regel: "max" oder "min" }`: Die richtige Bildkarte hat das größte oder kleinste Volumen. |

Regeln, die die Prüfung in 8.6 erzwingt: Es gelten die Regeln von Klasse 6 Kapitel 6 (Bild auf F, kein Anforderungsbereich III auf F, Einheiten in jeder Rechnung). Dazu: Auf F steht keine Formel mit Buchstaben. Im Text stehen höchstens zwei Stellen nach dem Komma. Der Taschenrechner, der Satz des Pythagoras und Wurzeln kommen nicht vor, schiefe Prismen nur in 6.1 auf E. Es heißt „Körperhöhe“, nicht „Höhe des Prismas“. Heftaufgaben stehen erst ab G. Die Ecken der Grundfläche laufen gegen den Uhrzeigersinn, Kästchen in der Grundfläche gibt es nur auf F und G bei ganzen Maßen. Eine Höhe in der Grundfläche steht senkrecht auf einer Seite oder auf einer Trennlinie zwischen zwei Ecken. Ein Karogitter ist höchstens 20 Kästchen breit und 16 hoch, und jede Ecke eines Schrägbilds liegt auf einem Gitterpunkt. Ein typischer Fehler beim Netz darf selbst kein Netz ergeben.

## Klasse 8 Kapitel 7: Daten (ADR 0077)

| Feld | Inhalt |
|---|---|
| `format: "boxplot"` | Boxplot zeichnen: `skala: { von, bis, schritt, fein }` (`schritt` beschriftet, `fein` ist der Abstand der Teilstriche zum Antippen), `einheit`, `loesung: [Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum]`, `typischeFehler: [{ werte: [5 Zahlen], fehlvorstellung }]`. Die Eingabe sind die fünf gesetzten Werte, mit Semikolon getrennt. |
| `datensatz` | Wie in 6.8, dazu die Bedingungen `minimum`, `maximum`, `modalwert`, `unteresQuartil`, `oberesQuartil`. |
| `bild.art: "liniendiagramm"` | `{ titel?, einheit, max, schritt, fein?, ab?, teilung?, punkte: [Namen], reihen: [{ name?, werte }] }`. Die Werte folgen den Punkten von links nach rechts. |
| `bild.art: "boxplot"` | `{ einheit, skala: { von, bis, schritt, fein }, plots: [{ name?, werte: [5 Zahlen] }] }`. Mehrere Boxplots stehen übereinander an derselben Skala. |
| `bild.art: "rangliste"` | `{ werte: [Texte], einheit?, plaetze?, mitte?, haelften? }`: Kärtchenreihe; `plaetze` schreibt Platznummern darunter, `mitte` hebt das mittlere Kärtchen hervor, `haelften` klammert die untere und die obere Hälfte. |
| `bild.art: "symbolbild"` | `{ titel, einheit, teile: [{ name, wert, faktor }] }`: je Teil ein Symbol mit Namen und Zahl, um `faktor` breiter und höher. Nur in 8.7.2-V2. |
| `bild.art: "bildpaar"` | `{ bilder: [{ name, bild }, { name, bild }] }`: zwei Diagramme untereinander, jedes mit seinem Namen als Überschrift. |
| `bild.art: "saeulen"`, `"liniendiagramm"` | Dazu `ab` (die Achse beginnt nicht bei 0) und `teilung` (ungleiche Teilung der Achse). Beides nur in 8.7.2-V2. |

Nachweise in 8.7 (`tools/pruefe-daten.mjs`): Gleichungen als Text, `kenngroesse` (dazu `was`: modalwert, unteresQuartil, oberesQuartil, quartilsabstand), `zaehlen`, `anteil`, `urteil` und `frei` wie in 6.8. Neu:

| Art | Bedeutung |
|---|---|
| `haeufigkeit`, `klasse` | Die Häufigkeit eines Werts oder einer Klasse („von … bis unter …“) in der Urliste. |
| `fuenf` | Die fünf Kenngrößen eines Boxplots: aus den Werten der Aufgabe berechnet, mit `gegeben: true` aus der Tabelle der Aufgabe gelesen, mit `plot` am Boxplot im Bild geprüft, mit `falsch: true` absichtlich abweichend. |
| `boxlesen` | Ein am Boxplot abgelesener Wert oder ein Unterschied zweier Werte (Spannweite, Quartilsabstand). |
| `saeule`, `linie` | Ein in einem Säulen- oder Liniendiagramm abgelesener Wert, auch der größte oder kleinste. |
| `verlauf`, `anstieg`, `hoeher` | Der Verlauf zwischen zwei Punkten (steigt, fällt, gleich), die Größe eines Anstiegs und wie oft eine Reihe über der anderen liegt. |
| `achse`, `teilung` | Wo die Achse beginnt und ob ihre Teilung gleichmäßig ist. |
| `ordnung`, `rang` | Die richtige Reihenfolge der Kärtchen und der Wert auf einem Platz der Rangliste. |

Sprachregeln, die die Prüfung erzwingt: kein „Schaubild“, „Kennwert“, „Median“ oder „Durchschnitt“; „Modalwert“ ab G, „Quartilsabstand“ und „Klasse“ ab M, „Ausreißer“ nur auf E; höchstens 9 Werte auf F, 15 auf G, 20 auf M und 30 auf E; Heftaufgaben nur auf M und E.

## Klasse 9 Kapitel 1: Potenzen. Wurzeln (ADR 0078)

| Feld | Inhalt |
|---|---|
| `format: "term"`, `wurzel: true` | Die Term-Eingabe bekommt die Taste √. Die Lösung ist fertig vereinfacht (kein Quadratfaktor unter einer Wurzel). Ein gleichwertiger, aber nicht fertiger Term gibt `nachbessern: 'term-wurzel'`. |
| Lücke `hoch` | Eine Lücke direkt hinter einer Zahl, deren Name mit `hoch` beginnt, steht klein oben als Hochzahl (`10{{hoch}}`). |
| `knapp` | An einer Zahl- oder Lückenlösung beim Runden: Ein Wert genau `knapp` daneben (zum Beispiel `"0,01"`) ist „fast richtig“ und kostet keinen Versuch. |
| Dezimalzahl | Höchstens sechs Nachkommastellen (vorher vier). |
| Text | Wurzeln stehen als „√50“, „√(9⁄16)“, „∛27“, „⁴√16“; das Dashboard zeichnet den Strich über dem Radikanden und den Wurzelexponenten klein links oben. |
| `bild.art: "rechtecke"` | `{ figuren: [{ b, h, raster?, oben?, links?, innen?, name? }] }`: Quadrate und Rechtecke nebeneinander; `b` und `h` sind Kästchen zum Zeichnen, die Texte stehen daran. |
| `bild.art: "wurzelwuerfel"` | `{ teile?, kante?, volumen? }`: ein Würfel im Schrägbild, mit `teile` aus so vielen kleinen Würfeln je Kante (bis 6). |
| `bild.art: "leiter"` | `{ von, bis, striche: [{ x, oben, unten }], marke?: { x, text } }`: Zahlenstrahl mit Quadratzahlen oben und ihren Wurzeln unten. |
| `bild.art: "quadrattafel"` | `{ von, bis, hoch: 2 \| 3, markiert?, offen? }`: Tafel n und n² (oder n³), höchstens zwölf Spalten; offene Spalten zeigen „?“. |
| `bild.art: "wurzelkarten"` | `{ gruppen: [{ anzahl, text }], zeichen? }`: Gruppen gleicher Karten mit einer Wurzel, dazwischen + oder −. |
| `bild.art: "potenzreihe"` | `{ basis, bis, offen? }`: Stufe k zeigt basis^k Punkte (höchstens 64), darunter der Wert oder „?“. |

Nachweise in 9.1 (`tools/pruefe-wurzeln9.mjs`, genau gerechnet mit `tools/wurzel9.mjs`): Gleichungen als Text (auch mit Wurzeln, Zehnerpotenzen und Einheiten mit Vorsatz), dazu:

| Art | Bedeutung |
|---|---|
| `wert` | Die Lösung (Zahl, Term oder richtige Antwort) hat den Wert von `term`. |
| `rechnung` | Jede Zeile in `zeilen` ist eine Gleichung, die mit den Lösungen der Lücken stimmt. |
| `zwischen`, `quadratnachbarn`, `zwischenwahl` | Die Lücken sind die ganzen Zahlen direkt unter und über `term`, oder die Quadratzahlen darum. |
| `ganz`, `naechste` | Eine Lösung ist ganzzahlig, oder die ganze Zahl, die am nächsten an `term` liegt. |
| `runden` | Die Lösung ist `term` auf `stellen` Nachkommastellen gerundet. |
| `heron` | Die Tabelle folgt dem Heron-Verfahren für die Wurzel aus `a`. |
| `form` | Die Lücken `a` (Vorzahl) und `hoch` (Hochzahl) sind wissenschaftlich oder technisch. |
| `urteil` | „Stimmt.“ ist genau dann richtig, wenn `von` = `behauptet`; sonst nennt die richtige Antwort den Wert von `von`. |
| `aussagen`, `paare` | Jede angekreuzte Aussage stimmt, jede andere nicht; jedes Paar beim Zuordnen hat links und rechts denselben Wert. |
| `extrem`, `gleichwertig` | Die größte oder kleinste Zahl; zwei Terme haben für alle positiven Werte denselben Wert. |
| `rational`, `periodisch`, `abbrechend`, `periodebruch` | Rational oder irrational, die Art der Dezimalzahl und die periodische Dezimalzahl als Bruch. |
| `quadratfaktor`, `fertig` | Die größte Quadratzahl als Faktor; der Term ist fertig vereinfacht. |
| `frei` | Nur mit `grund`, wo sich nichts nachrechnen lässt. |

Regeln, die die Prüfung in 9.1 erzwingt: auf F keine negativen Zahlen; Heftaufgaben nur auf M und E; Variablen unter der Wurzel und „wurzelfrei“ nur auf E, dort mit „Alle Variablen stehen für positive Zahlen.“; nie „Taschenrechner“; jede getippte Lösung erkennt das Dashboard als richtig.

## Klasse 9 Kapitel 2: Quadratische Gleichungen (ADR 0079)

| Feld | Inhalt |
|---|---|
| `format: "loesungen"` | Die Lösungen einer Gleichung in zwei Feldern (x₁ und x₂) mit den Schaltern „Nur eine Lösung“ und „Keine Lösung“. `loesungen` ist eine Liste aus keinem, einem oder zwei Texten wie im Heft: `"3"`, `"−2,5"`, `"7⁄2"`, `"−2 + √5"`. Die Reihenfolge ist gleichgültig. |
| `typischeFehler` bei `loesungen` | `[{ werte: [...], fehlvorstellung }]`: eine Menge falscher Lösungen statt eines einzelnen Werts. Ohne Eintrag erkennt das Dashboard selbst „nur eine von zwei Lösungen“ (`quad-loesung-vergessen`) und „alle Vorzeichen vertauscht“ (`quad-loesung-vorzeichen`). |
| `wurzel: true` | Die Eingabe bekommt die Taste √ (nur auf E). Die Lösung ist fertig vereinfacht; `4 + √18` statt `4 + 3√2` gibt `nachbessern: 'term-wurzel'`. |
| `variable` | Der Name der Variable vor den Feldern, Standard `x`. |
| Eingabe | `{ anzahl: 0 \| 1 \| 2, werte: [Text, Text] }`. Ein leeres oder unlesbares Feld (`lsg-lesen`) und dieselbe Zahl in beiden Feldern bei genau einer Lösung (`lsg-doppelt`) kosten keinen Versuch. |
| Text | Ein Bruchterm steht als `{12⁄x−2}` (Zähler⁄Nenner in geschweiften Klammern, ohne Leerzeichen) und wird gestapelt gezeichnet. Unter einer Wurzel darf eine Klammerebene stehen: `√(({p⁄2})² − q)`. |
| `daten` | In 9.2 zählt eine Tabelle (`daten` oder Format `tabelle`) auf F und G als Bild. |

Nachweise in 9.2 (`tools/pruefe-quadrat9.mjs`, genau gerechnet mit `tools/wurzel9.mjs`; der Prüfer löst jede Gleichung selbst):

| Art | Bedeutung |
|---|---|
| `quad` | `{ gleichung, loesungen }`: Die Gleichung (höchstens zweiten Grades) hat genau diese Lösungen. |
| `bruchgl` | `{ gleichung, mal, bruchfrei, verboten, loesungen }`: Die Bruchgleichung, mit `mal` multipliziert, ergibt `bruchfrei`; die verbotenen Zahlen fallen weg. |
| `wurzelgl` | `{ gleichung, quadriert, loesungen, schein }`: Jede Lösung der quadrierten Gleichung wird in die Ausgangsgleichung eingesetzt. |
| Zusätze zu diesen dreien | `luecken`, `welche` (`positiv`, `negativ`, `gross`, `klein`, `einzige`), `ausdruck` (Term in x für eine Zahl, die aus einer Lösung folgt), `luecke` oder `teil`. |
| `anzahl`, `urteil` | Die Antwort ist die Anzahl der Lösungen; „Stimmt.“ ist genau dann richtig, wenn die behaupteten Lösungen stimmen. |
| `probe`, `seiten` | Die Zahl löst die Gleichung (oder nicht); die Werte beider Seiten stehen in den Lücken. |
| `wert`, `rechnung` | Die Lösung hat den Wert des Terms; jede Zeile stimmt mit den Lösungen der Lücken, mit Variablen für jede Zahl. |
| `wtab`, `verboten`, `vieta` | Die Tabelle zeigt die Werte des Terms; genau diese Zahlen machen einen Nenner zu 0; Summe und Produkt der Lösungen. |
| `aussagen`, `paare`, `frei` | Jede Aussage einzeln; jedes Paar beim Zuordnen (`was`: `loesungen`, `anzahl`, `gleichung`, `wert`, `identisch`, `einsetzen`); `frei` nur mit `grund`. |

Regeln, die die Prüfung in 9.2 erzwingt: F mit Bild oder Tabelle und ohne Anforderungsbereich III; auf F und G nur ganzzahlige Lösungen; Wurzeln in Lösungen nur auf E; Heftaufgaben nur auf M und E; nie „L = {…}“ und nie „Taschenrechner“; ℚ ab M, ℝ nur auf E; bei Bruch- und Wurzelgleichungen sucht der Prüfer alle ganzen und halben Zahlen von −60 bis 60 ab, ob eine Lösung fehlt; jede getippte Lösung erkennt das Dashboard als richtig.

## Klasse 9 Kapitel 3: Ähnlichkeit (ADR 0080)

| Feld | Inhalt |
|---|---|
| `bild.art: "figur"` | Die maßstabsgetreue Figur aus Klasse 7 (ADR 0044). Neu ist an einem Maß `ebene: 1 \| 2`: Das Maß steht an einer eigenen Maßlinie mit Endstrichen neben der Strecke, Ebene 2 weiter außen. In der V-Figur des Strahlensatzes steht so SB außen neben SA und AB. Mit unsichtbaren Punkten (`zeigen: false`) steht ein Maß auch neben der Figur, zum Beispiel die Höhe eines kleinen Dreiecks. |
| `format: "gitter"`, `eingabe: "punkte"` | Wie in Klasse 5. Ein typischer Fehler hat lauter verschiedene Punkte auf dem Blatt; einen doppelten Punkt könnte das Kind gar nicht setzen. |

Nachweise in 9.3 (`tools/pruefe-aehnlich9.mjs`; der Prüfer misst Längen und Winkel in der Figur im Maßstab der angeschriebenen Längen nach, mm bis km, höchstens 1,5 % Abweichung):

| Art | Bedeutung |
|---|---|
| `mass`, `winkel` | `{ a, b, luecke? }` und `{ s, a, b, luecke? }`: Die Lösung ist die Länge ab oder der Winkel bei s, in der Figur gemessen. |
| `streckung`, `bildpunkt`, `zentrum` | Gitterpunkte sind die Bilder der Ecken bei der Streckung mit k (von `zentrum` aus oder an einem gesetzten Punkt `anker`); die Koordinaten des Bildpunkts; der gesetzte Punkt ist das Streckzentrum. |
| `faktor`, `gittermass`, `gitterflaeche` | Die Gitterfigur `nach` ist `von` mit dem Faktor k; Breite, Höhe oder Flächeninhalt einer Gitterfigur in Kästchen. |
| `aehnlich`, `figurwahl`, `rechteckwahl` | Zwei Vielecke der Figur sind (nicht) ähnlich, die Antwort beginnt mit „Ja“ oder „Nein“; genau ein Kandidat ist ähnlich. |
| `satz`, `satzpaare`, `winkelwahl`, `ecken` | Welcher Ähnlichkeitssatz (WW, sss, sws oder keiner) zu den Angaben im Bild passt; dasselbe für jede Zeile beim Zuordnen; welches Dreieck dieselben Winkel hat; welche Ecken einander entsprechen. |
| `strahlen` | `{ s, a, c, parallel }`: S, A, B und S, C, D liegen je auf einer Linie, AC und BD sind (nicht) parallel; eine Antwort „Ja“ oder „Nein“ passt dazu. |
| `rechnung`, `wert`, `urteil`, `menge` | Jede Zeile stimmt mit den Lösungen der Lücken; die Lösung hat den Wert des Terms; „Stimmt.“ genau dann, wenn der behauptete Wert stimmt; die Lücken enthalten genau die Werte der Terme. |
| `aussagen`, `paare`, `frei` | Werden in 9.3 nicht nachgerechnet (Aussagen über Ähnlichkeit in Worten); `frei` nur mit `grund`. Diese Aufgaben wurden von Hand gegengelesen. |

Regeln, die die Prüfung in 9.3 erzwingt: Jede Aufgabe auf F hat ein Bild und keinen Anforderungsbereich III; auf F nur ganze Zahlen (auch im Text), auf G ganz oder mit ,5, auf M höchstens eine Nachkommastelle; „Strahlensatz“, „Ähnlichkeitsfaktor“, „Ähnlichkeitssatz“, „Streckzentrum“ und „X-Figur“ erst ab M, „Umkehrung“ nur auf E; nie „Taschenrechner“ und nie „Pythagoras“; Heftaufgaben nur auf M und E; jede Gleichung im Text und in richtigen Antworten stimmt (außer in Zeilen, die eine Rechnung eines Kindes zitieren); jede getippte Lösung erkennt das Dashboard als richtig.

## Klasse 9 Kapitel 4: Satz des Pythagoras (ADR 0081)

| Feld | Inhalt |
|---|---|
| `taschenrechner: true` | Das Dashboard zeigt über der Aufgabe das Band „Taschenrechner erlaubt“. In 9.4 nur auf M und E. |
| `toleranz: 0.1` | Rundungstoleranz bei `zahl` und an einer Lücke: Ein Ergebnis, das 0,1 daneben liegt, gilt als richtig. Nur bei Aufgaben mit mehreren Rechenschritten; im Text steht dann „Runde erst am Ende auf eine Stelle nach dem Komma.“ |
| `bild.art: "figur"`, `flaechen` | Gefärbte Vielecke in der maßstabsgetreuen Figur: `flaechen: [{ ecken, t?, frage?, farbe? }]`. So entstehen die Quadrate über den Seiten; `t` steht in der Mitte („9 cm²“ oder ein gesuchtes „?“). |
| `bild.art: "koerper"`, `hilfspunkte` | `{ M: ["A", "C"] }`: Mittelpunkt der genannten Punkte. Ein Name zeigt den Punkt mit Namen (Richtung in `hilfsnamen`), mit „_“ davor bleibt er unsichtbar. |
| `bild.art: "koerper"`, `dreiecke`, `strecken`, `rechte` | `dreiecke: [["A", "C", "G"]]` färbt ein Hilfsdreieck im Körper. `strecken: [{ von, bis, t?, frage?, stil?: "hilfs", seite?: 1 \| −1 }]` zeichnet Strecken im Körper (Diagonalen, Höhe, Seitenhöhe). `rechte: [{ s, a, b }]` setzt das Zeichen für den rechten Winkel bei s, im Schrägbild verzerrt wie der Körper. |

Nachweise in 9.4 (`tools/pruefe-pythagoras9.mjs`; der Prüfer rechnet mit `tools/wurzel9.mjs` genau, misst Figuren im Maßstab ihrer angeschriebenen Längen und Flächen und rechnet Strecken im Körper aus dessen Maßen):

| Art | Bedeutung |
|---|---|
| `rechnung`, `wert` | Jede Zeile stimmt mit den Lösungen der Lücken (auch mit „≈“ für gerundete Werte); die Lösung hat genau den Wert des Terms, auch mit Wurzel. |
| `runden` | `{ term, stellen, luecke? }`: Die Lösung ist der Term, auf so viele Stellen nach dem Komma gerundet. |
| `dreieck`, `mass` | Das Dreieck der Figur hat seinen rechten Winkel bei `recht` (oder keinen); die Strecke ab der Figur ist so lang wie die Lösung. |
| `quadrat`, `umfang`, `inhalt` | Flächeninhalt und Umfang eines Vielecks der Figur. |
| `abstand`, `gitterquadrat` | Entfernung zweier Punkte im Koordinatensystem; Flächeninhalt einer Gitterfigur in Kästchen. |
| `koerper` | `{ von, bis, luecke? }`: Länge der Strecke im Körper, aus seinen Maßen gerechnet. |
| `tripel`, `art` | a² + b² = c² gilt (nicht) für die drei Zahlen, „Ja“ oder „Nein“ in der richtigen Antwort passt dazu; das Dreieck mit diesen Seiten ist rechtwinklig, spitzwinklig oder stumpfwinklig. |
| `urteil`, `aussagen`, `paare`, `frei` | „Stimmt.“ genau dann, wenn der behauptete Wert der Term ist; Aussagen und Paare einzeln; `frei` nur mit `grund`. Diese Aufgaben wurden von Hand gegengelesen. |

Regeln, die die Prüfung in 9.4 erzwingt: Jede Aufgabe auf F hat ein Bild, keinen Anforderungsbereich III und keine Kommazahlen; auf F und G sind alle Lösungen ganz oder enden auf ,5, und es steht kein Wurzelzeichen; `taschenrechner` nur auf M und E; „Runde …“ nur mit Taschenrechner; `toleranz` genau dann, wenn „Runde erst am Ende“ im Text steht; „Kathetenquadrat“, „Hypotenusenquadrat“, „Umkehrung“, „pythagoreisch“, „Raumdiagonale“, „Seitenhöhe“, „spitzwinklig“ und „stumpfwinklig“ erst ab M; nie „Kathetensatz“, „Höhensatz“, „Kegel“ oder „Volumen“; Heftaufgaben nur auf M und E; jede angeschriebene Länge in Figur und Körper stimmt, jedes Zeichen für den rechten Winkel steht an einem rechten Winkel; ein Gitterbild hat Breite und Höhe.

## Klasse 9 Kapitel 5: Quadratische Funktionen (ADR 0082)

| Feld | Inhalt |
|---|---|
| `gitter.parabeln`, `bild.parabeln` | `[{ n?, a, d, e, stil? }]`: Parabeln y = a(x − d)² + e im Koordinatensystem (`achsen: true`, `ursprung`), glatt gezeichnet und am Rand abgeschnitten. Mehrere heißen p₁, p₂, p₃, eine Gerade dazu g. Der Name steht nahe am Ende des längsten sichtbaren Bogens, sonst unter oder über dem Scheitel. Eine Bildkarte (`optionen[].bild`) ist ein solches Gitter. |
| `format: "gitter"`, `eingabe: "parabel"` | Parabel zeichnen: Das Kind tippt den Scheitel und auf jeder Seite zwei Punkte, das Dashboard zieht die Parabel durch die fünf Punkte. `bedingung: { art: "parabel", a, d, e }`; richtig, wenn alle fünf Punkte darauf liegen. `beispiel` sind fünf solche Punkte für das Lösungsbild. Typische Fehler sind andere Parabeln oder `{ art: "knick", d, e, k }` (spitz statt rund durch den Scheitel). |
| `format: "loesungen"`, `was: "nullstelle"` | Nullstellen wie Lösungen einer quadratischen Gleichung; die Schalter heißen „Nur eine Nullstelle“ und „Keine Nullstelle“. |
| `format: "loesungen"`, `was: "schnittpunkt"` | Jede Lösung ist ein Punkt `"x|y"` (zum Beispiel `"2|−3"`). Das Kind tippt je Punkt x und y in zwei Felder (S₁(▢|▢), S₂(▢|▢)); die Schalter heißen „Nur ein Schnittpunkt“ und „Kein Schnittpunkt“. Vertauschte Koordinaten erkennt das Dashboard als `fkt-xy-vertauscht`, nur einen von zwei Punkten als `par-schnitt-einer`. |
| `taschenrechner: true`, `toleranz: 0.1` | Wie in 9.4, aber nur in 9.5.7 auf M und E. |

Nachweise in 9.5 (`tools/pruefe-parabeln9.mjs`; der Prüfer liest jede Funktion als Term in x, rechnet ihre Vorzahlen genau aus und prüft unabhängig vom Erzeuger):

| Art | Bedeutung |
|---|---|
| `wert`, `liegt` | Der y-Wert zu x (oder alle x zu einem y, `was: "x"`); ein Punkt liegt (nicht) auf der Parabel, „Ja“ oder „Nein“ passt dazu. |
| `scheitel`, `form`, `parameter` | Der Scheitelpunkt (auch als Lücken `lx`, `ly`); Öffnung, Streckung und Stauchung; a, d, e, p oder q aus der Lösung. |
| `gl`, `gleich`, `pq` | Die gesuchte Gleichung ist dieselbe Funktion wie die im Nachweis (als Zeile, Term oder Option); zwei Gleichungen beschreiben dieselbe Parabel; p und q der Normalform. |
| `nullst`, `stellen`, `anzahl`, `diskriminante`, `beruehrt` | Nullstellen als Menge, ihre Anzahl, das Vorzeichen unter der Wurzel, ob die Parabel die x-Achse oder die Gerade berührt. |
| `schnitt` | Die Schnittpunkte zweier Schaubilder als Menge von Punkten, auch als Lücken, Gitterpunkte oder Anzahl der Kreuzungen. |
| `bild`, `karte`, `zeichnen` | Jede Parabel im Bild ist die aus dem Nachweis; eine Bildkarte zeigt genau einmal die richtige Parabel; beim Zeichnen liegen die fünf Punkte des Beispiels darauf, einer davon im Scheitel. |
| `runden`, `rechnung` | Wie in 9.4. |
| `aussagen`, `paare`, `frei` | Aussagen mit Zahlen werden nachgerechnet, allgemeine nur mit `frei`; `frei` nur mit `grund`. Diese Aufgaben wurden von Hand gegengelesen. |

Regeln, die die Prüfung in 9.5 erzwingt: Jede Aufgabe auf F hat ein Bild (oder Bildkarten oder eine Wertetabelle), keinen Anforderungsbereich III, keine Kommazahlen und keine negativen Lösungen außer bei Nullstellen, Kreuzungen und Scheiteln; auf F und G sind alle Lösungen ganz; auf G haben mindestens drei Aufgaben je Lernziel ein Bild; `taschenrechner` nur in 9.5.7 auf M und E; nie „f(x)“ oder „g(x)“, Minus als „−“, nie „1x“; „Formel“, „verschoben“, „Symmetrieachse“ und „Modell“ ab G; „Scheitelform“, „Normalform“, „Ergänzung“, „Schnittpunkt“, „Punktprobe“, „Lösungsformel“ und „berühren“ ab M; „Berührpunkt“ und „Modellgrenzen“ nur auf E; Heftaufgaben nur auf M und E; jede Gleichung im Text und in richtigen Antworten stimmt; jede Parabel im Gitter hat ihren Scheitel im Bild und einen Namen p₁ bis p₃; jeder markierte Punkt hat einen Nachweis.

## Klasse 9 Kapitel 6: Kreis (ADR 0083)

| Feld | Inhalt |
|---|---|
| `bild.boegen` (Bild `vieleck`) | `[{ m, r, von, bis, text? }]`: ein Stück der Kreislinie um `m` mit Radius `r` von `von`° bis `bis`°, farbig hervorgehoben. `text` ist die Bogenlänge („b = 6,3 cm“) und steht außen am Bogen. |
| `bild.winkel` (Bild `vieleck`) | `[{ m, von, bis, r, text? }]`: ein Winkelbogen am Mittelpunkt `m` zwischen den Radien bei `von`° und `bis`°; `r` ist der Radius des Kreisteils, `text` die Größe („90°“). |
| `bild.skizze` | Fehlt es, ist das Bild maßstäblich und heißt für Vorleseprogramme „Figur mit Maßen“. In 9.6 ist jedes Bild maßstäblich. |
| `figuren[].umriss`, `figuren[].trenn` | Wie in 6.10: der Rand einer zusammengesetzten Figur aus Strecken `[p, q]` und Bögen `{ m, r, von, bis }`, dazu gestrichelte Zerlegungslinien. Koordinaten haben höchstens eine Stelle nach dem Komma. |
| `taschenrechner: true`, `toleranz: 0.1` | Wie in 9.4, nur auf M und E. Die Lösung ist mit dem genauen π gerechnet und auf eine Stelle nach dem Komma gerundet. |
| `auch` | Liste weiterer richtiger Zahlen, an der Aufgabe oder an einer Lücke. In 9.6 genau das Ergebnis mit π = 3,14, und nur, wenn es außerhalb der Toleranz liegt. |

Nachweise in 9.6 (`tools/pruefe-kreis9.mjs`; auf F und G rechnet der Prüfer mit π = 3,14, auf M und E mit dem genauen π und rundet selbst):

| Art | Bedeutung |
|---|---|
| `kreis` | Eine Größe am Kreis aus den Angaben: `was` ist `umfang`, `inhalt`, `d-aus-u`, `r-aus-u`, `r-aus-A`, `d-aus-A`, `ring`, `bogen`, `ausschnitt`, `ausschnittumfang`, `alpha-aus-b`, `alpha-aus-As`, `r-aus-b` oder `r-aus-As`; dazu `r` oder `d`, `u`, `A`, `b`, `R`, `alpha`, optional `mal`. Mit `luecke` gilt er für eine Lücke. |
| `figur` | Umfang (`was: "umfang"`, aus dem Umriss) oder Flächeninhalt (`was: "inhalt"`, aus den Teilen) der Figur im Bild, optional `mal`. |
| `wert` | Ein Term (`term`, mit π, Wurzel und Klammern), den der Prüfer ausrechnet. |
| `rechnung` | Zeilen mit Rechnungen, auch mit Lücken `{{name}}`; jede Zeile wird nachgerechnet. |
| `urteil` | Eine Behauptung mit Zahl: „Stimmt.“ oder die Antwort mit dem richtigen Wert ist richtig. |
| `anteil` | Der Mittelpunktswinkel `alpha` gehört zu einem Anteil („ein Viertel vom Kreis“). |
| `paare`, `aussagen`, `frei` | Paare mit Größen werden nachgerechnet; allgemeine Aussagen nur mit `frei` und `grund`. Diese Aufgaben wurden von Hand gegengelesen. |

Regeln, die die Prüfung in 9.6 erzwingt: Jede Aufgabe auf F hat ein Bild und keinen Anforderungsbereich III; auf F und G nennt jede Rechenaufgabe π ≈ 3,14, hat keine π-Taste, keinen Taschenrechner, und die Lösungen haben höchstens zwei Stellen nach dem Komma; `toleranz` und der Auftrag „Runde …“ gehören zusammen und stehen nur mit `taschenrechner`; das Ergebnis mit 3,14 gilt (über die Toleranz oder über `auch`), `auch` steht nie unnötig; kein typischer Fehler ist negativ, gleich der Lösung oder in ihrer Toleranz; „Kreisring“, „Mittelpunktswinkel“, „Kreisteil“, „Loch“, „Näherungswert“ und „Umdrehung“ ab G, auf F „Winkel am Mittelpunkt“; „Bogenlänge“, „Teilfläche“, „einbeschrieben“, „umbeschrieben“ und „irrational“ ab M; Vielfache von π nur auf E; nie „Kreissektor“, „Sektor“ oder „Tortenstück“; Minus als „−“; Heftaufgaben nur auf M und E, mit Kontrollwert als Lücke; jede Gleichung im Auftrag und in richtigen Antworten stimmt, außer sie wird jemandem zugeschrieben (Fehlersuche); im Bild stimmt jedes Maß, jeder Winkel und jede Bogenlänge mit der Zeichnung, der Umriss liegt auf dem Rand der Teile und ist so lang wie der abgetastete Rand, die Figur berührt den Rasterrand nicht.

## Klasse 9 Kapitel 7: Zylinder. Pyramide (ADR 0084)

| Feld | Inhalt |
|---|---|
| `bild` (Form `bau`) | `{ art: "koerper", form: "bau", teile, masse?, namen?, deckel?, verdeckt? }`: ein Körper aus Teilen. Ein Teil ist ein Zylinder `{ form: "zylinder", m: [x, y], z, r, h, innen?, loch? }` (`innen` macht ein Rohr, `loch` eine verdeckte Bohrung), ein Quader `{ form: "quader", x, y, z, a, b, c }` oder eine Pyramide `{ form: "pyramide", grund, z, h, spitze?, innen? }` (`innen`: von oben ausgefräst). Maße `{ von: [x, y, z], bis: [x, y, z], t, linie?, frage? }` liegen im Raum, `namen` beschriften Teile. Mit einem Zylinder wird von vorn oben gezeichnet, sonst im Schrägbild. `deckel: "kreis"` und `verdeckt` erzeugen Fehlerbilder. |
| `bild` (Form `pyramide`) | Wie in 9.4, jetzt mit beliebiger Grundfläche `grund` (Quadrat, Rechteck, Dreieck, Sechseck), `spitze` (außermittig nur als Fehlerbild), `tiefe: 1` (Fehlerbild ohne Verkürzung) und `verdeckt`. |
| `bild` (Art `netz`) | Wie in 6.3; das Netz eines Zylinders hat zwei `kreise` und ein Rechteck, so lang wie der Umfang (Maßstab `massstab`). |
| `taschenrechner`, `toleranz`, `auch` | Wie in 9.6. |

Nachweise in 9.7 (`tools/pruefe-zylinder9.mjs`; auf F und G rechnet der Prüfer mit π = 3,14, auf M und E mit dem genauen π und rundet selbst):

| Art | Bedeutung |
|---|---|
| `zylinder` | Eine Größe am Zylinder: `was` ist `u`, `G`, `M`, `O`, `V`, `h-aus-M`, `h-aus-O`, `h-aus-V`, `r-aus-u`, `d-aus-u`, `G-aus-u` oder `r-aus-V`; dazu `r` oder `d`, `h`, `innen` (Rohr), `u`, `M`, `O`, `V`, optional `mal` (zum Beispiel 0,001 für Liter). Mit `luecke` gilt er für eine Lücke. |
| `pyramide` | Eine Größe an der Pyramide: `was` ist `G`, `M`, `O`, `V`, `hs`, `hK`, `s`, `hs-aus-M`, `hs-aus-O`, `a-aus-M`, `a-aus-V`, `hK-aus-V` oder `G-aus-V`; `grund` ist `quadrat`, `rechteck`, `dreieck` (mit `hg`) oder `sechseck`, dazu `a`, `b`, `hK`, `hs`, `hsA`, `hsB`, `seite`, `G`, `M`, `O`, `V`. |
| `koerper` | Volumen (`was: "V"`) oder Oberflächeninhalt (`was: "O"`) des Baus im Bild, aus den Teilen: Klebeflächen zählen nicht, Bohrungen und ausgefräste Pyramiden werden abgezogen und ihre Wände addiert; `ohneBoden` lässt die Standfläche weg. |
| `wert`, `rechnung`, `urteil`, `paare`, `aussagen`, `frei` | Wie in 9.6. |

Regeln, die die Prüfung in 9.7 erzwingt: Jede Aufgabe auf F hat ein Bild (oder Bildkarten) und keinen Anforderungsbereich III; auf G haben mindestens drei Aufgaben je Lernziel ein Bild; auf F und G nennt jede Rechenaufgabe mit π „Rechne mit π ≈ 3,14.“ oder 3,14 in der Rechnung, ohne Taschenrechner und ohne Runden; `toleranz` und „Runde …“ gehören zusammen und stehen nur mit `taschenrechner`; nie „Mantelfläche“, „Kegel“ oder „Kugel“; „Seitenkante“ erst ab M; Heftaufgaben genau in S1, S2, O1, P1 auf G und M und in K1, K2 auf M und E, jede mit Kontrollwert; im Bild stimmt jedes Maß mit der Zeichnung (beim Bau im Raum gemessen), das Mantelrechteck im Netz ist so lang wie der Umfang des Kreises, ein einzelner Zylinder und eine quadratische Pyramide passen zu den Zahlen ihres Nachweises; auch die Bilder der Bildkarten werden gemessen; auf F und G haben die Lösungen höchstens zwei Stellen nach dem Komma; Minus als „−“; jede Gleichung im Auftrag, in Hilfen und in richtigen Antworten stimmt, außer sie wird jemandem zugeschrieben.

## Klasse 9 Kapitel 8: Zufall und Wahrscheinlichkeit (ADR 0085)

| Feld | Inhalt |
|---|---|
| `bild` (Art `baum`) | `{ art: "baum", aeste: [{ n, p?, kinder? }], ende?, werte?, markiert? }`: ein Baumdiagramm von links nach rechts. `n` ist der Name am Ende des Astes, `p` die Wahrscheinlichkeit am Ast (Text wie „2⁄5“ oder „0,4“, oder `{ luecke, nenner? }`: im Bild „(a)“, die Lücke (a) nimmt den Zähler über `nenner`). `ende: true` schreibt den Pfad als Ergebnis ans Ende, `werte` (`{ "R-B": "6⁄25" }`) einen Wert. `markiert` nennt Pfade (Namen mit „-“ verbunden), die rot und dick gezeichnet werden. |
| `bild` (Art `bildpaar`) | Wie in 8.7, jetzt auch mit drei Bildern (Münze, Würfel, Glücksrad). |
| `daten` | Versuchsreihe oder Umfrage als Tabelle; sie zählt in diesem Kapitel als Bild der Aufgabe. |
| `format: "bruch"` mit `gekuerzt` | Wahrscheinlichkeit als vollständig gekürzter Bruch; ungekürzt ist „fast richtig“. |
| `taschenrechner`, `toleranz` | Taschenrechner ab M, Toleranz 0,1 nur auf E mit „Runde …“. |

Nachweise in 9.8 (`tools/pruefe-zufall9.mjs`; der Prüfer rechnet genau mit Brüchen, „x %“ ist x⁄100):

| Art | Bedeutung |
|---|---|
| `wert` | Die Lösung hat den Wert des Terms `term`; `als: "prozent"` oder `"dezimal"`, `rund` (Stellen), `nenner` (die Lücke ist der Zähler), `option: true` (die richtige Antwort nennt den Wert). |
| `pfad` | Die Lösung ist die Summe der Produkte entlang der `pfade` im Baum des Bildes, mit denselben Zusätzen wie `wert`. |
| `anzahl` | Die Lösung ist das Produkt der `faktoren`; `blaetter`: der Baum hat so viele Pfade; `tabelle`: die Ergebnistabelle hat so viele Felder; `rueckwaerts`: das Produkt ist diese Zahl und die Lösung die Zahl der Faktoren. |
| `pfadzahl` | Die Lösung ist die Zahl der `pfade`, und jeden gibt es im Baum. |
| `stufe`, `astwert`, `ast`, `markiert` | Am Baum abgelesen: die Zahl der Äste je Knoten auf einer Stufe; der Zähler am Ast; der leere Ast mit der Lücke; der markierte Pfad ist die richtige Antwort. |
| `geraet` | Die Zahl der Ergebnisse des Geräts `welches` im Bildpaar (Felder, Flächen, Kugeln, Münze 2), für eine Lücke oder als Faktor eines Nachweises `anzahl`. |
| `folgen` | Folgen aus `namen` über `stufen`: die vollständige `liste`, die Zahl der Folgen mit `mindestens` (Name, Anzahl) oder die einzige Folge `ohne`. |
| `gegen`, `gegenpaare` | Gegenereignis als Menge: aus Wörtern wie „höchstens 2“, „keine 6“, „ungerade Zahl“, „{1; 4; 6}“, „mindestens einmal Kopf“ oder aus `{ genau | mindestens | hoechstens: [Name, Anzahl] }`. |
| `fair` | Die beiden Gewinnwahrscheinlichkeiten `a` und `b` ergeben 1; die richtige Antwort sagt „Fair.“ oder nennt den Spieler im Vorteil. |
| `quadrat` | Das Quadrat der Lösung ist `von` (rückwärts aus P(RR)). |
| `haeufigkeit`, `gesamt`, `meiste` | Aus Tabelle oder Säulendiagramm: Anzahl von `name` durch die Summe; die Summe; die Zeile mit dem größten Wert in `spalte` (oder ihr Eintrag in `wert`) ist die richtige Antwort. |
| `anteil`, `rueckfang` | Hochrechnen: `teil` von `ganz` auf `von`; Rückfangmethode: `markiert` · `fang` : `darin`. |
| `rechnung`, `urteil`, `aussagen`, `paare`, `frei` | Wie in 9.6; Werte in „Richtig ist …“ dürfen Brüche sein. |

Regeln, die die Prüfung in 9.8 erzwingt: Jede Aufgabe auf F hat ein Bild oder eine Tabelle und keinen Anforderungsbereich III; an jedem Knoten eines Baums ergeben die Äste zusammen 1 (leere Äste mit der Lösung ihrer Lücke), Werte am Ende sind die Produkte, markierte Pfade gibt es; Brüche sind vollständig gekürzt und gelten ungekürzt als „fast richtig“; Taschenrechner nur ab M, „Runde …“ mit Toleranz 0,1 nur auf E; auf F kein P(…), keine Produkt- oder Summenregel; Ā und „ohne Zurücklegen“ erst ab M; nie Urne, Fakultät, Binomialkoeffizient, Lotto, Geld, „Pfadmultiplikationsregel“ oder ein Ereignis E; Heftaufgaben nur bei Z1, P1, P2, N2 und S2 auf M und E, mit „Im Heft:“ und Kontrollwert als Lücke; Minus als „−“; jede Gleichung im Auftrag und in richtigen Antworten stimmt, außer sie wird jemandem zugeschrieben.

## Klasse 10 Kapitel 1: Trigonometrie (ADR 0086)

| Feld | Inhalt |
|---|---|
| `taschenrechner` | In 10.1 bei jeder Aufgabe gesetzt, `true` oder `false`. `false` zeigt das rötliche Band „Ohne Taschenrechner.“, `true` das grüne Band „Taschenrechner erlaubt“. Fehlt das Feld (frühere Kapitel), zeigt die Aufgabe kein Band. |
| `toleranz: 0.1` | Genau dann, wenn „Runde erst am Ende“ im Text steht (nach mehreren Schritten). Einstufige Aufgaben mit „Runde auf eine Stelle …“ haben keine Toleranz. |
| `bild` (Art `einheitskreis`) | `{ art: "einheitskreis", punkte: [{ n, winkel, zeige?, frage? }], kaestchen?, lot?, bogen? }`: Einheitskreis mit Raster in Zehnteln (`kaestchen: false` schaltet es aus), Loten von jedem Punkt auf die Achsen (`lot: false`) und einem roten Winkelbogen am ersten Punkt, beschriftet mit `zeige` (`bogen: false`). Ein Punkt mit `frage: true` ist gesucht: rot und ohne Lote. |
| `bild` (Art `sinuskurve`) | `{ art: "sinuskurve", bis: 360, punkte: [{ x, n?, frage? }], gerade? }`: Graph von sin x von 0° bis `bis`, Raster alle 30° und 0,1, Winkel unter dem Raster. Punkte liegen auf der Kurve, mit gestricheltem Lot auf die x-Achse; `gerade` ist eine rote waagrechte Linie bei diesem Wert. |
| `bild` (Art `koerper`) mit `winkel` | Bei eckigen Körpern (Quader, Pyramide, Prisma) zusätzlich `winkel: [{ s, a, b, text? }]`: ein Winkelbogen am Scheitel `s` zwischen den Ecken `a` und `b`, beschriftet mit `text`. Die Beschriftung weicht anderen Beschriftungen aus. |
| `bild` (Art `koerper`, Form `prisma`) | Ein Prisma mit `grund` wird als eckiger Körper gezeichnet, sobald es `dreiecke`, `strecken`, `winkel` oder `hilfspunkte` hat; sonst wie in 8.6. `namen` darf eine Liste von Eckennamen sein; `namen: false` zeigt keine. Hilfspunkte, deren Name mit `_` beginnt, sind unsichtbar und dienen nur als Ende von Strecken und Winkeln. |
| Überstrich | Strecken stehen ab M mit Überstrich (U+0305 hinter jedem Buchstaben, auch hinter Großbuchstaben), auf F und G nie. |

Nachweise in 10.1 (`tools/pruefe-trig10.mjs`; der Prüfer rechnet mit `tools/trig10.mjs` im Gradmaß):

| Art | Bedeutung |
|---|---|
| `wert` | Die Lösung (oder die Lücke `luecke`) hat den Wert des Terms `term`; `{{name}}` setzt die Lösung einer Lücke ein. |
| `runden` | Die Lösung ist der Wert von `term`, auf `stellen` Stellen gerundet. |
| `mass`, `winkel` | In der Figur gemessen: die Länge der Strecke `a`–`b` im Maßstab der Figur; der Winkel am Scheitel `s` zwischen `a` und `b`. |
| `inhalt`, `umfang` | Flächeninhalt oder Umfang des Vielecks mit den `ecken` der Figur. |
| `seite`, `verhaeltnis` | Die Seite `t` hat zum Winkel bei `s` die Rolle `rolle` (Hypotenuse, Gegenkathete, Ankathete), der rechte Winkel liegt bei `r`; das Seitenverhältnis `t` ist sin, cos oder tan (`fkt`) des Winkels bei `s` im Dreieck `s`, `r`, `q`. |
| `koerper`, `koerperwinkel` | Aus den Ecken des Körpers gerechnet: die Länge `von`–`bis`; der Winkel am Scheitel `s` zwischen `a` und `b`. |
| `kreis` | `was` (sin oder cos) von `winkel`, auf `stellen` Stellen gerundet; der Punkt zu diesem Winkel ist im Einheitskreis eingezeichnet. |
| `urteil` | Die Behauptung `behauptet` stimmt genau dann, wenn sie der gerundete Wert von `term` ist; „Stimmt.“ und „Richtig ist …“ sind passend eingestuft. |
| `rechnung`, `aussagen`, `paare`, `frei` | Wie in 9.6. |

Regeln, die die Prüfung in 10.1 erzwingt: Jede Aufgabe sagt mit `taschenrechner`, ob der Taschenrechner erlaubt ist; „Runde …“ nur mit Taschenrechner; `toleranz` genau dann, wenn „Runde erst am Ende“ im Text steht, und kein typischer Fehler liegt in der Toleranz; jede Aufgabe auf F hat ein Bild und keinen Anforderungsbereich III; nie „Sinussatz“ oder „Kosinussatz“; Überstrich erst ab M; kein „?“ im Auftrag; Heftaufgaben nur auf M und E, mit Kontrollwert; jede Gleichung mit sin, cos, tan oder ihren Umkehrungen im Auftrag und in richtigen Antworten stimmt, außer sie wird jemandem zugeschrieben; in Figuren stimmt jede Länge mit Einheit zu einem Maßstab, jeder angeschriebene Winkel hat seine Größe, und ein Zeichen für den rechten Winkel steht nur an 90°; Punkte im Einheitskreis und auf der Sinuskurve haben Winkel und Namen und liegen im Bild.

## Klasse 10 Kapitel 2: Potenzen (ADR 0087)

Schreibweise im Text: Exponenten stehen in Hochschrift („5⁻³“, „x¹²“, auf E auch „5³ⁿ“). Ein Bruch als Exponent steht in Hochschrift mit Bruchstrich („8¹⁄³“, „x⁻²⁄³“); das Dashboard zeichnet ihn als kleinen gestapelten Bruch oben. Ein Bruch mit einer Potenz oder Wurzel in Zähler oder Nenner ist ein Bruchterm in geschweiften Klammern („{1⁄5³}“, „{x⁄√x}“). Wurzeln stehen wie in 9.1 („√25“, „∛(x²)“, „⁴√16“).

| Feld | Inhalt |
|---|---|
| `format: "term"` mit `form: "potenz"` | Term-Eingabe für Potenzen (ab M). Tasten: die Variablen aus `variablen`, ·, :, Klammern, − und xʸ. Die Taste xʸ setzt „^“; die Zeichen danach werden beim Tippen zur Hochschrift („x^-3“ wird „x⁻³“, „x^(1/2)“ wird „x¹⁄²“). Richtig ist jeder Term, der für alle positiven Zahlen denselben Wert hat wie `loesung` und fertig ist: Jede Basis kommt einmal vor, mit einem einzigen Exponenten; ein negativer Exponent darf stehen bleiben. Ein gleichwertiger, nicht fertiger Term wird nachgebessert (`term-nicht-fertig`, Nachbessern `term-potenz`) und kostet keinen Versuch. `typischeFehler` sind Terme; erkannt wird, was ihnen gleichwertig ist. |
| `hochbruch: true` | Nur bei `form: "potenz"`: Der Hinweis unter den Tasten erklärt auch den Bruch als Exponenten („xʸ (1/2)“). Pflicht, sobald Auftrag oder Lösung einen Bruch als Exponenten enthalten. |
| Lücke `{{hoch…}}` | Eine Lücke, deren Name mit `hoch` beginnt, steht oben als Exponent hinter Zahl, Variable oder Klammer („5{{hoch}}“, „(x²){{hoch}}“). |
| `{{hochz}}⁄{{hochn}}` | Zwei Exponent-Lücken mit Bruchstrich dazwischen sind ein Bruch als Exponent: Zähler-Lücke über Nenner-Lücke, oben hinter der Basis. |
| `taschenrechner` | Bei jeder Aufgabe gesetzt. `true` nur ab M in 10.2.4-W2 und 10.2.6-P1. |

Nachweise in 10.2 (`tools/pruefe-potenzen10.mjs`; der Prüfer rechnet mit `src/schueler/potenz.js`, mit Variablen für mehrere positive Belegungen):

| Art | Bedeutung |
|---|---|
| `rechnung` | Jede Zeile in `zeilen` ist eine Gleichung, auch eine Kette und auch mit „≈“; mit den Lösungen der Lücken eingesetzt stimmt sie. Bei „≈“ gilt die Genauigkeit der rechten Seite („≈ 4,4 · 10⁸“ ist auf 0,05 · 10⁸ genau). |
| `wert` | Die Lösung (Zahl, Term oder richtige Antwort) hat den Wert von `term`; keine falsche Antwort hat ihn. |
| `urteil` | „Stimmt.“ ist genau dann richtig, wenn `von` = `behauptet`; sonst nennt die richtige Antwort den Wert von `von`. |
| `aussagen` | Jede Antwort ist eine Aussage mit =, <, >, ≠ (auch als Kette „a < b < c“); sie ist genau dann richtig, wenn sie stimmt. |
| `paare` | Links und rechts hat jedes Paar denselben Wert, und kein Wert passt zu zwei linken Seiten. |
| `form` | Die Lücke `a` ist die Vorzahl der wissenschaftlichen Schreibweise (1 ≤ a < 10); dazu Zeilen wie bei `rechnung`. |
| `extrem` | Die richtige Antwort ist die größte (`was: "groesste"`) oder kleinste der Antworten. |
| `runden`, `ordnung` | Die Lösung ist der Term, gerundet; die Lücken stehen der Größe nach. |
| `frei` | Nur, wo sich nichts nachrechnen lässt (Begründungen, Vorsätze, Anzeige des Taschenrechners), mit `grund`. |

Regeln, die die Prüfung in 10.2 erzwingt: Jede Aufgabe sagt mit `taschenrechner`, ob der Taschenrechner erlaubt ist, und `true` gibt es nur ab M in W2 und P1; „Runde …“ nur mit Taschenrechner; die Term-Eingabe erst ab M und nur mit `form: "potenz"`; Variablen im Exponenten (ⁿ, ᵐ, ᵏ) nur auf E und nie in der Lösung einer Term-Eingabe; Brüche als Exponent nur in 2.5 und 2.6, auf F nur ½ und ⅓; in 2.5 steht bei Variablen der Satz „Alle Variablen stehen für positive Zahlen.“; nie „Hochzahl“ oder „Grundzahl“; auf F kein Anforderungsbereich III; Heftaufgaben nur auf M und E, mit Kontrollwert; das Minus ist „−“ (U+2212); jede Gleichung im Auftrag, in der richtigen Antwort und in den Hilfen stimmt, außer sie wird jemandem zugeschrieben (Fehlersuche) oder hat ein Kästchen „▢“. Die Regel „auf F immer ein Bild“ gilt in 10.2 nicht: Auf F steht stattdessen das ausgeschriebene Produkt neben der Potenz.

## Klasse 10 Kapitel 3: Körper (ADR 0088)

| Feld | Inhalt |
|---|---|
| `taschenrechner` | Bei jeder Aufgabe gesetzt. `true` ab F, sobald gerechnet wird (π-Taste); `false` beim Erkennen, Zuordnen, Wählen einer Formel, Schätzen und Begründen. |
| `toleranz: 0.1`, `auch` | Genau dann, wenn „Runde …“ im Text steht. `auch: [Wert]` nennt das Ergebnis mit π ≈ 3,14, wenn es weiter als 0,1 vom genauen Ergebnis liegt; es gilt dann ebenfalls. In Lücken steht beides in der Lücke. |
| `bild` (Art `koerper`, Form `bau`) | Neue Teile: `{ form: "kegel", m, z, r, h, spitze?, kopf?, innen? }`, `{ form: "halbkugel", m, z, r, kopf?, innen? }`, `{ form: "kugel", m, z, r }`. `kopf` stellt den Kegel auf die Spitze und dreht die Wölbung der Halbkugel nach unten; `innen` fräst das Teil von oben aus einem anderen aus; `spitze: [x, y]` macht Kegel und Pyramide schief. Zylinder und Quader mit `versatz: [dx, dy]` sind schief. Dazu `dreiecke: [[p, q, r]]` (gefärbtes Teildreieck, Punkte im Raum), `rechte: [{ s, a, b }]` und `winkel: [{ s, a, b, t, frage? }]`. |
| `bild` (Art `netz`) | Neu: `sektoren: [{ m, r, von, bis }]` (Kreisausschnitt, Winkel in Grad), `texte: [{ p, t }]` und `linien: [{ von, bis, weg? }]`; mit `weg: true` ist die Linie ein rot gezeichneter Streckenzug. `massstab` sagt, wie viele Einheiten ein Kästchen hat. |
| `bild` (Art `koerper`, Form `prisma`) | Mit `grund` (Ecken der Grundfläche) und `masse: [{ von, bis, t }]` an Kanten mit Eckennamen (A, B, … an der ersten Grundfläche, dann weiter im Alphabet), `hoehen` in der Grundfläche. |
| `heftaufgabe` | Nur bei Z2, Y2, K1, V2, O2, T2 und P1 auf M und E; Format `luecken`, der Text beginnt mit „Im Heft:“ und nennt Kontrollwerte. |

Nachweise in 10.3 (`tools/pruefe-koerper10.mjs`; der Prüfer rechnet mit `tools/trig10.mjs`, das jetzt „∛“ kennt):

| Art | Bedeutung |
|---|---|
| `kegel` | `{ was, r \| d, h?, s?, V?, M?, O?, u?, alpha?, mal?, luecke?, anders? }`: Größe am Kegel. `was` ist `r`, `d`, `h`, `s`, `G`, `u`, `M`, `O`, `V`, `alpha` (Mittelpunktswinkel des Mantels), `oeffnung`, `neigung` oder `zylinder` (Volumen des Zylinders mit gleichem r und h). Fehlende Größen rechnet der Prüfer aus den gegebenen. `anders: true` sagt, dass der gezeichnete Kegel ein anderer ist. |
| `kugel` | `{ was, r \| d \| V \| O \| u, halb?, kreis?, innen?, mal?, luecke? }`: `was` ist `r`, `d`, `V`, `O` oder `u`. `halb` rechnet die Halbkugel (bei `O` nur die Wölbung, mit `kreis` auch die ebene Fläche), `innen` den Innenradius einer Hohlkugel. |
| `prisma` | `{ was, grund \| G und u, h \| V \| M, mal?, luecke? }`: `was` ist `G`, `u`, `M`, `O`, `V` oder `h`. |
| `zylinder`, `pyramide` | Wie in 9.7. |
| `koerper` | `{ was: "V" \| "O", mal?, ohneBoden?, luecke? }`: Volumen oder Oberflächeninhalt des Baus im Bild, aus den Teilen gerechnet. Hohlräume werden abgezogen, ihre Wand zählt zur Oberfläche; Klebeflächen zählen bei beiden Teilen nicht. |
| `wert`, `rechnung`, `urteil`, `aussagen`, `paare`, `frei` | Wie in 10.1. `wert` und `rechnung` werden mit π und mit 3,14 gerechnet. |

Regeln, die die Prüfung in 10.3 erzwingt: Jede Aufgabe sagt mit `taschenrechner`, ob der Taschenrechner erlaubt ist; „Runde …“ und `toleranz` gehören zusammen und brauchen den Taschenrechner; mit π wird nur mit Taschenrechner gerechnet; auf F hat jede Aufgabe ein Bild, keinen Anforderungsbereich III und bei Kegel und Kugel die Formel im Auftrag; nie „Mantelfläche“; „Achsenschnitt“ ab G; „Kreisausschnitt“, „Mittelpunktswinkel“, „Öffnungswinkel“ und „Dichte“ ab M; Heftaufgaben nur an den genannten Stellen; jede Zahl und jede Lücke ist durch einen Nachweis gedeckt; jedes Maß im Bild passt zur gezeichneten Länge; im Netz des Kegels ist der Bogen so lang wie der Umfang des Grundkreises.

## Klasse 10 Kapitel 4: Exponentialrechnung (ADR 0089)

| Feld | Inhalt |
|---|---|
| `taschenrechner` | Bei jeder Aufgabe gesetzt. `true`, sobald eine Potenz mit Kommazahl als Basis, eine n-te Wurzel oder ein Logarithmus gerechnet wird, auch auf F; `false` beim Ablesen, Zuordnen, Wählen einer Formel, bei einfachen Logarithmen und beim Begründen. |
| `toleranz` | Genau dann, wenn „Runde …“ im Text steht: `0.01` bei Geld (auf Cent), `0.1` bei einer Stelle nach dem Komma, `1` bei Anzahlen (ganze Zahl). |
| `bild` (Art `wachstum`) | `{ art: "wachstum", x: { name, max, schritt? }, y: { name, max, schritt, fein? }, kurven: [{ b0, q, n? } \| { b0, d, n? }], punkte?: [{ x, kurve?, frage?, lot? }], linien?: [{ y, t? }] }`. Eine Kurve mit `q` ist exponentiell (b0 · q^x), eine mit `d` linear (b0 + d · x). `punkte` markiert Stellen auf der Kurve, mit `lot` führen gestrichelte Linien zu den Achsen. `linien` sind waagrechte Hilfslinien, zum Beispiel beim halben Anfangsbestand. Das Bild ist nur zum Ablesen da; gezeichnet wird im Heft. |
| `bild` (Art `wertetabellen`) | `{ art: "wertetabellen", tabellen: [{ n?, zeilen: [[…], […]] }] }`: eine bis drei Wertetabellen mit je zwei gleich langen Zeilen und höchstens 8 Spalten; mehrere Tabellen brauchen Namen. |
| `bild` (Art `saeulen`) | `{ art: "saeulen", max, schritt, saeulen: [{ name, wert }] }`: Säulendiagramm der Prüfungsaufgabe mit höchstens 8 Säulen. |
| Format `tabelle` | Die Tabelle zum Ausfüllen zählt auf F als Bild. |
| `heftaufgabe` | Nur bei Z2, J2, W2, L2 und P1 auf M und E; Format `luecken`, der Text beginnt mit „Im Heft:“ und nennt Kontrollwerte. |

Nachweise in 10.4 (`tools/pruefe-exponential10.mjs`; der Prüfer rechnet mit `tools/exp10.mjs`, das Potenzen, n-te Wurzeln und `log` kennt):

| Art | Bedeutung |
|---|---|
| `rechnung` | `{ zeilen: ["…"] }`: Jede Zeile ist eine Rechenkette mit „=“ oder „≈“; `{{name}}` setzt den Wert einer Lücke ein. Der Prüfer rechnet jede Seite aus. |
| `wert` | `{ term, stellen?, luecke? }`: Der Term ergibt die Lösung oder die genannte Lücke, mit `stellen` gerundet. Beim Ankreuzen darf keine falsche Antwort denselben Wert haben. |
| `schwelle` | `{ b0, q, ziel, strikt?, luecke? }`: der erste Schritt n, in dem b0 · qⁿ das Ziel erreicht (bei q < 1 unterschreitet). Der Prüfer zählt Schritt für Schritt nach, statt mit dem Logarithmus zu rechnen, und lehnt Zahlen ab, die zu knapp an der Grenze liegen. |
| `ablesen` | `{ x \| y, kurve?, luecke? }`: Wert, der an der Kurve des Bildes abzulesen ist. Der Punkt muss auf einem Kreuz des Rasters und im Bild liegen. |
| `art` | `{ werte, was, nurWerte? }`: Die Folge ist `linear` (gleiche Differenzen) oder `exponentiell` (gleiche Quotienten); beim Ankreuzen nennt nur die richtige Antwort diese Art. |
| `urteil` | `{ term, behauptet, stellen? }`: Fehlersuche beim Ankreuzen. „Stimmt.“ ist genau dann richtig, wenn der behauptete Wert stimmt; jede andere Antwort endet auf „Richtig ist …“ (auch mit Namen, „Richtig ist q = 1,03.“) und wird am gerechneten Wert gemessen. |
| `aussagen`, `paare`, `frei` | Wie in 10.1. Neben `aussagen` braucht eine Ankreuzaufgabe einen Nachweis mit Rechnung oder Grund. |

Regeln, die die Prüfung in 10.4 erzwingt: Jede Aufgabe sagt mit `taschenrechner`, ob der Taschenrechner erlaubt ist; „Runde …“ und `toleranz` gehören zusammen und passen zur Größe (Cent, eine Stelle, ganze Zahl); eine Rechnung, die ohne Taschenrechner zu schwer ist, fällt auf; auf F hat jede Aufgabe ein Bild oder eine Tabelle und keinen Anforderungsbereich III; nie „Wachstumsrate“, „Halbwertszeit“, „Hochzahl“ oder Funktionsschreibweise; „Abnahmefaktor“, „Anfangsbestand“, „lineares Wachstum“ und „Exponentialgleichung“ ab G; „Logarithmus“ und „log“ ab M; Heftaufgaben nur an den genannten Stellen; jede Zahl und jede Lücke ist durch einen Nachweis gedeckt; jede Wertetabelle, jede Kurve und jede Säule passt zur Rechnung; abgelesen wird nur an Gitterstellen.

## Klasse 10 Kapitel 5: Lineare und quadratische Funktionen (ADR 0090)

Das Kapitel benutzt die Formate und Nachweise der Klassen 8 und 9: 5.1 wie 8.3 (Geraden), 5.4 wie 8.4 (Gleichungssysteme), alle anderen Lernziele wie 9.5 (Parabeln, Nullstellen, Schnittpunkte, Eingaben `parabel`, `loesungen`). Neu sind:

| Feld | Inhalt |
|---|---|
| `taschenrechner` | Bei jeder Aufgabe gesetzt. `true` nur auf M und E bei krummen Wurzeln, Abständen und Winkeln; `toleranz` nur mit Taschenrechner. |
| `offen` | `{ a, bedingungen: [{ k: [A, B, C], anzahl }], fehlvorstellung? }` an einer Lückenaufgabe mit den Lücken `d` und `e` („Gib eine Parabel an, die …“, nur E). Das Kind tippt den Scheitel S(d\|e) der Parabel y = a(x − d)² + e. Richtig ist jeder Scheitel, mit dem die Parabel mit jedem Schaubild y = Ax² + Bx + C genau `anzahl` gemeinsame Punkte hat (0, 1 oder 2). Die Lösungen der Lücken sind ein Beispiel. Ausgewertet wird mit `src/schueler/offen.js`. |
| `bild` (Art `ungleichungsbild`) | Wie in 8.1, dazu `richtung: "zwischen"` (Strecke von `grenze` bis `grenze2`) und `richtung: "aussen"` (Strahlen links von `grenze` und rechts von `grenze2`). Das Bild steht auch auf Bildkärtchen (`optionen[].bild`). |
| `heftaufgabe` | Nur bei L2, S2, Y2, N2, B1 und P1 auf M und E; Format `luecken`, der Text beginnt mit „Im Heft:“ und nennt Kontrollwerte. |

Nachweise in 10.5 (`tools/pruefe-funktionen10.mjs`; alle anderen Nachweise prüft der Prüfer der Klasse 8 oder 9, an den die Aufgabe geht):

| Art | Bedeutung |
|---|---|
| `abstand` | `{ p: [x, y], q: [x, y], stellen, luecke? }`: Abstand der beiden Punkte, gerundet. |
| `winkel` | `{ m, stellen, luecke? }`: Steigungswinkel der Geraden mit der Steigung m gegen die x-Achse (0° bis 90°); mit `rueck: α` statt `m` die Steigung zum Winkel. |
| `flaeche` | `{ punkte: [[x, y], [x, y], [x, y]], stellen, luecke? }`: Flächeninhalt des Dreiecks. |
| `ungleichung` | `{ f, zeichen, bereich, grenzen? }`: Lösung von f < 0, ≤ 0, > 0 oder ≥ 0 für die Parabel oder Gerade y = f. `bereich` ist `zwischen`, `aussen`, `keine`, `alle`, `ausser`, `punkt`, `links` oder `rechts`. Beim Ankreuzen wird jede Antwort gelesen („−1 < x < 3“, „x < −1 oder x > 3“, „keine Zahl“, „alle Zahlen außer 2“) oder ihr Bild ausgewertet; beim Lückentext die Zeile mit den Lücken. |
| `offen` | `{}`: Das Beispiel erfüllt die Bedingungen und wird als richtig erkannt, ein Scheitel, der eine Bedingung verletzt, nicht. |

Regeln, die die Prüfung in 10.5 erzwingt: `taschenrechner` an jeder Aufgabe, erst ab M; Toleranz nur mit Taschenrechner; Heftaufgaben nur an den genannten Stellen und mit „Im Heft:“; nie „Graph“ und nie f(x); bei Parabeln „Kreuzung“ auf F und G, „Schnittpunkt“ ab M; „Berührpunkt“ und „berührt“ nur auf E; Scheitelform, Normalform, quadratische Ergänzung, Lösungsformel und Diskriminante ab M; „y = x² + bx + c“ nur in 5.6 und 5.7 auf M und E; offene Aufgaben nur auf E.

## Klasse 10 Kapitel 6: Zufall und Wahrscheinlichkeit (ADR 0091)

Das Kapitel benutzt die Formate, Bilder und Nachweise aus Klasse 9 Kapitel 8 (Baumdiagramm, Glücksrad, Gefäß, `bruch` mit `gekuerzt`). Neu sind:

| Feld | Inhalt |
|---|---|
| `bild` (Art `kreisel`) | `{ art: "kreisel", kreisel: [{ name?, felder: [{ zeigt, grau? }] }] }`: ein oder zwei Kreisel als Vieleck mit gleich großen Feldern. `zeigt` ist „Kreis“, „Dreieck“, „Quadrat“, „Stern“ oder ein kurzer Text; `grau: true` färbt das Feld grau. Die Felder beginnen oben und laufen im Uhrzeigersinn. Ohne `name` heißt ein einzelner Kreisel „Kreisel“, zwei heißen „Kreisel 1“ und „Kreisel 2“. Nur auf M und E. |
| `bild` (Art `ergebnistabelle`) | `{ art: "ergebnistabelle", links, oben, zeichen, ecke?, markiert? }`: alle Ergebnisse zweier Stufen. `links` ist die erste Stufe, `oben` die zweite, `zeichen` „+“ (Summe), „·“ (Produkt) oder „zahl“ (zweistellige Zahl aus Zehner- und Einerziffer). `markiert` nennt Felder als `[Zeile, Spalte]`, ab 0 gezählt; sie sind farbig hinterlegt. |
| `daten` | Gewinnplan als Tabelle (Ereignis oder Los, Anzahl, Auszahlung). Im Kopf steht „Auszahlung“, nur auf E „Gewinn“ wie in der Prüfung. |
| `taschenrechner` | Bei jeder Aufgabe gesetzt. `true` nur auf M und E bei krummen Zahlen; `toleranz` 0,1 nur mit Taschenrechner und dem Auftrag „Runde …“. |
| `einheit: "€"` | Erwartungswert, Einsatz oder Auszahlung in Euro, auf Cent genau, negativ mit „−“. |
| `heftaufgabe` | Nur bei Z2, O1, W1 und P1 auf M und E; Format `luecken`, der Text beginnt mit „Im Heft:“ und nennt Kontrollwerte. |

Nachweise in 10.6 (`tools/pruefe-zufall10.mjs`; alle Nachweise aus 9.8 gelten weiter, gerechnet wird genau mit Brüchen):

| Art | Bedeutung |
|---|---|
| `laplace` | `{ werte, regel }`: einstufig. Die Lösung ist der Anteil der Werte, für die die Regel gilt (Dodekaeder, Zahlenrad, Lose). |
| `felder` | `{ links?, oben?, zeichen?, regel }`: zwei Stufen als Tabelle (zwei Würfel, Rubbellos). Ohne `links` und `oben` gilt die Ergebnistabelle im Bild. Sind im Bild Felder markiert, sind es genau die Felder der Regel. |
| `rad` | `{ folgen, felder? }`: Glücksrad mit Winkeln. Die Wahrscheinlichkeit eines Feldes ist sein Winkel durch 360°; die Lösung ist die Summe der Produkte der Folgen. |
| `ziehen` | `{ kugeln, folgen, zurueck }`: Ziehen mit oder ohne Zurücklegen. Zeigt das Bild ein Gefäß, liegen genau diese Kugeln darin. |
| `kreisel` | `{ regel }`: ein oder zwei Kreisel aus dem Bild; gezählt werden alle Kombinationen der Felder. |
| `erwartung` | `{ p, x, einsatz?, sicht?, soll? }`: Erwartungswert Σ p · x − Einsatz aus Sicht des Spielers (`sicht: "veranstalter"`: umgekehrt). `p` sind Brüche oder Ereignisse (`{ felder: Regel }`, `{ ziehen: Folgen }`). Ein „?“ in `x` oder `einsatz` steht für die Lösung; mit `soll` hat der Erwartungswert dann diesen Wert (faires Spiel: 0). Die Wahrscheinlichkeiten ergeben zusammen höchstens 1, jede Auszahlung und der Einsatz stehen in der Aufgabe. |

Zusätze bei allen: `als: "anzahl"` (nur zählen) oder `"prozent"`, `rund` (Stellen), `gegen` (1 minus), `luecke`, `nenner`, `nennt` (eine Antwort nennt den Wert).

Regeln, die die Prüfung in 10.6 erzwingt: `taschenrechner` an jeder Aufgabe, erlaubt und gerundet nur auf M und E; auf F und G gekürzte Brüche; auf F ein Bild oder eine Tabelle und kein Anforderungsbereich III; „Erwartungswert“, „Einsatz“ und P(…) ab G; „gleichzeitig“, Kreisel, Winkel am Glücksrad und Ā ab M; „Gewinn“ im Kopf eines Gewinnplans nur auf E; nie Urne, Fakultät, Lotto, Casino oder Wette; Ereignisse heißen nie E; Geld auf Cent genau; Heftaufgaben nur an den genannten Stellen.

## Klasse 10 Kapitel 7: Fit für die Prüfung (ADR 0092)

| Feld | Bedeutung |
|---|---|
| `hilfsmittel` | Nur in 10.7, bei jeder Aufgabe gesetzt. `false` in Teil A1 (10.7.1 bis 10.7.4): Band „Ohne Hilfsmittel: kein Taschenrechner, keine Formelsammlung.“, der Merkzettel neben der Aufgabe ist ausgeblendet. `true` in Teil A2 und B (10.7.5 bis 10.7.10): Band „Mit Hilfsmitteln: Taschenrechner und Formelsammlung erlaubt.“ Das Band ersetzt das Taschenrechner-Band. |
| `taschenrechner` | Bei jeder Aufgabe gesetzt; in Teil A1 immer `false`. In Teil A2 und B steuert es weiter Toleranz und „Runde …“. |
| `pruefer` | `{ lernziel, niveau }`: Die Aufgabe stammt aus dem Erzeuger eines anderen Lernziels (Klasse 10 Kapitel 1 bis 6 oder Vorstufe aus Klasse 8 und 9). Die Prüfung rechnet sie nach, als stünde sie dort, mit allen Regeln jenes Kapitels. Das Dashboard beachtet das Feld nicht. |
| `bild` (Art `muster`) | `{ art: "muster", figuren: [{ nr, felder: [[spalte, zeile], …] }] }`: drei oder vier Figuren aus Plättchen nebeneinander, jede mit „Figur nr“ beschriftet. |
| `heftaufgabe` | Genau eine auf M und eine auf E in jedem Lernziel von Teil A2 und B (24), keine in Teil A1. |

Nachweise in 10.7 für die Aufgaben ohne `pruefer` (`tools/pruefe-fit10.mjs`):

| Art | Bedeutung |
|---|---|
| `muster` | `{ f: [c, a, b], frage, … }`: Figur n hat c · n² + a · n + b Plättchen. Das Bild zeigt genau diese Anzahlen. `frage` ist `anzahl` (`n`: Figur), `zuwachs`, `nummer` (`wert`: Anzahl, gesucht ist die Figur), `ab` (`grenze`: erste Figur mit mehr Plättchen), `luecken` (`n`: Lücke → Figur), `koeffizienten` (Lücken a und b in „a · n + b“), `wachstum` (Antwort nennt den Zuwachs), `term` (jede Antwort ist ein Term in n; richtig sind genau die gleichwertigen, mit `mehrfach` genau zwei) oder `urteil` (`behauptung`: `doppelt`, `gibt`, `gleicherZuwachs`; die richtige Antwort beginnt mit „Stimmt.“ oder „Stimmt nicht.“ und jede Zahl in ihr wird nachgerechnet). |
| `fit` | `{ term, fest? }`: Kopfrechenaufgabe aus Teil A1 auf M. Der Term liefert die ganze Lösung; jede Zahl des Terms steht im Auftrag oder in `fest`. |

Regeln, die die Prüfung in 10.7 erzwingt: `hilfsmittel` an jeder Aufgabe und passend zum Prüfungsteil; in Teil A1 kein Taschenrechner und keine Heftaufgabe; `pruefer` nennt ein vorhandenes Lernziel außerhalb von 10.7; ohne `pruefer` nur Muster-Aufgaben in 10.7.2-T1 und Aufgaben mit dem Nachweis `fit`; quadratische Muster nur auf E, Terme mit n erst ab G, auf F und G jedes Muster im Bild. `pruefer` und `hilfsmittel` gibt es in keinem anderen Kapitel.
