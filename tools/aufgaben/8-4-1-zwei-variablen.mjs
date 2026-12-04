// Klasse 8, Kapitel 4 (ADR 0071): 4.1 Lineare Gleichungen mit zwei Variablen (V1 Zahlenpaare prüfen und finden, V2 nach y umstellen
// und als Gerade zeichnen) und 4.2 Lineare Gleichungssysteme (S1 Wertetabellen und Punktprobe, S2 zeichnerisch lösen).
// F: natürliche Zahlen, immer mit Bild oder Wertetabelle. G: ganze Zahlen. M: erst umstellen, Sachaufgaben. E: Parameter, Fehlersuche.

import { zz, wahl, mische, suche, Z, opt, auswahl, kind, sechs as sechs8, zuordnen, H, S, einfach, zt, qt, gl, pt, P, zahl, luecken, lk, LK, wertetabelle, wbild, punkte, zeichne, karten, termGl, lueckenGl,
  sbild, ks, lbild, gerade, gitterpunkte, PKT, Q, q, plus, minus, mal, durch, neg, gleich, ganz, wert, fx, BEREICH, FREI, URTEIL, teil, sach, teilWahl, mbBild, kehr,
  G, GY, GS, mb, erfuellt, loese, SYS, paar, sysBild, R, zweiGeraden, lgs, wahlteil, antwort, mitSys, setze, einS, wertS, rechenseite, yBei, xBei, SYSTEM, ERF, GLEICHE, BILDSYS, AUSWERT, TEIL } from './8-4-lgs.mjs';

const V1 = '8.4.1-V1', V2 = '8.4.1-V2', S1 = '8.4.2-S1', S2 = '8.4.2-S2';
const einzig = (liste, schl = (x) => JSON.stringify(x)) => liste.filter((x, i) => liste.findIndex((y) => schl(y) === schl(x)) === i);
const HEIN = (n, g, x, y) => H(n, 'Setze die erste Zahl für x ein und die zweite Zahl für y.', 'Stimmt die Gleichung danach, ist das Zahlenpaar eine Lösung.', `${setze(g.L, x, y)} = ${qt(seitenwertL(g, x, y))}`);
const seitenwertL = (g, x, y) => g.L.reduce((s, [k, v]) => plus(s, mal(k, v === 'x' ? x : v === 'y' ? y : 1)), Q(0));

// sechs ist austauschbar: Klasse 10 Kapitel 5 (ADR 0090) holt sich mit zweiVariablen8(() => {}) die Bausteine, ohne Aufgaben zu erzeugen.
export function zweiVariablen8(sechs = sechs8) {
  // ================= V1: Zahlenpaare prüfen und finden =================
  // Eine Gleichung der Stufe. `allg`: immer in der Form ax + by = c.
  const glV1 = (n, allg = false) => {
    if (n === 'F') return wahl(allg ? [0, 1] : [0, 1, 2]) === 2 ? GY(wahl([1, 2, 3]), zz(1, 5)) : GS(wahl([1, 1, 2]), 1, zz(7, 13));
    if (n === 'G') { const a = wahl([-2, 1, 2, 3]); return GS(a, a > 0 ? wahl([1, 1, -1]) : 1, suche(() => zz(-4, 12), (c) => c !== 0)); }
    const a = wahl([-3, -2, 2, 3, 4, 5]), b = suche(() => wahl([-3, -2, 2, 3]), (v) => Math.abs(v) !== Math.abs(a));
    return GS(a, b, a * zz(-3, 4) + b * zz(-3, 4));
  };
  const stellen = (n, g, k) => { const kand = [];
    for (let x = n === 'F' ? 0 : -4; x <= (n === 'F' ? 6 : 5); x++) { const y = yBei(g, x); if (ganz(y) && (n !== 'F' || y.z >= 0) && Math.abs(y.z) <= 20) kand.push(x); }
    return kand.length >= k ? mische(kand).slice(0, k).sort((p, r) => p - r) : null; };
  const tabBild = (g, xs, frage = null) => wbild({ namen: ['x', 'y'], paare: xs.map((x) => [x, x === frage ? '?' : yBei(g, x).z]) });

  const v1Tab = (n) => () => { const g = glV1(n), xs = stellen(n, g, n === 'F' ? 4 : 5);
    if (!xs || (g.c.z === 0)) return null;
    const offen = mische(xs.map((_, i) => i)).slice(0, n === 'F' ? 3 : 4);
    const sp = xs.map((x, i) => { const y = yBei(g, x).z; return offen.includes(i) ? [x, LK(`y${i}`, y, [[wert(yBei(g, -x)), 'vorzeichen-vergessen'], [wert(plus(g.c, mal(g.a, x))), 'gl-gegenoperation']])] : [x, y]; });
    const x0 = xs[Math.min(...offen)], y0 = yBei(g, x0);
    return wertetabelle(S(n, `Die Gleichung ${g.text} hat viele Lösungen.`, 'Ergänze die Wertetabelle.'), ['x', 'y'], sp,
      H(n, 'Setze die Zahl für x in die Gleichung ein. Suche dann die Zahl für y, mit der die Gleichung stimmt.', `Beginne mit x = ${zt(x0)}.`, `Für x = ${zt(x0)} ist y = ${qt(y0)}.`), { nachweis: [{ art: 'wertetab', gleichung: g.text }] }); };
  const v1Welches = (n, mehr = false) => () => { const g = glV1(n), xs = stellen(n, g, 4);
    if (!xs) return null;
    const [x, x2, x3] = mische(xs), y = yBei(g, x).z, anzahl = { F: 3, G: 3, M: 4, E: 5 }[n];
    const wahr = mehr ? [[x, y], [x2, yBei(g, x2).z], ...(zz(0, 1) ? [[x3, yBei(g, x3).z]] : [])] : [[x, y]];
    const falsch = einzig(mische([[[y, x], 'lgs-paar-vertauscht'], [[x, y + 1]], [[x + 1, y]], [[x2, yBei(g, x2).z + wahl([-1, 2])]], [[x, -y], 'vorzeichen-vergessen'], [[x3 + 1, yBei(g, x3).z + 1]]]).filter(([[u, v]]) => !erfuellt(g, u, v) && (n !== 'F' || (u >= 0 && v >= 0))), (e) => e[0].join()).slice(0, anzahl - wahr.length);
    if (falsch.length < anzahl - wahr.length) return null;
    const text = mehr ? `Kreuze alle Zahlenpaare an, die die Gleichung ${g.text} lösen.` : einfach(n) ? Z(n === 'F' ? `Die Wertetabelle gehört zur Gleichung ${g.text}.` : `Eine Gleichung lautet ${g.text}.`, 'Nur ein Zahlenpaar löst die Gleichung.', 'Kreuze dieses Zahlenpaar an.') : `Kreuze das Zahlenpaar an, das die Gleichung ${g.text} löst.`;
    return auswahl(text, [...wahr.map(([u, v]) => opt(paar(u, v), true)), ...falsch.map(([[u, v], fv]) => opt(paar(u, v), false, fv))], HEIN(n, g, x, y),
      { ...(mehr ? { mehrfach: true } : {}), ...(n === 'F' ? { bild: tabBild(g, [...xs].sort((p, r) => p - r)) } : {}), nachweis: [...wahr.map(([u, v]) => TEIL(ERF(g, u, v, true))), ...falsch.map(([[u, v]]) => TEIL(ERF(g, u, v, false)))] }); };
  const v1Pruef = (n, ist) => () => { const g = glV1(n, true), xs = stellen(n, g, 2);
    if (!xs) return null;
    const x = wahl(xs), y0 = yBei(g, x).z, y = ist ? y0 : y0 + wahl([-2, -1, 1, 2]), w = seitenwertL(g, x, y);
    const o = einfach(n) ? [opt('Ja. Das Zahlenpaar löst die Gleichung.', ist), opt('Nein. Das Zahlenpaar löst die Gleichung nicht.', !ist)]
      : [opt(`Ja, denn ${setze(g.L, x, y)} = ${qt(w)}.`, ist), opt(`Nein, denn ${setze(g.L, x, y)} = ${qt(ist ? plus(w, 1) : w)}.`, !ist), opt(`Nein, denn ${setze(g.L, y, x)} = ${qt(seitenwertL(g, y, x))}.`, false, 'lgs-paar-vertauscht')].filter((e, i) => i < 2 || (x !== y && !erfuellt(g, y, x)));
    return auswahl(einfach(n) ? Z(`Eine Gleichung lautet ${g.text}.`, `Prüfe das Zahlenpaar ${paar(x, y)}.`, 'Kreuze die richtige Antwort an.') : `Prüfe mit einer Rechnung, ob das Zahlenpaar ${paar(x, y)} die Gleichung ${g.text} löst.`, o, HEIN(n, g, x, y),
      { ...(n === 'G' && ist ? { bild: tabBild(g, stellen(n, g, 2).concat(x).filter((v, i, l) => l.indexOf(v) === i).sort((p, r) => p - r)) } : {}), nachweis: [ERF(g, x, y, ist, { urteil: true })] }); };
  const v1Ergaenze = (n, was = 'y') => () => { let g = glV1(n, n !== 'F');
    if (n === 'E') g = GS(wahl([1, 3, 5]), 2, suche(() => zz(3, 21), (c) => c % 2 === 0));
    const xs = n === 'E' ? [wahl([1, 3, 5, -1, -3])] : stellen(n, g, 3);
    if (!xs) return null;
    const x = xs.at(-1), y = yBei(g, x);
    if (n === 'E' ? ganz(y) : Math.abs(y.z) > 15) return null;
    const lz = ganz(y) ? y.z : String(wert(y)).replace('.', ',').replace('-', '−');
    if (was === 'x') return zahl(`Das Zahlenpaar (▢; ${qt(y)}) löst die Gleichung ${g.text}. Bestimme die fehlende Zahl.`, x, null, [[y.z, 'lgs-paar-vertauscht'], [-x, 'vorzeichen-vergessen']], H(n, `Setze ${qt(y)} für y ein. Löse die Gleichung dann nach x auf.`, `Für y = ${qt(y)} bleibt für das Glied mit x noch ${qt(minus(g.c, mal(g.b, y)))} übrig.`), { nachweis: [ERF(g, x, y, true, { ziel: 'x' })] });
    return zahl(einfach(n) ? Z(`Das Zahlenpaar (${zt(x)}; ▢) löst die Gleichung ${g.text}.`, 'Bestimme die fehlende Zahl.') : `Das Zahlenpaar (${zt(x)}; ▢) löst die Gleichung ${g.text}. Bestimme die fehlende Zahl${n === 'E' ? ' als Dezimalzahl' : ''}.`, lz, null, [[x, 'lgs-nur-eine-variable'], [wert(yBei(g, -x)), 'vorzeichen-vergessen'], [g.c.z, 'sach-frage-verfehlt']],
      H(n, `Setze ${zt(x)} für x ein. Suche dann die Zahl für y, mit der die Gleichung stimmt.`, 'Rechne zuerst das Glied mit x aus.', `Für x = ${zt(x)} bleibt für das Glied mit y noch ${qt(minus(g.c, mal(g.a, x)))} übrig.`), { ...(einfach(n) && (n === 'F' || zz(0, 1)) ? { bild: tabBild(g, xs, x) } : {}), nachweis: [ERF(g, x, y, true, { ziel: 'y' })] }); };
  const v1Einsetzen = (n, ist) => () => { const g = glV1(n, true), xs = stellen(n, g, 3);
    if (!xs) return null;
    const x = wahl(xs.filter((v) => v !== 0)) ?? xs[0], y0 = yBei(g, x).z, y = ist ? y0 : y0 + wahl([1, 2]), w = seitenwertL(g, x, y).z;
    return sach(Z(`Eine Gleichung lautet ${g.text}.`, `Prüfe das Zahlenpaar ${paar(x, y)}.`), [teil(`Berechne die linke Seite: ${setze(g.L, x, y)}`, w, null, []), teilWahl('antwort', 'Kreuze die richtige Antwort an.', [opt('Das Zahlenpaar löst die Gleichung.', ist, ist ? undefined : 'lgs-nur-eine-gleichung'), opt('Das Zahlenpaar löst die Gleichung nicht.', !ist)])], HEIN(n, g, x, y),
      { bild: tabBild(g, xs.filter((v) => v !== x || ist)), nachweis: [AUSWERT(g.links, x, y, w, { teil: 0 }), ERF(g, x, y, ist)] }); };
  // Sachkontexte: zwei Sorten mit festen Zahlen.
  const SV = [
    { t: (a, b, c) => `In einem Stall der Burg leben x Hasen und y Hühner. Zusammen haben die Tiere ${c} Beine.`, a: [4], b: [2], xw: 'Hasen', yw: 'Hühner' },
    { t: (a, b, c) => `Eine Karte für Erwachsene kostet ${a} €, eine Karte für Kinder ${b} €. Eine Gruppe mit x Erwachsenen und y Kindern bezahlt zusammen ${c} €.`, a: [5, 6, 8], b: [2, 3, 4], xw: 'Erwachsene', yw: 'Kinder' },
    { t: (a, b, c) => `Im Rittersaal stehen x Tische mit ${a} Plätzen und y Tische mit ${b} Plätzen. Insgesamt gibt es ${c} Plätze.`, a: [6, 8], b: [4], xw: 'große Tische', yw: 'kleine Tische' },
    { t: (a, b, c) => `In einer Kasse liegen x Scheine zu ${a} € und y Münzen zu ${b} €. Zusammen sind es ${c} €.`, a: [5, 10], b: [2], xw: 'Scheine', yw: 'Münzen' },
  ];
  const sachV = () => { const k = wahl(SV), a = wahl(k.a), b = wahl(k.b), x = zz(2, 6), y = zz(2, 7); return { k, a, b, x, y, c: a * x + b * y, g: GS(a, b, a * x + b * y) }; };
  const v1SachGl = (n) => () => { const { k, a, b, c, g, x, y } = sachV();
    return auswahl(`${k.t(a, b, c)} Kreuze die Gleichung an, die zur Situation passt.`, [opt(g.text, true), opt(GS(b, a, c).text, false, 'gl-x-falsch-festgelegt'), opt(`x + y = ${c}`, false, 'sach-falsche-rechnung'), opt(`${a}x − ${b}y = ${c}`, false)],
      H(n, `Überlege, was zu x gehört und was zu y. Jedes Glied ist eine Anzahl mal eine feste Zahl.`, `Zum Beispiel für x = ${x} und y = ${y}: ${setze(g.L, x, y)} = ${c}`), { nachweis: [ERF(g, x, y, true), FREI(`x zählt ${k.xw}, y zählt ${k.yw}`)] }); };
  const v1SachWert = (n) => () => { const { k, a, b, c, g, x, y } = sachV();
    return zahl(`${k.t(a, b, c)} Dazu gehört die Gleichung ${g.text}. Bestimme y für x = ${x}.`, y, null, [[x, 'lgs-nur-eine-variable'], [c - a * x, 'sach-schritt-vergessen']], H(n, `Setze ${x} für x ein. Löse die Gleichung dann nach y auf.`, `${a} · ${x} + ${b}y = ${c}`), { nachweis: [ERF(g, x, y, true, { ziel: 'y' })] }); };
  const anzahlPaare = (g) => { let k = 0; for (let x = 1; x <= 60; x++) { const y = yBei(g, x); if (ganz(y) && y.z >= 1) k++; } return k; };
  const v1Anzahl = (n) => () => { const { k, a, b, c, g } = sachV(), anz = anzahlPaare(g);
    if (anz < 2 || anz > 6) return null;
    return zahl(`${k.t(a, b, c)} Beide Zahlen x und y sind natürliche Zahlen und größer als 0. Bestimme, wie viele Zahlenpaare zur Situation passen.`, anz, null, [[1, 'lgs-nur-eine-gleichung'], [anz + 1, 'sach-frage-verfehlt'], [anz + 2, 'sach-frage-verfehlt']], H(n, `Stelle die Gleichung ${g.text} auf. Probiere für x der Reihe nach 1, 2, 3 und so weiter. Zähle nur Paare, bei denen auch y eine natürliche Zahl größer als 0 ist.`), { nachweis: [{ art: 'anzahlpaare', gleichung: g.text, anzahl: anz }] }); };
  const v1Fehler = (n) => () => { const a = wahl([2, 3, 4]), x = zz(1, 4), y = suche(() => zz(2, 7), (v) => v !== x), g = GS(a, 1, a * x + y), kn = kind();
    return auswahl(`${kn} prüft das Zahlenpaar ${paar(x, y)} an der Gleichung ${g.text} und rechnet: ${a} · ${y} + ${x} = ${a * y + x}. Beurteile die Rechnung.`, [opt(`Das stimmt nicht. Die ${x} gehört zu x und die ${y} zu y: ${a} · ${x} + ${y} = ${g.c.z}.`, true), opt('Das stimmt. Das Zahlenpaar löst die Gleichung nicht.', false, 'lgs-paar-vertauscht'), opt(`Das stimmt nicht. Richtig ist ${a} + ${x} + ${y} = ${a + x + y}.`, false, 'sach-falsche-rechnung'), opt(`Das stimmt nicht. Richtig ist ${a} · (${x} + ${y}) = ${a * (x + y)}.`, false, 'klammer-falsch-gesetzt')],
      H(n, 'Im Zahlenpaar (x; y) steht zuerst der x-Wert. Prüfe, welche Zahl für x eingesetzt wurde.'), { nachweis: [URTEIL(false), ERF(g, x, y, true), ERF(g, y, x, false)] }); };
  const v1Param = (n) => () => { const a = wahl([-3, -2, 2, 3, 4, 5]), b = wahl([-2, 2, 3]), x = wahl([-3, -2, 2, 3, 4]), y = zz(-3, 4), c = a * x + b * y, g = GS(a, b, c);
    if (y === 0) return null;
    return zahl(`Das Zahlenpaar ${paar(x, y)} löst die Gleichung ${g.text.replace(/^−?\d*x/, 'ax')}. Bestimme a.`, a, null, [[-a, 'vorzeichen-vergessen'], [c - b * y, 'sach-schritt-vergessen']], H(n, 'Setze beide Zahlen ein. Löse die Gleichung dann nach a auf.'), { nachweis: [ERF(g, x, y, true), `${a} · ${x < 0 ? `(${zt(x)})` : x} ${b < 0 ? '−' : '+'} ${Math.abs(b)} · ${y < 0 ? `(${zt(y)})` : y} = ${zt(c)}`] }); };
  const heftV1 = (n) => () => { if (n === 'M') { const a = wahl([2, 3]), b = wahl([1, -1]), g = GS(a, b, zz(6, 14)), y = yBei(g, 4).z;
      return zahl(`Im Heft: Lege zur Gleichung ${g.text} eine Wertetabelle für x = 0 bis x = 4 an. Gib den y-Wert für x = 4 an.`, y, null, [[-y, 'vorzeichen-vergessen'], [yBei(g, 0).z, 'sach-frage-verfehlt']], H(n, 'Setze jede Zahl für x ein und löse nach y auf. Schreibe die Zahlenpaare in die Tabelle.', `Für x = 0 ist y = ${zt(yBei(g, 0).z)}.`), { nachweis: [ERF(g, 4, y, true, { ziel: 'y' })] }); }
    const a = wahl([2, 3, 4]), b = suche(() => wahl([3, 5]), (v) => v !== a), g = GS(a, b, a * b * wahl([2, 3, 4])), anz = anzahlPaare(g);
    if (anz < 1) return null;
    return zahl(`Im Heft: Bestimme alle Zahlenpaare aus natürlichen Zahlen größer als 0, die die Gleichung ${g.text} lösen. Gib an, wie viele es sind.`, anz, null, [[anz + 1, 'sach-frage-verfehlt'], [anz + 2, 'sach-frage-verfehlt']], H(n, 'Probiere für x der Reihe nach 1, 2, 3 und so weiter. Nicht jedes x liefert eine natürliche Zahl für y.'), { nachweis: [{ art: 'anzahlpaare', gleichung: g.text, anzahl: anz }] }); };

  sechs(V1, 'F', [v1Tab('F'), v1Welches('F'), v1Ergaenze('F'), v1Einsetzen('F', true), v1Tab('F'), v1Einsetzen('F', false)]);
  sechs(V1, 'G', [v1Tab('G'), v1Pruef('G', true), v1Ergaenze('G'), v1Einsetzen('G', false), v1Welches('G'), v1Pruef('G', false)]);
  sechs(V1, 'M', [v1Welches('M'), v1Ergaenze('M', 'x'), v1SachGl('M'), v1Pruef('M', false), heftV1('M'), v1SachWert('M')]);
  sechs(V1, 'E', [v1Welches('E', true), v1Param('E'), v1Fehler('E'), v1Ergaenze('E'), heftV1('E'), v1Anzahl('E')]);

  // ================= V2: Nach y umstellen und als Gerade zeichnen =================
  // Eine Gleichung, die nicht nach y aufgelöst ist, mit Steigung m und y-Achsenabschnitt b. Die Gerade passt ins Bild der Stufe.
  const glV2 = (n, o = {}) => { const r = R(n), [m, b] = mbBild(n, { nichtNull: true, ...o }, r);
    const g = n === 'F' ? G([[1, 'y'], [neg(m), 'x']], [[b, '']]) : n === 'G' ? wahl([GS(neg(m), 1, b), G([[1, 'y'], [neg(m), 'x']], [[b, '']])])
      : (() => { const k = m.n * (m.n === 1 ? wahl([2, 3, -1, -2]) : wahl([1, -1])); return o.null ? G([[mal(neg(m), k), 'x'], [k, 'y'], [mal(neg(b), k), '']], [[0, '']]) : GS(mal(neg(m), k), k, mal(b, k)); })();
    return { g, m, b, r }; };
  const HUM = (n, g, m, b) => H(n, einfach(n) ? 'Bringe das Glied mit x auf die andere Seite. Rechne dazu auf beiden Seiten gleich.' : 'Bringe erst das Glied mit x auf die andere Seite. Teile dann jedes Glied durch die Zahl vor y.', einfach(n) ? 'Aus y − 3x = 2 wird y = 3x + 2.' : 'Aus 2y − 6x = 4 wird erst 2y = 6x + 4 und dann y = 3x + 2.', `Am Ende steht ${gl(m, b)}.`);
  const v2Luecke = (n, bild) => () => { const { g, m, b, r } = glV2(n);
    return lueckenGl(n === 'F' ? Z(`Die Gerade im Bild gehört zur Gleichung ${g.text}.`, 'Ergänze die Gleichung mit y am Anfang.') : Z(`Stelle die Gleichung ${g.text} nach y um.`, 'Ergänze.'), m, b, [[-m.z, 'gl-gegenoperation'], [b.z, 'fkt-m-b-vertauscht']], [[m.z, 'fkt-m-b-vertauscht']], HUM(n, g, m, b), { ...(bild ? { bild: lbild(r, m, b) } : {}), nachweis: [GLEICHE(g, GY(m, b))] }); };
  const v2Zeichne = (n, o = {}) => () => { const { g, m, b, r } = glV2(n, o);
    const text = n === 'F' ? Z(`Zur Gleichung ${g.text} gehört ${gl(m, b)}.`, 'Zeichne die Gerade.', 'Tippe dazu zwei Punkte der Geraden an.') : n === 'G' ? Z(`Stelle die Gleichung ${g.text} nach y um.`, 'Zeichne dann die Gerade.', 'Tippe dazu zwei Punkte der Geraden an.') : `Zeichne die Gerade zur Gleichung ${g.text}. Tippe dazu zwei Punkte der Geraden an.`;
    return zeichne(text, r, {}, m, b, [[neg(m), b, 'gl-gegenoperation'], ...(ganz(m) && b.z !== 0 ? [[b, m, 'fkt-m-b-vertauscht']] : []), ...(ganz(m) && Math.abs(m.z) === 1 ? [] : [[kehr(m), b, 'fkt-steigung-kehrwert']])],
      H(n, n === 'F' ? 'Starte beim y-Achsenabschnitt. Gehe von dort mit dem Steigungsdreieck weiter.' : 'Stelle die Gleichung zuerst nach y um. Zeichne dann mit y-Achsenabschnitt und Steigungsdreieck.', `Der erste Punkt ist ${pt(0, b)}.`, `Ein zweiter Punkt ist ${pt(...gitterpunkte(m, b, r).find(([x]) => x !== 0))}.`), { nachweis: [GLEICHE(g, GY(m, b))] }); };
  const v2Punkte = (n, xs) => () => { const { g, m, b, r } = glV2(n), pts = xs.map((x) => [x, wert(fx(m, b, x))]);
    if (pts.some(([x, y]) => !Number.isInteger(y) || y < r.y0 || y > r.y1 || x < r.x0 || x > r.x1)) return null;
    const liste = xs.map((x) => `x = ${zt(x)}`);
    return punkte(Z(`Die Gleichung ${g.text} hat viele Lösungen.`, `Trage die Lösungen für ${liste.slice(0, -1).join(', ')} und ${liste.at(-1)} als Punkte ein.`), ks(r), pts, [[pts.map(([x, y]) => [y, x]), 'lgs-paar-vertauscht'], [pts.map(([x]) => [x, wert(fx(neg(m), b, x))]), 'gl-gegenoperation']],
      H(n, 'Berechne zu jedem x-Wert den y-Wert. Gehe dann x nach rechts und y nach oben.', `Für x = ${zt(xs[0])} ist y = ${zt(pts[0][1])}.`, `Der erste Punkt ist ${pt(...pts[0])}.`), { nachweis: [{ art: 'punktegl', gleichung: g.text }] }); };
  const v2Karten = (n) => () => { const { g, m, b, r } = glV2(n), namen = mische(['A', 'B', 'C']);
    const falsch = mische([[neg(m), b, 'gl-gegenoperation'], [m, Q(b.z + wahl([2, -2, 3])), undefined], [Q(m.z + 1), b, undefined], [b, m, 'fkt-m-b-vertauscht']]).filter(([mm, bb]) => q(mm).z !== 0 && !(gleich(mm, m) && gleich(bb, b)) && gitterpunkte(mm, bb, r).length >= 3 && q(bb).z >= r.y0 && q(bb).z <= r.y1).slice(0, 2);
    if (falsch.length < 2) return null;
    return karten(Z(`Eine Gerade gehört zur Gleichung ${g.text}.`, 'Kreuze das passende Bild an.'), [[namen[0], lbild(r, m, b), true], ...falsch.map(([mm, bb, fv], i) => [namen[i + 1], lbild(r, mm, bb), false, fv])],
      H(n, 'Suche einen Punkt auf der Geraden. Setze seine Zahlen für x und y in die Gleichung ein.', 'Die Gleichung muss für jeden Punkt der Geraden stimmen.', `Die richtige Gerade geht durch ${pt(0, b)}.`), { nachweis: [{ art: 'bildkarte', gleichungen: [g.text] }] }); };
  const v2Ablesen = (n) => () => { const { g, m, b, r } = glV2(n), [x, y] = wahl(gitterpunkte(m, b, r).filter(([u]) => u !== 0));
    return zahl(Z(`Die Gerade im Bild gehört zur Gleichung ${g.text}.`, `Das Zahlenpaar (${zt(x)}; ▢) ist eine Lösung.`, 'Bestimme die fehlende Zahl.'), y, null, [[x, 'lgs-nur-eine-variable'], [b.z, 'sach-frage-verfehlt']], H(n, 'Jeder Punkt der Geraden ist eine Lösung der Gleichung.', `Gehe bei x = ${zt(x)} nach oben oder unten bis zur Geraden. Lies dann den y-Wert ab.`, `Der Punkt ist ${pt(x, y)}.`), { bild: lbild(r, m, b), nachweis: [BILDSYS(g), ERF(g, x, y, true, { ziel: 'y' })] }); };
  const v2Term = (n, o = {}) => () => { const { g, m, b } = glV2(n, o);
    return termGl(`Stelle die Gleichung ${g.text} nach y um.`, m, b, [[neg(m), b, 'gl-gegenoperation'], [neg(g.a), g.c, 'gl-eine-seite'], [m, neg(b), 'vorzeichen-vergessen']], HUM(n, g, m, b), { nachweis: [GLEICHE(g, GY(m, b))] }); };
  const v2Achsen = (n) => () => { const a = wahl([2, 3, 4, -2, -3]), b = suche(() => wahl([2, 3, 5, -2]), (v) => v !== a), x0 = wahl([-4, -3, -2, 2, 3, 4, 6]) * b, g = GS(a, b, a * x0);
    if (Math.abs(a * x0) > 40) return null;
    return zahl(`Die Gerade zur Gleichung ${g.text} schneidet die x-Achse. Bestimme den x-Wert dieses Punktes.`, x0, null, [[(a * x0) / b, 'fkt-b-x-achse'], [-x0, 'vorzeichen-vergessen']], H(n, 'Auf der x-Achse ist y = 0. Setze 0 für y ein und löse nach x auf.', `${summeText(a)}x = ${zt(a * x0)}`), { nachweis: [ERF(g, x0, 0, true, { ziel: 'x' })] }); };
  const summeText = (a) => (a === 1 ? '' : a === -1 ? '−' : zt(a));
  const v2Zuordnen = (n) => () => { const ms = mische(n === 'E' ? [Q(1, 2), Q(-1, 2), Q(2), Q(-2), Q(3, 2)] : [Q(2), Q(-2), Q(3), Q(-3), Q(1), Q(-1)]).slice(0, 3), b0 = wahl([2, 3, 4]);
    const l = ms.map((m, i) => { const b = Q([b0, -b0, b0][i] + (i === 2 ? 1 : 0)), k = m.n * wahl(n === 'E' ? [1, -1, 2] : [1, 2, -1]); return [GS(mal(neg(m), k), k, mal(b, k)), m, b]; });
    return zuordnen('Ordne jeder Gleichung die passende Gleichung mit y am Anfang zu.', l.map(([g, m, b]) => [g.text, gl(m, b)]), H(n, 'Stelle jede Gleichung nach y um. Achte auf die Vorzeichen.', 'Bringe erst das Glied mit x auf die andere Seite und teile dann durch die Zahl vor y.'), { nachweis: l.map(([g, m, b]) => GLEICHE(g, GY(m, b))) }); };
  const v2Welche = (n) => () => { const m = wahl([2, 3, -2, -3]), b = wahl([-4, -3, 2, 3, 5]), basis = GY(m, b), anz = wahl([2, 3]);
    const wahr = mische([GS(-m, 1, b), GS(-2 * m, 2, 2 * b), GS(m, -1, -b), G([[2, 'y']], [[2 * m, 'x'], [2 * b, '']]), G([[m, 'x'], [-1, 'y'], [b, '']], [[0, '']])]).slice(0, anz);
    const falsch = mische([[GS(m, 1, b), 'gl-gegenoperation'], [GS(-m, 1, -b), 'vorzeichen-vergessen'], [GS(-2 * m, 2, b), 'gl-eine-seite'], [G([[2, 'y']], [[m, 'x'], [2 * b, '']]), 'gl-eine-seite'], [GS(-b, 1, m), 'fkt-m-b-vertauscht']]).slice(0, 5 - anz);
    return auswahl(`Kreuze alle Gleichungen an, die dieselbe Gerade beschreiben wie ${basis.text}.`, [...wahr.map((g) => opt(g.text, true)), ...falsch.map(([g, fv]) => opt(g.text, false, fv))], H(n, 'Stelle jede Gleichung nach y um und vergleiche mit der gegebenen Gleichung.'), { mehrfach: true, nachweis: [...wahr.map((g) => TEIL(GLEICHE(g, basis))), ...falsch.map(([g]) => TEIL(GLEICHE(g, basis, { ist: false })))] }); };
  const v2Fehler = (n) => () => { const a = wahl([2, 3, 4]), b = wahl([3, 5, 6, 7]), g = GS(a, 1, b), kn = kind();
    return auswahl(`${kn} stellt die Gleichung ${g.text} nach y um und schreibt: ${gl(a, b)}. Beurteile die Umformung.`, [opt(`Das stimmt nicht. Richtig ist ${gl(-a, b)}.`, true), opt('Das stimmt.', false, 'gl-gegenoperation'), opt(`Das stimmt nicht. Richtig ist ${gl(a, -b)}.`, false, 'vorzeichen-vergessen'), opt(`Das stimmt nicht. Richtig ist ${gl(-a, -b)}.`, false, 'vorzeichen-vergessen'), opt(`Das stimmt nicht. Richtig ist ${gl(b, -a)}.`, false, 'fkt-m-b-vertauscht')],
      H(n, `Auf beiden Seiten wird ${a}x abgezogen. Prüfe das Vorzeichen vor dem Glied mit x.`), { nachweis: [URTEIL(false), GLEICHE(g, GY(-a, b))] }); };
  const v2Param = (n) => () => { const a = wahl([-3, -2, 2, 3, 4]), b = wahl([2, 3, -2]), x = wahl([-3, -2, 2, 3]), y = zz(-3, 4), c = a * x + b * y, g = GS(a, b, c);
    if (y === 0) return null;
    return zahl(`Die Gerade zur Gleichung ${g.text.replace(/^−?\d*x/, 'ax')} geht durch den Punkt ${P('P', x, y)}. Bestimme a.`, a, null, [[-a, 'vorzeichen-vergessen'], [wert(durch(Q(c - b * x), Q(y))), 'lgs-paar-vertauscht']], H(n, 'Der Punkt liegt auf der Geraden. Seine Koordinaten lösen also die Gleichung: Setze sie für x und y ein.'), { nachweis: [ERF(g, x, y, true)] }); };
  const heftV2 = (n) => () => { if (n === 'M') { const m = wahl([-3, -2, -1, 1, 2, 3]), x0 = wahl([-3, -2, 2, 3]), b = -m * x0, g = GS(-m, 1, b);
      if (Math.abs(b) > 6) return null;
      return zahl(`Im Heft: Stelle die Gleichung ${g.text} nach y um und zeichne die Gerade. Gib an, bei welchem x-Wert die Gerade die x-Achse schneidet.`, x0, null, [[b, 'fkt-b-x-achse'], [-x0, 'vorzeichen-vergessen']], H(n, 'Zeichne zuerst den Punkt auf der y-Achse. Gehe von dort mit dem Steigungsdreieck weiter.', 'Auf der x-Achse ist y = 0. Prüfe dein Ergebnis mit der Gleichung.'), { nachweis: [ERF(g, x0, 0, true, { ziel: 'x' })] }); }
    const x0 = wahl([2, 3, 4, 6]) * wahl([1, -1]), y0 = suche(() => wahl([2, 3, 4, 5]) * wahl([1, -1]), (v) => Math.abs(v) !== Math.abs(x0) && (x0 * v) % 2 === 0), g = GS(y0, x0, x0 * y0), fl = Math.abs(x0 * y0) / 2;
    return zahl(`Im Heft: Zeichne die Gerade zur Gleichung ${g.text} mit ihren beiden Achsenpunkten. Die Gerade bildet mit den beiden Achsen ein Dreieck. Gib seinen Flächeninhalt in Kästchen an.`, fl, null, [[fl * 2, 'formel-verwechselt'], [Math.abs(x0) + Math.abs(y0), 'sach-falsche-rechnung']], H(n, 'Setze erst y = 0 und dann x = 0 ein. So findest du die beiden Achsenpunkte. Das Dreieck ist rechtwinklig.'), { nachweis: [ERF(g, x0, 0, true), ERF(g, 0, y0, true), `${Math.abs(x0)} · ${Math.abs(y0)} : 2 = ${fl}`] }); };

  sechs(V2, 'F', [v2Luecke('F', true), v2Punkte('F', [0, 1, 2]), v2Zeichne('F'), v2Karten('F'), v2Ablesen('F'), v2Zeichne('F')]);
  sechs(V2, 'G', [v2Luecke('G', true), v2Zeichne('G', { positiv: true }), v2Karten('G'), v2Ablesen('G'), v2Luecke('G', false), v2Zeichne('G')]);
  sechs(V2, 'M', [v2Term('M', { art: 'ganz' }), v2Zeichne('M', { art: 'bruch' }), v2Achsen('M'), v2Zuordnen('M'), heftV2('M'), v2Term('M', { art: 'bruch' })]);
  sechs(V2, 'E', [v2Welche('E'), v2Fehler('E'), v2Term('E', { art: 'bruch', null: true }), v2Param('E'), heftV2('E'), v2Zuordnen('E')]);

  // ================= S1: Mit Wertetabellen lösen, Punktprobe =================
  // Zwei Gleichungen mit ganzzahliger Lösung. F und G: beide nach y aufgelöst. M: eine in der Form ax + by = c. E: beide.
  const sysS = (n, o = {}) => { const v = zweiGeraden(n, o), y1 = GY(v.m1, v.b1), y2 = GY(v.m2, v.b2);
    const allg = (m, b) => { const k = wahl([1, 1, -1, 2]); return GS(mal(neg(m), k), k, mal(b, k)); };
    return { ...v, g1: n === 'E' ? allg(v.m1, v.b1) : y1, g2: n === 'M' || n === 'E' ? allg(v.m2, v.b2) : y2 }; };
  const xsUm = (n, x, k) => { const von = n === 'F' ? Math.max(0, x - zz(1, k - 2)) : x - zz(1, k - 2); return Array.from({ length: k }, (_, i) => von + i); };
  const zweiTab = (g1, g2, xs, frage = []) => wbild({ n: '(1)', namen: ['x', 'y'], paare: xs.map((x) => [x, yBei(g1, x).z]) }, { n: '(2)', namen: ['x', 'y'], paare: xs.map((x) => [x, frage.includes(x) ? '?' : yBei(g2, x).z]) });
  const HTAB = (n, x, y) => H(n, 'Suche in beiden Tabellen dieselbe Spalte: gleicher x-Wert und gleicher y-Wert.', 'Dieses Zahlenpaar löst beide Gleichungen.', `Bei x = ${zt(x)} steht in beiden Tabellen y = ${zt(y)}.`);
  const tabOk = (n, g1, g2, xs) => xs.every((x) => [g1, g2].every((g) => ganz(yBei(g, x)) && Math.abs(yBei(g, x).z) <= 30 && (n !== 'F' || yBei(g, x).z >= 0)));
  const s1Tabellen = (n) => () => { const { g1, g2, x, y } = sysS(n), xs = xsUm(n, x, 5);
    if (!tabOk(n, g1, g2, xs)) return null;
    return luecken(Z('Die Wertetabellen gehören zu den Gleichungen (1) und (2).', ...SYS(g1, g2), 'Ein Zahlenpaar steht in beiden Tabellen.', 'Ergänze die Lösung.', 'Lösung: ({{x}}; {{y}})'), { x: lk(x, [[y, 'lgs-paar-vertauscht']]), y: lk(y, [[x, 'lgs-paar-vertauscht']]) }, HTAB(n, x, y),
      { bild: zweiTab(g1, g2, xs), nachweis: [{ art: 'tabellen', gleichungen: [g1.text, g2.text] }, SYSTEM(g1, g2, x, y, { luecken: ['x', 'y'] })] }); };
  const s1Ergaenze = (n) => () => { const { g1, g2, x, y } = sysS(n), xs = xsUm(n, x, 4), xa = suche(() => wahl(xs), (v) => v !== x);
    if (!tabOk(n, g1, g2, xs)) return null;
    const [u, w] = [xa, x].sort((p, r) => p - r);
    return luecken(Z('Die Wertetabelle zu Gleichung (2) hat zwei Lücken.', ...SYS(g1, g2), 'Ergänze die Werte und die Lösung.', `Für x = ${zt(u)}: y = {{a}}`, `Für x = ${zt(w)}: y = {{b}}`, 'Lösung: ({{x}}; {{y}})'), { a: lk(yBei(g2, u).z, [[yBei(g1, u).z, 'lgs-nur-eine-gleichung']]), b: lk(yBei(g2, w).z, [[yBei(g1, w).z, 'lgs-nur-eine-gleichung']]), x: lk(x, [[y, 'lgs-paar-vertauscht']]), y: lk(y, [[x, 'lgs-paar-vertauscht']]) },
      H(n, 'Setze den x-Wert in Gleichung (2) ein. So findest du den fehlenden y-Wert.', 'Suche danach die Spalte mit gleichen Werten in beiden Tabellen.', `Für x = ${zt(u)} ist in (2): y = ${einS(g2, u, 0)}.`), { bild: zweiTab(g1, g2, xs, [u, w]), nachweis: [{ art: 'tabellen', gleichungen: [g1.text, g2.text] }, ERF(g2, u, yBei(g2, u), true, { ziel: { luecke: 'a' } }), ERF(g2, w, yBei(g2, w), true, { ziel: { luecke: 'b' } }), SYSTEM(g1, g2, x, y, { luecken: ['x', 'y'] })] }); };
  // Falsche Zahlenpaare: lösen nur eine Gleichung oder sind vertauscht.
  const falschePaare = (n, g1, g2, x, y) => einzig([...[1, -1, 2].flatMap((d) => [[[x + d, yBei(g1, x + d)], 'lgs-nur-eine-gleichung'], [[x + d, yBei(g2, x + d)], 'lgs-nur-eine-gleichung']]), [[y, Q(x)], 'lgs-paar-vertauscht']]
    .filter(([[u, v]]) => ganz(v) && (n !== 'F' || (u >= 0 && v.z >= 0)) && !(erfuellt(g1, u, v) && erfuellt(g2, u, v)) && Math.abs(v.z) <= 30).map(([[u, v], fv]) => [[u, v.z], erfuellt(g1, u, v) || erfuellt(g2, u, v) ? 'lgs-nur-eine-gleichung' : fv]), (e) => e[0].join());
  const s1Welches = (n) => () => { const { g1, g2, x, y } = sysS(n), xs = xsUm(n, x, 4), anzahl = { F: 3, G: 3, M: 4, E: 5 }[n], falsch = mische(falschePaare(n, g1, g2, x, y)).slice(0, anzahl - 1);
    if (falsch.length < anzahl - 1 || (n === 'F' && !tabOk(n, g1, g2, xs))) return null;
    return auswahl(Z(einfach(n) ? 'Nur ein Zahlenpaar löst beide Gleichungen.' : 'Ein Zahlenpaar löst das Gleichungssystem.', ...SYS(g1, g2), einfach(n) ? 'Kreuze dieses Zahlenpaar an.' : 'Kreuze dieses Zahlenpaar an. Prüfe mit der Punktprobe.'), [opt(paar(x, y), true), ...falsch.map(([[u, v], fv]) => opt(paar(u, v), false, fv))],
      H(n, 'Setze jedes Zahlenpaar in beide Gleichungen ein.', 'Die Lösung muss zu Gleichung (1) und zu Gleichung (2) passen.', `In (1): ${einS(g1, x, y)} = ${qt(wertS(g1, x, y))}`), { ...(n === 'F' ? { bild: zweiTab(g1, g2, xs) } : {}), nachweis: [SYSTEM(g1, g2, x, y, 'option'), ...falsch.map(([[u, v]]) => TEIL({ art: 'keineloesung', gleichungen: [g1.text, g2.text], x: zt(u), y: zt(v) }))] }); };
  const s1Probe = (n, beide) => () => { const { g1, g2, x, y } = sysS(n, { bild: n === 'F' }), px = x, py = beide ? y : null;
    const [u, v] = beide ? [x, y] : suche(() => { const d = wahl([-1, 1, 2]); return [x + d, yBei(g1, x + d).z]; }, ([a, b]) => Number.isInteger(b) && (n !== 'F' || (a >= 1 && b >= 0)));
    const w1 = wertS(g1, u, v), w2 = wertS(g2, u, v);
    if (!ganz(w1) || !ganz(w2) || (n === 'F' && (w1.z < 0 || w2.z < 0))) return null;
    const bild = n === 'F' ? sysBild(R('F'), g1, g2) : null;
    if (n === 'F' && !bild) return null;
    return sach(Z(`Prüfe das Zahlenpaar ${paar(u, v)} an beiden Gleichungen.`, ...SYS(g1, g2)), [teil(`Berechne die ${rechenseite(g1)} Seite von (1): ${einS(g1, u, v)}`, w1.z, null, []), teil(`Berechne die ${rechenseite(g2)} Seite von (2): ${einS(g2, u, v)}`, w2.z, null, []),
      teilWahl('antwort', 'Kreuze die richtige Antwort an.', [opt('Das Zahlenpaar löst beide Gleichungen.', beide, beide ? undefined : 'lgs-nur-eine-gleichung'), opt('Das Zahlenpaar löst nur Gleichung (1).', !beide), opt('Das Zahlenpaar löst nur Gleichung (2).', false)])],
      H(n, 'Setze die erste Zahl für x ein und die zweite Zahl für y.', 'Vergleiche beide Seiten der Gleichung.', `In (1) steht dann auf beiden Seiten ${qt(w1)}.`), { ...(bild ? { bild } : {}), nachweis: [AUSWERT(rechenseite(g1) === 'rechte' ? g1.rechts : g1.links, u, v, w1, { teil: 0 }), AUSWERT(rechenseite(g2) === 'rechte' ? g2.rechts : g2.links, u, v, w2, { teil: 1 }), ERF(g1, u, v, true), ERF(g2, u, v, beide), ...(bild ? [BILDSYS(g1, g2)] : [])] }); };
  // Kleine Systeme zum Probieren: Summe und Differenz, oder Vielfaches.
  const sysProbier = (n) => { const x = n === 'E' ? zz(2, 9) + 0.5 : zz(n === 'G' ? 3 : 2, 9), y = n === 'E' ? zz(1, 6) + 0.5 : suche(() => zz(1, 7), (v) => v !== x), X = Q(Math.round(x * 2), 2), Y = Q(Math.round(y * 2), 2);
    const art = n === 'G' ? 0 : n === 'E' ? wahl([0, 2]) : wahl([0, 1, 2]), g1 = art === 1 ? GS(2, 1, plus(mal(2, X), Y)) : GS(1, 1, plus(X, Y)), g2 = art === 2 ? G([[1, 'x']], [[1, 'y'], [minus(X, Y), '']]) : GS(1, -1, minus(X, Y));
    return { g1, g2, x: X, y: Y }; };
  const HPROB = (n, g1, x, y) => H(n, 'Suche Zahlenpaare, die Gleichung (1) lösen. Prüfe jedes davon an Gleichung (2).', 'Gehe der Reihe nach vor: Mache x um 1 größer und passe y an.', `Die Lösung hat den x-Wert ${qt(x)}.`);
  const s1Probieren = (n, o = {}) => () => { const { g1, g2, x, y } = sysProbier(n);
    if (wert(minus(x, y)) === 0) return null;
    const xs = o.tab ? xsUm(n, x.z, 5) : null;
    if (xs && !tabOk(n, g1, g2, xs)) return null;
    return lgs(n, mitSys(n, null, g1, g2, 'Löse das Gleichungssystem durch Probieren.', n === 'E' ? 'Die Lösung enthält Dezimalzahlen.' : null), g1, g2, HPROB(n, g1, x, y), { weg: 'paar', punktprobe: o.probe !== false, ...(xs ? { bild: zweiTab(g1, g2, xs), nachweis: [{ art: 'tabellen', gleichungen: [g1.text, g2.text] }] } : {}) }); };
  const SS1 = [
    (s, d) => ({ t: `Die Summe von zwei Zahlen x und y ist ${s}. Die Zahl x ist um ${d} größer als y.`, a: (x, y) => `Die Zahlen sind ${x} und ${y}.`, f: (x, y) => [[`Die Zahlen sind ${s} und ${d}.`, 'sach-frage-verfehlt'], [`Die Zahlen sind ${x + d} und ${y}.`, 'lgs-nur-eine-gleichung']] }),
    (s, d) => ({ t: `In der Burgküche stehen x große und y kleine Töpfe, zusammen ${s} Töpfe. Es sind ${d} große Töpfe mehr als kleine.`, a: (x, y) => `Es sind ${x} große und ${y} kleine Töpfe.`, f: (x, y) => [[`Es sind ${y} große und ${x} kleine Töpfe.`, 'lgs-paar-vertauscht'], [`Es sind ${s} große und ${d} kleine Töpfe.`, 'sach-frage-verfehlt']] }),
    (s, d) => ({ t: `Zum Burgfest kommen x Kinder und y Erwachsene, zusammen ${s} Gäste. Es sind ${d} Kinder mehr als Erwachsene.`, a: (x, y) => `Es kommen ${x} Kinder und ${y} Erwachsene.`, f: (x, y) => [[`Es kommen ${y} Kinder und ${x} Erwachsene.`, 'lgs-paar-vertauscht'], [`Es kommen ${s} Kinder und ${d} Erwachsene.`, 'sach-frage-verfehlt']] }),
  ];
  const s1Sach = (n, i) => () => { const y = zz(3, 12), d = zz(2, 8), x = y + d, s = x + y, k = SS1[i](s, d), g1 = GS(1, 1, s), g2 = GS(1, -1, d);
    return lgs(n, `${k.t} Stelle das Gleichungssystem auf und löse es durch Probieren.`, g1, g2, H(n, 'Die erste Angabe ist eine Summe, die zweite ein Unterschied. Zu jeder Angabe gehört eine Gleichung.', `Probiere Zahlenpaare mit der Summe ${s}.`),
      { weg: 'paar', punktprobe: true, vorab: [wahlteil('Wähle das passende Gleichungssystem.', `(1) x + y = ${s} und (2) x − y = ${d}`, [[`(1) x + y = ${d} und (2) x − y = ${s}`, 'sach-falsche-rechnung'], [`(1) x + y = ${s} und (2) y − x = ${d}`, 'gl-x-falsch-festgelegt'], [`(1) x · y = ${s} und (2) x − y = ${d}`, 'sach-falsche-rechnung']])], antwort: antwort(k.a(x, y), k.f(x, y)) }); };
  const s1Fehler = (n) => () => { const { g1, g2, x, y } = sysS('M'), d = wahl([-1, 1, 2]), u = x + d, v = yBei(g1, u).z, kn = kind();
    if (erfuellt(g2, u, v)) return null;
    return auswahl(Z(`${kn} behauptet: „Das Zahlenpaar ${paar(u, v)} ist die Lösung, denn es erfüllt Gleichung (1).“ Beurteile die Aussage.`, ...SYS(g1, g2)), [opt('Das stimmt nicht. Das Zahlenpaar erfüllt Gleichung (2) nicht.', true), opt('Das stimmt. Eine erfüllte Gleichung reicht aus.', false, 'lgs-nur-eine-gleichung'), opt('Das stimmt. Das Zahlenpaar erfüllt auch Gleichung (2).', false, 'lgs-nur-eine-gleichung'), opt('Das stimmt nicht. Das Zahlenpaar erfüllt auch Gleichung (1) nicht.', false)],
      H(n, 'Mache die Punktprobe in beiden Gleichungen. Eine Lösung muss beide Gleichungen erfüllen.'), { nachweis: [URTEIL(false), ERF(g1, u, v, true), ERF(g2, u, v, false)] }); };
  const s1Param = (n) => () => { const x = wahl([-3, -2, 2, 3, 4]), y = suche(() => zz(-4, 5), (v) => v !== 0 && v !== x), a = wahl([-3, -2, 2, 3, 4]), b = wahl([1, -1]), g1 = GS(1, 1, x + y), g2 = GS(a, b, a * x + b * y);
    return zahl(Z(`Das Zahlenpaar ${paar(x, y)} ist die Lösung des Gleichungssystems. Bestimme a.`, `(1) ${g1.text}`, `(2) ${g2.text.replace(/^−?\d*x/, 'ax')}`), a, null, [[-a, 'vorzeichen-vergessen'], [a * x, 'sach-schritt-vergessen']], H(n, 'Die Lösung erfüllt auch Gleichung (2). Setze beide Zahlen dort ein und löse nach a auf.'), { nachweis: [SYSTEM(g1, g2, x, y)] }); };
  const s1Mehrfach = (n) => () => { const x = wahl([-2, -1, 2, 3, 4]), y = suche(() => zz(-3, 4), (v) => v !== 0 && v !== x), anz = wahl([2, 3]);
    const gz = () => { const a = wahl([1, 2, 3, -1]), b = wahl([1, -1, 2]); return GS(a, b, a * x + b * y); }, gf = () => { const a = wahl([1, 2, 3, -1]), b = wahl([1, -1, 2]); return GS(a, b, a * x + b * y + wahl([-2, -1, 1, 2])); };
    const systeme = einzig([...Array.from({ length: anz }, () => [gz(), gz(), true]), ...Array.from({ length: 5 - anz }, () => [gz(), gf(), false])].filter(([p, r]) => loese(p, r).art === 'eine' && p.text !== r.text), (e) => `${e[0].text}${e[1].text}`);
    if (systeme.length < 5) return null;
    return auswahl(`Kreuze alle Gleichungssysteme an, die das Zahlenpaar ${paar(x, y)} als Lösung haben.`, systeme.map(([p, r, ok]) => opt(`${p.text} und ${r.text}`, ok, ok ? undefined : 'lgs-nur-eine-gleichung')), H(n, 'Mache für jedes Gleichungssystem die Punktprobe in beiden Gleichungen.'), { mehrfach: true, nachweis: [{ art: 'optionsysteme', x: zt(x), y: zt(y) }] }); };
  const heftS1 = (n) => () => { const { g1, g2, x, y } = n === 'M' ? (() => { const v = zweiGeraden('F'); return { ...v, g1: GY(v.m1, v.b1), g2: GS(wahl([1, 2]), 1, 0) }; })() : sysS('E');
    if (n === 'M') { const a = g2.a.z, gg = GS(a, 1, a * x + y);
      if (x > 5) return null;
      return zahl(Z('Im Heft: Lege zu beiden Gleichungen eine Wertetabelle für x = 0 bis x = 5 an.', ...SYS(g1, gg), 'Bestimme die Lösung und mache die Punktprobe. Gib den y-Wert der Lösung an.'), y, null, [[x, 'lgs-paar-vertauscht']], H(n, 'Setze die Zahlen 0 bis 5 in beide Gleichungen ein. Suche die Spalte mit gleichen Werten.', 'Stelle Gleichung (2) zuerst nach y um.'), { nachweis: [SYSTEM(g1, gg, x, y, { wert: 'y' })] }); }
    if (Math.abs(x) > 3 || x === y) return null;
    return zahl(Z('Im Heft: Lege zu beiden Gleichungen eine Wertetabelle für x = −3 bis x = 3 an.', ...SYS(g1, g2), 'Bestimme die Lösung und mache die Punktprobe. Gib den y-Wert der Lösung an.'), y, null, [[x, 'lgs-paar-vertauscht'], [-y, 'vorzeichen-vergessen']], H(n, 'Stelle beide Gleichungen zuerst nach y um. Setze dann die Zahlen von −3 bis 3 ein.'), { nachweis: [SYSTEM(g1, g2, x, y, { wert: 'y' })] }); };

  sechs(S1, 'F', [s1Tabellen('F'), s1Ergaenze('F'), s1Welches('F'), s1Probe('F', true), s1Tabellen('F'), s1Probe('F', false)]);
  sechs(S1, 'G', [s1Tabellen('G'), s1Probe('G', true), s1Welches('G'), s1Probieren('G', { tab: true }), s1Ergaenze('G'), s1Probe('G', false)]);
  sechs(S1, 'M', [s1Probieren('M'), s1Welches('M'), s1Sach('M', 0), s1Probe('M', false), heftS1('M'), s1Sach('M', 1)]);
  sechs(S1, 'E', [s1Fehler('E'), s1Param('E'), s1Mehrfach('E'), s1Probieren('E'), heftS1('E'), s1Sach('E', 2)]);

  // ================= S2: Zeichnerisch lösen =================
  const sysZ = (n, o = {}) => { const r = R(n), v = zweiGeraden(n, { bild: true, ...o }), y1 = GY(v.m1, v.b1), y2 = GY(v.m2, v.b2);
    const allg = (m, b) => { const k = wahl([1, -1]); return GS(mal(neg(m), k), k, mal(b, k)); };
    return { ...v, r, g1: o.allg ? allg(v.m1, v.b1) : y1, g2: o.allg ? allg(v.m2, v.b2) : y2 }; };
  const HS2 = (n, x, y) => H(n, 'Suche den Punkt, in dem sich die beiden Geraden treffen.', 'Lies erst den x-Wert an der Achse nach rechts ab und dann den y-Wert an der Achse nach oben.', `Der Schnittpunkt ist ${P('S', x, y)}.`);
  const sOpt = (n, x, y, b1, b2) => { const l = einzig([[P('S', y, x), 'lgs-paar-vertauscht'], [P('S', 0, b1.z), 'fkt-b-x-achse'], [P('S', x + 1, y)], [P('S', 0, b2.z), 'fkt-b-x-achse'], [P('S', x, y + 1)]].filter(([t]) => t !== P('S', x, y) && (n !== 'F' || !/−/.test(t))), (e) => e[0]); return [opt(P('S', x, y), true), ...l.slice(0, { F: 2, G: 2, M: 3, E: 4 }[n]).map(([t, fv]) => opt(t, false, fv))]; };
  const s2Ablesen = (n) => () => { const { g1, g2, x, y, r } = sysZ(n);
    if (x === y) return null;
    return luecken(Z('Das Bild zeigt die Geraden g und h.', 'Lies den Schnittpunkt ab.', 'S({{x}}|{{y}})'), { x: lk(x, [[y, 'lgs-paar-vertauscht']]), y: lk(y, [[x, 'lgs-paar-vertauscht']]) }, HS2(n, x, y), { bild: sysBild(r, g1, g2), nachweis: [BILDSYS(g1, g2), SYSTEM(g1, g2, x, y, { luecken: ['x', 'y'] })] }); };
  const s2Loesung = (n) => () => { const { g1, g2, x, y, r, b1 } = sysZ(n), falsch = einzig([[[y, x], 'lgs-paar-vertauscht'], [[0, b1.z], 'fkt-b-x-achse'], [[x + 1, y]], [[x, y + 1]]].filter(([[u, v]]) => !(u === x && v === y)), (e) => e[0].join()).slice(0, 2);
    return auswahl(Z('Die Geraden g und h gehören zu den Gleichungen (1) und (2).', ...SYS(g1, g2), 'Kreuze die Lösung an.'), [opt(paar(x, y), true), ...falsch.map(([[u, v], fv]) => opt(paar(u, v), false, fv))], HS2(n, x, y), { bild: sysBild(r, g1, g2), nachweis: [BILDSYS(g1, g2), SYSTEM(g1, g2, x, y, 'option')] }); };
  const s2Zahl = (n, was) => () => { const { g1, g2, x, y, r } = sysZ(n);
    if (x === y) return null;
    return zahl(Z('Das Bild zeigt die Geraden g und h.', `Gib den ${was}-Wert vom Schnittpunkt an.`), was === 'x' ? x : y, null, [[was === 'x' ? y : x, 'lgs-paar-vertauscht']], HS2(n, x, y), { bild: sysBild(r, g1, g2), nachweis: [BILDSYS(g1, g2), SYSTEM(g1, g2, x, y, { wert: was })] }); };
  const s2Karten = (n) => () => { const { g1, g2, x, y, r, m1, b1, m2, b2 } = sysZ(n), namen = mische(['A', 'B', 'C']);
    const f1 = GY(m2, Q(b2.z + wahl([1, 2]))), f2 = GY(Q(m1.z + 1), b1), b = [sysBild(r, g1, g2), sysBild(r, g1, f1), sysBild(r, f2, g2)];
    if (b.some((v) => !v) || loese(g1, f1).art !== 'eine' || loese(f2, g2).art !== 'eine') return null;
    return karten(Z('Ein Bild zeigt die Geraden zu beiden Gleichungen.', ...SYS(g1, g2), 'Kreuze das passende Bild an.'), [[namen[0], b[0], true], [namen[1], b[1], false], [namen[2], b[2], false]], H(n, 'Lies bei jeder Geraden den y-Achsenabschnitt ab. Vergleiche mit den Gleichungen.', 'Prüfe danach die Steigung mit einem Steigungsdreieck.', `Die Geraden treffen sich in ${P('S', x, y)}.`), { nachweis: [{ art: 'bildkarte', gleichungen: [g1.text, g2.text] }, SYSTEM(g1, g2, x, y)] }); };
  const s2Eine = (n, o = {}) => () => { const { g1, g2, x, y, r, m1, b1, m2, b2 } = sysZ(n, o);
    const a = zeichne(Z('Das Bild zeigt die Gerade g zu Gleichung (1).', ...SYS(g1, g2), 'Zeichne die Gerade h zu Gleichung (2).', 'Tippe dazu zwei Punkte der Geraden an.'), r, { linien: [gerade(m1, b1, r, 'g')] }, m2, b2, [[neg(m2), b2, 'fkt-steigung-vorzeichen'], ...(b2.z !== 0 ? [[b2, m2, 'fkt-m-b-vertauscht']] : [])],
      H(n, 'Starte beim y-Achsenabschnitt von Gleichung (2). Gehe von dort mit dem Steigungsdreieck weiter.', `Der erste Punkt ist ${pt(0, b2)}.`, `Die Geraden treffen sich in ${P('S', x, y)}.`), { nachfrage: { text: 'Kreuze den Schnittpunkt der beiden Geraden an.', optionen: mische(sOpt(n, x, y, b1, b2)) }, nachweis: [BILDSYS(g1), SYSTEM(g1, g2, x, y, { nachfrage: true })] });
    return a; };
  // Beide Geraden zeichnen: Format gitter mit der Eingabe „linien“.
  const beide = (n, text, r, g1, g2, x, y, hilfen) => { const [m1, b1] = mb(g1), [m2, b2] = mb(g2), p1 = gitterpunkte(m1, b1, r), p2 = gitterpunkte(m2, b2, r), bed = (p) => ({ art: 'gerade', a: p[0], b: p.at(-1) });
    if (p1.length < 2 || p2.length < 2) return null;
    const fp = [[neg(m1), b1], [neg(m2), b2]].map(([m, b]) => gitterpunkte(m, b, r)).filter((p) => p.length >= 2);
    return { format: 'gitter', eingabe: 'linien', linie: 'gerade', text, gitter: ks(r), bedingungen: [bed(p1), bed(p2)], beispiel: [[p1[0], p1.at(-1)], [p2[0], p2.at(-1)]], typischeFehler: fp.map((p) => ({ bedingung: bed(p), fehlvorstellung: 'fkt-steigung-vorzeichen' })), hilfen,
      nachfrage: { text: 'Kreuze den Schnittpunkt der beiden Geraden an.', optionen: mische(sOpt(n, x, y, b1, b2)) }, nachweis: [{ art: 'linien', gleichungen: [g1.text, g2.text] }, SYSTEM(g1, g2, x, y, { nachfrage: true })] }; };
  const s2Beide = (n, o = {}) => () => { const { g1, g2, x, y, r } = sysZ(n, o);
    return beide(n, Z(o.allg ? 'Löse das Gleichungssystem zeichnerisch. Stelle die Gleichungen dazu nach y um.' : 'Löse das Gleichungssystem zeichnerisch.', ...SYS(g1, g2), 'Zeichne beide Geraden. Tippe dazu für jede Gerade zwei Punkte an.'), r, g1, g2, x, y, H(n, 'Zeichne jede Gerade mit ihrem y-Achsenabschnitt und einem Steigungsdreieck. Lies dann den Schnittpunkt ab.', `Prüfe den Schnittpunkt mit der Punktprobe in beiden Gleichungen.`)); };
  const s2System = (n) => () => { const { g1, g2, x, y, r, m1, b1, m2, b2 } = sysZ(n, { ohneNull: true }), t = (a, b) => `${a.text} und ${b.text}`;
    const falsch = einzig([[t(GY(b1, m1), GY(b2, m2)), 'fkt-m-b-vertauscht'], [t(GY(neg(m1), b1), GY(neg(m2), b2)), 'fkt-steigung-vorzeichen'], [t(GY(m1, b2), GY(m2, b1))], [t(GY(m1, neg(b1)), GY(m2, neg(b2))), 'vorzeichen-vergessen']].filter(([s]) => s !== t(g1, g2)), (e) => e[0]).slice(0, n === 'G' ? 2 : 3);
    if (falsch.length < (n === 'G' ? 2 : 3)) return null;
    return auswahl(S(n, 'Das Bild zeigt die Geraden g und h.', 'Kreuze das passende Gleichungssystem an.'), [opt(t(g1, g2), true), ...falsch.map(([s, fv]) => opt(s, false, fv))], H(n, 'Lies bei jeder Geraden den y-Achsenabschnitt und die Steigung ab.', 'Die Zahl ohne x ist der y-Achsenabschnitt.', `Die Gerade g schneidet die y-Achse bei ${qt(b1)}.`), { bild: sysBild(r, g1, g2), nachweis: [BILDSYS(g1, g2), SYSTEM(g1, g2, x, y)] }); };
  const s2Ungenau = (n) => () => { const x = wahl([1, 2, 3]), y = zz(1, 4), m1 = wahl([1, 2]), m2 = wahl([-2, -3]), g1 = GY(m1, y - m1 * x), g2 = GY(m2, y - m2 * x + wahl([1, -1])), kn = kind();
    return auswahl(Z(`${kn} liest am Schaubild den Schnittpunkt ${P('S', x, y)} ab. Prüfe mit der Punktprobe, ob ${paar(x, y)} die Lösung ist.`, ...SYS(g1, g2)), [opt('Das stimmt nicht. Das Zahlenpaar erfüllt nur Gleichung (1).', true), opt('Das stimmt. Das Zahlenpaar erfüllt beide Gleichungen.', false, 'lgs-nur-eine-gleichung'), opt('Das stimmt nicht. Das Zahlenpaar erfüllt nur Gleichung (2).', false), opt('Das stimmt nicht. Das Zahlenpaar erfüllt keine der beiden Gleichungen.', false)],
      H(n, 'Am Schaubild liest man nicht immer genau ab. Setze das Zahlenpaar in beide Gleichungen ein.'), { nachweis: [ERF(g1, x, y, true), ERF(g2, x, y, false)] }); };
  const ST = [{ xn: 'Zeit in h', yn: 'Preis in €', was: 'Ein Bootsverleih hat zwei Angebote A und B.', e: 'h', viele: 'Stunden' }, { xn: 'Zeit in h', yn: 'Preis in €', was: 'Ein Fahrradverleih hat zwei Angebote A und B.', e: 'h', viele: 'Stunden' }, { xn: 'Strecke in km', yn: 'Preis in €', was: 'Zwei Kutscher A und B fahren Gäste zur Burg.', e: 'km', viele: 'Kilometern' }];
  const s2Tarif = (n) => () => { const k = wahl(ST), sy = wahl([2, 5, 10]), x = zz(2, 5), mA = wahl([2, 3]), mB = 1, bA = wahl([0, 1]), bB = bA + (mA - mB) * x, xmax = Math.min(8, x + 3), h = Math.max(mA * xmax + bA, mB * xmax + bB);
    if (h > 12 || bB > 8) return null;
    const bild = sbild({ xn: k.xn, yn: k.yn, sx: 1, sy, b: xmax + 1, h: h + 1 }, { zuege: [{ punkte: [[0, bA * sy], [xmax, (mA * xmax + bA) * sy]], n: 'A' }, { punkte: [[0, bB * sy], [xmax, (mB * xmax + bB) * sy]], n: 'B', stil: 'zweite' }] });
    const y = (mA * x + bA) * sy, nw = [`${mA * sy} · ${x} + ${bA * sy} = ${y}`, `${mB * sy} · ${x} + ${bB * sy} = ${y}`];
    if (n === 'M') return zahl(`${k.was} Das Schaubild zeigt die Preise. Bestimme, bei wie vielen ${k.viele} beide Angebote gleich viel kosten.`, x, k.e, [[y, 'lgs-paar-vertauscht'], [bB * sy, 'fkt-b-x-achse']], H(n, 'Suche den Schnittpunkt der beiden Linien. Lies seinen Wert an der Achse nach rechts ab.', `Im Schnittpunkt kosten beide Angebote ${y} €.`), { bild, nachweis: nw });
    const x2 = xmax, diff = ((mA * x2 + bA) - (mB * x2 + bB)) * sy;
    return zahl(`${k.was} Das Schaubild zeigt die Preise. Bestimme, wie viele Euro Angebot B bei ${x2} ${k.viele} günstiger ist als Angebot A.`, diff, '€', [[y, 'sach-frage-verfehlt'], [x, 'sach-frage-verfehlt'], [(mB * x2 + bB) * sy, 'sach-schritt-vergessen']], H(n, `Lies bei ${x2} ${k.viele} beide Preise ab und bilde den Unterschied. Rechts vom Schnittpunkt ist Angebot B günstiger.`), { bild, nachweis: [...nw, `${(mA * x2 + bA) * sy} − ${(mB * x2 + bB) * sy} = ${diff}`] }); };
  const s2Param = (n) => () => { const { x, y, m1, b1, m2, b2 } = zweiGeraden('M'), g1 = GY(m1, b1), g2 = GY(m2, b2);
    if (b1.z === 0 || x === 0) return null;
    return zahl(Z(`Die Geraden zu den Gleichungen (1) und (2) schneiden sich im Punkt ${P('S', x, y)}. Bestimme b.`, `(1) y = ${m1.z === 1 ? '' : m1.z === -1 ? '−' : qt(m1)}x + b`, `(2) ${g2.text}`), b1.z, null, [[-b1.z, 'vorzeichen-vergessen'], [b2.z, 'lgs-nur-eine-gleichung']], H(n, 'Der Schnittpunkt liegt auf beiden Geraden. Setze seine Koordinaten in Gleichung (1) ein und löse nach b auf.'), { nachweis: [SYSTEM(g1, g2, x, y)] }); };
  const heftS2 = (n) => () => { const { g1, g2, x, y } = sysZ('M', { allg: n === 'E' });
    if (x === y || x === 0) return null;
    return zahl(Z('Im Heft: Löse das Gleichungssystem zeichnerisch.', ...SYS(g1, g2), `Prüfe den Schnittpunkt mit der Punktprobe. Gib den ${n === 'M' ? 'x' : 'y'}-Wert vom Schnittpunkt an.`), n === 'M' ? x : y, null, [[n === 'M' ? y : x, 'lgs-paar-vertauscht']], H(n, n === 'M' ? 'Zeichne jede Gerade mit ihrem y-Achsenabschnitt und einem Steigungsdreieck.' : 'Stelle beide Gleichungen zuerst nach y um. Zeichne dann jede Gerade mit y-Achsenabschnitt und Steigungsdreieck.', 'Setze den abgelesenen Punkt in beide Gleichungen ein.'), { nachweis: [SYSTEM(g1, g2, x, y, { wert: n === 'M' ? 'x' : 'y' })] }); };

  sechs(S2, 'F', [s2Ablesen('F'), s2Loesung('F'), s2Zahl('F', 'x'), s2Karten('F'), s2Zahl('F', 'y'), s2Loesung('F')]);
  sechs(S2, 'G', [s2Ablesen('G'), s2Eine('G'), s2Zahl('G', 'y'), s2Loesung('G'), s2System('G'), s2Eine('G')]);
  sechs(S2, 'M', [s2Beide('M'), s2System('M'), s2Tarif('M'), s2Beide('M', { allg: true }), heftS2('M'), s2Eine('M', { allg: true })]);
  sechs(S2, 'E', [s2Ungenau('E'), s2Beide('E', { allg: true }), s2Tarif('E'), s2Param('E'), heftS2('E'), s2Beide('E')]);
  return { glV1, stellen, tabBild, v1Tab, v1Welches, v1Pruef, v1Ergaenze, v1Einsetzen, SV, sachV, v1SachGl, v1SachWert, anzahlPaare, v1Anzahl, v1Fehler, v1Param, heftV1, glV2, HUM, v2Luecke, v2Zeichne, v2Punkte, v2Karten, v2Ablesen, v2Term, v2Achsen, summeText, v2Zuordnen, v2Welche, v2Fehler, v2Param, heftV2, sysS, xsUm, zweiTab, HTAB, tabOk, s1Tabellen, s1Ergaenze, falschePaare, s1Welches, s1Probe, sysProbier, HPROB, s1Probieren, SS1, s1Sach, s1Fehler, s1Param, s1Mehrfach, heftS1, sysZ, HS2, sOpt, s2Ablesen, s2Loesung, s2Zahl, s2Karten, s2Eine, beide, s2Beide, s2System, s2Ungenau, ST, s2Tarif, s2Param, heftS2 };
}
