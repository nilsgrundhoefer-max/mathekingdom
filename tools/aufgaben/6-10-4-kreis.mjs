// Aufgaben zu 6.10.4 „Kreis“ (Lernziele K1 Umfang, K2 Flächeninhalt) nach ADR 0060.
// Gerechnet wird mit π ≈ 3,14; das steht in jedem Auftrag. Wer mit der π-Taste rechnet und sinnvoll rundet, bekommt ebenfalls recht (toleranz).
// Damit alles in Millimetern ganzzahlig bleibt: Beim Umfang ist der Durchmesser ein Vielfaches von 5 cm, beim Flächeninhalt der Radius eine ganze Zahl der Einheit.
// Kreisaufgaben mit Rechnung tragen das Heftband („Rechne im Heft“).

import { sechs } from '../werkzeug.mjs';
import { zz, wahl, mische, Z, opt, auswahl, luecken, zuordnen, kind, LF, Q, T, mz, ganz, hE, flaeche, laenge, zahl, lk, piToleranz,
  NB, NF, NG, FREI, URTEIL, PAARE, FAKTOR, rasterBild, skizze, verbund } from './6-10-flaechen.mjs';

const K1 = '6.10.4-K1', K2 = '6.10.4-K2';
const HEFT = 'Rechne im Heft mit π ≈ 3,14.';
const U = (d) => (314 * d) / 100, A = (r) => (314 * r * r) / 100;
const ohneNahe = (wert, tol, fehler) => fehler.filter(([w]) => ganz(w) && !(w > wert && w <= wert + tol));
const laengePi = (text, wert, e, fehler, hilfen, extra) => { const tol = piToleranz(wert, e); return laenge(text, wert, e, ohneNahe(wert, tol, fehler), hilfen, { toleranz: tol, ...extra }); };
const flaechePi = (text, wert, e, fehler, hilfen, extra) => { const tol = piToleranz(wert, Q(e)); return flaeche(text, wert, e, ohneNahe(wert, tol, fehler), hilfen, { toleranz: tol, ...extra }); };
// Kreis als Stück: r in der Einheit des Bildes. zeige: 'r' | 'd' | null
function kreisStueck(r, e, { zeige = null, frage = null, n = null, punkt = true, von = null, bis = null } = {}) {
  const m = [r, r], masse = [], text = (x) => (frage ? { frage: true } : { text: T(Math.round(x * LF[e]), e) });
  if (zeige === 'r') masse.push({ p: m, q: [2 * r, r], ...text(r), linie: true });
  if (zeige === 'd') masse.push({ p: [0, r], q: [2 * r, r], ...text(2 * r), linie: true, bei: 0.25, ...(von != null ? { seite: -1 } : {}) });
  return { ...(n ? { n } : {}), teile: [{ m, r, ...(von != null ? { von, bis } : {}) }], hoehen: [], masse, ...(punkt ? { punkte: [{ p: m, n: 'M' }] } : {}) };
}
const tU = hE('Der Umfang ist u = π · d. Der Durchmesser ist doppelt so lang wie der Radius.');
const tA = hE('Der Flächeninhalt ist A = π · r · r. Der Radius ist halb so lang wie der Durchmesser.');
const WORTE = (s, k) => [[2, `${s} verdoppelt sich.`], [4, `${s} vervierfacht sich.`], [0.5, `${s} halbiert sich.`], [1, `${s} bleibt gleich.`], [3, `${s} verdreifacht sich.`], [9, `${s} wird neunmal so groß.`], [0.25, `${s} ist nur noch ein Viertel so groß.`]].filter(([x]) => [2, 4, 0.5, 1].includes(x) || x === k).filter(([x]) => k !== 0.25 || x !== 4).filter(([x]) => k !== 9 || x !== 0.5);
const VERGLEICH = (k) => [[2, 'doppelt so groß'], [4, 'viermal so groß'], [1, 'gleich groß'], [3, 'dreimal so groß'], [9, 'neunmal so groß'], [6, 'sechsmal so groß']].filter(([x]) => [2, 4, 1].includes(x) || x === k || (k === 9 && x === 3) || (k === 3 && x === 9));
const cm5 = () => wahl([5, 10, 15, 20, 25, 30, 40, 50]) * 10; // Durchmesser in mm, Vielfache von 5 cm
const ganzD = (e) => zz(2, 12) * LF[e];

export function kreis6() {
  // ================= K1: Umfang =================
  sechs(K1, 'E', [
    // ----- Block 1: Raster (ein Feld ist 1 m oder 1 dm breit) -----
    () => { const e = wahl(['m', 'dm']), r = zz(2, 4), bild = rasterBild([kreisStueck(r, e)], e); if (!bild) return null;
      return luecken(Z('Das Bild zeigt einen Kreis mit dem Mittelpunkt M auf dem Raster.', `Ein Feld ist 1 ${e} breit. Lies ab.`, `Radius: r = {{r}} ${e}`, `Durchmesser: d = {{d}} ${e}`), { r: lk(r, [[2 * r, 'radius-durchmesser']]), d: lk(2 * r, [[r, 'radius-durchmesser']]) },
        hE('Der Radius geht vom Mittelpunkt bis zur Kreislinie. Der Durchmesser geht einmal ganz durch den Kreis.'), { bild, nachweis: [`2 · ${r} ${e} = ${2 * r} ${e}`, FREI('Radius und Durchmesser sind am Raster abgezählt.')] }); },
    () => { const e = wahl(['m', 'dm']), r = zz(2, 4), d = 2 * r * LF[e], bild = rasterBild([kreisStueck(r, e)], e); if (!bild) return null;
      return laengePi(Z('Das Bild zeigt einen Kreis auf dem Raster.', `Ein Feld ist 1 ${e} breit.`, 'Berechne den Umfang.', HEFT), U(d), e, [[U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { bild, nachweis: [`3,14 · ${T(d, e)} = ${T(U(d), e)}`, NB('umfang', T(U(d), e))] }); },
    () => zuordnen(Z('Am Kreis gibt es feste Begriffe.', 'Ordne jedem Begriff die Erklärung zu.'), mische([['Mittelpunkt', 'Punkt genau in der Mitte'], ['Radius', 'Strecke von M bis zur Kreislinie'], ['Durchmesser', 'Strecke durch M quer durch den Kreis'], ['Umfang', 'Länge der Kreislinie']]),
      hE('Der Durchmesser ist doppelt so lang wie der Radius.'), { nachweis: [FREI('Begriffe am Kreis.')] }),
    () => { const e = wahl(['m', 'dm']), [r1, k] = wahl([[1, 2], [2, 2], [1, 3]]), bild = rasterBild([kreisStueck(r1, e, { n: 'A' }), kreisStueck(r1 * k, e, { n: 'B' })], e); if (!bild) return null; const uA = U(2 * r1 * LF[e]), uB = U(2 * r1 * k * LF[e]);
      return auswahl(Z('Das Bild zeigt zwei Kreise auf dem Raster.', `Der Durchmesser von Kreis B ist ${k === 2 ? 'doppelt' : 'dreimal'} so groß wie der von Kreis A.`, 'Vergleiche die Umfänge und kreuze an.'), VERGLEICH(k).map(([x, t]) => opt(`Der Umfang von Kreis B ist ${t} wie der von Kreis A.`, x === k, x === k * k ? 'umfang-flaeche-verwechselt' : undefined)),
        hE('Rechne beide Umfänge mit u = π · d aus und vergleiche.'), { bild, nachweis: [NB('umfang', T(uA, e), 'A'), NB('umfang', T(uB, e), 'B'), `${T(uB, e)} : ${T(uA, e)} = ${k}`, FAKTOR(k)] }); },
    () => { const e = wahl(['m', 'dm']), r = zz(2, 4), d = 2 * r * LF[e], bild = rasterBild([kreisStueck(r, e)], e); if (!bild) return null;
      return luecken(Z('Das Bild zeigt einen Kreis auf dem Raster.', `Ein Feld ist 1 ${e} breit.`, 'Berechne den Umfang mit π ≈ 3,14. Rechne im Heft.', `Durchmesser: d = {{d}} ${e}`, `Umfang: u = {{u}} ${e}`), { d: lk(2 * r, [[r, 'radius-durchmesser']]), u: lk(mz(U(d), e), [[mz(U(d / 2), e), 'radius-durchmesser'], [2 * r, 'pi-vergessen']]) }, tU,
        { bild, nachweis: [`3,14 · ${T(d, e)} = ${T(U(d), e)}`, NB('umfang', T(U(d), e))] }); },
    () => { const e = wahl(['cm', 'm']), d = wahl([10, 20, 30, 50, 100]);
      return auswahl(Z(`Ein Kreis hat den Durchmesser d = ${d} ${e}.`, 'Überschlage im Kopf. Kreuze die beste Schätzung für den Umfang an.'), [opt(`etwa ${3 * d} ${e}`, true), opt(`etwa ${(3 * d) / 2} ${e}`, false, 'radius-durchmesser'), opt(`etwa ${6 * d} ${e}`, false, 'radius-durchmesser'), opt(`etwa ${d} ${e}`, false, 'pi-vergessen')],
        hE('Der Umfang ist etwas mehr als dreimal so lang wie der Durchmesser.'), { nachweis: [FREI('π ist etwa 3: Der Umfang ist rund dreimal der Durchmesser.')] }); },
    // ----- Block 2: Formel mit ganzen Zahlen -----
    () => { const e = wahl(['dm', 'm']), d = ganzD(e);
      return laengePi(Z('Das Bild zeigt einen Kreis mit seinem Durchmesser.', 'Berechne den Umfang.', HEFT), U(d), e, [[U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { bild: skizze([kreisStueck(d / LF[e] / 2, e, { zeige: 'd' })], e), nachweis: [`3,14 · ${T(d, e)} = ${T(U(d), e)}`, NB('umfang', T(U(d), e))] }); },
    () => { const e = wahl(['dm', 'm']), r = zz(1, 8) * LF[e], d = 2 * r;
      return laengePi(Z('Das Bild zeigt einen Kreis mit seinem Radius.', 'Berechne den Umfang.', HEFT), U(d), e, [[U(r), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { bild: skizze([kreisStueck(r / LF[e], e, { zeige: 'r' })], e), nachweis: [`2 · ${T(r, e)} = ${T(d, e)}`, `3,14 · ${T(d, e)} = ${T(U(d), e)}`, NB('umfang', T(U(d), e))] }); },
    () => { const d = cm5();
      return laengePi(Z(`Ein Kreis hat den Durchmesser d = ${T(d, 'cm')}.`, 'Berechne den Umfang.', HEFT), U(d), 'cm', [[U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { nachweis: [`3,14 · ${T(d, 'cm')} = ${T(U(d), 'cm')}`, NF('kreis', { d: T(d, 'cm') }, 'umfang', T(U(d), 'cm'))] }); },
    () => { const e = 'dm', r = zz(2, 9) * 100, d = 2 * r, kn = kind(), stimmt = zz(1, 3) === 1;
      return auswahl(Z(stimmt ? `Ein Kreis hat den Durchmesser d = ${T(r, e)}.` : `Ein Kreis hat den Radius r = ${T(r, e)}.`, `${kn} rechnet mit π ≈ 3,14:`, `u = 3,14 · ${T(r, e)} = ${T(U(r), e)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(U(d), e)}.`, false, 'radius-durchmesser'), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(U(r / 2), e)}.`, false, 'radius-durchmesser')]
          : [opt('Die Rechnung stimmt.', false, 'radius-durchmesser'), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(U(d), e)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(U(r / 2), e)}.`, false, 'radius-durchmesser')],
        tU, { nachweis: stimmt ? [`3,14 · ${T(r, e)} = ${T(U(r), e)}`, NF('kreis', { d: T(r, e) }, 'umfang', T(U(r), e)), URTEIL(true)] : [`2 · ${T(r, e)} = ${T(d, e)}`, `3,14 · ${T(d, e)} = ${T(U(d), e)}`, NF('kreis', { r: T(r, e) }, 'umfang', T(U(d), e)), URTEIL(false, T(U(d), e))] }); },
    () => { const r = wahl([500, 1000, 1500, 2000, 2500, 3000]), d = 2 * r, ding = wahl(['Ein runder Tisch', 'Ein rundes Trampolin', 'Ein rundes Blumenbeet', 'Ein runder Teppich']);
      return laengePi(Z(`${ding} hat den Radius r = ${T(r, 'm')}.`, 'Berechne den Umfang.', HEFT), U(d), 'm', [[U(r), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { nachweis: [`2 · ${T(r, 'm')} = ${T(d, 'm')}`, `3,14 · ${T(d, 'm')} = ${T(U(d), 'm')}`, NF('kreis', { r: T(r, 'm') }, 'umfang', T(U(d), 'm'))] }); },
    () => { const d = wahl([100, 200, 300, 400]), u = U(d), t = (x) => T(x, 'cm');
      return auswahl(Z(`Gesucht sind Kreise mit dem Umfang ${t(u)}.`, 'Kreuze alle Kreise an, die passen. Rechne mit π ≈ 3,14.'), [opt(`d = ${t(d)}`, true), opt(`r = ${t(d / 2)}`, true), opt(`r = ${t(d)}`, false, 'radius-durchmesser'), opt(`d = ${t(d / 2)}`, false, 'radius-durchmesser'), opt(`d = ${t(2 * d + 100)}`)], tU, { mehrfach: true, nachweis: [PAARE('kreis', t(u), 'umfang')] }); },
    // ----- Block 3: Dezimalzahlen, gemischte Einheiten, rückwärts -----
    () => { const d = wahl([1, 3, 5, 7, 9, 11, 13, 15]) * 500;
      return laengePi(Z(`Ein Kreis hat den Durchmesser d = ${T(d, 'm')}.`, 'Berechne den Umfang.', HEFT), U(d), 'm', [[U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { nachweis: [`3,14 · ${T(d, 'm')} = ${T(U(d), 'm')}`, NF('kreis', { d: T(d, 'm') }, 'umfang', T(U(d), 'm'))] }); },
    () => { const e = wahl(['cm', 'dm']), d = e === 'cm' ? cm5() : ganzD('dm');
      return laenge(Z(`Ein Kreis hat den Umfang u = ${T(U(d), e)}.`, 'Berechne den Durchmesser.', HEFT), d, e, [[d / 2, 'radius-durchmesser'], [2 * d, 'radius-durchmesser']], hE('Rechne rückwärts: Aus u = π · d wird d = u : π.'), { nachweis: [`${T(U(d), e)} : 3,14 = ${T(d, e)}`, NG('kreis', { d: T(d, e) }, 'd', T(U(d), e), 'umfang')] }); },
    () => { const e = wahl(['dm', 'm']), r = zz(2, 9) * LF[e], d = 2 * r;
      return laenge(Z(`Ein Kreis hat den Umfang u = ${T(U(d), e)}.`, 'Berechne den Radius.', HEFT), r, e, [[d, 'radius-durchmesser'], [2 * d, 'radius-durchmesser']], hE('Rechne rückwärts: d = u : π. Der Radius ist die Hälfte vom Durchmesser.'), { nachweis: [`${T(U(d), e)} : 3,14 = ${T(d, e)}`, `${T(d, e)} : 2 = ${T(r, e)}`, NG('kreis', { r: T(r, e) }, 'r', T(U(d), e), 'umfang')] }); },
    () => { const d = wahl([500, 1000, 1500, 2000, 2500]);
      return laengePi(Z(`Ein Kreis hat den Durchmesser d = ${T(d, 'cm')}.`, 'Berechne den Umfang in m.', HEFT), U(d), 'm', [[U(d) * 10, 'einheit-verlangt'], [U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen']], hE('Wandle zuerst um: 100 cm = 1 m. Rechne dann u = π · d.'), { verlangt: true, nachweis: [`${T(d, 'cm')} = ${T(d, 'm')}`, `3,14 · ${T(d, 'm')} = ${T(U(d), 'm')}`, NF('kreis', { d: T(d, 'm') }, 'umfang', T(U(d), 'm'))] }); },
    () => { const d = zz(4, 12) * 100, u = U(d);
      return laengePi(Z(`Ein Fenster hat oben einen Halbkreis mit dem Durchmesser d = ${T(d, 'cm')}.`, 'Berechne die Länge von dem Bogen.', HEFT), u / 2, 'cm', [[u, 'halbkreis-ganz'], [U(d / 2) / 2, 'radius-durchmesser'], [d / 2, 'pi-vergessen']], hE('Der Bogen ist die Hälfte vom Umfang: Rechne u = π · d und teile durch 2.'),
        { bild: skizze([kreisStueck(d / 20, 'cm', { zeige: 'd', von: 0, bis: 180, punkt: false })], 'cm'), nachweis: [`3,14 · ${T(d, 'cm')} = ${T(u, 'cm')}`, NF('kreis', { d: T(d, 'cm') }, 'umfang', T(u, 'cm')), `${T(u, 'cm')} : 2 = ${T(u / 2, 'cm')}`, FREI('Das Bild zeigt den Halbkreis; der Bogen ist der halbe Umfang.')] }); },
    () => { const d = wahl([400, 500, 600, 700]), n = wahl([10, 20, 50, 100]), u = U(d);
      return laengePi(Z(`Ein Rad hat den Durchmesser d = ${T(d, 'cm')}.`, `Berechne, wie weit das Rad bei ${n} Umdrehungen rollt. Gib das Ergebnis in m an.`, HEFT), n * u, 'm', [[u, 'sach-schritt-vergessen'], [n * U(d / 2), 'radius-durchmesser'], [n * d, 'pi-vergessen']], hE('Bei einer Umdrehung rollt das Rad einmal seinen Umfang weit.'),
        { verlangt: true, nachweis: [`3,14 · ${T(d, 'cm')} = ${T(u, 'cm')}`, NF('kreis', { d: T(d, 'cm') }, 'umfang', T(u, 'cm')), `${n} · ${T(u, 'cm')} = ${T(n * u, 'cm')}`, `${T(n * u, 'cm')} = ${T(n * u, 'm')}`] }); },
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { const [text, k] = wahl([['Der Radius von einem Kreis wird verdoppelt.', 2], ['Der Durchmesser von einem Kreis wird halbiert.', 0.5], ['Der Radius von einem Kreis wird verdreifacht.', 3], ['Der Durchmesser von einem Kreis wird verdoppelt.', 2]]);
      return auswahl(Z(text, 'Gib an, wie sich der Umfang ändert.'), WORTE('Er', k).map(([x, t]) => opt(t, x === k, x === k * k && k !== 1 ? 'umfang-flaeche-verwechselt' : undefined)), hE('Setze Zahlen ein: zum Beispiel erst d = 10 cm, dann den veränderten Durchmesser.'), { nachweis: [FAKTOR(k)] }); },
    () => { const [satz, umfang] = wahl([['Um ein rundes Beet soll ein Zaun.', true], ['Um eine runde Tischdecke wird eine Borte genäht.', true], ['Um eine Torte wird ein Band gelegt.', true], ['Um ein Fass kommt ein Reifen aus Eisen.', true], ['In einem runden Beet wird überall Rasen gesät.', false], ['Eine runde Tischplatte wird lackiert.', false]]);
      return auswahl(Z(satz, 'Kreuze die Formel an, die dazu passt.'), [opt('u = π · d', umfang, umfang ? undefined : 'umfang-flaeche-verwechselt'), opt('A = π · r · r', !umfang, umfang ? 'umfang-flaeche-verwechselt' : undefined), opt('d = 2 · r')], hE('Geht es um den Rand, brauchst du den Umfang. Geht es um die ganze Fläche, brauchst du den Flächeninhalt.'), { nachweis: [FREI('Rand: Umfang. Ganze Fläche: Flächeninhalt.')] }); },
    () => { const d = zz(5, 12) * 1000, was = wahl(['Ein Seil wird einmal um den Turm gelegt.', 'Um den Turm wird eine Girlande gespannt.']);
      return laengePi(Z(`Der runde Burgturm hat den Durchmesser d = ${T(d, 'm')}.`, was, 'Berechne die Länge.', HEFT), U(d), 'm', [[U(d / 2), 'radius-durchmesser'], [d, 'pi-vergessen'], [2 * U(d), 'radius-durchmesser']], tU, { nachweis: [`3,14 · ${T(d, 'm')} = ${T(U(d), 'm')}`, NF('kreis', { d: T(d, 'm') }, 'umfang', T(U(d), 'm'))] }); },
    () => { const d = wahl([500, 1000, 1500, 2000]), u = U(d);
      return laenge(Z(`Ein dicker Baumstamm im Burghof hat den Umfang ${T(u, 'm')}.`, 'Berechne den Durchmesser in cm.', HEFT), d, 'cm', [[d / 2, 'radius-durchmesser'], [d / 10, 'einheit-verlangt'], [2 * d, 'radius-durchmesser']], hE('Rechne rückwärts: d = u : π. Wandle dann in cm um.'), { verlangt: true, nachweis: [`${T(u, 'm')} : 3,14 = ${T(d, 'm')}`, `${T(d, 'm')} = ${T(d, 'cm')}`, NG('kreis', { d: T(d, 'm') }, 'd', T(u, 'm'), 'umfang')] }); },
    () => { const d = zz(2, 8) * 1000, ab = wahl([1000, 2000]), D = d + 2 * ab;
      return laengePi(Z(`Der runde Brunnen im Burghof hat den Durchmesser d = ${T(d, 'm')}.`, `Um den Brunnen wird ein Zaun gebaut. Er hat überall ${T(ab, 'm')} Abstand vom Brunnen.`, 'Berechne die Länge von dem Zaun.', HEFT), U(D), 'm', [[U(d), 'sach-schritt-vergessen'], [U(d + ab), 'sach-schritt-vergessen'], [U(D / 2), 'radius-durchmesser']], hE('Der Zaun ist ein größerer Kreis. Sein Durchmesser ist auf beiden Seiten um den Abstand länger.'),
        { nachweis: [`${T(d, 'm')} + 2 · ${T(ab, 'm')} = ${T(D, 'm')}`, `3,14 · ${T(D, 'm')} = ${T(U(D), 'm')}`, NF('kreis', { d: T(D, 'm') }, 'umfang', T(U(D), 'm'))] }); },
    () => { const d = wahl([500, 1000]), n = wahl([50, 100, 200, 300]), u = U(d);
      return zahl(Z(`Ein Rad hat den Durchmesser d = ${T(d, 'm')}.`, `Berechne, wie oft sich das Rad auf einer Strecke von ${T(n * u, 'm')} dreht.`, HEFT), n, [[2 * n, 'radius-durchmesser'], [n / 2, 'radius-durchmesser']], hE('Berechne zuerst den Umfang. Teile dann die Strecke durch den Umfang.'), { nachweis: [`3,14 · ${T(d, 'm')} = ${T(u, 'm')}`, NF('kreis', { d: T(d, 'm') }, 'umfang', T(u, 'm')), `${T(n * u, 'm')} : ${T(u, 'm')} = ${n}`] }); },
  ], 24);

  // ================= K2: Flächeninhalt =================
  const fA = (r, e) => T(A(r), Q(e)), rech = (r, e) => `3,14 · ${T(r, e)} · ${T(r, e)} = ${fA(r, e)}`;
  // Der Umfang als Flächeninhalt eingetippt: dieselbe Maßzahl wie der Umfang, in der Flächeneinheit e².
  const fehlerA = (r, e) => [[A(2 * r), 'radius-durchmesser'], [r * r, 'pi-vergessen'], [(314 * r) / 100 * 2 * LF[e], 'umfang-flaeche-verwechselt'], [A(r) * 2, 'umfang-flaeche-verwechselt']];
  sechs(K2, 'E', [
    // ----- Block 1: Raster -----
    () => { const r = zz(1, 3), bild = rasterBild([kreisStueck(r, 'cm')]); if (!bild) return null;
      return luecken(Z('Das Bild zeigt einen Kreis mit dem Mittelpunkt M auf dem Raster.', 'Lies den Radius ab. Rechne dann Radius mal Radius.', 'Radius: r = {{r}} cm', 'Radius mal Radius: {{q}} cm²'), { r: lk(r, [[2 * r, 'radius-durchmesser']]), q: lk(r * r, [[2 * r, 'umfang-flaeche-verwechselt'], [4 * r * r, 'radius-durchmesser']]) },
        hE('Der Radius geht vom Mittelpunkt bis zur Kreislinie.'), { bild, nachweis: [`${r} cm · ${r} cm = ${r * r} cm²`, FREI('Der Radius ist am Raster abgezählt.')] }); },
    () => { const r = zz(2, 3) * 10, bild = rasterBild([kreisStueck(r / 10, 'cm')]); if (!bild) return null;
      return flaechePi(Z('Das Bild zeigt einen Kreis auf dem Raster.', 'Berechne den Flächeninhalt.', HEFT), A(r), 'cm', fehlerA(r, 'cm'), tA, { bild, nachweis: [rech(r, 'cm'), NB('inhalt', fA(r, 'cm'))] }); },
    () => { const e = wahl(['cm', 'dm']), r = zz(2, 9) * LF[e], t = (x) => T(x, e);
      return auswahl(Z('Das Bild zeigt einen Kreis mit seinem Radius.', 'Kreuze die Rechnung für den Flächeninhalt an.'), [opt(`A = 3,14 · ${t(r)} · ${t(r)}`, true), opt(`A = 3,14 · ${t(2 * r)} · ${t(2 * r)}`, false, 'radius-durchmesser'), opt(`A = 2 · 3,14 · ${t(r)}`, false, 'umfang-flaeche-verwechselt'), opt(`A = ${t(r)} · ${t(r)}`, false, 'pi-vergessen')], tA,
        { bild: skizze([kreisStueck(r / LF[e], e, { zeige: 'r' })], e), nachweis: [rech(r, e), NB('inhalt', fA(r, e))] }); },
    () => { const r = zz(2, 3), st = kreisStueck(r, 'cm'); st.teile.push({ ecken: [[0, 0], [2 * r, 0], [2 * r, 2 * r], [0, 2 * r]], stil: 'geist' }); const bild = rasterBild([st]); if (!bild) return null;
      return auswahl(Z('Der Kreis liegt genau in einem Quadrat (gestrichelt).', 'Kreuze die richtige Aussage an.'), [opt('Der Kreis ist kleiner als das Quadrat. Sein Flächeninhalt ist kleiner als 4 · r · r.', true), opt('Der Kreis ist so groß wie das Quadrat. Sein Flächeninhalt ist 4 · r · r.', false, 'pi-vergessen'), opt('Der Kreis ist kleiner als das Quadrat. Sein Flächeninhalt ist r · r.', false, 'pi-vergessen')],
        hE('Das Quadrat hat die Seitenlänge 2 · r. Vergleiche: Der Kreis füllt das Quadrat nicht ganz aus.'), { bild, nachweis: [NB('inhalt', fA(r * 10, 'cm')), FREI('Das Quadrat hat 4 · r · r, der Kreis π · r · r, also etwas mehr als 3 · r · r.')] }); },
    () => { const [r1, r2] = wahl([[1, 2], [1, 3], [2, 3]]), bild = rasterBild([kreisStueck(r1, 'cm', { n: 'A' }), kreisStueck(r2, 'cm', { n: 'B' })]); if (!bild) return null; const a = A(r1 * 10), b = A(r2 * 10);
      return flaechePi(Z('Das Bild zeigt zwei Kreise auf dem Raster.', 'Berechne, um wie viel der Flächeninhalt von Kreis B größer ist als der von Kreis A.', HEFT), b - a, 'cm', [[b, 'sach-schritt-vergessen'], [b + a, 'sach-schritt-vergessen'], [(314 * 2 * (r2 - r1) * 10) / 100 * LF.cm, 'umfang-flaeche-verwechselt']], tA,
        { bild, nachweis: [rech(r1 * 10, 'cm'), NB('inhalt', fA(r1 * 10, 'cm'), 'A'), rech(r2 * 10, 'cm'), NB('inhalt', fA(r2 * 10, 'cm'), 'B'), `${T(b, 'cm²')} − ${T(a, 'cm²')} = ${T(b - a, 'cm²')}`] }); },
    () => { const [r1, f] = wahl([[1, 2], [1, 3]]), k = f * f, bild = rasterBild([kreisStueck(r1, 'cm', { n: 'A' }), kreisStueck(r1 * f, 'cm', { n: 'B' })]); if (!bild) return null; const a = A(r1 * 10), b = A(r1 * f * 10);
      return auswahl(Z('Das Bild zeigt zwei Kreise auf dem Raster.', `Der Radius von Kreis B ist ${f === 2 ? 'doppelt' : 'dreimal'} so groß wie der von Kreis A.`, 'Vergleiche die Flächeninhalte und kreuze an.'), VERGLEICH(k).map(([x, t]) => opt(`Der Flächeninhalt von Kreis B ist ${t} wie der von Kreis A.`, x === k, x === f ? 'umfang-flaeche-verwechselt' : undefined)),
        hE('Rechne beide Flächeninhalte mit A = π · r · r aus und vergleiche.'), { bild, nachweis: [NB('inhalt', T(a, 'cm²'), 'A'), NB('inhalt', T(b, 'cm²'), 'B'), `${T(b, 'cm²')} : ${T(a, 'cm²')} = ${k}`, FAKTOR(k)] }); },
    // ----- Block 2: Formel mit ganzen Zahlen -----
    () => { const e = wahl(['cm', 'dm', 'm']), r = zz(2, 10) * LF[e];
      return flaechePi(Z('Das Bild zeigt einen Kreis mit seinem Radius.', 'Berechne den Flächeninhalt.', HEFT), A(r), e, fehlerA(r, e), tA, { bild: skizze([kreisStueck(r / LF[e], e, { zeige: 'r' })], e), nachweis: [rech(r, e), NB('inhalt', fA(r, e))] }); },
    () => { const e = wahl(['cm', 'dm', 'm']), r = zz(2, 10) * LF[e];
      return flaechePi(Z('Das Bild zeigt einen Kreis mit seinem Durchmesser.', 'Berechne den Flächeninhalt.', HEFT), A(r), e, fehlerA(r, e), tA, { bild: skizze([kreisStueck(r / LF[e], e, { zeige: 'd' })], e), nachweis: [`${T(2 * r, e)} : 2 = ${T(r, e)}`, rech(r, e), NB('inhalt', fA(r, e))] }); },
    () => { const e = wahl(['cm', 'dm', 'm']), r = zz(2, 10) * LF[e];
      return flaechePi(Z(`Ein Kreis hat den Radius r = ${T(r, e)}.`, 'Berechne den Flächeninhalt.', HEFT), A(r), e, fehlerA(r, e), tA, { nachweis: [rech(r, e), NF('kreis', { r: T(r, e) }, 'inhalt', fA(r, e))] }); },
    () => { const e = 'cm', r = zz(2, 6) * 10, d = 2 * r, kn = kind(), stimmt = zz(1, 3) === 1, x = stimmt ? r : d;
      return auswahl(Z(stimmt ? `Ein Kreis hat den Radius r = ${T(r, e)}.` : `Ein Kreis hat den Durchmesser d = ${T(d, e)}.`, `${kn} rechnet mit π ≈ 3,14:`, `A = ${rech(x, e)}`, 'Prüfe die Rechnung.'),
        stimmt ? [opt('Die Rechnung stimmt.', true), opt(`Die Rechnung stimmt nicht. Richtig sind ${fA(2 * r, e)}.`, false, 'radius-durchmesser'), opt(`Die Rechnung stimmt nicht. Richtig sind ${T((314 * 2 * r) / 100 * 10, 'cm²')}.`, false, 'umfang-flaeche-verwechselt')]
          : [opt('Die Rechnung stimmt.', false, 'radius-durchmesser'), opt(`Die Rechnung stimmt nicht. Richtig sind ${fA(r, e)}.`, true), opt(`Die Rechnung stimmt nicht. Richtig sind ${T(A(r) * 2, 'cm²')}.`, false, 'radius-durchmesser')],
        tA, { nachweis: [...(stimmt ? [] : [`${T(d, e)} : 2 = ${T(r, e)}`]), rech(r, e), NF('kreis', stimmt ? { r: T(r, e) } : { d: T(d, e) }, 'inhalt', fA(r, e)), URTEIL(stimmt, stimmt ? null : fA(r, e))] }); },
    () => { const [ding, d] = wahl([['Eine Pizza', 300], ['Eine Pizza', 400], ['Ein runder Spiegel', 600], ['Ein runder Teller', 200], ['Ein Kanaldeckel', 600], ['Eine Torte', 260]]), r = d / 2;
      return flaechePi(Z(`${ding} hat den Durchmesser d = ${T(d, 'cm')}.`, 'Berechne den Flächeninhalt.', HEFT), A(r), 'cm', fehlerA(r, 'cm'), tA, { nachweis: [`${T(d, 'cm')} : 2 = ${T(r, 'cm')}`, rech(r, 'cm'), NF('kreis', { d: T(d, 'cm') }, 'inhalt', fA(r, 'cm'))] }); },
    () => { const r = zz(2, 5) * 10, t = (x) => T(x, 'cm');
      return auswahl(Z(`Gesucht sind Kreise mit dem Flächeninhalt ${fA(r, 'cm')}.`, 'Kreuze alle Kreise an, die passen. Rechne mit π ≈ 3,14.'), [opt(`r = ${t(r)}`, true), opt(`d = ${t(2 * r)}`, true), opt(`d = ${t(r)}`, false, 'radius-durchmesser'), opt(`r = ${t(2 * r)}`, false, 'radius-durchmesser'), opt(`r = ${t(r + 10)}`)], tA, { mehrfach: true, nachweis: [PAARE('kreis', fA(r, 'cm'))] }); },
    // ----- Block 3: Einheiten, Kreisteile, rückwärts -----
    () => { const r = zz(1, 5) * 100;
      return flaechePi(Z(`Ein Kreis hat den Radius r = ${T(r, 'cm')}.`, 'Berechne den Flächeninhalt in dm².', HEFT), A(r), 'dm', [[A(r) * 10, 'umrechnungszahl-flaeche'], [A(r) / 10, 'umrechnungszahl-flaeche'], ...fehlerA(r, 'dm')], hE('Wandle zuerst den Radius um: 10 cm = 1 dm. Rechne dann A = π · r · r.'), { verlangt: true, nachweis: [`${T(r, 'cm')} = ${T(r, 'dm')}`, rech(r, 'dm'), NF('kreis', { r: T(r, 'dm') }, 'inhalt', fA(r, 'dm'))] }); },
    () => { const e = wahl(['cm', 'm']), r = zz(2, 8) * LF[e], h = A(r) / 2;
      return flaechePi(Z('Das Bild zeigt einen Halbkreis.', 'Berechne den Flächeninhalt.', HEFT), h, e, [[A(r), 'halbkreis-ganz'], [A(2 * r) / 2, 'radius-durchmesser'], [A(2 * r), 'radius-durchmesser']], hE('Rechne zuerst den ganzen Kreis: A = π · r · r. Der Halbkreis ist die Hälfte davon.'),
        { bild: skizze([kreisStueck(r / LF[e], e, { zeige: 'd', von: 0, bis: 180, punkt: false })], e), nachweis: [`${T(2 * r, e)} : 2 = ${T(r, e)}`, rech(r, e), `${fA(r, e)} : 2 = ${T(h, Q(e))}`, NB('inhalt', T(h, Q(e)))] }); },
    () => { const e = wahl(['cm', 'm']), r = zz(1, 5) * 2 * LF[e], v = A(r) / 4, R = r / LF[e];
      const st = { teile: [{ m: [0, 0], r: R, von: 0, bis: 90 }], hoehen: [], masse: [{ p: [0, 0], q: [R, 0], text: T(r, e) }] };
      return flaechePi(Z('Das Bild zeigt einen Viertelkreis.', 'Berechne den Flächeninhalt.', HEFT), v, e, [[A(r), 'halbkreis-ganz'], [A(r) / 2, 'halbkreis-ganz'], [r * r / 4, 'pi-vergessen']], hE('Rechne zuerst den ganzen Kreis: A = π · r · r. Der Viertelkreis ist ein Viertel davon.'),
        { bild: skizze([st], e), nachweis: [rech(r, e), `${fA(r, e)} : 4 = ${T(v, Q(e))}`, NB('inhalt', T(v, Q(e)))] }); },
    () => { const e = wahl(['cm', 'm']), r = zz(2, 10) * LF[e], q = T(r * r, Q(e));
      return laenge(Z(`Ein Kreis hat den Flächeninhalt A = ${fA(r, e)}.`, 'Berechne den Radius.', HEFT), r, e, [[2 * r, 'radius-durchmesser'], [(r * r) / LF[e], 'sach-schritt-vergessen'], [(r * r) / LF[e] / 2, 'umfang-flaeche-verwechselt']], hE(`Teile zuerst durch 3,14. Suche dann die Zahl, die mit sich selbst multipliziert das Ergebnis gibt.`),
        { nachweis: [`${fA(r, e)} : 3,14 = ${q}`, NG('kreis', { r: T(r, e) }, 'r', fA(r, e))] }); },
    () => { const e = wahl(['dm', 'm']), r = zz(1, 5) * LF[e], u = (314 * 2 * r) / 100;
      return luecken(Z(`Ein Kreis hat den Radius r = ${T(r, e)}.`, 'Berechne den Umfang und den Flächeninhalt mit π ≈ 3,14. Rechne im Heft.', `Umfang: u = {{u}} ${e}`, `Flächeninhalt: A = {{A}} ${Q(e)}`), { u: lk(mz(u, e), [[mz(A(r), Q(e)), 'umfang-flaeche-verwechselt'], [mz(u / 2, e), 'radius-durchmesser']]), A: lk(mz(A(r), Q(e)), [[mz(u, e), 'umfang-flaeche-verwechselt'], [mz(A(2 * r), Q(e)), 'radius-durchmesser']]) },
        hE('Umfang: u = π · d. Flächeninhalt: A = π · r · r.'), { nachweis: [`2 · ${T(r, e)} = ${T(2 * r, e)}`, `3,14 · ${T(2 * r, e)} = ${T(u, e)}`, NF('kreis', { r: T(r, e) }, 'umfang', T(u, e)), rech(r, e), NF('kreis', { r: T(r, e) }, 'inhalt', fA(r, e))] }); },
    () => { const e = wahl(['cm', 'dm']), ri = zz(2, 3), ra = ri + zz(2, 3), I = A(ri * LF[e]), G = A(ra * LF[e]), m = [ra, ra];
      const st = { ...verbund([{ m, r: ra }, { m, r: ri, stil: 'loch' }]), masse: [{ p: m, q: [2 * ra, ra], text: T(ra * LF[e], e), linie: true, bei: (ri + ra) / (2 * ra) }, { p: m, q: [ra - ri, ra], text: T(ri * LF[e], e), linie: true, seite: -1 }] };
      return flaechePi(Z('Das Bild zeigt einen Kreisring: Aus einem großen Kreis ist ein kleiner Kreis ausgeschnitten.', `Der große Kreis hat den Radius ${T(ra * LF[e], e)}, der kleine Kreis den Radius ${T(ri * LF[e], e)}.`, 'Berechne den Flächeninhalt von dem Ring.', HEFT), G - I, e, [[G, 'loch-nicht-abgezogen'], [G + I, 'loch-nicht-abgezogen'], [A((ra - ri) * LF[e]), 'sach-schritt-vergessen']], hE('Rechne den großen Kreis und den kleinen Kreis aus. Ziehe dann den kleinen vom großen ab.'),
        { bild: skizze([st], e), nachweis: [rech(ra * LF[e], e), rech(ri * LF[e], e), `${T(G, Q(e))} − ${T(I, Q(e))} = ${T(G - I, Q(e))}`, NB('inhalt', T(G - I, Q(e)))] }); },
    // ----- Block 4: Begründen, Fehlersuche, Sachaufgaben -----
    () => { const [text, k] = wahl([['Der Radius von einem Kreis wird verdoppelt.', 4], ['Der Radius von einem Kreis wird verdreifacht.', 9], ['Der Radius von einem Kreis wird halbiert.', 0.25], ['Der Durchmesser von einem Kreis wird verdoppelt.', 4]]);
      return auswahl(Z(text, 'Gib an, wie sich der Flächeninhalt ändert.'), WORTE('Er', k).map(([x, t]) => opt(t, x === k, x * x === k || (k === 0.25 && x === 0.5) ? 'umfang-flaeche-verwechselt' : undefined)), hE('Setze Zahlen ein: zum Beispiel erst r = 1 cm, dann den veränderten Radius. Der Radius wird zweimal eingesetzt.'), { nachweis: [FAKTOR(k)] }); },
    () => { const [satz, umfang] = wahl([['In einem runden Beet wird überall Rasen gesät.', false], ['Eine runde Tischplatte wird lackiert.', false], ['Der Boden von einem runden Turmzimmer bekommt einen Teppich.', false], ['Eine Pizza wird ganz mit Käse bestreut.', false], ['Um ein rundes Beet soll ein Zaun.', true], ['Um eine Torte wird ein Band gelegt.', true]]);
      return auswahl(Z(satz, 'Kreuze die Formel an, die dazu passt.'), [opt('u = π · d', umfang, umfang ? undefined : 'umfang-flaeche-verwechselt'), opt('A = π · r · r', !umfang, umfang ? 'umfang-flaeche-verwechselt' : undefined), opt('A = π · d', false, 'umfang-flaeche-verwechselt')], hE('Geht es um den Rand, brauchst du den Umfang. Geht es um die ganze Fläche, brauchst du den Flächeninhalt.'), { nachweis: [FREI('Rand: Umfang. Ganze Fläche: Flächeninhalt.')] }); },
    () => { const r = zz(2, 6) * 1000;
      return flaechePi(Z(`Das Turmzimmer im runden Burgturm hat den Radius r = ${T(r, 'm')}.`, 'Der Boden wird ganz mit Holz ausgelegt.', 'Berechne den Flächeninhalt von dem Boden.', HEFT), A(r), 'm', fehlerA(r, 'm'), tA, { nachweis: [rech(r, 'm'), NF('kreis', { r: T(r, 'm') }, 'inhalt', fA(r, 'm'))] }); },
    () => { const [g, k] = wahl([[200, 100], [200, 150], [300, 200], [150, 100], [250, 200]]), G = A(g), K2x = 2 * A(k), mehr = G > K2x ? 0 : 1;
      return auswahl(Z(`Eine große Pizza hat den Radius ${T(g, 'cm')}. Eine kleine Pizza hat den Radius ${T(k, 'cm')}.`, 'Vergleiche: eine große Pizza oder zwei kleine Pizzen.', 'Kreuze an, wo es mehr Pizza gibt. Rechne im Heft mit π ≈ 3,14.'), [opt('bei der großen Pizza', mehr === 0, mehr === 0 ? undefined : 'umfang-flaeche-verwechselt'), opt('bei den zwei kleinen Pizzen', mehr === 1, mehr === 1 ? undefined : 'umfang-flaeche-verwechselt'), opt('Es ist gleich viel.')],
        hE('Berechne den Flächeninhalt von der großen Pizza. Berechne den Flächeninhalt von einer kleinen Pizza und verdopple ihn.'), { nachweis: [rech(g, 'cm'), NF('kreis', { r: T(g, 'cm') }, 'inhalt', fA(g, 'cm')), rech(k, 'cm'), NF('kreis', { r: T(k, 'cm') }, 'inhalt', fA(k, 'cm')), `2 · ${fA(k, 'cm')} = ${T(K2x, 'cm²')}`, FREI('Vergleich der beiden Flächeninhalte.')] }); },
    () => { const r = zz(2, 10) * 1000;
      return laenge(Z(`Ein runder Teich im Burggarten hat den Flächeninhalt ${fA(r, 'm')}.`, 'Berechne den Durchmesser.', HEFT), 2 * r, 'm', [[r, 'radius-durchmesser'], [4 * r, 'radius-durchmesser']], hE('Teile durch 3,14. Suche die Zahl, die mit sich selbst multipliziert das Ergebnis gibt: Das ist der Radius. Verdopple ihn.'),
        { nachweis: [`${fA(r, 'm')} : 3,14 = ${T(r * r, 'm²')}`, NG('kreis', { r: T(r, 'm') }, 'r', fA(r, 'm')), `2 · ${T(r, 'm')} = ${T(2 * r, 'm')}`] }); },
    () => { const r = zz(2, 5) * 1000, a = A(r), reicht = zz(0, 1) === 1, R = (reicht ? Math.ceil(a / 1e6) + zz(1, 4) : Math.floor(a / 1e6) - zz(2, 5)) * 1e6; if (R <= 0) return null;
      const andere = [...new Set([Math.abs(A(2 * r) - R), Math.abs(a - R) + 1e6, a])].filter((x) => x > 0 && x !== a - R);
      return auswahl(Z(`Ein rundes Beet hat den Radius r = ${T(r, 'm')}.`, `Das Beet wird ganz mit Erde bedeckt. Die Erde reicht für ${T(R, 'm²')}.`, 'Prüfe, ob die Erde reicht. Rechne im Heft mit π ≈ 3,14.'),
        reicht ? [opt('Ja, die Erde reicht.', true), opt(`Nein, es fehlt Erde für ${T(andere[0], 'm²')}.`, false, 'radius-durchmesser'), opt(`Nein, es fehlt Erde für ${T(andere[1], 'm²')}.`)]
          : [opt('Ja, die Erde reicht.', false, 'pi-vergessen'), opt(`Nein, es fehlt Erde für ${T(a - R, 'm²')}.`, true), opt(`Nein, es fehlt Erde für ${T(andere[0], 'm²')}.`, false, 'radius-durchmesser')],
        tA, { nachweis: [rech(r, 'm'), NF('kreis', { r: T(r, 'm') }, 'inhalt', fA(r, 'm')), URTEIL(reicht)] }); },
  ], 24);
}
