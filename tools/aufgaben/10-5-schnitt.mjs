// Klasse 10, Kapitel 5 (ADR 0090): 5.5 Nullstellen und Schnittpunkte (N1, N2) und die Abstecher X1 „Quadratische Gleichungen grafisch
// lösen“ (R1) und X2 „Quadratische Ungleichungen“ (U1).
// N1: Nullstellen und der Schnittpunkt mit der y-Achse. N2: Schnittpunkte von Parabel und Gerade und von zwei Parabeln; ab M auch
// „zeige, dass es keinen Schnittpunkt gibt“, auf E der Berührpunkt. F und G lesen ab und machen die Punktprobe (dort heißt der Punkt
// „Kreuzung“), ab M wird gerechnet. Die Muster kommen aus Klasse 9 Kapitel 5 (9-5-nullstellen.mjs), ohne dass dort Aufgaben entstehen.
// R1: x² + px + q = 0 wird zu x² = −px − q umgestellt; die x-Werte der Kreuzungen von Normalparabel und Gerade sind die Lösungen.
// U1: Lösung über die Nullstellen und die Öffnung der Parabel; die Antwort ist ein Bereich („1 < x < 3“, „x < 1 oder x > 3“), auf
// F und G auch als Zahlengerade (Ungleichungsbild mit zwei Grenzen).

import { H, T, Z, opt, wahl, zz, mische, n2t, kn, MINUS, pt, par, ger, y, gl, nf, pq, koeff, ausPQ, pbild, bereichFuer, NAMEN, zahl, luecken, LK,
  aw, aussagen, einfach, nullstellenVon, istGerade, FREI, NULLST, SCHNITT, WERT } from './9-5-gemeinsam.mjs';
import { bildVon, urteil } from './9-5-muster.mjs';
import { nullstellen9, schnitt } from './9-5-nullstellen.mjs';
import { loesungen } from '../werkzeug.mjs';
import { S, UNGL, UE, US } from './10-5-gemeinsam.mjs';

const N1 = '10.5.5-N1', N2 = '10.5.5-N2', R1 = '10.5.X1-R1', U1 = '10.5.X2-U1';
const VZ = 'koord-vorzeichen', XY = 'fkt-xy-vertauscht', NY = 'par-nullstelle-y', DA = 'diskriminante-anzahl', SNX = 'par-schnitt-nur-x', SE = 'par-schnitt-einer', LV = 'quad-loesung-vorzeichen', PV = 'pq-vorzeichen';
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const ganzAlle = (l) => l.every((v) => Number.isInteger(r6(v)));
const glied = (x) => `${x < 0 ? MINUS : '+'} ${n2t(Math.abs(x))}`;
const geradeT = (m, b) => gl(ger(m, b));
// Parabel aus den Nullstellen r und s mit dem Faktor a.
const ausNull = (r, s, a = 1) => par(a, (r + s) / 2, r6(-a * ((s - r) / 2) ** 2));
// Nachweis: f(x) = w hat genau diese Lösungen (pruefe-parabeln9, Art „stellen“).
const STELLEN = (f, w, werte) => ({ art: 'stellen', f: nf(f), y: n2t(w), werte: [...werte].sort((u, v) => v - u).map(n2t) });

export function schnitt10() {
  const K = nullstellen9(() => {});

  // ================= N1: Nullstellen und y-Achse =================
  // Wo trifft die Parabel die y-Achse? (x = 0 einsetzen)
  const yAchse = (n) => () => {
    const f = n === 'F' ? par(1, zz(1, 3), zz(-2, 1)) : ausNull(zz(-4, 1), zz(2, 5)), c = y(f, 0), [p] = pq(f);
    if (n === 'F' && (c < 0 || c > 9)) return null;
    const b = bildVon(f);
    if (!b) return null;
    return luecken(Z(T(n, `Das Bild zeigt die Parabel zu ${gl(f, 'normal')}.`, n === 'F' ? 'Lies ab, wo sie die y-Achse trifft.' : 'Berechne den Punkt, an dem sie die y-Achse trifft.'), '({{x}}|{{y}})'),
      { x: LK(0, [[c, XY]]), y: LK(c, [[p, 'par-q-scheitel'], [f.e, 'par-q-scheitel']]) },
      H(n, 'Auf der y-Achse ist x = 0. Setze x = 0 in die Gleichung ein.', ['Bei y = x² − 2x + 5 trifft die Parabel die y-Achse bei (0|5).'], `0² ${glied(p)} · 0 ${glied(c)} = ${n2t(c)}.`.replace('+ 0 · 0', '').replace(/ {2,}/g, ' ')),
      { bild: b, nachweis: [WERT(f, 0, c, { luecke: 'y' }), WERT(f, 0, c, { luecke: 'x' }, 'x')] });
  };
  // Nullstellen und y-Achse zusammen (M, E).
  const achsen = (n) => () => {
    const r = n === 'E' ? wahl([-3.5, -2.5, -0.5, 0.5, 1.5]) : zz(-6, 1), s = r + (n === 'E' ? wahl([1, 3, 5]) : wahl([2, 3, 4, 5, 6])), a = n === 'E' ? wahl([1, -1, 2, 0.5]) : 1, f = ausNull(r, s, a), c = y(f, 0);
    if (r * s === 0 || r + s === 0) return null;
    return luecken(Z(T(n, `Eine Parabel hat die Gleichung ${gl(f, 'normal')}.`, 'Berechne ihre Nullstellen und den Schnittpunkt mit der y-Achse.'), 'x₁ = {{x1}} und x₂ = {{x2}} (x₁ ist die größere Nullstelle)', 'Schnittpunkt mit der y-Achse: (0|{{c}})'),
      { x1: LK(s, [[-s, PV], [-r, PV]]), x2: LK(r, [[-r, PV], [-s, PV]]), c: LK(c, [[s, NY], [-c, VZ]]) },
      H(n, a === 1 ? 'Setze y = 0 und nutze die Lösungsformel. Für die y-Achse setze x = 0.' : 'Setze y = 0 und teile zuerst durch die Zahl vor x². Für die y-Achse setze x = 0.', null, `Die Nullstellen sind ${n2t(s)} und ${n2t(r)}, bei x = 0 ist y = ${n2t(c)}.`),
      { nachweis: [{ ...NULLST(f, [s, r]), luecken: ['x1', 'x2'] }, WERT(f, 0, c, { luecke: 'c' })] });
  };

  S(N1, 'F', [K.ablesen('F'), K.markieren('F'), yAchse('F'), K.tabelleNS('F'), K.ablesen('F', 1), K.anzahlWahl('F', K.zF, { bild: true, tipp: 'Zähle, wie oft die Parabel die x-Achse trifft.' })]);
  S(N1, 'G', [K.xQuadratC('G'), K.ablesen('G'), K.scheitelGelenkt('G'), yAchse('G'), K.markieren('G'), K.xQuadratC('G', true)]);
  S(N1, 'M', [K.formelNS('M'), K.ausklammernNS('M'), achsen('M'), K.diskriminante('M'), K.nsScheitel('M'), K.urteilNS('M', 'formel')]);
  S(N1, 'E', [K.formelNS('E', { r: () => wahl([-3.5, -1.5, 0.5, 2.5]), s: (r) => r + wahl([1, 2, 4]), ungerade: true }), K.qUndZweite('E'), achsen('E'), K.bereichQ('E'), K.urteilNS('E', 'durchx'), K.aussagenZ2('E')]);

  // ================= N2: Schnittpunkte =================
  // Zeigen, dass es keinen Schnittpunkt gibt: gleichsetzen, Diskriminante, Anzahl (M).
  const keinSchnitt = (n) => () => {
    const f = par(1, zz(-2, 2), zz(-2, 3)), g = wahl([true, false]) ? ger(wahl([-2, -1, 1, 2]), zz(-6, 0)) : par(-1, zz(-2, 2), zz(-6, -1)), pk = schnitt(f, g);
    if (!pk || pk.length !== 0) return null;
    const [A, B, C] = koeff(f).map((k, i) => r6(k - koeff(g)[i])), d = istGerade(g) ? { p: B, q: C, a: 1 } : { p: B / A, q: C / A, a: A };
    const D = r6((d.p / 2) ** 2 - d.q);
    if (!Number.isInteger(d.p) || !Number.isInteger(d.q) || D >= 0) return null;
    const diff = ausPQ(d.p, d.q), zeile = `${nf(diff)} = 0`;
    return luecken(Z(T(n, `Die Parabel ${NAMEN[0]} hat die Gleichung ${gl(f, 'normal')}, ${istGerade(g) ? 'die Gerade g' : `die Parabel ${NAMEN[1]}`} die Gleichung ${istGerade(g) ? geradeT(g.m, g.b) : gl(g, 'normal')}.`, 'Zeige mit einer Rechnung, dass sie keinen Schnittpunkt haben.'),
      `Gleichsetzen und umformen${d.a === 1 ? '' : `, dann durch ${n2t(d.a)} teilen`}: ${zeile}`, '(p : 2)² − q = {{D}}', 'Anzahl der Schnittpunkte: {{k}}'),
      { D: LK(D, [[r6((d.p / 2) ** 2 + d.q), 'pq-q-addiert'], [r6(d.p * d.p - d.q), 'pq-halbieren-vergessen']]), k: LK(0, [[1, DA], [2, DA]]) },
      H(n, 'Setze die rechten Seiten gleich und bringe alles auf eine Seite. Ist (p : 2)² − q negativ, hat die Gleichung keine Lösung.', null, `(${n2t(d.p)} : 2)² − ${kn(d.q)} = ${n2t(D)}.`),
      { nachweis: [{ art: 'diskriminante', f: nf(diff), luecke: 'D' }, SCHNITT(f, g, [])] });
  };
  // Den Berührpunkt einer Geraden mit einer Parabel berechnen (E).
  const beruehrPunkt = (n) => () => {
    const u = zz(-3, 3), a = wahl([1, 1, -1, 0.5]), d = zz(-2, 2), e = zz(-3, 3), f = par(a, d, e), m = r6(2 * a * (u - d)), b = r6(y(f, u) - m * u), g = ger(m, b), pk = schnitt(f, g);
    if (!pk || pk.length !== 1 || m === 0 || !Number.isInteger(b)) return null;
    const [[x0, y0]] = pk;
    return luecken(Z(T(n, `Die Gerade ${geradeT(m, b)} berührt die Parabel ${gl(f, 'normal')}.`, 'Berechne den Berührpunkt.'), 'B({{x}}|{{y}})'),
      { x: LK(x0, [[-x0, PV], [y0, XY]]), y: LK(y0, [[x0, SNX], [-y0, VZ]]) },
      H(n, 'Setze gleich und bringe alles auf eine Seite. Beim Berührpunkt hat die Gleichung genau eine Lösung. Setze sie in die Geradengleichung ein.'),
      { nachweis: [{ ...SCHNITT(f, g, pk), luecken: [['x', 'y']] }, { art: 'beruehrt', f: nf(f), g: nf(g) }] });
  };

  S(N2, 'F', [K.markiereKreuzungen('F', 'gerade'), K.kreuzungProbe('F', 'gerade'), K.kreuzungAblesen('F', 'gerade'), K.anzahlKreuz('F', 'gerade'), K.markiereKreuzungen('F', 'parabel', 1), K.kreuzungAblesen('F', 'parabel')]);
  S(N2, 'G', [K.markiereKreuzungen('G', 'gerade'), K.kreuzungProbe('G', 'parabel'), K.kreuzungAblesen('G', 'gerade'), K.anzahlKreuz('G', 'parabel'), K.urteilKreuz('G', 'gerade'), K.markiereKreuzungen('G', 'parabel')]);
  S(N2, 'M', [K.rechnePaar('M', K.zPG('M'), { anzahl: 2 }), K.rechnePaar('M', K.zPP('M', 'auf'), { anzahl: 2 }), K.heftK1('M'), keinSchnitt('M'), K.rechnePaar('M', K.zPP('M', 'gleich'), { anzahl: 1 }), K.urteilNurX('M', 'gerade')]);
  S(N2, 'E', [K.beruehrB('E'), K.rechnePaar('E', K.zPG('E'), { anzahl: 2 }), K.heftK1('E'), beruehrPunkt('E'), K.aussagenK('E', 'gerade'), K.rechnePaar('E', K.zPP('E', 'auf'), { anzahl: 1 })]);

  // ================= R1: grafisch lösen =================
  // Gleichung x² + px + q = 0 mit ganzen Lösungen; die Gerade y = −px − q im Bild mit der Normalparabel.
  const gleichung = (n, anzahl = 2) => {
    for (let i = 0; i < 300; i++) {
      const r = n === 'F' ? zz(0, 3) : zz(-3, 3), s = anzahl === 1 ? r : n === 'F' ? zz(0, 3) : zz(-3, 3);
      if (anzahl === 2 && r === s) continue;
      const p = -(r + s), q = r * s, m = -p, b = -q, xs = [...new Set([r, s])].sort((u, v) => v - u), pk = xs.map((x) => [x, x * x]);
      if (anzahl === 0) { const qq = (p / 2) ** 2 + zz(1, 3); return { p, q: qq, m, b: -qq, xs: [], pk: [], f: ausPQ(p, qq) }; }
      if (Math.max(...pk.map(([, v]) => v)) > 9) continue;
      return { p, q, m, b, xs, pk, f: ausPQ(p, q) };
    }
    return null;
  };
  const rBild = (g) => { const r = bereichFuer([[0, 0], [-1, 1], [1, 1], [-2, 4], [2, 4], ...g.pk]); return r && pbild([[par(1, 0, 0), NAMEN[0]], [ger(g.m, g.b), 'g']], { r }); };
  const glText = (g) => `${nf(g.f)} = 0`;
  const rAblesen = (n, anzahl = 2) => () => {
    const g = gleichung(n, anzahl);
    if (!g) return null;
    const b = rBild(g);
    if (!b) return null;
    const lsg = loesungen(T(n, `Die Gleichung ${glText(g)} wird grafisch gelöst.`, `Das Bild zeigt die Normalparabel y = x² und die Gerade ${geradeT(g.m, g.b)}.`, `Lies die ${anzahl === 1 ? 'Lösung' : 'Lösungen'} der Gleichung ab.`), g.xs.map(n2t),
      [[g.pk.map(([, v]) => n2t(v)), XY], [g.xs.map((x) => n2t(-x)), LV], ...(g.xs.length === 2 ? [[[n2t(g.xs[0])], 'quad-loesung-vergessen']] : [])].filter(([w]) => w.join() !== g.xs.map(n2t).join()),
      H(n, einfach(n) ? 'Suche die Kreuzungen von Parabel und Gerade. Ihre x-Werte sind die Lösungen.' : 'Suche die Schnittpunkte von Parabel und Gerade. Ihre x-Werte sind die Lösungen.', ['Kreuzen sich Parabel und Gerade bei (−1|1) und (2|4), sind −1 und 2 die Lösungen.'], `Die ${einfach(n) ? 'Kreuzungen' : 'Schnittpunkte'} sind ${g.pk.map(([u, v]) => pt(u, v)).join(' und ')}.`),
      { bild: b, nachweis: [STELLEN(g.f, 0, g.xs), SCHNITT(par(1, 0, 0), ger(g.m, g.b), g.pk)] });
    return lsg;
  };
  // Die passende Gerade zur Gleichung wählen (Umstellen nach x²).
  const rGerade = (n) => () => {
    const g = gleichung(n === 'F' ? 'G' : n);
    if (!g || g.m === 0 || g.b === 0) return null;
    const opts = [[g.m, g.b, true], [-g.m, -g.b, false, VZ], [g.m, -g.b, false, VZ], [-g.m, g.b, false, VZ]];
    return aw(T(n, `Die Gleichung ${glText(g)} soll mit der Normalparabel grafisch gelöst werden.`, n === 'M' || n === 'E' ? 'Stelle sie so um, dass links x² steht, und kreuze die passende Gerade an.' : 'Kreuze die passende Gerade an.'),
      opts.map(([m, b, ok, fv]) => opt(geradeT(m, b), ok, fv)),
      H(n, 'Bringe alles außer x² auf die rechte Seite. Dabei ändern sich die Vorzeichen.', ['Aus x² − 3x + 2 = 0 wird x² = 3x − 2.'], `x² = ${geradeT(g.m, g.b).slice(4)}.`),
      { bild: einfach(n) ? rBild(g) : undefined, nachweis: [{ art: 'gl', f: nf(ger(g.m, g.b)) }] });
  };
  // Die Lösungen als x-Werte der Kreuzungen im Lückentext (G).
  const rLuecken = (n) => () => {
    const g = gleichung(n);
    if (!g) return null;
    const b = rBild(g);
    if (!b) return null;
    const [x1, x2] = g.xs;
    return luecken(Z(T(n, `Das Bild zeigt die Normalparabel und die Gerade ${geradeT(g.m, g.b)}.`, `Löse damit die Gleichung ${glText(g)}.`), 'x₁ = {{x1}} und x₂ = {{x2}} (x₁ ist die größere Lösung)'),
      { x1: LK(x1, [[x1 * x1, XY], [-x1, LV]]), x2: LK(x2, [[x2 * x2, XY], [-x2, LV]]) },
      H(n, `Die Gleichung ist umgestellt x² = mx + b. Lies die x-Werte der ${einfach(n) ? 'Kreuzungen' : 'Schnittpunkte'} ab.`, ['Kreuzen sich Parabel und Gerade bei (3|9) und (−1|1), sind 3 und −1 die Lösungen.'], `Die ${einfach(n) ? 'Kreuzungen' : 'Schnittpunkte'} sind ${g.pk.map(([u, v]) => pt(u, v)).join(' und ')}.`),
      { bild: b, nachweis: [{ ...NULLST(g.f, g.xs), luecken: ['x1', 'x2'] }] });
  };
  // Anzahl der Lösungen am Bild (Kreuzungen zählen).
  const rAnzahl = (n) => () => {
    const k = wahl([0, 1, 2]), g = gleichung(n, k);
    if (!g) return null;
    const pk = k === 0 ? [[0, 0]] : g.pk, r = bereichFuer([[0, 0], [-2, 4], [2, 4], ...pk]);
    const b = r && pbild([[par(1, 0, 0), NAMEN[0]], [ger(g.m, g.b), 'g']], { r });
    if (!b) return null;
    const wort = einfach(n) ? ['Keine Kreuzung', 'Genau eine Kreuzung', 'Zwei Kreuzungen'] : ['Keinen Schnittpunkt', 'Genau einen Schnittpunkt', 'Zwei Schnittpunkte'];
    return aw(T(n, `Die Gleichung ${glText(g)} wird grafisch gelöst.`, `Das Bild zeigt die Normalparabel und die Gerade ${geradeT(g.m, g.b)}.`, `Kreuze an, wie viele ${einfach(n) ? 'Kreuzungen' : 'Schnittpunkte'} es gibt.`, 'So viele Lösungen hat die Gleichung.'),
      wort.map((t, i) => opt(`${t}.`, i === k, i === k ? undefined : DA)),
      H(n, 'Zähle die Punkte, an denen sich Parabel und Gerade treffen.', ['Berührt die Gerade die Parabel nur, gibt es genau einen gemeinsamen Punkt.']),
      { bild: b, nachweis: [SCHNITT(par(1, 0, 0), ger(g.m, g.b), g.pk)] });
  };
  // Fehler beim Umstellen beurteilen (M).
  const rUrteil = (n) => () => {
    const g = gleichung('M');
    if (!g || g.m === 0 || g.b === 0) return null;
    return urteil(n, `Für ${glText(g)} zeichne ich die Normalparabel und die Gerade ${geradeT(-g.m, -g.b)}.`, `Das stimmt nicht. Beim Umstellen ändern sich die Vorzeichen. Richtig ist ${geradeT(g.m, g.b)}.`,
      [['Das stimmt.', VZ], [`Das stimmt nicht. Richtig ist ${geradeT(g.m, -g.b)}.`, VZ]], H(n, 'Stelle die Gleichung selbst nach x² um und vergleiche.'),
      { nachweis: [FREI(`Aus ${glText(g)} wird x² = ${geradeT(g.m, g.b).slice(4)}.`), STELLEN(g.f, 0, g.xs)] });
  };
  // Parameter: Für welches b berührt y = mx + b die Normalparabel (E)?
  const rBeruehr = (n) => () => {
    const m = wahl([-6, -4, -2, 2, 4, 6]), b = r6(-(m * m) / 4), f = par(1, 0, 0), g = ger(m, b), x0 = m / 2;
    return zahl(T(n, `Die Gleichung x² = ${m === 1 ? '' : n2t(m)}x + b soll genau eine Lösung haben.`, 'Bestimme b.'), b,
      [[-b, 'pq-vorzeichen'], [-(m * m) / 2, 'pq-halbieren-vergessen'], [0, 'par-q-scheitel']],
      H(n, 'Bei genau einer Lösung berührt die Gerade die Parabel. Bringe alles auf eine Seite: Die Diskriminante muss 0 sein.'),
      { nachweis: [{ art: 'beruehrt', f: nf(f), g: nf(g) }, SCHNITT(f, g, [[x0, x0 * x0]])] });
  };
  // Aussagen zum grafischen Lösen (E).
  const rAussagen = (n) => () => {
    const liste = mische([
      ['Liegt die Gerade y = mx + b ganz unter der Normalparabel, hat x² = mx + b keine Lösung.', true],
      ['Die Lösungen von x² = mx + b sind die y-Werte der Schnittpunkte.', false, XY],
      ['Eine Gerade mit b > 0 schneidet die Normalparabel immer zweimal.', true],
      ['x² − 4 = 0 löst du mit der Geraden y = −4.', false, VZ],
      ['Hat x² + px + q = 0 genau eine Lösung, berührt die Gerade y = −px − q die Normalparabel.', true],
    ]).slice(0, 4);
    return aussagen(T(n, 'Kreuze alle richtigen Aussagen an.'), liste, H(n, 'Skizziere zu jeder Aussage die Normalparabel und eine passende Gerade.'),
      { nachweis: [FREI('Die Lösungen von x² = mx + b sind die x-Werte der Schnittpunkte. Bei b > 0 liegt (0|b) über dem Scheitel, die Gerade schneidet die Parabel also zweimal.')] });
  };

  S(R1, 'F', [rAblesen('F'), rAnzahl('F'), rLuecken('F'), rGerade('F'), rAblesen('F', 1), rAblesen('F')]);
  S(R1, 'G', [rAblesen('G'), rGerade('G'), rLuecken('G'), rAnzahl('G'), rAblesen('G', 1), rLuecken('G')]);
  S(R1, 'M', [rGerade('M'), rAblesen('M'), rUrteil('M'), rAnzahl('M'), rLuecken('M'), rAblesen('M', 1)]);
  S(R1, 'E', [rBeruehr('E'), rGerade('E'), rAussagen('E'), rUrteil('E'), rAnzahl('E'), rAblesen('E')]);

  // ================= U1: quadratische Ungleichungen =================
  // Lösungsbereich als Text: „1 < x < 3“, „x < 1 oder x > 3“ (mit ≤/≥ bei z ≤ oder ≥).
  const BER = {
    zwischen: (r, s, z) => `${n2t(r)} ${'≤≥'.includes(z) ? '≤' : '<'} x ${'≤≥'.includes(z) ? '≤' : '<'} ${n2t(s)}`,
    aussen: (r, s, z) => `x ${'≤≥'.includes(z) ? '≤' : '<'} ${n2t(r)} oder x ${'≤≥'.includes(z) ? '≥' : '>'} ${n2t(s)}`,
  };
  const zieh = (n, o = {}) => {
    for (let i = 0; i < 300; i++) {
      const a = o.a ?? (n === 'F' ? 1 : n === 'G' ? wahl([1, -1]) : wahl([1, -1, 2, -0.5])), r = n === 'F' ? zz(0, 2) : zz(-4, 2), s = r + (n === 'F' ? wahl([2, 4]) : wahl([2, 3, 4, 5, 6])), f = ausNull(r, s, a);
      if (!bildVon(f)) continue;
      const z = o.z ?? (n === 'F' || n === 'G' ? wahl(['<', '>']) : wahl(['<', '>', '≤', '≥'])), unter = z === '<' || z === '≤', innen = (a > 0) === unter;
      return { a, r, s, f, z, unter, art: innen ? 'zwischen' : 'aussen' };
    }
    return null;
  };
  const glU = (u) => `${nf(u.f)} ${u.z} 0`;
  const lage = (u) => (u.unter ? 'unter' : 'über');
  const optU = (u) => {
    const richtig = BER[u.art](u.r, u.s, u.z), anders = BER[u.art === 'zwischen' ? 'aussen' : 'zwischen'](u.r, u.s, u.z);
    const kl = '≤≥'.includes(u.z) ? '≤' : '<', gr = '≤≥'.includes(u.z) ? '≥' : '>';
    return [opt(richtig, true), opt(anders, false, US), opt(`x ${kl} ${n2t(u.s)}`, false, UE), opt(`x ${gr} ${n2t(u.r)}`, false, UE)];
  };
  const HU = (n, u) => H(n, `Bestimme die Nullstellen. Die Lösung sind die x-Werte, bei denen die Parabel ${lage(u)} der x-Achse liegt.`, ['Nullstellen 1 und 3, Parabel nach oben geöffnet: Zwischen 1 und 3 liegt sie unter der x-Achse.'],
    `Die Nullstellen sind ${n2t(u.r)} und ${n2t(u.s)}. Die Parabel ist nach ${u.a > 0 ? 'oben' : 'unten'} geöffnet.`);
  // Am Bild ablesen, wo die Parabel über oder unter der x-Achse liegt.
  const uAblesen = (n, o = {}) => () => {
    const u = zieh(n, o);
    if (!u) return null;
    return aw(T(n, `Das Bild zeigt die Parabel zu ${gl(u.f, 'normal')}.`, `Löse die Ungleichung ${glU(u)}.`, `Kreuze an, für welche x die Parabel ${lage(u)} der x-Achse liegt.`), optU(u), HU(n, u),
      { bild: bildVon(u.f), nachweis: [UNGL(nf(u.f), u.z, u.art, [u.r, u.s])] });
  };
  // Lösung auf der Zahlengeraden wählen (Bildkarten).
  const UB = (art, r, s, voll) => ({ art: 'ungleichungsbild', von: Math.min(r, 0) - 2, bis: Math.max(s, 0) + 2, grenze: r, grenze2: s, richtung: art, voll });
  const uZahlengerade = (n, o = {}) => () => {
    const u = zieh(n, o);
    if (!u) return null;
    const voll = '≤≥'.includes(u.z), karten = mische([[u.art, true], [u.art === 'zwischen' ? 'aussen' : 'zwischen', false, US]]);
    const links = { ...UB('zwischen', u.r, u.s, voll), richtung: 'links', grenze: u.s, grenze2: undefined };
    delete links.grenze2;
    const optionen = [...karten.map(([art, ok, fv]) => ({ bild: UB(art, u.r, u.s, voll), ok, fv })), { bild: links, ok: false, fv: UE }];
    const m = mische(optionen).map((x, i) => ({ ...opt('ABC'[i], x.ok, x.fv), bild: x.bild }));
    const a = aw(T(n, `Das Bild zeigt die Parabel zu ${gl(u.f, 'normal')}.`, `Löse die Ungleichung ${glU(u)}.`, 'Kreuze die passende Zahlengerade an.'), [opt('A', true), opt('B'), opt('C')], HU(n, u),
      { bild: bildVon(u.f), nachweis: [UNGL(nf(u.f), u.z, u.art, [u.r, u.s])] });
    return a && { ...a, optionen: m };
  };
  // Lösung als Lückentext (G: Nullstellen gegeben).
  const uLuecken = (n, o = {}) => () => {
    const u = zieh(n, o);
    if (!u) return null;
    const zeile = u.art === 'zwischen' ? BER.zwischen('{{a}}', '{{b}}', u.z) : BER.aussen('{{a}}', '{{b}}', u.z);
    return luecken(Z(T(n, `Die Parabel zu ${gl(u.f, 'normal')} hat die Nullstellen ${n2t(u.r)} und ${n2t(u.s)}.`, `Ergänze die Lösung der Ungleichung ${glU(u)}.`), `Lösung: ${zeile}`),
      { a: LK(u.r, [[u.s, US], [-u.r, VZ]]), b: LK(u.s, [[u.r, US], [-u.s, VZ]]) }, HU(n, u),
      { bild: einfach(n) ? bildVon(u.f) : undefined, nachweis: [UNGL(nf(u.f), u.z, u.art, [u.r, u.s])] });
  };
  // Rechnen ohne Bild (M, E): Nullstellen selbst bestimmen.
  const uRechnen = (n, o = {}) => () => {
    const u = zieh(n, o);
    if (!u) return null;
    return aw(T(n, `Löse die Ungleichung ${glU(u)}.`, 'Kreuze die Lösung an.'), optU(u),
      H(n, 'Bestimme die Nullstellen. Skizziere die Parabel mit ihrer Öffnung und lies den Bereich ab.', null, `Die Nullstellen sind ${n2t(u.r)} und ${n2t(u.s)}, die Parabel ist nach ${u.a > 0 ? 'oben' : 'unten'} geöffnet.`),
      { nachweis: [UNGL(nf(u.f), u.z, u.art, [u.r, u.s])] });
  };
  // Sonderfälle: keine Nullstelle oder doppelte Nullstelle (E).
  const uSonder = (n) => () => {
    const art = wahl(['keine', 'alle', 'ausser', 'keine2']);
    let f, z, loes, grenzen = [];
    if (art === 'keine' || art === 'alle') { f = par(1, zz(-3, 3), zz(1, 4)); z = art === 'keine' ? '<' : '>'; loes = art === 'keine' ? 'Keine Zahl erfüllt die Ungleichung.' : 'Alle Zahlen erfüllen die Ungleichung.'; }
    else { const d = wahl([-3, -2, -1, 1, 2, 3]); f = par(1, d, 0); z = art === 'ausser' ? '>' : '<'; loes = art === 'ausser' ? `Alle Zahlen außer ${n2t(d)}.` : 'Keine Zahl erfüllt die Ungleichung.'; grenzen = art === 'ausser' ? [d] : []; }
    const bereich = art === 'keine2' ? 'keine' : art;
    const andere = ['Keine Zahl erfüllt die Ungleichung.', 'Alle Zahlen erfüllen die Ungleichung.', ...(f.e === 0 ? [`Alle Zahlen außer ${n2t(f.d)}.`, `x = ${n2t(f.d)}`] : [`x < ${n2t(f.d)}`])].filter((t) => t !== loes);
    return aw(T(n, `Löse die Ungleichung ${nf(f)} ${z} 0.`, 'Kreuze die Lösung an.'), [opt(loes, true), ...andere.map((t) => opt(t, false, UE))],
      H(n, 'Bestimme den Scheitel. Liegt er über oder auf der x-Achse, gibt es höchstens eine Nullstelle.'), { nachweis: [UNGL(nf(f), z, bereich, grenzen)] });
  };
  // Fehler beurteilen: nur eine Grenze oder die falsche Seite.
  const uUrteil = (n, fehler) => () => {
    const u = zieh(n === 'E' ? 'M' : n, { a: 1, z: fehler === 'seite' ? '<' : '>' });
    if (!u) return null;
    const falsch = fehler === 'seite' ? BER.aussen(u.r, u.s, u.z) : `x > ${n2t(u.s)}`, richtig = BER[u.art](u.r, u.s, u.z);
    return urteil(n, `Die Lösung von ${glU(u)} ist ${falsch}.`, `Das stimmt nicht. Die Lösung ist ${richtig}.`, [['Das stimmt.', fehler === 'seite' ? US : UE], [`Das stimmt nicht. Die Lösung ist x ${u.z} ${n2t(u.r)}.`, UE]],
      HU(n, u), { nachweis: [UNGL(nf(u.f), u.z, u.art, [u.r, u.s])] });
  };
  // Sachaufgabe: Wurf (E). Wann ist der Ball höher als h?
  const uWurf = (n) => () => {
    const r = zz(1, 2), s = r + wahl([2, 4, 6]), a = -0.5, h = Math.ceil((r * s) / 2) + zz(0, 1), f = ausNull(r, s, a), g = par(a, f.d, r6(f.e + h));
    if (y(g, 0) < 0 || g.e > 12) return null;
    const ns = nullstellenVon(g).filter((x) => Number.isInteger(r6(2 * x)));
    return aw(T(n, `Ein Ball fliegt auf der Bahn y = ${nf(g)}. Dabei ist x die Weite und y die Höhe in Metern.`, `Bestimme die Weiten, bei denen der Ball höher als ${h} m ist.`, 'Kreuze an.'),
      [opt(BER.zwischen(r, s, '>'), true), opt(BER.aussen(r, s, '>'), false, US), opt(`x > ${n2t(r)}`, false, UE), ...(ns.length === 2 ? [opt(BER.zwischen(ns[1], ns[0], '>'), false, 'sach-frage-verfehlt')] : [opt(`x < ${n2t(s)}`, false, UE)])].filter((o, i, l) => l.findIndex((x) => x.text === o.text) === i),
      H(n, `Löse die Ungleichung ${nf(g)} > ${h}. Bringe ${h} auf die linke Seite.`), { nachweis: [UNGL(nf(f), '>', 'zwischen', [r, s]), FREI(`${nf(g)} > ${h} heißt ${nf(f)} > 0.`)] });
  };

  S(U1, 'F', [uAblesen('F', { z: '<' }), uZahlengerade('F'), uLuecken('F'), uAblesen('F', { z: '>' }), uZahlengerade('F'), uLuecken('F')]);
  S(U1, 'G', [uAblesen('G'), uZahlengerade('G'), uLuecken('G', { a: -1 }), uAblesen('G', { a: -1 }), uLuecken('G'), uZahlengerade('G', { a: -1 })]);
  S(U1, 'M', [uRechnen('M'), uRechnen('M', { a: -1 }), uLuecken('M'), uUrteil('M', 'seite'), uRechnen('M', { z: '≤' }), uZahlengerade('M')]);
  S(U1, 'E', [uSonder('E'), uRechnen('E', { a: wahl([2, -0.5]) }), uUrteil('E', 'grenze'), uWurf('E'), uSonder('E'), uRechnen('E', { z: '≥' })]);
}
