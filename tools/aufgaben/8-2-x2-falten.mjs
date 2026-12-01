// Aufgaben zum Abstecher 8.2.X2 „Formeln durch Falten“ (ADR 0069).
// Fragerunde mit Nils (2026-12-01): Das Falten steht als Bildfolge da (Figur mit Faltlinien, gefaltetes Rechteck), es gibt keinen Auftrag zum echten Falten.
// Dreieck: Spitze auf die Grundseite, dann die beiden Ecken unten nach innen. Es entsteht ein Rechteck in zwei Lagen, halb so lang und halb so hoch.
// Trapez: obere Seite auf die untere, dann die Ecken unten nach innen. Das Rechteck ist {a+c⁄2} lang und {h⁄2} hoch.
// Drachenviereck und Raute: alle vier Ecken zur Mitte. Das Rechteck hat die Seiten {e⁄2} und {f⁄2}.
// In jedem Fall liegt das Rechteck in zwei Lagen: Die Figur ist doppelt so groß wie das Rechteck. Faltlinien sind gestrichelt.

import { S, H, zz, wahl, mische, Z, opt, auswahl, luecken, kind, LF, Q, T, ganz, lk, fl, lg, NB, NF, FREI, URTEIL, rasterBild, skizze, HV, SV, TS, dz, r1 } from './8-2-flaechen.mjs';
import { ordnen, zuordnen } from '../werkzeug.mjs';

const N1 = '8.2.X2-N1', LV = 'falten-lage-vergessen';
const L = (x, e = 'cm') => T(Math.round(x * LF[e]), e);
const F = (x, e = 'cm') => T(Math.round(x * LF[e] ** 2), Q(e));
const ml = (x) => Math.round(x * 10), ma = (x) => Math.round(x * 100);
const nz = (x) => (ganz(x) ? x : dz(x));

// ---------- Bilder ----------
// Dreieck mit Grundseite g, Höhe h und Spitze über s: drei Faltlinien. masse: Grundseite und Höhe beschriftet. pfeil: Die Spitze wandert auf die Grundseite.
function dreieckSt(g, h, s, { masse = false, pfeil = true, n = null } = {}) {
  const l = s / 2, r = (s + g) / 2;
  return { ...(n ? { n } : {}), teile: [{ ecken: [[0, 0], [g, 0], [s, h]] }], trenn: [[[l, h / 2], [r, h / 2]], [[l, 0], [l, h / 2]], [[r, 0], [r, h / 2]]],
    hoehen: masse ? [{ p: [s, h], q: [s, 0], an: [[0, 0], [g, 0]], text: L(h), bei: 0.75 }] : [], masse: masse ? [{ p: [0, 0], q: [g, 0], text: L(g) }] : [], ...(pfeil && !masse ? { pfeile: [[[s, h * 0.9], [s, h * 0.12]]] } : {}) };
}
const dreieckRechteck = (g, h, s, n) => ({ ...(n ? { n } : {}), teile: [{ ecken: [[s / 2, 0], [(s + g) / 2, 0], [(s + g) / 2, h / 2], [s / 2, h / 2]] }], hoehen: [], masse: [] });
// Trapez mit a unten, c oben, Höhe h, linker Überstand s.
function trapezSt(a, c, h, s, { masse = false, n = null } = {}) {
  const l = s / 2, r = (a + s + c) / 2;
  return { ...(n ? { n } : {}), teile: [{ ecken: [[0, 0], [a, 0], [s + c, h], [s, h]] }], trenn: [[[l, h / 2], [r, h / 2]], [[l, 0], [l, h / 2]], [[r, 0], [r, h / 2]]],
    hoehen: masse ? [{ p: [s, h], q: [s, 0], an: [[0, 0], [a, 0]], text: L(h), bei: 0.75 }] : [], masse: masse ? [{ p: [0, 0], q: [a, 0], text: L(a) }, { p: [s, h], q: [s + c, h], text: L(c) }] : [], ...(masse ? {} : { pfeile: [[[s + c / 2, h * 0.92], [s + c / 2, h * 0.12]]] }) };
}
const trapezRechteck = (a, c, h, s, n) => ({ ...(n ? { n } : {}), teile: [{ ecken: [[s / 2, 0], [(a + s + c) / 2, 0], [(a + s + c) / 2, h / 2], [s / 2, h / 2]] }], hoehen: [], masse: [] });
// Drachenviereck oder Raute mit den Diagonalen e (unten nach oben, Abschnitte lo und up) und f = 2 · hb: vier Faltlinien durch die Seitenmitten.
function drachenSt(hb, lo, up, { masse = true } = {}) {
  const E = lo + up, px = Math.min(360 / (2 * hb), 220 / E), m = [[hb / 2, lo / 2], [hb / 2, lo + up / 2], [-hb / 2, lo + up / 2], [-hb / 2, lo / 2]];
  return { teile: [{ ecken: [[0, 0], [hb, lo], [0, E], [-hb, lo]] }], trenn: m.map((p, i) => [p, m[(i + 1) % 4]]), hoehen: [],
    masse: masse ? [{ p: [0, 0], q: [0, E], linie: 'diagonale', text: L(E), seite: 1, bei: (lo - 17 / px) / E }, { p: [-hb, lo], q: [hb, lo], linie: 'diagonale', text: L(2 * hb), seite: -1, bei: 0.5 + (4.3 * L(2 * hb).length + 13) / (px * 2 * hb) }] : [] };
}
// Maße am Raster: Grundseite und Höhe gerade, Spitze über einer geraden Stelle im Inneren.
const rasterDreieck = () => { const g = wahl([4, 6, 8]), h = wahl([2, 4, 6].filter((x) => x !== g)), s = wahl([2, 4, 6].filter((x) => x < g)); return { g, h, s }; };
const rasterTrapez = () => { const c = wahl([2, 4]), s = 2, a = c + s + wahl([2, 4]), h = wahl([2, 4]); return { a, c, h, s }; };
const zweiBild = (A, B) => rasterBild([A, B]);

const BSP = ['Dreieck mit g = 8 cm und h = 6 cm: Das Rechteck ist 4 cm lang und 3 cm hoch. Es hat 12 cm². Zwei Lagen sind 24 cm².', 'Dreieck mit g = 10 cm und h = 4 cm: Das Rechteck ist 5 cm lang und 2 cm hoch. Es hat 10 cm². Zwei Lagen sind 20 cm².', 'Dreieck mit g = 6 cm und h = 6 cm: Das Rechteck ist 3 cm lang und 3 cm hoch. Es hat 9 cm². Zwei Lagen sind 18 cm².'];
const hF = (n, schritt) => H(n, n === 'E' ? 'Das gefaltete Rechteck liegt in zwei Lagen. Die Figur ist doppelt so groß wie das Rechteck.' : n === 'M' ? 'Beim Falten halbieren sich Länge und Höhe. Das Rechteck liegt in zwei Lagen.' : 'Das Rechteck ist halb so lang und halb so hoch wie das Dreieck. Es liegt in zwei Lagen.', BSP, schritt ?? (n === 'M' ? 'Rechne zuerst das Rechteck aus. Verdopple dann für die zwei Lagen.' : 'Die gestrichelten Linien sind die Faltlinien. An ihnen wird das Papier umgeknickt.'));

export function falten8() {
  S(N1, 'F', [
    () => { const { g, h, s } = rasterDreieck(), bild = zweiBild(dreieckSt(g, h, s, { n: 'A' }), dreieckRechteck(g, h, s, 'B')); if (!bild) return null;
      return luecken(Z('Das Dreieck A wird an den Faltlinien gefaltet.', 'Es entsteht das Rechteck B.', 'Lies die Maße vom Rechteck ab.', 'Länge: {{a}} cm', 'Höhe: {{b}} cm'), { a: lk(g / 2, [[g, HV]]), b: lk(h / 2, [[h, HV]]) }, hF('F', 'Zähle die Kästchen am Rechteck B: erst unten entlang, dann nach oben.'), { bild, nachweis: [NB('inhalt', F(g * h / 2), 'A'), NB('inhalt', F(g * h / 4), 'B'), `${L(g / 2)} · ${L(h / 2)} = ${F(g * h / 4)}`] }); },
    () => { const { g, h, s } = rasterDreieck(), bild = zweiBild(dreieckSt(g, h, s, { n: 'A' }), dreieckRechteck(g, h, s, 'B')); if (!bild) return null; const r = g * h / 4;
      return luecken(Z('Das Dreieck A wird an den Faltlinien gefaltet.', 'Es entsteht das Rechteck B in zwei Lagen.', 'Bestimme beide Flächeninhalte.', 'Flächeninhalt vom Rechteck B: {{r}} cm²', 'Flächeninhalt vom Dreieck A: {{A}} cm²'), { r: lk(r, [[2 * r, SV]]), A: lk(2 * r, [[r, LV], [4 * r, HV]]) }, hF('F', 'Zähle die Kästchen im Rechteck B. Zwei Lagen sind doppelt so viel.'), { bild, nachweis: [NB('inhalt', F(r), 'B'), `2 · ${F(r)} = ${F(2 * r)}`, NB('inhalt', F(2 * r), 'A')] }); },
    () => { const { g, h, s } = rasterDreieck(); const bild = rasterBild([dreieckSt(g, h, s)]); if (!bild) return null;
      return auswahl(Z('Das Dreieck wird an den Faltlinien gefaltet.', 'Zuerst kommt die Spitze auf die Grundseite.', 'Dann kommen die beiden Ecken unten nach innen.', 'Kreuze an, welche Figur entsteht.'), [opt('ein Rechteck', true), opt('ein Dreieck'), opt('ein Trapez', false, SV)], hF('F', 'Verfolge die Faltlinien: eine liegt quer, zwei stehen senkrecht auf der Grundseite.'), { bild, nachweis: [FREI('Die drei Faltlinien und die Grundseite begrenzen ein Rechteck.')] }); },
    () => { const h = wahl([4, 6]), s = wahl([2]), g = 4, falsch = { teile: [{ ecken: [[0, 0], [g / 2, 0], [g / 2, h], [0, h]] }], hoehen: [], masse: [] }, tausch = zz(0, 1) === 1;
      const R = dreieckRechteck(g, h, s), bild = rasterBild([dreieckSt(g, h, s, { n: 'A' }), { ...(tausch ? falsch : R), n: 'B' }, { ...(tausch ? R : falsch), n: 'C' }]); if (!bild) return null;
      return auswahl(Z('Das Dreieck A wird an den Faltlinien gefaltet.', 'Kreuze an, welches Rechteck entsteht.'), [opt('das Rechteck B', !tausch, tausch ? HV : undefined), opt('das Rechteck C', tausch, tausch ? undefined : HV), opt('keins von beiden')], hF('F', 'Das Rechteck ist halb so hoch wie das Dreieck. Vergleiche die Höhen.'), { bild, nachweis: [FREI('Das gefaltete Rechteck ist halb so lang und halb so hoch wie das Dreieck.'), NB('inhalt', F(g * h / 4), tausch ? 'C' : 'B')] }); },
    () => { const { g, h, s } = rasterDreieck(), bild = rasterBild([dreieckSt(g, h, s)]); if (!bild) return null;
      return ordnen(Z('Das Dreieck wird gefaltet.', 'So findest du seinen Flächeninhalt.', 'Ordne die Schritte.'), ['Die Spitze auf die Grundseite falten.', 'Die beiden Ecken unten nach innen falten.', 'Das Rechteck ausmessen und berechnen.', 'Das Ergebnis für die zwei Lagen verdoppeln.'], hF('F', 'Erst wird gefaltet, dann gemessen, dann gerechnet.'), { bild, nachweis: [FREI('Falten von oben, dann von den Seiten, dann messen, dann verdoppeln.')] }); },
    () => { const g = 2 * zz(3, 7), h = 2 * wahl([2, 3, 4].filter((x) => 2 * x < g)), s = 2 * zz(1, g / 2 - 1);
      return luecken(Z('Das Dreieck wird an den Faltlinien gefaltet.', 'Das Rechteck ist halb so lang und halb so hoch wie das Dreieck.', 'Bestimme die Maße vom Rechteck.', 'Länge vom Rechteck: {{a}} cm', 'Höhe vom Rechteck: {{b}} cm'), { a: lk(g / 2, [[g, HV], [2 * g, HV]]), b: lk(h / 2, [[h, HV], [2 * h, HV]]) }, hF('F', 'Halbiere die Grundseite. Halbiere die Höhe.'), { bild: skizze([dreieckSt(g, h, s, { masse: true })]), nachweis: [NB('inhalt', F(g * h / 2)), `${L(g)} : 2 = ${L(g / 2)}`, `${L(h)} : 2 = ${L(h / 2)}`] }); },
  ]);

  S(N1, 'G', [
    () => { const g = 2 * zz(3, 8), h = 2 * wahl([2, 3, 4, 5].filter((x) => 2 * x < g)), s = 2 * zz(1, g / 2 - 1), r = g * h / 4;
      return luecken(Z('Das Dreieck wird zu einem Rechteck gefaltet.', 'Das Rechteck liegt in zwei Lagen.', 'Bestimme beide Flächeninhalte.', 'Flächeninhalt vom Rechteck: {{r}} cm²', 'Flächeninhalt vom Dreieck: {{A}} cm²'), { r: lk(r, [[2 * r, SV], [g * h, HV]]), A: lk(2 * r, [[r, LV], [g * h, HV]]) }, hF('G'), { bild: skizze([dreieckSt(g, h, s, { masse: true })]), nachweis: [`${L(g)} : 2 = ${L(g / 2)}`, `${L(h)} : 2 = ${L(h / 2)}`, `${L(g / 2)} · ${L(h / 2)} = ${F(r)}`, `2 · ${F(r)} = ${F(2 * r)}`, NB('inhalt', F(2 * r))] }); },
    () => { const { a, c, h, s } = rasterTrapez(), bild = zweiBild(trapezSt(a, c, h, s, { n: 'A' }), trapezRechteck(a, c, h, s, 'B')); if (!bild) return null; const r = ((a + c) / 2) * (h / 2);
      return luecken(Z('Das Trapez A wird an den Faltlinien gefaltet.', 'Es entsteht das Rechteck B in zwei Lagen.', 'Bestimme die Maße und den Flächeninhalt.', 'Länge vom Rechteck B: {{a}} cm', 'Höhe vom Rechteck B: {{b}} cm', 'Flächeninhalt vom Trapez A: {{A}} cm²'), { a: lk((a + c) / 2, [[a, TS], [a + c, HV]]), b: lk(h / 2, [[h, HV]]), A: lk(2 * r, [[r, LV]]) },
        H('G', 'Das Rechteck ist halb so hoch wie das Trapez. Es liegt in zwei Lagen.', ['Rechteck mit 5 cm und 2 cm: 5 cm · 2 cm = 10 cm². Zwei Lagen sind 20 cm².', 'Rechteck mit 4 cm und 3 cm: 4 cm · 3 cm = 12 cm². Zwei Lagen sind 24 cm².', 'Rechteck mit 6 cm und 1 cm: 6 cm · 1 cm = 6 cm². Zwei Lagen sind 12 cm².'], 'Zähle die Kästchen am Rechteck B. Rechne Länge mal Höhe und verdopple.'),
        { bild, nachweis: [NB('inhalt', F(r), 'B'), `${L((a + c) / 2)} · ${L(h / 2)} = ${F(r)}`, `2 · ${F(r)} = ${F(2 * r)}`, NB('inhalt', F(2 * r), 'A')] }); },
    () => { const gs = mische([8, 10, 12, 14, 6]).slice(0, 3), hs = mische([4, 6, 8, 10, 2]).slice(0, 3); if (new Set(gs.map((g, i) => `${g / 2}|${hs[i] / 2}`)).size < 3) return null;
      return zuordnen(Z('Jedes Dreieck wird zu einem Rechteck gefaltet.', 'Ordne jedem Dreieck sein Rechteck zu.'), gs.map((g, i) => [`g = ${g} cm, h = ${hs[i]} cm`, `${g / 2} cm lang, ${hs[i] / 2} cm hoch`]), hF('G', 'Halbiere die Grundseite und halbiere die Höhe.'), { nachweis: [FREI('Länge g : 2, Höhe h : 2')] }); },
    () => { const raute = zz(0, 1) === 1, hb = zz(2, 5), up = zz(2, 4), lo = raute ? up : up + 2 * zz(1, 2), E = lo + up, Fd = 2 * hb; if (E / Fd > 2 || Fd / E > 2 || (raute && hb === up)) return null; const name = raute ? 'der Raute' : 'vom Drachenviereck';
      return auswahl(Z(`Die vier Ecken ${name} werden zur Mitte gefaltet.`, 'Es entsteht ein Rechteck.', 'Kreuze an, welche Seiten das Rechteck hat.'), [opt(`${L(E / 2)} und ${L(Fd / 2)}`, true), opt(`${L(E)} und ${L(Fd)}`, false, HV), opt(`${L(E / 2)} und ${L(Fd)}`, false, HV)], H('G', 'Jede Faltlinie liegt in der Mitte zwischen einer Ecke und der Kreuzung der Diagonalen.', ['Diagonalen 8 cm und 6 cm: Das Rechteck hat die Seiten 4 cm und 3 cm.', 'Diagonalen 10 cm und 4 cm: Das Rechteck hat die Seiten 5 cm und 2 cm.', 'Diagonalen 12 cm und 8 cm: Das Rechteck hat die Seiten 6 cm und 4 cm.'], 'Halbiere beide Diagonalen.'),
        { bild: skizze([drachenSt(hb, lo, up)]), nachweis: [FREI('Die Seiten vom Rechteck sind die halben Diagonalen.'), NB('inhalt', F(E * Fd / 2))] }); },
    () => { const g = 2 * zz(3, 8), h = 2 * wahl([2, 3, 4, 5].filter((x) => 2 * x < g)), kn = kind(), stimmt = zz(1, 3) === 1, r = g * h / 4;
      return auswahl(Z(`${kn} faltet ein Dreieck mit g = ${L(g)} und h = ${L(h)}.`, `Das Rechteck ist ${L(g / 2)} lang und ${L(h / 2)} hoch.`, `${kn} rechnet für das Dreieck:`, stimmt ? `A = 2 · ${L(g / 2)} · ${L(h / 2)} = ${F(2 * r)}` : `A = ${L(g / 2)} · ${L(h / 2)} = ${F(r)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(r)}.`, false, LV), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(4 * r)}.`, false, HV)]
          : [opt('Die Rechnung stimmt.', false, LV), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(2 * r)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(4 * r)}.`, false, HV)],
        hF('G', 'Das Rechteck liegt in zwei Lagen. Eine Lage ist nur das halbe Dreieck.'), { nachweis: [`${L(g / 2)} · ${L(h / 2)} = ${F(r)}`, `2 · ${F(r)} = ${F(2 * r)}`, NF('dreieck', { g: L(g), h: L(h) }, 'inhalt', F(2 * r)), URTEIL(stimmt, stimmt ? null : F(2 * r))] }); },
    () => { const g = 2 * zz(3, 7), h = 2 * wahl([2, 3, 4].filter((x) => 2 * x < g)), s = 2 * zz(1, g / 2 - 1);
      return auswahl(Z('Das Dreieck wird zu einem Rechteck gefaltet.', 'Das Rechteck ist halb so lang wie g und halb so hoch wie h.', 'Es liegt in zwei Lagen.', 'Kreuze die passende Formel für das Dreieck an.'), [opt('A = 2 · {g⁄2} · {h⁄2}', true), opt('A = {g⁄2} · {h⁄2}', false, LV), opt('A = 2 · g · h', false, HV)], hF('G', 'Schreibe zuerst das Rechteck auf: halbe Grundseite mal halbe Höhe. Nimm es dann zweimal.'),
        { bild: skizze([{ ...dreieckSt(g, h, s, { masse: true }), hoehen: [{ p: [s, h], q: [s, 0], an: [[0, 0], [g, 0]], text: 'h', bei: 0.75 }], masse: [{ p: [0, 0], q: [g, 0], text: 'g' }] }]), nachweis: [FREI('Zwei Lagen vom Rechteck mit den Seiten g : 2 und h : 2')] }); },
  ]);

  S(N1, 'M', [
    () => { const g = wahl([7, 9, 11, 13]), h = wahl([3, 5, 7].filter((x) => x < g)), r = g * h / 4;
      return fl('M', `Ein Dreieck mit g = ${L(g)} und h = ${L(h)} wird zu einem Rechteck in zwei Lagen gefaltet. Berechne den Flächeninhalt von einer Lage.`, ma(r), 'cm', [[ma(2 * r), SV], [ma(4 * r), HV]], hF('M'), { nachweis: [`${L(g)} : 2 = ${L(g / 2)}`, `${L(h)} : 2 = ${L(h / 2)}`, `${L(g / 2)} · ${L(h / 2)} = ${F(r)}`, NF('rechteck', { a: L(g / 2), b: L(h / 2) }, 'inhalt', F(r))] }); },
    () => { const c = zz(2, 6), s = 2, a = c + s + zz(2, 6), h = wahl([4, 6]), m = (a + c) / 2; if (a / h > 3.4) return null;
      return lg('M', 'Das Trapez wird an den Faltlinien zu einem Rechteck gefaltet. Berechne die Länge vom Rechteck.', ml(m), 'cm', [[ml(a + c), HV], [ml(a / 2), TS], [ml(a), TS]], H('M', 'Beim Falten kommt die obere Seite auf die untere. Das Rechteck ist so lang wie die Hälfte von beiden Seiten zusammen.', null, 'Addiere a und c. Halbiere die Summe.'),
        { bild: skizze([trapezSt(a, c, h, s, { masse: true })]), nachweis: [NB('inhalt', F((a + c) * h / 2)), `${L(a)} + ${L(c)} = ${L(a + c)}`, `${L(a + c)} : 2 = ${L(m)}`] }); },
    () => { const a = zz(4, 9), b = wahl([2.5, 3.5, 4.5, 1.5].filter((x) => x < a)), r = a * b;
      return fl('M', `Ein Dreieck wird zu einem Rechteck in zwei Lagen gefaltet. Das Rechteck ist ${L(a)} lang und ${L(b)} hoch. Berechne den Flächeninhalt vom Dreieck.`, ma(2 * r), 'cm', [[ma(r), LV], [ma(4 * r), HV]], hF('M'), { nachweis: [`${L(a)} · ${L(b)} = ${F(r)}`, NF('rechteck', { a: L(a), b: L(b) }, 'inhalt', F(r)), `2 · ${F(r)} = ${F(2 * r)}`] }); },
    () => { const a = wahl([3.5, 4.5, 5.5, 6.5, 7.5]), b = zz(2, 5);
      return lg('M', `Ein Dreieck wird zu einem Rechteck gefaltet. Das Rechteck ist ${L(a)} lang und ${L(b)} hoch. Gib die Grundseite vom Dreieck an.`, ml(2 * a), 'cm', [[ml(a), HV], [ml(a / 2), HV], [ml(2 * b), 'sach-falsche-rechnung']], H('M', 'Das Rechteck ist halb so lang wie die Grundseite. Rechne rückwärts.', null, 'Verdopple die Länge vom Rechteck.'), { nachweis: [FREI('Die Länge vom Rechteck ist die halbe Grundseite.'), `2 · ${L(a)} = ${L(2 * a)}`] }); },
    () => auswahl('Ein Trapez wird gefaltet. Das Rechteck ist {a+c⁄2} lang und {h⁄2} hoch und liegt in zwei Lagen. Kreuze die passende Formel für das Trapez an.', mische([opt('A = 2 · {a+c⁄2} · {h⁄2}', true), opt('A = {a+c⁄2} · {h⁄2}', false, LV), opt('A = (a + c) · h', false, HV), opt('A = 2 · {a⁄2} · {h⁄2}', false, TS)]),
      H('M', 'Schreibe zuerst den Flächeninhalt vom Rechteck auf: Länge mal Höhe. Nimm ihn dann zweimal.', null, 'Prüfe mit Zahlen: Für a = 6, c = 2 und h = 4 hat das Trapez 16.'), { nachweis: [FREI('Zwei Lagen vom Rechteck mit den Seiten (a + c) : 2 und h : 2')] }),
    () => { const hb = wahl([2.5, 3, 3.5, 4]), up = wahl([2, 3]), lo = up + wahl([2, 4]), E = lo + up, Fd = 2 * hb; if (E / Fd > 2 || Fd / E > 2) return null; const r = (E / 2) * (Fd / 2);
      return luecken(`Rechne im Heft: Das Drachenviereck hat die Diagonalen e = ${L(E)} und f = ${L(Fd)}. Alle vier Ecken werden zur Mitte gefaltet. Es entsteht ein Rechteck in zwei Lagen.\nSeiten vom Rechteck: {{a}} cm und {{b}} cm\nFlächeninhalt vom Drachenviereck: {{A}} cm²`, { a: lk(nz(E / 2), [[E, HV]]), b: lk(nz(Fd / 2), [[Fd, HV]]), A: lk(nz(2 * r), [[nz(r), LV], [nz(4 * r), HV]]) },
        H('M', 'Die Seiten vom Rechteck sind die halben Diagonalen. Das Rechteck liegt in zwei Lagen.', null, 'Halbiere e und f. Rechne das Rechteck aus und verdopple.'), { bild: skizze([drachenSt(hb, lo, up)]), reihenfolgeEgal: ['a', 'b'], nachweis: [`${L(E)} : 2 = ${L(E / 2)}`, `${L(Fd)} : 2 = ${L(Fd / 2)}`, `${L(E / 2)} · ${L(Fd / 2)} = ${F(r)}`, `2 · ${F(r)} = ${F(2 * r)}`, NB('inhalt', F(2 * r))] }); },
  ]);

  S(N1, 'E', [
    () => { const [name, x, y] = wahl([['Ein Dreieck mit der Grundseite g und der Höhe h', 'g', 'h'], ['Ein Drachenviereck mit den Diagonalen e und f', 'e', 'f']]);
      return auswahl(`${name} wird zu einem Rechteck in zwei Lagen gefaltet. Kreuze den Term für den Flächeninhalt von einer Lage an.`, mische([opt(`{${x}·${y}⁄4}`, true), opt(`{${x}·${y}⁄2}`, false, SV), opt(`${x} · ${y}`, false, HV), opt(`{${x}·${y}⁄8}`), opt(`{${x}+${y}⁄4}`, false, 'umfang-flaeche-verwechselt')]), H('E', 'Schreibe die beiden Seiten vom Rechteck als Bruchterme auf und multipliziere sie.'), { nachweis: [FREI('Das Rechteck hat die halben Maße: ein Viertel vom Produkt.')] }); },
    () => { const c = zz(2, 7), a = c + wahl([1, 3, 5, 7]), h = zz(3, 8), m = (a + c) / 2;
      return lg('E', `Im Trapez verbindet die Mittellinie m die Mitten der beiden Schenkel. Das gefaltete Rechteck ist so lang wie m. Ein Trapez hat a = ${L(a)}, c = ${L(c)} und h = ${L(h)}. Berechne m.`, ml(m), 'cm', [[ml(a + c), HV], [ml((a - c) / 2), 'sach-falsche-rechnung'], [ml(a / 2), TS]], H('E', 'Die Mittellinie ist der Mittelwert der beiden parallelen Seiten: m = {a+c⁄2}.'), { nachweis: [FREI('m = (a + c) : 2'), `${L(a)} + ${L(c)} = ${L(a + c)}`, `${L(a + c)} : 2 = ${L(m)}`] }); },
    () => { const m = wahl([5.5, 6, 6.5, 7, 7.5, 8]), c = zz(2, Math.floor(m) - 1), a = 2 * m - c, hh = wahl([1.5, 2, 2.5, 3]);
      return lg('E', `Ein Trapez wird zu einem Rechteck in zwei Lagen gefaltet. Das Rechteck ist ${L(m)} lang und ${L(hh)} hoch. Die Seite a ist ${L(a)} lang. Berechne die Seite c.`, ml(c), 'cm', [[ml(m - c > 0 ? a - m : a), SV], [ml(2 * m), SV], [ml(2 * hh), 'sach-falsche-rechnung']].filter(([w]) => w > 0 && w !== ml(c)), H('E', 'Die Länge vom Rechteck ist {a+c⁄2}. Stelle nach c um oder rechne in Schritten zurück.'), { nachweis: [FREI('Länge vom Rechteck = (a + c) : 2'), `2 · ${L(m)} = ${L(2 * m)}`, `${L(2 * m)} − ${L(a)} = ${L(c)}`] }); },
    () => { const kn = kind();
      return auswahl(`${kn} faltet ein Dreieck und schreibt A = 2 · {g⁄2} · {h⁄2}. Begründe, dass daraus die bekannte Formel wird. Kreuze die richtige Umformung an.`, mische([opt('2 · {g⁄2} · {h⁄2} = {2·g·h⁄4} = {g·h⁄2}', true), opt('2 · {g⁄2} · {h⁄2} = {2·g·h⁄2} = g · h', false, HV), opt('2 · {g⁄2} · {h⁄2} = {g·h⁄4}', false, LV), opt('2 · {g⁄2} · {h⁄2} = {2·g + 2·h⁄4} = {g+h⁄2}')]),
        H('E', 'Beim Multiplizieren von Bruchtermen gilt: Zähler mal Zähler und Nenner mal Nenner. Kürze danach.'), { nachweis: [FREI('2 · g · h durch 2 · 2, gekürzt mit 2')] }); },
    () => auswahl('Die vier Ecken von einem Drachenviereck mit den Diagonalen e und f werden zur Mitte gefaltet. Es entsteht ein Rechteck in zwei Lagen. Kreuze an, welche Formel daraus für das Drachenviereck folgt.', mische([opt('A = 2 · {e⁄2} · {f⁄2}', true), opt('A = {e⁄2} · {f⁄2}', false, LV), opt('A = 2 · e · f', false, HV), opt('A = 4 · {e⁄2} · {f⁄2}', false, HV)]),
      H('E', 'Die Seiten vom Rechteck sind die halben Diagonalen. Zwei Lagen bedeuten: zweimal das Rechteck.'), { nachweis: [FREI('Zwei Lagen vom Rechteck mit den Seiten e : 2 und f : 2')] }),
    () => { const c = zz(3, 8), a = c + wahl([3, 5, 7]), h = wahl([3, 5, 7]), m = (a + c) / 2, r = m * (h / 2);
      return luecken(`Rechne im Heft: Ein Trapez mit a = ${L(a)}, c = ${L(c)} und h = ${L(h)} wird zu einem Rechteck in zwei Lagen gefaltet.\nFlächeninhalt von einer Lage: {{r}} cm²\nFlächeninhalt vom Trapez: {{A}} cm²`, { r: lk(nz(r), [[nz(2 * r), SV], [nz(4 * r), HV]]), A: lk(nz(2 * r), [[nz(r), LV], [nz(4 * r), HV]]) }, H('E', 'Eine Lage ist das Rechteck mit den Seiten {a+c⁄2} und {h⁄2}. Prüfe am Ende mit der Formel für das Trapez.'),
        { nachweis: [`${L(a)} + ${L(c)} = ${L(a + c)}`, `${L(a + c)} : 2 = ${L(m)}`, `${L(h)} : 2 = ${L(h / 2)}`, `${L(m)} · ${L(h / 2)} = ${F(r)}`, `2 · ${F(r)} = ${F(2 * r)}`, NF('trapez', { a: L(a), c: L(c), h: L(h) }, 'inhalt', F(2 * r))] }); },
  ]);
}
