// Klasse 8, Kapitel 3 (ADR 0070): 3.2 Funktionsgleichungen (Q1 Werte berechnen, Q2 Punktprobe und Schaubild zeichnen)
// und 3.3 Steigung und proportionale Funktionen (P1 Steigungsdreieck, P2 y = mx).
// Reine Funktionen stehen im Karogitter mit 1 Kästchen = 1 Einheit. F: nur der erste Quadrant und natürliche Zahlen.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs, zuordnen, H, S, einfach, zt, qt, kl, gl, rech, pt, P, zahl, luecken, LK, wertetabelle, wbild, punkte, zeichne, karten,
  lueckenGl, termGl, termZahl, sbild, ks, kbild, lbild, lbilder, NAMEN, gerade, dreieck, dreieckPlatz, gitterpunkte, passt, steigung, abschnitt, mbBild, mbFrei, kehr,
  Q, q, fx, mal, neg, ganz, wert, gleich, durch, BEREICH, KLEIN, KLEIN_F, FREI, URTEIL, WERT, BILD, STEIG, DURCH, PUNKTE, TAB, liegt } from './8-3-funktionen.mjs';

const Q1 = '8.3.2-Q1', Q2 = '8.3.2-Q2', P1 = '8.3.3-P1', P2 = '8.3.3-P2';
const INTRO = (m, b) => `Eine Funktion hat die Gleichung ${gl(m, b)}.`;
const TEIL = (e) => ({ ...e, teil: true });
// Kleines Bild für Geraden durch den Nullpunkt.
const RP = (n) => (n === 'F' ? KLEIN_F : n === 'G' ? KLEIN : BEREICH.M);
const propM = (n, o = {}) => suche(() => steigung(n, o), (m) => gitterpunkte(m, 0, RP(n)).length >= 3);
const HEIN = (n, m, b, x) => H(n, 'Setze die Zahl für x in die Gleichung ein. Rechne zuerst mal, dann plus oder minus.', `Für x = ${zt(x)} rechnest du: y = ${rech(m, b, x)}.`, `y = ${rech(m, b, x)} = ${qt(fx(m, b, x))}`);

export function gleichungen8() {
  // ================= Q1: Werte mit der Funktionsgleichung berechnen =================
  const tabGl = (n, xs, o = {}) => () => { const [m, b] = mbFrei(n, o), werte = typeof xs === 'function' ? xs() : xs.map((x) => x * q(m).n);
    if (werte.some((x) => !ganz(fx(m, b, x)) || (n === 'F' && fx(m, b, x).z > 40))) return null;
    const offen = mische(werte.map((_, i) => i)).slice(0, n === 'F' ? 3 : werte.length - 1), xi = o.rueck ? wahl(offen) : null;
    const sp = werte.map((x, i) => { const y = fx(m, b, x).z; return i === xi ? [LK(`x${i}`, x, [[y, 'fkt-xy-vertauscht']]), y] : offen.includes(i) ? [x, LK(`y${i}`, y, [[wert(fx(b, m, x)), 'fkt-m-b-vertauscht'], [wert(fx(m, b, -x)), 'koord-vorzeichen']])] : [x, y]; });
    const x0 = werte[[...offen].sort((p, r) => p - r).find((i) => i !== xi)];
    return wertetabelle(S(n, INTRO(m, b), 'Ergänze die Wertetabelle.'), ['x', 'y'], sp, HEIN(n, m, b, x0), { nachweis: [TAB(m, b)] }); };
  const wertY = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = o.bild ? mbBild(n, o) : mbFrei(n, o);
    const x = o.bild ? wahl(gitterpunkte(m, b, r).filter(([x]) => x !== 0))[0] : zz(n === 'F' ? 2 : -6, n === 'F' ? 9 : 8) * q(m).n;
    if (!x || Math.abs(x) === 1) return null;
    const y = fx(m, b, x);
    return zahl(S(n, INTRO(m, b), `Berechne den y-Wert für x = ${zt(x)}.`), y.z, null, [[wert(fx(b, m, x)), 'fkt-m-b-vertauscht'], [wert(fx(m, b, -x)), 'koord-vorzeichen'], [wert(mal(m, x)), 'sach-falsche-rechnung']], HEIN(n, m, b, x), { ...(o.bild ? { bild: lbild(r, m, b) } : {}), nachweis: [WERT(m, b, x, y)] }); };
  const wertX = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = o.bild ? mbBild(n, o) : mbFrei(n, o);
    const x = o.bild ? wahl(gitterpunkte(m, b, r).filter(([x]) => x !== 0))[0] : zz(n === 'F' ? 2 : -6, n === 'F' ? 9 : 8) * q(m).n;
    if (!x) return null;
    const y = fx(m, b, x);
    return zahl(einfach(n) ? Z(INTRO(m, b), `Der y-Wert ist ${qt(y)}.`, 'Bestimme den x-Wert dazu.') : `${INTRO(m, b)} Bestimme den x-Wert, zu dem der y-Wert ${qt(y)} gehört.`, x, null, [[wert(fx(m, b, y)), 'fkt-xy-vertauscht'], [-x, 'koord-vorzeichen']],
      H(n, 'Probiere Zahlen für x aus. Oder rechne rückwärts: erst den y-Achsenabschnitt abziehen, dann durch die Steigung teilen.', `Prüfe dein Ergebnis: Setze es für x ein. Es muss ${qt(y)} herauskommen.`, `Probe: ${rech(m, b, x)} = ${qt(y)}`), { ...(o.bild ? { bild: lbild(r, m, b) } : {}), nachweis: [WERT(m, b, x, y, 'x')] }); };
  const luecke = (n) => () => { const [m, b] = mbFrei(n), x = suche(() => zz(n === 'F' ? 2 : -5, n === 'F' ? 8 : 6), (x) => Math.abs(x) > 1), y = fx(m, b, x).z;
    return luecken(Z(INTRO(m, b), `Setze x = ${zt(x)} ein.`, 'Ergänze die Rechnung.', `y = ${rech(m, b, x)} = {{y}}`), { y: { loesung: y, typischeFehler: [] } }, HEIN(n, m, b, x), { ...(n === 'F' ? { bild: wbild({ namen: ['x', 'y'], paare: [[0, fx(m, b, 0).z], [1, fx(m, b, 1).z], [x, '?']] }) } : {}), nachweis: [WERT(m, b, x, y, 'y', { luecke: 'y' })] }); };
  const vergleichGl = (n) => () => { const [m, b] = mbFrei(n, { art: 'ganz' }), x = wahl([-3, -2, 2, 3, 4]), y = fx(m, b, x);
    const andere = [[m, Q(b.z + wahl([1, 2]))], [neg(m), b], [b.z ? b : Q(2), m], [Q(m.z + 1), b]].filter(([mm, bb], i, l) => q(mm).z !== 0 && !gleich(fx(mm, bb, x), y) && l.findIndex(([u, v]) => gleich(u, mm) && gleich(v, bb)) === i).slice(0, 3);
    if (andere.length < 3) return null;
    return auswahl(`Zu x = ${zt(x)} gehört bei einer Funktion der Wert y = ${qt(y)}. Kreuze die passende Funktionsgleichung an.`, [opt(gl(m, b), true), ...andere.map(([mm, bb]) => opt(gl(mm, bb), false))], H(n, `Setze x = ${zt(x)} in jede Gleichung ein.`, `Nur bei einer Gleichung kommt ${qt(y)} heraus.`),
      { nachweis: [WERT(m, b, x, y, 'y', null), ...andere.map(([mm, bb]) => TEIL(liegt(mm, bb, x, y, false)))] }); };
  const fehlersucheWert = (n) => () => { const m = Q(-wahl([2, 3, 4])), b = Q(wahl([1, 2, 3, 5])), x = -wahl([2, 3, 4]), y = fx(m, b, x).z, falsch = m.z * -x + b.z, kn = kind();
    return auswahl(`${kn} rechnet für die Funktion ${gl(m, b)} an der Stelle x = ${zt(x)}: y = ${rech(m, b, x)} = ${zt(falsch)}. Beurteile die Rechnung.`, [opt(`Das stimmt nicht. Richtig ist y = ${zt(y)}.`, true), opt('Das stimmt.', false, 'minus-mal-minus'), opt(`Das stimmt nicht. Richtig ist y = ${zt(-y)}.`, false, 'vorzeichen-vergessen'), opt(`Das stimmt nicht. Richtig ist y = ${zt(m.z + x + b.z)}.`, false, 'sach-falsche-rechnung'), opt(`Das stimmt nicht. Richtig ist y = ${zt(m.z * (x + b.z))}.`, false, 'punkt-vor-strich')],
      H(n, 'Achte auf die Vorzeichen: Minus mal Minus ergibt Plus.'), { nachweis: [URTEIL(false), WERT(m, b, x, y, 'y', 'option')] }); };
  const parameterM = (n) => () => { const m = Q(wahl([-4, -3, -2, 2, 3, 5])), b = Q(wahl([-3, -1, 1, 2, 4])), x = wahl([-3, -2, 2, 3, 4]), y = fx(m, b, x);
    return zahl(`Der Punkt ${P('P', x, y)} liegt auf dem Schaubild der Funktion y = mx ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)}. Bestimme die Steigung m.`, m.z, null, [[-m.z, 'vorzeichen-vergessen'], [y.z - b.z, 'sach-falsche-rechnung']], H(n, 'Setze die Koordinaten von P für x und y ein. Löse dann die Gleichung nach m auf.'), { nachweis: [WERT(m, b, x, y, 'm')] }); };
  const nullstelle = (n) => () => { const m = steigung(n, { art: n === 'E' ? 'bruch' : 'ganz' }), x = wahl([-4, -3, -2, 2, 3, 4, 6]) * m.n, b = neg(mal(m, x));
    if (!ganz(b) || Math.abs(b.z) > 12) return null;
    return zahl(`${INTRO(m, b)} Bestimme den x-Wert, für den y = 0 ist.`, x, null, [[b.z, 'fkt-b-x-achse'], [-x, 'vorzeichen-vergessen']], H(n, 'Setze 0 für y ein und löse die Gleichung nach x auf.', `0 = ${qt(m)} · x ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)}`), { nachweis: [WERT(m, b, x, 0, 'x')] }); };
  // Sachkontexte mit fertiger Gleichung.
  const SQ = [
    { t: (m, b) => `Eine Kerze ist am Anfang ${b} cm hoch. Für ihre Höhe y (in cm) nach x Stunden gilt: ${gl(m, b)}.`, m: [-1, -2, -3], b: [18, 21, 24, 30], was: 'die Höhe der Kerze', xe: 'h', xViele: 'Stunden', ye: 'cm' },
    { t: (m, b) => `In einem Fass sind am Anfang ${b} Liter Wasser. Für die Wassermenge y (in Litern) nach x Minuten gilt: ${gl(m, b)}.`, m: [-4, -5, -6], b: [60, 90, 120], was: 'die Wassermenge', xe: 'min', xViele: 'Minuten', ye: 'l' },
    { t: (m, b) => `In einer Spardose sind am Anfang ${b} €. Für den Betrag y (in €) nach x Wochen gilt: ${gl(m, b)}.`, m: [3, 4, 5, 6], b: [12, 20, 25, 30], was: 'der Betrag', xe: 'Wochen', xViele: 'Wochen', ye: '€' },
    { t: (m, b) => `Ein Brunnen der Burg ist am Anfang ${b} cm hoch gefüllt. Bei Regen gilt für den Wasserstand y (in cm) nach x Stunden: ${gl(m, b)}.`, m: [2, 3, 4], b: [40, 50, 65], was: 'der Wasserstand', xe: 'h', xViele: 'Stunden', ye: 'cm' },
  ];
  const sachQ1 = (n, art) => () => { const k = wahl(SQ), m = Q(wahl(k.m)), b = Q(wahl(k.b)), x = zz(3, Math.min(9, m.z < 0 ? Math.floor(b.z / -m.z) - 1 : 9)), y = fx(m, b, x).z;
    if (art === 'vor') return zahl(S(n, k.t(m.z, b.z), `Berechne ${k.was === 'der Betrag' ? 'den Betrag' : k.was === 'der Wasserstand' ? 'den Wasserstand' : k.was} nach ${x} ${k.xViele}.`), y, k.ye, [[Math.abs(m.z * x), 'fkt-grundgebuehr-vergessen'], [b.z + m.z + x, 'sach-falsche-rechnung']], HEIN(n, m, b, x), { nachweis: [WERT(m, b, x, y)] });
    if (art === 'halb') { if (m.z > 0 || b.z % (2 * m.z) !== 0) return null; const xh = b.z / (-2 * m.z);
      return zahl(`${k.t(m.z, b.z)} Bestimme, nach wie vielen ${k.xViele} nur noch die Hälfte vom Anfangswert da ist.`, xh, k.xe, [[b.z / 2, 'sach-frage-verfehlt'], [b.z / -m.z, 'sach-falsche-rechnung']], H(n, `Die Hälfte vom Anfangswert ist ${b.z / 2}. Setze diesen Wert für y ein und löse nach x auf.`), { nachweis: [WERT(m, b, xh, b.z / 2, 'x')] }); }
    return zahl(einfach(n) ? Z(...k.t(m.z, b.z).split(/(?<=\.) /), `Der Wert ist jetzt ${y} ${k.ye}.`, `Bestimme die Zahl der ${k.xViele}.`) : `${k.t(m.z, b.z)} Bestimme, nach wie vielen ${k.xViele} ${k.was} ${y} ${k.ye} beträgt.`, x, k.xe, [[y, 'sach-frage-verfehlt'], [wert(fx(m, b, y)), 'fkt-xy-vertauscht']],
      H(n, `Setze ${y} für y ein. Löse dann nach x auf.`, `Rechne rückwärts: Ziehe erst ${b.z} ab. Teile dann durch ${kl(m)}.`, `Probe: ${rech(m, b, x)} = ${y}`), { nachweis: [WERT(m, b, x, y, 'x')] }); };
  const aussagenQ1 = (n) => () => { const m = Q(wahl([-3, -2, 2, 3, 4])), b = Q(wahl([-4, -2, 1, 3, 5])), x = wahl([2, 3]), y = fx(m, b, x).z;
    const l = [[`Zu x = 0 gehört der Wert y = ${zt(b.z)}.`, true], [`Wird x um 1 größer, dann ändert sich y um ${zt(m.z)}.`, true], [`Zu x = ${x} gehört der Wert y = ${zt(y)}.`, true], ['Wird x verdoppelt, dann verdoppelt sich auch y.', false, 'fkt-grundgebuehr-vergessen'], [`Zu x = ${x} gehört der Wert y = ${zt(m.z * x)}.`, false], [`Zu x = 1 gehört der Wert y = ${zt(m.z)}.`, false, 'fkt-m-b-vertauscht']];
    const wahr = mische(l.filter((e) => e[1])).slice(0, wahl([2, 3])), falsch = mische(l.filter((e) => !e[1])).slice(0, 5 - wahr.length);
    return auswahl(`${INTRO(m, b)} Kreuze alle richtigen Aussagen an.`, [...wahr, ...falsch].map(([t, r, fv]) => opt(t, r, fv)), H(n, 'Prüfe jede Aussage, indem du passende Zahlen für x einsetzt.'), { mehrfach: true, nachweis: [WERT(m, b, 0, b, 'y', null), WERT(m, b, x, y, 'y', null), FREI('y ändert sich je Schritt um m; verdoppeln gilt nur für b = 0')] }); };
  const heftQ1 = (n) => () => { const m = steigung(n, { art: 'bruch' }), b = Q(abschnitt(n, { nichtNull: true }));
    if (n === 'M') { const xs = mische([-3, -2, -1, 1, 2, 3, 4]).slice(0, 3).sort((p, r) => p - r).map((x) => x * m.n), ys = xs.map((x) => fx(m, b, x).z), max = Math.max(...ys);
      return zahl(`${INTRO(m, b)} Im Heft: Berechne die y-Werte für x = ${zt(xs[0])}, x = ${zt(xs[1])} und x = ${zt(xs[2])}. Gib den größten der drei y-Werte an.`, max, null, [[Math.min(...ys), 'sach-frage-verfehlt'], [Math.max(...xs), 'fkt-xy-vertauscht']], H(n, 'Setze jede der drei Zahlen für x ein. Vergleiche dann die drei Ergebnisse.', `Zum Beispiel: ${rech(m, b, xs[0])} = ${zt(ys[0])}`), { nachweis: xs.map((x, i) => WERT(m, b, x, ys[i], 'y', ys[i] === max ? 'loesung' : null)) }); }
    const xs = mische([-3, -2, -1, 1, 2, 3]).slice(0, 2).map((x) => x * m.n), ys = xs.map((x) => fx(m, b, x).z), max = Math.max(...xs);
    return zahl(`${INTRO(m, b)} Im Heft: Bestimme die x-Werte, zu denen y = ${zt(ys[0])} und y = ${zt(ys[1])} gehören. Gib den größeren der beiden x-Werte an.`, max, null, [[Math.min(...xs), 'sach-frage-verfehlt'], [Math.max(...ys), 'fkt-xy-vertauscht']], H(n, 'Setze den y-Wert ein und löse die Gleichung nach x auf. Teile am Ende durch die Steigung.'), { nachweis: xs.map((x, i) => WERT(m, b, x, ys[i], 'x', x === max ? 'loesung' : null)) }); };

  sechs(Q1, 'F', [tabGl('F', () => mische([0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((p, r) => p - r)), luecke('F'), tabGl('F', () => mische([1, 2, 3, 5, 8, 10]).slice(0, 4).sort((p, r) => p - r)), wertY('F', { bild: true }), wertX('F', { bild: true }), tabGl('F', () => [0, 2, 4, 6])]);
  sechs(Q1, 'G', [tabGl('G', [-2, -1, 0, 1, 2]), wertY('G', { bild: true }), tabGl('G', [-3, -1, 0, 2, 4], { rueck: true }), luecke('G'), wertX('G'), sachQ1('G', 'rueck')]);
  sechs(Q1, 'M', [wertY('M', { art: 'bruch' }), wertX('M'), tabGl('M', [-2, -1, 0, 1, 3], { art: 'bruch' }), vergleichGl('M'), heftQ1('M'), sachQ1('M', 'rueck')]);
  sechs(Q1, 'E', [parameterM('E'), fehlersucheWert('E'), nullstelle('E'), sachQ1('E', 'halb'), heftQ1('E'), aussagenQ1('E')]);

  // ================= Q2: Punktprobe und Schaubild zeichnen =================
  const probe = (n, ist, o = {}) => () => { const r = BEREICH[n], [m, b] = mbBild(n, o), [x, y0] = wahl(gitterpunkte(m, b, r).filter(([x]) => x !== 0)), y = ist ? y0 : y0 + wahl(n === 'F' ? [1, 2] : [-2, -1, 1, 2]);
    if (y < r.y0 || y > r.y1) return null;
    const o3 = n === 'M' || n === 'E' ? [opt(`Ja, denn ${rech(m, b, x)} = ${qt(y)}.`, ist, ist ? undefined : 'sach-falsche-rechnung'), opt(`Nein, denn ${rech(m, b, x)} = ${qt(ist ? y0 + 1 : y0)}.`, !ist, ist ? 'sach-falsche-rechnung' : undefined), opt(`Nein, denn ${rech(m, b, y)} = ${qt(fx(m, b, y))}.`, false, 'fkt-xy-vertauscht')]
      : [opt('Ja. Der Punkt liegt auf dem Schaubild.', ist), opt('Nein. Der Punkt liegt nicht auf dem Schaubild.', !ist)];
    return auswahl(einfach(n) ? Z(INTRO(m, b), `Prüfe den Punkt ${P('P', x, y)}.`, 'Kreuze an: Der Punkt liegt auf dem Schaubild oder nicht.') : `${INTRO(m, b)} Prüfe mit einer Rechnung, ob der Punkt ${P('P', x, y)} auf dem Schaubild liegt.`, o3,
      H(n, 'Setze den x-Wert vom Punkt in die Gleichung ein. Vergleiche das Ergebnis mit dem y-Wert vom Punkt.', `Für x = ${zt(x)} rechnest du: ${rech(m, b, x)}.`, `${rech(m, b, x)} = ${qt(y0)}`), { ...(o.bild ? { bild: lbild(r, m, b) } : {}), nachweis: [liegt(m, b, x, y, ist)] }); };
  const welcherPunkt = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbBild(n, o), pts = gitterpunkte(m, b, r).filter(([x]) => x !== 0), [x, y] = wahl(pts);
    const falsch = mische([[[y, x], 'fkt-xy-vertauscht'], [[x, wert(mal(m, x))], undefined], [[x, y + 1], undefined], [[x + 1, y], undefined], [[-x, y], 'koord-vorzeichen']]).filter(([[u, v]], i, l) => Number.isInteger(u) && Number.isInteger(v) && (n !== 'F' || (u >= 0 && v >= 0)) && !gleich(fx(m, b, u), Q(v)) && l.findIndex(([[s, t]]) => s === u && t === v) === i).slice(0, n === 'M' ? 3 : 2);
    if (falsch.length < (n === 'M' ? 3 : 2)) return null;
    return auswahl(einfach(n) ? Z(INTRO(m, b), 'Nur ein Punkt liegt auf dem Schaubild.', 'Kreuze diesen Punkt an.') : `${INTRO(m, b)} Kreuze den Punkt an, der auf dem Schaubild liegt.`, [opt(pt(x, y), true), ...falsch.map(([[u, v], fv]) => opt(pt(u, v), false, fv))],
      H(n, 'Setze bei jedem Punkt den x-Wert in die Gleichung ein.', 'Kommt der y-Wert vom Punkt heraus, liegt der Punkt auf dem Schaubild.', `Für x = ${zt(x)} ist y = ${rech(m, b, x)}.`), { ...(o.bild ? { bild: lbild(r, m, b) } : {}), nachweis: [TEIL(liegt(m, b, x, y, true)), ...falsch.map(([[u, v]]) => TEIL(liegt(m, b, u, v, false)))] }); };
  const punkteSetzen = (n, xs, o = {}) => () => { const r = BEREICH[n], [m, b] = mbBild(n, o), stellen = xs.map((x) => x * q(m).n), pts = stellen.map((x) => [x, wert(fx(m, b, x))]);
    if (pts.some(([x, y]) => !Number.isInteger(y) || y < r.y0 || y > r.y1 || x < r.x0 || x > r.x1)) return null;
    const liste = stellen.map((x) => `x = ${zt(x)}`);
    return punkte(S(n, INTRO(m, b), `Trage die Punkte für ${liste.slice(0, -1).join(', ')} und ${liste.at(-1)} ein.`), ks(r), pts, [[pts.map(([x, y]) => [y, x]), 'fkt-xy-vertauscht'], [pts.map(([x]) => [x, wert(fx(b, m, x))]), 'fkt-m-b-vertauscht'], [pts.map(([x, y]) => [x, -y]), 'koord-vorzeichen']],
      H(n, 'Berechne zu jedem x-Wert den y-Wert. Gehe dann x nach rechts und y nach oben.', `Für x = ${zt(stellen[0])} ist y = ${rech(m, b, stellen[0])}.`, `Der erste Punkt ist ${pt(...pts[0])}.`), { nachweis: [PUNKTE(pts, m, b)] }); };
  const zeichneGl = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbBild(n, o);
    return zeichne(S(n, INTRO(m, b), 'Zeichne das Schaubild.', 'Tippe dazu zwei Punkte der Geraden an.'), r, {}, m, b, [...(b.z !== 0 && ganz(m) ? [[b, m, 'fkt-m-b-vertauscht']] : []), [neg(m), b, 'fkt-steigung-vorzeichen'], ...(ganz(m) && Math.abs(m.z) === 1 ? [] : [[kehr(m), b, 'fkt-steigung-kehrwert']]), [m, Q(0), 'fkt-grundgebuehr-vergessen']],
      H(n, 'Berechne zwei Punkte. Nimm zum Beispiel x = 0 und einen zweiten x-Wert.', `Für x = 0 ist y = ${qt(b)}. Der erste Punkt ist ${pt(0, b)}.`, `Ein zweiter Punkt ist ${pt(...gitterpunkte(m, b, r).find(([x]) => x !== 0))}.`)); };
  const fehlendeKoord = (n, was, o = {}) => () => { const [m, b] = mbFrei(n, o), x = suche(() => zz(-5, 6), (x) => Math.abs(x) > 1) * m.n, y = fx(m, b, x).z;
    return zahl(S(n, INTRO(m, b), `Der Punkt ${was === 'y' ? `P(${zt(x)}|▢)` : `P(▢|${zt(y)})`} liegt auf dem Schaubild.`, 'Bestimme die fehlende Koordinate.'), was === 'y' ? y : x, null, was === 'y' ? [[wert(fx(b, m, x)), 'fkt-m-b-vertauscht'], [wert(mal(m, x)), 'sach-falsche-rechnung']] : [[wert(fx(m, b, y)), 'fkt-xy-vertauscht'], [-x, 'vorzeichen-vergessen']],
      was === 'y' ? HEIN(n, m, b, x) : H(n, `Setze ${zt(y)} für y ein. Löse die Gleichung nach x auf.`, `Probe: ${rech(m, b, x)} = ${zt(y)}`), { nachweis: [WERT(m, b, x, y, was)] }); };
  const heftQ2 = (n) => () => { if (n === 'M') { const m = steigung('M', { art: 'bruch' }), x0 = wahl([-4, -2, 2, 4]) * m.n / (m.n === 4 ? 2 : 1), b = neg(mal(m, x0));
      if (!ganz(b) || Math.abs(b.z) > 6 || Math.abs(x0) > 8 || !Number.isInteger(x0)) return null;
      return zahl(`${INTRO(m, b)} Im Heft: Zeichne das Schaubild in ein Koordinatensystem. Gib an, bei welchem x-Wert die Gerade die x-Achse schneidet.`, x0, null, [[b.z, 'fkt-b-x-achse'], [-x0, 'vorzeichen-vergessen']], H(n, 'Zeichne zuerst den Punkt auf der y-Achse. Gehe von dort mit dem Steigungsdreieck weiter.', 'Auf der x-Achse ist y = 0. Prüfe dein Ergebnis mit der Gleichung.'), { nachweis: [WERT(m, b, x0, 0, 'x')] }); }
    const [m1, m2] = mische([Q(1, 2), Q(-1), Q(2), Q(-2), Q(3, 2), Q(-1, 2)]).slice(0, 2), x = wahl([-4, -2, 2, 4]), y = zz(-3, 3), b1 = Q(y).z - wert(mal(m1, x)), b2 = y - wert(mal(m2, x));
    if (!Number.isInteger(b1) || !Number.isInteger(b2) || Math.abs(b1) > 6 || Math.abs(b2) > 6) return null;
    return zahl(`Im Heft: Zeichne die Schaubilder von ${gl(m1, b1)} und ${gl(m2, b2)} in ein Koordinatensystem. Gib den x-Wert vom Schnittpunkt der beiden Geraden an.`, x, null, [[y, 'fkt-xy-vertauscht'], [-x, 'koord-vorzeichen']], H(n, 'Zeichne jede Gerade mit dem y-Achsenabschnitt und einem Steigungsdreieck. Prüfe den Schnittpunkt mit beiden Gleichungen.'), { nachweis: [WERT(m1, b1, x, y, 'x'), WERT(m2, b2, x, y, 'x')] }); };
  const fehlerZeichnung = (n) => () => { const [mz, bz] = mische([1, 2, 3, 4]).slice(0, 2), m = Q(mz), b = Q(bz), r = BEREICH.M, kn = kind();
    return auswahl(`${kn} soll das Schaubild von ${gl(m, b)} zeichnen. Das Bild zeigt die Zeichnung. Beurteile die Zeichnung.`, [opt('Die Zeichnung ist falsch. Steigung und y-Achsenabschnitt sind vertauscht.', true), opt('Die Zeichnung ist richtig.', false, 'fkt-m-b-vertauscht'), opt('Die Zeichnung ist falsch. Die Gerade müsste fallen.', false, 'fkt-steigung-vorzeichen'), opt('Die Zeichnung ist falsch. Die Gerade müsste durch den Nullpunkt gehen.', false), opt('Die Zeichnung ist falsch. Nur der y-Achsenabschnitt stimmt nicht.', false)],
      H(n, 'Lies am Bild den y-Achsenabschnitt und die Steigung ab. Vergleiche beide mit der Gleichung.'), { bild: lbild(r, b, m), nachweis: [BILD(b, m), FREI('Die Zeichnung zeigt y = bx + m')] }); };
  const alleLiegen = (n) => () => { const [m, b] = mbFrei(n, { art: 'bruch' }), xs = mische([-3, -2, -1, 1, 2, 3, 4]).slice(0, 5).map((x) => x * m.n), anzahl = wahl([2, 3]);
    const l = xs.map((x, i) => { const y = fx(m, b, x).z; return i < anzahl ? [x, y, true] : [x, y + wahl([-2, -1, 1, 2]), false]; });
    return auswahl(`${INTRO(m, b)} Kreuze alle Punkte an, die auf dem Schaubild liegen.`, l.map(([x, y, r]) => opt(pt(x, y), r)), H(n, 'Mache für jeden Punkt die Punktprobe: x einsetzen und mit y vergleichen.'), { mehrfach: true, nachweis: l.map(([x, y, r]) => TEIL(liegt(m, b, x, y, r))) }); };
  const welcheGleichung = (n, mehr = false) => () => { const x = wahl([-3, -2, 2, 3, 4]), y = zz(-4, 6), kand = mische([-3, -2, -1, 1, 2, 3].flatMap((mz) => [[Q(mz), Q(y - mz * x)], [Q(mz), Q(y - mz * x + wahl([-2, -1, 1, 2]))]])).filter(([, b]) => Math.abs(b.z) <= 9);
    const wahr = kand.filter(([m, b]) => gleich(fx(m, b, x), Q(y))).slice(0, mehr ? wahl([2, 3]) : 1), falsch = kand.filter(([m, b]) => !gleich(fx(m, b, x), Q(y))).slice(0, (mehr ? 5 : 4) - wahr.length);
    if (wahr.length < (mehr ? 2 : 1) || falsch.length + wahr.length < (mehr ? 5 : 4)) return null;
    return auswahl(mehr ? `Kreuze alle Gleichungen an, auf deren Schaubild der Punkt ${P('P', x, y)} liegt.` : `Der Punkt ${P('P', x, y)} liegt auf dem Schaubild einer Funktion. Kreuze die passende Gleichung an.`, [...wahr.map(([m, b]) => opt(gl(m, b), true)), ...falsch.map(([m, b]) => opt(gl(m, b), false))], H(n, `Setze x = ${zt(x)} in jede Gleichung ein.`, `Es muss y = ${zt(y)} herauskommen.`),
      { ...(mehr ? { mehrfach: true } : {}), nachweis: [...wahr.map(([m, b]) => TEIL(liegt(m, b, x, y, true))), ...falsch.map(([m, b]) => TEIL(liegt(m, b, x, y, false)))] }); };

  sechs(Q2, 'F', [probe('F', true, { bild: true }), punkteSetzen('F', [0, 1, 2]), zeichneGl('F'), welcherPunkt('F', { bild: true }), punkteSetzen('F', [1, 2, 3]), probe('F', false, { bild: true })]);
  sechs(Q2, 'G', [probe('G', true), punkteSetzen('G', [-2, 0, 2]), zeichneGl('G', { positiv: true }), welcherPunkt('G'), fehlendeKoord('G', 'y'), zeichneGl('G')]);
  sechs(Q2, 'M', [zeichneGl('M', { art: 'bruch' }), probe('M', false, { art: 'bruch' }), fehlendeKoord('M', 'x'), punkteSetzen('M', [-1, 0, 1, 2], { art: 'bruch' }), heftQ2('M'), welcheGleichung('M')]);
  sechs(Q2, 'E', [alleLiegen('E'), fehlerZeichnung('E'), zeichneGl('E', { art: 'bruch' }), fehlendeKoord('E', 'x', { art: 'bruch' }), heftQ2('E'), welcheGleichung('E', true)]);

  // ================= P1: Steigung am Steigungsdreieck =================
  const HS = (n, m, dx) => { const dy = wert(mal(m, dx)); return H(n, 'Gehe am Steigungsdreieck erst nach rechts und dann nach oben oder unten.', einfach(n) ? `1 nach rechts und 3 nach oben heißt: Die Steigung ist 3.` : 'Steigung = Unterschied der y-Werte geteilt durch Unterschied der x-Werte.', `Hier geht es ${dx} nach rechts und ${Math.abs(dy)} nach ${dy < 0 ? 'unten' : 'oben'}.`); };
  // Antwort als Zahl (ganze Steigung) oder als Term (Bruch).
  const steigAntwort = (n, text, m, hilfen, extra) => (ganz(m) && einfach(n) ? zahl(text, m.z, null, [[-m.z, 'fkt-steigung-vorzeichen']], hilfen, extra) : termZahl(text, 'm =', m, [[kehr(m), 'fkt-steigung-kehrwert'], [neg(m), 'fkt-steigung-vorzeichen'], [neg(kehr(m)), 'fkt-steigung-kehrwert']], hilfen, extra));
  const steigAblesen = (n, masse, o = {}) => () => { const r = RP(n), m = propM(n, o), dx = einfach(n) ? 1 : m.n === 1 ? wahl([1, 2]) : m.n, von = dreieckPlatz(m, 0, r, dx);
    if (von == null) return null;
    const dr = dreieck(m, 0, von, dx, masse ?? 'ohne'), p = dr.a, e = [p[0] + dx, p[1] + dr.dy];
    return steigAntwort(n, S(n, masse ? 'Das Bild zeigt eine Gerade mit Steigungsdreieck.' : 'Das Bild zeigt eine Gerade durch den Nullpunkt.', 'Bestimme die Steigung m.'), m, masse ? HS(n, m, dx) : H(n, 'Suche zwei Gitterpunkte auf der Geraden. Zeichne in Gedanken ein Steigungsdreieck dazwischen.', einfach(n) ? 'Gehe von einem Punkt 1 nach rechts. Zähle dann die Kästchen bis zur Geraden.' : 'Teile den Weg nach oben durch den Weg nach rechts.', `Vom Punkt ${pt(...p)} geht es ${dx} nach rechts und ${Math.abs(dr.dy)} nach ${dr.dy < 0 ? 'unten' : 'oben'}.`),
      { bild: lbild(r, m, 0, masse ? { dreiecke: [dr] } : {}), nachweis: [BILD(m, 0), STEIG(p, e, m)] }); };
  const dreieckLuecken = (n, o = {}) => () => { const r = RP(n), m = propM(n, o), von = dreieckPlatz(m, 0, r, 1);
    if (von == null) return null;
    const dr = dreieck(m, 0, von, 1, 'ohne');
    return luecken(Z('Das Bild zeigt eine Gerade mit Steigungsdreieck.', 'Ergänze die Sätze.', `Das Dreieck geht 1 nach rechts und {{h}} nach ${m.z < 0 ? 'unten' : 'oben'}.`, 'Die Steigung ist m = {{m}}.'), { h: Math.abs(m.z), m: { loesung: m.z, typischeFehler: m.z < 0 ? [{ wert: -m.z, fehlvorstellung: 'fkt-steigung-vorzeichen' }] : [] } }, HS(n, m, 1),
      { bild: lbild(r, m, 0, { dreiecke: [dr] }), nachweis: [BILD(m, 0), STEIG(dr.a, [dr.a[0] + 1, dr.a[1] + dr.dy], m, { luecke: 'm' })] }); };
  const dreiSteigungen = (n) => suche(() => mische(n === 'F' ? [1, 2, 3, 4].map((z) => Q(z)) : n === 'G' ? [-3, -2, -1, 1, 2, 3].map((z) => Q(z)) : [Q(1, 2), Q(2), Q(-1), Q(3, 2), Q(-2), Q(1, 3), Q(-1, 2), Q(3), Q(2, 3)]).slice(0, 3), (l) => l.every((m) => gitterpunkte(m, 0, RP(n)).length >= 3));
  const steilste = (n) => () => { const r = RP(n), ms = dreiSteigungen(n), max = Math.max(...ms.map(wert)), i = ms.findIndex((m) => wert(m) === max), steil = ms.findIndex((m) => wert(m) === Math.min(...ms.map(wert)));
    return auswahl(S(n, 'Das Bild zeigt drei Geraden.', 'Kreuze die Gerade mit der größten Steigung an.'), NAMEN.map((name, j) => opt(name, j === i, j === steil && wert(ms[j]) < 0 && Math.abs(wert(ms[j])) > max ? 'fkt-steigung-vorzeichen' : undefined)),
      H(n, 'Je steiler eine Gerade nach oben geht, desto größer ist ihre Steigung.', 'Gehe bei jeder Geraden 1 nach rechts. Vergleiche den Weg nach oben.', 'Eine fallende Gerade hat eine negative Steigung.'), { bild: lbilder(r, ms.map((m) => [m, 0])), nachweis: [...ms.map((m, j) => BILD(m, 0, NAMEN[j])), FREI(`größte Steigung: ${NAMEN[i]}`)] }); };
  const vorzeichen = (n) => () => { const r = RP(n), m = propM(n), faellt = m.z < 0;
    return auswahl(S(n, 'Das Bild zeigt eine Gerade.', 'Kreuze die richtige Aussage an.'), [opt('Die Gerade steigt. Die Steigung ist positiv.', !faellt, 'fkt-steigung-vorzeichen'), opt('Die Gerade fällt. Die Steigung ist negativ.', faellt, 'fkt-steigung-vorzeichen'), opt(faellt ? 'Die Gerade fällt. Die Steigung ist positiv.' : 'Die Gerade steigt. Die Steigung ist negativ.', false, 'fkt-steigung-vorzeichen')].map((o) => (o.richtig ? opt(o.text, true) : o)),
      H(n, 'Lies die Gerade von links nach rechts.', 'Geht es nach oben, ist die Steigung positiv.', 'Geht es nach unten, ist die Steigung negativ.'), { bild: lbild(r, m, 0), nachweis: [BILD(m, 0), FREI(faellt ? 'fällt' : 'steigt')] }); };
  const passendesDreieck = (n) => () => { const r = RP(n), ms = dreiSteigungen(n), namen = mische(['A', 'B', 'C']), bilder = ms.map((m) => { const von = dreieckPlatz(m, 0, r, 1); return von == null ? null : lbild(r, m, 0, { dreiecke: [dreieck(m, 0, von, 1, 'beide')] }); });
    if (bilder.some((b) => !b)) return null;
    return karten(S(n, `Eine Gerade hat die Steigung ${qt(ms[0])}.`, 'Kreuze das passende Bild an.'), ms.map((m, i) => [namen[i], bilder[i], i === 0, i > 0 && gleich(m, neg(ms[0])) ? 'fkt-steigung-vorzeichen' : undefined]), HS(n, ms[0], 1), { nachweis: [FREI(`Bild ${namen[0]} zeigt die Steigung ${qt(ms[0])}`)] }); };
  const zweiPunkteSteig = (n, o = {}) => () => { const m = steigung(n, { art: 'bruch', ...o }), x = wahl([-3, -2, 2, 3]) * m.n, y = wert(mal(m, x));
    return termZahl(`Eine Gerade geht durch den Nullpunkt und durch den Punkt ${P('P', x, y)}. Berechne die Steigung m.`, 'm =', m, [[kehr(m), 'fkt-steigung-kehrwert'], [neg(m), 'fkt-steigung-vorzeichen']], H(n, 'Teile den y-Wert vom Punkt durch seinen x-Wert.', `m = ${kl(y)} : ${kl(x)}`), { nachweis: [STEIG([0, 0], [x, y], m)] }); };
  const zweiDreiecke = (n) => () => { const [dx, dy] = wahl([[2, 3], [3, 2], [2, 5], [4, 3], [3, 4], [5, 2]]), k = wahl([2, 3, 4]);
    return zahl(`An einer Geraden liegt ein Steigungsdreieck. Es geht ${dx} nach rechts und ${dy} nach oben. Ein größeres Steigungsdreieck an derselben Geraden geht ${dx * k} nach rechts. Berechne, wie weit es nach oben geht.`, dy * k, null, [[dy + dx * k - dx, 'sach-falsche-rechnung'], [dx * k, 'fkt-steigung-kehrwert']], H(n, 'An einer Geraden ist die Steigung überall gleich. Beide Dreiecke haben dasselbe Verhältnis von Höhe zu Breite.', `Das große Dreieck ist ${k}-mal so breit. Es ist auch ${k}-mal so hoch.`), { nachweis: [`${dy} · ${k} = ${dy * k}`, `${dx} · ${k} = ${dx * k}`] }); };
  const SS = [{ xn: 'Zeit in h', yn: 'Strecke in km', sx: [1], sy: [10, 20, 5], ye: 'km' }, { xn: 'Zeit in min', yn: 'Wasser in l', sx: [1, 2], sy: [5, 10], ye: 'l' }, { xn: 'Menge in kg', yn: 'Preis in €', sx: [1], sy: [2, 5], ye: '€' }, { xn: 'Zeit in s', yn: 'Strecke in m', sx: [2, 5], sy: [10, 20, 50], ye: 'm' }];
  const steigSach = (n) => () => { const k = wahl(SS), sx = wahl(k.sx), sy = wahl(k.sy), kx = zz(4, 8), ky = zz(3, 8), rate = (ky * sy) / (kx * sx);
    if (!(Number.isInteger(rate) || (n === 'E' && Number.isInteger(rate * 2))) || rate === ky / kx) return null;
    const a = { xn: k.xn, yn: k.yn, sx, sy, b: kx + 1, h: ky + 1 }, lz = Number.isInteger(rate) ? rate : String(rate).replace('.', ',');
    return zahl('Das Schaubild zeigt eine proportionale Funktion. Bestimme die Steigung der Geraden. Achte auf die Einteilung der Achsen.', lz, null, [[ky / kx, 'fkt-steigung-kaestchen'], [(kx * sx) / (ky * sy), 'fkt-steigung-kehrwert'], [ky * sy, 'sach-frage-verfehlt']], H(n, 'Lies einen Punkt der Geraden mit seinen Werten an den Achsen ab. Teile den y-Wert durch den x-Wert.', `Der Punkt am Ende der Linie hat die Werte ${kx * sx} und ${ky * sy}.`),
      { bild: sbild(a, { zuege: [{ punkte: [[0, 0], [kx * sx, ky * sy]] }] }), nachweis: [{ art: 'rate', von: 0, bis: kx * sx, rate, ziel: 'loesung' }] }); };
  const dreieckBeurteilen = (n) => () => { const m = wahl([Q(3, 2), Q(2, 3), Q(5, 2), Q(4, 3), Q(3, 4)]), r = BEREICH.M, von = dreieckPlatz(m, 0, r, m.n), kn = kind();
    if (von == null) return null;
    return auswahl(`${kn} liest am Steigungsdreieck ab: m = ${qt(kehr(m))}. Beurteile das Ergebnis.`, [opt(`Das stimmt nicht. Richtig ist m = ${qt(m)}.`, true), opt('Das stimmt.', false, 'fkt-steigung-kehrwert'), opt(`Das stimmt nicht. Richtig ist m = ${qt(neg(m))}.`, false, 'fkt-steigung-vorzeichen'), opt(`Das stimmt nicht. Richtig ist m = ${m.z}.`, false), opt(`Das stimmt nicht. Richtig ist m = ${qt(neg(kehr(m)))}.`, false, 'fkt-steigung-kehrwert')],
      H(n, 'Die Steigung ist der Weg nach oben geteilt durch den Weg nach rechts.'), { bild: lbild(r, m, 0, { dreiecke: [dreieck(m, 0, von, m.n, 'beide')] }), nachweis: [URTEIL(false), BILD(m, 0), STEIG([von, wert(mal(m, von))], [von + m.n, wert(mal(m, von + m.n))], m, 'option')] }); };
  const begruendeDreieck = (n) => () => { const kn = kind(), [k1, k2] = mische([2, 3, 4, 5]).slice(0, 2), [dx, dy] = wahl([[1, 2], [2, 1], [2, 3], [1, 3]]);
    return auswahl(`${kn} zeichnet an eine Gerade zwei Steigungsdreiecke. Das erste geht ${dx * k1} nach rechts und ${dy * k1} nach oben, das zweite ${dx * k2} nach rechts und ${dy * k2} nach oben. Begründe, warum beide Dreiecke dieselbe Steigung liefern.`, [opt('Das Verhältnis von Höhe zu Breite ist in beiden Dreiecken gleich.', true), opt('Beide Dreiecke sind gleich hoch.', false), opt('Beide Dreiecke haben denselben Flächeninhalt.', false), opt('Die Steigung hängt nur von der Breite des Dreiecks ab.', false, 'fkt-steigung-kehrwert'), opt('Die Dreiecke liefern verschiedene Steigungen, das größere die größere.', false, 'fkt-steigung-kaestchen')],
      H(n, 'Berechne für beide Dreiecke: Höhe geteilt durch Breite.'), { nachweis: [`${dy * k1} · ${dx * k2} = ${dy * k2} · ${dx * k1}`, FREI('gleiches Verhältnis von Höhe zu Breite')] }); };
  const ordneSteig = (n) => () => { const r = BEREICH.M, ms = dreiSteigungen(n);
    return zuordnen('Das Bild zeigt drei Geraden durch den Nullpunkt. Ordne jeder Geraden ihre Steigung zu.', ms.map((m, i) => [`Gerade ${NAMEN[i]}`, `m = ${qt(m)}`]), H(n, 'Suche auf jeder Geraden einen Gitterpunkt. Teile seinen y-Wert durch seinen x-Wert.'), { bild: lbilder(r, ms.map((m) => [m, 0])), nachweis: ms.map((m, i) => BILD(m, 0, NAMEN[i])) }); };
  const heftP1 = (n) => () => { const m = steigung(n, { art: 'bruch' }), x = wahl([-2, 2, -1, 1]) * m.n * 2, y = wert(mal(m, x));
    if (Math.abs(x) > 8 || Math.abs(y) > 8) return null;
    if (n === 'M') return termZahl(`Im Heft: Zeichne die Gerade durch den Nullpunkt und durch ${P('P', x, y)}. Zeichne ein Steigungsdreieck ein. Gib die Steigung m an.`, 'm =', m, [[kehr(m), 'fkt-steigung-kehrwert'], [neg(m), 'fkt-steigung-vorzeichen']], H(n, 'Zeichne das Steigungsdreieck zwischen dem Nullpunkt und P.', `m = ${kl(y)} : ${kl(x)}`), { nachweis: [STEIG([0, 0], [x, y], m)] });
    const x2 = wahl([3, 5, -3, -5]) * m.n, y2 = wert(mal(m, x2));
    return zahl(`Im Heft: Eine Gerade geht durch den Nullpunkt und durch ${P('P', x, y)}. Berechne zuerst die Steigung und dann den y-Wert für x = ${zt(x2)}. Gib diesen y-Wert an.`, y2, null, [[-y2, 'fkt-steigung-vorzeichen'], [wert(mal(kehr(m), x2)), 'fkt-steigung-kehrwert']], H(n, 'Die Steigung ist der y-Wert von P geteilt durch seinen x-Wert. Multipliziere sie dann mit dem neuen x-Wert.'), { nachweis: [STEIG([0, 0], [x, y], m, null), WERT(m, 0, x2, y2)] }); };

  sechs(P1, 'F', [steigAblesen('F', 'beide'), steigAblesen('F', 'frage'), dreieckLuecken('F'), steilste('F'), steigAblesen('F', null), passendesDreieck('F')]);
  sechs(P1, 'G', [steigAblesen('G', 'beide'), vorzeichen('G'), steigAblesen('G', null), dreieckLuecken('G'), steilste('G'), passendesDreieck('G')]);
  sechs(P1, 'M', [steigAblesen('M', 'beide', { art: 'bruch' }), zweiPunkteSteig('M'), steigAblesen('M', null, { art: 'bruch' }), zweiDreiecke('M'), heftP1('M'), steigSach('M')]);
  sechs(P1, 'E', [dreieckBeurteilen('E'), steigSach('E'), zweiPunkteSteig('E'), begruendeDreieck('E'), heftP1('E'), ordneSteig('E')]);

  // ================= P2: Proportionale Funktionen y = mx =================
  const HP = (n, m) => H(n, 'Eine Gerade durch den Nullpunkt hat die Gleichung y = mx. Du brauchst nur die Steigung m.', einfach(n) ? 'Zur Steigung 3 gehört die Gleichung y = 3x.' : 'Teile bei einem Punkt den y-Wert durch den x-Wert.', `Die Steigung ist ${qt(m)}.`);
  const glText = (n, intro) => (einfach(n) ? Z(intro, 'Ergänze die Funktionsgleichung.') : `${intro} Gib die Funktionsgleichung an.`);
  const glAntwort = (n, text, m, extra) => (einfach(n) ? lueckenGl(text, m, 0, [[-m.z, 'fkt-steigung-vorzeichen']], [], HP(n, m), { ...extra, ohneB: true }) : termGl(text, m, 0, [[kehr(m), 0, 'fkt-steigung-kehrwert'], [neg(m), 0, 'fkt-steigung-vorzeichen']], HP(n, m), extra));
  const glProp = (n, quelle, o = {}) => () => { const r = RP(n), m = propM(n, o);
    if (quelle === 'bild') { const von = o.dreieck ? dreieckPlatz(m, 0, r, 1) : null;
      if (o.dreieck && von == null) return null;
      return glAntwort(n, glText(n, 'Das Bild zeigt das Schaubild einer proportionalen Funktion.'.replace('einer proportionalen Funktion', n === 'F' ? 'einer Funktion' : 'einer proportionalen Funktion')), m, { bild: lbild(r, m, 0, o.dreieck ? { dreiecke: [dreieck(m, 0, von, 1, 'beide')] } : {}), nachweis: [BILD(m, 0)] }); }
    if (quelle === 'tab') { const xs = (n === 'F' ? [1, 2, 3, 5] : [-2, -1, 1, 3]).map((x) => x * m.n);
      return glAntwort(n, glText(n, 'Die Wertetabelle gehört zu einer Geraden durch den Nullpunkt.'), m, { bild: wbild({ namen: ['x', 'y'], paare: xs.map((x) => [x, wert(mal(m, x))]) }), nachweis: [{ ...TAB(m, 0), nr: 0 }] }); }
    const x = wahl([-3, -2, 2, 3, 4]) * m.n, y = wert(mal(m, x));
    return glAntwort(n, glText(n, `Das Schaubild einer proportionalen Funktion geht durch den Punkt ${P('P', x, y)}.`), m, { nachweis: [DURCH([0, 0], [x, y], m, 0)] }); };
  const zeichneProp = (n, o = {}) => () => { const r = RP(n), m = propM(n, o);
    return zeichne(S(n, INTRO(m, 0), 'Zeichne das Schaubild.', 'Tippe dazu zwei Punkte der Geraden an.'), r, {}, m, 0, [[neg(m), 0, 'fkt-steigung-vorzeichen'], ...(ganz(m) && Math.abs(m.z) === 1 ? [] : [[kehr(m), 0, 'fkt-steigung-kehrwert']]), ...(ganz(m) ? [[Q(1), m, 'fkt-m-b-vertauscht']] : [])],
      H(n, 'Die Gerade geht durch den Nullpunkt. Für den zweiten Punkt nimmst du die Steigung.', einfach(n) ? `Gehe vom Nullpunkt 1 nach rechts und ${Math.abs(m.z)} nach ${m.z < 0 ? 'unten' : 'oben'}.` : `Gehe vom Nullpunkt ${m.n} nach rechts und ${Math.abs(m.z)} nach ${m.z < 0 ? 'unten' : 'oben'}.`, `Ein zweiter Punkt ist ${pt(m.n, m.z)}.`)); };
  const tabProp = (n) => () => { const m = steigung(n, { gross: true }), werte = n === 'F' ? mische([1, 2, 3, 4, 5, 6, 10]).slice(0, 4).sort((p, r) => p - r) : [-3, -1, 0, 2, 5], offen = mische(werte.map((_, i) => i)).slice(0, n === 'F' ? 3 : 4);
    const sp = werte.map((x, i) => (offen.includes(i) ? [x, LK(`y${i}`, m.z * x, [[m.z + x, 'sach-falsche-rechnung'], [-m.z * x, 'vorzeichen-vergessen']])] : [x, m.z * x]));
    return wertetabelle(S(n, INTRO(m, 0), 'Ergänze die Wertetabelle.'), ['x', 'y'], sp, HEIN(n, m, Q(0), werte[[...offen].sort((p, r) => p - r)[0]]), { nachweis: [TAB(m, 0)] }); };
  const propOderNicht = (n) => () => { const m = Q(wahl([-3, -2, 2, 3, 4, 5])), b = wahl([1, 2, 3, 4]);
    return auswahl(S(n, 'Nur eine Gleichung gehört zu einer proportionalen Funktion.', 'Kreuze diese Gleichung an.'), [opt(gl(m, 0), true), opt(gl(m, b), false, 'fkt-grundgebuehr-vergessen'), opt(gl(1, Math.abs(m.z)), false, 'fkt-m-b-vertauscht'), ...(einfach(n) ? [] : [opt(`y = ${Math.abs(m.z)}`, false)])],
      H(n, 'Bei einer proportionalen Funktion geht die Gerade durch den Nullpunkt.', 'Die Gleichung hat die Form y = mx. Nach dem x kommt nichts mehr.', 'Setze x = 0 ein. Es muss y = 0 herauskommen.'), { nachweis: [WERT(m, 0, 0, 0, 'y', null), FREI('nur y = mx ist proportional')] }); };
  const SP = [{ t: (p) => `Ein Heft kostet ${p} €.`, x: 'Hefte', v: 'x Hefte kosten y €.', m: [2, 3] }, { t: (p) => `Ein Eimer fasst ${p} Liter.`, x: 'Eimer', v: 'x Eimer fassen y Liter.', m: [5, 8, 10] }, { t: (p) => `Ein Ritter braucht am Tag ${p} Brote.`, x: 'Ritter', v: 'x Ritter brauchen am Tag y Brote.', m: [2, 3, 4] }, { t: (p) => `Eine Karte für das Burgfest kostet ${p} €.`, x: 'Karten', v: 'x Karten kosten y €.', m: [4, 6, 7] }];
  const SPM = [{ t: (a, p) => `${a} kg Äpfel kosten ${p} €.`, v: 'x kg kosten y €' }, { t: (a, p) => `In ${a} Minuten fließen ${p} Liter Wasser in einen Trog.`, v: 'in x Minuten fließen y Liter' }, { t: (a, p) => `Ein Wanderer geht in ${a} Stunden ${p} km.`, v: 'in x Stunden geht er y km' }, { t: (a, p) => `Für ${a} Meter Stoff zahlt man ${p} €.`, v: 'x Meter kosten y €' }];
  const sachProp = (n) => () => { if (einfach(n)) { const k = wahl(SP), m = Q(wahl(k.m));
      return lueckenGl(Z(k.t(m.z), k.v, 'Ergänze die Funktionsgleichung.'), m, 0, [], [], H(n, 'Überlege: Mit welcher Zahl rechnest du x mal.', 'Kostet ein Stück 2 €, dann kosten x Stück 2 · x €.', `Die Steigung ist ${m.z}.`), { ohneB: true, nachweis: [FREI('Preis je Stück ist die Steigung')] }); }
    const k = wahl(SPM), m = wahl(n === 'E' ? [Q(5, 2), Q(7, 2), Q(9, 4), Q(7, 4), Q(5, 4)] : [Q(3, 2), Q(5, 2), Q(4), Q(6), Q(7, 2)]), a = wahl([2, 4, 6, 8].filter((x) => x % m.n === 0)), p = wert(mal(m, a));
    return termGl(`${k.t(a, p)} Die Zuordnung ist proportional: ${k.v}. Gib die Funktionsgleichung an.`, m, 0, [[kehr(m), 0, 'fkt-steigung-kehrwert'], [Q(p), 0, 'sach-frage-verfehlt']], H(n, `Berechne zuerst den Wert für x = 1: Teile ${p} durch ${a}.`, `m = ${p} : ${a}`), { nachweis: [DURCH([0, 0], [a, p], m, 0)] }); };
  const fehlerProp = (n) => () => { const m = wahl([Q(3, 2), Q(2, 3), Q(4, 3), Q(5, 2), Q(1, 3)]), r = BEREICH.M, kn = kind();
    return auswahl(`${kn} gibt für das Schaubild die Gleichung y = ${qt(kehr(m))}x an. Beurteile das Ergebnis.`, [opt(`Das stimmt nicht. Richtig ist y = ${qt(m)}x.`, true), opt('Das stimmt.', false, 'fkt-steigung-kehrwert'), opt(`Das stimmt nicht. Richtig ist y = ${qt(neg(m))}x.`, false, 'fkt-steigung-vorzeichen'), opt(`Das stimmt nicht. Richtig ist y = x + ${qt(m)}.`, false, 'fkt-m-b-vertauscht'), opt(`Das stimmt nicht. Richtig ist y = ${qt(neg(kehr(m)))}x.`, false, 'fkt-steigung-kehrwert')],
      H(n, 'Suche einen Gitterpunkt auf der Geraden. Teile seinen y-Wert durch seinen x-Wert.'), { bild: lbild(r, m, 0), nachweis: [URTEIL(false), BILD(m, 0), STEIG([0, 0], [m.n, m.z], m, 'option')] }); };
  const zuordnenProp = (n) => () => { const r = BEREICH.M, ms = dreiSteigungen(n);
    return zuordnen('Das Bild zeigt die Schaubilder von drei proportionalen Funktionen. Ordne jeder Geraden ihre Gleichung zu.', ms.map((m, i) => [`Gerade ${NAMEN[i]}`, gl(m, 0)]), H(n, 'Bestimme für jede Gerade die Steigung an einem Gitterpunkt.'), { bild: lbilder(r, ms.map((m) => [m, 0])), nachweis: ms.map((m, i) => BILD(m, 0, NAMEN[i])) }); };
  const aussagenProp = (n) => () => { const m = wahl([Q(-2), Q(3), Q(-3, 2), Q(5, 2), Q(-4)]), x = 2 * m.n, y = wert(mal(m, x));
    const l = [['Das Schaubild geht durch den Nullpunkt.', true], ['Wird x verdoppelt, dann verdoppelt sich auch y.', true], [`Das Schaubild geht durch den Punkt ${pt(x, y)}.`, true], [m.z < 0 ? 'Die Gerade fällt.' : 'Die Gerade steigt.', true], [`Das Schaubild schneidet die y-Achse bei ${qt(m)}.`, false, 'fkt-m-b-vertauscht'], [`Das Schaubild geht durch den Punkt ${pt(y, x)}.`, false, 'fkt-xy-vertauscht'], [m.z < 0 ? 'Die Gerade steigt.' : 'Die Gerade fällt.', false, 'fkt-steigung-vorzeichen']];
    const wahr = mische(l.filter((e) => e[1])).slice(0, wahl([2, 3])), falsch = mische(l.filter((e) => !e[1])).slice(0, 5 - wahr.length);
    return auswahl(`${INTRO(m, 0)} Kreuze alle richtigen Aussagen an.`, [...wahr, ...falsch].map(([t, r, fv]) => opt(t, r, fv)), H(n, 'Prüfe jede Aussage mit der Gleichung: Setze passende Zahlen für x ein.'), { mehrfach: true, nachweis: [WERT(m, 0, x, y, 'y', null), TEIL(liegt(m, 0, y, x, false)), FREI('y = mx: Gerade durch den Nullpunkt, Vorzeichen von m gibt die Richtung')] }); };
  const heftP2 = (n) => () => { const m = steigung(n, { art: 'bruch' });
    if (n === 'M') { const x = wahl([4, 6, 8, -4, -6]) * m.n / (m.n > 2 ? 2 : 1), y = wert(mal(m, x));
      if (!Number.isInteger(y) || !Number.isInteger(x)) return null;
      return zahl(`${INTRO(m, 0)} Im Heft: Zeichne das Schaubild mit dem Nullpunkt und einem Steigungsdreieck. Lies den y-Wert für x = ${zt(x)} ab und prüfe ihn mit einer Rechnung. Gib den y-Wert an.`, y, null, [[-y, 'fkt-steigung-vorzeichen'], [wert(mal(kehr(m), x)), 'fkt-steigung-kehrwert']], H(n, `Gehe vom Nullpunkt ${m.n} nach rechts und ${Math.abs(m.z)} nach ${m.z < 0 ? 'unten' : 'oben'}.`, `y = ${qt(m)} · ${kl(x)}`), { nachweis: [WERT(m, 0, x, y)] }); }
    const x = wahl([-2, 2, -3, 3]) * m.n, y = wert(mal(m, x)), x2 = wahl([5, 7, -5]) * m.n, y2 = wert(mal(m, x2));
    return zahl(`Im Heft: Das Schaubild einer proportionalen Funktion geht durch ${P('P', x, y)}. Stelle die Funktionsgleichung auf und berechne damit den y-Wert für x = ${zt(x2)}. Gib diesen y-Wert an.`, y2, null, [[-y2, 'fkt-steigung-vorzeichen'], [wert(mal(kehr(m), x2)), 'fkt-steigung-kehrwert']], H(n, 'Die Steigung ist der y-Wert von P geteilt durch seinen x-Wert. Die Gleichung lautet dann y = mx.'), { nachweis: [DURCH([0, 0], [x, y], m, 0), WERT(m, 0, x2, y2)] }); };

  sechs(P2, 'F', [glProp('F', 'bild', { dreieck: true }), tabProp('F'), zeichneProp('F'), glProp('F', 'tab'), glProp('F', 'bild'), zeichneProp('F', { gross: true })]);
  sechs(P2, 'G', [glProp('G', 'bild'), tabProp('G'), propOderNicht('G'), zeichneProp('G'), glProp('G', 'tab'), sachProp('G')]);
  sechs(P2, 'M', [glProp('M', 'bild', { art: 'bruch' }), glProp('M', 'punkt', { art: 'bruch' }), zeichneProp('M', { art: 'bruch' }), propOderNicht('M'), heftP2('M'), sachProp('M')]);
  sechs(P2, 'E', [fehlerProp('E'), zuordnenProp('E'), glProp('E', 'punkt', { art: 'bruch' }), aussagenProp('E'), heftP2('E'), sachProp('E')]);
}
