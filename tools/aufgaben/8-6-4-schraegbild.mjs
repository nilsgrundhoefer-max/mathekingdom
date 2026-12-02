// Aufgaben zu 8.6.4 „Schrägbild“ (Lernziele S1, S2) nach ADR 0015 und ADR 0076.
// Schrägbild wie in Klasse 6: Die Grundfläche steht vorn in wahrer Größe (1 cm sind 2 Kästchen),
// 1 cm nach hinten ist eine Kästchendiagonale, verdeckte Kanten sind gestrichelt.
// S1 liest Schrägbilder (verdeckte Kanten, Körperhöhe, unverkürzte Kanten). S2 vervollständigt sie im Gitter (Kante zeichnen, Ecken antippen)
// und zeichnet frei im Heft: je zwei Heftaufgaben auf G, M und E mit einem Kontrollwert.

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, suche, Z, opt, auswahl, H, zahl, kind, FREI, URTEIL, EW, laenge, volumen, bildkarten, B,
  FORM, PR, K, KO, TRIPEL_HALB, trapezGl, dreieckGl, ecke, kName, alleKanten, verdeckteKanten, schraegGitter8, SG, kanteZeichnen8, eckenTippen8, heftBreite, heftHoehe, gp, KPRISMA,
  VD, TV, VN, EK, SV, FV, GU } from './8-6-prismen.mjs';

const S1 = '8.6.4-S1', S2 = '8.6.4-S2';
const W = (x, y) => Math.hypot(x, y);
// Grundflächen für das Gitter: klein, alle Ecken auf Gitterpunkten. Schräge Seiten werden hier nie als Maß gezeigt.
const gRe = () => { const a = zz(3, 5); return FORM.rechteck(a, suche(() => zz(2, 3), (x) => x !== a)); };
const gRd = () => (zz(0, 1) ? FORM.rdreieck(4, 3, 5) : FORM.rdreieck(3, 4, 5));
const gRdFlach = () => FORM.rdreieck(4, 3, 5);
const gGl = () => FORM.dreieck(4, 3, 2, W(2, 3), W(2, 3));
const gSp = () => FORM.dreieck(6, 2, 3, W(3, 2), W(3, 2));           // flaches Dreieck: nur eine verdeckte Kante
const gTr = () => (zz(0, 1) ? FORM.trapez(4, 2, 2, 1, W(1, 2), W(1, 2)) : FORM.trapez(5, 2, 3, 0, 3, W(3, 3)));
const gPa = () => FORM.parallelogramm(3, 2, 1, W(1, 2));
const hk = (max = 3) => zz(2, max);
const key = ([i, j]) => `${Math.min(i, j)}-${Math.max(i, j)}`;
const istVerdeckt = (F, k) => verdeckteKanten(F).includes(key(k));
const anzahlVerdeckt = (F) => verdeckteKanten(F).length;
// Stehendes Prisma (Blick von vorn rechts oben): Verdeckt sind die unteren Kanten an verdeckten Seitenflächen und die Seitenkanten zwischen zwei verdeckten Seitenflächen.
const verdecktStehend = (F) => { const n = F.n, weg = F.ecken.map((p, i) => { const r = F.ecken[(i + 1) % n]; return 0.5 * (r[1] - p[1]) + (r[0] - p[0]) <= 1e-9; }); return weg.filter(Boolean).length + weg.filter((x, i) => x && weg[(i + n - 1) % n]).length; };
const tiefen = (F) => F.ecken.map((_, i) => [i, i + F.n]);
const gitterBild = (F, h, o = {}) => { const { o: ursprung, gitter } = schraegGitter8(F, h, o); return { ursprung, bild: B.gitter(gitter) }; };
const benannt = (F, h, o = {}) => K(PR(F, h), { masse: 'ohne', namen: true, ...o });
const REGEL = '1 cm nach hinten ist eine Kästchendiagonale.', REGEL2 = '1 cm nach rechts oder oben sind 2 Kästchen.';
const hLes = (n) => H(n, 'Verdeckte Kanten sind gestrichelt. Kanten nach hinten laufen schräg über die Kästchendiagonalen.', 'Ein Quader hat im Schrägbild 3 gestrichelte Kanten.', 'Suche zuerst alle gestrichelten Linien.');
const hTief = (n) => H(n, '1 cm nach hinten ist im Schrägbild eine Kästchendiagonale.', 'Körperhöhe 3 cm: Die Kante läuft über 3 Kästchendiagonalen.', 'Zähle die Kästchen, durch die eine schräge Kante läuft.');
const hZei = (n) => H(n, 'Alle Kanten nach hinten sind gleich lang und laufen in dieselbe Richtung.', 'Körperhöhe 3 cm: von der Ecke 3 Kästchen nach rechts und 3 nach oben.', 'Vergleiche mit einer Kante nach hinten, die schon gezeichnet ist.');
const hHeft = (n) => H(n, 'Zeichne zuerst die Grundfläche vorn: 1 cm sind 2 Kästchen. Zeichne dann von jeder Ecke die Körperhöhe nach hinten.', 'Rechteck 4 cm breit, Körperhöhe 3 cm: 8 Kästchen und 3 Kästchen dazu, also 11 Kästchen breit.', 'Verbinde zum Schluss die hinteren Ecken. Verdeckte Kanten strichelst du.');

export function schraegbild8() {
  // ================= S1: Schrägbilder lesen =================
  sechs(S1, 'F', [
    () => { const F = gRe(), h = hk(), { ursprung, bild } = gitterBild(F, h), v = anzahlVerdeckt(F);
      return zahl(Z('Das Bild zeigt das Schrägbild von einem Quader.', 'Zähle die gestrichelten Kanten.'), v, [[3 * F.n - v, VN], [3 * F.n, VN]], hLes('F'), { bild, nachweis: [SG(F, h, ursprung, { frage: 'verdeckt', wert: v })] }); },
    () => { const F = gRd(), h = hk(), { ursprung, bild } = gitterBild(F, h);
      return zahl(Z('Das Bild zeigt das Schrägbild von einem Prisma.', 'Die Kanten nach hinten laufen über Kästchendiagonalen.', 'Zähle die Kästchendiagonalen von einer Kante nach hinten.'), h, [[2 * h, TV], [3, EK]].filter(([x]) => x !== h), hTief('F'), { bild, nachweis: [SG(F, h, ursprung, { frage: 'tiefe', wert: h })] }); },
    () => { const F = gRe(), h = hk(4), vd = alleKanten(F).filter((k) => istVerdeckt(F, k)), si = alleKanten(F).filter((k) => !istVerdeckt(F, k)), r = wahl(vd), f1 = wahl(si), f2 = suche(() => wahl(si), (k) => key(k) !== key(f1));
      return auswahl(Z('Eine Kante sieht man von vorn nicht.', 'Kreuze diese verdeckte Kante an.'), [opt(kName(r), true), opt(kName(f1), false, VD), opt(kName(f2), false, VD)], hLes('F'), { bild: benannt(F, h), nachweis: [{ art: 'kante', was: 'verdeckt' }] }); },
    () => { const F = gRd(), h = hk(), { ursprung, bild } = gitterBild(F, h);
      return auswahl(Z('Im Schrägbild sind einige Kanten gestrichelt.', 'Kreuze den Grund dafür an.'), [opt('Man sieht diese Kanten von vorn nicht.', true), opt('Diese Kanten sind kürzer als die anderen.', false, VD), opt('Diese Kanten sind falsch gezeichnet.', false, VD)],
        hLes('F'), { bild, nachweis: [SG(F, h, ursprung), FREI('Verdeckte Kanten werden gestrichelt gezeichnet')] }); },
    () => { const h = hk(4);
      return bildkarten(Z('Bei einem Prisma liegt das Dreieck vorn.', 'Kreuze dieses Bild an.'), [[KO(FORM.rdreieck(4, 3, 5), h), true], [KO(FORM.rdreieckB(4, 3, 5), h + 1, { liegend: false }), false, GU], [KO(trapezGl(2, [3, 4, 5]), h + 1, { liegend: false }), false, GU]],
        H('F', 'Vorn ist die Fläche, die du ganz und unverzerrt siehst.', 'Liegt das Prisma, dann zeigt eine Grundfläche nach vorn.', 'Suche das Bild mit einem Dreieck ganz vorn.'), { nachweis: [{ art: 'prismakarten', liegend: true }] }); },
    () => { const F = gGl(), h = hk(), { ursprung, bild } = gitterBild(F, h), v = anzahlVerdeckt(F);
      return zahl(Z('Das Prisma hat ein Dreieck als Grundfläche.', 'Zähle die verdeckten Kanten im Schrägbild.'), v, [[3 * F.n - v, VN], [3 * F.n, VN]], hLes('F'), { bild, nachweis: [SG(F, h, ursprung, { frage: 'verdeckt', wert: v })] }); },
  ]);
  sechs(S1, 'G', [
    () => { const F = wahl([gRd(), gRe()]), h = hk(4), gr = alleKanten(F).filter(([i, j]) => Math.abs(i - j) !== F.n), r = wahl(gr), t = tiefen(F), f1 = wahl(t), f2 = suche(() => wahl(t), (k) => key(k) !== key(f1));
      return auswahl(Z('Im Schrägbild sind manche Kanten unverkürzt gezeichnet.', 'Kreuze eine solche Kante an.'), [opt(kName(r), true), opt(kName(f1), false, TV), opt(kName(f2), false, TV)],
        H('G', 'Unverkürzt sind alle Kanten der vorderen und der hinteren Fläche.', 'Kanten nach hinten sind verkürzt gezeichnet.', 'Suche eine Kante, die nicht schräg nach hinten läuft.'), { bild: benannt(F, h), nachweis: [{ art: 'kante', was: 'wahr' }] }); },
    () => { const F = gRd(), h = hk(), { ursprung, bild } = gitterBild(F, h);
      return laenge(Z('Das Bild zeigt das Schrägbild von einem Prisma.', REGEL, 'Gib die Körperhöhe von dem Prisma an.'), h * 10, 'cm', [[h * 20, TV], [h * 5, TV]], hTief('G'), { einheiten: EW('cm'), bild, nachweis: [SG(F, h, ursprung, { frage: 'tiefe', wert: h }), `${h} · 1 cm = ${h} cm`] }); },
    () => { const F = gRe(), h = hk(), a = F.p.a, { ursprung, bild } = gitterBild(F, h, { namen: [0, 1] });
      return zahl(Z(`Die Kante AB ist im Schrägbild ${2 * a} Kästchen lang.`, '1 cm sind 2 Kästchen.', 'Gib an, wie viele Zentimeter die Kante AB lang ist.'), a, [[2 * a, 'laenge-kaestchen'], [4 * a, 'laenge-kaestchen']], H('G', 'Die vordere Fläche ist unverkürzt gezeichnet: 2 Kästchen sind 1 cm.', '8 Kästchen: 8 : 2 = 4. Das sind 4 cm.', 'Teile die Zahl der Kästchen durch 2.'),
        { bild, nachweis: [SG(F, h, ursprung), `${2 * a} : 2 = ${a}`] }); },
    () => { const F = wahl([gRd(), gRe()]), h = hk(), { o, gitter } = schraegGitter8(F, h), kn = kind(), falsch = { ...gitter, linien: gitter.linien.map((l) => ({ ...l, stil: 'kante' })) };
      return auswahl(Z(`${kn} hat das Schrägbild von einem Prisma gezeichnet.`, 'Kreuze den Fehler an.'), [opt('Die verdeckten Kanten sind nicht gestrichelt.', true), opt('Die Kanten nach hinten sind zu lang.', false, TV), opt('Es fehlt eine Kante.', false, EK)],
        H('G', 'Prüfe: Welche Kanten sieht man von vorn nicht?', 'Verdeckte Kanten werden gestrichelt gezeichnet.', 'Zähle die Kanten und vergleiche ihre Länge. Achte dann auf die Art der Linien.'), { bild: B.gitter(falsch), nachweis: [SG(F, h, o, { fehler: 'durchgezogen' }), FREI('Im Bild ist keine Kante gestrichelt')] }); },
    () => { const F = wahl([FORM.rdreieck(4, 3, 5), dreieckGl(0)]), h = hk(5), v = anzahlVerdeckt(F);
      return zahl(Z('Das Prisma hat ein Dreieck als Grundfläche.', 'Zähle die verdeckten Kanten.'), v, [[3 * F.n - v, VN], [3 * F.n, VN]], hLes('G'), { bild: KO(F, h), nachweis: [{ art: 'verdeckt', was: 'kanten', wert: v }] }); },
    () => { const F = gRe(), h = hk(5);
      return zahl(Z('Das Schrägbild zeigt einen Quader.', 'Einige Flächen sieht man von vorn nicht.', 'Zähle diese Flächen.'), 3, [[6, VN], [2, VN]], H('G', 'Ein Quader hat 6 Flächen. Im Schrägbild siehst du nur einen Teil davon.', 'Du siehst die Fläche vorn, die Fläche oben und die Fläche rechts.', 'Zähle zuerst die Flächen, die du siehst.'), { bild: KO(F, h), nachweis: [{ art: 'verdeckt', was: 'flaechen', wert: 3 }] }); },
  ]);
  sechs(S1, 'M', [
    () => { const a = zz(3, 6), b = zz(2, 4), h = zz(2, 5), F = FORM.rechteck(a, b), w = heftBreite(F, h);
      return zahl(Z(`Ein Prisma hat als Grundfläche ein Rechteck mit ${a} cm Breite und ${b} cm Höhe. Die Körperhöhe ist ${h} cm.`, `Im Schrägbild steht das Rechteck vorn. ${REGEL2} ${REGEL}`, 'Gib an, wie viele Kästchen das ganze Schrägbild breit ist.'), w, [[2 * a, SV], [2 * a + 2 * h, TV], [a + h, 'laenge-kaestchen']],
        H('M', 'Die Breite besteht aus zwei Teilen: der vorderen Fläche und dem Stück nach hinten.', 'Eine Kästchendiagonale geht ein Kästchen nach rechts und ein Kästchen nach oben.'), { nachweis: [SG(F, h, [0, 0], { frage: 'breite', wert: w }), `2 · ${a} = ${2 * a}`, `${2 * a} + ${h} = ${w}`] }); },
    () => { const F = wahl([gTr(), gRd()]), h = hk(4), t = tiefen(F), gr = alleKanten(F).filter(([i, j]) => Math.abs(i - j) !== F.n), r = [t[0], t[2]], f = [wahl(gr.slice(0, 2)), wahl(gr.slice(2))];
      return auswahl(Z('Tiefenkanten laufen im Schrägbild nach hinten.', 'Kreuze alle Tiefenkanten an.'), [...r.map((k) => opt(kName(k), true)), opt(kName(f[0]), false, TV), opt(kName(f[1]), false, TV)],
        H('M', 'Eine Tiefenkante verbindet eine Ecke vorn mit der Ecke dahinter.', 'Alle Tiefenkanten sind gleich lang und laufen in dieselbe Richtung.'), { mehrfach: true, bild: benannt(F, h), nachweis: [{ art: 'kante', was: 'hoehe' }] }); },
    () => { const F = FORM.rdreieckB(4, 3, 5), h = zz(4, 7), b = K(PR(F, h), { masse: 'ohne', liegend: false }), v = verdecktStehend(F);
      return zahl(Z('Dieses Prisma steht auf seiner Grundfläche.', 'Gib an, wie viele Kanten verdeckt sind.'), v, [[9 - v, VN], [9, VN]], H('M', 'Verdeckt ist eine Kante, wenn du keine Fläche an ihr siehst.', 'Gestrichelte Linien zeigen verdeckte Kanten.'), { bild: b, nachweis: [{ art: 'verdeckt', was: 'kanten', wert: v }] }); },
    () => { const h = zz(3, 5), kn = kind();
      return auswahl(Z(`Ein Prisma hat die Körperhöhe ${h} cm. ${kn} zeichnet jede Tiefenkante über ${2 * h} Kästchendiagonalen.`, `${kn} sagt: „Vorn sind 1 cm auch 2 Kästchen.“`, 'Beurteile die Zeichnung.'), [opt(`Falsch. Nach hinten ist 1 cm nur eine Kästchendiagonale. Richtig sind ${h} Kästchendiagonalen.`, true), opt('Stimmt. Alle Kanten werden im selben Maßstab gezeichnet.', false, TV), opt(`Falsch. Richtig sind ${4 * h} Kästchendiagonalen.`, false, TV)],
        H('M', 'Im Schrägbild werden Kanten nach hinten verkürzt gezeichnet.', '1 cm nach hinten ist eine Kästchendiagonale.'), { nachweis: [`${h} · 1 = ${h}`, URTEIL(false)] }); },
    () => { const F = wahl([gSp(), gPa()]), h = hk(), { ursprung, bild } = gitterBild(F, h), v = anzahlVerdeckt(F);
      return zahl(Z('Das Bild zeigt das Schrägbild von einem Prisma.', 'Gib an, wie viele Kanten verdeckt sind.'), v, [[3 * F.n - v, VN], [3, VN]].filter(([x]) => x !== v), hLes('M'), { bild, nachweis: [SG(F, h, ursprung, { frage: 'verdeckt', wert: v })] }); },
    () => { const F = wahl([trapezGl(2, [3, 4, 5]), FORM.rdreieck(4, 3, 5), FORM.rechteck(5, 3)]), h = hk(5), v = anzahlVerdeckt(F), n = F.n;
      return zahl(Z('Im Schrägbild sind sichtbare Kanten durchgezogen.', 'Gib an, wie viele Kanten von diesem Prisma durchgezogen sind.'), 3 * n - v, [[v, FV], [3 * n, VN]], H('M', 'Zähle alle Kanten und ziehe die verdeckten ab.', 'Ein Prisma mit einem Dreieck als Grundfläche hat 9 Kanten.'), { bild: KO(F, h), nachweis: [KPRISMA({ n, was: 'kanten', wert: 3 * n }), { art: 'verdeckt', was: 'kanten', wert: v }, `${3 * n} − ${v} = ${3 * n - v}`] }); },
  ]);
  sechs(S1, 'E', [
    () => { const a = zz(3, 6), h = zz(2, 5), F = FORM.rechteck(a, a + 1), w = heftBreite(F, h);
      return laenge(Z(`Das Schrägbild von einem Prisma ist ${w} Kästchen breit. Vorn steht ein Rechteck mit ${a} cm Breite.`, `${REGEL2} ${REGEL}`, 'Berechne die Körperhöhe.'), h * 10, 'cm', [[(w - a) * 10, 'laenge-kaestchen'], [(w - 2 * a) * 5, TV], [(w - 2 * a) * 20, TV]], H('E', 'Ziehe von der ganzen Breite die Breite der vorderen Fläche in Kästchen ab.', 'Der Rest sind die Kästchendiagonalen nach hinten.'),
        { einheiten: EW('cm'), nachweis: [SG(F, h, [0, 0], { frage: 'breite', wert: w }), `2 · ${a} = ${2 * a}`, `${w} − ${2 * a} = ${h}`, `${h} · 1 cm = ${h} cm`] }); },
    () => { const kn = kind();
      return auswahl(Z('Im Schrägbild von einem Quader sieht die rechte Seitenfläche wie ein Parallelogramm aus.', `${kn} sagt: „Dann hat diese Fläche in Wirklichkeit keine rechten Winkel.“`, 'Beurteile die Aussage.'), [opt('Falsch. Die Fläche ist ein Rechteck. Das Schrägbild verzerrt alle Flächen, die nach hinten laufen.', true), opt('Stimmt. Das Schrägbild zeigt jede Fläche so, wie sie ist.', false, TV), opt('Falsch. Die Fläche ist in Wirklichkeit ein Dreieck.', false, 'koerper-verwechselt'), opt('Stimmt. Nur die vordere Fläche hat rechte Winkel.', false, TV)],
        H('E', 'Unverzerrt sind im Schrägbild nur die Flächen vorn und hinten.', 'Alle Seitenflächen von einem geraden Prisma sind Rechtecke.'), { nachweis: [FREI('Die Seitenflächen von einem Quader sind Rechtecke'), URTEIL(false)] }); },
    () => { const grund = [[1, 0], [3, 0], [4, 1.73], [3, 3.46], [1, 3.46], [0, 1.73]], h = zz(3, 5), v = verdeckteKanten({ n: 6, ecken: grund }).length;
      return zahl(Z('Das Prisma hat ein Sechseck als Grundfläche.', 'Bestimme, wie viele Kanten verdeckt sind.'), v, [[18 - v, VN], [3, VN], [6, VN]].filter(([x]) => x !== v), H('E', 'Gehe die Seitenflächen einzeln durch: Welche siehst du nicht?', 'An jeder verdeckten Seitenfläche ist die hintere Kante verdeckt.'), { bild: { art: 'koerper', form: 'prisma', grund, h, einheit: 'cm' }, nachweis: [{ art: 'verdeckt', was: 'kanten', wert: v }] }); },
    () => { const F = gRd(), h = hk(), g = wahl([12, 15, 18, 24]), { ursprung, bild } = gitterBild(F, h);
      return volumen(Z(`Das Schrägbild zeigt ein Prisma mit der Grundfläche ${g} cm².`, REGEL, 'Berechne das Volumen von dem Prisma.'), g * h * 1000, 'cm³', [[g * 2 * h * 1000, TV], [g * 1000, SV]], H('E', 'Lies zuerst die Körperhöhe aus dem Schrägbild ab.', 'V = G · h_K.'), { einheiten: EW('cm'), bild, nachweis: [SG(F, h, ursprung, { frage: 'tiefe', wert: h }), `${h} · 1 cm = ${h} cm`, `${g} cm² · ${h} cm = ${g * h} cm³`] }); },
    () => { const a = zz(3, 5), b = zz(2, 4), h = zz(2, 4), F = FORM.rechteck(a, b), w = heftBreite(F, h), ho = heftHoehe(F, h);
      return zahl(Z(`Ein Schrägbild ist ${w} Kästchen breit und ${ho} Kästchen hoch. Vorn steht ein Rechteck mit ${a} cm Breite.`, `${REGEL2} ${REGEL}`, 'Bestimme, wie viele Zentimeter das Rechteck vorn hoch ist.'), b, [[ho - h, 'laenge-kaestchen'], [ho / 2, SV], [h, FV]].filter(([x]) => Number.isInteger(x) && x !== b),
        H('E', 'Bestimme zuerst aus der Breite die Körperhöhe.', 'Ziehe dann von der ganzen Höhe die Kästchendiagonalen ab und teile durch 2.'), { nachweis: [SG(F, h, [0, 0], { frage: 'breite', wert: w }), SG(F, h, [0, 0], { frage: 'hoehe', wert: ho }), `2 · ${a} = ${2 * a}`, `${w} − ${2 * a} = ${h}`, `${ho} − ${h} = ${2 * b}`, `${2 * b} : 2 = ${b}`] }); },
    () => { const F = trapezGl(2, [3, 4, 5]), h = zz(4, 7), b = K(PR(F, h), { masse: 'ohne', liegend: false }), v = verdecktStehend(F);
      return zahl(Z('Dieses Prisma steht auf einem Trapez.', 'Bestimme, wie viele Kanten durchgezogen sind.'), 12 - v, [[v, FV], [12, VN]], H('E', 'Zähle alle Kanten und ziehe die verdeckten ab.', 'Ein Prisma mit einem Viereck als Grundfläche hat 12 Kanten.'), { bild: b, nachweis: [KPRISMA({ n: 4, was: 'kanten', wert: 12 }), { art: 'verdeckt', was: 'kanten', wert: v }, `12 − ${v} = ${12 - v}`] }); },
  ]);

  // ================= S2: Schrägbilder vervollständigen und zeichnen =================
  const sichtbareTiefe = (F) => wahl(tiefen(F).filter((k) => !istVerdeckt(F, k)));
  const hintenSichtbar = (F) => wahl(alleKanten(F).filter(([i, j]) => i >= F.n && j >= F.n && !istVerdeckt(F, [i, j])));
  const ohneEcken = (F, ecken) => alleKanten(F).filter((k) => !k.some((i) => ecken.includes(i)));
  const vorn = (F) => F.ecken.map((_, i) => i), hinten = (F) => F.ecken.map((_, i) => i + F.n);
  const vorneKanten = (F) => F.ecken.map((_, i) => [i, (i + 1) % F.n]), hintenKanten = (F) => F.ecken.map((_, i) => [i + F.n, ((i + 1) % F.n) + F.n]);
  const tvFehler = (h) => [[[h + 1, h + 1], TV], [[h, 0], TV]];
  // Falsche Ecken: zu weit nach hinten (unverkürzt gedacht) oder waagerecht verschoben.
  const eckFehler = (F, h, ecken) => [[(o) => ecken.map((i) => { const [x, y] = gp(F, h, o, i - F.n); return [x + h + 1, y + h + 1]; }), TV], [(o) => ecken.map((i) => { const [x, y] = gp(F, h, o, i - F.n); return [x + h, y]; }), TV]];
  // Heftaufgabe mit Kontrollwert: Breite oder Höhe vom fertigen Schrägbild in Kästchen. vorweg: Rechenzeilen bis zur Ausdehnung der Grundfläche.
  const heft = (niveau, F, h, was, zeilen = [], vorweg = []) => { const P = PR(F, h), wert = was === 'breite' ? heftBreite(F, h) : heftHoehe(F, h), us = F.ecken.map((p) => p[was === 'breite' ? 0 : 1]), ext = Math.max(...us) - Math.min(...us), vorne = 2 * ext, N = (x) => String(x).replace('.', ',');
    return zahl(Z('Zeichne das Schrägbild von dem Prisma in dein Heft.', ...zeilen, REGEL2, REGEL, `Gib an, wie viele Kästchen dein Schrägbild ${was === 'breite' ? 'breit' : 'hoch'} ist.`), wert, [[vorne, SV], [vorne + 2 * h, TV], [wert / 2, 'laenge-kaestchen']].filter(([x]) => Number.isInteger(x)), hHeft(niveau),
      { bild: K(P), nachweis: [SG(F, h, [0, 0], { frage: was, wert }), ...vorweg, `2 · ${N(ext)} = ${N(vorne)}`, `${N(vorne)} + ${h} = ${N(wert)}`] }); };
  sechs(S2, 'F', [
    () => { const F = gRe(), h = hk(); return kanteZeichnen8(Z('Im Schrägbild von dem Quader fehlt eine Kante nach hinten.', 'Zeichne die fehlende Kante.'), F, h, sichtbareTiefe(F), hZei('F'), { fehler: tvFehler(h) }); },
    () => { const F = gRd(), h = hk(); return kanteZeichnen8(Z('Das Prisma hat ein Dreieck als Grundfläche.', 'Hinten fehlt eine Kante.', 'Zeichne die fehlende Kante.'), F, h, hintenSichtbar(F), H('F', 'Die Fläche hinten sieht genauso aus wie die Fläche vorn.', 'Jede Kante vorn hat hinten eine gleich lange Kante.', 'Verbinde die zwei Ecken hinten, zwischen denen noch keine Linie ist.')); },
    () => { const F = gRe(), h = hk(), e = F.n + 2; return eckenTippen8(Z('Im Schrägbild von dem Quader fehlt hinten eine Ecke.', 'Tippe die fehlende Ecke an.'), F, h, [e], ohneEcken(F, [e]), hZei('F'), { fehler: eckFehler(F, h, [e]) }); },
    () => { const F = gRe(), h = hk(), k = wahl([[1, 2], [2, 3]]); return kanteZeichnen8(Z('Im Schrägbild von dem Quader fehlt vorn eine Kante.', 'Zeichne die fehlende Kante.'), F, h, k, H('F', 'Die Fläche vorn ist ein Rechteck.', 'Ein Rechteck hat 4 Seiten.', 'Suche vorn die zwei Ecken, zwischen denen noch keine Linie ist.')); },
    () => { const F = gRd(), h = hk(), { o, gitter } = schraegGitter8(F, h, { nur: vorneKanten(F) });
      return zahl(Z('Vorn ist die Grundfläche von einem Prisma gezeichnet.', `Die Körperhöhe ist ${h} cm.`, REGEL, 'Gib an, über wie viele Kästchendiagonalen jede Kante nach hinten läuft.'), h, [[2 * h, TV]], hTief('F'), { bild: B.gitter(gitter), nachweis: [SG(F, h, o, { frage: 'tiefe', wert: h })] }); },
    () => { const F = gRdFlach(), h = hk(), e = F.n + 1; return eckenTippen8(Z('Das Prisma hat ein Dreieck als Grundfläche.', 'Hinten fehlt eine Ecke.', 'Tippe die fehlende Ecke an.'), F, h, [e], ohneEcken(F, [e]), hZei('F'), { fehler: eckFehler(F, h, [e]) }); },
  ]);
  sechs(S2, 'G', [
    () => heft('G', FORM.rechteck(zz(3, 6), zz(2, 4)), zz(2, 4), 'breite'),
    () => heft('G', wahl([FORM.rdreieck(4, 3, 5), FORM.rdreieck(3, 4, 5)]), zz(2, 4), 'hoehe'),
    () => { const F = gGl(), h = hk(), k = wahl(alleKanten(F).filter((x) => istVerdeckt(F, x))); return kanteZeichnen8(Z('Im Schrägbild fehlt eine verdeckte Kante.', 'Zeichne die fehlende Kante.'), F, h, k, H('G', 'Verdeckte Kanten liegen hinten oder unten.', 'Jede Ecke vorn ist mit der Ecke dahinter verbunden.', 'Suche zwei Ecken, zwischen denen eine Linie fehlt.'), { fehler: tvFehler(h) }); },
    () => { const F = gRe(), h = hk(), e = [F.n + 1, F.n + 2]; return eckenTippen8(Z('Im Schrägbild von dem Quader fehlen hinten zwei Ecken.', 'Tippe die zwei fehlenden Ecken an.'), F, h, e, ohneEcken(F, e), hZei('G'), { fehler: eckFehler(F, h, e) }); },
    () => { const F = gRd(), h = hk(), k = sichtbareTiefe(F); return kanteZeichnen8(Z(`Im Schrägbild fehlt die Kante ${kName(k)}.`, 'Zeichne diese Kante.'), F, h, k, hZei('G'), { namen: true, fehler: tvFehler(h) }); },
    () => { const F = gRdFlach(), h = hk(); return eckenTippen8(Z('Vorn ist die Grundfläche von einem Prisma gezeichnet.', `Die Körperhöhe ist ${h} cm.`, REGEL, 'Tippe die drei hinteren Ecken an.'), F, h, hinten(F), vorneKanten(F), hZei('G'), { fehler: eckFehler(F, h, hinten(F)) }); },
  ]);
  sechs(S2, 'M', [
    () => heft('M', trapezGl(zz(2, 4), [3, 4, 5]), zz(2, 5), 'breite', ['Die Grundfläche ist ein symmetrisches Trapez.']),
    () => { const a = zz(4, 6); return heft('M', FORM.parallelogramm(a, 4, 3, 5), zz(2, 5), 'breite', ['Die Grundfläche ist ein Parallelogramm.', 'Die obere Seite ist um 3 cm nach rechts verschoben.'], [`${a} + 3 = ${a + 3}`]); },
    () => { const F = gTr(), h = 2; return eckenTippen8(Z('Vorn ist die Grundfläche von einem Prisma gezeichnet: ein Trapez.', `Die Körperhöhe ist ${h} cm. ${REGEL}`, 'Tippe die vier hinteren Ecken an.'), F, h, hinten(F), vorneKanten(F), hZei('M'), { fehler: eckFehler(F, h, hinten(F)) }); },
    () => { const F = gPa(), h = hk(), k = wahl(alleKanten(F).filter((x) => istVerdeckt(F, x))); return kanteZeichnen8(Z('Die Grundfläche von dem Prisma ist ein Parallelogramm.', 'Im Schrägbild fehlt eine verdeckte Kante.', 'Zeichne die fehlende Kante.'), F, h, k, H('M', 'Jede Ecke vorn ist mit der Ecke dahinter verbunden. Hinten sieht die Fläche aus wie vorn.', 'Suche zwei Ecken, zwischen denen eine Linie fehlt.'), { fehler: tvFehler(h) }); },
    () => { const F = wahl([gGl(), gSp()]), h = hk(); return eckenTippen8(Z('Vorn ist ein Dreieck gezeichnet. Es ist die Grundfläche von einem Prisma.', `Die Körperhöhe ist ${h} cm. ${REGEL}`, 'Tippe die hinteren Ecken an.'), F, h, hinten(F), vorneKanten(F), hZei('M'), { fehler: eckFehler(F, h, hinten(F)) }); },
    () => { const F = gTr(), h = 2, k = wahl(tiefen(F)); return kanteZeichnen8(Z(`Im Schrägbild von dem Prisma fehlt die Tiefenkante ${kName(k)}.`, 'Zeichne diese Kante.'), F, h, k, hZei('M'), { namen: true, fehler: tvFehler(h) }); },
  ]);
  sechs(S2, 'E', [
    () => { const [a, b, c] = wahl(TRIPEL_HALB.slice(0, 3)); return heft('E', FORM.rdreieck(a, b, c), zz(2, 4), 'breite', ['Die Grundfläche ist ein rechtwinkliges Dreieck.']); },
    () => { const F = trapezGl(zz(2, 3), [3, 4, 5]), h = zz(2, 4), P = PR(F, h), v = anzahlVerdeckt(F);
      return zahl(Z('Zeichne das Schrägbild von dem Prisma in dein Heft.', REGEL2, REGEL, 'Gib an, wie viele Kanten du gestrichelt hast.'), v, [[12 - v, VN], [0, VD], [4, VN]], hHeft('E'), { bild: K(P), nachweis: [SG(F, h, [0, 0], { frage: 'verdeckt', wert: v })] }); },
    () => { const F = gPa(), h = 2; return eckenTippen8(Z('Hinten ist die Grundfläche von einem Prisma gezeichnet.', `Die Körperhöhe ist ${h} cm. ${REGEL}`, 'Tippe die vier vorderen Ecken an.'), F, h, vorn(F), hintenKanten(F), H('E', 'Gehe von jeder Ecke hinten die Körperhöhe über die Kästchendiagonalen nach vorn.', 'Nach vorn heißt: nach links unten.')); },
    () => { const F = gTr(), h = 2, k = wahl(tiefen(F).filter((x) => istVerdeckt(F, x))); return kanteZeichnen8(Z('Im Schrägbild von dem Prisma fehlt eine Kante.', 'Zeichne die fehlende Kante.'), F, h, k, H('E', 'Zähle die Kanten an jeder Ecke: Es müssen immer drei sein.', 'An einer Ecke vorn und an der Ecke dahinter fehlt je eine Kante.'), { fehler: tvFehler(h) }); },
    () => { const a = zz(3, 6), b = zz(2, 4), h = zz(2, 5), F = FORM.rechteck(a, b), w = heftBreite(F, h);
      return laenge(Z(`Ein Schrägbild soll genau ${w} Kästchen breit werden. Die Körperhöhe ist ${h} cm.`, `${REGEL2} ${REGEL}`, 'Vorn steht ein Rechteck.', 'Berechne, wie breit das Rechteck in Wirklichkeit sein muss.'), a * 10, 'cm', [[(w - h) * 10, 'laenge-kaestchen'], [(w - 2 * h) * 5, TV]].filter(([x]) => x > 0), H('E', 'Ziehe von der ganzen Breite die Kästchendiagonalen nach hinten ab.', 'Der Rest ist die vordere Fläche: 2 Kästchen sind 1 cm.'),
        { einheiten: EW('cm'), nachweis: [SG(F, h, [0, 0], { frage: 'breite', wert: w }), `${w} − ${h} = ${2 * a}`, `${2 * a} : 2 = ${a}`, `${a} · 1 cm = ${a} cm`] }); },
    () => { const F = wahl([gRdFlach(), gGl()]), h = hk(), e = [1, F.n + 2]; return eckenTippen8(Z('Im Schrägbild von dem Prisma fehlen zwei Ecken: eine vorn und eine hinten.', 'Tippe die zwei fehlenden Ecken an.'), F, h, e, ohneEcken(F, e), H('E', 'Die Fläche hinten ist die Fläche vorn, verschoben um die Körperhöhe.', 'Lies die Verschiebung an einer Kante nach hinten ab, die schon gezeichnet ist.')); },
  ]);
}
