// Bausteine für die drei Grundaufgaben der Prozentrechnung (7.7.3 Prozentsatz, 7.7.4 Prozentwert, 7.7.5 Grundwert) nach ADR 0065.
// X sagt, was gesucht ist: 'W' der Prozentwert, 'P' der Prozentsatz, 'G' der Grundwert.
// F: Prozentband oder Dreisatztabelle mit vorgegebenen Rechenpfeilen. G: Dreisatztabelle mit eigenen Rechenpfeilen, etwa jede zweite Aufgabe mit Prozentband.
// M: Weg frei (Dreisatz, Formel oder Dezimalzahl), über 100 %, Veränderung in Prozent. E: gerundet, mehrstufig, Prozentpunkte, Werbung.

import { wahl, mische, suche, Z, opt, auswahl, kind, zweiKinder, H, FREI, E, t, lo, fl, zahl, luecken, URTEIL, S, pt, PZ, dez, wVon, kx, fk, V, okV, PS, prozentZahlen, fehlerW, fehlerP, fehlerG, nwW, nwP, nwG,
  pTabelle, pTabelleP, bandDaten, bandAufgabe, bandBild, UMW, RUND, rund1, MAX, K_ALLE, K_MASS, K_STUECK } from './7-7-prozent.mjs';

const PW = 'prozentsatz-als-prozentwert', GW = 'grundwert-prozentwert-vertauscht', AG = 'alter-grundwert', FV = 'sach-frage-verfehlt';
const BANDPS = { F: [25, 50, 75], G: [20, 30, 40, 60, 70, 80] };
export const HEFT = { G: 'Im Heft: Schreibe den Dreisatz als Tabelle mit Rechenpfeilen.', M: 'Im Heft: Schreibe deinen Rechenweg auf.', E: 'Im Heft: Schreibe deinen Rechenweg auf.' };

// ---------- Text, Lösung, Hilfen ----------
const text0 = (n, k, z, X, kn) => { const f = fk(k); return X === 'W' ? S(n, k.ganzes(f(z.G), kn), k.anteil(pt(z.p), kn)) : X === 'P' ? S(n, k.ganzes(f(z.G), kn), k.teil(f(z.W), kn)) : S(n, k.allein(pt(z.p), kn), `Das sind ${V(k, z.W)}.`); };
const frage = (k, X, kn) => (X === 'W' ? k.fW(kn) : X === 'P' ? k.fP(kn) : k.fG(kn));
const ziel = (k, z, X) => (X === 'W' ? [z.W, k.e, fk(k)] : X === 'P' ? [Math.round(z.p * 1000), '%', t] : [z.G, k.e, fk(k)]);
const fehlerX = (z, X) => (X === 'W' ? fehlerW(z) : X === 'P' ? fehlerP(z) : fehlerG(z));
const nwX = (z, X) => (X === 'W' ? nwW(z) : X === 'P' ? nwP(z) : nwG(z));
const SCHRITT_W = { 50: 'Halbiere das Ganze.', 25: 'Halbiere das Ganze zweimal.', 75: 'Rechne erst 25 % aus. Nimm den Wert dann mal 3.', 10: 'Teile das Ganze durch 10.' };
const SCHRITT_G = { 50: 'Verdopple den Teil.', 25: 'Nimm den Teil mal 4.', 75: 'Teile den Teil durch 3. Nimm das Ergebnis mal 4.', 10: 'Nimm den Teil mal 10.' };
export function hilfe(n, X, z) {
  if (n === 'F') return X === 'W' ? H('F', 'Das Ganze gehört zu 100 %.', '25 % sind ein Viertel. Ein Viertel von 80 kg sind 20 kg.', SCHRITT_W[z.p] ?? 'Teile das Ganze passend.')
    : X === 'P' ? H('F', 'Vergleiche den Teil mit dem Ganzen.', 'Die Hälfte vom Ganzen sind 50 %. Ein Viertel sind 25 %.', 'Prüfe, wie oft der Teil in das Ganze passt.')
      : H('F', 'Gesucht ist das Ganze. Es gehört zu 100 %.', '50 % sind 30 kg. Dann sind 100 % das Doppelte: 60 kg.', SCHRITT_G[z.p] ?? 'Rechne vom Teil zum Ganzen.');
  if (n === 'G') return X === 'W' ? H('G', 'Der Grundwert gehört zu 100 %. Rechne über einen Zwischenschritt.', '30 % von 50 kg: 10 % sind 5 kg, 30 % sind 15 kg.', `Rechne erst ${z.m} % aus. Rechne dann auf ${pt(z.p)} %.`)
    : X === 'P' ? H('G', 'Der Grundwert gehört zu 100 %. Suche einen einfachen Zwischenschritt.', '50 kg sind 100 %. 5 kg sind 10 %. Dann sind 15 kg genau 30 %.', 'Teile den Grundwert so, dass du den Prozentwert leicht erreichst.')
      : H('G', 'Gesucht ist der Grundwert. Er gehört zu 100 %.', '30 % sind 15 kg. 10 % sind 5 kg. 100 % sind 50 kg.', `Rechne erst ${z.m} % aus. Rechne dann auf 100 %.`);
  if (n === 'M') return X === 'W' ? H('M', 'Rechne mit dem Dreisatz über 1 % oder mit der Formel W = G · p : 100.', 'Teile den Grundwert durch 100 und multipliziere mit dem Prozentsatz.')
    : X === 'P' ? H('M', 'Der Prozentsatz ist der Anteil des Prozentwerts am Grundwert.', 'Teile den Prozentwert durch den Grundwert und multipliziere mit 100.')
      : H('M', 'Rechne vom Prozentwert zurück auf 1 % und dann auf 100 %.', 'Teile den Prozentwert durch den Prozentsatz und multipliziere mit 100.');
  return H('E', X === 'W' ? 'Kläre zuerst, welcher Wert zu 100 % gehört. Rechne dann den Prozentwert aus.' : X === 'P' ? 'Kläre zuerst, welcher Wert der Grundwert ist. Teile dann den Prozentwert durch den Grundwert.' : 'Der Grundwert gehört zu 100 %. Rechne vom Prozentwert über 1 % zurück.');
}
// Prozentband zur Aufgabe: Die gesuchte Stelle ist eine Lücke.
const bandX = (n, k, z, X) => { const ps = n === 'F' ? [0, 25, 50, 75, 100] : [0, z.p, 100], mitte = ps.filter((p) => p !== 0 && p !== 100 && p !== z.p);
  return bandDaten(k, z.G, ps, { gefuellt: z.p, stummU: X === 'P' ? mitte : X === 'W' ? mitte : [...mitte], stummO: X === 'P' ? mitte : [], offenU: X === 'W' ? [z.p] : X === 'G' ? [100] : [], offenO: X === 'P' ? [z.p] : [],
    fehler: X === 'W' ? { [`u${z.p}`]: fehlerW(z) } : X === 'G' ? { u100: fehlerG(z) } : { [`o${z.p}`]: fehlerP(z) } }); };
// Ohne Taschenrechner: Ist der Prozentsatz gesucht, sind die Grundwerte ab M bequeme Teiler; ist der Grundwert gesucht, sind die Prozentsätze klein oder gut teilbar.
const P_BEQUEM = [2, 3, 4, 6, 7, 8, 9, 11, 12, 14, 16, 18, 24, 32, 36, 48, 64, 72];
const zahlen = (n, k, o = {}, X = null) => prozentZahlen(n, k, { ...o, ...((n === 'M' || n === 'E') && X === 'P' && !o.Gs ? { Gs: Math.min(...k.G.M) >= 100 ? [125, 200, 250, 400, 500] : [20, 25, 40, 50, 80] } : {}), ...((n === 'M' || n === 'E') && X === 'G' && !o.ps ? { ps: P_BEQUEM } : {}) });

// ---------- Grundbausteine ----------
export const tab = (n, X, namen, pfeile, ps) => () => { const k = kx(namen), z = zahlen(n, k, { ps }), kn = kind(), txt = Z(text0(n, k, z, X, kn), 'Ergänze die Tabelle.');
  return X === 'P' ? pTabelleP(k, z, txt, pfeile, hilfe(n, X, z)) : pTabelle(k, z, txt, X, pfeile, hilfe(n, X, z)); };
export const bandA = (n, X, namen, ps) => () => { const k = kx(namen), z = zahlen(n, k, { ps: ps ?? BANDPS[n], ohneWeg: true }), kn = kind();
  return bandAufgabe(Z(text0(n, k, z, X, kn), 'Ergänze das Prozentband.'), bandX(n, k, z, X), hilfe(n, X, z)); };
export const zBild = (n, X, namen, ps) => () => { const k = kx(namen), z = zahlen(n, k, { ps: ps ?? BANDPS[n], ohneWeg: true }), kn = kind(), [v, e, f] = ziel(k, z, X);
  return zahl(Z(text0(n, k, z, X, kn), frage(k, X, kn)), v, e, fehlerX(z, X), hilfe(n, X, z), { bild: bandBild(bandX(n, k, z, X)), nachweis: [nwX(z, X)] }, f); };
export const zPlain = (n, X, namen, { ps, heft, Gs } = {}) => () => { const k = kx(namen), z = zahlen(n, k, { ps, Gs, ohneWeg: n !== 'G' }, X), kn = kind(), [v, e, f] = ziel(k, z, X);
  return zahl(Z(text0(n, k, z, X, kn), heft ? HEFT[n] : null, frage(k, X, kn)), v, e, fehlerX(z, X), hilfe(n, X, z), { nachweis: [nwX(z, X)] }, f); };
// Ein Kind nennt ein falsches Ergebnis (typischer Fehler).
export const urteil = (n, X, namen, mitBand, ps) => () => { const k = kx(namen), z = zahlen(n, k, { ps: ps ?? (mitBand ? BANDPS[n] : null), ohneWeg: true }, X), [kn, kn2] = zweiKinder(), [v, e, f] = ziel(k, z, X), zeig = (w) => `${f(w)} ${e}`;
  const mehr = X === 'P' ? (n === 'F' ? [10, 25, 50, 75] : [z.p + 10, z.p - 10, z.p + 5, z.p + 20]).filter((x) => x > 0 && x < 100).map((x) => [E(x), undefined]) : [];
  const erlaubt = (w) => X !== 'P' || n === 'M' || n === 'E' || (n === 'F' ? [10, 25, 50, 75, 100].includes(w / 1000) : (w / 1000) % 5 === 0 || w <= 5000);
  const kand = [...fehlerX(z, X), ...mehr].filter(([w]) => erlaubt(w)).filter(([w], i, l) => Number.isInteger(w) && w > 0 && w !== v && l.findIndex(([x]) => x === w) === i && (X === 'P' ? w <= 100000 && w % 1000 === 0 : okV(k, n, w)));
  if (kand.length < 2) return null;
  return auswahl(Z(text0(n, k, z, X, kn), frage(k, X, kn), `${kn2} sagt: „Die Lösung ist ${zeig(kand[0][0])}.“`, 'Beurteile die Aussage.'),
    [opt(`Falsch. Die Lösung ist ${zeig(v)}.`, true), opt('Stimmt.', false, kand[0][1]), opt(`Falsch. Die Lösung ist ${zeig(kand[1][0])}.`, false, kand[1][1]), ...(kand[2] && (n === 'M' || n === 'E') ? [opt(`Falsch. Die Lösung ist ${zeig(kand[2][0])}.`, false, kand[2][1])] : [])],
    hilfe(n, X, z), { ...(mitBand ? { bild: bandBild(bandX(n, k, z, X)) } : {}), nachweis: [nwX(z, X), URTEIL(false)] }); };
// Zwei Kinder sparen: Wer gibt mehr aus, wer den größeren Anteil, wer hat mehr gespart?
export const vergleich2 = (n, X) => () => { const k = kx('sparen'), [a, b] = zweiKinder(), ps = n === 'G' ? [10, 20, 30, 40, 50, 60] : PS.M;
  const [y, z] = suche(() => [zahlen(n, k, { ps: n !== 'G' && X === 'G' ? null : ps, ohneWeg: true }, X), zahlen(n, k, { ps: n !== 'G' && X === 'G' ? null : ps, ohneWeg: true }, X)], ([u, w]) => u.G !== w.G && u.p !== w.p && (X === 'W' ? u.p > w.p && u.W < w.W : X === 'P' ? u.W > w.W && u.p < w.p : u.W < w.W && u.G > w.G));
  const f = fk(k), zeile = (kn, q) => (X === 'W' ? [`${kn} hat ${f(q.G)} € gespart.`, `${kn} gibt ${pt(q.p)} % davon aus.`] : X === 'P' ? [`${kn} hat ${f(q.G)} € gespart.`, `${kn} gibt ${f(q.W)} € davon aus.`] : [`${kn} gibt ${pt(q.p)} % vom gesparten Geld aus.`, `Das sind ${f(q.W)} €.`]);
  const auftrag = X === 'W' ? 'Entscheide, wer mehr Euro ausgibt.' : X === 'P' ? 'Entscheide, wer den größeren Anteil ausgibt.' : 'Entscheide, wer mehr Geld gespart hat.', richtig = X === 'G' ? a : b, zeig = (q) => (X === 'W' ? `${f(q.W)} €` : X === 'P' ? PZ(q.p) : `${f(q.G)} €`);
  const [rz, fz] = X === 'G' ? [y, z] : [z, y], falschK = richtig === a ? b : a;
  return auswahl(Z(S(n, ...zeile(a, y), ...zeile(b, z)), auftrag), n === 'G' ? [opt(richtig, true), opt(falschK, false, 'relativ-absolut-verwechselt'), opt('Beide Werte sind gleich.', false)] : [opt(`${richtig} mit ${zeig(rz)}`, true), opt(`${falschK} mit ${zeig(rz)}`, false, 'relativ-absolut-verwechselt'), opt(`${richtig} mit ${zeig(fz)}`, false), opt('Beide Werte sind gleich.', false)],
    hilfe(n, X, y), { nachweis: [nwX(y, X), nwX(z, X), MAX({ [a]: zeig(y), [b]: zeig(z) })] }); };
// Aufgabe ohne Sachzusammenhang (M).
export const kurz = (n, X) => () => { const k = kx(K_MASS), z = zahlen(n, k, { ohneWeg: true }, X), [v, e, f] = ziel(k, z, X);
  const txt = X === 'W' ? `Berechne ${PZ(z.p)} von ${V(k, z.G)}.` : X === 'P' ? `Berechne, wie viel Prozent ${V(k, z.W)} von ${V(k, z.G)} sind.` : Z(`${PZ(z.p)} von einem Grundwert sind ${V(k, z.W)}.`, 'Berechne den Grundwert.');
  return zahl(txt, v, e, fehlerX(z, X), hilfe(n, X, z), { nachweis: [nwX(z, X)] }, f); };
// Rechenweg mit Lücken (M): Dezimalzahl oder über 1 %.
export const wegLuecken = (n, X) => () => { const k = kx(X === 'G' ? K_MASS : K_ALLE), kn = kind();
  const z = suche(() => zahlen(n, k, { ohneWeg: true }, X), (q) => X !== 'G' || (Number.isInteger(q.W / q.p) && (q.W / q.p) % 10 === 0)), f = fk(k), d = Math.round(z.p * 10);
  if (X === 'W') return luecken(Z(text0(n, k, z, X, kn), 'Rechne mit der Dezimalzahl.', `${PZ(z.p)} = {{d}}`, `Prozentwert: {{w}} ${k.e}`), { d: [lo(d), fl(d, [[z.p * 1000, 'prozent-dezimal-stelle'], [d * 10, 'prozent-dezimal-stelle']])], w: [lo(z.W, f), fl(z.W, fehlerW(z), f)] },
    H(n, 'Prozent heißt Hundertstel. Schreibe den Prozentsatz als Dezimalzahl.', 'Multipliziere den Grundwert mit der Dezimalzahl.'), { nachweis: [UMW(null, dez(z.p), PZ(z.p), { luecke: 'd', als: 'dezimal' }), `${t(z.G)} · ${dez(z.p)} = ${t(z.W)}`] });
  if (X === 'P') return luecken(Z(text0(n, k, z, X, kn), 'Rechne mit der Dezimalzahl.', `${t(z.W)} : ${t(z.G)} = {{d}}`, 'Prozentsatz: {{p}} %'), { d: [lo(d), fl(d, [[z.p * 1000, 'prozent-dezimal-stelle']])], p: [lo(Math.round(z.p * 1000)), fl(Math.round(z.p * 1000), [[d, 'prozent-dezimal-stelle'], [d * 10, 'prozent-dezimal-stelle']])] },
    H(n, 'Teile den Prozentwert durch den Grundwert. Das Ergebnis ist der Anteil als Dezimalzahl.', 'Verschiebe das Komma um zwei Stellen nach rechts.'), { nachweis: [`${t(z.W)} : ${t(z.G)} = ${dez(z.p)}`, UMW(null, dez(z.p), PZ(z.p), { luecke: 'p', als: 'prozent', bild: true })] });
  const eins = z.W / z.p;
  return luecken(Z(text0(n, k, z, X, kn), 'Rechne über 1 %.', `1 % sind {{a}} ${k.e}.`, `100 % sind {{g}} ${k.e}.`), { a: [lo(eins, f), fl(eins, [[z.W / 100, GW]], f)], g: [lo(z.G, f), fl(z.G, fehlerG(z), f)] },
    H(n, 'Teile den Prozentwert durch den Prozentsatz. Dann kennst du 1 %.', 'Multipliziere den Wert für 1 % mit 100.'), { nachweis: [`${t(z.W)} : ${pt(z.p)} = ${t(eins)}`, `${t(eins)} · 100 = ${t(z.G)}`] }); };
// Über 100 % (ab M).
const UEBER = [{ e: 'Mitglieder', W: (G, p) => [`Ein Verein hatte im letzten Jahr ${G} Mitglieder. In diesem Jahr sind es ${p} % davon.`, 'Berechne die Zahl der Mitglieder in diesem Jahr.'], P: (G, W) => [`Ein Verein hatte im letzten Jahr ${G} Mitglieder. In diesem Jahr sind es ${W} Mitglieder.`, 'Berechne, wie viel Prozent vom letzten Jahr das sind.'], G: (W, p) => [`Ein Verein hat in diesem Jahr ${W} Mitglieder. Das sind ${p} % vom letzten Jahr.`, 'Berechne die Zahl der Mitglieder im letzten Jahr.'] },
  { e: 'kg', W: (G, p) => [`Ein Hof erntete im letzten Jahr ${G} kg Äpfel. In diesem Jahr sind es ${p} % davon.`, 'Berechne die Ernte in diesem Jahr.'], P: (G, W) => [`Ein Hof erntete im letzten Jahr ${G} kg Äpfel. In diesem Jahr sind es ${W} kg.`, 'Berechne, wie viel Prozent vom letzten Jahr das sind.'], G: (W, p) => [`Ein Hof erntet in diesem Jahr ${W} kg Äpfel. Das sind ${p} % vom letzten Jahr.`, 'Berechne die Ernte im letzten Jahr.'] },
  { e: 'Gäste', W: (G, p) => [`Zum Burgfest kamen im letzten Jahr ${G} Gäste. In diesem Jahr sind es ${p} % davon.`, 'Berechne die Zahl der Gäste in diesem Jahr.'], P: (G, W) => [`Zum Burgfest kamen im letzten Jahr ${G} Gäste. In diesem Jahr sind es ${W} Gäste.`, 'Berechne, wie viel Prozent vom letzten Jahr das sind.'], G: (W, p) => [`Zum Burgfest kommen in diesem Jahr ${W} Gäste. Das sind ${p} % vom letzten Jahr.`, 'Berechne die Zahl der Gäste im letzten Jahr.'] }];
export const ueber100 = (n, X) => () => { const c = wahl(UEBER), r = suche(() => { const G = wahl([80, 120, 160, 200, 240, 400, 600]), p = wahl(n === 'E' ? [105, 115, 135, 145, 160, 185] : [110, 120, 125, 150, 175]); return { G, p, W: (G * p) / 100 }; }, (q) => Number.isInteger(q.W));
  const [txt, auftrag] = X === 'W' ? c.W(r.G, r.p) : X === 'P' ? c.P(r.G, r.W) : c.G(r.W, r.p), z = { G: E(r.G), p: r.p, W: E(r.W) }, [v, e] = X === 'P' ? [E(r.p), '%'] : X === 'W' ? [z.W, c.e] : [z.G, c.e];
  return zahl(Z(txt, auftrag), v, e, X === 'W' ? [[wVon(z.G, r.p - 100), FV], [(z.G * 100) / r.p, GW], [z.G - wVon(z.G, r.p - 100), AG]] : X === 'P' ? [[E(r.p - 100), FV], [Math.round((r.G * 100000) / r.W), GW], [E(r.W - r.G), PW]] : [[wVon(z.W, r.p), GW], [z.W - wVon(z.W, r.p - 100), AG], [z.W - E(r.p - 100), PW]],
    H(n, 'Mehr als 100 % heißt: Der Prozentwert ist größer als der Grundwert.', X === 'W' ? 'Teile den Grundwert durch 100 und multipliziere mit dem Prozentsatz.' : X === 'P' ? 'Teile den neuen Wert durch den alten Wert und multipliziere mit 100.' : 'Teile den Prozentwert durch den Prozentsatz und multipliziere mit 100.'), { nachweis: [nwX(z, X)] }); };
// Fehlersuche: Ein Kind schreibt eine falsche Rechnung auf.
export const fehlersuche = (n, X, namen) => () => { const k = kx(namen ?? K_ALLE), z = zahlen(n, k, { ohneWeg: true }, X), [kn, kn2] = zweiKinder(), G = t(z.G), W = t(z.W), p = pt(z.p);
  const [falsch, grund, richtig, a1, a2] = X === 'W' ? [`${G} : ${p} · 100`, 'hat durch den Prozentsatz geteilt und mit 100 multipliziert', `${G} : 100 · ${p}`, `${G} − ${p}`, `${G} : ${p}`]
    : X === 'P' ? [`${G} : ${W} · 100`, 'hat den Grundwert durch den Prozentwert geteilt', `${W} : ${G} · 100`, `${G} − ${W}`, `${W} : 100 · ${G}`]
      : [`${W} : 100 · ${p}`, 'hat den Prozentwert wie einen Grundwert behandelt', `${W} : ${p} · 100`, `${W} + ${p}`, `${W} · ${p}`];
  return auswahl(Z(text0(n, k, z, X, kn), frage(k, X, kn), `${kn2} rechnet: ${falsch}.`, 'Beschreibe den Fehler.'), [opt(`${kn2} ${grund}. Richtig ist ${richtig}.`, true), opt(`${kn2} hat richtig gerechnet.`, false, GW), opt(`${kn2} hat die Zahlen in der falschen Reihenfolge eingesetzt. Richtig ist ${a1}.`, false, PW), opt(`${kn2} hat die falsche Rechenart gewählt. Richtig ist ${a2}.`, false)],
    hilfe(n, X, z), { nachweis: [nwX(z, X), FREI('Die richtige Rechnung führt zum nachgerechneten Ergebnis.')] }); };
// Die passende Rechnung wählen (7.5: entscheiden, was gesucht ist).
export const rechnungWahl = (n, X, namen) => () => { const k = kx(namen ?? K_ALLE), z = zahlen(n, k, { ohneWeg: true }, X), kn = kind(), G = t(z.G), W = t(z.W), p = pt(z.p);
  const o = X === 'W' ? [`${G} : 100 · ${p}`, `${G} : ${p} · 100`, `${p} : ${G} · 100`, `${G} − ${p}`] : X === 'P' ? [`${W} : ${G} · 100`, `${G} : ${W} · 100`, `${W} : 100 · ${G}`, `${G} − ${W}`] : [`${W} : ${p} · 100`, `${W} : 100 · ${p}`, `${p} : ${W} · 100`, `${W} + ${p}`];
  return auswahl(Z(text0(n, k, z, X, kn), frage(k, X, kn), 'Kreuze die passende Rechnung an.'), o.map((x, i) => opt(x, i === 0, i === 1 ? GW : i === 3 ? PW : undefined)), H(n, 'Kläre zuerst, ob der Grundwert, der Prozentwert oder der Prozentsatz gesucht ist.', 'Der Grundwert gehört zu 100 %. Teile immer den Wert durch seine Prozente, dann hast du 1 %.'), { nachweis: [nwX(z, X), FREI('Die Rechnung führt zum nachgerechneten Ergebnis.')] }); };
// Was ist gesucht? (F und G, mit Prozentband)
export const typWahl = (n, X, namen) => () => { const k = kx(namen), z = zahlen(n, k, { ps: BANDPS[n], ohneWeg: true }), kn = kind(), w = n === 'F' ? ['das Ganze', 'der Teil', 'die Prozente'] : ['der Grundwert', 'der Prozentwert', 'der Prozentsatz'], i = { G: 0, W: 1, P: 2 }[X];
  return auswahl(Z(text0(n, k, z, X, kn), frage(k, X, kn), 'Entscheide, was gesucht ist.', 'Rechne nicht.'), w.map((x, j) => opt(x, j === i, j !== i && j < 2 && i < 2 ? GW : undefined)),
    H(n, n === 'F' ? 'Das Ganze gehört zu 100 %. Der Teil ist kleiner als das Ganze.' : 'Der Grundwert gehört zu 100 %. Der Prozentwert ist der Teil davon.', 'Zu 100 % gehören 60 kg. Dann sind 60 kg das Ganze.', 'Suche am Prozentband das rote Fragezeichen.'), { bild: bandBild(bandX(n, k, z, X)), nachweis: [{ art: 'rolle', g: t(z.G), p: pt(z.p), w: t(z.W), gesucht: X.toLowerCase(), frage: true }] }); };

// ---------- Rest ----------
const REST = { buch: ['Berechne, wie viele Seiten noch fehlen.', 'Berechne, wie viel Prozent des Buchs noch fehlen.', (R) => `Es fehlen noch ${R} Seiten.`], weg: ['Berechne, wie viele Kilometer noch fehlen.', 'Berechne, wie viel Prozent des Wegs noch fehlen.', (R) => `Es fehlen noch ${R} km.`],
  fass: ['Berechne, wie viele Liter noch hineinpassen.', 'Berechne, wie viel Prozent im Fass noch frei sind.', (R) => `Es passen noch ${R} l hinein.`], sparen: ['Berechne, wie viel Euro übrig bleiben.', 'Berechne, wie viel Prozent des Geldes übrig bleiben.', (R) => `Es bleiben ${R} € übrig.`] };
export const rest = (n, X, opts = {}) => () => { const k = kx(Object.keys(REST)), z = zahlen(n, k, { ohneWeg: n !== 'G', ps: n === 'G' ? [10, 20, 30, 40, 60, 70, 80, 90, 15, 35, 45] : X === 'G' ? [15, 35, 45, 55, 65, 85, 12, 16, 28, 36, 44, 52, 64, 76, 88] : null }, X === 'G' ? null : X), kn = kind(), f = fk(k), R = z.G - z.W, q = 100 - z.p, heft = opts.heft ? HEFT[n] : null;
  if (X === 'W') return zahl(Z(text0(n, k, z, 'W', kn), heft, REST[k.name][0]), R, k.e, [[z.W, FV], [E(q), PW], [z.G - E(z.p), PW]], H(n, 'Gesucht ist der Rest, nicht der Prozentwert.', '30 % von 50 kg sind 15 kg. Der Rest sind 35 kg.', 'Berechne erst den Prozentwert. Ziehe ihn dann vom Grundwert ab.'), { nachweis: [nwW(z), `${t(z.G)} − ${t(z.W)} = ${t(R)}`] }, f);
  if (X === 'P') return zahl(Z(text0(n, k, z, 'P', kn), heft, REST[k.name][1]), E(q), '%', [[E(z.p), FV], [R, PW]], H(n, 'Gesucht ist der Prozentsatz für den Rest.', '15 kg von 50 kg sind 30 %. Der Rest sind 70 %.', 'Berechne erst den Prozentsatz. Ziehe ihn dann von 100 % ab.'), { nachweis: [nwP(z), `100 − ${pt(z.p)} = ${q}`] });
  return zahl(Z(`${k.allein(pt(z.p), kn)} ${REST[k.name][2](f(R))}`, heft, k.fG(kn)), z.G, k.e, [[Math.round((R * 100) / z.p), AG], [R, FV], [wVon(R, q), GW]], H('E', 'Der Rest gehört nicht zum genannten Prozentsatz. Bestimme zuerst den Prozentsatz für den Rest.'), { nachweis: [`100 − ${pt(z.p)} = ${q}`, `${t(R)} : ${q} · 100 = ${t(z.G)}`] }, f); };

// ---------- Veränderung in Prozent (ab M) ----------
const DINGE = [['Eine Jacke', 'sie'], ['Ein Helm', 'er'], ['Ein Roller', 'er'], ['Ein Zelt', 'es'], ['Eine Lampe', 'sie']];
export const veraenderung = (n, X, opts = {}) => () => { const auf = wahl([true, false]), [ding, pron] = wahl(DINGE), heft = opts.heft ? HEFT[n] : null;
  const r = suche(() => { const A = wahl([40, 50, 60, 80, 120, 150, 160, 200, 250, 300]), p = wahl(n === 'E' && X === 'P' ? [0] : [5, 10, 15, 20, 25, 30, 35, 40, 12, 8, 24]), d = n === 'E' && X === 'P' ? wahl([10, 20, 30, 40, 50]) : (A * p) / 100; return { A, p, d, B: auf ? A + d : A - d }; },
    (q) => Number.isInteger(q.d * 100) && q.B > 0 && (n !== 'E' || X !== 'P' || (!Number.isInteger((q.d * 1000) / q.A) && q.d < q.A)));
  if (X === 'P') { const genau = (r.d * 100) / r.A, txt = auf ? `Ein Verein hatte ${r.A} Mitglieder. Jetzt sind es ${r.B} Mitglieder.` : `${ding} kostete ${r.A} €. Jetzt kostet ${pron} ${pt(r.B)} €.`, eins = auf ? `${pt(r.B)} − ${r.A} = ${pt(r.d)}` : `${r.A} − ${pt(r.B)} = ${pt(r.d)}`;
    return zahl(Z(txt, heft, `Berechne die ${auf ? 'Zunahme' : 'Abnahme'} in Prozent.${n === 'E' ? ' Runde auf eine Stelle nach dem Komma.' : ''}`), Math.round(Number(rund1(genau).replace(',', '.')) * 1000), '%', [[Math.round((r.B * 100000) / r.A), FV], [Math.round((r.d * 100000) / r.B), AG], [E(r.d), PW]],
      H(n, 'Der alte Wert ist der Grundwert. Die Veränderung ist der Prozentwert.', 'Berechne erst den Unterschied. Teile ihn durch den alten Wert und multipliziere mit 100.'), { nachweis: [eins, n === 'E' ? RUND(`${pt(r.d)} : ${r.A} · 100`, 1, rund1(genau)) : `${pt(r.d)} : ${r.A} · 100 = ${pt(genau)}`] }); }
  const txt = auf ? [`Ein Verein hat ${r.A} Mitglieder. Die Zahl steigt um ${r.p} %.`, 'Berechne die neue Zahl der Mitglieder.', 'Mitglieder'] : [`${ding} kostet ${r.A} €. Der Preis sinkt um ${r.p} %.`, 'Berechne den neuen Preis.', '€'];
  if (auf && !Number.isInteger(r.B)) return null;
  return zahl(Z(txt[0], heft, txt[1]), Math.round(r.B * 1000), txt[2], [[Math.round(r.d * 1000), 'sach-schritt-vergessen'], [E(auf ? r.A + r.p : r.A - r.p), PW], [Math.round((auf ? r.A - r.d : r.A + r.d) * 1000), FV]],
    H(n, 'Der alte Wert gehört zu 100 %. Berechne zuerst die Veränderung.', auf ? 'Berechne den Prozentwert und addiere ihn zum alten Wert.' : 'Berechne den Prozentwert und ziehe ihn vom alten Wert ab.'), { nachweis: [`${r.A} : 100 · ${r.p} = ${pt(r.d)}`, auf ? `${r.A} + ${pt(r.d)} = ${pt(r.B)}` : `${r.A} − ${pt(r.d)} = ${pt(r.B)}`] }, auf ? t : (v) => (v % 1000 === 0 ? String(v / 1000) : (v / 1000).toFixed(2).replace('.', ','))); };

// ---------- E: gerundet, mehrstufig, Werbung, Prozentpunkte ----------
export const gerundet = (X, opts = {}) => () => { const kn = kind(), heft = opts.heft ? HEFT.E : null;
  // Der Prozentwert folgt fest aus dem Grundwert und nicht aus Math.random(): Sonst änderte sich der Pool bei jedem Lauf.
  if (X === 'P') { const k = kx(K_STUECK), G = wahl([30, 45, 60, 70, 90, 120, 150, 35, 110]), W = ((n) => suche(() => 2 + ((7 * G + 13 * n++) % (G - 3)), (w) => !Number.isInteger((w * 1000) / G)))(0), z = { G: E(G), W: E(W), p: 0 }, genau = (W * 100) / G, ab = Math.floor(genau * 10) / 10;
    return zahl(Z(text0('E', k, z, 'P', kn), heft, `${k.fP(kn)} Runde auf eine Stelle nach dem Komma.`), Math.round(Number(rund1(genau).replace(',', '.')) * 1000), '%', [[Math.round(ab * 1000), 'runden-abschneiden'], [Math.round((G * 100000) / W), GW]], hilfe('E', 'P', z), { nachweis: [RUND(`${W} : ${G} · 100`, 1, rund1(genau))] }); }
  const k = X === 'W' ? kx(['weg', 'ernte', 'garten']) : kx(K_MASS.filter((x) => x !== 'sparen'));
  if (X === 'W') { const z = suche(() => zahlen('E', k, { ohneWeg: true, Gs: [24, 36, 45, 65, 28, 52, 76, 84, 135, 245] }), (q) => q.W % 100 !== 0), genau = z.W / 1000, r = Math.round(genau * 10 + 1e-9) * 100, ab = Math.floor(genau * 10) * 100;
    return zahl(Z(text0('E', k, z, 'W', kn), heft, `${k.fW(kn)} Runde auf eine Stelle nach dem Komma.`), r, k.e, [[ab, 'runden-abschneiden'], [E(z.p), PW]], hilfe('E', 'W', z), { nachweis: [RUND(`${t(z.G)} : 100 · ${pt(z.p)}`, 1, t(r))] }); }
  const p = wahl([30, 60, 70, 90, 15, 35, 45, 55, 65]), W = suche(() => wahl([12, 14, 16, 20, 22, 25, 26, 28, 32, 34, 38, 40, 44, 50]), (w) => !Number.isInteger((w * 1000) / p)), genau = (W * 100) / p, z = { G: 0, W: E(W), p }, ab = Math.floor(genau * 10) / 10;
  return zahl(Z(`${k.allein(p, kn)} Das sind ${W} ${k.e}.`, heft, `${k.fG(kn)} Runde auf eine Stelle nach dem Komma.`), Math.round(Number(rund1(genau).replace(',', '.')) * 1000), k.e, [[Math.round(ab * 1000), 'runden-abschneiden'], [wVon(E(W), p), GW]], hilfe('E', 'G', z), { nachweis: [RUND(`${W} : ${p} · 100`, 1, rund1(genau))] }); };
const STUFEN = [{ e: 'Kinder', a: (G, p1) => `An einer Schule sind ${G} Kinder. ${p1} % der Kinder sind in einem Verein.`, b: (p2) => `${p2} % der Vereinskinder spielen Fußball.`, fW: 'Berechne, wie viele Kinder Fußball spielen.', fP: 'Berechne, wie viel Prozent aller Kinder Fußball spielen.', rueck: (p1, p2, b) => `${p1} % der Kinder einer Schule sind in einem Verein. ${p2} % der Vereinskinder spielen Fußball. Das sind ${b} Kinder.`, fG: 'Berechne, wie viele Kinder an der Schule sind.' },
  { e: 'Menschen', a: (G, p1) => `Auf einer Burg leben ${G} Menschen. ${p1} % davon sind Handwerker.`, b: (p2) => `${p2} % der Handwerker sind Schmiede.`, fW: 'Berechne die Anzahl der Schmiede.', fP: 'Berechne, wie viel Prozent aller Menschen auf der Burg Schmiede sind.', rueck: (p1, p2, b) => `${p1} % der Menschen auf einer Burg sind Handwerker. ${p2} % der Handwerker sind Schmiede. Das sind ${b} Menschen.`, fG: 'Berechne, wie viele Menschen auf der Burg leben.' }];
export const zweistufig = (X, opts = {}) => () => { const c = wahl(STUFEN), heft = opts.heft ? HEFT.E : null;
  const r = suche(() => { const G = wahl([200, 300, 400, 500, 600, 800]), p1 = wahl([20, 25, 40, 50, 60, 75]), p2 = wahl([10, 20, 25, 30, 50, 75]), a = (G * p1) / 100, b = (a * p2) / 100; return { G, p1, p2, a, b, q: (p1 * p2) / 100 }; }, (x) => Number.isInteger(x.b) && x.p1 !== x.p2 && Number.isInteger(x.q * 10));
  const h = H('E', 'Jeder Prozentsatz hat seinen eigenen Grundwert. Der zweite Prozentsatz bezieht sich nur auf die kleinere Gruppe.');
  if (X === 'W') return zahl(Z(`${c.a(r.G, r.p1)} ${c.b(r.p2)}`, heft, c.fW), E(r.b), c.e, [[E((r.G * r.p2) / 100), AG], [E(r.a), 'sach-schritt-vergessen'], [E((r.G * (r.p1 + r.p2)) / 100), 'prozentpunkte-prozent']], h, { nachweis: [`${r.G} : 100 · ${r.p1} = ${r.a}`, `${r.a} : 100 · ${r.p2} = ${r.b}`] });
  if (X === 'P') return zahl(Z(`${c.a(r.G, r.p1)} ${c.b(r.p2)}`, heft, c.fP), Math.round(r.q * 1000), '%', [[E(r.p2), AG], [E(r.p1 + r.p2), 'prozentpunkte-prozent'], [E(r.b), PW]], h, { nachweis: [`${r.G} : 100 · ${r.p1} = ${r.a}`, `${r.a} : 100 · ${r.p2} = ${r.b}`, `${r.b} : ${r.G} · 100 = ${pt(r.q)}`] });
  return zahl(Z(c.rueck(r.p1, r.p2, r.b), heft, c.fG), E(r.G), c.e, [[E(r.a), 'sach-schritt-vergessen'], [E((r.b * 100) / r.p1), AG], [E((r.b * 100) / (r.p1 + r.p2)), 'prozentpunkte-prozent']].filter(([w]) => Number.isInteger(w)), h, { nachweis: [`${r.b} : ${r.p2} · 100 = ${r.a}`, `${r.a} : ${r.p1} · 100 = ${r.G}`] }); };
// Erst steigen, dann sinken (oder zweimal steigen): Der Grundwert ändert sich.
export const plusMinus = (zweimal) => () => { const A = wahl([200, 300, 400, 500, 800]), p = wahl([10, 20, 50]), d1 = (A * p) / 100, B = A + d1, d2 = (B * p) / 100, C = zweimal ? B + d2 : B - d2, kn = kind(), [ding] = wahl(DINGE), der = ding.replace(/^Eine? /, '');
  const claim = zweimal ? `„Der Preis ist insgesamt um ${2 * p} % gestiegen.“` : `„Dann kostet ${ding.replace('Eine ', 'die ').replace('Ein ', 'das ')} wieder ${A} €.“`;
  return auswahl(Z(`${ding} kostet ${A} €. Der Preis steigt um ${p} %. Später ${zweimal ? 'steigt' : 'sinkt'} der neue Preis noch einmal um ${p} %.`, `${kn} sagt: ${zweimal ? claim : `„Dann kostet ${der === 'Helm' || der === 'Roller' ? 'der' : der === 'Zelt' ? 'das' : 'die'} ${der} wieder ${A} €.“`}`, 'Beurteile die Aussage.'),
    [opt(`Falsch. Der Preis ist am Ende ${C} €, denn die zweiten ${p} % beziehen sich auf ${B} €.`, true), opt(zweimal ? `Stimmt. ${p} % und ${p} % sind zusammen ${2 * p} %.` : `Stimmt. Plus ${p} % und minus ${p} % heben sich auf.`, false, AG), opt(`Falsch. Der Preis ist am Ende ${zweimal ? A + 2 * p : A - 2 * p} €.`, false, PW), opt(`Falsch. Der Preis ist am Ende ${B} €.`, false, 'sach-schritt-vergessen')],
    H('E', 'Nach der ersten Änderung gibt es einen neuen Grundwert. Rechne Schritt für Schritt.'), { nachweis: [`${A} : 100 · ${p} = ${d1}`, `${A} + ${d1} = ${B}`, `${B} : 100 · ${p} = ${d2}`, zweimal ? `${B} + ${d2} = ${C}` : `${B} − ${d2} = ${C}`, URTEIL(false)] }); };
export const werbung = (X) => () => { const [ding, pron] = wahl(DINGE);
  if (X === 'P') { const A = wahl([50, 150, 200, 250, 500, 300]), B = A * 0.8, d = A - B;
    return auswahl(Z(`${ding} kostete ${A} €. Jetzt kostet ${pron} ${B} €. Die Werbung sagt: „25 % billiger“.`, 'Beurteile die Werbung.'), [opt(`Falsch. Der Preis sinkt um ${d} € von ${A} €. Das sind 20 %.`, true), opt(`Stimmt. ${d} € von ${B} € sind 25 %.`, false, AG), opt(`Falsch. Der Preis sinkt um ${d} %.`, false, PW), opt('Stimmt. Ein Viertel des Preises fällt weg.', false, AG)],
      H('E', 'Der Grundwert ist der alte Preis. Teile die Ersparnis durch den alten Preis.'), { nachweis: [`${A} − ${B} = ${d}`, `${d} : ${A} · 100 = 20`, `${d} : ${B} · 100 = 25`, URTEIL(false)] }); }
  const A = wahl([60, 80, 120, 150, 200]), q = wahl([30, 40, 50]), echt = q - 10, d = (A * q) / 100, B = A - (A * echt) / 100;
  return auswahl(Z(`Ein Laden wirbt: „Alles ${q} % billiger“. ${ding} kostete ${A} €. Jetzt kostet ${pron} ${B} €.`, 'Beurteile die Werbung.'), [opt(`Falsch. ${q} % von ${A} € sind ${d} €. Der neue Preis müsste ${A - d} € sein.`, true), opt(`Stimmt. Der Preis ist um ${A - B} € gesunken.`, false, PW), opt(`Stimmt. ${B} € sind ${q} % weniger als ${A} €.`, false, AG), opt(`Falsch. Der neue Preis müsste ${A - q} € sein.`, false, PW)],
    H('E', 'Berechne den Prozentwert vom alten Preis und ziehe ihn ab. Vergleiche mit dem neuen Preis.'), { nachweis: [`${A} : 100 · ${q} = ${d}`, `${A} − ${d} = ${A - d}`, URTEIL(false)] }); };
export const punkteLuecken = () => { const [a, b] = wahl([[20, 25], [40, 50], [25, 30], [50, 60], [20, 30], [40, 46], [50, 55], [60, 75], [80, 88]]), d = b - a, r = (d * 100) / a, name = wahl(['Kuno', 'Veit', 'Arno']);
  return luecken(Z(`Die Trefferquote von Knappe ${name} steigt von ${a} % auf ${b} %.`, 'Gib die Zunahme an.', 'Zunahme: {{q}} Prozentpunkte', 'Das sind {{r}} % der alten Trefferquote.'), { q: [lo(E(d)), fl(E(d), [[Math.round(r * 1000), 'prozentpunkte-prozent']])], r: [lo(Math.round(r * 1000)), fl(Math.round(r * 1000), [[E(d), 'prozentpunkte-prozent'], [Math.round((d * 100000) / b), AG]])] },
    H('E', 'Der Unterschied zweier Prozentsätze sind Prozentpunkte. Für die Zunahme in Prozent ist die alte Trefferquote der Grundwert.'), { nachweis: [`${b} − ${a} = ${d}`, `${d} : ${a} · 100 = ${pt(r)}`] }); };
export const punkteUrteil = () => { const [a, b] = wahl([[20, 30], [40, 50], [25, 40], [50, 60], [30, 45], [40, 60]]), d = b - a, r = (d * 100) / a, kn = kind();
  return auswahl(Z(`Bei der Wahl zum Schülerrat steigt der Anteil für ${kn} von ${a} % auf ${b} %.`, `Die Schülerzeitung schreibt: „${kn} gewinnt ${d} % dazu.“`, 'Beurteile die Aussage.'), [opt(`Falsch. Es sind ${d} Prozentpunkte. Das ist eine Zunahme um ${pt(r)} %.`, true), opt(`Stimmt. ${b} % − ${a} % = ${d} %.`, false, 'prozentpunkte-prozent'), opt(`Falsch. Es sind ${pt(r)} Prozentpunkte.`, false, 'prozentpunkte-prozent'), opt(`Falsch. Die Zunahme ist ${pt((d * 100) / b)} %.`, false, AG)].filter((o) => !/\d,\d{2,}/.test(o.text)),
    H('E', 'Prozentsätze zieht man in Prozentpunkten voneinander ab. Für Prozent brauchst du den alten Anteil als Grundwert.'), { nachweis: [`${b} − ${a} = ${d}`, `${d} : ${a} · 100 = ${pt(r)}`, URTEIL(false)] }); };
// Alter Preis nach einer Erhöhung oder Senkung.
export const rueckPreis = (auf, opts = {}) => () => { const [ding] = wahl(DINGE), heft = opts.heft ? HEFT.E : null, r = suche(() => { const A = wahl([40, 50, 60, 80, 120, 150, 200, 250]), p = wahl([10, 20, 25, 50, 5, 30, 40]); return { A, p, B: auf ? A + (A * p) / 100 : A - (A * p) / 100 }; }, (x) => Number.isInteger(x.B)), q = auf ? 100 + r.p : 100 - r.p;
  return zahl(Z(`Nach einer ${auf ? 'Preiserhöhung' : 'Preissenkung'} um ${r.p} % kostet ${ding.replace(/^E/, 'e')} ${r.B} €.`, heft, 'Berechne den alten Preis.'), E(r.A), '€', [[Math.round((auf ? r.B - (r.B * r.p) / 100 : r.B + (r.B * r.p) / 100) * 1000), AG], [E(auf ? r.B - r.p : r.B + r.p), PW], [Math.round(((r.B * 100) / r.p) * 1000), GW]].filter(([w]) => Number.isInteger(w)),
    H('E', `Der alte Preis gehört zu 100 %. Der neue Preis gehört zu ${q} %.`), { nachweis: [auf ? `100 + ${r.p} = ${q}` : `100 − ${r.p} = ${q}`, `${r.B} : ${q} · 100 = ${r.A}`] }); };
// Zwei Preissenkungen nacheinander (E).
export const doppelRabatt = () => { const [ding] = wahl(DINGE), r = suche(() => { const A = wahl([200, 300, 400, 500, 800]), p = wahl([10, 20, 25, 50]), q = wahl([10, 20, 25, 50]), d1 = (A * p) / 100, B = A - d1, d2 = (B * q) / 100; return { A, p, q, d1, B, d2, C: B - d2 }; }, (x) => x.p !== x.q && Number.isInteger(x.d2));
  return zahl(Z(`${ding} kostet ${r.A} €. Der Preis sinkt um ${r.p} %. Später sinkt der neue Preis noch einmal um ${r.q} %.`, 'Berechne den Endpreis.'), E(r.C), '€', [[E(r.A - (r.A * (r.p + r.q)) / 100), 'prozentpunkte-prozent'], [E(r.B), 'sach-schritt-vergessen'], [E(r.B - (r.A * r.q) / 100), AG]].filter(([w]) => Number.isInteger(w)),
    H('E', 'Nach der ersten Senkung gibt es einen neuen Grundwert. Rechne Schritt für Schritt.'), { nachweis: [`${r.A} : 100 · ${r.p} = ${r.d1}`, `${r.A} − ${r.d1} = ${r.B}`, `${r.B} : 100 · ${r.q} = ${r.d2}`, `${r.B} − ${r.d2} = ${r.C}`] }); };
