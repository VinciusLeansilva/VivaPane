/**
 * Converte o preço digitado no painel para número.
 * Aceita "12,90", "12.90", "1.290,00", "1.290" e "R$ 12,90".
 * Retorna null quando o valor não é um preço válido maior que zero.
 */
export function parsePriceBRL(input: string): number | null {
  const text = input.replace(/R\$/i, '').replace(/\s/g, '');
  let normalized: string;

  if (/^(\d+|\d{1,3}(\.\d{3})+)(,\d{1,2})?$/.test(text)) {
    // Formato brasileiro: ponto separa milhar, vírgula separa centavos
    normalized = text.replace(/\./g, '').replace(',', '.');
  } else if (/^\d+\.\d{1,2}$/.test(text)) {
    // Ponto usado como separador de centavos (teclados de celular)
    normalized = text;
  } else {
    return null;
  }

  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? value : null;
}
