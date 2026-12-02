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
