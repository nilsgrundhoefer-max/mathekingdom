// Aufgaben zu 8.5.1 „Prozentrechnen“ (Lernziele P1, P2) und 8.5.2 „Vermehrter und verminderter Grundwert“ (V1, V2) nach ADR 0072.
// P1: die drei Grundaufgaben sicher lösen, in neuen Zusammenhängen gegenüber Klasse 7. P2: Rabatt, Mehrwertsteuer, Skonto und Anteil vom Anteil.
// V1: den neuen Wert nach einer Erhöhung oder Senkung berechnen. V2: vom neuen Wert auf den alten Wert zurückrechnen.
// F und G rechnen mit „100 % + 20 % = 120 %“ am Prozentband oder in der Dreisatztabelle, ab M mit dem Wachstums- oder Abnahmefaktor q.

import { zz, wahl, suche, Z, opt, auswahl, kind, zweiKinder, H, FREI, E, t, g, lo, fl, zahl, luecken, URTEIL, S, pt, PZ, wVon, fk, prozentZahlen, pTabelle, bandDaten, bandAufgabe, bandBild, RUND, rund1, MAX,
  sechs8, HEFT8, PW, GW, AG, FV, SV, FR, PD, PP, RA, FO, K8_STUECK, K8_MASS, K8_ALLE, KPREIS, aenderung, alsProzent, zeig } from './8-5-zinsen.mjs';
import { tab, bandA, zBild, zPlain, urteil, wegLuecken, fehlersuche, rechnungWahl, typWahl } from './7-7-grundaufgaben.mjs';

const WAREN = [['Ein Kopfhörer', 'Der Kopfhörer', 'er'], ['Eine Gitarre', 'Die Gitarre', 'sie'], ['Ein Skateboard', 'Das Skateboard', 'es'], ['Ein Drucker', 'Der Drucker', 'er'], ['Eine Uhr', 'Die Uhr', 'sie'], ['Ein Lautsprecher', 'Der Lautsprecher', 'er'], ['Ein Rucksack', 'Der Rucksack', 'er']];
// Für Preise ab etwa 200 €.
const TEUER = [['Ein Fahrrad', 'Das Fahrrad', 'es'], ['Ein Handy', 'Das Handy', 'es'], ['Ein Laptop', 'Der Laptop', 'er'], ['Eine Spielkonsole', 'Die Spielkonsole', 'sie']];
const klein = (s) => s.replace(/^E/, 'e').replace(/^D/, 'd');
const eu = (x) => g(Math.round(x * 1000));

// ====================== 8.5.1 Prozentrechnen ======================
export function prozent8() {
  const P1 = '8.5.1-P1', P2 = '8.5.1-P2';

  // ---------- P1: Grundaufgaben ----------
  const rundP = () => { const kn = kind(), G = wahl([130, 170, 230, 270, 330, 370]), W = suche(() => zz(31, G - 40), (w) => !Number.isInteger((w * 1000) / G)), genau = (W * 100) / G;
    return zahl(Z(`Bei der Wahl zum Schülerrat gibt es ${G} Stimmen. ${W} Stimmen sind für ${kn}.`, `Berechne, wie viel Prozent der Stimmen ${kn} bekommt. Runde auf eine Stelle nach dem Komma.`), Math.round(Number(rund1(genau).replace(',', '.')) * 1000), '%',
      [[Math.floor(genau * 10) * 100, RA], [Math.round((G * 100000) / W), GW]], H('E', 'Der Grundwert ist die Zahl aller Stimmen. Teile den Prozentwert durch den Grundwert und multipliziere mit 100.'), { nachweis: [RUND(`${W} : ${G} · 100`, 1, rund1(genau))] }); };
  const UEBER = [(G, W) => [`Ein Schulfest hatte im letzten Jahr ${G} Gäste. In diesem Jahr sind es ${W} Gäste.`, 'Berechne, wie viel Prozent vom letzten Jahr das sind.'], (G, W) => [`Ein Video hatte am Montag ${G} Aufrufe. Am Dienstag sind es ${W} Aufrufe.`, 'Berechne, wie viel Prozent vom Montag das sind.']];
  const ueber8 = () => { const r = suche(() => { const G = wahl([160, 240, 320, 480, 640, 800]), p = wahl([112.5, 137.5, 162.5, 117.5, 132.5]); return { G, p, W: (G * p) / 100 }; }, (x) => Number.isInteger(x.W)), [txt, auftrag] = wahl(UEBER)(r.G, r.W);
    return zahl(Z(txt, auftrag), Math.round(r.p * 1000), '%', [[Math.round((r.p - 100) * 1000), FV], [Math.round((r.G * 100000) / r.W), GW], [E(r.W - r.G), PW]], H('E', 'Der Wert vom Anfang ist der Grundwert. Ist der neue Wert größer, liegt der Prozentsatz über 100 %.'), { nachweis: [`${r.W} : ${r.G} · 100 = ${pt(r.p)}`] }); };
  const vergleich8 = () => { const r = suche(() => { const A = wahl([24, 25, 28, 30]), B = wahl([20, 25, 26, 32]), a = zz(9, A - 6), b = zz(9, B - 6); return { A, B, a, b, pa: (a * 100) / A, pb: (b * 100) / B }; }, (x) => x.A !== x.B && x.a > x.b && x.pa < x.pb && Number.isInteger(x.pa * 10) && Number.isInteger(x.pb * 10));
    return auswahl(Z(`In der Klasse 8a sind ${r.a} von ${r.A} Jugendlichen für eine Fahrt ans Meer. In der Klasse 8b sind es ${r.b} von ${r.B} Jugendlichen.`, 'Entscheide, in welcher Klasse der Anteil größer ist.'),
      [opt(`Klasse 8b mit ${pt(r.pb)} %`, true), opt(`Klasse 8a mit ${pt(r.pa)} %`, false, 'relativ-absolut-verwechselt'), opt(`Klasse 8a mit ${pt(r.pb)} %`, false), opt('Beide Anteile sind gleich groß.', false)],
      H('E', 'Vergleiche die Anteile in Prozent und nicht die Anzahlen.'), { nachweis: [`${r.a} : ${r.A} · 100 = ${pt(r.pa)}`, `${r.b} : ${r.B} · 100 = ${pt(r.pb)}`, MAX({ 'Klasse 8a': `${pt(r.pa)} %`, 'Klasse 8b': `${pt(r.pb)} %` })] }); };

  const rechnungG = () => { const a = rechnungWahl('G', 'W', K8_ALLE)(); return a && { ...a, hilfen: H('G', 'Kläre zuerst, was gesucht ist: Grundwert, Prozentwert oder Prozentsatz.', '20 % von 50 kg: 50 kg : 100 · 20 = 10 kg.', 'Der Grundwert gehört zu 100 %. Teile ihn durch 100 und rechne mal den Prozentsatz.') }; };

  sechs8(P1, 'F', [bandA('F', 'W', K8_MASS), tab('F', 'P', K8_STUECK, 'fest', [25, 50, 75]), zBild('F', 'G', K8_MASS), typWahl('F', 'W', K8_ALLE), urteil('F', 'W', K8_MASS, true), tab('F', 'G', K8_STUECK, 'fest', [10, 50])]);
  sechs8(P1, 'G', [tab('G', 'W', K8_STUECK, 'luecke'), zBild('G', 'P', K8_MASS), tab('G', 'G', K8_MASS, 'luecke', [5, 20, 30, 40, 60]), typWahl('G', 'G', K8_ALLE), urteil('G', 'P', K8_STUECK, true), rechnungG]);
  sechs8(P1, 'M', [zPlain('M', 'W', ['lohn8'], { Gs: [368, 425, 612, 745], ps: [7, 13, 17, 23, 36, 48] }), zPlain('M', 'P', ['muell8'], { Gs: [240, 360, 450, 640], ps: [7.5, 12.5, 17.5, 32.5] }), wegLuecken('M', 'W'), zPlain('M', 'G', ['miete8'], { Gs: [2450, 2850, 3150, 3650], ps: [28, 32, 36, 44] }),
    rechnungWahl('M', 'G', K8_ALLE), fehlersuche('M', 'P', K8_ALLE)]);
  sechs8(P1, 'E', [zPlain('E', 'W', ['miete8'], { Gs: [2450, 2850, 3150, 3650], ps: [27.5, 32.5, 37.5, 42.5] }), rundP, zPlain('E', 'G', ['muell8'], { Gs: [240, 360, 480, 640], ps: [12.5, 37.5, 62.5, 7.5] }), vergleich8, ueber8, fehlersuche('E', 'G', K8_MASS)]);

  // ---------- P2: Rabatt, Mehrwertsteuer, Skonto, Anteil vom Anteil ----------
  const KR = { ...KPREIS, G: { F: [40, 60, 80, 120, 200, 400], G: [50, 70, 90, 150, 250, 350], M: [45, 65, 85, 125, 240, 360] } };
  const BP = { F: [25, 50], G: [20, 30, 40, 60] };
  const lage = (n, ps, ohneWeg = true) => { const z = prozentZahlen(n, KR, { ps, ohneWeg }), [ein, der, er] = wahl(WAREN); return { z, ein, der, er, text: S(n, `${ein} kostet ${g(z.G)} €.`, `Es gibt ${pt(z.p)} % Rabatt.`), neu: z.G - z.W }; };
  const band = (n, z, offen = true) => bandDaten(KR, z.G, n === 'F' ? [0, 25, 50, 75, 100] : [0, z.p, 100], { gefuellt: z.p, stummU: n === 'F' ? [25, 50, 75].filter((p) => p !== z.p) : [], offenU: offen ? [z.p] : [], fehler: { [`u${z.p}`]: [[E(z.p), PW], [z.G - z.W, FV]] } });
  const hRabatt = (n, z) => H(n, n === 'F' ? 'Der alte Preis gehört zu 100 %. Der Rabatt ist ein Teil davon.' : 'Der alte Preis ist der Grundwert. Der Rabatt ist der Prozentwert.', '25 % Rabatt auf 60 €: Ein Viertel von 60 € sind 15 €.', n === 'F' ? { 50: 'Halbiere den Preis.', 25: 'Halbiere den Preis zweimal.', 75: 'Rechne erst 25 % aus. Nimm den Wert dann mal 3.', 10: 'Teile den Preis durch 10.' }[z.p] : `Rechne erst ${z.m} % aus. Rechne dann auf ${z.p} %.`);
  const hNeu = (n) => H(n, 'Der neue Preis ist der alte Preis minus Rabatt.', '25 % Rabatt auf 60 € sind 15 €. Der neue Preis ist 45 €.', 'Berechne erst den Rabatt in Euro. Ziehe ihn dann vom alten Preis ab.');
  const nwNeu = (z) => [`${t(z.G)} : 100 · ${pt(z.p)} = ${t(z.W)}`, `${t(z.G)} − ${t(z.W)} = ${t(z.G - z.W)}`];
  const fNeu = (z) => [[z.W, FV], [z.G - E(z.p), PW], [z.G + z.W, FR]];
  const bandRabatt = (n) => () => { const L = lage(n, BP[n]); return bandAufgabe(Z(L.text, 'Ergänze das Prozentband.'), band(n, L.z), hRabatt(n, L.z)); };
  const rabattEuro = (n, mitBild, ps) => () => { const L = lage(n, ps ?? (mitBild ? BP[n] : null), false);
    return zahl(Z(L.text, 'Berechne den Rabatt in Euro.'), L.z.W, '€', [[E(L.z.p), PW], [L.neu, FV], [L.z.Wm, 'dreisatz-zwischenwert']], hRabatt(n, L.z), { ...(mitBild ? { bild: bandBild(band(n, L.z)) } : {}), nachweis: [nwNeu(L.z)[0]] }, g); };
  const tabRabatt = (n, pfeile, ps) => () => { const L = lage(n, ps, false); return pTabelle(KR, L.z, Z(L.text, 'Ergänze die Tabelle.'), 'W', pfeile, hRabatt(n, L.z)); };
  const neuerPreis = (n, mitBild, ps) => () => { const L = lage(n, ps ?? (mitBild ? BP[n] : null));
    return zahl(Z(L.text, 'Berechne den neuen Preis.'), L.neu, '€', fNeu(L.z), hNeu(n), { ...(mitBild ? { bild: bandBild(band(n, L.z)) } : {}), nachweis: nwNeu(L.z) }, g); };
  const beides = (n, mitBild, ps) => () => { const L = lage(n, ps ?? (mitBild ? BP[n] : null));
    return luecken(Z(L.text, 'Berechne den Rabatt und den neuen Preis.', 'Rabatt: {{r}} €', 'Neuer Preis: {{n}} €'), { r: [lo(L.z.W, g), fl(L.z.W, [[E(L.z.p), PW], [L.neu, FV]], g)], n: [lo(L.neu, g), fl(L.neu, fNeu(L.z), g)] }, hNeu(n), { ...(mitBild ? { bild: bandBild(band(n, L.z)) } : {}), nachweis: nwNeu(L.z) }); };
  const urteilNeu = (n) => () => { const L = lage(n, BP[n]), kn = kind();
    if (L.z.W === L.neu) return null;
    return auswahl(Z(L.text, `${kn} sagt: „Der neue Preis ist ${g(L.z.W)} €.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${g(L.z.W)} € ist der Rabatt. Der neue Preis ist ${g(L.neu)} €.`, true), opt('Stimmt.', false, FV), opt(`Falsch. Der neue Preis ist ${g(L.z.G - E(L.z.p))} €.`, false, PW)], hNeu(n), { bild: bandBild(band(n, L.z, false)), nachweis: [...nwNeu(L.z), URTEIL(false)] }); };
  const rabattProzent = (n, mitBild) => () => { const L = lage(n, mitBild ? BP[n] : [12, 15, 16, 24, 35, 45]), z = L.z;
    return zahl(Z(S(n, `${L.ein} kostet ${g(z.G)} €.`, `Der Preis ist auf ${g(L.neu)} € reduziert.`), 'Berechne den Rabatt in Prozent.'), Math.round(z.p * 1000), '%', [[z.W, PW], [Math.round((L.neu * 100000) / z.G), FV], [Math.round((z.W * 100000) / L.neu), AG]],
      H(n, 'Berechne zuerst den Rabatt in Euro. Der alte Preis ist der Grundwert.', '60 € sind auf 45 € reduziert. Der Rabatt ist 15 €, das sind 25 %.', 'Teile den Rabatt durch den alten Preis. Rechne dann mal 100.'), { ...(mitBild ? { bild: bandBild(bandDaten(KR, z.G, [0, z.p, 100], { gefuellt: z.p, offenO: [z.p], stummU: [z.p] })) } : {}), nachweis: [`${t(z.G)} − ${t(L.neu)} = ${t(z.W)}`, `${t(z.W)} : ${t(z.G)} · 100 = ${pt(z.p)}`] }); };
  // Zwei Läden: Wo ist es billiger? (G, Anforderungsbereich III)
  const zweiLaeden = () => { const [ein, der] = wahl(WAREN), r = suche(() => { const A = wahl([80, 100, 120, 150, 200]), B = wahl([70, 90, 110, 130, 180]), p = wahl([20, 25, 30, 40]), q = wahl([10, 20]); return { A, B, p, q, a: A - (A * p) / 100, b: B - (B * q) / 100 }; }, (x) => x.A > x.B && x.p > x.q && x.a < x.b && Number.isInteger(x.a) && Number.isInteger(x.b));
    return auswahl(Z(`${ein} kostet im Laden am Markt ${r.A} €.`, `Dort gibt es ${r.p} % Rabatt.`, `Im Laden am Bahnhof kostet ${klein(der)} ${r.B} €.`, `Dort gibt es ${r.q} % Rabatt.`, 'Entscheide, wo der neue Preis kleiner ist.'), [opt(`Am Markt mit ${r.a} €`, true), opt(`Am Bahnhof mit ${r.b} €`, false, 'relativ-absolut-verwechselt'), opt('Beide Preise sind gleich.', false)],
      H('G', 'Berechne für jeden Laden den neuen Preis.', '25 % Rabatt auf 60 € sind 15 €. Der neue Preis ist 45 €.', 'Berechne erst den Rabatt in Euro. Ziehe ihn dann vom alten Preis ab.'),
      { nachweis: [`${r.A} : 100 · ${r.p} = ${(r.A * r.p) / 100}`, `${r.A} − ${(r.A * r.p) / 100} = ${r.a}`, `${r.B} : 100 · ${r.q} = ${(r.B * r.q) / 100}`, `${r.B} − ${(r.B * r.q) / 100} = ${r.b}`, MAX({ 'Am Markt': `${r.a} €`, 'Am Bahnhof': `${r.b} €` }, { min: true })] }); };
  // Mehrwertsteuer und Skonto (ab M).
  const hMwst = (n) => H(n, 'Die Mehrwertsteuer kommt auf den Nettopreis. Der Nettopreis gehört zu 100 %.', 'Berechne die Mehrwertsteuer in Euro und addiere sie zum Nettopreis.');
  const brutto = (n, satz) => () => { const [ein] = wahl(WAREN), N = wahl(satz === 19 ? [45, 80, 120, 150, 240, 350] : [12, 18, 25, 40, 60]), m = (N * satz) / 100, B = N + m, was = satz === 19 ? ein : wahl(['Ein Buch', 'Ein Korb Obst', 'Eine Kiste Gemüse']);
    return zahl(Z(`${was} kostet ohne Mehrwertsteuer ${N} €. Dazu kommen ${satz} % Mehrwertsteuer.`, 'Berechne den Bruttopreis.'), Math.round(B * 1000), '€', [[Math.round(m * 1000), FV], [E(N + satz), PW], [Math.round((N - m) * 1000), FR]], hMwst(n), { nachweis: [`${N} : 100 · ${satz} = ${pt(m)}`, `${N} + ${pt(m)} = ${pt(B)}`] }, g); };
  const mwstLuecken = () => { const N = wahl([36, 48, 64, 75, 90]), m = (N * 7) / 100, B = N + m;
    return luecken(Z(`Ein Einkauf mit Lebensmitteln kostet ohne Mehrwertsteuer ${N} €. Dazu kommen 7 % Mehrwertsteuer.`, 'Berechne die Mehrwertsteuer und den Bruttopreis.', 'Mehrwertsteuer: {{m}} €', 'Bruttopreis: {{b}} €'), { m: [lo(E(m), g), fl(E(m), [[E(7), PW]], g)], b: [lo(E(B), g), fl(E(B), [[E(N + 7), PW], [E(m), FV]], g)] }, hMwst('M'), { nachweis: [`${N} : 100 · 7 = ${pt(m)}`, `${N} + ${pt(m)} = ${pt(B)}`] }); };
  const skonto = (heft) => () => { const R = wahl([450, 620, 840, 1250, 1600, 2400]), s = wahl([2, 3]), d = (R * s) / 100, Zb = R - d;
    return zahl(Z(`Eine Rechnung für neue Fahrräder ist ${R} € hoch. Wer in 10 Tagen zahlt, bekommt ${s} % Skonto.`, heft ? HEFT8 : null, 'Berechne den Betrag mit Skonto.'), Math.round(Zb * 1000), '€', [[Math.round(d * 1000), FV], [E(R - s), PW], [Math.round((R + d) * 1000), FR]],
      H('M', 'Skonto ist ein Nachlass in Prozent. Die Rechnung ist der Grundwert.', 'Berechne das Skonto in Euro und ziehe es von der Rechnung ab.'), { nachweis: [`${R} : 100 · ${s} = ${pt(d)}`, `${R} − ${pt(d)} = ${pt(Zb)}`] }, g); };
  const ANTEIL = [{ e: 'Jugendliche', a: (G, p1) => `An einer Schule sind ${G} Jugendliche. ${p1} % davon haben ein eigenes Konto.`, b: (p2) => `${p2} % der Jugendlichen mit Konto sparen jeden Monat.`, fW: 'Berechne, wie viele Jugendliche jeden Monat sparen.', fP: 'Berechne, wie viel Prozent aller Jugendlichen jeden Monat sparen.', rueck: (p1, p2, b) => `${p1} % der Jugendlichen einer Schule haben ein eigenes Konto. ${p2} % davon sparen jeden Monat. Das sind ${b} Jugendliche.`, fG: 'Berechne, wie viele Jugendliche an der Schule sind.' },
    { e: 'Karten', a: (G, p1) => `Für ein Konzert gibt es ${G} Karten. ${p1} % davon sind Stehplätze.`, b: (p2) => `${p2} % der Stehplätze sind schon verkauft.`, fW: 'Berechne, wie viele Stehplätze verkauft sind.', fP: 'Berechne, wie viel Prozent aller Karten verkaufte Stehplätze sind.', rueck: (p1, p2, b) => `${p1} % der Karten für ein Konzert sind Stehplätze. ${p2} % der Stehplätze sind schon verkauft. Das sind ${b} Karten.`, fG: 'Berechne, wie viele Karten es gibt.' }];
  const anteil = (X, heft) => () => { const c = wahl(ANTEIL), r = suche(() => { const G = wahl([400, 500, 600, 800, 1200]), p1 = wahl([30, 40, 45, 60, 70, 80]), p2 = wahl([15, 20, 35, 40, 60, 75]), a = (G * p1) / 100, b = (a * p2) / 100; return { G, p1, p2, a, b, q: (p1 * p2) / 100 }; }, (x) => Number.isInteger(x.b) && x.p1 !== x.p2 && Number.isInteger(x.q * 10));
    const h = H(X === 'W' ? 'M' : 'E', 'Jeder Prozentsatz hat seinen eigenen Grundwert. Der zweite Prozentsatz bezieht sich nur auf die kleinere Gruppe.', 'Berechne erst die kleinere Gruppe. Sie ist der Grundwert für den zweiten Prozentsatz.'), hf = heft ? HEFT8 : null;
    if (X === 'W') return zahl(Z(`${c.a(r.G, r.p1)} ${c.b(r.p2)}`, hf, c.fW), E(r.b), c.e, [[E((r.G * r.p2) / 100), AG], [E(r.a), SV], [E((r.G * (r.p1 + r.p2)) / 100), PP]], h, { nachweis: [`${r.G} : 100 · ${r.p1} = ${r.a}`, `${r.a} : 100 · ${r.p2} = ${r.b}`] });
    if (X === 'P') return zahl(Z(`${c.a(r.G, r.p1)} ${c.b(r.p2)}`, hf, c.fP), Math.round(r.q * 1000), '%', [[E(r.p2), AG], [E(r.p1 + r.p2), PP], [E(r.b), PW]], h, { nachweis: [`${r.G} : 100 · ${r.p1} = ${r.a}`, `${r.a} : 100 · ${r.p2} = ${r.b}`, `${r.b} : ${r.G} · 100 = ${pt(r.q)}`] });
    return zahl(Z(c.rueck(r.p1, r.p2, r.b), hf, c.fG), E(r.G), c.e, [[E(r.a), SV], [E((r.b * 100) / r.p1), AG], [E((r.b * 100) / (r.p1 + r.p2)), PP]].filter(([w]) => Number.isInteger(w)), h, { nachweis: [`${r.b} : ${r.p2} · 100 = ${r.a}`, `${r.a} : ${r.p1} · 100 = ${r.G}`] }); };
  const fehlerMwst = () => { const [kn, kn2] = zweiKinder(), [ein] = wahl(WAREN), N = wahl([80, 150, 250, 300, 450]), m = (N * 19) / 100;
    return auswahl(Z(`${ein} kostet ohne Mehrwertsteuer ${N} €. Dazu kommen 19 % Mehrwertsteuer. ${kn} möchte den Bruttopreis wissen.`, `${kn2} rechnet: ${N} + 19.`, 'Beschreibe den Fehler.'),
      [opt(`${kn2} hat den Prozentsatz wie Euro addiert. Richtig ist ${N} + ${eu(m)}.`, true), opt(`${kn2} hat richtig gerechnet.`, false, PW), opt(`${kn2} hat die falsche Rechenart gewählt. Richtig ist ${N} − ${eu(m)}.`, false, FR), opt(`${kn2} hat die Mehrwertsteuer vergessen. Richtig ist ${N} · 19.`, false)],
      hMwst('M'), { nachweis: [`${N} : 100 · 19 = ${pt(m)}`, `${N} + ${pt(m)} = ${pt(N + m)}`, FREI('Die richtige Rechnung addiert die Mehrwertsteuer in Euro.')] }); };
  const netto = () => { const [ein] = wahl(TEUER), N = wahl([150, 200, 300, 450, 600]), B = (N * 119) / 100;
    return zahl(Z(`${ein} kostet mit 19 % Mehrwertsteuer ${eu(B)} €.`, 'Berechne den Nettopreis.'), E(N), '€', [[Math.round(B * 81) * 10, AG], [Math.round(B * 19) * 10, FV], [Math.round((B - 19) * 1000), PW]], H('E', 'Der Bruttopreis gehört zu 119 %. Der Nettopreis gehört zu 100 %.'), { nachweis: ['100 + 19 = 119', `${eu(B)} : 119 · 100 = ${N}`] }, g); };
  const rabattSkonto = (heft) => () => { const ein = wahl(['Ein Satz Trikots', 'Ein Tor', 'Ein Zelt']), r = suche(() => { const A = wahl([400, 500, 800, 1200, 1500]), p = wahl([10, 15, 20, 25]), B = A - (A * p) / 100, C = B * 0.98; return { A, p, B, C }; }, (x) => Number.isInteger(Math.round(x.C * 1000) / 10));
    return zahl(Z(`${ein} für den Verein kostet ${r.A} €. Der Händler gibt ${r.p} % Rabatt. Auf den neuen Preis gibt es noch 2 % Skonto.`, heft ? HEFT8 : null, 'Berechne den Endpreis.'), Math.round(r.C * 1000), '€', [[E(r.A - (r.A * (r.p + 2)) / 100), PP], [E(r.B), SV], [E(r.B - (r.A * 2) / 100), AG]],
      H('E', 'Nach dem Rabatt gibt es einen neuen Grundwert. Das Skonto bezieht sich auf den neuen Preis.'), { nachweis: [`${r.A} : 100 · ${r.p} = ${(r.A * r.p) / 100}`, `${r.A} − ${(r.A * r.p) / 100} = ${r.B}`, `${r.B} : 100 · 2 = ${pt((r.B * 2) / 100)}`, `${r.B} − ${pt((r.B * 2) / 100)} = ${pt(r.C)}`] }, g); };
  const dreiFuerZwei = () => { const P = wahl([6, 9, 12, 15, 18]), kn = kind();
    return auswahl(Z(`Ein Laden wirbt: „3 T-Shirts zum Preis von 2“. Ein T-Shirt kostet ${P} €. ${kn} sagt: „Dann spare ich 50 %.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. ${kn} spart ${P} € von ${3 * P} €. Das ist ein Drittel, also etwa 33,3 %.`, true), opt(`Stimmt. Ein T-Shirt ist halb so teuer wie zwei T-Shirts.`, false, AG), opt(`Falsch. ${kn} spart ${P} %.`, false, PW), opt(`Falsch. ${kn} spart 2 von 3 T-Shirts, also etwa 66,7 %.`, false, GW)],
      H('E', 'Der Grundwert ist der Preis ohne das Angebot. Das ist der Preis für 3 T-Shirts.'), { nachweis: [`3 · ${P} = ${3 * P}`, RUND(`${P} : ${3 * P} · 100`, 1, '33,3', { still: true }), URTEIL(false)] }); };
  const reihenfolge = () => { const N = wahl([200, 300, 400, 500]), p = wahl([10, 20, 25]), kn = kind(), a = (N * (100 - p)) / 100, b = (N * (100 - p) * 119) / 10000, c = (N * 119) / 100, d = b;
    return auswahl(Z(`Ein Fahrrad kostet ohne Mehrwertsteuer ${N} €. Es gibt ${p} % Rabatt, und es kommen 19 % Mehrwertsteuer dazu. ${kn} sagt: „Es ist egal, ob der Laden zuerst den Rabatt abzieht oder zuerst die Mehrwertsteuer aufschlägt.“`, 'Beurteile die Aussage.'),
      [opt(`Stimmt. Beide Wege führen zu ${eu(b)} €.`, true), opt(`Falsch. Zuerst der Rabatt ist besser: ${eu(b)} € statt ${eu(c)} €.`, false, SV), opt('Falsch. Zuerst die Mehrwertsteuer ist besser, weil der Rabatt dann größer ist.', false, AG), opt(`Stimmt. Rabatt und Mehrwertsteuer heben sich auf: ${N} €.`, false, PP)],
      H('E', 'Rechne beide Wege mit Faktoren. Beim Multiplizieren darfst du die Faktoren vertauschen.'), { nachweis: [`100 − ${p} = ${100 - p}`, '100 + 19 = 119', `${N} : 100 · ${100 - p} = ${pt(a)}`, `${pt(a)} : 100 · 119 = ${pt(b)}`, `${N} : 100 · 119 = ${pt(c)}`, `${pt(c)} : 100 · ${100 - p} = ${pt(d)}`, URTEIL(true)] }); };

  sechs8(P2, 'F', [bandRabatt('F'), tabRabatt('F', 'fest', [10, 25, 50]), neuerPreis('F', true), beides('F', true), urteilNeu('F'), rabattEuro('F', true)]);
  sechs8(P2, 'G', [tabRabatt('G', 'luecke', [5, 15, 20, 30, 40]), neuerPreis('G', true), rabattProzent('G', true), beides('G', false, [10, 20, 30, 40]), urteilNeu('G'), zweiLaeden]);
  sechs8(P2, 'M', [brutto('M', 19), mwstLuecken, skonto(true), rabattProzent('M', false), anteil('W'), fehlerMwst]);
  sechs8(P2, 'E', [netto, rabattSkonto(true), anteil('P'), reihenfolge, anteil('G'), dreiFuerZwei]);
}

// ====================== 8.5.2 Vermehrter und verminderter Grundwert ======================
const LAGEN = {
  preisAuf: () => { const [ein, der] = wahl(WAREN); return { auf: true, k: KPREIS, s: (A, p) => [`${ein} kostet ${A} €.`, `Der Preis steigt um ${p} %.`], f: 'Berechne den neuen Preis.', rs: (B, p) => [`Nach einer Preiserhöhung um ${p} % kostet ${klein(ein)} ${B} €.`], rf: 'Berechne den alten Preis.', neu: 'Der neue Preis', alt: 'Der alte Preis', dW: 'Erhöhung', nW: 'Neuer Preis', aW: 'Alter Preis', was: klein(der) }; },
  preisAb: () => { const [ein, der] = wahl(WAREN); return { auf: false, k: KPREIS, s: (A, p) => [`${ein} kostet ${A} €.`, `Der Preis sinkt um ${p} %.`], f: 'Berechne den neuen Preis.', rs: (B, p) => [`Nach einer Preissenkung um ${p} % kostet ${klein(ein)} ${B} €.`], rf: 'Berechne den alten Preis.', neu: 'Der neue Preis', alt: 'Der alte Preis', dW: 'Senkung', nW: 'Neuer Preis', aW: 'Alter Preis', was: klein(der) }; },
  lohnAuf: () => { const kn = kind(); return { auf: true, k: { e: '€', kopf: 'Lohn', geld: true }, s: (A, p) => [`${kn} verdient beim Ferienjob ${A} € im Monat.`, `Der Lohn steigt um ${p} %.`], f: 'Berechne den neuen Lohn.', rs: (B, p) => [`Nach einer Lohnerhöhung um ${p} % verdient ${kn} ${B} € im Monat.`], rf: 'Berechne den alten Lohn.', neu: 'Der neue Lohn', alt: 'Der alte Lohn', dW: 'Erhöhung', nW: 'Neuer Lohn', aW: 'Alter Lohn', As: { F: [200, 240, 400], G: [220, 260, 300, 500], M: [380, 450, 560], E: [356, 480, 640] } }; },
  vereinAuf: () => ({ auf: true, k: { e: 'Mitglieder', kopf: 'Mitglieder', stueck: true }, s: (A, p) => [`Ein Sportverein hat ${A} Mitglieder.`, `Die Zahl der Mitglieder steigt um ${p} %.`], f: 'Berechne die neue Zahl der Mitglieder.', rs: (B, p) => [`Nach einem Zuwachs um ${p} % hat ein Sportverein ${B} Mitglieder.`], rf: 'Berechne die alte Zahl der Mitglieder.', neu: 'Die neue Zahl', alt: 'Die alte Zahl', dW: 'Zuwachs', nW: 'Neue Zahl', aW: 'Alte Zahl' }),
  badAb: () => ({ auf: false, k: { e: 'Gäste', kopf: 'Gäste', stueck: true }, s: (A, p) => [`Ein Freibad hat im Juli ${A} Gäste.`, `Im August sinkt die Zahl der Gäste um ${p} %.`], f: 'Berechne die Zahl der Gäste im August.', rs: (B, p) => [`Ein Freibad hat im August ${B} Gäste.`, `Das sind ${p} % weniger als im Juli.`], rf: 'Berechne die Zahl der Gäste im Juli.', neu: 'Die neue Zahl', alt: 'Die alte Zahl', dW: 'Rückgang', nW: 'Neue Zahl', aW: 'Alte Zahl' }),
};
const AUF = ['preisAuf', 'lohnAuf', 'vereinAuf'], AB = ['preisAb', 'badAb'];
const AS = { F: [40, 60, 80, 120, 160, 200, 240, 400], G: [60, 80, 120, 140, 160, 180, 220, 260, 300, 500], M: [65, 84, 129, 245, 380, 560], E: [72, 96, 148, 264, 356, 480] }, AS_STUECK = { F: [400, 800, 1200, 2000], G: [600, 1200, 1800, 2400, 3000], M: [250, 350, 450, 600, 800, 1200], E: [240, 360, 480, 640, 1200] };
const PS = { F: [10, 20, 25, 50], G: [5, 10, 15, 20, 30, 40], M: [3, 4, 6, 7, 8, 12, 15, 18, 35], E: [2.5, 3.5, 7.5, 12.5, 17.5] }, P_BAND = [20, 25, 50], P_TAB_AUF = [10, 20, 25, 50], P_TAB_AB = { F: [10, 20, 25, 50], G: [10, 20, 25, 30, 40] };

export function grundwert8() {
  const V1 = '8.5.2-V1', V2 = '8.5.2-V2';
  // Lage mit Zahlen: c der Zusammenhang, x die Zahlen, f die Schreibweise.
  const lage = (n, namen, ps, As) => { const c = LAGEN[wahl(namen)](), x = aenderung(n, c.auf, { ps: ps ?? PS[n], As: As ?? (c.As ?? (c.k.stueck ? AS_STUECK : AS))[n], stueck: Boolean(c.k.stueck) }), f = fk(c.k); return { c, x, f, text: S(n, ...c.s(f(x.A), pt(x.p))), rtext: S(n, ...c.rs(f(x.B), pt(x.p))) }; };
  const rechne = (c) => (c.auf ? '+' : '−');
  // Prozentband: Erhöhung bis 150 % mit den Teilstrichen 0, 100 und 100 + p; Senkung mit 0, 100 − p und 100.
  const band = (L, offenU, o = {}) => bandDaten(L.c.k, L.x.A, L.c.auf ? [0, 100, L.x.q] : [0, L.x.q, 100], { bis: !L.c.auf ? 100 : L.x.q <= 125 ? 125 : 150, gefuellt: L.x.q, offenU, ...o });
  const hNeu = (n, c) => (n === 'M' || n === 'E' ? H(n, c.auf ? 'Bei einer Erhöhung um p % ist der Wachstumsfaktor q = 1 + p : 100.' : 'Bei einer Senkung um p % ist der Abnahmefaktor q = 1 − p : 100.', 'Multipliziere den alten Wert mit dem Faktor q.')
    : H(n, 'Der alte Wert gehört zu 100 %.', c.auf ? '40 € steigen um 25 %: 25 % von 40 € sind 10 €. Neu sind es 50 €.' : '40 € sinken um 25 %: 25 % von 40 € sind 10 €. Neu sind es 30 €.', c.auf ? 'Berechne erst die Erhöhung. Addiere sie zum alten Wert.' : 'Berechne erst die Senkung. Ziehe sie vom alten Wert ab.'));
  const hAlt = (n, c) => (n === 'M' || n === 'E' ? H(n, 'Der neue Wert ist der alte Wert mal Faktor q.', 'Teile den neuen Wert durch den Faktor q.')
    : H(n, 'Gesucht ist der alte Wert. Er gehört zu 100 %.', c.auf ? 'Nach 25 % Erhöhung sind es 50 €. Dann sind 125 % genau 50 € und 100 % sind 40 €.' : 'Nach 25 % Senkung sind es 30 €. Dann sind 75 % genau 30 € und 100 % sind 40 €.', 'Rechne erst auf einfache Prozente. Rechne dann auf 100 %.'));
  const nwNeu = (x, c) => [`${t(x.A)} : 100 · ${pt(x.p)} = ${t(x.d)}`, `${t(x.A)} ${rechne(c)} ${t(x.d)} = ${t(x.B)}`];
  const nwAlt = (x, c) => [`100 ${rechne(c)} ${pt(x.p)} = ${pt(x.q)}`, `${t(x.B)} : ${pt(x.q)} · 100 = ${t(x.A)}`];
  const fNeu = (x, c) => [[x.d, FV], [c.auf ? x.A + E(x.p) : x.A - E(x.p), PW], [c.auf ? x.A - x.d : x.A + x.d, FR]];
  const fAlt = (x, c) => [[c.auf ? x.B - wVon(x.B, x.p) : x.B + wVon(x.B, x.p), AG], [c.auf ? x.B - E(x.p) : x.B + E(x.p), PW], [wVon(x.B, x.q), FR]];
  const q = (x) => Math.round(x.q * 10);

  // ---------- V1: den neuen Wert berechnen ----------
  const tabNeu = (n, namen, pfeile, ps) => () => { const L = lage(n, namen, ps); return pTabelle(L.c.k, alsProzent(L.x), Z(L.text, `${L.c.neu} gehört zu ${L.x.q} %.`, 'Ergänze die Tabelle.'), 'W', pfeile, hNeu(n, L.c)); };
  const neuBild = (n, namen) => () => { const L = lage(n, namen, P_BAND); return zahl(Z(L.text, L.c.f), L.x.B, L.c.k.e, fNeu(L.x, L.c), hNeu(n, L.c), { bild: bandBild(band(L, [L.x.q])), nachweis: nwNeu(L.x, L.c) }, L.f); };
  const satzLuecken = (n, namen, mitBild) => () => { const L = lage(n, namen, mitBild ? P_BAND : null), { c, x } = L;
    return luecken(Z(L.text, n === 'F' ? 'Berechne die neuen Prozente und den neuen Wert.' : 'Berechne den neuen Prozentsatz und den neuen Wert.', `${n === 'F' ? 'Neue Prozente' : 'Neuer Prozentsatz'}: 100 % ${rechne(c)} ${x.p} % = {{q}} %`, `${c.nW}: {{n}} ${c.k.e}`), { q: [lo(E(x.q)), fl(E(x.q), [[E(x.p), FV], [E(c.auf ? 100 - x.p : 100 + x.p), FR]])], n: [lo(x.B, L.f), fl(x.B, fNeu(x, c), L.f)] },
      hNeu(n, c), { ...(mitBild ? { bild: bandBild(band(L, [x.q], { stummO: [x.q] })) } : {}), nachweis: [`100 ${rechne(c)} ${x.p} = ${x.q}`, `${t(x.A)} : 100 · ${x.q} = ${t(x.B)}`] }); };
  const urteilNeu = (n, namen, mitBild) => () => { const L = lage(n, namen, mitBild ? P_BAND : null), { c, x } = L, kn = kind(), falsch = mitBild ? x.d : (c.auf ? x.A + E(x.p) : x.A - E(x.p)), andere = mitBild ? (c.auf ? x.A + E(x.p) : x.A - E(x.p)) : x.d;
    if (falsch === x.B || andere === x.B || falsch === andere || andere <= 0) return null;
    return auswahl(Z(L.text, `${kn} sagt: „${c.neu} ist ${zeig(c.k, falsch)}.“`, 'Beurteile die Aussage.'), [opt(mitBild ? `Falsch. ${zeig(c.k, x.d)} ist nur die Änderung. ${c.neu} ist ${zeig(c.k, x.B)}.` : `Falsch. ${x.p} % von ${zeig(c.k, x.A)} sind ${zeig(c.k, x.d)}. ${c.neu} ist ${zeig(c.k, x.B)}.`, true), opt('Stimmt.', false, mitBild ? FV : PW), opt(`Falsch. ${c.neu} ist ${zeig(c.k, andere)}.`, false, mitBild ? PW : FV)],
      hNeu(n, c), { ...(mitBild ? { bild: bandBild(band(L, [], { stummU: [x.q] })) } : {}), nachweis: [...nwNeu(x, c), URTEIL(false)] }); };
  const satzWahl = (n, namen, rueck) => () => { const L = lage(n, namen, P_BAND), { c, x } = L;
    if (new Set([x.q, x.p, c.auf ? 100 - x.p : 100 + x.p]).size < 3) return null;
    return auswahl(Z(rueck ? L.rtext : L.text, `Entscheide, zu wie viel Prozent ${klein(c.neu)} gehört.`), [opt(`${x.q} %`, true), opt(`${x.p} %`, false, FV), opt(`${c.auf ? 100 - x.p : 100 + x.p} %`, false, FR)],
      H(n, `${c.alt} gehört zu 100 %.`, 'Ein Preis sinkt um 10 %. Dann gehört der neue Preis zu 90 %.', c.auf ? 'Addiere die Prozente der Erhöhung zu 100 %.' : 'Ziehe die Prozente der Senkung von 100 % ab.'), { bild: bandBild(band(L, [], { stummO: [x.q], stummU: rueck ? [100] : [x.q] })), nachweis: [`100 ${rechne(c)} ${x.p} = ${x.q}`] }); };
  const zweiSchritt = (n, namen) => () => { const L = lage(n, namen, [5, 15, 30, 35, 45]), { c, x } = L;
    return luecken(Z(L.text, `Berechne die Änderung und den neuen Wert.`, `${c.dW}: {{d}} ${c.k.e}`, `${c.nW}: {{n}} ${c.k.e}`), { d: [lo(x.d, L.f), fl(x.d, [[E(x.p), PW], [x.B, FV]], L.f)], n: [lo(x.B, L.f), fl(x.B, fNeu(x, c), L.f)] }, hNeu(n, c), { nachweis: nwNeu(x, c) }); };
  const zweiPreise = () => { const [[, d1], [, d2]] = suche(() => [wahl(WAREN), wahl(WAREN)], ([u, v]) => u !== v), r = suche(() => { const A = wahl([60, 80, 120, 150]), B = wahl([100, 140, 160, 200]), p = wahl([10, 20, 25]); return { A, B, p, a: A + (A * p) / 100, b: B - (B * p) / 100 }; }, (x) => x.A < x.B && x.a > x.b && Number.isInteger(x.a) && Number.isInteger(x.b));
    return auswahl(Z(`${d1} kostet ${r.A} €.`, `Der Preis steigt um ${r.p} %.`, `${d2} kostet ${r.B} €.`, `Der Preis sinkt um ${r.p} %.`, 'Entscheide, was jetzt mehr kostet.'), [opt(`${d1} mit ${r.a} €`, true), opt(`${d2} mit ${r.b} €`, false, AG), opt('Beide kosten jetzt gleich viel.', false)],
      H('G', 'Berechne beide neuen Preise.', '40 € steigen um 25 %: 25 % von 40 € sind 10 €. Neu sind es 50 €.', 'Berechne zu jedem Preis die Änderung in Euro.'), { nachweis: [`${r.A} : 100 · ${r.p} = ${(r.A * r.p) / 100}`, `${r.A} + ${(r.A * r.p) / 100} = ${r.a}`, `${r.B} : 100 · ${r.p} = ${(r.B * r.p) / 100}`, `${r.B} − ${(r.B * r.p) / 100} = ${r.b}`, MAX({ [d1]: `${r.a} €`, [d2]: `${r.b} €` })] }); };
  const fq = (c) => (c.auf ? 'Wachstumsfaktor' : 'Abnahmefaktor');
  const nwQ = (x, c) => `1 ${rechne(c)} ${pt(x.p)} : 100 = ${t(q(x))}`;
  const faktorLuecken = (n, namen, rueck) => () => { const L = lage(n, namen), { c, x } = L;
    return luecken(Z(rueck ? L.rtext : L.text, rueck ? `Berechne den ${fq(c)} und den alten Wert.` : `Berechne den ${fq(c)} und den neuen Wert.`, `${fq(c)}: q = {{q}}`, rueck ? `${c.aW}: {{w}} ${c.k.e}` : `${c.nW}: {{w}} ${c.k.e}`),
      { q: [lo(q(x)), fl(q(x), [[Math.round(x.p * 10), FO], [c.auf ? 1000 + Math.round(x.p * 100) : 1000 - Math.round(x.p * 100), PD], [c.auf ? 1000 - Math.round(x.p * 10) : 1000 + Math.round(x.p * 10), FR]])], w: rueck ? [lo(x.A, L.f), fl(x.A, fAlt(x, c), L.f)] : [lo(x.B, L.f), fl(x.B, fNeu(x, c), L.f)] },
      rueck ? hAlt(n, c) : hNeu(n, c), { nachweis: [nwQ(x, c), rueck ? `${t(x.B)} : ${t(q(x))} = ${t(x.A)}` : `${t(x.A)} · ${t(q(x))} = ${t(x.B)}`] }); };
  const neuZahl = (n, namen, heft) => () => { const L = lage(n, namen), { c, x } = L; return zahl(Z(L.text, heft ? HEFT8 : null, c.f), x.B, c.k.e, fNeu(x, c), hNeu(n, c), { nachweis: [nwQ(x, c), `${t(x.A)} · ${t(q(x))} = ${t(x.B)}`] }, L.f); };
  const faktorWahl = () => { const auf = wahl([true, false]), p = wahl([4, 6, 8, 12, 15, 35]), richtig = auf ? 100 + p : 100 - p, d = (v) => t(v * 10);
    return auswahl(Z(`Ein Preis ${auf ? 'steigt' : 'sinkt'} um ${p} %.`, 'Kreuze den passenden Faktor an.'), [opt(d(richtig), true), opt(d(auf ? 100 - p : 100 + p), false, FR), opt(d(p), false, FO), opt(d(auf ? 100 + 10 * p : 100 - p / 10), false, PD)],
      H('M', 'Der alte Preis gehört zu 100 %, also zum Faktor 1.', auf ? 'Addiere den Prozentsatz als Dezimalzahl zu 1.' : 'Ziehe den Prozentsatz als Dezimalzahl von 1 ab.'), { nachweis: [`1 ${auf ? '+' : '−'} ${p} : 100 = ${d(richtig)}`] }); };
  const faktorProzent = () => { const auf = wahl([true, false]), p = wahl([4, 6, 8, 12, 15, 35]), f = t((auf ? 100 + p : 100 - p) * 10);
    return zahl(Z(`Ein Preis wird mit dem Faktor ${f} multipliziert.`, `Berechne, um wie viel Prozent der Preis ${auf ? 'steigt' : 'sinkt'}.`), E(p), '%', [[E(auf ? 100 + p : 100 - p), FV], [E(p) / 10, PD], [E(p) * 10, PD]],
      H('M', 'Der Faktor 1 bedeutet 100 %. Der Unterschied zu 1 ist die Änderung.', 'Berechne den Unterschied zwischen dem Faktor und 1. Schreibe ihn in Prozent.'), { nachweis: [auf ? `(${f} − 1) · 100 = ${p}` : `(1 − ${f}) · 100 = ${p}`] }); };
  const fehlerFaktor = (rueck) => () => { const L = lage('M', rueck ? ['preisAuf'] : ['preisAuf', 'lohnAuf'], [15, 20, 25, 35]), { c, x } = L, [kn, kn2] = zweiKinder(), A = g(x.A), B = g(x.B), f = t(q(x)), klein1 = t(Math.round(x.p * 10)), gegen = t(1000 - Math.round(x.p * 10));
    if (rueck) return auswahl(Z(L.rtext, `${kn} sucht den alten Preis.`, `${kn2} rechnet: ${B} · ${gegen}.`, 'Beschreibe den Fehler.'), [opt(`${kn2} hat die ${x.p} % vom neuen Preis abgezogen. Richtig ist ${B} : ${f}.`, true), opt(`${kn2} hat richtig gerechnet.`, false, AG), opt(`${kn2} hat den falschen Faktor gewählt. Richtig ist ${B} · ${f}.`, false, FR), opt(`${kn2} hat den falschen Faktor gewählt. Richtig ist ${B} : ${klein1}.`, false, FO)],
      hAlt('M', c), { nachweis: [`${B} : ${f} = ${A}`, FREI('Die Prozente beziehen sich auf den alten Preis, also teilt man durch den Faktor.')] });
    return auswahl(Z(L.text, `${kn} sucht den neuen Wert.`, `${kn2} rechnet: ${A} · ${klein1}.`, 'Beschreibe den Fehler.'), [opt(`${kn2} hat nur die Erhöhung berechnet. Richtig ist ${A} · ${f}.`, true), opt(`${kn2} hat richtig gerechnet.`, false, FO), opt(`${kn2} hat den falschen Faktor gewählt. Richtig ist ${A} · ${gegen}.`, false, FR), opt(`${kn2} hat den falschen Faktor gewählt. Richtig ist ${A} · ${x.p}.`, false, PW)],
      hNeu('M', c), { nachweis: [`${A} · ${f} = ${B}`, FREI('Der Faktor für eine Erhöhung ist größer als 1.')] }); };
  // Zwei Änderungen nacheinander (E).
  const zwei = () => suche(() => { const A = wahl([200, 400, 500, 800, 1200]), p1 = wahl([10, 20, 25, 50]), p2 = wahl([10, 20, 25, 40]), B = A + (A * p1) / 100, C = B - (B * p2) / 100; return { A, p1, p2, B, C, d1: (A * p1) / 100, d2: (B * p2) / 100 }; }, (x) => x.p1 !== x.p2 && Number.isInteger(x.C) && x.C !== x.A);
  const nwZwei = (r) => [`${r.A} : 100 · ${r.p1} = ${r.d1}`, `${r.A} + ${r.d1} = ${r.B}`, `${r.B} : 100 · ${r.p2} = ${r.d2}`, `${r.B} − ${r.d2} = ${r.C}`];
  const zweiAend = () => { const r = zwei(), [ein] = wahl(TEUER);
    return zahl(Z(`${ein} kostet ${r.A} €. Der Preis steigt um ${r.p1} %. Später sinkt der neue Preis um ${r.p2} %.`, 'Berechne den Endpreis.'), E(r.C), '€', [[E(r.A + (r.A * (r.p1 - r.p2)) / 100), PP], [E(r.B), SV], [E(r.B - (r.A * r.p2) / 100), AG]], H('E', 'Nach der ersten Änderung gibt es einen neuen Grundwert. Jede Änderung hat ihren eigenen Faktor.'), { nachweis: nwZwei(r) }); };
  const gesamtFaktor = () => { const [p1, p2] = wahl([[20, 10], [10, 30], [20, 25], [50, 20], [10, 40]]), q1 = 100 + p1, q2 = 100 + p2, ges = q1 * q2, r = ges / 100 - 100;
    return luecken(Z(`Ein Preis steigt erst um ${p1} % und dann noch einmal um ${p2} %.`, 'Bestimme den Gesamtfaktor und die gesamte Änderung in Prozent.', 'Gesamtfaktor: {{q}}', 'Änderung insgesamt: {{r}} %'), { q: [lo(ges / 10), fl(ges / 10, [[(100 + p1 + p2) * 10, PP]])], r: [lo(E(r)), fl(E(r), [[E(p1 + p2), PP]])] },
      H('E', 'Multipliziere die beiden Wachstumsfaktoren. Der Unterschied zu 1 ist die gesamte Änderung.'), { nachweis: [`1 + ${p1} : 100 = ${t(q1 * 10)}`, `1 + ${p2} : 100 = ${t(q2 * 10)}`, `${t(q1 * 10)} · ${t(q2 * 10)} = ${t(ges / 10)}`, `(${t(ges / 10)} − 1) · 100 = ${pt(r)}`] }); };
  const plusMinus = () => { const A = wahl([200, 300, 400, 500, 800]), p = wahl([10, 20, 50]), d1 = (A * p) / 100, B = A + d1, d2 = (B * p) / 100, C = B - d2, kn = kind(), [ein, der] = wahl(TEUER);
    return auswahl(Z(`${ein} kostet ${A} €. Der Preis steigt um ${p} %. Später sinkt der neue Preis wieder um ${p} %. ${kn} sagt: „Dann kostet ${klein(der)} wieder ${A} €.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Der Preis ist am Ende ${C} €, denn die zweiten ${p} % beziehen sich auf ${B} €.`, true), opt(`Stimmt. Plus ${p} % und minus ${p} % heben sich auf.`, false, AG), opt(`Falsch. Der Preis ist am Ende ${A - 2 * p} €.`, false, PW), opt(`Falsch. Der Preis ist am Ende ${B} €.`, false, SV)],
      H('E', 'Nach der ersten Änderung gibt es einen neuen Grundwert. Rechne Schritt für Schritt.'), { nachweis: [`${A} : 100 · ${p} = ${d1}`, `${A} + ${d1} = ${B}`, `${B} : 100 · ${p} = ${d2}`, `${B} − ${d2} = ${C}`, URTEIL(false)] }); };
  const faktorAusWerten = () => { const r = suche(() => { const A = wahl([80, 120, 160, 250, 400]), p = wahl([15, 35, 45, 12, 8]), auf = wahl([true, false]); return { A, p, auf, B: auf ? A + (A * p) / 100 : A - (A * p) / 100 }; }, (x) => Number.isInteger(x.B)), f = (r.auf ? 100 + r.p : 100 - r.p) * 10;
    return luecken(Z(`Ein Wert ändert sich von ${r.A} auf ${r.B}.`, 'Bestimme den Faktor und die Änderung in Prozent.', 'Faktor: q = {{q}}', `${r.auf ? 'Zunahme' : 'Abnahme'}: {{r}} %`), { q: [lo(f), fl(f, [[Math.round((r.A * 1000) / r.B), GW]].filter(([w]) => Number.isInteger(w)))], r: [lo(E(r.p)), fl(E(r.p), [[E(Math.abs(r.B - r.A)), PW], [E(r.auf ? 100 + r.p : 100 - r.p), FV]])] },
      H('E', 'Der Faktor ist der neue Wert geteilt durch den alten Wert. Der Unterschied zu 1 ist die Änderung.'), { nachweis: [`${r.B} : ${r.A} = ${t(f)}`, r.auf ? `(${t(f)} − 1) · 100 = ${r.p}` : `(1 − ${t(f)}) · 100 = ${r.p}`] }); };
  const mehrmals = () => { const [A, p, k] = wahl([[1000, 10, 3], [2000, 10, 3], [500, 20, 2], [1000, 20, 2], [800, 50, 2]]), kn = kind(), nw = []; let v = A;
    for (let i = 0; i < k; i++) { const d = (v * p) / 100; nw.push(`${v} : 100 · ${p} = ${d}`, `${v} + ${d} = ${v + d}`); v += d; }
    const ges = ((v - A) * 100) / A;
    return auswahl(Z(`Ein Preis von ${A} € steigt ${k === 2 ? 'zweimal' : 'dreimal'} nacheinander um ${p} %. ${kn} sagt: „Dann ist der Preis insgesamt um ${k * p} % gestiegen.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Der Preis ist am Ende ${v} €. Das sind ${pt(ges)} % mehr.`, true), opt(`Stimmt. ${k} · ${p} % sind ${k * p} %.`, false, PP), opt(`Falsch. Der Preis ist am Ende ${A + k * p} €.`, false, PW), opt(`Falsch. Der Preis ist am Ende ${A + (A * p) / 100} €.`, false, SV)],
      H('E', 'Jede Erhöhung bezieht sich auf den Preis davor. Rechne Schritt für Schritt oder multipliziere die Faktoren.'), { nachweis: [...nw, `${v} − ${A} = ${v - A}`, `${v - A} : ${A} · 100 = ${pt(ges)}`, URTEIL(false)] }); };

  sechs8(V1, 'F', [tabNeu('F', AUF, 'fest', P_TAB_AUF), neuBild('F', AB), satzLuecken('F', AUF, true), tabNeu('F', AB, 'fest', P_TAB_AB.F), urteilNeu('F', ['preisAuf', 'preisAb'], true), satzWahl('F', AB, false)]);
  sechs8(V1, 'G', [tabNeu('G', AUF, 'luecke', P_TAB_AUF), zweiSchritt('G', AUF), neuBild('G', AB), satzLuecken('G', AB, true), urteilNeu('G', ['preisAuf', 'preisAb'], false), zweiPreise]);
  sechs8(V1, 'M', [faktorLuecken('M', AUF, false), neuZahl('M', AB), faktorWahl, faktorProzent, neuZahl('M', ['lohnAuf', 'vereinAuf']), fehlerFaktor(false)]);
  sechs8(V1, 'E', [neuZahl('E', ['preisAuf', 'lohnAuf', 'preisAb']), zweiAend, gesamtFaktor, plusMinus, faktorAusWerten, mehrmals]);

  // ---------- V2: den alten Wert berechnen ----------
  const tabAlt = (n, namen, pfeile, ps) => () => { const L = lage(n, namen, ps); return pTabelle(L.c.k, alsProzent(L.x), Z(L.rtext, `${L.c.neu} gehört zu ${L.x.q} %.`, 'Ergänze die Tabelle.'), 'G', pfeile, hAlt(n, L.c)); };
  const altBild = (n, namen) => () => { const L = lage(n, namen, P_BAND); return zahl(Z(L.rtext, L.c.rf), L.x.A, L.c.k.e, fAlt(L.x, L.c), hAlt(n, L.c), { bild: bandBild(band(L, [100])), nachweis: nwAlt(L.x, L.c) }, L.f); };
  const bandAlt = (n, namen) => () => { const L = lage(n, namen, [20, 25, 30, 40, 50]); return bandAufgabe(Z(L.rtext, 'Ergänze das Prozentband.'), band(L, [100], { fehler: { u100: fAlt(L.x, L.c) } }), hAlt(n, L.c)); };
  const urteilAlt = (n, namen) => () => { const L = lage(n, namen, P_BAND), { c, x } = L, kn = kind(), falsch = fAlt(x, c)[0][0], andere = fAlt(x, c)[1][0];
    if (!Number.isInteger(falsch) || falsch % 500 !== 0 || falsch === x.A || andere === x.A || falsch === andere) return null;
    return auswahl(Z(L.rtext, `${kn} sagt: „${c.alt} war ${zeig(c.k, falsch)}.“`, 'Beurteile die Aussage.'), [opt(`Falsch. ${c.neu} gehört zu ${x.q} %. ${c.alt} war ${zeig(c.k, x.A)}.`, true), opt('Stimmt.', false, AG), opt(`Falsch. ${c.alt} war ${zeig(c.k, andere)}.`, false, PW)],
      hAlt(n, c), { bild: bandBild(band(L, [], { stummU: [100] })), nachweis: [...nwAlt(x, c), URTEIL(false)] }); };
  const beidesAlt = (n, namen) => () => { const L = lage(n, namen, P_BAND), { c, x } = L;
    return luecken(Z(L.rtext, 'Berechne den alten Wert und die Änderung.', `${c.aW}: {{a}} ${c.k.e}`, `${c.dW}: {{d}} ${c.k.e}`), { a: [lo(x.A, L.f), fl(x.A, fAlt(x, c), L.f)], d: [lo(x.d, L.f), fl(x.d, [[wVon(x.B, x.p), AG], [E(x.p), PW]], L.f)] },
      hAlt(n, c), { bild: bandBild(band(L, [100])), nachweis: [...nwAlt(x, c), c.auf ? `${t(x.B)} − ${t(x.A)} = ${t(x.d)}` : `${t(x.A)} − ${t(x.B)} = ${t(x.d)}`] }); };
  const altZahl = (n, namen, heft, ps) => () => { const L = lage(n, namen, ps), { c, x } = L; return zahl(Z(L.rtext, heft ? HEFT8 : null, c.rf), x.A, c.k.e, fAlt(x, c), hAlt(n, c), { nachweis: [nwQ(x, c), `${t(x.B)} : ${t(q(x))} = ${t(x.A)}`] }, L.f); };
  const rechnungAlt = () => { const L = lage('M', ['preisAuf', 'preisAb'], [15, 20, 25, 35]), { c, x } = L, B = g(x.B), f = t(q(x)), gegen = t(c.auf ? 1000 - x.p * 10 : 1000 + x.p * 10);
    return auswahl(Z(L.rtext, c.rf, 'Kreuze die passende Rechnung an.'), [opt(`${B} : ${f}`, true), opt(`${B} · ${gegen}`, false, AG), opt(`${B} ${c.auf ? '−' : '+'} ${x.p}`, false, PW), opt(`${B} · ${f}`, false, FR)], hAlt('M', c), { nachweis: [`${B} : ${f} = ${t(x.A)}`, FREI('Die Rechnung führt zum nachgerechneten alten Preis.')] }); };
  const nettoM = () => { const [ein] = wahl(WAREN), N = wahl([40, 60, 90, 120, 150, 180]), B = (N * 119) / 100;
    return zahl(Z(`${ein} kostet mit 19 % Mehrwertsteuer ${eu(B)} €.`, 'Berechne den Preis ohne Mehrwertsteuer.'), E(N), '€', [[Math.round(B * 81) * 10, AG], [Math.round(B * 19) * 10, FV], [Math.round((B - 19) * 1000), PW]], H('M', 'Der Preis mit Mehrwertsteuer ist der Preis ohne Mehrwertsteuer mal 1,19.', 'Teile den Preis mit Mehrwertsteuer durch 1,19.'), { nachweis: ['1 + 19 : 100 = 1,19', `${eu(B)} : 1,19 = ${N}`] }, g); };
  const zweiRueck = () => { const r = zwei(), [ein] = wahl(TEUER);
    return zahl(Z(`${ein} wird erst um ${r.p1} % teurer. Später sinkt der neue Preis um ${r.p2} %. Am Ende ist der Preis ${r.C} €.`, 'Berechne den Preis am Anfang.'), E(r.A), '€', [[E(r.B), SV], [Math.round((r.C * 100000) / (100 + r.p1 - r.p2)), PP], [E(r.C - (r.C * r.p1) / 100 + (r.C * r.p2) / 100), AG]].filter(([w]) => Number.isInteger(w)),
      H('E', 'Rechne rückwärts: Mache zuerst die letzte Änderung rückgängig, dann die erste.'), { nachweis: [`100 − ${r.p2} = ${100 - r.p2}`, `${r.C} : ${100 - r.p2} · 100 = ${r.B}`, `100 + ${r.p1} = ${100 + r.p1}`, `${r.B} : ${100 + r.p1} · 100 = ${r.A}`] }); };
  const ersparnis = () => { const L = lage('E', ['preisAb'], [15, 20, 35, 40], [80, 120, 160, 240, 360]), { x } = L;
    return zahl(Z(L.rtext, 'Berechne, wie viel Euro die Preissenkung ausmacht.'), x.d, '€', [[wVon(x.B, x.p), AG], [x.A, FV], [E(x.p), PW]], H('E', 'Berechne zuerst den alten Preis. Die Prozente beziehen sich auf den alten Preis.'), { nachweis: [...nwAlt(x, L.c), `${t(x.A)} − ${t(x.B)} = ${t(x.d)}`] }, g); };
  const mwstUrteil = () => { const N = wahl([200, 300, 500, 600]), B = (N * 119) / 100, kn = kind(), [ein] = wahl(TEUER), falsch = Math.round(B * 19) / 100;
    return auswahl(Z(`${ein} kostet mit 19 % Mehrwertsteuer ${B} €. ${kn} sagt: „Die Mehrwertsteuer ist 19 % von ${B} €, also ${eu(falsch)} €.“`, 'Beurteile die Aussage.'),
      [opt(`Falsch. Die 19 % beziehen sich auf den Nettopreis ${N} €. Die Mehrwertsteuer ist ${B - N} €.`, true), opt('Stimmt. Die Mehrwertsteuer ist immer 19 % vom Preis im Laden.', false, AG), opt('Falsch. Die Mehrwertsteuer ist 19 €.', false, PW), opt(`Falsch. Die Mehrwertsteuer ist ${N} €.`, false, FV)].filter((o, i, l) => l.findIndex((u) => u.text === o.text) === i),
      H('E', 'Der Preis im Laden gehört zu 119 %. Der Nettopreis gehört zu 100 %.'), { nachweis: ['100 + 19 = 119', `${B} : 119 · 100 = ${N}`, `${B} − ${N} = ${B - N}`, URTEIL(false)] }); };
  const zurueckProzent = () => { const [p, r] = wahl([[25, 20], [60, 37.5], [100, 50], [150, 60]]), [ein] = wahl(WAREN);
    return zahl(Z(`${ein} wird um ${p} % teurer.`, 'Berechne, um wie viel Prozent der neue Preis sinken muss, damit wieder der alte Preis gilt.'), Math.round(r * 1000), '%', [[E(p), AG], [E(100 + p), FV]],
      H('E', 'Die Senkung bezieht sich auf den neuen Preis. Rechne mit einem Beispielpreis von 100 €.'), { nachweis: [`100 + ${p} = ${100 + p}`, `100 : ${100 + p} · 100 = ${pt(100 - r)}`, `100 − ${pt(100 - r)} = ${pt(r)}`] }); };

  sechs8(V2, 'F', [tabAlt('F', AUF, 'fest', P_TAB_AUF), altBild('F', AB), satzWahl('F', ['preisAuf', 'preisAb'], true), tabAlt('F', AB, 'fest', [20, 50]), urteilAlt('F', ['preisAb']), altBild('F', AUF)]);
  sechs8(V2, 'G', [bandAlt('G', AB), tabAlt('G', AUF, 'luecke', P_TAB_AUF), altBild('G', AB), tabAlt('G', AB, 'luecke', [20, 50, 75]), urteilAlt('G', ['preisAb']), beidesAlt('G', AB)]);
  sechs8(V2, 'M', [faktorLuecken('M', AUF, true), altZahl('M', AB), rechnungAlt, nettoM, altZahl('M', ['vereinAuf', 'lohnAuf'], true), fehlerFaktor(true)]);
  sechs8(V2, 'E', [altZahl('E', ['preisAuf', 'preisAb']), zweiRueck, ersparnis, mwstUrteil, altZahl('E', ['lohnAuf'], true, [2.5, 3.5, 7.5]), zurueckProzent]);
}
