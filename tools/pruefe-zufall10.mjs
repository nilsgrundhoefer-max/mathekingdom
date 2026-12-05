// Prüfungen für Klasse 10, Kapitel 6 „Zufall und Wahrscheinlichkeit“ (ADR 0091).
// Der Prüfer benutzt nichts aus den Erzeugern. Rechner, Baumdiagramme und die Nachweise aus Klasse 9 (wert, pfad, rechnung, urteil, ast, …)
// kommen aus tools/pruefe-zufall9.mjs; alles rechnet genau mit Brüchen. Neu in diesem Kapitel:
// - laplace { werte, regel }: einstufig. Die Lösung ist der Anteil der Werte, für die die Regel gilt (Dodekaeder, Zahlenrad, Lose).
// - felder { links?, oben?, zeichen?, regel }: zwei Stufen als Tabelle (zwei Würfel, Rubbellos). Ohne links/oben gilt die Tabelle im Bild.
//   Sind im Bild Felder markiert, sind es genau die Felder der Regel (oder von `markiert`).
// - rad { folgen, felder? }: Glücksrad mit Winkeln. Die Lösung ist die Summe der Produkte der Folgen; die Wahrscheinlichkeit eines
//   Feldes ist sein Winkel durch 360° (aus dem Bild, sonst aus `felder`, deren Winkel dann im Auftrag stehen).
// - ziehen { kugeln, folgen, zurueck }: Ziehen mit oder ohne Zurücklegen. Zeigt das Bild ein Gefäß, liegen genau diese Kugeln darin.
// - kreisel { regel }: ein oder zwei Kreisel aus dem Bild; gezählt werden alle Kombinationen der Felder.
// - erwartung { p, x, einsatz?, sicht?, soll? }: Erwartungswert Σ p · x − Einsatz aus Sicht des Spielers (sicht 'veranstalter': umgekehrt).
//   Ein „?“ in x oder einsatz steht für die Lösung; mit `soll` muss der Erwartungswert dann diesen Wert haben (faires Spiel: 0).
//   Die Wahrscheinlichkeiten ergeben zusammen höchstens 1, und jede Auszahlung und der Einsatz stehen in der Aufgabe.
// Bei allen: als 'anzahl' (nur zählen), 'prozent', rund (Stellen), gegen (1 minus), luecke, nenner wie in Klasse 9.
// Regeln der Fragerunde (2026-12-04): jede Aufgabe trägt `taschenrechner`; Taschenrechner und Runden nur auf M und E; auf F und G gekürzte
// Brüche; „Erwartungswert“, „Einsatz“ und P(…) ab G; „gleichzeitig“, Kreisel und Ā ab M; „Gewinn“ im Kopf eines Gewinnplans ab M
// (wie in der Prüfung, ADR 0093; auf F und G „Auszahlung“); Geld nur in Schulkontexten; Heftaufgaben nur bei Z2, O1, W1 und P1 auf M und E.
// tools/pruefe-pool.mjs ruft pruefeZufall10Aufgabe für jede Aufgabe mit einem Lernziel 10.6.… auf.

import { rechneQ, zufall9Gleichungen, nachweisMaengel, formatMaengel, baumMaengel, zufall9Werkzeug } from './pruefe-zufall9.mjs';

const { Q, add, sub, mul, div, gleich, num, EINS, NULL, ausInt, loesungQ, vergleiche, richtige, eingesetzt } = zufall9Werkzeug;

export const istZufall10Lernziel = (id) => id.startsWith('10.6.');
export const zufall10HatBild = (a) => Boolean(a.daten) || a.format === 'tabelle';

// ---------- Regeln für Zahlen ----------
// Jede Bedingung der Regel muss gelten. w: Wert (Zahl), x, y: die beiden Stufen (nur bei Tabellen).
export function gilt(regel, w, x = null, y = null) {
  for (const [k, v] of Object.entries(regel ?? {})) {
    const ok = k === 'gleich' ? w === v : k === 'groesser' ? w > v : k === 'kleiner' ? w < v : k === 'mindestens' ? w >= v : k === 'hoechstens' ? w <= v
      : k === 'gerade' ? (w % 2 === 0) === v : k === 'ungerade' ? (w % 2 !== 0) === v : k === 'teilbar' ? w % v === 0 : k === 'nichtTeilbar' ? w % v !== 0
      : k === 'zwischen' ? w > v[0] && w < v[1] : k === 'in' ? v.includes(w) : k === 'pasch' ? (x === y) === v : k === 'prim' ? ([2, 3, 5, 7, 11, 13, 17, 19].includes(w)) === v : null;
    if (ok == null) return null;
    if (!ok) return false;
  }
  return true;
}
const feldWert = (zeichen, x, y) => (zeichen === '+' ? Number(x) + Number(y) : zeichen === '·' ? Number(x) * Number(y) : Number(`${x}${y}`));
const zahlenIn = (t) => new Set([...String(t).matchAll(/\d+(?:,\d+)?/g)].map((x) => x[0]));
const sichtbar = (a) => [a.text, ...(a.daten ? [...a.daten.kopf, ...a.daten.zeilen.flat()] : []), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : [])].join('\n');
const produkt = (l) => l.reduce(mul, EINS), summe = (l) => l.reduce(add, NULL);

// Vergleicht einen Anteil (oder eine Anzahl) mit der Lösung.
function fertig(a, n, guenstig, alle, was) {
  if (n.als === 'anzahl') return vergleiche(a, { ...n, als: undefined }, ausInt(guenstig), was);
  let w = Q(BigInt(guenstig), BigInt(alle));
  if (n.gegen) w = sub(EINS, w);
  return vergleiche(a, n, w, was);
}
function fertigQ(a, n, w, was) { return vergleiche(a, n, n.gegen ? sub(EINS, w) : w, was); }

const FARBWORT = { R: 'rot', B: 'blau', G: 'grün', W: 'weiß', L: 'lila', O: 'orange' };
// Felder einer Tabelle, für die die Regel gilt: ['zeile-spalte', …] oder null bei unbekannter Regel.
function felderMit(T, regel) {
  const treffer = [];
  for (let i = 0; i < T.links.length; i++) for (let j = 0; j < T.oben.length; j++) { const ok = gilt(regel, feldWert(T.zeichen, T.links[i], T.oben[j]), Number(T.links[i]), Number(T.oben[j])); if (ok == null) return null; if (ok) treffer.push(`${i}-${j}`); }
  return treffer;
}
const KREISELREGELN = ['symbolGleich', 'symbole', 'folge', 'zeigt', 'mitSymbol', 'grau'];
// Anteil der Kombinationen der Kreisel, für die die Regel gilt: [günstig, alle] oder null.
function kreiselAnteil(b, r) {
  if (!Object.keys(r).every((k) => KREISELREGELN.includes(k))) return null;
  let kombis = [[]];
  for (const k of b.kreisel) kombis = kombis.flatMap((c) => k.felder.map((f) => [...c, f]));
  const passt = (c) => {
    const zeigt = c.map((f) => String(f.zeigt)), grau = c.filter((f) => f.grau).length;
    if (r.symbolGleich != null && (new Set(zeigt).size === 1) !== r.symbolGleich) return false;
    if (r.symbole && [...zeigt].sort().join('|') !== [...r.symbole].sort().join('|')) return false;
    if (r.folge && zeigt.join('|') !== r.folge.join('|')) return false;
    if (r.zeigt && !zeigt.every((x) => x === r.zeigt)) return false;
    if (r.mitSymbol && !zeigt.includes(r.mitSymbol)) return false;
    if (r.grau) { const [art, k] = Object.entries(r.grau)[0]; if (!(art === 'genau' ? grau === k : art === 'mindestens' ? grau >= k : art === 'hoechstens' ? grau <= k : false)) return false; }
    return true;
  };
  return [kombis.filter(passt).length, kombis.length];
}
// Wahrscheinlichkeit, dass eine der Folgen gezogen wird (mit oder ohne Zurücklegen), oder null.
function ziehenQ(kugeln, folgen, zurueck) {
  const alle = Object.values(kugeln).reduce((s, x) => s + x, 0);
  const pFolge = (f) => { const rest = { ...kugeln }; let p = EINS, da = alle;
    for (const x of f) { if (rest[x] == null) return null; p = mul(p, Q(BigInt(Math.max(rest[x], 0)), BigInt(da))); if (!zurueck) { rest[x] -= 1; da -= 1; } }
    return p; };
  const ps = folgen.map(pFolge);
  return ps.some((x) => !x) ? null : summe(ps);
}
// Geld als Text: ganze Euro ohne Komma, sonst zwei Stellen; das Minus ist „−“.
const geldText = (w) => { const x = num(w), r = Math.round(Math.abs(x) * 100) / 100; return `${x < -1e-9 ? '−' : ''}${Number.isInteger(r) ? r : r.toFixed(2).replace('.', ',')}`; };

const fremd = {
  rechnen: ['laplace', 'felder', 'rad', 'ziehen', 'kreisel', 'erwartung'],
  pruefe(n, a) {
    const m = [];
    switch (n.art) {
      case 'laplace': {
        const g = n.werte.map((w) => gilt(n.regel, Number(w)));
        if (g.some((x) => x == null)) return ['Nachweis laplace: unbekannte Regel'];
        // Zeigt das Bild ein Glücksrad oder einen Beutel mit Zahlen, sind es genau diese Werte.
        const b = a.bild, imBild = b?.art === 'gluecksrad' && !b.felder.some((f) => f.winkel) ? b.felder.map((f) => String(f.zeigt ?? f.name)) : b?.art === 'urne' ? b.kugeln.map(String) : b?.art === 'wuerfel' && b.flaechen ? b.flaechen.map(String) : null;
        if (imBild && imBild.every((x) => /^\d+$/.test(x)) && [...imBild].sort().join() !== n.werte.map(String).sort().join()) m.push('Nachweis laplace: Das Bild zeigt andere Werte');
        m.push(...fertig(a, n, g.filter(Boolean).length, n.werte.length, 'Nachweis laplace'));
        return m;
      }
      case 'felder': {
        const b = a.bild?.art === 'ergebnistabelle' ? a.bild : null, links = n.links ?? b?.links, oben = n.oben ?? b?.oben, zeichen = n.zeichen ?? b?.zeichen;
        if (!links || !oben || !zeichen) return ['Nachweis felder: Tabelle fehlt'];
        if (b && (b.links.join() !== links.join() || b.oben.join() !== oben.join() || b.zeichen !== zeichen)) m.push('Nachweis felder: Das Bild zeigt eine andere Tabelle');
        const T = { links, oben, zeichen }, treffer = felderMit(T, n.regel);
        if (!treffer) return ['Nachweis felder: unbekannte Regel'];
        if (b?.markiert?.length && !n.ohneMarke) {
          const soll = n.markiert ? felderMit(T, n.markiert) ?? [] : treffer;
          if (b.markiert.map(([i, j]) => `${i}-${j}`).sort().join() !== [...soll].sort().join()) m.push('Nachweis felder: Im Bild sind nicht genau die passenden Felder markiert');
        }
        m.push(...fertig(a, n, treffer.length, links.length * oben.length, 'Nachweis felder'));
        return m;
      }
      case 'rad': {
        const b = a.bild?.art === 'gluecksrad' ? a.bild : null;
        let p;
        if (b) {
          const w = b.felder.map((f) => f.winkel ?? 360 / b.felder.length);
          if (Math.abs(w.reduce((s, x) => s + x, 0) - 360) > 1e-9) m.push('Nachweis rad: Die Winkel im Bild ergeben nicht 360°');
          p = new Map();
          b.felder.forEach((f, i) => p.set(f.name, add(p.get(f.name) ?? NULL, rechneQ(`${String(w[i]).replace('.', ',')}⁄360`))));
        } else {
          if (!n.felder) return ['Nachweis rad: Glücksrad fehlt'];
          const z = zahlenIn(a.text);
          for (const [name, winkel] of n.felder) if (!z.has(String(winkel))) m.push(`Nachweis rad: Der Winkel ${winkel}° von ${name} steht nicht im Auftrag`);
          if (n.felder.reduce((s, [, w]) => s + w, 0) !== 360) m.push('Nachweis rad: Die Winkel ergeben nicht 360°');
          p = new Map(n.felder.map(([name, winkel]) => [name, Q(BigInt(winkel), 360n)]));
        }
        if (n.folgen.flat().some((x) => !p.has(x))) return [...m, 'Nachweis rad: Ein Feld der Folgen gibt es nicht'];
        if (new Set(n.folgen.map((f) => f.join('|'))).size !== n.folgen.length) m.push('Nachweis rad: Eine Folge steht doppelt');
        m.push(...fertigQ(a, n, summe(n.folgen.map((f) => produkt(f.map((x) => p.get(x))))), 'Nachweis rad'));
        return m;
      }
      case 'ziehen': {
        const alle = Object.values(n.kugeln).reduce((s, x) => s + x, 0);
        if (a.bild?.art === 'urne') {
          const zahl = {}; for (const k of a.bild.kugeln) zahl[k] = (zahl[k] ?? 0) + 1;
          const soll = Object.fromEntries(Object.entries(n.kugeln).map(([k, v]) => [FARBWORT[k] ?? k, v]));
          if (JSON.stringify(Object.entries(zahl).sort()) !== JSON.stringify(Object.entries(soll).filter(([, v]) => v > 0).sort())) m.push('Nachweis ziehen: Im Bild liegen andere Kugeln');
        } else if (!n.verdeckt) {
          const z = zahlenIn(sichtbar(a));
          for (const [k, v] of Object.entries(n.kugeln)) if (!z.has(String(v)) && !(v === 1 && /\b(?:ein|eine|einen|1)\b/.test(a.text))) m.push(`Nachweis ziehen: Die Anzahl ${v} (${k}) steht nicht in der Aufgabe`);
        }
        if (new Set(n.folgen.map((f) => f.join('|'))).size !== n.folgen.length) m.push('Nachweis ziehen: Eine Folge steht doppelt');
        const pz = ziehenQ(n.kugeln, n.folgen, n.zurueck);
        if (!pz) return [...m, 'Nachweis ziehen: Eine Farbe der Folgen gibt es nicht'];
        m.push(...fertigQ(a, n, pz, `Nachweis ziehen (${n.zurueck ? 'mit' : 'ohne'} Zurücklegen)`));
        return m;
      }
      case 'kreisel': {
        const b = a.bild?.art === 'kreisel' ? a.bild : null;
        if (!b) return ['Nachweis kreisel ohne Kreisel im Bild'];
        const ka = kreiselAnteil(b, n.regel);
        if (!ka) return ['Nachweis kreisel: unbekannte Regel'];
        m.push(...fertig(a, n, ka[0], ka[1], 'Nachweis kreisel'));
        return m;
      }
      case 'erwartung': {
        const l = loesungQ(a, n.luecke), setze = (t) => (String(t).includes('?') ? (l ? `(${String(n.luecke ? a.luecken[n.luecke].loesung : a.loesung)})`.replace(/^\((−?[\d,]+)\)$/, '$1') : null) : String(t));
        const lies = (t) => { const s = setze(t); if (s == null) return null; return s.startsWith('−') ? sub(NULL, rechneQ(s.slice(1)) ?? NULL) : rechneQ(s); };
        // Eine Wahrscheinlichkeit ist ein Term oder wird gezählt: { felder: Regel } in der Tabelle (n.tabelle oder Bild), { kreisel: Regel } an den
        // Kreiseln im Bild, { ziehen: Folgen } aus n.kugeln (n.zurueck: mit Zurücklegen).
        const T = n.tabelle ?? (a.bild?.art === 'ergebnistabelle' ? a.bild : null);
        const pQ = (t) => {
          if (typeof t !== 'object') return rechneQ(String(t));
          if (t.felder) { const f = T && felderMit(T, t.felder); return f ? Q(BigInt(f.length), BigInt(T.links.length * T.oben.length)) : null; }
          if (t.kreisel) { const k = a.bild?.art === 'kreisel' ? kreiselAnteil(a.bild, t.kreisel) : null; return k ? Q(BigInt(k[0]), BigInt(k[1])) : null; }
          if (t.ziehen) return n.kugeln ? ziehenQ(n.kugeln, t.ziehen, Boolean(n.zurueck)) : null;
          return null;
        };
        const p = n.p.map(pQ), x = n.x.map(lies), e = lies(n.einsatz ?? '0');
        if (p.some((y) => !y) || x.some((y) => !y) || !e || p.length !== x.length) return ['Nachweis erwartung: lässt sich nicht rechnen'];
        if (p.some((y) => num(y) < 0 || num(y) > 1) || num(summe(p)) > 1 + 1e-12) m.push('Nachweis erwartung: Die Wahrscheinlichkeiten ergeben zusammen mehr als 1');
        const glatt = (t) => (t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t), z = new Set([...zahlenIn(sichtbar(a))].map(glatt));
        if (!n.verdeckt) for (const t of [...n.x, ...(n.einsatz ? [n.einsatz] : [])]) { const s = String(t).replace(/^−/, ''); if (!s.includes('?') && s !== '0' && !z.has(glatt(s))) m.push(`Nachweis erwartung: ${t} steht nicht in der Aufgabe`); }
        let w = sub(summe(p.map((y, i) => mul(y, x[i]))), e);
        if (n.sicht === 'veranstalter') w = sub(NULL, w);
        if (n.mal) w = mul(w, ausInt(n.mal));
        if (n.soll != null) { const s = String(n.soll).startsWith('−') ? sub(NULL, rechneQ(String(n.soll).slice(1))) : rechneQ(String(n.soll)); if (!gleich(w, s)) m.push(`Nachweis erwartung: Mit der Lösung ist der Erwartungswert nicht ${n.soll}`); return m; }
        // urteil: Die richtige Antwort sagt, ob das Spiel fair ist. nennt: Die richtige Antwort nennt den Betrag.
        if (n.urteil) { const r = richtige(a).map((o) => o.text).join(' '), v = num(w); if (Math.abs(v) < 1e-12 ? !/^Fair\./.test(r) : !(r.startsWith('Nicht fair') && r.includes(v < 0 ? 'verliert' : 'gewinnt'))) m.push('Nachweis erwartung: Die richtige Antwort passt nicht zum Erwartungswert'); return m; }
        if (n.nennt) { if (!richtige(a).every((o) => o.text.includes(`${geldText(w)} €`))) m.push(`Nachweis erwartung: Die richtige Antwort nennt ${geldText(w)} € nicht`); return m; }
        m.push(...vergleiche(a, n, w, 'Nachweis erwartung'));
        return m;
      }
      default: return null;
    }
  },
};

// ---------- Regeln der Fragerunde ----------
const HEFT = ['Z2', 'O1', 'W1', 'P1'];
function regelMaengel(a) {
  const m = [], stufe = ['F', 'G', 'M', 'E'].indexOf(a.niveau);
  const alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.daten ? [...a.daten.kopf, ...a.daten.zeilen.flat()] : []), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat()].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Urne/.test(sicht)) m.push('das Gefäß heißt Beutel, Schale oder Kiste, nie Urne');
  if (/\d!|Fakultät|Binomial/.test(sicht)) m.push('keine Fakultät, kein Binomialkoeffizient');
  if (/Lotto|Casino|Kasino|Roulette|Sportwette|Spielautomat|Poker|Wettbüro/.test(sicht)) m.push('Geld nur in Schulkontexten: kein Lotto, kein Casino, keine Wetten');
  if (/Pfadmultiplikationsregel|Pfadadditionsregel/.test(sicht)) m.push('die Regeln heißen Produktregel und Summenregel');
  if (/P\(E\)|Ereignis E\b/.test(sicht)) m.push('Ereignisse heißen A und B, nie E');
  if (/Wachstumsrate|Drehscheibe|Zufallsrad/.test(sicht)) m.push('verbotenes Wort (Glossar)');
  if (stufe === 0 && /P\(/.test(sicht)) m.push('die Schreibweise P(…) gibt es erst ab G');
  if (stufe === 0 && /Produktregel|Summenregel|Pfadregel/.test(sicht)) m.push('die Wörter Produktregel und Summenregel gibt es erst ab G');
  if (stufe === 0 && /Erwartungswert|Einsatz/.test(sicht)) m.push('„Erwartungswert“ und „Einsatz“ gibt es erst ab G');
  if (stufe <= 1 && /Ā/.test(sicht)) m.push('die Schreibweise Ā gibt es erst ab M');
  if (stufe <= 1 && /gleichzeitig/.test(sicht)) m.push('„gleichzeitig ziehen“ gibt es erst ab M');
  if (stufe <= 1 && (/Kreisel/.test(sicht) || a.bild?.art === 'kreisel')) m.push('den Kreisel gibt es erst ab M');
  if (stufe <= 1 && (a.nachweis ?? []).some((n) => n.art === 'rad')) m.push('mit Winkeln am Glücksrad wird erst ab M gerechnet');
  if (a.daten && a.daten.kopf.includes('Gewinn') && stufe < 2) m.push('im Gewinnplan steht auf F und G „Auszahlung“; „Gewinn“ wie in der Prüfung ab M');
  const kurz = a.lernziel.split('-')[1];
  if (a.heftaufgabe && !(HEFT.includes(kurz) && stufe >= 2)) m.push(`Heftaufgaben gibt es bei ${kurz} nicht auf ${a.niveau}`);
  if (a.heftaufgabe && (!/^Im Heft:/.test(a.text) || !/Kontrollwert/.test(a.text) || a.format !== 'luecken')) m.push('eine Heftaufgabe beginnt mit „Im Heft:“ und hat einen Kontrollwert als Lücke');
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe sagt mit `taschenrechner`, ob er erlaubt ist');
  if (a.taschenrechner && stufe <= 1) m.push('den Taschenrechner gibt es nur auf M und E');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz);
  if (/Runde/.test(a.text) && stufe < 2) m.push('gerundet wird nur auf M und E');
  if (toleranz !== /Runde/.test(a.text)) m.push('die Toleranz von 0,1 und der Auftrag „Runde …“ gehören zusammen');
  if (toleranz && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (stufe <= 1) {
    if (a.einheit === '%' || (a.nachweis ?? []).some((n) => n.als === 'prozent' || n.als === 'dezimal')) m.push('auf F und G ist eine Wahrscheinlichkeit ein gekürzter Bruch');
    const lsg = [...(a.format === 'zahl' ? [String(a.loesung)] : []), ...Object.values(a.luecken ?? {}).map((l) => String(l.loesung))];
    if (lsg.some((t) => /,\d{3,}$/.test(t))) m.push('auf F und G haben die Lösungen höchstens zwei Stellen nach dem Komma');
  }
  // Geld steht auf Cent genau da.
  for (const t of [...(a.format === 'zahl' && a.einheit === '€' ? [String(a.loesung)] : [])]) if (/,\d$|,\d{3,}$/.test(t)) m.push(`Geld hat zwei Stellen nach dem Komma (${t})`);
  if (stufe === 0 && !a.bild && !a.daten && a.format !== 'tabelle' && !(a.optionen ?? []).some((o) => o.bild)) m.push('auf F braucht jede Aufgabe ein Bild oder eine Tabelle');
  if (stufe === 0 && a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  if (a.bild?.art === 'baum') m.push(...baumMaengel(a.bild, a));
  if (a.bild?.art === 'kreisel') for (const k of a.bild.kreisel) if (!(k.felder?.length >= 3)) m.push('Kreisel: mindestens drei Felder');
  if (a.bild?.art === 'ergebnistabelle' && (!a.bild.links?.length || !a.bild.oben?.length || !['+', '·', 'zahl'].includes(a.bild.zeichen))) m.push('Ergebnistabelle: links, oben und zeichen fehlen');
  return m;
}

export function pruefeZufall10Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen, { negativ: true }), ...regelMaengel(a), ...nachweisMaengel(a, fremd));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt/.test(z))) for (const g of zufall9Gleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of richtige(a)) for (const g of zufall9Gleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  return m;
}
export { zufall9Gleichungen as zufall10Gleichungen };
