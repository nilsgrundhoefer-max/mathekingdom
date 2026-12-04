// Klasse 8, Kapitel 4 (ADR 0071): 4.6 Lösungsvielfalt (L1 am Bild und über Steigung und y-Achsenabschnitt, L2 rechnerisch).
// Es heißt „keine Lösung“, „genau eine Lösung“ und „unendlich viele Lösungen“. F und G entscheiden am Bild oder an Wertetabellen,
// M über m und b (ab M heißt es „identisch“), E rechnet bis 0 = 5 oder 0 = 0 und bestimmt Parameter.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs as sechs8, zuordnen, H, zt, qt, kl, zahl, luecken, lk, wbild, karten, lueckenGl, ks, gerade, gitterpunkte, Q, q, mal, neg, ganz, FREI, URTEIL,
  G, GY, GS, loese, SYS, ANZAHL, sysBild, R, zweiGeraden, yBei, ANZ, GLEICHE, BILDSYS, TEIL } from './8-4-lgs.mjs';

const L1 = '8.4.6-L1', L2 = '8.4.6-L2';
const SATZ = { keine: 'Es gibt keine Lösung.', eine: 'Es gibt genau eine Lösung.', unendlich: 'Es gibt unendlich viele Lösungen.' };
const einzig = (liste, schl = (x) => JSON.stringify(x)) => liste.filter((x, i) => liste.findIndex((y) => schl(y) === schl(x)) === i);
const verwechselt = (a, art) => (a !== 'eine' && art !== 'eine' && a !== art ? 'lgs-parallel-unendlich' : undefined);
// Die drei Fälle als Antworten, ab M mit einer vierten und auf E mit einer fünften Antwort.
const anzOpt = (n, art) => [...['keine', 'eine', 'unendlich'].map((a) => opt(SATZ[a], a === art, verwechselt(a, art))),
  ...(n === 'M' || n === 'E' ? [opt('Es gibt genau zwei Lösungen.', false)] : []), ...(n === 'E' ? [opt('Das lässt sich ohne Zeichnung nicht entscheiden.', false)] : [])];
const mit = (f) => (f < 0 ? `(${zt(f)})` : String(f));

// sechs ist austauschbar: Klasse 10 Kapitel 5 (ADR 0090) holt sich mit vielfalt8(() => {}) die Bausteine, ohne Aufgaben zu erzeugen.
export function vielfalt8(sechs = sechs8) {
  // ---------- Systeme ----------
  const allg = (m, b, k) => GS(mal(neg(m), k), k, mal(b, k));
  // form 'y': beide Gleichungen beginnen mit y. 'g2': Gleichung (2) in der Form ax + by = c. 'beide': beide in dieser Form.
  const fertig = (n, art, m1, b1, m2, b2, o, r, v = {}) => { const y1 = GY(m1, b1), y2 = GY(m2, b2), form = o.form ?? 'y', k1 = q(m1).n, k2 = q(m2).n;
    const g1 = form === 'beide' ? allg(m1, b1, k1 * wahl([1, -1])) : k1 === 1 ? y1 : allg(m1, b1, k1);
    const g2 = form !== 'y' ? allg(m2, b2, k2 * wahl(art === 'unendlich' ? [2, -2, 3] : [1, -1, 2]))
      : art === 'unendlich' ? (n === 'F' ? G([[1, 'y'], [neg(m2), 'x']], [[b2, '']]) : allg(m2, b2, wahl([1, 2]))) : y2;
    return { ...v, art, r, m1, b1, m2, b2, y1, y2, g1, g2 }; };
  const sys = (n, art, o = {}) => { const r = R(n);
    if (art === 'eine') { const v = zweiGeraden(n, { bild: true }); return fertig(n, art, v.m1, v.b1, v.m2, v.b2, o, r, v); }
    return suche(() => { const m = n === 'F' ? Q(wahl([1, 2])) : o.bruch ? Q(wahl([1, -1, 3, -3]), 2) : Q(wahl(n === 'G' ? [-2, -1, 1, 2] : [-3, -2, -1, 1, 2, 3]));
      const b1 = Q(n === 'F' ? zz(0, 5) : zz(-4, 4)), b2 = art === 'unendlich' ? b1 : Q(b1.z + wahl(n === 'F' ? [-3, -2, 2, 3, 4] : [-4, -3, -2, 2, 3, 4]));
      return fertig(n, art, m, b1, m, b2, o, r); },
    (s) => gitterpunkte(s.m1, s.b1, r).length >= 3 && gitterpunkte(s.m2, s.b2, r).length >= 3 && Math.abs(s.b2.z) <= (n === 'F' ? 8 : 5) && (n !== 'F' || s.b2.z >= 0)
      && (o.ohneNull ? s.b1.z !== 0 && s.b2.z !== 0 : true) && s.g1.text !== s.g2.text);
  };
  // Liegen beide Geraden aufeinander, zeigt das Bild eine Linie mit beiden Namen.
  const bild = (s) => { if (s.art !== 'unendlich') return sysBild(s.r, s.y1, s.y2); const b = sysBild(s.r, s.y1, null); if (b) b.linien[0].n = 'g, h'; return b; };
  // Gleichung (2) ist das f-Fache von Gleichung (1), bis auf die rechte Seite: (1) · f − (2) ergibt 0 = d.
  const sysF = (n, art, o = {}) => suche(() => { const a = wahl([1, 2, 3, -2]), b = wahl([1, -1, 2, 3]), c1 = suche(() => zz(-6, 9), (v) => v !== 0), f = wahl([2, 3, -2]), d = art === 'unendlich' ? 0 : suche(() => zz(-5, 6), (v) => v !== 0);
    const c2 = c1 * f - d, nullform = (x, y, c) => G([[x, 'x'], [y, 'y'], [-c, '']], [[0, '']]);
    return { art, a, b, c1, c2, f, d, g1: o.nullform ? nullform(a, b, c1) : GS(a, b, c1), g2: GS(a * f, b * f, c2) }; }, (s) => Math.abs(s.c2) <= 30 && s.c2 !== 0 && s.c2 !== s.c1);

  // ---------- Hilfen ----------
  const FALL = { eine: 'Die Geraden treffen sich in genau einem Punkt.', keine: 'Die Geraden sind parallel. Sie haben keinen gemeinsamen Punkt.', unendlich: 'Die Geraden liegen aufeinander. Jeder Punkt gehört zu beiden Geraden.' };
  const HB = (n, art) => H(n, 'Jeder gemeinsame Punkt der beiden Geraden ist eine Lösung.', 'Parallele Geraden treffen sich nie. Dann gibt es keine Lösung.', FALL[art]);
  const HMB = (n, s) => H(n, 'Vergleiche die Steigungen und die y-Achsenabschnitte. Gleiche Steigung und verschiedene y-Achsenabschnitte: keine Lösung. Beides gleich: unendlich viele Lösungen.',
    'Verschiedene Steigungen: Die Geraden schneiden sich in genau einem Punkt.', `Nach y umgestellt: ${s.y1.text} und ${s.y2.text}.`);
  const HRECH = (n, s) => H(n, 'Vervielfache eine Gleichung so, dass beim Subtrahieren beide Variablen wegfallen. Entscheide dann: Eine falsche Aussage heißt keine Lösung, eine wahre Aussage unendlich viele Lösungen.',
    `Rechne (1) · ${mit(s.f)} − (2).`, `Es entsteht 0 = ${zt(s.d)}.`);

  // ================= L1: Lösungsvielfalt am Bild und über m und b =================
  const lBild = (n, art, o = {}) => () => { const s = sys(n, art), b = bild(s);
    if (!b) return null;
    return auswahl(Z(...(o.mitGl ? SYS(s.g1, s.g2) : []), 'Das Bild zeigt die Geraden g und h.', ...(art === 'unendlich' ? ['Beide Geraden liegen genau aufeinander.'] : []), 'Kreuze die Zahl der Lösungen an.'), anzOpt(n, art), HB(n, art),
      { bild: b, nachweis: [{ art: 'bildanzahl', anzahl: art }, ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  const lKarten = (n, art) => () => { const e = sys(n, 'eine'), k = sys(n, 'keine'), u = sys(n, 'unendlich'), namen = mische(['A', 'B', 'C']), b = [bild(e), bild(k), bild(u)];
    if (b.some((x) => !x)) return null;
    return karten(Z(`Ein Gleichungssystem hat ${ANZAHL[art]}.`, 'Zwei Geraden auf derselben Stelle sehen aus wie eine Linie.', 'Kreuze das passende Bild an.'),
      [[namen[0], b[0], art === 'eine', verwechselt('eine', art)], [namen[1], b[1], art === 'keine', verwechselt('keine', art)], [namen[2], b[2], art === 'unendlich', verwechselt('unendlich', art)]], HB(n, art), { nachweis: [{ art: 'kartenanzahl', anzahl: art }] }); };
  const lSatzF = (n) => () => { const s = sys(n, 'keine'), b = bild(s);
    if (!b) return null;
    return auswahl(Z('Das Bild zeigt die Geraden g und h.', 'Die Geraden sind parallel.', 'Kreuze den passenden Satz an.'), [opt('Die Geraden haben keinen gemeinsamen Punkt.', true), opt('Die Geraden haben genau einen gemeinsamen Punkt.', false), opt('Die Geraden haben unendlich viele gemeinsame Punkte.', false, 'lgs-parallel-unendlich')],
      H(n, 'Parallele Geraden haben überall denselben Abstand.', 'Sie treffen sich deshalb nie.', 'Es gibt keinen gemeinsamen Punkt und keine Lösung.'), { bild: b, nachweis: [{ art: 'bildanzahl', anzahl: 'keine' }, FREI('Parallele Geraden haben keinen gemeinsamen Punkt')] }); };
  // Eine parallele Gerade zeichnen: Das System aus g und h hat dann keine Lösung.
  const lZeichne = (n) => () => { const s = sys(n, 'keine'), r = s.r, p = gitterpunkte(s.m1, s.b1, r), bsp = gitterpunkte(s.m2, s.b2, r);
    return { format: 'gitter', eingabe: 'linie', linie: 'gerade', text: Z('Das Bild zeigt die Gerade g.', `Sie gehört zur Gleichung ${s.y1.text}.`, 'Zeichne eine Gerade h dazu.', 'Das Gleichungssystem aus g und h soll keine Lösung haben.', 'Tippe dazu zwei Punkte an.'),
      gitter: ks(r, { linien: [gerade(s.m1, s.b1, r, 'g')] }), bedingung: { art: 'parallel', zu: [p[0], p.at(-1)] }, beispiel: [bsp[0], bsp.at(-1)], typischeFehler: [{ bedingung: { art: 'gerade', a: p[0], b: p.at(-1) }, fehlvorstellung: 'lgs-parallel-unendlich' }],
      hilfen: H(n, 'Keine Lösung heißt: Die Geraden treffen sich nie. Zeichne h parallel zu g.', 'Parallele Geraden haben dieselbe Steigung.', `Gehe von einem Punkt aus genauso weiter wie g. Ein Beispiel ist die Gerade ${s.y2.text}.`), nachweis: [{ art: 'parallelzu', gleichungen: [s.y1.text] }] }; };
  const lGleichungen = (n, art, o = {}) => () => { const s = sys(n, art, o);
    return auswahl(n === 'G' ? Z(...SYS(s.g1, s.g2), 'Vergleiche die Zahlen vor x.', 'Vergleiche dann die Zahlen ohne x.', 'Kreuze die Zahl der Lösungen an.') : Z(...SYS(s.g1, s.g2), 'Stelle beide Gleichungen nach y um. Bestimme dann die Zahl der Lösungen.'), anzOpt(n, art), HMB(n, s), { nachweis: [ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  const lKartenGl = (n) => () => { const s = sys(n, 'keine'), namen = mische(['A', 'B', 'C']), b = [sysBild(s.r, s.y1, s.y2), gitterpunkte(neg(s.m2), s.b2, s.r).length >= 3 ? sysBild(s.r, s.y1, GY(neg(s.m2), s.b2)) : null, sysBild(s.r, s.y1, null)];
    if (b.some((x) => !x)) return null;
    return karten(Z('Ein Bild zeigt die Geraden zu beiden Gleichungen.', ...SYS(s.g1, s.g2), 'Kreuze das passende Bild an.'), [[namen[0], b[0], true], [namen[1], b[1], false, 'fkt-steigung-vorzeichen'], [namen[2], b[2], false, 'lgs-parallel-unendlich']],
      H(n, 'Vergleiche die Zahlen vor x. Sind sie gleich, dann sind die Geraden parallel.', 'Lies bei jeder Geraden den y-Achsenabschnitt ab.', FALL.keine), { nachweis: [{ art: 'bildkarte', gleichungen: [s.g1.text, s.g2.text] }, ANZ(s.g1, s.g2, 'keine')] }); };
  const lErgaenze = (n) => () => { const s = sys(n, 'keine', { ohneNull: true }), m = s.m1.z, b2 = s.b2.z;
    if (s.b1.z === m || Math.abs(m) === 1) return null;
    return luecken(Z(`(1) ${s.y1.text}`, `(2) y = {{m}}x ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)}`, 'Das Gleichungssystem soll keine Lösung haben.', 'Ergänze die Zahl vor x.'), { m: lk(m, [[-m, 'fkt-steigung-vorzeichen'], [s.b1.z, 'fkt-m-b-vertauscht']]) },
      H(n, 'Keine Lösung heißt: Die Geraden sind parallel.', 'Parallele Geraden haben dieselbe Steigung.', `In Gleichung (1) steht vor x die Zahl ${zt(m)}.`), { bild: sysBild(s.r, s.y1, null) ?? undefined, nachweis: [ANZ(s.y1, s.y2, 'keine')] }); };
  const lErgaenzeM = (n) => () => { const s = sys(n, 'unendlich', { form: 'beide', ohneNull: true }), m = s.m1, b = s.b1;
    if (Math.abs(m.z) === 1 || m.z === b.z) return null;
    return lueckenGl(Z(`(1) ${s.g1.text}`, 'Die Gerade zu Gleichung (2) soll mit der Geraden zu Gleichung (1) identisch sein. Dann hat das Gleichungssystem unendlich viele Lösungen. Ergänze Gleichung (2).'), m, b, [[-m.z, 'gl-gegenoperation'], [b.z, 'fkt-m-b-vertauscht']], [[m.z, 'fkt-m-b-vertauscht']],
      H(n, 'Identische Geraden haben dieselbe Steigung und denselben y-Achsenabschnitt. Stelle Gleichung (1) nach y um.', 'Bringe das Glied mit x auf die andere Seite und teile durch die Zahl vor y.', `Aus Gleichung (1) wird ${s.y1.text}.`), { nachweis: [ANZ(s.g1, s.y1, 'unendlich'), GLEICHE(s.g1, s.y1)] }); };
  const lZuordnen = (n) => () => { const o = { form: n === 'M' ? 'g2' : 'beide', bruch: false }, l = mische(['eine', 'keine', 'unendlich'].map((a) => sys(a === 'eine' ? 'M' : n, a, a === 'keine' && n === 'E' ? { ...o, bruch: true } : o)));
    const fuer = (s) => (s.art === 'eine' ? (n === 'M' ? [s.y1, allgVon(s)] : [allgVon({ ...s, m2: s.m1, b2: s.b1 }), allgVon(s)]) : [s.g1, s.g2]);
    const texte = l.map((s) => fuer(s).map((g) => g.text).join(' und '));
    if (einzig(texte).length < 3 || texte.some((t) => t.length > 34)) return null;
    return zuordnen('Ordne jedem Gleichungssystem die Zahl der Lösungen zu.', l.map((s, i) => [texte[i], ANZAHL[s.art]]), H(n, 'Stelle jede Gleichung nach y um. Vergleiche dann Steigung und y-Achsenabschnitt.', 'Gleiche Steigung, verschiedener y-Achsenabschnitt: keine Lösung. Beides gleich: unendlich viele Lösungen.', 'Verschiedene Steigungen bedeuten genau eine Lösung.'), { nachweis: [{ art: 'zuordnunganzahl' }] }); };
  const allgVon = (s) => allg(s.m2, s.b2, q(s.m2).n * wahl([1, -1]));
  const lBegruende = (n) => () => { const art = wahl(['keine', 'unendlich']), s = sys(n, art, { form: 'g2' });
    const o = art === 'keine' ? [opt('Es gibt keine Lösung, denn die Steigungen sind gleich und die y-Achsenabschnitte verschieden.', true), opt('Es gibt unendlich viele Lösungen, denn die Steigungen sind gleich.', false, 'lgs-parallel-unendlich'), opt('Es gibt genau eine Lösung, denn die y-Achsenabschnitte sind verschieden.', false), opt('Es gibt keine Lösung, denn die Steigungen sind verschieden.', false)]
      : [opt('Es gibt unendlich viele Lösungen, denn Steigung und y-Achsenabschnitt sind gleich.', true), opt('Es gibt keine Lösung, denn die Steigungen sind gleich.', false, 'lgs-parallel-unendlich'), opt('Es gibt genau eine Lösung, denn die Gleichungen sehen verschieden aus.', false), opt('Es gibt unendlich viele Lösungen, denn die Steigungen sind verschieden.', false)];
    return auswahl(Z(...SYS(s.g1, s.g2), 'Kreuze die richtige Aussage mit Begründung an.'), o, HMB(n, s), { nachweis: [ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  const lMehrfach = (n, art, o = {}) => () => { const form = n === 'M' ? 'g2' : 'beide', andere = art === 'keine' ? 'unendlich' : 'keine', anz = n === 'M' ? 4 : 5;
    const l = einzig([sys(n, art, { form }), sys(n, art, { form }), sys(n, andere, { form }), (() => { const s = sys('M', 'eine'); return { ...s, g1: s.y1, g2: allgVon(s) }; })(), sys(n, andere, { form })].slice(0, anz), (s) => `${s.g1.text}${s.g2.text}`);
    if (l.length < anz || l.some((s) => `${s.g1.text} und ${s.g2.text}`.length > 36)) return null;
    return auswahl(`${o.rechnen ? 'Prüfe rechnerisch. ' : ''}Kreuze alle Gleichungssysteme an, die ${ANZAHL[art]} haben.`, l.map((s) => opt(`${s.g1.text} und ${s.g2.text}`, s.art === art, verwechselt(s.art, art))),
      H(n, o.rechnen ? 'Vervielfache eine Gleichung so, dass beide Variablen wegfallen. Eine falsche Aussage heißt keine Lösung, eine wahre Aussage unendlich viele Lösungen.' : 'Stelle jede Gleichung nach y um. Vergleiche dann Steigung und y-Achsenabschnitt.', 'Verschiedene Steigungen bedeuten genau eine Lösung.', 'Zwei der Gleichungssysteme passen.'), { mehrfach: true, nachweis: [{ art: 'optionsysteme', anzahl: art }] }); };
  // Parameter: c für unendlich viele Lösungen, a für keine Lösung.
  const paramC = (n, heft) => () => { const s = sysF(n, 'unendlich'), c = s.c2;
    return zahl(Z(heft ? 'Im Heft: Stelle beide Gleichungen nach y um.' : null, `(1) ${s.g1.text}`, `(2) ${s.g2.links} = c`, `Bestimme c so, dass das Gleichungssystem unendlich viele Lösungen hat.${heft ? ' Begründe mit Steigung und y-Achsenabschnitt.' : ''}`), c, null, [[s.c1, 'lgs-eine-seite-vervielfacht'], [-c, 'vorzeichen-vergessen']],
      H(n, 'Unendlich viele Lösungen gibt es, wenn Gleichung (2) ein Vielfaches von Gleichung (1) ist. Vergleiche die Zahlen vor x.', `Gleichung (2) ist Gleichung (1) mal ${mit(s.f)}.`, `Rechne ${zt(s.c1)} · ${mit(s.f)}.`), { nachweis: [ANZ(s.g1, s.g2, 'unendlich'), `${zt(s.c1)} · ${mit(s.f)} = ${zt(c)}`] }); };
  const paramA = (n, heft) => () => { const s = sysF(n, 'keine'), a = s.a * s.f;
    if (Math.abs(s.a) === 1 && false) return null;
    return zahl(Z(heft ? 'Im Heft: Untersuche das Gleichungssystem rechnerisch.' : null, `(1) ${s.g1.text}`, `(2) ${s.g2.text.replace(/^−?\d*x/, 'ax')}`, `Bestimme a so, dass das Gleichungssystem keine Lösung hat.${heft ? ' Zeige dann, dass beim Rechnen eine falsche Aussage entsteht.' : ''}`), a, null, [[s.a, 'lgs-eine-seite-vervielfacht'], [-a, 'vorzeichen-vergessen']],
      H(n, 'Keine Lösung gibt es, wenn die linke Seite von Gleichung (2) ein Vielfaches der linken Seite von Gleichung (1) ist, die rechte Seite aber nicht. Vergleiche die Zahlen vor y.', `Vor y steht in Gleichung (2) das ${Math.abs(s.f)}-Fache.`, `Rechne ${zt(s.a)} · ${mit(s.f)}.`), { nachweis: [ANZ(s.g1, s.g2, 'keine'), `${zt(s.a)} · ${mit(s.f)} = ${zt(a)}`] }); };
  const lFehler = (n) => () => { const s = sys(n, 'keine', { form: 'g2' }), kn = kind();
    return auswahl(Z(`${kn} sagt: „Beide Geraden haben die Steigung ${qt(s.m1)}. Also hat das Gleichungssystem unendlich viele Lösungen.“ Beurteile die Aussage.`, ...SYS(s.g1, s.g2)),
      [opt('Das stimmt nicht. Die y-Achsenabschnitte sind verschieden, also gibt es keine Lösung.', true), opt('Das stimmt.', false, 'lgs-parallel-unendlich'), opt('Das stimmt nicht. Die Steigungen sind verschieden, also gibt es genau eine Lösung.', false), opt('Das stimmt nicht. Gleiche Steigungen bedeuten immer genau eine Lösung.', false), opt('Das stimmt. Gleiche Steigung bedeutet immer dieselbe Gerade.', false, 'lgs-parallel-unendlich')],
      HMB(n, s), { nachweis: [URTEIL(false), ANZ(s.g1, s.g2, 'keine', { ziel: 'option' })] }); };
  const lHeft1 = (n) => () => { const s = sys(n, 'keine', { form: 'beide', ohneNull: true }), m = s.m1.z;
    if (s.b1.z === m || s.b1.z === -m) return null;
    return zahl(Z('Im Heft: Stelle beide Gleichungen nach y um und zeichne die Geraden.', ...SYS(s.g1, s.g2), 'Die Geraden sind parallel, das Gleichungssystem hat keine Lösung. Gib die Steigung der beiden Geraden an.'), m, null, [[-m, 'fkt-steigung-vorzeichen'], [s.b1.z, 'fkt-m-b-vertauscht']],
      H(n, 'Bringe das Glied mit x auf die andere Seite und teile durch die Zahl vor y.', 'Die Steigung ist die Zahl vor x.', `Aus Gleichung (1) wird ${s.y1.text}.`), { nachweis: [ANZ(s.g1, s.g2, 'keine'), GLEICHE(s.g1, s.y1)] }); };

  const lNicht = (n, heft) => () => { const s = sys('M', 'keine', { ohneNull: true }), m = s.m1.z, b2 = s.b2.z, g1 = heft ? allg(s.m1, s.b1, wahl([2, -2, 3])) : s.y1;
    if (s.b1.z === m || Math.abs(m) === 1) return null;
    return zahl(Z(heft ? 'Im Heft: Stelle Gleichung (1) nach y um.' : null, `(1) ${g1.text}`, `(2) y = ax ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)}`, heft ? 'Für einen einzigen Wert von a hat das Gleichungssystem keine Lösung. Bestimme diesen Wert und begründe mit der Steigung.' : 'Für einen einzigen Wert von a hat das Gleichungssystem nicht genau eine Lösung. Bestimme diesen Wert.'), m, null, [[-m, 'fkt-steigung-vorzeichen'], [s.b1.z, 'fkt-m-b-vertauscht']],
      H(n, 'Genau eine Lösung gibt es immer, wenn die Steigungen verschieden sind. Gesucht ist also die Steigung, bei der die Geraden parallel sind.'), { nachweis: [ANZ(g1, s.y2, 'keine'), ANZ(g1, GY(m + 1, b2), 'eine')] }); };

  sechs(L1, 'F', [lBild('F', 'keine'), lBild('F', 'eine'), lKarten('F', 'keine'), lBild('F', 'unendlich'), lSatzF('F'), lKarten('F', 'unendlich')]);
  sechs(L1, 'G', [lBild('G', 'keine', { mitGl: true }), lZeichne('G'), lGleichungen('G', 'keine'), lBild('G', 'unendlich', { mitGl: true }), lKartenGl('G'), lErgaenze('G')]);
  sechs(L1, 'M', [lGleichungen('M', 'keine', { form: 'g2' }), lZuordnen('M'), lBegruende('M'), lErgaenzeM('M'), lHeft1('M'), lMehrfach('M', 'keine')]);
  sechs(L1, 'E', [paramC('E'), lFehler('E'), lMehrfach('E', 'unendlich'), paramA('E'), lNicht('E', true), lZuordnen('E')]);

  // ================= L2: Lösungsvielfalt rechnerisch =================
  const tabs = (s, xs) => wbild({ n: '(1)', namen: ['x', 'y'], paare: xs.map((x) => [x, yBei(s.g1, x).z]) }, { n: '(2)', namen: ['x', 'y'], paare: xs.map((x) => [x, yBei(s.g2, x).z]) });
  const lTab = (n, art) => () => { const s = sys(n, art), von = art === 'eine' ? Math.max(n === 'F' ? 0 : -9, s.x - zz(1, 3)) : n === 'F' ? zz(0, 2) : zz(-3, 0), xs = Array.from({ length: 5 }, (_, i) => von + i);
    if (!xs.every((x) => [s.g1, s.g2].every((g) => ganz(yBei(g, x)) && Math.abs(yBei(g, x).z) <= 30 && (n !== 'F' || yBei(g, x).z >= 0)))) return null;
    const d = Math.abs(s.b1.z - s.b2.z);
    return auswahl(Z('Die Wertetabellen gehören zu den Gleichungen (1) und (2).', ...SYS(s.g1, s.g2), 'Vergleiche die Tabellen Spalte für Spalte.', 'Kreuze die Zahl der Lösungen an.'), anzOpt(n, art),
      H(n, 'Ein Zahlenpaar in beiden Tabellen ist eine Lösung.', 'Sind die y-Werte immer um dieselbe Zahl verschieden, gibt es keine Lösung.', art === 'keine' ? `Die y-Werte sind in jeder Spalte um ${d} verschieden.` : art === 'eine' ? `Bei x = ${zt(s.x)} steht in beiden Tabellen y = ${zt(s.y)}.` : 'Beide Tabellen sind gleich. Jedes Zahlenpaar ist eine Lösung.'),
      { bild: tabs(s, xs), nachweis: [{ art: 'tabellen', gleichungen: [s.g1.text, s.g2.text] }, ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  // Subtrahieren: Beide Variablen fallen weg, es bleibt 0 = d.
  const geordnet = (n) => { const s = sys(n, 'keine', { ohneNull: true }); return n === 'F' && s.b1.z < s.b2.z ? { ...s, b1: s.b2, b2: s.b1, y1: s.y2, y2: s.y1, g1: s.g2, g2: s.g1 } : s; };
  const lSub = (n) => () => { const s = geordnet(n), d = s.b1.z - s.b2.z, b = bild(s);
    if (!b) return null;
    return luecken(Z(...SYS(s.y1, s.y2), 'Subtrahiere Gleichung (2) von Gleichung (1).', 'Ergänze.', '0 = {{d}}'), { d: lk(d, [[-d, 'lgs-subtraktion-vorzeichen'], [s.b1.z + s.b2.z, 'lgs-subtraktion-vorzeichen']].filter(([w]) => w !== d)) },
      H(n, 'Links steht y minus y. Das ergibt 0.', 'Rechts fallen die Glieder mit x weg.', `Rechts bleibt ${zt(s.b1.z)} − ${kl(s.b2.z)}.`), { bild: b, nachweis: [`${zt(s.b1.z)} − ${kl(s.b2.z)} = ${zt(d)}`, ANZ(s.y1, s.y2, 'keine'), BILDSYS(s.y1, s.y2)] }); };
  const lSatz = (n) => () => { const s = geordnet(n), d = s.b1.z - s.b2.z, b = bild(s);
    if (!b) return null;
    const zeilen = n === 'F' ? [`Beim Subtrahieren entsteht 0 = ${d}.`] : [`Beim Gleichsetzen entsteht ${s.y1.rechts} = ${s.y2.rechts}.`, 'Auf beiden Seiten steht dasselbe Glied mit x.'];
    return auswahl(Z(...SYS(s.y1, s.y2), ...zeilen, 'Kreuze den passenden Satz an.'), [opt('Das stimmt für keine Zahl. Es gibt keine Lösung.', true), opt('Das stimmt für jede Zahl. Es gibt unendlich viele Lösungen.', false, 'lgs-parallel-unendlich'), opt('Es gibt genau eine Lösung. Sie heißt x = 0.', false, 'lgs-nur-eine-variable')],
      H(n, n === 'F' ? 'Prüfe die neue Gleichung. Sie stimmt nie.' : 'Nimm auf beiden Seiten das Glied mit x weg. Prüfe die Gleichung, die bleibt.', 'Stimmt die Gleichung nie, gibt es keine Lösung.', FALL.keine), { bild: b, nachweis: [ANZ(s.y1, s.y2, 'keine', { ziel: 'option' }), BILDSYS(s.y1, s.y2)] }); };
  const lWelches = (n) => () => { const k = sys(n, 'keine'), e1 = sys(n, 'eine'), e2 = sys(n, 'eine'), l = [k, e1, e2].map((s) => [`${s.y1.text} und ${s.y2.text}`, s.art]);
    if (einzig(l, (x) => x[0]).length < 3) return null;
    return auswahl(Z('Ein Gleichungssystem hat keine Lösung.', 'Vergleiche in jedem Gleichungssystem die Zahlen vor x.', 'Kreuze das Gleichungssystem ohne Lösung an.'), l.map(([t, art]) => opt(t, art === 'keine')),
      H(n, 'Gleiche Zahlen vor x bedeuten parallele Geraden.', 'Sind dann die Zahlen ohne x verschieden, gibt es keine Lösung.', `Passend ist ${l[0][0]}.`), { nachweis: [{ art: 'optionsysteme', anzahl: 'keine' }] }); };
  const lTeile = (n) => () => { const s = sys(n, 'keine', { ohneNull: true }), g2 = G([[2, 'y']], [[mal(s.m1, 2), 'x'], [mal(s.b1, 2), '']]);
    return auswahl(Z(`(1) ${s.y1.text}`, `(2) ${g2.text}`, 'Teile Gleichung (2) auf beiden Seiten durch 2.', 'Vergleiche dann mit Gleichung (1).', 'Kreuze die Zahl der Lösungen an.'), anzOpt(n, 'unendlich'),
      H(n, 'Teile jedes Glied von Gleichung (2) durch 2.', 'Sind danach beide Gleichungen gleich, beschreiben sie dieselbe Gerade.', `Aus Gleichung (2) wird ${s.y1.text}.`), { bild: sysBild(s.r, s.y1, null) ?? undefined, nachweis: [ANZ(s.y1, g2, 'unendlich', { ziel: 'option' }), GLEICHE(g2, s.y1)] }); };
  const lRechnen = (n, heft) => () => { const s = sysF(n, 'keine');
    return (heft ? zahl : (t, d, e, f, h, x) => luecken(Z(t, '0 = {{d}}'), { d: lk(d, f) }, h, x))(heft ? Z('Im Heft: Untersuche das Gleichungssystem mit dem Additionsverfahren.', ...SYS(s.g1, s.g2), `Rechne dazu (1) · ${mit(s.f)} − (2). Am Ende steht 0 = d. Gib d an und schreibe einen Antwortsatz zur Zahl der Lösungen.`)
      : Z(...SYS(s.g1, s.g2), `Vervielfache Gleichung (1) mit ${mit(s.f)} und subtrahiere dann Gleichung (2). Ergänze die Zeile, die dabei entsteht.`), s.d, null, [[s.c1 - s.c2, 'lgs-eine-seite-vervielfacht'], [-s.d, 'lgs-subtraktion-vorzeichen']].filter(([w]) => w !== s.d),
      H(n, 'Nimm jedes Glied von Gleichung (1) mal, auch die rechte Seite. Beim Subtrahieren fallen dann beide Variablen weg.', `Rechts steht ${zt(s.c1)} · ${mit(s.f)} − ${kl(s.c2)}.`, `Rechts steht ${zt(s.c1)} · ${mit(s.f)} − ${kl(s.c2)}.`), { nachweis: [`${zt(s.c1)} · ${mit(s.f)} − ${kl(s.c2)} = ${zt(s.d)}`, ANZ(s.g1, s.g2, 'keine')] }); };
  const lAussage = (n, art) => () => { const s = sysF(n, art), d = s.d;
    const o = art === 'unendlich' ? [opt('Das ist eine wahre Aussage. Es gibt unendlich viele Lösungen.', true), opt('Das ist eine falsche Aussage. Es gibt keine Lösung.', false, 'lgs-parallel-unendlich'), opt('Das ist eine wahre Aussage. Es gibt genau eine Lösung, nämlich (0; 0).', false, 'lgs-nur-eine-variable'), opt('Es gibt genau eine Lösung, nämlich x = 0.', false, 'lgs-nur-eine-variable')]
      : [opt('Das ist eine falsche Aussage. Es gibt keine Lösung.', true), opt('Das ist eine wahre Aussage. Es gibt unendlich viele Lösungen.', false, 'lgs-parallel-unendlich'), opt(`Es gibt genau eine Lösung, nämlich x = ${zt(d)}.`, false, 'lgs-nur-eine-variable'), opt(`Es gibt genau eine Lösung, nämlich (0; ${zt(d)}).`, false, 'lgs-nur-eine-variable')];
    return auswahl(Z(...SYS(s.g1, s.g2), `Beim Additionsverfahren entsteht die Zeile 0 = ${zt(d)}. Kreuze an, was das bedeutet.`), o, HRECH(n, s), { nachweis: [ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  const lAnzahlRechnen = (n, art) => () => { const s = sysF(n, art, { nullform: n === 'E' });
    return auswahl(Z(...SYS(s.g1, s.g2), 'Bestimme rechnerisch die Zahl der Lösungen.'), anzOpt(n, art), HRECH(n, s), { nachweis: [ANZ(s.g1, s.g2, art, { ziel: 'option' })] }); };
  const lSach = (n) => () => { const m = wahl([2, 3, 4]), bA = wahl([3, 4, 5, 6]), bB = bA + wahl([2, 3, 4]);
    return auswahl(`Ein Bootsverleih hat zwei Angebote. Angebot A kostet ${bA} € Grundgebühr und ${m} € je Stunde. Angebot B kostet ${bB} € Grundgebühr und ${m} € je Stunde. Dabei ist x die Zeit in Stunden und y der Preis in €. Kreuze die richtige Aussage an.`,
      [opt('Das Gleichungssystem hat keine Lösung. Die Angebote sind nie gleich teuer.', true), opt('Das Gleichungssystem hat unendlich viele Lösungen. Die Angebote sind immer gleich teuer.', false, 'lgs-parallel-unendlich'), opt(`Das Gleichungssystem hat genau eine Lösung. Nach ${bB - bA} Stunden sind beide gleich teuer.`, false, 'lgs-gleichsetzen-falsch'), opt('Das Gleichungssystem hat genau eine Lösung. Am Anfang sind beide gleich teuer.', false, 'fkt-grundgebuehr-vergessen')],
      H(n, 'Stelle zu jedem Angebot eine Gleichung der Form y = mx + b auf. Vergleiche die Steigungen und die y-Achsenabschnitte.', `Beim Gleichsetzen fällt x weg. Es bleibt eine falsche Aussage.`, `Die Gleichungen sind ${GY(m, bA).text} und ${GY(m, bB).text}.`), { nachweis: [ANZ(GY(m, bA), GY(m, bB), 'keine', { ziel: 'option' })] }); };
  const paramC2 = (n) => () => { const s = sysF(n, 'unendlich'), c = s.c2;
    return zahl(Z(`(1) ${s.g1.text}`, `(2) ${s.g2.links} = c`, 'Bestimme c so, dass beim Rechnen die wahre Aussage 0 = 0 entsteht.'), c, null, [[s.c1, 'lgs-eine-seite-vervielfacht'], [-c, 'vorzeichen-vergessen']],
      H(n, `Rechne (1) · ${mit(s.f)} − (2). Links fallen beide Variablen weg. Rechts muss dann auch 0 stehen.`), { nachweis: [ANZ(s.g1, s.g2, 'unendlich'), `${zt(s.c1)} · ${mit(s.f)} = ${zt(c)}`] }); };
  const lFehler2 = (n) => () => { const s = sysF(n, 'unendlich'), kn = kind();
    return auswahl(Z(`${kn} löst das Gleichungssystem und erhält die Zeile 0 = 0. ${kn} sagt: „Die Lösung ist (0; 0).“ Beurteile die Aussage.`, ...SYS(s.g1, s.g2)),
      [opt('Das stimmt nicht. 0 = 0 ist eine wahre Aussage, also gibt es unendlich viele Lösungen.', true), opt('Das stimmt.', false, 'lgs-nur-eine-variable'), opt('Das stimmt nicht. 0 = 0 bedeutet, dass es keine Lösung gibt.', false, 'lgs-parallel-unendlich'), opt('Das stimmt nicht. Die Lösung ist nur x = 0.', false, 'lgs-nur-eine-variable'), opt('Das stimmt. Aus 0 = 0 folgt x = 0 und y = 0.', false, 'lgs-nur-eine-variable')],
      H(n, 'Prüfe mit der Punktprobe, ob (0; 0) die Gleichungen erfüllt. Überlege dann, was eine wahre Aussage ohne Variablen bedeutet.'), { nachweis: [URTEIL(false), ANZ(s.g1, s.g2, 'unendlich', { ziel: 'option' })] }); };
  const lBegr = (n) => () => { const m = wahl([2, 3, 4]), b = wahl([1, 3, 5]), d = wahl([2, 3]), g1 = GY(m, b);
    return auswahl(Z(`(1) ${g1.text}`, '(2) y = ax + b', 'Kreuze alle richtigen Aussagen an.'), [opt(`Für a = ${m} und b = ${b} gibt es unendlich viele Lösungen.`, true), opt(`Für a = ${m} und b = ${b + d} gibt es keine Lösung.`, true), opt(`Für a = ${m + 1} gibt es für jedes b genau eine Lösung.`, true),
      opt(`Für a = ${m} gibt es für jedes b keine Lösung.`, false, 'lgs-parallel-unendlich'), opt(`Für b = ${b} gibt es für jedes a unendlich viele Lösungen.`, false, 'lgs-parallel-unendlich')],
      H(n, 'Die Steigung a entscheidet zuerst: Bei verschiedenen Steigungen gibt es genau eine Lösung. Bei gleicher Steigung entscheidet b.'), { mehrfach: true, nachweis: [TEIL(ANZ(g1, GY(m, b + d), 'keine')), TEIL(ANZ(g1, GY(m + 1, b), 'eine')), TEIL(ANZ(g1, GS(-2 * m, 2, 2 * b), 'unendlich')), FREI('Bei gleicher Steigung entscheidet der y-Achsenabschnitt, bei verschiedener Steigung gibt es immer genau eine Lösung')] }); };

  sechs(L2, 'F', [lTab('F', 'keine'), lTab('F', 'eine'), lTab('F', 'unendlich'), lSub('F'), lSatz('F'), lSub('F')]);
  sechs(L2, 'G', [lTab('G', 'keine'), lSub('G'), lSatz('G'), lTab('G', 'unendlich'), lWelches('G'), lTeile('G')]);
  sechs(L2, 'M', [lRechnen('M'), lAussage('M', 'unendlich'), lAnzahlRechnen('M', 'keine'), lSach('M'), lRechnen('M', true), lMehrfach('M', 'unendlich', { rechnen: true })]);
  sechs(L2, 'E', [paramC2('E'), lFehler2('E'), lBegr('E'), lAnzahlRechnen('E', 'keine'), paramA('E', true), lNicht('E')]);
  return { allg, fertig, sys, bild, sysF, FALL, HB, HMB, HRECH, lBild, lKarten, lSatzF, lZeichne, lGleichungen, lKartenGl, lErgaenze, lErgaenzeM, lZuordnen, allgVon, lBegruende, lMehrfach, paramC, paramA, lFehler, lHeft1, lNicht, tabs, lTab, geordnet, lSub, lSatz, lWelches, lTeile, lRechnen, lAussage, lAnzahlRechnen, lSach, paramC2, lFehler2, lBegr };
}
