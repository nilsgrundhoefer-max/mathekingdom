// Aufgaben zu 7.6.2 „Dreisatz“ (Lernziele R1, R2) nach ADR 0015 und ADR 0064.
// R1: der Dreisatz in seiner Grundform. R2: Sachaufgaben mit dem Dreisatz lösen.
// F: Dreisatztabelle mit vorgegebenen Rechenpfeilen, die mittlere Zeile steht fest bei 1. G: Das Kind trägt die Zahlen an den Rechenpfeilen selbst ein.
// M: nur das Ergebnis, mit Dezimalzahlen und über einen gemeinsamen Teiler, Einheiten angleichen. E: rückwärts, zwei verkettete Dreisätze,
// Fehlersuche und die Frage, ob der Dreisatz überhaupt passt. In R2 wird auf G, M und E je eine von sechs Aufgaben im Heft gerechnet.

import { wahl, mische, Z, opt, auswahl, kind, sechs, H, FREI, E, t, g, zahl, LK, PF, dreisatz, mitEinheit, dbild, DS, WERT, URTEIL,
  S, kp, f7, Y7, kopf7, propZahlen, yVon, fehlerY1, propTabelle, nachweisProp, P_GELD, P_MASS, P_BURG, P_LINIE } from './7-6-zuordnungen.mjs';

const R1 = '7.6.2-R1', R2 = '7.6.2-R2';
const HEFT = 'Im Heft: Schreibe den Dreisatz als Tabelle mit Rechenpfeilen.';
const hilfeTab = (n, k, z) => { const a1 = z.x0 / z.xm, a2 = z.x1 / z.xm; return H(n, 'Rechne in beiden Spalten dasselbe.', 'Aus „4 Hefte → 6 €“ wird mit „: 4“ die Zeile „1 Heft → 1,50 €“.', `Rechne zuerst ${Y7(k, yVon(z, z.x0))} : ${a1}. Rechne das Ergebnis dann mal ${a2}.`); };
const hilfeZahl = (n, k, z) => { const a1 = z.x0 / z.xm, a2 = z.x1 / z.xm; return H(n, z.xm === 1000 ? 'Rechne zuerst auf 1 zurück.' : `Rechne zuerst auf ${k.kurz(z.xm)} zurück.`, 'Rechne in beiden Spalten dasselbe.', `Rechne ${Y7(k, yVon(z, z.x0))} : ${a1} und dann das Ergebnis mal ${a2}.`); };
const bildTab = (k, z) => { const a1 = z.x0 / z.xm, a2 = z.x1 / z.xm; return dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, yVon(z, z.x0))], [k.kurz(z.xm), { luecke: 'a', einheit: k.ye }], [k.kurz(z.x1), { luecke: 'b', einheit: k.ye }]], [[`: ${a1}`, `: ${a1}`], [`· ${a2}`, `· ${a2}`]]); };

export function dreisatz7() {
  // ---------- Bausteine ----------
  const tab = (n, namen, pfeile, sach = false, art = 'eins') => () => { const k = kp(namen), z = propZahlen(n, k, art), kn = kind();
    return propTabelle(k, z, Z(sach ? k.intro(kn) : k.bed, k.geg(z.x0, yVon(z, z.x0)), pfeile === 'luecke' ? 'Ergänze die Dreisatztabelle und die Rechenpfeile.' : 'Ergänze die Dreisatztabelle.'), pfeile, hilfeTab(n, k, z)); };
  const nurErgebnis = (n, namen, art, sach = false, heft = false, mitBild = false) => () => { const k = kp(namen), z = propZahlen(n, k, art), kn = kind();
    return zahl(Z(S(n, sach ? k.intro(kn) : k.bed, k.geg(z.x0, yVon(z, z.x0))), heft ? HEFT : null, k.auf(z.x1)), yVon(z, z.x1), k.ye, fehlerY1(z), hilfeZahl(n, k, z), { ...(mitBild ? { bild: bildTab(k, z) } : {}), nachweis: [nachweisProp(k, z)] }, f7(k)); };
  // Rückwärts: Der erste Wert ist gesucht. Gerechnet wird über einen gemeinsamen Teiler der zweiten Größe.
  const rueck = (n, namen, sach = false, heft = false) => () => { const k = kp(namen), z = propZahlen('E', k, 'teiler'), kn = kind(), y1 = yVon(z, z.x1);
    return zahl(Z(`${sach ? k.intro(kn) : k.bed} ${k.geg(z.x0, yVon(z, z.x0))}`, heft ? HEFT : null, k.rueck(y1)), z.x1, k.xe, [[z.xm, 'dreisatz-zwischenwert'], [(z.x0 * yVon(z, z.x0)) / y1, 'prop-antiproportional-gerechnet'], [z.x0 + (y1 - yVon(z, z.x0)), 'prop-addiert']],
      H(n, `Diesmal ist der erste Wert gesucht. Schreibe ${k.ye} in die linke Spalte der Dreisatztabelle und rechne über einen gemeinsamen Teiler.`), { nachweis: [nachweisProp(k, z, { gesucht: 'x' })] }); };
  // Letzte Zeile wählen.
  const letzteZeile = (n, namen) => () => { const k = kp(namen), z = propZahlen(n, k), a1 = z.x0 / z.xm, a2 = z.x1 / z.xm, o = (y) => `${k.kurz(z.x1)} → ${Y7(k, y)}`;
    return auswahl(Z(k.geg(z.x0, yVon(z, z.x0)), 'Die letzte Zeile der Dreisatztabelle fehlt.', 'Kreuze die passende Zuordnung an.'), [opt(o(yVon(z, z.x1)), true), opt(o(yVon(z, z.xm)), false, 'dreisatz-zwischenwert'), opt(o(yVon(z, z.x0) * a2), false, 'dreisatz-falsch-herum')],
      H(n, 'Der Rechenpfeil sagt die Rechnung für beide Spalten.', 'In der letzten Zeile rechnest du mit dem Wert für 1 weiter.', `Rechne ${Y7(k, yVon(z, z.xm))} · ${a2}.`), { bild: dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, yVon(z, z.x0))], [k.kurz(z.xm), Y7(k, yVon(z, z.xm))], [k.kurz(z.x1), { luecke: 'offen', einheit: k.ye }]], [[`: ${a1}`, `: ${a1}`], [`· ${a2}`, `· ${a2}`]]), nachweis: [nachweisProp(k, z)] }); };
  // Fehlersuche: rechts wurde malgenommen statt geteilt.
  const fehlerTabelle = (n, namen) => () => { const k = kp(namen), z = propZahlen(n, k), a1 = z.x0 / z.xm, a2 = z.x1 / z.xm, kn = kind(), falschM = yVon(z, z.x0) * a1;
    if (falschM * a2 > 3000000 || k.ye.length > 2) return null;
    return auswahl(Z(`${kn} hat eine Dreisatztabelle ausgefüllt.`, 'Kreuze an, was falsch ist.'), [opt('In der zweiten Zeile muss rechts auch geteilt werden.', true), opt('In der ersten Zeile stehen die Werte in der falschen Spalte.', false), opt('Die Tabelle stimmt.', false, 'dreisatz-falsch-herum')],
      H(n, 'Die Rechenpfeile links und rechts zeigen dieselbe Rechnung.', 'Links steht „: 4“. Dann steht rechts auch „: 4“.', `Rechne ${Y7(k, yVon(z, z.x0))} : ${a1} und vergleiche mit der zweiten Zeile.`), { bild: { ...dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, yVon(z, z.x0))], [k.kurz(z.xm), Y7(k, falschM)], [k.kurz(z.x1), Y7(k, falschM * a2)]], [[`: ${a1}`, `· ${a1}`], [`· ${a2}`, `· ${a2}`]]), fehler: true },
        nachweis: [`${Y7(k, yVon(z, z.x0))} : ${a1} = ${Y7(k, yVon(z, z.xm))}`, FREI('links geteilt, rechts malgenommen')] }); };
  // Der Wert für 1 als Antwort: beurteilen.
  const zwischenwert = (n, namen) => () => { const k = kp(namen), z = propZahlen(n, k), kn = kind();
    if (k.ye.length > 2) return null;
    return auswahl(Z(`${k.bed} ${k.geg(z.x0, yVon(z, z.x0))} ${kn} rechnet ${Y7(k, yVon(z, z.x0))} : ${z.x0 / 1000} und antwortet: „Für ${k.kurz(z.x1)} sind es ${Y7(k, yVon(z, z.xm))}.“`, 'Beurteile die Antwort.'),
      [opt(`Falsch. ${Y7(k, yVon(z, z.xm))} ist der Wert für 1. Für ${k.kurz(z.x1)} sind es ${Y7(k, yVon(z, z.x1))}.`, true), opt(`Stimmt. ${Y7(k, yVon(z, z.x0))} : ${z.x0 / 1000} ist ${Y7(k, yVon(z, z.xm))}.`, false, 'dreisatz-zwischenwert'), opt(`Falsch. Für ${k.kurz(z.x1)} sind es ${Y7(k, yVon(z, z.x0) * (z.x1 / 1000))}.`, false, 'dreisatz-falsch-herum'), opt('Stimmt. Der Dreisatz hat nur zwei Zeilen.', false, 'dreisatz-zwischenwert')],
      H(n, 'Ein Dreisatz hat drei Zeilen. Die Rechnung endet erst in der dritten Zeile.', `Der Wert für 1 ist ${Y7(k, yVon(z, z.xm))}. Rechne ihn mal ${z.x1 / 1000}.`), { nachweis: [nachweisProp(k, z, { hilf: true }), `${Y7(k, yVon(z, z.x0))} : ${z.x0 / 1000} = ${Y7(k, yVon(z, z.xm))}`, URTEIL(false)] }); };
  // Angebote vergleichen.
  const angebote = (n) => () => { const ware = wahl([['Radiergummis', 'Radiergummi'], ['Äpfel', 'Apfel'], ['Müsliriegel', 'Müsliriegel'], ['Batterien', 'Batterie']]), [xa, xb] = mische(n === 'G' ? [2, 3, 4, 5, 6] : [3, 4, 6, 8, 12]).slice(0, 2), ja = wahl(n === 'G' ? [600, 700, 800, 900] : [650, 750, 850, 950]), jb = ja + wahl([-100, 100, n === 'G' ? 200 : 50, n === 'G' ? -200 : -50]);
    const ya = xa * ja, yb = xb * jb, guenstig = ja < jb ? 'A' : 'B', teuer = guenstig === 'A' ? 'B' : 'A', jg = Math.min(ja, jb), jt = Math.max(ja, jb);
    if (jb <= 0 || (ya < yb) === (ja < jb)) return null; // Der Markt mit dem kleineren Gesamtpreis ist nicht der günstigere.
    return auswahl(Z(`Markt A: ${xa} ${ware[0]} kosten ${g(ya)} €.`, `Markt B: ${xb} ${ware[0]} kosten ${g(yb)} €.`, n === 'G' ? 'Kreuze den günstigeren Markt an.' : 'Entscheide, welcher Markt günstiger ist, und begründe.'),
      [opt(`Markt ${guenstig}. 1 ${ware[1]} kostet dort ${g(jg)} €, im anderen Markt ${g(jt)} €.`, true), opt(`Markt ${teuer}. Dort ist der Preis an der Kasse kleiner.`, false, 'sach-frage-verfehlt'), opt('Beide Märkte sind gleich günstig.', false), opt(`Markt ${teuer}. 1 ${ware[1]} kostet dort ${g(jg)} €.`, false)],
      H(n, 'Vergleiche die Preise für 1 Stück.', 'Teile jeden Preis durch die Anzahl.', `Rechne ${g(ya)} € : ${xa} und ${g(yb)} € : ${xb}.`), { nachweis: [`${g(ya)} € : ${xa} = ${g(ja)} €`, `${g(yb)} € : ${xb} = ${g(jb)} €`, FREI('Vergleich der Preise für 1 Stück')] }); };
  // Zwei Schritte: Preis berechnen und Rückgeld bestimmen.
  const rueckgeld = (n, namen, art = 'eins') => () => { const k = kp(namen), z = propZahlen(n, k, art), kn = kind(), y1 = yVon(z, z.x1), schein = y1 < 5000 ? 5000 : y1 < 10000 ? 10000 : y1 < 20000 ? 20000 : y1 < 50000 ? 50000 : 100000, a1 = z.x0 / z.xm, a2 = z.x1 / z.xm;
    if (y1 >= 100000) return null;
    return zahl(Z(S(n, k.geg(z.x0, yVon(z, z.x0)), `${kn} kauft ${k.kurz(z.x1)} und zahlt mit ${schein / 1000} €.`), 'Berechne das Rückgeld.'), schein - y1, '€', [[y1, 'sach-schritt-vergessen'], [schein - yVon(z, z.xm), 'dreisatz-zwischenwert']],
      H(n, 'Berechne zuerst den Preis mit dem Dreisatz.', 'Ziehe den Preis dann von dem Geld ab.', `Rechne ${Y7(k, yVon(z, z.x0))} : ${a1} und dann mal ${a2}.`), { ...(n === 'G' ? { bild: bildTab(k, z) } : {}),
        nachweis: [nachweisProp(k, z, { zwischen: true }), `${schein / 1000} € − ${g(y1)} € = ${g(schein - y1)} €`, WERT(g(schein - y1))] }, g); };

  // ================= R1: Dreisatz in der Grundform =================
  sechs(R1, 'F', [tab('F', P_GELD, 'fest'), tab('F', P_MASS, 'fest'), tab('F', P_BURG, 'fest'), tab('F', ['saft', 'kino', 'reis'], 'fest'), letzteZeile('F', P_GELD), tab('F', ['tomaten', 'trauben', 'tonne'], 'fest')]);
  sechs(R1, 'G', [tab('G', P_GELD, 'luecke'), tab('G', P_MASS, 'luecke'), fehlerTabelle('G', P_GELD), tab('G', P_BURG, 'luecke'), letzteZeile('G', P_LINIE), nurErgebnis('G', P_GELD, 'eins', false, false, true)]);
  sechs(R1, 'M', [
    nurErgebnis('M', P_GELD, 'eins'),
    nurErgebnis('M', P_LINIE, 'teiler'),
    // Tabelle mit vorgegebener Mittelzeile (gemeinsamer Teiler).
    () => { const k = kp('saft', 'kino', 'tomaten', 'zug', 'tonne'), z = propZahlen('M', k, 'teiler');
      return propTabelle(k, z, Z(`${k.bed} ${k.geg(z.x0, yVon(z, z.x0))}`, `Ergänze die Dreisatztabelle. Die mittlere Zeile rechnet auf ${k.kurz(z.xm)} zurück, einen gemeinsamen Teiler.`, 'Trage auch die Zahlen an den Rechenpfeilen ein.'), 'luecke', H('M', 'Der gemeinsame Teiler spart das Rechnen mit dem Wert für 1.', `Rechne ${Y7(k, yVon(z, z.x0))} : ${z.x0 / z.xm} und dann das Ergebnis mal ${z.x1 / z.xm}.`)); },
    nurErgebnis('M', ['lohn', 'stoff', 'diesel'], 'eins'),
    zwischenwert('M', P_GELD),
    nurErgebnis('M', ['zug', 'tonne', 'tomaten', 'trauben'], 'teiler'),
  ]);
  sechs(R1, 'E', [
    nurErgebnis('E', ['tomaten', 'trauben', 'diesel', 'stoff'], 'halb'),
    rueck('E', P_GELD),
    // Rückwärts in der Tabelle: Die linke Spalte ist gesucht.
    () => { const k = kp('tomaten', 'trauben', 'saft', 'kino'), z = propZahlen('E', k, 'teiler'), a1 = z.x0 / z.xm, a2 = z.x1 / z.xm;
      return dreisatz(Z(`${k.bed} ${k.geg(z.x0, yVon(z, z.x0))}`, `Bestimme mit der Dreisatztabelle, wie viele ${k.xe} es für ${Y7(k, yVon(z, z.x1))} gibt.`, 'Ergänze die Tabelle und die Rechenpfeile.'), [kopf7(k)[1], kopf7(k)[0]], [[Y7(k, yVon(z, z.x0)), k.kurz(z.x0)], [Y7(k, yVon(z, z.xm)), mitEinheit(LK('xm', z.xm, [[yVon(z, z.xm), 'schaubild-achsen-vertauscht']]), k.xe)], [Y7(k, yVon(z, z.x1)), mitEinheit(LK('x1', z.x1, [[z.xm, 'dreisatz-zwischenwert'], [z.x0 * a1 * a2, 'dreisatz-falsch-herum']]), k.xe)]],
        [[PF(':', 'pl1', a1), PF(':', 'pr1', a1)], [PF('·', 'pl2', a2), PF('·', 'pr2', a2)]], H('E', 'Hier steht der Preis links. Suche eine Zahl, durch die sich der erste Preis teilen lässt und die zum gesuchten Preis führt.'), { nachweis: [{ art: 'tabelle', regel: 'prop' }] }); },
    // Fehlersuche: addiert statt vervielfacht.
    () => { const k = kp('tomaten', 'trauben', 'stoff'), z = propZahlen('E', k, 'teiler'), kn = kind(), d = (z.x1 - z.x0) / 1000, falsch = yVon(z, z.x0) + d * 1000;
      if (d <= 0 || falsch === yVon(z, z.x1)) return null;
      return auswahl(Z(`${k.bed} ${k.geg(z.x0, yVon(z, z.x0))} ${kn} rechnet für ${k.kurz(z.x1)}: „Das sind ${t(E(d))} ${k.xe} mehr, also ${g(falsch)} €.“`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. ${kn} hat addiert. Richtig sind ${g(yVon(z, z.x1))} €.`, true), opt(`Stimmt. Auf beiden Seiten kommt ${t(E(d))} dazu.`, false, 'prop-addiert'), opt(`Falsch. Richtig sind ${g(yVon(z, z.xm))} €.`, false, 'dreisatz-zwischenwert'), opt('Stimmt. Der Preis wird größer.', false, 'je-mehr-proportional')],
        H('E', 'Beim Dreisatz wird auf beiden Seiten mit derselben Zahl geteilt oder malgenommen, nie addiert.'), { nachweis: [nachweisProp(k, z), URTEIL(false)] }); },
    zwischenwert('E', P_LINIE),
    rueck('E', ['zug', 'tonne', 'tomaten', 'trauben']),
  ]);

  // ================= R2: Sachaufgaben =================
  sechs(R2, 'F', [tab('F', P_GELD, 'fest', true), tab('F', ['zug', 'tonne', 'drucker'], 'fest', true), tab('F', P_BURG, 'fest', true), tab('F', ['reis', 'lohn'], 'fest', true), letzteZeile('F', ['karren', 'fackeln', 'reis']), tab('F', ['saft', 'kino', 'stoff'], 'fest', true)]);
  sechs(R2, 'G', [
    tab('G', P_GELD, 'luecke', true), tab('G', ['zug', 'tonne', 'drucker'], 'luecke', true),
    rueckgeld('G', ['saft', 'kino', 'tomaten']),
    nurErgebnis('G', ['reis', 'karren', 'fackeln', 'lohn'], 'eins', true, true, true),
    fehlerTabelle('G', ['zug', 'tonne', 'tomaten']),
    angebote('G'),
  ]);
  sechs(R2, 'M', [
    // Einheiten angleichen.
    () => { const sorte = wahl(['Bergkäse', 'Walnüsse', 'Heidelbeeren', 'Pistazien']), j100 = wahl([190, 260, 340, 420]), a = wahl([200, 300, 400]), b = wahl([1.5, 2.5, 3]) * 1000, y0 = (a / 100) * j100, y1 = (b / 100) * j100, kn = kind();
      if (y0 % 10 || y1 % 10) return null;
      return zahl(Z(`${kn} kauft im Hofladen ${sorte}. ${a} g kosten ${g(y0)} €. Jedes Gramm kostet gleich viel.`, `Berechne den Preis für ${t(b)} kg. Achte auf die Einheiten.`), y1, '€', [[(y0 * b) / 1000, 'einheiten-nicht-angeglichen'], [j100, 'dreisatz-zwischenwert']],
        H('M', 'Wandle zuerst in dieselbe Einheit um: 1 kg sind 1000 g.', `${t(b)} kg sind ${b} g. Rechne über 100 g: ${g(y0)} € : ${a / 100} = ${g(j100)} €.`), { nachweis: [`${g(y0)} € : ${a / 100} = ${g(j100)} €`, `${b / 100} · ${g(j100)} € = ${g(y1)} €`, WERT(g(y1))] }, g); },
    nurErgebnis('M', ['reis', 'karren', 'fackeln'], 'teiler', true),
    angebote('M'),
    // Geschwindigkeit: Minuten und Stunden.
    () => { const v = wahl([12, 15, 18, 24, 30]), min = wahl([20, 40, 45, 50, 100]), y = (E(v) * min) / 60, kn = kind();
      if (!Number.isInteger(y) || y % 500) return null;
      return zahl(Z(`${kn} fährt mit dem Rad gleichmäßig ${v} km in einer Stunde.`, `Berechne die Strecke für ${min} Minuten. Achte auf die Einheiten.`), y, 'km', [[E(v) * min, 'einheiten-nicht-angeglichen'], [E(v) / 60 > 0 && Number.isInteger(E(v) / 60) ? E(v) / 60 : 0, 'dreisatz-zwischenwert'], [E(v), 'sach-schritt-vergessen']],
        H('M', 'Eine Stunde hat 60 Minuten. Schreibe „60 min → … km“ in die erste Zeile.', `Rechne über einen gemeinsamen Teiler von 60 und ${min}.`), { nachweis: [DS('prop', ['60', String(v)], String(min), t(y), { frei: true })] }); },
    rueckgeld('M', ['tomaten', 'trauben', 'saft', 'kino'], 'teiler'),
    nurErgebnis('M', ['zug', 'tonne', 'lohn', 'stoff'], 'teiler', true, true),
  ]);
  sechs(R2, 'E', [
    rueck('E', ['tomaten', 'trauben', 'saft', 'kino'], true),
    // Zwei Dreisätze hintereinander: Verbrauch und Kosten.
    () => { const verbrauch = wahl([5, 6, 7, 8]), km = wahl([150, 250, 350, 450]), preis = wahl([1700, 1800, 1900]), liter = (verbrauch * km) / 100, kosten = (liter * preis);
      if (!Number.isInteger(liter * 10) || kosten % 10) return null;
      return zahl(Z(`Ein Lieferwagen verbraucht gleichmäßig ${verbrauch} l Diesel auf 100 km. 1 l Diesel kostet ${g(preis)} €.`, `Berechne die Kosten für den Diesel auf ${km} km.`), kosten, '€', [[E(liter), 'sach-schritt-vergessen'], [verbrauch * preis, 'dreisatz-zwischenwert'], [(km * preis) / 100, 'sach-falsche-rechnung']],
        H('E', 'Rechne in zwei Schritten: erst die Liter für die Strecke, dann die Kosten für diese Liter.'), { nachweis: [DS('prop', ['100', String(verbrauch)], String(km), t(E(liter)), { zwischen: true }), `${t(E(liter))} · ${g(preis)} € = ${g(kosten)} €`, WERT(g(kosten))] }, g); },
    // Der Dreisatz passt nicht: Grundgebühr.
    () => { const gb = wahl([4, 5, 6]), je = wahl([2, 3]), x0 = wahl([3, 4, 5]), y0 = gb + je * x0, kn = kind(), was = wahl([['Ein Bootsverleih', 'Stunde', 'h'], ['Ein Fahrradverleih', 'Stunde', 'h'], ['Ein Schlüsseldienst', 'Viertelstunde', 'Viertelstunden']]);
      return auswahl(Z(`${was[0]} verlangt ${gb} € Grundgebühr und ${je} € für jede ${was[1]}. ${x0} ${was[2]} kosten also ${y0} €. ${kn} rechnet mit dem Dreisatz: „${2 * x0} ${was[2]} kosten ${2 * y0} €.“`, 'Beurteile die Rechnung.'),
        [opt(`Falsch. Die Zuordnung ist nicht proportional. ${2 * x0} ${was[2]} kosten ${gb + je * 2 * x0} €.`, true), opt('Stimmt. Zur doppelten Zeit gehört der doppelte Preis.', false, 'grundgebuehr-uebersehen'), opt(`Falsch. ${2 * x0} ${was[2]} kosten ${2 * y0 + gb} €.`, false), opt('Stimmt. Der Dreisatz gilt für jede Zuordnung.', false, 'je-mehr-proportional'), opt(`Falsch. ${2 * x0} ${was[2]} kosten ${je * 2 * x0} €.`, false, 'grundgebuehr-uebersehen')],
        H('E', 'Der Dreisatz gilt nur für proportionale Zuordnungen. Prüfe, ob ein fester Betrag im Preis steckt.'), { nachweis: [`${gb} € + ${2 * x0} · ${je} € = ${gb + je * 2 * x0} €`, URTEIL(false)] }); },
    nurErgebnis('E', ['tomaten', 'trauben', 'diesel', 'stoff'], 'halb', true, true),
    // Reicht das Geld?
    () => { const k = kp('saft', 'kino', 'stoff'), z = propZahlen('E', k, 'teiler'), kn = kind(), y1 = yVon(z, z.x1), geld = Math.floor(y1 / 1000) * 1000 + wahl([0, 1000, -1000, 2000]), reicht = geld >= y1;
      if (geld <= 0 || geld === y1) return null;
      return auswahl(Z(`${k.intro(kn)} ${k.geg(z.x0, yVon(z, z.x0))} ${kn} hat ${geld / 1000} € und sagt: „Das reicht für ${k.kurz(z.x1)}.“`, 'Beurteile die Aussage.'), [opt(reicht ? `Stimmt. ${k.kurz(z.x1)} kosten ${g(y1)} €.` : `Falsch. ${k.kurz(z.x1)} kosten ${g(y1)} €.`, true), opt(reicht ? `Falsch. ${k.kurz(z.x1)} kosten ${g(y1 + 2000)} €.` : `Stimmt. ${k.kurz(z.x1)} kosten ${g(geld - 500)} €.`, false), opt(`Stimmt. ${k.kurz(z.x1)} kosten ${g(yVon(z, z.xm))} €.`, false, 'dreisatz-zwischenwert'), opt(`Falsch. ${k.kurz(z.x1)} kosten ${g(yVon(z, z.x0) * (z.x1 / 1000))} €.`, false, 'dreisatz-falsch-herum')],
        H('E', 'Berechne zuerst den Preis mit dem Dreisatz und vergleiche ihn dann mit dem Geld.'), { nachweis: [nachweisProp(k, z, { hilf: true }), URTEIL(reicht)] }); },
    // Zwei Dreisätze: Rezept umrechnen und einkaufen.
    () => { const pers = wahl([4, 6]), neu = wahl([10, 14, 18]), jeP = wahl([75, 125]), preisKg = wahl([2400, 3200, 3600]), g0 = pers * jeP, g1 = neu * jeP, kosten = (g1 * preisKg) / 1000, kn = kind();
      if (kosten % 10 || neu % pers === 0) return null;
      return zahl(Z(`${kn} kocht Nudeln. Für ${pers} Personen braucht das Rezept ${g0} g. 1 kg Nudeln kostet ${g(preisKg)} €. Jedes Gramm kostet gleich viel.`, `Berechne den Preis der Nudeln für ${neu} Personen.`), kosten, '€', [[E(g1), 'sach-schritt-vergessen'], [(g0 * preisKg) / 1000, 'sach-schritt-vergessen'], [neu * preisKg, 'einheiten-nicht-angeglichen']],
        H('E', 'Rechne in zwei Schritten: erst die Menge für alle Personen, dann den Preis für diese Menge. Achte auf Gramm und Kilogramm.'), { nachweis: [DS('prop', [String(pers), String(g0)], String(neu), String(g1), { zwischen: true }), DS('prop', ['1000', g(preisKg)], String(g1), g(kosten), { frei: true })] }, g); },
  ]);
}
