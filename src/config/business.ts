import { BusinessConfig } from '../types';

/**
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO DA VIVA PANE PANIFICADORA
 * Valores padrão oficiais (editáveis também pelo painel /admin).
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Viva Pane Panificadora',
  shortName: 'Viva Pane',
  tagline: 'Panificadora & Confeitaria Artesanal no Itinga',

  // =========================================================================
  // WHATSAPP E TELEFONE OFICIAL
  // =========================================================================
  whatsappNumber: '5547992242606',
  whatsappDisplay: '(47) 99224-2606',

  // =========================================================================
  // INSTAGRAM OFICIAL
  // =========================================================================
  instagramHandle: '@vivapanepanificadora',
  instagramUrl: 'https://www.instagram.com/vivapanepanificadora/',

  // =========================================================================
  // ENDEREÇO E LOCALIZAÇÃO (ITINGA, ARAQUARI - SC)
  // =========================================================================
  neighborhood: 'Bairro Itinga',
  cityState: 'Araquari - SC',
  referencePoint: 'Próximo ao Mercado Delcídio Albino',
  shortLocationBadge: 'Itinga • Av. Alberto Natalino Miquelute, 7285',
  streetAddress: 'Av. Pref. Alberto Natalino Miquelute, 7285 - Itinga, Araquari - SC, 89245-000',

  // Links de navegação GPS exatos para Av. Pref. Alberto Natalino Miquelute, 7285 - Itinga, Araquari - SC
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Av.%20Pref.%20Alberto%20Natalino%20Miquelute%2C%207285%20-%20Itinga%2C%20Araquari%20-%20SC%2C%2089245-000&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Pref.+Alberto+Natalino+Miquelute,+7285+-+Itinga,+Araquari+-+SC,+89245-000',
  wazeDirectUrl:
    'https://waze.com/ul?q=Av.%20Pref.%20Alberto%20Natalino%20Miquelute%2C%207285%20Itinga%20Araquari%20SC&navigate=yes',

  // =========================================================================
  // HORÁRIO DE FUNCIONAMENTO OFICIAL
  // =========================================================================
  hoursSummary: 'Seg a Sex: 06:00–20:00 • Sábado: 06:00–19:00 • Domingo: Fechado',
  hoursList: [
    { days: 'Segunda-feira', hours: '06:00–20:00' },
    { days: 'Terça-feira', hours: '06:00–20:00' },
    { days: 'Quarta-feira', hours: '06:00–20:00' },
    { days: 'Quinta-feira', hours: '06:00–20:00' },
    { days: 'Sexta-feira', hours: '06:00–20:00' },
    { days: 'Sábado', hours: '06:00–19:00' },
    { days: 'Domingo', hours: 'Fechado' },
  ],
};
