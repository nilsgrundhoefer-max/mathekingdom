// Gemeinsame Bausteine für Klasse 8, Kapitel 5 „Prozente und Zinsen“ (ADR 0072).
// Grilling mit Nils (2026-12-02): F rechnet immer mit Prozentband, Dreisatztabelle oder Tabelle, mit bequemen Sätzen und glatten Beträgen.
// G rechnet mit ganzen Prozentsätzen über den Dreisatz oder in zwei Schritten. M rechnet mit dem Faktor und der Zinsformel, mit Dezimalzahlen
// und mit dem Taschenrechner. E rechnet rückwärts, mehrstufig, sucht Fehler und begründet. Geld wird auf Cent gerundet, der Auftrag nennt die Stelle.
// Bankjahr: 1 Jahr hat 360 Tage, 1 Monat hat 30 Tage. Gerechnet wird mit ganzen Zahlen: Jede Größe steht in Tausendsteln (1,50 € ist 1500).
// Nachgerechnet wird jede Aufgabe von tools/pruefe-zinsen8.mjs.

import { sechs, wahl, suche, E, t, g, KP, weg, wVon, fk } from './7-7-prozent.mjs';

export * from './7-7-prozent.mjs';
export { wbild } from './7-6-zuordnungen.mjs';
export { tabelle, L } from '../werkzeug.mjs';

export const TR = 'Du darfst den Taschenrechner nutzen.';
const OPERATOR = /^(Berechne|Bestimme|Ergänze|Entscheide|Beurteile|Gib|Kreuze|Beschreibe|Begründe|Prüfe|Vergleiche|Ordne|Wähle|Im Heft:|Rechne|Zähle|Trage)/;
// Ab M darf das Kind den Taschenrechner nutzen. Der Satz steht vor dem Auftrag.
export function mitRechner(a) {
  if (!a) return a;
  const zeilen = a.text.split('\n'), i = zeilen.findIndex((x) => OPERATOR.test(x));
  zeilen.splice(i < 0 ? zeilen.length : i, 0, TR);
  return { ...a, text: zeilen.join('\n') };
}
export const sechs8 = (lernziel, n, plaetze) => sechs(lernziel, n, n === 'M' || n === 'E' ? plaetze.map((e) => () => mitRechner(e())) : plaetze);
export const HEFT8 = 'Im Heft: Schreibe deinen Rechenweg auf.';

// ---------- Fehlvorstellungen ----------
export const PW = 'prozentsatz-als-prozentwert', GW = 'grundwert-prozentwert-vertauscht', AG = 'alter-grundwert', FV = 'sach-frage-verfehlt', SV = 'sach-schritt-vergessen', FR = 'sach-falsche-rechnung',
  PD = 'prozent-dezimal-stelle', PP = 'prozentpunkte-prozent', RA = 'runden-abschneiden', FO = 'zins-faktor-ohne-eins', ZE = 'zins-statt-endkapital', ZV = 'zins-zeit-vergessen', ZM = 'zins-monate-ohne-zwoelf',
  ZT = 'zins-tage-365', ZL = 'zins-zinseszins-linear';

// ---------- Kontexte der Prozentrechnung (neu gegenüber Klasse 7) ----------
Object.assign(KP, {
  wahl8: { e: 'Stimmen', kopf: 'Stimmen', stueck: true, ganzes: (G) => `Bei der Wahl zum Schülerrat gibt es ${G} Stimmen.`, anteil: (p, kn) => `${p} % der Stimmen sind für ${kn}.`, teil: (W, kn) => `${W} Stimmen sind für ${kn}.`,
    allein: (p, kn) => `${p} % der Stimmen bei der Wahl zum Schülerrat sind für ${kn}.`, fW: (kn) => `Berechne, wie viele Stimmen ${kn} bekommt.`, fP: (kn) => `Berechne, wie viel Prozent der Stimmen ${kn} bekommt.`, fG: () => 'Berechne, wie viele Stimmen es gibt.',
    G: { F: [80, 120, 200, 400], G: [150, 250, 300, 500], M: [240, 360, 450, 650] } },
  konzert8: { e: 'Karten', kopf: 'Karten', stueck: true, ganzes: (G) => `Für ein Konzert gibt es ${G} Karten.`, anteil: (p) => `${p} % der Karten sind schon verkauft.`, teil: (W) => `${W} Karten sind schon verkauft.`,
    allein: (p) => `${p} % der Karten für ein Konzert sind schon verkauft.`, fW: () => 'Berechne, wie viele Karten verkauft sind.', fP: () => 'Berechne, wie viel Prozent der Karten verkauft sind.', fG: () => 'Berechne, wie viele Karten es gibt.',
    G: { F: [200, 400, 600, 800], G: [300, 500, 700, 900], M: [250, 350, 450, 750] } },
  schule8: { e: 'Jugendliche', kopf: 'Jugendliche', stueck: true, ganzes: (G) => `An einer Schule sind ${G} Jugendliche.`, anteil: (p) => `${p} % der Jugendlichen kommen mit dem Rad.`, teil: (W) => `${W} Jugendliche kommen mit dem Rad.`,
    allein: (p) => `${p} % der Jugendlichen einer Schule kommen mit dem Rad.`, fW: () => 'Berechne, wie viele Jugendliche mit dem Rad kommen.', fP: () => 'Berechne, wie viel Prozent der Jugendlichen mit dem Rad kommen.', fG: () => 'Berechne, wie viele Jugendliche an der Schule sind.',
    G: { F: [200, 400, 600], G: [300, 500, 700], M: [450, 650, 850] } },
  lohn8: { e: '€', kopf: 'Lohn', geld: true, ganzes: (G, kn) => `${kn} verdient beim Ferienjob ${G} €.`, anteil: (p, kn) => `${kn} spart ${p} % davon.`, teil: (W, kn) => `${kn} spart ${W} € davon.`,
    allein: (p, kn) => `${kn} spart ${p} % vom Lohn aus dem Ferienjob.`, fW: () => 'Berechne, wie viel Euro das sind.', fP: () => 'Berechne, wie viel Prozent vom Lohn das sind.', fG: (kn) => `Berechne, wie viel Euro ${kn} verdient.`,
    G: { F: [200, 400, 600], G: [300, 350, 450, 500], M: [320, 480, 560, 640] } },
  speicher8: { e: 'GB', kopf: 'Speicher', ganzes: (G) => `Ein Handy hat ${G} GB Speicher.`, anteil: (p) => `${p} % davon sind belegt.`, teil: (W) => `${W} GB davon sind belegt.`,
    allein: (p) => `${p} % vom Speicher von einem Handy sind belegt.`, fW: () => 'Berechne, wie viele Gigabyte belegt sind.', fP: () => 'Berechne, wie viel Prozent vom Speicher belegt sind.', fG: () => 'Berechne, wie viele Gigabyte Speicher das Handy hat.',
    G: { F: [40, 80, 120, 200], G: [60, 120, 250, 500], M: [64, 128, 256, 512] } },
  muell8: { e: 'kg', kopf: 'Müll', ganzes: (G) => `Eine Schule sammelt ${G} kg Müll.`, anteil: (p) => `${p} % davon sind Papier.`, teil: (W) => `${W} kg davon sind Papier.`,
    allein: (p) => `${p} % vom Müll einer Schule sind Papier.`, fW: () => 'Berechne, wie viele Kilogramm Papier das sind.', fP: () => 'Berechne, wie viel Prozent vom Müll Papier sind.', fG: () => 'Berechne, wie viele Kilogramm Müll die Schule sammelt.',
    G: { F: [200, 400, 600, 800], G: [300, 500, 700, 900], M: [250, 350, 450, 650] } },
  miete8: { e: '€', kopf: 'Geld', geld: true, ganzes: (G) => `Eine Familie hat im Monat ${G} €.`, anteil: (p) => `${p} % davon kostet die Miete.`, teil: (W) => `${W} € davon kostet die Miete.`,
    allein: (p) => `${p} % vom Geld einer Familie kostet die Miete.`, fW: () => 'Berechne, wie viel Euro die Miete kostet.', fP: () => 'Berechne, wie viel Prozent vom Geld die Miete kostet.', fG: () => 'Berechne, wie viel Euro die Familie im Monat hat.',
    G: { F: [2000, 2400, 3000, 3200], G: [2500, 2800, 3500], M: [2450, 2850, 3150, 3650] } },
});
export const K8_STUECK = ['wahl8', 'konzert8', 'schule8'], K8_MASS = ['lohn8', 'speicher8', 'muell8', 'miete8'], K8_ALLE = [...K8_STUECK, ...K8_MASS];

// ---------- Geld und Zinsen ----------
export const KGELD = { name: 'geld8', e: '€', kopf: 'Geld', geld: true };
export const KPREIS = { name: 'preis8', e: '€', kopf: 'Preis', geld: true };
export const eu = (v) => `${g(v)} €`;
// Auf Cent gerundeter Wert (Tausendstel) des Bruchs zaehler⁄nenner (beide in Tausendsteln gerechnet).
export const aufCent = (zaehler, nenner) => Math.floor((2 * zaehler + 10 * nenner) / (20 * nenner)) * 10;
// Zinsen für das Kapital K (Tausendstel) zum Zinssatz p für den Bruchteil a⁄b eines Jahres: { genau (auf Cent?), Z (Tausendstel, auf Cent gerundet), ab (abgeschnitten) }.
export function zinsen(K, p, a = 1, b = 1) {
  const zaehler = K * Math.round(p * 100) * a, nenner = 10000 * b;
  return { genau: zaehler % (nenner * 10) === 0, Z: aufCent(zaehler, nenner), ab: Math.floor(zaehler / (nenner * 10)) * 10 };
}
// Kapital nach den Zinssätzen ps (ein Jahr je Satz), auf Cent gerundet. Gerechnet wird mit BigInt.
export function endkapital(K, ps) {
  let z = BigInt(K), n = 1n;
  for (const p of ps) { z *= 100000n + BigInt(Math.round(p * 1000)); n *= 100000n; }
  return { K: Number((2n * z + 10n * n) / (20n * n)) * 10, genau: z % (n * 10n) === 0n };
}
export const jahre = (n) => (n === 1 ? '1 Jahr' : `${n} Jahren`);
// Zahlen für eine Veränderung um p %: A alt, d Änderung, B neu, q der neue Prozentsatz, m der Zwischenschritt im Dreisatz.
export function aenderung(n, auf, { ps, As, stueck = false, geld = true } = {}) {
  const ok = (v) => Number.isInteger(v) && v > 0 && (stueck || n === 'G' ? v % 1000 === 0 : n === 'F' ? v % 1000 === 0 || (geld && v % 500 === 0) : v % 10 === 0);
  return suche(() => { const A = E(wahl(As)), p = wahl(ps), d = wVon(A, p), q = auf ? 100 + p : 100 - p, m = weg(q); return { A, p, d, B: auf ? A + d : A - d, q, m, Bm: wVon(A, m) }; }, (x) => ok(x.d) && ok(x.B) && x.d !== x.B);
}
// Dieselben Zahlen in der Form der Prozentrechnung (G, p, W) für Dreisatztabelle und Prozentband.
export const alsProzent = (x) => ({ G: x.A, p: x.q, m: x.m, W: x.B, Wm: x.Bm });
export const zeig = (k, v) => (k.stueck ? fk(k)(v) : `${fk(k)(v)} ${k.e}`);
