// Aufgaben zu 8.5.3 „Zinsrechnen“ (Lernziele Z1, Z2) und 8.5.4 „Monatszinsen. Tageszinsen“ (T1, T2) nach ADR 0072.
// Z1: Jahreszinsen berechnen. Z2: Kapital oder Zinssatz berechnen. T1: Zinsen für Monate. T2: Zinsen für Tage im Bankjahr mit 360 Tagen.
// F und G rechnen in der Dreisatztabelle (Prozent und Geld, Zeit und Zinsen) mit ganzen Euro, ab M mit der Zinsformel und dem Taschenrechner.
// Nur E zählt die Zinstage zwischen zwei Daten. Geld wird auf Cent gerundet, der Auftrag nennt die Stelle.

import { wahl, suche, Z, opt, auswahl, kind, zweiKinder, H, FREI, E, t, g, lo, fl, zahl, luecken, LK, PF, dreisatz, mitEinheit, dbild, TAB, WERT, URTEIL, S, pt, prozentZahlen, pTabelle, pTabBild, nwW, nwP, nwG, RUND, MAX,
  sechs8, HEFT8, tabelle, L, PW, GW, AG, FV, SV, FR, PD, PP, RA, ZE, ZV, ZM, ZT, zinsen } from './8-5-zinsen.mjs';

const KZ = { e: '€', kopf: 'Geld', geld: true };
const ZW = 'dreisatz-zwischenwert', FH = 'dreisatz-falsch-herum', RV = 'relativ-absolut-verwechselt';
const KS = { F: [200, 300, 400, 500, 600, 800, 1000, 1200], G: [300, 500, 700, 900, 1200, 1500, 2500, 3500], M: [1250, 1800, 2400, 3600, 4500, 6400], E: [1850, 2750, 3640, 4825, 7260] };
const PSZ = { F: [1, 2, 5, 10], G: [2, 3, 4, 6], M: [1.5, 2.5, 1.25, 3.5, 0.75, 2.25], E: [1.75, 2.75, 0.85, 3.25, 1.35] };
const KONTO = ['Sparkonto', 'Konto', 'Sparbuch'];
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
// Rechnung im Nachweis: genau oder auf Cent gerundet.
const nwZ = (rechnung, r) => (r.genau ? `${rechnung} = ${t(r.Z)}` : RUND(rechnung, 2, t(r.Z)));
const rund = (r) => (r.genau ? '' : ' Runde auf Cent.');
const lz = (v, fehler) => [lo(v, g), fl(v, fehler, g)];
// Zahlen für F und G: ganze Euro bei den Zinsen und im Zwischenschritt.
const zFG = (n, ps, Gs) => suche(() => prozentZahlen(n, KZ, { ps: ps ?? PSZ[n], Gs: Gs ?? KS[n] }), (z) => z.W % 1000 === 0 && z.Wm % 1000 === 0 && z.G % 100000 === 0);
// Lage: Sparen oder Kredit.
const lage = (art) => { const kn = kind(), konto = wahl(KONTO);
  return art === 'kredit' ? { kn, kredit: true, a: (K) => `${kn} leiht sich ${K} € von der Bank.`, b: (p) => `Der Kredit kostet ${p} % Zinsen im Jahr.`, gw: 'Der Kredit' }
    : { kn, kredit: false, a: (K) => `${kn} hat ${K} € auf dem ${konto}.`, b: (p) => `Die Bank zahlt ${p} % Zinsen im Jahr.`, gw: 'Das Guthaben' }; };
const tx = (n, Lg, z) => S(n, Lg.a(g(z.G)), Lg.b(pt(z.p)));

// ====================== 8.5.3 Zinsrechnen ======================
export function zinsen8() {
  const Z1 = '8.5.3-Z1', Z2 = '8.5.3-Z2';

  // ---------- Z1: Jahreszinsen ----------
  const hZ = (n, Lg, z) => H(n, `${Lg.gw} gehört zu 100 %. Die Zinsen sind ein Teil davon.`, '2 % Zinsen für 300 €: 1 % sind 3 €, 2 % sind 6 €.', `Rechne erst ${z.m} % aus. Rechne dann auf ${pt(z.p)} %.`);
  const fJ = n => (n === 'F' ? 'Berechne die Zinsen für ein Jahr.' : 'Berechne die Jahreszinsen.');
  const fZ = (z) => [[E(z.p), PW], [z.Wm, ZW], [z.G + z.W, ZE], [z.W * 10, PD]];
  const tabZ = (n, pfeile, art, ps) => () => { const Lg = lage(art), z = zFG(n, ps); return pTabelle(KZ, z, Z(tx(n, Lg, z), 'Ergänze die Tabelle.'), 'W', pfeile, hZ(n, Lg, z)); };
  const bildZ = (n, art) => () => { const Lg = lage(art), z = zFG(n);
    return zahl(Z(tx(n, Lg, z), fJ(n)), z.W, '€', fZ(z), hZ(n, Lg, z), { bild: pTabBild(KZ, z, 'W'), nachweis: [nwW(z)] }, g); };
  const plainZ = (n, art) => () => { const Lg = lage(art), z = zFG(n);
    return zahl(Z(tx(n, Lg, z), fJ(n)), z.W, '€', fZ(z), hZ(n, Lg, z), { nachweis: [nwW(z)] }, g); };
  const beidesZ = (n, art, mitBild) => () => { const Lg = lage(art), z = zFG(n), N = z.G + z.W;
    return luecken(Z(tx(n, Lg, z), Lg.kredit ? `Nach einem Jahr zahlt ${Lg.kn} alles zurück.` : null, Lg.kredit ? 'Berechne die Zinsen und die Rückzahlung.' : 'Berechne die Zinsen und das Guthaben nach einem Jahr.', 'Zinsen: {{z}} €', Lg.kredit ? 'Rückzahlung: {{n}} €' : 'Guthaben nach einem Jahr: {{n}} €'),
      { z: lz(z.W, [[E(z.p), PW], [N, ZE]]), n: lz(N, [[z.W, ZE], [z.G + E(z.p), PW]]) },
      H(n, `${Lg.gw} gehört zu 100 %. Die Zinsen kommen dazu.`, '2 % Zinsen für 300 € sind 6 €. Nach einem Jahr sind es 306 €.', 'Berechne erst die Zinsen. Addiere sie dann.'), { ...(mitBild ? { bild: pTabBild(KZ, z, 'W') } : {}), nachweis: [nwW(z), `${t(z.G)} + ${t(z.W)} = ${t(N)}`] }); };
  const rolleZ = () => { const Lg = lage(), z = zFG('F');
    return auswahl(Z(tx('F', Lg, z), `Nach einem Jahr gibt es ${g(z.W)} € Zinsen.`, 'Entscheide, welche Angabe der Zinssatz ist.'), [opt(`${pt(z.p)} %`, true), opt(`${g(z.G)} €`, false, GW), opt(`${g(z.W)} €`, false, PW)],
      H('F', 'Der Zinssatz steht in Prozent. Die Zinsen stehen in Euro.', '300 € zu 2 %: Der Zinssatz ist 2 %. Die Zinsen sind 6 €.', 'Suche die Angabe mit dem Prozentzeichen.'), { bild: pTabBild(KZ, z, 'W', { voll: true }), nachweis: [nwW(z), FREI('Der Zinssatz ist die Angabe in Prozent.')] }); };
  const urteilZ = (n) => () => { const Lg = lage(), z = zFG(n), N = z.G + z.W, bild = pTabBild(KZ, z, 'W', { voll: true });
    if (n === 'F') return auswahl(Z(tx(n, Lg, z), `${Lg.kn} sagt: „Ich bekomme ${pt(z.p)} € Zinsen.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es sind ${g(z.W)} € Zinsen.`, true), opt('Stimmt.', false, PW), opt(`Falsch. Es sind ${g(z.Wm)} € Zinsen.`, false, ZW)], hZ(n, Lg, z), { bild, nachweis: [nwW(z), URTEIL(false)] });
    return auswahl(Z(tx(n, Lg, z), `${Lg.kn} sagt: „Nach einem Jahr habe ich ${g(z.G + E(z.p))} €.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Nach einem Jahr sind es ${g(N)} €.`, true), opt('Stimmt.', false, PW), opt(`Falsch. Nach einem Jahr sind es ${g(z.W)} €.`, false, ZE)],
      H(n, 'Die Zinsen sind ein Teil vom Guthaben. Sie kommen nach einem Jahr dazu.', '2 % Zinsen für 300 € sind 6 €. Nach einem Jahr sind es 306 €.', 'Berechne erst die Zinsen in Euro. Addiere sie dann.'), { bild, nachweis: [nwW(z), `${t(z.G)} + ${t(z.W)} = ${t(N)}`, URTEIL(false)] }); };
  const dreiKonten = () => { const p = wahl([2, 5, 10]), Ks = suche(() => [wahl([200, 300, 400]), wahl([500, 600, 800]), wahl([1000, 1200, 1500, 2000])], (l) => l.every((K) => Number.isInteger((K * p) / 100)));
    return tabelle(Z(`Eine Bank zahlt ${p} % Zinsen im Jahr.`, 'Ergänze die Tabelle.'), ['Guthaben in €', 'Zinsen für ein Jahr in €'], Ks.map((K, i) => [K, L('abc'[i])]), Object.fromEntries(Ks.map((K, i) => ['abc'[i], lz(E((K * p) / 100), [[E(p), PW], [E(K + (K * p) / 100), ZE]])])),
      H('F', 'Das Guthaben gehört zu 100 %. Die Zinsen sind ein Teil davon.', '10 % Zinsen für 300 €: 300 € : 10 = 30 €.', { 10: 'Teile das Guthaben durch 10.', 5: 'Teile das Guthaben durch 10. Halbiere dann.', 2: 'Teile das Guthaben durch 100. Verdopple dann.' }[p]), { nachweis: Ks.map((K) => `${K} : 100 · ${p} = ${(K * p) / 100}`) }); };
  const rechnungZ = () => { const Lg = lage('kredit'), z = zFG('G');
    return auswahl(Z(tx('G', Lg, z), 'Wähle die passende Rechnung für die Jahreszinsen.'), [opt(`${g(z.G)} € : 100 · ${z.p}`, true), opt(`${g(z.G)} € : ${z.p} · 100`, false, GW), opt(`${g(z.G)} € · ${z.p}`, false, PD)], hZ('G', Lg, z), { nachweis: [nwW(z), FREI('Die Jahreszinsen sind der Prozentwert: Kapital durch 100 mal Zinssatz.')] }); };
  const werMehr = () => { const [k1, k2] = zweiKinder(), r = suche(() => { const A = wahl([800, 900, 1200, 1500]), B = wahl([300, 400, 500, 600]), pa = wahl([2, 3]), pb = wahl([4, 5, 6]); return { A, B, pa, pb, za: (A * pa) / 100, zb: (B * pb) / 100 }; }, (x) => Number.isInteger(x.za) && Number.isInteger(x.zb) && x.za > x.zb);
    return auswahl(Z(`${k1} hat ${r.A} € zu ${r.pa} % Zinsen auf dem Konto.`, `${k2} hat ${r.B} € zu ${r.pb} % Zinsen auf dem Konto.`, 'Entscheide, wer in einem Jahr mehr Zinsen bekommt.'), [opt(`${k1} mit ${r.za} €`, true), opt(`${k2} mit ${r.zb} €`, false, RV), opt('Beide bekommen gleich viele Zinsen.', false)],
      H('G', 'Vergleiche die Zinsen in Euro und nicht die Zinssätze.', '2 % Zinsen für 300 € sind 6 €.', 'Berechne für jedes Konto die Jahreszinsen. Vergleiche dann.'), { nachweis: [`${r.A} : 100 · ${r.pa} = ${r.za}`, `${r.B} : 100 · ${r.pb} = ${r.zb}`, MAX({ [k1]: `${r.za} €`, [k2]: `${r.zb} €` })] }); };
  // Ab M: Zinsformel, Dezimalzahlen, Taschenrechner.
  const hF = (n) => H(n, 'Die Jahreszinsen berechnest du mit Z = K · p : 100.', 'Setze das Kapital für K und den Zinssatz für p ein.');
  const jahrM = (n, art) => () => { const Lg = lage(art), K = wahl(KS[n]), p = wahl(PSZ[n]), r = zinsen(E(K), p);
    return zahl(Z(S(n, Lg.a(K), Lg.b(pt(p))), `Berechne die Jahreszinsen.${rund(r)}`), r.Z, '€', [[r.ab, RA], [r.Z * 10, PD], [E(K) + r.Z, ZE]], hF(n), { nachweis: [nwZ(`${K} : 100 · ${pt(p)}`, r)] }, g); };
  const genauJ = (n, Ks, ps) => suche(() => { const K = wahl(Ks ?? KS[n]), p = wahl(ps ?? PSZ[n]), r = zinsen(E(K), p); return { K, p, r, Zs: r.Z }; }, (x) => x.r.genau);
  const beidesM = () => { const Lg = lage('kredit'), { K, p, Zs } = genauJ('M'), N = E(K) + Zs;
    return luecken(Z(`${Lg.a(K)} ${Lg.b(pt(p))} Nach einem Jahr zahlt ${Lg.kn} alles zurück.`, 'Berechne die Zinsen und die Rückzahlung.', 'Zinsen: {{z}} €', 'Rückzahlung: {{n}} €'), { z: lz(Zs, [[Zs * 10, PD], [N, ZE]]), n: lz(N, [[Zs, ZE], [E(K) + E(p), PW]]) }, hF('M'), { nachweis: [`${K} : 100 · ${pt(p)} = ${t(Zs)}`, `${K} + ${t(Zs)} = ${t(N)}`] }); };
  const formelZ = () => { const Lg = lage(), { K, p, Zs } = genauJ('M');
    return luecken(Z(`${Lg.a(K)} ${Lg.b(pt(p))}`, 'Ergänze die Zinsformel für die Jahreszinsen.', 'Z = {{k}} € · {{p}} : 100', 'Z = {{z}} €'), { k: [K, []], p: [lo(E(p)), []], z: lz(Zs, [[Zs * 10, PD], [Zs * 100, PD]]) }, hF('M'),
      { nachweis: [WERT(String(K), { luecke: 'k' }), WERT(pt(p), { luecke: 'p' }), `${K} · ${pt(p)} : 100 = ${t(Zs)}`] }); };
  const fehlerZ = () => { const [kn, kn2] = zweiKinder(), r = suche(() => { const K = wahl([1200, 1600, 1800, 2400]), p = wahl([1.5, 2.5, 3.5]); return { K, p, Zs: zinsen(E(K), p).Z, x: K * p, y: (K * 100) / p }; }, (x) => Number.isInteger(x.y));
    return auswahl(Z(`${kn} hat ${r.K} € auf dem Sparkonto. Die Bank zahlt ${pt(r.p)} % Zinsen im Jahr. ${kn2} rechnet: ${r.K} € · ${pt(r.p)} = ${r.x} €.`, 'Beschreibe den Fehler.'),
      [opt(`${kn2} hat nicht durch 100 geteilt. Richtig sind ${g(r.Zs)} € Zinsen.`, true), opt(`${kn2} hat richtig gerechnet.`, false, PD), opt(`${kn2} muss durch ${pt(r.p)} teilen. Richtig sind ${r.y / 100} € Zinsen.`, false, GW), opt(`${kn2} muss das Kapital addieren. Richtig sind ${g(E(r.K) + r.Zs)} € Zinsen.`, false, ZE)],
      hF('M'), { nachweis: [`${r.K} : 100 · ${pt(r.p)} = ${t(r.Zs)}`, FREI('Die richtige Rechnung teilt durch 100.')] }); };
  const praemie = () => { const kn = kind(), r = suche(() => { const K = wahl([1500, 1800, 2400, 3000]), pa = wahl([2, 2.5, 3]), pb = pa - wahl([0.5, 1]), bonus = wahl([10, 15, 20, 25]), A = (K * pa) / 100, x = (K * pb) / 100; return { K, pa, pb, bonus, A, x, B: x + bonus }; }, (x) => Number.isInteger(x.A * 100) && Number.isInteger(x.x * 100) && x.A !== x.B);
    const besser = r.A > r.B ? 'A' : 'B', f = (v) => g(E(v));
    return auswahl(Z(`${kn} möchte ${r.K} € für ein Jahr anlegen. Angebot A: ${pt(r.pa)} % Zinsen. Angebot B: ${pt(r.pb)} % Zinsen und ${r.bonus} € Prämie.`, 'Entscheide, welches Angebot mehr Geld bringt.'),
      [opt(`Angebot A mit ${f(r.A)} €`, besser === 'A', besser === 'A' ? undefined : RV), opt(`Angebot B mit ${f(r.B)} €`, besser === 'B', besser === 'B' ? undefined : SV), opt('Beide Angebote bringen gleich viel.', false), opt(`Angebot B mit ${f(r.x)} €`, false, SV)],
      H('M', 'Berechne für jedes Angebot, wie viel Euro es nach einem Jahr bringt.', 'Bei Angebot B kommt die Prämie zu den Zinsen dazu.'), { nachweis: [`${r.K} : 100 · ${pt(r.pa)} = ${pt(r.A)}`, `${r.K} : 100 · ${pt(r.pb)} = ${pt(r.x)}`, `${pt(r.x)} + ${r.bonus} = ${pt(r.B)}`, MAX({ 'Angebot A': `${pt(r.A)} €`, 'Angebot B': `${pt(r.B)} €` })] }); };
  const zweiKonten = () => { const kn = kind(), a = genauJ('E', [1500, 2400, 3200, 4800], [1.5, 2.25, 1.75]), b = suche(() => genauJ('E', [1200, 2000, 3600, 5600], [2.5, 3.25, 0.75]), (x) => x.K !== a.K), S2 = a.Zs + b.Zs;
    return zahl(Z(`${kn} hat zwei Konten. Auf dem ersten Konto liegen ${a.K} € zu ${pt(a.p)} % Zinsen im Jahr. Auf dem zweiten Konto liegen ${b.K} € zu ${pt(b.p)} % Zinsen im Jahr.`, 'Berechne die Jahreszinsen für beide Konten zusammen.'), S2, '€',
      [[a.Zs, SV], [b.Zs, SV], [Math.round((a.K + b.K) * (a.p + b.p) * 10), PP]], H('E', 'Jedes Konto hat sein eigenes Kapital und seinen eigenen Zinssatz. Rechne die Zinsen einzeln aus.'), { nachweis: [`${a.K} : 100 · ${pt(a.p)} = ${t(a.Zs)}`, `${b.K} : 100 · ${pt(b.p)} = ${t(b.Zs)}`, `${t(a.Zs)} + ${t(b.Zs)} = ${t(S2)}`] }, g); };
  const urteilEnd = () => { const [kn, kn2] = zweiKinder(), { K, p, Zs } = genauJ('E', [1800, 2400, 3600, 4800], [6.5, 7.5, 5.25, 8.5]), N = E(K) + Zs;
    return auswahl(Z(`${kn} leiht sich ${K} € für ein Jahr. Der Kredit kostet ${pt(p)} % Zinsen im Jahr. ${kn2} sagt: „Nach einem Jahr zahlt ${kn} ${g(Zs)} € zurück.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. ${g(Zs)} € sind nur die Zinsen. Zurück gehen ${g(N)} €.`, true), opt('Stimmt.', false, ZE), opt(`Falsch. Zurück gehen ${g(E(K) + E(p))} €.`, false, PW), opt(`Falsch. Die Zinsen sind ${g(Zs * 10)} €.`, false, PD)],
      H('E', 'Bei einem Kredit zahlt man das geliehene Geld und die Zinsen zurück.'), { nachweis: [`${K} : 100 · ${pt(p)} = ${t(Zs)}`, `${K} + ${t(Zs)} = ${t(N)}`, URTEIL(false)] }); };
  const doppelt = () => { const kn = kind(), r = suche(() => { const K = wahl([1600, 2400, 3200, 4800]), p = wahl([1.25, 1.5, 1.75, 2.25]); return { K, p, a: (K * p) / 100, b: (K * p) / 50 }; }, (x) => Number.isInteger(x.a));
    return auswahl(Z(`${kn} hat ${r.K} € angelegt. ${kn} sagt: „Bei ${pt(2 * r.p)} % bekomme ich doppelt so viele Jahreszinsen wie bei ${pt(r.p)} %.“`, 'Beurteile die Aussage.'),
      [opt(`Stimmt. Bei ${pt(r.p)} % sind es ${r.a} €, bei ${pt(2 * r.p)} % sind es ${r.b} €.`, true), opt(`Falsch. Bei ${pt(2 * r.p)} % sind es nur ${pt(r.p)} € mehr.`, false, PW), opt('Falsch. Die Jahreszinsen hängen nur vom Kapital ab.', false, ZV), opt(`Falsch. Bei ${pt(2 * r.p)} % sind es ${r.a * 4} €.`, false, FR)],
      H('E', 'In Z = K · p : 100 steht p als Faktor. Prüfe mit beiden Zinssätzen.'), { nachweis: [`${r.K} : 100 · ${pt(r.p)} = ${r.a}`, `${pt(r.p)} · 2 = ${pt(2 * r.p)}`, `${r.K} : 100 · ${pt(2 * r.p)} = ${r.b}`, URTEIL(true)] }); };
  const erhoehung = () => { const r = suche(() => { const K = wahl([2400, 3600, 4800, 6400]), a = wahl([1.5, 2, 2.25]), d = wahl([0.25, 0.5, 0.75]); return { K, a, b: a + d, d, X: (K * d) / 100, alt: (K * a) / 100, neu: (K * (a + d)) / 100 }; }, (x) => Number.isInteger(x.X));
    return zahl(Z(`Auf einem Konto liegen ${r.K} €. Die Bank erhöht den Zinssatz von ${pt(r.a)} % auf ${pt(r.b)} %.`, 'Berechne, wie viel Euro Jahreszinsen es jetzt mehr gibt.'), E(r.X), '€', [[E(r.neu), FV], [E(r.d), PW], [E(r.alt), FV]],
      H('E', 'Nur der Unterschied der beiden Zinssätze bringt mehr Zinsen.'), { nachweis: [`${pt(r.b)} − ${pt(r.a)} = ${pt(r.d)}`, `${r.K} : 100 · ${pt(r.d)} = ${r.X}`] }, g); };
  const kreditVergleich = () => { const kn = kind(), r = suche(() => { const K = wahl([2000, 3000, 4000, 5000]), pa = wahl([6.5, 7, 7.5]), pb = pa - wahl([0.5, 0.75, 1]), geb = wahl([20, 25, 30, 35]), A = (K * pa) / 100, x = (K * pb) / 100; return { K, pa, pb, geb, A, x, B: x + geb }; }, (x) => Number.isInteger(x.A * 100) && Number.isInteger(x.x * 100) && x.A !== x.B);
    const besser = r.A < r.B ? 'A' : 'B', f = (v) => g(E(v));
    return auswahl(Z(`${kn} braucht für ein Jahr einen Kredit über ${r.K} €. Kredit A kostet ${pt(r.pa)} % Zinsen. Kredit B kostet ${pt(r.pb)} % Zinsen und einmal ${r.geb} € Gebühr.`, 'Entscheide, welcher Kredit weniger kostet.'),
      [opt(`Kredit A mit ${f(r.A)} €`, besser === 'A', besser === 'A' ? undefined : SV), opt(`Kredit B mit ${f(r.B)} €`, besser === 'B', besser === 'B' ? undefined : RV), opt(`Kredit B mit ${f(r.x)} €`, false, SV), opt('Beide Kredite kosten gleich viel.', false)],
      H('E', 'Vergleiche die Kosten in Euro. Bei Kredit B kommt die Gebühr zu den Zinsen dazu.'), { nachweis: [`${r.K} : 100 · ${pt(r.pa)} = ${pt(r.A)}`, `${r.K} : 100 · ${pt(r.pb)} = ${pt(r.x)}`, `${pt(r.x)} + ${r.geb} = ${pt(r.B)}`, MAX({ 'Kredit A': `${pt(r.A)} €`, 'Kredit B': `${pt(r.B)} €` }, { min: true })] }); };

  sechs8(Z1, 'F', [tabZ('F', 'fest', null, [1, 2]), bildZ('F'), beidesZ('F', null, true), rolleZ, urteilZ('F'), dreiKonten]);
  sechs8(Z1, 'G', [tabZ('G', 'luecke'), plainZ('G', 'kredit'), beidesZ('G', null, true), rechnungZ, urteilZ('G'), werMehr]);
  sechs8(Z1, 'M', [jahrM('M'), beidesM, formelZ, jahrM('M', 'kredit'), fehlerZ, praemie]);
  sechs8(Z1, 'E', [jahrM('E'), zweiKonten, urteilEnd, doppelt, erhoehung, kreditVergleich]);

  // ---------- Z2: Kapital oder Zinssatz ----------
  const wK = (n) => (n === 'F' ? 'Guthaben' : 'Kapital');
  const tk = (n, kn, z) => S(n, `${kn} bekommt in einem Jahr ${g(z.W)} € Zinsen.`, `Der Zinssatz ist ${pt(z.p)} %.`);
  const hK = (n, z) => H(n, `Die Zinsen gehören zum Zinssatz. Das ${wK(n)} gehört zu 100 %.`, '6 € Zinsen bei 2 %: 1 % sind 3 €, 100 % sind 300 €.', `Rechne erst auf ${z.m} %. Rechne dann auf 100 %.`);
  const fK = (z) => [[z.Wm, ZW], [z.G + z.W, ZE], [(z.W * z.p) / 100, GW], [z.G / 10, PD]];
  const kapTab = (n, pfeile, ps) => () => { const z = zFG(n, ps); return pTabelle(KZ, z, Z(tk(n, kind(), z), 'Ergänze die Tabelle.'), 'G', pfeile, hK(n, z)); };
  const kapBild = (n) => () => { const z = zFG(n);
    return zahl(Z(tk(n, kind(), z), `Berechne das ${wK(n)}.`), z.G, '€', fK(z), hK(n, z), { bild: pTabBild(KZ, z, 'G'), nachweis: [nwG(z)] }, g); };
  const kapZahl = (art) => () => { const z = zFG('G');
    return zahl(Z(art === 'kredit' ? S('G', `Ein Kredit kostet im Jahr ${g(z.W)} € Zinsen.`, `Der Zinssatz ist ${z.p} %.`) : tk('G', kind(), z), art === 'kredit' ? 'Berechne, wie hoch der Kredit ist.' : 'Berechne das Kapital.'), z.G, '€', fK(z), hK('G', z), { nachweis: [nwG(z)] }, g); };
  const zS = (n) => suche(() => zFG(n, n === 'F' ? [2, 5, 10] : [2, 3, 4, 6]), (z) => z.W !== z.G / 100);
  const satzZeilen = (z, letzte) => [[`${g(z.G)} €`, '100 %'], [`${g(z.G / 100)} €`, '1 %'], [`${g(z.W)} €`, letzte]];
  const hS = (n) => H(n, `Das ${wK(n)} gehört zu 100 %. ${n === 'F' ? 'Suche die Prozente für die Zinsen.' : 'Suche den Prozentsatz für die Zinsen.'}`, '300 € bringen 6 € Zinsen: 1 % sind 3 €. 6 € sind 2 %.', 'Berechne erst 1 % in Euro. Prüfe dann, wie oft der Wert in die Zinsen passt.');
  const ts = (n, kn, z) => S(n, `${kn} hat ${g(z.G)} € auf dem ${wahl(KONTO)}.`, `Nach einem Jahr gibt es ${g(z.W)} € Zinsen.`);
  const satzTab = (n) => () => { const z = zS(n);
    return dreisatz(Z(ts(n, kind(), z), 'Ergänze die Tabelle.'), ['Geld', 'Prozent'], satzZeilen(z, mitEinheit(LK('p', E(z.p), [[z.W, PW], [z.G / z.p / 100, FH]]), '%')),
      [n === 'F' ? [': 100', ': 100'] : [PF(':', 'pl1', 100), PF(':', 'pr1', 100)], [PF('·', 'pl2', z.p), PF('·', 'pr2', z.p)]], hS(n), { nachweis: [TAB('prop')] }); };
  const satzBild = () => { const z = zS('G');
    return zahl(Z(ts('G', kind(), z), 'Berechne den Zinssatz.'), E(z.p), '%', [[z.W, PW], [(z.G * 100) / z.W, GW], [E(z.p) * 10, PD]], hS('G'), { bild: dbild(['Geld', 'Prozent'], satzZeilen(z, { luecke: 'a', einheit: '%' }), [[': 100', ': 100'], [null, null]]), nachweis: [nwP(z)] }); };
  const rechnungK = () => { const z = zFG('F');
    return auswahl(Z(tk('F', kind(), z), 'Entscheide, welche Rechnung zum Guthaben führt.'), [opt(`${g(z.W)} € : ${z.p} · 100`, true), opt(`${g(z.W)} € : 100 · ${z.p}`, false, GW), opt(`${g(z.W)} € · ${z.p}`, false, FR)], hK('F', z), { bild: pTabBild(KZ, z, 'G'), nachweis: [nwG(z), FREI('Von den Zinsen geht es zurück auf 100 %.')] }); };
  const urteilK = (n) => () => { const kn = kind(), [, kn2] = zweiKinder(), z = suche(() => zFG(n), (x) => x.W * 10 !== x.G), X = z.W * 10;
    return auswahl(Z(tk(n, kn, z), `${kn2 === kn ? 'Ein Freund' : kn2} sagt: „Dann sind ${g(X)} € auf dem Konto.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Auf dem Konto sind ${g(z.G)} €.`, true), opt('Stimmt.', false, GW), opt(`Falsch. Auf dem Konto sind ${g(z.G + z.W)} €.`, false, ZE)], hK(n, z), { bild: pTabBild(KZ, z, 'G', { voll: true }), nachweis: [nwG(z), URTEIL(false)] }); };
  const werMehrK = () => { const [k1, k2] = zweiKinder(), r = suche(() => { const A = wahl([600, 800, 900, 1200]), B = wahl([400, 500, 700, 1000]), pa = wahl([2, 3]), pb = wahl([4, 5, 6]); return { A, B, pa, pb, za: (A * pa) / 100, zb: (B * pb) / 100 }; }, (x) => Number.isInteger(x.za) && Number.isInteger(x.zb) && x.za < x.zb && x.A > x.B);
    return auswahl(Z(`${k1} bekommt bei ${r.pa} % im Jahr ${r.za} € Zinsen.`, `${k2} bekommt bei ${r.pb} % im Jahr ${r.zb} € Zinsen.`, 'Entscheide, wer mehr Geld auf dem Konto hat.'), [opt(`${k1} mit ${r.A} €`, true), opt(`${k2} mit ${r.B} €`, false, RV), opt('Beide haben gleich viel Geld.', false)],
      H('G', 'Mehr Zinsen heißt nicht immer mehr Kapital. Rechne für beide zurück auf 100 %.', '6 € Zinsen bei 2 %: 1 % sind 3 €, 100 % sind 300 €.', 'Teile die Zinsen durch den Zinssatz. Rechne dann mal 100.'), { nachweis: [`${r.za} : ${r.pa} · 100 = ${r.A}`, `${r.zb} : ${r.pb} · 100 = ${r.B}`, MAX({ [k1]: `${r.A} €`, [k2]: `${r.B} €` })] }); };
  // Ab M: umgestellte Zinsformel.
  const hU = (n) => H(n, 'Aus Z = K · p : 100 wird K = Z · 100 : p und p = Z · 100 : K.', 'Prüfe zuerst, ob das Kapital oder der Zinssatz gesucht ist.');
  const kapM = () => { const { K, p, Zs } = genauJ('M');
    return zahl(Z(`Ein ${wahl(KONTO)} bringt in einem Jahr ${g(Zs)} € Zinsen. Der Zinssatz ist ${pt(p)} %.`, 'Berechne das Kapital.'), E(K), '€', [[E(K) + Zs, ZE], [E(K) / 10, PD], [Math.round((Zs * p) / 100), GW]], hU('M'), { nachweis: [`${t(Zs)} · 100 : ${pt(p)} = ${K}`] }, g); };
  const satzM = () => { const kn = kind(), { K, p, Zs } = genauJ('M');
    return zahl(Z(`${kn} hat ${K} € angelegt und bekommt nach einem Jahr ${g(Zs)} € Zinsen.`, 'Berechne den Zinssatz.'), E(p), '%', [[E(p) * 10, PD], [Zs, PW], [Math.round((E(K) * 1000) / Zs), GW]], hU('M'), { nachweis: [`${t(Zs)} · 100 : ${K} = ${pt(p)}`] }); };
  const rueckM = () => { const kn = kind(), r = suche(() => { const K = wahl([1500, 2000, 2500, 3000, 4500]), p = wahl([4, 5, 6, 8]); return { K, p, R: (K * (100 + p)) / 100 }; }, (x) => Number.isInteger(x.R));
    return zahl(Z(`${kn} zahlt für einen Kredit nach einem Jahr ${r.R} € zurück. Darin stecken ${r.p} % Zinsen.`, HEFT8, 'Berechne, wie hoch der Kredit war.'), E(r.K), '€', [[Math.round(r.R * (100 - r.p) * 10), AG], [Math.round(r.R * r.p * 10), FV], [E(r.R - r.p), PW]],
      H('M', 'Die Rückzahlung gehört zu 100 % + p %. Der Kredit gehört zu 100 %.', 'Teile die Rückzahlung durch den Faktor, zum Beispiel durch 1,05 bei 5 % Zinsen.'), { nachweis: [`100 + ${r.p} = ${100 + r.p}`, `${r.R} : ${100 + r.p} · 100 = ${r.K}`] }, g); };
  const formelK = () => { const { K, p, Zs } = genauJ('M', [1600, 2400, 3200, 4800], [1.25, 2.5, 3.75]);
    return luecken(Z(`Ein Konto bringt bei ${pt(p)} % Zinsen im Jahr ${g(Zs)} € Zinsen.`, 'Ergänze die Rechnung für das Kapital.', 'K = {{z}} € · 100 : {{p}}', 'K = {{k}} €'), { z: [lo(Zs, g), []], p: [lo(E(p)), []], k: lz(E(K), [[E(K) / 10, PD], [E(K) + Zs, ZE]]) }, hU('M'),
      { nachweis: [WERT(t(Zs), { luecke: 'z' }), WERT(pt(p), { luecke: 'p' }), `${t(Zs)} · 100 : ${pt(p)} = ${K}`] }); };
  const tabM = () => { const [a, b, c] = suche(() => [genauJ('M', [1200, 1800, 2400], [1.5, 2.5]), genauJ('M', [3200, 4000, 4800], [1.25, 0.75, 2.25]), genauJ('M', [1600, 3600, 5600], [3.5, 4.5, 2.75])], (l) => new Set(l.flatMap((x) => [x.K, x.p, x.Zs / 1000])).size === 9);
    return tabelle(Z('Die Tabelle zeigt drei Sparkonten nach einem Jahr.', 'Ergänze die Tabelle.'), ['Kapital in €', 'Zinssatz in %', 'Jahreszinsen in €'], [[a.K, pt(a.p), L('a')], [L('b'), pt(b.p), g(b.Zs)], [c.K, L('c'), g(c.Zs)]],
      { a: lz(a.Zs, [[a.Zs * 10, PD]]), b: lz(E(b.K), [[E(b.K) / 10, PD]]), c: [lo(E(c.p)), fl(E(c.p), [[E(c.p) * 10, PD]])] }, hU('M'), { nachweis: [`${a.K} : 100 · ${pt(a.p)} = ${t(a.Zs)}`, `${t(b.Zs)} · 100 : ${pt(b.p)} = ${b.K}`, `${t(c.Zs)} · 100 : ${c.K} = ${pt(c.p)}`] }); };
  const fehlerK = () => { const kn = kind(), r = suche(() => { const Zi = wahl([40, 60, 80, 120]), p = wahl([1.5, 2.5, 1.25]); return { Zi, p, K: (Zi * 100) / p, x: (Zi * p) / 100, y: Zi * p }; }, (x) => Number.isInteger(x.K) && Number.isInteger(x.x * 100) && x.K < 10000);
    return auswahl(Z(`Ein Konto bringt bei ${pt(r.p)} % Zinsen im Jahr ${r.Zi} € Zinsen. ${kn} sucht das Kapital und rechnet: ${r.Zi} € · ${pt(r.p)} : 100 = ${g(E(r.x))} €.`, 'Beschreibe den Fehler.'),
      [opt(`${kn} hat Prozent von den Zinsen berechnet. Richtig ist ${r.Zi} € · 100 : ${pt(r.p)} = ${r.K} €.`, true), opt(`${kn} hat richtig gerechnet.`, false, GW), opt(`${kn} darf nicht durch 100 teilen. Das Kapital ist ${g(E(r.y))} €.`, false, PD), opt(`${kn} muss die Zinsen addieren. Das Kapital ist ${g(E(r.Zi + r.x))} €.`, false, ZE)],
      hU('M'), { nachweis: [`${r.Zi} · 100 : ${pt(r.p)} = ${r.K}`, FREI('Das Kapital ist der Grundwert: Zinsen mal 100 durch Zinssatz.')] }); };
  const satzRund = () => { const kn = kind(), r = suche(() => { const K = wahl([1850, 2350, 2750, 3640]), Zi = wahl([28, 37, 46, 52, 64, 75]), genau = (Zi * 100) / K; return { K, Zi, genau, p: Math.round(genau * 100) / 100 }; }, (x) => !Number.isInteger(x.genau * 1000) && x.p >= 0.8 && x.p <= 3.5);
    return zahl(Z(`${kn} bekommt für ${r.K} € nach einem Jahr ${r.Zi} € Zinsen.`, 'Berechne den Zinssatz. Runde auf zwei Stellen nach dem Komma.'), Math.round(r.p * 1000), '%', [[Math.floor(r.genau * 100) * 10, RA], [Math.round(r.p * 10000), PD], [Math.round((r.K * 1000) / r.Zi / 10) * 10, GW]], hU('E'), { nachweis: [RUND(`${r.Zi} : ${r.K} · 100`, 2, pt(r.p))] }); };
  const zielK = () => { const kn = kind(), r = suche(() => { const Zi = wahl([90, 120, 150, 180, 210]), p = wahl([1.5, 2.5, 3.75, 1.25, 2.4]); return { Zi, p, K: (Zi * 100) / p }; }, (x) => Number.isInteger(x.K) && x.K < 10000);
    return zahl(Z(`${kn} möchte jedes Jahr ${r.Zi} € Zinsen bekommen. Die Bank zahlt ${pt(r.p)} % Zinsen im Jahr.`, 'Berechne das Kapital für dieses Ziel.'), E(r.K), '€', [[E(r.K) / 10, PD], [Math.round(r.Zi * r.p * 10), GW], [E(r.K + r.Zi), ZE]], hU('E'), { nachweis: [`${r.Zi} · 100 : ${pt(r.p)} = ${r.K}`] }, g); };
  const satzRueck = () => { const kn = kind(), { K, p, Zs } = genauJ('E', [2400, 3200, 4800, 5600], [6.5, 7.5, 4.25, 5.75, 8.5]), R = E(K) + Zs;
    return zahl(Z(`${kn} leiht sich ${K} € und zahlt nach einem Jahr ${g(R)} € zurück.`, HEFT8, 'Berechne den Zinssatz.'), E(p), '%', [[E(100 + p), FV], [Zs, PW], [E(p) * 10, PD]], H('E', 'Berechne zuerst die Zinsen in Euro. Der Kredit ist der Grundwert.'), { nachweis: [`${t(R)} − ${K} = ${t(Zs)}`, `${t(Zs)} · 100 : ${K} = ${pt(p)}`] }); };
  const halbK = () => { const kn = kind(), r = suche(() => { const Zi = wahl([60, 90, 120]), p = wahl([1.5, 2.5, 1.25]); return { Zi, p, K1: (Zi * 100) / p, K2: (Zi * 50) / p }; }, (x) => Number.isInteger(x.K2) && x.K1 <= 4800);
    return auswahl(Z(`${kn} möchte im Jahr ${r.Zi} € Zinsen bekommen. Bei ${pt(r.p)} % braucht ${kn} dafür ${r.K1} €. ${kn} sagt: „Bei ${pt(2 * r.p)} % reicht die Hälfte vom Kapital.“`, 'Beurteile die Aussage.'),
      [opt(`Stimmt. Bei ${pt(2 * r.p)} % reichen ${r.K2} €.`, true), opt(`Falsch. Das Kapital bleibt ${r.K1} €.`, false, ZV), opt(`Falsch. Bei ${pt(2 * r.p)} % braucht ${kn} ${2 * r.K1} €.`, false, GW), opt(`Falsch. Bei ${pt(2 * r.p)} % reichen ${r.K1 - r.Zi} €.`, false, FR)],
      hU('E'), { nachweis: [`${pt(r.p)} · 2 = ${pt(2 * r.p)}`, `${r.Zi} · 100 : ${pt(2 * r.p)} = ${r.K2}`, URTEIL(true)] }); };
  const satzVergleich = () => { const r = suche(() => { const Ka = wahl([1200, 1500, 1800]), Kb = wahl([2400, 3000, 3600]), pa = wahl([2.2, 2.4, 2.6, 2.8]), pb = wahl([1.5, 1.8, 2, 2.1]); return { Ka, Kb, pa, pb, Za: (Ka * pa) / 100, Zb: (Kb * pb) / 100 }; }, (x) => Number.isInteger(x.Za) && Number.isInteger(x.Zb) && x.Za < x.Zb);
    return auswahl(Z(`Angebot A: ${r.Ka} € bringen im Jahr ${r.Za} € Zinsen. Angebot B: ${r.Kb} € bringen im Jahr ${r.Zb} € Zinsen.`, 'Entscheide, welches Angebot den höheren Zinssatz hat.'),
      [opt(`Angebot A mit ${pt(r.pa)} %`, true), opt(`Angebot B mit ${pt(r.pb)} %`, false, RV), opt(`Angebot B mit ${pt(r.pa)} %`, false, RV), opt('Beide Zinssätze sind gleich.', false)],
      H('E', 'Mehr Zinsen in Euro heißt nicht höherer Zinssatz. Berechne beide Zinssätze.'), { nachweis: [`${r.Za} · 100 : ${r.Ka} = ${pt(r.pa)}`, `${r.Zb} · 100 : ${r.Kb} = ${pt(r.pb)}`, MAX({ 'Angebot A': `${pt(r.pa)} %`, 'Angebot B': `${pt(r.pb)} %` })] }); };
  const steuer = () => { const kn = kind(), r = suche(() => { const K = wahl([2000, 3000, 4000, 6000]), p = wahl([1.5, 2, 2.5, 3]), Zi = (K * p) / 100; return { K, p, Zi, A: Zi * 0.75 }; }, (x) => Number.isInteger(x.A * 100));
    return zahl(Z(`Von den Zinsen gehen 25 % als Steuer ab. ${kn} bekommt nach einem Jahr noch ${g(E(r.A))} € Zinsen. Der Zinssatz ist ${pt(r.p)} %.`, 'Berechne das Kapital.'), E(r.K), '€', [[Math.round((r.A * 100000) / r.p), SV], [E(r.Zi), SV], [Math.round((r.A * 125000) / r.p), AG]],
      H('E', 'Rechne in zwei Schritten zurück: erst auf die Zinsen vor der Steuer, dann auf das Kapital.'), { nachweis: ['100 − 25 = 75', `${pt(r.A)} : 75 · 100 = ${pt(r.Zi)}`, `${pt(r.Zi)} · 100 : ${pt(r.p)} = ${r.K}`] }, g); };

  sechs8(Z2, 'F', [kapTab('F', 'fest', [1, 2]), kapBild('F'), satzTab('F'), rechnungK, urteilK('F'), kapTab('F', 'fest', [5, 10])]);
  sechs8(Z2, 'G', [kapTab('G', 'luecke'), kapZahl('kredit'), satzTab('G'), satzBild, urteilK('G'), werMehrK]);
  sechs8(Z2, 'M', [kapM, satzM, rueckM, formelK, tabM, fehlerK]);
  sechs8(Z2, 'E', [satzRund, zielK, satzRueck, halbK, satzVergleich, steuer]);
}

// ====================== 8.5.4 Monatszinsen. Tageszinsen ======================
const ZEIT = {
  M: { jahr: 12, ein: (x) => (x === 1 ? '1 Monat' : `${x} Monate`), dat: (x) => (x === 1 ? '1 Monat' : `${x} Monaten`), viele: 'Monate', satz: 'Ein Jahr hat 12 Monate.', bank: null, halb: [12, 6, 3], bsp: '24 € für 12 Monate: Für 6 Monate sind es 12 €.', tipp: 'Die Zinsen gelten für 12 Monate. Für weniger Monate gibt es weniger Zinsen.' },
  T: { jahr: 360, ein: (x) => `${x} Tage`, dat: (x) => `${x} Tagen`, viele: 'Tage', satz: 'Die Bank rechnet ein Jahr mit 360 Tagen.', bank: 'Es gilt das Bankjahr mit 360 Tagen.', halb: [360, 180, 90], bsp: '24 € für 360 Tage: Für 180 Tage sind es 12 €.', tipp: 'Die Zinsen gelten für 360 Tage. Für weniger Tage gibt es weniger Zinsen.' },
};
const sch = (a, b) => (Number.isInteger(b / a) ? { z: '·', n: b / a } : { z: ':', n: a / b });
const wende = (v, o) => (o.z === ':' ? v / o.n : v * o.n);

function zeitAufgaben(LZ, e) {
  const T = e === ZEIT.T;
  // Schritte der Dreisatztabelle und Jahreszinsen J (ganze Euro in jeder Zeile).
  const schritte = (art, n) => (art === 'halb' ? e.halb : T ? (n === 'F' ? [360, 30, wahl([60, 90, 120, 150])] : [360, 10, wahl([40, 50, 70, 80, 110, 130])]) : [12, 1, wahl(n === 'F' ? [2, 3, 4, 5] : [5, 7, 8, 9, 10, 11])]);
  const lageJ = (art, n) => suche(() => { const s = schritte(art, n), J = wahl(art === 'halb' ? [20, 40, 60, 80, 120, 200] : T && n !== 'F' ? [36, 72, 108, 144, 180] : [12, 24, 36, 48, 60, 72, 96, 120]); return { s, J, w: s.map((x) => (J * x) / s[0]), ops: [sch(s[0], s[1]), sch(s[1], s[2])] }; }, (x) => x.w.every(Number.isInteger));
  const hT = (n, r) => H(n, e.tipp, e.bsp, r ? `Rechne erst auf ${e.ein(r.s[1])}. Rechne dann auf ${e.ein(r.s[2])}.` : `Teile die Zinsen für ein Jahr durch ${e.jahr}. Rechne dann mal die ${e.viele}.`);
  const fY = (r) => [[E(r.w[1]), ZW], [E(r.J), ZV], [E(r.J * r.s[2]), ZM]];
  const pfT = (r, pfeile) => r.ops.map((o, i) => (pfeile === 'fest' ? [`${o.z} ${o.n}`, `${o.z} ${o.n}`] : [PF(o.z, `pl${i + 1}`, o.n), PF(o.z, `pr${i + 1}`, o.n)]));
  const jahrSatz = (J) => `Für ein Jahr gibt es ${J} € Zinsen.`;
  const zeitTab = (n, art, pfeile) => () => { const r = lageJ(art, n);
    return dreisatz(Z(S(n, jahrSatz(r.J), e.satz), 'Ergänze die Tabelle.'), ['Zeit', 'Zinsen'], [[e.ein(r.s[0]), `${r.J} €`], [e.ein(r.s[1]), mitEinheit(LK('ym', E(r.w[1]), [[E(wende(r.J, { z: r.ops[0].z === ':' ? '·' : ':', n: r.ops[0].n })), FH]], g), '€')], [e.ein(r.s[2]), mitEinheit(LK('y1', E(r.w[2]), fY(r), g), '€')]], pfT(r, pfeile), hT(n, r), { nachweis: [TAB('prop')] }); };
  const bildT = (r, alle) => dbild(['Zeit', 'Zinsen'], [[e.ein(r.s[0]), alle ? { luecke: 'a', einheit: '€' } : `${r.J} €`], [e.ein(r.s[1]), { luecke: alle ? 'b' : 'a', einheit: '€' }], [e.ein(r.s[2]), { luecke: alle ? 'c' : 'b', einheit: '€' }]], r.ops.map((o) => [`${o.z} ${o.n}`, `${o.z} ${o.n}`]));
  const zeitBild = (n, art) => () => { const r = lageJ(art, n), x = r.s[2], viertel = !T && art === 'halb';
    return zahl(Z(S(n, jahrSatz(r.J), T ? e.satz : null, viertel ? 'Das Geld bleibt nur ein Vierteljahr auf dem Konto.' : `Das Geld bleibt nur ${e.ein(x)} auf dem Konto.`), viertel ? 'Berechne die Zinsen für das Vierteljahr.' : `Berechne die Zinsen für ${e.ein(x)}.`), E(r.w[2]), '€', fY(r), hT(n, r),
      { bild: bildT(r), nachweis: [viertel ? `${r.J} : 4 = ${r.w[2]}` : `${r.J} : ${e.jahr} · ${x} = ${r.w[2]}`] }, g); };
  const zeitRechnung = () => { const r = lageJ('halb', 'F'), J = T ? r.J : wahl([24, 36, 48, 60, 120]);
    const text = Z(S('F', `Für ${e.ein(e.jahr)} gibt es ${J} € Zinsen.`), `Entscheide, welche Rechnung zu den Zinsen für ${T ? '90 Tage' : '1 Monat'} führt.`);
    const h = H('F', e.tipp, e.bsp, T ? '90 Tage passen 4-mal in 360 Tage.' : '1 Monat passt 12-mal in 12 Monate.');
    if (T) return auswahl(text, [opt(`${J} € : 4`, true), opt(`${J} € : 90`, false, ZT), opt(`${J} € · 4`, false, ZM)], h, { bild: bildT({ ...r, J }), nachweis: ['360 : 90 = 4', `${J} : 4 = ${J / 4}`, FREI('90 Tage sind ein Viertel von 360 Tagen.')] });
    return auswahl(text, [opt(`${J} € : 12`, true), opt(`${J} € · 12`, false, ZM), opt(`${J} € − 12 €`, false, FR)], h, { bild: dbild(['Zeit', 'Zinsen'], [['12 Monate', `${J} €`], ['6 Monate', `${J / 2} €`], ['1 Monat', { luecke: 'a', einheit: '€' }]], [[': 2', ': 2'], [': 6', ': 6']]), nachweis: [`${J} : 12 = ${J / 12}`, FREI('1 Monat ist ein Zwölftel vom Jahr.')] }); };
  const zeitBeides = (n) => () => { const kn = kind(), r = suche(() => { const K = wahl(n === 'F' ? [400, 600, 800, 1200] : [600, 900, 1200, 1800, 2400]), p = wahl(n === 'F' ? [5, 10] : [2, 3, 4, 6]), s = n === 'F' ? [e.jahr, e.jahr / 2, e.jahr / 4] : schritte('eins', 'G'), J = (K * p) / 100; return { K, p, s, J, w: s.map((x) => (J * x) / s[0]), ops: [sch(s[0], s[1]), sch(s[1], s[2])] }; }, (x) => x.w.every(Number.isInteger)), x = n === 'F' ? r.s[1] : r.s[2], y = n === 'F' ? r.w[1] : r.w[2];
    return luecken(Z(S(n, `${kn} hat ${r.K} € auf dem Sparkonto.`, `Die Bank zahlt ${r.p} % Zinsen im Jahr.`, T ? e.satz : null, `Das Geld bleibt ${e.ein(x)} auf dem Konto.`), 'Berechne die Zinsen.', 'Zinsen für ein Jahr: {{j}} €', `Zinsen für ${e.ein(x)}: {{z}} €`), { j: lz(E(r.J), [[E(r.p), PW]]), z: lz(E(y), [[E(r.J), ZV], [E(r.J * x), ZM]]) },
      H(n, 'Berechne erst die Zinsen für ein Jahr. Rechne dann auf die kürzere Zeit.', e.bsp, `Teile die Zinsen für ein Jahr durch ${e.jahr}. Rechne dann mal ${x}.`), { bild: bildT(r, true), nachweis: [`${r.K} : 100 · ${r.p} = ${r.J}`, `${r.J} : ${e.jahr} · ${x} = ${y}`] }); };
  const zeitPlain = () => { const J = wahl([24, 48, 72, 96, 120]), zeiten = T ? [360, 180, 90, 30] : [12, 6, 3, 1], teiler = [2, 4, 12];
    return tabelle(Z(S('F', jahrSatz(J), e.satz), 'Ergänze die Tabelle.'), ['Zeit', 'Zinsen in €'], zeiten.map((x, i) => [e.ein(x), i === 0 ? J : L('abc'[i - 1])]), Object.fromEntries(teiler.map((d, i) => ['abc'[i], lz(E(J / d), [[E(J), ZV], [E(J * d), ZM]])])), hT('F'), { nachweis: teiler.map((d) => `${J} : ${d} = ${J / d}`) }); };
  const zeitZahl = () => { const r = lageJ('eins', 'G'), x = r.s[2];
    return zahl(Z(S('G', `Ein Kredit kostet im Jahr ${r.J} € Zinsen.`, T ? e.satz : null, `Der Kredit läuft nur ${e.ein(x)}.`), `Berechne die Zinsen für ${e.ein(x)}.`), E(r.w[2]), '€', fY(r), hT('G', r), { nachweis: [`${r.J} : ${e.jahr} · ${x} = ${r.w[2]}`] }, g); };
  const zeitUrteil = () => { const kn = kind(), r = suche(() => lageJ('eins', 'G'), (x) => x.J * x.s[2] < 10000), x = r.s[2];
    return auswahl(Z(S('G', `Ein Konto bringt im Jahr ${r.J} € Zinsen.`, T ? e.satz : null, `${kn} lässt das Geld nur ${e.ein(x)} auf dem Konto.`, `${kn} sagt: „Ich bekomme ${r.J} € Zinsen.“`), 'Beurteile die Aussage.'),
      [opt(`Falsch. Für ${e.ein(x)} sind es ${r.w[2]} € Zinsen.`, true), opt('Stimmt.', false, ZV), opt(`Falsch. Für ${e.ein(x)} sind es ${r.J * x} € Zinsen.`, false, ZM)], hT('G', r), { nachweis: [`${r.J} : ${e.jahr} · ${x} = ${r.w[2]}`, URTEIL(false)] }); };
  const XS = T ? [40, 60, 80, 90, 120, 150] : [3, 4, 5, 7, 8, 9, 10];
  const zeitVergleich = (n) => () => { const [k1, k2] = zweiKinder(), cent = (v) => Number.isInteger(Math.round(v * 1e6) / 1e4);
    const r = suche(() => { const A = wahl([900, 1200, 1800, 2400, 3600]), B = wahl([600, 900, 1500, 2700, 4800]), pa = wahl(n === 'G' ? [2, 3, 4, 5] : [1.5, 2.5, 3.5, 2.25]), pb = wahl(n === 'G' ? [2, 3, 4, 6] : [1.25, 2.75, 3.25, 4.5]), xa = wahl(XS), xb = wahl(XS), Ja = (A * pa) / 100, Jb = (B * pb) / 100; return { A, B, pa, pb, xa, xb, Ja, Jb, Za: (Ja * xa) / e.jahr, Zb: (Jb * xb) / e.jahr }; },
      (x) => x.A !== x.B && x.xa !== x.xb && x.Ja > x.Jb && x.Za < x.Zb && (n === 'G' ? [x.Ja, x.Jb, x.Za, x.Zb].every(Number.isInteger) : [x.Ja, x.Jb, x.Za, x.Zb].every(cent)));
    const f = (v) => g(Math.round(v * 1000)), an = (k, K, x, p) => (n === 'G' ? `${k} legt ${K} € für ${e.ein(x)} zu ${p} % an.` : `${k} legt ${K} € für ${e.ein(x)} zu ${pt(p)} % Zinsen im Jahr an.`);
    return auswahl(Z(S(n, an(k1, r.A, r.xa, r.pa), an(k2, r.B, r.xb, r.pb), T ? (n === 'G' ? e.satz : e.bank) : null), 'Entscheide, wer mehr Zinsen bekommt.'), [opt(`${k2} mit ${f(r.Zb)} €`, true), opt(`${k1} mit ${f(r.Za)} €`, false, RV), opt(`${k1} mit ${f(r.Ja)} €`, false, ZV), ...(n === 'G' ? [] : [opt('Beide bekommen gleich viele Zinsen.', false)])],
      H(n, 'Berechne für beide erst die Jahreszinsen. Rechne dann auf die Zeit.', e.bsp, `Teile die Jahreszinsen durch ${e.jahr}. Rechne dann mal die ${e.viele}.`),
      { nachweis: [`${r.A} : 100 · ${pt(r.pa)} = ${pt(r.Ja)}`, `${pt(r.Ja)} : ${e.jahr} · ${r.xa} = ${pt(r.Za)}`, `${r.B} : 100 · ${pt(r.pb)} = ${pt(r.Jb)}`, `${pt(r.Jb)} : ${e.jahr} · ${r.xb} = ${pt(r.Zb)}`, MAX({ [k1]: `${pt(r.Za)} €`, [k2]: `${pt(r.Zb)} €` })] }); };
  // Ab M: Formel mit dem Bruchteil des Jahres.
  const formel = T ? 'Z = K · p : 100 · t : 360' : 'Z = K · p : 100 · m : 12';
  const hM = (n) => H(n, `Für einen Teil vom Jahr gilt ${formel}.`, `Berechne erst die Jahreszinsen. Teile sie durch ${e.jahr} und rechne mal die ${e.viele}.`);
  const XM = T ? [45, 72, 100, 135, 200, 250] : [2, 3, 4, 5, 7, 8, 9, 10, 11];
  const ziehe = (n, genau, Ks, ps, xs) => suche(() => { const K = wahl(Ks ?? KS[n === 'E' ? 'M' : n]), p = wahl(ps ?? PSZ[n]), x = wahl(xs ?? XM), r = zinsen(E(K), p, x, e.jahr), j = zinsen(E(K), p); return { K, p, x, r, j, Zs: r.Z }; }, (v) => (!genau || v.r.genau) && v.j.genau);
  const zeitM = (n, art) => () => { const kn = kind(), v = ziehe(n, false), { K, p, x, r } = v;
    return zahl(Z(`${art === 'kredit' ? `${kn} leiht sich ${K} € für ${e.ein(x)}. Der Kredit kostet ${pt(p)} % Zinsen im Jahr.` : `${kn} legt ${K} € für ${e.ein(x)} an. Der Zinssatz ist ${pt(p)} % im Jahr.`}${T ? ` ${e.bank}` : ''}`, `Berechne die Zinsen.${rund(r)}`), r.Z, '€',
      [[v.j.Z, ZV], [r.ab, RA], [v.j.Z * x, ZM], ...(T ? [[zinsen(E(K), p, x, 365).Z, ZT]] : [])], hM(n), { nachweis: [nwZ(`${K} : 100 · ${pt(p)} : ${e.jahr} · ${x}`, r)] }, g); };
  const zeitBeidesM = () => { const kn = kind(), { K, p, x, Zs, j } = ziehe('M', true), N = E(K) + Zs;
    return luecken(Z(`${kn} leiht sich ${K} € für ${e.ein(x)}. Der Kredit kostet ${pt(p)} % Zinsen im Jahr.${T ? ` ${e.bank}` : ''}`, 'Berechne die Zinsen und die Rückzahlung.', 'Zinsen: {{z}} €', 'Rückzahlung: {{n}} €'), { z: lz(Zs, [[j.Z, ZV]]), n: lz(N, [[Zs, ZE], [E(K) + j.Z, ZV]]) }, hM('M'),
      { nachweis: [`${K} : 100 · ${pt(p)} : ${e.jahr} · ${x} = ${t(Zs)}`, `${K} + ${t(Zs)} = ${t(N)}`] }); };
  const zeitGesucht = (heft) => () => { const kn = kind(), { K, p, x, Zs, j } = ziehe('M', true, null, null, T ? [40, 60, 75, 100, 150, 240] : null);
    return zahl(Z(`${kn} hat ${K} € zu ${pt(p)} % Zinsen im Jahr angelegt. ${kn} bekommt ${g(Zs)} € Zinsen.${T ? ` ${e.bank}` : ''}`, heft ? HEFT8 : null, `Berechne, wie viele ${e.viele} das Geld angelegt war.`), E(x), e.viele, [[E(e.jahr), ZV], ...(T ? [[E(x / 30), ZM]] : [[E(x * 30), ZT]])],
      H('M', `Berechne zuerst die Jahreszinsen. Prüfe dann, welcher Teil vom Jahr zu den Zinsen passt.`, `Teile die Zinsen durch die Jahreszinsen und rechne mal ${e.jahr}.`), { nachweis: [`${K} : 100 · ${pt(p)} = ${t(j.Z)}`, `${t(Zs)} : ${t(j.Z)} · ${e.jahr} = ${x}`] }); };
  const zeitFormel = () => { const kn = kind(), { K, p, x, Zs } = ziehe('M', true);
    return luecken(Z(`${kn} legt ${K} € für ${e.ein(x)} zu ${pt(p)} % Zinsen im Jahr an.${T ? ` ${e.bank}` : ''}`, 'Ergänze die Zinsformel.', `Z = {{k}} € · {{p}} : 100 · {{x}} : ${e.jahr}`, 'Z = {{z}} €'), { k: [K, []], p: [lo(E(p)), []], x: [x, []], z: lz(Zs, [[zinsen(E(K), p).Z, ZV]]) }, hM('M'),
      { nachweis: [WERT(String(K), { luecke: 'k' }), WERT(pt(p), { luecke: 'p' }), WERT(String(x), { luecke: 'x' }), `${K} · ${pt(p)} : 100 · ${x} : ${e.jahr} = ${t(Zs)}`] }); };
  const zeitFehler = () => { const [kn, kn2] = zweiKinder();
    if (T) { const [K, p, x] = wahl([[3600, 2, 73], [4800, 3, 73], [1800, 2, 146], [7200, 2.5, 73], [3600, 2.5, 146]]), J = (K * p) / 100, falsch = (J * x) / 365, richtig = (J * x) / 360;
      return auswahl(Z(`${kn} legt ${K} € für ${x} Tage zu ${pt(p)} % Zinsen im Jahr an. ${kn2} rechnet: ${K} € · ${pt(p)} : 100 · ${x} : 365 = ${g(E(falsch))} €.`, 'Beschreibe den Fehler.'),
        [opt(`${kn2} hat mit 365 Tagen gerechnet. Im Bankjahr mit 360 Tagen sind es ${g(E(richtig))} €.`, true), opt(`${kn2} hat richtig gerechnet.`, false, ZT), opt(`${kn2} darf die Tage nicht beachten. Richtig sind ${J} € Zinsen.`, false, ZV), opt(`${kn2} muss mit 30 Tagen rechnen. Richtig sind ${g(E((J * x) / 30))} € Zinsen.`, false, ZM)],
        hM('M'), { nachweis: [`${K} : 100 · ${pt(p)} : 360 · ${x} = ${pt(richtig)}`, FREI('Die Bank rechnet das Jahr mit 360 Tagen.')] }); }
    const r = suche(() => { const K = wahl([1200, 1600, 1800, 2400]), p = wahl([1.5, 2.5, 3]), m = wahl([4, 5, 7, 8]), J = (K * p) / 100; return { K, p, m, J, Zs: zinsen(E(K), p, m, 12) }; }, (x) => x.Zs.genau);
    return auswahl(Z(`${kn} legt ${r.K} € für ${r.m} Monate zu ${pt(r.p)} % Zinsen im Jahr an. ${kn2} rechnet: ${r.K} € · ${pt(r.p)} : 100 · ${r.m} = ${r.J * r.m} €.`, 'Beschreibe den Fehler.'),
      [opt(`${kn2} hat nicht durch 12 geteilt. Richtig sind ${g(r.Zs.Z)} € Zinsen.`, true), opt(`${kn2} hat richtig gerechnet.`, false, ZM), opt(`${kn2} darf die Monate nicht beachten. Richtig sind ${r.J} € Zinsen.`, false, ZV), ...(Number.isInteger((r.J * 100) / r.m) ? [opt(`${kn2} muss durch ${r.m} teilen. Richtig sind ${g(E(r.J / r.m))} € Zinsen.`, false, FR)] : [])],
      hM('M'), { nachweis: [`${r.K} : 100 · ${pt(r.p)} : 12 · ${r.m} = ${t(r.Zs.Z)}`, FREI('Die Monate sind Zwölftel vom Jahr.')] }); };
  // E: rückwärts und mehrstufig.
  const hE = (tipp) => H('E', tipp);
  const kapZeit = () => { const kn = kind(), { K, p, x, Zs, j } = ziehe('E', true, [1800, 2400, 3600, 4800, 6400], [1.5, 2.5, 3.75, 2.25], T ? [40, 60, 80, 100, 150] : [3, 4, 5, 8, 9]);
    return zahl(Z(`Für ${e.ein(x)} bekommt ${kn} ${g(Zs)} € Zinsen. Der Zinssatz ist ${pt(p)} % im Jahr.${T ? ` ${e.bank}` : ''}`, 'Berechne das Kapital.'), E(K), '€', [[Math.round((Zs * 100) / p), ZV], [E(K) / 10, PD]], hE('Rechne erst auf die Zinsen für ein ganzes Jahr. Rechne dann vom Prozentwert auf den Grundwert.'),
      { nachweis: [`${t(Zs)} : ${x} · ${e.jahr} = ${t(j.Z)}`, `${t(j.Z)} · 100 : ${pt(p)} = ${K}`] }, g); };
  const satzZeit = () => { const kn = kind(), { K, p, x, Zs, j } = ziehe('E', true, [1500, 2400, 3000, 4500, 6000], [1.2, 1.6, 2.4, 2.8, 3.6], T ? [50, 75, 90, 120, 150] : [2, 4, 5, 7, 10]);
    return zahl(Z(`${kn} legt ${K} € für ${e.ein(x)} an und bekommt ${g(Zs)} € Zinsen.${T ? ` ${e.bank}` : ''}`, 'Berechne den Zinssatz für ein Jahr.'), E(p), '%', [[Math.round((Zs * 100) / K), ZV], [E(p) * 10, PD]], hE('Rechne erst auf die Zinsen für ein ganzes Jahr. Teile sie dann durch das Kapital.'),
      { nachweis: [`${t(Zs)} : ${x} · ${e.jahr} = ${t(j.Z)}`, `${t(j.Z)} · 100 : ${K} = ${pt(p)}`] }); };
  const zweiAbschnitte = () => { const kn = kind(), r = suche(() => { const K = wahl([1800, 2400, 3600, 4800]), m1 = wahl([3, 4, 5, 6]), m2 = wahl([4, 6, 7, 8]), p1 = wahl([1.5, 2, 2.5]), p2 = wahl([2.75, 3, 3.5]); return { K, m1, m2, p1, p2, a: zinsen(E(K), p1, m1, 12), b: zinsen(E(K), p2, m2, 12) }; }, (x) => x.a.genau && x.b.genau && x.m1 + x.m2 <= 12), Sm = r.a.Z + r.b.Z;
    return zahl(Z(`${kn} legt ${r.K} € an. In den ersten ${r.m1} Monaten ist der Zinssatz ${pt(r.p1)} % im Jahr, in den nächsten ${r.m2} Monaten ${pt(r.p2)} % im Jahr. Die Zinsen kommen erst am Ende dazu.`, 'Berechne die Zinsen für die ganze Zeit.'), Sm, '€', [[r.a.Z, SV], [r.b.Z, SV], [Math.round(r.K * (r.p1 + r.p2) * 10), ZV]],
      hE('Rechne jeden Abschnitt einzeln mit seinem Zinssatz und seiner Zeit. Addiere dann.'), { nachweis: [`${r.K} : 100 · ${pt(r.p1)} : 12 · ${r.m1} = ${t(r.a.Z)}`, `${r.K} : 100 · ${pt(r.p2)} : 12 · ${r.m2} = ${t(r.b.Z)}`, `${t(r.a.Z)} + ${t(r.b.Z)} = ${t(Sm)}`] }, g); };
  const gleichViel = () => { const kn = kind(), [m1, p1, m2, p2] = wahl([[9, 4, 12, 3], [8, 3, 6, 4], [10, 3, 6, 5], [4, 4.5, 6, 3], [9, 2, 6, 3]]), K = wahl([1200, 2400, 3600, 4800]), Zi = (K * p1 * m1) / 1200;
    return auswahl(Z(`${kn} möchte ${K} € anlegen. ${kn} sagt: „${m1} Monate zu ${pt(p1)} % bringen gleich viele Zinsen wie ${m2} Monate zu ${pt(p2)} %.“`, 'Beurteile die Aussage.'),
      [opt(`Stimmt. Beide Angebote bringen ${Zi} € Zinsen.`, true), opt(`Falsch. ${pt(Math.max(p1, p2))} % bringen immer mehr Zinsen.`, false, ZV), opt(`Falsch. ${Math.max(m1, m2)} Monate bringen immer mehr Zinsen.`, false, RV), opt(`Falsch. Die Angebote bringen ${(K * p1) / 100} € und ${(K * p2) / 100} € Zinsen.`, false, ZV)],
      hE('Die Zinsen hängen vom Zinssatz und von der Zeit ab. Rechne beide Angebote aus.'), { nachweis: [`${K} : 100 · ${pt(p1)} : 12 · ${m1} = ${Zi}`, `${K} : 100 · ${pt(p2)} : 12 · ${m2} = ${Zi}`, URTEIL(true)] }); };
  const dispo = () => { const r = suche(() => { const K = wahl([400, 600, 800, 1200]), p = wahl([9.5, 10.5, 11.5, 12.75]), m = wahl([2, 3, 4, 5]); return { K, p, m, r: zinsen(E(K), p, m, 12) }; }, () => true);
    return zahl(Z(`Ein Konto ist ${r.m} Monate lang um ${r.K} € überzogen. Der Dispokredit kostet ${pt(r.p)} % Zinsen im Jahr.`, `Berechne die Zinsen.${rund(r.r)}`), r.r.Z, '€', [[zinsen(E(r.K), r.p).Z, ZV], [r.r.ab, RA]], hE('Das überzogene Geld ist das Kapital. Rechne mit der Formel für Monate.'), { nachweis: [nwZ(`${r.K} : 100 · ${pt(r.p)} : 12 · ${r.m}`, r.r)] }, g); };
  const rueckZeit = () => { const kn = kind(), r = suche(() => { const K = wahl([1600, 2400, 3200, 4800]), p = wahl([4, 5, 6, 8]), m = wahl([3, 6, 9]), q = (p * m) / 12; return { K, p, m, q, R: (K * (100 + q)) / 100 }; }, (x) => Number.isInteger(x.q * 10) && Number.isInteger(x.R));
    return zahl(Z(`${kn} leiht sich Geld für ${r.m} Monate. Der Kredit kostet ${r.p} % Zinsen im Jahr. Am Ende zahlt ${kn} ${r.R} € zurück.`, `Berechne, wie viel Geld ${kn} geliehen hat.`), E(r.K), '€', [[Math.round(r.R * (100 - r.q) * 10), AG], [Math.round((r.R * 100000) / (100 + r.p)), ZV]],
      hE('Berechne zuerst, wie viel Prozent Zinsen in dieser Zeit entstehen. Die Rückzahlung gehört zu 100 % plus diesem Prozentsatz.'), { nachweis: [`${r.p} : 12 · ${r.m} = ${pt(r.q)}`, `100 + ${pt(r.q)} = ${pt(100 + r.q)}`, `${r.R} : ${pt(100 + r.q)} · 100 = ${r.K}`] }, g); };
  // E in T2: Zinstage zwischen zwei Daten.
  const daten = () => { const m1 = wahl([1, 2, 3, 4, 5, 6, 7, 8]), m2 = m1 + wahl([1, 2, 3, 4]), d1 = wahl([3, 5, 8, 12, 14, 18, 21, 24]), d2 = wahl([4, 6, 9, 11, 15, 19, 22, 27]); return { von: [d1, m1], bis: [d2, m2], tage: (m2 - m1) * 30 + d2 - d1, a: `${d1}. ${MONATE[m1 - 1]}`, b: `${d2}. ${MONATE[m2 - 1]}` }; };
  const nwT = (d) => ({ art: 'tage', von: d.von, bis: d.bis, tage: d.tage });
  const BANK30 = 'Die Bank rechnet jeden Monat mit 30 Tagen und das Jahr mit 360 Tagen.';
  const tageZahl = () => { const kn = kind(), d = daten();
    return zahl(Z(`${kn} zahlt am ${d.a} Geld auf ein Konto ein. Am ${d.b} hebt ${kn} das Geld wieder ab. ${BANK30}`, 'Berechne die Zinstage.'), E(d.tage), 'Tage', [[E(d.tage + 1), ZT], [E((d.bis[1] - d.von[1]) * 30), SV], [E((d.bis[1] - d.von[1]) * 30 + d.bis[0] + d.von[0]), FR]],
      hE('Zähle erst die ganzen Monate mit je 30 Tagen. Gleiche dann die Tage im Monat aus.'), { nachweis: [nwT(d)] }); };
  const zinsDaten = (art, heft) => () => { const kn = kind(), r = suche(() => { const d = daten(), K = wahl(art === 'dispo' ? [500, 800, 1200, 1500] : [2400, 3600, 4800, 6400]), p = wahl(art === 'dispo' ? [9.5, 10.5, 11.5, 12.5] : [1.5, 2.25, 2.5, 3.5]); return { d, K, p, r: zinsen(E(K), p, d.tage, 360) }; }, (x) => x.d.tage !== 30 && x.d.tage < 360);
    const text = art === 'dispo' ? `Das Konto von ${kn} ist vom ${r.d.a} bis zum ${r.d.b} um ${r.K} € überzogen. Der Dispokredit kostet ${pt(r.p)} % Zinsen im Jahr. ${BANK30}` : `${kn} legt vom ${r.d.a} bis zum ${r.d.b} ${r.K} € an. Der Zinssatz ist ${pt(r.p)} % im Jahr. ${BANK30}`;
    return zahl(Z(text, heft ? HEFT8 : null, `Berechne die Zinsen.${rund(r.r)}`), r.r.Z, '€', [[zinsen(E(r.K), r.p).Z, ZV], [r.r.ab, RA], [zinsen(E(r.K), r.p, r.d.tage, 365).Z, ZT]], hE('Berechne zuerst die Zinstage. Setze sie dann in Z = K · p : 100 · t : 360 ein.'), { nachweis: [nwT(r.d), nwZ(`${r.K} : 100 · ${pt(r.p)} : 360 · ${r.d.tage}`, r.r)] }, g); };
  const halbJahr = () => { const kn = kind(), d1 = wahl([5, 10, 15, 20]), m1 = wahl([1, 2, 3, 4, 5]);
    return auswahl(Z(`${kn} legt Geld vom ${d1}. ${MONATE[m1 - 1]} bis zum ${d1}. ${MONATE[m1 + 5]} an. ${kn} sagt: „Für die Bank ist das genau ein halbes Jahr.“`, 'Beurteile die Aussage.'),
      [opt('Stimmt. Es sind 6 Monate mit je 30 Tagen, also 180 Zinstage.', true), opt('Falsch. Manche Monate haben 31 Tage. Es sind mehr als 180 Zinstage.', false, ZT), opt('Falsch. Ein halbes Jahr hat 182,5 Zinstage.', false, ZT), opt('Falsch. Die Bank zählt den ersten Tag nicht mit. Es sind 179 Zinstage.', false, FR)],
      hE('Im Bankjahr hat jeder Monat 30 Tage und das Jahr 360 Tage.'), { nachweis: [{ art: 'tage', von: [d1, m1], bis: [d1, m1 + 6], tage: 180 }, '360 : 2 = 180', URTEIL(true)] }); };
  const satzTage = () => { const kn = kind(), r = suche(() => { const K = wahl([3000, 4500, 6000, 7200]), x = wahl([40, 60, 80, 90, 120]), p = wahl([6, 7.5, 8, 9]), Zi = (K * p * x) / 36000; return { K, x, p, Zi, J: (K * p) / 100 }; }, (v) => Number.isInteger(v.Zi));
    return zahl(Z(`${kn} leiht sich ${r.K} € und zahlt nach ${r.x} Tagen ${r.K + r.Zi} € zurück. ${ZEIT.T.bank}`, 'Berechne den Zinssatz für ein Jahr.'), E(r.p), '%', [[Math.round((r.Zi * 100000) / r.K), ZV], [E(r.p) * 10, PD]], hE('Berechne die Zinsen in Euro und rechne sie auf 360 Tage hoch. Teile dann durch das Kapital.'),
      { nachweis: [`${r.K + r.Zi} − ${r.K} = ${r.Zi}`, `${r.Zi} : ${r.x} · 360 = ${r.J}`, `${r.J} · 100 : ${r.K} = ${pt(r.p)}`] }); };

  sechs8(LZ, 'F', [zeitTab('F', 'halb', 'fest'), zeitTab('F', 'eins', 'fest'), zeitBild('F', T ? 'eins' : 'halb'), zeitRechnung, zeitBeides('F'), zeitPlain]);
  sechs8(LZ, 'G', [zeitTab('G', 'eins', 'luecke'), zeitZahl, zeitBeides('G'), zeitBild('G', 'eins'), zeitUrteil, zeitVergleich('G')]);
  if (T) {
    sechs8(LZ, 'M', [zeitM('M'), zeitBeidesM, zeitGesucht(true), zeitFormel, zeitFehler, zeitVergleich('M')]);
    sechs8(LZ, 'E', [tageZahl, zinsDaten('sparen'), zinsDaten('dispo', true), halbJahr, kapZeit, satzTage]);
  } else {
    sechs8(LZ, 'M', [zeitM('M'), zeitBeidesM, zeitGesucht(false), zeitFormel, zeitFehler, zeitVergleich('M')]);
    sechs8(LZ, 'E', [kapZeit, satzZeit, zweiAbschnitte, gleichViel, dispo, rueckZeit]);
  }
}

export function zeit8() {
  zeitAufgaben('8.5.4-T1', ZEIT.M);
  zeitAufgaben('8.5.4-T2', ZEIT.T);
}
