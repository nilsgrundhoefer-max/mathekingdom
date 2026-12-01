// Aufgaben zu 8.2.1 „Rechteck und Quadrat“ (ADR 0069).
// R1: Umfang und Flächeninhalt berechnen. R2: fehlende Seiten bestimmen und Sachaufgaben lösen.
// F: am Raster und mit kleinen ganzen Zahlen, immer mit Bild. G: Skizze und Text mit ganzen Zahlen. M: Dezimalzahlen, gemischte Einheiten,
// rückwärts, a und ha. E: Seiten als Terme, Formeln umstellen, Aussagen prüfen, mehrere Schritte.

import { S, H, zz, wahl, mische, Z, opt, auswahl, luecken, kind, LF, Q, T, ganz, zahl, lk, fl, lg, term, gl,
  NB, NF, NG, UM, FREI, URTEIL, FIGUREN, PAARE, MASS, rasterBild, faktorAufgabe, UF, FV, SV, FG, EN, UZ, dz, r1, rechteckBild } from './8-2-flaechen.mjs';

const R1 = '8.2.1-R1', R2 = '8.2.1-R2', UH = 'umfang-halb', QV = 'quadrat-verdoppelt';
const L = (x, e = 'cm') => T(Math.round(x * LF[e]), e);
const F = (x, e = 'cm') => T(Math.round(x * LF[e] ** 2), Q(e));
const ml = (x, e = 'cm') => Math.round(x * LF[e]), ma = (x, e = 'cm') => Math.round(x * LF[e] ** 2);
const zs = (text) => String(text).split(/(?<=\.) /);
const paar = (min = 3, max = 9) => { const a = zz(min + 1, max), b = zz(min - 1, a - 1); return [a, b]; };
const dezimal = () => { const a = wahl([2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.5]), b = wahl([2, 3, 4, 5, 6, 1.5, 2.5].filter((x) => x < a)); return [a, b]; };
const stueckR = (a, b, n) => ({ n, teile: [{ ecken: [[0, 0], [a, 0], [a, b], [0, b]] }], hoehen: [], masse: [] });

const BSP_A = ['a = 5 cm und b = 3 cm: 5 cm · 3 cm = 15 cm².', 'a = 7 cm und b = 4 cm: 7 cm · 4 cm = 28 cm².', 'a = 9 cm und b = 2 cm: 9 cm · 2 cm = 18 cm².'];
const BSP_U = ['a = 5 cm und b = 3 cm: 5 cm + 3 cm = 8 cm. Dann 2 · 8 cm = 16 cm.', 'a = 7 cm und b = 4 cm: 7 cm + 4 cm = 11 cm. Dann 2 · 11 cm = 22 cm.', 'a = 9 cm und b = 2 cm: 9 cm + 2 cm = 11 cm. Dann 2 · 11 cm = 22 cm.'];
const BSP_Q = ['Seite 3 cm: 3 cm · 3 cm = 9 cm². Der Umfang ist 4 · 3 cm = 12 cm.', 'Seite 5 cm: 5 cm · 5 cm = 25 cm². Der Umfang ist 4 · 5 cm = 20 cm.', 'Seite 10 cm: 10 cm · 10 cm = 100 cm². Der Umfang ist 4 · 10 cm = 40 cm.'];
const BSP_R = ['A = 24 cm² und a = 6 cm: 24 cm² : 6 cm = 4 cm.', 'A = 35 cm² und a = 7 cm: 35 cm² : 7 cm = 5 cm.', 'A = 54 cm² und a = 9 cm: 54 cm² : 9 cm = 6 cm.'];
const BSP_UR = ['Umfang 20 cm, eine Seite 6 cm: 20 cm : 2 = 10 cm. Dann 10 cm − 6 cm = 4 cm.', 'Umfang 26 cm, eine Seite 9 cm: 26 cm : 2 = 13 cm. Dann 13 cm − 9 cm = 4 cm.', 'Quadrat mit Umfang 28 cm: 28 cm : 4 = 7 cm.'];
const hA = (n, raster) => H(n, n === 'E' ? 'Schreibe die Formel A = a · b auf und setze ein. Achte am Ende auf die Einheit.' : n === 'M' ? 'Es gilt A = a · b. Beide Seiten brauchen dieselbe Einheit.' : 'Rechne Seite mal Seite.', BSP_A, raster ? 'Zähle die Kästchen an der Seite unten und an der Seite links.' : n === 'M' ? 'Wandle zuerst um, wenn die Einheiten verschieden sind. Rechne dann.' : 'Die Seiten stehen am Bild oder im Text. Die Einheit vom Flächeninhalt hat eine kleine 2.');
const hU = (n, raster) => H(n, n === 'E' || n === 'M' ? 'Es gilt u = 2 · (a + b). Der Umfang ist eine Länge.' : 'Der Umfang ist der Weg einmal außen um die Figur. Addiere beide Seiten und verdopple.', BSP_U, raster ? 'Zähle die Kästchen an der Seite unten und an der Seite links. Jede Seite gibt es zweimal.' : n === 'M' ? 'Addiere zuerst die beiden Seiten in der Klammer. Verdopple dann.' : 'Jede Seite gibt es im Rechteck zweimal.');
const hQ = (n) => H(n, n === 'E' ? 'Im Quadrat gilt A = a² und u = 4 · a.' : n === 'M' ? 'Im Quadrat gilt A = a² und u = 4 · a. a² heißt a · a.' : 'Im Quadrat sind alle vier Seiten gleich lang. Rechne für den Flächeninhalt Seite mal Seite.', BSP_Q, n === 'M' ? 'a² ist nicht 2 · a. Rechne die Seite mal sich selbst.' : 'Für den Umfang nimmst du die Seite mal 4.');
const hR = (n) => H(n, n === 'E' ? 'Stelle die Formel nach der gesuchten Größe um oder setze zuerst ein und löse die Gleichung.' : 'Rechne rückwärts: Teile den Flächeninhalt durch die bekannte Seite.', BSP_R, n === 'M' ? 'Mach die Probe: Seite mal Seite muss den gegebenen Flächeninhalt ergeben.' : 'Suche die Seite mit Maß. Teile den Flächeninhalt durch sie.');
const hUR = (n) => H(n, n === 'E' ? 'Stelle u = 2 · (a + b) um oder rechne in Schritten zurück.' : 'Im Rechteck ist der halbe Umfang eine Seite plus die andere Seite. Im Quadrat ist der Umfang viermal die Seite.', BSP_UR, n === 'M' ? 'Halbiere zuerst den Umfang. Ziehe dann die bekannte Seite ab.' : 'Halbiere zuerst den Umfang. Ziehe dann die Seite mit Maß ab.');
const hS = (n) => H(n, n === 'E' ? 'Überlege zuerst, ob der Rand oder die Fläche gefragt ist. Rechne dann Schritt für Schritt und prüfe die Einheit.' : n === 'M' ? 'Zaun, Rand und Leiste gehören zum Umfang. Teppich, Farbe und Rasen gehören zum Flächeninhalt.' : 'Ein Zaun läuft außen herum: Das ist der Umfang. Teppich bedeckt die Fläche: Das ist der Flächeninhalt.', [BSP_U[0], BSP_A[1], BSP_A[2]], n === 'M' ? 'Notiere, was gegeben und was gesucht ist. Rechne erst das Rechteck aus und dann weiter.' : 'Lies den Text noch einmal: Geht es um den Rand oder um die Fläche?');

// Sachzusammenhänge: [Satz, Einheit, Rand (Umfang), Fläche]
const SACH = [['Ein Zimmer hat die Form von einem Rechteck.', 'm', 'An den Rand vom Zimmer kommt eine Leiste.', 'Im Zimmer wird Teppich verlegt.'], ['Ein Garten hat die Form von einem Rechteck.', 'm', 'Um den Garten kommt ein Zaun.', 'Im Garten wird Rasen gesät.'],
  ['Ein Bild hat die Form von einem Rechteck.', 'cm', 'Um das Bild kommt ein Rahmen.', 'Auf das Bild kommt eine Scheibe aus Glas.'], ['Der Burghof hat die Form von einem Rechteck.', 'm', 'Um den Burghof läuft eine Mauer.', 'Der Burghof wird gepflastert.'],
  ['Der Teppich im Rittersaal hat die Form von einem Rechteck.', 'm', 'Der Rand vom Teppich bekommt eine Borte.', 'Der Teppich wird gereinigt.']];
const FAKTOREN_R = [['Beide Seiten werden verdoppelt.', 4, 'Flächeninhalt'], ['Die Seite a wird verdoppelt. Die Seite b bleibt gleich.', 2, 'Flächeninhalt'], ['Die Seite a wird verdoppelt. Die Seite b wird halbiert.', 1, 'Flächeninhalt'], ['Die Seite a wird verdreifacht. Die Seite b bleibt gleich.', 3, 'Flächeninhalt'],
  ['Die Seite b wird halbiert. Die Seite a bleibt gleich.', 0.5, 'Flächeninhalt'], ['Beide Seiten werden verdoppelt.', 2, 'Umfang'], ['Beide Seiten werden halbiert.', 0.5, 'Umfang']];
const FAKTOREN_R_RUECK = [['Der Flächeninhalt soll gleich bleiben. Die Seite a wird verdoppelt.', 0.5], ['Der Flächeninhalt soll gleich bleiben. Die Seite a wird halbiert.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Seite a bleibt gleich.', 2], ['Der Flächeninhalt soll sich vervierfachen. Die Seite a wird verdoppelt.', 2], ['Der Flächeninhalt soll sich verdoppeln. Die Seite a wird auch verdoppelt.', 1]];

export function rechteck8() {
  // ================= R1: Umfang und Flächeninhalt berechnen =================
  S(R1, 'F', [
    () => { const [a, b] = paar(3, 7); const bild = rechteckBild(a, b, 'cm', { raster: true }); if (!bild) return null;
      return fl('F', Z('Das Bild zeigt ein Rechteck auf dem Raster.', 'Bestimme den Flächeninhalt.'), ma(a * b), 'cm', [[ma(2 * (a + b)), UF], [ma(a + b), UF]], hA('F', true), { bild, nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b))] }); },
    () => { const [a, b] = paar(3, 7); const bild = rechteckBild(a, b, 'cm', { raster: true }); if (!bild) return null;
      return luecken(Z('Das Bild zeigt ein Rechteck auf dem Raster.', 'Berechne den Umfang.', 'u = 2 · ({{a}} cm + {{b}} cm)', 'u = {{u}} cm'), { a: lk(a), b: lk(b), u: lk(2 * (a + b), [[a + b, UH], [a * b, UF]]) }, hU('F', true), { bild, reihenfolgeEgal: ['a', 'b'], nachweis: [`2 · (${L(a)} + ${L(b)}) = ${L(2 * (a + b))}`, NB('umfang', L(2 * (a + b)))] }); },
    () => { const s = zz(3, 9);
      return luecken(Z('Das Bild zeigt ein Quadrat.', 'Berechne den Flächeninhalt.', 'A = {{a}} cm · {{b}} cm', 'A = {{A}} cm²'), { a: lk(s), b: lk(s), A: lk(s * s, [[2 * s, QV], [4 * s, UF]]) }, hQ('F'), { bild: rechteckBild(s, s, 'cm', { zeige: ['a'] }), nachweis: [`${L(s)} · ${L(s)} = ${F(s * s)}`, NB('inhalt', F(s * s))] }); },
    () => { const [a, b] = paar(3, 9);
      return auswahl(Z('Das Bild zeigt ein Rechteck.', 'Kreuze die Rechnung für den Umfang an.'), [opt(`u = 2 · (${L(a)} + ${L(b)})`, true), opt(`u = ${L(a)} · ${L(b)}`, false, UF), opt(`u = ${L(a)} + ${L(b)}`, false, UH)], hU('F'), { bild: rechteckBild(a, b, 'cm'), nachweis: [`2 · (${L(a)} + ${L(b)}) = ${L(2 * (a + b))}`, NB('umfang', L(2 * (a + b)))] }); },
    () => { for (let i = 0; i < 200; i++) { const m = mische([[zz(2, 4), zz(1, 3)], [zz(2, 4), zz(2, 4)], [zz(1, 3), zz(2, 4)]]); if (new Set(m.map(([a, b]) => a * b)).size < 3) continue;
        const bild = rasterBild(m.map(([a, b], k) => stueckR(a, b, 'ABC'[k]))); if (!bild) continue; const ziel = wahl(m), A = ziel[0] * ziel[1];
        return auswahl(Z('Das Bild zeigt drei Rechtecke auf dem Raster.', `Kreuze die Figur mit dem Flächeninhalt ${F(A)} an.`), m.map(([a, b], k) => opt('ABC'[k], a * b === A)), hA('F', true), { bild, nachweis: [...m.map(([a, b], k) => NB('inhalt', F(a * b), 'ABC'[k])), FIGUREN(F(A))] }); }
      return null; },
    () => { const [a, b] = paar(3, 9);
      return fl('F', Z('Das Bild zeigt ein Rechteck.', 'Berechne den Flächeninhalt.'), ma(a * b), 'cm', [[ma(2 * (a + b)), UF], [ma(a + b), UF]], hA('F'), { bild: rechteckBild(a, b, 'cm'), nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b))] }); },
  ]);

  S(R1, 'G', [
    () => { const [a, b] = paar(4, 15), e = wahl(['m', 'dm']);
      return fl('G', Z(`Ein Rechteck hat die Seiten a = ${L(a, e)} und b = ${L(b, e)}.`, 'Berechne den Flächeninhalt.'), ma(a * b, e), e, [[ma(2 * (a + b), e), UF], [ma(a + b, e), UF]], hA('G'), { nachweis: [`${L(a, e)} · ${L(b, e)} = ${F(a * b, e)}`, NF('rechteck', { a: L(a, e), b: L(b, e) }, 'inhalt', F(a * b, e))] }); },
    () => { const s = zz(4, 15);
      return lg('G', Z('Das Bild zeigt ein Quadrat.', 'Berechne den Umfang.'), ml(4 * s), 'cm', [[ml(s * s), UF], [ml(2 * s), UH]], hQ('G'), { bild: rechteckBild(s, s, 'cm', { zeige: ['a'] }), nachweis: [`4 · ${L(s)} = ${L(4 * s)}`, NB('umfang', L(4 * s))] }); },
    () => { const [a, b] = paar(4, 12);
      return luecken(Z('Das Bild zeigt ein Rechteck.', 'Berechne den Umfang und den Flächeninhalt.', 'Umfang: u = {{u}} cm', 'Flächeninhalt: A = {{A}} cm²'), { u: lk(2 * (a + b), [[a + b, UH], [a * b, UF]]), A: lk(a * b, [[2 * (a + b), UF]]) }, hU('G'), { bild: rechteckBild(a, b, 'cm'), nachweis: [`2 · (${L(a)} + ${L(b)}) = ${L(2 * (a + b))}`, NB('umfang', L(2 * (a + b))), `${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b))] }); },
    () => { const s = zz(4, 12), e = wahl(['m', 'dm', 'cm']);
      return fl('G', Z(`Ein Quadrat hat die Seite a = ${L(s, e)}.`, 'Berechne den Flächeninhalt.'), ma(s * s, e), e, [[ma(2 * s, e), QV], [ma(4 * s, e), UF]], hQ('G'), { nachweis: [`${L(s, e)} · ${L(s, e)} = ${F(s * s, e)}`, NF('quadrat', { a: L(s, e) }, 'inhalt', F(s * s, e))] }); },
    () => { const [a, b] = paar(4, 12), kn = kind(), stimmt = zz(1, 3) === 1, u = 2 * (a + b); if (u === a * b || 2 * a * b === u) return null;
      return auswahl(Z(`${kn} berechnet den Flächeninhalt des Rechtecks:`, stimmt ? `A = ${L(a)} · ${L(b)} = ${F(a * b)}` : `A = 2 · (${L(a)} + ${L(b)}) = ${F(u)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(u)}.`, false, UF), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(2 * a * b)}.`)]
          : [opt('Die Rechnung stimmt.', false, UF), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(a * b)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${F(2 * a * b)}.`)],
        hA('G'), { bild: rechteckBild(a, b, 'cm'), nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b)), URTEIL(stimmt, stimmt ? null : F(a * b))] }); },
    () => { const [satz, e, rand, flaeche] = wahl(SACH), [a, b] = paar(3, 12), umfang = zz(0, 1) === 1;
      return auswahl(Z(...zs(satz), umfang ? rand : flaeche, 'Kreuze die passende Rechnung an.'), umfang ? [opt(`2 · (${L(a, e)} + ${L(b, e)})`, true), opt(`${L(a, e)} · ${L(b, e)}`, false, UF), opt(`${L(a, e)} + ${L(b, e)}`, false, UH)] : [opt(`${L(a, e)} · ${L(b, e)}`, true), opt(`2 · (${L(a, e)} + ${L(b, e)})`, false, UF), opt(`${L(a, e)} · ${L(b, e)} : 2`, false, FV)],
        hS('G'), { bild: rechteckBild(a, b, e), nachweis: umfang ? [`2 · (${L(a, e)} + ${L(b, e)}) = ${L(2 * (a + b), e)}`, NB('umfang', L(2 * (a + b), e))] : [`${L(a, e)} · ${L(b, e)} = ${F(a * b, e)}`, NB('inhalt', F(a * b, e))] }); },
  ]);

  S(R1, 'M', [
    () => { const [a, b] = dezimal();
      return fl('M', 'Berechne den Flächeninhalt des Rechtecks.', ma(a * b), 'cm', [[ma(2 * (a + b)), UF], [ma(a + b), UF]], hA('M'), { bild: rechteckBild(a, b, 'cm'), nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b))] }); },
    () => { const a = zz(2, 9), b = wahl([12, 15, 18, 24, 25, 35, 45].filter((x) => x !== 10 * a));
      return fl('M', `Ein Rechteck hat die Seiten a = ${a} dm und b = ${b} cm. Berechne den Flächeninhalt in cm².`, ma(10 * a * b), 'cm', [[ma(a * b), EN], [ma(100 * a * b), UZ], [ma(2 * (10 * a + b)), UF]], H('M', 'Die Seiten haben verschiedene Einheiten. Wandle zuerst alles in cm um.', null, 'Es gilt 1 dm = 10 cm. Schreibe die umgewandelte Seite auf, bevor du rechnest.'),
        { verlangt: true, nachweis: [`${a} dm = ${10 * a} cm`, `${10 * a} cm · ${b} cm = ${F(10 * a * b)}`, NF('rechteck', { a: `${10 * a} cm`, b: `${b} cm` }, 'inhalt', F(10 * a * b))] }); },
    () => { const a = r1(zz(4, 12) + wahl([0.5, 0.2, 0.8])), b = r1(zz(2, 6) + wahl([0.4, 0.5, 0.6])), u = r1(2 * (a + b));
      return lg('M', `Ein Rechteck hat die Seiten a = ${L(a, 'm')} und b = ${L(b, 'm')}. Berechne den Umfang.`, ml(u, 'm'), 'm', [[ml(r1(a + b), 'm'), UH]], hU('M'), { nachweis: [`2 · (${L(a, 'm')} + ${L(b, 'm')}) = ${L(u, 'm')}`, NF('rechteck', { a: L(a, 'm'), b: L(b, 'm') }, 'umfang', L(u, 'm'))] }); },
    () => { const s = wahl([1.5, 2.5, 3.5, 4.5, 0.8, 1.2, 0.6, 1.1]);
      return fl('M', 'Berechne den Flächeninhalt des Quadrats mit der Formel A = a².', ma(s * s), 'cm', [[ma(2 * s), QV], [ma(4 * s), UF]], hQ('M'), { bild: rechteckBild(s, s, 'cm', { zeige: ['a'] }), nachweis: [`${L(s)} · ${L(s)} = ${F(s * s)}`, NB('inhalt', F(s * s))] }); },
    () => { const a = zz(2, 6), b = wahl([12, 15, 18, 25, 35]), kn = kind(), A = 10 * a * b, u = 2 * (10 * a + b);
      return auswahl(`Ein Rechteck hat die Seiten a = ${a} dm und b = ${b} cm. ${kn} rechnet: A = ${a} · ${b} = ${a * b}, also ${F(a * b)}. Prüfe die Rechnung.`,
        [opt('Die Rechnung stimmt.', false, EN), opt(`Die Rechnung stimmt nicht. ${kn} hat die Einheiten nicht angeglichen. Richtig sind ${F(A)}.`, true), opt(`Die Rechnung stimmt nicht. ${kn} hat sich verrechnet. Richtig sind ${F(a * b * 100)}.`, false, UZ), opt(`Die Rechnung stimmt nicht. ${kn} hat die falsche Formel genommen. Richtig sind ${F(u)}.`, false, UF)],
        H('M', 'Sieh dir die Einheiten der beiden Seiten an, bevor du die Rechnung prüfst.', null, 'Es gilt 1 dm = 10 cm. Rechne mit beiden Seiten in cm nach.'), { nachweis: [`${a} dm = ${10 * a} cm`, `${10 * a} cm · ${b} cm = ${F(A)}`, NF('rechteck', { a: `${10 * a} cm`, b: `${b} cm` }, 'inhalt', F(A)), URTEIL(false, F(A))] }); },
    () => { const a = wahl([1.2, 1.5, 2.4, 2.5, 3.5]), b = wahl([40, 50, 60, 80]), bm = b / 100, u = r1(2 * (a + bm)), A = Math.round(a * b) / 100;
      return luecken(`Rechne im Heft: Ein Rechteck hat die Seiten a = ${dz(a)} m und b = ${b} cm. Bestimme den Umfang in m und den Flächeninhalt in m².\nUmfang: u = {{u}} m\nFlächeninhalt: A = {{A}} m²`, { u: lk(dz(u), [[dz(r1(a + bm)), UH], [dz(r1(2 * (a + b))), EN]]), A: lk(dz(A), [[dz(Math.round(a * b * 100) / 100), EN]]) },
        H('M', 'Wandle zuerst b in m um. Rechne dann den Umfang und den Flächeninhalt.', null, 'Es gilt 100 cm = 1 m. Teile die Maßzahl in cm durch 100.'), { nachweis: [`${b} cm = ${dz(bm)} m`, `2 · (${dz(a)} m + ${dz(bm)} m) = ${dz(u)} m`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(bm)} m` }, 'umfang', `${dz(u)} m`), `${dz(a)} m · ${dz(bm)} m = ${dz(A)} m²`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(bm)} m` }, 'inhalt', `${dz(A)} m²`)] }); },
  ]);

  S(R1, 'E', [
    () => { const [a, b] = dezimal(), nach = wahl(['mm²', 'dm²']), A = ma(a * b), ziel = T(A, nach); if (/,\d{4}/.test(ziel)) return null;
      return fl('E', `Berechne den Flächeninhalt des Rechtecks und gib ihn in ${nach} an.`, A, nach.slice(0, -1), [[A * 10, UZ], [Math.round(A / 10), UZ], [ma(2 * (a + b)), UF]], hA('E'), { bild: rechteckBild(a, b, 'cm'), verlangt: true, nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NB('inhalt', F(a * b)), UM(F(a * b), ziel)] }); },
    () => { const p = zz(2, 7), q = zz(2, 6);
      const [text, loesung, fehler, extra] = wahl([[`Ein Rechteck hat die Seiten a = x + ${p} und b = ${q} (in cm). Gib einen Term für den Umfang an und vereinfache ihn.`, `2x + ${2 * p + 2 * q}`, [[`x + ${p + q}`, UH], [`${q}x + ${q * p}`, UF], [`2x + ${p + q}`, 'verteilung-halb']], {}],
        [`Ein Quadrat hat die Seite a = x + ${p} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `x² + ${2 * p}x + ${p * p}`, [[`x² + ${p * p}`, 'binom-mittelglied-halb'], [`4x + ${4 * p}`, UF], [`2x + ${2 * p}`, QV]], { hoch: 2 }],
        [`Ein Rechteck hat die Seiten a = ${q}x und b = x + ${p} (in cm). Gib einen Term für den Flächeninhalt an und vereinfache ihn.`, `${q}x² + ${q * p}x`, [[`${q}x² + ${p}`, 'verteilung-halb'], [`${2 * q + 2}x + ${2 * p}`, UF]], { hoch: 2 }]]);
      return term(text, loesung, ['x'], fehler, H('E', 'Setze die Terme in die Formel ein. Löse dann die Klammer auf und fasse zusammen.'), { ...extra, nachweis: [FREI('Formel für Rechteck oder Quadrat mit den Termen eingesetzt')] }); },
    () => { const [text, k, was] = wahl(FAKTOREN_R);
      return faktorAufgabe(`Ein Rechteck wird verändert: ${text} Gib an, wie sich der ${was} ändert.`, k, 'Er', was === 'Umfang' ? 'Setze die veränderten Seiten in u = 2 · (a + b) ein und vergleiche mit vorher.' : 'Setze die veränderten Seiten in A = a · b ein und vergleiche mit vorher.'); },
    () => { const s = zz(4, 8), d = zz(1, s - 2), kn = kind();
      return auswahl(`${kn} behauptet: „Zwei Rechtecke mit dem gleichen Umfang haben auch den gleichen Flächeninhalt.“ Prüfe die Aussage und kreuze die richtige Begründung an.`,
        [opt(`Die Aussage stimmt nicht. Ein Rechteck mit ${s + d} cm und ${s - d} cm und ein Quadrat mit ${s} cm haben beide den Umfang ${4 * s} cm, aber ${(s + d) * (s - d)} cm² und ${s * s} cm².`, true), opt('Die Aussage stimmt. Der Umfang legt beide Seiten fest.', false, 'gleicher-umfang-gleiche-flaeche'), opt('Die Aussage stimmt. Bei gleichem Umfang ist a · b immer gleich groß.', false, 'gleicher-umfang-gleiche-flaeche'), opt('Die Aussage stimmt nicht. Bei gleichem Umfang hat immer das längere Rechteck den größeren Flächeninhalt.')],
        H('E', 'Suche ein Gegenbeispiel: zwei Rechtecke mit gleichem Umfang. Rechne beide Flächeninhalte aus.'), { nachweis: [FREI('Gegenbeispiel: gleicher Umfang, verschiedener Flächeninhalt'), `2 · (${s + d} cm + ${s - d} cm) = ${4 * s} cm`, `${s + d} cm · ${s - d} cm = ${(s + d) * (s - d)} cm²`, `${s} cm · ${s} cm = ${s * s} cm²`] }); },
    () => { const P = wahl([24, 36, 48, 60, 72]), teiler = [2, 3, 4, 5, 6, 8, 9].filter((d) => P % d === 0 && P / d > d), [d1, d2] = mische(teiler); if (!d2) return null; const x = wahl([3, 4, 5, 6, 7].filter((y) => y * (P / 2 - y) !== P && P / 2 - y > y));
      const liste = [opt(`a = ${P / d1} cm, b = ${d1} cm`, true), opt(`a = ${dz(P / d2 / 10)} dm, b = ${d2} cm`, true), opt(`a = ${P / 2 - x} cm, b = ${x} cm`, false, UF), opt(`a = ${P / d1 + 1} cm, b = ${d1} cm`), opt(`a = ${dz(P / d2)} dm, b = ${d2} cm`, false, EN)];
      return auswahl(`Gesucht sind Rechtecke mit dem Flächeninhalt ${P} cm². Kreuze alle Rechtecke an, die passen.`, mische(liste), hA('E'), { mehrfach: true, nachweis: [PAARE('rechteck', `${P} cm²`)] }); },
    () => { const a = wahl([3.5, 4, 4.5, 5]), b = wahl([3, 3.2, 4].filter((x) => x < a)), p1 = wahl([20, 25, 30]), p2 = wahl([4, 5, 6]), A = Math.round(a * b * 100) / 100, u = r1(2 * (a + b)), k1 = A * p1, k2 = u * p2; if (!ganz(k1) || !ganz(k2)) return null;
      return zahl(`Rechne im Heft: Ein Zimmer ist ${dz(a)} m lang und ${dz(b)} m breit. Es bekommt neuen Teppich und rundherum eine Leiste. Ein Quadratmeter Teppich kostet ${p1} €, ein Meter Leiste kostet ${p2} €. Berechne die Kosten.`, k1 + k2, [[k1, SV], [k2, SV], [A * p2 + u * p1, UF]].filter(([w]) => ganz(w)), hS('E'),
        { einheit: '€', nachweis: [`${dz(a)} m · ${dz(b)} m = ${dz(A)} m²`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(b)} m` }, 'inhalt', `${dz(A)} m²`), `2 · (${dz(a)} m + ${dz(b)} m) = ${dz(u)} m`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(b)} m` }, 'umfang', `${dz(u)} m`), MASS(`${dz(A)} m²`, dz(A)), MASS(`${dz(u)} m`, dz(u)), `${dz(A)} · ${p1} = ${k1}`, `${dz(u)} · ${p2} = ${k2}`, `${k1} + ${k2} = ${k1 + k2}`] }); },
  ]);

  // ================= R2: fehlende Seiten und Sachaufgaben =================
  S(R2, 'F', [
    () => { const [a, b] = paar(3, 9);
      return luecken(Z(`Das Rechteck hat den Flächeninhalt ${F(a * b)}.`, 'Berechne die fehlende Seite.', 'b = {{A}} cm² : {{a}} cm', 'b = {{x}} cm'), { A: lk(a * b), a: lk(a), x: lk(b, [[a * b - a, FG]]) }, hR('F'), { bild: rechteckBild(a, b, 'cm', { zeige: ['a'], frage: 'b' }), nachweis: [NB('inhalt', F(a * b)), `${F(a * b)} : ${L(a)} = ${L(b)}`] }); },
    () => { const [a, b] = paar(3, 9); if (b % 2) return null;
      return auswahl(Z(`Das Rechteck hat den Flächeninhalt ${F(a * b)}.`, 'Kreuze die Rechnung für die fehlende Seite an.'), [opt(`b = ${F(a * b)} : ${L(a)}`, true), opt(`b = ${F(a * b)} : ${L(a)} : 2`, false, FV), opt(`b = 2 · ${F(a * b)} : ${L(a)}`, false, FV)], hR('F'), { bild: rechteckBild(a, b, 'cm', { zeige: ['a'], frage: 'b' }), nachweis: [NB('inhalt', F(a * b)), `${F(a * b)} : ${L(a)} = ${L(b)}`] }); },
    () => { const [satz, e, , flaeche] = wahl(SACH), [a, b] = paar(3, 9);
      return fl('F', Z(...zs(satz), flaeche, 'Berechne den Flächeninhalt.'), ma(a * b, e), e, [[ma(2 * (a + b), e), UF], [ma(a + b, e), UF]], hA('F'), { bild: rechteckBild(a, b, e), nachweis: [`${L(a, e)} · ${L(b, e)} = ${F(a * b, e)}`, NB('inhalt', F(a * b, e))] }); },
    () => { const s = zz(3, 12);
      return luecken(Z(`Das Quadrat hat den Umfang ${L(4 * s)}.`, 'Berechne die Seite.', 'a = {{u}} cm : 4', 'a = {{x}} cm'), { u: lk(4 * s), x: lk(s, [[2 * s, UH]]) }, hUR('F'), { bild: rechteckBild(s, s, 'cm', { frage: 'a', zeige: [] }), nachweis: [NB('umfang', L(4 * s)), `${L(4 * s)} : 4 = ${L(s)}`] }); },
    () => { const [satz, e, rand, flaeche] = wahl(SACH), [a, b] = paar(3, 9), umfang = zz(0, 1) === 1;
      return auswahl(Z(...zs(satz), umfang ? rand : flaeche, 'Kreuze an, was du berechnen musst.'), [opt('den Umfang', umfang, umfang ? undefined : UF), opt('den Flächeninhalt', !umfang, umfang ? UF : undefined), opt('die Seite a')], hS('F'), { bild: rechteckBild(a, b, e), nachweis: [FREI(umfang ? 'Der Rand ist der Umfang.' : 'Die bedeckte Fläche ist der Flächeninhalt.')] }); },
    () => { const [satz, e, rand] = wahl(SACH), [a, b] = paar(3, 9);
      return lg('F', Z(...zs(satz), rand, 'Berechne den Umfang.'), ml(2 * (a + b), e), e, [[ml(a + b, e), UH], [ml(a * b, e), UF]], hU('F'), { bild: rechteckBild(a, b, e), nachweis: [`2 · (${L(a, e)} + ${L(b, e)}) = ${L(2 * (a + b), e)}`, NB('umfang', L(2 * (a + b), e))] }); },
  ]);

  S(R2, 'G', [
    () => { const [a, b] = paar(4, 12);
      return lg('G', Z(`Das Rechteck hat den Flächeninhalt A = ${F(a * b)}.`, 'Berechne die fehlende Seite.'), ml(b), 'cm', [[ml(a * b - a), FG], [ml(2 * b), FV]].filter(([w]) => w > 0), hR('G'), { bild: rechteckBild(a, b, 'cm', { zeige: ['a'], frage: 'b' }), nachweis: [NB('inhalt', F(a * b)), `${F(a * b)} : ${L(a)} = ${L(b)}`] }); },
    () => { const s = zz(4, 12);
      return lg('G', Z(`Ein Quadrat hat den Flächeninhalt A = ${F(s * s)}.`, 'Berechne die Seite a.'), ml(s), 'cm', [[ml(s * s / 2), QV], [ml(s * s / 4), UF]].filter(([w]) => ganz(w)), H('G', 'Suche die Zahl, die mal sich selbst den Flächeninhalt ergibt.', ['A = 25 cm²: 5 cm · 5 cm = 25 cm². Die Seite ist 5 cm.', 'A = 9 cm²: 3 cm · 3 cm = 9 cm². Die Seite ist 3 cm.', 'A = 100 cm²: 10 cm · 10 cm = 100 cm². Die Seite ist 10 cm.'], 'Probiere die Quadratzahlen der Reihe nach: 1, 4, 9, 16, 25 und so weiter.'),
        { nachweis: [NG('quadrat', { a: L(s) }, 'a', F(s * s))] }); },
    () => { const [satz, e, , flaeche] = wahl(SACH), [a, b] = paar(4, 15);
      return fl('G', Z(...zs(satz), `Die Seiten sind a = ${L(a, e)} und b = ${L(b, e)}.`, flaeche, 'Berechne den Flächeninhalt.'), ma(a * b, e), e, [[ma(2 * (a + b), e), UF], [ma(a + b, e), UF]], hS('G'), { nachweis: [`${L(a, e)} · ${L(b, e)} = ${F(a * b, e)}`, NF('rechteck', { a: L(a, e), b: L(b, e) }, 'inhalt', F(a * b, e))] }); },
    () => { const [a, b] = paar(4, 12), u = 2 * (a + b);
      return lg('G', Z(`Das Rechteck hat den Umfang u = ${L(u)}.`, 'Berechne die fehlende Seite.'), ml(b), 'cm', [[ml(u / 2), SV], [ml(u - a), UH]], hUR('G'), { bild: rechteckBild(a, b, 'cm', { zeige: ['a'], frage: 'b' }), nachweis: [NB('umfang', L(u)), `${L(u)} : 2 = ${L(u / 2)}`, `${L(u / 2)} − ${L(a)} = ${L(b)}`] }); },
    () => { const n = wahl([6, 8, 10, 12, 20]), a = zz(3, 6), b = zz(2, a - 1);
      return fl('G', Z(`Im Rittersaal liegen ${n} gleiche Fliesen.`, 'Jede Fliese ist ein Rechteck.', `Die Seiten sind a = ${a} dm und b = ${b} dm.`, 'Berechne den Flächeninhalt für alle Fliesen zusammen.'), ma(n * a * b, 'dm'), 'dm', [[ma(a * b, 'dm'), SV], [ma(n * 2 * (a + b), 'dm'), UF]], hS('G'), { nachweis: [`${a} dm · ${b} dm = ${a * b} dm²`, NF('rechteck', { a: `${a} dm`, b: `${b} dm` }, 'inhalt', `${a * b} dm²`), `${n} · ${a * b} dm² = ${n * a * b} dm²`] }); },
    () => { const [a, b] = paar(4, 12), kn = kind(), stimmt = zz(1, 3) === 1; if (b % 2) return null;
      return auswahl(Z(`Das Rechteck hat den Flächeninhalt A = ${F(a * b)}.`, `${kn} berechnet die fehlende Seite:`, stimmt ? `b = ${F(a * b)} : ${L(a)} = ${L(b)}` : `b = ${F(a * b)} : ${L(a)} : 2 = ${L(b / 2)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${L(b / 2)}.`, false, FV), opt(`Die Rechnung stimmt nicht. Richtig sind ${L(2 * b)}.`, false, FV)]
          : [opt('Die Rechnung stimmt.', false, FV), opt(`Die Rechnung stimmt nicht. Richtig sind ${L(b)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${L(2 * b)}.`)],
        hR('G'), { bild: rechteckBild(a, b, 'cm', { zeige: ['a'], frage: 'b' }), nachweis: [NB('inhalt', F(a * b)), `${F(a * b)} : ${L(a)} = ${L(b)}`, URTEIL(stimmt, stimmt ? null : L(b))] }); },
  ]);

  S(R2, 'M', [
    () => { const b = wahl([2.5, 3.5, 4.5, 5.5, 6.5, 7.5]), a = wahl([4, 6, 8, 12]);
      return lg('M', `Ein Rechteck hat den Flächeninhalt A = ${F(a * b)} und die Seite a = ${L(a)}. Berechne die Seite b.`, ml(b), 'cm', [[ml(a * b - a), FG], [ml(2 * b), FV]], hR('M'), { nachweis: [`${F(a * b)} : ${L(a)} = ${L(b)}`, NG('rechteck', { a: L(a), b: L(b) }, 'b', F(a * b))] }); },
    () => { const a = wahl([12, 15, 16, 24, 25, 32]), b = wahl([5, 10, 15, 20, 25].filter((x) => x !== a && (a * x) % 20 === 0)); if (!b) return null; const dm2 = T(ma(a * b), 'dm²');
      return lg('M', `Ein Rechteck hat den Flächeninhalt A = ${dm2} und die Seite a = ${L(a)}. Berechne die Seite b in cm.`, ml(b), 'cm', [[ml(b) / 10, UZ], [ml(b) / 100, EN]].filter(([w]) => ganz(w)), H('M', 'Der Flächeninhalt steht in dm², die Seite in cm. Wandle zuerst den Flächeninhalt in cm² um.', null, 'Es gilt 1 dm² = 100 cm². Rechne danach rückwärts wie gewohnt.'),
        { verlangt: true, nachweis: [UM(dm2, F(a * b)), `${F(a * b)} : ${L(a)} = ${L(b)}`, NG('rechteck', { a: L(a), b: L(b) }, 'b', F(a * b))] }); },
    () => { const [satz, , , flaeche] = wahl(SACH.filter((x) => x[1] === 'm')), a = wahl([4.5, 5, 6, 7.5, 8]), b = wahl([3, 4, 3.5].filter((x) => x < a)), preis = wahl([8, 12, 20, 24]), A = Math.round(a * b * 100) / 100, k = A * preis; if (!ganz(k)) return null;
      return zahl(`${satz} Die Seiten sind a = ${dz(a)} m und b = ${dz(b)} m. ${flaeche} Ein Quadratmeter kostet ${preis} €. Berechne die Kosten.`, k, [[r1(2 * (a + b)) * preis, UF], [A, SV]].filter(([w]) => ganz(w)), hS('M'),
        { einheit: '€', nachweis: [`${dz(a)} m · ${dz(b)} m = ${dz(A)} m²`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(b)} m` }, 'inhalt', `${dz(A)} m²`), MASS(`${dz(A)} m²`, dz(A)), `${dz(A)} · ${preis} = ${k}`] }); },
    () => { const [f, nach, richtig, falsch] = wahl([['u = 2 · (a + b)', 'b', '{u⁄2} − a', [['{u − a⁄2}', 'klammer-ignoriert'], ['u − 2 · a', SV], ['{u⁄2} + a', FG]]], ['A = a · b', 'b', '{A⁄a}', [['A · a', FG], ['{a⁄A}', FG], ['A − a', FG]]], ['u = 4 · a', 'a', '{u⁄4}', [['4 · u', FG], ['u − 4', FG], ['{4⁄u}', FG]]]]);
      return auswahl(`Die Formel ${f} wird nach ${nach} umgestellt. Kreuze die richtige Formel an.`, [opt(`${nach} = ${richtig}`, true), ...falsch.map(([t, fv]) => opt(`${nach} = ${t}`, false, fv))], H('M', 'Prüfe jede Formel mit einfachen Zahlen: Setze die Seiten eines Rechtecks ein, das du kennst.', null, 'Für a = 6 und b = 4 ist u = 20 und A = 24. Für ein Quadrat mit a = 5 ist u = 20. Die richtige Formel muss daraus wieder die Seite machen.'),
        { nachweis: [FREI(`${f} nach ${nach}: ${richtig}`)] }); },
    () => { const l = wahl([120, 150, 200, 250, 300]), b = wahl([40, 50, 60, 80, 100]), e = wahl(['a', 'ha']), A = l * b, ziel = e === 'a' ? A / 100 : A / 10000; if (!ganz(ziel * 100)) return null;
      return { ...fl('M', `Ein Acker vor der Burg ist ${l} m lang und ${b} m breit. Berechne den Flächeninhalt in ${e}.`, A * 1e6, 'm', [[A * 1e7, UZ], [A * 1e5, UZ], [2 * (l + b) * 1e6, UF]], H('M', 'Rechne zuerst in m². Wandle dann um.', null, e === 'a' ? 'Es gilt 1 a = 100 m². Teile die Maßzahl in m² durch 100.' : 'Es gilt 1 ha = 10 000 m². Teile die Maßzahl in m² durch 10 000.'), { verlangt: true, nachweis: [`${l} m · ${b} m = ${T(A * 1e6, 'm²')}`, NF('rechteck', { a: `${l} m`, b: `${b} m` }, 'inhalt', T(A * 1e6, 'm²')), UM(T(A * 1e6, 'm²'), T(A * 1e6, e))] }), einheit: e, einheiten: mische(['a', 'ha', 'm²', 'm']) }; },
    () => { const a = wahl([10.5, 12.5, 14, 16.5, 18]), b = wahl([6, 7.5, 8, 9.5]), tor = wahl([1.5, 2, 2.5, 3]), u = r1(2 * (a + b));
      return lg('M', `Rechne im Heft: Ein Garten ist ${dz(a)} m lang und ${dz(b)} m breit. Rundherum kommt ein Zaun. Für das Tor bleiben ${dz(tor)} m frei. Berechne die Länge vom Zaun.`, ml(r1(u - tor), 'm'), 'm', [[ml(u, 'm'), SV], [ml(r1(a + b - tor), 'm'), UH], [ml(r1(u + tor), 'm'), 'sach-falsche-rechnung']], hS('M'),
        { nachweis: [`2 · (${dz(a)} m + ${dz(b)} m) = ${dz(u)} m`, NF('rechteck', { a: `${dz(a)} m`, b: `${dz(b)} m` }, 'umfang', `${dz(u)} m`), `${dz(u)} m − ${dz(tor)} m = ${dz(r1(u - tor))} m`] }); },
  ]);

  const formel = (text, f, nach, loesung, fehler, hilfen) => ({ format: 'term', text, loesung, variablen: [...new Set(f.replace(/[^a-zA-Z]/g, '').split(''))].filter((v) => v !== nach).sort(), typischeFehler: fehler.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })), hilfen, form: 'formel', vor: `${nach} =`, nachweis: [{ art: 'formel', gleichung: f, nach }] });
  S(R2, 'E', [
    () => { const [f, name, nach, loesung, fehler] = wahl([['u = 2 · (a + b)', 'für den Umfang des Rechtecks', 'a', 'u : 2 − b', [['u : 2 + b', FG], ['u − 2 · b', SV], ['(u − b) : 2', 'klammer-ignoriert']]], ['A = a · b', 'für den Flächeninhalt des Rechtecks', 'a', 'A : b', [['A · b', FG], ['b : A', FG], ['A − b', FG]]], ['u = 2 · (a + b)', 'für den Umfang des Rechtecks', 'b', 'u : 2 − a', [['u : 2 + a', FG], ['u − 2 · a', SV], ['(u − a) : 2', 'klammer-ignoriert']]]]);
      return formel(`Stelle die Formel ${f} ${name} nach ${nach} um.`, f, nach, loesung, fehler, hR('E')); },
    () => { const s = wahl([4.5, 5.5, 6.5, 7.5, 8.5, 2.5, 3.5]), u = 4 * s;
      return fl('E', `Ein Quadrat hat den Umfang u = ${L(u)}. Berechne den Flächeninhalt.`, ma(s * s), 'cm', [[ma((u / 2) ** 2), UH], [ma(2 * s), QV], [ml(s) * 100, SV]].filter(([w]) => ganz(w)), hQ('E'), { nachweis: [`${L(u)} : 4 = ${L(s)}`, `${L(s)} · ${L(s)} = ${F(s * s)}`, NF('quadrat', { a: L(s) }, 'inhalt', F(s * s))] }); },
    () => { const x = zz(2, 9), p = zz(1, 6), U = 2 * (2 * x + p);
      return gl(`Ein Rechteck hat die Seiten a = x + ${p} und b = x (in cm). Sein Umfang ist ${U} cm. Es gilt also 2 · (2x + ${p}) = ${U}. Löse die Gleichung.`, `2 · (2x + ${p}) = ${U}`, x, 'ergebnis', [[2 * x + p, 'gl-seitenwert-statt-x'], [2 * x, SV], [x + p, 'gl-seitenwert-statt-x']], H('E', 'Teile zuerst beide Seiten durch 2. Löse dann nach x auf.')); },
    () => { const [text, k] = wahl(FAKTOREN_R_RUECK);
      return faktorAufgabe(`Ein Rechteck wird verändert: ${text} Gib an, wie sich die Seite b ändern muss.`, k, 'Sie', 'Stelle A = a · b nach b um und vergleiche vorher und nachher.'); },
    () => { const [a, b] = wahl([[9, 4], [8, 2], [12, 3], [16, 4], [18, 2], [25, 4], [20, 5], [27, 3], [18, 8], [16, 9], [12.5, 8], [4.5, 8]]), s = Math.sqrt(a * b), ur = r1(2 * (a + b));
      return lg('E', `Ein Rechteck hat die Seiten a = ${L(a)} und b = ${L(b)}. Ein Quadrat ist dazu flächengleich. Berechne den Umfang des Quadrats.`, ml(4 * s), 'cm', [[ml(ur), 'gleicher-umfang-gleiche-flaeche'], [ml(s), SV], [ml(a * b / 4), QV]].filter(([w]) => ganz(w)), hQ('E'),
        { nachweis: [`${L(a)} · ${L(b)} = ${F(a * b)}`, NF('rechteck', { a: L(a), b: L(b) }, 'inhalt', F(a * b)), NG('quadrat', { a: L(s) }, 'a', F(a * b)), `4 · ${L(s)} = ${L(4 * s)}`, NF('quadrat', { a: L(s) }, 'umfang', L(4 * s))] }); },
    () => { const ar = wahl([4, 6, 8, 9, 12]), b = wahl([15, 20, 25, 30, 40].filter((x) => (ar * 100) % x === 0)), a = (ar * 100) / b, u = 2 * (a + b), preis = wahl([12, 15, 18]);
      return zahl(`Rechne im Heft: Ein Grundstück hat die Form von einem Rechteck und den Flächeninhalt ${ar} a. Es ist ${b} m breit. Um das Grundstück kommt ein Zaun. Ein Meter kostet ${preis} €. Berechne die Kosten.`, u * preis, [[a * preis, SV], [ar * 100 * preis, UF], [(a + b) * preis, UH]], hS('E'),
        { einheit: '€', nachweis: [UM(`${ar} a`, `${ar * 100} m²`), `${ar * 100} m² : ${b} m = ${a} m`, NG('rechteck', { a: `${b} m`, b: `${a} m` }, 'b', `${ar * 100} m²`), `2 · (${a} m + ${b} m) = ${u} m`, NF('rechteck', { a: `${a} m`, b: `${b} m` }, 'umfang', `${u} m`), MASS(`${u} m`, u), `${u} · ${preis} = ${u * preis}`] }); },
  ]);
}
