// Aufgaben zu 7.7.2 „Absoluter und relativer Vergleich“ (Lernziele V1, V2) nach ADR 0015 und ADR 0065.
// V1: absolute und relative Vergleiche unterscheiden. V2: Anteile berechnen und vergleichen.
// F: Tabelle mit zwei Zeilen, „Anzahl“ und „Anteil“, glatte Prozentsätze. G: die Wörter „absolut“ und „relativ“, Vielfache von 5 %.
// M: Prozentsätze mit einer Nachkommastelle, Preise, Texte ohne Tabelle. E: gerundete Anteile, Prozentpunkte, irreführende Aussagen.

import { wahl, mische, suche, Z, opt, auswahl, kind, sechs, H, FREI, E, lo, fl, zahl, luecken, URTEIL, S, ordnen, pt, PZ, RUND, rund1, MAX } from './7-7-prozent.mjs';

const V1 = '7.7.2-V1', V2 = '7.7.2-V2', RV = 'relativ-absolut-verwechselt';
// kopf: Spalten der Tabelle. vor: Wort vor dem Namen. e: Einheit der Anzahl. sAbs, sRel: Aussagen. lage: Einleitung.
const KV = {
  rad: { kopf: ['Klasse', 'Kinder', 'mit Rad'], vor: 'Klasse ', namen: ['7a', '7b', '7c'], e: 'Kinder', lage: (w) => `${w} Klassen zählen die Kinder mit Rad.`, sAbs: (x, d) => `In ${x} kommen ${d} Kinder mehr mit dem Rad.`, sRel: (x) => `In ${x} kommt ein größerer Anteil mit dem Rad.`, zeile: (x, G, W) => `In ${x} kommen ${W} von ${G} Kindern mit dem Rad.` },
  pfeile: { kopf: ['Knappe', 'Schüsse', 'Treffer'], vor: '', namen: ['Kuno', 'Veit', 'Arno'], e: 'Treffer', lage: (w) => `${w} Knappen schießen auf die Scheibe.`, sAbs: (x, d) => `${x} hat ${d} Treffer mehr.`, sRel: (x) => `${x} trifft mit einem größeren Anteil der Schüsse.`, zeile: (x, G, W) => `${x} trifft mit ${W} von ${G} Schüssen.` },
  korb: { kopf: ['Team', 'Würfe', 'Körbe'], vor: 'Team ', namen: ['Rot', 'Blau', 'Grün'], e: 'Körbe', lage: (w) => `${w} Teams werfen auf den Korb.`, sAbs: (x, d) => `${x} hat ${d} Körbe mehr.`, sRel: (x) => `${x} trifft bei einem größeren Anteil der Würfe.`, zeile: (x, G, W) => `${x} trifft bei ${W} von ${G} Würfen.` },
  quiz: { kopf: ['Kind', 'Fragen', 'richtig'], vor: '', namen: ['Mia', 'Jan', 'Ole'], e: 'Fragen', lage: (w) => `${w} Kinder lösen ein Quiz.`, sAbs: (x, d) => `${x} hat ${d} Fragen mehr richtig.`, sRel: (x) => `${x} hat einen größeren Anteil richtig.`, zeile: (x, G, W) => `${x} löst ${W} von ${G} Fragen richtig.` },
};
const GS = { F: [10, 20, 50, 100, 40], G: [20, 25, 40, 50, 60, 80, 200], M: [16, 24, 32, 40, 48, 64, 75, 80, 120, 125, 160], E: [30, 45, 60, 90, 70, 35, 120, 150] };
const okP = { F: (p) => p % 10 === 0 || p === 25 || p === 75, G: (p) => p % 5 === 0, M: (p) => Number.isInteger(p * 10) && p % 10 !== 0, E: (p) => !Number.isInteger(p * 10) };
const zeile = (n) => suche(() => { const G = wahl(GS[n]), W = 2 + wahlZahl(G); return { G, W, p: (W * 100) / G }; }, (z) => z.W > 1 && z.W < z.G && okP[n](z.p) && z.p >= 10 && z.p <= 95);
function wahlZahl(G) { return wahl(Array.from({ length: G - 3 }, (_, i) => i)); }
// art: 'kreuz' (mehr, aber kleinerer Anteil), 'gleichW' (gleiche Anzahl), 'gleichP' (gleicher Anteil), 'frei' (verschiedene Anteile).
const paar = (n, art) => suche(() => [zeile(n), zeile(n)], ([a, b]) => a.G !== b.G && (art === 'kreuz' ? a.W > b.W + 1 && a.p < b.p : art === 'gleichW' ? a.W === b.W : art === 'gleichP' ? a.p === b.p : a.p !== b.p && a.W !== b.W) && (n !== 'E' || rund1(a.p) !== rund1(b.p)));
const drei = (n) => suche(() => [zeile(n), zeile(n), zeile(n)], (r) => new Set(r.map((x) => (n === 'E' ? rund1(x.p) : x.p))).size === 3 && new Set(r.map((x) => x.G)).size >= 2 && [...r].sort((a, b) => a.W - b.W).map((x) => x.p).join() !== [...r].sort((a, b) => a.p - b.p).map((x) => x.p).join());
const lage = (reihen) => { const c = { ...KV[wahl(Object.keys(KV))] }, namen = mische(c.namen).slice(0, reihen.length).sort(), voll = namen.map((x) => c.vor + x);
  return { c, namen, voll, daten: { kopf: c.kopf, zeilen: reihen.map((r, i) => [namen[i], String(r.G), String(r.W)]) }, satz: reihen.map((r, i) => c.zeile(voll[i], r.G, r.W)).join(' ') }; };
const eq = (r) => `${r.W} : ${r.G} · 100 = ${pt(r.p)}`;
const nwP = (n, r) => (n === 'E' && !Number.isInteger(r.p * 10) ? RUND(`${r.W} : ${r.G} · 100`, 1, rund1(r.p), { still: true }) : eq(r));
const pz = (n, r) => `${n === 'E' ? rund1(r.p) : pt(r.p)} %`;
const hAnteil = (n) => H(n, 'Der Anteil ist der Teil geteilt durch das Ganze.', '3 von 12 sind ein Viertel, also 25 %.', 'Teile die kleine Zahl durch die große Zahl. Rechne dann mal 100.');
const hWas = (n) => H(n, n === 'F' ? 'Anzahlen vergleichst du mit Plus und Minus. Anteile vergleichst du in Prozent.' : 'Absolut vergleichst du Anzahlen. Relativ vergleichst du Anteile.', '„3 Tore mehr“ vergleicht Anzahlen.', 'Suche in der Aussage nach einer Anzahl oder nach dem Wort Anteil.');

export function vergleich7() {
  // ---------- Bausteine ----------
  const absMehr = (n) => () => { const r = paar(n, 'frei'), L = lage(r), i = r[0].W > r[1].W ? 0 : 1;
    return auswahl(Z(L.c.lage('Zwei'), `Vergleiche die Zahlen in der Spalte „${L.c.kopf[2]}“.`, 'Kreuze die Zeile mit der größeren Zahl an.'), [opt(L.voll[i], true), opt(L.voll[1 - i], false), opt('Beide Zahlen sind gleich.', false)],
      H(n, 'Hier zählt nur die Anzahl.', '12 ist mehr als 9.', `Lies die Spalte „${L.c.kopf[2]}“.`), { daten: L.daten, nachweis: [`${r[i].W} − ${r[1 - i].W} = ${r[i].W - r[1 - i].W}`, MAX({ [L.voll[0]]: String(r[0].W), [L.voll[1]]: String(r[1].W) })] }); };
  const klass = (n, rel, mitTab = true) => () => { const r = paar(n, 'kreuz'), L = lage(r), kn = kind(), aussage = rel ? L.c.sRel(L.voll[1]) : L.c.sAbs(L.voll[0], r[0].W - r[1].W);
    const o = n === 'F' ? ['Das ist ein Vergleich der Anzahlen.', 'Das ist ein Vergleich der Anteile.', 'Das ist kein Vergleich.'] : ['Das ist ein absoluter Vergleich.', 'Das ist ein relativer Vergleich.', 'Das ist kein Vergleich.'];
    return auswahl(Z(mitTab ? L.c.lage('Zwei') : L.satz, `${kn} sagt: „${aussage}“`, 'Kreuze an.'), o.map((x, j) => opt(x, j === (rel ? 1 : 0), j === (rel ? 0 : 1) ? RV : undefined)), hWas(n),
      { ...(mitTab ? { daten: L.daten } : {}), nachweis: [`${r[0].W} − ${r[1].W} = ${r[0].W - r[1].W}`, eq(r[0]), eq(r[1]), FREI(rel ? 'Die Aussage vergleicht Anteile.' : 'Die Aussage vergleicht Anzahlen.')] }); };
  const anteilZahl = (n, mitTab = true) => () => { const r = [zeile(n), zeile(n)], L = lage(r), i = wahl([0, 1]), x = r[i];
    return zahl(Z(mitTab ? L.c.lage('Zwei') : L.c.zeile(L.voll[i], x.G, x.W), n === 'E' ? 'Berechne den Anteil in Prozent. Runde auf eine Stelle nach dem Komma.' : mitTab ? `Berechne den Anteil für ${L.voll[i]} in Prozent.` : 'Berechne den Anteil in Prozent.'), Math.round(Number(String(n === 'E' ? rund1(x.p) : x.p).replace(',', '.')) * 1000), '%',
      [[E(x.W), RV], [E(x.G - x.W), RV], [Math.round((x.G * 100000) / x.W), 'grundwert-prozentwert-vertauscht'], [Math.round(x.p * 100), 'prozent-dezimal-stelle']], hAnteil(n), { ...(mitTab ? { daten: L.daten } : {}), nachweis: [n === 'E' ? RUND(`${x.W} : ${x.G} · 100`, 1, rund1(x.p)) : eq(x)] }); };
  const beide = (n, mitTab = true, mitAbs = false) => () => { const r = paar(n, mitAbs ? 'kreuz' : 'frei'), L = lage(r), d = Math.abs(r[0].W - r[1].W);
    const zeilen = [...(mitAbs ? [`${n === 'F' ? 'Unterschied der Anzahlen' : 'Unterschied absolut'}: {{d}} ${L.c.e}`] : []), `Anteil ${L.voll[0]}: {{a}} %`, `Anteil ${L.voll[1]}: {{b}} %`];
    const lu = (x) => [lo(Math.round(Number(pz(n, x).replace(' %', '').replace(',', '.')) * 1000)), fl(Math.round(x.p * 1000), [[E(x.W), RV], [E(x.G - x.W), RV]])];
    return luecken(Z(mitTab ? L.c.lage('Zwei') : L.satz, n === 'E' ? 'Berechne die Anteile. Runde auf eine Stelle nach dem Komma.' : mitAbs ? (n === 'F' ? 'Vergleiche die Anzahlen und die Anteile.' : 'Vergleiche absolut und relativ.') : 'Berechne beide Anteile.', ...zeilen),
      { ...(mitAbs ? { d: [lo(E(d)), fl(E(d), [[E(Math.abs(r[0].G - r[1].G)), 'sach-falsche-rechnung']])] } : {}), a: lu(r[0]), b: lu(r[1]) }, hAnteil(n),
      { ...(mitTab ? { daten: L.daten } : {}), nachweis: [...(mitAbs ? [`${Math.max(r[0].W, r[1].W)} − ${Math.min(r[0].W, r[1].W)} = ${d}`] : []), ...(n === 'E' ? [RUND(`${r[0].W} : ${r[0].G} · 100`, 1, rund1(r[0].p), { luecke: 'a' }), RUND(`${r[1].W} : ${r[1].G} · 100`, 1, rund1(r[1].p), { luecke: 'b' })] : [eq(r[0]), eq(r[1])])] }); };
  const relMehr = (n, art, mitTab = true) => () => { const r = paar(n, art), L = lage(r), i = r[0].p > r[1].p ? 0 : 1;
    return auswahl(Z(mitTab ? L.c.lage('Zwei') : L.satz, n === 'F' || n === 'G' ? 'Vergleiche die Anteile.' : 'Vergleiche relativ.', n === 'F' || n === 'G' ? 'Kreuze die Zeile mit dem größeren Anteil an.' : 'Entscheide, wo der Anteil größer ist.'),
      n === 'F' || n === 'G' ? [opt(L.voll[i], true), opt(L.voll[1 - i], false, RV), opt('Beide Anteile sind gleich.', false, art === 'gleichW' ? RV : undefined)] : [opt(`${L.voll[i]} mit ${pz(n, r[i])}`, true), opt(`${L.voll[1 - i]} mit ${pz(n, r[i])}`, false, RV), opt(`${L.voll[i]} mit ${pz(n, r[1 - i])}`, false), opt('Beide Anteile sind gleich.', false)],
      hAnteil(n), { ...(mitTab ? { daten: L.daten } : {}), nachweis: [nwP(n, r[0]), nwP(n, r[1]), MAX({ [L.voll[0]]: pz(n, r[0]), [L.voll[1]]: pz(n, r[1]) })] }); };
  const reihe = (n, mitTab = true) => () => { const r = drei(n), L = lage(r), sort = r.map((x, i) => [x.p, L.voll[i]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return ordnen(Z(mitTab ? L.c.lage('Drei') : L.satz, 'Ordne nach dem Anteil.', 'Beginne mit dem kleinsten Anteil.'), sort, hAnteil(n),
      { ...(mitTab ? { daten: L.daten } : {}), links: 'kleinster Anteil', rechts: 'größter Anteil', nachweis: [...r.map((x) => nwP(n, x)), { art: 'ordnung', werte: Object.fromEntries(r.map((x, i) => [L.voll[i], pz(n, x)])) }] }); };
  // Aussagen beurteilen.
  const gleicheAnzahl = (n) => () => { const r = paar(n, 'gleichW'), L = lage(r), kn = kind(), i = r[0].p > r[1].p ? 0 : 1;
    return auswahl(Z(L.c.lage('Zwei'), `${kn} sagt: „Beide Anteile sind gleich.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Bei ${L.voll[i]} ist der Anteil größer: ${PZ(r[i].p)} statt ${PZ(r[1 - i].p)}.`, true), opt(`Stimmt. Es sind beide Male ${r[0].W} ${L.c.e}.`, false, RV), opt(`Falsch. Bei ${L.voll[1 - i]} ist der Anteil größer.`, false)],
      hAnteil(n), { daten: L.daten, nachweis: [eq(r[0]), eq(r[1]), URTEIL(false)] }); };
  const gleicherAnteil = (n) => () => { const r = paar(n, 'gleichP'), L = lage(r), kn = kind(), i = r[0].W > r[1].W ? 0 : 1;
    return auswahl(Z(L.c.lage('Zwei'), `${kn} sagt: „Bei ${L.voll[i]} ist der Anteil größer.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Beide Anteile sind ${PZ(r[0].p)}.`, true), opt(`Stimmt. ${r[i].W} ist mehr als ${r[1 - i].W}.`, false, RV), opt(`Falsch. Bei ${L.voll[1 - i]} ist der Anteil größer.`, false)],
      hAnteil(n), { daten: L.daten, nachweis: [eq(r[0]), eq(r[1]), URTEIL(false)] }); };
  const kreuzUrteil = (n) => () => { const r = paar(n, 'kreuz'), L = lage(r), kn = kind();
    return auswahl(Z(L.c.lage('Zwei'), `${kn} sagt: „Bei ${L.voll[0]} ist der Anteil größer.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Der Anteil ist bei ${L.voll[1]} größer: ${PZ(r[1].p)} statt ${PZ(r[0].p)}.`, true), opt(`Stimmt. ${r[0].W} ist mehr als ${r[1].W}.`, false, RV), opt('Falsch. Beide Anteile sind gleich.', false)],
      hAnteil(n), { daten: L.daten, nachweis: [eq(r[0]), eq(r[1]), URTEIL(false)] }); };
  const schlagzeile = (n) => () => { const r = paar(n, 'kreuz'), L = lage(r);
    return auswahl(Z(L.satz, `Eine Zeitung schreibt: „${L.voll[0]} liegt vorn: ${r[0].W} statt ${r[1].W} ${L.c.e}.“`, 'Beurteile die Aussage.'),
      [opt(`Irreführend. Absolut liegt ${L.voll[0]} vorn, relativ aber ${L.voll[1]}: ${pz(n, r[1])} statt ${pz(n, r[0])}.`, true), opt(`Stimmt. Mehr ${L.c.e} bedeuten immer den größeren Anteil.`, false, RV), opt(`Stimmt. ${L.voll[0]} liegt absolut und relativ vorn.`, false, RV), opt(`Falsch. ${L.voll[1]} liegt auch absolut vorn.`, false)],
      H(n, 'Vergleiche erst die Anzahlen, dann die Anteile.', 'Berechne für beide den Anteil in Prozent. Prüfe, ob die Zeitung beide Vergleiche nennt.'), { nachweis: [nwP(n, r[0]), nwP(n, r[1]), URTEIL(false)] }); };
  // Preise: gleicher oder größerer Nachlass in Euro, aber anderer Anteil.
  const WAREN = [['Ein Helm', 'Der Helm'], ['Ein Fahrradschloss', 'Das Schloss'], ['Eine Jacke', 'Die Jacke'], ['Ein Rucksack', 'Der Rucksack'], ['Ein Ball', 'Der Ball']];
  const preise = (n) => suche(() => { const [G1, G2] = mische([20, 25, 40, 50, 60, 80, 120, 125, 150, 200]).slice(0, 2), p1 = wahl([10, 15, 20, 25, 30, 40]), p2 = wahl([10, 12, 15, 20, 24, 25, 30, 40, 50]); return [{ G: G1, p: p1, W: (G1 * p1) / 100 }, { G: G2, p: p2, W: (G2 * p2) / 100 }]; }, ([a, b]) => Number.isInteger(a.W) && Number.isInteger(b.W) && a.W > b.W && a.p < b.p);
  const preisTask = (n, frage) => () => { const r = preise(n), [w1, w2] = mische(WAREN).slice(0, 2), text = `${w1[0]} kostet ${r[0].G} €. Der Preis sinkt um ${r[0].W} €. ${w2[0]} kostet ${r[1].G} €. Der Preis sinkt um ${r[1].W} €.`;
    if (frage === 'rel') return auswahl(Z(text, 'Entscheide, welcher Preis relativ stärker sinkt.'), [opt(`${w2[1]}: um ${PZ(r[1].p)}`, true), opt(`${w1[1]}: um ${PZ(r[0].p)}`, false, RV), opt(`${w1[1]}: um ${r[0].W} %`, false, RV), opt('Beide Preise sinken relativ gleich stark.', false)],
      H(n, 'Relativ heißt: Vergleiche den Nachlass mit dem alten Preis.', 'Teile den Nachlass durch den alten Preis. Rechne dann mal 100.'), { nachweis: [eq(r[0]), eq(r[1]), MAX({ [w1[1]]: PZ(r[0].p), [w2[1]]: PZ(r[1].p) })] });
    return luecken(Z(text, 'Vergleiche absolut und relativ.', `${w1[1]}: {{a}} % Nachlass`, `${w2[1]}: {{b}} % Nachlass`, `Unterschied absolut: {{d}} €`), { a: [lo(E(r[0].p)), fl(E(r[0].p), [[E(r[0].W), RV]])], b: [lo(E(r[1].p)), fl(E(r[1].p), [[E(r[1].W), RV]])], d: [lo(E(r[0].W - r[1].W)), fl(E(r[0].W - r[1].W), [[E(r[1].p - r[0].p), RV]])] },
      H(n, 'Relativ heißt: Vergleiche den Nachlass mit dem alten Preis.', 'Teile den Nachlass durch den alten Preis. Rechne dann mal 100.'), { nachweis: [eq(r[0]), eq(r[1]), `${r[0].W} − ${r[1].W} = ${r[0].W - r[1].W}`] }); };
  // Vier Aussagen, eine vergleicht relativ (oder absolut).
  const vierAussagen = (n, rel) => () => { const r = paar('M', 'kreuz'), L = lage(r), d = r[0].W - r[1].W;
    const abs = [L.c.sAbs(L.voll[0], d), `${L.voll[1]}: ${r[1].W} ${L.c.e}, ${L.voll[0]}: ${r[0].W} ${L.c.e}.`, `Zusammen sind es ${r[0].W + r[1].W} ${L.c.e}.`], re = [`${L.voll[1]} kommt auf ${PZ(r[1].p)}, ${L.voll[0]} nur auf ${PZ(r[0].p)}.`, L.c.sRel(L.voll[1]), `Der Anteil ist bei ${L.voll[0]} kleiner.`];
    const [richtig, falsch] = rel ? [re[0], abs] : [abs[0], re];
    return auswahl(Z(L.satz, `Kreuze die Aussage an, die ${rel ? 'relativ' : 'absolut'} vergleicht.`), [opt(richtig, true), ...falsch.map((x) => opt(x, false, RV))], H(n, 'Absolut vergleichst du Anzahlen. Relativ vergleichst du Anteile.', 'Suche die Aussage mit Prozentsätzen oder mit dem Wort Anteil.'),
      { nachweis: [eq(r[0]), eq(r[1]), `${r[0].W} − ${r[1].W} = ${d}`, `${r[0].W} + ${r[1].W} = ${r[0].W + r[1].W}`, FREI(rel ? 'Nur diese Aussage vergleicht Anteile.' : 'Nur diese Aussage vergleicht Anzahlen.')] }); };
  // E: gleicher Anteil bei anderem Ganzen.
  const gleichZiehen = (mehr) => () => { const c = KV[wahl(['pfeile', 'korb', 'quiz'])], [x, y] = mische(c.namen).slice(0, 2).map((s) => c.vor + s);
    const r = suche(() => { const G1 = wahl([20, 25, 40, 50]), p = wahl([20, 30, 40, 60, 70, 80, 36, 48, 64]), G2 = wahl([50, 75, 100, 125, 150, 200]); return { G1, G2, p, W1: (G1 * p) / 100, W2: (G2 * p) / 100 }; }, (z) => z.G1 !== z.G2 && Number.isInteger(z.W1) && Number.isInteger(z.W2));
    return zahl(Z(`${c.zeile(x, r.G1, r.W1)} ${y} hat ${r.G2} ${c.kopf[1]}.`, mehr ? `Bestimme, wie viele ${c.kopf[2] === 'richtig' ? 'richtige Antworten' : c.kopf[2]} ${y} mindestens braucht, um einen größeren Anteil zu erreichen.` : `Bestimme die Anzahl für ${y}, bei der beide Anteile gleich sind.`), E(r.W2 + (mehr ? 1 : 0)), null,
      [[E(r.W1 + (mehr ? 1 : 0)), RV], [E(r.W1 + r.G2 - r.G1), RV], ...(mehr ? [[E(r.W2), 'sach-frage-verfehlt']] : [])], H('E', 'Gleicher Anteil heißt gleicher Prozentsatz. Rechne den Prozentsatz von der neuen Anzahl aus.'),
      { nachweis: [`${r.W1} : ${r.G1} · ${r.G2} = ${r.W2}`, ...(mehr ? [`${r.W2} + 1 = ${r.W2 + 1}`] : [])] }); };
  const punkte = () => { const [a, b] = wahl([[20, 25], [40, 50], [25, 30], [50, 60], [20, 30], [40, 46], [50, 55]]), d = b - a, rel = (d * 100) / a, kn = kind();
    return auswahl(Z(`Der Anteil der Kinder mit Rad steigt in einer Klasse von ${a} % auf ${b} %.`, `${kn} sagt: „Der Anteil ist um ${d} % gestiegen.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Der Anteil ist um ${d} Prozentpunkte gestiegen. Das sind ${pt(rel)} % vom alten Anteil.`, true), opt(`Stimmt. ${b} % − ${a} % = ${d} %.`, false, 'prozentpunkte-prozent'), opt(`Falsch. Der Anteil ist um ${pt(rel)} Prozentpunkte gestiegen.`, false, 'prozentpunkte-prozent'), opt(`Falsch. Der Anteil ist um ${b} % gestiegen.`, false)],
      H('E', 'Der Unterschied zweier Prozentsätze heißt Prozentpunkte. Für Prozent brauchst du einen Grundwert: den alten Anteil.'), { nachweis: [`${b} − ${a} = ${d}`, `${d} : ${a} · 100 = ${pt(rel)}`, URTEIL(false)] }); };
  const punkteLuecken = () => { const r = paar('M', 'kreuz'), L = lage(r);
    return luecken(Z(L.satz, 'Vergleiche absolut und relativ.', `Unterschied absolut: {{d}} ${L.c.e}`, 'Unterschied der Anteile: {{q}} Prozentpunkte'), { d: [lo(E(r[0].W - r[1].W)), fl(E(r[0].W - r[1].W), [[E(Math.abs(r[0].G - r[1].G)), 'sach-falsche-rechnung']])], q: [lo(Math.round((r[1].p - r[0].p) * 1000)), fl(Math.round((r[1].p - r[0].p) * 1000), [[E(r[0].W - r[1].W), RV]])] },
      H('E', 'Berechne beide Anteile in Prozent. Der Unterschied der Prozentsätze sind Prozentpunkte.'), { nachweis: [`${r[0].W} − ${r[1].W} = ${r[0].W - r[1].W}`, eq(r[0]), eq(r[1]), `${pt(r[1].p)} − ${pt(r[0].p)} = ${pt(Math.round((r[1].p - r[0].p) * 10) / 10)}`] }); };
  const doppelt = () => { const c = KV[wahl(['pfeile', 'korb'])], [x, y] = mische(c.namen).slice(0, 2).map((s) => c.vor + s);
    const [G2, W2] = wahl([[20, 12], [25, 15], [20, 16], [40, 30], [50, 40]]), W1 = 2 * W2, G1 = 4 * G2, p1 = (W1 * 100) / G1, p2 = (W2 * 100) / G2;
    return auswahl(Z(`${c.zeile(x, G1, W1)} ${c.zeile(y, G2, W2)}`, `${x} wirbt: „Doppelt so viele ${c.kopf[2]} wie ${y}.“`, 'Beurteile die Werbung.'),
      [opt(`Irreführend. Absolut stimmt das, aber der Anteil ist nur halb so groß: ${PZ(p1)} statt ${PZ(p2)}.`, true), opt(`Stimmt. ${x} ist doppelt so gut.`, false, RV), opt(`Falsch. ${x} hat nicht doppelt so viele ${c.kopf[2]}.`, false), opt(`Irreführend. Beide haben den gleichen Anteil von ${PZ(p2)}.`, false)],
      H('E', 'Prüfe die Anzahlen und die Anteile getrennt.'), { nachweis: [`${W2} · 2 = ${W1}`, `${W1} : ${G1} · 100 = ${pt(p1)}`, `${W2} : ${G2} · 100 = ${pt(p2)}`, URTEIL(false)] }); };
  const weiter = () => { const c = KV[wahl(['pfeile', 'korb'])], [x, y] = mische(c.namen).slice(0, 2).map((s) => c.vor + s);
    const [G1, W1, G2, W2] = wahl([[20, 12, 50, 30], [20, 10, 50, 25], [10, 6, 50, 30], [20, 14, 80, 56]]), k = 10, a = ((W1 + k) * 100) / (G1 + k), b = ((W2 + k) * 100) / (G2 + k);
    return auswahl(Z(`${c.zeile(x, G1, W1)} ${c.zeile(y, G2, W2)}`, `Beide treffen danach bei allen ${k} weiteren ${c.kopf[1] === 'Schüsse' ? 'Schüssen' : 'Würfen'}.`, 'Entscheide, wer danach den größeren Anteil hat.'),
      [opt(`${x} mit ${rund1(a)} %`, true), opt(`${y} mit ${rund1(b)} %`, false), opt('Beide Anteile bleiben gleich groß.', false, RV), opt(`${y}, weil dort absolut mehr dazukommt.`, false, RV)],
      H('E', 'Addiere die neuen Treffer zum Teil und zum Ganzen. Berechne dann beide Anteile neu.'), { nachweis: [`${W1} + ${k} = ${W1 + k}`, `${G1} + ${k} = ${G1 + k}`, RUND(`${W1 + k} : ${G1 + k} · 100`, 1, rund1(a), { still: true }), `${W2} + ${k} = ${W2 + k}`, `${G2} + ${k} = ${G2 + k}`, RUND(`${W2 + k} : ${G2 + k} · 100`, 1, rund1(b), { still: true }), MAX({ [x]: rund1(a), [y]: rund1(b) })] }); };
  const jederDritte = () => { const [wort, z, nn] = wahl([['Jeder Dritte', 1, 3], ['Jeder Sechste', 1, 6], ['Zwei von drei', 2, 3]]), genau = (z * 100) / nn, p = Math.round(genau) + wahl([-2, 2, 3]), i = p > genau ? 1 : 0;
    return auswahl(Z(`Umfrage in Dorf A: „${wort} fährt täglich Rad.“ Umfrage in Dorf B: „${p} % fahren täglich Rad.“`, 'Entscheide, in welchem Dorf der Anteil größer ist.'), [opt(i ? `In Dorf B: ${p} % sind mehr als ${rund1(genau)} %.` : `In Dorf A: ${rund1(genau)} % sind mehr als ${p} %.`, true), opt(i ? `In Dorf A: ${rund1(genau)} % sind mehr als ${p} %.` : `In Dorf B: ${p} % sind mehr als ${rund1(genau)} %.`, false), opt(`In Dorf B: ${p} % sind mehr als ${nn} %.`, false, 'prozent-als-zaehler'), opt('Das lässt sich nicht vergleichen. Es fehlt die Zahl der Befragten.', false, RV)],
      H('E', 'Schreibe die Angabe in Worten als Bruch und dann in Prozent.'), { nachweis: [RUND(`${z} : ${nn} · 100`, 1, rund1(genau), { still: true }), FREI('größerer Prozentsatz')] }); };

  sechs(V1, 'F', [absMehr('F'), klass('F', false), anteilZahl('F'), klass('F', true), gleicheAnzahl('F'), beide('F', true, true)]);
  sechs(V1, 'G', [klass('G', false), anteilZahl('G'), beide('G', true, true), klass('G', true), relMehr('G', 'kreuz'), kreuzUrteil('G')]);
  sechs(V1, 'M', [beide('M', false, true), preisTask('M', 'rel'), vierAussagen('M', true), klass('M', false, false), relMehr('M', 'kreuz', false), schlagzeile('M')]);
  sechs(V1, 'E', [vierAussagen('E', false), punkte, preisTask('E', 'beide'), gleichZiehen(false), punkteLuecken, doppelt]);
  sechs(V2, 'F', [relMehr('F', 'gleichW'), beide('F'), relMehr('F', 'kreuz'), anteilZahl('F'), gleicherAnteil('F'), reihe('F')]);
  sechs(V2, 'G', [beide('G'), relMehr('G', 'kreuz'), reihe('G'), anteilZahl('G', false), gleicherAnteil('G'), kreuzUrteil('G')]);
  sechs(V2, 'M', [anteilZahl('M', false), beide('M', false), reihe('M'), relMehr('M', 'frei', false), preisTask('M', 'rel'), schlagzeile('M')]);
  sechs(V2, 'E', [anteilZahl('E', false), beide('E', false), reihe('E', false), gleichZiehen(true), jederDritte, weiter]);
}
