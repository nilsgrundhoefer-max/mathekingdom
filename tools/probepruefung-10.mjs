// Klasse 10: Probeprüfung (ADR 0099). Zwei ganze Prüfungsdurchgänge zum Realschulabschluss in Baden-Württemberg.
// Grilling mit Nils, 2026-12-05 („Rest wie empfohlen“):
// - Aufbau wie die Prüfung ab 2024: Teil A1 ohne Hilfsmittel (10 Punkte), Teil A2 mit Hilfsmitteln (20 Punkte), Teil B mit drei
//   Wahlaufgaben B1 bis B3 aus je zwei Teilen a und b (je 5 Punkte), von denen zwei bearbeitet werden (20 Punkte). Zusammen 50 Punkte.
// - Zeiten nach den Ausführungsbestimmungen 2027: A1 45 Minuten, dann 20 Minuten Pause, dann A2 und B 165 Minuten.
// - Jede Wahlaufgabe hat eine Teilaufgabe zum funktionalen Zusammenhang (Ausführungsbestimmungen).
// - Nur M-Niveau (die Prüfung ist die Definition von M), gesiezt wie im Original, feste Zahlen für alle Kinder.
// - Archetypen aus den Prüfungen 2021 bis 2024 (Übersichten von walterbauer.net, Blueprint in docs/quellen), aber neue Kontexte und Zahlen.
//   Keine Aufgabe ist wörtlich übernommen.
// Eine Aufgabe der Prüfung (A1/1, A2/3, B1a …) hat einen gemeinsamen Text und ein Bild und darunter Teile. Jeder Teil ist eine Aufgabe im
// Format des Aufgabenpools (zahl, luecken, auswahl, term, loesungen, bruch, tabelle) mit Punkten. In einem Lückentext trägt jede Lücke
// ihre eigenen Punkte; sonst zählt der Teil ganz oder gar nicht. Der Nachweis nennt je Lösung den Rechenweg als Term
// (tools/pruefe-probe10.mjs rechnet ihn unabhängig nach). Der Lösungsweg steht nach der Abgabe beim Kind und im Lösungsheft.

const RAD = Math.PI / 180;
const sin = (g) => Math.sin(g * RAD), cos = (g) => Math.cos(g * RAD), tan = (g) => Math.tan(g * RAD), atan = (x) => Math.atan(x) / RAD;
const r = (x, st = 1) => Math.round(x * 10 ** st + 1e-9 * Math.sign(x)) / 10 ** st;
// Zahl als Text mit Komma und echtem Minus, auf st Stellen gerundet.
const de = (x, st = 1) => { const t = r(x, st).toFixed(st).replace('.', ','); return t.startsWith('-') ? `−${t.slice(1)}` : t; };
const p3 = (x) => Math.round(x * 1000) / 1000;
// Lücke mit Punkten. Gerundete Werte bekommen die Rundungstoleranz einer Einheit der letzten Stelle.
const lz = (loesung, punkte, extra = {}) => ({ loesung, punkte, typischeFehler: [], ...extra });
const tol = (st) => ({ toleranz: 10 ** -st });

let laufend = 0;
// Ein Teil einer Prüfungsaufgabe. `teil` ist eine Aufgabe im Format des Pools; hilfsmittel und taschenrechner setzt der Prüfungsteil.
const teil = (t) => ({ ...t, typischeFehler: t.typischeFehler ?? [] });
const opt = (text, richtig = false) => ({ text, richtig });

function aufgabe(nr, punkte, { text, bild, daten, teile, weg }) {
  laufend++;
  return { nr, punkte, text, ...(bild && { bild }), ...(daten && { daten }), teile, loesungsweg: weg };
}

// ---------- Bildhelfer ----------
const P = (n, x, y, extra = {}) => ({ n, p: [p3(x), p3(y)], ...extra });
const L = (a, b, extra = {}) => ({ a, b, ...extra });
const M = (a, b, t) => ({ a, b, t });
const W = (s, a, b, extra) => ({ s, a, b, ...extra });
// Regelmäßiges n-Eck mit Seite a, erste Seite unten waagerecht ab (0|0), Ecken gegen den Uhrzeigersinn (für Körperbilder).
function vieleck(n, a) {
  const e = [[0, 0]];
  for (let i = 1; i < n; i++) { const [x, y] = e[i - 1], w = (360 / n) * (i - 1); e.push([p3(x + a * cos(w)), p3(y + a * sin(w))]); }
  return e;
}

// =====================================================================================================================
// Probeprüfung 1
// =====================================================================================================================
function probe1() {
  // ---------- Teil A1 ----------
  const a11 = aufgabe('A1/1', 1.5, {
    text: 'Ein Würfel mit der Kantenlänge 6 cm und eine quadratische Pyramide haben dasselbe Volumen.\nDie Grundkante der Pyramide ist ebenfalls 6 cm lang.',
    bild: { art: 'koerper', form: 'pyramide', einheit: 'cm', grund: [[0, 0], [6, 0], [6, 6], [0, 6]], h: 18, namen: false,
      hilfspunkte: { _M: ['A', 'B', 'C', 'D'] }, masse: [{ von: 'A', bis: 'B', t: 'a = 6 cm' }], strecken: [{ von: 'S', bis: '_M', t: 'h = ?', stil: 'hilfs' }] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie die Höhe der Pyramide.\nh = {{a}} cm', luecken: { a: lz(18, 1.5) },
      nachweis: [{ luecke: 'a', term: '6 · 6 · 6 · 3 : (6 · 6)' }] })],
    weg: ['Volumen des Würfels: V = 6 · 6 · 6 = 216 cm³', 'Pyramide: V = 1⁄3 · G · h = 1⁄3 · 36 · h = 12 · h', '12 · h = 216, also h = 18 cm'],
  });
  const a12 = aufgabe('A1/2', 1, {
    text: 'In einem Beutel liegen 10 Kugeln: 5 rote (r), 3 grüne (g) und 2 blaue (b).\nMaja zieht nacheinander zwei Kugeln ohne Zurücklegen.\nDas Baumdiagramm ist nicht vollständig.',
    bild: { art: 'baum', zeile: 50, aeste: [
      { n: 'r', p: '5⁄10', kinder: [{ n: 'r', p: { luecke: 'a' } }, { n: 'g', p: '3⁄9' }, { n: 'b', p: '2⁄9' }] },
      { n: 'g', p: '3⁄10', kinder: [{ n: 'r', p: '5⁄9' }, { n: 'g', p: '2⁄9' }, { n: 'b', p: { luecke: 'b' } }] },
      { n: 'b', p: '2⁄10', kinder: [{ n: 'r', p: '5⁄9' }, { n: 'g', p: '3⁄9' }, { n: 'b', p: '1⁄9' }] }] },
    teile: [teil({ format: 'luecken', text: 'Ergänzen Sie die beiden fehlenden Wahrscheinlichkeiten (a) und (b).\n(a) = {{a}}⁄9\n(b) = {{b}}⁄9',
      luecken: { a: lz(4, 0.5), b: lz(2, 0.5) }, nachweis: [{ luecke: 'a', term: '5 − 1' }, { luecke: 'b', term: '2' }] })],
    weg: ['Nach einer roten Kugel liegen noch 9 Kugeln im Beutel, davon 4 rote: (a) = 4⁄9.', 'Nach einer grünen Kugel liegen noch 9 Kugeln im Beutel, davon 2 blaue: (b) = 2⁄9.'],
  });
  const a13 = aufgabe('A1/3', 1, {
    text: 'Gegeben sind vier Terme in Zehnerpotenzschreibweise:\n4 · 10⁵\n0,3 · 10⁷\n25 · 10⁴\n7000 · 10²',
    teile: [teil({ format: 'zahl', text: 'Welcher Term hat den größten Wert? Geben Sie diesen Wert ohne Zehnerpotenzschreibweise an.', loesung: 3000000, punkte: 1,
      nachweis: [{ term: '0,3 · 10 · 10 · 10 · 10 · 10 · 10 · 10' }, { vergleich: ['4 · 100000', '25 · 10000', '7000 · 100'] }] })],
    weg: ['4 · 10⁵ = 400 000', '0,3 · 10⁷ = 3 000 000', '25 · 10⁴ = 250 000', '7000 · 10² = 700 000', 'Den größten Wert hat 0,3 · 10⁷ = 3 000 000.'],
  });
  const musterFigur = (n) => [...Array.from({ length: n }, (_, y) => [0, y]), ...Array.from({ length: n + 2 }, (_, x) => [x, n])];
  const a14 = aufgabe('A1/4', 2, {
    text: 'Jonas legt Figuren aus Plättchen. Die ersten drei Figuren hat er bereits gelegt.\nn gibt die Nummer der Figur an, s die Anzahl der Plättchen.',
    bild: { art: 'muster', figuren: [1, 2, 3].map((nr) => ({ nr, felder: musterFigur(nr) })) },
    teile: [
      teil({ format: 'luecken', text: 'a) Wie viele Plättchen braucht Jonas für Figur 6?\n{{a}} Plättchen', luecken: { a: lz(14, 1) }, nachweis: [{ luecke: 'a', term: '2 · 6 + 2' }, { muster: [4, 6, 8] }] }),
      teil({ format: 'auswahl', text: 'b) Mit welchen beiden Formeln kann Jonas die Anzahl der Plättchen für jede Figur berechnen? Kreuzen Sie an.', mehrfach: true, punkte: 1,
        optionen: [opt('s = 2 · n + 2', true), opt('s = 4 · n'), opt('s = 2 · (n + 1)', true), opt('s = n + 4')], nachweis: [{ formeln: { 's = 2 · n + 2': '2 · n + 2', 's = 4 · n': '4 · n', 's = 2 · (n + 1)': '2 · (n + 1)', 's = n + 4': 'n + 4' }, muster: [4, 6, 8] }] }),
    ],
    weg: ['Von Figur zu Figur kommen 2 Plättchen dazu: 4, 6, 8, 10, 12, 14. Figur 6 hat 14 Plättchen.',
      'Figur n hat eine Säule aus n Plättchen und darunter eine Reihe aus n + 2 Plättchen: s = n + n + 2 = 2 · n + 2 = 2 · (n + 1).',
      's = 4 · n stimmt nur für n = 1, s = n + 4 nur für n = 2.'],
  });
  const a15 = aufgabe('A1/5', 1, {
    text: 'Ergänzen Sie ohne Taschenrechner.',
    teile: [teil({ format: 'luecken', text: 'sin 150° = sin {{a}}°\ncos 60° = {{b}}', luecken: { a: lz(30, 0.5), b: lz('0,5', 0.5) },
      nachweis: [{ luecke: 'a', term: '180 − 150' }, { luecke: 'b', term: 'cos 60°' }] })],
    weg: ['Im Einheitskreis gilt sin(180° − α) = sin α, also sin 150° = sin 30°.', 'cos 60° = 0,5 (im gleichseitigen Dreieck ist die halbe Seite halb so lang wie die Seite).'],
  });
  const rangliste1 = [4, 6, 7, 9, 10, 12, 15, 16, 18, 22, 25];
  const a16 = aufgabe('A1/6', 2, {
    text: 'Ein Sportverein hat 11 Kinder gefragt, wie viele Minuten sie für den Weg zum Training brauchen.\nRangliste: 4, 6, 7, 9, 10, 12, 15, 16, 18, 22, 25',
    bild: { art: 'boxplot', einheit: 'min', skala: { von: 0, bis: 26, schritt: 2, fein: 1 }, plots: [{ name: 'A', werte: [4, 7, 12, 18, 25] }, { name: 'B', werte: [4, 7, 10, 18, 25] }] },
    teile: [
      teil({ format: 'auswahl', text: 'a) Welcher Boxplot gehört zur Rangliste? Kreuzen Sie die Antwort mit der richtigen Begründung an.', mehrfach: false, punkte: 1,
        optionen: [opt('Boxplot A, denn der Zentralwert ist 12 min.', true), opt('Boxplot B, denn der Zentralwert ist 10 min.'), opt('Boxplot A, denn die Spannweite ist 25 min.'), opt('Boxplot B, denn das untere Quartil ist 7 min.')],
        nachweis: [{ fuenf: rangliste1, plot: [4, 7, 12, 18, 25] }] }),
      teil({ format: 'auswahl', text: 'b) Zwei weitere Kinder brauchen 5 min und 30 min.\nTim behauptet: „Der Zentralwert ändert sich durch die beiden neuen Werte nicht.“\nBeurteilen Sie Tims Behauptung.', mehrfach: false, punkte: 1,
        optionen: [opt('Stimmt. Ein Wert kommt unter 12 min dazu und einer darüber, der Zentralwert bleibt 12 min.', true), opt('Stimmt nicht. Mit 13 Werten ist der Zentralwert der Mittelwert von 12 und 15.'),
          opt('Stimmt nicht. Der größte Wert ist jetzt 30 min, also steigt auch der Zentralwert.'), opt('Stimmt. Neue Werte ändern den Zentralwert nie.')],
        nachweis: [{ zentralwert: [...rangliste1, 5, 30], gleich: 12 }] }),
    ],
    weg: ['Zentralwert: der 6. von 11 Werten, also 12 min. Unteres Quartil: Zentralwert von 4, 6, 7, 9, 10, also 7 min. Oberes Quartil: 18 min.',
      'Boxplot B hat den Zentralwert 10 min und passt nicht.', 'Mit 5 und 30 sind es 13 Werte: 4, 5, 6, 7, 9, 10, 12, 15, 16, 18, 22, 25, 30. Der 7. Wert ist 12 min. Tim hat recht.'],
  });
  const a17 = aufgabe('A1/7', 1.5, {
    text: '500 Jugendliche wurden nach ihrer liebsten Freizeitbeschäftigung gefragt (siehe Diagramm).',
    bild: { art: 'saeulen', titel: 'Liebste Freizeitbeschäftigung', einheit: 'Anzahl', max: 200, schritt: 50, werteZeigen: true,
      saeulen: [{ name: 'Sport', wert: 150 }, { name: 'Musik', wert: 100 }, { name: 'Medien', wert: 175 }, { name: 'Lesen', wert: 75 }] },
    teile: [
      teil({ format: 'luecken', text: 'a) Geben Sie den Anteil der Jugendlichen mit Sport in Prozent an.\n{{a}} %', luecken: { a: lz(30, 0.5) }, nachweis: [{ luecke: 'a', term: '150 : 500 · 100' }] }),
      teil({ format: 'luecken', text: 'b) 40 % der Jugendlichen mit Sport sind Mädchen. Von diesen Mädchen spielt jedes vierte Fußball.\nBerechnen Sie die Anzahl der Mädchen, die Fußball spielen.\n{{a}} Mädchen',
        luecken: { a: lz(15, 1) }, nachweis: [{ luecke: 'a', term: '150 · 40 : 100 : 4' }] }),
    ],
    weg: ['150 von 500 sind 150⁄500 = 30⁄100 = 30 %.', '40 % von 150 sind 60 Mädchen. Ein Viertel von 60 sind 15 Mädchen.'],
  });

  // ---------- Teil A2 ----------
  // A2/1: rechtwinkliges Dreieck ABC (rechter Winkel bei B), D auf BC.
  const ab = 6, wA = 32, wC = 28;
  const bd = ab * tan(wA), bc = ab / tan(wC), ad = ab / cos(wA), ac = ab / sin(wC), dc = bc - bd, u = ad + dc + ac;
  const a21 = aufgabe('A2/1', 4, {
    text: `Im rechtwinkligen Dreieck ABC liegt der Punkt D auf der Seite BC.\nEs gilt:\nA̅B̅ = 6,0 cm\n∢BAD = ${wA},0°\n∢ACB = ${wC},0°`,
    bild: { art: 'figur', punkte: [P('A', 0, 0), P('B', ab, 0), P('C', ab, bc), P('D', ab, bd)],
      linien: [L('A', 'B'), L('B', 'C'), L('C', 'A'), L('A', 'D')], winkel: [W('B', 'C', 'A', { wert: 90 }), W('A', 'B', 'D', { wert: wA }), W('C', 'A', 'B', { wert: wC })], masse: [M('A', 'B', '6,0 cm')] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie den Umfang des Dreiecks ADC.\nRunden Sie auf eine Stelle nach dem Komma.\nA̅D̅ = {{a}} cm\nD̅C̅ = {{b}} cm\nA̅C̅ = {{c}} cm\nUmfang u = {{d}} cm',
      luecken: { a: lz(de(ad), 1, tol(1)), b: lz(de(dc), 1.5, tol(1)), c: lz(de(ac), 1, tol(1)), d: lz(de(u), 0.5, tol(1)) },
      nachweis: [{ luecke: 'a', term: '6 : cos 32°' }, { luecke: 'b', term: '6 : tan 28° − 6 · tan 32°' }, { luecke: 'c', term: '6 : sin 28°' }, { luecke: 'd', term: '6 : cos 32° + 6 : tan 28° − 6 · tan 32° + 6 : sin 28°' }],
      figur: { a: ['A', 'D'], b: ['D', 'C'], c: ['A', 'C'] } })],
    weg: [`A̅D̅ = 6,0 cm : cos 32° ≈ ${de(ad, 2)} cm`, `B̅D̅ = 6,0 cm · tan 32° ≈ ${de(bd, 2)} cm`, `B̅C̅ = 6,0 cm : tan 28° ≈ ${de(bc, 2)} cm`,
      `D̅C̅ = B̅C̅ − B̅D̅ ≈ ${de(dc, 2)} cm`, `A̅C̅ = 6,0 cm : sin 28° ≈ ${de(ac, 2)} cm`, `u = A̅D̅ + D̅C̅ + A̅C̅ ≈ ${de(u)} cm`],
  });
  // A2/2: regelmäßige sechsseitige Pyramide, Seitenkante s und ihr Neigungswinkel ε gegen die Grundfläche.
  const s6 = 13, e6 = 58, a6 = s6 * cos(e6), h6 = s6 * sin(e6), g6 = (3 * Math.sqrt(3) / 2) * a6 ** 2, v6 = (g6 * h6) / 3;
  const a22 = aufgabe('A2/2', 3.5, {
    text: 'Gegeben ist eine regelmäßige sechsseitige Pyramide.\nDie Seitenkante s ist 13,0 cm lang.\nSie ist um ε = 58,0° gegen die Grundfläche geneigt.',
    bild: { art: 'koerper', form: 'pyramide', einheit: 'cm', grund: vieleck(6, p3(a6)).map(([x, y]) => [p3(x + a6 / 2), p3(y)]), h: p3(h6), namen: false,
      hilfspunkte: { _M: ['A', 'B', 'C', 'D', 'E', 'F'] }, strecken: [{ von: 'S', bis: 'A', t: 's = 13,0 cm' }, { von: '_M', bis: 'A', stil: 'hilfs' }, { von: 'S', bis: '_M', stil: 'hilfs' }],
      dreiecke: [['S', '_M', 'A']], rechte: [{ s: '_M', a: 'S', b: 'A' }], winkel: [{ s: 'A', a: '_M', b: 'S', n: 'ε' }] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie das Volumen der Pyramide.\nRunden Sie auf eine Stelle nach dem Komma.\nGrundkante a = {{a}} cm\nKörperhöhe h = {{b}} cm\nVolumen V = {{c}} cm³',
      luecken: { a: lz(de(a6), 1, tol(1)), b: lz(de(h6), 1, tol(1)), c: lz(de(v6), 1.5, { toleranz: 2 }) },
      nachweis: [{ luecke: 'a', term: '13 · cos 58°' }, { luecke: 'b', term: '13 · sin 58°' }, { luecke: 'c', term: '1 : 3 · 3 · √3 : 2 · (13 · cos 58°)² · 13 · sin 58°' }] })],
    weg: ['Im regelmäßigen Sechseck ist der Abstand von der Mitte zu einer Ecke so lang wie die Grundkante a.',
      `a = 13,0 cm · cos 58° ≈ ${de(a6, 2)} cm`, `h = 13,0 cm · sin 58° ≈ ${de(h6, 2)} cm`, `G = 6 · a² · √3 : 4 ≈ ${de(g6, 2)} cm²`, `V = 1⁄3 · G · h ≈ ${de(v6)} cm³`],
  });
  const a23 = aufgabe('A2/3', 3.5, {
    text: 'Die Abbildung zeigt eine nach oben geöffnete verschobene Normalparabel p.',
    bild: { art: 'gitter', b: 10, h: 12, achsen: true, ursprung: [3, 4], parabeln: [{ a: 1, d: 2, e: -3, stil: 'farbe' }], texte: [{ x: 6.3, y: 6, t: 'p' }] },
    teile: [
      teil({ format: 'term', text: 'a) Bestimmen Sie die Funktionsgleichung von p in der Form y = x² + bx + c. Entnehmen Sie dazu geeignete Werte aus der Abbildung.', loesung: 'x² − 4x + 1', variablen: ['x'], form: 'frei', vor: 'y =', hoch: 2, punkte: 1.5,
        nachweis: [{ parabel: { d: 2, e: -3 }, gleich: 'x² − 4x + 1' }] }),
      teil({ format: 'loesungen', was: 'schnittpunkt', text: 'b) Die Gerade g hat die Steigung m = −1 und schneidet die y-Achse im Punkt P(0|5).\nBerechnen Sie die Koordinaten der Schnittpunkte von p und g.', loesungen: ['−1|6', '4|1'], punkte: 2,
        nachweis: [{ schnitt: { f: [1, -4, 1], g: [-1, 5] } }] }),
    ],
    weg: ['Scheitelpunkt aus der Abbildung: S(2|−3). y = (x − 2)² − 3 = x² − 4x + 1', 'g: y = −x + 5',
      'x² − 4x + 1 = −x + 5, also x² − 3x − 4 = 0', 'x₁,₂ = 1,5 ± √(2,25 + 4) = 1,5 ± 2,5, also x₁ = 4 und x₂ = −1', 'Schnittpunkte: (4|1) und (−1|6)'],
  });
  const a24 = aufgabe('A2/4', 3, {
    text: 'In einer Dose liegen 12 Kekse: 5 mit Schokolade, 4 mit Vanille und 3 mit Zimt.\nLea nimmt ohne hinzusehen zwei Kekse gleichzeitig.\nGeben Sie die Wahrscheinlichkeiten als Bruch an.',
    teile: [
      teil({ format: 'bruch', text: 'a) Wie groß ist die Wahrscheinlichkeit, dass beide Kekse mit Schokolade sind?', loesung: '5⁄33', punkte: 1, nachweis: [{ term: '5 : 12 · 4 : 11' }] }),
      teil({ format: 'bruch', text: 'b) Wie groß ist die Wahrscheinlichkeit, dass höchstens ein Keks mit Vanille ist?', loesung: '10⁄11', punkte: 1, nachweis: [{ term: '1 − 4 : 12 · 3 : 11' }] }),
      teil({ format: 'bruch', text: 'c) Wie groß ist die Wahrscheinlichkeit, dass kein Keks mit Zimt ist?', loesung: '6⁄11', punkte: 1, nachweis: [{ term: '9 : 12 · 8 : 11' }] }),
    ],
    weg: ['Zwei gleichzeitig ziehen ist wie zweimal nacheinander ohne Zurücklegen.', 'a) 5⁄12 · 4⁄11 = 20⁄132 = 5⁄33',
      'b) Gegenereignis „zwei mit Vanille“: 4⁄12 · 3⁄11 = 12⁄132 = 1⁄11. Also 1 − 1⁄11 = 10⁄11.', 'c) 9⁄12 · 8⁄11 = 72⁄132 = 6⁄11'],
  });
  const a25 = aufgabe('A2/5', 3, {
    text: 'Lösen Sie die Gleichung.\n(2x − 1)² − (x + 3)(x − 3) = 5x + 40',
    teile: [teil({ format: 'loesungen', text: 'Geben Sie alle Lösungen an.', loesungen: ['5', '−2'], punkte: 3, nachweis: [{ gleichung: '(2x − 1)² − (x + 3)(x − 3) = 5x + 40' }] })],
    weg: ['4x² − 4x + 1 − (x² − 9) = 5x + 40', '3x² − 4x + 10 = 5x + 40', '3x² − 9x − 30 = 0, also x² − 3x − 10 = 0', 'x₁,₂ = 1,5 ± √(2,25 + 10) = 1,5 ± 3,5', 'x₁ = 5, x₂ = −2'],
  });
  const f21 = 480, f24 = 644, q6 = 1.035, prog = f24 * q6 ** 4;
  const a26 = aufgabe('A2/6', 3, {
    text: 'Das Diagramm zeigt die Zahl der Fahrgäste einer Fähre in den Jahren 2021 bis 2024.',
    bild: { art: 'saeulen', titel: 'Fahrgäste der Fähre', einheit: 'Fahrgäste in Tausend', max: 700, schritt: 100, werteZeigen: true,
      saeulen: [{ name: '2021', wert: 480 }, { name: '2022', wert: 560 }, { name: '2023', wert: 602 }, { name: '2024', wert: 644 }] },
    teile: [
      teil({ format: 'luecken', text: 'a) Um wie viel Prozent ist die Zahl der Fahrgäste von 2021 bis 2024 insgesamt gestiegen?\nRunden Sie auf eine Stelle nach dem Komma.\n{{a}} %',
        luecken: { a: lz(de(((f24 - f21) / f21) * 100), 1, tol(1)) }, nachweis: [{ luecke: 'a', term: '(644 − 480) : 480 · 100' }] }),
      teil({ format: 'luecken', text: 'b) Im Jahr 2021 waren es 20 % weniger Fahrgäste als im Jahr 2020.\nBerechnen Sie die Zahl der Fahrgäste im Jahr 2020.\n{{a}} Tausend',
        luecken: { a: lz(600, 1) }, nachweis: [{ luecke: 'a', term: '480 : 0,8' }] }),
      teil({ format: 'luecken', text: 'c) Ab 2024 soll die Zahl der Fahrgäste jedes Jahr um 3,5 % bezogen auf das Vorjahr steigen.\nWie viele Fahrgäste wären es dann im Jahr 2028?\nRunden Sie auf Tausend.\n{{a}} Tausend',
        luecken: { a: lz(Math.round(prog), 1, { toleranz: 1 }) }, nachweis: [{ luecke: 'a', term: '644 · 1,035⁴', stellen: 0 }] }),
    ],
    weg: [`a) (644 − 480) : 480 ≈ 0,3417, also ${de(((f24 - f21) / f21) * 100)} %`, 'b) 2021 waren es 80 % von 2020: 480 : 0,8 = 600 Tausend Fahrgäste.',
      `c) 644 · 1,035⁴ ≈ ${de(prog, 2)}, also etwa ${Math.round(prog)} Tausend Fahrgäste.`],
  });

  // ---------- Teil B ----------
  // B1a: Rechteck ABCD, E auf BC.
  const ra = 12, rb = 7, wE = 25;
  const be = ra * tan(wE), ae = ra / cos(wE), ec = rb - be;
  const eps = atan(ra / ec) + 0; // Winkel AED: zwischen EA und ED
  const epsWert = (() => { const ea = [-ra, -be], ed = [-ra, rb - be]; const c = (ea[0] * ed[0] + ea[1] * ed[1]) / Math.hypot(...ea) / Math.hypot(...ed); return Math.acos(c) / RAD; })();
  void eps;
  const uAECD = ae + ec + ra + rb;
  const b1a = aufgabe('B1a', 5, {
    text: 'Im Rechteck ABCD liegt der Punkt E auf der Seite BC.\nEs gilt:\nA̅B̅ = 12,0 cm\nB̅C̅ = 7,0 cm\n∢BAE = 25,0°',
    bild: { art: 'figur', punkte: [P('A', 0, 0), P('B', ra, 0), P('C', ra, rb), P('D', 0, rb), P('E', ra, be)],
      linien: [L('A', 'B'), L('B', 'C'), L('C', 'D'), L('D', 'A'), L('A', 'E'), L('E', 'D')],
      winkel: [W('A', 'B', 'E', { wert: wE }), W('E', 'A', 'D', { n: 'ε', frage: true }), W('B', 'C', 'A', { wert: 90 })], masse: [M('A', 'B', '12,0 cm'), M('C', 'B', '7,0 cm')] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie die Länge der Strecke AE, den Winkel ε = ∢AED und den Umfang des Vierecks AECD.\nRunden Sie auf eine Stelle nach dem Komma.\nA̅E̅ = {{a}} cm\nε = {{b}}°\nUmfang u = {{c}} cm',
      luecken: { a: lz(de(ae), 1, tol(1)), b: lz(de(epsWert), 2, tol(1)), c: lz(de(uAECD), 2, tol(1)) },
      nachweis: [{ luecke: 'a', term: '12 : cos 25°' }, { luecke: 'b', term: '180 − (90 − 25) − tan⁻¹(12 : (7 − 12 · tan 25°))' }, { luecke: 'c', term: '12 : cos 25° + 7 − 12 · tan 25° + 12 + 7' }],
      figur: { a: ['A', 'E'], b: { s: 'E', a: 'A', b: 'D' } } })],
    weg: [`A̅E̅ = 12,0 cm : cos 25° ≈ ${de(ae, 2)} cm`, `B̅E̅ = 12,0 cm · tan 25° ≈ ${de(be, 2)} cm, also E̅C̅ = 7,0 cm − B̅E̅ ≈ ${de(ec, 2)} cm`,
      '∢AEB = 90° − 25° = 65°', `Im Dreieck DEC: tan(∢DEC) = 12,0 : ${de(ec, 2)}, also ∢DEC ≈ ${de(atan(ra / ec), 2)}°`,
      `ε = 180° − 65° − ∢DEC ≈ ${de(epsWert)}°`, `u = A̅E̅ + E̅C̅ + C̅D̅ + D̅A̅ ≈ ${de(uAECD)} cm`],
  });
  const b1b = aufgabe('B1b', 5, {
    text: 'Die Parabel p₁ hat die Funktionsgleichung y = x² − 6x + 5.\nDie nach oben geöffnete verschobene Normalparabel p₂ hat die Gleichung y = x² + 4x + c.\np₂ geht durch den Punkt Q, in dem p₁ die x-Achse links schneidet.',
    teile: [
      teil({ format: 'luecken', text: 'a) Berechnen Sie die Koordinaten des Scheitelpunkts S₁ von p₁.\nS₁({{a}}|{{b}})', luecken: { a: lz(3, 0.5), b: lz(-4, 0.5) }, nachweis: [{ luecke: 'a', term: '6 : 2' }, { luecke: 'b', term: '3 · 3 − 6 · 3 + 5' }] }),
      teil({ format: 'luecken', text: 'b) Bestimmen Sie c und den Scheitelpunkt S₂ von p₂.\nc = {{a}}\nS₂({{b}}|{{c}})', luecken: { a: lz(-5, 0.5), b: lz(-2, 0.5), c: lz(-9, 0.5) },
        nachweis: [{ luecke: 'a', term: '0 − 1 − 4' }, { luecke: 'b', term: '0 − 4 : 2' }, { luecke: 'c', term: '4 − 8 − 5' }] }),
      teil({ format: 'term', text: 'c) Die Gerade g geht durch S₁ und S₂. Berechnen Sie ihre Funktionsgleichung.', loesung: 'x − 7', variablen: ['x'], form: 'frei', vor: 'y =', punkte: 1,
        nachweis: [{ gerade: [[3, -4], [-2, -9]], gleich: 'x − 7' }] }),
      teil({ format: 'auswahl', text: 'd) Lena behauptet: „Die Gerade g und die Parabel p₂ haben nur den Punkt S₂ gemeinsam.“\nBeurteilen Sie Lenas Behauptung rechnerisch.', mehrfach: false, punkte: 1.5,
        optionen: [opt('Stimmt nicht. x² + 4x − 5 = x − 7 hat die Lösungen −2 und −1, also gibt es noch den Schnittpunkt (−1|−8).', true),
          opt('Stimmt. Eine Gerade durch den Scheitelpunkt berührt die Parabel dort nur.'), opt('Stimmt nicht. g und p₂ schneiden sich in (1|0) und in S₂.'),
          opt('Stimmt. x² + 4x − 5 = x − 7 hat genau eine Lösung.')], nachweis: [{ schnitt: { f: [1, 4, -5], g: [1, -7] }, punkte: [[-2, -9], [-1, -8]] }] }),
    ],
    weg: ['a) y = x² − 6x + 5 = (x − 3)² − 4, also S₁(3|−4).', 'b) p₁ schneidet die x-Achse bei x = 1 und x = 5. Q(1|0) ist der linke Punkt.',
      '0 = 1 + 4 + c, also c = −5. y = x² + 4x − 5 = (x + 2)² − 9, also S₂(−2|−9).', 'c) m = (−4 − (−9)) : (3 − (−2)) = 1. −4 = 3 + n, also n = −7. g: y = x − 7',
      'd) x² + 4x − 5 = x − 7 ergibt x² + 3x + 2 = 0 mit x₁ = −1 und x₂ = −2. Der zweite gemeinsame Punkt ist (−1|−8). Lena hat nicht recht.'],
  });
  const b2a = aufgabe('B2a', 5, {
    text: 'Die Gerade g hat die Funktionsgleichung y = −x + 4.\nSie schneidet die x-Achse im Punkt N und die y-Achse im Punkt P.\nDie nach oben geöffnete verschobene Normalparabel p geht durch N und P.',
    teile: [
      teil({ format: 'luecken', text: 'a) Bestimmen Sie die Koordinaten von N und P.\nN({{a}}|0)\nP(0|{{b}})', luecken: { a: lz(4, 0.5), b: lz(4, 0.5) }, nachweis: [{ luecke: 'a', term: '4 : 1' }, { luecke: 'b', term: '4' }] }),
      teil({ format: 'term', text: 'b) Berechnen Sie die Funktionsgleichung von p.', loesung: 'x² − 5x + 4', variablen: ['x'], form: 'frei', vor: 'y =', hoch: 2, punkte: 1.5,
        nachweis: [{ durch: [[4, 0], [0, 4]], gleich: 'x² − 5x + 4' }] }),
      teil({ format: 'luecken', text: 'c) Berechnen Sie die Koordinaten des Scheitelpunkts S von p.\nS({{a}}|{{b}})', luecken: { a: lz('2,5', 0.5), b: lz('−2,25', 0.5) }, nachweis: [{ luecke: 'a', term: '5 : 2' }, { luecke: 'b', term: '2,5² − 5 · 2,5 + 4' }] }),
      teil({ format: 'luecken', text: 'd) Die Punkte P, N und S bilden ein Dreieck. Berechnen Sie seinen Flächeninhalt.\nA = {{a}} FE', luecken: { a: lz('7,5', 1.5) },
        nachweis: [{ luecke: 'a', term: '(0 · (0 + 2,25) + 4 · (−2,25 − 4) + 2,5 · (4 − 0)) : 2 · (−1)' }] }),
    ],
    weg: ['a) 0 = −x + 4 ergibt x = 4, also N(4|0). P(0|4).', 'b) y = x² + bx + c mit P(0|4): c = 4. Mit N(4|0): 0 = 16 + 4b + 4, also b = −5. p: y = x² − 5x + 4',
      'c) y = (x − 2,5)² − 6,25 + 4 = (x − 2,5)² − 2,25, also S(2,5|−2,25).',
      'd) Zerlegen entlang der x-Achse: Das Dreieck P, N und der Punkt (0|0) hat 4 · 4 : 2 = 8 FE. Davon geht das Dreieck aus (0|0), N und dem Schnittpunkt von PS mit der x-Achse ab, dazu kommt der Teil unter der x-Achse.',
      'Einfacher mit der Formel für drei Punkte: A = ½ · |x_P(y_N − y_S) + x_N(y_S − y_P) + x_S(y_P − y_N)| = ½ · |0 + 4 · (−6,25) + 2,5 · 4| = ½ · 15 = 7,5 FE'],
  });
  const kr = 3, kz = 8, ks = 4.2, kh = Math.sqrt(ks ** 2 - kr ** 2);
  const kv = Math.PI * kr ** 2 * kz + (Math.PI * kr ** 2 * kh) / 3, ko = Math.PI * kr ** 2 + 2 * Math.PI * kr * kz + Math.PI * kr * ks;
  const b2b = aufgabe('B2b', 5, {
    text: 'Ein Futtersilo besteht aus einem Zylinder mit aufgesetztem Kegel.\nEs gilt:\nDurchmesser d = 6,0 m\nHöhe des Zylinders: 8,0 m\nMantellinie des Kegels s = 4,2 m',
    bild: { art: 'koerper', form: 'bau', einheit: 'm', teile: [{ form: 'zylinder', m: [0, 0], z: 0, r: kr, h: kz }, { form: 'kegel', m: [0, 0], z: kz, r: kr, h: p3(kh) }],
      masse: [{ von: [-kr, 0, 0], bis: [kr, 0, 0], t: 'd = 6,0 m', linie: true }, { von: [kr, 0, 0], bis: [kr, 0, kz], t: '8,0 m' }, { von: [kr, 0, kz], bis: [0, 0, p3(kz + kh)], t: 's = 4,2 m' }] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie die Höhe des Kegels, das Volumen und den Oberflächeninhalt des Silos.\nRunden Sie auf eine Stelle nach dem Komma.\nHöhe des Kegels h_K = {{a}} m\nVolumen V = {{b}} m³\nOberflächeninhalt O = {{c}} m²',
      luecken: { a: lz(de(kh), 1, tol(1)), b: lz(de(kv), 2, { toleranz: 0.5 }), c: lz(de(ko), 2, { toleranz: 0.5 }) },
      nachweis: [{ luecke: 'a', term: '√(4,2² − 3²)' }, { luecke: 'b', term: 'π · 3² · 8 + 1 : 3 · π · 3² · √(4,2² − 3²)' }, { luecke: 'c', term: 'π · 3² + 2 · π · 3 · 8 + π · 3 · 4,2' }] })],
    weg: ['r = 6,0 m : 2 = 3,0 m', `h_K = √(4,2² − 3,0²) ≈ ${de(kh, 2)} m`, `V = π · 3² · 8 + 1⁄3 · π · 3² · h_K ≈ ${de(Math.PI * 72, 2)} m³ + ${de((Math.PI * 9 * kh) / 3, 2)} m³ ≈ ${de(kv)} m³`,
      `O = Boden + Zylindermantel + Kegelmantel = π · 3² + 2 · π · 3 · 8 + π · 3 · 4,2 ≈ ${de(ko)} m²`],
  });
  const b3a = aufgabe('B3a', 5, {
    text: 'Beim Schulfest bietet die Klasse 10a ein Glücksrad mit acht gleich großen Feldern an (siehe Abbildung).\nDas Glücksrad wird zweimal gedreht. Die beiden Zahlen werden addiert.',
    bild: { art: 'gluecksrad', felder: ['1', '2', '1', '2', '1', '5', '1', '2'].map((name) => ({ name })) },
    daten: { kopf: ['Ereignis', 'Gewinn'], zeilen: [['Summe 10', '20 €'], ['Summe 4', '3 €']] },
    teile: [
      teil({ format: 'bruch', text: 'a) Berechnen Sie die Wahrscheinlichkeit für das Ereignis „Summe 4“.', loesung: '9⁄64', punkte: 1, nachweis: [{ term: '3 : 8 · 3 : 8' }] }),
      teil({ format: 'luecken', text: 'b) Ein Spiel kostet 1 €. Es gilt der Gewinnplan in der Tabelle. Berechnen Sie den Erwartungswert aus Sicht des Spielers.\nRunden Sie auf Cent.\n{{a}} €', luecken: { a: lz('−0,27', 2, tol(2)) },
        nachweis: [{ luecke: 'a', term: '20 · 1 : 64 + 3 · 9 : 64 − 1', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'c) Der Gewinn für „Summe 10“ soll so geändert werden, dass das Spiel fair ist. Alles andere bleibt gleich.\nWie hoch muss dieser Gewinn sein?\n{{a}} €', luecken: { a: lz(37, 2) },
        nachweis: [{ luecke: 'a', term: '(1 − 3 · 9 : 64) · 64' }] }),
    ],
    weg: ['Das Rad hat 4 Felder mit 1, 3 Felder mit 2 und 1 Feld mit 5.', 'a) Summe 4 gibt es nur mit 2 und 2: 3⁄8 · 3⁄8 = 9⁄64',
      'b) Summe 10 gibt es nur mit 5 und 5: 1⁄8 · 1⁄8 = 1⁄64.', 'E = 20 € · 1⁄64 + 3 € · 9⁄64 − 1 € = 47⁄64 € − 1 € ≈ −0,27 €. Der Spieler verliert im Durchschnitt etwa 27 Cent pro Spiel.',
      'c) Fair heißt E = 0: x · 1⁄64 + 27⁄64 = 1, also x + 27 = 64 und x = 37 €.'],
  });
  const ta = -6 / 16, lkwH = 6 + ta * 1.25 ** 2, breite4 = 2 * Math.sqrt(2 / -ta);
  const b3b = aufgabe('B3b', 5, {
    text: 'Die Einfahrt eines Tunnels hat annähernd die Form einer Parabel mit der Gleichung y = ax² + c.\nDie Einfahrt ist am Boden 8,0 m breit und in der Mitte 6,0 m hoch.\nDer Boden liegt auf der x-Achse, die y-Achse geht durch den höchsten Punkt.',
    bild: { art: 'gitter', b: 12, h: 8, achsen: true, ursprung: [6, 1], parabeln: [{ a: ta, d: 0, e: 6, stil: 'farbe' }] },
    teile: [
      teil({ format: 'luecken', text: 'a) Bestimmen Sie die Funktionsgleichung der Parabel.\ny = {{a}} x² + {{b}}', luecken: { a: lz('−0,375', 1), b: lz(6, 0.5) }, nachweis: [{ luecke: 'a', term: '−6 : 4²' }, { luecke: 'b', term: '6' }] }),
      teil({ format: 'luecken', text: 'b) Ein Lastwagen ist 2,5 m breit und 4,2 m hoch. Er fährt genau in der Mitte.\nBerechnen Sie, wie hoch die Einfahrt an den Seiten des Lastwagens ist und wie viel Platz dort über dem Dach bleibt. Runden Sie auf zwei Stellen nach dem Komma.\nHöhe der Einfahrt: {{a}} m\nPlatz über dem Dach: {{b}} m',
        luecken: { a: lz(de(lkwH, 2), 1, tol(2)), b: lz(de(lkwH - 4.2, 2), 0.5, tol(2)) }, nachweis: [{ luecke: 'a', term: '−0,375 · 1,25² + 6', stellen: 2 }, { luecke: 'b', term: '−0,375 · 1,25² + 6 − 4,2', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'c) Wie breit ist die Einfahrt in 4,0 m Höhe? Runden Sie auf zwei Stellen nach dem Komma.\n{{a}} m', luecken: { a: lz(de(breite4, 2), 2, tol(2)) },
        nachweis: [{ luecke: 'a', term: '2 · √((4 − 6) : (−0,375))', stellen: 2 }] }),
    ],
    weg: ['a) Der Scheitel ist (0|6), also c = 6. Die Parabel geht durch (4|0): 0 = a · 16 + 6, also a = −0,375. y = −0,375x² + 6',
      `b) Die Seiten des Lastwagens liegen bei x = ±1,25: y = −0,375 · 1,25² + 6 ≈ ${de(lkwH, 2)} m. Der Abstand ist ${de(lkwH, 2)} m − 4,20 m ≈ ${de(lkwH - 4.2, 2)} m.`,
      `c) 4 = −0,375x² + 6, also x² = 5,33… und x ≈ ±${de(breite4 / 2, 2)}. Die Breite ist 2 · ${de(breite4 / 2, 2)} m ≈ ${de(breite4, 2)} m.`],
  });

  return { id: 'P1', titel: 'Probeprüfung 1', teile: [
    { id: 'A1', titel: 'Teil A1', hilfsmittel: false, aufgaben: [a11, a12, a13, a14, a15, a16, a17] },
    { id: 'A2', titel: 'Teil A2', hilfsmittel: true, aufgaben: [a21, a22, a23, a24, a25, a26] },
    { id: 'B', titel: 'Teil B', hilfsmittel: true, wahl: 2, aufgaben: [b1a, b1b, b2a, b2b, b3a, b3b] },
  ] };
}

// =====================================================================================================================
// Probeprüfung 2
// =====================================================================================================================
function probe2() {
  // ---------- Teil A1 ----------
  const a11 = aufgabe('A1/1', 1, {
    text: 'Im Dreieck ABC ist der Winkel bei C ein rechter Winkel.',
    bild: { art: 'figur', punkte: [P('A', 0, 0), P('B', 8, 0), P('C', 8 * cos(37) ** 2, 8 * cos(37) * sin(37))],
      linien: [L('A', 'B'), L('B', 'C'), L('C', 'A')], winkel: [W('C', 'A', 'B', { wert: 90 }), W('A', 'B', 'C', { n: 'α' }), W('B', 'C', 'A', { n: 'β' })],
      masse: [M('B', 'C', 'a'), M('C', 'A', 'b'), M('A', 'B', 'c')] },
    teile: [teil({ format: 'auswahl', text: 'Welche Aussagen sind richtig? Kreuzen Sie alle richtigen an.', mehrfach: true, punkte: 1,
      optionen: [opt('sin α = a : c', true), opt('cos β = a : c', true), opt('tan α = b : a'), opt('cos α = a : b')], nachweis: [{ rollen: true }] })],
    weg: ['c ist die Hypotenuse. Für α ist a die Gegenkathete und b die Ankathete, für β ist es umgekehrt.', 'sin α = a : c und cos β = a : c stimmen. Richtig wäre tan α = a : b und cos α = b : c.'],
  });
  const a12 = aufgabe('A1/2', 1.5, {
    text: 'Ein Glücksrad hat fünf gleich große Felder (siehe Abbildung).\nEs wird zweimal gedreht. Die beiden Zahlen werden addiert.\nGeben Sie die Wahrscheinlichkeiten als Bruch an.',
    bild: { art: 'gluecksrad', felder: ['1', '3', '2', '1', '3'].map((name) => ({ name })) },
    teile: [
      teil({ format: 'bruch', text: 'a) Wie groß ist die Wahrscheinlichkeit für die Summe 6?', loesung: '4⁄25', punkte: 0.5, nachweis: [{ term: '2 : 5 · 2 : 5' }] }),
      teil({ format: 'bruch', text: 'b) Wie groß ist die Wahrscheinlichkeit für eine Summe von mindestens 5?', loesung: '8⁄25', punkte: 1, nachweis: [{ term: '2 · 1 : 5 · 2 : 5 + 2 : 5 · 2 : 5' }] }),
    ],
    weg: ['a) Summe 6 nur mit 3 und 3: 2⁄5 · 2⁄5 = 4⁄25', 'b) Mindestens 5: 2 und 3, 3 und 2 oder 3 und 3: 1⁄5 · 2⁄5 + 2⁄5 · 1⁄5 + 2⁄5 · 2⁄5 = 2⁄25 + 2⁄25 + 4⁄25 = 8⁄25'],
  });
  const a13 = aufgabe('A1/3', 1, {
    text: 'Eine quadratische Pyramide mit der Grundkante a = 6 cm und der Körperhöhe h = 10 cm wird ganz mit Wasser gefüllt.\nDas Wasser wird in einen Quader mit der Grundfläche 4 cm × 5 cm umgefüllt.',
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie das Volumen des Wassers und die Höhe des Wassers im Quader.\nV = {{a}} cm³\nHöhe = {{b}} cm', luecken: { a: lz(120, 0.5), b: lz(6, 0.5) },
      nachweis: [{ luecke: 'a', term: '1 : 3 · 6 · 6 · 10' }, { luecke: 'b', term: '120 : (4 · 5)' }] })],
    weg: ['V = 1⁄3 · 6 · 6 · 10 = 120 cm³', 'Grundfläche des Quaders: 4 · 5 = 20 cm². Höhe: 120 : 20 = 6 cm'],
  });
  const a14 = aufgabe('A1/4', 1, {
    text: 'Gegeben sind drei Parabeln:\np₁: y = (x − 1)² + 2\np₂: y = −x² + 4\np₃: y = x² + 2x + 1',
    teile: [teil({ format: 'auswahl', text: 'Welche Parabel schneidet die x-Achse zweimal? Kreuzen Sie die Antwort mit der richtigen Begründung an.', mehrfach: false, punkte: 1,
      optionen: [opt('p₂, denn ihr Scheitel (0|4) liegt über der x-Achse und sie ist nach unten geöffnet.', true), opt('p₁, denn ihr Scheitel (1|2) liegt über der x-Achse.'),
        opt('p₃, denn y = (x + 1)² hat zwei Lösungen.'), opt('p₂, denn sie hat den y-Achsenabschnitt 4.')], nachweis: [{ nullstellen: { 'p₁': [1, -2, 3], 'p₂': [-1, 0, 4], 'p₃': [1, 2, 1] }, zwei: 'p₂' }] })],
    weg: ['p₁ hat den Scheitel (1|2) und ist nach oben geöffnet: keine Nullstelle.', 'p₂ hat den Scheitel (0|4) und ist nach unten geöffnet: zwei Nullstellen (−2 und 2).', 'p₃: y = (x + 1)² berührt die x-Achse nur bei x = −1.'],
  });
  const a15 = aufgabe('A1/5', 1, {
    text: 'Ergänzen Sie die fehlenden Hochzahlen.',
    teile: [teil({ format: 'luecken', text: '3,6 · 10⁵ = 36 000 · 10{{hocha}}\n0,004 = 4 · 10{{hochb}}', luecken: { hocha: lz(1, 0.5), hochb: lz(-3, 0.5) },
      nachweis: [{ luecke: 'hocha', potenz: { links: 360000, faktor: 36000 } }, { luecke: 'hochb', potenz: { links: 0.004, faktor: 4 } }] })],
    weg: ['3,6 · 10⁵ = 360 000 = 36 000 · 10, also 10¹.', '0,004 = 4 : 1000 = 4 · 10⁻³'],
  });
  const a16 = aufgabe('A1/6', 1.5, {
    text: 'Zwei Klassen haben notiert, wie viele Bücher jedes Kind im letzten Jahr gelesen hat.\nRangliste 1: 1, 2, 2, 3, 4, 5, 6, 8, 9\nRangliste 2: 1, 3, 3, 4, 5, 6, 7, 7, 9',
    bild: { art: 'boxplot', einheit: 'Bücher', skala: { von: 0, bis: 10, schritt: 1, fein: 1 }, plots: [{ werte: [1, 3, 5, 7, 9] }] },
    teile: [
      teil({ format: 'auswahl', text: 'a) Welche Rangliste gehört zum Boxplot? Kreuzen Sie die Antwort mit der richtigen Begründung an.', mehrfach: false, punkte: 1,
        optionen: [opt('Rangliste 2, denn ihre Quartile sind 3 und 7.', true), opt('Rangliste 1, denn ihr Zentralwert ist 4.'), opt('Rangliste 2, denn der kleinste Wert ist 1.'), opt('Rangliste 1, denn die Spannweite ist 8.')],
        nachweis: [{ fuenf: [1, 3, 3, 4, 5, 6, 7, 7, 9], plot: [1, 3, 5, 7, 9] }, { fuenf: [1, 2, 2, 3, 4, 5, 6, 8, 9], plot: [1, 3, 5, 7, 9], falsch: true }] }),
      teil({ format: 'luecken', text: 'b) Geben Sie die Spannweite und den Quartilsabstand des Boxplots an.\nSpannweite: {{a}} Bücher\nQuartilsabstand: {{b}} Bücher', luecken: { a: lz(8, 0.25), b: lz(4, 0.25) },
        nachweis: [{ luecke: 'a', term: '9 − 1' }, { luecke: 'b', term: '7 − 3' }] }),
    ],
    weg: ['Rangliste 2: Zentralwert 5 (5. Wert), unteres Quartil 3 (Zentralwert von 1, 3, 3, 4), oberes Quartil 7. Das passt zum Boxplot.',
      'Rangliste 1 hat den Zentralwert 4 und passt nicht.', 'Spannweite: 9 − 1 = 8. Quartilsabstand: 7 − 3 = 4.'],
  });
  const a17 = aufgabe('A1/7', 1.5, {
    text: 'Ein Rucksack kostet 50 €. Der Preis wird zuerst um 20 % erhöht und danach um 20 % gesenkt.',
    teile: [
      teil({ format: 'luecken', text: 'a) Berechnen Sie den neuen Preis.\n{{a}} €', luecken: { a: lz(48, 0.5) }, nachweis: [{ luecke: 'a', term: '50 · 1,2 · 0,8' }] }),
      teil({ format: 'auswahl', text: 'b) Max behauptet: „Der Rucksack kostet am Ende wieder 50 €.“\nBeurteilen Sie Max’ Behauptung.', mehrfach: false, punkte: 1,
        optionen: [opt('Stimmt nicht. Die 20 % Senkung beziehen sich auf 60 €, das sind 12 €. Er kostet 48 €.', true), opt('Stimmt. Plus 20 % und minus 20 % heben sich auf.'),
          opt('Stimmt nicht. Er kostet am Ende 40 €.'), opt('Stimmt nicht. Er kostet am Ende 52 €, weil zuerst erhöht wird.')], nachweis: [{ term: '50 · 1,2 · 0,8', ungleich: 50 }] }),
    ],
    weg: ['50 € · 1,2 = 60 €. 60 € · 0,8 = 48 €.', 'Die Senkung um 20 % bezieht sich auf den höheren Preis von 60 € und ist deshalb größer als die Erhöhung um 10 €.'],
  });
  const muster2 = (n) => { const f = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) f.push([x, y + 1]); for (let x = 0; x < n + 1; x++) f.push([x, 0]); return f.map(([x, y]) => [x, n - y]); };
  const a18 = aufgabe('A1/8', 1.5, {
    text: 'Nina legt Figuren aus Plättchen. Die ersten drei Figuren hat sie bereits gelegt.\nn gibt die Nummer der Figur an, s die Anzahl der Plättchen.',
    bild: { art: 'muster', figuren: [1, 2, 3].map((nr) => ({ nr, felder: muster2(nr) })) },
    teile: [
      teil({ format: 'luecken', text: 'a) Wie viele Plättchen braucht Nina für Figur 5?\n{{a}} Plättchen', luecken: { a: lz(31, 0.5) }, nachweis: [{ luecke: 'a', term: '5 · 5 + 5 + 1' }, { muster: [3, 7, 13] }] }),
      teil({ format: 'auswahl', text: 'b) Mit welcher Formel kann Nina die Anzahl der Plättchen für jede Figur berechnen? Kreuzen Sie an.', mehrfach: false, punkte: 1,
        optionen: [opt('s = n² + n + 1', true), opt('s = 4 · n − 1'), opt('s = n² + 2'), opt('s = 2 · n + 1')], nachweis: [{ formeln: { 's = n² + n + 1': 'n · n + n + 1', 's = 4 · n − 1': '4 · n − 1', 's = n² + 2': 'n · n + 2', 's = 2 · n + 1': '2 · n + 1' }, muster: [3, 7, 13] }] }),
    ],
    weg: ['Figur n besteht aus einem Quadrat aus n · n Plättchen und darunter einer Reihe aus n + 1 Plättchen.', 'a) 5 · 5 + 6 = 31 Plättchen', 'b) s = n² + n + 1. Probe: 1 + 1 + 1 = 3, 4 + 2 + 1 = 7, 9 + 3 + 1 = 13.'],
  });

  // ---------- Teil A2 ----------
  // A2/1: gleichschenkliges Dreieck ABC mit Basis AB, D auf AB mit ∢ADC = 75°.
  const g = 10, wb = 50, wd = 75, hc = (g / 2) * tan(wb), xd = g / 2 + hc / tan(wd), adL = xd, dcL = hc / sin(wd), acL = g / 2 / cos(wb), u21 = adL + dcL + acL, f21 = (adL * hc) / 2;
  const a21 = aufgabe('A2/1', 3.5, {
    text: 'Im gleichschenkligen Dreieck ABC mit der Basis AB liegt der Punkt D auf der Seite AB.\nEs gilt:\nA̅B̅ = 10,0 cm\nα = 50,0°\n∢ADC = 75,0°',
    bild: { art: 'figur', punkte: [P('A', 0, 0), P('B', g, 0), P('C', g / 2, hc), P('D', xd, 0), P('M', g / 2, 0, { name: false, zeigen: false })],
      linien: [L('A', 'B'), L('B', 'C', { gleich: 1 }), L('C', 'A', { gleich: 1 }), L('C', 'D')], winkel: [W('A', 'B', 'C', { wert: wb, n: 'α' }), W('D', 'C', 'A', { wert: wd })], masse: [M('A', 'B', '10,0 cm')] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie den Umfang und den Flächeninhalt des Dreiecks ADC.\nRunden Sie auf eine Stelle nach dem Komma.\nHöhe h_c = {{a}} cm\nA̅D̅ = {{b}} cm\nUmfang u = {{c}} cm\nFlächeninhalt A = {{d}} cm²',
      luecken: { a: lz(de(hc), 1, tol(1)), b: lz(de(adL), 1, tol(1)), c: lz(de(u21), 1, tol(1)), d: lz(de(f21), 0.5, tol(1)) },
      nachweis: [{ luecke: 'a', term: '5 · tan 50°' }, { luecke: 'b', term: '5 + 5 · tan 50° : tan 75°' }, { luecke: 'c', term: '5 + 5 · tan 50° : tan 75° + 5 · tan 50° : sin 75° + 5 : cos 50°' },
        { luecke: 'd', term: '(5 + 5 · tan 50° : tan 75°) · 5 · tan 50° : 2' }],
      figur: { b: ['A', 'D'] } })],
    weg: ['Die Höhe h_c teilt die Basis in zwei Hälften zu je 5,0 cm.', `h_c = 5,0 cm · tan 50° ≈ ${de(hc, 2)} cm`, `Vom Fußpunkt bis D: h_c : tan 75° ≈ ${de(hc / tan(wd), 2)} cm, also A̅D̅ ≈ ${de(adL, 2)} cm`,
      `D̅C̅ = h_c : sin 75° ≈ ${de(dcL, 2)} cm, A̅C̅ = 5,0 cm : cos 50° ≈ ${de(acL, 2)} cm`, `u ≈ ${de(u21)} cm`, `A = A̅D̅ · h_c : 2 ≈ ${de(f21)} cm²`],
  });
  const qa = 8, qe = 65, hs = qa / 2 / cos(qe), hk = (qa / 2) * tan(qe), qo = qa ** 2 + 2 * qa * hs, qv = (qa ** 2 * hk) / 3;
  const a22 = aufgabe('A2/2', 4, {
    text: 'Gegeben ist eine quadratische Pyramide mit der Grundkante a = 8,0 cm.\nDie Seitenflächen sind um ε = 65,0° gegen die Grundfläche geneigt.',
    bild: { art: 'koerper', form: 'pyramide', einheit: 'cm', grund: [[0, 0], [qa, 0], [qa, qa], [0, qa]], h: p3(hk), namen: false,
      hilfspunkte: { _M: ['A', 'B', 'C', 'D'], _H: ['A', 'B'] }, masse: [{ von: 'A', bis: 'B', t: 'a = 8,0 cm' }],
      strecken: [{ von: 'S', bis: '_H', stil: 'hilfs' }, { von: '_H', bis: '_M', stil: 'hilfs' }, { von: 'S', bis: '_M', stil: 'hilfs' }],
      dreiecke: [['S', '_M', '_H']], rechte: [{ s: '_M', a: 'S', b: '_H' }], winkel: [{ s: '_H', a: '_M', b: 'S', n: 'ε' }] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie den Oberflächeninhalt und das Volumen der Pyramide.\nRunden Sie auf eine Stelle nach dem Komma.\nSeitenhöhe h_s = {{a}} cm\nKörperhöhe h = {{b}} cm\nOberflächeninhalt O = {{c}} cm²\nVolumen V = {{d}} cm³',
      luecken: { a: lz(de(hs), 1, tol(1)), b: lz(de(hk), 1, tol(1)), c: lz(de(qo), 1, { toleranz: 0.5 }), d: lz(de(qv), 1, { toleranz: 0.5 }) },
      nachweis: [{ luecke: 'a', term: '4 : cos 65°' }, { luecke: 'b', term: '4 · tan 65°' }, { luecke: 'c', term: '8² + 2 · 8 · 4 : cos 65°' }, { luecke: 'd', term: '1 : 3 · 8² · 4 · tan 65°' }] })],
    weg: ['Im Steigungsdreieck ist die halbe Grundkante 4,0 cm die Ankathete von ε.', `h_s = 4,0 cm : cos 65° ≈ ${de(hs, 2)} cm`, `h = 4,0 cm · tan 65° ≈ ${de(hk, 2)} cm`,
      `O = a² + 4 · ½ · a · h_s = 64 + 16 · h_s ≈ ${de(qo)} cm²`, `V = 1⁄3 · a² · h ≈ ${de(qv)} cm³`],
  });
  const a23 = aufgabe('A2/3', 3, {
    text: 'Lösen Sie das Gleichungssystem.\n(I) 2(x + 3) − 3y = 4 + x\n(II) 5x − 2(y − 1) = 3y + 1',
    teile: [teil({ format: 'luecken', text: 'x = {{a}}\ny = {{b}}', luecken: { a: lz('0,7', 1.5), b: lz('0,9', 1.5) }, nachweis: [{ lgs: ['2(x + 3) − 3y = 4 + x', '5x − 2(y − 1) = 3y + 1'], x: 0.7, y: 0.9 }] })],
    weg: ['(I) 2x + 6 − 3y = 4 + x, also x − 3y = −2 und x = 3y − 2', '(II) 5x − 2y + 2 = 3y + 1, also 5x − 5y = −1', 'Einsetzen: 5(3y − 2) − 5y = −1, also 10y = 9 und y = 0,9', 'x = 3 · 0,9 − 2 = 0,7', 'Lösung: (0,7|0,9)'],
  });
  const a24 = aufgabe('A2/4', 3.5, {
    text: 'Die Abbildung zeigt eine verschobene Normalparabel p.',
    bild: { art: 'gitter', b: 9, h: 11, achsen: true, ursprung: [5, 5], parabeln: [{ a: 1, d: -1, e: -4, stil: 'farbe' }], texte: [{ x: 1.6, y: 4.2, t: 'p' }] },
    teile: [
      teil({ format: 'term', text: 'a) Bestimmen Sie die Funktionsgleichung von p in der Form y = x² + bx + c. Entnehmen Sie dazu geeignete Werte aus der Abbildung.', loesung: 'x² + 2x − 3', variablen: ['x'], form: 'frei', vor: 'y =', hoch: 2, punkte: 1,
        nachweis: [{ parabel: { d: -1, e: -4 }, gleich: 'x² + 2x − 3' }] }),
      teil({ format: 'tabelle', text: 'b) Ergänzen Sie die Wertetabelle von p.', tabelle: { kopf: ['x', '−4', '−1', '0', '3'], zeilen: [['y', { luecke: 'a' }, '−4', { luecke: 'b' }, { luecke: 'c' }]] },
        luecken: { a: lz(5, 0.5), b: lz(-3, 0.25), c: lz(12, 0.25) }, nachweis: [{ luecke: 'a', term: '16 − 8 − 3' }, { luecke: 'b', term: '0 + 0 − 3' }, { luecke: 'c', term: '9 + 6 − 3' }] }),
      teil({ format: 'loesungen', was: 'schnittpunkt', text: 'c) Die Gerade g hat die Gleichung y = 2x + 1.\nBerechnen Sie die Koordinaten der Schnittpunkte von p und g.', loesungen: ['−2|−3', '2|5'], punkte: 1.5,
        nachweis: [{ schnitt: { f: [1, 2, -3], g: [2, 1] } }] }),
    ],
    weg: ['a) Scheitelpunkt aus der Abbildung: S(−1|−4). y = (x + 1)² − 4 = x² + 2x − 3', 'b) x = −4: 16 − 8 − 3 = 5; x = 0: −3; x = 3: 9 + 6 − 3 = 12',
      'c) x² + 2x − 3 = 2x + 1, also x² = 4 und x = ±2', 'Schnittpunkte: (−2|−3) und (2|5)'],
  });
  const a25 = aufgabe('A2/5', 3, {
    text: 'Zwei Kreisel haben gleich große Felder mit Kreis, Dreieck und Quadrat (siehe Abbildung).\nBeide Kreisel werden gedreht und bleiben auf einer Kante liegen.\nGeben Sie die Wahrscheinlichkeiten als Bruch an.',
    bild: { art: 'kreisel', kreisel: [
      { felder: [{ zeigt: 'Kreis' }, { zeigt: 'Dreieck' }, { zeigt: 'Kreis' }, { zeigt: 'Quadrat' }, { zeigt: 'Dreieck' }, { zeigt: 'Kreis' }] },
      { felder: [{ zeigt: 'Kreis' }, { zeigt: 'Dreieck' }, { zeigt: 'Kreis' }, { zeigt: 'Quadrat' }] }] },
    teile: [
      teil({ format: 'bruch', text: 'a) Wie groß ist die Wahrscheinlichkeit für zwei gleiche Symbole?', loesung: '3⁄8', punkte: 1, nachweis: [{ term: '3 : 6 · 2 : 4 + 2 : 6 · 1 : 4 + 1 : 6 · 1 : 4' }] }),
      teil({ format: 'bruch', text: 'b) Wie groß ist die Wahrscheinlichkeit für einen Kreis und ein Dreieck?', loesung: '7⁄24', punkte: 1, nachweis: [{ term: '3 : 6 · 1 : 4 + 2 : 6 · 2 : 4' }] }),
      teil({ format: 'bruch', text: 'c) Wie groß ist die Wahrscheinlichkeit für mindestens ein Quadrat?', loesung: '3⁄8', punkte: 1, nachweis: [{ term: '1 − 5 : 6 · 3 : 4' }] }),
    ],
    weg: ['Kreisel 1: 3 Kreise, 2 Dreiecke, 1 Quadrat von 6 Feldern. Kreisel 2: 2 Kreise, 1 Dreieck, 1 Quadrat von 4 Feldern.',
      'a) 3⁄6 · 2⁄4 + 2⁄6 · 1⁄4 + 1⁄6 · 1⁄4 = 6⁄24 + 2⁄24 + 1⁄24 = 9⁄24 = 3⁄8', 'b) Kreis und Dreieck oder Dreieck und Kreis: 3⁄6 · 1⁄4 + 2⁄6 · 2⁄4 = 3⁄24 + 4⁄24 = 7⁄24',
      'c) Gegenereignis „kein Quadrat“: 5⁄6 · 3⁄4 = 15⁄24. Also 1 − 15⁄24 = 9⁄24 = 3⁄8'],
  });
  const ab21 = 12.5, ab23 = 15.4, zuw = ((ab23 - ab21) / ab21) * 100, anteil = ab23 * 0.35;
  const a26 = aufgabe('A2/6', 3, {
    text: 'Das Diagramm zeigt, wie viele Menschen in einem Land ein Streaming-Abo hatten.',
    bild: { art: 'saeulen', titel: 'Streaming-Abos', einheit: 'Abos in Millionen', max: 18, schritt: 2, werteZeigen: true,
      saeulen: [{ name: '2021', wert: 12.5 }, { name: '2022', wert: 14 }, { name: '2023', wert: 15.4 }] },
    teile: [
      teil({ format: 'luecken', text: 'a) Um wie viel Prozent ist die Zahl der Abos von 2021 bis 2023 gestiegen?\nRunden Sie auf eine Stelle nach dem Komma.\n{{a}} %', luecken: { a: lz(de(zuw), 1, tol(1)) },
        nachweis: [{ luecke: 'a', term: '(15,4 − 12,5) : 12,5 · 100' }] }),
      teil({ format: 'luecken', text: 'b) Im Jahr 2023 entfielen 35 % der Abos auf den Anbieter A.\nWie viele Abos hatte Anbieter A? Runden Sie auf zwei Stellen nach dem Komma.\n{{a}} Millionen', luecken: { a: lz(de(anteil, 2), 1, tol(2)) },
        nachweis: [{ luecke: 'a', term: '15,4 · 0,35', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'c) Ab 2023 soll die Zahl der Abos jedes Jahr um 6 % bezogen auf das Vorjahr wachsen.\nIn welchem Jahr gibt es dann zum ersten Mal mehr als 20 Millionen Abos?\nIm Jahr {{a}}', luecken: { a: lz(2028, 1) },
        nachweis: [{ luecke: 'a', erstes: { start: 15.4, q: 1.06, grenze: 20, jahr: 2023 } }] }),
    ],
    weg: [`a) (15,4 − 12,5) : 12,5 = 0,232, also ${de(zuw)} %`, `b) 15,4 · 0,35 = ${de(anteil, 2)} Millionen Abos`,
      `c) 15,4 · 1,06⁴ ≈ ${de(15.4 * 1.06 ** 4, 2)} (2027), 15,4 · 1,06⁵ ≈ ${de(15.4 * 1.06 ** 5, 2)} (2028). Zum ersten Mal mehr als 20 Millionen im Jahr 2028.`],
  });

  // ---------- Teil B ----------
  const ta = 11, tad = 5, tal = 62, tbe = 45, th = tad * sin(tal), tdx = tad * cos(tal), tcx = ta - th / tan(tbe), tdc = tcx - tdx, tbc = th / sin(tbe), tdelta = atan(th / tcx), tflaeche = ((ta + tdc) / 2) * th;
  const b1a = aufgabe('B1a', 5, {
    text: 'Gegeben ist das Trapez ABCD mit A̅B̅ ∥ D̅C̅.\nEs gilt:\nA̅B̅ = 11,0 cm\nA̅D̅ = 5,0 cm\nα = 62,0°\nβ = 45,0°',
    bild: { art: 'figur', punkte: [P('A', 0, 0), P('B', ta, 0), P('C', tcx, th), P('D', tdx, th)],
      linien: [L('A', 'B'), L('B', 'C'), L('C', 'D'), L('D', 'A'), L('A', 'C', { stil: 'hilfs' })],
      winkel: [W('A', 'B', 'D', { wert: tal, n: 'α' }), W('B', 'C', 'A', { wert: tbe, n: 'β' }), W('A', 'B', 'C', { n: 'δ', frage: true })], masse: [M('A', 'B', '11,0 cm'), M('D', 'A', '5,0 cm')] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie die Höhe des Trapezes, die Länge der Seite DC, den Winkel δ = ∢BAC und den Flächeninhalt des Trapezes.\nRunden Sie auf eine Stelle nach dem Komma.\nHöhe h = {{a}} cm\nD̅C̅ = {{b}} cm\nδ = {{c}}°\nFlächeninhalt A = {{d}} cm²',
      luecken: { a: lz(de(th), 1, tol(1)), b: lz(de(tdc), 1.5, tol(1)), c: lz(de(tdelta), 1.5, tol(1)), d: lz(de(tflaeche), 1, { toleranz: 0.3 }) },
      nachweis: [{ luecke: 'a', term: '5 · sin 62°' }, { luecke: 'b', term: '11 − 5 · cos 62° − 5 · sin 62° : tan 45°' }, { luecke: 'c', term: 'tan⁻¹(5 · sin 62° : (11 − 5 · sin 62° : tan 45°))' },
        { luecke: 'd', term: '(11 + 11 − 5 · cos 62° − 5 · sin 62° : tan 45°) : 2 · 5 · sin 62°' }],
      figur: { b: ['D', 'C'], c: { s: 'A', a: 'B', b: 'C' } } })],
    weg: [`h = 5,0 cm · sin 62° ≈ ${de(th, 2)} cm`, `Links bis zum Fußpunkt von D: 5,0 cm · cos 62° ≈ ${de(tdx, 2)} cm. Rechts bis zum Fußpunkt von C: h : tan 45° ≈ ${de(th, 2)} cm`,
      `D̅C̅ = 11,0 cm − ${de(tdx, 2)} cm − ${de(th, 2)} cm ≈ ${de(tdc, 2)} cm`, `tan δ = h : (11,0 cm − ${de(th, 2)} cm), also δ ≈ ${de(tdelta)}°`, `A = (A̅B̅ + D̅C̅) : 2 · h ≈ ${de(tflaeche)} cm²`],
  });
  const b1b = aufgabe('B1b', 5, {
    text: 'Die nach unten geöffnete verschobene Normalparabel p₁ hat die Gleichung y = −x² + 2x + 8.\nDie nach oben geöffnete verschobene Normalparabel p₂ hat den Scheitelpunkt S₂(1|−9).',
    teile: [
      teil({ format: 'luecken', text: 'a) Berechnen Sie den Scheitelpunkt S₁ von p₁ und die Schnittpunkte N₁ und N₂ von p₁ mit der x-Achse (N₁ links).\nS₁({{a}}|{{b}})\nN₁({{c}}|0)\nN₂({{d}}|0)',
        luecken: { a: lz(1, 0.25), b: lz(9, 0.25), c: lz(-2, 0.5), d: lz(4, 0.5) }, nachweis: [{ luecke: 'a', term: '2 : 2' }, { luecke: 'b', term: '−1 + 2 + 8' }, { luecke: 'c', term: '1 − √(1 + 8)' }, { luecke: 'd', term: '1 + √(1 + 8)' }] }),
      teil({ format: 'term', text: 'b) Geben Sie die Funktionsgleichung von p₂ in der Form y = x² + bx + c an.', loesung: 'x² − 2x − 8', variablen: ['x'], form: 'frei', vor: 'y =', hoch: 2, punkte: 1,
        nachweis: [{ parabel: { d: 1, e: -9 }, gleich: 'x² − 2x − 8' }] }),
      teil({ format: 'luecken', text: 'c) Die Punkte N₁, S₁, N₂ und S₂ bilden ein Viereck. Berechnen Sie seinen Flächeninhalt.\nA = {{a}} FE', luecken: { a: lz(54, 1) }, nachweis: [{ luecke: 'a', term: '(4 − (−2)) · (9 − (−9)) : 2' }] }),
      teil({ format: 'auswahl', text: 'd) Tom behauptet: „Das Viereck N₁S₁N₂S₂ ist eine Raute.“\nBeurteilen Sie Toms Behauptung.', mehrfach: false, punkte: 1.5,
        optionen: [opt('Stimmt. Die Diagonalen stehen senkrecht aufeinander und halbieren sich im Punkt (1|0), alle Seiten sind √90 lang.', true),
          opt('Stimmt nicht. Die Diagonalen sind verschieden lang, deshalb ist es nur ein Drachenviereck.'), opt('Stimmt nicht. Es ist ein Quadrat, weil die Diagonalen senkrecht aufeinander stehen.'),
          opt('Stimmt. Jedes Viereck aus zwei Scheitelpunkten und zwei Nullstellen ist eine Raute.')], nachweis: [{ raute: [[-2, 0], [1, 9], [4, 0], [1, -9]] }] }),
    ],
    weg: ['a) y = −(x² − 2x) + 8 = −(x − 1)² + 9, also S₁(1|9). −(x − 1)² + 9 = 0 ergibt x − 1 = ±3, also N₁(−2|0) und N₂(4|0).',
      'b) y = (x − 1)² − 9 = x² − 2x − 8 (p₂ geht ebenfalls durch N₁ und N₂).', 'c) Die Diagonalen sind N₁N₂ = 6 und S₁S₂ = 18 und stehen senkrecht aufeinander: A = 6 · 18 : 2 = 54 FE.',
      'd) Beide Diagonalen gehen durch (1|0) und werden dort halbiert. Jede Seite ist √(3² + 9²) = √90 lang. Das Viereck ist eine Raute, aber kein Quadrat.'],
  });
  const b2a = aufgabe('B2a', 5, {
    text: 'Zur nach oben geöffneten verschobenen Normalparabel p gehört die unvollständige Wertetabelle.',
    daten: { kopf: ['x', '−1', '0', '1', '2', '3', '4'], zeilen: [['y', '6', '2', '', '', '2', '']] },
    teile: [
      teil({ format: 'term', text: 'a) Bestimmen Sie die Funktionsgleichung von p.', loesung: 'x² − 3x + 2', variablen: ['x'], form: 'frei', vor: 'y =', hoch: 2, punkte: 1.5, nachweis: [{ durch: [[0, 2], [3, 2], [-1, 6]], gleich: 'x² − 3x + 2' }] }),
      teil({ format: 'tabelle', text: 'b) Vervollständigen Sie die Wertetabelle.', tabelle: { kopf: ['x', '1', '2', '4'], zeilen: [['y', { luecke: 'a' }, { luecke: 'b' }, { luecke: 'c' }]] },
        luecken: { a: lz(0, 0.25), b: lz(0, 0.25), c: lz(6, 0.5) }, nachweis: [{ luecke: 'a', term: '1 − 3 + 2' }, { luecke: 'b', term: '4 − 6 + 2' }, { luecke: 'c', term: '16 − 12 + 2' }] }),
      teil({ format: 'term', text: 'c) Die Gerade g hat die Steigung −1 und geht durch den Punkt P(4|−3). Berechnen Sie ihre Funktionsgleichung.', loesung: '−x + 1', variablen: ['x'], form: 'frei', vor: 'y =', punkte: 1,
        nachweis: [{ gerade: [[4, -3], [0, 1]], gleich: '−x + 1' }] }),
      teil({ format: 'loesungen', was: 'schnittpunkt', text: 'd) Berechnen Sie die gemeinsamen Punkte von p und g.', loesungen: ['1|0'], punkte: 1.5, nachweis: [{ schnitt: { f: [1, -3, 2], g: [-1, 1] } }] }),
    ],
    weg: ['a) x = 0 ergibt c = 2. Wegen y(0) = y(3) = 2 liegt der Scheitel bei x = 1,5, also b = −3. Probe: (−1)² + 3 + 2 = 6. p: y = x² − 3x + 2',
      'b) y(1) = 0, y(2) = 0, y(4) = 6', 'c) −3 = −4 + n, also n = 1. g: y = −x + 1', 'd) x² − 3x + 2 = −x + 1, also x² − 2x + 1 = 0 und (x − 1)² = 0. Nur x = 1: g berührt p im Punkt (1|0).'],
  });
  const kr2 = 12 * 150 / 360, kh2 = Math.sqrt(144 - kr2 ** 2), kv2 = (Math.PI * kr2 ** 2 * kh2) / 3, ko2 = Math.PI * kr2 * 12 + Math.PI * kr2 ** 2;
  const b2b = aufgabe('B2b', 5, {
    text: 'Aus einem Kreisausschnitt mit dem Radius 12,0 cm und dem Mittelpunktswinkel 150° wird der Mantel eines Kegels gebogen.',
    bild: { art: 'netz', sektoren: [{ m: [0, 0], r: 12, von: 195, bis: 345 }], masse: [{ von: [0, 0], bis: [p3(12 * cos(195)), p3(12 * sin(195))], t: '12,0 cm' }], texte: [{ p: [0, -2.8], t: '150°' }] },
    teile: [teil({ format: 'luecken', text: 'Berechnen Sie den Radius r, die Höhe h, das Volumen und den Oberflächeninhalt des Kegels.\nRunden Sie auf eine Stelle nach dem Komma.\nr = {{a}} cm\nh = {{b}} cm\nV = {{c}} cm³\nO = {{d}} cm²',
      luecken: { a: lz(de(kr2), 1.5), b: lz(de(kh2), 1, tol(1)), c: lz(de(kv2), 1.5, { toleranz: 1 }), d: lz(de(ko2), 1, { toleranz: 0.5 }) },
      nachweis: [{ luecke: 'a', term: '12 · 150 : 360' }, { luecke: 'b', term: '√(12² − 5²)' }, { luecke: 'c', term: '1 : 3 · π · 5² · √(12² − 5²)' }, { luecke: 'd', term: 'π · 5 · 12 + π · 5²' }] })],
    weg: ['Der Kreisbogen wird zum Umfang der Grundfläche: 2 · π · 12 · 150⁄360 = 2 · π · r, also r = 12 · 150⁄360 = 5,0 cm.', `Die Mantellinie ist s = 12,0 cm: h = √(12² − 5²) = √119 ≈ ${de(kh2, 2)} cm`,
      `V = 1⁄3 · π · 5² · h ≈ ${de(kv2)} cm³`, `O = π · r · s + π · r² = 60π + 25π = 85π ≈ ${de(ko2)} cm²`],
  });
  const pRot = 6 / 30, pBlau = 2 / 30, pWeiss = 1 / 3, ew = 6 * pWeiss + 8 * pBlau + 1 * pRot - 3, xw = (3 - 0.5 - 8 * pBlau - pRot) / pWeiss;
  const b3a = aufgabe('B3a', 5, {
    text: 'In einem Beutel liegen 3 rote, 2 blaue und 1 weiße Kugel.\nBei einem Glücksspiel werden zwei Kugeln ohne Zurücklegen gezogen.\nEin Spiel kostet 3 €. Es gilt der Gewinnplan in der Tabelle.',
    bild: { art: 'urne', gefaess: 'Beutel', kugeln: ['rot', 'blau', 'rot', 'weiß', 'blau', 'rot'] },
    daten: { kopf: ['Ereignis', 'Gewinn'], zeilen: [['weiße Kugel dabei', '6 €'], ['zwei blaue Kugeln', '8 €'], ['zwei rote Kugeln', '1 €']] },
    teile: [
      teil({ format: 'bruch', text: 'a) Berechnen Sie die Wahrscheinlichkeit, zwei Kugeln derselben Farbe zu ziehen.', loesung: '4⁄15', punkte: 1, nachweis: [{ term: '3 : 6 · 2 : 5 + 2 : 6 · 1 : 5' }] }),
      teil({ format: 'luecken', text: 'b) Berechnen Sie den Erwartungswert aus Sicht des Spielers.\nRunden Sie auf Cent.\n{{a}} €', luecken: { a: lz(de(ew, 2), 2, tol(2)) },
        nachweis: [{ luecke: 'a', term: '6 · 1 : 3 + 8 · 1 : 15 + 1 · 1 : 5 − 3', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'c) Der Veranstalter möchte auf lange Sicht 0,50 € pro Spiel einnehmen. Dazu wird nur der Gewinn für „weiße Kugel dabei“ geändert.\nWie hoch muss dieser Gewinn sein?\n{{a}} €', luecken: { a: lz(de(xw, 2), 2, tol(2)) },
        nachweis: [{ luecke: 'a', term: '(3 − 0,5 − 8 · 1 : 15 − 1 · 1 : 5) · 3', stellen: 2 }] }),
    ],
    weg: ['a) zwei rote: 3⁄6 · 2⁄5 = 6⁄30, zwei blaue: 2⁄6 · 1⁄5 = 2⁄30. Zusammen 8⁄30 = 4⁄15.', 'b) weiße Kugel dabei: 1 − 5⁄6 · 4⁄5 = 1 − 20⁄30 = 1⁄3.',
      `E = 6 € · 1⁄3 + 8 € · 1⁄15 + 1 € · 1⁄5 − 3 € ≈ ${de(ew, 2)} €`, `c) Der Spieler soll im Durchschnitt 2,50 € zurückbekommen: x · 1⁄3 + 8⁄15 + 1⁄5 = 2,50, also x ≈ ${de(xw, 2)} €.`],
  });
  const ba = -10 / 400, st15 = 10 + ba * 225, x8 = Math.sqrt(2 / -ba), w2 = 2 * Math.sqrt(12 / 0.02);
  const b3b = aufgabe('B3b', 5, {
    text: 'Ein Brückenbogen hat annähernd die Form einer Parabel mit der Gleichung y = ax² + c.\nDer Bogen ist am Boden 40,0 m breit und in der Mitte 10,0 m hoch.\nDer Boden liegt auf der x-Achse, die y-Achse geht durch den höchsten Punkt.',
    teile: [
      teil({ format: 'luecken', text: 'a) Bestimmen Sie die Funktionsgleichung des Bogens.\ny = {{a}} x² + {{b}}', luecken: { a: lz('−0,025', 1), b: lz(10, 0.5) }, nachweis: [{ luecke: 'a', term: '−10 : 20²' }, { luecke: 'b', term: '10' }] }),
      teil({ format: 'luecken', text: 'b) Eine senkrechte Stütze steht 15,0 m neben der Mitte und reicht vom Boden bis zum Bogen.\nWie lang ist die Stütze? Runden Sie auf zwei Stellen nach dem Komma.\n{{a}} m', luecken: { a: lz(de(st15, 2), 1, tol(2)) },
        nachweis: [{ luecke: 'a', term: '−0,025 · 15² + 10', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'c) In welcher Entfernung von der Mitte ist der Bogen genau 8,0 m hoch? Runden Sie auf zwei Stellen nach dem Komma.\n{{a}} m', luecken: { a: lz(de(x8, 2), 1, tol(2)) },
        nachweis: [{ luecke: 'a', term: '√((8 − 10) : (−0,025))', stellen: 2 }] }),
      teil({ format: 'luecken', text: 'd) Ein zweiter Bogen hat die Gleichung y = −0,02x² + 12.\nWie viel Meter ist er am Boden breiter als der erste Bogen? Runden Sie auf eine Stelle nach dem Komma.\n{{a}} m', luecken: { a: lz(de(w2 - 40), 1.5, tol(1)) },
        nachweis: [{ luecke: 'a', term: '2 · √(12 : 0,02) − 40' }] }),
    ],
    weg: ['a) Scheitel (0|10), also c = 10. Der Bogen geht durch (20|0): 0 = a · 400 + 10, also a = −0,025.', `b) y = −0,025 · 15² + 10 = ${de(st15, 3)}, also etwa ${de(st15, 2)} m.`,
      `c) 8 = −0,025x² + 10, also x² = 80 und x ≈ ${de(x8, 2)} m.`, `d) 0 = −0,02x² + 12 ergibt x² = 600 und x ≈ ±${de(w2 / 2, 2)}. Breite ≈ ${de(w2, 2)} m, also ${de(w2 - 40)} m breiter.`],
  });

  return { id: 'P2', titel: 'Probeprüfung 2', teile: [
    { id: 'A1', titel: 'Teil A1', hilfsmittel: false, aufgaben: [a11, a12, a13, a14, a15, a16, a17, a18] },
    { id: 'A2', titel: 'Teil A2', hilfsmittel: true, aufgaben: [a21, a22, a23, a24, a25, a26] },
    { id: 'B', titel: 'Teil B', hilfsmittel: true, wahl: 2, aufgaben: [b1a, b1b, b2a, b2b, b3a, b3b] },
  ] };
}

// Zeiten nach den Ausführungsbestimmungen zur Realschulabschlussprüfung 2027, Mathematik.
export const PROBE_ZEITEN = { a1: 45, pause: 20, a2b: 165 };

// Ergänzt jeden Teil um Kennung, Lernziel (für Eingabefelder ab Klasse 7), Hilfsmittel und Taschenrechner und die Wahlgruppe in Teil B.
function vervollstaendige(p) {
  for (const t of p.teile) for (const a of t.aufgaben) {
    if (t.id === 'B') a.gruppe = a.nr.slice(0, 2);
    a.teile = a.teile.map((x, i) => ({ id: `${p.id}-${a.nr}-${i + 1}`, lernziel: '10.P', niveau: 'M', ...x, hilfsmittel: t.hilfsmittel, taschenrechner: t.hilfsmittel }));
  }
  return p;
}
export const probepruefungen = () => [probe1(), probe2()].map(vervollstaendige);
