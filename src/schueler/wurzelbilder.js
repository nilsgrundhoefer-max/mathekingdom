// Klasse 9, Kapitel 1 „Potenzen. Wurzeln“ (ADR 0078): Bilder zu Quadraten, Würfeln, Wurzeln und Potenzen.
// - rechtecke: Quadrate und Rechtecke nebeneinander, auf Wunsch mit Kästchen, mit Beschriftung oben, links und innen („?“ für Gesuchtes).
// - wurzelwuerfel: ein Würfel im Schrägbild, auf Wunsch aus kleinen Würfeln, mit Kantenlänge und Volumen.
// - leiter: ein Zahlenstrahl mit Strichen bei Quadratzahlen; oben steht die Zahl, unten ihre Wurzel. Eine Marke zeigt die gesuchte Stelle.
// - quadrattafel: Streifen „n“ und „n²“ (oder n³) zum Nachschlagen; markierte Spalten sind hervorgehoben.
// - wurzelkarten: gleiche Karten mit einer Wurzel darauf, in Gruppen mit Pluszeichen dazwischen (3√2 + 4√2).
// - potenzreihe: Punkte, die sich von Stufe zu Stufe ver-b-fachen (2, 4, 8, 16, 32).
// Das Bild zeigt nur Zahlen der Aufgabe. Was gesucht ist, steht als „?“ da.
import { s } from './dom.js';

const DUNKEL = '#2f4f7f';
const FLAECHE = '#dfe7f3';
const LINIE = '#5b4632';
const ROT = '#a3302a';
const breiteVon = (text, groesse) => String(text).length * groesse * 0.58;
const rahmen = (breite, hoehe, titel, kinder) => s('svg', { class: 'aufgabenbild wurzelbild', viewBox: `0 0 ${Math.ceil(breite)} ${Math.ceil(hoehe)}`, width: Math.ceil(breite), height: Math.ceil(hoehe), role: 'img', 'aria-label': titel }, kinder);
const text = (x, y, inhalt, { groesse = 17, anker = 'middle', farbe = LINIE, fett = false } = {}) => s('text', { x: x.toFixed(1), y: y.toFixed(1), 'text-anchor': anker, 'font-size': groesse, fill: farbe, ...(fett ? { 'font-weight': 'bold' } : {}) }, String(inhalt));

// ---------- Quadrate und Rechtecke ----------
// b: { figuren: [{ b, h, raster?, oben?, links?, innen?, name? }] }. b und h sind Maße zum Zeichnen (Kästchen), die Texte stehen daran.
function rechtecke({ figuren }) {
  const maxSeite = Math.max(...figuren.flatMap((f) => [f.b, f.h]));
  const k = Math.max(8, Math.min(34, Math.floor(190 / maxSeite)));
  const rand = 10, abstand = 44, links = Math.max(...figuren.map((f) => (f.links ? breiteVon(f.links, 16) + 10 : 0)), 0);
  const obenH = figuren.some((f) => f.oben) ? 26 : 0, nameH = figuren.some((f) => f.name) ? 26 : 0;
  const hoehe = rand * 2 + obenH + nameH + Math.max(...figuren.map((f) => f.h)) * k;
  const teile = [], lesen = [];
  let x = rand + links;
  for (const f of figuren) {
    const w = f.b * k, hh = f.h * k, y0 = rand + obenH, innenBreite = f.innen ? breiteVon(f.innen, 16) + 12 : 0, breit = Math.max(w, innenBreite);
    const x0 = x + (breit - w) / 2;
    teile.push(s('rect', { x: x0, y: y0, width: w, height: hh, fill: FLAECHE, stroke: DUNKEL, 'stroke-width': 3 }));
    if (f.raster) for (let i = 1; i < f.b; i++) teile.push(s('line', { x1: x0 + i * k, x2: x0 + i * k, y1: y0, y2: y0 + hh, stroke: DUNKEL, 'stroke-width': 1 }));
    if (f.raster) for (let j = 1; j < f.h; j++) teile.push(s('line', { x1: x0, x2: x0 + w, y1: y0 + j * k, y2: y0 + j * k, stroke: DUNKEL, 'stroke-width': 1 }));
    if (f.oben) teile.push(text(x0 + w / 2, y0 - 8, f.oben, { groesse: 16, farbe: f.oben === '?' ? ROT : LINIE, fett: f.oben === '?' }));
    if (f.links) teile.push(text(x0 - 6, y0 + hh / 2 + 6, f.links, { groesse: 16, anker: 'end', farbe: f.links === '?' ? ROT : LINIE, fett: f.links === '?' }));
    if (f.innen) {
      const unter = f.raster || hh < 30;
      teile.push(...(unter ? [] : [text(x0 + w / 2, y0 + hh / 2 + 6, f.innen, { groesse: 16, farbe: DUNKEL, fett: true })]));
      if (unter) teile.push(text(x0 + w / 2, y0 + hh + 20, f.innen, { groesse: 16, farbe: DUNKEL, fett: true }));
    }
    if (f.name) teile.push(text(x0 + w / 2, hoehe - rand + 2 + (f.innen && (f.raster || hh < 30) ? 20 : 0), f.name, { groesse: 15 }));
    lesen.push(`${f.name ? `${f.name}: ` : ''}${f.b === f.h ? 'Quadrat' : 'Rechteck'}${f.raster ? ` aus ${f.b * f.h} Kästchen` : ''}${f.oben ? `, Seite oben ${f.oben}` : ''}${f.links ? `, Seite links ${f.links}` : ''}${f.innen ? `, ${f.innen}` : ''}`);
    x += breit + abstand;
  }
  const unten = figuren.some((f) => f.innen && (f.raster || f.h * k < 30)) ? 22 : 0;
  return rahmen(x - abstand + rand, hoehe + unten, lesen.join('; '), teile);
}

// ---------- Würfel ----------
// b: { teile?, kante?, volumen? }. teile: so viele kleine Würfel je Kante (bis 5), sonst ein glatter Würfel. kante, volumen: Beschriftung.
function wurzelwuerfel({ teile: n = 0, kante, volumen }) {
  const a = 150, t = 0.5, d = a * t * 0.7, x0 = 24 + (kante ? breiteVon(kante, 16) : 0), y0 = 18 + d;
  const vorne = [[x0, y0], [x0 + a, y0], [x0 + a, y0 + a], [x0, y0 + a]];
  const oben = [[x0, y0], [x0 + d, y0 - d], [x0 + a + d, y0 - d], [x0 + a, y0]];
  const rechts = [[x0 + a, y0], [x0 + a + d, y0 - d], [x0 + a + d, y0 + a - d], [x0 + a, y0 + a]];
  const poly = (p, fill) => s('polygon', { points: p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '), fill, stroke: DUNKEL, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  const teile = [poly(vorne, FLAECHE), poly(oben, '#eef2f8'), poly(rechts, '#c9d6ea')];
  const ln = (p, q) => s('line', { x1: p[0].toFixed(1), y1: p[1].toFixed(1), x2: q[0].toFixed(1), y2: q[1].toFixed(1), stroke: DUNKEL, 'stroke-width': 1 });
  for (let i = 1; i < n; i++) {
    const f = i / n;
    teile.push(ln([x0 + f * a, y0], [x0 + f * a, y0 + a]), ln([x0, y0 + f * a], [x0 + a, y0 + f * a]));
    teile.push(ln([x0 + f * a, y0], [x0 + f * a + d, y0 - d]), ln([x0 + f * d, y0 - f * d], [x0 + a + f * d, y0 - f * d]));
    teile.push(ln([x0 + a + f * d, y0 - f * d], [x0 + a + f * d, y0 + a - f * d]), ln([x0 + a, y0 + f * a], [x0 + a + d, y0 + f * a - d]));
  }
  if (kante) teile.push(text(x0 - 8, y0 + a / 2 + 6, kante, { groesse: 16, anker: 'end', farbe: kante === '?' ? ROT : LINIE, fett: kante === '?' }));
  const breite = x0 + a + d + 16, hoehe = y0 + a + (volumen ? 34 : 12);
  if (volumen) teile.push(text(x0 + a / 2, y0 + a + 26, volumen, { groesse: 16, farbe: DUNKEL, fett: true }));
  return rahmen(breite, hoehe, `Würfel${n ? ` aus ${n} mal ${n} mal ${n} kleinen Würfeln` : ''}${kante ? `, Kante ${kante}` : ''}${volumen ? `, ${volumen}` : ''}`, teile);
}

// ---------- Leiter der Quadratzahlen ----------
// b: { von, bis, striche: [{ x, oben, unten }], marke?: { x, text } }. x ist eine Zahl zwischen von und bis (die Lage am Strahl).
function leiter({ von, bis, striche, marke }) {
  const breite = 600, rand = 36, y = 70, skala = (breite - 2 * rand) / (bis - von), X = (w) => rand + (w - von) * skala;
  const teile = [s('line', { x1: rand - 14, x2: breite - rand + 14, y1: y, y2: y, stroke: LINIE, 'stroke-width': 2.5 })];
  for (const st of striche) {
    const x = X(st.x);
    teile.push(s('line', { x1: x, x2: x, y1: y - 10, y2: y + 10, stroke: LINIE, 'stroke-width': 2.5 }));
    if (st.oben != null) teile.push(text(x, y - 18, st.oben, { groesse: 16 }));
    if (st.unten != null) teile.push(text(x, y + 32, st.unten, { groesse: 16, farbe: DUNKEL, fett: true }));
  }
  if (marke) {
    const x = X(marke.x);
    teile.push(s('path', { d: `M${x} ${y - 4} L${x - 8} ${y - 40} L${x + 8} ${y - 40} Z`, fill: ROT }));
    teile.push(text(x, y - 46, marke.text, { groesse: 16, farbe: ROT, fett: true }));
  }
  const lesen = striche.map((st) => [st.oben, st.unten].filter((v) => v != null).join(' über ')).join(', ');
  return rahmen(breite, y + 48, `Zahlenstrahl mit Strichen: ${lesen}${marke ? `. Markiert: ${marke.text}` : ''}`, teile);
}

// ---------- Tafel der Quadrat- oder Kubikzahlen ----------
// b: { von, bis, hoch: 2 | 3, markiert?: [n], offen?: [n] }. Offen heißt: In der unteren Zeile steht „?“.
function quadrattafel({ von, bis, hoch = 2, markiert = [], offen = [] }) {
  const n = bis - von + 1, kopf = 46, zelle = Math.min(54, Math.max(40, Math.floor(560 / n))), rand = 6, zh = 34;
  const breite = rand * 2 + kopf + n * zelle, hoehe = rand * 2 + 2 * zh;
  const teile = [];
  const zeile = (y, name, werte) => {
    teile.push(s('rect', { x: rand, y, width: kopf, height: zh, fill: '#efe6d2', stroke: LINIE, 'stroke-width': 1.5 }), text(rand + kopf / 2, y + 23, name, { groesse: 16, fett: true }));
    werte.forEach(([w, m, frage], i) => {
      const x = rand + kopf + i * zelle;
      teile.push(s('rect', { x, y, width: zelle, height: zh, fill: m ? '#f6dd9b' : '#fff', stroke: LINIE, 'stroke-width': 1.5 }));
      teile.push(text(x + zelle / 2, y + 23, frage ? '?' : w, { groesse: String(w).length > 4 ? 13 : 16, farbe: frage ? ROT : LINIE, fett: Boolean(frage) }));
    });
  };
  const zahlen = Array.from({ length: n }, (_, i) => von + i);
  zeile(rand, 'n', zahlen.map((z) => [z, markiert.includes(z)]));
  zeile(rand + zh, hoch === 3 ? 'n³' : 'n²', zahlen.map((z) => [z ** hoch, markiert.includes(z), offen.includes(z)]));
  return rahmen(breite, hoehe, `Tafel der ${hoch === 3 ? 'Kubikzahlen' : 'Quadratzahlen'} von ${von} bis ${bis}${markiert.length ? `, markiert: ${markiert.join(', ')}` : ''}`, teile);
}

// ---------- Wurzelkarten ----------
// b: { gruppen: [{ anzahl, text }], zeichen?: '+' | '−' }. Jede Gruppe sind gleiche Karten mit dem Text darauf.
function wurzelkarten({ gruppen, zeichen = '+' }) {
  const kb = 54, kh = 40, abstand = 6, rand = 8, zw = 34;
  const proReihe = 5, teile = [];
  let x = rand;
  const hoehe = rand * 2 + Math.max(...gruppen.map((g) => Math.ceil(g.anzahl / proReihe))) * (kh + abstand) - abstand;
  gruppen.forEach((g, gi) => {
    if (gi) { teile.push(text(x + zw / 2 - abstand, hoehe / 2 + 8, zeichen, { groesse: 26, fett: true })); x += zw; }
    for (let i = 0; i < g.anzahl; i++) {
      const cx = x + (i % proReihe) * (kb + abstand), cy = rand + Math.floor(i / proReihe) * (kh + abstand);
      teile.push(s('rect', { x: cx, y: cy, width: kb, height: kh, rx: 6, fill: gi % 2 ? '#f4dcc3' : FLAECHE, stroke: DUNKEL, 'stroke-width': 2 }));
      teile.push(text(cx + kb / 2, cy + 27, g.text, { groesse: 18, farbe: DUNKEL, fett: true }));
    }
    x += Math.min(g.anzahl, proReihe) * (kb + abstand);
  });
  return rahmen(x + rand, hoehe, gruppen.map((g) => `${g.anzahl} Karten mit ${g.text}`).join(` ${zeichen === '+' ? 'und' : 'weg'} `), teile);
}

// ---------- Potenzreihe ----------
// b: { basis, bis, offen?: [stufe] }. Stufe k zeigt basis^k Punkte in Gruppen; darunter steht der Wert oder „?“.
function potenzreihe({ basis, bis, offen = [] }) {
  const r = 5, k = 13, rand = 8, abstand = 22, teile = [], lesen = [];
  let x = rand;
  const spalten = (n) => (n <= 4 ? n : n <= 16 ? 4 : 8);
  const hoehe = rand * 2 + Math.max(...Array.from({ length: bis }, (_, i) => Math.ceil(basis ** (i + 1) / spalten(basis ** (i + 1))))) * k + 30;
  for (let st = 1; st <= bis; st++) {
    const n = basis ** st, sp = spalten(n);
    for (let i = 0; i < n; i++) teile.push(s('circle', { cx: x + (i % sp) * k + k / 2, cy: rand + Math.floor(i / sp) * k + k / 2, r, fill: DUNKEL }));
    const w = sp * k, frage = offen.includes(st);
    teile.push(text(x + w / 2, hoehe - rand, frage ? '?' : n, { groesse: 16, farbe: frage ? ROT : LINIE, fett: frage }));
    lesen.push(frage ? '?' : String(n));
    x += w + abstand;
  }
  return rahmen(x - abstand + rand, hoehe, `Punkte, Stufe für Stufe ${basis}-mal so viele: ${lesen.join(', ')}`, teile);
}

export const WURZELBILDER = { rechtecke, wurzelwuerfel, leiter, quadrattafel, wurzelkarten, potenzreihe };
