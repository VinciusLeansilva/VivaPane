export type MenuCategorySlug =
  | 'todos'
  | 'paes'
  | 'bolos-confeitaria'
  | 'salgados'
  | 'cafeteria-lanches';

export interface BusinessHoursItem {
  days: string;
  hours: string;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  neighborhood: string;
  cityState: string;
  referencePoint: string;
  shortLocationBadge: string;
  streetAddress: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectUrl: string;
  wazeDirectUrl: string;
  hoursSummary: string;
  hoursList: BusinessHoursItem[];
}

export interface HeroImages {
  homeHeroMain: string;
  homeHeroFloating: string;
  aboutBakery: string;
  encomendasHero: string;
}

export interface CategoryHighlight {
  id: Exclude<MenuCategorySlug, 'todos'>;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  itemCountLabel: string;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  unitLabel?: string;
  category: Exclude<MenuCategorySlug, 'todos'>;
  image: string;
  badge?: string;
  popular?: boolean;
  active?: boolean;
}

export interface SpecialKitItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  includes: string[];
  serves: string;
  price: number;
  unitLabel: string;
  badge: string;
  badgeTone: 'terracotta' | 'wheat' | 'coffee';
  image: string;
  advanceNotice: string;
  active?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  unitLabel?: string;
  image: string;
  quantity: number;
}

/** O que fica salvo no carrinho; preço e foto vêm sempre do catálogo atual. */
export interface CartEntry {
  id: string;
  name: string;
  quantity: number;
}

export type FulfillmentMode = 'retirada' | 'entrega';

export interface CustomerOrderForm {
  customerName: string;
  fulfillment: FulfillmentMode;
  addressNote: string;
  desiredDate: string;
  desiredTime: string;
  notes: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  text: string;
  rating: number;
  orderHighlight: string;
  focus: 'all' | 'encomendas';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
