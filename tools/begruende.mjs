// Version 0.91 (Audit, „Stimmt.“-Antworten): Eine richtige Antwort, die nur „Stimmt.“ oder „Falsch.“ heißt, bekommt einen kurzen Grund.
// Der Grund kommt aus dem Nachweis der Aufgabe: die geprüfte Behauptung, die Umformung, die Rechnung oder die abgelesenen Werte.
const NACKT = /^(Stimmt|Falsch|Stimmt nicht)\.$/;

export function grundAus(a) {
  const n = a.nachweis ?? [];
  const u = n.find((x) => x?.art === 'urteil');
  if (u?.behauptung && u.stimmt) return `${u.behauptung}.`;
  const um = n.find((x) => x?.art === 'umformung');
  if (um) return `${um.von} = ${um.nach}.`;
  const ab = n.filter((x) => x?.art === 'ablesen');
  if (ab.length) return `Im Diagramm: ${ab.map((x) => `${x.name} ${x.wert}`).join(', ')}.`;
  const rechnung = n.filter((x) => typeof x === 'string' && x.includes('=')).at(-1);
  if (rechnung && u?.stimmt) return `${rechnung}.`;
  if (u?.groesse && u.stimmt) return `Die Einheit ${u.groesse.split(' ').at(-1)} passt zu dieser Größe.`;
  return null;
}

// Ergänzt den Grund. Findet sich keiner, kommt die Aufgabe in die Liste `offen`.
// Abgelesene Werte verraten nichts: Sie stehen dann bei jeder nackten Antwort, damit die richtige nicht als einzige länger ist.
export function begruende(a, offen) {
  const opts = a.optionen ?? [];
  if (!opts.some((o) => o.richtig && NACKT.test(o.text.trim()))) return;
  const grund = grundAus(a), daten = grund?.startsWith('Im Diagramm');
  if (!grund) { offen.push(a.id); return; }
  const trenner = ['F', 'G'].includes(a.niveau) ? '\n' : ' ';
  for (const o of opts) if (NACKT.test(o.text.trim()) && (o.richtig || daten)) o.text = `${o.text.trim()}${trenner}${grund}`;
}

// Version 0.91 (Audit L129): Mehrschrittige Purpur-Aufgaben bekommen neben dem Tipp einen Lösungsschritt: den ersten Rechenschritt aus dem Nachweis.
// Er geht nicht von selbst auf (ADR 0015), das Kind deckt ihn selbst auf.
// Der erste Schritt nimmt nur Zahlen, die in der Aufgabe stehen (oder Stufenzahlen wie 10, 100, 1000).
const ZAHLEN = (s) => (String(s).replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?/g) ?? []);
const STUFEN = new Set(['1', '2', '10', '100', '1000', '60', '24', '360', '180']);
export function ersterSchritt(a) {
  if (a.niveau !== 'E' || a.hilfen?.loesungsschritt || !['zahl', 'groesse', 'bruch', 'dezimal'].includes(a.format)) return;
  const schritte = (a.nachweis ?? []).filter((x) => typeof x === 'string' && x.includes('=') && /\d/.test(x));
  if (schritte.length < 2) return;
  const { hilfen, nachweis, id, lernziel, ...rest } = a, inAufgabe = new Set(ZAHLEN(JSON.stringify(rest)));
  if (!ZAHLEN(schritte[0].split('=')[0]).every((z) => inAufgabe.has(z) || STUFEN.has(z))) return;
  a.hilfen = { ...(a.hilfen ?? {}), loesungsschritt: `Erster Schritt: ${schritte[0]}.`, ersterSchritt: true };
}
// Steht derselbe erste Schritt bei drei oder mehr Aufgaben, verrät er zu viel: Dann bleibt er weg.
export function entdoppleSchritte(aufgaben) {
  const je = new Map();
  for (const a of aufgaben) if (a.hilfen?.ersterSchritt) je.set(a.hilfen.loesungsschritt, [...(je.get(a.hilfen.loesungsschritt) ?? []), a]);
  for (const a of aufgaben) {
    if (!a.hilfen?.ersterSchritt) continue;
    const { ersterSchritt: _, ...h } = a.hilfen;
    if (je.get(h.loesungsschritt).length >= 3) delete h.loesungsschritt;
    a.hilfen = h;
  }
}
