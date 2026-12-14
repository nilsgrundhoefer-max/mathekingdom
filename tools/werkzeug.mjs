// Gemeinsames Werkzeug aller Aufgaben-Erzeuger: Zufall mit fester Saat, Bausteine je Aufgabenformat, Bilder, Sammeln der Gruppen.
// Regeln der Niveaustufen: docs/adr/0015-niveaustufen-nach-abschluss.md

import { liesTerm, gleichwertig } from '../src/schueler/term.js';

export const NIVEAUS = ['F', 'G', 'M', 'E'];
export const PRO_GRUPPE = 6;
// Anforderungsbereiche der sechs Aufgaben je Niveaustufe (ADR 0015).
export const AFB_FOLGE = { F: [1, 1, 1, 1, 2, 1], G: [1, 1, 2, 1, 2, 3], M: [1, 2, 2, 1, 2, 3], E: [1, 2, 2, 3, 2, 3] };
// Auf F und G höchstens drei Antworten zur Auswahl.
export const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };

// ---------- Zufall ----------
let saat = 1;
export const setzeSaat = (s) => { saat = s; };
const zufall = () => {
  saat |= 0; saat = (saat + 0x6d2b79f5) | 0;
  let t = Math.imul(saat ^ (saat >>> 15), 1 | saat);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const zz = (von, bis) => von + Math.floor(zufall() * (bis - von + 1));
export const wahl = (liste) => liste[zz(0, liste.length - 1)];
// Version 0.91 (Audit L155): wie wahl, aber dieselbe Liste gibt reihum weiter statt zufällig, damit keine Aussage doppelt kommt.
const REIHUM = new Map();
export const reihum = (liste) => { const k = JSON.stringify(liste), z = REIHUM.has(k) ? (REIHUM.get(k) + 1) % liste.length : zz(0, liste.length - 1); REIHUM.set(k, z); return liste[z]; };
export const mische = (liste) => {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) { const j = zz(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const suche = (erzeuge, passt) => {
  for (let i = 0; i < 100000; i++) { const x = erzeuge(); if (passt(x)) return x; }
  throw new Error('Keine passenden Zahlen gefunden');
};

// ---------- Zahlen ----------
// Ab fünf Stellen mit geschütztem Leerzeichen gliedern, wie im Schulbuch.
export const fz = (n) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+$)/g, ' ') : String(n));
export const nullen = (n) => (String(n).match(/0/g) || []).length;
export const runde = (n, auf) => Math.round(n / auf) * auf;
export const ziffern = (n, laenge = 0) => String(n).padStart(laenge, ' ').split('').map((c) => (c === ' ' ? '' : c));
export const summe = (liste) => liste.reduce((s, x) => s + x, 0);

// Anzahl der Stellen, an denen beim schriftlichen Subtrahieren getauscht werden muss.
export const subUebertraege = (a, b) => {
  let anzahl = 0, u = 0;
  while (a > 0 || b > 0) {
    if (a % 10 < b % 10 + u) { anzahl++; u = 1; } else u = 0;
    a = Math.floor(a / 10); b = Math.floor(b / 10);
  }
  return anzahl;
};
// Anzahl der Überträge beim schriftlichen Addieren.
export const addUebertraege = (...zahlen) => {
  let anzahl = 0, u = 0, rest = [...zahlen];
  while (rest.some((x) => x > 0)) {
    const s = summe(rest.map((x) => x % 10)) + u;
    u = Math.floor(s / 10); if (u > 0) anzahl++;
    rest = rest.map((x) => Math.floor(x / 10));
  }
  return anzahl;
};
// Typischer Fehler: stellenweise immer die kleinere von der größeren Ziffer abziehen.
export const kleinerVonGroesser = (a, b) => {
  let ergebnis = 0, stelle = 1;
  while (a > 0 || b > 0) {
    ergebnis += Math.abs((a % 10) - (b % 10)) * stelle;
    stelle *= 10; a = Math.floor(a / 10); b = Math.floor(b / 10);
  }
  return ergebnis;
};
// Typischer Fehler: tauschen, aber den Übertrag in der nächsten Stelle nicht abziehen.
export const subUebertragVergessen = (a, b) => {
  let ergebnis = 0, stelle = 1;
  while (a > 0 || b > 0) {
    const x = a % 10, y = b % 10;
    ergebnis += (x < y ? x + 10 - y : x - y) * stelle;
    stelle *= 10; a = Math.floor(a / 10); b = Math.floor(b / 10);
  }
  return ergebnis;
};
// Typischer Fehler: stellenweise addieren, ohne die Überträge mitzunehmen.
export const addOhneUebertrag = (...zahlen) => {
  let ergebnis = 0, stelle = 1, rest = [...zahlen];
  while (rest.some((x) => x > 0)) {
    ergebnis += (summe(rest.map((x) => x % 10)) % 10) * stelle;
    stelle *= 10; rest = rest.map((x) => Math.floor(x / 10));
  }
  return ergebnis;
};
export const fehlerliste = (loesung, kandidaten) => {
  const gesehen = new Set([loesung]);
  return kandidaten.filter(([wert]) => {
    if (!Number.isInteger(wert) || wert < 0 || gesehen.has(wert)) return false;
    gesehen.add(wert); return true;
  }).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
};

// Rechnet einen Ausdruck aus Zahlen, +, −, ·, : und Klammern aus. Eine Division muss aufgehen.
// Potenzen in Hochschreibweise (2³) werden als Produkt gerechnet: 2³ = (2 · 2 · 2).
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const hoch = (n) => String(n).split('').map((z) => HOCH[z]).join('');
export const potenzAusschreiben = (s) => String(s).replace(new RegExp(`(\\d+)([${HOCH}]+)`, 'g'), (_, b, e) => `(${Array(Number([...e].map((c) => HOCH.indexOf(c)).join(''))).fill(b).join('·')})`);
export function rechne(ausdruck) {
  const t = potenzAusschreiben(ausdruck).replace(/[\s\u00a0]/g, '').match(/\d+|[+−·:()]/g) ?? [];
  let i = 0;
  const faktor = () => {
    if (t[i] === '(') { i++; const w = summe_(); if (t[i++] !== ')') throw new Error(`Klammer fehlt: ${ausdruck}`); return w; }
    if (!/^\d+$/.test(t[i] ?? '')) throw new Error(`Kein Rechenausdruck: ${ausdruck}`);
    return Number(t[i++]);
  };
  const produkt = () => {
    let w = faktor();
    while (t[i] === '·' || t[i] === ':') {
      const z = t[i++], r = faktor();
      if (z === ':' && (r === 0 || w % r !== 0)) throw new Error(`Division geht nicht auf: ${ausdruck}`);
      w = z === '·' ? w * r : w / r;
    }
    return w;
  };
  const summe_ = () => {
    let w = produkt();
    while (t[i] === '+' || t[i] === '−') { const z = t[i++], r = produkt(); w = z === '+' ? w + r : w - r; }
    return w;
  };
  const w = summe_();
  if (i !== t.length) throw new Error(`Kein Rechenausdruck: ${ausdruck}`);
  return w;
}
// Nachweis: die Rechnungen, mit denen sich die Lösung aus den Angaben der Aufgabe ergibt. pruefe-pool rechnet sie unabhängig nach.
// Ein Ausdruck ohne Gleichheitszeichen wird ausgerechnet ("58 − 25" wird zu "58 − 25 = 33").
export const N = (...zeilen) => zeilen.filter((z) => z != null && z !== false).map((z) => (typeof z === 'string' && !/[=≈]/.test(z) ? `${z} = ${rechne(z)}` : z));

// Sonderarten im Nachweis für Auswahlaufgaben (tools/pruefe-pool.mjs prüft jede davon selbst nach).
// Urteil über eine Behauptung: U(false, '48 + 17', 55) heißt: „48 + 17 = 55“ wird behauptet, und das ist falsch.
export const U = (stimmt, rechnung, behauptet, rest) => ({ art: 'urteil', stimmt, ...(rechnung != null ? { rechnung, behauptet } : {}), ...(rest != null ? { rest } : {}) });
export const GROESSTES = { art: 'extrem', was: 'groesstes' };
export const KLEINSTES = { art: 'extrem', was: 'kleinstes' };
export const WERT = (wert) => ({ art: 'wert', wert });
export const HILFSZAHL = (zahl, grund) => ({ zahl, grund });
export const UEBERFLUESSIG = (zahl) => ({ zahl, grund: 'überflüssige Angabe' });

export const KINDER = ['Mia', 'Tom', 'Lena', 'Ali', 'Ben', 'Mara', 'Jonas', 'Finn', 'Ida', 'Ole', 'Lina', 'Paul', 'Emre', 'Noah', 'Elif', 'Sara'];
export const kind = () => wahl(KINDER);
// Version 0.65: Das Pronomen passt zum Namen. `er(name)` gibt „er“ oder „sie“, `Er(name)` dasselbe am Satzanfang.
export const MAEDCHEN = new Set(['Mia', 'Lena', 'Mara', 'Ida', 'Lina', 'Elif', 'Sara']);
export const er = (name) => (MAEDCHEN.has(name) ? 'sie' : 'er');
export const Er = (name) => (MAEDCHEN.has(name) ? 'Sie' : 'Er');
export const zweiKinder = () => mische(KINDER).slice(0, 2);

// ---------- Fehlvorstellungen ----------
// beschreibung: für die Diagnose der Lehrkraft. hinweis: Rückmeldung an den Schüler nach dem ersten falschen Versuch.
// kind: Satz in einfacher Sprache für den Aha-Moment, wenn der Schüler den Fehler überwunden hat (ADR 0017).
const fv = (beschreibung, hinweis) => ({ beschreibung, hinweis });
const KIND = {
  'begriffe-verwechselt': 'Du hältst die Fachbegriffe jetzt auseinander.',
  'sub-kleiner-von-groesser': 'Du tauschst jetzt richtig beim schriftlichen Minus.',
  'sub-uebertrag-vergessen': 'Du denkst jetzt an den Übertrag in der nächsten Stelle.',
  'sub-addiert': 'Du achtest jetzt auf das Minuszeichen.',
  'sub-klammerfehler': 'Du ziehst jetzt jede Zahl hinter einem Minus ab.',
  'add-uebertrag-vergessen': 'Du denkst jetzt an den Übertrag in der nächsten Stelle.',
  'add-subtrahiert': 'Du achtest jetzt auf das Pluszeichen.',
  'stellenwert': 'Du hältst jetzt Einer, Zehner und Hunderter auseinander.',
  'kopf-stellenwert': 'Du rechnest im Kopf jetzt an der richtigen Stelle.',
  'ergaenzen-zu-viel': 'Du ergänzt jetzt richtig: die Einer bis 10, alle anderen Stellen bis 9.',
  'geschickt-nicht-ausgeglichen': 'Du gleichst jetzt nach dem Rechnen mit der glatten Zahl aus.',
  'geschickt-falsch-ausgeglichen': 'Du gleichst jetzt in die richtige Richtung aus.',
  'ueberschlag-nicht-gerundet': 'Du rundest jetzt zuerst und überschlägst dann.',
  'falsch-gerundet': 'Du rundest jetzt richtig: Bei 0 bis 4 ab, bei 5 bis 9 auf.',
  'probe-falsche-umkehr': 'Du findest jetzt die richtige Umkehraufgabe für die Probe.',
  'klammer-ignoriert': 'Du rechnest jetzt die Klammer zuerst.',
  'klammer-falsch-gesetzt': 'Du setzt die Klammer jetzt an die richtige Stelle.',
  'gesetz-auf-subtraktion': 'Du weißt jetzt: Beim Minus darfst du nicht tauschen.',
  'div-null-vergessen': 'Du denkst jetzt an die Null im Ergebnis.',
  'div-stellenwert': 'Du prüfst jetzt mit dem Überschlag, wie viele Stellen das Ergebnis hat.',
  'div-rest-nicht-gedeutet': 'Du überlegst jetzt, was der Rest in der Geschichte bedeutet.',
  'div-rest-vergessen': 'Du gibst den Rest jetzt richtig an.',
  'div-vertauscht': 'Du weißt jetzt: Beim Teilen darfst du nicht tauschen.',
  'div-falsche-rechenart': 'Du erkennst jetzt, wann geteilt wird.',
  'div-rest-zu-gross': 'Du weißt jetzt: Der Rest ist immer kleiner als die Zahl hinter dem Geteiltzeichen.',
  'div-einmaleins': 'Du prüfst Geteilt-Aufgaben jetzt mit dem Einmaleins.',
  'teilbar-summe': 'Du weißt jetzt: Volle Päckchen und volle Päckchen ergeben wieder volle Päckchen.',
  '1x1-nachbar': 'Du triffst im Einmaleins jetzt die richtige Reihe.',
  '1x1-addiert': 'Du achtest jetzt auf das Malzeichen.',
  '1x1-null': 'Du weißt jetzt: Mal 0 ergibt immer 0.',
  'div-durch-sich-selbst': 'Du weißt jetzt: Eine Zahl geteilt durch sich selbst ergibt 1.',
  'sach-falsche-rechnung': 'Du findest jetzt die passende Rechnung zur Geschichte.',
  'sach-unnoetige-angabe': 'Du erkennst jetzt, welche Zahlen du wirklich brauchst.',
  'mal-uebertrag-vergessen': 'Du nimmst den Übertrag jetzt in die nächste Stelle mit.',
  'mal-null-vergessen': 'Du denkst jetzt auch an die Null im Faktor.',
  'mal-nicht-eingerueckt': 'Du schreibst die Teilergebnisse jetzt an die richtige Stelle.',
  'mal-stellenwert': 'Du zählst die Nullen jetzt richtig.',
  'mal-zerlegung-halb': 'Du nimmst jetzt beide Teile mal.',
  'punkt-vor-strich': 'Du rechnest jetzt Punkt vor Strich.',
  'klammer-innen-aussen': 'Du beginnst jetzt bei der innersten Klammer.',
  'potenz-mal-exponent': 'Du weißt jetzt: 2³ heißt 2 · 2 · 2.',
  'potenz-vertauscht': 'Du hältst Basis und Exponent jetzt auseinander.',
  'potenz-nullen': 'Du zählst die Nullen bei Zehnerpotenzen jetzt richtig.',
  'verteilung-halb': 'Du nimmst jetzt jeden Teil in der Klammer mal.',
  'gesetz-auf-division': 'Du weißt jetzt: Beim Teilen darfst du nicht tauschen und keine Klammern verschieben.',
  'muster-falsche-regel': 'Du prüfst deine Regel jetzt an allen Zahlen des Musters.',
  'sach-schritt-vergessen': 'Du denkst jetzt an alle Rechenschritte.',
  'strich-buendel-falsch': 'Du bündelst jetzt richtig: Der fünfte Strich geht quer.',
  'strich-buendel-als-vier': 'Du weißt jetzt: Ein Bündel sind 5 Striche.',
  'liste-verzaehlt': 'Du zählst jetzt sorgfältig und streichst ab, was du schon gezählt hast.',
  'skala-einerschritte': 'Du schaust jetzt auf die Zahlen an der Achse.',
  'skala-zwischenwert': 'Du liest jetzt auch Werte zwischen zwei Zahlen genau ab.',
  'bild-symbole-gezaehlt': 'Du denkst jetzt an den Schlüssel: Ein Bild steht für mehrere.',
  'bild-halbes-symbol': 'Du weißt jetzt: Ein halbes Bild ist die Hälfte wert.',
  'diagramm-vertauscht': 'Du ordnest jetzt jeden Wert der richtigen Säule zu.',
  'extrem-verwechselt': 'Du unterscheidest jetzt sicher zwischen am meisten und am wenigsten.',
  'achse-abgeschnitten': 'Du schaust jetzt zuerst auf die unterste Zahl an der Achse.',
  'einteilung-zu-fein': 'Du wählst jetzt nicht zu kleine Schritte für die Achse.',
  'einteilung-zu-grob': 'Du wählst jetzt Schritte, bei denen jeder Wert auf einer Linie liegt.',
  'einteilung-zu-kurz': 'Du achtest jetzt darauf: Auch die größte Säule muss auf die Achse passen.',
  'umfrage-unpassend': 'Du stellst jetzt Fragen mit klaren Antworten zum Zählen.',
  'anteil-nicht-beachtet': 'Du vergleichst jetzt auch, wie viele insgesamt gefragt wurden.',
  'null-platzhalter': 'Du schreibst jetzt eine 0 an jede leere Stelle.',
  'zahl-nach-gehoer': 'Du schreibst Zahlen jetzt Stelle für Stelle und nicht so, wie du sie hörst.',
  'tafel-verrutscht': 'Du trägst jetzt jede Ziffer in die richtige Spalte ein.',
  'vergleich-erste-ziffer': 'Du schaust beim Vergleichen jetzt zuerst auf die Zahl der Stellen.',
  'zeichen-verwechselt': 'Du weißt jetzt: Die Spitze zeigt immer zur kleineren Zahl.',
  // Version 0.65: neue Fehlvorstellungen, damit der gezielte Hinweis zur Aufgabe passt (Audit aus Schülersicht).
  'reihenfolge-umgekehrt': 'Du schaust jetzt genau, womit du beim Ordnen beginnen sollst.',
  'strahl-gespiegelt': 'Du zählst am Zahlenstrahl jetzt in die richtige Richtung.',
  'strahl-zu-grob': 'Du zählst am Zahlenstrahl jetzt auch die kleinen Schritte mit.',
  'kuerzen-subtrahiert': 'Du weißt jetzt: Kürzen heißt teilen, nicht abziehen.',
  'ergaenzen-addiert': 'Du rechnest jetzt aus, was bis zum Ziel noch fehlt.',
  'strahl-ganzes': 'Du zählst für den Nenner jetzt nur die Abstände von 0 bis 1.',
  'ganzes-mehrere-figuren': 'Du weißt jetzt: Ein Ganzes ist eine Figur, nicht alle zusammen.',
  'koerper-unvollstaendig-gezaehlt': 'Du zählst Ecken, Kanten und Flächen jetzt der Reihe nach.',
  'mantel-streifen': 'Du weißt jetzt: Der Mantelstreifen ist so lang wie alle Grundkanten zusammen.',
  'netz-kleben': 'Du weißt jetzt, welche Kanten beim Falten eines Netzes noch offen sind.',
  'netz-ansicht-verwechselt': 'Du unterscheidest jetzt Netz und Ansicht eines Körpers.',
  'zahlbereich-falsch': 'Du weißt jetzt, welche Zahlen natürlich, ganz oder rational sind.',
  'unterschied-addiert': 'Du rechnest beim Unterschied jetzt: größerer Wert minus kleinerer Wert.',
  'nachbar-verwechselt': 'Du hältst Vorgänger und Nachfolger jetzt auseinander.',
  'strahl-einerschritte': 'Du findest jetzt zuerst heraus, wie groß ein Schritt am Zahlenstrahl ist.',
  'million-milliarde': 'Du hältst Tausender, Millionen und Milliarden jetzt auseinander.',
  'dreierblock-vergessen': 'Du gibst jetzt jedem Dreierblock seine drei Ziffern.',
  'runden-fuenf-ab': 'Du weißt jetzt: Bei 5 wird aufgerundet.',
  'runden-falsche-stelle': 'Du rundest jetzt auf die Stelle aus der Aufgabe.',
  'runden-ziffern-stehen': 'Du schreibst nach dem Runden jetzt Nullen hinter die Rundungsstelle.',
  'runden-kette': 'Du rundest jetzt in einem Schritt.',
  'runden-uebertrag': 'Du denkst beim Aufrunden jetzt daran: Aus 9 wird 10.',
  'schaetzen-nicht-hochgerechnet': 'Du rechnest jetzt von einem Feld auf alle Felder hoch.',
  'schaetzen-addiert': 'Du nimmst die Anzahl im Feld jetzt mal die Zahl der Felder.',
  'gezaehlt-geschaetzt': 'Du unterscheidest jetzt zwischen gezählt, gerundet und geschätzt.',
  'dual-zehnerwerte': 'Du weißt jetzt: Im Zweiersystem sind die Stellen 1, 2, 4, 8 und 16 wert.',
  'dual-gerade-werte': 'Du verdoppelst die Stellenwerte im Zweiersystem jetzt richtig: 1, 2, 4, 8, 16.',
  'dual-umgedreht': 'Du weißt jetzt: Im Zweiersystem steht die Einerstelle ganz rechts.',
  'dual-ziffer': 'Du weißt jetzt: Im Zweiersystem gibt es nur die Ziffern 0 und 1.',
  'roemisch-nur-addiert': 'Du weißt jetzt: Ein kleineres Zeichen links wird abgezogen.',
  'roemisch-vier-gleiche': 'Du schreibst höchstens drei gleiche Zeichen hintereinander.',
  'roemisch-falsch-abgezogen': 'Du weißt jetzt, welche Zeichen man abziehen darf.',
  'roemisch-zeichen-verwechselt': 'Du rechnest jetzt mit dem Wert jedes römischen Zeichens.',
  'gerade-begrenzt': 'Du hältst Strecke, Strahl und Gerade jetzt auseinander.',
  'laenge-kaestchen': 'Du weißt jetzt: Zwei Kästchen im Heft sind ein Zentimeter.',
  'lineal-nicht-null': 'Du schaust jetzt zuerst nach: Beginnt die Strecke am Lineal bei 0?',
  'einheit-mm-cm': 'Du weißt jetzt: Ein Zentimeter hat 10 Millimeter.',
  'senkrecht-lotrecht': 'Du weißt jetzt: Senkrecht zueinander heißt im rechten Winkel, egal in welcher Richtung.',
  'parallel-gleichlang': 'Du weißt jetzt: Parallel heißt überall gleicher Abstand, egal wie lang die Linien sind.',
  'senkrecht-parallel-verwechselt': 'Du hältst senkrecht und parallel jetzt auseinander.',
  'koord-vertauscht': 'Du gehst im Koordinatensystem jetzt erst nach rechts und dann nach oben.',
  'koord-ab-eins': 'Du beginnst im Koordinatensystem jetzt bei 0 zu zählen.',
  'abstand-schraeg': 'Du misst den Abstand jetzt auf dem kürzesten Weg, im rechten Winkel zur Linie.',
  'spiegel-verschoben': 'Du spiegelst jetzt und verschiebst die Figur nicht mehr nur.',
  'spiegel-abstand': 'Du zählst beim Spiegeln jetzt den Abstand zur Symmetrieachse.',
  'diagonale-als-achse': 'Du prüfst eine Symmetrieachse jetzt durch Falten in Gedanken.',
  'punkt-achsen-verwechselt': 'Du hältst Spiegeln an einer Achse und Drehen um einen Punkt jetzt auseinander.',
  'sonderfall-uebersehen': 'Du weißt jetzt: Ein Quadrat ist auch ein besonderes Rechteck.',
  'lage-prototyp': 'Du erkennst eine Figur jetzt auch in gedrehter Lage.',
  'viereck-eigenschaft': 'Du prüfst bei einem Viereck jetzt Seiten und rechte Winkel einzeln nach.',
  'umrechnungszahl': 'Du nimmst beim Umwandeln jetzt die richtige Umrechnungszahl.',
  'umrechnungsrichtung': 'Du weißt jetzt: Bei der kleineren Einheit steht die größere Zahl.',
  'zeit-zehnersystem': 'Du rechnest bei der Zeit jetzt mit 60 Minuten für eine Stunde.',
  'zeitpunkt-zeitspanne': 'Du unterscheidest jetzt Zeitpunkt und Zeitspanne.',
  'komma-falsch-gelesen': 'Du liest die Ziffern nach dem Komma jetzt richtig.',
  'masszahlen-addiert': 'Du wandelst jetzt erst in dieselbe Einheit um und rechnest dann.',
  'einheit-fehlt': 'Du schreibst jetzt zu jeder Größe die passende Einheit.',
  'massstab-verkehrt': 'Du rechnest beim Maßstab jetzt in die richtige Richtung.',
  'massstab-einheit': 'Du wandelst beim Maßstab das Ergebnis jetzt in die passende Einheit um.',
  'groesse-ohne-vorstellung': 'Du vergleichst eine Größe jetzt mit Dingen aus dem Alltag.',
  'vergleich-nicht-genutzt': 'Du rechnest beim Schätzen jetzt mit der Vergleichsgröße weiter.',
  'sach-frage-verfehlt': 'Du liest am Ende jetzt noch einmal die Frage und prüfst deine Antwort.',
  'rueckgeld-preis': 'Du rechnest das Rückgeld jetzt als Unterschied aus.',
  'radius-durchmesser': 'Du hältst Radius und Durchmesser jetzt auseinander.',
  'kreis-mittelpunkt': 'Du setzt den Zirkel jetzt im Mittelpunkt ein.',
  'winkel-schenkellaenge': 'Du weißt jetzt: Lange Schenkel machen einen Winkel nicht größer.',
  'winkel-bezeichnung': 'Du liest Namen von Winkeln jetzt richtig.',
  'winkelart-grenze': 'Du ordnest Winkel jetzt sicher der richtigen Art zu.',
  'gestreckt-kein-winkel': 'Du weißt jetzt: Auch 180° und 360° sind Winkel.',
  'rechter-winkel-lage': 'Du erkennst rechte Winkel jetzt in jeder Lage.',
  'winkel-ohne-stuetze': 'Du vergleichst beim Schätzen jetzt mit dem rechten Winkel.',
  'skala-falsch': 'Du liest am Geodreieck jetzt auf der richtigen Skala ab.',
  'geodreieck-angelegt': 'Du legst das Geodreieck jetzt richtig an.',
  'ueberstumpf-klein': 'Du rechnest bei überstumpfen Winkeln jetzt 360° minus.',
  'gradnetz-vertauscht': 'Du nennst im Gradnetz jetzt zuerst die Breite und dann die Länge.',
  'gradnetz-richtung': 'Du hältst Nord, Süd, Ost und West im Gradnetz jetzt auseinander.',
  'dreieck-sonderfall': 'Du weißt jetzt: Ein gleichseitiges Dreieck ist auch gleichschenklig.',
  'dreieck-art': 'Du teilst Dreiecke jetzt richtig nach Seiten und Winkeln ein.',
  'winkelsumme': 'Du weißt jetzt: Die drei Winkel im Dreieck ergeben zusammen 180°.',
  // Kapitel 8 (ADR 0035)
  'umfang-flaeche-verwechselt': 'Du hältst Flächeninhalt und Umfang jetzt auseinander.',
  'gleicher-umfang-gleiche-flaeche': 'Du weißt jetzt: Gleicher Umfang heißt nicht gleich große Fläche.',
  'umfang-halb': 'Du zählst beim Umfang jetzt alle vier Seiten.',
  'randkaestchen-gezaehlt': 'Du zählst beim Umfang jetzt die Kästchenseiten am Rand.',
  'flaecheneinheit-laenge': 'Du schreibst bei Flächen jetzt cm² und bei Längen cm.',
  'umrechnungszahl-flaeche': 'Du nimmst bei Flächen jetzt die Umrechnungszahl 100.',
  'einheiten-gemischt-multipliziert': 'Du wandelst die Seiten jetzt erst in dieselbe Einheit um.',
  'innere-linie-im-umfang': 'Du zählst beim Umfang jetzt nur den äußeren Rand.',
  'teilflaeche-doppelt': 'Du zählst jede Teilfläche jetzt genau einmal.',
  'loch-nicht-abgezogen': 'Du ziehst das Loch jetzt vom Flächeninhalt ab.',
  // Kapitel 9 (ADR 0036)
  'bruch-vertauscht': 'Du schreibst den Zähler jetzt oben und den Nenner unten.',
  'bruch-teil-zu-rest': 'Du zählst beim Nenner jetzt alle Teile des Ganzen.',
  'bruch-ungleiche-teile': 'Du achtest jetzt auf gleich große Teile.',
  'bruch-nenner-groesse': 'Du weißt jetzt: Ein größerer Nenner macht die Teile kleiner.',
  'bruchteil-zaehler-vergessen': 'Du nimmst nach dem Teilen jetzt noch mit dem Zähler mal.',
  'bruch-ganzes-teil': 'Du hältst das Ganze und den Teil jetzt auseinander.',
  'dezimal-wie-natuerlich': 'Du vergleichst Dezimalzahlen jetzt Stelle für Stelle.',
  'dezimal-stelle': 'Du hältst Zehntel und Hundertstel jetzt auseinander.',
  'dezimal-endnull': 'Du weißt jetzt: Eine Null am Ende ändert die Dezimalzahl nicht.',
  'bruch-als-komma': 'Du schreibst einen Bruch jetzt über Zehntel oder Hundertstel als Dezimalzahl.',
  // Klasse 6, Kapitel 1 (ADR 0037)
  'erweitern-nur-ein-teil': 'Du rechnest beim Erweitern und Kürzen jetzt mit Zähler und Nenner.',
  'erweitern-addiert': 'Du nimmst beim Erweitern jetzt mal und zählst nichts dazu.',
  'erweitern-kuerzen-verwechselt': 'Du weißt jetzt: Erweitern heißt malnehmen und Kürzen heißt teilen.',
  'kuerzen-nicht-vollstaendig': 'Du kürzt jetzt so weit wie möglich.',
  'bruch-nur-zaehler-verglichen': 'Du schaust beim Vergleichen jetzt auf Zähler und Nenner.',
  'gemischt-umwandeln': 'Du rechnest die Ganzen jetzt erst in Bruchteile um.',
  'bruchstrahl-striche': 'Du zählst am Zahlenstrahl jetzt die Abstände bis zur 1.',
  // Klasse 6, Kapitel 2 (ADR 0038)
  'bruch-add-zaehler-nenner': 'Du lässt beim Addieren jetzt den Nenner stehen und rechnest nur mit den Zählern.',
  'bruch-add-ungleichnamig': 'Du machst Brüche jetzt erst gleichnamig und addierst dann.',
  'bruch-mal-nenner-mit': 'Du nimmst beim Vervielfachen jetzt nur den Zähler mal.',
  'bruch-mal-wie-plus': 'Du rechnest beim Malnehmen jetzt Zähler mal Zähler und Nenner mal Nenner.',
  'bruch-teilen-nenner-geteilt': 'Du weißt jetzt: Beim Teilen wird der Nenner größer oder der Zähler kleiner.',
  'bruch-kehrwert': 'Du drehst beim Teilen jetzt den zweiten Bruch um.',
  'gemischt-getrennt-mal': 'Du wandelst gemischte Zahlen vor dem Malnehmen jetzt in Brüche um.',
  'gemischt-kleiner-von-groesser': 'Du wandelst beim Abziehen jetzt ein Ganzes um.',
  'mal-macht-groesser': 'Du weißt jetzt: Malnehmen mit einem Bruch unter 1 macht kleiner.',
  // Klasse 7, Kapitel 1 (ADR 0043)
  'negativ-groesser': 'Du weißt jetzt: Links auf der Zahlengeraden steht die kleinere Zahl.',
  'betrag-gegenzahl': 'Du unterscheidest jetzt den Abstand zur Null und die Gegenzahl.',
  'betraege-addiert': 'Du schaust beim Addieren jetzt auf die Vorzeichen.',
  'minus-minus-uebersehen': 'Du machst aus Minus und Minus jetzt ein Plus.',
  'minus-mal-minus': 'Du weißt jetzt: Minus mal Minus ergibt Plus.',
  'vorzeichen-division': 'Du bestimmst beim Teilen jetzt zuerst das Vorzeichen.',
  'minusklammer': 'Du drehst nach einem Minus vor der Klammer jetzt jedes Zeichen um.',
  'vorzeichen-vergessen': 'Du schreibst jetzt das Vorzeichen zum Ergebnis.',
  'richtung-vertauscht': 'Du gehst bei Plus jetzt nach rechts und bei Minus nach links.',
  'abstand-ueber-null': 'Du zählst den Abstand jetzt über die Null hinweg.',
  'koord-vorzeichen': 'Du achtest bei jedem Punkt jetzt auf das Vorzeichen der Koordinaten.',
  // Klasse 7, Kapitel 2 (ADR 0044)
  'nebenwinkel-gleich': 'Du weißt jetzt: Nebenwinkel ergeben zusammen 180°.',
  'scheitel-neben-verwechselt': 'Du hältst Scheitelwinkel und Nebenwinkel jetzt auseinander.',
  'stufen-wechsel-verwechselt': 'Du hältst Stufenwinkel und Wechselwinkel jetzt auseinander.',
  'ohne-parallele': 'Du prüfst jetzt zuerst: Sind die Geraden parallel?',
  'gestreckt-voll': 'Du weißt jetzt: An einer Geraden sind es 180° und rundherum 360°.',
  'basiswinkel-falsch': 'Du findest die Basiswinkel jetzt an der Basis.',
  'seite-ecke-vertauscht': 'Du weißt jetzt: Die Seite a liegt der Ecke A gegenüber.',
  'kongruenz-verwechselt': 'Du erkennst jetzt, welcher Kongruenzsatz passt.',
  'drei-winkel-eindeutig': 'Du weißt jetzt: Drei Winkel legen die Größe eines Dreiecks nicht fest.',
  'dreiecksungleichung': 'Du prüfst jetzt: Zwei Seiten zusammen müssen länger als die dritte sein.',
  'hoehe-nicht-senkrecht': 'Du zeichnest die Höhe jetzt senkrecht zur Seite.',
  'hoehe-falsche-seite': 'Du zeichnest die Höhe jetzt von der richtigen Ecke aus.',
  'mittelsenkrechte-nicht-mittig': 'Du zeichnest die Mittelsenkrechte jetzt genau durch die Mitte.',
  'winkelhalbierende-seitenmitte': 'Du weißt jetzt: Die Winkelhalbierende teilt den Winkel und nicht die Seite.',
  'thales-durchmesser': 'Du findest den rechten Winkel jetzt gegenüber vom Durchmesser.',
  'ortslinie-verwechselt': 'Du weißt jetzt, welche Ortslinie zu welcher Bedingung gehört.',
  'tangente-nicht-senkrecht': 'Du weißt jetzt: Die Tangente steht senkrecht auf dem Radius.',
  'umkreis-inkreis-verwechselt': 'Du hältst Umkreis und Inkreis jetzt auseinander.',
  'innen-aussen-verwechselt': 'Du achtest jetzt darauf: Liegt der Punkt innen oder außen?',
  'konstruktion-reihenfolge': 'Du ordnest die Schritte einer Konstruktion jetzt richtig.',
  // Klasse 6, Kapitel 3 (ADR 0045)
  'ecken-kanten-verwechselt': 'Du hältst Ecken, Kanten und Flächen jetzt auseinander.',
  'verdeckt-nicht-gezaehlt': 'Du zählst jetzt auch, was hinten verdeckt ist.',
  'verdeckte-kante-durchgezogen': 'Du zeichnest verdeckte Kanten jetzt gestrichelt.',
  'tiefe-nicht-verkuerzt': 'Du zeichnest Kanten nach hinten jetzt schräg und verkürzt.',
  'netz-nur-gezaehlt': 'Du prüfst jetzt beim Netz auch die Lage der Flächen.',
  'riss-verwechselt': 'Du hältst die Ansichten von vorne, oben und der Seite jetzt auseinander.',
  'riss-gespiegelt': 'Du zeichnest die Ansicht jetzt nicht mehr spiegelverkehrt.',
  'wuerfel-verdeckt': 'Du zählst jetzt auch verdeckte Würfel mit.',
  'netz-ecken-gezaehlt': 'Du zählst Ecken jetzt am fertigen Körper und nicht im Netz.',
  'prisma-pyramide': 'Du hältst Prisma und Pyramide jetzt auseinander.',
  'prisma-grundflaeche-vergessen': 'Du denkst beim Oberflächeninhalt jetzt an beide Grundflächen.',
  'prisma-mantel-teil': 'Du nimmst für den Mantel jetzt alle Seitenflächen.',
  'prisma-hoehe-verwechselt': 'Du hältst die Körperhöhe und die Höhe in der Grundfläche jetzt auseinander.',
  'prisma-grundflaeche-unten': 'Du erkennst die Grundfläche jetzt auch bei einem liegenden Prisma.',
  'prisma-dreieck-halb': 'Du denkst beim Dreieck jetzt an das Halbieren.',
  'prisma-netz-gespiegelt': 'Du prüfst jetzt die Lage der Grundfläche im Netz.',
  'prisma-klebeflaeche': 'Du lässt bei zusammengesetzten Körpern jetzt die Klebefläche weg.',
  'name-nach-seitenflaeche': 'Du benennst den Körper jetzt nach seiner Grundfläche.',
  'gegenueber-benachbart': 'Du findest gegenüberliegende Flächen jetzt sicher.',
  'runde-koerper-zaehlen': 'Du zählst Flächen und Kanten an runden Körpern jetzt richtig.',
  'koerper-verwechselt': 'Du erkennst die Körper jetzt an ihren Flächen.',
  'wuerfel-kein-quader': 'Du weißt jetzt: Jeder Würfel ist auch ein Quader.',
  'kanten-teilweise': 'Du nimmst jetzt alle 12 Kanten mit.',
  'kippen-richtung': 'Du kippst den Körper jetzt in die richtige Richtung.',
  'kante-falsch-abgelesen': 'Du findest jetzt die gleich lange Kante.',
  // Klasse 6, Kapitel 4 „Dezimalzahlen“ (ADR 0047)
  'dezimal-mehr-ziffern': 'Du weißt jetzt: Mehr Ziffern machen eine Dezimalzahl nicht größer.',
  'drittel-als-zehntel': 'Du weißt jetzt: Ein Drittel ist nicht 0,3.',
  'runden-abschneiden': 'Du rundest jetzt, statt nur abzuschneiden.',
  'prozent-als-zaehler': 'Du rechnest einen Anteil jetzt erst in Hundertstel um.',
  'periode-zu-frueh': 'Du setzt den Strich jetzt nur über die sich wiederholenden Ziffern.',
  'periode-abgebrochen': 'Du erkennst jetzt endlos wiederholte Ziffern und schreibst sie als Periode.',
  // Klasse 6, Kapitel 5 „Rechnen mit Dezimalzahlen“ (ADR 0048)
  'komma-nicht-untereinander': 'Du schreibst jetzt Komma unter Komma.',
  'mal-komma-wie-plus': 'Du zählst jetzt die Stellen nach dem Komma in beiden Faktoren zusammen.',
  'stufe-null-angehaengt': 'Du verschiebst jetzt das Komma, statt eine Null anzuhängen.',
  'komma-falsche-richtung': 'Du verschiebst das Komma jetzt in die richtige Richtung.',
  'div-ein-komma-verschoben': 'Du verschiebst das Komma jetzt in beiden Zahlen gleich weit.',
  'div-komma-vergessen': 'Du setzt jetzt das Komma im Ergebnis an der richtigen Stelle.',
  'endnull-nicht-ergaenzt': 'Du ergänzt jetzt Endnullen, bevor du abziehst.',
  'div-macht-kleiner': 'Du weißt jetzt: Teilen durch eine Zahl unter 1 macht größer.',
  // Klasse 6, Kapitel 6 „Berechnungen am Quader“ (ADR 0049)
  'oberflaeche-drei-flaechen': 'Du nimmst beim Oberflächeninhalt jetzt alle sechs Flächen mit.',
  'volumen-oberflaeche-verwechselt': 'Du hältst Volumen und Oberflächeninhalt jetzt auseinander.',
  'einheit-art': 'Du nimmst jetzt cm² für Flächen und cm³ für Volumen.',
  'einheit-verlangt': 'Du gibst das Ergebnis jetzt in der verlangten Einheit an.',
  'volumen-kanten-addiert': 'Du nimmst die drei Kanten beim Volumen jetzt mal.',
  'einheiten-nicht-angeglichen': 'Du bringst jetzt alles auf dieselbe Einheit, bevor du rechnest.',
  'klebeflaeche-mitgezaehlt': 'Du zählst beim Oberflächeninhalt jetzt nur die Flächen außen.',
  'liter-nicht-dm3': 'Du weißt jetzt: 1 Liter ist 1 dm³.',
  'deckel-mitgerechnet': 'Du lässt die offene Fläche jetzt weg.',
  'volumen-waechst-wie-kante': 'Du weißt jetzt: Doppelte Kanten geben das achtfache Volumen.',
  // Klasse 6, Kapitel 7 „Zuordnungen“ (ADR 0050)
  'je-mehr-proportional': 'Du prüfst jetzt: Gehört zum Doppelten wirklich das Doppelte?',
  'prop-addiert': 'Du rechnest in der Tabelle jetzt oben und unten mal dieselbe Zahl.',
  'dreisatz-falsch-herum': 'Du teilst im Dreisatz jetzt zuerst und nimmst dann mal.',
  'dreisatz-zwischenwert': 'Du rechnest im Dreisatz jetzt bis zur dritten Zeile.',
  'schaubild-achsen-vertauscht': 'Du liest im Schaubild jetzt an der richtigen Achse ab.',
  'achse-ungleichmaessig': 'Du teilst eine Achse jetzt in gleich große Schritte ein.',
  'einteilung-uebersehen': 'Du schaust jetzt zuerst nach: Wie viel ist ein Kästchen wert?',
  'tabelle-falsche-zeile': 'Du liest in der Tabelle jetzt genau in der richtigen Spalte ab.',
  'grundgebuehr-uebersehen': 'Du achtest jetzt auf feste Beträge wie eine Grundgebühr.',
  'anti-proportional-gerechnet': 'Du erkennst jetzt: Mehr Helfer brauchen weniger Zeit.',
  'prop-antiproportional-gerechnet': 'Du prüfst jetzt zuerst: Wird der zweite Wert größer oder kleiner?',
  // Klasse 6, Kapitel 8 „Daten auswerten und darstellen“ (ADR 0058)
  'mittelwert-mitte': 'Du rechnest den Mittelwert jetzt aus allen Werten aus.',
  'mittelwert-falsche-anzahl': 'Du teilst jetzt durch die Anzahl aller Werte.',
  'spannweite-groesster-wert': 'Du rechnest bei der Spannweite jetzt Maximum minus Minimum.',
  'zentralwert-unsortiert': 'Du ordnest die Werte jetzt, bevor du die Mitte suchst.',
  'haeufigkeit-falsche-gesamtzahl': 'Du teilst jetzt durch die richtige Gesamtzahl.',
  'relativ-absolut-verwechselt': 'Du vergleichst jetzt Anteile, nicht nur Anzahlen.',
  'prozent-als-grad': 'Du rechnest Prozent jetzt in Grad um: 1 % sind 3,6°.',
  'streifen-laenge-als-anteil': 'Du teilst die Länge im Streifen jetzt durch die ganze Länge.',
  'stichprobe-einseitig': 'Du fragst jetzt nicht nur eine Gruppe, sondern Kinder aus allen Gruppen.',
  // Klasse 8, Kapitel 7 „Daten“ (ADR 0077)
  'quartil-zentralwert-mitgezaehlt': 'Du lässt den Zentralwert jetzt weg und bildest dann die zwei Hälften.',
  'quartil-unsortiert': 'Du ordnest die Werte jetzt, bevor du die Quartile suchst.',
  'quartile-vertauscht': 'Du hältst das untere und das obere Quartil jetzt auseinander.',
  'quartilsabstand-spannweite': 'Du rechnest den Quartilsabstand jetzt mit den zwei Quartilen.',
  'boxplot-laenge-anzahl': 'Du weißt jetzt: In jedem Stück vom Boxplot liegen etwa gleich viele Werte.',
  'boxplot-strich-mittelwert': 'Du weißt jetzt: Der Strich in der Box ist der Zentralwert.',
  'modalwert-haeufigkeit': 'Du nennst beim Modalwert jetzt den Wert selbst und nicht seine Anzahl.',
  'klasse-grenze': 'Du ordnest einen Wert an der Grenze jetzt der richtigen Klasse zu.',
  'bildsymbol-flaeche': 'Du vergleichst bei Bildsymbolen jetzt die Zahlen und nicht die Größe der Bilder.',
  'diagramm-unpassend': 'Du wählst jetzt das Diagramm passend zur Frage.',
  'skala-nicht-beachtet': 'Du liest jetzt bei jedem Diagramm zuerst die Zahlen an der Achse.',
  // Klasse 6, Kapitel 10 (ADR 0060)
  'hoehe-schraege-seite': 'Du nimmst jetzt die Höhe und nicht die schräge Seite.',
  'halbieren-vergessen': 'Du teilst im Dreieck und im Trapez jetzt am Ende durch 2.',
  'formel-verwechselt': 'Du nimmst jetzt für jede Figur die passende Formel.',
  'trapez-nur-eine-seite': 'Du addierst im Trapez jetzt zuerst beide parallelen Seiten.',
  'pi-vergessen': 'Du rechnest beim Kreis jetzt mit π.',
  'teilflaeche-vergessen': 'Du rechnest jetzt jede Teilfläche mit.',
  'halbkreis-ganz': 'Du nimmst beim Halbkreis jetzt die Hälfte vom Kreis.',
  // Klasse 7, Kapitel 3 (ADR 0061)
  'term-ungleichartig': 'Du fasst jetzt nur Gleiches zusammen: x mit x und Zahlen mit Zahlen.',
  'minusklammer-halb': 'Du drehst bei einer Minusklammer jetzt jedes Zeichen in der Klammer um.',
  'einsetzen-ohne-klammer': 'Du setzt eine negative Zahl jetzt mit Klammer ein.',
  'quadrat-verdoppelt': 'Du unterscheidest jetzt x + x = 2x und x · x = x².',
  'term-aneinandergereiht': 'Du weißt jetzt: 3x heißt 3 mal x.',
  'variable-als-gegenstand': 'Du weißt jetzt: Eine Variable steht für eine Zahl und nicht für ein Ding.',
  'term-nicht-fertig': 'Du schreibst einen Term jetzt so kurz wie möglich.',
  // Klasse 7, Kapitel 4 (ADR 0062)
  // Klasse 7, Kapitel 6 (ADR 0064)
  'je-weniger-antiproportional': 'Du prüfst jetzt das Produkt, bevor du eine Zuordnung antiproportional nennst.',
  'annahme-unpassend': 'Du wählst beim Schätzen jetzt eine passende Annahme.',
  'modell-ungeprueft': 'Du prüfst jetzt zuerst die Art der Zuordnung.',
  // Klasse 7, Kapitel 7 (ADR 0065)
  'grundwert-prozentwert-vertauscht': 'Du fragst jetzt zuerst: Was ist das Ganze?',
  'prozentsatz-als-prozentwert': 'Du weißt jetzt: Die Prozentzahl ist ein Anteil und nicht der Teil selbst.',
  'prozentpunkte-prozent': 'Du hältst jetzt Prozent und Prozentpunkte auseinander.',
  'alter-grundwert': 'Du prüfst jetzt bei jeder Änderung, von welchem Wert die Prozente ausgehen.',
  'prozent-dezimal-stelle': 'Du weißt jetzt: 7 % sind 0,07 und nicht 0,7.',
  // Klasse 7, Kapitel 8 (ADR 0066)
  'spielerfehlschluss': 'Du weißt jetzt: Der Würfel merkt sich nichts. Jeder Wurf fängt neu an.',
  'reihenfolge-ein-ergebnis': 'Du zählst jetzt (1|6) und (6|1) als zwei verschiedene Ergebnisse.',
  'haeufigkeit-gleich-wahrscheinlichkeit': 'Du weißt jetzt: Eine Versuchsreihe liefert nur einen Schätzwert für die Wahrscheinlichkeit.',
  'guenstig-durch-unguenstig': 'Du teilst jetzt die günstigen Ergebnisse durch alle möglichen Ergebnisse.',
  'farben-statt-kugeln': 'Du zählst jetzt die Kugeln und nicht die Farben.',
  'felder-statt-groesse': 'Du achtest jetzt am Glücksrad auf die Größe der Felder.',
  'seite-diagonale-verwechselt': 'Du hältst jetzt Seiten und Diagonalen auseinander.',
  'wenn-dann-umgekehrt': 'Du liest einen Wenn-dann-Satz jetzt nur in Pfeilrichtung.',
  'viereck-winkelsumme': 'Du weißt jetzt: Die vier Winkel im Viereck ergeben zusammen 360°.',
  'winkel-gegenueber-benachbart': 'Du weißt jetzt: Im Parallelogramm sind gegenüberliegende Winkel gleich groß und benachbarte zusammen 180°.',
  'viereck-gegenueber-gleich': 'Du rechnest im Viereck jetzt mit der Winkelsumme 360°.',
  'drachen-winkelpaar': 'Du findest im Drachenviereck jetzt die zwei gleich großen Winkel.',
  'mittelpunkt-innenwinkel': 'Du hältst jetzt Mittelpunktswinkel und Innenwinkel auseinander.',
  'gl-eine-seite': 'Du rechnest jetzt auf beiden Seiten dasselbe.',
  'gl-gegenoperation': 'Du machst jetzt das Gegenteil von dem, was am x steht.',
  'gl-teilen-statt': 'Du teilst jetzt durch die Zahl vor dem x.',
  'probe-umgeformt': 'Du machst die Probe jetzt immer mit der ersten Gleichung.',
  'gl-x-falsch-festgelegt': 'Du schreibst jetzt zuerst auf, wofür x steht.',
  'gl-keine-loesung-null': 'Du weißt jetzt: x = 0 ist eine Lösung, keine Lösung heißt etwas anderes.',
  'gl-seitenwert-statt-x': 'Du gibst jetzt die Zahl für x an und nicht den Wert einer Seite.',
  'grenzen-mitgezaehlt': 'Du zählst jetzt genau ab, welche Zahlen dazugehören.',
  'angaben-vertauscht': 'Du ordnest jetzt jede Zahl der richtigen Angabe zu.',
  'vorzahlen-multipliziert': 'Du addierst beim Zusammenfassen jetzt die Vorzahlen.',
  'ergebnis-nicht-gerundet': 'Du rundest dein Ergebnis jetzt so, wie es die Aufgabe verlangt.',
  // Klasse 8, Kapitel 1 (ADR 0068)
  'term-nicht-faktorisiert': 'Du schreibst beim Faktorisieren jetzt ein Produkt und keine Summe.',
  'binom-mittelglied': 'Du denkst beim Quadrat einer Summe jetzt an das mittlere Glied 2ab.',
  'binom-mittelglied-halb': 'Du nimmst das mittlere Glied jetzt doppelt: 2ab.',
  'binom-vorzeichen': 'Du setzt bei den binomischen Formeln jetzt die richtigen Vorzeichen.',
  'binom-vorzahl-quadrat': 'Du quadrierst jetzt auch die Zahl vor der Variable: (3x)² = 9x².',
  'binom-formel-verwechselt': 'Du erkennst jetzt, welche binomische Formel passt.',
  'summen-teilprodukt-vergessen': 'Du multiplizierst jetzt jedes Glied der ersten Klammer mit jedem Glied der zweiten.',
  'ausklammern-eins-vergessen': 'Du schreibst beim Ausklammern jetzt die 1 in die Klammer.',
  'bruchgl-nicht-alle-glieder': 'Du multiplizierst jetzt jedes Glied der Gleichung mit dem Hauptnenner.',
  'bruchgl-definitionsmenge': 'Du prüfst jetzt zuerst, welche Zahl den Nenner zu null macht.',
  'bruchgl-hauptnenner': 'Du findest jetzt den Hauptnenner einer Bruchgleichung.',
  'bruchgl-mal-statt-geteilt': 'Du weißt jetzt: Steht x im Nenner, teilst du am Ende durch die Zahl vor dem x.',
  'ungl-nicht-gedreht': 'Du drehst das Zeichen jetzt um, sobald du mit einer negativen Zahl malnimmst oder teilst.',
  'ungl-zeichen-verwechselt': 'Du liest die Zeichen < und > jetzt richtig herum.',
  'ungl-grenze-verwechselt': 'Du prüfst jetzt bei jeder Ungleichung: Gehört die Grenze selbst dazu?',
  'formel-gegenoperation': 'Du stellst eine Formel jetzt mit der passenden Gegenrechnung um.',
  'verhaeltnis-vertauscht': 'Du achtest beim Verhältnis jetzt auf die Reihenfolge.',
  'verhaeltnis-additiv': 'Du weißt jetzt: Gleiche Verhältnisse entstehen durch Malnehmen, nicht durch Addieren.',
  // Klasse 8, Kapitel 2 (ADR 0069)
  'umfang-seite-vergessen': 'Du addierst beim Umfang jetzt jede Seite genau einmal.',
  'hoehe-im-umfang': 'Du lässt die Höhe beim Umfang jetzt weg.',
  'diagonale-statt-seite': 'Du nimmst jetzt die Diagonalen für den Flächeninhalt und die Seiten für den Umfang.',
  'falten-lage-vergessen': 'Du verdoppelst das gefaltete Rechteck jetzt.',
  'koordinate-statt-laenge': 'Du zählst jetzt die Schritte zwischen zwei Ecken.',
  // Klasse 8, Kapitel 3 (ADR 0070)
  'fkt-steigung-kehrwert': 'Du teilst bei der Steigung jetzt die Schritte nach oben durch die Schritte nach rechts.',
  'fkt-steigung-vorzeichen': 'Du schreibst bei einer fallenden Geraden jetzt ein Minus vor die Steigung.',
  'fkt-b-x-achse': 'Du liest b jetzt an der y-Achse ab.',
  'fkt-senkrecht-nur-vorzeichen': 'Du nimmst für die senkrechte Gerade jetzt den Kehrwert und das andere Vorzeichen.',
  'fkt-grundgebuehr-vergessen': 'Du rechnest jetzt den festen Betrag vom Anfang mit ein.',
  'fkt-steigung-kaestchen': 'Du liest die Steigung jetzt mit den Zahlen an den Achsen ab.',
  'fkt-xy-vertauscht': 'Du setzt jetzt die erste Zahl vom Punkt für x ein.',
  'fkt-m-b-vertauscht': 'Du weißt jetzt: Die Zahl vor dem x ist die Steigung.',
  'fkt-mehrere-werte': 'Du prüfst bei einer Funktion jetzt jeden x-Wert einzeln.',
  'fkt-schaubild-als-bild': 'Du liest am Schaubild jetzt zuerst die Größen an den Achsen.',
  'lgs-nur-eine-variable': 'Du berechnest jetzt beide Zahlen: erst die eine Variable, dann die andere.',
  'lgs-nur-eine-gleichung': 'Du prüfst dein Zahlenpaar jetzt in beiden Gleichungen.',
  'lgs-einsetzen-ohne-klammer': 'Du setzt den Term jetzt in Klammern ein.',
  'lgs-subtraktion-vorzeichen': 'Du ziehst beim Subtrahieren jetzt jedes Glied mit seinem Vorzeichen ab.',
  'lgs-eine-seite-vervielfacht': 'Du nimmst beim Vervielfachen jetzt jedes Glied auf beiden Seiten mal.',
  'lgs-parallel-unendlich': 'Du weißt jetzt: Parallele Geraden treffen sich nie, also gibt es keine Lösung.',
  'lgs-paar-vertauscht': 'Du schreibst im Zahlenpaar jetzt zuerst den x-Wert.',
  'lgs-gleichsetzen-falsch': 'Du setzt jetzt nur zwei Terme für dieselbe Variable gleich.',
  'zins-faktor-ohne-eins': 'Du weißt jetzt: Zum Faktor gehört die 1 für den alten Wert.',
  'zins-statt-endkapital': 'Du prüfst jetzt: Sind die Zinsen gesucht oder das Guthaben mit Zinsen?',
  'zins-zeit-vergessen': 'Du achtest jetzt darauf: Der Zinssatz gilt für ein ganzes Jahr.',
  'zins-monate-ohne-zwoelf': 'Du teilst die Jahreszinsen jetzt erst durch 12 und rechnest dann mal die Monate.',
  'zins-tage-365': 'Du rechnest bei der Bank jetzt mit 30 Tagen im Monat und 360 Tagen im Jahr.',
  'zins-zinseszins-linear': 'Du rechnest die Zinsen jetzt jedes Jahr vom neuen Guthaben aus.',
  // Stolpersteine der Niveauübersicht, nachgezogen in ADR 0073.
  'konto-abheben-addiert': 'Du weißt jetzt: Abheben heißt Minus.',
  'verhaeltnis-als-anteil': 'Du weißt jetzt: Beim Verhältnis 2 : 3 sind es zusammen 5 Teile.',
  'teiler-vielfache-verwechselt': 'Du hältst Teiler und Vielfache jetzt auseinander.',
  'teilbar-regel-verwechselt': 'Du nimmst jetzt für jeden Teiler die passende Regel.',
  'kgv-produkt': 'Du suchst jetzt das kleinste gemeinsame Vielfache und nimmst nicht einfach das Produkt.',
  'eins-ist-primzahl': 'Du weißt jetzt: 1 ist keine Primzahl.',
  // Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078).
  'potenz-vorzeichen': 'Du bestimmst das Vorzeichen einer Potenz jetzt sicher.',
  'potenz-minus-ohne-klammer': 'Du weißt jetzt: Ohne Klammer gehört die Hochzahl nicht zum Minus.',
  'potenz-klammer-uebersehen': 'Du weißt jetzt: Mit Klammer wird die negative Zahl mitpotenziert.',
  'exponent-vorzeichen': 'Du rechnest jetzt mit den Vorzeichen der Exponenten richtig.',
  'hochzahl-negativ-minus': 'Du weißt jetzt: Eine negative Hochzahl bei 10 macht die Zahl klein und nicht negativ.',
  'wissenschaftlich-vorzahl': 'Du schreibst vor die Zehnerpotenz jetzt eine Zahl von 1 bis unter 10.',
  'vorsatz-verwechselt': 'Du hältst Kilo, Mega, Milli und Mikro jetzt auseinander.',
  'wurzel-halbiert': 'Du weißt jetzt: Die Wurzel aus 16 ist 4 und nicht die Hälfte 8.',
  'wurzel-quadriert': 'Du ziehst jetzt die Wurzel und quadrierst nicht.',
  'wurzel-komma': 'Du prüfst die Wurzel aus einer Dezimalzahl jetzt mit dem Quadrat.',
  'wurzel-bruch-halb': 'Du ziehst die Wurzel jetzt aus Zähler und Nenner.',
  'wurzel-negativ': 'Du weißt jetzt: Die Wurzel ist nie negativ, und aus einer negativen Zahl gibt es keine.',
  'wurzel-summe': 'Du weißt jetzt: Bei Plus darfst du nicht unter eine Wurzel zusammenziehen.',
  'wurzel-zwischen-falsch': 'Du suchst jetzt die Quadratzahlen rechts und links von der Zahl.',
  'heron-mittelwert-vergessen': 'Du teilst die Summe von Länge und Breite jetzt durch 2.',
  'rational-verwechselt': 'Du erkennst jetzt: Abbrechende und periodische Zahlen sind rational.',
  'wurzel-mal-plus': 'Du nimmst unter der Wurzel jetzt mal und rechnest nicht plus.',
  'wurzel-radikand-addiert': 'Du lässt beim Zusammenfassen die Zahl unter der Wurzel jetzt gleich.',
  'wurzel-teilweise-quadrat': 'Du ziehst beim teilweisen Wurzelziehen jetzt die Wurzel aus der Quadratzahl.',
  'kubikwurzel-geteilt': 'Du weißt jetzt: Die Kubikwurzel aus 27 ist 3 und nicht 27 : 3.',
  'wurzelexponent-ignoriert': 'Du achtest jetzt auf die kleine Zahl vor dem Wurzelzeichen.',
  'wurzel-nicht-fertig': 'Du suchst jetzt die größte Quadratzahl als Faktor.',
  'wurzel-teilweise-rest': 'Du teilst beim Zerlegen jetzt durch die Quadratzahl.',
  // Klasse 9, Kapitel 2 (ADR 0079)
  'quad-loesung-vergessen': 'Du denkst jetzt an beide Lösungen einer quadratischen Gleichung.',
  'quad-loesung-vorzeichen': 'Du achtest jetzt auf die Vorzeichen der beiden Lösungen.',
  'quad-negativ-geloest': 'Du weißt jetzt: Ein Quadrat ist nie negativ.',
  'quad-durch-x-geteilt': 'Du klammerst x jetzt aus und teilst nicht mehr durch x.',
  'nullprodukt-nicht-null': 'Du nutzt den Satz vom Nullprodukt jetzt nur bei einer 0 auf der anderen Seite.',
  'quad-ergaenzung-falsch': 'Du halbierst jetzt die Zahl vor x und quadrierst sie dann.',
  'quad-ergaenzung-einseitig': 'Du ergänzt jetzt auf beiden Seiten der Gleichung dieselbe Zahl.',
  'pq-vorzeichen': 'Du liest p und q jetzt mit ihren Vorzeichen ab.',
  'pq-nicht-normalform': 'Du bringst die Gleichung jetzt zuerst in die Normalform.',
  'pq-halbieren-vergessen': 'Du halbierst p jetzt in der Lösungsformel.',
  'pq-q-addiert': 'Du ziehst q unter der Wurzel jetzt ab.',
  'diskriminante-anzahl': 'Du liest die Anzahl der Lösungen jetzt an der Zahl unter der Wurzel ab.',
  'vieta-vorzeichen': 'Du weißt jetzt: Die Summe der Lösungen ist −p.',
  'vieta-verwechselt': 'Du hältst Summe und Produkt beim Satz von Vieta jetzt auseinander.',
  'wurzelgl-probe-fehlt': 'Du machst bei Wurzelgleichungen jetzt immer die Probe.',
  'wurzelgl-eine-seite': 'Du quadrierst jetzt beide Seiten der Gleichung.',
  'sach-negative-loesung': 'Du prüfst jetzt jede Lösung an der Frage der Aufgabe.',
  // Klasse 9, Kapitel 3 „Ähnlichkeit“ (ADR 0080)
  'aehnlich-addiert': 'Du nimmst beim Vergrößern jede Länge mal.',
  'flaeche-faktor-k': 'Du weißt jetzt: Beim Faktor 2 wird die Fläche viermal so groß.',
  'faktor-kehrwert': 'Du achtest jetzt auf die Richtung vom Original zum Bild.',
  'winkel-mitvergroessert': 'Du weißt jetzt: Beim Vergrößern bleiben die Winkel gleich.',
  'aehnlich-gleiche-form': 'Du prüfst jetzt die Seitenverhältnisse und nicht nur die Form.',
  'strahlensatz-abschnitt': 'Du nimmst bei den Parallelen jetzt die ganze Strecke ab S.',
  'strahlensatz-ohne-parallele': 'Du prüfst jetzt zuerst die Parallelen.',
  'ecken-falsch-zugeordnet': 'Du ordnest die Ecken jetzt nach gleichen Winkeln zu.',  // Klasse 9, Kapitel 4 „Satz des Pythagoras“ (ADR 0081)
  'pyth-wurzel-einzeln': 'Du addierst jetzt erst die Quadrate und ziehst dann die Wurzel.',
  'pyth-hypotenuse-falsch': 'Du suchst die Hypotenuse jetzt gegenüber vom rechten Winkel.',
  'pyth-kathete-addiert': 'Du ziehst bei einer gesuchten Kathete jetzt die Quadrate voneinander ab.',
  'pyth-verdoppelt': 'Du nimmst beim Quadrieren die Zahl jetzt mit sich selbst mal.',
  'pyth-wurzel-vergessen': 'Du ziehst am Ende jetzt noch die Wurzel.',
  'pyth-ohne-rechten-winkel': 'Du prüfst jetzt zuerst den rechten Winkel.',
  'pyth-ganze-grundseite': 'Du rechnest bei der Höhe jetzt mit der halben Grundseite.',
  'pyth-flaechendiagonale': 'Du rechnest für die Raumdiagonale jetzt zwei Schritte.',
  'pyth-koord-addiert': 'Du nimmst jetzt die Unterschiede der Koordinaten.',
  'pyth-satz-umkehrung': 'Du unterscheidest jetzt den Satz und seine Umkehrung.',
  // Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082)
  'par-scheitel-vorzeichen': 'Du achtest jetzt auf das Vorzeichen in der Klammer: (x − 3)² gehört zu d = 3.',
  'par-d-e-vertauscht': 'Du weißt jetzt: Die Zahl in der Klammer ist der x-Wert des Scheitels.',
  'par-a-breiter': 'Du weißt jetzt: Ein großes a macht die Parabel enger.',
  'par-minus-quadrat': 'Du rechnest jetzt zuerst x² und setzt dann das Minus davor.',
  'par-ergaenzung-abziehen': 'Du ziehst die Ergänzung jetzt gleich wieder ab.',
  'par-q-scheitel': 'Du bestimmst den Scheitel jetzt mit der Scheitelform.',
  'par-nullstelle-y': 'Du suchst die Nullstellen jetzt auf der x-Achse.',
  'par-schnitt-nur-x': 'Du gibst beim Schnittpunkt jetzt beide Koordinaten an.',
  'par-schnitt-einer': 'Du suchst jetzt alle Schnittpunkte.',
  'par-spitze': 'Du zeichnest die Parabel jetzt als runden Bogen.',
  'kreis-quadrat-doppelt': 'Du rechnest bei r² jetzt den Radius mal sich selbst.',
  'kreis-pi-quadriert': 'Du quadrierst jetzt nur den Radius und nicht π.',
  'kreis-anteil-vergessen': 'Du nimmst beim Kreisausschnitt jetzt nur den Anteil vom Kreis.',
  'kreis-anteil-180': 'Du teilst den Winkel jetzt durch 360°.',
  'kreis-radien-vergessen': 'Du zählst beim Umfang eines Kreisausschnitts jetzt die zwei Radien mit.',
  'kreisring-differenz': 'Du ziehst beim Kreisring jetzt die Flächen voneinander ab, nicht die Radien.',
  'kreis-wurzel-vergessen': 'Du ziehst für den Radius am Ende jetzt noch die Wurzel.',
  'kreis-u-durch-pi': 'Du weißt jetzt: Umfang durch π ist der Durchmesser.',
  'kreis-innere-linien': 'Du zählst beim Umfang jetzt nur den Rand außen.',
  'zyl-eine-grundflaeche': 'Du nimmst beim Zylinder jetzt beide Grundflächen.',
  'zyl-r-nicht-quadriert': 'Du nimmst für die Grundfläche jetzt r · r.',
  'zyl-mantel-durchmesser': 'Du machst das Mantelrechteck jetzt so lang wie den Umfang.',
  'pyr-drittel-vergessen': 'Du teilst beim Volumen der Pyramide jetzt durch 3.',
  'pyr-seitenhoehe-im-volumen': 'Du nimmst für das Volumen jetzt die Körperhöhe.',
  'pyr-koerperhoehe-im-mantel': 'Du nimmst für die Seitendreiecke jetzt die Seitenhöhe.',
  'pyr-dreieck-ganz': 'Du teilst beim Seitendreieck jetzt durch 2.',
  'pyr-ein-dreieck': 'Du nimmst jetzt alle Seitendreiecke.',
  'schraegbild-ellipse-kreis': 'Du zeichnest den Kreis im Schrägbild jetzt als Ellipse.',
  // Klasse 9, Kapitel 8 (ADR 0085)
  'pfad-addiert': 'Du nimmst entlang eines Pfades jetzt die Wahrscheinlichkeiten mal.',
  'pfade-multipliziert': 'Du addierst jetzt die Wahrscheinlichkeiten verschiedener Pfade.',
  'aeste-nicht-eins': 'Du weißt jetzt: Die Äste an einer Stelle ergeben zusammen 1.',
  'ohne-zuruecklegen-gleich': 'Du zählst jetzt nach jedem Ziehen ohne Zurücklegen eine Kugel weniger.',
  'zaehlprinzip-addiert': 'Du nimmst die Anzahlen der Stufen jetzt mal und addierst sie nicht.',
  'mindestens-n-mal-p': 'Du rechnest „mindestens einmal“ jetzt mit 1 minus „keinmal“.',
  'gegenereignis-falsch': 'Du nimmst für das Gegenereignis jetzt alle anderen Ergebnisse.',
  'stichprobe-unpassend': 'Du achtest jetzt darauf: Eine Stichprobe muss zur ganzen Gruppe passen.',
  'hochrechnen-vertauscht': 'Du nimmst beim Hochrechnen jetzt den Anteil der Stichprobe von der ganzen Gruppe.',
  // Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086)
  'trig-kathete-vertauscht': 'Du unterscheidest jetzt Gegenkathete und Ankathete vom Winkel aus.',
  'trig-bruch-umgedreht': 'Du schreibst jetzt die richtige Seite oben in den Bruch.',
  'trig-falsch-umgestellt': 'Du stellst die Gleichung jetzt richtig um, bevor du rechnest.',
  'trig-umkehr-vergessen': 'Du nimmst für den Winkel jetzt die Umkehrtaste.',
  'trig-bogenmass': 'Du stellst den Taschenrechner jetzt auf DEG.',
  'trig-ohne-rechten-winkel': 'Du suchst jetzt zuerst ein Dreieck mit rechtem Winkel.',
  'trig-hypotenuse-falsch': 'Du suchst die Hypotenuse jetzt gegenüber vom rechten Winkel.',
  'trig-zu-frueh-gerundet': 'Du rechnest jetzt mit genauen Zwischenergebnissen und rundest erst am Ende.',
  'trig-vorzeichen-quadrant': 'Du achtest am Einheitskreis jetzt auf das Vorzeichen.',
  'trig-zweiter-winkel': 'Du suchst bei der Sinusfunktion jetzt auch den zweiten Winkel.',
  'pot-negativ-vorzeichen': 'Du weißt jetzt: Ein negativer Exponent macht die Zahl nicht negativ.',
  'pot-kehrwert-vergessen': 'Du bildest bei einem negativen Exponenten jetzt den Kehrwert.',
  'pot-null': 'Du weißt jetzt: Hoch 0 ist 1.',
  'pot-exponenten-multipliziert': 'Du addierst die Exponenten jetzt beim Multiplizieren gleicher Basen.',
  'pot-exponenten-addiert': 'Du multiplizierst die Exponenten jetzt beim Potenzieren einer Potenz.',
  'pot-exponenten-dividiert': 'Du subtrahierst die Exponenten jetzt beim Dividieren gleicher Basen.',
  'pot-basen-multipliziert': 'Du lässt die gleiche Basis jetzt stehen.',
  'pot-ungleiche-basis': 'Du prüfst jetzt zuerst: gleiche Basis oder gleicher Exponent?',
  'pot-exponent-auch': 'Du lässt den gleichen Exponenten jetzt stehen.',
  'pot-vorzahl-nicht-potenziert': 'Du potenzierst jetzt jeden Faktor in der Klammer.',
  'pot-komma-richtung': 'Du verschiebst das Komma jetzt in die richtige Richtung.',
  'pot-bruch-exponent': 'Du liest einen Bruch als Exponent jetzt als Wurzel.',
  'pot-wurzel-vertauscht': 'Du weißt jetzt: Der Nenner im Exponenten ist der Wurzelexponent.',
  'pot-summe': 'Du wendest die Potenzgesetze jetzt nur bei Mal und Geteilt an.',
  // Klasse 10, Kapitel 3 (ADR 0088)
  'keg-hoehe-mantellinie': 'Du nimmst jetzt h_K für das Volumen und s für den Mantel.',
  'keg-drittel-vergessen': 'Du teilst beim Volumen des Kegels jetzt durch 3.',
  'keg-mantel-zwei-pi': 'Du rechnest den Mantel des Kegels jetzt mit π · r · s.',
  'keg-netz-winkel': 'Du rechnest den Winkel im Netz jetzt mit r geteilt durch s.',
  'keg-oeffnung-halb': 'Du verdoppelst jetzt den halben Winkel an der Spitze.',
  'kug-hochzahl': 'Du nimmst jetzt r³ für das Volumen und r² für die Oberfläche.',
  'kug-vier-drittel': 'Du rechnest das Volumen der Kugel jetzt mit 4⁄3.',
  'kug-wurzel-falsch': 'Du ziehst bei r³ jetzt die dritte Wurzel.',
  'kug-halbkugel-kreis': 'Du achtest bei der Halbkugel jetzt auf die Kreisfläche.',
  'kug-ein-kreis': 'Du rechnest die Oberfläche der Kugel jetzt mit 4 · π · r².',
  'dichte-vergessen': 'Du nimmst das Volumen jetzt mit der Dichte mal.',
  'cav-schief-anders': 'Du weißt jetzt: Schief gestapelt bleibt das Volumen gleich.',
  'hohlraum-addiert': 'Du ziehst den Hohlraum jetzt ab.',
  'streckenzug-netz': 'Du verfolgst den Streckenzug jetzt Fläche für Fläche im Netz.',
  'prozent-vergleich-grundwert': 'Du teilst jetzt durch den Vergleichswert.',
  // Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089).
  'exp-linear-gerechnet': 'Du nimmst jetzt in jedem Zeitschritt mal den Wachstumsfaktor.',
  'exp-abnahme-faktor': 'Du rechnest bei einer Abnahme jetzt mit einem Faktor unter 1.',
  'exp-mal-n': 'Du rechnest jetzt q hoch n und nicht q mal n.',
  'exp-rueckwaerts-mal': 'Du teilst beim Zurückrechnen jetzt durch den Faktor.',
  'exp-wurzel-geteilt': 'Du ziehst für den Faktor jetzt die n-te Wurzel.',
  'exp-schwelle-abgerundet': 'Du rundest bei „zum ersten Mal“ jetzt auf den vollen Zeitschritt auf.',
  'log-vertauscht': 'Du weißt jetzt: Der Logarithmus ist der Exponent.',
  'log-geteilt': 'Du suchst beim Logarithmus jetzt den Exponenten und teilst nicht.',
  'log-basis-wert': 'Du teilst jetzt den Logarithmus des Werts durch den Logarithmus der Basis.',
  'halbwert-linear': 'Du halbierst jetzt nach jeder Halbwertzeit den Rest.',
  'verdopplung-hundert-durch-p': 'Du weißt jetzt: Die Verdopplung kommt früher als nach 100 : p Schritten.',
  'linear-exponentiell-verwechselt': 'Du prüfst jetzt: Kommt immer gleich viel dazu, oder wird immer mit der gleichen Zahl malgenommen?',
  // Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090).
  'ungl-eine-grenze': 'Du schaust jetzt auf beide Nullstellen: Die Lösung hat zwei Grenzen.',
  'ungl-falsche-seite': 'Du schaust jetzt nach: Liegt die Parabel zwischen den Nullstellen über oder unter der x-Achse?',
  'par-mitte-nullstellen': 'Du nimmst für den Scheitel jetzt die Mitte der beiden Nullstellen: (x₁ + x₂) : 2.',
  'par-pq-aus-scheitelform': 'Du löst die Klammer jetzt erst auf und liest p und q dann ab.',
  'abstand-ohne-wurzel': 'Du ziehst beim Abstand jetzt am Ende die Wurzel.',
  'winkel-steigung-grad': 'Du rechnest den Winkel jetzt mit tan⁻¹ aus der Steigung aus.',
  // Klasse 10, Kapitel 6 (ADR 0091)
  'erw-ohne-einsatz': 'Du ziehst beim Erwartungswert jetzt am Ende den Einsatz ab.',
  'erw-ohne-wahrscheinlichkeit': 'Du nimmst jede Auszahlung jetzt mit ihrer Wahrscheinlichkeit mal.',
  'gleichzeitig-ein-pfad': 'Du rechnest bei zwei verschiedenen Farben jetzt beide Reihenfolgen.',
  'ohne-zuruecklegen-nur-zaehler': 'Du machst ohne Zurücklegen jetzt auch den Nenner um 1 kleiner.',
  'fair-gleiche-felder': 'Du prüfst ein Spiel mit Einsatz jetzt mit dem Erwartungswert.',
  'laplace-immer': 'Du zählst jetzt nur gleich wahrscheinliche Ergebnisse.',
  // Klasse 10, Kapitel 7 (ADR 0092)
  'muster-nur-zuwachs': 'Du denkst beim Term jetzt auch an die Plättchen von Anfang an.',
  'muster-vertauscht': 'Du schreibst vor das n jetzt die Zahl für den Zuwachs.',
  'muster-nur-erste-figur': 'Du prüfst einen Term jetzt mit mehreren Figuren.',
  'muster-proportional': 'Du rechnest bei einem Muster jetzt Schritt für Schritt weiter.',
};
export const fehlvorstellungen = {
  'begriffe-verwechselt': fv('Verwechselt Fachbegriffe oder Bezeichnungen (zum Beispiel Summand und Summe, Guthaben und Schulden).', 'Schau dir die Fachbegriffe noch einmal an: Was bedeutet welches Wort?'),
  'sub-kleiner-von-groesser': fv('Zieht in jeder Stelle die kleinere von der größeren Ziffer ab, statt zu tauschen.', 'Achte auf die Reihenfolge: Es wird immer die untere von der oberen Ziffer abgezogen. Geht das nicht, musst du tauschen.'),
  'sub-uebertrag-vergessen': fv('Tauscht richtig, berücksichtigt den Übertrag in der nächsten Stelle aber nicht.', 'Schau dir deine Überträge noch einmal an. Hast du sie in der nächsten Stelle mitgerechnet?'),
  'sub-addiert': fv('Addiert, statt zu subtrahieren.', 'Schau auf das Rechenzeichen: Hier wird abgezogen.'),
  'sub-klammerfehler': fv('Rechnet a − (b − c) statt a − b − c: Der zweite Subtrahend wird addiert.', 'Jede Zahl hinter einem Minus wird abgezogen. Prüfe, ob du eine davon addiert hast.'),
  'add-uebertrag-vergessen': fv('Addiert stellenweise, berücksichtigt den Übertrag aber nicht.', 'Schau dir deine Überträge noch einmal an. Hast du sie in der nächsten Stelle mitgerechnet?'),
  'add-subtrahiert': fv('Subtrahiert, statt zu addieren.', 'Schau auf das Rechenzeichen: Hier wird addiert.'),
  'stellenwert': fv('Verwechselt Stellenwerte (Einer, Zehner, Hunderter).', 'Prüfe die Stellen: Welche Ziffer steht bei den Einern, welche bei den Zehnern?'),
  'kopf-stellenwert': fv('Verrechnet sich beim Kopfrechnen um eine Stelle.', 'Prüfe die Stellen: Rechnest du mit Einern, Zehnern oder Hundertern?'),
  'ergaenzen-zu-viel': fv('Ergänzt jede Stelle einzeln bis zur vollen Zehn und erhält dadurch zu viel.', 'Nur die Einer werden bis 10 ergänzt. Alle anderen Stellen ergänzt du bis 9.'),
  'geschickt-nicht-ausgeglichen': fv('Rechnet mit der glatten Nachbarzahl, gleicht danach aber nicht aus.', 'Du hast mit einer glatten Zahl gerechnet. Jetzt musst du noch ausgleichen.'),
  'geschickt-falsch-ausgeglichen': fv('Gleicht nach dem Rechnen mit der glatten Nachbarzahl in die falsche Richtung aus.', 'Überlege: Hast du zu viel oder zu wenig gerechnet? In welche Richtung musst du ausgleichen?'),
  'ueberschlag-nicht-gerundet': fv('Rechnet genau, statt mit gerundeten Zahlen zu überschlagen.', 'Du hast genau gerechnet. Beim Überschlag rundest du zuerst und rechnest dann.'),
  'falsch-gerundet': fv('Rundet in die falsche Richtung, statt nach der Rundungsregel zu runden.', 'Schau auf die Ziffer rechts neben der Rundungsstelle: Bei 0 bis 4 wird abgerundet, bei 5 bis 9 aufgerundet.'),
  'probe-falsche-umkehr': fv('Wählt für die Probe nicht die Umkehraufgabe.', 'Die Probe macht die Rechnung rückgängig. Sie muss wieder zur ersten Zahl der Aufgabe führen.'),
  'klammer-ignoriert': fv('Rechnet von links nach rechts und beachtet die Klammer nicht.', 'Was in der Klammer steht, wird zuerst berechnet.'),
  'klammer-falsch-gesetzt': fv('Setzt die Klammer an die falsche Stelle.', 'Lies genau: Was soll zuerst zusammengefasst werden? Das gehört in die Klammer.'),
  'gesetz-auf-subtraktion': fv('Überträgt das Vertauschungs- oder Verbindungsgesetz auf die Subtraktion.', 'Die beiden Gesetze gelten für Plus und Mal, nicht für Minus und Geteilt. Rechne beide Seiten aus.'),
  'div-null-vergessen': fv('Lässt eine Null im Quotienten aus.', 'Passt der Divisor einmal nicht hinein, gehört an diese Stelle eine 0 ins Ergebnis.'),
  'div-stellenwert': fv('Irrt sich beim Stellenwert des Quotienten (eine Null zu viel oder zu wenig).', 'Prüfe mit einem Überschlag, wie viele Stellen dein Ergebnis haben muss.'),
  'div-rest-nicht-gedeutet': fv('Berechnet den Quotienten richtig, deutet den Rest aber nicht im Sachzusammenhang.', 'Deine Rechnung stimmt. Überlege jetzt, was mit dem Rest in dieser Situation passiert.'),
  'div-rest-vergessen': fv('Gibt den Rest nicht oder falsch an.', 'Prüfe den Rest: Was bleibt übrig, wenn du Ergebnis mal Divisor vom Dividenden abziehst?'),
  'div-vertauscht': fv('Vertauscht bei der Division die beiden Zahlen.', 'Beim Teilen darfst du die Zahlen nicht tauschen. Die erste Zahl wird geteilt.'),
  'div-falsche-rechenart': fv('Wählt statt der Division eine andere Rechenart.', 'Überlege: Wird hier gerecht verteilt oder in gleiche Gruppen aufgeteilt? Dann wird geteilt.'),
  'div-rest-zu-gross': fv('Lässt einen Rest stehen, der so groß wie der Divisor oder größer ist.', 'Der Rest muss kleiner sein als die Zahl, durch die du teilst. Passt sie noch einmal hinein?'),
  'div-einmaleins': fv('Irrt sich im kleinen Einmaleins.', 'Prüfe mit der Mal-Aufgabe: Ergebnis mal die zweite Zahl muss die erste Zahl ergeben.'),
  'teilbar-summe': fv('Erkennt nicht, dass die Summe zweier Vielfacher wieder ein Vielfaches ist.', 'Zerlege in Päckchen: Was passiert, wenn du zu vollen Päckchen weitere volle Päckchen legst?'),
  '1x1-nachbar': fv('Irrt sich im Einmaleins um eine Reihe (Ergebnis der Nachbaraufgabe).', 'Geh von einer Kernaufgabe aus, zum Beispiel 5 mal. Rechne dann eine Reihe weiter.'),
  '1x1-addiert': fv('Addiert, statt zu multiplizieren.', 'Schau auf das Zeichen ·. Hier wird mal gerechnet, nicht plus.'),
  '1x1-null': fv('Meint, eine Zahl mal 0 ergibt die Zahl selbst.', 'Stell dir 0 Päckchen vor. Wie viel ist dann darin?'),
  'div-durch-sich-selbst': fv('Meint, eine Zahl geteilt durch sich selbst ergibt 0.', 'Verteile 4 Äpfel an 4 Kinder. Wie viele bekommt jedes Kind?'),
  'sach-falsche-rechnung': fv('Wählt eine Rechnung, die nicht zur Situation passt.', 'Lies die Frage noch einmal: Was ist gesucht, und welche Rechnung passt dazu?'),
  'sach-unnoetige-angabe': fv('Verrechnet eine Angabe, die für die Frage nicht gebraucht wird.', 'Nicht jede Zahl im Text wird gebraucht. Welche Angaben gehören wirklich zur Frage?'),
  'mal-uebertrag-vergessen': fv('Multipliziert stellenweise, nimmt den Übertrag aber nicht in die nächste Stelle mit.', 'Schau dir deine Überträge an: Den Zehner aus einer Stelle musst du bei der nächsten Stelle dazurechnen.'),
  'mal-null-vergessen': fv('Übersieht eine Null im Faktor und lässt die Stelle im Ergebnis aus.', 'Auch die Null wird malgenommen. 0 mal eine Zahl ist 0, und die Stelle bleibt im Ergebnis stehen.'),
  'mal-nicht-eingerueckt': fv('Schreibt die Teilprodukte nicht stellengerecht untereinander.', 'Jedes Teilprodukt endet unter der Ziffer, mit der du gerade malnimmst. Prüfe mit einem Überschlag.'),
  'mal-stellenwert': fv('Irrt sich bei der Zahl der Nullen (Stellenwert) im Produkt.', 'Zähle die Nullen der Faktoren. Prüfe dann mit einer leichten Aufgabe ohne Nullen.'),
  'mal-zerlegung-halb': fv('Multipliziert beim Zerlegen nur einen Teil und addiert den anderen Teil einfach dazu.', 'Beide Teile müssen malgenommen werden. Schau dir das Malkreuz an.'),
  'punkt-vor-strich': fv('Rechnet von links nach rechts und beachtet „Punkt vor Strich“ nicht.', 'Mal und geteilt kommen vor plus und minus. Unterstreiche zuerst die Punktrechnung.'),
  'klammer-innen-aussen': fv('Löst eine Klammer in der Klammer in der falschen Reihenfolge auf.', 'Bei einer Klammer in der Klammer beginnst du ganz innen.'),
  'potenz-mal-exponent': fv('Rechnet bei einer Potenz Basis mal Exponent (2³ = 6).', 'Der Exponent sagt, wie oft die Basis malgenommen wird. 2³ ist 2 · 2 · 2.'),
  'potenz-vertauscht': fv('Vertauscht bei einer Potenz Basis und Exponent.', 'Die große Zahl ist die Basis. Die kleine Zahl oben sagt, wie oft sie vorkommt.'),
  'potenz-nullen': fv('Zählt bei einer Zehnerpotenz die Nullen falsch.', 'Der Exponent sagt, wie viele Nullen die Zehnerpotenz hat. 10³ = 1000 hat 3 Nullen.'),
  'verteilung-halb': fv('Multipliziert beim Ausmultiplizieren nur den ersten Summanden in der Klammer.', 'Jeder Teil in der Klammer wird mit der Zahl vor der Klammer malgenommen.'),
  'gesetz-auf-division': fv('Überträgt das Vertauschungs- oder Verbindungsgesetz auf die Division.', 'Beim Dividieren darfst du die Zahlen nicht tauschen und die Klammern nicht verschieben. Rechne beide Seiten aus.'),
  'muster-falsche-regel': fv('Setzt ein Zahlenmuster mit einer falschen Regel fort (zum Beispiel immer gleich viel dazu statt immer mal gleich viel).', 'Prüfe deine Regel an allen Zahlen des Musters, nicht nur an den ersten beiden.'),
  'sach-schritt-vergessen': fv('Führt nur einen von mehreren nötigen Rechenschritten aus.', 'Du bist noch nicht fertig: Es fehlt noch ein Rechenschritt.'),
  // Kapitel 1: Daten und Diagramme
  'strich-buendel-falsch': fv('Bündelt die Strichliste falsch: Der Querstrich steht nicht als fünfter Strich.', 'Schau dir deine Bündel an: Vier Striche stehen gerade, der fünfte geht quer darüber.'),
  'strich-buendel-als-vier': fv('Zählt ein Bündel der Strichliste als 4 statt als 5.', 'Zähle in einem Bündel auch den Querstrich mit. Ein Bündel sind 5 Striche.'),
  'liste-verzaehlt': fv('Verzählt sich beim Auszählen einer Liste um eins oder zwei.', 'Zähle noch einmal und streiche dabei jede Antwort ab, die du schon gezählt hast.'),
  'skala-einerschritte': fv('Zählt die Linien des Diagramms, statt die Zahlen an der Achse zu beachten.', 'Schau auf die Zahlen an der Achse: In welchen Schritten geht es von Linie zu Linie?'),
  'skala-zwischenwert': fv('Liest bei einem Wert zwischen zwei beschrifteten Linien die nächste beschriftete Zahl ab.', 'Das Ende liegt zwischen zwei Zahlen. Zähle die feinen Linien in den richtigen Schritten weiter.'),
  'bild-symbole-gezaehlt': fv('Zählt im Bilddiagramm die Bilder, ohne den Schlüssel zu beachten.', 'Lies den Schlüssel: Ein Bild steht nicht für 1, sondern für mehrere.'),
  'bild-halbes-symbol': fv('Wertet ein halbes Bild im Bilddiagramm als ganzes oder lässt es weg.', 'Schau genau hin: Ein halbes Bild zählt die Hälfte des Schlüssels.'),
  'diagramm-vertauscht': fv('Trägt Werte bei der falschen Säule ein (zwei Werte vertauscht).', 'Prüfe Säule für Säule: Gehört der Wert aus der Tabelle wirklich zu diesem Namen?'),
  'extrem-verwechselt': fv('Verwechselt den größten mit dem kleinsten Wert.', 'Lies die Frage noch einmal: Wird nach am meisten oder nach am wenigsten gefragt?'),
  'achse-abgeschnitten': fv('Lässt sich von einer Achse täuschen, die nicht bei 0 beginnt, und vergleicht nur die Höhe der Säulen.', 'Schau, bei welcher Zahl die Achse beginnt. Vergleiche die Zahlen, nicht nur die Höhe der Säulen.'),
  'einteilung-zu-fein': fv('Wählt eine Achseneinteilung mit viel zu kleinen Schritten.', 'Mit so kleinen Schritten wird die Achse sehr lang. Nimm größere Schritte.'),
  'einteilung-zu-grob': fv('Wählt eine Achseneinteilung, bei der Werte zwischen die Linien fallen.', 'Prüfe jeden Wert: Liegt er genau auf einer Linie?'),
  'einteilung-zu-kurz': fv('Wählt eine Achse, die vor dem größten Wert endet.', 'Prüfe den größten Wert: Passt seine Säule noch auf die Achse?'),
  'umfrage-unpassend': fv('Wählt eine Umfragefrage, deren Antworten sich nicht eindeutig zählen lassen.', 'Überlege: Kann jedes Kind genau eine von wenigen Antworten geben?'),
  'anteil-nicht-beachtet': fv('Vergleicht Anzahlen aus unterschiedlich großen Gruppen, ohne die Gruppengröße zu beachten.', 'Die Gruppen sind verschieden groß. Vergleiche, welcher Teil der Gruppe es jeweils ist.'),
  // Kapitel 2: Natürliche Zahlen (Nils, 2026-11-21)
  'null-platzhalter': fv('Lässt die Null als Platzhalter weg (dreitausendfünf wird 35 oder 305).', 'Prüfe jede Stelle: Wo nichts steht, gehört eine 0 hin.'),
  'zahl-nach-gehoer': fv('Schreibt eine Zahl so, wie sie gesprochen wird (dreihundertfünf wird 3005).', 'Schreibe die Zahl in die Stellenwerttafel: Jede Stelle bekommt genau eine Ziffer.'),
  'tafel-verrutscht': fv('Trägt Ziffern in die falsche Spalte der Stellenwerttafel ein.', 'Beginne ganz rechts bei den Einern und gehe Spalte für Spalte nach links.'),
  'vergleich-erste-ziffer': fv('Hält die Zahl mit der größeren ersten Ziffer für größer, ohne auf die Zahl der Stellen zu achten.', 'Zähle zuerst die Stellen. Die Zahl mit mehr Stellen ist größer.'),
  'zeichen-verwechselt': fv('Verwechselt die Zeichen < und >.', 'Die Spitze des Zeichens zeigt immer zur kleineren Zahl.'),
  // Version 0.65 (Audit aus Schülersicht): Der Hinweis der bisherigen Kennung passte bei diesen Aufgaben nicht.
  'reihenfolge-umgekehrt': fv('Ordnet richtig, aber in umgekehrter Reihenfolge.', 'Lies den Auftrag noch einmal: Womit sollst du beginnen?'),
  'strahl-gespiegelt': fv('Zählt am Zahlenstrahl in die falsche Richtung und trifft den gespiegelten Strich.', 'Schau, bei welchem beschrifteten Strich du anfängst und in welche Richtung du zählst.'),
  'strahl-zu-grob': fv('Liest am Zahlenstrahl nur den beschrifteten Strich ab und lässt die feinen Schritte weg.', 'Der Pfeil steht nicht auf einem beschrifteten Strich. Zähle die kleinen Schritte dazu.'),
  'kuerzen-subtrahiert': fv('Zieht beim Kürzen ab oder zählt dazu, statt Zähler und Nenner zu teilen.', 'Beim Kürzen teilst du Zähler und Nenner durch dieselbe Zahl. Abziehen ändert den Wert.'),
  'ergaenzen-addiert': fv('Addiert die beiden Zahlen, statt zu bestimmen, was bis zum Ziel fehlt.', 'Gesucht ist, was noch fehlt. Rechne vom kleineren Bruch zum größeren.'),
  'strahl-ganzes': fv('Zählt am Zahlenstrahl alle Abstände des ganzen Strahls statt nur die von 0 bis 1.', 'Der Nenner zählt nur die Abstände von 0 bis 1.'),
  'ganzes-mehrere-figuren': fv('Nimmt mehrere Figuren zusammen als ein Ganzes.', 'Ein Ganzes ist eine Figur. Zähle die Teile von einer Figur: Das ist der Nenner.'),
  'koerper-unvollstaendig-gezaehlt': fv('Zählt Ecken, Kanten oder Flächen eines Körpers nicht vollständig oder doppelt.', 'Zähle der Reihe nach: erst unten, dann oben, dann dazwischen. Hake jedes Teil in Gedanken ab.'),
  'mantel-streifen': fv('Bestimmt die Länge der Mantelfläche im Netz falsch.', 'Der Streifen der Mantelfläche ist so lang wie alle Grundkanten zusammen.'),
  'netz-kleben': fv('Zählt beim Zusammenkleben eines Netzes die falschen Kanten.', 'Zähle alle Kanten des Körpers. Ziehe die Faltkanten ab, die im Netz schon zusammenhängen.'),
  'netz-ansicht-verwechselt': fv('Verwechselt das Netz eines Körpers mit seiner Ansicht.', 'Ein Netz entsteht, wenn du den Körper aufschneidest und flach hinlegst. Eine Ansicht ist nur der Blick von einer Seite.'),
  'zahlbereich-falsch': fv('Ordnet eine Zahl einem falschen Zahlbereich zu.', 'Natürliche Zahlen sind 0, 1, 2, 3 und so weiter. Ganze Zahlen haben kein Komma und keinen Bruch, dürfen aber negativ sein.'),
  'unterschied-addiert': fv('Addiert zwei Werte, obwohl nach dem Unterschied gefragt ist.', 'Gefragt ist der Unterschied. Rechne: größerer Wert minus kleinerer Wert.'),
  'nachbar-verwechselt': fv('Verwechselt Vorgänger und Nachfolger.', 'Der Vorgänger kommt direkt vor der Zahl, der Nachfolger direkt danach.'),
  'strahl-einerschritte': fv('Bestimmt die Schrittweite am Zahlenstrahl nicht richtig: zählt jeden Strich als 1 oder zählt die Teilstriche statt der Schritte dazwischen.', 'Schau auf zwei beschriftete Striche: Wie viele Schritte liegen dazwischen, und wie groß ist dann ein Schritt?'),
  'million-milliarde': fv('Verwechselt Tausender, Millionen und Milliarden.', 'Zähle die Dreierblöcke von rechts: Einer, Tausender, Millionen, Milliarden.'),
  'dreierblock-vergessen': fv('Lässt einen Dreierblock aus oder füllt ihn nicht mit Nullen auf.', 'Jeder Block hat drei Ziffern. Fehlt etwas, kommen Nullen hinein.'),
  'runden-fuenf-ab': fv('Rundet bei der Ziffer 5 ab statt auf.', 'Schau auf die Ziffer rechts neben der Rundungsstelle: Bei 5 wird schon aufgerundet.'),
  'runden-falsche-stelle': fv('Rundet auf eine andere Stelle als verlangt.', 'Lies noch einmal: Auf welche Stelle soll gerundet werden?'),
  'runden-ziffern-stehen': fv('Lässt die Ziffern rechts von der Rundungsstelle stehen, statt Nullen zu schreiben.', 'Rechts von der Rundungsstelle stehen nach dem Runden nur Nullen.'),
  'runden-kette': fv('Rundet in mehreren Schritten nacheinander (1449 erst auf 1450, dann auf 1500).', 'Runde in einem Schritt. Es zählt nur die Ziffer direkt rechts neben der Rundungsstelle.'),
  'runden-uebertrag': fv('Vergisst beim Aufrunden den Übertrag, wenn an der Rundungsstelle eine 9 steht.', 'An der Rundungsstelle steht eine 9. Wird sie um 1 größer, ändert sich auch die Stelle links davon.'),
  'schaetzen-nicht-hochgerechnet': fv('Zählt beim Schätzen nur ein Feld und rechnet nicht auf alle Felder hoch.', 'Du hast ein Feld gezählt. Wie viele Felder hat das ganze Bild?'),
  'schaetzen-addiert': fv('Addiert beim Schätzen die Anzahl im Feld und die Zahl der Felder, statt zu multiplizieren.', 'In jedem Feld sind ungefähr gleich viele. Nimm die Anzahl im Feld mal die Zahl der Felder.'),
  'gezaehlt-geschaetzt': fv('Unterscheidet nicht zwischen gezählten, gerundeten und geschätzten Angaben.', 'Überlege: Hat hier jemand alles einzeln gezählt, oder ist die Zahl nur ungefähr?'),
  'dual-zehnerwerte': fv('Liest eine Zahl im Zweiersystem mit den Stellenwerten 1, 10, 100 des Zehnersystems.', 'Im Zweiersystem sind die Stellen von rechts 1, 2, 4, 8 und 16 wert.'),
  'dual-gerade-werte': fv('Nimmt im Zweiersystem die Stellenwerte 2, 4, 6, 8 statt zu verdoppeln.', 'Die Stellenwerte verdoppeln sich: 1, 2, 4, 8, 16.'),
  'dual-ziffer': fv('Schreibt im Zweiersystem eine Ziffer größer als 1.', 'Im Zweiersystem gibt es nur 0 und 1. Passt ein Stellenwert, schreibst du 1, sonst 0.'),
  'dual-umgedreht': fv('Liest oder schreibt die Stellen im Zweiersystem in umgekehrter Reihenfolge.', 'Die Stelle mit dem Wert 1 steht ganz rechts, wie die Einer im Zehnersystem.'),
  'roemisch-nur-addiert': fv('Zählt bei römischen Zahlzeichen alle Zeichen zusammen und beachtet nicht, dass ein kleineres Zeichen links abgezogen wird (IX wird 11).', 'Steht ein kleineres Zeichen links vor einem größeren, wird es abgezogen.'),
  'roemisch-vier-gleiche': fv('Schreibt vier gleiche römische Zeichen hintereinander (IIII statt IV).', 'Höchstens drei gleiche Zeichen stehen hintereinander. Für 4 und 9 ziehst du ab.'),
  'roemisch-falsch-abgezogen': fv('Zieht bei römischen Zahlzeichen ein Zeichen ab, das man nicht abziehen darf (IC für 99, VX für 5).', 'Abgezogen wird nur I vor V und X, X vor L und C, C vor D und M.'),
  'roemisch-zeichen-verwechselt': fv('Verwechselt die Werte der römischen Zeichen (L und C, D und M, V und X) oder zählt die Zeichen, statt ihre Werte zusammenzurechnen.', 'Jedes Zeichen hat einen Wert. Schau im Merkzettel nach und rechne die Werte zusammen.'),
  // Kapitel 5: Geometrische Grundbegriffe und ebene Figuren (Nils, 2026-11-21)
  'gerade-begrenzt': fv('Verwechselt Strecke, Strahl und Gerade oder hält eine Gerade für begrenzt.', 'Eine Strecke hat zwei Endpunkte, ein Strahl einen Anfangspunkt, eine Gerade hat kein Ende.'),
  'laenge-kaestchen': fv('Zählt Kästchen und gibt sie als Zentimeter an (oder umgekehrt).', 'Im Heft sind 2 Kästchen 1 cm lang. Ein Kästchen ist 5 mm lang.'),
  'lineal-nicht-null': fv('Liest am Lineal nur das Ende der Strecke ab, obwohl sie nicht bei 0 beginnt.', 'Schau auf den Anfang der Strecke: Bei welcher Zahl liegt er am Lineal?'),
  'einheit-mm-cm': fv('Rechnet Zentimeter und Millimeter falsch um.', 'Ein Zentimeter sind 10 Millimeter. Rechne zuerst alles in Millimeter um.'),
  'senkrecht-lotrecht': fv('Meint, „senkrecht“ heißt von oben nach unten, und erkennt rechte Winkel in schräger Lage nicht.', 'Senkrecht zueinander heißt: Die Linien bilden einen rechten Winkel. Dreh das Blatt in Gedanken.'),
  'parallel-gleichlang': fv('Hält Linien nur für parallel, wenn sie gleich lang sind oder genau untereinander liegen, oder hält Linien für parallel, die sich im Bild nur nicht treffen.', 'Parallele Linien haben überall den gleichen Abstand. Verlängere sie in Gedanken.'),
  'senkrecht-parallel-verwechselt': fv('Verwechselt die Begriffe senkrecht und parallel.', 'Senkrecht: Die Linien bilden einen rechten Winkel. Parallel: Die Linien haben überall den gleichen Abstand.'),
  'koord-vertauscht': fv('Vertauscht im Koordinatensystem die beiden Koordinaten (erst nach oben, dann nach rechts).', 'Die erste Zahl sagt, wie weit es nach rechts geht. Die zweite Zahl sagt, wie weit es nach oben geht.'),
  'koord-ab-eins': fv('Beginnt im Koordinatensystem bei 1 statt bei 0 zu zählen und landet ein Kästchen daneben.', 'Die Achsen beginnen bei 0. Zähle die Schritte, nicht die Linien.'),
  'abstand-schraeg': fv('Misst den Abstand zu einer Geraden schräg statt auf der Senkrechten.', 'Der Abstand ist der kürzeste Weg. Er steht immer senkrecht auf der Geraden.'),
  'spiegel-verschoben': fv('Verschiebt die Figur auf die andere Seite der Achse, statt sie zu spiegeln.', 'Beim Spiegeln wird die Figur umgeklappt. Was nah an der Achse liegt, bleibt nah an der Achse.'),
  'spiegel-abstand': fv('Setzt den Bildpunkt in einem anderen Abstand zur Symmetrieachse als den Punkt.', 'Zähle die Kästchen vom Punkt bis zur Achse. Genauso weit geht es auf der anderen Seite.'),
  'diagonale-als-achse': fv('Hält die Diagonale eines Rechtecks oder eine Linie durch ein Parallelogramm für eine Symmetrieachse.', 'Falte in Gedanken an der Linie. Liegen beide Hälften genau aufeinander?'),
  'punkt-achsen-verwechselt': fv('Verwechselt Achsensymmetrie (umklappen) und Punktsymmetrie (halbe Drehung).', 'Achsensymmetrisch: umklappen an einer Linie. Punktsymmetrisch: eine halbe Drehung um einen Punkt.'),
  'sonderfall-uebersehen': fv('Sieht nicht, dass ein Quadrat auch ein Rechteck ist (oder eine Raute auch ein Parallelogramm).', 'Prüfe die Eigenschaften: Hat die Figur alles, was die andere Figur braucht?'),
  'lage-prototyp': fv('Erkennt eine Figur nur in der gewohnten Lage (ein gedrehtes Quadrat gilt als Raute).', 'Dreh das Blatt in Gedanken. Die Figur bleibt dieselbe.'),
  'viereck-eigenschaft': fv('Ordnet einem Viereck Eigenschaften zu, die es nicht hat, oder verwechselt die Namen der Vierecke.', 'Prüfe der Reihe nach: Welche Seiten sind parallel? Welche sind gleich lang? Gibt es rechte Winkel?'),
  // Kapitel 6: Größen und Sachaufgaben (ADR 0033)
  'umrechnungszahl': fv('Wandelt mit der falschen Umrechnungszahl um (100 statt 1000, 100 statt 60).', 'Welche Umrechnungszahl gehört zu diesen beiden Einheiten? Schau auf den Merkzettel.'),
  'umrechnungsrichtung': fv('Rechnet beim Umwandeln in die falsche Richtung (teilt, statt malzunehmen, oder umgekehrt).', 'Ist die neue Einheit kleiner? Dann wird die Zahl davor größer.'),
  'zeit-zehnersystem': fv('Rechnet bei der Zeit wie im Zehnersystem (1 h als 100 min, 50 min und 20 min als 70 min ohne neue Stunde).', 'Eine Stunde hat 60 Minuten, nicht 100. Rechne bis zur vollen Stunde und dann weiter.'),
  'zeitpunkt-zeitspanne': fv('Verwechselt Zeitpunkt und Zeitspanne oder rechnet in die falsche Richtung auf der Zeitleiste.', 'Ein Zeitpunkt sagt wann, eine Zeitspanne sagt wie lange. Was ist hier gefragt?'),
  'komma-falsch-gelesen': fv('Liest die Stellen nach dem Komma falsch (3,5 € als 3 € 5 ct, 1,5 km als 1 km 5 m).', 'Was bedeuten die Ziffern nach dem Komma? Schreibe die Größe mit zwei Einheiten.'),
  'masszahlen-addiert': fv('Verrechnet die Zahlen verschiedener Einheiten, ohne umzuwandeln (2 m und 50 cm als 52).', 'Die Einheiten sind verschieden. Wandle zuerst in dieselbe Einheit um.'),
  'einheit-fehlt': fv('Gibt die Einheit nicht an oder wählt eine Einheit, die nicht zur Größe passt.', 'Zu einer Größe gehört eine Einheit. Welche passt hier?'),
  'massstab-verkehrt': fv('Rechnet beim Maßstab in die falsche Richtung (teilt, wo malgenommen wird, oder umgekehrt).', 'Schau auf den Maßstab: Welche Zahl steht für das Bild, welche für die Wirklichkeit? Passt dein Ergebnis dazu?'),
  'massstab-einheit': fv('Rechnet mit dem Maßstab richtig, wandelt das Ergebnis aber nicht oder falsch um.', 'Dein Ergebnis steht noch in der Einheit der Karte. Wandle es in die gefragte Einheit um.'),
  'groesse-ohne-vorstellung': fv('Hat keine tragfähige Vorstellung von der Größe und wählt eine unpassende Einheit oder Zahl.', 'Vergleiche mit etwas, das du kennst: Eine Tür ist 2 m hoch, eine Tafel Schokolade wiegt 100 g.'),
  'vergleich-nicht-genutzt': fv('Nennt beim Schätzen nur die Vergleichsgröße oder nur, wie oft sie hineinpasst.', 'Wie oft passt die Vergleichsgröße hinein? Rechne dann mal.'),
  'sach-frage-verfehlt': fv('Rechnet richtig, beantwortet aber nicht die gestellte Frage (nennt ein Zwischenergebnis oder eine andere Größe).', 'Lies die Frage noch einmal. Was genau ist gesucht?'),
  'rueckgeld-preis': fv('Nennt beim Rückgeld den Preis oder zählt zusammen, statt abzuziehen.', 'Rückgeld ist das, was übrig bleibt: der gegebene Betrag minus der Preis.'),
  // Kapitel 7: Kreis und Winkel (ADR 0034)
  'radius-durchmesser': fv('Verwechselt Radius und Durchmesser und nimmt das Doppelte oder die Hälfte.', 'Der Radius geht vom Mittelpunkt bis zur Kreislinie. Der Durchmesser geht durch den Mittelpunkt von Kreislinie zu Kreislinie.'),
  'kreis-mittelpunkt': fv('Zeichnet den Kreis nicht um den verlangten Mittelpunkt oder misst den Radius nicht vom Mittelpunkt aus.', 'Die Zirkelspitze gehört in den Mittelpunkt. Jeder Punkt der Kreislinie ist gleich weit davon entfernt.'),
  'winkel-schenkellaenge': fv('Hält einen Winkel für größer, weil seine Schenkel länger sind oder sein Bogen größer gezeichnet ist.', 'Die Größe eines Winkels hängt nicht von der Länge der Schenkel ab. Schau, wie weit sich die Schenkel öffnen.'),
  'winkel-bezeichnung': fv('Liest die Bezeichnung eines Winkels falsch (Scheitel nicht in der Mitte von ∢ASB, Scheitel und Schenkel verwechselt).', 'Der Scheitel ist der Punkt, in dem beide Schenkel beginnen. In einem Winkelnamen aus drei Buchstaben steht er in der Mitte.'),
  'winkelart-grenze': fv('Ordnet einen Winkel der falschen Winkelart zu, vor allem an den Grenzen 90° und 180°.', 'Vergleiche mit 90° und 180°. Spitz ist kleiner als 90°, stumpf liegt zwischen 90° und 180°.'),
  'gestreckt-kein-winkel': fv('Hält einen gestreckten Winkel oder einen Vollwinkel nicht für einen Winkel.', 'Auch 180° und 360° sind Winkel. Die Schenkel bilden dann eine Gerade oder liegen aufeinander.'),
  'rechter-winkel-lage': fv('Erkennt einen rechten Winkel nur, wenn ein Schenkel waagerecht liegt.', 'Dreh das Bild in Gedanken. Ein rechter Winkel bleibt ein rechter Winkel.'),
  'winkel-ohne-stuetze': fv('Schätzt einen Winkel deutlich daneben, ohne mit dem rechten Winkel zu vergleichen.', 'Vergleiche mit einem rechten Winkel: Ist der Winkel kleiner oder größer als 90°? Um wie viel ungefähr?'),
  'skala-falsch': fv('Liest am Geodreieck die falsche Skala ab und erhält 180° minus den Winkel.', 'Lies auf der Skala ab, die auf dem einen Schenkel bei 0 beginnt. Passt die Zahl zu spitz oder stumpf?'),
  'geodreieck-angelegt': fv('Legt das Geodreieck falsch an: Der Nullpunkt liegt nicht auf dem Scheitel, oder die lange Seite liegt nicht auf einem Schenkel.', 'Der Nullpunkt gehört genau auf den Scheitel. Die lange Seite liegt genau auf einem Schenkel.'),
  'ueberstumpf-klein': fv('Gibt bei einem überstumpfen Winkel den kleinen Winkel an und rechnet nicht 360° minus.', 'Der Bogen zeigt den großen Winkel. Miss den kleinen Winkel und rechne 360° minus.'),
  'gradnetz-vertauscht': fv('Vertauscht im Gradnetz Breite und Länge.', 'Zuerst kommt die Breite: Wie weit nördlich oder südlich vom Äquator? Dann kommt die Länge.'),
  'gradnetz-richtung': fv('Verwechselt im Gradnetz Nord und Süd oder Ost und West.', 'Nördlich vom Äquator heißt N, südlich heißt S. Östlich vom Längengrad 0° heißt O, westlich heißt W.'),
  'dreieck-sonderfall': fv('Sieht nicht, dass ein gleichseitiges Dreieck auch gleichschenklig ist.', 'Prüfe die Eigenschaft: Hat das Dreieck mindestens zwei gleich lange Seiten?'),
  'dreieck-art': fv('Teilt ein Dreieck falsch ein oder verwechselt die Einteilung nach Seiten mit der nach Winkeln.', 'Prüfe der Reihe nach: Welche Seiten sind gleich lang? Gibt es einen rechten oder einen stumpfen Winkel?'),
  'winkelsumme': fv('Rechnet im Dreieck mit einer falschen Winkelsumme (zum Beispiel 360°).', 'In jedem Dreieck ergeben die drei Winkel zusammen 180°.'),
  // Kapitel 8 „Flächeninhalt und Umfang“ (Grilling mit Nils, 2026-11-22)
  'umfang-flaeche-verwechselt': fv('Verwechselt Umfang und Flächeninhalt: rechnet den einen, wenn der andere gefragt ist.', 'Der Flächeninhalt sagt, wie viel Platz die Fläche hat. Der Umfang ist die Länge des Randes einmal ganz herum.'),
  'gleicher-umfang-gleiche-flaeche': fv('Meint, dass Figuren mit gleichem Umfang auch gleich großen Flächeninhalt haben (oder umgekehrt).', 'Zähle bei beiden Figuren nach. Ein langes, schmales Rechteck kann denselben Umfang haben wie ein Quadrat und trotzdem viel kleiner sein.'),
  'umfang-halb': fv('Rechnet beim Umfang nur a + b statt 2 · a + 2 · b und vergisst die beiden anderen Seiten.', 'Ein Rechteck hat vier Seiten. Zwei sind a lang, zwei sind b lang.'),
  'randkaestchen-gezaehlt': fv('Zählt beim Umfang die Kästchen am Rand statt der Kästchenseiten auf dem Rand.', 'Fahre mit dem Finger auf dem Rand entlang und zähle die Kästchenseiten. An einer Ecke zählen zwei Seiten.'),
  'flaecheneinheit-laenge': fv('Verwechselt Längen- und Flächeneinheiten: cm beim Flächeninhalt oder cm² beim Umfang.', 'Ein Flächeninhalt hat eine Flächeneinheit, zum Beispiel cm², m² oder ha. Ein Umfang ist eine Länge, zum Beispiel cm.'),
  'umrechnungszahl-flaeche': fv('Wandelt Flächeneinheiten mit der Umrechnungszahl 10 oder 1000 um statt mit 100.', 'Bei Flächen ist die Umrechnungszahl 100: 1 cm² sind 100 mm², 1 m² sind 100 dm².'),
  'einheiten-gemischt-multipliziert': fv('Multipliziert Seiten in verschiedenen Einheiten, ohne umzuwandeln (2 m · 50 cm = 100).', 'Die Seiten haben verschiedene Einheiten. Wandle zuerst beide in dieselbe Einheit um.'),
  'innere-linie-im-umfang': fv('Zählt bei zusammengesetzten Figuren Linien im Inneren zum Umfang.', 'Der Umfang ist nur der äußere Rand. Die Linien, mit denen du zerlegt hast, gehören nicht dazu.'),
  'teilflaeche-doppelt': fv('Zählt beim Zerlegen eine Teilfläche doppelt oder lässt eine weg.', 'Färbe oder nummeriere jede Teilfläche. Jede wird genau einmal gezählt.'),
  'loch-nicht-abgezogen': fv('Zieht bei einer Figur mit Loch das Loch nicht vom Flächeninhalt ab.', 'Rechne zuerst die ganze Fläche aus. Ziehe dann das Loch ab.'),
  // Kapitel 9 „Brüche und Dezimalzahlen“ (Grilling mit Nils, 2026-11-22)
  'bruch-vertauscht': fv('Vertauscht Zähler und Nenner.', 'Der Nenner steht unten und nennt alle Teile. Der Zähler steht oben und zählt die gemeinten Teile.'),
  'bruch-teil-zu-rest': fv('Vergleicht die gefärbten Teile mit den ungefärbten statt mit allen Teilen (3 von 8 gefärbt als drei Fünftel).', 'Zähle für den Nenner alle Teile des Ganzen, die gefärbten und die weißen.'),
  'bruch-ungleiche-teile': fv('Zählt ungleich große Teile als Bruchteil.', 'Ein Bruch braucht gleich große Teile. Schau genau hin: Sind alle Teile gleich groß?'),
  'bruch-nenner-groesse': fv('Hält den Bruch mit dem größeren Nenner für größer (ein Achtel größer als ein Viertel).', 'Bei mehr Teilen wird jedes Teil kleiner. Stell dir eine Pizza für 4 und eine für 8 Kinder vor.'),
  'bruchteil-zaehler-vergessen': fv('Teilt beim Bruchteil einer Größe nur durch den Nenner und nimmt nicht mit dem Zähler mal.', 'Du hast erst einen Teil. Wie viele Teile sind gemeint? Nimm mit dem Zähler mal.'),
  'bruch-ganzes-teil': fv('Verwechselt das Ganze mit dem Teil oder rechnet in die falsche Richtung.', 'Was ist gegeben: das Ganze oder ein Anteil davon? Lies noch einmal, wonach gefragt ist.'),
  'dezimal-wie-natuerlich': fv('Liest die Nachkommastellen wie eine natürliche Zahl (0,15 größer als 0,5, weil 15 größer als 5 ist).', 'Vergleiche Stelle für Stelle: zuerst die Zehntel, dann die Hundertstel.'),
  'dezimal-stelle': fv('Verwechselt die Stellen nach dem Komma (0,5 als fünf Hundertstel, 0,05 als fünf Zehntel).', 'Die erste Stelle nach dem Komma sind die Zehntel, die zweite die Hundertstel.'),
  'dezimal-endnull': fv('Meint, eine Null am Ende ändere den Wert der Dezimalzahl (0,50 größer als 0,5).', '0,5 und 0,50 sind gleich viel: 5 Zehntel sind 50 Hundertstel.'),
  'bruch-als-komma': fv('Schreibt Zähler und Nenner einfach mit Komma hintereinander (ein Viertel als 0,4 oder 1,4).', 'Wie viele Zehntel oder Hundertstel sind es? Erst dann kannst du die Dezimalzahl schreiben.'),
  // Klasse 6, Kapitel 1 „Brüche“ (Grilling mit Nils, 2026-11-24)
  'erweitern-nur-ein-teil': fv('Erweitert oder kürzt nur den Zähler oder nur den Nenner.', 'Zähler und Nenner gehören zusammen. Rechne bei beiden mit derselben Zahl.'),
  'erweitern-addiert': fv('Zählt beim Erweitern dieselbe Zahl zu Zähler und Nenner dazu, statt malzunehmen (aus drei Vierteln werden fünf Sechstel).', 'Beim Erweitern nimmst du Zähler und Nenner mit derselben Zahl mal. Dazuzählen ändert den Wert.'),
  'erweitern-kuerzen-verwechselt': fv('Verwechselt Erweitern und Kürzen oder rechnet in die falsche Richtung.', 'Erweitern heißt malnehmen: Die Zahlen werden größer. Kürzen heißt teilen: Die Zahlen werden kleiner.'),
  'kuerzen-nicht-vollstaendig': fv('Kürzt nicht vollständig: Zähler und Nenner haben noch einen gemeinsamen Teiler.', 'Prüfe noch einmal: Lassen sich Zähler und Nenner noch durch dieselbe Zahl teilen?'),
  'bruch-nur-zaehler-verglichen': fv('Vergleicht Brüche über einzelne Zahlen (nur die Zähler oder nur die Nenner), statt auf die Größe der Teile und ihre Anzahl zu achten.', 'Schau auf beide Zahlen: Der Nenner sagt, wie groß die Teile sind. Der Zähler sagt, wie viele es sind.'),
  'gemischt-umwandeln': fv('Wandelt gemischte Zahl und Bruch falsch um: schreibt die Ziffern nebeneinander oder zählt die Ganzen nur zum Zähler dazu.', 'Ein Ganzes hat so viele Teile, wie der Nenner sagt. Rechne die Ganzen zuerst in solche Teile um.'),
  'bruchstrahl-striche': fv('Zählt am Zahlenstrahl die Teilstriche statt der Abstände und nennt deshalb einen falschen Nenner.', 'Zähle die Abstände von 0 bis 1, nicht die Striche. So viele Teile hat das Ganze.'),
  // Klasse 6, Kapitel 2 (ADR 0038)
  'bruch-add-zaehler-nenner': fv('Addiert oder subtrahiert Zähler und Nenner getrennt (ein Halbes plus ein Drittel als zwei Fünftel).', 'Der Nenner sagt nur, wie groß die Teile sind. Er wird nicht mitgerechnet. Sind die Brüche gleichnamig?'),
  'bruch-add-ungleichnamig': fv('Addiert oder subtrahiert die Zähler, ohne die Brüche vorher gleichnamig zu machen, oder erweitert dabei nur den Nenner.', 'Die Teile sind verschieden groß. Erweitere zuerst so, dass beide Brüche denselben Nenner haben.'),
  'bruch-mal-nenner-mit': fv('Nimmt beim Vervielfachen auch den Nenner mit der Zahl mal (dreimal zwei Fünftel als sechs Fünfzehntel).', 'Die Teile bleiben gleich groß, es werden nur mehr. Nimm nur den Zähler mal.'),
  'bruch-mal-wie-plus': fv('Überträgt die Regel vom Addieren auf das Multiplizieren: macht gleichnamig und multipliziert nur die Zähler, oder addiert statt zu multiplizieren.', 'Beim Malnehmen brauchst du keinen gemeinsamen Nenner: Zähler mal Zähler und Nenner mal Nenner.'),
  'bruch-teilen-nenner-geteilt': fv('Teilt beim Dividieren durch eine Zahl den Nenner oder nimmt den Zähler mal, statt den Zähler zu teilen oder den Nenner malzunehmen.', 'Beim Teilen wird jeder Anteil kleiner. Teile den Zähler, oder nimm den Nenner mal.'),
  'bruch-kehrwert': fv('Bildet beim Dividieren keinen Kehrwert, den Kehrwert vom falschen Bruch oder von beiden Brüchen.', 'Nur der Bruch hinter dem Geteiltzeichen wird umgedreht. Dann wird malgenommen.'),
  'gemischt-getrennt-mal': fv('Multipliziert oder dividiert bei gemischten Zahlen die Ganzen und die Bruchteile getrennt.', 'Wandle die gemischte Zahl zuerst in einen Bruch um. Rechne erst dann.'),
  'gemischt-kleiner-von-groesser': fv('Zieht bei gemischten Zahlen den kleineren Bruchteil vom größeren ab, statt ein Ganzes umzuwandeln.', 'Der Bruch reicht nicht zum Abziehen. Wandle ein Ganzes in Bruchteile um.'),
  'mal-macht-groesser': fv('Meint, Multiplizieren vergrößert immer und Dividieren verkleinert immer.', 'Die Hälfte von etwas ist weniger. Malnehmen mit einem Bruch unter 1 macht kleiner, Teilen durch ihn macht größer.'),
  // Klasse 7, Kapitel 1 „Rationale Zahlen“ (Grilling mit Nils, 2026-11-24, ADR 0043)
  'negativ-groesser': fv('Hält bei negativen Zahlen die mit dem größeren Betrag für größer (−8 > −3).', 'Schau auf die Zahlengerade: Die Zahl weiter links ist kleiner. Bei −8 ist es kälter als bei −3.'),
  'betrag-gegenzahl': fv('Verwechselt Betrag und Gegenzahl oder gibt einen negativen Betrag an.', 'Der Betrag ist der Abstand zur Null, er ist nie negativ. Die Gegenzahl liegt auf der anderen Seite der Null.'),
  'betraege-addiert': fv('Addiert bei verschiedenen Vorzeichen die Beträge (−5 + 3 wird zu 8 oder −8).', 'Starte auf der Zahlengeraden bei der ersten Zahl. Plus geht nach rechts. Wo landest du?'),
  'minus-minus-uebersehen': fv('Übersieht beim Subtrahieren einer negativen Zahl das doppelte Minus (3 − (−5) wird zu −2).', 'Eine negative Zahl abziehen heißt: ihre Gegenzahl addieren. Aus − (−5) wird + 5.'),
  'minus-mal-minus': fv('Rechnet Minus mal Minus zu Minus.', 'Bestimme zuerst das Vorzeichen: Zwei gleiche Vorzeichen ergeben Plus, zwei verschiedene ergeben Minus.'),
  'vorzeichen-division': fv('Teilt nur die Beträge und setzt beim Dividieren das falsche oder kein Vorzeichen.', 'Beim Dividieren gilt dieselbe Regel wie beim Multiplizieren: gleiche Vorzeichen Plus, verschiedene Vorzeichen Minus.'),
  'minusklammer': fv('Lässt beim Auflösen einer Minusklammer die Zeichen in der Klammer stehen.', 'Steht ein Minus vor der Klammer, drehen sich alle Zeichen in der Klammer um.'),
  'vorzeichen-vergessen': fv('Rechnet mit den Beträgen richtig, gibt das Ergebnis aber ohne oder mit falschem Vorzeichen an.', 'Der Betrag stimmt. Prüfe noch das Vorzeichen: Liegt das Ergebnis links oder rechts von der Null?'),
  'richtung-vertauscht': fv('Geht an der Zahlengeraden in die falsche Richtung (Plus nach links, Minus nach rechts) oder verwechselt Zunahme und Abnahme.', 'Plus heißt: nach rechts, es wird mehr. Minus heißt: nach links, es wird weniger.'),
  'abstand-ueber-null': fv('Zieht beim Abstand zweier Zahlen mit verschiedenen Vorzeichen die Beträge voneinander ab, statt über die Null zu zählen.', 'Zähle die Schritte auf der Zahlengeraden: erst bis zur Null, dann weiter bis zur zweiten Zahl.'),
  'koord-vorzeichen': fv('Achtet im Koordinatensystem nicht auf das Vorzeichen einer Koordinate (links und rechts oder oben und unten verwechselt).', 'Eine negative x-Koordinate liegt links vom Nullpunkt. Eine negative y-Koordinate liegt unter dem Nullpunkt.'),
  // Klasse 7, Kapitel 2 (ADR 0044)
  'nebenwinkel-gleich': fv('Hält Nebenwinkel für gleich groß oder übernimmt den bekannten Winkel, statt ihn zu 180° zu ergänzen.', 'Liegen die beiden Winkel nebeneinander an einer Geraden? Dann ergeben sie zusammen 180°.'),
  'scheitel-neben-verwechselt': fv('Verwechselt Scheitelwinkel (gegenüber, gleich groß) und Nebenwinkel (nebeneinander, zusammen 180°).', 'Schau, wo die beiden Winkel liegen: gegenüber oder nebeneinander?'),
  'stufen-wechsel-verwechselt': fv('Verwechselt Stufenwinkel und Wechselwinkel oder nimmt einen Winkel in der falschen Lage an der zweiten Geraden.', 'Stufenwinkel liegen an beiden Geraden an derselben Stelle. Wechselwinkel liegen auf verschiedenen Seiten der schneidenden Geraden.'),
  'ohne-parallele': fv('Wendet die Sätze über Stufen- und Wechselwinkel an, obwohl die Geraden nicht parallel sind, oder schließt aus fast gleichen Winkeln auf Parallelität.', 'Stufen- und Wechselwinkel sind nur an parallelen Geraden gleich groß. Prüfe zuerst, ob die Geraden parallel sind.'),
  'gestreckt-voll': fv('Verwechselt den gestreckten Winkel (180°) mit dem Vollwinkel (360°).', 'Winkel nebeneinander an einer Geraden ergeben 180°. Erst rundherum um einen Punkt sind es 360°.'),
  'basiswinkel-falsch': fv('Hält im gleichschenkligen Dreieck die falschen Winkel für gleich groß (zum Beispiel den Winkel an der Spitze und einen Basiswinkel).', 'Die gleich großen Winkel liegen an der Basis, also an der Seite, die nicht Schenkel ist.'),
  'seite-ecke-vertauscht': fv('Verwechselt die Bezeichnungen im Dreieck: Die Seite a liegt nicht der Ecke A gegenüber oder der Winkel α nicht bei A.', 'Die Seite a liegt der Ecke A gegenüber. Der Winkel α liegt bei der Ecke A.'),
  'kongruenz-verwechselt': fv('Wählt den falschen Kongruenzsatz, weil die Lage des Winkels zu den Seiten nicht beachtet wird (sws und wsw, sws und SsW).', 'Schau genau: Liegt der Winkel zwischen den beiden Seiten, oder liegt die Seite zwischen den beiden Winkeln?'),
  'drei-winkel-eindeutig': fv('Meint, drei Winkel legen ein Dreieck eindeutig fest.', 'Zeichne zwei Dreiecke mit denselben Winkeln, eins klein und eins groß. Sind sie deckungsgleich?'),
  'dreiecksungleichung': fv('Hält ein Dreieck für konstruierbar, obwohl zwei Seiten zusammen nicht länger als die dritte sind.', 'Lege die beiden kürzeren Seiten an die längste. Treffen sie sich, wenn sie zusammen nur so lang sind?'),
  'hoehe-nicht-senkrecht': fv('Zeichnet die Höhe nicht senkrecht zur Seite (zum Beispiel senkrecht zum Heftrand oder zur Seitenmitte).', 'Die Höhe steht senkrecht auf der Seite. Lege das Geodreieck mit der Mittellinie auf die Seite.'),
  'hoehe-falsche-seite': fv('Zeichnet die Höhe von der falschen Ecke oder auf die falsche Seite, oder verlängert die Seite beim stumpfwinkligen Dreieck nicht.', 'Die Höhe h_c geht von der Ecke C aus und steht senkrecht auf der Seite c. Liegt ihr Fußpunkt außerhalb, verlängere die Seite.'),
  'mittelsenkrechte-nicht-mittig': fv('Zeichnet eine Senkrechte zur Strecke, die nicht durch die Mitte geht, oder eine Gerade durch die Mitte, die nicht senkrecht ist.', 'Die Mittelsenkrechte geht durch die Mitte der Strecke und steht senkrecht auf ihr.'),
  'winkelhalbierende-seitenmitte': fv('Zeichnet statt der Winkelhalbierenden die Linie von der Ecke zur Mitte der gegenüberliegenden Seite.', 'Die Winkelhalbierende teilt den Winkel in zwei gleich große Winkel. Sie trifft die Gegenseite meist nicht in der Mitte.'),
  'thales-durchmesser': fv('Sucht den rechten Winkel an der falschen Ecke oder nimmt eine Sehne, die nicht durch den Mittelpunkt geht, als Durchmesser des Thaleskreises.', 'Der rechte Winkel liegt an der Ecke auf dem Halbkreis. Die beiden anderen Ecken sind die Enden des Durchmessers.'),
  'ortslinie-verwechselt': fv('Verwechselt die Ortslinien: Kreis (fester Abstand zu einem Punkt), Mittelsenkrechte (gleicher Abstand zu zwei Punkten), Winkelhalbierende (gleicher Abstand zu zwei Geraden), Parallele (fester Abstand zu einer Geraden).', 'Lies die Bedingung genau: Abstand zu einem Punkt, zu zwei Punkten oder zu Geraden?'),
  'tangente-nicht-senkrecht': fv('Zeichnet die Tangente nicht senkrecht zum Radius im Berührpunkt.', 'Die Tangente berührt den Kreis in einem Punkt. Dort steht sie senkrecht auf dem Radius.'),
  'umkreis-inkreis-verwechselt': fv('Verwechselt Umkreis (Schnittpunkt der Mittelsenkrechten, durch die Ecken) und Inkreis (Schnittpunkt der Winkelhalbierenden, berührt die Seiten).', 'Der Umkreis geht durch alle Ecken. Der Inkreis berührt alle Seiten von innen.'),
  'innen-aussen-verwechselt': fv('Achtet nicht darauf, ob ein Punkt innerhalb oder außerhalb liegen soll (Kreis, Dreieck, Bereich).', 'Überlege genau: innen, außen oder genau auf der Linie? Eine Skizze hilft dir.'),
  'konstruktion-reihenfolge': fv('Bringt die Schritte einer Konstruktion oder einer Begründung in eine Reihenfolge, in der ein Schritt etwas benutzt, das es noch nicht gibt.', 'Prüfe jeden Schritt: Gibt es schon alles, was du dafür brauchst?'),
  // Klasse 6, Kapitel 3 (ADR 0045): Stolpersteine aus der Niveauübersicht (T03) und weitere Fehler beim Raumvorstellen
  'ecken-kanten-verwechselt': fv('Verwechselt Ecken, Kanten und Flächen eines Körpers (zählt zum Beispiel Kanten statt Ecken).', 'Ecken sind Punkte, Kanten sind Linien, Flächen sind die Seiten. Zeige beim Zählen auf jedes Teil.'),
  'verdeckt-nicht-gezaehlt': fv('Zählt nur die Ecken, Kanten oder Flächen, die im Bild sichtbar sind.', 'Denk an die Rückseite: Was ist hinten verdeckt? Die gestrichelten Linien helfen dir.'),
  'verdeckte-kante-durchgezogen': fv('Zeichnet verdeckte Kanten im Schrägbild durchgezogen oder lässt sie weg.', 'Kanten, die man von vorne nicht sieht, werden gestrichelt gezeichnet. Sie gehören trotzdem zum Bild.'),
  'tiefe-nicht-verkuerzt': fv('Zeichnet die Kanten nach hinten im Schrägbild nicht verkürzt oder nicht im Winkel von 45°.', '1 cm nach hinten ist eine Kästchendiagonale: ein Kästchen nach rechts und eins nach oben.'),
  'netz-nur-gezaehlt': fv('Prüft beim Netz nur, ob die Zahl der Flächen stimmt, nicht, wie sie liegen.', 'Falte das Netz in Gedanken. Liegen zwei Flächen aufeinander, fehlt eine andere.'),
  'riss-verwechselt': fv('Verwechselt die Ansichten: Grundriss (von oben), Aufriss (von vorne) und Seitenriss (von links).', 'Stell dir vor, du schaust genau von oben, von vorne oder von links auf den Körper.'),
  'riss-gespiegelt': fv('Zeichnet eine Ansicht spiegelverkehrt oder von der falschen Seite (zum Beispiel von hinten statt von vorne).', 'Was links vorne steht, steht in der Ansicht von vorne auch links.'),
  'wuerfel-verdeckt': fv('Zählt bei Würfelbauten nur die sichtbaren Würfel und vergisst verdeckte Würfel darunter oder dahinter.', 'Zähle Schicht für Schicht. Ein Würfel oben braucht einen Würfel darunter.'),
  'netz-ecken-gezaehlt': fv('Zählt Ecken oder Kanten im Netz statt am gefalteten Körper.', 'Beim Falten treffen sich mehrere Ecken des Netzes in einer Ecke des Körpers.'),
  'prisma-pyramide': fv('Verwechselt Prisma (zwei gleiche Vielecke, Rechtecke an den Seiten) und Pyramide (ein Vieleck, Dreiecke bis zur Spitze).', 'Hat der Körper oben eine Spitze? Dann ist es eine Pyramide. Hat er oben und unten dieselbe Fläche, ist es ein Prisma.'),
  // Klasse 8, Kapitel 6 (ADR 0076): Prismen.
  'prisma-grundflaeche-vergessen': fv('Vergisst beim Oberflächeninhalt des Prismas eine oder beide Grundflächen (rechnet G + M oder nur M).', 'Ein Prisma hat zwei Grundflächen. Zum Mantel kommen beide dazu: O = 2 · G + M.'),
  'prisma-mantel-teil': fv('Nimmt für den Mantel nur eine Seitenfläche oder nicht alle Seitenflächen.', 'Der Mantel besteht aus allen Seitenflächen. Zusammen sind sie ein Rechteck: so lang wie der Umfang der Grundfläche, so hoch wie das Prisma.'),
  'prisma-hoehe-verwechselt': fv('Verwechselt die Körperhöhe des Prismas mit der Höhe in der Grundfläche.', 'Die Höhe h gehört zur Grundfläche, zum Beispiel zum Dreieck. Die Körperhöhe ist der Abstand der beiden Grundflächen.'),
  'prisma-grundflaeche-unten': fv('Hält bei einem liegenden Prisma die Fläche, auf der es liegt, für die Grundfläche.', 'Die Grundflächen sind die zwei gleichen Flächen, die sich gegenüberliegen. Ein Prisma kann auch auf einer Seitenfläche liegen.'),
  'prisma-dreieck-halb': fv('Vergisst bei der Grundfläche das Halbieren (Dreieck, Trapez) oder halbiert an der falschen Stelle.', 'Ein Dreieck ist ein halbes Rechteck: Grundseite mal Höhe, dann durch 2. Erst danach kommt die Körperhöhe.'),
  'prisma-netz-gespiegelt': fv('Erkennt nicht, dass eine Grundfläche im Netz falsch herum oder an der falschen Stelle liegt.', 'Falte das Netz in Gedanken. Jede Seite der Grundfläche muss auf die Seitenfläche mit derselben Breite treffen.'),
  'prisma-klebeflaeche': fv('Zählt bei zusammengesetzten Körpern die Klebefläche zur Oberfläche oder zieht sie nur einmal ab.', 'Wo zwei Körper aneinanderstoßen, liegt keine Fläche außen. Zur Oberfläche gehört nur, was du von außen anfassen kannst.'),
  'name-nach-seitenflaeche': fv('Benennt ein Prisma oder eine Pyramide nach der Form der Seitenflächen statt nach der Grundfläche.', 'Der Name richtet sich nach der Grundfläche: Zähle ihre Ecken.'),
  'gegenueber-benachbart': fv('Hält im Würfelnetz benachbarte Flächen für gegenüberliegend.', 'Zwei Flächen, die eine Kante gemeinsam haben, liegen nebeneinander. Gegenüber liegt die Fläche, die die andere nicht berührt.'),
  'runde-koerper-zaehlen': fv('Zählt bei Zylinder und Kegel die gekrümmte Fläche oder die Kreislinien nicht mit oder hält die Spitze für eine Kante.', 'Eine gekrümmte Fläche ist auch eine Fläche. Eine Kante ist dort, wo zwei Flächen zusammenstoßen.'),
  'koerper-verwechselt': fv('Verwechselt Körperformen (zum Beispiel Zylinder und Kegel oder Quader und Prisma).', 'Schau auf die Flächen: Wie viele sind es, sind sie eben oder gekrümmt?'),
  'wuerfel-kein-quader': fv('Meint, ein Würfel sei kein Quader.', 'Ein Quader hat sechs Rechtecke als Flächen. Ein Quadrat ist ein besonderes Rechteck. Also ist jeder Würfel ein Quader.'),
  'kanten-teilweise': fv('Nimmt bei der Kantenlänge eines Quaders nur die sichtbaren oder nur drei Kanten statt aller zwölf.', 'Ein Quader hat 12 Kanten, je 4 gleich lange. Rechne jede Länge viermal.'),
  'kante-falsch-abgelesen': fv('Liest die Länge an einer Kante ab, die nicht parallel zur gesuchten Kante ist.', 'Gleich lange Kanten eines Quaders sind parallel. Suche die beschriftete Kante, die in dieselbe Richtung zeigt.'),
  'kippen-richtung': fv('Kippt einen Körper in Gedanken in die falsche Richtung.', 'Lege einen Gegenstand vor dich und kippe ihn wirklich. Welche Fläche liegt danach unten?'),
  // Klasse 6, Kapitel 4 „Dezimalzahlen“ (Grilling mit Nils, 2026-11-25, ADR 0047)
  'dezimal-mehr-ziffern': fv('Hält die Dezimalzahl mit mehr Nachkommastellen für größer (0,705 viel größer als 0,7, 0,45 größer als 0,5).', 'Schreibe beide Zahlen mit gleich vielen Stellen nach dem Komma. Vergleiche dann Stelle für Stelle.'),
  'drittel-als-zehntel': fv('Schreibt ein Drittel als 0,3 oder zwei Drittel als 0,6, als ob der Nenner 10 wäre.', 'Rechne 1 : 3. Die Division geht nicht auf: Die 3 wiederholt sich immer weiter.'),
  'runden-abschneiden': fv('Schneidet die Stellen hinter der Rundungsstelle einfach ab, statt zu runden (4,38 auf Zehntel wird 4,3).', 'Schau auf die Ziffer rechts neben der Rundungsstelle. Ist sie 5 oder mehr, rundest du auf.'),
  'prozent-als-zaehler': fv('Nimmt den Zähler des Bruchs als Prozentzahl (3⁄5 als 3 %).', 'Prozent heißt Hundertstel. Erweitere den Bruch zuerst auf den Nenner 100.'),
  'periode-zu-frueh': fv('Setzt den Periodenstrich auch über Ziffern, die sich nicht wiederholen (1⁄6 als 0,1̅6̅ statt 0,16̅).', 'Schau genau: Welche Ziffern wiederholen sich immer wieder? Nur über sie kommt der Strich.'),
  // Klasse 6, Kapitel 5 „Rechnen mit Dezimalzahlen“ (ADR 0048)
  'komma-nicht-untereinander': fv('Schreibt die Zahlen beim schriftlichen Addieren und Subtrahieren rechtsbündig statt Komma unter Komma.', 'Schreibe Komma unter Komma. Dann stehen Zehntel unter Zehnteln und Hundertstel unter Hundertsteln.'),
  'mal-komma-wie-plus': fv('Setzt das Komma beim Multiplizieren wie beim Addieren (0,4 · 0,2 = 0,8).', 'Zähle die Stellen nach dem Komma in beiden Faktoren zusammen. So viele Stellen hat das Ergebnis.'),
  'stufe-null-angehaengt': fv('Hängt beim Multiplizieren mit 10, 100, 1000 eine Null an, statt das Komma zu verschieben (3,45 · 10 = 3,450).', 'Eine Null am Ende ändert eine Dezimalzahl nicht. Verschiebe das Komma um so viele Stellen, wie die Stufenzahl Nullen hat.'),
  'komma-falsche-richtung': fv('Verschiebt das Komma in die falsche Richtung (mal 10 nach links, durch 10 nach rechts).', 'Mal 10 macht die Zahl größer: Das Komma wandert nach rechts. Durch 10 macht sie kleiner: Es wandert nach links.'),
  'div-ein-komma-verschoben': fv('Verschiebt beim Dividieren durch eine Dezimalzahl das Komma nur im Divisor.', 'Verschiebe das Komma im Dividenden und im Divisor um gleich viele Stellen. Dann bleibt das Ergebnis gleich.'),
  'div-komma-vergessen': fv('Setzt beim Dividieren das Komma im Ergebnis nicht oder an der falschen Stelle.', 'Setze im Ergebnis das Komma, sobald du beim Dividenden das Komma überschreitest. Prüfe mit einem Überschlag.'),
  'endnull-nicht-ergaenzt': fv('Ergänzt beim Subtrahieren keine Endnullen und schreibt die Ziffern der unteren Zahl einfach ab (5 − 2,35 = 3,35).', 'Ergänze oben Endnullen, bis beide Zahlen gleich viele Stellen nach dem Komma haben. Dann ziehe Stelle für Stelle ab.'),
  'div-macht-kleiner': fv('Meint, Dividieren macht immer kleiner, auch beim Teilen durch eine Zahl kleiner als 1.', 'Überlege, wie oft der Divisor in die Zahl passt. 0,5 passt in 3 sechsmal hinein.'),
  'periode-abgebrochen': fv('Bricht eine periodische Dezimalzahl ab und schreibt sie ohne Periode (2⁄3 als 0,6 oder 0,66).', 'Rechne weiter: Kommt derselbe Rest wieder, wiederholen sich die Ziffern ohne Ende. Dann setzt du den Strich.'),
  // Klasse 6, Kapitel 6 „Berechnungen am Quader“ (ADR 0049). Dazu aus früheren Kapiteln: umrechnungszahl (10 oder 100 statt 1000), wuerfel-verdeckt.
  'oberflaeche-drei-flaechen': fv('Addiert beim Oberflächeninhalt nur drei Flächen statt sechs (vergisst die gegenüberliegenden Flächen).', 'Ein Quader hat sechs Flächen. Je zwei liegen sich gegenüber und sind gleich groß. Hast du jede Fläche zweimal genommen?'),
  'volumen-oberflaeche-verwechselt': fv('Verwechselt Volumen und Oberflächeninhalt: berechnet das eine, wenn das andere gefragt ist.', 'Das Volumen sagt, wie viel hineinpasst. Der Oberflächeninhalt sagt, wie groß alle Flächen außen zusammen sind. Was ist gefragt?'),
  'einheit-art': fv('Wählt eine Einheit der falschen Art: cm² für ein Volumen, cm³ oder cm für eine Fläche.', 'Eine Länge misst du in cm, eine Fläche in cm², ein Volumen in cm³ oder in Litern. Welche Einheit passt hier?'),
  'einheit-verlangt': fv('Gibt das richtige Ergebnis in einer anderen Einheit an als verlangt.', 'Der Wert stimmt. Lies noch einmal, in welcher Einheit das Ergebnis stehen soll.'),
  'volumen-kanten-addiert': fv('Addiert beim Volumen die drei Kantenlängen, statt sie zu multiplizieren.', 'Beim Volumen nimmst du mal: Länge mal Breite mal Höhe.'),
  'einheiten-nicht-angeglichen': fv('Rechnet mit Größen in verschiedenen Einheiten, ohne sie vorher umzuwandeln (cm mal dm, min und h, g und kg).', 'Schau auf die Einheiten. Wandle zuerst alles in dieselbe Einheit um.'),
  'klebeflaeche-mitgezaehlt': fv('Zählt bei zusammengesetzten Körpern die Flächen mit, an denen die Teile aneinanderstoßen.', 'Zur Oberfläche gehört nur, was außen liegt. Wo zwei Teile sich berühren, ist keine Oberfläche.'),
  'liter-nicht-dm3': fv('Weiß nicht, dass 1 Liter 1 dm³ ist, oder setzt 1 Liter mit 1 cm³ oder 1 m³ gleich.', '1 Liter ist 1 dm³: ein Würfel mit 10 cm Kante. 1 Milliliter ist 1 cm³.'),
  'deckel-mitgerechnet': fv('Rechnet bei einem offenen Körper (ohne Deckel) alle sechs Flächen.', 'Lies noch einmal: Welche Fläche fehlt? Sie gehört nicht dazu.'),
  'volumen-waechst-wie-kante': fv('Meint, bei doppelter Kantenlänge verdoppeln sich auch Volumen und Oberflächeninhalt.', 'Probiere es an einem Würfel mit 1 cm und mit 2 cm Kante aus. Zähle die kleinen Würfel im großen.'),
  // Klasse 6, Kapitel 7 „Zuordnungen“ (ADR 0050). Dazu aus früheren Kapiteln: sach-schritt-vergessen.
  'je-mehr-proportional': fv('Hält jede Zuordnung „je mehr, desto mehr“ für proportional (auch mit Grundgebühr, Rabatt oder Alter und Größe).', 'Prüfe mit Zahlen: Gehört zum Doppelten genau das Doppelte? Nur dann ist die Zuordnung proportional.'),
  'prop-addiert': fv('Ergänzt eine proportionale Tabelle durch Addieren derselben Zahl statt durch Vervielfachen (2 → 5, also 4 → 7).', 'Wird der erste Wert doppelt so groß, wird auch der zweite doppelt so groß. Rechne mal, nicht plus.'),
  'dreisatz-falsch-herum': fv('Rechnet im Dreisatz falsch herum: multipliziert, wo dividiert werden muss, oder umgekehrt.', 'Erst auf 1 zurück: Dafür teilst du. Dann auf den gesuchten Wert hoch: Dafür nimmst du mal.'),
  'dreisatz-zwischenwert': fv('Gibt den Wert für 1 (den Zwischenschritt) als Ergebnis an.', 'Das ist erst der Wert für 1. Lies noch einmal, für wie viele gefragt ist, und rechne die dritte Zeile.'),
  'schaubild-achsen-vertauscht': fv('Vertauscht im Schaubild die beiden Achsen: liest den Wert an der falschen Achse ab oder trägt Punkte vertauscht ein.', 'Der erste Wert steht an der Achse nach rechts, der zugeordnete Wert an der Achse nach oben.'),
  'achse-ungleichmaessig': fv('Teilt eine Achse ungleichmäßig ein oder trägt die Tabellenwerte in gleichen Abständen an die Achse.', 'An einer Achse ist jeder Schritt gleich viel wert. Zähle in gleichen Schritten: 0, 2, 4, 6.'),
  'einteilung-uebersehen': fv('Beachtet die Einteilung der Achse nicht und zählt jedes Kästchen als 1.', 'Lies die Zahlen an der Achse: Wie viel ist ein Kästchen wert?'),
  'tabelle-falsche-zeile': fv('Liest in der Tabelle oder im Schaubild den Wert einer benachbarten Spalte oder Stelle ab.', 'Fahre mit dem Finger von dem gegebenen Wert genau nach unten oder nach oben.'),
  'grundgebuehr-uebersehen': fv('Übersieht einen festen Betrag (Grundgebühr) und rechnet, als wäre die Zuordnung proportional.', 'Im Preis steckt ein fester Betrag, der nicht mitwächst. Rechne ihn getrennt.'),
  'anti-proportional-gerechnet': fv('Rechnet eine antiproportionale Zuordnung proportional (mehr Pumpen brauchen angeblich mehr Zeit).', 'Überlege zuerst: Wird der zweite Wert größer oder kleiner? Mehr Pumpen brauchen weniger Zeit.'),
  'prop-antiproportional-gerechnet': fv('Rechnet eine proportionale Zuordnung antiproportional (mehr Ware kostet angeblich weniger).', 'Überlege zuerst: Wird der zweite Wert größer oder kleiner? Mehr Ware kostet mehr.'),
  // Klasse 6, Kapitel 8 „Daten auswerten und darstellen“ (ADR 0058)
  'mittelwert-mitte': fv('Hält den Wert in der Mitte der Liste für den Mittelwert.', 'Der Mittelwert ist nicht der Wert in der Mitte. Zähle alle Werte zusammen und teile durch ihre Anzahl.'),
  'mittelwert-falsche-anzahl': fv('Teilt beim Mittelwert die Summe durch eine falsche Anzahl (einen Wert vergessen oder den neuen Wert nicht mitgezählt).', 'Zähle, wie viele Werte es sind. Durch genau diese Anzahl teilst du die Summe.'),
  'spannweite-groesster-wert': fv('Gibt als Spannweite den größten Wert an statt Maximum minus Minimum.', 'Die Spannweite sagt, wie weit die Werte auseinanderliegen. Rechne größter Wert minus kleinster Wert.'),
  'zentralwert-unsortiert': fv('Nimmt als Zentralwert den mittleren Wert der ungeordneten Liste.', 'Ordne die Werte zuerst der Größe nach. Erst dann suchst du den Wert in der Mitte.'),
  'haeufigkeit-falsche-gesamtzahl': fv('Bezieht die relative Häufigkeit auf eine falsche Gesamtzahl (eine andere Anzahl aus der Tabelle oder nur einen Teil der Befragten).', 'Unten im Bruch steht immer die Gesamtzahl: alle, die gefragt wurden.'),
  'relativ-absolut-verwechselt': fv('Vergleicht bei verschieden großen Gruppen die Anzahlen statt der Anteile.', 'Sind die Gruppen verschieden groß, vergleichst du die Anteile. Rechne für jede Gruppe Anzahl geteilt durch Gesamtzahl.'),
  'prozent-als-grad': fv('Trägt im Kreisdiagramm die Prozentzahl direkt als Winkel ein (25 % als 25°).', 'Der ganze Kreis hat 360°, nicht 100°. 25 % sind ein Viertel von 360°, also 90°.'),
  'streifen-laenge-als-anteil': fv('Liest die Länge eines Abschnitts im Streifendiagramm direkt als Prozent ab, auch wenn der Streifen nicht 100 Einheiten lang ist.', 'Teile die Länge des Abschnitts durch die Länge des ganzen Streifens. Erst dann hast du den Anteil.'),
  'stichprobe-einseitig': fv('Hält eine zu kleine oder einseitige Stichprobe für geeignet (nur Freunde, nur eine Klasse, nur ein Verein).', 'Frage dich: Haben alle, um die es geht, eine Chance, gefragt zu werden? Wenn nur eine Gruppe gefragt wird, passt die Stichprobe nicht.'),
  // Klasse 8, Kapitel 7 „Daten“ (ADR 0077)
  'quartil-zentralwert-mitgezaehlt': fv('Zählt bei ungerader Anzahl den Zentralwert zu beiden Hälften und bestimmt die Quartile aus zu großen Hälften.', 'Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte. Decke ihn ab und suche dann die Mitte links und die Mitte rechts.'),
  'quartil-unsortiert': fv('Bestimmt die Quartile in der ungeordneten Liste.', 'Schreibe zuerst die Rangliste auf: alle Werte vom kleinsten bis zum größten. Erst dann teilst du in zwei Hälften.'),
  'quartile-vertauscht': fv('Verwechselt das untere mit dem oberen Quartil.', 'Das untere Quartil gehört zur Hälfte mit den kleinen Werten, das obere zur Hälfte mit den großen Werten.'),
  'quartilsabstand-spannweite': fv('Verwechselt den Quartilsabstand mit der Spannweite (Maximum minus Minimum statt oberes minus unteres Quartil).', 'Der Quartilsabstand ist oberes Quartil minus unteres Quartil. Im Boxplot ist das die Breite der Box, nicht die ganze Länge.'),
  'boxplot-laenge-anzahl': fv('Schließt im Boxplot von der Länge eines Abschnitts auf die Anzahl der Werte (langes Stück = viele Werte).', 'In jedem der vier Stücke vom Boxplot liegt etwa ein Viertel der Werte. Ein langes Stück heißt nur: Die Werte liegen dort weit auseinander.'),
  'boxplot-strich-mittelwert': fv('Hält den Strich in der Box für den Mittelwert.', 'Der Strich in der Box ist der Zentralwert: der Wert in der Mitte der Rangliste. Den Mittelwert zeigt ein Boxplot nicht.'),
  'modalwert-haeufigkeit': fv('Gibt als Modalwert die Häufigkeit an statt des Werts, der am häufigsten vorkommt.', 'Der Modalwert ist der Wert, der am häufigsten vorkommt. Gefragt ist der Wert selbst, nicht wie oft er vorkommt.'),
  'klasse-grenze': fv('Ordnet einen Wert an der Klassengrenze der falschen Klasse zu oder zählt ihn doppelt.', 'Lies die Grenzen der Klassen genau: Jeder Wert gehört in genau eine Klasse. Prüfe die Werte an den Grenzen einzeln.'),
  'bildsymbol-flaeche': fv('Lässt sich von Bildsymbolen täuschen, die in Höhe und Breite wachsen: Der Unterschied wirkt viel größer, als die Zahlen sagen.', 'Ein Bild, das doppelt so hoch und doppelt so breit ist, bedeckt die vierfache Fläche. Vergleiche die Zahlen unter den Bildern.'),
  'diagramm-unpassend': fv('Wählt eine Diagrammart, die nicht zur Frage passt (Kreisdiagramm für einen Verlauf, Liniendiagramm für Anteile oder für Namen ohne Reihenfolge).', 'Überlege, was gezeigt werden soll: Anteile an einem Ganzen im Kreisdiagramm, ein Verlauf über die Zeit im Liniendiagramm, ein Vergleich im Säulendiagramm.'),
  'skala-nicht-beachtet': fv('Vergleicht zwei Diagramme mit verschiedenen Achsen nur nach der Höhe der Säulen oder Linien.', 'Die beiden Diagramme haben verschiedene Achsen. Lies in jedem Diagramm die Zahl ab und vergleiche dann die Zahlen.'),
  // Klasse 6, Kapitel 10 (ADR 0060)
  'hoehe-schraege-seite': fv('Rechnet mit der schrägen Seite statt mit der Höhe.', 'Die Höhe steht senkrecht auf der Grundseite. Im Bild ist sie gestrichelt. Die schräge Seite brauchst du für den Flächeninhalt nicht.'),
  'halbieren-vergessen': fv('Teilt im Dreieck oder im Trapez nicht durch 2 (oder verdoppelt beim Rückwärtsrechnen nicht).', 'Ein Dreieck ist nur halb so groß wie das Parallelogramm mit gleicher Grundseite und Höhe. Teile am Ende durch 2.'),
  'formel-verwechselt': fv('Nimmt die Formel einer anderen Figur, zum Beispiel teilt im Parallelogramm durch 2.', 'Schau, welche Figur es ist. Parallelogramm: A = g · h. Dreieck: A = g · h : 2. Trapez: A = (a + c) · h : 2.'),
  'trapez-nur-eine-seite': fv('Rechnet im Trapez nur mit einer der beiden parallelen Seiten.', 'Im Trapez addierst du zuerst die beiden parallelen Seiten a und c. Erst dann rechnest du mal h und durch 2.'),
  'pi-vergessen': fv('Rechnet beim Kreis ohne π (nur r · r oder nur den Durchmesser).', 'Beim Kreis gehört π ≈ 3,14 dazu: u = π · d und A = π · r · r.'),
  'teilflaeche-vergessen': fv('Lässt bei einer zusammengesetzten Figur eine Teilfläche weg.', 'Nummeriere die Teilflächen. Rechne jede aus und addiere alle.'),
  'halbkreis-ganz': fv('Rechnet bei einem Halbkreis oder Viertelkreis mit dem ganzen Kreis.', 'Ein Halbkreis ist die Hälfte vom Kreis. Teile die Kreisfläche durch 2, beim Viertelkreis durch 4.'),
  // Klasse 7, Kapitel 3 (ADR 0061)
  'term-ungleichartig': fv('Fasst ungleichartige Glieder zusammen (3x + 2 wird zu 5x).', 'Zusammenfassen darfst du nur Gleiches: x mit x und Zahlen mit Zahlen. Aus 3x + 2 wird nicht 5x.'),
  'minusklammer-halb': fv('Ändert bei einer Minusklammer nur das erste Zeichen in der Klammer.', 'Steht ein Minus vor der Klammer, dreht sich jedes Zeichen in der Klammer um: aus + wird − und aus − wird +.'),
  'einsetzen-ohne-klammer': fv('Setzt eine negative Zahl ohne Klammer ein und verliert dabei das Vorzeichen.', 'Setze eine negative Zahl immer in Klammern ein: 3 · (−4). Bestimme dann zuerst das Vorzeichen des Produkts.'),
  'quadrat-verdoppelt': fv('Verwechselt x · x = x² mit x + x = 2x.', 'Plus und mal sind verschieden: x + x sind zwei x, also 2x. x · x ist x².'),
  'term-aneinandergereiht': fv('Liest 3x als 3 + x oder als Ziffernfolge (für x = 4 wird 3x zu 34).', 'Zwischen Zahl und Variable steht ein Malpunkt, den man weglassen darf: 3x heißt 3 · x.'),
  'variable-als-gegenstand': fv('Deutet die Variable als Abkürzung für einen Gegenstand statt als Zahl.', 'Eine Variable steht für eine Zahl, zum Beispiel für eine Anzahl oder einen Preis. Sie ist keine Abkürzung für ein Ding.'),
  'term-nicht-fertig': fv('Gibt einen gleichwertigen Term an, der noch nicht fertig vereinfacht ist.', 'Dein Term hat den richtigen Wert. Schreibe ihn noch so kurz wie möglich.'),
  // Klasse 7, Kapitel 4 (ADR 0062)
  // Klasse 7, Kapitel 6 (ADR 0064)
  'je-weniger-antiproportional': fv('Hält jede Zuordnung „je mehr, desto weniger“ für antiproportional (auch die abbrennende Kerze).', 'Prüfe das Produkt der Wertepaare: Gehört zum Doppelten wirklich die Hälfte?'),
  'annahme-unpassend': fv('Wählt beim Schätzen eine Annahme, die nicht zur Wirklichkeit passt (ein Schritt ist 3 m lang).', 'Stell dir die Größe vor oder miss sie an dir selbst: Wie lang ist ein Schritt, wie schwer ist ein Apfel?'),
  'modell-ungeprueft': fv('Rechnet mit dem Dreisatz, ohne zu prüfen, ob die Zuordnung proportional oder antiproportional ist.', 'Frage zuerst: Gehört zum Doppelten das Doppelte, die Hälfte oder keines von beiden? Erst dann rechnest du.'),
  // Klasse 7, Kapitel 7 (ADR 0065)
  'grundwert-prozentwert-vertauscht': fv('Vertauscht Grundwert und Prozentwert (teilt das Ganze durch den Teil oder nimmt den Teil als 100 %).', 'Frage zuerst: Was ist das Ganze? Das Ganze gehört zu 100 %, der Teil zum Prozentsatz.'),
  'prozentsatz-als-prozentwert': fv('Liest den Prozentsatz als Prozentwert (20 % von 80 € sind angeblich 20 €).', 'Die Prozentzahl ist ein Anteil. Rechne aus, wie groß dieser Anteil vom Ganzen ist.'),
  'prozentpunkte-prozent': fv('Verwechselt Prozent und Prozentpunkte (von 20 % auf 25 % seien 5 % mehr).', 'Der Unterschied zwischen zwei Prozentsätzen heißt Prozentpunkte. Für Prozent teilst du die Änderung durch den alten Wert.'),
  'alter-grundwert': fv('Bezieht die Prozente auf den falschen Wert: rechnet eine Änderung vom neuen statt vom alten Wert aus oder bei zwei Änderungen nacheinander beide vom alten Grundwert (erst plus 20 %, dann minus 20 % ergebe wieder den alten Preis).', 'Frage bei jeder Änderung: Von welchem Wert gehen die Prozente aus? Eine Änderung bezieht sich auf den Wert davor. Nach der ersten Änderung gibt es ein neues Ganzes.'),
  'prozent-dezimal-stelle': fv('Setzt beim Umwandeln zwischen Prozent und Dezimalzahl das Komma falsch (7 % als 0,7 oder 0,4 als 4 %).', 'Prozent heißt Hundertstel: Teile die Prozentzahl durch 100. 7 % sind 7 Hundertstel, also 0,07.'),
  // Klasse 7, Kapitel 8 (ADR 0066)
  'spielerfehlschluss': fv('Glaubt, dass nach vielen Nicht-Treffern ein Treffer wahrscheinlicher wird (nach fünfmal keine 6 komme jetzt bestimmt eine 6).', 'Der Würfel merkt sich frühere Würfe nicht. Die Wahrscheinlichkeit ist bei jedem Wurf wieder gleich.'),
  'reihenfolge-ein-ergebnis': fv('Zählt bei zwei Würfeln oder zwei Münzen (1|6) und (6|1) als ein Ergebnis.', 'Stell dir einen roten und einen blauen Würfel vor: Rot 1 und Blau 6 ist ein anderes Ergebnis als Rot 6 und Blau 1.'),
  'haeufigkeit-gleich-wahrscheinlichkeit': fv('Setzt die relative Häufigkeit einer Versuchsreihe mit der Wahrscheinlichkeit gleich (7 von 10 Würfen Kopf, also 70 %).', 'Die relative Häufigkeit ist nur ein Schätzwert. Er wird erst bei sehr vielen Versuchen verlässlich.'),
  'guenstig-durch-unguenstig': fv('Teilt die günstigen durch die ungünstigen statt durch alle möglichen Ergebnisse (2 von 6 als 2⁄4).', 'In den Nenner gehören alle möglichen Ergebnisse, auch die günstigen.'),
  'farben-statt-kugeln': fv('Zählt die Farben statt der Kugeln (bei 3 Farben habe jede die Wahrscheinlichkeit 1⁄3).', 'Jede Kugel ist ein mögliches Ergebnis. Zähle alle Kugeln und die Kugeln der gesuchten Farbe.'),
  'felder-statt-groesse': fv('Zählt am Glücksrad die Felder, obwohl sie verschieden groß sind.', 'Ein großes Feld wird öfter getroffen als ein kleines. Vergleiche die Winkel der Felder mit 360°.'),
  'seite-diagonale-verwechselt': fv('Verwechselt Eigenschaften der Seiten mit Eigenschaften der Diagonalen (hält im Rechteck die Diagonalen für senkrecht, weil die Seiten senkrecht stehen).', 'Schau genau hin: Geht es um die Seiten oder um die Diagonalen? Zeichne die Diagonalen ein und prüfe sie.'),
  'wenn-dann-umgekehrt': fv('Liest einen Wenn-dann-Satz in beide Richtungen (aus „jedes Quadrat ist ein Rechteck“ wird „jedes Rechteck ist ein Quadrat“).', 'Folge dem Pfeil im Haus der Vierecke nur in Pfeilrichtung. Suche für die Gegenrichtung ein Gegenbeispiel.'),
  'viereck-winkelsumme': fv('Rechnet im Viereck mit einer falschen Winkelsumme (meist 180° wie im Dreieck).', 'Eine Diagonale teilt das Viereck in zwei Dreiecke. Zusammen sind das 2 · 180° = 360°.'),
  'winkel-gegenueber-benachbart': fv('Verwechselt im Parallelogramm gegenüberliegende und benachbarte Winkel (ergänzt gegenüberliegende zu 180° oder setzt benachbarte gleich).', 'Im Parallelogramm sind gegenüberliegende Winkel gleich groß. Benachbarte Winkel sind zusammen 180°.'),
  // Klasse 7, Kapitel 2 (ADR 0108, Teststunde 14.12.2026): Im beliebigen Viereck den gegenüberliegenden Winkel übernommen.
  'viereck-gegenueber-gleich': fv('Übernimmt im Viereck den gegenüberliegenden Winkel, als wären gegenüberliegende Winkel in jedem Viereck gleich groß.', 'Gegenüberliegende Winkel sind nur im Parallelogramm gleich groß. Ziehe die drei bekannten Winkel von 360° ab.'),
  'drachen-winkelpaar': fv('Setzt im Drachenviereck das falsche Winkelpaar gleich (die Winkel an der Symmetrieachse statt der beiden anderen).', 'Falte das Drachenviereck in Gedanken an der Symmetrieachse. Gleich groß sind die Winkel, die dabei aufeinanderfallen.'),
  'mittelpunkt-innenwinkel': fv('Verwechselt im regelmäßigen Vieleck den Mittelpunktswinkel mit dem Innenwinkel.', 'Der Mittelpunktswinkel liegt in der Mitte des Kreises, der Innenwinkel an einer Ecke. Zusammen sind sie 180°.'),
  'gl-eine-seite': fv('Formt nur eine Seite der Gleichung um.', 'Eine Gleichung ist wie eine Waage: Was du auf einer Seite rechnest, rechnest du auch auf der anderen.'),
  'gl-gegenoperation': fv('Wählt auf einer Seite die falsche Gegenrechnung (rechnet + 7, wo − 7 nötig ist, oder · statt :).', 'Mach rückgängig, was am x steht: Aus + 7 wird − 7, aus · 3 wird : 3. Rechne es auf beiden Seiten.'),
  'gl-teilen-statt': fv('Zieht die Zahl vor dem x ab, statt durch sie zu teilen (3x = 15 wird zu x = 12).', '3x heißt 3 mal x. Das Gegenteil von mal 3 ist geteilt durch 3.'),
  'probe-umgeformt': fv('Macht die Probe mit einer umgeformten Gleichung statt mit der Ausgangsgleichung.', 'Setze für die Probe in die erste Gleichung ein, so wie sie in der Aufgabe steht. Nur so findest du einen Fehler beim Umformen.'),
  'gl-x-falsch-festgelegt': fv('Legt nicht oder falsch fest, wofür die Variable steht, und stellt deshalb eine unpassende Gleichung auf.', 'Schreib zuerst auf: x steht für … Was ist in der Frage gesucht?'),
  'gl-keine-loesung-null': fv('Verwechselt „keine Lösung“ mit der Lösung x = 0.', 'x = 0 ist eine Lösung: Setze 0 ein, dann stimmt die Gleichung. Keine Lösung heißt: Für keine Zahl stimmt die Gleichung.'),
  'gl-seitenwert-statt-x': fv('Gibt den Wert einer Seite der Gleichung statt der Lösung für x an.', 'Gesucht ist die Zahl, die du für x einsetzt. Der Wert der Seiten ist nur die Probe.'),  // Version 0.80 (ADR 0067): eigene Einträge für Fehler, die bisher unter einem unpassenden Sammeletikett liefen.
  'grenzen-mitgezaehlt': fv('Zählt beim Abzählen eine Grenze mit oder lässt eine Zahl aus und liegt deshalb um 1 daneben.', 'Schreibe die erste und die letzte Zahl auf, die dazugehört. Zähle dann.'),
  'angaben-vertauscht': fv('Vertauscht zwei Angaben der Aufgabe (zum Beispiel den festen Betrag und den Preis je Stück).', 'Lies noch einmal: Welche Zahl gehört zu welcher Angabe?'),
  'vorzahlen-multipliziert': fv('Multipliziert beim Zusammenfassen die Vorzahlen, statt sie zu addieren (2x + 3x wird zu 6x).', 'Beim Zusammenfassen addierst du die Vorzahlen: 2x + 3x = (2 + 3) · x.'),
  'ergebnis-nicht-gerundet': fv('Rechnet richtig, rundet das Ergebnis aber nicht wie verlangt.', 'Du hast richtig gerechnet. Runde das Ergebnis jetzt noch so, wie es die Aufgabe verlangt.'),
  // Klasse 8, Kapitel 1 (ADR 0068)
  'term-nicht-faktorisiert': fv('Gibt beim Faktorisieren wieder eine Summe an oder multipliziert aus, statt ein Produkt zu schreiben.', 'Faktorisieren heißt: aus der Summe ein Produkt machen. Am Ende steht eine Klammer mal eine Klammer oder eine Klammer hoch 2.'),
  'binom-mittelglied': fv('Quadriert bei (a + b)² nur die beiden Glieder und lässt das mittlere Glied 2ab weg.', 'Schreibe das Quadrat als Produkt: (a + b) · (a + b). Dann siehst du vier Teilprodukte. Zwei davon sind ab.'),
  'binom-mittelglied-halb': fv('Schreibt bei einer binomischen Formel das mittlere Glied nur einmal (ab statt 2ab) oder rechnet es falsch aus.', 'Das mittlere Glied kommt zweimal vor: a · b und b · a. Zusammen sind das 2ab.'),
  'binom-vorzeichen': fv('Setzt bei der zweiten oder dritten binomischen Formel ein falsches Vorzeichen (schreibt − b² bei (a − b)² oder + b² bei (a + b) · (a − b)).', 'Prüfe die Vorzeichen: (a − b)² = a² − 2ab + b². Und (a + b) · (a − b) = a² − b².'),
  'binom-vorzahl-quadrat': fv('Quadriert bei (3x)² nur die Variable und nicht die Vorzahl.', 'Die Klammer wird als Ganzes quadriert: (3x)² = 3x · 3x = 9x².'),
  'binom-formel-verwechselt': fv('Wendet eine unpassende binomische Formel an oder hält einen Term für ein Binom, der keines ist.', 'Zähle die Glieder: Drei Glieder passen zur ersten oder zweiten Formel, eine Differenz von zwei Quadraten zur dritten.'),
  'summen-teilprodukt-vergessen': fv('Multipliziert bei Summe mal Summe nur die ersten und die letzten Glieder miteinander.', 'Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer multipliziert. Bei zwei mal zwei Gliedern sind das vier Teilprodukte.'),
  'ausklammern-eins-vergessen': fv('Lässt beim Ausklammern das Glied weg, das ganz im ausgeklammerten Faktor aufgeht (3x + 3 wird zu 3 · x).', 'Teile jedes Glied durch den Faktor vor der Klammer. Aus 3 : 3 wird 1, und diese 1 bleibt in der Klammer stehen.'),
  'bruchgl-nicht-alle-glieder': fv('Multipliziert beim Lösen einer Bruchgleichung nur die Brüche und nicht jedes Glied mit dem Hauptnenner.', 'Multipliziere jedes Glied auf beiden Seiten mit dem Hauptnenner, auch die Zahlen ohne Bruch.'),
  'bruchgl-definitionsmenge': fv('Beachtet nicht, welche Zahlen für x ausgeschlossen sind, oder schließt die falsche Zahl aus.', 'Der Nenner darf nicht null werden. Setze jeden Nenner gleich null und schließe diese Zahlen aus.'),
  'bruchgl-hauptnenner': fv('Wählt einen falschen Hauptnenner (addiert die Nenner oder nimmt nur einen davon).', 'Der Hauptnenner ist das kleinste gemeinsame Vielfache aller Nenner. Jeder Nenner muss in ihm aufgehen.'),
  'bruchgl-mal-statt-geteilt': fv('Verwechselt bei einer Gleichung mit x im Nenner Malnehmen und Teilen (macht aus 12 durch x gleich 3 die Lösung 36).', 'Multipliziere zuerst beide Seiten mit x. Dann steht x nicht mehr im Nenner, und du teilst durch die Zahl vor dem x.'),
  'ungl-nicht-gedreht': fv('Dreht das Ungleichheitszeichen nicht um, wenn beide Seiten mit einer negativen Zahl multipliziert oder durch sie geteilt werden.', 'Bei mal oder geteilt mit einer negativen Zahl dreht sich das Zeichen um: Aus < wird >. Prüfe mit einer Zahl aus deiner Lösung.'),
  'ungl-zeichen-verwechselt': fv('Verwechselt die Zeichen < und > oder liest die Zahlengerade in der falschen Richtung.', 'Die Spitze zeigt immer zur kleineren Zahl. Setze zur Kontrolle eine Zahl aus deiner Lösung ein.'),
  'ungl-grenze-verwechselt': fv('Achtet nicht darauf, ob die Grenze zur Lösung gehört (verwechselt < mit ≤ oder > mit ≥).', 'Bei ≤ und ≥ gehört die Grenze dazu, bei < und > nicht. An der Zahlengeraden ist das der volle Punkt oder der leere Kreis.'),
  'formel-gegenoperation': fv('Wählt beim Umstellen einer Formel die falsche Gegenrechnung (subtrahiert, wo geteilt werden muss, oder teilt in der falschen Reihenfolge).', 'Behandle die Formel wie eine Gleichung: Mach rückgängig, was an der gesuchten Größe steht, und rechne es auf beiden Seiten.'),
  'verhaeltnis-vertauscht': fv('Vertauscht die Reihenfolge in einem Verhältnis (schreibt 3 : 4 statt 4 : 3).', 'Die Reihenfolge im Text gilt auch im Verhältnis: Was zuerst genannt wird, steht vorn.'),
  'verhaeltnis-additiv': fv('Vergleicht Verhältnisse über Unterschiede statt über Vielfache (hält 2 : 3 und 4 : 5 für gleich).', 'Gleiche Verhältnisse entstehen, wenn du beide Zahlen mit derselben Zahl multiplizierst: 2 : 3 = 4 : 6.'),
  // Klasse 8, Kapitel 2 (ADR 0069)
  'umfang-seite-vergessen': fv('Lässt beim Umfang eine Seite weg oder zählt eine Seite doppelt.', 'Fahre den Rand der Figur mit dem Finger ab. Hake jede Seite ab, die du addiert hast.'),
  'hoehe-im-umfang': fv('Addiert beim Umfang die Höhe mit oder nimmt sie statt der schrägen Seite.', 'Der Umfang ist der Rand der Figur. Die Höhe liegt innen und gehört nicht zum Rand.'),
  'diagonale-statt-seite': fv('Rechnet im Drachenviereck oder in der Raute mit den Seiten statt mit den Diagonalen (oder umgekehrt).', 'Für den Flächeninhalt brauchst du die beiden Diagonalen e und f. Für den Umfang brauchst du die Seiten.'),
  'falten-lage-vergessen': fv('Nimmt den Flächeninhalt vom gefalteten Rechteck als Flächeninhalt der ganzen Figur.', 'Das gefaltete Papier liegt in zwei Lagen. Die Figur ist doppelt so groß wie das Rechteck.'),
  'koordinate-statt-laenge': fv('Nimmt im Koordinatensystem eine Koordinate als Länge, statt den Abstand zwischen zwei Ecken zu bestimmen.', 'Eine Länge ist der Abstand von zwei Ecken. Zähle die Kästchen dazwischen oder ziehe die Koordinaten voneinander ab.'),
  // Klasse 8, Kapitel 3 (ADR 0070)
  'fkt-steigung-kehrwert': fv('Teilt bei der Steigung die Schritte nach rechts durch die Schritte nach oben und erhält den Kehrwert.', 'Steigung heißt: Schritte nach oben geteilt durch Schritte nach rechts.'),
  'fkt-steigung-vorzeichen': fv('Übersieht bei einer fallenden Geraden das Minus der Steigung oder setzt es bei einer steigenden Geraden.', 'Geht es am Steigungsdreieck nach unten, ist die Steigung negativ. Geht es nach oben, ist sie positiv.'),
  'fkt-b-x-achse': fv('Liest den y-Achsenabschnitt an der x-Achse ab: nimmt die Stelle, an der die Gerade die x-Achse schneidet.', 'Die Zahl b liest du an der y-Achse ab. Dort schneidet die Gerade die Achse nach oben.'),
  'fkt-senkrecht-nur-vorzeichen': fv('Ändert für die senkrechte Gerade nur das Vorzeichen der Steigung oder bildet nur den Kehrwert.', 'Für die senkrechte Gerade brauchst du beides: den Kehrwert und das andere Vorzeichen.'),
  'fkt-grundgebuehr-vergessen': fv('Lässt den festen Betrag (Grundgebühr, Startwert) weg und rechnet nur mit der Änderung je Einheit.', 'Am Anfang ist schon ein fester Wert da. Er kommt als b in die Gleichung.'),
  'fkt-steigung-kaestchen': fv('Bestimmt die Steigung im Schaubild in Kästchen statt in den Einheiten der Achsen.', 'Lies am Steigungsdreieck die Werte an den Achsen ab. Zähle nicht nur die Kästchen.'),
  'fkt-xy-vertauscht': fv('Vertauscht beim Einsetzen in die Funktionsgleichung den x-Wert und den y-Wert.', 'In P(x|y) steht zuerst der x-Wert. Ihn setzt du für x ein.'),
  'fkt-m-b-vertauscht': fv('Verwechselt in y = mx + b die Steigung m mit dem y-Achsenabschnitt b.', 'Die Zahl vor dem x ist die Steigung m. Die Zahl ohne x ist der y-Achsenabschnitt b.'),
  'fkt-mehrere-werte': fv('Hält eine Zuordnung für eine Funktion, obwohl zu einem x-Wert mehrere y-Werte gehören, oder lehnt sie ab, weil ein y-Wert mehrfach vorkommt.', 'Prüfe jeden x-Wert: Gehört zu ihm nur ein y-Wert? Derselbe y-Wert darf mehrfach vorkommen.'),
  'fkt-schaubild-als-bild': fv('Liest das Schaubild wie ein Bild der Situation, zum Beispiel eine fallende Linie als Weg bergab.', 'Die Linie zeigt, wie sich der Wert an der y-Achse ändert. Sie ist kein Bild vom Weg.'),
  'lgs-nur-eine-variable': fv('Berechnet bei einem Gleichungssystem nur eine Variable und gibt die zweite nicht oder mit demselben Wert an.', 'Die Lösung ist ein Zahlenpaar. Setze den ersten Wert in eine Gleichung ein und berechne die zweite Variable.'),
  'lgs-nur-eine-gleichung': fv('Gibt ein Zahlenpaar an, das nur eine der beiden Gleichungen erfüllt.', 'Die Lösung muss zu beiden Gleichungen passen. Mache die Punktprobe in (1) und in (2).'),
  'lgs-einsetzen-ohne-klammer': fv('Setzt einen Term ohne Klammer ein: Die Zahl oder das Minus davor wirkt nur auf das erste Glied.', 'Setze den Term in Klammern. Die Zahl vor der Klammer gilt für jedes Glied in der Klammer.'),
  'lgs-subtraktion-vorzeichen': fv('Macht beim Subtrahieren zweier Gleichungen Vorzeichenfehler: zieht nicht jedes Glied ab oder addiert die rechten Seiten.', 'Ziehe jedes Glied der zweiten Gleichung ab, auch auf der rechten Seite. Minus ein negatives Glied ergibt Plus.'),
  'lgs-eine-seite-vervielfacht': fv('Vervielfacht nur einen Teil einer Gleichung, zum Beispiel nur die linke Seite oder nur ein Glied.', 'Nimm jedes Glied mal, links und rechts vom Gleichheitszeichen.'),
  'lgs-parallel-unendlich': fv('Verwechselt die Fälle der Lösungsvielfalt: hält parallele Geraden für unendlich viele Lösungen oder aufeinanderliegende Geraden für keine Lösung.', 'Parallele Geraden treffen sich nie: keine Lösung. Liegen die Geraden aufeinander, ist jeder Punkt eine Lösung.'),
  'lgs-paar-vertauscht': fv('Vertauscht im Zahlenpaar oder im Schnittpunkt den x-Wert und den y-Wert.', 'Im Zahlenpaar (x; y) steht zuerst der x-Wert und dann der y-Wert.'),
  'lgs-gleichsetzen-falsch': fv('Setzt Terme gleich, die nicht für dieselbe Variable stehen, oder setzt eine ganze Gleichung ein.', 'Gleichsetzen darfst du nur zwei Terme, die beide für dieselbe Variable stehen, zum Beispiel beide für y.'),
  // Klasse 8, Kapitel 5 (ADR 0072): Prozente und Zinsen.
  'zins-faktor-ohne-eins': fv('Nimmt den Prozentsatz als Faktor und vergisst die 1 (rechnet bei plus 20 % mit 0,2 statt mit 1,2).', 'Der alte Wert gehört zu 100 %, also zum Faktor 1. Bei plus 20 % ist der Faktor 1,2, bei minus 20 % ist er 0,8.'),
  'zins-statt-endkapital': fv('Verwechselt die Zinsen mit dem Kapital am Ende: nennt nur die Zinsen, wenn das neue Guthaben gefragt ist, oder umgekehrt.', 'Lies die Frage noch einmal: Sind die Zinsen gesucht oder das Kapital mit den Zinsen?'),
  'zins-zeit-vergessen': fv('Rechnet die Zinsen für das ganze Jahr, obwohl das Geld nur einige Monate oder Tage angelegt ist.', 'Der Zinssatz gilt für ein Jahr. Für einen Teil des Jahres gibt es nur den passenden Teil der Jahreszinsen.'),
  'zins-monate-ohne-zwoelf': fv('Multipliziert die Jahreszinsen mit der Zahl der Monate oder Tage, ohne durch 12 oder 360 zu teilen.', '5 Monate sind 5 Zwölftel vom Jahr. Teile die Jahreszinsen erst durch 12 und nimm dann mal 5.'),
  'zins-tage-365': fv('Rechnet bei Tageszinsen mit 365 Tagen im Jahr oder mit den Kalendertagen der Monate statt mit dem Bankjahr.', 'Die Bank rechnet jeden Monat mit 30 Tagen und das Jahr mit 360 Tagen.'),
  'zins-zinseszins-linear': fv('Rechnet Zinseszinsen wie einfache Zinsen: nimmt die Zinsen des ersten Jahres mal die Zahl der Jahre.', 'Die Zinsen bleiben auf dem Konto und bringen im nächsten Jahr selbst Zinsen. Rechne jedes Jahr mit dem neuen Kapital.'),
  'konto-abheben-addiert': fv('Rechnet eine Abhebung als Plus: Das Wort „abheben“ wird nicht in eine Minusrechnung übersetzt.', 'Abheben heißt: Das Geld geht vom Konto weg. Dafür rechnest du Minus.'),
  'teiler-vielfache-verwechselt': fv('Verwechselt Teiler und Vielfache: nennt zum Beispiel 36 als Teiler von 18 oder 3 als Vielfaches von 12.', 'Ein Teiler ist nie größer als die Zahl. Ein Vielfaches ist nie kleiner als die Zahl.'),
  'teilbar-regel-verwechselt': fv('Wendet eine Teilbarkeitsregel falsch an oder verwechselt die Regeln, zum Beispiel die letzte Ziffer bei 3 oder 9 statt der Quersumme.', 'Für 2, 5 und 10 schaust du auf die letzte Ziffer, für 3 und 9 auf die Quersumme. Rechne zur Probe.'),
  'kgv-produkt': fv('Nimmt als kleinstes gemeinsames Vielfaches das Produkt der beiden Zahlen.', 'Das Produkt ist ein gemeinsames Vielfaches, aber oft nicht das kleinste. Schreibe die Vielfachen der größeren Zahl auf.'),
  'eins-ist-primzahl': fv('Hält 1 für eine Primzahl.', 'Eine Primzahl hat genau zwei Teiler. 1 hat nur einen Teiler.'),
  // Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078).
  // Lehrer-Audit 0.116, B14: Die beiden Richtungen des Vorzeichenfehlers sind getrennt. „potenz-vorzeichen“ bleibt für Aufgaben,
  // in denen sich nicht sagen lässt, welche Richtung dahintersteckt (Vergleiche, ungerade Hochzahlen, gemischte Aussagen).
  'potenz-vorzeichen': fv('Bestimmt das Vorzeichen einer Potenz falsch, etwa bei einer negativen Basis mit ungerader Hochzahl oder beim Vergleich von −a² und (−a)².', 'Ohne Klammer gehört die Hochzahl nur zur Zahl: −3² = −9. Mit Klammer wird die negative Zahl potenziert: (−3)² = 9, (−3)³ = −27. Gerade Hochzahl: positiv, ungerade: negativ.'),
  'potenz-minus-ohne-klammer': fv('Bezieht die Hochzahl auf das Minus, obwohl keine Klammer steht: rechnet −3² = 9.', 'Ohne Klammer gehört die Hochzahl nur zur Zahl: −3² = −(3 · 3) = −9.'),
  'potenz-klammer-uebersehen': fv('Übersieht die Klammer um die negative Zahl und rechnet (−3)² = −9.', 'Mit Klammer wird die ganze negative Zahl potenziert: (−3)² = (−3) · (−3) = 9.'),
  'exponent-vorzeichen': fv('Rechnet mit dem Vorzeichen eines Exponenten falsch, etwa 10⁻³ · 10⁻² = 10⁵ oder 10⁵ : 10³ = 10⁻².', 'Beim Malnehmen werden die Exponenten addiert, beim Teilen subtrahiert, jeweils mit ihrem Vorzeichen: 10⁻³ · 10⁻² = 10⁻⁵, 10⁵ : 10³ = 10².'),
  'hochzahl-negativ-minus': fv('Hält eine Zehnerpotenz mit negativer Hochzahl für eine negative Zahl (10⁻³ = −1000).', 'Eine negative Hochzahl heißt: durch 10 teilen. 10⁻³ = 1 : 1000 = 0,001. Die Zahl bleibt positiv.'),
  'wissenschaftlich-vorzahl': fv('Schreibt in der wissenschaftlichen Schreibweise eine Vorzahl, die nicht zwischen 1 und 10 liegt (32 · 10⁴ statt 3,2 · 10⁵).', 'Vor der Zehnerpotenz steht genau eine Ziffer vor dem Komma, und sie ist nicht 0. Verschiebe das Komma und passe die Hochzahl an.'),
  'vorsatz-verwechselt': fv('Verwechselt die Vorsätze Kilo, Mega, Giga, Milli, Mikro und Nano oder ihre Zehnerpotenzen.', 'Kilo ist 10³, Mega 10⁶, Giga 10⁹. Milli ist 10⁻³, Mikro 10⁻⁶, Nano 10⁻⁹.'),
  'wurzel-halbiert': fv('Teilt die Zahl unter der Wurzel durch 2, statt die Wurzel zu ziehen (√16 = 8).', 'Die Wurzel ist die Zahl, die mit sich selbst malgenommen die Zahl ergibt. 8 · 8 = 64, aber 4 · 4 = 16.'),
  'wurzel-quadriert': fv('Quadriert die Zahl, statt die Wurzel zu ziehen, oder verwechselt Wurzel und Quadrat.', 'Wurzelziehen macht das Quadrieren rückgängig. Suche die Zahl, die mit sich selbst malgenommen die Zahl unter der Wurzel ergibt.'),
  'wurzel-komma': fv('Setzt beim Wurzelziehen aus einer Dezimalzahl das Komma falsch (√0,49 = 0,07, √0,9 = 0,3).', 'Mache die Probe: 0,07 · 0,07 = 0,0049. Das Ergebnis hat doppelt so viele Nachkommastellen wie die Wurzel.'),
  'wurzel-bruch-halb': fv('Zieht bei einem Bruch die Wurzel nur aus dem Zähler oder nur aus dem Nenner.', 'Ziehe die Wurzel aus dem Zähler und aus dem Nenner: √(9⁄16) = 3⁄4, denn 3⁄4 · 3⁄4 = 9⁄16.'),
  'wurzel-negativ': fv('Gibt als Quadratwurzel eine negative Zahl an oder zieht die Wurzel aus einer negativen Zahl (√(−9) = −3).', 'Die Quadratwurzel ist nie negativ. Aus einer negativen Zahl gibt es keine Quadratwurzel, denn jede Zahl mal sich selbst ist positiv oder 0.'),
  'wurzel-summe': fv('Zieht die Wurzel aus einer Summe gliedweise oder fasst eine Summe von Wurzeln unter einer Wurzel zusammen (√9 + √16 = √25).', 'Für Plus gibt es kein Wurzelgesetz: √9 + √16 = 3 + 4 = 7, aber √25 = 5.'),
  'wurzel-zwischen-falsch': fv('Grenzt eine Wurzel mit den Nachbarzahlen des Radikanden oder mit falschen Quadratzahlen ein.', 'Suche die Quadratzahlen direkt unter und über der Zahl. Die Wurzel liegt zwischen den Wurzeln dieser Quadratzahlen.'),
  'heron-mittelwert-vergessen': fv('Nimmt beim Heron-Verfahren die Summe von Länge und Breite statt ihres Mittelwerts.', 'Die neue Länge liegt zwischen der alten Länge und der alten Breite. Teile ihre Summe durch 2.'),
  'rational-verwechselt': fv('Hält abbrechende oder periodische Dezimalzahlen oder Wurzeln aus Quadratzahlen für irrational, oder Wurzeln aus anderen Zahlen für rational.', 'Rational ist jede Zahl, die du als Bruch schreiben kannst. Abbrechende und periodische Dezimalzahlen und √9 = 3 sind rational, √2 ist es nicht.'),
  'wurzel-mal-plus': fv('Addiert beim Multiplizieren oder Dividieren von Wurzeln die Radikanden (√2 · √8 = √10).', 'Unter der gemeinsamen Wurzel steht dieselbe Rechenart: √2 · √8 = √(2 · 8) = √16 = 4.'),
  'wurzel-radikand-addiert': fv('Addiert beim Zusammenfassen gleicher Wurzeln auch die Radikanden (3√2 + 4√2 = 7√4).', 'Fasse Wurzeln wie gleiche Gegenstände zusammen: 3 Wurzeln aus 2 und 4 Wurzeln aus 2 sind 7 Wurzeln aus 2.'),
  'wurzel-teilweise-quadrat': fv('Schreibt beim teilweisen Wurzelziehen die Quadratzahl selbst vor die Wurzel (√50 = 25√2).', 'Vor die Wurzel kommt die Wurzel der Quadratzahl: √50 = √(25 · 2) = √25 · √2 = 5√2.'),
  'kubikwurzel-geteilt': fv('Teilt die Zahl durch 3, statt die Kubikwurzel zu ziehen (∛27 = 9).', 'Die Kubikwurzel ist die Zahl, die dreimal mit sich selbst malgenommen die Zahl ergibt: 3 · 3 · 3 = 27.'),
  'wurzelexponent-ignoriert': fv('Übersieht den Wurzelexponenten und zieht die Quadratwurzel oder verwechselt die Hochzahl (⁴√16 = 4).', 'Die kleine Zahl vor dem Wurzelzeichen sagt, wie oft die Lösung als Faktor vorkommt: ⁴√16 = 2, denn 2 · 2 · 2 · 2 = 16.'),
  'wurzel-nicht-fertig': fv('Zieht beim teilweisen Wurzelziehen nur eine kleine Quadratzahl heraus und hört zu früh auf (√72 = 2√18).', 'Suche die größte Quadratzahl, die in der Zahl steckt: 72 = 36 · 2, also √72 = 6√2. Unter der Wurzel darf keine Quadratzahl mehr stecken.'),
  'wurzel-teilweise-rest': fv('Teilt beim teilweisen Wurzelziehen durch die Wurzel statt durch die Quadratzahl (√20 = 2√10).', 'Zerlege in Quadratzahl mal Rest: 20 = 4 · 5. Die Wurzel aus 4 kommt vor die Wurzel, die 5 bleibt darunter: √20 = 2√5.'),
  'verhaeltnis-als-anteil': fv('Liest ein Verhältnis als Anteil: Aus „2 Jungen auf 3 Mädchen“ wird der Anteil 3⁄2 oder 2⁄3 statt 3⁄5.', 'Ein Verhältnis vergleicht zwei Gruppen. Für den Anteil brauchst du das Ganze: Zähle beide Gruppen zusammen.'),
  // Klasse 9, Kapitel 2 (ADR 0079)
  'quad-loesung-vergessen': fv('Gibt bei einer quadratischen Gleichung nur eine von zwei Lösungen an, meist nur die positive (x² = 25, also x = 5).', 'Eine quadratische Gleichung kann zwei Lösungen haben. Auch die Gegenzahl ergibt quadriert dieselbe Zahl: (−5)² = 25.'),
  'quad-loesung-vorzeichen': fv('Gibt die Lösungen mit vertauschtem Vorzeichen an, zum Beispiel liest aus (x − 3) · (x + 5) = 0 die Lösungen −3 und 5.', 'Prüfe die Vorzeichen mit der Probe: Setze jede Lösung in die Gleichung ein. Die Klammer (x − 3) wird für x = 3 zu 0.'),
  'quad-negativ-geloest': fv('Gibt für x² = a mit negativem a eine Lösung an, zum Beispiel x = −3 für x² = −9.', 'Ein Quadrat ist nie negativ: Auch (−3)² ist 9. Steht rechts eine negative Zahl, gibt es keine Lösung.'),
  'quad-durch-x-geteilt': fv('Teilt eine Gleichung wie x² = 5x durch x und verliert so die Lösung 0.', 'Teile nicht durch x, denn x kann 0 sein. Bringe alles auf eine Seite und klammere x aus.'),
  'nullprodukt-nicht-null': fv('Wendet den Satz vom Nullprodukt an, obwohl auf der anderen Seite nicht 0 steht, oder setzt nur einen Faktor gleich 0.', 'Der Satz vom Nullprodukt gilt nur, wenn auf der anderen Seite 0 steht. Dann wird jeder Faktor einzeln gleich 0 gesetzt.'),
  'quad-ergaenzung-falsch': fv('Ergänzt mit der Zahl vor x oder ihrem Quadrat statt mit dem Quadrat der Hälfte (x² + 6x mit 6 oder 36 statt 9).', 'Die quadratische Ergänzung ist das Quadrat der halben Zahl vor x: Die Hälfte von 6 ist 3, und 3² ist 9.'),
  'quad-ergaenzung-einseitig': fv('Addiert die quadratische Ergänzung nur auf einer Seite der Gleichung.', 'Was du links ergänzt, musst du auch rechts addieren. Sonst ändert sich die Gleichung.'),
  'pq-vorzeichen': fv('Liest p oder q ohne Vorzeichen ab oder rechnet in der Lösungsformel mit +p⁄2 statt −p⁄2.', 'Das Vorzeichen gehört zur Zahl: Bei x² − 6x + 8 = 0 ist p = −6. Die Formel beginnt mit −p⁄2, hier also mit 3.'),
  'pq-nicht-normalform': fv('Setzt in die Lösungsformel ein, ohne die Gleichung vorher in die Normalform zu bringen (durch die Zahl vor x² teilen, rechts 0).', 'Die Lösungsformel gilt nur für die Normalform x² + px + q = 0. Teile zuerst jedes Glied durch die Zahl vor x².'),
  'pq-halbieren-vergessen': fv('Rechnet in der Lösungsformel mit p statt mit p⁄2.', 'In der Lösungsformel steht die Hälfte von p: vorne −p⁄2 und unter der Wurzel (p⁄2)².'),
  'pq-q-addiert': fv('Addiert q unter der Wurzel, statt es abzuziehen, oder übersieht ein negatives q.', 'Unter der Wurzel steht (p⁄2)² − q. Ist q negativ, ziehst du eine negative Zahl ab. Das ist dasselbe wie Addieren.'),
  'diskriminante-anzahl': fv('Schließt von der Diskriminante falsch auf die Anzahl der Lösungen, zum Beispiel „0 heißt keine Lösung“.', 'Ist die Zahl unter der Wurzel positiv, gibt es zwei Lösungen. Bei 0 gibt es genau eine, bei einer negativen Zahl keine.'),
  'vieta-vorzeichen': fv('Setzt beim Satz von Vieta die Summe der Lösungen gleich p statt gleich −p.', 'Die Summe der Lösungen ist −p. Bei x² − 7x + 12 = 0 ist p = −7, die Summe ist also 7.'),
  'vieta-verwechselt': fv('Verwechselt beim Satz von Vieta Summe und Produkt der Lösungen.', 'Die Summe der Lösungen gehört zur Zahl vor x, das Produkt zur Zahl ohne x.'),
  'wurzelgl-probe-fehlt': fv('Nennt bei einer Wurzelgleichung eine Scheinlösung als Lösung, weil die Probe fehlt.', 'Beim Quadrieren können Zahlen dazukommen, die die Gleichung gar nicht lösen. Setze jede Zahl in die Ausgangsgleichung ein.'),
  'wurzelgl-eine-seite': fv('Quadriert nur eine Seite der Wurzelgleichung oder lässt nur das Wurzelzeichen weg.', 'Quadriere beide Seiten. Aus √x = 5 wird x = 25, denn 5² = 25.'),
  'sach-negative-loesung': fv('Nennt in einer Sachaufgabe eine Lösung, die nicht zur Situation passt, zum Beispiel eine negative Länge.', 'Lies die Frage noch einmal: Eine Länge, eine Anzahl oder ein Alter ist nie negativ.'),
  // Klasse 9, Kapitel 3 „Ähnlichkeit“ (ADR 0080). Dazu aus früheren Kapiteln: verhaeltnis-additiv, verhaeltnis-vertauscht, massstab-verkehrt,
  // massstab-einheit, umfang-flaeche-verwechselt, kongruenz-verwechselt, drei-winkel-eindeutig, koord-vertauscht, sach-schritt-vergessen.
  'aehnlich-addiert': fv('Vergrößert, indem zu jeder Länge dieselbe Zahl addiert wird, statt jede Länge mit dem Faktor malzunehmen.', 'Beim Vergrößern wird jede Länge malgenommen. Aus 2 und 4 werden mit dem Faktor 2 die Längen 4 und 8, nicht 4 und 6.'),
  'flaeche-faktor-k': fv('Nimmt an, der Flächeninhalt wachse mit demselben Faktor k wie die Längen, statt mit k · k.', 'Länge und Breite werden beide mit k malgenommen. Der Flächeninhalt wird deshalb k · k-mal so groß, beim Faktor 2 also viermal so groß.'),
  'faktor-kehrwert': fv('Vertauscht Originalfigur und Bildfigur: rechnet mit k statt mit 1⁄k oder nimmt mal, wo geteilt werden muss.', 'Der Faktor k führt von der Originalfigur zur Bildfigur. Rechnest du von der Bildfigur zurück, teilst du durch k.'),
  'winkel-mitvergroessert': fv('Meint, beim Vergrößern würden auch die Winkel größer, und nimmt Winkel mit dem Faktor mal.', 'Beim Vergrößern ändern sich nur die Längen. Die Winkel bleiben gleich groß, sonst ändert sich die Form.'),
  'aehnlich-gleiche-form': fv('Hält zwei Figuren derselben Art für ähnlich, ohne die Seitenverhältnisse zu prüfen („alle Rechtecke sind ähnlich“).', 'Zwei Rechtecke sind nur ähnlich, wenn beide Seiten mit demselben Faktor malgenommen sind. Prüfe die Verhältnisse der Seiten.'),
  'strahlensatz-abschnitt': fv('Nimmt bei den Parallelen den Abschnitt zwischen den Parallelen statt der ganzen Strecke ab dem Scheitel S.', 'Die Parallelen gehören zu den ganzen Strecken ab S. Rechne mit SA und SB, nicht mit dem Stück AB dazwischen.'),
  'strahlensatz-ohne-parallele': fv('Rechnet mit gleichen Verhältnissen, obwohl die beiden Geraden nicht parallel sind.', 'Gleiche Verhältnisse gibt es nur, wenn die beiden Geraden parallel sind. Prüfe das zuerst an den Pfeilen oder den Winkeln.'),
  'ecken-falsch-zugeordnet': fv('Ordnet bei ähnlichen Figuren die Ecken oder Seiten falsch einander zu, meist nach der Lage im Bild statt nach den Winkeln.', 'Entsprechende Ecken haben gleich große Winkel. Suche zuerst die gleichen Winkel, dann weißt du, welche Seiten zusammengehören.'),
  // Klasse 9, Kapitel 4 „Satz des Pythagoras“ (ADR 0081). Dazu aus früheren Kapiteln: sach-schritt-vergessen, umfang-flaeche-verwechselt,
  // runden-abschneiden, falsch-gerundet, sach-frage-verfehlt, formel-verwechselt, koord-vertauscht.
  'pyth-wurzel-einzeln': fv('Zieht die Wurzel aus jedem Summanden einzeln und rechnet √(a² + b²) = a + b, addiert also nur die Seiten.', 'Die Wurzel aus einer Summe ist nicht die Summe der Wurzeln. Addiere zuerst die beiden Quadrate und ziehe dann die Wurzel.'),
  'pyth-hypotenuse-falsch': fv('Erkennt die Hypotenuse nicht: hält immer die Seite c oder die unten liegende Seite dafür, statt die Seite gegenüber vom rechten Winkel.', 'Suche zuerst den rechten Winkel. Die Seite gegenüber ist die Hypotenuse, sie ist immer die längste Seite.'),
  'pyth-kathete-addiert': fv('Addiert die Quadrate auch dann, wenn eine Kathete gesucht ist, statt das Kathetenquadrat vom Hypotenusenquadrat abzuziehen.', 'Hier ist eine Kathete gesucht. Sie ist kürzer als die Hypotenuse: Ziehe das Quadrat der bekannten Kathete vom Quadrat der Hypotenuse ab.'),
  'pyth-verdoppelt': fv('Verdoppelt die Seitenlänge, statt sie zu quadrieren (5² = 10).', 'Quadrieren heißt: die Zahl mit sich selbst malnehmen. 5² ist 5 · 5 = 25, nicht 2 · 5.'),
  'pyth-wurzel-vergessen': fv('Gibt das Quadrat der Seite an und zieht am Ende die Wurzel nicht (nennt c² statt c).', 'Du hast das Quadrat der Seite berechnet. Ziehe noch die Wurzel, dann hast du die Seitenlänge.'),
  'pyth-ohne-rechten-winkel': fv('Wendet den Satz des Pythagoras in einem Dreieck ohne rechten Winkel an.', 'Der Satz des Pythagoras gilt nur im rechtwinkligen Dreieck. Prüfe zuerst, ob es einen rechten Winkel gibt.'),
  'pyth-ganze-grundseite': fv('Rechnet bei der Höhe im gleichschenkligen Dreieck oder bei der Pyramide mit der ganzen statt der halben Grundseite.', 'Die Höhe teilt die Grundseite in zwei gleiche Hälften. Im Hilfsdreieck ist eine Kathete nur die halbe Grundseite.'),
  'pyth-flaechendiagonale': fv('Hält die Flächendiagonale für die Raumdiagonale oder rechnet für die Raumdiagonale nur mit zwei der drei Kanten.', 'Die Raumdiagonale geht quer durch den Körper. Berechne zuerst die Diagonale der Grundfläche und rechne dann mit der Höhe weiter.'),
  'pyth-koord-addiert': fv('Addiert im Koordinatensystem die Koordinaten oder nimmt die Koordinaten selbst als Katheten, statt die Unterschiede zu bilden.', 'Die Katheten des Hilfsdreiecks sind die Unterschiede: x-Wert minus x-Wert und y-Wert minus y-Wert.'),
  'pyth-satz-umkehrung': fv('Verwechselt den Satz des Pythagoras mit seiner Umkehrung: schließt vom rechten Winkel auf die Gleichung, wo von der Gleichung auf den rechten Winkel geschlossen werden muss, oder setzt den rechten Winkel schon voraus.', 'Der Satz geht vom rechten Winkel zur Gleichung a² + b² = c². Die Umkehrung geht den anderen Weg: von der Gleichung zum rechten Winkel.'),
  // Klasse 9, Kapitel 5 „Quadratische Funktionen“ (ADR 0082). Dazu aus früheren Kapiteln: fkt-xy-vertauscht, koord-vorzeichen,
  // binom-mittelglied, quad-loesung-vergessen, quad-loesung-vorzeichen, sach-frage-verfehlt.
  'par-scheitel-vorzeichen': fv('Liest aus der Scheitelform den x-Wert des Scheitels mit falschem Vorzeichen ab: Aus y = (x + 3)² wird S(3|0) statt S(−3|0), oder schreibt zu S(2|1) die Gleichung y = (x + 2)² + 1.', 'In der Klammer steht x minus d. Steht dort ein Minus, liegt der Scheitel rechts, steht dort ein Plus, liegt er links: (x + 3)² = (x − (−3))², also d = −3.'),
  'par-d-e-vertauscht': fv('Vertauscht in der Scheitelform die beiden Koordinaten des Scheitels: nimmt die Zahl in der Klammer als y-Wert und die Zahl dahinter als x-Wert.', 'Die Zahl in der Klammer verschiebt nach links oder rechts, sie gehört zum x-Wert. Die Zahl hinter der Klammer verschiebt nach oben oder unten, sie ist der y-Wert.'),
  'par-a-breiter': fv('Verwechselt gestreckt und gestaucht: hält die Parabel zu y = 2x² für weiter als die Normalparabel und die zu y = 0,5x² für enger.', 'Bei y = 2x² sind alle y-Werte doppelt so groß wie bei der Normalparabel. Die Parabel steigt schneller und wird dadurch enger.'),
  'par-minus-quadrat': fv('Rechnet −x² wie (−x)²: Bei y = −x² und x = −3 kommt +9 statt −9 heraus.', 'Ohne Klammer gehört das Quadrat nur zu x: −x² heißt minus (x²). Rechne zuerst x², dann setze das Minus davor.'),
  'par-ergaenzung-abziehen': fv('Ergänzt bei der quadratischen Ergänzung (p : 2)², zieht es aber nicht wieder ab und verändert so die Funktion.', 'Was du ergänzt, musst du gleich wieder abziehen. Sonst ist es eine andere Parabel: x² − 6x + 5 = x² − 6x + 9 − 9 + 5.'),
  'par-q-scheitel': fv('Hält in der Normalform y = x² + px + q die Zahl q für den y-Wert des Scheitels oder −p für seinen x-Wert.', 'q ist der Schnittpunkt mit der y-Achse, nicht der Scheitel. Den Scheitel findest du mit der quadratischen Ergänzung: d = −p : 2.'),
  'par-nullstelle-y': fv('Sucht die Nullstellen auf der y-Achse oder nennt den Schnittpunkt mit der y-Achse (x = 0) als Nullstelle.', 'An einer Nullstelle ist y = 0. Die Parabel trifft dort die x-Achse, die waagrechte Achse.'),
  'par-schnitt-nur-x': fv('Gibt beim Schnittpunkt nur die x-Werte an, die beim Gleichsetzen herauskommen, oder nimmt den x-Wert auch als y-Wert.', 'Beim Gleichsetzen bekommst du nur x. Setze x in eine der beiden Gleichungen ein, dann hast du auch y.'),
  'par-schnitt-einer': fv('Gibt von zwei Schnittpunkten nur einen an, meist den, der im Bild zu sehen ist oder bei dem x positiv ist.', 'Eine quadratische Gleichung hat oft zwei Lösungen. Zu jeder Lösung gehört ein Schnittpunkt.'),
  'par-spitze': fv('Zeichnet die Parabel mit einer Spitze im Scheitel wie ein V, also mit geraden Strecken statt eines Bogens.', 'Eine Parabel ist rund. Rechne mehrere Punkte aus, auch x = 2 und x = 3: Der Abstand nach oben wächst immer schneller (1, 4, 9).'),
  // Klasse 9, Kapitel 6 „Kreis“ (ADR 0083). Dazu aus früheren Kapiteln: radius-durchmesser, pi-vergessen, umfang-flaeche-verwechselt,
  // halbkreis-ganz, sach-schritt-vergessen, sach-frage-verfehlt, runden-abschneiden, einheit-verlangt.
  'kreis-quadrat-doppelt': fv('Verdoppelt den Radius, statt ihn zu quadrieren (r² als 2 · r).', 'r² heißt r · r. Bei r = 5 cm ist r² = 25 cm², nicht 10 cm.'),
  'kreis-pi-quadriert': fv('Quadriert das ganze Produkt π · r, statt nur den Radius zu quadrieren.', 'In A = π · r² steht die Hochzahl nur am Radius. Rechne zuerst r · r und nimm dann mit π mal.'),
  'kreis-anteil-vergessen': fv('Rechnet beim Kreisbogen oder Kreisausschnitt den ganzen Umfang oder die ganze Kreisfläche und lässt den Anteil weg.', 'Ein Kreisausschnitt ist nur ein Teil vom Kreis. Nimm den ganzen Kreis mit dem Anteil mal: Winkel durch 360°.'),
  'kreis-anteil-180': fv('Teilt den Mittelpunktswinkel durch 180° statt durch 360°.', 'Der ganze Kreis hat 360°. Der Anteil ist deshalb der Winkel durch 360°.'),
  'kreis-radien-vergessen': fv('Nennt beim Umfang eines Kreisausschnitts nur die Bogenlänge und vergisst die beiden Radien.', 'Fahre den Rand mit dem Finger nach: Zum Bogen kommen noch zwei Radien dazu.'),
  'kreisring-differenz': fv('Zieht beim Kreisring die Radien voneinander ab und quadriert dann, rechnet also π · (R − r)².', 'Rechne beide Kreisflächen einzeln aus und ziehe dann die kleine von der großen ab: A = π · R² − π · r².'),
  'kreis-wurzel-vergessen': fv('Teilt den Flächeninhalt durch π und nennt das Ergebnis schon den Radius (nennt r² statt r).', 'A : π ist erst r². Ziehe noch die Wurzel, dann hast du den Radius.'),
  'kreis-u-durch-pi': fv('Hält den Umfang geteilt durch π für den Radius.', 'u : π ist der Durchmesser. Für den Radius teilst du noch durch 2.'),
  'kreis-innere-linien': fv('Zählt bei einer zusammengesetzten Figur Linien im Inneren zum Umfang oder nimmt den ganzen Kreis statt nur des Bogens am Rand.', 'Zum Umfang gehört nur der Rand außen. Fahre ihn mit dem Finger nach und schreibe jedes Stück auf.'),
  // Klasse 9, Kapitel 7 „Zylinder. Pyramide“ (ADR 0084). Dazu aus früheren Kapiteln: radius-durchmesser, pi-vergessen, umfang-flaeche-verwechselt,
  // halbkreis-ganz, klebeflaeche-mitgezaehlt, liter-nicht-dm3, volumen-oberflaeche-verwechselt, tiefe-nicht-verkuerzt, verdeckte-kante-durchgezogen,
  // pyth-ganze-grundseite, kreis-wurzel-vergessen, sach-schritt-vergessen, einheit-verlangt, runden-abschneiden.
  'zyl-eine-grundflaeche': fv('Nimmt beim Oberflächeninhalt des Zylinders nur eine Grundfläche (O = G + M).', 'Ein Zylinder hat zwei Kreise, oben und unten. O = 2 · G + M.'),
  'zyl-r-nicht-quadriert': fv('Rechnet für die Grundfläche π · r statt π · r² oder nimmt 2 · π · r · h_K als Volumen.', 'Die Grundfläche ist ein Kreis: G = π · r · r. Das Volumen ist G · h_K.'),
  'zyl-mantel-durchmesser': fv('Nimmt als Länge des Mantelrechtecks den Durchmesser oder den Radius statt des Umfangs.', 'Rolle den Mantel um den Kreis: Das Rechteck reicht einmal ganz herum. Es ist so lang wie der Umfang u = π · d.'),
  'pyr-drittel-vergessen': fv('Rechnet beim Volumen der Pyramide G · h_K wie beim Prisma und teilt nicht durch 3.', 'Dreimal die Pyramide füllt das Prisma mit gleicher Grundfläche und Körperhöhe. V = 1⁄3 · G · h_K.'),
  'pyr-seitenhoehe-im-volumen': fv('Nimmt beim Volumen der Pyramide die Seitenhöhe h_s statt der Körperhöhe h_K.', 'Das Volumen braucht den Abstand der Spitze von der Grundfläche, also h_K. Die Seitenhöhe liegt schräg auf dem Seitendreieck.'),
  'pyr-koerperhoehe-im-mantel': fv('Nimmt für den Flächeninhalt eines Seitendreiecks die Körperhöhe h_K statt der Seitenhöhe h_s.', 'Ein Seitendreieck hat seine eigene Höhe, die Seitenhöhe h_s. Sie ist länger als die Körperhöhe.'),
  'pyr-dreieck-ganz': fv('Rechnet beim Seitendreieck Grundkante mal Seitenhöhe und teilt nicht durch 2.', 'Ein Dreieck ist halb so groß wie das Rechteck darum: a · h_s : 2.'),
  'pyr-ein-dreieck': fv('Nimmt für den Mantel der Pyramide nur ein Seitendreieck oder nicht alle.', 'Der Mantel besteht aus allen Seitendreiecken. Eine quadratische Pyramide hat vier davon.'),
  'schraegbild-ellipse-kreis': fv('Zeichnet die Grundfläche des Zylinders im Schrägbild als Kreis statt als Ellipse.', 'Von schräg oben sieht ein Kreis flach aus. Zeichne eine Ellipse, so breit wie der Durchmesser und halb so hoch.'),
  // Klasse 9, Kapitel 8 (ADR 0085)
  'pfad-addiert': fv('Addiert die Wahrscheinlichkeiten entlang eines Pfades, statt sie zu multiplizieren (zweimal Rot bei 2⁄5: 2⁄5 + 2⁄5 = 4⁄5).', 'Entlang eines Pfades wird malgenommen (Produktregel). Das Ergebnis ist kleiner als jeder Ast, denn beide Stufen müssen klappen.'),
  'pfade-multipliziert': fv('Multipliziert die Wahrscheinlichkeiten verschiedener Pfade eines Ereignisses, statt sie zu addieren.', 'Verschiedene Pfade eines Ereignisses werden addiert (Summenregel). Jeder Pfad ist ein eigener Weg zum Ereignis.'),
  'aeste-nicht-eins': fv('Ergänzt einen Ast im Baumdiagramm so, dass die Äste an einem Knoten nicht zusammen 1 ergeben.', 'Von jedem Punkt im Baum gehen alle Möglichkeiten aus. Ihre Wahrscheinlichkeiten ergeben zusammen 1.'),
  'ohne-zuruecklegen-gleich': fv('Rechnet beim Ziehen ohne Zurücklegen auf der zweiten Stufe mit denselben Anzahlen wie auf der ersten (oder zählt bei Codes ohne Wiederholung wie mit Wiederholung).', 'Nach dem ersten Zug fehlt eine Kugel: Zähler und Nenner werden kleiner. Ohne Wiederholung hat jede weitere Stelle eine Möglichkeit weniger.'),
  'zaehlprinzip-addiert': fv('Addiert die Anzahlen der Möglichkeiten der Stufen, statt sie zu multiplizieren (3 Hosen und 4 T-Shirts gäben 7 Outfits).', 'Zu jeder Hose passt jedes T-Shirt. Zeichne den Baum: An jedem der 3 Äste hängen 4 Äste, das sind 3 · 4 = 12 Pfade.'),
  'mindestens-n-mal-p': fv('Rechnet „mindestens einmal“ als n · p (bei zwei Würfen 1⁄6 + 1⁄6 = 1⁄3; bei sechs Würfen sei eine 6 sicher).', 'Die Summe n · p zählt Pfade doppelt und kann größer als 1 werden. Rechne 1 − P(keinmal).'),
  'gegenereignis-falsch': fv('Nennt als Gegenereignis nicht alle übrigen Ergebnisse (zu „mindestens 3“ sei „höchstens 3“ oder „eine 1“ das Gegenereignis).', 'Ereignis und Gegenereignis teilen alle Ergebnisse auf: Jedes Ergebnis gehört zu genau einem von beiden.'),
  'stichprobe-unpassend': fv('Hält eine kleine oder einseitig ausgewählte Stichprobe für aussagekräftig (nur Freunde, nur Vereinsmitglieder, wer sich selbst meldet).', 'Eine Stichprobe soll die ganze Gruppe abbilden: zufällig ausgewählt, aus allen Teilen der Gruppe und nicht zu klein.'),
  'hochrechnen-vertauscht': fv('Rechnet beim Hochrechnen oder bei der Rückfangmethode mit vertauschten Größen (teilt durch den Teil statt durch die Stichprobe).', 'Bestimme zuerst den Anteil in der Stichprobe: Teil durch Stichprobengröße. Nimm diesen Anteil dann von der ganzen Gruppe.'),
  // Klasse 10, Kapitel 1 „Trigonometrie“ (ADR 0086). Dazu aus früheren Kapiteln: winkelsumme, halbieren-vergessen, hoehe-schraege-seite,
  // pyth-ganze-grundseite, runden-abschneiden, sach-schritt-vergessen, umfang-flaeche-verwechselt, sach-frage-verfehlt.
  'trig-kathete-vertauscht': fv('Verwechselt Gegenkathete und Ankathete (nimmt sin statt cos oder rechnet mit der falschen Kathete).', 'Geh vom Winkel aus: Die Ankathete liegt am Winkel an, die Gegenkathete liegt ihm gegenüber.'),
  'trig-bruch-umgedreht': fv('Stellt das Seitenverhältnis verkehrt herum auf (Hypotenuse : Gegenkathete statt Gegenkathete : Hypotenuse).', 'Bei Sinus und Kosinus steht die Hypotenuse immer unten. Sinus und Kosinus sind nie größer als 1.'),
  'trig-falsch-umgestellt': fv('Stellt die Gleichung falsch um: teilt statt malzunehmen oder umgekehrt (a = c : sin α statt a = c · sin α).', 'Setze erst ein und stelle dann um: Aus sin α = a : c wird a = c · sin α. Steht die gesuchte Seite unten, teilst du.'),
  'trig-umkehr-vergessen': fv('Nimmt für einen gesuchten Winkel sin, cos oder tan des Seitenverhältnisses statt der Umkehrtaste (sin 0,5 statt sin⁻¹ 0,5).', 'Für einen Winkel brauchst du die Umkehrtaste: SHIFT und dann sin, cos oder tan. Das Ergebnis ist ein Winkel in Grad.'),
  'trig-bogenmass': fv('Rechnet mit dem Taschenrechner im Bogenmaß (RAD) statt im Gradmaß (DEG).', 'Sieh oben im Display nach: Dort muss D oder DEG stehen. sin 30° ist 0,5.'),
  'trig-ohne-rechten-winkel': fv('Wendet Sinus, Kosinus oder Tangens in einem Dreieck ohne rechten Winkel an.', 'Sinus, Kosinus und Tangens gelten nur im rechtwinkligen Dreieck. Zeichne eine Höhe ein, dann entstehen rechtwinklige Teildreiecke.'),
  'trig-hypotenuse-falsch': fv('Hält eine Kathete für die Hypotenuse, oft die waagrechte oder die mit c bezeichnete Seite.', 'Die Hypotenuse liegt dem rechten Winkel gegenüber und ist die längste Seite.'),
  'trig-zu-frueh-gerundet': fv('Rundet Zwischenergebnisse (oder den Wert von sin, cos, tan) früh und erhält dadurch ein ungenaues Endergebnis.', 'Rechne mit dem ganzen Wert im Taschenrechner weiter. Runde erst das Endergebnis.'),
  'trig-vorzeichen-quadrant': fv('Gibt am Einheitskreis für Winkel über 90° das Vorzeichen von Sinus oder Kosinus falsch an.', 'Links von der y-Achse ist der Kosinus negativ, unter der x-Achse ist der Sinus negativ.'),
  'trig-zweiter-winkel': fv('Findet zu einem Sinuswert zwischen 0° und 360° nur einen Winkel und übersieht den zweiten.', 'Die Welle trifft fast jede Höhe zweimal. Der zweite Winkel ist 180° minus der erste (bei negativen Werten liegen beide über 180°).'),
  // Klasse 10, Kapitel 2 „Potenzen“ (ADR 0087)
  'pot-negativ-vorzeichen': fv('Hält eine Potenz mit negativem Exponenten für eine negative Zahl (2⁻³ = −8).', 'Der negative Exponent heißt Kehrwert, nicht Minus: 2⁻³ = 1 geteilt durch 2³ = 1⁄8.'),
  'pot-kehrwert-vergessen': fv('Beachtet den negativen Exponenten nicht oder bildet den Kehrwert nicht (2⁻³ = 8).', 'Ein negativer Exponent heißt: 1 geteilt durch die Potenz. 2⁻³ = 1⁄8, und 1⁄8 ist kleiner als 1⁄2.'),
  'pot-null': fv('Rechnet mit dem Exponenten 0 falsch (5⁰ = 0 oder 5⁰ = 5).', 'Jede Zahl außer 0 hoch 0 ist 1. Das passt zur Reihe 5² = 25, 5¹ = 5, 5⁰ = 1: Immer wird durch 5 geteilt.'),
  'pot-exponenten-multipliziert': fv('Multipliziert die Exponenten beim Multiplizieren von Potenzen mit gleicher Basis (a² · a³ = a⁶).', 'Schreibe aus: a² · a³ = a · a · a · a · a = a⁵. Beim Multiplizieren werden die Exponenten addiert.'),
  'pot-exponenten-addiert': fv('Addiert die Exponenten beim Potenzieren einer Potenz ((a²)³ = a⁵).', 'Schreibe aus: (a²)³ = a² · a² · a² = a⁶. Beim Potenzieren werden die Exponenten multipliziert.'),
  'pot-exponenten-dividiert': fv('Dividiert die Exponenten beim Dividieren von Potenzen mit gleicher Basis (a⁶ : a² = a³) oder addiert sie.', 'Beim Dividieren werden die Exponenten subtrahiert: a⁶ : a² = a⁴. Zwei der sechs Faktoren kürzen sich weg.'),
  'pot-basen-multipliziert': fv('Verändert bei gleicher Basis auch die Basis (2³ · 2⁴ = 4⁷ oder 4¹²).', 'Bei gleicher Basis bleibt die Basis stehen. Nur die Exponenten werden addiert: 2³ · 2⁴ = 2⁷.'),
  'pot-ungleiche-basis': fv('Wendet ein Potenzgesetz an, obwohl weder die Basis noch der Exponent gleich ist (2³ · 3⁴ = 6⁷).', 'Ein Potenzgesetz passt nur bei gleicher Basis oder bei gleichem Exponenten. Sonst rechnest du jede Potenz einzeln aus.'),
  'pot-exponent-auch': fv('Verändert bei gleichem Exponenten auch den Exponenten (2³ · 5³ = 10⁶ oder 10⁹).', 'Bei gleichem Exponenten bleibt der Exponent stehen. Nur die Basen werden multipliziert: 2³ · 5³ = 10³.'),
  'pot-vorzahl-nicht-potenziert': fv('Potenziert in einer Klammer nicht jeden Faktor ((3x)² = 3x²) oder bezieht einen Exponenten auf eine Vorzahl, zu der er nicht gehört.', 'Der Exponent hinter der Klammer gilt für jeden Faktor in der Klammer: (3x)² = 3² · x² = 9x². Ohne Klammer gehört er nur zur Variablen.'),
  'pot-komma-richtung': fv('Verschiebt das Komma bei einer Zehnerpotenz in die falsche Richtung oder um die falsche Zahl von Stellen.', 'Ein positiver Exponent macht die Zahl groß, ein negativer macht sie klein. Der Exponent sagt, um wie viele Stellen das Komma springt.'),
  'pot-bruch-exponent': fv('Rechnet mit einem Bruch als Exponenten wie mit einer Malaufgabe oder einem Bruch (8¹⁄³ = 8⁄3 oder 9¹⁄² = 4,5).', 'Ein Bruch als Exponent ist eine Wurzel: hoch ½ ist die Quadratwurzel, hoch ⅓ die Kubikwurzel. Die Kubikwurzel aus 8 ist 2.'),
  'pot-wurzel-vertauscht': fv('Vertauscht bei einem Bruch als Exponenten Zähler und Nenner (x²⁄³ als Quadratwurzel aus x³).', 'Der Nenner ist der Wurzelexponent, der Zähler der Exponent der Potenz: x²⁄³ ist die dritte Wurzel aus x².'),
  'pot-summe': fv('Wendet ein Potenzgesetz auf eine Summe oder Differenz an (2³ + 2⁴ = 2⁷ oder (a + b)² = a² + b²).', 'Die Potenzgesetze gelten nur für Mal und Geteilt. Bei Plus und Minus rechnest du jede Potenz einzeln aus: 2³ + 2⁴ = 8 + 16 = 24.'),
  // Klasse 10, Kapitel 3 „Körper“ (ADR 0088). Dazu aus früheren Kapiteln: radius-durchmesser, pi-vergessen, zyl-…, pyr-…, pyth-…, trig-…,
  // klebeflaeche-mitgezaehlt, volumen-oberflaeche-verwechselt, sach-schritt-vergessen, sach-frage-verfehlt, runden-abschneiden.
  'keg-hoehe-mantellinie': fv('Verwechselt beim Kegel die Körperhöhe h_K und die Mantellinie s (rechnet das Volumen mit s oder den Mantel mit h_K).', 'Die Körperhöhe steht senkrecht auf der Grundfläche, die Mantellinie liegt schräg auf dem Mantel. V braucht h_K, M braucht s.'),
  'keg-drittel-vergessen': fv('Rechnet beim Volumen des Kegels π · r² · h_K wie beim Zylinder und teilt nicht durch 3.', 'Dreimal der Kegel füllt den Zylinder mit gleichem Radius und gleicher Körperhöhe. V = 1⁄3 · π · r² · h_K.'),
  'keg-mantel-zwei-pi': fv('Rechnet den Mantel des Kegels mit 2 · π · r · s wie beim Zylinder.', 'Der Mantel des Kegels ist ein Kreisausschnitt, kein Rechteck: M = π · r · s.'),
  'keg-netz-winkel': fv('Rechnet den Mittelpunktswinkel des Mantels verkehrt (360° · s : r) oder hält den Mantel für einen Halbkreis.', 'Der Bogen des Mantels ist so lang wie der Umfang des Grundkreises: α = 360° · r : s.'),
  'keg-oeffnung-halb': fv('Gibt als Öffnungswinkel nur den halben Winkel an der Spitze an (den Winkel im rechtwinkligen Teildreieck).', 'Das Teildreieck aus r, h_K und s hat an der Spitze den halben Öffnungswinkel. Verdopple ihn.'),
  'kug-hochzahl': fv('Vertauscht bei der Kugel die Hochzahlen: rechnet das Volumen mit r² oder den Oberflächeninhalt mit r³.', 'Ein Volumen hat drei Längen als Faktoren (r³), eine Fläche zwei (r²). V = 4⁄3 · π · r³, O = 4 · π · r².'),
  'kug-vier-drittel': fv('Lässt beim Volumen der Kugel den Faktor 4⁄3 weg oder rechnet mit 3⁄4 oder 4.', 'V = 4⁄3 · π · r³. Tippe 4 : 3 · π · r³ in den Taschenrechner.'),
  'kug-wurzel-falsch': fv('Zieht beim Rückwärtsrechnen die falsche Wurzel (√ statt ∛ beim Volumen) oder vergisst die Wurzel.', 'Steht r³ da, brauchst du die dritte Wurzel. Steht r² da, die Quadratwurzel.'),
  'kug-halbkugel-kreis': fv('Vergisst bei der Oberfläche der Halbkugel die ebene Kreisfläche oder zählt sie mit, obwohl sie offen oder verklebt ist.', 'Die Wölbung der Halbkugel ist 2 · π · r². Die Kreisfläche π · r² kommt nur dazu, wenn sie außen liegt.'),
  'kug-ein-kreis': fv('Rechnet den Oberflächeninhalt der Kugel mit π · r² (ein Kreis) oder 2 · π · r².', 'Die Kugel hat eine Oberfläche so groß wie vier Kreise mit ihrem Radius: O = 4 · π · r².'),
  'dichte-vergessen': fv('Gibt das Volumen als Masse an oder teilt durch die Dichte, statt malzunehmen.', 'Die Dichte sagt, wie viel Gramm ein Kubikzentimeter wiegt: Masse = Volumen · Dichte.'),
  'cav-schief-anders': fv('Meint, ein schiefer Körper habe ein anderes Volumen als der gerade Körper mit gleicher Grundfläche und gleicher Körperhöhe.', 'Verschiebe einen Stapel Münzen: Jede Schicht bleibt gleich groß. Gleiche Grundfläche und gleiche Höhe heißt gleiches Volumen (Satz von Cavalieri).'),
  'hohlraum-addiert': fv('Addiert den Hohlraum oder die Bohrung zum Volumen, statt sie abzuziehen (oder zieht bei der Oberfläche die Innenfläche ab).', 'Was herausgenommen wird, fehlt im Volumen: abziehen. Die Wand des Hohlraums kommt aber zur Oberfläche dazu.'),
  'streckenzug-netz': fv('Überträgt einen Streckenzug auf dem Körper falsch ins Netz (falsche Fläche, falsche Richtung) oder rechnet die Luftlinie.', 'Geh den Weg Fläche für Fläche nach. Im Netz liegen die Seitenflächen nebeneinander, der Weg geht dort geradeaus weiter.'),
  'prozent-vergleich-grundwert': fv('Nimmt beim Vergleich in Prozent den falschen Grundwert (teilt durch den größeren statt durch den Wert, mit dem verglichen wird).', '„Um wie viel Prozent größer als A?“ heißt: Unterschied geteilt durch A.'),
  // Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089).
  'exp-linear-gerechnet': fv('Rechnet exponentielles Wachstum linear: addiert in jedem Zeitschritt den gleichen Betrag oder nimmt den Prozentsatz mal die Zahl der Schritte.', 'Der Bestand wird in jedem Zeitschritt mit dem Wachstumsfaktor malgenommen. Der Zuwachs wird dabei jedes Mal größer.'),
  'exp-abnahme-faktor': fv('Nimmt bei einer Abnahme um p % den Faktor 1 + p : 100 oder nur p : 100 statt 1 − p : 100.', 'Bei einer Abnahme bleibt weniger als 100 % übrig. Bei 20 % weniger bleiben 80 %, der Faktor ist 0,8.'),
  'exp-mal-n': fv('Rechnet q · n statt qⁿ.', 'Der Faktor q wird n-mal hintereinander malgenommen. Das ist q hoch n, nicht q mal n.'),
  'exp-rueckwaerts-mal': fv('Nimmt beim Zurückrechnen auf einen früheren Wert mit dem Faktor mal, statt durch ihn zu teilen.', 'Zurück in der Zeit geht es mit der Umkehrung: Teile durch den Faktor.'),
  'exp-wurzel-geteilt': fv('Teilt den Gesamtfaktor oder den gesamten Zuwachs durch die Zahl der Schritte, statt die n-te Wurzel zu ziehen.', 'Gesucht ist die Zahl, die n-mal mit sich selbst malgenommen den Gesamtfaktor ergibt. Das ist die n-te Wurzel.'),
  'exp-schwelle-abgerundet': fv('Rundet bei „zum ersten Mal erreicht“ ab oder kaufmännisch, statt auf den nächsten vollen Zeitschritt aufzurunden.', 'Nach dem abgerundeten Zeitschritt ist der Wert noch nicht erreicht. Erst der nächste volle Zeitschritt reicht.'),
  'log-vertauscht': fv('Vertauscht beim Logarithmus Basis, Exponent und Potenzwert (liest log₂(8) als 2⁸ oder als 8²).', 'log₂(8) fragt: 2 hoch wie viel ist 8? Die Antwort ist der Exponent.'),
  'log-geteilt': fv('Teilt beim Logarithmus den Wert durch die Basis (log₂(8) = 4) oder teilt in der Exponentialgleichung durch die Basis.', 'Die gesuchte Zahl steht im Exponenten. Frage: Wie oft muss ich die Basis mit sich selbst malnehmen?'),
  'log-basis-wert': fv('Vertauscht bei n = log(c) : log(q) Zähler und Nenner oder teilt nur c durch q.', 'Oben steht der Logarithmus des Werts, unten der Logarithmus des Faktors: n = log(c) : log(q).'),
  'halbwert-linear': fv('Meint, nach zwei Halbwertzeiten sei nichts mehr da (oder nach zwei Verdopplungszeiten das Dreifache).', 'Nach jeder Halbwertzeit halbiert sich der Rest: erst die Hälfte, dann ein Viertel, dann ein Achtel.'),
  'verdopplung-hundert-durch-p': fv('Rechnet die Verdopplungszeit als 100 : p, als würde der Zuwachs immer gleich bleiben.', 'Der Zuwachs wird jedes Mal größer. Deshalb verdoppelt sich der Bestand früher. Rechne mit qⁿ = 2.'),
  'linear-exponentiell-verwechselt': fv('Verwechselt lineares und exponentielles Wachstum.', 'Bilde die Unterschiede und die Quotienten der Werte. Gleicher Unterschied heißt linear, gleicher Quotient heißt exponentiell.'),
  // Klasse 10, Kapitel 5 „Lineare und quadratische Funktionen“ (ADR 0090).
  'ungl-eine-grenze': fv('Gibt bei einer quadratischen Ungleichung nur eine Grenze an (x > 3 statt x < −1 oder x > 3), als wäre sie linear.', 'Eine Parabel schneidet die x-Achse an zwei Stellen. Die Lösung einer quadratischen Ungleichung hat deshalb zwei Grenzen: Sie liegt zwischen den Nullstellen oder außerhalb.'),
  'ungl-falsche-seite': fv('Nimmt bei einer quadratischen Ungleichung den falschen Bereich: zwischen den Nullstellen statt außerhalb oder umgekehrt.', 'Schau, wo die Parabel unter der x-Achse liegt (y < 0) und wo darüber (y > 0). Bei einer nach oben geöffneten Parabel liegt der Bereich mit y < 0 zwischen den Nullstellen.'),
  'par-mitte-nullstellen': fv('Bestimmt die Stelle des Scheitels aus den Nullstellen falsch, zum Beispiel als halben Abstand (x₂ − x₁) : 2 oder als eine der Nullstellen.', 'Der Scheitel liegt genau in der Mitte zwischen den Nullstellen: x = (x₁ + x₂) : 2. Dann setzt du x ein und erhältst y.'),
  'par-pq-aus-scheitelform': fv('Liest p und q der Normalform direkt aus der Scheitelform ab: Aus y = (x − 2)² + 3 wird y = x² − 2x + 3.', 'Löse die Klammer mit der binomischen Formel auf: (x − 2)² + 3 = x² − 4x + 4 + 3 = x² − 4x + 7.'),
  'abstand-ohne-wurzel': fv('Rechnet beim Abstand zweier Punkte nur (Δx)² + (Δy)² oder Δx + Δy und vergisst die Wurzel.', 'Der Abstand ist die Hypotenuse im Steigungsdreieck: d = √((Δx)² + (Δy)²). Am Ende kommt die Wurzel.'),
  'winkel-steigung-grad': fv('Nimmt beim Steigungswinkel die Steigung selbst als Winkel, rechnet tan(m) statt tan⁻¹(m) oder den Kehrwert.', 'Im Steigungsdreieck gilt tan(α) = Δy : Δx = m. Den Winkel bekommst du mit α = tan⁻¹(m).'),
  // Klasse 10, Kapitel 6 (ADR 0091)
  'erw-ohne-einsatz': fv('Berechnet beim Erwartungswert nur die durchschnittliche Auszahlung und zieht den Einsatz nicht ab.', 'Der Spieler bezahlt bei jedem Spiel den Einsatz. Erwartungswert = Summe aus Wahrscheinlichkeit mal Auszahlung, minus Einsatz.'),
  'erw-ohne-wahrscheinlichkeit': fv('Addiert oder mittelt die Auszahlungen, ohne sie mit ihren Wahrscheinlichkeiten zu gewichten.', 'Eine seltene Auszahlung zählt weniger als eine häufige. Nimm jede Auszahlung mit ihrer Wahrscheinlichkeit mal und addiere dann.'),
  'gleichzeitig-ein-pfad': fv('Rechnet bei „eine rote und eine blaue Kugel“ oder beim gleichzeitigen Ziehen nur einen Pfad (erst Rot, dann Blau) und vergisst die zweite Reihenfolge.', 'Zu zwei verschiedenen Farben gehören zwei Pfade: Rot–Blau und Blau–Rot. Rechne beide aus und addiere sie.'),
  'ohne-zuruecklegen-nur-zaehler': fv('Verkleinert beim Ziehen ohne Zurücklegen auf der zweiten Stufe nur den Zähler und lässt den Nenner gleich (3⁄5 · 2⁄5).', 'Nach dem ersten Zug fehlt eine Kugel im Beutel. Auch die Anzahl aller Kugeln, also der Nenner, wird um 1 kleiner.'),
  'fair-gleiche-felder': fv('Hält ein Spiel mit Einsatz für fair, wenn es gleich viele Gewinnfelder wie Nieten gibt oder Gewinnen und Verlieren gleich wahrscheinlich sind.', 'Bei einem Spiel mit Einsatz zählen auch die Beträge. Fair ist es, wenn der Erwartungswert 0 € ist.'),
  'laplace-immer': fv('Nimmt an, dass alle Ergebnisse gleich wahrscheinlich sind, obwohl sie es nicht sind (alle Augensummen, zwei Seiten einer Reißzwecke).', 'Die Formel „günstige durch mögliche“ gilt nur, wenn alle Ergebnisse gleich wahrscheinlich sind. Zähle sonst feiner, zum Beispiel alle 36 Würfe.'),
  // Klasse 10, Kapitel 7 (ADR 0092)
  'muster-nur-zuwachs': fv('Nimmt bei einem Muster nur den Zuwachs mal die Nummer der Figur und vergisst den festen Teil (4 · n statt 4 · n + 1).', 'Prüfe mit Figur 1: Der Term muss genau die Anzahl im Bild liefern. Was fehlt, kommt als feste Zahl dazu.'),
  'muster-vertauscht': fv('Vertauscht im Term den Zuwachs und den festen Teil (1 · n + 4 statt 4 · n + 1).', 'Vor dem n steht die Zahl, die von Figur zu Figur dazukommt. Die feste Zahl steht allein.'),
  'muster-nur-erste-figur': fv('Prüft einen Term nur an der ersten Figur oder setzt ein Muster aus nur einem Schritt fort.', 'Ein Term passt erst, wenn er für Figur 1, Figur 2 und Figur 3 die richtige Anzahl liefert.'),
  'muster-proportional': fv('Rechnet bei einem Muster proportional: doppelte Nummer, doppelte Anzahl.', 'Das gilt nur, wenn der Term keine feste Zahl hat. Rechne die Anzahl mit dem Term oder Schritt für Schritt aus.'),
};
for (const [id, f] of Object.entries(fehlvorstellungen)) {
  if (!KIND[id]) throw new Error(`Fehlvorstellung ${id} hat keinen Kindersatz`);
  f.kind = KIND[id];
}

// ---------- Bausteine ----------
// Einfache Sprache: jeder Satz in einer eigenen Zeile.
// Ein Platz in sechs(), der eine feste Aufgabe zeigt (ADR 0073). Der alte Erzeuger läuft weiter, damit die Zufallszahlen der
// folgenden Plätze gleich bleiben; sein Ergebnis wird verworfen. Was die feste Aufgabe zieht (Reihenfolge der Antworten), zählt nicht mit.
export const ersetze = (alt, neu) => () => { if (!alt()) return null; const vorher = saat, a = neu(); saat = vorher; return a; };
export const mitErsatz = (ersatz, plaetze) => plaetze.map((f, i) => (ersatz[i] ? ersetze(f, ersatz[i]) : f));
export const Z = (...zeilen) => zeilen.filter((z) => z != null && z !== false).join('\n');
export const h3 = (tipp, beispiel, loesungsschritt) => ({ tipp, beispiel, loesungsschritt });
export const h2 = (tipp, loesungsschritt) => ({ tipp, loesungsschritt });
export const h1 = (tipp) => ({ tipp });

// `extra`: { einheit, bild, nachweis, ziffernfelder }. Als Text gilt es als Einheit (alte Schreibweise).
const mit = (extra) => (typeof extra === 'string' ? { einheit: extra } : Object.fromEntries(Object.entries(extra ?? {}).filter(([, v]) => v != null)));
export const zahl = (text, loesung, typischeFehler, hilfen, extra) => ({ format: 'zahl', text, loesung, typischeFehler: typischeFehler ?? [], hilfen, ...mit(extra) });
export const opt = (text, richtig = false, fehlvorstellung) => ({ text, richtig, ...(fehlvorstellung ? { fehlvorstellung } : {}) });
export const auswahl = (text, optionen, hilfen, extra) => ({
  format: 'auswahl', text, mehrfach: extra === true || extra?.mehrfach === true, optionen: mische(optionen), hilfen,
  ...(typeof extra === 'object' ? mit({ ...extra, mehrfach: undefined }) : {}),
});
const lueckenVon = (werte) => Object.fromEntries(Object.entries(werte).map(([n, w]) => [n, Array.isArray(w) ? { loesung: w[0], typischeFehler: w[1] ?? [] } : { loesung: w, typischeFehler: [] }]));
// Lückentext: Im Text stehen {{name}}, `werte` nennt je Lücke die Lösung oder [Lösung, typische Fehler].
export const luecken = (text, werte, hilfen, extra) => ({ format: 'luecken', text, luecken: lueckenVon(werte), hilfen, ...mit(extra) });
// Klasse 7, Kapitel 3 (ADR 0061): Term frei eintippen. `fehler` als [[Term, Fehlvorstellung]]; was der Lösung gleichwertig ist oder doppelt vorkommt, entfällt.
// `extra.form`: 'frei' (jeder gleichwertige Term zählt) oder 'ausgeklammert'; `extra.hoch`: die Taste „²“ (bei 3 auch „³“).
export function term(text, loesung, variablen, fehler, hilfen, extra) {
  const gesehen = [loesung];
  const typischeFehler = (fehler ?? []).filter(([w]) => w != null && liesTerm(w) && !gesehen.some((x) => gleichwertig(x, w)) && gesehen.push(w)).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
  return { format: 'term', text, loesung, variablen, typischeFehler, hilfen, ...mit(extra) };
}
// Klasse 7, Kapitel 4 (ADR 0062): Gleichung lösen. `gl` ist die Ausgangsgleichung, `loesung` die Lösung als Text („5“, „−2,5“, „7⁄2“),
// `weg` 'kette' (Umformungskette) oder 'ergebnis' (nur x = …). `fehler` als [[Wert, Fehlvorstellung]]; was der Lösung gleicht oder doppelt ist, entfällt.
// `extra`: schritte (Auswahl der Umformungen auf G), zeilen, probe, fuer, aufstellen, antwort, kettentext, ergebnistext.
export function gleichung(text, gl, loesung, weg, fehler, hilfen, extra) {
  const gesehen = new Set([String(loesung)]);
  const typischeFehler = (fehler ?? []).filter(([w]) => w != null && !gesehen.has(String(w)) && gesehen.add(String(w))).map(([wert, fehlvorstellung]) => ({ wert: String(wert), fehlvorstellung }));
  // Nachweis: Der Prüfer rechnet die Lösung der Gleichung ohnehin selbst nach (tools/pruefe-gleichungen.mjs).
  const nachweis = [...(extra?.nachweis ?? []), { art: 'frei', grund: `${gl} hat die Lösung ${loesung}` }];
  return { format: 'gleichung', text, gleichung: gl, loesung: String(loesung), weg, typischeFehler, hilfen, ...mit(extra), nachweis };
}
// Klasse 9, Kapitel 2 (ADR 0079): die Lösungen einer quadratischen Gleichung, keine, eine oder zwei. `lsg` als Texte („−5“, „7⁄2“, „−2 + √3“),
// `fehler` als [[[Werte], Fehlvorstellung]]; eine Fehlerliste, die der Lösung gleicht oder doppelt vorkommt, entfällt.
export function loesungen(text, lsg, fehler, hilfen, extra) {
  const k = (w) => [...w].map(String).sort().join('|'), gesehen = new Set([k(lsg)]);
  const typischeFehler = (fehler ?? []).filter(([w, f]) => w && f && !gesehen.has(k(w)) && gesehen.add(k(w))).map(([werte, fehlvorstellung]) => ({ werte: werte.map(String), fehlvorstellung }));
  return { format: 'loesungen', text, loesungen: lsg.map(String), typischeFehler, hilfen, ...mit(extra) };
}
export const L = (name) => ({ luecke: name });
export const tabelle = (text, kopf, zeilen, werte, hilfen, extra) => ({
  format: 'tabelle', text,
  tabelle: { kopf: kopf.map(String), zeilen: zeilen.map((z) => z.map((c) => (typeof c === 'object' ? c : String(c)))) },
  luecken: lueckenVon(werte), hilfen, ...mit(extra),
});
export const teil = (text, loesung, einheit, typischeFehler = []) => ({ format: 'zahl', text, loesung, ...(einheit ? { einheit } : {}), typischeFehler });
export const sach = (text, teile, hilfen, extra) => ({ format: 'sachaufgabe', text, teile, hilfen, ...mit(extra) });
// Säulendiagramm: d = { titel, einheit, max, schritt, hilfslinien?, werteZeigen?, saeulen: [[name, wert]] }
export const diagramm = (text, d, teile, hilfen, extra) => ({ format: 'diagramm', text, diagramm: { ...d, saeulen: d.saeulen.map(([name, wert]) => ({ name, wert })) }, teile, hilfen, ...mit(extra) });
// Strichliste anlegen: zeilen = [[name, loesung, start?]]. buendeln: 'auto' (der fünfte Strich wird von selbst quer gesetzt, F und G)
// oder 'selbst' (das Kind setzt den Querstrich selbst, M und E).
export const strichlisteAnlegen = (text, zeilen, buendeln, hilfen, extra) => ({ format: 'strichliste', text, buendeln,
  zeilen: zeilen.map(([name, loesung, start]) => ({ name, loesung, ...(start ? { start } : {}) })), hilfen, ...mit(extra) });
// Säulendiagramm zeichnen: d = { titel, einheit, max, schritt, fein, saeulen: [[name, wert, art]] } mit art 'offen' (zu zeichnen),
// eine Zahl (offen, steht schon auf dieser falschen Höhe) oder fehlend (vorgegeben).
export const zeichnen = (text, d, hilfen, extra) => ({ format: 'zeichnen', text,
  diagramm: { ...d, saeulen: d.saeulen.map((x) => (Array.isArray(x) ? x : null)).map((x, i) => x === null ? { ...d.saeulen[i] } : (([name, wert, art]) => ({ name, wert, ...(art === 'offen' ? { offen: true } : typeof art === 'number' ? { offen: true, start: art } : {}) }))(x)) },
  hilfen, ...mit(extra) });
export const zuordnen = (text, paare, hilfen, extra) => ({ format: 'zuordnen', text, paare: paare.map(([links, rechts]) => ({ links: String(links), rechts: String(rechts) })), hilfen, ...mit(extra) });
export const strahl = (eingabe, text, bild, loesung, typischeFehler, hilfen, extra) => ({ format: 'zahlenstrahl', eingabe, text, strahl: bild, loesung, typischeFehler: typischeFehler ?? [], hilfen, ...mit(extra) });

// ---------- Kapitel 2: Natürliche Zahlen ----------
// Ordnen: `richtig` ist die verlangte Reihenfolge (Texte). Die Karten liegen gemischt da, nie schon richtig.
// extra: { umgekehrt (Fehlvorstellung, wenn genau falsch herum sortiert), links, rechts (Beschriftung der Enden) }
export function ordnen(text, richtig, hilfen, extra) {
  const loesung = richtig.map(String);
  let karten = mische(loesung);
  for (let i = 0; i < 50 && (karten.join() === loesung.join() || karten.join() === [...loesung].reverse().join()); i++) karten = mische(loesung);
  return { format: 'ordnen', text, karten, loesung, hilfen, ...mit(extra) };
}
// Zeichenfolge: römische Zahlzeichen oder eine Zahl im Zweiersystem. typischeFehler: [[zeichen, fehlvorstellung]]
export const ROEMISCH_TASTEN = ['I', 'V', 'X', 'L', 'C', 'D', 'M'];
export function zeichen(text, loesung, tasten, typischeFehler, hilfen, extra) {
  const gesehen = new Set([loesung]);
  const fehler = (typischeFehler ?? []).filter(([w]) => w && !gesehen.has(w) && gesehen.add(w)).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
  return { format: 'zeichen', text, loesung, tasten, typischeFehler: fehler, hilfen, ...mit(extra) };
}
// Schätzen ab M: Die Lösung ist die wahre Anzahl im Schätzbild, richtig ist alles im Schätzbereich (20 % nach oben und unten).
// typischeFehler: [[von, bis, fehlvorstellung]]
export const SCHAETZ_ANTEIL = 5; // ein Fünftel
export function schaetzen(text, bild, einheit, typischeFehler, hilfen, extra) {
  const n = summe(bild.felder.flat());
  return { format: 'schaetzen', text, bild, loesung: n, bereich: [Math.ceil(n - n / SCHAETZ_ANTEIL), Math.floor(n + n / SCHAETZ_ANTEIL)], einheit,
    typischeFehler: (typischeFehler ?? []).map(([von, bis, fehlvorstellung]) => ({ von, bis, fehlvorstellung })), hilfen, ...mit(extra) };
}
// Stellenwerttafel zum Eintragen: spalten = Namen, zeilen = Ziffern, '' oder L(name). gruppen: [[name, spaltenzahl]] für die Dreierblöcke.
export function stellentafel(text, spalten, zeilen, werte, hilfen, extra, gruppen) {
  const t = tabelle(text, spalten, zeilen, werte, hilfen, extra);
  t.tabelle.art = 'stellentafel';
  if (gruppen) t.tabelle.gruppen = gruppen.map(([name, n]) => ({ name, spalten: n }));
  return t;
}
// ---------- Kapitel 6: Größen und Sachaufgaben (ADR 0033) ----------
// Größe eingeben: Die Lösung steht in der kleinsten Einheit (Cent, Millimeter, Milligramm, Sekunde). `einheit` ist die Einheit der Anzeige.
// extra.einheiten: Das Kind wählt die Einheit selbst aus dieser Liste (ab M). typischeFehler: [[wert in der kleinsten Einheit, fehlvorstellung]]
export const groesse = (text, art, loesung, einheit, typischeFehler, hilfen, extra) => ({ format: 'groesse', text, groesse: art, loesung, einheit,
  typischeFehler: fehlerliste(loesung, (typischeFehler ?? []).filter(([w]) => w > 0)), hilfen, ...mit(extra) });
// Nachweis mit Größen: G('3 · 250 g = 750 g') ist eine Rechnung, G(rechnung, 2) gehört zu Teil 2 einer Sachaufgabe.
export const G = (rechnung, teil) => (teil ? { art: 'groesse', rechnung, teil } : rechnung);
// Eine Größe, die das Bild zeigt (Geld, Uhr, Waage, Karte).
export const BG = (groesseText, teil) => ({ art: 'bildgroesse', groesse: groesseText, ...(teil ? { teil } : {}) });
export const HILFSGROESSE = (groesseText, grund) => ({ groesse: groesseText, grund });
export const UEBRIG = (groesseText) => ({ groesse: groesseText, grund: 'überflüssige Angabe' });
// Auswahl als Teil einer Sachaufgabe: art 'angaben' (wichtige Angaben, mehrfach), 'rechnung', 'antwort' oder 'fehlt'.
export const teilWahl = (art, text, optionen, mehrfach = false) => ({ art, text, optionen: mische(optionen), ...(mehrfach ? { mehrfach: true } : {}) });
// Einheitentafel zum Eintragen: gruppen [[einheit, spaltenzahl]], kopf je Spalte ('H', 'Z', 'E' oder ''), zeilen aus Ziffern, '' oder L(name).
// ablesen: { text, luecke, einheit } fragt unter der Tafel nach der Größe in einer Einheit.
export function einheitentafel(text, gruppen, kopf, zeilen, werte, hilfen, extra, ablesen) {
  const t = tabelle(text, kopf, zeilen, werte, hilfen, extra);
  t.tabelle.art = 'einheitentafel';
  t.tabelle.gruppen = gruppen.map(([name, n]) => ({ name, spalten: n }));
  if (ablesen) t.tabelle.ablesen = ablesen;
  return t;
}
// Tabelle, in der jede Zeile dieselbe Größe in den Einheiten der Kopfzeile zeigt.
export function umwandeltabelle(text, kopf, zeilen, werte, hilfen, extra) {
  const t = tabelle(text, kopf, zeilen, werte, hilfen, extra);
  t.tabelle.art = 'umwandeln';
  return t;
}
// Schätzen mit Vergleichsgröße ab M: `loesung` ist das genaue Maß in `einheit`, richtig ist alles im Schätzbereich.
export const schaetzeGroesse = (text, bild, loesung, einheit, typischeFehler, hilfen, extra) => ({ format: 'schaetzen', text, bild, loesung,
  bereich: [Math.ceil(loesung - loesung / SCHAETZ_ANTEIL), Math.floor(loesung + loesung / SCHAETZ_ANTEIL)], einheit,
  typischeFehler: (typischeFehler ?? []).filter(([von, bis]) => von <= bis).map(([von, bis, fehlvorstellung]) => ({ von, bis, fehlvorstellung })), hilfen, ...mit(extra) });

// Stellenwerte bis zur Billion und die Dreierblöcke dazu.
export const STELLEN15 = ['HB', 'ZB', 'B', 'HMd', 'ZMd', 'Md', 'HM', 'ZM', 'M', 'HT', 'ZT', 'T', 'H', 'Z', 'E'];
export const BLOCKNAMEN = ['Billionen', 'Milliarden', 'Millionen', 'Tausender', 'Einer'];
export const stellenFuer = (anzahl) => STELLEN15.slice(-anzahl);
export const bloeckeFuer = (anzahl) => { const n = Math.ceil(anzahl / 3); return BLOCKNAMEN.slice(-n).map((name, i) => [name, i === 0 ? anzahl - 3 * (n - 1) : 3]); };
// Zahlwort nach deutscher Rechtschreibung: bis 999 999 zusammen, Millionen und mehr als eigene Wörter.
const EINER = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZEHNER = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const bis999 = (n, ende) => {
  const h = Math.floor(n / 100), r = n % 100;
  const rest = r === 0 ? '' : r === 1 ? (ende ? 'eins' : 'ein') : r < 20 ? EINER[r] : `${r % 10 ? `${EINER[r % 10]}und` : ''}${ZEHNER[Math.floor(r / 10)]}`;
  return `${h ? `${EINER[h]}hundert` : ''}${rest}`;
};
export function zahlwort(n) {
  if (n === 0) return 'null';
  const teile = [];
  for (const [wert, eins, viele] of [[1e12, 'eine Billion', 'Billionen'], [1e9, 'eine Milliarde', 'Milliarden'], [1e6, 'eine Million', 'Millionen']]) {
    const k = Math.floor(n / wert) % 1000;
    if (k) teile.push(k === 1 ? eins : `${bis999(k, false)} ${viele}`);
  }
  const t = Math.floor(n / 1000) % 1000, e = n % 1000;
  const klein = `${t ? `${bis999(t, false)}tausend` : ''}${e ? bis999(e, true) : ''}`;
  if (klein) teile.push(klein);
  return teile.join(' ');
}
// Römische Zahlzeichen (1 bis 3999) und Zweiersystem.
const ROEM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const roemisch = (n) => { let t = ''; for (const [w, z] of ROEM) while (n >= w) { t += z; n -= w; } return t; };
// Typischer Fehler: nur zusammenzählen, ohne abzuziehen (9 wird VIIII, 40 wird XXXX).
export const roemischNurAddiert = (n) => { let t = ''; for (const [w, z] of ROEM.filter(([, x]) => x.length === 1)) while (n >= w) { t += z; n -= w; } return t; };
export const roemWert = (t) => [...t].reduce((s, c) => s + ROEM.find(([, z]) => z === c)[0], 0);
export const dual = (n) => n.toString(2);
export const TIEF2 = '₂';
// Rundet kaufmännisch auf 10, 100, 1000 …
export const rundeAuf = (n, auf) => Math.floor((n + auf / 2) / auf) * auf;
export const STELLENNAME = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender', 1000000: 'Millionen' };

// ---------- Kapitel 5: Geometrie auf dem Karogitter (ADR 0032) ----------
// Ein Gitter ist b Kästchen breit und h hoch. Punkte [x, y] in Kästchen, y nach oben. Mit achsen: true ist es ein Koordinatensystem.
export const GT = (b, h, teile = {}) => ({ b, h, ...teile });
export const PT = (n, x, y, pos) => ({ n, x, y, ...(pos ? { pos } : {}) });
export const LN = (n, a, b, art = 'gerade', stil) => ({ ...(n ? { n } : {}), a, b, art, ...(stil ? { stil } : {}) });
export const FG = (n, ecken, stil) => ({ ...(n ? { n } : {}), ecken, ...(stil ? { stil } : {}) });
export const ACHSE = (a, b) => LN(null, a, b, 'gerade', 'achse');
const fehlerPunkte = (loesung, liste) => (liste ?? []).filter(([punkte]) => punkte.length && JSON.stringify([...punkte].sort()) !== JSON.stringify([...loesung].sort())).map(([punkte, fehlvorstellung]) => ({ punkte, fehlvorstellung }));
// Gitterzeichnen: Punkte setzen. fehler: [[punkte, fehlvorstellung]]
export const gitterPunkte = (text, gitter, loesung, fehler, hilfen, extra) => ({ format: 'gitter', eingabe: 'punkte', text, gitter, loesung, typischeFehler: fehlerPunkte(loesung, fehler), hilfen, ...mit(extra) });
// Gitterzeichnen: Kästchen färben (linke untere Ecke jedes Kästchens).
export const gitterZellen = (text, gitter, loesung, fehler, hilfen, extra) => ({ format: 'gitter', eingabe: 'zellen', text, gitter, loesung, typischeFehler: fehlerPunkte(loesung, fehler), hilfen, ...mit(extra) });
// Gitterzeichnen: eine Linie durch zwei Punkte. art 'gerade' oder 'strecke', bedingung siehe src/schueler/geo.js, beispiel: zwei Punkte, die sie erfüllen.
// fehler: [[bedingung, fehlvorstellung, beispiel]]
export const gitterLinie = (text, gitter, art, bedingung, beispiel, fehler, hilfen, extra) => ({ format: 'gitter', eingabe: 'linie', linie: art, text, gitter, bedingung, beispiel,
  typischeFehler: (fehler ?? []).map(([b, fehlvorstellung, bsp]) => ({ bedingung: b, fehlvorstellung, ...(bsp ? { beispiel: bsp } : {}) })), hilfen, ...mit({ nachweis: [{ art: 'linie' }], ...extra }) });

// ---------- Kapitel 7: Kreis und Winkel (ADR 0034) ----------
// Gitterzeichnen: ein Kreis. Erst der Mittelpunkt m, dann ein Punkt auf der Kreislinie. r in Kästchen. fehler: [[{ r, m? }, fehlvorstellung]]
export const gitterKreis = (text, gitter, m, r, beispiel, fehler, hilfen, extra) => ({ format: 'gitter', eingabe: 'kreis', text, gitter, bedingung: { art: 'kreis', m, r }, beispiel: [m, beispiel],
  // Derselbe falsche Kreis zählt nur einmal (bei r = 1 ist der doppelte Radius auch r + 1); der richtige Kreis ist nie ein Fehler.
  typischeFehler: (fehler ?? []).filter(([b], i, l) => (b.r !== r || (b.m && String(b.m) !== String(m))) && l.findIndex(([x]) => x.r === b.r && String(x.m ?? m) === String(b.m ?? m)) === i)
    .map(([b, fehlvorstellung]) => ({ bedingung: b, fehlvorstellung })), hilfen, ...mit(extra) });
// ---------- Kapitel 8: Flächeninhalt und Umfang (ADR 0035) ----------
// Kästchen färben mit einer Bedingung statt einer festen Lösung: bedingung { art: 'flaeche', n?, umfang?, rechteck? }.
// `beispiel` sind Kästchen, die die Bedingung erfüllen (für das Lösungsbild). fehler: [[bedingung, fehlvorstellung]]
export const gitterFlaeche = (text, gitter, bedingung, beispiel, fehler, hilfen, extra) => ({ format: 'gitter', eingabe: 'zellen', text, gitter, bedingung: { art: 'flaeche', ...bedingung }, loesung: beispiel,
  typischeFehler: (fehler ?? []).map(([b, fehlvorstellung]) => ({ bedingung: { art: 'flaeche', ...b }, fehlvorstellung })), hilfen, ...mit({ nachweis: [{ art: 'zellen' }], ...extra }) });
// ---------- Kapitel 9: Brüche und Dezimalzahlen (ADR 0036) ----------
// Ein Bruch steht im Text als „3⁄4“ (Bruchstrich U+2044), eine gemischte Zahl als „1 3⁄4“ mit schmalem geschütztem Leerzeichen.
export const br = (z, n, g = 0) => `${g ? `${g}\u202f` : ''}${z}\u2044${n}`;
// Brucheingabe: Lösung als Bruchtext. typischeFehler: [[bruchtext, fehlvorstellung]]. extra: { genau, einheit, bild, nachweis }
export function bruch(text, loesung, typischeFehler, hilfen, extra) {
  const gesehen = new Set([loesung]);
  const fehler = (typischeFehler ?? []).filter(([w]) => w && !gesehen.has(w) && gesehen.add(w)).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
  return { format: 'bruch', text, loesung, ...(loesung.includes('\u202f') ? { gemischt: true } : {}), typischeFehler: fehler, hilfen, ...mit(extra) };
}
// Teile färben: figur { form, teile | reihen + spalten, ganze? }, ziel ist der Bruch aus dem Text, loesung die Anzahl der Teile.
export const faerben = (text, figur, ziel, loesung, typischeFehler, hilfen, extra) => ({ format: 'faerben', text, faerben: figur, loesung,
  typischeFehler: fehlerliste(loesung, typischeFehler ?? []), hilfen, ...mit({ nachweis: [{ art: 'faerben', ziel }], ...extra }) });
// Dezimalzahl eingeben: Lösung als Text („0,25“). typischeFehler: [[text, fehlvorstellung]] oder fertige Einträge { wert, fehlvorstellung }
export function dezimal(text, loesung, typischeFehler, hilfen, extra) {
  if (/^\d+$/.test(String(loesung))) loesung = Number(loesung);
  const gesehen = new Set([loesung]);
  const fehler = (typischeFehler ?? []).map((f) => (Array.isArray(f) ? { wert: f[0], fehlvorstellung: f[1] } : f)).filter((f) => f.wert != null && !gesehen.has(String(f.wert)) && gesehen.add(String(f.wert)));
  return { format: 'zahl', text, loesung, typischeFehler: fehler, hilfen, ...mit(extra) };
}
// Klasse 6, Kapitel 4 (ADR 0047): periodische Dezimalzahl. Im Text steht über jeder Ziffer der Periode ein Strich (U+0305): „0,16̅“.
export const PERIODE = '\u0305';
export const periodisch = (vor, periode) => `${vor}${[...String(periode)].map((z) => z + PERIODE).join('')}`;
// Eingabe in zwei Feldern: Ziffern vor der Periode („0,1“) und die Periode („6“). typischeFehler: [[text, fehlvorstellung]],
// der Text darf abbrechen („0,6“) oder periodisch sein („0,1̅6̅“). extra: { bild, nachweis, division }
export function periode(text, vor, per, typischeFehler, hilfen, extra) {
  const loesung = periodisch(vor, per), gesehen = new Set([loesung]);
  const fehler = (typischeFehler ?? []).filter(([w]) => w && !gesehen.has(w) && gesehen.add(w)).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung }));
  return { format: 'periode', text, loesung, typischeFehler: fehler, hilfen, ...mit(extra) };
}
// Stellenwerttafel mit Komma zum Eintragen: spalten wie ['Z', 'E', 'z', 'h'], das Komma steht nach der Spalte E.
export function kommatafel(text, spalten, zeilen, werte, hilfen, extra) {
  const t = tabelle(text, spalten, zeilen, werte, hilfen, extra);
  t.tabelle.art = 'stellentafel';
  t.tabelle.komma = spalten.indexOf('E');
  return t;
}
// Winkeldrehen: feld { b, h, s, von, l, punkte?, umlegen? }, loesung in Grad gegen den Uhrzeigersinn. typischeFehler: [[grad, fehlvorstellung]]
export const winkelDrehen = (text, feld, loesung, typischeFehler, hilfen, extra) => ({ format: 'winkel', text, winkelfeld: feld, loesung, toleranz: 2,
  typischeFehler: (typischeFehler ?? []).filter(([w]) => Math.min(Math.abs(w - loesung), 360 - Math.abs(w - loesung)) > 2).filter(([w], i, l) => l.findIndex(([x]) => x === w) === i).map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })), hilfen, ...mit(extra) });

// Stellenraster: schriftliches Rechnen mit einem Feld je Stelle (Niveaustufe F).
// `zeichen` ist '+' oder '−'. Bei einem Tausch oder Übertrag steht er schon im Raster (`hilfe`: true).
const STELLEN = ['E', 'Z', 'H', 'T'];
export function raster(text, zeichen, a, b, hilfen, { hilfe = false, extra } = {}) {
  const unten = Array.isArray(b) ? b : [b];
  if (zeichen === '−' && unten.length !== 1) throw new Error('Raster: Minus nur mit zwei Zahlen');
  const ergebnis = zeichen === '+' ? a + summe(unten) : a - unten[0];
  const n = Math.max(...[a, ...unten, ergebnis].map((x) => String(x).length));
  const stellen = (x) => String(x).padStart(n, '0').split('').map(Number);
  const kopf = ['', ...STELLEN.slice(0, n).reverse()];
  const zeilen = [['', ...ziffern(a, n)]];
  if (hilfe && zeichen === '−') {
    // Getauscht: Wo die obere Ziffer zu klein ist, steht sie um 10 größer, die Stelle links davon um 1 kleiner.
    const oben = stellen(a), u = stellen(unten[0]);
    for (let i = n - 1; i > 0; i--) if (oben[i] < u[i]) { oben[i] += 10; oben[i - 1] -= 1; }
    zeilen.push(['getauscht', ...oben.map((x, i) => (i < n - String(a).length ? '' : x))]);
  }
  for (const x of unten) zeilen.push([zeichen, ...ziffern(x, n)]);
  if (hilfe && zeichen === '+') {
    // Gemerkt: der Zehner aus einer Spalte, eingetragen in der Spalte links daneben.
    const gemerkt = Array(n).fill('');
    let u = 0;
    for (let i = n - 1; i >= 0; i--) {
      const s = summe([a, ...unten].map((x) => stellen(x)[i])) + u;
      u = Math.floor(s / 10); if (u && i > 0) gemerkt[i - 1] = u;
    }
    zeilen.push(['gemerkt', ...gemerkt]);
  }
  const namen = STELLEN.slice(0, n).reverse().map((s) => s.toLowerCase());
  const loesung = stellen(ergebnis);
  zeilen.push(['Ergebnis', ...namen.map((name) => L(name))]);
  const t = tabelle(text, kopf, zeilen, Object.fromEntries(namen.map((name, i) => [name, loesung[i]])), hilfen,
    { nachweis: [`${[a, ...unten].join(` ${zeichen} `)} = ${ergebnis}`], ...extra });
  t.tabelle.art = 'raster';
  t.tabelle.rechnung = { zeichen, zahlen: [a, ...unten], ergebnis };
  return t;
}

// Klasse 6, Kapitel 5 (ADR 0048): Rechenraster mit Kommaspalte für das schriftliche Addieren und Subtrahieren von Dezimalzahlen.
// zahlen sind Texte („2,35“). Komma steht unter Komma. Fehlende Stellen nach dem Komma sind Endnullen: auf F grau vorgezeichnet
// ({ endnull: true }), auf G ein kleines Notizfeld ({ notiz: true }), das nicht bewertet wird. Die Lücken sind die Ziffern des Ergebnisses.
const SPALTEN_GANZ = ['T', 'H', 'Z', 'E'], SPALTEN_NACH = ['z', 'h', 't'];
const dezTeile = (t) => { const [g, n = ''] = String(t).split(','); return { g, n }; };
const dezWert = (t) => { const { g, n } = dezTeile(t); return { z: Number(g + n), k: n.length }; };
const dezText = (z, k) => { const s = String(z).padStart(k + 1, '0'); return k ? `${s.slice(0, -k)},${s.slice(-k)}` : s; };
export function rasterKomma(text, zeichen, zahlen, hilfen, { endnullen = 'grau', extra } = {}) {
  if (zeichen === '−' && zahlen.length !== 2) throw new Error('Raster: Minus nur mit zwei Zahlen');
  const m = Math.max(...zahlen.map((x) => dezTeile(x).n.length));
  const auf = zahlen.map((x) => dezWert(x)).map(({ z, k }) => z * 10 ** (m - k));
  const e = zeichen === '+' ? summe(auf) : auf[0] - auf[1];
  if (e < 0) throw new Error('Raster: negatives Ergebnis');
  const ergebnis = dezText(e, m);
  const n = Math.max(...[...zahlen, ergebnis].map((x) => dezTeile(x).g.length));
  const kopf = ['', ...SPALTEN_GANZ.slice(-n), ',', ...SPALTEN_NACH.slice(0, m)];
  const zeile = (x, vorne) => { const { g, n: nach } = dezTeile(x);
    return [vorne, ...g.padStart(n, ' ').split('').map((c) => (c === ' ' ? '' : c)), ',', ...Array.from({ length: m }, (_, i) => (i < nach.length ? nach[i] : endnullen === 'grau' ? { endnull: true } : endnullen === 'notiz' ? { notiz: true } : ''))]; };
  const zeilen = zahlen.map((x, i) => zeile(x, i === 0 ? '' : zeichen));
  const { g: eg, n: en } = dezTeile(ergebnis), werte = {};
  const ganzFelder = eg.padStart(n, ' ').split('').map((c, i) => { if (c === ' ') return ''; werte[`g${i}`] = Number(c); return L(`g${i}`); });
  const nachFelder = en.split('').map((c, i) => { werte[`n${i}`] = Number(c); return L(`n${i}`); });
  zeilen.push(['Ergebnis', ...ganzFelder, ',', ...nachFelder]);
  const t = tabelle(text, kopf, zeilen, werte, hilfen, { nachweis: [`${zahlen.join(` ${zeichen} `)} = ${ergebnis.replace(/,?0+$/, '') || '0'}`], ...mit(extra) });
  t.tabelle.zeilen = zeilen;
  t.tabelle.art = 'raster';
  t.tabelle.komma = kopf.indexOf(',');
  t.tabelle.rechnung = { zeichen, zahlen, ergebnis };
  return t;
}
// Klasse 6, Kapitel 5 (ADR 0048): Dezimalzahlen schriftlich multiplizieren. Im Raster wird ohne Komma gerechnet,
// darunter setzt das Kind das Komma in einem eigenen Feld („2,3 · 1,4 = ▢“). typischeFehler: [[text, fehlvorstellung]] für dieses Feld.
export function rasterMalKomma(text, a, b, hilfen, { fehler = [], extra } = {}) {
  const [x, y] = [a, b].map((t) => Number(String(t).replace(',', '')));
  const kx = dezTeile(a).n.length, ky = dezTeile(b).n.length;
  const produkt = dezText(x * y, kx + ky).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const t = rasterMal(text, x, y, hilfen, { extra });
  t.nachweis = [...t.nachweis, `${a} · ${b} = ${produkt}`];
  t.tabelle.ablesen = { text: `${a} · ${b} =`, luecke: 'k' };
  const gesehen = new Set([produkt]);
  t.luecken.k = { loesung: /,/.test(produkt) ? produkt : Number(produkt), typischeFehler: fehler.filter(([w]) => w != null && !gesehen.has(String(w)) && gesehen.add(String(w))).map(([wert, fehlvorstellung]) => ({ wert: /^\d+$/.test(String(wert)) ? Number(wert) : wert, fehlvorstellung })) };
  return t;
}

// Zahlenmauer: `unten` ist die unterste Reihe. Jeder Stein ist die Summe (bei '·' das Produkt) der beiden Steine darunter.
// `offen` nennt die Steine mit Eingabefeld als [reihe, stelle], Reihe 0 ist die unterste. Die Lücken heißen a, b, c … von oben nach unten.
export function mauer(text, rechenart, unten, offen, hilfen, extra) {
  const op = rechenart === '·' ? (x, y) => x * y : (x, y) => x + y;
  const reihen = [unten];
  while (reihen.at(-1).length > 1) { const r = reihen.at(-1); reihen.push(r.slice(1).map((x, i) => op(r[i], x))); }
  const frei = new Set(offen.map(([r, st]) => `${r},${st}`));
  if (frei.size !== offen.length || offen.some(([r, st]) => !reihen[r] || st >= reihen[r].length)) throw new Error('Mauer: Stein gibt es nicht');
  const werte = {};
  let k = 0;
  const zeilen = [...reihen.keys()].reverse().map((ri) => reihen[ri].map((x, st) => {
    if (!frei.has(`${ri},${st}`)) return String(x);
    const name = 'abcdefghij'[k++]; werte[name] = x; return L(name);
  }));
  const nachweis = reihen.slice(1).flatMap((r, i) => r.map((x, st) => `${reihen[i][st]} ${rechenart} ${reihen[i][st + 1]} = ${x}`));
  const t = tabelle(text, [], zeilen, werte, hilfen, { nachweis, ...mit(extra) });
  t.tabelle.art = 'mauer';
  t.tabelle.rechenart = rechenart;
  return t;
}
// Malkreuz: `links` ist die Zerlegung des ersten Faktors (je Zeile), `oben` die des zweiten (je Spalte).
// Die Teilprodukte und ihre Summe trägt der Schüler ein. `gegeben` nennt Felder [zeile, spalte], die schon ausgefüllt sind.
export function malkreuz(text, links, oben, hilfen, { gegeben = [], extra, fehler = [] } = {}) {
  const x = summe(links), y = summe(oben), werte = {};
  const fest = new Set(gegeben.map(([i, j]) => `${i},${j}`));
  const zeilen = links.map((l, i) => [String(l), ...oben.map((o, j) => {
    if (fest.has(`${i},${j}`)) return String(l * o);
    werte[`p${i}${j}`] = l * o; return L(`p${i}${j}`);
  })]);
  werte.e = [x * y, fehler];
  const teile = links.flatMap((l) => oben.map((o) => l * o));
  const nachweis = [...links.flatMap((l) => oben.map((o) => `${l} · ${o} = ${l * o}`)), `${teile.join(' + ')} = ${x * y}`, `${x} · ${y} = ${x * y}`];
  const t = tabelle(text, ['·', ...oben], zeilen, werte, hilfen, { nachweis, ...mit(extra) });
  t.tabelle.art = 'malkreuz';
  t.tabelle.rechnung = { faktoren: [x, y], summe: 'e' };
  return t;
}
// Rechenraster für das schriftliche Multiplizieren, so wie im Heft: oben a · b, darunter je Ziffer von b ein Teilprodukt,
// das unter dieser Ziffer endet, und zuletzt das Ergebnis. Bei einem einstelligen b ist das Teilprodukt schon das Ergebnis.
// `vorgegeben` füllt die Teilprodukte schon aus (nur das Ergebnis ist gesucht).
export function rasterMal(text, a, b, hilfen, { vorgegeben = false, extra } = {}) {
  const bz = String(b).split('').map(Number), m = bz.length, la = String(a).length, breite = la + 1 + m;
  if (m > 1 && bz.includes(0)) throw new Error('Raster: keine 0 im zweiten Faktor');
  const werte = {};
  const zeile = (zahl, ende, name, offen = true) => {
    const z = String(zahl), anfang = ende - z.length + 1;
    if (anfang < 0) throw new Error('Raster zu schmal');
    return Array.from({ length: breite }, (_, i) => {
      if (i < anfang || i > ende) return '';
      const ziffer = Number(z[i - anfang]);
      if (!offen) return String(ziffer);
      werte[`${name}${i}`] = ziffer; return L(`${name}${i}`);
    });
  };
  const zeilen = [[...String(a).split(''), '·', ...String(b).split('')]];
  const teile = bz.map((d) => a * d);
  if (m > 1) teile.forEach((p, i) => zeilen.push(zeile(p, la + 1 + i, `t${i}_`, !vorgegeben)));
  zeilen.push(zeile(a * b, breite - 1, 'e'));
  const nachweis = [...bz.map((d, i) => `${a} · ${d} = ${teile[i]}`), `${a} · ${b} = ${a * b}`];
  const t = tabelle(text, Array(breite).fill(''), zeilen, werte, hilfen, { nachweis, ...mit(extra) });
  t.tabelle.art = 'raster';
  t.tabelle.rechnung = { zeichen: '·', zahlen: [a, b], ergebnis: a * b };
  return t;
}

// ---------- Bilder ----------
// Jedes Bild ist reine Beschreibung; gezeichnet wird es im Dashboard (src/schueler/bilder.js).
// Ein Wert mit { wert, frage: true } wird als Fragezeichen gezeichnet.
export const frage = (wert) => ({ wert, frage: true });
export const B = {
  tafel: (spalten, plaettchen) => ({ art: 'stellenwerttafel', spalten, plaettchen }),
  material: ({ h = 0, z = 0, e = 0 }, weg = null) => ({ art: 'zehnermaterial', h, z, e, ...(weg ? { weg: { h: weg.h ?? 0, z: weg.z ?? 0, e: weg.e ?? 0 } } : {}) }),
  // `trenn`: nach so vielen Reihen steht eine Lücke (Zerlegen in eine Kernaufgabe und den Rest).
  feld: (reihen, spalten, trenn = 0) => ({ art: 'punktefeld', reihen, spalten, ...(trenn ? { trenn } : {}) }),
  menge: (anzahl, { weg = 0, dazu = 0 } = {}) => ({ art: 'mengenbild', anzahl, ...(weg ? { weg } : {}), ...(dazu ? { dazu } : {}) }),
  gruppen: (gruppen, je, rest = 0) => ({ art: 'gruppenbild', gruppen, je, ...(rest ? { rest } : {}) }),
  streifen: (ganz, teile) => ({ art: 'streifen', ganz, teile }),
  vergleich: (oben, unten, unterschied) => ({ art: 'vergleich', oben, unten, unterschied }),
  // Potenz zum Abzählen: ein Quadrat (seite · seite) oder ein Würfel aus `seite` Schichten.
  quadrat: (seite, wuerfel = false) => ({ art: 'quadratbild', seite, ...(wuerfel ? { schichten: seite } : {}) }),
  // Punkt vor Strich: einzelne Plättchen und volle Päckchen (3 + 2 · 4).
  paeckchen: (einzeln, paeckchen, je) => ({ art: 'paeckchen', ...(einzeln ? { einzeln } : {}), paeckchen, je }),
  zehnerfeld: (belegt, { dazu = 0, felder = 10 } = {}) => ({ art: 'zehnerfeld', felder, belegt, ...(dazu ? { dazu } : {}) }),
  strahl: (s) => ({ art: 'zahlenstrahl', ...s }),
  // Kapitel 1. zeilen/saeulen: [[name, wert]]; ein Wert { wert, frage: true } erscheint als Fragezeichen.
  // Strichliste: [name, anzahl] oder [name, anzahl, striche], striche zeigt eine (falsch) gezeichnete Liste, z. B. 'IIIII/'.
  strichliste: (zeilen, titel) => ({ art: 'strichliste', ...(titel ? { titel } : {}), zeilen: zeilen.map(([name, anzahl, striche]) => ({ name, anzahl, ...(striche ? { striche } : {}) })) }),
  // Säulen- oder Balkendiagramm: { titel, einheit, max, schritt (beschriftete Linien), fein (alle Linien), liegend, werteZeigen, ab, ohne }
  saeulen: (d) => ({ art: 'saeulen', ...d, saeulen: d.saeulen.map(([name, wert]) => ({ name, wert })) }),
  bilddiagramm: (d) => ({ art: 'bilddiagramm', ...d, zeilen: d.zeilen.map(([name, wert]) => ({ name, wert })) }),
  // Kapitel 2. Stellenwerttafel mit Ziffern (oder Plättchen): werte je Spalte, null ist ein leeres Feld. gruppen: [[name, spaltenzahl]].
  ziffern: (spalten, werte, { plaettchen = false, gruppen = null, basis = 10 } = {}) => ({ art: 'tafel', spalten, werte, ...(plaettchen ? { plaettchen: true } : {}),
    ...(basis !== 10 ? { basis } : {}), ...(gruppen ? { gruppen: gruppen.map(([name, n]) => ({ name, spalten: n })) } : {}) }),
  // Die Zahl n in einer Stellenwerttafel, mit Dreierblöcken ab fünf Stellen.
  zahlTafel: (n, stellen = String(n).length) => B.ziffern(stellenFuer(stellen), String(n).padStart(stellen, ' ').split('').map((c) => (c === ' ' ? null : Number(c))), { gruppen: stellen > 4 ? bloeckeFuer(stellen) : null }),
  // Mehrere Zahlen untereinander in einer Tafel, rechtsbündig (zum Vergleichen).
  zahlenTafel: (zahlen) => { const stellen = Math.max(...zahlen.map((n) => String(n).length)), zeile = (n) => String(n).padStart(stellen, ' ').split('').map((c) => (c === ' ' ? null : Number(c)));
    return { ...B.ziffern(stellenFuer(stellen), zeile(zahlen[0]), { gruppen: stellen > 4 ? bloeckeFuer(stellen) : null }), weitere: zahlen.slice(1).map(zeile) }; },
  // Zweiersystem: Spalten 16, 8, 4, 2, 1 mit Plättchen (0 oder 1 je Spalte) oder Ziffern.
  dualTafel: (n, stellen, plaettchen = true) => B.ziffern(Array.from({ length: stellen }, (_, i) => String(2 ** (stellen - 1 - i))), n.toString(2).padStart(stellen, '0').split('').map(Number), { plaettchen, basis: 2 }),
  // Spickzettel der römischen Zahlzeichen bis zu einem Zeichen: B.zeichentafel('X') zeigt I, V und X mit ihren Werten.
  zeichentafel: (bis) => ({ art: 'zeichentafel', zeichen: ROEMISCH_TASTEN.slice(0, ROEMISCH_TASTEN.indexOf(bis) + 1) }),
  // Schätzbild: felder = Anzahl je Feld (Reihen von oben), raster 'fest' | 'wahl' | 'ohne', markiert [reihe, spalte], gezaehlt zeigt die Anzahl im markierten Feld.
  // Kapitel 5: Karogitter (siehe GT) und Lineal mit einer Strecke von `von` bis `bis` Millimetern.
  gitter: (g) => ({ art: 'gitter', ...g }),
  lineal: (von, bis, lang = 100, namen = null) => ({ art: 'lineal', von, bis, lang, ...(namen ? { namen } : {}) }),
  // Kapitel 6: Geld in Cent, Uhren { h, min, text }, Waage in Gramm, Einheitentafel, Vergleichsbild zum Schätzen, Karte, Grundriss, Zeitleiste.
  geld: (stuecke) => ({ art: 'geld', stuecke }),
  uhr: (...uhren) => ({ art: 'uhr', uhren: uhren.map(([h, min, text]) => ({ h, min, ...(text ? { text } : {}) })) }),
  waage: (links, gewichte, linksDazu = null) => ({ art: 'waage', links, gewichte, ...(linksDazu ? { linksDazu } : {}) }),
  etafel: (gruppen, spalten, werte, weitere = null) => ({ art: 'einheitentafel', gruppen: gruppen.map(([name, n]) => ({ name, spalten: n })), spalten, werte, ...(weitere ? { weitere } : {}) }),
  vergleichsbild: (klein, gross, richtung, zehntel, hilfslinien = false) => ({ art: 'vergleichsbild', klein, gross, richtung, zehntel, ...(hilfslinien ? { hilfslinien: true } : {}) }),
  karte: (orte, { lang = 100, massstab = null, leiste = null } = {}) => ({ art: 'karte', orte: orte.map(([n, mm, zeichen]) => ({ n, mm, zeichen })), lang, ...(massstab ? { massstab } : {}), ...(leiste ? { leiste: { mm: leiste[0], text: leiste[1] } } : {}) }),
  grundriss: (name, b, h, { massstab = null, leiste = null } = {}) => ({ art: 'grundriss', name, b, h, ...(massstab ? { massstab } : {}), ...(leiste ? { leiste: { mm: leiste[0], text: leiste[1] } } : {}) }),
  zeitleiste: (punkte, spruenge) => ({ art: 'zeitleiste', punkte, spruenge }),
  // Kapitel 7: Winkel (Pixel, y nach oben) mit Geodreieck, Kreis am Lineal, Gradnetz.
  winkel: (b, h, winkel, { geo = null, texte = null } = {}) => ({ art: 'winkel', b, h, winkel, ...(geo ? { geo } : {}), ...(texte ? { texte } : {}) }),
  kreislineal: (von, bis, { lang = 100, radius = false, durchmesser = false } = {}) => ({ art: 'kreislineal', von, bis, lang, ...(radius ? { radius: true } : {}), ...(durchmesser ? { durchmesser: true } : {}) }),
  gradnetz: (breite, laenge, schritt, orte, { namen = false } = {}) => ({ art: 'gradnetz', breite, laenge, schritt, ...(namen ? { namen: true } : {}), orte }),
  // Kapitel 8 (ADR 0035): Figuren aus Rechtecken [x0, y0, x1, y1] mit Löchern, auf einem Raster ('kaestchen' oder 'cm') oder als Skizze.
  // f: { raster, b, h (Felder des Rasters), einheit (der Koordinaten und Maße), figuren: [{ n?, rechtecke, loecher?, zerlegt? }], masse?: [{ p, q, text?, frage? }], skizze? }
  flaeche: (f) => ({ art: 'flaeche', ...f }),
  // Kapitel 9 (ADR 0036): Bruchbild aus Figuren { n?, form, teile | reihen + spalten, ganze?, gefaerbt, ungleich? } und Stellenwerttafel mit Komma.
  bruch: (...figuren) => ({ art: 'bruch', figuren }),
  // Klasse 6, Kapitel 4 (ADR 0047): Zahlenstrahl mit Lupe. Oben der grobe Strahl, darunter ein Abschnitt zehnfach vergrößert.
  // oben und unten sind Zahlenstrahlen wie B.strahl; der untere zeigt genau den Abschnitt `stelle` bis `stelle + oben.schritt` des oberen.
  lupe: (oben, unten) => ({ art: 'lupe', oben, unten }),
  kommaTafel: (spalten, werte, weitere = null) => ({ art: 'tafel', spalten, werte, komma: spalten.indexOf('E'), ...(weitere ? { weitere } : {}) }),
  // Klasse 6, Kapitel 5 (ADR 0048): Stellenwerttafel mit Verschiebepfeilen. rechnung ist „· 100“ oder „: 10“.
  schiebeTafel: (spalten, werte, rechnung) => { const stellen = String(rechnung).match(/0/g).length;
    return { art: 'tafel', spalten, werte, komma: spalten.indexOf('E'), schieben: { stellen, richtung: rechnung.startsWith('·') ? 'links' : 'rechts', rechnung } }; },
  // Klasse 9, Kapitel 1 (ADR 0078): Quadrate und Rechtecke mit Beschriftung, Würfel, Leiter der Quadratzahlen, Tafel, Wurzelkarten, Potenzreihe.
  rechtecke: (...figuren) => ({ art: 'rechtecke', figuren }),
  wuerfel9: (teile, kante, volumen) => ({ art: 'wurzelwuerfel', ...(teile ? { teile } : {}), ...(kante ? { kante } : {}), ...(volumen ? { volumen } : {}) }),
  leiter: (von, bis, striche, marke) => ({ art: 'leiter', von, bis, striche: striche.map(([x, oben, unten]) => ({ x, ...(oben != null ? { oben: String(oben) } : {}), ...(unten != null ? { unten: String(unten) } : {}) })), ...(marke ? { marke: { x: marke[0], text: String(marke[1]) } } : {}) }),
  quadrattafel: (von, bis, { hoch = 2, markiert = [], offen = [] } = {}) => ({ art: 'quadrattafel', von, bis, hoch, ...(markiert.length ? { markiert } : {}), ...(offen.length ? { offen } : {}) }),
  wurzelkarten: (gruppen, zeichen = '+') => ({ art: 'wurzelkarten', gruppen: gruppen.map(([anzahl, text]) => ({ anzahl, text })), ...(zeichen !== '+' ? { zeichen } : {}) }),
  potenzreihe: (basis, bis, offen = []) => ({ art: 'potenzreihe', basis, bis, ...(offen.length ? { offen } : {}) }),
  schaetz: (symbol, felder, { raster = 'fest', markiert = null, gezaehlt = false, grob = null } = {}) => ({ art: 'schaetzbild', symbol, felder, raster,
    ...(markiert ? { markiert } : {}), ...(gezaehlt ? { gezaehlt: true } : {}), ...(grob ? { grob } : {}), saat: String(zz(1, 999999)) }),
};

// ---------- Prozessbezogene Kompetenzen (Bildungsplan 2016, ADR 0017) ----------
// Jede Aufgabe trägt eine Haupt- und höchstens eine Nebenkompetenz: kompetenz: [haupt] oder [haupt, neben].
// Festgelegt je Aufgabenmuster: zuerst das Lernziel, dann Merkmale der Aufgabe (Nachweisart, Format). Ein Erzeuger kann
// sie mit `extra.kompetenz` selbst setzen; das geht vor.
export const KOMPETENZEN = {
  argumentieren: 'Argumentieren',
  'probleme-loesen': 'Probleme lösen',
  modellieren: 'Modellieren',
  symbolisch: 'Mit symbolischen Elementen umgehen',
  kommunizieren: 'Kommunizieren',
};
// Lernziele, deren Aufgaben im Kern eine andere Kompetenz als das Rechnen verlangen.
const KOMPETENZ_LERNZIEL = {
  kommunizieren: ['8.7.X1-S1', '8.7.2-V1', '8.7.4-B1', '8.7.4-B2', '8.6.1-P1', '8.6.1-P2', '8.6.2-N1', '8.6.2-N2', '8.6.4-S1', '8.6.4-S2', '7.8.1-Z1', '7.8.3-N1', '7.7.6-D1', '7.7.6-D2', '7.7.X1-B1', '7.6.5-D1', '6.7.1-D1', '6.7.1-D2', '6.7.5-S1', '6.7.5-S2', '6.6.2-W1', '6.3.1-Q1', '6.3.2-S1', '6.3.2-S2', '6.3.3-A1', '6.3.3-A2', '6.3.4-P1', '6.3.5-Y1', '6.3.6-R1', '7.1.1-Z1', '7.1.X1-K1', '7.1.X2-W1', '6.1.1-B1', '6.1.6-Z1', '6.1.6-Z2', '5.9.1-B1', '5.9.1-B2', '5.9.3-K1', '5.5.1-B1', '5.5.2-S1', '5.5.3-P1', '5.5.4-K1', '5.5.7-V1', '5.5.8-V2', '5.5.9-V3', '5.2.1-N1', '5.2.1-N3', '5.2.2-B1', '5.2.5-Z1', '5.2.5-Z2', '5.2.X1-X1', '5.2.X1-X2', '5.1.1-H1', '5.1.1-H2', '5.1.2-L1', '5.1.2-L2', '5.1.3-Z1', '5.1.3-Z2', '5.3.2-A1', '5.3.3-S1', '5.4.2-M1', '5.4.5-D1', '5.4.4-P1', '5.7.1-R1', '5.7.2-V1', '5.7.3-A1', '5.7.X1-N1', '5.7.X2-D1'],
  modellieren: ['8.7.1-D1', '8.6.3-O2', '8.6.5-V2', '7.8.1-Z2', '7.7.3-S2', '7.7.4-W2', '7.7.X2-A1', '7.6.2-R2', '7.6.X1-S1', '7.6.4-U1', '7.4.4-S1', '7.4.4-S2', '7.3.1-V1', '6.7.6-R2', '6.7.8-U1', '6.6.1-O2', '6.6.4-V2', '7.1.X3-C1', '7.1.X4-B1', '6.2.3-V2', '6.2.4-T2', '6.2.5-P2', '6.2.6-D2', '6.1.5-T2', '5.9.2-T2', '5.6.1-S1', '5.6.1-S2', '5.6.7-A1', '5.6.7-A2', '5.6.X1-X1', '5.6.6-K1', '5.6.6-K2', '5.2.4-S1', '5.1.4-V1', '5.1.5-U1', '5.3.2-A5', '5.3.3-S5', '5.4.2-M5', '5.4.5-D6', '5.3.4-B2', '5.4.6-T3'],
  'probleme-loesen': ['8.6.X1-K1', '8.6.X2-G1', '7.8.X1-K1', '6.3.8-K1', '6.3.8-K2', '5.4.X1-Z1'],
  argumentieren: ['8.7.2-V2', '7.8.2-L2', '7.8.3-N2', '7.7.2-V1', '7.7.5-R2', '7.6.1-P1', '7.6.3-A1', '7.6.4-U2', '7.6.5-D2', '6.7.2-P1', '6.7.7-A1', '6.7.8-U2', '7.1.2-V1', '6.1.4-V2', '5.9.1-B3', '5.5.9-V4', '5.2.3-R2', '5.2.4-S2', '5.1.4-V2', '5.4.X1-Z2'],
};
// Nachweisarten, die eine echte Suche oder ein Knobeln verlangen (Ziffernrätsel, größte Zahl, Zahlen zwischen …).
const KNOBELN = new Set(['alleQuader', 'extrem', 'extremzahlen', 'ziffern', 'kombination', 'paarsumme', 'gleichungen', 'zwischen', 'kleinsteDifferenz', 'ersteUnterschreitung',
  'gleicheWerte', 'zahlenwahl', 'anzahlProdukte', 'zahlenpaar', 'anzahlTeiler', 'ziffernTeilbar', 'grenzVielfaches', 'ziffernZahlen', 'vielfachesZwischen',
  'restBleibt', 'grenzRest', 'anzahlMitRest', 'kleinsteMitResten', 'naheBei', 'quotientUeber', 'teilerZwischen']);
// Aufgaben, die eine Aussage prüfen oder begründen lassen („Wer hat recht?“, „Warum …?“).
const BEGRUENDEN = /Wer hat recht\?|Beurteile|Begründe|Stimmt das\?|Erkläre|Warum/;
export function kompetenzVon(lernziel, a) {
  const arten = new Set((Array.isArray(a.nachweis) ? a.nachweis : []).filter((e) => e && typeof e === 'object').map((e) => e.art ?? (e.zahl != null ? 'hilfszahl' : '')));
  const vomLernziel = Object.entries(KOMPETENZ_LERNZIEL).find(([, ids]) => ids.includes(lernziel))?.[0] ?? 'symbolisch';
  const sach = a.format === 'sachaufgabe' || arten.has('hilfszahl');
  const darstellung = ['diagramm', 'tabelle', 'strichliste', 'zeichnen', 'gitter', 'faerben'].includes(a.format) || a.bild?.art === 'bruch' || ['saeulen', 'bilddiagramm', 'strichliste', 'tafel', 'schaetzbild', 'gitter', 'lineal', 'karte', 'grundriss', 'zeitleiste', 'einheitentafel', 'gradnetz', 'kreislineal', 'flaeche'].includes(a.bild?.art) || Boolean(a.daten && lernziel.startsWith('5.6.'));
  let haupt = vomLernziel;
  if (arten.has('urteil') || BEGRUENDEN.test(a.text)) haupt = 'argumentieren';
  else if ([...arten].some((x) => KNOBELN.has(x))) haupt = 'probleme-loesen';
  else if (sach && haupt === 'symbolisch') haupt = 'modellieren';
  const neben = [vomLernziel !== haupt ? vomLernziel : null, sach && haupt !== 'modellieren' ? 'modellieren' : null, darstellung && haupt !== 'kommunizieren' ? 'kommunizieren' : null]
    .find((x) => x && x !== haupt && x !== 'symbolisch') ?? null;
  return neben ? [haupt, neben] : [haupt];
}

// ---------- Aufgaben sammeln ----------
export const aufgaben = [];
const schluessel = (a) => a.text + JSON.stringify(a.optionen?.map((o) => o.text).sort() ?? '') + JSON.stringify([a.strahl, a.tabelle, a.diagramm, a.paare, a.bild && { ...a.bild, saat: 0 }, a.daten, a.urliste, a.zeilen, a.karten && [...a.karten].sort(), a.gitter, a.bedingung, a.faerben, a.teile?.map((t) => t.text), a.gleichung].filter(Boolean));
// Heftaufgabe (Nils, 2026-11-25, ADR 0047): Eine Aufgabe, die im Heft bearbeitet wird, trägt das Kennzeichen `heftaufgabe`.
// Das Dashboard zeigt darüber das Heftband. Erkannt wird sie an ihrem Auftrag: „Im Heft: …“ oder „Zeichne … in dein Heft“.
export const HEFTAUFTRAG = /(?:^|\n|[.:!] )Im Heft:|\b(?:Zeichne|Konstruiere|Rechne|Dividiere|Multipliziere|Addiere|Subtrahiere)\b[^.?!\n]*?\b(?:in dein Heft|ins Heft|im Heft)\b/;
// Version 0.65: Ein Beispielkärtchen darf die Aufgabe nicht vorrechnen. Die Beispiele sind feste Sätze, die Zahlen der Aufgabe
// sind gezogen; treffen beide zusammen, stünde die Lösung im Beispiel. Dann gilt das Ersatzbeispiel mit anderen Zahlen.
const zahlenIn = (s) => new Set(String(s ?? '').match(/\d+(?:[,\u2044]\d+)?/g) ?? []);
const loesungszahlen = (a) => {
  const L = new Set(), dazu = (w) => { if (['number', 'string'].includes(typeof w)) zahlenIn(String(w).replace('.', ',')).forEach((x) => L.add(x)); };
  dazu(a.loesung);
  Object.values(a.luecken ?? {}).forEach((l) => dazu(Array.isArray(l) ? l[0] : l?.loesung));
  (a.optionen ?? []).filter((o) => o.richtig).forEach((o) => dazu(o.text));
  (a.teile ?? []).forEach((t) => dazu(t?.loesung));
  return L;
};
export function beispielVerraet(a, beispiel = a.hilfen?.beispiel) {
  if (!beispiel) return false;
  const zb = zahlenIn(beispiel), zt = zahlenIn(String(a.text ?? '').replace(/\{\{\w+\}\}/g, '')), L = loesungszahlen(a);
  if (!L.size || ![...L].every((x) => zb.has(x))) return false;
  // Aufgabe nur im Bild (keine Zahl im Text): Steht der gesuchte Bruch im Beispiel, ist es dieselbe Aufgabe.
  if (zt.size < 2) return zt.size === 0 && typeof a.loesung === 'string' && a.loesung.includes('\u2044');
  return [...zt].every((x) => zb.has(x));
}
export const ERSATZBEISPIEL = {
  'Der Pfeil steht bei 2⁄4. Gekürzt ist das 1⁄2.': 'Der Pfeil steht bei 2⁄6. Gekürzt ist das 1⁄3.',
  "6 Plättchen: Bis 10 fehlen 4.": "8 Plättchen: Bis 10 fehlen 2.",
  "Von 70 bis 100 fehlen 30.": "Von 60 bis 100 fehlen 40.",
  "3 + 2 + 4: Erst 3 + 2 = 5. Dann 5 + 4 = 9.": "5 + 1 + 2: Erst 5 + 1 = 6. Dann 6 + 2 = 8.",
  "45 − (12 + 8): Klammer 12 + 8 = 20. Dann 45 − 20 = 25.": "60 − (25 + 5): Klammer 25 + 5 = 30. Dann 60 − 30 = 30.",
  "2 € − 1 € 50 ct = 50 ct": "5 € − 3 € 50 ct = 1 € 50 ct",
  "2 Kästchen sind 1 cm.": "6 Kästchen sind 3 cm.",
  "Es gilt 1⁄3 < 2⁄3. Denn 1 Teil ist weniger als 2 Teile.": "Es gilt 1⁄4 < 3⁄4. Denn 1 Teil ist weniger als 3 Teile.",
  "3⁄4 von 8 kg: 8 kg : 4 = 2 kg und 2 kg · 3 = 6 kg.": "2⁄3 von 12 kg: 12 kg : 3 = 4 kg und 4 kg · 2 = 8 kg.",
  "Zwei Kreise mit je 4 Teilen. 5 Teile sind gefärbt. Das sind 5⁄4.": "Zwei Kreise mit je 3 Teilen. 4 Teile sind gefärbt. Das sind 4⁄3.",
  "Bei 5 Strichen von 0 bis 1 sind es 4 Abstände.": "Bei 4 Strichen von 0 bis 1 sind es 3 Abstände.",
  "1⁄2 = 2⁄4, denn 1 · 2 = 2 und 2 · 2 = 4.": "1⁄3 = 2⁄6, denn 1 · 2 = 2 und 3 · 2 = 6.",
  "1⁄2 + 1⁄4 = 2⁄4 + 1⁄4 = 3⁄4. Aus einem Halben werden zwei Viertel.": "1⁄3 + 1⁄6 = 2⁄6 + 1⁄6 = 3⁄6. Aus einem Drittel werden zwei Sechstel.",
  "1⁄2 + 1⁄6 = 3⁄6 + 1⁄6 = 4⁄6 = 2⁄3.": "1⁄2 + 1⁄10 = 5⁄10 + 1⁄10 = 6⁄10 = 3⁄5.",
  "1⁄2 + 1⁄4 + 1⁄8 = 4⁄8 + 2⁄8 + 1⁄8 = 7⁄8.": "1⁄3 + 1⁄6 + 1⁄12 = 4⁄12 + 2⁄12 + 1⁄12 = 7⁄12.",
  "2 · 1⁄2 = 2⁄2 = 1. Zwei Halbe sind ein Ganzes.": "3 · 1⁄3 = 3⁄3 = 1. Drei Drittel sind ein Ganzes.",
  "1⁄2 : 3 = 1⁄6, denn 2 · 3 = 6. Der Zähler bleibt 1.": "1⁄4 : 2 = 1⁄8, denn 4 · 2 = 8. Der Zähler bleibt 1.",
  "4⁄5 reicht für 2 Stunden. Eine Stunde braucht 4⁄5 : 2 = 2⁄5.": "6⁄7 reicht für 3 Stunden. Eine Stunde braucht 6⁄7 : 3 = 2⁄7.",
  "2⁄3 Kuchen für 4 Kinder: 2⁄3 : 4 = 2⁄12 = 1⁄6.": "3⁄4 Kuchen für 6 Kinder: 3⁄4 : 6 = 3⁄24 = 1⁄8.",
  "2⁄3 von 3⁄4 l sind 2⁄3 · 3⁄4 l = 6⁄12 l = 1⁄2 l.": "1⁄2 von 4⁄5 l sind 1⁄2 · 4⁄5 l = 4⁄10 l = 2⁄5 l.",
  "(1⁄7 + 2⁄7) · 2 = 3⁄7 · 2 = 6⁄7.": "(1⁄9 + 3⁄9) · 2 = 4⁄9 · 2 = 8⁄9.",
  "Eine Tüte: 1⁄7 kg + 2⁄7 kg = 3⁄7 kg. Zwei Tüten: 2 · 3⁄7 kg = 6⁄7 kg.": "Eine Tüte: 1⁄9 kg + 3⁄9 kg = 4⁄9 kg. Zwei Tüten: 2 · 4⁄9 kg = 8⁄9 kg.",
  "5 € − 1,20 €: 5 € − 1 € = 4 €. Dann 4 € − 20 ct = 3,80 €.": "10 € − 2,30 €: 10 € − 2 € = 8 €. Dann 8 € − 30 ct = 7,70 €.",
  "2 · 0,3 = 2 · 3 Zehntel = 6 Zehntel = 0,6.": "4 · 0,2 = 4 · 2 Zehntel = 8 Zehntel = 0,8.",
  "Turm aus 2 Würfeln: oben und unten 2 Quadrate, an den Seiten 4 · 2 = 8 Quadrate. Zusammen 10.": "Turm aus 4 Würfeln: oben und unten 2 Quadrate, an den Seiten 4 · 4 = 16 Quadrate. Zusammen 18.",
  "Start bei −3, dann 5 Schritte nach rechts: Das Ziel ist 2.": "Start bei −4, dann 7 Schritte nach rechts: Das Ziel ist 3.",
  "Start bei −2, dann 6 nach rechts: 4. Dann 5 nach links: −1.": "Start bei −3, dann 8 nach rechts: 5. Dann 7 nach links: −2.",
  "4 + (−7) = −3. Du gehst von 4 aus 7 Schritte nach links.": "2 + (−5) = −3. Du gehst von 2 aus 5 Schritte nach links.",
  "−2 + 5 = 3. Der Aufzug hält im Stockwerk 3.": "−4 + 6 = 2. Der Aufzug hält im Stockwerk 2.",
  "6 + (−4) = 6 − 4 = 2.": "9 + (−5) = 9 − 5 = 4.",
  "−25 + 40 − 15 = 40 − 25 − 15 = 40 − 40 = 0.": "−35 + 50 − 15 = 50 − 35 − 15 = 50 − 50 = 0.",
  "(−72) : (−8) = 9. Minus geteilt durch Minus ergibt Plus.": "(−42) : (−6) = 7. Minus geteilt durch Minus ergibt Plus.",
  "(−15) : 3 = −5. Nach 1 Minute ist er bei −5 m.": "(−12) : 4 = −3. Nach 1 Minute ist er bei −3 m.",
  "(−18) : 2 = −9. Der Weg bis −18 besteht aus 2 Sprüngen von je 9 nach links.": "(−14) : 2 = −7. Der Weg bis −14 besteht aus 2 Sprüngen von je 7 nach links.",
  "Von −7 °C aus 3 Grad nach oben: −4 °C.": "Von −9 °C aus 4 Grad nach oben: −5 °C.",
  "Zwei Kreise mit je 4 Teilen. 5 Teile sind gefärbt. Das sind 5⁄4 und nicht 5⁄8.": "Zwei Kreise mit je 3 Teilen. 4 Teile sind gefärbt. Das sind 4⁄3 und nicht 4⁄6.",
  "7 Plättchen: Bis 10 fehlen 3.": "8 Plättchen: Bis 10 fehlen 2.",
  "2 € − 1 € 50 ct sind 200 ct − 150 ct = 50 ct.": "5 € − 3 € 50 ct sind 500 ct − 350 ct = 150 ct."
};
function nachbearbeiten(a, niveau) {
  if (HEFTAUFTRAG.test(a.text ?? '')) a.heftaufgabe = true;
  if (beispielVerraet(a) && ERSATZBEISPIEL[a.hilfen.beispiel]) a.hilfen = { ...a.hilfen, beispiel: ERSATZBEISPIEL[a.hilfen.beispiel] };
  if (a.optionen) {
    // Einfache Sprache auf F und G: auch in den Antworten steht jeder Satz in einer eigenen Zeile.
    if (niveau === 'F' || niveau === 'G') a.optionen = a.optionen.map((o) => ({ ...o, text: o.text.replace(/(?<=[.?!]) (?=[A-ZÄÖÜ„\d])/g, '\n') }));
    // Zu viele Antworten: zuerst falsche ohne Fehlvorstellung streichen, dann die letzten.
    const max = MAX_OPTIONEN[niveau];
    while (a.optionen.length > max && !a.mehrfach) {
      const weg = a.optionen.findLast((o) => !o.richtig && !o.fehlvorstellung) ?? a.optionen.findLast((o) => !o.richtig);
      a.optionen = a.optionen.filter((o) => o !== weg);
    }
  }
  return a;
}
// Sechs Plätze je Lernziel und Niveaustufe. Jeder Platz ist ein Erzeuger; der Anforderungsbereich folgt aus dem Platz.
// Niveau-Meilensteine (ADR 0037, 0038) haben auf M und E zwölf oder auf E 24 Plätze: Die Folge der Anforderungsbereiche wiederholt sich.
// Klasse 10 Kapitel 7 (ADR 0092): Im Fangmodus erzeugt sechs() nichts, sondern merkt sich die Plätze je Lernziel und Niveaustufe.
// So kann „Fit für die Prüfung“ die Erzeuger der Kapitel 1 bis 6 mit neuen Zahlen wiederverwenden (tools/aufgaben/10-7-gemeinsam.mjs).
let fang = null;
export function fange(erzeuge) { const alt = fang, neu = new Map(); fang = neu; try { erzeuge(); } finally { fang = alt; } return neu; }
export function sechs(lernziel, niveau, plaetze, anzahl = PRO_GRUPPE) {
  if (fang) { fang.set(`${lernziel} ${niveau}`, plaetze); return; }
  if (plaetze.length !== anzahl || anzahl % PRO_GRUPPE !== 0) throw new Error(`${lernziel} ${niveau}: ${plaetze.length} statt ${anzahl} Plätze`);
  const gesehen = new Set();
  plaetze.forEach((erzeuge, i) => {
    for (let versuch = 0; ; versuch++) {
      if (versuch > 300) throw new Error(`Keine neue Aufgabe für ${lernziel} ${niveau}, Platz ${i + 1}`);
      // Ein Erzeuger darf null liefern, wenn die gezogenen Zahlen nicht passen; dann wird neu gezogen.
      const roh = erzeuge();
      if (!roh) continue;
      const a = nachbearbeiten(roh, niveau);
      const k = schluessel(a);
      if (gesehen.has(k)) continue;
      gesehen.add(k);
      aufgaben.push({ id: `${lernziel}-${niveau}-${String(i + 1).padStart(2, '0')}`, lernziel, niveau, afb: AFB_FOLGE[niveau][i % PRO_GRUPPE], kompetenz: a.kompetenz ?? kompetenzVon(lernziel, a), ...a });
      break;
    }
  });
}
// Für Erzeuger, die je Anforderungsbereich Varianten liefern: je[afb](k), k zählt die Aufgaben desselben Bereichs.
export const zwoelf = (lernziel, niveau, plaetze) => sechs(lernziel, niveau, plaetze, 2 * PRO_GRUPPE);
export function stufen(lernziel, niveau, je) {
  const folge = AFB_FOLGE[niveau];
  sechs(lernziel, niveau, folge.map((afb, i) => () => je[afb](folge.slice(0, i).filter((x) => x === afb).length)));
}

// ---------- Multiplizieren ----------
// Typischer Fehler: stellenweise malnehmen, ohne die Überträge mitzunehmen (347 · 7 wird zu 1829 statt 2429).
export const malOhneUebertrag = (a, d) => {
  let ergebnis = 0, stelle = 1;
  for (let x = a; x > 0; x = Math.floor(x / 10), stelle *= 10) ergebnis += ((x % 10) * d % 10) * stelle;
  return ergebnis;
};
// Typischer Fehler: Die Null im ersten Faktor wird übersehen (507 · 6 wie 57 · 6).
export const malNullVergessen = (a, d) => Number(String(a).replace(/0/g, '') || 0) * d;
// Typischer Fehler: Die Teilprodukte werden ohne Einrücken addiert (418 · 54 wie 2090 + 1672).
export const malNichtEingerueckt = (a, b) => String(b).split('').reduce((s, z) => s + a * Number(z), 0);
// Alle Belegungen der Kästchen ▢ mit Ziffern, die die Rechnung „… = …“ wahr machen (wie im Prüfer).
export function raetselLoesungen(muster) {
  const k = (muster.match(/▢/g) ?? []).length, loesungen = [];
  for (let n = 0; n < 10 ** k; n++) {
    const z = String(n).padStart(k, '0').split('').map(Number);
    let i = 0;
    const [l, r] = muster.replace(/▢/g, () => z[i++]).split(' = ');
    try { if (rechne(l) === rechne(r)) loesungen.push(z); } catch { /* Division geht nicht auf */ }
  }
  return loesungen;
}
