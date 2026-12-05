// Lösungstext eines Lückentexts (Version 0.66, Audit L083; Version 0.112, ADR 0096, Audit 8–10 S007).
// Gezeigt werden nur die Sätze mit Lücke. Ein Satz endet an „.“, „!“ oder „?“ und an einem Doppelpunkt direkt hinter
// einem Wort („Rechne:“), nie am Geteiltzeichen „ : “ mit Leerzeichen davor: Sonst stand „Die Lösung ist: 4 = 2,3“ da.
import { gliedere } from './zahlenbilder.js';
import { hochzahl } from '../gemeinsam/meldungen.js';

export const teileSaetze = (text) => text.split(/(?<=[.?!]|[^\s:]:)\s+(?=\S)/);

export function lueckenLoesungstext(auf) {
  const wert = (n) => (n.startsWith('hoch') ? hochzahl(auf.luecken[n].loesung) : gliedere(auf.luecken[n].loesung));
  const saetze = teileSaetze(auf.text), mit = saetze.filter((t) => t.includes('{{'));
  return (mit.length ? mit : saetze).join(' ').replace(/\{\{(\w+)\}\}/g, (_, n) => wert(n)).replace(/[\s.]+$/, '');
}

// Klasse 10, Kapitel 5 (ADR 0090): Bei „Gib eine Parabel an, die …“ ist die Lösung nur ein Beispiel.
export const offenerLoesungstext = (auf) => teileSaetze(auf.text).filter((t) => t.includes('{{')).join(' ').replace(/\{\{(\w+)\}\}/g, (_, n) => gliedere(auf.luecken[n].loesung)).replace(/[\s.]+$/, '');
