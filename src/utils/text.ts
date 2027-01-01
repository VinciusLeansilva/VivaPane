/** Minúsculas e sem acentos, para comparar textos ("Pão" === "pao"). */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
