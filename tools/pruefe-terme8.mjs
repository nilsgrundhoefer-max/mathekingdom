// Prüfungen für Klasse 8, Kapitel 1 „Terme und Gleichungen“ (ADR 0068).
// Der Prüfer rechnet unabhängig von den Erzeugern und vom Dashboard: Er setzt Zahlen in Terme und Gleichungen ein und rechnet mit
// Brüchen aus großen ganzen Zahlen (tWert aus tools/pruefe-terme.mjs). Neu gegenüber Klasse 7: faktorisierte Terme, Formeln mit
// Großbuchstaben, Bruchterme in geschweiften Klammern ({12⁄x+2}), Bruchgleichungen, Ungleichungen und zwei Bilder (Termfeld,
// Ungleichung an der Zahlengeraden). tools/pruefe-pool.mjs ruft pruefeTerm8Aufgabe für jede Aufgabe mit einem Lernziel 8.1.… auf.

import { tWert, tGleich, tGleichungen, alsText, fertigMangel, bildTerm, bildMaengel as termBildMaengel } from './pruefe-terme.mjs';
import { zahl, seiten, menge, waageMaengel } from './pruefe-gleichungen.mjs';

// ---------- Rechnen ----------
const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a || 1n; };
const R = (z, n = 1n) => { if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const gleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
const minus = (a, b) => R(a.z * b.n - b.z * a.n, a.n * b.n);
const mal = (a, b) => R(a.z * b.z, a.n * b.n);
const kleiner = (a, b) => a.z * b.n < b.z * a.n;
// Bruchterm in geschweiften Klammern: {12⁄x+2} ist 12 : (x + 2). In den Klammern stehen keine Leerzeichen.
export const norm = (t) => String(t ?? '').replace(/\{([^{}⁄]+)⁄([^{}]+)\}/g, '(($1) : ($2))');
const E8 = (text, belegung = {}) => tWert(norm(text), belegung);
const G8 = (a, b) => tGleich(norm(a), norm(b));
const ohneLeer = (s) => String(s ?? '').replace(/\s/g, '');
const variablenIn = (text) => [...new Set(String(text).replace(/[^a-zA-Z]/g, '').split(''))].sort();
const zahlText = (w) => String(w).replace('-', '−');
const Z8 = (w) => zahl(zahlText(w));

// ---------- Gleichungen ----------
const XS = [[2n, 1n], [3n, 1n], [5n, 1n], [-3n, 1n], [7n, 2n], [-5n, 3n], [11n, 1n], [4n, 3n], [-7n, 1n], [13n, 5n]].map(([z, n]) => R(z, n));
const seite = (term, x, v = 'x') => E8(term, { [v]: x });
const loest = (gl, x, v = 'x') => { const s = seiten(norm(gl)); if (!s) return false; const l = seite(s[0], x, v), r = seite(s[1], x, v); return gleich(l, r); };
// Zahlen, für die eine Seite nicht definiert ist (Nenner null): gesucht unter ganzen Zahlen, Halben und Dritteln von −30 bis 30.
function verboten(gl, v = 'x') {
  const s = seiten(norm(gl)), liste = [];
  if (!s) return liste;
  const gesehen = new Set();
  for (const n of [1n, 2n, 3n, 4n, 5n]) for (let z = -30n * n; z <= 30n * n; z++) {
    const x = R(z, n), k = `${x.z}/${x.n}`;
    if (gesehen.has(k)) continue;
    gesehen.add(k);
    if (!seite(s[0], x, v) || !seite(s[1], x, v)) liste.push(x);
  }
  return liste;
}
// Die bruchfreie Gleichung entsteht aus der Bruchgleichung durch Malnehmen beider Seiten mit `malTerm`.
function bruchfreiPasst(gl, bruchfrei, malTerm, v = 'x') {
  const a = seiten(norm(gl)), b = seiten(norm(bruchfrei));
  if (!a || !b) return false;
  let gut = 0;
  for (const x of XS) {
    const l = seite(a[0], x, v), r = seite(a[1], x, v), m = seite(malTerm, x, v);
    if (!l || !r || !m) continue;
    const bl = seite(b[0], x, v), br = seite(b[1], x, v);
    if (!bl || !br) return false;
    if (!((gleich(mal(l, m), bl) && gleich(mal(r, m), br)) || (gleich(mal(l, m), br) && gleich(mal(r, m), bl)))) return false;
    gut++;
  }
  return gut >= 5;
}
// Ungleichung „L < R“: Grenze und Richtung der Lösung. Liefert { grenze, zeichen, gedreht } oder null.
const UZ = ['≤', '≥', '<', '>'];
const SPIEGEL = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
export function ungleichung(text, v = 'x') {
  const z = UZ.find((x) => String(text).includes(` ${x} `));
  if (!z) return null;
  const [l, r] = norm(text).split(` ${z} `);
  const mg = menge(`${l} = ${r}`, v);
  if (mg?.art !== 'eine') return null;
  const p = R(mg.wert.z + mg.wert.n, mg.wert.n), wl = seite(l, p, v), wr = seite(r, p, v);
  if (!wl || !wr) return null;
  const linksGroesser = kleiner(wr, wl), strikt = z === '<' || z === '>';
  // Rechts von der Grenze gilt die Ungleichung, wenn dort die linke Seite größer ist und „>“ verlangt wird (oder kleiner und „<“).
  const rechts = (z === '>' || z === '≥') === linksGroesser;
  const zeichen = rechts ? (strikt ? '>' : '≥') : (strikt ? '<' : '≤');
  return { grenze: mg.wert, zeichen, gedreht: !linksGroesser };
}
// „x < 4“, „x ≥ −2“: einfache Aussage über x.
function einfach(text, v = 'x') {
  const m = String(text).replace(/[.!]$/, '').trim().match(new RegExp(`^${v} ([<>≤≥]) (−?\\d+(?:,\\d+)?(?:⁄\\d+)?)$`));
  return m ? { zeichen: m[1], grenze: zahl(m[2]) } : null;
}
const erfuellt = (x, u) => (u.zeichen === '<' ? kleiner(x, u.grenze) : u.zeichen === '>' ? kleiner(u.grenze, x) : u.zeichen === '≤' ? !kleiner(u.grenze, x) : !kleiner(x, u.grenze));
const bildUngleichung = (b) => ({ grenze: R(BigInt(b.grenze)), zeichen: b.richtung === 'links' ? (b.voll ? '≤' : '<') : (b.voll ? '≥' : '>') });
const gleicheUngl = (a, b) => Boolean(a && b) && a.zeichen === b.zeichen && gleich(a.grenze, b.grenze);

// ---------- Formeln ----------
// Eine umgestellte Formel stimmt, wenn der Term für die gesuchte Größe die Ausgangsformel für alle Belegungen erfüllt.
const PRIM = [[3n, 1n], [5n, 1n], [7n, 2n], [11n, 3n], [13n, 1n], [17n, 4n], [19n, 5n], [23n, 2n], [29n, 3n]];
function formelLoest(gleichungText, nach, term) {
  const s = seiten(norm(gleichungText));
  if (!s || variablenIn(term).includes(nach)) return null;
  const andere = variablenIn(gleichungText).filter((x) => x !== nach);
  if (variablenIn(term).some((x) => !andere.includes(x))) return false;
  for (let k = 0; k < 5; k++) {
    const bel = Object.fromEntries(andere.map((x, i) => [x, R(...PRIM[(i * 2 + k * 3 + i * k) % PRIM.length])]));
    const w = E8(term, bel);
    if (!w) return null;
    const voll = { ...bel, [nach]: w }, l = E8(s[0], voll), r = E8(s[1], voll);
    if (!l || !r) return null;
    if (!gleich(l, r)) return false;
  }
  return true;
}

// ---------- Format ----------
const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
const lueckenNamen = (a) => [...String(a.text).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
function wahlMaengel(teil, name, a, fv) {
  const m = [], o = teil?.optionen ?? [];
  if (o.length < 2 || o.length > MAX_OPTIONEN[a.niveau]) m.push(`${name}: ${o.length} Antworten`);
  if (o.filter((x) => x.richtig).length !== 1) m.push(`${name}: genau eine Antwort ist richtig`);
  if (new Set(o.map((x) => x.text)).size !== o.length) m.push(`${name}: Antwort doppelt`);
  for (const x of o) if (x.fehlvorstellung && (x.richtig || !(x.fehlvorstellung in fv))) m.push(`${name}: Fehlvorstellung ${x.fehlvorstellung} an richtiger Antwort oder unbekannt`);
  return m;
}
function zahlFehler(liste, loesung, fv, istFalsch = (z) => !gleich(z, Z8(loesung))) {
  const m = [], werte = (liste ?? []).map((f) => String(f.wert));
  if (new Set(werte).size !== werte.length) m.push('typischer Fehler doppelt');
  for (const f of liste ?? []) {
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
    const z = Z8(f.wert);
    if (!z) m.push(`typischer Fehler ${f.wert} ist keine Zahl`); else if (!istFalsch(z)) m.push(`typischer Fehler ${f.wert} ist richtig`);
  }
  return m;
}
// Faktorisiert: Der Term ist als Ganzes ein Produkt. Auf der äußersten Ebene steht kein Plus und kein Minus (außer einem Vorzeichen).
function produktMangel(text) {
  const t = String(text).trim();
  let tiefe = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '(') tiefe++; else if (t[i] === ')') tiefe--;
    else if (tiefe === 0 && i > 0 && (t[i] === '+' || t[i] === '−')) return 'ist eine Summe';
  }
  return /\(/.test(t) ? null : 'hat keine Klammer';
}
const finde = (a, art) => (a.nachweis ?? []).find((e) => e?.art === art);
function formatMaengel(a, fv) {
  const m = [];
  switch (a.format) {
    case 'term': {
      const formel = a.form === 'formel';
      if (typeof a.loesung !== 'string' || G8(a.loesung, a.loesung) == null) return ['Format: Lösung ist kein Term'];
      if (!Array.isArray(a.variablen) || !a.variablen.length || a.variablen.some((v) => !(formel ? /^[a-zA-Z]$/ : /^[a-z]$/).test(v))) m.push('Variablen fehlen');
      else for (const v of variablenIn(a.loesung)) if (!a.variablen.includes(v)) m.push(`Variable ${v} der Lösung hat keine Taste`);
      if (a.form && !['frei', 'ausgeklammert', 'faktorisiert', 'formel'].includes(a.form)) m.push(`unbekannte Form ${a.form}`);
      if (/[²³]/.test(a.loesung) && !a.hoch) m.push('Lösung mit Hochzahl, aber ohne die Taste ²');
      if (/³/.test(a.loesung) && a.hoch !== 3) m.push('Lösung mit ³, aber ohne die Taste ³');
      if (!a.form || a.form === 'frei') { const x = fertigMangel(a.loesung.replace(/\d+⁄\d+/g, '7')); if (x) m.push(`Lösung ist nicht fertig vereinfacht: ${x}`); }
      else if (a.form !== 'formel') { const x = produktMangel(a.loesung); if (x) m.push(`Lösung ${a.loesung} ${x}`); }
      const f = finde(a, 'formel');
      if (formel && !f) m.push('Formel ohne Nachweis „formel“');
      const selbe = (x, y) => (formel ? formelLoest(f?.gleichung, f?.nach, x) === formelLoest(f?.gleichung, f?.nach, y) && G8(x, y) : G8(x, y));
      const werte = (a.typischeFehler ?? []).map((x) => x.wert);
      for (const x of a.typischeFehler ?? []) {
        if (!(x.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${x.fehlvorstellung}`);
        if (formel) { const g = f ? formelLoest(f.gleichung, f.nach, x.wert) : null; if (g == null) m.push(`typischer Fehler ${x.wert} ist kein Term der Formel`); else if (g) m.push(`typischer Fehler ${x.wert} stellt die Formel richtig um`); continue; }
        const g = G8(x.wert, a.loesung);
        if (g == null) m.push(`typischer Fehler ${x.wert} ist kein Term`); else if (g) m.push(`typischer Fehler ${x.wert} ist der Lösung gleichwertig`);
      }
      for (let i = 0; i < werte.length; i++) for (let j = i + 1; j < werte.length; j++) if (selbe(werte[i], werte[j]) && G8(werte[i], werte[j])) m.push(`typische Fehler ${werte[i]} und ${werte[j]} sind gleichwertig`);
      break;
    }
    case 'gleichung': {
      const v = a.variable ?? 'x', x = Z8(a.loesung);
      if (!x) return ['Format: Lösung ist keine Zahl'];
      if (!seiten(a.gleichung)) return ['Format: Gleichung lässt sich nicht lesen'];
      if (a.bruch) {
        const bf = finde(a, 'bruchfrei');
        if (!loest(a.gleichung, x, v)) return [`Format: Lösung ${a.loesung} löst ${a.gleichung} nicht`];
        if (!bf) return ['Format: Bruchgleichung ohne Nachweis „bruchfrei“'];
        const mg = menge(bf.gleichung, v);
        if (mg?.art !== 'eine' || !gleich(mg.wert, x)) return [`Format: Die bruchfreie Gleichung ${bf.gleichung} hat nicht die Lösung ${a.loesung}`];
        if (!bruchfreiPasst(a.gleichung, bf.gleichung, bf.mal, v)) m.push(`Die bruchfreie Gleichung ${bf.gleichung} entsteht nicht durch Malnehmen mit ${bf.mal}`);
        if (!a.anzeige) m.push('Bruchgleichung ohne Anzeige mit gestapelten Brüchen');
        else {
          const an = seiten(norm(a.anzeige)), gl = seiten(a.gleichung);
          if (!an || XS.some((p) => { const l = seite(gl[0], p, v), r = seite(gl[1], p, v); return l && r && (!gleich(l, seite(an[0], p, v)) || !gleich(r, seite(an[1], p, v))); })) m.push(`Anzeige ${a.anzeige} zeigt nicht ${a.gleichung}`);
          if (/\{[^{}]*\s[^{}]*\}/.test(a.anzeige)) m.push('Bruchterm mit Leerzeichen in der geschweiften Klammer');
        }
      } else {
        const mg = menge(a.gleichung, v);
        if (!mg) return ['Format: Gleichung lässt sich nicht lesen oder ist nicht linear'];
        if (mg.art !== 'eine') return ['Format: Die Gleichung hat nicht genau eine Lösung'];
        if (!gleich(x, mg.wert)) return [`Format: Lösung ${a.loesung} löst ${a.gleichung} nicht (Lösung ${alsText(mg.wert)})`];
      }
      if (!['kette', 'ergebnis'].includes(a.weg)) m.push(`unbekannter Weg ${a.weg}`);
      if (a.weg === 'kette' && a.niveau === 'F') m.push('auf F gibt es keine Umformungskette');
      if (a.weg === 'kette' && a.niveau === 'G' && !a.schritte && !a.bruch) m.push('auf G wählt das Kind die Umformung aus einer Liste (schritte)');
      if (a.schritte && (a.weg !== 'kette' || a.niveau !== 'G')) m.push('schritte nur in einer Kette auf G');
      for (const s of a.schritte ?? []) if (!/^[+−·:] ?\S/.test(s)) m.push(`Umformung „${s}“ beginnt nicht mit +, −, · oder :`);
      const zeigt = a.anzeige ?? a.gleichung;
      if (!a.aufstellen && !a.bild && !/^Im Heft:/.test(a.text) && !ohneLeer(a.text).includes(ohneLeer(zeigt)) && !(a.weg === 'kette' && a.bruch)) m.push('Die Gleichung steht nicht in der Aufgabe');
      if (a.zeichen) {
        if (a.weg !== 'ergebnis') m.push('Ungleichung: nur mit dem Weg „ergebnis“');
        const u = a.anzeige ? ungleichung(a.anzeige, v) : null;
        if (!u) m.push('Ungleichung: Die Anzeige ist keine lineare Ungleichung');
        else {
          if (ohneLeer(norm(a.anzeige)).replace(/[<>≤≥]/, '=') !== ohneLeer(a.gleichung)) m.push('Ungleichung: Die Gleichung ist nicht die Grenze der Anzeige');
          if (u.zeichen !== a.zeichen) m.push(`Ungleichung: Die Lösung ist ${v} ${u.zeichen} ${alsText(u.grenze)}, nicht ${v} ${a.zeichen} ${a.loesung}`);
          if (Boolean(a.gedreht) !== u.gedreht) m.push(`Ungleichung: gedreht ist ${u.gedreht}`);
        }
        for (const z of a.zeichenwahl ?? []) if (!UZ.includes(z)) m.push(`Ungleichung: unbekanntes Zeichen ${z}`);
        if (a.zeichenwahl && !a.zeichenwahl.includes(a.zeichen)) m.push('Ungleichung: Das richtige Zeichen fehlt in der Auswahl');
      } else if (a.gedreht != null || a.zeichenwahl) m.push('gedreht und zeichenwahl nur bei Ungleichungen');
      if (a.aufstellen) {
        const voll = seiten(`${a.aufstellen.vor ?? ''}${a.aufstellen.loesung}${a.aufstellen.nach ?? ''}`), gl = seiten(a.gleichung);
        if (!voll || G8(voll[0], gl[0]) !== true || G8(voll[1], gl[1]) !== true) m.push(`Aufstellen: ${a.aufstellen.vor ?? ''}${a.aufstellen.loesung}${a.aufstellen.nach ?? ''} ist nicht ${a.gleichung}`);
        if (a.weg === 'kette') m.push('Aufstellen: Die Kette würde die Gleichung verraten, nur „x = …“');
        for (const v2 of variablenIn(a.aufstellen.loesung)) if (!(a.aufstellen.variablen ?? ['x']).includes(v2)) m.push(`Aufstellen: Variable ${v2} hat keine Taste`);
        for (const f of a.aufstellen.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (G8(f.wert, a.aufstellen.loesung) !== false) m.push(`Aufstellen: typischer Fehler ${f.wert} ist kein anderer Term`); }
      }
      // Teile vor der Rechnung: „x darf nicht … sein“ und der Hauptnenner.
      const sperre = a.bruch ? verboten(a.gleichung, v) : [];
      const zahlenIn = (text) => [...String(text).matchAll(/−?\d+(?:,\d+)?(?:⁄\d+)?/g)].map((z) => zahl(z[0]));
      const gleicheListe = (p, q) => p.length === q.length && p.every((x) => q.some((y) => gleich(x, y)));
      for (const [i, t] of (a.vorab ?? []).entries()) {
        const name = `Vorab-Teil ${i + 1}`;
        if (!a.bruch) { m.push('Vorab-Teile gibt es nur bei Bruchgleichungen'); break; }
        if (!t.text || !['wahl', 'zahl', 'term'].includes(t.art)) { m.push(`${name}: Text oder Art fehlt`); continue; }
        const hn = /Hauptnenner/.test(t.text), aus = /darf|Definitionsmenge/.test(t.text), bf = finde(a, 'bruchfrei');
        if (hn === aus) { m.push(`${name}: fragt weder nach dem Hauptnenner noch nach der ausgeschlossenen Zahl`); continue; }
        if (t.art === 'wahl') {
          m.push(...wahlMaengel(t, name, a, fv));
          for (const o of t.optionen ?? []) {
            const passt = hn ? G8(o.text, bf?.mal) === true : gleicheListe(zahlenIn(o.text.replace(/ℚ/g, '')), sperre);
            if (passt !== o.richtig) m.push(`${name}: Antwort „${o.text}“ ist falsch eingestuft`);
          }
        } else if (t.art === 'zahl') {
          if (hn) { m.push(`${name}: Der Hauptnenner ist ein Term oder eine Auswahl`); continue; }
          if (sperre.length !== 1 || !gleich(Z8(t.loesung), sperre[0])) m.push(`${name}: ausgeschlossen ist ${sperre.map(alsText).join(' und ')}, nicht ${t.loesung}`);
          m.push(...zahlFehler(t.typischeFehler, t.loesung, fv));
        } else {
          if (!hn || G8(t.loesung, bf?.mal) !== true) m.push(`${name}: ${t.loesung} ist nicht der Hauptnenner ${bf?.mal}`);
          for (const f of t.typischeFehler ?? []) { if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`); if (G8(f.wert, t.loesung) !== false) m.push(`${name}: typischer Fehler ${f.wert} ist kein anderer Term`); }
        }
      }
      if (a.bruch && sperre.some((s) => gleich(s, x))) m.push('Die Lösung ist für x ausgeschlossen');
      if (a.fuer) m.push(...wahlMaengel(a.fuer, 'x steht für', a, fv));
      if (a.antwort) {
        m.push(...wahlMaengel(a.antwort, 'Antwortsatz', a, fv));
        const r = a.antwort.optionen.find((o) => o.richtig), soll = finde(a, 'antwort');
        if (!soll) m.push('Antwortsatz ohne Nachweis');
        else if (soll.term) {
          const w = E8(soll.term, { [v]: x }), nennt = (text) => [...String(text).matchAll(/−?\d+(?:,\d+|⁄\d+)?/g)].some((z) => gleich(zahl(z[0]), w));
          if (!w || !nennt(r?.text)) m.push(`Antwortsatz nennt nicht ${soll.term} = ${w ? alsText(w) : '?'}`);
          for (const o of a.antwort.optionen.filter((y) => !y.richtig)) if (w && nennt(o.text)) m.push(`falscher Antwortsatz „${o.text}“ nennt die richtige Zahl`);
        }
      }
      m.push(...zahlFehler(a.typischeFehler, a.loesung, fv, (z) => !loest(a.gleichung, z, v)));
      break;
    }
    case 'zahl':
      if (!Z8(a.loesung)) return ['Format: Lösung ist keine Zahl'];
      m.push(...zahlFehler(a.typischeFehler, a.loesung, fv));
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
      for (const [n, l] of Object.entries(a.luecken ?? {})) { if (!Z8(l.loesung)) m.push(`Lücke ${n}: keine Zahl`); m.push(...zahlFehler(l.typischeFehler, l.loesung, fv)); }
      if (a.format === 'tabelle' && a.tabelle?.art !== 'werte') m.push('Tabelle ist keine Wertetabelle');
      break;
    }
    case 'zuordnen':
      if ((a.paare ?? []).length < 3 || new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Zuordnen: mindestens drei Paare, nichts doppelt');
      break;
    case 'sachaufgabe':
      if ((a.teile ?? []).length < 2) m.push('Sachaufgabe mit weniger als zwei Teilen');
      for (const t of a.teile ?? []) { if (t.optionen) { m.push(...wahlMaengel(t, 'Teil', a, fv)); continue; } if (!Z8(t.loesung)) m.push('Teil: Lösung ist keine Zahl'); m.push(...zahlFehler(t.typischeFehler, t.loesung, fv)); }
      break;
    default: return [`Format ${a.format} gibt es in Klasse 8 Kapitel 1 nicht`];
  }
  return m;
}

// ---------- Bilder ----------
export const term8HatBild = (a) => Boolean(a.bild) || a.tabelle?.art === 'werte' || Boolean(a.daten);
const feldTerm = (t) => `(${t})`;
// Der Term, den ein Bild zeigt. Termfeld: Höhe mal Breite, also (Summe links) · (Summe oben).
export function bildTerm8(b) {
  if (!b) return null;
  if (b.art === 'termfeld') return `(${b.links.map(feldTerm).join(' + ')}) · (${b.oben.map(feldTerm).join(' + ')})`;
  return bildTerm(b);
}
function bildMaengel(b, a) {
  const m = [];
  if (b.art === 'termfeld') {
    // Eine Seite darf „?“ sein, wenn die Fläche im Feld steht (Teilen: Wie breit ist das Feld?).
    for (const liste of [b.oben, b.links]) if (!Array.isArray(liste) || liste.length < 1 || liste.length > 3 || liste.some((t) => typeof t !== 'string' || (t !== '?' && G8(t, t) == null))) return ['Termfeld: oben und links je ein bis drei Terme'];
    if ([...b.oben, ...b.links].includes('?') && !b.zellen) m.push('Termfeld: Eine gesuchte Seite braucht die Flächen in den Feldern');
    if (b.oben.length * b.links.length < 2) m.push('Termfeld: mindestens zwei Felder');
    if (b.zellen) {
      if (b.zellen.length !== b.links.length || b.zellen.some((z) => z.length !== b.oben.length)) return ['Termfeld: Die Zellen passen nicht zu den Seiten'];
      b.zellen.forEach((zeile, i) => zeile.forEach((z, j) => { if (z && z !== '?' && b.links[i] !== '?' && b.oben[j] !== '?' && G8(z, `(${b.links[i]}) · (${b.oben[j]})`) !== true) m.push(`Termfeld: Feld „${z}“ ist nicht ${b.links[i]} · ${b.oben[j]}`); }));
    }
    return m;
  }
  if (b.art === 'ungleichungsbild') {
    if (![b.von, b.bis, b.grenze].every(Number.isInteger) || !(b.von < b.grenze && b.grenze < b.bis) || b.bis - b.von > 14 || b.bis - b.von < 6) m.push('Ungleichungsbild: ganze Zahlen, die Grenze liegt innen, 6 bis 14 Schritte');
    if (!['links', 'rechts'].includes(b.richtung) || typeof b.voll !== 'boolean') m.push('Ungleichungsbild: Richtung links oder rechts, voll wahr oder falsch');
    return m;
  }
  if (b.art === 'gleichungswaage') return waageMaengel(b, a);
  return termBildMaengel(b);
}

// ---------- Sprache ----------
// Fragerunde mit Nils (2026-12-01): F mit einer Variable und natürlichen Zahlen, G wie KV 16/17 (ganze Zahlen, auch zwei Variablen),
// Dezimalzahlen ab M, Brüche als Vorzahlen nur E. „Definitionsmenge“ und D = … ab M, „Lösungsmenge“ und L = {…} kommen nicht vor.
export function term8SprachMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  const texte = [a.text, a.anzeige ?? a.gleichung, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.teile ?? []).flatMap((t) => [t.text, ...(t.optionen ?? []).map((o) => o.text)]),
    ...(a.vorab ?? []).flatMap((t) => [t.text, t.vor, ...(t.optionen ?? []).map((o) => o.text)]), ...(a.fuer?.optionen ?? []).map((o) => o.text), ...(a.antwort?.optionen ?? []).map((o) => o.text), ...(a.schritte ?? []),
    ...Object.values(a.hilfen ?? {}), ...(a.format === 'term' ? [a.loesung] : [])].filter(Boolean);
  const alle = texte.join('\n'), ohneBruchterm = alle.replace(/\{[^{}]*\}/g, 'B');
  if (/Lösungsmenge|L = \{/.test(alle)) m.push('„Lösungsmenge“ und „L = {…}“ kommen nicht vor');
  if (/Koeffizient/i.test(alle)) m.push('„Koeffizient“ kommt nicht vor (Zahl vor der Variable)');
  if (/Trapez|Zins|Radius|Kreisfläche|Kreisumfang/.test(alle)) m.push('Trapez, Zinsen und Kreis kommen erst in ihren eigenen Kapiteln');
  if (stufe <= 1 && /umstell|umgestellt|Produktgleichheit|Definitionsmenge/i.test(alle)) m.push('„umstellen“, „Definitionsmenge“ und „Produktgleichheit“ gibt es erst ab M');
  if (stufe <= 2 && /Scheinlösung/.test(alle)) m.push('„Scheinlösung“ gibt es nur auf E');
  if (stufe === 0 && !a.bild && !a.daten && !a.tabelle) m.push('auf F hat jede Aufgabe ein Bild oder eine Tabelle');
  if (stufe <= 1 && /D = |ℚ/.test(alle)) m.push('D = ℚ \\ {…} gibt es erst ab M');
  if (stufe === 0 && /\(−|[=+·:<>≤≥] −\d|^−\d|\| −\d/m.test(ohneBruchterm)) m.push('auf F gibt es keine negativen Zahlen');
  if (stufe === 0 && /(?<![a-zäöüßA-ZÄÖÜ])(?!([a-z])\1)[a-z]{2}(?![a-zäöüßA-ZÄÖÜ²])/.test(ohneBruchterm.replace(/\b(?:ab|am|an|da|du|er|es|im|in|ja|je|ob|so|um|wo|zu|cm|mm|dm|km|kg|ct|ml)\b/g, ''))) m.push('auf F stehen keine zwei Variablen nebeneinander');
  if (stufe <= 1 && /\d,\d/.test(alle.replace(/\d+,\d{2} €/g, ''))) m.push('Dezimalzahlen gibt es erst ab M');
  if (stufe <= 2 && /\d⁄\d+(?: · )?[a-z(]/.test(ohneBruchterm)) m.push('Brüche als Vorzahlen gibt es nur auf E');
  if (stufe <= 1 && /\d⁄\d/.test(ohneBruchterm)) m.push('Brüche als Zahlen gibt es erst ab M');
  if (stufe <= 2 && /³/.test(alle.replace(/(?:cm|mm|dm|m|km)³/g, ''))) m.push('x³ gibt es nur auf E');
  if (/\{[^{}]*\s[^{}]*\}/.test(alle.replace(/\{\{\w+\}\}/g, '').replace(/ℚ \\ \{[^{}]*\}/g, ''))) m.push('Bruchterm mit Leerzeichen in der geschweiften Klammer');
  if (/\d\s?\*|\//.test(alle.replace(/km\/h|m\/s/g, ''))) m.push('Rechenzeichen: · und : statt * und /');
  return m;
}

// ---------- Nachweis ----------
const polaritaet = (text) => (/^(Die Umformung stimmt nicht|Die Rechnung stimmt nicht|Die Aussage stimmt nicht|Stimmt nicht|Nein|Falsch)\b/.test(text) ? false : /^(Die Umformung stimmt|Die Rechnung stimmt|Die Aussage stimmt|Stimmt|Ja|Richtig)\b/.test(text) ? true : null);
const belegungAus = (e) => Object.fromEntries(Object.entries(e ?? {}).map(([k, v]) => [k, Z8(v)]));
const termIn = (text) => { const g = String(text).replace(/[.!]$/, '').match(/\b(?:ist|wäre|heißt|lautet|bleibt) ([^A-ZÄÖÜ]*)$/); return g && G8(g[1], g[1]) != null ? g[1].trim() : null; };
// Was eine Antwort über die Lösung sagt: eine Zahl („7“, „x = 7“), „keine Lösung“ oder „jede Zahl“.
function aussage(text) {
  const t = String(text).replace(/[.!]$/, '').trim();
  if (/^(?:Keine Zahl|Keine Lösung|Es gibt keine Lösung|Die Gleichung hat keine Lösung)/.test(t)) return { art: 'keine' };
  if (/^(?:Jede Zahl|Alle Zahlen)/.test(t)) return { art: 'alle' };
  const z = zahl(t.replace(/^[a-z] = /, ''));
  return z ? { art: 'eine', wert: z } : null;
}
const gleicheMenge = (a, b) => Boolean(a && b) && a.art === b.art && (a.art !== 'eine' || gleich(a.wert, b.wert));
const fuellen = (a) => String(a.text).replace(/\{\{(\w+)\}\}/g, (_, k) => zahlText(a.luecken?.[k]?.loesung ?? '?'));

function nachweisMaengel(a) {
  const m = [], n = a.nachweis;
  if (!Array.isArray(n) || !n.length) return ['Nachweis fehlt'];
  const arten = new Set(n.map((e) => (typeof e === 'string' ? 'rechnung' : e?.art)));
  const sichtbar = ohneLeer([a.text, a.anzeige, ...(a.optionen ?? []).map((o) => o.text), ...(a.teile ?? []).map((t) => t.text), ...(a.bild ? [JSON.stringify(a.bild)] : []), ...(a.daten ? [JSON.stringify(a.daten)] : [])].join('\n'));
  const steht = (s) => sichtbar.includes(ohneLeer(s));
  const luecke = (k) => Z8(a.luecken?.[k]?.loesung), teilWert = (i) => Z8(a.teile?.[i]?.loesung);
  let letzter = null;
  const BEKANNT = ['frei', 'term', 'formel', 'gleichwertig', 'umformung', 'aussagen', 'loesung', 'einsetzen', 'passend', 'glumformung', 'ungleichung', 'bildwahl', 'bildzahlen', 'zahlwahl',
    'ungleichungzahlen', 'luecken', 'wert', 'wertetabelle', 'paare', 'glpaare', 'bruchfrei', 'antwort', 'waage', 'bruchloesung', 'verboten'];
  for (const e of n) {
    if (typeof e === 'string') {
      const s = e.split(' = ');
      if (s.length < 2 || !s.slice(1).every((x) => G8(s[0], x) === true)) m.push(`Gleichung im Nachweis stimmt nicht: ${e}`);
      letzter = s.at(-1);
      continue;
    }
    if (!BEKANNT.includes(e?.art)) { m.push(`unbekannter Nachweis ${JSON.stringify(e)}`); continue; }
    switch (e.art) {
      case 'frei': if (!e.grund) m.push('freier Nachweis ohne Grund'); break;
      case 'term': {
        if (e.aus === 'bild') { const u = bildTerm8(a.bild); if (!u || G8(u, u) == null) m.push('Nachweis Bild: Das Bild zeigt keinen Term'); else letzter = u; }
        else { if (!e.verdeckt && !steht(e.aus)) m.push(`Nachweis: Der Term ${e.aus} steht nicht in der Aufgabe`); letzter = e.aus; }
        break;
      }
      case 'wert': {
        // Der Wert eines Terms (mit eingesetzten Zahlen) steht in einer Lücke, in einem Teil oder ist die Lösung.
        const w = E8(e.term, belegungAus(e.fuer));
        if (!w) { m.push(`Wert: ${e.term} lässt sich nicht berechnen`); break; }
        const ist = e.luecke ? luecke(e.luecke) : e.teil != null ? teilWert(e.teil) : a.format === 'zahl' ? Z8(a.loesung) : null;
        if (!gleich(ist, w)) m.push(`Wert: ${e.term} ist ${alsText(w)}${e.luecke ? `, in Lücke ${e.luecke} steht ${a.luecken?.[e.luecke]?.loesung}` : ''}`);
        break;
      }
      case 'loesung': {
        const mg = menge(norm(e.gleichung), e.variable ?? 'x');
        if (!mg) { m.push(`Lösung: ${e.gleichung} ist nicht lesbar oder nicht linear`); break; }
        if (!e.verdeckt && !steht(e.gleichung) && !a.bild) m.push(`Lösung: ${e.gleichung} steht nicht in der Aufgabe`);
        if (e.luecke) { if (mg.art !== 'eine' || !gleich(luecke(e.luecke), mg.wert)) m.push(`Lücke ${e.luecke} ist nicht die Lösung von ${e.gleichung}`); }
        else if (e.teil != null) { if (mg.art !== 'eine' || !gleich(teilWert(e.teil), mg.wert)) m.push(`Teil ${e.teil + 1} ist nicht die Lösung von ${e.gleichung}`); }
        else if (a.format === 'zahl') { if (mg.art !== 'eine' || !gleich(Z8(a.loesung), mg.wert)) m.push(`Lösung ${a.loesung} löst ${e.gleichung} nicht`); }
        else if (a.format === 'auswahl') for (const o of a.optionen) { const s = aussage(o.text); if (!s) { m.push(`Antwort „${o.text}“ sagt nichts über die Lösung`); continue; } if (gleicheMenge(s, mg) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'bruchloesung': {
        // Bruchgleichung als Auswahl oder Lücke: Die bruchfreie Gleichung liefert einen Kandidaten. Ist er ausgeschlossen, gibt es keine Lösung.
        const mg = menge(e.bruchfrei), sperre = verboten(e.gleichung);
        if (mg?.art !== 'eine' || !bruchfreiPasst(e.gleichung, e.bruchfrei, e.mal)) { m.push(`Bruchgleichung: ${e.bruchfrei} entsteht nicht aus ${e.gleichung} durch Malnehmen mit ${e.mal}`); break; }
        const echt = sperre.some((s) => gleich(s, mg.wert)) ? { art: 'keine' } : { art: 'eine', wert: mg.wert };
        if (echt.art === 'eine' && !loest(e.gleichung, mg.wert)) m.push('Bruchgleichung: Der Kandidat löst die Gleichung nicht');
        if (e.luecke) { if (echt.art !== 'eine' || !gleich(luecke(e.luecke), echt.wert)) m.push(`Lücke ${e.luecke} ist nicht die Lösung von ${e.gleichung}`); }
        else if (a.format === 'zahl') { if (echt.art !== 'eine' || !gleich(Z8(a.loesung), echt.wert)) m.push(`Lösung ${a.loesung} löst ${e.gleichung} nicht`); }
        else for (const o of a.optionen ?? []) { const s = aussage(o.text.replace(/^(?:Keine Lösung)[^.]*/, 'Keine Lösung')); if (!s) { m.push(`Antwort „${o.text}“ sagt nichts über die Lösung`); continue; } if (gleicheMenge(s, echt) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'verboten': {
        // Die ausgeschlossene Zahl: in einer Lücke, als Lösung oder als Auswahl („x darf nicht 0 sein.“).
        const sperre = verboten(e.gleichung);
        if (!sperre.length) { m.push(`${e.gleichung} schließt keine Zahl aus`); break; }
        const zahlenIn = (text) => [...String(text).replace(/ℚ/g, '').matchAll(/−?\d+(?:,\d+)?(?:⁄\d+)?/g)].map((z) => zahl(z[0]));
        const passt = (liste) => liste.length === sperre.length && liste.every((x) => sperre.some((y) => gleich(x, y)));
        if (e.luecke) { if (!passt([luecke(e.luecke)])) m.push(`Lücke ${e.luecke}: ausgeschlossen ist ${sperre.map(alsText).join(' und ')}`); }
        else if (a.format === 'zahl') { if (!passt([Z8(a.loesung)])) m.push(`ausgeschlossen ist ${sperre.map(alsText).join(' und ')}`); }
        else for (const o of a.optionen ?? []) if (passt(zahlenIn(o.text)) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`);
        break;
      }
      case 'einsetzen': {
        if (e.term) {
          const w = E8(e.term, belegungAus(e.fuer));
          if (!w) { m.push(`Einsetzen: ${e.term} lässt sich nicht berechnen`); break; }
          if (!e.verdeckt && !steht(e.term)) m.push(`Einsetzen: Der Term ${e.term} steht nicht in der Aufgabe`);
          letzter = alsText(w);
          break;
        }
        const x = Z8(e.x), ok = x && loest(e.gleichung, x, e.variable ?? 'x');
        if (!x || !seiten(e.gleichung)) { m.push('Einsetzen: Gleichung oder Zahl nicht lesbar'); break; }
        if (!e.verdeckt && !steht(e.gleichung)) m.push(`Einsetzen: ${e.gleichung} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const p = polaritaet(o.text); if (p == null) m.push(`Antwort ohne Ja oder Nein: ${o.text}`); else if ((p === ok) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'passend': {
        const x = Z8(e.x);
        for (const o of a.optionen ?? []) { const mg = menge(norm(o.text.replace(/[.]$/, ''))); if (!mg) { m.push(`Antwort „${o.text}“ ist keine Gleichung`); continue; } const ist = mg.art === 'eine' && gleich(mg.wert, x); if (ist !== o.richtig) m.push(`Gleichung „${o.text}“ ${ist ? 'hat' : 'hat nicht'} die Lösung ${e.x}, ist aber ${o.richtig ? 'richtig' : 'falsch'} eingestuft`); }
        break;
      }
      case 'glumformung': {
        const a1 = menge(norm(e.von)), a2 = menge(norm(e.nach));
        if (!a1 || !a2) { m.push('Umformung nicht lesbar'); break; }
        const stimmt = gleicheMenge(a1, a2);
        if (!steht(e.nach) && !e.verdeckt) m.push(`Umformung: ${e.nach} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const p = polaritaet(o.text); if (p == null) { m.push(`Antwort ohne Urteil: ${o.text}`); continue; }
          const richtigIst = o.text.match(/(?:Richtig ist|richtig wäre) (.+ = [^.]+)\.?$/)?.[1];
          const tOk = !richtigIst || gleicheMenge(menge(norm(richtigIst)), a1);
          if ((p === stimmt && tOk) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'ungleichung': {
        const u = ungleichung(e.ungl, e.variable ?? 'x');
        if (!u) { m.push(`Ungleichung ${e.ungl} ist nicht lesbar`); break; }
        if (!e.verdeckt && !steht(e.ungl)) m.push(`Ungleichung ${e.ungl} steht nicht in der Aufgabe`);
        if (e.luecke) { if (!gleich(luecke(e.luecke), u.grenze)) m.push(`Lücke ${e.luecke} ist nicht die Grenze ${alsText(u.grenze)}`); }
        else if (a.format === 'auswahl') for (const o of a.optionen) { const s = einfach(o.text, e.variable ?? 'x'); if (!s) { m.push(`Antwort „${o.text}“ ist keine Ungleichung der Form x < 4`); continue; } if (gleicheUngl(s, u) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        if (e.bild && !gleicheUngl(bildUngleichung(a.bild), u)) m.push('Das Bild zeigt nicht die Lösung der Ungleichung');
        break;
      }
      case 'ungleichungzahlen': {
        const u = ungleichung(e.ungl) ?? einfach(e.ungl);
        if (!u) { m.push(`Ungleichung ${e.ungl} ist nicht lesbar`); break; }
        if (!e.verdeckt && !steht(e.ungl)) m.push(`Ungleichung ${e.ungl} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const z = zahl(o.text); if (!z) { m.push(`Antwort „${o.text}“ ist keine Zahl`); continue; } if (erfuellt(z, u) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'bildwahl': {
        if (a.bild?.art !== 'ungleichungsbild') { m.push('Bildwahl ohne Ungleichungsbild'); break; }
        const u = bildUngleichung(a.bild);
        for (const o of a.optionen ?? []) { const s = einfach(o.text); if (!s) { m.push(`Antwort „${o.text}“ ist keine Ungleichung der Form x < 4`); continue; } if (gleicheUngl(s, u) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'bildzahlen': {
        if (a.bild?.art !== 'ungleichungsbild') { m.push('Bildzahlen ohne Ungleichungsbild'); break; }
        const u = bildUngleichung(a.bild);
        for (const o of a.optionen ?? []) { const z = zahl(o.text); if (!z) { m.push(`Antwort „${o.text}“ ist keine Zahl`); continue; } if (erfuellt(z, u) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`); }
        break;
      }
      case 'zahlwahl': {
        const w = E8(e.term, belegungAus(e.fuer));
        if (!w) { m.push(`Zahlwahl: ${e.term} lässt sich nicht berechnen`); break; }
        if (!e.verdeckt && !steht(e.term)) m.push(`Zahlwahl: ${e.term} steht nicht in der Aufgabe`);
        for (const o of a.optionen ?? []) { const z = zahl(o.text.replace(/ (?:€|cm²|cm³|cm|m²|m³|m|km|kg|l|km\/h|h|%)$/, '')); if (!z) { m.push(`Antwort „${o.text}“ ist keine Zahl`); continue; } if (gleich(z, w) !== o.richtig) m.push(`Antwort „${o.text}“: Wert und Kennzeichen passen nicht zusammen`); }
        break;
      }
      default:
    }
  }
  if (m.length) return m;
  switch (a.format) {
    case 'term': {
      const f = n.find((e) => e?.art === 'formel');
      if (f) {
        if (!steht(f.gleichung)) m.push(`Formel ${f.gleichung} steht nicht in der Aufgabe`);
        if (formelLoest(f.gleichung, f.nach, a.loesung) !== true) m.push(`Lösung ${a.loesung} stellt ${f.gleichung} nicht nach ${f.nach} um`);
        break;
      }
      if (arten.has('frei') && !letzter) break;
      if (!letzter) m.push('Term ohne Ausgangsterm im Nachweis');
      else if (G8(letzter, a.loesung) !== true) m.push(`Lösung ${a.loesung} ist nicht gleichwertig zu ${letzter}`);
      break;
    }
    case 'zahl': {
      if (arten.has('wert') || arten.has('loesung') || arten.has('bruchloesung') || arten.has('verboten') || (arten.has('frei') && !letzter)) break;
      if (!letzter || !gleich(E8(letzter), Z8(a.loesung))) m.push(`Lösung ${a.loesung} ist nicht das Ergebnis des Nachweises (${letzter})`);
      break;
    }
    case 'sachaufgabe': {
      a.teile.forEach((t, i) => { if (!t.optionen && !n.some((e) => ['wert', 'loesung'].includes(e?.art) && e.teil === i) && !arten.has('frei')) m.push(`Teil ${i + 1} ohne Nachweis`); });
      break;
    }
    case 'luecken': {
      if (arten.has('frei') && arten.size === 1) break;
      const einzeln = n.filter((e) => ['wert', 'loesung', 'bruchloesung', 'verboten', 'ungleichung'].includes(e?.art) && e.luecke).map((e) => e.luecke);
      const lu = n.find((e) => e?.art === 'luecken');
      if (!lu) { for (const k of Object.keys(a.luecken)) if (!einzeln.includes(k) && !arten.has('frei')) m.push(`Lücke ${k} ohne Nachweis`); break; }
      const fest = lu.fuer ? belegungAus(lu.fuer) : null;
      const g = fuellen(a).split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt/.test(z)).flatMap((z) => tGleichungen(z, fest));
      if (!g.length) m.push('ausgefüllter Lückentext enthält keine Gleichung');
      for (const x of g) if (!x.ok) m.push(`ausgefüllter Lückentext: ${x.ganz} stimmt nicht`);
      break;
    }
    case 'tabelle': {
      const w = n.find((e) => e?.art === 'wertetabelle');
      if (!w) { m.push('Wertetabelle ohne Nachweis'); break; }
      const [oben, unten] = a.tabelle.zeilen, v = variablenIn(w.term);
      if (v.length !== 1) { m.push('Wertetabelle: genau eine Variable'); break; }
      if (!steht(w.term) && ohneLeer(unten[0]) !== ohneLeer(w.term)) m.push(`Wertetabelle: Der Term ${w.term} steht nicht in der Aufgabe`);
      const zelle = (c) => (typeof c === 'object' ? zahlText(a.luecken[c.luecke].loesung) : String(c));
      for (let i = 1; i < oben.length; i++) { const x = zahl(zelle(oben[i])), y = zahl(zelle(unten[i])); if (!x || !y || !gleich(E8(w.term, { [v[0]]: x }), y)) m.push(`Wertetabelle: Spalte ${i} stimmt nicht (${zelle(oben[i])} → ${zelle(unten[i])})`); }
      break;
    }
    case 'auswahl': {
      const gw = n.find((e) => e?.art === 'gleichwertig'), um = n.find((e) => e?.art === 'umformung');
      if (gw) {
        const aus = gw.zu === 'bild' ? bildTerm8(a.bild) : gw.zu;
        if (!aus) { m.push('gleichwertig: Ausgangsterm fehlt'); break; }
        if (gw.zu !== 'bild' && !gw.verdeckt && !steht(gw.zu)) m.push(`gleichwertig: ${gw.zu} steht nicht in der Aufgabe`);
        for (const o of a.optionen) {
          const t = o.text.includes(' = ') ? o.text.split(' = ').at(-1) : o.text, g = G8(t, aus);
          if (g == null) { m.push(`Antwort „${o.text}“ ist kein Term`); continue; }
          // `fertig`: Nur der fertig vereinfachte Term zählt. `produkt`: Nur ein Produkt zählt (Faktorisieren).
          const form = gw.fertig ? !fertigMangel(t) : gw.produkt ? !produktMangel(t) : true;
          if ((g && form) !== o.richtig) m.push(`Antwort „${o.text}“: ${g ? 'gleichwertig' : 'nicht gleichwertig'}${form ? '' : ', falsche Form'}, aber ${o.richtig ? 'richtig' : 'falsch'} eingestuft`);
        }
      } else if (um) {
        const stimmt = G8(um.von, um.nach);
        if (stimmt == null) { m.push('Umformung lässt sich nicht lesen'); break; }
        for (const s of um.verdeckt ? [um.nach] : [um.von, um.nach]) if (!ohneLeer(a.text).includes(ohneLeer(s))) m.push(`Umformung: ${s} steht nicht in der Aufgabe`);
        for (const o of a.optionen) {
          const p = polaritaet(o.text);
          if (p == null) { m.push(`Antwort ohne Urteil: ${o.text}`); continue; }
          const t = p === false ? termIn(o.text) : null, tOk = t == null || G8(t, um.von) === true;
          if ((p === stimmt && tOk) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`);
        }
      } else if (arten.has('aussagen')) {
        for (const o of a.optionen) { const g = tGleichungen(o.text); if (g.length !== 1 || g[0].ganz !== o.text.replace(/[.!]$/, '')) { m.push(`Aussage „${o.text}“ ist keine Gleichung`); continue; } if (g[0].ok !== o.richtig) m.push(`Aussage „${o.text}“ ist falsch eingestuft`); }
      } else if (![...arten].some((x) => ['frei', 'loesung', 'einsetzen', 'passend', 'glumformung', 'ungleichung', 'bildwahl', 'bildzahlen', 'zahlwahl', 'ungleichungzahlen', 'bruchloesung', 'verboten'].includes(x))) m.push('Auswahl ohne passenden Nachweis');
      break;
    }
    case 'zuordnen': {
      if (arten.has('glpaare')) {
        for (const p of a.paare) for (const q of a.paare) { const mg = menge(norm(p.links)), s = aussage(q.rechts); if (!mg || !s) { m.push(`Paar ${p.links} → ${q.rechts} lässt sich nicht lesen`); continue; } if (gleicheMenge(mg, s) !== (p === q)) m.push(`Paar ${p.links} → ${q.rechts}: ${p === q ? 'passt nicht' : 'passt auch'}`); }
        break;
      }
      if (!arten.has('paare')) { if (!arten.has('frei')) m.push('Zuordnen ohne Nachweis'); break; }
      for (const p of a.paare) for (const q of a.paare) { const g = G8(p.links, q.rechts); if (g == null) { m.push(`Paar ${p.links} → ${q.rechts} lässt sich nicht lesen`); continue; } if (g !== (p === q)) m.push(`Paar ${p.links} → ${q.rechts}: ${g ? 'gleichwertig' : 'nicht gleichwertig'}`); }
      break;
    }
    default:
  }
  return m;
}

// Lernziele, in denen Terme umgeformt werden: Dort ist jede Gleichung mit Variablen eine Behauptung, die für alle Zahlen stimmen muss.
export const istTerm8Umformen = (id) => /^8\.1\.(?:[1-4]|X[12])(?:-|$)/.test(id);

export function pruefeTerm8Aufgabe(a, fehlvorstellungen) {
  const m = formatMaengel(a, fehlvorstellungen);
  if (m.some((x) => /^Format/.test(x))) return m;
  m.push(...term8SprachMaengel(a));
  if (a.bild) m.push(...bildMaengel(a.bild, a).map((x) => `Bild: ${x}`));
  if (m.some((x) => /^Bild: /.test(x))) return m;
  // Rechnungen im Auftrag und in den Antworten stimmen, außer sie werden jemandem zugeschrieben („Paul rechnet: …“) oder haben eine Lücke.
  // In den Lernzielen zum Umformen gilt das auch für Gleichungen mit Variablen, sonst nur für Rechnungen ohne Variable.
  const umformen = istTerm8Umformen(a.lernziel) && a.format !== 'gleichung' && !['loesung', 'einsetzen', 'passend', 'glumformung'].some((x) => (a.nachweis ?? []).some((e) => e?.art === x));
  const zeilen = [...(a.format === 'luecken' ? [] : a.text.split('\n')), ...(umformen ? [] : (a.optionen ?? []).map((o) => o.text))];
  for (const zeile of zeilen.filter((z) => !/rechnet|behauptet|sagt|meint|schreibt|Probe von|Beurteile|Prüfe/.test(z))) for (const g of tGleichungen(zeile)) {
    if (!umformen && /[a-z]/.test(g.seiten.join(' '))) continue;
    if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  }
  m.push(...nachweisMaengel(a));
  return m;
}
