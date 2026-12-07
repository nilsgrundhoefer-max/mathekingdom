// Strecken mit Überstrich in Klasse 9 (ADR 0105), wie in Klasse 10 (ADR 0086): Ab M steht eine Strecke wie in der Prüfung mit einem
// durchgehenden Strich über beiden Buchstaben. Im Text steht nach jedem Zeichen der Strecke U+0305 („A̅B̅“, „A̅′̅B̅′̅“); die App zeichnet
// daraus einen Strich über die ganze Strecke (mitPeriode in src/schueler/dom.js). F und G bleiben ohne Strich.
// Den Strich bekommen Strecken und Streckenlängen in Auftrag, Antworten, Lücken, Hilfen und Lösungsweg. Keinen Strich bekommen Figurnamen
// („Dreieck KLM“), Winkel („∢ABC“), Punkte, Geraden („die Geraden AC und BD“) und alles im Bild. In Ausklapplisten (Zuordnen rechts) kann die App keinen durchgehenden
// Strich zeichnen: Dort darf keine Strecke stehen.
// Die Erzeuger schreiben Strecken ohne Strich; setzeUeberstrich setzt ihn am Ende von tools/erzeuge-klasse-9.mjs. Die Fachprüfer sehen
// die Aufgabe ohne Strich (ohneUeberstrich), die Regel selbst prüft ueberstrichMaengel.

export const UEBER = '̅';
// Kapitel mit Strecken: Ähnlichkeit, Pythagoras, Kreis, Zylinder und Pyramide.
export const mitStrecken9 = (lernziel) => /^9\.[3467]\./.test(lernziel ?? '');
// Zwei Großbuchstaben, jeder vielleicht mit Strich (′), allein stehend. „WW“ ist der Ähnlichkeitssatz, keine Strecke.
const STRECKE = /(?<![A-Za-zÄÖÜäöüß0-9_̅′])([A-Z])(′?)([A-Z])(′?)(?![A-Za-zÄÖÜäöüß0-9_̅′])/g;
const KEINE = new Set(['WW']);
// Felder, die keine Schülertexte sind, und Teile, die nicht als Text gezeichnet werden.
const NICHT = new Set(['id', 'lernziel', 'niveau', 'format', 'kompetenz', 'fehlvorstellung', 'bild', 'nachweis']);

// Eine Gerade durch zwei Punkte („die Geraden AC und BD“) ist keine Strecke und bleibt ohne Strich.
const GERADE = /Geraden? [A-Z]′?[A-Z]′?(?: (?:und|oder) [A-Z]′?[A-Z]′?)?/g;
const strich = (t) => [...t].map((z) => z + UEBER).join('');
const aufGerade = (text) => { const frei = new Set(); for (const g of text.matchAll(GERADE)) for (let i = g.index; i < g.index + g[0].length; i++) frei.add(i); return frei; };
const istStrecke = (x, frei) => !KEINE.has(x[1] + x[3]) && !frei.has(x.index);
export const mitStrich = (text) => { const frei = aufGerade(text); return text.replace(STRECKE, (...x) => { const [ganz, p, s, q, r, i] = x; return istStrecke(Object.assign([ganz, p, s, q, r], { index: i }), frei) ? strich(p + s) + strich(q + r) : ganz; }); };
const strecken = (t) => { const frei = aufGerade(t); return [...t.matchAll(STRECKE)].filter((x) => istStrecke(x, frei)).map((x) => x[0]); };
export const ohneUeberstrich = (wert) => (typeof wert === 'string' ? wert.replaceAll(UEBER, '')
  : Array.isArray(wert) ? wert.map(ohneUeberstrich)
    : wert && typeof wert === 'object' ? Object.fromEntries(Object.entries(wert).map(([k, v]) => [k, ohneUeberstrich(v)])) : wert);

function ueberall(wert, f, schluessel = '') {
  if (NICHT.has(schluessel)) return wert;
  if (typeof wert === 'string') return f(wert, schluessel);
  if (Array.isArray(wert)) return wert.map((x) => ueberall(x, f, schluessel));
  if (wert && typeof wert === 'object') { for (const k of Object.keys(wert)) wert[k] = ueberall(wert[k], f, k); return wert; }
  return wert;
}

// Setzt den Strich in allen Aufgaben auf M und E der Kapitel mit Strecken. Zuordnen rechts bleibt ohne (Ausklappliste).
export function setzeUeberstrich(aufgaben) {
  for (const a of aufgaben) {
    if (!mitStrecken9(a.lernziel) || !['M', 'E'].includes(a.niveau)) continue;
    for (const k of Object.keys(a)) {
      if (k === 'paare') { a.paare = a.paare.map((p) => ({ ...p, links: mitStrich(p.links) })); continue; }
      if (k === 'reihenfolge') continue;
      a[k] = ueberall(a[k], mitStrich, k);
    }
  }
}

// Die Regel: M und E ohne Strecke ohne Strich, F und G ohne Strich, nie ein Strich im Bild oder in einer Ausklappliste.
export function ueberstrichMaengel(a) {
  if (!mitStrecken9(a.lernziel)) return [];
  const m = [], texte = [];
  ueberall(structuredClone(a), (t, k) => { texte.push([k, t]); return t; });
  const roh = strecken;
  if (['F', 'G'].includes(a.niveau)) {
    if (texte.some(([, t]) => t.includes(UEBER))) m.push('Strecken mit Überstrich gibt es erst ab M');
  } else {
    const ohne = [...new Set(texte.filter(([k]) => k !== 'rechts').flatMap(([, t]) => roh(t)))];
    if (ohne.length) m.push(`ab M steht jede Strecke mit Überstrich: ${ohne.join(', ')}`);
    const liste = [...(a.paare ?? []).map((p) => p.rechts), ...(a.reihenfolge ?? [])];
    if (liste.some((t) => roh(t).length || t.includes(UEBER))) m.push('eine Strecke steht in einer Ausklappliste; dort geht kein durchgehender Strich');
  }
  if (a.bild && JSON.stringify(a.bild).includes(UEBER)) m.push('im Bild steht keine Strecke mit Überstrich');
  return m;
}
