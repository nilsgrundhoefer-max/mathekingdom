// Gemeinsame Bausteine für Klasse 7, Kapitel 7 „Prozente“ (ADR 0065).
// Grilling mit Nils (2026-12-01): Auf F heißt es „das Ganze“, „der Teil“ und „Prozent“; Grundwert, Prozentwert und Prozentsatz stehen ab G.
// F: 10 %, 25 %, 50 %, 75 % und 100 % mit glatten Grundwerten, immer mit Prozentband oder Dreisatztabelle mit vorgegebenen Rechenpfeilen.
// G: dazu 1 %, 5 %, 20 % und Vielfache, die Rechenpfeile trägt das Kind selbst ein. M: beliebige ganze Prozentsätze, Dezimalzahlen bei
// Grundwert und Prozentwert, Weg frei (Dreisatz, Formel oder Dezimalzahl). E: rückwärts, mehrstufig, Fehlersuche, gerundete Ergebnisse.
// Alles ist ohne Taschenrechner lösbar. Gerechnet wird mit ganzen Zahlen: Jede Größe steht in Tausendsteln (1,50 € ist 1500).
// Der Prozentsatz p ist eine gewöhnliche Zahl (25 oder 12.5). Nachgerechnet wird jede Aufgabe von tools/pruefe-prozent.mjs.

import { wahl, mische, suche, E, t, g, lo, fl, LK, PF, dreisatz, mitEinheit, TAB } from './7-6-zuordnungen.mjs';

export { zz, wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, sechs, H, FREI, E, t, g, lo, fl, lk, zahl, luecken, LK, PF, dreisatz, mitEinheit, dbild, TAB, WERT, URTEIL, S, gz } from './7-6-zuordnungen.mjs';
export { kreis, streifen, streifenFaerben, saeulen } from './6-8-daten.mjs';
export { hundert } from './6-4-dezimal.mjs';
export { zuordnen, ordnen, bruch as bruchEingabe } from '../werkzeug.mjs';

// ---------- Zahlen ----------
export const pt = (p) => String(p).replace('.', ',');
export const PZ = (p) => `${pt(p)} %`;
// p Prozent von G (Tausendstel). Ergibt eine ganze Zahl, wenn die Rechnung aufgeht.
export const wVon = (G, p) => (G * Math.round(p * 10)) / 1000;
export const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const br = (z, n) => `${z}⁄${n}`;
export const kurzBruch = (z, n) => { const d = ggT(z, n); return br(z / d, n / d); };
// Dezimalzahl zu einem Prozentsatz: 25 → „0,25“, 7 → „0,07“, 12.5 → „0,125“, 150 → „1,5“.
export const dez = (p) => t(Math.round(p * 10));

// ---------- Kontexte ----------
// e: Einheit. kopf: Name der Größe im Prozentband und in der Dreisatztabelle. stueck: nur ganze Anzahlen. geld: Euro mit Cent.
// ganzes(G, kn): Satz mit dem Ganzen. anteil(p, kn): Satz mit dem Prozentsatz, nach dem Ganzen. teil(W, kn): Satz mit dem Teil, nach dem Ganzen.
// allein(p, kn): Satz mit dem Prozentsatz, wenn das Ganze gesucht ist. fW, fP, fG: Aufträge. G: mögliche Ganze je Niveaustufe.
export const KP = {
  bus: { e: 'Kinder', kopf: 'Kinder', stueck: true, ganzes: (G) => `In einer Klasse sind ${G} Kinder.`, anteil: (p) => `${p} % der Kinder fahren mit dem Bus.`, teil: (W) => `${W} Kinder fahren mit dem Bus.`,
    allein: (p) => `${p} % der Kinder einer Klasse fahren mit dem Bus.`, fW: () => 'Berechne, wie viele Kinder mit dem Bus fahren.', fP: () => 'Berechne, wie viel Prozent der Kinder mit dem Bus fahren.', fG: () => 'Berechne, wie viele Kinder in der Klasse sind.',
    G: { F: [20, 24, 28], G: [20, 25, 30], M: [25, 28, 32] } },
  jahrgang: { e: 'Kinder', kopf: 'Kinder', stueck: true, ganzes: (G) => `Im Jahrgang 7 sind ${G} Kinder.`, anteil: (p) => `${p} % der Kinder spielen ein Instrument.`, teil: (W) => `${W} Kinder spielen ein Instrument.`,
    allein: (p) => `${p} % der Kinder im Jahrgang 7 spielen ein Instrument.`, fW: () => 'Berechne, wie viele Kinder ein Instrument spielen.', fP: () => 'Berechne, wie viel Prozent der Kinder ein Instrument spielen.', fG: () => 'Berechne, wie viele Kinder im Jahrgang 7 sind.',
    G: { F: [80, 120, 160, 200], G: [100, 120, 140, 160], M: [125, 150, 175, 250] } },
  sparen: { e: '€', kopf: 'Geld', geld: true, ganzes: (G, kn) => `${kn} hat ${G} € gespart.`, anteil: (p, kn) => `${kn} gibt ${p} % davon für ein Spiel aus.`, teil: (W, kn) => `${kn} gibt ${W} € davon für ein Spiel aus.`,
    allein: (p, kn) => `${kn} gibt ${p} % vom gesparten Geld für ein Spiel aus.`, fW: () => 'Berechne, wie viel Euro das Spiel kostet.', fP: () => 'Berechne, wie viel Prozent des Geldes das sind.', fG: (kn) => `Berechne, wie viel Euro ${kn} gespart hat.`,
    G: { F: [40, 60, 80, 120, 200], G: [50, 70, 90, 150, 250, 300], M: [45, 65, 85, 125, 240, 360] } },
  buch: { e: 'Seiten', kopf: 'Seiten', stueck: true, ganzes: (G) => `Ein Buch hat ${G} Seiten.`, anteil: (p, kn) => `${kn} hat schon ${p} % gelesen.`, teil: (W, kn) => `${kn} hat schon ${W} Seiten gelesen.`,
    allein: (p, kn) => `${kn} hat schon ${p} % von einem Buch gelesen.`, fW: () => 'Berechne, wie viele Seiten das sind.', fP: () => 'Berechne, wie viel Prozent des Buchs das sind.', fG: () => 'Berechne, wie viele Seiten das Buch hat.',
    G: { F: [80, 120, 160, 200], G: [140, 180, 220, 260, 300], M: [150, 250, 350, 450] } },
  weg: { e: 'km', kopf: 'Strecke', ganzes: (G) => `Ein Radweg ist ${G} km lang.`, anteil: (p) => `Die Gruppe hat ${p} % geschafft.`, teil: (W) => `Die Gruppe hat ${W} km geschafft.`,
    allein: (p) => `Die Gruppe hat ${p} % von einem Radweg geschafft.`, fW: () => 'Berechne, wie viele Kilometer das sind.', fP: () => 'Berechne, wie viel Prozent des Wegs das sind.', fG: () => 'Berechne, wie lang der Radweg ist.',
    G: { F: [20, 40, 60, 80], G: [30, 50, 70, 90], M: [24, 36, 45, 65] } },
  ernte: { e: 'kg', kopf: 'Äpfel', ganzes: (G) => `Ein Hof erntet ${G} kg Äpfel.`, anteil: (p) => `${p} % der Äpfel werden zu Saft.`, teil: (W) => `${W} kg Äpfel werden zu Saft.`,
    allein: (p) => `${p} % der Äpfel von einem Hof werden zu Saft.`, fW: () => 'Berechne, wie viele Kilogramm Äpfel zu Saft werden.', fP: () => 'Berechne, wie viel Prozent der Äpfel zu Saft werden.', fG: () => 'Berechne, wie viele Kilogramm Äpfel der Hof erntet.',
    G: { F: [200, 400, 600, 800], G: [300, 500, 700, 900], M: [250, 350, 450, 650, 850] } },
  fass: { e: 'l', kopf: 'Wasser', ganzes: (G) => `Ein Regenfass fasst ${G} l.`, anteil: (p) => `Es ist zu ${p} % gefüllt.`, teil: (W) => `Im Fass sind ${W} l Wasser.`,
    allein: (p) => `Ein Regenfass ist zu ${p} % gefüllt.`, fW: () => 'Berechne, wie viele Liter Wasser im Fass sind.', fP: () => 'Berechne, zu wie viel Prozent das Fass gefüllt ist.', fG: () => 'Berechne, wie viele Liter das Fass fasst.',
    G: { F: [120, 200, 240, 400], G: [150, 300, 500], M: [160, 240, 320, 750] } },
  burg: { e: 'Menschen', kopf: 'Menschen', stueck: true, ganzes: (G) => `Auf der Burg leben ${G} Menschen.`, anteil: (p) => `${p} % davon sind Ritter.`, teil: (W) => `${W} davon sind Ritter.`,
    allein: (p) => `${p} % der Menschen auf der Burg sind Ritter.`, fW: () => 'Berechne die Anzahl der Ritter.', fP: () => 'Berechne, wie viel Prozent der Menschen Ritter sind.', fG: () => 'Berechne, wie viele Menschen auf der Burg leben.',
    G: { F: [80, 120, 200], G: [140, 160, 180, 240], M: [150, 250, 320, 450] } },
  pfeile: { e: 'Pfeile', kopf: 'Pfeile', stueck: true, ganzes: (G) => `Ein Knappe schießt beim Turnier ${G} Pfeile.`, anteil: (p) => `${p} % der Pfeile treffen die Scheibe.`, teil: (W) => `${W} Pfeile treffen die Scheibe.`,
    allein: (p) => `${p} % der Pfeile von einem Knappen treffen die Scheibe.`, fW: () => 'Berechne, wie viele Pfeile die Scheibe treffen.', fP: () => 'Berechne, wie viel Prozent der Pfeile treffen.', fG: () => 'Berechne, wie viele Pfeile der Knappe schießt.',
    G: { F: [20, 40, 60], G: [40, 60, 80], M: [25, 75, 125] } },
  verein: { e: 'Mitglieder', kopf: 'Mitglieder', stueck: true, ganzes: (G) => `Ein Sportverein hat ${G} Mitglieder.`, anteil: (p) => `${p} % der Mitglieder sind Jugendliche.`, teil: (W) => `${W} Mitglieder sind Jugendliche.`,
    allein: (p) => `${p} % der Mitglieder von einem Sportverein sind Jugendliche.`, fW: () => 'Berechne die Anzahl der Jugendlichen.', fP: () => 'Berechne, wie viel Prozent der Mitglieder Jugendliche sind.', fG: () => 'Berechne, wie viele Mitglieder der Verein hat.',
    G: { F: [200, 400], G: [300, 500, 600], M: [250, 350, 450, 750] } },
  garten: { e: 'm²', kopf: 'Fläche', ganzes: (G) => `Ein Schulgarten ist ${G} m² groß.`, anteil: (p) => `Auf ${p} % der Fläche wachsen Kartoffeln.`, teil: (W) => `Auf ${W} m² wachsen Kartoffeln.`,
    allein: (p) => `Auf ${p} % der Fläche von einem Schulgarten wachsen Kartoffeln.`, fW: () => 'Berechne, auf wie vielen Quadratmetern Kartoffeln wachsen.', fP: () => 'Berechne, auf wie viel Prozent der Fläche Kartoffeln wachsen.', fG: () => 'Berechne, wie groß der Schulgarten ist.',
    G: { F: [80, 120, 200, 400], G: [150, 250, 300, 500], M: [160, 240, 350, 450] } },
};
export const K_ALLE = Object.keys(KP), K_STUECK = ['bus', 'jahrgang', 'buch', 'burg', 'pfeile', 'verein'], K_MASS = ['sparen', 'weg', 'ernte', 'fass', 'garten'], K_BURG = ['burg', 'pfeile'], K_GROSS = ['jahrgang', 'buch', 'ernte', 'verein', 'garten', 'burg'];
export const kx = (...namen) => { const name = wahl(namen.flat().length ? namen.flat() : K_ALLE); return { name, ...KP[name] }; };
export const fk = (k) => (k.geld ? g : t);
export const V = (k, v) => `${fk(k)(v)} ${k.e}`;
// Darf dieser Wert auf dieser Stufe vorkommen? F: ganze Zahlen (Geld auch mit ,50). G: Geld mit Cent, sonst eine Stelle. M und E: zwei Stellen.
export const okV = (k, n, v) => Number.isInteger(v) && v > 0 && (k.stueck ? v % 1000 === 0 : n === 'F' ? v % 1000 === 0 || (Boolean(k.geld) && v % 500 === 0) : n === 'G' ? v % (k.geld ? 10 : 100) === 0 : v % 10 === 0);

// ---------- Prozentsätze und Wege ----------
export const PS = { F: [10, 25, 50, 75], G: [1, 2, 3, 5, 15, 20, 30, 35, 40, 45, 60, 70, 80, 90], M: Array.from({ length: 96 }, (_, i) => i + 2).filter((p) => p % 5 !== 0), E: Array.from({ length: 96 }, (_, i) => i + 2).filter((p) => p % 5 !== 0) };
// Zwischenschritt im Dreisatz zwischen 100 % und p %: der größte bequeme gemeinsame Teiler (25 %, 20 %, 10 %, 5 % oder 1 %).
const FEST = { 50: 10, 25: 50, 10: 50, 20: 10, 5: 10, 1: 10, 100: 10 };
export const weg = (p) => FEST[p] ?? ([25, 20, 10, 5, 1].find((m) => Number.isInteger(p / m)) ?? 1);
const schritt = (a, b) => (Number.isInteger(b / a) ? { z: '·', n: b / a } : { z: ':', n: a / b });
// Zahlen einer Grundaufgabe: G, p, W und der Zwischenschritt m mit seinem Wert Wm. ps: erlaubte Prozentsätze. ohneWeg: Der Zwischenwert muss nicht glatt sein.
export function prozentZahlen(n, k, { ps = null, ohneWeg = false, Gs = null } = {}) {
  return suche(() => { const G = E(wahl(Gs ?? k.G[n === 'E' ? 'M' : n])), p = wahl(ps ?? PS[n]), m = weg(p); return { G, p, m, W: wVon(G, p), Wm: wVon(G, m) }; },
    (z) => okV(k, n, z.W) && (ohneWeg || (okV(k, n, z.Wm) && (Number.isInteger(z.p / z.m) || Number.isInteger(z.m / z.p)))) && z.W !== z.G && z.W !== E(z.p));
}
// Typische Fehler je gesuchter Größe.
export const fehlerW = (z) => [[E(z.p), 'prozentsatz-als-prozentwert'], [z.Wm, 'dreisatz-zwischenwert'], [(z.G * 100) / z.p, 'grundwert-prozentwert-vertauscht'], [z.W * 10, 'prozent-dezimal-stelle'], [z.W / 10, 'prozent-dezimal-stelle'], [z.G - z.W, 'sach-frage-verfehlt']];
export const fehlerP = (z) => [[(z.G * 100000) / z.W, 'grundwert-prozentwert-vertauscht'], [z.W, 'prozentsatz-als-prozentwert'], [E(z.p) / 10, 'prozent-dezimal-stelle'], [E(z.p) / 100, 'prozent-dezimal-stelle'], [E(100 - z.p), 'sach-frage-verfehlt']];
export const fehlerG = (z) => [[wVon(z.W, z.p), 'grundwert-prozentwert-vertauscht'], [z.Wm, 'dreisatz-zwischenwert'], [z.W + E(z.p), 'prozentsatz-als-prozentwert'], [E(100), 'prozentsatz-als-prozentwert'], [z.G / 10, 'prozent-dezimal-stelle']];
// Nachweise als Rechnungen ohne Einheiten (tools/pruefe-prozent.mjs prüft jede Zahl und jedes Ergebnis).
export const nwW = (z) => `${t(z.G)} : 100 · ${pt(z.p)} = ${t(z.W)}`;
export const nwP = (z) => `${t(z.W)} : ${t(z.G)} · 100 = ${pt(z.p)}`;
export const nwG = (z) => `${t(z.W)} : ${pt(z.p)} · 100 = ${t(z.G)}`;

// ---------- Dreisatztabelle mit Prozenten ----------
// richtung 'W': 100 % → m % → p % (der Prozentwert ist gesucht). 'G': p % → m % → 100 % (der Grundwert ist gesucht).
// pfeile: 'fest' (vorgegeben), 'luecke' (das Kind trägt die Zahlen ein), 'ohne'.
export const tabZeilen = (z, richtung) => (richtung === 'W' ? [100, z.m, z.p] : [z.p, z.m, 100]);
export function pTabelle(k, z, text, richtung, pfeile, hilfen, extra = {}) {
  const f = fk(k), ps = tabZeilen(z, richtung), vs = ps.map((p) => wVon(z.G, p)), ops = [schritt(ps[0], ps[1]), schritt(ps[1], ps[2])];
  const pf = ops.map((o, i) => (pfeile === 'fest' ? [`${o.z} ${o.n}`, `${o.z} ${o.n}`] : pfeile === 'luecke' ? [PF(o.z, `pl${i + 1}`, o.n), PF(o.z, `pr${i + 1}`, o.n)] : [null, null]));
  const falsch = (v, o) => (o.z === ':' ? v * o.n : v / o.n);
  return dreisatz(text, ['Prozent', k.kopf], [[PZ(ps[0]), V(k, vs[0])],
    [PZ(ps[1]), mitEinheit(LK('ym', vs[1], [[falsch(vs[0], ops[0]), 'dreisatz-falsch-herum'], [E(ps[1]), 'prozentsatz-als-prozentwert']], f), k.e)],
    [PZ(ps[2]), mitEinheit(LK('y1', vs[2], [[vs[1], 'dreisatz-zwischenwert'], [falsch(vs[1], ops[1]), 'dreisatz-falsch-herum'], [E(ps[2]), 'prozentsatz-als-prozentwert']], f), k.e)]], pf, hilfen, { nachweis: [TAB('prop')], ...extra });
}
// Dieselbe Tabelle als Bild: a und b sind die gesuchten Werte (rote Fragezeichen), oder alles ist ausgefüllt.
export function pTabBild(k, z, richtung, { voll = false, falsch = null } = {}) {
  const ps = tabZeilen(z, richtung), vs = ps.map((p) => wVon(z.G, p)), ops = [schritt(ps[0], ps[1]), schritt(ps[1], ps[2])];
  const zelle = (i) => (falsch?.[i] != null ? V(k, falsch[i]) : voll ? V(k, vs[i]) : { luecke: 'ab'[i - 1], einheit: k.e });
  return { art: 'dreisatz', kopf: ['Prozent', k.kopf], zeilen: [[PZ(ps[0]), V(k, vs[0])], [PZ(ps[1]), zelle(1)], [PZ(ps[2]), zelle(2)]], pfeile: ops.map((o) => ({ links: `${o.z} ${o.n}`, rechts: `${o.z} ${o.n}` })), ...(falsch ? { fehler: true } : {}) };
}
export const wegText = (z, richtung) => { const ps = tabZeilen(z, richtung), a = schritt(ps[0], ps[1]), b = schritt(ps[1], ps[2]); return { ps, a, b }; };

// ---------- Prozentband ----------
// ps: die Teilstriche in Prozent. offenO, offenU: Teilstriche mit einer Lücke oben (Prozent) oder unten (Größe).
// stummO, stummU: Teilstriche ohne Beschriftung. fehler: { 'u25': [[wert, fehlvorstellung]] }.
export function bandDaten(k, G, ps, { offenO = [], offenU = [], stummO = [], stummU = [], bis = 100, gefuellt = null, fehler = {} } = {}) {
  const werte = {}, f = fk(k);
  let nr = 0;
  const luecke = (v, einheit, form, liste) => { const name = 'abcdefgh'[nr++]; werte[name] = { loesung: lo(v, form), typischeFehler: fl(v, liste, form) }; return { luecke: name, einheit }; };
  const marken = ps.map((p) => { const v = wVon(G, p);
    return { p, o: offenO.includes(p) ? luecke(E(p), '%', t, fehler[`o${p}`]) : stummO.includes(p) ? null : PZ(p), u: offenU.includes(p) ? luecke(v, k.e, f, fehler[`u${p}`]) : stummU.includes(p) ? null : p === 0 ? '0' : V(k, v) }; });
  return { band: { bis, name: k.kopf, ...(gefuellt != null ? { gefuellt } : {}), marken }, werte };
}
export const BAND = { art: 'band' };
// Prozentband als Aufgabe (Format Tabelle, Art Prozentband).
export const bandAufgabe = (text, d, hilfen, extra = {}) => ({ format: 'tabelle', text, tabelle: { art: 'prozentband', ...d.band }, luecken: d.werte, hilfen, nachweis: [BAND], ...extra });
// Prozentband als Bild: Lücken erscheinen als rote Fragezeichen.
export const bandBild = (d) => ({ art: 'prozentband', ...d.band });

// ---------- Tabelle Bruch, Dezimalzahl, Prozent ----------
// Anteil z⁄n in den drei Schreibweisen.
export const anteil = (z, n) => { const p = (z * 100) / n; return { z, n, p, bruch: kurzBruch(z, n), dezimal: dez(p), prozent: PZ(p) }; };
export const UMW = (bruch, dezimal, prozent, extra = {}) => ({ art: 'umwandeln', ...(bruch ? { bruch } : {}), ...(dezimal ? { dezimal } : {}), ...(prozent ? { prozent } : {}), ...extra });
export const PAARE = { art: 'paare' };
export const ORDNUNG = { art: 'ordnung' };
// Diagramm lesen: Der Teil `name` im Bild hat den Anteil wert (prozent, grad).
export const LESEN = (name, wert, als, extra = {}) => ({ art: 'lesen', name, wert: String(wert), als, ...extra });
// Gerundetes Ergebnis einer Rechnung (nur E): stellen Nachkommastellen.
export const RUND = (rechnung, stellen, wert, extra = {}) => ({ art: 'runden', rechnung, stellen, wert: String(wert), ...extra });
export const rund1 = (x) => pt(Math.round(x * 10 + 1e-9) / 10);

// Dreisatztabelle, wenn der Prozentsatz gesucht ist: links die Größe, rechts die Prozente (100 % → m % → p %).
export function pTabelleP(k, z, text, pfeile, hilfen, extra = {}) {
  const ps = [100, z.m, z.p], vs = ps.map((p) => wVon(z.G, p)), ops = [schritt(ps[0], ps[1]), schritt(ps[1], ps[2])];
  const pf = ops.map((o, i) => (pfeile === 'fest' ? [`${o.z} ${o.n}`, `${o.z} ${o.n}`] : pfeile === 'luecke' ? [PF(o.z, `pl${i + 1}`, o.n), PF(o.z, `pr${i + 1}`, o.n)] : [null, null]));
  return dreisatz(text, [k.kopf, 'Prozent'], [[V(k, vs[0]), '100 %'],
    [V(k, vs[1]), mitEinheit(LK('ym', E(ps[1]), [[vs[1], 'prozentsatz-als-prozentwert']]), '%')],
    [V(k, vs[2]), mitEinheit(LK('y1', E(ps[2]), [[E(ps[1]), 'dreisatz-zwischenwert'], [vs[2], 'prozentsatz-als-prozentwert'], [E(100 - ps[2]), 'sach-frage-verfehlt']]), '%')]], pf, hilfen, { nachweis: [TAB('prop')], ...extra });
}
// Der größte (oder mit min der kleinste) nachgerechnete Wert gehört zur richtigen Antwort: werte { Antwortanfang: Wert }.
export const MAX = (werte, extra = {}) => ({ art: 'max', werte, ...extra });
