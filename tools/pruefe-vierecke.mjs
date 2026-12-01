// Klasse 7, Kapitel 5 „Vierecke“ (ADR 0063): Der Prüfer bestimmt die Art eines Vierecks aus den Koordinaten der Figur, kennt die Eigenschaften
// der besonderen Vierecke und das Haus der Vierecke, rechnet regelmäßige Vielecke nach und zeichnet Heftaufgaben nach.
// Wie der übrige Prüfer benutzt diese Datei nichts aus den Erzeugern und nichts aus dem Dashboard.
// Festlegungen (Grilling mit Nils, 2026-11-30): Ein Trapez hat mindestens ein Paar paralleler Seiten. Ecken A bis D gegen den Uhrzeigersinn,
// a = AB, b = BC, c = CD, d = DA, e = AC, f = BD. Im Drachenviereck ist AC die Symmetrieachse, im Trapez ist AB parallel zu CD.

const rad = (g) => (g * Math.PI) / 180, deg = (x) => (x * 180) / Math.PI;
const V = (p, q) => [q[0] - p[0], q[1] - p[1]];
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const sp = (u, v) => u[0] * v[0] + u[1] * v[1];
const len = (v) => Math.hypot(v[0], v[1]);
const zahlenIn = (s) => [...String(s ?? '').matchAll(/\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(',', '.')));
const erg = (n, w) => { n.ergebnis = [...(n.ergebnis ?? []), ...[w].flat()]; return null; };
const punkt = (b, n) => b?.punkte?.find((p) => p.n === n)?.p ?? null;
const figurVon = (a) => (a.bild?.art === 'figur' ? a.bild : null);
const optionenVon = (a, n) => (n.teil != null ? a.teile?.[n.teil]?.optionen : a.optionen);
const loesungVon = (a, n) => (n.teil != null ? a.teile?.[n.teil]?.loesung : n.luecke != null ? a.luecken?.[n.luecke]?.loesung : a.loesung);

export const VIERECKNAMEN = ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'gleichschenkliges Trapez', 'Trapez', 'Viereck'];
// Haus der Vierecke: Was ist ein besonderes Viereck immer auch?
const AUCH = { Quadrat: ['Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'], Rechteck: ['Parallelogramm', 'Trapez', 'Viereck'], Raute: ['Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'],
  Parallelogramm: ['Trapez', 'Viereck'], Drachenviereck: ['Viereck'], 'gleichschenkliges Trapez': ['Trapez', 'Viereck'], Trapez: ['Viereck'], Viereck: [] };
const istAuch = (x, y) => x === y || (AUCH[x] ?? []).includes(y);
export const HAUSFELDER = ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez', 'Viereck'];
const HAUSPFEILE = ['Quadrat>Rechteck', 'Quadrat>Raute', 'Rechteck>Parallelogramm', 'Raute>Parallelogramm', 'Raute>Drachenviereck', 'Parallelogramm>Trapez', 'Trapez>Viereck', 'Drachenviereck>Viereck'];
// Eigenschaften, die jedes Viereck dieser Art hat.
const IMMER = {
  gegenParallel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], vierGleich: ['Quadrat', 'Raute'], vierRechte: ['Quadrat', 'Rechteck'], gegenGleich: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'],
  gegenWinkel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], nachbarGleich: ['Quadrat', 'Raute', 'Drachenviereck'], einParallel: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Trapez', 'gleichschenkliges Trapez'],
  dGleich: ['Quadrat', 'Rechteck', 'gleichschenkliges Trapez'], dSenk: ['Quadrat', 'Raute', 'Drachenviereck'], dHalb: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'],
  achsensymmetrisch: ['Quadrat', 'Rechteck', 'Raute', 'Drachenviereck', 'gleichschenkliges Trapez'], punktsymmetrisch: ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm'], dAchse: ['Quadrat', 'Raute', 'Drachenviereck'],
};
const ACHSEN = { Quadrat: 4, Rechteck: 2, Raute: 2, Drachenviereck: 1, 'gleichschenkliges Trapez': 1, Parallelogramm: 0 };
const SATZ = [[/^Gegenüberliegende Seiten sind parallel\.$/, 'gegenParallel'], [/^Alle vier Seiten sind gleich lang\.$/, 'vierGleich'], [/^Alle vier Winkel sind rechte Winkel\.$/, 'vierRechte'], [/^Gegenüberliegende Seiten sind gleich lang\.$/, 'gegenGleich'],
  [/^Gegenüberliegende Winkel sind gleich groß\.$/, 'gegenWinkel'], [/^Es gibt zwei Paare gleich langer Nachbarseiten\.$/, 'nachbarGleich'], [/^Die Diagonalen sind gleich lang\.$/, 'dGleich'], [/^Die Diagonalen sind senkrecht zueinander\.$/, 'dSenk'],
  [/^Die Diagonalen halbieren sich\.$/, 'dHalb'], [/^Das Viereck ist achsensymmetrisch\.$/, 'achsensymmetrisch'], [/^Das Viereck ist punktsymmetrisch\.$/, 'punktsymmetrisch'], [/^Mindestens eine Diagonale ist Symmetrieachse\.$/, 'dAchse']];
// Eigenschaften, aus denen der Name sicher folgt (und kein engerer).
const STECKBRIEF = {
  vierRechte: 'Rechteck', vierGleich: 'Raute', 'vierGleich+vierRechte': 'Quadrat', gegenParallel: 'Parallelogramm', gegenGleich: 'Parallelogramm', einParallel: 'Trapez', nachbarGleich: 'Drachenviereck',
  'einRechter+gegenParallel': 'Rechteck', 'gegenParallel+nachbarZwei': 'Raute', 'nachbarZwei+vierRechte': 'Quadrat', 'einRechter+vierGleich': 'Quadrat',
  dHalb: 'Parallelogramm', 'dGleich+dHalb': 'Rechteck', 'dHalb+dSenk': 'Raute', 'dGleich+dHalb+dSenk': 'Quadrat', dAchse: 'Drachenviereck',
};
const ECKZAHL = { Drei: 3, Vier: 4, Fünf: 5, Sechs: 6, Sieben: 7, Acht: 8, Neun: 9, Zehn: 10, Zwölf: 12 };
const MERKMALTEXT = { vierRechte: /vier rechte Winkel/, vierGleich: /vier Seiten sind gleich lang/, gegenParallel: /Je zwei gegenüberliegende Seiten sind parallel/, gegenGleich: /Je zwei gegenüberliegende Seiten sind gleich lang/, einParallel: /genau ein Paar paralleler Seiten/,
  nachbarGleich: /zwei Paare gleich langer Nachbarseiten/, einRechter: /Mindestens ein Winkel ist ein rechter Winkel/, nachbarZwei: /Zwei benachbarte Seiten sind gleich lang/, dHalb: /Diagonalen halbieren sich/, dGleich: /Diagonalen sind gleich lang/,
  dSenk: /Diagonalen sind senkrecht zueinander/, dAchse: /Mindestens eine Diagonale ist Symmetrieachse/ };

function stufe(optionen, trifft, locker = false) {
  if (!Array.isArray(optionen) || !optionen.length) return 'Antworten fehlen';
  let geprueft = 0;
  for (const o of optionen) {
    const w = trifft(String(o.text).replace(/\n/g, ' ').trim());
    if (w === undefined) { if (locker) continue; return `Antwort „${o.text}“ lässt sich nicht prüfen`; }
    geprueft++;
    if (w !== o.richtig) return `Antwort „${o.text}“ ist falsch eingestuft`;
  }
  return geprueft ? null : 'keine Antwort lässt sich prüfen';
}
const nameIn = (t) => { const x = t.replace(/^(ein|eine|das|die|der|einen) /i, '').replace(/\.$/, ''); return VIERECKNAMEN.includes(x) ? x : x === 'gleichschenkliges Trapez' ? x : undefined; };

// ---------- Art eines Vierecks aus vier Ecken (gegen den Uhrzeigersinn) ----------
export function viereckArt(E) {
  if (E.length !== 4 || E.some((p) => !p)) return null;
  const s = [0, 1, 2, 3].map((i) => V(E[i], E[(i + 1) % 4])), l = s.map(len);
  const k = [0, 1, 2, 3].map((i) => det(s[i], s[(i + 1) % 4]));
  if (!k.every((x) => x > 1e-6)) return { konvex: false, typen: new Set(['Viereck']), genau: 'Viereck' };
  const par = (i, j) => Math.abs(det(s[i], s[j])) < 0.008 * l[i] * l[j], recht = (i) => Math.abs(sp(s[i], s[(i + 1) % 4])) < 0.008 * l[i] * l[(i + 1) % 4], gl = (i, j) => Math.abs(l[i] - l[j]) < 0.012 * Math.max(l[i], l[j]);
  const p = [par(0, 2), par(1, 3)], rechte = [0, 1, 2, 3].filter(recht).length, alle = gl(0, 1) && gl(1, 2) && gl(2, 3);
  const drachen = (gl(0, 3) && gl(1, 2)) || (gl(0, 1) && gl(2, 3));
  const typen = new Set(['Viereck']);
  if (p[0] || p[1]) typen.add('Trapez');
  if (p[0] && p[1]) typen.add('Parallelogramm');
  if (rechte === 4) typen.add('Rechteck');
  if (alle) typen.add('Raute');
  if (alle && rechte === 4) typen.add('Quadrat');
  if (drachen) typen.add('Drachenviereck');
  if ((p[0] && !p[1] && gl(1, 3)) || (p[1] && !p[0] && gl(0, 2)) || rechte === 4) typen.add('gleichschenkliges Trapez');
  const genau = VIERECKNAMEN.find((t) => typen.has(t));
  return { konvex: true, typen, genau };
}
const eckenVon = (b) => ['A', 'B', 'C', 'D'].map((n) => punkt(b, n));
const mass = (b, x, y) => len(V(punkt(b, x), punkt(b, y)));
function winkelIn(b, s, p, q) { const u = V(punkt(b, s), punkt(b, p)), v = V(punkt(b, s), punkt(b, q)); return deg(Math.acos(Math.max(-1, Math.min(1, sp(u, v) / len(u) / len(v))))); }

// ---------- Heftaufgaben: Viereck aus den Angaben zeichnen ----------
function baue(typ, g) {
  const P = (x, y) => [x, y], pol = (r, w) => [r * Math.cos(rad(w)), r * Math.sin(rad(w))], add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  if (g.e != null && g.f != null && ['Raute', 'Drachenviereck', 'Parallelogramm', 'Rechteck', 'Quadrat'].includes(typ) || (typ === 'Rechteck' && g.e != null && g.ε != null)) {
    // Aus den Diagonalen: Sie schneiden sich in M unter dem Winkel ε (bei Raute und Drachenviereck 90°).
    const e = g.e, f = g.f ?? g.e, eps = g.ε ?? 90, x = typ === 'Drachenviereck' ? g.x : e / 2; // x = Strecke AM
    if (x == null) return null;
    const M = P(x, 0), u = pol(f / 2, eps);
    return [P(0, 0), add(M, [-u[0], -u[1]]), P(e, 0), add(M, u)];
  }
  switch (typ) {
    case 'Quadrat': return g.a != null ? [P(0, 0), P(g.a, 0), P(g.a, g.a), P(0, g.a)] : null;
    case 'Rechteck': return g.a != null && g.b != null ? [P(0, 0), P(g.a, 0), P(g.a, g.b), P(0, g.b)] : null;
    case 'Raute': return g.a != null && g.α != null ? [P(0, 0), P(g.a, 0), add(P(g.a, 0), pol(g.a, g.α)), pol(g.a, g.α)] : null;
    case 'Parallelogramm': return g.a != null && g.b != null && g.α != null ? [P(0, 0), P(g.a, 0), add(P(g.a, 0), pol(g.b, g.α)), pol(g.b, g.α)] : null;
    case 'Drachenviereck': { // a = AB = AD, b = BC = CD, α bei A
      if (g.a == null || g.b == null || g.α == null) return null;
      const x = g.a * Math.sin(rad(g.α / 2)), p = g.a * Math.cos(rad(g.α / 2)), q = Math.sqrt(g.b ** 2 - x ** 2);
      return Number.isFinite(q) ? [P(0, 0), P(x, p), P(0, p + q), P(-x, p)] : null; }
    case 'gleichschenkliges Trapez': { // a = AB, b = BC = AD, α = β
      if (g.a == null || g.b == null || g.α == null) return null;
      const D = pol(g.b, g.α); return [P(0, 0), P(g.a, 0), P(g.a - D[0], D[1]), D]; }
    case 'Trapez': { // a = AB, d = AD, α, β; AB ∥ CD
      if (g.a == null || g.d == null || g.α == null || g.β == null) return null;
      const D = pol(g.d, g.α); return [P(0, 0), P(g.a, 0), P(g.a - D[1] / Math.tan(rad(g.β)), D[1]), D]; }
    case 'Viereck': { // a, α, d, β, b (Seite, Winkel, Seite an A und B)
      if ([g.a, g.b, g.d, g.α, g.β].some((x) => x == null)) return null;
      return [P(0, 0), P(g.a, 0), add(P(g.a, 0), pol(g.b, 180 - g.β)), pol(g.d, g.α)]; }
    default: return null;
  }
}
function messe(E, was) {
  const [A, B, C, D] = E, L = { a: [A, B], b: [B, C], c: [C, D], d: [D, A], e: [A, C], f: [B, D] }[was];
  if (L) return len(V(L[0], L[1])) * 10;
  const i = ['α', 'β', 'γ', 'δ'].indexOf(was);
  if (i < 0) return NaN;
  const u = V(E[i], E[(i + 1) % 4]), v = V(E[i], E[(i + 3) % 4]);
  return deg(Math.acos(sp(u, v) / len(u) / len(v)));
}

export const VIERECK_SONDER = {
  // Die Figur im Bild ist ein Viereck dieser Art (der engste Name). Antworten, die Vierecksnamen sind, werden eingestuft.
  viereckfigur: (n, a) => {
    const b = figurVon(a);
    if (!b) return 'braucht eine Figur';
    const v = viereckArt(eckenVon(b));
    if (!v) return 'die Ecken A bis D fehlen';
    if (n.typ === 'eingedrückt') return v.konvex ? 'das Viereck ist nicht eingedrückt' : null;
    if (!v.konvex) return 'die Ecken laufen nicht gegen den Uhrzeigersinn oder das Viereck ist eingedrückt';
    if (v.genau !== n.typ) return `die Figur ist ${v.genau}, nicht ${n.typ}`;
    const optionen = optionenVon(a, n);
    if (!optionen || !optionen.some((o) => nameIn(o.text))) return null;
    const mitGleichschenklig = optionen.some((o) => nameIn(o.text) === 'gleichschenkliges Trapez');
    const engster = v.genau === 'gleichschenkliges Trapez' && !mitGleichschenklig ? 'Trapez' : v.genau;
    return stufe(optionen, (t) => { const x = nameIn(t); return x === undefined ? undefined : n.alle ? v.typen.has(x) : x === engster; });
  },
  // Eine Strecke der Figur in Zentimetern (Koordinaten sind Zentimeter).
  vmass: (n, a) => {
    const b = figurVon(a);
    if (!b || !punkt(b, n.von) || !punkt(b, n.nach)) return 'Punkte fehlen in der Figur';
    const l = mass(b, n.von, n.nach), soll = loesungVon(a, n);
    if (Math.abs(l - n.wert) > 0.03) return `${n.von}${n.nach} ist in der Figur ${l.toFixed(2)} cm lang, nicht ${n.wert} cm`;
    if (soll != null && typeof soll === 'number' && soll !== n.wert) return `die Lösung ist ${soll}, gemessen sind ${n.wert}`;
    return erg(n, n.wert);
  },
  // Ein Winkel der Figur zwischen zwei Strecken (zum Beispiel an den Diagonalen).
  vwinkel: (n, a) => {
    const b = figurVon(a);
    if (!b || ![n.s, n.a, n.b].every((x) => punkt(b, x))) return 'Punkte fehlen in der Figur';
    const g = winkelIn(b, n.s, n.a, n.b);
    return Math.abs(g - n.wert) > 0.6 ? `der Winkel ${n.a}${n.s}${n.b} ist ${g.toFixed(1)}° groß, nicht ${n.wert}°` : erg(n, n.wert);
  },
  // Steckbrief: Aus den Eigenschaften folgt genau dieser Name.
  steckbrief: (n, a) => {
    const soll = STECKBRIEF[[...n.merkmale].sort().join('+')];
    if (!soll) return `aus ${n.merkmale.join(', ')} folgt kein Name`;
    if (soll !== n.typ) return `aus ${n.merkmale.join(', ')} folgt ${soll}, nicht ${n.typ}`;
    for (const m of n.merkmale) if (!MERKMALTEXT[m].test(a.text.replace(/\n/g, ' '))) return `das Merkmal ${m} steht nicht im Text`;
    for (const [m, re] of Object.entries(MERKMALTEXT)) if (!n.merkmale.includes(m) && re.test(a.text.replace(/\n/g, ' '))) return `im Text steht zusätzlich das Merkmal ${m}`;
    // Version 0.83: Jedes Quadrat ist auch ein Rechteck. Steht ein allgemeinerer Name mit zur Wahl, passt er ebenfalls sicher.
    // Eindeutig ist die Lösung dann nur, wenn der Text nach dem genauesten Namen fragt.
    const auchSicher = (optionenVon(a, n) ?? []).map((o) => nameIn(String(o.text).trim())).filter((x) => x && x !== soll && istAuch(soll, x));
    if (auchSicher.length && !/genauesten Namen/.test(a.text)) return `auch ${auchSicher.join(', ')} passt sicher, der Text fragt aber nicht nach dem genauesten Namen`;
    return stufe(optionenVon(a, n), (t) => { const x = nameIn(t.replace(/^(ist es|Es ist|Dann ist es) /, '')); return x === undefined ? undefined : x === soll; }, true);
  },
  // Welche Vierecke haben eine Eigenschaft immer? Antworten sind Namen. Mit `typ` und `wert`: Anzahl der Symmetrieachsen.
  viereckhat: (n, a) => {
    if (n.was === 'achsen') {
      if (ACHSEN[n.typ] !== n.wert) return `${n.typ} hat ${ACHSEN[n.typ]} Symmetrieachsen, nicht ${n.wert}`;
      const optionen = optionenVon(a, n);
      if (optionen?.every((o) => nameIn(o.text))) return stufe(optionen, (t) => ACHSEN[nameIn(t)] === n.wert);
      return erg(n, n.wert);
    }
    if (!IMMER[n.was]) return `unbekannte Eigenschaft ${n.was}`;
    return stufe(optionenVon(a, n), (t) => { const x = nameIn(t); return x === undefined ? undefined : IMMER[n.was].includes(x); });
  },
  // Aussagen über ein Viereck dieser Art: Richtig sind genau die, die immer gelten.
  eigenschaften: (n, a) => {
    if (!VIERECKNAMEN.includes(n.typ)) return `unbekanntes Viereck ${n.typ}`;
    return stufe(optionenVon(a, n), (t) => { const k = SATZ.find(([re]) => re.test(t))?.[1]; return k ? IMMER[k].includes(n.typ) : undefined; });
  },
  // Haus der Vierecke.
  haus: (n, a) => {
    const b = a.bild?.art === 'viereckhaus' ? a.bild : null, optionen = optionenVon(a, n);
    const N = '(Quadrat|Rechteck|Raute|Parallelogramm|Drachenviereck|Trapez|Viereck)';
    const satz = (t) => {
      let m = t.match(new RegExp(`^Jede[sr]? ${N} ist (?:auch |immer )?eine? ${N}\\.$`)) ?? t.match(new RegExp(`^Wenn ein Viereck eine? ${N} ist, dann ist es auch eine? ${N}\\.$`));
      if (m) return istAuch(m[1], m[2]);
      m = t.match(new RegExp(`^Eine? ${N} ist (immer|manchmal|nie) eine? ${N}\\.$`));
      if (m) return m[2] === 'immer' ? istAuch(m[1], m[3]) : m[2] === 'manchmal' ? !istAuch(m[1], m[3]) : false;
      return undefined;
    };
    if (n.feld) {
      if (!b || (b.offen ?? []).join() !== n.feld) return `im Bild ist nicht genau das Feld ${n.feld} offen`;
      return stufe(optionen, (t) => (nameIn(t) ? nameIn(t) === n.feld : undefined));
    }
    if (n.pfeil) {
      if (!HAUSPFEILE.includes(n.pfeil.join('>'))) return `den Pfeil ${n.pfeil.join(' → ')} gibt es im Haus nicht`;
      if (!b || !(b.markiert ?? []).some((p) => p.join('>') === n.pfeil.join('>'))) return 'der Pfeil ist im Bild nicht hervorgehoben';
      return stufe(optionen, satz);
    }
    if (n.anzahl != null) return AUCH[n.von].filter((x) => x !== 'Viereck').length === n.anzahl ? erg(n, n.anzahl) : `${n.von} hat ${AUCH[n.von].length - 1} weitere Namen`;
    if (n.von && n.nach) return istAuch(n.von, n.nach) === n.stimmt ? null : `„${n.von} ist auch ${n.nach}“ ist ${istAuch(n.von, n.nach) ? 'richtig' : 'falsch'}`;
    if (n.von) return stufe(optionen, (t) => (nameIn(t) ? nameIn(t) !== n.von && istAuch(n.von, nameIn(t)) : undefined));
    if (n.zwischen) return stufe(optionen, (t) => { const x = nameIn(t); return x ? x !== n.zwischen[0] && x !== n.zwischen[1] && istAuch(n.zwischen[0], x) && istAuch(x, n.zwischen[1]) : undefined; });
    if (n.zu) return stufe(optionen, (t) => (nameIn(t) ? nameIn(t) !== n.zu && istAuch(nameIn(t), n.zu) : undefined));
    return stufe(optionen, satz, Boolean(n.locker));
  },
  // Regelmäßiges Vieleck mit n Ecken.
  vieleck: (n, a) => {
    const k = n.n, wert = { mittelpunktswinkel: 360 / k, innenwinkel: ((k - 2) * 180) / k, winkelsumme: (k - 2) * 180, achsen: k, basiswinkel: (180 - 360 / k) / 2, ecken: k, dreiecke: k - 2, diagonalenEcke: k - 3,
      umfang: k * (n.seite ?? NaN), aussenwinkel: 360 / k }[n.was];
    if (!(k >= 3) || wert == null || Number.isNaN(wert)) return `unbekannte Größe ${n.was}`;
    if (Math.abs(wert - n.wert) > 1e-9) return `${n.was} im ${k}-Eck ist ${wert}, nicht ${n.wert}`;
    const b = figurVon(a);
    if (b && n.bild !== false) {
      const kreis = (b.kreise ?? [])[0], M = kreis && punkt(b, kreis.m);
      const ecken = (b.punkte ?? []).filter((p) => p.n !== kreis?.m && (!M || Math.abs(len(V(M, p.p)) - kreis.r) < 0.02) && /^[A-L]$|^E\d+$/.test(p.n));
      if (ecken.length !== k) return `das Bild zeigt ${ecken.length} Ecken, nicht ${k}`;
      const seiten = ecken.map((p, i) => len(V(p.p, ecken[(i + 1) % k].p)));
      if (seiten.some((x) => Math.abs(x - seiten[0]) > 0.02)) return 'das Vieleck im Bild ist nicht regelmäßig';
    }
    // Antworten, die Vielecke nennen („Sechseck“), werden eingestuft.
    const optionen = optionenVon(a, n);
    if (n.was === 'ecken' && optionen?.every((o) => /^(Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun|Zehn|Zwölf)eck$/.test(o.text))) return stufe(optionen, (t) => ECKZAHL[t.replace('eck', '')] === k);
    return erg(n, n.wert);
  },
  // Konstruktion im Heft: Das Viereck wird aus den Angaben gezeichnet, die Lösung ist der gemessene Wert (Toleranz 2 mm oder 2°).
  heftviereck: (n, a) => {
    const E = baue(n.typ, n.gegeben);
    if (!E) return `aus diesen Angaben lässt sich ${n.typ} nicht zeichnen`;
    const v = viereckArt(E);
    if (!v?.konvex) return 'das Viereck ist nicht gewöhnlich';
    if (n.typ !== 'Viereck' && !v.typen.has(n.typ)) return `mit den Angaben entsteht ${v.genau}, nicht ${n.typ}`;
    // Jede Angabe steht mit Einheit im Text („a = 6 cm“, auf G auch „AC ist 6 cm lang“).
    for (const [k, w] of Object.entries(n.gegeben)) if (!a.text.includes(`${String(w).replace('.', ',')}${'αβγδε'.includes(k) ? '°' : ' cm'}`)) return `die Angabe ${k} = ${w} steht nicht im Text`;
    const soll = messe(E, n.gesucht);
    if (!Number.isFinite(soll)) return `unbekannte Größe ${n.gesucht}`;
    if (Math.abs(soll - a.loesung) > 0.5 + 1e-9) return `${n.gesucht} ist ${soll.toFixed(1)}, nicht ${a.loesung}`;
    if (a.toleranz !== 2) return 'eine Heftaufgabe hat die Toleranz 2 (mm oder °)';
    if (!a.heftaufgabe) return 'die Aufgabe ist nicht als Heftaufgabe gekennzeichnet';
    return erg(n, [a.loesung, ...Object.values(n.gegeben)]);
  },
  // Regelmäßiges Vieleck im Heft: aus dem Umkreisradius r oder der Seite gezeichnet, gemessen wird in mm oder Grad.
  heftvieleck: (n, a) => {
    const k = n.n, R = n.r ?? n.seite / (2 * Math.sin(Math.PI / k));
    const soll = { seite: 20 * R * Math.sin(Math.PI / k), durchmesser: 20 * R, diagonale: 20 * R * Math.sin((2 * Math.PI) / k), innenwinkel: ((k - 2) * 180) / k }[n.gesucht];
    if (!(k >= 3) || !Number.isFinite(soll)) return `unbekannte Größe ${n.gesucht}`;
    const angabe = n.r ?? n.seite;
    if (!a.text.includes(`${String(angabe).replace('.', ',')} cm`)) return `die Angabe ${angabe} cm steht nicht im Text`;
    if (Math.abs(soll - a.loesung) > 0.5 + 1e-9) return `${n.gesucht} ist ${soll.toFixed(1)}, nicht ${a.loesung}`;
    if (a.toleranz !== 2) return 'eine Heftaufgabe hat die Toleranz 2 (mm oder °)';
    if (!a.heftaufgabe) return 'die Aufgabe ist nicht als Heftaufgabe gekennzeichnet';
    return erg(n, [a.loesung, angabe, k, 360 / k]);
  },
  // Ist das Vieleck im Bild regelmäßig? Alle Seiten gleich lang und alle Innenwinkel gleich groß.
  vieleckform: (n, a) => {
    const b = figurVon(a), E = (b?.punkte ?? []).filter((p) => /^[A-L]$/.test(p.n)).map((p) => p.p), k = E.length;
    if (k < 3) return 'das Bild zeigt kein Vieleck';
    const seiten = E.map((p, i) => len(V(p, E[(i + 1) % k]))), winkel = E.map((p, i) => { const u = V(p, E[(i + 1) % k]), v = V(p, E[(i + k - 1) % k]); return deg(Math.acos(sp(u, v) / len(u) / len(v))); });
    const regel = seiten.every((x) => Math.abs(x - seiten[0]) < 0.02) && winkel.every((x) => Math.abs(x - winkel[0]) < 0.6);
    if (regel !== n.regelmaessig) return `das Vieleck im Bild ist ${regel ? '' : 'nicht '}regelmäßig`;
    if (n.ecken != null && n.ecken !== k) return `das Bild zeigt ${k} Ecken, nicht ${n.ecken}`;
    return null;
  },
  // Parkett: Mit welchen regelmäßigen Vielecken lässt sich eine Fläche lückenlos auslegen? (Innenwinkel teilt 360°.)
  parkett: (n, a) => stufe(optionenVon(a, n), (t) => { const k = ECKZAHL[t.match(/(Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun|Zehn|Zwölf)eck/)?.[1]] ?? (/Quadrat/.test(t) ? 4 : null); return k ? 360 % (((k - 2) * 180) / k) === 0 : undefined; }),
  // Zwei Gitterpunkte ergänzen: Mit den gegebenen Ecken A und C (gegenüberliegend) entsteht genau dieses Viereck, und nur mit diesen beiden Punkten.
  viereckpunkte: (n, a) => {
    const g = a.gitter;
    if (a.format !== 'gitter' || a.eingabe !== 'punkte' || a.loesung.length !== 2) return 'braucht Gitterzeichnen mit genau zwei Punkten';
    const passt = (p, q) => [[n.a, p, n.c, q], [n.a, q, n.c, p]].some((E) => { const v = viereckArt(E); return v?.konvex && v.genau === n.typ; });
    if (!passt(...a.loesung)) return `mit der Lösung entsteht kein ${n.typ}`;
    let andere = 0;
    const alle = []; for (let x = 0; x <= g.b; x++) for (let y = 0; y <= g.h; y++) alle.push([x, y]);
    const ist = (p, q) => p[0] === q[0] && p[1] === q[1];
    for (let i = 0; i < alle.length; i++) for (let j = i + 1; j < alle.length; j++) if (passt(alle[i], alle[j]) && !(a.loesung.some((l) => ist(l, alle[i])) && a.loesung.some((l) => ist(l, alle[j])))) andere++;
    return andere ? `${andere} weitere Punktepaare ergeben auch ein ${n.typ}` : null;
  },
  // Anzahl der Angaben, die man zum Zeichnen braucht.
  bestimmungsstuecke: (n) => {
    const soll = { Quadrat: 1, Rechteck: 2, Raute: 2, Parallelogramm: 3, Drachenviereck: 3, 'gleichschenkliges Trapez': 3, Trapez: 4, Viereck: 5 }[n.typ];
    return soll === n.wert ? erg(n, n.wert) : `${n.typ} braucht ${soll} Angaben, nicht ${n.wert}`;
  },
};
export const VIERECK_ERGEBNIS = Object.fromEntries(Object.keys(VIERECK_SONDER).map((k) => [k, (n) => n.ergebnis ?? []]));
export const VIERECK_ARTEN = Object.keys(VIERECK_SONDER);

// Bild „Haus der Vierecke“.
export function hausBildMaengel(b) {
  const m = [];
  for (const x of b.offen ?? []) if (!HAUSFELDER.includes(x)) m.push(`Haus der Vierecke: unbekanntes Feld ${x}`);
  for (const p of b.markiert ?? []) if (!HAUSPFEILE.includes(p.join('>'))) m.push(`Haus der Vierecke: unbekannter Pfeil ${p.join(' → ')}`);
  if ((b.offen ?? []).length > 3) m.push('Haus der Vierecke: höchstens drei offene Felder');
  return m;
}
// Parallel-Zeichen in einer Figur: Linien mit gleich vielen Pfeilspitzen sind parallel.
export function parMaengel(b) {
  const m = [];
  for (const s of [1, 2]) {
    const l = (b.linien ?? []).filter((x) => x.par === s).map((x) => V(punkt(b, x.a), punkt(b, x.b)));
    if (l.length && (l.length < 2 || l.some((v) => Math.abs(det(v, l[0])) > 0.008 * len(v) * len(l[0])))) m.push(`Figur: Die Linien mit ${s} Pfeilspitze${s > 1 ? 'n' : ''} sind nicht parallel`);
  }
  return m;
}
// Fachsprache in Kapitel 5: „Drachenviereck“ statt „Drachen“.
export function viereckSprachMaengel(a, texte) {
  const alle = texte.join(' \n ');
  return /(?<![A-Za-zÄÖÜäöüß])Drachen(?!viereck)/.test(alle.replace(/in Klasse 5: Drachen/g, '')) ? ['in Klasse 7 heißt es „Drachenviereck“'] : [];
}
