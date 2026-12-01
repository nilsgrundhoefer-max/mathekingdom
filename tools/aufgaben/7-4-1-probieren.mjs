// Aufgaben zu 7.4.1 „Lösungen prüfen und probieren“ (Lernziele P1, P2) nach ADR 0062.
// P1: durch Einsetzen prüfen, ob eine Zahl eine Gleichung löst. P2: durch Probieren lösen, auch mit einer Tabelle.
// Grilling mit Nils (2026-11-30): F immer mit Waage oder Tabelle und Malpunkt, G mit natürlichen Zahlen, M mit negativen Zahlen und
// Dezimalzahlen, E mit Brüchen, Lösbarkeit (keine Zahl, jede Zahl) und Fehleranalyse.
// Typische Fehler: die rechte Seite für x halten (x + 4 = 9, also x = 9), die Probe in einer umgeformten Zeile, 3x als 34 lesen.

import { er, Er } from '../werkzeug.mjs';
import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, lk, t, tm, L, lin, GL, qt, kz, dz, waage, gl, jaNein, loesWahl, probier, ablese } from './7-4-gleichungen.mjs';

const P1 = '7.4.1-P1', P2 = '7.4.1-P2';
const SEITEN = (gleichung, x, links = 'a', rechts = 'b') => ({ art: 'seiten', gleichung, x: String(x), ...(links ? { links } : {}), ...(rechts ? { rechts } : {}) });
const FREI = (grund) => ({ art: 'frei', grund });
const lz = (w) => [dz(w), []];

export function probieren() {
  // ================= P1: Einsetzen prüfen =================
  const hF = H('F', 'Setze die Zahl für x ein. Rechne dann beide Seiten aus.', ['2 · x + 1 = 7 mit x = 3: links 2 · 3 + 1 = 7, rechts 7.', '4 · x + 2 = 10 mit x = 2: links 4 · 2 + 2 = 10, rechts 10.'], 'Rechne zuerst mal, dann plus. Vergleiche dann links und rechts.');
  S(P1, 'F', [
    () => { const a = zz(2, 4), s = zz(1, 4), b = zz(1, 6), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20) return null;
      return luecken(Z(`Setze x = ${s} in die Gleichung ein.`, g, `Linke Seite: ${a} · ${s} + ${b} = {{a}}`, 'Rechte Seite: {{b}}'), { a: lk(a * s + b, [[a + s + b, '1x1-addiert'], [a * (s + b), 'punkt-vor-strich']]), b: lk(d) }, hF, { bild: waage(a, b, 0, d), nachweis: [SEITEN(g, s)] }); },
    () => { const s = zz(2, 9), b = zz(2, 9), d = s + b, g = GL(lin(1, b, true), d);
      if (d > 20) return null;
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Zahl für x.'), g, s, [[d, 'gl-seitenwert-statt-x'], [d + b, 'gl-gegenoperation'], [s + 1]], H('F', 'Setze jede Zahl für x ein. Prüfe, ob links und rechts dasselbe herauskommt.', ['x + 3 = 8: Mit x = 5 ist links 5 + 3 = 8.', 'x + 6 = 10: Mit x = 4 ist links 4 + 6 = 10.'], `Rechne für jede Zahl x + ${b} aus. Vergleiche mit ${d}.`), { bild: waage(1, b, 0, d) }); },
    () => { const a = zz(2, 5), s = zz(2, 4), d = a * s, c = wahl([s, s + 1, s - 1]), g = GL(lin(a, 0, true), d);
      return jaNein(Z(g, `Setze ${c} für x ein.`, 'Kreuze die passende Antwort an.'), g, c, c === s, H('F', 'Setze die Zahl für x ein. Rechne die linke Seite aus.', ['3 · x = 12 mit x = 4: 3 · 4 = 12. Beide Seiten sind gleich.', '2 · x = 10 mit x = 4: 2 · 4 = 8. Die Seiten sind verschieden.'], `Rechne ${a} · ${c} aus. Vergleiche mit ${d}.`), { bild: waage(a, 0, 0, d) }); },
    () => { const a = zz(2, 3), s = zz(1, 4), b = zz(1, 5), d = (a - 1) * s + b, g = GL(lin(a, b, true), lin(1, d, true));
      if (a * s + b > 20) return null;
      return luecken(Z(`Setze x = ${s} auf beiden Seiten ein.`, g, 'Linke Seite: {{a}}', 'Rechte Seite: {{b}}'), { a: lk(a * s + b, [[a + s + b, '1x1-addiert']]), b: lk(s + d, [[d, 'variable-als-gegenstand']]) }, H('F', 'Auf beiden Seiten steht x. Setze auf beiden Seiten dieselbe Zahl ein.', ['3 · x + 1 = x + 5 mit x = 2: links 7, rechts 7.', '2 · x + 4 = x + 7 mit x = 3: links 10, rechts 10.'], `Rechne links ${a} · ${s} + ${b}. Rechne rechts ${s} + ${d}.`), { bild: waage(a, b, 1, d), nachweis: [SEITEN(g, s)] }); },
    () => { const a = zz(2, 3), s = zz(2, 4), b = zz(1, 6), d = a * s + b;
      if (d > 20 || b === s) return null;
      const g = GL(lin(a, b, true), d);
      return auswahl(Z('Die Waage ist im Gleichgewicht.', 'Wähle die passende Gleichung.'), [opt(g, true), opt(GL(lin(a, 0, true), d), false, 'sach-schritt-vergessen'), opt(GL(lin(1, b, true), d), false, 'variable-als-gegenstand')], H('F', 'Zähle die Säckchen x und die Gewichte auf jeder Seite.', ['Links 2 Säckchen und 3 kg, rechts 9 kg: 2 · x + 3 = 9.', 'Links 3 Säckchen und 1 kg, rechts 10 kg: 3 · x + 1 = 10.'], `Links liegen ${a} Säckchen und ${b} kg. Rechts liegen ${d} kg.`), { bild: waage(a, b, 0, d), nachweis: [{ art: 'passend', x: String(s) }, { art: 'waage', gleichung: g }] }); },
    () => { const s = zz(2, 8), b = zz(2, 9), d = s + b, k = kind(), g = GL(lin(1, b, true), d);
      if (d > 20) return null;
      return jaNein(Z(g, `${k} sagt: Die Lösung ist ${d}.`, 'Prüfe mit der Waage.', 'Kreuze die passende Antwort an.'), g, d, false, H('F', 'Setze die Zahl für x ein. Rechne die linke Seite aus.', ['x + 2 = 7 mit x = 7: links 7 + 2 = 9. Das ist nicht 7.', 'x + 5 = 9 mit x = 9: links 9 + 5 = 14. Das ist nicht 9.'], `Rechne ${d} + ${b} aus. Vergleiche mit ${d}.`), { bild: waage(1, b, 0, d) }, { falschJa: `Ja. ${d} steht auf der rechten Seite.`, fvJa: 'gl-seitenwert-statt-x' }); },
  ]);
  const hG = H('G', 'Setze die Zahl für x ein. Rechne beide Seiten aus. Sind sie gleich, löst die Zahl die Gleichung.', ['3x + 2 = 14 mit x = 4: links 3 · 4 + 2 = 14, rechts 14. Die Zahl 4 ist eine Lösung.', '5x − 1 = 19 mit x = 4: links 5 · 4 − 1 = 19, rechts 19. Die Zahl 4 ist eine Lösung.'], '3x bedeutet 3 · x. Rechne Punkt vor Strich.');
  S(P1, 'G', [
    () => { const a = zz(3, 6), c = zz(1, 2), s = zz(2, 6), b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      return luecken(Z(`Setze x = ${s} ein.`, g, 'Linke Seite: {{a}}', 'Rechte Seite: {{b}}'), { a: lk(a * s + b, [[Number(`${a}${s}`) + b, 'term-aneinandergereiht'], [a * (s + b), 'punkt-vor-strich']]), b: lk(c * s + d, [[Number(`${c}${s}`) + d, 'term-aneinandergereiht']]) }, hG, { bild: waage(a, b, c, d), nachweis: [SEITEN(g, s)] }); },
    () => { const a = zz(3, 9), s = zz(2, 9), b = zz(1, a * s - 1), d = a * s - b, c = wahl([s, s, s + 1, s + 2]), g = GL(lin(a, -b), d);
      return jaNein(Z(g, `Setze ${c} für x ein.`, 'Kreuze die passende Antwort an.'), g, c, c === s, hG); },
    () => { const s = zz(2, 6), a = zz(2, 5), b = zz(1, 9), c = zz(2, 5), e = zz(1, 9);
      const richtig = [GL(lin(a, b), a * s + b), GL(lin(c, -e), c * s - e)];
      const falsch = [GL(lin(a, b), a * s + b + 1), GL(lin(1, c * s), c * s), GL(`${c}x`, c + s)];
      if (c * s - e < 1 || a === c) return null;
      return auswahl(`Kreuze alle Gleichungen mit der Lösung ${s} an.`, [...richtig.map((x) => opt(x, true)), opt(falsch[0], false), opt(falsch[1], false, 'gl-seitenwert-statt-x'), opt(falsch[2], false, 'term-aneinandergereiht')], hG, { mehrfach: true, nachweis: [{ art: 'passend', x: String(s) }] }); },
    () => { const a = zz(2, 4), s = zz(2, 8), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d);
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Lösung.'), g, s, [[d - b, 'sach-schritt-vergessen'], [d, 'gl-seitenwert-statt-x'], [s + 1]], hG, { bild: waage(a, b, 0, d) }); },
    () => { const a = zz(2, 5), s = zz(2, 6), b = zz(1, 9), d = a * s + b, k = kind(), g = GL(lin(a, b), d), falsch = Number(`${a}${s}`) + b;
      return auswahl(Z(`${k} setzt x = ${s} in ${g} ein.`, `${Er(k)} rechnet: ${a}${s} + ${b} = ${falsch}.`, `${Er(k)} sagt: ${s} ist keine Lösung.`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. ${a}x heißt ${a} · x. Es gilt ${a} · ${s} + ${b} = ${d}.`, true), opt(`Stimmt. ${falsch} ist nicht ${d}.`, false, 'term-aneinandergereiht'), opt(`Stimmt. ${s} ist kleiner als ${d}.`, false, 'gl-seitenwert-statt-x')], hG, { bild: waage(a, b, 0, d), nachweis: [{ art: 'waage', gleichung: g }, FREI(`${a} · ${s} + ${b} = ${d}: ${s} ist eine Lösung`), `${a} · ${s} + ${b} = ${d}`] }); },
    () => { const a = zz(2, 5), s = zz(2, 6), d = zz(a * s + 1, a * s + 15), g = `${a}x + {{a}} = ${d}`;
      return luecken(Z('Ergänze die fehlende Zahl.', `Dann ist ${s} die Lösung.`, g), { a: lk(d - a * s, [[d - a - s, 'term-ungleichartig'], [d - Number(`${a}${s}`), 'term-aneinandergereiht']]) }, H('G', 'Setze die Lösung für x ein. Was fehlt noch bis zur rechten Seite?', ['2x + ▢ = 15 mit x = 6: 2 · 6 = 12. Es fehlen 3.', '4x + ▢ = 30 mit x = 5: 4 · 5 = 20. Es fehlen 10.'], `Rechne ${a} · ${s}. Rechne dann ${d} minus dieses Ergebnis.`), { nachweis: [{ art: 'fuellen', gleichung: g, x: String(s) }] }); },
  ]);
  const hM = H('M', 'Setze die Zahl in Klammern ein, wenn sie negativ ist. Rechne beide Seiten getrennt aus und vergleiche.', null, 'Schreibe für x die Zahl, bei einer negativen Zahl in Klammern. Rechne dann jede Seite für sich aus: zuerst mal, dann plus und minus.');
  S(P1, 'M', [
    () => { const a = zz(2, 5), b = zz(1, 9), c = zz(1, 4), s = -zz(1, 5), d = zz(1, 9), g = GL(lin(a, -b), lin(-c, d));
      return luecken(Z(`Setze x = ${zt2(s)} in die Gleichung ein.`, g, 'Linke Seite: {{a}}', 'Rechte Seite: {{b}}'), { a: lk(a * s - b, [[-a * s - b, 'vorzeichen-vergessen'], [a * s + b, 'sub-addiert']]), b: lk(-c * s + d, [[c * s + d, 'minus-mal-minus']]) }, hM, { nachweis: [SEITEN(g, zt2(s))] }); },
    () => { const s2 = zz(1, 9) * 2 + 1, a = zz(2, 4), b = zz(1, 9), s = s2 / 2, d = a * s + b, c = wahl([s, s, s + 0.5, s - 1]);
      const g = GL(t(a, 'x', b, ''), dz(d));
      return jaNein(Z(g, `Prüfe, ob x = ${dz(c)} die Gleichung löst.`), g, dz(c), c === s, hM, {}, { falschNein: 'Nein. Eine Lösung ist nie eine Dezimalzahl.', fvNein: false, falschJa: 'Ja. Links kommt eine Dezimalzahl heraus.' }); },
    () => { const s = -zz(1, 6), a = zz(2, 5), b = zz(1, 9), c = zz(2, 4), e = zz(1, 9);
      const r1 = GL(t(a, 'x', b, ''), zt2(a * s + b)), r2 = GL(t(c, 'x', -e, ''), t(1, 'x', (c - 1) * s - e, ''));
      const f1 = GL(t(a, 'x', b, ''), zt2(-a * s + b)), f2 = GL(t(c, 'x', -e, ''), zt2(c * s + e)), f3 = GL(t(1, 'x', b, ''), zt2(s - b));
      if (new Set([r1, r2, f1, f2, f3]).size < 5) return null;
      return auswahl(`Kreuze alle Gleichungen mit der Lösung ${zt2(s)} an.`, [opt(r1, true), opt(r2, true), opt(f1, false, 'vorzeichen-vergessen'), opt(f2, false, 'sub-addiert'), opt(f3, false, 'sub-addiert')], hM, { mehrfach: true, nachweis: [{ art: 'passend', x: zt2(s) }] }); },
    () => { const a = zz(2, 6), s = -zz(1, 5), d = zz(1, 12), g = `${a}x + {{a}} = ${d}`;
      return luecken(Z(`Ergänze die fehlende Zahl so, dass x = ${zt2(s)} die Lösung ist.`, g), { a: lk(d - a * s, [[d + a * s, 'vorzeichen-vergessen']]) }, hM, { nachweis: [{ art: 'fuellen', gleichung: g, x: zt2(s) }] }); },
    () => { const a = zz(2, 5), b = zz(1, 6), s = zz(2, 7), c = zz(1, a - 1), d = a * (s - b) - c * s, g = GL(`${a} · (x − ${b})`, lin(c, d)), w = wahl([s, s, s + 1]);
      if (d === 0) return null;
      return jaNein(Z(g, `Prüfe, ob x = ${w} die Gleichung löst.`), g, w, w === s, hM, {}, { falschJa: 'Ja. Die Klammer darf man weglassen.', falschNein: 'Nein. Mit einer Klammer gibt es keine Lösung.', fvJa: 'klammer-ignoriert', fvNein: false }); },
    () => { const a = zz(3, 5), b = zz(1, 9), c = 1, s = zz(2, 6), d = (a - c) * s + b, k = kind(), w = s + zz(1, 3), d2 = d + (a - c) * (w - s);
      return auswahl(Z(`${k} löst ${GL(lin(a, b), lin(c, d))}.`, `${Er(k)} rechnet: ${GL(lin(a, b), lin(c, d))} | − ${b}`, `${Er(k)} schreibt: ${GL(`${a}x`, lin(c, d2 - b))} | − x`, `${Er(k)} schreibt: ${GL(`${a - c}x`, d2 - b)} | : ${a - c}`, `${Er(k)} erhält x = ${w}.`, `Probe von ${k}: ${a - c} · ${w} = ${(a - c) * w}. ${Er(k)} sagt: Die Lösung stimmt.`, 'Beurteile die Probe.'),
        [opt(`Stimmt nicht. Die Probe gehört in die Ausgangsgleichung: ${a} · ${w} + ${b} = ${a * w + b}, aber ${w} + ${d} = ${w + d}.`, true), opt(`Stimmt. ${a - c} · ${w} = ${(a - c) * w}.`, false, 'probe-umgeformt'), opt(`Stimmt. Am Ende steht x = ${w}.`, false, 'gl-x-falsch-festgelegt'), opt(`Stimmt nicht. ${a - c} · ${w} ist nicht ${(a - c) * w}.`, false)], hM, { nachweis: [FREI('Probe in der Ausgangsgleichung'), `${a} · ${w} + ${b} = ${a * w + b}`, `${w} + ${d} = ${w + d}`] }); },
  ]);
  const hE = H('E', 'Setze ein und rechne beide Seiten getrennt aus. Negative Zahlen und Brüche setzt du in Klammern ein.');
  S(P1, 'E', [
    () => { const p = -zz(2, 5), q = zz(1, 4), r = zz(1, 9), s = -zz(1, 4), A = q * s + r - p * s, g = `{{a}} − ${-p}x = ${t(q, 'x', r, '')}`;
      return luecken(Z(`Ergänze die fehlende Zahl so, dass x = ${zt2(s)} die Lösung ist.`, g), { a: lk(A, [[q * s + r + p * s, 'minus-mal-minus'], [-A, 'vorzeichen-vergessen']]) }, hE, { nachweis: [{ art: 'fuellen', gleichung: g, x: zt2(s) }] }); },
    () => { const a = zz(3, 6), c = zz(1, a - 1), b = zz(1, 9), d = zz(1, 9), z = d - b, n = a - c;
      if (z % n === 0) return null;
      const g = GL(lin(a, b), lin(c, d)), s = qt(z, n);
      return loesWahl(Z(g, 'Wähle die Lösung.', 'Prüfe deine Wahl durch Einsetzen.'), g, s, [[qt(-z, n), 'gl-gegenoperation'], [String(z), 'sach-schritt-vergessen'], [qt(n, z), 'div-vertauscht'], [qt(d + b, n), 'sub-addiert'], [qt(z, a + c), 'gl-eine-seite']], hE, {}, { anzahl: 4 }); },
    () => { const s2 = zz(1, 5) * 2 + 1, s = -s2 / 2, a = zz(2, 4) * 2, b = zz(1, 9), c = zz(1, 3);
      const r1 = GL(`${a} · (x + ${b})`, dz(a * (s + b))), r2 = GL(t(2, 'x', c, ''), dz(2 * s + c)), f1 = GL(`${a} · (x + ${b})`, dz(a * s + b)), f2 = GL(t(2, 'x', -c, ''), dz(2 * s + c)), f3 = GL(t(2, 'x', c, ''), dz(-2 * s + c));
      if (new Set([r1, r2, f1, f2, f3]).size < 5 || a * (s + b) === a * s + b) return null;
      return auswahl(`Kreuze alle Gleichungen mit der Lösung ${dz(s)} an.`, [opt(r1, true), opt(r2, true), opt(f1, false, 'verteilung-halb'), opt(f2, false, 'sub-addiert'), opt(f3, false, 'vorzeichen-vergessen')], hE, { mehrfach: true, nachweis: [{ art: 'passend', x: dz(s) }] }); },
    () => { const a = zz(2, 5), b = zz(1, 6), c = wahl([b * a + zz(1, 5), b * a - zz(1, 5)]), g = GL(`${a} · (x + ${b})`, lin(a, c));
      if (c === a * b) return null;
      return auswahl(Z(`Untersuche die Gleichung ${g}.`, 'Wähle die passende Aussage.'), [opt('Keine Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Jede Zahl löst die Gleichung.', false, 'verteilung-halb'), opt(`x = ${zt2(c - a * b)}`, false)], hE, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const s = wahl([1.5, 2.5, 0.5, -1.5]), a = wahl([1.2, 0.4, 2.4, 1.6]), b = zz(1, 9), c = wahl([0.6, 0.8, 0.2]), d = zz(1, 9), g = GL(t(a, 'x', b, ''), t(d, '', -c, 'x'));
      return luecken(Z(`Setze x = ${dz(s)} in die Gleichung ein.`, g, 'Linke Seite: {{a}}', 'Rechte Seite: {{b}}'), { a: lz(a * s + b), b: lz(d - c * s) }, hE, { nachweis: [SEITEN(g, dz(s))] }); },
    () => { const a = zz(2, 5), b = zz(2, 6), s = -zz(1, 4), k = kind(), r = a * (s - b), f = a * s - b, g = GL(`${a} · (x − ${b})`, zt2(r));
      return auswahl(Z(`${k} prüft, ob x = ${zt2(s)} die Gleichung ${g} löst.`, `${Er(k)} rechnet: ${a} · (${zt2(s)}) − ${b} = ${zt2(f)}.`, `${Er(k)} sagt: ${zt2(s)} ist keine Lösung.`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Die Klammer gilt für beide Glieder: ${a} · (${zt2(s)} − ${b}) = ${zt2(r)}.`, true), opt(`Stimmt. ${zt2(f)} ist nicht ${zt2(r)}.`, false, 'verteilung-halb'), opt(`Stimmt. Eine negative Zahl kann keine Lösung sein.`, false), opt(`Stimmt nicht. ${a} · (${zt2(s)}) − ${b} ist ${zt2(-f)}.`, false, 'vorzeichen-vergessen')], hE, { nachweis: [FREI('Klammer für beide Glieder'), `${a} · (${zt2(s)} − ${b}) = ${zt2(r)}`] }); },
  ]);

  // ================= P2: Probieren, auch mit Tabelle =================
  const hF2 = H('F', 'Setze die Zahlen nacheinander für x ein. Schreibe auf, was links und rechts herauskommt.', ['2 · x + 1 mit x = 3: 2 · 3 + 1 = 7.', '3 · x + 2 mit x = 2: 3 · 2 + 2 = 8.'], 'Die Lösung ist die Zahl, bei der beide Zeilen gleich sind.');
  S(P2, 'F', [
    () => { const a = zz(2, 3), s = zz(2, 4), b = zz(1, 5), d = a * s + b, l = lin(a, b, true), xs = [1, 2, 3, 4, 5];
      if (a * 5 + b > 20) return null;
      return probier(Z('Probiere die Zahlen 1 bis 5 für x aus.', 'Ergänze die Tabelle.'), l, String(d), xs, (x) => a * x + b, () => d, [[1, 3], []], hF2, {}, (x) => [[a + x + b, '1x1-addiert']]); },
    () => { const a = zz(2, 3), s = zz(2, 4), b = zz(1, 5), d = (a - 1) * s + b, l = lin(a, b, true), r = lin(1, d, true), xs = [1, 2, 3, 4, 5], g = GL(l, r);
      if (d + 5 > 20) return null;
      return luecken(Z('Die Tabelle zeigt beide Seiten der Gleichung.', g, 'Lies ab: Für x = {{a}} sind beide Seiten gleich.'), { a: lk(s, [[s + 1, 'tabelle-falsche-zeile'], [s - 1, 'tabelle-falsche-zeile']]) }, hF2, { daten: ablese(l, r, xs, (x) => a * x + b, (x) => x + d), nachweis: [{ art: 'loesung', gleichung: g, luecke: 'a' }] }); },
    () => { const a = zz(2, 4), s = zz(2, 5), b = zz(1, 4), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20) return null;
      return gl(Z('Die Waage ist im Gleichgewicht.', g, 'Finde x durch Probieren.'), g, s, 'ergebnis', [[d, 'gl-seitenwert-statt-x'], [d - b, 'sach-schritt-vergessen']], hF2, { bild: waage(a, b, 0, d) }); },
    () => { const s = zz(2, 5), b = zz(1, 6), d = s + b, xs = [1, 2, 3, 4, 5, 6], l = lin(2, 0, true), r = lin(1, b, true);
      if (s * 2 > 20 || b + 6 > 20 || s === b) return null;
      return probier(Z('Probiere die Zahlen 1 bis 6 für x aus.', 'Ergänze die Tabelle.'), l, r, xs, (x) => 2 * x, (x) => x + b, [[2, 4], [1, 5]], hF2, { bild: waage(2, 0, 1, b) }, (x, seite) => (seite === 'l' ? [[x + 2, '1x1-addiert']] : [[x * b, '1x1-addiert']])); },
    () => { const a = zz(2, 3), s = zz(2, 5), b = zz(1, 6), d = (a - 1) * s + b, l = lin(a, 0, true), r = lin(1, d, true), xs = [1, 2, 3, 4, 5, 6];
      if (a * 6 > 20 || d + 6 > 20) return null;
      return probier(Z('Probiere die Zahlen 1 bis 6 für x aus.', 'Ergänze die Tabelle.'), l, r, xs, (x) => a * x, (x) => x + d, [[0, 2, 4], [1, 3, 5]], hF2, { bild: waage(a, 0, 1, d) }, (x, seite) => (seite === 'l' ? [[a + x, '1x1-addiert']] : [[x * d, '1x1-addiert']])); },
    () => { const a = zz(2, 4), s = zz(2, 4), b = zz(1, 6), d = a * s + b, g = GL(lin(a, b, true), d);
      if (d > 20) return null;
      return loesWahl(Z(g, 'Probiere die Zahlen 2, 3 und 4 aus.', 'Wähle die Lösung.'), g, s, [2, 3, 4].filter((x) => x !== s).map((x) => [x]), hF2, { bild: waage(a, b, 0, d) }); },
  ]);
  const hG2 = H('G', 'Probiere systematisch: Setze x = 1, 2, 3 … ein. Vergleiche jedes Mal die linke und die rechte Seite.', ['2x + 3 = 11: x = 3 ergibt 9, x = 4 ergibt 11. Die Lösung ist 4.', '3x + 1 = 13: x = 3 ergibt 10, x = 4 ergibt 13. Die Lösung ist 4.'], 'Wird die linke Seite zu groß, war die Zahl zu groß. Nimm dann eine kleinere Zahl.');
  S(P2, 'G', [
    () => { const a = zz(3, 5), c = zz(1, 2), s = zz(3, 6), b = zz(1, 9), d = (a - c) * s - b, l = lin(a, -b), r = lin(c, d), xs = [s - 2, s - 1, s, s + 1];
      if (d < 1 || a * (s - 2) - b < 0) return null;
      return probier(Z('Probiere die Zahlen aus der Tabelle.', 'Ergänze die Tabelle.'), l, r, xs, (x) => a * x - b, (x) => c * x + d, [[0, 2], [1, 3]], hG2, {}, (x, seite) => (seite === 'l' ? [[a * x + b, 'sub-addiert']] : [[c + x + d, '1x1-addiert']])); },
    () => { const a = zz(3, 5), s = zz(3, 7), b = zz(1, 9), c = 1, d = (a - c) * s + b, l = lin(a, b), r = lin(c, d), xs = [s - 2, s - 1, s, s + 1, s + 2], g = GL(l, r);
      return luecken(Z('Die Tabelle zeigt beide Seiten der Gleichung.', g, 'Lies die Lösung ab: x = {{a}}'), { a: lk(s, [[s + 1, 'tabelle-falsche-zeile'], [s - 1, 'tabelle-falsche-zeile']]) }, hG2, { daten: ablese(l, r, xs, (x) => a * x + b, (x) => c * x + d), nachweis: [{ art: 'loesung', gleichung: g, luecke: 'a' }] }); },
    () => { const a = zz(3, 7), s = zz(3, 9), b = zz(1, 20), d = a * s + b, g = GL(lin(a, b), d);
      return gl(Z(g, 'Löse die Gleichung durch Probieren.'), g, s, 'ergebnis', [[d - b, 'sach-schritt-vergessen'], [d, 'gl-seitenwert-statt-x'], [(d + b) / a, 'gl-gegenoperation']].filter(([w]) => Number.isInteger(w)), hG2); },
    () => { const a = zz(2, 4), s = zz(2, 6), b = zz(2, 9), d = a * s + b, g = GL(lin(a, b), d);
      return loesWahl(Z('Die Waage ist im Gleichgewicht.', g, 'Wähle die Lösung durch Probieren.'), g, s, [[s + 1], [s - 1], [d - b, 'sach-schritt-vergessen']], hG2, { bild: waage(a, b, 0, d) }); },
    () => { const s = zz(2, 7), a = 2, b = zz(1, 9), d = a * s + 1 + b, g = GL(lin(a, b), d);
      return auswahl(Z(g, 'Die Lösung ist keine ganze Zahl.', `Probiere mit x = ${s} und x = ${s + 1}.`, 'Wähle den passenden Bereich.'), [opt(`Zwischen ${s} und ${s + 1}`, true), opt(`Zwischen ${s - 1} und ${s}`, false), opt(`Zwischen ${s + 1} und ${s + 2}`, false)], hG2, { nachweis: [{ art: 'zwischen', gleichung: g }] }); },
    () => { const s = zz(3, 8), a = zz(2, 4), c = a + zz(1, 2), e = zz(1, 6), g = `${a}x + {{a}} = ${t(c, 'x', e, '')}`;
      return luecken(Z('Ergänze die fehlende Zahl.', `Dann ist ${s} die Lösung.`, g), { a: lk(c * s + e - a * s, [[c * s + e, 'sach-schritt-vergessen']]) }, H('G', 'Setze die Lösung auf beiden Seiten ein. Rechne die rechte Seite ganz aus.', ['2x + ▢ = 3x + 1 mit x = 4: rechts 13, links 8 + ▢. Es fehlen 5.', '3x + ▢ = 4x + 2 mit x = 5: rechts 22, links 15 + ▢. Es fehlen 7.'], `Rechne rechts ${c} · ${s} + ${e}. Ziehe davon ${a} · ${s} ab.`), { nachweis: [{ art: 'fuellen', gleichung: g, x: String(s) }] }); },
  ]);
  const hM2 = H('M', 'Probiere systematisch und auch mit negativen Zahlen. Wird der Unterschied der Seiten kleiner, bist du auf dem richtigen Weg.', null, 'Liegt die Lösung zwischen zwei ganzen Zahlen, probiere die Zahl mit „,5“ dazwischen.');
  S(P2, 'M', [
    () => { const s = -zz(1, 4), c = 1, a = zz(2, 3), b = zz(1, 9), d = (a - c) * s + b, l = lin(a, b), r = lin(c, d), xs = [s - 2, s - 1, s, s + 1, s + 2];
      return probier(Z('Probiere die Zahlen aus der Tabelle.', 'Ergänze die Tabelle.'), l, r, xs, (x) => a * x + b, (x) => x + d, [[0, 2, 4], [1, 3]], hM2, {}, (x, seite) => (seite === 'l' ? [[-a * x + b, 'vorzeichen-vergessen']] : [[-x + d, 'vorzeichen-vergessen']])); },
    () => { const s = zz(1, 4) + 0.5, d = 2 * s - 1, l = lin(4, -1), r = lin(2, d), xs = [s - 1, s - 0.5, s, s + 0.5, s + 1], g = GL(l, r);
      return luecken(Z('Die Tabelle zeigt beide Seiten der Gleichung.', g, 'Lies die Lösung ab: x = {{a}}'), { a: lz(s) }, hM2, { daten: ablese(l, r, xs, (x) => 4 * x - 1, (x) => 2 * x + d), nachweis: [{ art: 'loesung', gleichung: g, luecke: 'a' }] }); },
    () => { const s = -zz(1, 5), a = zz(2, 4), c = 1, b = zz(1, 9), d = (a - c) * s + b, g = GL(lin(a, b), lin(c, d));
      return gl(Z(g, 'Löse die Gleichung durch Probieren.', 'Denke auch an negative Zahlen.'), g, zt2(s), 'ergebnis', [[zt2(-s), 'vorzeichen-vergessen'], [qt(d - b, a + c), 'gl-eine-seite']], hM2); },
    () => { const s = -zz(1, 6) - 0.5, g = GL(lin(2, Math.round(-2 * s)), '0');
      return auswahl(Z(g, 'Probiere ganze Zahlen aus.', 'Wähle den Bereich, in dem die Lösung liegt.'), [opt(`Zwischen ${zt2(Math.floor(s))} und ${zt2(Math.ceil(s))}`, true), opt(`Zwischen ${zt2(-Math.ceil(s))} und ${zt2(-Math.floor(s))}`, false, 'vorzeichen-vergessen'), opt(`Zwischen ${zt2(Math.floor(s) - 1)} und ${zt2(Math.floor(s))}`, false), opt(`Zwischen ${zt2(Math.ceil(s))} und ${zt2(Math.ceil(s) + 1)}`, false)], hM2, { nachweis: [{ art: 'zwischen', gleichung: g }] }); },
    () => { const s = zz(1, 3) + 0.5, b = zz(1, 6), l = lin(4, b), xs = [s - 1, s - 0.5, s, s + 0.5];
      // 4x + b = 2x + e mit Lösung s: e = 2s + b.
      const e = 2 * s + b, r2 = lin(2, e);
      return probier(Z('Probiere die Zahlen aus der Tabelle.', 'Ergänze die Tabelle.', 'Die Lösung steht in der Tabelle.'), l, r2, xs, (x) => 4 * x + b, (x) => 2 * x + e, [[1, 2], [0, 3]], hM2, {}, () => []); },
    () => { const s = zz(2, 6) + 0.5, b = zz(1, 9), d = 2 * s + b, k = kind(), g = GL(lin(2, b), dz(d));
      if (!Number.isInteger(d)) return null;
      return auswahl(Z(g, `${k} probiert x = ${Math.floor(s)} und x = ${Math.ceil(s)}.`, `${Er(k)} sagt: Die Gleichung hat keine Lösung.`, 'Beurteile die Aussage.'),
        [opt(`Stimmt nicht. Die Lösung ${dz(s)} liegt zwischen ${Math.floor(s)} und ${Math.ceil(s)}.`, true), opt('Stimmt. Ganze Zahlen passen nicht.', false, 'gl-keine-loesung-null'), opt(`Stimmt nicht. Die Lösung ist ${d - b}.`, false, 'sach-schritt-vergessen'), opt('Stimmt. Eine Lösung muss eine ganze Zahl sein.', false)], hM2, { nachweis: [FREI(`Lösung ${dz(s)}`), `2 · ${dz(s)} + ${b} = ${d}`] }); },
  ]);
  const hE2 = H('E', 'Probieren ist nur dann schnell, wenn die Lösung eine einfache Zahl ist. Grenze die Lösung erst mit ganzen Zahlen ein.');
  S(P2, 'E', [
    () => { const s = -zz(1, 3) - 0.5, a = zz(3, 5), c = 1, b = zz(1, 9), e = (a - c) * s + b, xs = [s - 1, s - 0.5, s, s + 0.5, s + 1];
      if (!Number.isInteger(e)) return null;
      return probier(Z('Probiere die Zahlen aus der Tabelle.', 'Ergänze die Tabelle.'), lin(a, b), lin(c, e), xs, (x) => a * x + b, (x) => x + e, [[0, 2, 4], [1, 2, 3]], hE2, {}, (x, seite) => (seite === 'l' ? [[-a * x + b, 'vorzeichen-vergessen']] : [])); },
    () => { const n = wahl([3, 3, 6, 7]), z = zz(1, n - 1), a = n, b = zz(1, 9), d = z + b, g = GL(lin(a, b), d);
      if (qt(z, n).includes(',') || z % n === 0 || (n === 6 && [2, 3, 4].includes(z))) return null;
      return gl(Z(g, 'Löse die Gleichung.', 'Gib die Lösung als Bruch an.'), g, qt(z, n), 'ergebnis', [[qt(n, z), 'div-vertauscht'], [String(z), 'sach-schritt-vergessen'], [qt(d + b, n), 'gl-gegenoperation']], hE2); },
    () => { const s = zz(1, 4) + wahl([0.2, 0.4, 0.6, 0.8]), b = zz(1, 9), d = Math.round((5 * s + b) * 1000) / 1000, l = lin(5, b), g = GL(l, dz(d)), xs = [Math.floor(s) - 1, Math.floor(s), Math.ceil(s), Math.ceil(s) + 1];
      return auswahl(Z(g, 'Die Tabelle zeigt die linke Seite für einige Zahlen.', 'Wähle den Bereich, in dem die Lösung liegt.'), [opt(`Zwischen ${Math.floor(s)} und ${Math.ceil(s)}`, true), opt(`Zwischen ${Math.floor(s) - 1} und ${Math.floor(s)}`, false), opt(`Zwischen ${Math.ceil(s)} und ${Math.ceil(s) + 1}`, false), opt(`Zwischen ${zt2(-Math.ceil(s))} und ${zt2(-Math.floor(s))}`, false, 'vorzeichen-vergessen')], hE2, { daten: { kopf: ['x', ...xs.map(dz)], zeilen: [[l, ...xs.map((x) => dz(5 * x + b))]] }, nachweis: [{ art: 'zwischen', gleichung: g }] }); },
    () => { const a = zz(2, 4), b = zz(1, 5), c = zz(2, 3), g = GL(`${a} · (x + ${b}) − ${c}x`, lin(a - c, a * b));
      if (a === c) return null;
      return auswahl(Z(`${kind()} probiert x = 1, x = 2 und x = 3 in ${g}.`, 'Jedes Mal sind beide Seiten gleich.', 'Wähle die passende Aussage.'), [opt('Jede Zahl löst die Gleichung.', true), opt('x = 0', false, 'gl-keine-loesung-null'), opt('Keine Zahl löst die Gleichung.', false), opt('x = 3', false)], hE2, { nachweis: [{ art: 'loesung', gleichung: g }] }); },
    () => { const s = wahl([-2.5, -1.5, -0.5, 0.5]), a = 4, c = 2, b = zz(1, 9), e = (a - c) * s + b, xs = [s - 1, s - 0.5, s, s + 0.5];
      if (!Number.isInteger(e)) return null;
      return probier(Z('Probiere die Zahlen aus der Tabelle.', 'Ergänze die Tabelle.'), lin(a, b), lin(c, e), xs, (x) => a * x + b, (x) => c * x + e, [[0, 1, 2, 3], [0, 2]], hE2, {}, () => []); },
    () => { const n = wahl([3, 7, 9]), z = zz(1, n - 1), b = zz(1, 9), g = GL(lin(n, b), z + b);
      if (z % n === 0 || (n === 9 && z % 3 === 0)) return null;
      return auswahl(Z(g, 'Begründe, warum Probieren hier schwer ist.'), [opt(`Die Lösung ${qt(z, n)} ist keine ganze Zahl und keine abbrechende Dezimalzahl.`, true), opt('Die Gleichung hat keine Lösung.', false, 'gl-keine-loesung-null'), opt('Die Lösung ist eine negative Zahl.', false, 'vorzeichen-vergessen'), opt('Bei Gleichungen mit plus geht Probieren nie.', false)], hE2, { nachweis: [FREI(`Lösung ${qt(z, n)}`)] }); },
  ]);
}

// Zahl als Text mit echtem Minuszeichen.
function zt2(n) { return n < 0 ? `−${-n}` : String(n); }
