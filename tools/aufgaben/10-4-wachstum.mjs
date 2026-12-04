// Aufgaben zu 10.4.3 „Exponentielles Wachstum. Exponentielle Abnahme“ (W1, W2) nach ADR 0089.
// W1: Wachstum und Abnahme mit dem Wachstumsfaktor berechnen, an Tabelle und Graph ablesen.
// W2: die Formel Bₙ = B₀ · qⁿ aufstellen, lineares von exponentiellem Wachstum unterscheiden.
// F rechnet mit den Faktoren 2, ½ und mit 10 %, der Faktor steht im Auftrag. G bildet q selbst und rechnet bis 5 Schritte.
// M rechnet frei und rückwärts, E verknüpft, vergleicht, sucht Fehler und begründet. Das Kapitel ist ab M Pflicht.

import { S, TR, H, Z, wahl, kind, L, zg, zr, g, r, luecken, tabelle, aw, aussagen, urteil, heft, zuordnen, RG, WERT, ABL, ART, PAARE, FREI,
  FO, PW, AG, SS, SF, EL, EA, EN, ER, EW, LE, TZ, zt, eu, pz, pot, q, jahre, Jahre, wtab, kurve, runde, klar, GANZ, EINE, CENT } from './10-4-gemeinsam.mjs';

const W1 = '10.4.3-W1', W2 = '10.4.3-W2';
const suche = (f, ok) => { for (let i = 0; i < 5000; i++) { const x = f(); if (ok(x)) return x; } throw new Error('Keine passenden Zahlen'); };
const FREIZ = (grund) => ({ art: 'frei', grund, loesung: true });
const hochW = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');

export function wachstum10() {
  // ================= W1: Wachstum und Abnahme berechnen =================
  const hF = H('F', 'Rechne Schritt für Schritt. Nimm jeden Wert mit dem Faktor mal.', ['Faktor 2 und Start 5: 5 · 2 = 10. Dann 10 · 2 = 20.', 'Faktor 0,5 und Start 40: 40 · 0,5 = 20. Dann 20 · 0,5 = 10.'], 'Nimm den Startwert mit dem Faktor mal. Nimm dann das Ergebnis wieder mit dem Faktor mal.');
  S(W1, 'F', [
    () => { const b = wahl([3, 5, 20, 50, 100, 250]);
      return tabelle(Z('Bakterien verdoppeln sich jede Stunde.', 'Der Wachstumsfaktor ist 2.', 'Ergänze die Tabelle.'), ['Zeit in Stunden', 'Anzahl'], [[0, b], [1, L('a')], [2, L('b')], [3, L('c')]],
        { a: g(b * 2, [[b + 2, EL]]), b: g(b * 4, [[b * 3, EL], [b * 2, SS]]), c: g(b * 8, [[b * 4, EL], [b * 6, EN]]) }, hF, { nachweis: [RG(`${b} · 2 = {{a}}`, '{{a}} · 2 = {{b}}', '{{b}} · 2 = {{c}}')] }); },
    () => { const b = wahl([2, 3, 4, 5, 6]);
      return zg(Z('Seerosen bedecken einen Teich.', 'Die Fläche verdoppelt sich jede Woche.', 'Der Wachstumsfaktor ist 2.', 'Berechne die Fläche nach 3 Wochen.'), b * 8, [[b * 6, EN], [b + 6, EL], [b * 4, SS]], hF,
        { einheit: 'm²', bild: wtab(['Woche', 0, 1, 2, 3], ['Fläche in m²', b, b * 2, b * 4, '?']), nachweis: [WERT(`${b} · 2³`)] }); },
    () => { const b = wahl([80, 160, 240, 400, 800]);
      return zg(Z('Ein Medikament wird im Körper abgebaut.', 'Jede Stunde halbiert sich die Menge.', 'Der Faktor ist 0,5.', 'Berechne die Menge nach 3 Stunden.'), b / 8, [[b / 4, SS], [b / 6, EN], [b / 2, SS]], hF,
        { einheit: 'mg', bild: wtab(['Stunde', 0, 1, 2, 3], ['Menge in mg', b, b / 2, '?', '?']), nachweis: [WERT(`${b} · 0,5³`)] }); },
    () => { const b = wahl([50, 100, 200]), x = wahl([2, 3]);
      return zg(Z('Das Bild zeigt das Wachstum von Bakterien.', `Lies die Anzahl nach ${x} Stunden ab.`), b * 2 ** x, [[b * 2 ** (x - 1), TZ], [b * 2 ** (x + 1), TZ], [b * 2 * x, EN]], H('F', 'Suche die Zeit unten auf der Achse. Gehe nach oben bis zum Graphen und dann nach links.', 'Bei 1 Stunde gehst du nach oben zum Graphen. Links liest du die Anzahl ab.', 'Gehe von der Zeit senkrecht nach oben zum Graphen. Gehe dann waagrecht nach links zur Achse.'),
        { bild: kurve(['Zeit in Stunden', 4], ['Anzahl', b * 16, b * 4, b], [{ b0: b, q: 2 }]), nachweis: [ABL({ x })] }); },
    () => { const b = wahl([1000, 2000, 3000, 5000]), kn = kind();
      return TR(tabelle(Z(`${kn} hat ${zt(b)} Follower.`, 'Jede Woche werden es 10 % mehr.', 'Der Wachstumsfaktor ist 1,1.', 'Ergänze die Tabelle.'), ['Woche', 'Follower'], [[0, zt(b)], [1, L('a')], [2, L('b')]],
        { a: g(b * 1.1, [[b * 1.01, FO], [b + 10, PW]]), b: g(b * 1.21, [[b * 1.2, EL], [b * 1.1, SS]]) }, H('F', 'Rechne Schritt für Schritt. Nimm jeden Wert mit 1,1 mal.', '200 und 10 % mehr: 200 · 1,1 = 220. Dann 220 · 1,1 = 242.', 'Nimm den Startwert mit 1,1 mal. Nimm dann das Ergebnis wieder mit 1,1 mal.'), { nachweis: [RG(`${b} · 1,1 = {{a}}`, '{{a}} · 1,1 = {{b}}')] })); },
    () => { const [b, f] = wahl([[5, 2], [3, 2], [2, 3], [4, 3], [7, 2]]);
      return aw(Z('Die Tabelle zeigt ein exponentielles Wachstum.', 'Kreuze an, was in jedem Schritt passiert.'), `Die Anzahl wird mit ${f} malgenommen.`, [[`Es kommen immer ${b * f - b} dazu.`, EL], ['Die Anzahl wird halbiert.', EA]], hF,
        { bild: wtab(['Schritt', 0, 1, 2, 3], ['Anzahl', b, b * f, b * f * f, b * f ** 3]), nachweis: [RG(`${b} · ${f} = ${b * f}`, `${b * f} · ${f} = ${b * f * f}`, `${b * f * f} · ${f} = ${b * f ** 3}`), FREI('Jeder Wert der Tabelle ist das Produkt aus dem Wert davor und dem Faktor.')] }); },
  ]);

  const hG = H('G', 'Bilde zuerst den Faktor q. Bei Zunahme um p % ist q = 1 + p : 100. Bei Abnahme ist q = 1 − p : 100.', ['20 % mehr: q = 1 + 20 : 100 = 1,2.', '20 % weniger: q = 1 − 20 : 100 = 0,8.'], 'Bilde den Faktor q. Nimm den Anfangsbestand für jeden Zeitschritt einmal mit q mal.');
  S(W1, 'G', [
    () => { const p = wahl([2, 3, 5, 8, 12, 20, 25]);
      return zg(Z(`Eine Stadt wächst jedes Jahr um ${pz(p)}.`, 'Gib den Wachstumsfaktor an.'), q(p), [[p / 100, FO], [p, PW], [1 - p / 100, EA]], hG, { nachweis: [WERT(`1 + ${p} : 100`)] }, 4); },
    () => { const p = wahl([5, 10, 15, 20, 25, 30]), was = wahl(['Ein Auto', 'Ein Handy', 'Ein Fahrrad']);
      return zg(Z(`${was} verliert jedes Jahr ${pz(p)} an Wert.`, 'Gib den Abnahmefaktor an.'), 1 - p / 100, [[1 + p / 100, EA], [p / 100, FO], [p, PW]], hG, { nachweis: [WERT(`1 − ${p} : 100`)] }, 4); },
    () => { const x = suche(() => ({ b: wahl([200, 400, 500, 800, 1500, 2500]), p: wahl([5, 10, 20, 25, 50]), n: wahl([3, 4, 5]) }), (y) => klar(y.b * q(y.p) ** y.n, 0)), w = x.b * q(x.p) ** x.n;
      return zr([`In einer Schale sind ${zt(x.b)} Bakterien.`, `Jede Stunde werden es ${pz(x.p)} mehr.`, `Berechne die Anzahl nach ${x.n} Stunden.`], w, 0, [[x.b * (1 + (x.p * x.n) / 100), EL], [x.b * q(x.p) * x.n, EN], [x.b * q(x.p), SS]], hG,
        { bild: wtab(['Stunde', 0, x.n], ['Anzahl', zt(x.b), '?']), nachweis: [WERT(`${x.b} · ${pot(q(x.p), x.n)}`, { stellen: 0 })] }); },
    () => { const b = wahl([400, 800, 1600]), k = wahl([2, 3]);
      return zg(Z('Das Bild zeigt den Abbau eines Medikaments.', `Lies ab, nach wie vielen Stunden noch ${b / 2 ** k} mg da sind.`), k, [[k - 1, TZ], [k + 1, TZ], [b / 2 ** k, SF]], H('G', 'Suche die Menge links auf der Achse. Gehe nach rechts bis zum Graphen und dann nach unten.', 'Suche links 200 mg. Gehe nach rechts zum Graphen. Unten liest du die Zeit ab.', 'Gehe von der Menge waagrecht zum Graphen. Gehe dann senkrecht nach unten zur Achse.'),
        { einheit: 'h', bild: kurve(['Zeit in Stunden', 5], ['Menge in mg', b, b / 4, b / 8], [{ b0: b, q: 0.5 }]), nachweis: [ABL({ y: b / 2 ** k })] }); },
    () => { const K = wahl([12000, 16000, 20000, 24000, 30000]), p = wahl([10, 15, 20, 25]), n = wahl([3, 4, 5]), w = K * (1 - p / 100) ** n;
      return zr([`Ein Auto kostet neu ${eu(K)}.`, `Es verliert jedes Jahr ${pz(p)} an Wert.`, `Berechne den Wert nach ${jahre(n)}.`], w, 2, [[K * (1 - (p * n) / 100), EL], [K * (1 + p / 100) ** n, EA], [K * (1 - p / 100), SS]], hG,
        { einheit: '€', bild: wtab(['Jahr', 0, n], ['Wert', eu(K), '?']), nachweis: [WERT(`${K} · ${pot(1 - p / 100, n)}`, { stellen: 2 })] }); },
    () => { const K = wahl([500, 1000, 2000]), kn = kind(), w = K * 0.8 ** 5;
      return urteil(Z(`Ein Handy kostet neu ${eu(K)}.`, 'Es verliert jedes Jahr 20 % an Wert.', `${kn} sagt: „Nach 5 Jahren ist es 0 € wert.“`, 'Beurteile die Aussage.'), `${K} · 0,8⁵`, 0, w, 2, '€', EL, [[K * 0.8, SS]], H('G', 'Die 20 % gehen jedes Jahr vom neuen Wert ab. Der Wert wird jedes Jahr mit 0,8 malgenommen.', '100 € und 20 % weniger: 100 · 0,8 = 80. Dann 80 · 0,8 = 64.', 'Bilde den Abnahmefaktor 0,8. Nimm den Neupreis fünfmal mit 0,8 mal.'), { taschenrechner: true }); },
  ]);

  const hM = H('M', 'Nutze Bₙ = B₀ · qⁿ. Bei Zunahme um p % ist q = 1 + p : 100, bei Abnahme q = 1 − p : 100.', 'Schreibe B₀, q und n auf. Setze in Bₙ = B₀ · qⁿ ein und stelle nach der gesuchten Größe um.');
  S(W1, 'M', [
    () => { const x = suche(() => ({ b: wahl([18500, 24000, 36500, 84000, 125000]), p: wahl([1.2, 1.8, 2.4, 3.1]), n: wahl([6, 8, 10, 12]) }), (y) => klar(y.b * q(y.p) ** y.n, 0)), w = x.b * q(x.p) ** x.n;
      return zr([`Eine Stadt hat ${zt(x.b)} Einwohner. Die Zahl wächst jedes Jahr um ${pz(x.p)}.`, `Berechne die Einwohnerzahl nach ${jahre(x.n)}.`], w, 0, [[x.b * (1 + (x.p * x.n) / 100), EL], [x.b * q(x.p), SS], [x.b * (x.p / 100) ** x.n, FO]], hM, { nachweis: [WERT(`${x.b} · ${pot(q(x.p), x.n)}`, { stellen: 0 })] }); },
    () => { const x = suche(() => { const b = wahl([1200, 2500, 4800, 6400]), p = wahl([4, 6, 8, 12]), n = wahl([4, 5, 6]), bn = Math.round(b * q(p) ** n); return { p, n, bn, w: bn / q(p) ** n }; }, (y) => klar(y.w, 0));
      return zr([`Ein Verein hat heute ${zt(x.bn)} Mitglieder. In den letzten ${x.n} Jahren ist die Zahl jedes Jahr um ${pz(x.p)} gewachsen.`, `Berechne den Anfangsbestand vor ${jahre(x.n)}.`], x.w, 0, [[x.bn * q(x.p) ** x.n, ER], [x.bn / (1 + (x.p * x.n) / 100), EL], [x.bn / q(x.p), SS]], hM, { nachweis: [WERT(`${x.bn} : ${pot(q(x.p), x.n)}`, { stellen: 0 })] }); },
    () => { const x = suche(() => { const b = wahl([400, 650, 1200, 3000]), p = wahl([3.5, 4.5, 6.5, 8.5, 12.5]), n = wahl([4, 5, 6, 8]), bn = Math.round(b * q(p) ** n); return { b, n, bn, w: ((bn / b) ** (1 / n) - 1) * 100 }; }, (y) => klar(y.w, 1));
      return zr([`Ein Bestand wächst exponentiell. In ${jahre(x.n)} steigt er von ${zt(x.b)} auf ${zt(x.bn)}.`, 'Berechne, um wie viel Prozent der Bestand jedes Jahr wächst.'], x.w, 1, [[((x.bn / x.b - 1) * 100) / x.n, EW], [(x.bn / x.b - 1) * 100, SS], [(x.bn / x.b) ** (1 / x.n), SF]], H('M', 'Der Gesamtfaktor ist Bₙ : B₀. Der Faktor q für ein Jahr ist die n-te Wurzel daraus.', 'Teile den Endwert durch den Anfangsbestand. Ziehe die n-te Wurzel und lies aus q den Prozentsatz ab.'),
        { einheit: '%', nachweis: [WERT(`(${hochW(x.n)}√(${x.bn} : ${x.b}) − 1) · 100`, { stellen: 1 })] }); },
    () => { const x = suche(() => ({ p: wahl([12, 15, 18, 25, 30]), t: wahl([3, 4, 5, 6, 8]) }), (y) => klar(100 * (1 - y.p / 100) ** y.t, 1)), w = 100 * (1 - x.p / 100) ** x.t;
      return zr([`In einem See nimmt die Helligkeit mit jedem Meter Wassertiefe um ${pz(x.p)} ab. An der Oberfläche sind es 100 %.`, `Berechne, wie viel Prozent der Helligkeit in ${x.t} m Tiefe noch da sind.`], w, 1, [[100 - x.p * x.t, EL], [100 * (1 - x.p / 100), SS], [100 * (x.p / 100) ** x.t, FO]], hM, { einheit: '%', nachweis: [WERT(`100 · ${pot(1 - x.p / 100, x.t)}`, { stellen: 1 })] }); },
    () => { const x = suche(() => ({ b: wahl([200, 250, 400, 500, 600]), p: wahl([12, 15, 18, 22, 35]), n: wahl([4, 5, 6, 8]) }), (y) => klar(y.b * (1 - y.p / 100) ** y.n, 1)), qq = 1 - x.p / 100;
      return luecken(Z(`Im Blut sind ${x.b} mg eines Medikaments. Jede Stunde werden ${pz(x.p)} davon abgebaut.`, `Bestimme den Abnahmefaktor und die Menge nach ${x.n} Stunden.`, EINE, 'Abnahmefaktor: q = {{a}}', `Menge nach ${x.n} Stunden: {{b}} mg`), { a: g(qq, [[1 + x.p / 100, EA], [x.p / 100, FO]], 4), b: r(x.b * qq ** x.n, 1, [[x.b * (1 - (x.p * x.n) / 100), EL], [x.b * (x.p / 100) ** x.n, FO], [x.b * qq, SS]]) }, hM,
        { nachweis: [RG(`1 − ${x.p} : 100 = {{a}}`), WERT(`${x.b} · ${pot(qq, x.n)}`, { stellen: 1, luecke: 'b' })] }); },
    () => aussagen(['Ein Bestand ändert sich exponentiell.'], [['Bei einem Wachstumsfaktor von 1,5 nimmt der Bestand in jedem Zeitschritt um 50 % zu.', true], ['Ein Wachstumsfaktor von 2 bedeutet eine Zunahme um 100 %.', true],
      [wahl(['Bei einem Abnahmefaktor von 0,9 nimmt der Bestand in jedem Zeitschritt um 90 % ab.', 'Bei einem Abnahmefaktor von 0,75 nimmt der Bestand in jedem Zeitschritt um 75 % ab.']), false, EA], ['Bei exponentiellem Wachstum kommt in jedem Zeitschritt gleich viel dazu.', false, EL]], hM,
      { nachweis: [RG('1 + 50 : 100 = 1,5', '1 + 100 : 100 = 2', '1 − 10 : 100 = 0,9', '1 − 25 : 100 = 0,75')] }),
  ]);

  const hE = H('E', 'Zerlege in Abschnitte mit je einem eigenen Faktor. Rechne mit Bₙ = B₀ · qⁿ und runde erst am Ende.');
  S(W1, 'E', [
    () => { const x = suche(() => ({ b: wahl([45000, 62000, 88000, 120000]), p1: wahl([1.5, 2.2, 2.8]), n1: wahl([4, 5, 6]), p2: wahl([0.8, 1.2, 1.6]), n2: wahl([3, 4, 5]) }), (y) => klar(y.b * q(y.p1) ** y.n1 * (1 - y.p2 / 100) ** y.n2, 0)), q1 = q(x.p1), q2 = runde(1 - x.p2 / 100, 4), w = x.b * q1 ** x.n1 * q2 ** x.n2;
      return zr([`Eine Stadt hat ${zt(x.b)} Einwohner. ${Jahre(x.n1)} lang wächst die Zahl jedes Jahr um ${pz(x.p1)}, danach sinkt sie ${Jahre(x.n2)} lang jedes Jahr um ${pz(x.p2)}.`, `Berechne die Einwohnerzahl nach ${jahre(x.n1 + x.n2)}.`], w, 0, [[x.b * q1 ** x.n1, SS], [x.b * q1 ** x.n1 * (1 + x.p2 / 100) ** x.n2, EA], [x.b * (1 + (x.p1 * x.n1 - x.p2 * x.n2) / 100), EL]], hE, { nachweis: [WERT(`${x.b} · ${pot(q1, x.n1)} · ${pot(q2, x.n2)}`, { stellen: 0 })] }); },
    () => { const x = suche(() => ({ a: wahl([52000, 68000, 75000]), pa: wahl([1.4, 1.9, 2.3]), b: wahl([81000, 90000, 96000]), pb: wahl([0.6, 0.9, 1.3]), n: wahl([8, 10, 12]) }), (y) => { const d = y.a * q(y.pa) ** y.n - y.b * (1 - y.pb / 100) ** y.n; return d > 500 && klar(d, 0); }), qa = q(x.pa), qb = runde(1 - x.pb / 100, 4), d = x.a * qa ** x.n - x.b * qb ** x.n;
      return zr([`Stadt A hat ${zt(x.a)} Einwohner und wächst jedes Jahr um ${pz(x.pa)}. Stadt B hat ${zt(x.b)} Einwohner und schrumpft jedes Jahr um ${pz(x.pb)}.`, `Berechne, wie viele Einwohner Stadt A nach ${jahre(x.n)} mehr hat als Stadt B.`], d, 0, [[x.a * qa ** x.n, SS], [x.a * qa ** x.n - x.b * (1 + x.pb / 100) ** x.n, EA], [x.b - x.a, SF]], hE, { nachweis: [WERT(`${x.a} · ${pot(qa, x.n)} − ${x.b} · ${pot(qb, x.n)}`, { stellen: 0 })] }); },
    () => { const N = wahl([16000, 20000, 24000, 32000]), p = wahl([12, 15, 18, 20]), qq = 1 - p / 100, W = runde(N * qq ** 4, 2);
      return luecken(Z(`Ein Auto kostet neu ${eu(N)}. Nach 4 Jahren ist es noch ${eu(W)} wert. Der Wert nimmt exponentiell ab.`, 'Berechne den Wertverlust in Prozent pro Jahr und den Wert nach 2 weiteren Jahren.', 'Runde den Prozentsatz auf eine Stelle nach dem Komma und den Wert auf Cent.', 'Wertverlust pro Jahr: {{a}} %', 'Wert nach insgesamt 6 Jahren: {{b}} €'), { a: r(p, 1, [[((1 - W / N) * 100) / 4, EW], [(1 - W / N) * 100, SS]]), b: r(W * qq ** 2, 2, [[W * (1 - (2 * p) / 100), EL], [W * qq, SS]]) }, hE,
        { nachweis: [WERT(`(1 − ⁴√(${zt(W)} : ${N})) · 100`, { stellen: 1, luecke: 'a' }), WERT(`${zt(W)} · ${pot(qq, 2)}`, { stellen: 2, luecke: 'b' })] }); },
    () => { const p = wahl([10, 20, 25]), n = 100 / p, kn = kind(), w = (q(p) ** n - 1) * 100;
      return urteil(Z(`Ein Bestand wächst jede Stunde um ${pz(p)}. ${kn} sagt: „Nach ${n} Stunden ist der Bestand um 100 % gewachsen, denn ${n} · ${p} % = 100 %.“`, 'Beurteile die Aussage.'), `(${pot(q(p), n)} − 1) · 100`, 100, w, 1, '%', EL, [[w + 100, SF], [(q(p) ** (n - 1) - 1) * 100, SS], [p * (n + 1), EL]], hE, { taschenrechner: true }); },
    () => { const A = wahl([400, 640, 960, 1200, 1600]), n = wahl([8, 10, 12]), k = wahl([2, 3, 4]);
      return zg(Z(`Seerosen bedecken einen Teich. Ihre Fläche verdoppelt sich jede Woche. Nach ${n} Wochen ist der ganze Teich mit ${A} m² bedeckt.`, `Berechne die Fläche nach ${n - k} Wochen.`), A / 2 ** k, [[(A * (n - k)) / n, EL], [A / 2, SS], [A / (2 * k), EN]], H('E', 'Rechne rückwärts: Eine Woche früher war die Fläche halb so groß.'), { einheit: 'm²', nachweis: [WERT(`${A} : 2${hochW(k)}`)] }); },
    () => aussagen(['Ein Bestand ändert sich exponentiell.'], [['Wächst ein Bestand jedes Jahr um 10 %, dann ist er nach 2 Jahren um 21 % größer.', true], ['Nimmt ein Bestand jedes Jahr um 10 % ab, dann ist er nach 10 Jahren verschwunden.', false, EL],
      ['Erst 20 % Zunahme und dann 20 % Abnahme führen wieder zum Anfangsbestand.', false, AG], ['Bei exponentieller Abnahme wird der Bestand nie genau 0.', true], ['Der Faktor 0,75 bedeutet eine Abnahme um 25 %.', true]], hE,
      { nachweis: [RG('1,1² = 1,21', '1,2 · 0,8 = 0,96', '1 − 25 : 100 = 0,75')] }),
  ]);

  // ================= W2: Formel aufstellen, linear und exponentiell unterscheiden =================
  const GLEICH = 'Es kommt immer gleich viel dazu.', MAL = 'Es wird immer mit der gleichen Zahl malgenommen.';
  const hWF = H('F', 'Vergleiche Nachbarn in der Tabelle. Kommt immer gleich viel dazu? Oder wird immer mit der gleichen Zahl malgenommen?', ['10, 20, 30, 40: Es kommen immer 10 dazu.', '10, 20, 40, 80: Es wird immer mit 2 malgenommen.'], 'Rechne den Unterschied von zwei Nachbarn aus. Ist er nicht immer gleich, dann teile die Nachbarn.');
  S(W2, 'F', [
    () => { const b = wahl([10, 20, 30, 50]), d = wahl([5, 10, 20]), w = [b, b + d, b + 2 * d, b + 3 * d];
      return aw(Z('Die Tabelle zeigt, wie eine Zahl wächst.', 'Kreuze an, was hier passiert.'), GLEICH, [[MAL, LE], ['Die Zahl wird immer halbiert.', EA]], hWF, { bild: wtab(['Schritt', 0, 1, 2, 3], ['Zahl', ...w]), nachweis: [ART('linear', w)] }); },
    () => { const [b, f] = wahl([[5, 2], [3, 2], [2, 3], [1, 3], [4, 2], [1, 10]]), w = [b, b * f, b * f * f, b * f ** 3];
      return aw(Z('Die Tabelle zeigt, wie eine Zahl wächst.', 'Kreuze an, was hier passiert.'), MAL, [[GLEICH, LE], ['Die Zahl wird immer halbiert.', EA]], hWF, { bild: wtab(['Schritt', 0, 1, 2, 3], ['Zahl', ...w]), nachweis: [ART('exponentiell', w)] }); },
    () => { const b = wahl([10, 20, 50]);
      return tabelle(Z('Zwei Sparpläne beginnen gleich.', `Bei Plan A kommen jede Woche ${b} € dazu.`, 'Bei Plan B wird das Geld jede Woche verdoppelt.', 'Ergänze die Tabelle.'), ['Woche', 'Plan A in €', 'Plan B in €'], [[0, b, b], [1, L('a'), L('b')], [2, L('c'), L('d')], [3, L('e'), L('f')]],
        { a: g(2 * b), b: g(2 * b), c: g(3 * b, [[4 * b, LE]]), d: g(4 * b, [[3 * b, LE]]), e: g(4 * b, [[8 * b, LE]]), f: g(8 * b, [[4 * b, LE], [6 * b, EN]]) }, hWF,
        { nachweis: [RG(`${b} + ${b} = {{a}}`, `{{a}} + ${b} = {{c}}`, `{{c}} + ${b} = {{e}}`, `${b} · 2 = {{b}}`, '{{b}} · 2 = {{d}}', '{{d}} · 2 = {{f}}')] }); },
    () => { const exp = wahl(['A', 'B']), kA = exp === 'A' ? { b0: 100, q: 2, n: 'A' } : { b0: 100, d: 100, n: 'A' }, kB = exp === 'B' ? { b0: 100, q: 2, n: 'B' } : { b0: 100, d: 100, n: 'B' };
      return aw(Z('Das Bild zeigt zwei Graphen.', 'Ein Graph zeigt exponentielles Wachstum.', 'Kreuze an, welcher Graph das ist.'), `Graph ${exp}`, [[`Graph ${exp === 'A' ? 'B' : 'A'}`, LE], ['beide Graphen', LE]], H('F', 'Bei exponentiellem Wachstum wird der Graph immer steiler. Eine Gerade wächst immer gleich.', 'Eine Gerade steigt gleichmäßig. Ein Graph, der immer steiler wird, wächst exponentiell.', 'Suche den Graphen, der nach rechts immer steiler wird.'),
        { bild: kurve(['Zeit in Wochen', 3], ['Anzahl', 800, 200, 100], [kA, kB]), nachweis: [ART('exponentiell', [100, 200, 400, 800], ), FREI('Der Graph mit dem Faktor 2 wird immer steiler, der andere ist eine Gerade.')].map((n) => (n.art === 'art' ? { ...n, nurWerte: true } : n)) }); },
    () => { const [b, f] = wahl([[4, 2], [3, 2], [2, 3], [5, 3], [2, 10]]);
      return luecken(Z('Die Tabelle zeigt ein exponentielles Wachstum.', 'Bestimme den Wachstumsfaktor und den nächsten Wert.', 'Wachstumsfaktor: {{a}}', 'Wert bei Schritt 4: {{b}}'), { a: g(f, [[b * f - b, EL], [b, SF]]), b: g(b * f ** 4, [[b * f ** 3 + (b * f ** 3 - b * f * f), EL], [b * f * 4, EN]]) }, hWF,
        { bild: wtab(['Schritt', 0, 1, 2, 3, 4], ['Wert', b, b * f, b * f * f, b * f ** 3, '?']), nachweis: [RG(`${b * f} : ${b} = {{a}}`, `${b * f ** 3} · {{a}} = {{b}}`)] }); },
    () => { const [b, f] = wahl([[5, 2], [3, 2], [2, 3], [4, 3]]);
      return aw(Z('Die Tabelle zeigt ein exponentielles Wachstum.', 'Kreuze die Rechnung für den Wert bei Schritt 3 an.'), `${b} · ${f} · ${f} · ${f}`, [[`${b} · ${f} · 3`, EN], [`${b} + ${f} + ${f} + ${f}`, EL]], hWF,
        { bild: wtab(['Schritt', 0, 1, 2, 3], ['Wert', b, b * f, b * f * f, '?']), nachweis: [WERT(`${b} · ${f}³`)] }); },
  ]);

  const hWG = H('G', 'Lineares Wachstum: immer der gleiche Betrag dazu. Exponentielles Wachstum: immer mal den gleichen Faktor.', ['100, 150, 200: immer 50 dazu, also linear.', '100, 150, 225: immer mal 1,5, also exponentiell.'], 'Bilde die Unterschiede der Nachbarn. Sind sie nicht gleich, dann teile jeden Wert durch den Wert davor.');
  S(W2, 'G', [
    () => { const x = wahl([{ w: [200, 300, 450, 675], a: 'exponentiell' }, { w: [200, 260, 320, 380], a: 'linear' }, { w: [400, 480, 576, 691.2], a: 'exponentiell' }, { w: [400, 480, 560, 640], a: 'linear' }, { w: [800, 600, 450, 337.5], a: 'exponentiell' }, { w: [800, 600, 400, 200], a: 'linear' }]), steigt = x.w[1] > x.w[0];
      const lin = steigt ? 'lineares Wachstum' : 'lineare Abnahme', exp = steigt ? 'exponentielles Wachstum' : 'exponentielle Abnahme';
      return aw(Z('Die Tabelle zeigt einen Bestand.', 'Entscheide, was die Tabelle zeigt.'), x.a === 'linear' ? lin : exp, [[x.a === 'linear' ? exp : lin, LE], ['weder linear noch exponentiell', SS]], hWG, { bild: wtab(['Zeit', 0, 1, 2, 3], ['Bestand', ...x.w]), nachweis: [ART(x.a, x.w)] }); },
    () => { const [b, f] = wahl([[400, 1.5], [200, 1.2], [800, 0.5], [500, 0.8], [50, 3], [1000, 1.1]]), w = [b, b * f, b * f * f].map((v) => runde(v, 2));
      return zg(Z('Die Tabelle zeigt ein exponentielles Wachstum oder eine exponentielle Abnahme.', 'Bestimme den Faktor q.'), f, [[Math.abs(w[1] - w[0]), EL], [runde(1 / f, 4), ER]], H('G', 'Teile einen Wert durch den Wert davor. So bekommst du den Faktor q.', ['100 und 150: 150 : 100 = 1,5.', '200 und 160: 160 : 200 = 0,8.'], 'Teile den zweiten Wert durch den ersten Wert.'), { bild: wtab(['Zeit', 0, 1, 2], ['Bestand', ...w]), nachweis: [WERT(`${zt(w[1])} : ${zt(w[0])}`)] }, 4); },
    () => { const b = wahl([200, 500, 800, 1200]), p = wahl([5, 10, 20, 30]);
      return aw(Z(`Ein Bestand von ${zt(b)} wächst jede Stunde um ${pz(p)}.`, 'Kreuze die Formel für den Bestand nach n Stunden an.'), `Bₙ = ${zt(b)} · ${zt(q(p))}ⁿ`, [[`Bₙ = ${zt(b)} · ${zt(p / 100)}ⁿ`, FO], [`Bₙ = ${zt(b)} + ${zt(q(p))} · n`, EL]], hWG, { nachweis: [RG(`1 + ${p} : 100 = ${zt(q(p))}`), FREI('Der Anfangsbestand wird n-mal mit dem Wachstumsfaktor malgenommen.')] }); },
    () => { const [b, f] = wahl([[300, 1.2], [500, 1.1], [250, 2], [640, 0.5], [1000, 0.9], [80, 1.5]]), w = [b, b * f, b * f * f].map((v) => runde(v, 2));
      return luecken(Z('Die Tabelle zeigt einen Bestand.', 'Er ändert sich exponentiell.', 'Bestimme den Anfangsbestand und den Faktor.', 'Anfangsbestand: B₀ = {{a}}', 'Faktor: q = {{b}}'), { a: g(b, [[w[1], TZ]]), b: g(f, [[Math.abs(w[1] - w[0]), EL], [runde(1 / f, 4), ER]], 4) }, hWG,
        { bild: wtab(['Zeit n', 0, 1, 2], ['Bestand Bₙ', ...w]), nachweis: [RG(`${zt(w[1])} : ${zt(w[0])} = {{b}}`, `{{a}} · {{b}} = ${zt(w[1])}`)] }); },
    () => { const b = wahl([200, 400, 500]), p = wahl([10, 20, 30]);
      return zuordnen(Z(`Am Anfang sind es ${b}.`, 'Ordne jedem Satz die Formel zu.'), [[`jede Stunde ${pz(p)} mehr`, `Bₙ = ${b} · ${zt(q(p))}ⁿ`], [`jede Stunde ${pz(p)} weniger`, `Bₙ = ${b} · ${zt(1 - p / 100)}ⁿ`], [`jede Stunde ${p} mehr`, `Bₙ = ${b} + ${p} · n`]], hWG, { nachweis: [PAARE, RG(`1 + ${p} : 100 = ${zt(q(p))}`, `1 − ${p} : 100 = ${zt(1 - p / 100)}`), FREI('Prozent führt zu einem Faktor, ein fester Betrag zu einer Summe.')] }); },
    () => { const a0 = wahl([400, 500]), kn = kind(), n = a0 === 400 ? 3 : 4;
      return zg(Z(`Kanal A hat ${a0} Follower.`, 'Jede Woche kommen 100 dazu.', 'Kanal B hat 100 Follower.', 'Jede Woche verdoppelt sich die Zahl.', `${kn} sagt: „Kanal B holt Kanal A nie ein.“`, 'Gib an, nach wie vielen Wochen Kanal B zum ersten Mal mehr Follower hat.'), n, [[n - 1, TZ], [n + 1, TZ]], H('G', 'Lies an beiden Graphen die Werte für jede Woche ab. Vergleiche sie.', 'Nach 1 Woche hat Kanal B 200 Follower: 100 · 2 = 200.', 'Suche die erste Woche, in der Graph B über Graph A liegt.'),
        { bild: kurve(['Zeit in Wochen', 4], ['Follower', 1600, 400, 100], [{ b0: a0, d: 100, n: 'A' }, { b0: 100, q: 2, n: 'B' }]), nachweis: [RG(`${a0} + 100 · ${n - 1} = ${a0 + 100 * (n - 1)}`, `100 · 2${hochW(n - 1)} = ${100 * 2 ** (n - 1)}`, `${a0} + 100 · ${n} = ${a0 + 100 * n}`, `100 · 2${hochW(n)} = ${100 * 2 ** n}`), FREIZ('Verglichen werden beide Kanäle Woche für Woche.')] }); },
  ]);

  const hWM = H('M', 'Linear: gleiche Differenz, Bₙ = B₀ + d · n. Exponentiell: gleicher Quotient, Bₙ = B₀ · qⁿ.', 'Prüfe Differenzen und Quotienten der Nachbarwerte. Lies B₀ ab, bestimme q oder d und stelle die Formel auf.');
  S(W2, 'M', [
    () => { const b = wahl([8000, 12000, 15000, 24000]), p = wahl([2, 3, 4, 6]);
      return aw(Z(`Ein Wald hat ${zt(b)} m³ Holz. Der Bestand wächst jedes Jahr um ${pz(p)}.`, 'Kreuze die Formel für den Bestand nach n Jahren an.'), `Bₙ = ${zt(b)} · ${zt(q(p))}ⁿ`, [[`Bₙ = ${zt(b)} · ${zt(p / 100)}ⁿ`, FO], [`Bₙ = ${zt(b)} + ${zt(q(p))} · n`, EL], [`Bₙ = ${zt(b)} · ${zt(1 - p / 100)}ⁿ`, EA]], hWM, { nachweis: [RG(`1 + ${p} : 100 = ${zt(q(p))}`), FREI('Der Anfangsbestand wird n-mal mit dem Wachstumsfaktor malgenommen.')] }); },
    () => { const x = suche(() => { const b = wahl([250, 400, 500, 800]), f = wahl([1.15, 1.2, 1.25, 1.4, 0.8, 0.85]), n = wahl([5, 6, 8]); return { b, f, n, b1: b * f }; }, (y) => klar(y.b * y.f ** y.n, 1));
      return luecken(Z(`Ein Bestand ändert sich exponentiell. Es ist B₀ = ${x.b} und B₁ = ${zt(x.b1)}.`, `Bestimme den Faktor q und berechne B${'₀₁₂₃₄₅₆₇₈₉'[x.n]}.`, EINE, 'q = {{a}}', `B${'₀₁₂₃₄₅₆₇₈₉'[x.n]} = {{b}}`), { a: g(x.f, [[Math.abs(x.b1 - x.b), EL], [runde(x.b / x.b1, 4), ER]], 4), b: r(x.b * x.f ** x.n, 1, [[x.b + (x.b1 - x.b) * x.n, EL], [x.b * x.f * x.n, EN]]) }, hWM,
        { nachweis: [RG(`${zt(x.b1)} : ${x.b} = {{a}}`), WERT(`${x.b} · ${pot(x.f, x.n)}`, { stellen: 1, luecke: 'b' })] }); },
    () => { const [b, f] = wahl([[1200, 0.85], [2000, 0.9], [1600, 0.75], [500, 1.3], [800, 1.25]]), w = [b, b * f, b * f * f, b * f ** 3].map((v) => runde(v, 2)), ab = f < 1, art = ab ? 'Abnahme' : 'Zunahme';
      return aw(Z(`Ein Bestand hat nacheinander die Werte ${w.map((v) => zt(v)).join('; ')}.`, 'Entscheide, welche Beschreibung passt.'), `exponentielle ${art} mit q = ${zt(f)}`, [[`lineare ${art} um ${zt(Math.abs(w[1] - w[0]))} je Schritt`, LE], [`exponentielle ${art} mit q = ${zt(runde(Math.abs(1 - f), 2))}`, FO], ['weder linear noch exponentiell', SS]], hWM,
        { nachweis: [{ ...ART('exponentiell', w), nurWerte: true }, RG(`${zt(w[1])} : ${zt(w[0])} = ${zt(f)}`, `${zt(w[2])} : ${zt(w[1])} = ${zt(f)}`)] }); },
    () => { const x = suche(() => ({ b: wahl([120, 250, 480, 750]), f: wahl([1.06, 1.08, 1.12, 0.94, 0.88]), n: wahl([9, 12, 15]) }), (y) => klar(y.b * y.f ** y.n, 1));
      return zr([`Für einen Bestand gilt Bₙ = ${x.b} · ${zt(x.f)}ⁿ.`, `Berechne den Bestand für n = ${x.n}.`], x.b * x.f ** x.n, 1, [[x.b * x.f * x.n, EN], [x.b + (x.f - 1) * x.b * x.n, EL]], hWM, { nachweis: [WERT(`${x.b} · ${pot(x.f, x.n)}`, { stellen: 1 })] }); },
    () => { const [b, f] = wahl([[100, 1.5], [200, 1.5], [80, 1.5], [400, 0.5]]), w4 = b * f ** 4;
      return TR(luecken(heft(`Für einen Bestand gilt Bₙ = ${b} · ${zt(f)}ⁿ.`, 'Lege eine Wertetabelle für n = 0 bis 5 an und zeichne den Graphen in ein Koordinatensystem.', 'Kontrollwert: B₄ = {{a}}'), { a: g(w4, [[b * f * 4, EN], [b + (b * f - b) * 4, EL]], 4) }, H('M', 'Rechne jeden Wert der Tabelle mit der Formel aus. Trage die Punkte ein und verbinde sie zu einer Kurve, nicht zu einer Geraden.', 'Setze n = 0, 1, 2, 3, 4 und 5 in die Formel ein. Wähle die Einteilung der Achse nach dem größten Wert.'), { nachweis: [RG(`${b} · ${pot(f, 4)} = {{a}}`)] })); },
    () => aussagen(['Vergleiche lineares und exponentielles Wachstum.'], [['Bei linearem Wachstum ist die Differenz zweier Nachbarwerte immer gleich.', true], ['Bei exponentiellem Wachstum ist der Quotient zweier Nachbarwerte immer gleich.', true],
      [wahl(['Die Werte 100, 150, 200, 250 wachsen exponentiell.', 'Die Werte 40, 60, 80, 100 wachsen exponentiell.']), false, LE], ['Ein exponentielles Wachstum mit q = 1,01 bleibt immer unter jedem linearen Wachstum.', false, LE]], hWM,
      { nachweis: [RG('150 − 100 = 50', '200 − 150 = 50', '60 − 40 = 20', '80 − 60 = 20'), FREI('Exponentielles Wachstum überholt auf Dauer jedes lineare Wachstum.')] }),
  ]);

  const hWE = H('E', 'Aus zwei Werten bekommst du q: Teile die Werte und ziehe die Wurzel für die Zahl der Schritte dazwischen.');
  S(W2, 'E', [
    () => { const [b2, f] = wahl([[720, 1.2], [450, 1.5], [640, 0.8], [1210, 1.1], [500, 0.9]]), b5 = runde(b2 * f ** 3, 4);
      return TR(zg(Z(`Ein Bestand ändert sich exponentiell. Es ist B₂ = ${zt(b2)} und B₅ = ${zt(b5)}.`, 'Berechne den Faktor q.'), f, [[runde(b5 / b2 / 3, 4), EW], [runde(b5 / b2, 4), SS], [runde(b2 / b5, 4), ER]], hWE, { nachweis: [WERT(`∛(${zt(b5)} : ${zt(b2)})`)] }, 4)); },
    () => { const [b0, f] = wahl([[500, 1.2], [200, 1.5], [1000, 0.8], [1000, 1.1], [2000, 0.9]]), b2 = runde(b0 * f ** 2, 4), b5 = runde(b0 * f ** 5, 4), b8 = b0 * f ** 8;
      return luecken(Z(`Ein Bestand ändert sich exponentiell. Es ist B₂ = ${zt(b2)} und B₅ = ${zt(b5)}.`, 'Berechne den Anfangsbestand B₀ und den Wert B₈.', EINE, 'B₀ = {{a}}', 'B₈ = {{b}}'), { a: r(b0, 1, [[b2 * f * f, ER], [b2 - (b5 - b2) * (2 / 3), EL]]), b: r(b8, 1, [[b5 + (b5 - b2), EL], [b5 * f * 3, EN]]) }, hWE,
        { nachweis: [WERT(`${zt(b2)} : ∛(${zt(b5)} : ${zt(b2)})²`, { stellen: 1, luecke: 'a' }), WERT(`${zt(b5)} · ∛(${zt(b5)} : ${zt(b2)})³`, { stellen: 1, luecke: 'b' })] }); },
    () => { const x = suche(() => { const K = wahl([2000, 4000, 5000, 8000]), d = wahl([120, 200, 300, 400, 500]), p = wahl([3, 4, 5, 6]); let n = null; for (let i = 2; i <= 25 && !n; i++) if (K * q(p) ** i > K + d * i) n = i; return { K, d, p, n }; }, (y) => y.n && y.n >= 4 && Math.abs(y.K * q(y.p) ** y.n - (y.K + y.d * y.n)) > 0.004 * y.K && Math.abs(y.K * q(y.p) ** (y.n - 1) - (y.K + y.d * (y.n - 1))) > 0.004 * y.K && y.d / y.K > y.p / 100);
      const A = (n) => x.K + x.d * n, B = (n) => runde(x.K * q(x.p) ** n, 2);
      return TR(zg(Z(`Zwei Sparpläne beginnen mit ${eu(x.K)}. Bei Plan A kommen jedes Jahr ${eu(x.d)} dazu. Bei Plan B wächst das Guthaben jedes Jahr um ${pz(x.p)}.`, 'Bestimme mit einer Tabelle, nach wie vielen Jahren Plan B zum ersten Mal mehr Guthaben hat als Plan A.'), x.n, [[x.n - 1, TZ], [x.n + 1, TZ], [1, LE]], H('E', 'Stelle für beide Pläne die Formel auf. Rechne die Werte Jahr für Jahr aus und vergleiche.'),
        { einheit: 'Jahre', nachweis: [RG(`${x.K} + ${x.d} · ${x.n - 1} = ${A(x.n - 1)}`, `${x.K} · ${pot(q(x.p), x.n - 1)} ≈ ${zt(B(x.n - 1), 2)}`, `${x.K} + ${x.d} · ${x.n} = ${A(x.n)}`, `${x.K} · ${pot(q(x.p), x.n)} ≈ ${zt(B(x.n), 2)}`), FREIZ('Im Jahr davor liegt Plan A noch vorn, in diesem Jahr Plan B.')] })); },
    () => { const [b, f] = wahl([[800, 0.9], [500, 0.8], [400, 1.2], [1000, 1.1], [200, 1.5]]), b2 = runde(b * f * f, 4), kn = kind(), ff = runde(f * f, 4);
      return urteil(Z(`Ein Bestand ändert sich exponentiell. Es ist B₀ = ${b} und B₂ = ${zt(b2)}. ${kn} rechnet ${zt(b2)} : ${b} = ${zt(ff)} und schreibt: Bₙ = ${b} · ${zt(ff)}ⁿ.`, `Beurteile den Faktor in der Formel von ${kn}.`), `√(${zt(b2)} : ${b})`, ff, f, 4, '', SS, [[runde(ff / 2, 4), EW], [runde(1 + (ff - 1) / 2, 4), EL], [runde(1 / f, 4), ER]], hWE, { name: 'q', taschenrechner: true }); },
    () => { const [b, f, d] = wahl([[200, 1.25, 80], [100, 1.5, 100], [400, 1.2, 120]]); let n = null; for (let i = 1; i <= 6 && !n; i++) if (b * f ** i > b + d * i) n = i;
      return luecken(heft(`Zeichne die Graphen zu Bₙ = ${b} · ${zt(f)}ⁿ und zu Bₙ = ${b} + ${d} · n für n = 0 bis 6 in ein Koordinatensystem.`, 'Lies ab, ab welchem n der exponentielle Graph über dem linearen Graphen liegt.', EINE, `Kontrollwert für den exponentiellen Graphen: B₆ = {{a}}`, 'Der exponentielle Graph liegt höher ab n = {{b}}'), { a: r(b * f ** 6, 1, [[b + d * 6, LE], [b * f * 6, EN]]), b: g(n, [[n - 1, TZ], [n + 1, TZ]]) }, H('E', 'Lege für beide Formeln eine Wertetabelle an. Der lineare Graph ist eine Gerade, der exponentielle eine Kurve.'),
        { nachweis: [WERT(`${b} · ${pot(f, 6)}`, { stellen: 1, luecke: 'a' }), RG(`${b} · ${pot(f, n - 1)} ≈ ${zt(runde(b * f ** (n - 1), 1), 1)}`, `${b} + ${d} · ${n - 1} = ${b + d * (n - 1)}`, `${b} · ${pot(f, n)} ≈ ${zt(runde(b * f ** n, 1), 1)}`, `${b} + ${d} · ${n} = ${b + d * n}`), { art: 'frei', grund: 'Die Stelle n wird an den beiden Wertetabellen abgelesen.', luecken: ['b'] }] }); },
    () => aussagen(['Für einen Bestand gilt Bₙ = B₀ · qⁿ mit q > 1.'], [['Jedes exponentielle Wachstum überholt irgendwann jedes lineare Wachstum.', true], ['Verdoppelt man den Anfangsbestand B₀, dann verdoppelt sich jeder spätere Wert.', true],
      ['Verdoppelt man den Faktor q, dann verdoppelt sich jeder spätere Wert.', false, EN], ['Aus B₀ = 50 und B₂ = 200 folgt q = 4.', false, EW], ['Aus B₀ = 50 und B₂ = 200 folgt q = 2.', true]], hWE,
      { nachweis: [RG('50 · 2² = 200', '50 · 4² = 800')] }),
  ]);
}
