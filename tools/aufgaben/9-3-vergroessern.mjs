// Aufgaben zu 9.3.1 „Vergrößern. Verkleinern“ (V1, V2) und zum Abstecher „Zentrische Streckung“ (Z1) nach ADR 0080.
// V1: Figuren am Karogitter vergrößern und verkleinern, den Faktor bestimmen. V2: Längen, Flächeninhalte und Maßstab.
// Z1: von einem Zentrum Z aus strecken, auch mit negativem Faktor (ab M), den Faktor und das Zentrum bestimmen (E).
// F zählt Kästchen (Faktoren 2, 3 und 1⁄2), G nimmt 1,5 und 0,5 dazu, M Brüche und Dezimalzahlen, E Variablen, Begründen und Fehlersuche.
// Typische Fehler: addieren statt malnehmen, Fläche wächst mit k, k und 1⁄k vertauscht, Winkel werden mitvergrößert.

import { S, H, Z, zz, wahl, mische, kind, Er, luecken, tabelle, lk, zl, wahl1, opt, L, gitterPunkte as gitterRoh, n2t, kn, L1, rund,
  RG, WERT, STRECK, FAKTOR, FWAHL, GFL, BILDP, ZENTRUM, FREI, aw, aussagen, AUFTRAG_AUSSAGEN, urteil,
  rechteck, streck, anker, ganzzahlig, imGitter, addiert, pt, gitter, kt, fig, M } from './9-3-gemeinsam.mjs';

const V1 = '9.3.1-V1', V2 = '9.3.1-V2', Z1 = '9.3.X1-Z1';
const AD = 'aehnlich-addiert', FK = 'flaeche-faktor-k', KW = 'faktor-kehrwert', WV = 'winkel-mitvergroessert', GF = 'aehnlich-gleiche-form';
const MV = 'massstab-verkehrt', ME = 'massstab-einheit', UF = 'umfang-flaeche-verwechselt', VK = 'volumen-waechst-wie-kante', VZ = 'vorzeichen-vergessen';
const SS = 'sach-schritt-vergessen';
const G18 = 18, G14 = 14;
// Dreiecke am Gitter: Ecken relativ zu A, so dass gestreckte Ecken ganzzahlig bleiben.
const DREIECKE = [[[0, 0], [2, 0], [0, 2]], [[0, 0], [2, 0], [2, 2]], [[0, 0], [4, 0], [2, 2]], [[0, 0], [2, 0], [0, 4]], [[0, 0], [4, 0], [0, 2]], [[0, 0], [4, 0], [4, 2]], [[0, 0], [2, 0], [4, 2]]];
const plus = (A, rel) => rel.map(([x, y]) => [A[0] + x, A[1] + y]);
const namen = (n) => ['A', 'B', 'C', 'D'].slice(0, n);
const gpunkte = (E, nm = namen(E.length)) => E.map((p, i) => pt(nm[i], p));
// Lage eines Punktnamens quer zum Strahl von Z durch den Punkt, auf der Seite weg von der Mitte der Figur (sonst läge der Name auf dem Strahl).
const RICHTUNG = { r: [1, 0], ro: [1, 1], o: [0, 1], lo: [-1, 1], l: [-1, 0], lu: [-1, -1], u: [0, -1], ru: [1, -1] };
function querZumStrahl(Zp, p, mitte) {
  const d = [p[0] - Zp[0], p[1] - Zp[1]];
  if (!d[0] && !d[1]) return undefined;
  let n = [-d[1], d[0]];
  if (n[0] * (p[0] - mitte[0]) + n[1] * (p[1] - mitte[1]) < 0) n = [-n[0], -n[1]];
  const l = Math.hypot(...n);
  return Object.entries(RICHTUNG).reduce((best, [k, v]) => { const c = (v[0] * n[0] + v[1] * n[1]) / Math.hypot(...v) / l; return c > best[1] ? [k, c] : best; }, ['ro', -2])[0];
}
// Gitterzeichnen: Typische Fehler zählen nur, wenn alle ihre Punkte Gitterpunkte im Gitter sind.
const gitterPunkte = (text, g, loesung, fehler, hilfen, extra) => gitterRoh(text, g, loesung, (fehler ?? []).filter(([pp]) => ganzzahlig(pp) && imGitter(pp, g.b, g.h)), hilfen, extra);

export function vergroessern9() {
  // ================= V1: am Karogitter vergrößern und verkleinern =================
  const hV1F = H('F', 'Zähle die Kästchen jeder Seite. Nimm jede Zahl mit dem Faktor mal.',
    ['Faktor 2: Eine Seite mit 3 Kästchen wird 6 Kästchen lang.', 'Faktor 3: Eine Seite mit 2 Kästchen wird 6 Kästchen lang.'],
    'Zähle von der gesetzten Ecke aus nach rechts und nach oben. Gehe jeweils so viele Kästchen, wie die neue Seite lang ist.');
  S(V1, 'F', [
    () => { const b = zz(2, 4), h = zz(1, 3), k = 2; if (b === h) return null;
      const A = [1, 1], E = rechteck(A, b, h), A2 = [b + 3, 1], bild = E.map((p) => anker(p, A, A2, k));
      return gitterPunkte(Z('Das Rechteck soll mit dem Faktor 2 vergrößert werden.', 'Die Ecke A′ ist schon gesetzt.', 'Setze die drei anderen Ecken.'),
        gitter(G18, 10, { figuren: [{ ecken: E }], punkte: [pt('A', A), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => addiert(p, A, A2, 2)), AD]], hV1F,
        { nachweis: [STRECK(E, k, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const b = zz(1, 3), h = zz(1, 3), k = wahl([2, 3]);
      const E = rechteck([1, 1], b, h), F2 = rechteck([b + 3, 1], k * b, k * h);
      return zl(Z('Das große Rechteck ist eine Vergrößerung des kleinen.', 'Bestimme den Faktor.'), k, [[k * b - b, AD], [k * h - h, AD]], hV1F,
        { bild: gitter(G18, Math.max(5, k * h + 2), { figuren: [{ n: 'F', ecken: E }, { n: 'G', ecken: F2 }] }), nachweis: [FAKTOR('F', 'G')] }); },
    () => { const b = zz(2, 4), h = zz(1, 3), k = 3; if (b === h) return null;
      return luecken(Z(`Das Rechteck wird mit dem Faktor ${k} vergrößert.`, 'Ergänze die Seiten des neuen Rechtecks.', 'Breite: {{a}} Kästchen', 'Höhe: {{b}} Kästchen'),
        { a: lk(k * b, [[b + k, AD]]), b: lk(k * h, [[h + k, AD]]) }, hV1F,
        { bild: gitter(10, 6, { figuren: [{ ecken: rechteck([1, 1], b, h) }] }), nachweis: [RG(`${b} · ${k} = {{a}}`, `${h} · ${k} = {{b}}`)] }); },
    () => { const b = 2 * zz(2, 4), h = 2 * zz(1, 3); if (b === h) return null;
      const A = [1, 1], E = rechteck(A, b, h), A2 = [b + 3, 1], bild = E.map((p) => anker(p, A, A2, 0.5));
      return gitterPunkte(Z('Das Rechteck soll mit dem Faktor 1⁄2 verkleinert werden.', 'Jede Seite wird halb so lang.', 'Die Ecke A′ ist schon gesetzt.', 'Setze die drei anderen Ecken.'),
        gitter(G18, 10, { figuren: [{ ecken: E }], punkte: [pt('A', A), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => addiert(p, A, A2, -2)), AD]], hV1F,
        { nachweis: [STRECK(E, 0.5, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const [b, h] = wahl([[2, 1], [1, 2]]), k = 2;
      const E = rechteck([1, 9], b, h), kand = mische([['gut', rechteck([0, 0], k * b, k * h)], ['plus', rechteck([0, 0], b + 2, h + 2)], ['breit', rechteck([0, 0], k * b, h)]]);
      const xs = [1, 7, 13], figuren = kand.map(([, e], i) => ({ n: String(i + 1), ecken: e.map(([x, y]) => [x + xs[i], y + 2]) }));
      const richtig = String(kand.findIndex(([w]) => w === 'gut') + 1), fv = { plus: AD, breit: GF };
      return aw(Z('Welche Figur ist eine Vergrößerung von F mit dem Faktor 2?', 'Kreuze an.'), kand.map(([w], i) => opt(`Figur ${i + 1}`, w === 'gut', fv[w])), hV1F,
        { bild: gitter(G18, 11, { figuren: [{ n: 'F', ecken: E }, ...figuren] }), nachweis: [FWAHL('F', ['1', '2', '3'], richtig, 2)] }); },
    () => { const [x, y, z] = mische([1, 2, 3, 4]).slice(0, 3), k = wahl([2, 3]);
      return tabelle(Z(`Ein Dreieck wird mit dem Faktor ${k} vergrößert.`, 'Ergänze die Tabelle.'), ['Seite', 'a', 'b', 'c'], [['vorher in Kästchen', x, y, z], ['nachher in Kästchen', L('a'), L('b'), L('c')]],
        { a: lk(k * x, [[x + k, AD]]), b: lk(k * y, [[y + k, AD]]), c: lk(k * z, [[z + k, AD]]) }, hV1F,
        { bild: gitter(8, 6, { figuren: [{ ecken: [[1, 1], [5, 1], [1, 4]] }] }), nachweis: [RG(`${x} · ${k} = {{a}}`, `${y} · ${k} = {{b}}`, `${z} · ${k} = {{c}}`)] }); },
  ]);
  const hV1G = H('G', 'Bei einer Vergrößerung oder Verkleinerung wird jede Seite mit demselben Faktor malgenommen. Den Faktor findest du so: neue Länge geteilt durch alte Länge.',
    ['Faktor 1,5: Eine Seite mit 4 Kästchen wird 6 Kästchen lang.', 'Faktor 0,5: Eine Seite mit 6 Kästchen wird 3 Kästchen lang.'],
    'Teile eine Seite der Bildfigur durch die passende Seite der Originalfigur. Prüfe mit einer zweiten Seite.');
  S(V1, 'G', [
    () => { const b = 2 * zz(1, 3), h = 2 * zz(1, 2); if (b === h) return null;
      const A = [1, 1], E = rechteck(A, b, h), A2 = [b + 3, 1], bild = E.map((p) => anker(p, A, A2, 1.5));
      return gitterPunkte(Z('Vergrößere das Rechteck mit dem Faktor 1,5.', 'Die Ecke A′ ist schon gesetzt.', 'Setze die drei anderen Ecken.'),
        gitter(G18, 10, { figuren: [{ ecken: E }], punkte: [pt('A', A), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => addiert(p, A, A2, 1)), AD], [E.slice(1).map((p) => anker(p, A, A2, 2)), KW]], hV1G,
        { nachweis: [STRECK(E, 1.5, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const [b, h, k] = wahl([[2, 4, 1.5], [4, 2, 1.5], [2, 2, 2.5], [4, 6, 0.5], [6, 4, 0.5], [2, 4, 2.5]]); if (k * h > 10) return null;
      const E = rechteck([1, 1], b, h), F2 = rechteck([b + 3, 1], k * b, k * h);
      return zl(Z('Die Figur G ist eine Vergrößerung oder Verkleinerung der Figur F.', 'Bestimme den Faktor.'), L1(k), [[k * b - b, AD], [1 / k, KW]], hV1G,
        { bild: gitter(G18, 12, { figuren: [{ n: 'F', ecken: E }, { n: 'G', ecken: F2 }] }), nachweis: [FAKTOR('F', 'G')] }); },
    () => { const [l, b] = wahl([[4, 3], [6, 4], [8, 6], [4, 2], [6, 2]]), k = wahl([1.5, 2.5]), l2 = k * l;
      return luecken(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, 'Es wird vergrößert.', `Das neue Rechteck ist ${n2t(l2)} cm lang.`, 'Bestimme den Faktor und die neue Breite.', 'Faktor: {{k}}', 'neue Breite: {{b}} cm'),
        { k: lk(L1(k), [[L1(l2 - l), AD]]), b: lk(L1(k * b), [[L1(b + l2 - l), AD]]) }, hV1G,
        { bild: fig({ punkte: { A: [0, 0], B: [l, 0], C: [l, b], D: [0, b] }, vielecke: [['A', 'B', 'C', 'D']], masse: [M('A', 'B', l), M('B', 'C', b)] }), nachweis: [RG(`${l} · {{k}} = ${n2t(l2)}`, `${b} · {{k}} = {{b}}`)] }); },
    () => { const rel = wahl(DREIECKE).map(([x, y]) => [2 * x, 2 * y]); if (rel.some(([x, y]) => x > 8 || y > 8)) return null;
      const A = [1, 1], E = plus(A, rel), A2 = [11, 1], bild = E.map((p) => anker(p, A, A2, 0.5));
      return gitterPunkte(Z('Verkleinere das Dreieck mit dem Faktor 0,5.', 'Die Ecke A′ ist schon gesetzt.', 'Setze B′ und C′.'),
        gitter(G18, 10, { figuren: [{ ecken: E }], punkte: [...gpunkte(E), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => anker(p, A, A2, 2)), KW]], hV1G,
        { nachweis: [STRECK(E, 0.5, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const [b, h] = wahl([[4, 2], [6, 2], [6, 4], [8, 4], [4, 6]]);
      const E = rechteck([1, 1], b, h), F2 = rechteck([b + 4, 1], b / 2, h / 2);
      return wahl1(Z('Die Figur G ist eine Verkleinerung der Figur F.', 'Mit welchem Faktor wurde verkleinert?'), '0,5', [['2', KW], [String(b / 2), AD]], hV1G,
        { bild: gitter(G18, 9, { figuren: [{ n: 'F', ecken: E }, { n: 'G', ecken: F2 }] }), nachweis: [FAKTOR('F', 'G'), WERT('0,5')] }); },
    () => { const b = wahl([3, 4, 5]), h = wahl([1, 2]), k = kind();
      return aw(Z(`${k} soll ein Rechteck mit ${b} und ${h} Kästchen mit dem Faktor 2 vergrößern.`, `${Er(k)} macht jede Seite um 2 Kästchen länger.`, 'Beurteile.'),
        [opt(`Falsch. Richtig sind ${2 * b} und ${2 * h} Kästchen.`, true), opt('Richtig. Jede Seite ist länger geworden.', false, AD),
          opt(`Falsch. Richtig sind ${2 * b} und ${h} Kästchen.`, false, GF)], hV1G,
        { bild: gitter(G18, 8, { figuren: [{ n: 'F', ecken: rechteck([1, 1], b, h) }, { n: 'G', ecken: rechteck([b + 3, 1], b + 2, h + 2) }] }),
          nachweis: [RG(`${b} · 2 = ${2 * b}`, `${h} · 2 = ${2 * h}`), FREI('Um 2 Kästchen länger ist keine Vergrößerung mit dem Faktor 2')] }); },
  ]);
  const hV1M = H('M', 'Der Ähnlichkeitsfaktor k ist Länge der Bildfigur geteilt durch die entsprechende Länge der Originalfigur. Von der Bildfigur zurück teilst du durch k.',
    'Schreibe zu jeder Seite eine Malaufgabe mit k auf. Prüfe, ob alle Seiten denselben Faktor haben.');
  S(V1, 'M', [
    () => { const rel = wahl(DREIECKE), k = wahl([1.5, 2.5]); const A = [1, 1], E = plus(A, rel), A2 = [7, 1], bild = E.map((p) => anker(p, A, A2, k));
      if (!ganzzahlig(bild) || !imGitter(bild, G18, 12)) return null;
      return gitterPunkte(Z(`Vergrößere das Dreieck mit dem Ähnlichkeitsfaktor k = ${n2t(k)}.`, 'Die Ecke A′ ist schon gesetzt.', 'Setze B′ und C′.'),
        gitter(G18, 12, { figuren: [{ ecken: E }], punkte: [...gpunkte(E), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => addiert(p, A, A2, Math.round(k))), AD]], hV1M,
        { nachweis: [STRECK(E, k, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const [o, b] = wahl([[2, 5], [1.2, 3], [4, 10], [3, 4.5], [2.4, 6], [5, 2], [6, 1.2], [4, 1.2]]), k = rund(b / o);
      return zl(Z(`Eine Seite der Originalfigur ist ${n2t(o)} cm lang.`, `Die entsprechende Seite der Bildfigur ist ${n2t(b)} cm lang.`, 'Bestimme den Ähnlichkeitsfaktor k.'), L1(k), [[L1(o / b), KW], [L1(Math.abs(b - o)), AD]], hV1M,
        { nachweis: [WERT(`${n2t(b)} : ${n2t(o)}`)] }); },
    () => { const k = wahl([1.5, 2.5, 0.5]), [a, b] = mische([2, 4, 6, 8]).slice(0, 2), c2 = wahl([3, 5, 7.5, 9]);
      if (Math.abs(rund(c2 / k, 1) - c2 / k) > 1e-9) return null;
      return tabelle(Z(`Ein Dreieck wird mit dem Ähnlichkeitsfaktor k = ${n2t(k)} abgebildet.`, 'Ergänze die Tabelle.'), ['Seite', 'a', 'b', 'c'], [['Originalfigur in cm', a, b, L('c')], ['Bildfigur in cm', L('a'), L('b'), n2t(c2)]],
        { a: lk(L1(k * a), [[L1(a / k), KW]]), b: lk(L1(k * b), [[L1(b / k), KW]]), c: lk(L1(c2 / k), [[L1(c2 * k), KW]]) }, hV1M,
        { nachweis: [RG(`${a} · ${n2t(k)} = {{a}}`, `${b} · ${n2t(k)} = {{b}}`, `{{c}} · ${n2t(k)} = ${n2t(c2)}`)] }); },
    () => { const [b, h] = wahl([[10, 15], [9, 13], [13, 18], [10, 13], [20, 30]]), k = wahl([1.2, 1.5, 2.5, 0.8]);
      const nb = rund(b * k), nh = rund(h * k); if (rund(nb, 1) !== nb || rund(nh, 1) !== nh) return null;
      return luecken(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Es wird mit dem Faktor ${n2t(k)} ${k > 1 ? 'vergrößert' : 'verkleinert'}.`, 'Bestimme die neuen Maße.', 'Breite: {{a}} cm', 'Höhe: {{b}} cm'),
        { a: lk(L1(nb), [[L1(b + k), AD]]), b: lk(L1(nh), [[L1(h + k), AD]]) }, hV1M, { nachweis: [RG(`${b} · ${n2t(k)} = {{a}}`, `${h} · ${n2t(k)} = {{b}}`)] }); },
    () => { const rel = wahl([[[0, 0], [3, 0], [0, 3]], [[0, 0], [6, 0], [3, 3]], [[0, 0], [3, 0], [3, 6]], [[0, 0], [6, 0], [0, 3]], [[0, 0], [6, 0], [6, 3]]]);
      const A = [1, 1], E = plus(A, rel), A2 = [10, 1], bild = E.map((p) => anker(p, A, A2, 2 / 3));
      return gitterPunkte(Z('Verkleinere das Dreieck mit dem Faktor k = 2⁄3.', 'Die Ecke A′ ist schon gesetzt.', 'Setze B′ und C′.'),
        gitter(G18, 10, { figuren: [{ ecken: E }], punkte: [...gpunkte(E), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => anker(p, A, A2, 1.5)), KW], [E.slice(1).map((p) => anker(p, A, A2, 1 / 3)), SS]], hV1M,
        { nachweis: [STRECK(E, '2⁄3', { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const [b, h, d] = wahl([[4, 6, 2], [6, 9, 3], [4, 8, 2], [6, 10, 2], [8, 12, 4]]), k = kind();
      return aw(Z(`${k} vergrößert ein Rechteck mit ${b} cm und ${h} cm.`, `Das neue Rechteck hat ${b + d} cm und ${h + d} cm.`, `${Er(k)} sagt: „Das ist eine Vergrößerung.“`, 'Beurteile die Aussage.'),
        [opt(`Falsch. ${b + d} : ${b} und ${h + d} : ${h} sind verschieden.`, true), opt(`Richtig. Beide Seiten sind um ${d} cm länger.`, false, AD),
          opt('Richtig. Beide Figuren sind Rechtecke.', false, GF), opt('Falsch. Bei einer Vergrößerung ändern sich die Winkel.', false, WV)], hV1M,
        { nachweis: [FREI(`${b + d} : ${b} und ${h + d} : ${h} sind verschiedene Faktoren`)] }); },
  ]);
  const hV1E = H('E', 'Jede Länge wird mit demselben Faktor k malgenommen. Zwei Vergrößerungen nacheinander ergeben das Produkt der Faktoren. Von der Bildfigur zur Originalfigur teilst du durch k.');
  S(V1, 'E', [
    () => { const rel = wahl([[[0, 0], [3, 0], [0, 3]], [[0, 0], [6, 0], [3, 3]], [[0, 0], [3, 0], [3, 6]], [[0, 0], [6, 0], [0, 3]], [[0, 0], [6, 3], [0, 3]]]);
      const k = wahl([1 / 3, 4 / 3]), A = [1, 1], E = plus(A, rel), A2 = [9, 1], bild = E.map((p) => anker(p, A, A2, k)); if (!imGitter(bild, G18, G14)) return null;
      const kt3 = k < 1 ? '1⁄3' : '4⁄3';
      return gitterPunkte(Z(`Bilde das Dreieck mit dem Faktor k = ${kt3} ab.`, 'Die Ecke A′ ist schon gesetzt.', 'Setze B′ und C′.'),
        gitter(G18, 12, { figuren: [{ ecken: E }], punkte: [...gpunkte(E), pt('A′', A2)] }), bild.slice(1), [[E.slice(1).map((p) => anker(p, A, A2, 1 / k)), KW]], hV1E,
        { nachweis: [STRECK(E, kt3, { anker: [A, A2], gesetzt: [0] })] }); },
    () => { const a = zz(2, 5), k = zz(2, 4), lang = 2 * a * k;
      return zl(Z(`Ein Rechteck hat die Seiten a und 2a mit a = ${a} cm.`, `Es wird mit dem Faktor k vergrößert. Die lange Seite des neuen Rechtecks ist ${lang} cm.`, 'Bestimme k.'), k, [[lang / a, 'ecken-falsch-zugeordnet'], [lang - 2 * a, AD]], hV1E,
        { nachweis: [WERT(`${lang} : (2 · ${a})`)] }); },
    () => { const [k1, k2] = wahl([[2, 1.5], [1.5, 2], [3, 0.5], [2.5, 2], [0.5, 4]]);
      return luecken(Z(`Eine Figur wird zuerst mit dem Faktor ${n2t(k1)} und danach mit dem Faktor ${n2t(k2)} vergrößert oder verkleinert.`, 'Bestimme den Faktor, der beide Schritte zusammenfasst.', 'k = {{k}}'),
        { k: lk(L1(k1 * k2), [[L1(k1 + k2), AD]]) }, hV1E, { nachweis: [RG(`${n2t(k1)} · ${n2t(k2)} = {{k}}`)] }); },
    () => { const liste = [['Mit k = 1 entsteht eine gleich große Figur.', true], ['Für k zwischen 0 und 1 wird die Figur kleiner.', true],
      ['Erst mit k = 0,5 und dann mit k = 2 abgebildet, ist die Figur wieder so groß wie vorher.', true], ['Beim Vergrößern werden auch die Winkel mit k malgenommen.', false, WV],
      ['Wer jede Seite um 3 cm verlängert, vergrößert mit einem festen Faktor.', false, AD]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hV1E, { nachweis: [FREI('Längen mal k, Winkel bleiben; 0,5 · 2 = 1')] }); },
    () => { const [o, k] = wahl([[3, 2.5], [4, 1.5], [6, 0.5], [5, 1.5], [2, 3.5]]), b = o * k;
      return zl(Z(`Eine Seite der Bildfigur ist ${n2t(b)} cm lang.`, `Die Figur ist mit dem Faktor k = ${n2t(k)} entstanden.`, 'Berechne die Länge der Seite in der Originalfigur.'), L1(o), [[L1(b * k), KW], [L1(b - k), AD]], hV1E,
        { einheit: 'cm', nachweis: [WERT(`${n2t(b)} : ${n2t(k)}`)] }); },
    () => { const [a, b, c] = wahl([[4, 6, 8], [2, 4, 5], [6, 8, 10], [4, 5, 6], [2, 3, 4]]), k = 1.5, kk = kind(), falsch = c + a * 0.5;
      return urteil(Z(`${kk} vergrößert ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm mit k = 1,5.`, `Die erste Seite wird ${n2t(a * k)} cm lang, also ${n2t(a * 0.5)} cm länger.`, `${Er(kk)} macht deshalb auch die dritte Seite ${n2t(a * 0.5)} cm länger: ${n2t(falsch)} cm.`, 'Beurteile die dritte Seite.'),
        falsch, c * k, AD, [[c / k, KW], [c * k * k, SS]], hV1E, { term: `${c} · 1,5` }, 'cm'); },
  ]);

  // ================= V2: Längen, Flächeninhalte, Maßstab =================
  const hV2F = H('F', 'Zähle die Kästchen in beiden Figuren. Beim Faktor 2 passt die kleine Figur viermal in die große.',
    ['Ein Quadrat mit 1 Kästchen wird mit dem Faktor 2 zu einem Quadrat mit 4 Kästchen.', 'Maßstab 1 : 10: 3 cm im Modell sind 30 cm in Wirklichkeit.'],
    'Zähle zuerst die Kästchen der kleinen Figur. Zähle dann die Kästchen der großen Figur.');
  S(V2, 'F', [
    () => { const b = zz(1, 3), h = zz(1, 2), k = 2; const E = rechteck([1, 1], b, h), F2 = rechteck([b + 3, 1], k * b, k * h);
      return luecken(Z('Die Figur G ist eine Vergrößerung von F mit dem Faktor 2.', 'Zähle die Kästchen.', 'F hat {{a}} Kästchen.', 'G hat {{b}} Kästchen.', 'G ist {{c}}-mal so groß wie F.'),
        { a: lk(b * h), b: lk(k * k * b * h, [[k * b * h, FK]]), c: lk(4, [[2, FK]]) }, hV2F,
        { bild: gitter(G18, 8, { figuren: [{ n: 'F', ecken: E }, { n: 'G', ecken: F2 }] }), nachweis: [GFL('F', 'a'), GFL('G', 'b'), RG('{{a}} · {{c}} = {{b}}')] }); },
    () => { const m = wahl([12, 15, 18, 20, 25, 30, 40]);
      return zl(Z('Ein Spielzeugauto ist im Maßstab 1 : 10 gebaut.', `Das Modell ist ${m} cm lang.`, 'Berechne die Länge des echten Autos in cm.'), 10 * m, [[m, MV], [m + 10, AD]], hV2F,
        { einheit: 'cm', bild: fig({ punkte: { A: [0, 0], B: [m / 10, 0], C: [m / 10, m / 30], D: [0, m / 30] }, vielecke: [['A', 'B', 'C', 'D']], masse: [M('A', 'B', m)], ohneName: ['A', 'B', 'C', 'D'] }), nachweis: [WERT(`${m} · 10`)] }); },
    () => { const s = zz(2, 3), k = 2;
      return luecken(Z('Das Quadrat wird mit dem Faktor 2 vergrößert.', 'Eine Seite des neuen Quadrats hat {{a}} Kästchen.', 'Das neue Quadrat hat {{b}} Kästchen.'),
        { a: lk(k * s, [[s + k, AD]]), b: lk(k * k * s * s, [[k * s * s, FK]]) }, hV2F,
        { bild: gitter(10, 6, { figuren: [{ n: 'F', ecken: rechteck([1, 1], s, s) }] }), nachweis: [RG(`${s} · 2 = {{a}}`, '{{a}} · {{a}} = {{b}}')] }); },
    () => { const b = zz(1, 2), h = 1;
      return wahl1(Z('Das Rechteck F wird mit dem Faktor 2 vergrößert.', 'Wie oft passt F in das neue Rechteck?'), '4-mal', [['2-mal', FK], ['3-mal', AD]], hV2F,
        { bild: gitter(12, 6, { figuren: [{ n: 'F', ecken: rechteck([1, 1], b, h) }, { n: 'G', ecken: rechteck([2 * b + 3, 1], 2 * b, 2 * h) }] }), nachweis: [FAKTOR('F', 'G', null, 2), RG(`${2 * b * 2 * h} : ${b * h} = 4`)] }); },
    () => { const p = zz(3, 9);
      return zl(Z('Ein Plan hat den Maßstab 1 : 100.', `Ein Zimmer ist auf dem Plan ${p} cm lang.`, 'Berechne die Länge des Zimmers in Wirklichkeit in Metern.'), p, [[100 * p, ME], [L1(p / 100), MV]], hV2F,
        { einheit: 'm', bild: fig({ punkte: { A: [0, 0], B: [p, 0], C: [p, 2], D: [0, 2] }, vielecke: [['A', 'B', 'C', 'D']], masse: [M('A', 'B', p)], ohneName: ['A', 'B', 'C', 'D'] }), nachweis: [WERT(`${p} · 100 : 100`)] }); },
    () => { const s = 2, k = wahl([2, 3]);
      return tabelle(Z(`Das Quadrat wird mit dem Faktor ${k} vergrößert.`, 'Zähle und ergänze.'), ['', 'vorher', 'nachher'], [['Seite in Kästchen', s, L('a')], ['Fläche in Kästchen', L('b'), L('c')]],
        { a: lk(k * s, [[s + k, AD]]), b: lk(s * s), c: lk(k * k * s * s, [[k * s * s, FK]]) }, hV2F,
        { bild: gitter(12, 8, { figuren: [{ n: 'F', ecken: rechteck([1, 1], s, s) }] }), nachweis: [RG(`${s} · ${k} = {{a}}`, `${s} · ${s} = {{b}}`, '{{a}} · {{a}} = {{c}}')] }); },
  ]);
  const hV2G = H('G', 'Jede Länge wird mit dem Faktor malgenommen. Die Fläche findest du durch Zählen: Beim Faktor 2 passt die kleine Figur viermal hinein, beim Faktor 3 neunmal.',
    ['Maßstab 1 : 50: 4 cm im Modell sind 200 cm = 2 m.', 'Ein Rechteck mit 2 cm und 1 cm hat 2 cm². Mit dem Faktor 2: 4 cm und 2 cm, also 8 cm².'],
    'Berechne zuerst die neuen Längen. Berechne dann aus den neuen Längen den Flächeninhalt.');
  S(V2, 'G', [
    () => { const [l, b] = wahl([[3, 5], [2, 7], [4, 5], [3, 4], [2, 6]]), k = 2;
      return luecken(Z(`Ein Rechteck ist ${l} cm lang und ${b} cm breit.`, 'Es wird mit dem Faktor 2 vergrößert.', 'neue Länge: {{a}} cm', 'neue Breite: {{b}} cm', 'Flächeninhalt vorher: {{c}} cm²', 'Flächeninhalt nachher: {{d}} cm²'),
        { a: lk(k * l, [[l + k, AD]]), b: lk(k * b, [[b + k, AD]]), c: lk(l * b, [[2 * (l + b), UF]]), d: lk(4 * l * b, [[2 * l * b, FK]]) }, hV2G,
        { nachweis: [RG(`${l} · 2 = {{a}}`, `${b} · 2 = {{b}}`, `${l} · ${b} = {{c}}`, '{{a}} · {{b}} = {{d}}')] }); },
    () => { const m = wahl([8, 12, 14, 16, 18, 24]);
      return zl(Z('Ein Modellschiff ist im Maßstab 1 : 50 gebaut.', `Das Modell ist ${m} cm lang.`, 'Berechne die Länge des echten Schiffs in Metern.'), m / 2, [[50 * m, ME], [m + 50, AD]], hV2G,
        { einheit: 'm', nachweis: [WERT(`${m} · 50 : 100`)] }); },
    () => { const [b, h] = wahl([[2, 1], [3, 1], [2, 2], [1, 2]]), k = 3, A = b * h;
      return zl(Z(`Das Rechteck F hat ${A} Kästchen.`, 'Es wird mit dem Faktor 3 vergrößert.', 'Bestimme die Anzahl der Kästchen im neuen Rechteck.'), 9 * A, [[3 * A, FK], [(b + 3) * (h + 3), AD]], hV2G,
        { bild: gitter(G18, 9, { figuren: [{ n: 'F', ecken: rechteck([1, 1], b, h) }, { n: 'G', ecken: rechteck([b + 3, 1], 3 * b, 3 * h) }] }), nachweis: [FAKTOR('F', 'G', null, 3), RG(`${A} · 9 = ${9 * A}`), WERT(`${A} · 3 · 3`)] }); },
    () => { const k = wahl([2, 4, 6, 8]);
      return zl(Z('Eine Wanderkarte hat den Maßstab 1 : 25 000.', `Ein Weg ist auf der Karte ${k} cm lang.`, 'Berechne die Länge des Wegs in Wirklichkeit in Kilometern.'), L1(k / 4), [[25000 * k, ME], [L1(25000 / k), MV]], hV2G,
        { einheit: 'km', nachweis: [WERT(`${k} · 25000 : 100000`)] }); },
    () => { const k = wahl([2, 3]);
      return aw(Z(`Ein Rechteck wird mit dem Faktor ${k} vergrößert.`, 'Wie ändert sich der Umfang?'),
        [opt(`Er wird ${k}-mal so groß.`, true), opt(`Er wird ${k * k}-mal so groß.`, false, UF), opt(`Er wird um ${k} cm größer.`, false, AD)], hV2G,
        { bild: gitter(G18, 8, { figuren: [{ n: 'F', ecken: rechteck([1, 1], 2, 1) }, { n: 'G', ecken: rechteck([5, 1], 2 * k, k) }] }), nachweis: [FREI('Jede Seite wird k-mal so lang, also auch die Summe der Seiten')] }); },
    () => { const k = 3, kk = kind();
      return aw(Z(`${kk} vergrößert ein Rechteck mit dem Faktor 3.`, `${Er(kk)} sagt: „Das neue Rechteck hat dreimal so viel Fläche.“`, 'Beurteile die Aussage.'),
        [opt('Falsch. Es hat 9-mal so viel Fläche.', true), opt('Richtig. Der Faktor ist 3.', false, FK), opt('Falsch. Es hat 6-mal so viel Fläche.', false, AD)], hV2G,
        { bild: gitter(G18, 8, { figuren: [{ n: 'F', ecken: rechteck([1, 1], 2, 1) }, { n: 'G', ecken: rechteck([5, 1], 6, 3) }] }), nachweis: [FAKTOR('F', 'G', null, 3), RG('2 · 1 · 9 = 6 · 3')] }); },
  ]);
  const hV2M = H('M', 'Längen werden mit k malgenommen, Flächeninhalte mit k². Beim Maßstab 1 : n ist jede Länge in Wirklichkeit n-mal so lang wie im Modell.',
    'Rechne zuerst mit k oder k². Wandle dann in die gefragte Einheit um.');
  S(V2, 'M', [
    () => { const [A, k] = wahl([[12, 2.5], [8, 1.5], [20, 0.5], [6, 2.5], [16, 1.5], [40, 0.5]]), neu = A * k * k; if (Math.round(neu * 10) !== neu * 10) return null;
      return zl(Z(`Eine Figur hat den Flächeninhalt ${A} cm².`, `Sie wird mit dem Ähnlichkeitsfaktor k = ${n2t(k)} abgebildet.`, 'Berechne den Flächeninhalt der Bildfigur.'), L1(neu), [[L1(A * k), FK]], hV2M,
        { einheit: 'cm²', nachweis: [WERT(`${A} · ${n2t(k)} · ${n2t(k)}`)] }); },
    () => { const k = wahl([3, 4, 5, 6]);
      return zl(Z(`Eine Figur wird vergrößert. Ihr Flächeninhalt wird ${k * k}-mal so groß.`, 'Bestimme den Ähnlichkeitsfaktor k.'), k, [[k * k, FK], [k * k / 2, 'wurzel-halbiert']], hV2M, { nachweis: [RG(`${k} · ${k} = ${k * k}`), WERT(`√${k * k}`)] }); },
    () => { const l = wahl([17.4, 13.05, 26.1, 8.7, 21.75, 15.66]), m = Math.round((l * 100) / 87 * 10) / 10;
      if (Math.abs(m * 87 - l * 100) > 1e-6) return null;
      return luecken(Z('Eine Modelleisenbahn hat den Maßstab 1 : 87.', `Eine Lok ist in Wirklichkeit ${n2t(l)} m lang.`, 'Berechne die Länge des Modells.', 'Modell: {{a}} cm'),
        { a: lk(L1(m), [[L1(Math.round(l * 87 * 10) / 10), MV], [L1(m / 100), ME]]) }, hV2M, { nachweis: [WERT(`${n2t(l)} · 100 : 87`, 'a')] }); },
    () => { const k = wahl([2.4, 3.4, 4.6, 1.8, 5.2]);
      return zl(Z('Eine Karte hat den Maßstab 1 : 50 000.', `Eine Strecke ist auf der Karte ${n2t(k)} cm lang.`, 'Berechne ihre Länge in Wirklichkeit in Kilometern.'), L1(k / 2), [[L1(k * 50000), ME], [L1(k * 5), ME]], hV2M,
        { einheit: 'km', nachweis: [WERT(`${n2t(k)} · 50000 : 100000`)] }); },
    () => { const [a, b, c] = mische([2, 3, 4, 5]).slice(0, 3), d = wahl([6, 7, 8, 9]);
      return tabelle(Z('Ergänze die Tabelle für ähnliche Figuren.'), ['Figur', '1', '2', '3', '4'], [['Faktor für Längen', n2t(a), n2t(b), n2t(c), L('d')], ['Faktor für Flächen', L('a'), L('b'), L('c'), d * d]],
        { a: lk(L1(a * a), [[L1(2 * a), FK]]), b: lk(L1(b * b), [[L1(2 * b), FK]]), c: lk(L1(c * c), [[L1(2 * c), FK]]), d: lk(d, [[d * d / 2, FK]]) }, hV2M,
        { nachweis: [RG(`${n2t(a)} · ${n2t(a)} = {{a}}`, `${n2t(b)} · ${n2t(b)} = {{b}}`, `${n2t(c)} · ${n2t(c)} = {{c}}`, `{{d}} · {{d}} = ${d * d}`)] }); },
    () => { const k = wahl([2, 3, 4]);
      return aw(Z(`Ein Quadrat wird so vergrößert, dass sein Umfang ${k}-mal so groß wird.`, 'Wie ändert sich sein Flächeninhalt? Begründe.'),
        [opt(`Er wird ${k * k}-mal so groß, denn jede Seite wird ${k}-mal so lang.`, true), opt(`Er wird ${k}-mal so groß, denn der Faktor ist ${k}.`, false, FK),
          opt(`Er wird ${2 * k}-mal so groß, denn zwei Seiten werden länger.`, false, AD), opt('Er bleibt gleich, denn die Form bleibt gleich.', false, GF)], hV2M,
        { nachweis: [RG(`${k} · ${k} = ${k * k}`)] }); },
  ]);
  const hV2E = H('E', 'Längen wachsen mit k, Flächeninhalte mit k², Rauminhalte mit k³. Soll die Fläche n-mal so groß werden, ist k = √n.');
  S(V2, 'E', [
    () => { const s = wahl([2, 3, 4, 5]), k = 2;
      return zl(Z(`Ein Würfel hat die Kantenlänge ${s} cm.`, 'Er wird mit dem Faktor 2 vergrößert.', 'Berechne das Volumen des neuen Würfels.'), 8 * s ** 3, [[2 * s ** 3, VK], [4 * s ** 3, FK]], hV2E,
        { einheit: 'cm³', nachweis: [WERT(`(${s} · 2) · (${s} · 2) · (${s} · 2)`)] }); },
    () => { const n = wahl([2, 3, 5]);
      return aw(Z(`Eine Figur soll so vergrößert werden, dass ihr Flächeninhalt ${n === 2 ? 'doppelt' : `${n}-mal`} so groß wird.`, 'Bestimme den Ähnlichkeitsfaktor k.'),
        [opt(`k = √${n}`, true), opt(`k = ${n}`, false, FK), opt(`k = ${n * n}`, false, KW), opt(`k = ${n2t(n / 2)}`, false, 'wurzel-halbiert')], hV2E,
        { nachweis: [FREI(`k · k = ${n}, also k = √${n}`)] }); },
    () => { const [b, h] = wahl([[10, 15], [9, 13], [12, 18], [8, 10], [20, 25]]), f = wahl([4, 9]), k = Math.sqrt(f);
      return zl(Z(`Ein Foto ist ${b} cm breit und ${h} cm hoch.`, `Ein Poster davon soll ${f}-mal so viel Fläche haben.`, 'Berechne die Breite des Posters.'), b * k, [[b * f, FK], [b + f, AD]], hV2E,
        { einheit: 'cm', nachweis: [WERT(`${b} · √${f}`)] }); },
    () => { const liste = [['Bei k = 3 wird der Umfang 3-mal so groß.', true], ['Bei k = 3 wird der Flächeninhalt 6-mal so groß.', false, FK],
      ['Bei k = 0,5 wird der Flächeninhalt ein Viertel so groß.', true], ['Bei k = 2 wird das Volumen eines Würfels 4-mal so groß.', false, VK],
      ['Im Maßstab 1 : 100 ist eine Fläche in Wirklichkeit 10 000-mal so groß wie auf dem Plan.', true]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hV2E, { nachweis: [FREI('Umfang mal k, Fläche mal k², Volumen mal k³'), RG('0,5 · 0,5 = 0,25', '100 · 100 = 10000')] }); },
    () => { const [p, q] = wahl([[2.5, 2], [3, 2], [3.5, 2], [2.5, 1.5], [4, 2.5]]);
      return luecken(Z('Ein Plan hat den Maßstab 1 : 200.', `Ein Zimmer ist auf dem Plan ${n2t(p)} cm lang und ${n2t(q)} cm breit.`, 'Länge in Wirklichkeit: {{a}} m', 'Breite in Wirklichkeit: {{b}} m', 'Flächeninhalt in Wirklichkeit: {{c}} m²'),
        { a: lk(L1(p * 2), [[L1(p * 200), ME]]), b: lk(L1(q * 2), [[L1(q * 200), ME]]), c: lk(L1(p * q * 4), [[L1(p * q * 2), FK]]) }, hV2E,
        { nachweis: [RG(`${n2t(p)} · 200 : 100 = {{a}}`, `${n2t(q)} · 200 : 100 = {{b}}`, '{{a}} · {{b}} = {{c}}')] }); },
    () => { const n = wahl([10, 20, 50]), kk = kind();
      return aw(Z(`${kk} baut ein Modell im Maßstab 1 : ${n}.`, `${Er(kk)} sagt: „Die Grundfläche des Modells ist der ${n}. Teil der echten Grundfläche.“`, 'Beurteile die Aussage.'),
        [opt(`Falsch. Sie ist der ${n * n}. Teil.`, true), opt('Richtig. Das sagt der Maßstab.', false, FK), opt(`Falsch. Sie ist der ${2 * n}. Teil.`, false, AD), opt(`Falsch. Sie ist ${n}-mal so groß.`, false, MV)], hV2E,
        { nachweis: [RG(`${n} · ${n} = ${n * n}`)] }); },
  ]);

  // ================= Z1: Zentrische Streckung (Abstecher) =================
  // Das Zentrum Z und die Ecken liegen so, dass jeder Bildpunkt ein Gitterpunkt ist. Die Strahlen von Z durch die Ecken sind Hilfslinien.
  const strahlen = (Zp, E, k) => E.map((p) => ({ a: Zp, b: k >= 1 ? streck(p, Zp, k) : p, art: 'strecke', stil: 'hilfs' }));
  function streckAufgabe(niveau, k, { gesetzt = [], text, fehlerK = [], hilfen, ohneStrahlen = false, b = G18, h = G14 }) {
    const Zp = [zz(1, 4) + (k < 0 ? 6 : 0), zz(1, 3) + (k < 0 ? 4 : 0)], rel = wahl([[[1, 0], [2, 1], [0, 2]], [[1, 0], [2, 0], [1, 2]], [[2, 0], [3, 2], [1, 2]], [[1, 0], [3, 1], [2, 2]], [[2, 1], [3, 1], [2, 3]]]);
    const m = Number.isInteger(k) ? 1 : 2, E = rel.map(([x, y]) => [Zp[0] + m * x, Zp[1] + m * y]), bild = E.map((p) => streck(p, Zp, k));
    if (!ganzzahlig(bild) || !imGitter([...bild, ...E, Zp], b, h)) return null;
    const mitte = E.reduce((a, p) => [a[0] + p[0] / E.length, a[1] + p[1] / E.length], [0, 0]);
    const ps = [...E.map((p, i) => pt(namen(E.length)[i], p, ohneStrahlen ? undefined : querZumStrahl(Zp, p, mitte))), pt('Z', Zp),
      ...gesetzt.map((i) => pt(['A′', 'B′', 'C′'][i], bild[i], ohneStrahlen ? undefined : querZumStrahl(Zp, bild[i], mitte)))];
    const loesung = bild.filter((_, i) => !gesetzt.includes(i));
    const fehler = fehlerK.map(([kf, fv]) => [E.map((p) => streck(p, Zp, kf)).filter((_, i) => !gesetzt.includes(i)), fv]).filter(([pp]) => ganzzahlig(pp));
    return gitterPunkte(text, gitter(b, h, { figuren: [{ ecken: E }], punkte: ps, linien: ohneStrahlen ? [] : strahlen(Zp, E, k) }), loesung, fehler, hilfen,
      { nachweis: [STRECK(E, n2t(k), { zentrum: Zp, gesetzt })] });
  }
  const hZ1F = H('F', 'Zähle die Kästchen von Z bis zur Ecke, nach rechts und nach oben. Beim Faktor 2 gehst du von Z aus doppelt so weit.',
    ['Z bis A: 2 nach rechts und 1 nach oben. Faktor 2: A′ liegt 4 nach rechts und 2 nach oben.', 'Z bis B: 3 nach rechts und 1 nach oben. Faktor 3: B′ liegt 9 nach rechts und 3 nach oben.'],
    'Gehe von Z aus. Zähle die Kästchen bis zur Ecke. Nimm beide Zahlen mal und setze den neuen Punkt.');
  S(Z1, 'F', [
    () => streckAufgabe('F', 2, { gesetzt: [0], text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 2.', 'A′ ist schon gesetzt.', 'Setze B′ und C′.'), fehlerK: [[3, SS], [1.5, SS]], hilfen: hZ1F }),
    () => streckAufgabe('F', 2, { text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 2.', 'Setze A′, B′ und C′.'), fehlerK: [[3, SS]], hilfen: hZ1F }),
    () => streckAufgabe('F', 3, { gesetzt: [1, 2], text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 3.', 'B′ und C′ sind schon gesetzt.', 'Setze A′.'), fehlerK: [[2, SS]], hilfen: hZ1F }),
    () => { const a = zz(2, 4), k = wahl([2, 3]), Zp = [1, 2], A = [1 + a, 2], A2 = [1 + k * a, 2];
      return luecken(Z('A′ entsteht aus A durch Strecken von Z aus.', 'Von Z bis A sind es {{a}} Kästchen.', 'Von Z bis A′ sind es {{b}} Kästchen.', 'Der Faktor ist {{c}}.'),
        { a: lk(a), b: lk(k * a), c: lk(k, [[k * a - a, AD]]) }, hZ1F,
        { bild: gitter(G18, 4, { punkte: [pt('Z', Zp), pt('A', A), pt('A′', A2)], linien: [{ a: Zp, b: A2, art: 'strecke', stil: 'hilfs' }] }), nachweis: [RG('{{a}} · {{c}} = {{b}}'), WERT(`${a}`, 'a'), WERT(`${k * a}`, 'b')] }); },
    () => streckAufgabe('F', 0.5, { text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 1⁄2.', 'Die neuen Punkte liegen halb so weit von Z weg.', 'Setze A′, B′ und C′.'), fehlerK: [[2, KW]], hilfen: hZ1F }),
    () => { const Zp = [1, 1], d = wahl([[2, 1], [1, 2], [3, 1], [2, 2]]), A = [Zp[0] + d[0], Zp[1] + d[1]], k = 2;
      const kand = mische([['gut', streck(A, Zp, 2)], ['drei', streck(A, Zp, 3)], ['plus', [A[0] + 2, A[1] + 2]]]); if (new Set(kand.map(([, p]) => String(p))).size < 3) return null;
      const nm = ['P', 'Q', 'R'], fv = { drei: SS, plus: AD };
      return aw(Z('A wird vom Zentrum Z aus mit dem Faktor 2 gestreckt.', 'Welcher Punkt ist A′?'), kand.map(([w], i) => opt(`Punkt ${nm[i]}`, w === 'gut', fv[w])), hZ1F,
        { bild: gitter(12, 9, { punkte: [pt('Z', Zp), pt('A', A), ...kand.map(([, p], i) => pt(nm[i], p))], linien: [{ a: Zp, b: streck(A, Zp, 3), art: 'strecke', stil: 'hilfs' }] }),
          nachweis: [FREI(`Z ${kt(Zp)}, A ${kt(A)}, A′ ${kt(streck(A, Zp, k))}`), RG(`${d[0]} · 2 = ${2 * d[0]}`, `${d[1]} · 2 = ${2 * d[1]}`)] }); },
  ]);
  const hZ1G = H('G', 'Der Bildpunkt liegt auf dem Strahl von Z durch die Ecke. Er ist k-mal so weit von Z entfernt wie die Ecke.',
    ['Z bis A: 4 nach rechts, 2 nach oben. Faktor 1,5: 6 nach rechts, 3 nach oben.', 'Z bis A: 4 nach rechts, 6 nach oben. Faktor 0,5: 2 nach rechts, 3 nach oben.'],
    'Zähle von Z aus die Kästchen bis zur Ecke. Nimm beide Zahlen mit dem Faktor mal.');
  S(Z1, 'G', [
    () => streckAufgabe('G', 3, { gesetzt: [0], text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 3.', 'A′ ist schon gesetzt.', 'Setze B′ und C′.'), fehlerK: [[2, SS], [4, SS]], hilfen: hZ1G }),
    () => { const Zp = [1, 1], rel = wahl([[[2, 0], [4, 2], [0, 2]], [[2, 2], [4, 0], [4, 2]], [[2, 0], [2, 4], [0, 2]], [[4, 0], [2, 2], [0, 4]]]), E = rel.map(([x, y]) => [Zp[0] + x, Zp[1] + y]), bild = E.map((p) => streck(p, Zp, 1.5));
      return gitterPunkte(Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 1,5.', 'Setze A′, B′ und C′.'),
        gitter(12, 9, { figuren: [{ ecken: E }], punkte: [...gpunkte(E), pt('Z', Zp)] }), bild, [[E.map((p) => streck(p, Zp, 2)), SS], [E.map((p) => [p[0] + 1, p[1] + 1]), AD]], hZ1G,
        { nachweis: [STRECK(E, '1,5', { zentrum: Zp, gesetzt: [] })] }); },
    () => { const [a, k] = wahl([[2, 2.5], [4, 0.5], [2, 1.5], [4, 1.5], [6, 0.5], [4, 2.5]]), Zp = [1, 2], A = [1 + a, 2], A2 = [1 + k * a, 2];
      return zl(Z('A′ entsteht aus A durch Strecken vom Zentrum Z aus.', 'Bestimme den Faktor.'), L1(k), [[L1(Math.abs(k * a - a)), AD], [L1(1 / k), KW]], hZ1G,
        { bild: gitter(G18, 4, { punkte: [pt('Z', Zp), pt('A', A), pt('A′', A2)], linien: [{ a: Zp, b: k > 1 ? A2 : A, art: 'strecke', stil: 'hilfs' }] }), nachweis: [WERT(`${n2t(k * a)} : ${a}`)] }); },
    () => streckAufgabe('G', 0.5, { text: Z('Strecke das Dreieck vom Zentrum Z aus mit dem Faktor 0,5.', 'Setze A′, B′ und C′.'), fehlerK: [[2, KW]], hilfen: hZ1G }),
    () => { const [a, k] = wahl([[4, 1.5], [6, 1.5], [2, 2.5], [4, 2.5], [8, 0.5], [6, 0.5]]);
      return luecken(Z(`Der Punkt A ist ${a} Kästchen vom Zentrum Z entfernt.`, `Er wird mit dem Faktor ${n2t(k)} gestreckt.`, 'Ergänze: A′ ist {{a}} Kästchen von Z entfernt.', 'Der Abstand zwischen A und A′ beträgt {{b}} Kästchen.'),
        { a: lk(L1(k * a), [[L1(a + k), AD]]), b: lk(L1(Math.abs(k * a - a)), [[L1(k * a), SS]]) }, hZ1G,
        { bild: gitter(G18, 4, { punkte: [pt('Z', [1, 2]), pt('A', [1 + a, 2])], linien: [{ a: [1, 2], b: [17, 2], art: 'strahl', stil: 'hilfs' }] }), nachweis: [RG(`${a} · ${n2t(k)} = {{a}}`, k > 1 ? `{{a}} − ${a} = {{b}}` : `${a} − {{a}} = {{b}}`)] }); },
    () => { const Zp = [1, 1], a = wahl([3, 4]), A = [1 + a, 1], A2 = [3 + a, 1], kk = kind(); // a = 2 ginge nicht: Dann wäre „zwei Kästchen hinter A“ richtig.
      return aw(Z(`${kk} soll A vom Zentrum Z aus mit dem Faktor 2 strecken.`, `${Er(kk)} setzt A′ zwei Kästchen hinter A.`, 'Beurteile.'),
        [opt(`Falsch. A′ muss ${2 * a} Kästchen von Z entfernt sein.`, true), opt('Richtig. A′ liegt auf dem Strahl von Z durch A.', false, AD), opt(`Falsch. A′ muss ${a + 2} Kästchen hinter A liegen.`, false, SS)], hZ1G,
        { bild: gitter(12, 4, { punkte: [pt('Z', Zp), pt('A', A), pt('A′', A2)], linien: [{ a: Zp, b: [11, 1], art: 'strahl', stil: 'hilfs' }] }), nachweis: [RG(`${a} · 2 = ${2 * a}`), FREI(`${kk}s A′ ist ${a + 2} Kästchen von Z entfernt`)] }); },
  ]);
  const hZ1M = H('M', 'Bei der zentrischen Streckung liegt der Bildpunkt auf der Geraden durch das Streckzentrum Z und die Ecke. Bei negativem Streckfaktor liegt er auf der anderen Seite von Z.',
    'Bestimme den Weg von Z zur Ecke in Kästchen. Nimm beide Zahlen mit dem Streckfaktor mal, auch mit seinem Vorzeichen.');
  S(Z1, 'M', [
    () => streckAufgabe('M', -1, { text: Z('Strecke das Dreieck vom Streckzentrum Z aus mit dem Streckfaktor k = −1.', 'Setze A′, B′ und C′.'), fehlerK: [[1, VZ], [2, SS]], hilfen: hZ1M, ohneStrahlen: true }),
    () => streckAufgabe('M', -2, { text: Z('Strecke das Dreieck vom Streckzentrum Z aus mit dem Streckfaktor k = −2.', 'Setze A′, B′ und C′.'), fehlerK: [[2, VZ], [-1, SS]], hilfen: hZ1M, ohneStrahlen: true }),
    () => { const [a, k] = wahl([[2, -1.5], [4, -0.5], [2, -2.5], [4, -1.5], [6, -0.5], [2, -2]]), Zp = [9, 2], A = [9 + a, 2], A2 = [9 + k * a, 2];
      return zl(Z('A′ entsteht aus A durch eine zentrische Streckung mit dem Streckzentrum Z.', 'Bestimme den Streckfaktor k.'), L1(k), [[L1(-k), VZ], [L1(1 / k), KW]], hZ1M,
        { bild: gitter(G18, 4, { punkte: [pt('Z', Zp), pt('A', A), pt('A′', A2)], linien: [{ a: A2, b: A, art: 'strecke', stil: 'hilfs' }] }), nachweis: [WERT(`${n2t(k * a)} : ${a}`)] }); },
    () => streckAufgabe('M', 2.5, { gesetzt: [0], text: Z('Strecke das Dreieck vom Streckzentrum Z aus mit dem Streckfaktor k = 2,5.', 'A′ ist schon gesetzt.', 'Setze B′ und C′.'), fehlerK: [[2, SS], [3, SS]], hilfen: hZ1M, b: G18, h: G14 }),
    () => { const Zp = [zz(1, 3), zz(1, 3)], C = [Zp[0] + zz(1, 3), Zp[1] + zz(1, 3)], k = wahl([2, 3]), C2 = streck(C, Zp, k), A = [Zp[0] + 2, Zp[1]], B = [Zp[0] + 1, Zp[1] + 2];
      if (String(C) === String(B)) return null;
      return luecken(Z(`Im Heft: Zeichne ein Koordinatensystem. Zeichne das Dreieck mit A${kt(A)}, B${kt(B)}, C${kt(C)} und das Streckzentrum Z${kt(Zp)}.`, `Strecke das Dreieck mit k = ${k}.`, 'Gib die Koordinaten von C′ an: C′({{x}}|{{y}})'),
        { x: lk(C2[0], [[C2[1], 'koord-vertauscht'], [C[0] + k, AD]]), y: lk(C2[1], [[C[1] + k, AD]]) }, hZ1M, { nachweis: [BILDP(C, Zp, k)] }); },
    () => { const liste = [['Bildfigur und Originalfigur sind ähnlich.', true], ['Die Winkel bleiben gleich groß.', true], ['Bei k = −1 liegt A′ auf der anderen Seite von Z, gleich weit entfernt.', true],
      ['Bei k = 2 wird auch der Flächeninhalt doppelt so groß.', false, FK], ['Bei negativem Streckfaktor wird die Figur immer kleiner.', false, VZ]], l = mische(liste).slice(0, 4);
      return aussagen(AUFTRAG_AUSSAGEN(l), l, hZ1M, { nachweis: [FREI('Längen mal |k|, Winkel bleiben, Fläche mal k²')] }); },
  ]);
  const hZ1E = H('E', 'Für Z und das Bild A′ von A gilt: Der Weg von Z nach A′ ist k-mal der Weg von Z nach A. Ein negatives k dreht die Richtung um, zwei Streckungen nacheinander ergeben das Produkt der Faktoren.');
  S(Z1, 'E', [
    () => streckAufgabe('E', -0.5, { text: Z('Strecke das Dreieck vom Streckzentrum Z aus mit k = −0,5.', 'Setze A′, B′ und C′.'), fehlerK: [[0.5, VZ], [-2, KW]], hilfen: hZ1E, ohneStrahlen: true }),
    () => { const Zp = [zz(1, 3), zz(1, 3)], rel = wahl([[[1, 0], [2, 1], [0, 2]], [[1, 0], [2, 0], [1, 2]], [[1, 1], [3, 1], [1, 2]]]), k = 2;
      const E = rel.map(([x, y]) => [Zp[0] + x, Zp[1] + y]), bild = E.map((p) => streck(p, Zp, k)); if (!imGitter(bild, G18, G14)) return null;
      return gitterPunkte(Z('Die Figur G ist das Bild von F bei einer zentrischen Streckung mit k = 2.', 'Setze das Streckzentrum Z.'),
        gitter(G18, 12, { figuren: [{ n: 'F', ecken: E }, { n: 'G', ecken: bild }] }), [Zp], [], hZ1E, { nachweis: [ZENTRUM('F', 'G', 2)] }); },
    () => { const Zp = [0, 0], B = wahl([[2, 3], [3, -2], [-2, 4], [4, 1], [-3, -1]]), k = wahl([-1.5, -2, -0.5, 2.5]), B2 = streck(B, Zp, k);
      if (!ganzzahlig([B2])) return null;
      return luecken(Z(`Im Heft: Zeichne ein Koordinatensystem mit dem Punkt B${kt(B)} und dem Streckzentrum Z(0|0).`, `Strecke B mit k = ${n2t(k)}.`, 'Gib die Koordinaten von B′ an: B′({{x}}|{{y}})'),
        { x: lk(B2[0], [[-B2[0], VZ]]), y: lk(B2[1], [[-B2[1], VZ]]) }, hZ1E, { nachweis: [BILDP(B, Zp, k)] }); },
    () => { const A = wahl([[2, 4], [4, 2], [2, 6], [6, 4], [4, 8]]), k = wahl([-1.5, -0.5, 2.5, -2.5]), A2 = streck(A, [0, 0], k); if (!ganzzahlig([A2])) return null;
      return zl(Z(`Bei einer zentrischen Streckung mit Z(0|0) wird A${kt(A)} auf A′${kt(A2)} abgebildet.`, 'Bestimme den Streckfaktor k.'), L1(k), [[L1(-k), VZ], [L1(1 / k), KW]], hZ1E,
        { nachweis: [WERT(`${n2t(A2[0])} : ${n2t(A[0])}`), WERT(`${n2t(A2[1])} : ${n2t(A[1])}`)] }); },
    () => { const F = wahl([3, 4, 5, 6]), k = wahl([-3, -2, 3]);
      return luecken(Z(`Ein Dreieck hat den Flächeninhalt ${F} cm².`, `Es wird mit k = ${n2t(k)} zentrisch gestreckt.`, 'Flächeninhalt der Bildfigur: {{a}} cm²'),
        { a: lk(F * k * k, [[F * Math.abs(k), FK]]) }, hZ1E, { nachweis: [RG(`${F} · ${kn(k)} · ${kn(k)} = {{a}}`)] }); },
    () => { const [k1, k2] = wahl([[2, -0.5], [-2, 0.5], [4, -0.25], [-3, 1 / 3]]), kk = kind(), k2t = k2 === 1 / 3 ? '1⁄3' : n2t(k2);
      return aw(Z(`${kk} streckt eine Figur zweimal vom selben Zentrum Z aus: erst mit k = ${n2t(k1)}, dann mit k = ${k2t}.`, `${Er(kk)} sagt: „Danach liegt die Figur wieder genau an ihrem alten Platz.“`, 'Beurteile die Aussage.'),
        [opt('Falsch. Zusammen ist k = −1, die Figur liegt gespiegelt auf der anderen Seite von Z.', true), opt('Richtig. Die beiden Streckungen heben sich auf.', false, VZ),
          opt(`Falsch. Zusammen ist k = ${n2t(Math.round((k1 + k2) * 100) / 100)}.`, false, AD), opt('Falsch. Die Figur ist danach doppelt so groß.', false, SS)], hZ1E,
        { nachweis: [RG(`${kn(k1)} · ${k2 === 1 / 3 ? '1⁄3' : kn(k2)} = −1`)] }); },
  ]);
}
