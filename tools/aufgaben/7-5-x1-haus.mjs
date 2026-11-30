// Aufgaben zu 7.5.X1 „Haus der Vierecke“ (Lernziel H1) nach ADR 0015 und ADR 0063.
// Grilling mit Nils (2026-11-30): Abstecher für alle Niveaustufen. F und G ergänzen Namen im Haus und Sätze „Jedes … ist auch ein …“,
// M entscheidet über Wenn-dann-Sätze, E wählt Gegenbeispiele und kehrt Sätze um. Ein Pfeil heißt „ist auch ein“.
import { sechs } from '../werkzeug.mjs';
import { wahl, mische, H, zahl, auswahl, opt, Z, kind, NAMEN, EIN, JEDES, FUER, AUCH, istAuch, figurenWahl, urteil } from './7-5-vierecke.mjs';

const H1 = '7.5.X1-H1';
const haus = (o = {}) => ({ art: 'viereckhaus', ...o });
const PFEILE = [['Quadrat', 'Rechteck'], ['Quadrat', 'Raute'], ['Rechteck', 'Parallelogramm'], ['Raute', 'Parallelogramm'], ['Raute', 'Drachenviereck'], ['Parallelogramm', 'Trapez']];
const PAARE = NAMEN.flatMap((x) => NAMEN.filter((y) => y !== x).map((y) => [x, y]));
const VOM = { Quadrat: 'vom Quadrat', Rechteck: 'vom Rechteck', Raute: 'von der Raute', Parallelogramm: 'vom Parallelogramm', Drachenviereck: 'vom Drachenviereck', Trapez: 'vom Trapez' };
const ZUM = { Quadrat: 'zum Quadrat', Rechteck: 'zum Rechteck', Raute: 'zur Raute', Parallelogramm: 'zum Parallelogramm', Drachenviereck: 'zum Drachenviereck', Trapez: 'zum Trapez' };
const gross = (t) => t[0].toUpperCase() + t.slice(1);
const KEIN = Object.fromEntries(Object.entries(EIN).map(([k, v]) => [k, `k${v}`]));
const jedes = (x, y) => `${JEDES[x]} ist auch ${EIN[y]}.`;
const wenn = (x, y) => `Wenn ein Viereck ${EIN[x]} ist, dann ist es auch ${EIN[y]}.`;
const imn = (x, wort, y) => `${gross(EIN[x])} ist ${wort} ${EIN[y]}.`;
const fvPaar = ([x, y]) => (istAuch(y, x) ? 'wenn-dann-umgekehrt' : 'viereck-eigenschaft');
// n Paare, davon `wahr` zutreffende. Falsche Paare sind bevorzugt Umkehrungen wahrer Sätze.
function ziehe(n, wahr) {
  const t = mische(PAARE.filter(([x, y]) => istAuch(x, y))).slice(0, wahr), um = mische(PAARE.filter(([x, y]) => !istAuch(x, y) && istAuch(y, x))), rest = mische(PAARE.filter(([x, y]) => !istAuch(x, y) && !istAuch(y, x)));
  const f = [...um.slice(0, Math.ceil((n - wahr) / 2)), ...rest].filter(([x, y]) => !t.some(([p, q]) => p === x && q === y)).slice(0, n - wahr);
  return mische([...t, ...f]);
}
const saetze = (n, wahr, bau) => ziehe(n, wahr).map((p) => opt(bau(...p), istAuch(...p), istAuch(...p) ? undefined : fvPaar(p)));
const hPfeil = (n) => H(n, 'Ein Pfeil heißt: „ist auch ein“. Folge den Pfeilen nur in Pfeilrichtung.', 'Vom Quadrat führt ein Pfeil zum Rechteck: Jedes Quadrat ist auch ein Rechteck.', 'Gegen die Pfeilrichtung stimmt der Satz nicht.');
// Was ist jedes … auch? Eine oder mehrere Antworten.
function auchWas(n, von, namen, text, mehrfach = false) {
  const ja = namen.map((x) => istAuch(von, x));
  return auswahl(text, namen.map((x, i) => opt(x, ja[i], ja[i] ? undefined : fvPaar([von, x]))), hPfeil(n), { ...(mehrfach ? { mehrfach: true } : {}), bild: haus(), nachweis: [{ art: 'haus', von }] });
}

export function hausDerVierecke() {
  sechs(H1, 'F', [
    () => { const feld = wahl(['Rechteck', 'Raute', 'Parallelogramm']);
      return auswahl(Z('Im Haus der Vierecke fehlt ein Name.', 'Kreuze den fehlenden Namen an.'), ['Rechteck', 'Raute', 'Parallelogramm'].map((x) => opt(x, x === feld, x === feld ? undefined : 'viereck-eigenschaft')), H('F', 'Schau, welche Namen schon im Haus stehen.', 'Unter dem Quadrat stehen Rechteck und Raute.', 'Der fehlende Name steht noch nicht im Haus.'), { bild: haus({ offen: [feld] }), nachweis: [{ art: 'haus', feld }] }); },
    () => { const [p, z] = wahl([[['Quadrat', 'Rechteck'], 'Raute'], [['Quadrat', 'Raute'], 'Rechteck'], [['Rechteck', 'Parallelogramm'], 'Raute'], [['Raute', 'Parallelogramm'], 'Rechteck'], [['Raute', 'Drachenviereck'], 'Rechteck']]);
      return auswahl(Z('Ein Pfeil ist hervorgehoben.', 'Kreuze den passenden Satz an.'), [opt(jedes(...p), true), opt(jedes(p[1], p[0]), false, 'wenn-dann-umgekehrt'), opt(jedes(p[1], z), false, 'viereck-eigenschaft')], hPfeil('F'), { bild: haus({ markiert: [p] }), nachweis: [{ art: 'haus', pfeil: p }] }); },
    () => { const feld = wahl(['Quadrat', 'Trapez', 'Drachenviereck']);
      return auswahl(Z('Im Haus der Vierecke fehlt ein Name.', 'Kreuze den fehlenden Namen an.'), ['Quadrat', 'Trapez', 'Drachenviereck'].map((x) => opt(x, x === feld, x === feld ? undefined : 'viereck-eigenschaft')), H('F', 'Schau, welche Namen schon im Haus stehen.', 'Ganz oben steht das Viereck mit den meisten besonderen Eigenschaften.', 'Der fehlende Name steht noch nicht im Haus.'), { bild: haus({ offen: [feld] }), nachweis: [{ art: 'haus', feld }] }); },
    () => { const [von, namen] = wahl([['Rechteck', ['Parallelogramm', 'Raute', 'Drachenviereck']], ['Raute', ['Drachenviereck', 'Rechteck', 'Quadrat']], ['Parallelogramm', ['Trapez', 'Rechteck', 'Raute']], ['Raute', ['Parallelogramm', 'Rechteck', 'Quadrat']]]);
      return auchWas('F', von, namen, Z('Schau ins Haus der Vierecke.', `Folge dem Pfeil ${VOM[von]} aus.`, `Kreuze an, was ${FUER[von]} auch ist.`)); },
    () => { const [von, namen] = wahl([['Raute', ['Parallelogramm', 'Drachenviereck', 'Rechteck']], ['Rechteck', ['Parallelogramm', 'Trapez', 'Raute']], ['Raute', ['Trapez', 'Quadrat', 'Drachenviereck']]]);
      return auchWas('F', von, namen, Z('Schau ins Haus der Vierecke.', `Folge allen Pfeilen ${VOM[von]} aus.`, `Kreuze alles an, was ${FUER[von]} auch ist.`), true); },
    () => { const k = kind(), p = wahl(PFEILE), um = wahl([true, false]), [x, y] = um ? [p[1], p[0]] : p;
      return urteil(Z(`${k} sagt: „${jedes(x, y)}“`, 'Schau auf den hervorgehobenen Pfeil.', 'Kreuze die richtige Antwort an.'), !um, `Stimmt. Der Pfeil zeigt ${VOM[x]} ${ZUM[y]}.`, `Falsch. Der Pfeil zeigt ${VOM[y]} ${ZUM[x]}. Nicht umgekehrt.`, 'wenn-dann-umgekehrt', hPfeil('F'), { bild: haus({ markiert: [p] }), nachweis: [{ art: 'haus', von: x, nach: y, stimmt: !um }] }); },
  ]);
  sechs(H1, 'G', [
    () => { const feld = wahl(NAMEN), namen = [feld, ...mische(NAMEN.filter((x) => x !== feld)).slice(0, 2)];
      return auswahl(Z('Im Haus der Vierecke fehlt ein Name.', 'Kreuze den fehlenden Namen an.'), namen.map((x) => opt(x, x === feld, x === feld ? undefined : 'viereck-eigenschaft')), H('G', 'Folge den Pfeilen zum leeren Feld und vom leeren Feld weg.', 'Das Feld zwischen Quadrat und Parallelogramm ist ein Rechteck oder eine Raute.', 'Der fehlende Name steht noch nicht im Haus.'), { bild: haus({ offen: [feld] }), nachweis: [{ art: 'haus', feld }] }); },
    () => auswahl(Z('Schau ins Haus der Vierecke.', 'Kreuze alle richtigen Sätze an.'), saetze(3, wahl([1, 2]), jedes), hPfeil('G'), { mehrfach: true, bild: haus(), nachweis: [{ art: 'haus' }] }),
    () => { const von = wahl(['Raute', 'Rechteck', 'Parallelogramm', 'Quadrat']), n = AUCH[von].length - 1;
      return zahl(Z('Schau ins Haus der Vierecke.', `Folge allen Pfeilen ${VOM[von]} aus.`, 'Zähle die Namen auf diesen Wegen.', 'Das Wort Viereck zählt nicht mit.'), n, [[n + 1, 'viereck-eigenschaft'], [n === 1 ? 2 : 1, 'sonderfall-uebersehen'], [n + 2, 'wenn-dann-umgekehrt']], hPfeil('G'), { bild: haus(), nachweis: [{ art: 'haus', von, anzahl: n }] }); },
    () => { const [von, namen] = wahl([['Parallelogramm', ['Trapez', 'Rechteck', 'Raute']], ['Rechteck', ['Trapez', 'Quadrat', 'Drachenviereck']], ['Raute', ['Trapez', 'Rechteck', 'Quadrat']]]);
      return auchWas('G', von, namen, Z(`Kreuze an, was ${FUER[von]} auch ist.`)); },
    () => { const [zu, namen] = wahl([['Parallelogramm', ['Rechteck', 'Raute', 'Trapez']], ['Drachenviereck', ['Raute', 'Quadrat', 'Rechteck']], ['Rechteck', ['Quadrat', 'Raute', 'Parallelogramm']], ['Parallelogramm', ['Quadrat', 'Drachenviereck', 'Raute']]]), ja = namen.map((x) => istAuch(x, zu));
      return auswahl(Z('Schau ins Haus der Vierecke.', `Von manchen Vierecken führt ein Weg ${ZUM[zu]}.`, 'Kreuze alle diese Vierecke an.'), namen.map((x, i) => opt(x, ja[i], ja[i] ? undefined : fvPaar([x, zu]))), H('G', `Suche alle Felder, von denen Pfeile ${ZUM[zu]} führen.`, 'Zum Parallelogramm führen Pfeile vom Rechteck und von der Raute.', 'Auch ein Weg über zwei Pfeile zählt.'), { mehrfach: true, bild: haus(), nachweis: [{ art: 'haus', zu }] }); },
    () => { const k = kind(), [x, y] = wahl([['Parallelogramm', 'Rechteck'], ['Raute', 'Drachenviereck'], ['Drachenviereck', 'Raute'], ['Rechteck', 'Trapez'], ['Trapez', 'Parallelogramm']]), ok = istAuch(x, y);
      return urteil(Z(`${k} sagt: „${jedes(x, y)}“`, 'Prüfe die Aussage ohne Bild.', 'Kreuze die richtige Antwort an.'), ok, `Stimmt. Im Haus der Vierecke führen die Pfeile ${VOM[x]} ${ZUM[y]}.`, ok ? `Falsch. ${gross(EIN[x])} sieht anders aus als ${EIN[y]}.` : `Falsch. Die Pfeile führen nur ${VOM[y]} ${ZUM[x]}.`, ok ? 'lage-prototyp' : 'wenn-dann-umgekehrt',
        H('G', 'Stelle dir das Haus der Vierecke vor.', 'Jedes Quadrat ist auch ein Rechteck. Aber nicht jedes Rechteck ist ein Quadrat.', `Prüfe: Hat ${FUER[x]} alle Eigenschaften, die ${EIN[y]} braucht?`), { nachweis: [{ art: 'haus', von: x, nach: y, stimmt: ok }] }); },
  ]);
  sechs(H1, 'M', [
    () => auswahl('Kreuze den wahren Wenn-dann-Satz an.', saetze(4, 1, wenn), H('M', 'Ein Wenn-dann-Satz ist wahr, wenn im Haus der Vierecke ein Weg in Pfeilrichtung von der Bedingung zur Folge führt.', 'Wenn ein Viereck ein Quadrat ist, dann ist es auch eine Raute.'), { nachweis: [{ art: 'haus' }] }),
    () => auswahl('Kreuze alle wahren Wenn-dann-Sätze an.', saetze(4, 2, wenn), H('M', 'Prüfe jeden Satz einzeln: Hat das erste Viereck immer alle Eigenschaften des zweiten?', 'Jede Raute hat zwei Paare gleich langer Nachbarseiten, sie ist also auch ein Drachenviereck.'), { mehrfach: true, nachweis: [{ art: 'haus' }] }),
    () => { const [x, y] = wahl(PAARE), ok = istAuch(x, y);
      return auswahl(`Ergänze den Satz „${gross(EIN[x])} ist … ${EIN[y]}“ mit immer, manchmal oder nie. Kreuze den richtigen Satz an.`, ['immer', 'manchmal', 'nie'].map((w) => opt(imn(x, w, y), (w === 'immer') === ok && w !== 'nie', (w === 'immer') === ok && w !== 'nie' ? undefined : w === 'nie' ? 'sonderfall-uebersehen' : w === 'immer' ? 'wenn-dann-umgekehrt' : 'sonderfall-uebersehen')),
        H('M', '„Manchmal“ heißt: Es gibt Vierecke, die beides sind, und solche, die es nicht sind.', 'Das Quadrat trägt alle sechs Namen. Deshalb passt „nie“ bei zwei Namen aus dem Haus nicht.'), { nachweis: [{ art: 'haus' }] }); },
    () => { const zu = wahl(['Parallelogramm', 'Drachenviereck', 'Trapez']), namen = mische(NAMEN.filter((x) => x !== zu)).slice(0, 4), ja = namen.map((x) => istAuch(x, zu));
      if (!ja.some(Boolean) || ja.every(Boolean)) return null;
      return auswahl(`Kreuze alle Vierecke an, die immer auch ${EIN[zu]} sind.`, namen.map((x, i) => opt(x, ja[i], ja[i] ? undefined : fvPaar([x, zu]))), H('M', `Suche im Haus der Vierecke alle Felder, von denen ein Weg ${ZUM[zu]} führt.`, 'Auch ein Weg über mehrere Pfeile zählt.'), { mehrfach: true, nachweis: [{ art: 'haus', zu }] }); },
    () => { const [x, y, keys, was, trifft] = wahl([
      ['Parallelogramm', 'Rechteck', ['parallelogramm', 'rechteck', 'quadrat'], 'Parallelogramm und nicht Rechteck', (e) => e.namen.includes('Parallelogramm') && !e.namen.includes('Rechteck')],
      ['Raute', 'Quadrat', ['raute', 'quadrat', 'quadratSchraeg'], 'Raute und nicht Quadrat', (e) => e.namen.includes('Raute') && !e.namen.includes('Quadrat')],
      ['Trapez', 'Parallelogramm', ['trapez', 'parallelogramm', 'rechteck'], 'Trapez und nicht Parallelogramm', (e) => e.namen.includes('Trapez') && !e.namen.includes('Parallelogramm')]]);
      return figurenWahl(`Der Satz „${jedes(x, y)}“ ist falsch. Kreuze das Gegenbeispiel an.`, keys, was, trifft, H('M', `Ein Gegenbeispiel ist ${EIN[x]}, das ${KEIN[y]} ist.`, 'Zwei der drei Figuren erfüllen den Satz. Sie sind keine Gegenbeispiele.'), { fv: () => 'wenn-dann-umgekehrt', extra: [{ art: 'haus', von: x, nach: y, stimmt: false }] }); },
    () => { const k = kind(), [x, y, ok, ja, nein, mehr] = wahl([
      ['Quadrat', 'Trapez', true, 'Stimmt. Ein Quadrat hat sogar zwei Paare paralleler Seiten. Für ein Trapez genügt eines.', 'Falsch. Ein Trapez hat nur ein Paar paralleler Seiten.', [['Falsch. Im Haus der Vierecke führt kein Pfeil direkt vom Quadrat zum Trapez.', 'sonderfall-uebersehen'], ['Stimmt. Jedes Trapez ist auch ein Quadrat.', 'wenn-dann-umgekehrt']]],
      ['Rechteck', 'Drachenviereck', false, 'Stimmt. Im Haus der Vierecke steht das Rechteck über dem Drachenviereck.', 'Falsch. Im Rechteck müssen benachbarte Seiten nicht gleich lang sein.', [['Stimmt. Jedes Rechteck hat Symmetrieachsen wie ein Drachenviereck.', 'diagonale-als-achse'], ['Falsch. Kein Rechteck ist ein Drachenviereck.', 'sonderfall-uebersehen']]],
      ['Raute', 'Trapez', true, 'Stimmt. Jede Raute ist ein Parallelogramm, und jedes Parallelogramm ist ein Trapez.', 'Falsch. Eine Raute hat vier gleich lange Seiten, ein Trapez nicht.', [['Falsch. Ein Trapez darf nur ein Paar paralleler Seiten haben.', 'sonderfall-uebersehen'], ['Stimmt. Jedes Trapez ist auch eine Raute.', 'wenn-dann-umgekehrt']]]]);
      return urteil(`${k} sagt: „${jedes(x, y)}“ Beurteile die Aussage. Kreuze die richtige Antwort an.`, ok, ja, nein, 'viereck-eigenschaft', H('M', 'Gehe im Haus der Vierecke Pfeil für Pfeil weiter.', 'Führt ein Weg in Pfeilrichtung vom ersten zum zweiten Viereck, stimmt der Satz.'), { mehr, nachweis: [{ art: 'haus', von: x, nach: y, stimmt: ok }] }); },
  ]);
  sechs(H1, 'E', [
    () => { const p = mische(PAARE).slice(0, 5), w = p.map(() => wahl(['immer', 'manchmal', 'nie'])), ja = p.map(([x, y], i) => (w[i] === 'immer' ? istAuch(x, y) : w[i] === 'manchmal' ? !istAuch(x, y) : false));
      if (!ja.some(Boolean) || ja.every(Boolean)) return null;
      return auswahl('Kreuze alle wahren Aussagen an.', p.map(([x, y], i) => opt(imn(x, w[i], y), ja[i], ja[i] ? undefined : w[i] === 'nie' ? 'sonderfall-uebersehen' : 'wenn-dann-umgekehrt')), H('E', 'Denke bei „nie“ an das Quadrat: Es trägt alle Namen aus dem Haus der Vierecke.'), { mehrfach: true, nachweis: [{ art: 'haus' }] }); },
    () => { const [x, y] = wahl(PAARE.filter((p) => istAuch(...p)));
      return auswahl(`Bilde die Umkehrung des Satzes „${wenn(x, y)}“ Kreuze sie an.`, [opt(wenn(y, x), true), opt(`Wenn ein Viereck ${KEIN[x]} ist, dann ist es auch ${KEIN[y]}.`, false, 'wenn-dann-umgekehrt'), opt(`Wenn ein Viereck ${EIN[x]} ist, dann ist es ${KEIN[y]}.`, false, 'wenn-dann-umgekehrt'), opt(jedes(x, y), false, 'wenn-dann-umgekehrt')],
        H('E', 'Bei der Umkehrung tauschen Bedingung und Folge die Plätze. Ob sie wahr ist, ist eine zweite Frage.'), { nachweis: [{ art: 'urteil', stimmt: true }] }); },
    () => { const [x, y] = wahl(PAARE), a = istAuch(x, y), b = istAuch(y, x), r = a ? 0 : b ? 1 : 2;
      return auswahl(`Untersuche den Satz „${wenn(x, y)}“ und seine Umkehrung. Kreuze die richtige Aussage an.`, ['Der Satz ist wahr, die Umkehrung ist falsch.', 'Der Satz ist falsch, die Umkehrung ist wahr.', 'Der Satz und die Umkehrung sind beide falsch.', 'Der Satz und die Umkehrung sind beide wahr.'].map((t, i) => opt(t, i === r, i === r ? undefined : 'wenn-dann-umgekehrt')),
        H('E', 'Prüfe beide Richtungen einzeln im Haus der Vierecke.'), { nachweis: [{ art: 'haus', von: x, nach: y, stimmt: a }, { art: 'haus', von: y, nach: x, stimmt: b }] }); },
    () => { const [x, y, keys, was, trifft] = wahl([
      ['Drachenviereck', 'Raute', ['drachen', 'raute', 'quadratSchraeg', 'drachenSchraeg'], 'Drachen und nicht Raute', (e) => e.namen.includes('Drachen') && !e.namen.includes('Raute')],
      ['Trapez', 'Parallelogramm', ['trapez', 'trapezRecht', 'parallelogramm', 'rechteck'], 'Trapez und nicht Parallelogramm', (e) => e.namen.includes('Trapez') && !e.namen.includes('Parallelogramm')],
      ['Parallelogramm', 'Raute', ['parallelogramm', 'rechteck', 'raute', 'quadrat'], 'Parallelogramm und nicht Raute', (e) => e.namen.includes('Parallelogramm') && !e.namen.includes('Raute')]]);
      return figurenWahl(`Widerlege den Satz „${jedes(x, y)}“ Kreuze alle Gegenbeispiele an.`, keys, was, trifft, H('E', 'Ein Gegenbeispiel erfüllt die Bedingung, aber nicht die Folge.'), { mehrfach: true, fv: () => 'wenn-dann-umgekehrt', extra: [{ art: 'haus', von: x, nach: y, stimmt: false }] }); },
    () => { const [x, z, namen] = wahl([['Quadrat', 'Parallelogramm', ['Rechteck', 'Raute', 'Drachenviereck', 'Trapez']], ['Quadrat', 'Trapez', ['Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck']], ['Raute', 'Trapez', ['Parallelogramm', 'Drachenviereck', 'Rechteck', 'Quadrat']]]), ja = namen.map((t) => istAuch(x, t) && istAuch(t, z));
      return auswahl(`Bestimme alle Namen, die in beide Lücken passen: „${JEDES[x]} ist auch ein(e) ▢, und jede(s) ▢ ist auch ${EIN[z]}.“ Kreuze sie an.`, namen.map((t, i) => opt(t, ja[i], ja[i] ? undefined : 'wenn-dann-umgekehrt')), H('E', 'Der gesuchte Name liegt im Haus der Vierecke auf einem Weg zwischen den beiden Vierecken.'), { mehrfach: true, nachweis: [{ art: 'haus', zwischen: [x, z] }] }); },
    () => { const k = kind(), [satz, nein, mehr] = wahl([
      ['Ein Drachenviereck ist nie ein Parallelogramm.', 'Falsch. Die Raute ist beides: Drachenviereck und Parallelogramm.', [['Stimmt. Im Haus der Vierecke führt kein Pfeil vom Drachenviereck zum Parallelogramm.', 'wenn-dann-umgekehrt'], ['Stimmt. Ein Drachenviereck hat keine parallelen Seiten.', 'sonderfall-uebersehen'], ['Falsch. Jedes Drachenviereck ist ein Parallelogramm.', 'wenn-dann-umgekehrt']]],
      ['Ein Rechteck ist nie eine Raute.', 'Falsch. Das Quadrat ist beides: Rechteck und Raute.', [['Stimmt. Im Haus der Vierecke führt kein Pfeil vom Rechteck zur Raute.', 'wenn-dann-umgekehrt'], ['Stimmt. Ein Rechteck hat verschieden lange Seiten.', 'sonderfall-uebersehen'], ['Falsch. Jedes Rechteck ist eine Raute.', 'wenn-dann-umgekehrt']]]]);
      return urteil(`${k} behauptet: „${satz}“ Beurteile die Behauptung. Kreuze die richtige Antwort an.`, false, mehr[0][0], nein, mehr[0][1], H('E', 'Suche ein Viereck, das beide Namen trägt.'), { mehr: mehr.slice(1) }); },
  ]);
}
