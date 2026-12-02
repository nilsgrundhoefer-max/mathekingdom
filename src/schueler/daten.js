// Klasse 6, Kapitel 8 „Daten auswerten und darstellen“ (ADR 0058): Prüfungen ohne Oberfläche.
// - Streifen färben: Je Farbe zählt nur die Anzahl der Kästchen, nicht wo sie liegen.
// - Datensatz erfinden: Das Kind tippt Zahlen ein; stimmen Anzahl und verlangte Kenngrößen, ist jede Lösung richtig.

// ---------- Kenngrößen (mit ganzen Zahlen in Zehnteln gerechnet, damit nichts ungenau wird) ----------
export const summe = (l) => l.reduce((x, y) => x + y, 0);
export const sortiert = (l) => [...l].sort((x, y) => x - y);
export function zentralwert(l) { const s = sortiert(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
export const spannweite = (l) => Math.max(...l) - Math.min(...l);
export const mittelwert = (l) => summe(l) / l.length;
// Klasse 8, Kapitel 7 (ADR 0077): Quartile. Bei ungerader Anzahl gehört der Zentralwert zu keiner Hälfte (Nils, 2026-12-02).
// Das untere Quartil ist der Zentralwert der unteren Hälfte, das obere der Zentralwert der oberen Hälfte.
export const haelften = (l) => { const s = sortiert(l), k = Math.floor(s.length / 2); return [s.slice(0, k), s.slice(s.length - k)]; };
export const unteresQuartil = (l) => zentralwert(haelften(l)[0]);
export const oberesQuartil = (l) => zentralwert(haelften(l)[1]);
export const quartilsabstand = (l) => oberesQuartil(l) - unteresQuartil(l);
// Modalwert: der Wert, der am häufigsten vorkommt. Gibt es mehrere, ist er nicht eindeutig (null).
export function modalwert(l) {
  const n = new Map(); for (const x of l) n.set(x, (n.get(x) ?? 0) + 1);
  const max = Math.max(...n.values()), oft = [...n].filter(([, k]) => k === max);
  return oft.length === 1 ? oft[0][0] : null;
}
// Die fünf Kenngrößen eines Boxplots: Minimum, unteres Quartil, Zentralwert, oberes Quartil, Maximum.
export const fuenfWerte = (l) => [Math.min(...l), unteresQuartil(l), zentralwert(l), oberesQuartil(l), Math.max(...l)];

// ---------- Streifen färben ----------
// Eingabe: je Kästchen die Nummer der Farbe oder „-“, durch Kommas getrennt.
export const leseStreifen = (text, n) => { const l = String(text ?? '').split(',').map((x) => (/^\d+$/.test(x.trim()) ? Number(x) : null)); return Array.from({ length: n }, (_, i) => l[i] ?? null); };
export const streifenAnzahlen = (auf, eingabe) => { const l = leseStreifen(eingabe, auf.streifen.kaestchen); return auf.farben.map((_, i) => l.filter((x) => x === i).length); };
export function pruefeStreifenFaerben(auf, eingabe) {
  const ist = streifenAnzahlen(auf, eingabe);
  if (auf.farben.every((f, i) => f.loesung === ist[i])) return { richtig: true, fehlvorstellung: null };
  const treffer = (auf.typischeFehler ?? []).find((f) => f.werte.every((w, i) => w === ist[i]));
  return { richtig: false, fehlvorstellung: treffer?.fehlvorstellung ?? null };
}
export const streifenFaerbenLoesung = (auf) => auf.farben.map((f) => `${f.name} ${f.loesung} Kästchen`).join(', ');

// ---------- Datensatz erfinden ----------
// datensatz: { anzahl, von, bis, mittelwert?, spannweite?, zentralwert?, minimum?, maximum?, modalwert?, unteresQuartil?, oberesQuartil? } mit natürlichen Zahlen.
// Der Modalwert muss eindeutig sein. Die Quartile gelten nach der Regel oben (Klasse 8, Kapitel 7).
export const DATENSATZ_BEDINGUNGEN = ['mittelwert', 'spannweite', 'zentralwert', 'minimum', 'maximum', 'modalwert', 'unteresQuartil', 'oberesQuartil'];
// Erkannte Fehler: Spannweite als größter Wert, Zentralwert statt Mittelwert.
const zahlAus = (x) => (/^\d+$/.test(String(x ?? '').trim()) ? Number(String(x).trim()) : null);
export function pruefeDatensatz(auf, eingabe) {
  const d = auf.datensatz, namen = Object.keys(auf.luecken), werte = namen.map((n) => zahlAus(eingabe?.[n]));
  if (werte.some((w) => w == null || w < d.von || w > d.bis)) return { richtig: false, fehlvorstellung: null };
  const ist = { mittelwert: mittelwert(werte), spannweite: spannweite(werte), zentralwert: zentralwert(werte), minimum: Math.min(...werte), maximum: Math.max(...werte),
    modalwert: modalwert(werte), unteresQuartil: unteresQuartil(werte), oberesQuartil: oberesQuartil(werte) };
  const passt = (k) => d[k] == null || ist[k] === d[k];
  if (DATENSATZ_BEDINGUNGEN.every(passt)) return { richtig: true, fehlvorstellung: null };
  if (d.spannweite != null && ist.spannweite !== d.spannweite && ist.maximum === d.spannweite) return { richtig: false, fehlvorstellung: 'spannweite-groesster-wert' };
  if (d.mittelwert != null && ist.mittelwert !== d.mittelwert && ist.zentralwert === d.mittelwert) return { richtig: false, fehlvorstellung: 'mittelwert-mitte' };
  return { richtig: false, fehlvorstellung: null };
}

// ---------- Boxplot zeichnen (Klasse 8, Kapitel 7, ADR 0077) ----------
// Aufgabe: { format: 'boxplot', skala: { von, bis, schritt, fein }, loesung: [min, uq, z, oq, max], typischeFehler: [{ werte, fehlvorstellung }] }.
// Eingabe im versteckten Feld „boxplot“: die fünf gesetzten Werte, durch Semikolons getrennt, „-“ für noch nicht gesetzt.
export const BOXPLOT_TEILE = ['Minimum', 'unteres Quartil', 'Zentralwert', 'oberes Quartil', 'Maximum'];
export const leseBoxplot = (text) => { const l = String(text ?? '').split(';').map((x) => (/^-?\d+(?:[.,]\d+)?$/.test(x.trim()) ? Number(x.trim().replace(',', '.')) : null)); return Array.from({ length: 5 }, (_, i) => l[i] ?? null); };
const gleichWert = (x, y) => x != null && y != null && Math.abs(x - y) < 1e-9;
export function pruefeBoxplot(auf, eingabe) {
  const ist = leseBoxplot(eingabe);
  if (auf.loesung.every((w, i) => gleichWert(w, ist[i]))) return { richtig: true, fehlvorstellung: null };
  const treffer = (auf.typischeFehler ?? []).find((f) => f.werte.every((w, i) => gleichWert(w, ist[i])));
  return { richtig: false, fehlvorstellung: treffer?.fehlvorstellung ?? null };
}
const komma = (x) => String(x).replace('.', ',');
export const boxplotLoesung = (auf) => auf.loesung.map((w, i) => `${BOXPLOT_TEILE[i]} ${komma(w)}`).join(', ');
