// Aufgaben zu 8.5.5 „Zinseszinsen“ (Lernziele J1, J2) nach ADR 0072.
// J1: Zinseszinsen Jahr für Jahr berechnen. J2: mit dem Zinsfaktor rechnen (Kₙ = K₀ · qⁿ) und Angebote vergleichen.
// F rechnet zwei Jahre mit 10 % in einer Tabelle, G bis drei Jahre mit Ergebnissen, die auf Cent aufgehen. Ab M wird mit qⁿ und dem
// Taschenrechner gerechnet und auf Cent gerundet. E rechnet rückwärts, mit wechselnden Zinssätzen und sucht Laufzeiten durch Probieren.
// Einen Logarithmus gibt es nicht. Nachgerechnet werden die Zinseszinsen vom Prüfer mit ganzen Zahlen beliebiger Länge.

import { wahl, suche, Z, opt, auswahl, kind, zweiKinder, H, FREI, E, t, g, lo, fl, zahl, luecken, WERT, URTEIL, S, pt, RUND, MAX, wbild,
  sechs8, HEFT8, tabelle, L, PW, AG, FV, SV, FR, PD, PP, RA, FO, ZE, ZV, ZL, zinsen, endkapital } from './8-5-zinsen.mjs';

const RV = 'relativ-absolut-verwechselt', ORD = ['', 'ersten', 'zweiten', 'dritten'];
const hoch = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const lz = (v, fehler) => [lo(v, g), fl(v, fehler, g)];
// Kapital Jahr für Jahr (Tausendstel), jedes Jahr auf Cent gerundet: { a: Anfang, z: Zinsen, e: Ende } je Jahr.
// ok: Das letzte Ende ist gleich dem direkt berechneten, gerundeten Endkapital. genau: Kein Jahr wird gerundet.
function folge(K, ps) {
  const jahre = []; let a = K, genau = true;
  for (const p of ps) { const r = zinsen(a, p); genau &&= r.genau; jahre.push({ a, z: r.Z, e: a + r.Z }); a += r.Z; }
  return { jahre, ende: a, genau, ok: a === endkapital(K, ps).K };
}
const nwJ = (K, ps, wert, extra = {}) => ({ art: 'zinseszins', k: t(K), ...(Array.isArray(ps) ? { ps: ps.map(pt) } : { p: pt(ps.p), n: ps.n }), wert: t(wert), ...extra });
const an = (n, kn, K, p) => S(n, `${kn} legt ${K} € an.`, `Die Bank zahlt ${pt(p)} % Zinsen im Jahr.`, 'Die Zinsen bleiben auf dem Konto.');
const rund = (genau) => (genau ? '' : ' Runde auf Cent.');
// Zahlen, bei denen jedes Jahr auf Cent aufgeht.
const F2 = [[100, 10], [200, 10], [300, 10], [400, 10], [500, 10], [1000, 10], [2000, 10]];
const G2 = [[400, 5], [800, 5], [2000, 5], [4000, 5], [2500, 4], [5000, 4], [2500, 2], [5000, 2]];
const G3 = [[1000, 10], [2000, 10], [3000, 10], [4000, 10], [5000, 10], [6000, 10]];
const M3 = [[800, 5], [1600, 5], [2400, 5], [4000, 5], [8000, 5], [6250, 4], [3125, 4], [3000, 10], [6000, 10]];
const zieh = (liste, n) => { const [K, p] = wahl(liste), f = folge(E(K), Array(n).fill(p)); return { K, p, n, f, j: f.jahre, ende: f.ende }; };
const tab = (z, bis, frage = false) => wbild({ namen: ['Jahr', z.wort ?? 'Guthaben in €'], paare: [[0, z.K], ...z.j.slice(0, bis).map((x, i) => [i + 1, frage && i === bis - 1 ? '?' : g(x.e)])] });

export function zinseszins8() {
  const J1 = '8.5.5-J1', J2 = '8.5.5-J2';

  // ---------- J1: Jahr für Jahr ----------
  const hJ = (n) => H(n, 'Die Zinsen bleiben auf dem Konto. Im nächsten Jahr bringen sie selbst Zinsen.', '1000 € zu 10 %: Das erste Jahr bringt 100 €. Das zweite Jahr bringt 110 €.', 'Berechne die Zinsen vom Guthaben am Anfang des Jahres. Addiere sie dann.');
  const nwJahre = (z) => z.j.flatMap((x) => [`${t(x.a)} : 100 · ${pt(z.p)} = ${t(x.z)}`, `${t(x.a)} + ${t(x.z)} = ${t(x.e)}`]);
  // Tabelle Jahr für Jahr. form 'F': Anfang vorgegeben. 'G': Anfang im 2. Jahr ist eine Lücke. 'kurz': nur Zinsen und Ende.
  const jahrTab = (n, liste, jahre, form) => () => { const z = zieh(liste, jahre), kn = kind(), werte = {}, lin = z.j[0].z;
    z.j.forEach((x, i) => { werte[`z${i + 1}`] = lz(x.z, i ? [[lin, ZL], [x.e, ZE]] : [[E(z.p), PW]]); werte[`e${i + 1}`] = lz(x.e, [[x.z, ZE], [E(z.K) + (i + 1) * lin, ZL]]); });
    if (form === 'G') werte.a2 = lz(z.j[1].a, [[E(z.K), ZL]]);
    const kopf = form === 'kurz' ? ['Jahr', 'Zinsen in €', 'Ende in €'] : ['Jahr', 'Anfang in €', 'Zinsen in €', 'Ende in €'];
    const zeilen = z.j.map((x, i) => [i + 1, ...(form === 'kurz' ? [] : [i === 0 || form === 'F' ? g(x.a) : L(`a${i + 1}`)]), L(`z${i + 1}`), L(`e${i + 1}`)]);
    return tabelle(Z(an(n, kn, z.K, z.p), n === 'M' ? 'Ergänze die Tabelle für die ersten 3 Jahre.' : 'Ergänze die Tabelle.'), kopf, zeilen, werte, n === 'M' ? H('M', 'Rechne jedes Jahr mit dem Kapital vom Ende des Jahres davor.', 'Die Zinsen eines Jahres sind Kapital mal Zinssatz durch 100.') : hJ(n),
      { nachweis: [...nwJahre(z), ...(form === 'G' ? [WERT(t(z.j[1].a), { luecke: 'a2' })] : [])] }); };
  const endeBild = (n, liste, jahre, mitBild) => () => { const z = zieh(liste, jahre), lin = z.j[0].z;
    return zahl(Z(an(n, kind(), z.K, z.p), n === 'F' ? `Berechne das Guthaben nach ${jahre} Jahren.` : `Berechne das Endkapital nach ${jahre} Jahren.`), z.ende, '€', [[E(z.K) + jahre * lin, ZL], [z.j.at(-1).z, ZE], [z.j[0].e, SV]], hJ(n), { ...(mitBild ? { bild: tab(z, jahre, true) } : {}), nachweis: [nwJ(E(z.K), { p: z.p, n: jahre }, z.ende)] }, g); };
  const zinsenBild = () => { const z = zieh(F2, 2);
    return luecken(Z(an('F', kind(), z.K, z.p), 'Berechne die Zinsen für jedes Jahr.', 'Zinsen im ersten Jahr: {{a}} €', 'Zinsen im zweiten Jahr: {{b}} €'), { a: lz(z.j[0].z, [[E(z.p), PW]]), b: lz(z.j[1].z, [[z.j[0].z, ZL], [z.j[1].e, ZE]]) }, hJ('F'), { bild: tab(z, 2), nachweis: [`${t(z.j[0].a)} : 100 · ${z.p} = ${t(z.j[0].z)}`, `${t(z.j[1].a)} : 100 · ${z.p} = ${t(z.j[1].z)}`] }); };
  const basis = () => { const z = zieh(F2, 2);
    return auswahl(Z(an('F', kind(), z.K, z.p), 'Entscheide, von welchem Guthaben die Bank die Zinsen im zweiten Jahr berechnet.'), [opt(`${g(z.j[1].a)} €`, true), opt(`${z.K} €`, false, ZL), opt(`${g(z.ende)} €`, false, ZE)], hJ('F'), { bild: tab(z, 2), nachweis: [nwJahre(z)[0], nwJahre(z)[1], FREI('Im zweiten Jahr zählt das Guthaben nach dem ersten Jahr.')] }); };
  const urteilLin = (n, liste, jahre) => () => { const z = zieh(liste, jahre), kn = kind(), lin = E(z.K) + jahre * z.j[0].z;
    return auswahl(Z(an(n, kn, z.K, z.p), `${kn} sagt: „Nach ${jahre} Jahren habe ich ${g(lin)} €.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es sind ${g(z.ende)} €.`, true), opt('Stimmt.', false, ZL), opt(`Falsch. Es sind ${g(z.j[0].e)} €.`, false, SV)], hJ(n), { bild: tab(z, jahre, true), nachweis: [nwJ(E(z.K), { p: z.p, n: jahre }, z.ende), URTEIL(false)] }); };
  const zinsenJahr = (n, liste, jahr, mitBild) => () => { const z = zieh(liste, jahr), x = z.j[jahr - 1];
    return zahl(Z(an(n, kind(), z.K, z.p), `Berechne die Zinsen im ${ORD[jahr]} Jahr.`), x.z, '€', [[z.j[0].z, ZL], [x.e, ZE], [x.e - E(z.K), FV]], n === 'E' ? H('E', 'Die Zinsen im letzten Jahr hängen vom Kapital am Ende des Jahres davor ab.') : hJ(n),
      { ...(mitBild ? { bild: tab(z, jahr) } : {}), nachweis: mitBild ? [`${t(x.e)} − ${t(x.a)} = ${t(x.z)}`] : [nwJ(E(z.K), { p: z.p, n: jahr - 1 }, x.a, { zwischen: true }), `${t(x.a)} : 100 · ${pt(z.p)} = ${t(x.z)}`] }, g); };
  const festOderZins = () => { const kn = kind(), r = suche(() => { const z = zieh(G3, 3), b = wahl([1.1, 1.12, 1.15].map((f) => (z.K * z.p * f) / 100)); return { z, b, A: z.ende / 1000 - z.K, B: 3 * b }; }, (x) => Number.isInteger(x.b) && Number.isInteger(x.A) && x.A !== x.B), besser = r.A > r.B ? 'A' : 'B';
    return auswahl(Z(`${kn} legt ${r.z.K} € für 3 Jahre an.`, `Angebot A zahlt ${r.z.p} % Zinsen im Jahr.`, 'Die Zinsen bleiben bei Angebot A auf dem Konto.', `Angebot B zahlt jedes Jahr ${r.b} € Zinsen aus.`, 'Entscheide, welches Angebot mehr Zinsen bringt.'),
      [opt(`Angebot A mit ${r.A} €`, besser === 'A', besser === 'A' ? undefined : ZL), opt(`Angebot B mit ${r.B} €`, besser === 'B', besser === 'B' ? undefined : RV), opt('Beide Angebote bringen gleich viel.', false)],
      H('G', 'Bei Angebot A wachsen die Zinsen jedes Jahr. Bei Angebot B bleiben sie gleich.', '1000 € zu 10 %: Das erste Jahr bringt 100 €. Das zweite Jahr bringt 110 €.', 'Berechne für Angebot A das Endkapital. Ziehe dann das Anfangskapital ab.'),
      { nachweis: [nwJ(E(r.z.K), { p: r.z.p, n: 3 }, r.z.ende, { zwischen: true }), `${t(r.z.ende)} − ${r.z.K} = ${r.A}`, `3 · ${r.b} = ${r.B}`, MAX({ 'Angebot A': `${r.A} €`, 'Angebot B': `${r.B} €` })] }); };
  // Ab M: Dezimalzahlen und Runden. Die Folge Jahr für Jahr führt auf denselben Wert wie die direkte Rechnung.
  const hM = (n) => H(n, 'Rechne Jahr für Jahr: Die Zinsen kommen zum Kapital dazu und bringen im nächsten Jahr selbst Zinsen.', 'Berechne die Zinsen vom Kapital am Anfang des Jahres und addiere sie.');
  const ziehM = (Ks, ps, n, genau) => suche(() => { const K = wahl(Ks), p = wahl(ps), f = folge(E(K), Array(n).fill(p)); return { K, p, n, f, j: f.jahre, ende: f.ende }; }, (x) => x.f.ok && (!genau || x.f.genau) && x.f.jahre.slice(0, -1).every((y) => zinsen(y.a, x.p).genau));
  const zweiJahre = () => { const z = ziehM([1200, 2000, 2400, 4000, 5000], [2.5, 3, 4, 1.5, 3.5], 2, false);
    return zahl(Z(`${kind()} legt ${z.K} € an. Der Zinssatz ist ${pt(z.p)} % im Jahr. Die Zinsen bleiben auf dem Konto.`, `Berechne das Kapital nach 2 Jahren.${rund(z.f.genau)}`), z.ende, '€', [[E(z.K) + 2 * z.j[0].z, ZL], [z.j[0].e, SV], [z.j[1].z, ZE]], hM('M'), { nachweis: [nwJ(E(z.K), { p: z.p, n: 2 }, z.ende)] }, g); };
  const dreiLuecken = () => { const z = ziehM([1200, 2000, 2400, 4000, 6000], [2.5, 3, 4, 1.5, 5], 2, true);
    return luecken(Z(`${kind()} legt ${z.K} € an. Der Zinssatz ist ${pt(z.p)} % im Jahr. Die Zinsen bleiben auf dem Konto.`, 'Berechne die Zinsen für jedes Jahr und das Kapital nach 2 Jahren.', 'Zinsen im ersten Jahr: {{a}} €', 'Zinsen im zweiten Jahr: {{b}} €', 'Kapital nach 2 Jahren: {{e}} €'),
      { a: lz(z.j[0].z, [[z.j[0].z * 10, PD]]), b: lz(z.j[1].z, [[z.j[0].z, ZL]]), e: lz(z.ende, [[E(z.K) + 2 * z.j[0].z, ZL]]) }, hM('M'), { nachweis: nwJahre(z) }); };
  const kreditZinsen = () => { const z = ziehM([1500, 2000, 3000, 4000], [4, 5, 6, 8], 2, true), kn = kind(), ges = z.ende - E(z.K);
    return zahl(Z(`${kn} leiht sich ${z.K} € für 2 Jahre. Der Kredit kostet ${z.p} % Zinsen im Jahr. Die Zinsen kommen jedes Jahr zum Kredit dazu.`, 'Berechne die Zinsen für beide Jahre zusammen.'), ges, '€', [[2 * z.j[0].z, ZL], [z.ende, ZE], [z.j[0].z, ZV]], hM('M'), { nachweis: [nwJ(E(z.K), { p: z.p, n: 2 }, z.ende, { zwischen: true }), `${t(z.ende)} − ${z.K} = ${t(ges)}`] }, g); };
  const fehlerLin = () => { const [kn, kn2] = zweiKinder(), z = zieh(M3, 3), lin = z.j[0].z / 1000, ges = z.ende - E(z.K);
    return auswahl(Z(`${kn} legt ${z.K} € für 3 Jahre zu ${z.p} % Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto. ${kn2} berechnet die Zinsen für 3 Jahre: ${z.K} € · ${z.p} : 100 · 3 = ${3 * lin} €.`, 'Beschreibe den Fehler.'),
      [opt(`${kn2} hat jedes Jahr mit ${z.K} € gerechnet. Mit Zinseszinsen sind es ${g(ges)} € Zinsen.`, true), opt(`${kn2} hat richtig gerechnet.`, false, ZL), opt(`${kn2} darf die Jahre nicht beachten. Richtig sind ${lin} € Zinsen.`, false, ZV), opt(`${kn2} hat das Kapital vergessen. Richtig sind ${g(z.ende)} € Zinsen.`, false, ZE)],
      hM('M'), { nachweis: [nwJ(E(z.K), { p: z.p, n: 3 }, z.ende, { zwischen: true }), `${t(z.ende)} − ${z.K} = ${t(ges)}`, FREI('Die Zinsen wachsen jedes Jahr mit dem Kapital.')] }); };
  const mehrAlsEinfach = () => { const z = zieh(M3, 3), lin = (3 * z.j[0].z) / 1000, ges = z.ende - E(z.K), d = ges - E(lin);
    return zahl(Z(`${kind()} legt ${z.K} € für 3 Jahre zu ${z.p} % Zinsen im Jahr an. Bei Angebot A bleiben die Zinsen auf dem Konto. Bei Angebot B werden die Zinsen jedes Jahr ausgezahlt.`, 'Berechne, wie viel Euro Zinsen Angebot A mehr bringt.'), d, '€', [[ges, FV], [E(lin), ZL], [z.j[2].z - z.j[0].z, SV]],
      H('M', 'Bei Angebot B sind die Zinsen jedes Jahr gleich. Bei Angebot A wachsen sie.', 'Berechne für beide Angebote die Zinsen für 3 Jahre und vergleiche.'), { nachweis: [nwJ(E(z.K), { p: z.p, n: 3 }, z.ende, { zwischen: true }), `${t(z.ende)} − ${z.K} = ${t(ges)}`, `${z.K} : 100 · ${z.p} · 3 = ${lin}`, `${t(ges)} − ${lin} = ${t(d)}`] }, g); };
  // E: wechselnde Zinssätze, Einzahlungen, Rückzahlungen, Schwelle.
  const wechsel = () => { const r = suche(() => { const K = wahl([2000, 2500, 4000, 5000]), ps = [wahl([1, 1.5, 2]), wahl([2.5, 3]), wahl([3.5, 4, 4.5])]; return { K, ps, f: folge(E(K), ps) }; }, (x) => x.f.ok && x.f.jahre.slice(0, 2).every((y, i) => zinsen(y.a, x.ps[i]).genau));
    return zahl(Z(`${kind()} legt ${r.K} € für 3 Jahre an. Die Zinsen bleiben auf dem Konto. Im ersten Jahr ist der Zinssatz ${pt(r.ps[0])} %, im zweiten Jahr ${pt(r.ps[1])} % und im dritten Jahr ${pt(r.ps[2])} %.`, `Berechne das Kapital nach 3 Jahren.${rund(r.f.genau)}`), r.f.ende, '€',
      [[Math.round(r.K * (100 + r.ps[0] + r.ps[1] + r.ps[2]) * 10), PP], [r.f.jahre[1].e, SV]], H('E', 'Jedes Jahr hat seinen eigenen Zinssatz. Rechne Jahr für Jahr mit dem neuen Kapital.'), { nachweis: [nwJ(E(r.K), r.ps, r.f.ende)] }, g); };
  const einzahlung = () => { const kn = kind(), K = wahl([500, 1000, 2000]), p = wahl([2, 4, 5, 10]), q = 100 + p, a = (K * q) / 100, b = a + K, c = (b * q) / 100;
    return zahl(Z(`${kn} zahlt am Anfang von jedem Jahr ${K} € auf ein Konto ein. Die Bank zahlt ${p} % Zinsen im Jahr. Die Zinsen bleiben auf dem Konto.`, 'Berechne das Kapital am Ende vom zweiten Jahr.'), E(c), '€', [[E(b), SV], [E((2 * K * q) / 100), ZL], [E((K * q * q) / 10000), SV]],
      H('E', 'Das erste Geld bringt zwei Jahre lang Zinsen, das zweite nur ein Jahr.'), { nachweis: [`100 + ${p} = ${q}`, `${K} : 100 · ${q} = ${pt(a)}`, `${pt(a)} + ${K} = ${pt(b)}`, `${pt(b)} : 100 · ${q} = ${pt(c)}`] }, g); };
  const rueckzahlung = () => { const kn = kind(), r = suche(() => { const K = wahl([4000, 5000, 6000, 8000]), p = wahl([5, 6, 8]), R = wahl([1500, 2000, 2500, 3000]), q = 100 + p, a = (K * q) / 100, b = a - R, c = (b * q) / 100, d = c - R; return { K, p, R, q, a, b, c, d }; }, (x) => x.d > 0 && Number.isInteger(x.c * 100));
    return zahl(Z(`${kn} leiht sich ${r.K} €. Der Kredit kostet ${r.p} % Zinsen im Jahr. Am Ende von jedem Jahr kommen die Zinsen dazu, dann zahlt ${kn} ${r.R} € zurück.`, 'Berechne die Schulden nach 2 Jahren.'), E(r.d), '€', [[E(r.K - 2 * r.R), ZV], [E(r.b), SV], [E(r.c), SV]],
      H('E', 'Rechne Jahr für Jahr: erst die Zinsen addieren, dann die Rückzahlung abziehen.'), { nachweis: [`100 + ${r.p} = ${r.q}`, `${r.K} : 100 · ${r.q} = ${pt(r.a)}`, `${pt(r.a)} − ${r.R} = ${pt(r.b)}`, `${pt(r.b)} : 100 · ${r.q} = ${pt(r.c)}`, `${pt(r.c)} − ${r.R} = ${pt(r.d)}`] }, g); };
  const nJahre = (K, p, ziel) => { for (let n = 1; n <= 40; n++) if (endkapital(E(K), Array(n).fill(p)).K >= E(ziel)) return n; return 99; };
  const schwelle = (faktor, heft) => () => { const r = suche(() => { const K = wahl([1000, 2000, 4000]), p = wahl(faktor === 2 ? [5, 6, 7, 8, 9, 10] : [4, 5, 6, 8]), ziel = K * faktor; return { K, p, ziel, n: nJahre(K, p, ziel), lin: Math.ceil(((faktor - 1) * 100) / p) }; }, (x) => x.n !== x.lin && x.n <= 16);
    return zahl(Z(`${kind()} legt ${r.K} € zu ${r.p} % Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto.`, heft ? HEFT8 : null, `Bestimme durch Probieren, nach wie vielen vollen Jahren das Kapital zum ersten Mal mindestens ${r.ziel} € beträgt.`), E(r.n), 'Jahre', [[E(r.lin), ZL], [E(r.n - 1), SV]],
      H('E', 'Rechne Jahr für Jahr weiter oder probiere mit dem Taschenrechner verschiedene Laufzeiten aus.'), { nachweis: [{ art: 'schwelle', k: String(r.K), p: String(r.p), ziel: String(r.ziel), n: r.n }] }); };
  const reihenfolge = () => { const kn = kind(), r = suche(() => { const K = wahl([2000, 4000, 5000]), a = wahl([2, 3]), b = wahl([5, 6]); return { K, a, b, X: endkapital(E(K), [a, b]) }; }, (x) => x.X.genau);
    return auswahl(Z(`${kn} legt ${r.K} € für 2 Jahre an. Die Zinsen bleiben auf dem Konto. Angebot A zahlt erst ${r.a} % und dann ${r.b} % Zinsen. Angebot B zahlt erst ${r.b} % und dann ${r.a} % Zinsen. ${kn} sagt: „Angebot A ist besser, weil der hohe Zinssatz auf mehr Geld wirkt.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Beide Angebote führen zu ${g(r.X.K)} €.`, true), opt('Stimmt. Am Ende ist mehr Geld da, deshalb bringen die hohen Zinsen mehr.', false, AG), opt('Falsch. Angebot B ist besser, weil die hohen Zinsen länger auf dem Konto bleiben.', false, ZL), opt(`Falsch. Beide Angebote führen zu ${g(Math.round(r.K * (100 + r.a + r.b) * 10))} €.`, false, PP)],
      H('E', 'Schreibe beide Angebote als Produkt mit zwei Faktoren. Beim Multiplizieren darfst du die Faktoren vertauschen.'), { nachweis: [nwJ(E(r.K), [r.a, r.b], r.X.K), nwJ(E(r.K), [r.b, r.a], r.X.K), URTEIL(false)] }); };

  sechs8(J1, 'F', [jahrTab('F', F2, 2, 'F'), endeBild('F', F2, 2, true), zinsenBild, basis, urteilLin('F', F2, 2), jahrTab('F', F2, 2, 'F')]);
  sechs8(J1, 'G', [jahrTab('G', G2, 2, 'G'), endeBild('G', G3, 3, false), jahrTab('G', G3, 3, 'kurz'), zinsenJahr('G', G2, 2, true), urteilLin('G', G3, 3), festOderZins]);
  sechs8(J1, 'M', [zweiJahre, dreiLuecken, jahrTab('M', M3, 3, 'kurz'), kreditZinsen, fehlerLin, mehrAlsEinfach]);
  sechs8(J1, 'E', [wechsel, einzahlung, rueckzahlung, schwelle(1.5, false), zinsenJahr('E', M3, 3, false), reihenfolge]);

  // ---------- J2: Zinsfaktor und Angebote ----------
  const hT = (n) => H(n, 'Mit Zinseszinsen wächst das Guthaben jedes Jahr um gleich viel Prozent. Der Zuwachs in Euro wird größer.', '1000 € zu 10 %: 1000 €, 1100 €, 1210 €.', 'Berechne die Zinsen vom letzten Wert in der Tabelle. Addiere sie dann.');
  const wG = (n) => (n === 'F' ? 'Guthaben' : 'Kapital');
  const fortsetzen = (n, liste, jahre, ab) => () => { const z = zieh(liste, jahre), namen = 'abc', offen = z.j.slice(ab - 1);
    return tabelle(Z(S(n, `${kind()} legt ${z.K} € an.`, `Das ${wG(n)} wächst jedes Jahr um ${z.p} %.`), 'Setze die Tabelle fort.'), ['Jahr', `${wG(n)} in €`], [[0, z.K], ...z.j.map((x, i) => [i + 1, i < ab - 1 ? g(x.e) : L(namen[i - ab + 1])])],
      Object.fromEntries(offen.map((x, i) => [namen[i], lz(x.e, [[E(z.K) + (ab + i) * z.j[0].z, ZL], [x.z, ZE]])])), hT(n), { nachweis: offen.map((x, i) => nwJ(E(z.K), { p: z.p, n: ab + i }, x.e)) }); };
  const satzAusTab = (n, liste, jahre) => () => { const z = zieh(liste, jahre);
    return zahl(Z(S(n, `Die Tabelle zeigt ein ${wG(n)} mit Zinseszinsen.`), `Berechne, um wie viel Prozent das ${wG(n)} jedes Jahr wächst.`), E(z.p), '%', [[z.j[0].z, PW], [E(z.p * jahre), ZL], [E(100 + z.p), FV]],
      H(n, `Vergleiche zwei Jahre. Der Zuwachs gehört zum ${wG(n)} vom Jahr davor.`, '1000 € werden zu 1100 €: Der Zuwachs ist 100 €. Das sind 10 %.', 'Berechne den Zuwachs im ersten Jahr. Teile ihn durch den Wert am Anfang und rechne mal 100.'),
      { bild: tab({ ...z, wort: `${wG(n)} in €` }, jahre), nachweis: [`${t(z.j[0].e)} − ${z.K} = ${t(z.j[0].z)}`, `${t(z.j[0].z)} : ${z.K} · 100 = ${z.p}`] }); };
  const linTab = (z, jahre, b) => ({ n: 'B', namen: ['Jahr', 'Guthaben in €'], paare: [[0, z.K], ...Array.from({ length: jahre }, (_, i) => [i + 1, z.K + (i + 1) * b])] });
  const zinsTab = (z, jahre) => ({ n: 'A', namen: ['Jahr', 'Guthaben in €'], paare: [[0, z.K], ...z.j.slice(0, jahre).map((x, i) => [i + 1, g(x.e)])] });
  const zweiTabellen = (n) => () => { const jahre = n === 'F' ? 2 : 3, r = suche(() => { const z = zieh(n === 'F' ? F2.slice(2) : G3, jahre), b = wahl([1.1, 1.2, 1.25].map((f) => (z.K * z.p * f) / 100)); return { z, b, A: z.ende / 1000, B: z.K + jahre * b }; }, (x) => Number.isInteger(x.b) && Number.isInteger(x.A) && x.A !== x.B), besser = r.A > r.B ? 'A' : 'B';
    return auswahl(Z(S(n, 'Die Tabellen zeigen zwei Angebote einer Bank.'), `Entscheide, welches Angebot nach ${jahre} Jahren mehr Geld bringt.`), [opt(`Angebot A mit ${r.A} €`, besser === 'A'), opt(`Angebot B mit ${r.B} €`, besser === 'B'), opt('Beide Angebote bringen gleich viel.', false)],
      H(n, 'Lies in beiden Tabellen den Wert im letzten Jahr ab.', 'Vergleiche die beiden Werte in der letzten Spalte.', 'Suche in jeder Tabelle das letzte Jahr. Der größere Wert gewinnt.'), { bild: wbild(zinsTab(r.z, jahre), linTab(r.z, jahre, r.b)), nachweis: [MAX({ 'Angebot A': `${r.A} €`, 'Angebot B': `${r.B} €` })] }); };
  const welcheTab = (n) => () => { const jahre = n === 'F' ? 2 : 3, z = zieh(n === 'F' ? F2 : G3, jahre), b = z.j[0].z / 1000;
    return auswahl(Z(S(n, `Eine Bank zahlt ${z.p} % Zinsen im Jahr.`, 'Die Zinsen bleiben auf dem Konto.'), 'Entscheide, welche Tabelle dazu passt.'), [opt('Tabelle A', true), opt('Tabelle B', false, ZL), opt('Beide Tabellen', false)], hT(n),
      { bild: wbild(zinsTab(z, jahre), linTab(z, jahre, b)), nachweis: [nwJ(E(z.K), { p: z.p, n: jahre }, z.ende, { still: true }), FREI('In Tabelle A wächst der Zuwachs jedes Jahr, in Tabelle B bleibt er gleich.')] }); };
  const urteilZuwachs = () => { const z = zieh(F2.slice(2), 2), kn = kind();
    return auswahl(Z('Die Tabelle zeigt ein Guthaben mit Zinseszinsen.', `${kn} sagt: „Das Guthaben wächst jedes Jahr um gleich viele Euro.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Erst sind es ${g(z.j[0].z)} €, dann ${g(z.j[1].z)} €.`, true), opt('Stimmt.', false, ZL), opt(`Falsch. Erst sind es ${g(z.j[1].z)} €, dann ${g(z.j[0].z)} €.`, false, FR)], hT('F'),
      { bild: tab(z, 2), nachweis: [`${t(z.j[0].e)} − ${z.K} = ${t(z.j[0].z)}`, `${t(z.j[1].e)} − ${t(z.j[0].e)} = ${t(z.j[1].z)}`, URTEIL(false)] }); };
  const endeUndZinsen = () => { const z = zieh(G3, 3), ges = z.ende - E(z.K);
    return luecken(Z(an('G', kind(), z.K, z.p), 'Berechne das Endkapital und die Zinsen für 3 Jahre.', 'Endkapital nach 3 Jahren: {{e}} €', 'Zinsen für 3 Jahre: {{z}} €'), { e: lz(z.ende, [[E(z.K) + 3 * z.j[0].z, ZL]]), z: lz(ges, [[3 * z.j[0].z, ZL], [z.ende, ZE]]) }, hT('G'),
      { bild: tab({ ...z, wort: 'Kapital in €' }, 3, true), nachweis: [nwJ(E(z.K), { p: z.p, n: 3 }, z.ende), `${t(z.ende)} − ${z.K} = ${t(ges)}`] }); };
  const urteilDreissig = () => { const z = zieh(G3.filter(([, p]) => p === 10), 3), kn = kind(), d = z.ende / 1000 - z.K, lin = (z.K * 30) / 100;
    return auswahl(Z(an('G', kn, z.K, z.p), `${kn} sagt: „Nach 3 Jahren habe ich ${lin} € Zinsen.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es sind ${d} € Zinsen.`, true), opt('Stimmt.', false, ZL), opt(`Falsch. Es sind ${z.j[0].z / 1000} € Zinsen.`, false, ZV)], hT('G'),
      { bild: tab({ ...z, wort: 'Kapital in €' }, 3), nachweis: [`${t(z.ende)} − ${z.K} = ${d}`, URTEIL(false)] }); };
  const festOderWechsel = () => { const kn = kind(), [K, p, ps] = wahl([[2500, 4, [2, 6]], [5000, 4, [2, 6]], [5000, 5, [4, 6]], [2000, 5, [2, 8]], [5000, 4, [3, 5]]]), A = endkapital(E(K), [p, p]).K, B = endkapital(E(K), ps).K;
    return auswahl(Z(`${kn} legt ${K} € für 2 Jahre an.`, 'Die Zinsen bleiben auf dem Konto.', `Angebot A zahlt jedes Jahr ${p} % Zinsen.`, `Angebot B zahlt erst ${ps[0]} % und dann ${ps[1]} % Zinsen.`, 'Entscheide, welches Angebot mehr Geld bringt.'),
      [opt(`Angebot A mit ${g(A)} €`, true), opt(`Angebot B mit ${g(B)} €`, false, RV), opt('Beide Angebote bringen gleich viel.', false, PP)],
      H('G', 'Rechne für jedes Angebot Jahr für Jahr. Jedes Jahr zählt das neue Kapital.', '1000 € zu 10 %: 1000 €, 1100 €, 1210 €.', 'Berechne für beide Angebote das Kapital nach dem ersten Jahr. Rechne dann das zweite Jahr.'), { nachweis: [nwJ(E(K), [p, p], A, { zwischen: true }), nwJ(E(K), ps, B, { zwischen: true }), MAX({ 'Angebot A': `${t(A)} €`, 'Angebot B': `${t(B)} €` })] }); };
  // Ab M: Kₙ = K₀ · qⁿ.
  const hQ = (n) => H(n, 'Der Zinsfaktor ist q = 1 + p : 100. Nach n Jahren gilt Kₙ = K₀ · qⁿ.', 'Berechne zuerst q. Multipliziere das Anfangskapital n-mal mit q.');
  const dez = (p) => pt(Math.round(p * 1000) / 100000), q = (p) => pt(Math.round((100 + p) * 1000) / 100000);
  const ziehQ = (Ks, ps, ns) => { const K = wahl(Ks ?? [1500, 2000, 2500, 4000, 5000, 8000]), p = wahl(ps ?? [1.5, 2, 2.5, 3, 3.5, 4]), n = wahl(ns ?? [4, 5, 6, 8, 10]), X = endkapital(E(K), Array(n).fill(p)); return { K, p, n, X, ende: X.K, z1: (K * p) / 100 }; };
  const tq = (z, kn) => `${kn} legt ${z.K} € für ${z.n} Jahre zu ${pt(z.p)} % Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto.`;
  const endeQ = () => { const z = ziehQ(), ab = Math.floor(Number(BigInt(z.K) * (BigInt(Math.round((100 + z.p) * 1000)) ** BigInt(z.n)) / (10n ** BigInt(5 * z.n - 2)))) * 10;
    return zahl(Z(tq(z, kind()), `Berechne das Endkapital.${rund(z.X.genau)}`), z.ende, '€', [[E(z.K + z.n * z.z1), ZL], [ab, RA], [E((z.K * (100 + z.p) * z.n) / 100), FR]], hQ('M'), { nachweis: [nwJ(E(z.K), { p: z.p, n: z.n }, z.ende)] }, g); };
  const faktorLuecken = () => { const z = ziehQ();
    return luecken(Z(tq(z, kind()), `Berechne den Zinsfaktor und das Endkapital.${rund(z.X.genau)}`, 'Zinsfaktor: q = {{q}}', 'Endkapital: {{e}} €'), { q: [q(z.p), fl(Math.round((100 + z.p) * 10), [[Math.round(z.p * 10), FO], [E(1 + z.p / 10) , PD]])], e: lz(z.ende, [[E(z.K + z.n * z.z1), ZL]]) }, hQ('M'),
      { nachweis: [`1 + ${dez(z.p)} = ${q(z.p)}`, nwJ(E(z.K), { p: z.p, n: z.n }, z.ende)] }); };
  const zinsenQ = () => { const z = ziehQ(null, null, [4, 5, 6]), ges = z.ende - E(z.K);
    return zahl(Z(tq(z, kind()), 'Berechne die Zinsen für die ganze Laufzeit. Runde auf Cent.'), ges, '€', [[E(z.n * z.z1), ZL], [z.ende, ZE]], hQ('M'), { nachweis: [nwJ(E(z.K), { p: z.p, n: z.n }, z.ende, { zwischen: true }), `${t(z.ende)} − ${z.K} = ${t(ges)}`] }, g); };
  const termWahl = () => { const z = ziehQ(null, [2, 3, 4, 6], [4, 5, 6, 8]);
    return auswahl(Z(tq(z, kind()), 'Wähle die passende Rechnung für das Endkapital.'), [opt(`${z.K} € · ${q(z.p)}${hoch(z.n)}`, true), opt(`${z.K} € · ${dez(z.p)}${hoch(z.n)}`, false, FO), opt(`${z.K} € · ${q(z.p)} · ${z.n}`, false, ZL), opt(`${z.K} € · ${pt((10 + z.p) / 10)}${hoch(z.n)}`, false, PD)], hQ('M'),
      { nachweis: [`1 + ${dez(z.p)} = ${q(z.p)}`, FREI('Das Anfangskapital wird n-mal mit dem Zinsfaktor multipliziert.')] }); };
  const vorteil = () => { const z = ziehQ(null, [2, 2.5, 3, 4], [5, 6, 8, 10]), B = z.n * z.z1, lin = E(z.K + B), d = z.ende - lin;
    return zahl(Z(`${tq(z, kind())} Bei einem anderen Angebot werden die Zinsen jedes Jahr ausgezahlt.`, HEFT8, 'Berechne, wie viel Euro die Zinseszinsen mehr bringen. Runde auf Cent.'), d, '€', [[z.ende - E(z.K), FV], [E(B), ZL]], hQ('M'),
      { nachweis: [nwJ(E(z.K), { p: z.p, n: z.n }, z.ende, { zwischen: true }), `${z.K} : 100 · ${pt(z.p)} · ${z.n} = ${pt(B)}`, `${z.K} + ${pt(B)} = ${t(lin)}`, `${t(z.ende)} − ${t(lin)} = ${t(d)}`] }, g); };
  const angebote = () => { const kn = kind(), r = suche(() => { const z = ziehQ([4000, 5000, 6000, 8000], [2, 2.5, 3], [5, 6, 8]), pb = z.p + wahl([0.2, 0.3, 0.4, 0.5]), ZB = (z.K * pb * z.n) / 100; return { z, pb: Math.round(pb * 10) / 10, ZB, B: E(z.K + ZB) }; }, (x) => Number.isInteger(x.ZB) && Math.abs(x.B - x.z.ende) > 1000 && Math.abs(x.B - x.z.ende) < 150000), besser = r.z.ende > r.B ? 'A' : 'B';
    return auswahl(Z(`${kn} möchte ${r.z.K} € für ${r.z.n} Jahre anlegen. Angebot A: ${pt(r.z.p)} % Zinsen im Jahr, die Zinsen bleiben auf dem Konto. Angebot B: ${pt(r.pb)} % Zinsen im Jahr, die Zinsen werden jedes Jahr ausgezahlt.`, 'Entscheide, welches Angebot am Ende mehr Geld bringt.'),
      [opt(`Angebot A mit ${g(r.z.ende)} €`, besser === 'A', besser === 'A' ? undefined : ZL), opt(`Angebot B mit ${g(r.B)} €`, besser === 'B', besser === 'B' ? undefined : RV), opt('Beide Angebote bringen gleich viel.', false), opt(`Angebot A mit ${g(E(r.z.K + r.z.n * r.z.z1))} €`, false, ZL)],
      hQ('M'), { nachweis: [nwJ(E(r.z.K), { p: r.z.p, n: r.z.n }, r.z.ende, { zwischen: true }), `${r.z.K} : 100 · ${pt(r.pb)} · ${r.z.n} = ${r.ZB}`, `${r.z.K} + ${r.ZB} = ${t(r.B)}`, MAX({ 'Angebot A': `${t(r.z.ende)} €`, 'Angebot B': `${t(r.B)} €` })] }); };
  // E: rückwärts, Probieren, Vergleichen.
  const anfang = () => { const z = ziehQ([1500, 2400, 3000, 4500, 6000], [2, 2.5, 3, 4], [4, 5, 6]);
    return zahl(Z(`Ein Kapital liegt ${z.n} Jahre lang zu ${pt(z.p)} % Zinsen im Jahr auf dem Konto. Die Zinsen bleiben auf dem Konto. Am Ende sind es ${g(z.ende)} €.`, 'Berechne das Anfangskapital. Runde auf ganze Euro.'), E(z.K), '€', [[Math.round((z.ende * (100 - z.n * z.p)) / 100000) * 1000, AG], [Math.round(z.ende / (1 + (z.n * z.p) / 100) / 1000) * 1000, ZL]],
      H('E', 'Aus Kₙ = K₀ · qⁿ wird K₀ = Kₙ : qⁿ. Teile das Endkapital n-mal durch den Zinsfaktor.'), { nachweis: [nwJ(E(z.K), { p: z.p, n: z.n }, z.ende, { rueck: true })] }, g); };
  const satzProbieren = () => { const z = ziehQ([2000, 2500, 4000, 5000], [3, 4, 5], [4, 5, 6]), lin = Math.round(((z.ende / 1000 - z.K) / z.K / z.n) * 10000) / 100;
    return auswahl(Z(`${z.K} € wachsen mit Zinseszinsen in ${z.n} Jahren auf ${g(z.ende)} €.`, 'Bestimme durch Probieren den Zinssatz.'), [opt(`${z.p} %`, true), opt(`${z.p - 1} %`, false, SV), opt(`${z.p + 1} %`, false, SV), opt(`${pt(lin)} %`, false, ZL)],
      H('E', 'Setze die Zinssätze nacheinander in Kₙ = K₀ · qⁿ ein und vergleiche mit dem Endkapital.'), { nachweis: [nwJ(E(z.K), { p: z.p, n: z.n }, z.ende, { zwischen: true }), FREI('Nur dieser Zinssatz führt auf das Endkapital.')] }); };
  const gleicheSumme = () => { const kn = kind(), [p, ps] = wahl([[3, [1, 2, 4, 5]], [4, [2, 3, 5, 6]], [3, [2, 2.5, 3.5, 4]], [2.5, [1, 2, 3, 4]]]), K = wahl([4000, 5000, 8000]), A = endkapital(E(K), Array(4).fill(p)).K, B = endkapital(E(K), ps).K;
    return auswahl(Z(`${kn} legt ${K} € für 4 Jahre an. Die Zinsen bleiben auf dem Konto. Angebot A zahlt jedes Jahr ${pt(p)} %. Angebot B zahlt nacheinander ${ps.map(pt).join(' %, ')} %. ${kn} sagt: „Beide Angebote bringen gleich viel, weil die Zinssätze zusammen ${pt(4 * p)} % ergeben.“`, 'Beurteile die Aussage. Die Beträge sind auf Cent gerundet.'),
      [opt(`Falsch. Angebot A führt zu ${g(A)} €, Angebot B zu ${g(B)} €.`, true), opt(`Stimmt. Beide Angebote führen zu ${g(E((K * (100 + 4 * p)) / 100))} €.`, false, PP), opt(`Stimmt. Beide Angebote führen zu ${g(A)} €.`, false, PP), opt('Falsch. Angebot B bringt mehr, weil der höchste Zinssatz auf das meiste Geld wirkt.', false, AG)],
      H('E', 'Schreibe jedes Angebot als Produkt von vier Zinsfaktoren und rechne beide aus.'), { nachweis: [nwJ(E(K), Array(4).fill(p), A, { zwischen: true }), nwJ(E(K), ps, B, { zwischen: true }), FREI('Die beiden Produkte der Zinsfaktoren sind verschieden.'), URTEIL(false)] }); };
  const gesamtProzent = () => { const r = suche(() => { const p = wahl([2, 3, 4, 5, 6]), n = wahl([4, 5, 6, 8]), X = endkapital(100000, Array(n).fill(p)).K, d = X - 100000, exakt = (1 + p / 100) ** n * 100 - 100; return { p, n, X, d, w: Math.round(exakt * 10) / 10, w2: Math.round(d / 100) / 10 }; }, (x) => x.w === x.w2);
    return zahl(Z(`Ein Kapital liegt ${r.n} Jahre lang zu ${r.p} % Zinsen im Jahr auf dem Konto. Die Zinsen bleiben auf dem Konto.`, 'Berechne, um wie viel Prozent das Kapital insgesamt wächst. Runde auf eine Stelle nach dem Komma.'), Math.round(r.w * 1000), '%', [[E(r.p * r.n), ZL], [Math.round(r.w * 1000) + 100000, FV]],
      H('E', 'Rechne mit einem Anfangskapital von 100 €. Der Zuwachs in Euro ist dann der Zuwachs in Prozent.'), { nachweis: [nwJ(100000, { p: r.p, n: r.n }, r.X, { zwischen: true }), `${t(r.X)} − 100 = ${t(r.d)}`, RUND(t(r.d), 1, pt(r.w))] }); };
  const fehlerFaktor = () => { const [kn, kn2] = zweiKinder(), K = wahl([2000, 3000, 5000]), p = wahl([3, 4, 5, 6]), n = wahl([3, 4, 5]);
    return auswahl(Z(`${kn} legt ${K} € für ${n} Jahre zu ${p} % Zinsen im Jahr an. Die Zinsen bleiben auf dem Konto. ${kn2} schreibt für das Endkapital: ${K} € · ${dez(p)}${hoch(n)}.`, 'Beschreibe den Fehler.'),
      [opt(`${kn2} hat die 1 im Zinsfaktor vergessen. Richtig ist ${K} € · ${q(p)}${hoch(n)}.`, true), opt(`${kn2} hat richtig gerechnet.`, false, FO), opt(`${kn2} darf nicht potenzieren. Richtig ist ${K} € · ${q(p)} · ${n}.`, false, ZL), opt(`${kn2} hat das Komma falsch gesetzt. Richtig ist ${K} € · ${pt((10 + p) / 10)}${hoch(n)}.`, false, PD)],
      H('E', 'Der Zinsfaktor ist größer als 1, weil das alte Kapital erhalten bleibt.'), { nachweis: [`1 + ${dez(p)} = ${q(p)}`, FREI('Der Zinsfaktor ist 1 plus Zinssatz durch 100.')] }); };

  sechs8(J2, 'F', [fortsetzen('F', [[1000, 10], [2000, 10], [3000, 10]], 3, 2), satzAusTab('F', F2, 2), zweiTabellen('F'), welcheTab('F'), urteilZuwachs, fortsetzen('F', [[4000, 10], [5000, 10], [6000, 10]], 3, 2)]);
  sechs8(J2, 'G', [fortsetzen('G', G3, 3, 1), satzAusTab('G', G2, 2), endeUndZinsen, welcheTab('G'), urteilDreissig, festOderWechsel]);
  sechs8(J2, 'M', [endeQ, faktorLuecken, zinsenQ, termWahl, vorteil, angebote]);
  sechs8(J2, 'E', [anfang, schwelle(2, true), satzProbieren, gleicheSumme, gesamtProzent, fehlerFaktor]);
}
