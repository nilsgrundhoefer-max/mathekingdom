// Prüfungen für Klasse 8, Kapitel 2 „Umfang und Flächeninhalt“ (ADR 0069).
// Das Kapitel nutzt das Bildmodell „vieleck“ und die Nachweise aus Klasse 6 Kapitel 10 (tools/pruefe-flaechen6.mjs): Der Prüfer misst
// jede Figur im Bild selbst aus und rechnet die Formeln nach. Anders als dort gibt es Aufgaben auf allen vier Stufen, Formeln mit
// Hochzahl und Bruchstrich, den Umfang bei jeder Figur, Drachenviereck und Raute und das Koordinatensystem.
// Terme und Gleichungen (Stufe E: Seiten als Terme, Formeln umstellen) prüft tools/pruefe-terme8.mjs wie in Kapitel 1.
// tools/pruefe-pool.mjs ruft pruefeFlaechen8Aufgabe für jede Aufgabe mit einem Lernziel 8.2.… auf.

import { pruefeFlaechen6Aufgabe } from './pruefe-flaechen6.mjs';
import { pruefeTerm8Aufgabe } from './pruefe-terme8.mjs';

export const istFlaechen8Term = (a) => a.format === 'term' || a.format === 'gleichung';

// Sprache und Schreibweise (Fragerunde mit Nils, 2026-12-01).
function sprachMaengel(a) {
  const m = [], texte = [a.text, ...(a.optionen ?? []).map((o) => o.text), ...(a.paare ?? []).flatMap((p) => [p.links, p.rechts]), ...Object.values(a.hilfen ?? {})], alle = texte.join('\n');
  const stufe = 'FGME'.indexOf(a.niveau);
  if (/[A-Za-z] · [a-z] : 2|\) · h : 2/.test(alle)) m.push('Formeln mit Buchstaben stehen mit Bruchstrich ({g·h⁄2}), nicht mit „: 2“');
  if (/\bDrachen\b/.test(alle)) m.push('die Figur heißt Drachenviereck');
  if (stufe < 2 && /h_[abc]/.test(alle)) m.push('h_a, h_b und h_c stehen erst ab M');
  if (stufe < 2 && /\d (?:a|ha)(?![A-Za-zäöü²])/.test(alle)) m.push('a und ha kommen erst ab M vor');
  if (stufe === 0 && /\d,\d/.test(alle)) m.push('auf F wird mit ganzen Zahlen gerechnet');
  if (stufe < 3 && /Mittellinie/.test(alle)) m.push('die Mittellinie steht nur auf E');
  if (/Zeichne\b/.test(a.text)) m.push('Zeichenaufträge gibt es nicht');
  if (a.heftaufgabe && stufe < 2) m.push('Heftaufgaben stehen nur auf M und E');
  return m;
}

export function pruefeFlaechen8Aufgabe(a, fehlvorstellungen) {
  const m = istFlaechen8Term(a) ? pruefeTerm8Aufgabe(a, fehlvorstellungen).filter((x) => !x.startsWith('Trapez, Zinsen')) : pruefeFlaechen6Aufgabe(a, fehlvorstellungen, { stufen: true });
  if (istFlaechen8Term(a) && a.niveau !== 'E') m.push('Terme und Gleichungen gibt es in Kapitel 2 nur auf E');
  m.push(...sprachMaengel(a));
  return m;
}
