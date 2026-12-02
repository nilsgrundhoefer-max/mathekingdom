// Prüfprogramm für Klasse 7, Kapitel 7 „Prozente“ (ADR 0065).
// Es rechnet jede Aufgabe unabhängig vom Erzeuger nach: Dreisatztabellen und Prozentbänder Zeile für Zeile (gleicher Quotient), die drei
// Schreibweisen eines Anteils (Bruch, Dezimalzahl, Prozent), Paare und Reihenfolgen, das Ablesen in Kreis- und Streifendiagramm, das Färben
// des Streifens und jede Rechnung im Nachweis. In einer Rechnung muss jede Zahl aus der Aufgabe stammen oder vorher ausgerechnet sein.
// Gerechnet wird mit Brüchen aus ganzen Zahlen, nie mit Kommazahlen des Rechners. Ein Wert mit Prozentzeichen zählt beim Rechnen als Hundertstel.

import { zahlWert } from './pruefe-zuordnungen.mjs';

const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
const ggT = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const Q = (z, n = 1) => { if (n < 0) { z = -z; n = -n; } const d = ggT(z, n); return { z: z / d, n: n / d }; };
const gleich = (x, y) => Boolean(x && y) && x.z === y.z && x.n === y.n;
const plus = (x, y, v = 1) => Q(x.z * y.n + v * y.z * x.n, x.n * y.n);
const mal = (x, y) => Q(x.z * y.z, x.n * y.n);
const durch = (x, y) => (!y || y.z === 0 ? null : Q(x.z * y.n, x.n * y.z));
const kleiner = (x, y) => x.z * y.n < y.z * x.n;
const schl = (q) => `${q.z}/${q.n}`;
const zeige = (q) => (q ? (q.n === 1 ? String(q.z) : (q.z / q.n).toString().replace('.', ',')) : '?');
const DEZ = '(?:\\d{1,3}(?:\\u00a0\\d{3})+|\\d+)(?:,\\d+)?';
const NUM = `(?:\\d+⁄\\d+|${DEZ})`;
const UNIT = '(?:%|€|ct|kg|g|km|cm|mm|m²|m|ml|l|h|min|Kinder|Seiten|Menschen|Pfeile|Mitglieder|Kästchen|Punkte|Stimmen)(?![A-Za-zÄÖÜäöüß²])';
const BRUCH = /^(\d+)⁄(\d+)$/;
const bruchWert = (s) => { const m = String(s ?? '').trim().match(BRUCH); return m && Number(m[2]) > 0 ? Q(Number(m[1]), Number(m[2])) : null; };
const istGekuerzt = (s) => { const m = String(s).match(BRUCH); return Boolean(m) && ggT(Number(m[1]), Number(m[2])) === 1; };
// Wert einer Zahl ohne Einheit: Zahl, Text mit Komma oder Bruch.
const wertVon = (x) => bruchWert(x) ?? zahlWert(x);
// Wert einer Angabe mit Einheit. Prozent zählt als Hundertstel („25 %“ ist 1⁄4), „90°“ und „4 cm“ behalten ihre Zahl.
function anteilWert(x) {
  const s = String(x ?? '').trim(), m = s.match(new RegExp(`^(${NUM})(?: ?(%|°|${UNIT}))?$`));
  if (!m) return null;
  const w = wertVon(m[1]);
  return w && m[2] === '%' ? durch(w, Q(100)) : w;
}
const alleZahlen = (text) => [...String(text ?? '').matchAll(new RegExp(`(?<![\\d,⁄\\u00a0])${NUM}(?![⁄\\d])`, 'g'))].map((m) => wertVon(m[0])).filter(Boolean);
const polaritaet = (text) => (/^(Falsch|Fehlerhaft|Irreführend|Nein|Das stimmt nicht|Stimmt nicht)(?![a-zäöü])/.test(text) ? false : /^(Stimmt|Ja|Richtig|In Ordnung)(?![a-zäöü])/.test(text) ? true : null);

// ---------- Rechnen ----------
// Rechnet einen Ausdruck wie „80 € : 100 · 25“, „100 % − 20 %“ oder „(12 + 8) : 50“. Einheiten werden überlesen, Prozent zählt als Hundertstel.
export function pRechne(text) {
  const tk = String(text).replace(/°/g, '').trim().match(new RegExp(`${NUM}|${UNIT}|[+−·:()]|\\S+`, 'g')) ?? [];
  const istEinheit = (x) => x != null && new RegExp(`^${UNIT}$`).test(x), istZahl = (x) => x != null && new RegExp(`^${NUM}$`).test(x);
  let i = 0;
  const faktor = () => {
    if (tk[i] === '(') { i++; const w = summe(); if (tk[i] !== ')') throw new Error('Klammer'); i++; return w; }
    if (!istZahl(tk[i])) throw new Error('Zahl');
    let w = wertVon(tk[i++]);
    if (istEinheit(tk[i])) { if (tk[i] === '%') w = durch(w, Q(100)); i++; }
    return w;
  };
  const produkt = () => { let w = faktor(); while (tk[i] === '·' || tk[i] === ':') { const op = tk[i++], r = faktor(); w = op === '·' ? mal(w, r) : durch(w, r); if (!w) throw new Error('durch 0'); } return w; };
  function summe() { let w = produkt(); while (tk[i] === '+' || tk[i] === '−') { const op = tk[i++]; w = plus(w, produkt(), op === '+' ? 1 : -1); } return w; }
  try { const w = summe(); return i === tk.length ? w : null; } catch { return null; }
}
const GROESSE = `${NUM}(?:°| ${UNIT})?`;
const TERM = `\\(*${GROESSE}\\)*`;
const AUSDRUCK = `${TERM}(?: [+−·:] ${TERM})*`;
const GLEICHUNG = new RegExp(`(?<![\\d,\\u00a0(⁄])(${AUSDRUCK})((?: = ${AUSDRUCK})+)(?![\\d,\\u00a0⁄]| (?:${UNIT}|[+−·:=] ))`, 'g');
// Alle Gleichungen eines Textes: „80 € : 4 = 20 €“, „1⁄4 = 0,25 = 25 %“, „25 · 3,6° = 90°“.
export function pGleichungen(text) {
  const tx = String(text ?? '').replace(/ (?=\D)/g, ' '), liste = [];
  for (const m of tx.matchAll(GLEICHUNG)) {
    if (/ [+−·:] $/.test(tx.slice(0, m.index))) continue; // Teil eines Ausdrucks mit Buchstaben („G · p : 100 = …“)
    const seiten = [m[1], ...m[2].split(' = ').slice(1)], werte = seiten.map(pRechne);
    liste.push({ ganz: m[0], seiten, werte, groesse: true, rest: null, ok: werte.every((w) => w && gleich(w, werte[0])), danach: tx.slice(m.index + m[0].length, m.index + m[0].length + 1) });
  }
  return liste;
}

// ---------- Sprache ----------
const RECHNEN = /^7\.7\.(?:[345]|X2)-/;
function sprachMaengel(a) {
  const m = [], teile = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...Object.values(a.hilfen ?? {})], texte = teile.join('\n');
  const sichtbar = [a.text, ...(a.optionen ?? []).map((o) => o.text), JSON.stringify(a.bild ?? ''), JSON.stringify(a.tabelle ?? '')].join('\n');
  if (/Prozentstreifen|Prozentstrahl|Tortendiagramm|Kuchendiagramm|Zins|Promille|Prozentfuß/i.test(texte)) m.push('Wort kommt in diesem Kapitel nicht vor (Prozentstreifen, Tortendiagramm, Zinsen, Promille)');
  if (/,\d{4,}/.test(texte)) m.push('höchstens drei Stellen nach dem Komma');
  const prozente = [...sichtbar.matchAll(new RegExp(`(${DEZ}) %`, 'g'))].map((x) => zahlWert(x[1])).filter(Boolean).map((q) => q.z / q.n);
  if (['F', 'G'].includes(a.niveau) && prozente.some((p) => p > 100)) m.push('Prozentsätze über 100 % gibt es erst ab M');
  if (['F', 'G'].includes(a.niveau) && prozente.some((p) => !Number.isInteger(p))) m.push('Prozentsätze mit Komma gibt es erst ab M');
  if (RECHNEN.test(a.lernziel)) {
    if (a.niveau === 'F' && prozente.some((p) => ![0, 10, 25, 50, 75, 100].includes(p))) m.push(`auf F nur 10 %, 25 %, 50 %, 75 % und 100 % (gefunden ${prozente.filter((p) => ![0, 10, 25, 50, 75, 100].includes(p)).join(', ')})`);
    if (a.niveau === 'G' && prozente.some((p) => p % 5 !== 0 && p > 5)) m.push('auf G nur 1 % bis 5 % und Vielfache von 5 %');
  }
  // F: ganze Zahlen, Geld auch mit ,50. Die Dezimalzahl als Schreibweise eines Anteils (0,25) gehört in 7.1 und 7.6 zum Stoff.
  if (a.niveau === 'F' && !/^7\.7\.[16]-/.test(a.lernziel) && /\d,(?!50(?!\d))\d/.test(sichtbar)) m.push('auf F nur ganze Zahlen und Geld mit ,50');
  if (a.niveau !== 'E' && /\b[Rr]unde\b|gerundet|ungefähr/.test(texte)) m.push('gerundet wird nur auf E');
  if (['F', 'G', 'M'].includes(a.niveau) && /Prozentpunkt/.test(texte)) m.push('Prozentpunkte gibt es nur auf E');
  if (/(?<![A-Za-zÄÖÜäöüß])von (?:\d[\d, ]*)(?: \S+)? = /.test(texte)) m.push('„… von … = …“ ist keine Gleichung: Schreibe „sind“ oder die Rechnung');
  return m;
}

// ---------- Bilder und Tabellen ----------
const zellWert = (a, c) => (c == null ? null : typeof c === 'object' ? wertVon(a.luecken?.[c.luecke]?.loesung) : (alleZahlen(c)[0] ?? null));
// Dreisatztabelle (Aufgabe oder Bild): Die drei Zeilen haben denselben Quotienten, die Rechenpfeile führen von Zeile zu Zeile.
function dreisatzMaengel(a, tab, fehlerbild = false) {
  const m = [];
  if (tab.kopf?.length !== 2 || tab.zeilen?.length !== 3 || tab.zeilen.some((z) => z.length !== 2) || tab.pfeile?.length !== 2) return ['Dreisatztabelle: zwei Spalten, drei Zeilen, zwei Rechenpfeile'];
  const paare = tab.zeilen.map((z) => [zellWert(a, z[0]), zellWert(a, z[1])]), voll = paare.every((p) => p[0] && p[1]);
  if (!voll && tab === a.tabelle) return ['Dreisatztabelle: Ein Wert lässt sich nicht lesen'];
  if (fehlerbild) return m;
  const bekannte = paare.filter((p) => p[0] && p[1]);
  if (bekannte.length >= 2 && !bekannte.every(([x, y]) => gleich(durch(y, x), durch(bekannte[0][1], bekannte[0][0])))) m.push('Dreisatztabelle: Die Zeilen haben nicht denselben Quotienten');
  const lies = (p) => { if (p == null) return null; const [zeichen, zahl] = typeof p === 'object' ? [p.zeichen, wertVon(a.luecken?.[p.luecke]?.loesung)] : [String(p).trim().slice(0, 1), alleZahlen(p)[0]]; return zahl && [':', '·'].includes(zeichen) ? { zeichen, zahl } : false; };
  const wende = (w, p) => (p.zeichen === ':' ? durch(w, p.zahl) : mal(w, p.zahl));
  tab.pfeile.forEach((pf, j) => {
    const l = lies(pf?.links), r = lies(pf?.rechts);
    if (l === false || r === false) { m.push(`Rechenpfeil ${j + 1} lässt sich nicht lesen`); return; }
    if (l && paare[j][0] && paare[j + 1][0] && !gleich(wende(paare[j][0], l), paare[j + 1][0])) m.push(`Rechenpfeil ${j + 1} links führt nicht zur nächsten Zeile`);
    if (r && paare[j][1] && paare[j + 1][1] && !gleich(wende(paare[j][1], r), paare[j + 1][1])) m.push(`Rechenpfeil ${j + 1} rechts führt nicht zur nächsten Zeile`);
    if (l && r && (!gleich(l.zahl, r.zahl) || l.zeichen !== r.zeichen)) m.push(`Rechenpfeil ${j + 1}: links und rechts dieselbe Rechnung`);
  });
  if (!OPT.dreisatzFrei && !/Prozent/.test(tab.kopf.join(' '))) m.push('Dreisatztabelle: Eine Spalte heißt „Prozent“');
  return m;
}
// Prozentband (Aufgabe oder Bild): Teilstriche von links nach rechts, oben die Prozente der Stelle, unten überall derselbe Quotient.
function bandMaengel(a, b, eingabe) {
  const m = [], bis = b.bis ?? 100, marken = b.marken ?? [];
  if (![100, 125, 150, 200].includes(bis)) m.push(`Prozentband bis ${bis} % (100, 125, 150 oder 200)`);
  if (bis > 100 && ['F', 'G'].includes(a.niveau) && !OPT.bandUeber100) m.push('Prozentband über 100 % erst ab M');
  if (!b.name?.trim()) m.push('Prozentband: Der Name der unteren Skala fehlt');
  if (marken.length < 2 || marken.length > 21) m.push(`Prozentband mit ${marken.length} Teilstrichen (2 bis 21)`);
  if (marken.some((x, i) => !(x.p >= 0 && x.p <= bis) || (i > 0 && x.p <= marken[i - 1].p))) m.push('Prozentband: Die Teilstriche stehen nicht von links nach rechts im Band');
  if (b.gefuellt != null && !(b.gefuellt > 0 && b.gefuellt <= bis)) m.push('Prozentband: Füllung außerhalb des Bands');
  const lies = (c) => (c == null ? null : typeof c === 'object' ? (eingabe ? wertVon(a.luecken?.[c.luecke]?.loesung) : null) : (alleZahlen(c)[0] ?? null));
  let quotient = null, belegt = 0;
  for (const x of marken) {
    if (typeof x.o === 'string' && !/ %$/.test(x.o)) m.push(`Prozentband: Oben steht bei ${x.p} % kein Prozentwert („${x.o}“)`);
    const o = lies(x.o), u = lies(x.u);
    if (o && !gleich(o, wertVon(String(x.p).replace('.', ',')))) m.push(`Prozentband: Am Teilstrich ${x.p} % steht oben ${zeige(o)} %`);
    if (eingabe && ((typeof x.o === 'object' && x.o && !o) || (typeof x.u === 'object' && x.u && !u))) m.push(`Prozentband: Lücke bei ${x.p} % ohne Lösung`);
    if (!u) continue;
    belegt++;
    if (x.p === 0) { if (u.z !== 0) m.push('Prozentband: Unter 0 % steht nicht 0'); continue; }
    const q = durch(u, wertVon(String(x.p).replace('.', ',')));
    if (quotient && !gleich(q, quotient)) m.push(`Prozentband: Der Wert unter ${x.p} % passt nicht zu den anderen`);
    quotient ??= q;
  }
  if (belegt < 2) m.push('Prozentband: Unten stehen weniger als zwei Werte');
  // Platz: Beschriftungen in einer Reihe überdecken sich nicht (Band 480 px breit, ein Zahlfeld braucht etwa 96 px).
  for (const seite of ['o', 'u']) {
    const reihe = marken.filter((x) => x[seite] != null);
    reihe.forEach((x, i) => { if (i === 0) return; const v = reihe[i - 1], offen = typeof x[seite] === 'object' || typeof v[seite] === 'object';
      const abstand = ((x.p - v.p) / bis) * 100, noetig = eingabe && offen ? 20 : offen ? 12.5 : Math.max(String(x[seite]).length, String(v[seite]).length) > 6 ? 15 : 10;
      if (abstand < noetig - 1e-9) m.push(`Prozentband: Die Beschriftungen bei ${v.p} % und ${x.p} % stehen zu dicht (${seite === 'o' ? 'oben' : 'unten'})`); });
  }
  return m;
}
function bildMaengel(a, b) {
  const m = [], urteil = (a.nachweis ?? []).some((n) => n?.art === 'urteil');
  if (b.art === 'prozentband') return bandMaengel(a, b, false);
  if (b.art === 'dreisatz') return dreisatzMaengel(a, b, Boolean(b.fehler));
  if (b.art === 'kreisdiagramm') {
    const w = (b.teile ?? []).map((t) => t.winkel), sum = w.reduce((x, y) => x + y, 0);
    if (w.length < 2 || w.length > 6) m.push(`Kreisdiagramm mit ${w.length} Ausschnitten (2 bis 6)`);
    if (w.some((x) => !(x > 0)) || Math.abs(sum - 360) > 1e-9) m.push(`Kreisdiagramm: Die Winkel ergeben ${sum}°, nicht 360°`);
    if (new Set(b.teile.map((t) => t.name)).size !== w.length) m.push('Kreisdiagramm: Name doppelt');
    for (const t of b.teile) {
      const p = String(t.text ?? '').match(/^(\d+(?:,\d)?) %$/), g = String(t.text ?? '').match(/^(\d+)°$/);
      if (p && !urteil && !gleich(mal(zahlWert(p[1]), Q(36, 10)), zahlWert(String(t.winkel).replace('.', ',')))) m.push(`Kreisdiagramm: ${t.name} hat ${t.text}, aber ${t.winkel}°`);
      if (g && Number(g[1]) !== t.winkel) m.push(`Kreisdiagramm: ${t.name} ist mit ${t.text} beschriftet, aber ${t.winkel}° groß`);
    }
  } else if (b.art === 'streifendiagramm') {
    const mm = (b.teile ?? []).map((t) => t.mm);
    if (![10, 20].includes(b.laenge)) m.push(`Streifendiagramm ist ${b.laenge} cm lang (10 oder 20 cm)`);
    if (mm.length < 2 || mm.length > 6 || mm.some((x) => !Number.isInteger(x) || x <= 0)) m.push('Streifendiagramm: 2 bis 6 Stücke mit ganzen Millimetern');
    if (mm.some((x) => x % 5) && ['F', 'G'].includes(a.niveau)) m.push('Streifendiagramm: auf F und G nur volle und halbe Zentimeter');
    if (mm.reduce((x, y) => x + y, 0) !== b.laenge * 10) m.push(`Streifendiagramm: Die Stücke ergeben ${mm.reduce((x, y) => x + y, 0)} mm, nicht ${b.laenge * 10} mm`);
    if (a.niveau === 'F' && mm.some((x) => x % 10)) m.push('Streifendiagramm auf F nur mit vollen Zentimetern');
    for (const t of b.teile) { const p = String(t.text ?? '').match(/^(\d+(?:,\d)?) %$/); if (p && !urteil && !gleich(zahlWert(p[1]), Q(t.mm * 100, b.laenge * 10))) m.push(`Streifendiagramm: ${t.name} hat ${t.text}, aber ${t.mm} mm`); }
  } else if (b.art === 'saeulen') {
    if (!b.liegend) m.push('Balkendiagramm: Die Balken liegen (liegend: true)');
    if (b.einheit !== '%') m.push('Balkendiagramm: Die Einheit ist %');
    if ((b.saeulen ?? []).length < 2 || b.saeulen.length > 6) m.push('Balkendiagramm mit 2 bis 6 Balken');
    if (b.saeulen.some((s) => typeof s.wert === 'number' && (s.wert < 0 || s.wert > b.max))) m.push('Balkendiagramm: Ein Balken ragt über die Achse hinaus');
  } else if (OPT.bilder?.[b.art]) m.push(...OPT.bilder[b.art](a, b));
  else if (b.art !== 'bruch') m.push(`Bild der Art ${b.art} gibt es in diesem Kapitel nicht`);
  return m;
}

// ---------- Formate ----------
const loesungOk = (x) => (Number.isInteger(x) && x >= 0) || (typeof x === 'string' && /^\d+,\d{1,3}$/.test(x));
function fehlerMaengel(l, fv, was = 'Lösung') {
  const m = [];
  if (!loesungOk(l.loesung)) m.push(`${was} ist keine Zahl mit höchstens drei Stellen nach dem Komma: ${l.loesung}`);
  const lw = zahlWert(l.loesung), werte = (l.typischeFehler ?? []).map((f) => zahlWert(f.wert));
  if (werte.some((w) => !w)) m.push(`${was}: typischer Fehler ist keine Zahl`);
  else if (new Set(werte.map(schl)).size !== werte.length) m.push(`${was}: typischer Fehler doppelt`);
  for (const f of l.typischeFehler ?? []) {
    if (lw && gleich(zahlWert(f.wert), lw)) m.push(`${was}: typischer Fehler ist gleich der Lösung`);
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
  }
  return m;
}
const tabellenZellen = (t) => (t?.art === 'prozentband' ? (t.marken ?? []).flatMap((x) => [x.o, x.u]) : [...(t?.zeilen ?? []).flat(), ...(t?.pfeile ?? []).flatMap((p) => [p?.links, p?.rechts])]);
const lueckenNamen = (a) => [...[...a.text.matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]), ...tabellenZellen(a.tabelle).filter((c) => typeof c === 'object' && c !== null).map((c) => c.luecke)];
const FORMATE = ['zahl', 'luecken', 'tabelle', 'auswahl', 'bruch', 'streifenfaerben', 'zuordnen', 'ordnen'];
function formatMaengel(a, fv) {
  const m = [];
  if (!FORMATE.includes(a.format)) return [`Format ${a.format} gibt es in diesem Kapitel nicht`];
  if (a.format === 'zahl') m.push(...fehlerMaengel(a, fv));
  if (a.format === 'bruch') {
    if (!BRUCH.test(String(a.loesung)) || !istGekuerzt(a.loesung) || !a.gekuerzt) m.push(`Lösung ist kein vollständig gekürzter Bruch: ${a.loesung}`);
    for (const f of a.typischeFehler ?? []) { if (!bruchWert(f.wert)) m.push(`typischer Fehler ist kein Bruch: ${f.wert}`); if (f.wert === a.loesung) m.push('typischer Fehler ist gleich der Lösung'); if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); }
  }
  if (a.format === 'luecken' || a.format === 'tabelle') {
    const namen = lueckenNamen(a), keys = Object.keys(a.luecken ?? {});
    if (!keys.length) m.push('Format: keine Lücke');
    if (new Set(namen).size !== namen.length || namen.length !== keys.length || namen.some((n) => !keys.includes(n))) m.push('Format: Lücken im Text oder in der Tabelle passen nicht zu den Lösungen');
    for (const [n, l] of Object.entries(a.luecken ?? {})) m.push(...fehlerMaengel(l, fv, `Lücke ${n}`));
    if (a.format === 'tabelle') {
      const t = a.tabelle;
      if (t?.art === 'dreisatz') m.push(...dreisatzMaengel(a, t));
      else if (t?.art === 'prozentband') m.push(...bandMaengel(a, t, true));
      else if (t?.art) m.push(`Tabelle der Art ${t.art} gibt es in diesem Kapitel nicht`);
      else if (!t?.kopf?.length || t.zeilen.some((z) => z.length !== t.kopf.length)) m.push('Tabelle: Jede Zeile hat so viele Zellen wie der Kopf');
    }
  }
  if (a.format === 'auswahl') {
    const o = a.optionen ?? [], richtige = o.filter((x) => x.richtig).length;
    if (o.length < 2 || o.length > MAX_OPTIONEN[a.niveau] + (a.mehrfach ? 1 : 0)) m.push(`Format: ${o.length} Antworten (2 bis ${MAX_OPTIONEN[a.niveau]})`);
    if (a.mehrfach ? richtige < 1 || richtige === o.length : richtige !== 1) m.push('Format: Anzahl der richtigen Antworten');
    if (new Set(o.map((x) => x.text)).size !== o.length) m.push('Format: Antwort doppelt');
    for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`Antwort „${x.text}“: Fehlvorstellung unbekannt oder an der richtigen Antwort`);
  }
  if (a.format === 'streifenfaerben') {
    const f = a.farben ?? [], l = f.map((x) => x.loesung);
    if (a.streifen?.kaestchen !== 20) m.push('Streifen färben: Der Streifen hat 20 Kästchen');
    if (f.length < 2 || f.length > 5) m.push(`Streifen färben: ${f.length} Farben (2 bis 5)`);
    if (l.some((x) => !Number.isInteger(x) || x < 1) || l.reduce((x, y) => x + y, 0) !== 20) m.push(`Streifen färben: Die Kästchen ${l.join(', ')} füllen den Streifen nicht genau`);
    if (new Set(f.map((x) => x.name)).size !== f.length) m.push('Streifen färben: Farbe doppelt');
    if (!(a.typischeFehler ?? []).length) m.push('Streifen färben: kein typischer Fehler');
    for (const t of a.typischeFehler ?? []) {
      if (!Array.isArray(t.werte) || t.werte.length !== f.length || t.werte.every((w, i) => w === l[i])) m.push('Streifen färben: typischer Fehler passt nicht oder ist die Lösung');
      if (!(t.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${t.fehlvorstellung}`);
    }
    if (a.niveau === 'F') m.push('Streifen färben gibt es erst ab G');
  }
  if (a.format === 'zuordnen') {
    const p = a.paare ?? [];
    if (p.length < 3 || p.length > 5) m.push(`Zuordnen: ${p.length} Paare (3 bis 5)`);
    if (new Set(p.map((x) => x.links)).size !== p.length || new Set(p.map((x) => x.rechts)).size !== p.length) m.push('Zuordnen: Karte doppelt');
  }
  if (a.format === 'ordnen') {
    if ((a.loesung ?? []).length < 3 || a.loesung.length > 5) m.push(`Ordnen: ${a.loesung?.length} Karten (3 bis 5)`);
    if (new Set(a.loesung).size !== a.loesung.length || [...a.karten].sort().join('|') !== [...a.loesung].sort().join('|')) m.push('Ordnen: Karten und Lösung passen nicht zusammen');
  }
  return m;
}

// ---------- Nachweise ----------
const FEST = [1, 2, 3, 4, 10, 100, 1000, 360, 5, 20].map((x) => Q(x)).concat([Q(36, 10)]);
// Alle Zahlen, die die Aufgabe zeigt: Text, Antworten, Tabelle, Bild, Karten.
function gezeigt(a) {
  const liste = [...alleZahlen(a.text), ...(a.optionen ?? []).flatMap((o) => alleZahlen(o.text)), ...FEST, ...(OPT.fest ?? []).map((x) => Q(x))];
  const strings = (x) => (x == null ? [] : typeof x === 'string' ? [x] : typeof x === 'number' ? [String(x).replace('.', ',')] : Array.isArray(x) ? x.flatMap(strings) : typeof x === 'object' ? Object.entries(x).filter(([k]) => !['art', 'luecke', 'einheit'].includes(k)).flatMap(([, v]) => strings(v)) : []);
  for (const quelle of [a.tabelle, a.bild, a.daten, a.farben?.map((f) => f.name), a.paare, a.karten, a.streifen]) for (const s of strings(quelle)) liste.push(...alleZahlen(s));
  return new Set(liste.map(schl));
}
function nachweisMaengel(a) {
  const m = [], M = (x) => m.push(x), nachweis = a.nachweis ?? [];
  if (!nachweis.length) return ['Nachweis fehlt'];
  const bekannt = gezeigt(a);
  const optionen = a.optionen ?? [], richtige = optionen.filter((o) => o.richtig);
  const offen = new Set(Object.keys(a.luecken ?? {}));
  const farbenOffen = new Set((a.farben ?? []).map((_, i) => i));
  let belegt = false;
  const hat = (o, w, text) => (text ? o.text.includes(text) : false) || alleZahlen(o.text).some((z) => gleich(z, w));
  // Der nachgerechnete Wert w belegt die Lösung, eine Lücke oder die richtige Antwort. still: keine Meldung, wenn er nicht passt (Zwischenschritt).
  const trifft = (w, n, { text = null, still = false } = {}) => {
    if (n.hilf || n.zwischen) return;
    if (n.luecke) { if (!gleich(w, wertVon(a.luecken?.[n.luecke]?.loesung))) M(`Nachweis ${n.art ?? 'Rechnung'}: Lücke ${n.luecke} ist ${a.luecken?.[n.luecke]?.loesung}, nachgerechnet ${zeige(w)}`); else { offen.delete(n.luecke); belegt = true; } return; }
    if (a.format === 'zahl') { if (gleich(w, wertVon(a.loesung))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die Lösung ist ${a.loesung}, nachgerechnet ${zeige(w)}`); return; }
    if (a.format === 'bruch') { if (gleich(w, bruchWert(a.loesung))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die Lösung ist ${a.loesung}, nachgerechnet ${zeige(w)}`); return; }
    if (a.format === 'luecken' || a.format === 'tabelle') { const k = [...offen].find((x) => gleich(w, wertVon(a.luecken[x].loesung))); if (k) { offen.delete(k); belegt = true; } else if (!still) M(`Nachweis ${n.art}: Keine offene Lücke hat den Wert ${zeige(w)}`); return; }
    if (a.format === 'streifenfaerben') { const i = [...farbenOffen].find((x) => w.n === 1 && a.farben[x].loesung === w.z); if (i != null) { farbenOffen.delete(i); belegt = true; } else if (!still) M(`Nachweis ${n.art}: Keine Farbe hat ${zeige(w)} Kästchen`); return; }
    if (a.format === 'auswahl') { if (richtige.length && richtige.every((o) => hat(o, w, text))) belegt = true; else if (!still) M(`Nachweis ${n.art}: Die richtige Antwort nennt ${text ?? zeige(w)} nicht`); }
  };
  for (const n of nachweis) {
    if (typeof n === 'string') {
      const gl = pGleichungen(n);
      if (gl.length !== 1 || gl[0].ganz.length < n.trim().length - 1) { M(`Nachweis: „${n}“ ist keine Gleichung`); continue; }
      if (!gl[0].ok) { M(`Nachweis: Gleichung stimmt nicht: ${n}`); continue; }
      // Jede Zahl der linken Seite steht in der Aufgabe oder wurde vorher ausgerechnet. Ein Prozentsatz aus der Aufgabe darf auch als Dezimalzahl dastehen.
      for (const z of alleZahlen(gl[0].seiten[0])) if (!bekannt.has(schl(z)) && !bekannt.has(schl(mal(z, Q(100))))) M(`Nachweis: ${zeige(z)} in „${n}“ steht nicht in der Aufgabe`);
      for (const s of gl[0].seiten) for (const z of [...alleZahlen(s), pRechne(s)].filter(Boolean)) bekannt.add(schl(z));
      // Das Ergebnis belegt die Lösung, wenn es passt: als gerechneter Wert oder als geschriebene Zahl („= 18 %“ belegt 18).
      const letzte = gl[0].seiten.at(-1), kandidaten = [pRechne(letzte), ...alleZahlen(letzte)].filter(Boolean);
      for (const w of kandidaten) trifft(w, { art: 'Rechnung' }, { still: true });
      continue;
    }
    switch (n?.art) {
      case 'tabelle': {
        if (a.tabelle?.art !== 'dreisatz') { M('Nachweis tabelle: Die Aufgabe hat keine Dreisatztabelle'); break; }
        for (const c of tabellenZellen(a.tabelle)) if (typeof c === 'object' && c !== null) offen.delete(c.luecke);
        belegt = true; break; // Die Zeilen und Rechenpfeile sind in formatMaengel nachgerechnet.
      }
      case 'band': {
        if (a.tabelle?.art !== 'prozentband') { M('Nachweis band: Die Aufgabe hat kein Prozentband'); break; }
        for (const c of tabellenZellen(a.tabelle)) if (typeof c === 'object' && c !== null) offen.delete(c.luecke);
        belegt = true; break;
      }
      case 'umwandeln': {
        const formen = [['bruch', bruchWert(n.bruch)], ['dezimal', n.dezimal != null ? zahlWert(n.dezimal) : null], ['prozent', n.prozent != null ? anteilWert(n.prozent) : null]].filter(([k]) => n[k] != null);
        if (formen.length < 2 || formen.some(([, w]) => !w)) { M('Nachweis umwandeln: mindestens zwei lesbare Schreibweisen'); break; }
        if (n.prozent != null && !/ %$/.test(n.prozent)) M('Nachweis umwandeln: Prozent mit Prozentzeichen');
        if (!formen.every(([, w]) => gleich(w, formen[0][1]))) { M(`Nachweis umwandeln: ${formen.map(([k]) => n[k]).join(', ')} sind nicht gleich viel`); break; }
        if (!formen.some(([k]) => [a.text, ...optionen.map((o) => o.text), JSON.stringify(a.bild ?? ''), JSON.stringify(a.tabelle ?? '')].join('\n').includes(n[k])) && !n.bild) M('Nachweis umwandeln: Keine der Schreibweisen steht in der Aufgabe');
        if (n.hilf) break;
        const als = n.als ?? (a.format === 'bruch' ? 'bruch' : a.einheit === '%' ? 'prozent' : 'dezimal');
        if (n[als] == null) { M(`Nachweis umwandeln: Die gesuchte Schreibweise ${als} fehlt`); break; }
        if (als === 'bruch') { if (a.format === 'bruch' ? a.loesung === n.bruch : a.format === 'auswahl' && richtige.every((o) => o.text.includes(n.bruch))) belegt = true; else M(`Nachweis umwandeln: Die Lösung ist nicht ${n.bruch}`); break; }
        const zahl = alleZahlen(n[als])[0];
        trifft(zahl, n, { text: a.format === 'auswahl' ? n[als] : null }); break;
      }
      case 'paare': {
        if (a.format !== 'zuordnen') { M('Nachweis paare: nur beim Zuordnen'); break; }
        for (const p of a.paare) { const l = anteilWert(p.links), r = anteilWert(p.rechts); if (!l || !r || !gleich(l, r)) M(`Nachweis paare: ${p.links} und ${p.rechts} sind nicht gleich viel`); }
        belegt = true; break;
      }
      case 'ordnung': {
        if (a.format !== 'ordnen') { M('Nachweis ordnung: nur beim Ordnen'); break; }
        const w = a.loesung.map((x) => (n.werte ? anteilWert(n.werte[x]) : anteilWert(x)));
        if (w.some((x) => !x)) { M('Nachweis ordnung: Eine Karte lässt sich nicht lesen'); break; }
        if (w.some((x, i) => i > 0 && !(n.absteigend ? kleiner(x, w[i - 1]) : kleiner(w[i - 1], x)))) M(`Nachweis ordnung: Die Lösung ist nicht ${n.absteigend ? 'absteigend' : 'aufsteigend'} geordnet`);
        if (n.werte) for (const [k, v] of Object.entries(n.werte)) if (!bekannt.has(schl(alleZahlen(v)[0] ?? Q(-1)))) M(`Nachweis ordnung: ${v} für ${k} ist nicht nachgerechnet`);
        belegt = true; break;
      }
      case 'lesen': {
        if (a.bild?.art === 'saeulen') { const b = a.bild.saeulen.find((x) => x.name === n.name), w = b ? Q(Math.round(b.wert * 10), 10) : null;
          if (!w || n.als !== 'prozent' || !gleich(w, wertVon(n.wert))) { M(`Nachweis lesen: Der Balken ${n.name} zeigt nicht ${n.wert} %`); break; }
          bekannt.add(schl(w));
          if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text === n.name) { belegt = true; break; }
          trifft(w, n, { still: Boolean(n.still) }); break; }
        const t = a.bild?.teile?.find((x) => x.name === n.name);
        if (!t) { M(`Nachweis lesen: ${n.name} steht nicht im Diagramm`); break; }
        const kreis = a.bild.art === 'kreisdiagramm', anteil = kreis ? durch(zahlWert(String(t.winkel).replace('.', ',')), Q(360)) : Q(t.mm, a.bild.laenge * 10);
        const ist = n.als === 'prozent' ? mal(anteil, Q(100)) : n.als === 'grad' && kreis ? mal(anteil, Q(360)) : n.als === 'cm' && !kreis ? Q(t.mm, 10) : n.als === 'bruch' ? anteil : null;
        if (!ist || !gleich(ist, wertVon(n.wert))) { M(`Nachweis lesen: ${n.name} ist ${zeige(ist)} (${n.als}), nicht ${n.wert}`); break; }
        bekannt.add(schl(ist));
        if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text === n.name) { belegt = true; break; }
        trifft(ist, n, { text: n.als === 'bruch' ? n.wert : null, still: Boolean(n.still) }); break;
      }
      case 'faerben': {
        if (a.format !== 'streifenfaerben' || n.prozente?.length !== a.farben.length) { M('Nachweis faerben: je Farbe ein Prozentsatz'); break; }
        n.prozente.forEach((p, i) => { const w = wertVon(String(p).replace('.', ','));
          if (!w || !bekannt.has(schl(w))) M(`Nachweis faerben: ${p} % steht nicht in der Aufgabe und ist nicht nachgerechnet`);
          if (!w || !gleich(durch(w, Q(5)), Q(a.farben[i].loesung))) M(`Nachweis faerben: ${p} % sind nicht ${a.farben[i].loesung} Kästchen`); else farbenOffen.delete(i); });
        belegt = true; break;
      }
      case 'feld': {
        const f = a.bild?.figuren?.[0];
        if (a.bild?.art !== 'bruch' || f?.form !== 'hundert') { M('Nachweis feld: Das Bild ist kein Hunderterfeld'); break; }
        const k = Array.isArray(f.gefaerbt) ? f.gefaerbt.length : f.gefaerbt;
        if (k !== n.prozent) { M(`Nachweis feld: ${k} Felder sind gefärbt, nicht ${n.prozent}`); break; }
        bekannt.add(schl(Q(k)));
        trifft(Q(k), n, { still: true }); break;
      }
      case 'rolle': {
        const G = wertVon(n.g), P = wertVon(n.p), W = wertVon(n.w);
        if (!G || !P || !W || !gleich(durch(mal(G, P), Q(100)), W)) { M(`Nachweis rolle: ${n.p} % von ${n.g} sind nicht ${n.w}`); break; }
        const fehlt = n.frage ? { g: G, w: W, p: P }[n.gesucht] : null;
        for (const [name, w] of [['Grundwert', G], ['Prozentwert', W], ['Prozentsatz', P]]) if (w !== fehlt && !bekannt.has(schl(w))) M(`Nachweis rolle: Der ${name} ${zeige(w)} steht nicht in der Aufgabe`);
        if (n.frage) {
          if (fehlt && alleZahlen(a.text).some((z) => gleich(z, fehlt)) && !(gleich(fehlt, G) && gleich(G, Q(100)))) M('Nachweis rolle: Die gesuchte Größe steht schon im Text');
          const worte = { g: /Grundwert|Ganze/, w: /Prozentwert|Teil/, p: /Prozentsatz|Prozente/ }[n.gesucht];
          if (a.format === 'auswahl' && richtige.length === 1 && worte.test(richtige[0].text)) belegt = true; else M('Nachweis rolle: Die richtige Antwort nennt die gesuchte Größe nicht');
          break;
        }
        if (n.gesucht === 'alle') {
          if (a.format === 'zuordnen') { const soll = { Grundwert: G, Prozentwert: W, Prozentsatz: P };
            for (const pa of a.paare) { const w = alleZahlen(pa.rechts)[0]; if (!soll[pa.links] || !gleich(w, soll[pa.links])) M(`Nachweis rolle: ${pa.links} ist nicht ${pa.rechts}`); }
            belegt = true; break; }
          for (const [k, w] of [['g', G], ['w', W], ['p', P]]) { if (gleich(w, wertVon(a.luecken?.[k]?.loesung))) { offen.delete(k); belegt = true; } else M(`Nachweis rolle: Lücke ${k} ist ${a.luecken?.[k]?.loesung}, nicht ${zeige(w)}`); }
          break;
        }
        const w = { g: G, w: W, p: P }[n.gesucht];
        if (a.format === 'auswahl') { if (richtige.length === 1 && alleZahlen(richtige[0].text).some((z) => gleich(z, w))) belegt = true; else M(`Nachweis rolle: Die richtige Antwort nennt ${zeige(w)} nicht`); break; }
        trifft(w, n); break;
      }
      case 'runden': {
        const genau = pRechne(n.rechnung), w = wertVon(n.wert);
        if (!genau || !w) { M('Nachweis runden: Rechnung oder Wert nicht lesbar'); break; }
        const roh = new Set(String(a.text).match(/\d+/g) ?? []);
        for (const z of alleZahlen(n.rechnung)) if (!bekannt.has(schl(z)) && !bekannt.has(schl(mal(z, Q(100)))) && !roh.has(zeige(z))) M(`Nachweis runden: ${zeige(z)} steht nicht in der Aufgabe`);
        const f = 10 ** n.stellen, soll = Math.round((genau.z * f) / genau.n + 1e-9) / f;
        if (Math.abs(soll - w.z / w.n) > 1e-9) { M(`Nachweis runden: ${n.rechnung} ist gerundet ${String(soll).replace('.', ',')}, nicht ${n.wert}`); break; }
        if (!(OPT.rundenAb ?? ['E']).includes(a.niveau) && (genau.z * f) % genau.n !== 0) M('Nachweis runden: Gerundet wird erst auf E');
        bekannt.add(schl(w));
        trifft(w, n, { text: n.wert, still: Boolean(n.still) }); break;
      }
      case 'max': {
        const e = Object.entries(n.werte ?? {}).map(([k, v]) => [k, alleZahlen(v)[0] ?? null]);
        if (e.length < 2 || e.some(([, w]) => !w)) { M('Nachweis max: mindestens zwei lesbare Werte'); break; }
        for (const [k, w] of e) if (!bekannt.has(schl(w))) M(`Nachweis max: ${zeige(w)} für ${k} ist nicht nachgerechnet`);
        const sortiert = [...e].sort((x, y) => (kleiner(x[1], y[1]) ? -1 : kleiner(y[1], x[1]) ? 1 : 0)), bester = n.min ? sortiert[0] : sortiert.at(-1), zweiter = n.min ? sortiert[1] : sortiert.at(-2);
        if (gleich(bester[1], zweiter[1])) { M('Nachweis max: Zwei Werte sind gleich groß'); break; }
        if (a.format === 'auswahl' && richtige.length === 1 && richtige[0].text.startsWith(bester[0]) && (!/\d/.test(richtige[0].text.slice(bester[0].length)) || hat(richtige[0], bester[1]))) belegt = true;
        else M(`Nachweis max: Die richtige Antwort beginnt nicht mit „${bester[0]}“ (${zeige(bester[1])})`);
        break;
      }
      case 'wert': { const w = wertVon(n.wert); if (!w) { M('Nachweis wert: keine Zahl'); break; } if (!bekannt.has(schl(w))) M(`Nachweis wert: ${n.wert} ist nicht nachgerechnet`); trifft(w, n); break; }
      case 'urteil': {
        const pol = optionen.map((o) => polaritaet(o.text));
        if (!pol.some((p) => p !== null)) { M('Nachweis urteil: keine Antwort mit „Stimmt“ oder „Falsch“'); break; }
        if (!richtige.some((o) => polaritaet(o.text) === n.stimmt)) M('Nachweis urteil: Keine richtige Antwort passt zum Urteil');
        belegt = true; break;
      }
      case 'frei': if (!n.grund && !n.text) M('Nachweis frei: Grund fehlt'); belegt = true; break;
      default: if (OPT.arten?.[n?.art]) OPT.arten[n.art](n, { a, M, trifft, bekannt, Q, schl, wertVon, alleZahlen, belege: () => { belegt = true; } }); else M(`Nachweis: unbekannte Art ${n?.art}`);
    }
  }
  if (a.format === 'luecken') for (const x of pGleichungen(a.text.replace(/\{\{(\w+)\}\}/g, (_, k) => String(a.luecken?.[k]?.loesung ?? '?')))) if (!x.ok) M(`Lückentext: Gleichung stimmt nicht: ${x.ganz}`);
  if (offen.size) M(`Nachweis: Lücke ${[...offen].join(', ')} ist nicht nachgerechnet`);
  if (a.format === 'streifenfaerben' && farbenOffen.size) M(`Nachweis: Farbe ${[...farbenOffen].map((i) => a.farben[i].name).join(', ')} ist nicht nachgerechnet`);
  if (optionen.some((o) => polaritaet(o.text) !== null) && !nachweis.some((n) => n?.art === 'urteil')) M('Antworten mit „Stimmt“ oder „Falsch“ brauchen ein Urteil im Nachweis');
  if (!belegt) M('Nachweis: Die Lösung ist nicht nachgerechnet');
  return m;
}

// opt (Klasse 8 Kapitel 5, tools/pruefe-zinsen8.mjs): sprache (eigene Sprachregeln), bandUeber100 (Prozentband über 100 % auf allen Stufen),
// dreisatzFrei (Dreisatztabelle ohne Spalte „Prozent“), rundenAb (Stufen, auf denen gerundet wird), fest (weitere feste Zahlen),
// bilder und arten (weitere Bildarten und Nachweisarten).
let OPT = {};
export function pruefeProzentAufgabe(a, fehlvorstellungen, opt = {}) {
  OPT = opt;
  try { return pruefe(a, fehlvorstellungen); } finally { OPT = {}; }
}
function pruefe(a, fehlvorstellungen) {
  const m = [];
  const f = formatMaengel(a, fehlvorstellungen);
  m.push(...f);
  if (f.some((x) => /^Format/.test(x))) return m;
  m.push(...(OPT.sprache ?? sprachMaengel)(a));
  if (a.bild) m.push(...bildMaengel(a, a.bild).map((x) => `Bild: ${x}`));
  if (a.heftaufgabe && a.niveau === 'F') m.push('Heftaufgaben gibt es erst ab G');
  m.push(...nachweisMaengel(a));
  return m;
}
// Zählt als Bild: Dreisatztabelle, Prozentband, Tabelle der Schreibweisen, Streifen zum Färben.
export const prozentHatBild = (a) => Boolean(a.daten) || a.format === 'streifenfaerben' || ['dreisatz', 'prozentband'].includes(a.tabelle?.art) || (a.format === 'tabelle' && Boolean(a.tabelle?.kopf));
