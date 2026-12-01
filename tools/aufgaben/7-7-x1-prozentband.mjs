// Aufgaben zum Abstecher 7.7.X1 „Prozentband“ (Lernziel B1) nach ADR 0015 und ADR 0065.
// Das Prozentband hat zwei Skalen: oben Prozent, unten die Größe. Grilling mit Nils (2026-12-01): für alle Stufen.
// Nach dem Jahresplan geht es um Anteile an Längenmaßen: Unten stehen hier immer Längen (cm, m, km).
// F: 25 %, 50 %, 75 %, 100 %. G: Schritte von 20 % und 25 %, auch rückwärts zum Grundwert. M: beliebige Prozentsätze, Band bis 150 % und 200 %.
// E: mehrere Lücken auf beiden Skalen, rückwärts über 100 %, ohne Bild.

import { wahl, suche, Z, opt, auswahl, kind, sechs, H, FREI, E, t, zahl, URTEIL, pt, PZ, wVon, fk, V, okV, bandDaten, bandAufgabe, bandBild } from './7-7-prozent.mjs';

const B1 = '7.7.X1-B1';
const PW = 'prozentsatz-als-prozentwert', GW = 'grundwert-prozentwert-vertauscht';
// Kontext und Grundwert, bei dem alle Werte unter den Teilstrichen ps auf dieser Stufe erlaubt sind.
// Längen für die untere Skala.
const KL = [{ name: 'seil', e: 'm', kopf: 'Seil', G: { F: [20, 40, 60, 80], G: [30, 50, 70, 90], M: [24, 36, 45, 65] } }, { name: 'weg', e: 'km', kopf: 'Strecke', G: { F: [20, 40, 60, 80], G: [30, 50, 70, 90], M: [24, 36, 45, 65] } },
  { name: 'band', e: 'cm', kopf: 'Band', G: { F: [40, 80, 120, 200], G: [50, 150, 250, 300], M: [160, 240, 350, 450] } }, { name: 'zaun', e: 'm', kopf: 'Zaun', G: { F: [120, 200, 240, 400], G: [150, 300, 500], M: [160, 240, 320, 750] } },
  { name: 'mauer', e: 'm', kopf: 'Burgmauer', G: { F: [80, 120, 160, 200], G: [140, 180, 220, 260], M: [150, 250, 350, 450] } }];
const kx = () => ({ ...wahl(KL) });
const lage = (n, ps, namen = null, Gs = null) => suche(() => { const k = kx(namen); return { k, G: E(wahl(Gs ?? k.G[n === 'E' ? 'M' : n])) }; }, ({ k, G }) => ps.every((p) => p === 0 || okV(k, n, wVon(G, p))));
// Typische Fehler für die Lücken: unten die Prozentzahl, oben der Wert.
const fehler = (G, offenO, offenU) => Object.fromEntries([...offenU.filter((p) => E(p) !== wVon(G, p)).map((p) => [`u${p}`, [[E(p), PW]]]), ...offenO.filter((p) => E(p) !== wVon(G, p)).map((p) => [`o${p}`, [[wVon(G, p), PW]]])]);
const band = (n, ps, opts, text, hilfen, namen, Gs) => () => { const { k, G } = lage(n, ps, namen, Gs);
  return bandAufgabe(Z(...(typeof text === 'function' ? text(k, G) : text)), bandDaten(k, G, ps, { ...opts, fehler: fehler(G, opts.offenO ?? [], opts.offenU ?? []) }), hilfen); };
const mitBild = (n, ps, opts, namen, Gs) => { const { k, G } = lage(n, ps, namen, Gs); return { k, G, f: fk(k), bild: bandBild(bandDaten(k, G, ps, opts)) }; };

export function prozentband7() {
  const hF = H('F', 'Oben stehen die Prozente. Unten steht der passende Wert.', 'Die Hälfte von 100 % sind 50 %. Dann steht unten auch die Hälfte.', 'Halbiere den Wert unter 100 %. Halbiere noch einmal für 25 %.');
  sechs(B1, 'F', [
    band('F', [0, 50, 100], { offenU: [50] }, ['Ergänze das Prozentband.'], hF),
    band('F', [0, 25, 50, 75, 100], { offenU: [25, 50] }, ['Ergänze das Prozentband.'], hF),
    () => { const { k, G, f, bild } = mitBild('F', [0, 25, 50, 75, 100], { offenU: [75], gefuellt: 75 });
      return zahl(Z('Lies am Prozentband ab.', 'Berechne den Wert für 75 %.'), wVon(G, 75), k.e, [[wVon(G, 25), 'dreisatz-zwischenwert'], [E(75), PW]], H('F', '75 % sind dreimal 25 %.', 'Dreimal 20 m sind 60 m.', 'Nimm den Wert unter 25 % mal 3.'), { bild, nachweis: [`${t(wVon(G, 25))} · 3 = ${t(wVon(G, 75))}`] }, f); },
    band('F', [0, 25, 50, 75, 100], { offenO: [25, 75] }, ['Trage die fehlenden Prozente ein.'], H('F', 'Die Teilstriche haben immer den gleichen Abstand.', 'Die Mitte zwischen 0 % und 100 % ist 50 %.', 'Zähle in Schritten von 25 %.')),
    band('F', [0, 50, 100], { offenU: [100] }, ['Ergänze das Prozentband.', 'Gesucht ist das Ganze.'], H('F', 'Das Ganze steht unter 100 %.', '50 % sind 30 m. Das Ganze ist das Doppelte: 60 m.', 'Verdopple den Wert unter 50 %.')),
    () => { const { k, G, bild } = mitBild('F', [0, 25, 50, 100], {}), kn = kind();
      return auswahl(Z(`${kn} sagt: „Unter 75 % gehören ${V(k, wVon(G, 75))}.“`, 'Beurteile die Aussage.'), [opt(`Stimmt. ${V(k, wVon(G, 50))} plus ${V(k, wVon(G, 25))} sind ${V(k, wVon(G, 75))}.`, true), opt('Falsch. Unter 75 % gehören 75.', false, PW), opt(`Falsch. Unter 75 % gehören ${V(k, wVon(G, 50) + E(25))}.`, false)],
        H('F', '75 % sind 50 % und 25 % zusammen.', '50 % sind 30 m, 25 % sind 15 m. Zusammen sind es 45 m.', 'Addiere die Werte unter 50 % und unter 25 %.'), { bild, nachweis: [`${t(wVon(G, 50))} + ${t(wVon(G, 25))} = ${t(wVon(G, 75))}`, URTEIL(true)] }); },
  ]);
  const hG = H('G', 'Oben stehen die Prozentsätze, unten die Prozentwerte. Der Grundwert steht unter 100 %.', 'Unter 100 % stehen 80 m. Dann stehen unter 20 % genau 16 m.', 'Rechne erst den Wert für einen Schritt aus. Zähle dann in Schritten weiter.');
  sechs(B1, 'G', [
    band('G', [0, 20, 40, 60, 80, 100], { offenU: [20, 60] }, ['Ergänze das Prozentband.'], hG),
    band('G', [0, 25, 50, 75, 100], { offenU: [25, 75], offenO: [50] }, ['Ergänze das Prozentband.'], hG),
    band('G', [0, 20, 60, 100], { offenU: [60, 100] }, ['Ergänze das Prozentband.', 'Gesucht ist auch der Grundwert.'], H('G', 'Der Grundwert steht unter 100 %. Das sind fünf Schritte von 20 %.', '20 % sind 8 m. Dann sind 100 % fünfmal so viel: 40 m.', 'Nimm den Wert unter 20 % mal 5.')),
    () => { const p = wahl([40, 60, 80]), { k, G, f, bild } = mitBild('G', [0, 20, p, 100], { offenU: [p], gefuellt: p });
      return zahl(Z('Lies am Prozentband ab.', `Berechne den Prozentwert für ${p} %.`), wVon(G, p), k.e, [[wVon(G, 20), 'dreisatz-zwischenwert'], [E(p), PW], [G - wVon(G, p), 'sach-frage-verfehlt']], hG, { bild, nachweis: [`${t(wVon(G, 20))} · ${p / 20} = ${t(wVon(G, p))}`] }, f); },
    () => { const p = wahl([20, 30, 40, 60, 70, 80]); return band('G', [0, p, 100], { offenO: [p], gefuellt: p }, ['Trage den fehlenden Prozentsatz ein.'], H('G', 'Vergleiche den Prozentwert mit dem Grundwert.', '15 von 50 sind 30 von 100, also 30 %.', 'Teile den Prozentwert durch den Grundwert. Rechne dann mal 100.'), null, [50, 100, 200, 150, 250])(); },
    () => { const { k, G, bild } = mitBild('G', [0, 20, 40, 100], {}), kn = kind();
      return auswahl(Z(`${kn} sagt: „Unter 40 % steht der doppelte Wert von 20 %.“`, 'Beurteile die Aussage.'), [opt('Stimmt. Zu doppelt so viel Prozent gehört der doppelte Wert.', true), opt(`Falsch. Von 20 % zu 40 % kommen immer ${V(k, E(20))} dazu.`, false, PW), opt('Falsch. Die beiden Skalen haben nichts miteinander zu tun.', false)],
        H('G', 'Vergleiche die beiden Werte im Prozentband.', 'Unter 10 % stehen 4 m, unter 20 % stehen 8 m.', 'Teile den Wert unter 40 % durch den Wert unter 20 %.'), { bild, nachweis: [`${t(wVon(G, 20))} · 2 = ${t(wVon(G, 40))}`, URTEIL(true)] }); },
  ]);
  const hM = H('M', 'Beide Skalen wachsen im gleichen Verhältnis. Rechne über 1 % oder 10 %.', 'Teile den Grundwert durch 100 und multipliziere mit dem Prozentsatz.');
  const zweiPs = () => { const a = wahl([20, 25, 30, 35]), b = a + wahl([25, 30, 35, 40]); return [a, b]; };
  sechs(B1, 'M', [
    () => { const [a, b] = zweiPs(); return band('M', [0, a, b, 100], { offenU: [a, b] }, ['Ergänze das Prozentband.'], hM)(); },
    band('M', [0, 50, 100, 150], { offenU: [50, 150], bis: 150 }, ['Ergänze das Prozentband.'], H('M', '150 % sind das Ganze und noch die Hälfte dazu.', 'Addiere den Wert für 50 % zum Grundwert.')),
    () => { const p = wahl([30, 35, 40, 45, 60, 70, 80]); return band('M', [0, p, 100], { offenU: [100], gefuellt: p }, ['Ergänze das Prozentband.', 'Gesucht ist der Grundwert.'], H('M', 'Rechne vom bekannten Prozentwert zurück auf 1 % oder 10 %.', 'Teile den Prozentwert durch den Prozentsatz und multipliziere mit 100.'))(); },
    () => { const p = wahl([24, 28, 32, 36, 44, 48, 64, 72]); return band('M', [0, p, 100], { offenO: [p], gefuellt: p }, ['Trage den fehlenden Prozentsatz ein.'], H('M', 'Der Prozentsatz ist der Anteil des Prozentwerts am Grundwert.', 'Teile den Prozentwert durch den Grundwert und multipliziere mit 100.'), null, [25, 50, 75, 125, 150, 250])(); },
    band('M', [0, 50, 100, 150, 200], { offenU: [150, 200], bis: 200 }, ['Ergänze das Prozentband.'], H('M', '200 % sind das Doppelte vom Grundwert.', 'Addiere für 150 % die Hälfte des Grundwerts zum Grundwert.')),
    () => { const p = wahl([35, 45, 55, 65, 70]), { k, G, bild } = mitBild('M', [0, p, 100], { offenU: [p], gefuellt: p }), g = t(G);
      return auswahl(Z('Kreuze die Rechnung an, die zum roten Fragezeichen führt.'), [opt(`${g} : 100 · ${p}`, true), opt(`${g} · 100 : ${p}`, false, GW), opt(`${g} : ${p}`, false, 'sach-falsche-rechnung'), opt(`${g} − ${p}`, false, PW)],
        H('M', 'Gesucht ist der Prozentwert. Rechne zuerst auf 1 %.', 'Teile den Grundwert durch 100. Multipliziere dann mit dem Prozentsatz.'), { bild, nachweis: [`${g} : 100 · ${p} = ${t(wVon(G, p))}`, FREI(`Prozentwert ${V(k, wVon(G, p))}`)] }); },
  ]);
  const hE = (x) => H('E', x);
  sechs(B1, 'E', [
    () => { const [a, b] = zweiPs(); return band('E', [0, a, b, 100], { offenU: [b, 100] }, ['Ergänze das Prozentband.'], hE('Rechne vom bekannten Wert zurück auf 1 % oder 5 %. Von dort erreichst du jeden Teilstrich.'))(); },
    band('E', [0, 50, 100, 150, 200], { offenU: [50, 100, 200], bis: 200 }, ['Ergänze das Prozentband.'], hE('Der Wert unter 150 % ist das Anderthalbfache vom Grundwert. Teile ihn durch 3, dann hast du den Wert für 50 %.')),
    () => { const [a, b] = zweiPs(); return band('E', [0, a, b, 100], { offenU: [a], offenO: [b] }, ['Ergänze das Prozentband.'], hE('Unten fehlt ein Prozentwert, oben ein Prozentsatz. Beide findest du über den Grundwert.'), null, [50, 150, 250, 40, 80, 120, 200])(); },
    () => { const G = wahl([40, 60, 80, 120]), p = wahl([125, 150, 175]), W = (G * p) / 100, kn = kind(), { k } = lage('E', [100]), bild = bandBild(bandDaten(k, E(G), [0, 100, 200], { bis: 200, stummU: [200] }));
      return auswahl(Z(`${kn} sagt: „Unter ${p} % steht der Wert ${p} ${k.e}.“`, 'Beurteile die Aussage und begründe.'), [opt(`Falsch. Unter ${p} % stehen ${pt(W)} ${k.e}, denn ${G} ${k.e} : 100 · ${p} sind ${pt(W)} ${k.e}.`, true), opt(`Stimmt. Zu ${p} % gehören immer ${p} ${k.e}.`, false, PW), opt(`Falsch. Unter ${p} % stehen ${G + p - 100} ${k.e}.`, false, PW), opt('Falsch. Mehr als 100 % gibt es am Prozentband nicht.', false)],
        hE('Nur bei einem Grundwert von 100 stimmen Prozentsatz und Prozentwert überein.'), { bild, nachweis: [`${G} : 100 · ${p} = ${pt(W)}`, URTEIL(false)] }); },
    () => { const [a, b] = wahl([[35, 60], [45, 80], [15, 40], [65, 90], [35, 80]]); return band('E', [0, a, b, 100], { offenU: [b, 100], offenO: [] }, ['Ergänze das Prozentband.'], hE('Finde zuerst den Wert für 5 %: Teile den bekannten Wert durch die Anzahl der 5-%-Schritte.'))(); },
    () => { const [a, b] = wahl([[40, 70], [30, 80], [60, 45], [80, 35], [20, 65]]), k = kx(), G = suche(() => E(wahl(k.G.M)), (x) => okV(k, 'E', wVon(x, a)) && okV(k, 'E', wVon(x, b))), f = fk(k);
      return zahl(Z(`Auf einem Prozentband steht unter ${a} % der Wert ${V(k, wVon(G, a))}.`, `Bestimme den Wert unter ${b} %.`), wVon(G, b), k.e, [[G, 'sach-frage-verfehlt'], [wVon(G, a) + E(b - a), PW], [wVon(wVon(G, a), b), GW]], hE('Rechne erst auf 10 % und dann auf den gesuchten Prozentsatz.'), { nachweis: [`${t(wVon(G, a))} : ${a} · ${b} = ${t(wVon(G, b))}`] }, f); },
  ]);
}
