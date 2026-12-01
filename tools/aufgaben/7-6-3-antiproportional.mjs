// Aufgaben zu 7.6.3 „Antiproportionale Zuordnungen“ (Lernziele A1, A2) nach ADR 0015 und ADR 0064.
// Anders als in Klasse 6 (dort nur E) üben hier alle vier Stufen. F und G arbeiten mit vorgegebener Tabelle.
// A1: antiproportionale Zuordnungen erkennen (Tabelle, Text, Schaubild). Die Hälfte der Erkenn-Aufgaben ist nicht antiproportional:
//     proportionale Zuordnungen und gleichmäßig fallende („je mehr, desto weniger“ reicht nicht).
// A2: Tabellen ergänzen und das Schaubild lesen. F verdoppelt und halbiert in Gegenrichtung, G rechnet mit dem Produkt, M auch mit ,5,
//     E rückwärts und mit Fehlersuche. Ab G trägt das Kind Punkte ein (nur Wertepaare auf Gitterpunkten). Die Kurve zeichnet es nur im Heft, ab M.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs, H, FREI, E, t, zahl, luecken, lk, LK, wertetabelle, wbild, achsen, sbild, kurve, karten, punkteEintragen, paarText,
  TAB, DS, EIN, ABL, PKT, WERT, URTEIL, KARTE, S, kp, ka, f7, Y7, je7, antiPaare, A_STUECK, A_ALLE } from './7-6-zuordnungen.mjs';

const A1 = '7.6.3-A1', A2 = '7.6.3-A2';
const ANTI = 'Die Zuordnung ist antiproportional.', NICHT = 'Die Zuordnung ist nicht antiproportional.';
const pt = (k, paare) => paarText(paare, f7(k));
const tab = (k, paare, n) => ({ ...(n ? { n } : {}), namen: [k.xn, k.yn], paare: pt(k, paare) });
const produkt = (k, [x, y]) => `${t(x)} · ${f7(k)(y)}`;
// F: Wertepaare zum Verdoppeln (x, 2x, 4x). Das Produkt bleibt gleich, alle Werte sind ganz.
const doppelPaare = (k) => suche(() => { const p = wahl(k.k.F), x0 = wahl(k.xs ? [20, 30, 40] : [1, 2, 3, 4, 5]); return { p, paare: [x0, 2 * x0, 4 * x0].map((x) => [E(x), E(p) / x]) }; }, (r) => r.paare.every(([, y]) => y % 1000 === 0 && y >= 1000));
// Gleichmäßig fallend, also weder proportional noch antiproportional.
const FALLEND = [{ xn: 'Zeit in h', yn: 'Akkuladung in %' }, { xn: 'Zeit in min', yn: 'Wasser in der Wanne in l' }, { xn: 'Brenndauer in h', yn: 'Länge der Kerze in cm' }, { xn: 'Zeit in Tagen', yn: 'Heu im Burgstall in kg' }];
const fallendPaare = (xs = [1, 2, 4]) => suche(() => { const d = wahl([2, 3, 5]), start = d * xs.at(-1) + wahl([4, 6, 8, 10]); return xs.map((x) => [E(x), E(start - d * x)]); }, (p) => !p.every(([x, y]) => x * y === p[0][0] * p[0][1]));
// Schaubilder antiproportionaler Zuordnungen, bei denen viele Wertepaare auf Gitterpunkten liegen. p: Produkt, sx, sy: Schritte der Achsen.
export const GITTER = [{ p: 12, sx: 1, sy: 1, xs: [1, 2, 3, 4, 6, 12], b: 13, h: 13 }, { p: 24, sx: 1, sy: 2, xs: [1, 2, 3, 4, 6, 12], b: 13, h: 13 }, { p: 18, sx: 1, sy: 1, xs: [2, 3, 6, 9], b: 10, h: 10 }, { p: 20, sx: 1, sy: 2, xs: [1, 2, 5, 10], b: 11, h: 11 }, { p: 36, sx: 1, sy: 2, xs: [2, 3, 6, 9], b: 10, h: 10 }];
export const GITTER_FAHRT = [{ p: 120, sx: 10, sy: 1, xs: [10, 20, 30, 40, 60, 120], b: 13, h: 13 }, { p: 240, sx: 10, sy: 2, xs: [10, 20, 30, 40, 60, 120], b: 13, h: 13 }];
export const gitterFuer = (k) => wahl(k.name === 'fahrt' ? GITTER_FAHRT : GITTER);
export const achsenAnti = (k, gt) => achsen([k.xn, E(gt.sx)], [k.yn, E(gt.sy)], gt.b, gt.h);
// Schaubild: bei Stückzahlen nur Punkte, sonst die Kurve.
export const antiBild = (k, gt, xs = gt.xs) => { const a = achsenAnti(k, gt); return sbild(a, k.stueck ? { punkte: xs.map((x) => [E(x), E(gt.p / x)]) } : { zuege: [{ punkte: kurve(a, gt.p * 1e6) }] }); };

export function antiproportional7() {
  // ================= A1: erkennen =================
  // F: Tabelle prüfen mit „Zum Doppelten gehört die Hälfte“. art: 'anti', 'prop' oder 'fallend'.
  const pruefeF = (art, namen) => () => { const k = art === 'anti' ? ka(namen) : art === 'prop' ? kp('karren', 'tonne', 'zug', 'drucker') : wahl(FALLEND);
    const jF = art === 'prop' ? je7(k, 'F') : 0, paare = art === 'anti' ? doppelPaare(k).paare : art === 'prop' ? [1, 2, 4].map((x) => [E(x), x * jF]) : fallendPaare(), f = art === 'fallend' ? t : f7(k);
    return auswahl(Z('Prüfe die Zahlen in der Tabelle.', 'Entscheide.'), [opt(ANTI, art === 'anti', art === 'fallend' ? 'je-weniger-antiproportional' : art === 'prop' ? 'prop-antiproportional-gerechnet' : undefined), opt(NICHT, art !== 'anti')],
      H('F', 'Antiproportional heißt: Zum Doppelten gehört die Hälfte.', 'Bei „2 → 12“ und „4 → 6“ gehört zum Doppelten die Hälfte.', `Vergleiche die Spalten für ${t(paare[0][0])} und ${t(paare[1][0])}.`), { bild: wbild({ namen: [k.xn, k.yn], paare: paarText(paare, f) }), nachweis: [EIN(paarText(paare, f), { anti: ANTI, prop: NICHT, keines: NICHT })] }); };
  // F und G: das passende Wertepaar.
  const passend = (n, namen) => () => { const k = ka(namen), paare = n === 'F' ? doppelPaare(k).paare.slice(0, 2) : antiPaare(k, n, 2).paare, [[x0, y0], [x1, y1]] = paare, o = (y) => `${k.kurz(x1)} → ${Y7(k, y)}`;
    const falsch = [[(y0 * x1) / x0, 'anti-proportional-gerechnet'], [y0 - (x1 - x0), 'prop-addiert'], [y0, undefined], [y1 + 1000, undefined]].filter(([v], i, l) => Number.isInteger(v) && v > 0 && v !== y1 && l.findIndex(([w]) => w === v) === i).slice(0, 3);
    return auswahl(Z(S(n, k.bed, k.geg(x0, y0)), 'Die Zuordnung ist antiproportional.', 'Kreuze die passende Zuordnung an.'), [opt(o(y1), true), ...falsch.map(([v, fv]) => opt(o(v), false, fv))],
      H(n, 'Zum Doppelten gehört die Hälfte.', 'Aus „2 → 12“ wird „4 → 6“.', `Vergleiche ${t(x1)} mit ${t(x0)}. Rechne beim zweiten Wert in die Gegenrichtung.`), { bild: wbild(tab(k, [[x0, y0]])), nachweis: [DS('anti', pt(k, [[x0, y0]])[0], t(x1), f7(k)(y1))] }); };
  // F: zwei Tabellen, genau eine ist antiproportional.
  const waehleF = (namen) => () => { const k = ka(namen), { paare } = doppelPaare(k), [na, nb] = mische(['A', 'B']), andere = wahl([paare.map(([x], i) => [x, paare[0][1] - i * 2000]), paare.map(([x, y], i) => [x, paare[2][1] * 2 ** i])]);
    if (andere.some(([, y]) => y <= 0) || JSON.stringify(andere) === JSON.stringify(paare)) return null;
    const tabs = [{ n: na, p: paare, r: true }, { n: nb, p: andere, r: false }].sort((p, q) => p.n.localeCompare(q.n)), optionen = tabs.map((x) => opt(`Tabelle ${x.n}`, x.r, x.r ? undefined : 'je-weniger-antiproportional'));
    return { ...auswahl(Z('Kreuze die antiproportionale Zuordnung an.'), optionen, H('F', 'In der richtigen Tabelle gehört zum Doppelten die Hälfte.', 'Bei „2 → 12“ und „4 → 6“ gehört zum Doppelten die Hälfte.', 'Vergleiche in jeder Tabelle die ersten beiden Spalten.'),
      { bild: wbild(...tabs.map((x) => tab(k, x.p, `Tabelle ${x.n}`))), nachweis: [{ art: 'tabwahl', regel: 'anti' }] }), optionen }; };
  // Aussage beurteilen: „Je mehr, desto weniger“ reicht nicht.
  const jeMehr = (n, antiWahr) => () => { const k = antiWahr ? ka(A_ALLE) : wahl(FALLEND), kn = kind(), r = antiWahr ? (n === 'F' ? doppelPaare(k) : antiPaare(k, n, 3)) : null, paare = antiWahr ? r.paare : fallendPaare(n === 'F' ? [1, 2, 4] : [2, 3, 6]), f = antiWahr ? f7(k) : t;
    const einfach = n === 'F' || n === 'G';
    const richtig = antiWahr ? (einfach ? 'Stimmt. Aber die Begründung reicht nicht: Zum Doppelten muss die Hälfte gehören.' : `Falsch. Die Begründung reicht nicht. Antiproportional ist die Zuordnung nur, weil das Produkt immer ${r.p} ist.`) : (einfach ? 'Falsch. Zum Doppelten gehört nicht die Hälfte.' : 'Falsch. Die Produkte der Wertepaare sind verschieden. Die Zuordnung ist nicht antiproportional.');
    const falsch = antiWahr ? (einfach ? [opt('Falsch. Zum Doppelten gehört nicht die Hälfte.', false), opt('Falsch. Die Zuordnung ist proportional.', false, 'anti-proportional-gerechnet')] : [opt('Stimmt. „Je mehr, desto weniger“ gilt nur bei antiproportionalen Zuordnungen.', false, 'je-weniger-antiproportional'), opt('Falsch. Die Produkte der Wertepaare sind verschieden. Die Zuordnung ist nicht antiproportional.', false), opt('Falsch. Die Zuordnung ist proportional.', false, 'anti-proportional-gerechnet')])
      : (einfach ? [opt('Stimmt. Der zweite Wert wird immer kleiner.', false, 'je-weniger-antiproportional'), opt('Stimmt. Zum Doppelten gehört die Hälfte.', false)] : [opt('Stimmt. „Je mehr, desto weniger“ gilt nur bei antiproportionalen Zuordnungen.', false, 'je-weniger-antiproportional'), opt(`Stimmt. Das Produkt ist immer ${(paare[0][0] * paare[0][1]) / 1e6}.`, false), opt('Falsch. Die Zuordnung ist proportional.', false, 'anti-proportional-gerechnet')]);
    const doppel = paare.flatMap((a) => paare.filter((b) => b[0] === 2 * a[0]).map((b) => [a, b]))[0] ?? paare;
    const text = einfach ? Z(`${kn} sagt: „Der zweite Wert wird kleiner.`, 'Also ist die Zuordnung antiproportional.“', 'Beurteile die Aussage mit der Tabelle.') : Z(`${kn} sagt: „Je größer der erste Wert, desto kleiner der zweite. Also ist die Zuordnung antiproportional.“`, 'Beurteile die Begründung mit der Tabelle.');
    return auswahl(text, [opt(richtig, true), ...falsch], H(n, 'Prüfe: Gehört zum Doppelten die Hälfte?', '„Je mehr, desto weniger“ reicht nicht.', `Vergleiche die Spalten für ${t(doppel[0][0])} und ${t(doppel[1][0])}.`),
      { bild: wbild({ namen: [k.xn, k.yn], paare: paarText(paare, f) }), nachweis: [EIN(paarText(paare, f), null, { ist: antiWahr ? 'anti' : 'keines' }), ...(einfach ? [] : paare.slice(0, 2).map((x) => `${t(x[0])} · ${t(x[1])} = ${t((x[0] * x[1]) / 1000)}`)), URTEIL(antiWahr && einfach)] }); };
  // Ab G: Tabelle mit Produkt (und ab M mit Quotient) einordnen. art: 'anti', 'prop' oder 'fallend'.
  const ANTW = { anti: (p, m) => (m ? `Antiproportional. Die Wertepaare sind produktgleich: immer ${p}.` : `Antiproportional. Das Produkt ist immer ${p}.`), prop: (q) => `Proportional. Der Quotient ist immer ${q}.`, keines: 'Keines von beiden. Weder das Produkt noch der Quotient bleibt gleich.' };
  const einordnen = (n, art, namen = A_ALLE, halbe = false) => () => { const anti = art === 'anti' ? ka(namen) : null, q = wahl([2, 3, 4, 5]), m = n !== 'G';
    const k = anti ?? (art === 'prop' ? kp('karren', 'tonne', 'zug', 'drucker') : wahl(FALLEND)), r = anti ? antiPaare(anti, n, 3, { halbe }) : null;
    const paare = anti ? r.paare : art === 'prop' ? mische([2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b).map((x) => [E(x), E(q * x)]) : fallendPaare([2, 3, 6]);
    const prod = (paare[0][0] * paare[0][1]) / 1e6, quot = (paare[0][1] * 1000) / paare[0][0];
    const optionen = n === 'G' ? [opt(art === 'anti' ? ANTW.anti(prod, false) : 'Antiproportional. Das Produkt ist immer gleich.', art === 'anti', art === 'fallend' ? 'je-weniger-antiproportional' : undefined), opt('Nicht antiproportional. Die Produkte sind verschieden.', art !== 'anti'), opt(art === 'anti' ? 'Nicht antiproportional. Der zweite Wert wird kleiner.' : 'Antiproportional. Der zweite Wert ändert sich.', false)]
      : [opt(ANTW.anti(prod, true), art === 'anti', art === 'fallend' ? 'je-weniger-antiproportional' : undefined), quot % 500 === 0 ? opt(ANTW.prop(t(quot)), art === 'prop') : opt('Proportional. Zum Doppelten gehört das Doppelte.', false), opt(ANTW.keines, art === 'fallend'), opt(art === 'prop' ? 'Antiproportional. Beide Werte werden größer.' : 'Antiproportional. Der zweite Wert wird kleiner. Mehr muss man nicht prüfen.', false, 'je-weniger-antiproportional')];
    const wenn = n === 'G' ? { anti: ANTW.anti(prod, false).replace('. ', '.\n'), prop: 'Nicht antiproportional.\nDie Produkte sind verschieden.', keines: 'Nicht antiproportional.\nDie Produkte sind verschieden.' } : { anti: ANTW.anti(prod, true), prop: ANTW.prop(t(quot)), keines: ANTW.keines };
    return auswahl(Z(n === 'G' ? 'Berechne für jede Spalte das Produkt.' : 'Prüfe die Wertepaare der Tabelle mit dem Produkt und mit dem Quotienten.', n === 'G' ? 'Entscheide.' : 'Entscheide und begründe.'), optionen,
      H(n, 'Antiproportional: Das Produkt der Wertepaare ist immer gleich.', 'Bei „2 → 12“ und „4 → 6“ ist das Produkt beide Male 24.', `Rechne ${t(paare[0][0])} · ${t(paare[0][1])} und ${t(paare[1][0])} · ${t(paare[1][1])}.`), { bild: wbild({ namen: [k.xn, k.yn], paare: paarText(paare) }), nachweis: [EIN(paarText(paare), wenn), ...(art === 'anti' ? paare.slice(0, 2).map((x) => `${t(x[0])} · ${t(x[1])} = ${prod}`) : [])] }); };
  // Bildkarten: Welches Schaubild zeigt eine antiproportionale Zuordnung?
  const kartenwahl = (n, anzahl) => () => { const k = ka('fahrt', 'beet'), a = achsen([k.xn, k.name === 'fahrt' ? 10000 : 1000], [k.yn, 1000], 8, 8), sx = a.x[1], p = wahl([6, 8, 12]), namenK = mische(['A', 'B', 'C', 'D'].slice(0, anzahl));
    const liste = [[sbild(a, { zuege: [{ punkte: kurve(a, p * sx * 1000) }] }), true], [sbild(a, { zuege: [{ punkte: [[0, 8000], [8 * sx, 0]] }] }), false, 'je-weniger-antiproportional'], [sbild(a, { zuege: [{ punkte: [[0, 0], [8 * sx, wahl([4000, 8000])]] }] }), false, 'anti-proportional-gerechnet'], [sbild(a, { zuege: [{ punkte: [[0, 6000], [4 * sx, 2000], [8 * sx, 2000]] }] }), false]].slice(0, anzahl);
    return karten(Z(k.bed, 'Kreuze das Schaubild der antiproportionalen Zuordnung an.'), liste.map(([bild, r, fv], i) => [namenK[i], bild, r, fv]),
      H(n, 'Das Schaubild einer antiproportionalen Zuordnung ist eine gebogene Kurve.', 'Die Kurve fällt und berührt keine Achse.', 'Prüfe ein Wertepaar: Zum Doppelten gehört die Hälfte.'), { nachweis: [KARTE('anti')] }); };
  // Situationen: Welche Zuordnung ist antiproportional?
  const SITU = [['Anzahl der Bagger → Zeit für die Baugrube\nAlle Bagger arbeiten gleich schnell.', true], ['Anzahl der Personen → Beitrag je Person\nDer Preis für das Geschenk bleibt gleich.', true], ['Geschwindigkeit → Fahrzeit\nDie Strecke bleibt gleich.', true], ['Anzahl der Ritter → Tage für den Vorrat\nJeder Ritter isst gleich viel.', true], ['Länge eines Beets → Breite\nDer Flächeninhalt bleibt gleich.', true],
    ['Anzahl der Kinokarten → Preis\nJede Karte kostet gleich viel.', false, 'anti-proportional-gerechnet'], ['Zeit → Akkuladung eines Handys', false, 'je-weniger-antiproportional'], ['Alter eines Kindes → Körpergröße', false], ['Zeit → Strecke eines Zugs\nDer Zug fährt gleich schnell.', false, 'anti-proportional-gerechnet'], ['Brenndauer → Länge einer Kerze', false, 'je-weniger-antiproportional'], ['Anzahl der Kinder → Anzahl der Stühle im Zimmer', false]];
  const situation = (n, mehrfach = false) => () => { const ja = mische(SITU.filter((s) => s[1])).slice(0, mehrfach ? 2 : 1), nein = mische(SITU.filter((s) => !s[1])).slice(0, mehrfach ? 3 : n === 'G' ? 2 : 3);
    return auswahl(Z(mehrfach ? 'Kreuze alle antiproportionalen Zuordnungen an.' : 'Kreuze die antiproportionale Zuordnung an.'), mische([...ja, ...nein]).map(([text, r, fv]) => opt(n === 'G' ? text : text.replace('\n', ' '), r, fv)),
      H(n, 'Frage dich: Gehört zum Doppelten die Hälfte?', 'Dann wird etwas Festes aufgeteilt.', 'Prüfe bei jeder Zuordnung: Bleibt etwas fest?'), { mehrfach: mehrfach || undefined, nachweis: [FREI('Sachlogik: Eine feste Gesamtgröße wird aufgeteilt (Produkt bleibt gleich)')] }); };
  // Produkte im Lückentext (ab G).
  const produkte = (n, namen, halbe = false) => () => { const k = ka(namen), { p, paare } = antiPaare(k, n, 3, { halbe }), z = (v) => t(v);
    return luecken(Z(S(n, k.bed, k.geg(...paare[0])), n === 'G' ? 'Ergänze die Rechnungen.' : 'Ergänze die Rechnungen mit dem gleichen Produkt.', `${z(paare[0][0])} · ${z(paare[0][1])} = {{a}}`, `${z(paare[1][0])} · {{b}} = ${p}`, `{{c}} · ${z(paare[2][1])} = ${p}`), { a: lk(E(p), [[paare[0][0] + paare[0][1], 'sach-falsche-rechnung']]), b: lk(paare[1][1], [[(paare[0][1] * paare[1][0]) / paare[0][0], 'anti-proportional-gerechnet']]), c: lk(paare[2][0], []) },
      H(n, 'Bei einer antiproportionalen Zuordnung hat jedes Wertepaar dasselbe Produkt.', 'Bei „2 → 12“ und „4 → 6“ ist das Produkt beide Male 24.', `Rechne zuerst ${z(paare[0][0])} · ${z(paare[0][1])}.`), { bild: wbild(tab(k, [paare[0]])), nachweis: [`${z(paare[0][0])} · ${z(paare[0][1])} = ${p}`] }); };
  sechs(A1, 'F', [pruefeF('anti', A_STUECK), pruefeF('fallend'), passend('F', ['bagger', 'maler', 'helfer']), waehleF(['vorrat', 'schlauch', 'geschenk']), jeMehr('F', false), pruefeF('prop')]);
  sechs(A1, 'G', [einordnen('G', 'anti', A_STUECK), einordnen('G', 'fallend'), kartenwahl('G', 3), passend('G', ['vorrat', 'schlauch', 'geschenk']), situation('G'), jeMehr('G', true)]);
  sechs(A1, 'M', [produkte('M', A_STUECK, true), einordnen('M', 'anti', ['fahrt', 'beet', 'geschenk'], true), einordnen('M', 'prop'), kartenwahl('M', 4), jeMehr('M', false), situation('M')]);
  sechs(A1, 'E', [
    einordnen('E', 'fallend'), einordnen('E', 'anti', ['fahrt', 'beet', 'kanister'], true), situation('E', true), jeMehr('E', true),
    // Fehlersuche: Ein Wertepaar passt nicht zur antiproportionalen Zuordnung.
    () => { const k = ka(A_STUECK), { p, paare } = antiPaare(k, 'E', 4), i = zz(1, 3), falsch = paare.map((x, n) => (n === i ? [x[0], x[1] + wahl([1000, 2000])] : x)), o = ([x, y]) => `${k.kurz(x)} → ${Y7(k, y)}`;
      return auswahl(Z(`${k.bed} Drei der vier Wertepaare gehören zu einer antiproportionalen Zuordnung.`, 'Kreuze das Wertepaar an, das nicht passt.'), falsch.map((x, n) => opt(o(x), n === i)),
        H('E', 'Berechne für jedes Wertepaar das Produkt. Ein Produkt weicht ab.'), { bild: wbild(tab(k, falsch)), nachweis: [EIN(pt(k, falsch.filter((_, n) => n !== i)), null, { ist: 'anti' }), EIN(pt(k, falsch), null, { ist: 'keines' }), `${produkt(k, paare[0])} = ${p}`, FREI('Das abweichende Wertepaar hat ein anderes Produkt als die drei übrigen')] }); },
    // Halbe Bedingung: Antiproportional nur, wenn die Gesamtgröße fest bleibt.
    () => { const [a, b] = mische([['Anzahl der Maler → Zeit für die Turnhalle', 'Alle Maler arbeiten gleich schnell.'], ['Geschwindigkeit → Fahrzeit', 'Die Strecke bleibt gleich.'], ['Anzahl der Personen → Beitrag je Person', 'Der Gesamtpreis bleibt gleich.'], ['Anzahl der Ritter → Tage, die der Vorrat reicht', 'Jeder Ritter isst jeden Tag gleich viel.']]);
      return auswahl(Z(`Zuordnung: ${a[0]}.`, 'Kreuze die Bedingung an, unter der diese Zuordnung antiproportional ist.'), [opt(a[1], true), opt(b[1], false), opt('Der zweite Wert wird kleiner.', false, 'je-weniger-antiproportional'), opt('Beide Werte stehen in einer Tabelle.', false)],
        H('E', 'Antiproportional ist eine Zuordnung nur, wenn das Produkt der Wertepaare gleich bleibt. Überlege, was sich bei dieser Zuordnung nicht ändern darf.'), { nachweis: [FREI('Bedingung für Antiproportionalität im Sachzusammenhang')] }); },
  ]);

  // ================= A2: Tabellen ergänzen und das Schaubild lesen =================
  // F: verdoppeln und halbieren in Gegenrichtung. geg: Stelle des gegebenen Wertepaars.
  const ergaenzeF = (namen, geg = 0) => () => { const k = ka(namen), { paare } = doppelPaare(k), f = f7(k), [xg, yg] = paare[geg];
    const spalten = paare.map(([x, y], i) => (i === geg ? [t(x), f(y)] : [t(x), LK(`y${i}`, y, [[(yg * x) / xg, 'anti-proportional-gerechnet'], [yg - (x - xg), 'prop-addiert']], f)]));
    return wertetabelle(Z(k.bed, 'Die Zuordnung ist antiproportional.', 'Ergänze die Tabelle.'), [k.xn, k.yn], spalten, H('F', 'Zum Doppelten gehört die Hälfte. Zur Hälfte gehört das Doppelte.', 'Aus „2 → 12“ wird „4 → 6“ und „1 → 24“.', `Vergleiche ${t(paare[geg === 0 ? 1 : 0][0])} mit ${t(xg)}. Rechne unten in die Gegenrichtung.`), { nachweis: [TAB('anti')] }); };
  const ergaenze = (n, namen, anzahl, offenX = [], halbe = false) => () => { const k = ka(namen), { paare } = antiPaare(k, n, anzahl, { halbe }), geg = offenX.includes(0) ? 1 : 0, f = f7(k), [xg, yg] = paare[geg];
    const spalten = paare.map(([x, y], i) => (i === geg ? [t(x), f(y)] : offenX.includes(i) ? [LK(`x${i}`, x, [[(xg * y) / yg, 'anti-proportional-gerechnet'], [y, 'schaubild-achsen-vertauscht']]), f(y)] : [t(x), LK(`y${i}`, y, [[(yg * x) / xg, 'anti-proportional-gerechnet'], [yg - (x - xg), 'prop-addiert']], f)]));
    return wertetabelle(Z(S(n, k.bed, 'Die Zuordnung ist antiproportional.'), 'Ergänze die Tabelle.'), [k.xn, k.yn], spalten, H(n, `Das Produkt der Wertepaare bleibt gleich: ${produkt(k, paare[geg])}.`, 'Bei „2 → 12“ ist das Produkt 24. Zu 4 gehört dann 24 : 4 = 6.', 'Teile das Produkt durch den gegebenen Wert der Spalte.'), { nachweis: [TAB('anti')] }); };
  // Am Schaubild ablesen. gesucht: 'y' oder 'x'.
  const ablesen = (n, namen, gesucht = 'y') => () => { const k = ka(namen), gt = gitterFuer(k), x = wahl(gt.xs.filter((v) => v / gt.sx >= 2 && gt.p / v / gt.sy >= 1 && (n !== 'F' || gt.sy === 1))), y = gt.p / x, bild = antiBild(k, gt);
    if (x == null || (n === 'F' && gt.sy !== 1)) return null;
    const wo = k.stueck ? 'zum Punkt' : 'zur Kurve';
    return gesucht === 'y' ? zahl(Z(S(n, k.bed, 'Das Schaubild zeigt die Zuordnung.'), `Lies den Wert für ${k.kurz(E(x))} ab.`), E(y), k.ye, [[E(x), 'schaubild-achsen-vertauscht'], [E(y / gt.sy), 'einteilung-uebersehen'], ...(gt.xs.includes(x + gt.sx) ? [[E(gt.p / (x + gt.sx)), 'tabelle-falsche-zeile']] : [])], H(n, `Gehe an der Achse nach rechts bis ${t(E(x))}. Gehe dann hoch ${wo}.`, 'Links an der Achse liest du den Wert ab.', 'Bestimme zuerst den Wert von einem Kästchen an jeder Achse.'), { bild, nachweis: [ABL(x, y)] }, f7(k))
      : zahl(Z(S(n, k.bed, 'Das Schaubild zeigt die Zuordnung.'), k.rueck(E(y), 'Lies am Schaubild ab:').replace('ab: die', 'die').replace('ab: den', 'den').replace(/^Lies am Schaubild (.+)\.$/, 'Lies am Schaubild $1 ab.')), E(x), k.xe, [[E(y), 'schaubild-achsen-vertauscht'], [E(x / gt.sx), 'einteilung-uebersehen']], H(n, `Suche den Wert an der Achse nach oben. Gehe nach rechts ${wo}.`, 'Unten an der Achse liest du den Wert ab.', 'Bestimme zuerst den Wert von einem Kästchen an jeder Achse.'), { bild, nachweis: [ABL(x, y, { gesucht: 'x' })] }); };
  // Tabelle aus dem Schaubild ergänzen.
  const tabelleAusBild = (n, namen, anzahl) => () => { const k = ka(namen), gt = suche(() => gitterFuer(k), (x) => n !== 'F' || x.sy === 1), xs = mische(gt.xs.filter((v) => v / gt.sx >= 2 || k.stueck)).slice(0, anzahl).sort((a, b) => a - b);
    return wertetabelle(Z(k.bed, 'Lies die Werte am Schaubild ab und ergänze die Tabelle.'), [k.xn, k.yn], xs.map((x) => [t(E(x)), LK(`y${x}`, E(gt.p / x), [[E(x), 'schaubild-achsen-vertauscht'], [E(gt.p / x / gt.sy), 'einteilung-uebersehen']], f7(k))]),
      H(n, `Gehe für jeden Wert nach rechts und dann hoch ${k.stueck ? 'zum Punkt' : 'zur Kurve'}.`, 'Links an der Achse liest du den zweiten Wert ab.', `Beginne mit ${k.kurz(E(xs[0]))}.`), { bild: antiBild(k, gt), nachweis: [TAB('bild')] }); };
  // Punkte eintragen (ab G): nur Wertepaare auf Gitterpunkten.
  const eintragen = (n, namen, anzahl, ausText = false) => () => { const k = ka(namen), gt = gitterFuer(k), a = achsenAnti(k, gt), xs = mische(gt.xs.filter((x) => gt.p / x / gt.sy <= gt.h && x / gt.sx <= gt.b)).slice(0, anzahl).sort((p, q) => p - q), paare = xs.map((x) => [E(x), E(gt.p / x)]), f = f7(k);
    const fehler = [[paare.map(([x, y]) => [(y * gt.sx) / 1, (x * gt.sy) / 1].map((v, i) => (i === 0 ? (y / 1000) * E(gt.sx) / gt.sy : (x / 1000) * E(gt.sy) / gt.sx))), 'schaubild-achsen-vertauscht'], [paare.map(([x, y]) => [x, y * gt.sy]), 'einteilung-uebersehen']];
    const nf = { text: 'Liegen die Punkte auf einer Geraden?', optionen: [opt('Ja', false, 'je-weniger-antiproportional'), opt('Nein', true)] };
    const text = ausText ? Z(S(n, k.bed, k.geg(...paare[0])), `Trage die Punkte für ${xs.slice(0, -1).map((x) => t(E(x))).join(', ')} und ${k.kurz(E(xs.at(-1)))} ein.`) : Z('Die Tabelle zeigt eine antiproportionale Zuordnung.', `Trage die ${['', '', 'zwei', 'drei', 'vier', 'fünf'][xs.length]} Wertepaare als Punkte ein.`);
    return punkteEintragen(text, a, paare, fehler, H(n, 'Gehe zuerst nach rechts bis zum ersten Wert. Gehe dann nach oben bis zum zweiten Wert.', 'Für „3 → 8“ gehst du bis zur 3 nach rechts und bis zur 8 nach oben.', ausText ? `Berechne zuerst die Werte mit dem Produkt ${gt.p}.` : `Beginne mit ${t(paare[0][0])} nach rechts und ${f(paare[0][1])} nach oben.`),
      { bild: ausText ? null : wbild(tab(k, paare)), nachfrage: nf, nachweis: [...(ausText ? paare.map(([x, y]) => `${gt.p} : ${t(x)} = ${t(y)}`) : []), PKT(pt(k, paare), { frei: ausText })] }); };
  // Wert für 1 bestimmen (das Produkt deuten).
  const fuerEins = (n, namen) => () => { const k = ka(namen), { p, paare } = antiPaare(k, n, 1), [x0, y0] = paare[0];
    return zahl(Z(`${k.bed} ${k.geg(x0, y0)}`, k.auf(1000)), E(p), k.ye, [[y0 / (x0 / 1000), 'anti-proportional-gerechnet'], [y0, 'sach-schritt-vergessen']], H(n, `Von ${x0 / 1000} auf 1 teilst du durch ${x0 / 1000}. Bei antiproportionalen Zuordnungen nimmst du den zweiten Wert dann mal ${x0 / 1000}.`, `Rechne ${produkt(k, [x0, y0])}.`), { nachweis: [DS('anti', pt(k, [[x0, y0]])[0], '1', f7(k)(E(p)), { frei: true })] }, f7(k)); };
  // Fehlersuche in einer Tabelle.
  const fehlerInTabelle = (namen) => () => { const k = ka(namen), { p, paare } = antiPaare(k, 'E', 4), i = zz(1, 3), d = wahl([1000, 2000]), falsch = paare.map((x, n) => (n === i ? [x[0], x[1] + d] : x)), kn = kind();
    return zahl(Z(`${k.bed} ${kn} hat eine Tabelle zu dieser antiproportionalen Zuordnung geschrieben. Ein Wert in der zweiten Zeile ist falsch.`, 'Bestimme den richtigen Wert.'), paare[i][1], k.ye, [[falsch[i][1], 'sach-frage-verfehlt'], [E(p), 'sach-schritt-vergessen']], H('E', 'Berechne für jede Spalte das Produkt. Eine Spalte weicht ab.'), { bild: wbild(tab(k, falsch)), nachweis: [`${produkt(k, paare[0])} = ${p}`, `${p} : ${t(paare[i][0])} = ${f7(k)(paare[i][1])}`, WERT(f7(k)(paare[i][1]))] }, f7(k)); };
  // Rückwärts: Der erste Wert ist gesucht.
  const rueck = (n, namen) => () => { const k = ka(namen), { paare } = antiPaare(k, n, 2), [[x0, y0], [x1, y1]] = paare;
    return zahl(Z(`${k.bed} ${k.geg(x0, y0)}`, k.rueck(y1)), x1, k.xe, [[(x0 * y1) / y0, 'anti-proportional-gerechnet'], [y1, 'schaubild-achsen-vertauscht']], H(n, 'Berechne zuerst das Produkt des gegebenen Wertepaars und teile es dann durch den bekannten zweiten Wert.'), { nachweis: [DS('anti', pt(k, [[x0, y0]])[0], t(x1), f7(k)(y1), { gesucht: 'x' })] }); };
  // Heftaufgabe (ab M): die Kurve zeichnen und einen Wert ablesen.
  const heft = (n, namen) => () => { const k = ka(namen), gt = wahl(k.name === 'fahrt' ? GITTER_FAHRT : GITTER.filter((x) => x.p !== 18)), [xa, xb, xk] = mische(gt.xs.filter((x) => x / gt.sx >= 2)), ya = gt.p / xa, yb = gt.p / xb, yk = gt.p / xk;
    return zahl(Z(`${k.bed} ${k.geg(E(xa), E(ya))}`, `Zeichne das Schaubild der Zuordnung in dein Heft. Berechne dazu mindestens vier Wertepaare, trage sie ein und verbinde sie zu einer Kurve.`, `Gib den Wert für ${k.kurz(E(xk))} an und kontrolliere ihn an deiner Kurve.`), E(yk), k.ye, [[(E(ya) * xk) / xa, 'anti-proportional-gerechnet'], [E(gt.p), 'dreisatz-zwischenwert'], [E(yb), 'tabelle-falsche-zeile']].filter(([v]) => Number.isInteger(v)),
      H(n, 'Die Punkte einer antiproportionalen Zuordnung liegen auf einer gebogenen Kurve, nicht auf einer Geraden.', `Das Produkt ist immer ${gt.p}. Verbinde die Punkte ohne Lineal.`), { nachweis: [DS('anti', [String(xa), String(ya)], String(xk), String(yk))] }, f7(k)); };
  sechs(A2, 'F', [ergaenzeF(A_STUECK), ergaenzeF(['geschenk', 'beet', 'kanister']), ablesen('F', ['bagger', 'maler', 'helfer']), ergaenzeF(['bagger', 'helfer', 'vorrat'], 2), tabelleAusBild('F', ['maler', 'schlauch', 'vorrat'], 2), ergaenzeF(['fahrt', 'schlauch', 'maler'], 1)]);
  sechs(A2, 'G', [ergaenze('G', A_STUECK, 3), ergaenze('G', ['geschenk', 'kanister', 'beet'], 4), eintragen('G', A_STUECK, 3), ablesen('G', ['fahrt', 'beet']), produkte('G', ['bagger', 'maler', 'vorrat']), ergaenze('G', ['helfer', 'schlauch', 'geschenk'], 4, [3])]);
  sechs(A2, 'M', [ergaenze('M', A_STUECK, 4, [], true), eintragen('M', ['bagger', 'helfer', 'schlauch'], 4), ablesen('M', ['fahrt', 'beet'], 'x'), fuerEins('M', ['bagger', 'maler', 'helfer', 'vorrat']), ergaenze('M', ['fahrt', 'beet', 'geschenk'], 4, [2, 3], true), heft('M', ['beet', 'fahrt'])]);
  sechs(A2, 'E', [
    ergaenze('E', ['fahrt', 'beet', 'geschenk'], 4, [0, 3], true), rueck('E', ['fahrt', 'kanister', 'beet']), eintragen('E', A_STUECK, 4, true), fehlerInTabelle(A_STUECK),
    // Die Kurve trifft keine Achse: begründen.
    () => { const k = ka('fahrt', 'beet', 'bagger'), kn = kind(), p = wahl(k.k.G);
      return auswahl(Z(`${k.bed} Das Produkt der Wertepaare ist immer ${p}. ${kn} sagt: „Wenn der erste Wert groß genug ist, wird der zweite Wert 0.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Das Produkt muss ${p} bleiben. Mit 0 als zweitem Wert wäre das Produkt 0.`, true), opt('Stimmt. Der zweite Wert wird immer kleiner und erreicht irgendwann 0.', false, 'je-weniger-antiproportional'), opt(`Stimmt. Bei ${p} als erstem Wert ist der zweite Wert 0.`, false), opt('Falsch. Der zweite Wert wird ab einer bestimmten Stelle wieder größer.', false)],
        H('E', 'Prüfe mit dem Produkt: Welches Produkt ergibt sich, wenn ein Wert 0 ist?'), { nachweis: [`${p} : ${p} = 1`, URTEIL(false)] }); },
    heft('E', ['beet', 'fahrt', 'bagger']),
  ]);
}
