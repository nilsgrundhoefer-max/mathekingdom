// Klasse 9, Kapitel 8 „Zufall und Wahrscheinlichkeit“ (ADR 0085): das Baumdiagramm als Bild.
// Grilling mit Nils, 2026-12-03:
// - Der Baum wächst von links nach rechts. Am Ast steht die Wahrscheinlichkeit, am Ende des Astes das Ergebnis der Stufe.
// - Ein leerer Ast trägt einen Buchstaben in Klammern, „(a)“; das Kind gibt den Wert darunter in die Lücke (a) ein.
// - Am Ende jedes Pfads kann das Ergebnis stehen (ende) und ein Wert (werte). Markierte Pfade sind farbig und dick.
// b: { art: 'baum', aeste: [{ n, p?, kinder? }], ende?, werte?: { 'R-B': '6⁄25' }, markiert?: ['R-B'], zeile? }
// Probeprüfung (ADR 0099): `zeile` ist der Abstand der Blätter in Pixeln (Standard 34); drei Äste mit Wahrscheinlichkeiten brauchen mehr Platz.
import { h, s } from './dom.js';

const ZEILE_STANDARD = 34, OBEN = 16, LINKS = 14, ZEICHEN = 8.6;
const pfadName = (namen) => (namen.every((n) => String(n).length === 1) ? namen.join('') : namen.join(', '));
const astText = (p) => (p == null ? null : typeof p === 'object' ? (p.frage ? '?' : `(${p.luecke})`) : String(p));

export function baumSvg(b) {
  const ZEILE = b.zeile ?? ZEILE_STANDARD;
  // Blätter zählen und Tiefe bestimmen.
  const tiefe = (aeste) => 1 + Math.max(0, ...aeste.map((a) => (a.kinder ? tiefe(a.kinder) : 0)));
  const T = tiefe(b.aeste);
  const namen = []; const sammle = (aeste) => { for (const a of aeste) { namen.push(String(a.n)); if (a.kinder) sammle(a.kinder); } }; sammle(b.aeste);
  const breiteName = Math.max(...namen.map((n) => n.length)) * ZEICHEN + 10;
  const spalte = Math.max(112, breiteName + 86);
  const markiert = new Set(b.markiert ?? []);
  const teile = [], enden = [];
  let blatt = 0;
  // Zuerst die Lage aller Knoten (ein Blatt je Zeile, ein Knoten mittig über seinen Kindern), dann zeichnen: Äste unter den Texten.
  const knoten = [];
  const merke = (aeste, stufe, pfad) => aeste.map((a) => {
    const weg = [...pfad, String(a.n)], k = weg.join('-');
    let y;
    if (a.kinder) { const ys = merke(a.kinder, stufe + 1, weg); y = (ys[0] + ys.at(-1)) / 2; } else y = OBEN + ZEILE / 2 + ZEILE * blatt++;
    if (!a.kinder) enden.push({ y, weg, k });
    knoten.push({ a, y, stufe, weg, k });
    return y;
  });
  const ys0 = merke(b.aeste, 1, []);
  const hoehe = OBEN * 2 + ZEILE * blatt;
  const wurzelY = (ys0[0] + ys0.at(-1)) / 2;
  const xVon = (stufe) => LINKS + stufe * spalte;
  const istMarkiert = (k) => [...markiert].some((m) => m === k || m.startsWith(`${k}-`));
  const elternY = new Map([['', wurzelY]]);
  for (const kn of knoten) elternY.set(kn.k, kn.y);
  teile.push(s('circle', { cx: LINKS, cy: wurzelY, r: 4, class: 'baumwurzel' }));
  const texte = [];
  for (const kn of knoten) {
    const vorK = kn.weg.slice(0, -1).join('-'), vy = elternY.get(vorK), vName = kn.weg.at(-2);
    const x0 = kn.stufe === 1 ? LINKS + 4 : xVon(kn.stufe - 1) + String(vName).length * ZEICHEN + 8, x1 = xVon(kn.stufe) - 6;
    const m = istMarkiert(kn.k);
    teile.push(s('line', { x1: x0, y1: vy, x2: x1, y2: kn.y, class: `baumast${m ? ' markiert' : ''}` }));
    const t = astText(kn.a.p);
    if (t != null) {
      const mx = x0 + (x1 - x0) * 0.5, my = vy + (kn.y - vy) * 0.5, oben = kn.y <= vy;
      const leer = typeof kn.a.p === 'object';
      texte.push(s('text', { x: mx.toFixed(1), y: (my + (oben ? -6 : 15)).toFixed(1), 'text-anchor': 'middle', class: `astwert${leer ? ' astluecke' : ''}` }, t));
    }
    texte.push(s('text', { x: xVon(kn.stufe), y: kn.y + 5, class: `knotenname${m ? ' markiert' : ''}` }, String(kn.a.n)));
  }
  let breite = xVon(T) + breiteName;
  if (b.ende || b.werte) {
    const xe = breite + 18, xw = xe + (b.ende ? Math.max(4, ...enden.map((e) => pfadName(e.weg).length)) * ZEICHEN + 22 : 0);
    if (b.ende) texte.push(s('text', { x: xe, y: OBEN - 2, class: 'baumkopf' }, 'Ergebnis'));
    if (b.werte) texte.push(s('text', { x: xw, y: OBEN - 2, class: 'baumkopf' }, 'Wert'));
    for (const e of enden) {
      const m = markiert.has(e.k);
      if (b.ende) texte.push(s('text', { x: xe, y: e.y + 5, class: `baumende${m ? ' markiert' : ''}` }, pfadName(e.weg)));
      if (b.werte?.[e.k] != null) texte.push(s('text', { x: xw, y: e.y + 5, class: `baumwert${m ? ' markiert' : ''}` }, String(b.werte[e.k])));
    }
    breite = xw + (b.werte ? Math.max(...Object.values(b.werte).map((w) => String(w).length)) * ZEICHEN + 10 : 0);
  }
  breite = Math.ceil(breite + 8);
  const lies = enden.map((e) => `${pfadName(e.weg)}${b.werte?.[e.k] != null ? ` (${b.werte[e.k]})` : ''}${markiert.has(e.k) ? ' markiert' : ''}`).join(', ');
  const aeste = knoten.filter((k) => k.a.p != null).map((k) => `${k.weg.join(' dann ')}: ${astText(k.a.p)}`).join('; ');
  return s('svg', { class: 'baumbild', viewBox: `0 0 ${breite} ${Math.ceil(hoehe + 6)}`, style: `max-width:${breite}px`, role: 'img',
    'aria-label': `Baumdiagramm mit ${T} ${T === 1 ? 'Stufe' : 'Stufen'}. ${aeste ? `Äste: ${aeste}. ` : ''}Pfade: ${lies}` }, [...teile, ...texte]);
}

export const BAUMBILDER = { baum: (b) => h('figure', { class: 'datenbild baumfigur' }, baumSvg(b)) };
