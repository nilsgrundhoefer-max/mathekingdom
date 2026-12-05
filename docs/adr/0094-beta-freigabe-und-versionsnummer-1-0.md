# Beta, Freigabe und die Versionsnummer 1.0

Mit 0.110 (04.12.2026) liegen die Aufgaben der Klassen 5 bis 10 vollständig vor (14 664 Aufgaben in 49 Kapiteln). Nils hat damit die Alpha für abgeschlossen erklärt. In zwei Fragerunden am 05.12.2026 (Q1 bis Q19) wurde festgelegt, wie es weitergeht.

**Beta ohne Funktionsstopp.** Ab jetzt arbeiten Nils' Klassen regelmäßig mit Mathekingdom. Erwogen und verworfen wurde ein Funktionsstopp, in dem nur noch Fehler behoben werden; Nils will konstant weiterarbeiten. Was die Beta von der Alpha trennt, ist deshalb nicht der Umfang der Arbeit, sondern der Einsatz: Kein Speicherstand darf verloren gehen oder unbrauchbar werden, und in die Klassen kommt nur ein Stand, der die Abnahme im Schulnetz bestanden hat. Die Beta läuft bis zum Ende des ersten Halbjahrs 2026/27.

**Freigabe für die Fachschaft.** Ziel ist die Mathe-Fachschaft der eigenen Schule; andere Schulen höchstens später. Bedingungen: Lehrer-Dashboard überarbeitet (eigener Thread), Fehler und Hindernisse aus dem Schüler-Audit der Klassen 8 bis 10 behoben (eigener Thread; das Audit von 0.64 deckte nur 5 bis 7), Abnahme im Schulnetz bestanden, Datenschutzkonzept von der Schulleitung abgenommen (eine Zustimmung liegt noch nicht vor), Lizenz festgelegt, automatische Prüfung grün. Ein Handbuch ist keine Bedingung; ob es gebraucht wird, entscheidet sich nach der Überarbeitung des Lehrer-Dashboards.

**1.0 heißt Freigabe.** Bisher stieg die erste Ziffer nur, wenn alte Speicherstände oder Klassendateien nicht mehr passten. Diese Regel hätte eine 1.0 für die Freigabe verboten, solange nichts bricht. Neu: Die Freigabe trägt 1.0. Danach steigt die erste Ziffer wieder nur bei einem solchen Bruch. Erwogen und verworfen wurde, die Phase nur als Beschriftung zu führen und die Nummer unberührt zu lassen; für die Fachschaft ist „1.0“ das verständlichere Zeichen.

**Automatische Prüfung.** Bis 0.110 liefen die Tests nur von Hand vor jedem Pull Request. Seit diesem ADR prüft GitHub Actions jeden Pull Request und jeden Stand auf main: `npm test`, ob `npm run pool` den Aufgabenpool unverändert lässt, und ob `npm run build` durchläuft. Die langen Browserläufe (tests/browser-*.mjs, Layoutprüfung) bleiben in der Cloud.

**Lizenz.** Das Repository ist öffentlich, weil GitHub Pages die Dashboards daraus liefert. Es steht unter CC BY-NC-SA 4.0: Andere Schulen dürfen es nutzen und verändern, aber nicht verkaufen, und müssen Änderungen gleich weitergeben. Eine Durchsicht aller 14 664 Aufgaben gegen die vorliegenden Vorlagen (Abschlussprüfung 2023, Kopiervorlagen „Was kann ich?“, Kompetenzraster, Formelsammlung) fand keine wörtlich übernommenen Aufgabentexte; gleiche Folgen von sieben Wörtern waren nur Zahlenreihen und allgemeine Wendungen wie „geht durch den Punkt P“. Schnittpunkt dient nur als Gliederung.

## Consequences

- VERSIONEN.md nennt die neue Regel. 0.103 ist als im Schulnetz erprobt (04.12.2026) eingetragen.
- Die Beta-Regel „kein Speicherstand geht verloren“ gilt für jede Version: Eine Änderung am Speicherstand braucht eine Übernahme alter Stände.
- Rückmeldungen aus dem Unterricht kommen wöchentlich: Nils legt Aufgabenmeldungen und Betriebsprotokoll im Projektordner ab, ein Thread „Meldungen der Woche“ arbeitet sie als kleine Version ab.
- Probeprüfung am Stück, lange Wahlaufgaben und die Lösungsansicht für die Lehrkraft bleiben vorgemerkt; sie sind keine Bedingung der Freigabe.
