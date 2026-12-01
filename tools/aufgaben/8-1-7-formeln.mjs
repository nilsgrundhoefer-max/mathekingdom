// Aufgaben zu 8.1.7 „Formeln“ (Lernziele W1, W2) nach ADR 0068.
// W1: Werte in eine Formel einsetzen und die fehlende Größe berechnen. W2: Formeln umstellen.
// Fragerunde mit Nils (2026-12-01): nur bekannte Formeln (Rechteck, Quadrat, Quader, Prozentwert, Weg und Zeit, einfache Preisformeln,
// das Dreieck nur auf E). Umgestellt wird ab M und mit dem Geteiltzeichen. F und G rechnen die Umkehraufgabe mit Zahlen
// oder wählen die passende Formel aus.
// Typische Fehler: Umfang und Flächeninhalt verwechseln, addieren statt multiplizieren, beim Umstellen die falsche Gegenoperation
// wählen oder einen Schritt auslassen (nicht durch 2 teilen).

import { S, H, Z, zz, wahl, kind, opt, auswahl, luecken, lk, gl, RECHTECK, QUADRAT } from './8-1-terme.mjs';
import { zahl as zahlRoh } from '../werkzeug.mjs';

const W1 = '8.1.7-W1', W2 = '8.1.7-W2';
const UF = 'umfang-flaeche-verwechselt', AD = '1x1-addiert', FG = 'formel-gegenoperation', HV = 'halbieren-vergessen', SV = 'sach-schritt-vergessen', AV = 'angaben-vertauscht';
const frei = (grund) => ({ art: 'frei', grund });
const WERT = (term, luecke) => ({ art: 'wert', term, luecke });
const dz = (x) => String(Math.round(x * 1000) / 1000).replace('-', '−').replace('.', ',');
const ganz = (w) => Number.isInteger(w);
const zahl = (text, loesung, fehler, hilfen, extra) => { const gesehen = new Set([String(loesung)]); const tx = (w) => (ganz(w) && w >= 0 ? w : dz(w)); return zahlRoh(text, tx(loesung), fehler.filter(([w]) => w != null && Number.isFinite(w) && !gesehen.has(String(w)) && gesehen.add(String(w))).map(([wert, fehlvorstellung]) => ({ wert: tx(wert), fehlvorstellung })), hilfen, extra); };
const aw = (text, optionen, hilfen, extra) => { const gesehen = new Set(), o = optionen.filter((x) => x && !gesehen.has(x.text) && gesehen.add(x.text)); return o.length < 3 ? null : auswahl(text, o, hilfen, extra); };
const groessen = (...paare) => ({ kopf: ['Größe', ...paare.map(([n]) => n)], zeilen: [['Wert', ...paare.map(([, w]) => w)]] });
const reihe = (oben, unten, xs, f) => ({ kopf: [oben, ...xs.map(String)], zeilen: [[unten, ...xs.map((x) => dz(f(x)))]] });
// Formel umstellen: Das Kind tippt den Term für die gesuchte Größe.
const variablenIn = (text) => [...new Set(String(text).replace(/[^a-zA-Z]/g, '').split(''))].sort();
const formel = (text, f, nach, loesung, fehler, hilfen) => ({ format: 'term', text, loesung, variablen: variablenIn(f).filter((v) => v !== nach), typischeFehler: fehler.map(([wert, fehlvorstellung]) => ({ wert, fehlvorstellung })), hilfen, form: 'formel', vor: `${nach} =`, nachweis: [{ art: 'formel', gleichung: f, nach }] });

export function formeln8() {
  // ================= W1: Werte einsetzen =================
  const hF = H('F', 'Eine Formel ist eine Rechenvorschrift mit Buchstaben. Setze für jeden Buchstaben die Zahl aus dem Bild ein.', ['A = a · b mit a = 5 und b = 3: A = 5 · 3 = 15.', 'u = 2 · a + 2 · b mit a = 5 und b = 3: u = 2 · 5 + 2 · 3 = 16.'], 'Schau ins Bild: Welche Zahl steht an welcher Seite? Schreibe die Zahlen an die Stelle der Buchstaben.');
  const hFt = H('F', 'Setze die Zahl für x in die Formel ein. Rechne erst mal, dann plus.', ['K = 2 · x + 3 mit x = 4: K = 2 · 4 + 3 = 11.', 'K = 3 · x + 5 mit x = 2: K = 3 · 2 + 5 = 11.'], 'Schau in die Tabelle: Wie viel kommt für jede weitere Stunde dazu?');
  const seiten = () => { const b = zz(2, 6), a = b + zz(1, 5); return { a, b }; };
  S(W1, 'F', [
    () => { const { a, b } = seiten();
      return luecken(Z('Flächeninhalt vom Rechteck: A = a · b', `A = ${a} · {{a}}`, 'A = {{b}} cm²', 'Ergänze die Lücken.'), { a: lk(b, [[a, 'angaben-vertauscht']]), b: lk(a * b, [[2 * a + 2 * b, UF], [a + b, AD]]) }, hF, { bild: RECHTECK(`a = ${a} cm`, `b = ${b} cm`), nachweis: [WERT(String(b), 'a'), WERT(`${a} · ${b}`, 'b')] }); },
    () => { const { a, b } = seiten();
      return luecken(Z('Umfang vom Rechteck: u = 2 · a + 2 · b', `u = 2 · ${a} + 2 · {{a}}`, 'u = {{b}} cm', 'Ergänze die Lücken.'), { a: lk(b, [[a, 'angaben-vertauscht']]), b: lk(2 * a + 2 * b, [[a * b, UF], [a + b, SV]]) }, hF, { bild: RECHTECK(`a = ${a} cm`, `b = ${b} cm`), nachweis: [WERT(String(b), 'a'), WERT(`2 · ${a} + 2 · ${b}`, 'b')] }); },
    () => { const a = zz(3, 12);
      return zahl(Z('Umfang vom Quadrat: u = 4 · a', 'Berechne den Umfang.'), 4 * a, [[a * a, UF], [2 * a, SV]], H('F', 'Ein Quadrat hat vier gleich lange Seiten. Setze die Seitenlänge für a ein.', ['u = 4 · a mit a = 5: u = 4 · 5 = 20.', 'u = 4 · a mit a = 7: u = 4 · 7 = 28.'], 'Schau ins Bild: Wie lang ist eine Seite? Nimm diese Zahl mal 4.'), { einheit: 'cm', bild: QUADRAT(`a = ${a} cm`), nachweis: [`4 · ${a} = ${4 * a}`] }); },
    () => { const { a, b } = seiten();
      return aw(Z('Flächeninhalt vom Rechteck: A = a · b', 'Wähle die passende Rechnung.'), [opt(`A = ${a} · ${b}`, true), opt(`A = 2 · ${a} + 2 · ${b}`, false, UF), opt(`A = ${a} + ${b}`, false, AD)], hF, { bild: RECHTECK(`a = ${a} cm`, `b = ${b} cm`), nachweis: [frei(`A = ${a} · ${b}`)] }); },
    () => { const p = zz(2, 5), g = zz(2, 9), x = zz(5, 9);
      return zahl(Z(`Ein Boot leihen kostet ${g} € und ${p} € für jede Stunde.`, `Für x Stunden gilt: K = ${p} · x + ${g}`, `Berechne K für x = ${x}.`), p * x + g, [[p * (x + g), 'punkt-vor-strich'], [p * x, SV], [p + x + g, AD]], hFt, { einheit: '€', daten: reihe('Stunden x', 'Kosten K in €', [1, 2, 3, 4], (i) => p * i + g), nachweis: [`${p} · ${x} + ${g} = ${p * x + g}`] }); },
    () => { const { a, b } = seiten(), A = a * b;
      return luecken(Z(`Das Rechteck hat den Flächeninhalt ${A} cm².`, 'A = a · b', `${A} = ${a} · b`, 'b = {{a}} cm', 'Ergänze die Zahl.'), { a: lk(b, [[A * a, FG], [A - a, FG]]) }, H('F', 'Du kennst den Flächeninhalt und eine Seite. Die andere Seite findest du mit der Umkehraufgabe: teilen.', ['15 = 5 · b: Rechne 15 : 5 = 3. Also ist b = 3.', '24 = 6 · b: Rechne 24 : 6 = 4. Also ist b = 4.'], 'Teile den Flächeninhalt durch die Seite a.'), { bild: RECHTECK(`a = ${a} cm`, 'b'), nachweis: [WERT(`${A} : ${a}`, 'a')] }); },
  ]);

  const hG = H('G', 'Schreibe die Formel auf. Setze die gegebenen Werte ein. Rechne aus oder löse nach der gesuchten Größe.', ['u = 2a + 2b mit u = 26 und a = 8: 26 = 16 + 2b. Dann ist 2b = 10 und b = 5.', 'V = a · b · c mit a = 2, b = 3 und c = 4: V = 2 · 3 · 4 = 24.'], 'Unterstreiche, was gegeben ist. Schreibe die Zahlen an die Stelle der Buchstaben.');
  S(W1, 'G', [
    () => { const a = zz(2, 6), b = zz(2, 6), c = zz(2, 10);
      return zahl(Z(`Ein Quader hat diese Kanten: a = ${a} cm, b = ${b} cm, c = ${c} cm.`, 'Volumen vom Quader: V = a · b · c', 'Berechne das Volumen.'), a * b * c, [[a + b + c, AD], [a * b, SV]], hG, { einheit: 'cm³', nachweis: [`${a} · ${b} · ${c} = ${a * b * c}`] }); },
    () => { const { a, b } = seiten(), u = 2 * a + 2 * b;
      return zahl(Z(`Das Rechteck hat den Umfang u = ${u} cm.`, 'Umfang vom Rechteck: u = 2a + 2b', 'Berechne die Seite b.'), b, [[u - 2 * a, SV], [u - a, SV], [ganz(u / a) ? u / a : null, UF]], hG, { einheit: 'cm', bild: RECHTECK(`a = ${a} cm`, 'b'), nachweis: [`(${u} − 2 · ${a}) : 2 = ${b}`] }); },
    () => { const s = zz(2, 8), f = zz(2, 4), x = zz(3, 6), T = s - f * x;
      if (T >= 0) return null;
      return zahl(Z(`Am Abend sind es ${s} °C.`, `Jede Stunde wird es ${f} °C kälter.`, `Nach x Stunden gilt: T = ${s} − ${f}x`, `Berechne T für x = ${x}.`), T, [[-T, 'vorzeichen-vergessen'], [(s - f) * x, 'punkt-vor-strich'], [s + f * x, 'sub-addiert']], H('G', 'Setze die Zahl für x ein. Rechne erst mal, dann minus. Das Ergebnis kann unter null liegen.', ['T = 4 − 2x mit x = 3: T = 4 − 6 = −2.', 'T = 5 − 3x mit x = 2: T = 5 − 6 = −1.'], 'Rechne erst, um wie viel Grad es insgesamt kälter wird. Ziehe das von der Anfangstemperatur ab.'), { einheit: '°C', daten: reihe('Stunden x', 'Temperatur T in °C', [0, 1, 2], (i) => s - f * i), nachweis: [`${s} − ${f} · ${x} = ${dz(T)}`] }); },
    () => { const G = wahl([200, 300, 400, 500, 600, 800]), p = wahl([5, 10, 20, 25, 30, 40]), W = (G * p) / 100;
      return zahl(Z(`Der Grundwert ist G = ${G} €.`, `Der Prozentsatz ist p = ${p}.`, 'Prozentwert: W = G · p : 100', 'Berechne den Prozentwert W.'), W, [[G * p, SV], [G / p, FG], [G + p, AD]].filter(([w]) => ganz(w)), hG, { einheit: '€', nachweis: [`${G} · ${p} : 100 = ${W}`] }); },
    () => { const v = wahl([40, 50, 60, 80]), t = zz(2, 6), s = v * t;
      return zahl(Z(`Ein Bus fährt ${s} km weit.`, `In jeder Stunde schafft er ${v} km.`, 'Es gilt: s = v · t', 'Berechne die Zeit t in Stunden.'), t, [[s * v, FG], [s - v, FG], [v, AV]], hG, { einheit: 'h', daten: groessen(['Strecke s', `${s} km`], ['Tempo v', `${v} km in einer Stunde`], ['Zeit t', 'gesucht']), nachweis: [`${s} : ${v} = ${t}`] }); },
    () => { const { a, b } = seiten(), k = kind(), falsch = 2 * a + b, u = 2 * a + 2 * b;
      return aw(Z(`${k} rechnet für den Umfang: u = 2 · ${a} + ${b} = ${falsch}.`, 'Die Formel ist u = 2a + 2b.', 'Beurteile die Rechnung.'), [opt(`Stimmt nicht. Auch b zählt doppelt: u = ${u} cm.`, true), opt('Stimmt.', false, SV), opt(`Stimmt nicht. Richtig ist u = ${a * b} cm.`, false, UF), opt(`Stimmt nicht. Richtig ist u = ${a + b} cm.`, false, SV)], hG, { bild: RECHTECK(`a = ${a} cm`, `b = ${b} cm`), nachweis: [frei(`u = 2 · ${a} + 2 · ${b} = ${u}`)] }); },
  ]);

  const hM = H('M', 'Schreibe die Formel auf, setze die gegebenen Werte mit ihren Einheiten ein und löse die Gleichung nach der gesuchten Größe.', null, 'Notiere „gegeben“ und „gesucht“. Nach dem Einsetzen steht nur noch ein Buchstabe in der Gleichung: Löse nach ihm auf.');
  S(W1, 'M', [
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 8), O = 2 * (a * b + a * c + b * c);
      return zahl(`Ein Quader hat die Kanten a = ${a} cm, b = ${b} cm und c = ${c} cm. Berechne den Oberflächeninhalt mit O = 2 · (a · b + a · c + b · c).`, O, [[O / 2, SV], [2 * (a * b + a * c) + b * c, 'verteilung-halb']], hM, { einheit: 'cm²', nachweis: [`2 · (${a} · ${b} + ${a} · ${c} + ${b} · ${c}) = ${O}`] }); },
    () => { const a = wahl([4, 5, 8]), b = wahl([2, 4, 5]), c = wahl([2.5, 3.5, 4.5, 6.5, 7.5]), V = a * b * c;
      return zahl(`Ein Quader hat das Volumen V = ${dz(V)} cm³ und die Kanten a = ${a} cm und b = ${b} cm. Berechne die Kante c mit V = a · b · c.`, c, [[V / a, SV], [V - a * b, FG], [V / (a + b), AD]], hM, { einheit: 'cm', nachweis: [`${dz(V)} : (${a} · ${b}) = ${dz(c)}`] }); },
    () => { const G = wahl([40, 50, 80, 120, 160, 250]), p = wahl([2.5, 7.5, 12.5, 15, 35, 45]), W = (G * p) / 100;
      return zahl(`Der Grundwert ist G = ${G} €, der Prozentwert W = ${dz(W)} €. Berechne den Prozentsatz p mit W = G · p : 100.`, p, [[p / 100, SV], [(G * W) / 100, FG], [(G / W) % 0.5 === 0 ? G / W : null, AV]], hM, { einheit: '%', nachweis: [`${dz(W)} · 100 : ${G} = ${dz(p)}`] }); },
    () => { const v = wahl([60, 72, 80, 90, 120]), t = wahl([1.5, 2.5, 0.5, 3.5, 1.25, 0.75]), s = v * t;
      return zahl(`Ein Zug fährt ${dz(t)} Stunden lang mit ${v} Kilometern pro Stunde. Berechne die Strecke s mit s = v · t.`, s, [[v / t, FG], [v + t, AD]].filter(([w]) => ganz(w * 100)), hM, { einheit: 'km', nachweis: [`${v} · ${dz(t)} = ${dz(s)}`] }); },
    () => { const a = wahl([4.5, 6.5, 7.5, 8.5, 12.5]), b = wahl([2.5, 3, 3.5, 4, 5.5]), u = 2 * a + 2 * b;
      return zahl(`Ein Rechteck hat den Umfang u = ${dz(u)} cm und die Seite a = ${dz(a)} cm. Berechne die Seite b mit u = 2a + 2b.`, b, [[u - 2 * a, SV], [u / 2 - 2 * a, 'punkt-vor-strich'], [u - a, SV]].filter(([w]) => w > 0), hM, { einheit: 'cm', nachweis: [`(${dz(u)} − 2 · ${dz(a)}) : 2 = ${dz(b)}`] }); },
    () => { const k = kind(), n = wahl([2, 3]), w = { 2: 'verdoppelt', 3: 'verdreifacht' }[n], mal = { 4: 'viermal', 9: 'neunmal', 2: 'doppelt', 3: 'dreimal' };
      return aw(`${k} ${w} beide Seiten eines Rechtecks. Beurteile mit der Formel A = a · b, wie sich der Flächeninhalt ändert.`, [opt(`Er wird ${mal[n * n]} so groß, denn ${n}a · ${n}b = ${n * n} · a · b.`, true), opt(`Er wird ${mal[n]} so groß, denn die Seiten werden ${mal[n]} so lang.`, false), opt(`Er wird um ${n * n} cm² größer.`, false), opt(`Er wird ${n === 2 ? 'sechsmal' : 'sechsmal'} so groß, denn ${n} + ${n} + ${n === 2 ? 2 : 0} = 6.`.replace(', denn 3 + 3 + 0 = 6', ', denn 3 + 3 = 6'), false, 'verhaeltnis-additiv')], hM, { nachweis: [frei(`${n}a · ${n}b = ${n * n}ab`)] }); },
  ]);

  const hE = H('E', 'Stelle die Formel erst nach der gesuchten Größe um oder setze erst ein: Beides führt zum Ziel. Prüfe das Ergebnis mit der Ausgangsformel und achte auf die Einheit.');
  S(W1, 'E', [
    () => { const g = wahl([4.5, 6, 7.5, 9, 12]), h = wahl([3, 4.4, 5, 6.8, 8]), A = (g * h) / 2;
      return zahl(`Ein Dreieck hat die Grundseite g = ${dz(g)} cm und die Höhe h = ${dz(h)} cm. Berechne den Flächeninhalt mit A = g · h : 2.`, A, [[g * h, HV], [g + h, AD]], hE, { einheit: 'cm²', nachweis: [`${dz(g)} · ${dz(h)} : 2 = ${dz(A)}`] }); },
    () => { const g = wahl([5, 8, 12, 15]), h = wahl([3.2, 4.5, 6.4, 7, 9.6]), A = (g * h) / 2;
      return zahl(`Ein Dreieck hat den Flächeninhalt A = ${dz(A)} cm² und die Grundseite g = ${g} cm. Berechne die Höhe h mit A = g · h : 2.`, h, [[A / g, HV], [(A * g) / 2, FG], [A / (2 * g), FG]], hE, { einheit: 'cm', nachweis: [`2 · ${dz(A)} : ${g} = ${dz(h)}`] }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = wahl([2.5, 3, 4, 4.5, 6]), O = 2 * (a * b + a * c + b * c);
      return zahl(`Ein Quader hat den Oberflächeninhalt O = ${dz(O)} cm² und die Kanten a = ${a} cm und b = ${b} cm. Berechne die Kante c mit O = 2 · (a · b + a · c + b · c).`, c, [[(O - a * b) / (a + b), SV], [(O / 2 - a * b) / (a * b), 'ausklammern-eins-vergessen'], [O / 2 - a * b, SV]].filter(([w]) => ganz(w * 1000)), hE, { einheit: 'cm', nachweis: [`(${dz(O)} : 2 − ${a} · ${b}) : (${a} + ${b}) = ${dz(c)}`] }); },
    () => auswahl('Alle Kanten eines Quaders werden verdoppelt. Beurteile die Aussagen mit V = a · b · c und O = 2 · (a · b + a · c + b · c) und kreuze alle richtigen an.', [opt('Das Volumen wird achtmal so groß.', true), opt('Der Oberflächeninhalt wird viermal so groß.', true), opt('Das Volumen wird doppelt so groß.', false), opt('Der Oberflächeninhalt wird achtmal so groß.', false), opt('Der Oberflächeninhalt wird doppelt so groß.', false)], hE, { mehrfach: true, nachweis: [frei('2a · 2b · 2c = 8abc, 2a · 2b = 4ab')] }),
    () => { const p = wahl([12.5, 37.5, 62.5, 2.5, 7.5]), G = wahl([80, 160, 240, 400, 640]), W = (G * p) / 100;
      return zahl(`${dz(p)} % eines Betrags sind ${dz(W)} €. Berechne den Grundwert G mit W = G · p : 100.`, G, [[(W * p) / 100, FG], [W / p, SV], [W * 100, SV]].filter(([w]) => ganz(w * 1000)), hE, { einheit: '€', nachweis: [`${dz(W)} · 100 : ${dz(p)} = ${G}`] }); },
    () => { const b = zz(2, 9), n = wahl([2, 3]), w = { 2: 'doppelt', 3: 'dreimal' }[n], a = n * b, u = 2 * a + 2 * b;
      return zahl(`Ein Rechteck hat den Umfang u = ${u} cm. Die Seite a ist ${w} so lang wie die Seite b. Berechne den Flächeninhalt.`, a * b, [[b, SV], [a, SV]], hE, { einheit: 'cm²', nachweis: [`(${u} : ${2 * n + 2}) · (${n} · ${u} : ${2 * n + 2}) = ${a * b}`] }); },
  ]);

  // ================= W2: Formeln umstellen =================
  const h2F = H('F', 'Zu jeder Malaufgabe gehört eine Umkehraufgabe: teilen. Du kennst das Ergebnis und eine Zahl und suchst die andere.', ['15 = 5 · b: Rechne 15 : 5 = 3. Also ist b = 3.', '28 = 4 · a: Rechne 28 : 4 = 7. Also ist a = 7.'], 'Schau ins Bild: Welche Zahl kennst du? Teile den Flächeninhalt oder den Umfang durch diese Zahl.');
  S(W2, 'F', [
    () => { const { a, b } = seiten(), A = a * b;
      return luecken(Z(`Das Rechteck hat den Flächeninhalt ${A} cm².`, `${A} = ${a} · b`, `b = ${A} : {{a}}`, 'b = {{b}} cm', 'Ergänze die Lücken.'), { a: lk(a, [[A, AV]]), b: lk(b, [[A * a, FG], [A - a, FG]]) }, h2F, { bild: RECHTECK(`a = ${a} cm`, 'b'), nachweis: [WERT(String(a), 'a'), WERT(`${A} : ${a}`, 'b')] }); },
    () => { const { a, b } = seiten(), A = a * b;
      return aw(Z(`Das Rechteck hat den Flächeninhalt ${A} cm².`, `Es gilt: ${A} = ${a} · b`, 'Wähle die passende Rechnung für b.'), [opt(`b = ${A} : ${a}`, true), opt(`b = ${A} · ${a}`, false, FG), opt(`b = ${A} − ${a}`, false, FG), opt(`b = ${a} : ${A}`, false, AV)], h2F, { bild: RECHTECK(`a = ${a} cm`, 'b'), nachweis: [frei(`${A} : ${a} = ${b}`)] }); },
    () => { const a = zz(3, 12), u = 4 * a;
      return luecken(Z(`Das Quadrat hat den Umfang ${u} cm.`, `${u} = 4 · a`, 'a = {{a}} cm', 'Ergänze die Zahl.'), { a: lk(a, [[4 * u, FG], [u - 4, FG]]) }, h2F, { bild: QUADRAT('a'), nachweis: [WERT(`${u} : 4`, 'a')] }); },
    () => { const p = zz(2, 5), g = zz(2, 8), x = zz(2, 5), K = p * x + g, k = kind(), gleichung = `${K} = ${p} · x + ${g}`;
      return aw(Z(`Ein Boot leihen kostet für x Stunden: K = ${p} · x + ${g}`, `${k} zahlt ${K} €.`, `Es gilt: ${gleichung}`, 'Wähle die passende Zahl für x.'), [opt(`x = ${x}`, true), opt(`x = ${K - g}`, false, SV), opt(ganz(K / p) ? `x = ${K / p}` : `x = ${x + 1}`, false, ganz(K / p) ? SV : undefined), opt(`x = ${K}`, false, 'gl-seitenwert-statt-x')], H('F', 'Suche in der Tabelle den Preis. Darüber steht die Zahl für x.', ['K = 2 · x + 3 und K = 11: In der Tabelle steht 11 unter x = 4.', 'K = 3 · x + 5 und K = 11: In der Tabelle steht 11 unter x = 2.'], 'Schau in die Tabelle: In welcher Spalte steht der gezahlte Preis?'), { daten: reihe('Stunden x', 'Kosten K in €', [1, 2, 3, 4, 5], (i) => p * i + g), nachweis: [{ art: 'loesung', gleichung }] }); },
    () => { const { a, b } = seiten(), u = 2 * a + 2 * b;
      return luecken(Z(`Das Rechteck hat den Umfang ${u} cm.`, `${u} = 2 · ${a} + 2 · b`, `${u} = {{a}} + 2 · b`, '2 · b = {{b}}', 'b = {{c}} cm', 'Ergänze die Lücken.'), { a: lk(2 * a, [[a, SV]]), b: lk(2 * b, [[u + 2 * a, FG], [u - a, SV]]), c: lk(b, [[2 * b, SV]]) }, H('F', 'Rechne Schritt für Schritt rückwärts: erst die bekannte Seite doppelt abziehen, dann durch 2 teilen.', ['26 = 2 · 8 + 2 · b: 26 = 16 + 2 · b. Dann ist 2 · b = 10 und b = 5.', '20 = 2 · 6 + 2 · b: 20 = 12 + 2 · b. Dann ist 2 · b = 8 und b = 4.'], 'Rechne zuerst 2 mal die bekannte Seite. Ziehe das vom Umfang ab.'), { bild: RECHTECK(`a = ${a} cm`, 'b'), nachweis: [WERT(`2 · ${a}`, 'a'), WERT(`${u} − 2 · ${a}`, 'b'), WERT(`(${u} − 2 · ${a}) : 2`, 'c')] }); },
    () => { const { a, b } = seiten(), A = a * b;
      return aw(Z(`Das Rechteck hat den Flächeninhalt ${A} cm².`, 'Wähle die Länge der Seite a.'), [opt(`${a} cm`, true), opt(`${A - b} cm`, false, FG), opt(`${A * b} cm`, false, FG), opt(`${A} cm`, false, SV)], h2F, { bild: RECHTECK('a', `b = ${b} cm`), nachweis: [frei(`${A} : ${b} = ${a}`)] }); },
  ]);

  const h2G = H('G', 'Die gesuchte Größe soll allein stehen. Mach rückgängig, was an ihr steht: Aus mal wird geteilt, aus plus wird minus.', ['A = a · b: An b steht „mal a“. Teile durch a, dann ist b = A : a.', 'u = 4 · a: An a steht „mal 4“. Teile durch 4, dann ist a = u : 4.'], 'Prüfe mit Zahlen: Setze einfache Zahlen ein und rechne beide Formeln aus.');
  const EINFACH = [['A = a · b', 'b', 'A', 'a', 'Flächeninhalt vom Rechteck'], ['A = a · b', 'a', 'A', 'b', 'Flächeninhalt vom Rechteck'], ['u = 4 · a', 'a', 'u', '4', 'Umfang vom Quadrat'], ['s = v · t', 't', 's', 'v', 'Strecke, Tempo und Zeit'], ['s = v · t', 'v', 's', 't', 'Strecke, Tempo und Zeit']];
  S(W2, 'G', [
    () => { const [f, nach, l, r, name] = wahl(EINFACH.slice(0, 2));
      return aw(Z(`${name}: ${f}`, `Gesucht ist ${nach}.`, 'Wähle die passende Formel.'), [opt(`${nach} = ${l} : ${r}`, true), opt(`${nach} = ${l} · ${r}`, false, FG), opt(`${nach} = ${l} − ${r}`, false, FG), opt(`${nach} = ${r} : ${l}`, false, AV)], h2G, { bild: RECHTECK('a', 'b'), nachweis: [frei(`${f} nach ${nach}: ${l} : ${r}`)] }); },
    () => { const [f, nach, l, r, name] = wahl(EINFACH.slice(2));
      return aw(Z(`${name}: ${f}`, `Gesucht ist ${nach}.`, 'Wähle die passende Formel.'), [opt(`${nach} = ${l} : ${r}`, true), opt(`${nach} = ${l} · ${r}`, false, FG), opt(`${nach} = ${l} − ${r}`, false, FG), opt(`${nach} = ${r} : ${l}`, false, AV)], h2G, { nachweis: [frei(`${f} nach ${nach}: ${l} : ${r}`)] }); },
    () => { const { a, b } = seiten(), u = 2 * a + 2 * b, g = `${u} = ${2 * a} + 2b`;
      return gl(Z(`Das Rechteck hat den Umfang ${u} cm.`, `In u = 2a + 2b eingesetzt: ${g}`, 'Löse die Gleichung durch Umformen.'), g, b, 'kette', [[u - 2 * a, SV], [(u + 2 * a) / 2, FG]], h2G, { variable: 'b', bild: RECHTECK(`a = ${a} cm`, 'b'), schritte: [`− ${2 * a}`, `+ ${2 * a}`, ': 2', '· 2'], zeilen: 2, kettentext: 'Wähle hinter jeder Zeile die Umformung. Am Ende steht b = …' }); },
    () => { const p = zz(2, 6), g = zz(2, 9);
      return aw(Z(`Eine Preisformel: K = ${p}x + ${g}`, 'Gesucht ist x.', 'Wähle die passende Formel.'), [opt(`x = (K − ${g}) : ${p}`, true), opt(`x = (K + ${g}) : ${p}`, false, FG), opt(`x = K − ${g} : ${p}`, false, 'klammer-ignoriert'), opt(`x = (K − ${g}) · ${p}`, false, FG)], H('G', 'Mach die Rechenschritte in umgekehrter Reihenfolge rückgängig: erst die Zahl abziehen, dann durch die Zahl vor x teilen.', ['K = 2x + 3: Erst minus 3, dann geteilt durch 2. Also x = (K − 3) : 2.', 'K = 5x + 1: Erst minus 1, dann geteilt durch 5. Also x = (K − 1) : 5.'], 'Prüfe mit Zahlen: Setze x = 1 ein und rechne K aus. Welche Formel führt von K zurück zu 1?'), { nachweis: [frei(`K = ${p}x + ${g} nach x: (K − ${g}) : ${p}`)] }); },
    () => { const a = zz(2, 6), b = zz(2, 5), c = zz(2, 9), V = a * b * c;
      return luecken(Z(`Ein Quader hat das Volumen ${V} cm³.`, `In V = a · b · c eingesetzt: ${V} = ${a} · ${b} · c`, `${V} = {{a}} · c`, 'c = {{b}} cm', 'Ergänze die Lücken.'), { a: lk(a * b, [[a + b, '1x1-addiert']]), b: lk(c, [[V - a * b, FG], [V / a, SV]].filter(([w]) => ganz(w) && w !== c)) }, h2G, { daten: groessen(['V', `${V} cm³`], ['a', `${a} cm`], ['b', `${b} cm`], ['c', 'gesucht']), nachweis: [WERT(`${a} · ${b}`, 'a'), WERT(`${V} : (${a} · ${b})`, 'b')] }); },
    () => { const k = kind();
      return aw(Z(`${k} formt u = 2a + 2b um.`, `${k} erhält: b = u − 2a`, 'Beurteile die Umformung.'), [opt('Stimmt nicht. Es fehlt das Teilen durch 2: b = (u − 2a) : 2.', true), opt('Stimmt.', false, SV), opt('Stimmt nicht. Richtig ist b = (u + 2a) : 2.', false, FG), opt('Stimmt nicht. Richtig ist b = u : 2 − 2a.', false, 'punkt-vor-strich')], h2G, { bild: RECHTECK('a', 'b'), nachweis: [frei('u = 2a + 2b nach b: (u − 2a) : 2')] }); },
  ]);

  const h2M = H('M', 'Eine Formel stellst du um wie eine Gleichung: Führe auf beiden Seiten dieselbe Äquivalenzumformung aus, bis die gesuchte Größe allein steht.', null, 'Notiere hinter jeder Zeile die Umformung. Bei einer Summe ziehst du zuerst ab und teilst danach die ganze Seite: Setze eine Klammer.');
  S(W2, 'M', [
    () => { const [f, nach, l, r] = wahl([['A = a · b', 'b', 'A', 'a'], ['s = v · t', 't', 's', 'v'], ['s = v · t', 'v', 's', 't'], ['u = 4 · a', 'a', 'u', '4'], ['A = a · b', 'a', 'A', 'b']]);
      return formel(`Stelle die Formel ${f} nach ${nach} um.`, f, nach, `${l} : ${r}`, [[`${l} · ${r}`, FG], [`${l} − ${r}`, FG], [`${r} : ${l}`, AV]], h2M); },
    () => { const [nach, and] = wahl([['b', 'a'], ['a', 'b']]), f = 'u = 2 · a + 2 · b';
      return formel(`Stelle die Formel ${f} nach ${nach} um.`, f, nach, `(u − 2 · ${and}) : 2`, [[`u − 2 · ${and}`, SV], [`(u + 2 · ${and}) : 2`, FG], [`u : 2 − 2 · ${and}`, 'punkt-vor-strich']], h2M); },
    () => { const [nach, and] = wahl([['p', 'G'], ['G', 'p']]), f = 'W = G · p : 100';
      return formel(`Stelle die Formel ${f} nach ${nach} um.`, f, nach, `W · 100 : ${and}`, [[`W · ${and} : 100`, FG], [`${and} · 100 : W`, AV], [`W : ${and}`, SV]], h2M); },
    () => { const p = zz(2, 9), g = zz(2, 12), f = `K = ${p} · x + ${g}`;
      return formel(`Stelle die Formel ${f} nach x um.`, f, 'x', `(K − ${g}) : ${p}`, [[`K : ${p} − ${g}`, 'punkt-vor-strich'], [`(K + ${g}) : ${p}`, FG], [`K − ${g}`, SV]], h2M); },
    () => { const v = wahl([40, 50, 60, 80, 120]), t = wahl([1.5, 2.5, 0.75, 1.25, 3.5]), s = v * t;
      return zahl(`Ein Auto fährt ${dz(s)} km mit ${v} Kilometern pro Stunde. Stelle die Formel s = v · t nach t um und berechne die Fahrzeit t in Stunden.`, t, [[s * v, FG], [v / s, AV]].filter(([w]) => ganz(w * 1000)), h2M, { einheit: 'h', nachweis: [`${dz(s)} : ${v} = ${dz(t)}`] }); },
    () => { const k = kind(), [nach, and] = wahl([['a', 'b'], ['b', 'a']]);
      return aw(`${k} stellt u = 2 · a + 2 · b nach ${nach} um und erhält ${nach} = u : 2 − 2 · ${and}. Beurteile die Umformung.`, [opt(`Stimmt nicht. Beim Teilen durch 2 wird auch 2 · ${and} geteilt: ${nach} = u : 2 − ${and}.`, true), opt('Stimmt.', false, 'punkt-vor-strich'), opt(`Stimmt nicht. Richtig ist ${nach} = u − 2 · ${and}.`, false, SV), opt(`Stimmt nicht. Richtig ist ${nach} = (u + 2 · ${and}) : 2.`, false, FG)], h2M, { nachweis: [frei(`u = 2a + 2b nach ${nach}: u : 2 − ${and}`)] }); },
  ]);

  const h2E = H('E', 'Löse zuerst Brüche und Klammern auf oder klammere die gesuchte Größe aus, wenn sie mehrfach vorkommt. Prüfe die umgestellte Formel mit einfachen Zahlen.');
  S(W2, 'E', [
    () => { const [nach, and] = wahl([['h', 'g'], ['g', 'h']]), f = 'A = g · h : 2';
      return formel(`Stelle die Formel ${f} für den Flächeninhalt eines Dreiecks nach ${nach} um.`, f, nach, `2 · A : ${and}`, [[`A : ${and}`, HV], [`A : (2 · ${and})`, FG], [`A · ${and} : 2`, FG]], h2E); },
    () => { const [nach, and] = wahl([['a', 'b'], ['b', 'a']]), f = 'u = 2 · (a + b)';
      return formel(`Stelle die Formel ${f} nach ${nach} um.`, f, nach, `u : 2 − ${and}`, [[`u : 2 + ${and}`, FG], [`(u − ${and}) : 2`, 'klammer-ignoriert'], [`u − 2 · ${and}`, SV]], h2E); },
    () => { const [nach, lsg, f1, f2] = wahl([['t', 's : v', 'v : s', 's · v'], ['s', 'v · t', 'v : t', 't : v']]), f = 'v = {s⁄t}';
      return formel(`Stelle die Formel ${f} nach ${nach} um.`, f, nach, lsg, [[f1, nach === 't' ? AV : FG], [f2, nach === 't' ? FG : AV]], h2E); },
    () => { const f = 'O = 2 · a · b + 2 · a · c + 2 · b · c';
      return formel(`Stelle die Formel ${f} für den Oberflächeninhalt eines Quaders nach c um.`, f, 'c', '(O − 2 · a · b) : (2 · a + 2 · b)', [['(O − 2 · a · b) : (2 · a · b)', 'ausklammern-eins-vergessen'], ['O − 2 · a · b', SV], ['(O + 2 · a · b) : (2 · a + 2 · b)', FG], ['(O − 2 · a · b) : (a + b)', SV]], H('E', 'Die gesuchte Größe steht in zwei Gliedern. Bringe alle Glieder ohne sie auf die andere Seite, klammere sie dann aus und teile durch die Klammer.')); },
    () => { const g = wahl([4, 5, 8, 12]), h = wahl([3.5, 4.5, 6.5, 7.5]), A = (g * h) / 2;
      return zahl(`Ein Dreieck hat den Flächeninhalt A = ${dz(A)} cm² und die Höhe h = ${dz(h)} cm. Stelle A = g · h : 2 nach g um und berechne die Grundseite g.`, g, [[A / h, HV], [(A * h) / 2, FG]].filter(([w]) => ganz(w * 1000)), h2E, { einheit: 'cm', nachweis: [`2 · ${dz(A)} : ${dz(h)} = ${g}`] }); },
    () => auswahl('Kreuze alle Formeln an, die durch richtiges Umstellen aus W = G · p : 100 entstehen.', [opt('p = W · 100 : G', true), opt('G = W · 100 : p', true), opt('p = W : G · 100', true), opt('G = W · p : 100', false, FG), opt('p = G · 100 : W', false, AV)], h2E, { mehrfach: true, nachweis: [frei('W = G · p : 100 nach p: W · 100 : G, nach G: W · 100 : p')] }),
  ]);
}
