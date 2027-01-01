import type { SiteContentSnapshot } from '../store/useSiteStore';

/**
 * Validação do conteúdo vindo de fora do código (backup .json e localStorage).
 * Um item malformado derrubaria a renderização do site inteiro.
 */
type Check = (value: unknown) => boolean;
type Shape = Record<string, Check>;

const CATEGORY_IDS = ['paes', 'bolos-confeitaria', 'salgados', 'cafeteria-lanches'];

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const str: Check = (v) => typeof v === 'string';
const id: Check = (v) => typeof v === 'string' && v.length > 0;
const num: Check = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const rating: Check = (v) => num(v) && (v as number) <= 5;
const bool: Check = (v) => typeof v === 'boolean';
const optional =
  (check: Check): Check =>
  (v) =>
    v === undefined || check(v);
const oneOf =
  (options: string[]): Check =>
  (v) =>
    typeof v === 'string' && options.includes(v);
const listOf =
  (check: Check): Check =>
  (v) =>
    Array.isArray(v) && v.every(check);

/** Bloqueia javascript:, data: e afins em links. */
const webUrl: Check = (v) => {
  if (typeof v !== 'string') return false;
  try {
    return ['https:', 'http:'].includes(new URL(v, 'https://local.invalid').protocol);
  } catch {
    return false;
  }
};

const matches =
  (shape: Shape): Check =>
  (v) =>
    isRecord(v) && Object.entries(shape).every(([key, check]) => check(v[key]));

const BUSINESS_SHAPE: Shape = {
  name: str,
  shortName: str,
  tagline: str,
  whatsappNumber: str,
  whatsappDisplay: str,
  instagramHandle: str,
  instagramUrl: webUrl,
  neighborhood: str,
  cityState: str,
  referencePoint: str,
  shortLocationBadge: str,
  streetAddress: str,
  googleMapsEmbedUrl: webUrl,
  googleMapsDirectUrl: webUrl,
  wazeDirectUrl: webUrl,
  hoursSummary: str,
  hoursList: listOf(matches({ days: str, hours: str })),
};

const HERO_SHAPE: Shape = {
  homeHeroMain: str,
  homeHeroFloating: str,
  aboutBakery: str,
  encomendasHero: str,
};

const LIST_ITEM_CHECKS = {
  categories: matches({
    id: oneOf(CATEGORY_IDS),
    title: str,
    subtitle: str,
    badge: str,
    image: str,
    itemCountLabel: str,
  }),
  products: matches({
    id,
    name: str,
    description: str,
    price: num,
    unitLabel: optional(str),
    category: oneOf(CATEGORY_IDS),
    image: str,
    badge: optional(str),
    popular: optional(bool),
    active: optional(bool),
  }),
  specialKits: matches({
    id,
    name: str,
    tagline: str,
    description: str,
    includes: listOf(str),
    serves: str,
    price: num,
    unitLabel: str,
    badge: str,
    badgeTone: oneOf(['terracotta', 'wheat', 'coffee']),
    image: str,
    advanceNotice: str,
    active: optional(bool),
  }),
  instagramPosts: matches({ id, image: str, caption: str, likes: num, tag: str }),
  testimonials: matches({
    id,
    name: str,
    neighborhood: str,
    text: str,
    rating,
    orderHighlight: str,
    focus: oneOf(['all', 'encomendas']),
  }),
  faqs: matches({ id, question: str, answer: str }),
} satisfies Record<string, Check>;

export interface PartialSiteContent
  extends Partial<Omit<SiteContentSnapshot, 'business' | 'heroImages'>> {
  business?: Partial<SiteContentSnapshot['business']>;
  heroImages?: Partial<SiteContentSnapshot['heroImages']>;
}

/** Separa o que é aproveitável do que está malformado. */
export function parseSiteContent(raw: unknown): { data: PartialSiteContent; errors: string[] } {
  if (!isRecord(raw)) return { data: {}, errors: ['o arquivo não contém dados do site'] };

  const data: Record<string, unknown> = {};
  const errors: string[] = [];

  const readObject = (section: string, shape: Shape) => {
    const value = raw[section];
    if (value === undefined) return;
    if (!isRecord(value)) {
      errors.push(section);
      return;
    }
    const valid: Record<string, unknown> = {};
    Object.entries(shape).forEach(([key, check]) => {
      if (value[key] === undefined) return;
      if (check(value[key])) valid[key] = value[key];
      else errors.push(`${section}.${key}`);
    });
    data[section] = valid;
  };

  readObject('business', BUSINESS_SHAPE);
  readObject('heroImages', HERO_SHAPE);

  Object.entries(LIST_ITEM_CHECKS).forEach(([section, check]) => {
    const value = raw[section];
    if (value === undefined) return;
    if (!Array.isArray(value)) {
      errors.push(section);
      return;
    }
    data[section] = value.filter((item, index) => {
      const ok = check(item);
      if (!ok) errors.push(`${section}, item ${index + 1}`);
      return ok;
    });
  });

  if (Object.keys(data).length === 0 && errors.length === 0) {
    errors.push('o arquivo não contém dados do site');
  }

  return { data: data as PartialSiteContent, errors };
}
