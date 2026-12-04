// Klasse 10, Kapitel 7 (ADR 0092): drei Aufgabenarten aus Teil A1 der Abschlussprüfung, für die es in den Kapiteln 1 bis 6 keinen Erzeuger gibt:
// volumengleiche Körper (Quader und Pyramide), Umfüllen (Pyramide in ein Prisma) und der Anteil vom Anteil im Kopf.
// Nachweis { art: 'fit', term, fest? }: tools/pruefe-fit10.mjs rechnet den Term aus; jede Zahl des Terms steht im Auftrag,
// außer den festen Zahlen der Formel (`fest`, zum Beispiel die 3 beim Volumen der Pyramide).
import { zz, wahl, Z, zahl, h2 } from '../werkzeug.mjs';

const OHNE = { taschenrechner: false };
const fehler = (richtig, ...paare) => { const g = new Set([richtig]); return paare.filter(([w]) => Number.isInteger(w) && w > 0 && !g.has(w) && g.add(w)).map(([w, fv]) => ({ wert: w, fehlvorstellung: fv })); };

// Prüfung A1: Ein Quader und eine quadratische Pyramide sind volumengleich, gesucht ist die Höhe der Pyramide.
export const volumengleich = () => {
  const g = wahl([3, 4, 5, 6, 10]), a = g * wahl([1, 2]), b = g, c = zz(2, 6), h = (3 * a * b * c) / (g * g);
  if (!Number.isInteger(h) || (a === g && c === 3)) return null;
  return zahl(Z(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch.`, `Eine quadratische Pyramide mit der Grundkante ${g} cm hat das gleiche Volumen.`, 'Berechne die Körperhöhe der Pyramide.'), h,
    fehler(h, [(a * b * c) / (g * g), 'pyr-drittel-vergessen'], [a * b * c, 'sach-schritt-vergessen'], [c, 'prisma-pyramide']),
    h2('Berechne zuerst das Volumen des Quaders. Für die Pyramide gilt: V = G · h_K : 3.', 'Stelle die Formel der Pyramide nach h_K um: h_K = 3 · V : G.'),
    { einheit: 'cm', nachweis: [{ art: 'fit', term: `3 · ${a} · ${b} · ${c} : (${g} · ${g})`, fest: [3] }], ...OHNE });
};
// Prüfung A1: Wasser aus einer vollen Pyramide wird in ein quadratisches Prisma gegossen, gesucht ist die Füllhöhe.
export const umfuellen = () => {
  const g = wahl([2, 3, 4, 5]), a = g * wahl([2, 3]), hp = wahl([3, 6, 9, 12]), h = (a * a * hp) / 3 / (g * g);
  if (!Number.isInteger(h) || h > 40) return null;
  return zahl(Z(`Eine hohle quadratische Pyramide hat die Grundkante ${a} cm und die Körperhöhe ${hp} cm.`, `Sie ist ganz mit Wasser gefüllt. Das Wasser wird in ein quadratisches Prisma mit der Grundkante ${g} cm gegossen.`, 'Berechne, wie hoch das Wasser im Prisma steht.'), h,
    fehler(h, [(a * a * hp) / (g * g), 'pyr-drittel-vergessen'], [(a * a * hp) / 3, 'sach-schritt-vergessen'], [hp, 'prisma-pyramide']),
    h2('Berechne zuerst das Volumen der Pyramide: V = G · h_K : 3. Im Prisma gilt: V = G · Höhe.', 'Teile das Volumen des Wassers durch die Grundfläche des Prismas.'),
    { einheit: 'cm', nachweis: [{ art: 'fit', term: `${a} · ${a} · ${hp} : 3 : (${g} · ${g})`, fest: [3] }], ...OHNE });
};
// Prüfung A1: Anteil vom Anteil im Kopf.
const KONTEXTE = [
  ['An einer Schule lernen {G} Jugendliche.', '{p} % von ihnen kommen mit dem Fahrrad.', '{q} % dieser Jugendlichen fahren ein E-Bike.', 'Berechne, wie viele Jugendliche mit dem E-Bike kommen.'],
  ['Ein Sportverein hat {G} Mitglieder.', '{p} % der Mitglieder sind Jugendliche.', '{q} % dieser Jugendlichen spielen Handball.', 'Berechne, wie viele Jugendliche Handball spielen.'],
  ['Zu einem Konzert kommen {G} Gäste.', '{p} % der Gäste haben eine Karte für einen Stehplatz.', '{q} % dieser Gäste haben ihre Karte im Internet gekauft.', 'Berechne, wie viele Gäste einen Stehplatz im Internet gekauft haben.'],
  ['Bei einer Umfrage werden {G} Personen befragt.', '{p} % der Personen lesen jeden Tag Nachrichten.', '{q} % davon lesen die Nachrichten auf Papier.', 'Berechne, wie viele Personen jeden Tag Nachrichten auf Papier lesen.'],
];
export const anteilVomAnteil = () => {
  const G = wahl([200, 400, 500, 600, 800]), p = wahl([20, 30, 40, 60]), q = wahl([10, 15, 20, 25, 30]), teil = (G * p) / 100, w = (teil * q) / 100;
  if (!Number.isInteger(w) || p === q) return null;
  const s = wahl(KONTEXTE).map((t) => t.replace('{G}', G).replace('{p}', p).replace('{q}', q));
  return zahl(Z(s.slice(0, 3).join(' '), s[3]), w,
    fehler(w, [teil, 'sach-schritt-vergessen'], [(G * q) / 100, 'anteil-nicht-beachtet'], [(G * (p + q)) / 100, 'anteil-nicht-beachtet']),
    h2('Rechne in zwei Schritten: erst den ersten Anteil, davon dann den zweiten Anteil.', 'Berechne zuerst 10 % der ersten Zahl. Der zweite Prozentsatz gilt nur für das Zwischenergebnis.'),
    { nachweis: [{ art: 'fit', term: `${G} · ${p} : 100 · ${q} : 100`, fest: [100] }], ...OHNE });
};
