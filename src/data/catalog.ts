import {
  CategoryHighlight,
  FaqItem,
  HeroImages,
  InstagramPost,
  ProductItem,
  SpecialKitItem,
  TestimonialItem,
} from '../types';

/**
 * ARQUIVO DE CARDÁPIO, KITS DE ENCOMENDA, GALERIA E DEPOIMENTOS
 * Valores padrão iniciais (gerenciáveis pelo painel /admin).
 */

export const HERO_IMAGES: HeroImages = {
  // TROCAR FOTO: Imagem principal da Hero Section no Site Institucional (/)
  homeHeroMain:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85',
  // TROCAR FOTO: Imagem secundária flutuante da Hero Section (/)
  homeHeroFloating:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80',
  // TROCAR FOTO: Imagem da seção Sobre a Viva Pane (/)
  aboutBakery:
    'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=85',
  // TROCAR FOTO: Imagem principal da Hero de Conversão em /encomendas
  encomendasHero:
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85',
};

export const CATEGORY_HIGHLIGHTS: CategoryHighlight[] = [
  {
    id: 'paes',
    title: 'Pães Artesanais e Tradicionais',
    subtitle: 'Casquinha dourada e crocante, miolo macio e fornadas quentinhas saindo ao longo do dia.',
    badge: 'Fornadas Diárias',
    itemCountLabel: 'Pão francês, caseiros, brioches e integrais',
    // TROCAR FOTO: Card de categoria Pães Artesanais e Tradicionais
    image:
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bolos-confeitaria',
    title: 'Bolos e Confeitaria',
    subtitle: 'Cucas alemãs, tortas recheadas, sonhos açucarados e bolos festivos feitos com carinho.',
    badge: 'Confeitaria Fina',
    itemCountLabel: 'Cucas, tortas, sonhos e bolos de festa',
    // TROCAR FOTO: Card de categoria Bolos e Confeitaria
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'salgados',
    title: 'Salgados Assados e Fritos',
    subtitle: 'Coxinhas sequinhas, pastéis assados, empadas derretendo na boca e salgados para eventos.',
    badge: 'Massa Leve & Recheada',
    itemCountLabel: 'Unidades no balcão e centos para festa',
    // TROCAR FOTO: Card de categoria Salgados Assados e Fritos
    image:
      'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cafeteria-lanches',
    title: 'Cafeteria e Lanches',
    subtitle: 'Café passado na hora, capuccino cremoso, misto quente na chapa e sanduíches caprichados.',
    badge: 'Feito na Hora',
    itemCountLabel: 'Cafés especiais, sucos e lanches quentes',
    // TROCAR FOTO: Card de categoria Cafeteria e Lanches
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  },
];

export const MENU_PRODUCTS: ProductItem[] = [
  // ==========================================
  // PÃES ARTESANAIS E TRADICIONAIS
  // ==========================================
  {
    id: 'pao-frances-fornada',
    name: 'Kit 10 Pães Franceses Crocantes',
    description:
      'Nosso campeão de vendas no Itinga! Casquinha estalando e miolo super macio, assado em fornadas frescas de manhã e à tarde.',
    price: 9.5,
    unitLabel: 'pacote c/ 10 un.',
    category: 'paes',
    badge: 'Quentinho Todo Dia',
    popular: true,
    // TROCAR FOTO: Pão Francês Crocante
    image:
      'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'pao-caseiro-colonial',
    name: 'Pão Caseiro Colonial de Leite',
    description:
      'Massa fofinha e levemente adocicada com receita tradicional de família. Perfeito para passar manteiga derretendo no café.',
    price: 14.9,
    unitLabel: 'unidade (500g)',
    category: 'paes',
    badge: 'Receita da Casa',
    // TROCAR FOTO: Pão Caseiro Colonial
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'pao-queijo-mineiro-fornada',
    name: 'Porção de Pão de Queijo Artesanal (6 un.)',
    description:
      'Feito com queijo selecionado, casquinha dourada por fora e interior puxa-puxa irresistível.',
    price: 16.5,
    unitLabel: 'porção c/ 6 un.',
    category: 'paes',
    popular: true,
    // TROCAR FOTO: Pão de Queijo Artesanal
    image:
      'https://images.unsplash.com/photo-1598142919720-003835035920?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'pao-multigraos-integral',
    name: 'Pão Artesanal Multigrãos & Castanhas',
    description:
      'Fermentação cuidadosa com linhaça, chia, aveia e grãos nobres. Leve, nutritivo e cheio de sabor.',
    price: 18.9,
    unitLabel: 'unidade (450g)',
    category: 'paes',
    // TROCAR FOTO: Pão Multigrãos Integral
    image:
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=700&q=80',
  },

  // ==========================================
  // BOLOS E CONFEITARIA
  // ==========================================
  {
    id: 'cuca-artesanal-farofa',
    name: 'Cuca Catarinense de Banana com Doce de Leite',
    description:
      'Tradição que conquista Araquari: massa úmida, recheio generoso e aquela farofa amanteigada crocante por cima.',
    price: 26.9,
    unitLabel: 'forma média',
    category: 'bolos-confeitaria',
    badge: 'Favorita do Bairro',
    popular: true,
    // TROCAR FOTO: Cuca Catarinense Artesanal
    image:
      'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'sonho-recheado-creme',
    name: 'Caixa com 4 Sonhos Recheados da Casa',
    description:
      'Massa super leve polvilhada com açúcar e canela, recheada com creme confeiteiro aveludado ou doce de leite.',
    price: 24.0,
    unitLabel: 'caixa c/ 4 un.',
    category: 'bolos-confeitaria',
    badge: 'Sucesso da Tarde',
    // TROCAR FOTO: Sonhos Recheados da Confeitaria
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'bolo-cenoura-brigadeiro',
    name: 'Bolo Vulcão de Cenoura com Brigadeiro Cremoso',
    description:
      'Massa fofinha de cenoura fresca coberta com calda abundante de brigadeiro gourmet feito na panela.',
    price: 38.9,
    unitLabel: 'unidade inteira',
    category: 'bolos-confeitaria',
    popular: true,
    // TROCAR FOTO: Bolo Vulcão de Cenoura com Brigadeiro
    image:
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'torta-morango-ninho',
    name: 'Fatia Generosa de Torta Morango com Ninho',
    description:
      'Pão de ló levinho intercalado com creme suave de leite Ninho, morangos frescos selecionados e chantininho.',
    price: 14.5,
    unitLabel: 'fatia caprichada',
    category: 'bolos-confeitaria',
    // TROCAR FOTO: Torta de Morango com Ninho
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80',
  },

  // ==========================================
  // SALGADOS ASSADOS E FRITOS
  // ==========================================
  {
    id: 'combo-salgados-tarde-25',
    name: 'Bandeja 25 Mini Salgados Fritos na Hora',
    description:
      'Mix quentinho e crocante com coxinhas de frango, bolinhas de queijo, risoles e travesseirinhos de carne.',
    price: 29.9,
    unitLabel: 'bandeja c/ 25 un.',
    category: 'salgados',
    badge: 'Perfeito p/ Visitas',
    popular: true,
    // TROCAR FOTO: Bandeja de Mini Salgados Fritos
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'coxinha-frango-catupiry',
    name: 'Coxinha Grande de Frango com Requeijão Cremoso',
    description:
      'Massa de batata dourada e sequinha por fora, recheada de ponta a ponta com frango desfiado temperado e requeijão.',
    price: 8.5,
    unitLabel: 'unidade grande',
    category: 'salgados',
    // TROCAR FOTO: Coxinha de Frango com Catupiry
    image:
      'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'empada-frango-palmito',
    name: 'Empada Artesanal de Frango com Palmito',
    description:
      'Massa podre amanteigada que desmancha na boca com recheio cremoso e bem temperado.',
    price: 9.0,
    unitLabel: 'unidade',
    category: 'salgados',
    // TROCAR FOTO: Empada Artesanal Assada
    image:
      'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'folhado-presunto-queijo',
    name: 'Croissant Amanteigado Presunto & Queijo',
    description:
      'Laminação dourada e leve, assado até atingir crocância delicada com queijo derretido no interior.',
    price: 10.9,
    unitLabel: 'unidade',
    category: 'salgados',
    // TROCAR FOTO: Croissant Recheado
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80',
  },

  // ==========================================
  // CAFETERIA E LANCHES
  // ==========================================
  {
    id: 'sanduiche-natural-frango',
    name: 'Sanduíche Natural Caprichado no Pão Integral',
    description:
      'Frango desfiado temperado com ervas finas, cenoura ralada, milho, alface crocante e creme leve da casa.',
    price: 13.9,
    unitLabel: 'unidade',
    category: 'cafeteria-lanches',
    badge: 'Leve & Fresco',
    // TROCAR FOTO: Sanduíche Natural Artesanal
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'misto-quente-artesanal',
    name: 'Misto Quente Especial no Pão Francês da Fornada',
    description:
      'Preparado na chapa com manteiga, fatias generosas de queijo muçarela derretido e presunto selecionado.',
    price: 11.5,
    unitLabel: 'feito na hora',
    category: 'cafeteria-lanches',
    popular: true,
    // TROCAR FOTO: Misto Quente na Chapa
    image:
      'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'cappuccino-cremoso-casa',
    name: 'Cappuccino Cremoso da Casa com Cacau & Canela',
    description:
      'Bebida quente aveludada com café espresso encorpado, leite vaporizado cremoso e toque de chocolate.',
    price: 10.5,
    unitLabel: 'copo 240ml',
    category: 'cafeteria-lanches',
    // TROCAR FOTO: Cappuccino Cremoso
    image:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'torta-salgada-frango-fatia',
    name: 'Torta Fria Cremosa de Frango (Pote / Fatia)',
    description:
      'Clássica torta salgada bem molhadinha com pão de forma sem casca, patê de frango caseiro e batata palha.',
    price: 15.9,
    unitLabel: 'porção individual',
    category: 'cafeteria-lanches',
    // TROCAR FOTO: Torta Salgada Cremosa
    image:
      'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=700&q=80',
  },
];

/**
 * KITS E COMBOS DE ALTA CONVERSÃO PARA A LANDING PAGE (/encomendas)
 */
export const SPECIAL_KITS: SpecialKitItem[] = [
  {
    id: 'kit-cafe-manha-tarde-completo',
    name: 'Kit Café da Manhã / Tarde Completo',
    tagline: 'Mesa posta farta sem trabalho para família ou empresa',
    description:
      'A combinação perfeita de pães fresquinhos, salgados e doces artesanais para receber visitas, presentear quem você ama ou organizar o café da equipe em Araquari.',
    includes: [
      '12 Mini Pães variados (francês, leite e brioche)',
      '30 Mini Salgados sortidos (assados e fritos sequinhos)',
      '1 Cuca Catarinense artesanal ou Bolo Caseiro inteiro',
      '12 Mini Sonhos / Docinhos de padaria fresquinhos',
      'Frios fatiados (queijo muçarela e presunto selecionados)',
    ],
    serves: 'Serve de 6 a 8 pessoas com fartura',
    price: 139.9,
    unitLabel: 'kit completo',
    badge: 'Mais Pedido',
    badgeTone: 'terracotta',
    advanceNotice: 'Encomende com 4h de antecedência ou agende para amanhã cedo',
    // TROCAR FOTO: Kit Café da Manhã / Tarde Completo
    image:
      'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'bolo-festivo-confeitado-encomenda',
    name: 'Bolo Festivo Confeitado sob Encomenda',
    tagline: 'Massa molhadinha e recheio generoso para sua comemoração',
    description:
      'Feito artesanalmente para aniversários, batizados e celebrações em família. Escolha nas observações seu sabor favorito (Morango com Ninho, Dois Amores, Abacaxi com Coco ou Brigadeiro Trufado).',
    includes: [
      'Aprox. 2,0 kg de bolo confeitado artesanal',
      'Duas camadas generosas de recheio cremoso',
      'Acabamento delicado em chantininho ou ganache',
      'Embalagem rígida própria para transporte seguro',
    ],
    serves: 'Rende de 18 a 22 fatias caprichadas',
    price: 129.0,
    unitLabel: 'bolo ~2kg (personalizável)',
    badge: 'Ideal para Festas',
    badgeTone: 'coffee',
    advanceNotice: 'Recomendado encomendar com 24h a 48h de antecedência',
    // TROCAR FOTO: Bolo Festivo Confeitado sob Encomenda
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'cento-salgados-variados-eventos',
    name: 'Cento de Salgados Variados para Eventos',
    tagline: 'Fritos na hora da retirada: crocantes, sequinhos e bem recheados',
    description:
      'Nada de salgado murcho ou só massa! Preparamos seu cento no horário exato combinado para chegar quentinho na sua festa, reunião escolar ou confraternização.',
    includes: [
      '25 Coxinhas de frango temperado',
      '25 Bolinhas de queijo derretendo',
      '25 Risoles de carne / presunto e queijo',
      '25 Assados macios (esfirras e doguinhos) ou 100% fritos à sua escolha',
    ],
    serves: '100 unidades padrão festa (serve 10 a 14 pessoas)',
    price: 98.0,
    unitLabel: 'cento (100 un.)',
    badge: 'Ideal para Festas',
    badgeTone: 'terracotta',
    advanceNotice: 'Garanta sua vaga de sexta e sábado com antecedência',
    // TROCAR FOTO: Cento de Salgados Variados para Eventos
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'combo-cesta-paes-doces-casa',
    name: 'Combo Cesta de Pães Frescos e Doces da Casa',
    tagline: 'O melhor da fornada para o café de sábado e em família',
    description:
      'Seleção especial pensada para os moradores do Itinga reunirem a família ao redor da mesa com cheirinho de pão novo e confeitaria fresca.',
    includes: [
      '10 Pães Franceses da fornada + 1 Pão Caseiro Colonial',
      '8 Pães de Queijo artesanais quentinhos',
      '4 Sonhos recheados da casa (creme ou doce de leite)',
      '1 Bolo Vulcão ou Cuca tradicional à escolha',
    ],
    serves: 'Serve de 5 a 7 pessoas',
    price: 84.9,
    unitLabel: 'combo família',
    badge: 'Café em Família',
    badgeTone: 'wheat',
    advanceNotice: 'Retirada rápida sem fila no balcão (próx. ao Albino)',
    // TROCAR FOTO: Combo Cesta de Pães Frescos e Doces da Casa
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'insta-1',
    // TROCAR FOTO: Post 1 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80',
    caption:
      'Fornada saindo estalando agora no Itinga! Nada supera o cheirinho de pão quentinho logo cedo aqui na Viva Pane.',
    likes: 184,
    tag: 'Fornada Quentinha',
  },
  {
    id: 'insta-2',
    // TROCAR FOTO: Post 2 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    caption:
      'Encomenda especial de fim de semana entregue com muito carinho! Já garantiu o bolo da sua próxima comemoração?',
    likes: 247,
    tag: 'Bolos sob Encomenda',
  },
  {
    id: 'insta-3',
    // TROCAR FOTO: Post 3 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    caption:
      'Aquela vitrine de sonhos recheados que faz qualquer tarde ficar mais doce. Passa aqui pertinho do Albino!',
    likes: 163,
    tag: 'Doces da Tarde',
  },
  {
    id: 'insta-4',
    // TROCAR FOTO: Post 4 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    caption:
      'Centos de salgados douradinhos e crocantes saindo no horário combinado para os eventos da nossa comunidade.',
    likes: 198,
    tag: 'Salgados de Festa',
  },
  {
    id: 'insta-5',
    // TROCAR FOTO: Post 5 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    caption:
      'Croissants amanteigados e café passado na hora esperando por você. Bom dia, Araquari!',
    likes: 142,
    tag: 'Cafeteria & Lanches',
  },
  {
    id: 'insta-6',
    // TROCAR FOTO: Post 6 do Instagram @vivapanepanificadora
    image:
      'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80',
    caption:
      'Nossa cuca artesanal com farofa crocante já virou tradição nas mesas de fim de semana aqui no bairro Itinga!',
    likes: 219,
    tag: 'Cuca Catarinense',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Mariana Souza',
    neighborhood: 'Moradora do Itinga • Araquari',
    text: 'Encomendei o bolo de aniversário do meu filho e um cento de salgados. Estava tudo impecável, o bolo super molhadinho e os salgados quentinhos exatamente no horário combinado!',
    rating: 5,
    orderHighlight: 'Bolo Festivo + Cento de Salgados',
    focus: 'encomendas',
  },
  {
    id: 'dep-2',
    name: 'Carlos Eduardo Mendes',
    neighborhood: 'Região da Av. Alberto Natalino Miquelute',
    text: 'Melhor pão francês e cuca aqui pertinho do Albino! Passo quase toda tarde voltando do trabalho e o atendimento da equipe é sempre muito acolhedor.',
    rating: 5,
    orderHighlight: 'Cliente diário das fornadas da tarde',
    focus: 'all',
  },
  {
    id: 'dep-3',
    name: 'Fernanda Oliveira',
    neighborhood: 'RH Empresarial • Araquari',
    text: 'Pedimos dois Kits Café Completo para uma reunião na empresa. Veio tudo organizado, fresquinho e muito bem servido. Facilita demais pedir direto pelo WhatsApp!',
    rating: 5,
    orderHighlight: 'Kit Café Completo Corporativo',
    focus: 'encomendas',
  },
  {
    id: 'dep-4',
    name: 'Patrícia & Rodrigo Alves',
    neighborhood: 'Bairro Itinga • Araquari',
    text: 'No sábado de manhã já é sagrado garantir o combo de pães, pão de queijo e sonhos da Viva Pane. Qualidade artesanal de verdade aqui no nosso bairro.',
    rating: 5,
    orderHighlight: 'Combo Cesta em Família',
    focus: 'encomendas',
  },
];

export const ENCOMENDAS_FAQS: FaqItem[] = [
  {
    id: 'faq-antecedencia',
    question: 'Com quanta antecedência preciso fazer minha encomenda de bolos e salgados?',
    answer:
      'Para Kits de Café e Cestas de Pães, recomendamos pelo menos 4 horas de antecedência (ou no dia anterior para retiradas bem cedo). Para Bolos Festivos Confeitados e grandes quantidades de salgados, o ideal é reservar com 24h a 48h de antecedência — especialmente para sexta e sábado, quando nossa agenda costuma lotar (lembrando que aos domingos estamos fechados).',
  },
  {
    id: 'faq-pagamento',
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos Pix (com chave enviada diretamente na confirmação pelo WhatsApp), cartões de débito, cartões de crédito e dinheiro. Em encomendas personalizadas de bolos e eventos maiores, confirmamos a reserva de forma prática pelo WhatsApp.',
  },
  {
    id: 'faq-localizacao',
    question: 'Onde fica exatamente a Viva Pane para retirada do pedido?',
    answer:
      'Estamos localizados na Av. Pref. Alberto Natalino Miquelute, 7285 - Bairro Itinga, Araquari - SC (CEP 89245-000), próximo ao Mercado Delcídio Albino. Atendemos de segunda a sexta das 06h às 20h e aos sábados das 06h às 19h (domingo fechado). Seu pedido já fica separado sem fila!',
  },
  {
    id: 'faq-entrega',
    question: 'Vocês fazem entrega em Araquari e no Itinga?',
    answer:
      'Sim! Você pode tanto retirar rapidinho no balcão sem custo quanto selecionar a opção "Consultar Entrega em Araquari/Itinga" no carrinho. Nossa equipe calcula na hora a disponibilidade e eventual taxa de entrega conforme seu endereço e horário.',
  },
  {
    id: 'faq-personalizar',
    question: 'Posso escolher o sabor do bolo ou trocar itens do kit?',
    answer:
      'Com certeza! Somos uma panificadora artesanal e montamos tudo sob medida para você. Basta anotar suas preferências de sabor ou trocas no campo "Observações" do carrinho antes de enviar para o nosso WhatsApp.',
  },
];
