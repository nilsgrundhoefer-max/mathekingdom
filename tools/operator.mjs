// Operator am Satzanfang (ADR 0045, Nachzug für die älteren Kapitel in ADR 0073).
// Die Kapitel 6.1, 6.2, 7.1 und 7.2 entstanden, bevor die Regel galt: Viele Aufträge sind dort Fragen („Wie viele Kästchen sind das?“).
// Dieser Schritt formt sie beim Erzeugen in Aufträge mit Operator um („Gib an, wie viele Kästchen das sind.“). Kennungen, Lösungen und
// Fehlerwerte bleiben, nur der Wortlaut ändert sich. Fragen in Zitaten („…“) bleiben Fragen.

// Sätze, die keine Regel sauber umformt. Schlüssel ist der Fragesatz, wie er im Text steht.
const FEST = new Map(Object.entries({
  'Welche?': 'Gib sie an.',
  'Mit welcher Zahl?': 'Gib die Zahl an.',
  'Was ist gegeben?': 'Kreuze an, was gegeben ist.',
  'Was gilt?': 'Kreuze an, was gilt.',
  'Was gilt für das Ergebnis?': 'Kreuze an, was für das Ergebnis gilt.',
  'Was gilt immer für das Produkt?': 'Kreuze an, was immer für das Produkt gilt.',
  'Was ist daran falsch?': 'Beschreibe, was daran falsch ist.',
  'Was bedeutet der Kontostand?': 'Kreuze an, was der Kontostand bedeutet.',
  'Was passiert mit der Anzahl der Portionen?': 'Kreuze an, was mit der Anzahl der Portionen passiert.',
  'Wer rechnet richtig?': 'Kreuze an, wer richtig rechnet.',
  'Wer bekommt mehr?': 'Kreuze an, wer mehr bekommt.',
  'Welcher Weg ist geschickt?': 'Kreuze den geschickten Weg an.',
  'Der wievielte Teilstrich nach der 0 ist dann der Strich am Pfeil?': 'Gib an, beim wievielten Teilstrich nach der 0 dann der Pfeil steht.',
  'Wie findest du den Anteil eines Kindes in einem Schritt?': 'Kreuze an, wie du den Anteil eines Kindes in einem Schritt findest.',
  'Welchen Wert hat der Doppelbruch?': 'Berechne den Wert des Doppelbruchs.',
  'Welche Koordinaten hat A?': 'Gib die Koordinaten von A an.',
  'Welche Koordinaten hat B?': 'Gib die Koordinaten von B an.',
  'Welche Koordinaten hat Q wirklich?': 'Gib die richtigen Koordinaten von Q an.',
  'Welche Koordinaten hat der Spiegelpunkt?': 'Gib die Koordinaten des Spiegelpunkts an.',
  'Welcher Punkt hat die Koordinaten (1|−2)?': 'Kreuze den Punkt mit den Koordinaten (1|−2) an.',
  'Wie heißen α und β zueinander?': 'Kreuze an, wie α und β zueinander heißen.',
  'Wie heißen γ und α′ zueinander?': 'Kreuze an, wie γ und α′ zueinander heißen.',
  'Warum darf Sara so rechnen?': 'Begründe, warum Sara so rechnen darf.',
  'Welche Ortslinie gehört zur Bedingung: „genau 3 cm von M entfernt“?': 'Kreuze die Ortslinie zur Bedingung „genau 3 cm von M entfernt“ an.',
  'Welche Ortslinie enthält alle Punkte C, für die das Dreieck ABC bei C einen rechten Winkel hat?': 'Kreuze die Ortslinie an, die alle Punkte C enthält, für die das Dreieck ABC bei C einen rechten Winkel hat.',
  'Von welcher Ecke geht die Höhe h_b aus, und auf welcher Seite steht sie senkrecht?': 'Kreuze an, von welcher Ecke die Höhe h_b ausgeht und auf welcher Seite sie senkrecht steht.',
  'Welcher Bruch gibt an, wie viel weiß geblieben ist?': 'Kreuze den Bruch an, der angibt, wie viel weiß geblieben ist.',
  'Mit welcher einen Zahl hättest du ihn gleich kürzen können?': 'Gib an, mit welcher einen Zahl du ihn gleich hättest kürzen können.',
  'Mit welcher einen Zahl hättest du ihn gleich erweitern können?': 'Gib an, mit welcher einen Zahl du ihn gleich hättest erweitern können.',
  'Wie viele ganze Zahlen haben einen Betrag, der kleiner als 12 ist?': 'Gib an, wie viele ganze Zahlen einen Betrag haben, der kleiner als 12 ist.',
  'Wie lang ist das Stück, das steil ist?': 'Berechne, wie lang das steile Stück ist.',
  'Für welche Zahlen x gilt |x| = 1,4?': 'Kreuze alle Zahlen x an, für die |x| = 1,4 gilt.',
  'Hat Jonas richtig gemessen?': 'Beurteile die Messung von Jonas.',
  'Kann man damit genau ein Dreieck zeichnen?': 'Ida sagt: „Damit kann man genau ein Dreieck zeichnen.“ Beurteile die Aussage.',
  'Warum ist das erlaubt?': 'Begründe, warum das erlaubt ist.',
}));

// Finite Verben, an denen die Frage nach dem Fragewort umgestellt wird (Verb ans Ende des Nebensatzes).
const VERB = new Set(`ist sind war waren hat haben hatte hatten gibt gab passt passen fehlt fehlen stimmt stimmen zeigt zeigen heißt heißen hieß
liegt liegen lag bleibt bleiben hält wird werden wurde wurden kannst kann können lässt lassen musst muss müssen braucht brauchst brauchen
trinken trinkt essen isst bekommt bekommen gehört gehören reicht reichen dauert dauern kommt kommen kommst erreichst erhältst erhält erhalten
teilst teilt verbraucht verbrauchen ändert ändern läuft laufen wandert trainiert macht machen geht gehen spielt wachsen wächst fällt fallen
herrscht gilt schneidet schneiden bilden bildet berechnest enthält enthalten passen besteht bestehen zeichnest liegst brauchen lohnt führt führen isst hättest wären wäre beträgt erkennst
war`.split(/\s+/).filter(Boolean));

const BERECHNE = /^(?:um |für |nach |in |bis )?wie (?:viel|viele|vielen|hoch|groß|lang|lange|kalt|warm|weit|schwer|oft|voll)\b/i;
// Zählen am Bild ist kein Rechnen.
const ZAEHLEN = /^wie viele (Teile|Felder|Kästchen|Abstände|Kreise|Sprünge|Schritte) /;
const RECHENFORMAT = new Set(['zahl', 'sachaufgabe', 'bruch', 'groesse', 'luecken', 'tabelle']);

const klein = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const ohneZitate = (s) => s.replace(/„[^“]*“/g, '„…“');

// Formt eine W-Frage in einen Nebensatz um: „Wie viele Kästchen sind das?“ → „wie viele Kästchen das sind“.
function nebensatz(frage) {
  const [kern, ...nach] = frage.replace(/\?$/, '').split(/(?=, (?:um|damit|dass|wenn) )/);
  const w = kern.split(' ');
  const i = w.findIndex((x, j) => j > 0 && VERB.has(x));
  if (i < 0) return null;
  const vorn = w.slice(0, i), verb = w[i], rest = w.slice(i + 1);
  // „musst du färben“ → „du färben musst“: Ein Infinitiv am Ende bleibt vor dem finiten Verb.
  return klein([...vorn, ...rest, verb].join(' ')) + nach.join('');
}

// Entscheidungsfrage: „Sind g und h parallel?“ → „Prüfe, ob g und h parallel sind.“
function obSatz(frage) {
  const w = frage.replace(/\?$/, '').split(' ');
  if (!/^(Ist|Sind|Stimmt|Stimmen|Gibt|Kann|Passt|Liegt|Hat|Haben)$/.test(w[0])) return null;
  return `Prüfe, ob ${[...w.slice(1), klein(w[0])].join(' ')}.`;
}

const ARTIKEL = { Welcher: ['den', 'en'], Welches: ['das', 'e'], Welche: ['die', 'e'] };

// Ein Fragesatz in seinem Zusammenhang → Auftrag. `kreuzeDanach`: Der nächste Satz ist „Kreuze an.“ oder „Kreuze alle an.“
function auftrag(frage, a, text) {
  const auswahl = a.format === 'auswahl' || a.format === 'zuordnen';
  const mehrfach = !!a.mehrfach;
  if (FEST.has(frage)) return FEST.get(frage);
  const zm = frage.match(/^(„[^“]*“) (Stimmt (?:das|die Gleichung)\?)$/);
  if (zm) return `${zm[1]} ${auftrag(zm[2], a, text)}`;
  if (frage === 'Stimmt das?' || frage === 'Stimmt er?' || frage === 'Stimmt die Gleichung?') {
    if (/rechnet:|rechnet so:|Rechnung:/.test(text)) return 'Beurteile die Rechnung.';
    if (/„[^“]*“|\b(?:sagt|behauptet|meint):/.test(text)) return frage === 'Stimmt die Gleichung?' ? 'Beurteile die Gleichung.' : 'Beurteile die Aussage.';
    if (/=/.test(text)) return 'Beurteile die Rechnung.';
    return frage === 'Stimmt er?' ? 'Prüfe, ob er stimmt.' : 'Prüfe, ob das stimmt.';
  }
  const ob = obSatz(frage);
  if (ob) return ob;
  // „Welche Gleichungen stimmen?“ → „Kreuze alle richtigen Gleichungen an.“, „Welcher Zähler fehlt?“ → „Ergänze den fehlenden Zähler.“
  let m = frage.match(/^(Welcher|Welches|Welche) (\S+) (stimmt|stimmen|passt|passen|fehlt|fehlen)\?$/);
  if (m) {
    const [, w, nomen, verb] = m, plural = /en$/.test(verb);
    const [art, end] = plural ? ['alle', 'en'] : ARTIKEL[w];
    if (/^fehl/.test(verb)) return `Ergänze ${plural ? 'die' : art} fehlend${plural ? 'en' : end} ${nomen}.`;
    const adj = /^stimm/.test(verb) ? 'richtig' : 'passend';
    if (nomen === 'Zeichen' && !auswahl) return 'Setze das passende Zeichen ein.';
    return auswahl ? `Kreuze ${art} ${adj}${end} ${nomen} an.` : `Gib ${art} ${adj}${end} ${nomen} an.`;
  }
  // Mehrfachauswahl mit Plural: „Welche Brüche sind gleichwertig zu 3⁄8?“ → „Kreuze alle Brüche an, die gleichwertig zu 3⁄8 sind.“
  m = frage.match(/^Welche (\S+) (sind|stimmen|liegen|lassen|haben|passen|ergeben|gibt) (.+)\?$/);
  // Auf F und G gibt es keine Relativsätze (einfache Sprache): dort „Kreuze an, welche …“.
  const einfach = a.niveau === 'F' || a.niveau === 'G';
  if (m && auswahl && mehrfach && !einfach && /[^s]en$|e$|n$|er$/.test(m[1]) && m[2] !== 'gibt') {
    const [, nomen, verb, rest] = m;
    return `Kreuze alle ${nomen} an, die ${rest} ${verb}.`;
  }
  m = frage.match(/^Welcher Anteil von (.+) (?:sind|ist) (.+)\?$/);
  if (m) return `Gib ${m[2]} als Anteil von ${m[1]} an.`;
  const ns = nebensatz(frage);
  if (!ns) return null;
  // Mehrfachauswahl mit Präposition: „Mit welchen Zahlen lässt sich 40⁄60 kürzen?“ → „Kreuze alle Zahlen an, mit denen sich 40⁄60 kürzen lässt.“
  m = ns.match(/^(mit|in|zu|für|bei|auf) welche[n]? (\S+) (.+)$/);
  if (m && auswahl && mehrfach && !einfach) {
    const nom = { Zahlbereichen: 'Zahlbereiche', Bildern: 'Bilder' }[m[2]] ?? m[2];
    return `Kreuze alle ${nom} an, ${m[1]} ${m[1] === 'für' ? 'die' : 'denen'} ${m[3]}.`;
  }
  if (/^warum\b/.test(ns)) return `Begründe, ${ns}.`;
  if (/^welchen fehler\b/.test(ns)) return `Beschreibe, ${ns}.`;
  if (/^(woran|wann)\b/.test(ns) && !auswahl) return `Beschreibe, ${ns}.`;
  if (auswahl) return `Kreuze ${mehrfach ? 'alle an' : 'an'}, ${ns}.`.replace('Kreuze alle an, welche', 'Kreuze an, welche');
  if (BERECHNE.test(ns) && RECHENFORMAT.has(a.format) && !ZAEHLEN.test(ns)) return `Berechne, ${ns}.`;
  return `Gib an, ${ns}.`;
}

// Zerlegt einen Text in Zeilen und Sätze, formt jeden Fragesatz um. Gibt null zurück, wenn ein Fragesatz offen bleibt.
export function stelleTextUm(text, a, offen = []) {
  const zeilen = text.split('\n');
  const neu = [];
  for (const zeile of zeilen) {
    // Satzgrenzen außerhalb von Zitaten. Kein Satzende: „der 11. Teilstrich“ (Ordnungszahl) und „1⁄2 : 3“ (Rechenzeichen).
    const teile = [];
    let anfang = 0, zitat = false;
    for (let i = 0; i < zeile.length; i++) {
      const c = zeile[i];
      if (c === '„') zitat = true;
      else if (c === '“') zitat = false;
      if (zitat || !/[.!?:]/.test(c) || !/\s/.test(zeile[i + 1] ?? ' ')) continue;
      if (c === ':' && (zeile[i - 1] === ' ' || /^„[^“]*“\?/.test(zeile.slice(i + 2)))) continue;
      if (c === '.' && /(?:^|\s)(?:der|die|das|den|dem|am|im|zum|beim|vom)\s\d+$/.test(zeile.slice(anfang, i))) continue;
      teile.push(zeile.slice(anfang, i + 1).trim());
      anfang = i + 1;
    }
    if (zeile.slice(anfang).trim()) teile.push(zeile.slice(anfang).trim());
    const aus = [];
    for (let i = 0; i < teile.length; i++) {
      const s = teile[i];
      if (!/\?$/.test(ohneZitate(s))) { aus.push(s); continue; }
      const r = auftrag(s, a, text);
      if (!r) { offen.push(s); aus.push(s); continue; }
      aus.push(r);
    }
    neu.push(aus.filter(Boolean).join(' '));
  }
  // „Kreuze an.“ oder „Kreuze alle an.“ direkt hinter einem neuen „Kreuze …“ ist doppelt.
  // „Kreuze an.“ und ähnliche Sätze hinter einem neuen „Kreuze …“ sind doppelt.
  let t = neu.join('\n');
  const DOPPELT = /(Kreuze [^]*?\.)([ \n]+)Kreuze (?:an|alle an|alle passenden an|die richtige Antwort an)\./;
  while (DOPPELT.test(t)) t = t.replace(DOPPELT, '$1');
  return t.replace(/ gegenüber liegt\b/g, ' gegenüberliegt').replace(/ hinein passen\b/g, ' hineinpassen');
}

const LUECKE = /\{\{\w+\}\}/g, HAT_LUECKE = /\{\{\w+\}\}/;
const OPERATOR_ANFANG = /^(Kreuze|Gib|Zähle|Färbe|Zeichne|Setze|Beurteile|Prüfe|Begründe|Ergänze|Bestimme|Berechne|Ordne|Tippe|Wähle|Markiere|Verbinde|Nenne|Schreibe|Trage|Entscheide|Vergleiche|Finde|Miss|Lies|Beschreibe|Erkläre|Notiere|Zeige|Runde|Wandle|Rechne|Dividiere|Untersuche|Erweitere|Kürze|Ermittle|Stelle|Addiere|Subtrahiere|Multipliziere|Überschlage|Verschiebe|Fasse|Vereinfache|Löse|Klammere|Fülle|Überprüfe|Kontrolliere|Teile|Nimm|Faktorisiere|Zerlege|Bringe|Mache|Konstruiere|Halbiere)\b/;

export function stelleAufgabeUm(a, offen = []) {
  if (typeof a.text === 'string') a.text = stelleTextUm(a.text, a, offen);
  for (const t of a.teile ?? []) if (typeof t.text === 'string') t.text = stelleTextUm(t.text, { ...a, ...t }, offen);
  // Lückentext ohne Auftrag: „Ergänze die fehlende Zahl.“ vor der ersten Zeile mit Lücke.
  const saetze = a.text.replace(/„[^“]*“/g, '.').split(/(?<=[.!?:])\s+|\n/).map((x) => x.trim()).filter(Boolean);
  if (!saetze.some((x) => OPERATOR_ANFANG.test(x))) {
    if (a.format === 'luecken') {
      const n = (a.text.match(LUECKE) ?? []).length;
      const z = a.text.split('\n');
      const i = Math.max(0, z.findIndex((x) => HAT_LUECKE.test(x)));
      z.splice(i, 0, n > 1 ? 'Ergänze die fehlenden Zahlen.' : 'Ergänze die fehlende Zahl.');
      a.text = z.join('\n');
    } else if (a.format === 'auswahl' && /…$/.test(a.text)) a.text = `Kreuze an, wie der Satz weitergeht.\n${a.text}`;
    else offen.push(`kein Operator: ${a.text}`);
  }
  return a;
}
