// Aufgaben zu 7.7.1 „Prozente“ (Lernziele P1, P2) nach ADR 0015 und ADR 0065.
// P1: Anteile als Bruch, Dezimalzahl und in Prozent angeben und umwandeln. P2: das Ganze, den Teil und die Prozente in einer Situation erkennen.
// F: 10 %, 25 %, 50 %, 75 % am Hunderterfeld und am Prozentband, die Wörter „das Ganze“, „der Teil“, „die Prozente“.
// G: Nenner 5, 10, 20, 25 und 50, die Fachwörter Grundwert, Prozentwert und Prozentsatz. M: Achtel und Tausendstel, über 100 %.
// E: gerundete Prozentsätze (Drittel, Sechstel), rückwärts und verschachtelte Grundwerte.

import { wahl, mische, zz, Z, opt, auswahl, kind, sechs, H, FREI, E, t, lo, fl, zahl, luecken, URTEIL, S, hundert, zuordnen, ordnen, bruchEingabe,
  PZ, pt, dez, br, kurzBruch, wVon, kx, V, fk, prozentZahlen, bandDaten, bandBild, UMW, PAARE, ORDNUNG, K_ALLE, K_STUECK, K_MASS } from './7-7-prozent.mjs';

const P1 = '7.7.1-P1', P2 = '7.7.1-P2';
const FELD = (prozent) => ({ art: 'feld', prozent });
const RUND = (rechnung, stellen, wert) => ({ art: 'runden', rechnung, stellen, wert });
// Rollen in einer Situation: Grundwert g, Prozentsatz p, Prozentwert w. gesucht: welche Rolle die Lösung nennt. frage: Die Antwort ist das Wort.
const ROLLE = (z, gesucht, extra = {}) => ({ art: 'rolle', g: t(z.G), p: pt(z.p), w: t(z.W), gesucht, ...extra });
const MERK = { kopf: ['Bruch', 'Dezimalzahl', 'Prozent'], zeilen: [['1⁄100', '0,01', '1 %']] };
const tabelle = (text, zeilen, werte, hilfen, extra) => ({ format: 'tabelle', text, tabelle: { kopf: ['Bruch', 'Dezimalzahl', 'in Prozent'], zeilen }, luecken: Object.fromEntries(Object.entries(werte).map(([n, [v, f]]) => [n, { loesung: v, typischeFehler: f ?? [] }])), hilfen, ...extra });
const dzLo = (p) => { const s = dez(p); return /^\d+$/.test(s) ? Number(s) : s; };
const NAMEN = { F: ['das Ganze', 'der Teil', 'die Prozente'], G: ['der Grundwert', 'der Prozentwert', 'der Prozentsatz'] };
const wort = (n, i) => (n === 'F' ? NAMEN.F : NAMEN.G)[i];

export function prozente7() {
  // ================= P1: Bruch, Dezimalzahl, Prozent =================
  const hF = H('F', 'Das Hunderterfeld hat 100 Felder. Ein Feld ist 1 %.', '30 von 100 Feldern sind 30 %.', 'Zähle die gefärbten Felder. So viel Prozent sind es.');
  const BR_F = { 10: '1⁄10', 25: '1⁄4', 50: '1⁄2', 75: '3⁄4' };
  sechs(P1, 'F', [
    () => { const k = wahl([10, 25, 50, 75]); return zahl('Gib an, wie viel Prozent gefärbt sind.', E(k), '%', [[E(100 - k), 'bruch-teil-zu-rest']], hF, { bild: hundert(k), nachweis: [FELD(k)] }); },
    () => { const k = wahl([25, 50, 75, 10]), andere = mische(Object.keys(BR_F).map(Number).filter((x) => x !== k)).slice(0, 2);
      return auswahl(Z('Kreuze den Bruch zum gefärbten Teil an.'), [opt(BR_F[k], true), ...andere.map((x) => opt(BR_F[x], false, x === 100 - k ? 'bruch-teil-zu-rest' : undefined))],
        H('F', 'Prüfe, ob die Hälfte, ein Viertel oder drei Viertel gefärbt sind.', 'Die Hälfte von 100 Feldern sind 50 Felder.', 'Zähle die gefärbten Felder und vergleiche mit 25, 50 und 75.'), { bild: hundert(k), nachweis: [FELD(k), UMW(BR_F[k], null, PZ(k), { als: 'bruch' })] }); },
    () => { const [vor, k] = mische([10, 25, 50, 75]);
      return tabelle(Z('Ergänze die Tabelle.'), [[BR_F[vor], dez(vor), String(vor)], [BR_F[k], dez(k), { luecke: 'a' }]], { a: [k, fl(E(k), [[E(Number(BR_F[k].split('⁄')[1])), 'prozent-als-zaehler'], [E(k) / 10, 'prozent-dezimal-stelle']])] },
        H('F', 'Prozent heißt Hundertstel.', '0,30 sind 30 Hundertstel, also 30 %.', 'Lies die Dezimalzahl als Hundertstel.'), { nachweis: [UMW(BR_F[k], dez(k), PZ(k), { luecke: 'a', als: 'prozent', bild: true })] }); },
    () => { const ks = mische([10, 25, 50, 75]).slice(0, 3);
      return zuordnen(Z('Ordne jedem Bruch die passenden Prozent zu.'), ks.map((k) => [BR_F[k], PZ(k)]), H('F', 'Die Hälfte sind 50 %.', 'Ein Zehntel von 100 % sind 10 %.', 'Ein Viertel ist die Hälfte von der Hälfte.'), { daten: MERK, nachweis: [PAARE] }); },
    () => { const k = wahl([25, 50, 75, 10]), [, n] = BR_F[k].split('⁄'), kn = kind();
      return auswahl(Z(`${kn} sagt: „${BR_F[k]} sind ${n} %.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${BR_F[k]} sind ${k} %.`, true), opt('Stimmt.', false, 'prozent-als-zaehler'), opt(`Falsch. ${BR_F[k]} sind ${100 - Number(n)} %.`, false)],
        H('F', 'Schau auf das Hunderterfeld.', 'Ein Fünftel von 100 Feldern sind 20 Felder, also 20 %.', 'Zähle die gefärbten Felder.'), { bild: hundert(k), nachweis: [FELD(k), UMW(BR_F[k], null, PZ(k), { hilf: true }), URTEIL(false)] }); },
    () => { const k = wahl([25, 75, 50, 10]);
      return zahl(Z(`Schreibe ${dez(k)} in Prozent.`), E(k), '%', [[E(k) / 10, 'prozent-dezimal-stelle']], H('F', 'Prozent heißt Hundertstel.', '0,30 sind 30 Hundertstel, also 30 %.', 'Zähle die gefärbten Felder im Hunderterfeld.'), { bild: hundert(k), nachweis: [UMW(null, dez(k), PZ(k))] }); },
  ]);
  const hG = H('G', 'Prozent heißt Hundertstel. Erweitere den Bruch auf den Nenner 100.', '9⁄20 = 45⁄100 = 45 %.', 'Der Zähler über dem Nenner 100 ist die Prozentzahl.');
  const BR_G = [[1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [9, 10], [3, 20], [7, 20], [11, 20], [1, 25], [3, 25], [1, 50], [3, 50]];
  sechs(P1, 'G', [
    () => { const [z, n] = wahl(BR_G), p = (z * 100) / n;
      return zahl(Z(`Gib ${br(z, n)} in Prozent an.`), E(p), '%', [[E(z), 'prozent-als-zaehler'], [E(n), 'prozent-als-zaehler'], [E(z * 10 + n), 'prozent-als-zaehler']], hG, { nachweis: [UMW(br(z, n), null, PZ(p))] }); },
    () => { const p = wahl([20, 40, 60, 80, 30, 70, 15, 35, 5, 45]), l = kurzBruch(p, 100);
      return bruchEingabe(Z(`Schreibe ${PZ(p)} als Bruch.`, 'Kürze vollständig.'), l, [[br(1, p), 'prozent-als-zaehler'], [kurzBruch(p, 10), 'prozent-dezimal-stelle']], H('G', 'Prozent heißt Hundertstel. Schreibe zuerst den Bruch mit dem Nenner 100.', '45 % = 45⁄100 = 9⁄20.', 'Kürze Zähler und Nenner durch dieselbe Zahl.'), { gekuerzt: true, nachweis: [UMW(l, null, PZ(p), { als: 'bruch' })] }); },
    () => { const [[z1, n1], [z2, n2]] = mische(BR_G).slice(0, 2), p1 = (z1 * 100) / n1, p2 = (z2 * 100) / n2;
      return tabelle(Z('Ergänze die Tabelle.'), [[br(z1, n1), { luecke: 'a' }, String(p1)], [br(z2, n2), dez(p2), { luecke: 'b' }]], { a: [dzLo(p1), fl(Math.round(p1 * 10), [[p1 * 100, 'prozent-dezimal-stelle']])], b: [p2, fl(E(p2), [[E(z2), 'prozent-als-zaehler'], [E(p2) / 10, 'prozent-dezimal-stelle']])] }, hG,
        { nachweis: [UMW(br(z1, n1), dez(p1), PZ(p1), { luecke: 'a', als: 'dezimal', bild: true }), UMW(br(z2, n2), dez(p2), PZ(p2), { luecke: 'b', als: 'prozent', bild: true })] }); },
    () => { const p = wahl([7, 3, 9, 4, 30, 60, 5]);
      return zahl(Z(`Gib ${dez(p)} in Prozent an.`), E(p), '%', [[E(p) * 10, 'prozent-dezimal-stelle'], [E(p) / 10, 'prozent-dezimal-stelle']], H('G', 'Prozent heißt Hundertstel. Lies die Dezimalzahl als Hundertstel.', '0,08 sind 8 Hundertstel, also 8 %.', 'Zähle die gefärbten Felder im Hunderterfeld.'), { bild: hundert(p), nachweis: [UMW(null, dez(p), PZ(p))] }); },
    () => { const paare = mische(BR_G).slice(0, 4).map(([z, n]) => [br(z, n), PZ((z * 100) / n)]);
      return zuordnen(Z('Ordne jedem Bruch den passenden Prozentsatz zu.'), paare, hG, { daten: MERK, nachweis: [PAARE] }); },
    () => { const p = wahl([40, 30, 60, 70, 20]), kn = kind();
      return auswahl(Z(`${kn} sagt: „${dez(p)} sind ${p / 10} %.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${dez(p)} sind ${p} Hundertstel, also ${p} %.`, true), opt(`Stimmt. Nach dem Komma steht eine ${p / 10}.`, false, 'prozent-dezimal-stelle'), opt(`Falsch. ${dez(p)} sind ${100 - p} %.`, false)],
        H('G', 'Schreibe die Dezimalzahl mit zwei Stellen nach dem Komma.', '0,8 = 0,80. Das sind 80 Hundertstel, also 80 %.', 'Hänge eine Null an und lies die Hundertstel.'), { bild: hundert(p), nachweis: [UMW(null, dez(p), PZ(p), { hilf: true }), URTEIL(false)] }); },
  ]);
  const hM = H('M', 'Prozent heißt Hundertstel. Erweitere oder kürze auf den Nenner 100 oder dividiere den Zähler durch den Nenner.', 'Schreibe die Zahl als Dezimalzahl. Verschiebe dann das Komma um zwei Stellen nach rechts.');
  const BR_M = [[3, 8], [5, 8], [7, 8], [1, 8], [7, 40], [9, 40], [9, 200], [3, 200], [11, 250], [7, 500]];
  sechs(P1, 'M', [
    () => { const [z, n] = wahl(BR_M), p = (z * 100) / n; return zahl(Z(`Gib ${br(z, n)} in Prozent an.`), Math.round(p * 1000), '%', [[E(z), 'prozent-als-zaehler'], [p * 100, 'prozent-dezimal-stelle'], [p * 10000, 'prozent-dezimal-stelle']], hM, { nachweis: [UMW(br(z, n), null, PZ(p))] }); },
    () => { const p = wahl([12.5, 37.5, 2.5, 0.5, 7.5, 62.5, 4.5]);
      return zahl(Z(`Schreibe ${PZ(p)} als Dezimalzahl.`), Math.round(p * 10), null, [[p * 100, 'prozent-dezimal-stelle'], [p, 'prozent-dezimal-stelle']], H('M', 'Teile die Prozentzahl durch 100.', 'Verschiebe das Komma um zwei Stellen nach links.'), { nachweis: [UMW(null, dez(p), PZ(p))] }); },
    () => { const [z, n] = wahl([[7, 4], [5, 4], [3, 2], [6, 5], [9, 5], [13, 10], [27, 20]]), p = (z * 100) / n;
      return zahl(Z(`Gib ${br(z, n)} in Prozent an.`), E(p), '%', [[E(z), 'prozent-als-zaehler'], [E(p) / 10, 'prozent-dezimal-stelle'], [E(p - 100), 'bruch-teil-zu-rest']], H('M', 'Der Bruch ist größer als ein Ganzes. Dann sind es mehr als 100 %.', 'Erweitere auf den Nenner 100 und lies den Zähler ab.'), { nachweis: [UMW(br(z, n), null, PZ(p))] }); },
    () => { const p = wahl([36, 64, 85, 12, 48, 28, 44, 16]), l = kurzBruch(p, 100);
      return bruchEingabe(Z(`Schreibe ${PZ(p)} als Bruch.`, 'Kürze vollständig.'), l, [[br(1, p), 'prozent-als-zaehler'], [kurzBruch(p, 10), 'prozent-dezimal-stelle']], H('M', 'Schreibe zuerst den Bruch mit dem Nenner 100.', 'Kürze Zähler und Nenner durch ihren größten gemeinsamen Teiler.'), { gekuerzt: true, nachweis: [UMW(l, null, PZ(p), { als: 'bruch' })] }); },
    () => { const satz = wahl([[[3, 10], [32, 100], [7, 20], [3, 8]], [[3, 5], [62, 100], [5, 8], [13, 20]], [[1, 8], [1, 10], [3, 20], [2, 25]], [[3, 4], [7, 10], [4, 5], [7, 8]]]);
      const karten = satz.map(([z, n], i) => (i === 0 ? br(z, n) : i === 1 ? PZ((z * 100) / n) : i === 2 ? dez((z * 100) / n) : br(z, n)));
      const sortiert = satz.map((x, i) => [x[0] / x[1], karten[i]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      return ordnen(Z('Ordne die Anteile.', 'Beginne mit dem kleinsten.'), sortiert, H('M', 'Schreibe alle Anteile in derselben Schreibweise, am besten in Prozent.', 'Wandle jeden Bruch und jede Dezimalzahl in Prozent um und vergleiche dann.'), { links: 'kleinster Anteil', rechts: 'größter Anteil', nachweis: [ORDNUNG] }); },
    () => { const p = wahl([12.5, 37.5, 62.5, 2.5]), kn = kind(), falsch = pt(p * 10);
      return auswahl(Z(`${kn} sagt: „${dez(p)} sind ${falsch} %.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${dez(p)} sind ${Math.round(p * 10)} Tausendstel, also ${PZ(p)}.`, true), opt('Stimmt. Die Ziffern nach dem Komma sind die Prozentzahl.', false, 'prozent-dezimal-stelle'), opt(`Falsch. ${dez(p)} sind ${pt(p / 10)} %.`, false, 'prozent-dezimal-stelle'), opt('Stimmt. Prozent heißt Tausendstel.', false, 'prozent-dezimal-stelle')],
        H('M', 'Prozent heißt Hundertstel. Die dritte Stelle nach dem Komma gehört hinter das Komma der Prozentzahl.', 'Verschiebe das Komma um genau zwei Stellen nach rechts.'), { nachweis: [UMW(null, dez(p), PZ(p), { hilf: true }), URTEIL(false)] }); },
  ]);
  const hE = (tipp) => H('E', tipp);
  const RUND_E = [[1, 3, '33,3'], [2, 3, '66,7'], [1, 6, '16,7'], [5, 6, '83,3'], [1, 9, '11,1'], [2, 7, '28,6'], [4, 9, '44,4']];
  sechs(P1, 'E', [
    () => { const [z, n, w] = wahl(RUND_E); return zahl(Z(`Gib ${br(z, n)} in Prozent an.`, 'Runde auf eine Stelle nach dem Komma.'), E(Number(w.replace(',', '.'))), '%', [[E(z * 10 + n), 'prozent-als-zaehler']], hE('Dividiere den Zähler durch den Nenner, bis du drei Stellen nach dem Komma hast. Runde erst die Prozentzahl.'), { nachweis: [RUND(`${z} : ${n} · 100`, 1, w)] }); },
    () => { const satz = wahl([[[1, 8], [3, 25], [13, 100], [3, 20], [1, 5]], [[5, 4], [6, 5], [9, 8], [11, 10], [23, 20]], [[3, 8], [9, 25], [2, 5], [7, 20], [17, 50]]]);
      const karten = satz.map(([z, n], i) => [br(z, n), PZ((z * 100) / n), dez((z * 100) / n), br(z, n), PZ((z * 100) / n)][i]);
      const sortiert = satz.map((x, i) => [x[0] / x[1], karten[i]]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
      return ordnen(Z('Ordne die Anteile.', 'Beginne mit dem größten.'), sortiert, hE('Wandle alle Anteile in Prozent um. Achte auf Anteile über 100 % und auf Tausendstel.'), { links: 'größter Anteil', rechts: 'kleinster Anteil', nachweis: [{ ...ORDNUNG, absteigend: true }] }); },
    () => { const [n, p] = wahl([[40, 22.5], [40, 37.5], [80, 12.5], [25, 28], [200, 4.5], [8, 62.5], [250, 7.2]]), z = (n * p) / 100;
      return zahl(Z(`Ein Bruch mit dem Nenner ${n} hat den Wert ${PZ(p)}.`, 'Bestimme den Zähler.'), E(z), null, [[Math.round(p * 1000), 'prozent-als-zaehler'], [E(n) - E(z), 'bruch-teil-zu-rest']], hE('Der Zähler ist der Anteil vom Nenner: Rechne den Prozentsatz vom Nenner aus.'), { nachweis: [`${n} : 100 · ${pt(p)} = ${z}`] }); },
    () => { const [z, n, grenze] = wahl([[1, 8, 12], [3, 8, 37], [5, 8, 63], [7, 8, 87], [1, 3, 33], [2, 3, 67]]), p = (z * 100) / n, stimmt = p > grenze, kn = kind(), genau = Number.isInteger(p * 10) ? `${br(z, n)} sind genau ${PZ(p)}` : `${br(z, n)} sind ungefähr ${pt(Math.round(p * 10) / 10)} %`;
      return auswahl(Z(`${kn} sagt: „${br(z, n)} ist mehr als ${grenze} %.“`, 'Beurteile die Aussage und begründe.'), [opt(`${stimmt ? 'Stimmt' : 'Falsch'}. ${genau}.`, true), opt(`${stimmt ? 'Falsch' : 'Stimmt'}. ${br(z, n)} sind ${stimmt ? grenze - 1 : grenze + 1} %.`, false), opt(`Falsch. ${br(z, n)} sind ${z * 10 + n} %.`, false, 'prozent-als-zaehler'), opt('Das lässt sich nicht entscheiden. Der Bruch hat keinen Nenner 100.', false)],
        hE('Dividiere den Zähler durch den Nenner und vergleiche dann die Prozentsätze.'), { nachweis: [FREI('Bruch als Dezimalzahl, dann Vergleich der Prozentsätze'), URTEIL(stimmt)] }); },
    () => { const [z, n] = wahl([[3, 8], [5, 8], [7, 40], [9, 200], [7, 8], [11, 40]]), p = (z * 100) / n;
      return luecken(Z('Ergänze die Dezimalzahl und den Prozentsatz.', `${br(z, n)} = {{a}} = {{b}} %`), { a: [dez(p), fl(Math.round(p * 10), [[p * 100, 'prozent-dezimal-stelle']])], b: [lo(Math.round(p * 1000)), fl(Math.round(p * 1000), [[E(z), 'prozent-als-zaehler'], [p * 100, 'prozent-dezimal-stelle']])] },
        hE('Dividiere den Zähler durch den Nenner. Die Dezimalzahl mal 100 ist der Prozentsatz.'), { nachweis: [UMW(br(z, n), dez(p), null, { luecke: 'a', als: 'dezimal' }), UMW(br(z, n), null, PZ(p), { luecke: 'b', als: 'prozent' })] }); },
    () => { const p = wahl([6, 4, 8, 3]), kn = kind();
      return auswahl(Z(`${kn} wandelt um: „${dez(p)} = ${p * 10} %“`, 'Beschreibe den Fehler.'), [opt(`Falsch. ${dez(p)} sind ${p} Hundertstel, also ${p} %. ${kn} hat das Komma nur um eine Stelle verschoben.`, true), opt(`Falsch. ${dez(p)} sind ${pt(p / 10)} %. ${kn} hat das Komma in die falsche Richtung verschoben.`, false, 'prozent-dezimal-stelle'), opt(`Stimmt. Die Ziffer ${p} steht an der zweiten Stelle.`, false, 'prozent-dezimal-stelle'), opt(`Falsch. ${dez(p)} sind ${p * 100} %. Prozent heißt Tausendstel.`, false, 'prozent-dezimal-stelle')],
        hE('Prozent heißt Hundertstel. An welcher Stelle nach dem Komma stehen die Hundertstel?'), { nachweis: [UMW(null, dez(p), PZ(p), { hilf: true }), URTEIL(false)] }); },
  ]);

  // ================= P2: das Ganze, der Teil, die Prozente =================
  // Situation mit allen drei Größen. F: Prozentband als Bild.
  const lage = (n, namen, ps) => { const k = kx(namen), z = prozentZahlen(n, k, { ps, ohneWeg: n !== 'F' }), kn = kind(); return { k, z, kn, text: S(n, k.ganzes(fk(k)(z.G), kn), k.anteil(pt(z.p), kn), `Das sind ${V(k, z.W)}.`) }; };
  const bandF = (k, z) => bandBild(bandDaten(k, z.G, [0, 25, 50, 75, 100], { gefuellt: z.p === 10 ? null : z.p, stummU: [0, 25, 50, 75].filter((p) => p !== z.p), stummO: [0, 25, 50, 75].filter((p) => p !== z.p) }));
  const bandZehn = (k, z) => bandBild(bandDaten(k, z.G, [0, 10, 50, 100], { gefuellt: 10, stummU: [0, 50], stummO: [0, 50] }));
  const bandG = (k, z) => bandBild(bandDaten(k, z.G, [0, z.p, 100], { gefuellt: z.p }));
  const bildF = (k, z) => (z.p === 10 ? bandZehn(k, z) : bandF(k, z));
  const waehle = (n, i, namen, ps) => () => { const { k, z, text } = lage(n, namen, ps), werte = [V(k, z.G), V(k, z.W), PZ(z.p)];
    return auswahl(Z(text, n === 'F' ? ['Kreuze das Ganze an.', 'Kreuze den Teil an.', 'Kreuze die Prozente an.'][i] : `Kreuze ${['den Grundwert', 'den Prozentwert', 'den Prozentsatz'][i]} an.`), werte.map((w, j) => opt(w, j === i, j === i ? undefined : i < 2 && j < 2 ? 'grundwert-prozentwert-vertauscht' : j === 2 || i === 2 ? 'prozentsatz-als-prozentwert' : undefined)),
      H(n, n === 'F' ? 'Das Ganze gehört zu 100 %. Der Teil ist kleiner als das Ganze.' : 'Der Grundwert gehört zu 100 %. Der Prozentwert ist der Teil davon. Der Prozentsatz trägt das Zeichen %.', n === 'F' ? 'Von 60 € sind 50 % genau 30 €. Das Ganze sind 60 €.' : 'Von 60 € sind 30 % genau 18 €. Grundwert 60 €, Prozentsatz 30 %, Prozentwert 18 €.', n === 'F' ? 'Suche am Prozentband den Wert unter 100 %.' : 'Suche zuerst die Zahl mit dem Zeichen %.'),
      { ...(n === 'F' ? { bild: bildF(k, z) } : n === 'G' ? { bild: bandG(k, z) } : {}), nachweis: [ROLLE(z, ['g', 'w', 'p'][i])] }); };
  // Alle drei eintragen.
  const eintragen = (n, namen, ps, mitBild = false) => () => { const { k, z, text } = lage(n, namen, ps), f = fk(k);
    return luecken(Z(text, 'Trage ein.', `${n === 'F' ? 'Das Ganze' : 'Grundwert'}: {{g}} ${k.e}`, `${n === 'F' ? 'Der Teil' : 'Prozentwert'}: {{w}} ${k.e}`, `${n === 'F' ? 'Die Prozente' : 'Prozentsatz'}: {{p}} %`),
      { g: [lo(z.G, f), fl(z.G, [[z.W, 'grundwert-prozentwert-vertauscht']], f)], w: [lo(z.W, f), fl(z.W, [[z.G, 'grundwert-prozentwert-vertauscht'], [E(z.p), 'prozentsatz-als-prozentwert']], f)], p: [lo(E(z.p)), fl(E(z.p), [[z.W, 'prozentsatz-als-prozentwert']])] },
      H(n, n === 'F' ? 'Das Ganze gehört zu 100 %. Der Teil ist kleiner als das Ganze.' : 'Der Grundwert gehört zu 100 %. Der Prozentwert hat dieselbe Einheit wie der Grundwert.', n === 'F' ? 'Von 60 € sind 50 % genau 30 €. Das Ganze sind 60 €, der Teil sind 30 €.' : 'Von 60 € sind 30 % genau 18 €. Grundwert 60 €, Prozentwert 18 €, Prozentsatz 30 %.', 'Suche zuerst die Zahl mit dem Zeichen %.'),
      { ...(n === 'F' ? { bild: bildF(k, z) } : mitBild ? { bild: bandG(k, z) } : {}), nachweis: [ROLLE(z, 'alle')] }); };
  // Am Prozentband ablesen (F): das Ganze oder der Teil.
  const amBand = (was) => () => { const k = kx(K_MASS), z = prozentZahlen('F', k, { ps: [25, 50, 75] }), f = fk(k);
    return zahl(Z('Lies am Prozentband ab.', was === 'g' ? 'Gib das Ganze an.' : 'Gib den gefärbten Teil an.'), was === 'g' ? z.G : z.W, k.e, was === 'g' ? [[z.W, 'grundwert-prozentwert-vertauscht'], [E(100), 'prozentsatz-als-prozentwert']] : [[z.G, 'grundwert-prozentwert-vertauscht'], [E(z.p), 'prozentsatz-als-prozentwert']],
      H('F', 'Das Ganze steht unter 100 %. Der gefärbte Teil endet an einem Teilstrich.', 'Unter 100 % stehen 60 €. Dann sind 60 € das Ganze.', was === 'g' ? 'Lies den Wert unter 100 % ab.' : 'Lies den Wert unter dem Ende der Färbung ab.'), { bild: bandF(k, z), nachweis: [ROLLE(z, was)] }, f); };
  // Was ist gesucht? Zwei Größen sind gegeben.
  const gesucht = (n, i, namen) => () => { const k = kx(namen), z = prozentZahlen(n === 'G' ? 'G' : 'M', k, { ohneWeg: true }), kn = kind(), f = fk(k);
    const text = i === 0 ? S(n, k.allein(pt(z.p), kn), `Das sind ${V(k, z.W)}.`, k.fG(kn)) : i === 1 ? S(n, k.ganzes(f(z.G), kn), k.anteil(pt(z.p), kn), k.fW(kn)) : S(n, k.ganzes(f(z.G), kn), k.teil(f(z.W), kn), k.fP(kn));
    return auswahl(Z(text, 'Entscheide, welche Größe gesucht ist.', 'Rechne nicht.'), [0, 1, 2].map((j) => opt(wort(n, j), j === i, j === i ? undefined : j < 2 && i < 2 ? 'grundwert-prozentwert-vertauscht' : undefined)),
      H(n, 'Schreibe auf, was gegeben ist. Was fehlt, ist gesucht.', 'Gegeben sind 60 € als Ganzes und 30 %. Dann fehlt der Prozentwert.', 'Prüfe: Steht im Text eine Zahl mit %? Steht im Text das Ganze?'), { nachweis: [ROLLE(z, ['g', 'w', 'p'][i], { frage: true })] }); };
  // Zuordnen der Fachwörter (ab G).
  const fachwoerter = (n, namen) => () => { const { k, z, text } = lage(n, namen, null);
    return zuordnen(Z(text, 'Ordne die Fachwörter zu.'), [['Grundwert', V(k, z.G)], ['Prozentwert', V(k, z.W)], ['Prozentsatz', PZ(z.p)]], H(n, 'Der Grundwert ist das Ganze. Der Prozentwert ist der Teil. Der Prozentsatz trägt das Zeichen %.', 'Von 60 € sind 30 % genau 18 €. Grundwert 60 €, Prozentwert 18 €, Prozentsatz 30 %.', 'Beginne mit dem Prozentsatz.'),
      { ...(n === 'G' ? { daten: { kopf: ['Fachwort', 'kurz', 'Bedeutung'], zeilen: [['Grundwert', 'G', 'das Ganze'], ['Prozentwert', 'W', 'der Teil'], ['Prozentsatz', 'p %', 'der Anteil']] } } : {}), nachweis: [ROLLE(z, 'alle')] }); };

  sechs(P2, 'F', [waehle('F', 0, K_MASS, [25, 50, 75]), waehle('F', 1, K_STUECK, [25, 50, 75]), amBand('g'), amBand('w'), eintragen('F', K_MASS, [25, 50, 75]), waehle('F', 2, K_ALLE, [10, 25, 50, 75])]);
  sechs(P2, 'G', [waehle('G', 0, K_MASS, [20, 30, 40, 60, 70, 80]), waehle('G', 1, K_STUECK, [20, 30, 40, 60, 70, 80]), eintragen('G', K_MASS, [20, 30, 40, 60, 70, 80], true), fachwoerter('G', K_ALLE), gesucht('G', 1, K_STUECK),
    // Wer hat recht? Grundwert und Prozentwert vertauscht.
    () => { const { k, z, text } = lage('G', K_MASS, [20, 30, 40, 60]), kn = kind();
      return auswahl(Z(text, `${kn} sagt: „Der Grundwert ist ${V(k, z.W)}.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Der Grundwert ist das Ganze, also ${V(k, z.G)}.`, true), opt(`Stimmt. ${V(k, z.W)} ist die kleinere Zahl.`, false, 'grundwert-prozentwert-vertauscht'), opt(`Falsch. Der Grundwert ist ${PZ(z.p)}.`, false, 'prozentsatz-als-prozentwert')],
        H('G', 'Der Grundwert gehört immer zu 100 %.', 'Von 60 € sind 30 % genau 18 €. Der Grundwert ist 60 €.', 'Frage: Wovon wird ein Teil genommen?'), { nachweis: [ROLLE(z, 'g'), URTEIL(false)] }); },
  ]);
  sechs(P2, 'M', [fachwoerter('M', K_ALLE), gesucht('M', 0, K_ALLE), gesucht('M', 2, K_ALLE), eintragen('M', K_STUECK, null), gesucht('M', 1, K_MASS),
    () => { const kn = kind();
      return auswahl(Z(`${kn} sagt: „Der Prozentwert ist immer kleiner als der Grundwert.“`, 'Beurteile die Aussage.'), [opt('Falsch. 150 % von 40 € sind 60 €. Bei mehr als 100 % ist der Prozentwert größer als der Grundwert.', true), opt('Stimmt. Ein Teil ist immer kleiner als das Ganze.', false), opt('Falsch. Der Prozentwert ist immer größer als der Grundwert.', false, 'grundwert-prozentwert-vertauscht'), opt('Stimmt. Mehr als 100 % gibt es nicht.', false)],
        H('M', 'Denke an Prozentsätze über 100 %.', 'Rechne ein Beispiel mit 150 %. Vergleiche Prozentwert und Grundwert.'), { nachweis: ['40 : 100 · 150 = 60', URTEIL(false)] }); },
  ]);
  sechs(P2, 'E', [gesucht('E', 0, K_MASS),
    // Verschachtelt: Der Prozentwert der ersten Angabe ist der Grundwert der zweiten.
    () => { const G = wahl([30, 40, 50, 60, 80]), p1 = wahl([40, 50, 60, 30, 70]), W1 = (G * p1) / 100, p2 = wahl([25, 50, 20, 75]), W2 = (W1 * p2) / 100;
      if (!Number.isInteger(W1) || !Number.isInteger(W2) || W2 < 2) return null;
      return zahl(Z(`In einem Verein sind ${G} Kinder. ${p1} % der Kinder sind Mädchen. ${p2} % der Mädchen spielen im Tor.`, `Gib den Grundwert zu den ${p2} % an.`), E(W1), 'Kinder', [[E(G), 'grundwert-prozentwert-vertauscht'], [E(W2), 'grundwert-prozentwert-vertauscht'], [E(p1), 'prozentsatz-als-prozentwert']],
        hE('Frage: Wovon werden die Prozent genommen? Der zweite Prozentsatz bezieht sich nur auf die Mädchen.'), { nachweis: [`${G} : 100 · ${p1} = ${W1}`] }); },
    gesucht('E', 2, K_STUECK),
    // Zwei Aussagen, verschiedene Grundwerte.
    () => { const G = wahl([200, 300, 400, 500]), p = wahl([20, 30, 40]), W = (G * p) / 100, kn = kind(), q = wahl([50, 25]);
      if (!Number.isInteger((W * q) / 100)) return null;
      return auswahl(Z(`Eine Schule hat ${G} Kinder. ${p} % der Kinder kommen mit dem Rad. ${q} % der Radfahrer tragen einen Helm.`, `${kn} sagt: „${q} % der Kinder der Schule tragen einen Helm.“`, 'Beurteile die Aussage.'),
        [opt(`Falsch. Die ${q} % beziehen sich auf die ${W} Radfahrer. Das sind ${(W * q) / 100} Kinder.`, true), opt(`Stimmt. Das sind ${(G * q) / 100} Kinder.`, false, 'alter-grundwert'), opt(`Falsch. Es sind ${p + q} % der Kinder der Schule.`, false, 'prozentpunkte-prozent'), opt(`Falsch. Die ${q} % beziehen sich auf die ${W} Radfahrer. Das sind ${W - (W * q) / 100 + 10} Kinder.`, false)],
        hE('Jeder Prozentsatz hat seinen eigenen Grundwert. Frage bei jedem Satz: Prozent wovon?'), { nachweis: [`${G} : 100 · ${p} = ${W}`, `${W} : 100 · ${q} = ${(W * q) / 100}`, URTEIL(false)] }); },
    eintragen('E', K_MASS, [12.5, 37.5, 2.5, 7.5, 62.5]),
    () => { const p = wahl([120, 150, 125, 175]), G = wahl([40, 60, 80, 200]), W = (G * p) / 100, kn = kind();
      return auswahl(Z(`${kn} liest: „${W} € sind ${p} % von ${G} €.“ ${kn} meint: „Das kann nicht sein. Der Prozentwert ist größer als der Grundwert.“`, 'Beurteile die Meinung.'), [opt(`Falsch. Bei ${p} % ist der Prozentwert größer als der Grundwert: ${G} € : 100 · ${p} sind ${W} €.`, true), opt(`Stimmt. Der Grundwert muss ${W} € sein.`, false, 'grundwert-prozentwert-vertauscht'), opt('Stimmt. Mehr als 100 % gibt es nicht.', false), opt(`Falsch. ${p} % von ${G} € sind ${p} €.`, false, 'prozentsatz-als-prozentwert')],
        hE('Rechne nach. 100 % sind das Ganze, was darüber liegt, kommt noch dazu.'), { nachweis: [`${G} : 100 · ${p} = ${W}`, URTEIL(false)] }); },
  ]);
}
