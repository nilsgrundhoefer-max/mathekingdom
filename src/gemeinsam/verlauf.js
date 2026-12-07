// Browser-Zurück bleibt in der App (ADR 0104, Version 0.123).
// Ohne eigenen Verlauf verlässt Browser-Zurück (Pfeil, Alt+←, Maustaste) die Seite, und wer zurückkommt, muss sich neu anmelden.
// Deshalb legt jede Navigation in der App einen Eintrag im Browser-Verlauf an. Browser-Zurück löst dann nur ein Ereignis aus,
// das die App selbst beantwortet. Sind alle Einträge aufgebraucht, fragt Chrome vor dem Verlassen „Seite verlassen?“.
//
// schnappschuss(): kleiner, JSON-fähiger Stand der Navigation (ohne Eingaben, ohne Daten).
// zurueck(s, ganzOben), vor(s): werden beim Blättern mit dem Stand des Ziel-Eintrags gerufen (s ist null beim ersten Eintrag).
// angemeldet(): nur dann fragt Chrome vor dem Verlassen.
export function starteVerlauf({ schnappschuss, zurueck, vor = () => {}, angemeldet }) {
  const ok = typeof window !== 'undefined' && typeof window.history?.pushState === 'function';
  let stelle = 0, springt = false, erwartet = false, letzter = JSON.stringify(schnappschuss() ?? null);
  const stapel = [letzter]; // Stand je Eintrag, damit „Schülerfenster auf, wieder zu“ keinen neuen Eintrag braucht
  if (!ok) return { merke() {}, stelle: () => 0 };
  try { window.history.replaceState({ mk: 0 }, ''); } catch { /* etwa in einem gesperrten Rahmen */ }
  window.addEventListener('popstate', (e) => {
    const n = typeof e.state?.mk === 'number' ? e.state.mk : 0, rueck = n < stelle;
    stelle = n;
    if (erwartet) { erwartet = false; return; } // selbst ausgelöst: Die App zeigt diesen Stand schon.
    springt = true;
    try { (rueck ? zurueck : vor)(e.state?.s ?? null, n === 0); } finally { springt = false; }
    letzter = JSON.stringify(schnappschuss() ?? null);
    stapel[stelle] = letzter;
  });
  window.addEventListener('beforeunload', (e) => {
    if (stelle > 0 || !angemeldet()) return;
    e.preventDefault();
    e.returnValue = ''; // ältere Chrome-Versionen brauchen das für die Rückfrage
  });
  return {
    // Nach jeder Navigation rufen. Ein neuer Eintrag entsteht nur, wenn sich der Stand wirklich geändert hat.
    merke() {
      if (springt) return;
      const s = schnappschuss() ?? null, text = JSON.stringify(s);
      if (text === letzter) return;
      letzter = text;
      // Zurück zum Stand des vorigen Eintrags (etwa ein Schülerfenster geschlossen): einen Schritt zurück statt eines neuen Eintrags.
      if (stelle > 0 && stapel[stelle - 1] === text) { erwartet = true; window.history.back(); return; }
      stelle += 1;
      stapel[stelle] = text;
      stapel.length = stelle + 1;
      try { window.history.pushState({ mk: stelle, s }, ''); } catch { /* Verlauf voll oder gesperrt: dann eben ohne */ }
    },
    stelle: () => stelle,
  };
}
