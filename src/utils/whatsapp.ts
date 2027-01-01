import { BUSINESS_CONFIG } from '../config/business';
import { useSiteStore } from '../store/useSiteStore';
import { CartItem, CustomerOrderForm } from '../types';

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate) return 'A combinar';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/** Número com DDI 55 + DDD, pronto para o wa.me, ou null se estiver incompleto. */
export function normalizeWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (/^55\d{10,11}$/.test(digits)) return digits;
  if (/^\d{10,11}$/.test(digits)) return `55${digits}`;
  return null;
}

function getOrderPhone(raw: string): string {
  return normalizeWhatsAppNumber(raw) ?? BUSINESS_CONFIG.whatsappNumber;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer: CustomerOrderForm,
  subtotal: number
): string {
  const business = useSiteStore.getState().business;
  const cleanPhone = getOrderPhone(business.whatsappNumber);

  const lines: string[] = [
    `🥖 *NOVO PEDIDO — ${business.name.toUpperCase()}*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 *Cliente:* ${customer.customerName.trim()}`,
    `📍 *Modalidade:* ${
      customer.fulfillment === 'retirada'
        ? `Retirada no Balcão (${business.streetAddress})`
        : 'Consultar Entrega em Araquari / Itinga'
    }`,
  ];

  if (customer.fulfillment === 'entrega' && customer.addressNote.trim()) {
    lines.push(`🏠 *Endereço p/ consulta:* ${customer.addressNote.trim()}`);
  }

  lines.push(
    `📅 *Data desejada:* ${formatDateBR(customer.desiredDate)}`,
    `⏰ *Horário desejado:* ${customer.desiredTime.trim() || 'A combinar'}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🛒 *ITENS DO PEDIDO:*`
  );

  items.forEach((item) => {
    const lineTotal = item.price * item.quantity;
    const unitInfo = item.unitLabel ? ` (${item.unitLabel})` : '';
    lines.push(
      `• *${item.quantity}x* ${item.name}${unitInfo} — ${formatCurrencyBRL(lineTotal)}`
    );
  });

  lines.push(
    `━━━━━━━━━━━━━━━━━━━━`,
    `💰 *Total estimado dos itens:* *${formatCurrencyBRL(subtotal)}*`
  );

  if (customer.fulfillment === 'entrega') {
    lines.push(`_(+ consultar taxa e disponibilidade de entrega para a região)_`);
  }

  if (customer.notes.trim()) {
    lines.push(`━━━━━━━━━━━━━━━━━━━━`, `📝 *Observações / Sabores:*`, customer.notes.trim());
  }

  lines.push(
    `━━━━━━━━━━━━━━━━━━━━`,
    `Olá, equipe ${business.shortName}! Gostaria de confirmar a disponibilidade deste pedido.`
  );

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export function buildDirectWhatsAppUrl(customMessage?: string, overridePhone?: string): string {
  const business = useSiteStore.getState().business;
  const cleanPhone = getOrderPhone(overridePhone || business.whatsappNumber);
  const message =
    customMessage ||
    `Olá, equipe ${business.name}! Gostaria de tirar uma dúvida sobre cardápio e encomendas no Itinga.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
