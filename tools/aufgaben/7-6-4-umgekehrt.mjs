// Aufgaben zu 7.6.4 „Umgekehrter Dreisatz“ (Lernziele U1, U2) nach ADR 0015 und ADR 0064.
// U1: der umgekehrte Dreisatz für antiproportionale Zuordnungen. Links wird geteilt, rechts malgenommen (Gegenrechnung).
//     F: Dreisatztabelle mit vorgegebenen Rechenpfeilen, mittlere Zeile bei 1. G: Tabelle vorgegeben, die Zahlen an den Rechenpfeilen trägt das Kind ein.
//     M: nur das Ergebnis, auch mit ,5 und über einen gemeinsamen Teiler. E: rückwärts, Fehlersuche („wie beim Dreisatz gerechnet“), zwei Schritte.
// U2: entscheiden und rechnen. Je ein Drittel der Aufgaben ist proportional, antiproportional und keines von beiden.
// Auf G, M und E wird in U1 je eine von sechs Aufgaben im Heft gerechnet.

import { wahl, mische, suche, Z, opt, auswahl, kind, sechs, H, FREI, E, t, zahl, luecken, lk, LK, wertetabelle, wbild, dbild, paarText, TAB, DS, EIN, WERT, URTEIL, gz,
  S, kp, ka, f7, Y7, kopf7, je7, propZahlen, yVon, nachweisProp, antiPaare, antiZahlen, antiTeiler, fehlerAnti, nachweisAnti, antiTabelle, A_STUECK, A_ARBEIT } from './7-6-zuordnungen.mjs';

const U1 = '7.6.4-U1', U2 = '7.6.4-U2';
const HEFT = 'Im Heft: Schreibe den umgekehrten Dreisatz als Tabelle mit Rechenpfeilen.';
const UEBER1 = ['bagger', 'maler', 'helfer', 'vorrat', 'schlauch', 'geschenk', 'zimmerleute'];
const xm = (z) => z.xm ?? 1000, ym = (z) => (z.y0 * z.x0) / xm(z);
const hilfeTab = (n, k, z) => H(n, 'Beim umgekehrten Dreisatz rechnest du rechts die Gegenrechnung.', 'Links steht „: 4“. Dann steht rechts „· 4“.', `Rechne zuerst ${Y7(k, z.y0)} · ${z.x0 / xm(z)}. Teile das Ergebnis dann durch ${z.x1 / xm(z)}.`);
const hilfeZahl = (n, k, z) => H(n, xm(z) === 1000 ? `Rechne zuerst auf ${k.kurz(1000)} zurück. Dabei wird der zweite Wert größer.` : `Rechne zuerst auf ${k.kurz(xm(z))} zurück. Dabei wird der zweite Wert größer.`, 'Links geteilt heißt rechts malgenommen.', `Rechne ${Y7(k, z.y0)} · ${z.x0 / xm(z)} und teile das Ergebnis durch ${z.x1 / xm(z)}.`);
const pfeile = (z) => [[`: ${z.x0 / xm(z)}`, `· ${z.x0 / xm(z)}`], [`· ${z.x1 / xm(z)}`, `: ${z.x1 / xm(z)}`]];
const bildTab = (k, z) => dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, z.y0)], [k.kurz(xm(z)), { luecke: 'a', einheit: k.ye }], [k.kurz(z.x1), { luecke: 'b', einheit: k.ye }]], pfeile(z));
const zahlen = (n, k, art) => (art === 'teiler' ? antiTeiler(k) : antiZahlen(k, n, { halbe: art === 'halb' }));

// Weder proportional noch antiproportional: Beispiele aus dem Alltag (neu in Klasse 7).
const KEINES = [
  { xn: 'Alter in Jahren', yn: 'Körpergröße in cm', paare: [[2, 88], [4, 104], [8, 128]], wer: 'Ein Kind wächst.', satz: (x, y) => `Mit ${x} Jahren ist das Kind ${y} cm groß.`, auf: (x) => `die Körpergröße mit ${x} Jahren`, fuer: (x) => `für ${x} Jahre`, e: 'cm', grund: 'Ein Kind wächst nicht jedes Jahr gleich viel.' },
  { xn: 'Anzahl Kinder', yn: 'Zeit für den Schulweg in min', paare: [[1, 20], [2, 20], [4, 20]], wer: 'Kinder gehen zusammen zur Schule.', satz: (x, y) => `${x === 1 ? '1 Kind braucht' : `${x} Kinder brauchen`} für den Schulweg ${y} Minuten.`, auf: (x) => `die Zeit für ${x} Kinder`, fuer: (x) => `für ${x} Kinder`, e: 'Minuten', grund: 'Der Schulweg dauert für jede Gruppe gleich lang.' },
  { xn: 'Zeit in h', yn: 'Preis in €', paare: [[1, 9], [2, 13], [4, 21]], wer: 'Ein Bootsverleih verlangt eine Grundgebühr.', satz: (x, y) => `${x} ${x === 1 ? 'Stunde kostet' : 'Stunden kosten'} ${y} €.`, auf: (x) => `den Preis für ${x} Stunden`, fuer: (x) => `für ${x} Stunden`, e: '€', grund: 'Im Preis steckt eine Grundgebühr.' },
  { xn: 'Anzahl Hemden', yn: 'Zeit zum Trocknen in h', paare: [[2, 3], [4, 3], [8, 3]], wer: 'Hemden trocknen an der Leine.', satz: (x, y) => `${x} Hemden trocknen in ${y} Stunden.`, auf: (x) => `die Zeit für ${x} Hemden`, fuer: (x) => `für ${x} Hemden`, e: 'Stunden', grund: 'Jedes Hemd trocknet für sich. Die Zeit bleibt gleich.' },
  { xn: 'Anzahl Musiker', yn: 'Dauer des Lieds in min', paare: [[2, 4], [4, 4], [8, 4]], wer: 'Die Burgkapelle spielt ein Lied.', satz: (x, y) => `${x} Musiker spielen das Lied in ${y} Minuten.`, auf: (x) => `die Dauer mit ${x} Musikern`, fuer: (x) => `für ${x} Musiker`, e: 'Minuten', grund: 'Das Lied dauert mit jeder Anzahl von Musikern gleich lang.' },
];
const ARTEN = { prop: 'proportional', anti: 'antiproportional', keines: 'keines von beiden' };

export function umgekehrt7() {
  // ================= U1: umgekehrter Dreisatz =================
  const tab = (n, namen, pf, art = 'eins') => () => { const k = ka(namen), z = zahlen(n, k, art);
    return antiTabelle(k, z, Z(S(n, k.bed, k.geg(z.x0, z.y0)), pf === 'luecke' ? 'Ergänze die Dreisatztabelle und die Rechenpfeile.' : 'Ergänze die Dreisatztabelle.'), pf, hilfeTab(n, k, z)); };
  const nurErgebnis = (n, namen, art, heft = false, mitBild = false) => () => { const k = ka(namen), z = zahlen(n, k, art);
    return zahl(Z(S(n, k.bed, k.geg(z.x0, z.y0)), heft ? HEFT : null, k.auf(z.x1)), z.y1, k.ye, fehlerAnti(z), hilfeZahl(n, k, z), { ...(mitBild ? { bild: bildTab(k, z) } : {}), nachweis: [nachweisAnti(k, z)] }, f7(k)); };
  const letzteZeile = (n, namen) => () => { const k = ka(namen), z = antiZahlen(k, n), o = (y) => `${k.kurz(z.x1)} → ${Y7(k, y)}`;
    return auswahl(Z(k.bed, k.geg(z.x0, z.y0), 'Die letzte Zeile der Dreisatztabelle fehlt.', 'Kreuze die passende Zuordnung an.'), [opt(o(z.y1), true), opt(o((ym(z) * z.x1) / 1000), false, 'anti-proportional-gerechnet'), opt(o(ym(z)), false, 'dreisatz-zwischenwert')],
      H(n, 'Der Rechenpfeil rechts zeigt die Gegenrechnung.', 'Links steht „· 6“. Dann steht rechts „: 6“.', `Rechne ${Y7(k, ym(z))} : ${z.x1 / 1000}.`), { bild: dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, z.y0)], [k.kurz(1000), Y7(k, ym(z))], [k.kurz(z.x1), { luecke: 'offen', einheit: k.ye }]], pfeile(z)), nachweis: [nachweisAnti(k, z)] }); };
  // Fehlersuche: wie beim Dreisatz gerechnet (rechts dieselbe Rechnung wie links).
  const fehlerTabelle = (n, namen) => () => { const k = ka(namen), z = suche(() => antiZahlen(k, n), (r) => (r.y0 * 1000) % r.x0 === 0 && ((r.y0 * 1000) / r.x0) % 500 === 0), a1 = z.x0 / 1000, a2 = z.x1 / 1000, kn = kind(), falschM = z.y0 / a1;
    return auswahl(Z(k.bed, `${kn} hat eine Dreisatztabelle ausgefüllt.`, 'Kreuze an, was falsch ist.'), [opt('Rechts fehlt die Gegenrechnung.', true), opt('In der ersten Zeile stehen die Werte in der falschen Spalte.', false), opt('Die Tabelle stimmt.', false, 'anti-proportional-gerechnet')],
      H(n, 'Die Zuordnung ist antiproportional. Rechts steht die Gegenrechnung.', 'Links steht „: 4“. Dann steht rechts „· 4“.', `Prüfe: Braucht ${k.kurz(1000)} weniger als ${k.kurz(z.x0)}?`), { bild: { ...dbild(kopf7(k), [[k.kurz(z.x0), Y7(k, z.y0)], [k.kurz(1000), Y7(k, falschM)], [k.kurz(z.x1), Y7(k, falschM * a2)]], [[`: ${a1}`, `: ${a1}`], [`· ${a2}`, `· ${a2}`]]), fehler: true },
        nachweis: [nachweisAnti(k, z, { hilf: true }), FREI('rechts wie beim Dreisatz gerechnet, ohne Gegenrechnung')] }); };
  // Der Wert für 1 als Antwort: beurteilen.
  const zwischenwert = (n, namen) => () => { const k = ka(namen), z = antiZahlen(k, n), kn = kind(), a1 = z.x0 / 1000;
    return auswahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)} ${kn} rechnet ${t(z.y0)} · ${a1} und antwortet: „Für ${k.kurz(z.x1)} sind es ${Y7(k, ym(z))}.“`, 'Beurteile die Antwort.'),
      [opt(`Falsch. ${Y7(k, ym(z))} ist der Wert für ${k.kurz(1000)}. Für ${k.kurz(z.x1)} sind es ${Y7(k, z.y1)}.`, true), opt(`Stimmt. ${t(z.y0)} · ${a1} ist ${t(ym(z))}.`, false, 'dreisatz-zwischenwert'), opt(`Falsch. Für ${k.kurz(z.x1)} sind es ${Y7(k, (ym(z) * z.x1) / 1000)}.`, false, 'anti-proportional-gerechnet'), opt('Stimmt. Der umgekehrte Dreisatz hat nur zwei Zeilen.', false, 'dreisatz-zwischenwert')],
      H(n, 'Auch der umgekehrte Dreisatz hat drei Zeilen. Die Rechnung endet erst in der dritten Zeile.', `Der Wert für ${k.kurz(1000)} ist ${Y7(k, ym(z))}. Teile ihn durch ${z.x1 / 1000}.`), { nachweis: [nachweisAnti(k, z, { hilf: true }), `${t(z.y0)} · ${a1} = ${t(ym(z))}`, URTEIL(false)] }); };
  // Rückwärts: Der erste Wert ist gesucht.
  const rueck = (n, namen, heft = false) => () => { const k = ka(namen), z = k.name === 'fahrt' ? antiTeiler(k) : antiZahlen(k, n);
    return zahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)}`, heft ? HEFT : null, k.rueck(z.y1)), z.x1, k.xe, [[(z.x0 * z.y1) / z.y0, 'anti-proportional-gerechnet'], [z.y1, 'schaubild-achsen-vertauscht'], [(z.x0 * z.y0) / 1000, 'dreisatz-zwischenwert']],
      H(n, `Diesmal ist der erste Wert gesucht. Das Produkt ${t(z.x0)} · ${t(z.y0)} bleibt gleich. Teile es durch den bekannten zweiten Wert.`), { nachweis: [nachweisAnti(k, z, { gesucht: 'x' })] }); };
  // Fahrzeit in Minuten (Einheiten angleichen).
  const minuten = (n) => () => { const s = wahl([60, 90, 120, 180, 240]), [v0, v1] = mische([40, 45, 60, 80, 90, 120]).slice(0, 2), t0 = (s * 60) / v0, t1 = (s * 60) / v1, kn = kind();
    if (t0 % 30 || t1 % 5 || t1 % 60 === 0 || t1 > 300) return null;
    return zahl(Z(`${kn} fährt mit dem Auto zu den Großeltern. Die Strecke bleibt gleich. Mit ${v0} km/h dauert die Fahrt ${t(E(t0 / 60))} ${t0 === 60 ? 'Stunde' : 'Stunden'}.`, `Berechne die Fahrzeit mit ${v1} km/h in Minuten.`), E(t1), 'min', [[E((t0 * v1) / v0), 'anti-proportional-gerechnet'], [E(t0), 'sach-schritt-vergessen'], [E(s), 'sach-frage-verfehlt']],
      H(n, 'Wandle die Fahrzeit zuerst in Minuten um. Rechne dann mit dem umgekehrten Dreisatz.', `${t(E(t0 / 60))} h sind ${t0} min. Das Produkt ${v0} · ${t0} bleibt gleich.`), { nachweis: [`${v0} · ${t0} = ${v0 * t0}`, `${v0 * t0} : ${v1} = ${t1}`, WERT(String(t1))] }); };
  // Zwei Schritte: Es kommen welche dazu oder fallen aus. Gefragt ist der Unterschied.
  const zweiSchritte = (namen) => () => { const k = ka(namen), z = suche(() => antiZahlen(k, 'E'), (r) => r.y0 % 1000 === 0 && r.y1 % 1000 === 0 && Math.abs(r.x1 - r.x0) <= 6000), d = (z.x1 - z.x0) / 1000, diff = Math.abs(z.y0 - z.y1);
    const wer = k.name === 'vorrat' ? 'Ritter' : k.xe, satz = d > 0 ? `Es kommen ${d} ${wer} dazu.` : `${-d} ${wer} fallen aus.`, wie = d > 0 ? (k.name === 'vorrat' ? 'früher der Vorrat dann aufgebraucht ist' : 'schneller die Arbeit dann fertig ist') : (k.name === 'vorrat' ? 'länger der Vorrat dann reicht' : 'länger die Arbeit dann dauert');
    if (Math.abs(d) < 2) return null;
    return zahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)} ${satz}`, `Berechne, wie viele ${k.ye} ${wie}.`), diff, k.ye, [[z.y1, 'sach-schritt-vergessen'], [Math.abs(z.y0 - (z.y0 * z.x1) / z.x0), 'anti-proportional-gerechnet'], [E(Math.abs(d)), 'prop-addiert']],
      H('E', `Berechne zuerst die neue Anzahl. Bestimme dann mit dem umgekehrten Dreisatz den neuen zweiten Wert und vergleiche ihn mit ${Y7(k, z.y0)}.`), { nachweis: [`${t(z.x0)} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${t(z.x1)}`, nachweisAnti(k, z, { zwischen: true, frei: true }), `${t(Math.max(z.y0, z.y1))} − ${t(Math.min(z.y0, z.y1))} = ${t(diff)}`, WERT(t(diff))] }); };
  // Fehlersuche als Urteil: wie beim Dreisatz gerechnet.
  const urteil = (n, namen) => () => { const k = ka(namen), z = suche(() => antiZahlen(k, n), (r) => r.x1 > r.x0 && ((r.y0 * r.x1) / r.x0) % 500 === 0), kn = kind(), falsch = (z.y0 * z.x1) / z.x0;
    return auswahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)} ${kn} rechnet für ${k.kurz(z.x1)} mit dem Dreisatz und erhält ${Y7(k, falsch)}.`, 'Beurteile die Rechnung.'),
      [opt(`Falsch. Die Zuordnung ist antiproportional. Richtig sind ${Y7(k, z.y1)}.`, true), opt('Stimmt. Zum größeren ersten Wert gehört ein größerer zweiter Wert.', false, 'anti-proportional-gerechnet'), opt(`Falsch. Richtig sind ${Y7(k, ym(z))}.`, false, 'dreisatz-zwischenwert'), opt(`Falsch. Richtig sind ${Y7(k, z.y0 + 1000)}, denn der Unterschied ist klein.`, false, 'prop-addiert')],
      H(n, 'Prüfe zuerst die Art der Zuordnung: Wird der zweite Wert größer oder kleiner, wenn der erste Wert wächst?'), { nachweis: [nachweisAnti(k, z, { hilf: true }), URTEIL(false)] }); };

  sechs(U1, 'F', [tab('F', A_STUECK, 'fest'), tab('F', ['geschenk', 'zimmerleute', 'maler'], 'fest'), tab('F', ['vorrat', 'schlauch'], 'fest'), letzteZeile('F', A_ARBEIT), tab('F', ['bagger', 'helfer', 'geschenk'], 'fest'), tab('F', ['zimmerleute', 'vorrat', 'maler'], 'fest')]);
  sechs(U1, 'G', [tab('G', A_STUECK, 'luecke'), tab('G', ['geschenk', 'zimmerleute'], 'luecke'), fehlerTabelle('G', A_ARBEIT), tab('G', ['vorrat', 'schlauch', 'maler'], 'luecke'), letzteZeile('G', ['vorrat', 'geschenk', 'zimmerleute']), nurErgebnis('G', UEBER1, 'eins', true, true)]);
  sechs(U1, 'M', [
    nurErgebnis('M', A_STUECK, 'halb'),
    // Tabelle über einen gemeinsamen Teiler.
    () => { const k = ka('bagger', 'helfer', 'schlauch', 'fahrt', 'zimmerleute'), z = antiTeiler(k);
      return antiTabelle(k, z, Z(`${k.bed} ${k.geg(z.x0, z.y0)}`, `Ergänze die Dreisatztabelle. Die mittlere Zeile rechnet auf ${k.kurz(z.xm)} zurück, einen gemeinsamen Teiler.`, 'Trage auch die Zahlen an den Rechenpfeilen ein.'), 'luecke', H('M', 'Der gemeinsame Teiler spart das Rechnen mit dem Wert für 1. Rechts steht trotzdem die Gegenrechnung.', `Rechne ${Y7(k, z.y0)} · ${z.x0 / z.xm} und teile das Ergebnis durch ${z.x1 / z.xm}.`)); },
    minuten('M'),
    zwischenwert('M', A_STUECK),
    nurErgebnis('M', ['fahrt', 'kanister', 'beet'], 'teiler'),
    nurErgebnis('M', ['geschenk', 'vorrat', 'zimmerleute'], 'halb', true),
  ]);
  sechs(U1, 'E', [rueck('E', ['bagger', 'maler', 'helfer', 'schlauch']), urteil('E', A_STUECK), zweiSchritte(['vorrat', 'bagger', 'helfer', 'zimmerleute']), rueck('E', ['fahrt', 'kanister', 'beet']), nurErgebnis('E', ['fahrt', 'geschenk', 'schlauch'], 'teiler', true), minuten('E')]);

  // ================= U2: entscheiden und rechnen =================
  const keinesPaare = (kx) => kx.paare.map(([x, y]) => [E(x), E(y)]);
  // Tabelle: Art der Zuordnung wählen. art: 'prop', 'anti', 'keines'.
  const tabArt = (n, art, namen) => () => { const k = art === 'prop' ? kp(namen ?? ['saft', 'kino', 'karren', 'tonne', 'drucker']) : art === 'anti' ? ka(namen ?? A_STUECK) : wahl(KEINES), j = art === 'prop' ? je7(k, n === 'F' ? 'F' : 'G') : 0;
    const paare = art === 'prop' ? (n === 'F' ? [1, 2, 4] : mische([2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b)).map((x) => [E(x), x * j]) : art === 'anti' ? (n === 'F' ? suche(() => { const p = wahl(k.k.F), x0 = wahl([1, 2, 3]); return [x0, 2 * x0, 4 * x0].map((x) => [E(x), E(p) / x]); }, (r) => r.every(([, y]) => y % 1000 === 0 && y >= 1000)) : antiPaare(k, n, 3).paare) : keinesPaare(k);
    const f = art === 'keines' ? t : f7(k), pt = paarText(paare, f), einfach = n === 'F' || n === 'G';
    const o = { prop: einfach ? 'Proportional.\nZum Doppelten gehört das Doppelte.' : 'Proportional. Die Wertepaare sind quotientengleich.', anti: einfach ? 'Antiproportional.\nZum Doppelten gehört die Hälfte.' : 'Antiproportional. Die Wertepaare sind produktgleich.', keines: einfach ? 'Keines von beiden.' : 'Keines von beiden. Weder das Produkt noch der Quotient bleibt gleich.' };
    return auswahl(Z('Prüfe die Zahlen in der Tabelle.', 'Entscheide.'), [opt(o.prop, art === 'prop', art === 'anti' ? 'anti-proportional-gerechnet' : art === 'keines' ? 'je-mehr-proportional' : undefined), opt(o.anti, art === 'anti', art === 'prop' ? 'prop-antiproportional-gerechnet' : undefined), opt(o.keines, art === 'keines')],
      H(n, einfach ? 'Vergleiche zwei Spalten: Was gehört zum Doppelten?' : 'Prüfe das Produkt und den Quotienten der Wertepaare.', 'Das Doppelte: proportional. Die Hälfte: antiproportional.', `Vergleiche die Spalten für ${pt[0][0]} und ${pt[1][0]}.`), { bild: wbild({ namen: [k.xn, k.yn], paare: pt }), nachweis: [EIN(pt, o)] }); };
  // Erst entscheiden, dann die Tabelle ergänzen (F).
  const tabRechnen = (art, namen) => () => { const k = art === 'prop' ? kp(namen) : ka(namen), j = art === 'prop' ? je7(k, 'F') : 0;
    const paare = art === 'prop' ? [2, 4, 8].map((x) => [E(x), x * j]) : suche(() => { const p = wahl(k.k.F), x0 = wahl([1, 2, 3]); return [x0, 2 * x0, 4 * x0].map((x) => [E(x), E(p) / x]); }, (r) => r.every(([, y]) => y % 1000 === 0 && y >= 1000));
    const f = f7(k), [x0, y0] = paare[0], falsch = (x) => (art === 'prop' ? [[(y0 * x0) / x, 'prop-antiproportional-gerechnet'], [y0 + (x - x0), 'prop-addiert']] : [[(y0 * x) / x0, 'anti-proportional-gerechnet'], [y0 - (x - x0), 'prop-addiert']]);
    if (art === 'prop' && paare.some(([, y]) => y > 500000 || (k.geld && y % 500))) return null;
    return wertetabelle(Z(k.bed, 'Entscheide zuerst: proportional oder antiproportional.', 'Ergänze die Tabelle.'), [k.xn, k.yn], paare.map(([x, y], i) => (i === 0 ? [t(x), f(y)] : [t(x), LK(`y${i}`, y, falsch(x), f)])),
      H('F', 'Überlege: Wird der zweite Wert größer oder kleiner?', 'Proportional: das Doppelte. Antiproportional: die Hälfte.', art === 'prop' ? `Rechne ${f(y0)} · 2.` : `Rechne ${f(y0)} : 2.`), { nachweis: [TAB(art)] }); };
  // Keines von beiden: Ein Kind rechnet trotzdem mit dem Dreisatz.
  const keinesUrteil = (n, mitBild = true) => () => { const kx = wahl(KEINES), kn = kind(), [[x0, y0], [x1, y1]] = kx.paare, falsch = (y0 * x1) / x0, einfach = n === 'F' || n === 'G';
    const optionen = einfach ? [opt('Falsch.\nDie Zuordnung ist nicht proportional.', true), opt('Stimmt.\nZum Doppelten gehört das Doppelte.', false, 'modell-ungeprueft'), opt(`Falsch.\nRichtig sind ${t(E(y0 / 2))} ${kx.e}.`, false, 'anti-proportional-gerechnet')]
      : [opt(`Falsch. Die Zuordnung ist weder proportional noch antiproportional. ${kx.grund}`, true), opt('Stimmt. Zum Doppelten gehört immer das Doppelte.', false, 'modell-ungeprueft'), opt(`Falsch. Die Zuordnung ist antiproportional. Richtig sind ${t(E(y0 / 2))} ${kx.e}.`, false, 'anti-proportional-gerechnet'), opt('Stimmt. Der Dreisatz passt zu jeder Zuordnung mit zwei Größen.', false, 'je-mehr-proportional')];
    if (falsch === y1) return null;
    return auswahl(Z(S(n, kx.wer, kx.satz(x0, y0)), einfach ? `${kn} rechnet ${kx.fuer(x1)}: „Das Doppelte, also ${falsch} ${kx.e}.“` : `${kn} bestimmt ${kx.auf(x1)} mit dem Dreisatz: „Das Doppelte, also ${falsch} ${kx.e}.“`, einfach ? 'Beurteile die Rechnung mit der Tabelle.' : 'Beurteile die Rechnung.'), optionen,
      H(n, 'Prüfe zuerst die Art der Zuordnung.', 'Der Dreisatz passt nur zu proportionalen Zuordnungen.', einfach ? `Lies in der Tabelle den Wert für ${x1} ab.` : 'Überlege, ob zum Doppelten wirklich das Doppelte gehört.'), { ...(mitBild ? { bild: wbild({ namen: [kx.xn, kx.yn], paare: kx.paare.map((p) => p.map(String)) }) } : {}), nachweis: [...(mitBild ? [EIN(kx.paare.map((p) => p.map(String)), null, { ist: 'keines' })] : [FREI(`Sachlogik: ${kx.grund}`)]), URTEIL(false)] }); };
  // Entscheiden und rechnen: Der Kontext sagt nicht, welche Art es ist.
  const rechne = (n, art, namen, opts = {}) => () => {
    if (art === 'prop') { const k = kp(namen), z = propZahlen(n, k, opts.art ?? 'eins'), y1 = yVon(z, z.x1);
      return zahl(Z(S(n, k.bed, k.geg(z.x0, yVon(z, z.x0))), n === 'G' ? 'Entscheide zuerst: proportional oder antiproportional.' : null, k.auf(z.x1)), y1, k.ye, [[(yVon(z, z.x0) * z.x0) / z.x1, 'prop-antiproportional-gerechnet'], [yVon(z, z.xm), 'dreisatz-zwischenwert'], [yVon(z, z.x0) + (z.x1 - z.x0), 'prop-addiert']],
        H(n, 'Überlege zuerst: Wird der zweite Wert größer oder kleiner?', 'Größer: Dreisatz. Kleiner: umgekehrter Dreisatz.', `Die Zuordnung ist proportional. Rechne zuerst auf ${k.kurz(z.xm)} zurück.`), { ...(n === 'G' ? { bild: wbild({ namen: [k.xn, k.yn], paare: paarText([[z.x0, yVon(z, z.x0)]], f7(k)) }) } : {}), nachweis: [nachweisProp(k, z)] }, f7(k)); }
    const k = ka(namen), z = zahlen(n, k, opts.art ?? 'eins');
    return zahl(Z(S(n, k.bed, k.geg(z.x0, z.y0)), n === 'G' ? 'Entscheide zuerst: proportional oder antiproportional.' : null, k.auf(z.x1)), z.y1, k.ye, fehlerAnti(z),
      H(n, 'Überlege zuerst: Wird der zweite Wert größer oder kleiner?', 'Größer: Dreisatz. Kleiner: umgekehrter Dreisatz.', `Die Zuordnung ist antiproportional. Rechne zuerst ${t(z.y0)} · ${z.x0 / xm(z)}.`), { ...(n === 'G' ? { bild: wbild({ namen: [k.xn, k.yn], paare: paarText([[z.x0, z.y0]], f7(k)) }) } : {}), nachweis: [nachweisAnti(k, z)] }, f7(k)); };
  // Situation: Art der Zuordnung wählen.
  const SITU = [['Anzahl der Brötchen → Preis\nJedes Brötchen kostet gleich viel.', 'prop'], ['Zeit → Wasser in der Regentonne\nDie Pumpe läuft gleichmäßig.', 'prop'], ['Anzahl der Karren → Anzahl der Steine\nJeder Karren bringt gleich viele Steine.', 'prop'], ['Benzin im Tank → Strecke\nDas Auto verbraucht gleichmäßig.', 'prop'],
    ['Anzahl der Pumpen → Zeit zum Leeren des Kellers\nAlle Pumpen sind gleich stark.', 'anti'], ['Anzahl der Gewinner → Gewinn je Person\nDer Gewinn wird gleichmäßig geteilt.', 'anti'], ['Länge eines Schritts → Anzahl der Schritte\nDie Strecke bleibt gleich.', 'anti'], ['Anzahl der Pferde → Tage für den Hafer\nJedes Pferd frisst jeden Tag gleich viel.', 'anti'],
    ['Alter eines Baums → Höhe des Baums', 'keines'], ['Anzahl der Hemden → Zeit zum Trocknen', 'keines'], ['Gewicht eines Briefs → Porto', 'keines'], ['Anzahl der Musiker → Dauer eines Lieds', 'keines'], ['Zeit → Preis im Parkhaus mit Grundgebühr', 'keines']];
  const situation = (n, art) => () => { const [text] = wahl(SITU.filter((s) => s[1] === art)), einfach = n === 'F' || n === 'G';
    return auswahl(Z(einfach ? text : text.replace('\n', ' '), 'Entscheide.'), [opt(einfach ? 'proportional' : 'proportional: Dreisatz', art === 'prop', art === 'anti' ? 'anti-proportional-gerechnet' : art === 'keines' ? 'je-mehr-proportional' : undefined), opt(einfach ? 'antiproportional' : 'antiproportional: umgekehrter Dreisatz', art === 'anti', art === 'prop' ? 'prop-antiproportional-gerechnet' : art === 'keines' ? 'je-weniger-antiproportional' : undefined), opt(einfach ? 'keines von beiden' : 'keines von beiden: kein Dreisatz', art === 'keines')],
      H(n, 'Stell dir das Doppelte vor.', 'Das Doppelte: proportional. Die Hälfte: antiproportional.', 'Überlege, was mit dem zweiten Wert bei doppeltem ersten Wert geschieht.'), { nachweis: [FREI(`Sachlogik: ${ARTEN[art]}`)] }); };
  // Beides in einer Situation: Helfer, Zeit und Menge.
  const gemischt = (n) => () => { const was = wahl([['Helfer', 'pflücken', 'kg Äpfel', 'pflücken'], ['Maurer', 'setzen', 'Steine', 'setzen'], ['Bäcker', 'backen', 'Brote', 'backen']]), a = wahl([2, 3, 4, 6]), h = wahl([4, 6, 8]), je = wahl([10, 15, 20, 25]), menge = a * h * je, f1 = wahl([2, 3]), a2 = wahl([2, 3, 4, 6, 8, 12].filter((x) => x !== a && (a * h) % x === 0 && (a * h) / x !== h));
    if (!a2) return null;
    const m1 = menge / f1 * 1, h1 = h / f1, hb = (a * h) / a2;
    if (!Number.isInteger(h1) || h1 === hb) return null;
    const zeilen = [`${a} ${was[0]} ${was[1]} in ${h1} Stunden {{a}} ${was[2]}.`, `${a2} ${was[0]} brauchen für ${gz(menge)} ${was[2]} {{b}} Stunden.`, ...(n === 'E' ? [`${2 * a} ${was[0]} ${was[1]} in ${h} Stunden {{c}} ${was[2]}.`] : [])];
    return luecken(Z(`${a} ${was[0]} ${was[1]} in ${h} Stunden ${gz(menge)} ${was[2]}. Alle arbeiten gleich schnell.`, 'Entscheide in jeder Zeile zwischen Dreisatz und umgekehrtem Dreisatz. Ergänze.', ...zeilen),
      { a: lk(E(m1), [[E(menge * f1), 'prop-antiproportional-gerechnet']]), b: lk(E(hb), [[E((h * a2) / a), 'anti-proportional-gerechnet']]), ...(n === 'E' ? { c: lk(E(2 * menge), [[E(menge / 2), 'prop-antiproportional-gerechnet']]) } : {}) },
      H(n, 'Prüfe in jeder Zeile, welche Größe sich ändert und welche gleich bleibt.', `Erste Zeile: gleiche Anzahl, weniger Zeit, also weniger ${was[2]}. Zweite Zeile: gleiche Menge, andere Anzahl, also der umgekehrte Dreisatz.`),
      { nachweis: [DS('prop', [String(h), String(menge)], String(h1), String(m1), { luecke: 'a', frei: true }), DS('anti', [String(a), String(h)], String(a2), String(hb), { luecke: 'b', frei: true }), ...(n === 'E' ? [DS('prop', [String(a), String(menge)], String(2 * a), String(2 * menge), { luecke: 'c', frei: true })] : [])] }); };
  // Zwei Schritte: umgekehrter Dreisatz, dann Kosten.
  const kosten = () => () => { const k = ka('bagger', 'maler', 'zimmerleute'), z = suche(() => antiZahlen(k, 'E'), (r) => r.y0 % 1000 === 0 && r.y1 % 1000 === 0), lohn = wahl(k.name === 'bagger' ? [300, 400, 500] : [30, 40, 50]), je = k.ye === 'h' ? 'Stunde' : 'Tag', a = z.x1 / 1000, y = z.y1 / 1000, summe = a * y * lohn;
    return zahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)} ${k.name === 'bagger' ? 'Ein Bagger' : k.name === 'maler' ? 'Ein Maler' : 'Ein Zimmermann'} kostet ${lohn} € je ${je}.`, `Berechne die Kosten, wenn ${k.kurz(z.x1)} die Arbeit erledigen.`), E(summe), '€', [[E(y * lohn), 'sach-schritt-vergessen'], [E(a * lohn), 'sach-schritt-vergessen'], [E((((z.y0 * z.x1) / z.x0) / 1000) * a * lohn), 'anti-proportional-gerechnet']],
      H('E', `Bestimme zuerst mit dem umgekehrten Dreisatz die Zeit für ${k.kurz(z.x1)}. Rechne dann: Anzahl mal Zeit mal Preis.`), { nachweis: [nachweisAnti(k, z, { zwischen: true }), `${a} · ${y} · ${lohn} € = ${summe} €`, WERT(String(summe))] }); };
  // Fehlersuche: Das Kind hat die falsche Art gewählt. Gesucht ist der richtige Wert.
  const falscheArt = () => () => { const k = ka(A_STUECK), z = suche(() => antiZahlen(k, 'E'), (r) => ((r.y0 * r.x1) / r.x0) % 500 === 0), kn = kind(), falsch = (z.y0 * z.x1) / z.x0;
    return zahl(Z(`${k.bed} ${k.geg(z.x0, z.y0)} ${kn} rechnet für ${k.kurz(z.x1)}: ${t(z.y0)} : ${t(z.x0)} · ${t(z.x1)} = ${t(falsch)}.`, `Prüfe die Art der Zuordnung und bestimme den richtigen Wert für ${k.kurz(z.x1)}.`), z.y1, k.ye, [[falsch, 'anti-proportional-gerechnet'], [ym(z), 'dreisatz-zwischenwert']],
      H('E', 'Die Rechnung passt zu einer proportionalen Zuordnung. Prüfe, ob hier zum Doppelten wirklich das Doppelte gehört.'), { nachweis: [nachweisAnti(k, z)] }, f7(k)); };
  // Alle Situationen ankreuzen, zu denen der umgekehrte Dreisatz passt.
  const alleAnti = () => () => { const ja = mische(SITU.filter((s) => s[1] === 'anti')).slice(0, 2), nein = [...mische(SITU.filter((s) => s[1] === 'prop')).slice(0, 2), wahl(SITU.filter((s) => s[1] === 'keines'))];
    return auswahl(Z('Kreuze alle Zuordnungen an, zu denen der umgekehrte Dreisatz passt.'), mische([...ja, ...nein]).map(([text, art]) => opt(text.replace('\n', ' '), art === 'anti', art === 'prop' ? 'prop-antiproportional-gerechnet' : art === 'keines' ? 'je-weniger-antiproportional' : undefined)),
      H('E', 'Der umgekehrte Dreisatz passt nur zu antiproportionalen Zuordnungen: Eine feste Gesamtgröße wird aufgeteilt.'), { mehrfach: true, nachweis: [FREI('Sachlogik: Eine feste Gesamtgröße wird aufgeteilt (Produkt bleibt gleich)')] }); };

  sechs(U2, 'F', [tabArt('F', 'prop'), tabArt('F', 'anti'), tabArt('F', 'keines'), tabRechnen('prop', ['saft', 'karren', 'tonne', 'kino']), tabRechnen('anti', ['bagger', 'vorrat', 'helfer', 'schlauch']), keinesUrteil('F')]);
  sechs(U2, 'G', [rechne('G', 'prop', ['saft', 'kino', 'tomaten', 'tonne']), rechne('G', 'anti', A_STUECK), tabArt('G', 'keines'), situation('G', 'anti'), situation('G', 'prop'), keinesUrteil('G')]);
  sechs(U2, 'M', [rechne('M', 'anti', ['fahrt', 'kanister', 'beet'], { art: 'teiler' }), rechne('M', 'prop', ['zug', 'tonne', 'drucker', 'lohn'], { art: 'teiler' }), situation('M', 'keines'), gemischt('M'), keinesUrteil('M', false), tabArt('M', 'anti', ['geschenk', 'beet', 'fahrt'])]);
  sechs(U2, 'E', [gemischt('E'), falscheArt(), keinesUrteil('E', false), kosten(), alleAnti(), rechne('E', 'prop', ['tomaten', 'trauben', 'stoff'], { art: 'halb' })]);
}
