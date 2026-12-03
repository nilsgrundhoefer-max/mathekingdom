// Aufgaben zu 9.8.4 „Wahrscheinlichkeiten schätzen“ (S1, S2) nach ADR 0085. Kein Simulator: Versuchsreihen und Umfragen stehen als
// Tabelle (`daten`) oder Säulendiagramm da. Keine Vierfeldertafel.
// S1: Wahrscheinlichkeiten aus relativen Häufigkeiten schätzen. F: relative Häufigkeit als Bruch ablesen. G: kürzen, Dezimalzahl,
//     Gesetz der großen Zahlen, Spielerfehlschluss. M: Prozent mit Taschenrechner, Vergleich, Erwartungswert als Anzahl. E: gerundet,
//     rückwärts, zusammengefasste Versuchsreihen, begründen.
// S2: Stichprobe hochrechnen und beurteilen. F: Anteil in der Stichprobe ablesen. G: hochrechnen, „falsch herum“ erkennen, Stichprobe
//     beurteilen. M: Prozent, repräsentativ, Vergleich, Heftaufgabe. E: Rückfangmethode, Umfragen beurteilen, Heftaufgabe.

import { S, H, Z, wahl, mische, kind, luecken, tabelle, lk, opt, aw, aussagen, AUFTRAG_AUSSAGEN, L1, L, TR, n2t, daten, saeulen,
  Br, Dz, Rd, Nz, WERT, RG, ANTEIL, RUECK, FREI, urteilT, q, qt, bt, pz, r1,
  HW, SP, SU, HV, SF, SS, RA, GU, PD } from './9-8-gemeinsam.mjs';

const S1 = '9.8.4-S1', S2 = '9.8.4-S2';
// Nachweise nur für dieses Unterkapitel (tools/pruefe-zufall9.mjs):
// - haeufigkeit { name, luecke?, als?, rund? }: Die Lösung ist Anzahl von `name` durch die Summe aller Anzahlen in Tabelle oder Säulendiagramm.
// - gesamt { luecke? }: Die Lösung ist die Summe aller Anzahlen.
// - meiste { spalte, wert? }: Die richtige Antwort ist die Zeile mit dem größten Wert in `spalte` (ihr erster Eintrag oder die Spalte `wert`).
const HK = (name, luecke, o = {}) => ({ art: 'haeufigkeit', name, ...(luecke ? { luecke } : {}), ...o });
const GESAMT = (luecke) => ({ art: 'gesamt', ...(luecke ? { luecke } : {}) });
const MEISTE = (spalte, wert) => ({ art: 'meiste', spalte, ...(wert ? { wert } : {}) });
const tab = (kopf, zeilen) => daten(kopf, zeilen);
const summe = (l) => l.reduce((s, x) => s + x, 0);
// Säulendiagramm mit Anzahlen; Achse bis zum nächsten Vielfachen von schritt.
const saeule = (titel, liste, schritt = 5) => saeulen(titel, 'Anzahl', Math.ceil(Math.max(...liste.map(([, w]) => w)) / schritt) * schritt, schritt, liste);

export function schaetzen9() {
  // ================= S1: Wahrscheinlichkeiten schätzen =================
  const hS1F = H('F', 'Die relative Häufigkeit ist Anzahl durch alle Versuche. Sie ist ein Schätzwert für die Wahrscheinlichkeit.', '15-mal Kopf bei 60 Würfen: 15⁄60 = 1⁄4.', 'Suche die Anzahl in der Tabelle. Teile durch die Zahl aller Versuche.');
  S(S1, 'F', [
    () => { const [k, n] = wahl([[20, 50], [12, 30], [18, 45], [16, 40]]);
      return Br(Z(`Eine Reißzwecke wird ${n}-mal geworfen.`, 'Die Tabelle zeigt das Ergebnis.', 'Schätze die Wahrscheinlichkeit für „Kopf“.', 'Gib einen gekürzten Bruch an.'), q(k, n), [[[k, n - k], GU], [[n - k, n], SF]], hS1F,
        { daten: tab(['Ergebnis', 'Anzahl'], [['Kopf', k], ['Seite', n - k]]), nachweis: [HK('Kopf')] }); },
    () => { const [k, n, z] = wahl([[12, 40, 10], [6, 30, 10], [9, 30, 10], [14, 20, 10]]);
      return luecken(Z(`Ein Kronkorken wird ${n}-mal geworfen.`, `Er liegt ${k}-mal auf dem Rücken.`, 'Ergänze die relative Häufigkeit.', `${bt(k, n)} = {{a}}⁄${z}`), { a: lk((k * z) / n, [[k, SF]]) }, hS1F,
        { daten: tab(['Ergebnis', 'Anzahl'], [['Rücken', k], ['Seite', n - k]]), nachweis: [RG(`${bt(k, n)} = {{a}}⁄${z}`), HK('Rücken', 'a', { nenner: z })] }); },
    () => { const w = wahl([[9, 11, 10, 8, 10, 12], [10, 12, 8, 9, 11, 10], [11, 9, 10, 12, 8, 10]]), sechs = w[5];
      return Br(Z('Ein Würfel wird 60-mal geworfen.', 'Das Diagramm zeigt, wie oft jede Zahl fällt.', 'Bestimme die relative Häufigkeit der 6.', 'Gib einen gekürzten Bruch an.'), q(sechs, 60), [[[sechs, 6], SF], [[1, 6], HW]], hS1F,
        { bild: saeule('60 Würfe', w.map((x, i) => [String(i + 1), x])), nachweis: [HK('6')] }); },
    () => { const namen = mische(['Ali', 'Mia', 'Tom']), ws = mische([20, 50, 200]);
      return aw(Z('Drei Kinder werfen denselben Kronkorken.', 'Wer hat den besten Schätzwert für „Rücken“?'), namen.map((x, i) => opt(x, ws[i] === 200, ws[i] === 200 ? undefined : HW)), hS1F,
        { daten: tab(['Kind', 'Würfe', 'Rücken'], namen.map((x, i) => [x, ws[i], Math.round(ws[i] * 0.4)])), nachweis: [MEISTE('Würfe')] }); },
    () => { const k = kind(), [a, n] = wahl([[4, 10], [7, 10], [3, 10]]);
      return aw(Z('Eine Münze wird 10-mal geworfen.', `Sie zeigt ${a}-mal Kopf.`, `${k} sagt: „Die Wahrscheinlichkeit für Kopf ist genau ${bt(a, n)}.“`, 'Stimmt das?'),
        [opt(`Nein. ${bt(a, n)} ist nur ein Schätzwert.`, true), opt('Ja. Das sagt die Tabelle.', false, HW), opt(`Nein. Sie ist ${bt(a, n - a)}.`, false, GU)], hS1F,
        { daten: tab(['Ergebnis', 'Anzahl'], [['Kopf', a], ['Zahl', n - a]]), nachweis: [FREI('Bei 10 Würfen ist die relative Häufigkeit nur ein Schätzwert; bei einer Münze ist P(Kopf) = 1⁄2.')] }); },
    () => { const farben = mische(['rot', 'blau', 'gelb']), w = mische([25, 50, 25]);
      return aw(Z('Ein Glücksrad wird 100-mal gedreht.', 'Welches Feld ist vermutlich am größten?'), farben.map((f, i) => opt(f, w[i] === 50, w[i] === 50 ? undefined : HW)), hS1F,
        { daten: tab(['Feld', 'Anzahl'], farben.map((f, i) => [f, w[i]])), nachweis: [MEISTE('Anzahl')] }); },
  ]);

  const hS1G = H('G', 'Je mehr Versuche, desto besser schätzt die relative Häufigkeit die Wahrscheinlichkeit. Das ist das Gesetz der großen Zahlen.', '120-mal Seite bei 300 Würfen: 120⁄300 = 2⁄5 = 0,4.', 'Teile die Anzahl durch alle Versuche. Kürze danach.');
  S(S1, 'G', [
    () => { const [a, b, c] = wahl([[80, 70, 50], [90, 60, 50], [60, 100, 40], [50, 120, 30]]);
      return Br(Z('Ein Legostein wird 200-mal geworfen.', 'Er kann auf drei Arten landen.', 'Schätze die Wahrscheinlichkeit für „Seite“.', 'Kürze vollständig.'), q(b, 200), [[q(b, a + c), GU], [q(a, 200), SF]], hS1G,
        { daten: tab(['Lage', 'Anzahl'], [['Noppen oben', a], ['Seite', b], ['Noppen unten', c]]), nachweis: [HK('Seite')] }); },
    () => { const [a, b, c] = wahl([[20, 15, 15], [10, 25, 15], [30, 5, 15], [15, 20, 15]]);
      return tabelle(Z('Ein Kreisel wird 50-mal gedreht.', 'Ergänze die relativen Häufigkeiten als Dezimalzahl.'), ['Feld', 'Anzahl', 'relative Häufigkeit'], [['A', a, L('a')], ['B', b, L('b')], ['C', c, L('c')]],
        { a: lk(L1(a / 50), [[a, RA]]), b: lk(L1(b / 50), [[b, RA]]), c: lk(L1(c / 50), [[c, RA]]) }, hS1G,
        { daten: tab(['Feld', 'Anzahl'], [['A', a], ['B', b], ['C', c]]), nachweis: [HK('A', 'a', { als: 'dezimal' }), HK('B', 'b', { als: 'dezimal' }), HK('C', 'c', { als: 'dezimal' })] }); },
    () => { const lang = wahl(['0,17', '0,16']), kurz = mische(['0,3', '0,1']);
      return aw(Z('Ein Würfel wird oft geworfen.', 'Die Tabelle zeigt die relative Häufigkeit der 6.', 'Welcher Wert ist der beste Schätzwert für P(6)?'), [opt(lang, true), opt(kurz[0], false, HW), opt(kurz[1], false, HW)], hS1G,
        { daten: tab(['Würfe', 'relative Häufigkeit der 6'], [['10', kurz[0]], ['100', kurz[1]], ['1000', lang]]), nachweis: [MEISTE('Würfe', 'relative Häufigkeit der 6')] }); },
    () => { const w = wahl([[18, 30, 24, 48], [24, 36, 30, 30], [30, 24, 36, 30]]), n = summe(w);
      return Br(Z(`Ein Glücksrad wird ${n}-mal gedreht.`, 'Schätze die Wahrscheinlichkeit für Grün.', 'Kürze vollständig.'), q(w[3], n), [[q(w[3], n - w[3]), GU], [[1, 4], HW]], hS1G,
        { bild: saeule(`${n} Drehungen`, [['Rot', w[0]], ['Blau', w[1]], ['Gelb', w[2]], ['Grün', w[3]]], 10), nachweis: [HK('Grün')] }); },
    () => { const k = kind(), m = wahl([4, 5, 6]);
      return aw(Z(`Eine Münze zeigt ${m}-mal hintereinander Zahl.`, `${k} sagt: „Jetzt kommt sicher Kopf.“`, 'Beurteile die Aussage.'),
        [opt('Stimmt nicht. P(Kopf) bleibt 1⁄2.', true), opt('Stimmt. Kopf ist jetzt dran.', false, SP), opt(`Stimmt nicht. Jetzt kommt sicher wieder Zahl.`, false, SP)], hS1G,
        { daten: tab(['Wurf', ...Array.from({ length: m }, (_, i) => String(i + 1))], [['Ergebnis', ...Array(m).fill('Zahl')]]), nachweis: [FREI('Die Münze hat kein Gedächtnis: Jeder Wurf ist unabhängig.')] }); },
    () => { const [a, n, b, m] = wahl([[30, 50, 130, 250], [12, 20, 108, 180], [21, 30, 119, 170]]), [k1, k2] = mische(['Mia', 'Tom']);
      return Br(Z(`${k1} und ${k2} werfen denselben Kronkorken.`, 'Fasse beide Versuchsreihen zusammen.', 'Schätze damit die Wahrscheinlichkeit für „Rücken“.', 'Kürze vollständig.'), q(a + b, n + m), [[q(a, n), HW], [q(b, m), SF], [q(a * m + b * n, 2 * n * m), SF]], hS1G,
        { daten: tab(['Kind', 'Würfe', 'Rücken'], [[k1, n, a], [k2, m, b]]), nachweis: [WERT(`(${a} + ${b}) : (${n} + ${m})`)] }); },
  ]);

  const hS1M = H('M', 'Relative Häufigkeit = Anzahl : Anzahl aller Versuche. Bei vielen Versuchen ist sie ein guter Schätzwert für die Wahrscheinlichkeit.', 'Erwartete Anzahl = geschätzte Wahrscheinlichkeit · Anzahl der Versuche.');
  S(S1, 'M', [
    () => { const [k, n] = wahl([[105, 250], [132, 400], [87, 300], [171, 450]]);
      return Dz(Z(`Eine Reißzwecke wird ${n}-mal geworfen.`, `Sie landet ${k}-mal auf dem Kopf.`, 'Schätze P(Kopf) in Prozent.'), pz(k / n), [[k / n, PD], [pz(k / (n - k)), GU]], hS1M,
        { daten: tab(['Ergebnis', 'Anzahl'], [['Kopf', k], ['Seite', n - k]]), nachweis: [HK('Kopf', null, { als: 'prozent' })] }, '%'); },
    () => { const [a, b] = mische([130, 98]), n = 600, gez = a === 130 ? 'A' : 'B';
      return aw(Z('Zwei Würfel A und B werden je 600-mal geworfen.', 'Die Tabelle zeigt, wie oft die 6 fällt.', 'Welcher Würfel ist vermutlich gezinkt?'),
        [opt(`Würfel ${gez}: Die 6 fällt deutlich öfter als 100-mal.`, true), opt(`Würfel ${gez === 'A' ? 'B' : 'A'}: Die 6 fällt weniger als 100-mal.`, false, HW), opt('Beide: Keiner zeigt genau 100-mal die 6.', false, HW), opt('Keiner: 600 Würfe sagen nichts.', false, SU)], hS1M,
        { daten: tab(['Würfel', 'Würfe', 'Sechsen'], [['A', n, a], ['B', n, b]]), nachweis: [FREI('Erwartet sind 600 · 1⁄6 = 100 Sechsen; 130 liegt deutlich darüber, 98 ist eine normale Abweichung.')] }); },
    () => { const liste = [['Je mehr Würfe, desto verlässlicher ist der Schätzwert.', true], ['Eine relative Häufigkeit von 0,2 heißt: 20 % der Versuche.', true], ['Nach 1000 Würfen ist die relative Häufigkeit genau die Wahrscheinlichkeit.', false, HW], ['Nach drei Nieten kommt bestimmt ein Gewinn.', false, SP]];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS1M, { nachweis: [RG('0,2 = 20 %')] }); },
    () => { const w = wahl([[48, 51, 45, 54, 42, 60], [50, 46, 54, 48, 57, 45], [45, 55, 50, 47, 53, 50]]), n = summe(w), k = wahl([1, 6]);
      return Dz(Z(`Ein Würfel wird ${n}-mal geworfen.`, `Bestimme die relative Häufigkeit der ${k} als Dezimalzahl.`), w[k - 1] / n, [[w[k - 1] / 100, PD], [1 / 6, HW]], hS1M,
        { bild: saeule(`${n} Würfe`, w.map((x, i) => [String(i + 1), x]), 10), nachweis: [HK(String(k), null, { als: 'dezimal' })] }); },
    () => { const [p, n] = wahl([[0.4, 500], [0.35, 200], [0.15, 600], [0.45, 300]]);
      return Nz(Z(`Für einen Kronkorken schätzt man P(Rücken) = ${n2t(p)}.`, `Er wird ${n}-mal geworfen.`, 'Wie oft landet er ungefähr auf dem Rücken?'), Math.round(p * n), [[Math.round(n / p), HV], [Math.round(n * (1 - p)), SF]], hS1M,
        { nachweis: [WERT(`${n2t(p)} · ${n}`)] }); },
    () => { const [k1, k2] = mische(['Lea', 'Tim']), [a, n, b, m] = wahl([[8, 20, 260, 500], [7, 20, 245, 500], [13, 20, 255, 500]]);
      return aw(Z(`${k1} wirft eine Münze ${n}-mal und erhält ${a}-mal Kopf.`, `${k2} wirft dieselbe Münze ${m}-mal und erhält ${b}-mal Kopf.`, `${k1} sagt: „Die Münze zeigt mit ${pz(a / n)} % Kopf.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht sicher. ${n} Würfe sind wenige. ${k2}s ${m} Würfe ergeben ${n2t(pz(b / m))} %.`, true), opt(`Stimmt. ${pz(a / n)} % ist genau gerechnet.`, false, HW), opt(`Stimmt nicht. Es sind ${a} %.`, false, RA), opt(`Stimmt nicht. Nach ${n} Würfen muss es genau 50 % sein.`, false, HW)], hS1M,
        { daten: tab(['Kind', 'Würfe', 'Kopf'], [[k1, n, a], [k2, m, b]]), nachweis: [WERT(`${b} : ${m}`, null, { als: 'prozent', option: true })] }); },
  ]);

  const hS1E = H('E', 'Bei langen Versuchsreihen nähert sich die relative Häufigkeit der Wahrscheinlichkeit. Kurze Reihen streuen stark.');
  S(S1, 'E', [
    () => { const [k, n] = wahl([[37, 230], [53, 340], [29, 170], [61, 380]]);
      return Rd(Z(`Ein Kegel wird ${n}-mal geworfen.`, `Er bleibt ${k}-mal auf der Spitze stehen.`, 'Schätze P(Spitze) in Prozent.', 'Runde auf eine Stelle nach dem Komma.'), pz(k / n), [[pz(k / (n - k)), GU], [k / n, PD]], hS1E,
        { daten: tab(['Lage', 'Anzahl'], [['Spitze', k], ['Seite', n - k]]), nachweis: [HK('Spitze', null, { als: 'prozent', rund: 1 })] }, '%'); },
    () => { const [p, n] = wahl([[0.35, 240], [0.15, 360], [0.45, 180], [0.24, 250]]);
      return Nz(Z(`Ein Glücksrad wird ${n}-mal gedreht.`, `Rot hat die relative Häufigkeit ${n2t(p)}.`, 'Wie oft kam Rot?'), Math.round(p * n), [[Math.round(n / p), HV], [Math.round(pz(p)), RA], [n - Math.round(p * n), SF]], hS1E,
        { nachweis: [WERT(`${n2t(p)} · ${n}`)] }); },
    () => { const g = wahl([[[12, 50], [70, 200], [33, 150]], [[9, 40], [58, 250], [41, 160]], [[15, 60], [44, 180], [51, 210]]]), k = summe(g.map(([a]) => a)), n = summe(g.map(([, b]) => b));
      return Rd(Z('Drei Gruppen werfen dieselbe Reißzwecke.', 'Fasse alle Würfe zusammen.', 'Schätze P(Kopf) in Prozent.', 'Runde auf eine Stelle nach dem Komma.'), pz(k / n), [[pz(summe(g.map(([a, b]) => a / b)) / 3), SF], [pz(g[0][0] / g[0][1]), HW]], hS1E,
        { daten: tab(['Gruppe', 'Würfe', 'Kopf'], g.map(([a, b], i) => [String(i + 1), b, a])), nachweis: [WERT(`(${g.map(([a]) => a).join(' + ')}) : (${g.map(([, b]) => b).join(' + ')})`, null, { als: 'prozent', rund: 1 })] }, '%'); },
    () => { const liste = [['Nach fünfmal Rot ist Blau beim Glücksrad nicht wahrscheinlicher.', true], ['Bei 20 Würfen kann die relative Häufigkeit weit von der Wahrscheinlichkeit abweichen.', true],
      ['Bei 6000 Würfen fällt die 6 genau 1000-mal.', false, HW], ['Was lange nicht kam, kommt jetzt eher.', false, SP], ['Eine relative Häufigkeit von 0 heißt: Das Ereignis ist unmöglich.', false, HW]];
      return aussagen(AUFTRAG_AUSSAGEN(liste), liste, hS1E, { nachweis: [RG('6000 · 1⁄6 = 1000')] }); },
    () => { const [k, n] = wahl([[18, 60], [12, 40], [27, 90], [21, 70]]), x = n2t(k / 100), r = n2t(k / n);
      return urteilT(Z(`Bei ${n} Würfen landet ein Kronkorken ${k}-mal auf dem Rücken.`, `${kind()} rechnet: relative Häufigkeit = ${k} : ${n} = ${x}`, 'Beurteile die Rechnung.'), x, r, `${k} : ${n}`, PD, [[n2t(n / k), GU], [n2t(pz(k / n)), PD]], hS1E); },
    () => { const [s, n] = wahl([[260, 1200], [245, 1200], [290, 1500]]), e = n / 6;
      return aw(Z(`Ein Würfel zeigt bei ${n} Würfen ${s}-mal die 6.`, 'Ist der Würfel vermutlich fair?'),
        [opt(`Eher nicht: Erwartet sind etwa ${e} Sechsen, ${s} ist deutlich mehr.`, true), opt(`Ja: Die 6 kommt oft vor, das ist bei jedem Würfel so.`, false, HW), opt(`Ja: Fair heißt, die 6 kommt mindestens ${e}-mal.`, false, SF), opt('Das kann man nie sagen, auch nicht nach vielen Würfen.', false, SU), opt(`Nein: Fair wäre genau ${e}-mal.`, false, HW)], hS1E,
        { daten: tab(['Würfe', 'Sechsen'], [[n, s]]), nachweis: [RG(`${n} · 1⁄6 = ${e}`), FREI('Eine Abweichung von über 20 % bei so vielen Würfen spricht gegen einen fairen Würfel.')] }); },
  ]);

  // ================= S2: Stichprobe hochrechnen =================
  const hS2F = H('F', 'Eine Stichprobe ist ein Teil einer Gruppe. Der Anteil ist Anzahl durch alle Befragten.', '6 von 30 Kindern: 6⁄30 = 1⁄5.', 'Zähle alle Befragten. Teile dann.');
  S(S2, 'F', [
    () => { const [a, b, c] = wahl([[10, 8, 7], [12, 6, 7], [5, 15, 5], [9, 10, 6]]), n = a + b + c;
      return Br(Z(`In einer Stichprobe werden ${n} Kinder befragt.`, 'Welchen Anteil hat „Bus“?', 'Gib einen gekürzten Bruch an.'), q(a, n), [[q(a, n - a), GU], [q(b, n), SF]], hS2F,
        { daten: tab(['Schulweg', 'Anzahl'], [['Bus', a], ['Rad', b], ['zu Fuß', c]]), nachweis: [HK('Bus')] }); },
    () => { const w = wahl([[8, 4, 8], [6, 9, 5], [10, 4, 6], [7, 5, 8]]);
      return Nz(Z('Kinder wurden nach ihrer Pause gefragt.', 'Wie viele Kinder wurden befragt?'), summe(w), [[Math.max(...w), SF], [w.length, SS]], hS2F,
        { bild: saeule('Was machst du in der Pause?', [['Fußball', w[0]], ['Lesen', w[1]], ['Spiele', w[2]]], 2), nachweis: [GESAMT()] }); },
    () => { const w = wahl([[8, 4, 8], [6, 9, 5], [10, 4, 6], [12, 4, 4]]), n = summe(w);
      return Br(Z(`In einer Stichprobe wurden ${n} Kinder befragt.`, 'Welcher Anteil spielt Fußball?', 'Gib einen gekürzten Bruch an.'), q(w[0], n), [[q(w[0], n - w[0]), GU], [q(w[1], n), SF]], hS2F,
        { bild: saeule('Was machst du in der Pause?', [['Fußball', w[0]], ['Lesen', w[1]], ['Spiele', w[2]]], 2), nachweis: [HK('Fußball')] }); },
    () => aw(Z('Eine Schule hat 600 Kinder.', 'Nur 40 Kinder werden befragt.', 'Wie nennt man diese 40 Kinder?'), [opt('eine Stichprobe', true), opt('die ganze Schule', false, SU), opt('ein Gegenereignis', false, SF)], hS2F,
      { daten: tab(['Kinder an der Schule', 'befragt'], [['600', '40']]), nachweis: [FREI('Ein Teil der Gruppe, der befragt wird, heißt Stichprobe.')] }),
    () => { const [k, n, g] = wahl([[3, 10, 100], [2, 10, 200], [4, 10, 300], [3, 20, 200]]), f = g / n;
      return luecken(Z(`${n} Kinder werden befragt.`, `${k} davon essen in der Mensa.`, `Die Schule hat ${g} Kinder.`, `${g} ist ${f}-mal so viel wie ${n}.`, `Also essen etwa ${k} · ${f} = {{a}} Kinder in der Mensa.`), { a: lk(k * f, [[k + f, SF], [g - k, SF]]) }, hS2F,
        { daten: tab(['Mensa', 'Anzahl'], [['ja', k], ['nein', n - k]]), nachweis: [RG(`${k} · ${f} = {{a}}`), ANTEIL(k, n, g, 'a')] }); },
    () => { const [k, n] = wahl([[2, 50], [3, 60], [4, 40], [5, 100]]);
      return Br(Z(`Eine Firma prüft ${n} Glühbirnen.`, `${k} Glühbirnen sind kaputt.`, 'Welcher Anteil ist kaputt?', 'Gib einen gekürzten Bruch an.'), q(k, n), [[q(k, n - k), GU], [q(n - k, n), SF]], hS2F,
        { daten: tab(['Glühbirne', 'Anzahl'], [['kaputt', k], ['gut', n - k]]), nachweis: [HK('kaputt')] }); },
  ]);

  const hS2G = H('G', 'Hochrechnen: Der Anteil in der Stichprobe gilt ungefähr für die ganze Gruppe.', '6 von 30 Kindern. Schule mit 900 Kindern: 900 : 30 · 6 = 180.', 'Bestimme zuerst den Anteil. Nimm ihn dann von der ganzen Gruppe.');
  S(S2, 'G', [
    () => { const [k, n, g] = wahl([[12, 40, 600], [9, 30, 450], [15, 50, 800], [8, 40, 700]]);
      return Nz(Z(`${n} Kinder einer Schule werden befragt.`, `${k} fahren mit dem Rad.`, `Die Schule hat ${g} Kinder.`, 'Rechne hoch: Wie viele fahren etwa mit dem Rad?'), (k * g) / n, [[Math.round((n * g) / k), HV], [k, SS], [g - (k * g) / n, SF]], hS2G,
        { daten: tab(['Schulweg', 'Anzahl'], [['Rad', k], ['anders', n - k]]), nachweis: [ANTEIL(k, n, g)] }); },
    () => { const [k, n] = wahl([[48, 120], [36, 90], [45, 75], [56, 140]]);
      return Br(Z(`In einer Umfrage antworten ${n} Jugendliche.`, `${k} lesen jeden Tag.`, 'Bestimme den Anteil.', 'Kürze vollständig.'), q(k, n), [[q(k, n - k), GU], [q(n - k, n), SF]], hS2G,
        { daten: tab(['Antwort', 'Anzahl'], [['liest täglich', k], ['liest nicht täglich', n - k]]), nachweis: [HK('liest täglich')] }); },
    () => { const [k, n, g] = wahl([[12, 40, 600], [9, 30, 450], [6, 20, 500]]), falsch = Math.round((g * n) / k), richtig = (k * g) / n;
      return urteilT(Z(`${k} von ${n} befragten Kindern fahren Rad.`, `Die Schule hat ${g} Kinder.`, `${kind()} rechnet: ${g} · ${n} : ${k} = ${falsch}`, 'Beurteile die Rechnung.'), String(falsch), String(richtig), `${g} · ${k} : ${n}`, HV, [[String(k), SS]], hS2G); },
    () => { const [k, n, g] = wahl([[3, 50, 500], [2, 40, 800], [4, 50, 1000], [5, 100, 1200]]), f = g / n;
      return luecken(Z(`${k} von ${n} geprüften Äpfeln sind faul.`, `Die Lieferung hat ${g} Äpfel.`, `${g} : ${n} = {{a}}`, `${k} · {{b}} = {{c}} faule Äpfel`), { a: f, b: f, c: lk(k * f, [[k + f, SF]]) }, hS2G,
        { nachweis: [RG(`${g} : ${n} = {{a}}`, `${k} · {{b}} = {{c}}`), ANTEIL(k, n, g, 'c')] }); },
    () => aw(Z('Ben will wissen, wie Kinder seiner Schule zur Schule kommen.', 'Welche Stichprobe passt am besten?'),
      [opt('20 zufällig gewählte Kinder aus allen Klassen', true), opt('20 Kinder an der Bushaltestelle', false, SU), opt('die 20 Kinder im Radfahrclub', false, SU)], hS2G,
      { nachweis: [FREI('Eine Stichprobe soll die ganze Gruppe gut abbilden.')] }),
    () => { const k = kind(), [a, n] = wahl([[4, 5], [3, 4], [5, 6]]);
      return aw(Z(`${k} befragt ${n} Freunde.`, `${a} davon mögen Mathe.`, `${k} sagt: „${pz(a / n)} % aller Kinder mögen Mathe.“`, 'Beurteile die Aussage.'),
        [opt('Stimmt so nicht. Die Stichprobe ist zu klein und nur aus Freunden.', true), opt('Stimmt. Die Rechnung ist richtig.', false, SU), opt(`Stimmt nicht. Es sind ${a} %.`, false, RA)], hS2G,
        { daten: tab(['mag Mathe', 'Anzahl'], [['ja', a], ['nein', n - a]]), nachweis: [RG(`${a} : ${n} = ${n2t(a / n)}`), FREI('Fünf Freunde sind keine passende Stichprobe für alle Kinder.')] }); },
  ]);

  const hS2M = H('M', 'Anteil in der Stichprobe = Anzahl : Stichprobengröße. Hochrechnen: Anteil · Größe der ganzen Gruppe. Das gilt nur bei einer repräsentativen Stichprobe.', 'Prüfe, ob alle Teile der Gruppe in der Stichprobe vorkommen.');
  S(S2, 'M', [
    () => { const [k, n] = wahl([[92, 400], [138, 600], [57, 250], [171, 900]]);
      return Dz(Z(`Bei einer Umfrage antworten ${n} Personen.`, `${k} davon treiben täglich Sport.`, 'Gib den Anteil in Prozent an.'), pz(k / n), [[k / n, PD], [pz(k / (n - k)), GU]], hS2M,
        { daten: tab(['Antwort', 'Anzahl'], [['täglich Sport', k], ['nicht täglich', n - k]]), nachweis: [HK('täglich Sport', null, { als: 'prozent' })] }, '%'); },
    () => { const [p, g] = wahl([[35, 24000], [28, 15000], [42, 8500], [15, 36000]]);
      return Nz(Z(`In einer repräsentativen Umfrage nutzen ${p} % der Jugendlichen täglich ein Tablet.`, `In der Stadt leben ${g} Jugendliche.`, 'Rechne hoch: Wie viele nutzen etwa täglich ein Tablet?'), (p * g) / 100, [[Math.round(g / p * 100), HV], [g - (p * g) / 100, SF], [p * g, PD]], hS2M,
        { nachweis: [WERT(`${p} % · ${g}`)] }); },
    () => aw(Z('Ein Verein will wissen, wie oft Jugendliche der Stadt Sport treiben.', 'Welche Befragung ist am ehesten repräsentativ?'),
      [opt('Zufällig gewählte Jugendliche aus allen Schulen der Stadt', true), opt('Alle Mitglieder des Sportvereins', false, SU), opt('Besucher im Fitnessstudio', false, SU), opt('Wer auf der Vereinsseite im Internet antwortet', false, SU)], hS2M,
      { nachweis: [FREI('Repräsentativ: Die Stichprobe bildet die ganze Gruppe ab und ist zufällig gewählt.')] }),
    () => { const [k, n] = wahl([[5, 200], [6, 400], [9, 300], [7, 250]]);
      return Dz(Z(`Eine Firma prüft ${n} Schrauben.`, `${k} sind fehlerhaft.`, 'Gib den Anteil fehlerhafter Schrauben in Prozent an.'), pz(k / n), [[k / n, PD], [k, RA]], hS2M,
        { daten: tab(['Schraube', 'Anzahl'], [['fehlerhaft', k], ['in Ordnung', n - k]]), nachweis: [HK('fehlerhaft', null, { als: 'prozent' })] }, '%'); },
    () => { const [[a, n], [b, m]] = mische(wahl([[[12, 30], [15, 40]], [[18, 40], [21, 50]], [[9, 20], [13, 30]]])), [x, y] = [pz(a / n), pz(b / m)], gross = x > y ? 'A' : 'B';
      const pA = n2t(r1(x)), pB = n2t(r1(y));
      return aw(Z('Zwei Klassen werden befragt, wer ein Haustier hat.', 'In welcher Klasse ist der Anteil größer?'),
        [opt(`Klasse ${gross}: ${gross === 'A' ? pA : pB} % gegen ${gross === 'A' ? pB : pA} %`, true), opt(`Klasse ${gross === 'A' ? 'B' : 'A'}: Dort haben mehr Kinder ein Haustier.`, false, RA),
          opt(`Klasse ${gross === 'A' ? 'B' : 'A'}: Dort wurden mehr Kinder befragt.`, false, SU), opt('Beide gleich: Man kann die Klassen nicht vergleichen.', false, SU)], hS2M,
        { daten: tab(['Klasse', 'befragt', 'Haustier'], [['A', n, a], ['B', m, b]]), nachweis: [WERT(gross === 'A' ? `${a} : ${n}` : `${b} : ${m}`, null, { als: 'prozent', rund: 1, option: true })] }); },
    () => { const [k, n, g] = wahl([[18, 60, 840], [21, 70, 910], [24, 80, 1120]]);
      return luecken(Z(`Im Heft: ${k} von ${n} zufällig befragten Kindern kommen mit dem Bus.`, 'Die Kinder kommen aus allen Klassen.', `Rechne für die ganze Schule mit ${g} Kindern hoch.`, 'Schreibe einen Antwortsatz und beurteile die Stichprobe.', 'Kontrollwert: etwa {{a}} Kinder fahren Bus.'), { a: lk((k * g) / n, [[Math.round((n * g) / k), HV], [k, SS]]) }, hS2M,
        { nachweis: [ANTEIL(k, n, g, 'a')] }); },
  ]);

  const hS2E = H('E', 'Rückfangmethode: Der Anteil markierter Tiere im zweiten Fang entspricht dem Anteil im ganzen Teich. Also N ≈ markiert · Fang : markiert im Fang.');
  S(S2, 'E', [
    () => { const [k, n] = wahl([[37, 230], [53, 340], [29, 170], [61, 380]]);
      return Rd(Z(`Bei einer Umfrage antworten ${n} Personen.`, `${k} davon haben kein Smartphone.`, 'Gib den Anteil in Prozent an.', 'Runde auf eine Stelle nach dem Komma.'), pz(k / n), [[pz(k / (n - k)), GU], [k / n, PD]], hS2E,
        { daten: tab(['Antwort', 'Anzahl'], [['kein Smartphone', k], ['Smartphone', n - k]]), nachweis: [HK('kein Smartphone', null, { als: 'prozent', rund: 1 })] }, '%'); },
    () => { const [m, f, d] = wahl([[60, 50, 6], [40, 30, 4], [80, 45, 9], [50, 60, 5]]);
      return Nz(Z(`In einem Burgteich werden ${m} Fische gefangen, markiert und wieder freigelassen.`, `Später fängt man ${f} Fische, ${d} davon sind markiert.`, 'Schätze die Anzahl der Fische im Teich.'), (m * f) / d, [[m + f, SF], [m * f, SS], [Math.round((f * d) / m) || null, HV]], hS2E,
        { nachweis: [RUECK(m, f, d)] }); },
    () => aw(Z('Eine Spieleseite fragt im Internet: „Wie viele Stunden spielst du pro Tag?“', 'Das Ergebnis: Jugendliche spielen im Schnitt 4 Stunden.', 'Beurteile die Umfrage.'),
      [opt('Nicht repräsentativ: Auf einer Spieleseite antworten vor allem Vielspieler.', true), opt('Repräsentativ: Es haben sicher sehr viele geantwortet.', false, SU), opt('Repräsentativ: Im Internet sind alle Jugendlichen.', false, SU),
        opt('Nicht repräsentativ: Eine Umfrage im Internet ist immer falsch.', false, SF), opt('Repräsentativ: Der Schnitt ist genau gerechnet.', false, SU)], hS2E,
      { nachweis: [FREI('Wer antwortet, wählt sich selbst aus; die Stichprobe ist verzerrt.')] }),
    () => { const [m, f, d] = wahl([[60, 50, 6], [40, 30, 4], [50, 60, 5]]), falsch = n2t((d * f) / m), richtig = String((m * f) / d);
      return urteilT(Z(`${m} Fische wurden markiert.`, `Im zweiten Fang sind ${d} von ${f} Fischen markiert.`, `${kind()} rechnet: ${d} · ${f} : ${m} = ${falsch} Fische im Teich.`, 'Beurteile die Rechnung.'), falsch, richtig, `${m} · ${f} : ${d}`, HV, [[String(m + f), SF], [String(m * f), SS]], hS2E); },
    () => { const [k, n, g] = wahl([[90, 250, 7500], [72, 240, 6000], [56, 160, 4800]]);
      return Nz(Z(`${k} von ${n} befragten Schülerinnen und Schülern fahren mit dem Rad.`, `Die Stichprobe ist repräsentativ für die ${g} Schülerinnen und Schüler der Stadt.`, 'Wie viele fahren in der Stadt etwa mit dem Rad?'), (k * g) / n, [[Math.round((n * g) / k), HV], [g - (k * g) / n, SF], [k, SS]], hS2E,
        { nachweis: [ANTEIL(k, n, g)] }); },
    () => { const [m, f, d] = wahl([[120, 80, 12], [90, 75, 9], [150, 60, 10]]);
      return luecken(Z(`Im Heft: In einem Wald werden ${m} Käfer markiert und freigelassen.`, `Eine Woche später fängt man ${f} Käfer, ${d} davon sind markiert.`, 'Schätze die Anzahl der Käfer mit der Rückfangmethode.', 'Nenne zwei Bedingungen, damit die Schätzung gut ist.', 'Kontrollwert: etwa {{a}} Käfer'),
        { a: lk((m * f) / d, [[m + f, SF], [Math.round((d * f) / m), HV]]) }, hS2E, { nachweis: [RUECK(m, f, d, 'a')] }); },
  ]);
}
