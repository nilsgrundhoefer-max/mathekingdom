// Prüfungen für Klasse 7, Kapitel 3 „Rechnen mit Termen“ (ADR 0061).
// Der Prüfer rechnet unabhängig von den Erzeugern und vom Dashboard: Das Dashboard vergleicht Terme als Polynome (src/schueler/term.js),
// der Prüfer setzt Zahlen ein. Zwei Terme gelten ihm als gleichwertig, wenn sie für sechs feste Belegungen der Variablen (auch negative Zahlen
// und Brüche) genau denselben Wert haben. Gerechnet wird mit Brüchen aus großen ganzen Zahlen, nie mit Kommazahlen des Rechners.
// tools/pruefe-pool.mjs ruft pruefeTermAufgabe für jede Aufgabe mit einem Lernziel 7.3.… auf.

// ---------- Rechnen mit Brüchen ----------
const ggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a || 1n; };
const R = (z, n = 1n) => { if (n < 0n) { z = -z; n = -n; } const g = ggt(z, n); return { z: z / g, n: n / g }; };
const plus = (a, b) => R(a.z * b.n + b.z * a.n, a.n * b.n);
const mal = (a, b) => R(a.z * b.z, a.n * b.n);
const gleich = (a, b) => Boolean(a && b) && a.z === b.z && a.n === b.n;
const zahl = (text) => { const m = String(text).replace(/[\s  ]/g, '').match(/^(−?)(\d+)(?:,(\d+))?$/); return m ? R(BigInt((m[1] ? '-' : '') + m[2] + (m[3] ?? '')), 10n ** BigInt((m[3] ?? '').length)) : null; };
export const alsText = (q) => { if (q.n === 1n) return String(q.z).replace('-', '−'); let n = q.n, st = 0; while (n % 10n === 0n) { n /= 10n; st++; } if (n !== 1n) return `${String(q.z).replace('-', '−')}⁄${q.n}`; const a = q.z < 0n ? -q.z : q.z; return `${q.z < 0n ? '−' : ''}${a / q.n},${String(a % q.n).padStart(st, '0')}`; };

// ---------- Term ausrechnen ----------
// Zeichen wie im Aufgabentext: Zahlen mit Komma, Kleinbuchstaben, + − · : ( ) ² ³. Ein Bruch „1⁄2“ ist eine Zahl (1⁄2x ist die Hälfte von x).
// Nebeneinander geschrieben (3x, 2(x + 1)) bindet stärker als · und :. Liefert null, wenn der Text kein Term ist oder eine Variable fehlt.
export function tWert(text, belegung = {}) {
  const t = String(text ?? '').replace(/[\s\u00a0\u202f]/g, '');
  const z = t.match(/\d+⁄\d+|\d+(?:,\d+)?|[a-zA-Z]|[+−·:()²³]/g) ?? [];
  if (!z.length || z.join('') !== t) return null;
  let i = 0;
  const basis = () => {
    const c = z[i];
    if (c === '(') { i++; const w = summe(); if (!w || z[i++] !== ')') return null; return w; }
    if (/^\d/.test(c ?? '')) { i++; if (c.includes('⁄')) { const [o, u] = c.split('⁄').map(BigInt); return u ? R(o, u) : null; } return zahl(c); }
    if (/^[a-zA-Z]$/.test(c ?? '')) { i++; return belegung[c] ?? null; }
    return null;
  };
  const potenz = () => { let b = basis(); while (b && (z[i] === '²' || z[i] === '³')) b = z[i++] === '²' ? mal(b, b) : mal(b, mal(b, b)); return b; };
  const neben = () => { let l = potenz(); while (l && /^[a-zA-Z(]$/.test(z[i] ?? '')) { const r = potenz(); if (!r) return null; l = mal(l, r); } if (l && /^\d/.test(z[i] ?? '')) return null; return l; };
  const faktor = () => { if (z[i] === '−') { i++; const a = neben(); return a && R(-a.z, a.n); } return neben(); };
  const produkt = () => {
    let l = faktor();
    while (l && (z[i] === '·' || z[i] === ':')) { const art = z[i++], r = faktor(); if (!r || (art === ':' && r.z === 0n)) return null; l = art === '·' ? mal(l, r) : mal(l, R(r.n, r.z)); }
    return l;
  };
  function summe() {
    let l = produkt();
    while (l && (z[i] === '+' || z[i] === '−')) { const art = z[i++], r = produkt(); if (!r) return null; l = plus(l, art === '+' ? r : R(-r.z, r.n)); }
    return l;
  }
  const w = summe();
  return w && i === z.length ? w : null;
}
// Sechs Belegungen: Jeder Buchstabe bekommt je Belegung eine andere Zahl, darunter negative Zahlen und Brüche.
const WERTE = [[2n, 1n], [-3n, 1n], [5n, 2n], [-7n, 3n], [11n, 1n], [1n, 4n], [-13n, 5n], [17n, 7n], [-2n, 9n], [19n, 1n], [-23n, 4n]];
// Großbuchstaben (Formeln in Klasse 8: A, V, G, W) sind eigene Variablen.
export const BELEGUNGEN = [0, 1, 2, 3, 4, 5].map((k) => Object.fromEntries([...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c, j) => [c, R(...WERTE[(j * (k + 1) + 3 * k) % WERTE.length])])));
// Gleichwertig: für alle Belegungen derselbe Wert. null, wenn sich einer der beiden Texte nicht als Term lesen lässt.
export function tGleich(a, b) {
  const wa = BELEGUNGEN.map((be) => tWert(a, be)), wb = BELEGUNGEN.map((be) => tWert(b, be));
  if (wa.some((w) => !w) || wb.some((w) => !w)) return null;
  return wa.every((w, i) => gleich(w, wb[i]));
}
const variablenIn = (text) => [...new Set(String(text).replace(/[^a-z]/g, '').split(''))].sort();

// ---------- Gleichungen in Texten ----------
// Eine Gleichung ist eine Folge von Wörtern aus Zahlen, Gliedern mit Variablen, Rechenzeichen und Klammern mit mindestens einem „=“.
// „x = 4“ und „u = 2a + 6“ benennen nur: Eine einzelne Variable ganz links, die sonst nicht vorkommt, zählt nicht mit.
const TERMWORT = /^\(*−?(?:\d+(?:[,⁄]\d+)?(?:[a-z][²³]?){0,3}|(?:[a-z][²³]?){1,3})\)*[²³]?$/;
const KEIN_TERM = /^(?:ab|am|an|da|du|er|es|im|in|ja|je|ob|so|um|wo|zu|aus|bei|das|der|die|ein|hat|ist|mal|mit|nur|und|von|vor|wie|zum|zur|den|dem|des|auf|für|als|nun|gib|ich|man|sie|wir|ihr|oft|nie|neu|rot|uns|was|wer|gut)$/;
const ZEICHEN = /^[=+−·:]$/;
// Mit `belegung` (Einsetzen: x = 4) gilt nur diese eine Belegung.
export function tGleichungen(text, belegung = null) {
  const liste = [];
  for (const zeile of String(text ?? '').split('\n')) {
    let lauf = [], offen = false;
    const ende = (danach) => {
      const w = lauf, lueckig = offen; lauf = []; offen = false;
      // Eine Gleichung mit Lücke (▢ oder {{a}}) lässt sich nicht nachrechnen.
      if (lueckig) return;
      while (w.length && ZEICHEN.test(w[0])) w.shift();
      while (w.length && ZEICHEN.test(w.at(-1))) w.pop();
      if (!w.includes('=')) return;
      const ganz = w.join(' ');
      let seiten = ganz.split(' = ');
      if (/^[a-zA-Z]$/.test(seiten[0]) && !seiten.slice(1).some((s) => variablenIn(s).includes(seiten[0]))) seiten = seiten.slice(1);
      if (seiten.length < 2) return;
      const urteile = seiten.slice(1).map((s) => (belegung ? gleich(tWert(seiten[0], belegung), tWert(s, belegung)) : tGleich(seiten[0], s)));
      liste.push({ ganz, seiten, groesse: true, ok: urteile.every((u) => u === true), danach });
    };
    for (const roh of zeile.split(' ')) {
      const m = roh.match(/^(.*?)([.,;:!?“]*)$/), wort = m[1], satz = m[2];
      // Ein Doppelpunkt allein ist das Geteiltzeichen.
      const istZeichen = ZEICHEN.test(roh), passt = istZeichen || (TERMWORT.test(wort) && !KEIN_TERM.test(wort) && !/[▢{]/.test(wort));
      if (/[▢{]/.test(wort) && lauf.length + 1) { offen = true; continue; }
      if (!passt) { ende(''); continue; }
      lauf.push(istZeichen ? roh : wort);
      if (!istZeichen && satz) ende(satz[0]);
    }
    ende('');
  }
  return liste;
}

// ---------- Form ----------
// Fertig vereinfacht, unabhängig vom Dashboard geprüft: keine Klammer, kein Mal- und Geteiltzeichen zwischen Zahlen, kein doppeltes Zeichen,
// jede Variablengruppe nur in einem Glied, die Zahl steht vorn, kein „1x“.
export function fertigMangel(text, mitMalpunkt = false) {
  const t = String(text).trim();
  if (/[()]/.test(t)) return 'enthält eine Klammer';
  if (/:/.test(t)) return 'enthält eine Division';
  const glieder = t.replace(/^−\s*/, '').split(/ [+−] /);
  if (t.split(/ [+−] /).length !== glieder.length) return 'Glieder nicht lesbar';
  const schluessel = [];
  for (const g of glieder) {
    const m = g.match(mitMalpunkt ? /^(\d+(?:,\d+)?)?(?: · )?((?:[a-z][²³]?)*)$/ : /^(\d+(?:,\d+)?)?((?:[a-z][²³]?)*)$/);
    if (!m || (!m[1] && !m[2])) return `Glied „${g}“ ist nicht fertig`;
    if (mitMalpunkt && m[1] && m[2] && !/ · /.test(g)) return `Glied „${g}“: auf F steht der Malpunkt`;
    const vars = m[2].replace(/[²³]/g, '').split('');
    if (new Set(vars).size !== vars.length) return `Glied „${g}“: Variable doppelt`;
    if (m[1] && m[2] && /^1(?:,0+)?$/.test(m[1])) return `Glied „${g}“: 1 vor der Variable`;
    if (m[1] && /^0(?:,0+)?$/.test(m[1])) return `Glied „${g}“ ist null`;
    schluessel.push(m[2].split(/(?=[a-z])/).sort().join(''));
  }
  if (new Set(schluessel).size !== schluessel.length) return 'gleichartige Glieder sind nicht zusammengefasst';
  return null;
}

// ---------- Format ----------
const MAX_OPTIONEN = { F: 3, G: 3, M: 4, E: 5 };
const lueckenNamen = (a) => [...String(a.text).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
const istZahl = (w) => (Number.isInteger(w) || (typeof w === 'string' && /^−?\d+,\d{1,3}$/.test(w)));
function fehlerMaengel(liste, loesung, fv) {
  const m = [], werte = (liste ?? []).map((f) => String(f.wert));
  if (new Set(werte).size !== werte.length) m.push('typischer Fehler doppelt');
  for (const f of liste ?? []) {
    if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
    if (String(f.wert) === String(loesung)) m.push('typischer Fehler ist gleich der Lösung');
    if (!istZahl(f.wert)) m.push(`typischer Fehler ${f.wert} ist keine Zahl`);
  }
  return m;
}
function formatMaengel(a, fv) {
  const m = [];
  switch (a.format) {
    case 'term': {
      if (typeof a.loesung !== 'string' || tGleich(a.loesung, a.loesung) == null) return ['Format: Lösung ist kein Term'];
      if (!Array.isArray(a.variablen) || !a.variablen.length || a.variablen.some((v) => !/^[a-z]$/.test(v))) m.push('Variablen fehlen');
      else for (const v of variablenIn(a.loesung)) if (!a.variablen.includes(v)) m.push(`Variable ${v} der Lösung hat keine Taste`);
      if (a.form && !['frei', 'ausgeklammert'].includes(a.form)) m.push(`unbekannte Form ${a.form}`);
      if (/[²³]/.test(a.loesung) && !a.hoch) m.push('Lösung mit Hochzahl, aber ohne die Taste ²');
      if (/³/.test(a.loesung) && a.hoch !== 3) m.push('Lösung mit ³, aber ohne die Taste ³');
      if (a.form !== 'ausgeklammert') { const x = fertigMangel(a.loesung, a.niveau === 'F'); if (x) m.push(`Lösung ist nicht fertig vereinfacht: ${x}`); }
      else if (!/^−?\d*[a-z]* ?·? ?\(.+\)$/.test(a.loesung)) m.push('ausgeklammerte Lösung hat nicht die Form Faktor mal Klammer');
      const werte = (a.typischeFehler ?? []).map((f) => f.wert);
      for (const f of a.typischeFehler ?? []) {
        if (!(f.fehlvorstellung in fv)) m.push(`unbekannte Fehlvorstellung ${f.fehlvorstellung}`);
        const g = tGleich(f.wert, a.loesung);
        if (g == null) m.push(`typischer Fehler ${f.wert} ist kein Term`); else if (g) m.push(`typischer Fehler ${f.wert} ist der Lösung gleichwertig`);
      }
      for (let i = 0; i < werte.length; i++) for (let j = i + 1; j < werte.length; j++) if (tGleich(werte[i], werte[j])) m.push(`typische Fehler ${werte[i]} und ${werte[j]} sind gleichwertig`);
      break;
    }
    case 'zahl':
      if (!istZahl(a.loesung)) return ['Format: Lösung ist keine Zahl'];
      m.push(...fehlerMaengel(a.typischeFehler, a.loesung, fv));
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
      for (const [n, l] of Object.entries(a.luecken ?? {})) { if (!istZahl(l.loesung)) m.push(`Lücke ${n}: keine Zahl`); m.push(...fehlerMaengel(l.typischeFehler, l.loesung, fv)); }
      if (a.format === 'tabelle' && a.tabelle?.art !== 'werte') m.push('Tabelle ist keine Wertetabelle');
      break;
    }
    case 'zuordnen':
      if ((a.paare ?? []).length < 3 || new Set(a.paare.map((p) => p.rechts)).size !== a.paare.length || new Set(a.paare.map((p) => p.links)).size !== a.paare.length) m.push('Zuordnen: mindestens drei Paare, nichts doppelt');
      break;
    case 'sachaufgabe':
      if ((a.teile ?? []).length < 2) m.push('Sachaufgabe mit weniger als zwei Teilen');
      for (const t of a.teile ?? []) { if (t.optionen) continue; if (!istZahl(t.loesung)) m.push('Teil: Lösung ist keine Zahl'); m.push(...fehlerMaengel(t.typischeFehler, t.loesung, fv)); }
      break;
    default: return [`Format ${a.format} gibt es in Kapitel 3 nicht`];
  }
  return m;
}

// ---------- Bilder ----------
const BILDER = ['streckenbild', 'rechteckbild', 'plattenrand', 'variablenfigur'];
export const termHatBild = (a) => Boolean(a.bild) || a.tabelle?.art === 'werte';
export function bildMaengel(b) {
  const m = [];
  if (!BILDER.includes(b.art)) return [`unbekanntes Bild ${b.art}`];
  if (b.art === 'streckenbild') {
    if (!Array.isArray(b.reihen) || !b.reihen.length || b.reihen.length > 3) return ['Streckenbild: ein bis drei Reihen'];
    const laengen = new Map();
    for (const r of b.reihen) {
      if (!r.stuecke?.length || r.stuecke.length > 9) m.push('Streckenbild: ein bis neun Stücke je Reihe');
      for (const st of r.stuecke ?? []) {
        if (!st.t || !(st.l > 0) || !['var', 'var2', 'zahl'].includes(st.art)) m.push('Streckenbild: Stück braucht Text, Länge und Art');
        // Gleiche Beschriftung, gleiche Länge. Zahlen sind maßstäblich zueinander.
        if (laengen.has(st.t) && laengen.get(st.t) !== st.l) m.push(`Streckenbild: „${st.t}“ ist verschieden lang gezeichnet`);
        laengen.set(st.t, st.l);
        if (st.l * 12 < 8.6 * st.t.length + 6 && st.l < 2) m.push(`Streckenbild: „${st.t}“ passt nicht in sein Stück`);
      }
      const zahlen = (r.stuecke ?? []).filter((st) => st.art === 'zahl' && /^\d+$/.test(st.t));
      for (const x of zahlen) for (const y of zahlen) if (Number(x.t) > Number(y.t) && !(x.l > y.l)) m.push('Streckenbild: Die größere Zahl ist nicht länger gezeichnet');
    }
  } else if (b.art === 'rechteckbild') {
    if (!b.hoehe || !b.teile?.length || b.teile.length > 3) return ['Rechteckbild: Höhe und ein bis drei Teile'];
    for (const t of b.teile) if (!t.t || !(t.l > 0) || !['var', 'var2', 'zahl'].includes(t.art)) m.push('Rechteckbild: Teil braucht Text, Länge und Art');
    // Steht der Flächeninhalt im Teil, ist er Höhe mal Breite.
    for (const t of b.teile) if (t.innen && t.innen !== '?') { const g = tGleich(t.innen, `(${b.hoehe}) · (${t.t})`); if (g !== true) m.push(`Rechteckbild: Fläche „${t.innen}“ ist nicht ${b.hoehe} · ${t.t}`); }
  } else if (b.art === 'plattenrand') {
    if (!Number.isInteger(b.innen) || b.innen < 1 || b.innen > 7) m.push('Plattenrand: Beet mit 1 bis 7 Platten Seitenlänge');
    if (!['keine', 'ecken', 'lang'].includes(b.faerbung)) m.push('Plattenrand: unbekannte Färbung');
    if (!(String(b.name) === String(b.innen) || /^[a-z]$/.test(String(b.name)))) m.push('Plattenrand: An der Seite steht die Zahl der Platten oder eine Variable');
  } else {
    if (!Array.isArray(b.ecken) || b.ecken.length < 3 || b.ecken.length > 8 || b.seiten?.length !== b.ecken.length) return ['Figur: drei bis acht Ecken, je Seite ein Eintrag'];
    const flaeche = b.ecken.reduce((n, p, i) => { const q = b.ecken[(i + 1) % b.ecken.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0);
    if (Math.abs(flaeche) < 1e-9) m.push('Figur ohne Fläche');
    if (!b.seiten.some(Boolean)) m.push('Figur ohne Beschriftung');
    // Gleiche Beschriftung heißt gleiche Länge im Bild.
    const laenge = new Map();
    b.ecken.forEach((p, i) => { const q = b.ecken[(i + 1) % b.ecken.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = b.seiten[i]; if (!t) return; if (laenge.has(t) && Math.abs(laenge.get(t) - l) > 1e-6) m.push(`Figur: Seiten „${t}“ sind verschieden lang gezeichnet`); laenge.set(t, l); });
  }
  return m;
}
// Umfang einer Figur aus ihren Beschriftungen (alle Seiten müssen beschriftet sein).
const figurUmfang = (b) => (b.seiten.every(Boolean) ? b.seiten.map((t) => `(${t.replace(/ (?:cm|m|mm|dm)$/, '')})`).join(' + ') : null);
// Der Term, den ein Bild zeigt: Streckenbild die Summe der ersten Reihe (weggenommene Stücke werden abgezogen), Rechteckbild Höhe mal Breite,
// Plattenrand vier Seiten und vier Ecken, Figur der Umfang.
export function bildTerm(b) {
  if (!b) return null;
  if (b.art === 'streckenbild') return b.reihen[0].stuecke.map((x, i) => `${x.weg ? '− ' : i ? '+ ' : ''}(${x.t})`).join(' ');
  if (b.art === 'rechteckbild') return `(${b.hoehe}) · (${b.teile.map((t) => `(${t.t})`).join(' + ')})`;
  if (b.art === 'plattenrand') return `4 · ${b.name} + 4`;
  if (b.art === 'variablenfigur') return figurUmfang(b);
  return null;
}

// ---------- Sprache ----------
// Grilling mit Nils (2026-11-30): F mit ausgeschriebenem Malpunkt, natürlichen Zahlen bis 20 und einer Variable; G ohne negative Zahlen;
// Dezimalzahlen ab M, Brüche als Vorzahlen nur E; x² ab M, x³ nur E; „Koeffizient“ kommt nicht vor.
export function termSprachMaengel(a) {
  const m = [], stufe = 'FGME'.indexOf(a.niveau);
  const texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...(a.teile ?? []).map((t) => t.text), ...Object.values(a.hilfen ?? {}), ...(a.format === 'term' ? [a.loesung] : [])];
  const alle = texte.join('\n');
  if (/Koeffizient/i.test(alle)) m.push('„Koeffizient“ kommt nicht vor (Zahl vor der Variable)');
  if (stufe === 0 && /\d[a-z](?![a-zäöüß])/.test(alle.replace(/\d (?:cm|mm|dm|m|km|g|kg|l|ct)\b/g, ''))) m.push('auf F steht der Malpunkt zwischen Zahl und Variable (3 · x)');
  if (stufe === 0 && /(?<![a-zäöüßA-ZÄÖÜ])[a-z]{2}(?![a-zäöüßA-ZÄÖÜ])/.test(alle.replace(/\b(?:ab|am|an|da|du|er|es|im|in|ja|je|ob|so|um|wo|zu|cm|mm|dm|km|kg|ct)\b/g, ''))) m.push('auf F stehen Variablen nicht nebeneinander (a · b)');
  if (stufe <= 1 && /[²³]/.test(alle.replace(/(?:cm|mm|dm|m|km)[²³]/g, ''))) m.push('Hochzahlen gibt es erst ab M');
  if (stufe <= 2 && /³/.test(alle.replace(/(?:cm|mm|dm|m|km)³/g, ''))) m.push('x³ gibt es nur auf E');
  if (stufe <= 1 && /\(−|= −\d|^−\d/m.test(alle)) m.push('auf F und G gibt es keine negativen Zahlen');
  if (stufe <= 1 && /\d,\d/.test(alle.replace(/\d+,\d{2} €/g, ''))) m.push('Dezimalzahlen gibt es erst ab M');
  if (stufe <= 2 && /⁄/.test(alle)) m.push('Brüche als Vorzahlen gibt es nur auf E');
  if (stufe === 0) for (const z of [...a.text.replace(/\{\{\w+\}\}/g, '').matchAll(/\d+/g)].map((x) => Number(x[0]))) if (z > 20) { m.push(`auf F stehen im Auftrag nur Zahlen bis 20 (${z})`); break; }
  if (/\d\s?\*|\//.test(alle)) m.push('Rechenzeichen: · und : statt * und /');
  return m;
}

// ---------- Nachweis ----------
const polaritaet = (text) => (/^(Die Umformung stimmt nicht|Die Rechnung stimmt nicht|Die Aussage stimmt nicht|Stimmt nicht|Nein)\b/.test(text) ? false : /^(Die Umformung stimmt|Die Rechnung stimmt|Die Aussage stimmt|Stimmt|Ja)\b/.test(text) ? true : null);
const zahlText = (w) => String(w).replace('-', '−');
const belegungAus = (e) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, zahl(zahlText(v))]));
// Der letzte Term in einem Antworttext („Nein, richtig ist 3x + 12.“).
const termIn = (text) => { const g = String(text).replace(/[.!]$/, '').match(/\b(?:ist|wäre|heißt|lautet|bleibt) ([^A-ZÄÖÜ]*)$/); return g && tGleich(g[1], g[1]) != null ? g[1].trim() : null; };

function nachweisMaengel(a) {
  const m = [], n = a.nachweis;
  if (!Array.isArray(n) || !n.length) return ['Nachweis fehlt'];
  const finde = (art) => n.find((e) => e?.art === art);
  const arten = new Set(n.map((e) => (typeof e === 'string' ? 'rechnung' : e?.art)));
  const sichtbar = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.teile ?? []).map((t) => t.text), ...(a.bild ? [JSON.stringify(a.bild)] : [])].join('\n');
  let letzter = null;
  for (const e of n) {
    if (typeof e === 'string') {
      const seiten = e.split(' = ');
      if (seiten.length < 2) { m.push(`Nachweis ist keine Gleichung: ${e}`); continue; }
      if (!seiten.slice(1).every((s) => tGleich(seiten[0], s) === true)) m.push(`Gleichung im Nachweis stimmt nicht: ${e}`);
      letzter = seiten.at(-1);
    } else if (e?.art === 'term') {
      // Umformen: Der Ausgangsterm steht in der Aufgabe (oder ist der Umfang der Figur im Bild), die Lösung ist ihm gleichwertig.
      if (e.aus === 'bild') { const u = bildTerm(a.bild); if (!u || tGleich(u, u) == null) m.push('Nachweis Bild: Das Bild zeigt keinen Term'); else letzter = u; }
      else if (e.verdeckt) letzter = e.aus;
      else { if (!sichtbar.replace(/\s/g, '').includes(String(e.aus).replace(/\s/g, ''))) m.push(`Nachweis: Der Term ${e.aus} steht nicht in der Aufgabe`); letzter = e.aus; }
    } else if (e?.art === 'einsetzen') {
      // Einsetzen: Term und Belegung stehen in der Aufgabe, der Wert wird nachgerechnet.
      const w = tWert(e.term, belegungAus(e.fuer ?? {}));
      if (!w) { m.push(`Einsetzen: ${e.term} lässt sich nicht berechnen`); continue; }
      if (!sichtbar.replace(/\s/g, '').includes(String(e.term).replace(/\s/g, '')) && !e.verdeckt) m.push(`Einsetzen: Der Term ${e.term} steht nicht in der Aufgabe`);
      for (const [k, v] of Object.entries(e.fuer ?? {})) if (!new RegExp(`${k} = ${zahlText(v).replace(/[()]/g, '\\$&')}(?![\\d,])`).test(sichtbar) && !a.tabelle) m.push(`Einsetzen: ${k} = ${v} steht nicht in der Aufgabe`);
      letzter = alsText(w);
    } else if (e?.art === 'frei') { if (!e.grund) m.push('freier Nachweis ohne Grund'); }
    else if (!['luecken', 'wertetabelle', 'gleichwertig', 'umformung', 'paare', 'aussagen', 'bildluecken', 'reihen', 'rueckwaerts'].includes(e?.art)) m.push(`unbekannter Nachweis ${JSON.stringify(e)}`);
  }
  if (m.length) return m;
  switch (a.format) {
    case 'term':
      if (arten.has('frei') && !letzter) break;
      if (!letzter) m.push('Term ohne Ausgangsterm im Nachweis');
      else if (tGleich(letzter, a.loesung) !== true) m.push(`Lösung ${a.loesung} ist nicht gleichwertig zu ${letzter}`);
      break;
    case 'zahl': {
      // Rückwärts: Der Term und sein Wert stehen in der Aufgabe, gesucht ist die eingesetzte Zahl.
      const rw = finde('rueckwaerts');
      if (rw) {
        for (const s of [rw.term, zahlText(rw.wert)]) if (!a.text.replace(/\s/g, '').includes(String(s).replace(/\s/g, ''))) m.push(`Rückwärts: ${s} steht nicht in der Aufgabe`);
        if (!gleich(tWert(rw.term, { [rw.variable]: zahl(zahlText(a.loesung)) }), zahl(zahlText(rw.wert)))) m.push(`Rückwärts: ${rw.term} hat für ${rw.variable} = ${a.loesung} nicht den Wert ${rw.wert}`);
        break;
      }
      if (arten.has('frei') && !letzter) break;
      if (!letzter || !gleich(tWert(letzter), zahl(zahlText(a.loesung)))) m.push(`Lösung ${a.loesung} ist nicht das Ergebnis des Nachweises (${letzter})`);
      break;
    }
    case 'sachaufgabe': {
      const ergebnisse = n.filter((e) => typeof e === 'string').map((e) => tWert(e.split(' = ').at(-1))), einsetz = n.filter((e) => e?.art === 'einsetzen').map((e) => tWert(e.term, belegungAus(e.fuer ?? {})));
      for (const t of a.teile.filter((x) => !x.optionen)) if (![...ergebnisse, ...einsetz].some((w) => gleich(w, zahl(zahlText(t.loesung))))) m.push(`Teil „${t.text}“: Lösung ${t.loesung} steht nicht im Nachweis`);
      break;
    }
    case 'luecken': {
      if (arten.has('frei')) break;
      // Lücken im Term zu einem Bild („{{a}} · x + {{b}}“): Der ausgefüllte Term ist dem Term des Bildes gleichwertig.
      const bl = finde('bildluecken');
      if (bl) {
        const ganz = String(bl.term).replace(/\{\{(\w+)\}\}/g, (_, k) => zahlText(a.luecken[k]?.loesung ?? '?')), soll = bl.zu ?? bildTerm(a.bild);
        if (!a.text.includes(bl.term)) m.push(`Lückenterm ${bl.term} steht nicht in der Aufgabe`);
        if (!soll || tGleich(ganz, soll) !== true) m.push(`ausgefüllter Term ${ganz} passt nicht zum Bild (${soll})`);
        break;
      }
      const voll = a.text.replace(/\{\{(\w+)\}\}/g, (_, k) => zahlText(a.luecken[k]?.loesung ?? '?'));
      const fest = finde('luecken')?.fuer ? belegungAus(finde('luecken').fuer) : null;
      const g = voll.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint/.test(z)).flatMap((z) => tGleichungen(z, fest));
      if (!g.length) m.push('ausgefüllter Lückentext enthält keine Gleichung');
      for (const x of g) if (!x.ok) m.push(`ausgefüllter Lückentext: ${x.ganz} stimmt nicht`);
      break;
    }
    case 'tabelle': {
      const w = finde('wertetabelle');
      if (!w) { m.push('Wertetabelle ohne Nachweis'); break; }
      if (!a.text.replace(/\s/g, '').includes(w.term.replace(/\s/g, '')) && a.tabelle.zeilen[1][0].replace(/\s/g, '') !== w.term.replace(/\s/g, '')) m.push(`Wertetabelle: Der Term ${w.term} steht nicht in der Aufgabe`);
      const [oben, unten] = a.tabelle.zeilen, v = variablenIn(w.term);
      if (v.length !== 1) { m.push('Wertetabelle: genau eine Variable'); break; }
      const zelle = (c) => (typeof c === 'object' ? zahlText(a.luecken[c.luecke].loesung) : String(c));
      for (let i = 1; i < oben.length; i++) { const x = zahl(zelle(oben[i])), y = zahl(zelle(unten[i])); if (!x || !y || !gleich(tWert(w.term, { [v[0]]: x }), y)) m.push(`Wertetabelle: Spalte ${i} stimmt nicht (${zelle(oben[i])} → ${zelle(unten[i])})`); }
      break;
    }
    case 'auswahl': {
      const gw = finde('gleichwertig'), um = finde('umformung');
      if (gw) {
        // Jede Antwort ist ein Term (nach einem „= “ zählt die rechte Seite). Richtig ist genau, was dem Ausgangsterm gleichwertig ist.
        const aus = gw.zu === 'bild' ? bildTerm(a.bild) : gw.zu;
        if (!aus) { m.push('gleichwertig: Ausgangsterm fehlt'); break; }
        if (gw.zu !== 'bild' && !gw.verdeckt && !sichtbar.replace(/\s/g, '').includes(String(gw.zu).replace(/\s/g, ''))) m.push(`gleichwertig: ${gw.zu} steht nicht in der Aufgabe`);
        for (const o of a.optionen) {
          const fest = gw.fuer ? belegungAus(gw.fuer) : null, t = o.text.includes(' = ') ? o.text.split(' = ').at(-1) : o.text;
          // Mit `fuer` (Einsetzen) zählt nur diese Belegung: Die Antwort ist die Rechnung mit der eingesetzten Zahl.
          const wt = fest ? tWert(t, fest) : null, g = fest ? (wt ? gleich(wt, tWert(aus, fest)) : null) : tGleich(t, aus);
          if (g == null) { m.push(`Antwort „${o.text}“ ist kein Term`); continue; }
          if (g !== o.richtig && !(gw.fertig && g && !o.richtig)) m.push(`Antwort „${o.text}“: ${g ? 'gleichwertig' : 'nicht gleichwertig'}, aber ${o.richtig ? 'richtig' : 'falsch'} eingestuft`);
          // Mit `fertig` zählt nur der fertig vereinfachte Term; ein gleichwertiger, unfertiger Term ist dann eine falsche Antwort.
          if (gw.fertig && o.richtig && fertigMangel(t, a.niveau === 'F')) m.push(`richtige Antwort „${o.text}“ ist nicht fertig vereinfacht`);
          if (gw.fertig && g && !o.richtig && !fertigMangel(t, a.niveau === 'F')) m.push(`Antwort „${o.text}“ ist gleichwertig und fertig, aber falsch eingestuft`);
        }
      } else if (um) {
        // Fehlersuche: „Paul rechnet: 3 · (x + 4) = 3x + 4.“ Stimmt die Umformung? Eine ablehnende Antwort darf den richtigen Term nennen.
        const stimmt = tGleich(um.von, um.nach);
        if (stimmt == null) { m.push('Umformung lässt sich nicht lesen'); break; }
        for (const s of um.verdeckt ? [um.nach] : [um.von, um.nach]) if (!a.text.replace(/\s/g, '').includes(s.replace(/\s/g, ''))) m.push(`Umformung: ${s} steht nicht in der Aufgabe`);
        for (const o of a.optionen) {
          const p = polaritaet(o.text);
          if (p == null) { m.push(`Antwort ohne Urteil: ${o.text}`); continue; }
          const t = p === false ? termIn(o.text) : null, tOk = t == null || tGleich(t, um.von) === true;
          if ((p === stimmt && tOk) !== o.richtig) m.push(`Antwort „${o.text}“ ist falsch eingestuft`);
        }
      } else if (finde('einsetzen')) {
        for (const o of a.optionen) { const w = zahl(o.text.replace(/ (?:€|cm|m|kg|Platten|Jahre)$/, '')); if (!w) { m.push(`Antwort „${o.text}“ ist keine Zahl`); continue; } if (gleich(w, tWert(letzter)) !== o.richtig) m.push(`Antwort „${o.text}“: Wert und Kennzeichen passen nicht zusammen`); }
      } else if (!arten.has('frei') && !arten.has('aussagen')) m.push('Auswahl ohne passenden Nachweis');
      // Aussagen mit Gleichungen: Jede Antwort, die nur aus einer Gleichung besteht, ist genau dann richtig, wenn die Gleichung stimmt.
      if (arten.has('aussagen')) for (const o of a.optionen) { const g = tGleichungen(o.text); if (g.length !== 1 || g[0].ganz !== o.text.replace(/[.!]$/, '')) { m.push(`Aussage „${o.text}“ ist keine Gleichung`); continue; } if (g[0].ok !== o.richtig) m.push(`Aussage „${o.text}“ ist falsch eingestuft`); }
      break;
    }
    case 'zuordnen': {
      if (arten.has('reihen')) {
        // „Reihe A“ gehört zum Term der Reihe mit diesem Namen im Streckenbild; kein anderer Term der Aufgabe passt zu ihr.
        for (const p of a.paare) for (const q of a.paare) {
          const r = a.bild?.reihen?.find((x) => `Reihe ${x.name}` === p.links), g = r ? tGleich(bildTerm({ art: 'streckenbild', reihen: [r] }), q.rechts) : null;
          if (g == null) m.push(`Reihe „${p.links}“ fehlt im Bild oder ${q.rechts} ist kein Term`); else if (g !== (p === q)) m.push(`${p.links} → ${q.rechts}: ${g ? 'passt' : 'passt nicht'}`);
        }
        break;
      }
      if (!arten.has('paare')) { if (!arten.has('frei')) m.push('Zuordnen ohne Nachweis'); break; }
      // Jedes Paar ist gleichwertig, und kein Term links passt zu einem anderen Term rechts.
      for (const p of a.paare) for (const q of a.paare) { const g = tGleich(p.links, q.rechts); if (g == null) { m.push(`Paar ${p.links} → ${q.rechts} lässt sich nicht lesen`); continue; } if (g !== (p === q)) m.push(`Paar ${p.links} → ${q.rechts}: ${g ? 'gleichwertig' : 'nicht gleichwertig'}`); }
      break;
    }
    default:
  }
  return m;
}

export function pruefeTermAufgabe(a, fehlvorstellungen) {
  const m = formatMaengel(a, fehlvorstellungen);
  if (m.some((x) => /^Format/.test(x))) return m;
  m.push(...termSprachMaengel(a));
  if (a.bild) m.push(...bildMaengel(a.bild).map((x) => `Bild: ${x}`));
  if (m.some((x) => /^Bild: /.test(x))) return m;
  // Jede Gleichung im Auftrag stimmt, außer sie wird jemandem zugeschrieben („Paul rechnet: …“) oder hat eine Lücke.
  if (a.format !== 'luecken') for (const zeile of a.text.split('\n').filter((z) => !/rechnet|behauptet|sagt|meint|schreibt/.test(z))) for (const g of tGleichungen(zeile)) if (!g.ok) m.push(`Gleichung im Auftrag stimmt nicht: ${g.ganz}`);
  m.push(...nachweisMaengel(a));
  return m;
}
