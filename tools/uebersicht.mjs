// Schreibt eine lesbare Übersicht aller Aufgaben zur Durchsicht durch die Lehrkraft.
// Aufruf: node tools/uebersicht.mjs [Klassenstufe, z. B. 6]

import { vieleckText } from '../src/schueler/vieleckbilder.js';
import { termBildText } from '../src/schueler/termbilder.js';
import { waageText } from '../src/schueler/gleichungbilder.js';
import { gleichungLoesung } from '../src/schueler/gleichung.js';
import { loesungenLoesung } from '../src/schueler/quadrat.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { zustand } from '../src/gemeinsam/kontrolle.js';
import { schreibe } from '../src/schueler/groessen.js';

const stufe = parseInt(process.argv[2] ?? '5', 10);
const pool = JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${stufe}.json`, import.meta.url), 'utf8'));
// Kontrollliste (0.37): ✔ vor jeder Aufgabe, die der Administrator im Aufgabentester kontrolliert hat und die sich seitdem nicht geändert hat.
let kontrolliert = {};
try { kontrolliert = JSON.parse(readFileSync(new URL('../aufgabenpool/kontrolliert.json', import.meta.url), 'utf8')).aufgaben ?? {}; } catch { /* noch keine */ }
const haken = (a) => (zustand(a, kontrolliert).kontrolliert ? '✔ ' : '');
const anzahlKontrolliert = pool.aufgaben.filter((a) => haken(a)).length;
const NAMEN = { F: 'Grundlage (Basiskompetenzen, nur über die Grundlagen-Schleife)', G: 'Grundlegendes Niveau (Hauptschulabschluss)', M: 'Mittleres Niveau (Realschulabschluss)', E: 'Erweitertes Niveau (Zugabe Richtung Gymnasium)' };
const flach = (t) => String(t).replace(/\n/g, ' / ');
const fehler = (liste) => (liste?.length ? ` Typische Fehler: ${liste.map((f) => `${f.wert} (${f.fehlvorstellung})`).join(', ')}.` : '');
const zahl = (a) => `**${a.loesung}${a.einheit ? ' ' + a.einheit : ''}**${a.toleranz ? ` (bis ${a.toleranz} ${a.einheit ?? ''} daneben gilt als richtig)` : ''}.${fehler(a.typischeFehler)}`;

// Kapitel 9 (ADR 0036): ein Bruchbild und ein Bruchstrahl in Worten.
const FORMWORT = { kreis: 'Kreis', rechteck: 'Rechteck', streifen: 'Streifen', menge: 'Kugeln', hundert: 'Hunderterfeld' };
const figurText = (f, leer = false) => { const je = f.form === 'rechteck' ? f.reihen * f.spalten : f.form === 'hundert' ? 100 : f.teile;
  return `${f.n ? `${f.n}: ` : ''}${f.ganze > 1 ? `${f.ganze} Ganze, je ` : ''}${FORMWORT[f.form]}${f.form === 'rechteck' ? ` ${f.reihen} × ${f.spalten}` : ''} mit ${je} ${f.ungleich ? 'ungleich großen ' : ''}Teilen${leer ? '' : `, ${(f.gefaerbt ?? []).length} gefärbt`}`; };
const amStrahl = (st, w) => { const T = st.teiler ?? 1; if (T === 1 || typeof w !== 'number') return w; if (w < 0) return `−${amStrahl(st, -w)}`; if (!/^10*$/.test(String(T))) return w % T === 0 ? String(w / T) : `${w}⁄${T}`;
  const nach = String(w % T).padStart(String(T).length - 1, '0').replace(/0+$/, ''); return `${Math.floor(w / T)}${nach ? `,${nach}` : ''}`; };
// Bild zur Aufgabe in Worten, damit die Durchsicht auch ohne Dashboard sieht, was gezeichnet wird.
const wert = (w) => (typeof w === 'object' ? (w.frage ? '?' : w.wert) : w);
// Kapitel 5 (ADR 0032): ein Karogitter in Worten.
const pt = (p) => `(${p[0]}|${p[1]})`;
const LINIE = { strecke: 'Strecke', strahl: 'Strahl', gerade: 'Gerade' };
// Klasse 6, Kapitel 7 (ADR 0050): Schaubild mit Achsennamen und Einteilung. Punkte und Linien stehen in Werten, nicht in Kästchen.
const skZahl = (a, k) => String(Math.round(k * a.schritt * 1000) / 1000).replace('.', ',');
const skPunkt = (sk, p) => `(${skZahl(sk.x, p.x ?? p[0])}|${skZahl(sk.y, p.y ?? p[1])})`;
const zugText = (sk, z) => { const p = z.punkte, name = z.n ? ` ${z.n}` : '';
  if (p.length > 8) return `gekrümmte Kurve${name} von ${skPunkt(sk, p[0])} bis ${skPunkt(sk, p[p.length - 1])}`;
  if (p.length === 2) return `${p[0][0] === 0 && p[0][1] === 0 ? 'Gerade durch den Nullpunkt' : 'Gerade'}${name} von ${skPunkt(sk, p[0])} bis ${skPunkt(sk, p[1])}`;
  return `Linienzug${name} ${p.map((q) => skPunkt(sk, q)).join(' → ')}`; };
const schaubildText = (g) => [`Schaubild: nach rechts „${g.skala.x.name}“ bis ${skZahl(g.skala.x, g.b)} (ein Kästchen = ${skZahl(g.skala.x, 1)}), nach oben „${g.skala.y.name}“ bis ${skZahl(g.skala.y, g.h)} (ein Kästchen = ${skZahl(g.skala.y, 1)})`,
  g.punkte?.length && `Punkte ${g.punkte.map((p) => skPunkt(g.skala, p)).join(', ')}`,
  g.zuege?.length && g.zuege.map((z) => zugText(g.skala, z)).join('; ')].filter(Boolean).join('; ');
const wtabText = (b) => b.tabellen.map((t) => `${t.n ? `${t.n}: ` : ''}${t.zeilen.map((z) => `${z[0]}: ${z.slice(1).map((c) => (typeof c === 'object' ? '?' : c)).join(' | ')}`).join(' / ')}`).join('; ');
const dsZelle = (c) => (typeof c === 'object' ? `? ${c.einheit ?? ''}`.trim() : c);
const dsPfeil = (p) => (p && typeof p === 'object' ? `${p.zeichen} ▫` : p ?? '–');
const dsText = (b) => `${b.kopf.join(' | ')}: ${b.zeilen.map((z) => z.map(dsZelle).join(' → ')).join(' / ')}${b.pfeile?.length ? `; Rechenpfeile ${b.pfeile.map((p) => (p.links === p.rechts || typeof p.links === 'object' ? dsPfeil(p.links) : `links ${p.links}, rechts ${p.rechts}`)).join(', dann ')}` : ''}`;
// Klasse 9 Kapitel 5 (ADR 0082): Parabel y = a(x − d)² + e als Text.
const zt = (z) => String(z).replace('-', '−').replace('.', ',');
const parabelText = ({ a, d, e }) => `${a === 1 ? '' : a === -1 ? '−' : zt(a)}${d ? `(x ${d > 0 ? '−' : '+'} ${zt(Math.abs(d))})²` : 'x²'}${e ? ` ${e > 0 ? '+' : '−'} ${zt(Math.abs(e))}` : ''}`;
const gitterText = (g) => g.skala ? schaubildText(g) : [`${g.achsen ? 'Koordinatensystem' : 'Karogitter'} ${g.b} × ${g.h}${g.ursprung ? ` mit vier Quadranten, Nullpunkt bei Kästchen ${g.ursprung.join('|')}` : ''}`,
  g.punkte?.length && `Punkte ${g.punkte.map((p) => `${p.n ?? ''}${pt([p.x, p.y])}`).join(', ')}`,
  g.linien?.length && g.linien.map((l) => `${l.stil === 'achse' ? 'Symmetrieachse' : LINIE[l.art]}${l.n ? ` ${l.n}` : ''} durch ${pt(l.a)} und ${pt(l.b)}`).join(', '),
  g.figuren?.length && g.figuren.map((f) => `Figur${f.n ? ` ${f.n}` : ''} mit den Ecken ${f.ecken.map(pt).join(' ')}`).join(', '),
  g.zellen?.length && `${g.zellen.length} gefärbte Kästchen ${g.zellen.map(pt).join(' ')}`,
  g.zentrum && `Symmetriezentrum Z${pt(g.zentrum)}`,
  g.kreise?.length && g.kreise.map((k) => `Kreis um ${pt(k.m)} mit Radius ${k.r} Kästchen`).join(', '),
  g.parabeln?.length && g.parabeln.map((p) => `Parabel${p.n ? ` ${p.n}` : ''} y = ${parabelText(p)}`).join(', ')].filter(Boolean).join('; ');
const bild = (b) => {
  if (!b) return '';
  const text = {
    zehnerfeld: () => `Zehnerfeld mit ${b.felder} Feldern, ${b.belegt} belegt${b.dazu ? `, ${b.dazu} dazu` : ''}${b.weg ? `, ${b.weg} durchgestrichen` : ''}`,
    mengenbild: () => `Mengenbild: ${b.anzahl} Plättchen${b.dazu ? `, ${b.dazu} dazu` : ''}${b.weg ? `, ${b.weg} durchgestrichen` : ''}`,
    gruppenbild: () => `${b.gruppen} Gruppen mit je ${b.je} Plättchen${b.rest ? `, ${b.rest} einzeln daneben` : ''}`,
    quadratbild: () => (b.schichten ? `Würfel aus ${b.schichten} Schichten mit je ${b.seite} · ${b.seite} Würfelchen` : `Quadrat aus ${b.seite} · ${b.seite} Kästchen`),
    paeckchen: () => `${b.einzeln ? `${b.einzeln} einzelne Plättchen und ` : ''}${b.paeckchen} Päckchen mit je ${b.je} Plättchen`,
    punktefeld: () => `Punktefeld mit ${b.reihen} Reihen zu je ${b.spalten} Punkten${b.trenn ? `, Trennlinie nach ${b.trenn} Reihen` : ''}`,
    zehnermaterial: () => `Zehnermaterial: ${b.h ? `${b.h} Hunderterplatten, ` : ''}${b.z} Zehnerstangen, ${b.e} Einerwürfel${b.weg ? `, durchgestrichen: ${JSON.stringify(b.weg)}` : ''}`,
    stellenwerttafel: () => `Stellenwerttafel ${b.spalten.map((x, i) => `${x}: ${b.plaettchen[i]}`).join(', ')}`,
    streifen: () => `Streifenbild: Ganzes ${wert(b.ganz)}, Teile ${b.teile.map(wert).join(' und ')}`,
    vergleich: () => `Vergleichsbild: ${b.oben.name} ${wert(b.oben.wert)}, ${b.unten.name} ${wert(b.unten.wert)}${b.unterschied != null ? `, Unterschied ${wert(b.unterschied)}` : ''}`,
    strichliste: () => `Strichliste${b.titel ? ` „${b.titel}“` : ''}: ${b.zeilen.map((x) => `${x.name} ${x.anzahl}${x.striche ? ` (gezeichnet als ${x.striche})` : ''}`).join(', ')}`,
    saeulen: () => `${b.liegend ? 'Balkendiagramm' : 'Säulendiagramm'} ${b.ohne?.includes('titel') ? 'ohne Titel' : `„${b.titel}“`}${b.ohne?.includes('einheit') ? ', ohne Einheit' : ''}; Achse ${b.ab ?? 0} bis ${b.max}, Linien alle ${b.fein ?? b.schritt}, beschriftet alle ${b.schritt}; ${b.saeulen.map((x) => `${x.name} ${wert(x.wert)}`).join(', ')}`,
    bilddiagramm: () => `Bilddiagramm „${b.titel}“, ein Bild (${b.symbol}) = ${b.je} ${b.einheit}; ${b.zeilen.map((x) => `${x.name} ${wert(x.wert)}`).join(', ')}`,
    bruch: () => `Bruchbild: ${b.figuren.map((f) => figurText(f)).join('; ')}`,
    tafel: () => `Stellenwerttafel${b.basis === 2 ? ' im Zweiersystem' : ''}${b.plaettchen ? ' mit Plättchen' : ''}${b.komma != null ? ` mit Komma nach ${b.spalten[b.komma]}` : ''}, Spalten ${b.spalten.join(' ')}: ${[b.werte, ...(b.weitere ?? [])].map((z) => z.map((w) => (w == null ? '·' : typeof w === 'object' ? '?' : w)).join(' ')).join(' / ')}`,
    schaetzbild: () => `Schätzbild mit ${b.felder.flat().reduce((x, y) => x + y, 0)} Symbolen (${b.symbol}) in ${b.felder.length} mal ${b.felder[0].length} Feldern, Raster ${{ fest: 'sichtbar', wahl: 'zum Einschalten', ohne: 'keines' }[b.raster]}${b.markiert ? `, ein Feld markiert${b.gezaehlt ? ' und ausgezählt' : ''}` : ''}; je Feld ${b.felder.map((z) => z.join(' ')).join(' / ')}`,
    zeichentafel: () => `Zeichentafel ${b.zeichen.join(', ')} mit Werten`,
    gitter: () => gitterText(b),
    wertetabellen: () => `${b.tabellen.length > 1 ? `${b.tabellen.length} Wertetabellen` : 'Wertetabelle'}: ${wtabText(b)}`,
    dreisatz: () => `Dreisatztabelle ${dsText(b)}`,
    // Klasse 7, Kapitel 8 (ADR 0066): Glücksrad, Gefäß mit Kugeln, Würfel, Münzen.
    gluecksrad: () => `Glücksrad mit ${b.felder.length} ${b.felder.some((f) => f.winkel) ? 'verschieden großen' : 'gleich großen'} Feldern: ${b.felder.map((f) => `${f.zeigt ?? f.name}${f.winkel ? ` (${f.winkel}°)` : ''}`).join(', ')}`,
    urne: () => `${b.gefaess ?? 'Beutel'} mit ${b.kugeln.length} Kugeln: ${b.kugeln.join(', ')}`,
    wuerfel: () => (b.flaechen ? `Würfel mit den Flächen ${b.flaechen.join(', ')}` : `Würfelbild: ${b.augen.join(' und ')}`),
    muenzen: () => `Münzen: ${b.seiten.join(', ')}`,
    // Klasse 7, Kapitel 7 (ADR 0065): Prozentband mit zwei Skalen.
    prozentband: () => `Prozentband bis ${b.bis ?? 100} % (unten: ${b.name})${b.gefuellt != null ? `, gefärbt bis ${b.gefuellt} %` : ''}: ${b.marken.map((x) => `${x.o == null ? '·' : typeof x.o === 'object' ? '?' : x.o} ↔ ${x.u == null ? '·' : typeof x.u === 'object' ? '?' : x.u}`).join(' | ')}`,
    lineal: () => `Lineal, ${b.lang / 10} cm lang; die Strecke ${(b.namen ?? ['A', 'B']).join('')} beginnt bei ${b.von} mm und endet bei ${b.bis} mm`,
    // Kapitel 6 (ADR 0033)
    geld: () => `Geld: ${b.stuecke.map((x) => (x >= 100 ? `${x / 100} €` : `${x} ct`)).join(', ')}`,
    // Kapitel 7 (ADR 0034)
    kreislineal: () => `Kreis am Lineal (${b.lang / 10} cm): Durchmesser von ${b.von} mm bis ${b.bis} mm`,
    winkel: () => `Winkel ${b.winkel.map((w) => `${w.n ?? (w.punkte ? `∢${w.punkte.a}${w.punkte.s}${w.punkte.b}` : '')} ${w.groesse}°`.trim()).join(', ')}${b.geo ? `; Geodreieck angelegt${b.geo.versatz ? ', aber verschoben' : ''}` : ''}`,
    gradnetz: () => `Gradnetz ${b.breite[0]}° bis ${b.breite[1]}° Breite, ${b.laenge[0]}° bis ${b.laenge[1]}° Länge, Linien alle ${b.schritt}°: ${b.orte.map((o) => o.n).join(', ')}`,
    uhr: () => `${b.uhren.length > 1 ? 'Zeigeruhren' : 'Zeigeruhr'}: ${b.uhren.map((u) => `${u.text ? `${u.text} ` : ''}${u.h}:${String(u.min).padStart(2, '0')} Uhr`).join(', ')}`,
    waage: () => `Balkenwaage im Gleichgewicht: links ${b.links}${b.linksDazu ? ` und ${b.linksDazu.map((x) => `${x} g`).join(', ')}` : ''}, rechts ${b.gewichte.map((x) => `${x} g`).join(', ')}`,
    einheitentafel: () => `Einheitentafel ${b.gruppen.map((g) => g.name).join(' | ')}, Spalten ${b.spalten.join(' ')}: ${[b.werte, ...(b.weitere ?? [])].map((z) => z.map((w) => (w == null ? '·' : typeof w === 'object' ? '?' : w)).join(' ')).join(' / ')}`,
    vergleichsbild: () => `Vergleichsbild: ${b.klein} als Vergleichsgröße neben ${b.gross}, ${b.richtung === 'hoch' ? 'Höhe' : 'Länge'} ${String(b.zehntel / 10).replace('.', ',')}-mal so groß${b.hilfslinien ? ', mit Hilfslinien' : ''}`,
    karte: () => `Karte mit Lineal (${b.lang / 10} cm): ${b.orte.map((o) => `${o.n} bei ${o.mm / 10} cm`).join(', ')}${b.massstab ? `; Maßstab 1:${b.massstab}` : ''}${b.leiste ? `; Maßstabsleiste: ${b.leiste.mm / 10} cm sind ${b.leiste.text}` : ''}`,
    grundriss: () => `Plan „${b.name}“: ${b.b / 10} cm lang und ${b.h / 10} cm breit${b.massstab ? `; Maßstab 1:${b.massstab}` : ''}${b.leiste ? `; Maßstabsleiste: ${b.leiste.mm / 10} cm sind ${b.leiste.text}` : ''}`,
    zeitleiste: () => `Zeitleiste: ${b.punkte.map((x) => (typeof x === 'object' ? '?' : `${x} Uhr`)).join(' → ')}; Zeitspannen ${b.spruenge.map((x) => (typeof x === 'object' ? '?' : x)).join(', ')}`,
    // Kapitel 8 (ADR 0035): Figuren aus Rechtecken am Raster oder als Skizze mit Maßen.
    flaeche: () => {
      const e = { kaestchen: 'Kästchen', cm: 'cm', m: 'm' }[b.einheit] ?? b.einheit;
      const masz = (r) => `${r[2] - r[0]} × ${r[3] - r[1]}`;
      const figur = (f) => `${f.n ? `${f.n}: ` : ''}${f.rechtecke.length === 1 ? `Rechteck ${masz(f.rechtecke[0])}` : `Figur aus den Rechtecken ${f.rechtecke.map(masz).join(', ')}${f.zerlegt ? ' (Zerlegung gestrichelt, Teilflächen nummeriert)' : ''}`}${f.loecher?.length ? `, Loch ${f.loecher.map(masz).join(', ')}` : ''}`;
      const masse = (b.masse ?? []).map((x) => (x.frage ? '?' : x.text ?? `${Math.abs(x.q[0] - x.p[0]) + Math.abs(x.q[1] - x.p[1])} ${e}`));
      return `${b.skizze ? 'Skizze, nicht maßstäblich' : `${{ kaestchen: 'Kästchenraster', cm: 'Zentimeterraster, 1 Feld = 1 cm²', m: 'Raster, 1 Feld = 1 m²' }[b.raster] ?? 'Raster'}${b.legende ? `, 1 Kästchen = ${b.legende}` : ''}`}; ${b.figuren.map(figur).join('; ')}${b.skizze ? ` (in ${e})` : ''}${masse.length ? `; Maße ${masse.join(', ')}` : ''}`;
    },
    // Klasse 6 Kapitel 8 (ADR 0058): Kreis- und Streifendiagramm.
    kreisdiagramm: () => `Kreisdiagramm${b.titel ? ` „${b.titel}“` : ''}: ${b.teile.map((t) => `${t.name} ${t.winkel}°${t.text ? ` (beschriftet ${t.text})` : ''}`).join(', ')}`,
    streifendiagramm: () => `Streifendiagramm${b.titel ? ` „${b.titel}“` : ''}, ${b.laenge} cm lang: ${b.teile.map((t) => `${t.name} ${String(t.mm / 10).replace('.', ',')} cm${t.text ? ` (beschriftet ${t.text})` : ''}`).join(', ')}`,
    // Klasse 8 Kapitel 7 (ADR 0077): Liniendiagramm, Boxplot, Rangliste, Bildsymbole und zwei Bilder untereinander.
    liniendiagramm: () => `Liniendiagramm${b.titel ? ` „${b.titel}“` : ''} in ${b.einheit}, ${b.teilung ? `Achse mit ungleichen Schritten ${b.teilung.join(', ')}` : `Achse ${b.ab ?? 0} bis ${b.max}, beschriftet alle ${b.schritt}${b.fein ? `, Linien alle ${b.fein}` : ''}`}: ${b.reihen.map((r) => `${r.name ? `${r.name}: ` : ''}${r.werte.map((w, i) => `${b.punkte[i]} ${String(w).replace('.', ',')}`).join(', ')}`).join('; ')}`,
    boxplot: () => `Boxplot über einer Skala von ${String(b.skala.von).replace('.', ',')} bis ${String(b.skala.bis).replace('.', ',')} ${b.einheit}: ${b.plots.map((p) => `${p.name ? `${p.name}: ` : ''}${p.werte.map((w) => String(w).replace('.', ',')).join(' | ')}`).join('; ')}`,
    rangliste: () => `Rangliste als Kärtchenreihe${b.einheit ? ` in ${b.einheit}` : ''}: ${b.werte.join(', ')}${b.mitte ? ', Mitte hervorgehoben' : ''}${b.haelften ? ', Hälften mit Klammern markiert' : ''}`,
    symbolbild: () => `Bildsymbole${b.titel ? ` „${b.titel}“` : ''}: ${b.teile.map((t) => `${t.name} ${t.wert} ${b.einheit} (Symbol ${t.faktor}-mal so hoch und so breit)`).join(', ')}`,
    // Klasse 9 Kapitel 8 (ADR 0085): Baumdiagramm von links nach rechts, leere Äste mit Buchstaben in Klammern.
    baum: () => { const astT = (p) => (p == null ? '' : typeof p === 'object' ? ` (${p.luecke})` : ` ${p}`); const aeste = (l) => l.map((x) => `${x.n}${astT(x.p)}${x.kinder ? ` → [${aeste(x.kinder)}]` : ''}`).join(', ');
      return `Baumdiagramm: ${aeste(b.aeste)}${b.ende ? ', Ergebnisse am Ende' : ''}${b.werte ? `, Werte ${Object.entries(b.werte).map(([k, w]) => `${k} ${w}`).join(', ')}` : ''}${b.markiert?.length ? `, markiert ${b.markiert.join(', ')}` : ''}`; },
    bildpaar: () => `${({ 2: 'zwei', 3: 'drei' })[b.bilder.length] ?? b.bilder.length} Bilder untereinander: ${b.bilder.map((x) => `${x.name}:${bild(x.bild).replace(/^ _\(Bild: /, ' ').replace(/\)_$/, '')}`).join(' / ')}`,
    // Klasse 7 Kapitel 1 (ADR 0043)
    thermometer: () => `${b.saeulen.length > 1 ? `${b.saeulen.length} Thermometer` : 'Thermometer'} von ${b.von} °C bis ${b.bis} °C, Striche alle ${b.schritt} Grad: ${b.saeulen.map((x) => `${x.n ?? x.name ?? x.text ?? ''} ${x.wert == null || typeof x.wert === 'object' ? '?' : `${x.wert} °C`}`.trim()).join(', ')}`,
    zahlenstrahl: () => `${b.von < 0 ? 'Zahlengerade' : 'Zahlenstrahl'} ${amStrahl(b, b.von)} bis ${amStrahl(b, b.bis)}${b.schritt ? `, Teilstriche alle ${amStrahl(b, b.schritt)}` : ''}${b.ausschnitt ? ', Ausschnitt mit Bruchzeichen' : ''}${b.pfeil != null ? `, Pfeil auf ${amStrahl(b, wert(b.pfeil))}` : ''}${b.punkte?.length ? `, Punkte bei ${b.punkte.map((x) => amStrahl(b, x)).join(', ')}` : ''}${b.start != null ? `, Startpunkt ${amStrahl(b, b.start)}` : ''}${b.spruenge?.length ? `, Sprünge ${b.spruenge.map((x) => `${amStrahl(b, x.von)} nach ${amStrahl(b, x.nach)} (${x.text})`).join(', ')}` : ''}`,
    // Klasse 6, Kapitel 6 (ADR 0049): Quader mit Maßen, Körper aus Quadern, Würfelbau, Netz mit Maßen.
    ...(b.art === 'koerper' && b.form === 'quader' && b.masse?.length ? { koerper: () => `${b.a === b.b && b.b === b.c ? 'Würfel' : 'Quader'} im Schrägbild${b.titel ? ` „${b.titel}“` : ''}, Maße ${b.masse.map((x) => x.t).join(', ')}` } : {}),
    ...(b.art === 'koerper' && b.form === 'quaderbau' ? { koerper: () => `${b.teile.length === 1 ? `Quader ${b.teile[0].a} × ${b.teile[0].b} × ${b.teile[0].c}` : `Körper aus ${b.teile.length} Quadern (${b.teile.map((t) => `${t.a} × ${t.b} × ${t.c}`).join(', ')})`}${b.raster ? ' mit sichtbaren Einheitswürfeln' : ''}${b.zerlegt ? ', Zerlegung in zwei Farben mit Schnittlinie' : ''}${b.masse?.length ? `, Maße ${b.masse.map((x) => x.t).join(', ')}` : ''}` } : {}),
    // Klasse 9 Kapitel 7 (ADR 0084): zusammengesetzte Körper und Pyramiden mit Maßen.
    ...(b.art === 'koerper' && b.form === 'bau' ? { koerper: () => {
      const name = (t) => (t.form === 'zylinder' ? (t.loch ? 'Bohrung' : t.innen ? 'Rohr' : 'Zylinder') : t.form === 'quader' ? (t.a === t.b && t.b === t.c ? 'Würfel' : 'Quader') : t.innen ? 'ausgefräste Pyramide' : 'Pyramide');
      return `${b.teile.length === 1 ? name(b.teile[0]) : `Körper aus ${b.teile.map(name).join(', ')}`}${b.deckel === 'kreis' ? ', Fehlerbild: Kreis statt Ellipse' : ''}${b.verdeckt ? `, Fehlerbild: verdeckte Kanten ${b.verdeckt === 'ohne' ? 'fehlen' : 'durchgezogen'}` : ''}${b.masse?.length ? `, Maße ${b.masse.map((x) => x.t).join(', ')}` : ''}`;
    } } : {}),
    ...(b.art === 'koerper' && b.form === 'pyramide' && Array.isArray(b.grund) ? { koerper: () => `Pyramide mit ${({ 3: 'dreieckiger', 4: 'viereckiger', 6: 'sechseckiger' })[b.grund.length] ?? `${b.grund.length}-eckiger`} Grundfläche${[...(b.masse ?? []), ...(b.strecken ?? [])].filter((x) => x.t).length ? `, Maße ${[...(b.masse ?? []), ...(b.strecken ?? [])].filter((x) => x.t).map((x) => x.t).join(', ')}` : ''}` } : {}),
    ...(b.art === 'koerper' && b.form === 'wuerfelbau' ? { koerper: () => `Würfelbau aus ${b.wuerfel.length} Würfeln, Türme von vorne nach hinten: ${[...new Set(b.wuerfel.map((w) => w[1]))].sort().map((y) => [...new Set(b.wuerfel.map((w) => w[0]))].sort().map((x) => b.wuerfel.filter((w) => w[0] === x && w[1] === y).length).join(' ')).join(' / ')}` } : {}),
    ...(b.art === 'netz' && b.einheit && (b.sektoren || b.kreise || (b.linien ?? []).some((l) => l.weg) || !b.flaechen?.some((f) => f.n)) && !b.masse ? { netz: () => `Netz auf Karopapier: ${[b.sektoren ? 'ein Kreisausschnitt' : null, b.kreise ? (b.kreise.length === 1 ? 'ein Kreis' : `${b.kreise.length} Kreise`) : null, b.flaechen ? (b.flaechen.length === 1 ? 'ein Rechteck' : `${b.flaechen.length} eckige Flächen`) : null, (b.linien ?? []).some((l) => l.weg) ? 'eingezeichneter Streckenzug' : null].filter(Boolean).join(', ')}` } : b.art === 'netz' && b.einheit ? { netz: () => `${b.sektoren ? 'Netz eines Kegels (Kreisausschnitt und Kreis)' : b.kreise ? 'Netz eines Zylinders' : b.flaechen?.some((f) => f.ecken.length === 3) ? 'Netz einer Pyramide' : 'Netz eines Quaders, Flächenpaare in drei Farben'}, ${b.masse ? `Maße ${b.masse.map((x) => x.t).join(', ')}` : `Flächeninhalte in den Flächen: ${b.flaechen.map((f) => f.n).join(', ')} ${b.einheit}²`}` } : {}),
    // Klasse 6, Kapitel 10 (ADR 0060)
    vieleck: () => vieleckText(b),
    // Klasse 7, Kapitel 3 (ADR 0061)
    streckenbild: () => termBildText(b), rechteckbild: () => termBildText(b), plattenrand: () => termBildText(b), variablenfigur: () => termBildText(b), ungleichungsbild: () => termBildText(b),
    // Klasse 7, Kapitel 4 (ADR 0062)
    gleichungswaage: () => waageText(b),
    // Klasse 7, Kapitel 5 (ADR 0063)
    // Klasse 10, Kapitel 4 (ADR 0089)
    wachstum: () => `Koordinatensystem (${b.x.name} bis ${b.x.max}, ${b.y.name} bis ${b.y.max}): ${b.kurven.map((k) => `${k.n ? `${k.n}: ` : ''}${k.q != null ? `Kurve ${k.b0} · ${String(k.q).replace('.', ',')}^x` : `Gerade ${k.b0} ${k.d < 0 ? '−' : '+'} ${String(Math.abs(k.d)).replace('.', ',')} · x`}`).join('; ')}${(b.punkte ?? []).length ? `, markiert bei x = ${b.punkte.map((q) => q.x).join(', ')}` : ''}${(b.linien ?? []).length ? `, Hilfslinie bei ${b.linien.map((l) => l.y).join(', ')}` : ''}`,
    // Klasse 10, Kapitel 6 (ADR 0091): Kreisel und Ergebnistabelle.
    kreisel: () => b.kreisel.map((k, i) => `${k.name ?? (b.kreisel.length > 1 ? `Kreisel ${i + 1}` : 'Kreisel')} mit ${k.felder.length} gleich großen Feldern: ${k.felder.map((f) => `${f.zeigt} ${f.grau ? 'grau' : 'weiß'}`).join(', ')}`).join('; '),
    ergebnistabelle: () => `Tabelle aller ${b.links.length * b.oben.length} Ergebnisse (${b.zeichen === '+' ? 'Summen' : b.zeichen === '·' ? 'Produkte' : 'zweistellige Zahlen'}), links ${b.links.join(', ')}, oben ${b.oben.join(', ')}${b.markiert?.length ? `, ${b.markiert.length} Felder markiert` : ''}`,
    viereckhaus: () => `Haus der Vierecke${(b.offen ?? []).length ? `, offenes Feld: ${b.offen.join(', ')}` : ''}${(b.markiert ?? []).length ? `, hervorgehobener Pfeil: ${b.markiert.map(([von, nach]) => `${von} → ${nach}`).join(', ')}` : ''}`,
  }[b.art];
  return ` _(Bild: ${text ? text() : b.art})_`;
};

// Kapitel 1: die Antworten einer Umfrage und eine Tabelle zum Ablesen.
const daten = (a) => [a.urliste && ` _(Antwortkärtchen: ${a.urliste.join(', ')})_`, a.daten && ` _(Tabelle: ${a.daten.kopf.join(' | ')} / ${a.daten.zeilen.map((z) => z.join(' | ')).join(' / ')})_`].filter(Boolean).join('');
const nachfrageText = (a) => (a.nachfrage ? `\n  - Nachfrage: ${flach(a.nachfrage.text)} ${a.nachfrage.optionen.map((o) => `${o.richtig ? '☑' : '☐'} ${flach(o.text)}`).join(' ')}` : '');
const loesung = (a) => {
  if (a.format === 'zahl') return `Lösung: ${zahl(a)}`;
  // Kapitel 6 (ADR 0033): Größe mit Einheit. Richtig ist jede Schreibweise mit demselben Wert.
  if (a.format === 'groesse') { const k = !a.lernziel.startsWith('5.'); return `_(Größe eingeben${a.einheiten ? `, Einheit wählen aus ${a.einheiten.join(', ')}` : `, Einheit ${a.einheit} steht fest`}${a.verlangt ? '; die Einheit ist verlangt, eine gleichwertige Angabe in anderer Einheit ist „fast richtig“' : ''})_ Lösung: **${schreibe(a.loesung, a.einheit, k)}**.${a.typischeFehler?.length ? ` Typische Fehler: ${a.typischeFehler.map((f) => `${schreibe(f.wert, a.einheit, k)} (${f.fehlvorstellung})`).join(', ')}.` : ''}`; }

  if (a.format === 'zahlenstrahl') {
    const st = a.strahl;
    if (st.teiler) return `_(Zahlenstrahl ${amStrahl(st, st.von)} bis ${amStrahl(st, st.bis)}, Teilstriche alle ${amStrahl(st, st.schritt)}${st.ausschnitt ? ', Ausschnitt' : ''}${st.pfeil != null ? `, Pfeil auf ${amStrahl(st, st.pfeil)}` : ''}; ${a.eingabe === 'markieren' ? 'antippen' : 'Zahl eintragen'})_ Lösung: **${amStrahl(st, a.loesung)}**.${a.typischeFehler?.length ? ` Typische Fehler: ${a.typischeFehler.map((f) => `${amStrahl(st, f.wert)} (${f.fehlvorstellung})`).join(', ')}.` : ''}`;
    return `_(Zahlenstrahl ${st.von} bis ${st.bis}, Teilstriche alle ${st.schritt}${st.spruenge ? `, Sprung ${st.spruenge.map((x) => `von ${x.von}: ${x.text}`).join('; ')}` : ''}; ${a.eingabe === 'markieren' ? 'antippen' : 'Zahl eintragen'})_ Lösung: ${zahl(a)}`;
  }
  // Kapitel 9 (ADR 0036): Brucheingabe und „Teile färben“.
  // Kapitel 6.4 (ADR 0047): Periode in zwei Feldern, Vorschau mit Überstrich.
  // Klasse 7, Kapitel 3 (ADR 0061): Term frei eintippen.
  if (a.format === 'term') return `_(Term eintippen, Tasten ${[...(a.variablen ?? ['x']), ...(a.hoch ? ['²'] : [])].join(' ')}; ${a.form === 'frei' ? 'jeder gleichwertige Term ist richtig' : a.form === 'ausgeklammert' ? 'nur vollständig ausgeklammert richtig, sonst Hinweis „fast richtig“' : 'nur fertig vereinfacht richtig, sonst Hinweis „fast richtig“'})_ Lösung: **${a.loesung}**.${fehler(a.typischeFehler)}`;
  // Klasse 7, Kapitel 4 (ADR 0062): Gleichung lösen, als Umformungskette oder nur „x = …“, mit Probe, „x steht für“ und Antwortsatz.
  // Klasse 8 Kapitel 4 (ADR 0071): Gleichungssystem mit Ansatz in Zeile 1, Zahlenpaar und Punktprobe.
  if (a.format === 'gleichung' && a.system) { const v = a.variable ?? 'x';
    return `_(Gleichungssystem; ${[...(a.vorab ?? []).map((w) => `vorab: ${flach(w.text)} (Auswahl: ${w.optionen.map((o) => `${o.richtig ? '☑' : '☐'} ${flach(o.text)}`).join(' / ')})`), a.fuer && `x und y stehen für (Auswahl: ${a.fuer.optionen.map((o) => o.text).join(' / ')})`, a.aufstellen && `Gleichung aufstellen: ${a.aufstellen.vor ?? ''}▢${a.aufstellen.nach ?? ''} (Lösung ${a.aufstellen.loesung})`,
      a.weg === 'kette' ? `Umformungskette, Zeile 1 ist der Ansatz ${a.gleichung}${a.schritte ? `, Auswahl der Umformung (${a.schritte.join(', ')})` : ', Umformung selbst schreiben'}` : a.weg === 'ergebnis' ? `nur ${v} = … eintippen (aus ${a.gleichung})` : 'nur das Zahlenpaar eintippen', 'dann das Zahlenpaar (x; y)', a.punktprobe && 'Punktprobe in beiden Gleichungen', a.antwort && `Antwortsatz (Auswahl: ${a.antwort.optionen.map((o) => `${o.richtig ? '☑' : '☐'} ${o.text}`).join(' / ')})`].filter(Boolean).join('; ')})_ Lösung: **${v} = ${a.loesung}, Zahlenpaar (${a.paar.loesung.join('; ')})**.${fehler((a.ansatzFehler ?? []).map((f) => ({ wert: f.gleichung, fehlvorstellung: f.fehlvorstellung })))}`; }
  if (a.format === 'gleichung') return `_(${[a.fuer && `x steht für (Auswahl: ${a.fuer.optionen.map((o) => o.text).join(' / ')})`, a.aufstellen && `Gleichung aufstellen: ${a.aufstellen.vor ?? ''}▢${a.aufstellen.nach ?? ''}`, a.weg === 'kette' ? `Umformungskette${a.schritte ? ` mit Auswahl der Umformung (${a.schritte.join(', ')})` : ', Umformung selbst schreiben'}; jede Zeile wird gegen die Zeile davor geprüft` : 'nur x = … eintippen; Bruch und Dezimalzahl gelten gleich, ungekürzt „fast richtig“', a.probe && 'Probe: Wert der linken und der rechten Seite', a.antwort && `Antwortsatz (Auswahl: ${a.antwort.optionen.map((o) => o.text).join(' / ')})`].filter(Boolean).join('; ')})_ Lösung: **${gleichungLoesung(a)}**.${fehler(a.typischeFehler)}`;
  // Klasse 9, Kapitel 2 (ADR 0079): keine, eine oder zwei Lösungen in zwei Feldern, die Reihenfolge ist gleichgültig.
  if (a.format === 'loesungen' && a.was === 'nullstelle') return `_(Nullstellen eintippen: zwei Felder, dazu „Nur eine Nullstelle“ und „Keine Nullstelle“)_ Lösung: ${loesungenLoesung(a)}`;
  if (a.format === 'loesungen' && a.was === 'schnittpunkt') return `_(Schnittpunkte eintippen: je Punkt x und y, dazu „Nur ein Schnittpunkt“ und „Kein Schnittpunkt“)_ Lösung: ${loesungenLoesung(a)}`;
  if (a.format === 'loesungen') return `_(Lösungen eintippen: zwei Felder, dazu „Nur eine Lösung“ und „Keine Lösung“${a.wurzel ? '; Taste √' : ''})_ Lösung: ${loesungenLoesung(a)}`;
  if (a.format === 'periode') return `_(Periodeneingabe: Ziffern vor der Periode und Periode in zwei Feldern)_ Lösung: ${zahl(a)}`;
  if (a.format === 'bruch') return `_(Brucheingabe${a.gemischt ? ' mit Feld für die Ganzen' : ''}; ${a.genau ? 'nur genau dieser Bruch ist richtig' : a.gekuerzt ? 'nur vollständig gekürzt richtig, sonst Hinweis „fast richtig“' : a.form === 'gemischt' ? 'nur als gemischte Zahl richtig, sonst Hinweis „fast richtig“' : 'jeder gleichwertige Bruch ist richtig'})_ Lösung: ${zahl(a)}`;
  // Klasse 6 Kapitel 8 (ADR 0058): Streifen mit 20 Kästchen färben; nur die Anzahl je Farbe zählt.
  if (a.format === 'streifenfaerben') return `_(Streifen mit ${a.streifen.kaestchen} Kästchen färben; nur die Anzahl je Farbe zählt)_ Lösung: **${a.farben.map((f) => `${f.name} ${f.loesung}`).join(', ')}**${(a.typischeFehler ?? []).length ? ` · typische Fehler: ${a.typischeFehler.map((f) => `${f.werte.join('/')} (${f.fehlvorstellung})`).join(', ')}` : ''}`;
  if (a.format === 'faerben') return `_(Teile färben: ${figurText(a.faerben, true)}; jede Auswahl mit der richtigen Anzahl ist richtig)_ Lösung: **${a.loesung} Teile gefärbt**.${fehler(a.typischeFehler)}`;
  if (a.format === 'diagramm') return `\n  _(Säulendiagramm „${a.diagramm.titel}“: ${a.diagramm.saeulen.map((x) => `${x.name} ${x.wert}`).join(', ')}; Werte ${a.diagramm.werteZeigen ? 'stehen an den Säulen' : 'müssen abgelesen werden'})_\n${a.teile.map((t, i) => `  - ${'abcdef'[i]}) ${flach(t.text)} ${zahl(t)}`).join('\n')}`;
  if (a.format === 'tabelle') {
    const zelle = (c) => (typeof c !== 'object' ? c : c.endnull ? '_0_' : c.notiz ? '▫' : `**${a.luecken[c.luecke].loesung}**`);
    const t = a.tabelle;
    // Klasse 6, Kapitel 7 (ADR 0050): waagrechte Wertetabelle und Dreisatztabelle mit Rechenpfeilen (▫ = Feld im Rechenpfeil).
    if (t.art === 'werte') return ` _(Wertetabelle; fett = Eingabefeld)_\n\n  | ${t.zeilen[0].map((c, i) => (i ? zelle(c) : `**${c}**`)).join(' | ')} |\n  |${t.zeilen[0].map(() => '---').join('|')}|\n${t.zeilen.slice(1).map((z) => `  | ${z.map((c, i) => (i ? zelle(c) : `**${c}**`)).join(' | ')} |`).join('\n')}\n`;
    if (t.art === 'dreisatz') { const pf = (p) => (typeof p === 'object' ? `${p.zeichen} **${a.luecken[p.luecke].loesung}**` : p ?? ''), ze = (c) => (typeof c === 'object' ? `${zelle(c)}${c.einheit ? ` ${c.einheit}` : ''}` : c);
      return ` _(Dreisatztabelle; fett = Eingabefeld${t.pfeile?.some((p) => typeof p.links === 'object') ? ', auch in den Rechenpfeilen' : t.pfeile?.length ? ', Rechenpfeile vorgegeben' : ', ohne Rechenpfeile'})_\n\n  | Rechenpfeil | ${t.kopf.join(' | ')} | Rechenpfeil |\n  |---|---|---|---|\n${t.zeilen.map((z, i) => `  | ${i ? pf(t.pfeile?.[i - 1]?.links) : ''} | ${z.map(ze).join(' | ')} | ${i ? pf(t.pfeile?.[i - 1]?.rechts) : ''} |`).join('\n')}\n`; }
    if (t.art === 'prozentband') { const ze = (c) => (c == null ? '·' : typeof c === 'object' ? `**${a.luecken[c.luecke].loesung}** ${c.einheit}` : c);
      return ` _(Prozentband bis ${t.bis ?? 100} %${t.gefuellt != null ? `, gefärbt bis ${t.gefuellt} %` : ''}; fett = Eingabefeld, · = Teilstrich ohne Beschriftung)_\n\n  | Prozent | ${t.marken.map((x) => ze(x.o)).join(' | ')} |\n  |---|${t.marken.map(() => '---').join('|')}|\n  | ${t.name} | ${t.marken.map((x) => ze(x.u)).join(' | ')} |\n`; }
    if (t.art === 'mauer') return `_(${t.rechenart === '·' ? 'Mal-Mauer' : 'Zahlenmauer'}, von oben nach unten; fett = Eingabefeld)_ ${t.zeilen.map((r) => r.map(zelle).join(' · ')).join(' / ')}`;
    if (t.art === 'malkreuz') return `_(Malkreuz; fett = Eingabefeld)_\n\n  | ${t.kopf.join(' | ')} |\n  |${t.kopf.map(() => '---').join('|')}|\n${t.zeilen.map((z) => `  | ${z.map(zelle).join(' | ')} |`).join('\n')}\n\n  ${t.rechnung.faktoren.join(' · ')} = **${a.luecken[t.rechnung.summe].loesung}**\n`;
    if (t.art === 'raster' && t.rechnung?.zeichen === '·') return ` _(Rechenraster wie im Heft, hier mit Lösung)_\n\n\`\`\`\n${t.zeilen.map((z) => z.map((c) => (typeof c === 'object' ? a.luecken[c.luecke].loesung : c || ' ')).join(' ')).join('\n')}\n\`\`\`\n${t.ablesen ? `\n  Komma setzen: ${t.ablesen.text} **${a.luecken[t.ablesen.luecke].loesung}**\n` : ''}`;
    // Klasse 6, Kapitel 5 (ADR 0048): Rechenraster mit Kommaspalte (kursive 0 = grau vorgezeichnete Endnull, ▫ = Notizfeld für die Endnull) und Raster ohne Komma mit Kommafeld darunter.
    if (t.art === 'raster' && t.komma != null) return ` _(Rechenraster mit Kommaspalte; fett = Eingabefeld, kursive 0 = vorgezeichnete Endnull, ▫ = Notizfeld für die Endnull; Übertragsfelder werden nicht bewertet)_\n\n  | ${t.kopf.join(' | ')} |\n  |${t.kopf.map(() => '---').join('|')}|\n${t.zeilen.map((z) => `  | ${z.map(zelle).join(' | ')} |`).join('\n')}\n`;
    if (t.art === 'einheitentafel') return ` _(Einheitentafel ${t.gruppen.map((g) => g.name).join(' | ')} zum Eintragen; fett = Eingabefeld)_\n\n  | ${t.kopf.join(' | ')} |\n  |${t.kopf.map(() => '---').join('|')}|\n${t.zeilen.map((z) => `  | ${z.map(zelle).join(' | ')} |`).join('\n')}\n${t.ablesen ? `\n  ${t.ablesen.text} **${a.luecken[t.ablesen.luecke].loesung}** ${t.ablesen.einheit}.\n` : ''}`;
    return `${a.tabelle.art === 'raster' ? ' _(Rechenraster mit Ziffernfeldern)_' : ''}${a.tabelle.art === 'stellentafel' && a.tabelle.komma != null ? ` _(Stellenwerttafel mit Komma nach ${a.tabelle.kopf[a.tabelle.komma]}; fett = Eingabefeld)_` : ''}\n\n  | ${a.tabelle.kopf.join(' | ')} |\n  |${a.tabelle.kopf.map(() => '---').join('|')}|\n${a.tabelle.zeilen.map((z) => `  | ${z.map(zelle).join(' | ')} |`).join('\n')}\n`;
  }
  if (a.format === 'auswahl') return a.optionen.map((o) => `  - ${o.richtig ? '☑' : '☐'} ${flach(o.text)}${o.bild ? bild(o.bild) : ''}`).join('\n');
  if (a.format === 'luecken' && a.datensatz) { const d = a.datensatz; return `_(Datensatz erfinden: ${d.anzahl} natürliche Zahlen von ${d.von} bis ${d.bis}; ${['mittelwert', 'spannweite', 'zentralwert', 'minimum', 'maximum', 'modalwert', 'unteresQuartil', 'oberesQuartil'].filter((k) => d[k] != null).map((k) => `${{ mittelwert: 'Mittelwert', spannweite: 'Spannweite', zentralwert: 'Zentralwert', minimum: 'Minimum', maximum: 'Maximum', modalwert: 'Modalwert', unteresQuartil: 'unteres Quartil', oberesQuartil: 'oberes Quartil' }[k]} ${d[k]}`).join(', ')}; jede passende Reihe ist richtig)_ Lösung zum Beispiel: **${Object.values(a.luecken).map((l) => l.loesung).join(', ')}**`; }
  if (a.format === 'luecken') return `Lösung: ${Object.entries(a.luecken).map(([n, l]) => `${n} = **${l.loesung}**`).join(', ')}`;
  if (a.format === 'strichliste') return `_(Strichliste anlegen, ${a.buendeln === 'auto' ? 'der fünfte Strich wird von selbst quer gesetzt' : 'das Kind setzt den Querstrich selbst'})_ Lösung: ${a.zeilen.map((z) => `${z.name} **${z.loesung}**${z.start ? ` (schon ${z.start})` : ''}`).join(', ')}`;
  if (a.format === 'zeichnen') { const d = a.diagramm; return `_(Säulen zeichnen „${d.titel}“, Achse 0 bis ${d.max}, Linien alle ${d.fein}, beschriftet alle ${d.schritt})_ Lösung: ${d.saeulen.map((x) => (x.offen ? `${x.name} **${x.wert}**${x.start != null ? ` (steht bei ${x.start})` : ''}` : `${x.name} ${x.wert} (vorgegeben)`)).join(', ')}`; }
  if (a.format === 'zuordnen') return `Lösung: ${a.paare.map((p) => `${p.links} → ${p.rechts}`).join(', ')}`;
  // Kapitel 2 (ADR 0030)
  if (a.format === 'boxplot') return `_(Boxplot zeichnen: fünf Striche an eine Skala von ${String(a.skala.von).replace('.', ',')} bis ${String(a.skala.bis).replace('.', ',')} ${a.einheit} setzen, Teilstriche alle ${String(a.skala.fein).replace('.', ',')})_ Lösung: **${['Minimum', 'unteres Quartil', 'Zentralwert', 'oberes Quartil', 'Maximum'].map((t, i) => `${t} ${String(a.loesung[i]).replace('.', ',')}`).join(', ')}**${(a.typischeFehler ?? []).length ? ` · typische Fehler: ${a.typischeFehler.map((f) => `${f.werte.map((w) => String(w).replace('.', ',')).join('/')} (${f.fehlvorstellung})`).join(', ')}` : ''}`;
  if (a.format === 'ordnen') return `_(Ordnen; die Karten liegen so da: ${a.karten.join(', ')})_ Lösung: **${a.loesung.join(', ')}**`;
  if (a.format === 'zeichen') return `_(Zeichen tippen mit den Tasten ${a.tasten.join(' ')})_ Lösung: **${a.loesung}**`;
  if (a.format === 'schaetzen') return `_(Schätzen)_ Wahre Anzahl: **${a.loesung}**${a.einheit ? ` ${a.einheit}` : ''}, richtig von ${a.bereich[0]} bis ${a.bereich[1]}`;
  // Kapitel 7 (ADR 0034): Winkel am Geodreieck einstellen, Kreis im Gitter zeichnen.
  if (a.format === 'winkel') return `_(Schenkel drehen, fester Schenkel in Richtung ${a.winkelfeld.von}°)_ Lösung: ${zahl({ ...a, einheit: '°' })}`;
  if (a.format === 'gitter' && a.eingabe === 'kreis') return `_(Gitterzeichnen, Kreis: erst Mittelpunkt, dann Punkt der Kreislinie; ${gitterText(a.gitter)})_ Lösung: **Kreis um ${pt(a.bedingung.m)} mit Radius ${a.bedingung.r} Kästchen**, zum Beispiel durch ${pt(a.beispiel[1])}`;
  if (a.format === 'gitter' && a.gitter.skala) { const g = a.gitter, nf = a.nachfrage;
    return `_(Punkte im Schaubild antippen; ${gitterText(g)})_ Lösung: **${a.loesung.map((p) => skPunkt(g.skala, p)).join(' ')}**${nf ? `\n  - Nachfrage: ${flach(nf.text)} ${nf.optionen.map((o) => `${o.richtig ? '☑' : '☐'} ${flach(o.text)}`).join(' ')}` : ''}`; }
  if (a.format === 'gitter') {
    const was = { punkte: a.offen ? 'alle passenden Punkte antippen' : `${a.loesung?.length === 1 ? 'einen Punkt' : `${a.loesung?.length} Punkte`} antippen`, zellen: 'Kästchen färben', linie: `${LINIE[a.linie] ?? 'Linie'} durch zwei Punkte zeichnen` }[a.eingabe];
    // Kapitel 8 (ADR 0035): Kästchen färben mit Bedingung, jede passende Figur ist richtig.
    if (a.bedingung?.art === 'flaeche') {
      const bd = a.bedingung, regel = [bd.n && `${bd.n} Kästchen`, bd.umfang && `einem Rand von ${bd.umfang} Kästchenseiten`].filter(Boolean).join(' und ');
      return `_(Gitterzeichnen, ${was}; ${gitterText(a.gitter)})_ Lösung: **${bd.rechteck ? 'jedes Rechteck' : 'jede zusammenhängende Figur'} mit ${regel}**, zum Beispiel ${a.loesung.map(pt).join(' ')}`;
    }
    if (a.eingabe === 'parabel') return `_(Parabel zeichnen: Scheitel und je zwei Punkte links und rechts antippen; ${gitterText(a.gitter)})_ Lösung: **Parabel y = ${parabelText(a.bedingung)}**, zum Beispiel durch ${a.beispiel.map(pt).join(' ')}`;
    if (a.eingabe === 'linien') return `_(Gitterzeichnen, zwei Geraden durch je zwei Punkte zeichnen; ${gitterText(a.gitter)})_ Lösung: **${a.beispiel.map((b, i) => `Gerade ${i + 1} zum Beispiel durch ${b.map(pt).join(' und ')}`).join(', ')}**${nachfrageText(a)}`;
    return `_(Gitterzeichnen, ${was}; ${gitterText(a.gitter)})_ Lösung: **${a.eingabe === 'linie' ? `zum Beispiel durch ${a.beispiel.map(pt).join(' und ')}` : a.loesung.map(pt).join(' ')}**${nachfrageText(a)}`;
  }
  return a.teile.map((t, i) => (t.optionen ? `  - ${'abcdef'[i]}) ${flach(t.text)}${t.mehrfach ? ' _(mehrere antippen)_' : ''} ${t.optionen.map((o) => `${o.richtig ? '☑' : '☐'} ${flach(o.text)}`).join(' · ')}` : `  - ${'abcdef'[i]}) ${flach(t.text)} ${zahl(t)}`)).join('\n');
};

// Voraussetzungen können in der Vorstufe liegen (Klasse 6 baut auf Klasse 5, ADR 0037).
const alleLernziele = new Map([...(pool.vorstufe?.lernziele ?? []), ...pool.kapitel.flatMap((k) => k.unterkapitel).flatMap((u) => u.lernziele)].map((l) => [l.id, l.text]));
// Prozessbezogene Kompetenz (ADR 0017): Haupt, in Klammern die Nebenkompetenz.
const kompetenzText = (a) => `${pool.kompetenzen[a.kompetenz[0]]}${a.kompetenz[1] ? ` (+ ${pool.kompetenzen[a.kompetenz[1]]})` : ''}`;
let md = `# Aufgaben Klasse ${stufe}: Übersicht zur Durchsicht\n\nAutomatisch erzeugt aus \`aufgabenpool/klasse-${stufe}.json\` (${pool.aufgaben.length} Aufgaben). Nicht von Hand bearbeiten.\n\nBei Auswahlaufgaben ist ☑ die Antwort, die der Schüler ankreuzen muss.\n\n✔ vor einer Aufgabe: vom Administrator im Aufgabentester kontrolliert (${anzahlKontrolliert} von ${pool.aufgaben.length}).\n`;
for (const k of pool.kapitel) for (const u of k.unterkapitel) for (const l of u.lernziele) {
  const eigene = pool.aufgaben.filter((a) => a.lernziel === l.id);
  if (!eigene.length) continue;
  const vor = l.voraussetzungen?.length ? l.voraussetzungen.map((v) => `${v} (${alleLernziele.get(v)})`).join(', ') : 'nur Grundschulstoff';
  md += `\n## ${l.id}: ${l.text}\n\nGrundlage, die F übt: ${l.grundlage}\n\nBaut auf: ${vor}\n`;
  for (const n of Object.keys(NAMEN)) {
    const gruppe = eigene.filter((a) => a.niveau === n);
    md += `\n### ${n} · ${NAMEN[n]}\n\n`;
    // Je Niveaustufe gibt es unterschiedlich viele Hilfekärtchen (ADR 0015). Zeilenumbrüche der einfachen Sprache werden zu " / ".
    const karten = (h) => [['tipp', 'Tipp'], ['beispiel', 'Beispiel'], ['loesungsschritt', 'Lösungsschritt']].filter(([f]) => h[f]).map(([f, n]) => `*${n}:* ${flach(h[f])}`).join(' ');
    if (!gruppe.length) continue;
    md += `Hilfekärtchen der ersten Aufgabe: ${karten(gruppe[0].hilfen)}\n\n`;
    for (const a of gruppe) {
      const mehrzeilig = a.format === 'auswahl' || a.format === 'sachaufgabe';
      md += `- ${haken(a)}\`${a.id.split('-').pop()}\` AFB ${'I'.repeat(a.afb)} · _${kompetenzText(a)}_ · ${a.heftaufgabe ? '**[Heftaufgabe]** ' : ''}${flach(a.text).replace(/\{\{(\w+)\}\}/g, '▢')}${bild(a.bild)}${a.tippBild ? bild(a.tippBild).replace('(Bild:', '(Bild im Tipp:') : ''}${daten(a)}${mehrzeilig ? '\n' : ' '}${loesung(a)}\n`;
    }
  }
}
md += `\n## Typische Fehler und Aha-Momente\n\nJe Fehlvorstellung: was die Lehrkraft liest, was der Schüler nach dem ersten Fehlversuch liest, und der Satz für den Aha-Moment, wenn er den Fehler überwunden hat (ADR 0017).\n\n| Kürzel | Für die Lehrkraft | Hinweis an den Schüler | Aha-Moment |\n|---|---|---|---|\n`;
for (const [id, f] of Object.entries(pool.fehlvorstellungen)) md += `| \`${id}\` | ${f.beschreibung} | ${f.hinweis} | ${f.kind} |\n`;
md += `\n## Voraussetzungen der Lernziele ohne Aufgaben\n\n`;
for (const k of pool.kapitel) for (const u of k.unterkapitel) for (const l of u.lernziele) {
  if (pool.aufgaben.some((a) => a.lernziel === l.id)) continue;
  md += `- ${l.id} ${l.text} Baut auf: ${l.voraussetzungen?.length ? l.voraussetzungen.map((v) => `${v} (${alleLernziele.get(v)})`).join(', ') : 'nur Grundschulstoff'}\n`;
}
// Ab Klasse 7 (ADR 0043) stehen negative Zahlen mit dem echten Minuszeichen in der Übersicht, so wie die App sie zeigt.
if (stufe >= 7) md = md.replace(/(?<![\w−-])-(?=\d)/g, '−');
const ziel = `aufgaben-klasse-${stufe}.md`;
// Seit 0.120 nur zur Durchsicht und nicht mehr eingecheckt: build/ steht in .gitignore.
mkdirSync(new URL('../build/', import.meta.url), { recursive: true });
writeFileSync(new URL(`../build/${ziel}`, import.meta.url), md);
console.log(`Übersicht geschrieben: build/${ziel}`);
