// Gemeinsame Bausteine für Klasse 8, Kapitel 7 „Daten“ (ADR 0077).
// Fragerunde mit Nils (2026-12-02, alle wie empfohlen): Es heißt „Diagramm“ (nicht „Schaubild“) und „Kenngröße“ (nicht „Kennwert“).
// Neu sind Modalwert (ab G), Klassen (ab M), Liniendiagramm, Quartile, Quartilsabstand (ab M) und Boxplot.
// Quartile: Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte. Kein Taschenrechner; der Mittelwert geht auf F und G auf,
// ab M wird auf eine Stelle gerundet. Datenmengen: F bis 9, G bis 15, M bis 20, E bis 30 Werte.
// Nils (2026-12-02): Auch auf M und E dürfen Bilder stehen, wo sie zur Aufgabe passen.
// Gerechnet wird wie in Klasse 6 mit ganzen Zahlen in Zehnteln (3,2 m ist 32).

import { zz, wahl, mische, Z, opt, auswahl, kind, zweiKinder, sechs, H, FREI, dz, lo, fl, zahl, luecken, tabelle, LU, datensatz, daten, kreis, streifen, saeulen,
  KENN, ZAEHL, ANTEIL, ANZAHL, LESEN, URTEIL, WERT, summe, sortiert, zentral, mittel, umfrage, NAMEN, KNAPPEN, wt, wv, tab, ME } from './6-8-daten.mjs';
import { ordnen, reihum } from '../werkzeug.mjs';
import { haelften, unteresQuartil, oberesQuartil, modalwert, fuenfWerte } from '../../src/schueler/daten.js';

export { zz, wahl, mische, Z, opt, auswahl, kind, zweiKinder, sechs, H, FREI, dz, lo, fl, zahl, luecken, tabelle, LU, datensatz, daten, kreis, streifen, saeulen,
  KENN, ZAEHL, ANTEIL, ANZAHL, LESEN, URTEIL, WERT, summe, sortiert, zentral, mittel, umfrage, NAMEN, KNAPPEN, wt, wv, tab, ME, ordnen, reihum,
  haelften, unteresQuartil, oberesQuartil, modalwert, fuenfWerte };
const mit = (extra) => Object.fromEntries(Object.entries(extra ?? {}).filter(([, x]) => x != null));

// ---------- Kontexte ----------
// werte in Zehnteln (stellen 1) oder ganz (stellen 0). schritt: Die Werte sind Vielfache davon (in der Einheit der Werte).
export const MESS8 = {
  groesse: { kopf: ['Name', 'Größe in cm'], was: 'Größe', einheit: 'cm', stellen: 0, von: 150, bis: 186, wer: 'Jugendliche', satz: 'Jugendliche messen ihre Körpergröße.' },
  handy: { kopf: ['Name', 'Zeit in min'], was: 'Zeit', einheit: 'min', stellen: 0, von: 20, bis: 95, wer: 'Jugendliche', satz: 'Jugendliche notieren, wie lange sie an einem Tag am Handy waren.' },
  weitsprung: { kopf: ['Name', 'Weite in m'], was: 'Weite', einheit: 'm', stellen: 1, von: 28, bis: 52, wer: 'Jugendliche', satz: 'Beim Sportfest springen Jugendliche weit.' },
  lauf: { kopf: ['Name', 'Zeit in s'], was: 'Zeit', einheit: 's', stellen: 1, von: 125, bis: 178, wer: 'Jugendliche', satz: 'Jugendliche laufen 100 m.' },
  temperatur: { kopf: ['Tag', 'Temperatur in °C'], was: 'Temperatur', einheit: '°C', stellen: 0, von: 4, bis: 28, wer: 'Tage', satz: 'Eine Wetterstation misst jeden Mittag die Temperatur.', namen: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'] },
  taschengeld: { kopf: ['Name', 'Taschengeld in €'], was: 'Taschengeld', einheit: '€', stellen: 0, von: 10, bis: 45, wer: 'Jugendliche', satz: 'Jugendliche nennen ihr Taschengeld im Monat.' },
  bogen: { kopf: ['Knappe', 'Punkte'], was: 'Punktzahl', einheit: 'Punkte', stellen: 0, von: 12, bis: 48, wer: 'Knappen', satz: 'Knappen schießen beim Turnier mit dem Bogen.' },
  ernte: { kopf: ['Feld', 'Ernte in kg'], was: 'Ernte', einheit: 'kg', stellen: 0, von: 24, bis: 78, wer: 'Felder', satz: 'Die Bauern der Burg wiegen die Ernte von jedem Feld.', namen: Array.from({ length: 12 }, (_, i) => `Feld ${i + 1}`) },
  lanze: { kopf: ['Ritter', 'Treffer'], was: 'Trefferzahl', einheit: 'Treffer', stellen: 0, von: 2, bis: 19, wer: 'Ritter', satz: 'Ritter zählen ihre Treffer beim Lanzenstechen.' },
};
export const GANZ8 = ['groesse', 'handy', 'temperatur', 'taschengeld', 'bogen', 'ernte', 'lanze'], ZEHNTEL8 = ['weitsprung', 'lauf'];
export const messung8 = (...namen) => { const k = wahl(namen.length ? namen : Object.keys(MESS8)); return { name: k, ...MESS8[k] }; };
export const RITTER = ['Roland', 'Gawan', 'Iwein', 'Erec', 'Parzival', 'Tristan', 'Lanzelot', 'Hartmut', 'Wolfram', 'Walther', 'Siegfried', 'Giselher'];
export const namen8 = (m, n) => (m.namen ? (m.namen.length >= n ? m.namen.slice(0, n) : Array.from({ length: n }, (_, i) => `${m.kopf[0]} ${i + 1}`)) : mische(m.wer === 'Knappen' ? [...KNAPPEN, 'Eckhart', 'Bertram', 'Lothar', 'Anselm'] : m.wer === 'Ritter' ? RITTER : NAMEN).slice(0, n));
// n Werte im Bereich der Messung. verschieden: alle verschieden. passt: zusätzliche Bedingung an die Liste.
export function werte8(m, n, { verschieden = true, summeTeilbar = false, passt = null, von = m.von, bis = m.bis } = {}) {
  for (let i = 0; i < 4000; i++) {
    const l = Array.from({ length: n }, () => zz(von, bis));
    if (verschieden && new Set(l).size !== n) continue;
    if (summeTeilbar && summe(l) % n !== 0) continue;
    if (passt && !passt(l)) continue;
    return l;
  }
  throw new Error(`Keine passenden Werte für ${m.name} (${n})`);
}
export const TW = (m, l) => l.map((v) => wt(m, v));
// Wert einer Messung als Zahl der Aufgabe (Zehntel werden zur Kommazahl).
export const LW = (m, v) => wv(m, v);
export const st = (m) => (m.stellen ? 2 : 0);
// Unbenannte Werte als Kärtchen (Urliste), mit Einheit im Text.
export const karten = (m, l) => TW(m, l);

// ---------- Bilder ----------
// Liniendiagramm: punkte (Namen an der Achse), reihen [[name, werte]].
export const linie = (titel, einheit, max, schritt, punkte, reihen, extra = {}) => mit({ art: 'liniendiagramm', titel, einheit, max, schritt, punkte, reihen: reihen.map(([name, w]) => mit({ name, werte: w })), ...extra });
// Boxplot: skala [von, bis, schritt, fein], plots [[name, [min, uq, z, oq, max]]].
export const box = (einheit, [von, bis, schritt, fein = schritt], plots) => ({ art: 'boxplot', einheit, skala: { von, bis, schritt, fein }, plots: plots.map(([name, w]) => mit({ name, werte: w })) });
export const rang = (werteTexte, extra = {}) => ({ art: 'rangliste', werte: werteTexte.map(String), plaetze: true, ...extra });
export const paar = (a, b, namen = ['Diagramm A', 'Diagramm B']) => ({ art: 'bildpaar', bilder: [{ name: namen[0], bild: a }, { name: namen[1], bild: b }] });
export const symbol = (titel, einheit, teile) => ({ art: 'symbolbild', titel, einheit, teile: teile.map(([name, wert, faktor]) => ({ name, wert, faktor })) });
// Eine Skala, die zu fünf Werten passt: ganze Schritte, etwas Luft an beiden Enden.
export function skalaFuer(min, max, fein = 1) {
  const spann = max - min, schritt = fein < 1 ? (spann > 6 ? 1 : 0.5) : spann > 60 ? 10 : spann > 24 ? 5 : spann > 12 ? 2 : 1;
  const von = Math.floor((min - fein) / schritt) * schritt, bis = Math.ceil((max + fein) / schritt) * schritt;
  return [Math.max(0, von), bis, schritt, fein];
}

// ---------- Formate ----------
// Boxplot zeichnen: skala wie oben, loesung fünf Werte, fehler [[[fünf Werte], fv]].
export const boxplotAufgabe = (text, einheit, [von, bis, schritt, fein = schritt], loesung, fehler, hilfen, extra) => ({ format: 'boxplot', text, einheit, skala: { von, bis, schritt, fein }, loesung,
  typischeFehler: (fehler ?? []).filter(([w, f], i, l) => f && w.length === 5 && w.every((x) => x != null && x >= von && x <= bis && Math.abs(x / fein - Math.round(x / fein)) < 1e-9) && w.some((x, k) => x !== loesung[k]) && l.findIndex(([y]) => y.join() === w.join()) === i).map(([werte, fehlvorstellung]) => ({ werte, fehlvorstellung })), hilfen, ...mit(extra) });

// ---------- Nachweise (tools/pruefe-daten.mjs rechnet sie unabhängig nach) ----------
// Häufigkeitstabelle Wert | Anzahl: Kenngröße aus der ausgeschriebenen Liste. paare [[wert, anzahl]].
export const HAEUFIG = (was, paare, wert, extra = {}) => ({ art: 'haeufigkeit', was, paare: paare.map(([w, n]) => [String(w), n]), wert: String(wert), ...extra });
// Klassen: Von den Werten liegen `anzahl` zwischen von und bis (beide eingeschlossen).
export const KLASSE = (werteTexte, von, bis, anzahl, extra = {}) => ({ art: 'klasse', werte: werteTexte.map(String), von: String(von), bis: String(bis), anzahl, ...extra });
// Boxplot zeichnen: Die fünf Kenngrößen der Werte sind die Lösung. Mit gegeben: Die fünf Werte stehen schon in der Aufgabe.
export const FUENF = (werteTexte, extra = {}) => ({ art: 'fuenf', werte: werteTexte.map(String), ...extra });
// Boxplot lesen: teil ist minimum, unteresQuartil, zentralwert, oberesQuartil, maximum, spannweite oder quartilsabstand; plot der Name (oder 0).
export const BOX = (teil, wert, extra = {}) => ({ art: 'boxlesen', teil, wert: String(wert), ...extra });
// Liniendiagramm lesen: Der Punkt `punkt` der Reihe `reihe` (Nummer) hat den Wert. bild: Name im Bildpaar.
export const LINIE = (punkt, wert, extra = {}) => ({ art: 'linie', punkt, wert: String(wert), ...extra });
// Säule lesen. bild: Name im Bildpaar.
export const SAEULE = (name, wert, extra = {}) => ({ art: 'saeule', name, wert: String(wert), ...extra });
// Ordnen: Die Lösung ist die Rangliste der Karten (aufsteigend).
export const ORDNUNG = { art: 'ordnung' };
// Liniendiagramm: Der Abschnitt von `von` bis `bis` steigt, faellt oder bleibt gleich.
export const VERLAUF = (von, bis, wie, extra = {}) => ({ art: 'verlauf', von, bis, wie, ...extra });
// Größter Anstieg (mit fall: größter Rückgang) von einem Punkt zum nächsten. Ohne werte: aus dem Liniendiagramm.
export const ANSTIEG = (wert, extra = {}) => ({ art: 'anstieg', wert: String(wert), ...extra });
// Zwei Linien: Die erste liegt an `anzahl` Punkten höher als die zweite.
export const HOEHER = (anzahl, extra = {}) => ({ art: 'hoeher', anzahl, ...extra });
// Die Achse des Diagramms beginnt bei `ab`.
export const ACHSE = (ab, extra = {}) => ({ art: 'achse', ab, ...extra });
// Lückentext: Die Lücken sind die Rangliste der Werte.
export const RANG = (werteTexte) => ({ art: 'rang', werte: werteTexte.map(String) });

// ---------- Diagramme ----------
export const TAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], MONATE = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug'];
// Verläufe: Die Werte liegen auf den Linien der Achse (fein), mit grob nur auf den beschrifteten Linien (schritt).
export const VERLAEUFE = {
  temperatur: { titel: 'Temperatur am Mittag', satz: 'Eine Wetterstation misst jeden Mittag die Temperatur.', einheit: '°C', punkte: TAGE, max: 30, schritt: 5, fein: 1, von: 6, bis: 28, orte: ['Burgstadt', 'Seedorf'] },
  besucher: { titel: 'Besucher beim Burgfest', satz: 'Die Burgwache zählt jeden Tag die Besucher beim Burgfest.', einheit: 'Besucher', punkte: TAGE, max: 1000, schritt: 100, fein: 50, von: 150, bis: 950, orte: ['Burg Falkenstein', 'Burg Rabeneck'] },
  sparen: { titel: 'Ersparnisse am Monatsende', satz: 'Am Monatsende werden die Ersparnisse notiert.', einheit: '€', punkte: MONATE, max: 100, schritt: 10, fein: 5, von: 15, bis: 95, orte: ['Mara', 'Jonas'] },
  brunnen: { titel: 'Wasserstand im Brunnen', satz: 'Der Brunnenmeister misst jeden Monat den Wasserstand im Brunnen.', einheit: 'cm', punkte: MONATE, max: 200, schritt: 20, fein: 10, von: 40, bis: 190, orte: ['Burgbrunnen', 'Dorfbrunnen'] },
  handy: { titel: 'Handyzeit am Tag', satz: 'Eine App misst jeden Tag die Handyzeit.', einheit: 'min', punkte: TAGE, max: 200, schritt: 20, fein: 10, von: 30, bis: 190, orte: ['Finn', 'Lina'] },
};
export const verlauf8 = (...namen) => { const k = wahl(namen.length ? namen : Object.keys(VERLAEUFE)); return { name: k, ...VERLAEUFE[k] }; };
export function verlaufWerte(v, n, { grob = false, passt = null } = {}) {
  const s = grob ? v.schritt : v.fein;
  for (let i = 0; i < 8000; i++) {
    const l = Array.from({ length: n }, () => zz(Math.ceil(v.von / s), Math.floor(v.bis / s)) * s);
    if (l.some((x, k) => k && x === l[k - 1])) continue;
    if (l.filter((x) => x === Math.max(...l)).length !== 1 || l.filter((x) => x === Math.min(...l)).length !== 1) continue;
    if (passt && !passt(l)) continue;
    return l;
  }
  throw new Error(`Kein Verlauf für ${v.name}`);
}
// Bild zum Verlauf: reihen [[name, werte]] (bei einer Linie name null).
export const lin = (v, reihen, { grob = false, ...extra } = {}) => linie(v.titel, v.einheit, v.max, v.schritt, v.punkte.slice(0, reihen[0][1].length), reihen, { ...(grob ? {} : { fein: v.fein }), ...extra });
// Säulendiagramme: Umfragen und Zählungen.
export const SAEULEN8 = {
  sport: { titel: 'Lieblingssport', einheit: 'Jugendliche', satz: 'Jugendliche nennen ihren Lieblingssport.', namen: ['Fußball', 'Schwimmen', 'Tanzen', 'Handball', 'Turnen'], gruppen: ['Nordschule', 'Südschule'] },
  ernte: { titel: 'Ernte in Säcken', einheit: 'Säcke', satz: 'Die Bauern der Burg zählen ihre Säcke.', namen: ['Weizen', 'Roggen', 'Hafer', 'Gerste', 'Rüben'], gruppen: ['Nordhof', 'Südhof'] },
  kiosk: { titel: 'Verkauf am Schulkiosk', einheit: 'Stück', satz: 'Der Schulkiosk zählt seinen Verkauf.', namen: ['Brezeln', 'Äpfel', 'Brötchen', 'Müsli', 'Säfte'], gruppen: ['Montag', 'Freitag'] },
  turnier: { titel: 'Punkte beim Turnier', einheit: 'Punkte', satz: 'Knappen sammeln Punkte beim Turnier.', namen: ['Konrad', 'Hagen', 'Gunther', 'Ortwin', 'Volker'], gruppen: ['Samstag', 'Sonntag'] },
};
export const umf8 = (...namen) => { const k = wahl(namen.length ? namen : Object.keys(SAEULEN8)); return { name: k, ...SAEULEN8[k] }; };
// Achsen [max, schritt, fein]: Die Werte sind Vielfache von fein.
export const ACHSEN = { klein: [20, 5, 1], zehner: [50, 10, 10], fuenfer: [50, 10, 5], zweier: [40, 10, 2], gross: [100, 20, 10], hundert: [100, 10, 5] };
// k verschiedene Werte auf den Linien der Achse (ab `von`, sonst ab dem zweiten Strich).
export function achsWerte(k, [max, , fein], { von = 2 * fein, bis = max, passt = null } = {}) {
  for (let i = 0; i < 6000; i++) {
    const l = Array.from({ length: k }, () => zz(Math.ceil(von / fein), Math.floor(bis / fein)) * fein);
    if (new Set(l).size !== k) continue;
    if (passt && !passt(l)) continue;
    return l;
  }
  throw new Error('Keine Säulenwerte');
}
export const sae = (u, namen, werte, [max, schritt, fein], { titel = u.titel, ...extra } = {}) => saeulen(titel, u.einheit, max, schritt, namen.map((n, i) => [n, werte[i]]), mit({ fein: fein === schritt ? null : fein, ...extra }));
// Die Achse des Liniendiagramms hat ungleiche Schritte.
export const TEILUNG = (extra = {}) => ({ art: 'teilung', ...extra });
