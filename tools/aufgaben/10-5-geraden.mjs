// Aufgaben zu 10.5.1 „Lineare Funktionen“ (L1, L2) nach ADR 0090.
// L1: Steigung und y-Achsenabschnitt an Gleichung und Schaubild, Gerade zeichnen, Werte ablesen und berechnen.
// L2: Geradengleichung aus Punkt und Steigung, aus zwei Punkten, parallel und senkrecht; ab M Abstand zweier Punkte und Steigungswinkel
// (mit Taschenrechner, auf eine Stelle gerundet).
// F und G wiederholen Klasse 8 Kapitel 3 (F erster Quadrant und natürliche Zahlen, G ganze Zahlen), M und E rechnen auf Prüfungsniveau.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, H, S as T8, einfach, zt, qt, kl, dt, gl, rhs, pt, P, luecken, punkte, zeichne, karten,
  lueckenGl, termGl, termZahl, ks, lbild, lbilder, gerade, dreieck, dreieckPlatz, passt, steigung, mbBild, kehr, PKT,
  Q, q, fx, mal, neg, ganz, wert, gleich, minus, plus, durch, BEREICH, FREI, URTEIL, WERT, BILD, STEIG, PAR, SENK, PUNKTE, liegt, fremdesBeispiel } from './8-3-funktionen.mjs';
import { zahl as zahlD } from './9-5-gemeinsam.mjs';
import { S8, TR, runde, klar, dz, EINE, ZWEI, ABSTAND, WINKEL, abstand, winkel, AW, WS } from './10-5-gemeinsam.mjs';

const L1 = '10.5.1-L1', L2 = '10.5.1-L2';
const MB = 'fkt-m-b-vertauscht', SV = 'fkt-steigung-vorzeichen', SK = 'fkt-steigung-kehrwert', BX = 'fkt-b-x-achse', KV = 'koord-vorzeichen', GG = 'fkt-grundgebuehr-vergessen',
  SF = 'sach-falsche-rechnung', FV = 'sach-frage-verfehlt', SP = 'senkrecht-parallel-verwechselt', NV = 'fkt-senkrecht-nur-vorzeichen', VV = 'vorzeichen-vergessen';
const TEIL = (e) => ({ ...e, teil: true });
const richtung = (m) => (wert(m) < 0 ? 'unten' : 'oben');
const mbL = (n, o = {}) => mbBild(n, { nichtNull: true, ...o });
const INTRO = (m, b) => `Eine Gerade hat die Gleichung ${gl(m, b)}.`;
const lk = (loesung, fehler = []) => ({ loesung, typischeFehler: fehler.filter(([w], i, l) => Number.isInteger(w) && w !== loesung && l.findIndex(([x]) => x === w) === i).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })) });
const zahlI = (text, loesung, einheit, fehler, hilfen, extra) => ({ format: 'zahl', text, loesung, ...(einheit ? { einheit } : {}), typischeFehler: lk(loesung, fehler).typischeFehler, hilfen, ...extra });
const imGitter = (r, [x, y], rand = 0) => x >= r.x0 + rand && x <= r.x1 - rand && y >= r.y0 + rand && y <= r.y1 - rand;

export function geraden10() {
  // ================= L1: Steigung und y-Achsenabschnitt =================
  const HZ = (n, m, b) => H(n, 'Beginne auf der y-Achse beim y-Achsenabschnitt. Gehe von dort mit dem Steigungsdreieck weiter.', `Starte im Punkt ${pt(0, b)}.`, `Gehe von ${pt(0, b)} aus ${m.n} nach rechts und ${Math.abs(m.z)} nach ${richtung(m)}.`);
  const HMB = (n, m) => H(n, 'Die Steigung m ist die Zahl vor dem x. Der y-Achsenabschnitt b steht ohne x.', fremdesBeispiel([m.z], ['Bei y = 2x + 3 ist m = 2 und b = 3.', 'Bei y = 4x + 1 ist m = 4 und b = 1.']), `Vor dem x steht ${m.z === 1 ? 'keine Zahl. Dann ist m = 1' : m.z === -1 ? 'nur ein Minus. Dann ist m = −1' : zt(m.z)}.`);
  // m und b aus der Gleichung nennen (F mit Bild).
  const mbNennen = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n, { art: 'ganz' });
    if (m.z === b.z) return null;
    return luecken(Z(INTRO(m, b), 'Ergänze.', 'Steigung: m = {{m}}', 'y-Achsenabschnitt: b = {{b}}'), { m: lk(m.z, [[b.z, MB]]), b: lk(b.z, [[m.z, MB]]) }, HMB(n, m),
      { ...(n === 'F' ? { bild: lbild(r, m, b) } : {}), nachweis: [{ art: 'lueckengl', m: qt(m), b: qt(b) }] }); };
  // Den Schnittpunkt mit der y-Achse markieren.
  const bMarkieren = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n);
    return punkte(T8(n, 'Die Gerade schneidet die y-Achse in einem Punkt.', 'Markiere diesen Punkt.'), ks(r, { linien: [gerade(m, b, r)] }), [[0, b.z]], [[[[b.z, 0]], BX], ...(ganz(m) ? [[[[0, m.z]], MB]] : [])],
      H(n, 'Die y-Achse ist die Achse nach oben. Dort ist x = 0.', 'Suche den Punkt, an dem die Gerade die Achse nach oben trifft.', `Der Punkt ist ${pt(0, b)}.`), { nachweis: [PUNKTE([[0, b.z]], m, b)] }); };
  // Gerade zeichnen.
  const zeichneL = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), text = o.dezimal ? `y = ${dt(m)}x ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)}` : gl(m, b);
    if (o.dezimal && m.n !== 2 && m.n !== 4) return null;
    return zeichne(T8(n, `Eine Gerade hat die Gleichung ${text}.`, 'Zeichne die Gerade.', 'Tippe dazu zwei Punkte der Geraden an.'), r, {}, m, b,
      [...(ganz(m) ? [[b, m, MB]] : []), [neg(m), b, SV], ...(ganz(m) && Math.abs(m.z) === 1 ? [] : [[kehr(m), b, SK]]), [m, neg(mal(m, b)), BX]], HZ(n, m, b)); };
  // Steigungsdreieck in Worten.
  const schritte = (n) => () => { const [m, b] = mbL(n, { art: 'ganz' }), r = BEREICH[n];
    if (m.z === b.z) return null;
    return luecken(Z(INTRO(m, b), 'So zeichnest du die Gerade.', 'Ergänze.', 'Starte auf der y-Achse bei {{b}}.', `Gehe dann 1 nach rechts und {{h}} nach ${richtung(m)}.`), { b: lk(b.z, [[m.z, MB]]), h: lk(Math.abs(m.z), [[b.z, MB]]) },
      H(n, 'Der y-Achsenabschnitt sagt dir den Start. Die Steigung sagt dir den Weg.', fremdesBeispiel([m.z, b.z, 1], ['Bei y = 2x + 3 startest du bei 3. Dann gehst du 1 nach rechts und 2 nach oben.', 'Bei y = 4x + 5 startest du bei 5. Dann gehst du 1 nach rechts und 4 nach oben.', 'Bei y = 3x + 6 startest du bei 6. Dann gehst du 1 nach rechts und 3 nach oben.']), `Der y-Achsenabschnitt ist ${zt(b.z)}.`),
      { ...(n === 'F' ? { bild: lbild(r, m, b) } : {}), nachweis: [WERT(m, b, 0, b, 'y', { luecke: 'b' }), STEIG([0, b.z], [1, b.z + m.z], m, null), FREI('1 nach rechts, |m| nach oben oder unten')] }); };
  // Schaubild zur Gleichung ankreuzen.
  const kartenL = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), anzahl = einfach(n) ? 3 : 4;
    const falsch = mische([[ganz(m) ? b : null, ganz(m) ? m : null, MB], [neg(m), b, SV], [m, neg(b), KV], [m, neg(mal(m, b)), BX], [kehr(m), b, SK]])
      .filter(([mm, bb], i, l) => mm && q(mm).z !== 0 && !(gleich(mm, m) && gleich(bb, b)) && (n !== 'F' || (q(mm).z > 0 && q(bb).z >= 0)) && ganz(bb) && passt(mm, bb, r) && l.findIndex(([u, v]) => u && gleich(u, mm) && gleich(v, bb)) === i).slice(0, anzahl - 1);
    if (falsch.length < anzahl - 1) return null;
    const namen = mische(['A', 'B', 'C', 'D'].slice(0, anzahl));
    return karten(T8(n, INTRO(m, b), 'Kreuze das passende Schaubild an.'), [[namen[0], lbild(r, m, b), true], ...falsch.map(([mm, bb, fv], i) => [namen[i + 1], lbild(r, mm, bb), false, fv])],
      H(n, 'Prüfe zuerst den y-Achsenabschnitt: Wo trifft die Gerade die y-Achse?', 'Prüfe dann die Steigung mit einem Steigungsdreieck.', `Die Gerade geht durch ${pt(0, b)}.`),
      { nachweis: [FREI(`Bild ${namen[0]} zeigt ${gl(m, b)}`), ...falsch.map(([mm, bb]) => TEIL(liegt(mm, bb, 1, fx(m, b, 1), gleich(fx(mm, bb, 1), fx(m, b, 1)))))] }); };
  // m und b am Bild mit Steigungsdreieck ablesen.
  const ablesenMB = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n, { art: 'ganz' }), von = dreieckPlatz(m, b, r, 1);
    if (von == null || m.z === b.z) return null;
    return luecken(Z('Das Bild zeigt eine Gerade mit Steigungsdreieck.', 'Lies ab.', 'Steigung: m = {{m}}', 'y-Achsenabschnitt: b = {{b}}'), { m: lk(m.z, [[b.z, MB], [-m.z, SV]]), b: lk(b.z, [[m.z, MB]]) },
      H(n, 'Gehe am Steigungsdreieck 1 nach rechts. Zähle dann die Kästchen nach oben oder unten. b liest du an der y-Achse ab.', '1 nach rechts und 3 nach oben heißt: Die Steigung ist 3.', `Die Gerade trifft die y-Achse bei ${zt(b.z)}.`),
      { bild: lbild(r, m, b, { dreiecke: [dreieck(m, b, von, 1, 'beide')] }), nachweis: [BILD(m, b), { art: 'lueckengl', m: qt(m), b: qt(b) }] }); };
  // Steigung aus zwei Punkten im Bild.
  const steigungPunkte = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n, { art: n === 'G' ? 'ganz' : undefined }), dx = q(m).n * wahl([1, 2]), x1 = suche(() => zz(r.x0 + 1, r.x1 - 1 - dx), () => true), p1 = [x1, fx(m, b, x1)], p2 = [x1 + dx, fx(m, b, x1 + dx)];
    if (![p1[1], p2[1]].every(ganz) || !imGitter(r, [x1, p1[1].z], 1) || !imGitter(r, [x1 + dx, p2[1].z], 1) || x1 === 0) return null;
    const A = [x1, p1[1].z], B = [x1 + dx, p2[1].z];
    return zahlI(T8(n, `Die Gerade geht durch die Punkte ${P('A', ...A)} und ${P('B', ...B)}.`, 'Berechne ihre Steigung m.'), m.z, null, [[-m.z, SV], [b.z, MB]],
      H(n, 'Die Steigung ist der Unterschied der y-Werte geteilt durch den Unterschied der x-Werte.', 'A(1|3) und B(3|7): m = (7 − 3) : (3 − 1) = 2.', `m = (${zt(B[1])} − ${kl(A[1])}) : (${zt(B[0])} − ${kl(A[0])}) = ${zt(m.z)}`),
      { bild: lbild(r, m, b, { punkte: [PKT('A', ...A), PKT('B', ...B)] }), nachweis: [STEIG(A, B, m), BILD(m, b)] }); };
  // Punkt mit einem x-Wert auf der Geraden markieren.
  const punktAuf = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n, { art: 'ganz' }), x = suche(() => zz(r.x0 + 1, r.x1 - 1), (v) => v !== 0), y = fx(m, b, x);
    if (!imGitter(r, [x, y.z], 1) || !imGitter(r, [y.z, x]) || y.z === x) return null;
    return punkte(T8(n, INTRO(m, b), `Markiere den Punkt der Geraden mit dem x-Wert ${zt(x)}.`), ks(r, { linien: [gerade(m, b, r)] }), [[x, y.z]], [[[[y.z, x]], 'fkt-xy-vertauscht'], [[[x, fx(neg(m), b, x).z]], SV]].filter(([[p]]) => imGitter(r, p)),
      H(n, 'Setze den x-Wert in die Gleichung ein. Dann hast du den y-Wert.', 'Bei y = 2x + 1 und x = 3 ist y = 2 · 3 + 1 = 7.', `y = ${zt(m.z)} · ${kl(Q(x))} ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)} = ${zt(y.z)}`), { nachweis: [WERT(m, b, x, y, 'y', null), PUNKTE([[x, y.z]], m, b)] }); };
  // Steigung aus zwei Punkten als Bruch (M).
  const steigungBruch = (n) => () => { const m = steigung('M', { art: 'bruch' }), b = Q(zz(-4, 4)), x1 = zz(-4, 3), k = wahl([1, 2]), x2 = x1 + q(m).n * k, y1 = fx(m, b, x1), y2 = fx(m, b, x2);
    if (!ganz(y1) || !ganz(y2) || x1 === 0) return null;
    return termZahl(`Eine Gerade geht durch ${P('A', x1, y1.z)} und ${P('B', x2, y2.z)}. Berechne ihre Steigung m. Du darfst einen Bruch eingeben.`, 'm =', m, [[kehr(m), SK], [neg(m), SV]],
      H(n, 'Teile den Unterschied der y-Werte durch den Unterschied der x-Werte. Ziehe beide Male in derselben Reihenfolge ab.', `m = (${zt(y2.z)} − ${kl(y1)}) : (${zt(x2)} − ${kl(Q(x1))})`), { nachweis: [STEIG([x1, y1.z], [x2, y2.z], m)] }); };
  // Gleichung aus dem Bild (M: Steigung als Bruch).
  const glAusBildT = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o);
    return termGl(T8(n, 'Das Bild zeigt eine Gerade.', 'Gib ihre Gleichung an.'), m, b, [...(ganz(m) ? [[b, m, MB]] : []), [kehr(m), b, SK], [neg(m), b, SV], [m, neg(b), KV]],
      H(n, 'Lies zuerst b an der y-Achse ab. Bestimme dann m mit einem Steigungsdreieck.', `Von ${pt(0, b)} aus geht es ${q(m).n} nach rechts und ${Math.abs(q(m).z)} nach ${richtung(m)}.`), { bild: lbild(r, m, b), nachweis: [BILD(m, b)] }); };
  // Gleichung nach y umformen.
  const umformen = (n) => () => { const m = Q(wahl([-3, -2, 2, 3, 4])), b = Q(wahl([-4, -3, -1, 1, 2, 5])), k = wahl([2, 3, 4]);
    const zeile = n === 'M' ? `${k}y = ${rhs(Q(k * m.z), Q(k * b.z))}` : m.z < 0 ? `${-m.z * k}x + ${k}y = ${zt(k * b.z)}` : `${k}y − ${m.z * k}x = ${zt(k * b.z)}`;
    return luecken(`Eine Gerade hat die Gleichung ${zeile}. Forme die Gleichung nach y um. Ergänze dann: Steigung m = {{m}}, y-Achsenabschnitt b = {{b}}.`, { m: lk(m.z, [[m.z * k, SF], [-m.z, VV]]), b: lk(b.z, [[b.z * k, SF]]) },
      H(n, n === 'M' ? `Teile beide Seiten der Gleichung durch ${k}. Dann steht y allein.` : `Bringe zuerst den Summanden mit x auf die andere Seite. Teile dann durch ${k}.`, `Nach dem Umformen steht da: ${gl(m, b)}.`),
      { nachweis: [{ art: 'lueckengl', m: qt(m), b: qt(b) }, `${k} · ${kl(m)} = ${zt(k * m.z)}`, `${k} · ${kl(b)} = ${zt(k * b.z)}`] }); };
  // Nullstelle der Geraden: y = 0.
  const nullstelleG = (n) => () => { const m = Q(wahl([-4, -2, 2, 4, -3, 3])), x0 = Q(wahl([-7, -5, -3, -1, 1, 3, 5, 7]), 2), b = neg(mal(m, x0));
    if (!ganz(b) || b.z === 0) return null;
    return zahlD(`${INTRO(m, b)} Berechne die Stelle, an der sie die x-Achse schneidet.`, wert(x0), [[wert(neg(x0)), VV], [wert(mal(m, b)), BX], [-b.z, SF]],
      H(n, 'Auf der x-Achse ist y = 0. Setze y = 0 und löse nach x auf.', `Setze y = 0. Dann ist ${rhs(m, 0)} = ${zt(-b.z)}.`), { nachweis: [WERT(m, b, x0, 0, 'x')] }); };
  // Tarif als Gerade: Grundgebühr und Preis je Einheit.
  const TARIF = [['Ein Handytarif kostet im Monat', 'Grundgebühr', 'je Minute', 'Minuten telefoniert', [10, 20, 5], [8, 9, 6]], ['Ein Taxi kostet', 'Grundgebühr', 'je Kilometer', 'Kilometer gefahren', [2, 2, 1], [4, 3, 5]], ['Eine Kletterhalle kostet im Monat', 'Grundbeitrag', 'je Besuch', 'Besuche', [3, 4, 5], [12, 15, 20]]];
  const tarif = (n) => () => { const [satz, grund, je, menge, ps, bs] = wahl(TARIF), cent = wahl(ps), m = satz.startsWith('Ein Handy') ? Q(cent, 100) : Q(cent), b = Q(wahl(bs)), x = wahl(satz.startsWith('Ein Handy') ? [40, 60, 80, 120, 150] : [5, 8, 12, 15]), y = fx(m, b, x);
    const pm = satz.startsWith('Ein Handy') ? `${dt(m)} €` : `${zt(m.z)} €`;
    return zahlD(`${satz} ${zt(b.z)} € ${grund} und ${pm} ${je}. Stelle die Gleichung für die Kosten y in € auf (x: ${menge}). Berechne die Kosten für ${x} ${menge.split(' ')[0]}.`, wert(y), [[wert(mal(m, x)), GG], [wert(plus(m, b)) * x, SF], [b.z + x, SF]],
      H(n, 'Die Grundgebühr ist der y-Achsenabschnitt b, der Preis je Einheit die Steigung m.', `y = ${dt(m)}x + ${zt(b.z)}. Setze x = ${x} ein.`), { einheit: '€', nachweis: [WERT(m, b, x, y)] }); };
  // E: b über einen Punkt bestimmen.
  const parameterB = (n) => () => { const m = Q(wahl([-3, -2, 2, 3])), b = Q(wahl([-5, -3, -1, 2, 4, 6])), x = wahl([-3, -2, 2, 3]), y = fx(m, b, x);
    return zahlI(`Die Gerade y = ${rhs(m, 0)} + b geht durch den Punkt ${P('P', x, y.z)}. Bestimme b.`, b.z, null, [[y.z, FV], [y.z + m.z * x, VV], [-b.z, VV]],
      H(n, 'Setze die Koordinaten von P für x und y ein. Löse dann nach b auf.'), { nachweis: [WERT(m, b, x, y, 'b')] }); };
  // E: m über einen Punkt bestimmen.
  const parameterM = (n) => () => { const b = Q(wahl([-4, -2, 1, 3, 5])), m = Q(wahl([-3, -2, -1, 2, 3, 4]), wahl([1, 2])), x = wahl([2, 4, -2, -4, 6]), y = fx(m, b, x);
    if (!ganz(y) || !ganz(m) && Math.abs(x) % 2) return null;
    return zahlD(`Die Gerade y = mx ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)} geht durch den Punkt ${P('P', x, y.z)}. Bestimme die Steigung m.`, wert(m), [[wert(durch(y, Q(x))), 'sach-schritt-vergessen'], [wert(durch(plus(y, b), Q(x))), VV], [wert(durch(Q(x), minus(y, b))), SK]],
      H(n, 'Setze x und y von P ein. Bringe b auf die andere Seite und teile durch x.'), { nachweis: [WERT(m, b, x, y, 'm')] }); };
  // E: Zeichnung beurteilen (b auf der x-Achse abgetragen).
  const bFehler = (n) => () => { const m = Q(wahl([1, 2, -1, -2])), b = Q(wahl([2, 3, -2, -3])), r = BEREICH.M, b2 = neg(mal(m, b)), kn = kind();
    if (!passt(m, b2, r)) return null;
    return auswahl(`${kn} soll die Gerade ${gl(m, b)} zeichnen. Das Bild zeigt die Zeichnung. Beurteile die Zeichnung.`, [opt(`Die Zeichnung ist falsch. Der Wert ${zt(b.z)} wurde auf der x-Achse abgetragen statt auf der y-Achse.`, true), opt('Die Zeichnung ist richtig.', false, BX), opt('Die Zeichnung ist falsch. Die Steigung hat das falsche Vorzeichen.', false, SV), opt('Die Zeichnung ist falsch. Steigung und y-Achsenabschnitt sind vertauscht.', false, MB)],
      H(n, 'Lies am Bild ab, wo die Gerade die y-Achse schneidet. Vergleiche mit b in der Gleichung.'), { bild: lbild(r, m, b2), nachweis: [BILD(m, b2), WERT(m, b2, b, 0, 'y', null), FREI('Die Gerade geht durch (b|0) statt durch (0|b)')] }); };
  // E: Steigung als Δx : Δy berechnet.
  const steigungFehler = (n) => () => { const m = Q(wahl([2, 3, -2, -3, 4]), wahl([1, 1, 3])), x1 = zz(-3, 2), x2 = x1 + q(m).n * 2, y1 = zz(-3, 3), y2 = y1 + 2 * q(m).z, kn = kind();
    if (gleich(kehr(m), m) || x1 === 0) return null;
    return auswahl(`${kn} berechnet die Steigung der Geraden durch ${P('A', x1, y1)} und ${P('B', x2, y2)} so: m = (${zt(x2)} − ${kl(Q(x1))}) : (${zt(y2)} − ${kl(Q(y1))}) = ${qt(kehr(m))}. Beurteile die Rechnung.`,
      [opt(`Falsch. Oben steht der Unterschied der y-Werte, unten der der x-Werte. Richtig ist m = ${qt(m)}.`, true), opt('Richtig. Die Rechnung stimmt.', false, SK), opt(`Falsch. Richtig ist m = ${qt(neg(kehr(m)))}.`, false, SV), opt(`Falsch. Richtig ist m = ${qt(neg(m))}.`, false, SV)].filter((o, i, l) => l.findIndex((x) => x.text === o.text) === i),
      H(n, 'Die Steigung ist Δy : Δx, also der Unterschied der y-Werte geteilt durch den Unterschied der x-Werte.'), { nachweis: [URTEIL(false), STEIG([x1, y1], [x2, y2], m, 'option')] }); };
  // E: Aussagen über eine Gerade.
  const aussagenL1 = (n) => () => { const m = Q(wahl([-3, -2, 2, 3])), b = Q(wahl([-4, -2, 1, 3, 5].filter((x) => x !== m.z))), y1 = fx(m, b, 1).z, x0 = durch(neg(b), m);
    const l = [[`Die Gerade schneidet die y-Achse im Punkt ${pt(0, b)}.`, true], [m.z < 0 ? 'Die Gerade fällt.' : 'Die Gerade steigt.', true], [`Die Gerade geht durch den Punkt ${pt(1, y1)}.`, true],
      [`Die Gerade schneidet die y-Achse im Punkt ${pt(b, 0)}.`, false, BX], [`Die Gerade hat die Steigung ${zt(b.z)}.`, false, MB], ['Die Gerade geht durch den Nullpunkt.', false, GG], [m.z < 0 ? 'Die Gerade steigt.' : 'Die Gerade fällt.', false, SV]];
    const wahr = mische(l.filter((e) => e[1])).slice(0, wahl([2, 3])), falsch = mische(l.filter((e) => !e[1])).slice(0, 5 - wahr.length);
    return auswahl(`${INTRO(m, b)} Kreuze alle richtigen Aussagen an.`, [...wahr, ...falsch].map(([t, r, fv]) => opt(t, r, fv)), H(n, 'Lies m und b aus der Gleichung ab. Prüfe damit jede Aussage.'),
      { mehrfach: true, nachweis: [WERT(m, b, 0, b, 'y', null), WERT(m, b, 1, y1, 'y', null), TEIL(liegt(m, b, b, 0, gleich(fx(m, b, b), Q(0)))), FREI(`m gibt die Richtung, b den Schnittpunkt mit der y-Achse; die Nullstelle ist ${qt(x0)}`)] }); };
  // E: b so wählen, dass die Nullstelle an einer Stelle liegt.
  const bNullstelle = (n) => () => { const m = Q(wahl([-3, -2, 2, 3, 4])), x0 = wahl([-4, -3, -2, 2, 3, 5]), b = neg(mal(m, x0));
    return zahlI(`Die Gerade y = ${rhs(m, 0)} + b soll die x-Achse an der Stelle x = ${zt(x0)} schneiden. Bestimme b.`, b.z, null, [[-b.z, VV], [x0, BX], [m.z * x0, VV]],
      H(n, 'An der Nullstelle ist y = 0. Setze x und y = 0 ein und löse nach b auf.'), { nachweis: [WERT(m, b, x0, 0, 'b')] }); };

  S8(L1, 'F', [mbNennen('F'), bMarkieren('F'), schritte('F'), zeichneL('F'), kartenL('F'), ablesenMB('F')]);
  S8(L1, 'G', [mbNennen('G'), zeichneL('G'), ablesenMB('G'), steigungPunkte('G'), kartenL('G'), punktAuf('G')]);
  S8(L1, 'M', [zeichneL('M', { art: 'bruch' }), steigungBruch('M'), glAusBildT('M', { art: 'bruch' }), umformen('M'), nullstelleG('M'), tarif('M')]);
  S8(L1, 'E', [parameterB('E'), bFehler('E'), steigungFehler('E'), aussagenL1('E'), parameterM('E'), bNullstelle('E')]);

  // ================= L2: Geradengleichungen aufstellen =================
  const HG = (n, m, b) => H(n, 'Lies zuerst den y-Achsenabschnitt b an der y-Achse ab. Bestimme dann die Steigung m mit einem Steigungsdreieck.', `Die Gerade schneidet die y-Achse bei ${qt(b)}.`, `Von ${pt(0, b)} aus geht es ${q(m).n} nach rechts und ${Math.abs(q(m).z)} nach ${richtung(m)}.`);
  const glL = (n, text, m, b, hilfen, extra) => (einfach(n) ? lueckenGl(text, m, b, [[b.z, MB], [-m.z, SV]], [[Math.abs(m.z), MB]], hilfen, extra)
    : termGl(text, m, b, [...(ganz(m) ? [[b, m, MB]] : []), [kehr(m), b, SK], [neg(m), b, SV], [m, neg(b), KV]], hilfen, extra));
  const glT = (n, ...saetze) => (einfach(n) ? Z(...saetze, 'Ergänze die Gleichung.') : `${saetze.join(' ')} Gib die Gleichung an.`);
  // Gleichung aus dem Bild (F und G mit Lücken).
  const ausBild = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), von = o.dreieck ? dreieckPlatz(m, b, r, 1) : null;
    if (o.dreieck && von == null) return null;
    return glL(n, glT(n, 'Das Bild zeigt eine Gerade.'), m, b, HG(n, m, b), { bild: lbild(r, m, b, o.dreieck ? { dreiecke: [dreieck(m, b, von, 1, 'beide')] } : {}), nachweis: [BILD(m, b)] }); };
  // Punkt und Steigung: b ausrechnen.
  const punktSteigung = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), x = suche(() => zz(1, n === 'F' ? 4 : 3), () => true) * (n === 'F' ? 1 : wahl([1, -1])) * q(m).n, y = fx(m, b, x);
    if (!ganz(y) || (n === 'F' && (y.z + m.z > r.y1 - 1 || x + 1 > r.x1 - 1)) || Math.abs(y.z) > 12) return null;
    const mt = q(m).n === 1 ? zt(m.z) : qt(m);
    return glL(n, glT(n, `Eine Gerade hat die Steigung ${mt}.`, `Sie geht durch den Punkt ${P('P', x, y.z)}.`), m, b,
      H(n, 'Setze m und die Koordinaten von P in y = mx + b ein. Löse dann nach b auf.', fremdesBeispiel([m.z, x, y.z], ['m = 2 und P(1|5): 2 · 1 + b = 5, also b = 3.', 'm = 3 und P(2|7): 3 · 2 + b = 7, also b = 1.', 'm = 4 und P(1|9): 4 · 1 + b = 9, also b = 5.']), `${qt(m)} · ${kl(Q(x))} + b = ${zt(y.z)}`),
      { ...(n === 'F' ? { bild: { art: 'gitter', ...ks(r, { punkte: [PKT('P', x, y.z)], dreiecke: [dreieck(m, b, x, 1, 'beide')] }) } } : {}), nachweis: [WERT(m, b, x, y, 'y', null), { art: 'durch', p: [x, y.z], q: [x + q(m).n, fx(m, b, x + q(m).n).z], m: qt(m), b: qt(b) }] }); };
  // Zwei Punkte: Steigung und b ausrechnen.
  const zweiPunkte = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), x1 = zz(n === 'F' ? 1 : -3, 3), x2 = x1 + q(m).n * wahl(n === 'F' ? [1, 2] : [1, 2, 3]), y1 = fx(m, b, x1), y2 = fx(m, b, x2);
    if (!ganz(y1) || !ganz(y2) || x1 === 0 || (n === 'F' && (y1.z > r.y1 || y2.z > r.y1 || x2 > r.x1)) || Math.abs(y2.z) > 14) return null;
    return glL(n, glT(n, `Eine Gerade geht durch ${P('A', x1, y1.z)} und ${P('B', x2, y2.z)}.`), m, b,
      H(n, 'Berechne zuerst die Steigung m = (y₂ − y₁) : (x₂ − x₁). Setze dann m und einen Punkt in y = mx + b ein.', fremdesBeispiel([x1, y1.z, x2, y2.z], ['A(1|3), B(3|7): m = 4 : 2 = 2. Dann 2 · 1 + b = 3, also b = 1.', 'A(2|8), B(4|14): m = 6 : 2 = 3. Dann 3 · 2 + b = 8, also b = 2.', 'A(1|6), B(2|10): m = 4 : 1 = 4. Dann 4 · 1 + b = 6, also b = 2.']),
        `m = (${zt(y2.z)} − ${kl(y1)}) : (${zt(x2)} − ${kl(Q(x1))}) = ${qt(m)}`),
      { ...(n === 'F' ? { bild: { art: 'gitter', ...ks(r, { punkte: [PKT('A', x1, y1.z), PKT('B', x2, y2.z)] }) } } : {}), nachweis: [{ art: 'durch', p: [x1, y1.z], q: [x2, y2.z], m: qt(m), b: qt(b) }, STEIG([x1, y1.z], [x2, y2.z], m, null)] }); };
  // Parallel zu g durch P.
  const parallel = (n, o = {}) => () => { const r = BEREICH[n], [m, b] = mbL(n, o), b2 = Q(suche(() => (n === 'F' ? zz(0, 5) : zz(-5, 5)), (v) => v !== b.z)), x = (n === 'F' ? zz(1, 3) : wahl([-2, -1, 1, 2])) * q(m).n, y = fx(m, b2, x);
    if (!ganz(y) || (n === 'F' && y.z > r.y1) || Math.abs(y.z) > 10) return null;
    const mit = einfach(n) && passt(m, b, r) && imGitter(r, [x, y.z], 1);
    if (n === 'F' && !mit) return null;
    return glL(n, glT(n, `Die Gerade g hat die Gleichung ${gl(m, b)}.`, `Die Gerade h ist parallel zu g und geht durch ${P('P', x, y.z)}.`).replace('Ergänze die Gleichung.', 'Ergänze die Gleichung von h.').replace('Gib die Gleichung an.', 'Gib die Gleichung von h an.'), m, b2,
      H(n, 'Parallele Geraden haben dieselbe Steigung. Bestimme b mit dem Punkt P.', fremdesBeispiel([m.z, x, y.z], ['g: y = 2x + 1 und P(1|5): h hat m = 2. 2 · 1 + b = 5, also b = 3.', 'g: y = 3x + 2 und P(2|9): h hat m = 3. 3 · 2 + b = 9, also b = 3.', 'g: y = 4x + 1 und P(1|7): h hat m = 4. 4 · 1 + b = 7, also b = 3.']), `h hat die Steigung ${qt(m)}. ${qt(m)} · ${kl(Q(x))} + b = ${zt(y.z)}`),
      { ...(mit ? { bild: lbild(r, m, b, { punkte: [PKT('P', x, y.z)] }) } : {}), nachweis: [PAR(m, m), WERT(m, b2, x, y, 'y', null)] }); };
  // Senkrecht zu g durch P (ab M mit m₁ · m₂ = −1).
  const senkrecht = (n, o = {}) => () => { const m = wahl(o.m ?? [Q(2), Q(-2), Q(1, 2), Q(-1, 2), Q(3), Q(-1, 3), Q(2, 3), Q(-3, 2), Q(3, 4)]), b = Q(zz(-4, 4)), ms = neg(kehr(m)), x = wahl([-2, -1, 1, 2, 3]) * q(ms).n, b2 = Q(zz(-4, 5)), y = fx(ms, b2, x);
    if (!ganz(y)) return null;
    return termGl(`Die Gerade g hat die Gleichung ${gl(m, b)}. Die Gerade h steht senkrecht auf g und geht durch ${P('P', x, y.z)}. Gib die Gleichung von h an.`, ms, b2, [[kehr(m), b2, NV], [neg(m), b2, NV], [m, b2, SP]].map(([mm, bb, fv]) => [mm, minus(y, mal(mm, x)), fv]),
      H(n, 'Für senkrechte Geraden gilt m₁ · m₂ = −1. Die Steigung von h ist also −1 : m. Bestimme b mit dem Punkt P.', `h hat die Steigung ${qt(ms)}, denn ${kl(m)} · ${kl(ms)} = −1.`), { nachweis: [SENK(m, ms), WERT(ms, b2, x, y, 'y', null)] }); };
  // Zeichnen: Gerade durch zwei Punkte (F, G).
  const zeichneDurch = (n) => () => { const r = BEREICH[n], [m, b] = mbL(n, { art: 'ganz' }), x1 = n === 'F' ? zz(0, 2) : zz(-3, 1), x2 = x1 + wahl([2, 3]), y1 = fx(m, b, x1), y2 = fx(m, b, x2);
    if (!imGitter(r, [x1, y1.z], 1) || !imGitter(r, [x2, y2.z], 1)) return null;
    const a = zeichne(T8(n, `Die Gerade g geht durch ${P('A', x1, y1.z)} und ${P('B', x2, y2.z)}.`, 'Zeichne g.', 'Tippe dazu zwei Punkte der Geraden an.'), r, {}, m, b, [[neg(m), b, SV], [m, neg(b), KV]],
      H(n, 'Markiere zuerst die beiden Punkte. Die Gerade geht durch beide.', 'Gehe für A auf der x-Achse zum x-Wert und dann nach oben oder unten zum y-Wert.', `A liegt bei ${pt(x1, y1)}.`));
    return a && { ...a, nachweis: [...a.nachweis, { art: 'durch', p: [x1, y1.z], q: [x2, y2.z], m: qt(m), b: qt(b) }] }; };
  // Liegt C auf der Geraden durch A und B?
  const aufGerade = (n) => () => { const [m, b] = mbL(n, { art: 'ganz' }), x1 = zz(-2, 1), x2 = x1 + 2, x3 = suche(() => zz(-4, 5), (v) => v !== x1 && v !== x2), drauf = wahl([true, false]), y3 = fx(m, b, x3).z + (drauf ? 0 : wahl([-1, 1, 2]));
    const A = [x1, fx(m, b, x1).z], B = [x2, fx(m, b, x2).z];
    return auswahl(T8(n, `Eine Gerade geht durch ${P('A', ...A)} und ${P('B', ...B)}.`, `Der Punkt ${P('C', x3, y3)} soll auch auf dieser Geraden liegen.`, 'Prüfe das mit einer Rechnung.'),
      [opt(drauf ? `Ja. Die Gerade ist ${gl(m, b)}, und ${zt(m.z)} · ${kl(Q(x3))} ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)} = ${zt(y3)}.` : `Nein. Die Gerade ist ${gl(m, b)}, und ${zt(m.z)} · ${kl(Q(x3))} ${b.z < 0 ? '−' : '+'} ${Math.abs(b.z)} = ${zt(fx(m, b, x3).z)}.`, true),
        opt(drauf ? `Nein. Die Gerade ist ${gl(neg(m), b)}.` : `Ja. Die Gerade ist ${gl(m, Q(y3 - m.z * x3))}.`, false, drauf ? SV : SF), opt(drauf ? 'Nein. C liegt nicht zwischen A und B.' : 'Ja. C liegt neben A und B.', false, FV)],
      H(n, 'Stelle zuerst die Gleichung der Geraden auf. Setze dann den x-Wert von C ein und vergleiche.', 'A(0|1) und B(2|5): m = 4 : 2 = 2, also y = 2x + 1.', `Die Gerade ist ${gl(m, b)}.`),
      { nachweis: [{ art: 'durch', p: A, q: B, m: qt(m), b: qt(b) }, liegt(m, b, x3, y3, drauf), URTEIL(drauf)] }); };
  // Abstand zweier Punkte (M, E).
  const abstandPkt = (n) => () => { const A = [zz(-4, 3), zz(-3, 4)], B = [A[0] + wahl([2, 3, 4, 5, 6]) * wahl([1, -1]), A[1] + wahl([1, 2, 3, 4, 5]) * wahl([1, -1])], d = abstand(A, B), dx = Math.abs(B[0] - A[0]), dy = Math.abs(B[1] - A[1]);
    if (!klar(d, 1) || Number.isInteger(d) || dx === dy) return null;
    return TR(zahlD(`Berechne den Abstand der Punkte ${P('A', ...A)} und ${P('B', ...B)} (1 Einheit = 1 cm). ${EINE}`, runde(d, 1), [[dx * dx + dy * dy, AW], [dx + dy, AW], [runde(Math.sqrt(dx + dy), 1), AW]],
      H(n, 'Der Abstand ist die längste Seite im Steigungsdreieck: d = √((x₂ − x₁)² + (y₂ − y₁)²).', `d = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy}`), { einheit: 'cm', toleranz: 0.1, nachweis: [ABSTAND(A, B, 1)] })); };
  // Steigungswinkel (M, E).
  const steigWinkel = (n) => () => { const m = wahl([Q(1, 2), Q(2), Q(3), Q(1, 3), Q(3, 4), Q(3, 2), Q(-2), Q(-1, 2), Q(5, 2), Q(2, 5)]), b = Q(zz(-3, 4)), w = winkel(wert(m));
    if (!klar(w, 1)) return null;
    return TR(zahlD(`Die Gerade ${gl(m, b)} schneidet die x-Achse unter einem Winkel α. Berechne α (0° < α < 90°). ${EINE}`, runde(w, 1), [[runde(winkel(1 / wert(m)), 1), WS], [Math.abs(wert(m)), WS], [runde(Math.abs(wert(m)) * 45, 1), WS]],
      H(n, 'Im Steigungsdreieck gilt tan(α) = |m|. Den Winkel bekommst du mit tan⁻¹.', `tan(α) = ${qt(Q(Math.abs(q(m).z), q(m).n))}`), { einheit: '°', toleranz: 0.1, nachweis: [WINKEL(qt(m), 1)] })); };
  // Heftaufgabe M: Gerade durch zwei Punkte, Kontrollwert y-Achsenabschnitt.
  const heftL2M = (n) => () => { const m = steigung('M', { art: 'bruch' }), b = Q(zz(-6, 6)), x1 = wahl([-4, -2, 2, 4]) * q(m).n / (q(m).n > 2 ? q(m).n : 1), x2 = x1 + q(m).n * wahl([2, 3]), y1 = fx(m, b, x1), y2 = fx(m, b, x2);
    if (!Number.isInteger(x1) || !ganz(y1) || !ganz(y2) || b.z === 0) return null;
    return zahlI(`Im Heft: Eine Gerade geht durch ${P('A', x1, y1.z)} und ${P('B', x2, y2.z)}. Berechne die Steigung und stelle die Gleichung auf. Zeichne die Gerade. Kontrollwert: Gib den y-Achsenabschnitt b an.`, b.z, null, [[-b.z, VV], [y1.z, FV]],
      H(n, 'Berechne m = (y₂ − y₁) : (x₂ − x₁). Setze dann m und A in y = mx + b ein.', `m = ${qt(m)}`), { nachweis: [{ art: 'durch', p: [x1, y1.z], q: [x2, y2.z], m: qt(m), b: qt(b) }, WERT(m, b, 0, b, 'y')] }); };
  // Heftaufgabe E: Senkrechte durch P und ihr Schnittpunkt mit der y-Achse; dazu der Abstand von P zum Nullpunkt der Senkrechten.
  const heftL2E = (n) => () => { const m = wahl([Q(2), Q(-2), Q(1, 2), Q(-1, 2), Q(3), Q(-1, 3)]), b = Q(zz(-3, 3)), ms = neg(kehr(m)), x = wahl([-2, 2, 4, -4]) * q(ms).n, b2 = Q(zz(-4, 5)), y = fx(ms, b2, x);
    if (!ganz(y) || b2.z === 0 || Math.abs(y.z) > 12) return null;
    return zahlI(`Im Heft: Die Gerade g hat die Gleichung ${gl(m, b)}. Die Gerade h steht senkrecht auf g und geht durch ${P('P', x, y.z)}. Stelle die Gleichung von h auf. Zeichne g und h in ein Koordinatensystem. Kontrollwert: Gib den y-Achsenabschnitt von h an.`, b2.z, null, [[minus(y, mal(kehr(m), x)).z, NV], [minus(y, mal(m, x)).z, SP]],
      H(n, 'Senkrecht heißt m₁ · m₂ = −1. Bestimme die Steigung von h und setze P ein.'), { nachweis: [SENK(m, ms), WERT(ms, b2, x, y, 'y', null), WERT(ms, b2, 0, b2, 'y')] }); };
  // E: Fehlersuche beim Abstand.
  const abstandFehler = (n) => () => { const A = [zz(-3, 2), zz(-3, 2)], dx = wahl([2, 3, 4, 5]), dy = wahl([1, 2, 3, 6].filter((v) => v !== dx)), B = [A[0] + dx, A[1] + dy], d = Math.hypot(dx, dy), kn = kind();
    if (!klar(d, 1) || Number.isInteger(d)) return null;
    const summe = wahl([true, false]), rech = summe ? `d = ${dx} + ${dy} = ${dx + dy}` : `d = ${dx}² + ${dy}² = ${dx * dx + dy * dy}`;
    return TR(auswahl(`${kn} rechnet den Abstand von ${P('A', ...A)} und ${P('B', ...B)} so: ${rech}. Beurteile die Rechnung.`,
      [opt(`Falsch. Richtig ist d = √(${dx}² + ${dy}²) ≈ ${dz(d, 1)}.`, true), opt('Richtig. Die Rechnung stimmt.', false, AW), summe ? opt(`Falsch. Richtig ist d = ${dx}² + ${dy}² = ${dx * dx + dy * dy}.`, false, AW) : opt(`Falsch. Richtig ist d = ${dx} + ${dy} = ${dx + dy}.`, false, AW), opt(`Falsch. Richtig ist d = √(${dx} + ${dy}) ≈ ${dz(Math.sqrt(dx + dy), 1)}.`, false, AW)],
      H(n, 'A, B und der Eckpunkt des Steigungsdreiecks bilden ein rechtwinkliges Dreieck. Der Abstand ist seine Hypotenuse.'), { nachweis: [URTEIL(false), ABSTAND(A, B, 1)] })); };
  // E: Steigung aus dem Winkel.
  const winkelRueck = (n) => () => { const w = wahl([20, 25, 35, 40, 50, 55, 65, 70]), m = Math.tan((w * Math.PI) / 180), b = zz(-3, 4);
    if (!klar(m, 2)) return null;
    return TR(zahlD(`Eine Gerade schneidet die y-Achse bei ${zt(b)}. Sie steigt unter dem Winkel ${w}° gegen die x-Achse an. Berechne ihre Steigung m. ${ZWEI}`, runde(m, 2), [[runde(w / 45, 2), WS], [runde(1 / m, 2), WS], [runde(Math.tan(w), 2), WS]],
      H(n, 'Im Steigungsdreieck gilt m = tan(α). Achte darauf, dass der Taschenrechner auf Grad (DEG) steht.'), { toleranz: 0.01, nachweis: [{ art: 'winkel', rueck: w, stellen: 2 }] })); };
  // E: Parameter für parallel.
  const parameterPar = (n) => () => { const m = Q(wahl([2, 3, -2, -1, 4])), b = Q(zz(-3, 3)), x1 = wahl([1, 2, -1]), y1 = zz(-3, 4), dx = wahl([2, 3]), a = y1 + m.z * dx;
    return zahlI(`Die Gerade g hat die Gleichung ${gl(m, b)}. Die Gerade h geht durch ${P('A', x1, y1)} und B(${zt(x1 + dx)}|a). Bestimme a so, dass h parallel zu g ist.`, a, null, [[y1 - m.z * dx, SV], [m.z * (x1 + dx) + b.z, SF], [y1 + dx, MB]],
      H(n, 'Parallel heißt gleiche Steigung. Setze die Steigung von h gleich der von g und löse nach a auf.'), { nachweis: [PAR(m, durch(Q(a - y1), Q(dx))), STEIG([x1, y1], [x1 + dx, a], m, null), WERT(m, Q(y1 - m.z * x1), x1 + dx, Q(a))] }); };

  S8(L2, 'F', [ausBild('F', { dreieck: true }), punktSteigung('F'), zweiPunkte('F'), parallel('F'), zeichneDurch('F'), ausBild('F')]);
  S8(L2, 'G', [punktSteigung('G', { art: 'ganz' }), zweiPunkte('G', { art: 'ganz' }), parallel('G', { art: 'ganz' }), ausBild('G'), zeichneDurch('G'), aufGerade('G')]);
  S8(L2, 'M', [zweiPunkte('M', { art: 'bruch' }), senkrecht('M'), abstandPkt('M'), steigWinkel('M'), heftL2M('M'), parallel('M', { art: 'bruch' })]);
  S8(L2, 'E', [senkrecht('E', { m: [Q(2, 3), Q(-3, 2), Q(3, 4), Q(-4, 3), Q(2, 5)] }), abstandFehler('E'), winkelRueck('E'), parameterPar('E'), heftL2E('E'), abstandPkt('E')]);
}
