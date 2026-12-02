// Aufgaben zu 8.6.1 „Prisma“ (Lernziele P1, P2) nach ADR 0015 und ADR 0076.
// P1: Prismen von anderen Körpern unterscheiden und die Grundfläche erkennen, auch wenn das Prisma liegt.
// P2: Ecken, Kanten und Flächen zählen, Grundfläche, Mantel und Körperhöhe benennen. Auf E rückwärts und mit Begründung.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, suche, Z, opt, auswahl, luecken, tabelle, L, H, zahl, lk, bildkarten, kind, FREI, URTEIL, pyramide, rund, prismaRegel, ECK,
  FORM, PR, K, KO, fRd, fRe, fGl, fTr, fPa, fL, fT, fHaus, KPRISMA, ANZ, ecke, GU, PP, KV, EK, KU, VN } from './8-6-prismen.mjs';

const P1 = '8.6.1-P1', P2 = '8.6.1-P2';
const hk = () => zz(3, 5);
// Nachweise: Der Prüfer schaut sich die Bilder selbst an.
const KARTEN = (extra = {}) => ({ art: 'prismakarten', ...extra });
const hErk = (n) => H(n, 'Ein Prisma hat zwei gleiche Flächen, die sich gegenüberliegen.', 'Eine Pyramide hat eine Spitze. Ein Prisma hat keine Spitze.', 'Suche die zwei gleichen Flächen. Prüfe dann: Sind alle anderen Flächen Rechtecke?');
const hGrund = (n) => H(n, 'Die Grundflächen sind die zwei gleichen Flächen.', 'Ein Prisma kann auch liegen. Dann siehst du eine Grundfläche vorn.', 'Suche die Fläche, die es genau zweimal gibt: vorn und hinten.');
const hZaehl = (n) => H(n, 'Zähle der Reihe nach: erst vorn, dann hinten, dann dazwischen.', 'Dreieck als Grundfläche: 3 Ecken vorn und 3 Ecken hinten. Das sind 6 Ecken.', 'Zähle auch, was hinten verdeckt ist. Die gestrichelten Linien helfen dir.');
const keinPrisma = () => wahl([pyramide(4), pyramide(3), rund('zylinder'), rund('kegel')]);
const wortN = (n) => ECK[n] ?? { 7: 'Siebeneck', 9: 'Neuneck', 10: 'Zehneck', 12: 'Zwölfeck' }[n];
const PZ = (n, was) => KPRISMA({ n, was, wert: ANZ_ALLE[was](n) });
const ANZ_ALLE = { ...ANZ, grundflaechen: () => 2, grundecken: (n) => n, seitenkanten: (n) => n };
const kantenOpt = (F, k) => `${ecke(k[0])}${ecke(k[1])}`;

export function prisma8() {
  // ================= P1: Prismen erkennen =================
  sechs(P1, 'F', [
    () => bildkarten(Z('Kreuze das Prisma an.'), [[KO(fRd(), hk()), true], [pyramide(4), false, PP], [rund('kegel'), false, KV]], hErk('F'), { nachweis: [KARTEN()] }),
    () => bildkarten(Z('Zwei Körper sind Prismen.', 'Ein Körper ist kein Prisma.', 'Kreuze ihn an.'), [[KO(fRd(), hk()), false, KV], [KO(fRe(2, 5), hk()), false, KV], [wahl([rund('zylinder'), pyramide(3)]), true]], hErk('F'), { nachweis: [KARTEN({ nicht: true })] }),
    () => { const F = wahl([fRd(), fRe(2, 5), fHaus()]);
      return auswahl(Z('Das Bild zeigt ein Prisma.', 'Kreuze an, welche Form die Grundfläche hat.'), [opt('Dreieck', F.n === 3), opt('Rechteck', F.n === 4), opt('Fünfeck', F.n === 5)], hGrund('F'), { bild: KO(F, hk()), nachweis: [{ art: 'grundform' }] }); },
    () => bildkarten(Z('Kreuze das Prisma mit einem Dreieck als Grundfläche an.'), [[KO(wahl([fRd(), fGl()]), hk()), true], [KO(fRe(2, 5), hk()), false, GU], [pyramide(3), false, PP]], hGrund('F'), { nachweis: [KARTEN({ ecken: 3 })] }),
    () => { const ding = wahl(['Ein Zelt', 'Ein Türkeil', 'Ein Dachboden', 'Eine Rampe']);
      return auswahl(Z(`${ding} hat die Form wie im Bild.`, 'Kreuze den Namen von dem Körper an.'), [opt('Prisma', true), opt('Pyramide', false, PP), opt('Zylinder', false, KV)], hErk('F'), { bild: KO(wahl([fRd(), fGl()]), hk()), nachweis: [{ art: 'bildist' }] }); },
    () => { const istP = zz(0, 1) === 1, kn = kind(), b = istP ? KO(wahl([fTr(), fRd(), fGl()]), hk()) : pyramide(wahl([3, 4]));
      return auswahl(Z(`${kn} sagt: „Der Körper ist ein Prisma.“`, 'Beurteile die Aussage.'), [opt('Stimmt. Der Körper hat zwei gleiche Grundflächen. Sie liegen sich gegenüber.', istP, istP ? undefined : PP), opt('Falsch. Der Körper hat eine Spitze. Er ist eine Pyramide.', !istP, istP ? PP : undefined)], hErk('F'), { bild: b, nachweis: [URTEIL(istP), { art: 'istprisma', stimmt: istP }] }); },
  ]);
  sechs(P1, 'G', [
    () => bildkarten(Z('Kreuze alle Prismen an.'), [[KO(fGl(), hk()), true], [KO(fRe(2, 5), hk()), true], [pyramide(wahl([3, 4])), false, PP], [rund('zylinder'), false, KV]], hErk('G'), { mehrfach: true, nachweis: [KARTEN()] }),
    () => { const F = fTr();
      return auswahl(Z('Das Prisma liegt auf einer Seitenfläche.', 'Kreuze an, welche Form die Grundfläche hat.'), [opt('Trapez', true), opt('Rechteck', false, GU), opt('Dreieck', false)], hGrund('G'), { bild: KO(F, hk()), nachweis: [{ art: 'grundform' }] }); },
    () => auswahl(Z('Eine Aussage stimmt für jedes Prisma.', 'Kreuze sie an.'), mische([opt('Die zwei Grundflächen sind gleich groß und liegen sich gegenüber.', true), wahl([opt('Die Grundfläche ist immer ein Dreieck.', false, KV), opt('Die Grundfläche ist immer die Fläche unten.', false, GU)]), opt('Alle Seitenflächen treffen sich in einer Spitze.', false, PP)]),
      H('G', 'Denke an verschiedene Prismen: mit Dreieck, mit Rechteck, mit Trapez.', 'Ein Quader ist auch ein Prisma. Seine Grundfläche ist ein Rechteck.', 'Prüfe jede Aussage an zwei verschiedenen Prismen.'), { nachweis: [FREI('Eigenschaften, die jedes Prisma hat')] }),
    () => bildkarten(Z('Kreuze das Prisma mit einem Trapez als Grundfläche an.'), [[KO(fTr(), hk()), true], [KO(wahl([fRd(), fGl()]), hk()), false, GU], [KO(fPa(), hk()), false, KV]], hGrund('G'), { nachweis: [KARTEN({ form: 'trapez' })] }),
    () => { const [r, f1, f2] = [wahl(['ein Türkeil', 'ein Zelt mit dreieckigem Eingang', 'ein Dachbalken mit sechs Ecken vorn', 'eine Schachtel für Schokolade mit dreieckigen Enden']), wahl(['eine Eistüte', 'ein Partyhut']), wahl(['ein Fußball', 'eine Murmel', 'eine Orange'])];
      return auswahl(Z('Ein Gegenstand hat die Form von einem Prisma.', 'Kreuze ihn an.'), [opt(r, true), opt(f1, false, PP), opt(f2, false, KV)], hErk('G'), { nachweis: [FREI('Prisma im Alltag erkennen')] }); },
    () => { const kn = kind(), v = zz(0, 1);
      return auswahl(Z(`${kn} sagt: „${v ? 'Ein Quader' : 'Ein Würfel'} ist auch ein Prisma.“`, 'Beurteile die Aussage.'),
        [opt(`Stimmt. ${v ? 'Ein Quader hat zwei gleiche Rechtecke' : 'Ein Würfel hat zwei gleiche Quadrate'} als Grundflächen. Die Seitenflächen sind Rechtecke.`, true), opt('Falsch. Ein Prisma hat immer Dreiecke als Grundflächen.', false, KV), opt(`Falsch. ${v ? 'Ein Quader' : 'Ein Würfel'} hat sechs Flächen. Ein Prisma hat nur fünf.`, false, KU)],
        H('G', 'Prüfe: Gibt es zwei gleiche Flächen, die sich gegenüberliegen?', 'Die Grundfläche von einem Prisma kann jedes Vieleck sein.', 'Schau, ob alle anderen Flächen Rechtecke sind.'), { nachweis: [URTEIL(true), FREI('Quader und Würfel sind Prismen')] }); },
  ]);
  sechs(P1, 'M', [
    () => bildkarten(Z('Kreuze alle Prismen an.', 'Achte auf die Grundflächen.'), [[KO(fL(), hk()), true], [prismaRegel(6), true], [pyramide(wahl([4, 5])), false, PP], [rund('zylinder'), false, KV], [KO(fPa(), hk()), true]].slice(0, 4), H('M', 'Ein Prisma hat zwei gleiche Vielecke als Grundflächen und nur Rechtecke als Seitenflächen.', 'Die Grundfläche darf viele Ecken haben, auch eine L-Form.'), { mehrfach: true, nachweis: [KARTEN()] }),
    () => { const F = wahl([fL(), fT(), fHaus()]), kn = kind();
      return zahl(Z(`${kn} betrachtet das Prisma im Bild.`, 'Gib an, wie viele Ecken die Grundfläche hat.'), F.n, [[2 * F.n, VN], [4, GU], [F.n + 2, EK]], H('M', 'Die Grundfläche ist die Fläche, die es vorn und hinten gleich gibt.', 'Zähle nur die Ecken der vorderen Fläche.'), { bild: KO(F, hk()), nachweis: [KPRISMA({ n: F.n, was: 'grundecken', wert: F.n })] }); },
    () => auswahl(Z('Kreuze die Begründung an, warum ein Zylinder kein Prisma ist.'), [opt('Seine Grundflächen sind Kreise und keine Vielecke. Der Mantel ist gekrümmt.', true), opt('Er hat keine zwei gleichen Grundflächen.', false, KV), opt('Er hat oben eine Spitze.', false, PP), opt('Er hat zu wenige Ecken, ein Prisma braucht mindestens acht.', false, KU)],
      H('M', 'Vergleiche die Grundflächen und die Seitenflächen von Zylinder und Prisma.', 'Ein Prisma hat nur ebene Flächen: zwei Vielecke und Rechtecke.'), { nachweis: [FREI('Zylinder und Prisma unterscheiden')] }),
    () => bildkarten(Z('Kreuze das Prisma an, das auf einer Seitenfläche liegt.'), [[KO(fRd(), hk()), true], [KO(FORM.rdreieckB(4, 3, 5), hk(), { liegend: false }), false, GU], [KO(fTr(), 3, { liegend: false }), false, GU]], H('M', 'Liegt das Prisma auf einer Seitenfläche, dann ist unten ein Rechteck.', 'Steht das Prisma auf einer Grundfläche, dann sind unten und oben die zwei gleichen Vielecke.'), { nachweis: [KARTEN({ liegend: true })] }),
    () => auswahl(Z('Kreuze alle Aussagen an, die für jedes gerade Prisma stimmen.'), [opt('Die zwei Grundflächen sind deckungsgleich.', true), opt('Alle Seitenflächen sind Rechtecke.', true), opt('Die Grundfläche liegt immer unten.', false, GU), opt('Es gibt genau drei Seitenflächen.', false, KV), opt('Alle Seitenkanten sind gleich lang.', true)].slice(0, 4 + zz(0, 1)),
      H('M', 'Stelle dir zwei verschiedene Prismen vor und prüfe jede Aussage an beiden.', 'Ein Prisma kann stehen oder liegen. Die Zahl der Seitenflächen hängt von der Grundfläche ab.'), { mehrfach: true, nachweis: [FREI('Eigenschaften des geraden Prismas')] }),
    () => { const kn = kind(), n = wahl([5, 6, 8]);
      return auswahl(Z(`${kn} sagt: „Ein Prisma mit einem ${wortN(n)} als Grundfläche gibt es nicht. Die Grundfläche ist immer ein Dreieck oder ein Viereck.“`, 'Beurteile die Aussage.'),
        [opt('Falsch. Die Grundfläche kann jedes Vieleck sein. Wichtig sind zwei gleiche Grundflächen und Rechtecke als Seitenflächen.', true), opt('Stimmt. Mit mehr als vier Ecken wird der Körper ein Zylinder.', false, KV), opt('Stimmt. Sonst wären die Seitenflächen keine Rechtecke mehr.', false, KV), opt('Falsch. Die Grundfläche kann auch ein Kreis sein.', false, KV)],
        H('M', 'Überlege, was ein Prisma ausmacht: zwei gleiche Vielecke und Rechtecke dazwischen.', 'Eine Wabe oder eine Schraubenmutter ist ein Prisma mit sechs Ecken in der Grundfläche.'), { nachweis: [URTEIL(false), FREI('Die Grundfläche eines Prismas ist ein beliebiges Vieleck')] }); },
  ]);
  sechs(P1, 'E', [
    () => auswahl(Z('Bei einem schiefen Prisma stehen die Seitenkanten schräg auf der Grundfläche.', 'Kreuze an, welche Form seine Seitenflächen haben.'), [opt('Parallelogramme', true), opt('immer Rechtecke', false, KV), opt('Dreiecke', false, PP), opt('Trapeze', false, KV)],
      H('E', 'Die zwei Grundflächen sind gleich und parallel, nur gegeneinander verschoben.'), { nachweis: [FREI('Seitenflächen des schiefen Prismas sind Parallelogramme')] }),
    () => { const falsch = mische([opt('eine Pyramide mit quadratischer Grundfläche', false, PP), opt('ein Zylinder', false, KV), opt('ein Kegel', false, KV)]).slice(0, 2);
      return auswahl(Z('Kreuze alle Körper an, die Prismen sind.'), [opt('ein Würfel', true), opt('ein Quader', true), opt('eine Säule mit einem Sechseck als Grundfläche', true), ...falsch], H('E', 'Prüfe bei jedem Körper: zwei gleiche Vielecke, dazwischen nur Rechtecke.'), { mehrfach: true, nachweis: [FREI('Prismen unter den bekannten Körpern')] }); },
    () => auswahl(Z('Ein Prisma liegt auf einer Seitenfläche.', 'Kreuze an, woran du seine Grundflächen sicher erkennst.'), [opt('Es sind die zwei gleichen Flächen, die parallel zueinander liegen. Alle anderen Flächen sind Rechtecke.', true), opt('Die Grundfläche ist immer die Fläche, auf der der Körper liegt.', false, GU), opt('Die Grundfläche ist immer die größte Fläche.', false, GU), opt('Es sind die Flächen, die im Bild vorn zu sehen sind.', false, VN)],
      H('E', 'Die Lage im Raum ändert nichts daran, welche Flächen die Grundflächen sind.'), { nachweis: [FREI('Grundflächen unabhängig von der Lage erkennen')] }),
    () => { const kn = kind();
      return auswahl(Z(`${kn} sagt: „Bei einem Quader kann jedes Paar gegenüberliegender Flächen die Grundflächen sein.“`, 'Beurteile die Aussage.'), [opt('Stimmt. Jedes Paar besteht aus zwei gleichen Rechtecken, und die vier anderen Flächen sind dann Rechtecke.', true), opt('Falsch. Nur die Fläche unten und die Fläche oben sind Grundflächen.', false, GU), opt('Falsch. Ein Quader ist kein Prisma und hat deshalb keine Grundfläche.', false, KV), opt('Stimmt. Aber nur, wenn der Quader ein Würfel ist.', false, KV)],
        H('E', 'Prüfe für jedes Paar gegenüberliegender Flächen die zwei Bedingungen für ein Prisma.'), { nachweis: [URTEIL(true), FREI('Beim Quader ist jedes Flächenpaar als Grundfläche möglich')] }); },
    () => bildkarten(Z('Kreuze alle Prismen an.', 'Zwei Körper haben eine Grundfläche mit vielen Ecken.'), [[KO(fT(), hk()), true], [KO(fHaus(), hk()), true], [pyramide(wahl([5, 6])), false, PP], [rund('kegel'), false, KV], [prismaRegel(wahl([5, 6])), true]], H('E', 'Suche bei jedem Körper zwei gleiche, parallele Vielecke.'), { mehrfach: true, nachweis: [KARTEN()] }),
    () => auswahl(Z('Kreuze die Begründung an, warum eine Pyramide kein Prisma ist.'), [opt('Sie hat nur eine Grundfläche. Die Seitenflächen sind Dreiecke und treffen sich in der Spitze.', true), opt('Ihre Grundfläche hat zu viele Ecken.', false, KV), opt('Sie hat eine gekrümmte Fläche.', false, KV), opt('Sie hat zwei Grundflächen, aber die sind verschieden groß.', false, PP)],
      H('E', 'Vergleiche: Wie viele Grundflächen hat der Körper, und welche Form haben die Seitenflächen?'), { nachweis: [FREI('Pyramide und Prisma unterscheiden')] }),
  ]);

  // ================= P2: Eigenschaften =================
  const zaehlF = (was, wort, F) => zahl(Z('Das Bild zeigt ein Prisma.', `Zähle seine ${wort}.`, 'Zähle auch, was verdeckt ist.'), ANZ_ALLE[was](F.n), [[F.n, VN], [was === 'ecken' ? 3 * F.n : 2 * F.n, EK], [was === 'flaechen' ? F.n : F.n + 2, KU], [ANZ_ALLE[was](F.n) - 1, VN]], hZaehl('F'), { bild: KO(F, hk()), nachweis: [PZ(F.n, was)] });
  sechs(P2, 'F', [
    () => zaehlF('ecken', 'Ecken', wahl([fRd(), fGl()])),
    () => zaehlF('flaechen', 'Flächen', wahl([fRe(2, 5), fTr()])),
    () => zaehlF('kanten', 'Kanten', wahl([fRd(), fGl()])),
    () => { const F = wahl([fRd(), fGl(), fTr(), fHaus()]);
      return luecken(Z('Das Bild zeigt ein Prisma.', 'Ergänze die Zahlen.', 'Das Prisma hat {{g}} Grundflächen.', 'Das Prisma hat {{s}} Seitenflächen.'), { g: lk(2, [[1, VN], [F.n, GU]]), s: lk(F.n, [[F.n + 2, KU], [2, GU], [F.n - 1, VN]]) },
        H('F', 'Die Grundflächen sind die zwei gleichen Flächen.', 'Dreieck als Grundfläche: 2 Grundflächen und 3 Seitenflächen.', 'Zähle die Rechtecke zwischen den zwei Grundflächen.'), { bild: KO(F, hk()), nachweis: [PZ(F.n, 'grundflaechen'), PZ(F.n, 'seitenflaechen')] }); },
    () => { const F = wahl([fRd(), fGl(), fTr()]);
      return auswahl(Z('Das Bild zeigt ein gerades Prisma.', 'Kreuze an, welche Form alle Seitenflächen haben.'), [opt('Rechteck', true), opt(F.n === 3 ? 'Dreieck' : 'Trapez', false, GU), opt('Kreis', false, KV)], H('F', 'Die Seitenflächen liegen zwischen den zwei Grundflächen.', 'Bei einem Zelt sind die Seitenflächen die zwei Dachflächen und der Boden.', 'Schau auf eine Fläche, die nicht Grundfläche ist.'), { bild: KO(F, hk()), nachweis: [FREI('Die Seitenflächen des geraden Prismas sind Rechtecke')] }); },
    () => zaehlF('ecken', 'Ecken', wahl([fHaus(), fTr(), fRe(2, 5)])),
  ]);
  sechs(P2, 'G', [
    () => { const n = wahl([5, 6, 8]);
      return luecken(Z(`Ein Prisma hat ein ${wortN(n)} als Grundfläche.`, 'Ergänze die Zahlen.', 'Es hat {{e}} Ecken.', 'Es hat {{k}} Kanten.', 'Es hat {{f}} Flächen.'), { e: lk(2 * n, [[n, VN], [3 * n, EK]]), k: lk(3 * n, [[2 * n, EK], [n, VN]]), f: lk(n + 2, [[n, KU], [n + 1, VN], [2 * n, EK]]) },
        H('G', 'Zähle erst vorn, dann hinten, dann dazwischen.', 'Dreieck: 3 + 3 = 6 Ecken. 3 + 3 + 3 = 9 Kanten. 3 + 2 = 5 Flächen.', 'Die Flächen sind die Seitenflächen und die 2 Grundflächen.'), { nachweis: [PZ(n, 'ecken'), PZ(n, 'kanten'), PZ(n, 'flaechen')] }); },
    () => { const F = wahl([fTr(), fHaus(), fPa()]);
      return zahl(Z('Zähle die Kanten von dem Prisma.', 'Zähle auch die gestrichelten Kanten.'), 3 * F.n, [[2 * F.n, EK], [3 * F.n - 3, VN], [F.n + 2, EK]], hZaehl('G'), { bild: KO(F, hk()), nachweis: [PZ(F.n, 'kanten')] }); },
    () => { const F = wahl([fRd(), fGl()]), n = F.n, r = wahl([0, 1, 2]), f = suche(() => [zz(0, n - 1), zz(0, n - 1)], ([x, y]) => x !== y);
      return auswahl(Z('Die Ecken von dem Prisma haben Namen.', 'Eine Kante ist so lang wie die Körperhöhe.', 'Kreuze sie an.'), [opt(kantenOpt(F, [r, r + n]), true), opt(kantenOpt(F, [f[0], (f[0] + 1) % n]), false, 'prisma-hoehe-verwechselt'), opt(kantenOpt(F, [n + f[1], n + ((f[1] + 1) % n)]), false, 'prisma-hoehe-verwechselt')],
        H('G', 'Die Körperhöhe ist der Abstand zwischen den zwei Grundflächen.', 'Eine Seitenkante verbindet eine Ecke vorn mit einer Ecke hinten.', 'Suche eine Kante, die von der vorderen zur hinteren Grundfläche läuft.'), { bild: K(PR(F, hk()), { masse: 'ohne', namen: true }), nachweis: [{ art: 'kante', was: 'hoehe' }] }); },
    () => { const n = wahl([5, 6, 8]), was = wahl(['seitenflaechen', 'seitenkanten']);
      return zahl(Z(`Ein Prisma hat ein ${wortN(n)} als Grundfläche.`, `Gib an, wie viele ${was === 'seitenflaechen' ? 'Seitenflächen' : 'Seitenkanten'} es hat.`), n, [[n + 2, KU], [2 * n, EK], [3 * n, EK]], H('G', 'An jeder Seite der Grundfläche hängt eine Seitenfläche.', 'Dreieck als Grundfläche: 3 Seitenflächen und 3 Seitenkanten.', 'Zähle die Seiten der Grundfläche.'), { nachweis: [PZ(n, was)] }); },
    () => { const F = wahl([fRd(), fGl()]), n = F.n, i = zz(0, n - 1), j = suche(() => zz(0, n - 1), (x) => x !== i), s = (k) => [k, (k + 1) % n, ((k + 1) % n) + n, k + n].map(ecke).join('');
      return auswahl(Z('Die Ecken von dem Prisma haben Namen.', 'Kreuze eine Grundfläche an.'), [opt(wahl([[0, 1, 2], [3, 4, 5]]).map(ecke).join(''), true), opt(s(i), false, GU), opt(s(j), false, GU)],
        H('G', 'Die Grundflächen sind die zwei gleichen Flächen.', 'Bei einem Dreieck als Grundfläche hat die Grundfläche drei Ecken.', 'Zähle die Buchstaben: Eine Seitenfläche hat vier Ecken.'), { bild: K(PR(F, hk()), { masse: 'ohne', namen: true }), nachweis: [{ art: 'flaeche', was: 'grund' }] }); },
    () => { const kn = kind(), n = wahl([4, 5, 6]), fw = wahl([2 * n, n + 2]);
      return auswahl(Z(`${kn} sagt: „Ein Prisma mit einem ${wortN(n)} als Grundfläche hat ${fw} Kanten.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es hat ${3 * n} Kanten: ${n} vorn, ${n} hinten und ${n} dazwischen.`, true), opt(`Stimmt. Vorn und hinten sind es zusammen ${fw} Kanten.`, false, fw === 2 * n ? VN : EK), opt(`Falsch. Es hat ${2 * n + 2} Kanten.`, false, KU)],
        H('G', 'Zähle die Kanten in drei Gruppen: vorn, hinten, dazwischen.', 'Dreieck: 3 + 3 + 3 = 9 Kanten.', 'Jede Gruppe hat so viele Kanten wie die Grundfläche Ecken hat.'), { nachweis: [URTEIL(false), PZ(n, 'kanten')] }); },
  ]);
  sechs(P2, 'M', [
    () => { const ns = mische([3, 4, 5, 6, 8]).slice(0, 3).sort((x, y) => x - y), w = {}, nw = [];
      const zeilen = ns.map((n, i) => { w[`e${i}`] = lk(2 * n, [[n, VN], [3 * n, EK]]); w[`k${i}`] = lk(3 * n, [[2 * n, EK]]); w[`f${i}`] = lk(n + 2, [[n, KU], [n + 1, VN]]); nw.push(PZ(n, 'ecken'), PZ(n, 'kanten'), PZ(n, 'flaechen')); return [wortN(n), L(`e${i}`), L(`k${i}`), L(`f${i}`)]; });
      return tabelle(Z('Fülle die Tabelle für die drei Prismen aus.'), ['Grundfläche', 'Ecken', 'Kanten', 'Flächen'], zeilen, w, H('M', 'Die Grundfläche gibt es zweimal, dazwischen liegen die Seitenkanten.', 'Dreieck: 6 Ecken, 9 Kanten, 5 Flächen.'), { nachweis: nw }); },
    () => { const n = wahl([5, 6, 7, 8, 9]);
      return zahl(Z(`Ein Prisma hat ${3 * n} Kanten.`, 'Gib an, wie viele Ecken seine Grundfläche hat.'), n, [[2 * n, EK], [3 * n - 2, KU]], H('M', 'Die Kanten bilden drei gleich große Gruppen: vorn, hinten, dazwischen.', 'Teile die Zahl der Kanten durch 3.'), { nachweis: [`${3 * n} : 3 = ${n}`] }); },
    () => { const F = wahl([fRd(), fGl()]), n = F.n, falsch = mische([[0, 1], [1, 2], [n, n + 1], [n + 1, n + 2]]).slice(0, 2);
      return auswahl(Z('Die Ecken von dem Prisma haben Namen.', 'Kreuze alle Kanten an, die so lang wie die Körperhöhe sind.'), [opt(kantenOpt(F, [0, n]), true), opt(kantenOpt(F, [1, 1 + n]), true), opt(kantenOpt(F, [2, 2 + n]), true), ...falsch.map((k) => opt(kantenOpt(F, k), false, 'prisma-hoehe-verwechselt'))],
        H('M', 'Alle Seitenkanten sind gleich lang: so lang wie die Körperhöhe.', 'Eine Seitenkante läuft von einer Ecke vorn zur Ecke dahinter.'), { mehrfach: true, bild: K(PR(F, hk()), { masse: 'ohne', namen: true }), nachweis: [{ art: 'kante', was: 'hoehe' }] }); },
    () => { const n = wahl([5, 6, 7, 8, 10]);
      return zahl(Z(`Ein Prisma hat ${n + 2} Flächen.`, 'Gib an, wie viele Ecken das Prisma hat.'), 2 * n, [[n, SV8], [n + 2, EK], [2 * (n + 2), KU]], H('M', 'Ziehe zuerst die zwei Grundflächen ab. Dann kennst du die Zahl der Seitenflächen.', 'So viele Seitenflächen es gibt, so viele Ecken hat die Grundfläche.'), { nachweis: [`${n + 2} − 2 = ${n}`, `2 · ${n} = ${2 * n}`] }); },
    () => auswahl(Z('Die Grundfläche von einem Prisma hat n Ecken.', 'Kreuze den Term für die Anzahl aller Kanten an.'), [opt('3 · n', true), opt('2 · n', false, EK), opt('n + 2', false, EK), opt('n · n', false, KU)], H('M', 'Probiere es mit einem Dreieck aus: Das Prisma hat 9 Kanten.', 'Setze n = 3 in jeden Term ein und vergleiche mit 9.'), { nachweis: [FREI('Kanten des Prismas: n vorn, n hinten, n dazwischen')] }),
    () => { const kn = kind(), z = wahl([7, 9, 11]);
      return auswahl(Z(`${kn} sagt: „Ich habe ein Prisma mit genau ${z} Ecken gebaut.“`, 'Beurteile die Aussage.'), [opt('Falsch. Ein Prisma hat vorn und hinten gleich viele Ecken. Die Zahl der Ecken ist immer gerade.', true), opt(`Stimmt. Die Grundfläche hat dann ${z} Ecken.`, false, VN), opt(`Stimmt. Jede Zahl ab 6 ist möglich.`, false, KU), opt('Falsch. Ein Prisma hat immer genau 6 Ecken.', false, KV)],
        H('M', 'Zähle die Ecken in zwei Gruppen: vorn und hinten.', 'Beide Gruppen sind gleich groß. Die Summe ist also das Doppelte einer Zahl.'), { nachweis: [URTEIL(false), FREI('Die Eckenzahl eines Prismas ist gerade')] }); },
  ]);
  sechs(P2, 'E', [
    () => { const n = wahl([7, 9, 10, 12]);
      return zahl(Z(`Ein Prisma hat ${2 * n} Ecken.`, 'Gib an, wie viele Flächen es hat.'), n + 2, [[n, KU], [2 * n + 2, KU], [3 * n, EK]], H('E', 'Bestimme zuerst, wie viele Ecken die Grundfläche hat.'), { nachweis: [`${2 * n} : 2 = ${n}`, `${n} + 2 = ${n + 2}`] }); },
    () => { const n = wahl([7, 9, 10]);
      return luecken(Z(`Ein Prisma hat ein ${wortN(n)} als Grundfläche.`, 'Ergänze die Zahlen.', 'Ecken: {{e}}', 'Flächen: {{f}}', 'Kanten: {{k}}', 'Ecken + Flächen − Kanten = {{x}}'), { e: lk(2 * n, [[n, VN]]), f: lk(n + 2, [[n, KU]]), k: lk(3 * n, [[2 * n, EK]]), x: lk(2, [[0, KU], [n, KU]]) },
        H('E', 'Für jedes Prisma gilt: 2 · n Ecken, n + 2 Flächen und 3 · n Kanten.'), { nachweis: [PZ(n, 'ecken'), PZ(n, 'flaechen'), PZ(n, 'kanten'), `${2 * n} + ${n + 2} − ${3 * n} = 2`] }); },
    () => { const r = mische([9, 12, 15, 18, 21]).slice(0, 3), f = mische([10, 14, 16, 20]).slice(0, 2);
      return auswahl(Z('Kreuze alle Zahlen an, die die Anzahl der Kanten von einem Prisma sein können.'), [...r.map((x) => opt(String(x), true)), ...f.map((x) => opt(String(x), false, EK))], H('E', 'Die Kanten bilden drei gleich große Gruppen.'), { mehrfach: true, nachweis: [...r.map((x) => `3 · ${x / 3} = ${x}`), FREI('Die Kantenzahl eines Prismas ist ein Vielfaches von 3 (ab 9)')] }); },
    () => auswahl(Z('Kreuze die Begründung an, warum jedes Prisma zwei Flächen mehr hat als seine Grundfläche Ecken hat.'), [opt('An jeder Seite der Grundfläche hängt eine Seitenfläche. Dazu kommen die zwei Grundflächen.', true), opt('Jede Ecke gehört zu genau einer Fläche. Zwei Flächen bleiben übrig.', false, EK), opt('Vorn und hinten gibt es je eine Ecke mehr als Flächen.', false, EK), opt('Das gilt nur für Prismen mit einem Dreieck als Grundfläche.', false, KU)],
      H('E', 'Zähle die Flächen in zwei Gruppen: Seitenflächen und Grundflächen.'), { nachweis: [FREI('Flächenzahl n + 2 begründen')] }),
    () => { const n = wahl([8, 10, 12, 15]);
      return zahl(Z(`Ein Prisma hat ${3 * n} Kanten.`, 'Gib an, wie viele Flächen es hat.'), n + 2, [[n, KU], [2 * n, EK], [3 * n + 2, KU]], H('E', 'Bestimme zuerst die Eckenzahl der Grundfläche aus der Kantenzahl.'), { nachweis: [`${3 * n} : 3 = ${n}`, `${n} + 2 = ${n + 2}`] }); },
    () => { const kn = kind();
      return auswahl(Z(`${kn} sagt: „Verdoppelt man die Zahl der Ecken in der Grundfläche, dann verdoppelt sich auch die Zahl der Flächen vom Prisma.“`, 'Beurteile die Aussage.'), [opt('Falsch. Nur die Zahl der Seitenflächen verdoppelt sich. Es bleiben immer 2 Grundflächen.', true), opt('Stimmt. Ecken, Kanten und Flächen verdoppeln sich alle.', false, KU), opt('Falsch. Die Zahl der Flächen bleibt gleich.', false, KU), opt('Stimmt. Zu jeder Ecke gehört genau eine Fläche.', false, EK)],
        H('E', 'Probiere es aus: Dreieck und Sechseck als Grundfläche.'), { nachweis: [URTEIL(false), FREI('n + 2 verdoppelt sich nicht mit n')] }); },
  ]);
}
const SV8 = 'sach-schritt-vergessen';
