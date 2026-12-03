// Aufgaben zu 9.8.1 „Richtig zählen“ (Z1, Z2) nach ADR 0085.
// Z1: Möglichkeiten mit einem Baumdiagramm oder einer Tabelle zählen. Z2: das Zählprinzip (multiplizieren) ohne Baum, mit und ohne Wiederholung.
// F zählt am fertigen Baum oder am Bild der Zufallsgeräte, G nutzt das Zählprinzip bis etwa 60 Möglichkeiten, M zählt große Anzahlen (Code,
// Kennzeichen) mit und ohne Wiederholung und Reihenfolgen (4 · 3 · 2 · 1), E zählt mit Bedingungen (keine 0 vorne, ohne Reihenfolge).
// Kein Ausrufezeichen, kein Binomialkoeffizient, kein Lotto.

import { S, H, Z, zz, wahl, mische, kind, luecken, tabelle, lk, opt, aw, aussagen, AUFTRAG_AUSSAGEN, L, n2t, Nz,
  ANZ, PZAHL, RG, FREI, AUSSAGEN, urteilT, baumMit, ZA, OZ, RE, SS, SF } from './9-8-gemeinsam.mjs';

const Z1 = '9.8.1-Z1', Z2 = '9.8.1-Z2';
// Zweistufige Auswahl: Satz zur ersten und zweiten Stufe, Namen der Äste, Wort für eine Möglichkeit.
const ZWEI = [
  { s1: (k) => `${k} hat 2 Hosen: Jeans und Shorts.`, s2: () => 'Dazu gibt es 3 T-Shirts: rot, blau und grün.', a: ['Jeans', 'Shorts'], b: ['rot', 'blau', 'grün'], wort: 'Outfits' },
  { s1: () => 'Ein Eis gibt es im Becher oder in der Waffel.', s2: () => 'Es gibt die Sorten Vanille, Schoko, Erdbeere und Zitrone.', a: ['Becher', 'Waffel'], b: ['Vanille', 'Schoko', 'Erdbeere', 'Zitrone'], wort: 'Eis-Möglichkeiten' },
  { s1: () => 'Auf dem Burgfest gibt es Suppe, Braten oder Fisch.', s2: () => 'Als Nachtisch gibt es Pudding oder Obst.', a: ['Suppe', 'Braten', 'Fisch'], b: ['Pudding', 'Obst'], wort: 'Menüs' },
  { s1: () => 'Ein Ritter wählt ein Schwert oder eine Lanze.', s2: () => 'Dazu wählt er einen Schild: rund, eckig oder spitz.', a: ['Schwert', 'Lanze'], b: ['rund', 'eckig', 'spitz'], wort: 'Ausrüstungen' },
  { s1: () => 'Ein Brötchen ist hell oder dunkel.', s2: () => 'Es gibt Käse, Wurst, Ei oder Gurke darauf.', a: ['hell', 'dunkel'], b: ['Käse', 'Wurst', 'Ei', 'Gurke'], wort: 'Brötchen' },
];
const MUENZE = ['Kopf', 'Zahl'];
const pfad2 = (a, b) => ({ art: 'baum', aeste: a.map((n) => ({ n, kinder: b.map((m) => ({ n: m })) })), ende: true });
const pfadK = (namen, k) => baumMit(namen.map((n) => [n, null]), k);
const rad = (n) => ({ art: 'gluecksrad', felder: Array.from({ length: n }, (_, i) => ({ name: String(i + 1) })) });
const paar = (...bilder) => ({ art: 'bildpaar', bilder: bilder.map((bild, i) => ({ name: 'ABC'[i], bild })) });
const WUERFEL = { art: 'wuerfel', flaechen: ['1', '2', '3', '4', '5', '6'] }, MUENZE1 = { art: 'muenzen', seiten: ['Kopf', 'Zahl'] };

export function zaehlen9() {
  // ================= Z1: mit Baum und Tabelle zählen =================
  const hZ1F = H('F', 'Zähle die Pfade im Baumdiagramm. Jeder Pfad ist eine Möglichkeit.', 'Bei 2 Ästen und je 2 weiteren Ästen gibt es 2 · 2 = 4 Pfade.', 'Zähle die Enden ganz rechts.');
  S(Z1, 'F', [
    () => { const c = wahl(ZWEI), k = kind(), m = c.a.length * c.b.length;
      return Nz(Z(c.s1(k), c.s2(), 'Das Baumdiagramm zeigt alle Möglichkeiten.', `Wie viele ${c.wort} gibt es?`), m, [[c.a.length + c.b.length, ZA], [c.b.length, SS]], hZ1F,
        { bild: pfad2(c.a, c.b), nachweis: [ANZ([c.a.length, c.b.length], null, { blaetter: true })] }); },
    () => Nz(Z('Eine Münze wird zweimal geworfen.', 'Das Baumdiagramm zeigt alle Ergebnisse.', 'Wie viele Ergebnisse gibt es?'), 4, [[3, RE], [2, SS]], hZ1F,
      { bild: pfadK(MUENZE, 2), nachweis: [ANZ([2, 2], null, { blaetter: true })] }),
    () => { const c = wahl(ZWEI), k = kind();
      return luecken(Z(c.s1(k), c.s2(), 'Lies am Baumdiagramm ab.', 'Auf der ersten Stufe gibt es {{a}} Äste.', 'An jedem Ast hängen {{b}} weitere Äste.', 'Es gibt {{a2}} · {{b2}} = {{c}} Pfade.'),
        { a: c.a.length, b: c.b.length, a2: c.a.length, b2: c.b.length, c: lk(c.a.length * c.b.length, [[c.a.length + c.b.length, ZA]]) }, hZ1F,
        { bild: pfad2(c.a, c.b), nachweis: [{ art: 'stufe', stufe: 1, luecke: 'a' }, { art: 'stufe', stufe: 2, luecke: 'b' }, { art: 'stufe', stufe: 1, luecke: 'a2' }, { art: 'stufe', stufe: 2, luecke: 'b2' }, RG('{{a2}} · {{b2}} = {{c}}'), ANZ([c.a.length, c.b.length], 'c', { blaetter: true })] }); },
    () => { const c = wahl(ZWEI), k = kind(), i = zz(0, c.a.length - 1), j = zz(0, c.b.length - 1), j2 = (j + 1) % c.b.length, i2 = (i + 1) % c.a.length;
      const b = { ...pfad2(c.a, c.b), markiert: [`${c.a[i]}-${c.b[j]}`] };
      return aw(Z(c.s1(k), c.s2(), 'Ein Pfad im Baumdiagramm ist rot markiert.', 'Welche Möglichkeit zeigt er?'), [opt(`${c.a[i]} und ${c.b[j]}`, true), opt(`${c.a[i]} und ${c.b[j2]}`, false, SF), opt(`${c.a[i2]} und ${c.b[j]}`, false, SF)], hZ1F,
        { bild: b, nachweis: [{ art: 'markiert', antwort: [c.a[i], c.b[j]] }] }); },
    () => Nz(Z('Eine Münze wird dreimal geworfen.', 'Das Baumdiagramm hat 3 Stufen.', 'Wie viele Ergebnisse gibt es?'), 8, [[6, ZA], [4, SS]], hZ1F,
      { bild: pfadK(['K', 'Z'], 3), nachweis: [ANZ([2, 2, 2], null, { blaetter: true })] }),
    () => Nz(Z('Ein Glücksrad hat die Farben rot, blau und grün.', 'Es wird zweimal gedreht.', 'Wie viele Ergebnisse gibt es?'), 9, [[6, ZA], [3, SS]], hZ1F,
      { bild: pfadK(['rot', 'blau', 'grün'], 2), nachweis: [ANZ([3, 3], null, { blaetter: true })] }),
  ]);

  const hZ1G = H('G', 'Von jedem Ast der ersten Stufe gehen gleich viele Äste weiter. Dann gibt es Anzahl mal Anzahl Pfade.', '2 Becher und 5 Sorten: 2 · 5 = 10 Möglichkeiten.', 'Nimm die Anzahl der ersten Stufe mal die Anzahl der zweiten Stufe.');
  S(Z1, 'G', [
    () => { const [a, b] = wahl([[['klein', 'mittel', 'groß'], ['Salami', 'Pilze', 'Thunfisch', 'Gemüse']], [['Tee', 'Saft', 'Kakao'], ['warm', 'kalt']], [['Bus', 'Rad', 'zu Fuß'], ['Weg A', 'Weg B', 'Weg C']]]);
      return Nz(Z(a.length === 3 && b[0] === 'Salami' ? 'Eine Pizza gibt es in 3 Größen.' : a[0] === 'Tee' ? 'Es gibt Tee, Saft oder Kakao.' : 'Lena fährt mit dem Bus, dem Rad oder geht zu Fuß.', b[0] === 'Salami' ? 'Es gibt 4 Beläge.' : b[0] === 'warm' ? 'Jedes Getränk gibt es warm oder kalt.' : 'Für jede Art gibt es 3 Wege.', 'Wie viele Möglichkeiten gibt es?'), a.length * b.length, [[a.length + b.length, ZA], [b.length, SS]], hZ1G,
        { bild: pfad2(a, b), nachweis: [ANZ([a.length, b.length], null, { blaetter: true })] }); },
    () => { const A = [1, 2, 3], B = [1, 2, 3, 4], frei = mische(A.flatMap((x) => B.map((y) => [x, y]))).slice(0, 3);
      const zelle = (x, y) => { const i = frei.findIndex(([u, v]) => u === x && v === y); return i < 0 ? String(x + y) : L('abc'[i]); };
      return tabelle(Z('Rad A hat die Zahlen 1, 2 und 3.', 'Rad B hat die Zahlen 1, 2, 3 und 4.', 'Beide Räder werden gedreht.', 'Die Tabelle zeigt die Summe der beiden Zahlen.', 'Ergänze die Tabelle.'),
        ['A \\ B', ...B.map(String)], A.map((x) => [String(x), ...B.map((y) => zelle(x, y))]),
        Object.fromEntries(frei.map(([x, y], i) => ['abc'[i], lk(x + y, [[x * y, SF]])])), hZ1G,
        { bild: paar(rad(3), rad(4)), nachweis: [RG(...frei.map(([x, y], i) => `${x} + ${y} = {{${'abc'[i]}}}`)), { art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([3, 4], null, { tabelle: true })] }); },
    () => { const [v, h, n] = [zz(2, 4), zz(3, 5), zz(2, 3)];
      return luecken(Z(`Ein Menü hat ${v} Vorspeisen, ${h} Hauptgerichte und ${n} Nachtische.`, 'Das Baumdiagramm hätte 3 Stufen.', 'Ergänze die Rechnung.', 'Anzahl der Menüs: {{a}} · {{b}} · {{c}} = {{d}}'),
        { a: v, b: h, c: n, d: lk(v * h * n, [[v + h + n, ZA], [v * h, SS]]) }, hZ1G, { nachweis: [ANZ([v], 'a'), ANZ([h], 'b'), ANZ([n], 'c'), RG('{{a}} · {{b}} · {{c}} = {{d}}'), ANZ([v, h, n], 'd')] }); },
    () => aw(Z('Eine Münze wird zweimal geworfen.', 'K steht für Kopf, Z steht für Zahl.', 'Welche Liste enthält alle Ergebnisse?'), [opt('KK, KZ, ZK, ZZ', true), opt('KK, KZ, ZZ', false, RE), opt('KZ, ZK', false, SS)], hZ1G,
      { bild: MUENZE1, nachweis: [{ art: 'folgen', namen: ['K', 'Z'], stufen: 2, liste: 'KK, KZ, ZK, ZZ' }] }),
    () => { const [a, b] = wahl([[3, 4], [4, 5], [3, 6], [5, 4]]), k = kind();
      return Nz(Z(`${k} hat ${a} Hosen und einige T-Shirts.`, `Damit gibt es ${a * b} Outfits.`, 'Wie viele T-Shirts sind es?'), b, [[a * b - a, ZA], [a * b * a, SF]], hZ1G, { nachweis: [RG(`${a * b} : ${a} = ${b}`)] }); },
    () => { const [a, b] = wahl([[3, 4], [4, 5], [2, 6], [5, 3]]), k = kind();
      return urteilT(Z(`${k} hat ${a} Hosen und ${b} T-Shirts.`, `${k} sagt: „Ich habe ${a + b} Outfits.“`, 'Beurteile die Aussage.'), String(a + b), String(a * b), `${a} · ${b}`, ZA, [[String(a * a), SF]], hZ1G); },
  ]);

  const hZ1M = H('M', 'Jede Stufe im Baum ist eine Wahl. Die Anzahlen der Stufen werden malgenommen. Ohne Zurücklegen hat jede Stufe eine Möglichkeit weniger.', 'Zeichne die erste Stufe und einen Ast der zweiten Stufe. Zähle dann.');
  S(Z1, 'M', [
    () => { const z = zz(3, 5), s = 3;
      return Nz(Z(`Ein Code hat ${s} Stellen.`, `Jede Stelle ist eine der Ziffern 1 bis ${z}.`, 'Ziffern dürfen sich wiederholen.', 'Wie viele Codes gibt es?'), z ** s, [[z * s, ZA], [z * (z - 1) * (z - 2), OZ], [3 * z, SF]], hZ1M, { nachweis: [ANZ([z, z, z])] }); },
    () => { const n = zz(5, 8);
      return Nz(Z(`${n} Kinder wollen Klassensprecher werden.`, 'Gewählt werden ein Klassensprecher und ein Stellvertreter.', 'Wie viele Möglichkeiten gibt es?'), n * (n - 1), [[n * n, OZ], [(n * (n - 1)) / 2, RE], [2 * n - 1, ZA]], hZ1M, { nachweis: [ANZ([n, n - 1])] }); },
    () => { const was = wahl([['K', 'genau zweimal Kopf', { genau: ['K', 2] }], ['Z', 'genau einmal Zahl', { genau: ['Z', 1] }]]);
      const pf = [['K', 'K', 'Z'], ['K', 'Z', 'K'], ['Z', 'K', 'K'], ['K', 'Z', 'Z'], ['Z', 'K', 'Z'], ['Z', 'Z', 'K']].filter((p) => p.filter((x) => x === was[2].genau[0]).length === was[2].genau[1]);
      return Nz(Z('Eine Münze wird dreimal geworfen.', `Wie viele Pfade gehören zum Ereignis „${was[1]}“?`), pf.length, [[1, SS], [2, SS], [8, SF]], hZ1M,
        { bild: { ...pfadK(['K', 'Z'], 3), markiert: [] }, nachweis: [PZAHL(pf.map((p) => p.join('-')))] }); },
    () => { const [b, s, x] = [2, zz(3, 4), 2];
      return luecken(Z('Im Heft: Zeichne ein Baumdiagramm.', `Ein Eis gibt es im Becher oder in der Waffel, in ${s} Sorten und mit oder ohne Sahne.`, 'Kontrollwert: Dein Baum hat {{a}} Pfade.'), { a: lk(b * s * x, [[b + s + x, ZA]]) }, hZ1M, { nachweis: [ANZ([b, s, x], 'a')] }); },
    () => { const n = wahl([4, 5]), f = n === 4 ? 24 : 120;
      return Nz(Z(`${n} Läuferinnen laufen ein Rennen.`, 'Es gibt keine gleichen Plätze.', 'Wie viele Reihenfolgen im Ziel gibt es?'), f, [[n === 4 ? 10 : 15, ZA], [n * n, OZ], [n ** n, OZ]], hZ1M, { nachweis: [ANZ(Array.from({ length: n }, (_, i) => n - i))] }); },
    () => { const liste = [['(1|6) und (6|1) sind zwei verschiedene Ergebnisse.', true], ['Ein Pasch zählt doppelt.', false, SF], ['Es gibt 6 + 6 + 6 + … Ergebnisse.', false, ZA], ['Man darf nur verschiedene Zahlen zählen.', false, RE]];
      return aw(Z('Zwei Würfel werden geworfen: ein roter und ein blauer.', 'Es gibt 6 · 6 = 36 Ergebnisse, nicht nur 21.', 'Wähle die richtige Begründung.'), liste.map(([t, ok, fv]) => opt(t, ok, ok ? undefined : fv)), hZ1M,
        { nachweis: [FREI('Der rote und der blaue Würfel sind zu unterscheiden: Rot 1 und Blau 6 ist ein anderes Ergebnis als Rot 6 und Blau 1.')] }); },
  ]);

  const hZ1E = H('E', 'Überlege für jede Stelle, wie viele Möglichkeiten es dort gibt. Achte auf Bedingungen und darauf, ob die Reihenfolge zählt.');
  S(Z1, 'E', [
    () => Nz(Z('Eine PIN hat 4 Ziffern von 0 bis 9.', 'Die erste Ziffer darf nicht 0 sein.', 'Wie viele PINs gibt es?'), 9000, [[10000, SS], [5040, OZ], [36, ZA]], hZ1E, { nachweis: [ANZ([9, 10, 10, 10])] }),
    () => { const n = zz(5, 9);
      return Nz(Z(`${n} Personen treffen sich.`, 'Jede gibt jeder anderen genau einmal die Hand.', 'Wie viele Handschläge gibt es?'), (n * (n - 1)) / 2, [[n * (n - 1), RE], [n * n, OZ], [n - 1, SS]], hZ1E, { nachweis: [RG(`${n} · ${n - 1} : 2 = ${(n * (n - 1)) / 2}`)] }); },
    () => Nz(Z('Ein Code hat 3 Ziffern von 0 bis 9.', 'Alle 3 Ziffern sind verschieden.', 'Wie viele Codes gibt es?'), 720, [[1000, OZ], [27, ZA], [120, RE]], hZ1E, { nachweis: [ANZ([10, 9, 8])] }),
    () => { const n = wahl([4, 5, 6]), k = kind(), f = [1, 1, 2, 6, 24, 120, 720][n], s = (n * (n + 1)) / 2;
      return urteilT(Z(`${n} Personen setzen sich auf ${n} Stühle in einer Reihe.`, `${k} rechnet: ${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${s} Sitzordnungen.`, 'Beurteile die Rechnung.'), String(s), String(f), Array.from({ length: n }, (_, i) => n - i).join(' · '), ZA, [[String(n * n), OZ]], hZ1E); },
    () => luecken(Z('Im Heft: Zeichne das Baumdiagramm für drei Münzwürfe.', 'Markiere alle Pfade mit mindestens zweimal Zahl.', 'Kontrollwert: Es sind {{a}} Pfade.'), { a: lk(4, [[3, SS], [1, SS]]) }, hZ1E,
      { nachweis: [{ art: 'folgen', namen: ['K', 'Z'], stufen: 3, mindestens: ['Z', 2], luecke: 'a' }] }),
    () => { const liste = [['Bei 3 Ziffern von 0 bis 9 gibt es 1000 Codes.', true], ['Ohne Wiederholung gibt es bei 3 Ziffern 720 Codes.', true], ['Bei 2 Buchstaben von A bis Z gibt es 52 Möglichkeiten.', false, ZA], ['Mit Wiederholung gibt es weniger Codes als ohne.', false, OZ], ['Bei 4 Personen und 4 Plätzen gibt es 16 Reihenfolgen.', false, OZ]];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hZ1E, { nachweis: [RG('10 · 10 · 10 = 1000', '10 · 9 · 8 = 720', '26 · 26 = 676', '4 · 3 · 2 · 1 = 24')] }); },
  ]);

  // ================= Z2: Zählprinzip =================
  const hZ2F = H('F', 'Jedes Ergebnis des ersten Geräts passt zu jedem Ergebnis des zweiten. Nimm die Anzahlen mal.', 'Eine Münze und ein Rad mit 3 Feldern: 2 · 3 = 6 Ergebnisse.', 'Zähle bei jedem Gerät die Möglichkeiten. Nimm sie dann mal.');
  S(Z2, 'F', [
    () => { const [a, b] = wahl([[3, 4], [2, 5], [4, 3], [3, 5]]);
      return luecken(Z('Rad A und Rad B werden einmal gedreht.', 'Rad A hat {{a}} Felder.', 'Rad B hat {{b}} Felder.', 'Es gibt {{c}} Ergebnisse.'), { a, b, c: lk(a * b, [[a + b, ZA]]) }, hZ2F,
        { bild: paar(rad(a), rad(b)), nachweis: [{ art: 'geraet', welches: 0, luecke: 'a' }, { art: 'geraet', welches: 1, luecke: 'b' }, RG('{{a}} · {{b}} = {{c}}')] }); },
    () => Nz(Z('Ein Würfel und eine Münze werden geworfen.', 'Wie viele Ergebnisse gibt es?'), 12, [[8, ZA], [6, SS]], hZ2F,
      { bild: paar(WUERFEL, MUENZE1), nachweis: [{ art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([6, 2])] }),
    () => Nz(Z('Ein roter und ein blauer Würfel werden geworfen.', 'Wie viele Ergebnisse gibt es?'), 36, [[12, ZA], [21, RE], [6, SS]], hZ2F,
      { bild: { art: 'wuerfel', flaechen: ['1', '2', '3', '4', '5', '6'] }, nachweis: [ANZ([6, 6])] }),
    () => { const [a, b] = wahl([[3, 4], [2, 5], [4, 3], [3, 5]]);
      return aw(Z('Rad A und Rad B werden einmal gedreht.', 'Mit welcher Rechnung zählst du alle Ergebnisse?'), [opt(`${a} · ${b}`, true), opt(`${a} + ${b}`, false, ZA), opt(`${a} · ${a}`, false, SF)], hZ2F,
        { bild: paar(rad(a), rad(b)), nachweis: [{ art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([a, b])] }); },
    () => Nz(Z('Drei Münzen werden geworfen.', 'Wie viele Ergebnisse gibt es?'), 8, [[6, ZA], [4, RE], [3, SS]], hZ2F,
      { bild: { art: 'muenzen', seiten: ['Kopf', 'Zahl', 'Kopf'] }, nachweis: [ANZ([2, 2, 2])] }),
    () => { const n = wahl([3, 4, 5]), k = wahl([4, 5, 6]);
      return Nz(Z(`In einem Beutel liegen ${k} Kugeln mit den Zahlen 1 bis ${k}.`, `Ein Rad hat ${n} Felder.`, 'Eine Kugel wird gezogen und das Rad gedreht.', 'Wie viele Ergebnisse gibt es?'), n * k, [[n + k, ZA], [k, SS]], hZ2F,
        { bild: paar({ art: 'urne', gefaess: 'Beutel', kugeln: Array.from({ length: k }, (_, i) => String(i + 1)) }, rad(n)), nachweis: [{ art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([k, n])] }); },
  ]);

  const hZ2G = H('G', 'Zählprinzip: Nimm die Anzahlen der Möglichkeiten jeder Stufe mal.', '3 Brote, 2 Beläge und 2 Soßen: 3 · 2 · 2 = 12.', 'Schreibe für jede Stufe die Anzahl auf. Nimm sie mal.');
  S(Z2, 'G', [
    () => { const [b, l, s] = [zz(3, 4), zz(2, 4), 2];
      return Nz(Z(`Ein Bäcker hat ${b} Brotsorten.`, `Es gibt ${l} Beläge und ${s} Soßen.`, 'Ein Brot hat eine Sorte, einen Belag und eine Soße.', 'Wie viele Möglichkeiten gibt es?'), b * l * s, [[b + l + s, ZA], [b * l, SS]], hZ2G, { nachweis: [ANZ([b, l, s])] }); },
    () => { const z = wahl([5, 6, 7]);
      return Nz(Z(`Zwei Glücksräder haben je ${z} gleich große Felder.`, 'Beide Räder werden gedreht.', 'Wie viele Ergebnisse gibt es?'), z * z, [[2 * z, ZA], [z * (z - 1), OZ]], hZ2G,
        { bild: paar(rad(z), rad(z)), nachweis: [{ art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([z, z])] }); },
    () => { const n = wahl([3, 4, 5]);
      return luecken(Z('Eine Münze und ein Würfel werden geworfen.', `Ein Glücksrad mit ${n} Feldern wird gedreht.`, 'Ergänze die Rechnung.', 'Ergebnisse: {{a}} · {{b}} · {{c}} = {{d}}'), { a: 2, b: 6, c: n, d: lk(12 * n, [[8 + n, ZA], [12, SS]]) }, hZ2G,
        { bild: paar(MUENZE1, WUERFEL, rad(n)), nachweis: [{ art: 'geraet', welches: 0, luecke: 'a' }, { art: 'geraet', welches: 1, luecke: 'b' }, { art: 'geraet', welches: 2, luecke: 'c' }, RG('{{a}} · {{b}} · {{c}} = {{d}}'), ANZ([2, 6, n], 'd')] }); },
    () => { const n = wahl([4, 5, 8]);
      return Nz(Z('Ein Würfel wird geworfen.', `Ein Glücksrad mit ${n} Feldern wird gedreht.`, 'Wie viele Ergebnisse gibt es?'), 6 * n, [[6 + n, ZA], [n, SS]], hZ2G,
        { bild: paar(WUERFEL, rad(n)), nachweis: [{ art: 'geraet', welches: 0 }, { art: 'geraet', welches: 1 }, ANZ([6, n])] }); },
    () => { const [a, b] = wahl([[5, 8], [4, 6], [6, 5], [3, 9]]);
      return Nz(Z(`Ein Gasthaus bietet ${a * b} Menüs an.`, `Es gibt ${a} Hauptgerichte.`, 'Zu jedem Hauptgericht gibt es jeden Nachtisch.', 'Wie viele Nachtische gibt es?'), b, [[a * b - a, ZA], [a * a * b, SF]], hZ2G, { nachweis: [RG(`${a * b} : ${a} = ${b}`)] }); },
    () => { const [a, b, c] = [zz(2, 3), zz(3, 4), zz(2, 4)], k = kind();
      return urteilT(Z(`Ein Menü hat ${a} Vorspeisen, ${b} Hauptgerichte und ${c} Nachtische.`, `${k} sagt: „Es gibt ${a + b + c} Menüs.“`, 'Beurteile die Aussage.'), String(a + b + c), String(a * b * c), `${a} · ${b} · ${c}`, ZA, [[String(a * b), SS]], hZ2G); },
  ]);

  const hZ2M = H('M', 'Mit Wiederholung hat jede Stelle gleich viele Möglichkeiten. Ohne Wiederholung hat jede weitere Stelle eine Möglichkeit weniger.', 'Schreibe für jede Stelle die Anzahl auf und nimm alle mal.');
  S(Z2, 'M', [
    () => Nz(Z('Ein Kürzel besteht aus 2 Buchstaben von A bis Z.', 'Buchstaben dürfen sich wiederholen.', 'Wie viele Kürzel gibt es?'), 676, [[52, ZA], [650, OZ], [26, SS]], hZ2M, { nachweis: [ANZ([26, 26])] }),
    () => { const n = zz(6, 10);
      return Nz(Z(`${n} Kinder laufen um die Wette.`, 'Auf dem Treppchen stehen Platz 1, 2 und 3.', 'Wie viele Möglichkeiten gibt es für das Treppchen?'), n * (n - 1) * (n - 2), [[n ** 3, OZ], [3 * n - 3, ZA], [n * (n - 1), SS]], hZ2M, { nachweis: [ANZ([n, n - 1, n - 2])] }); },
    () => { const s = wahl([3, 4]);
      return Nz(Z(`Ein Zahlenschloss hat ${s} Rädchen.`, 'Jedes Rädchen hat die Ziffern 0 bis 9.', 'Wie viele Einstellungen gibt es?'), 10 ** s, [[10 * s, ZA], [s === 3 ? 720 : 5040, OZ], [9 ** s, SS]], hZ2M, { nachweis: [ANZ(Array(s).fill(10))] }); },
    () => { const n = wahl([5, 6]);
      return Nz(Z(`${n} Freunde setzen sich auf ${n} Stühle in einer Reihe.`, 'Wie viele Sitzordnungen gibt es?'), n === 5 ? 120 : 720, [[n === 5 ? 15 : 21, ZA], [n * n, OZ], [n ** n, OZ]], hZ2M, { nachweis: [ANZ(Array.from({ length: n }, (_, i) => n - i))] }); },
    () => { const n = zz(7, 12);
      return luecken(Z(`Aus ${n} Bildern hängt ${kind()} 3 Bilder nebeneinander auf.`, 'Ergänze.', 'Für den ersten Platz gibt es {{a}} Bilder.', 'Für den zweiten Platz gibt es {{b}} Bilder.', 'Für den dritten Platz gibt es {{c}} Bilder.', 'Zusammen: {{d}} Möglichkeiten'),
        { a: n, b: lk(n - 1, [[n, OZ]]), c: lk(n - 2, [[n, OZ]]), d: lk(n * (n - 1) * (n - 2), [[n ** 3, OZ], [3 * n - 3, ZA]]) }, hZ2M,
        { nachweis: [ANZ([n], 'a'), ANZ([n - 1], 'b'), ANZ([n - 2], 'c'), ANZ([n, n - 1, n - 2], 'd')] }); },
    () => { const liste = [['Bei einem Code mit 3 Ziffern von 0 bis 9 gibt es 1000 Möglichkeiten.', true], ['Ohne Wiederholung hat jede weitere Stelle eine Möglichkeit weniger.', true], ['Bei 4 Hosen und 5 Shirts gibt es 9 Outfits.', false, ZA], ['Ohne Wiederholung gibt es mehr Möglichkeiten als mit.', false, OZ]];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hZ2M, { nachweis: [RG('10 · 10 · 10 = 1000', '4 · 5 = 20')] }); },
  ]);

  const hZ2E = H('E', 'Schreibe für jede Stelle auf, wie viele Möglichkeiten es dort gibt. Eine Bedingung verkleinert die Anzahl an ihrer Stelle.');
  S(Z2, 'E', [
    () => Nz(Z('Eine PIN hat 4 Ziffern von 0 bis 9.', 'Alle Ziffern sind verschieden.', 'Wie viele PINs gibt es?'), 5040, [[10000, OZ], [34, ZA], [9000, SS]], hZ2E, { nachweis: [ANZ([10, 9, 8, 7])] }),
    () => Nz(Z('Ein Kennzeichen endet mit 2 Buchstaben von A bis Z und 2 Ziffern.', 'Die erste Ziffer ist 1 bis 9, die zweite 0 bis 9.', 'Wie viele Enden gibt es?'), 26 * 26 * 9 * 10, [[26 * 26 * 100, SS], [26 + 26 + 9 + 10, ZA], [26 * 25 * 9 * 9, OZ]], hZ2E, { nachweis: [ANZ([26, 26, 9, 10])] }),
    () => { const n = zz(6, 12);
      return Nz(Z(`Bei einem Turnier spielen ${n} Teams.`, 'Jedes Team spielt genau einmal gegen jedes andere.', 'Wie viele Spiele gibt es?'), (n * (n - 1)) / 2, [[n * (n - 1), RE], [n * n, OZ]], hZ2E, { nachweis: [RG(`${n} · ${n - 1} : 2 = ${(n * (n - 1)) / 2}`)] }); },
    () => { const k = kind();
      return urteilT(Z('Ein Code hat 4 verschiedene Ziffern von 0 bis 9.', `${k} rechnet: 10 · 10 · 10 · 10 = 10000 Codes.`, 'Beurteile die Rechnung.'), '10000', '5040', '10 · 9 · 8 · 7', OZ, [[String(10 + 9 + 8 + 7), ZA]], hZ2E); },
    () => { const [f, s] = wahl([[6, 4], [5, 4], [4, 5], [3, 6]]);
      return Nz(Z(`Ein Farbcode besteht aus Steckern in ${f} Farben.`, 'Farben dürfen sich wiederholen.', `Es gibt ${f ** s} Codes.`, 'Wie viele Stecker hat ein Code?'), s, [[Math.round((f ** s) / f), SF], [s + 1, SS]], hZ2E, { nachweis: [ANZ(Array(s).fill(f), null, { rueckwaerts: f ** s })] }); },
    () => aw(Z('Was ergibt mehr Möglichkeiten?', 'Ein Code mit 3 Ziffern von 0 bis 9 oder ein Kürzel mit 2 Buchstaben von A bis Z?'), [opt('Der Code: 1000 sind mehr als 676.', true), opt('Das Kürzel: 52 sind mehr als 30.', false, ZA), opt('Das Kürzel: Es gibt mehr Buchstaben als Ziffern.', false, SF), opt('Beide gleich viele.', false, SF)], hZ2E,
      { nachweis: [RG('10 · 10 · 10 = 1000', '26 · 26 = 676')] }),
  ]);
}
