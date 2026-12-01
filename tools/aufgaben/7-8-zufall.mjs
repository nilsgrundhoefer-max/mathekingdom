// Gemeinsame Bausteine für Klasse 7, Kapitel 8 „Wahrscheinlichkeit“ (ADR 0066).
// Grilling mit Nils (2026-12-01): „Ergebnis“ und „Zufallsexperiment“ ab F, „Ereignis“ und „Laplace-Experiment“ ab G, „Gegenereignis“ und
// P(…) ab M, Mengenklammern nur E. F und G geben Wahrscheinlichkeiten als Bruch an, ab M auch als Dezimalzahl und in Prozent.
// Glücksräder mit verschieden großen Feldern rechnet erst M. Zählen durch Auflisten, kein Baumdiagramm, keine Pfadregeln.
// Jedes Zufallsgerät ist eine Liste gleich wahrscheinlicher Ergebnisse; ein Ereignis ist eine Regel. tools/pruefe-zufall.mjs zählt unabhängig nach.

import { wahl, mische, ggT, br, kurzBruch } from './7-7-prozent.mjs';

export { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, H, FREI, URTEIL, S, zuordnen, ordnen, ggT, br, kurzBruch, pt, PZ, RUND, rund1, MAX } from './7-7-prozent.mjs';
export { daten, tabelle, LU } from './6-8-daten.mjs';
export { karten } from './6-7-zuordnungen.mjs';

const mit = (extra) => Object.fromEntries(Object.entries(extra ?? {}).filter(([, x]) => x != null));
// Zahl im Pool: ganze Zahl als Zahl, sonst Text mit Komma (höchstens drei Stellen).
export const txt = (v) => (Number.isInteger(v) ? v : String(Math.round(v * 1000) / 1000).replace('.', ','));
const fz = (v, liste) => (liste ?? []).filter(([w, f], i, l) => f && Number.isFinite(w) && w >= 0 && Math.abs(w - v) > 1e-9 && l.findIndex(([x]) => Math.abs(x - w) < 1e-9) === i).map(([w, fehlvorstellung]) => ({ wert: txt(w), fehlvorstellung }));
// Zahl mit Einheit hinter dem Feld. fehler: [[wert, fehlvorstellung]].
export const Zl = (text, v, einheit, fehler, hilfen, extra) => ({ format: 'zahl', text, loesung: txt(v), ...(einheit ? { einheit } : {}), typischeFehler: fz(v, fehler), hilfen, ...mit(extra) });
// Lückentext: werte { name: [wert, fehler] }.
export const Lu = (text, werte, hilfen, extra) => ({ format: 'luecken', text, luecken: Object.fromEntries(Object.entries(werte).map(([n, [v, f]]) => [n, { loesung: txt(v), typischeFehler: fz(v, f) }])), hilfen, ...mit(extra) });
// Wahrscheinlichkeit als vollständig gekürzter Bruch g⁄m. fehler: [[zähler, nenner, fehlvorstellung]].
export function Br(text, g, m, fehler, hilfen, extra) {
  const l = kurzBruch(g, m), gesehen = new Set([g / m]);
  const tf = (fehler ?? []).filter(([z, n]) => Number.isInteger(z) && Number.isInteger(n) && z > 0 && n > 0 && !gesehen.has(z / n) && gesehen.add(z / n)).map(([z, n, fehlvorstellung]) => ({ wert: kurzBruch(z, n), fehlvorstellung }));
  return { format: 'bruch', text, loesung: l, typischeFehler: tf, gekuerzt: true, hilfen, ...mit(extra) };
}
// Typische Fehler für die Wahrscheinlichkeit g⁄m; farben: Anzahl der Farben im Gerät.
export const fehlerP = (g, m, farben = 0) => [[g, m - g, 'guenstig-durch-unguenstig'], ...(farben ? [[1, farben, 'farben-statt-kugeln']] : []), [m - g, m, 'sach-frage-verfehlt']];

// ---------- Farben ----------
export const ADJ = { rot: 'rote', blau: 'blaue', grün: 'grüne', weiß: 'weiße', lila: 'lila', orange: 'orange' };
export const NOMEN = { rot: 'Rot', blau: 'Blau', grün: 'Grün', weiß: 'Weiß', lila: 'Lila', orange: 'Orange' };
export const PRAED = { rot: 'rot', blau: 'blau', grün: 'grün', weiß: 'weiß', lila: 'lila', orange: 'orange' };
const reihe = (liste) => (liste.length > 1 ? `${liste.slice(0, -1).join(', ')} und ${liste.at(-1)}` : liste[0]);
export const aufzaehlung = reihe;
const zahlen = (n) => Array.from({ length: n }, (_, i) => String(i + 1));
// Farben so verteilen, dass gleiche Farben möglichst nicht nebeneinander liegen (für das Glücksrad).
function verteilt(anzahl) {
  const rest = Object.entries(anzahl).map(([f, k]) => [f, k]), liste = [];
  while (rest.some(([, k]) => k > 0)) {
    const wahlbar = rest.filter(([f, k]) => k > 0 && f !== liste.at(-1)).sort((a, b) => b[1] - a[1]);
    const e = wahlbar[0] ?? rest.find(([, k]) => k > 0);
    liste.push(e[0]); e[1] -= 1;
  }
  return liste;
}

// ---------- Zufallsgeräte ----------
// ergebnisse: Liste gleich wahrscheinlicher Ergebnisse (eine Farbe steht so oft da, wie sie vorkommt). saetze: Beschreibung in ganzen Sätzen.
// zahlen: Die Ergebnisse sind Zahlen. farben: Anzahl der Farben. bild: Bild des Geräts (oder null).
export const wuerfel = ({ bild = false } = {}) => ({ art: 'wuerfel', zahlen: true, ergebnisse: zahlen(6), saetze: ['Ein Würfel wird einmal geworfen.'], bild: bild ? { art: 'wuerfel', flaechen: zahlen(6) } : null, beim: 'beim Würfeln' });
export const muenze = ({ bild = false } = {}) => ({ art: 'muenze', ergebnisse: ['Kopf', 'Zahl'], saetze: ['Eine Münze wird einmal geworfen.'], bild: bild ? { art: 'muenzen', seiten: ['Kopf', 'Zahl'] } : null, beim: 'beim Münzwurf' });
export const rad = (n) => ({ art: 'rad', zahlen: true, ergebnisse: zahlen(n), saetze: [`Das Glücksrad hat ${n} gleich große Felder mit den Zahlen von 1 bis ${n}.`, 'Es wird einmal gedreht.'], bild: { art: 'gluecksrad', felder: zahlen(n).map((name) => ({ name })) }, beim: 'am Glücksrad' });
// anzahl: { rot: 3, blau: 5 }. mitText: Die Anzahlen stehen auch im Text (sonst liest das Kind sie am Bild ab).
export function farbrad(anzahl, { mitText = true } = {}) {
  const liste = verteilt(anzahl), n = liste.length, teile = Object.entries(anzahl).map(([f, k]) => `${k} ${k === 1 ? 'Feld ist' : 'Felder sind'} ${PRAED[f]}`);
  return { art: 'farbrad', anzahl, farben: Object.keys(anzahl).length, ergebnisse: liste, saetze: [`Das Glücksrad hat ${n} gleich große Felder.`, ...(mitText ? [`${reihe(teile)}.`] : []), 'Es wird einmal gedreht.'], bild: { art: 'gluecksrad', felder: liste.map((name) => ({ name })) }, beim: 'am Glücksrad' };
}
const GEFAESSE = [['Beutel', 'In einem Beutel liegen'], ['Schale', 'In einer Schale liegen'], ['Kiste', 'In einer Kiste liegen'], ['Truhe', 'In einer Truhe der Burg liegen']];
// gemischt: Die Kugeln liegen im Bild durcheinander (ab M), sonst nach Farben geordnet.
export function urne(anzahl, { bild = true, gemischt = false, gefaess = null } = {}) {
  const [name, anfang] = gefaess ?? wahl(GEFAESSE), sortiert = Object.entries(anzahl).flatMap(([f, k]) => Array(k).fill(f)), liste = gemischt ? mische(sortiert) : sortiert;
  return { art: 'urne', anzahl, farben: Object.keys(anzahl).length, ergebnisse: liste, saetze: [`${anfang} ${reihe(Object.entries(anzahl).map(([f, k]) => `${k} ${ADJ[f]}`))} ${liste.length === 1 ? 'Kugel' : 'Kugeln'}.`, 'Eine Kugel wird blind gezogen.'], bild: bild ? { art: 'urne', gefaess: name, kugeln: liste } : null, beim: 'beim Ziehen' };
}
// Kugeln mit Zahlen (mit Bild, bis 12) oder Lose (ohne Bild).
export const zahlkugeln = (n) => ({ art: 'urne', zahlen: true, ergebnisse: zahlen(n), saetze: [`In einem Beutel liegen ${n} Kugeln mit den Zahlen von 1 bis ${n}.`, 'Eine Kugel wird blind gezogen.'], bild: { art: 'urne', gefaess: 'Beutel', kugeln: zahlen(n) }, beim: 'beim Ziehen' });
export const lose = (n) => ({ art: 'lose', zahlen: true, ergebnisse: zahlen(n), saetze: [wahl([`In einer Lostrommel liegen ${n} Lose mit den Zahlen von 1 bis ${n}.`, `In einem Helm liegen ${n} Lose mit den Zahlen von 1 bis ${n}.`]), 'Ein Los wird blind gezogen.'], bild: null, beim: 'beim Ziehen' });
// Würfel mit farbigen Flächen.
export function farbwuerfel(anzahl) {
  const liste = Object.entries(anzahl).flatMap(([f, k]) => Array(k).fill(f));
  return { art: 'farbwuerfel', anzahl, farben: Object.keys(anzahl).length, ergebnisse: liste, saetze: [`Ein Würfel hat ${reihe(Object.entries(anzahl).map(([f, k]) => `${k} ${ADJ[f]}`))} Flächen.`, 'Er wird einmal geworfen.'], bild: { art: 'wuerfel', flaechen: liste }, beim: 'beim Würfeln' };
}
// Glücksrad mit verschieden großen Feldern (ab M): teile [[farbe, winkel]].
export function winkelrad(teile) {
  return { art: 'winkelrad', farben: teile.length, gewichte: teile, ergebnisse: teile.map(([f]) => f), saetze: ['Das Glücksrad hat verschieden große Felder.', 'Es wird einmal gedreht.'], bild: { art: 'gluecksrad', felder: teile.map(([name, winkel]) => ({ name, winkel })) }, beim: 'am Glücksrad' };
}
// Farbverteilungen: n Kugeln oder Felder in k Farben, jede Farbe mindestens einmal, keine zwei gleich großen Gruppen (damit Fragen eindeutig sind).
export function verteilung(n, k, { farben = ['rot', 'blau', 'grün', 'weiß'], gleichErlaubt = false } = {}) {
  for (let versuch = 0; versuch < 500; versuch++) {
    const min = versuch < 300 ? 2 : 1; // möglichst keine einzelne Kugel („1 rote Kugeln“)
    const schnitte = mische(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, k - 1).sort((a, b) => a - b), teile = [...schnitte, n].map((s, i, l) => s - (i ? l[i - 1] : 0));
    if (teile.some((x) => x < min) || (!gleichErlaubt && new Set(teile).size !== k)) continue;
    return Object.fromEntries(mische(farben).slice(0, k).map((f, i) => [f, teile[i]]));
  }
  throw new Error(`keine Verteilung für ${n} in ${k} Farben`);
}

// ---------- Ereignisse ----------
// Eine Regel beschreibt ein Ereignis: { gleich }, { in }, { gerade }, { ungerade }, { prim }, { groesser }, { kleiner }, { mindestens }, { hoechstens },
// { vielfaches }, { teiler }, { nicht: Regel }, { oder: [Regeln] }.
const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
export function passt(r, x) {
  const v = Number(x);
  if ('gleich' in r) return String(x) === String(r.gleich);
  if (r.in) return r.in.map(String).includes(String(x));
  if (r.gerade) return v % 2 === 0;
  if (r.ungerade) return v % 2 === 1;
  if (r.prim) return PRIM.includes(v);
  if ('groesser' in r) return v > r.groesser;
  if ('kleiner' in r) return v < r.kleiner;
  if ('mindestens' in r) return v >= r.mindestens;
  if ('hoechstens' in r) return v <= r.hoechstens;
  if (r.vielfaches) return v % r.vielfaches === 0;
  if (r.teiler) return r.teiler % v === 0;
  if (r.nicht) return !passt(r.nicht, x);
  if (r.oder) return r.oder.some((q) => passt(q, x));
  throw new Error(`unbekannte Regel ${JSON.stringify(r)}`);
}
const istFarbe = (x) => x in NOMEN;
const nenne = (x) => (istFarbe(x) ? NOMEN[x] : String(x));
// akk: nach „Wahrscheinlichkeit für“ („eine gerade Zahl“). kurz: als Name des Ereignisses („gerade Zahl“).
export function wort(r) {
  if ('gleich' in r) return istFarbe(r.gleich) || /\D/.test(String(r.gleich)) ? { akk: nenne(r.gleich), kurz: nenne(r.gleich) } : { akk: `eine ${r.gleich}`, kurz: `die ${r.gleich}` };
  if (r.in) return r.in.every((x) => istFarbe(x)) ? { akk: r.in.map(nenne).join(' oder '), kurz: r.in.map(nenne).join(' oder ') } : { akk: r.in.map((x) => `eine ${x}`).join(' oder '), kurz: r.in.join(' oder ') };
  if (r.gerade) return { akk: 'eine gerade Zahl', kurz: 'gerade Zahl' };
  if (r.ungerade) return { akk: 'eine ungerade Zahl', kurz: 'ungerade Zahl' };
  if (r.prim) return { akk: 'eine Primzahl', kurz: 'Primzahl' };
  if ('groesser' in r) return { akk: `eine Zahl größer als ${r.groesser}`, kurz: `Zahl größer als ${r.groesser}` };
  if ('kleiner' in r) return { akk: `eine Zahl kleiner als ${r.kleiner}`, kurz: `Zahl kleiner als ${r.kleiner}` };
  if ('mindestens' in r) return { akk: `mindestens eine ${r.mindestens}`, kurz: `mindestens ${r.mindestens}` };
  if ('hoechstens' in r) return { akk: `höchstens eine ${r.hoechstens}`, kurz: `höchstens ${r.hoechstens}` };
  if (r.vielfaches) return { akk: `ein Vielfaches von ${r.vielfaches}`, kurz: `Vielfaches von ${r.vielfaches}` };
  if (r.teiler) return { akk: `einen Teiler von ${r.teiler}`, kurz: `Teiler von ${r.teiler}` };
  if (r.nicht) { const w = wort(r.nicht); return 'gleich' in r.nicht && !istFarbe(r.nicht.gleich) ? { akk: `keine ${r.nicht.gleich}`, kurz: `keine ${r.nicht.gleich}` } : r.nicht.prim ? { akk: 'keine Primzahl', kurz: 'keine Primzahl' } : { akk: `nicht ${w.kurz}`, kurz: `nicht ${w.kurz}` }; }
  if (r.oder) return { akk: r.oder.map((q) => wort(q).akk).join(' oder '), kurz: r.oder.map((q) => wort(q).kurz).join(' oder ') };
  throw new Error('Regel ohne Wort');
}
// Nach „gewinnt bei“: „einer geraden Zahl“, „1, 2 und 3“, „Rot“.
export function bei(r) {
  if ('gleich' in r) return istFarbe(r.gleich) || /\D/.test(String(r.gleich)) ? nenne(r.gleich) : `einer ${r.gleich}`;
  if (r.in) return r.in.every((x) => istFarbe(x)) ? r.in.map(nenne).join(' oder ') : r.in.length > 1 ? `${r.in.slice(0, -1).join(', ')} und ${r.in.at(-1)}` : `einer ${r.in[0]}`;
  if (r.gerade) return 'einer geraden Zahl';
  if (r.ungerade) return 'einer ungeraden Zahl';
  if (r.prim) return 'einer Primzahl';
  if ('groesser' in r) return `einer Zahl größer als ${r.groesser}`;
  if ('kleiner' in r) return `einer Zahl kleiner als ${r.kleiner}`;
  if ('mindestens' in r) return `einer Zahl von mindestens ${r.mindestens}`;
  if ('hoechstens' in r) return `einer Zahl von höchstens ${r.hoechstens}`;
  if (r.vielfaches) return `einem Vielfachen von ${r.vielfaches}`;
  if (r.teiler) return `einem Teiler von ${r.teiler}`;
  if (r.nicht) return istFarbe(r.nicht.gleich) ? 'allen anderen Farben' : 'allen anderen Zahlen';
  throw new Error('Regel ohne Dativ');
}
export const guenstige = (geraet, r) => geraet.ergebnisse.filter((x) => passt(r, x));
// Wahrscheinlichkeit als [günstig, möglich]; beim Rad mit verschieden großen Feldern [Winkel, 360].
export const chance = (geraet, r) => (geraet.gewichte ? [geraet.gewichte.filter(([f]) => passt(r, f)).reduce((s, [, w]) => s + w, 0), 360] : [guenstige(geraet, r).length, geraet.ergebnisse.length]);
// Regeln für Geräte mit Zahlen, je Niveaustufe. Nur Regeln, die mindestens ein und nicht alle Ergebnisse treffen.
export function zahlRegeln(geraet, n) {
  const max = geraet.ergebnisse.length, k = () => wahl(Array.from({ length: max - 2 }, (_, i) => i + 2));
  const liste = [{ gerade: true }, { ungerade: true }, { groesser: k() }, { kleiner: k() }];
  if (n !== 'F') liste.push({ prim: true }, { vielfaches: 3 });
  if (n === 'M' || n === 'E') liste.push({ teiler: wahl([6, 8, 10, 12]) }, { mindestens: k() }, { hoechstens: k() }, { vielfaches: wahl([4, 5]) });
  return liste.filter((r) => { const g = guenstige(geraet, r).length; return g >= 1 && g < max; });
}
export const zahlRegel = (geraet, n, auchEinzeln = false) => { const l = zahlRegeln(geraet, n).filter((r) => auchEinzeln || guenstige(geraet, r).length >= 2); return wahl(l); };
// Regeln für Geräte mit Farben: eine Farbe, ab G auch zwei Farben, ab M „nicht“.
export function farbRegel(geraet, art = 'eine') {
  const farben = [...new Set(geraet.ergebnisse)];
  if (art === 'zwei' && farben.length >= 3) return { in: mische(farben).slice(0, 2) };
  if (art === 'nicht') return { nicht: { gleich: wahl(farben) } };
  return { gleich: wahl(farben) };
}
// Menge in geschweiften Klammern (nur E).
export const menge = (liste) => `{${liste.join('; ')}}`;

// ---------- Zwei Geräte nacheinander (Abstecher) ----------
export const paare = (a, b) => a.flatMap((x) => b.map((y) => [x, y]));
export function passt2(r, [x, y]) {
  const a = Number(x), b = Number(y);
  if ('summe' in r) return a + b === r.summe;
  if ('summeMin' in r) return a + b >= r.summeMin;
  if ('summeMax' in r) return a + b <= r.summeMax;
  if (r.pasch) return x === y;
  if ('produkt' in r) return a * b === r.produkt;
  if ('differenz' in r) return Math.abs(a - b) === r.differenz;
  if ('mindestensEine' in r) return String(x) === String(r.mindestensEine) || String(y) === String(r.mindestensEine);
  if ('keine' in r) return String(x) !== String(r.keine) && String(y) !== String(r.keine);
  if ('genauEine' in r) return (String(x) === String(r.genauEine)) !== (String(y) === String(r.genauEine));
  if ('beide' in r) return passt(r.beide, x) && passt(r.beide, y);
  if (r.summeGerade) return (a + b) % 2 === 0;
  if (r.summeUngerade) return (a + b) % 2 === 1;
  if (r.produktGerade) return (a * b) % 2 === 0;
  if (r.produktUngerade) return (a * b) % 2 === 1;
  if (r.ersterGroesser) return a > b;
  if (r.und) return passt(r.und[0], x) && passt(r.und[1], y);
  if (r.nicht) return !passt2(r.nicht, [x, y]);
  throw new Error(`unbekannte Regel ${JSON.stringify(r)}`);
}
export const paar = ([x, y]) => `(${x}|${y})`;

// ---------- Nachweise (tools/pruefe-zufall.mjs zählt sie unabhängig nach) ----------
// Laplace-Wahrscheinlichkeit: als 'bruch', 'dezimal', 'prozent', 'guenstig' oder 'moeglich'. extra: luecke, still.
export const LAP = (geraet, regel, als, extra = {}) => ({ art: 'laplace', ergebnisse: geraet.gewichte ?? geraet.ergebnisse, regel, als, ...extra });
// Verschiedene Ergebnisse eines Geräts: als 'anzahl', 'liste' oder 'moeglich'.
export const VERSCH = (geraet, als) => ({ art: 'verschiedene', ergebnisse: geraet.ergebnisse, als });
// Zwei Geräte: a und b sind die Ergebnislisten. als wie bei LAP, dazu 'menge'.
export const ZWEI = (a, b, regel, als, extra = {}) => ({ art: 'zweifach', a, b, regel, als, ...extra });
// Ereignis als Menge: Die richtige Antwort ist genau diese Menge.
export const MENGE = (geraet, regel) => ({ art: 'menge', ergebnisse: geraet.ergebnisse, regel });
// Faires Spiel: spieler { Name: Regel }. zwei: [a, b] bei zwei Geräten.
export const FAIR = (geraet, spieler, extra = {}) => ({ art: 'fair', ...(geraet ? { ergebnisse: geraet.gewichte ?? geraet.ergebnisse } : {}), spieler, ...extra });
// Relative Häufigkeit aus der Datentabelle: Zeile `name`, als 'bruch', 'dezimal' oder 'prozent'.
export const HAEUF = (name, als, extra = {}) => ({ art: 'haeufigkeit', name, als, ...extra });

export const bruchText = (g, m) => kurzBruch(g, m);
export const roh = (g, m) => br(g, m);
export const istGekuerzt = (g, m) => ggT(g, m) === 1;
