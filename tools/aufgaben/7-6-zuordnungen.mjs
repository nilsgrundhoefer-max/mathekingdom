// Gemeinsame Bausteine für Klasse 7, Kapitel 6 „Proportional und antiproportional“ (ADR 0064).
// Grilling mit Nils (2026-11-30): Das Kapitel nimmt Klasse 6 Kapitel 7 wieder auf, mit neuen Kontexten und Zahlen. Antiproportionale
// Zuordnungen sind jetzt Pflicht für alle Stufen. F: ganze Zahlen, Faktor bis 5, Geld ganz oder mit ,50. G: Faktor bis 10, Cent.
// M: Dezimalzahlen im Wert für 1, Einheiten angleichen. E: rückwärts, Fehlersuche, zwei Schritte, Modellkritik.
// Formate, Bilder und Nachweise kommen aus Klasse 6 (tools/aufgaben/6-7-zuordnungen.mjs); geprüft wird mit tools/pruefe-zuordnungen.mjs.
// Gerechnet wird mit ganzen Zahlen: Jeder Wert steht in Tausendsteln (1,50 € ist 1500).

import { wahl, mische, suche, E, t, g, LK, PF, dreisatz, mitEinheit, TAB, DS, teiler, achsen, sbild } from './6-7-zuordnungen.mjs';

export * from './6-7-zuordnungen.mjs';

// Einfache Sprache: Auf F und G steht jeder Satz in einer eigenen Zeile, ab M stehen die Sätze der Situation hintereinander.
export const S = (n, ...saetze) => saetze.filter(Boolean).join(n === 'F' || n === 'G' ? '\n' : ' ');
// Große Zahlen mit Lücke zwischen den Tausendern (ab 10 000).
export const gz = (zahl) => (zahl >= 10000 ? String(zahl).replace(/\B(?=(\d{3})+$)/g, ' ') : String(zahl));
const ez = (v, eins, viele) => `${t(v)} ${v === 1000 ? eins : viele}`;

// ---------- Kontexte: proportionale Zuordnungen ----------
// xn, yn: Namen der Achsen und Tabellenzeilen. xe, ye: Einheiten. geg(x, y): Satz mit einem Wertepaar. auf(x): Auftrag für den gesuchten Wert.
// rueck(y): Auftrag, wenn der erste Wert gesucht ist. kurz(x): „4 kg“. bed: der Satz, der die Zuordnung proportional macht.
// je: mögliche Werte für 1 (Tausendstel), nach Niveaustufe. stueck: Die erste Größe ist eine Anzahl (im Schaubild nur Punkte).
// yGanz: Die zweite Größe ist eine Anzahl. max: größter zweiter Wert im gegebenen Wertepaar.
export const K7 = {
  tomaten: { xn: 'Gewicht in kg', yn: 'Preis in €', xe: 'kg', ye: '€', geld: true, bed: 'Jedes Kilogramm kostet gleich viel.', intro: (kn) => `${kn} kauft auf dem Wochenmarkt Tomaten.`,
    kurz: (x) => `${t(x)} kg`, geg: (x, y) => `${t(x)} kg Tomaten ${x === 1000 ? 'kostet' : 'kosten'} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${t(x)} kg Tomaten.`, rueck: (y) => `Berechne das Gewicht der Tomaten für ${g(y)} €.`, je: { F: [2000, 3000, 4000], G: [1800, 2600, 3200], M: [2450, 2850, 3450] } },
  trauben: { xn: 'Gewicht in kg', yn: 'Preis in €', xe: 'kg', ye: '€', geld: true, bed: 'Jedes Kilogramm kostet gleich viel.', intro: (kn) => `${kn} kauft im Hofladen Trauben.`,
    kurz: (x) => `${t(x)} kg`, geg: (x, y) => `${t(x)} kg Trauben ${x === 1000 ? 'kostet' : 'kosten'} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${t(x)} kg Trauben.`, rueck: (y) => `Berechne das Gewicht der Trauben für ${g(y)} €.`, je: { F: [3000, 4000, 2500], G: [2900, 3400, 3800], M: [3250, 3750, 4250] } },
  kino: { xn: 'Anzahl Karten', yn: 'Preis in €', xe: 'Karten', ye: '€', geld: true, stueck: true, bed: 'Jede Kinokarte kostet gleich viel.', intro: (kn) => `${kn} kauft Kinokarten für die Familie.`,
    kurz: (x) => ez(x, 'Karte', 'Karten'), geg: (x, y) => `${ez(x, 'Kinokarte kostet', 'Kinokarten kosten')} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${ez(x, 'Kinokarte', 'Kinokarten')}.`, rueck: (y) => `Berechne die Anzahl der Kinokarten für ${g(y)} €.`, je: { F: [6000, 7000, 8000], G: [6500, 7500, 8500], M: [7250, 8750, 9250] } },
  saft: { xn: 'Anzahl Flaschen', yn: 'Preis in €', xe: 'Flaschen', ye: '€', geld: true, stueck: true, bed: 'Jede Flasche kostet gleich viel.', intro: (kn) => `${kn} kauft Saft für das Klassenfest.`,
    kurz: (x) => ez(x, 'Flasche', 'Flaschen'), geg: (x, y) => `${ez(x, 'Flasche Saft kostet', 'Flaschen Saft kosten')} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${ez(x, 'Flasche Saft', 'Flaschen Saft')}.`, rueck: (y) => `Berechne die Anzahl der Flaschen für ${g(y)} €.`, je: { F: [1000, 1500, 2000], G: [1300, 1700, 1900], M: [1150, 1450, 1850] } },
  diesel: { xn: 'Diesel in l', yn: 'Preis in €', xe: 'l', ye: '€', geld: true, bed: 'Jeder Liter kostet gleich viel.', intro: () => 'Ein Traktor wird betankt.',
    kurz: (x) => `${t(x)} l`, geg: (x, y) => `${t(x)} l Diesel ${x === 1000 ? 'kostet' : 'kosten'} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${t(x)} l Diesel.`, rueck: (y) => `Berechne die Menge Diesel für ${g(y)} €.`, je: { F: [2000], G: [1600, 1700], M: [1650, 1750, 1850] } },
  stoff: { xn: 'Länge in m', yn: 'Preis in €', xe: 'm', ye: '€', geld: true, bed: 'Jeder Meter kostet gleich viel.', intro: (kn) => `${kn} kauft Stoff für ein Kostüm.`,
    kurz: (x) => `${t(x)} m`, geg: (x, y) => `${t(x)} m Stoff ${x === 1000 ? 'kostet' : 'kosten'} ${g(y)} €.`, auf: (x) => `Berechne den Preis für ${t(x)} m Stoff.`, rueck: (y) => `Berechne die Länge des Stoffs für ${g(y)} €.`, je: { F: [4000, 5000, 6000], G: [4500, 5500, 7500], M: [6250, 7750, 8250] } },
  lohn: { xn: 'Zeit in h', yn: 'Lohn in €', xe: 'h', ye: '€', geld: true, bed: 'Jede Stunde wird gleich bezahlt.', intro: (kn) => `${kn} hilft in den Ferien in einer Gärtnerei.`, max: 1500000,
    kurz: (x) => `${t(x)} h`, geg: (x, y) => `Für ${ez(x, 'Stunde', 'Stunden')} Arbeit gibt es ${g(y)} € Lohn.`, auf: (x) => `Berechne den Lohn für ${ez(x, 'Stunde', 'Stunden')}.`, rueck: (y) => `Berechne die Arbeitszeit für ${g(y)} € Lohn.`, je: { F: [10000, 12000], G: [12500, 13500], M: [12750, 13250, 14500] } },
  zug: { xn: 'Zeit in h', yn: 'Strecke in km', xe: 'h', ye: 'km', bed: 'Der Zug fährt immer gleich schnell.', intro: () => 'Ein Zug fährt quer durch das Land.', max: 1500000,
    kurz: (x) => `${t(x)} h`, geg: (x, y) => `In ${ez(x, 'Stunde', 'Stunden')} fährt der Zug ${t(y)} km.`, auf: (x) => `Berechne die Strecke für ${ez(x, 'Stunde', 'Stunden')}.`, rueck: (y) => `Berechne die Fahrzeit für ${t(y)} km.`, je: { F: [60000, 80000, 100000], G: [90000, 110000, 120000], M: [85000, 95000, 125000] } },
  drucker: { xn: 'Zeit in min', yn: 'Anzahl Seiten', xe: 'min', ye: 'Seiten', yGanz: true, bed: 'Der Drucker druckt gleichmäßig.', intro: () => 'Im Schulbüro läuft der Drucker.',
    kurz: (x) => `${t(x)} min`, geg: (x, y) => `In ${ez(x, 'Minute', 'Minuten')} druckt der Drucker ${t(y)} Seiten.`, auf: (x) => `Berechne die Anzahl der Seiten für ${ez(x, 'Minute', 'Minuten')}.`, rueck: (y) => `Berechne die Zeit für ${t(y)} Seiten.`, je: { F: [5000, 10000, 20000], G: [12000, 15000, 25000], M: [16000, 18000, 24000] } },
  tonne: { xn: 'Zeit in min', yn: 'Wasser in l', xe: 'min', ye: 'l', bed: 'Die Pumpe läuft gleichmäßig.', intro: () => 'Eine Pumpe füllt eine Regentonne.',
    kurz: (x) => `${t(x)} min`, geg: (x, y) => `In ${ez(x, 'Minute', 'Minuten')} pumpt die Pumpe ${t(y)} l Wasser.`, auf: (x) => `Berechne die Wassermenge für ${ez(x, 'Minute', 'Minuten')}.`, rueck: (y) => `Berechne die Zeit für ${t(y)} l Wasser.`, je: { F: [5000, 10000, 20000], G: [8000, 12000, 15000], M: [7500, 12500, 22500] } },
  reis: { xn: 'Anzahl Personen', yn: 'Reis in g', xe: 'Personen', ye: 'g', stueck: true, bed: 'Für jede Person rechnet das Rezept gleich viel Reis.', intro: (kn) => `${kn} kocht Reis für Gäste.`, max: 1500000,
    kurz: (x) => ez(x, 'Person', 'Personen'), geg: (x, y) => `Für ${ez(x, 'Person', 'Personen')} braucht das Rezept ${t(y)} g Reis.`, auf: (x) => `Berechne den Reis für ${ez(x, 'Person', 'Personen')}.`, rueck: (y) => `Berechne die Anzahl der Personen für ${t(y)} g Reis.`, je: { F: [50000, 100000], G: [60000, 70000, 80000], M: [65000, 75000, 85000] } },
  karren: { xn: 'Anzahl Karren', yn: 'Anzahl Steine', xe: 'Karren', ye: 'Steine', stueck: true, yGanz: true, bed: 'Jeder Karren bringt gleich viele Steine zur Burg.', intro: () => 'Für den Burgturm werden Steine geholt.',
    kurz: (x) => `${t(x)} Karren`, geg: (x, y) => `${t(x)} Karren ${x === 1000 ? 'bringt' : 'bringen'} ${t(y)} Steine zur Burg.`, auf: (x) => `Berechne die Anzahl der Steine für ${t(x)} Karren.`, rueck: (y) => `Berechne die Anzahl der Karren für ${t(y)} Steine.`, je: { F: [20000, 30000, 40000], G: [25000, 35000, 45000], M: [32000, 48000, 56000] } },
  fackeln: { xn: 'Anzahl Fackeln', yn: 'Öl in ml', xe: 'Fackeln', ye: 'ml', stueck: true, bed: 'Jede Fackel im Burghof braucht gleich viel Öl.', intro: () => 'Im Burghof werden am Abend Fackeln gefüllt.', max: 2500000,
    kurz: (x) => ez(x, 'Fackel', 'Fackeln'), geg: (x, y) => `${ez(x, 'Fackel braucht', 'Fackeln brauchen')} ${t(y)} ml Öl.`, auf: (x) => `Berechne das Öl für ${ez(x, 'Fackel', 'Fackeln')}.`, rueck: (y) => `Berechne die Anzahl der Fackeln für ${t(y)} ml Öl.`, je: { F: [50000, 100000, 200000], G: [120000, 150000, 250000], M: [125000, 175000, 225000] } },
};
export const P_GELD = ['tomaten', 'trauben', 'kino', 'saft', 'stoff'], P_MASS = ['zug', 'tonne', 'drucker'], P_BURG = ['karren', 'fackeln'], P_LINIE = ['tomaten', 'trauben', 'stoff', 'zug', 'tonne', 'diesel'], P_STUECK = ['kino', 'saft', 'reis', 'karren', 'fackeln'];
export const kp = (...namen) => { const name = wahl(namen.flat()); return { name, ...K7[name] }; };
export const f7 = (k) => (k.geld ? g : t);
export const Y7 = (k, v) => `${f7(k)(v)} ${k.ye}`;
export const kopf7 = (k) => [k.xn.replace(/ in .+$/, ''), k.yn.replace(/ in .+$/, '')];
export const je7 = (k, n) => wahl(k.je[n === 'E' ? 'M' : n] ?? k.je.M);
const okWert = (k, v) => Number.isInteger(v) && v > 0 && (!k.geld || v % 10 === 0) && (!k.yGanz || v % 1000 === 0);

// Zahlen für einen Dreisatz: von x0 über xm nach x1 (Tausendstel). j: Wert für 1.
// art 'eins': über 1. 'teiler': über einen gemeinsamen Teiler. 'halb': erste Werte mit ,5.
export function propZahlen(n, k, art = 'eins') {
  return suche(() => {
    if (art === 'teiler') { const d = wahl(k.stueck ? [2, 3, 4, 5] : [2, 3, 4, 5, 0.5]), [a, b] = mische([2, 3, 4, 5, 7]).slice(0, 2), j = je7(k, n === 'E' ? 'M' : 'G'); return { x0: E(d * a), xm: E(d), x1: E(d * b), j }; }
    if (art === 'halb') { const [a, b] = mische([3, 5, 7, 9, 11]).slice(0, 2), j = wahl(k.geld ? [1200, 1600, 2400, 2800, 3600, 4400] : k.je.G.filter((v) => v % 2000 === 0).concat(k.je.F.filter((v) => v % 2000 === 0))); return { x0: 500 * a, xm: 500, x1: 500 * b, j }; }
    const max = n === 'F' ? 5 : n === 'G' ? 10 : 12, [x0, x1] = mische(Array.from({ length: max - 1 }, (_, i) => i + 2)).slice(0, 2);
    return { x0: E(x0), xm: 1000, x1: E(x1), j: je7(k, n) };
  }, (z) => { const w = [z.x0, z.xm, z.x1].map((x) => (x * z.j) / 1000);
    return z.j > 0 && w.every((v) => okWert(k, v)) && (n !== 'F' || w.every((v) => v % 500 === 0)) && w[0] <= (k.max ?? 500000) && w[2] <= 4 * (k.max ?? 500000) && (!k.stueck || [z.x0, z.xm, z.x1].every((x) => x % 1000 === 0))
      && (z.x0 / z.xm) % 1 === 0 && (z.x1 / z.xm) % 1 === 0 && (art === 'eins' || ([z.x0, z.x1].every((x) => x <= (k.xe === 'h' ? 9000 : 20000) && x !== 1000) && z.x1 % z.x0 !== 0 && z.x0 % z.x1 !== 0)); });
}
export const yVon = (z, x) => (x * z.j) / 1000;
// Typische Fehler für das Ergebnis und für die mittlere Zeile.
export const fehlerY1 = (z) => [[yVon(z, z.xm), 'dreisatz-zwischenwert'], [(yVon(z, z.x0) * z.x0) / z.x1, 'prop-antiproportional-gerechnet'], [yVon(z, z.x0) + (z.x1 - z.x0), 'prop-addiert'], [(yVon(z, z.x0) * z.x1) / 1000, 'dreisatz-falsch-herum']];
export const fehlerYm = (z) => [[(yVon(z, z.x0) * z.x0) / z.xm, 'dreisatz-falsch-herum'], [yVon(z, z.x0) - (z.x0 - z.xm), 'prop-addiert']];
// Dreisatztabelle einer proportionalen Zuordnung. pfeile: 'fest' (vorgegeben), 'luecke' (das Kind trägt die Zahlen ein), 'ohne'.
export function propTabelle(k, z, text, pfeile, hilfen) {
  const f = f7(k), a1 = z.x0 / z.xm, a2 = z.x1 / z.xm;
  const pf = pfeile === 'fest' ? [[`: ${a1}`, `: ${a1}`], [`· ${a2}`, `· ${a2}`]] : pfeile === 'luecke' ? [[PF(':', 'pl1', a1), PF(':', 'pr1', a1)], [PF('·', 'pl2', a2), PF('·', 'pr2', a2)]] : [[null, null], [null, null]];
  return dreisatz(text, kopf7(k), [[k.kurz(z.x0), Y7(k, yVon(z, z.x0))], [k.kurz(z.xm), mitEinheit(LK('ym', yVon(z, z.xm), fehlerYm(z), f), k.ye)], [k.kurz(z.x1), mitEinheit(LK('y1', yVon(z, z.x1), fehlerY1(z), f), k.ye)]], pf, hilfen, { nachweis: [TAB('prop')] });
}
export const nachweisProp = (k, z, extra) => DS('prop', [t(z.x0), f7(k)(yVon(z, z.x0))], t(z.x1), f7(k)(yVon(z, z.x1)), extra);

// ---------- Kontexte: antiproportionale Zuordnungen ----------
// Das Produkt bleibt gleich. k: mögliche Produkte je Niveaustufe. xs: erlaubte erste Werte (sonst die Teiler des Produkts).
// geg(x, y), auf(x), rueck(y), kurz(x) wie oben; bed nennt die Bedingung. yGanz: Die zweite Größe ist eine Anzahl.
export const A7 = {
  bagger: { xn: 'Anzahl Bagger', yn: 'Zeit in Tagen', xe: 'Bagger', ye: 'Tage', stueck: true, bed: 'Alle Bagger arbeiten gleich schnell.', k: { F: [12, 16, 20, 24], G: [24, 30, 36, 40], M: [30, 36, 42, 54] },
    kurz: (x) => `${t(x)} Bagger`, geg: (x, y) => `${t(x)} Bagger ${x === 1000 ? 'braucht' : 'brauchen'} für die Baugrube ${ez(y, 'Tag', 'Tage')}.`, auf: (x) => `Berechne die Zeit für ${t(x)} Bagger.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Bagger für ${ez(y, 'Tag', 'Tage')}.` },
  maler: { xn: 'Anzahl Maler', yn: 'Zeit in h', xe: 'Maler', ye: 'h', stueck: true, bed: 'Alle Maler arbeiten gleich schnell.', k: { F: [12, 18, 20, 24], G: [24, 30, 36, 48], M: [30, 36, 42, 45] },
    kurz: (x) => `${t(x)} Maler`, geg: (x, y) => `${t(x)} Maler ${x === 1000 ? 'streicht' : 'streichen'} die Turnhalle in ${ez(y, 'Stunde', 'Stunden')}.`, auf: (x) => `Berechne die Zeit für ${t(x)} Maler.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Maler für ${ez(y, 'Stunde', 'Stunden')}.` },
  helfer: { xn: 'Anzahl Helfer', yn: 'Zeit in h', xe: 'Helfer', ye: 'h', stueck: true, bed: 'Alle Helfer pflücken gleich schnell.', k: { F: [12, 16, 18, 24], G: [30, 36, 40, 48], M: [36, 42, 54, 60] },
    kurz: (x) => `${t(x)} Helfer`, geg: (x, y) => `${t(x)} Helfer ${x === 1000 ? 'erntet' : 'ernten'} die Apfelwiese in ${ez(y, 'Stunde', 'Stunden')} ab.`, auf: (x) => `Berechne die Zeit für ${t(x)} Helfer.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Helfer für ${ez(y, 'Stunde', 'Stunden')}.` },
  vorrat: { xn: 'Anzahl Ritter', yn: 'Zeit in Tagen', xe: 'Ritter', ye: 'Tage', stueck: true, bed: 'Jeder Ritter isst jeden Tag gleich viel.', k: { F: [20, 24, 30, 40], G: [40, 48, 60, 72], M: [54, 60, 90, 126] },
    kurz: (x) => `${t(x)} Ritter`, geg: (x, y) => `Der Vorrat der Burg reicht für ${t(x)} Ritter ${ez(y, 'Tag', 'Tage')}.`, auf: (x) => `Berechne die Zeit für ${t(x)} Ritter.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Ritter für ${ez(y, 'Tag', 'Tage')}.` },
  schlauch: { xn: 'Anzahl Schläuche', yn: 'Zeit in min', xe: 'Schläuche', ye: 'min', stueck: true, bed: 'Aus jedem Schlauch fließt gleich viel Wasser.', k: { F: [20, 24, 30, 40], G: [40, 48, 60, 72], M: [45, 54, 90, 126] },
    kurz: (x) => ez(x, 'Schlauch', 'Schläuche'), geg: (x, y) => `${ez(x, 'Schlauch füllt', 'Schläuche füllen')} das Becken in ${ez(y, 'Minute', 'Minuten')}.`, auf: (x) => `Berechne die Zeit für ${ez(x, 'Schlauch', 'Schläuche')}.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Schläuche für ${ez(y, 'Minute', 'Minuten')}.` },
  fahrt: { xn: 'Geschwindigkeit in km/h', yn: 'Fahrzeit in h', xe: 'km/h', ye: 'h', bed: 'Die Strecke bleibt gleich.', k: { F: [120, 180, 240], G: [240, 360, 480], M: [180, 270, 300, 420] }, xs: [20, 30, 40, 50, 60, 80, 90, 100, 120],
    kurz: (x) => `${t(x)} km/h`, geg: (x, y) => `Mit ${t(x)} km/h dauert die Fahrt ${ez(y, 'Stunde', 'Stunden')}.`, auf: (x) => `Berechne die Fahrzeit mit ${t(x)} km/h.`, rueck: (y, v = 'Berechne') => `${v} die Geschwindigkeit für eine Fahrzeit von ${ez(y, 'Stunde', 'Stunden')}.` },
  geschenk: { xn: 'Anzahl Personen', yn: 'Beitrag je Person in €', xe: 'Personen', ye: '€', geld: true, stueck: true, bed: 'Alle teilen sich den festen Preis gleichmäßig.', k: { F: [24, 30, 40, 60], G: [48, 60, 72, 90], M: [42, 54, 66, 90] },
    kurz: (x) => ez(x, 'Person', 'Personen'), geg: (x, y) => `Bei ${ez(x, 'Person', 'Personen')} zahlt jede Person ${g(y)} € für das Geschenk.`, auf: (x) => `Berechne den Beitrag je Person bei ${ez(x, 'Person', 'Personen')}.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Personen für einen Beitrag von ${g(y)} € je Person.` },
  kanister: { xn: 'Inhalt eines Kanisters in l', yn: 'Anzahl Kanister', xe: 'l', ye: 'Kanister', yGanz: true, bed: 'Die Menge Wasser bleibt gleich.', k: { F: [20, 24, 30, 40], G: [40, 60, 80, 120], M: [60, 90, 120, 180] },
    kurz: (x) => `${t(x)} l`, geg: (x, y) => `Das Wasser füllt ${t(y)} Kanister mit je ${t(x)} l.`, auf: (x) => `Berechne die Anzahl der Kanister mit je ${t(x)} l.`, rueck: (y, v = 'Berechne') => `${v} den Inhalt eines Kanisters bei ${t(y)} Kanistern.` },
  beet: { xn: 'Länge in m', yn: 'Breite in m', xe: 'm', ye: 'm', bed: 'Der Flächeninhalt des Beets bleibt gleich.', k: { F: [12, 18, 20, 24], G: [24, 36, 48, 60], M: [18, 30, 42, 54] },
    kurz: (x) => `${t(x)} m`, geg: (x, y) => `Ein Beet mit der Länge ${t(x)} m ist ${t(y)} m breit.`, auf: (x) => `Berechne die Breite bei der Länge ${t(x)} m.`, rueck: (y, v = 'Berechne') => `${v} die Länge bei der Breite ${t(y)} m.` },
  zimmerleute: { xn: 'Anzahl Zimmerleute', yn: 'Zeit in Tagen', xe: 'Zimmerleute', ye: 'Tage', stueck: true, bed: 'Alle Zimmerleute arbeiten gleich schnell.', k: { F: [12, 18, 20, 24], G: [24, 30, 36, 48], M: [30, 42, 45, 54] },
    kurz: (x) => (x === 1000 ? '1 Zimmermann' : `${t(x)} Zimmerleute`), geg: (x, y) => `${t(x)} Zimmerleute bauen die Zugbrücke in ${ez(y, 'Tag', 'Tagen')}.`, auf: (x) => `Berechne die Zeit für ${t(x)} Zimmerleute.`, rueck: (y, v = 'Berechne') => `${v} die Anzahl der Zimmerleute für ${ez(y, 'Tag', 'Tage')}.` },
};
export const A_STUECK = ['bagger', 'maler', 'helfer', 'vorrat', 'schlauch'], A_ALLE = ['bagger', 'maler', 'helfer', 'vorrat', 'schlauch', 'fahrt', 'geschenk', 'kanister', 'beet'], A_ARBEIT = ['bagger', 'maler', 'helfer', 'schlauch'];
export const ka = (...namen) => { const name = wahl(namen.flat().length ? namen.flat() : A_ALLE); return { name, ...A7[name] }; };
// Wertepaare einer antiproportionalen Zuordnung: Produkt p, `anzahl` erste Werte, aufsteigend. halbe: Der zweite Wert darf auf ,5 enden (ab M).
// F: nur erste Werte bis 6 (bei Geschwindigkeiten die Liste xs). Der zweite Wert ist mindestens 2.
export function antiPaare(k, n, anzahl, { halbe = false, mitEins = false } = {}) {
  return suche(() => { const p = wahl(k.k[n === 'E' ? 'M' : n]), max = n === 'F' ? 6 : n === 'G' ? 10 : 12;
    const kandidaten = (k.xs ?? Array.from({ length: max - 1 }, (_, i) => i + 2)).filter((x) => { const y2 = (2 * p) / x; return Number.isInteger(y2) && y2 >= 4 && (y2 % 2 === 0 || (halbe && !k.yGanz)); });
    const xs = mische(kandidaten).slice(0, anzahl).sort((a, b) => a - b);
    return { p, paare: xs.map((x) => [E(x), (E(p) / x)]) };
  }, (r) => r.paare.length === anzahl && r.paare.every(([, y]) => Number.isInteger(y)) && (!halbe || anzahl < 2 || r.paare.some(([, y]) => y % 1000 !== 0) || k.yGanz) && (mitEins || true));
}
// Drei Zahlen für den umgekehrten Dreisatz: von x0 → y0 über 1 → p nach x1 → y1.
export function antiZahlen(k, n, opts = {}) { const { p, paare } = antiPaare(k, n, 2, opts), [[x0, y0], [x1, y1]] = mische(paare); return { p, x0, y0, x1, y1 }; }
export const fehlerAnti = (z) => [[(z.y0 * z.x1) / z.x0, 'anti-proportional-gerechnet'], [z.ym ?? E(z.p), 'dreisatz-zwischenwert'], [z.y0 - (z.x1 - z.x0), 'prop-addiert']];
// Umgekehrter Dreisatz über einen gemeinsamen Teiler (ab M): von x0 über xm nach x1. Zweite Werte dürfen auf ,5 enden.
export function antiTeiler(k, { halbe = true } = {}) {
  return suche(() => { const p = wahl([...k.k.G, ...k.k.M]), d = wahl(k.xs ? [10, 20, 30] : [2, 3, 4, 5]), [a, b] = mische([2, 3, 4, 5, 6, 7]).slice(0, 2), x0 = d * a, x1 = d * b;
    return { p, x0: E(x0), xm: E(d), x1: E(x1), y0: E(p) / x0, ym: E(p) / d, y1: E(p) / x1 };
  }, (z) => [z.y0, z.ym, z.y1].every((y) => Number.isInteger(y) && y >= 1000 && y % (halbe && !k.yGanz ? 500 : 1000) === 0) && z.x1 % z.x0 !== 0 && z.x0 % z.x1 !== 0 && (!k.xs || [z.x0, z.x1].every((x) => k.xs.includes(x / 1000))) && z.x0 <= 20000 * (k.xs ? 10 : 1) && z.x1 <= 20000 * (k.xs ? 10 : 1));
}
export const nachweisAnti = (k, z, extra) => DS('anti', [t(z.x0), f7(k)(z.y0)], t(z.x1), f7(k)(z.y1), extra);
// Dreisatztabelle mit Gegenrechnung. pfeile: 'fest' oder 'luecke'.
export function antiTabelle(k, z, text, pfeile, hilfen) {
  const f = f7(k), xm = z.xm ?? 1000, a1 = z.x0 / xm, a2 = z.x1 / xm;
  const pf = pfeile === 'fest' ? [[`: ${a1}`, `· ${a1}`], [`· ${a2}`, `: ${a2}`]] : [[PF(':', 'pl1', a1), PF('·', 'pr1', a1)], [PF('·', 'pl2', a2), PF(':', 'pr2', a2)]];
  return dreisatz(text, kopf7(k), [[k.kurz(z.x0), Y7(k, z.y0)], [k.kurz(xm), mitEinheit(LK('ym', z.y0 * a1, [[z.y0 / a1, 'anti-proportional-gerechnet']], f), k.ye)], [k.kurz(z.x1), mitEinheit(LK('y1', z.y1, fehlerAnti(z), f), k.ye)]], pf, hilfen, { nachweis: [TAB('anti')] });
}

// ---------- Schaubilder ----------
// Achsen für die Zuordnung y = j · x bis xmax (x in ganzen Einheiten, sx: Schritt der Achse nach rechts in Tausendsteln).
// Der Schritt nach oben ist der kleinste erlaubte, mit dem jeder Wert auf einer Gitterlinie liegt und das Bild höchstens `hoch` Kästchen hoch wird.
export function achsenFuer(k, j, xmax, { sx = 1000, hoch = 12, fest = 0, schritte = [1000, 2000, 5000, 10000, 20000, 50000, 100000, 500] } = {}) {
  const jeSchritt = (j * sx) / 1000, zellen = (s) => (j * xmax + fest) / s, moeglich = schritte.filter((s) => jeSchritt % s === 0 && fest % s === 0 && zellen(s) <= hoch);
  const sy = moeglich.filter((s) => zellen(s) <= 10 && zellen(s) >= 4).sort((p, q) => zellen(q) - zellen(p))[0] ?? moeglich.sort((p, q) => zellen(p) - zellen(q))[0];
  if (!sy) return null;
  const h = Math.ceil((j * xmax + fest) / sy) + 1, st = k.geld && sy % 1000 !== 0 ? 2 : undefined;
  return achsen([k.xn, sx], [k.yn, sy, h > 10 ? 2 : undefined, st], Math.round((xmax * 1000) / sx) + 1, h);
}
// Schaubild der proportionalen Zuordnung: Punkte bei Stückzahlen, sonst eine Gerade ab dem Nullpunkt.
export const propBild = (k, a, j, xmax) => sbild(a, k.stueck ? { punkte: Array.from({ length: xmax }, (_, i) => [E(i + 1), (i + 1) * j]) } : { zuege: [{ punkte: [[0, 0], [E(xmax), xmax * j]] }] });
// Nicht proportional: Gerade mit festem Betrag, Linie mit Knick.
export const festBild = (k, a, j, xmax, fest) => sbild(a, k.stueck ? { punkte: Array.from({ length: xmax }, (_, i) => [E(i + 1), (i + 1) * j + fest]) } : { zuege: [{ punkte: [[0, fest], [E(xmax), xmax * j + fest]] }] });
export const knickBild = (a, j, xmax) => sbild(a, { zuege: [{ punkte: [[0, 0], [E(xmax / 2), xmax * j], [E(xmax), xmax * j + (xmax / 2) * (j / 2)]] }] });
export { teiler };
