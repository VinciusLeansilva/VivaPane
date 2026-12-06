/**
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO DA VIVA PANE PANIFICADORA
 * Edite aqui telefone/WhatsApp, endereço exato e horários de atendimento.
 */
export const BUSINESS_CONFIG = {
  name: 'Viva Pane Panificadora',
  shortName: 'Viva Pane',
  tagline: 'Panificadora & Confeitaria Artesanal no Itinga',

  // =========================================================================
  // WHATSAPP OFICIAL
  // Apenas números com DDI 55 + DDD 47 no campo whatsappNumber para gerar o link wa.me
  // =========================================================================
  whatsappNumber: '5547999999999', // <-- SUBSTITUIR PELO NÚMERO REAL (Ex.: '5547991234567')
  whatsappDisplay: '[PREENCHER: (47) 9XXXX-XXXX]', // <-- SUBSTITUIR PARA EXIBIÇÃO NA TELA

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
  referencePoint: 'Próximo ao Mercado Delcídio Albino (região da Av. Pref. Alberto Natalino Miquelute)',
  shortLocationBadge: 'Itinga • Próximo ao Albino',
  streetAddress: '[PREENCHER: Rua e número exato] - Itinga, Araquari - SC',

  // Links de navegação GPS centrados na região do Mercado Delcídio Albino / Av. Pref. Alberto Natalino Miquelute (Itinga, Araquari - SC)
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Mercado%20Delc%C3%ADdio%20Albino%20Itinga%20Araquari%20SC&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Viva+Pane+Panificadora+Pr%C3%B3ximo+Mercado+Delc%C3%ADdio+Albino+Itinga+Araquari+SC',
  wazeDirectUrl:
    'https://waze.com/ul?q=Av.%20Pref.%20Alberto%20Natalino%20Miquelute%20Itinga%20Araquari%20SC&navigate=yes',

  // =========================================================================
  // HORÁRIO DE FUNCIONAMENTO
  // =========================================================================
  hoursSummary:
    '[PREENCHER: Ex.: Segunda a Sábado das 06h às 20h | Domingo das 06h30 às 13h]',
  hoursList: [
    {
      days: 'Segunda a Sábado',
      hours: '06h00 às 20h00 (Ajustar conforme horário oficial)',
    },
    {
      days: 'Domingos e Feriados',
      hours: '06h30 às 13h00 (Ajustar conforme horário oficial)',
    },
  ],
} as const;
