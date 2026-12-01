// Aufgaben zu 7.4.2 „Gleichungen umformen“ (Lernziele U1, U2) nach ADR 0062.
// U1: Gleichungen mit der Variable auf einer Seite durch Umformen lösen. U2: Variable auf beiden Seiten, mit Probe.
// Grilling mit Nils (2026-11-30): F nimmt an der Waage weg und füllt Lücken (keine Kette), G wählt die Umformung aus einer Liste
// (beide Seiten nur mit Waage im Blick), ab M schreibt das Kind jede Umformung selbst. Ungefähr jede dritte Kette ab G hat eine Probe.
// Auf M und E ist je eine von sechs Aufgaben eine Heftaufgabe: Das Kind rechnet im Heft und tippt nur x.
// Typische Fehler: nur eine Seite umformen, die falsche Gegenrechnung, subtrahieren statt teilen (3x = 15 wird zu x = 12).

import { Er } from '../werkzeug.mjs';
import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, zuordnen, lk, t, lin, GL, qt, loes, dz, W, X, WEG, waage, gl } from './7-4-gleichungen.mjs';

const U1 = '7.4.2-U1', U2 = '7.4.2-U2';
const FREI = (grund) => ({ art: 'frei', grund });
const WG = (g) => ({ art: 'waage', gleichung: g });
const LOES = (g, luecke = 'a') => ({ art: 'loesung', gleichung: g, luecke });
const UMF = (von, nach) => ({ art: 'umformung', von, nach });
const zt2 = (n) => (n < 0 ? `−${-n}` : String(n));
// Umformungen zur Auswahl auf G: die nötigen und ihre Gegenteile, ohne Doppelte.
const liste = (...ops) => [...new Set(ops)];
const KETTE_G = 'Wähle hinter jeder Zeile die Umformung. Schreibe darunter die neue Zeile. Am Ende steht x = …';
const ganz = (w) => Number.isInteger(w);

export function umformen() {
  // ================= U1: Variable auf einer Seite =================
  const hF = H('F', 'Nimm auf beiden Seiten dasselbe weg. Dann bleibt die Waage im Gleichgewicht.', ['x + 3 = 10: Nimm auf beiden Seiten 3 kg weg. Dann ist x = 7.', 'x + 5 = 12: Nimm auf beiden Seiten 5 kg weg. Dann ist x = 7.'], 'Rechne rechts minus das, was neben x liegt.');
  const hFt = H('F', 'Liegen mehrere Säckchen x auf der Waage, teile beide Seiten gerecht auf.', ['3 · x = 12: Teile 12 kg auf 3 Säckchen auf. Dann ist x = 4.', '2 · x = 10: Teile 10 kg auf 2 Säckchen auf. Dann ist x = 5.'], 'Rechne rechts geteilt durch die Zahl der Säckchen.');
  S(U1, 'F', [
    () => { const b = zz(2, 9), s = zz(2, 10), d = s + b, g = GL(lin(1, b, true), d);
      if (d > 20) return null;
      return luecken(Z(g, `Nimm auf beiden Seiten ${b} kg weg.`, 'x = {{a}}'), { a: lk(s, [[d + b, 'gl-gegenoperation'], [d, 'gl-seitenwert-statt-x']]) }, hF, { bild: W(['x', WEG(b)], [WEG(b), s]), nachweis: [LOES(g), WG(g)] }); },
    () => { const a = zz(2, 5), s = zz(2, 4), d = a * s, g = GL(lin(a, 0, true), d);
      return luecken(Z(g, `Teile beide Seiten durch ${a}.`, 'x = {{a}}'), { a: lk(s, [[d - a, 'gl-teilen-statt']]) }, hFt, { bild: waage(a, 0, 0, d), nachweis: [LOES(g)] }); },
    () => { const a = zz(2, 3), s = zz(2, 4), b = zz(2, 6), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20 || b === a) return null;
      return auswahl(Z(g, 'Wähle, was du zuerst auf beiden Seiten wegnimmst.'), [opt(`${b} kg`, true), opt(`${d} kg`, false, 'gl-seitenwert-statt-x'), opt(`${a} kg`, false, 'gl-teilen-statt')], hF, { bild: waage(a, b, 0, d), nachweis: [WG(g), FREI('Zuerst das Gewicht neben den Säckchen wegnehmen')] }); },
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 6), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20) return null;
      return luecken(Z(g, `Nimm auf beiden Seiten ${b} kg weg: ${a} · x = {{a}}`, `Teile beide Seiten durch ${a}: x = {{b}}`), { a: lk(d - b, [[d + b, 'gl-gegenoperation']]), b: lk(s, [[d - b - a, 'gl-teilen-statt']]) }, H('F', 'Nimm zuerst die Gewichte weg. Teile dann durch die Zahl der Säckchen.', ['2 · x + 3 = 11: Weg mit 3 kg gibt 2 · x = 8. Dann ist x = 4.', '3 · x + 2 = 14: Weg mit 2 kg gibt 3 · x = 12. Dann ist x = 4.'], `Rechne ${d} − ${b}. Teile das Ergebnis durch ${a}.`), { bild: waage(a, b, 0, d), nachweis: [LOES(g, 'b'), WG(g)] }); },
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(2, 6), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', `Auf beiden Seiten sind schon ${b} kg weggenommen.`, 'Gib x an.'), g, s, 'ergebnis', [[d - b, 'sach-schritt-vergessen'], [d, 'gl-seitenwert-statt-x'], [d - b - a, 'gl-teilen-statt']], hF, { bild: W([...X(a), WEG(b)], [WEG(b), d - b]) }); },
    () => { const s = zz(2, 9), b = zz(2, 9), d = s + b, k = kind(), g = GL(lin(1, b, true), d);
      if (d > 20) return null;
      return auswahl(Z(g, `${k} nimmt nur links ${b} kg weg.`, `${Er(k)} schreibt: x = ${d}.`, 'Beurteile die Rechnung.'), [opt(`Falsch. Rechts müssen auch ${b} kg weg.`, true), opt('Richtig. Links liegt dann nur noch x.', false, 'gl-eine-seite'), opt(`Falsch. Links müssen ${d} kg weg.`, false, 'gl-seitenwert-statt-x')], hF, { bild: waage(1, b, 0, d), nachweis: [WG(g), FREI('auf beiden Seiten dasselbe wegnehmen')] }); },
  ]);
  const hG = H('G', 'Mach rückgängig, was am x steht. Rechne es auf beiden Seiten. Erst plus und minus, dann mal und geteilt.', ['3x + 5 = 20 | − 5, dann 3x = 15 | : 3, dann x = 5.', '4x − 2 = 18 | + 2, dann 4x = 20 | : 4, dann x = 5.'], 'Schau, was am x steht. Eine Zahl, die dazukommt, ziehst du auf beiden Seiten ab. Durch die Zahl vor dem x teilst du zuletzt.');
  S(U1, 'G', [
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(2, 12), d = a * s + b, g = GL(lin(a, b), d);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt'], [(d + b) / a, 'gl-gegenoperation']].filter(([w]) => ganz(w)), hG, { bild: waage(a, b, 0, d), schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`, `− ${a}`), zeilen: 2, kettentext: KETTE_G }); },
    () => { const a = zz(2, 9), s = zz(2, 9), b = zz(1, 15), d = a * s - b, g = GL(lin(a, -b), d);
      if (d < 1) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[(d - b) / a, 'gl-gegenoperation'], [d + b - a, 'gl-teilen-statt'], [d + b, 'sach-schritt-vergessen']].filter(([w]) => ganz(w) && w > 0), hG, { schritte: liste(`+ ${b}`, `− ${b}`, `: ${a}`, `· ${a}`, `− ${a}`), zeilen: 2, kettentext: KETTE_G }); },
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(2, 20), d = a * s + b, g = GL(`${b} + ${a}x`, d);
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt']], hG, { bild: W([b, ...X(a)], [d]), schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`), zeilen: 2, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(2, 12), d = a * s + b, g = GL(lin(a, b), d);
      return luecken(Z('Ergänze die Lücken.', `${g} | − ${b}`, `${a}x = {{a}} | : ${a}`, 'x = {{b}}'), { a: lk(d - b, [[d + b, 'gl-gegenoperation']]), b: lk(s, [[d - b - a, 'gl-teilen-statt']]) }, hG, { bild: waage(a, b, 0, d), nachweis: [LOES(g, 'b'), WG(g)] }); },
    () => { const a = zz(3, 6), s = zz(3, 9), d = a * s, k = kind(), g = GL(`${a}x`, d);
      return auswahl(Z(`${k} rechnet: ${g} | − ${a}`, `${Er(k)} schreibt: x = ${d - a}.`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist x = ${s}.`, true), opt('Stimmt.', false, 'gl-teilen-statt'), opt(`Stimmt nicht. Richtig ist x = ${d + a}.`, false, 'gl-gegenoperation')], hG, { nachweis: [UMF(g, `x = ${d - a}`)] }); },
    () => { const a = zz(2, 6), s = zz(2, 9), b = zz(2, 15), d = a * s + b, g = GL(d, lin(a, b));
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - a, 'gl-teilen-statt'], [d, 'gl-seitenwert-statt-x']], H('G', 'Hier steht x rechts. Forme genauso um wie sonst. Am Ende darfst du die Seiten tauschen.', ['20 = 3x + 5 | − 5, dann 15 = 3x | : 3, dann 5 = x, also x = 5.', '18 = 4x + 2 | − 2, dann 16 = 4x | : 4, dann 4 = x, also x = 4.'], 'Mach rückgängig, was am x steht. Rechne es auf beiden Seiten.'), { schritte: liste(`− ${b}`, `+ ${b}`, `: ${a}`, `· ${a}`), zeilen: 2, probe: true, kettentext: KETTE_G }); },
  ]);
  const hM = H('M', 'Mach Schritt für Schritt rückgängig, was am x steht: erst plus und minus, dann mal und geteilt. Schreibe die Umformung hinter jede Zeile.', null, 'Teilst du durch eine negative Zahl, ändert sich das Vorzeichen auf beiden Seiten.');
  S(U1, 'M', [
    () => { const a = zz(2, 9), s = -zz(1, 9), b = zz(1, 15), d = a * s - b, g = GL(lin(a, -b), zt2(d));
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, a), 'gl-gegenoperation'], [zt2(d + b - a), 'gl-teilen-statt']], hM, { probe: true }); },
    () => { const a = zz(2, 6), s = zz(1, 12), b = zz(1, 20), d = b - a * s, g = GL(`${b} − ${a}x`, zt2(d));
      if (d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d + b, -a), 'gl-gegenoperation'], [qt(d - b, a), 'vorzeichen-vergessen']], hM); },
    () => { const s = zz(-9, 12), b = zz(1, 9), d = s / 2 + b, g = GL(t(0.5, 'x', b, ''), dz(d));
      if (s === 0 || d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'kette', [[dz(s / 4), 'gl-gegenoperation'], [dz(d - b - 0.5), 'gl-teilen-statt'], [dz(d - b), 'sach-schritt-vergessen']], hM); },
    () => { const a = wahl([2, 4, 5, 8]), z = zz(1, 30), b = zz(1, 15), d = z + b, g = GL(lin(a, b), d);
      if (z % a === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Gib die Lösung als Bruch oder als Dezimalzahl an.'), g, qt(z, a), 'ergebnis', [[qt(a, z), 'div-vertauscht'], [String(z - a), 'gl-teilen-statt'], [qt(d + b, a), 'gl-gegenoperation']], hM); },
    () => { const a = zz(2, 6), s = zz(2, 9), d = -a * s, k = kind(), g = GL(`−${a}x`, zt2(d));
      return auswahl(Z(`${k} rechnet: ${g} | : ${a}`, `${Er(k)} schreibt: x = ${zt2(-s)}.`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist x = ${s}.`, true), opt('Stimmt.', false, 'vorzeichen-division'), opt(`Stimmt nicht. Richtig ist x = ${zt2(d + a)}.`, false, 'gl-teilen-statt'), opt(`Stimmt nicht. Richtig ist x = ${zt2(d * a)}.`, false, 'gl-gegenoperation')], hM, { nachweis: [UMF(g, `x = ${zt2(-s)}`)] }); },
    () => { const a = zz(3, 9), s = -zz(2, 9), b = zz(5, 30), d = b + a * s, g = GL(`${b} + ${a}x`, zt2(d));
      if (d === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d + b, a), 'gl-gegenoperation']], hM); },
  ]);
  const hE = H('E', 'Forme so um, dass x allein steht. Kontrolliere am Ende mit der Probe in der Ausgangsgleichung.');
  S(U1, 'E', [
    () => { const a = wahl([3, 6, 7, 9]), z = zz(-20, 20), b = zz(1, 15), d = z + b, g = GL(lin(a, b), zt2(d));
      if (z % a === 0 || (a === 6 && z % 2 === 0) || (a === 9 && z % 3 === 0)) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, a), 'kette', [[qt(d - b, a), 'gl-gegenoperation'], [qt(a, z), 'div-vertauscht'], [zt2(z - a), 'gl-teilen-statt']], hE); },
    () => { const a = wahl([1.5, 2.5, 0.4, 1.2]), s = wahl([-4, -2, 2, 3, 5]), b = wahl([0.5, 1.5, 2.5, 3]), d = Math.round((a * s - b) * 100) / 100, g = GL(t(a, 'x', -b, ''), dz(d));
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [dz((d - b) / a), 'gl-gegenoperation']], hE, { probe: true }); },
    () => { const a = wahl([2, 4, 5]), s = zz(2, 9), b = zz(2, 12), d = a * s + b, k = kind(), g = GL(lin(a, b), d);
      if (b % a !== 0) return null;
      const zeilen = [`${g} | : ${a}`, `x + ${b} = ${d / a} | − ${b}`];
      return auswahl(Z(`${k} löst ${g}.`, `${Er(k)} rechnet: ${zeilen[0]}`, `${Er(k)} schreibt: ${zeilen[1]}`, 'Erkläre den Fehler in der zweiten Zeile.'), [opt(`Geteilt werden muss jedes Glied: ${a}x + ${b} geteilt durch ${a} ist x + ${dz(b / a)}.`, true), opt(`Durch ${a} teilen ist bei einer Gleichung verboten.`, false), opt(`Zuerst muss man ${a} subtrahieren.`, false, 'gl-teilen-statt'), opt(`Die rechte Seite hätte gleich bleiben müssen.`, false, 'gl-eine-seite'), opt('Die Zeile ist richtig.', false, 'verteilung-halb')], hE, { nachweis: [FREI('Teilen betrifft jedes Glied einer Seite')] }); },
    () => { const c = zz(2, 9), w = zz(1, 9);
      return auswahl(Z('Wähle die Gleichung, die keine Lösung hat.'), [opt(`0 · x = ${c}`, true), opt(`${c} · x = 0`, false, 'gl-keine-loesung-null'), opt(`x + ${c} = ${c}`, false, 'gl-keine-loesung-null'), opt(`${c}x = ${c * w}`, false), opt(`0 · x = 0`, false)], hE, { nachweis: [FREI('0 · x ist immer 0, nie eine andere Zahl')] }); },
    () => { const a = zz(3, 9), z = zz(-40, 40), b = zz(2, 20), d = b - z, g = GL(`${b} − ${a}x`, zt2(d));
      if (z % a === 0 || z === 0 || d === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, qt(z, a), 'ergebnis', [[qt(-z, a), 'vorzeichen-vergessen'], [qt(d + b, a), 'gl-gegenoperation']], hE); },
    () => { const a = zz(2, 5), s = zz(2, 9), b = zz(2, 15), d = b - a * s, k = kind(), g = GL(`${b} − ${a}x`, zt2(d));
      return auswahl(Z(`${k} rechnet: ${g} | − ${b}`, `${Er(k)} schreibt: ${a}x = ${zt2(d - b)} | : ${a}`, `${Er(k)} erhält x = ${zt2(-s)}.`, 'Beurteile die Rechnung.'), [opt(`Stimmt nicht. Richtig ist x = ${s}.`, true), opt('Stimmt.', false, 'vorzeichen-vergessen'), opt(`Stimmt nicht. Richtig ist x = ${qt(d + b, a)}.`, false, 'gl-gegenoperation'), opt(`Stimmt nicht. Richtig ist x = ${zt2(d - b + a)}.`, false, 'gl-teilen-statt')], hE, { nachweis: [UMF(g, `x = ${zt2(-s)}`)] }); },
  ]);

  // ================= U2: Variable auf beiden Seiten =================
  const hF2 = H('F', 'Nimm auf beiden Seiten gleich viele Säckchen x weg. Dann liegt x nur noch auf einer Seite.', ['3 · x + 2 = x + 8: Weg mit 1 Säckchen gibt 2 · x + 2 = 8.', '4 · x + 1 = 2 · x + 9: Weg mit 2 Säckchen gibt 2 · x + 1 = 9.'], 'Nimm so viele Säckchen weg, wie auf der leichteren Seite liegen.');
  S(U2, 'F', [
    () => { const a = zz(3, 5), c = zz(1, 2), s = zz(1, 4), b = zz(1, 6), d = (a - c) * s + b, g = GL(lin(a, b, true), lin(c, d, true));
      if (d > 20) return null;
      return luecken(Z(g, `Nimm auf beiden Seiten ${c === 1 ? '1 Säckchen' : `${c} Säckchen`} x weg.`, `Dann bleibt: {{a}} · x + ${b} = ${d}`), { a: lk(a - c, [[a + c, 'gl-gegenoperation'], [a, 'gl-eine-seite']]) }, hF2, { bild: waage(a, b, c, d), nachweis: [WG(g), `${a} − ${c} = ${a - c}`] }); },
    () => { const a = zz(2, 4), c = 1, s = zz(2, 6), b = zz(1, 5), d = (a - c) * s + b, g = GL(lin(a, b, true), lin(c, d, true));
      if (d > 20 || a - c !== 1) return null;
      return luecken(Z(g, 'Auf beiden Seiten ist 1 Säckchen x weggenommen.', 'Gib x an: x = {{a}}'), { a: lk(s, [[d, 'gl-seitenwert-statt-x'], [d + b, 'gl-gegenoperation']]) }, hF2, { bild: W(['x', WEG('x'), b], [WEG('x'), d]), nachweis: [LOES(g), WG(g)] }); },
    () => { const a = zz(2, 4), c = 1, s = zz(2, 5), b = zz(1, 5), d = (a - c) * s + b, g = GL(lin(a, b, true), lin(c, d, true));
      if (d > 20) return null;
      return auswahl(Z('Die Waage ist im Gleichgewicht.', 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(lin(a, b, true), d), false, 'gl-eine-seite'), opt(GL(lin(a + c, b, true), d), false, 'gl-gegenoperation')], hF2, { bild: waage(a, b, c, d), nachweis: [{ art: 'passend', x: String(s) }, WG(g)] }); },
    () => { const a = 3, c = 1, s = zz(2, 5), b = zz(1, 5), d = (a - c) * s + b, g = GL(lin(a, b, true), lin(c, d, true));
      if (d + s > 20) return null;
      return luecken(Z(g, `Nimm 1 Säckchen x weg: ${a - c === 1 ? 'x' : `${a - c} · x`} + ${b} = ${d}`, `Nimm ${b} kg weg: ${a - c === 1 ? 'x' : `${a - c} · x`} = {{a}}`, 'x = {{b}}'), { a: lk(d - b, [[d + b, 'gl-gegenoperation']]), b: lk(s, [[d - b - (a - c), 'gl-teilen-statt']]) }, hF2, { bild: waage(a, b, c, d), nachweis: [LOES(g, 'b'), WG(g)] }); },
    () => { const a = zz(2, 4), c = 1, s = zz(2, 5), b = zz(1, 5), d = (a - c) * s + b, g = GL(lin(a, b, true), lin(c, d, true));
      if (d > 20) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', g, 'Gib x an.'), g, s, 'ergebnis', [[d, 'gl-seitenwert-statt-x'], [d - b, 'sach-schritt-vergessen']], hF2, { bild: waage(a, b, c, d) }); },
    () => { const a = zz(2, 4), s = zz(2, 5), b = zz(1, 5), d = (a - 1) * s + b, k = kind(), g = GL(lin(a, b, true), lin(1, d, true));
      if (d > 20) return null;
      return auswahl(Z(g, `${k} nimmt links 1 Säckchen x weg.`, `Rechts nimmt ${Er(k).toLowerCase()} nichts weg.`, 'Beurteile die Rechnung.'), [opt('Falsch. Rechts muss auch 1 Säckchen x weg.', true), opt('Richtig. Rechts liegt nur 1 Säckchen.', false, 'gl-eine-seite'), opt('Richtig. Man nimmt immer nur links etwas weg.', false, 'gl-eine-seite')], hF2, { bild: waage(a, b, 1, d), nachweis: [WG(g), FREI('auf beiden Seiten dasselbe wegnehmen')] }); },
  ]);
  const hG2 = H('G', 'Bringe zuerst alle x auf eine Seite. Ziehe dazu auf beiden Seiten das kleinere x-Glied ab. Löse dann wie gewohnt.', ['5x + 2 = 2x + 14 | − 2x, dann 3x + 2 = 14 | − 2, dann 3x = 12 | : 3, dann x = 4.', '4x + 1 = x + 10 | − x, dann 3x + 1 = 10 | − 1, dann 3x = 9 | : 3, dann x = 3.'], 'Wie bei der Waage: Nimm auf beiden Seiten gleich viele x weg.');
  const ops2 = (a, b, c) => liste(`− ${c === 1 ? '' : c}x`, `+ ${c === 1 ? '' : c}x`, `− ${b}`, `+ ${b}`, `: ${a - c}`, `· ${a - c}`);
  S(U2, 'G', [
    () => { const a = zz(3, 6), c = zz(1, 2), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      if (a - c < 2 || a + 1 > 10) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[qt(d - b, a + c), 'gl-gegenoperation'], [qt(d - b, a), 'gl-eine-seite'], [d - b - (a - c), 'gl-teilen-statt']].filter(([w]) => ganz(Number(w)) && Number(w) > 0), hG2, { bild: waage(a, b, c, d), schritte: ops2(a, b, c), zeilen: 3, kettentext: KETTE_G }); },
    () => { const a = zz(4, 9), c = zz(1, 3), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s - b, g = GL(lin(a, -b), lin(c, d));
      if (d < 1 || a - c < 2) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[qt(d + b, a + c), 'gl-gegenoperation'], [d + b - (a - c), 'gl-teilen-statt']].filter(([w]) => ganz(Number(w)) && Number(w) > 0), hG2, { schritte: liste(`− ${c === 1 ? '' : c}x`, `+ ${c === 1 ? '' : c}x`, `+ ${b}`, `− ${b}`, `: ${a - c}`, `· ${a - c}`), zeilen: 3, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(3, 6), c = zz(1, 2), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d)), m = a - c;
      if (m < 2) return null;
      return luecken(Z('Ergänze die Lücken.', `${g} | − ${c === 1 ? '' : c}x`, `{{a}}x + ${b} = ${d} | − ${b}`, `${m}x = {{b}} | : ${m}`, 'x = {{c}}'), { a: lk(m, [[a + c, 'gl-gegenoperation'], [a, 'gl-eine-seite']]), b: lk(d - b, [[d + b, 'gl-gegenoperation']]), c: lk(s, [[d - b - m, 'gl-teilen-statt']]) }, hG2, { bild: waage(a, b, c, d), nachweis: [LOES(g, 'c'), WG(g)] }); },
    () => { const a = zz(3, 6), c = zz(1, 2), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(c, d), lin(a, b));
      if (a - c < 2) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.'), g, s, 'kette', [[qt(d - b, a + c), 'gl-gegenoperation'], [d - b - (a - c), 'gl-teilen-statt']].filter(([w]) => ganz(Number(w)) && Number(w) > 0), hG2, { bild: waage(c, d, a, b), schritte: ops2(a, b, c), zeilen: 3, kettentext: KETTE_G }); },
    () => { const a = zz(3, 6), c = zz(1, 2), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      if (a - c < 2) return null;
      return gl(Z(g, 'Löse die Gleichung durch Umformen.', 'Mache danach die Probe.'), g, s, 'kette', [[d - b, 'sach-schritt-vergessen'], [d - b - (a - c), 'gl-teilen-statt']], hG2, { bild: waage(a, b, c, d), schritte: ops2(a, b, c), zeilen: 3, probe: true, kettentext: KETTE_G }); },
    () => { const a = zz(3, 6), s = zz(2, 9), b = zz(1, 9), d = (a - 1) * s + b, k = kind(), g = GL(lin(a, b), lin(1, d)), nach = GL(lin(a, b), d);
      return auswahl(Z(`${k} rechnet: ${g} | − x`, `${Er(k)} schreibt: ${nach}`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${GL(lin(a - 1, b), d)}.`, true), opt('Stimmt.', false, 'gl-eine-seite'), opt(`Stimmt nicht. Richtig ist ${GL(lin(a + 1, b), d)}.`, false, 'gl-gegenoperation')], hG2, { nachweis: [UMF(g, nach)] }); },
  ]);
  const hM2 = H('M', 'Sammle die x-Glieder auf einer Seite und die Zahlen auf der anderen. Schreibe jede Umformung hinter die Zeile. Mache am Ende die Probe in der Ausgangsgleichung.', null, 'Ziehe zuerst auf beiden Seiten ein x-Glied ab, dann eine Zahl. Teile zum Schluss durch die Zahl vor x.');
  S(U2, 'M', [
    () => { const a = zz(3, 8), c = zz(1, a - 1), s = -zz(1, 9), b = zz(1, 12), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, a + c), 'gl-gegenoperation'], [qt(d - b, a), 'gl-eine-seite']], hM2, { probe: true }); },
    () => { const a = zz(2, 6), c = zz(1, 6), s = -zz(1, 6), b = zz(1, 15), dd = (a + c) * s - b, g = GL(`${b} − ${a}x`, lin(c, -dd));
      // b − a·x = c·x − dd hat die Lösung (b + dd) : (a + c) = s.
      if (dd === 0 || a === c) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [qt(b + dd, c - a), 'gl-gegenoperation']], hM2); },
    () => { const a = zz(3, 8), c = zz(1, a - 1), z = zz(1, 25), b = zz(1, 12), m = a - c, d = z + b, g = GL(lin(a, b), lin(c, d));
      if (z % m === 0 || m === 1) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Gib die Lösung als Bruch oder als Dezimalzahl an.'), g, qt(z, m), 'kette', [[qt(m, z), 'div-vertauscht'], [qt(z, a + c), 'gl-gegenoperation'], [String(z - m), 'gl-teilen-statt']], hM2); },
    () => { const a = zz(2, 7), c = zz(2, 7), s = zz(-9, 9), b = zz(1, 15), d = b - (a + c) * s, g = GL(lin(-a, b), lin(c, d));
      if (s === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, c - a), 'gl-gegenoperation']], hM2); },
    () => { const a = zz(3, 8), c = zz(1, a - 1), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, k = kind(), w = s + zz(1, 3), g = GL(lin(a, b), lin(c, d));
      return auswahl(Z(`${k} löst ${g} und erhält x = ${w}.`, `${Er(k)} setzt in die vorletzte Zeile ein: ${a - c} · ${w} = ${(a - c) * w}.`, `${Er(k)} sagt: Die Probe stimmt.`, 'Beurteile die Probe.'), [opt(`Stimmt nicht. In der Ausgangsgleichung ist links ${a * w + b} und rechts ${c * w + d}.`, true), opt(`Stimmt. ${a - c} · ${w} = ${(a - c) * w}.`, false, 'probe-umgeformt'), opt('Stimmt. Die Probe darf man in jeder Zeile machen.', false, 'probe-umgeformt'), opt(`Stimmt nicht. Die Lösung ist ${w + 1}.`, false)], hM2, { nachweis: [FREI('Probe nur in der Ausgangsgleichung'), `${a} · ${w} + ${b} = ${a * w + b}`, `${c} · ${w} + ${d} = ${c * w + d}`] }); },
    () => { const a = zz(4, 9), c = zz(1, a - 2), s = -zz(1, 9), b = zz(1, 15), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf und mache die Probe.', 'Gib hier nur x ein.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, a + c), 'gl-gegenoperation']], hM2); },
  ]);
  const hE2 = H('E', 'Sammle x-Glieder auf einer Seite und Zahlen auf der anderen. Fällt x ganz weg, entscheidet die Zeile ohne x: Ist sie wahr, löst jede Zahl die Gleichung, sonst keine.');
  S(U2, 'E', [
    () => { const a = wahl([1.5, 2.5, 3.5]), c = wahl([0.5, 1]), s = wahl([-6, -4, -2, 2, 4, 6]), b = wahl([1.5, 2.5, 4]), d = Math.round(((a - c) * s + b) * 100) / 100, g = GL(t(a, 'x', b, ''), t(c, 'x', d, ''));
      if (d === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Mache die Probe.'), g, zt2(s), 'kette', [[zt2(-s), 'vorzeichen-vergessen'], [dz((d - b) / (a + c)), 'gl-gegenoperation']], hE2, { probe: true }); },
    () => { const a = zz(2, 9), c = zz(2, 9), z = zz(-30, 30), b = zz(1, 20), m = a + c, d = b - z, g = GL(lin(-a, b), lin(c, d));
      if (z % m === 0 || z === 0) return null;
      return gl(Z(g, 'Löse die Gleichung.'), g, qt(z, m), 'kette', [[qt(-z, m), 'vorzeichen-vergessen'], [qt(z, c - a), 'gl-gegenoperation']].filter(([w]) => !/NaN|Infinity/.test(w)), hE2); },
    () => { const a = zz(4, 9), c = zz(1, a - 2), s = zz(2, 9), b = zz(1, 9), d = (a - c) * s + b, k = kind(), g = GL(lin(a, b), lin(c, d));
      return auswahl(Z(`${k} löst ${g}.`, `Zeile 1: ${g} | − ${c === 1 ? '' : c}x`, `Zeile 2: ${GL(lin(a + c, b), d)} | − ${b}`, `Zeile 3: ${GL(`${a + c}x`, d - b)} | : ${a + c}`, `Zeile 4: x = ${qt(d - b, a + c)}`, 'Finde die Zeile mit dem Fehler.'), [opt('Zeile 2', true), opt('Zeile 3', false, 'gl-gegenoperation'), opt('Zeile 4', false), opt('Es gibt keinen Fehler.', false, 'gl-gegenoperation')], hE2, { nachweis: [FREI('In Zeile 2 wurde das x-Glied addiert statt abgezogen')] }); },
    () => { const a = zz(2, 9), b = zz(1, 12), c = b + wahl([-1, 1]) * zz(1, 9), g = GL(lin(a, b), lin(a, c));
      return auswahl(Z(`Untersuche die Gleichung ${g}.`, 'Wähle die passende Aussage.'), [opt('Keine Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Jede Zahl löst die Gleichung.', false), opt(`x = ${zt2(c - b)}`, false, 'gl-eine-seite')], hE2, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const a = zz(4, 9), c = zz(1, a - 1), z = zz(-40, 40), b = zz(1, 15), m = a - c, d = z + b, g = GL(lin(a, b), lin(c, d));
      if (z % m === 0 || z === 0) return null;
      return gl(Z(`Im Heft: Löse ${g}.`, 'Schreibe jede Umformung auf.', 'Gib hier nur x ein.'), g, qt(z, m), 'ergebnis', [[qt(-z, m), 'vorzeichen-vergessen'], [qt(z, a + c), 'gl-gegenoperation']], hE2); },
    () => { const a = zz(2, 6), b = zz(1, 9), s = zz(-5, 5), c = zz(1, 9), e = c + wahl([-1, 1]) * zz(1, 5);
      const g1 = GL(lin(a + 1, b), lin(1, b + a * s)), g2 = GL(lin(a, c), lin(a, e)), g3 = GL(lin(a, c), lin(a - 1, c).replace(/^/, '') + ' + x');
      if (s === 0 || e === c) return null;
      return zuordnen(Z('Ordne jeder Gleichung zu, welche Zahlen sie lösen.'), [[g1, `x = ${zt2(s)}`], [g2, 'Keine Zahl'], [g3, 'Jede Zahl']], hE2, { nachweis: [{ art: 'paare' }] }); },
  ]);
}
