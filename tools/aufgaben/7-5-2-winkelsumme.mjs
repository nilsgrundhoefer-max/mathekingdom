// Aufgaben zu 7.5.2 „Winkelsumme im Viereck“ (Lernziele W1 und W2) nach ADR 0015 und ADR 0063.
// Grilling mit Nils (2026-11-30): Das Bild ist maßstabsgetreu. F rechnet mit drei Winkeln in Zehnern und einer Rechenlücke,
// G mit beliebigen Winkeln und im Rechteck, M in besonderen Vierecken und begründet über die Diagonale,
// E mit Winkeln als Termen (Gleichung wie in Kapitel 4), Fehlersuche und dem eingedrückten Viereck.
import { sechs, gleichung } from '../werkzeug.mjs';
import { zz, wahl, suche, mische, plus, vek, WERT, GESUCHT, NAME, H, grad, auswahl, opt, luecken, lk, Z, sach, teil, teilWahl, FIG, R, winkelFuer, drehFuer, kind,
  ECKEN, WN, vBild, ausWinkeln, eingedrueckt, form, parallelogramm, raute, rechteck, trapez, drachen, MARKEN, VF, urteil, IM } from './7-5-vierecke.mjs';

const W1 = '7.5.2-W1', W2 = '7.5.2-W2';
const SUMME = 'Die vier Winkel im Viereck sind zusammen 360°.';
const fl4 = (x, y, z) => [[180 - (360 - x - y - z), 'viereck-winkelsumme'], [360 - x - y, 'viereck-winkelsumme'], [x + y + z - 180, 'viereck-winkelsumme']];
const hSumme = (n, x, y, z) => H(n, 'Im Viereck sind die vier Winkel zusammen 360°.', 'α = 80°, β = 100° und γ = 70°. Dann ist δ = 360° − 80° − 100° − 70° = 110°.', `Rechne 360° − ${x}° − ${y}° − ${z}°.`);
// Vier Winkel mit Summe 360°, alle verschieden, keiner zu spitz oder zu stumpf.
const vierWinkel = (n, { min = 60, max = 125, recht = 0 } = {}) => suche(() => { const x = [recht > 0 ? 90 : winkelFuer(n, min, max), recht > 1 ? 90 : winkelFuer(n, min, max), winkelFuer(n, min, max)]; const w = mische([...x, 360 - x[0] - x[1] - x[2]]); return w; },
  (w) => w.every((x) => x >= min - 10 && x <= max + 15) && new Set(w.filter((x) => x !== 90)).size === w.filter((x) => x !== 90).length && w.filter((x) => x === 90).length === recht && Boolean(ausWinkeln(w)));
// Ein Viereck mit den Winkeln w (bei A bis D); gesucht ist der Winkel an der Ecke `ecke`.
function fehlt(n, w, ecke, text, o = {}) {
  const i = ECKEN.indexOf(ecke), V = ausWinkeln(w, o.dreh ?? drehFuer(n));
  if (!V) return null;
  const zeige = Object.fromEntries(ECKEN.map((p, k) => [p, k === i ? GESUCHT(WN[p], w[k]) : WERT(w[k])]));
  const [x, y, z] = [0, 1, 2, 3].filter((k) => k !== i).map((k) => w[k]);
  return grad(text(WN[ecke]), w[i], fl4(x, y, z), o.hilfen ?? hSumme(n, x, y, z), { bild: vBild(V, { w: zeige, titel: o.titel }), nachweis: [R(`360° − ${x}° − ${y}° − ${z}° = ${w[i]}°`), FIG(WN[ecke])] });
}

// ---------- W1: fehlende Winkel berechnen ----------
function w1() {
  sechs(W1, 'F', [
    () => fehlt('F', vierWinkel('F'), 'D', (x) => Z(SUMME, `Berechne ${x}.`)),
    () => fehlt('F', vierWinkel('F'), 'A', (x) => Z(SUMME, `Berechne ${x}.`)),
    () => fehlt('F', vierWinkel('F', { recht: 1 }), wahl(['B', 'C']), (x) => Z('Das Viereck hat einen rechten Winkel.', SUMME, `Berechne ${x}.`)),
    () => fehlt('F', vierWinkel('F'), 'C', (x) => Z(SUMME, `Berechne ${x}.`)),
    () => { const w = vierWinkel('F'), V = ausWinkeln(w, 0), s = w[0] + w[1] + w[2];
      return luecken(Z('Rechne in zwei Schritten.', 'Zähle zuerst α, β und γ zusammen.', 'Berechne dann δ.', 'α + β + γ = {{s}}°', 'δ = {{d}}°'), { s: lk(s, [[360 - s, 'viereck-winkelsumme']]), d: lk(w[3], [[s, 'viereck-winkelsumme'], [s - 180, 'viereck-winkelsumme']]) }, hSumme('F', w[0], w[1], w[2]),
        { bild: vBild(V, { w: { A: WERT(w[0]), B: WERT(w[1]), C: WERT(w[2]), D: GESUCHT('δ', w[3]) } }), nachweis: [R(`${w[0]}° + ${w[1]}° + ${w[2]}° = ${s}°`), R(`360° − ${s}° = ${w[3]}°`), FIG('δ', { luecke: 'd' })] }); },
    () => { const b = 10 * zz(5, 8), w = [90, b, 180 - b, 90];
      return fehlt('F', w, 'C', (x) => Z('Ein Grundstück hat vier Ecken.', 'Zwei Winkel sind rechte Winkel.', `Ein Winkel ist ${b}° groß.`, `Berechne den Winkel ${x}.`), { dreh: 0, titel: 'Grundstück' }); },
  ]);
  sechs(W1, 'G', [
    () => fehlt('G', vierWinkel('G'), wahl(ECKEN), (x) => Z(SUMME, `Berechne ${x}.`)),
    () => { const b = 5 * zz(11, 15), w = wahl([[90, b, 180 - b, 90], [90, 90, b, 180 - b]]); return fehlt('G', w, w[2] === b ? 'D' : 'C', () => Z('Das Viereck hat zwei rechte Winkel.', 'Berechne den fehlenden Winkel.')); },
    () => { const w = vierWinkel('G', { min: 55, max: 130 });
      return fehlt('G', w, 'D', () => Z(`Im Viereck ABCD ist α = ${w[0]}°, β = ${w[1]}° und γ = ${w[2]}°.`, 'Berechne δ.')); },
    () => { const t = 5 * zz(5, 8), a = 5.5, V = rechteck(a, a * Math.tan((t * Math.PI) / 180), drehFuer('G'));
      return grad(Z('Das Viereck ist ein Rechteck.', 'Die Diagonale AC teilt den rechten Winkel bei A.', `Ein Teil ist ${t}° groß.`, 'Berechne den anderen Teil ε.'), 90 - t, [[180 - t, 'winkelsumme'], [360 - t, 'viereck-winkelsumme'], [t, 'viereck-eigenschaft']],
        H('G', 'Ein rechter Winkel ist 90° groß. Die beiden Teile sind zusammen 90°.', 'Ein Teil ist 30° groß. Dann ist der andere 90° − 30° = 60° groß.', `Rechne 90° − ${t}°.`),
        { bild: vBild(V, { diag: ['e'], extra: { winkel: [['A', 'B', 'C', { wert: t, farbe: 0 }], ['A', 'C', 'D', { n: 'ε', wert: 90 - t, frage: true, farbe: 1 }]] } }), nachweis: [R(`90° − ${t}° = ${90 - t}°`), FIG('ε'), VF('Rechteck')] }); },
    () => { const a = wahl([70, 75, 80, 85, 95, 100, 105]), d = 360 - 3 * a, w = [a, a, a, d], V = ausWinkeln(w, drehFuer('G')); if (!V) return null;
      return grad(Z('Im Viereck sind 3 Winkel gleich groß.', `Jeder ist ${a}° groß.`, 'Berechne den vierten Winkel δ.'), d, [[360 - a, 'viereck-winkelsumme'], [180 - a, 'viereck-winkelsumme'], [360 - 2 * a, 'viereck-winkelsumme']],
        H('G', 'Rechne zuerst die drei gleichen Winkel zusammen.', 'Drei Winkel mit 100° sind zusammen 300°. Dann bleiben 360° − 300° = 60°.', `3 · ${a}° = ${3 * a}°.`),
        { bild: vBild(V, { w: { A: WERT(a, { gleich: 1 }), B: WERT(a, { gleich: 1 }), C: WERT(a, { gleich: 1 }), D: GESUCHT('δ', d) } }), nachweis: [`3 · ${a}° = ${3 * a}°`.replace(/°/g, ''), R(`360° − ${3 * a}° = ${d}°`), FIG('δ')] }); },
    () => { const k = kind(), w = vierWinkel('G'), d = wahl([-10, 10, 15, 20]), f = [w[0], w[1], w[2], w[3] + d], s = 360 + d;
      return auswahl(Z(`${k} hat die Winkel in einem Viereck gemessen.`, `α = ${f[0]}°, β = ${f[1]}°, γ = ${f[2]}° und δ = ${f[3]}°.`, 'Prüfe die Messung.', 'Kreuze die richtige Antwort an.'),
        [opt(`Nein. Zusammen sind das ${s}°. Im Viereck sind es immer 360°.`, true), opt('Ja. Jeder Winkel ist kleiner als 180°.', false, 'viereck-winkelsumme'), opt(`Nein. Zusammen müssen es 180° sein.`, false, 'viereck-winkelsumme')],
        H('G', 'Zähle die vier Winkel zusammen. Vergleiche mit 360°.', '80° + 90° + 100° + 100° = 370°. Das ist zu viel.', `${f[0]}° + ${f[1]}° + ${f[2]}° + ${f[3]}° = ${s}°.`), { nachweis: [R(`${f[0]}° + ${f[1]}° + ${f[2]}° + ${f[3]}° = ${s}°`), { art: 'urteil', stimmt: false }] }); },
  ]);
  sechs(W1, 'M', [
    () => fehlt('M', vierWinkel('M', { min: 55, max: 130 }), wahl(ECKEN), (x) => `${SUMME} Berechne ${x}.`),
    () => { const w = vierWinkel('M', { min: 60, max: 125 }), V = ausWinkeln(w, drehFuer('M')); if (!V) return null; const P = plus(V.B, vek(V.A, V.B), 0.4), aw = 180 - w[1];
      return grad(`Die Seite a ist über B hinaus verlängert. Der Außenwinkel bei B ist ${aw}° groß. Berechne δ.`, w[3], [[360 - w[0] - aw - w[2], 'nebenwinkel-gleich'], [180 - w[0] - w[2] + aw, 'viereck-winkelsumme'], [w[1], 'viereck-winkelsumme']],
        H('M', 'Berechne zuerst β als Nebenwinkel des Außenwinkels. Rechne dann mit 360°.', `β = 180° − ${aw}° = ${w[1]}°.`),
        { bild: vBild(V, { w: { A: WERT(w[0]), C: WERT(w[2]), D: GESUCHT('δ', w[3]) }, extra: { punkte: { P }, versteckt: ['P'], linien: [['B', 'P']], winkel: [['B', 'P', 'C', { wert: aw, farbe: 3 }]] } }),
          nachweis: [R(`180° − ${aw}° = ${w[1]}°`), R(`360° − ${w[0]}° − ${w[1]}° − ${w[2]}° = ${w[3]}°`), FIG('δ')] }); },
    () => { const [al, ga] = suche(() => [zz(50, 85), zz(95, 135)], ([x, y]) => (x + y) % 2 === 0), be = (360 - al - ga) / 2, V = drachen(al, ga, 4, drehFuer('M'));
      return grad(`Die Winkel β und δ sind gleich groß. Es ist α = ${al}° und γ = ${ga}°. Berechne β.`, be, [[360 - al - ga, 'viereck-winkelsumme'], [180 - al, 'winkel-gegenueber-benachbart']],
        H('M', 'Ziehe α und γ von 360° ab. Der Rest verteilt sich gleich auf β und δ.', `360° − ${al}° − ${ga}° = ${360 - al - ga}°. Teile dann durch 2.`),
        { bild: vBild(V, { w: { A: WERT(al), C: WERT(ga), B: GESUCHT('β', be, { gleich: 1 }), D: NAME('δ', { gleich: 1 }) } }), nachweis: [R(`360° − ${al}° − ${ga}° = ${360 - al - ga}°`), `${360 - al - ga} : 2 = ${be}`, FIG('β')] }); },
    () => { const w = vierWinkel('M', { min: 55, max: 130 }), i = zz(0, 3), [x, y, z] = [0, 1, 2, 3].filter((k) => k !== i), V = ausWinkeln(w, drehFuer('M')); if (!V) return null;
      return grad(`Im Viereck ABCD ist ${WN[ECKEN[x]]} = ${w[x]}°, ${WN[ECKEN[y]]} = ${w[y]}° und ${WN[ECKEN[z]]} = ${w[z]}°. Berechne ${WN[ECKEN[i]]}.`, w[i], fl4(w[x], w[y], w[z]), H('M', 'Ziehe die drei bekannten Winkel von 360° ab.', `360° − ${w[x]}° − ${w[y]}° − ${w[z]}° = ${w[i]}°.`),
        { bild: vBild(V, { w: Object.fromEntries(ECKEN.map((p) => [p, NAME(WN[p])])) }), nachweis: [R(`360° − ${w[x]}° − ${w[y]}° − ${w[z]}° = ${w[i]}°`)] }); },
    () => { const be = zz(52, 78), V = trapez(5.5, 3, 90, be, 0);
      return grad(`Ein Fenster hat die Form eines Trapezes mit zwei rechten Winkeln. Der Winkel β ist ${be}° groß. Berechne γ.`, 180 - be, [[be, 'viereck-eigenschaft'], [360 - 90 - be, 'viereck-winkelsumme'], [90 - be, 'winkelsumme']],
        H('M', 'Zwei Winkel sind 90° groß. Ziehe sie und β von 360° ab.', `360° − 90° − 90° − ${be}° = ${180 - be}°.`),
        { bild: vBild(V, { w: { A: WERT(90), D: WERT(90), B: WERT(be), C: GESUCHT('γ', 180 - be) }, titel: 'Fenster' }), nachweis: [R(`360° − 90° − 90° − ${be}° = ${180 - be}°`), FIG('γ')] }); },
    () => { const k = kind(), w = vierWinkel('M', { min: 70, max: 115 }), falsch = 180 - w[0] - w[1] - w[2];
      return auswahl(`${k} rechnet für ein Viereck: „δ = 180° − ${w[0]}° − ${w[1]}° − ${w[2]}°.“ Das Ergebnis ist negativ. Erkläre den Fehler. Kreuze die richtige Erklärung an.`,
        [opt(`Im Viereck sind die Winkel zusammen 360°, nicht 180°. Richtig ist δ = ${w[3]}°.`, true), opt(`Die Rechnung ist richtig. Der Winkel δ ist ${Math.abs(falsch)}° groß, das Minus fällt weg.`, false, 'viereck-winkelsumme'), opt('So ein Viereck gibt es nicht.', false, 'viereck-winkelsumme'), opt(`Man muss die Winkel addieren: δ = ${w[0] + w[1] + w[2]}°.`, false, 'viereck-winkelsumme')],
        H('M', 'Eine Diagonale teilt das Viereck in zwei Dreiecke. Jedes hat 180°.', `360° − ${w[0]}° − ${w[1]}° − ${w[2]}° = ${w[3]}°.`), { nachweis: [R(`360° − ${w[0]}° − ${w[1]}° − ${w[2]}° = ${w[3]}°`), R(`${w[0]}° + ${w[1]}° + ${w[2]}° = ${w[0] + w[1] + w[2]}°`), { art: 'urteil', stimmt: false }] }); },
  ]);
  sechs(W1, 'E', [
    () => fehlt('E', vierWinkel('E', { min: 45, max: 140 }), wahl(ECKEN), (x) => `Bestimme ${x}.`, { hilfen: H('E', 'Die vier Winkel im Viereck sind zusammen 360°.') }),
    () => termAufgabe(),
    () => { const [al, be, de] = suche(() => [zz(40, 60), zz(25, 40), zz(25, 40)], () => true), V = eingedrueckt(al, be, de, 0), ga = 360 - al - be - de; if (!V) return null;
      return grad(`Das Viereck ABCD ist bei C eingedrückt. Es ist α = ${al}°, β = ${be}° und δ = ${de}°. Bestimme den Winkel γ im Inneren des Vierecks.`, ga, [[360 - ga, 'viereck-winkelsumme'], [180 - al - be - de + 180, 'viereck-winkelsumme'], [al + be + de, 'viereck-winkelsumme']],
        H('E', 'Auch im eingedrückten Viereck sind die vier Innenwinkel zusammen 360°. Der Winkel bei C ist größer als 180°.'),
        { bild: vBild(V, { w: { A: WERT(al), B: WERT(be), D: WERT(de), C: GESUCHT('γ', ga) } }), nachweis: [R(`360° − ${al}° − ${be}° − ${de}° = ${ga}°`), FIG('γ'), VF('eingedrückt')] }); },
    () => { const k = kind(), [satz, stimmt, ja, nein] = wahl([
      ['Ein Viereck kann vier spitze Winkel haben.', false, 'Stimmt. Zum Beispiel sind vier Winkel mit 85° möglich.', 'Falsch. Vier spitze Winkel sind zusammen kleiner als 360°.'],
      ['Ein Viereck kann vier stumpfe Winkel haben.', false, 'Stimmt. Zum Beispiel sind vier Winkel mit 95° möglich.', 'Falsch. Vier stumpfe Winkel sind zusammen größer als 360°.'],
      ['Ein Viereck kann genau drei rechte Winkel haben.', false, 'Stimmt. Der vierte Winkel kann dann spitz oder stumpf sein.', 'Falsch. Drei rechte Winkel sind zusammen 270°. Dann ist der vierte Winkel auch 90° groß.'],
      ['Ein Viereck kann drei stumpfe Winkel haben.', true, 'Stimmt. Zum Beispiel 100°, 100°, 100° und 60°.', 'Falsch. Drei stumpfe Winkel sind zusammen schon größer als 360°.']]);
      return urteil(`${k} behauptet: „${satz}“ Beurteile die Behauptung. Kreuze die richtige Antwort an.`, stimmt, ja, nein, 'viereck-winkelsumme', H('E', 'Prüfe, ob die vier Winkel zusammen 360° ergeben können.'), { nachweis: stimmt ? [R('100° + 100° + 100° + 60° = 360°')] : /rechte/.test(satz) ? [R('90° + 90° + 90° = 270°'), R('360° − 270° = 90°')] : [] }); },
    () => { const [m, t] = wahl([[[1, 1, 2, 2], 60], [[1, 2, 2, 3], 45], [[1, 2, 3, 3], 40], [[1, 2, 3, 4], 36], [[1, 1, 3, 4], 40], [[1, 2, 2, 4], 40]]), WORT = { 1: 'genauso groß wie α', 2: 'doppelt so groß wie α', 3: 'dreimal so groß wie α', 4: 'viermal so groß wie α' }, s = m.reduce((x, y) => x + y, 0);
      return grad(`In einem Viereck ist β ${WORT[m[1]]}, γ ist ${WORT[m[2]]} und δ ist ${WORT[m[3]]}. Bestimme α.`, t, [[180 / s, 'viereck-winkelsumme'], [360 / (s - 1), 'viereck-winkelsumme'], [90, 'viereck-winkelsumme']].filter(([x]) => Number.isInteger(x)),
        H('E', 'Zähle, aus wie vielen gleich großen Teilen der Größe α die vier Winkel zusammen bestehen.'), { nachweis: [`360 : ${s} = ${t}`, R(`${m[0] * t}° + ${m[1] * t}° + ${m[2] * t}° + ${m[3] * t}° = 360°`)] }); },
    () => termAufgabe(true),
  ]);
}
// E: Winkel als Terme. Die Gleichung wird aufgestellt und gelöst (Format wie in Kapitel 4).
function termAufgabe(mitAntwort = false) {
  const [x, d, k] = suche(() => [zz(35, 65), 5 * zz(2, 8), 5 * zz(12, 26)], ([a, b, c]) => 4 * a + b + c === 360 && 2 * a <= 135 && new Set([a, 2 * a, a + b, c]).size === 4), w = [x, 2 * x, x + d, k];
  const V = ausWinkeln(w, 0); if (!V) return null;
  const links = `x + 2x + x + ${d} + ${k}`, gl = `${links} = 360`, gross = Math.max(...w);
  const bild = vBild(V, { w: { A: { n: 'x', wert: w[0], frage: true }, B: { n: '2x', wert: w[1], frage: true }, C: { n: `x + ${d}°`, wert: w[2], frage: true }, D: WERT(k) } });
  const falsch = (180 - d - k) / 4;
  return gleichung(mitAntwort ? 'Die Winkel im Viereck sind als Terme angegeben. Stelle eine Gleichung auf und löse sie. Bestimme dann den größten Winkel.' : 'Die Winkel im Viereck sind als Terme angegeben. Stelle eine Gleichung auf und bestimme x.', gl, x, 'ergebnis',
    [[falsch > 0 ? falsch : null, 'viereck-winkelsumme'], [(360 - d - k) / 3, 'gl-zusammenfassen']].filter(([v]) => v != null && Number.isInteger(v)), H('E', 'Die vier Winkel sind zusammen 360°. Schreibe ihre Summe als Term und setze sie mit 360 gleich.'),
    { bild, aufstellen: { text: 'Stelle die Gleichung auf (ohne Gradzeichen).', loesung: links, nach: ' = 360', typischeFehler: [] },
      ...(mitAntwort ? { antwort: { text: 'Wähle den passenden Antwortsatz.', optionen: mische([opt(`Der größte Winkel ist ${gross}° groß.`, true), opt(`Der größte Winkel ist ${x}° groß.`, false, 'gl-seitenwert-statt-x'), opt(`Der größte Winkel ist ${gross === k ? Math.max(2 * x, x + d) : k}° groß.`, false, 'viereck-winkelsumme')]) }, nachweis: [{ art: 'antwort', term: gross === k ? String(k) : gross === 2 * x ? '2x' : `x + ${d}` }] } : {}) });
}

// ---------- W2: Winkel in besonderen Vierecken, Winkelsumme begründen ----------
const hPar = (n, a) => H(n, n === 'F' ? 'Im Parallelogramm sind gegenüberliegende Winkel gleich groß. Zwei Winkel an derselben Seite sind zusammen 180°.' : 'Im Parallelogramm sind gegenüberliegende Winkel gleich groß. Benachbarte Winkel sind zusammen 180°.', 'α = 70°. Dann ist γ = 70° und β = 180° − 70° = 110°.', `An derselben Seite: 180° − ${a}° = ${180 - a}°.`);
function w2() {
  sechs(W2, 'F', [
    () => { const V = rechteck(wahl([5, 5.5, 6]), wahl([3, 3.5]), 0);
      return luecken(Z('Das Viereck ist ein Rechteck.', 'Es hat 4 gleich große Winkel.', 'Trage ein.', 'Jeder Winkel ist {{w}}° groß.', 'Zusammen sind es {{s}}°.'), { w: lk(90, [[180, 'winkelsumme'], [360, 'viereck-winkelsumme']]), s: lk(360, [[180, 'viereck-winkelsumme'], [90, 'viereck-winkelsumme']]) },
        H('F', 'Ein Rechteck hat vier rechte Winkel.', 'Ein rechter Winkel ist 90° groß.', '4 · 90° = 360°.'), { bild: vBild(V, { gleich: MARKEN.Rechteck.gleich, w: { A: NAME('α'), B: NAME('β'), C: NAME('γ'), D: NAME('δ') } }), nachweis: ['360 : 4 = 90', '4 · 90 = 360', VF('Rechteck')] }); },
    () => { const al = 10 * wahl([5, 6, 7, 11, 12, 13]), V = parallelogramm(5.5, 3, al, 0);
      return grad(Z('Das Viereck ist ein Parallelogramm.', 'Gegenüberliegende Winkel sind gleich groß.', 'Gib γ an.'), al, [[180 - al, 'winkel-gegenueber-benachbart'], [360 - al, 'viereck-winkelsumme']], H('F', 'γ liegt α gegenüber.', 'α = 70°. Dann ist auch γ = 70°.', `γ ist so groß wie α: ${al}°.`),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), C: GESUCHT('γ', al) } }), nachweis: [FIG('γ'), VF('Parallelogramm')] }); },
    () => { const al = 10 * wahl([5, 6, 7, 11, 12, 13]), V = parallelogramm(5.5, 3, al, 0);
      return grad(Z('Das Viereck ist ein Parallelogramm.', 'Zwei Winkel an derselben Seite sind zusammen 180°.', 'Berechne β.'), 180 - al, [[al, 'winkel-gegenueber-benachbart'], [360 - al, 'viereck-winkelsumme']], hPar('F', al),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), B: GESUCHT('β', 180 - al) } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG('β'), VF('Parallelogramm')] }); },
    () => { const al = 10 * wahl([5, 6, 7, 11, 12]), V = raute(4, al, 0);
      return grad(Z('Das Viereck ist eine Raute.', 'Gegenüberliegende Winkel sind gleich groß.', 'Gib γ an.'), al, [[180 - al, 'winkel-gegenueber-benachbart'], [90, 'viereck-eigenschaft']], H('F', 'γ liegt α gegenüber.', 'α = 60°. Dann ist auch γ = 60°.', `γ ist so groß wie α: ${al}°.`),
        { bild: vBild(V, { gleich: MARKEN.Raute.gleich, w: { A: WERT(al), C: GESUCHT('γ', al) } }), nachweis: [FIG('γ'), VF('Raute')] }); },
    () => { const al = 10 * wahl([5, 6, 7, 11, 12, 13]), V = parallelogramm(5.5, 3, al, 0);
      return luecken(Z('Das Viereck ist ein Parallelogramm.', 'Gegenüberliegende Winkel sind gleich groß.', 'Zwei Winkel an derselben Seite sind zusammen 180°.', 'Trage ein.', 'γ = {{g}}°', 'β = {{b}}°', 'δ = {{d}}°'),
        { g: lk(al, [[180 - al, 'winkel-gegenueber-benachbart']]), b: lk(180 - al, [[al, 'winkel-gegenueber-benachbart']]), d: lk(180 - al, [[al, 'winkel-gegenueber-benachbart']]) }, hPar('F', al),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), B: NAME('β'), C: NAME('γ'), D: NAME('δ') } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG('γ', { luecke: 'g' }), FIG('β', { luecke: 'b' }), FIG('δ', { luecke: 'd' }), VF('Parallelogramm')] }); },
    () => { const V = rechteck(5.5, 3, 0), [w, ok] = wahl([[90, true], [80, false], [100, false]]), k = kind();
      return auswahl(Z('Das Viereck ist ein Rechteck.', `${k} sagt: „Der Winkel α ist ${w}° groß.“`, 'Kreuze die richtige Antwort an.'), [opt(w === 90 ? 'Stimmt. Jeder Winkel im Rechteck ist 90° groß.' : 'Falsch. Jeder Winkel im Rechteck ist 90° groß.', true), opt(w === 90 ? 'Falsch. Die Winkel sind verschieden groß.' : 'Stimmt. Die Winkel dürfen verschieden groß sein.', false, 'viereck-eigenschaft')],
        H('F', 'Ein Rechteck hat vier rechte Winkel.', 'Ein rechter Winkel ist immer 90° groß.', 'Schau auf die Zeichen im Bild.'), { bild: vBild(V, MARKEN.Rechteck), nachweis: [{ art: 'urteil', stimmt: ok }, VF('Rechteck')] }); },
  ]);
  sechs(W2, 'G', [
    () => { const al = winkelFuer('G', 50, 130); if (al === 90) return null; const V = parallelogramm(5.5, 3, al, drehFuer('G'));
      return grad(Z('Das Viereck ist ein Parallelogramm.', 'Berechne β.'), 180 - al, [[al, 'winkel-gegenueber-benachbart'], [360 - al, 'viereck-winkelsumme']], hPar('G', al), { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), B: GESUCHT('β', 180 - al) } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG('β'), VF('Parallelogramm')] }); },
    () => { const al = winkelFuer('G', 50, 130); if (al === 90) return null; const V = raute(4, al, drehFuer('G'));
      return grad(Z('Das Viereck ist eine Raute.', 'Gib γ an.'), al, [[180 - al, 'winkel-gegenueber-benachbart'], [90, 'viereck-eigenschaft']], H('G', 'In der Raute sind gegenüberliegende Winkel gleich groß.', 'α = 60°. Dann ist auch γ = 60°.', `γ liegt α gegenüber.`),
        { bild: vBild(V, { gleich: MARKEN.Raute.gleich, w: { A: WERT(al), C: GESUCHT('γ', al) } }), nachweis: [FIG('γ'), VF('Raute')] }); },
    () => { const be = winkelFuer('G', 50, 130); if (be === 90) return null; const V = parallelogramm(5.5, 3, 180 - be, drehFuer('G'));
      return luecken(Z('Das Viereck ist ein Parallelogramm.', `Es ist β = ${be}°.`, 'Berechne die anderen Winkel.', 'α = {{a}}°', 'γ = {{g}}°', 'δ = {{d}}°'), { a: lk(180 - be, [[be, 'winkel-gegenueber-benachbart']]), g: lk(180 - be, [[be, 'winkel-gegenueber-benachbart']]), d: lk(be, [[180 - be, 'winkel-gegenueber-benachbart']]) }, hPar('G', be),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { B: WERT(be), A: NAME('α'), C: NAME('γ'), D: NAME('δ') } }), nachweis: [R(`180° − ${be}° = ${180 - be}°`), FIG('α', { luecke: 'a' }), FIG('γ', { luecke: 'g' }), FIG('δ', { luecke: 'd' }), VF('Parallelogramm')] }); },
    () => { const t = 5 * zz(5, 8), a = 5.5, V = rechteck(a, a * Math.tan((t * Math.PI) / 180), drehFuer('G'));
      return grad(Z('Das Viereck ist ein Rechteck.', 'Die Diagonale AC teilt es in zwei Dreiecke.', `Im Dreieck ABC ist der Winkel bei A ${t}° groß.`, 'Berechne den Winkel ε bei C.'), 90 - t, [[180 - t, 'winkelsumme'], [t, 'viereck-eigenschaft'], [90, 'winkelsumme']],
        H('G', 'Im Dreieck ABC ist der Winkel bei B ein rechter Winkel. Im Dreieck sind die Winkel zusammen 180°.', '180° − 90° − 30° = 60°.', `Rechne 180° − 90° − ${t}°.`),
        { bild: vBild(V, { diag: ['e'], w: { B: WERT(90) }, extra: { winkel: [['A', 'B', 'C', { wert: t, farbe: 0 }], ['C', 'A', 'B', { n: 'ε', wert: 90 - t, frage: true, farbe: 1 }]] } }), nachweis: [R(`180° − 90° − ${t}° = ${90 - t}°`), FIG('ε'), VF('Rechteck')] }); },
    () => { const V = ausWinkeln([80, 100, 75, 105], 0);
      return luecken(Z('Die Diagonale AC teilt das Viereck in 2 Dreiecke.', 'Ergänze die Lücken.', 'In jedem Dreieck sind die Winkel zusammen {{d}}°.', 'Im Viereck sind es zusammen {{v}}°.'), { d: lk(180, [[90, 'winkelsumme'], [360, 'winkelsumme']]), v: lk(360, [[180, 'viereck-winkelsumme'], [720, 'viereck-winkelsumme']]) },
        H('G', 'Die Winkelsumme im Dreieck kennst du schon.', 'Zwei Dreiecke haben zusammen 2 · 180°.', '2 · 180° = 360°.'), { bild: vBild(V, { diag: ['e'] }), nachweis: ['360 : 2 = 180', '2 · 180 = 360'] }); },
    () => { const k = kind(), al = winkelFuer('G', 55, 80), V = parallelogramm(5.5, 3, al, 0);
      return urteil(Z(`${k} sagt: „Im Parallelogramm ist β so groß wie α.“`, 'Prüfe die Aussage am Bild.', 'Kreuze die richtige Antwort an.'), false, 'Stimmt. Im Parallelogramm sind alle Winkel gleich groß.', `Falsch. β liegt neben α. Zusammen sind sie 180°, also ist β = ${180 - al}°.`, 'winkel-gegenueber-benachbart',
        H('G', 'Gleich groß sind die Winkel, die sich gegenüberliegen.', 'α und γ liegen sich gegenüber. α und β sind Nachbarn.', `180° − ${al}° = ${180 - al}°.`), { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), B: NAME('β') } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), VF('Parallelogramm')], mehr: [['Stimmt. β liegt α gegenüber.', 'winkel-gegenueber-benachbart']] }); },
  ]);
  sechs(W2, 'M', [
    () => { const al = zz(48, 132); if (Math.abs(al - 90) < 8) return null; const V = parallelogramm(5.5, 3, al, drehFuer('M')), e = wahl(['B', 'C', 'D']), l = e === 'C' ? al : 180 - al;
      return grad(`Im Parallelogramm ABCD ist α = ${al}°. Berechne ${WN[e]}.`, l, [[e === 'C' ? 180 - al : al, 'winkel-gegenueber-benachbart'], [360 - al, 'viereck-winkelsumme']], hPar('M', al), { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: WERT(al), [e]: GESUCHT(WN[e], l) } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG(WN[e]), VF('Parallelogramm')] }); },
    () => { const [al, ga] = suche(() => [zz(48, 84), zz(96, 138)], ([x, y]) => (x + y) % 2 === 0), be = (360 - al - ga) / 2, V = drachen(al, ga, 4, drehFuer('M'));
      return grad(`Im Drachenviereck ABCD ist AC die Symmetrieachse. Es ist α = ${al}° und γ = ${ga}°. Berechne δ.`, be, [[360 - al - ga, 'viereck-winkelsumme'], [al, 'drachen-winkelpaar'], [ga, 'drachen-winkelpaar'], [180 - al, 'winkel-gegenueber-benachbart']],
        H('M', 'Im Drachenviereck sind die Winkel gleich groß, die nicht auf der Symmetrieachse liegen: β und δ.', `360° − ${al}° − ${ga}° = ${360 - al - ga}°. Teile dann durch 2.`),
        { bild: vBild(V, { gleich: MARKEN.Drachenviereck.gleich, diag: ['e'], w: { A: WERT(al), C: WERT(ga), D: GESUCHT('δ', be) } }), nachweis: [R(`360° − ${al}° − ${ga}° = ${360 - al - ga}°`), `${360 - al - ga} : 2 = ${be}`, FIG('δ'), VF('Drachenviereck')] }); },
    () => { const al = zz(52, 78), V = trapez(6, 3, al, al, drehFuer('M'));
      return luecken(`Das Trapez ABCD ist gleichschenklig, a und c sind parallel. Es ist α = ${al}°. Berechne die anderen Winkel.\nβ = {{b}}°\nγ = {{g}}°\nδ = {{d}}°`, { b: lk(al, [[180 - al, 'winkel-gegenueber-benachbart']]), g: lk(180 - al, [[al, 'winkel-gegenueber-benachbart']]), d: lk(180 - al, [[al, 'winkel-gegenueber-benachbart']]) },
        H('M', 'Im gleichschenkligen Trapez sind die Winkel an derselben Grundseite gleich groß. Die Winkel an einem Schenkel sind zusammen 180°.', `δ = 180° − ${al}° = ${180 - al}°.`),
        { bild: vBild(V, { ...MARKEN['gleichschenkliges Trapez'], w: { A: WERT(al), B: NAME('β'), C: NAME('γ'), D: NAME('δ') } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG('β', { luecke: 'b' }), FIG('γ', { luecke: 'g' }), FIG('δ', { luecke: 'd' }), VF('gleichschenkliges Trapez')] }); },
    () => { const al = zz(50, 130); if (Math.abs(al - 90) < 8) return null; const V = raute(4, al, drehFuer('M'));
      return grad(`In der Raute ABCD ist α = ${al}°. Die Diagonale AC halbiert den Winkel α. Berechne β.`, 180 - al, [[al, 'winkel-gegenueber-benachbart'], [al / 2, 'viereck-eigenschaft'], [360 - al, 'viereck-winkelsumme']].filter(([x]) => Number.isInteger(x)),
        H('M', 'Eine Raute ist auch ein Parallelogramm: Benachbarte Winkel sind zusammen 180°.', `180° − ${al}° = ${180 - al}°.`), { bild: vBild(V, { gleich: MARKEN.Raute.gleich, diag: ['e'], w: { A: WERT(al), B: GESUCHT('β', 180 - al) } }), nachweis: [R(`180° − ${al}° = ${180 - al}°`), FIG('β'), VF('Raute')] }); },
    () => { const [al, be] = suche(() => [zz(50, 80), zz(55, 115)], ([x, y]) => Math.abs(x - y) >= 8 && x + y !== 180), V = trapez(6, 3, al, be, drehFuer('M'));
      return luecken(`Im Trapez ABCD sind a und c parallel. Es ist α = ${al}° und β = ${be}°. Berechne γ und δ.\nγ = {{g}}°\nδ = {{d}}°`, { g: lk(180 - be, [[180 - al, 'winkel-gegenueber-benachbart'], [al, 'winkel-gegenueber-benachbart']]), d: lk(180 - al, [[180 - be, 'winkel-gegenueber-benachbart'], [be, 'winkel-gegenueber-benachbart']]) },
        H('M', 'An jedem Schenkel des Trapezes sind die beiden Winkel zusammen 180°: α + δ = 180° und β + γ = 180°.', `γ = 180° − ${be}° = ${180 - be}°.`),
        { bild: vBild(V, { par: MARKEN.Trapez.par, w: { A: WERT(al), B: WERT(be), C: NAME('γ'), D: NAME('δ') } }), nachweis: [R(`180° − ${be}° = ${180 - be}°`), R(`180° − ${al}° = ${180 - al}°`), FIG('γ', { luecke: 'g' }), FIG('δ', { luecke: 'd' }), VF('Trapez')] }); },
    () => { const V = ausWinkeln([75, 105, 80, 100], 0);
      return auswahl('Begründe, warum die Winkel in jedem Viereck zusammen 360° groß sind. Kreuze die richtige Begründung an.',
        [opt('Eine Diagonale teilt das Viereck in zwei Dreiecke. Jedes Dreieck hat die Winkelsumme 180°, zusammen 2 · 180° = 360°.', true), opt('Ein Viereck hat vier rechte Winkel, und 4 · 90° = 360°.', false, 'lage-prototyp'), opt('Ein Viereck hat eine Ecke mehr als ein Dreieck, also 180° + 180° = 360°. Bei fünf Ecken wären es 720°.', false, 'viereck-winkelsumme'), opt('Die Ecken liegen auf einem Kreis, und ein Kreis hat 360°.', false, 'gestreckt-voll')],
        H('M', 'Zeichne eine Diagonale ein. Welche Figuren entstehen?', 'Die Winkel der beiden Dreiecke füllen zusammen genau die vier Winkel des Vierecks.'), { bild: vBild(V, { diag: ['e'] }), nachweis: ['2 · 180 = 360'] }); },
  ]);
  sechs(W2, 'E', [
    () => { const be = zz(48, 132); if (Math.abs(be - 90) < 8) return null; const V = parallelogramm(5.5, 3, 180 - be, drehFuer('E')), P = plus(V.B, vek(V.A, V.B), 0.4);
      return grad(`Im Parallelogramm ABCD ist die Seite a über B hinaus verlängert. Der Außenwinkel bei B ist ${180 - be}° groß. Bestimme δ.`, be, [[180 - be, 'winkel-gegenueber-benachbart'], [360 - be, 'viereck-winkelsumme']], H('E', 'Der Außenwinkel ist der Nebenwinkel von β. Gegenüberliegende Winkel im Parallelogramm sind gleich groß.'),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { D: GESUCHT('δ', be) }, extra: { punkte: { P }, versteckt: ['P'], linien: [['B', 'P']], winkel: [['B', 'P', 'C', { wert: 180 - be, farbe: 3 }]] } }), nachweis: [R(`180° − ${180 - be}° = ${be}°`), FIG('δ'), VF('Parallelogramm')] }); },
    () => { const [x, d] = suche(() => [zz(40, 75), 2 * zz(5, 25)], ([a, b]) => 2 * a + b === 180 && b >= 14), V = parallelogramm(5.5, 3, x, 0);
      return gleichung('Im Parallelogramm ABCD sind zwei Winkel als Terme angegeben. Stelle eine Gleichung auf und bestimme x.', `x + x + ${d} = 180`, x, 'ergebnis', [[(360 - d) / 2, 'viereck-winkelsumme'], [d, 'winkel-gegenueber-benachbart']].filter(([v]) => Number.isInteger(v)),
        H('E', 'α und β sind benachbart. Im Parallelogramm sind benachbarte Winkel zusammen 180°.'),
        { bild: vBild(V, { par: MARKEN.Parallelogramm.par, w: { A: { n: 'x', wert: x, frage: true }, B: { n: `x + ${d}°`, wert: x + d, frage: true } } }), aufstellen: { text: 'Stelle die Gleichung auf (ohne Gradzeichen).', loesung: `x + x + ${d}`, nach: ' = 180', typischeFehler: [] } }); },
    () => { const al = 2 * zz(26, 42), ga = suche(() => 2 * zz(46, 66), (g) => g !== 180 - al), be = (360 - al - ga) / 2, V = drachen(al, ga, 4, drehFuer('E')), halb = ga / 2;
      return grad(`Im Drachenviereck ABCD ist AC die Symmetrieachse. Es ist α = ${al}° und β = ${be}°. Bestimme den Winkel ε zwischen der Diagonalen AC und der Seite b bei C.`, halb, [[ga, 'drachen-winkelpaar'], [al / 2, 'drachen-winkelpaar'], [(360 - al - be) / 2, 'drachen-winkelpaar']].filter(([v]) => Number.isInteger(v)),
        H('E', 'Bestimme zuerst γ mit der Winkelsumme. Die Symmetrieachse halbiert γ.'),
        { bild: vBild(V, { gleich: MARKEN.Drachenviereck.gleich, diag: ['e'], w: { A: WERT(al), B: WERT(be) }, extra: { winkel: [['C', 'A', 'B', { n: 'ε', wert: halb, frage: true, farbe: 2 }]] } }), nachweis: [R(`360° − ${al}° − ${be}° − ${be}° = ${ga}°`), `${ga} : 2 = ${halb}`, FIG('ε'), VF('Drachenviereck')] }); },
    () => { const k = kind(), al = zz(55, 80);
      return urteil(`${k} behauptet: „In einem Parallelogramm mit α = ${al}° ist γ = ${180 - al}°, weil α und γ zusammen 180° ergeben.“ Beurteile die Behauptung. Kreuze die richtige Antwort an.`, false, `Stimmt. Im Parallelogramm ergeben je zwei Winkel zusammen 180°.`, `Falsch. α und γ liegen sich gegenüber und sind gleich groß, also γ = ${al}°. Nur benachbarte Winkel ergeben zusammen 180°.`, 'winkel-gegenueber-benachbart',
        H('E', 'Unterscheide gegenüberliegende und benachbarte Winkel.'), { nachweis: [R(`180° − ${al}° = ${180 - al}°`)], mehr: [[`Falsch. Richtig ist γ = ${360 - al}°, weil die Winkelsumme 360° beträgt.`, 'viereck-winkelsumme'], ['Stimmt. Das gilt aber nur, wenn das Parallelogramm kein Rechteck ist.', 'winkel-gegenueber-benachbart']] }); },
    () => { const t = zz(24, 40), V = raute(4, 2 * t, drehFuer('E'));
      return grad(`In der Raute ABCD bildet die Diagonale AC mit der Seite a einen Winkel von ${t}°. Bestimme β.`, 180 - 2 * t, [[2 * t, 'winkel-gegenueber-benachbart'], [180 - t, 'viereck-eigenschaft'], [90 - t, 'viereck-eigenschaft']],
        H('E', 'Die Diagonale der Raute ist Symmetrieachse: Sie halbiert den Winkel α.'), { bild: vBild(V, { gleich: MARKEN.Raute.gleich, diag: ['e'], w: { B: GESUCHT('β', 180 - 2 * t) }, extra: { winkel: [['A', 'B', 'C', { wert: t, farbe: 0 }]] } }), nachweis: [`2 · ${t} = ${2 * t}`, R(`180° − ${2 * t}° = ${180 - 2 * t}°`), FIG('β'), VF('Raute')] }); },
    () => auswahl('Ein eingedrücktes Viereck hat einen Winkel, der größer als 180° ist. Begründe, dass auch hier die Winkelsumme 360° beträgt. Kreuze die richtige Begründung an.',
      [opt('Die Diagonale durch die eingedrückte Ecke teilt das Viereck in zwei Dreiecke. Deren Winkel ergeben zusammen 2 · 180° = 360°.', true), opt('Die Winkelsumme ist hier größer als 360°, weil ein Winkel über 180° groß ist.', false, 'viereck-winkelsumme'), opt('Jede Diagonale teilt das Viereck in zwei Dreiecke, auch die Diagonale außerhalb des Vierecks.', false, 'viereck-winkelsumme'), opt('Der Winkel über 180° wird außen gemessen. Dann sind es 360°.', false, 'viereck-winkelsumme')],
      H('E', 'Prüfe, welche Diagonale im Inneren des Vierecks liegt.'), { bild: vBild(eingedrueckt(50, 30, 35, 0), { diag: ['e'], w: { C: NAME('γ') } }), nachweis: ['2 · 180 = 360', VF('eingedrückt')] }),
  ]);
}
export function vierecksWinkel() { w1(); w2(); }
