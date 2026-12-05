// Gemeinsame Bausteine für Klasse 10, Kapitel 6 „Zufall und Wahrscheinlichkeit“ (ADR 0091).
// Fragerunde mit Nils (2026-12-04, „alle wie empfohlen“):
// - 9 Lernziele: 6.1 L1, L2 (einstufig, rückwärts); 6.2 Z1, Z2 (mit Zurücklegen; Gegenereignis und drei Stufen); 6.3 O1, O2 (ohne
//   Zurücklegen; gleichzeitig ziehen, vergleichen, rückwärts); 6.4 W1, W2 (Erwartungswert; faires Spiel); 6.5 P1 (Prüfungsaufgaben).
// - F und G wiederholen auf dem Niveau der Klassen 7 und 9 (Voraussetzungen 7.8 und 9.8), M und E rechnen auf Prüfungsniveau.
//   F liest am fertigen Baum oder an der Tabelle ab, G rechnet zweistufig geführt, M rechnet frei bis dreistufig, E rechnet rückwärts,
//   sucht Fehler und begründet.
// - Erwartungswert: auf F „im Durchschnitt pro Spiel“ mit Punkten und ohne Einsatz; das Wort und der Einsatz ab G. Er steht immer aus
//   Sicht des Spielers da, der Einsatz ist schon abgezogen. Im Gewinnplan steht „Auszahlung“; „Gewinn“ wie in der Prüfung ab M (ADR 0093).
//   Die Sicht des Veranstalters ab M als eigene Frage. Geld auf Cent, negative Zahlen mit Minus. Euro nur in Schulkontexten.
// - Faires Spiel: ohne Einsatz gleiche Wahrscheinlichkeit für alle, mit Einsatz Erwartungswert 0 (ab G).
// - „Ohne Zurücklegen“ ab F, „gleichzeitig ziehen“ ab M. Der Kreisel ist ein eigenes Zufallsgerät ab M. Mit Winkeln am Glücksrad wird ab M
//   gerechnet. Die Augensummen zweier Würfel stehen auf F und G als Tabelle im Bild.
// - F und G: gekürzter Bruch ohne Taschenrechner. Ab M Bruch oder Prozent; Prozent auf eine Stelle gerundet (Toleranz 0,1), dann mit
//   Taschenrechner. Jede Aufgabe trägt `taschenrechner`.
//
// Bilder (src/schueler/zufallsbilder10.js): { art: 'kreisel', kreisel: [{ felder: [{ zeigt, grau? }] }] } und
// { art: 'ergebnistabelle', links, oben, zeichen: '+' | '·' | 'zahl', markiert?: [[zeile, spalte]] }.
// Nachweise: die aus Klasse 9 (tools/aufgaben/9-8-gemeinsam.mjs) und laplace, felder, rad, ziehen, kreisel, erwartung
// (Beschreibung in tools/pruefe-zufall10.mjs, das jeden mit Brüchen nachrechnet).

import { S as S9, H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, auswahl, aw, aussagen, AUFTRAG_AUSSAGEN, L, L1, n2t, daten,
  Br, Nz, WERT, PFAD, PZAHL, RG, URT, FREI, AUSSAGEN, PAARE, urteilT as urteilT9, baumAus, baumMit, ohneStufe, pOhne, pMit, alleFolgen, ggt, q, mal, plus, minus, eins, wert, bt, qt,
  LUECKE, key, hoch, FARBE, GEFAESS, PA, PM, AN, OZ, NP, GF, RE, SF, SS, GU, PD, RA } from './9-8-gemeinsam.mjs';
import { dezimal } from '../werkzeug.mjs';

export { H, Z, zz, wahl, mische, kind, luecken, tabelle, zuordnen, lk, zl, opt, auswahl, aw, aussagen, AUFTRAG_AUSSAGEN, L, L1, n2t, daten,
  Br, Nz, WERT, PFAD, PZAHL, RG, URT, FREI, AUSSAGEN, PAARE, baumAus, baumMit, ohneStufe, pOhne, pMit, alleFolgen, ggt, q, mal, plus, minus, eins, wert, bt, qt,
  LUECKE, key, hoch, FARBE, GEFAESS, PA, PM, AN, OZ, NP, GF, RE, SF, SS, GU, PD, RA };

// Fehlersuche: Auf F und G gibt es höchstens drei Antworten. „Stimmt.“ muss dabei sein, also nur eine weitere falsche Antwort.
export const urteilT = (text, behauptet, richtig, term, fvStimmt, falsche, hilfen, extra) => { const zuGross = (x) => { const m = /^(\d+)⁄(\d+)$/.exec(x); return m && Number(m[1]) >= Number(m[2]); }, f = falsche.filter(([x]) => x !== behauptet && x !== richtig && !zuGross(x)); return urteilT9(text, behauptet, richtig, term, fvStimmt, hilfen?.beispiel ? f.slice(0, 1) : f, hilfen, extra); };

// Jede Aufgabe trägt `taschenrechner`. Fehlt es, rechnet die Aufgabe ohne Taschenrechner.
export const S = (lernziel, niveau, plaetze) => S9(lernziel, niveau, plaetze.map((p) => () => { const a = p(); if (a && a.taschenrechner == null) a.taschenrechner = false; return a; }));
export const TR = (a) => (a ? { ...a, taschenrechner: true } : a);

// ---------- Fehlvorstellungen ----------
// Neu in diesem Kapitel: Erwartungswert ohne Einsatz, Auszahlungen ohne Wahrscheinlichkeit gemittelt, „gleichzeitig“ als ein Pfad,
// beim zweiten Zug nur den Zähler verkleinert, fair mit „gleich viele Gewinnfelder“ verwechselt, immer gleich wahrscheinlich.
export const EO = 'erw-ohne-einsatz', EM = 'erw-ohne-wahrscheinlichkeit', GZ = 'gleichzeitig-ein-pfad', ZN = 'ohne-zuruecklegen-nur-zaehler', FG = 'fair-gleiche-felder', LI = 'laplace-immer';
export const FS = 'felder-statt-groesse';

// ---------- Texte ----------
export const EINE = 'Runde auf eine Stelle nach dem Komma.';
export const MINUS = '−';
// Geld: ganze Euro ohne Komma, sonst zwei Stellen. gt(−0.5) ist „−0,50“.
export const cent = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-7;
export const gt = (x) => { const r = Math.round(Math.abs(x) * 100) / 100; return `${x < -1e-9 ? MINUS : ''}${Number.isInteger(r) ? r : r.toFixed(2).replace('.', ',')}`; };
export const eu = (x) => `${gt(x)} €`;
// Zahl als Term für den Prüfer: „2,5“.
export const zt = (x) => n2t(Math.round(x * 1e6) / 1e6);
export const FARBNAME = { R: 'Rot', B: 'Blau', G: 'Grün', O: 'Orange', W: 'Weiß', L: 'Lila' };
export const FARBWORT = { R: 'rot', B: 'blau', G: 'grün', O: 'orange', W: 'weiß', L: 'lila' };
const ENDUNG = { R: 'rote', B: 'blaue', G: 'grüne', O: 'orange', W: 'weiße', L: 'lila' };
// „4 rote, 3 blaue und 2 grüne“
export const kugelText = (anzahl) => { const t = Object.entries(anzahl).map(([f, k]) => `${k} ${ENDUNG[f]}`); return t.length > 1 ? `${t.slice(0, -1).join(', ')} und ${t.at(-1)}` : t[0]; };
// „1 rotes und 3 blaue“ (Felder)
const EINFELD = { R: 'rotes', B: 'blaues', G: 'grünes', O: 'oranges', W: 'weißes', L: 'lila' };
export const feldText = (anzahl) => { const t = Object.entries(anzahl).map(([f, k]) => `${k} ${k === 1 ? EINFELD[f] : ENDUNG[f]}`); return t.length > 1 ? `${t.slice(0, -1).join(', ')} und ${t.at(-1)}` : t[0]; };
export const reihe = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : String(l[0]));

// ---------- Bausteine ----------
// Geldbetrag in Euro (auch negativ). fehler: [[Zahl, fv]]. Geht der Betrag nicht auf Cent auf: null (neu ziehen).
export function Eu(text, x, fehler, hilfen, extra = {}) {
  if (!cent(x)) return null;
  const g = new Set([gt(x)]), f = (fehler ?? []).filter(([w]) => w != null && Number.isFinite(w) && cent(w) && !g.has(gt(w)) && g.add(gt(w))).map(([w, fv]) => [gt(w), fv]);
  return dezimal(text, gt(x), f, hilfen, { einheit: '€', ...extra });
}
// Punkte (F): Zahl mit höchstens zwei Stellen.
export function Pk(text, x, fehler, hilfen, extra = {}) {
  if (!cent(x)) return null;
  return zl(text, L1(x), (fehler ?? []).filter(([w]) => w != null && w >= 0 && Math.abs(w - x) > 1e-9).map(([w, fv]) => [L1(Math.round(w * 100) / 100), fv]), hilfen, { einheit: Math.abs(x - 1) < 1e-9 ? 'Punkt' : 'Punkte', ...extra });
}
// Wahrscheinlichkeit in Prozent (ab M). x: Bruch [z, n]; fehler: [[Bruch, fv]]. Geht die Prozentzahl auf eine Stelle auf, steht sie genau
// da (ohne Taschenrechner); sonst wird auf eine Stelle gerundet (Taschenrechner, Toleranz 0,1). nw(o) liefert die Nachweise.
export function Pr(zeilen, x, fehler, hilfen, nw, extra = {}) {
  const v = wert(x) * 100, genau = Math.abs(v * 10 - Math.round(v * 10)) < 1e-7, l = Math.round(v * 10 + 1e-9) / 10;
  const g = new Set([String(l)]), f = (fehler ?? []).filter(([y]) => y && y[1] > 0 && y[0] >= 0).map(([y, fv]) => [Math.round(wert(y) * 1000 + 1e-9) / 10, fv]).filter(([w]) => Math.abs(w - l) > 0.35 && !g.has(String(w)) && g.add(String(w)));
  if (genau) return zl(Z(...zeilen, 'Gib das Ergebnis in Prozent an.'), L1(l), f.map(([w, fv]) => [L1(w), fv]), hilfen, { einheit: '%', ...extra, nachweis: nw({ als: 'prozent' }) });
  return TR(zl(Z(...zeilen, 'Gib das Ergebnis in Prozent an.', EINE), L1(l), f.map(([w, fv]) => [L1(w), fv]), hilfen, { einheit: '%', toleranz: 0.1, ...extra, nachweis: nw({ als: 'prozent', rund: 1 }) }));
}
// Lücke mit gerundeter Prozentzahl (Toleranz 0,1). Nach luecken(…) mit tol(a, ['a', 'b']) setzen.
export const pzl = (x) => Math.round(wert(x) * 1000 + 1e-9) / 10;
export const tol = (a, namen) => { if (!a) return a; for (const n of namen) a.luecken[n].toleranz = 0.1; return TR(a); };
// Geld in einer Lücke: Text mit Komma.
export const gl = (x, fehler = []) => { if (!cent(x)) throw new Error(`Geld geht nicht auf Cent auf: ${x}`); return glRoh(x, fehler); };
const glRoh = (x, fehler = []) => lk(Number.isInteger(x) && x >= 0 ? x : gt(x), fehler.filter(([w]) => w != null && cent(w)).map(([w, fv]) => [Number.isInteger(w) && w >= 0 ? w : gt(w), fv]));
// Fehlersuche mit Geld: „Stimmt nicht. Richtig ist −0,50 €.“
export const urteilEu = (text, behauptet, richtig, term, fvStimmt, falsche, hilfen, extra) => (cent(richtig) && cent(behauptet)
  ? urteilT(text, eu(behauptet), eu(richtig), term, fvStimmt, falsche.filter(([x]) => x != null && cent(x)).map(([x, fv]) => [eu(x), fv]), hilfen, extra) : null);
export const heft = (...zeilen) => Z(`Im Heft: ${zeilen[0]}`, ...zeilen.slice(1));

// ---------- Nachweise ----------
export const LAP = (werte, regel, o = {}) => ({ art: 'laplace', werte: werte.map(String), regel, ...o });
export const FELD = (regel, o = {}) => ({ art: 'felder', regel, ...o });
export const RAD = (folgen, o = {}) => ({ art: 'rad', folgen, ...o });
export const ZIEHEN = (kugeln, folgen, zurueck, o = {}) => ({ art: 'ziehen', kugeln, folgen, zurueck, ...o });
export const KRS = (regel, o = {}) => ({ art: 'kreisel', regel, ...o });
export const ERW = (p, x, einsatz = null, o = {}) => ({ art: 'erwartung', p, x: x.map((y) => (typeof y === 'number' ? zt(y) : y)), ...(einsatz != null ? { einsatz: typeof einsatz === 'number' ? zt(einsatz) : einsatz } : {}), ...o });

// ---------- Regeln (so zählt der Erzeuger; der Prüfer zählt selbst) ----------
export const REGEL = {
  gleich: (v) => (w) => w === v, groesser: (v) => (w) => w > v, kleiner: (v) => (w) => w < v, mindestens: (v) => (w) => w >= v, hoechstens: (v) => (w) => w <= v,
  gerade: (v) => (w) => (w % 2 === 0) === v, ungerade: (v) => (w) => (w % 2 !== 0) === v, teilbar: (v) => (w) => w % v === 0, nichtTeilbar: (v) => (w) => w % v !== 0,
  zwischen: (v) => (w) => w > v[0] && w < v[1], in: (v) => (w) => v.includes(w), pasch: (v) => (w, x, y) => (x === y) === v, prim: (v) => (w) => [2, 3, 5, 7, 11, 13, 17, 19].includes(w) === v,
};
export const passt = (regel, w, x, y) => Object.entries(regel).every(([k, v]) => REGEL[k](v)(w, x, y));
export const bis = (n) => Array.from({ length: n }, (_, i) => i + 1);
export const W6 = ['1', '2', '3', '4', '5', '6'];
export const feldWert = (zeichen, x, y) => (zeichen === '+' ? Number(x) + Number(y) : zeichen === '·' ? Number(x) * Number(y) : Number(`${x}${y}`));
// Felder einer Tabelle, für die die Regel gilt: [[zeile, spalte], …].
export const felder = (regel, links = W6, oben = W6, zeichen = '+') => links.flatMap((x, i) => oben.map((y, j) => [i, j, feldWert(zeichen, x, y), Number(x), Number(y)])).filter(([, , w, x, y]) => passt(regel, w, x, y)).map(([i, j]) => [i, j]);
// Regel in Worten: „Augensumme größer als 8“.
export const regelText = (r, was = 'Augensumme') => (r.pasch ? 'Pasch' : r.gleich != null ? `${was} ${r.gleich}` : r.groesser != null ? `${was} größer als ${r.groesser}` : r.kleiner != null ? `${was} kleiner als ${r.kleiner}`
  : r.mindestens != null ? `${was} mindestens ${r.mindestens}` : r.hoechstens != null ? `${was} höchstens ${r.hoechstens}` : r.gerade ? `${was} gerade` : r.ungerade ? `${was} ungerade` : r.teilbar ? `${was} durch ${r.teilbar} teilbar` : '?');

// ---------- Bilder ----------
export const tab2 = (regel = null, links = W6, oben = W6, zeichen = '+') => ({ art: 'ergebnistabelle', links, oben, zeichen, ...(regel ? { markiert: felder(regel, links, oben, zeichen) } : {}) });
export const WUERFEL = { art: 'wuerfel', flaechen: W6 };
export const zahlenrad = (n) => ({ art: 'gluecksrad', felder: bis(n).map((i) => ({ name: String(i) })) });
// Glücksrad mit gleich großen Felden: anzahl { R: 3, B: 1 }, gemischt.
export const farbrad = (anzahl, misch = true) => { const l = Object.entries(anzahl).flatMap(([f, k]) => Array(k).fill(FARBWORT[f])); return { art: 'gluecksrad', felder: (misch ? mische(l) : l).map((name) => ({ name })) }; };
// Glücksrad mit Winkeln: [['R', 120], ['B', 60], …].
export const winkelrad = (teile) => ({ art: 'gluecksrad', felder: teile.map(([f, winkel]) => ({ name: FARBWORT[f], winkel })) });
export const beutel = (anzahl, gefaess = 'Beutel') => ({ art: 'urne', gefaess, kugeln: Object.entries(anzahl).flatMap(([f, k]) => Array(k).fill(FARBWORT[f] ?? f)) });
// Kreisel: Felder als 'Kreis', 'Dreieck', 'Quadrat'; mit „*“ am Ende grau („Kreis*“).
export const kreisel = (...liste) => ({ art: 'kreisel', kreisel: liste.map((fl) => ({ felder: fl.map((t) => (t.endsWith('*') ? { zeigt: t.slice(0, -1), grau: true } : { zeigt: t })) })) });
// Kombinationen der Kreisel zählen (Erzeuger).
export const kombis = (b) => b.kreisel.reduce((l, k) => l.flatMap((c) => k.felder.map((f) => [...c, f])), [[]]);
// Gewinnplan als Tabelle unter dem Text.
export const plan = (zeilen, kopf = ['Ereignis', 'Auszahlung']) => daten(kopf, zeilen);

// ---------- Rechnen ----------
export const summe = (l) => l.reduce((s, x) => s + x, 0);
// Wahrscheinlichkeit einer Folge beim Ziehen.
export const pZieh = (anzahl, folge, zurueck) => { const rest = { ...anzahl }; let n = summe(Object.values(anzahl)), p = [1, 1]; for (const f of folge) { p = mal(p, [Math.max(rest[f] ?? 0, 0), n]); if (!zurueck) { rest[f] -= 1; n -= 1; } } return p; };
export const pFolgen = (anzahl, folgen, zurueck) => plus(...folgen.map((f) => pZieh(anzahl, f, zurueck)));
// Alle Anordnungen einer Liste (für „gleichzeitig“).
export const anordnungen = (l) => { if (l.length <= 1) return [l]; const aus = [], g = new Set(); l.forEach((x, i) => { for (const r of anordnungen([...l.slice(0, i), ...l.slice(i + 1)])) { const k = [x, ...r].join('|'); if (!g.has(k)) { g.add(k); aus.push([x, ...r]); } } }); return aus; };
export const suche = (f, ok, n = 5000) => { for (let i = 0; i < n; i++) { const x = f(); if (x && ok(x)) return x; } throw new Error('Keine passenden Zahlen'); };
// Zwei Farben, nie gleich viele.
export const zweiFarben = (min = 5, max = 8, f1 = 'R', f2 = 'B') => { for (;;) { const n = zz(min, max), r = zz(2, n - 2); if (2 * r !== n) return { [f1]: r, [f2]: n - r }; } };
