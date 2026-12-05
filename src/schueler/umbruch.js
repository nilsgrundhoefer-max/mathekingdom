// Umbrüche im Aufgabentext (Version 0.114, ADR 0097, Audit 8–10 S020, S021).
// - Zahl und Einheit bleiben zusammen: „306,25 €“, „3 cm“, „62,8 cm²“.
// - Eine kurze Klammer bleibt zusammen: „(x − 3)²“, „(2 | 5)“. Lang ist eine Klammer ab 16 Zeichen; sie darf umbrechen.
const NBSP = ' ';
const EINHEIT = '(?:mm|cm|dm|km|m|mg|kg|g|t|ml|cl|dl|hl|l|€|ct|min|h|s|°C|%|[mcdk]?m[²³]|ha)';
const ZAHL_EINHEIT = new RegExp(`(\\d|\\}\\}) (?=${EINHEIT}(?![\\p{L}\\d]))`, 'gu');
const KLAMMER = /\((?:[^()]{1,15})\)/g;
export const bindeUmbrueche = (text) => String(text ?? '').replace(ZAHL_EINHEIT, `$1${NBSP}`).replace(KLAMMER, (k) => k.replace(/ /g, NBSP));
