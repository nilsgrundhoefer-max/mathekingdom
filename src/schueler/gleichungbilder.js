// Klasse 7, Kapitel 4 „Gleichungen“ (ADR 0062): die Eingabe für Gleichungen und das Bild der Gleichungswaage.
// Grilling mit Nils, 2026-11-30:
// - Waage für F und G in 4.1 bis 4.3: links und rechts Säckchen mit x und Gewichte mit Zahlen, nur positive Zahlen. Säckchen mit x sind
//   gleich groß gezeichnet, wie schwer x ist, verrät das Bild nicht. Auf beiden Seiten dasselbe wegnehmen wird als durchgestrichen gezeigt.
// - Päckchen (Klammern): drei gleiche Päckchen mit je einem Säckchen x und einem Gewicht zeigen 3 · (x + 2).
// - Eingabe: „x steht für …“, eine Seite als Term, die Umformungskette oder „x = …“, die Probe und der Antwortsatz.
import { h, s } from './dom.js';
import { saeubereTerm } from './term.js';

const Z = (x) => Math.round(x * 100) / 100;
const LINIE = '#2f4f7f';

// ---------- Waage ----------
// b: { links: [Stück], rechts: [Stück], frage? } mit Stück = 'x' | Zahl | { weg: Stück } | { paket: Anzahl, inhalt: [Stück] }.
const istX = (st) => typeof st === 'string';
const gewichtBreite = (n) => Math.round(30 + 4 * String(n).length + Math.min(16, Math.sqrt(n) * 2.2));
const stueckBreite = (st) => (st?.paket ? st.inhalt.reduce((n, x) => n + stueckBreite(x) + 4, 10) : st?.weg != null ? stueckBreite(st.weg) : istX(st) ? 40 : gewichtBreite(st));
const seitenBreite = (liste) => liste.reduce((n, st) => n + stueckBreite(st) * (st?.paket ? st.paket : 1) + 6 * (st?.paket ? st.paket : 1), 0);
const stueckText = (st) => (st?.weg != null ? `${stueckText(st.weg)} (weggenommen)` : st?.paket ? `${st.paket} Päckchen mit je ${st.inhalt.map(stueckText).join(' und ')}` : istX(st) ? `Säckchen ${st}` : `Gewicht ${st}`);
export const waageText = (b) => `Waage im Gleichgewicht. Links: ${b.links.map(stueckText).join(', ')}. Rechts: ${b.rechts.map(stueckText).join(', ')}.`;
function zeichneStueck(st, x, yUnten, teile) {
  if (st?.weg != null) { const w = zeichneStueck(st.weg, x, yUnten, teile); teile.push(s('line', { x1: Z(x + 3), y1: yUnten - 4, x2: Z(x + w - 3), y2: yUnten - 34, class: 'wegstrich' })); return w; }
  if (st?.paket) {
    let breite = 0;
    for (let i = 0; i < st.paket; i++) {
      const w = stueckBreite(st);
      teile.push(s('rect', { x: Z(x + breite), y: yUnten - 52, width: Z(w), height: 52, rx: 6, class: 'paket' }));
      let ix = x + breite + 5;
      for (const inn of st.inhalt) ix += zeichneStueck(inn, ix, yUnten - 4, teile) + 4;
      breite += w + 6;
    }
    return breite - 6;
  }
  if (istX(st)) {
    teile.push(s('path', { d: `M${Z(x + 6)} ${yUnten} Q${Z(x)} ${yUnten - 16} ${Z(x + 10)} ${yUnten - 30} L${Z(x + 14)} ${yUnten - 38} H${Z(x + 26)} L${Z(x + 30)} ${yUnten - 30} Q${Z(x + 40)} ${yUnten - 16} ${Z(x + 34)} ${yUnten} Z`, class: 'saeckchen' }),
      s('text', { x: Z(x + 20), y: yUnten - 11, 'text-anchor': 'middle', class: 'stuecktext variable' }, st));
    return 40;
  }
  const w = gewichtBreite(st), ho = 30;
  teile.push(s('path', { d: `M${Z(x)} ${yUnten} L${Z(x + 5)} ${yUnten - ho} H${Z(x + w - 5)} L${Z(x + w)} ${yUnten} Z`, class: 'gewicht' }),
    s('text', { x: Z(x + w / 2), y: yUnten - 10, 'text-anchor': 'middle', class: 'stuecktext' }, String(st)));
  return w;
}
function waageBild(b) {
  const bl = seitenBreite(b.links), br = seitenBreite(b.rechts), schale = Math.max(150, bl + 24, br + 24);
  const B = 2 * schale + 70, mitte = B / 2, lx = schale / 2 + 12, rx = B - schale / 2 - 12, yBalken = 40, yS = 128, H = 178, teile = [];
  teile.push(s('path', { d: `M${Z(mitte - 40)} ${H - 6} H${Z(mitte + 40)} L${Z(mitte + 7)} ${yBalken} H${Z(mitte - 7)} Z`, class: 'staender' }),
    s('rect', { x: Z(lx - 10), y: yBalken - 5, width: Z(rx - lx + 20), height: 10, rx: 4, class: 'balken' }),
    s('circle', { cx: Z(mitte), cy: yBalken, r: 7, class: 'drehpunkt' }));
  for (const x of [lx, rx]) teile.push(s('line', { x1: Z(x), y1: yBalken, x2: Z(x), y2: yS, class: 'gehaenge' }),
    s('path', { d: `M${Z(x - schale / 2)} ${yS} H${Z(x + schale / 2)} L${Z(x + schale / 2 - 16)} ${yS + 12} H${Z(x - schale / 2 + 16)} Z`, class: 'schale' }));
  for (const [liste, cx, breite] of [[b.links, lx, bl], [b.rechts, rx, br]]) {
    let x = cx - breite / 2 + 3;
    for (const st of liste) x += zeichneStueck(st, x, yS, teile) + 6;
  }
  const svg = s('svg', { class: 'termbild waagebild', viewBox: `0 0 ${Z(B)} ${H}`, role: 'img', 'aria-label': waageText(b) }, teile);
  svg.style.maxWidth = `${Z(B * 1.2)}px`;
  return h('figure', { class: 'datenbild termfigur' }, svg);
}
export const GLEICHUNGSBILDER = { gleichungswaage: waageBild };

// ---------- Eingabe ----------
// Ein Termfeld wie in Kapitel 3, aber ohne eigene Tastenleiste: Die Leiste unten schreibt in das Feld, das zuletzt den Fokus hatte.
const termfeld = (name, wert, gesperrt, label, klein = false) => h('input', { name, class: `termfeld${klein ? ' klein' : ''}`, type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, size: klein ? 7 : 12, disabled: gesperrt, value: wert ?? '', 'aria-label': label,
  oninput: (e) => { const f = e.target, neu = saeubereTerm(f.value); if (neu !== f.value) { const ende = f.value.length - (f.selectionStart ?? f.value.length); f.value = neu; const p = Math.max(0, neu.length - ende); f.setSelectionRange?.(p, p); } } });
// `hoch`: Die Taste „²“ gibt es, wenn in der Gleichung ein Quadrat steht (Klasse 8, ADR 0068).
function tastenleiste(wurzel, variablen, gesperrt, hoch = false) {
  let zuletzt = null;
  wurzel.addEventListener('focusin', (e) => { if (e.target.matches?.('input.termfeld')) zuletzt = e.target; });
  const feld = () => zuletzt ?? wurzel.querySelector('input.termfeld:not([disabled])');
  const setze = (t) => { const f = feld(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a; f.value = f.value.slice(0, a) + t + f.value.slice(b); const p = a + t.length; f.focus(); f.setSelectionRange?.(p, p); };
  const loesche = () => { const f = feld(); if (!f) return; const a = f.selectionStart ?? f.value.length, b = f.selectionEnd ?? a; const von = a === b ? Math.max(0, a - 1) : a; f.value = f.value.slice(0, von) + f.value.slice(b); f.focus(); f.setSelectionRange?.(von, von); };
  const knopf = (text, tue, label, klasse = '') => h('button', { type: 'button', class: `schlicht zeichentaste termtaste${klasse}`, disabled: gesperrt, 'aria-label': label, onmousedown: (e) => e.preventDefault(), onclick: tue }, text);
  const NAME = { '+': 'plus', '−': 'minus', '·': 'mal', ':': 'geteilt', '(': 'Klammer auf', ')': 'Klammer zu', '²': 'hoch zwei' };
  return h('div', { class: 'zeichentasten', role: 'group', 'aria-label': 'Zeichen eintippen' },
    variablen.map((v) => knopf(v, () => setze(v), `Variable ${v}`, ' variable')),
    ['+', '−', '·', ':', '(', ')', ...(hoch ? ['²'] : [])].map((t) => knopf(t, () => setze(t), `Zeichen ${NAME[t]}`)),
    knopf('⌫', loesche, 'Letztes Zeichen löschen'));
}
const wahl = (name, teil, gewaehlt, gesperrt) => h('div', { class: 'optionen' }, teil.optionen.map((o) => h('label', { class: 'option' },
  h('input', { type: 'radio', name, value: o.text, disabled: gesperrt, checked: gewaehlt === o.text }), h('span', {}, o.text))));
// Eine Zeile der Kette: links = rechts | Umformung. Die Umformung ist auf G eine Auswahl (`schritte`), sonst ein Feld.
function umformungsfeld(auf, i, wert, gesperrt) {
  if (auf.schritte) return h('select', { name: `gl-op-${i}`, class: 'umformungswahl', disabled: gesperrt, 'aria-label': `Umformung nach Zeile ${i}` },
    h('option', { value: '' }, '–'), auf.schritte.map((t) => h('option', { value: t, selected: wert === t }, t)));
  return termfeld(`gl-op-${i}`, wert, gesperrt, `Umformung nach Zeile ${i}`, true);
}
export function gleichungEingabe(auf, letzte, gesperrt, zahlfeld) {
  const e = letzte ?? {}, v = auf.variable ?? 'x', teile = [];
  // „x = …“ bleibt in einer Zeile.
  const kopf = (text, ...rest) => h('span', { class: 'glteil-kopf' }, String(text).replace(/ ([a-z]) = …/g, ' $1\u00a0=\u00a0…'), ...rest);
  // Klasse 8, Kapitel 4 (ADR 0071): Bei einem Gleichungssystem legt das Kind zuerst fest, wofür x und y stehen. Danach wählt es das System.
  const fuerTeil = () => h('li', { class: 'teil-auswahl' }, kopf(auf.fuer.text ?? `Wofür steht ${v}?`), wahl('gl-fuer', auf.fuer, e.fuer, gesperrt));
  if (auf.fuer && auf.system) teile.push(fuerTeil());
  // Klasse 8 (ADR 0068): Teile vor allen anderen, zum Beispiel „x darf nicht … sein“ und der Hauptnenner.
  for (const [i, t] of (auf.vorab ?? []).entries()) teile.push(t.art === 'wahl'
    ? h('li', { class: 'teil-auswahl' }, kopf(t.text), wahl(`gl-vorab-${i}`, t, e.vorab?.[i], gesperrt))
    : h('li', {}, kopf(t.text), h('span', { class: 'zahlfeld glzeile' }, t.vor && h('span', { class: 'termvor' }, t.vor),
      t.art === 'term' ? termfeld(`gl-vorab-${i}`, e.vorab?.[i], gesperrt, t.text) : zahlfeld(`gl-vorab-${i}`, null, e.vorab?.[i]))));
  if (auf.fuer && !auf.system) teile.push(fuerTeil());
  if (auf.aufstellen) teile.push(h('li', {}, kopf(auf.aufstellen.text ?? 'Stelle die Gleichung auf.'),
    h('span', { class: 'zahlfeld glzeile' }, auf.aufstellen.vor && h('span', { class: 'termvor' }, auf.aufstellen.vor), termfeld('gl-aufstellen', e.aufstellen, gesperrt, 'Deine Seite der Gleichung'), auf.aufstellen.nach && h('span', { class: 'termvor nach' }, auf.aufstellen.nach))));
  if (auf.weg === 'kette') {
    const zeilen = h('ol', { class: 'kette' });
    const zeile = (i, z) => h('li', { class: 'kettenzeile' },
      h('span', { class: 'kettennr' }, `${i}`),
      termfeld(`gl-l-${i}`, z?.links, gesperrt, `Zeile ${i}, linke Seite`), h('span', { class: 'gleich' }, '='), termfeld(`gl-r-${i}`, z?.rechts, gesperrt, `Zeile ${i}, rechte Seite`),
      h('span', { class: 'strich' }, '|'), umformungsfeld(auf, i, z?.op, gesperrt));
    const start = h('li', { class: 'kettenzeile start' }, h('span', { class: 'kettennr' }, ''), h('span', { class: 'startgleichung' }, auf.anzeige ?? auf.gleichung), h('span', { class: 'strich' }, '|'), umformungsfeld(auf, 0, e.kette?.[0]?.op, gesperrt));
    const vorhanden = (e.kette ?? []).slice(1);
    const anzahl = Math.max(auf.zeilen ?? 1, vorhanden.length, 1);
    // Klasse 8, Kapitel 4 (ADR 0071): Mit `ansatz` steht keine Gleichung am Anfang. Zeile 1 ist die Gleichung, die das Kind selbst aufstellt.
    zeilen.append(...(auf.ansatz ? [] : [start]), ...Array.from({ length: anzahl }, (_, k) => zeile(k + 1, vorhanden[k])));
    const zaehler = h('input', { type: 'hidden', name: 'gl-zeilen', value: String(anzahl) });
    const dazu = h('button', { type: 'button', class: 'schlicht', disabled: gesperrt, onclick: () => { const n = Number(zaehler.value) + 1; if (n > 8) return; zaehler.value = String(n); zeilen.append(zeile(n)); zeilen.querySelector(`[name="gl-l-${n}"]`)?.focus(); } }, '+ Zeile');
    const weg = h('button', { type: 'button', class: 'schlicht', disabled: gesperrt, onclick: () => { const n = Number(zaehler.value); if (n <= 1) return; zeilen.lastElementChild.remove(); zaehler.value = String(n - 1); } }, '− Zeile');
    teile.push(h('li', { class: 'kettenteil' }, kopf(auf.kettentext ?? (auf.ansatz ? `Schreibe in Zeile 1 die neue Gleichung. Löse sie dann. Schreibe hinter jede Zeile die Umformung. Am Ende steht ${v} = …` : `Löse die Gleichung. Schreibe hinter jede Zeile die Umformung. Am Ende steht ${v} = …`)), zeilen, zaehler, h('div', { class: 'kettenknoepfe' }, dazu, weg)));
  } else if (auf.weg === 'ergebnis') {
    teile.push(h('li', {}, kopf(auf.ergebnistext ?? `Gib die Lösung an.`), h('span', { class: 'zahlfeld glzeile' }, auf.zeichen
      ? [h('span', { class: 'termvor' }, v), h('select', { name: 'gl-zeichen', class: 'umformungswahl zeichenwahl', disabled: gesperrt, 'aria-label': 'Zeichen der Ungleichung' }, h('option', { value: '' }, '?'), (auf.zeichenwahl ?? ['<', '>', '≤', '≥']).map((z) => h('option', { value: z, selected: e.zeichen === z }, z)))]
      : h('span', { class: 'termvor' }, `${v} =`), zahlfeld('gl-x', null, e.x))));
  }
  // Klasse 8, Kapitel 4 (ADR 0071): das Zahlenpaar (x; y) und die Punktprobe in beiden Gleichungen des Systems.
  const paarfeld = (name, wert, label) => { const f = zahlfeld(name, null, wert); f.querySelector('input')?.setAttribute('aria-label', label); return f; };
  if (auf.paar) teile.push(h('li', {}, kopf(auf.paar.text ?? 'Gib die Lösung als Zahlenpaar (x; y) an.'),
    h('span', { class: 'zahlfeld glzeile zahlenpaar' }, h('span', { class: 'termvor' }, '('), paarfeld('gl-paar-x', e.paar?.[0], 'x-Wert der Lösung'), h('span', { class: 'termvor' }, ';'), paarfeld('gl-paar-y', e.paar?.[1], 'y-Wert der Lösung'), h('span', { class: 'termvor' }, ')'))));
  if (auf.punktprobe) teile.push(h('li', {}, kopf('Mache die Punktprobe: Setze dein Zahlenpaar in beide Gleichungen ein.'),
    auf.system.map((g, i) => h('span', { class: 'probe punktprobe' }, h('span', { class: 'probegleichung' }, `(${i + 1}) ${g}`), h('span', {}, 'linke Seite: '), paarfeld(`gl-pp-${2 * i}`, e.punktprobe?.[2 * i], `Gleichung ${i + 1}, linke Seite`), h('span', {}, ' rechte Seite: '), paarfeld(`gl-pp-${2 * i + 1}`, e.punktprobe?.[2 * i + 1], `Gleichung ${i + 1}, rechte Seite`)))));
  if (auf.probe) teile.push(h('li', {}, kopf(`Mache die Probe: Setze ${v} = ${auf.loesung} in die Ausgangsgleichung `, auf.anzeige ?? auf.gleichung, ' ein.'),
    h('span', { class: 'probe' }, h('span', {}, 'linke Seite: '), zahlfeld('gl-probe-l', null, e.probe?.[0]), h('span', {}, ' rechte Seite: '), zahlfeld('gl-probe-r', null, e.probe?.[1]))));
  if (auf.antwort) teile.push(h('li', { class: 'teil-auswahl' }, kopf(auf.antwort.text ?? 'Wähle den passenden Antwortsatz.'), wahl('gl-antwort', auf.antwort, e.antwort, gesperrt)));
  const wurzel = h('div', { class: 'gleichungseingabe' }, h('ol', { class: `teile glteile${teile.length === 1 ? ' einzeln' : ''}` }, teile));
  const vorabTerm = (auf.vorab ?? []).find((t) => t.art === 'term');
  if (auf.weg === 'kette' || auf.aufstellen || vorabTerm) wurzel.append(tastenleiste(wurzel, auf.tasten ?? auf.aufstellen?.variablen ?? vorabTerm?.variablen ?? [v], gesperrt, /²/.test(`${auf.gleichung} ${auf.aufstellen?.loesung ?? ''}`)));
  return wurzel;
}
export function liesGleichungEingabe(auf, formular) {
  const feld = (name) => formular.elements[name]?.value?.trim() ?? '';
  const gewaehlt = (name) => formular.querySelector(`input[name="${name}"]:checked`)?.value ?? '';
  const e = {}, leer = [];
  if (auf.vorab) { e.vorab = auf.vorab.map((t, i) => (t.art === 'wahl' ? gewaehlt(`gl-vorab-${i}`) : feld(`gl-vorab-${i}`))); leer.push(e.vorab.some((x) => !x)); }
  if (auf.fuer) { e.fuer = gewaehlt('gl-fuer'); leer.push(!e.fuer); }
  if (auf.aufstellen) { e.aufstellen = feld('gl-aufstellen'); leer.push(!e.aufstellen); }
  if (auf.weg === 'kette') {
    const n = Number(feld('gl-zeilen')) || 1;
    e.kette = [{ op: feld('gl-op-0') }, ...Array.from({ length: n }, (_, k) => ({ links: feld(`gl-l-${k + 1}`), rechts: feld(`gl-r-${k + 1}`), op: feld(`gl-op-${k + 1}`) }))];
    // Am Ende dürfen leere Zeilen stehen. Fehlt aber in einer Zeile eine Seite, ist noch nicht alles ausgefüllt.
    while (e.kette.length > 1 && !e.kette.at(-1).links && !e.kette.at(-1).rechts && !e.kette.at(-1).op) e.kette.pop();
    leer.push(e.kette.length < 2 || e.kette.slice(1).some((z) => !z.links || !z.rechts));
  } else if (auf.weg === 'ergebnis') { e.x = feld('gl-x'); leer.push(!e.x); if (auf.zeichen) { e.zeichen = feld('gl-zeichen'); leer.push(!e.zeichen); } }
  if (auf.paar) { e.paar = [feld('gl-paar-x'), feld('gl-paar-y')]; leer.push(!e.paar[0] || !e.paar[1]); }
  if (auf.punktprobe) { e.punktprobe = [0, 1, 2, 3].map((i) => feld(`gl-pp-${i}`)); leer.push(e.punktprobe.some((x) => !x)); }
  if (auf.probe) { e.probe = [feld('gl-probe-l'), feld('gl-probe-r')]; leer.push(!e.probe[0] || !e.probe[1]); }
  if (auf.antwort) { e.antwort = gewaehlt('gl-antwort'); leer.push(!e.antwort); }
  return { eingabe: e, leer: leer.some(Boolean) };
}
