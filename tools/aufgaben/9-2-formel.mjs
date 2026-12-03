// Aufgaben zu 9.2.3 „Lösungsformel“ (L1, L2) und zum Abstecher 9.2.X1 „Satz von Vieta“ (V1) nach ADR 0079.
// L1: die Lösungsformel für x² + px + q = 0. F rechnet sie mit fertig eingesetzten Zahlen aus, G liest p und q ab,
// M bringt zuerst in die Normalform, E hat Lösungen mit Wurzeln und Parameter.
// L2: Anzahl der Lösungen (F zählt in der Wertetabelle, G rechnet die Zahl unter der Wurzel aus, „Diskriminante“ ab M) und Textaufgaben.
// V1: Summe und Produkt der Lösungen. F und G prüfen und finden Lösungen mit einer Tabelle, M stellt Gleichungen auf.
// Typische Fehler: Vorzeichen von p und q, p statt p⁄2, q addiert statt abgezogen, nicht in die Normalform gebracht,
// von der Diskriminante falsch auf die Anzahl geschlossen, Summe und Produkt verwechselt.

import { S, H, Z, zz, wahl, mische, kind, Er, B, L, luecken, tabelle, zuordnen, lk, zl, wahl1, FREI, n2t, kn, sm, q2, nf, kx, wt,
  QUAD, ANZ, RG, WTAB, PAARE, VIETA, ls, lw, anz, urt, aussagen, AUFTRAG_AUSSAGEN } from './9-2-gemeinsam.mjs';
import { pm } from './9-2-quadratisch.mjs';

const L1 = '9.2.3-L1', L2 = '9.2.3-L2', V1 = '9.2.X1-V1';
const QV = 'quad-loesung-vergessen', QZ = 'quad-loesung-vorzeichen', QN = 'quad-negativ-geloest', PV = 'pq-vorzeichen', PN = 'pq-nicht-normalform', PH = 'pq-halbieren-vergessen', PQ = 'pq-q-addiert';
const DA = 'diskriminante-anzahl', VV = 'vieta-vorzeichen', VW = 'vieta-verwechselt', SN = 'sach-negative-loesung', EF = 'quad-ergaenzung-falsch';
const VZ = 'vorzeichen-vergessen', SS = 'sach-schritt-vergessen', SF = 'sach-frage-verfehlt', QD = 'quadrat-verdoppelt', TZ = 'tabelle-falsche-zeile', BM = 'binom-mittelglied', UF = 'umfang-flaeche-verwechselt';
const LOESE = 'Löse die Gleichung.';
const beleg = (g, lsg, extra = {}) => QUAD(g, lsg, { beleg: true, ...extra });
const WERT = (t) => ({ art: 'wert', term: t });
const FORMEL = 'x = −{p⁄2} ± √(({p⁄2})² − q)';
// Ganzzahlige Lösungen h + d und h − d: p = −2h, q = h² − d².
const zieh = (hVon, hBis, dVon, dBis) => { const h = zz(hVon, hBis), d = zz(dVon, dBis); return { h, d, u: h + d, v: h - d, p: -2 * h, q: h * h - d * d }; };
const paare = (P) => { const l = []; for (let a = 1; a * a <= P; a++) if (P % a === 0 && a * a !== P) l.push([a, P / a]); return l; };
const paarTab = (liste) => ({ kopf: ['Zahlenpaar', ...liste.map(([a, b]) => `${n2t(a)} und ${n2t(b)}`)], zeilen: [['Summe', ...liste.map(([a, b]) => n2t(a + b))], ['Produkt', ...liste.map(([a, b]) => n2t(a * b))]] });

export function formel9() {
  // ================= L1: Lösungsformel =================
  const hL1F = H('F', 'Rechne Schritt für Schritt: zuerst die Zahl unter der Wurzel, dann die Wurzel, dann einmal plus und einmal minus.',
    ['x = 4 ± √(4² − 7): 4² − 7 = 9 und √9 = 3. Die Lösungen sind 4 + 3 = 7 und 4 − 3 = 1.', 'x = 6 ± √(6² − 20): 6² − 20 = 16 und √16 = 4. Die Lösungen sind 6 + 4 = 10 und 6 − 4 = 2.'],
    'Schau in die Tabelle. Rechne zuerst das Quadrat aus und ziehe dann die zweite Zahl ab.');
  const zF = () => { const v = zz(1, 5), d = zz(1, 4), h = v + d, u = v + 2 * d, q = u * v, g = nf(-2 * h, q); return { v, d, h, u, q, g, daten: { kopf: ['Gleichung', g], zeilen: [['Lösungsformel', `x = ${h} ± √(${h}² − ${q})`]] } }; };
  S(L1, 'F', [
    () => { const { d, h, q, daten } = zF();
      return luecken(Z('Rechne die Zahl unter der Wurzel aus.', `Ergänze: ${h}² − ${q} = {{a}}`), { a: lk(d * d, [[2 * h - q, QD], [h * h + q, PQ]]) }, hL1F, { daten, nachweis: [RG(`${h}² − ${q} = {{a}}`)] }); },
    () => { const { d, h, daten } = zF();
      return luecken(Z(`Unter der Wurzel steht ${d * d}.`, `Ergänze: √${d * d} = {{a}}`, `Ergänze: ${h} + √${d * d} = {{b}}`), { a: lk(d, [[d * d / 2, 'wurzel-halbiert']]), b: lk(h + d, [[h + d * d, SS]]) }, hL1F,
        { daten, nachweis: [RG(`√${d * d} = {{a}}`, `${h} + √${d * d} = {{b}}`)] }); },
    () => { const { d, h, u, v, g, daten } = zF();
      return luecken(Z(`Die Lösungsformel liefert x = ${h} ± ${d}.`, `Ergänze: x₁ = ${h} + ${d} = {{a}}`, `Ergänze: x₂ = ${h} − ${d} = {{b}}`), { a: lk(u), b: lk(v, [[u, QV]]) }, hL1F,
        { daten, nachweis: [RG(`${h} + ${d} = {{a}}`, `${h} − ${d} = {{b}}`), QUAD(g, [u, v], { luecken: ['a', 'b'] })] }); },
    () => { const { d, h, u, v, q, g, daten } = zF();
      return luecken(Z('Rechne mit der Lösungsformel.', `${h}² − ${q} = {{a}}`, `x₁ = ${h} + ${d} = {{b}}`, `x₂ = ${h} − ${d} = {{c}}`), { a: lk(d * d, [[2 * h - q, QD], [h * h + q, PQ]]), b: lk(u), c: lk(v, [[u, QV]]) }, hL1F,
        { daten, nachweis: [RG(`${h}² − ${q} = {{a}}`, `${h} + ${d} = {{b}}`, `${h} − ${d} = {{c}}`), QUAD(g, [u, v], { luecken: ['b', 'c'] })] }); },
    () => { const { h, u, q, g, daten } = zF();
      return luecken(Z(`Prüfe x = ${u} in der Gleichung ${g}.`, `Ergänze: ${u}² − ${2 * h} · ${u} + ${q} = {{a}}`), { a: lk(0, [[u * u + 2 * h * u + q, VZ], [u * u - 2 * h * u, SS]]) }, hL1F,
        { daten, nachweis: [RG(`${u}² − ${2 * h} · ${u} + ${q} = {{a}}`)] }); },
    () => { const { d, h, u, v, g, daten } = zF();
      return lw(Z(`Die Lösungsformel liefert x = ${h} ± ${d}.`, 'Kreuze die Lösungen der Gleichung an.'), g, [u, v], [[[u], QV], [[h, d], SF]], hL1F, { daten }); },
  ]);
  const hL1G = H('G', 'Lies p und q mit ihren Vorzeichen ab. Die Lösungsformel beginnt mit −{p⁄2}. Unter der Wurzel steht ({p⁄2})² − q.',
    ['x² − 4x + 3 = 0: p = −4 und q = 3. Unter der Wurzel steht 4 − 3 = 1. Also ist x = 2 ± 1. Die Lösungen sind 3 und 1.', 'x² + 2x − 8 = 0: p = 2 und q = −8. Unter der Wurzel steht 1 + 8 = 9. Also ist x = −1 ± 3. Die Lösungen sind 2 und −4.'],
    'Schreibe p und q neben die Gleichung. Halbiere p und wechsle das Vorzeichen. Rechne dann die Zahl unter der Wurzel aus.');
  const zG = () => { for (;;) { const z = zieh(-5, 5, 1, 6); if (z.h !== 0 && z.q !== 0) return { ...z, g: nf(z.p, z.q) }; } };
  S(L1, 'G', [
    () => { const { p, q, g } = zG();
      return luecken(Z('Lies p und q mit ihren Vorzeichen ab.', g, 'p = {{p}} und q = {{q}}'), { p: lk(p, [[-p, PV]]), q: lk(q, [[-q, PV]]) }, hL1G,
        { daten: { kopf: ['Form', 'x² + px + q = 0'], zeilen: [['Gleichung', g]] }, nachweis: [RG(`x² + ({{p}})x + ({{q}}) = ${q2(1, p, q)}`)] }); },
    () => { const { h, d, p, q, g } = zG();
      return luecken(Z(`In ${g} ist p = ${n2t(p)} und q = ${n2t(q)}.`, 'Ergänze: −{p⁄2} = {{a}}', 'Ergänze: ({p⁄2})² − q = {{b}}'), { a: lk(h, [[-h, PV], [-p, PH]]), b: lk(d * d, [[h * h + q, PQ], [p * p - q, PH]]) }, hL1G,
        { daten: { kopf: ['Gleichung', g], zeilen: [['Lösungsformel', FORMEL]] }, nachweis: [RG(`(${n2t(-p)}) : 2 = {{a}}`, `((${n2t(p)}) : 2)² − (${n2t(q)}) = {{b}}`)] }); },
    () => { const { u, v, g } = zG();
      return ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, [u, v], [[[-u, -v], PV]], hL1G); },
    () => { const u = -zz(1, 4), v = u - 2 * zz(1, 4), g = nf(-(u + v), u * v);
      return ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, [u, v], [[[-u, -v], PV]], hL1G); },
    () => { const { h, d, u, v, q, g } = zG();
      return luecken(Z(`Löse ${g} mit der Lösungsformel.`, `x = ${n2t(h)} ± √{{a}}`, 'x₁ = {{b}} und x₂ = {{c}}'), { a: lk(d * d, [[h * h + q, PQ]]), b: lk(u), c: lk(v) }, hL1G,
        { reihenfolgeEgal: ['b', 'c'], daten: { kopf: ['Gleichung', g], zeilen: [['Lösungsformel', FORMEL]] }, nachweis: [RG(`(${n2t(h)})² − (${n2t(q)}) = {{a}}`), QUAD(g, [u, v], { luecken: ['b', 'c'] })] }); },
    () => { const { u, v, g } = zG(), k = kind();
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} schreibt: x₁ = ${n2t(-v)} und x₂ = ${n2t(-u)}.`, 'Beurteile die Lösung.'), g, [-u, -v], [u, v], PV, [[[u], QV]], hL1G); },
  ]);
  const hL1M = H('M', 'Die Lösungsformel gilt nur für die Normalform x² + px + q = 0: Teile zuerst durch die Zahl vor x² und bringe alles auf eine Seite. Dann gilt x = −{p⁄2} ± √(({p⁄2})² − q).',
    'Bringe die Gleichung in die Normalform. Schreibe p und q mit Vorzeichen auf und setze sie in die Lösungsformel ein.');
  S(L1, 'M', [
    () => { const u = zz(-6, 7), v = u - 1 - 2 * zz(0, 3), g = nf(-(u + v), u * v);
      return u * v === 0 ? null : ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, [u, v], [[[-u, -v], PV]], hL1M); },
    () => { const { u, v, p, q } = zieh(-4, 5, 1, 5), a = zz(2, 5), g = `${q2(a, a * p, a * q)} = 0`;
      return p === 0 || q === 0 ? null : ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, [u, v], [[[-u, -v], PV]], hL1M); },
    () => { const { u, v, p, q } = zieh(-4, 5, 1, 5), a = zz(2, 4), g = `${q2(a, a * p, a * q)} = 0`;
      return p === 0 || q === 0 ? null : ls(Z(`Im Heft: Löse ${g} mit der Lösungsformel.`, 'Bringe die Gleichung zuerst in die Normalform.', 'Gib die Lösungen hier ein.'), g, [u, v], [[[-u, -v], PV]], hL1M); },
    () => { const u = wahl([1, 3, 5, 7]) / 2 * wahl([1, -1]), v = zz(-4, 4), g = nf(-(u + v), u * v);
      return v === 0 || u + v === 0 ? null : ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, [u, v], [[[-u, -v], PV]], hL1M); },
    () => { const a = zz(2, 6), p = zz(2, 9), q = zz(2, 9), g = `${a}x² + ${a * p}x − ${a * q} = 0`;
      return luecken(Z('Bringe die Gleichung in die Normalform.', g, 'x² + {{p}}x − {{q}} = 0'), { p: lk(p, [[a * p, PN]]), q: lk(q, [[a * q, PN]]) }, hL1M, { nachweis: [RG(`${a} · (x² + {{p}}x − {{q}}) = ${a}x² + ${a * p}x − ${a * q}`)] }); },
    () => { const { u, v, p, q } = zieh(-4, 5, 1, 5), c = zz(1, 6), g = `${q2(1, p + c, 0)} = ${sm([c, 'x'], [-q, ''])}`;
      return p + c === 0 || q === 0 ? null : ls(Z(LOESE, g), g, [u, v], [[[-u, -v], PV]], hL1M); },
  ]);
  const hL1E = H('E', 'Bringe die Gleichung in die Normalform x² + px + q = 0 und setze p und q mit Vorzeichen in x = −{p⁄2} ± √(({p⁄2})² − q) ein. Ist die Zahl unter der Wurzel keine Quadratzahl, bleibt die Wurzel stehen; ziehe sie so weit wie möglich.');
  S(L1, 'E', [
    () => { const h = zz(1, 5) * wahl([1, -1]), r = wahl([2, 3, 5, 6, 7]), g = nf(-2 * h, h * h - r);
      return ls(Z('Löse die Gleichung mit der Lösungsformel.', g), g, pm(h, r), [[pm(-h, r), PV]], hL1E); },
    () => { const a = zz(2, 3), h = zz(1, 5), r = wahl([2, 3, 6, 8, 12, 18, 20]), q = h * h - r, g = `${q2(a, -2 * a * h, a * q)} = 0`;
      return q === 0 ? null : ls(Z(`Im Heft: Löse ${g} mit der Lösungsformel.`, 'Ziehe die Wurzel so weit wie möglich.', 'Gib die Lösungen hier ein.'), g, pm(h, r), [[pm(-h, r), PV]], hL1E); },
    () => { const { u, v, p, q } = zieh(-3, 5, 1, 5), a = zz(1, 5), b = zz(1, 5), c = b - a - p, e = -a * b - q, g = `${kx(-a)} · ${kx(b)} = ${sm([c, 'x'], [e, ''])}`;
      return c === 0 ? null : ls(Z(LOESE, g), g, [u, v], [[[-u, -v], PV], [[a, -b], 'nullprodukt-nicht-null']], hL1E); },
    () => { const { u, v, p, q } = zieh(-4, 4, 1, 5), k = kind(), rad = p * p - 2 * q, g = `${q2(2, 2 * p, 2 * q)} = 0`;
      if (p === 0 || q === 0 || rad <= 0) return null;
      const w = Math.sqrt(rad), beh = Number.isInteger(w) ? [-p + w, -p - w] : pm(-p, rad);
      return urt(Z(`${k} löst ${g} mit der Lösungsformel.`, `${Er(k)} setzt p = ${n2t(2 * p)} und q = ${n2t(2 * q)} ein.`, `${Er(k)} schreibt: x₁ = ${n2t(beh[0])} und x₂ = ${n2t(beh[1])}.`, 'Beurteile die Lösung.'), g, beh, [u, v], PN, [[[-u, -v], PV], [[u], QV]], hL1E); },
    () => { const u = zz(2, 6), v = zz(1, 9), s = u + v, q = u * v;
      return u === v ? null : luecken(Z(`Die Gleichung x² − ${s}x + q = 0 hat die Lösung ${u}.`, 'Bestimme q und die zweite Lösung.', 'q = {{q}}', 'x₂ = {{z}}'), { q: lk(q, [[-q, VZ], [u * u - s * u, VZ]]), z: lk(v, [[-v, VZ]]) }, hL1E,
        { nachweis: [RG(`${u}² − ${s} · ${u} + {{q}} = 0`, `{{z}}² − ${s} · {{z}} + {{q}} = 0`), beleg(nf(-s, q), [u, v])] }); },
    () => { const a = zz(2, 4), h = zz(1, 4), r = wahl([2, 3, 5, 6, 7]), g = `${a}x² = ${sm([2 * a * h, 'x'], [a * (r - h * h), ''])}`;
      return r === h * h ? null : ls(Z(LOESE, g), g, pm(h, r), [[pm(-h, r), PV]], hL1E); },
  ]);

  // ================= L2: Anzahl der Lösungen und Textaufgaben =================
  const hL2F = H('F', 'Eine Lösung ist eine Zahl, für die in der Tabelle der Wert 0 steht. Zähle diese Stellen.',
    ['Steht die 0 bei x = 1 und bei x = 4, dann gibt es zwei Lösungen: 1 und 4.', 'Steht die 0 nur bei x = 3, dann gibt es genau eine Lösung: 3.'],
    'Suche in der unteren Zeile jede 0. Lies darüber die Zahl für x ab.');
  const tabQ = (p, q, xs = [0, 1, 2, 3, 4, 5, 6]) => { const t = q2(1, p, q); return [t, wt(t, xs, (x) => x * x + p * x + q)]; };
  S(L2, 'F', [
    () => { const [u, v] = mische([1, 2, 3, 4, 5]).slice(0, 2), g = nf(-(u + v), u * v), [t, daten] = tabQ(-(u + v), u * v);
      return anz(Z(`Die Tabelle zeigt die Werte von ${t}.`, `Die Gleichung heißt ${g}.`, 'Kreuze die Anzahl der Lösungen an.'), g, 2, { 0: TZ, 1: QV }, hL2F, { daten, nachweis: [ANZ(g), WTAB(t)] }); },
    () => { const k = zz(2, 4), art = zz(0, 1), q = k * k + (art ? 0 : zz(1, 3)), g = nf(-2 * k, q), [t, daten] = tabQ(-2 * k, q);
      return anz(Z(`Die Tabelle zeigt die Werte von ${t}.`, `Die Gleichung heißt ${g}.`, 'Kreuze die Anzahl der Lösungen an.'), g, art, art ? { 0: DA, 2: TZ } : { 1: TZ, 2: TZ }, hL2F, { daten, nachweis: [ANZ(g), WTAB(t)] }); },
    () => { const [u, v] = mische([1, 2, 3, 4, 5]).slice(0, 2), g = nf(-(u + v), u * v), [t, daten] = tabQ(-(u + v), u * v);
      return ls(Z('Lies die Lösungen der Gleichung in der Tabelle ab.', g), g, [u, v], [[[-u, -v], QZ]], hL2F, { daten, nachweis: [QUAD(g, [u, v]), WTAB(t)] }); },
    () => { const k = zz(2, 5), g = nf(-2 * k, k * k), [t, daten] = tabQ(-2 * k, k * k);
      return luecken(Z(`Die Tabelle zeigt die Werte von ${t}.`, `Die Gleichung heißt ${g}.`, 'Ergänze: Die Gleichung stimmt nur für x = {{a}}.'), { a: lk(k, [[k * k, TZ], [0, TZ]]) }, hL2F,
        { daten, nachweis: [QUAD(g, [k], { luecken: ['a'] }), WTAB(t)] }); },
    () => { const d = zz(1, 3), x = zz(2, 5), A = x * (x + d), t = `x · (x + ${d})`;
      return zl(Z('Ein Beet ist x Meter breit.', `Es ist ${d} m länger als breit.`, `Das Beet ist ${A} m² groß.`, 'Lies die Breite in der Tabelle ab.'), x, [[x + d, SF], [A, TZ]], hL2F,
        { einheit: 'm', daten: wt(t, [1, 2, 3, 4, 5, 6], (y) => y * (y + d)), nachweis: [QUAD(`${t} = ${A}`, [x, -x - d], { welche: 'positiv' }), WTAB(t)] }); },
    () => { const n = zz(2, 6), k = kind(), t = 'x · (x + 1)';
      return zl(Z(`${k} denkt sich eine natürliche Zahl x.`, `${Er(k)} rechnet x · (x + 1).`, `Das Ergebnis ist ${n * (n + 1)}.`, 'Lies die Zahl in der Tabelle ab.'), n, [[n + 1, SF], [n * (n + 1), TZ]], hL2F,
        { daten: wt(t, [1, 2, 3, 4, 5, 6, 7], (y) => y * (y + 1)), nachweis: [QUAD(`${t} = ${n * (n + 1)}`, [n, -n - 1], { welche: 'positiv' }), WTAB(t)] }); },
  ]);
  const hL2G = H('G', 'Die Zahl unter der Wurzel entscheidet. Ist sie positiv, gibt es zwei Lösungen. Ist sie 0, gibt es genau eine Lösung. Ist sie negativ, gibt es keine Lösung.',
    ['x² − 6x + 9 = 0: Unter der Wurzel steht 9 − 9 = 0. Es gibt genau eine Lösung.', 'x² − 4x + 5 = 0: Unter der Wurzel steht 4 − 5 = −1. Es gibt keine Lösung.'],
    'Halbiere p und quadriere das Ergebnis. Ziehe dann q ab.');
  const zD = (art) => { const h = zz(1, 6) * wahl([1, -1]), D = art === 0 ? -zz(1, 6) : art === 1 ? 0 : zz(1, 5) ** 2, q = h * h - D; return q === 0 ? zD(art) : { h, D, p: -2 * h, q, g: nf(-2 * h, q) }; };
  S(L2, 'G', [
    () => { const { h, D, p, q, g } = zD(zz(0, 2));
      return luecken(Z('Rechne die Zahl unter der Wurzel aus.', g, `Ergänze: ${kn(h)}² − ${kn(q)} = {{a}}`), { a: lk(D, [[h * h + q, PQ], [p * p - q, PH]]) }, hL2G,
        { daten: { kopf: ['Gleichung', g], zeilen: [['p', n2t(p)], ['q', n2t(q)]] }, nachweis: [RG(`${kn(h)}² − ${kn(q)} = {{a}}`)] }); },
    () => { const art = zz(0, 2), { D, g } = zD(art);
      return anz(Z(`Die Gleichung heißt ${g}.`, `Unter der Wurzel steht ${n2t(D)}.`, 'Kreuze die Anzahl der Lösungen an.'), g, art, { 0: DA, 1: DA, 2: DA }, hL2G); },
    () => { const gl = [0, 1, 2].map((a) => zD(a).g);
      return new Set(gl).size < 3 ? null : zuordnen('Ordne jeder Gleichung die Anzahl ihrer Lösungen zu.', mische([[gl[0], 'Keine Lösung'], [gl[1], 'Genau eine Lösung'], [gl[2], 'Zwei Lösungen']]), hL2G, { nachweis: [PAARE('anzahl')] }); },
    () => { const d = zz(1, 5), x = zz(3, 8), A = x * (x + d), g = nf(d, -A);
      return zl(Z('Ein Beet ist x Meter breit.', `Es ist ${d} m länger als breit.`, `Das Beet ist ${A} m² groß.`, `Dazu gehört die Gleichung ${g}.`, 'Berechne die Breite.'), x, [[-x - d, SN], [x + d, SF]], hL2G,
        { einheit: 'm', bild: B.rechtecke({ b: 6, h: 4, oben: `x + ${d}`, links: 'x', innen: `${A} m²` }), nachweis: [QUAD(g, [x, -x - d], { welche: 'positiv' })] }); },
    () => { const d = zz(1, 4), n = zz(3, 9), P = n * (n + d), g = nf(d, -P);
      return luecken(Z(`Eine Zahl wird mit der um ${d} größeren Zahl malgenommen.`, `Das Ergebnis ist ${P}.`, `Dazu gehört die Gleichung ${g}.`, 'Ergänze: Die Zahl ist {{a}} oder {{b}}.'), { a: lk(n, [[n + d, SF]]), b: lk(-n - d, [[-n, PV]]) }, hL2G,
        { reihenfolgeEgal: ['a', 'b'], daten: { kopf: ['Gleichung', g], zeilen: [['Lösungsformel', FORMEL]] }, nachweis: [QUAD(g, [n, -n - d], { luecken: ['a', 'b'] })] }); },
    () => { const d = zz(2, 6), x = zz(3, 8), A = x * (x + d);
      return wahl1(Z('Ein Rechteck ist x Zentimeter breit.', `Es ist ${d} cm länger als breit.`, `Sein Flächeninhalt ist ${A} cm².`, 'Kreuze die passende Gleichung an.'), `x · (x + ${d}) = ${A}`, [[`x + (x + ${d}) = ${A}`, UF], [`x² + ${d} = ${A}`, 'verteilung-halb']], hL2G,
        { bild: B.rechtecke({ b: 6, h: 4, oben: `x + ${d}`, links: 'x', innen: `${A} cm²` }), nachweis: [beleg(`x · (x + ${d}) = ${A}`, [x, -x - d]), ...FREI('Fläche: Länge mal Breite')] }); },
  ]);
  const hL2M = H('M', 'Die Diskriminante D = ({p⁄2})² − q ist die Zahl unter der Wurzel der Lösungsformel. D > 0 heißt zwei Lösungen, D = 0 genau eine Lösung, D < 0 keine Lösung.',
    'Bringe die Gleichung in die Normalform und berechne zuerst die Diskriminante. Prüfe bei einer Textaufgabe am Ende, welche Lösung zur Frage passt.');
  S(L2, 'M', [
    () => { const p = wahl([1, 3, 5, 7, 9]) * wahl([1, -1]), q = zz(-6, 6), D = p * p / 4 - q, g = nf(p, q);
      return q === 0 ? null : zl(Z('Berechne die Diskriminante D = ({p⁄2})² − q.', g), n2t(D), [[p * p - q, PH], [p * p / 4 + q, PQ]], hL2M, { nachweis: [WERT(`((${n2t(p)}) : 2)² − (${n2t(q)})`)] }); },
    () => { const art = zz(0, 2), p = wahl([1, 3, 5, 7]) * wahl([1, -1]), q = art === 1 ? p * p / 4 : art === 0 ? Math.ceil(p * p / 4) + zz(0, 3) : Math.floor(p * p / 4) - zz(0, 5), g = nf(p, q);
      return q === 0 ? null : anz(Z('Bestimme die Anzahl der Lösungen mit der Diskriminante.', g), g, art, { 0: DA, 1: DA, 2: DA }, hL2M); },
    () => { const a = zz(1, 4), b = zz(2, 5), c = zz(1, 5), d = zz(2, 6);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`${nf(2 * a, a * a + b)} hat keine Lösung`, true], [`${nf(-2 * b, b * b)} hat zwei Lösungen`, false, DA], [`${nf(-c, -c - 1)} hat zwei Lösungen`, true],
        [`x² + ${d * d} = 0 hat genau eine Lösung`, false, QN], [`${nf(2 * d, d * d)} hat genau eine Lösung`, true], [`${nf(-2 * a, a * a - 1)} hat keine Lösung`, false, DA]]).slice(0, 4), hL2M); },
    () => { const d = zz(1, 6), x = zz(3, 9), A = x * (x + d);
      return zl(Z(`Im Heft: Ein Rechteck ist ${d} cm länger als breit. Sein Flächeninhalt beträgt ${A} cm².`, 'Stelle eine Gleichung für die Breite x auf und löse sie mit der Lösungsformel.', 'Gib die Breite hier ein.'), x, [[x + d, SF], [-x - d, SN]], hL2M,
        { einheit: 'cm', nachweis: [QUAD(`x · (x + ${d}) = ${A}`, [x, -x - d], { welche: 'positiv' })] }); },
    () => { const n = zz(8, 15), P = n * (n + 1);
      return luecken(Z(`Zwei aufeinanderfolgende ganze Zahlen haben das Produkt ${P}.`, 'Bestimme beide Möglichkeiten für die kleinere Zahl: {{a}} oder {{b}}'), { a: lk(n, [[n + 1, SF]]), b: lk(-n - 1, [[-n, SF]]) }, hL2M,
        { reihenfolgeEgal: ['a', 'b'], nachweis: [QUAD(`x · (x + 1) = ${P}`, [n, -n - 1], { luecken: ['a', 'b'] })] }); },
    () => { const u = zz(2, 5), g = `${5 * u} + ${5 * (u - 1)}t − 5t² = 0`;
      return zl(Z(`Ein Ball wird von einer ${5 * u} m hohen Burgmauer nach oben geworfen.`, `Für seine Höhe h in Metern nach t Sekunden gilt h = ${5 * u} + ${5 * (u - 1)}t − 5t².`, 'Berechne, nach wie vielen Sekunden der Ball am Boden aufkommt.'), u, [[-1, SN], [u - 1, SS]], hL2M,
        { einheit: 's', nachweis: [QUAD(g, [u, -1], { variable: 't', welche: 'positiv' })] }); },
  ]);
  const hL2E = H('E', 'Die Diskriminante D = ({p⁄2})² − q entscheidet über die Anzahl der Lösungen: D > 0 zwei, D = 0 genau eine, D < 0 keine. Bei einem Parameter setzt du D passend an. Bei Textaufgaben stellst du die Gleichung auf, bringst sie in die Normalform und prüfst, welche Lösung zur Situation passt.');
  S(L2, 'E', [
    () => { const h = zz(2, 12);
      return zl(Z(`Die Gleichung x² − ${2 * h}x + q = 0 hat genau eine Lösung.`, 'Bestimme q.'), h * h, [[2 * h, EF], [4 * h * h, PH], [h, EF]], hL2E, { nachweis: [beleg(nf(-2 * h, h * h), [h])] }); },
    () => { const h = zz(1, 6);
      return wahl1(`Bestimme alle Zahlen q, für die x² + ${2 * h}x + q = 0 zwei Lösungen hat.`, `q < ${h * h}`, [[`q > ${h * h}`, DA], [`q = ${h * h}`, DA], [`q < ${4 * h * h}`, PH], [`q < −${h * h}`, PQ]], hL2E,
        { nachweis: FREI(`D = ${h * h} − q > 0 genau für q < ${h * h}`) }); },
    () => { const [u, v] = wahl([[15, 8], [12, 5], [9, 4], [20, 7], [16, 9], [14, 11]]);
      return zl(Z(`Im Heft: Ein rechteckiges Grundstück hat den Umfang ${2 * (u + v)} m und den Flächeninhalt ${u * v} m².`, 'Stelle eine Gleichung auf und berechne beide Seitenlängen.', 'Gib die längere Seite hier ein.'), u, [[v, SF], [u + v, SS]], hL2E,
        { einheit: 'm', nachweis: [QUAD(`x · (${u + v} − x) = ${u * v}`, [u, v], { welche: 'gross' })] }); },
    () => { const [a, b, x] = wahl([[20, 30, 5], [10, 20, 5], [16, 26, 2], [12, 22, 4], [30, 40, 5], [14, 24, 3]]), A = (a + 2 * x) * (b + 2 * x);
      return zl(Z(`Ein Bild ist ${a} cm breit und ${b} cm hoch.`, 'Es bekommt einen Rahmen, der überall gleich breit ist.', `Mit Rahmen bedeckt es ${A} cm².`, 'Berechne die Breite des Rahmens.'), x, [[2 * x, SF]], hL2E,
        { einheit: 'cm', nachweis: [QUAD(`(${a} + 2x) · (${b} + 2x) = ${A}`, [x, -(a + b) / 2 - x], { welche: 'positiv' })] }); },
    () => { const h = zz(2, 6), e = zz(1, 4), q = h * h + e, g = nf(2 * h, q);
      return wahl1(Z(`Die Gleichung ${g} hat keine Lösung.`, 'Kreuze die richtige Begründung an.'), `Die Diskriminante ist ${h * h} − ${q} = ${n2t(-e)}, also negativ.`,
        [[`Die Diskriminante ist ${h * h} + ${q} = ${h * h + q}, also positiv.`, PQ], ['In der Gleichung stehen nur Pluszeichen.', DA], [`Die Diskriminante ist ${4 * h * h} − ${q} = ${4 * h * h - q}, also positiv.`, PH]], hL2E,
        { nachweis: [beleg(g, []), ...FREI('Begründung mit der Diskriminante')] }); },
    () => { const d = zz(1, 5), x = zz(2, 8), s = x * x + (x + d) ** 2;
      return zl(Z(`Von zwei natürlichen Zahlen ist die eine um ${d} größer als die andere.`, `Die Summe ihrer Quadrate ist ${s}.`, 'Bestimme die kleinere Zahl.'), x, [[x + d, SF], [-x - d, SN]], hL2E,
        { nachweis: [QUAD(`x² + (x + ${d})² = ${s}`, [x, -x - d], { welche: 'positiv' })] }); },
  ]);

  // ================= V1: Satz von Vieta =================
  const hV1F = H('F', 'Die Summe ist das Ergebnis der Plusaufgabe. Das Produkt ist das Ergebnis der Malaufgabe.',
    ['Die Zahlen 2 und 5 haben die Summe 2 + 5 = 7 und das Produkt 2 · 5 = 10.', 'Die Zahlen 3 und 6 haben die Summe 3 + 6 = 9 und das Produkt 3 · 6 = 18.'],
    'Schau in die Tabelle. Suche das Zahlenpaar, bei dem Summe und Produkt beide passen.');
  const zP = () => { const P = wahl([12, 18, 20, 24, 30]), l = mische(paare(P)).slice(0, 3).sort((x, y) => x[0] - y[0]); return { P, l, daten: paarTab(l) }; };
  S(V1, 'F', [
    () => { const { P, l, daten } = zP(), [a, b] = wahl(l);
      return wahl1(Z(`Zwei Zahlen haben die Summe ${a + b} und das Produkt ${P}.`, 'Kreuze das Zahlenpaar an.'), `${a} und ${b}`, l.filter((x) => x[0] !== a).map(([c, d]) => [`${c} und ${d}`, TZ]), hV1F,
        { daten, nachweis: [RG(`${a} + ${b} = ${a + b}`, `${a} · ${b} = ${P}`)] }); },
    () => { const [a, b, c, d] = mische([2, 3, 4, 5, 6, 7]).slice(0, 4);
      return tabelle('Ergänze die Tabelle.', ['Zahlenpaar', `${a} und ${b}`, `${c} und ${d}`], [['Summe', L('a'), L('b')], ['Produkt', L('c'), L('d')]],
        { a: lk(a + b, [[a * b, VW]]), b: lk(c + d, [[c * d, VW]]), c: lk(a * b, [[a + b, VW]]), d: lk(c * d, [[c + d, VW]]) }, hV1F,
        { nachweis: [RG(`${a} + ${b} = {{a}}`, `${c} + ${d} = {{b}}`, `${a} · ${b} = {{c}}`, `${c} · ${d} = {{d}}`)] }); },
    () => { const u = zz(1, 5), v = zz(u + 1, 8), g = nf(-(u + v), u * v);
      return luecken(Z(`Die Gleichung ${g} hat die Lösungen ${u} und ${v}.`, `Ergänze die Summe: ${u} + ${v} = {{a}}`, `Ergänze das Produkt: ${u} · ${v} = {{b}}`), { a: lk(u + v, [[u * v, VW]]), b: lk(u * v, [[u + v, VW]]) }, hV1F,
        { daten: { kopf: ['Gleichung', g], zeilen: [['Lösungen', `${u} und ${v}`]] }, nachweis: [VIETA(g, 'a', 'b')] }); },
    () => { const { P, l, daten } = zP(), [a, b] = wahl(l);
      return luecken(Z(`Zwei Zahlen haben die Summe ${a + b} und das Produkt ${P}.`, 'Lies die Zahlen in der Tabelle ab.', 'Die Zahlen sind {{a}} und {{b}}.'), { a: lk(a), b: lk(b) }, hV1F,
        { reihenfolgeEgal: ['a', 'b'], daten, nachweis: [RG(`{{a}} + {{b}} = ${a + b}`, `{{a}} · {{b}} = ${P}`)] }); },
    () => { const s = zz(8, 12), [a, b, c] = mische([1, 2, 3, 4, 5]).slice(0, 3).sort((x, y) => x - y);
      return tabelle(Z(`Zwei Zahlen haben die Summe ${s}.`, 'Ergänze die Tabelle.'), ['Erste Zahl', a, b, c], [['Zweite Zahl', L('a'), L('b'), L('c')], ['Summe', s, s, s], ['Produkt', a * (s - a), b * (s - b), c * (s - c)]],
        { a: lk(s - a, [[a * (s - a) - a, VW]]), b: lk(s - b), c: lk(s - c) }, hV1F, { nachweis: [RG(`${a} + {{a}} = ${s}`, `${b} + {{b}} = ${s}`, `${c} + {{c}} = ${s}`, `${a} · {{a}} = ${a * (s - a)}`)] }); },
    () => { const { P, l, daten } = zP(), [a, b] = wahl(l), g = nf(-(a + b), P);
      return lw(Z(`Die Gleichung heißt ${g}.`, `Ihre Lösungen haben die Summe ${a + b} und das Produkt ${P}.`, 'Kreuze die Lösungen an.'), g, [b, a], l.filter((x) => x[0] !== a).map((x) => [[x[1], x[0]], TZ]), hV1F, { daten }); },
  ]);
  const hV1G = H('G', 'Nach dem Satz von Vieta gilt für x² + px + q = 0: Die Summe der Lösungen ist −p. Das Produkt der Lösungen ist q.',
    ['x² − 5x + 6 = 0: Die Summe ist 5, das Produkt ist 6. Die Lösungen sind 2 und 3.', 'x² + 4x + 3 = 0: Die Summe ist −4, das Produkt ist 3. Die Lösungen sind −1 und −3.'],
    'Suche zuerst alle Zahlenpaare mit dem Produkt q. Prüfe dann, welches Paar die Summe −p hat.');
  const vz = (P) => paare(P).filter(([a]) => a !== 1 || paare(P).length < 3).flatMap(([a, b]) => [[a, -b], [-a, b]]);
  S(V1, 'G', [
    () => { const u = zz(2, 9), v = -zz(1, 8), g = nf(-(u + v), u * v);
      return u === -v ? null : luecken(Z(`Die Gleichung ${g} hat die Lösungen ${u} und ${n2t(v)}.`, 'Prüfe mit dem Satz von Vieta.', `Summe: ${u} + (${n2t(v)}) = {{a}}`, `Produkt: ${u} · (${n2t(v)}) = {{b}}`), { a: lk(u + v, [[u - v, VZ]]), b: lk(u * v, [[-u * v, VZ]]) }, hV1G,
        { nachweis: [VIETA(g, 'a', 'b'), RG(`${u} + (${n2t(v)}) = {{a}}`, `${u} · (${n2t(v)}) = {{b}}`)] }); },
    () => { const P = wahl([12, 18, 20, 24, 30]), l = paare(P), [a, b] = wahl(l), g = nf(-(a + b), P);
      return ls(Z('Bestimme die Lösungen mit dem Satz von Vieta.', g), g, [b, a], [[[-a, -b], VV]], hV1G, { daten: paarTab(l.slice(0, 4)) }); },
    () => { const u = zz(-8, 8), v = zz(-8, 8), p = -(u + v), q = u * v, g = nf(p, q);
      return p === 0 || q === 0 || p === q ? null : luecken(Z(`Für die Lösungen von ${g} gilt der Satz von Vieta.`, 'Ergänze: x₁ + x₂ = {{a}}', 'Ergänze: x₁ · x₂ = {{b}}'), { a: lk(-p, [[p, VV], [q, VW]]), b: lk(q, [[-q, VZ], [p, VW]]) }, hV1G, { nachweis: [VIETA(g, 'a', 'b')] }); },
    () => { const a = zz(1, 5), b = zz(a + 1, 9), k = kind(), g = nf(-(a + b), a * b);
      return urt(Z(`${k} löst die Gleichung ${g}.`, `${Er(k)} nennt die Lösungen −${a} und −${b}.`, 'Beurteile die Lösung mit dem Satz von Vieta.'), g, [-a, -b], [a, b], VV, [[[1, a * b], VW], [[a], QV]].filter(([w]) => !(a === 1 && w.length === 2)), hV1G,
        { daten: { kopf: ['Zahlenpaar', 'Summe', 'Produkt'], zeilen: [[`−${a} und −${b}`, n2t(-a - b), a * b], [`${a} und ${b}`, a + b, a * b]] } }); },
    () => { const P = wahl([6, 10, 14, 15, 21]), l = vz(P), [a, b] = wahl(l), g = nf(-(a + b), -P);
      return ls(Z('Bestimme die Lösungen mit dem Satz von Vieta.', g), g, [a, b], [[[-a, -b], VV]], hV1G, { daten: paarTab(l) }); },
    () => { const a = zz(1, 4), b = zz(a + 1, 7);
      return zuordnen('Ordne jeder Gleichung ihre Lösungen zu.', mische([[nf(-(a + b), a * b), `${a} und ${b}`], [nf(a + b, a * b), `−${a} und −${b}`], [nf(a - b, -a * b), `−${a} und ${b}`]]), hV1G, { nachweis: [PAARE('loesungen')] }); },
  ]);
  const hV1M = H('M', 'Für x² + px + q = 0 gilt x₁ + x₂ = −p und x₁ · x₂ = q. Aus den Lösungen 3 und 5 werden die Linearfaktoren (x − 3) · (x − 5) = 0, ausmultipliziert x² − 8x + 15 = 0.',
    'Berechne die Summe und das Produkt der Lösungen. Die Summe steht mit umgekehrtem Vorzeichen vor x, das Produkt steht ohne x.');
  S(V1, 'M', [
    () => { const a = zz(1, 6), b = zz(a + 1, 9);
      return luecken(Z(`Stelle die Gleichung mit den Lösungen −${a} und −${b} auf.`, 'x² + {{p}}x + {{q}} = 0'), { p: lk(a + b, [[a * b, VW]]), q: lk(a * b, [[a + b, VW]]) }, hV1M, { nachweis: [RG(`(x + ${a}) · (x + ${b}) = x² + {{p}}x + {{q}}`)] }); },
    () => { const a = zz(1, 6), b = zz(1, 8), liste = [[`${kx(-a)} · ${kx(b)} = 0 hat die Lösungen ${a} und −${b}`, true], [`${kx(a)} · ${kx(-b)} = 0 hat die Lösungen ${a} und −${b}`, false, QZ],
        [`${nf(b - a, -a * b)} hat die Lösungen ${a} und −${b}`, true], [`${nf(a - b, -a * b)} hat die Lösungen ${a} und −${b}`, false, VV]];
      return a === b ? null : aussagen(AUFTRAG_AUSSAGEN(liste), liste, hV1M); },
    () => { const u = zz(2, 6), v = wahl([0.5, 1.5, 2.5, 0.2, 0.4]), g = nf(-(u + v), u * v);
      return luecken(Z(`Die Gleichung ${g} hat die Lösung ${u}.`, 'Bestimme die zweite Lösung mit dem Satz von Vieta.', 'x₂ = {{a}}'), { a: lk(n2t(v), [[n2t(u + v), VW], [n2t(u * v), SS]]) }, hV1M,
        { nachweis: [RG(`${u} · {{a}} = ${n2t(u * v)}`, `${u} + {{a}} = ${n2t(u + v)}`), beleg(g, [u, n2t(v)])] }); },
    () => { const a = zz(1, 6), b = zz(a + 1, 9);
      return luecken(Z(`Stelle die Gleichung mit den Lösungen ${a} und ${b} auf.`, 'x² − {{p}}x + {{q}} = 0'), { p: lk(a + b, [[a * b, VW]]), q: lk(a * b, [[a + b, VW], [-a * b, VZ]]) }, hV1M, { nachweis: [RG(`(x − ${a}) · (x − ${b}) = x² − {{p}}x + {{q}}`)] }); },
    () => { const a = zz(1, 5), b = zz(a + 1, 8), k = zz(2, 5), g = `${q2(k, -k * (a + b), k * a * b)} = 0`;
      return ls(Z('Bringe die Gleichung in die Normalform.', 'Bestimme dann die Lösungen mit dem Satz von Vieta.', g), g, [b, a], [[[-a, -b], VV]], hV1M); },
    () => { const r = zz(1, 5), s = zz(r + 1, 9);
      return luecken(Z('Multipliziere die Linearfaktoren aus.', `(x − ${r}) · (x + ${s}) = x² + {{a}}x − {{b}}`), { a: lk(s - r, [[s + r, VZ], [r * s, VW]]), b: lk(r * s, [[s - r, VW], [s + r, VW]]) }, hV1M, { nachweis: [RG(`(x − ${r}) · (x + ${s}) = x² + {{a}}x − {{b}}`)] }); },
  ]);
  const hV1E = H('E', 'Für x² + px + q = 0 gilt x₁ + x₂ = −p und x₁ · x₂ = q. Damit findest du eine zweite Lösung, einen Parameter oder Terme wie x₁² + x₂² = (x₁ + x₂)² − 2 · x₁ · x₂, ohne die Gleichung zu lösen. Bringe die Gleichung vorher in die Normalform.');
  S(V1, 'E', [
    () => { const u = zz(2, 6), v = zz(1, 9);
      return u === v ? null : luecken(Z(`Die Gleichung x² + px + ${u * v} = 0 hat die Lösung ${u}.`, 'Bestimme die zweite Lösung und p mit dem Satz von Vieta.', 'x₂ = {{a}}', 'p = {{p}}'), { a: lk(v, [[u * v - u, VW]]), p: lk(-(u + v), [[u + v, VV]]) }, hV1E,
        { nachweis: [RG(`${u} · {{a}} = ${u * v}`, `−(${u} + {{a}}) = {{p}}`), beleg(nf(-(u + v), u * v), [u, v])] }); },
    () => { const h = zz(3, 9), d = zz(1, h - 1);
      return zl(Z(`Die Lösungen von x² − ${2 * h}x + q = 0 unterscheiden sich um ${2 * d}.`, 'Bestimme q.'), h * h - d * d, [[h * h, SS], [(h + d) * (h + d), SS]], hV1E, { nachweis: [beleg(nf(-2 * h, h * h - d * d), [h + d, h - d])] }); },
    () => { const m = zz(2, 6), r = wahl([2, 3]);
      return luecken(Z(`Eine Gleichung hat die Lösungen ${m} + √${r} und ${m} − √${r}.`, 'Stelle die Gleichung auf.', 'x² − {{p}}x + {{q}} = 0'), { p: lk(2 * m, [[m, SS]]), q: lk(m * m - r, [[m * m + r, VZ], [m * m - r * r, 'wurzel-quadriert']]) }, hV1E,
        { nachweis: [RG(`(${m} + √${r}) + (${m} − √${r}) = {{p}}`, `(${m} + √${r}) · (${m} − √${r}) = {{q}}`)] }); },
    () => { const s = zz(4, 9), P = zz(1, Math.floor(s * s / 4) - 1), g = nf(-s, P);
      return zl(Z(`Die Zahlen x₁ und x₂ sind die Lösungen von ${g}.`, 'Berechne x₁² + x₂² mit dem Satz von Vieta.'), s * s - 2 * P, [[s * s, BM], [s * s + 2 * P, VZ], [s * s - P, SS]], hV1E, { nachweis: [WERT(`${s}² − 2 · ${P}`)] }); },
    () => { const a = zz(1, 5), b = zz(a + 1, 8), k = zz(2, 4);
      return aussagen('Kreuze alle richtigen Aussagen an.', mische([[`${nf(-(a + b), a * b)} hat die Lösungen ${a} und ${b}`, true], [`${nf(a + b, a * b)} hat die Lösungen ${a} und ${b}`, false, VV], [`${nf(-a * b, a + b)} hat die Lösungen ${a} und ${b}`, false, VW],
        [`${kx(-a)} · ${kx(-b)} = 0 hat die Lösungen ${a} und ${b}`, true], [`${q2(k, -k * (a + b), k * a * b)} = 0 hat die Lösungen ${a} und ${b}`, true]]), hV1E); },
    () => { const n = zz(10, 15), v = wahl([1, -1]), g = nf(v, -n * (n + 1));
      return ls(Z('Bestimme die Lösungen mit dem Satz von Vieta.', g), g, v === 1 ? [n, -n - 1] : [n + 1, -n], [[v === 1 ? [-n, n + 1] : [-n - 1, n], VV]], hV1E); },
  ]);
}
