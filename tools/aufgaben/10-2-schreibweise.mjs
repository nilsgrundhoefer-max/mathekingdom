// Aufgaben zu 10.2.4 „Wissenschaftliche Schreibweise“ (W1, W2) nach ADR 0087.
// W1: Zahlen in wissenschaftlicher Schreibweise schreiben und zurück, mit Vorsätzen und der Anzeige des Taschenrechners (ab G).
// W2: In wissenschaftlicher Schreibweise rechnen. F und G wiederholen und rechnen ohne Taschenrechner; auf M und E kommen Sachaufgaben
//     dazu, für die der Taschenrechner erlaubt ist (`taschenrechner: true`).

import { S, TR, H, Z, zz, wahl, mische, kind, B, opt, auswahl, luecken, zuordnen, lk, wahl1, aussagen, urteil, rechnet, zt, dz, fz,
  NV, EM, EA, ED, KR, SU, VN, ME, NL, EV, WZ, VS, SS, P, hx, ws, wsZahl, vz, aus, RG, WERT, AUSSAGEN, PAARE, FORM, EXTREM, FREI, heft, pwahl } from './10-2-gemeinsam.mjs';

const W1 = '10.2.4-W1', W2 = '10.2.4-W2';
const VORZAHLEN = [12, 15, 18, 24, 25, 32, 36, 45, 48, 52, 64, 72, 75, 84, 96];
// Wissenschaftliche Schreibweise einer ganzen Zahl mal 10^e: norm(250, −9) ist ['2,5', −7].
function norm(n, e = 0) {
  let t = String(n), k = 0;
  while (t.endsWith('0')) { t = t.slice(0, -1); k++; }
  return [dz(Number(t), t.length - 1), e + k + t.length - 1];
}

export function schreibweise10() {
  // ================= W1: umwandeln, Vorsätze, Anzeige =================
  const hF = H('F', 'Der Exponent der Zehnerpotenz zählt die Stellen. Bei 10⁴ rückt das Komma um 4 Stellen nach rechts. Bei 10⁻⁴ rückt es um 4 Stellen nach links.',
    ['3 · 10⁴ = 3 · 10 000 = 30 000.', '10⁻² = 1⁄100 = 0,01.', '5 · 10³ = 5 · 1000 = 5000.'],
    'Schreibe zuerst die Zehnerpotenz als Zahl. Multipliziere dann.');
  S(W1, 'F', [
    () => { const k = zz(3, 6);
      return luecken(Z(`${P(10, k)} heißt: ${aus(10, k)}.`, `Ergänze: ${P(10, k)} = {{a}}`), { a: lk(10 ** k, [[10 * k, ME], [10 ** (k + 1), NL]]) }, hF, { bild: B.zahlTafel(10 ** k), nachweis: RG(`${P(10, k)} = {{a}}`) }); },
    () => { const m = zz(2, 9), k = zz(3, 6);
      return luecken(Z(`${P(10, k)} = ${fz(10 ** k)}`, `Ergänze: ${m} · ${P(10, k)} = {{a}}`), { a: lk(m * 10 ** k, [[m * 10 ** (k - 1), NL], [m * 10 ** (k + 1), NL]]) }, hF, { bild: B.zahlTafel(m * 10 ** k), nachweis: RG(`${m} · ${P(10, k)} = {{a}}`) }); },
    () => { const m = zz(2, 9), k = zz(3, 6);
      return luecken(Z('Schreibe mit einer Zehnerpotenz.', `Ergänze den Exponenten: ${fz(m * 10 ** k)} = ${m} · 10{{hoch}}`), { hoch: lk(k, [[k + 1, NL], [k - 1, NL]]) }, hF, { bild: B.zahlTafel(m * 10 ** k), nachweis: RG(`${fz(m * 10 ** k)} = ${m} · 10{{hoch}}`) }); },
    () => { const m = wahl(VORZAHLEN), k = zz(3, 5);
      return wahl1(`Kreuze die Zahl zu ${ws(vz(m, 1), k)} an.`, wsZahl(m, 1, k), [[wsZahl(m, 1, k + 1), NL], [wsZahl(m, 1, k - 1), NL]], hF, { bild: B.zahlTafel(m * 10 ** (k - 1)), nachweis: WERT(ws(vz(m, 1), k)) }); },
    () => { const e = zz(1, 4);
      return luecken(Z(`${P(10, -e)} = 1⁄${10 ** e}`, `Ergänze die Dezimalzahl: ${P(10, -e)} = {{a}}`), { a: lk(dz(1, e), [[dz(1, e + 1), NL], [zt(-(10 ** e)), NV]]) }, hF, { nachweis: RG(`${P(10, -e)} = {{a}}`) }); },
    () => { const [a, b, c, d] = wahl([[3, 5, 1, 3], [2, 4, 1, 2], [3, 6, 2, 3], [4, 6, 1, 2], [2, 5, 2, 4]]);
      return zuordnen('Ordne jeder Zehnerpotenz die Zahl zu.', [[P(10, a), fz(10 ** a)], [P(10, b), fz(10 ** b)], [P(10, -c), dz(1, c)], [P(10, -d), dz(1, d)]], hF, { nachweis: PAARE }); },
  ]);
  const hG = H('G', 'Wissenschaftliche Schreibweise: Die Vorzahl liegt zwischen 1 und 10. Der Exponent zählt die Stellen, um die das Komma rückt. Kleine Zahlen haben einen negativen Exponenten.',
    ['45 000 = 4,5 · 10⁴. Das Komma rückt um 4 Stellen.', '0,0032 = 3,2 · 10⁻³. Das Komma rückt um 3 Stellen.', '720 000 = 7,2 · 10⁵. Das Komma rückt um 5 Stellen.'],
    'Setze das Komma hinter die erste Ziffer außer 0. Zähle dann die Stellen.');
  const VORSATZ = [['Kilo (k)', '10³'], ['Mega (M)', '10⁶'], ['Giga (G)', '10⁹'], ['Milli (m)', '10⁻³'], ['Mikro (µ)', '10⁻⁶'], ['Nano (n)', '10⁻⁹']];
  S(W1, 'G', [
    () => { const m = wahl(VORZAHLEN), e = zz(3, 7), n = wsZahl(m, 1, e);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${n} = {{a}} · 10{{hoch}}`), { a: lk(vz(m, 1), [[m, WZ]]), hoch: lk(e, [[e - 1, WZ], [e + 1, NL]]) }, hG, { bild: B.zahlTafel(m * 10 ** (e - 1)), nachweis: FORM(`${n} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = wahl(VORZAHLEN), e = zz(2, 5), n = wsZahl(m, 1, -e);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${n} = {{a}} · 10{{hoch}}`), { a: lk(vz(m, 1), [[m, WZ]]), hoch: lk(-e, [[e, KR], [-(e + 1), NL]]) }, hG, { nachweis: FORM(`${n} = {{a}} · 10{{hoch}}`) }); },
    () => { const v = mische(VORSATZ).slice(0, 4);
      return zuordnen('Ordne jedem Vorsatz die Zehnerpotenz zu.', v, hG, { nachweis: [{ art: 'frei', grund: 'Vorsätze sind festgelegt', zeilen: v.map(([l, r]) => `${l} = ${r}`) }] }); },
    () => { const v = vz(wahl(VORZAHLEN), 1), e = wahl([-7, -6, -5, -4, -3, 5, 6, 7, 8, 9]);
      return luecken(Z(`Ein Taschenrechner zeigt ${v}E${zt(e)} an.`, 'Das E steht für „mal 10 hoch“.', `Ergänze den Exponenten: ${v} · 10{{hoch}}`), { hoch: lk(e, [[-e, KR]]) }, hG, { nachweis: FREI('Anzeige des Taschenrechners') }); },
    () => { const m = wahl(VORZAHLEN), e = zz(2, 4);
      return luecken(Z('Schreibe als Dezimalzahl.', `${ws(vz(m, 1), -e)} = {{a}}`), { a: lk(wsZahl(m, 1, -e), [[wsZahl(m, 1, -e - 1), NL], [m * 10 ** (e - 1), KR]]) }, hG, { nachweis: RG(`${ws(vz(m, 1), -e)} = {{a}}`) }); },
    () => { const m = zz(2, 9), e = zz(2, 5), k = kind();
      return urteil(rechnet(k, `${dz(m, e)} = ${ws(m, e)}`), dz(m, e), ws(m, e), ws(m, -e), false, KR, [[ws(m, -(e + 1)), NL]], hG); },
  ]);
  const hM = H('M', 'Stelle zuerst die Vorzahl zwischen 1 und 10. Wird die Vorzahl kleiner, wird der Exponent größer. Wird die Vorzahl größer, wird der Exponent kleiner.',
    'Setze das Komma hinter die erste Ziffer außer 0. Gleiche dann den Exponenten aus: Für jede Stelle, um die das Komma nach links rückt, wird er um 1 größer.');
  const verschoben = (m, s) => (s >= 1 ? String(m * 10 ** (s - 1)) : dz(m, 1 - s));
  const SACH = [['Ein Grippevirus ist etwa', 12, 1, -7, 'm', 'groß'], ['Ein rotes Blutkörperchen ist etwa', 75, 1, -6, 'm', 'breit'], ['Die Sonne ist etwa', 15, 1, 8, 'km', 'von der Erde entfernt'],
    ['Der Mond ist etwa', 384, 2, 5, 'km', 'von der Erde entfernt'], ['Der Durchmesser der Sonne ist etwa', 14, 1, 6, 'km', 'lang']];
  S(W1, 'M', [
    () => { const m = wahl([125, 304, 618, 725, 906, 451, 238]), e = wahl([-6, -5, -4, -3, 5, 6, 7, 8]), n = wsZahl(m, 2, e);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${n} = {{a}} · 10{{hoch}}`), { a: lk(vz(m, 2), [[dz(m, 1), WZ], [m, WZ]]), hoch: lk(e, [[e + 1, NL], [e - 1, NL], [-e, KR]]) }, hM, { nachweis: FORM(`${n} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = wahl([12, 15, 24, 25, 36, 45, 48, 64, 72, 75]), s = wahl([1, 2, -1, -2]), e = wahl([-7, -6, -5, -4, 3, 4, 5, 6]), t = `${verschoben(m, s)} · ${P(10, e)}`;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(vz(m, 1), [[m, WZ]]), hoch: lk(e + s, [[e - s, KR], [e, WZ]]) }, hM, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [ein, basis, exp, anders] = wahl([['µm', 'm', -6, -3], ['nm', 'm', -9, -6], ['mm', 'm', -3, -6], ['ms', 's', -3, -6], ['µs', 's', -6, -3], ['km', 'm', 3, -3], ['MW', 'W', 6, 3]]), x = wahl([25, 60, 120, 250, 450, 750]), [a, h] = norm(x, exp);
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${x} ${ein} = {{a}} · 10{{hoch}} ${basis}`), { a: lk(a, [[x, WZ]]), hoch: lk(h, [[exp, SS], [h - exp + anders, VS], [exp - (h - exp), KR]]) }, hM, { nachweis: FORM(`${x} · ${P(10, exp)} = {{a}} · 10{{hoch}}`) }); },
    () => { const e = wahl([-6, -5, -4, 4, 5, 6, 7]), t = [ws('1,2', e + 1), ws('9,8', e - 1), ws('5', e)];
      return wahl1(Z('Vergleiche die drei Zahlen.', 'Kreuze die größte Zahl an.'), t[0], [[t[1], WZ], [t[2], null]], hM, { nachweis: EXTREM('groesste') }); },
    () => { const [anfang, m, st, e, ein, ende] = wahl(SACH), n = wsZahl(m, st, e);
      return luecken(Z(`${anfang} ${n} ${ein} ${ende}.`, 'Schreibe die Zahl in wissenschaftlicher Schreibweise.', `{{a}} · 10{{hoch}} ${ein}`), { a: lk(vz(m, st), [[m, WZ]]), hoch: lk(e, [[-e, KR], [e + 1, NL], [e - 1, NL]]) }, hM, { nachweis: FORM(`${n} = {{a}} · 10{{hoch}}`) }); },
    () => aussagen('Kreuze alle richtigen Aussagen an.', mische([['0,05 = 5 · 10⁻²', true], ['3,2 · 10⁴ = 32 000', true], ['7 · 10⁻³ = 0,0007', false, NL], ['45 · 10³ = 4,5 · 10⁴', true], ['0,6 · 10⁻² = 6 · 10⁻¹', false, KR], ['2 · 10⁻⁴ = −20 000', false, NV], ['10⁶ = 1 000 000', true]]).slice(0, 5), hM),
  ]);
  const hE = H('E', 'Schreibe jede Zahl als Vorzahl mal Zehnerpotenz und fasse die Zehnerpotenzen zusammen. Vorsätze sind Zehnerpotenzen: Kilo 10³, Mega 10⁶, Giga 10⁹, Milli 10⁻³, Mikro 10⁻⁶, Nano 10⁻⁹.');
  S(W1, 'E', [
    () => { const m = wahl([12, 15, 24, 25, 36, 45, 48, 64, 72, 75]), s = wahl([3, -2, -3]), e = wahl([-9, -7, -5, -4, 4, 6, 8]), t = `${verschoben(m, s)} · ${P(10, e)}`;
      return luecken(Z('Schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(vz(m, 1), [[m, WZ]]), hoch: lk(e + s, [[e - s, KR], [e, WZ]]) }, hE, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [von, nach, e1, e2] = wahl([['GB', 'MB', 9, 6], ['km', 'mm', 3, -3], ['MW', 'kW', 6, 3], ['mm', 'nm', -3, -9], ['m', 'µm', 0, -6], ['km', 'µm', 3, -6]]), m = wahl([12, 25, 36, 45, 64, 75]);
      return luecken(Z('Rechne um und schreibe in wissenschaftlicher Schreibweise.', `${m} ${von} = {{a}} · 10{{hoch}} ${nach}`), { a: lk(vz(m, 1), [[m, WZ]]), hoch: lk(e1 - e2 + 1, [[e1 - e2, WZ], [e2 - e1 + 1, KR], [e1 + e2 + 1, VS]]) }, hE, { nachweis: FORM(`${m} · ${P(10, e1)} : ${P(10, e2)} = {{a}} · 10{{hoch}}`) }); },
    () => { const e = wahl([-6, -5, -4, 4, 5, 6]), a = ws('4,5', e), b = `0,5 · ${P(10, e + 1)}`, c = `45 · ${P(10, e - 2)}`, d = ws('3', e + 1);
      return auswahl(Z('Ordne die vier Zahlen der Größe nach.', mische([a, b, c, d]).join(' | '), 'Kreuze die richtige Reihenfolge an.'),
        mische([opt([c, a, b, d].join(' < '), true), opt([b, d, a, c].join(' < '), false, WZ), opt([c, a, d, b].join(' < '), false, SS), opt([d, b, a, c].join(' < '), false, KR)]), hE, { nachweis: AUSSAGEN }); },
    () => { const k = wahl([2, 3]), f = 10 ** k;
      return auswahl(Z('Die Zahl a · 10ⁿ steht in wissenschaftlicher Schreibweise.', `Sie wird mit ${f} multipliziert.`, 'Kreuze an, was sich ändert.'),
        mische([opt(`Der Exponent wird um ${k} größer.`, true), opt(`Die Vorzahl wird ${f}-mal so groß.`, false, WZ), opt(`Der Exponent wird ${f}-mal so groß.`, false, EM), opt(`Der Exponent wird um ${k} kleiner.`, false, KR)]), hE, { nachweis: FREI('Begründung mit der Stellenwerttafel') }); },
    () => { const [ding, x, ein, exp, n, was] = wahl([['Ein Haar ist', 60, 'µm dick', -6, 2000, 'Haare'], ['Ein Virus ist', 80, 'nm breit', -9, 5000, 'Viren'], ['Ein Staubkorn ist', 25, 'µm breit', -6, 400, 'Staubkörner'], ['Ein Bakterium ist', 3, 'µm breit', -6, 4000, 'Bakterien']]), [a, h] = norm(x * n, exp), [a1, h1] = norm(x, exp);
      return luecken(Z(`${ding} ${x} ${ein}.`, `${fz(n)} ${was} liegen dicht nebeneinander.`, 'Gib die Breite der Reihe in Meter an.', `{{a}} · 10{{hoch}} m`), { a: lk(a, [[a1, SS]]), hoch: lk(h, [[h1, SS], [-h, KR]]) }, hE, { nachweis: FORM(`${x} · ${n} · ${P(10, exp)} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = wahl([15, 25, 36, 45, 72]), e = zz(-6, -3), k = kind(), v = vz(m, 1);
      return urteil(rechnet(k, `${dz(m, 2)} · ${P(10, e)} = ${ws(v, e + 1)}`), `${dz(m, 2)} · ${P(10, e)}`, ws(v, e + 1), ws(v, e - 1), false, KR, [[ws(v, e), WZ], [ws(v, -(e - 1)), NV]], hE); },
  ]);

  // ================= W2: rechnen und Sachaufgaben =================
  const h2F = H('F', 'Zehnerpotenzen multiplizieren: Die Exponenten werden addiert. Zehnerpotenzen dividieren: Die Exponenten werden subtrahiert.',
    ['10² · 10⁴ = 10⁶. Zusammen sind es 6 Faktoren 10.', '10⁵ : 10² = 10³. Es bleiben 3 Faktoren 10.'],
    'Rechne zuerst mit den Vorzahlen. Rechne dann mit den Exponenten.');
  S(W2, 'F', [
    () => { const m = zz(2, 3), n = zz(2, 3);
      return luecken(Z(`${P(10, m)} · ${P(10, n)} = ${aus(10, m)} · ${aus(10, n)}`, `Ergänze: ${P(10, m)} · ${P(10, n)} = 10{{hoch}}`), { hoch: lk(m + n, [[m * n, EM]]) }, h2F, { nachweis: RG(`${P(10, m)} · ${P(10, n)} = 10{{hoch}}`) }); },
    () => { const m = zz(5, 8), n = zz(2, 3);
      return luecken(Z('Die Exponenten werden subtrahiert.', `Ergänze: ${P(10, m)} : ${P(10, n)} = 10{{hoch}}`), { hoch: lk(m - n, [[m + n, ED], [n - m, EV]]) }, h2F, { nachweis: RG(`${P(10, m)} : ${P(10, n)} = 10{{hoch}}`) }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 3], [4, 2], [2, 2], [3, 2]]), m = zz(2, 5), n = zz(3, 5), t = `(${a} · ${P(10, m)}) · (${b} · ${P(10, n)})`;
      return luecken(Z('Multipliziere die Vorzahlen.', 'Addiere die Exponenten.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(a * b, [[a + b, SU]]), hoch: lk(m + n, [[m * n, EM]]) }, h2F, { nachweis: RG(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 3], [4, 2], [3, 2]]), m = zz(3, 6);
      return wahl1(Z(`Berechne (${a} · ${P(10, m)}) · ${b}.`, 'Kreuze das Ergebnis an.'), ws(a * b, m), [[ws(a * b, 2 * m), EM], [ws(a + b, m), SU]], h2F, { nachweis: WERT(`(${a} · ${P(10, m)}) · ${b}`) }); },
    () => { const k = zz(2, 5);
      return luecken(Z(`Ein Blatt Papier ist ${P(10, -1)} mm dick.`, `Ein Stapel hat ${P(10, k)} Blätter.`, `Ergänze: ${P(10, -1)} · ${P(10, k)} = 10{{hoch}}`, 'Der Stapel ist {{a}} mm hoch.'), { hoch: lk(k - 1, [[-k, EM], [k + 1, NV]]), a: lk(10 ** (k - 1), [[10 ** (k + 1), NV], [10 * (k - 1), ME]]) }, h2F, { nachweis: RG(`${P(10, -1)} · ${P(10, k)} = 10{{hoch}}`, '10{{hoch}} = {{a}}') }); },
    () => { const [a, b] = wahl([[6, 2], [8, 2], [8, 4], [9, 3], [6, 3]]), m = zz(5, 8), n = zz(2, 4), t = `(${a} · ${P(10, m)}) : (${b} · ${P(10, n)})`;
      return luecken(Z('Dividiere die Vorzahlen.', 'Subtrahiere die Exponenten.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(a / b, [[a - b, SU]]), hoch: lk(m - n, [[m + n, ED]]) }, h2F, { nachweis: RG(`${t} = {{a}} · 10{{hoch}}`) }); },
  ]);
  const h2G = H('G', 'Rechne getrennt: Vorzahl mit Vorzahl und Zehnerpotenz mit Zehnerpotenz. Ist die Vorzahl danach 10 oder größer, dann rücke das Komma und erhöhe den Exponenten um 1.',
    ['(3 · 10⁴) · (2 · 10⁻⁷) = 6 · 10⁻³. Für die Exponenten gilt 4 + (−7) = −3.', '(4 · 10³) · (5 · 10²) = 20 · 10⁵ = 2 · 10⁶.'],
    'Multipliziere die Vorzahlen. Addiere die Exponenten.');
  S(W2, 'G', [
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 3], [4, 2], [3, 2]]), m = zz(3, 6), n = zz(5, 9), t = `(${a} · ${P(10, m)}) · (${b} · ${P(10, -n)})`;
      return luecken(Z('Berechne.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(a * b, [[a + b, SU]]), hoch: lk(m - n, [[-m * n, EM], [m + n, EV]]) }, h2G, { nachweis: RG(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, b] = wahl([[6, 2], [8, 2], [8, 4], [9, 3], [6, 3]]), m = zz(2, 5), n = zz(2, 5), t = `(${a} · ${P(10, -m)}) : (${b} · ${P(10, n)})`;
      return luecken(Z('Berechne.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(a / b, [[a - b, SU]]), hoch: lk(-m - n, [[n - m, EV], [m + n, EV]]) }, h2G, { nachweis: RG(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, b] = wahl([[4, 5], [5, 6], [4, 3], [6, 2], [5, 5], [8, 5], [3, 5]]), p = a * b, m = zz(2, 5), n = zz(2, 5), t = `(${a} · ${P(10, m)}) · (${b} · ${P(10, n)})`;
      return luecken(Z('Berechne.', 'Schreibe das Ergebnis in wissenschaftlicher Schreibweise.', `${t} = ${p} · ${P(10, m + n)} = {{a}} · 10{{hoch}}`), { a: lk(dz(p, 1), [[p, WZ]]), hoch: lk(m + n + 1, [[m + n, WZ], [m + n - 1, KR]]) }, h2G, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const m = zz(2, 5), n = zz(2, 5);
      return pwahl(Z(`Schreibe ${P(10, -m)} · ${P(10, -n)} als eine Potenz.`, 'Kreuze die richtige Potenz an.'), P(10, -(m + n)), [[P(10, m * n), EM], [P(10, m + n), EV]], h2G, { aus: `${P(10, -m)} · ${P(10, -n)}` }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 2], [3, 3], [2, 2]]), k = zz(2, 4), t = `(${a} · ${P(10, -6)}) · (${b} · ${P(10, k)})`;
      return luecken(Z(`Ein Bakterium ist ${ws(a, -6)} m lang.`, `${ws(b, k)} Bakterien liegen in einer Reihe.`, 'Berechne die Länge der Reihe.', `${t} = {{a}} · 10{{hoch}} m`), { a: lk(a * b, [[a + b, SU]]), hoch: lk(k - 6, [[-6 * k, EM], [k + 6, EV]]) }, h2G, { nachweis: RG(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, b] = wahl([[2, 3], [2, 4], [3, 3], [4, 2], [3, 2]]), m = zz(3, 5), n = zz(3, 5), k = kind(), t = `(${a} · ${P(10, m)}) · (${b} · ${P(10, n)})`;
      return urteil(rechnet(k, `${t} = ${ws(a * b, m * n)}`), t, ws(a * b, m * n), ws(a * b, m + n), false, EM, [[ws(a + b, m + n), SU]], h2G); },
  ]);
  const h2M = H('M', 'Rechne Vorzahlen und Zehnerpotenzen getrennt. Bringe am Ende die Vorzahl zwischen 1 und 10. Addieren geht nur bei gleichem Exponenten.',
    'Rechne zuerst Vorzahl mit Vorzahl. Fasse dann die Zehnerpotenzen zusammen. Prüfe am Ende, ob die Vorzahl zwischen 1 und 10 liegt.');
  const JAHR = [[['Licht legt in einer Sekunde 3 · 10⁵ km zurück.', 'Ein Jahr hat etwa 3,15 · 10⁷ Sekunden.', 'Berechne die Strecke des Lichts in einem Jahr.'], '(3 · 10⁵) · (3,15 · 10⁷)', '9,45', 12, 'km'],
    [['Die Erde legt in einer Sekunde etwa 3 · 10¹ km zurück.', 'Ein Jahr hat etwa 3,15 · 10⁷ Sekunden.', 'Berechne die Strecke der Erde in einem Jahr.'], '(3 · 10¹) · (3,15 · 10⁷)', '9,45', 8, 'km'],
    [['Ein Herz schlägt etwa 7 · 10¹ mal in einer Minute.', 'Ein Jahr hat etwa 5,3 · 10⁵ Minuten.', 'Berechne die Zahl der Herzschläge in einem Jahr.'], '(7 · 10¹) · (5,3 · 10⁵)', '3,71', 7, 'Schläge']];
  const LICHT = [['Die Sonne', '1,5 · 10⁸', 'der Erde', 500], ['Der Mars', '2,28 · 10⁸', 'der Sonne', 760], ['Der Jupiter', '7,8 · 10⁸', 'der Sonne', 2600], ['Der Neptun', '4,5 · 10⁹', 'der Sonne', 15000]];
  const DATEN = [['Ein Foto braucht', '4 · 10⁶', 'Eine Festplatte fasst', '2 · 10¹²', 'Fotos', '5', 5], ['Ein Lied braucht', '5 · 10⁶', 'Ein USB-Stick fasst', '6,4 · 10¹⁰', 'Lieder', '1,28', 4],
    ['Ein Film braucht', '4 · 10⁹', 'Eine Festplatte fasst', '2 · 10¹²', 'Filme', '5', 2], ['Ein Foto braucht', '2,5 · 10⁶', 'Ein Handy fasst', '1,28 · 10¹¹', 'Fotos', '5,12', 4]];
  S(W2, 'M', [
    () => { const [a, b, p] = wahl([['2,5', 6, 15], ['1,5', 4, 6], ['3,5', 4, 14], ['1,2', 5, 6], ['4,5', 2, 9], ['2,5', 8, 20], ['7,5', 4, 30]]), m = zz(3, 6), n = zz(5, 9), gross = p >= 10, t = `(${a} · ${P(10, m)}) · (${b} · ${P(10, -n)})`;
      return luecken(Z('Berechne und schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(gross ? dz(p, 1) : p, gross ? [[p, WZ]] : []), hoch: lk(m - n + (gross ? 1 : 0), [[-m * n, EM], ...(gross ? [[m - n, WZ]] : []), [m + n, EV]]) }, h2M, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, b, q] = wahl([['1,2', 4, 3], ['1,5', 5, 3], ['2,4', 8, 3], ['3,6', 9, 4], ['1,8', 6, 3], ['4,2', 7, 6]]), m = zz(3, 6), n = zz(2, 5), t = `(${a} · ${P(10, m)}) : (${b} · ${P(10, -n)})`;
      return luecken(Z('Berechne und schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(q, [[dz(q, 1), WZ]]), hoch: lk(m + n - 1, [[m + n, WZ], [m - n - 1, EV]]) }, h2M, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [zeilen, t, a, h, ein] = wahl(JAHR);
      return TR(luecken(Z(...zeilen, `{{a}} · 10{{hoch}} ${ein}`), { a: lk(a, [[dz(Number(a.replace(',', '')), 1), WZ]]), hoch: lk(h, [[h - 1, WZ], [h + 1, NL]]) }, h2M, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) })); },
    () => { const [wer, d, wo, s] = wahl(LICHT);
      return TR(luecken(heft(`${wer} ist etwa ${d} km von ${wo} entfernt.`, 'Licht legt in einer Sekunde 3 · 10⁵ km zurück.', 'Berechne die Zeit, die das Licht für diese Strecke braucht.', 'Schreibe Rechnung und Antwort ins Heft.', 'Kontrollwert: {{a}} s'), { a: lk(s, [[s * 10, NL], [s / 10, NL]]) }, h2M, { nachweis: RG(`(${d}) : (3 · 10⁵) = {{a}}`) })); },
    () => { const [x, gx, y, gy, was, a, h] = wahl(DATEN);
      return TR(luecken(Z(`${x} ${gx} Byte.`, `${y} ${gy} Byte.`, `Berechne die Anzahl der ${was}.`, `{{a}} · 10{{hoch}} ${was}`), { a: lk(a, [[dz(Number(a.replace(',', '')), a.length > 1 ? a.length - 3 : -1), WZ]].filter(([w]) => /^\d/.test(String(w)))), hoch: lk(h, [[h + 1, WZ], [-h, KR]]) }, h2M, { nachweis: FORM(`(${gy}) : (${gx}) = {{a}} · 10{{hoch}}`) })); },
    () => { const e = zz(3, 6);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`3 · ${P(10, e)} + 2 · ${P(10, e)} = 5 · ${P(10, e)}`, true], [`3 · ${P(10, e)} + 2 · ${P(10, e)} = 5 · ${P(10, 2 * e)}`, false, SU], [`(3 · ${P(10, e)}) · (2 · ${P(10, e)}) = 6 · ${P(10, 2 * e)}`, true], [`4 · ${P(10, e + 1)} + 4 · ${P(10, e)} = 8 · ${P(10, 2 * e + 1)}`, false, SU], [`4 · ${P(10, e + 1)} + 4 · ${P(10, e)} = 4,4 · ${P(10, e + 1)}`, true]]), h2M); },
  ]);
  const h2E = H('E', 'Potenziere bei einer Klammer die Vorzahl und die Zehnerpotenz. Rechne dann Vorzahlen und Zehnerpotenzen getrennt und stelle am Ende die Vorzahl zwischen 1 und 10.');
  S(W2, 'E', [
    () => { const a = wahl([2, 3, 4, 5, 6, 7]), m = wahl([-5, -4, -3, -2, 3, 4, 5, 6]), q = a * a, gross = q >= 10, t = `(${a} · ${P(10, m)})²`;
      return luecken(Z('Berechne und schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(gross ? dz(q, 1) : q, [[2 * a, ME], [a, VN], ...(gross ? [[q, WZ]] : [])]), hoch: lk(2 * m + (gross ? 1 : 0), [[m + 2, EA], ...(gross ? [[2 * m, WZ]] : [])]) }, h2E, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [a, p, b] = wahl([[2, 3, 4], [3, 2, 3], [4, 2, 8], [6, 2, 4], [2, 3, 2]]), m = zz(2, 3), n = zz(4, 6), t = `(${a} · ${P(10, -m)})${hx(p)} : (${b} · ${P(10, -n)})`;
      return luecken(Z('Berechne und schreibe in wissenschaftlicher Schreibweise.', `${t} = {{a}} · 10{{hoch}}`), { a: lk(a ** p / b, [[a * p / b, ME]]), hoch: lk(n - m * p, [[n - m - p, EA], [-m * p - n, EV]]) }, h2E, { nachweis: FORM(`${t} = {{a}} · 10{{hoch}}`) }); },
    () => { const [feld, a, h] = wahl([[64, '2,3', 14], [33, '1,1', 5], [50, '1,4', 10], [41, '2,7', 7]]);
      return TR(luecken(Z(`Auf dem ${feld}. Feld eines Schachbretts liegen ${P(2, feld - 1)} Reiskörner.`, 'Ein Reiskorn wiegt etwa 2,5 · 10⁻⁵ kg.', 'Berechne die Masse der Körner auf diesem Feld.', 'Runde die Vorzahl auf eine Stelle nach dem Komma.', '{{a}} · 10{{hoch}} kg'), { a: lk(a), hoch: lk(h, [[h + 5 + 5, SS], [h - 1, WZ], [h + 1, WZ]]) }, h2E, { nachweis: FORM(`${P(2, feld - 1)} · 2,5 · 10⁻⁵ ≈ {{a}} · 10{{hoch}}`) })); },
    () => { const a = wahl([4, 5, 6, 7]), m = zz(3, 6), k = kind(), q = dz(a * a, 1), t = `(${a} · ${P(10, m)})²`;
      return urteil(rechnet(k, `${t} = ${ws(2 * a, 2 * m)}`), t, ws(2 * a, 2 * m), ws(q, 2 * m + 1), false, ME, [[ws(q, 2 * m), WZ], [ws(a, 2 * m), VN], [ws(q, m + 2), EA]], h2E); },
    () => { const [n, a, h, fa, fh] = wahl([[30, '1,1', 5, '6', -3], [42, '4,4', 8, '8,4', -3], [50, '1,1', 11, '1', -2], [36, '6,9', 6, '7,2', -3]]);
      return TR(luecken(Z('Ein Blatt Papier ist 10⁻⁴ m dick.', 'Bei jedem Falten verdoppelt sich die Dicke.', `Berechne die Dicke nach ${n}-mal Falten.`, 'Runde die Vorzahl auf eine Stelle nach dem Komma.', '{{a}} · 10{{hoch}} m'), { a: lk(a, [[fa, ME]]), hoch: lk(h, [[fh, ME], [h + 4, SS]]) }, h2E, { nachweis: FORM(`${P(2, n)} · 10⁻⁴ ≈ {{a}} · 10{{hoch}}`) })); },
    () => { const [anz, km] = wahl([['2,5 · 10¹³', 187500], ['2 · 10¹³', 150000], ['3 · 10¹³', 225000]]);
      return TR(luecken(heft('Ein rotes Blutkörperchen ist 7,5 · 10⁻⁶ m breit.', `Ein Mensch hat etwa ${anz} rote Blutkörperchen.`, 'Berechne die Länge einer Reihe aus allen Blutkörperchen in Kilometern.', 'Vergleiche mit dem Erdumfang von 4 · 10⁴ km.', 'Schreibe Rechnung und Antwort ins Heft.', 'Kontrollwert: {{a}} km'), { a: lk(km, [[km * 1000, SS], [km / 10, NL]]) }, h2E, { nachweis: RG(`(7,5 · 10⁻⁶) · (${anz}) : 10³ = {{a}}`) })); },
  ]);
}
