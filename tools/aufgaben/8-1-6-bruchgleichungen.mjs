// Aufgaben zu 8.1.6 „Bruchgleichungen“ (Lernziele Q1, Q2) und zum Abstecher „Verhältnisgleichungen“ (V1) nach ADR 0068.
// Q1: Die Variable steht in einem Nenner. Erst die ausgeschlossene Zahl nennen, dann mit dem Nenner multiplizieren.
// Q2: Mehrere Nenner. Mit dem Hauptnenner multiplizieren, die Lösung mit den ausgeschlossenen Zahlen vergleichen.
// V1: Verhältnisgleichungen wie x : 6 = 2 : 3.
// Eine Bruchgleichung liegt zweimal vor: `anzeige` mit gestapelten Brüchen ({12⁄x−2}) und `gleichung` mit Geteiltzeichen (12 : (x−2)).
// Der Nachweis „bruchfrei“ nennt die Gleichung nach dem Multiplizieren und den Term, mit dem multipliziert wurde.
// F rechnet mit natürlichen Zahlen und einer Tabelle, G mit ganzen Zahlen. D = ℚ \ {…} steht ab M, die Scheinlösung nur auf E.
// Typische Fehler: malnehmen statt teilen, nicht jedes Glied mit dem Hauptnenner malnehmen, die ausgeschlossene Zahl als Lösung nennen,
// bei Verhältnissen die Reihenfolge vertauschen oder addieren statt vervielfachen.

import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, lk, t, bf, GL, qt, zt, gl, jaNein, wahlteil, zuordnen } from './8-1-terme.mjs';
import { zahl as zahlRoh } from '../werkzeug.mjs';

const Q1 = '8.1.6-Q1', Q2 = '8.1.6-Q2', V1 = '8.1.X4-V1';
const MS = 'bruchgl-mal-statt-geteilt', DM = 'bruchgl-definitionsmenge', HN = 'bruchgl-hauptnenner', NA = 'bruchgl-nicht-alle-glieder';
const VT = 'verhaeltnis-vertauscht', VA = 'verhaeltnis-additiv', VV = 'vorzeichen-vergessen';
const frei = (grund) => ({ art: 'frei', grund });
const WERT = (term, luecke, fuer) => ({ art: 'wert', term, luecke, ...(fuer ? { fuer } : {}) });
const ANTWORT = (term = 'x') => ({ art: 'antwort', term });
const antwort = (richtig, falsche) => wahlteil('Wähle den passenden Antwortsatz.', richtig, falsche);
const ganz = (w) => Number.isInteger(w);
const dz = (x) => String(Math.round(x * 1000) / 1000).replace('-', '−').replace('.', ',');
const zahl = (text, loesung, fehler, hilfen, extra) => zahlRoh(text, loesung, fehler.filter((f) => String(f.wert) !== String(loesung)), hilfen, extra);
const fz = (wert, fehlvorstellung) => ({ wert, fehlvorstellung });
// Aus der Anzeige mit gestapelten Brüchen wird die Gleichung mit Geteiltzeichen: {12⁄x−2} wird zu 12 : (x−2).
const einfach = (s) => /^(\d+|[a-z])$/.test(s);
const P = (anz) => anz.replace(/\{([^{}⁄]+)⁄([^{}]+)\}/g, (_, z, n) => `${einfach(z) || /^\d*[a-z]$/.test(z) ? z : `(${z})`} : ${einfach(n) ? n : `(${n})`}`);
const BF = (gleichung, mal) => ({ art: 'bruchfrei', gleichung, mal: String(mal) });
const BL = (gleichung, bruchfrei, mal, luecke) => ({ art: 'bruchloesung', gleichung, bruchfrei, mal: String(mal), ...(luecke ? { luecke } : {}) });
// Bruchgleichung: Anzeige, Lösung, Weg, typische Fehler, Hilfen, bruchfreie Gleichung, Faktor.
const bq = (text, anz, loesung, weg, fehler, hilfen, bruchfrei, mal, extra = {}) => {
  const f = fehler.filter(([w]) => w != null && !/NaN|Infinity/.test(String(w)) && String(w) !== String(loesung));
  return gl(text, P(anz), loesung, weg, f, hilfen, { bruch: true, anzeige: anz, ...extra, nachweis: [BF(bruchfrei, mal), ...(extra.nachweis ?? [])] });
};
// Auswahl ohne doppelte Antworten; mit weniger als drei Antworten wird neu gewürfelt.
const aw = (text, optionen, hilfen, extra) => {
  const gesehen = new Set(), o = optionen.filter((x) => x && !gesehen.has(x.text) && gesehen.add(x.text));
  return o.length < 3 || o.filter((x) => x.richtig).length < 1 ? null : auswahl(text, o, hilfen, extra);
};
// Teile vor der Rechnung.
const nichtZahl = (wert, fehler = []) => ({ art: 'zahl', text: 'Eine Zahl darf x nicht sein. Gib sie an.', vor: 'Nicht erlaubt: x =', loesung: String(wert), typischeFehler: fehler.filter(([w]) => String(w) !== String(wert)).map(([w, fv]) => fz(String(w), fv)) });
const D = (...zahlen) => `D = ℚ \\ {${zahlen.join('; ')}}`;
const dWahl = (richtig, falsche) => ({ art: 'wahl', text: 'Wähle die Definitionsmenge.', optionen: [opt(richtig, true), ...falsche.map(([x, fv]) => opt(x, false, fv))] });
const hnWahl = (richtig, falsche) => ({ art: 'wahl', text: 'Wähle den Hauptnenner.', optionen: [opt(String(richtig), true), ...falsche.map(([x, fv]) => opt(String(x), false, fv))] });
const hnTerm = (richtig, falsche) => ({ art: 'term', text: 'Gib den Hauptnenner an.', vor: 'Hauptnenner:', loesung: richtig, variablen: ['x'], typischeFehler: falsche.map(([w, fv]) => fz(w, fv)) });
// Tabelle als Bild: oben x, darunter die Werte eines Terms. Für eine ausgeschlossene Zahl steht „geht nicht“.
const tab = (name, xs, f, oben = 'x') => ({ kopf: [oben, ...xs.map(zt)], zeilen: [[name, ...xs.map((x) => { const w = f(x); return Number.isFinite(w) ? dz(w) : 'geht nicht'; })]] });
const teiler = (a, s, n = 4) => { const alle = []; for (let d = 1; d <= a; d++) if (a % d === 0 && d !== s) alle.push(d); const w = alle.slice(0, n - 1); return [...w, s].sort((p, q) => p - q); };
const zt2 = (x) => zt(x);
const nen = (c) => t(1, 'x', c, '');

export function bruchgleichungen8() {
  // ================= Q1: ein Nenner mit x =================
  const hF = H('F', 'Der Bruchstrich bedeutet geteilt. Suche die Zahl, durch die du teilen musst.', ['{12⁄x} = 3: Rechne 12 : 3 = 4. Also ist x = 4. Denn 12 : 4 = 3.', '{20⁄x} = 5: Rechne 20 : 5 = 4. Also ist x = 4. Denn 20 : 4 = 5.'], 'Schau in die Tabelle: Suche in der unteren Zeile den Wert der rechten Seite. Darüber steht x.');
  const hF0 = H('F', 'Durch 0 kannst du nicht teilen. Steht x unter dem Bruchstrich, darf x nicht 0 sein.', ['{12⁄x}: Für x = 0 müsstest du 12 : 0 rechnen. Das geht nicht.', '{8⁄x}: Für x = 0 müsstest du 8 : 0 rechnen. Das geht nicht.'], 'Schau in die Tabelle: Bei welcher Zahl steht „geht nicht“?');
  const zF = () => { const s = zz(2, 6); let b = zz(2, 6); if (b === s) b += 1; const a = b * s, B = bf(a, 'x'); return { s, b, a, B, g: GL(B, b), frei: `${a} = ${b}x`, bild: tab(B, teiler(a, s), (x) => a / x) }; };
  S(Q1, 'F', [
    () => { const { s, b, a, B, bild } = zF();
      return luecken(Z(`Die Tabelle zeigt Werte von ${B}.`, `Für x = ${s} ist ${B} = {{a}}.`, 'Ergänze die Zahl.'), { a: lk(b, [[a * s, MS], [s, 'tabelle-falsche-zeile']]) }, hF, { daten: bild, nachweis: [WERT(B, 'a', { x: String(s) })] }); },
    () => { const { s, a, B, g } = zF();
      return aw(Z(g, 'Eine Zahl darf x nicht sein.', 'Wähle diese Zahl.'), [opt('0', true), opt('1', false), opt(String(s), false, DM), opt(String(a), false)], hF0, { daten: tab(B, [0, 1, ...teiler(a, s, 3).filter((x) => x > 1)].slice(0, 4), (x) => a / x), nachweis: [{ art: 'verboten', gleichung: g }] }); },
    () => { const { s, b, a, g, frei: fr, bild } = zF();
      return aw(Z(g, 'Wähle die Lösung.'), [opt(`x = ${s}`, true), opt(`x = ${b}`, false, 'gl-seitenwert-statt-x'), opt(`x = ${a - b}`, false, 'gl-gegenoperation'), opt(`x = ${a * b}`, false, MS)], hF, { daten: bild, nachweis: [BL(g, fr, 'x')] }); },
    () => { const { s, b, a, g, frei: fr, bild } = zF();
      return bq(Z(g, 'Löse die Gleichung.'), g, s, 'ergebnis', [[a * b, MS], [b, 'gl-seitenwert-statt-x'], [a - b, 'gl-gegenoperation']], hF, fr, 'x', { daten: bild }); },
    () => { const { s, b, a, g, frei: fr, bild } = zF();
      return luecken(Z(g, `Nimm beide Seiten mal x: ${a} = {{a}} · x`, 'Teile dann.', 'x = {{b}}', 'Ergänze die Lücken.'), { a: lk(b, [[a, 'gl-seitenwert-statt-x']]), b: lk(s, [[a * b, MS]]) }, H('F', 'Nimm beide Seiten mal x. Dann steht x nicht mehr unter dem Bruchstrich.', ['{12⁄x} = 3: Mal x ergibt 12 = 3 · x. Dann ist x = 4.', '{20⁄x} = 5: Mal x ergibt 20 = 5 · x. Dann ist x = 4.'], 'Die rechte Seite wird mit x malgenommen. Teile dann durch die Zahl vor x.'), { daten: bild, nachweis: [WERT(String(b), 'a'), BL(g, fr, 'x', 'b')] }); },
    () => { const { s, g, bild } = zF(), ok = zz(0, 1) === 1, w = ok ? s : s + 1;
      return jaNein(Z(g, `Prüfe die Zahl x = ${w}.`, 'Kreuze die passende Antwort an.'), g, w, ok, hF, { daten: bild }, { falschJa: 'Ja. Links und rechts stehen Zahlen.', fvJa: 'gl-seitenwert-statt-x' }); },
  ]);

  const hG = H('G', 'Der Nenner darf nicht 0 sein. Schreibe diese Zahl zuerst auf. Nimm dann beide Seiten mal den Nenner.', ['{12⁄x−2} = 4: x darf nicht 2 sein. Mal (x − 2) ergibt 12 = 4 · (x − 2). Dann ist x = 5.', '{10⁄x+1} = 5: x darf nicht −1 sein. Mal (x + 1) ergibt 10 = 5 · (x + 1). Dann ist x = 1.'], 'Setze den Nenner gleich 0: Diese Zahl ist nicht erlaubt. Löse dann die Gleichung ohne Bruch.');
  // {a⁄x + c} = b mit ganzzahliger Lösung s = a : b − c.
  const zG = (pos) => { const b = wahl(pos ? [2, 3, 4, 5] : [-5, -4, -3, -2, 2, 3, 4]), q = zz(1, 5), a = Math.abs(b) * q, c = wahl([-5, -4, -3, -2, -1, 1, 2, 3, 4]), s = a / b - c, B = bf(a, nen(c)), g = GL(B, zt(b));
    return { a, b, c, s, B, g, fr: `${a} = ${zt(b)} · (${nen(c)})`, mal: nen(c) }; };
  S(Q1, 'G', [
    () => { const { a, c, B, g } = zG(true), xs = [-c - 1, -c, -c + 1, -c + 2].filter((x) => x === -c || ganz(a / (x + c)));
      return aw(Z(g, 'Eine Zahl darf x nicht sein.', 'Kreuze die passende Aussage an.'), [opt(`x darf nicht ${zt(-c)} sein.`, true), opt('x darf nicht 0 sein.', false, DM), opt(`x darf nicht ${zt(c)} sein.`, false, VV), opt(`x darf nicht ${a} sein.`, false)], hG, { daten: tab(B, xs, (x) => a / (x + c)), nachweis: [{ art: 'verboten', gleichung: g }] }); },
    () => { const b = wahl([-6, -5, -4, -3, -2]), s = wahl([-6, -5, -4, -3, -2, 2, 3, 4, 5]), a = b * s, B = bf(zt(a), 'x'), g = GL(B, zt(b));
      if (a < 0) return null;
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(s), 'ergebnis', [[zt(-s), VV], [zt(a * b), MS]], hG, `${a} = ${zt(b)}x`, 'x', { vorab: [nichtZahl(0, [[a, DM]])], daten: tab(B, [-Math.abs(s), -1, 0, 1, Math.abs(s)], (x) => a / x) }); },
    () => { const { a, b, c, s, g, fr, mal } = zG(false);
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(s), 'ergebnis', [[zt(a / b), 'sach-schritt-vergessen'], [zt(a / b + c), VV], [zt(-s), VV]], hG, fr, mal, { vorab: [nichtZahl(zt(-c), [[zt(c), VV], [0, DM]])] }); },
    () => { const { a, b, c, s, g, fr, mal } = zG(true);
      if (c > 0) return null;
      return luecken(Z(g, `Nimm beide Seiten mal (${mal}): ${a} = ${b} · (${mal})`, `Schreibe ohne Klammer: ${a} = ${b}x − {{a}}`, 'x = {{b}}'), { a: lk(-b * c, [[-c, 'verteilung-halb']]), b: lk(s, [[a / b, 'sach-schritt-vergessen']].filter(([w]) => w !== s)) }, hG, { nachweis: [WERT(`${b} · ${-c}`, 'a'), BL(g, fr, mal, 'b')] }); },
    () => { const s = zz(3, 8), b = zz(3, 9), a = s * b, B = bf(a, 'x'), g = GL(B, b), k = kind();
      return bq(Z(`${k} verteilt ${a} Karten gleich auf x Stapel.`, `Auf jedem Stapel liegen ${b} Karten.`, `Es gilt: ${g}`, 'Löse die Gleichung.'), g, s, 'ergebnis', [[a * b, MS], [a - b, 'gl-gegenoperation']], hG, `${a} = ${b}x`, 'x', { daten: tab('Karten je Stapel', teiler(a, s), (x) => a / x, 'Stapel x'), antwort: antwort(`Es sind ${s} Stapel.`, [[`Es sind ${b} Stapel.`, 'gl-seitenwert-statt-x'], [`Es sind ${a} Stapel.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const s = zz(2, 5), b = zz(2, 6), a = s * b, g = GL(bf(a, 'x'), b), k = kind();
      return aw(Z(`${k} löst ${g} und erhält x = ${a * b}.`, 'Beurteile die Lösung.'), [opt(`Stimmt nicht. Richtig ist x = ${s}, denn ${a} : ${s} = ${b}.`, true), opt('Stimmt.', false, MS), opt(`Stimmt nicht. Richtig ist x = ${a - b}.`, false, 'gl-gegenoperation'), opt(`Stimmt nicht. Richtig ist x = ${b}.`, false, 'gl-seitenwert-statt-x')], H('G', 'Prüfe mit der Probe: Setze die Zahl für x ein und rechne die linke Seite aus.', ['{12⁄x} = 3 mit x = 4: 12 : 4 = 3. Das passt.', '{12⁄x} = 3 mit x = 36: 12 : 36 ist kleiner als 1. Das passt nicht.'], 'Setze die Zahl ein. Ist die linke Seite so groß wie die rechte?'), { nachweis: [frei(`${g} hat die Lösung ${s}`)] }); },
  ]);

  const hM = H('M', 'Bestimme zuerst die Definitionsmenge: Für welche Zahl wird der Nenner 0? Multipliziere dann beide Seiten mit dem Nenner.', null, 'Schreibe nach dem Multiplizieren eine Klammer um den Nenner. Löse die Klammer auf und löse dann wie gewohnt.');
  S(Q1, 'M', [
    () => { const b = wahl([2, 4, 5, -2, -4]), a = wahl([3, 5, 6, 7, 9, 10]), c = wahl([-4, -3, -2, -1, 1, 2, 3]), g = GL(bf(a, nen(c)), zt(b)), n = nen(c);
      return bq(Z(g, 'Löse die Gleichung.'), g, dz(a / b - c), 'kette', [[dz(a / b + c), VV], [dz(a / b), 'sach-schritt-vergessen'], [dz(a * b - c), MS]], hM, `${a} = ${zt(b)} · (${n})`, n, { vorab: [dWahl(D(zt(-c)), [[D(0), DM], [D(zt(c)), VV]])] }); },
    () => { const c = zz(1, 6), b = c + wahl([2, 4, 5, 8]), a = wahl([3, 6, 9, 10, 12]), g = GL(`${bf(a, 'x')} + ${c}`, b);
      return bq(Z(g, 'Löse die Gleichung.'), g, dz(a / (b - c)), 'kette', [[dz(a / b), NA], [dz(a / (b + c)), 'gl-gegenoperation'], [dz(a * (b - c)), MS]], hM, `${a} + ${c}x = ${b}x`, 'x', { vorab: [dWahl(D(0), [[D(c), DM], [D(a), DM]])] }); },
    () => { const n = wahl([2, 3, 4, 5]), a = wahl([1, 2, 3, 5, 7]), b = wahl([2, 3, 4, 6]), g = GL(bf(a, `${n}x`), b);
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(a, n * b), 'ergebnis', [[qt(a * n, b), MS], [qt(a, b), 'sach-schritt-vergessen'], [qt(n * b, a), VT]], hM, `${a} = ${n * b}x`, `${n}x`); },
    () => { const n = wahl([2, 3, 4]), s = zz(1, 6), c = n * s, a = zz(2, 9), b = zz(1, 5), g = GL(bf(a, `${n}x−${c}`), b);
      return aw(`Bestimme die Definitionsmenge der Gleichung ${g}.`, [opt(D(s), true), opt(D(c), false, DM), opt(D(zt(-s)), false, VV), opt(D(0), false, DM)], hM, { nachweis: [{ art: 'verboten', gleichung: g }] }); },
    () => { const a = zz(1, 4), c = a + zz(1, 4), b = wahl([2, 3, 5, 6, 7, 9]), g = GL(bf(`${a}x+${b}`, 'x'), c);
      return bq(Z(`Im Heft: Löse ${g}.`, 'Gib zuerst die Definitionsmenge an und mache am Ende die Probe.', 'Gib hier nur x ein.'), g, qt(b, c - a), 'ergebnis', [[qt(b, c + a), VV], [qt(-b, c - a), VV], [qt(c - a, b), VT]], hM, `${a}x + ${b} = ${c}x`, 'x'); },
    () => { const a = zz(2, 9), c = zz(1, 6), g = GL(bf(a, nen(-c)), 0), k = kind();
      return aw(`${k} behauptet: Die Gleichung ${g} hat die Lösung x = ${c}. Beurteile die Behauptung.`, [opt(`Stimmt nicht. Für x = ${c} ist der Nenner 0. Der Bruch wird nie 0, weil der Zähler ${a} ist. Es gibt keine Lösung.`, true), opt(`Stimmt. Für x = ${c} steht im Nenner 0.`, false, DM), opt(`Stimmt nicht. Die Lösung ist x = ${a + c}.`, false, 'gl-gegenoperation'), opt('Stimmt nicht. Die Lösung ist x = 0.', false, 'gl-keine-loesung-null')], hM, { nachweis: [frei(`${g} hat keine Lösung`)] }); },
  ]);

  const hE = H('E', 'Notiere die Definitionsmenge, bevor du rechnest. Multipliziere jedes Glied beider Seiten mit dem Nenner und vergleiche die Lösung am Ende mit der Definitionsmenge.');
  S(Q1, 'E', [
    () => { const a = wahl([2, 3, 4, 5, 6]), c = wahl([-3, -2, -1, 1, 2, 3]), d = zz(1, 4), b = d + wahl([-5, -4, -3, 3, 4, 5, 7]), n = nen(c), g = GL(`${bf(a, n)} + ${d}`, zt(b));
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(a - c * (b - d), b - d), 'kette', [[qt(a + c * (b - d), b - d), VV], [qt(a - c * b, b), NA], [qt(a, b - d), 'sach-schritt-vergessen']], hE, `${a} + ${d} · (${n}) = ${zt(b)} · (${n})`, n, { vorab: [dWahl(D(zt(-c)), [[D(0), DM], [D(zt(c)), VV]])] }); },
    () => { const [c, d] = wahl([[2, 1], [2, 3], [3, 1], [3, 2], [2, 5]]), a = zz(1, 5), b = zz(1, 7), e = wahl([2, 3, 4]), n = a - e * c, z = e * d - b, g = GL(bf(`${a}x+${b}`, `${c}x+${d}`), e);
      if (n === 0 || z === 0 || z * c === -d * n) return null;
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(z, n), 'kette', [[qt(-z, n), VV], [qt(e - b, a), NA], [qt(e * d + b, n), VV]], hE, `${a}x + ${b} = ${e} · (${c}x + ${d})`, `${c}x + ${d}`); },
    () => { const v = wahl([60, 80, 90, 120]), h = wahl([1.5, 2.5, 3.5, 4.5]), s = v * h, g = GL(bf(s, 'x'), dz(h));
      return bq(Z(`Für ${s} km braucht ein Zug bei gleichbleibender Geschwindigkeit ${dz(h)} Stunden. Seine Geschwindigkeit ist x Kilometer pro Stunde.`, `Es gilt: ${g}`, 'Bestimme x.'), g, v, 'ergebnis', [[dz(s * h), MS], [dz(s - h), 'gl-gegenoperation']], hE, `${s} = ${dz(h)}x`, 'x', { antwort: antwort(`Der Zug fährt ${v} Kilometer pro Stunde.`, [[`Der Zug fährt ${dz(h)} Kilometer pro Stunde.`, 'gl-seitenwert-statt-x'], [`Der Zug fährt ${s} Kilometer pro Stunde.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const c = zz(2, 7), schein = zz(0, 1) === 1, e = schein ? c : c + wahl([-3, -2, -1, 1, 2, 3]), n = nen(-c), g = GL(`${bf('x', n)} − 2`, bf(e, n)), s = 2 * c - e;
      return aw(`Löse die Gleichung ${g} und wähle die passende Aussage.`, [opt(`Keine Lösung: x = ${c} ist nur eine Scheinlösung.`, schein, schein ? undefined : DM), opt(`x = ${zt(s)}`, !schein, schein ? DM : undefined), opt(`x = ${zt(e - 2 * c)}`, false, VV), opt(`x = ${zt(e + 2)}`, false, NA)], H('E', 'Eine Scheinlösung löst die Gleichung ohne Brüche, gehört aber nicht zur Definitionsmenge. Dann hat die Bruchgleichung keine Lösung.'), { nachweis: [BL(g, `x − 2 · (${n}) = ${e}`, n)] }); },
    () => { const c = wahl([-4, -3, -2, 2, 3, 4]), d = wahl([2, 3, 4]), b = zz(1, 6), a = b + wahl([-7, -5, -3, -1, 1, 3, 5, 7]), n = nen(-c), g = GL(`${bf(a, n)} − ${d}`, bf(b, n));
      if (a <= 0) return null;
      return bq(Z(`Im Heft: Löse ${g}.`, 'Gib die Definitionsmenge an und mache die Probe.', 'Gib hier nur x ein.'), g, qt(a - b + c * d, d), 'ergebnis', [[qt(a - b - c * d, d), VV], [qt(a - b + d, 1), NA], [qt(a + b + c * d, d), VV]], hE, `${a} − ${d} · (${n}) = ${b}`, n); },
    () => { const c = zz(1, 5), s = c + zz(2, 6), b = wahl([2, 3, 4, 5]), a = b * (s - c), g = GL(bf('a', nen(-c)), b);
      return zahl(`Die Gleichung ${g} hat die Lösung x = ${s}. Bestimme die Zahl a.`, a, [fz(b * s, 'klammer-ignoriert'), fz(b * (s + c), VV), fz(s - c, 'sach-schritt-vergessen')], hE, { nachweis: [`${b} · (${s} − ${c}) = ${a}`] }); },
  ]);

  // ================= Q2: Hauptnenner =================
  const NENNER = [[2, 3, 6], [2, 4, 4], [2, 6, 6], [3, 6, 6], [4, 6, 12], [3, 4, 12]];
  const h2F = H('F', 'Der Hauptnenner ist die kleinste Zahl, in die alle Nenner passen. Nimm beide Seiten mal den Hauptnenner. Dann sind die Brüche weg.', ['{x⁄2} + {x⁄3} = 5: Der Hauptnenner ist 6. Mal 6 ergibt 3x + 2x = 30. Also ist x = 6.', '{x⁄2} + {x⁄4} = 6: Der Hauptnenner ist 4. Mal 4 ergibt 2x + x = 24. Also ist x = 8.'], 'Schau in die Tabelle: Suche in der unteren Zeile den Wert der rechten Seite. Darüber steht x.');
  const h2Fx = H('F', 'Haben beide Brüche den Nenner x, nimm beide Seiten mal x. Dann sind die Brüche weg.', ['{6⁄x} + {4⁄x} = 5: Mal x ergibt 6 + 4 = 5x. Also ist x = 2.', '{9⁄x} + {3⁄x} = 4: Mal x ergibt 9 + 3 = 4x. Also ist x = 3.'], 'Zähle erst die beiden Zähler zusammen. Teile dann durch die Zahl auf der rechten Seite.');
  const zX = () => { const s = zz(2, 6), c = zz(2, 5), sum = s * c, a = s * zz(1, c - 1), b = sum - a, l = `${bf(a, 'x')} + ${bf(b, 'x')}`; return { s, c, a, b, sum, l, g: GL(l, c), fr: `${a} + ${b} = ${c}x`, bild: tab(l, teiler(sum, s), (x) => sum / x) }; };
  const zN = (cs) => { const [m, n, hn] = wahl(NENNER.slice(0, 4)), p = hn / m, q = hn / n, k = zz(1, 3), s = k * hn, c = (p + q) * k, l = `${bf('x', m)} + ${bf('x', n)}`; return { m, n, hn, p, q, s, c, l, g: GL(l, c), fr: `${p}x + ${q}x = ${c * hn}`, bild: tab(l, [1, 2, 3, 4].map((i) => i * hn), (x) => x / m + x / n), cs }; };
  S(Q2, 'F', [
    () => { const { s, c, sum, a, g, fr, bild } = zX();
      return luecken(Z(g, 'Nimm beide Seiten mal x: {{a}} = ' + `${c} · x`, 'x = {{b}}', 'Ergänze die Lücken.'), { a: lk(sum, [[a, NA]]), b: lk(s, [[sum * c, MS]]) }, h2Fx, { daten: bild, nachweis: [WERT(String(sum), 'a'), BL(g, fr, 'x', 'b')] }); },
    () => { const { s, c, sum, g, fr, bild } = zX();
      return aw(Z(g, 'Wähle die Lösung.'), [opt(`x = ${s}`, true), opt(`x = ${sum}`, false, 'sach-schritt-vergessen'), opt(`x = ${sum * c}`, false, MS), opt(`x = ${c}`, false, 'gl-seitenwert-statt-x')], h2Fx, { daten: bild, nachweis: [BL(g, fr, 'x')] }); },
    () => { const { s, c, sum, a, g, fr, bild } = zX();
      return bq(Z(g, 'Löse die Gleichung.'), g, s, 'ergebnis', [[sum, 'sach-schritt-vergessen'], [sum * c, MS], [ganz(a / c) ? a / c : null, NA]], h2Fx, fr, 'x', { daten: bild }); },
    () => { const { hn, p, q, s, c, g, fr, bild } = zN();
      return luecken(Z(g, `Der Hauptnenner ist ${hn}.`, `Nimm beide Seiten mal ${hn}: {{a}}x + {{b}}x = ${c * hn}`, 'x = {{c}}', 'Ergänze die Lücken.'), { a: lk(p, [[1, NA]].filter(([w]) => w !== p)), b: lk(q, [[hn, HN]].filter(([w]) => w !== q)), c: lk(s, [[c * hn, 'sach-schritt-vergessen']]) }, h2F, { daten: bild, nachweis: [WERT(`${hn} : ${hn / p}`, 'a'), WERT(`${hn} : ${hn / q}`, 'b'), BL(g, fr, hn, 'c')] }); },
    () => { const { s, c, g, fr, hn, bild } = zN();
      return bq(Z(g, 'Löse die Gleichung.'), g, s, 'ergebnis', [[c * hn, 'sach-schritt-vergessen'], [c, 'gl-seitenwert-statt-x']], h2F, fr, hn, { daten: bild }); },
    () => { const { m, n, hn, g, bild } = zN();
      return aw(Z(g, 'Wähle den Hauptnenner.'), [opt(String(hn), true), opt(String(m + n), false, HN), opt(String(m * n === hn ? 2 * hn : m * n), false, HN), opt(String(Math.min(m, n)), false, HN)], h2F, { daten: bild, nachweis: [frei(`Der Hauptnenner von ${m} und ${n} ist ${hn}`)] }); },
  ]);

  const h2G = H('G', 'Suche den Hauptnenner. Nimm jedes Glied auf beiden Seiten mal den Hauptnenner, auch Zahlen ohne Bruch.', ['{x⁄2} + 1 = {x⁄3}: Mal 6 ergibt 3x + 6 = 2x. Also ist x = −6.', '{2⁄x} = {3⁄x+4}: Mal x · (x + 4) ergibt 2 · (x + 4) = 3x. Also ist x = 8.'], 'Schreibe den Hauptnenner neben die Gleichung. Kürze dann in jedem Bruch den Nenner weg.');
  const KREUZ = [[2, 3, 4], [2, 5, 3], [3, 4, 2], [3, 5, 4], [2, 3, 5], [4, 5, 2], [3, 2, 2], [5, 3, 4], [4, 3, 3], [5, 2, 3]];
  S(Q2, 'G', [
    () => { const s = wahl([-6, -5, -4, -3, -2, 2, 3, 4, 5]), c = wahl([-5, -4, -3, -2, 2, 3]), sum = s * c, b = Math.abs(s) * zz(1, 4), a = sum + b, l = `${bf(zt(a), 'x')} − ${bf(b, 'x')}`, g = GL(l, zt(c));
      if (a <= 0) return null;
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(s), 'ergebnis', [[zt(-s), VV], [qt(a + b, c), VV], [zt(sum), 'sach-schritt-vergessen']].filter(([w]) => !String(w).includes('⁄')), h2G, `${a} − ${b} = ${zt(c)}x`, 'x', { vorab: [nichtZahl(0, [[a, DM]])], daten: tab(l, [-Math.abs(s), 0, Math.abs(s)], (x) => sum / x) }); },
    () => { const [m, n, hn] = wahl(NENNER), p = hn / m, q = hn / n, k = wahl([-3, -2, -1, 1, 2, 3]), s = k * hn, c = (p - q) * k, l = `${bf('x', m)} − ${bf('x', n)}`, g = GL(l, zt(c));
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(s), 'ergebnis', [[zt(c * hn), 'sach-schritt-vergessen'], [zt(-s), VV], [qt(c * hn, p + q), VV]].filter(([w]) => !String(w).includes('⁄')), h2G, `${p}x − ${q}x = ${zt(c * hn)}`, hn, { vorab: [hnWahl(hn, [[m + n, HN], [m * n === hn ? 2 * hn : m * n, HN]])], daten: tab(l, [-2, -1, 1, 2].map((i) => i * hn), (x) => x / m - x / n) }); },
    () => { const [m, n, hn] = wahl([[2, 3, 6], [2, 4, 4], [3, 6, 6], [3, 2, 6], [4, 2, 4]]), p = hn / m, q = hn / n, a = zz(1, 5), d = wahl([-3, -2, -1, 1, 2, 3]), s = (hn * d - p * a) / (p - q), g = GL(bf(`x+${a}`, m), `${bf('x', n)} ${d < 0 ? '−' : '+'} ${Math.abs(d)}`);
      if (!ganz(s)) return null;
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(s), 'ergebnis', [[qt(d - p * a, p - q), NA], [qt(hn * d - a, p - q), 'verteilung-halb'], [zt(-s), VV]].filter(([w]) => !String(w).includes('⁄')), h2G, `${p} · (x + ${a}) = ${q}x ${d < 0 ? '−' : '+'} ${hn * Math.abs(d)}`, hn, { vorab: [hnWahl(hn, [[m + n, HN], [m * n === hn ? 2 * hn : m * n, HN]])] }); },
    () => { const [a, b, c] = wahl(KREUZ), s = (a * c) / (b - a), n = nen(c), g = GL(bf(a, 'x'), bf(b, n));
      if (!ganz(s) || b <= a) return null;
      return luecken(Z(g, `Nimm beide Seiten mal x · (${n}): ${a} · (${n}) = ${b}x`, `Schreibe ohne Klammer: ${a}x + {{a}} = ${b}x`, 'x = {{b}}'), { a: lk(a * c, [[c, 'verteilung-halb']]), b: lk(s, [[-s, VV]]) }, h2G, { nachweis: [WERT(`${a} · ${c}`, 'a'), BL(g, `${a} · (${n}) = ${b}x`, `x · (${n})`, 'b')] }); },
    () => { const [m, n, hn] = wahl([[2, 3, 6], [2, 4, 4], [3, 6, 6], [2, 6, 6]]), p = hn / m, q = hn / n, k = zz(1, 4), s = k * hn, c = (p + q) * k, l = `${bf('x', m)} + ${bf('x', n)}`, g = GL(l, c), W = { 2: 'Die Hälfte', 3: 'Ein Drittel', 4: 'Ein Viertel', 6: 'Ein Sechstel' }, w = { 2: 'die Hälfte', 3: 'ein Drittel', 4: 'ein Viertel', 6: 'ein Sechstel' };
      return bq(Z(`${W[m]} und ${w[n]} einer Zahl x sind zusammen ${c}.`, `Es gilt: ${g}`, 'Löse die Gleichung.'), g, s, 'ergebnis', [[c * hn, 'sach-schritt-vergessen'], [qt(c * hn, p * q), HN]].filter(([x]) => !String(x).includes('⁄')), h2G, `${p}x + ${q}x = ${c * hn}`, hn, { daten: { kopf: ['x', ...[1, 2, 3, 4].map((i) => String(i * hn))], zeilen: [[bf('x', m), ...[1, 2, 3, 4].map((i) => String((i * hn) / m))], [bf('x', n), ...[1, 2, 3, 4].map((i) => String((i * hn) / n))]] }, antwort: antwort(`Die Zahl ist ${s}.`, [[`Die Zahl ist ${c}.`, 'gl-seitenwert-statt-x'], [`Die Zahl ist ${c * hn}.`, 'sach-schritt-vergessen']]), nachweis: [ANTWORT()] }); },
    () => { const [m, n, hn] = wahl([[2, 3, 6], [3, 2, 6], [2, 4, 4], [3, 6, 6]]), p = hn / m, q = hn / n, d = zz(1, 5), k = kind(), von = GL(`${bf('x', m)} + ${d}`, bf('x', n)), nach = GL(`${p}x + ${d}`, `${q}x`), gut = GL(`${p}x + ${hn * d}`, `${q}x`);
      return aw(Z(`${k} nimmt beide Seiten mal ${hn}:`, von, `wird zu ${nach}.`, 'Beurteile die Umformung.'), [opt(`Stimmt nicht. Richtig ist ${gut}.`, true), opt('Stimmt.', false, NA), opt(`Stimmt nicht. Richtig ist ${GL(`${p}x + ${hn + d}`, `${q}x`)}.`, false, NA), opt(`Stimmt nicht. Richtig ist ${GL(`${p}x + ${d}`, `${q}x + ${hn}`)}.`, false, NA)], h2G, { nachweis: [{ art: 'glumformung', von, nach }] }); },
  ]);

  const h2M = H('M', 'Bestimme die Definitionsmenge und den Hauptnenner. Multipliziere jedes Glied mit dem Hauptnenner und kürze.', null, 'Der Hauptnenner enthält jeden Nenner als Faktor. Nach dem Kürzen bleibt bei jedem Bruch der Zähler mal der Rest des Hauptnenners.');
  S(Q2, 'M', [
    () => { const a = zz(1, 6), b = wahl([1, 3, 5, 7]), c = wahl([2, 3, 4, 5]), l = `${bf(a, 'x')} + ${bf(b, '2x')}`, g = GL(l, c);
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(2 * a + b, 2 * c), 'kette', [[qt(a + b, 2 * c), NA], [qt(2 * a + b, c), NA], [qt(a + b, c), HN]], h2M, `${2 * a} + ${b} = ${2 * c}x`, '2x', { vorab: [dWahl(D(0), [[D(2), DM], [D(0, 2), DM]]), hnTerm('2x', [['x', HN], ['3x', HN], ['2x²', HN]])] }); },
    () => { const [a, b, c] = wahl(KREUZ), n = nen(c), g = GL(bf(a, 'x'), bf(b, n));
      if (a === b) return null;
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(a * c, b - a), 'kette', [[qt(-a * c, b - a), VV], [qt(c, b - a), 'verteilung-halb'], [qt(a * c, a + b), VV]], h2M, `${a} · (${n}) = ${b}x`, `x · (${n})`, { vorab: [dWahl(D(zt(-c), 0), [[D(0), DM], [D(0, c), VV], [D(zt(-c)), DM]])] }); },
    () => { const a = zz(1, 6), b = zz(1, 5), c = wahl([-3, -2, -1, 1, 2, 3]), g = GL(`${bf(`x+${a}`, 2)} − ${bf(`x−${b}`, 3)}`, zt(c));
      return bq(Z(g, 'Löse die Gleichung.'), g, zt(6 * c - 3 * a - 2 * b), 'kette', [[zt(6 * c - 3 * a + 2 * b), 'minusklammer-halb'], [zt(c - 3 * a - 2 * b), NA], [zt(6 * c - a - b), 'verteilung-halb']], h2M, `3 · (x + ${a}) − 2 · (x − ${b}) = ${zt(6 * c)}`, '6'); },
    () => { const a = wahl([1, 3, 5]), b = wahl([1, 2, 4, 5]), c = wahl([1, 2, 3, 4]), l = `${bf(a, '2x')} + ${bf(b, '3x')}`, g = GL(l, c);
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(3 * a + 2 * b, 6 * c), 'ergebnis', [[qt(a + b, 6 * c), NA], [qt(a + b, 5 * c), HN], [qt(3 * a + 2 * b, c), NA]], h2M, `${3 * a} + ${2 * b} = ${6 * c}x`, '6x', { vorab: [hnTerm('6x', [['5x', HN], ['6x²', HN], ['x', HN]])] }); },
    () => { const [a, b] = wahl([[2, 3], [3, 5], [2, 5], [4, 3], [5, 2], [3, 4]]), c = zz(1, 4), e = zz(1, 4), n1 = nen(c), n2 = nen(-e), g = GL(bf(a, n1), bf(b, n2)), z = a * e + b * c, n = a - b;
      if (qt(z, n) === zt(-c) || qt(z, n) === String(e)) return null;
      return bq(Z(`Im Heft: Löse ${g}.`, 'Gib die Definitionsmenge und den Hauptnenner an.', 'Gib hier nur x ein.'), g, qt(z, n), 'ergebnis', [[qt(-z, n), VV], [qt(a * e - b * c, n), 'minus-mal-minus'], [qt(e + c, n), 'verteilung-halb']], h2M, `${a} · (${n2}) = ${b} · (${n1})`, `(${n1}) · (${n2})`); },
    () => { const [a, b, s] = wahl([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [6, 3, 2], [12, 4, 3], [20, 5, 4], [12, 6, 4]]), g = GL(`${bf(1, a)} + ${bf(1, b)}`, bf(1, 'x'));
      return bq(Z(`Eine Pumpe füllt ein Becken allein in ${a} Stunden, eine zweite Pumpe allein in ${b} Stunden. Zusammen brauchen beide x Stunden.`, `Es gilt: ${g}`, 'Bestimme x.'), g, s, 'ergebnis', [[a + b, 'bruchgl-hauptnenner'], [Math.abs(a - b), 'gl-gegenoperation']], H('M', 'In einer Stunde schafft jede Pumpe einen Bruchteil des Beckens. Zusammen schaffen sie die Summe der beiden Bruchteile.', null, `Multipliziere beide Seiten mit dem Hauptnenner. Er enthält ${a}, ${b} und x als Faktoren.`), `${b}x + ${a}x = ${a * b}`, `${a * b}x`, { antwort: antwort(`Zusammen brauchen die Pumpen ${s} Stunden.`, [[`Zusammen brauchen die Pumpen ${a + b} Stunden.`, 'bruchgl-hauptnenner'], [`Zusammen brauchen die Pumpen ${dz((a + b) / 2)} Stunden.`, 'sach-schritt-vergessen']]), nachweis: [ANTWORT()] }); },
  ]);

  const h2E = H('E', 'Zerlege die Nenner in Faktoren, auch mit den binomischen Formeln. Der Hauptnenner enthält jeden Faktor einmal. Vergleiche die Lösung am Ende mit der Definitionsmenge: Eine Scheinlösung zählt nicht.');
  S(Q2, 'E', [
    () => { const c = zz(2, 6), a = zz(1, 5), b = zz(1, 5), n = nen(-c), g = GL(`${bf(a, n)} + ${bf(b, 'x')}`, 0);
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(b * c, a + b), 'kette', [[qt(-b * c, a + b), VV], [qt(c, a + b), 'verteilung-halb'], [qt(b * c, a - b), VV]], h2E, `${a}x + ${b} · (${n}) = 0`, `x · (${n})`, { vorab: [dWahl(D(0, c), [[D(c), DM], [D(0), DM], [D(0, zt(-c)), VV]]), hnTerm(`x · (${n})`, [[n, HN], [`2x − ${c}`, HN]])] }); },
    () => { const a = wahl([1, 3, 5]), b = wahl([1, 2, 4]), c = wahl([2, 3, 4, 5]), g = GL(`${bf(a, '2x')} + ${bf(b, '3x')}`, bf(1, c));
      return bq(Z(g, 'Löse die Gleichung.'), g, qt(c * (3 * a + 2 * b), 6), 'kette', [[qt(c * (a + b), 6), NA], [qt(3 * a + 2 * b, 6 * c), VT], [qt(c * (a + b), 5), HN]], h2E, `${3 * a * c} + ${2 * b * c} = 6x`, `${6 * c}x`, { vorab: [hnTerm(`${6 * c}x`, [['5x', HN], [`${6 * c}x²`, HN]])] }); },
    () => { const c = zz(2, 5), schein = zz(0, 1) === 1, a = zz(1, 4), b = zz(1, 4), s = schein ? wahl([c, -c]) : wahl([-7, -6, -5, 5, 6, 7, 8].filter((x) => Math.abs(x) !== c)), d = (a + b) * s + a * c - b * c, n1 = nen(-c), n2 = nen(c), g = GL(`${bf(a, n1)} + ${bf(b, n2)}`, bf(zt(d), `x²−${c * c}`));
      if (d === 0) return null;
      return aw(`Löse die Gleichung ${g} und wähle die passende Aussage.`, [opt(`Keine Lösung: x = ${zt(s)} ist nur eine Scheinlösung.`, schein, schein ? undefined : DM), opt(`x = ${zt(s)}`, !schein, schein ? DM : undefined), opt(`x = ${qt(d, a + b)}`, false, 'verteilung-halb'), opt(`x = ${zt(-s)}`, false, VV)], h2E, { nachweis: [BL(g, `${a} · (${n2}) + ${b} · (${n1}) = ${zt(d)}`, `x² − ${c * c}`)] }); },
    () => { const [p, q] = wahl([[3, 4], [1, 2], [3, 8], [1, 4], [3, 10], [3, 2]]), g = GL(`${bf(1, 'x')} + ${bf(1, '2x')}`, `${p}⁄${q}`);
      return bq(Z('Im Heft: Addiert man zum Kehrwert einer Zahl x den Kehrwert der doppelten Zahl, so erhält man ' + `${p}⁄${q}.`, 'Stelle eine Gleichung auf und löse sie.', 'Gib hier nur x ein.'), g, qt(3 * q, 2 * p), 'ergebnis', [[qt(2 * q, p), NA], [qt(2 * p, 3 * q), VT], [qt(2 * q, 3 * p), HN]], h2E, `${2 * q} + ${q} = ${2 * p}x`, `${2 * q}x`); },
    () => { const c = zz(1, 4), a = zz(2, 6), b = zz(1, 5), d = wahl([3, 5, 7, 9, 11, 13, 15]), z = d - a * c + b * c, n = a + b, n1 = nen(-c), n2 = nen(c), g = GL(`${bf(a, n1)} + ${bf(b, n2)}`, bf(zt(d), `x²−${c * c}`));
      if (z === 0 || Math.abs(z) === c * n) return null;
      return bq(Z(`Im Heft: Löse ${g}.`, 'Zerlege zuerst den Nenner auf der rechten Seite in Faktoren.', 'Gib hier nur x ein.'), g, qt(z, n), 'ergebnis', [[qt(d, n), 'verteilung-halb'], [qt(d + a * c - b * c, n), VV], [qt(-z, n), VV]], h2E, `${a} · (${n2}) + ${b} · (${n1}) = ${zt(d)}`, `x² − ${c * c}`); },
    () => { const c = zz(1, 4), s = wahl([2, 3, 4, 6]) , b = s * zz(1, 3), a = (b * (s + c)) / s, g = GL(bf('a', nen(c)), bf(b, 'x'));
      return zahl(`Die Gleichung ${g} hat die Lösung x = ${s}. Bestimme die Zahl a.`, a, [fz(b, 'klammer-ignoriert'), fz((b * (s - c)) / s, VV), fz(b * (s + c), 'sach-schritt-vergessen')].filter((f) => ganz(f.wert)), h2E, { nachweis: [`${b} · (${s} + ${c}) : ${s} = ${a}`] }); },
  ]);
}

export function verhaeltnis8() {
  // ================= V1: Verhältnisgleichungen =================
  const PAARE = [['Saft', 'Wasser', 'Becher'], ['Essig', 'Öl', 'Löffel'], ['Zement', 'Sand', 'Eimer'], ['Kakao', 'Milch', 'Löffel']];
  const VERH = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
  const reihe = (A, B, a, b, n = 3, x) => ({ kopf: [A, ...Array.from({ length: n }, (_, i) => String(a * (i + 1)))], zeilen: [[B, ...Array.from({ length: n }, (_, i) => (x === i ? 'x' : String(b * (i + 1))))]] });
  const hF = H('F', 'Ein Verhältnis bleibt gleich, wenn du beide Zahlen mit derselben Zahl malnimmst.', ['2 : 3 ist dasselbe Verhältnis wie 4 : 6. Beide Zahlen wurden verdoppelt.', '1 : 4 ist dasselbe Verhältnis wie 3 : 12. Beide Zahlen wurden verdreifacht.'], 'Schau in die Tabelle: Womit wurde die obere Zahl malgenommen? Nimm die untere Zahl mit derselben Zahl mal.');
  S(V1, 'F', [
    () => { const [A, B, E] = wahl(PAARE), [a, b] = wahl(VERH), k = zz(2, 4);
      return luecken(Z(`${A} und ${B} werden im Verhältnis ${a} : ${b} gemischt.`, `Zu ${a * k} ${E}n ${A} gehören {{a}} ${E} ${B}.`, 'Ergänze die Zahl.'), { a: lk(b * k, [[b + (a * k - a), VA], [a * k, 'tabelle-falsche-zeile']]) }, hF, { daten: reihe(A, B, a, b, 4), nachweis: [WERT(`${b} · ${k}`, 'a')] }); },
    () => { const [a, b] = wahl(VERH), k = zz(2, 3);
      return aw(Z(`Das Verhältnis ist ${a} : ${b}.`, 'Wähle das gleiche Verhältnis.'), [opt(`${a * k} : ${b * k}`, true), opt(`${a + k} : ${b + k}`, false, VA), opt(`${b * k} : ${a * k}`, false, VT), opt(`${a * k} : ${b}`, false, 'sach-schritt-vergessen')], hF, { daten: reihe('erste Zahl', 'zweite Zahl', a, b, 3), nachweis: [frei(`${a} : ${b} = ${a * k} : ${b * k}`)] }); },
    () => { const [a, b] = wahl(VERH), k = zz(2, 5), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return gl(Z(g, 'Löse die Gleichung.'), g, a * k, 'ergebnis', [[b * k - (b - a), VA], [b * k, 'gl-seitenwert-statt-x']].filter(([w]) => w !== a * k && w > 0), hF, { daten: { kopf: ['erste Zahl', String(a), 'x'], zeilen: [['zweite Zahl', String(b), String(b * k)]] } }); },
    () => { const [a, b] = wahl(VERH), k = zz(2, 5), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return luecken(Z(g, `Aus ${b} wird ${b * k}: Das ist mal {{a}}.`, `Dann ist x = ${a} · {{a}} = {{b}}.`.replace('{{a}} =', `${k} =`), 'Ergänze die Lücken.'), { a: lk(k, [[b * k - b, VA]]), b: lk(a * k, [[a + b * k - b, VA]].filter(([w]) => w !== a * k)) }, hF, { daten: { kopf: ['erste Zahl', String(a), 'x'], zeilen: [['zweite Zahl', String(b), String(b * k)]] }, nachweis: [WERT(`${b * k} : ${b}`, 'a'), { art: 'loesung', gleichung: g, luecke: 'b' }] }); },
    () => { const [a, b] = wahl([[1, 2], [1, 3], [2, 3], [1, 4], [2, 5]]), k = zz(2, 5), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return gl(Z(`Für ${a} Kuchen braucht man ${b} Eier.`, `Für x Kuchen braucht man ${b * k} Eier.`, `Es gilt: ${g}`, 'Löse die Gleichung.'), g, a * k, 'ergebnis', [[b * k - (b - a), VA], [b * k * b, VT]].filter(([w]) => w !== a * k), hF, { daten: { kopf: ['Kuchen', String(a), 'x'], zeilen: [['Eier', String(b), String(b * k)]] } }); },
    () => { const [a, b] = wahl(VERH), k = zz(2, 5), g = GL(`${a} : ${b}`, `x : ${b * k}`);
      return aw(Z(g, 'Wähle die Lösung.'), [opt(`x = ${a * k}`, true), opt(`x = ${a + b * k - b}`, false, VA), opt(`x = ${b * k}`, false, 'gl-seitenwert-statt-x'), opt(`x = ${k}`, false, 'sach-schritt-vergessen')], hF, { daten: { kopf: ['erste Zahl', String(a), 'x'], zeilen: [['zweite Zahl', String(b), String(b * k)]] }, nachweis: [{ art: 'loesung', gleichung: g }] }); },
  ]);

  const hG = H('G', 'In einer Verhältnisgleichung stehen zwei gleiche Verhältnisse. Nimm beide Seiten mal die Zahl hinter dem Geteiltzeichen bei x.', ['x : 6 = 2 : 3: Mal 6 ergibt x = 2 : 3 · 6 = 4.', 'x : 10 = 3 : 5: Mal 10 ergibt x = 3 : 5 · 10 = 6.'], 'Vergleiche die beiden zweiten Zahlen: Womit wurde malgenommen? Nimm die erste Zahl mit derselben Zahl mal.');
  S(V1, 'G', [
    () => { const [a, b] = wahl(VERH), k = zz(3, 9), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return gl(Z(g, 'Löse die Verhältnisgleichung.'), g, a * k, 'ergebnis', [[b * k - (b - a), VA], [b * k, 'gl-seitenwert-statt-x']].filter(([w]) => w !== a * k), hG, { daten: { kopf: ['erste Zahl', 'x', String(a)], zeilen: [['zweite Zahl', String(b * k), String(b)]] } }); },
    () => { const [a, b] = wahl(VERH), k = zz(2, 8), g = GL(`${a * k} : x`, `${a} : ${b}`);
      return bq(Z(g, 'Löse die Verhältnisgleichung.'), g, b * k, 'ergebnis', [[a * k + (b - a), VA], [a * k, 'gl-seitenwert-statt-x'], [ganz((a * a * k) / b) ? (a * a * k) / b : null, VT]], hG, `${a * k * b} = ${a}x`, `${b}x`, { daten: { kopf: ['erste Zahl', String(a * k), String(a)], zeilen: [['zweite Zahl', 'x', String(b)]] } }); },
    () => { const [A, B, E] = wahl(PAARE), [a, b] = wahl(VERH), k = zz(3, 8), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return gl(Z(`${A} und ${B} werden im Verhältnis ${a} : ${b} gemischt.`, `Zu ${b * k} ${E}n ${B} gehören x ${E} ${A}.`, `Es gilt: ${g}`, 'Löse die Gleichung.'), g, a * k, 'ergebnis', [[b * k - (b - a), VA], [b * k * b, VT]].filter(([w]) => w !== a * k), hG, { antwort: antwort(`Es sind ${a * k} ${E} ${A}.`, [[`Es sind ${b * k} ${E} ${A}.`, 'gl-seitenwert-statt-x'], [`Es sind ${b * k - (b - a)} ${E} ${A}.`, VA]].filter(([x]) => x !== `Es sind ${a * k} ${E} ${A}.`)), nachweis: [ANTWORT()] }); },
    () => { const z = [[2, 3, 2], [1, 4, 3], [3, 5, 2], [2, 5, 3], [3, 4, 5], [1, 3, 4]], drei = [wahl(z.slice(0, 2)), wahl(z.slice(2, 4)), wahl(z.slice(4))];
      if (new Set(drei.map(([a, , k]) => a * k)).size < 3) return null;
      return zuordnen('Ordne jeder Verhältnisgleichung ihre Lösung zu.', drei.map(([a, b, k]) => [GL(`x : ${b * k}`, `${a} : ${b}`), `x = ${a * k}`]), hG, { nachweis: [{ art: 'glpaare' }] }); },
    () => { const [a, b] = wahl([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5]]), k = zz(2, 6), g = GL(`x : ${b * k}`, `${a} : ${b}`);
      return gl(Z(`Ein Foto ist ${a * 5} cm breit und ${b * 5} cm lang.`, `Es wird vergrößert und ist dann ${b * k * 5} cm lang und x cm breit.`, `Es gilt: x : ${b * k * 5} = ${a * 5} : ${b * 5}`, 'Löse die Gleichung.'), GL(`x : ${b * k * 5}`, `${a * 5} : ${b * 5}`), a * k * 5, 'ergebnis', [[b * k * 5 - (b * 5 - a * 5), VA], [b * k * 5, 'gl-seitenwert-statt-x']].filter(([w]) => w !== a * k * 5), hG, { daten: { kopf: ['', 'Foto', 'Vergrößerung'], zeilen: [['Breite in cm', String(a * 5), 'x'], ['Länge in cm', String(b * 5), String(b * k * 5)]] } }); },
    () => { const [a, b] = wahl([[3, 4], [2, 3], [3, 5], [4, 5]]), k = zz(2, 4), kd = kind(), g = GL(`x : ${b * k}`, `${a} : ${b}`), add = b * k - (b - a);
      if (add === a * k) return null;
      return aw(Z(`${kd} löst ${g} und erhält x = ${add}.`, 'Beurteile die Lösung.'), [opt(`Stimmt nicht. Richtig ist x = ${a * k}, denn beide Zahlen werden mit ${k} malgenommen.`, true), opt(`Stimmt. Beide Zahlen sind um ${b - a} verschieden.`, false, VA), opt(`Stimmt nicht. Richtig ist x = ${b * k}.`, false, 'gl-seitenwert-statt-x')], hG, { nachweis: [frei(`${g} hat die Lösung ${a * k}`)] }); },
  ]);

  const hM = H('M', 'In a : b = c : d gilt die Produktgleichheit: a · d = b · c. Damit wird aus der Verhältnisgleichung eine Gleichung ohne Geteiltzeichen.', null, 'Multipliziere über Kreuz: die äußeren Zahlen miteinander und die inneren Zahlen miteinander. Löse dann nach x.');
  S(V1, 'M', [
    () => { const b = wahl([4, 5, 8, 10]), c = wahl([3, 7, 9, 11]), d = wahl([2, 4, 5]), g = GL(`x : ${b}`, `${c} : ${d}`);
      return gl(Z(g, 'Löse die Verhältnisgleichung.'), g, dz((b * c) / d), 'kette', [[ganz((b * d * 100) / c) ? dz((b * d) / c) : null, VT], [dz(b + c - d), VA]], hM); },
    () => { const a = wahl([3, 6, 9, 12, 15]), c = wahl([2, 4, 5, 8]), d = wahl([3, 5, 7]), g = GL(`${a} : x`, `${c} : ${d}`);
      return bq(Z(g, 'Löse die Verhältnisgleichung.'), g, dz((a * d) / c), 'kette', [[qt(a * c, d).includes('⁄') ? null : qt(a * c, d), VT], [dz(a + d - c), VA]], hM, `${a * d} = ${c}x`, `${d}x`); },
    () => { const a = zz(1, 6), b = wahl([4, 6, 8, 10]), [c, d] = wahl([[3, 2], [5, 2], [3, 4], [1, 4], [5, 4]]), g = GL(`(x + ${a}) : ${b}`, `${c} : ${d}`);
      return gl(Z(g, 'Löse die Verhältnisgleichung.'), g, dz((b * c) / d - a), 'kette', [[dz((b * c) / d + a), VV], [dz((b * c) / d), 'sach-schritt-vergessen'], [dz(b + c - d - a), VA]], hM); },
    () => { const m = wahl([25000, 50000, 100000, 200000]), cm = wahl([2.5, 3.5, 4.5, 6.5, 7.5]), g = GL(`${dz(cm)} : x`, `1 : ${m}`), km = (cm * m) / 100000;
      return aw(Z(`Eine Karte hat den Maßstab 1 : ${m}. Zwei Orte sind auf der Karte ${dz(cm)} cm voneinander entfernt.`, 'Bestimme die Entfernung in Wirklichkeit.'), [opt(`${dz(km)} km`, true), opt(`${dz(km * 10)} km`, false, 'sach-schritt-vergessen'), opt(`${dz(km / 10)} km`, false, 'sach-schritt-vergessen'), opt(`${dz(km * 100)} km`, false, 'sach-schritt-vergessen')], hM, { nachweis: [frei(`${g}: ${dz(cm)} cm · ${m} = ${dz(km)} km`)] }); },
    () => { const a = wahl([6, 9, 12, 15, 18]), b = zz(1, 5), [c, d] = wahl([[3, 2], [3, 4], [3, 5], [3, 1]]), g = GL(`${a} : (x + ${b})`, `${c} : ${d}`);
      return bq(Z(`Im Heft: Löse ${g}.`, 'Schreibe die Produktgleichheit auf und mache die Probe.', 'Gib hier nur x ein.'), g, dz((a * d) / c - b), 'ergebnis', [[dz((a * d) / c + b), VV], [dz((a * d) / c), 'sach-schritt-vergessen']], hM, `${a * d} = ${c} · (x + ${b})`, `${d} · (x + ${b})`); },
    () => { const [a, b] = wahl([[2, 3], [3, 4], [2, 5], [3, 5]]), c = a * zz(2, 4), k = kind(), g = GL(`${a} : ${b}`, `${c} : x`);
      return aw(`${k} schreibt zu ${g} die Gleichung ${a} · ${c} = ${b} · x. Beurteile die Rechnung.`, [opt(`Stimmt nicht. Nach der Produktgleichheit gilt ${a} · x = ${b} · ${c}.`, true), opt('Stimmt. Es werden immer die ersten und die zweiten Zahlen multipliziert.', false, VT), opt(`Stimmt nicht. Richtig ist ${a} + x = ${b} + ${c}.`, false, VA)], hM, { nachweis: [frei(`${g} bedeutet ${a} · x = ${b} · ${c}`)] }); },
  ]);

  const hE = H('E', 'Schreibe die Verhältnisgleichung mit der Produktgleichheit um. Steht eine Summe im Verhältnis, gehört sie in eine Klammer.');
  S(V1, 'E', [
    () => { const a = zz(1, 5), b = zz(1, 5), [c, d] = wahl([[3, 2], [2, 3], [5, 3], [4, 3], [3, 5], [5, 2]]), g = GL(`(x + ${a}) : (x − ${b})`, `${c} : ${d}`), z = -(a * d + b * c), n = d - c;
      if (qt(z, n) === String(b)) return null;
      return bq(Z(g, 'Löse die Verhältnisgleichung.'), g, qt(z, n), 'kette', [[qt(-z, n), VV], [qt(b * c - a * d, n), 'minus-mal-minus'], [qt(-(a + b), n), 'verteilung-halb']], hE, `${d} · (x + ${a}) = ${c} · (x − ${b})`, `${d} · (x − ${b})`); },
    () => { const [p, q] = wahl([[1, 2], [3, 2], [3, 4], [5, 2], [2, 3]]), [c, d] = wahl([[3, 4], [2, 5], [4, 3], [5, 6]]), g = GL(`x : ${p}⁄${q}`, `${c} : ${d}`);
      return gl(Z(g, 'Löse die Verhältnisgleichung.'), g, qt(p * c, q * d), 'ergebnis', [[qt(q * c, p * d), VT], [qt(p * d, q * c), VT]].filter(([w]) => w !== qt(p * c, q * d)), hE); },
    () => { const [a, b] = wahl([[2, 3], [3, 5], [1, 4], [3, 7], [2, 7], [1, 3]]), k = wahl([6, 8, 12, 15, 20]), sum = (a + b) * k, g = GL(`x : (${sum} − x)`, `${a} : ${b}`), k1 = kind();
      return bq(Z(`${sum} € werden im Verhältnis ${a} : ${b} aufgeteilt. ${k1} bekommt den kleineren Anteil x.`, `Es gilt: ${g}`, 'Bestimme x.'), g, a * k, 'ergebnis', [[b * k, VT], [qt(sum * a, b).includes('⁄') ? null : qt(sum * a, b), 'sach-schritt-vergessen']], hE, `${b}x = ${a} · (${sum} − x)`, `${b} · (${sum} − x)`, { antwort: antwort(`${k1} bekommt ${a * k} €.`, [[`${k1} bekommt ${b * k} €.`, VT], [`${k1} bekommt ${sum} €.`, 'gl-seitenwert-statt-x']]), nachweis: [ANTWORT()] }); },
    () => { const [a, b] = wahl([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), c = a * zz(2, 4);
      return auswahl(`Kreuze alle Gleichungen an, die dieselbe Lösung haben wie ${a} : ${b} = ${c} : x.`, [opt(`${a} · x = ${b} · ${c}`, true), opt(`x : ${c} = ${b} : ${a}`, true), opt(`${a} : ${c} = ${b} : x`, true), opt(`${a} : x = ${c} : ${b}`, false, VT), opt(`${a} · ${c} = ${b} · x`, false, VT)], hE, { mehrfach: true, nachweis: [frei(`${a} : ${b} = ${c} : x hat die Lösung ${(b * c) / a}`)] }); },
    () => { const [a, b] = wahl([[2, 3], [3, 4], [3, 5], [5, 7]]), d = wahl([4, 6, 8, 10, 12]), g = GL(`x : (x + ${d})`, `${a} : ${b}`);
      return bq(Z(`Im Heft: Zwei Zahlen stehen im Verhältnis ${a} : ${b}. Die größere Zahl ist um ${d} größer als die kleinere Zahl x.`, 'Stelle eine Verhältnisgleichung auf und löse sie.', 'Gib hier nur x ein.'), g, qt(a * d, b - a), 'ergebnis', [[qt(b * d, b - a), VT], [qt(a * d, b), 'verteilung-halb']], hE, `${b}x = ${a} · (x + ${d})`, `${b} · (x + ${d})`); },
    () => { const [a, b] = wahl([[3, 2], [2, 3], [3, 5], [4, 3], [5, 4]]), k = kind();
      return aw(`In einer Klasse stehen Mädchen und Jungen im Verhältnis ${a} : ${b}. ${k} sagt: „Dann sind ${a}⁄${b} der Klasse Mädchen.“ Beurteile die Aussage.`, [opt(`Stimmt nicht. Die Klasse hat ${a} + ${b} = ${a + b} Teile, also sind ${a}⁄${a + b} der Klasse Mädchen.`, true), opt(`Stimmt. Das Verhältnis ${a} : ${b} ist der Bruch ${a}⁄${b}.`, false, 'begriffe-verwechselt'), opt(`Stimmt nicht. Es sind ${b}⁄${a + b} der Klasse Mädchen.`, false, VT)], hE, { nachweis: [frei(`Anteil der Mädchen ${a}⁄${a + b}`)] }); },
  ]);
}
