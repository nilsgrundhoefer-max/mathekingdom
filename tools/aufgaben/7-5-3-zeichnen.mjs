// Aufgaben zu 7.5.3 „Vierecke zeichnen“ (Lernziele Z1 und Z2) nach ADR 0015 und ADR 0063.
// Grilling mit Nils (2026-11-30): kein neues Format. Planfigur lesen, Schritte ordnen, fehlende Ecke am Karogitter antippen,
// dazu Heftaufgaben mit Kontrollwert (je zwei von sechs auf G, M und E, Toleranz 2 mm oder 2°). Maßstäblich nur auf M und E.
// Z1: aus Seiten und Winkeln nach einer Planfigur. Z2: aus Diagonalen, Größen messen. Auf F und G sind die Diagonalen am Gitter vorgegeben.
import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, suche, plus, dir, WERT, NAME, H, zahl, auswahl, opt, luecken, lk, Z, ordnen, R, kind, GT, PT, LN, gitterPunkte, drehe,
  EIN, IM, GITTER, vBild, planfigur, innen, laenge, parallelogramm, rechteck, quadrat, raute, trapez, drachenSeiten, ausDiagonalen, MARKEN, VF, urteil, aussagen, eckeGitter, gitterViereck, komma } from './7-5-vierecke.mjs';

const Z1 = '7.5.3-Z1', Z2 = '7.5.3-Z2';
const WINKEL = { α: 'A', β: 'B', γ: 'C', δ: 'D' };
const cm = (x) => `${komma(x)} cm`;
// Viereck aus den Angaben einer Heftaufgabe (wie der Prüfer, aber mit den Bausteinen der Erzeuger).
function baue(typ, g) {
  if (g.e != null && (g.f != null || g.ε != null)) return ausDiagonalen(g.e, g.f ?? g.e, g.ε ?? 90, 0, g.x ?? g.e / 2);
  switch (typ) {
    case 'Quadrat': return quadrat(g.a);
    case 'Rechteck': return rechteck(g.a, g.b);
    case 'Raute': return raute(g.a, g.α);
    case 'Parallelogramm': return parallelogramm(g.a, g.b, g.α);
    case 'Drachenviereck': return drachenSeiten(g.a, g.b, g.α);
    case 'gleichschenkliges Trapez': return trapez(g.a, g.b * Math.sin((g.α * Math.PI) / 180), g.α, g.α);
    case 'Trapez': return trapez(g.a, g.d * Math.sin((g.α * Math.PI) / 180), g.α, g.β);
    default: return { A: [0, 0], B: [g.a, 0], C: plus([g.a, 0], dir(180 - g.β), g.b), D: plus([0, 0], dir(g.α), g.d) };
  }
}
// Heftaufgabe: Das Viereck wird im Heft gezeichnet, eine Größe wird gemessen. `satz` beschreibt die Angaben, `miss` die gesuchte Größe.
function heft(n, typ, g, gesucht, saetze, missText, hilfen, zeige = {}) {
  const miss = missText ?? MISS[gesucht];
  const V = baue(typ, g), istWinkel = gesucht in WINKEL, roh = istWinkel ? innen(V, WINKEL[gesucht]) : laenge(V, gesucht) * 10, wert = Math.round(roh);
  if (Math.abs(roh - wert) > 0.4) return null; // der Kontrollwert liegt nicht knapp zwischen zwei Millimetern
  const einfach = ['F', 'G'].includes(n), text = einfach ? Z(...saetze, miss, istWinkel ? null : 'Gib sie in mm an.') : `${saetze.join(' ')} ${miss}${istWinkel ? '' : ' Gib sie in mm an.'}`;
  return zahl(text, wert, [], hilfen, { einheit: istWinkel ? '°' : 'mm', toleranz: 2, bild: planfigur(V, zeige), nachweis: [{ art: 'heftviereck', typ, gegeben: g, gesucht }] });
}
const MISS = { a: 'Miss die Länge der Seite a.', b: 'Miss die Länge der Seite b.', c: 'Miss die Länge der Seite c.', d: 'Miss die Länge der Seite d.', e: 'Miss die Länge e der Diagonale AC.', f: 'Miss die Länge f der Diagonale BD.', α: 'Miss den Winkel α.', β: 'Miss den Winkel β.', γ: 'Miss den Winkel γ.', δ: 'Miss den Winkel δ.' };
const hHeft = (n, erster) => H(n, 'Zeichne zuerst eine Planfigur. Markiere darin, was gegeben ist.', erster, 'Zeichne mit spitzem Bleistift und miss genau.');
const SCHRITTE = {
  rechteck: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Seite a.', 'Zeichne in A und in B je eine Senkrechte zu a.', 'Miss auf beiden Senkrechten die Länge von b ab.', 'Verbinde die Punkte C und D.'],
  parallelogramm: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Seite a.', 'Trage in A den Winkel α an.', 'Miss auf dem neuen Schenkel die Länge von d ab. So findest du D.', 'Zeichne die Parallele zu a durch D und die Parallele zu d durch B. Sie schneiden sich in C.'],
  trapez: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Seite a.', 'Trage in A den Winkel α und in B den Winkel β an.', 'Miss auf dem Schenkel bei A die Länge von d ab. So findest du D.', 'Zeichne die Parallele zu a durch D. Sie schneidet den Schenkel bei B in C.'],
  raute: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Diagonale AC.', 'Markiere die Mitte M von AC.', 'Zeichne durch M die Senkrechte zu AC.', 'Miss von M aus nach beiden Seiten die halbe Länge von BD ab.', 'Verbinde die Punkte A, B, C und D.'],
  rechteckDiagonalen: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Diagonale AC und markiere ihre Mitte M.', 'Trage in M den Winkel zwischen den Diagonalen an.', 'Zeichne die Diagonale BD durch M. Sie ist so lang wie AC und wird von M halbiert.', 'Verbinde die Punkte A, B, C und D.'],
  drachen: ['Zeichne eine Planfigur. Markiere, was gegeben ist.', 'Zeichne die Diagonale AC.', 'Markiere auf AC den Schnittpunkt M der Diagonalen.', 'Zeichne durch M die Senkrechte zu AC.', 'Miss von M aus nach beiden Seiten die halbe Länge von BD ab.', 'Verbinde die Punkte A, B, C und D.'],
};

function z1() {
  const hEcke = (n) => H(n, 'Gehe von einer Ecke zur nächsten. Zähle die Schritte nach rechts und nach oben.', 'Im Rechteck liegen sich gleich lange Seiten gegenüber.', 'Die fehlende Seite ist parallel zur Seite gegenüber.');
  sechs(Z1, 'F', [
    () => eckeGitter(Z('Drei Ecken eines Rechtecks sind gezeichnet.', 'Tippe die vierte Ecke an.'), 'rechteck', 'Rechteck', hEcke('F')),
    () => eckeGitter(Z('Drei Ecken eines Parallelogramms sind gezeichnet.', 'Tippe die vierte Ecke an.'), 'parallelogramm', 'Parallelogramm', hEcke('F')),
    () => eckeGitter(Z('Drei Ecken eines Quadrats sind gezeichnet.', 'Tippe die vierte Ecke an.'), wahl(['quadrat', 'quadratSchraeg']), 'Quadrat', hEcke('F')),
    () => { const a = zz(5, 7), b = zz(3, 4), V = rechteck(a, b);
      return zahl(Z('Die Planfigur zeigt ein Rechteck.', 'Du zeichnest es ins Heft.', 'Gib die Länge der Seite c an.'), a, [[b, 'winkel-gegenueber-benachbart'], [a + b, 'viereck-eigenschaft']], H('F', 'Eine Planfigur zeigt, was gegeben ist.', 'Im Rechteck sind gegenüberliegende Seiten gleich lang.', 'c liegt a gegenüber.'),
        { einheit: 'cm', bild: planfigur(V, { w: MARKEN.Rechteck.w, masse: { a: `a = ${a} cm`, b: `b = ${b} cm` } }), nachweis: [{ art: 'vmass', von: 'C', nach: 'D', wert: a }, VF('Rechteck')] }); },
    () => eckeGitter(Z('Drei Ecken einer Raute sind gezeichnet.', 'Alle vier Seiten sind gleich lang.', 'Tippe die vierte Ecke an.'), wahl(['raute', 'rauteSchief']), 'Raute', hEcke('F')),
    () => eckeGitter(Z('Drei Ecken eines Rechtecks sind gezeichnet.', 'Das Rechteck liegt schräg.', 'Tippe die vierte Ecke an.'), 'rechteckSchraeg', 'Rechteck', hEcke('F')),
  ]);
  sechs(Z1, 'G', [
    () => { const a = zz(5, 7), b = zz(3, 4), al = wahl([50, 60, 70]), V = parallelogramm(a, b, al);
      return auswahl(Z('Du zeichnest das Parallelogramm aus der Planfigur.', 'Kreuze an, womit du beginnst.'), [opt(`Ich zeichne die Seite a mit ${a} cm.`, true), opt('Ich zeichne zuerst die Diagonale AC.', false, 'seite-diagonale-verwechselt'), opt('Ich verbinde zuerst C und D.', false, 'konstruktion-reihenfolge')],
        H('G', 'Beginne mit einem Stück, dessen Länge du kennst.', 'Die Seite a ist gegeben. Du kannst sie sofort zeichnen.', 'C und D kennst du am Anfang noch nicht.'), { bild: planfigur(V, { w: { A: WERT(al) }, masse: { a: `a = ${a} cm`, d: `d = ${b} cm` } }), nachweis: [VF('Parallelogramm'), { art: 'vmass', von: 'A', nach: 'B', wert: a }] }); },
    () => ordnen(Z('Ein Rechteck wird aus den Seiten a und b gezeichnet.', 'Ordne die Schritte in der richtigen Reihenfolge.'), SCHRITTE.rechteck, H('G', 'Zuerst kommt immer die Planfigur.', 'Danach zeichnest du die erste Seite.', 'C und D findest du auf den Senkrechten.'), { bild: planfigur(rechteck(6, 4), { w: MARKEN.Rechteck.w, masse: { a: 'a', b: 'b' } }) }),
    () => { const a = zz(6, 8), b = zz(3, 5);
      return heft('G', 'Rechteck', { a, b }, 'e', ['Im Heft: Zeichne das Rechteck.', `Gegeben: a = ${cm(a)} und b = ${cm(b)}.`], 'Miss die Länge der Diagonale AC.', hHeft('G', 'Zeichne die Seite a. Zeichne dann in A und B Senkrechte.'), { w: MARKEN.Rechteck.w, masse: { a: `a = ${cm(a)}`, b: `b = ${cm(b)}` }, diag: ['e'] }); },
    () => ordnen(Z('Ein Parallelogramm wird aus a, d und α gezeichnet.', 'Ordne die Schritte in der richtigen Reihenfolge.'), SCHRITTE.parallelogramm, H('G', 'Zuerst kommt immer die Planfigur.', 'Der Winkel α liegt an der Ecke A.', 'Die Parallelen kommen zum Schluss.'), { bild: planfigur(parallelogramm(6, 3.5, 60), { w: { A: NAME('α') }, masse: { a: 'a', d: 'd' } }) }),
    () => { const a = zz(5, 7), b = zz(3, 4), al = 5 * zz(10, 14);
      return heft('G', 'Parallelogramm', { a, b, α: al }, 'e', ['Im Heft: Zeichne das Parallelogramm.', `Gegeben: a = ${cm(a)}, b = ${cm(b)} und α = ${al}°.`], 'Miss die Länge der Diagonale AC.', hHeft('G', 'Zeichne a. Trage in A den Winkel α an.'), { w: { A: WERT(al) }, masse: { a: `a = ${cm(a)}`, b: `b = ${cm(b)}` }, diag: ['e'], par: MARKEN.Parallelogramm.par }); },
    () => { const k = kind(), a = zz(5, 6), b = zz(3, 4), al = wahl([50, 60, 70]), V = parallelogramm(a, b, 180 - al);
      return auswahl(Z(`${k} zeichnet ein Parallelogramm.`, `Gegeben: a = ${a} cm, b = ${b} cm und α = ${al}°.`, 'Das Bild zeigt die Zeichnung.', 'Kreuze den Fehler an.'), [opt(`Der Winkel α ist falsch. Er ist ${180 - al}° statt ${al}° groß.`, true), opt('Die Seite a ist zu kurz.', false, 'viereck-eigenschaft'), opt('Die Seiten a und c sind nicht parallel.', false, 'viereck-eigenschaft')],
        H('G', 'Vergleiche jede Angabe mit dem Bild.', 'Am Geodreieck gibt es zwei Skalen. Leicht liest man den falschen Wert ab.', `180° − ${al}° = ${180 - al}°.`), { bild: vBild(V, { w: { A: WERT(180 - al) }, masse: { a: `a = ${a} cm`, b: `b = ${b} cm` } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), VF('Parallelogramm')] }); },
  ]);
  sechs(Z1, 'M', [
    () => { const v = gitterViereck(wahl(['parallelogramm', 'parallelogrammSchief', 'rauteSchief']), { b: 10, h: 9, namen: true }), [a, b, c, d] = v.e, P = (p) => `(${p[0]}|${p[1]})`;
      return luecken(`Die Punkte A${P(a)}, B${P(b)} und C${P(c)} sind Ecken eines Parallelogramms ABCD. Bestimme die Koordinaten von D.\nD({{x}}|{{y}})`, { x: lk(d[0], [[d[1], 'koord-vertauscht'], [a[0], 'viereck-eigenschaft']]), y: lk(d[1], [[d[0], 'koord-vertauscht'], [a[1], 'viereck-eigenschaft']]) },
        H('M', 'Von B nach C gehst du genauso wie von A nach D.', `Von B nach C: ${Math.abs(c[0] - b[0])} nach ${c[0] < b[0] ? 'links' : 'rechts'} und ${Math.abs(c[1] - b[1])} nach ${c[1] < b[1] ? 'unten' : 'oben'}.`),
        { bild: GITTER(GT(10, 9, { achsen: true, punkte: [PT('A', ...a), PT('B', ...b), PT('C', ...c)], linien: [LN(null, a, b, 'strecke'), LN(null, b, c, 'strecke')] })), nachweis: [{ art: 'vierteEcke', ecken: ['A', 'B', 'C'], x: d[0], y: d[1], luecken: ['x', 'y'] }] }); },
    () => { const [a, b] = wahl([[3, 5], [3, 6], [4, 6], [4, 7]]), al = 10 * zz(7, 10);
      return heft('M', 'Drachenviereck', { a, b, α: al }, 'e', [`Im Heft: Zeichne das Drachenviereck ABCD mit der Symmetrieachse AC, a = ${cm(a)}, b = ${cm(b)} und α = ${al}°.`], 'Miss die Länge e der Diagonale AC.', hHeft('M', 'Zeichne a und d mit dem Winkel α. Die Ecke C findest du mit zwei Kreisbögen um B und D.'), { w: { A: WERT(al) }, masse: { a: `a = ${cm(a)}`, b: `b = ${cm(b)}` }, diag: { e: { n: 'e' } } }); },
    () => { const [l, br, m] = wahl([[12, 8, 200], [10, 6, 200], [15, 10, 500], [20, 15, 500], [9, 6, 300]]);
      return luecken(`Ein rechteckiges Beet ist ${l} m lang und ${br} m breit. Es wird maßstäblich im Maßstab 1 : ${m} gezeichnet. Berechne die Seitenlängen in der Zeichnung.\nLänge: {{l}} cm\nBreite: {{b}} cm`, { l: lk((l * 100) / m, [[l, 'viereck-eigenschaft'], [(l * 10) / m, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x))), b: lk((br * 100) / m, [[br, 'viereck-eigenschaft']]) },
        H('M', 'Rechne zuerst in Zentimeter um. Teile dann durch die Maßstabszahl.', `${l} m sind ${l * 100} cm. Geteilt durch ${m} sind das ${(l * 100) / m} cm.`), { nachweis: [`${l} · 100 = ${l * 100}`, `${l * 100} : ${m} = ${(l * 100) / m}`, `${br} · 100 = ${br * 100}`, `${br * 100} : ${m} = ${(br * 100) / m}`, { zahl: 1, grund: `Maßstab 1 : ${m}` }] }); },
    () => ordnen('Ein Trapez ABCD mit parallelen Seiten a und c wird aus a, d, α und β gezeichnet. Ordne die Schritte in der richtigen Reihenfolge.', SCHRITTE.trapez, H('M', 'Nach der Planfigur beginnst du mit der Seite, an der beide Winkel liegen.', 'C liegt auf der Parallelen zu a durch D.'), { bild: planfigur(trapez(6, 3, 65, 55), { w: { A: NAME('α'), B: NAME('β') }, masse: { a: 'a', d: 'd' }, par: MARKEN.Trapez.par }) }),
    () => { const a = zz(5, 7), b = zz(3, 4), al = zz(52, 76);
      return heft('M', 'Parallelogramm', { a, b, α: al }, 'f', [`Im Heft: Zeichne das Parallelogramm ABCD mit a = ${cm(a)}, b = ${cm(b)} und α = ${al}°.`], 'Miss die Länge f der Diagonale BD.', hHeft('M', 'Zeichne a, trage α an und miss b ab. Die übrigen Seiten sind parallel zu den ersten beiden.'), { w: { A: WERT(al) }, masse: { a: `a = ${cm(a)}`, b: `b = ${cm(b)}` }, diag: { f: { n: 'f' } }, par: MARKEN.Parallelogramm.par }); },
    () => { const k = kind();
      return auswahl(`${k} soll ein Parallelogramm zeichnen und kennt nur die Längen der Seiten a und b. Beurteile, ob das Parallelogramm damit eindeutig festgelegt ist. Kreuze die richtige Aussage an.`,
        [opt('Es ist nicht eindeutig. Ohne einen Winkel kann das Parallelogramm flacher oder steiler werden.', true), opt('Es ist eindeutig, denn zwei Seiten genügen wie beim Rechteck.', false, 'viereck-eigenschaft'), opt('Es ist eindeutig, weil im Parallelogramm gegenüberliegende Seiten gleich lang und parallel sind.', false, 'viereck-eigenschaft'), opt('Es lässt sich gar nicht zeichnen, weil die Diagonalen fehlen.', false, 'seite-diagonale-verwechselt')],
        H('M', 'Stelle dir vier Stäbe vor, die an den Ecken beweglich verbunden sind.', 'Das Viereck lässt sich verschieben, ohne dass sich eine Seitenlänge ändert.'), { nachweis: [{ art: 'bestimmungsstuecke', typ: 'Parallelogramm', wert: 3 }] }); },
  ]);
  sechs(Z1, 'E', [
    () => { const [a, d, b] = [zz(6, 8), zz(4, 5), zz(3, 4)], al = 5 * zz(13, 16), be = 5 * zz(14, 18);
      return heft('E', 'Viereck', { a, α: al, d, β: be, b }, 'c', [`Im Heft: Zeichne das Viereck ABCD mit a = ${cm(a)}, α = ${al}°, d = ${cm(d)}, β = ${be}° und b = ${cm(b)}.`], 'Miss die Länge der Seite c.', H('E', 'Beginne mit a. Trage an beiden Enden die Winkel an und miss d und b ab.'), { w: { A: WERT(al), B: WERT(be) }, masse: { a: `a = ${cm(a)}`, b: `b = ${cm(b)}`, d: `d = ${cm(d)}` } }); },
    () => { const [typ, n] = wahl([['Raute', 2], ['Rechteck', 2], ['Parallelogramm', 3], ['Quadrat', 1], ['Drachenviereck', 3], ['Trapez', 4]]);
      return zahl(`Bestimme, wie viele Bestimmungsstücke (Seiten, Winkel oder Diagonalen) man mindestens braucht, um ${EIN[typ]} eindeutig zu zeichnen.`, n, [[n + 1, 'viereck-eigenschaft'], [n - 1, 'viereck-eigenschaft'], [4, 'viereck-eigenschaft'], [5, 'viereck-eigenschaft']].filter(([x]) => x > 0), H('E', 'Ein allgemeines Viereck braucht fünf Angaben. Jede besondere Eigenschaft spart Angaben.'), { nachweis: [{ art: 'bestimmungsstuecke', typ, wert: n }] }); },
    () => { const a = zz(6, 8), d = zz(3, 4), al = 5 * zz(12, 15), be = 5 * zz(10, 14);
      return heft('E', 'Trapez', { a, d, α: al, β: be }, wahl(['c', 'e']), [`Im Heft: Zeichne das Trapez ABCD (a parallel zu c) mit a = ${cm(a)}, d = ${cm(d)}, α = ${al}° und β = ${be}°.`], null, H('E', 'Die Seite c liegt auf der Parallelen zu a durch D.'), { w: { A: WERT(al), B: WERT(be) }, masse: { a: `a = ${cm(a)}`, d: `d = ${cm(d)}` }, par: MARKEN.Trapez.par }); },
    () => { const k = kind();
      return urteil(`${k} behauptet: „Ein gleichschenkliges Trapez ist durch die beiden parallelen Seiten a und c eindeutig festgelegt.“ Beurteile die Behauptung. Kreuze die richtige Antwort an.`, false, 'Stimmt. Die Schenkel sind gleich lang, deshalb ist nichts mehr frei.', 'Falsch. Der Abstand von a und c ist noch frei: Das Trapez kann flach oder hoch sein.', 'viereck-eigenschaft',
        H('E', 'Überlege, ob du zwei verschiedene Trapeze mit denselben Angaben zeichnen kannst.'), { mehr: [['Stimmt. Zwei Seiten genügen wie beim Rechteck.', 'viereck-eigenschaft'], ['Falsch. Ein Trapez lässt sich nur aus allen vier Seiten zeichnen.', 'viereck-eigenschaft']] }); },
    () => { const [a, b, m] = wahl([[40, 25, 500], [60, 45, 1000], [30, 20, 500], [80, 50, 1000], [24, 16, 400]]), al = 5 * zz(11, 15);
      return luecken(`Ein Grundstück hat die Form eines Parallelogramms mit a = ${a} m, b = ${b} m und α = ${al}°. Es wird maßstäblich im Maßstab 1 : ${m} gezeichnet. Der Winkel α bleibt dabei gleich groß. Bestimme die Seitenlängen in der Zeichnung.\na = {{a}} cm\nb = {{b}} cm`, { a: lk((a * 100) / m, [[a, 'viereck-eigenschaft']]), b: lk((b * 100) / m, [[b, 'viereck-eigenschaft']]) },
        H('E', 'Längen werden verkleinert, Winkel bleiben beim maßstäblichen Zeichnen gleich.'), { nachweis: [`${a} · 100 = ${a * 100}`, `${a * 100} : ${m} = ${(a * 100) / m}`, `${b} · 100 = ${b * 100}`, `${b * 100} : ${m} = ${(b * 100) / m}`, { zahl: 1, grund: `Maßstab 1 : ${m}` }, { zahl: al, grund: 'Winkel bleiben im Maßstab gleich' }] }); },
    () => eckeGitter('Die Punkte A, B und C sind Ecken eines Drachenvierecks ABCD mit der Symmetrieachse AC. Ergänze die Ecke D.', wahl(['drachen', 'drachenQuer', 'drachenSchraeg']), 'Drachenviereck', H('E', 'D ist das Spiegelbild von B an der Geraden AC.'), { fehlt: () => 3, genau: true, diag: true }),
  ]);
}

function z2() {
  const hDiag = (n) => H(n, 'Die Diagonale verbindet zwei Ecken, die sich gegenüberliegen.', 'In der Raute liegen B und D gleich weit von der Diagonale AC entfernt.', 'Zähle die Kästchen von der Diagonale bis zur Ecke gegenüber.');
  sechs(Z2, 'F', [
    () => eckeGitter(Z('Die Diagonale AC einer Raute ist gezeichnet.', 'Die Ecke B steht auch schon da.', 'Tippe die Ecke D an.'), 'raute', 'Raute', hDiag('F'), { fehlt: () => 3, diag: true }),
    () => { const v = gitterViereck(wahl(['rechteck', 'parallelogramm', 'raute']), { namen: true, passt: (e) => (e[0][0] + e[2][0]) % 2 === 0 && (e[0][1] + e[2][1]) % 2 === 0 }), m = [(v.e[0][0] + v.e[2][0]) / 2, (v.e[0][1] + v.e[2][1]) / 2];
      v.g.linien = [LN(null, v.e[0], v.e[2], 'strecke', 'hilfs')];
      return gitterPunkte(Z('Die Diagonale AC ist gezeichnet.', 'Die Diagonale BD fehlt noch.', 'Tippe den Punkt an, in dem sich beide Diagonalen schneiden.'), v.g, [m], [], H('F', 'Stelle dir die Strecke von B nach D vor.', 'Im Rechteck schneiden sich die Diagonalen genau in der Mitte.', 'Der Punkt liegt in der Mitte von AC.'), { nachweis: [{ art: 'mitte', von: 'A', nach: 'C' }, { art: 'mitte', von: 'B', nach: 'D' }] }); },
    () => eckeGitter(Z('Die Diagonale AC eines Drachenvierecks ist gezeichnet.', 'AC ist die Symmetrieachse.', 'Tippe die Ecke D an.'), wahl(['drachen', 'drachenQuer']), 'Drachenviereck', H('F', 'D ist das Spiegelbild von B.', 'Liegt B zwei Kästchen rechts von AC, dann liegt D zwei Kästchen links.', 'Zähle die Kästchen von B bis zur Diagonale.'), { fehlt: () => 3, genau: true, diag: true }),
    () => { const v = gitterViereck('raute', { namen: true, diag: true }), l = Math.abs(v.e[1][0] - v.e[3][0]);
      return zahl(Z('Die Diagonalen der Raute sind gezeichnet.', 'Zähle die Kästchen an der Diagonale BD.', 'Gib ihre Länge in Kästchen an.'), l, [[Math.abs(v.e[0][1] - v.e[2][1]), 'seite-diagonale-verwechselt'], [l / 2, 'viereck-eigenschaft']].filter(([x]) => Number.isInteger(x)), H('F', 'BD verbindet die Ecken B und D.', 'Eine waagerechte Strecke über 4 Kästchen ist 4 Kästchen lang.', 'Zähle von D bis B.'),
        { bild: GITTER(v.g), nachweis: [{ art: 'strecke', von: 'B', nach: 'D', wert: l }] }); },
    () => eckeGitter(Z('Die Diagonale eines Quadrats ist gezeichnet.', 'Drei Ecken stehen schon da.', 'Tippe die vierte Ecke an.'), 'quadratSchraeg', 'Quadrat', hDiag('F'), { diag: true }),
    () => eckeGitter(Z('Die Diagonale eines Rechtecks ist gezeichnet.', 'Drei Ecken stehen schon da.', 'Tippe die vierte Ecke an.'), wahl(['rechteck', 'rechteckSchraeg']), 'Rechteck', hDiag('F'), { diag: true }),
  ]);
  sechs(Z2, 'G', [
    () => ordnen(Z('Eine Raute wird aus ihren Diagonalen AC und BD gezeichnet.', 'Ordne die Schritte in der richtigen Reihenfolge.'), SCHRITTE.raute, H('G', 'Zuerst kommt immer die Planfigur.', 'In der Raute halbieren sich die Diagonalen. Sie sind senkrecht zueinander.', 'Die Seiten zeichnest du zum Schluss.'), { bild: planfigur(raute(4, 65), { diag: ['e', 'f'], M: true }) }),
    () => { const [e, f] = wahl([[8, 6], [8, 5], [7, 4], [6, 4], [9, 6]]);
      return heft('G', 'Raute', { e, f }, 'a', ['Im Heft: Zeichne die Raute aus ihren Diagonalen.', `Die Diagonale AC ist ${cm(e)} lang.`, `Die Diagonale BD ist ${cm(f)} lang.`], 'Miss die Länge einer Seite.', hHeft('G', 'Zeichne AC. Zeichne BD senkrecht durch die Mitte von AC.'), { diag: ['e', 'f'], M: true, masse: { e: cm(e), f: cm(f) } }); },
    () => { const [x, y, q] = wahl([[2, 2, 4], [3, 2, 3], [2, 3, 5], [2, 2, 5]]), V = ausDiagonalen(x + q, 2 * y, 90, wahl([0, 90]), x);
      return zahl(Z('Das Viereck ist ein Drachenviereck.', 'AC ist die Symmetrieachse.', `Die Strecke BM ist ${y} cm lang.`, 'Berechne die Länge der Diagonale BD.'), 2 * y, [[y, 'viereck-eigenschaft'], [x + q, 'seite-diagonale-verwechselt']], H('G', 'Die Symmetrieachse halbiert die andere Diagonale.', 'BM = 3 cm. Dann ist BD = 3 cm + 3 cm = 6 cm.', `Rechne ${y} cm + ${y} cm.`),
        { einheit: 'cm', bild: vBild(V, { diag: ['e', 'f'], M: true, extra: { masse: [['B', 'M', `${y} cm`]] } }), nachweis: [`${y} + ${y} = ${2 * y}`, { art: 'vmass', von: 'B', nach: 'D', wert: 2 * y }, VF('Drachenviereck')] }); },
    () => aussagen(Z('Du zeichnest ein Rechteck aus seinen Diagonalen.', 'Kreuze alles an, was für die Diagonalen gelten muss.'), 'Rechteck', ['dGleich', 'dHalb', 'dSenk'], H('G', 'Denke an ein langes, schmales Rechteck.', 'Im Rechteck sind die Diagonalen gleich lang.', 'Senkrecht sind sie nur im Quadrat.')),
    () => { const e = wahl([8, 9, 10]), eps = 10 * zz(5, 7);
      return heft('G', 'Rechteck', { e, ε: eps }, 'b', ['Im Heft: Zeichne ein Rechteck aus seinen Diagonalen.', `Beide Diagonalen sind ${cm(e)} lang.`, 'Sie halbieren sich.', `Sie schneiden sich unter einem Winkel von ${eps}°.`], 'Miss die Länge der längeren Seite.', hHeft('G', 'Zeichne eine Diagonale und markiere ihre Mitte. Trage dort den Winkel an.'), { diag: ['e', 'f'], M: true, masse: { e: cm(e) }, extra: { winkel: [['M', 'C', 'D', { wert: eps, farbe: 1 }]] } }); },
    () => { const k = kind(), V = ausDiagonalen(6, 4, 90, 0, 2);
      return auswahl(Z(`${k} zeichnet eine Raute aus den Diagonalen.`, 'AC soll 6 cm lang sein und BD 4 cm.', 'Das Bild zeigt die Zeichnung.', 'Kreuze den Fehler an.'), [opt('Die Diagonale BD geht nicht durch die Mitte von AC.', true), opt('Die Diagonalen sind nicht senkrecht zueinander.', false, 'viereck-eigenschaft'), opt('Die Diagonale AC ist zu kurz.', false, 'seite-diagonale-verwechselt')],
        H('G', 'In der Raute halbieren sich die Diagonalen.', 'Die Mitte von 6 cm liegt bei 3 cm.', 'Vergleiche die Strecken AM und MC.'), { bild: vBild(V, { diag: ['e', 'f'], M: true, extra: { masse: [['A', 'M', '2 cm'], ['M', 'C', '4 cm'], ['B', 'M', '2 cm'], ['M', 'D', '2 cm']] } }), nachweis: ['2 + 4 = 6', '2 + 2 = 4', VF('Drachenviereck')] }); },
  ]);
  sechs(Z2, 'M', [
    () => { const art = wahl(['drachen', 'rechteckDiagonalen']);
      return ordnen(art === 'drachen' ? 'Ein Drachenviereck mit der Symmetrieachse AC wird aus den Diagonalen AC und BD gezeichnet. Ordne die Schritte in der richtigen Reihenfolge.' : 'Ein Rechteck wird aus der Diagonale AC und dem Winkel zwischen den Diagonalen gezeichnet. Ordne die Schritte in der richtigen Reihenfolge.', SCHRITTE[art],
        H('M', 'Nach der Planfigur beginnst du mit einer Diagonale.', 'Die zweite Diagonale geht durch den Schnittpunkt M.'), { bild: planfigur(art === 'drachen' ? ausDiagonalen(7, 4, 90, 90, 2.5) : ausDiagonalen(7, 7, 60), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true }) }); },
    () => { const [e, f] = wahl([[8, 5], [7, 5], [9, 5], [8, 4], [7, 4]]);
      return heft('M', 'Raute', { e, f }, 'α', [`Im Heft: Zeichne die Raute ABCD aus ihren Diagonalen. Die Diagonale AC hat die Länge e = ${cm(e)}, die Diagonale BD die Länge f = ${cm(f)}.`], 'Miss den Winkel α.', hHeft('M', 'Die Diagonalen der Raute halbieren sich und stehen senkrecht aufeinander.'), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, masse: { e: `e = ${cm(e)}`, f: `f = ${cm(f)}` }, w: { A: NAME('α') } }); },
    () => { const e = zz(7, 9), f = zz(4, 6), eps = 5 * zz(11, 15);
      return heft('M', 'Parallelogramm', { e, f, ε: eps }, 'a', [`Im Heft: Zeichne das Parallelogramm ABCD aus seinen Diagonalen. Die Diagonale AC hat die Länge e = ${cm(e)}, die Diagonale BD die Länge f = ${cm(f)}. Sie halbieren sich und schneiden sich unter dem Winkel ε = ${eps}°.`], 'Miss die Länge der Seite a.', hHeft('M', 'Zeichne AC mit der Mitte M. Trage in M den Winkel ε an und zeichne BD so, dass M auch BD halbiert.'), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, masse: { e: `e = ${cm(e)}`, f: `f = ${cm(f)}` }, extra: { winkel: [['M', 'C', 'D', { wert: eps, farbe: 1 }]] } }); },
    () => { const [A, C] = suche(() => { const a = [zz(1, 3), zz(3, 5)]; return [a, [a[0] + 2 * zz(2, 3), a[1]]]; }, () => true), m = [(A[0] + C[0]) / 2, A[1]], h = zz(1, 2), Bp = [m[0], m[1] - h], D = [m[0], m[1] + h], P = (p) => `(${p[0]}|${p[1]})`;
      return luecken(`Die Raute ABCD hat die Diagonale AC mit A${P(A)} und C${P(C)}. Die Ecke B liegt bei B${P(Bp)}. Bestimme die Koordinaten von D.\nD({{x}}|{{y}})`, { x: lk(D[0], [[D[1], 'koord-vertauscht'], [C[0], 'viereck-eigenschaft']]), y: lk(D[1], [[D[0], 'koord-vertauscht'], [Bp[1], 'viereck-eigenschaft']]) },
        H('M', 'B und D liegen spiegelbildlich zur Diagonale AC.', `Die Mitte von AC ist M${P(m)}.`), { bild: GITTER(GT(10, 8, { achsen: true, punkte: [PT('A', ...A), PT('B', ...Bp), PT('C', ...C)], linien: [LN(null, A, C, 'strecke', 'hilfs'), LN(null, A, Bp, 'strecke'), LN(null, Bp, C, 'strecke')] })), nachweis: [{ art: 'vierteEcke', ecken: ['A', 'B', 'C'], x: D[0], y: D[1], luecken: ['x', 'y'] }] }); },
    () => { const [e, f, x] = wahl([[7, 4, 2], [8, 5, 3], [9, 6, 3], [8, 6, 2]]);
      return heft('M', 'Drachenviereck', { e, f, x }, wahl(['a', 'b']), [`Im Heft: Zeichne das Drachenviereck ABCD mit der Symmetrieachse AC. Die Diagonale AC hat die Länge e = ${cm(e)}, die Diagonale BD die Länge f = ${cm(f)}. Die Diagonalen schneiden sich im Abstand ${cm(x)} von A.`], null, hHeft('M', 'Zeichne AC, markiere M und zeichne BD senkrecht durch M. M halbiert BD.'), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, masse: { e: `e = ${cm(e)}`, f: `f = ${cm(f)}` } }); },
    () => { const k = kind(), q = wahl([true, false]);
      return urteil(`${k} sagt: „${q ? 'Ein Quadrat' : 'Ein Rechteck'} ist durch die Länge e seiner Diagonalen eindeutig festgelegt.“ Beurteile die Aussage. Kreuze die richtige Antwort an.`, q, q ? 'Stimmt. Im Quadrat sind die Diagonalen gleich lang, halbieren sich und sind senkrecht zueinander.' : 'Stimmt. Im Rechteck sind beide Diagonalen gleich lang und halbieren sich.',
        q ? 'Falsch. Der Winkel zwischen den Diagonalen kann verschieden groß sein.' : 'Falsch. Der Winkel zwischen den Diagonalen kann verschieden groß sein. So entstehen schmale und breite Rechtecke.', 'viereck-eigenschaft',
        H('M', 'Überlege, ob der Winkel zwischen den Diagonalen feststeht.', 'Zwei gleich lange Stäbe, die sich in der Mitte kreuzen, lassen sich wie eine Schere öffnen.'), { mehr: [['Falsch. Zusätzlich braucht man immer alle vier Seiten.', 'seite-diagonale-verwechselt']] }); },
  ]);
  sechs(Z2, 'E', [
    () => { const [e, f, x] = wahl([[8, 5, 3], [9, 6, 3], [7, 5, 2], [9, 5, 4], [8, 6, 3]]);
      return heft('E', 'Drachenviereck', { e, f, x }, wahl(['α', 'β']), [`Im Heft: Zeichne das Drachenviereck ABCD mit der Symmetrieachse AC. Die Diagonale AC hat die Länge e = ${cm(e)}, die Diagonale BD die Länge f = ${cm(f)}. Der Schnittpunkt M der Diagonalen ist ${cm(x)} von A entfernt.`], null, H('E', 'Die Symmetrieachse AC steht senkrecht auf BD und halbiert BD.'), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, masse: { e: `e = ${cm(e)}`, f: `f = ${cm(f)}` } }); },
    () => { const e = zz(7, 9), f = zz(4, 6), eps = zz(52, 78);
      return heft('E', 'Parallelogramm', { e, f, ε: eps }, 'α', [`Im Heft: Zeichne das Parallelogramm ABCD aus seinen Diagonalen. Die Diagonale AC hat die Länge e = ${cm(e)}, die Diagonale BD die Länge f = ${cm(f)}. Sie schneiden sich unter dem Winkel ε = ${eps}°.`], 'Miss den Winkel α.', H('E', 'Im Parallelogramm halbieren sich die Diagonalen.'), { diag: { e: { n: 'e' }, f: { n: 'f' } }, M: true, masse: { e: `e = ${cm(e)}`, f: `f = ${cm(f)}` }, extra: { winkel: [['M', 'C', 'D', { wert: eps, farbe: 1 }]] } }); },
    () => { const [typ, n, was] = wahl([['Parallelogramm', 3, 'e, f und der Winkel zwischen ihnen'], ['Raute', 2, 'e und f'], ['Rechteck', 2, 'e und der Winkel zwischen den Diagonalen'], ['Quadrat', 1, 'e'], ['Drachenviereck', 3, 'e, f und die Lage des Schnittpunkts']]);
      return zahl(`${typ === 'Raute' ? 'Eine Raute' : `Ein ${typ}`} soll nur aus Angaben zu den Diagonalen gezeichnet werden. Bestimme, wie viele Bestimmungsstücke dafür mindestens nötig sind.`, n, [[n + 1, 'viereck-eigenschaft'], [n - 1, 'viereck-eigenschaft'], [2, 'viereck-eigenschaft']].filter(([x]) => x > 0), H('E', `Überlege, was über die Diagonalen schon feststeht: Halbieren sie sich, sind sie gleich lang, sind sie senkrecht zueinander? Nötig sind hier: ${was}.`.split(' Nötig')[0]), { nachweis: [{ art: 'bestimmungsstuecke', typ, wert: n }] }); },
    () => auswahl('Die Diagonalen eines Vierecks halbieren sich und sind gleich lang. Begründe, dass das Viereck ein Rechteck ist. Kreuze die richtige Begründung an.',
      [opt('M ist von allen vier Ecken gleich weit entfernt. Die Ecken liegen auf einem Kreis um M, jede Diagonale ist ein Durchmesser. Nach dem Satz des Thales sind alle Winkel rechte Winkel.', true), opt('Gleich lange Diagonalen gibt es nur in Vierecken mit vier gleich langen Seiten.', false, 'seite-diagonale-verwechselt'), opt('Die Diagonalen stehen dann senkrecht aufeinander, also stehen auch die Seiten senkrecht aufeinander.', false, 'viereck-eigenschaft'), opt('Wenn sich die Diagonalen halbieren, ist es ein Parallelogramm, und jedes Parallelogramm hat vier rechte Winkel, weil gegenüberliegende Seiten parallel sind.', false, 'sonderfall-uebersehen')],
      H('E', 'Vergleiche die vier Strecken von M zu den Ecken. Denke an den Thaleskreis.'), { nachweis: [{ art: 'urteil', stimmt: true }] }),
    () => { const [d, A] = suche(() => [wahl([[4, 0], [2, 2], [4, 2], [2, 4], [0, 4], [3, 1], [1, 3]]), [zz(2, 4), zz(2, 4)]], ([v, a]) => a[0] + v[0] <= 8 && a[1] + v[1] <= 7), C = [A[0] + d[0], A[1] + d[1]], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], h = [-d[1] / 2, d[0] / 2], Bp = [m[0] - h[0], m[1] - h[1]], D = [m[0] + h[0], m[1] + h[1]];
      if (![Bp, D].every((p) => p[0] >= 0 && p[1] >= 0 && p[0] <= 10 && p[1] <= 9 && Number.isInteger(p[0]) && Number.isInteger(p[1]))) return null;
      return gitterPunkte('Die Strecke AC ist eine Diagonale eines Quadrats. Ergänze die beiden fehlenden Ecken B und D.', GT(10, 9, { punkte: [PT('A', ...A), PT('C', ...C)], linien: [LN(null, A, C, 'strecke', 'hilfs')] }), [Bp, D], [], H('E', 'Im Quadrat sind die Diagonalen gleich lang, halbieren sich und sind senkrecht zueinander.'), { nachweis: [{ art: 'viereckpunkte', a: A, c: C, typ: 'Quadrat' }] }); },
    () => { const k = kind();
      return urteil(`${k} behauptet: „Kenne ich die Längen e und f der beiden Diagonalen und den Winkel zwischen ihnen, dann ist jedes Viereck eindeutig festgelegt.“ Beurteile die Behauptung. Kreuze die richtige Antwort an.`, false, 'Stimmt. Drei Angaben genügen für jedes Viereck.', 'Falsch. Man muss auch wissen, wie der Schnittpunkt die beiden Diagonalen teilt. Nur im Parallelogramm halbieren sie sich.', 'viereck-eigenschaft',
        H('E', 'Verschiebe in Gedanken eine Diagonale entlang der anderen.'), { mehr: [['Stimmt. Die Diagonalen eines Vierecks halbieren sich immer. Mit dem Winkel liegen dann alle vier Ecken fest.', 'viereck-eigenschaft'], ['Falsch. Aus Diagonalen lässt sich nie ein Viereck zeichnen.', 'seite-diagonale-verwechselt']] }); },
  ]);
}
export function viereckeZeichnen() { z1(); z2(); }
