// Aufgaben zu 8.6.2 „Netz“ (Lernziele N1, N2) nach ADR 0015 und ADR 0076.
// N1: Bandnetz und Sternnetz in der App vervollständigen (fehlende Fläche im Gitter antippen). N2: Netze prüfen und im Heft zeichnen.
// Heftaufgaben (N2, je zwei auf G, M und E): Das Kind zeichnet im Heft und gibt einen Kontrollwert ein.
// Der Prüfer faltet jedes Netz nach (tools/pruefe-prismen8.mjs), auch die falschen Netze und die typischen Fehler.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, Z, opt, auswahl, H, zahl, bildkarten, kind, FREI, URTEIL, T, EW, laenge, flaeche, BN,
  FORM, PR, K, bandnetz, sternnetz, ohneRoh, netzErgaenzen, dreieckGl, trapezRecht, trapezGl, uZeile, mZeilen, oZeilen, PN, q2, NG, NZ, MS, GV, KU, UF, SV, VO, KPRISMA } from './8-6-prismen.mjs';

const N1 = '8.6.2-N1', N2 = '8.6.2-N2';
// Grundflächen, deren Netz ganz auf Gitterpunkten liegt und ins Gitter passt.
const gRd = () => (zz(0, 1) ? FORM.rdreieck(4, 3, 5) : FORM.rdreieck(3, 4, 5));
const gRe = () => { const [a, b] = wahl([[3, 2], [4, 2], [3, 1], [4, 1], [5, 2], [4, 3]]); return FORM.rechteck(a, b); };
const gGl = () => dreieckGl(0);
const gTr = () => trapezRecht(zz(1, 2), [3, 4, 5]);
const gL = () => { const [a, c] = wahl([[4, 3], [5, 3], [4, 4]]); return FORM.lform(a, c, zz(1, a - 2), zz(1, c - 2)); };
const hk = (max = 4) => zz(2, max);
const N = (b) => ohneRoh(b);
const FALT = (stimmt) => ({ art: 'netzfaltet', stimmt });
const NK = (extra = {}) => ({ art: 'netzkarten', ...extra });
const hErg = (n) => H(n, 'Falte das Netz in Gedanken zu einem Prisma.', 'Ein Prisma mit einem Dreieck als Grundfläche hat 2 Dreiecke und 3 Rechtecke.', 'Die fehlende Fläche hängt an der roten Kante. Sie ist dort genauso breit wie die Kante.');
const hPruef = (n) => H(n, 'Prüfe drei Dinge: die Zahl der Flächen, ihre Größe und ihre Lage.', 'Die zwei Grundflächen liegen auf verschiedenen Seiten vom Streifen.', 'Jede Seitenfläche ist so breit wie eine Seite der Grundfläche.');
const hHeft = (n) => H(n, 'Zeichne zuerst den Streifen aus allen Seitenflächen.', 'Dreieck mit 3 cm, 4 cm und 5 cm: Der Streifen ist 3 cm + 4 cm + 5 cm = 12 cm lang.', 'Addiere alle Seiten der Grundfläche. Das ist die Länge vom Streifen.');
// Eine Fläche ergänzen. was: 'grund' (eine Grundfläche fehlt) oder 'seite' (die letzte Seitenfläche fehlt).
function ergaenze(niveau, F, h, was, { stern = false, unten = 0, oben = unten, zeilen = [] } = {}) {
  const P = PR(F, h), n = F.n, netz = stern ? sternnetz(P, { deckel: unten }) : bandnetz(P, { unten, oben });
  const fehlt = stern ? (was === 'grund' ? n + 1 : 1 + ((unten + 2) % n)) : was === 'grund' ? n + zz(0, 1) : (unten === n - 1 || oben === n - 1 ? 0 : n - 1);
  const fehler = [];
  // Typischer Fehler bei der Grundfläche: gespiegelt angesetzt (nur wenn die Fläche nicht symmetrisch ist).
  if (was === 'grund' && !stern && ['dreieck', 'trapez', 'vieleck'].includes(F.art) && F.name !== 'gleichschenkliges Dreieck') { const g = bandnetz(P, { unten, oben, fehler: 'gespiegelt' }).roh[n + 1].ecken; if (fehlt === n + 1 && g.every((p) => p.every(Number.isInteger))) fehler.push([g, NG]); }
  if (was === 'seite') { const e = netz.roh[fehlt].ecken, xs = e.map((p) => p[0]), ys = e.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (!stern && x1 - x0 > 1) fehler.push([fehlt === 0 ? [[x0 + 1, y0], [x1, y0], [x1, y1], [x0 + 1, y1]] : [[x0, y0], [x1 - 1, y0], [x1 - 1, y1], [x0, y1]], MS]); }
  const wort = was === 'grund' ? 'eine Grundfläche' : 'eine Seitenfläche';
  const form = F.art === 'rechteck' ? 'ein Rechteck' : F.recht ? 'ein rechtwinkliges Dreieck' : F.art === 'dreieck' ? 'ein Dreieck' : F.art === 'trapez' ? 'ein Trapez' : 'eine L-Form';
  return netzErgaenzen(Z(...zeilen, `Die Grundfläche von dem Prisma ist ${form}.`, stern ? 'Im Netz liegt eine Grundfläche in der Mitte.' : null, `Im Netz fehlt ${wort}.`, 'Sie hängt an der roten Kante.', 'Tippe ihre Ecken der Reihe nach an.'), P, netz, fehlt, hErg(niveau), { fehler });
}
// Drei oder vier Netzkarten: eine richtige und falsche mit diesen Fehlern.
const karten = (P, fehlerListe, { stern = false, unten = 0, oben = unten } = {}) => [[N(stern ? sternnetz(P, { deckel: unten }) : bandnetz(P, { unten, oben })), true],
  ...fehlerListe.map((f) => [N(['ohneDeckel', 'kurz'].includes(f) ? sternnetz(P, { fehler: f }) : bandnetz(P, { unten, oben, fehler: f })), false, f === 'gespiegelt' ? NG : f === 'gleicheSeite' ? NG : f === 'fehlt' || f === 'ohneDeckel' ? NZ : MS])];

export function netz8() {
  // ================= N1: Netz vervollständigen =================
  sechs(N1, 'F', [
    () => ergaenze('F', gRd(), hk(), 'grund'),
    () => ergaenze('F', gRe(), hk(3), 'seite'),
    () => { const P = PR(gRd(), hk(3));
      return bildkarten(Z('Aus einem Netz entsteht ein Prisma.', 'Kreuze dieses Netz an.'), karten(P, ['gleicheSeite', 'fehlt']), hPruef('F'), { nachweis: [NK()] }); },
    () => { const F = wahl([gRd(), gRe(), gTr()]), P = PR(F, hk(3)), was = wahl(['flaechen', 'seitenflaechen']);
      return zahl(Z('Das Bild zeigt das Netz von einem Prisma.', 'Die Grundflächen sind dunkler.', was === 'flaechen' ? 'Zähle alle Flächen im Netz.' : 'Zähle die Seitenflächen im Netz.'), was === 'flaechen' ? F.n + 2 : F.n, [[was === 'flaechen' ? F.n : F.n + 2, KU], [2, KU], [F.n + 1, KU]], H('F', 'Die Seitenflächen sind die Rechtecke im Streifen.', 'Ein Prisma mit einem Dreieck als Grundfläche hat 3 Seitenflächen und 2 Grundflächen.', 'Zähle die hellen Rechtecke und die dunklen Flächen.'), { bild: N(bandnetz(P)), nachweis: [{ art: 'netzzahl', was, wert: was === 'flaechen' ? F.n + 2 : F.n }] }); },
    () => ergaenze('F', gRe(), hk(3), 'grund', { stern: true }),
    () => ergaenze('F', gRd(), hk(), 'seite'),
  ]);
  sechs(N1, 'G', [
    () => ergaenze('G', gRd(), hk(), 'grund', { unten: wahl([0, 2]) }),
    () => ergaenze('G', gGl(), hk(3), 'seite'),
    () => { const P = PR(gRd(), hk(3));
      return bildkarten(Z('Nur ein Netz lässt sich zu einem Prisma falten.', 'Kreuze dieses Netz an.'), karten(P, ['gespiegelt', 'schmal']), hPruef('G'), { nachweis: [NK()] }); },
    () => { const F = wahl([gRd(), gGl(), gTr()]), P = PR(F, hk(3));
      return laenge(Z('Das Bild zeigt das Netz von einem Prisma.', 'Die Seitenflächen bilden zusammen einen Streifen.', 'Gib an, wie lang der Streifen ist.'), P.u, 'cm', [[P.M, UF], [P.F.sm[0], MS], [P.u - P.F.sm.at(-1), MS]], hHeft('G'), { einheiten: EW('cm'), bild: N(bandnetz(P, { masse: 'alle' })), nachweis: [uZeile(P)] }); },
    () => ergaenze('G', gRe(), hk(3), 'seite', { stern: true }),
    () => { const P = PR(gRd(), hk(3)), kn = kind();
      return auswahl(Z(`${kn} sagt: „Aus diesem Netz entsteht ein Prisma.“`, 'Beurteile die Aussage.'), [opt('Falsch. Beide Grundflächen liegen auf derselben Seite vom Streifen. Eine Seite vom Prisma bleibt offen.', true), opt('Stimmt. Das Netz hat zwei Grundflächen und drei Seitenflächen.', false, NZ), opt('Falsch. Es fehlt eine Seitenfläche.', false, KU)], hPruef('G'), { bild: N(bandnetz(P, { fehler: 'gleicheSeite' })), nachweis: [URTEIL(false), FALT(false)] }); },
  ]);
  sechs(N1, 'M', [
    () => ergaenze('M', gL(), hk(3), 'grund'),
    () => ergaenze('M', gTr(), hk(3), 'grund'),
    () => { const P = PR(wahl([gRd(), gTr()]), hk(3));
      return bildkarten(Z('Kreuze das Netz an, das sich zu einem Prisma falten lässt.'), karten(P, ['gespiegelt', 'gleicheSeite', 'schmal']), hPruef('M'), { nachweis: [NK()] }); },
    () => ergaenze('M', gGl(), hk(3), 'seite', { unten: 0 }),
    () => { const F = gRd(), h = hk(3), P = PR(F, h), P2 = PR(F, h + 2), P3 = PR(FORM.rechteck(F.seiten[0], F.seiten[2]), h);
      return bildkarten(Z(`Ein Prisma hat ein rechtwinkliges Dreieck mit den Seiten 3 cm, 4 cm und 5 cm als Grundfläche.`, `Es ist ${h} cm hoch.`, 'Kreuze das Netz an, das zu diesem Prisma gehört. Ein Kästchen ist 1 cm lang.'), [[N(bandnetz(P)), true], [N(bandnetz(P2)), false, MS], [N(bandnetz(P3)), false, NZ]], hPruef('M'), { nachweis: [NK({ grund: F.ecken, h })] }); },
    () => { const P = PR(gRd(), hk(3)), kn = kind();
      return auswahl(Z(`${kn} hat ein Netz gezeichnet und sagt: „Ich habe zwei Dreiecke und drei Rechtecke. Also wird es ein Prisma.“`, 'Beurteile die Aussage mit dem Bild.'), [opt('Falsch. Eine Grundfläche liegt falsch herum. Ihre Seiten passen beim Falten nicht auf die Seitenflächen.', true), opt('Stimmt. Die Zahl der Flächen ist richtig, mehr muss man nicht prüfen.', false, NZ), opt('Falsch. Ein Prisma braucht vier Rechtecke.', false, KU), opt('Stimmt. Die Grundflächen liegen oben und unten.', false, NG)], hPruef('M'), { bild: N(bandnetz(P, { fehler: 'gespiegelt' })), nachweis: [URTEIL(false), FALT(false)] }); },
  ]);
  sechs(N1, 'E', [
    () => ergaenze('E', gTr(), hk(3), 'grund', { unten: 0, oben: 2 }),
    () => ergaenze('E', gL(), hk(3), 'seite'),
    () => { const P = PR(gRd(), hk(3)), R = PR(gRe(), 2);
      return bildkarten(Z('Kreuze alle Netze an, die sich zu einem Prisma falten lassen.'), [[N(bandnetz(P, { unten: 0, oben: 2 })), true], [N(sternnetz(R)), true], [N(bandnetz(P, { fehler: 'gespiegelt' })), false, NG], [N(bandnetz(P, { fehler: 'gleicheSeite' })), false, NG], [N(sternnetz(R, { fehler: 'kurz' })), false, MS]], H('E', 'Falte jedes Netz in Gedanken. Achte auf die Lage der Grundflächen.'), { mehrfach: true, nachweis: [NK()] }); },
    () => { const P = PR(wahl([gRd(), gTr()]), hk(3));
      return auswahl(Z('Aus dem Netz im Bild entsteht kein Prisma.', 'Kreuze die Erklärung an.'), [opt('Eine Seitenfläche ist zu schmal. Ihre Breite passt nicht zur Seite der Grundfläche.', true), opt('Es sind zu wenige Flächen.', false, NZ), opt('Die Grundflächen liegen beide auf derselben Seite.', false, NG), opt('Die Grundflächen müssten Rechtecke sein.', false, KU)], H('E', 'Vergleiche jede Seite der Grundfläche mit der Breite der Seitenfläche, an die sie beim Falten stößt.'), { bild: N(bandnetz(P, { fehler: 'schmal' })), nachweis: [FREI('Seitenfläche passt nicht zur Grundseite'), FALT(false)] }); },
    () => { const F = wahl([gRd(), gRe(), gTr()]), n = F.n, P = PR(F, hk(3));
      return zahl(Z(`Das Prisma zu diesem Netz hat ${3 * n} Kanten.`, `Im Netz hängen die ${n + 2} Flächen an ${n + 1} Faltkanten zusammen.`, 'Gib an, wie viele Kanten man beim Zusammenbauen noch kleben muss.'), 2 * n - 1, [[3 * n, 'netz-kleben'], [n + 1, 'netz-kleben'], [2 * n, 'netz-kleben']], H('E', 'Jede Kante vom Prisma ist entweder eine Faltkante oder eine Klebekante.'), { bild: N(bandnetz(P)), nachweis: [`${3 * n} − ${n + 1} = ${2 * n - 1}`] }); },
    () => { const P = PR(gRd(), hk(3)), kn = kind();
      return auswahl(Z(`${kn} sagt: „In einem Netz dürfen beide Grundflächen an derselben Seitenfläche hängen.“`, 'Beurteile die Aussage mit dem Bild.'), [opt('Stimmt. Eine hängt oben und eine unten an derselben Seitenfläche. Beim Falten liegen sie sich gegenüber.', true), opt('Falsch. Die Grundflächen müssen immer an verschiedenen Seitenflächen hängen.', false, NG), opt('Falsch. Dann liegen die Grundflächen beim Falten aufeinander.', false, NG), opt('Stimmt. Sie dürfen auch beide unten hängen.', false, NG)], H('E', 'Falte das Netz im Bild in Gedanken: Wohin klappen die zwei Grundflächen?'), { bild: N(bandnetz(P)), nachweis: [URTEIL(true), FALT(true)] }); },
  ]);

  // ================= N2: Netze prüfen und zeichnen =================
  sechs(N2, 'F', [
    () => { const P = PR(gRd(), hk(3));
      return bildkarten(Z('Ein Netz ist richtig.', 'Kreuze das richtige Netz von einem Prisma an.'), karten(P, ['fehlt', 'gleicheSeite']), hPruef('F'), { nachweis: [NK()] }); },
    () => { const ok = zz(0, 1) === 1, P = PR(wahl([gRd(), gTr()]), hk(3)), kn = kind();
      return auswahl(Z(`${kn} sagt: „Aus diesem Netz entsteht ein Prisma.“`, 'Beurteile die Aussage.'), [opt('Stimmt. Alle Flächen sind da und liegen richtig.', ok, ok ? undefined : NZ), opt('Falsch. Beide Grundflächen liegen auf derselben Seite.', !ok, ok ? NG : undefined)], hPruef('F'), { bild: N(bandnetz(P, ok ? {} : { fehler: 'gleicheSeite' })), nachweis: [URTEIL(ok), FALT(ok)] }); },
    () => { const F = wahl([gRd(), gRe(), gTr(), gGl()]), P = PR(F, hk(3));
      return zahl(Z('Das Bild zeigt das Netz von einem Prisma.', 'Gib an, wie viele Ecken die Grundfläche hat.'), F.n, [[F.n + 2, KU], [2 * F.n, KU], [4, KU]], H('F', 'Die zwei Grundflächen sind dunkler.', 'Ein Dreieck hat 3 Ecken.', 'Zähle die Ecken von einer dunklen Fläche.'), { bild: N(bandnetz(P)), nachweis: [KPRISMA({ n: F.n, was: 'grundecken', wert: F.n })] }); },
    () => { const P = PR(gRd(), hk(3)), R = PR(gRe(), hk(3));
      return bildkarten(Z('Ein Prisma hat ein Dreieck als Grundfläche.', 'Kreuze sein Netz an.'), [[N(bandnetz(P)), true], [N(bandnetz(R)), false, KU], [N(bandnetz(P, { fehler: 'fehlt' })), false, NZ]], hPruef('F'), { nachweis: [NK({ ecken: 3 })] }); },
    () => { const was = wahl(['seite', 'grund']), F = wahl([gRd(), gTr()]), P = PR(F, hk(3));
      return auswahl(Z('Aus dem Netz soll ein Prisma werden.', 'Eine Fläche fehlt noch.', 'Kreuze an, welche Fläche fehlt.'), [opt('eine Seitenfläche', was === 'seite', was === 'seite' ? undefined : KU), opt('eine Grundfläche', was === 'grund', was === 'grund' ? undefined : KU), opt('eine Seitenfläche und eine Grundfläche', false, NZ)], H('F', 'Zähle die dunklen Grundflächen und die hellen Seitenflächen.', 'Ein Prisma hat 2 Grundflächen. Es hat so viele Seitenflächen wie die Grundfläche Ecken hat.', 'Vergleiche die Zahl der Rechtecke mit der Zahl der Ecken einer Grundfläche.'), { bild: N(bandnetz(P, was === 'seite' ? { fehler: 'fehlt' } : { ohneFlaeche: F.n + 1 })), nachweis: [{ art: 'netzfehlt', was }] }); },
    () => { const R = PR(gRe(), 2);
      return bildkarten(Z('Die Netze haben eine Grundfläche in der Mitte.', 'Kreuze das richtige Netz von einem Prisma an.'), [[N(sternnetz(R)), true], [N(sternnetz(R, { fehler: 'ohneDeckel' })), false, NZ], [N(sternnetz(R, { fehler: 'kurz' })), false, MS]], hPruef('F'), { nachweis: [NK()] }); },
  ]);
  // Heftaufgabe: Netz zeichnen, Kontrollwert ist die Länge des Streifens in Kästchen (1 cm sind 2 Kästchen).
  const heftStreifen = (niveau, F, h, extra = []) => { const P = PR(F, h), u = P.u / 10;
    return zahl(Z('Zeichne das Netz von dem Prisma in dein Heft.', '1 cm sind 2 Kästchen.', ...extra, 'Gib an, wie viele Kästchen lang der Streifen aus allen Seitenflächen ist.'), 2 * u, [[u, SV], [2 * (u - F.seiten.at(-1)), MS], [2 * F.seiten[0], MS]], hHeft(niveau), { bild: K(P), nachweis: [...(F.uVor ?? []), uZeile(P), `2 · ${String(u).replace('.', ',')} = ${String(2 * u).replace('.', ',')}`] }); };
  const heftLaenge = (niveau, F, h) => { const P = PR(F, h);
    return laenge(Z('Zeichne das Netz von dem Prisma in dein Heft.', 'Miss den Streifen aus allen Seitenflächen.', 'Gib seine Länge an.'), P.u, 'cm', [[P.M, UF], [P.u - F.sm.at(-1), MS], [F.sm[0], MS]], hHeft(niveau), { einheiten: EW('cm'), bild: K(P), nachweis: [...(F.uVor ?? []), uZeile(P)] }); };
  sechs(N2, 'G', [
    () => heftStreifen('G', gRd(), hk()),
    () => { const P = PR(gRd(), hk(3)), kn = kind();
      return auswahl(Z(`${kn} hat das Netz im Bild gezeichnet.`, `${kn} sagt: „Daraus kann ich ein Prisma falten.“`, 'Beurteile die Aussage.'), [opt('Falsch. Eine Grundfläche liegt falsch herum.', true), opt('Stimmt. Es sind zwei Grundflächen und drei Seitenflächen.', false, NZ), opt('Falsch. Es fehlt eine Seitenfläche.', false, KU)], hPruef('G'), { bild: N(bandnetz(P, { fehler: 'gespiegelt' })), nachweis: [URTEIL(false), FALT(false)] }); },
    () => heftLaenge('G', gRe(), hk()),
    () => { const F = gRd(), h = hk(3), P = PR(F, h), R = PR(FORM.rechteck(4, 3), h);
      return bildkarten(Z('Die Grundfläche von einem Prisma ist ein Dreieck.', 'Die Seiten sind 3 cm, 4 cm und 5 cm lang.', `Das Prisma ist ${h} cm hoch.`, 'Ein Kästchen ist 1 cm lang.', 'Kreuze das Netz von diesem Prisma an.'), [[N(bandnetz(P)), true], [N(bandnetz(PR(F, h + 2))), false, MS], [N(bandnetz(R)), false, KU]], hPruef('G'), { nachweis: [NK({ grund: F.ecken, h })] }); },
    () => { const F = wahl([gGl(), gTr(), gRd()]), P = PR(F, hk(3));
      return laenge(Z('Das Bild zeigt das Netz von einem Prisma.', 'Gib den Umfang der Grundfläche an.'), P.u, 'cm', [[P.G, UF], [P.M, UF], [P.u - F.sm[0], MS]], H('G', 'Der Umfang ist die Summe aller Seiten der Grundfläche.', 'Seiten 3 cm, 4 cm und 5 cm: 3 cm + 4 cm + 5 cm = 12 cm.', 'Jede Seitenfläche ist so breit wie eine Seite der Grundfläche.'), { einheiten: EW('cm'), bild: N(bandnetz(P, { masse: 'alle' })), nachweis: [uZeile(P)] }); },
    () => { const P = PR(wahl([gRd(), gTr()]), hk(3)), kn = kind();
      return auswahl(Z(`${kn} prüft das Netz im Bild.`, 'Kreuze das richtige Urteil an.'), [opt('Kein Prisma: Beide Grundflächen liegen auf derselben Seite.', true), opt('Ein Prisma: Die Zahl der Flächen stimmt.', false, NZ), opt('Kein Prisma: Die Seitenflächen sind verschieden breit.', false, MS)], hPruef('G'), { bild: N(bandnetz(P, { fehler: 'gleicheSeite' })), nachweis: [FREI('Lage der Grundflächen'), FALT(false)] }); },
  ]);
  sechs(N2, 'M', [
    () => heftStreifen('M', trapezRecht(2, [3, 4, 5]), wahl([2.5, 3.5])),
    () => { const F = FORM.parallelogramm(3, 4, 3, 5), h = wahl([2.5, 3.5]), P = PR(F, h);
      return flaeche(Z('Zeichne das Netz von dem Prisma in dein Heft.', 'Gib den Flächeninhalt vom Streifen aus allen Seitenflächen an.'), P.M, 'cm²', [[P.u, UF], [P.O, GV], [P.seitenflaechen[0], MS]], H('M', 'Der Streifen ist ein Rechteck: so lang wie der Umfang der Grundfläche, so hoch wie das Prisma.', 'Addiere zuerst alle Seiten der Grundfläche.'), { einheiten: EW('cm'), bild: K(P), nachweis: [...mZeilen(P), PN(P, 'M')] }); },
    () => { const P = PR(gRd(), hk(3));
      return bildkarten(Z('Kreuze alle Netze an, aus denen ein Prisma entsteht.'), [[N(bandnetz(P)), true], [N(bandnetz(P, { unten: 2, oben: 0 })), true], [N(bandnetz(P, { fehler: 'gespiegelt' })), false, NG], [N(bandnetz(P, { fehler: 'schmal' })), false, MS]], hPruef('M'), { mehrfach: true, nachweis: [NK()] }); },
    () => { const F = trapezGl(zz(2, 4), [3, 4, 5]), h = wahl([2, 3, 4]), P = PR(F, h);
      return laenge(Z(`Ein Prisma hat ein Trapez als Grundfläche. Die Seiten sind ${F.sm.map((x) => T(x, 'cm')).join(', ')} lang.`, `Die Körperhöhe ist ${h} cm.`, 'Gib an, wie lang der Streifen aus allen Seitenflächen im Netz ist.'), P.u, 'cm', [[P.M, UF], [P.u - F.sm[2], MS], [2 * (F.sm[0] + F.sm[1]), MS]], H('M', 'Der Streifen ist so lang wie der Umfang der Grundfläche.', 'Addiere alle vier Seiten.'), { einheiten: EW('cm'), nachweis: [uZeile(P)] }); },
    () => { const P = PR(wahl([gRd(), gTr()]), hk(3));
      return auswahl(Z('Das Netz im Bild ist falsch.', 'Kreuze die Erklärung an.'), [opt('Eine Grundfläche ist gespiegelt. Ihre Seiten treffen beim Falten auf Seitenflächen mit anderer Breite.', true), opt('Es fehlt eine Fläche.', false, NZ), opt('Beide Grundflächen liegen auf derselben Seite vom Streifen.', false, NG), opt('Der Streifen ist zu kurz.', false, MS)], hPruef('M'), { bild: N(bandnetz(P, { fehler: 'gespiegelt' })), nachweis: [FREI('gespiegelte Grundfläche'), FALT(false)] }); },
    () => { const kn = kind();
      return auswahl(Z(`${kn} sagt: „Ein Netz ist richtig, wenn es zwei Grundflächen hat und so viele Rechtecke wie die Grundfläche Ecken hat.“`, 'Beurteile die Aussage.'), [opt('Falsch. Die Flächen müssen auch die richtige Größe haben und richtig liegen.', true), opt('Stimmt. Mehr gehört nicht zu einem Prisma.', false, NZ), opt('Falsch. Ein Netz braucht ein Rechteck mehr als die Grundfläche Ecken hat.', false, KU), opt('Stimmt. Die Lage der Flächen ist beim Falten egal.', false, NZ)], H('M', 'Denke an ein Netz, bei dem beide Grundflächen unten am Streifen hängen.', 'Die Zahl der Flächen stimmt dort, trotzdem bleibt das Prisma offen.'), { nachweis: [URTEIL(false), FREI('Anzahl der Flächen reicht nicht')] }); },
  ]);
  sechs(N2, 'E', [
    () => { const [a, b] = wahl([[4, 2], [3, 2], [5, 2], [4, 3]]), h = wahl([2, 3]), P = PR(FORM.rechteck(a, b), h);
      return flaeche(Z('Zeichne ein Sternnetz von dem Prisma in dein Heft: eine Grundfläche in der Mitte.', 'Gib den Flächeninhalt von deinem ganzen Netz an.'), P.O, 'cm²', [[P.M, GV], [P.G + P.M, GV], [P.V / 10, VO]], H('E', 'Das ganze Netz ist so groß wie die Oberfläche: zwei Grundflächen und alle Seitenflächen.'), { einheiten: EW('cm'), bild: K(P), nachweis: [...oZeilen(P), BN('oberflaeche', T(P.O, 'cm²'))] }); },
    () => heftStreifen('E', gL(), wahl([1.5, 2.5]), ['Die Grundfläche ist eine L-Form.']),
    () => { const P = PR(gTr(), 2), R = PR(gRe(), 2);
      return bildkarten(Z('Kreuze alle Netze an, die falsch sind.'), [[N(bandnetz(P, { unten: 0, oben: 2 })), false, NG], [N(bandnetz(P, { fehler: 'gespiegelt' })), true], [N(sternnetz(R, { fehler: 'kurz' })), true], [N(sternnetz(R, { deckel: 1 })), false, NG], [N(bandnetz(P, { fehler: 'gleicheSeite' })), true]], H('E', 'Falte jedes Netz in Gedanken und prüfe Zahl, Größe und Lage der Flächen.'), { mehrfach: true, nachweis: [{ art: 'netzkarten', nicht: true }] }); },
    () => auswahl(Z('Ein Prisma hat ein Dreieck mit drei verschieden langen Seiten als Grundfläche.', 'Im Bandnetz hängt eine Grundfläche oben am Streifen, die andere unten an derselben Seitenfläche.', 'Kreuze an, wie die zwei Grundflächen zueinander liegen müssen.'), [opt('Sie sind Spiegelbilder voneinander. Die Spiegelachse läuft längs durch den Streifen.', true), opt('Sie sind gleich gedreht, wie verschoben.', false, NG), opt('Eine ist um 180° gedreht.', false, NG), opt('Das ist egal, beide passen immer.', false, NZ)], H('E', 'Klappe beide Grundflächen in Gedanken nach hinten. Sie müssen genau hintereinander stehen.'), { nachweis: [FREI('Die Grundflächen im Bandnetz sind zueinander gespiegelt')] }),
    () => { const F = gRd(), h = hk(3), P = PR(F, h);
      return zahl(Z(`Ein Prisma hat ein Dreieck mit den Seiten 3 cm, 4 cm und 5 cm als Grundfläche und ist ${h} cm hoch.`, 'Im Bandnetz kann jede Grundfläche an jeder der drei Seitenflächen hängen: eine oben, eine unten.', 'Gib an, wie viele verschiedene Möglichkeiten es dafür gibt.'), 9, [[3, SV], [6, SV], [2, NZ]], H('E', 'Zähle die Möglichkeiten für die obere Grundfläche. Zu jeder davon gibt es gleich viele für die untere.'), { nachweis: ['3 · 3 = 9'] }); },
    () => { const P = PR(gRd(), 2), kn = kind();
      return auswahl(Z(`${kn} sagt: „Zu jedem Prisma gibt es nur ein einziges richtiges Netz.“`, 'Beurteile die Aussage.'), [opt('Falsch. Die Grundflächen können an verschiedenen Seitenflächen hängen, und es gibt Bandnetz und Sternnetz.', true), opt('Stimmt. Sonst würde ein anderes Prisma entstehen.', false, NZ), opt('Falsch. Es gibt genau zwei: das Bandnetz und das Sternnetz.', false, NZ), opt('Stimmt. Das einzige Netz ist das Bandnetz.', false, NZ)], H('E', 'Schneide das Prisma in Gedanken an anderen Kanten auf.'), { nachweis: [URTEIL(false), FREI('Ein Prisma hat viele Netze')] }); },
  ]);
}
