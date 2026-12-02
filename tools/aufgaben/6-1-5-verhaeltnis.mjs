// Stolperstein „Verhältnis als Anteil“ aus der Niveauübersicht Klasse 6, T01 (ADR 0045, gebaut in ADR 0073): Der Aspekt Verhältnis
// gehört nur auf E (BP ZVO (5)). Vier feste Aufgaben ersetzen je einen Platz in 6.1.5-T1-E und 6.1.5-T2-E.

import { zahl, bruch, h1, fehlerliste } from '../werkzeug.mjs';

export const VERHAELTNIS = {
  // 6.1.5-T1-E-03: Anzahl aus Verhältnis und Gesamtzahl.
  klasse: () => zahl('In einer Klasse kommen auf 2 Jungen 3 Mädchen.\nIn der Klasse sind 30 Kinder.\nBerechne, wie viele Mädchen in der Klasse sind.', 18,
    fehlerliste(18, [[20, 'verhaeltnis-als-anteil'], [12, 'sach-frage-verfehlt'], [45, 'verhaeltnis-als-anteil']]),
    h1('2 Jungen und 3 Mädchen sind zusammen 5 Kinder. Die Mädchen sind 3 von 5 Teilen.'), { nachweis: ['2 + 3 = 5', '3⁄5 von 30 = 18'] }),
  // 6.1.5-T1-E-05: Mischungsverhältnis.
  schorle: () => zahl('Mia mischt Apfelsaft und Wasser im Verhältnis 1 : 4.\nSie macht 2 l Schorle.\nBerechne, wie viel Milliliter Apfelsaft sie braucht.', 400,
    fehlerliste(400, [[500, 'verhaeltnis-als-anteil'], [1600, 'sach-frage-verfehlt'], [200, 'sach-schritt-vergessen']]),
    h1('Im Verhältnis 1 : 4 sind 1 Teil Saft und 4 Teile Wasser zusammen 5 Teile.'), { einheit: 'ml', nachweis: ['2 l = 2000 ml', '1 + 4 = 5', '1⁄5 von 2000 ml = 400 ml'] }),
  // 6.1.5-T2-E-02: Anteil aus einem Verhältnis (Beispiel T01-E-03 der Niveauübersicht).
  gruppe: () => bruch('In einer Gruppe kommen auf 2 Jungen 3 Mädchen.\nGib an, welcher Anteil der Gruppe Mädchen sind.', '3⁄5',
    [['3⁄2', 'verhaeltnis-als-anteil'], ['2⁄3', 'verhaeltnis-als-anteil'], ['2⁄5', 'sach-frage-verfehlt']],
    h1('Zähle zuerst alle Teile zusammen: 2 Jungen und 3 Mädchen. Das ist das Ganze.'), { gekuerzt: true, nachweis: ['2 + 3 = 5', '3 : 5 = 3⁄5'] }),
  // 6.1.5-T2-E-05: Anteil aus einem Verhältnis mit anderen Zahlen.
  kugeln: () => bruch('In einem Beutel liegen rote und blaue Kugeln im Verhältnis 3 : 5.\nGib an, welcher Anteil der Kugeln rot ist.', '3⁄8',
    [['3⁄5', 'verhaeltnis-als-anteil'], ['5⁄8', 'sach-frage-verfehlt'], ['5⁄3', 'verhaeltnis-als-anteil']],
    h1('Auf 3 rote kommen 5 blaue Kugeln. Wie viele Kugeln sind das zusammen?'), { gekuerzt: true, nachweis: ['3 + 5 = 8', '3 : 8 = 3⁄8'] }),
};
