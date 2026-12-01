// Prüfungen für Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062).
// Der Prüfer rechnet unabhängig vom Dashboard (src/schueler/gleichung.js): Er setzt Zahlen in beide Seiten einer Gleichung ein und
// rechnet mit Brüchen aus großen ganzen Zahlen (tWert aus tools/pruefe-terme.mjs). Eine Gleichung hat genau eine Lösung, wenn der
// Unterschied der beiden Seiten eine Gerade mit Steigung ungleich 0 ist; ihre Lösung ist die Nullstelle.
// tools/pruefe-pool.mjs ruft pruefeGleichungAufgabe für jede Aufgabe mit einem Lernziel 7.4.… auf.

import { tWert, tGleich, tGleichungen, alsText } from './pruefe-terme.mjs';

// ---------- Rechnen ----------
const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a || 1n; };
const R = (z, n = 1n) => { if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const minus = (a, b) => R(a.z * b.n - b.z * a.n, a.n * b.n);
const gleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
// Zahl als Text: „5“, „−2,5“, „7⁄2“, „3 1⁄2“ (gemischt mit schmalem Leerzeichen).
export function zahl(text) {
  const t = String(text ?? '').trim().replace(/[  ]/g, ' ').replace(/^-/, '−');
  let m = t.match(/^(−?)(\d+)(?:,(\d+))?$/);
  if (m) return R(BigInt((m[1] ? '-' : '') + m[2] + (m[3] ?? '')), 10n ** BigInt((m[3] ?? '').length));
  m = t.match(/^(−?)(?:(\d+) )?(\d+)⁄(\d+)$/);
  if (m && BigInt(m[4]) !== 0n) return R((m[1] ? -1n : 1n) * (BigInt(m[2] ?? 0) * BigInt(m[4]) + BigInt(m[3])), BigInt(m[4]));
  return null;
}
export const seiten = (text) => { const s = String(text ?? '').split(' = '); return s.length === 2 ? s : null; };
const wert = (term, x, v = 'x') => tWert(term, { [v]: x });
// Unterschied der Seiten an der Stelle x.
const d = (gl, x, v) => { const [l, r] = seiten(gl); const a = wert(l, x, v), b = wert(r, x, v); return a && b ? minus(a, b) : null; };
// Lösungsmenge: { art: 'eine', wert } | { art: 'keine' } | { art: 'alle' } | null (nicht lesbar oder nicht linear).
export function menge(gl, v = 'x') {
  if (!seiten(gl)) return null;
  const d0 = d(gl, R(0n), v), d1 = d(gl, R(1n), v), d2 = d(gl, R(2n), v), d7 = d(gl, R(7n, 3n), v);
  if (!d0 || !d1 || !d2 || !d7) return null;
  const k = minus(d1, d0);
  // Linear: d(2) = d(0) + 2k und d(7⁄3) = d(0) + 7⁄3 k.
  if (!gleich(d2, R(d0.z * k.n + 2n * k.z * d0.n, d0.n * k.n)) || !gleich(d7, R(3n * d0.z * k.n + 7n * k.z * d0.n, 3n * d0.n * k.n))) return null;
  if (k.z === 0n) return { art: d0.z === 0n ? 'alle' : 'keine' };
  return { art: 'eine', wert: R(-d0.z * k.n, d0.n * k.z) };
}
const loest = (gl, x, v = 'x') => { const r = d(gl, x, v); return Boolean(r) && r.z === 0n; };
const variablenIn = (text) => [...new Set(String(text).replace(/[^a-z]/g, '').split(''))].sort();

// ---------- Waage ----------
const stueckTerm = (st) => (st?.weg != null ? stueckTerm(st.weg) : st?.paket ? `${st.paket} · (${st.inhalt.map(stueckTerm).join(' + ')})` : typeof st === 'string' ? st : String(st));
const seiteTerm = (liste, ohneWeg = false) => liste.filter((st) => !(ohneWeg && st?.weg != null)).map(stueckTerm).join(' + ') || '0';
const zahlenAuf = (liste) => liste.flatMap((st) => (st?.weg != null ? zahlenAuf([st.weg]) : st?.paket ? zahlenAuf(st.inhalt) : typeof st === 'number' ? [st] : []));
const anzahl = (liste) => liste.reduce((n, st) => n + (st?.paket ? st.paket * anzahl(st.inhalt) : 1), 0);
export function waageMaengel(b, a) {
  const m = [];
  // Streckenbild, Rechteckbild und Variablenfigur kommen aus Kapitel 3 und werden dort geprüft (tools/pruefe-terme.mjs).
  if (['streckenbild', 'rechteckbild', 'variablenfigur'].includes(b.art)) return [];
  if (b.art !== 'gleichungswaage') return [`unbekanntes Bild ${b.art}`];
  if (!Array.isArray(b.links) || !Array.isArray(b.rechts) || !b.links.length || !b.rechts.length) return ['Waage: links und rechts je mindestens ein Stück'];
  if (anzahl(b.links) > 10 || anzahl(b.rechts) > 10) m.push('Waage: höchstens 10 Stücke je Seite');
  for (const z of [...zahlenAuf(b.links), ...zahlenAuf(b.rechts)]) if (!Number.isInteger(z) || z < 1 || z > 50) m.push(`Waage: Gewicht ${z} ist keine natürliche Zahl bis 50`);
  // Die Waage zeigt die Gleichung der Aufgabe (oder die im Nachweis genannte).
  const gl = (a.nachweis ?? []).find((n) => n?.art === 'waage')?.gleichung ?? a.gleichung ?? (a.nachweis ?? []).find((n) => n?.gleichung && !n.gleichung.includes('{{'))?.gleichung;
  if (!gl) { m.push('Waage ohne Gleichung'); return m; }
  const [l, r] = seiten(gl) ?? [];
  if (tGleich(seiteTerm(b.links), l) !== true || tGleich(seiteTerm(b.rechts), r) !== true) m.push(`Waage zeigt nicht ${gl}`);
  // Weggenommen wird auf beiden Seiten dasselbe.
  const weg = (liste) => liste.filter((st) => st?.weg != null).map((st) => stueckTerm(st.weg)).join(' + ') || '0';
  if (tGleich(weg(b.links), weg(b.rechts)) !== true) m.push('Waage: links und rechts ist nicht dasselbe weggenommen');
  const mg = menge(gl);
  if (mg?.art !== 'eine' || mg.wert.z < 0n) m.push('Waage: x ist keine positive Zahl');
  return m;
}
export const gleichungHatBild = (a) => Boolean(a.bild) || a.tabelle?.art === 'werte' || Boolean(a.daten);

// ---------- Sprache ----------
// Grilling mit Nils (2026-11-30): F mit Malpunkt (3 · x), Zahlen bis 20 im Auftrag, immer mit Bild; F und G ohne negative Zahlen und ohne
// Dezimalzahlen, ganze Lösungen; Brüche und Dezimalzahlen als Lösung ab M. „Lösungsmenge“ und „L = {…}“ kommen nicht vor.
export function gleichungSprachMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  const texte = [a.text, a.gleichung, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.teile ?? []).flatMap((t) => [t.text, ...(t.optionen ?? []).map((o) => o.text)]),
    ...(a.fuer?.optionen ?? []).map((o) => o.text), ...(a.antwort?.optionen ?? []).map((o) => o.text), ...(a.schritte ?? []), ...Object.values(a.hilfen ?? {})].filter(Boolean);
  const alle = texte.join('\n');
  if (/Lösungsmenge|L = \{/.test(alle)) m.push('„Lösungsmenge“ und „L = {…}“ kommen nicht vor');
  if (stufe === 0 && /\d[a-z](?![a-zäöüß])/.test(alle.replace(/\d (?:cm|mm|dm|m|km|g|kg|l|ct)\b/g, ''))) m.push('auf F steht der Malpunkt zwischen Zahl und Variable (3 · x)');
  if (stufe <= 1 && /\(−|[=+·:] −\d|^−\d|\| −\d/m.test(alle)) m.push('auf F und G gibt es keine negativen Zahlen');
  if (stufe <= 1 && /\d,\d/.test(alle.replace(/\d+,\d{2} €/g, ''))) m.push('Dezimalzahlen gibt es erst ab M');
  if (stufe <= 1 && /⁄/.test(alle)) m.push('Brüche gibt es erst ab M');
  if (stufe <= 1 && a.loesung != null && !/^\d+$/.test(String(a.loesung))) m.push(`auf F und G ist die Lösung eine natürliche Zahl (${a.loesung})`);
  if (stufe === 0) for (const z of [...String(a.text).replace(/\{\{\w+\}\}/g, '').matchAll(/\d+/g)].map((x) => Number(x[0]))) if (z > 20) { m.push(`auf F stehen im Auftrag nur Zahlen bis 20 (${z})`); break; }
  if (/\d\s?\*|\//.test(alle)) m.push('Rechenzeichen: · und : statt * und /');
  return m;
}

// ---------- Format ----------
const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
function wahlMaengel(teil, name, a, fv) {
  const m = [], o = teil?.optionen ?? [];
  if (o.length < 2 || o.length > MAX_OPTIONEN[a.niveau]) m.push(`${name}: ${o.length} Antworten`);
  if (o.filter((x) => x.richtig).length !== 1) m.push(`${name}: genau eine Antwort ist richtig`);
  if (new Set(o.map((x) => x.text)).size !== o.length) m.push(`${name}: Antwort doppelt`);
  for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`${name}: Fehlvorstellung ${x.fehlvorstellung} an richtiger Antwort oder unbekannt`);
  return m;
}
function fehlerMaengel(liste, istFalsch, fv) {
  const m = [], werte = (liste ?? []).map((f) => String(f.wert));
  if (new Set(werte).size !== werte.length) m.push('typischer Fehler doppelt');
  for (const f of liste ?? []) {
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
    const z = zahl(f.wert);
    if (!z) m.push(`typischer Fehler ${f.wert} ist keine Zahl`); else if (!istFalsch(z)) m.push(`typischer Fehler ${f.wert} ist eine Lösung`);
  }
  return m;
}
const lueckenNamen = (a) => [...String(a.text).matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]);
function formatMaengel(a, fv) {
  const m = [];
  switch (a.format) {
    case 'gleichung': {
      const v = a.variable ?? 'x', mg = menge(a.gleichung, v), x = zahl(a.loesung);
      if (!mg) return ['Format: Gleichung lässt sich nicht lesen oder ist nicht linear'];
      if (mg.art !== 'eine') return ['Format: Die Gleichung hat nicht genau eine Lösung'];
      if (!x || !gleich(x, mg.wert)) return [`Format: Lösung ${a.loesung} löst ${a.gleichung} nicht (Lösung ${alsText(mg.wert)})`];
      if (!['kette', 'ergebnis'].includes(a.weg)) m.push(`unbekannter Weg ${a.weg}`);
      if (a.weg === 'kette' && a.niveau === 'F') m.push('auf F gibt es keine Umformungskette');
      if (a.weg === 'kette' && a.niveau === 'G' && !a.schritte) m.push('auf G wählt das Kind die Umformung aus einer Liste (schritte)');
      if (a.schritte && (a.weg !== 'kette' || !['F', 'G'].includes(a.niveau))) m.push('schritte nur in einer Kette auf G');
      for (const s of a.schritte ?? []) if (!/^[+−·:] ?\S/.test(s)) m.push(`Umformung „${s}“ beginnt nicht mit +, −, · oder :`);
      if (a.weg === 'kette' && !a.aufstellen && !a.text.replace(/\s/g, '').includes(a.gleichung.replace(/\s/g, ''))) m.push('Die Gleichung der Kette steht nicht im Auftrag');
      // Eine Heftaufgabe zu einem Rätsel oder einer Sachsituation verrät die Gleichung nicht.
      if (a.weg === 'ergebnis' && !a.aufstellen && !a.bild && !/^Im Heft:/.test(a.text) && !a.text.replace(/\s/g, '').includes(a.gleichung.replace(/\s/g, ''))) m.push('Die Gleichung steht nicht in der Aufgabe');
      if (a.aufstellen) {
        const voll = seiten(`${a.aufstellen.vor ?? ''}${a.aufstellen.loesung}${a.aufstellen.nach ?? ''}`), gl = seiten(a.gleichung);
        if (!voll || tGleich(voll[0], gl[0]) !== true || tGleich(voll[1], gl[1]) !== true) m.push(`Aufstellen: ${a.aufstellen.vor ?? ''}${a.aufstellen.loesung}${a.aufstellen.nach ?? ''} ist nicht ${a.gleichung}`);
        if (a.weg === 'kette') m.push('Aufstellen: Die Kette würde die Gleichung verraten, nur „x = …“');
        for (const v2 of variablenIn(a.aufstellen.loesung)) if (!(a.aufstellen.variablen ?? ['x']).includes(v2)) m.push(`Aufstellen: Variable ${v2} hat keine Taste`);
        for (const f of a.aufstellen.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (tGleich(f.wert, a.aufstellen.loesung) !== false) m.push(`Aufstellen: typischer Fehler ${f.wert} ist kein anderer Term`); }
      }
      if (a.fuer) m.push(...wahlMaengel(a.fuer, 'x steht für', a, fv));
      if (a.antwort) {
        m.push(...wahlMaengel(a.antwort, 'Antwortsatz', a, fv));
        // Der richtige Antwortsatz nennt die Lösung oder eine Zahl, die aus ihr folgt (Nachweis „antwort“).
        const r = a.antwort.optionen.find((o) => o.richtig), soll = (a.nachweis ?? []).find((n) => n?.art === 'antwort');
        if (!soll) m.push('Antwortsatz ohne Nachweis');
        else {
          // Zahlen im Satz als Dezimalzahl oder Bruch („5,5“ oder „11⁄2“).
          const w = tWert(soll.term, { [v]: x }), nennt = (text) => [...String(text).matchAll(/−?\d+(?:,\d+|⁄\d+)?/g)].some((z) => gleich(zahl(z[0]), w));
          if (!w || !nennt(r?.text)) m.push(`Antwortsatz nennt nicht ${soll.term} = ${w ? alsText(w) : '?'}`);
          for (const o of a.antwort.optionen.filter((y) => !y.richtig)) if (w && nennt(o.text)) m.push(`falscher Antwortsatz „${o.text}“ nennt die richtige Zahl`);
        }
      }
      if (a.probe && a.weg !== 'kette' && a.weg !== 'ergebnis') m.push('Probe ohne Lösung');
      m.push(...fehlerMaengel(a.typischeFehler, (z) => !loest(a.gleichung, z, v), fv));
      break;
    }
    case 'zahl':
      if (!zahl(String(a.loesung))) return ['Format: Lösung ist keine Zahl'];
      m.push(...fehlerMaengel(a.typischeFehler, (z) => !gleich(z, zahl(String(a.loesung))), fv));
      break;
    case 'auswahl': {
      const o = a.optionen ?? [], richtig = o.filter((x) => x.richtig).length;
      if (o.length < 3 || o.length > (a.mehrfach ? 6 : MAX_OPTIONEN[a.niveau])) m.push(`Auswahl mit ${o.length} Antworten`);
      if (a.mehrfach ? richtig < 1 || richtig === o.length : richtig !== 1) m.push(a.mehrfach ? 'Mehrfachauswahl braucht richtige und falsche Antworten' : 'genau eine Antwort ist richtig');
      if (new Set(o.map((x) => x.text)).size !== o.length) m.push('Antwort doppelt');
      for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`Fehlvorstellung ${x.fehlvorstellung} an richtiger Antwort oder unbekannt`);
      if (a.mehrfach && !/\balle\b/.test(a.text)) m.push('Mehrfachauswahl: Der Auftrag sagt „alle“');
      break;
    }
    case 'luecken': case 'tabelle': {
      const namen = a.format === 'luecken' ? lueckenNamen(a) : (a.tabelle?.zeilen ?? []).flat().filter((c) => typeof c === 'object').map((c) => c.luecke);
      if (!namen.length || new Set(namen).size !== namen.length || [...namen].sort().join() !== Object.keys(a.luecken ?? {}).sort().join()) m.push('Lücken und Lösungen passen nicht zusammen');
      for (const [n, l] of Object.entries(a.luecken ?? {})) { if (!zahl(String(l.loesung))) m.push(`Lücke ${n}: keine Zahl`); m.push(...fehlerMaengel(l.typischeFehler, (z) => !gleich(z, zahl(String(l.loesung))), fv)); }
      if (a.format === 'tabelle' && a.tabelle?.art !== 'werte') m.push('Tabelle ist keine Wertetabelle');
      break;
    }
    case 'sachaufgabe':
      if ((a.teile ?? []).length < 2) m.push('Sachaufgabe mit weniger als zwei Teilen');
      for (const t of a.teile ?? []) { if (t.optionen) { m.push(...wahlMaengel(t, 'Teil', a, fv)); continue; } if (!zahl(String(t.loesung))) m.push('Teil: Lösung ist keine Zahl'); m.push(...fehlerMaengel(t.typischeFehler, (z) => !gleich(z, zahl(String(t.loesung))), fv)); }
      break;
    case 'zuordnen':
      if ((a.paare ?? []).length < 3 || new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Zuordnen: mindestens drei Paare, nichts doppelt');
      break;
    default: return [`Format ${a.format} gibt es in Kapitel 4 nicht`];
  }
  return m;
}

// ---------- Nachweis ----------
const polaritaet = (text) => (/^(Nein|Stimmt nicht|Falsch)\b/.test(text) ? false : /^(Ja|Stimmt|Richtig)\b/.test(text) ? true : null);
// Was eine Antwort über die Lösung sagt: eine Zahl („7“, „x = 7“), „keine Lösung“ oder „jede Zahl“.
function aussage(text) {
  const t = String(text).replace(/[.!]$/, '').trim();
  if (/^(?:Keine Zahl|Es gibt keine Lösung|Die Gleichung hat keine Lösung)/.test(t)) return { art: 'keine' };
  if (/^(?:Jede Zahl|Alle Zahlen)/.test(t)) return { art: 'alle' };
  const z = zahl(t.replace(/^[a-z] = /, ''));
  return z ? { art: 'eine', wert: z } : null;
}
const gleicheMenge = (a, b) => Boolean(a && b) && a.art === b.art && (a.art !== 'eine' || gleich(a.wert, b.wert));
const fuellen = (a) => String(a.text).replace(/\{\{(\w+)\}\}/g, (_, k) => String(a.luecken?.[k]?.loesung ?? '?'));
function nachweisMaengel(a) {
  const m = [], n = a.nachweis ?? [];
  if (a.format === 'gleichung') { for (const e of n) if (!['waage', 'antwort', 'frei'].includes(e?.art)) m.push(`unbekannter Nachweis ${JSON.stringify(e)}`); return m; }
  if (!Array.isArray(n) || !n.length) return ['Nachweis fehlt'];
  const sichtbar = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.teile ?? []).map((t) => t.text)].join('\n').replace(/\s/g, '');
  const steht = (gl) => sichtbar.includes(String(gl).replace(/\s/g, ''));
  for (const e of n) {
    if (typeof e === 'string') {
      // Eine Rechnung ohne Variable: Sie muss stimmen.
      const s = e.split(' = ');
      if (s.length < 2 || !s.slice(1).every((x) => tGleich(s[0], x) === true)) m.push(`Rechnung im Nachweis stimmt nicht: ${e}`);
      continue;
    }
    switch (e?.art) {
      case 'frei': if (!e.grund) m.push('freier Nachweis ohne Grund'); break;
      case 'waage': break;
      case 'einsetzen': {
        // Ja/Nein: Ist x eine Lösung der Gleichung?
        const x = zahl(e.x), ok = x && loest(e.gleichung, x, e.variable ?? 'x');
        if (!x || !seiten(e.gleichung)) { m.push('Einsetzen: Gleichung oder Zahl nicht lesbar'); break; }
        if (!e.verdeckt && !steht(e.gleichung)) m.push(`Einsetzen: ${e.gleichung} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const p = polaritaet(o.text); if (p == null) m.push(`Antwort ohne Ja oder Nein: ${o.text}`); else if ((p === ok) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'loesung': {
        // Die Lösung der Gleichung: in einer Lücke, in der Zahl, in einem Teil oder als Antwort.
        const mg = menge(e.gleichung, e.variable ?? 'x');
        if (!mg) { m.push(`Lösung: ${e.gleichung} ist nicht lesbar oder nicht linear`); break; }
        if (!e.verdeckt && !steht(e.gleichung) && !a.bild) m.push(`Lösung: ${e.gleichung} steht nicht in der Aufgabe`);
        if (e.luecke) { const z = zahl(String(a.luecken?.[e.luecke]?.loesung)); if (mg.art !== 'eine' || !gleich(z, mg.wert)) m.push(`Lücke ${e.luecke} ist nicht die Lösung von ${e.gleichung}`); }
        else if (e.teil != null) { const z = zahl(String(a.teile?.[e.teil]?.loesung)); if (mg.art !== 'eine' || !gleich(z, mg.wert)) m.push(`Teil ${e.teil + 1} ist nicht die Lösung von ${e.gleichung}`); }
        else if (a.format === 'zahl') { if (mg.art !== 'eine' || !gleich(zahl(String(a.loesung)), mg.wert)) m.push(`Lösung ${a.loesung} löst ${e.gleichung} nicht`); }
        else if (a.format === 'auswahl') for (const o of a.optionen) { const s = aussage(o.text); if (!s) { m.push(`Antwort „${o.text}“ sagt nichts über die Lösung`); continue; } if (gleicheMenge(s, mg) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'seiten': {
        // Werte der beiden Seiten für eine eingesetzte Zahl, in Lücken oder Teilen.
        const [l, r] = seiten(e.gleichung) ?? [], x = zahl(e.x);
        const wl = l && x ? wert(l, x, e.variable ?? 'x') : null, wr = r && x ? wert(r, x, e.variable ?? 'x') : null;
        if (!wl || !wr) { m.push('Seiten: nicht lesbar'); break; }
        if (!e.verdeckt && !steht(e.gleichung)) m.push(`Seiten: ${e.gleichung} steht nicht in der Aufgabe`);
        const hole = (k) => zahl(String(typeof k === 'number' ? a.teile?.[k]?.loesung : a.luecken?.[k]?.loesung));
        if (e.links != null && !gleich(hole(e.links), wl)) m.push(`Seiten: linke Seite ist ${alsText(wl)}`);
        if (e.rechts != null && !gleich(hole(e.rechts), wr)) m.push(`Seiten: rechte Seite ist ${alsText(wr)}`);
        break;
      }
      case 'probiertabelle': {
        // Spalten: oben x, darunter die Werte der linken und der rechten Seite.
        const [l, r] = seiten(e.gleichung) ?? [], z = a.tabelle?.zeilen ?? [];
        if (!l || z.length !== 3) { m.push('Probiertabelle: drei Zeilen und eine Gleichung'); break; }
        const zelle = (c) => zahl(typeof c === 'object' ? String(a.luecken[c.luecke]?.loesung) : String(c));
        for (let i = 1; i < z[0].length; i++) { const x = zelle(z[0][i]); if (!x || !gleich(zelle(z[1][i]), wert(l, x)) || !gleich(zelle(z[2][i]), wert(r, x))) m.push(`Probiertabelle: Spalte ${i} stimmt nicht`); }
        break;
      }
      case 'passend': {
        // Auswahl einer Gleichung zur Situation: Die richtige hat die Lösung x, jede falsche eine andere Lösung (oder keine).
        const x = zahl(e.x);
        for (const o of a.optionen ?? []) { const mg = menge(o.text.replace(/[.]$/, '')); if (!mg) { m.push(`Antwort „${o.text}“ ist keine Gleichung`); continue; } const ist = mg.art === 'eine' && gleich(mg.wert, x); if (ist !== o.richtig) m.push(`Gleichung „${o.text}“ ${ist ? 'hat' : 'hat nicht'} die Lösung ${e.x}, ist aber ${o.richtig ? 'richtig' : 'falsch'} eingestuft`); }
        break;
      }
      case 'umformung': {
        // Fehlersuche: Ist aus „von“ mit der Umformung „nach“ geworden? Stimmt, wenn beide dieselbe Lösungsmenge haben.
        const a1 = menge(e.von), a2 = menge(e.nach);
        if (!a1 || !a2) { m.push('Umformung nicht lesbar'); break; }
        const stimmt = gleicheMenge(a1, a2);
        if (!steht(e.nach) && !e.verdeckt) m.push(`Umformung: ${e.nach} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const p = polaritaet(o.text); if (p == null) { m.push(`Antwort ohne Urteil: ${o.text}`); continue; }
          const richtigIst = o.text.match(/(?:Richtig ist|richtig wäre) (.+ = [^.]+)\.?$/)?.[1];
          const tOk = !richtigIst || gleicheMenge(menge(richtigIst), a1);
          if ((p === stimmt && tOk) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'paare': {
        // Zuordnen: links eine Gleichung, rechts ihre Lösung („x = 4“, „keine Lösung“). Kein anderes Paar passt.
        for (const p of a.paare) for (const q of a.paare) { const mg = menge(p.links), s = aussage(q.rechts); if (!mg || !s) { m.push(`Paar ${p.links} → ${q.rechts} lässt sich nicht lesen`); continue; } if (gleicheMenge(mg, s) !== (p === q)) m.push(`Paar ${p.links} → ${q.rechts}: ${p === q ? 'passt nicht' : 'passt auch'}`); }
        break;
      }
      case 'fuellen': {
        // Eine Lücke in der Gleichung: Ausgefüllt hat sie die Lösung x.
        const voll = String(e.gleichung).replace(/\{\{(\w+)\}\}/g, (_, k) => String(a.luecken?.[k]?.loesung ?? '?')), x = zahl(e.x);
        if (!a.text.includes(e.gleichung)) m.push(`Lückengleichung ${e.gleichung} steht nicht in der Aufgabe`);
        if (!x || !loest(voll, x)) m.push(`ausgefüllt: ${voll} hat nicht die Lösung ${e.x}`);
        if (menge(voll)?.art !== 'eine') m.push(`ausgefüllt: ${voll} hat nicht genau eine Lösung`);
        break;
      }
      case 'zwischen': {
        // „Zwischen 3 und 4“: richtig ist genau die Antwort, zwischen deren Zahlen die Lösung liegt.
        const mg = menge(e.gleichung);
        if (mg?.art !== 'eine') { m.push('zwischen: keine eindeutige Lösung'); break; }
        const w = Number(mg.wert.z) / Number(mg.wert.n);
        for (const o of a.optionen ?? []) { const z = o.text.match(/^Zwischen (−?\d+) und (−?\d+)/); if (!z) { m.push(`Antwort „${o.text}“ nennt keine zwei Zahlen`); continue; } const [u, v] = [z[1], z[2]].map((x) => Number(x.replace('−', '-'))); if ((u < w && w < v) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'ergebnis': {
        // Eine Zahl, die aus der Lösung folgt (Länge aus der Breite, Alter der Mutter): term mit x = Lösung der Gleichung.
        const mg = menge(e.gleichung);
        if (mg?.art !== 'eine') { m.push(`Ergebnis: ${e.gleichung} hat nicht genau eine Lösung`); break; }
        const w = tWert(e.term, { x: mg.wert }), z = e.teil != null ? zahl(String(a.teile?.[e.teil]?.loesung)) : e.luecke ? zahl(String(a.luecken?.[e.luecke]?.loesung)) : zahl(String(a.loesung));
        if (!gleich(w, z)) m.push(`Ergebnis: ${e.term} ist für x = ${alsText(mg.wert)} gleich ${w ? alsText(w) : '?'}`);
        break;
      }
      default: m.push(`unbekannter Nachweis ${JSON.stringify(e)}`);
    }
  }
  return m;
}
// Gleichungen ohne Variable in einem Text (Probe, Rechnung) müssen stimmen. Gleichungen mit Variable sind Aufgaben, keine Behauptungen.
export const glGleichungen = (text) => tGleichungen(text).filter((g) => !/[a-z]/.test(g.seiten.join(' ')));

export function pruefeGleichungAufgabe(a, fehlvorstellungen) {
  const m = formatMaengel(a, fehlvorstellungen);
  if (m.some((x) => /^Format/.test(x))) return m;
  m.push(...gleichungSprachMaengel(a));
  if (a.bild) m.push(...waageMaengel(a.bild, a).map((x) => `Bild: ${x}`));
  // Rechnungen ohne Variable im Auftrag und in den Antworten stimmen, außer sie werden jemandem zugeschrieben („Paul rechnet: …“).
  const texte = [...(a.format === 'luecken' ? fuellen(a) : a.text).split('\n'), ...(a.optionen ?? []).map((o) => o.text)];
  for (const zeile of texte.filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|Probe von/.test(z))) for (const g of glGleichungen(zeile)) if (!g.ok) m.push(`Rechnung stimmt nicht: ${g.ganz}`);
  m.push(...nachweisMaengel(a));
  return m;
}
