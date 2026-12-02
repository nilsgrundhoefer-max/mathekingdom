// Klasse 8, Kapitel 3 (ADR 0070): 3.1 Funktionen (A1 Schaubilder lesen, A2 Wertetabelle und Punkte) und die Abstecher
// 3.X1 „Schaubilder erzählen Geschichten“ (T1) und 3.X2 „Nicht alle Zuordnungen sind Funktionen“ (Z1).
// Die Schaubilder dieser Einheiten zeigen Größen im ersten Quadranten. Jeder Wert, der abgelesen wird, liegt auf einem Gitterpunkt.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs, zuordnen, H, S, einfach, zt, zahl, lk, luecken, LK, wertetabelle, wbild, punkte, karten,
  sbild, sgitter, zelle, ks, kbild, PKT, FREI, URTEIL, ABL, EIND, TAB, PUNKTE, Q, KLEIN } from './8-3-funktionen.mjs';

const A1 = '8.3.1-A1', A2 = '8.3.1-A2', T1 = '8.3.X1-T1', Z1 = '8.3.X2-Z1';

// ---------- Kontexte für Verläufe ----------
// xn, yn: Achsennamen. xe, ye: Einheiten. xViele: „Stunden“. yNom, yAkk: die Größe im Satz. intro: der erste Satz. sx, sy: mögliche Werte eines Kästchens.
const V = {
  wanderung: { xn: 'Zeit in h', xe: 'h', xViele: 'Stunden', xEine: 'Stunde', yn: 'Entfernung in km', ye: 'km', yNom: 'die Entfernung vom Start', yAkk: 'die Entfernung vom Start', intro: 'Das Schaubild zeigt eine Wanderung.', sx: [1], sy: { F: [1, 2], G: [2], M: [2, 5], E: [2, 5] }, null: true },
  wanne: { xn: 'Zeit in min', xe: 'min', xViele: 'Minuten', xEine: 'Minute', yn: 'Wasserstand in cm', ye: 'cm', yNom: 'der Wasserstand', yAkk: 'den Wasserstand', intro: 'Das Schaubild zeigt den Wasserstand in einer Badewanne.', sx: [1, 2], sy: { F: [5], G: [5], M: [5, 10], E: [5, 10] }, null: true },
  gewaechshaus: { xn: 'Zeit in h', xe: 'h', xViele: 'Stunden', xEine: 'Stunde', yn: 'Temperatur in °C', ye: '°C', yNom: 'die Temperatur', yAkk: 'die Temperatur', intro: 'Das Schaubild zeigt die Temperatur in einem Gewächshaus.', sx: [1, 2], sy: { F: [2], G: [2, 5], M: [5], E: [5] } },
  ballon: { xn: 'Zeit in min', xe: 'min', xViele: 'Minuten', xEine: 'Minute', yn: 'Höhe in m', ye: 'm', yNom: 'die Höhe', yAkk: 'die Höhe', intro: 'Das Schaubild zeigt die Fahrt von einem Heißluftballon.', sx: [5, 10], sy: { F: [100], G: [50, 100], M: [50, 100], E: [50, 200] }, null: true },
  brunnen: { xn: 'Zeit in Tagen', xe: 'Tage', xViele: 'Tagen', xEine: 'Tag', yn: 'Wasserstand in m', ye: 'm', yNom: 'der Wasserstand', yAkk: 'den Wasserstand', intro: 'Das Schaubild zeigt den Wasserstand im Burgbrunnen.', sx: [1, 2], sy: { F: [1], G: [1, 2], M: [2], E: [2] } },
  akku: { xn: 'Zeit in h', xe: 'h', xViele: 'Stunden', xEine: 'Stunde', yn: 'Ladung in %', ye: '%', yNom: 'die Ladung', yAkk: 'die Ladung', intro: 'Das Schaubild zeigt die Ladung von einem Akku.', sx: [1], sy: { F: [10], G: [10], M: [10], E: [10] }, max: 10 },
};
const kv = (...namen) => { const name = wahl(namen.flat().length ? namen.flat() : Object.keys(V)); return { name, ...V[name] }; };
const Gross = (s) => s[0].toUpperCase() + s.slice(1);

// Ein Verlauf aus geraden Abschnitten, in Kästchen. teile: Anzahl der Abschnitte. Jeder Eckpunkt liegt auf einem Gitterpunkt.
// mit: Arten, die vorkommen müssen ('0' gleich, '+' steigt, '-' fällt). einmal: Diese Art kommt genau einmal vor.
function verlauf(n, k, { teile = null, mit = [], einmal = null, breit = null } = {}) {
  const anzahl = teile ?? { F: 3, G: 4, M: 4, E: 5 }[n], hoch = k.max ?? 9;
  return suche(() => {
    const pts = [[0, k.null && zz(0, 2) ? 0 : zz(1, 4)]];
    for (let i = 0; i < anzahl; i++) { const [x, y] = pts.at(-1), dx = breit ?? zz(1, n === 'F' ? 2 : 3), dy = wahl([-4, -3, -2, -1, 0, 0, 1, 2, 3, 4]); pts.push([x + dx, y + dy]); }
    return { k, sx: wahl(k.sx), sy: wahl(k.sy[n]), pts };
  }, (v) => { const a = arten(v.pts), st = steigungen(v.pts);
    return v.pts.every(([, y]) => y >= 0 && y <= hoch) && v.pts.at(-1)[0] <= (n === 'F' ? 8 : 11) && v.pts.at(-1)[0] >= 4 && st.every((s, i) => i === 0 || s !== st[i - 1]) && Math.max(...v.pts.map((p) => p[1])) >= 3
      && mit.every((x) => a.includes(x)) && (!einmal || a.filter((x) => x === einmal).length === 1); });
}
const steigungen = (pts) => pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / (p[0] - pts[i][0]));
const arten = (pts) => steigungen(pts).map((s) => (s > 0 ? '+' : s < 0 ? '-' : '0'));
const achsenVon = (v) => ({ xn: v.k.xn, yn: v.k.yn, sx: v.sx, sy: v.sy, b: v.pts.at(-1)[0] + (v.rand ?? 0), h: Math.max(...v.pts.map((p) => p[1]), ...(v.zweite ?? []).map((p) => p[1])) + 1 });
const bildVon = (v) => ({ art: 'gitter', ...sgitter(achsenVon(v), { zuege: [{ punkte: v.pts, ...(v.zweite ? { n: 'A' } : {}) }, ...(v.zweite ? [{ punkte: v.zweite, n: 'B', stil: 'zweite' }] : [])] }) });
// Wert am Kästchen kx (oder null, wenn er nicht auf einer Gitterlinie liegt).
const yBei = (pts, kx) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (kx >= x0 && kx <= x1) { const y = y0 + ((y1 - y0) * (kx - x0)) / (x1 - x0); return Number.isInteger(y) ? y : null; } } return null; };
// Alle Gitterpunkte auf dem Verlauf.
const gitterAuf = (pts) => { const l = []; for (let x = pts[0][0]; x <= pts.at(-1)[0]; x++) { const y = yBei(pts, x); if (y != null) l.push([x, y]); } return l; };
// Wie oft wird die Höhe ky erreicht (ein waagrechter Abschnitt auf dieser Höhe zählt als unendlich oft)?
const treffer = (pts, ky) => pts.slice(1).reduce((s, p, i) => { const [x0, y0] = pts[i], [, y1] = p; if (y0 === ky && y1 === ky) return s + 99; return s + ((ky > Math.min(y0, y1) && ky < Math.max(y0, y1)) || y1 === ky ? 1 : 0); }, pts[0][1] === ky ? 1 : 0);
const abschnittText = (v, i) => `von ${v.pts[i][0] * v.sx} ${v.k.xe} bis ${v.pts[i + 1][0] * v.sx} ${v.k.xe}`;
const HA = (n) => H(n, 'Gehe an der Achse nach rechts zum gegebenen Wert. Gehe dann nach oben bis zur Linie.', 'Für 3 nach rechts gehst du bei der 3 nach oben. Dann liest du links den Wert ab.', 'Lies den Wert an der Achse nach oben ab. Achte auf die Zahlen an der Achse.');
const HX = (n) => H(n, 'Gehe an der Achse nach oben zum gegebenen Wert. Gehe dann nach rechts bis zur Linie.', 'Für den Wert 6 gehst du bei der 6 nach rechts bis zur Linie. Dann liest du unten ab.', 'Lies den Wert an der Achse nach rechts ab.');

export function funktionen8() {
  // ================= A1: Schaubildern Informationen entnehmen =================
  const ablesenY = (n, namen = []) => () => { const k = kv(namen), v = verlauf(n, k), [kx, ky] = wahl(gitterAuf(v.pts).filter(([x, y]) => x > 0 && y > 0));
    return zahl(S(n, k.intro, `Lies ab: ${k.yNom} nach ${kx * v.sx} ${k.xe}.`), ky * v.sy, k.ye, [[ky, 'einteilung-uebersehen'], [kx * v.sx, 'schaubild-achsen-vertauscht']], HA(n), { bild: bildVon(v), nachweis: [ABL(kx * v.sx, ky * v.sy)] }); };
  const ablesenX = (n, namen = []) => () => { const k = kv(namen), v = verlauf(n, k), kand = gitterAuf(v.pts).filter(([x, y]) => x > 0 && y > 0 && treffer(v.pts, y) === 1);
    if (!kand.length) return null;
    const [kx, ky] = wahl(kand);
    return zahl(S(n, k.intro, `Gib an, nach wie vielen ${k.xViele} ${k.yNom} ${ky * v.sy} ${k.ye} beträgt.`), kx * v.sx, k.xe, [[kx, 'einteilung-uebersehen'], [ky * v.sy, 'schaubild-achsen-vertauscht']], HX(n), { bild: bildVon(v), nachweis: [ABL(kx * v.sx, ky * v.sy, { gesucht: 'x' })] }); };
  // Größter Wert oder der Zeitpunkt dazu.
  const extrem = (n, was) => () => { const k = kv(), v = verlauf(n, k), max = Math.max(...v.pts.map((p) => p[1])), stellen = v.pts.filter((p) => p[1] === max);
    if (stellen.length !== 1 || stellen[0][0] === 0 || treffer(v.pts, max) !== 1) return null;
    const [kx] = stellen[0], ende = v.pts.at(-1);
    return was === 'wert' ? zahl(S(n, k.intro, `Gib den größten Wert für ${k.yAkk} an.`), max * v.sy, k.ye, [[max, 'einteilung-uebersehen'], [ende[1] * v.sy, 'sach-frage-verfehlt'], [kx * v.sx, 'schaubild-achsen-vertauscht']], H(n, 'Suche den höchsten Punkt der Linie.', 'Vom höchsten Punkt gehst du nach links zur Achse.', 'Lies links am höchsten Punkt den Wert ab.'), { bild: bildVon(v), nachweis: [ABL(kx * v.sx, max * v.sy), FREI('höchster Punkt der Linie')] })
      : zahl(S(n, k.intro, `Gib an, nach wie vielen ${k.xViele} ${k.yNom} am größten ist.`), kx * v.sx, k.xe, [[kx, 'einteilung-uebersehen'], [max * v.sy, 'schaubild-achsen-vertauscht'], [ende[0] * v.sx, 'sach-frage-verfehlt']], H(n, 'Suche den höchsten Punkt der Linie.', 'Vom höchsten Punkt gehst du nach unten zur Achse.', 'Lies unten am höchsten Punkt den Wert ab.'), { bild: bildVon(v), nachweis: [ABL(kx * v.sx, max * v.sy, { gesucht: 'x' }), FREI('höchster Punkt der Linie')] }); };
  // Abschnitt wählen: Wo bleibt der Wert gleich, wo fällt er, wo steigt er am schnellsten?
  const abschnitt = (n, art) => () => { const k = kv(), v = verlauf(n, k, { teile: n === 'F' || n === 'G' ? 3 : 4, mit: art === 'steil' ? ['+'] : [art], einmal: art === 'steil' ? null : art }), a = arten(v.pts), st = steigungen(v.pts);
    let i;
    if (art === 'steil') { const m = Math.max(...st); if (m <= 0 || st.filter((s) => s === m).length !== 1) return null; i = st.indexOf(m); } else i = a.indexOf(art);
    const frage = { 0: `in welchem Abschnitt ${k.yNom} gleich bleibt`, '-': `in welchem Abschnitt ${k.yNom} kleiner wird`, '+': `in welchem Abschnitt ${k.yNom} größer wird`, steil: `in welchem Abschnitt ${k.yNom} am schnellsten steigt` }[art];
    return auswahl(S(n, k.intro, `Kreuze an, ${frage}.`), st.map((_, j) => opt(abschnittText(v, j), j === i)),
      H(n, art === 'steil' ? 'Je steiler die Linie nach oben geht, desto schneller steigt der Wert.' : 'Steigt die Linie, wird der Wert größer. Fällt sie, wird er kleiner.', 'Eine waagrechte Linie heißt: Der Wert bleibt gleich.', 'Schau dir jeden Abschnitt einzeln an.'),
      { bild: bildVon(v), nachweis: [{ art: 'abschnitt', von: v.pts[i][0] * v.sx, bis: v.pts[i + 1][0] * v.sx, wie: art === 'steil' ? '+' : art, ziel: 'option' }, ...(art === 'steil' ? [FREI('der steilste Abschnitt')] : [])] }); };
  // Änderung zwischen zwei Stellen.
  const aenderung = (n) => () => { const k = kv(), v = verlauf(n, k), g = gitterAuf(v.pts), [p, r] = mische(g).slice(0, 2).sort((x, y) => x[0] - y[0]);
    if (!p || !r || r[0] - p[0] < 2 || p[1] === r[1]) return null;
    const d = (r[1] - p[1]) * v.sy, steigt = d > 0;
    return zahl(S(n, k.intro, `Berechne, um wie viel ${k.yNom} von ${p[0] * v.sx} ${k.xe} bis ${r[0] * v.sx} ${k.xe} ${steigt ? 'steigt' : 'fällt'}.`), Math.abs(d), k.ye, [[r[1] * v.sy, 'sach-frage-verfehlt'], [Math.abs(r[1] - p[1]), 'einteilung-uebersehen'], [(r[0] - p[0]) * v.sx, 'schaubild-achsen-vertauscht']],
      H(n, 'Lies beide Werte ab. Ziehe den kleineren vom größeren Wert ab.', 'Von 10 auf 30 steigt der Wert um 20.', `Lies zuerst den Wert bei ${p[0] * v.sx} ${k.xe} ab.`),
      { bild: bildVon(v), nachweis: [ABL(p[0] * v.sx, p[1] * v.sy, { hilf: true }), ABL(r[0] * v.sx, r[1] * v.sy, { hilf: true }), `${Math.max(p[1], r[1]) * v.sy} − ${Math.min(p[1], r[1]) * v.sy} = ${Math.abs(d)}`] }); };
  // Aussagen zum Schaubild: eine richtige (G) oder mehrere (ab M).
  const aussagen = (n) => () => { const k = kv(), v = verlauf(n, k, { mit: ['0'] }), g = gitterAuf(v.pts).filter(([x]) => x > 0), a = arten(v.pts), max = Math.max(...v.pts.map((p) => p[1]));
    const [p, r] = mische(g), i0 = a.indexOf('0'), iAuf = a.indexOf('+'), iAb = a.indexOf('-');
    if (!p || !r || iAuf < 0 || iAb < 0) return null;
    const Y = Gross(k.yNom), wahr = [], falsch = [];
    wahr.push(`Nach ${p[0] * v.sx} ${k.xe} beträgt ${k.yNom} ${p[1] * v.sy} ${k.ye}.`);
    falsch.push([`Nach ${r[0] * v.sx} ${k.xe} beträgt ${k.yNom} ${(r[1] + (r[1] < max ? 1 : -1)) * v.sy} ${k.ye}.`, null]);
    wahr.push(`${Y} bleibt ${abschnittText(v, i0)} gleich.`);
    falsch.push([`${Y} steigt ${abschnittText(v, iAb)}.`, 'fkt-schaubild-als-bild']);
    wahr.push(`${Y} steigt ${abschnittText(v, iAuf)}.`);
    falsch.push([`Der größte Wert für ${k.yAkk} ist ${(max + 1) * v.sy} ${k.ye}.`, null]);
    if (n === 'G') { const [w] = mische(wahr), f = mische(falsch).slice(0, 2);
      return auswahl(S(n, k.intro, 'Kreuze die richtige Aussage an.'), [opt(w, true), ...f.map(([t, fv]) => opt(t, false, fv))], H(n, 'Prüfe jede Aussage am Schaubild.', 'Für „Nach 2 h beträgt der Wert 6“ gehst du bei 2 nach oben und liest ab.', 'Beginne mit der ersten Aussage und lies die Werte ab.'), { bild: bildVon(v), nachweis: [FREI('Aussagen am Schaubild geprüft'), ABL(p[0] * v.sx, p[1] * v.sy, { hilf: true })] }); }
    const nw = mische(wahr).slice(0, n === 'M' ? 2 : 3), nf = mische(falsch).slice(0, 2);
    return auswahl(`${k.intro} Kreuze alle richtigen Aussagen an.`, [...nw.map((t) => opt(t, true)), ...nf.map(([t, fv]) => opt(t, false, fv))], H(n, 'Prüfe jede Aussage einzeln am Schaubild: Lies die Werte ab und vergleiche die Abschnitte.', 'Eine Aussage zum Steigen oder Fallen prüfst du an der Richtung der Linie.'), { mehrfach: true, bild: bildVon(v), nachweis: [FREI('Aussagen am Schaubild geprüft'), ABL(p[0] * v.sx, p[1] * v.sy, { hilf: true })] }); };
  // Änderung je Einheit in einem Abschnitt.
  const rate = (n, lernziel = A1) => () => { const k = kv(lernziel === T1 ? ['wanderung', 'wanne', 'ballon'] : []), v = verlauf(n, k), st = steigungen(v.pts), kand = st.map((s, i) => i).filter((i) => st[i] !== 0 && Number.isInteger((st[i] * v.sy) / v.sx) && v.pts[i + 1][0] - v.pts[i][0] >= 2 && Math.abs(st[i] * v.sy) / v.sx !== Math.abs(st[i]));
    if (!kand.length) return null;
    const i = wahl(kand), r = (st[i] * v.sy) / v.sx, [x0, y0] = v.pts[i], [x1, y1] = v.pts[i + 1];
    return zahl(`${k.intro} Bestimme, um wie viel ${k.yNom} im Abschnitt ${abschnittText(v, i)} je ${k.xEine} ${r > 0 ? 'steigt' : 'fällt'}.`, Math.abs(r), k.ye, [[Math.abs(y1 - y0) * v.sy, 'sach-frage-verfehlt'], [Math.abs(st[i]), 'fkt-steigung-kaestchen'], [Math.abs((x1 - x0) * v.sx / ((y1 - y0) * v.sy)), 'fkt-steigung-kehrwert']],
      H(n, `Lies die Werte am Anfang und am Ende vom Abschnitt ab. Teile den Unterschied der Werte durch die Zahl der ${k.xViele}.`, `Der Abschnitt dauert ${(x1 - x0) * v.sx} ${k.xe}. Teile den Unterschied der beiden Werte durch ${(x1 - x0) * v.sx}.`),
      { bild: bildVon(v), nachweis: [{ art: 'rate', von: x0 * v.sx, bis: x1 * v.sx, rate: r, ziel: 'loesung' }] }); };
  // Zwei Linien: zwei Gruppen, zwei Ballons. Beide sind Geraden, sie schneiden sich in einem Gitterpunkt.
  const ZWEI = { wanderung: { intro: 'Das Schaubild zeigt die Wanderungen der Gruppen A und B.', wer: 'Gruppe', gleich: 'beide Gruppen gleich weit vom Start entfernt sind', mehr: 'weiter vom Start entfernt ist' }, ballon: { intro: 'Das Schaubild zeigt die Fahrten der Ballons A und B.', wer: 'Ballon', gleich: 'beide Ballons gleich hoch sind', mehr: 'höher ist' }, wanne: { intro: 'Das Schaubild zeigt den Wasserstand in den Wannen A und B.', wer: 'Wanne', gleich: 'das Wasser in beiden Wannen gleich hoch steht', mehr: 'den höheren Wasserstand hat' } };
  const zweiLinien = (n) => suche(() => { const name = wahl(Object.keys(ZWEI)), k = { name, ...V[name] }, xs = zz(2, 6), ys = zz(2, 6), ma = wahl([1, 2, 3]), mb = wahl([0, 1 / 2, 1]), ende = xs + zz(2, 4);
    const A = [[0, ys - ma * xs], [ende, ys + ma * (ende - xs)]], B = [[0, ys - mb * xs], [ende, ys + mb * (ende - xs)]];
    return { k, z: ZWEI[name], xs, ys, sx: wahl(k.sx), sy: wahl(k.sy[n]), pts: A, zweite: B, ma, mb, ende };
  }, (v) => v.ma > v.mb && [...v.pts, ...v.zweite].every(([, y]) => Number.isInteger(y) && y >= 0 && y <= 10) && v.ende <= 10 && v.zweite[0][1] - v.pts[0][1] >= 2);
  const zweiSchnitt = (n) => () => { const v = zweiLinien(n), k = v.k;
    return zahl(`${v.z.intro} Gib an, nach wie vielen ${k.xViele} ${v.z.gleich}.`, v.xs * v.sx, k.xe, [[v.ys * v.sy, 'schaubild-achsen-vertauscht'], [v.xs, 'einteilung-uebersehen']], H(n, 'Suche den Punkt, in dem sich die beiden Linien schneiden. Lies dort den Wert an der Achse nach rechts ab.', 'Gehe vom Schnittpunkt senkrecht nach unten zur Achse.'), { bild: bildVon(v), nachweis: [ABL(v.xs * v.sx, v.ys * v.sy, { gesucht: 'x', zug: 0 }), ABL(v.xs * v.sx, v.ys * v.sy, { hilf: true, zug: 1 })] }); };
  const zweiUnterschied = (n) => () => { const v = zweiLinien(n), k = v.k, kand = [];
    for (let x = 0; x <= v.ende; x++) { const ya = v.pts[0][1] + v.ma * x, yb = v.zweite[0][1] + v.mb * x; if (x !== v.xs && Number.isInteger(ya) && Number.isInteger(yb) && Math.abs(ya - yb) >= 2) kand.push([x, ya, yb]); }
    if (!kand.length) return null;
    const [x, ya, yb] = wahl(kand), d = Math.abs(ya - yb) * v.sy;
    return zahl(`${v.z.intro} Berechne den Unterschied der beiden Werte nach ${x * v.sx} ${k.xe}.`, d, k.ye, [[Math.abs(ya - yb), 'einteilung-uebersehen'], [Math.max(ya, yb) * v.sy, 'sach-frage-verfehlt']], H(n, 'Lies für beide Linien den Wert an derselben Stelle ab. Ziehe den kleineren Wert vom größeren ab.'), { bild: bildVon(v), nachweis: [ABL(x * v.sx, ya * v.sy, { hilf: true, zug: 0 }), ABL(x * v.sx, yb * v.sy, { hilf: true, zug: 1 }), `${Math.max(ya, yb) * v.sy} − ${Math.min(ya, yb) * v.sy} = ${d}`] }); };
  // Wer ist vor dem Schnittpunkt vorn, wer danach?
  const zweiWer = (n) => () => { const v = zweiLinien(n), k = v.k, x = wahl([...Array(v.ende + 1).keys()].filter((i) => i !== v.xs && i > 0)), vorn = x > v.xs ? 'A' : 'B';
    return auswahl(`${v.z.intro} Kreuze an, welche Aussage für die Zeit nach ${x * v.sx} ${k.xe} stimmt.`, [opt(`${v.z.wer} ${vorn} ${v.z.mehr}.`, true), opt(`${v.z.wer} ${vorn === 'A' ? 'B' : 'A'} ${v.z.mehr}.`, false), opt('Beide Werte sind gleich groß.', false), opt(`${v.z.wer} A ${v.z.mehr}, weil die Linie A steiler ist.`, vorn === 'A' ? false : false, 'fkt-schaubild-als-bild')].filter((o, i, l) => l.findIndex((y) => y.text === o.text) === i),
      H(n, 'Gehe an der Stelle senkrecht nach oben. Die Linie, die du weiter oben triffst, hat den größeren Wert.', `Vergleiche die beiden Linien bei ${x * v.sx} ${k.xe}.`), { bild: bildVon(v), nachweis: [FREI(`Bei ${x * v.sx} liegt die Linie ${vorn} höher`), ABL(v.xs * v.sx, v.ys * v.sy, { hilf: true, zug: 0 })] }); };
  // Beurteilen: „am höchsten“ ist nicht „am schnellsten“.
  const hoechstSchnell = (n) => () => { const k = kv('wanderung', 'ballon', 'wanne'), v = verlauf(n, k, { mit: ['+', '0'] }), kn = kind();
    return auswahl(`${k.intro} ${kn} sagt: „${Gross(k.yNom)} ändert sich dort am schnellsten, wo die Linie am höchsten liegt.“ Beurteile die Aussage.`, [opt('Das stimmt nicht. Am schnellsten ändert sich der Wert im steilsten Abschnitt.', true), opt('Das stimmt. Je höher die Linie liegt, desto schneller ändert sich der Wert.', false, 'fkt-schaubild-als-bild'), opt('Das stimmt nicht. Am schnellsten ändert sich der Wert im längsten Abschnitt.', false), opt('Das stimmt. Am höchsten Punkt ist der Wert am größten und die Änderung auch.', false, 'fkt-schaubild-als-bild')],
      H(n, 'Die Höhe der Linie zeigt den Wert. Wie schnell sich der Wert ändert, zeigt die Steilheit der Linie.'), { bild: bildVon(v), nachweis: [URTEIL(false), FREI('Die Steilheit zeigt die Änderung')] }); };
  // Mittlere Änderung über den ganzen Verlauf.
  const mittel = (n) => () => { const k = kv(), v = verlauf(n, k), [x0, y0] = v.pts[0], [x1, y1] = v.pts.at(-1), r = ((y1 - y0) * v.sy) / ((x1 - x0) * v.sx);
    if (!Number.isInteger(r) || r <= 0 || arten(v.pts).every((a) => a === '+')) return null;
    return zahl(`${k.intro} Berechne, um wie viel ${k.yNom} vom Anfang bis zum Ende im Mittel je ${k.xEine} steigt.`, r, k.ye, [[(y1 - y0) * v.sy, 'sach-frage-verfehlt'], [(y1 - y0) / (x1 - x0), 'fkt-steigung-kaestchen']], H(n, `Lies den ersten und den letzten Wert ab. Teile den Unterschied durch die ganze Zeit in ${k.xViele}.`), { bild: bildVon(v), nachweis: [{ art: 'rate', von: x0 * v.sx, bis: x1 * v.sx, rate: r, ziel: 'loesung' }] }); };
  // Heftaufgabe: zu jedem Abschnitt die Änderung notieren, Kontrollwert ist die größte Änderung.
  const heftA1 = (n) => () => { const k = kv(), v = verlauf(n, k, { teile: n === 'M' ? 4 : 5 }), d = v.pts.slice(1).map((p, i) => Math.abs(p[1] - v.pts[i][1]) * v.sy), max = Math.max(...d), i = d.indexOf(max);
    if (d.filter((x) => x === max).length !== 1) return null;
    return zahl(`${k.intro} Im Heft: Notiere zu jedem Abschnitt, ob ${k.yNom} steigt, fällt oder gleich bleibt, und um wie viel. Gib die größte Änderung in einem Abschnitt an.`, max, k.ye, [[max / v.sy, 'einteilung-uebersehen'], [Math.max(...v.pts.map((p) => p[1])) * v.sy, 'sach-frage-verfehlt']], H(n, 'Lies für jeden Abschnitt den Wert am Anfang und am Ende ab und bilde den Unterschied.', `Im Abschnitt ${abschnittText(v, i)} ist die Änderung am größten.`),
      { bild: bildVon(v), nachweis: [ABL(v.pts[i][0] * v.sx, v.pts[i][1] * v.sy, { hilf: true }), ABL(v.pts[i + 1][0] * v.sx, v.pts[i + 1][1] * v.sy, { hilf: true }), `${Math.max(v.pts[i][1], v.pts[i + 1][1]) * v.sy} − ${Math.min(v.pts[i][1], v.pts[i + 1][1]) * v.sy} = ${max}`] }); };

  sechs(A1, 'F', [ablesenY('F', ['wanderung', 'brunnen']), ablesenY('F', ['wanne', 'gewaechshaus']), extrem('F', 'wert'), ablesenX('F'), abschnitt('F', '0'), ablesenY('F', ['ballon', 'akku'])]);
  sechs(A1, 'G', [ablesenY('G'), ablesenX('G'), abschnitt('G', '-'), extrem('G', 'zeit'), aenderung('G'), aussagen('G')]);
  sechs(A1, 'M', [ablesenX('M'), aenderung('M'), aussagen('M'), abschnitt('M', 'steil'), heftA1('M'), zweiSchnitt('M')]);
  sechs(A1, 'E', [rate('E'), aussagen('E'), zweiUnterschied('E'), hoechstSchnell('E'), heftA1('E'), mittel('E')]);

  // ================= A2: Wertetabelle anlegen und Punkte eintragen =================
  const namenVon = (k) => [k.xn, k.yn];
  // Wertetabelle am Schaubild ergänzen. mitX: Eine Lücke steht in der oberen Zeile.
  const tabAusBild = (n, { mitX = false } = {}) => () => { const k = kv(), v = verlauf(n, k), g = gitterAuf(v.pts), anzahl = n === 'F' ? 4 : 5;
    if (g.length < anzahl) return null;
    const sp = mische(g).slice(0, anzahl).sort((p, r) => p[0] - r[0]), offen = mische(sp.map((_, i) => i)).slice(0, n === 'F' ? 2 : 3), xi = mitX ? offen.find((i) => treffer(v.pts, sp[i][1]) === 1 && sp[i][0] > 0) : null;
    if (mitX && xi == null) return null;
    const spalten = sp.map(([x, y], i) => (i === xi ? [LK(`x${i}`, x * v.sx, [[x, 'einteilung-uebersehen'], [y * v.sy, 'schaubild-achsen-vertauscht']]), y * v.sy] : offen.includes(i) ? [x * v.sx, LK(`y${i}`, y * v.sy, [[y, 'einteilung-uebersehen'], [x * v.sx, 'schaubild-achsen-vertauscht']])] : [x * v.sx, y * v.sy]));
    return wertetabelle(S(n, k.intro, 'Ergänze die Wertetabelle.'), namenVon(k), spalten, H(n, 'Jede Spalte der Tabelle ist ein Punkt auf der Linie.', 'Für 2 in der oberen Zeile gehst du bei 2 nach oben bis zur Linie.', 'Lies für jede Lücke den Wert am Schaubild ab.'),
      { bild: bildVon(v), nachweis: sp.filter((_, i) => offen.includes(i)).map(([x, y]) => ABL(x * v.sx, y * v.sy, { hilf: true })) }); };
  // Punkte aus einer Wertetabelle ins Schaubild eintragen.
  const punkteAusTab = (n, anzahl) => () => { const k = kv(), v = verlauf(n, k, { teile: Math.max(3, anzahl - 1) }), a = achsenVon({ ...v, rand: 1 }), sp = v.pts.filter(([x, y]) => x > 0 || y > 0).slice(0, anzahl);
    if (sp.length < anzahl || sp.some(([x, y]) => x === y && v.sx === v.sy)) return null;
    const tausch = sp.map(([x, y]) => [(y * v.sy) / v.sx, (x * v.sx) / v.sy]);
    return punkte(S(n, `Die Wertetabelle gehört zu einem Schaubild.`, `Trage die ${['zwei', 'drei', 'vier', 'fünf'][anzahl - 2]} Wertepaare als Punkte ein.`), sgitter({ ...a, b: Math.max(a.b, 6), h: Math.max(a.h, 6) }), sp, [[tausch, 'schaubild-achsen-vertauscht'], [sp.map(([x, y]) => [x * v.sx, y * v.sy]), 'einteilung-uebersehen']],
      H(n, 'Gehe zuerst nach rechts bis zum oberen Wert. Gehe dann nach oben bis zum unteren Wert.', 'Für das Wertepaar 3 und 12 gehst du bis zur 3 nach rechts und bis zur 12 nach oben.', `Beginne mit ${sp[0][0] * v.sx} nach rechts und ${sp[0][1] * v.sy} nach oben.`),
      { bild: wbild({ namen: namenVon(k), paare: sp.map(([x, y]) => [x * v.sx, y * v.sy]) }), nachweis: [PUNKTE(sp)] }); };
  // Wertetabelle nach einer Regel in Worten oder mit Pfeil.
  const REGELN = {
    doppelt: { text: 'Jeder Zahl x wird das Doppelte zugeordnet.', m: 2, b: 0 }, dreifach: { text: 'Jeder Zahl x wird das Dreifache zugeordnet.', m: 3, b: 0 },
    plus3: { text: 'Jeder Zahl x wird die um 3 größere Zahl zugeordnet.', m: 1, b: 3 }, plus5: { text: 'Jeder Zahl x wird die um 5 größere Zahl zugeordnet.', m: 1, b: 5 },
    doppeltPlus1: { text: 'Jeder Zahl x wird das Doppelte plus 1 zugeordnet.', m: 2, b: 1 }, dreifachPlus2: { text: 'Jeder Zahl x wird das Dreifache plus 2 zugeordnet.', m: 3, b: 2 },
    doppeltMinus3: { text: 'Jeder Zahl x wird das Doppelte minus 3 zugeordnet.', m: 2, b: -3 }, minus4: { text: 'Jeder Zahl x wird die um 4 kleinere Zahl zugeordnet.', m: 1, b: -4 },
    gegen: { text: 'Jeder Zahl x wird ihre Gegenzahl zugeordnet.', m: -1, b: 0 },
  };
  const pfeil = (m, b) => `x → ${m === 1 ? 'x' : m === -1 ? '−x' : `${zt(m)}x`}${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}` : ''}`;
  const regelTab = (n, namen, xs, { rueck = false } = {}) => () => { const name = wahl(namen), r = REGELN[name] ?? (() => { const m = wahl([2, 3, -2, 4, -3]), b = wahl([-5, -3, -1, 1, 2, 4]); return { text: `Für eine Funktion gilt die Zuordnung ${pfeil(m, b)}.`, m, b }; })();
    const werte = (typeof xs === 'function' ? xs() : xs), offen = mische(werte.map((_, i) => i)).slice(0, n === 'F' ? 3 : werte.length - 1), xi = rueck ? wahl(offen) : null;
    const sp = werte.map((x, i) => { const y = r.m * x + r.b; return i === xi ? [LK(`x${i}`, x, [[y, 'fkt-xy-vertauscht']]), y] : offen.includes(i) ? [x, LK(`y${i}`, y, [[r.m * x, 'fkt-grundgebuehr-vergessen'], [r.m + x + r.b, 'sach-falsche-rechnung'], [r.m * -x + r.b, 'koord-vorzeichen']])] : [x, y]; });
    return wertetabelle(S(n, r.text, 'Ergänze die Wertetabelle.'), ['x', 'y'], sp, H(n, 'Rechne für jede Zahl in der oberen Zeile nach der Regel.', 'Das Doppelte von 4 ist 8.', `Beginne mit der Zahl ${zt(werte[offen.sort((p, q) => p - q)[0]])}.`), { nachweis: [TAB(Q(r.m), Q(r.b))] }); };
  // Punkte im Koordinatensystem mit vier Quadranten eintragen, ab G mit Nachfrage.
  const ksPunkte = (n, anzahl, { gerade = null } = {}) => () => { const linear = gerade ?? zz(0, 1) === 1, r = n === 'G' ? { x0: -5, x1: 5, y0: -5, y1: 5 } : { x0: -6, x1: 6, y0: -6, y1: 6 };
    const sp = suche(() => { const m = wahl([1, 2, -1, -2]), b = zz(-2, 2), xs = mische([-3, -2, -1, 0, 1, 2, 3]).slice(0, anzahl).sort((p, q) => p - q); return xs.map((x, i) => [x, m * x + b + (!linear && i === 1 ? wahl([-2, 2]) : 0)]); },
      (l) => l.every(([x, y]) => Math.abs(y) <= r.y1 && x !== y) && l.some(([x, y]) => x < 0 || y < 0));
    const g = ks(r), nach = n === 'G' && gerade == null ? null : { text: 'Liegen die Punkte auf einer Geraden?', optionen: [opt('Ja', linear), opt('Nein', !linear)] };
    return { ...punkte(S(n, 'Die Wertetabelle gehört zu einer Funktion.', `Trage die ${['zwei', 'drei', 'vier', 'fünf'][anzahl - 2]} Wertepaare als Punkte ein.`), g, sp, [[sp.map(([x, y]) => [y, x]), 'koord-vertauscht'], [sp.map(([x, y]) => [-x, y]), 'koord-vorzeichen'], [sp.map(([x, y]) => [x, -y]), 'koord-vorzeichen']],
      H(n, 'Die obere Zahl sagt: nach rechts oder links. Die untere Zahl sagt: nach oben oder unten.', 'Für x = −2 und y = 3 gehst du 2 nach links und 3 nach oben.', `Beginne mit x = ${zt(sp[0][0])} und y = ${zt(sp[0][1])}.`),
      { bild: wbild({ namen: ['x', 'y'], paare: sp }), nachweis: [PUNKTE(sp), ...(nach ? [FREI(linear ? 'Die Punkte liegen auf einer Geraden' : 'Ein Punkt weicht ab')] : [])] }), ...(nach ? { nachfrage: nach } : {}) }; };
  // Fehlersuche: Ein abgelesenes Wertepaar passt nicht zum Schaubild.
  const fehlerPaar = (n) => () => { const k = kv(), v = verlauf(n, k), g = gitterAuf(v.pts).filter(([x]) => x > 0), kn = kind();
    if (g.length < 4) return null;
    const sp = mische(g).slice(0, 4).sort((p, r) => p[0] - r[0]), i = zz(0, 3), falsch = sp[i][1] + wahl([-1, 1]);
    if (falsch < 0) return null;
    return zahl(`${k.intro} ${kn} liest vier Wertepaare ab: ${sp.map(([x, y], j) => `(${x * v.sx}|${(j === i ? falsch : y) * v.sy})`).join(', ')}. Ein Wertepaar ist falsch. Gib für dieses Wertepaar den richtigen zweiten Wert an.`, sp[i][1] * v.sy, k.ye, [[falsch * v.sy, 'sach-frage-verfehlt'], [sp[i][0] * v.sx, 'schaubild-achsen-vertauscht']],
      H(n, 'Prüfe jedes Wertepaar am Schaubild: Gehe beim ersten Wert nach oben bis zur Linie und lies links ab.'), { bild: bildVon(v), nachweis: [ABL(sp[i][0] * v.sx, sp[i][1] * v.sy)] }); };
  // Die Zuordnung zur Tabelle finden.
  const regelFinden = (n) => () => { const m = wahl([2, 3, -2]), b = wahl([-3, -1, 1, 2, 4]), xs = [-2, -1, 0, 1, 2];
    return auswahl('Kreuze die Zuordnung an, die zur Wertetabelle passt.', [opt(pfeil(m, b), true), opt(pfeil(b, m), false, 'fkt-m-b-vertauscht'), opt(pfeil(m, -b), false, 'koord-vorzeichen'), opt(pfeil(m, 0), false, 'fkt-grundgebuehr-vergessen'), opt(pfeil(-m, b), false, 'fkt-steigung-vorzeichen')].filter((o, i, l) => l.findIndex((y) => y.text === o.text) === i),
      H(n, 'Der Wert für x = 0 zeigt dir die Zahl ohne x. Prüfe danach jede Zuordnung mit einer zweiten Spalte.'), { bild: wbild({ namen: ['x', 'y'], paare: xs.map((x) => [x, m * x + b]) }), nachweis: [{ ...TAB(Q(m), Q(b)), nr: 0 }, FREI('Nur diese Zuordnung passt zu allen Spalten')] }); };
  // Quadratzahlen: eine Funktion, die keine Gerade ergibt.
  const quadratTab = (n) => () => { const xs = n === 'M' ? [-3, -2, -1, 0, 1, 2] : [-4, -2, -1, 1, 3, 5], c = n === 'M' ? 0 : wahl([-4, -1, 2]);
    const text = c ? `Für eine Funktion gilt die Zuordnung x → x · x ${c < 0 ? '−' : '+'} ${Math.abs(c)}.` : 'Jeder Zahl x wird ihr Quadrat x · x zugeordnet.';
    const sp = xs.map((x, i) => (i % 2 === 0 || i === 3 ? [x, LK(`y${i}`, x * x + c, [[2 * x + c, 'sach-falsche-rechnung'], [-(x * x) + c, 'koord-vorzeichen']])] : [x, x * x + c]));
    return wertetabelle(`${text} Ergänze die Wertetabelle.`, ['x', 'y'], sp, H(n, 'Multipliziere jede Zahl mit sich selbst. Minus mal Minus ergibt Plus.', `Für x = ${zt(xs[0])} rechnest du ${xs[0] < 0 ? `(${zt(xs[0])}) · (${zt(xs[0])})` : `${xs[0]} · ${xs[0]}`}${c ? ` und dann ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}` : ''}.`),
      { nachweis: xs.map((x) => `${x < 0 ? `(${zt(x)})` : x} · ${x < 0 ? `(${zt(x)})` : x}${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : ''} = ${zt(x * x + c)}`) }); };
  const heftA2 = (n) => () => { const m = n === 'M' ? wahl([2, 3, -2]) : wahl([-3, -2, 2, 4]), b = wahl([-3, -2, -1, 1, 2, 3]), x = n === 'M' ? -3 : wahl([-4, -3]), y = m * x + b;
    return zahl(`Für eine Funktion gilt die Zuordnung ${pfeil(m, b)}. Im Heft: Lege eine Wertetabelle für x von ${zt(x)} bis ${-x} an und zeichne das Schaubild. Gib den y-Wert für x = ${zt(x)} an.`, y, null, [[m * -x + b, 'koord-vorzeichen'], [m * x, 'fkt-grundgebuehr-vergessen'], [-y, 'koord-vorzeichen']],
      H(n, 'Setze jede Zahl für x ein. Achte bei negativen Zahlen auf das Vorzeichen.', `Rechne ${zt(m)} · (${zt(x)}) und dann ${b < 0 ? 'minus' : 'plus'} ${Math.abs(b)}.`), { nachweis: [`${zt(m)} · (${zt(x)}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${zt(y)}`] }); };

  sechs(A2, 'F', [tabAusBild('F'), punkteAusTab('F', 2), regelTab('F', ['doppelt', 'dreifach'], () => mische([1, 2, 3, 4, 5, 6]).slice(0, 4).sort((p, q) => p - q)), tabAusBild('F'), punkteAusTab('F', 3), regelTab('F', ['plus3', 'plus5', 'doppeltPlus1'], () => mische([0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((p, q) => p - q))]);
  sechs(A2, 'G', [regelTab('G', ['doppeltPlus1', 'dreifachPlus2'], [0, 1, 2, 5, 10]), tabAusBild('G', { mitX: true }), punkteAusTab('G', 3), ksPunkte('G', 3), regelTab('G', ['doppeltMinus3', 'minus4', 'gegen'], [-2, -1, 0, 1, 2]), ksPunkte('G', 3, { gerade: true })]);
  sechs(A2, 'M', [regelTab('M', ['pfeil'], [-3, -1, 0, 2, 4]), ksPunkte('M', 4), regelTab('M', ['pfeil'], [-2, 0, 1, 3, 5], { rueck: true }), tabAusBild('M', { mitX: true }), heftA2('M'), quadratTab('M')]);
  sechs(A2, 'E', [regelTab('E', ['pfeil'], () => mische([-6, -5, -4, -3, -2, 2, 3, 4, 6, 7]).slice(0, 5).sort((p, q) => p - q), { rueck: true }), fehlerPaar('E'), ksPunkte('E', 5, { gerade: false }), regelFinden('E'), heftA2('E'), quadratTab('E')]);

  // ================= T1: Schaubilder erzählen Geschichten =================
  // Jede Geschichte besteht aus Abschnitten: '+' steigt langsam, '++' steigt schnell, '0' bleibt gleich, '-' fällt.
  const G_ = {
    wanne: { xn: 'Zeit in min', xe: 'min', xViele: 'Minuten', yn: 'Wasserstand in cm', ye: 'cm', sx: 1, sy: 5, intro: 'Eine Badewanne wird benutzt.', bildintro: 'Das Schaubild zeigt den Wasserstand in einer Badewanne.', '+': 'Das Wasser läuft langsam ein.', '++': 'Das Wasser läuft schnell ein.', 0: 'Der Hahn ist zu.', '-': 'Das Wasser läuft ab.', pause: 'der Hahn zu ist', was: 'der Wasserstand' },
    schulweg: { xn: 'Zeit in min', xe: 'min', xViele: 'Minuten', yn: 'Entfernung in m', ye: 'm', sx: 1, sy: 100, intro: 'Ein Kind ist auf dem Schulweg.', bildintro: 'Das Schaubild zeigt die Entfernung von zu Hause.', '+': 'Das Kind geht langsam.', '++': 'Das Kind rennt.', 0: 'Das Kind wartet an der Ampel.', '-': 'Das Kind geht ein Stück zurück.', pause: 'das Kind an der Ampel wartet', was: 'die Entfernung von zu Hause', null: true },
    ballon: { xn: 'Zeit in min', xe: 'min', xViele: 'Minuten', yn: 'Höhe in m', ye: 'm', sx: 5, sy: 100, intro: 'Ein Heißluftballon ist unterwegs.', bildintro: 'Das Schaubild zeigt die Höhe von einem Heißluftballon.', '+': 'Der Ballon steigt langsam.', '++': 'Der Ballon steigt schnell.', 0: 'Der Ballon bleibt auf gleicher Höhe.', '-': 'Der Ballon sinkt.', pause: 'der Ballon auf gleicher Höhe bleibt', was: 'die Höhe', null: true },
    zisterne: { xn: 'Zeit in h', xe: 'h', xViele: 'Stunden', yn: 'Wasser in l', ye: 'l', sx: 1, sy: 50, intro: 'Im Burghof steht eine Zisterne für Regenwasser.', bildintro: 'Das Schaubild zeigt die Wassermenge in der Zisterne im Burghof.', '+': 'Es regnet leicht.', '++': 'Es regnet stark.', 0: 'Es ist trocken.', '-': 'Die Burgleute holen Wasser.', pause: 'es trocken ist', was: 'die Wassermenge' },
    akku: { xn: 'Zeit in h', xe: 'h', xViele: 'Stunden', yn: 'Ladung in %', ye: '%', sx: 1, sy: 10, intro: 'Ein Handy liegt am Ladekabel und wird später benutzt.', bildintro: 'Das Schaubild zeigt die Ladung von einem Handy.', '+': 'Das Handy lädt langsam.', '++': 'Das Handy lädt schnell.', 0: 'Das Handy ist aus.', '-': 'Das Handy wird benutzt.', pause: 'das Handy aus ist', was: 'die Ladung' },
  };
  const DY = { '+': 1, '++': 3, 0: 0, '-': -2 };
  const kg = () => { const name = wahl(Object.keys(G_)); return { name, ...G_[name] }; };
  // Eine Folge von Abschnitten: Nachbarn sind verschieden, die Folge bleibt im Bild.
  const folgeVon = (anzahl, { mit = [], steil = false } = {}) => suche(() => Array.from({ length: anzahl }, () => wahl(steil ? ['+', '++', '0', '-'] : ['+', '0', '-'])), (f) => f.every((x, i) => i === 0 || x !== f[i - 1]) && mit.every((x) => f.includes(x)) && f[0] !== '-' && !(f.includes('+') && f.includes('++') && !steil));
  const ptsVon = (k, folge, start = null) => { const breite = folge.map(() => 2), tief = Math.min(0, ...folge.reduce((l, x) => [...l, l.at(-1) + DY[x] * 2], [0]).slice(1)); let x = 0, y = start ?? (-tief + (k.null && tief === 0 ? 0 : 1)); const pts = [[x, y]];
    folge.forEach((a, i) => { x += breite[i]; y += DY[a] * 2 * (a === '++' ? 1 : 1); pts.push([x, y]); }); return pts; };
  const gBild = (k, folge) => { const pts = ptsVon(k, folge); if (pts.some(([, y]) => y < 0 || y > 10)) return null; return { art: 'gitter', ...sgitter({ xn: k.xn, yn: k.yn, sx: k.sx, sy: k.sy, b: pts.at(-1)[0], h: Math.max(4, ...pts.map((p) => p[1])) + 1 }, { zuege: [{ punkte: pts }] }) }; };
  const geschichte = (k, folge) => folge.map((a) => k[a]).join(' ');
  const VERL = (folge) => ({ art: 'verlauf', folge });
  // Falsche Folgen: ein Abschnitt vertauscht, zwei Abschnitte getauscht.
  const falscheFolgen = (folge, steil) => { const l = [];
    folge.forEach((a, i) => { for (const b of steil ? ['+', '++', '0', '-'] : ['+', '0', '-']) if (b !== a) { const f = [...folge]; f[i] = b; if (f.every((x, j) => j === 0 || x !== f[j - 1])) l.push(f); } });
    for (let i = 0; i < folge.length - 1; i++) { const f = [...folge]; [f[i], f[i + 1]] = [f[i + 1], f[i]]; if (f.join() !== folge.join() && f.every((x, j) => j === 0 || x !== f[j - 1])) l.push(f); }
    return mische(l).filter((f, i, all) => all.findIndex((x) => x.join() === f.join()) === i); };
  const HG = (n) => H(n, 'Steigt die Linie, wird der Wert größer. Fällt die Linie, wird der Wert kleiner.', 'Eine waagrechte Linie heißt: Der Wert bleibt gleich.', 'Gehe das Schaubild von links nach rechts Abschnitt für Abschnitt durch.');
  const geschichteZuBild = (n, anzahl, steil = false) => () => { const k = kg(), folge = folgeVon(anzahl, { steil, mit: steil ? ['++', '+'] : [] }), bild = gBild(k, folge), fl = falscheFolgen(folge, steil).slice(0, n === 'M' || n === 'E' ? 3 : 2);
    if (!bild || fl.length < 2 || fl.some((f) => !gBild(k, f))) return null;
    return auswahl(S(n, k.bildintro, 'Kreuze die passende Geschichte an.'), [opt(geschichte(k, folge), true), ...fl.map((f) => opt(geschichte(k, f), false))], HG(n), { bild, nachweis: [VERL(folge)] }); };
  const bildZuGeschichte = (n, anzahl, steil = false) => () => { const k = kg(), folge = folgeVon(anzahl, { steil, mit: steil ? ['++', '+'] : [] }), bild = gBild(k, folge), fl = falscheFolgen(folge, steil).slice(0, n === 'M' || n === 'E' ? 3 : 2);
    if (!bild || fl.length < (n === 'M' || n === 'E' ? 3 : 2) || fl.some((f) => !gBild(k, f))) return null;
    const namen = mische(['A', 'B', 'C', 'D'].slice(0, fl.length + 1));
    return karten(einfach(n) ? Z(k.intro, ...folge.map((a) => k[a]), 'Kreuze das passende Schaubild an.') : `${k.intro} ${geschichte(k, folge)} Kreuze das passende Schaubild an.`, [[namen[0], bild, true], ...fl.map((f, i) => [namen[i + 1], gBild(k, f), false])], HG(n), { nachweis: [VERL(folge)] }); };
  // Wie lange dauert der waagrechte Abschnitt?
  const pause = (n) => () => { const k = kg(), folge = folgeVon(n === 'F' ? 3 : 4, { mit: ['0'] });
    if (folge.filter((x) => x === '0').length !== 1) return null;
    const bild = gBild(k, folge); if (!bild) return null;
    const i = folge.indexOf('0'), von = 2 * i * k.sx, bis = 2 * (i + 1) * k.sx;
    return zahl(S(n, k.bildintro, `Gib an, wie viele ${k.xViele} ${k.pause}.`), bis - von, k.xe, [[bis, 'sach-frage-verfehlt'], [2, 'einteilung-uebersehen'], [von, 'sach-frage-verfehlt']], H(n, 'Suche den waagrechten Abschnitt.', 'Ein Abschnitt von 2 bis 6 dauert 6 − 2 = 4.', 'Lies Anfang und Ende vom waagrechten Abschnitt unten ab.'), { bild, nachweis: [{ art: 'abschnitt', von, bis, wie: '0', ziel: 'dauer' }] }); };
  // Abschnitte und Sätze zuordnen.
  const abschnitteZuordnen = (n) => () => { const k = kg(), folge = folgeVon(3, { mit: ['0'] });
    if (new Set(folge).size !== 3) return null;
    const bild = gBild(k, folge); if (!bild) return null;
    return zuordnen(S(n, k.bildintro, 'Ordne jedem Abschnitt den passenden Satz zu.'), folge.map((a, i) => [`von ${2 * i * k.sx} ${k.xe} bis ${2 * (i + 1) * k.sx} ${k.xe}`, k[a]]), HG(n), { bild, nachweis: [VERL(folge)] }); };
  // Punkte zu einer Geschichte mit Zahlen eintragen.
  const punkteStory = (n, anzahl) => () => { const k = kg(), folge = folgeVon(anzahl - 1, { steil: n === 'E' }), pts = ptsVon(k, folge);
    if (pts.some(([, y]) => y < 0 || y > 10) || pts.some(([x, y]) => x * k.sx === y * k.sy)) return null;
    const W = (y) => `${y * k.sy} ${k.ye}`, T = (x) => `${x * k.sx} ${k.xe}`, Was = Gross(k.was);
    const saetze = [`Am Anfang beträgt ${k.was} ${W(pts[0][1])}.`, ...folge.map((a, i) => { const [x, y] = pts[i + 1], d = Math.abs(y - pts[i][1]) * k.sy;
      return n === 'E' && a !== '0' ? `Dann ${a === '-' ? 'fällt' : 'steigt'} ${k.was} ${2 * k.sx} ${k.xe} lang um ${d / (2 * k.sx)} ${k.ye} je ${k.xe === 'min' ? 'Minute' : 'Stunde'}.` : a === '0' ? `Bis ${T(x)} bleibt ${k.was} gleich.` : `Nach ${T(x)} beträgt ${k.was} ${W(y)}.`; })];
    if (n === 'E' && !folge.some((a) => a !== '0' && Number.isInteger((Math.abs(DY[a]) * 2 * k.sy) / (2 * k.sx)))) return null;
    if (n === 'E' && folge.some((a) => a !== '0' && !Number.isInteger((Math.abs(DY[a]) * 2 * k.sy) / (2 * k.sx)))) return null;
    return punkte(einfach(n) ? Z(...saetze, `Trage die ${['zwei', 'drei', 'vier', 'fünf'][anzahl - 2]} Punkte ein.`) : `${saetze.join(' ')} Trage die ${['zwei', 'drei', 'vier', 'fünf'][anzahl - 2]} Punkte vom Anfang und vom Ende jedes Abschnitts ein.`, sgitter({ xn: k.xn, yn: k.yn, sx: k.sx, sy: k.sy, b: Math.max(8, pts.at(-1)[0] + 1), h: Math.max(6, ...pts.map((p) => p[1] + 1)) }), pts,
      [[pts.map(([x, y]) => [(y * k.sy) / k.sx, (x * k.sx) / k.sy]), 'schaubild-achsen-vertauscht'], [pts.map(([x, y]) => [x * k.sx, y * k.sy]), 'einteilung-uebersehen']],
      H(n, 'Jeder Satz nennt einen Zeitpunkt und einen Wert. Gehe erst nach rechts zur Zeit und dann nach oben zum Wert.', 'Bleibt der Wert gleich, liegt der neue Punkt auf derselben Höhe.', `Der erste Punkt liegt bei 0 ${k.xe} und ${W(pts[0][1])}.`), { nachweis: [PUNKTE(pts), VERL(folge)] }); };
  // Schaubild als Bild gelesen: Eine fallende Linie ist kein Weg bergab.
  const alsBild = (n) => () => { const k = { name: 'schulweg', ...G_.schulweg }, folge = suche(() => folgeVon(n === 'G' ? 3 : 4), (f) => f.at(-1) === '-' && f.includes('+')), bild = gBild(k, folge), kn = kind();
    if (!bild) return null;
    const o = [opt(einfach(n) ? 'Das stimmt nicht. Das Kind kommt dem Haus wieder näher.' : 'Das stimmt nicht. Die Entfernung wird kleiner: Das Kind kommt dem Haus wieder näher.', true), opt(einfach(n) ? 'Das stimmt. Die Linie geht nach unten.' : 'Das stimmt. Die Linie geht nach unten, also geht auch der Weg nach unten.', false, 'fkt-schaubild-als-bild'), opt(einfach(n) ? 'Das stimmt nicht. Das Kind bleibt stehen.' : 'Das stimmt nicht. Im letzten Abschnitt bleibt das Kind stehen.', false), opt('Das stimmt. Bergab ist das Kind schneller, deshalb fällt die Linie.', false, 'fkt-schaubild-als-bild')];
    return auswahl(S(n, k.bildintro, `${kn} sagt: „Im letzten Abschnitt geht das Kind bergab.“`, 'Beurteile die Aussage.'), o, H(n, 'Lies zuerst die Größe an der Achse nach oben.', 'Fällt die Linie, wird die Entfernung kleiner.', 'Die Linie zeigt die Entfernung von zu Hause. Sie zeigt nicht den Weg.'), { bild, nachweis: [URTEIL(false), VERL(folge)] }); };
  // Der Abschnitt, der nicht zur Geschichte passt.
  const fehlerStory = (n) => () => { const k = kg(), folge = folgeVon(4), i = zz(1, 3), falsch = [...folge]; falsch[i] = wahl(['+', '0', '-'].filter((x) => x !== folge[i] && x !== folge[i - 1] && x !== folge[i + 1]));
    if (!falsch[i]) return null;
    const bild = gBild(k, falsch); if (!bild || !gBild(k, folge)) return null;
    return zahl(`${k.intro} ${geschichte(k, folge)} Das Schaubild soll diese Geschichte zeigen, aber ein Abschnitt passt nicht. Gib an, bei wie vielen ${k.xViele} dieser Abschnitt beginnt.`, 2 * i * k.sx, k.xe, [[2 * (i + 1) * k.sx, 'sach-frage-verfehlt'], [i + 1, 'einteilung-uebersehen']], H(n, 'Vergleiche Satz für Satz mit den Abschnitten im Schaubild, von links nach rechts.'), { bild, nachweis: [VERL(falsch), FREI(`Abschnitt ${i + 1} passt nicht zum Satz „${k[folge[i]]}“`)] }); };

  sechs(T1, 'F', [geschichteZuBild('F', 3), bildZuGeschichte('F', 3), pause('F'), geschichteZuBild('F', 3), abschnitteZuordnen('F'), bildZuGeschichte('F', 3)]);
  sechs(T1, 'G', [geschichteZuBild('G', 3, true), pause('G'), bildZuGeschichte('G', 4), abschnitteZuordnen('G'), punkteStory('G', 3), alsBild('G')]);
  sechs(T1, 'M', [bildZuGeschichte('M', 4), punkteStory('M', 4), geschichteZuBild('M', 4, true), pause('M'), rate('M', T1), alsBild('M')]);
  sechs(T1, 'E', [geschichteZuBild('E', 4, true), punkteStory('E', 5), bildZuGeschichte('E', 4, true), alsBild('E'), rate('E', T1), fehlerStory('E')]);

  // ================= Z1: Funktion oder nicht =================
  const JA = 'Ja. Zu jedem x-Wert gehört genau ein y-Wert.', NEIN = 'Nein. Zu einem x-Wert gehören zwei y-Werte.', FALLE = 'Nein. Ein y-Wert kommt zweimal vor.';
  const HZ = (n) => H(n, 'Prüfe jeden x-Wert: Gehört zu ihm nur ein y-Wert?', 'Die Wertepaare (2|3) und (2|5) haben denselben x-Wert. Das ist keine Funktion.', 'Suche einen x-Wert, der zweimal vorkommt.');
  // Wertepaare: eine Funktion oder nicht. falle: Ein y-Wert kommt doppelt vor (trotzdem eine Funktion).
  const paareVon = (n, ist, { falle = false, anzahl = 5 } = {}) => suche(() => { const neg = n !== 'F', xs = mische(neg ? [-3, -2, -1, 0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5, 6]).slice(0, anzahl).sort((p, q) => p - q), ys = xs.map(() => (neg ? zz(-3, 4) : zz(0, 6)));
    if (falle) ys[1] = ys[3];
    if (!ist) { const i = zz(0, anzahl - 2); xs[i + 1] = xs[i]; }
    return xs.map((x, i) => [x, ys[i]]);
  }, (l) => { const xs = l.map((p) => p[0]), ys = l.map((p) => p[1]), doppeltX = xs.length - new Set(xs).size, doppeltY = ys.length - new Set(ys).size;
    return doppeltX === (ist ? 0 : 1) && doppeltY === (falle ? 1 : 0) && new Set(l.map((p) => p.join())).size === l.length && l.every(([x, y]) => x !== y || n !== 'F'); });
  const optionenFkt = (n, ist, falle) => (n === 'F' ? [opt(JA, ist), opt(NEIN, !ist, ist ? 'fkt-mehrere-werte' : undefined)] : [opt(JA, ist, ist ? undefined : 'fkt-mehrere-werte'), opt(NEIN, !ist), opt(FALLE, false, 'fkt-mehrere-werte')]);
  const tabFkt = (n, ist, falle = false) => () => { const paare = paareVon(n, ist, { falle });
    return auswahl(S(n, 'Die Wertetabelle zeigt eine Zuordnung.', einfach(n) ? 'Kreuze an: Funktion oder keine Funktion.' : 'Entscheide, ob die Zuordnung eine Funktion ist.'), optionenFkt(n, ist, falle), HZ(n), { bild: wbild({ namen: ['x', 'y'], paare }), nachweis: [EIND(paare, ist)] }); };
  const punktBild = (n, paare) => kbild(n === 'F' ? { x0: 0, x1: 7, y0: 0, y1: 7 } : KLEIN, { punkte: paare.map(([x, y]) => PKT(null, x, y)) });
  const punkteFkt = (n, ist, falle = false) => () => { const paare = paareVon(n, ist, { falle });
    return auswahl(S(n, 'Die Punkte im Bild zeigen eine Zuordnung.', einfach(n) ? 'Kreuze an: Funktion oder keine Funktion.' : 'Entscheide, ob die Zuordnung eine Funktion ist.'), optionenFkt(n, ist, falle), H(n, 'Liegen zwei Punkte genau übereinander, gehören zu einem x-Wert zwei y-Werte.', 'Die Punkte (2|3) und (2|5) liegen übereinander. Das ist keine Funktion.', 'Suche zwei Punkte, die genau übereinander liegen.'), { bild: punktBild(n, paare), nachweis: [EIND(paare, ist)] }); };
  // Linien: Kreis, senkrechte Gerade, liegendes V (keine Funktion); waagrechte Gerade, schräge Gerade, V (Funktion).
  const FORMEN = {
    kreis: { ist: false, teile: () => ({ kreise: [{ m: [0, 0], r: wahl([2, 3]) }] }), name: 'der Kreis' },
    senkrecht: { ist: false, teile: () => { const x = wahl([-2, 1, 2, 3]); return { linien: [{ a: [x, -3], b: [x, 3], art: 'gerade', stil: 'farbe' }] }; }, name: 'die senkrechte Gerade' },
    liegend: { ist: false, teile: () => ({ zuege: [{ punkte: [[3, 3], [-2, 0], [3, -3]] }] }), name: 'das liegende V' },
    waagrecht: { ist: true, teile: () => { const y = wahl([-2, 1, 2, 3]); return { linien: [{ a: [-3, y], b: [3, y], art: 'gerade', stil: 'farbe' }] }; }, name: 'die waagrechte Gerade' },
    schraeg: { ist: true, teile: () => { const m = wahl([1, -1]); return { linien: [{ a: [-2, -2 * m], b: [2, 2 * m], art: 'gerade', stil: 'farbe' }] }; }, name: 'die schräge Gerade' },
    vau: { ist: true, teile: () => ({ zuege: [{ punkte: [[-3, 3], [0, -2], [3, 3]] }] }), name: 'das V' },
    zickzack: { ist: true, teile: () => ({ zuege: [{ punkte: [[-4, -1], [-2, 2], [0, -1], [2, 2], [4, -1]] }] }), name: 'die Zickzacklinie' },
  };
  const formBild = (name) => kbild(KLEIN, FORMEN[name].teile());
  const linieFkt = (n, namen) => () => { const name = wahl(namen), f = FORMEN[name];
    return auswahl(S(n, 'Das Bild zeigt eine Zuordnung.', einfach(n) ? 'Kreuze an: Funktion oder keine Funktion.' : 'Entscheide, ob die Zuordnung eine Funktion ist.'), n === 'G' ? [opt(JA, f.ist, f.ist ? undefined : 'fkt-mehrere-werte'), opt('Nein. Zu einem x-Wert gehören mehrere y-Werte.', !f.ist, f.ist ? 'fkt-mehrere-werte' : undefined)]
      : [opt(JA, f.ist, f.ist ? undefined : 'fkt-mehrere-werte'), opt('Nein. Zu einem x-Wert gehören mehrere y-Werte.', !f.ist, f.ist ? 'fkt-mehrere-werte' : undefined), opt('Nein. Die Linie ist keine Gerade.', false), opt('Ja. Die Linie hat keine Lücke.', false)],
      H(n, 'Gehe an jeder Stelle der x-Achse senkrecht nach oben und unten.', 'Triffst du die Linie zweimal, ist es keine Funktion.', 'Lege in Gedanken ein Lineal senkrecht an das Bild.'), { bild: formBild(name), nachweis: [URTEIL(f.ist), FREI(`${f.name}: ${f.ist ? 'jede senkrechte Linie trifft höchstens einmal' : 'eine senkrechte Linie trifft mehrfach'}`)] }); };
  // Bildkarten: das Bild, das (k)eine Funktion zeigt.
  const kartenFkt = (n, gesucht) => () => { const gut = mische(Object.keys(FORMEN).filter((x) => FORMEN[x].ist === gesucht)), andere = mische(Object.keys(FORMEN).filter((x) => FORMEN[x].ist !== gesucht)), anzahl = n === 'G' ? 3 : 4, namen = mische(['A', 'B', 'C', 'D'].slice(0, anzahl));
    return karten(S(n, 'Die Bilder zeigen Zuordnungen.', einfach(n) ? Z(gesucht ? 'Nur ein Bild zeigt eine Funktion.' : 'Ein Bild zeigt keine Funktion.', 'Kreuze dieses Bild an.') : gesucht ? 'Kreuze das Bild an, das eine Funktion zeigt.' : 'Kreuze das Bild an, das keine Funktion zeigt.'), [[namen[0], formBild(gut[0]), true], ...andere.slice(0, anzahl - 1).map((x, i) => [namen[i + 1], formBild(x), false, 'fkt-mehrere-werte'])],
      H(n, 'Bei einer Funktion gehört zu jedem x-Wert nur ein y-Wert.', 'Eine senkrechte Linie darf das Schaubild nur einmal treffen.', 'Prüfe jedes Bild mit einem senkrechten Lineal.'), { nachweis: [FREI(`${FORMEN[gut[0]].name} ist ${gesucht ? 'eine' : 'keine'} Funktion, die anderen Bilder ${gesucht ? 'nicht' : 'schon'}`)] }); };
  // Der x-Wert mit zwei y-Werten.
  const xNennen = (n, bild) => () => { const paare = paareVon(n, false, { anzahl: 6 }), xs = paare.map((p) => p[0]), x = xs.find((v, i) => xs.indexOf(v) !== i), ys = paare.filter((p) => p[0] === x).map((p) => p[1]);
    return zahl(`${bild ? 'Die Punkte im Bild zeigen' : 'Die Wertetabelle zeigt'} eine Zuordnung, die keine Funktion ist. Gib den x-Wert an, zu dem zwei y-Werte gehören.`, x, null, [[ys[0], 'fkt-xy-vertauscht'], [ys[1], 'fkt-xy-vertauscht']], H(n, bild ? 'Suche zwei Punkte, die genau übereinander liegen. Lies ihren x-Wert an der Achse nach rechts ab.' : 'Suche in der oberen Zeile eine Zahl, die zweimal vorkommt.', bild ? 'Gehe von den beiden Punkten senkrecht zur x-Achse.' : 'Vergleiche die Zahlen der oberen Zeile der Reihe nach.'), { bild: bild ? punktBild(n, paare) : wbild({ namen: ['x', 'y'], paare }), nachweis: [EIND(paare, false), FREI(`x = ${x} hat zwei y-Werte`)] }); };
  // Zuordnungen aus dem Alltag.
  const ALLTAG = [['Jedem Kind der Klasse wird sein Geburtstag zugeordnet.', true], ['Jedem Geburtstag werden alle Kinder der Klasse mit diesem Geburtstag zugeordnet.', false], ['Jedem Auto wird sein Kennzeichen zugeordnet.', true], ['Jeder Mutter werden ihre Kinder zugeordnet.', false], ['Jedem Kind wird seine Mutter zugeordnet.', true], ['Jeder Uhrzeit wird die Temperatur zu dieser Uhrzeit zugeordnet.', true], ['Jeder Temperatur werden alle Uhrzeiten mit dieser Temperatur zugeordnet.', false], ['Jeder Burg wird ihr höchster Turm zugeordnet.', true], ['Jedem Ritter werden seine Pferde zugeordnet.', false], ['Jeder Zahl wird ihr Doppeltes zugeordnet.', true], ['Jedem Buch wird seine Seitenzahl zugeordnet.', true], ['Jeder Seitenzahl werden alle Bücher mit dieser Seitenzahl zugeordnet.', false]];
  const alltag = (n) => () => { const anzahl = n === 'M' ? 4 : 5, l = suche(() => mische(ALLTAG).slice(0, anzahl), (x) => { const r = x.filter((y) => y[1]).length; return r >= 2 && r < anzahl; });
    return auswahl('Kreuze alle Zuordnungen an, die Funktionen sind.', l.map(([t, ist]) => opt(t, ist, ist ? undefined : 'fkt-mehrere-werte')), H(n, 'Frage bei jeder Zuordnung: Gibt es zu einem ersten Wert mehrere zweite Werte? Dann ist es keine Funktion.', 'Eine Mutter kann mehrere Kinder haben. Ein Kind hat aber nur eine Mutter.'), { mehrfach: true, nachweis: [FREI('Eine Funktion ordnet jedem ersten Wert genau einen zweiten Wert zu')] }); };
  // Ein Wertepaar ergänzen, sodass es eine Funktion bleibt.
  const ergaenzen = (n) => () => { const paare = paareVon(n, true, { anzahl: 4 }), xs = paare.map((p) => p[0]), neu = wahl([-4, 5, 6].filter((x) => !xs.includes(x))), [xa, ya] = paare[1], [, yb] = paare[2];
    return auswahl('Die Wertetabelle zeigt eine Funktion. Ein Wertepaar soll dazukommen. Kreuze das Wertepaar an, mit dem die Zuordnung eine Funktion bleibt.', [opt(`(${zt(neu)}|${zt(yb)})`, true), opt(`(${zt(xa)}|${zt(ya + 2)})`, false, 'fkt-mehrere-werte'), opt(`(${zt(paare[2][0])}|${zt(yb - 3)})`, false, 'fkt-mehrere-werte'), opt(`(${zt(paare[0][0])}|${zt(paare[0][1] + 1)})`, false, 'fkt-mehrere-werte')],
      H(n, 'Der neue x-Wert darf noch nicht in der Tabelle stehen. Ein y-Wert darf mehrfach vorkommen.', 'Vergleiche den x-Wert von jedem Wertepaar mit der oberen Zeile der Tabelle.'), { bild: wbild({ namen: ['x', 'y'], paare }), nachweis: [EIND([...paare, [neu, yb]], true), { ...EIND([...paare, [xa, ya + 2]], false), teil: true }] }); };
  // Die Umkehrung einer Funktion.
  const umkehrung = (n, bild = false) => () => { const falle = zz(0, 1) === 1, paare = paareVon(n, true, { falle, anzahl: 5 }), um = paare.map(([x, y]) => [y, x]);
    return auswahl(`${bild ? 'Die Punkte im Bild zeigen' : 'Die Wertetabelle zeigt'} eine Funktion. Bei der Umkehrung wird jedem y-Wert sein x-Wert zugeordnet. Entscheide, ob auch die Umkehrung eine Funktion ist.`, [opt('Ja. Jeder y-Wert kommt nur einmal vor.', !falle), opt('Nein. Ein y-Wert kommt zweimal vor, zu ihm gehören dann zwei x-Werte.', falle), opt('Ja. Die Umkehrung einer Funktion ist immer eine Funktion.', false, 'fkt-mehrere-werte'), opt('Nein. Eine Umkehrung ist nie eine Funktion.', false)],
      H(n, 'Vertausche in Gedanken die beiden Zeilen. Prüfe dann, ob in der neuen oberen Zeile eine Zahl doppelt steht.', 'Suche einen y-Wert, der zweimal vorkommt.'), { bild: bild ? punktBild(n, paare) : wbild({ namen: ['x', 'y'], paare }), nachweis: [EIND(um, !falle)] }); };
  // Begründen: senkrechte Gerade.
  const begruenden = (n) => () => { const x = wahl([-2, 2, 3]);
    return auswahl(`Die Gerade im Bild verläuft senkrecht durch x = ${zt(x)}. Begründe, warum sie nicht das Schaubild einer Funktion ist.`, [opt(`Zum x-Wert ${zt(x)} gehören unendlich viele y-Werte.`, true), opt('Die Gerade geht nicht durch den Nullpunkt.', false), opt('Zu jedem y-Wert gehört derselbe x-Wert.', false, 'fkt-mehrere-werte'), opt('Die Gerade hat keine Steigung, die man ablesen kann.', false), opt('Die Gerade schneidet die y-Achse nicht.', false)],
      H(n, 'Eine Funktion ordnet jedem x-Wert genau einen y-Wert zu. Prüfe das für den x-Wert der Geraden.'), { bild: kbild(KLEIN, { linien: [{ a: [x, -3], b: [x, 3], art: 'gerade', stil: 'farbe' }] }), nachweis: [FREI('Alle Punkte der Geraden haben denselben x-Wert'), EIND([[x, 1], [x, 2]], false)].map((e) => (e.art === 'eindeutig' ? { ...e, teil: true } : e)) }); };

  sechs(Z1, 'F', [tabFkt('F', true), tabFkt('F', false), punkteFkt('F', false), punkteFkt('F', true), tabFkt('F', false), punkteFkt('F', false)]);
  sechs(Z1, 'G', [tabFkt('G', false), punkteFkt('G', true), linieFkt('G', ['kreis', 'senkrecht', 'schraeg']), tabFkt('G', true, true), linieFkt('G', ['waagrecht', 'liegend', 'vau']), kartenFkt('G', false)]);
  sechs(Z1, 'M', [linieFkt('M', ['kreis', 'liegend', 'waagrecht', 'zickzack']), xNennen('M', false), alltag('M'), punkteFkt('M', true, true), ergaenzen('M'), umkehrung('M')]);
  sechs(Z1, 'E', [kartenFkt('E', true), alltag('E'), umkehrung('E', true), begruenden('E'), xNennen('E', true), ergaenzen('E')]);
}
