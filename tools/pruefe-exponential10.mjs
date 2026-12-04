// Prüfungen für Klasse 10, Kapitel 4 „Exponentialrechnung“ (ADR 0089).
// Der Prüfer rechnet jede Aufgabe unabhängig vom Erzeuger nach, mit dem eigenen Rechner tools/exp10.mjs (Potenzen, Wurzeln, Logarithmen).
// Er liest die Nachweise der Erzeuger (Liste in tools/aufgaben/10-4-gemeinsam.mjs) und prüft:
// - jede Rechnung im Auftrag, in den Hilfen und in den Lücken (eingesetzt), jeden Wert, jede Schwelle („zum ersten Mal“), jeden an der
//   Wachstumskurve abgelesenen Wert, jedes Urteil und jede Einordnung „linear oder exponentiell“;
// - die Eingabe: Die Lösung wird so, wie sie dasteht, als richtig erkannt, kein typischer Fehler gilt als richtig, die Toleranz greift;
// - die Regeln der Fragerunde: Taschenrechner angegeben, „Runde …“ nur mit Taschenrechner und mit Toleranz, auf F immer Tabelle oder Bild
//   und kein Anforderungsbereich III, der Logarithmus und die n-te Wurzel erst ab M, die Wörter nicht unter ihrer Stufe, nie
//   „Wachstumsrate“, keine Funktionsschreibweise, Heftaufgaben nur bei Z2, J2, W2, L2 und P1 auf M und E und mit Kontrollwert.
// tools/pruefe-pool.mjs ruft pruefeExp10Aufgabe für jede Aufgabe mit einem Lernziel 10.4.… auf, nach der allgemeinen Formatprüfung.

import { rechne, runde, expGleichungen } from './exp10.mjs';
import { pruefeAntwort } from '../src/schueler/logik.js';

export const istExp10Lernziel = (id) => id.startsWith('10.4.');
export const exp10Gleichungen = expGleichungen;
export const exp10HatBild = (a) => a.format === 'tabelle';
const BILDER = ['wachstum', 'wertetabellen', 'saeulen'];
const nah = (x, y, eps = 1e-9) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= eps * Math.max(1, Math.abs(y));
const zahl = (x) => (typeof x === 'number' ? x : rechne(String(x)));
const komma = (x) => String(x).replace('.', ',').replace('-', '−');

// ---------- Lösungen ----------
const eingesetzt = (text, a) => String(text).replace(/\{\{(\w+)\}\}/g, (_, n) => (a.luecken?.[n] ? String(a.luecken[n].loesung) : '?'));
const OHNE = /[   ]?(?:€|%|Euro|Mio\. €|Mio\.|Jahren?|Tagen?|Monaten?|Stunden?|Minuten|Wochen|mg|kg|g|cm|mm|km|m|l|°C|Bq|h)\.?$/;
const ohneEinheit = (t) => { let s = String(t).trim(), v; do { v = s; s = s.replace(OHNE, '').trim(); } while (s !== v); return s; };
// Der Wert einer Antwort: der ganze Text als Rechnung, sonst die letzte Zahl im Text.
function antwortWert(t) {
  const w = rechne(ohneEinheit(t));
  if (Number.isFinite(w)) return w;
  const z = String(t).replace(/(?<=\d)[   ](?=\d{3}(?!\d))/g, '').match(/\d+(?:,\d+)?/g);
  return z ? rechne(z.at(-1)) : NaN;
}
const namenIn = (a) => (a.format === 'luecken' ? [...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]) : a.format === 'tabelle' ? a.tabelle.zeilen.flat().filter((c) => typeof c === 'object' && c).map((c) => c.luecke) : []);
// Die Lösungen, auf die sich ein Nachweis bezieht: [{ was, wert, toleranz }].
function ziele(a, n) {
  if (n.luecke) { const l = a.luecken?.[n.luecke]; return l ? [{ was: `Lücke ${n.luecke}`, wert: zahl(l.loesung), toleranz: l.toleranz ?? 0 }] : [{ was: `Lücke ${n.luecke}`, wert: NaN }]; }
  if (a.format === 'zahl' || a.format === 'dezimal') return [{ was: 'Lösung', wert: zahl(a.loesung), toleranz: a.toleranz ?? 0 }];
  if (a.format === 'auswahl') return a.optionen.filter((o) => o.richtig).map((o) => ({ was: `Antwort „${o.text}“`, wert: antwortWert(o.text), toleranz: 0 }));
  return [];
}

// ---------- Rechnen ----------
// Eine Kette „a = b ≈ c“: jedes Glied mit seinem Nachbarn. true, false oder null (nicht lesbar).
export function ketteStimmt(text) {
  const teile = String(text).trim().replace(/\.$/, '').split(/ ([=≈]) /);
  if (teile.length < 3) return null;
  let ok = true;
  for (let i = 0; i + 2 < teile.length; i += 2) {
    const l = rechne(ohneEinheit(teile[i])), rText = ohneEinheit(teile[i + 2]), r = rechne(rText);
    if (!Number.isFinite(l) || !Number.isFinite(r)) return null;
    if (teile[i + 1] === '=') ok &&= nah(l, r);
    else { const st = (rText.match(/,(\d+)$/)?.[1] ?? '').length; ok &&= Math.abs(l - r) <= 0.5 * 10 ** -st + 1e-9; }
  }
  return ok;
}
// Kleinste ganze Zahl n ≥ 1, für die b0 · qⁿ das Ziel erreicht.
export function schwelleVon(b0, q, ziel, strikt = false) {
  for (let n = 1; n <= 1000; n++) { const w = b0 * q ** n; if (q > 1 ? (strikt ? w > ziel * (1 + 1e-12) : w >= ziel * (1 - 1e-12)) : (strikt ? w < ziel * (1 - 1e-12) : w <= ziel * (1 + 1e-12))) return n; }
  return null;
}
const kurvenWert = (k, x) => (k.q != null ? k.b0 * k.q ** x : k.b0 + k.d * x);
// Art einer Folge: 'linear' (gleiche Differenz), 'exponentiell' (gleicher Quotient), sonst 'keins'.
export function folgenArt(w) {
  if (!Array.isArray(w) || w.length < 3 || w.some((x) => !Number.isFinite(x))) return null;
  const d = w.slice(1).map((x, i) => x - w[i]), q = w.slice(1).map((x, i) => x / w[i]);
  const lin = d.every((x) => nah(x, d[0], 1e-6)) && Math.abs(d[0]) > 1e-9, exp = w.every((x) => x > 0) && q.every((x) => nah(x, q[0], 1e-6)) && !nah(q[0], 1);
  return lin ? 'linear' : exp ? 'exponentiell' : 'keins';
}
const artVon = (t) => (/weder|nichts von beidem|keins von beiden/i.test(t) ? 'keins' : /linear|gleichen? Betrag|gleich viel dazu|gleiche Zahl dazu/i.test(t) ? 'linear' : /exponentiell|gleichen Faktor|gleichen Zahl mal|mal die gleiche Zahl/i.test(t) ? 'exponentiell' : null);

// ---------- Nachweise ----------
function nachweisMaengel(a) {
  const m = [], opts = a.optionen ?? [], gedeckt = new Set();
  let zahlGedeckt = false;
  for (const n of a.nachweis ?? []) {
    switch (n.art) {
      case 'rechnung':
        if (!(n.zeilen ?? []).length) m.push('Nachweis rechnung ohne Zeile');
        for (const z of n.zeilen ?? []) {
          for (const x of z.matchAll(/\{\{(\w+)\}\}/g)) gedeckt.add(x[1]);
          const t = eingesetzt(z, a), ok = ketteStimmt(t);
          if (ok === null) m.push(`Nachweis rechnung: nicht lesbar: ${t}`); else if (!ok) m.push(`Nachweis rechnung stimmt nicht: ${t}`);
          if (['zahl', 'dezimal'].includes(a.format) && nah(rechne(ohneEinheit(t.split(/ [=≈] /).pop())), zahl(a.loesung))) zahlGedeckt = true;
        }
        break;
      case 'wert': {
        const w = rechne(n.term), soll = n.stellen != null ? runde(w, n.stellen) : w;
        if (!Number.isFinite(w)) { m.push(`Nachweis wert: ${n.term} lässt sich nicht rechnen`); break; }
        if (n.luecke) gedeckt.add(n.luecke); else zahlGedeckt = true;
        const z = ziele(a, n);
        if (!z.length) m.push('Nachweis wert ohne Lösung');
        for (const x of z) if (!nah(x.wert, soll, n.stellen != null ? 1e-9 : 1e-7)) m.push(`Nachweis wert: ${n.term} ist ${komma(runde(soll, 6))}, die ${x.was} ist ${komma(x.wert)}`);
        if (a.format === 'auswahl' && !n.luecke) for (const o of opts.filter((x) => !x.richtig)) if (nah(rechne(ohneEinheit(o.text)), soll)) m.push(`Nachweis wert: Die falsche Antwort ${o.text} hat den richtigen Wert`);
        break;
      }
      case 'schwelle': {
        const soll = schwelleVon(n.b0, n.q, n.ziel, n.strikt);
        if (soll == null || !(n.b0 > 0) || !(n.q > 0) || n.q === 1) { m.push('Nachweis schwelle: Der Wert wird nie erreicht'); break; }
        if (n.luecke) gedeckt.add(n.luecke); else zahlGedeckt = true;
        const z = ziele(a, n);
        if (!z.length) m.push('Nachweis schwelle ohne Lösung');
        for (const x of z) if (x.wert !== soll) m.push(`Nachweis schwelle: ${n.b0} · ${komma(n.q)}ⁿ erreicht ${n.ziel} zum ersten Mal bei n = ${soll}, die ${x.was} ist ${komma(x.wert)}`);
        // Die Lösung darf nicht auf der Kippe stehen: Der Wert davor liegt deutlich daneben.
        const davor = n.b0 * n.q ** (soll - 1), da = n.b0 * n.q ** soll;
        if (!n.strikt && Math.abs(da - n.ziel) > 1e-9 * n.ziel && (Math.abs(davor - n.ziel) < 1e-4 * n.ziel || Math.abs(da - n.ziel) < 1e-4 * n.ziel)) m.push('Nachweis schwelle: Die Zahlen liegen zu knapp an der Grenze');
        break;
      }
      case 'ablesen': {
        const b = a.bild;
        if (b?.art !== 'wachstum') { m.push('Nachweis ablesen ohne Wachstumskurve'); break; }
        const k = b.kurven[n.kurve ?? 0];
        if (!k) { m.push('Nachweis ablesen: Die Kurve fehlt'); break; }
        const soll = n.x != null ? kurvenWert(k, n.x) : (k.q != null ? Math.log(n.y / k.b0) / Math.log(k.q) : (n.y - k.b0) / k.d);
        if (n.luecke) gedeckt.add(n.luecke); else zahlGedeckt = true;
        const z = ziele(a, n);
        if (!z.length) m.push('Nachweis ablesen ohne Lösung');
        for (const x of z) if (!nah(x.wert, soll, 1e-6)) m.push(`Nachweis ablesen: Die Kurve zeigt ${komma(runde(soll, 4))}, die ${x.was} ist ${komma(x.wert)}`);
        // Ablesbar ist ein Punkt nur auf einem Kreuz des Rasters.
        const px = n.x ?? soll, py = n.y ?? soll, fx = b.x.schritt ?? 1, fy = b.y.fein ?? b.y.schritt, aufLinie = (v, f) => Math.abs(v / f - Math.round(v / f)) < 1e-6;
        if (!aufLinie(px, fx) || !aufLinie(py, fy)) m.push(`Nachweis ablesen: Der Punkt (${komma(runde(px, 3))} | ${komma(runde(py, 3))}) liegt nicht auf dem Raster`);
        if (px > b.x.max + 1e-9 || py > b.y.max + 1e-9) m.push('Nachweis ablesen: Der Punkt liegt außerhalb des Bildes');
        break;
      }
      case 'urteil': {
        const w = rechne(n.term), soll = runde(w, n.stellen ?? 2), stimmt = nah(soll, zahl(n.behauptet));
        if (!Number.isFinite(w)) { m.push(`Nachweis urteil: ${n.term} lässt sich nicht rechnen`); break; }
        if (a.format !== 'auswahl') { m.push('Nachweis urteil nur beim Ankreuzen'); break; }
        for (const o of opts) {
          if (/^Stimmt\.$/.test(o.text)) { if (o.richtig !== stimmt) m.push('Nachweis urteil: „Stimmt.“ ist falsch eingestuft'); continue; }
          const x = o.text.match(/Richtig (?:ist|sind) (.+)\.$/)?.[1];
          if (x == null) { m.push(`Nachweis urteil: „${o.text}“ nennt keinen Wert`); continue; }
          const v = rechne(ohneEinheit(x.replace(/^[A-Za-zₙ₀-₉]+ = /, '')));
          if (!Number.isFinite(v)) { m.push(`Nachweis urteil: „${o.text}“ nicht lesbar`); continue; }
          if ((nah(v, soll) && !stimmt) !== o.richtig) m.push(`Nachweis urteil: „${o.text}“ ist falsch eingestuft (richtig ist ${komma(soll)})`);
        }
        break;
      }
      case 'art': {
        const ist = folgenArt(n.werte);
        if (ist !== n.was) { m.push(`Nachweis art: Die Werte ${(n.werte ?? []).join('; ')} sind ${ist}, nicht ${n.was}`); break; }
        if (a.format === 'auswahl' && !n.nurWerte) for (const o of opts) { const x = artVon(o.text); if (o.richtig && x !== n.was) m.push(`Nachweis art: Die richtige Antwort „${o.text}“ nennt nicht „${n.was}“`); if (!o.richtig && x === n.was) m.push(`Nachweis art: Die falsche Antwort „${o.text}“ nennt die richtige Art`); }
        break;
      }
      case 'aussagen':
        if (a.format !== 'auswahl') { m.push('Nachweis aussagen nur beim Ankreuzen'); break; }
        for (const o of opts) for (const g of expGleichungen(o.text)) if (o.richtig && !g.ok) m.push(`Nachweis aussagen: Die richtige Aussage rechnet falsch: ${g.ganz}`);
        break;
      case 'paare':
        if (a.format !== 'zuordnen') { m.push('Nachweis paare nur beim Zuordnen'); break; }
        for (const p of a.paare ?? []) { const l = rechne(ohneEinheit(p.links)), r = rechne(ohneEinheit(p.rechts)); if (Number.isFinite(l) && Number.isFinite(r) && !nah(l, r)) m.push(`Nachweis paare: ${p.links} ist nicht ${p.rechts}`); }
        for (const p of a.paare ?? []) for (const q of a.paare ?? []) if (p !== q && nah(rechne(ohneEinheit(p.links)), rechne(ohneEinheit(q.rechts)))) m.push(`Nachweis paare: ${p.links} passt auch zu ${q.rechts}`);
        break;
      case 'frei': if (!n.grund) m.push('Nachweis frei ohne Grund'); for (const k of Object.keys(a.luecken ?? {})) if (n.luecken?.includes(k)) gedeckt.add(k); zahlGedeckt ||= Boolean(n.loesung); break;
      default: m.push(`Nachweis der Art ${n.art} gibt es in diesem Kapitel nicht`);
    }
  }
  for (const name of Object.keys(a.luecken ?? {})) if (!gedeckt.has(name)) m.push(`Lücke ${name} ist durch keinen Nachweis gedeckt`);
  if (['zahl', 'dezimal'].includes(a.format) && !zahlGedeckt) m.push('Zahl: Die Lösung ist durch keinen Nachweis gedeckt');
  if (a.format === 'auswahl' && !(a.nachweis ?? []).some((n) => ['wert', 'schwelle', 'ablesen', 'urteil', 'art', 'frei', 'rechnung'].includes(n.art))) m.push('Ankreuzen: Neben „aussagen“ fehlt ein Nachweis mit Rechnung oder Grund');
  return m;
}

// ---------- Format ----------
const loesungOk = (x) => (typeof x === 'number' && Number.isFinite(x)) || (typeof x === 'string' && /^−?\d+(,\d+)?$/.test(x));
function fehlerMaengel(l, fv, was) {
  const m = [];
  if (!loesungOk(l?.loesung)) m.push(`${was}: Die Lösung ist keine Zahl`);
  if (typeof l?.loesung === 'string' && /,\d*0$/.test(l.loesung)) m.push(`${was}: Die Lösung ${l.loesung} endet auf eine Null nach dem Komma`);
  if (l?.toleranz && ![0.01, 0.1, 1].includes(l.toleranz)) m.push(`${was}: Die Toleranz ist 0,01, 0,1 oder 1`);
  const w = (l?.typischeFehler ?? []).map((f) => zahl(f.wert));
  if (new Set(w).size !== w.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l?.typischeFehler ?? []) {
    if (!loesungOk(f.wert) || zahl(f.wert) < 0) m.push(`${was}: typischer Fehler ${f.wert} ist keine Zahl oder negativ`);
    if (Math.abs(zahl(f.wert) - zahl(l.loesung)) <= (l.toleranz ?? 0) + 1e-9) m.push(`${was}: typischer Fehler ${f.wert} ist gleich der Lösung oder liegt in ihrer Toleranz`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [], daneben = (x, t, d) => komma(runde(zahl(x) + d * t, 2));
  if (a.format === 'zahl' || a.format === 'dezimal') {
    m.push(...fehlerMaengel(a, fv, 'Zahl'));
    if (!pruefeAntwort(a, String(a.loesung)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
    for (const f of a.typischeFehler ?? []) { const e = pruefeAntwort(a, String(f.wert)); if (e.richtig) m.push(`Format: Der typische Fehler ${f.wert} gilt als richtig`); else if (e.fehlvorstellung !== f.fehlvorstellung) m.push(`Format: Der typische Fehler ${f.wert} wird nicht erkannt`); }
    if (a.toleranz && (!pruefeAntwort(a, daneben(a.loesung, a.toleranz, 1)).richtig || !pruefeAntwort(a, daneben(a.loesung, a.toleranz, -1)).richtig || pruefeAntwort(a, daneben(a.loesung, a.toleranz, 2.5)).richtig)) m.push('Zahl: Die Toleranz greift nicht richtig');
  }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = namenIn(a);
    if (!namen.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length) m.push('Format: Lücke doppelt');
    for (const n of namen) if (!a.luecken?.[n]) m.push(`Lücke ${n} ohne Lösung`); else m.push(...fehlerMaengel(a.luecken[n], fv, `Lücke ${n}`));
    for (const n of Object.keys(a.luecken ?? {})) if (!namen.includes(n)) m.push(`Lösung ${n} ohne Lücke`);
    const tipp = (n, wert) => Object.fromEntries(namen.map((k) => [k, k === n ? String(wert) : String(a.luecken[k].loesung)]));
    if (namen.every((n) => a.luecken?.[n])) {
      if (!pruefeAntwort(a, tipp(null)).richtig) m.push('Format: Die getippte Lösung wird nicht als richtig erkannt');
      for (const n of namen) { const l = a.luecken[n];
        for (const f of l.typischeFehler ?? []) if (pruefeAntwort(a, tipp(n, f.wert)).richtig) m.push(`Lücke ${n}: Der typische Fehler ${f.wert} gilt als richtig`);
        if (l.toleranz && (!pruefeAntwort(a, tipp(n, daneben(l.loesung, l.toleranz, 1))).richtig || !pruefeAntwort(a, tipp(n, daneben(l.loesung, l.toleranz, -1))).richtig || pruefeAntwort(a, tipp(n, daneben(l.loesung, l.toleranz, 2.5))).richtig)) m.push(`Lücke ${n}: Die Toleranz greift nicht richtig`); }
    }
    if (a.format === 'tabelle' && (!a.tabelle.kopf?.length || a.tabelle.zeilen.some((z) => z.length !== a.tabelle.kopf.length))) m.push('Format tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
  }
  if (a.format === 'auswahl') {
    for (const o of a.optionen) if (o.fehlvorstellung && !(o.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${o.fehlvorstellung}`);
    if (!a.optionen.some((o) => o.richtig)) m.push('Format auswahl: keine richtige Antwort');
    if (!a.mehrfach && a.optionen.filter((o) => o.richtig).length !== 1) m.push('Format auswahl: genau eine richtige Antwort, sonst „mehrfach“');
  }
  if (!['zahl', 'dezimal', 'luecken', 'tabelle', 'auswahl', 'zuordnen'].includes(a.format)) m.push(`Format ${a.format} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Bilder ----------
export function bildMaengel(b) {
  const m = [];
  if (!BILDER.includes(b.art)) return [`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`];
  if (b.art === 'wachstum') {
    if (!(b.x?.max > 0) || !(b.y?.max > 0) || !(b.y?.schritt > 0) || !b.x?.name || !b.y?.name) m.push('Achsen brauchen Namen, Maximum und Schritt');
    const xs = b.x.schritt ?? 1, fein = b.y.fein ?? b.y.schritt, teil = (v, f) => Math.abs(v / f - Math.round(v / f)) < 1e-6;
    if (!teil(b.x.max, xs) || !teil(b.y.max, b.y.schritt) || !teil(b.y.schritt, fein)) m.push('Maximum und Schritte passen nicht zum Raster');
    if (b.x.max / xs > 12 || b.x.max / xs < 3) m.push('die x-Achse hat 3 bis 12 Schritte');
    if (b.y.max / b.y.schritt > 10 || b.y.max / b.y.schritt < 3) m.push('die y-Achse hat 3 bis 10 beschriftete Schritte');
    if (b.y.max / fein > 25) m.push('das Raster hat höchstens 25 waagrechte Linien');
    if (!(b.kurven ?? []).length || b.kurven.length > 3) m.push('ein bis drei Kurven');
    for (const k of b.kurven ?? []) {
      if (!(k.b0 > 0) || k.b0 > b.y.max) m.push('der Anfangswert liegt im Bild');
      if (k.q != null ? !(k.q > 0) || k.q === 1 : !Number.isFinite(k.d) || k.d === 0) m.push('eine Kurve braucht q (nicht 1) oder d (nicht 0)');
      // Die Kurve soll das Bild nutzen: Sie erreicht mindestens 40 % der Höhe, eine fallende beginnt dort.
      const hoch = Math.max(k.b0, Math.min(b.y.max, kurvenWert(k, b.x.max)));
      if (hoch < 0.4 * b.y.max) m.push('die Kurve bleibt im unteren Teil des Bildes');
    }
    if ((b.kurven ?? []).length > 1 && b.kurven.some((k) => !k.n)) m.push('mehrere Kurven brauchen Namen');
    for (const p of b.punkte ?? []) { const k = b.kurven?.[p.kurve ?? 0], y = k ? kurvenWert(k, p.x) : NaN; if (!(y >= 0 && y <= b.y.max * 1.0001) || p.x < 0 || p.x > b.x.max) m.push(`der Punkt bei ${p.x} liegt nicht im Bild`); }
    for (const l of b.linien ?? []) if (!(l.y > 0 && l.y <= b.y.max)) m.push('die Hilfslinie liegt nicht im Bild');
  }
  if (b.art === 'wertetabellen') {
    if (!(b.tabellen ?? []).length || b.tabellen.length > 3) m.push('eine bis drei Tabellen');
    for (const t of b.tabellen ?? []) { if (t.zeilen?.length !== 2 || t.zeilen[0].length !== t.zeilen[1].length) m.push('eine Wertetabelle hat zwei gleich lange Zeilen'); if ((t.zeilen?.[0]?.length ?? 0) > 8) m.push('eine Wertetabelle hat höchstens 8 Spalten'); }
    if ((b.tabellen ?? []).length > 1 && b.tabellen.some((t) => !t.n)) m.push('mehrere Tabellen brauchen Namen');
  }
  if (b.art === 'saeulen') {
    if (!(b.saeulen ?? []).length || b.saeulen.length > 8) m.push('ein Säulendiagramm hat 1 bis 8 Säulen');
    if (!(b.max > 0) || !(b.schritt > 0) || b.max / b.schritt > 12) m.push('die Achse hat höchstens 12 Schritte');
    for (const x of b.saeulen ?? []) if (!(x.wert >= 0 && x.wert <= b.max)) m.push(`die Säule ${x.name} passt nicht ins Diagramm`);
  }
  return m;
}

// ---------- Regeln der Fragerunde ----------
const HEFT = ['Z2', 'J2', 'W2', 'L2', 'P1'];
const AB = [
  ['G', /Abnahmefaktor|Anfangsbestand|linear(?:e[srn]?)? |Exponentialgleichung|Anfangskapital|Endkapital|Monatszinsen|Tageszinsen|Bankjahr|\bKapital|Prognose/],
  ['M', /Logarithmus|\blog[₀-₉(]|[⁰¹²³⁴⁵⁶⁷⁸⁹]√|n-te Wurzel|Zinsformel|Inflation|Überziehungszinsen/],
];
const STUFE = { F: 0, G: 1, M: 2, E: 3 };
function regelMaengel(a) {
  const m = [], alle = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.tabelle ? [...a.tabelle.kopf, ...a.tabelle.zeilen.flat().filter((c) => typeof c === 'string')] : []), ...Object.values(a.hilfen ?? {}).flat(),
    ...(a.bild?.art === 'wertetabellen' ? a.bild.tabellen.flatMap((t) => [t.n ?? '', ...t.zeilen.flat()]) : []), ...(a.bild?.art === 'wachstum' ? [a.bild.x.name, a.bild.y.name] : [])].join('\n');
  const sicht = alle.replace(/\{\{\w+\}\}/g, '▢');
  if (/(?<![−\d,⁄a-zäöüA-ZÄÖÜ(|])-\d/.test(sicht)) m.push('das Minus ist „−“ (U+2212), nicht der Bindestrich');
  if (/Wachstumsrate|Zerfallsrate|Abnahmerate|Zuwachsrate/.test(sicht)) m.push('„Wachstumsrate“ gibt es nicht: Es heißt „Zunahme um p %“ oder „Abnahme um p %“');
  if (/Halbwertszeit/.test(sicht)) m.push('das Wort ist „Halbwertzeit“');
  if (/Hochzahl|Grundzahl/.test(sicht)) m.push('ab Klasse 10 heißt es Basis und Exponent');
  if (/\b[fBNK]\((?:x|t|n)\)|\by = /.test(sicht)) m.push('keine Funktionsschreibweise: Es heißt Bₙ = B₀ · qⁿ');
  for (const [ab, muster] of AB) if (STUFE[a.niveau] < STUFE[ab]) { const x = sicht.match(muster); if (x) m.push(`„${x[0].trim()}“ steht erst ab ${ab}`); }
  if (typeof a.taschenrechner !== 'boolean') m.push('jede Aufgabe sagt, ob der Taschenrechner erlaubt ist');
  const toleranz = Boolean(a.toleranz) || Object.values(a.luecken ?? {}).some((l) => l.toleranz), rundet = /\bRunde\b/.test(a.text);
  if (rundet && !a.taschenrechner) m.push('gerundet wird nur mit Taschenrechner');
  if (toleranz && !rundet) m.push('eine Toleranz gibt es nur mit dem Auftrag „Runde …“');
  if (rundet && ['zahl', 'dezimal', 'luecken', 'tabelle'].includes(a.format) && !toleranz) m.push('zum Auftrag „Runde …“ gehört eine Toleranz');
  // Ohne Taschenrechner keine hohe Potenz einer Kommazahl und kein Logarithmus mit krummem Wert.
  if (!a.taschenrechner) for (const n of a.nachweis ?? []) for (const t of [n.term, ...(n.zeilen ?? [])].filter(Boolean)) {
    if (/\d,\d+\)?(?:[⁴⁵⁶⁷⁸⁹]|[¹²³⁴⁵⁶⁷⁸⁹][⁰¹²³⁴⁵⁶⁷⁸⁹])|[⁰¹²³⁴⁵⁶⁷⁸⁹]√|log\(\d+(?:,\d+)?\) : log/.test(t)) m.push(`ohne Taschenrechner zu schwer: ${t}`);
  }
  const kurz = a.lernziel.split('-')[1];
  if (a.heftaufgabe && !(HEFT.includes(kurz) && ['M', 'E'].includes(a.niveau))) m.push(`Heftaufgaben gibt es bei ${kurz} nicht auf ${a.niveau}`);
  if (a.heftaufgabe && (!/Kontrollwert/.test(a.text) || a.format !== 'luecken' || !/^Im Heft:/.test(a.text))) m.push('eine Heftaufgabe beginnt mit „Im Heft:“ und hat einen Kontrollwert als Lücke');
  if (!a.heftaufgabe && /^Im Heft:/.test(a.text)) m.push('„Im Heft:“ steht nur bei Heftaufgaben');
  if (a.niveau === 'F') {
    if (!a.bild && a.format !== 'tabelle' && !(a.optionen ?? []).some((o) => o.bild)) m.push('auf F braucht jede Aufgabe eine Tabelle oder ein Bild');
    if (a.afb === 3) m.push('auf F gibt es keinen Anforderungsbereich III');
  }
  if (a.bild) m.push(...bildMaengel(a.bild).map((x) => `Bild: ${x}`));
  for (const o of a.optionen ?? []) if (o.bild) m.push(...bildMaengel(o.bild).map((x) => `Bild ${o.text}: ${x}`));
  return m;
}

const FREMD = /rechnet|behauptet|sagt|meint|schreibt|erhält|tippt|notiert|Prüfe|Beurteile|überschlägt/;
export function pruefeExp10Aufgabe(a, fehlvorstellungen) {
  const m = [];
  m.push(...formatMaengel(a, fehlvorstellungen), ...regelMaengel(a), ...nachweisMaengel(a));
  if (!(a.nachweis ?? []).length) m.push('Nachweis fehlt');
  // Rechnungen im Auftrag stimmen, außer sie werden jemandem zugeschrieben (Fehlersuche).
  const text = eingesetzt(a.text, a);
  for (const zeile of text.split('\n').filter((z) => !FREMD.test(z))) for (const g of expGleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  for (const o of (a.optionen ?? []).filter((x) => x.richtig)) for (const g of expGleichungen(o.text)) if (!g.ok) m.push(`Gleichung in der richtigen Antwort stimmt nicht: ${g.ganz}`);
  for (const h of Object.values(a.hilfen ?? {}).flat()) for (const g of expGleichungen(h)) if (!g.ok) m.push(`Gleichung in der Hilfe stimmt nicht: ${g.ganz}`);
  return m;
}
