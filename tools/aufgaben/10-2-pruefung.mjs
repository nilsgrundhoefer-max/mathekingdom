// Aufgaben zu 10.2.6 „Prüfungsaufgaben zu Potenzen“ (P1) nach ADR 0087.
// Kurze Aufgaben wie im Pflichtteil A1 der Abschlussprüfung, ohne Taschenrechner: „Welche Zahl muss eingesetzt werden?“, auch mit
// Wurzeln (Vorbild: √(32 · ▢) − √25 = 3). Auf M und E kommen eine Fehlersuche und je zwei Sachaufgaben mit wissenschaftlicher
// Schreibweise dazu (mit Taschenrechner) und je eine Heftaufgabe mit Kontrollwert.

import { S, TR, H, Z, zz, wahl, kind, luecken, lk, urteil, rechnet, ALLE,
  KV, NU, EM, EA, ED, BM, VN, BE, WV, SU, ME, NL, WZ, SS, EX, P, PB, hx, ws, RG, FORM, heft } from './10-2-gemeinsam.mjs';

const P1 = '10.2.6-P1';
const FRAGE = 'Welche Zahl muss eingesetzt werden?';

export function pruefung10Potenzen() {
  const hF = H('F', 'Rechne zuerst alles aus, was du schon kennst. Überlege dann, welche Zahl in die Lücke passt. Setze deine Zahl am Ende ein und rechne nach.',
    ['2³ · 2² = 2⁵. Denn 3 + 2 = 5.', '10⁶ : 10² = 10⁴. Denn 6 − 2 = 4.'],
    'Schreibe die Regel auf. Vergleiche dann die Exponenten.');
  S(P1, 'F', [
    () => { const b = wahl([2, 3, 5, 10]), m = zz(2, 5), n = zz(2, 5);
      return luecken(Z(FRAGE, `${P(b, m)} · ${b}{{hoch}} = ${P(b, m + n)}`), { hoch: lk(n, [[m + n, SS], [ganz((m + n) / m), EM]]) }, hF, { nachweis: RG(`${P(b, m)} · ${b}{{hoch}} = ${P(b, m + n)}`) }); },
    () => { const r = zz(3, 12);
      return luecken(Z(FRAGE, `√{{a}} = ${r}`), { a: lk(r * r, [[2 * r, ME]]) }, hF, { nachweis: RG(`√{{a}} = ${r}`) }); },
    () => { const m = zz(5, 9), n = zz(2, 4);
      return luecken(Z(FRAGE, `${P(10, m)} : 10{{hoch}} = ${P(10, m - n)}`), { hoch: lk(n, [[2 * m - n, ED]]) }, hF, { nachweis: RG(`${P(10, m)} : 10{{hoch}} = ${P(10, m - n)}`) }); },
    () => { const [b, e] = wahl([[2, 5], [2, 4], [3, 3], [3, 4], [5, 3], [2, 6], [10, 4], [4, 3]]);
      return luecken(Z(FRAGE, `${b}{{hoch}} = ${b ** e}`), { hoch: lk(e, [[ganz(b ** e / b), ME]]) }, hF, { nachweis: RG(`${b}{{hoch}} = ${b ** e}`) }); },
    () => { const [a, b] = wahl([[2, 5], [5, 2], [2, 3], [4, 5], [5, 4], [2, 10]]), n = zz(2, 4);
      return luecken(Z(FRAGE, `(${a} · {{a}})${hx(n)} = ${P(a * b, n)}`), { a: lk(b, [[a * b, SS], [a * b - a, SU]]) }, hF, { nachweis: RG(`(${a} · {{a}})${hx(n)} = ${P(a * b, n)}`) }); },
    () => { const b = wahl([2, 3, 5, 10]), e = b === 10 ? zz(1, 3) : zz(1, 2);
      return luecken(Z(FRAGE, `${b}{{hoch}} = 1⁄${b ** e}`), { hoch: lk(-e, [[e, KV]]) }, hF, { nachweis: RG(`${b}{{hoch}} = 1⁄${b ** e}`) }); },
  ]);
  const hG = H('G', 'Rechne zuerst alles aus, was du schon kennst. Schreibe dann beide Seiten mit derselben Basis und vergleiche die Exponenten.',
    ['x² · x⁻⁵ = x⁻³. Denn 2 + (−5) = −3.', '4 · 2³ = 2² · 2³ = 2⁵.'],
    'Schreibe die passende Regel auf. Rechne dann nur mit den Exponenten.');
  S(P1, 'G', [
    () => { const v = wahl(['x', 'a', 'y']), n = zz(2, 6), s = zz(2, 6);
      return luecken(Z(FRAGE, `${v}{{hoch}} · ${P(v, -n)} = ${P(v, s)}`), { hoch: lk(s + n, [[s - n, KV], [ganz(-s / n), EM]]) }, hG, { nachweis: RG(`${v}{{hoch}} · ${P(v, -n)} = ${P(v, s)}`) }); },
    () => { const v = wahl(['x', 'a', 'y']), m = zz(2, 5), n = zz(2, 4);
      return luecken(Z(FRAGE, `(${P(v, m)}){{hoch}} = ${P(v, m * n)}`), { hoch: lk(n, [[m * n - m, EA]]) }, hG, { nachweis: RG(`(${P(v, m)}){{hoch}} = ${P(v, m * n)}`) }); },
    () => { const r = zz(3, 9), e = zz(2, 4), s = r + 2 ** e;
      return luecken(Z(FRAGE, `√{{a}} + ${P(2, e)} = ${s}`), { a: lk(r * r, [[r, SS], [(s - 2 * e) ** 2, ME]]) }, hG, { nachweis: RG(`√{{a}} + ${P(2, e)} = ${s}`) }); },
    () => { const m = zz(2, 9), e = zz(2, 4);
      return luecken(Z(FRAGE, `${m} · 10{{hoch}} = ${`0,${'0'.repeat(e - 1)}${m}`}`), { hoch: lk(-e, [[e, KV], [-(e - 1), NL]]) }, hG, { nachweis: RG(`${m} · 10{{hoch}} = ${`0,${'0'.repeat(e - 1)}${m}`}`) }); },
    () => { const [q, b, k] = wahl([[4, 2, 2], [8, 2, 3], [9, 3, 2], [25, 5, 2], [27, 3, 3], [16, 2, 4]]), m = zz(2, 5);
      return luecken(Z(FRAGE, `${q} · ${P(b, m)} = ${b}{{hoch}}`), { hoch: lk(m + k, [[m, SS], [m * k, EM]]) }, hG, { nachweis: RG(`${q} · ${P(b, m)} = ${b}{{hoch}}`) }); },
    () => { const b = wahl([2, 3, 5]), m = zz(2, 4), n = zz(3, 5), k = kind(), t = `${P(b, m)} · ${P(b, n)}`;
      return urteil(rechnet(k, `${t} = ${P(b * b, m + n)}`), t, P(b * b, m + n), P(b, m + n), false, BM, [[P(b, m * n), EM]], hG); },
  ]);
  const hM = H('M', 'Stelle die Gleichung Schritt für Schritt um: Rechne zuerst die bekannten Wurzeln und Potenzen aus. Mache am Ende die Probe mit deiner Zahl.',
    'Rechne zuerst die Wurzeln und Potenzen aus, in denen keine Lücke steht, und bringe sie auf die andere Seite. Überlege dann, welche Zahl unter der Wurzel oder im Exponenten stehen muss.');
  const FLUG = [['Die Sonne', '1,5 · 10⁸', '5 · 10⁴', '3', 3], ['Der Mars', '7,8 · 10⁷', '2 · 10⁴', '3,9', 3], ['Der Mond', '3,84 · 10⁵', '4 · 10³', '9,6', 1], ['Die Venus', '4,2 · 10⁷', '3 · 10⁴', '1,4', 3]];
  const TERME = [['(2x²)³ · x⁻⁴ : (4x)', (x) => `(2 · ${x}²)³ · ${x}⁻⁴ : (4 · ${x})`, (x) => 2 * x, (x) => 8 * x], ['(3x³)² · x⁻³ : (3x)', (x) => `(3 · ${x}³)² · ${x}⁻³ : (3 · ${x})`, (x) => 3 * x * x, (x) => 9 * x * x],
    ['(2x)⁴ · x⁻² : (8x)', (x) => `(2 · ${x})⁴ · ${x}⁻² : (8 · ${x})`, (x) => 2 * x, (x) => 16 * x], ['(5x²)² · x⁻¹ : (5x)', (x) => `(5 · ${x}²)² · ${x}⁻¹ : (5 · ${x})`, (x) => 5 * x * x, (x) => 25 * x * x]];
  S(P1, 'M', [
    () => { const [k, a, r] = wahl([[32, 2, 8], [18, 2, 6], [12, 3, 6], [50, 2, 10], [27, 3, 9], [20, 5, 10], [8, 2, 4], [45, 5, 15]]), w = wahl([2, 3, 4, 5].filter((x) => x < r)), d = r - w, t = `√(${k} · {{a}}) − √${w * w} = ${d}`;
      return luecken(Z(FRAGE, t), { a: lk(a, [[r * r, SS], [r, SS]]) }, hM, { nachweis: RG(t) }); },
    () => { const [wer, d, v, a, h] = wahl(FLUG);
      return TR(luecken(Z(`${wer} ist etwa ${d} km von der Erde entfernt.`, `Eine Raumsonde fliegt ${v} km in einer Stunde.`, 'Berechne die Flugzeit in Stunden.', '{{a}} · 10{{hoch}} h'), { a: lk(a), hoch: lk(h, [[h + 1, WZ], [h - 1, WZ]]) }, hM, { nachweis: FORM(`(${d}) : (${v}) = {{a}} · 10{{hoch}}`) })); },
    () => { const [h, n, a, e] = wahl([[8, 24, '1,7', -5], [10, 30, '1,1', -3], [12, 36, '6,9', -2], [6, 18, '2,6', -7]]);
      return TR(luecken(Z('Ein Bakterium wiegt etwa 10⁻¹² g.', `Nach ${h} Stunden sind aus einem Bakterium ${P(2, n)} Bakterien geworden.`, 'Berechne die Masse aller Bakterien.', 'Runde die Vorzahl auf eine Stelle nach dem Komma.', '{{a}} · 10{{hoch}} g'), { a: lk(a), hoch: lk(e, [[e + 1, WZ], [e - 1, WZ], [-e, KV]]) }, hM, { nachweis: FORM(`${P(2, n)} · 10⁻¹² ≈ {{a}} · 10{{hoch}}`) })); },
    () => { const b = wahl([2, 3, 5]), m = zz(2, 3), n = zz(2, 4), t = `(${P(b, m)}){{hoch}} : ${P(b, m)} = ${P(b, m * (n - 1))}`;
      return luecken(Z(FRAGE, t), { hoch: lk(n, [[n - 1, SS], [m * (n - 1), EA]]) }, hM, { nachweis: RG(t) }); },
    () => { const [t, f, w, ohne] = wahl(TERME), x = wahl([2, 3, 5]);
      return luecken(heft(`Vereinfache ${t} Schritt für Schritt.`, 'Schreibe zu jedem Schritt die Regel dazu.', `Setze dann x = ${x} ein.`, 'Kontrollwert: {{a}}'), { a: lk(w(x), [[ohne(x), VN]]) }, hM, { nachweis: RG(`${f(x)} = {{a}}`) }); },
    () => { const a = wahl([2, 3, 4, 5]), v = wahl(['x', 'a', 'y']), m = zz(2, 5), k = kind(), t = `(${a}${P(v, m)})²`;
      return urteil(rechnet(k, `${t} = ${a}${P(v, 2 * m)}`), t, `${a}${P(v, 2 * m)}`, `${a * a}${P(v, 2 * m)}`, false, VN, [[`${a * a}${P(v, m + 2)}`, EA], [`${2 * a}${P(v, 2 * m)}`, ME]], hM); },
  ]);
  const hE = H('E', 'Schreibe Wurzeln als Potenzen und Zahlen in wissenschaftlicher Schreibweise. Stelle Gleichungen Schritt für Schritt um und mache die Probe.');
  const STERN = [['Sirius', '8,6', '8,1', 13], ['Wega', '25', '2,4', 14], ['Der Polarstern', '430', '4,1', 15], ['Arktur', '37', '3,5', 14]];
  const SPEICHER = [['2,5 · 10¹⁵', '4 GB', '4 · 10⁹', 'Filme', '6,25', 5], ['5 · 10¹⁵', '8 GB', '8 · 10⁹', 'Filme', '6,25', 5], ['1,2 · 10¹⁴', '3 MB', '3 · 10⁶', 'Fotos', '4', 7], ['9 · 10¹²', '6 MB', '6 · 10⁶', 'Lieder', '1,5', 6]];
  const WUERFEL = [['2,7 · 10⁷', '5,4', 5], ['6,4 · 10⁷', '9,6', 5], ['1,25 · 10⁸', '1,5', 6], ['8 · 10⁶', '2,4', 5]];
  S(P1, 'E', [
    () => { const [q, z, n, w] = wahl([[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [4, 3, 2, 8], [32, 3, 5, 8], [9, 3, 2, 27]]), t = `${q}{{hochz}}⁄{{hochn}} = ${w}`;
      return luecken(Z('Welche Zahlen müssen eingesetzt werden?', 'Der Bruch ist gekürzt.', t), { hochz: lk(z, [[n, WV]]), hochn: lk(n, [[z, WV]]) }, hE, { nachweis: RG(t) }); },
    () => { const [stern, lj, a, h] = wahl(STERN);
      return TR(luecken(Z(`${stern} ist ${lj} Lichtjahre von der Erde entfernt.`, 'Ein Lichtjahr sind 9,46 · 10¹² km.', 'Berechne die Entfernung in Kilometern.', 'Runde die Vorzahl auf eine Stelle nach dem Komma.', '{{a}} · 10{{hoch}} km'), { a: lk(a), hoch: lk(h, [[12, SS], [h - 1, WZ], [h + 1, WZ]]) }, hE, { nachweis: FORM(`${lj} · 9,46 · 10¹² ≈ {{a}} · 10{{hoch}}`) })); },
    () => { const [ges, ein, einP, was, a, h] = wahl(SPEICHER);
      return TR(luecken(Z(`Ein Rechenzentrum speichert ${ges} Byte.`, `${was === 'Filme' ? 'Ein Film' : was === 'Fotos' ? 'Ein Foto' : 'Ein Lied'} braucht ${ein}.`, `Berechne die Anzahl der ${was}.`, `{{a}} · 10{{hoch}} ${was}`), { a: lk(a), hoch: lk(h, [[h + 1, WZ], [h - 1, WZ], [h + (ein.endsWith('GB') ? 3 : -3), 'vorsatz-verwechselt']]) }, hE, { nachweis: FORM(`(${ges}) : (${einP}) = {{a}} · 10{{hoch}}`) })); },
    () => { const v = wahl(['x', 'a', 'y']), k = kind(), t = `(${PB(v, 1, 2)} · ${PB(v, 3, 2)})²`;
      return urteil(Z(ALLE, rechnet(k, `${t} = ${PB(v, 3, 2)}`)), t, PB(v, 3, 2), P(v, 4), false, EM, [[P(v, 2), SS], [P(v, 3), EA], [PB(v, 3, 4), EM]], hE); },
    () => { const r = zz(2, 9), e = zz(1, 3), t = `√({{a}} · ${P(10, -2 * e)}) = ${ws(r, -e)}`;
      return luecken(Z(FRAGE, t), { a: lk(r * r, [[r, WV], [2 * r, ME]]) }, hE, { nachweis: RG(t) }); },
    () => { const [v, a, h] = wahl(WUERFEL);
      return luecken(heft(`Ein Würfel hat das Volumen ${v} cm³.`, 'Berechne die Kantenlänge ohne Taschenrechner.', 'Berechne dann die Oberfläche des Würfels.', 'Begründe jeden Schritt mit einer Regel.', 'Kontrollwert für die Oberfläche: {{a}} · 10{{hoch}} cm²'), { a: lk(a), hoch: lk(h, [[h + 1, WZ], [h - 1, WZ]]) }, hE, { nachweis: FORM(`6 · (∛(${v}))² = {{a}} · 10{{hoch}}`) }); },
  ]);
}
const ganz = (x) => (Number.isInteger(x) ? x : null);
