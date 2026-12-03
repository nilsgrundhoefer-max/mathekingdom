// Automatische Prüfungen aus dem Audit aus Schülersicht (Version 0.65):
// Schreibweise, Pronomen, Beispiel ungleich Aufgabe, Länge der richtigen Antwort, eigene Hinweise.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { beispielVerraet } from '../tools/werkzeug.mjs';

const lies = (n) => JSON.parse(readFileSync(new URL(`../aufgabenpool/klasse-${n}.json`, import.meta.url), 'utf8'));
const pools = [5, 6, 7, 8, 9, 10].map(lies);
const aufgaben = pools.flatMap((p) => p.aufgaben);

// Alle Texte einer Aufgabe, die ein Kind lesen kann (ohne Bilddaten und Nachweise).
const OHNE = new Set(['bild', 'nachweis', 'id', 'lernziel', 'format', 'kompetenz', 'gitter', 'luecke']);
function* texte(o, pfad = '') {
  if (typeof o === 'string') yield [pfad, o];
  else if (Array.isArray(o)) for (const v of o) yield* texte(v, pfad);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!OHNE.has(k)) yield* texte(v, `${pfad}.${k}`);
}
const zeige = (liste) => liste.slice(0, 12).join('\n');

test('Schreibweise: keine doppelten Wörter, doppelten Satzzeichen oder Leerzeichen vor Satzzeichen', () => {
  const muster = /\.\.(?!\.)|\.,|,,| {2}|(?<![\p{L}\d])(\p{L}{3,}) \1(?![\p{L}\d])|\s[.,;!]|\p{L}\s\?/u;
  const erlaubt = /\b(die die|der der|das das|sie sie)\b/i; // „Zahlen, die die …“ ist richtiges Deutsch
  const funde = [];
  for (const a of aufgaben) for (const [pfad, s] of texte(a)) {
    const m = s.match(muster);
    if (m && !erlaubt.test(m[0])) funde.push(`${a.id}${pfad}: ${s.slice(0, 120)}`);
  }
  for (const p of pools) for (const [code, f] of Object.entries(p.fehlvorstellungen)) for (const [k, s] of Object.entries(f)) {
    if (typeof s === 'string' && muster.test(s) && !erlaubt.test(s.match(muster)[0])) funde.push(`${code}.${k}: ${s}`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('Schreibweise: kein Unterstrich außer bei Indizes wie h_c, Gradzeichen ohne Leerzeichen', () => {
  const funde = [];
  for (const a of aufgaben) for (const [pfad, s] of texte(a)) {
    if (/_/.test(s.replace(/\{\{\w+\}\}/g, '')) && !/(?<![\p{L}\d])\p{L}_[\p{L}\d](?![\p{L}\d])/u.test(s)) funde.push(`${a.id}${pfad}: ${s.slice(0, 100)}`);
    if (/\d °(?![CF])/.test(s)) funde.push(`${a.id}${pfad}: ${s.slice(0, 100)}`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('Besitzwörter im selben Satz passen zum Vornamen („Lina … ihr“, „Tom … sein“)', () => {
  // Bewusst eng: „sie“ und „er“ stehen oft für Dinge („die Linie“, „der Balken“) und lassen sich nicht sicher prüfen.
  const W = ['Mia', 'Lena', 'Mara', 'Ida', 'Lina', 'Elif', 'Sara', 'Lisa', 'Jana', 'Eda', 'Lea', 'Paula'];
  const M = ['Tom', 'Ali', 'Ben', 'Jonas', 'Finn', 'Ole', 'Paul', 'Emre', 'Noah', 'Tarik', 'Max', 'Tim'];
  const satzMit = (namen, wort) => new RegExp(`(?<!\\p{L})(${namen.join('|')}) [^.!?„“\\n]*(?<!\\p{L})${wort}(?!\\p{L})`, 'u');
  const wSein = satzMit(W, 'seine?[mnrs]?'), mIhr = satzMit(M, 'ihre?[mnrs]?');
  const funde = [];
  for (const a of aufgaben) for (const [pfad, s] of texte(a)) {
    const namen = [...W, ...M].filter((n) => new RegExp(`(?<!\\p{L})${n}(?!\\p{L})`, 'u').test(s));
    if (namen.length !== 1) continue; // zwei Kinder im Satz: nicht eindeutig
    if (wSein.test(s) || mIhr.test(s)) funde.push(`${a.id}${pfad}: ${s.slice(0, 110)}`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('Das Beispiel rechnet nie die Aufgabe selbst vor', () => {
  const AUSNAHMEN = new Set(['6.3.8-K2-G-03']); // Beispiel zeigt nur einen Zwischenschritt
  const funde = aufgaben.filter((a) => a.hilfen?.beispiel && !AUSNAHMEN.has(a.id) && beispielVerraet(a, a.hilfen.beispiel)).map((a) => `${a.id}: ${a.hilfen.beispiel.slice(0, 100)}`);
  assert.equal(funde.length, 0, zeige(funde));
});

// „Die längste Antwort ist richtig“: Auswahlaufgabe mit genau einer richtigen Antwort,
// die deutlich länger ist als jede falsche. Je Kapitel darf das höchstens ein Drittel sein.
const laengsteRichtig = (a) => {
  if (a.format !== 'auswahl' || a.mehrfach) return null;
  const richtig = a.optionen.filter((o) => o.richtig);
  if (richtig.length !== 1) return null;
  const laengen = a.optionen.map((o) => o.text.length).sort((x, y) => x - y);
  if (laengen.at(-1) < 25) return null;
  const lr = richtig[0].text.length;
  return lr === laengen.at(-1) && lr >= 1.25 * laengen.at(-2);
};

test('Höchstens in einem Drittel der Auswahlaufgaben je Kapitel ist die längste Antwort die richtige', () => {
  const je = new Map();
  for (const a of aufgaben) {
    const f = laengsteRichtig(a);
    if (f === null) continue;
    const kap = a.id.split('.').slice(0, 2).join('.');
    const z = je.get(kap) ?? { alle: 0, lang: 0 };
    z.alle += 1; z.lang += f ? 1 : 0; je.set(kap, z);
  }
  const zuViel = [...je].filter(([, z]) => z.lang * 3 > z.alle).map(([kap, z]) => `Kapitel ${kap}: ${z.lang} von ${z.alle}`);
  assert.equal(zuViel.length, 0, zuViel.join('\n'));
});

test('Eigene Hinweise einer Aufgabe gehören zu einer Fehlvorstellung, die in der Aufgabe vorkommt', () => {
  const funde = [];
  for (const p of pools) for (const a of p.aufgaben) {
    if (!a.hinweise) continue;
    const codes = new Set(JSON.stringify(a).match(/"fehlvorstellung":"[^"]+"/g)?.map((s) => s.split('"')[3]) ?? []);
    for (const k of ['umgekehrt', 'sonst']) if (typeof a[k] === 'string') codes.add(a[k]);
    for (const code of Object.keys(a.hinweise)) {
      if (!p.fehlvorstellungen[code]) funde.push(`${a.id}: Hinweis für unbekannte Fehlvorstellung ${code}`);
      else if (!codes.has(code)) funde.push(`${a.id}: Hinweis für ${code}, kommt in der Aufgabe nicht vor`);
    }
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('Beim Ordnen gehört zur umgekehrten Reihenfolge eine bekannte Fehlvorstellung', () => {
  const funde = [];
  for (const p of pools) for (const a of p.aufgaben) {
    if (a.format === 'ordnen' && typeof a.umgekehrt === 'string' && !p.fehlvorstellungen[a.umgekehrt]) funde.push(`${a.id}: ${a.umgekehrt}`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

test('Rechenaufgaben mit „ungefähr“ nehmen eine gute Schätzung an, aber keine grobe', async () => {
  const L = await import('../src/schueler/logik.js');
  const a = aufgaben.find((x) => x.id === '5.2.4-S1-M-05');
  assert.ok(a.toleranz > 0 && /ungefähr/.test(a.text));
  const [x, y] = a.text.match(/\d+/g).map(Number);
  assert.equal(L.pruefeAntwort(a, String(a.loesung)).richtig, true);
  assert.equal(L.pruefeAntwort(a, String(Math.round(x / 10) * 10 * y)).richtig, true, 'eine Zahl gerundet');
  assert.equal(L.pruefeAntwort(a, String(x)).richtig, false, 'nur eine Reihe');
  assert.equal(L.pruefeAntwort(a, String(a.loesung * 2)).richtig, false);
});

// ---------- Version 0.80 (ADR 0067): zwei Prüfungen aus dem Audit aus Lehrersicht ----------
// 1. Die Zahlen eines Lösungsschritts kommen aus der Aufgabe. Geprüft werden Lösungsschritte mit einer Rechnung:
//    Ihre Zahlen müssen mit Zahlen der Aufgabe verwandt sein (gleich, ein Teil ihrer Ziffern, gerundet, verdoppelt
//    oder halbiert). Ein allgemeines Muster darf nur mit „zum Beispiel“ stehen.
const zahlenIn = (s) => (String(s).replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?/g) ?? []);
const alsZahl = (s) => Number(String(s).replace(',', '.'));
const FESTE_ZAHLEN = new Set([0, 1, 2, 4, 8, 16, 32, 64, 10, 100, 1000, 180, 90, 360, 60, 24, 12, 7, 365]);
const verwandt = (x, vonAufgabe) => {
  const v = alsZahl(x), ziffern = x.replace(',', '');
  if (FESTE_ZAHLEN.has(v)) return true;
  return vonAufgabe.some((t) => {
    const w = alsZahl(t), tz = t.replace(',', '');
    if (w === v || tz.includes(ziffern) || (tz.replace(/0+$/, '') !== '' && ziffern.replace(/0+$/, '') === tz.replace(/0+$/, ''))) return true;
    if ([10, 100, 1000, 10000, 100000].some((p) => [Math.round, Math.floor, Math.ceil].some((f) => f(w / p) * p === v))) return true;
    return Math.abs(w * 2 - v) < 1e-9 || Math.abs(w / 2 - v) < 1e-9;
  });
};
// Bewusste Ausnahmen: Der Lösungsschritt rechnet mit eigenen Probierzahlen oder Zwischenwerten.
const EIGENE_ZAHLEN = new Set(['5.3.1-K2-M-06', '5.4.4-P2-M-03', '6.2.1-A2-M-02']);
export function fremdeZahlen(a) {
  const ls = a.hilfen?.loesungsschritt;
  if (!ls || /zum Beispiel|z\. B\./.test(ls)) return null;
  const rechnungen = ls.match(/\(?[−-]?\d[\d\s,]*\)?(?:\s*[a-z]\b)?\s*[+−·:]\s*\(?[−-]?\d[\d\s,]*/g);
  if (!rechnungen) return null;
  const { hilfen, id, lernziel, nachweis, afb, niveau, ...rest } = a;
  const vonAufgabe = zahlenIn(JSON.stringify(rest));
  if (!vonAufgabe.length) return null;
  const operanden = [...new Set(rechnungen.flatMap(zahlenIn))];
  const fremd = operanden.filter((x) => !verwandt(x, vonAufgabe));
  return fremd.length === operanden.length || (fremd.length >= 2 && fremd.length * 2 >= operanden.length) ? fremd : null;
}
test('Lösungsschritt: Die Zahlen einer Rechnung kommen aus der Aufgabe', () => {
  const funde = aufgaben.filter((a) => !EIGENE_ZAHLEN.has(a.id)).map((a) => [a, fremdeZahlen(a)]).filter(([, f]) => f)
    .map(([a, f]) => `${a.id}: fremde Zahlen ${f.join(', ')} in „${a.hilfen.loesungsschritt}“`);
  assert.equal(funde.length, 0, zeige(funde));
});
test('Lösungsschritt: Ein ausgerechnetes Beispiel steht nicht wortgleich bei mehreren verschiedenen Aufgaben', () => {
  const je = new Map();
  for (const a of aufgaben) {
    const ls = a.hilfen?.loesungsschritt;
    if (!ls || !/=/.test(ls) || /zum Beispiel/.test(ls) || zahlenIn(ls).length < 4) continue;
    if (!je.has(ls)) je.set(ls, []);
    je.get(ls).push(a);
  }
  const funde = [...je].filter(([, l]) => l.length >= 3 && new Set(l.map((a) => zahlenIn(a.text ?? '').join('|'))).size > 1)
    .map(([ls, l]) => `${l.length} Aufgaben (${l.slice(0, 3).map((a) => a.id).join(', ')}): „${ls}“`);
  assert.equal(funde.length, 0, zeige(funde));
});

// 2. Eine Fehlvorstellung hängt nur an einer Antwort, die sie zeigen kann.
//    a) Jede Fehlvorstellung hat ihre Kapitel (tests/fehlvorstellung-bereiche.json). Taucht sie in einem neuen Kapitel
//       auf, schlägt der Test an: Dann den Katalogtext gegen die neue Aufgabe lesen und das Kapitel bewusst eintragen.
//    b) Für einige Fehlvorstellungen muss die Aufgabe selbst zum Text passen (Einheiten, Runden, Kreis, Maßstab).
const fvDer = (a) => {
  const s = new Set(JSON.stringify(a).match(/"fehlvorstellung":"[^"]+"/g)?.map((x) => x.split('"')[3]) ?? []);
  for (const k of ['umgekehrt', 'sonst']) if (typeof a[k] === 'string') s.add(a[k]);
  return s;
};
const BEREICHE = JSON.parse(readFileSync(new URL('./fehlvorstellung-bereiche.json', import.meta.url), 'utf8'));
const EINHEIT = /(?:\b(?:mm|cm|dm|m|km|g|kg|t|ml|l|min|h|s|ct|a|ha)\b|€|²|³|[Ll]iter|[Mm]inute|[Ss]tunde|[Ss]ekunde|[Mm]eter|[Gg]ramm|Tag|Woche)/;
const PASST_NUR_ZU = {
  umrechnungsrichtung: EINHEIT, umrechnungszahl: EINHEIT, 'einheiten-nicht-angeglichen': EINHEIT,
  'gestreckt-kein-winkel': /180|360|gestreckt|Vollwinkel/i,
  'falsch-gerundet': /rund|überschl|ungefähr|schätz/i, 'runden-fuenf-ab': /rund|überschl/i,
  'radius-durchmesser': /Radius|Durchmesser|[Kk]reis|\br\b|\bd\b/,
  'massstab-verkehrt': /Maßstab|Karte|Plan|Wirklichkeit|Modell|vergrößert|verkleinert/,
};
test('Fehlvorstellung: nur in Kapiteln, für die ihr Text geprüft ist', () => {
  const funde = [];
  for (const a of aufgaben) {
    const kap = a.lernziel.split('.').slice(0, 2).join('.');
    for (const f of fvDer(a)) if (!BEREICHE[f]?.includes(kap)) funde.push(`${a.id}: ${f} ist für Kapitel ${kap} nicht eingetragen`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});
test('Fehlvorstellung: Die Aufgabe passt zum Text der Fehlvorstellung', () => {
  const funde = [];
  for (const a of aufgaben) {
    const { hilfen, nachweis, ...rest } = a, text = JSON.stringify(rest);
    for (const f of fvDer(a)) if (PASST_NUR_ZU[f] && !PASST_NUR_ZU[f].test(text)) funde.push(`${a.id}: ${f} passt nicht zur Aufgabe „${(a.text ?? '').replace(/\n/g, ' ').slice(0, 70)}“`);
  }
  assert.equal(funde.length, 0, zeige(funde));
});

// Version 0.91 (Audit L155): Zwei Aufgaben eines Lernziels unterscheiden sich nicht nur im Namen des Kindes.
test('Keine Dubletten: Aufgaben eines Lernziels unterscheiden sich nicht nur im Namen', async () => {
  const { KINDER } = await import('../tools/werkzeug.mjs');
  const name = new RegExp(`\\b(${KINDER.join('|')})\\b`, 'g'), gruppen = new Map();
  for (const a of aufgaben) {
    const { id, niveau, afb, hilfen, nachweis, kompetenz, heft, ...rest } = a;
    if (rest.optionen) rest.optionen = rest.optionen.map((o) => JSON.stringify(o)).sort();
    const k = a.lernziel + JSON.stringify(rest).replace(name, 'N');
    gruppen.set(k, [...(gruppen.get(k) ?? []), id]);
  }
  const funde = [...gruppen.values()].filter((v) => v.length > 1).map((v) => v.join(' = '));
  assert.equal(funde.length, 0, zeige(funde));
});
